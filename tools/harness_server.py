#!/usr/bin/env python3
"""Serve CourseHub, persist local harness state, bridge provider APIs, and run optional verification sandbox (stdlib only)."""
import argparse
import hashlib
import hmac
import http.client
import ipaddress
import json
import os
from pathlib import Path
import re
import secrets
import select
import shutil
import signal
import socket
import subprocess
import sys
import tempfile
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qsl, unquote, urlsplit
import webbrowser

ROOT = Path(__file__).resolve().parent.parent
MAX_REQUEST = 8 * 1024 * 1024
MAX_CODE_BYTES = 65536
MAX_STDIN_BYTES = 16384
MAX_OUTPUT_BYTES = 65536
MAX_COMPILE_STDERR_BYTES = 16384
MAX_COMPILE_WARNINGS = 100

STORE_COLLECTIONS = frozenset({
    "settings",
    "chats",
    "cardThreads",
    "evidence",
    "prompts",
    "propositions",
    "candidates",
    "tombstones",
    "hub_mastery",
    "overlays",
    "evidence_v2",
})

ALLOWED_SANDBOX_ENV_KEYS = (
    "PATH",
    "SYSTEMROOT",
    "WINDIR",
    "COMSPEC",
    "TEMP",
    "TMP",
    "HOME",
    "LANG",
    "LC_ALL",
)

BLOCKED_FORWARD_HEADERS = frozenset({
    "host",
    "origin",
    "referer",
    "cookie",
    "connection",
    "content-length",
    "transfer-encoding",
    "upgrade",
    "proxy-authorization",
    "proxy-connection",
    "accept-encoding",
    "expect",
    "te",
    "trailer",
    "x-lh-token",
})


def default_data_dir():
    if os.name == "nt" and os.environ.get("APPDATA"):
        return Path(os.environ["APPDATA"]) / "SelfStudyHarness"
    xdg = os.environ.get("XDG_DATA_HOME")
    if xdg:
        return Path(xdg) / "SelfStudyHarness"
    return Path.home() / ".local" / "share" / "SelfStudyHarness"


def loopback(host):
    if not host:
        return False
    cleaned = host.strip().strip("[]")
    if cleaned.lower() == "localhost":
        return True
    try:
        ip = ipaddress.ip_address(_strip_ip_zone(cleaned))
        if isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped is not None:
            return False
        return ip.is_loopback
    except ValueError:
        return False


def normalize_url(url):
    if not isinstance(url, str):
        return ""
    trimmed = url.strip()
    if not trimmed:
        return ""
    parts = urlsplit(trimmed)
    if parts.scheme and parts.netloc:
        scheme = parts.scheme.lower()
        hostname = (parts.hostname or "").lower()
        if not hostname:
            return trimmed.rstrip("/")
        host = f"[{hostname}]" if ":" in hostname else hostname
        port = parts.port
        if (scheme == "http" and port == 80) or (scheme == "https" and port == 443):
            port = None
        netloc = f"{host}:{port}" if port is not None else host
        path = (parts.path or "").rstrip("/")
        query = f"?{parts.query}" if parts.query else ""
        return f"{scheme}://{netloc}{path}{query}"
    return trimmed.rstrip("/")


def has_unsafe_url_path(raw_path):
    if not isinstance(raw_path, str):
        return True
    lower = raw_path.lower()
    if "\\" in raw_path or "\x00" in raw_path or "%2f" in lower or "%5c" in lower or "%00" in lower:
        return True
    for seg in raw_path.split("/"):
        if seg in (".", ".."):
            return True
        if unquote(seg) in (".", ".."):
            return True
    return False


_GEMINI_ENDPOINT = r"/models/([A-Za-z0-9._-]+(?:/[A-Za-z0-9._-]+)?):(?:generateContent|streamGenerateContent)"
_GENERATION_ENDPOINT = re.compile(r"(?:/chat/completions|/responses|/messages|" + _GEMINI_ENDPOINT + r")$")
_PROTOCOLS = ("openai-chat", "openai-responses", "anthropic-messages", "gemini-native")


def has_query_key(parts):
    return any(name.lower() == "key" for name, _ in parse_qsl(parts.query, keep_blank_values=True))


def url_matches_prefix(target_url, prefix_url, method=None):
    norm_prefix = normalize_url(prefix_url)
    norm_target = normalize_url(target_url)
    if not norm_prefix or not norm_target:
        return False
    target, prefix = urlsplit(norm_target), urlsplit(norm_prefix)
    if (target.scheme, target.netloc) != (prefix.scheme, prefix.netloc):
        return False
    if has_query_key(target) or has_query_key(prefix) or has_unsafe_url_path(target.path):
        return False
    endpoint = _GENERATION_ENDPOINT.search(prefix.path)
    # alt=sse selects the transport for a raw Gemini endpoint. Keep all other
    # bound query parameters in scope for both generation and model listing.
    bound_query = prefix.query
    if endpoint and endpoint.group(1):
        bound_query = "&".join(p for p in bound_query.split("&") if p != "alt=sse")
    if bound_query and target.query != bound_query and not target.query.startswith(bound_query + "&"):
        return False
    if endpoint:
        base = prefix.path[:endpoint.start()]
        if method == "GET":
            return target.path == base + "/models"
        if endpoint.group(1):
            other = _GENERATION_ENDPOINT.search(target.path)
            return bool(other and other.group(1) == endpoint.group(1) and target.path[:other.start()] == base)
        return target.path == prefix.path
    if bound_query:
        return target.path == prefix.path
    return target.path == prefix.path or target.path.startswith(prefix.path + "/")


def _strip_ip_zone(ip_str):
    return ip_str.split("%", 1)[0]


_LINK_LOCAL_V4 = ipaddress.ip_network("169.254.0.0/16")
_THIS_NETWORK_V4 = ipaddress.ip_network("0.0.0.0/8")
_NAT64_NET = ipaddress.ip_network("64:ff9b::/96")
_EC2_IPV6_META = ipaddress.ip_network("fd00:ec2::254/128")
_RFC1918_NETS = (
    ipaddress.ip_network("10.0.0.0/8"),
    ipaddress.ip_network("172.16.0.0/12"),
    ipaddress.ip_network("192.168.0.0/16"),
)
_RFC4193_ULA = ipaddress.ip_network("fc00::/7")
_LINK_LOCAL_V6 = ipaddress.ip_network("fe80::/10")
_BENCHMARK_TUN_V4 = ipaddress.ip_network("198.18.0.0/15")
_VBOX_HOSTONLY_V4 = ipaddress.ip_network("192.168.56.0/24")
_DNS_HOSTNAME_RE = re.compile(
    r"^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$"
)
_MDNS_LOCAL_RE = re.compile(r"^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.local$")


def _unwrap_v4_mapped(ip_obj):
    if isinstance(ip_obj, ipaddress.IPv6Address) and ip_obj.ipv4_mapped is not None:
        return ip_obj.ipv4_mapped
    return ip_obj


def is_rfc1918_ipv4(ip_obj):
    return isinstance(ip_obj, ipaddress.IPv4Address) and any(ip_obj in net for net in _RFC1918_NETS)


_CLOUD_META_V4 = ipaddress.ip_address("169.254.169.254")


def is_lan_network_ip(ip_obj):
    if isinstance(ip_obj, ipaddress.IPv4Address):
        if ip_obj == _CLOUD_META_V4:
            return False
        return is_rfc1918_ipv4(ip_obj) or ip_obj in _LINK_LOCAL_V4
    if isinstance(ip_obj, ipaddress.IPv6Address):
        if ip_obj.ipv4_mapped is not None or ip_obj in _EC2_IPV6_META:
            return False
        return ip_obj in _RFC4193_ULA or ip_obj in _LINK_LOCAL_V6
    return False


def is_allowed_client_ip(client_ip, lan_mode, allow_public_clients=False):
    if not isinstance(client_ip, str) or not client_ip.strip():
        return False
    raw = _strip_ip_zone(client_ip.strip().strip("[]"))
    try:
        ip_obj = ipaddress.ip_address(raw)
    except ValueError:
        return False
    eff_ip = _unwrap_v4_mapped(ip_obj)
    if eff_ip.is_unspecified or eff_ip.is_multicast:
        return False
    if eff_ip.is_loopback:
        return True
    if not lan_mode:
        return False
    if allow_public_clients:
        return True
    return is_lan_network_ip(eff_ip)


def _is_usable_lan_ipv4(ip_str):
    try:
        ip_obj = ipaddress.ip_address(ip_str)
    except ValueError:
        return False
    if not isinstance(ip_obj, ipaddress.IPv4Address):
        return False
    if (
        ip_obj.is_loopback
        or ip_obj.is_unspecified
        or ip_obj.is_multicast
        or ip_obj.is_link_local
        or ip_obj in _BENCHMARK_TUN_V4
        or not is_rfc1918_ipv4(ip_obj)
    ):
        return False
    last_octet = int(ip_obj) & 0xFF
    if last_octet in (0, 255):
        return False
    return True


def _probe_primary_lan_ipv4():
    for target in (("8.8.8.8", 80), ("192.168.1.1", 80), ("10.255.255.255", 1)):
        sock = None
        try:
            sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            sock.connect(target)
            ip_str = sock.getsockname()[0]
            if _is_usable_lan_ipv4(ip_str):
                return ip_str
        except OSError:
            continue
        finally:
            if sock is not None:
                try:
                    sock.close()
                except OSError:
                    pass
    return None


def detect_lan_ipv4_addresses():
    primary = _probe_primary_lan_ipv4()
    found = set()
    if primary:
        found.add(primary)
    try:
        hostname = socket.gethostname()
        for info in socket.getaddrinfo(hostname, None, socket.AF_INET):
            ip_str = info[4][0]
            if _is_usable_lan_ipv4(ip_str):
                found.add(ip_str)
    except OSError:
        pass

    def _sort_key(ip_str):
        ip_obj = ipaddress.IPv4Address(ip_str)
        is_primary = 0 if ip_str == primary else 1
        last_octet = int(ip_obj) & 0xFF
        is_virtual_like = (
            1
            if (
                ip_obj in _VBOX_HOSTONLY_V4
                or (ip_obj in _RFC1918_NETS[1] and last_octet == 1)
                or (ip_obj in _RFC1918_NETS[2] and last_octet == 1)
            )
            else 0
        )
        if ip_obj in _RFC1918_NETS[2]:
            subnet_rank = 0
        elif ip_obj in _RFC1918_NETS[0]:
            subnet_rank = 1
        else:
            subnet_rank = 2
        return (is_primary, is_virtual_like, subnet_rank, int(ip_obj))

    return sorted(found, key=_sort_key)


def _format_http_url(host, port):
    cleaned = host.strip().strip("[]")
    formatted_host = f"[{cleaned}]" if ":" in cleaned else cleaned
    if port == 80:
        return f"http://{formatted_host}"
    return f"http://{formatted_host}:{port}"


def _parse_host_header(raw_host, default_port=80):
    if not isinstance(raw_host, str) or not raw_host:
        return None
    if raw_host != raw_host.strip() or any(c in raw_host for c in " \t\r\n/\\?#@"):
        return None
    if raw_host.startswith("["):
        end_idx = raw_host.find("]")
        if end_idx <= 1:
            return None
        ipv6_raw = raw_host[1:end_idx]
        rest = raw_host[end_idx + 1:]
        if "%" in ipv6_raw:
            return None
        try:
            ip_obj = ipaddress.IPv6Address(ipv6_raw)
        except ValueError:
            return None
        if rest == "":
            port = default_port
        elif rest.startswith(":") and rest[1:].isdigit():
            port = int(rest[1:])
        else:
            return None
        if not 1 <= port <= 65535:
            return None
        return (str(ip_obj), port, ip_obj)

    if ":" in raw_host:
        if raw_host.count(":") > 1:
            return None
        host_part, port_str = raw_host.split(":", 1)
        if not host_part or not port_str.isdigit():
            return None
        port = int(port_str)
        if not 1 <= port <= 65535:
            return None
    else:
        host_part = raw_host
        port = default_port

    host_lower = host_part.lower()
    try:
        ip_obj = ipaddress.IPv4Address(host_lower)
        return (str(ip_obj), port, ip_obj)
    except ValueError:
        pass
    if not _DNS_HOSTNAME_RE.fullmatch(host_lower):
        return None
    return (host_lower, port, None)


def _collect_local_hostnames():
    names = set()
    primary_name = ""
    try:
        raw_hn = socket.gethostname().strip()
        if raw_hn:
            hn_lower = raw_hn.lower()
            short = hn_lower.split(".", 1)[0]
            if _DNS_HOSTNAME_RE.fullmatch(short):
                primary_name = raw_hn.split(".", 1)[0]
                names.add(short)
                names.add(f"{short}.local")
            if _DNS_HOSTNAME_RE.fullmatch(hn_lower) and (
                "." not in hn_lower
                or hn_lower.endswith((".local", ".lan", ".home.arpa", ".localdomain"))
            ):
                names.add(hn_lower)
    except OSError:
        pass
    try:
        fqdn = socket.getfqdn().strip().lower()
        if fqdn and _DNS_HOSTNAME_RE.fullmatch(fqdn) and (
            "." not in fqdn
            or fqdn.endswith((".local", ".lan", ".home.arpa", ".localdomain"))
        ):
            names.add(fqdn)
    except OSError:
        pass
    return primary_name, frozenset(names)


def _is_wildcard_bind(host):
    return (host or "").strip().strip("[]") in ("", "0.0.0.0", "::")


def _origin_matches_parsed_host(raw_origin, parsed_host):
    if not isinstance(raw_origin, str) or not raw_origin:
        return False
    if raw_origin != raw_origin.strip() or any(c in raw_origin for c in " \t\r\n"):
        return False
    parts = urlsplit(raw_origin)
    if (
        parts.scheme.lower() != "http"
        or not parts.netloc
        or parts.path != ""
        or parts.query != ""
        or parts.fragment != ""
        or parts.username is not None
        or parts.password is not None
    ):
        return False
    origin_parsed = _parse_host_header(parts.netloc, default_port=80)
    if origin_parsed is None:
        return False
    return (origin_parsed[0], origin_parsed[1]) == (parsed_host[0], parsed_host[1])


def unwrap_ip(ip_obj):
    if isinstance(ip_obj, ipaddress.IPv6Address):
        if ip_obj.ipv4_mapped is not None:
            return ip_obj.ipv4_mapped
        if ip_obj in _NAT64_NET:
            return ipaddress.IPv4Address(int(ip_obj) & 0xFFFFFFFF)
    return ip_obj


def _parse_ip_literal(hostname):
    if not hostname:
        return None
    host = _strip_ip_zone(hostname.strip("[]"))
    try:
        return unwrap_ip(ipaddress.ip_address(host))
    except ValueError:
        return None


def is_always_forbidden_ip(ip):
    # NAT64 prefix, cloud metadata (169.254.0.0/16, fd00:ec2::254/128), and link-local (fe80::/10)
    if isinstance(ip, ipaddress.IPv6Address):
        if ip in _NAT64_NET or ip in _EC2_IPV6_META:
            return True
    eff_ip = unwrap_ip(ip)
    if isinstance(eff_ip, ipaddress.IPv4Address) and eff_ip in _LINK_LOCAL_V4:
        return True
    return eff_ip.is_link_local


def is_restricted_non_loopback_ip(ip):
    if is_always_forbidden_ip(ip):
        return True
    eff_ip = unwrap_ip(ip)
    return (
        eff_ip.is_private
        or eff_ip.is_loopback
        or eff_ip.is_link_local
        or eff_ip.is_multicast
        or eff_ip.is_unspecified
        or eff_ip.is_reserved
        or not eff_ip.is_global
    )


def _is_number(val):
    return isinstance(val, (int, float)) and not isinstance(val, bool)


def _atomic_write_json(path: Path, data, chmod_0600=False):
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(prefix=f".{path.name}.", suffix=".tmp", dir=str(path.parent))
    tmp_path = Path(tmp_name)
    try:
        if chmod_0600:
            try:
                os.chmod(tmp_path, 0o600)
            except OSError:
                pass
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            json.dump(data, fh, ensure_ascii=False)
            fh.flush()
            try:
                os.fsync(fh.fileno())
            except OSError:
                pass
        os.replace(tmp_path, path)
        if chmod_0600:
            try:
                os.chmod(path, 0o600)
            except OSError:
                pass
    except Exception:
        try:
            tmp_path.unlink(missing_ok=True)
        except OSError:
            pass
        raise


def _read_json_file(path: Path):
    if not path.is_file():
        return None
    with path.open("r", encoding="utf-8") as fh:
        return json.load(fh)


_MISSING = object()


def _find_python_executable(root=None):
    base_root = Path(root) if root is not None else ROOT
    portable = sorted((base_root / "Python").glob("*/python.exe"), reverse=True)
    direct = []
    stubs = []
    for path in portable:
        if path.is_file():
            is_stub = path.parent.name.lower() == "bin" or path.with_name("python.exe.__target__").exists()
            (stubs if is_stub else direct).append(str(path.absolute()))
    candidates = direct + stubs + [sys.executable, shutil.which("python3"), shutil.which("python")]
    for exe in dict.fromkeys(candidates):
        if not exe:
            continue
        # Avoid Windows Store App Execution Alias / pymanager stubs when a direct executable is available.
        if os.name == "nt" and "windowsapps" in exe.lower():
            try:
                chk = subprocess.run(
                    [exe, "-I", "-B", "-c", "import sys"],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    timeout=5,
                )
                if chk.returncode != 0:
                    continue
            except (OSError, subprocess.SubprocessError):
                continue
        return exe
    return ""


_SYMPY_PROBE_CACHE = {}


def _find_c_compiler(name="gcc"):
    executable = shutil.which(name)
    local = os.environ.get("LOCALAPPDATA")
    if executable:
        # WinGet's PATH entry can be a link outside the compiler's DLL directory.
        if sys.platform == "win32" and os.path.isabs(executable):
            return str(Path(executable).resolve())
        return executable
    if sys.platform != "win32" or not local or name not in ("gcc", "g++"):
        return None
    winget = Path(local) / "Microsoft" / "WinGet"
    filename = f"{name}.exe"
    link = winget / "Links" / filename
    if link.is_file():
        return str(link.resolve())
    for binary in sorted(winget.glob(f"Packages/BrechtSanders.WinLibs*/mingw*/bin/{filename}")):
        if binary.is_file():
            return str(binary.resolve())
    return None


def detect_toolchains(refresh=False, root=None):
    gcc = _find_c_compiler()
    gxx = _find_c_compiler("g++")
    clang = shutil.which("clang")
    clangxx = shutil.which("clang++")
    py_exe = _find_python_executable(root=root)
    has_python = bool(py_exe)
    has_sympy = False
    if has_python:
        cache_key = str(Path(py_exe).resolve())
        if refresh or cache_key not in _SYMPY_PROBE_CACHE:
            try:
                proc = subprocess.run(
                    [py_exe, "-I", "-B", "-c", "import sympy"],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    timeout=5,
                )
                _SYMPY_PROBE_CACHE[cache_key] = proc.returncode == 0
            except (OSError, subprocess.SubprocessError):
                _SYMPY_PROBE_CACHE[cache_key] = False
        has_sympy = _SYMPY_PROBE_CACHE[cache_key]
    return {
        "c": bool(gcc or clang),
        "cpp": bool(gxx or clangxx),
        "gcc": gcc is not None,
        "clang": clang is not None,
        "python": has_python,
        "sympy": has_sympy,
    }


def _kill_process_tree(proc):
    if proc is None or proc.poll() is not None:
        return
    if os.name == "nt":
        try:
            subprocess.run(
                ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=5,
            )
        except (OSError, subprocess.SubprocessError):
            pass
        try:
            proc.kill()
        except OSError:
            pass
    else:
        try:
            os.killpg(proc.pid, signal.SIGKILL)
        except OSError:
            try:
                proc.kill()
            except OSError:
                pass


def _decode_bounded_utf8(buf, was_truncated):
    raw = bytes(buf)
    if was_truncated and raw:
        i = len(raw) - 1
        while i >= 0 and i >= len(raw) - 4 and (raw[i] & 0xC0) == 0x80:
            i -= 1
        if i >= 0 and (raw[i] & 0x80) != 0:
            b = raw[i]
            expected_len = (
                2 if (b & 0xE0) == 0xC0 else
                3 if (b & 0xF0) == 0xE0 else
                4 if (b & 0xF8) == 0xF0 else
                1
            )
            if expected_len > 1 and (len(raw) - i) < expected_len:
                raw = raw[:i]
    return raw.decode("utf-8", errors="replace")


def _truncate_utf8_text(text, max_bytes=MAX_COMPILE_STDERR_BYTES):
    raw = text.encode("utf-8")
    if len(raw) <= max_bytes:
        return text, False
    return _decode_bounded_utf8(raw[:max_bytes], True), True


_COMPILE_DIAGNOSTIC = re.compile(
    r"^.+?:(\d+)(?::(\d+))?:\s*(warning|error|fatal error):\s*(.*)$", re.IGNORECASE
)
_WARNING_FLAG = re.compile(r"\[(-W[^\s\]]+)\]$")


def parse_compile_warnings(stderr_text, max_items=MAX_COMPILE_WARNINGS):
    warnings = []
    for diagnostic in stderr_text.splitlines():
        if len(warnings) >= max_items:
            break
        match = _COMPILE_DIAGNOSTIC.match(diagnostic)
        if not match:
            continue
        line, col, severity, message = match.groups()
        message = message.strip()
        flag = _WARNING_FLAG.search(message)
        warnings.append({
            "line": int(line),
            "col": int(col) if col else None,
            "flag": flag.group(1) if flag else "",
            "severity": severity.lower(),
            "message": message[:flag.start()].rstrip() if flag else message,
        })
    return warnings


def _run_subprocess_bounded(cmd, cwd, env, stdin_bytes=b"", timeout=10.0):
    popen_kwargs = {
        "cwd": str(cwd),
        "env": env,
        "stdin": subprocess.PIPE if stdin_bytes else subprocess.DEVNULL,
        "stdout": subprocess.PIPE,
        "stderr": subprocess.PIPE,
    }
    if os.name == "nt":
        popen_kwargs["creationflags"] = (
            getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0)
            | getattr(subprocess, "CREATE_NO_WINDOW", 0)
        )
    else:
        popen_kwargs["start_new_session"] = True

    proc = subprocess.Popen(cmd, **popen_kwargs)

    stdout_buf = bytearray()
    stderr_buf = bytearray()
    out_truncated = [False]
    err_truncated = [False]

    def drain_stream(stream, buf, trunc_flag):
        try:
            while True:
                chunk = stream.read(4096)
                if not chunk:
                    break
                remaining = MAX_OUTPUT_BYTES - len(buf)
                if remaining > 0:
                    buf.extend(chunk[:remaining])
                    if len(chunk) > remaining:
                        trunc_flag[0] = True
                else:
                    trunc_flag[0] = True
        except OSError:
            pass
        finally:
            try:
                stream.close()
            except OSError:
                pass

    def write_stdin(stream, data):
        try:
            stream.write(data)
            stream.flush()
        except (BrokenPipeError, OSError, ValueError):
            pass
        finally:
            try:
                stream.close()
            except OSError:
                pass

    t_out = threading.Thread(target=drain_stream, args=(proc.stdout, stdout_buf, out_truncated), daemon=True)
    t_err = threading.Thread(target=drain_stream, args=(proc.stderr, stderr_buf, err_truncated), daemon=True)
    t_out.start()
    t_err.start()

    t_in = None
    if stdin_bytes and proc.stdin is not None:
        t_in = threading.Thread(target=write_stdin, args=(proc.stdin, stdin_bytes), daemon=True)
        t_in.start()

    timed_out = False
    try:
        exit_code = proc.wait(timeout=timeout)
    except subprocess.TimeoutExpired:
        timed_out = True
        _kill_process_tree(proc)
        try:
            proc.wait(timeout=2)
        except subprocess.TimeoutExpired:
            pass
        exit_code = None

    if t_in is not None:
        t_in.join(timeout=1.5)
    t_out.join(timeout=1.5)
    t_err.join(timeout=1.5)

    return {
        "exitCode": exit_code,
        "stdout": _decode_bounded_utf8(stdout_buf, out_truncated[0]),
        "stderr": _decode_bounded_utf8(stderr_buf, err_truncated[0]),
        "timedOut": timed_out,
        "truncated": out_truncated[0] or err_truncated[0],
    }


def _compile_native(language, compiler, code, directory, env, timeout, sanitizers=False):
    if os.name == "nt" and os.path.isabs(compiler):
        # WinLibs compiler workers and compiled programs load DLLs from bin.
        env["PATH"] = os.pathsep.join(filter(None, (os.path.dirname(compiler), env.get("PATH"))))
    source = "main.c" if language == "c" else "main.cpp"
    binary = directory / ("main.exe" if os.name == "nt" else "main")
    (directory / source).write_bytes(code)
    standard = "-std=c11" if language == "c" else "-std=c++11"
    cmd = [compiler, standard, "-O0", "-Wall", "-Wextra"]
    if language == "c":
        cmd.append("-Wconversion")
    if sanitizers:
        cmd.extend(["-fsanitize=address,undefined", "-fno-sanitize-recover=all"])
    cmd.extend([source, "-o", binary.name])
    if language == "c":
        cmd.append("-lm")
    return binary, _run_subprocess_bounded(cmd, directory, env, timeout=timeout)


def _verify_c_cases(req, compiler, directory, env, timeout, compile_timeout):
    code = req.get("code")
    if not isinstance(code, str) or not code.strip() or len(code.encode()) > MAX_CODE_BYTES:
        raise ValueError("code must contain 1 to 65536 bytes of C source")
    cases = req.get("testCases")
    if not isinstance(cases, list) or not 1 <= len(cases) <= 32:
        raise ValueError("testCases must contain 1 to 32 cases")
    for case in cases:
        if not isinstance(case, dict):
            raise ValueError("Each test case must be an object")
        for field, limit in (("stdin", MAX_STDIN_BYTES), ("expectedStdout", MAX_OUTPUT_BYTES)):
            if not isinstance(case.get(field), str) or len(case[field].encode()) > limit:
                raise ValueError(f"{field} must be a string of at most {limit} bytes")
    sanitizers = req.get("checkSanitizers", False)
    if not isinstance(sanitizers, bool):
        raise ValueError("checkSanitizers must be a boolean")
    binary, comp = _compile_native("c", compiler, code.encode(), directory, env, compile_timeout, sanitizers)
    diagnostics, _ = _truncate_utf8_text(comp["stderr"])
    compiled = comp["exitCode"] == 0 and not comp["timedOut"]
    results = []
    if compiled:
        for index, case in enumerate(cases):
            run = _run_subprocess_bounded([str(binary)], directory, env, case["stdin"].encode(), timeout)
            expected = case["expectedStdout"]
            passed = (run["exitCode"] == 0 and not run["timedOut"] and not run["truncated"]
                      and run["stdout"].replace("\r\n", "\n") == expected.replace("\r\n", "\n"))
            results.append(dict(run, index=index, passed=passed, expectedStdout=expected))
    passed_count = sum(row["passed"] for row in results)
    return {"ok": compiled, "compiled": compiled, "allPassed": passed_count == len(cases),
            "passedCount": passed_count, "totalCount": len(cases), "compileStderr": diagnostics,
            "compileWarnings": parse_compile_warnings(diagnostics), "timedOut": comp["timedOut"], "results": results}


def _verify_tier1(req, root, env, run_timeout):
    mode = req.get("mode")
    available = detect_toolchains(root=root)
    if mode == "c_diff_test":
        compiler = (_find_c_compiler() or shutil.which("clang")) if available.get("c") else None
        if not compiler:
            return {"ok": False, "fallbackTier0": True, "reason": "c_compiler_unavailable"}
    elif mode in ("sympy_equiv", "sympy_domain", "sympy_limit_series"):
        if not available["sympy"]:
            return {"ok": False, "fallbackTier0": True, "reason": "sympy_unavailable"}
    else:
        raise ValueError("Unsupported Tier-1 verification mode")

    timeout = req.get("timeout", 2 if mode == "c_diff_test" else 5)
    if not _is_number(timeout) or not 0 < timeout <= 10:
        raise ValueError("timeout must be greater than zero and at most 10 seconds")
    timeout = min(timeout, run_timeout)
    with tempfile.TemporaryDirectory(prefix="lh_tier1_") as tmpdir:
        directory = Path(tmpdir)
        if mode == "c_diff_test":
            return _verify_c_cases(req, compiler, directory, env, timeout, min(10, run_timeout))
        payload = json.dumps(req).encode("ascii")
        if len(payload) > MAX_CODE_BYTES:
            raise ValueError("Symbolic request exceeds 65536 bytes")
        cmd = [_find_python_executable(root=root), "-I", "-B", str(ROOT / "tools" / "sympy_check.py")]
        work = _run_subprocess_bounded(cmd, directory, env, payload, timeout)
        if work["timedOut"]:
            return {"ok": False, "timedOut": True, "reason": "timeout"}
        if work["exitCode"] != 0 or work["truncated"]:
            return {"ok": False, "reason": "worker_failed"}
        return json.loads(work["stdout"])


class _PinnedHTTPConnection(http.client.HTTPConnection):
    def __init__(self, host, port, connect_ip, timeout=180):
        super().__init__(host, port=port, timeout=timeout)
        self._connect_ip = connect_ip

    def connect(self):
        self.sock = socket.create_connection((self._connect_ip, self.port), self.timeout, self.source_address)
        if self._tunnel_host:
            self._tunnel()


class _PinnedHTTPSConnection(http.client.HTTPSConnection):
    def __init__(self, host, port, connect_ip, timeout=180):
        super().__init__(host, port=port, timeout=timeout)
        self._connect_ip = connect_ip

    def connect(self):
        raw_sock = socket.create_connection((self._connect_ip, self.port), self.timeout, self.source_address)
        try:
            if self._tunnel_host:
                self.sock = raw_sock
                self._tunnel()
                server_hostname = self._tunnel_host
            else:
                server_hostname = self.host
            self.sock = self._context.wrap_socket(raw_sock, server_hostname=server_hostname)
        except Exception:
            try:
                raw_sock.close()
            except OSError:
                pass
            raise


class HarnessServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = False

    def __init__(
        self,
        address,
        root=ROOT,
        data_dir=None,
        enable_run=None,
        run_timeout=10.0,
        lan_mode=None,
        allow_public_clients=False,
    ):
        bind_host = address[0] if address and address[0] is not None else "127.0.0.1"
        if isinstance(bind_host, str) and ":" in bind_host:
            self.address_family = socket.AF_INET6
        self.bind_host = bind_host or "0.0.0.0"
        self.lan_mode = (not loopback(bind_host)) if lan_mode is None else bool(lan_mode)
        self.allow_public_clients = bool(allow_public_clients)
        self.host_machine_name, self.local_hostnames = _collect_local_hostnames()
        self._bind_ip_obj = None
        if not _is_wildcard_bind(self.bind_host):
            try:
                self._bind_ip_obj = ipaddress.ip_address(_strip_ip_zone(self.bind_host.strip("[]")))
            except ValueError:
                self._bind_ip_obj = None
        self.root = Path(root).resolve()
        self.data_dir = Path(data_dir).resolve() if data_dir is not None else default_data_dir().resolve()
        self.token = secrets.token_urlsafe(32)
        self.lock = threading.RLock()
        self.run_timeout = float(run_timeout)
        self.toolchains = detect_toolchains(root=self.root)
        self.sandbox_enabled = self._load_initial_sandbox_enabled(enable_run)
        super().__init__(address, Handler)

    def server_bind(self):
        if self.address_family == socket.AF_INET6 and _is_wildcard_bind(self.bind_host):
            try:
                self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
            except OSError:
                pass
        super().server_bind()

    def _config_path(self):
        return self.data_dir / "server_config.json"

    def _auth_path(self):
        return self.data_dir / "auth.json"

    def _store_dir(self):
        return self.data_dir / "store"

    def _entity_path(self, collection, entity_id):
        digest = hashlib.sha256(entity_id.encode("utf-8")).hexdigest()
        return self._store_dir() / collection / f"{digest}.json"

    def _load_initial_sandbox_enabled(self, enable_run):
        if enable_run is not None:
            return bool(enable_run)
        try:
            cfg = _read_json_file(self._config_path())
            if isinstance(cfg, dict) and isinstance(cfg.get("sandbox"), dict):
                return bool(cfg["sandbox"].get("enabled", False))
        except (OSError, ValueError, TypeError):
            pass
        return False

    def get_network_info(self):
        port = self.server_port
        if not self.lan_mode:
            local_host = "::1" if self.bind_host.strip("[]") == "::1" else "127.0.0.1"
            return {
                "ok": True,
                "mode": "local",
                "bindHost": self.bind_host,
                "port": port,
                "localUrl": _format_http_url(local_host, port),
                "lanUrls": [],
                "primaryLanUrl": None,
                "hostname": self.host_machine_name,
                "mdnsUrl": None,
            }

        if _is_wildcard_bind(self.bind_host):
            local_url = _format_http_url("127.0.0.1", port)
            lan_ips = detect_lan_ipv4_addresses()
            lan_urls = [_format_http_url(ip, port) for ip in lan_ips]
        else:
            local_url = _format_http_url(self.bind_host, port)
            lan_urls = [local_url]

        mdns_url = (
            _format_http_url(f"{self.host_machine_name}.local", port)
            if self.host_machine_name
            else None
        )
        return {
            "ok": True,
            "mode": "lan",
            "bindHost": self.bind_host,
            "port": port,
            "localUrl": local_url,
            "lanUrls": lan_urls,
            "primaryLanUrl": lan_urls[0] if lan_urls else None,
            "hostname": self.host_machine_name,
            "mdnsUrl": mdns_url,
        }

    def get_health_payload(self):
        with self.lock:
            enabled = self.sandbox_enabled
        return {
            "ok": True,
            "version": 3,
            "proxy": True,
            "toolchains": dict(self.toolchains),
            "network": {
                "mode": "lan" if self.lan_mode else "local",
            },
            "sandbox": {
                "enabled": enabled,
                "toolchains": dict(self.toolchains),
            },
            "storage": {
                "persistent": True,
                "backend": "proxy",
            },
        }

    def set_sandbox_enabled(self, enabled):
        with self.lock:
            cfg = {}
            try:
                loaded = _read_json_file(self._config_path())
                if isinstance(loaded, dict):
                    cfg = loaded
            except (OSError, ValueError, TypeError):
                cfg = {}
            sandbox_cfg = cfg.get("sandbox")
            if not isinstance(sandbox_cfg, dict):
                sandbox_cfg = {}
            sandbox_cfg["enabled"] = bool(enabled)
            cfg["sandbox"] = sandbox_cfg
            _atomic_write_json(self._config_path(), cfg)
            self.sandbox_enabled = bool(enabled)
            return {
                "ok": True,
                "sandbox": {
                    "enabled": self.sandbox_enabled,
                    "toolchains": dict(self.toolchains),
                },
            }

    def _load_auth_data(self):
        try:
            loaded = _read_json_file(self._auth_path())
            if isinstance(loaded, dict) and isinstance(loaded.get("profiles"), dict):
                return loaded
        except (OSError, ValueError, TypeError):
            pass
        return {"profiles": {}}

    def get_auth_status(self):
        with self.lock:
            data = self._load_auth_data()
            profiles = {}
            for pid, entry in data["profiles"].items():
                if not isinstance(entry, dict) or not entry.get("key"):
                    continue
                profiles[pid] = {
                    "hasKey": True,
                    "boundUrl": entry.get("boundUrl", ""),
                    "updatedAt": entry.get("updatedAt", 0),
                }
            return {"ok": True, "profiles": profiles}

    def put_auth_profile(self, profile_id, payload):
        with self.lock:
            data = self._load_auth_data()
            profiles = data["profiles"]
            protocol = payload.get("protocol")
            if protocol is not None and protocol not in _PROTOCOLS:
                raise ValueError("Unsupported upstream protocol")
            if "rebindUrl" in payload and "key" not in payload:
                raw_rebind = payload.get("rebindUrl")
                if not isinstance(raw_rebind, str) or not raw_rebind.strip():
                    raise ValueError("Invalid rebindUrl")
                trimmed_rebind = raw_rebind.strip()
                raw_parts = urlsplit(trimmed_rebind)
                if raw_parts.scheme.lower() not in ("http", "https") or not raw_parts.hostname:
                    raise ValueError("Invalid rebindUrl")
                if raw_parts.username is not None or raw_parts.password is not None or raw_parts.fragment:
                    raise ValueError("rebindUrl must not contain credentials or fragment")
                if has_query_key(raw_parts) or "\\" in (raw_parts.netloc or "") or has_unsafe_url_path(raw_parts.path):
                    raise ValueError("Invalid path in rebindUrl")
                rebind_url = normalize_url(trimmed_rebind)
                entry = profiles.get(profile_id)
                if not isinstance(entry, dict) or not entry.get("key"):
                    return None
                if protocol:
                    entry["protocol"] = protocol
                entry["boundUrl"] = rebind_url
                entry["updatedAt"] = int(time.time() * 1000)
                _atomic_write_json(self._auth_path(), data, chmod_0600=True)
                return {"ok": True, "hasKey": True, "boundUrl": rebind_url}

            if "key" not in payload or not isinstance(payload.get("key"), str):
                raise ValueError("key must be a string")
            raw_key = payload["key"]
            if raw_key == "" or payload.get("keyless") is True:
                profiles.pop(profile_id, None)
                if self._auth_path().exists() or profiles:
                    _atomic_write_json(self._auth_path(), data, chmod_0600=True)
                return {"ok": True, "hasKey": False, "boundUrl": ""}
            if any(c in raw_key for c in "\r\n\x00"):
                raise ValueError("Invalid characters in API key")
            try:
                raw_key.encode("latin-1")
            except UnicodeEncodeError:
                raise ValueError("API key contains unsupported characters") from None

            raw_bound = payload.get("boundUrl", "")
            if raw_bound is None:
                raw_bound = ""
            if not isinstance(raw_bound, str):
                raise ValueError("Invalid boundUrl")
            trimmed_bound = raw_bound.strip()
            if trimmed_bound == "":
                bound_url = ""
            else:
                raw_parts = urlsplit(trimmed_bound)
                if raw_parts.scheme.lower() not in ("http", "https") or not raw_parts.hostname:
                    raise ValueError("Invalid boundUrl")
                if raw_parts.username is not None or raw_parts.password is not None or raw_parts.fragment:
                    raise ValueError("boundUrl must not contain credentials or fragment")
                if has_query_key(raw_parts) or "\\" in (raw_parts.netloc or "") or has_unsafe_url_path(raw_parts.path):
                    raise ValueError("Invalid path in boundUrl")
                bound_url = normalize_url(trimmed_bound)

            profiles[profile_id] = {
                **({"protocol": protocol} if protocol else {}),
                "key": raw_key,
                "boundUrl": bound_url,
                "updatedAt": int(time.time() * 1000),
            }
            _atomic_write_json(self._auth_path(), data, chmod_0600=True)
            return {"ok": True, "hasKey": True, "boundUrl": bound_url}

    def delete_auth_profile(self, profile_id):
        with self.lock:
            data = self._load_auth_data()
            if profile_id in data["profiles"]:
                data["profiles"].pop(profile_id, None)
                _atomic_write_json(self._auth_path(), data, chmod_0600=True)
            return {"ok": True}

    def get_auth_entry(self, profile_id):
        with self.lock:
            data = self._load_auth_data()
            entry = data["profiles"].get(profile_id)
            if isinstance(entry, dict) and entry.get("key"):
                return dict(entry)
            return None

    def get_registered_urls(self):
        def _extract_safe_url(raw_val):
            if not isinstance(raw_val, str):
                return ""
            trimmed = raw_val.strip()
            if not trimmed:
                return ""
            parts = urlsplit(trimmed)
            if (
                parts.scheme.lower() not in ("http", "https")
                or not parts.hostname
                or parts.username is not None
                or parts.password is not None
                or parts.fragment
                or "\\" in (parts.netloc or "")
                or has_unsafe_url_path(parts.path)
            ):
                return ""
            return normalize_url(trimmed)

        with self.lock:
            settings_urls = []
            auth_urls = []
            settings_dir = self._store_dir() / "settings"
            if settings_dir.is_dir():
                for fp in sorted(settings_dir.glob("*.json")):
                    try:
                        rec = _read_json_file(fp)
                    except (OSError, ValueError, TypeError):
                        continue
                    if not isinstance(rec, dict):
                        continue
                    val = rec.get("value")
                    if isinstance(val, dict) and isinstance(val.get("profiles"), list):
                        for prof in val["profiles"]:
                            if isinstance(prof, dict):
                                bu = _extract_safe_url(prof.get("baseUrl", ""))
                                if bu:
                                    settings_urls.append(bu)
            auth_data = self._load_auth_data()
            for entry in auth_data["profiles"].values():
                if isinstance(entry, dict) and entry.get("key"):
                    bu = _extract_safe_url(entry.get("boundUrl", ""))
                    if bu:
                        auth_urls.append(bu)
            return settings_urls, auth_urls

    def store_snapshot(self):
        with self.lock:
            collections = {}
            for col in sorted(STORE_COLLECTIONS):
                rows = []
                col_dir = self._store_dir() / col
                if col_dir.is_dir():
                    for fp in sorted(col_dir.glob("*.json")):
                        try:
                            rec = _read_json_file(fp)
                        except (OSError, ValueError, TypeError):
                            continue
                        if isinstance(rec, dict) and isinstance(rec.get("id"), str) and "value" in rec:
                            rows.append({"id": rec["id"], "value": rec["value"]})
                collections[col] = rows
            return {"ok": True, "collections": collections}

    def store_get(self, collection, entity_id):
        with self.lock:
            fp = self._entity_path(collection, entity_id)
            if not fp.is_file():
                return _MISSING
            rec = _read_json_file(fp)
            if isinstance(rec, dict) and "value" in rec:
                return rec["value"]
            return _MISSING

    def store_put(self, collection, entity_id, payload):
        if "value" not in payload:
            raise ValueError("Missing value field")
        value = payload["value"]
        expected_rev = payload.get("expectedRevision")
        check_tombstone = bool(payload.get("checkTombstone"))
        with self.lock:
            if check_tombstone and collection != "tombstones":
                tomb_id = f"{collection}:{entity_id}"
                if self._entity_path("tombstones", tomb_id).is_file():
                    return ("TOMBSTONE", f"实体已被删除，拒绝写入旧引用（{tomb_id}）", None)
            fp = self._entity_path(collection, entity_id)
            cur_rec = _read_json_file(fp)
            if _is_number(expected_rev):
                if cur_rec is not None and "value" in cur_rec:
                    cur_val = cur_rec["value"]
                    cur_rev = cur_val.get("revision") if isinstance(cur_val, dict) and _is_number(cur_val.get("revision")) else 0
                    if cur_rev != expected_rev:
                        return ("CONFLICT", f"写入版本冲突（{collection}:{entity_id}）", cur_rev)
                elif expected_rev > 1:
                    return ("CONFLICT", f"写入版本冲突（{collection}:{entity_id}）", 0)
            _atomic_write_json(fp, {"id": entity_id, "value": value})
            return ("OK", None, None)

    def store_delete(self, collection, entity_id, payload):
        expected_rev = payload.get("expectedRevision") if isinstance(payload, dict) else None
        tombstone = payload.get("tombstone") if isinstance(payload, dict) else None
        with self.lock:
            fp = self._entity_path(collection, entity_id)
            cur_rec = _read_json_file(fp)
            if _is_number(expected_rev):
                if cur_rec is not None and "value" in cur_rec:
                    cur_val = cur_rec["value"]
                    cur_rev = cur_val.get("revision") if isinstance(cur_val, dict) and _is_number(cur_val.get("revision")) else 0
                    if cur_rev != expected_rev:
                        return ("CONFLICT", f"删除版本冲突（{collection}:{entity_id}）", cur_rev)
                elif expected_rev > 0:
                    return ("CONFLICT", f"删除版本冲突（{collection}:{entity_id}）", 0)
            try:
                fp.unlink(missing_ok=True)
            except OSError:
                pass
            if tombstone is not None:
                tomb_id = f"{collection}:{entity_id}"
                _atomic_write_json(self._entity_path("tombstones", tomb_id), {"id": tomb_id, "value": tombstone})
            return ("OK", None, None)


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{
        ".js": "text/javascript; charset=utf-8",
        ".mjs": "text/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
        ".ico": "image/x-icon",
        ".woff": "font/woff",
        ".woff2": "font/woff2",
        ".pdf": "application/pdf",
    })

    def __init__(self, *args, **kwargs):
        self._body_consumed = False
        super().__init__(*args, directory=str(args[2].root), **kwargs)

    def handle_one_request(self):
        self._body_consumed = False
        super().handle_one_request()

    def log_message(self, fmt, *args):
        # Do not log API bodies, keys, or query strings.
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Referrer-Policy", "same-origin")
        super().end_headers()

    def _drain_unread_body(self, max_bytes=65536):
        if getattr(self, "_body_consumed", False):
            return
        if self.headers is None or self.headers.get("Transfer-Encoding"):
            return
        if (self.headers.get("Expect") or "").strip().lower() == "100-continue":
            return
        raw_len = self.headers.get("Content-Length")
        if not raw_len:
            return
        try:
            size = int(raw_len)
        except ValueError:
            return
        if not 0 < size <= max_bytes:
            return
        self._body_consumed = True
        prev_timeout = None
        try:
            prev_timeout = self.connection.gettimeout()
            self.connection.settimeout(0.5)
            remaining = size
            while remaining > 0:
                chunk = self.rfile.read(min(remaining, 8192))
                if not chunk:
                    break
                remaining -= len(chunk)
        except OSError:
            pass
        finally:
            try:
                self.connection.settimeout(prev_timeout)
            except OSError:
                pass

    def send_json(self, status, data, extra_headers=None, close=False, head=False):
        payload = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        if close:
            self.send_header("Connection", "close")
            self.close_connection = True
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        if not head:
            try:
                self.wfile.write(payload)
                self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                pass

    def fail(self, status, message, code=None, error_header="bridge", head=False):
        self._drain_unread_body()
        err_obj = {"message": message}
        if code:
            err_obj["code"] = code
        extra = {"X-LH-Error": error_header} if error_header else None
        self.send_json(status, {"error": err_obj}, extra_headers=extra, close=True, head=head)

    def _client_ip(self):
        addr = getattr(self, "client_address", None)
        if isinstance(addr, tuple) and addr:
            return str(addr[0])
        return ""

    def valid_client_ip(self):
        return is_allowed_client_ip(
            self._client_ip(),
            self.server.lan_mode,
            allow_public_clients=self.server.allow_public_clients,
        )

    def _parse_and_validate_host(self):
        port = self.server.server_port
        raw_host = self.headers.get("Host", "")
        parsed = _parse_host_header(raw_host, default_port=80)
        if parsed is None:
            return None
        host_norm, host_port, ip_obj = parsed
        if host_port != port:
            return None
        if ip_obj is not None:
            if isinstance(ip_obj, ipaddress.IPv6Address):
                if ip_obj.ipv4_mapped is not None:
                    return None
                if ip_obj.is_loopback:
                    return parsed
                if self.server.lan_mode and is_lan_network_ip(ip_obj):
                    return parsed
                if (
                    self.server.lan_mode
                    and self.server.allow_public_clients
                    and self.server._bind_ip_obj == ip_obj
                ):
                    return parsed
                return None
            if ip_obj.is_loopback:
                if self.server.lan_mode or host_norm == "127.0.0.1":
                    return parsed
                return None
            if self.server.lan_mode and is_lan_network_ip(ip_obj):
                return parsed
            if (
                self.server.lan_mode
                and self.server.allow_public_clients
                and self.server._bind_ip_obj == ip_obj
            ):
                return parsed
            return None

        if host_norm == "localhost":
            return parsed
        if not self.server.lan_mode:
            return None
        if host_norm in self.server.local_hostnames or _MDNS_LOCAL_RE.fullmatch(host_norm):
            return parsed
        return None

    def valid_host(self):
        return self._parse_and_validate_host() is not None

    def _is_api_path(self):
        path = urlsplit(self.path).path
        return path == "/api" or path.startswith("/api/")

    def _verify_api_security(self, require_origin):
        if not self.valid_client_ip():
            return False
        parsed_host = self._parse_and_validate_host()
        if parsed_host is None:
            return False
        token = self.headers.get("X-LH-Token", "")
        if not hmac.compare_digest(token.encode("utf-8"), self.server.token.encode("utf-8")):
            return False
        sec_fetch_site = self.headers.get("Sec-Fetch-Site", "")
        if sec_fetch_site.strip().lower() == "cross-site":
            return False
        has_origin = "Origin" in self.headers
        origin = self.headers.get("Origin", "")
        if require_origin:
            if not has_origin or not _origin_matches_parsed_host(origin, parsed_host):
                return False
        else:
            if has_origin and not _origin_matches_parsed_host(origin, parsed_host):
                return False
        return True

    def _read_json_body(self, allow_empty=False):
        if self.headers.get("Transfer-Encoding"):
            raise ValueError("Transfer-Encoding is not supported")
        raw_len = self.headers.get("Content-Length")
        if raw_len is None or raw_len == "":
            if allow_empty:
                return {}
            raise ValueError("Request must be between 1 byte and 8 MiB")
        size = int(raw_len)
        if size == 0 and allow_empty:
            self._body_consumed = True
            return {}
        if not 0 < size <= MAX_REQUEST:
            raise OverflowError("Request must be between 1 byte and 8 MiB")
        self.connection.settimeout(30)
        raw = self.rfile.read(size)
        self._body_consumed = True
        if len(raw) != size:
            raise ValueError("Incomplete request body")
        data = json.loads(raw)
        if not isinstance(data, dict):
            raise ValueError("Request must be an object")
        return data

    def _parse_store_path(self, raw_path):
        # raw_path starts with "/api/store"
        if raw_path == "/api/store":
            return None, None
        if not raw_path.startswith("/api/store/"):
            return None, None
        rest = raw_path[len("/api/store/"):]
        if not rest:
            return None, None
        if "/" not in rest:
            col = unquote(rest)
            return col, None
        raw_col, raw_id = rest.split("/", 1)
        col = unquote(raw_col)
        entity_id = unquote(raw_id)
        return col, entity_id

    def _parse_auth_profile_id(self, raw_path):
        if not raw_path.startswith("/api/auth/"):
            return None
        rest = raw_path[len("/api/auth/"):]
        if not rest or "/" in rest:
            return None
        pid = unquote(rest)
        if not pid or len(pid) > 200 or any(c in pid for c in "/\\\r\n\x00"):
            return None
        return pid

    def list_directory(self, path):
        self.send_error(403, "Directory listing disabled")
        return None

    def do_OPTIONS(self):
        self.fail(403, "Cross-origin preflight is not allowed", code="FORBIDDEN")

    def do_GET(self):
        if self._is_api_path():
            if not self._verify_api_security(require_origin=False):
                return self.fail(403, "Local page token / Origin / Host rejected; reopen the launcher page", code="FORBIDDEN")
            return self._handle_api_get()
        self.serve_static(False)

    def do_HEAD(self):
        if self._is_api_path():
            if not self._verify_api_security(require_origin=False):
                return self.fail(403, "Local page token / Origin / Host rejected; reopen the launcher page", code="FORBIDDEN", head=True)
            return self.fail(405, "Method not allowed", code="METHOD_NOT_ALLOWED", head=True)
        self.serve_static(True)

    def do_POST(self):
        if not self._verify_api_security(require_origin=True):
            return self.fail(403, "Local page token / Origin / Host rejected; reopen the launcher page", code="FORBIDDEN")
        raw_path = urlsplit(self.path).path
        if raw_path in ("/api/llm", "/api/chat"):
            try:
                req = self._read_json_body(allow_empty=False)
            except OverflowError as exc:
                return self.fail(413, str(exc), code="PAYLOAD_TOO_LARGE")
            except (ValueError, TypeError, json.JSONDecodeError) as exc:
                return self.fail(400, str(exc), code="BAD_REQUEST")
            return self._handle_llm_proxy(req)
        if raw_path in ("/api/run", "/api/verify/tier1"):
            return self._handle_sandbox_run(tier1=raw_path == "/api/verify/tier1")
        return self.fail(404, "Unknown local API", code="NOT_FOUND")

    def do_PUT(self):
        if not self._verify_api_security(require_origin=True):
            return self.fail(403, "Local page token / Origin / Host rejected; reopen the launcher page", code="FORBIDDEN")
        raw_path = urlsplit(self.path).path
        if raw_path == "/api/sandbox":
            try:
                req = self._read_json_body(allow_empty=False)
                if not isinstance(req.get("enabled"), bool):
                    raise ValueError("enabled must be a boolean")
                res = self.server.set_sandbox_enabled(req["enabled"])
                return self.send_json(200, res)
            except OverflowError as exc:
                return self.fail(413, str(exc), code="PAYLOAD_TOO_LARGE")
            except (ValueError, TypeError, json.JSONDecodeError) as exc:
                return self.fail(400, str(exc), code="BAD_REQUEST")

        if raw_path.startswith("/api/auth/"):
            pid = self._parse_auth_profile_id(raw_path)
            if not pid:
                return self.fail(400, "Invalid profileId", code="BAD_REQUEST")
            try:
                req = self._read_json_body(allow_empty=False)
                res = self.server.put_auth_profile(pid, req)
                if res is None:
                    return self.fail(404, "Profile key not found", code="NOT_FOUND")
                return self.send_json(200, res)
            except OverflowError as exc:
                return self.fail(413, str(exc), code="PAYLOAD_TOO_LARGE")
            except (ValueError, TypeError, json.JSONDecodeError) as exc:
                return self.fail(400, str(exc), code="BAD_REQUEST")

        if raw_path.startswith("/api/store/"):
            col, entity_id = self._parse_store_path(raw_path)
            if col is None or col not in STORE_COLLECTIONS:
                return self.fail(403, "Store collection is not allowed", code="FORBIDDEN")
            if not entity_id or "\x00" in entity_id:
                return self.fail(400, "Invalid entity id", code="BAD_REQUEST")
            try:
                req = self._read_json_body(allow_empty=False)
                status_tag, msg, actual_rev = self.server.store_put(col, entity_id, req)
                if status_tag == "TOMBSTONE":
                    return self.send_json(409, {"error": {"code": "TOMBSTONE", "message": msg}})
                if status_tag == "CONFLICT":
                    err_body = {"code": "CONFLICT", "message": msg}
                    if actual_rev is not None:
                        err_body["actualRevision"] = actual_rev
                    return self.send_json(409, {"error": err_body})
                return self.send_json(200, {"ok": True})
            except OverflowError as exc:
                return self.fail(413, str(exc), code="PAYLOAD_TOO_LARGE")
            except (ValueError, TypeError, json.JSONDecodeError) as exc:
                return self.fail(400, str(exc), code="BAD_REQUEST")

        return self.fail(404, "Unknown local API", code="NOT_FOUND")

    def do_DELETE(self):
        if not self._verify_api_security(require_origin=True):
            return self.fail(403, "Local page token / Origin / Host rejected; reopen the launcher page", code="FORBIDDEN")
        raw_path = urlsplit(self.path).path
        if raw_path.startswith("/api/auth/"):
            pid = self._parse_auth_profile_id(raw_path)
            if not pid:
                return self.fail(400, "Invalid profileId", code="BAD_REQUEST")
            return self.send_json(200, self.server.delete_auth_profile(pid))

        if raw_path.startswith("/api/store/"):
            col, entity_id = self._parse_store_path(raw_path)
            if col is None or col not in STORE_COLLECTIONS:
                return self.fail(403, "Store collection is not allowed", code="FORBIDDEN")
            if not entity_id or "\x00" in entity_id:
                return self.fail(400, "Invalid entity id", code="BAD_REQUEST")
            try:
                req = self._read_json_body(allow_empty=True)
                status_tag, msg, actual_rev = self.server.store_delete(col, entity_id, req)
                if status_tag == "CONFLICT":
                    err_body = {"code": "CONFLICT", "message": msg}
                    if actual_rev is not None:
                        err_body["actualRevision"] = actual_rev
                    return self.send_json(409, {"error": err_body})
                return self.send_json(200, {"ok": True})
            except OverflowError as exc:
                return self.fail(413, str(exc), code="PAYLOAD_TOO_LARGE")
            except (ValueError, TypeError, json.JSONDecodeError) as exc:
                return self.fail(400, str(exc), code="BAD_REQUEST")

        return self.fail(404, "Unknown local API", code="NOT_FOUND")

    def _handle_api_get(self):
        parts = urlsplit(self.path)
        raw_path = parts.path
        if raw_path == "/api/health":
            return self.send_json(200, self.server.get_health_payload())
        if raw_path == "/api/network-info":
            return self.send_json(200, self.server.get_network_info())
        if raw_path == "/api/auth/status":
            return self.send_json(200, self.server.get_auth_status())
        if raw_path == "/api/store":
            return self.send_json(200, self.server.store_snapshot())
        if raw_path.startswith("/api/store/"):
            col, entity_id = self._parse_store_path(raw_path)
            if col is None or col not in STORE_COLLECTIONS:
                return self.fail(403, "Store collection is not allowed", code="FORBIDDEN")
            if not entity_id or "\x00" in entity_id:
                return self.fail(400, "Invalid entity id", code="BAD_REQUEST")
            val = self.server.store_get(col, entity_id)
            if val is _MISSING:
                return self.send_json(404, {"error": {"code": "NOT_FOUND", "message": "Record not found"}})
            return self.send_json(200, {"ok": True, "id": entity_id, "value": val})
        if raw_path == "/api/models":
            from urllib.parse import parse_qs
            qs = parse_qs(parts.query)
            url = (qs.get("url") or [""])[0]
            profile_id = (qs.get("profileId") or [None])[0]
            test_only = ((qs.get("testOnly") or ["false"])[0]).lower() in ("1", "true", "yes")
            envelope = {
                "url": url,
                "method": "GET",
                "headers": {"Accept": "application/json"},
                "testOnly": test_only,
            }
            if profile_id:
                envelope["profileId"] = profile_id
            return self._handle_llm_proxy(envelope)
        return self.fail(404, "Unknown local API", code="NOT_FOUND")

    def serve_static(self, head):
        if not self.valid_client_ip():
            return self.fail(403, "Client IP not allowed", code="FORBIDDEN", head=head)
        if not self.valid_host():
            return self.fail(403, "Invalid Host", code="FORBIDDEN", head=head)
        path = unquote(urlsplit(self.path).path)
        if "\\" in path or "\x00" in path:
            return self.fail(403, "Path not served", head=head)
        relative = path.lstrip("/") or "index.html"
        target = (self.server.root / relative).resolve()
        allowed = {"assets", "courses", "lecture note", "exam paper"}
        if not target.is_relative_to(self.server.root):
            return self.fail(403, "Path not served", head=head)
        parts = target.relative_to(self.server.root).parts
        if not parts or (parts != ("index.html",) and parts[0] not in allowed):
            return self.fail(403, "Path not served", head=head)
        if not target.is_file():
            return self.fail(404, "File not found", head=head)
        if target == self.server.root / "index.html":
            content = target.read_text(encoding="utf-8")
            meta = (
                f'<meta name="lh-local-token" content="{self.server.token}" />\n  '
                f'<meta name="lh-local-proxy" content="v3" />'
            )
            if "<head>" in content:
                injected = content.replace("<head>", "<head>\n  " + meta, 1)
            else:
                injected = re.sub(
                    r"<head(?:\s[^>]*)?>",
                    lambda m: m.group(0) + "\n  " + meta,
                    content,
                    count=1,
                    flags=re.IGNORECASE,
                )
            payload = injected.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            if not head:
                try:
                    self.wfile.write(payload)
                except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                    pass
            return
        with target.open("rb") as source:
            self.send_response(200)
            self.send_header("Content-Type", self.guess_type(str(target)))
            self.send_header("Content-Length", str(target.stat().st_size))
            self.end_headers()
            if not head:
                try:
                    self.copyfile(source, self.wfile)
                except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                    pass

    def _resolve_non_loopback_ip(self, hostname, target_port, target_url, test_only, method=None):
        settings_urls, auth_urls = self.server.get_registered_urls()
        matching_settings = [b for b in settings_urls if url_matches_prefix(target_url, b, method=method)]
        in_settings = bool(matching_settings)
        in_auth = any(url_matches_prefix(target_url, b, method=method) for b in auth_urls)
        is_registered = in_settings or in_auth
        scheme = urlsplit(target_url).scheme.lower()
        if not is_registered and not (test_only and scheme == "https"):
            raise ValueError("Untrusted upstream URL; save the provider profile first or use HTTPS testOnly")

        allowed_private_ips = set()
        for b in matching_settings:
            b_ip = _parse_ip_literal(urlsplit(b).hostname)
            if b_ip is not None:
                allowed_private_ips.add(b_ip)

        try:
            infos = socket.getaddrinfo(hostname, target_port, type=socket.SOCK_STREAM)
        except socket.gaierror as exc:
            # DNS resolution failure for a registered or testOnly HTTPS host is a network/upstream error (502)
            raise OSError(f"DNS lookup failed for {hostname}: {exc}") from exc

        chosen_ip = None
        for _, _, _, _, sockaddr in infos:
            raw_ip = _strip_ip_zone(sockaddr[0])
            ip_obj = ipaddress.ip_address(raw_ip)
            eff_ip = unwrap_ip(ip_obj)
            if is_always_forbidden_ip(ip_obj):
                raise ValueError("Access to link-local / cloud metadata addresses is forbidden")
            if is_restricted_non_loopback_ip(ip_obj):
                if (
                    eff_ip not in allowed_private_ips
                    or eff_ip.is_loopback
                    or eff_ip.is_multicast
                    or eff_ip.is_unspecified
                    or eff_ip.is_link_local
                    or eff_ip.is_reserved
                    or (isinstance(eff_ip, ipaddress.IPv4Address) and eff_ip in _THIS_NETWORK_V4)
                ):
                    raise ValueError("Access to private, loopback, or restricted IP addresses is forbidden")
            if chosen_ip is None:
                chosen_ip = raw_ip
        if chosen_ip is None:
            raise OSError(f"No usable address for {hostname}")
        return chosen_ip

    def _handle_llm_proxy(self, request):
        port = self.server.server_port
        conn = None
        upstream = None
        upstream_socket = None
        started = False
        finished = threading.Event()
        disconnected = threading.Event()

        def watch_disconnect():
            while not finished.wait(0.2):
                try:
                    readable, _, _ = select.select([self.connection], [], [], 0)
                    if readable and not self.connection.recv(1, socket.MSG_PEEK):
                        disconnected.set()
                        if upstream_socket:
                            upstream_socket.shutdown(socket.SHUT_RDWR)
                        return
                except OSError:
                    return

        try:
            raw_url = request.get("url", "")
            if not isinstance(raw_url, str):
                raise ValueError("URL must be a string")
            target = urlsplit(raw_url)
            method = request.get("method")
            target_port = target.port or (443 if target.scheme.lower() == "https" else 80)
            hostname = target.hostname
            if (target.scheme.lower() not in ("http", "https") or not hostname or
                    target.username is not None or target.password is not None or target.fragment or
                    "\\" in (target.netloc or "") or has_unsafe_url_path(target.path) or
                    has_query_key(target) or target_port == port):
                raise ValueError("Invalid upstream URL or loopback self-reference")

            norm_path = target.path.rstrip("/")
            endpoint = _GENERATION_ENDPOINT.search(norm_path)
            if not ((method == "GET" and norm_path.endswith("/models")) or
                    (method == "POST" and endpoint)):
                raise ValueError("Unsupported upstream method or endpoint")

            headers = request.get("headers", {})
            if headers is None:
                headers = {}
            if not isinstance(headers, dict):
                raise ValueError("Headers must be an object")

            forwarded = {}
            has_auth_header = False
            for name, value in headers.items():
                if (not isinstance(name, str) or
                        not re.fullmatch(r"[!#$%&'*+.^_`|~0-9A-Za-z-]+", name) or
                        not isinstance(value, str) or any(c in value for c in "\r\n\x00")):
                    raise ValueError("Invalid request header")
                try:
                    value.encode("latin-1")
                except UnicodeEncodeError:
                    raise ValueError("API Key / header contains unsupported characters") from None
                lname = name.lower()
                if lname in ("authorization", "x-api-key", "x-goog-api-key"):
                    has_auth_header = True
                if lname not in BLOCKED_FORWARD_HEADERS and not lname.startswith("sec-"):
                    forwarded[lname] = value

            body = request.get("body")
            if body is not None and not isinstance(body, str):
                raise ValueError("Body must be a string")
            if method == "GET" and body:
                raise ValueError("GET body is not supported")

            is_loop = loopback(hostname)
            pinned_ip = None
            if not is_loop:
                pinned_ip = self._resolve_non_loopback_ip(
                    hostname, target_port, raw_url, bool(request.get("testOnly")), method=method
                )

            # Proxy-side credential injection when browser did not send Authorization
            profile_id = request.get("profileId")
            if not has_auth_header and not request.get("keyless") and isinstance(profile_id, str) and profile_id:
                auth_entry = self.server.get_auth_entry(profile_id)
                if auth_entry is not None and not auth_entry.get("keyless"):
                    bound_url = auth_entry.get("boundUrl", "")
                    if not url_matches_prefix(raw_url, bound_url, method=method):
                        return self.fail(
                            403,
                            "接口地址已变更，请重新输入或确认复用已保存的 API Key",
                            code="URL_CHANGED",
                        )
                    protocol = auth_entry.get("protocol") or request.get("protocol")
                    if not protocol:
                        if norm_path.endswith("/messages") or hostname == "api.anthropic.com":
                            protocol = "anthropic-messages"
                        elif (endpoint and endpoint.group(1)) or hostname == "generativelanguage.googleapis.com":
                            protocol = "gemini-native"
                    if protocol == "anthropic-messages":
                        forwarded["x-api-key"] = auth_entry["key"]
                        forwarded.setdefault("anthropic-version", "2023-06-01")
                    elif protocol == "gemini-native":
                        forwarded["x-goog-api-key"] = auth_entry["key"]
                    else:
                        forwarded["authorization"] = f"Bearer {auth_entry['key']}"

            if is_loop:
                conn_type = http.client.HTTPSConnection if target.scheme == "https" else http.client.HTTPConnection
                conn = conn_type(hostname, target_port, timeout=180)
            else:
                conn_type = _PinnedHTTPSConnection if target.scheme == "https" else _PinnedHTTPConnection
                conn = conn_type(hostname, target_port, pinned_ip, timeout=180)

            route = (target.path or "/") + ("?" + target.query if target.query else "")
            conn.connect()
            upstream_socket = conn.sock
            threading.Thread(target=watch_disconnect, daemon=True).start()
            conn.request(method, route, body=body.encode("utf-8") if body else None, headers=forwarded)
            upstream = conn.getresponse()
            # http.client never follows redirects, preventing credential forwarding.
            if 300 <= upstream.status < 400:
                return self.fail(502, "Gateway returned a redirect; use its final API URL")
            self.connection.settimeout(180)
            self.send_response(upstream.status)
            self.send_header("Content-Type", upstream.getheader("Content-Type", "application/json"))
            if upstream.getheader("Content-Encoding"):
                self.send_header("Content-Encoding", upstream.getheader("Content-Encoding"))
            self.send_header("Transfer-Encoding", "chunked")
            self.send_header("Connection", "close")
            self.close_connection = True
            self.end_headers()
            started = True
            while True:
                chunk = upstream.read1(16384)
                if not chunk:
                    if upstream.length not in (None, 0):
                        raise http.client.IncompleteRead(b"", upstream.length)
                    break
                self.wfile.write(f"{len(chunk):x}\r\n".encode("ascii") + chunk + b"\r\n")
                self.wfile.flush()
            # Only a clean upstream EOF earns a final chunk. Broken streams must
            # fail in fetch(), rather than silently saving a truncated answer.
            self.wfile.write(b"0\r\n\r\n")
            self.wfile.flush()
        except (ValueError, TypeError, KeyError) as exc:
            if not started and not disconnected.is_set():
                self.fail(400, str(exc), code="BAD_REQUEST")
        except (OSError, http.client.HTTPException):
            if not started and not disconnected.is_set():
                if is_loop:
                    message = "无法连接本地网关或读取响应。请确认网关已启动，并检查端口、接口地址和所选 API 协议。"
                else:
                    message = "无法连接上游服务或读取响应。请检查服务地址、DNS、TLS 证书和所选 API 协议。"
                self.fail(502, message, code="UPSTREAM_ERROR")
        finally:
            finished.set()
            if upstream:
                upstream.close()
            if conn:
                conn.close()

    def _handle_sandbox_run(self, tier1=False):
        with self.server.lock:
            enabled = self.server.sandbox_enabled
        if not enabled:
            return self.fail(
                403,
                "复算沙盒未开启，请在 AI 设置中显式开启",
                code="SANDBOX_DISABLED",
                error_header="sandbox",
            )
        try:
            req = self._read_json_body(allow_empty=False)
        except OverflowError as exc:
            return self.fail(413, str(exc), code="PAYLOAD_TOO_LARGE", error_header="sandbox")
        except (ValueError, TypeError, json.JSONDecodeError) as exc:
            return self.fail(400, str(exc), code="BAD_REQUEST", error_header="sandbox")

        env = {k: os.environ[k] for k in ALLOWED_SANDBOX_ENV_KEYS if k in os.environ}
        env["PYTHONIOENCODING"] = "utf-8"
        env["PYTHONDONTWRITEBYTECODE"] = "1"
        timeout = self.server.run_timeout
        if tier1:
            try:
                result = _verify_tier1(req, self.server.root, env, timeout)
            except ValueError as exc:
                return self.fail(400, str(exc), code="BAD_REQUEST", error_header="sandbox")
            except OSError:
                return self.fail(500, "Could not complete verification", code="WORKER_ERROR", error_header="sandbox")
            if result.get("reason") == "invalid_input":
                return self.fail(400, result["detail"], code="BAD_REQUEST", error_header="sandbox")
            return self.send_json(200, result)

        language = req.get("language")
        if language not in ("c", "cpp", "python"):
            return self.fail(400, "language must be one of: c, cpp, python", code="BAD_REQUEST", error_header="sandbox")

        code = req.get("code")
        if not isinstance(code, str) or not code.strip():
            return self.fail(400, "code must be a non-empty string", code="BAD_REQUEST", error_header="sandbox")
        code_bytes = code.encode("utf-8")
        if len(code_bytes) > MAX_CODE_BYTES:
            return self.fail(400, "code exceeds 65536 bytes limit", code="BAD_REQUEST", error_header="sandbox")

        stdin_val = req.get("stdin", "")
        if stdin_val is None:
            stdin_val = ""
        if not isinstance(stdin_val, str):
            return self.fail(400, "stdin must be a string", code="BAD_REQUEST", error_header="sandbox")
        stdin_bytes = stdin_val.encode("utf-8")
        if len(stdin_bytes) > MAX_STDIN_BYTES:
            return self.fail(400, "stdin exceeds 16384 bytes limit", code="BAD_REQUEST", error_header="sandbox")

        t0 = time.monotonic()

        if language in ("c", "cpp"):
            compiler, fallback = ("gcc", "clang") if language == "c" else ("g++", "clang++")
            compiler_exe = _find_c_compiler(compiler) or shutil.which(fallback)
            if not compiler_exe:
                return self.send_json(200, {
                    "ok": False,
                    "language": language,
                    "stage": "unavailable",
                    "exitCode": None,
                    "stdout": "",
                    "stderr": f"本机未检测到 {compiler} 或 {fallback} 编译器",
                    "timedOut": False,
                    "truncated": False,
                    "durationMs": 0,
                })
            with tempfile.TemporaryDirectory(prefix="lh_verify_", ignore_cleanup_errors=True) as tmpdir:
                tmp_path = Path(tmpdir)
                binary, comp_res = _compile_native(language, compiler_exe, code_bytes, tmp_path, env, timeout)
                compile_stderr, comp_stderr_trunc = _truncate_utf8_text(comp_res.get("stderr", ""))
                compile_warnings = parse_compile_warnings(compile_stderr)
                result = comp_res
                stage = "compile"
                if comp_res["exitCode"] == 0 and not comp_res["timedOut"]:
                    stage = "run"
                    result = _run_subprocess_bounded(
                        [str(binary)], tmp_path, env, stdin_bytes=stdin_bytes, timeout=timeout
                    )
                return self.send_json(200, {
                    **result,
                    "ok": result["exitCode"] == 0 and not result["timedOut"],
                    "language": language,
                    "stage": stage,
                    "compileStderr": compile_stderr,
                    "compileWarnings": compile_warnings,
                    "truncated": bool(result["truncated"] or comp_res["truncated"] or comp_stderr_trunc),
                    "durationMs": int((time.monotonic() - t0) * 1000),
                })

        # Python 3 isolated execution (-I -B)
        py_exe = _find_python_executable(root=self.server.root)
        if not py_exe:
            return self.send_json(200, {
                "ok": False,
                "language": "python",
                "stage": "unavailable",
                "exitCode": None,
                "stdout": "",
                "stderr": "本机未检测到 python3 运行环境",
                "timedOut": False,
                "truncated": False,
                "durationMs": 0,
            })
        with tempfile.TemporaryDirectory(prefix="lh_verify_", ignore_cleanup_errors=True) as tmpdir:
            tmp_path = Path(tmpdir)
            (tmp_path / "main.py").write_bytes(code_bytes)
            run_res = _run_subprocess_bounded(
                [py_exe, "-I", "-B", "main.py"],
                tmp_path,
                env,
                stdin_bytes=stdin_bytes,
                timeout=timeout,
            )
            duration_ms = int((time.monotonic() - t0) * 1000)
            return self.send_json(200, {
                "ok": bool(run_res["exitCode"] == 0 and not run_res["timedOut"]),
                "language": "python",
                "stage": "run",
                "exitCode": run_res["exitCode"],
                "stdout": run_res["stdout"],
                "stderr": run_res["stderr"],
                "timedOut": run_res["timedOut"],
                "truncated": run_res["truncated"],
                "durationMs": duration_ms,
            })


def build_arg_parser():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8765, help="TCP port to listen on (default: 8765)")
    mode_group = parser.add_mutually_exclusive_group()
    mode_group.add_argument(
        "--lan",
        action="store_true",
        help="Bind on 0.0.0.0 for safe local-network (LAN) access (default)",
    )
    mode_group.add_argument(
        "--local-only",
        action="store_true",
        help="Restrict server to local loopback (127.0.0.1) only",
    )
    parser.add_argument(
        "--host",
        default=None,
        help="Explicit bind address (e.g. 0.0.0.0, 127.0.0.1, ::, or a specific LAN IP)",
    )
    parser.add_argument(
        "--no-browser",
        "--no-open",
        dest="no_browser",
        action="store_true",
        help="Do not automatically open the local browser on startup",
    )
    parser.add_argument("--data-dir", default=None, help="Directory for persistent harness store and auth files")
    parser.add_argument("--enable-run", action="store_true", help="Enable code verification sandbox on startup")
    parser.add_argument(
        "--allow-public-clients",
        action="store_true",
        help="Allow non-private/WAN client IPs when running in LAN mode (off by default)",
    )
    parser.add_argument(
        "--firewall-hint",
        action="store_true",
        help="Print a copy-pasteable Windows Defender Firewall allow command on startup",
    )
    return parser


def resolve_bind_config(args):
    if args.host is not None:
        raw_host = args.host.strip()
        if not raw_host:
            raise ValueError("--host must not be empty")
        is_loop = loopback(raw_host)
        if args.local_only and not is_loop:
            raise ValueError("--local-only cannot be combined with a non-loopback --host")
        if args.lan and is_loop:
            raise ValueError("--lan cannot be combined with a loopback --host")
        return raw_host, (not is_loop)
    if args.local_only:
        return "127.0.0.1", False
    return "0.0.0.0", True


def format_firewall_hint(port):
    return (
        "Windows Defender Firewall (run PowerShell as Administrator):\n"
        f'  New-NetFirewallRule -DisplayName "CourseHub LAN {port}" '
        f"-Direction Inbound -Protocol TCP -LocalPort {port} -Profile Private -Action Allow"
    )


def format_startup_banner(net_info, firewall_hint=False, is_windows=None):
    if is_windows is None:
        is_windows = os.name == "nt"
    mode = net_info["mode"]
    port = net_info["port"]
    lines = []
    if mode == "lan":
        lines.append("CourseHub Server (LAN mode)")
        lines.append(f"  Local:   {net_info['localUrl']}/")
        lan_urls = net_info.get("lanUrls") or []
        if lan_urls:
            lines.append(f"  LAN:     {lan_urls[0]}/")
            for extra_url in lan_urls[1:]:
                lines.append(f"           {extra_url}/")
        else:
            lines.append("  LAN:     (no active LAN IPv4 interface detected; connect to Wi-Fi/Ethernet)")
        if net_info.get("mdnsUrl"):
            lines.append(f"  mDNS:    {net_info['mdnsUrl']}/")
        if firewall_hint:
            lines.append(format_firewall_hint(port))
        elif is_windows:
            lines.append(
                f"Tip (Windows Firewall): If phones/tablets cannot connect, allow inbound TCP port {port} "
                "on Private networks (run with --firewall-hint for command)."
            )
    else:
        lines.append("CourseHub Server (local-only mode)")
        lines.append(f"  Local:   {net_info['localUrl']}/")
    lines.append("Keep this window open. Press Ctrl+C to stop.")
    return "\n".join(lines)


def main(argv=None):
    parser = build_arg_parser()
    args = parser.parse_args(argv)
    try:
        bind_host, lan_mode = resolve_bind_config(args)
    except ValueError as exc:
        parser.error(str(exc))
    enable_run = True if args.enable_run else None
    try:
        server = HarnessServer(
            (bind_host, args.port),
            data_dir=args.data_dir,
            enable_run=enable_run,
            lan_mode=lan_mode,
            allow_public_clients=args.allow_public_clients,
        )
    except OSError as exc:
        parser.exit(1, f"Cannot start server on {bind_host}:{args.port}: {exc}\n")
    net_info = server.get_network_info()
    print(format_startup_banner(net_info, firewall_hint=args.firewall_hint), flush=True)
    if not args.no_browser:
        webbrowser.open(net_info["localUrl"] + "/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

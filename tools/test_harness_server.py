"""Local-only HTTP integration tests: python -I tools/test_harness_server.py."""
from functools import lru_cache
import gzip
import http.client
import importlib.util
import ipaddress
import json
import os
from pathlib import Path
import shutil
import socket
import tempfile
import threading
import time
import unittest
from unittest import mock
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import quote

spec = importlib.util.spec_from_file_location("harness_server", Path(__file__).with_name("harness_server.py"))
bridge = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bridge)
FIRST = b'data: {"choices":[{"delta":{"content":"first"}}]}\n\n'
SECOND = b'data: [DONE]\n\n'


def setUpModule():
    # getfqdn resolves both the wildcard and the empty bind host as the machine
    # name. Share those real reverse lookups between fresh, isolated servers.
    fqdn = lru_cache(maxsize=16)(socket.getfqdn)
    def fixture_fqdn(host=""):
        return fqdn(socket.gethostname() if host in ("", "0.0.0.0") else host)

    # All integration fixtures use the same PATH. Discovery-specific tests
    # supply their own temporary executable directories and lookup functions.
    for module, name, lookup in ((socket, "getfqdn", fixture_fqdn),
                                 (shutil, "which", lru_cache(maxsize=16)(shutil.which))):
        patch = mock.patch.object(module, name, lookup)
        patch.start()
        unittest.addModuleCleanup(patch.stop)


def start_test_server(server):
    # shutdown() waits for this select interval when the fixture is idle.
    threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()


class Gateway(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        self.server.last = (self.path, dict(self.headers), None)
        if "redirect" in self.path:
            self.send_response(302)
            self.send_header("Location", "http://example.invalid/v1/models")
            self.end_headers()
            return
        status = 401 if "auth-error" in self.path else 200
        payload = json.dumps({"data": [{"id": "fake-magpie"}]}).encode()
        if "gzip" in self.path:
            payload = gzip.compress(payload)
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        if "gzip" in self.path:
            self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def do_POST(self):
        body = self.rfile.read(int(self.headers.get("Content-Length", "0")))
        self.server.last = (self.path, dict(self.headers), body)
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        if "truncated" in self.path:
            self.send_header("Content-Length", str(len(FIRST) + 100))
        self.end_headers()
        self.wfile.write(FIRST)
        self.wfile.flush()
        if "truncated" in self.path:
            return
        if "cancel" in self.path:
            self.connection.settimeout(4)
            try:
                if self.connection.recv(1) == b"":
                    self.server.cancelled.set()
            except OSError:
                pass
            return
        if "stream" in self.path:
            self.server.release.wait(4)
        self.wfile.write(SECOND)
        self.wfile.flush()


class BridgeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory()
        root = Path(cls.temp.name)
        (root / "index.html").write_text("<html><head></head><body>course</body></html>")
        (root / "assets").mkdir()
        (root / "assets" / "app.js").write_text("console.log('ok');")
        (root / "docs").mkdir()
        (root / "docs" / "secret.txt").write_text("not served")
        cls.gateway = ThreadingHTTPServer(("127.0.0.1", 0), Gateway)
        cls.gateway.cancelled = threading.Event()
        cls.gateway.release = threading.Event()
        cls.server = bridge.HarnessServer(("127.0.0.1", 0), root, data_dir=root / "data")
        for server in (cls.gateway, cls.server):
            start_test_server(server)
        cls.base = f"http://127.0.0.1:{cls.gateway.server_port}/v1"
        cls.origin = f"http://127.0.0.1:{cls.server.server_port}"

    @classmethod
    def tearDownClass(cls):
        cls.gateway.release.set()
        for server in (cls.server, cls.gateway):
            server.shutdown()
            server.server_close()
        cls.temp.cleanup()

    def request(self, method, path, body=None, headers=None):
        conn = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)
        conn.request(method, path, body=body, headers=headers or {})
        response = conn.getresponse()
        return conn, response

    def proxy(self, path="/models", method="GET", body=None, auth_headers=None, **overrides):
        envelope = {"url": self.base + path, "method": method,
                    "headers": {"Authorization": "Bearer fake-secret", "Content-Type": "application/json"},
                    "body": body}
        envelope.update(overrides)
        auth = {"Origin": self.origin, "X-LH-Token": self.server.token, "Content-Type": "application/json"}
        auth.update(auth_headers or {})
        return self.request("POST", "/api/llm", json.dumps(envelope), auth)

    def test_index_token_and_fixed_javascript_mime(self):
        for path, expected in (("/", "text/html"), ("/index.html", "text/html"),
                               ("/assets/app.js", "text/javascript")):
            conn, response = self.request("GET", path)
            self.assertEqual(response.status, 200)
            self.assertIn(expected, response.getheader("Content-Type"))
            self.assertEqual(response.getheader("X-Content-Type-Options"), "nosniff")
            self.assertEqual(response.getheader("Referrer-Policy"), "same-origin")
            data = response.read()
            if expected == "text/html":
                self.assertIn(self.server.token.encode(), data)
                self.assertEqual(response.getheader("Cache-Control"), "no-store")
            conn.close()
        conn, response = self.request("HEAD", "/")
        self.assertEqual(response.status, 200)
        self.assertEqual(response.read(), b"")
        conn.close()

    def test_static_traversal_and_private_paths_rejected(self):
        for path in ("/tools/harness_server.py", "/assets/../docs/secret.txt",
                     "/assets/%2e%2e/docs/secret.txt", "/assets/../../outside",
                     "/assets/%5c..%5cdocs/secret.txt", "/assets/"):
            conn, response = self.request("GET", path)
            self.assertIn(response.status, (403, 404), path)
            response.read()
            conn.close()

    def test_host_origin_token_checks(self):
        for headers in ({"Origin": "null"}, {"Origin": "http://evil.example"},
                        {"X-LH-Token": "stale"}, {"Host": "evil.example"},
                        {"Origin": ""}):
            conn, response = self.proxy(auth_headers=headers)
            self.assertEqual(response.status, 403)
            self.assertEqual(response.getheader("X-LH-Error"), "bridge")
            response.read()
            conn.close()
        conn, response = self.request("GET", "/", headers={"Host": "evil.example"})
        self.assertEqual(response.status, 403)
        response.read()
        conn.close()

    def test_models_credentials_and_header_filtering(self):
        conn, response = self.proxy()
        self.assertEqual(response.status, 200)
        self.assertEqual(json.loads(response.read())["data"][0]["id"], "fake-magpie")
        conn.close()
        _, headers, _ = self.gateway.last
        self.assertEqual(headers.get("authorization"), "Bearer fake-secret")
        self.assertNotIn("X-LH-Token", headers)
        self.assertNotIn("Origin", headers)

    def test_untrusted_upstreams_and_non_api_paths_rejected(self):
        for overrides in ({"url": "https://example.invalid/v1/models"},
                          {"url": self.origin + "/v1/models"},
                          {"url": "file:///v1/models"},
                          {"url": self.base + "/admin"},
                          {"url": self.base.replace("http://", "http://user:pass@") + "/models"},
                          {"method": "DELETE"}, {"headers": {"X-Test": "a\r\nb"}}):
            conn, response = self.proxy(**overrides)
            self.assertEqual(response.status, 400, overrides)
            response.read()
            conn.close()

    def test_upstream_auth_error_and_redirect(self):
        for path, status, marker in (("/models?auth-error", 401, None),
                                     ("/models?redirect", 502, "bridge")):
            conn, response = self.proxy(path)
            self.assertEqual(response.status, status)
            self.assertEqual(response.getheader("X-LH-Error"), marker)
            response.read()
            conn.close()

    def test_unicode_body_and_incremental_streaming(self):
        self.gateway.release.clear()
        body = json.dumps({"model": "fake-magpie", "messages": [{"content": "你好"}]}, ensure_ascii=False)
        conn, response = self.proxy("/chat/completions?stream", "POST", body)
        try:
            self.assertEqual(response.status, 200)
            self.assertEqual(response.read(len(FIRST)), FIRST)
            self.assertFalse(self.gateway.release.is_set())
            self.assertEqual(self.gateway.last[2].decode("utf-8"), body)
        finally:
            self.gateway.release.set()
        self.assertEqual(response.read(), SECOND)
        conn.close()

    def test_truncated_stream_is_reported_as_incomplete(self):
        conn, response = self.proxy("/chat/completions?truncated", "POST", "{}")
        self.assertEqual(response.status, 200)
        with self.assertRaises(http.client.IncompleteRead):
            response.read()
        conn.close()

    def test_abort_disconnects_upstream_while_waiting(self):
        self.gateway.cancelled.clear()
        conn, response = self.proxy("/chat/completions?cancel", "POST", "{}")
        self.assertEqual(response.read(len(FIRST)), FIRST)
        response.close()
        conn.close()
        self.assertTrue(self.gateway.cancelled.wait(3), "upstream did not see browser disconnect")

    def test_content_encoding_preserved(self):
        conn, response = self.proxy("/models?gzip")
        self.assertEqual(response.getheader("Content-Encoding"), "gzip")
        self.assertEqual(json.loads(gzip.decompress(response.read()))["data"][0]["id"], "fake-magpie")
        conn.close()

    def test_unreachable_gateway_explains_startup(self):
        sock = socket.socket()
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
        sock.close()
        conn, response = self.proxy(url=f"http://127.0.0.1:{port}/v1/models")
        self.assertEqual(response.status, 502)
        error = json.loads(response.read())["error"]
        self.assertEqual(error["code"], "UPSTREAM_ERROR")
        self.assertIn("网关已启动", error["message"])
        self.assertIn("API 协议", error["message"])
        conn.close()

    def test_remote_provider_dns_error_reports_network_settings(self):
        resolve = socket.getaddrinfo

        def lookup(host, *args, **kwargs):
            if host == "provider.example.invalid":
                raise socket.gaierror("fixture DNS failure")
            return resolve(host, *args, **kwargs)

        with mock.patch.object(socket, "getaddrinfo", side_effect=lookup):
            conn, response = self.proxy(url="https://provider.example.invalid/v1/models", testOnly=True)
            try:
                self.assertEqual(response.status, 502)
                self.assertEqual(response.getheader("X-LH-Error"), "bridge")
                error = json.loads(response.read())["error"]
                self.assertEqual(error["code"], "UPSTREAM_ERROR")
                self.assertIn("DNS", error["message"])
                self.assertIn("TLS", error["message"])
            finally:
                conn.close()

    def test_head_errors_send_no_body(self):
        for path, host in (
            ("/missing.js", f"127.0.0.1:{self.server.server_port}"),
            ("/tools/harness_server.py", f"127.0.0.1:{self.server.server_port}"),
            ("/", "evil.example"),
            ("/api/health", f"127.0.0.1:{self.server.server_port}"),
        ):
            with socket.create_connection(("127.0.0.1", self.server.server_port), timeout=5) as s:
                raw_req = f"HEAD {path} HTTP/1.1\r\nHost: {host}\r\nConnection: close\r\n\r\n".encode("ascii")
                s.sendall(raw_req)
                chunks = []
                while True:
                    chunk = s.recv(4096)
                    if not chunk:
                        break
                    chunks.append(chunk)
            raw_resp = b"".join(chunks)
            head_part, sep, body_part = raw_resp.partition(b"\r\n\r\n")
            self.assertEqual(sep, b"\r\n\r\n", f"Missing header terminator for {path}")
            self.assertEqual(body_part, b"", f"HEAD error response for {path} must not send body: {head_part!r}")


class Phase3ProxyTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name) / "site"
        self.data_dir = Path(self.temp.name) / "data"
        self.root.mkdir()
        (self.root / "index.html").write_text("<html><head></head><body>v3</body></html>", encoding="utf-8")
        self.gateway = ThreadingHTTPServer(("127.0.0.1", 0), Gateway)
        self.gateway.cancelled = threading.Event()
        self.gateway.release = threading.Event()
        self.gateway.release.set()
        self.server = bridge.HarnessServer(("127.0.0.1", 0), root=self.root, data_dir=self.data_dir)
        start_test_server(self.gateway)
        start_test_server(self.server)
        self.origin = f"http://127.0.0.1:{self.server.server_port}"
        self.gateway_base = f"http://127.0.0.1:{self.gateway.server_port}/v1"

    def tearDown(self):
        self.gateway.release.set()
        self.server.shutdown()
        self.server.server_close()
        self.gateway.shutdown()
        self.gateway.server_close()
        self.temp.cleanup()

    def api_req(self, method, path, body=None, extra_headers=None):
        headers = {"X-LH-Token": self.server.token}
        if method in ("POST", "PUT", "DELETE"):
            headers["Origin"] = self.origin
        if body is not None:
            payload = json.dumps(body, ensure_ascii=False).encode("utf-8")
            headers["Content-Type"] = "application/json; charset=utf-8"
        else:
            payload = None
        if extra_headers:
            headers.update(extra_headers)
        conn = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)
        conn.request(method, path, body=payload, headers=headers)
        resp = conn.getresponse()
        raw = resp.read()
        try:
            parsed = json.loads(raw.decode("utf-8")) if raw else None
        except ValueError:
            parsed = raw
        conn.close()
        return resp, parsed

    def test_index_injects_v3_meta_and_no_cors_headers(self):
        conn = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)
        conn.request("GET", "/")
        resp = conn.getresponse()
        html = resp.read().decode("utf-8")
        conn.close()
        self.assertEqual(resp.status, 200)
        self.assertIn(f'<meta name="lh-local-token" content="{self.server.token}" />', html)
        self.assertIn('<meta name="lh-local-proxy" content="v3" />', html)
        for h, _ in resp.getheaders():
            self.assertFalse(h.lower().startswith("access-control-allow-"))

        resp_opt, _ = self.api_req("OPTIONS", "/api/health")
        self.assertEqual(resp_opt.status, 403)
        for h, _ in resp_opt.getheaders():
            self.assertFalse(h.lower().startswith("access-control-allow-"))

    def test_get_api_security_checks(self):
        # Same-origin GET without Origin allowed
        resp, data = self.api_req("GET", "/api/health", extra_headers={"Sec-Fetch-Site": "same-origin"})
        self.assertEqual(resp.status, 200)
        self.assertEqual(data["version"], 3)
        self.assertTrue(data["proxy"])
        self.assertEqual(data["storage"], {"persistent": True, "backend": "proxy"})
        self.assertEqual(data["toolchains"], data["sandbox"]["toolchains"])
        for name in ("c", "cpp", "python", "sympy", "gcc", "clang"):
            self.assertIsInstance(data["toolchains"][name], bool)

        # Cross-site Sec-Fetch-Site rejected
        resp, _ = self.api_req("GET", "/api/health", extra_headers={"Sec-Fetch-Site": "cross-site"})
        self.assertEqual(resp.status, 403)
        self.assertEqual(resp.getheader("X-LH-Error"), "bridge")

        # Mismatched Origin on GET rejected
        resp, _ = self.api_req("GET", "/api/health", extra_headers={"Origin": "http://evil.example"})
        self.assertEqual(resp.status, 403)
        self.assertEqual(resp.getheader("X-LH-Error"), "bridge")

        # PUT without Origin rejected
        conn = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)
        conn.request(
            "PUT",
            "/api/sandbox",
            body=json.dumps({"enabled": True}),
            headers={"X-LH-Token": self.server.token, "Content-Type": "application/json"},
        )
        r = conn.getresponse()
        r.read()
        conn.close()
        self.assertEqual(r.status, 403)
        self.assertEqual(r.getheader("X-LH-Error"), "bridge")

    def test_sandbox_toggle_persists_across_server_restarts(self):
        resp, health = self.api_req("GET", "/api/health")
        self.assertEqual(resp.status, 200)
        self.assertFalse(health["sandbox"]["enabled"])
        self.assertIn("python", health["sandbox"]["toolchains"])

        resp, res = self.api_req("PUT", "/api/sandbox", {"enabled": True})
        self.assertEqual(resp.status, 200)
        self.assertTrue(res["ok"])
        self.assertTrue(res["sandbox"]["enabled"])

        # Restart a new HarnessServer on the same data_dir
        server2 = bridge.HarnessServer(("127.0.0.1", 0), root=self.root, data_dir=self.data_dir)
        try:
            self.assertTrue(server2.get_health_payload()["sandbox"]["enabled"])
        finally:
            server2.server_close()

    def test_auth_store_auto_inject_url_changed_rebind_and_delete(self):
        secret = "sk-very-secret-key-12345"
        resp, data = self.api_req("PUT", "/api/auth/prof_1", {"key": secret, "boundUrl": self.gateway_base + "/"})
        self.assertEqual(resp.status, 200)
        self.assertTrue(data["hasKey"])
        self.assertEqual(data["boundUrl"], self.gateway_base)

        # Status never returns plaintext key
        resp, status_data = self.api_req("GET", "/api/auth/status")
        self.assertEqual(resp.status, 200)
        self.assertTrue(status_data["profiles"]["prof_1"]["hasKey"])
        self.assertEqual(status_data["profiles"]["prof_1"]["boundUrl"], self.gateway_base)
        self.assertNotIn(secret, json.dumps(status_data))

        # Proxy injects Authorization when profileId matches boundUrl prefix
        resp, models = self.api_req("POST", "/api/chat", {
            "url": self.gateway_base + "/models",
            "method": "GET",
            "headers": {"Accept": "application/json"},
            "profileId": "prof_1",
        })
        self.assertEqual(resp.status, 200)
        self.assertEqual(models["data"][0]["id"], "fake-magpie")
        self.assertEqual(self.gateway.last[1].get("authorization"), f"Bearer {secret}")

        # Changed URL is blocked with 403 URL_CHANGED and never leaks old key
        self.gateway.last = None
        other_gw = ThreadingHTTPServer(("127.0.0.1", 0), Gateway)
        start_test_server(other_gw)
        try:
            other_base = f"http://127.0.0.1:{other_gw.server_port}/v1"
            resp, err = self.api_req("POST", "/api/llm", {
                "url": other_base + "/models",
                "method": "GET",
                "headers": {},
                "profileId": "prof_1",
            })
            self.assertEqual(resp.status, 403)
            self.assertEqual(resp.getheader("X-LH-Error"), "bridge")
            self.assertEqual(err["error"]["code"], "URL_CHANGED")
            self.assertFalse(hasattr(other_gw, "last"))

            # Rebind to new URL and retry
            resp, reb = self.api_req("PUT", "/api/auth/prof_1", {"rebindUrl": other_base})
            self.assertEqual(resp.status, 200)
            self.assertEqual(reb["boundUrl"], other_base)

            resp, models2 = self.api_req("POST", "/api/llm", {
                "url": other_base + "/models",
                "method": "GET",
                "headers": {},
                "profileId": "prof_1",
            })
            self.assertEqual(resp.status, 200)
            self.assertEqual(models2["data"][0]["id"], "fake-magpie")
            self.assertEqual(other_gw.last[1].get("authorization"), f"Bearer {secret}")
        finally:
            other_gw.shutdown()
            other_gw.server_close()

        # Rebind unknown profile returns 404
        resp, _ = self.api_req("PUT", "/api/auth/missing_prof", {"rebindUrl": self.gateway_base})
        self.assertEqual(resp.status, 404)

        # Delete removes key
        resp, del_res = self.api_req("DELETE", "/api/auth/prof_1")
        self.assertEqual(resp.status, 200)
        self.assertTrue(del_res["ok"])
        _, status_after = self.api_req("GET", "/api/auth/status")
        self.assertEqual(status_after["profiles"], {})

    def test_ssrf_blocking_and_registered_external_forwarding(self):
        # 169.254.169.254 always forbidden, even with testOnly or even if saved in settings
        self.api_req("PUT", "/api/store/settings/settings", {
            "value": {"version": 1, "profiles": [{"id": "meta", "baseUrl": "http://169.254.169.254/latest/v1"}]}
        })
        for url, test_only in (
            ("http://169.254.169.254/latest/v1/models", False),
            ("https://169.254.169.254/v1/models", True),
            ("https://10.0.0.5/v1/models", True),
            ("https://192.168.1.50/v1/models", True),
            ("https://unregistered.example.com/v1/models", False),
            (self.gateway_base + "/../../admin", False),
            (self.origin + "/v1/models", False),
        ):
            resp, _ = self.api_req("POST", "/api/llm", {
                "url": url,
                "method": "GET",
                "headers": {},
                "testOnly": test_only,
            })
            self.assertEqual(resp.status, 400, f"Expected 400 for {url}")
            self.assertEqual(resp.getheader("X-LH-Error"), "bridge")

        real_getaddrinfo = socket.getaddrinfo

        def fake_rebind_getaddrinfo(host, port, *args, **kwargs):
            if host in ("127.0.0.1", "localhost"):
                return real_getaddrinfo(host, port, *args, **kwargs)
            return [(socket.AF_INET, socket.SOCK_STREAM, 6, "", ("127.0.0.1", 443))]

        # Domain resolving to loopback or private IP via DNS is blocked when unregistered in settings
        with mock.patch("socket.getaddrinfo", side_effect=fake_rebind_getaddrinfo):
            resp, _ = self.api_req("POST", "/api/llm", {
                "url": "https://rebind.attacker.example/v1/models",
                "method": "GET",
                "headers": {},
                "testOnly": True,
            })
            self.assertEqual(resp.status, 400)

        # Registered external profile forwards via pinned IP connection with auto-injected key
        ext_base = "https://api.public-provider.example/v1"
        self.api_req("PUT", "/api/store/settings/settings", {
            "value": {"version": 1, "profiles": [{"id": "ext1", "baseUrl": ext_base}]}
        })
        self.api_req("PUT", "/api/auth/ext1", {"key": "sk-ext-key", "boundUrl": ext_base})

        gw_port = self.gateway.server_port

        class FakePinnedConn:
            created = []

            def __init__(self, host, port, connect_ip, timeout=180):
                self.host = host
                self.port = port
                self.connect_ip = connect_ip
                self.sock = None
                self._real = http.client.HTTPConnection("127.0.0.1", gw_port, timeout=timeout)
                FakePinnedConn.created.append((host, port, connect_ip))

            def connect(self):
                self._real.connect()
                self.sock = self._real.sock

            def request(self, method, route, body=None, headers=None):
                self._real.request(method, route, body=body, headers=headers or {})

            def getresponse(self):
                return self._real.getresponse()

            def close(self):
                self._real.close()

        def fake_public_getaddrinfo(host, port, *args, **kwargs):
            if host in ("127.0.0.1", "localhost"):
                return real_getaddrinfo(host, port, *args, **kwargs)
            return [(socket.AF_INET, socket.SOCK_STREAM, 6, "", ("93.184.216.34", 443))]

        with mock.patch("socket.getaddrinfo", side_effect=fake_public_getaddrinfo), \
             mock.patch.object(bridge, "_PinnedHTTPSConnection", FakePinnedConn):
            resp, res_json = self.api_req("POST", "/api/llm", {
                "url": ext_base + "/models",
                "method": "GET",
                "headers": {},
                "profileId": "ext1",
            })
        self.assertEqual(resp.status, 200)
        self.assertEqual(res_json["data"][0]["id"], "fake-magpie")
        self.assertEqual(FakePinnedConn.created, [("api.public-provider.example", 443, "93.184.216.34")])
        self.assertEqual(self.gateway.last[1].get("authorization"), "Bearer sk-ext-key")

    def test_phase_zero_store_collections(self):
        for collection in ("hub_mastery", "overlays", "evidence_v2"):
            with self.subTest(collection=collection):
                path = f"/api/store/{collection}/item"
                value = {"collection": collection, "revision": 1}
                resp, _ = self.api_req("PUT", path, {"value": value})
                self.assertEqual(resp.status, 200)
                resp, record = self.api_req("GET", path)
                self.assertEqual(resp.status, 200)
                self.assertEqual(record["value"], value)
                resp, snapshot = self.api_req("GET", "/api/store")
                self.assertEqual(resp.status, 200)
                self.assertEqual(snapshot["collections"][collection], [{"id": "item", "value": value}])
                resp, _ = self.api_req("DELETE", path)
                self.assertEqual(resp.status, 200)
                resp, _ = self.api_req("GET", path)
                self.assertEqual(resp.status, 404)

    def test_store_colon_ids_cas_tombstone_snapshot_and_auth_forbidden(self):
        # /api/store/auth* must always return 403
        for method, path, body in (
            ("GET", "/api/store/auth", None),
            ("GET", "/api/store/auth/prof_1", None),
            ("PUT", "/api/store/auth/prof_1", {"value": {"key": "bad"}}),
            ("DELETE", "/api/store/auth/prof_1", {}),
        ):
            resp, _ = self.api_req(method, path, body)
            self.assertEqual(resp.status, 403)

        # Colon, slash, and CJK entity ids
        cid = "j1ac:ch5:02cf69b1"
        enc_cid = quote(cid, safe="")
        resp, _ = self.api_req("PUT", f"/api/store/chats/{enc_cid}", {
            "value": {"id": cid, "revision": 1, "title": "测试/会话"},
            "expectedRevision": 1,
            "checkTombstone": True,
        })
        self.assertEqual(resp.status, 200)

        slash_id = "c-lang/第1章:测试"
        resp, _ = self.api_req("PUT", f"/api/store/evidence/{quote(slash_id, safe='')}", {
            "value": {"status": "held"}
        })
        self.assertEqual(resp.status, 200)

        resp, got = self.api_req("GET", f"/api/store/chats/{enc_cid}")
        self.assertEqual(resp.status, 200)
        self.assertEqual(got["id"], cid)
        self.assertEqual(got["value"]["revision"], 1)

        resp, snap = self.api_req("GET", "/api/store")
        self.assertEqual(resp.status, 200)
        self.assertEqual(snap["collections"]["chats"][0]["id"], cid)
        self.assertEqual(snap["collections"]["evidence"][0]["id"], slash_id)

        # CAS conflict
        resp, err = self.api_req("PUT", f"/api/store/chats/{enc_cid}", {
            "value": {"id": cid, "revision": 3},
            "expectedRevision": 2,
        })
        self.assertEqual(resp.status, 409)
        self.assertEqual(err["error"]["code"], "CONFLICT")
        self.assertEqual(err["error"]["actualRevision"], 1)

        # CAS success -> revision 2
        resp, _ = self.api_req("PUT", f"/api/store/chats/{enc_cid}", {
            "value": {"id": cid, "revision": 2},
            "expectedRevision": 1,
        })
        self.assertEqual(resp.status, 200)

        # Delete conflict then delete with tombstone
        resp, err = self.api_req("DELETE", f"/api/store/chats/{enc_cid}", {
            "expectedRevision": 1,
            "tombstone": {"deletedAt": 123},
        })
        self.assertEqual(resp.status, 409)
        self.assertEqual(err["error"]["code"], "CONFLICT")

        resp, _ = self.api_req("DELETE", f"/api/store/chats/{enc_cid}", {
            "expectedRevision": 2,
            "tombstone": {"deletedAt": 123},
        })
        self.assertEqual(resp.status, 200)

        # GET now 404, and checkTombstone PUT returns 409 TOMBSTONE
        resp, _ = self.api_req("GET", f"/api/store/chats/{enc_cid}")
        self.assertEqual(resp.status, 404)

        resp, err = self.api_req("PUT", f"/api/store/chats/{enc_cid}", {
            "value": {"id": cid, "revision": 3},
            "checkTombstone": True,
        })
        self.assertEqual(resp.status, 409)
        self.assertEqual(err["error"]["code"], "TOMBSTONE")

        # Deleting tombstone allows re-import (importBundle recovery path)
        resp, _ = self.api_req("DELETE", f"/api/store/tombstones/{quote('chats:' + cid, safe='')}", {})
        self.assertEqual(resp.status, 200)
        resp, _ = self.api_req("PUT", f"/api/store/chats/{enc_cid}", {
            "value": {"id": cid, "revision": 3},
            "checkTombstone": True,
        })
        self.assertEqual(resp.status, 200)

    def test_unwrap_ip_and_ipv4_mapped_nat64_metadata_and_saved_domain_rebinding(self):
        self.assertEqual(bridge.unwrap_ip(ipaddress.ip_address("::ffff:127.0.0.1")), ipaddress.ip_address("127.0.0.1"))
        self.assertEqual(bridge.unwrap_ip(ipaddress.ip_address("::ffff:10.0.0.8")), ipaddress.ip_address("10.0.0.8"))
        self.assertEqual(bridge.unwrap_ip(ipaddress.ip_address("64:ff9b::7f00:1")), ipaddress.ip_address("127.0.0.1"))
        self.assertEqual(bridge.unwrap_ip(ipaddress.ip_address("192.168.1.5")), ipaddress.ip_address("192.168.1.5"))

        # Direct IPv4-mapped loopback, NAT64, and IPv6 metadata literals are always rejected
        for url, test_only in (
            (f"http://[::ffff:127.0.0.1]:{self.gateway.server_port}/v1/models", False),
            ("https://[::ffff:169.254.169.254]/v1/models", True),
            ("https://[64:ff9b::169.254.169.254]/v1/models", True),
            ("https://[fd00:ec2::254]/v1/models", True),
        ):
            resp, _ = self.api_req("POST", "/api/llm", {
                "url": url,
                "method": "GET",
                "headers": {},
                "testOnly": test_only,
            })
            self.assertEqual(resp.status, 400, f"Expected 400 for {url}")

        # Saved public domain in settings MUST still block private/mapped/loopback/metadata DNS rebinding
        saved_domain_base = "https://api.public-saved.example/v1"
        self.api_req("PUT", "/api/store/settings/settings", {
            "value": {"version": 1, "profiles": [{"id": "pub1", "baseUrl": saved_domain_base}]}
        })

        real_getaddrinfo = socket.getaddrinfo
        for evil_ip in (
            "10.0.0.8",
            "192.168.1.10",
            "::ffff:127.0.0.1",
            "::ffff:0.0.0.0",
            "::ffff:224.0.0.1",
            "::ffff:10.0.0.8",
            "::ffff:169.254.169.254",
            "64:ff9b::10.0.0.1",
            "fd00:ec2::254",
        ):
            family = socket.AF_INET6 if ":" in evil_ip else socket.AF_INET

            def fake_evil_dns(host, port, *args, _ip=evil_ip, _fam=family, **kwargs):
                if host in ("127.0.0.1", "localhost"):
                    return real_getaddrinfo(host, port, *args, **kwargs)
                return [(_fam, socket.SOCK_STREAM, 6, "", (_ip, 443))]

            with mock.patch("socket.getaddrinfo", side_effect=fake_evil_dns):
                resp, _ = self.api_req("POST", "/api/llm", {
                    "url": saved_domain_base + "/models",
                    "method": "GET",
                    "headers": {},
                })
                self.assertEqual(resp.status, 400, f"Expected DNS rebinding block for {evil_ip}")

        # Explicit RFC1918 IP literal saved in settings IS allowed when getaddrinfo returns that same IP
        lan_base = "http://192.168.1.50:8080/v1"
        self.api_req("PUT", "/api/store/settings/settings", {
            "value": {"version": 1, "profiles": [{"id": "lan1", "baseUrl": lan_base}]}
        })
        gw_port = self.gateway.server_port

        class FakeLanConn:
            created = []

            def __init__(self, host, port, connect_ip, timeout=180):
                self._real = http.client.HTTPConnection("127.0.0.1", gw_port, timeout=timeout)
                self.sock = None
                FakeLanConn.created.append((host, port, connect_ip))

            def connect(self):
                self._real.connect()
                self.sock = self._real.sock

            def request(self, method, route, body=None, headers=None):
                self._real.request(method, route, body=body, headers=headers or {})

            def getresponse(self):
                return self._real.getresponse()

            def close(self):
                self._real.close()

        def fake_lan_dns(host, port, *args, **kwargs):
            if host in ("127.0.0.1", "localhost"):
                return real_getaddrinfo(host, port, *args, **kwargs)
            return [(socket.AF_INET, socket.SOCK_STREAM, 6, "", ("192.168.1.50", 8080))]

        with mock.patch("socket.getaddrinfo", side_effect=fake_lan_dns), \
             mock.patch.object(bridge, "_PinnedHTTPConnection", FakeLanConn):
            resp, res_json = self.api_req("POST", "/api/llm", {
                "url": lan_base + "/models",
                "method": "GET",
                "headers": {},
            })
        self.assertEqual(resp.status, 200)
        self.assertEqual(res_json["data"][0]["id"], "fake-magpie")
        self.assertEqual(FakeLanConn.created, [("192.168.1.50", 8080, "192.168.1.50")])

    def test_path_traversal_and_auth_url_validation(self):
        base = "https://api.public-provider.example/v1"
        self.api_req("PUT", "/api/store/settings/settings", {
            "value": {"version": 1, "profiles": [{"id": "extp", "baseUrl": base}]}
        })
        self.api_req("PUT", "/api/auth/extp", {"key": "sk-extp", "boundUrl": base})

        for bad_url in (
            base + "/../admin/models",
            base + "/%2e%2e/admin/models",
            base + "/%2E/models",
            base + "/.\\models",
            base + "/%2f../models",
            base + "/%5c../models",
            base + "/%2e%2e/internal/chat/completions",
        ):
            method = "POST" if bad_url.endswith("/chat/completions") else "GET"
            resp, _ = self.api_req("POST", "/api/llm", {
                "url": bad_url,
                "method": method,
                "headers": {},
                "profileId": "extp",
            })
            self.assertEqual(resp.status, 400, f"Expected 400 for path traversal URL: {bad_url}")

        # put_auth_profile rejects credentials, fragments, and unsafe paths on boundUrl & rebindUrl
        for bad_bound in (
            "https://user:pass@api.example.com/v1",
            "https://api.example.com/v1#frag",
            "https://api.example.com/v1/../admin",
            "https://api.example.com/v1/%2e%2e/admin",
            "https://api.example.com/v1\\bad",
        ):
            resp, _ = self.api_req("PUT", "/api/auth/bad_prof", {"key": "sk-test", "boundUrl": bad_bound})
            self.assertEqual(resp.status, 400, f"Expected 400 for boundUrl: {bad_bound}")
            resp, _ = self.api_req("PUT", "/api/auth/extp", {"rebindUrl": bad_bound})
            self.assertEqual(resp.status, 400, f"Expected 400 for rebindUrl: {bad_bound}")

    def test_raw_endpoint_chat_completions_models_and_empty_bound_url(self):
        # boundUrl ending with /chat/completions allows GET .../models and POST .../chat/completions
        chat_bound = self.gateway_base + "/chat/completions"
        resp, put_res = self.api_req("PUT", "/api/auth/prof_raw", {"key": "sk-raw-1", "boundUrl": chat_bound})
        self.assertEqual(resp.status, 200)
        self.assertEqual(put_res["boundUrl"], chat_bound)

        resp, models = self.api_req("POST", "/api/llm", {
            "url": self.gateway_base + "/models",
            "method": "GET",
            "headers": {},
            "profileId": "prof_raw",
        })
        self.assertEqual(resp.status, 200)
        self.assertEqual(models["data"][0]["id"], "fake-magpie")
        self.assertEqual(self.gateway.last[1].get("authorization"), "Bearer sk-raw-1")

        resp, _ = self.api_req("POST", "/api/llm", {
            "url": self.gateway_base + "/other/models",
            "method": "GET",
            "headers": {},
            "profileId": "prof_raw",
        })
        self.assertEqual(resp.status, 403)

        # Empty boundUrl allowed when saving key before baseUrl is entered
        resp, empty_res = self.api_req("PUT", "/api/auth/prof_empty", {"key": "sk-early", "boundUrl": ""})
        self.assertEqual(resp.status, 200)
        self.assertEqual(empty_res["boundUrl"], "")

        resp, err = self.api_req("POST", "/api/llm", {
            "url": self.gateway_base + "/models",
            "method": "GET",
            "headers": {},
            "profileId": "prof_empty",
        })
        self.assertEqual(resp.status, 403)
        self.assertEqual(err["error"]["code"], "URL_CHANGED")

        resp, reb = self.api_req("PUT", "/api/auth/prof_empty", {"rebindUrl": self.gateway_base})
        self.assertEqual(resp.status, 200)
        self.assertEqual(reb["boundUrl"], self.gateway_base)

        resp, models2 = self.api_req("POST", "/api/llm", {
            "url": self.gateway_base + "/models",
            "method": "GET",
            "headers": {},
            "profileId": "prof_empty",
        })
        self.assertEqual(resp.status, 200)
        self.assertEqual(models2["data"][0]["id"], "fake-magpie")

    def test_protocol_auth_and_query_keys(self):
        for protocol, suffix, auth_name, value in (
            ("openai-chat", "/chat/completions", "authorization", "Bearer stored"),
            ("openai-responses", "/responses", "authorization", "Bearer stored"),
            ("anthropic-messages", "/messages", "x-api-key", "stored"),
            ("gemini-native", "/models/gemini-2:generateContent", "x-goog-api-key", "stored"),
        ):
            with self.subTest(protocol=protocol):
                url = self.gateway_base + suffix
                resp, _ = self.api_req("PUT", "/api/auth/native", {"key": "stored", "boundUrl": url, "protocol": protocol})
                self.assertEqual(resp.status, 200)
                for method, target in (("POST", url), ("GET", self.gateway_base + "/models")):
                    req = {"url": target, "method": method, "profileId": "native"}
                    resp, _ = self.api_req("POST", "/api/llm", req)
                    self.assertEqual(resp.status, 200)
                    forwarded = self.gateway.last[1]
                    self.assertEqual(forwarded[auth_name], value)
                    self.assertEqual(set(forwarded) & {"authorization", "x-api-key", "x-goog-api-key"}, {auth_name})
                    if protocol == "anthropic-messages":
                        self.assertEqual(forwarded["anthropic-version"], "2023-06-01")
                    resp, _ = self.api_req("POST", "/api/llm", dict(req, headers={auth_name: "draft"}))
                    self.assertEqual(resp.status, 200)
                    self.assertEqual(self.gateway.last[1][auth_name], "draft")
                    resp, _ = self.api_req("POST", "/api/llm", dict(req, keyless=True))
                    self.assertEqual(resp.status, 200)
                    self.assertNotIn(auth_name, self.gateway.last[1])

        self.gateway.last = None
        for query in ("?key=secret", "?alt=sse&key=secret", "?%6Bey="):
            url = self.gateway_base + "/models/m:streamGenerateContent" + query
            resp, err = self.api_req("POST", "/api/llm", {"url": url, "method": "POST"})
            self.assertEqual(resp.status, 400)
            self.assertNotIn("secret", str(err))
            self.assertIsNone(self.gateway.last)

    def test_protocol_bound_url_scope(self):
        base = self.gateway_base
        for suffix in ("/messages", "/responses", "/models/m:generateContent", "/models/m:streamGenerateContent?alt=sse"):
            bound = base + suffix
            self.assertTrue(bridge.url_matches_prefix(bound, base, "POST"))
            self.assertTrue(bridge.url_matches_prefix(base + "/models", bound, "GET"))
            self.assertFalse(bridge.url_matches_prefix(base + "/other/models", bound, "GET"))
            self.assertFalse(bridge.url_matches_prefix(base + "/models?key=k", bound, "GET"))
            self.assertFalse(bridge.url_matches_prefix(base + "/models/other:generateContent", bound, "POST"))
        self.assertTrue(bridge.url_matches_prefix(base + "/models/m:streamGenerateContent?alt=sse",
                                                  base + "/models/m:generateContent", "POST"))
        self.assertFalse(bridge.url_matches_prefix(base + "/messages", base + "/responses", "POST"))

    def test_pinned_https_connection_sni_hostname(self):
        conn = bridge._PinnedHTTPSConnection("api.public-provider.example", 443, "93.184.216.34", timeout=5)
        raw_sock = mock.MagicMock()
        tls_sock = mock.MagicMock()
        with mock.patch("socket.create_connection", return_value=raw_sock) as mock_create, \
             mock.patch.object(conn._context, "wrap_socket", return_value=tls_sock) as mock_wrap:
            conn.connect()
        mock_create.assert_called_once_with(("93.184.216.34", 443), 5, None)
        mock_wrap.assert_called_once_with(raw_sock, server_hostname="api.public-provider.example")
        self.assertIs(conn.sock, tls_sock)

        # Tunnel branch sets server_hostname to _tunnel_host
        conn_tun = bridge._PinnedHTTPSConnection("proxy.internal", 8443, "93.184.216.34", timeout=5)
        conn_tun.set_tunnel("target.provider.example", 443)
        raw_sock2 = mock.MagicMock()
        tls_sock2 = mock.MagicMock()
        with mock.patch("socket.create_connection", return_value=raw_sock2), \
             mock.patch.object(conn_tun, "_tunnel") as mock_tunnel, \
             mock.patch.object(conn_tun._context, "wrap_socket", return_value=tls_sock2) as mock_wrap2:
            conn_tun.connect()
        mock_tunnel.assert_called_once_with()
        mock_wrap2.assert_called_once_with(raw_sock2, server_hostname="target.provider.example")


class ToolchainTests(unittest.TestCase):
    def test_portable_python_precedence_and_system_fallback(self):
        with tempfile.TemporaryDirectory() as tmp, \
             mock.patch.object(bridge.sys, "executable", "system-python"), \
             mock.patch.object(shutil, "which", side_effect={"python3": "path-python3", "python": "path-python"}.get):
            root = Path(tmp)
            self.assertEqual(bridge._find_python_executable(root=root), "system-python")
            for name in ("bin", "pythoncore-3.14-64", "pythoncore-3.15-64", "z-stub"):
                directory = root / "Python" / name
                directory.mkdir(parents=True)
                (directory / "python.exe").touch()
            (root / "Python/z-stub/python.exe.__target__").touch()
            expected = root / "Python/pythoncore-3.15-64/python.exe"
            self.assertEqual(bridge._find_python_executable(root=root), str(expected))

    def test_winlibs_compiler_discovery(self):
        with tempfile.TemporaryDirectory() as temp, mock.patch.dict(os.environ, {"LOCALAPPDATA": temp}), \
             mock.patch.object(bridge.sys, "platform", "win32"), mock.patch.object(shutil, "which") as which:
            which.return_value = None
            winget = Path(temp) / "Microsoft/WinGet"
            for name in ("gcc", "g++"):
                with self.subTest(name=name):
                    package = winget / f"Packages/BrechtSanders.WinLibs.POSIX_test/mingw64/bin/{name}.exe"
                    link = winget / f"Links/{name}.exe"
                    self.assertIsNone(bridge._find_c_compiler(name))
                    for binary in (package, link):
                        binary.parent.mkdir(parents=True, exist_ok=True)
                        binary.touch()
                        self.assertEqual(bridge._find_c_compiler(name), str(binary.resolve()))
            which.return_value = "path-gcc"
            self.assertEqual(bridge._find_c_compiler(), "path-gcc")

    def test_toolchain_probe_cache_and_refresh(self):
        programs = {"clang": "clang", "clang++": "clang++"}
        with mock.patch.dict(os.environ, {"LOCALAPPDATA": ""}), \
             mock.patch.object(shutil, "which", side_effect=programs.get), \
             mock.patch.object(bridge, "_find_python_executable", return_value="test-python") as find, \
             mock.patch.object(bridge.subprocess, "run") as probe, \
             mock.patch.dict(bridge._SYMPY_PROBE_CACHE, clear=True):
            probe.return_value.returncode = 0
            tools = bridge.detect_toolchains(refresh=True)
            find.assert_called_once_with(root=None)
            self.assertEqual(tools, {"c": True, "cpp": True, "gcc": False, "clang": True,
                                     "python": True, "sympy": True})
            probe.assert_called_once_with(["test-python", "-I", "-B", "-c", "import sympy"],
                                         stdout=bridge.subprocess.DEVNULL, stderr=bridge.subprocess.DEVNULL, timeout=5)
            probe.return_value.returncode = 1
            self.assertTrue(bridge.detect_toolchains()["sympy"])
            programs.clear()
            programs["gcc"] = "gcc"
            tools = bridge.detect_toolchains(refresh=True)
            self.assertEqual(tools, {"c": True, "cpp": False, "gcc": True, "clang": False,
                                     "python": True, "sympy": False})
            self.assertFalse(bridge.detect_toolchains()["sympy"])
            self.assertEqual(probe.call_count, 2)
            find.return_value = "another-python"
            probe.return_value.returncode = 0
            self.assertTrue(bridge.detect_toolchains()["sympy"])
            self.assertEqual(probe.call_count, 3)

    def test_parse_compiler_diagnostics(self):
        stderr = "\n".join((
            "main.c:4:14: warning: narrowing conversion [-Wconversion]",
            "main.c:9: note: previous declaration",
            r"C:\tmp\main.c:12: error: missing expression",
            "main.c:20:1: fatal error: missing header",
            "main.c:30: warning: unused parameter [-Wunused-parameter]",
        ))
        expected = [
            {"line": 4, "col": 14, "flag": "-Wconversion", "severity": "warning", "message": "narrowing conversion"},
            {"line": 12, "col": None, "flag": "", "severity": "error", "message": "missing expression"},
            {"line": 20, "col": 1, "flag": "", "severity": "fatal error", "message": "missing header"},
            {"line": 30, "col": None, "flag": "-Wunused-parameter", "severity": "warning", "message": "unused parameter"},
        ]
        self.assertEqual(bridge.parse_compile_warnings(stderr), expected)
        self.assertEqual(bridge.parse_compile_warnings(stderr, max_items=2), expected[:2])


class Phase3SandboxTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name) / "site"
        self.data_dir = Path(self.temp.name) / "data"
        self.root.mkdir()
        (self.root / "index.html").write_text("<html><head></head><body></body></html>", encoding="utf-8")
        self.server = bridge.HarnessServer(
            ("127.0.0.1", 0),
            root=self.root,
            data_dir=self.data_dir,
            enable_run=False,
        )
        start_test_server(self.server)
        self.origin = f"http://127.0.0.1:{self.server.server_port}"

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.temp.cleanup()

    def run_req(self, body, method="POST", path="/api/run"):
        conn = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=10)
        conn.request(
            method,
            path,
            body=json.dumps(body, ensure_ascii=False).encode("utf-8"),
            headers={
                "Origin": self.origin,
                "X-LH-Token": self.server.token,
                "Content-Type": "application/json",
            },
        )
        resp = conn.getresponse()
        data = json.loads(resp.read().decode("utf-8"))
        conn.close()
        return resp, data

    def test_sandbox_disabled_returns_403(self):
        resp, data = self.run_req({"language": "python", "code": "print(1)"})
        self.assertEqual(resp.status, 403)
        self.assertEqual(resp.getheader("X-LH-Error"), "sandbox")
        self.assertEqual(data["error"]["code"], "SANDBOX_DISABLED")

    def test_python_isolated_env_sympy_timeout_truncation_and_validation(self):
        self.run_req({"enabled": True}, method="PUT", path="/api/sandbox")

        # Validation failures
        for bad in (
            {"language": "rust", "code": "fn main(){}"},
            {"language": "python", "code": "   "},
            {"language": "python", "code": "a" * 65537},
            {"language": "python", "code": "print(1)", "stdin": "x" * 16385},
        ):
            resp, _ = self.run_req(bad)
            self.assertEqual(resp.status, 400)

        # Python -I does not expose APPDATA / custom secrets and handles stdin
        with mock.patch.dict(os.environ, {"APPDATA": "SECRET_APPDATA_PATH", "MY_API_KEY": "sk-secret"}):
            resp, res = self.run_req({
                "language": "python",
                "code": (
                    "import os, sys\n"
                    "val = int(sys.stdin.read().strip())\n"
                    "print(val * 2, os.environ.get('APPDATA', 'NONE'), os.environ.get('MY_API_KEY', 'NONE'))\n"
                ),
                "stdin": "21\n",
            })
        self.assertEqual(resp.status, 200)
        self.assertTrue(res["ok"])
        self.assertEqual(res["stage"], "run")
        self.assertEqual(res["exitCode"], 0)
        self.assertEqual(res["stdout"].strip(), "42 NONE NONE")
        self.assertFalse(res["timedOut"])
        self.assertFalse(res["truncated"])

        # SymPy test when available on host
        if self.server.toolchains.get("sympy"):
            resp, sym_res = self.run_req({
                "language": "python",
                "code": "import sympy as sp\nx = sp.Symbol('x')\nprint(sp.factor(x**2 - 1))\n",
            })
            self.assertEqual(resp.status, 200)
            self.assertTrue(sym_res["ok"])
            self.assertEqual(sym_res["stdout"].strip(), "(x - 1)*(x + 1)")

        # Timeout kills infinite loop
        with mock.patch.object(self.server, "run_timeout", 0.25):
            resp, to_res = self.run_req({"language": "python", "code": "while True:\n    pass\n"})
        self.assertEqual(resp.status, 200)
        self.assertFalse(to_res["ok"])
        self.assertTrue(to_res["timedOut"])

        # >64KB output truncation
        resp, tr_res = self.run_req({
            "language": "python",
            "code": "import sys\nsys.stdout.write('A' * 70000)\n",
        })
        self.assertEqual(resp.status, 200)
        self.assertTrue(tr_res["ok"])
        self.assertTrue(tr_res["truncated"])
        self.assertEqual(len(tr_res["stdout"].encode("utf-8")), 65536)

    def test_c_and_cpp_compilation_and_execution(self):
        self.run_req({"enabled": True}, method="PUT", path="/api/sandbox")

        if self.server.toolchains["c"]:
            resp, res = self.run_req({
                "language": "c",
                "code": '#include <stdio.h>\n#include <math.h>\nint main(void){int n=0; scanf("%d",&n); printf("%.0f\\n", sqrt((double)n)); return 0;}\n',
                "stdin": "144\n",
            })
            self.assertEqual(resp.status, 200)
            self.assertTrue(res["ok"])
            self.assertEqual(res["stage"], "run")
            self.assertEqual(res["stdout"].strip(), "12")

            resp, err_res = self.run_req({
                "language": "c",
                "code": "int main(void){ return undefined_sym; }\n",
            })
            self.assertEqual(resp.status, 200)
            self.assertFalse(err_res["ok"])
            self.assertEqual(err_res["stage"], "compile")
            self.assertNotEqual(err_res["exitCode"], 0)
            self.assertTrue(len(err_res["stderr"]) > 0)
        else:
            resp, unavail = self.run_req({"language": "c", "code": "int main(void){return 0;}"})
            self.assertEqual(resp.status, 200)
            self.assertFalse(unavail["ok"])
            self.assertEqual(unavail["stage"], "unavailable")

            recorded_cmds = []

            def fake_run(cmd, cwd, env, stdin_bytes=b"", timeout=10.0):
                recorded_cmds.append((cmd, env))
                return {"exitCode": 0, "stdout": "ok\n", "stderr": "", "timedOut": False, "truncated": False}

            with mock.patch("shutil.which", return_value="/usr/bin/gcc"), \
                 mock.patch.object(bridge, "_run_subprocess_bounded", side_effect=fake_run):
                resp, mock_res = self.run_req({"language": "c", "code": "int main(void){return 0;}"})
            self.assertEqual(resp.status, 200)
            self.assertTrue(mock_res["ok"])
            self.assertIn("-std=c11", recorded_cmds[0][0])
            self.assertIn("-lm", recorded_cmds[0][0])
            self.assertIn("-Wconversion", recorded_cmds[0][0])
            self.assertNotIn("APPDATA", recorded_cmds[0][1])

        if self.server.toolchains["cpp"]:
            resp, cpp_res = self.run_req({
                "language": "cpp",
                "code": '#include <iostream>\n#include <vector>\nint main(){std::vector<int> v={1,2,3}; std::cout << v.size() << "\\n"; return 0;}\n',
            })
            self.assertEqual(resp.status, 200)
            self.assertTrue(cpp_res["ok"])
            self.assertEqual(cpp_res["stage"], "run")
            self.assertEqual(cpp_res["stdout"].strip(), "3")
        else:
            resp, unavail = self.run_req({"language": "cpp", "code": "int main(){return 0;}"})
            self.assertEqual(resp.status, 200)
            self.assertFalse(unavail["ok"])
            self.assertEqual(unavail["stage"], "unavailable")

    def test_compile_diagnostics_survive_success_and_failure(self):
        self.run_req({"enabled": True}, method="PUT", path="/api/sandbox")
        warning = "main.c:4:14: warning: narrowing conversion [-Wconversion]\n"
        # Place a three-byte character across the 16 KiB cutoff.
        prefix = warning.ljust(bridge.MAX_COMPILE_STDERR_BYTES - 1)
        compiler_stderr = prefix + "中"
        run_result = {"exitCode": 0, "stdout": "42\n", "stderr": "runtime output",
                      "timedOut": False, "truncated": False}
        for exit_code in (0, 1):
            with self.subTest(exit_code=exit_code):
                compile_result = dict(run_result, exitCode=exit_code, stdout="", stderr=compiler_stderr)
                results = [compile_result] if exit_code else [compile_result, run_result]
                with mock.patch.dict(os.environ, {"LOCALAPPDATA": ""}), \
                     mock.patch.object(shutil, "which", side_effect={"clang": "clang"}.get), \
                     mock.patch.object(bridge, "_run_subprocess_bounded", side_effect=results) as run:
                    resp, data = self.run_req({"language": "c", "code": "int main(void) { return 0; }"})
                self.assertEqual(resp.status, 200)
                self.assertEqual(run.call_count, len(results))
                command = run.call_args_list[0].args[0]
                binary = "main.exe" if os.name == "nt" else "main"
                self.assertEqual(command, ["clang", "-std=c11", "-O0", "-Wall", "-Wextra", "-Wconversion",
                                           "main.c", "-o", binary, "-lm"])
                self.assertEqual(data["ok"], exit_code == 0)
                self.assertEqual(data["exitCode"], exit_code)
                self.assertEqual(data["stage"], "compile" if exit_code else "run")
                self.assertEqual(data["stderr"], compiler_stderr if exit_code else run_result["stderr"])
                self.assertEqual(data["compileStderr"], prefix)
                self.assertEqual(data["compileWarnings"], [{"line": 4, "col": 14, "severity": "warning",
                                                            "message": "narrowing conversion", "flag": "-Wconversion"}])
                self.assertTrue(data["truncated"])

    def test_large_stdin_timeout_and_multibyte_utf8_truncation(self):
        self.run_req({"enabled": True}, method="PUT", path="/api/sandbox")

        # 16KB stdin + infinite loop that never reads stdin must still time out cleanly without pipe deadlock
        t0 = time.monotonic()
        with mock.patch.object(self.server, "run_timeout", 0.25):
            resp, to_res = self.run_req({
                "language": "python",
                "code": "while True:\n    pass\n",
                "stdin": "A" * 16384,
            })
        elapsed = time.monotonic() - t0
        self.assertEqual(resp.status, 200)
        self.assertFalse(to_res["ok"])
        self.assertTrue(to_res["timedOut"])
        self.assertLess(elapsed, 6.0)

        # 16KB stdin read normally
        resp, ok_res = self.run_req({
            "language": "python",
            "code": "import sys\nprint(len(sys.stdin.read()))\n",
            "stdin": "B" * 16384,
        })
        self.assertEqual(resp.status, 200)
        self.assertTrue(ok_res["ok"])
        self.assertEqual(ok_res["stdout"].strip(), "16384")

        # Multi-byte UTF-8 >64KB truncation must not emit trailing U+FFFD
        resp, utf8_res = self.run_req({
            "language": "python",
            "code": "import sys\nsys.stdout.write('中' * 25000)\n",
        })
        self.assertEqual(resp.status, 200)
        self.assertTrue(utf8_res["ok"])
        self.assertTrue(utf8_res["truncated"])
        self.assertNotIn("�", utf8_res["stdout"])
        self.assertEqual(len(utf8_res["stdout"].encode("utf-8")), 65535)


class LanModeTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name) / "site"
        self.data_dir = Path(self.temp.name) / "data"
        self.root.mkdir()
        (self.root / "index.html").write_text("<html><head></head><body>lan-course</body></html>", encoding="utf-8")
        (self.root / "assets").mkdir()
        (self.root / "assets" / "app.js").write_text("console.log('lan');", encoding="utf-8")
        self.gateway = ThreadingHTTPServer(("127.0.0.1", 0), Gateway)
        self.gateway.cancelled = threading.Event()
        self.gateway.release = threading.Event()
        self.gateway.release.set()
        self.lan_server = bridge.HarnessServer(("0.0.0.0", 0), root=self.root, data_dir=self.data_dir)
        self.local_server = bridge.HarnessServer(("127.0.0.1", 0), root=self.root, data_dir=self.data_dir)
        for srv in (self.gateway, self.lan_server, self.local_server):
            start_test_server(srv)
        self.gateway_base = f"http://127.0.0.1:{self.gateway.server_port}/v1"

    def tearDown(self):
        self.gateway.release.set()
        for srv in (self.lan_server, self.local_server, self.gateway):
            srv.shutdown()
            srv.server_close()
        self.temp.cleanup()

    def _req(self, server, method, path, body=None, headers=None, connect_host="127.0.0.1"):
        conn = http.client.HTTPConnection(connect_host, server.server_port, timeout=5)
        payload = json.dumps(body, ensure_ascii=False).encode("utf-8") if isinstance(body, dict) else body
        hdrs = dict(headers or {})
        if isinstance(body, dict) and "Content-Type" not in hdrs:
            hdrs["Content-Type"] = "application/json; charset=utf-8"
        conn.request(method, path, body=payload, headers=hdrs)
        resp = conn.getresponse()
        raw = resp.read()
        try:
            parsed = json.loads(raw.decode("utf-8")) if raw else None
        except ValueError:
            parsed = raw
        conn.close()
        return resp, parsed, raw

    def test_lan_and_local_host_validation_and_dns_rebinding_rejection(self):
        self.assertTrue(self.lan_server.lan_mode)
        self.assertFalse(self.local_server.lan_mode)
        port = self.lan_server.server_port
        local_port = self.local_server.server_port

        # Valid hosts in LAN mode
        valid_lan_hosts = [
            f"127.0.0.1:{port}",
            f"localhost:{port}",
            f"[::1]:{port}",
            f"192.168.1.42:{port}",
            f"10.0.0.5:{port}",
            f"172.20.10.2:{port}",
            f"169.254.12.34:{port}",
            f"[fd00::1]:{port}",
            f"[fe80::1]:{port}",
            f"my-laptop.local:{port}",
            f"My-Laptop.LOCAL:{port}",
        ]
        if self.lan_server.host_machine_name:
            valid_lan_hosts.append(f"{self.lan_server.host_machine_name}:{port}")
        for host in valid_lan_hosts:
            resp, _, raw = self._req(self.lan_server, "GET", "/", headers={"Host": host})
            self.assertEqual(resp.status, 200, f"Expected 200 for LAN Host {host}")
            html = raw.decode("utf-8")
            self.assertIn(f'<meta name="lh-local-token" content="{self.lan_server.token}" />', html)
            self.assertIn('<meta name="lh-local-proxy" content="v3" />', html)
            self.assertEqual(resp.getheader("Cache-Control"), "no-store")
            self.assertEqual(resp.getheader("Cross-Origin-Resource-Policy"), "same-origin")
            self.assertEqual(resp.getheader("Referrer-Policy"), "same-origin")
            for h, _ in resp.getheaders():
                self.assertFalse(h.lower().startswith("access-control-allow-"))

        # Rejected hosts in LAN mode (DNS rebinding, public IPs, metadata, mapped IPv6, wrong port)
        rejected_lan_hosts = [
            f"evil.com:{port}",
            f"attacker.example:{port}",
            f"localhost.evil.com:{port}",
            f"192.168.1.5.nip.io:{port}",
            f"evil.local.com:{port}",
            f"sub.evil.local:{port}",
            f"93.184.216.34:{port}",
            f"8.8.8.8:{port}",
            f"172.15.0.1:{port}",
            f"172.32.0.1:{port}",
            f"169.254.169.254:{port}",
            f"[fd00:ec2::254]:{port}",
            f"[::ffff:127.0.0.1]:{port}",
            f"[::ffff:192.168.1.5]:{port}",
            f"[2001:4860:4860::8888]:{port}",
            f"192.168.1.42:{port + 1}",
            "192.168.1.42",
        ]
        for host in rejected_lan_hosts:
            resp, _, _ = self._req(self.lan_server, "GET", "/", headers={"Host": host})
            self.assertEqual(resp.status, 403, f"Expected 403 for static Host {host}")
            resp_api, _, _ = self._req(
                self.lan_server,
                "GET",
                "/api/health",
                headers={"Host": host, "X-LH-Token": self.lan_server.token},
            )
            self.assertEqual(resp_api.status, 403, f"Expected 403 for API Host {host}")

        # Local-only server MUST reject LAN IPs and .local hostnames
        for host in (f"192.168.1.42:{local_port}", f"10.0.0.5:{local_port}", f"my-laptop.local:{local_port}"):
            resp, _, _ = self._req(self.local_server, "GET", "/", headers={"Host": host})
            self.assertEqual(resp.status, 403, f"Expected 403 on local-only server for Host {host}")

    def test_lan_origin_csrf_and_api_store_and_llm_proxy_to_host_loopback(self):
        port = self.lan_server.server_port
        lan_host = f"192.168.1.42:{port}"
        lan_origin = f"http://{lan_host}"
        token = self.lan_server.token

        # Cross-origin CSRF attempts MUST be rejected
        for bad_headers in (
            {"Host": lan_host, "Origin": f"http://127.0.0.1:{port}", "X-LH-Token": token},
            {"Host": lan_host, "Origin": f"http://192.168.1.99:{port}", "X-LH-Token": token},
            {"Host": lan_host, "Origin": f"https://{lan_host}", "X-LH-Token": token},
            {"Host": lan_host, "Origin": f"http://evil.com:{port}", "X-LH-Token": token},
            {"Host": lan_host, "Origin": "null", "X-LH-Token": token},
            {"Host": lan_host, "X-LH-Token": token},  # missing Origin on PUT
            {"Host": lan_host, "Origin": lan_origin, "Sec-Fetch-Site": "cross-site", "X-LH-Token": token},
        ):
            resp, _, _ = self._req(
                self.lan_server,
                "PUT",
                "/api/store/chats/lan-csrf",
                body={"value": {"title": "csrf"}},
                headers=bad_headers,
            )
            self.assertEqual(resp.status, 403, f"Expected 403 for {bad_headers}")

        # Valid same-origin LAN PUT + GET on /api/store works
        resp, put_data, _ = self._req(
            self.lan_server,
            "PUT",
            "/api/store/chats/lan-chat-1",
            body={"value": {"id": "lan-chat-1", "revision": 1, "title": "Phone Session"}},
            headers={"Host": lan_host, "Origin": lan_origin, "X-LH-Token": token},
        )
        self.assertEqual(resp.status, 200)
        self.assertTrue(put_data["ok"])

        resp, got_data, _ = self._req(
            self.lan_server,
            "GET",
            "/api/store/chats/lan-chat-1",
            headers={"Host": lan_host, "X-LH-Token": token},
        )
        self.assertEqual(resp.status, 200)
        self.assertEqual(got_data["value"]["title"], "Phone Session")

        # Case-insensitive .local Host vs Origin match succeeds
        resp, _, _ = self._req(
            self.lan_server,
            "PUT",
            "/api/store/chats/lan-mdns-1",
            body={"value": {"id": "lan-mdns-1", "revision": 1}},
            headers={
                "Host": f"My-Host.LOCAL:{port}",
                "Origin": f"http://my-host.local:{port}",
                "X-LH-Token": token,
            },
        )
        self.assertEqual(resp.status, 200)

        # LAN client transparently proxies to host PC's 127.0.0.1 LLM gateway
        resp, models_data, _ = self._req(
            self.lan_server,
            "POST",
            "/api/llm",
            body={"url": self.gateway_base + "/models", "method": "GET", "headers": {}},
            headers={"Host": lan_host, "Origin": lan_origin, "X-LH-Token": token},
        )
        self.assertEqual(resp.status, 200)
        self.assertEqual(models_data["data"][0]["id"], "fake-magpie")

        # SSRF to metadata / unregistered private IP remains strictly blocked in LAN mode
        for bad_url in (
            "http://169.254.169.254/latest/v1/models",
            "https://[fd00:ec2::254]/v1/models",
            "http://192.168.1.99:11434/v1/models",
            f"http://192.168.1.42:{port}/v1/models",
        ):
            resp, _, _ = self._req(
                self.lan_server,
                "POST",
                "/api/llm",
                body={"url": bad_url, "method": "GET", "headers": {}, "testOnly": True},
                headers={"Host": lan_host, "Origin": lan_origin, "X-LH-Token": token},
            )
            self.assertEqual(resp.status, 400, f"Expected SSRF 400 for {bad_url}")

    def test_client_ip_filtering_private_vs_public(self):
        # Unit checks on is_allowed_client_ip
        for ip in ("127.0.0.1", "::1", "::ffff:127.0.0.1"):
            self.assertTrue(bridge.is_allowed_client_ip(ip, lan_mode=False))
            self.assertTrue(bridge.is_allowed_client_ip(ip, lan_mode=True))
        for ip in (
            "10.0.0.2",
            "172.16.0.5",
            "172.31.255.254",
            "192.168.6.50",
            "::ffff:192.168.6.50",
            "169.254.10.20",
            "fd00::42",
            "fc00::1",
            "fe80::1%eth0",
        ):
            self.assertFalse(bridge.is_allowed_client_ip(ip, lan_mode=False), ip)
            self.assertTrue(bridge.is_allowed_client_ip(ip, lan_mode=True), ip)
        for pub_ip in (
            "8.8.8.8",
            "93.184.216.34",
            "::ffff:8.8.8.8",
            "2001:4860:4860::8888",
            "172.15.0.1",
            "172.32.0.1",
            "100.64.0.1",
            "198.18.0.1",
            "169.254.169.254",
            "fd00:ec2::254",
            "0.0.0.0",
            "224.0.0.1",
            "",
            "not-an-ip",
        ):
            self.assertFalse(bridge.is_allowed_client_ip(pub_ip, lan_mode=True, allow_public_clients=False), pub_ip)

        self.assertTrue(bridge.is_allowed_client_ip("93.184.216.34", lan_mode=True, allow_public_clients=True))
        self.assertFalse(bridge.is_allowed_client_ip("0.0.0.0", lan_mode=True, allow_public_clients=True))

        # Integration check: public client IP blocked on static & API, allowed only when allow_public_clients=True
        port = self.lan_server.server_port
        with mock.patch.object(bridge.Handler, "_client_ip", return_value="93.184.216.34"):
            resp_s, _, _ = self._req(self.lan_server, "GET", "/", headers={"Host": f"192.168.1.42:{port}"})
            self.assertEqual(resp_s.status, 403)
            resp_a, _, _ = self._req(
                self.lan_server,
                "GET",
                "/api/network-info",
                headers={"Host": f"192.168.1.42:{port}", "X-LH-Token": self.lan_server.token},
            )
            self.assertEqual(resp_a.status, 403)

            self.lan_server.allow_public_clients = True
            try:
                resp_ok, _, _ = self._req(self.lan_server, "GET", "/", headers={"Host": f"192.168.1.42:{port}"})
                self.assertEqual(resp_ok.status, 200)
            finally:
                self.lan_server.allow_public_clients = False

    def test_network_info_endpoint_and_lan_ip_detection(self):
        # LAN server /api/network-info requires token and valid host
        resp_no_tok, _, _ = self._req(self.lan_server, "GET", "/api/network-info")
        self.assertEqual(resp_no_tok.status, 403)

        with mock.patch.object(bridge, "detect_lan_ipv4_addresses", return_value=["192.168.6.134", "10.0.0.8"]):
            resp, info, _ = self._req(
                self.lan_server,
                "GET",
                "/api/network-info",
                headers={"X-LH-Token": self.lan_server.token},
            )
        self.assertEqual(resp.status, 200)
        self.assertTrue(info["ok"])
        self.assertEqual(info["mode"], "lan")
        self.assertEqual(info["bindHost"], "0.0.0.0")
        self.assertEqual(info["port"], self.lan_server.server_port)
        self.assertEqual(info["localUrl"], f"http://127.0.0.1:{self.lan_server.server_port}")
        self.assertEqual(
            info["lanUrls"],
            [
                f"http://192.168.6.134:{self.lan_server.server_port}",
                f"http://10.0.0.8:{self.lan_server.server_port}",
            ],
        )
        self.assertEqual(info["primaryLanUrl"], f"http://192.168.6.134:{self.lan_server.server_port}")

        # Health includes network mode
        resp_h, health_lan, _ = self._req(
            self.lan_server,
            "GET",
            "/api/health",
            headers={"X-LH-Token": self.lan_server.token},
        )
        self.assertEqual(resp_h.status, 200)
        self.assertEqual(health_lan["network"], {"mode": "lan"})

        # Local-only server /api/network-info returns mode=local and empty lanUrls
        resp_l, local_info, _ = self._req(
            self.local_server,
            "GET",
            "/api/network-info",
            headers={"X-LH-Token": self.local_server.token},
        )
        self.assertEqual(resp_l.status, 200)
        self.assertEqual(local_info["mode"], "local")
        self.assertEqual(local_info["lanUrls"], [])
        self.assertIsNone(local_info["primaryLanUrl"])
        self.assertIsNone(local_info["mdnsUrl"])

        # detect_lan_ipv4_addresses filters virtual/TUN/APIPA/loopback and prioritizes primary RFC 1918 IP
        fake_addrinfo = [
            (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("127.0.0.1", 0)),
            (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("169.254.12.34", 0)),
            (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("198.18.0.0", 0)),
            (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("198.18.0.1", 0)),
            (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("93.184.216.34", 0)),
            (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("192.168.56.1", 0)),
            (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("172.24.0.1", 0)),
            (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("192.168.6.134", 0)),
            (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("10.0.1.25", 0)),
        ]
        with mock.patch.object(bridge, "_probe_primary_lan_ipv4", return_value="10.0.1.25"), \
             mock.patch("socket.getaddrinfo", return_value=fake_addrinfo):
            ips = bridge.detect_lan_ipv4_addresses()
        self.assertEqual(ips, ["10.0.1.25", "192.168.6.134", "192.168.56.1", "172.24.0.1"])

        # When UDP probe hits VPN TUN (returns None), falls back cleanly to real RFC 1918 IPs
        with mock.patch.object(bridge, "_probe_primary_lan_ipv4", return_value=None), \
             mock.patch("socket.getaddrinfo", return_value=fake_addrinfo):
            ips_no_primary = bridge.detect_lan_ipv4_addresses()
        self.assertEqual(ips_no_primary[0], "192.168.6.134")
        self.assertNotIn("198.18.0.0", ips_no_primary)
        self.assertNotIn("169.254.12.34", ips_no_primary)

    def test_cli_flags_bind_resolution_and_startup_banner(self):
        parser = bridge.build_arg_parser()
        # Default -> LAN mode on 0.0.0.0
        args_default = parser.parse_args([])
        self.assertEqual(bridge.resolve_bind_config(args_default), ("0.0.0.0", True))
        self.assertFalse(args_default.no_browser)
        self.assertFalse(args_default.allow_public_clients)

        # --local-only -> 127.0.0.1, lan_mode=False
        args_local = parser.parse_args(["--local-only", "--no-open"])
        self.assertEqual(bridge.resolve_bind_config(args_local), ("127.0.0.1", False))
        self.assertTrue(args_local.no_browser)

        # --lan --no-browser
        args_lan = parser.parse_args(["--lan", "--no-browser", "--firewall-hint"])
        self.assertEqual(bridge.resolve_bind_config(args_lan), ("0.0.0.0", True))
        self.assertTrue(args_lan.no_browser)
        self.assertTrue(args_lan.firewall_hint)

        # Explicit --host
        self.assertEqual(bridge.resolve_bind_config(parser.parse_args(["--host", "192.168.6.134"])), ("192.168.6.134", True))
        self.assertEqual(bridge.resolve_bind_config(parser.parse_args(["--host", "127.0.0.1"])), ("127.0.0.1", False))
        with self.assertRaises(ValueError):
            bridge.resolve_bind_config(parser.parse_args(["--local-only", "--host", "0.0.0.0"]))
        with self.assertRaises(ValueError):
            bridge.resolve_bind_config(parser.parse_args(["--lan", "--host", "127.0.0.1"]))

        # Startup banner formatting
        lan_banner = bridge.format_startup_banner(
            {
                "mode": "lan",
                "port": 8765,
                "localUrl": "http://127.0.0.1:8765",
                "lanUrls": ["http://192.168.6.134:8765"],
                "mdnsUrl": "http://MYPC.local:8765",
            },
            firewall_hint=False,
            is_windows=True,
        )
        self.assertIn("http://127.0.0.1:8765/", lan_banner)
        self.assertIn("http://192.168.6.134:8765/", lan_banner)
        self.assertIn("Windows Firewall", lan_banner)

        fw_banner = bridge.format_startup_banner(
            {
                "mode": "lan",
                "port": 8765,
                "localUrl": "http://127.0.0.1:8765",
                "lanUrls": ["http://192.168.6.134:8765"],
                "mdnsUrl": None,
            },
            firewall_hint=True,
            is_windows=True,
        )
        self.assertIn("New-NetFirewallRule", fw_banner)
        self.assertIn("-LocalPort 8765", fw_banner)

        local_banner = bridge.format_startup_banner(
            {"mode": "local", "port": 8765, "localUrl": "http://127.0.0.1:8765", "lanUrls": [], "mdnsUrl": None},
            is_windows=True,
        )
        self.assertIn("local-only mode", local_banner)
        self.assertNotIn("Windows Firewall", local_banner)

    def test_real_host_lan_interface_live_connection(self):
        lan_ips = bridge.detect_lan_ipv4_addresses()
        if not lan_ips:
            self.skipTest("No active LAN IPv4 interface on host")
        lan_ip = lan_ips[0]
        port = self.lan_server.server_port
        resp, _, raw = self._req(self.lan_server, "GET", "/", connect_host=lan_ip)
        self.assertEqual(resp.status, 200)
        self.assertIn(self.lan_server.token.encode("utf-8"), raw)

        resp_ni, net_info, _ = self._req(
            self.lan_server,
            "GET",
            "/api/network-info",
            headers={"X-LH-Token": self.lan_server.token},
            connect_host=lan_ip,
        )
        self.assertEqual(resp_ni.status, 200)
        self.assertEqual(net_info["mode"], "lan")
        self.assertIn(f"http://{lan_ip}:{port}", net_info["lanUrls"])

        resp_bad, _, _ = self._req(
            self.lan_server,
            "GET",
            "/",
            headers={"Host": f"evil.com:{port}"},
            connect_host=lan_ip,
        )
        self.assertEqual(resp_bad.status, 403)

    def test_head_tag_with_attributes_still_injects_token(self):
        (self.root / "index.html").write_text(
            '<html><HEAD data-theme="oxford"></HEAD><body>attr-head</body></html>',
            encoding="utf-8",
        )
        resp, _, raw = self._req(self.lan_server, "GET", "/")
        self.assertEqual(resp.status, 200)
        html = raw.decode("utf-8")
        self.assertIn(f'<meta name="lh-local-token" content="{self.lan_server.token}" />', html)
        self.assertIn('<meta name="lh-local-proxy" content="v3" />', html)


if __name__ == "__main__":
    unittest.main(verbosity=2)

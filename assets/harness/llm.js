/* ============================================================================
 * LearnHarness — OpenAI-Compatible Streaming LLM Client (LH.llm)
 * ========================================================================== */
(function () {
  "use strict";

  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.llm) return;

  class LlmError extends Error {
    constructor(kind, message, opts) {
      super(message || kind);
      this.name = "LlmError";
      this.kind = kind;
      const o = opts || {};
      if (o.status !== undefined) this.status = o.status;
      if (o.detail !== undefined) this.detail = String(o.detail).slice(0, 300);
      if (o.cause !== undefined) this.cause = o.cause;
    }
  }

  function isFileProtocol() {
    return typeof location !== "undefined" && location && location.protocol === "file:";
  }

  function makeHttpError(status, bodyText) {
    const detail = String(bodyText || "").slice(0, 300);
    if (status === 401 || status === 403) {
      return new LlmError(
        "auth",
        `鉴权失败（HTTP ${status}）：请检查 API Key 是否正确或额度是否充足`,
        { status, detail }
      );
    }
    if (status === 404) {
      return new LlmError(
        "not_found",
        "接口或模型不存在（HTTP 404）：请检查 Base URL 是否需要 /v1，以及模型名是否正确",
        { status, detail }
      );
    }
    if (status === 429) {
      return new LlmError(
        "rate_limit",
        "请求触发限流或余额不足（HTTP 429）：请稍后重试",
        { status, detail }
      );
    }
    if (status >= 400 && status < 500) {
      return new LlmError(
        "bad_request",
        `请求参数错误（HTTP ${status}）：${detail || "无详细信息"}`,
        { status, detail }
      );
    }
    return new LlmError(
      "server",
      `服务端异常（HTTP ${status}）：${detail || "请稍后重试"}`,
      { status, detail }
    );
  }

  function makeFetchError(err, signal) {
    if ((signal && signal.aborted) || (err && err.name === "AbortError")) {
      return new LlmError("aborted", "已停止", { cause: err });
    }
    if (err instanceof LlmError) return err;
    const detail = err && err.message ? String(err.message).slice(0, 300) : "Failed to fetch";
    const msg = isFileProtocol()
      ? "网络请求失败：file:// 页面可能受到跨域（CORS）限制。连接本地 Magpie / Ollama / LM Studio 时，请双击项目根目录 start_harness.bat，从本机 http://127.0.0.1:8765 或同局域网设备打开 http://<LAN-IP>:8765 页面重试；同时确认网关已启动、地址和端口正确"
      : "网络请求失败：请确认主机上 start_harness.bat 的服务窗口仍在运行（本机 http://127.0.0.1:8765 或局域网 http://<LAN-IP>:8765），并检查网关状态、接口地址和端口；若在输出途中失败，响应可能已中断，请重试";
    return new LlmError("network", msg, { detail, cause: err });
  }

  async function readResponseText(response, signal) {
    try {
      const text = await response.text();
      if (signal?.aborted) throw new LlmError("aborted", "已停止");
      return text;
    } catch (err) {
      const failure = makeFetchError(err, signal);
      if (response.ok || failure.kind === "aborted") throw failure;
      return ""; // The HTTP status still explains a failure with no readable body.
    }
  }

  function resolveUrls(baseUrl, opts) {
    const o = opts || {};
    const u = String(baseUrl || "").trim().replace(/\/+$/, "");
    if (!u) {
      throw new LlmError("bad_request", "未填写 API Base URL");
    }
    if (o.rawEndpoint || /\/chat\/completions$/i.test(u)) {
      const modelsUrl = /\/chat\/completions$/i.test(u)
        ? u.replace(/\/chat\/completions$/i, "/models")
        : /\/v\d+(?:beta\d*|alpha\d*)?$/i.test(u)
        ? `${u}/models`
        : `${u}/v1/models`;
      return {
        chatUrl: u,
        modelsUrl
      };
    }
    if (/\/v\d+(?:beta\d*|alpha\d*)?(?:\/openai)?$/i.test(u)) {
      return {
        chatUrl: `${u}/chat/completions`,
        modelsUrl: `${u}/models`
      };
    }
    return {
      chatUrl: `${u}/v1/chat/completions`,
      modelsUrl: `${u}/v1/models`
    };
  }

  function splitThink(raw) {
    const text = String(raw || "");
    const blocks = [];
    let visible = text.replace(/<think>([\s\S]*?)<\/think>/gi, (_, inner) => {
      const trimmed = String(inner || "").trim();
      if (trimmed) blocks.push(trimmed);
      return "";
    });
    const openIdx = visible.search(/<think>/i);
    if (openIdx >= 0) {
      const partial = visible.slice(openIdx + 7).trim();
      if (partial) blocks.push(partial);
      visible = visible.slice(0, openIdx);
    }
    return {
      visible: visible.trimStart(),
      think: blocks.join("\n\n")
    };
  }

  function extractFirstJsonObject(str) {
    const start = str.indexOf("{");
    if (start < 0) return null;
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let i = start; i < str.length; i++) {
      const ch = str[i];
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === "\\") {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
        continue;
      }
      if (ch === '"') {
        inString = true;
      } else if (ch === "{") {
        depth++;
      } else if (ch === "}") {
        depth--;
        if (depth === 0) {
          return str.slice(start, i + 1);
        }
      }
    }
    return null;
  }

  function healJson(str) {
    if (str !== null && typeof str === "object") {
      return str;
    }
    let s = String(str == null ? "" : str).trim();
    if (!s) return {};
    s = s.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    try {
      const parsed = JSON.parse(s);
      if (parsed !== null && typeof parsed === "object") return parsed;
    } catch (_) {
      /* try healing */
    }
    // Remove trailing commas only outside JSON strings. Code and prose inside
    // quoted values must survive the recovery branch byte for byte.
    let noTrailing = "";
    let inString = false;
    let escaped = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (inString) {
        noTrailing += ch;
        if (escaped) escaped = false;
        else if (ch === "\\") escaped = true;
        else if (ch === '"') inString = false;
      } else if (ch === '"') {
        inString = true;
        noTrailing += ch;
      } else if (ch === ",") {
        let next = i + 1;
        while (next < s.length && /\s/.test(s[next])) next++;
        if (s[next] !== "}" && s[next] !== "]") noTrailing += ch;
      } else {
        noTrailing += ch;
      }
    }
    try {
      const parsed = JSON.parse(noTrailing);
      if (parsed !== null && typeof parsed === "object") return parsed;
    } catch (_) {
      /* try extracting first balanced {...} */
    }
    const slice = extractFirstJsonObject(noTrailing);
    if (slice) {
      const parsed = JSON.parse(slice);
      if (parsed !== null && typeof parsed === "object") return parsed;
    }
    throw new Error("Unable to parse JSON object");
  }

  function randomTag() {
    return (Math.random().toString(36) + "000000").slice(2, 8);
  }

  function extractXmlTools(text) {
    const raw = String(text || "");
    const calls = [];
    const out = [];
    const len = raw.length;
    let i = 0;

    while (i < len) {
      // 1. Fenced code block at line start (``` or ~~~, >= 3 chars)
      if (i === 0 || raw[i - 1] === "\n") {
        const lineEndIdx = raw.indexOf("\n", i);
        const lineEnd = lineEndIdx < 0 ? len : lineEndIdx;
        const line = raw.slice(i, lineEnd).replace(/\r$/, "");
        const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
        if (fenceMatch) {
          const fenceChar = fenceMatch[1][0];
          const fenceLen = fenceMatch[1].length;
          const info = fenceMatch[2] || "";
          // CommonMark: backtick fence info string cannot contain backticks
          if (!(fenceChar === "`" && info.includes("`"))) {
            let pos = lineEndIdx < 0 ? len : lineEndIdx + 1;
            const closeRe = new RegExp("^ {0,3}" + fenceChar + "{" + fenceLen + ",}[ \\t]*$");
            while (pos < len) {
              const nextNl = raw.indexOf("\n", pos);
              const curEnd = nextNl < 0 ? len : nextNl;
              const curLine = raw.slice(pos, curEnd).replace(/\r$/, "");
              pos = nextNl < 0 ? len : nextNl + 1;
              if (closeRe.test(curLine)) {
                break;
              }
            }
            out.push(raw.slice(i, pos));
            i = pos;
            continue;
          }
        }
      }

      // 2. Inline code span (`...`)
      if (raw[i] === "`") {
        let tickLen = 0;
        while (i + tickLen < len && raw[i + tickLen] === "`") {
          tickLen++;
        }
        let j = i + tickLen;
        let closeEnd = -1;
        while (j < len) {
          if (raw[j] === "\n") {
            const restAfterNl = raw.slice(j + 1);
            if (/^[ \t]*\r?\n/.test(restAfterNl)) {
              break;
            }
          }
          if (raw[j] === "`") {
            let runLen = 0;
            while (j + runLen < len && raw[j + runLen] === "`") {
              runLen++;
            }
            if (runLen === tickLen) {
              closeEnd = j + runLen;
              break;
            }
            j += runLen;
            continue;
          }
          j++;
        }
        if (closeEnd >= 0) {
          out.push(raw.slice(i, closeEnd));
          i = closeEnd;
          continue;
        }
        // Unclosed inline code at streaming tail (same line)
        if (raw.indexOf("\n", i + tickLen) < 0) {
          out.push(raw.slice(i));
          i = len;
          break;
        }
        out.push(raw.slice(i, i + tickLen));
        i += tickLen;
        continue;
      }

      // 3. <lh_tool ...> outside code
      if (raw[i] === "<") {
        const tail = raw.slice(i);
        if (/^<lh_tool\b/i.test(tail)) {
          const fullMatch = tail.match(/^<lh_tool\s+name\s*=\s*["']([^"']+)["']\s*>([\s\S]*?)<\/lh_tool>/i);
          if (fullMatch) {
            const idx = calls.length;
            const rawBody = String(fullMatch[2] || "").trim();
            let args = {};
            let parseError;
            try {
              args = healJson(rawBody);
            } catch (err) {
              args = {};
              parseError = err && err.message ? err.message : "Invalid JSON";
            }
            const entry = {
              id: `xml_${idx}_${randomTag()}`,
              name: String(fullMatch[1]).trim(),
              arguments: args,
              argumentsRaw: rawBody
            };
            if (parseError) entry.parseError = parseError;
            calls.push(entry);
            i += fullMatch[0].length;
            continue;
          }
          // Unclosed <lh_tool tail during streaming: hide remaining tail
          break;
        }
      }

      let next = len;
      const nextLt = raw.indexOf("<", i + 1);
      if (nextLt >= 0 && nextLt < next) next = nextLt;
      const nextBt = raw.indexOf("`", i + 1);
      if (nextBt >= 0 && nextBt < next) next = nextBt;
      const nextNl = raw.indexOf("\n", i);
      if (nextNl >= 0 && nextNl + 1 < next) next = nextNl + 1;
      if (next <= i) next = i + 1;
      out.push(raw.slice(i, next));
      i = next;
    }

    return {
      visible: out.join("").trim(),
      calls
    };
  }

  function createSseParser(onData) {
    let buffer = "";
    let skipLeadingLF = false;
    let finished = false;
    let fields = [];

    function dispatch(payload) {
      if (finished) return true;
      if (payload.trim() === "[DONE]") {
        finished = true;
        onData("[DONE]");
        return true;
      }
      let packet;
      try { packet = JSON.parse(payload); } catch (_) { return false; }
      onData(packet);
      return true;
    }

    function flushEvent() {
      if (!fields.length) return;
      const payload = fields.join("\n");
      fields = [];
      if (payload.trim() && !dispatch(payload)) {
        throw new LlmError("parse", "流式响应包含无效的 JSON 数据，请重试");
      }
    }

    function processLine(line) {
      if (finished) return;
      if (line === "") flushEvent();
      else if (line.startsWith("data:")) {
        const field = line.slice(5).replace(/^ /, "");
        // Deliver a complete single-line packet even if this relay never sends
        // a blank separator. Multi-line JSON is assembled at the event boundary.
        if (fields.length || !dispatch(field)) fields.push(field);
      }
    }

    return {
      push(textChunk) {
        if (!textChunk || finished) return;
        let text = String(textChunk);
        if (skipLeadingLF && text.startsWith("\n")) text = text.slice(1);
        skipLeadingLF = text.endsWith("\r");
        const lines = text.split(/\r\n|[\r\n]/);
        if (lines.length === 1) {
          buffer += text;
          return;
        }
        lines[0] = buffer + lines[0];
        buffer = lines.pop();
        lines.forEach(processLine);
      },
      end() {
        if (buffer) processLine(buffer);
        buffer = "";
        flushEvent();
      }
    };
  }

  const protocols = ["openai-chat", "anthropic-messages", "openai-responses", "gemini-native"];
  const generationPath = /\/(chat\/completions|messages|responses|models\/[^/]+(?:\/[^/]+)?:(?:streamGenerateContent|generateContent))\/?$/i;

  function detectProtocol(profile) {
    if (typeof profile === "string") profile = { baseUrl: profile };
    if (profile?.protocol && profile.protocol !== "auto") {
      if (!protocols.includes(profile.protocol)) throw new LlmError("bad_request", "未知的接口协议");
      return profile.protocol;
    }
    let url;
    try { url = new URL(profile?.baseUrl); } catch (_) { return "openai-chat"; }
    const endpoint = url.pathname.match(generationPath)?.[1]?.toLowerCase();
    if (endpoint === "responses") return "openai-responses";
    if (endpoint === "messages") return "anthropic-messages";
    if (endpoint === "chat/completions" || /\/openai\/?$/i.test(url.pathname)) return "openai-chat";
    if (endpoint || url.hostname === "generativelanguage.googleapis.com") return "gemini-native";
    if (url.hostname === "api.anthropic.com") return "anthropic-messages";
    return "openai-chat";
  }

  function protocolUrls(profile, protocol, stream, opts) {
    let url;
    try { url = new URL(profile.baseUrl); } catch (_) { throw new LlmError("bad_request", "无效的 API Base URL"); }
    if ([...url.searchParams.keys()].some(k => k.toLowerCase() === "key")) {
      throw new LlmError("bad_request", "请通过请求头提供 API Key");
    }
    const query = url.search;
    url.search = url.hash = "";
    if (protocol === "openai-chat") {
      const legacy = resolveUrls(url.href, { rawEndpoint: profile.rawEndpoint });
      return { url: legacy.chatUrl + query, modelsUrl: legacy.modelsUrl + query };
    }
    const path = url.pathname.replace(/\/+$/, "");
    const endpoint = path.match(generationPath);
    let root = endpoint ? path.slice(0, endpoint.index) : path;
    const gemini = protocol === "gemini-native";
    if (!endpoint && !/\/v\d+(?:beta\d*|alpha\d*)?$/.test(root)) root += gemini ? "/v1beta" : "/v1";
    url.search = query;
    if (gemini) url.searchParams.delete("alt");
    url.pathname = root + "/models";
    const modelsUrl = url.href;
    if (opts && opts.forModels) {
      return { url: modelsUrl, modelsUrl };
    }
    if (gemini) {
      const model = endpoint?.[1].match(/^models\/([^:]+):/i)?.[1] || String(profile.model || "").replace(/^models\//, "");
      if (model && !/^[\w.-]+(?:\/[\w.-]+)?$/.test(model)) throw new LlmError("bad_request", "无效的 Gemini 模型名");
      url.pathname += `/${model}:${stream ? "streamGenerateContent" : "generateContent"}`;
      if (stream) url.searchParams.set("alt", "sse");
    } else {
      url.pathname = root + (protocol === "openai-responses" ? "/responses" : "/messages");
    }
    return { url: url.href, modelsUrl };
  }

  function buildHeaders(profile, apiKey, accept, protocol) {
    const headers = {
      Accept: accept || "text/event-stream, application/json"
    };
    const key = apiKey == null ? "" : String(apiKey);
    if (protocol === "anthropic-messages") headers["anthropic-version"] = "2023-06-01";
    if (!profile.keyless && key !== "") {
      if (protocol === "anthropic-messages") headers["x-api-key"] = key;
      else if (protocol === "gemini-native") headers["x-goog-api-key"] = key;
      else headers.Authorization = `Bearer ${key}`;
    }
    for (const [name, value] of Object.entries(profile.extraHeaders || {})) {
      if (profile.keyless && /^(authorization|x-api-key|x-goog-api-key)$/i.test(name)) continue;
      headers[name] = value;
    }
    return headers;
  }

  // The launcher injects a per-process token on loopback and private LAN HTTP
  // origins (e.g. http://127.0.0.1:8765 or http://<lan-ip>:8765). Ordinary
  // public HTTP hosting and file:// keep the direct connection path.
  function parseIpv4(host) {
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
    if (!m) return null;
    const out = [];
    for (let i = 1; i <= 4; i++) {
      const part = m[i];
      if (part.length > 1 && part[0] === "0") return null;
      const n = Number(part);
      if (!Number.isInteger(n) || n < 0 || n > 255) return null;
      out.push(n);
    }
    return out;
  }

  function isLoopbackIpv4(octets) {
    return octets[0] === 127;
  }

  function isPrivateLanIpv4(octets) {
    const a = octets[0];
    const b = octets[1];
    if (a === 10) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    return false;
  }

  function parseIpv6(rawHost) {
    let s = rawHost;
    if (s.startsWith("[") || s.endsWith("]")) {
      if (!s.startsWith("[") || !s.endsWith("]")) return null;
      s = s.slice(1, -1);
    }
    if (!s || !s.includes(":")) return null;
    const pctIdx = s.indexOf("%");
    if (pctIdx >= 0) {
      const zone = s.slice(pctIdx + 1);
      if (!zone || /[\s/\\:?#[\]@]/.test(zone)) return null;
      s = s.slice(0, pctIdx);
    }
    if (!s) return null;

    const doubleColonParts = s.split("::");
    if (doubleColonParts.length > 2) return null;

    function parseSide(sideStr) {
      if (!sideStr) return [];
      const tokens = sideStr.split(":");
      const groups = [];
      for (let i = 0; i < tokens.length; i++) {
        const tok = tokens[i];
        if (!tok) return null;
        if (tok.includes(".")) {
          if (i !== tokens.length - 1) return null;
          const v4 = parseIpv4(tok);
          if (!v4) return null;
          groups.push((v4[0] << 8) | v4[1], (v4[2] << 8) | v4[3]);
        } else {
          if (!/^[0-9a-f]{1,4}$/i.test(tok)) return null;
          groups.push(parseInt(tok, 16));
        }
      }
      return groups;
    }

    if (doubleColonParts.length === 1) {
      const full = parseSide(doubleColonParts[0]);
      return full && full.length === 8 ? full : null;
    }
    if (doubleColonParts[0].includes(".")) return null;
    const left = parseSide(doubleColonParts[0]);
    const right = parseSide(doubleColonParts[1]);
    if (!left || !right) return null;
    const missing = 8 - (left.length + right.length);
    if (missing < 1) return null;
    return left.concat(new Array(missing).fill(0), right);
  }

  function ipv4FromMappedIpv6(groups) {
    if (
      groups[0] === 0 &&
      groups[1] === 0 &&
      groups[2] === 0 &&
      groups[3] === 0 &&
      groups[4] === 0 &&
      groups[5] === 0xffff
    ) {
      return [groups[6] >> 8, groups[6] & 0xff, groups[7] >> 8, groups[7] & 0xff];
    }
    return null;
  }

  function isEc2Ipv6Metadata(groups) {
    return (
      groups[0] === 0xfd00 &&
      groups[1] === 0x0ec2 &&
      groups[2] === 0 &&
      groups[3] === 0 &&
      groups[4] === 0 &&
      groups[5] === 0 &&
      groups[6] === 0 &&
      groups[7] === 0x0254
    );
  }

  function isLoopbackHost(host) {
    const s = String(host || "").trim().toLowerCase();
    if (!s) return false;
    if (s === "localhost") return true;
    const v4 = parseIpv4(s);
    if (v4) return isLoopbackIpv4(v4);
    const v6 = parseIpv6(s);
    if (v6) {
      if (
        v6[0] === 0 && v6[1] === 0 && v6[2] === 0 && v6[3] === 0 &&
        v6[4] === 0 && v6[5] === 0 && v6[6] === 0 && v6[7] === 1
      ) {
        return true;
      }
      const mapped = ipv4FromMappedIpv6(v6);
      if (mapped) return isLoopbackIpv4(mapped);
    }
    return false;
  }

  function isValidDnsLabel(label) {
    return /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label);
  }

  function isLocalOrLanHost(host) {
    const s = String(host || "").trim().toLowerCase();
    if (!s || s.length > 253) return false;
    if (isLoopbackHost(s)) return true;

    const v4 = parseIpv4(s);
    if (v4) return isPrivateLanIpv4(v4);

    const v6 = parseIpv6(s);
    if (v6) {
      const mapped = ipv4FromMappedIpv6(v6);
      if (mapped) return isLoopbackIpv4(mapped) || isPrivateLanIpv4(mapped);
      if (isEc2Ipv6Metadata(v6)) return false;
      const g0 = v6[0];
      if ((g0 & 0xfe00) === 0xfc00) return true;
      if ((g0 & 0xffc0) === 0xfe80) return true;
      return false;
    }

    if (s.includes(":") || s.includes("[") || s.includes("]")) return false;

    const dns = s.endsWith(".") ? s.slice(0, -1) : s;
    if (!dns || dns.endsWith(".")) return false;

    const labels = dns.split(".");
    if (labels.length === 1) {
      const label = labels[0];
      if (!isValidDnsLabel(label)) return false;
      if (/^\d+$/.test(label) || /^0x[0-9a-f]+$/i.test(label)) return false;
      return true;
    }

    if (labels[labels.length - 1] === "local") {
      for (let i = 0; i < labels.length; i++) {
        if (!isValidDnsLabel(labels[i])) return false;
      }
      return true;
    }

    return false;
  }

  function getBridgeToken() {
    if (LH.store && typeof LH.store.isProxyMode === "function" && LH.store.isProxyMode()) {
      if (typeof LH.store.getProxyToken === "function") {
        const t = LH.store.getProxyToken();
        if (t) return t;
      }
    }
    if (typeof location !== "undefined" && location && location.protocol === "http:" &&
        isLocalOrLanHost(location.hostname)) {
      const meta = typeof document !== "undefined" && document && typeof document.querySelector === "function"
        ? document.querySelector('meta[name="lh-local-token"]')
        : null;
      const t = meta && typeof meta.getAttribute === "function" ? meta.getAttribute("content") : "";
      if (t) return t;
    }
    if (LH.store && typeof LH.store.getProxyToken === "function") {
      return LH.store.getProxyToken() || "";
    }
    return "";
  }

  async function fetchApi(fetchFn, url, init, bridgeMeta) {
    const token = getBridgeToken();
    let target;
    try { target = new URL(url); } catch (_) { /* direct fetch reports invalid URLs */ }
    const isHttpTarget = Boolean(target && /^https?:$/.test(target.protocol));
    const storeProxyActive = Boolean(
      LH.store && typeof LH.store.isProxyMode === "function" && LH.store.isProxyMode()
    );
    const wantsProxy = storeProxyActive || Boolean(bridgeMeta && bridgeMeta.useProxy);
    if (token && isHttpTarget && (isLoopbackHost(target.hostname) || wantsProxy)) {
      const envelope = {
        url: target.href,
        method: init.method,
        headers: init.headers,
        body: init.body
      };
      if (bridgeMeta && bridgeMeta.profileId) {
        envelope.profileId = bridgeMeta.profileId;
      }
      if (bridgeMeta?.protocol) envelope.protocol = bridgeMeta.protocol;
      if (bridgeMeta?.keyless) envelope.keyless = true;
      if (bridgeMeta && bridgeMeta.testOnly) {
        envelope.testOnly = true;
      }
      const res = await fetchFn("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-LH-Token": token },
        body: JSON.stringify(envelope),
        signal: init.signal
      });
      if (!res.ok && res.headers.get("X-LH-Error") === "bridge") {
        const detail = await readResponseText(res, init.signal);
        let message = "代理转发失败，请检查网关地址和启动状态";
        let errCode = "";
        try {
          const parsed = JSON.parse(detail);
          if (parsed && parsed.error) {
            if (parsed.error.message) message = parsed.error.message;
            if (parsed.error.code) errCode = parsed.error.code;
          }
        } catch (_) { /* fallback */ }
        if (res.status === 403 && errCode === "URL_CHANGED") {
          throw new LlmError(
            "auth",
            "接口地址已变更，请在 AI 设置中确认重绑或重新填写 API Key",
            { status: 403, detail }
          );
        }
        if (res.status === 403) {
          message = "代理服务的页面令牌已失效：请刷新当前页面，或重新通过 start_harness.bat 的本机 / 局域网地址打开课程";
        }
        throw new LlmError(
          res.status === 403 || res.status >= 500 ? "network" : "bad_request",
          message,
          { status: res.status, detail }
        );
      }
      return res;
    }
    return fetchFn(url, init);
  }

  function buildXmlProtocolAppendix(tools) {
    const lines = [
      "[工具调用协议]",
      "当你需要调用工具时，请不要使用原生 function calling，而是在回复末尾输出如下 XML 块（标签内必须是合法 JSON 对象）：",
      '<lh_tool name="工具名">{"参数名": "值"}</lh_tool>',
      "",
      "可用工具："
    ];
    for (let i = 0; i < tools.length; i++) {
      const t = tools[i];
      const fn = (t && t.function) || t || {};
      const name = fn.name || "";
      const desc = fn.description || "";
      const schema = fn.parameters ? JSON.stringify(fn.parameters) : "{}";
      lines.push(`- ${name}: ${desc}`);
      lines.push(`  参数 Schema: ${schema}`);
    }
    return lines.join("\n");
  }

  function prepareMessages(messages, tools, useXml) {
    const src = Array.isArray(messages) ? messages : [];
    if (!useXml) {
      return src.map((m) => Object.assign({}, m));
    }

    const hasTools = Array.isArray(tools) && tools.length > 0;
    const appendix = hasTools ? buildXmlProtocolAppendix(tools) : "";
    const toolIdToName = new Map();
    const out = [];
    let systemAppended = false;

    for (let i = 0; i < src.length; i++) {
      const m = src[i];
      if (!m || !m.role) continue;

      if (m.role === "system") {
        const content = appendix && !systemAppended
          ? [m.content || "", appendix].filter(Boolean).join("\n\n")
          : String(m.content || "");
        systemAppended = true;
        out.push({ role: "system", content });
        continue;
      }

      if (m.role === "assistant") {
        const tcs = Array.isArray(m.tool_calls) ? m.tool_calls : [];
        if (tcs.length) {
          const blocks = [];
          for (let j = 0; j < tcs.length; j++) {
            const tc = tcs[j];
            const name = (tc.function && tc.function.name) || tc.name || "";
            if (tc.id && name) toolIdToName.set(tc.id, name);
            const rawArgs = tc.function ? tc.function.arguments : tc.arguments;
            const argStr = typeof rawArgs === "string" ? rawArgs : JSON.stringify(rawArgs || {});
            blocks.push(`<lh_tool name="${name}">${argStr}</lh_tool>`);
          }
          const combined = [m.content || "", blocks.join("\n")].filter(Boolean).join("\n\n");
          out.push({ role: "assistant", content: combined });
        } else {
          out.push({ role: "assistant", content: String(m.content || "") });
        }
        continue;
      }

      if (m.role === "tool") {
        const toolName =
          m.name ||
          m.toolName ||
          (m.tool_call_id && toolIdToName.get(m.tool_call_id)) ||
          "tool";
        out.push({
          role: "user",
          content: `[工具结果 ${toolName}]\n${m.content || ""}`
        });
        continue;
      }

      out.push(Object.assign({}, m));
    }

    if (appendix && !systemAppended) {
      out.unshift({ role: "system", content: appendix });
    }
    return out;
  }

  const VALID_THINKING_EFFORTS = new Set(["", "none", "minimal", "low", "medium", "high", "xhigh"]);

  function normalizeThinkingEffort(val) {
    if (typeof val !== "string") return "";
    const s = val.trim().toLowerCase();
    if (!s || s === "default" || s === "auto") return "";
    return VALID_THINKING_EFFORTS.has(s) ? s : "";
  }

  function isReasoningModel(model) {
    return /(?:^|\/)(?:o\d|gpt-5)|reasoner|qwq|r1/i.test(String(model || ""));
  }

  function normalizeToolCallIds(calls, prefix, tag) {
    const seen = new Set();
    const pfx = prefix || "call";
    for (let i = 0; i < calls.length; i++) {
      const tc = calls[i];
      let id = typeof tc.id === "string" ? tc.id.trim() : "";
      if (!id) {
        const idx = typeof tc._idx === "number" ? tc._idx : i;
        id = `${pfx}_${idx}_${tag()}`;
      }
      while (seen.has(id)) {
        id = `${id}_${i}_${tag()}`;
      }
      seen.add(id);
      tc.id = id;
      if ("_idx" in tc) delete tc._idx;
    }
    return calls;
  }

  function finalizeNativeToolCalls(accumMap, tag) {
    const keys = Array.from(accumMap.keys()).sort((a, b) => a - b);
    const out = [];
    for (let i = 0; i < keys.length; i++) {
      const idx = keys[i];
      const entry = accumMap.get(idx);
      if (!entry || !entry.name) continue;
      const raw = entry.rawArguments || "";
      let parsed = {};
      let parseError;
      try {
        parsed = healJson(raw || "{}");
      } catch (err) {
        parsed = {};
        parseError = err && err.message ? err.message : "Invalid JSON";
      }
      const item = {
        _idx: idx,
        id: typeof entry.id === "string" ? entry.id.trim() : "",
        name: entry.name,
        arguments: parsed,
        argumentsRaw: raw
      };
      if (parseError) item.parseError = parseError;
      out.push(item);
    }
    return normalizeToolCallIds(out, "call", tag);
  }

  function toNonNegNum(val) {
    const n = Number(val);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function makeUsage(prompt, completion, cacheRead, cacheWrite, enumerableCache) {
    const u = {
      prompt: toNonNegNum(prompt),
      completion: toNonNegNum(completion)
    };
    const cr = toNonNegNum(cacheRead);
    const cw = toNonNegNum(cacheWrite);
    const enumFlag = Boolean(enumerableCache || cr > 0 || cw > 0);
    Object.defineProperty(u, "cacheRead", {
      value: cr,
      writable: true,
      configurable: true,
      enumerable: enumFlag
    });
    Object.defineProperty(u, "cacheWrite", {
      value: cw,
      writable: true,
      configurable: true,
      enumerable: enumFlag
    });
    return u;
  }

  function estimateTextTokens(value) {
    const text = String(value || "");
    const cjk = (text.match(/[\u3400-\u4dbf\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/g) || []).length;
    return cjk + Math.ceil((text.length - cjk) / 4);
  }

  function estimateWireMsgTokens(msg) {
    let tokens = 4 + estimateTextTokens(msg.content);
    if (!Array.isArray(msg.tool_calls)) return tokens;
    for (const call of msg.tool_calls) {
      if (call?.function) tokens += estimateTextTokens(call.function.name) + estimateTextTokens(call.function.arguments);
    }
    return tokens;
  }

  function collectUsage(reported, u) {
    if (!u || typeof u !== "object") return;
    const cached = u.prompt_cache_hit_tokens ?? u.prompt_tokens_details?.cached_tokens ?? u.input_tokens_details?.cached_tokens;
    const counts = {
      prompt: u.prompt_tokens ?? u.input_tokens,
      completion: u.completion_tokens ?? u.output_tokens,
      total: u.total_tokens,
      cacheRead: cached ?? u.cache_read_input_tokens,
      cacheWrite: u.cache_creation_input_tokens
    };
    // Streaming usage fields are cumulative snapshots and can arrive separately.
    for (const [key, value] of Object.entries(counts)) {
      if ((typeof value === "number" || (typeof value === "string" && value.trim())) &&
          Number.isSafeInteger(Number(value)) && Number(value) >= 0) {
        reported[key] = Math.max(reported[key] || 0, Number(value));
      }
    }
    if (cached == null && (u.cache_read_input_tokens != null || u.cache_creation_input_tokens != null)) {
      reported.cacheDisjoint = true;
    }
  }

  function finishUsage(reported, body, content, reasoning, toolCalls) {
    let { prompt, completion, total, cacheRead, cacheWrite, cacheDisjoint } = reported;
    const cached = cacheDisjoint ? (cacheRead || 0) + (cacheWrite || 0) : 0;
    // Some gateways send an all-zero usage placeholder even for nonempty requests.
    if (!cached && (body.messages || body.contents || body.input)?.length && prompt === 0 && completion === 0) {
      prompt = completion = undefined;
    }
    const uncachedTotal = total > 0 ? Math.max(0, total - cached) : null;
    if (uncachedTotal != null && completion == null && prompt != null) completion = Math.max(0, uncachedTotal - prompt);
    if (uncachedTotal != null && prompt == null && completion != null) prompt = Math.max(0, uncachedTotal - completion);
    const estimated = completion == null || prompt == null;
    if (completion == null) {
      completion = estimateTextTokens(content) + estimateTextTokens(reasoning);
      for (const call of toolCalls.values()) {
        completion += estimateTextTokens(call.name) + estimateTextTokens(call.rawArguments);
      }
      if (uncachedTotal != null) completion = Math.min(uncachedTotal, completion);
    }
    if (prompt == null) {
      if (uncachedTotal != null) {
        prompt = uncachedTotal - completion;
      } else {
        let input = body.messages && !body.messages.some(m => Array.isArray(m.content))
          ? body.messages.reduce((sum, msg) => sum + estimateWireMsgTokens(msg), 0)
          : estimateTextTokens(JSON.stringify([body.system || body.systemInstruction, body.messages || body.contents || body.input]));
        if (body.tools) input += estimateTextTokens(JSON.stringify(body.tools));
        prompt = Math.max(0, input - cached, cacheDisjoint ? 0 : cacheRead || 0);
      }
    }
    const usage = makeUsage(prompt, completion, cacheRead, cacheWrite, cacheRead != null || cacheWrite != null);
    if (cacheDisjoint) Object.defineProperty(usage, "cacheDisjoint", { value: true });
    if (estimated) {
      usage.estimated = true;
      usage.contextEstimated = uncachedTotal == null;
    }
    return usage;
  }

  function geminiCallMetadata(id) {
    if (id?.startsWith("gemini-signed:")) {
      try { return JSON.parse(decodeURIComponent(id.slice("gemini-signed:".length))); } catch (_) { /* legacy ID */ }
    }
    return { id };
  }

  // The sketchpad supplies Chat-style text and base64 image parts. Translate
  // those parts before wrapping the message in each provider's wire format.
  function inputParts(content, protocol) {
    const parts = Array.isArray(content) ? content : [{ type: "text", text: content }];
    return parts.map(part => {
      if (part.type === "text") {
        if (protocol === "gemini-native") return { text: part.text };
        return { type: protocol === "openai-responses" ? "input_text" : "text", text: part.text };
      }
      if (part.type === "image_url") {
        const url = part.image_url?.url;
        if (protocol === "openai-responses") return { type: "input_image", image_url: url };
        const image = /^data:(image\/[\w.+-]+);base64,([\s\S]+)$/.exec(url || "");
        if (image) {
          return protocol === "gemini-native"
            ? { inlineData: { mimeType: image[1], data: image[2] } }
            : { type: "image", source: { type: "base64", media_type: image[1], data: image[2] } };
        }
      }
      throw new LlmError("bad_request", "当前接口不支持该消息内容格式");
    });
  }

  function buildProtocolRequest(opts, mode = opts.toolMode, compat) {
    const profile = opts.profile || {};
    const protocol = detectProtocol(profile);
    const stream = opts.stream !== false;
    const { url } = protocolUrls(profile, protocol, stream);
    const tools = Array.isArray(opts.tools) ? opts.tools : [];
    const hasTools = tools.length > 0;
    const useXml = mode === "xml";
    const c = compat || {};
    const effort = !c.omitEffort ? normalizeThinkingEffort(profile.thinkingEffort) : "";

    const body = {
      model: profile.model,
      messages: prepareMessages(opts.messages, tools, useXml),
      stream
    };
    if (stream && !c.omitStreamOptions) body.stream_options = { include_usage: true };
    if (typeof profile.temperature === "number" && !isReasoningModel(profile.model) && !c.omitTemperature) {
      body.temperature = profile.temperature;
    }
    if (effort) {
      body.reasoning_effort = effort;
    }
    if (profile.maxTokens != null && Number(profile.maxTokens) > 0) {
      body.max_tokens = Number(profile.maxTokens);
    }
    if (hasTools && !useXml) {
      body.tools = tools;
      body.tool_choice = "auto";
    }

    const headers = buildHeaders(profile, opts.apiKey, stream ? "text/event-stream, application/json" : "application/json", protocol);
    headers["Content-Type"] = "application/json";
    const result = { protocol, url, method: "POST", headers, body };
    if (protocol === "openai-chat") return result;
    const functions = (body.tools || []).map(t => t.function);
    if (protocol === "openai-responses") {
      const input = [];
      for (const m of body.messages) {
        if (m.role === "tool") {
          input.push({ type: "function_call_output", call_id: m.tool_call_id, output: m.content });
          continue;
        }
        if (m.content) input.push({ role: m.role, content: Array.isArray(m.content) ? inputParts(m.content, protocol) : m.content });
        for (const tc of m.tool_calls || []) {
          input.push({ type: "function_call", call_id: tc.id, name: tc.function.name, arguments: tc.function.arguments });
        }
      }
      const wire = { model: body.model, input, stream };
      if (functions.length) wire.tools = functions.map(f => ({ type: "function", ...f }));
      if (body.max_tokens) wire.max_output_tokens = body.max_tokens;
      if (effort) wire.reasoning = { effort };
      if (body.temperature != null) wire.temperature = body.temperature;
      result.body = wire;
      return result;
    }
    const gemini = protocol === "gemini-native";
    const system = [];
    const turns = [];
    const names = new Map();
    const partsKey = gemini ? "parts" : "content";
    for (const m of body.messages) {
      if (m.role === "system") {
        if (m.content) system.push(gemini ? { text: m.content } : { type: "text", text: m.content });
        continue;
      }
      const role = m.role === "assistant" ? (gemini ? "model" : "assistant") : "user";
      const parts = [];
      if (m.role === "tool") {
        const name = m.name || names.get(m.tool_call_id);
        parts.push(gemini ? { functionResponse: { id: geminiCallMetadata(m.tool_call_id).id, name, response: { output: m.content } } }
          : { type: "tool_result", tool_use_id: m.tool_call_id, content: m.content });
      } else if (m.content) {
        parts.push(...inputParts(m.content, protocol));
      }
      for (const tc of m.tool_calls || []) {
        const name = tc.function.name;
        names.set(tc.id, name);
        let args = {};
        try {
          const parsed = healJson(tc.function.arguments);
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) args = parsed;
        } catch (_) {
          args = {};
        }
        if (gemini) {
          const { id, thoughtSignature } = geminiCallMetadata(tc.id);
          parts.push({ functionCall: { id, name, args }, thoughtSignature });
        } else {
          parts.push({ type: "tool_use", id: tc.id, name, input: args });
        }
      }
      if (!parts.length) continue;
      if (turns.at(-1)?.role === role) turns.at(-1)[partsKey].push(...parts);
      else turns.push({ role, [partsKey]: parts });
    }
    if (gemini) {
      const wire = { contents: turns };
      if (system.length) wire.systemInstruction = { parts: system };
      if (functions.length) {
        wire.tools = [{ functionDeclarations: functions.map(f => ({
          name: f.name, description: f.description, parametersJsonSchema: f.parameters
        })) }];
      }
      const config = {};
      if (body.temperature != null) config.temperature = body.temperature;
      if (body.max_tokens) config.maxOutputTokens = body.max_tokens;
      if (Object.keys(config).length) wire.generationConfig = config;
      result.body = wire;
    } else {
      const wire = { model: body.model, messages: turns, stream, max_tokens: body.max_tokens || 4096 };
      if (system.length) wire.system = system;
      if (turns.some(t => t.role === "assistant") && opts.cacheRetention !== "none") {
        const prefix = system[0] || turns[0]?.content[0];
        if (prefix?.type === "text") prefix.cache_control = { type: "ephemeral" };
      }
      if (body.temperature != null) wire.temperature = body.temperature;
      if (functions.length) wire.tools = functions.map(f => ({ name: f.name, description: f.description, input_schema: f.parameters }));
      result.body = wire;
    }
    return result;
  }

  function responseState() {
    return { content: "", reasoning: "", finishReason: "", usage: {}, calls: new Map() };
  }

  function addCall(state, index, id, name, args = "", replace = false) {
    const prev = (!replace && state.calls.get(index)) || { id: "", name: "", rawArguments: "" };
    state.calls.set(index, { id: id || prev.id, name: prev.name + (name || ""), rawArguments: prev.rawArguments + args });
  }

  function readResponsesItem(state, item, index) {
    if (item.type === "function_call") addCall(state, index, item.call_id, item.name, item.arguments, true);
    for (const part of item.content || []) state.content += part.text || part.refusal || "";
    for (const part of item.summary || []) state.reasoning += part.text || "";
  }

  function consumePacket(protocol, pkt, state) {
    if (!pkt || pkt === "[DONE]") return;
    const error = pkt.error || pkt.response?.error || (pkt.type === "error" && pkt);
    if (error || pkt.type === "response.failed" || pkt.status === "failed") {
      const detail = String(error?.message || JSON.stringify(error || pkt.status || pkt.type));
      throw new LlmError(error?.type === "invalid_request_error" ? "bad_request" : "server", `服务端异常：${detail.slice(0, 300)}`, { detail });
    }
    collectUsage(state.usage, pkt.usage);
    if (protocol === "openai-chat") {
      const choice = pkt.choices?.[0];
      if (!choice) return;
      const m = choice.delta || choice.message || {};
      state.content += m.content || "";
      state.reasoning += m.reasoning_content || m.reasoning || "";
      if (choice.finish_reason) state.finishReason = choice.finish_reason;
      (m.tool_calls || []).forEach((tc, i) => {
        const args = tc.function?.arguments;
        addCall(state, tc.index ?? i, tc.id, tc.function?.name || tc.name,
          typeof args === "string" ? args : args == null ? "" : JSON.stringify(args));
      });
    } else if (protocol === "anthropic-messages") {
      collectUsage(state.usage, pkt.message?.usage);
      const blocks = pkt.content || (pkt.content_block ? [pkt.content_block] : []);
      blocks.forEach((b, i) => {
        state.content += b.text || "";
        state.reasoning += b.thinking || "";
        if (b.type === "tool_use") {
          const initial = pkt.content_block && !Object.keys(b.input || {}).length ? "" : JSON.stringify(b.input || {});
          addCall(state, pkt.index ?? i, b.id, b.name, initial);
        }
      });
      const d = pkt.delta || {};
      state.content += d.text || "";
      state.reasoning += d.thinking || "";
      if (d.partial_json) addCall(state, pkt.index, null, null, d.partial_json);
      const stop = pkt.stop_reason || d.stop_reason;
      if (stop) state.finishReason = ({ tool_use: "tool_calls", max_tokens: "length", end_turn: "stop", stop_sequence: "stop" })[stop] || stop;
    } else if (protocol === "openai-responses") {
      const full = pkt.response || pkt;
      collectUsage(state.usage, full.usage);
      if (pkt.type === "response.output_text.delta" || pkt.type === "response.refusal.delta") state.content += pkt.delta;
      if (pkt.type === "response.reasoning_summary_text.delta") state.reasoning += pkt.delta;
      if (pkt.type === "response.function_call_arguments.delta") addCall(state, pkt.output_index, null, null, pkt.delta);
      if ((pkt.type === "response.output_item.added" || pkt.type === "response.output_item.done") && pkt.item.type === "function_call") {
        readResponsesItem(state, pkt.item, pkt.output_index);
      }
      if (Array.isArray(full.output) && (pkt === full || ["response.completed", "response.incomplete"].includes(pkt.type))) {
        // The final response contains the authoritative items, including all streamed deltas.
        state.content = state.reasoning = "";
        state.calls.clear();
        full.output.forEach((item, i) => readResponsesItem(state, item, i));
      }
      if (full.status === "incomplete") state.finishReason = full.incomplete_details?.reason === "max_output_tokens" ? "length" : "content_filter";
    } else if (protocol === "gemini-native") {
      const candidate = pkt.candidates?.[0];
      for (const part of candidate?.content?.parts || []) {
        if (part.thought) state.reasoning += part.text || "";
        else state.content += part.text || "";
        if (part.functionCall) {
          const call = part.functionCall;
          // The harness persists tool IDs across turns. Carry Gemini's opaque signature
          // there so signed calls can be replayed with their function responses.
          const id = part.thoughtSignature ? "gemini-signed:" + encodeURIComponent(JSON.stringify({
            id: call.id, thoughtSignature: part.thoughtSignature, index: state.calls.size
          })) : call.id;
          addCall(state, state.calls.size, id, call.name, JSON.stringify(call.args || {}));
        }
      }
      const stop = candidate?.finishReason || pkt.promptFeedback?.blockReason;
      if (stop) state.finishReason = ({ STOP: state.calls.size ? "tool_calls" : "stop", MAX_TOKENS: "length", SAFETY: "content_filter" })[stop] || stop;
      const u = pkt.usageMetadata;
      if (u) collectUsage(state.usage, { prompt_tokens: u.promptTokenCount, total_tokens: u.totalTokenCount,
        completion_tokens: u.candidatesTokenCount == null ? undefined : u.candidatesTokenCount + (u.thoughtsTokenCount || 0), prompt_cache_hit_tokens: u.cachedContentTokenCount });
    }
  }

  function parsedResult(state, body, xml = false, tag = randomTag) {
    const snap = visibleSnapshot(state, xml);
    const native = finalizeNativeToolCalls(state.calls, tag);
    return { content: snap.content, reasoning: snap.reasoning, toolCalls: native.length ? native : snap.xmlCalls,
      finishReason: state.finishReason || (native.length ? "tool_calls" : "stop"),
      usage: finishUsage(state.usage, body, state.content, state.reasoning, state.calls) };
  }

  function visibleSnapshot(state, xml) {
    const { visible, think } = splitThink(state.content);
    const reasoning = [state.reasoning.trim(), think].filter(Boolean).join("\n\n");
    const cleaned = xml ? extractXmlTools(visible) : { visible: visible.trim(), calls: [] };
    return { content: cleaned.visible, reasoning, xmlCalls: cleaned.calls };
  }

  // Accept a JSON response, a sequence of decoded SSE packets, or the SSE text.
  function parseProtocolResponse(protocol, payload, body = { messages: [] }) {
    const state = responseState();
    if (typeof payload === "string" && /^(?:event|data):/m.test(payload)) {
      const parser = createSseParser(pkt => consumePacket(protocol, pkt, state));
      parser.push(payload);
      parser.end();
    } else {
      const data = typeof payload === "string" ? JSON.parse(payload) : payload;
      for (const pkt of Array.isArray(data) ? data : [data]) consumePacket(protocol, pkt, state);
    }
    return parsedResult(state, body, false, () => "native");
  }

  async function runChatAttempt(opts, mode, compat) {
    const profile = opts.profile || {};
    const fetchFn = opts.fetchImpl || window.fetch;
    const { protocol, url: chatUrl, headers, body } = buildProtocolRequest(opts, mode, compat);
    const useXml = mode === "xml";
    const hasTools = Boolean(opts.tools?.length);
    const c = compat || {};
    const effort = body.reasoning_effort || body.reasoning?.effort;
    const bridgeMeta = {
      protocol, keyless: profile.keyless,
      profileId: profile && profile.id ? String(profile.id) : "",
      testOnly: Boolean(opts.testOnly),
      useProxy: Boolean(opts.useProxy)
    };

    let res;
    try {
      res = await fetchApi(fetchFn, chatUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: opts.signal
      }, bridgeMeta);
    } catch (err) {
      throw makeFetchError(err, opts.signal);
    }

    if (!res.ok) {
      const errText = await readResponseText(res, opts.signal);
      const effortRejected = /\b(?:reasoning_effort|reasoning\.effort|reasoning effort|thinking_effort|thinking effort)\b|(?:unknown|unrecognized|unsupported|extra_forbidden)[^"'\n]{0,40}["']?\breasoning\b/i.test(errText);
      if ((res.status === 400 || res.status === 422) && body.stream_options && /\b(?:stream[_ ]?options|include[_ ]?usage)\b/i.test(errText)) {
        return { retryCompat: { omitStreamOptions: true } };
      }
      if (
        res.status === 400 &&
        !useXml &&
        hasTools &&
        (opts.toolMode || "auto") === "auto" &&
        /tool|function/i.test(errText)
      ) {
        return { retryXml: true };
      }
      if (
        res.status === 400 &&
        effort &&
        body.temperature !== undefined &&
        !c.omitTemperature &&
        /\btemperature\b/i.test(errText) &&
        !effortRejected
      ) {
        return { retryCompat: { omitTemperature: true } };
      }
      if (
        res.status === 400 &&
        effort &&
        !c.omitEffort &&
        effortRejected
      ) {
        return { retryCompat: { omitEffort: true } };
      }
      throw makeHttpError(res.status, errText);
    }

    const state = responseState();

    const onDelta = typeof opts.onDelta === "function" ? opts.onDelta : null;
    let lastEmitAt = 0;

    function maybeEmit(force) {
      if (!onDelta) return;
      const now = Date.now();
      if (!force && now - lastEmitAt < 50) return;
      lastEmitAt = now;
      const { content, reasoning } = visibleSnapshot(state, useXml);
      onDelta({ content, reasoning });
    }

    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("text/event-stream")) {
      const rawText = await readResponseText(res, opts.signal);
      let json;
      try {
        json = JSON.parse(rawText);
      } catch (err) {
        throw new LlmError("parse", `响应解析失败：${rawText.slice(0, 300)}`, {
          detail: rawText.slice(0, 300),
          cause: err
        });
      }
      consumePacket(protocol, json, state);
      maybeEmit(true);
      return { result: { mode, ...parsedResult(state, body, useXml) } };
    }

    let streamDone = false;
    const parser = createSseParser((pkt) => {
      if (streamDone) return;
      consumePacket(protocol, pkt, state);
      streamDone = pkt === "[DONE]" ||
        (protocol === "anthropic-messages" && pkt?.type === "message_stop") ||
        (protocol === "openai-responses" && ["response.completed", "response.incomplete"].includes(pkt?.type));
    });

    if (!res.body) throw new LlmError("parse", "流式响应缺少正文");
    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");
    const cancelReader = () => { reader.cancel?.()?.catch(() => {}); };
    let reachedEOF = false;
    opts.signal?.addEventListener("abort", cancelReader, { once: true });
    try {
      while (!streamDone && !opts.signal?.aborted) {
        const { value, done } = await reader.read();
        if (done) { reachedEOF = true; break; }
        if (opts.signal?.aborted) break;
        parser.push(decoder.decode(value, { stream: true }));
        maybeEmit(false);
      }
      if (opts.signal?.aborted) throw new LlmError("aborted", "已停止");
      parser.push(decoder.decode());
      parser.end();
      if (!streamDone && !state.finishReason) {
        throw new LlmError("network", "流式响应在完成前中断，请重试");
      }
    } catch (err) {
      throw makeFetchError(err, opts.signal);
    } finally {
      opts.signal?.removeEventListener("abort", cancelReader);
      if (!reachedEOF) cancelReader();
      reader.releaseLock?.();
    }

    maybeEmit(true);
    return { result: { mode, ...parsedResult(state, body, useXml) } };
  }

  async function chat(opts) {
    const o = opts || {};
    const toolMode = o.toolMode || "auto";
    let mode = toolMode === "xml" ? "xml" : "native";
    let compat = {};
    for (let attempt = 0; attempt < 5; attempt++) {
      const step = await runChatAttempt(o, mode, compat);
      if (step.retryXml && mode !== "xml") {
        mode = "xml";
        continue;
      }
      if (step.retryCompat) {
        compat = Object.assign({}, compat, step.retryCompat);
        continue;
      }
      return step.result;
    }
    throw new LlmError("bad_request", "请求参数兼容性重试失败");
  }

  async function listModels(opts) {
    const o = opts || {};
    const profile = o.profile || {};
    const fetchFn = o.fetchImpl || window.fetch;
    const protocol = detectProtocol(profile);
    const { modelsUrl } = protocolUrls(profile, protocol, false, { forModels: true });
    const headers = buildHeaders(profile, o.apiKey, "application/json", protocol);
    const bridgeMeta = {
      protocol, keyless: profile.keyless,
      profileId: profile && profile.id ? String(profile.id) : "",
      testOnly: Boolean(o.testOnly),
      useProxy: Boolean(o.useProxy)
    };

    let res;
    try {
      res = await fetchApi(fetchFn, modelsUrl, {
        method: "GET",
        headers,
        signal: o.signal
      }, bridgeMeta);
    } catch (err) {
      throw makeFetchError(err, o.signal);
    }

    if (!res.ok) {
      const errText = await readResponseText(res, o.signal);
      throw makeHttpError(res.status, errText);
    }

    const rawText = await readResponseText(res, o.signal);
    let data;
    try {
      data = JSON.parse(rawText);
    } catch (err) {
      throw new LlmError("parse", `模型列表解析失败：${rawText.slice(0, 300)}`, {
        detail: rawText.slice(0, 300),
        cause: err
      });
    }

    const items = Array.isArray(data) ? data : data?.data || data?.models;
    const arr = Array.isArray(items) ? items : [];
    const set = new Set();
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      const id = typeof item === "string" ? item : item && (item.id || item.name);
      if (id) set.add(protocol === "gemini-native" ? String(id).replace(/^models\//, "") : String(id));
    }
    return Array.from(set).sort();
  }

  async function testConnection(opts) {
    const o = opts || {};
    const start = Date.now();
    const profile = Object.assign({}, o.profile || {}, { maxTokens: 16 });
    const res = await chat({
      profile,
      apiKey: o.apiKey,
      messages: [{ role: "user", content: "ping" }],
      tools: [],
      signal: o.signal,
      testOnly: o.testOnly !== undefined ? Boolean(o.testOnly) : true,
      useProxy: Boolean(o.useProxy),
      fetchImpl: o.fetchImpl
    });
    const latencyMs = Math.max(0, Date.now() - start);
    const reply = (res.content || res.reasoning || "").slice(0, 60);
    return {
      ok: true,
      latencyMs,
      reply
    };
  }

  function getVerifyToken() {
    if (LH.store && typeof LH.store.getProxyToken === "function") {
      const t = LH.store.getProxyToken();
      if (t) return t;
    }
    if (typeof location !== "undefined" && location && location.protocol === "http:" &&
        isLocalOrLanHost(location.hostname)) {
      const meta = typeof document !== "undefined" && document && typeof document.querySelector === "function"
        ? document.querySelector('meta[name="lh-local-token"]')
        : null;
      const t = meta && typeof meta.getAttribute === "function" ? meta.getAttribute("content") : "";
      if (t) return t;
    }
    return "";
  }

  async function runVerify(opts) {
    const o = opts || {};
    const token = getVerifyToken();
    if (!token) {
      throw new LlmError("network", "未连接代理服务（请通过 start_harness.bat 的本机或局域网地址打开），无法运行复算沙盒");
    }
    if (o.signal && o.signal.aborted) {
      throw new LlmError("aborted", "已停止");
    }
    const fetchFn = o.fetchImpl || (typeof window !== "undefined" && window.fetch) || fetch;
    let res;
    try {
      res = await fetchFn("/api/run", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-LH-Token": token
        },
        body: JSON.stringify({
          language: o.language,
          code: o.code,
          stdin: o.stdin || ""
        }),
        signal: o.signal
      });
    } catch (err) {
      throw makeFetchError(err, o.signal);
    }
    if (!res.ok) {
      const detail = await readResponseText(res, o.signal);
      let errMsg = "";
      let errCode = "";
      try {
        const parsed = JSON.parse(detail);
        if (parsed && parsed.error) {
          errMsg = parsed.error.message || "";
          errCode = parsed.error.code || "";
        }
      } catch (_) { /* ignore */ }
      if (res.status === 403) {
        if (errCode === "SANDBOX_DISABLED") {
          throw new LlmError(
            "bad_request",
            errMsg || "复算沙盒未开启，请在 AI 设置中显式开启",
            { status: 403, detail }
          );
        }
        throw new LlmError(
          "network",
          errMsg || "代理服务的页面令牌已失效或拒绝复算请求（HTTP 403）",
          { status: 403, detail }
        );
      }
      if (res.status >= 400 && res.status < 500) {
        throw new LlmError(
          "bad_request",
          errMsg || `复算请求参数错误（HTTP ${res.status}）`,
          { status: res.status, detail }
        );
      }
      throw new LlmError(
        "server",
        errMsg || `复算沙盒执行异常（HTTP ${res.status}）`,
        { status: res.status, detail }
      );
    }
    const rawText = await readResponseText(res, o.signal);
    try {
      return JSON.parse(rawText);
    } catch (err) {
      throw new LlmError("parse", `复算结果解析失败：${rawText.slice(0, 300)}`, {
        detail: rawText.slice(0, 300),
        cause: err
      });
    }
  }

  LH.llm = {
    estimateWireMsgTokens,
    detectProtocol,
    buildProtocolRequest,
    parseProtocolResponse,
    resolveUrls,
    splitThink,
    extractXmlTools,
    healJson,
    normalizeThinkingEffort,
    createSseParser,
    isLoopbackHost,
    isLocalOrLanHost,
    chat,
    listModels,
    testConnection,
    runVerify,
    LlmError
  };
})();

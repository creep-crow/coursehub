(function () {
  "use strict";
  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.store) return;

  const DB_VERSION = 3;
  const CORE_COLLECTIONS = [
    "settings",
    "chats",
    "cardThreads",
    "evidence",
    "auth",
    "prompts",
    "propositions",
    "candidates"
  ];
  const V3_COLLECTIONS = ["overlays", "evidence_v2", "hub_mastery"];
  const COLLECTIONS = CORE_COLLECTIONS.concat(V3_COLLECTIONS);
  const TOMBSTONE_STORE = "tombstones";
  const ALL_STORES = COLLECTIONS.concat([TOMBSTONE_STORE]);
  const SESSION_KEY_PREFIX = "lh:auth:";
  const MAX_PERSIST_REASONING = 4000;
  const INSTANCE_ID = genId();
  const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);
  const CANDIDATE_STATUSES = new Set(["pending", "confirmed", "discarded"]);
  const VALID_THINKING_EFFORTS = new Set(["", "none", "minimal", "low", "medium", "high", "xhigh"]);
  const SLOT_ROLES = ["strong", "cheap", "vision"];

  function normalizeThinkingEffort(val) {
    if (typeof val !== "string") return "";
    const s = val.trim().toLowerCase();
    if (!s || s === "default" || s === "auto") return "";
    return VALID_THINKING_EFFORTS.has(s) ? s : "";
  }

  function normalizeSlotThinkingEffort(val) {
    const effort = typeof val === "string" ? val.trim().toLowerCase() : "";
    return effort === "default" || effort === "auto" ? "default" : normalizeThinkingEffort(effort);
  }

  function normalizeModelSlot(slot) {
    if (typeof slot === "string") return slot.trim() || null;
    if (!isPlainObject(slot)) return null;
    const profileId = typeof slot.profileId === "string" ? slot.profileId.trim() : "";
    const model = typeof slot.model === "string" ? slot.model.trim() : "";
    const thinkingEffort = normalizeSlotThinkingEffort(slot.thinkingEffort);
    if (!model && !thinkingEffort) return profileId || null;
    return {
      ...(profileId ? { profileId } : {}),
      ...(model ? { model } : {}),
      ...(thinkingEffort ? { thinkingEffort } : {})
    };
  }

  function normalizeModelSlots(slots) {
    return Object.fromEntries(SLOT_ROLES.map(role => [role, normalizeModelSlot(slots?.[role])]));
  }

  const PRESETS = [
    {
      id: "custom",
      nameZh: "自定义 / 中转站",
      nameEn: "Custom / Relay",
      baseUrl: "",
      model: "",
      keyless: false
    },
    {
      id: "deepseek",
      nameZh: "DeepSeek",
      nameEn: "DeepSeek",
      baseUrl: "https://api.deepseek.com/v1",
      model: "deepseek-chat",
      keyless: false
    },
    {
      id: "siliconflow",
      nameZh: "硅基流动 (SiliconFlow)",
      nameEn: "SiliconFlow",
      baseUrl: "https://api.siliconflow.cn/v1",
      model: "Qwen/Qwen2.5-72B-Instruct",
      keyless: false
    },
    {
      id: "openrouter",
      nameZh: "OpenRouter",
      nameEn: "OpenRouter",
      baseUrl: "https://openrouter.ai/api/v1",
      model: "openai/gpt-4o-mini",
      keyless: false
    },
    {
      id: "dashscope",
      nameZh: "阿里云百炼 (DashScope)",
      nameEn: "DashScope (Aliyun)",
      baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
      model: "qwen-plus",
      keyless: false
    },
    {
      id: "ollama",
      nameZh: "Ollama (本地)",
      nameEn: "Ollama (Local)",
      baseUrl: "http://127.0.0.1:11434/v1",
      model: "",
      keyless: true
    },
    {
      id: "lmstudio",
      nameZh: "LM Studio (本地)",
      nameEn: "LM Studio (Local)",
      baseUrl: "http://127.0.0.1:1234/v1",
      model: "",
      keyless: true
    },
    {
      id: "magpie",
      nameZh: "Magpie Gateway (本地)",
      nameEn: "Magpie Gateway (Local)",
      baseUrl: "http://127.0.0.1:3425/v1",
      model: "auto/gpt-6.2-sol",
      keyless: true,
      noteZh: "本地网关自动协议路由（OpenAI / Anthropic / Gemini 兼容）",
      noteEn: "Local gateway with auto-protocol routing (OpenAI / Anthropic / Gemini compatible)"
    }
  ];

  function genId() {
    try {
      if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
      }
    } catch (_) {
      /* fallback */
    }
    return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  }

  function sanitizeValue(val, seen) {
    if (val == null || typeof val !== "object") return val;
    if (val instanceof Date) return new Date(val.getTime());
    const map = seen || new WeakMap();
    if (map.has(val)) return map.get(val);
    if (Array.isArray(val)) {
      const arr = [];
      map.set(val, arr);
      for (let i = 0; i < val.length; i++) {
        arr.push(sanitizeValue(val[i], map));
      }
      return arr;
    }
    const out = {};
    map.set(val, out);
    const keys = Object.keys(val);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (DANGEROUS_KEYS.has(k)) continue;
      out[k] = sanitizeValue(val[k], map);
    }
    return out;
  }

  function clone(val) {
    if (val == null || typeof val !== "object") return val;
    const sanitized = sanitizeValue(val);
    if (typeof structuredClone === "function") {
      try {
        return structuredClone(sanitized);
      } catch (_) {
        /* fallback */
      }
    }
    return sanitized;
  }

  function isPlainObject(val) {
    if (!val || typeof val !== "object" || Array.isArray(val)) return false;
    const proto = Object.getPrototypeOf(val);
    if (proto === null || proto === Object.prototype) return true;
    return (
      Object.getPrototypeOf(proto) === null &&
      Object.prototype.toString.call(val) === "[object Object]"
    );
  }

  function makeCodedError(code, message) {
    const err = new Error(message);
    err.code = code;
    return err;
  }

  function makeTombstoneError(col, id) {
    return makeCodedError("TOMBSTONE", `实体已被删除，拒绝写入旧引用（${col}:${id}）`);
  }

  function makeConflictError(col, id, expectedRev, actualRev) {
    return makeCodedError(
      "CONFLICT",
      `写入版本冲突，拒绝旧快照覆盖新版本（${col}:${id}, expected rev ${expectedRev}, actual rev ${actualRev}）`
    );
  }

  function makeValidationError(message) {
    return makeCodedError("VALIDATION", message);
  }

  function normalizeUrl(url) {
    if (typeof url !== "string") return "";
    const trimmed = url.trim();
    if (!trimmed) return "";
    try {
      const u = new URL(trimmed);
      const origin = (u.protocol + "//" + u.host).toLowerCase();
      const path = (u.pathname || "").replace(/\/+$/, "");
      return origin + path + (u.search || "");
    } catch (_) {
      return trimmed.replace(/\/+$/, "");
    }
  }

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
      // IPv6 ULA fc00::/7 (fc00::/8 and fd00::/8)
      if ((g0 & 0xfe00) === 0xfc00) return true;
      // IPv6 link-local fe80::/10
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

  function readMetaContent(name) {
    try {
      if (typeof document !== "undefined" && document && typeof document.querySelector === "function") {
        const el = document.querySelector('meta[name="' + name + '"]');
        return el && typeof el.getAttribute === "function" ? (el.getAttribute("content") || "") : "";
      }
    } catch (_) {
      /* ignore */
    }
    return "";
  }

  function detectDomProxyToken() {
    try {
      if (typeof location === "undefined" || !location) return "";
      if (location.protocol !== "http:" || !isLocalOrLanHost(location.hostname)) return "";
      if (readMetaContent("lh-local-proxy") !== "v3") return "";
      return readMetaContent("lh-local-token") || "";
    } catch (_) {
      return "";
    }
  }

  function defaultServerHealth() {
    return {
      connected: false,
      version: null,
      sandbox: {
        enabled: false,
        toolchains: { c: false, cpp: false, python: false, sympy: false }
      }
    };
  }

  function normalizeServerHealth(data) {
    const d = data && typeof data === "object" ? data : {};
    const sb = d.sandbox && typeof d.sandbox === "object" ? d.sandbox : {};
    const tc = sb.toolchains && typeof sb.toolchains === "object" ? sb.toolchains : {};
    const out = {
      connected: d.ok !== false && (d.connected !== undefined ? Boolean(d.connected) : true),
      version: typeof d.version === "number" ? d.version : null,
      sandbox: {
        enabled: Boolean(sb.enabled),
        toolchains: {
          c: Boolean(tc.c),
          cpp: Boolean(tc.cpp),
          python: Boolean(tc.python),
          sympy: Boolean(tc.sympy)
        }
      }
    };
    if (d.network && typeof d.network === "object") {
      out.network = {
        mode: typeof d.network.mode === "string" ? d.network.mode : null
      };
    }
    return out;
  }

  function createMemoryBackend() {
    const stores = new Map();
    for (const c of ALL_STORES) stores.set(c, new Map());
    function ensure(col) {
      if (!stores.has(col)) stores.set(col, new Map());
      return stores.get(col);
    }
    return {
      _lhBackendType: "memory",
      _persistent: false,
      async getAll(col) {
        const m = ensure(col);
        const out = [];
        for (const [id, value] of m.entries()) {
          out.push({ id, value: clone(value) });
        }
        return out;
      },
      async get(col, id) {
        const m = ensure(col);
        const strId = String(id);
        return m.has(strId) ? clone(m.get(strId)) : undefined;
      },
      async put(col, id, value) {
        ensure(col).set(String(id), clone(value));
      },
      async delete(col, id) {
        ensure(col).delete(String(id));
      },
      async putIfMatch(col, id, value, opts) {
        const o = opts || {};
        const strId = String(id);
        const tombKey = col + ":" + strId;
        if (o.checkTombstone && ensure(TOMBSTONE_STORE).has(tombKey)) {
          throw makeTombstoneError(col, strId);
        }
        const m = ensure(col);
        if (typeof o.expectedRevision === "number") {
          if (m.has(strId)) {
            const cur = m.get(strId);
            const curRev = cur && typeof cur.revision === "number" ? cur.revision : 0;
            if (curRev !== o.expectedRevision) {
              throw makeConflictError(col, strId, o.expectedRevision, curRev);
            }
          } else if (o.expectedRevision > 1) {
            throw makeConflictError(col, strId, o.expectedRevision, 0);
          }
        }
        m.set(strId, clone(value));
      },
      async deleteWithTombstone(col, id, tombRecord, opts) {
        const o = opts || {};
        const strId = String(id);
        const m = ensure(col);
        if (typeof o.expectedRevision === "number") {
          if (m.has(strId)) {
            const cur = m.get(strId);
            const curRev = cur && typeof cur.revision === "number" ? cur.revision : 0;
            if (curRev !== o.expectedRevision) {
              throw makeConflictError(col, strId, o.expectedRevision, curRev);
            }
          } else if (o.expectedRevision > 0) {
            throw makeConflictError(col, strId, o.expectedRevision, 0);
          }
        }
        m.delete(strId);
        ensure(TOMBSTONE_STORE).set(col + ":" + strId, clone(tombRecord));
      }
    };
  }

  function createIdbBackend(dbName) {
    const name = dbName || "lh-v1";
    let dbPromise = null;

    function putIntoObjectStore(os, value, strId) {
      const val = clone(value);
      const keyPath = os.keyPath;
      if (keyPath) {
        if (typeof keyPath === "string" && (val[keyPath] == null || val[keyPath] === "")) {
          val[keyPath] = strId;
        }
        os.put(val);
      } else {
        os.put(val, strId);
      }
    }

    function openDb() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve, reject) => {
        if (typeof indexedDB === "undefined" || !indexedDB) {
          reject(new Error("IndexedDB is not available"));
          return;
        }
        const req = indexedDB.open(name, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          for (const col of CORE_COLLECTIONS.concat([TOMBSTONE_STORE])) {
            if (!db.objectStoreNames.contains(col)) db.createObjectStore(col);
          }
          for (const col of ["overlays", "hub_mastery"]) {
            if (!db.objectStoreNames.contains(col)) db.createObjectStore(col, { keyPath: "courseId" });
          }
          const evidence = db.objectStoreNames.contains("evidence_v2")
            ? req.transaction.objectStore("evidence_v2")
            : db.createObjectStore("evidence_v2", { keyPath: "id" });
          for (const key of ["courseId", "nodeId"]) {
            if (!evidence.indexNames.contains(key)) evidence.createIndex(key, key, { unique: false });
          }
        };
        req.onblocked = () => {
          console.warn("[LearnHarness] IndexedDB open blocked:", name);
        };
        req.onsuccess = () => {
          const db = req.result;
          db.onversionchange = () => {
            db.close();
            dbPromise = null;
          };
          db.onclose = () => {
            dbPromise = null;
          };
          resolve(db);
        };
        req.onerror = () => reject(req.error || new Error("IndexedDB open failed"));
      }).catch(err => {
        dbPromise = null;
        throw err;
      });
      return dbPromise;
    }

    return {
      _lhBackendType: "idb",
      _persistent: true,
      async getAll(col) {
        const db = await openDb();
        return new Promise((resolve, reject) => {
          const tx = db.transaction(col, "readonly");
          const os = tx.objectStore(col);
          const keysReq = os.getAllKeys();
          const valsReq = os.getAll();
          let keys = null;
          let vals = null;
          keysReq.onsuccess = () => {
            keys = keysReq.result;
          };
          valsReq.onsuccess = () => {
            vals = valsReq.result;
          };
          tx.oncomplete = () => {
            const out = [];
            const len = keys ? keys.length : 0;
            for (let i = 0; i < len; i++) {
              out.push({ id: String(keys[i]), value: vals[i] });
            }
            resolve(out);
          };
          tx.onerror = () => reject(tx.error || new Error("IDB getAll failed"));
          tx.onabort = () => reject(tx.error || new Error("IDB getAll aborted"));
        });
      },
      async get(col, id) {
        const db = await openDb();
        return new Promise((resolve, reject) => {
          const tx = db.transaction(col, "readonly");
          const os = tx.objectStore(col);
          const req = os.get(String(id));
          let res;
          req.onsuccess = () => {
            res = req.result;
          };
          tx.oncomplete = () => resolve(res);
          tx.onerror = () => reject(tx.error || new Error("IDB get failed"));
          tx.onabort = () => reject(tx.error || new Error("IDB get aborted"));
        });
      },
      async put(col, id, value) {
        const db = await openDb();
        return new Promise((resolve, reject) => {
          const tx = db.transaction(col, "readwrite");
          const os = tx.objectStore(col);
          putIntoObjectStore(os, value, String(id));
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error || new Error("IDB put failed"));
          tx.onabort = () => reject(tx.error || new Error("IDB put aborted"));
        });
      },
      async delete(col, id) {
        const db = await openDb();
        return new Promise((resolve, reject) => {
          const tx = db.transaction(col, "readwrite");
          const os = tx.objectStore(col);
          os.delete(String(id));
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error || new Error("IDB delete failed"));
          tx.onabort = () => reject(tx.error || new Error("IDB delete aborted"));
        });
      },
      async putIfMatch(col, id, value, opts) {
        const o = opts || {};
        const checkTombstone = Boolean(o.checkTombstone) && col !== TOMBSTONE_STORE;
        const hasExpectedRev = typeof o.expectedRevision === "number";
        const expectedRev = o.expectedRevision;
        const strId = String(id);
        const tombKey = col + ":" + strId;
        const db = await openDb();
        return new Promise((resolve, reject) => {
          const storeNames = checkTombstone ? [col, TOMBSTONE_STORE] : [col];
          const tx = db.transaction(storeNames, "readwrite");
          const dataStore = tx.objectStore(col);
          let rejectedErr = null;
          let settled = false;
          let pendingChecks = 0;
          let tombRes = null;
          let curRes;

          function fail(err) {
            if (rejectedErr) return;
            rejectedErr = err;
            try {
              tx.abort();
            } catch (_) {
              /* ignore */
            }
          }

          function maybeCommit() {
            if (pendingChecks > 0 || rejectedErr) return;
            if (checkTombstone && tombRes) {
              fail(makeTombstoneError(col, strId));
              return;
            }
            if (hasExpectedRev) {
              if (curRes !== undefined) {
                const curRev = curRes && typeof curRes.revision === "number" ? curRes.revision : 0;
                if (curRev !== expectedRev) {
                  fail(makeConflictError(col, strId, expectedRev, curRev));
                  return;
                }
              } else if (expectedRev > 1) {
                fail(makeConflictError(col, strId, expectedRev, 0));
                return;
              }
            }
            putIntoObjectStore(dataStore, value, strId);
          }

          if (checkTombstone) {
            pendingChecks++;
            const tReq = tx.objectStore(TOMBSTONE_STORE).get(tombKey);
            tReq.onsuccess = () => {
              tombRes = tReq.result || null;
              pendingChecks--;
              maybeCommit();
            };
          }
          if (hasExpectedRev) {
            pendingChecks++;
            const cReq = dataStore.get(strId);
            cReq.onsuccess = () => {
              curRes = cReq.result;
              pendingChecks--;
              maybeCommit();
            };
          }
          if (!checkTombstone && !hasExpectedRev) {
            putIntoObjectStore(dataStore, value, strId);
          }

          tx.oncomplete = () => {
            if (!settled) {
              settled = true;
              resolve();
            }
          };
          tx.onerror = () => {
            if (!settled) {
              settled = true;
              reject(rejectedErr || tx.error || new Error("IDB putIfMatch failed"));
            }
          };
          tx.onabort = () => {
            if (!settled) {
              settled = true;
              reject(rejectedErr || tx.error || new Error("IDB putIfMatch aborted"));
            }
          };
        });
      },
      async deleteWithTombstone(col, id, tombRecord, opts) {
        const o = opts || {};
        const hasExpectedRev = typeof o.expectedRevision === "number";
        const expectedRev = o.expectedRevision;
        const strId = String(id);
        const tombKey = col + ":" + strId;
        const db = await openDb();
        return new Promise((resolve, reject) => {
          const tx = db.transaction([col, TOMBSTONE_STORE], "readwrite");
          const dataStore = tx.objectStore(col);
          const tombStore = tx.objectStore(TOMBSTONE_STORE);
          let rejectedErr = null;
          let settled = false;

          function performDelete() {
            dataStore.delete(strId);
            tombStore.put(clone(tombRecord), tombKey);
          }

          if (hasExpectedRev) {
            const cReq = dataStore.get(strId);
            cReq.onsuccess = () => {
              const curRes = cReq.result;
              if (curRes !== undefined) {
                const curRev = curRes && typeof curRes.revision === "number" ? curRes.revision : 0;
                if (curRev !== expectedRev) {
                  rejectedErr = makeConflictError(col, strId, expectedRev, curRev);
                  try {
                    tx.abort();
                  } catch (_) {
                    /* ignore */
                  }
                  return;
                }
              } else if (expectedRev > 0) {
                rejectedErr = makeConflictError(col, strId, expectedRev, 0);
                try {
                  tx.abort();
                } catch (_) {
                  /* ignore */
                }
                return;
              }
              performDelete();
            };
          } else {
            performDelete();
          }

          tx.oncomplete = () => {
            if (!settled) {
              settled = true;
              resolve();
            }
          };
          tx.onerror = () => {
            if (!settled) {
              settled = true;
              reject(rejectedErr || tx.error || new Error("IDB deleteWithTombstone failed"));
            }
          };
          tx.onabort = () => {
            if (!settled) {
              settled = true;
              reject(rejectedErr || tx.error || new Error("IDB deleteWithTombstone aborted"));
            }
          };
        });
      }
    };
  }

  function createProxyBackend(opts) {
    const o = opts || {};
    const fetchFn =
      o.fetchImpl ||
      (typeof window !== "undefined" && window && window.fetch) ||
      (typeof fetch === "function" ? fetch : null);
    const token = typeof o.token === "string" ? o.token : "";

    function requireFetch() {
      if (typeof fetchFn !== "function") {
        throw new Error("fetch is not available for proxy backend");
      }
      return fetchFn;
    }

    function readHeaders() {
      return { "X-LH-Token": token };
    }

    function writeHeaders() {
      return {
        "X-LH-Token": token,
        "Content-Type": "application/json"
      };
    }

    async function parseResponseJson(res) {
      const text = await res.text().catch(() => "");
      if (!text) return null;
      try {
        return JSON.parse(text);
      } catch (_) {
        return null;
      }
    }

    function throwConflictOrError(res, errJson, col, strId, expectedRev) {
      const errObj = errJson && errJson.error && typeof errJson.error === "object" ? errJson.error : {};
      const code = errObj.code || "";
      if (res.status === 409) {
        if (code === "TOMBSTONE") {
          throw makeTombstoneError(col, strId);
        }
        const actualRev = errObj.actualRevision !== undefined ? errObj.actualRevision : "?";
        const expRev = typeof expectedRev === "number" ? expectedRev : "?";
        throw makeConflictError(col, strId, expRev, actualRev);
      }
      const msg = errObj.message || `Proxy store request failed (HTTP ${res.status})`;
      throw makeCodedError(code || "PROXY_HTTP_" + res.status, msg);
    }

    async function loadSnapshot() {
      const fn = requireFetch();
      const res = await fn("/api/store", {
        method: "GET",
        headers: readHeaders()
      });
      const json = await parseResponseJson(res);
      if (!res.ok) {
        throwConflictOrError(res, json, "store", "*", undefined);
      }
      return (json && json.collections) || {};
    }

    return {
      _lhBackendType: "proxy",
      _persistent: true,
      _token: token,
      _fetchImpl: fetchFn,
      loadSnapshot,
      async getAll(col) {
        if (col === "auth") return [];
        const collections = await loadSnapshot();
        const rows = collections && Array.isArray(collections[col]) ? collections[col] : [];
        return rows.map((r) => ({ id: String(r.id), value: clone(r.value) }));
      },
      async get(col, id) {
        if (col === "auth") return undefined;
        const strId = String(id);
        const fn = requireFetch();
        const res = await fn(
          `/api/store/${encodeURIComponent(col)}/${encodeURIComponent(strId)}`,
          {
            method: "GET",
            headers: readHeaders()
          }
        );
        if (res.status === 404) return undefined;
        const json = await parseResponseJson(res);
        if (!res.ok) {
          throwConflictOrError(res, json, col, strId, undefined);
        }
        return json && "value" in json ? clone(json.value) : undefined;
      },
      async put(col, id, value) {
        if (col === "auth") return;
        const strId = String(id);
        const fn = requireFetch();
        const res = await fn(
          `/api/store/${encodeURIComponent(col)}/${encodeURIComponent(strId)}`,
          {
            method: "PUT",
            headers: writeHeaders(),
            body: JSON.stringify({ value: clone(value) })
          }
        );
        if (!res.ok) {
          const json = await parseResponseJson(res);
          throwConflictOrError(res, json, col, strId, undefined);
        }
      },
      async delete(col, id) {
        if (col === "auth") return;
        const strId = String(id);
        const fn = requireFetch();
        const res = await fn(
          `/api/store/${encodeURIComponent(col)}/${encodeURIComponent(strId)}`,
          {
            method: "DELETE",
            headers: writeHeaders(),
            body: JSON.stringify({})
          }
        );
        if (res.status === 404) return;
        if (!res.ok) {
          const json = await parseResponseJson(res);
          throwConflictOrError(res, json, col, strId, undefined);
        }
      },
      async putIfMatch(col, id, value, opts) {
        if (col === "auth") return;
        const oPut = opts || {};
        const strId = String(id);
        const body = {
          value: clone(value),
          checkTombstone: Boolean(oPut.checkTombstone) && col !== TOMBSTONE_STORE
        };
        if (typeof oPut.expectedRevision === "number") {
          body.expectedRevision = oPut.expectedRevision;
        }
        const fn = requireFetch();
        const res = await fn(
          `/api/store/${encodeURIComponent(col)}/${encodeURIComponent(strId)}`,
          {
            method: "PUT",
            headers: writeHeaders(),
            body: JSON.stringify(body)
          }
        );
        if (!res.ok) {
          const json = await parseResponseJson(res);
          throwConflictOrError(res, json, col, strId, oPut.expectedRevision);
        }
      },
      async deleteWithTombstone(col, id, tombRecord, opts) {
        if (col === "auth") return;
        const oDel = opts || {};
        const strId = String(id);
        const body = {
          tombstone: tombRecord ? clone(tombRecord) : null
        };
        if (typeof oDel.expectedRevision === "number") {
          body.expectedRevision = oDel.expectedRevision;
        }
        const fn = requireFetch();
        const res = await fn(
          `/api/store/${encodeURIComponent(col)}/${encodeURIComponent(strId)}`,
          {
            method: "DELETE",
            headers: writeHeaders(),
            body: JSON.stringify(body)
          }
        );
        if (!res.ok) {
          const json = await parseResponseJson(res);
          throwConflictOrError(res, json, col, strId, oDel.expectedRevision);
        }
      }
    };
  }

  // In-memory state
  let backend = null;
  let initPromise = null;
  let bc = null;
  let supportsTombstoneStore = true;
  let injectedProxyToken = "";
  let proxyFetchImpl = null;
  let serverHealthCache = defaultServerHealth();
  const listeners = new Set();
  const memorySessionAuth = new Map();
  const entityWriteQueues = new Map();
  const proxyAuthMeta = new Map();

  let settingsCache = null;
  const chatsCache = new Map();
  const cardThreadsCache = new Map();
  const evidenceCache = new Map();
  const authCache = new Map();
  const promptsCache = new Map();
  const propositionsCache = new Map();
  const candidatesCache = new Map();
  const overlaysCache = new Map();
  const evidenceV2Cache = new Map();
  const pendingEvidenceV2 = new Map(); // ID and course for withdrawals queued before a V2 write commits
  const hubMasteryCache = new Map();
  const tombstonesCache = new Map();
  const lastPersistedChats = new Map();

  const storageStatus = {
    initialized: false,
    initializing: false,
    persistent: false,
    backendType: "none",
    degraded: false,
    lastInitError: null,
    lastWriteError: null
  };

  function clearAllCaches() {
    settingsCache = null;
    chatsCache.clear();
    cardThreadsCache.clear();
    evidenceCache.clear();
    authCache.clear();
    promptsCache.clear();
    propositionsCache.clear();
    candidatesCache.clear();
    overlaysCache.clear();
    evidenceV2Cache.clear();
    hubMasteryCache.clear();
    tombstonesCache.clear();
    lastPersistedChats.clear();
    proxyAuthMeta.clear();
  }

  function getProxyToken() {
    if (injectedProxyToken) return injectedProxyToken;
    return detectDomProxyToken();
  }

  function isProxyMode() {
    return Boolean(storageStatus.initialized && backend && backend._lhBackendType === "proxy");
  }

  function getProxyFetch() {
    return (
      proxyFetchImpl ||
      (backend && backend._fetchImpl) ||
      (typeof window !== "undefined" && window && window.fetch) ||
      (typeof fetch === "function" ? fetch : null)
    );
  }

  async function proxyRequest(method, url, bodyObj, overrides) {
    const o = overrides || {};
    const fetchFn = o.fetchImpl || getProxyFetch();
    const token = o.token !== undefined ? o.token : getProxyToken();
    if (typeof fetchFn !== "function") {
      throw new Error("fetch is not available");
    }
    const headers = { "X-LH-Token": token };
    const initObj = { method, headers };
    if (bodyObj !== undefined) {
      headers["Content-Type"] = "application/json";
      initObj.body = JSON.stringify(bodyObj);
    }
    const res = await fetchFn(url, initObj);
    const text = await res.text().catch(() => "");
    let json = null;
    if (text) {
      try {
        json = JSON.parse(text);
      } catch (_) {
        json = null;
      }
    }
    if (!res.ok) {
      const errObj = json && json.error && typeof json.error === "object" ? json.error : {};
      const msg = errObj.message || `代理请求失败（HTTP ${res.status}）`;
      const err = makeCodedError(errObj.code || "PROXY_HTTP_" + res.status, msg);
      err.status = res.status;
      throw err;
    }
    return json || {};
  }

  async function refreshProxyAuthStatus(fetchImpl, token) {
    const data = await proxyRequest("GET", "/api/auth/status", undefined, { fetchImpl, token });
    proxyAuthMeta.clear();
    const profiles = data && data.profiles && typeof data.profiles === "object" ? data.profiles : {};
    for (const pid of Object.keys(profiles)) {
      const info = profiles[pid];
      if (!info || typeof info !== "object") continue;
      proxyAuthMeta.set(String(pid), {
        hasKey: Boolean(info.hasKey),
        boundUrl: normalizeUrl(info.boundUrl || "")
      });
    }
  }

  function applySnapshotCollections(collections) {
    const cols = collections && typeof collections === "object" ? collections : {};
    for (const col of ALL_STORES) {
      if (col === "auth") continue;
      const rows = Array.isArray(cols[col]) ? cols[col] : [];
      if (col === "settings") {
        const rec = rows.find((r) => r && r.id === "settings") || rows[0];
        if (rec && rec.value && Array.isArray(rec.value.profiles) && rec.value.profiles.length > 0) {
          settingsCache = clone(rec.value);
        }
        continue;
      }
      const cache = cacheForCollection(col);
      if (!cache) continue;
      cache.clear();
      if (col === "chats") lastPersistedChats.clear();
      for (const r of rows) {
        if (!r || r.id === undefined) continue;
        const val = clone(r.value);
        cache.set(String(r.id), val);
        if (col === "chats") lastPersistedChats.set(String(r.id), clone(val));
      }
    }
  }

  function defaultProfile(overrides) {
    const p = Object.assign(
      {
        id: genId(),
        name: "默认配置",
        presetId: "custom",
        baseUrl: "",
        model: "",
        keyless: false,
        rawEndpoint: false,
        modelSlots: { strong: null, cheap: null, vision: null },
        toolMode: "auto",
        thinkingEffort: "",
        temperature: 0.4,
        maxTokens: 4096,
        extraHeaders: {}
      },
      clone(overrides) || {}
    );
    p.thinkingEffort = normalizeThinkingEffort(p.thinkingEffort);
    p.modelSlots = normalizeModelSlots(p.modelSlots);
    return p;
  }

  function defaultSettings() {
    const p = defaultProfile();
    return {
      version: 1,
      activeProfileId: p.id,
      profiles: [p],
      modelSlots: { strong: null, cheap: null, vision: null },
      contextBudget: 16000
    };
  }

  function emit(ev) {
    for (const fn of Array.from(listeners)) {
      try {
        fn(ev);
      } catch (e) {
        console.error("[LearnHarness] store subscriber error:", e);
      }
    }
  }

  function postSync(topic, id) {
    if (!bc) return;
    try {
      bc.postMessage({ topic, id, senderId: INSTANCE_ID });
    } catch (_) {
      /* ignore */
    }
  }

  function cacheForCollection(col) {
    if (col === "chats") return chatsCache;
    if (col === "cardThreads") return cardThreadsCache;
    if (col === "evidence") return evidenceCache;
    if (col === "auth") return authCache;
    if (col === "prompts") return promptsCache;
    if (col === "propositions") return propositionsCache;
    if (col === "candidates") return candidatesCache;
    if (col === "overlays") return overlaysCache;
    if (col === "evidence_v2") return evidenceV2Cache;
    if (col === "hub_mastery") return hubMasteryCache;
    if (col === TOMBSTONE_STORE) return tombstonesCache;
    return null;
  }

  async function reloadCollection(col) {
    if (!backend) return;
    if (
      col === "settings" &&
      (isProxyMode() || backend._lhBackendType === "proxy") &&
      typeof backend.get === "function"
    ) {
      const val = await backend.get("settings", "settings");
      if (val && Array.isArray(val.profiles) && val.profiles.length > 0) {
        settingsCache = clone(val);
      }
      return;
    }
    const rows = await backend.getAll(col);
    if (col === "settings") {
      const rec = rows.find((r) => r.id === "settings") || rows[0];
      if (rec && rec.value && Array.isArray(rec.value.profiles) && rec.value.profiles.length > 0) {
        settingsCache = clone(rec.value);
      }
      return;
    }
    const cache = cacheForCollection(col);
    if (!cache) return;
    cache.clear();
    if (col === "chats") lastPersistedChats.clear();
    for (const r of rows) {
      cache.set(String(r.id), r.value);
      if (col === "chats") lastPersistedChats.set(String(r.id), clone(r.value));
    }
  }

  async function reloadTombstonesSafe() {
    if (!backend || !supportsTombstoneStore) return;
    try {
      await reloadCollection(TOMBSTONE_STORE);
    } catch (_) {
      /* custom backend may not implement tombstone collection */
    }
  }

  async function reloadEntity(col, id) {
    if (!backend) return;
    if (col === "settings") {
      await reloadCollection(col);
      return;
    }
    const strId = String(id);
    const cache = cacheForCollection(col);
    if (!cache) return;
    let val;
    if (typeof backend.get === "function") {
      val = await backend.get(col, strId);
    } else {
      const rows = await backend.getAll(col);
      const row = rows.find((r) => String(r.id) === strId);
      val = row ? clone(row.value) : undefined;
    }
    if (val === undefined || val === null) {
      cache.delete(strId);
      if (col === "chats") lastPersistedChats.delete(strId);
    } else {
      cache.set(strId, val);
      if (col === "chats") lastPersistedChats.set(strId, clone(val));
      if (col === "hub_mastery") {
        mirrorLocalHubMastery(strId, normalizeHubMasteryIds(val.ids ?? val));
      }
    }
    if (col === "chats" || col === "propositions" || col === "candidates" || col === "hub_mastery") {
      if (supportsTombstoneStore) {
        try {
          let tomb;
          if (typeof backend.get === "function") {
            tomb = await backend.get(TOMBSTONE_STORE, col + ":" + strId);
          } else {
            const tRows = await backend.getAll(TOMBSTONE_STORE);
            const tRow = tRows.find((r) => String(r.id) === col + ":" + strId);
            tomb = tRow ? clone(tRow.value) : undefined;
          }
          if (tomb) tombstonesCache.set(col + ":" + strId, tomb);
          else tombstonesCache.delete(col + ":" + strId);
        } catch (_) {
          /* ignore */
        }
      }
    }
  }

  function setupBroadcastChannel() {
    if (bc || typeof BroadcastChannel === "undefined") return;
    try {
      bc = new BroadcastChannel("lh-sync");
      if (typeof bc.unref === "function") bc.unref();
      bc.onmessage = async (event) => {
        const data = event && event.data;
        if (!data || data.senderId === INSTANCE_ID) return;
        const topic = data.topic;
        try {
          if (topic === "auth") {
            if (isProxyMode()) {
              await refreshProxyAuthStatus();
              emit({ topic: "settings", id: data.id });
            }
            return;
          }
          if (topic === "sandbox") {
            if (isProxyMode()) {
              await refreshServerHealth();
              emit({ topic: "settings" });
            }
            return;
          }
          if (!COLLECTIONS.includes(topic)) return;
          if (data.id && topic !== "settings" && (typeof backend.get === "function" || topic === "hub_mastery")) {
            await reloadEntity(topic, data.id);
          } else {
            await reloadCollection(topic);
            if (topic === "chats" || topic === "propositions" || topic === "candidates") {
              await reloadTombstonesSafe();
            }
          }
          emit({ topic, id: data.id });
        } catch (err) {
          emit({ topic: "error", error: err });
        }
      };
    } catch (_) {
      bc = null;
    }
  }

  function ensureReady() {
    if (!settingsCache) settingsCache = defaultSettings();
    settingsCache.modelSlots ??= { strong: null, cheap: null, vision: null };
    for (const profile of settingsCache.profiles) profile.modelSlots ??= { strong: null, cheap: null, vision: null };
  }

  function enqueueEntityWrite(key, task) {
    const prev = entityWriteQueues.get(key) || Promise.resolve();
    const next = prev.then(task, task);
    const cleanup = next.then(
      () => {
        if (entityWriteQueues.get(key) === cleanup) entityWriteQueues.delete(key);
      },
      () => {
        if (entityWriteQueues.get(key) === cleanup) entityWriteQueues.delete(key);
      }
    );
    entityWriteQueues.set(key, cleanup);
    return next;
  }

  async function withCrossContextLock(lockName, fn) {
    if (
      typeof navigator !== "undefined" &&
      navigator &&
      navigator.locks &&
      typeof navigator.locks.request === "function"
    ) {
      return navigator.locks.request(lockName, fn);
    }
    return fn();
  }

  function persistWrite(col, id, value, topic, eventId, isDelete) {
    if (!backend) {
      return Promise.reject(new Error("LH.store not initialized"));
    }
    const op = isDelete ? backend.delete(col, id) : backend.put(col, id, value);
    return op.then(
      () => {
        storageStatus.lastWriteError = null;
        if (topic) postSync(topic, eventId);
      },
      (err) => {
        storageStatus.lastWriteError = err;
        emit({ topic: "error", error: err });
        throw err;
      }
    );
  }

  async function persistPutWithCas(col, id, value, opts) {
    if (!backend) {
      throw new Error("LH.store not initialized");
    }
    const strId = String(id);
    const o = opts || {};
    if (typeof backend.putIfMatch === "function") {
      await backend.putIfMatch(col, strId, value, o);
      return;
    }
    await withCrossContextLock("lh-cas-" + col + "-" + strId, async () => {
      if (o.checkTombstone && supportsTombstoneStore) {
        try {
          const tombRows = await backend.getAll(TOMBSTONE_STORE);
          if (tombRows.some((r) => r.id === col + ":" + strId)) {
            throw makeTombstoneError(col, strId);
          }
        } catch (e) {
          if (e && e.code === "TOMBSTONE") throw e;
          supportsTombstoneStore = false;
        }
      }
      if (typeof o.expectedRevision === "number") {
        const rows = await backend.getAll(col);
        const curRow = rows.find((r) => String(r.id) === strId);
        if (curRow && curRow.value) {
          const curRev = typeof curRow.value.revision === "number" ? curRow.value.revision : 0;
          if (curRev !== o.expectedRevision) {
            throw makeConflictError(col, strId, o.expectedRevision, curRev);
          }
        } else if (o.expectedRevision > 1) {
          throw makeConflictError(col, strId, o.expectedRevision, 0);
        }
      }
      await backend.put(col, strId, clone(value));
    });
  }

  async function persistDeleteWithTombstone(col, id, tombRecord, opts) {
    if (!backend) {
      throw new Error("LH.store not initialized");
    }
    const o = opts || {};
    const strId = String(id);
    if (typeof backend.deleteWithTombstone === "function") {
      await backend.deleteWithTombstone(col, strId, tombRecord, o);
      return;
    }
    await withCrossContextLock("lh-cas-" + col + "-" + strId, async () => {
      if (typeof o.expectedRevision === "number") {
        let curVal;
        if (typeof backend.get === "function") {
          curVal = await backend.get(col, strId);
        } else {
          const rows = await backend.getAll(col);
          const curRow = rows.find((r) => String(r.id) === strId);
          curVal = curRow ? curRow.value : undefined;
        }
        if (curVal !== undefined && curVal !== null) {
          const curRev = typeof curVal.revision === "number" ? curVal.revision : 0;
          if (curRev !== o.expectedRevision) {
            throw makeConflictError(col, strId, o.expectedRevision, curRev);
          }
        } else if (o.expectedRevision > 0) {
          throw makeConflictError(col, strId, o.expectedRevision, 0);
        }
      }
      await backend.delete(col, strId);
      if (supportsTombstoneStore) {
        try {
          await backend.put(TOMBSTONE_STORE, col + ":" + strId, clone(tombRecord));
        } catch (_) {
          supportsTombstoneStore = false;
        }
      }
    });
  }

  async function clearPersistentTombstone(col, id, requireSuccess) {
    if (!backend || !supportsTombstoneStore || typeof backend.delete !== "function") return;
    const tombKey = col + ":" + String(id);
    try {
      await backend.delete(TOMBSTONE_STORE, tombKey);
    } catch (err) {
      if (requireSuccess) throw err;
    }
  }

  async function init(opts) {
    if (storageStatus.initialized && initPromise) return initPromise;
    if (storageStatus.initializing && initPromise) return initPromise;

    storageStatus.initializing = true;
    storageStatus.lastInitError = null;

    initPromise = (async () => {
      try {
        const o = opts || {};
        let selectedBackend = null;
        let backendType = "custom";
        let persistent = true;
        let degraded = false;
        let nextProxyToken = "";
        let nextProxyFetch = null;

        if (o.backend) {
          selectedBackend = o.backend;
          if (o.backend._lhBackendType === "memory") {
            backendType = "memory";
            persistent = false;
          } else if (o.backend._lhBackendType === "idb") {
            backendType = "idb";
            persistent = true;
          } else if (o.backend._lhBackendType === "proxy") {
            backendType = "proxy";
            persistent = true;
            nextProxyToken =
              (typeof o.proxyToken === "string" && o.proxyToken.trim()) ||
              o.backend._token ||
              detectDomProxyToken() ||
              "";
            nextProxyFetch =
              o.proxyFetch ||
              o.backend._fetchImpl ||
              (typeof window !== "undefined" && window && window.fetch) ||
              (typeof fetch === "function" ? fetch : null);
          } else {
            backendType = "custom";
            persistent = o.backend._persistent !== undefined ? Boolean(o.backend._persistent) : true;
          }
        } else {
          const explicitToken = typeof o.proxyToken === "string" ? o.proxyToken.trim() : "";
          const domToken = detectDomProxyToken();
          const effectiveToken = explicitToken || domToken;
          if (effectiveToken) {
            const fetchImpl =
              o.proxyFetch ||
              (typeof window !== "undefined" && window && window.fetch) ||
              (typeof fetch === "function" ? fetch : null);
            selectedBackend = createProxyBackend({ fetchImpl, token: effectiveToken });
            backendType = "proxy";
            persistent = true;
            degraded = false;
            nextProxyToken = effectiveToken;
            nextProxyFetch = fetchImpl;
          } else {
            let idbApi = null;
            try {
              if (typeof indexedDB !== "undefined" && indexedDB) idbApi = indexedDB;
            } catch (_) {
              idbApi = null;
            }
            if (idbApi) {
              selectedBackend = createIdbBackend("lh-v1");
              backendType = "idb";
              persistent = true;
            } else {
              console.warn("[LearnHarness] IndexedDB unavailable, falling back to memory backend");
              selectedBackend = createMemoryBackend();
              backendType = "memory";
              persistent = false;
              degraded = true;
            }
          }
        }

        clearAllCaches();
        backend = selectedBackend;
        supportsTombstoneStore = true;
        injectedProxyToken = backendType === "proxy" ? nextProxyToken : "";
        proxyFetchImpl = backendType === "proxy" ? nextProxyFetch : null;
        serverHealthCache = defaultServerHealth();

        if (backendType === "proxy") {
          const loadStorePromise =
            typeof selectedBackend.loadSnapshot === "function"
              ? selectedBackend.loadSnapshot().then((cols) => applySnapshotCollections(cols))
              : Promise.all(
                  COLLECTIONS.filter((c) => c !== "auth").map((c) => reloadCollection(c))
                ).then(() => reloadTombstonesSafe());
          await Promise.all([
            loadStorePromise,
            refreshProxyAuthStatus(nextProxyFetch, nextProxyToken),
            fetchServerHealthInternal(nextProxyFetch, nextProxyToken)
          ]);
        } else {
          try {
            await Promise.all(CORE_COLLECTIONS.map((c) => reloadCollection(c)));
            for (const c of V3_COLLECTIONS) {
              try {
                await reloadCollection(c);
              } catch (v3Err) {
                if (backendType === "idb" || backendType === "memory") throw v3Err;
                /* legacy custom backend may not implement v3 collections */
              }
            }
            try {
              await reloadCollection(TOMBSTONE_STORE);
            } catch (_) {
              supportsTombstoneStore = false;
            }
          } catch (loadErr) {
            if (!o.backend && backendType === "idb") {
              console.warn("[LearnHarness] IndexedDB open/read failed, falling back to memory backend:", loadErr);
              clearAllCaches();
              selectedBackend = createMemoryBackend();
              backend = selectedBackend;
              backendType = "memory";
              persistent = false;
              degraded = true;
              supportsTombstoneStore = true;
            } else {
              throw loadErr;
            }
          }
        }

        ensureReady();
        setupBroadcastChannel();

        storageStatus.initialized = true;
        storageStatus.initializing = false;
        storageStatus.persistent = persistent;
        storageStatus.backendType = backendType;
        storageStatus.degraded = degraded;
        storageStatus.lastInitError = null;
      } catch (err) {
        backend = null;
        initPromise = null;
        injectedProxyToken = "";
        proxyFetchImpl = null;
        proxyAuthMeta.clear();
        serverHealthCache = defaultServerHealth();
        storageStatus.initialized = false;
        storageStatus.initializing = false;
        storageStatus.persistent = false;
        storageStatus.backendType = "none";
        storageStatus.degraded = false;
        storageStatus.lastInitError = err;
        emit({ topic: "error", error: err });
        throw err;
      }
    })();

    return initPromise;
  }

  function getStorageStatus() {
    const lastInitErr = storageStatus.lastInitError
      ? storageStatus.lastInitError.message || String(storageStatus.lastInitError)
      : null;
    const lastWriteErr = storageStatus.lastWriteError
      ? storageStatus.lastWriteError.message || String(storageStatus.lastWriteError)
      : null;
    return {
      initialized: storageStatus.initialized,
      initializing: storageStatus.initializing,
      ready: storageStatus.initialized,
      persistent: storageStatus.persistent,
      backendType: storageStatus.backendType,
      backend: storageStatus.backendType,
      degraded: storageStatus.degraded,
      lastInitError: lastInitErr,
      initError: lastInitErr,
      lastWriteError: lastWriteErr
    };
  }

  async function fetchServerHealthInternal(fetchImpl, token) {
    const fetchFn = fetchImpl || getProxyFetch();
    const tok = token !== undefined ? token : getProxyToken();
    if (!tok || typeof fetchFn !== "function") {
      serverHealthCache = defaultServerHealth();
      return clone(serverHealthCache);
    }
    try {
      const res = await fetchFn("/api/health", {
        method: "GET",
        headers: { "X-LH-Token": tok }
      });
      if (!res.ok) {
        serverHealthCache = defaultServerHealth();
        return clone(serverHealthCache);
      }
      const data = await res.json();
      serverHealthCache = normalizeServerHealth(data);
      return clone(serverHealthCache);
    } catch (_) {
      serverHealthCache = defaultServerHealth();
      return clone(serverHealthCache);
    }
  }

  function getServerHealth() {
    return clone(serverHealthCache);
  }

  async function refreshServerHealth() {
    if (!isProxyMode() && !getProxyToken()) {
      serverHealthCache = defaultServerHealth();
      return clone(serverHealthCache);
    }
    return fetchServerHealthInternal(getProxyFetch(), getProxyToken());
  }

  async function fetchNetworkInfo(opts) {
    const o = opts || {};
    const tok = o.token !== undefined ? o.token : getProxyToken();
    const fetchFn = o.fetchImpl || getProxyFetch();
    if (!tok || typeof fetchFn !== "function") return null;
    try {
      const res = await fetchFn("/api/network-info", {
        method: "GET",
        headers: { "X-LH-Token": tok }
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || typeof data !== "object") return null;
      return {
        ok: data.ok !== false,
        mode: typeof data.mode === "string" ? data.mode : "local",
        bindHost: typeof data.bindHost === "string" ? data.bindHost : "",
        port: typeof data.port === "number" ? data.port : null,
        localUrl: typeof data.localUrl === "string" ? data.localUrl : "",
        lanUrls: Array.isArray(data.lanUrls) ? data.lanUrls.filter((u) => typeof u === "string") : [],
        primaryLanUrl: typeof data.primaryLanUrl === "string" ? data.primaryLanUrl : null,
        hostname: typeof data.hostname === "string" ? data.hostname : "",
        mdnsUrl: typeof data.mdnsUrl === "string" ? data.mdnsUrl : null
      };
    } catch (_) {
      return null;
    }
  }

  async function setSandboxEnabled(enabled) {
    if (!isProxyMode()) {
      throw new Error("仅本地/局域网代理模式支持切换复算沙盒（请通过 start_harness.bat 启动代理服务）");
    }
    try {
      const data = await proxyRequest("PUT", "/api/sandbox", { enabled: Boolean(enabled) });
      const sb = data && data.sandbox && typeof data.sandbox === "object" ? data.sandbox : {};
      const tc =
        sb.toolchains && typeof sb.toolchains === "object"
          ? sb.toolchains
          : serverHealthCache.sandbox.toolchains;
      const nextHealth = {
        connected: true,
        version:
          typeof (data && data.version) === "number"
            ? data.version
            : serverHealthCache.version !== null
            ? serverHealthCache.version
            : 3,
        sandbox: {
          enabled: sb.enabled !== undefined ? Boolean(sb.enabled) : Boolean(enabled),
          toolchains: {
            c: Boolean(tc.c),
            cpp: Boolean(tc.cpp),
            python: Boolean(tc.python),
            sympy: Boolean(tc.sympy)
          }
        }
      };
      if (serverHealthCache.network) {
        nextHealth.network = clone(serverHealthCache.network);
      }
      serverHealthCache = nextHealth;
      storageStatus.lastWriteError = null;
      emit({ topic: "settings" });
      postSync("sandbox", undefined);
      return clone(serverHealthCache);
    } catch (err) {
      storageStatus.lastWriteError = err;
      emit({ topic: "error", error: err });
      throw err;
    }
  }

  // --- Settings & Profiles ---

  function getSettings() {
    ensureReady();
    return clone(settingsCache);
  }

  function updateSettings(patch) {
    ensureReady();
    const safePatch = clone(patch) || {};
    const next = Object.assign({}, clone(settingsCache), safePatch, { version: 1 });
    if (next.modelSlots) next.modelSlots = normalizeModelSlots(next.modelSlots);
    if (!Array.isArray(next.profiles) || next.profiles.length === 0) {
      next.profiles = [defaultProfile()];
    }
    if (!next.profiles.some((p) => p.id === next.activeProfileId)) {
      next.activeProfileId = next.profiles[0].id;
    }
    settingsCache = next;
    emit({ topic: "settings" });
    return persistWrite("settings", "settings", clone(settingsCache), "settings", undefined, false);
  }

  function getActiveProfile() {
    ensureReady();
    const p =
      settingsCache.profiles.find((item) => item.id === settingsCache.activeProfileId) ||
      settingsCache.profiles[0];
    return p ? clone(p) : null;
  }

  function getProfileForRole(role) {
    const active = getActiveProfile();
    if (!SLOT_ROLES.includes(role)) return active;
    const activeSlot = normalizeModelSlot(active?.modelSlots?.[role]);
    const globalSlot = normalizeModelSlot(settingsCache.modelSlots?.[role]);
    if (!activeSlot && !globalSlot) return active;

    // An explicit route keeps the model and its URL-bound key together.
    const hasActiveRoute = Boolean(typeof activeSlot === "string" || activeSlot?.profileId || activeSlot?.model);
    const route = hasActiveRoute ? activeSlot : globalSlot;
    const id = typeof route === "string" ? route : route?.profileId;
    const selected = (id ? findProfile(id) : active) || active;
    if (!selected) return null;
    const profile = clone(selected);
    if ((!id || selected.id === id) && route?.model) profile.model = route.model;
    const effort = activeSlot?.thinkingEffort || (!hasActiveRoute ? globalSlot?.thinkingEffort : "");
    profile.thinkingEffort = effort === "default" ? "" : effort || normalizeThinkingEffort(profile.thinkingEffort);
    return profile;
  }

  function saveProfile(profile) {
    ensureReady();
    const incoming = clone(profile) || {};
    const id = incoming.id || genId();
    const idx = settingsCache.profiles.findIndex((p) => p.id === id);
    const base = idx >= 0 ? settingsCache.profiles[idx] : defaultProfile({ id });
    const merged = Object.assign({}, base, incoming, { id });
    if (!merged.extraHeaders || typeof merged.extraHeaders !== "object") {
      merged.extraHeaders = {};
    }
    merged.thinkingEffort = normalizeThinkingEffort(merged.thinkingEffort);
    merged.modelSlots = normalizeModelSlots(merged.modelSlots);
    const nextProfiles = settingsCache.profiles.slice();
    if (idx >= 0) {
      nextProfiles[idx] = merged;
    } else {
      nextProfiles.push(merged);
    }
    settingsCache = Object.assign({}, settingsCache, {
      profiles: nextProfiles,
      activeProfileId: id
    });
    emit({ topic: "settings" });
    return persistWrite("settings", "settings", clone(settingsCache), "settings", undefined, false);
  }

  function deleteProfile(id) {
    ensureReady();
    if (settingsCache.profiles.length <= 1) {
      return Promise.reject(new Error("至少保留一个配置（Cannot delete last profile）"));
    }
    const nextProfiles = settingsCache.profiles.filter((p) => p.id !== id);
    if (nextProfiles.length === settingsCache.profiles.length) {
      return Promise.resolve();
    }
    const nextActive =
      settingsCache.activeProfileId === id ? nextProfiles[0].id : settingsCache.activeProfileId;
    settingsCache = Object.assign({}, settingsCache, {
      profiles: nextProfiles,
      activeProfileId: nextActive
    });
    emit({ topic: "settings" });
    return Promise.all([
      forgetKey(id),
      persistWrite("settings", "settings", clone(settingsCache), "settings", undefined, false)
    ]).then(() => undefined);
  }

  // --- Keys & URL binding ---

  function readSessionAuth(profileId) {
    const storageKey = SESSION_KEY_PREFIX + profileId;
    try {
      if (typeof sessionStorage !== "undefined" && sessionStorage) {
        const raw = sessionStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") return clone(parsed);
        }
      }
    } catch (_) {
      /* fallback to memory map */
    }
    return memorySessionAuth.get(profileId) || null;
  }

  function writeSessionAuth(profileId, record) {
    const storageKey = SESSION_KEY_PREFIX + profileId;
    const serialized = JSON.stringify(record);
    try {
      if (typeof sessionStorage !== "undefined" && sessionStorage) {
        sessionStorage.setItem(storageKey, serialized);
        memorySessionAuth.delete(profileId);
        return;
      }
    } catch (_) {
      /* fallback to memory map */
    }
    memorySessionAuth.set(profileId, clone(record));
  }

  function removeSessionAuth(profileId) {
    const storageKey = SESSION_KEY_PREFIX + profileId;
    try {
      if (typeof sessionStorage !== "undefined" && sessionStorage) {
        sessionStorage.removeItem(storageKey);
      }
    } catch (_) {
      /* ignore */
    }
    memorySessionAuth.delete(profileId);
  }

  function readAuthRecord(profileId) {
    return readSessionAuth(profileId) || authCache.get(profileId) || null;
  }

  function findProfile(profileId) {
    ensureReady();
    return settingsCache.profiles.find((p) => p.id === profileId) || null;
  }

  function hasProxyKey(profileId) {
    if (!profileId) return false;
    const rec = proxyAuthMeta.get(String(profileId));
    return Boolean(rec && rec.hasKey);
  }

  function setKey(profileId, key, opts) {
    const pid = String(profileId);
    const keyStr = typeof key === "string" ? key : "";
    if (!keyStr) {
      return forgetKey(pid);
    }
    const profile = findProfile(pid);
    const boundUrl = normalizeUrl(profile ? profile.baseUrl : "");

    if (isProxyMode()) {
      removeSessionAuth(pid);
      authCache.delete(pid);
      const prevMeta = proxyAuthMeta.has(pid) ? clone(proxyAuthMeta.get(pid)) : null;
      proxyAuthMeta.set(pid, { hasKey: true, boundUrl });
      return proxyRequest("PUT", "/api/auth/" + encodeURIComponent(pid), {
        key: keyStr,
        boundUrl
      }).then(
        () => {
          storageStatus.lastWriteError = null;
          postSync("auth", pid);
        },
        (err) => {
          storageStatus.lastWriteError = err;
          if (prevMeta) proxyAuthMeta.set(pid, prevMeta);
          else proxyAuthMeta.delete(pid);
          emit({ topic: "error", error: err });
          throw err;
        }
      );
    }

    const remember = Boolean(opts && opts.remember);
    const record = { key: keyStr, boundUrl, remember };

    if (remember) {
      removeSessionAuth(pid);
      authCache.set(pid, clone(record));
      return persistWrite("auth", pid, clone(record), null, pid, false);
    }

    writeSessionAuth(pid, record);
    if (authCache.has(pid)) {
      authCache.delete(pid);
      return persistWrite("auth", pid, null, null, pid, true);
    }
    return Promise.resolve();
  }

  function setKeyRemembered(profileId, remember) {
    if (isProxyMode()) return Promise.resolve();
    const rec = readAuthRecord(profileId);
    if (!rec || !rec.key) return Promise.resolve();
    const nextRemember = Boolean(remember);
    const updated = {
      key: rec.key,
      boundUrl: rec.boundUrl || "",
      remember: nextRemember
    };

    if (nextRemember) {
      removeSessionAuth(profileId);
      authCache.set(profileId, clone(updated));
      return persistWrite("auth", profileId, clone(updated), null, profileId, false);
    }

    writeSessionAuth(profileId, updated);
    if (authCache.has(profileId)) {
      authCache.delete(profileId);
      return persistWrite("auth", profileId, null, null, profileId, true);
    }
    return Promise.resolve();
  }

  function keyStatus(profileId) {
    const profile = findProfile(profileId);
    if (!profile) return "missing";
    if (profile.keyless) return "keyless";
    if (isProxyMode()) {
      const rec = proxyAuthMeta.get(String(profileId));
      if (!rec || !rec.hasKey) return "missing";
      if (normalizeUrl(profile.baseUrl) !== rec.boundUrl) return "url_changed";
      return "ok";
    }
    const rec = readAuthRecord(profileId);
    if (!rec || !rec.key) return "missing";
    if (normalizeUrl(profile.baseUrl) !== rec.boundUrl) return "url_changed";
    return "ok";
  }

  function getKey(profileId) {
    if (isProxyMode()) return "";
    if (keyStatus(profileId) !== "ok") return "";
    const rec = readAuthRecord(profileId);
    return rec ? rec.key : "";
  }

  function confirmKeyRebind(profileId) {
    const pid = String(profileId);
    if (isProxyMode()) {
      const rec = proxyAuthMeta.get(pid);
      if (!rec || !rec.hasKey) return Promise.resolve();
      const profile = findProfile(pid);
      const rebindUrl = normalizeUrl(profile ? profile.baseUrl : "");
      const prevMeta = clone(rec);
      proxyAuthMeta.set(pid, { hasKey: true, boundUrl: rebindUrl });
      return proxyRequest("PUT", "/api/auth/" + encodeURIComponent(pid), {
        rebindUrl
      }).then(
        () => {
          storageStatus.lastWriteError = null;
          postSync("auth", pid);
        },
        (err) => {
          storageStatus.lastWriteError = err;
          proxyAuthMeta.set(pid, prevMeta);
          emit({ topic: "error", error: err });
          throw err;
        }
      );
    }

    const rec = readAuthRecord(pid);
    if (!rec || !rec.key) return Promise.resolve();
    const profile = findProfile(pid);
    const updated = {
      key: rec.key,
      boundUrl: normalizeUrl(profile ? profile.baseUrl : ""),
      remember: Boolean(rec.remember)
    };
    if (updated.remember) {
      authCache.set(pid, clone(updated));
      return persistWrite("auth", pid, clone(updated), null, pid, false);
    }
    writeSessionAuth(pid, updated);
    return Promise.resolve();
  }

  function forgetKey(profileId) {
    const pid = String(profileId);
    removeSessionAuth(pid);
    if (isProxyMode()) {
      authCache.delete(pid);
      const prevMeta = proxyAuthMeta.has(pid) ? clone(proxyAuthMeta.get(pid)) : null;
      proxyAuthMeta.delete(pid);
      return proxyRequest("DELETE", "/api/auth/" + encodeURIComponent(pid)).then(
        () => {
          storageStatus.lastWriteError = null;
          postSync("auth", pid);
        },
        (err) => {
          storageStatus.lastWriteError = err;
          if (prevMeta) proxyAuthMeta.set(pid, prevMeta);
          emit({ topic: "error", error: err });
          throw err;
        }
      );
    }
    if (authCache.has(pid)) {
      authCache.delete(pid);
      return persistWrite("auth", pid, null, null, pid, true);
    }
    return Promise.resolve();
  }

  function isKeyRemembered(profileId) {
    if (!profileId) return false;
    if (isProxyMode()) return hasProxyKey(profileId);
    const rec = authCache.get(profileId);
    return Boolean(rec && rec.key);
  }

  function isReady(role) {
    const p = role ? getProfileForRole(role) : getActiveProfile();
    if (!p) return { ok: false, reasonCode: "profile", reason: "未找到可用配置" };
    if (!p.baseUrl || !String(p.baseUrl).trim()) {
      return { ok: false, reasonCode: "baseUrl", reason: "请先填写接口地址（Base URL）" };
    }
    if (!p.model || !String(p.model).trim()) {
      return { ok: false, reasonCode: "model", reason: "请先填写模型名称（Model）" };
    }
    const ks = keyStatus(p.id);
    if (ks === "keyless" || ks === "ok") return { ok: true, reason: "" };
    if (ks === "url_changed") {
      return { ok: false, reasonCode: "origin", reason: "接口地址已更改，请重新确认或填写 API Key" };
    }
    return { ok: false, reasonCode: "key", reason: "请先填写 API Key" };
  }

  // --- Chats ---

  function truncateChatForPersist(chat) {
    const copy = clone(chat);
    if (Array.isArray(copy.messages)) {
      let latestRollbackIdx = -1;
      for (let i = copy.messages.length - 1; i >= 0; i--) {
        const m = copy.messages[i];
        if (!m || typeof m !== "object") continue;
        if (latestRollbackIdx === -1 && m._rollback !== undefined) latestRollbackIdx = i;
        if (i !== latestRollbackIdx && "_rollback" in m) delete m._rollback;
        if (typeof m.reasoning === "string" && m.reasoning.length > MAX_PERSIST_REASONING) {
          m.reasoning = m.reasoning.slice(0, MAX_PERSIST_REASONING);
        }
      }
    }
    return copy;
  }

  function listChats(filter) {
    const f = filter || {};
    const out = [];
    for (const chat of chatsCache.values()) {
      if (f.courseId && chat.courseId !== f.courseId) continue;
      if (f.kind && chat.kind !== f.kind) continue;
      out.push(chat);
    }
    out.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return out;
  }

  function getChat(id) {
    return chatsCache.get(id) || null;
  }

  function createChat(opts) {
    const o = opts || {};
    const now = Date.now();
    const kind = o.kind === "practice" ? "practice" : "teach";
    const chat = {
      id: genId(),
      version: 1,
      revision: 1,
      courseId: o.courseId || "",
      chapterKey: o.chapterKey ?? null,
      kind,
      phase: kind === "practice" ? "practice" : "probe",
      goal: o.goal || "",
      anchor: o.anchor ? clone(o.anchor) : null,
      bracket: null,
      plan: null,
      messages: [],
      pending: null,
      outcomes: [],
      sideThreads: {},
      summary: null,
      summaryThroughId: null,
      toolModeOverride: null,
      status: "idle",
      lastError: null,
      usage: { prompt: 0, completion: 0, calls: 0 },
      createdAt: now,
      updatedAt: now
    };
    chatsCache.set(chat.id, chat);
    emit({ topic: "chats", id: chat.id });
    return enqueueEntityWrite("chats:" + chat.id, async () => {
      try {
        const payload = truncateChatForPersist(chat);
        await persistPutWithCas("chats", chat.id, payload, {
          expectedRevision: 0,
          checkTombstone: true
        });
        lastPersistedChats.set(chat.id, clone(payload));
        storageStatus.lastWriteError = null;
        postSync("chats", chat.id);
        return chat;
      } catch (err) {
        storageStatus.lastWriteError = err;
        chatsCache.delete(chat.id);
        lastPersistedChats.delete(chat.id);
        emit({ topic: "chats", id: chat.id });
        emit({ topic: "error", error: err });
        throw err;
      }
    });
  }

  function saveChat(chat) {
    if (!chat || typeof chat !== "object" || typeof chat.id !== "string" || !chat.id) {
      return Promise.reject(makeValidationError("saveChat 需要有效的 chat 对象及 id"));
    }
    const tombKey = "chats:" + chat.id;
    if (tombstonesCache.has(tombKey)) {
      const err = makeTombstoneError("chats", chat.id);
      storageStatus.lastWriteError = err;
      emit({ topic: "error", error: err });
      return Promise.reject(err);
    }

    const cached = chatsCache.get(chat.id);
    const expectedRev = typeof chat.revision === "number" ? chat.revision : 0;
    if (cached && cached !== chat) {
      const cachedRev = typeof cached.revision === "number" ? cached.revision : 0;
      if (expectedRev !== cachedRev) {
        const err = makeConflictError("chats", chat.id, expectedRev, cachedRev);
        storageStatus.lastWriteError = err;
        emit({ topic: "error", error: err });
        return Promise.reject(err);
      }
    }

    const prevCached = cached && cached !== chat ? clone(cached) : null;
    const prevRev = chat.revision;
    const prevUpdatedAt = chat.updatedAt;
    const nextRev = expectedRev + 1;
    chat.updatedAt = Date.now();
    chat.revision = nextRev;
    chatsCache.set(chat.id, chat);
    emit({ topic: "chats", id: chat.id });

    const payload = truncateChatForPersist(chat);
    return enqueueEntityWrite(tombKey, async () => {
      if (tombstonesCache.has(tombKey)) {
        chat.revision = prevRev;
        chat.updatedAt = prevUpdatedAt;
        chatsCache.delete(chat.id);
        lastPersistedChats.delete(chat.id);
        const err = makeTombstoneError("chats", chat.id);
        storageStatus.lastWriteError = err;
        emit({ topic: "chats", id: chat.id });
        emit({ topic: "error", error: err });
        throw err;
      }
      try {
        await persistPutWithCas("chats", chat.id, payload, {
          expectedRevision: expectedRev,
          checkTombstone: true
        });
        lastPersistedChats.set(chat.id, clone(payload));
        storageStatus.lastWriteError = null;
        postSync("chats", chat.id);
      } catch (err) {
        storageStatus.lastWriteError = err;
        chat.revision = prevRev;
        chat.updatedAt = prevUpdatedAt;
        if (err && err.code === "TOMBSTONE") {
          tombstonesCache.set(tombKey, { col: "chats", id: chat.id, deletedAt: Date.now() });
          chatsCache.delete(chat.id);
          lastPersistedChats.delete(chat.id);
        } else {
          try {
            await reloadEntity("chats", chat.id);
          } catch (_) {
            if (lastPersistedChats.has(chat.id)) {
              chatsCache.set(chat.id, clone(lastPersistedChats.get(chat.id)));
            } else if (prevCached) {
              chatsCache.set(chat.id, prevCached);
            } else {
              chatsCache.delete(chat.id);
            }
          }
        }
        emit({ topic: "chats", id: chat.id });
        emit({ topic: "error", error: err });
        throw err;
      }
    });
  }

  function deleteChat(id) {
    const strId = String(id);
    const tombKey = "chats:" + strId;
    const tombRecord = { col: "chats", id: strId, deletedAt: Date.now() };
    const prevChat = chatsCache.get(strId) || null;
    const prevTomb = tombstonesCache.get(tombKey) || null;
    chatsCache.delete(strId);
    tombstonesCache.set(tombKey, tombRecord);
    emit({ topic: "chats", id: strId });
    return enqueueEntityWrite(tombKey, async () => {
      try {
        await persistDeleteWithTombstone("chats", strId, tombRecord);
        lastPersistedChats.delete(strId);
        storageStatus.lastWriteError = null;
        postSync("chats", strId);
      } catch (err) {
        storageStatus.lastWriteError = err;
        if (prevTomb) tombstonesCache.set(tombKey, prevTomb);
        else tombstonesCache.delete(tombKey);
        try {
          await reloadEntity("chats", strId);
        } catch (_) {
          if (prevChat) chatsCache.set(strId, prevChat);
        }
        emit({ topic: "chats", id: strId });
        emit({ topic: "error", error: err });
        throw err;
      }
    });
  }

  // --- Card Threads ---

  function getCardThread(key) {
    return cardThreadsCache.get(key) || null;
  }

  function saveCardThread(thread) {
    if (!thread || typeof thread !== "object" || typeof thread.key !== "string" || !thread.key) {
      return Promise.reject(makeValidationError("saveCardThread 需要有效的 thread 对象及 key"));
    }
    thread.updatedAt = Date.now();
    cardThreadsCache.set(thread.key, thread);
    emit({ topic: "cardThreads", id: thread.key });
    return persistWrite("cardThreads", thread.key, clone(thread), "cardThreads", thread.key, false);
  }

  function listCardThreads(courseId) {
    const out = [];
    for (const t of cardThreadsCache.values()) {
      if (courseId && t.courseId !== courseId) continue;
      out.push(t);
    }
    out.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return out;
  }

  // --- Evidence & deriveState ---

  function addEvidence(ev) {
    const e = clone(ev) || {};
    const rec = {
      id: e.id || genId(),
      courseId: e.courseId || "",
      chapterKey: e.chapterKey ?? null,
      nodeRef: e.nodeRef || "",
      title: typeof e.title === "string" ? e.title : (e.title ?? null),
      concept: typeof e.concept === "string" ? e.concept : (e.concept ?? null),
      rawRef: typeof e.rawRef === "string" ? e.rawRef : (e.rawRef ?? null),
      chatId: e.chatId ?? null,
      kind: e.kind || "check",
      outcome: e.outcome || "unknown",
      confidence: e.confidence ?? null,
      at: e.at || Date.now()
    };
    const prev = evidenceCache.has(rec.id) ? clone(evidenceCache.get(rec.id)) : null;
    evidenceCache.set(rec.id, rec);
    emit({ topic: "evidence", id: rec.id });
    return enqueueEntityWrite("overlays:" + rec.courseId, async () => {
      try {
        await persistWrite("evidence", rec.id, clone(rec), "evidence", rec.id, false);
      } catch (err) {
        if (evidenceCache.get(rec.id) === rec) {
          if (prev) evidenceCache.set(rec.id, prev);
          else evidenceCache.delete(rec.id);
        }
        emit({ topic: "evidence", id: rec.id });
        throw err;
      }
      evidenceCache.set(rec.id, rec);
      if (LH.learnerModel && rec.courseId && rec.nodeRef) {
        await writeEvidenceV2({ ...e, ...rec, nodeId: rec.nodeRef });
      }
      return rec;
    });
  }

  function deleteEvidence(id) {
    if (!id) return Promise.resolve();
    const strId = String(id);
    const tombKey = "evidence_v2:" + strId;
    const record = evidenceCache.get(strId) || evidenceV2Cache.get(strId) || pendingEvidenceV2.get(strId) || tombstonesCache.get(tombKey);
    if (!record) return Promise.resolve();
    const courseId = record.courseId;
    return enqueueEntityWrite("overlays:" + courseId, async () => {
      if (evidenceCache.has(strId)) {
        await persistWrite("evidence", strId, null, "evidence", strId, true);
        evidenceCache.delete(strId);
        emit({ topic: "evidence", id: strId });
      }
      const mirrored = evidenceV2Cache.get(strId);
      if (mirrored) {
        const tomb = { col: "evidence_v2", id: strId, courseId, deletedAt: Date.now() };
        await persistDeleteWithTombstone("evidence_v2", strId, tomb, { expectedRevision: mirrored.revision });
        evidenceV2Cache.delete(strId);
        tombstonesCache.set(tombKey, tomb);
        postSync("evidence_v2", strId);
      }
      if (courseId && (mirrored || tombstonesCache.has(tombKey))) await projectEvidence(courseId);
    });
  }

  function listEvidence(filter) {
    const f = filter || {};
    const out = [];
    for (const rec of evidenceCache.values()) {
      if (f.courseId && rec.courseId !== f.courseId) continue;
      if (f.nodeRef && rec.nodeRef !== f.nodeRef) continue;
      out.push(rec);
    }
    out.sort((a, b) => (a.at || 0) - (b.at || 0));
    return out;
  }

  function getOverlay(courseId) {
    const rec = overlaysCache.get(courseId);
    if (!rec) return null;
    const { evidenceBase, passiveExposures, ...overlay } = rec;
    return clone(overlay);
  }

  async function putV3(col, id, value, expectedRevision) {
    const cache = cacheForCollection(col);
    const record = { ...value, revision: expectedRevision + 1 };
    try {
      await persistPutWithCas(col, id, record, { expectedRevision, checkTombstone: true });
    } catch (err) {
      if (err.code === "CONFLICT" || err.code === "TOMBSTONE") await reloadEntity(col, id);
      if (err.code === "TOMBSTONE") tombstonesCache.set(col + ":" + id, { col, id });
      throw err;
    }
    cache.set(id, record);
    postSync(col, id);
    emit({ topic: col, id });
    return clone(record);
  }

  function saveOverlay(courseId, overlay) {
    const cid = normalizeRequiredString(courseId, "courseId");
    if (!isPlainObject(overlay) || (overlay.courseId && overlay.courseId !== cid)) {
      return Promise.reject(makeValidationError("Invalid course overlay"));
    }
    const value = { ...clone(overlay), courseId: cid };
    return enqueueEntityWrite("overlays:" + cid, () => {
      const current = overlaysCache.get(cid);
      const expected = value.revision ?? current?.revision ?? 0;
      if (current?.evidenceBase) {
        value.evidenceBase = current.evidenceBase;
        value.passiveExposures = [...(current.passiveExposures || [])];
        for (const [nodeId, node] of Object.entries(value.nodes || {})) {
          const amount = node.passiveCredit - (current.nodes?.[nodeId]?.passiveCredit || 0);
          if (amount > 0) value.passiveExposures.push({ nodeId, amount, at: Date.now() });
        }
      }
      return putV3("overlays", cid, value, expected);
    });
  }

  function courseGraph(courseId) {
    return window.CourseHub?.get?.(courseId)?.data?.graph || window.CourseHub?.data?.(courseId)?.graph || null;
  }

  function courseEvidenceV2(courseId) {
    return Array.from(evidenceV2Cache.values()).filter(e => e.courseId === courseId)
      .sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
  }

  async function backfillEvidence(courseId) {
    let changed = false;
    const legacyRows = await backend.getAll("evidence");
    for (const { value: e } of legacyRows) {
      if (e.courseId !== courseId || !e.nodeRef || evidenceV2Cache.has(e.id) || tombstonesCache.has("evidence_v2:" + e.id)) continue;
      try {
        await putV3("evidence_v2", e.id, { ...clone(e), nodeId: e.nodeRef }, 0);
        changed = true;
      } catch (err) {
        if (err.code !== "CONFLICT" && err.code !== "TOMBSTONE") throw err;
      }
    }
    return changed;
  }

  // Replay the ledger in timestamp order so a corrected grade or withdrawal replaces its old effect.
  async function projectEvidence(courseId) {
    const model = LH.learnerModel;
    const graph = courseGraph(courseId);
    if (!model?.applyEvidenceToOverlay || !graph) return;
    const compiled = model.buildSurmiseGraph?.(graph) || graph;
    for (let attempt = 0; ; attempt++) {
      const current = overlaysCache.get(courseId);
      let base = current?.evidenceBase ?? getOverlay(courseId) ?? model.createEmptyOverlay(courseId);
      let exposures = current?.passiveExposures || [];
      // A revision pins both the ledger replay and any passive exposures from another tab.
      const rows = (await backend.getAll("evidence_v2")).map(r => r.value)
        .filter(e => e.courseId === courseId).sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
      // Old saves could bake replayed grades into the baseline. Rebuild only when
      // the ledger accounts for every grade. An imported baseline may stand alone.
      const appliedIds = Object.keys(base.applied || {});
      if (appliedIds.length) {
        const recordedIds = new Set(rows.map(e => e.id));
        if (appliedIds.every(id => recordedIds.has(id) || tombstonesCache.has("evidence_v2:" + id))) {
          exposures = Object.entries(base.nodes || {}).filter(([, node]) => node.passiveCredit > 0)
            .map(([nodeId, node]) => ({ nodeId, amount: node.passiveCredit, at: node.lastReviewTs ?? 0 })).concat(exposures);
          base = model.createEmptyOverlay(courseId);
        }
      }
      let overlay = clone(base);
      let exposureIndex = 0;
      const orderedExposures = [...exposures].sort((a, b) => a.at - b.at);
      const applyExposuresThrough = at => {
        while (exposureIndex < orderedExposures.length && orderedExposures[exposureIndex].at <= at) {
          const exposure = orderedExposures[exposureIndex++];
          model.applyPassiveExposure(overlay, exposure.nodeId, "chapter", exposure.amount);
        }
      };
      for (const e of rows) {
        applyExposuresThrough(e.at - 1);
        const targetGraph = e.source === "mastery:changed" && !compiled.sigma?.[e.nodeId]
          ? { nodes: [{ id: e.nodeId }], edges: [] } : compiled;
        overlay = model.applyEvidenceToOverlay(overlay, targetGraph, clone(e), e.at) || overlay;
      }
      applyExposuresThrough(Infinity);
      try {
        await putV3("overlays", courseId, { ...overlay, courseId, evidenceBase: base, passiveExposures: exposures }, current?.revision ?? 0);
        return;
      } catch (err) {
        if (err.code !== "CONFLICT" || attempt >= 2) throw err;
      }
    }
  }

  async function addEvidenceV2(record) {
    const e = clone(record);
    const cid = normalizeRequiredString(e?.courseId, "courseId");
    const nodeId = normalizeRequiredString(e.nodeId || e.nodeRef, "nodeId");
    const id = e.id == null ? genId() : normalizeRequiredString(e.id, "id");
    const pending = pendingEvidenceV2.get(id);
    if (pending && pending.courseId !== cid) throw makeValidationError("Evidence course mismatch");
    const value = { ...e, id, courseId: cid, nodeId };
    pendingEvidenceV2.set(id, value);
    try {
      return await enqueueEntityWrite("overlays:" + cid, () => writeEvidenceV2(value));
    } finally {
      if (pendingEvidenceV2.get(id) === value) pendingEvidenceV2.delete(id);
    }
  }

  async function writeEvidenceV2(e) {
    const { id, courseId } = e;
    const cur = evidenceV2Cache.get(id);
    if (cur && cur.courseId !== courseId) throw makeValidationError("Evidence course mismatch");
    const saved = await putV3("evidence_v2", id, { ...e, at: e.at ?? Date.now() }, e.revision ?? cur?.revision ?? 0);
    await backfillEvidence(courseId);
    await projectEvidence(courseId);
    return saved;
  }

  async function listEvidenceV2(courseId, nodeId) {
    const cid = normalizeRequiredString(courseId, "courseId");
    return enqueueEntityWrite("overlays:" + cid, async () => {
      const changed = await backfillEvidence(cid);
      const rows = courseEvidenceV2(cid);
      if (rows.length && (changed || !overlaysCache.has(cid))) await projectEvidence(cid);
      return rows.filter(e => !nodeId || e.nodeId === nodeId).map(e => clone(e));
    });
  }

  function deriveState(courseId, nodeRef) {
    const overlay = overlaysCache.get(courseId);
    const graph = overlay && courseGraph(courseId);
    if (overlay && LH.learnerModel?.deriveViewState && graph?.nodes?.some(n => n.id === nodeRef)) {
      const view = LH.learnerModel.deriveViewState(overlay, courseId, nodeRef, graph, Date.now());
      const status = view?.status || view?.state || view;
      if (status === "unprobed") return "unseen";
      if (["held", "edge", "repair", "unseen"].includes(status)) return status;
    }
    const list = listEvidence({ courseId, nodeRef }).filter((e) => e.outcome !== "unknown");
    if (list.length === 0) return "unprobed";
    const last = list[list.length - 1];
    if (last.outcome === "fail") return "repair";
    if (last.outcome === "pass" && Number(last.confidence) >= 70) return "held";
    return "edge";
  }

  // --- Propositions & Candidates (Phase 2) ---

  function normalizeRequiredString(val, fieldName) {
    if (typeof val !== "string" || !val.trim()) {
      throw makeValidationError(`${fieldName} 必须为非空字符串`);
    }
    return val.trim();
  }

  function normalizeOptionalString(val, fieldName) {
    if (val === undefined || val === null) return "";
    if (typeof val !== "string") {
      throw makeValidationError(`${fieldName} 必须为字符串`);
    }
    return val;
  }

  function normalizeStringArray(val, fieldName) {
    if (val === undefined || val === null) return [];
    if (!Array.isArray(val)) {
      throw makeValidationError(`${fieldName} 必须为字符串数组`);
    }
    const seen = new Set();
    const out = [];
    for (let i = 0; i < val.length; i++) {
      const item = val[i];
      if (typeof item !== "string" || !item.trim()) {
        throw makeValidationError(`${fieldName}[${i}] 必须为非空字符串`);
      }
      const trimmed = item.trim();
      if (!seen.has(trimmed)) {
        seen.add(trimmed);
        out.push(trimmed);
      }
    }
    return out;
  }

  function wouldCreateCycle(courseId, nodeId, newPremises, propMap) {
    const visited = new Set();
    const stack = newPremises.slice();
    while (stack.length > 0) {
      const curId = stack.pop();
      if (curId === nodeId) return true;
      if (visited.has(curId)) continue;
      visited.add(curId);
      const cur = propMap.get(curId);
      if (cur && cur.courseId === courseId && Array.isArray(cur.premises)) {
        for (let i = 0; i < cur.premises.length; i++) {
          stack.push(cur.premises[i]);
        }
      }
    }
    return false;
  }

  function canonicalFields(record) {
    if (!record?.canonicalNodeId || !["sameAs", "refines", "extends"].includes(record.canonicalRelation)) return {};
    return { canonicalNodeId: normalizeRequiredString(record.canonicalNodeId, "canonicalNodeId"), canonicalRelation: record.canonicalRelation };
  }

  function validatePropositionInput(raw, propMap, chatMap) {
    if (!isPlainObject(raw)) {
      throw makeValidationError("Proposition 记录必须为纯对象");
    }
    const id =
      raw.id === undefined || raw.id === null ? genId() : normalizeRequiredString(raw.id, "id");
    const courseId = normalizeRequiredString(raw.courseId, "courseId");
    const title = normalizeRequiredString(raw.title, "title");
    const statement = normalizeRequiredString(raw.statement, "statement");
    const reasoning = normalizeOptionalString(raw.reasoning, "reasoning");
    const premises = normalizeStringArray(raw.premises, "premises");
    const sourceChatIds = normalizeStringArray(raw.sourceChatIds, "sourceChatIds");

    for (let i = 0; i < premises.length; i++) {
      const pid = premises[i];
      if (pid === id) {
        throw makeValidationError(`Proposition premises 不能自引用（${id}）`);
      }
      const dep = propMap.get(pid);
      if (!dep) {
        throw makeValidationError(`未知的前置命题 ID：${pid}`);
      }
      if (dep.courseId !== courseId) {
        throw makeValidationError(`禁止跨课程引用前置命题：${pid}（${dep.courseId} !== ${courseId}）`);
      }
    }
    if (wouldCreateCycle(courseId, id, premises, propMap)) {
      throw makeValidationError(`Proposition premises 形成循环依赖（${id}）`);
    }

    for (let i = 0; i < sourceChatIds.length; i++) {
      const cid = sourceChatIds[i];
      const chat = chatMap.get(cid);
      if (chat && chat.courseId !== courseId) {
        throw makeValidationError(`禁止跨课程引用来源会话：${cid}`);
      }
    }

    let createdAt = Date.now();
    if (raw.createdAt !== undefined && raw.createdAt !== null) {
      if (typeof raw.createdAt !== "number" || !Number.isFinite(raw.createdAt)) {
        throw makeValidationError("createdAt 必须为有效时间戳");
      }
      createdAt = raw.createdAt;
    }

    return {
      id,
      courseId,
      title,
      statement,
      premises,
      reasoning,
      sourceChatIds,
      createdAt
    };
  }

  function validateCandidateInput(raw, propMap, candMap, chatMap) {
    if (!isPlainObject(raw)) {
      throw makeValidationError("Candidate 记录必须为纯对象");
    }
    const id =
      raw.id === undefined || raw.id === null ? genId() : normalizeRequiredString(raw.id, "id");
    const courseId = normalizeRequiredString(raw.courseId, "courseId");
    const chatId = normalizeRequiredString(raw.chatId, "chatId");
    const chat = chatMap.get(chatId);
    if (chat && chat.courseId !== courseId) {
      throw makeValidationError(`禁止跨课程关联会话：${chatId}（${chat.courseId} !== ${courseId}）`);
    }
    const title = normalizeRequiredString(raw.title, "title");
    const statement = normalizeRequiredString(raw.statement, "statement");
    const reasoning = normalizeOptionalString(raw.reasoning, "reasoning");
    const identityReason = normalizeOptionalString(raw.identityReason, "identityReason");
    const premises = normalizeStringArray(raw.premises, "premises");
    const sourceMessageIds = normalizeStringArray(raw.sourceMessageIds, "sourceMessageIds");

    let status = "pending";
    if (raw.status !== undefined && raw.status !== null) {
      if (typeof raw.status !== "string" || !CANDIDATE_STATUSES.has(raw.status)) {
        throw makeValidationError(`非法 Candidate status：${raw.status}`);
      }
      status = raw.status;
    }

    let matchId = null;
    if (raw.matchId !== undefined && raw.matchId !== null && raw.matchId !== "") {
      matchId = normalizeRequiredString(raw.matchId, "matchId");
      const target = propMap.get(matchId);
      if (!target) {
        throw makeValidationError(`未知的 matchId 命题：${matchId}`);
      }
      if (target.courseId !== courseId) {
        throw makeValidationError(`禁止跨课程 matchId 引用：${matchId}`);
      }
    }

    let confirmedPropositionId = null;
    if (
      raw.confirmedPropositionId !== undefined &&
      raw.confirmedPropositionId !== null &&
      raw.confirmedPropositionId !== ""
    ) {
      confirmedPropositionId = normalizeRequiredString(
        raw.confirmedPropositionId,
        "confirmedPropositionId"
      );
      const confirmedTarget = propMap.get(confirmedPropositionId);
      if (!confirmedTarget) {
        throw makeValidationError(`未知的 confirmedPropositionId 命题：${confirmedPropositionId}`);
      }
      if (confirmedTarget.courseId !== courseId) {
        throw makeValidationError(`禁止跨课程 confirmedPropositionId 引用：${confirmedPropositionId}`);
      }
    }

    for (let i = 0; i < premises.length; i++) {
      const pid = premises[i];
      if (pid === id) {
        throw makeValidationError(`Candidate premises 不能自引用（${id}）`);
      }
      const depProp = propMap.get(pid);
      if (depProp && depProp.courseId !== courseId) {
        throw makeValidationError(`禁止跨课程引用命题 premise：${pid}`);
      }
      const depCand = candMap.get(pid);
      if (depCand && depCand.courseId !== courseId) {
        throw makeValidationError(`禁止跨课程引用候选 premise：${pid}`);
      }
    }

    let createdAt = Date.now();
    if (raw.createdAt !== undefined && raw.createdAt !== null) {
      if (typeof raw.createdAt !== "number" || !Number.isFinite(raw.createdAt)) {
        throw makeValidationError("createdAt 必须为有效时间戳");
      }
      createdAt = raw.createdAt;
    }

    return {
      id,
      courseId,
      chatId,
      title,
      statement,
      premises,
      reasoning,
      sourceMessageIds,
      matchId,
      confirmedPropositionId,
      identityReason,
      status,
      createdAt
    };
  }

  function listPropositions(filter) {
    const f = filter || {};
    const out = [];
    for (const prop of propositionsCache.values()) {
      if (f.courseId && prop.courseId !== f.courseId) continue;
      out.push(clone(prop));
    }
    out.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return out;
  }

  function getProposition(id) {
    if (!id) return null;
    const rec = propositionsCache.get(String(id));
    return rec ? clone(rec) : null;
  }

  function saveProposition(record) {
    let base;
    try {
      base = validatePropositionInput(record, propositionsCache, chatsCache);
    } catch (err) {
      return Promise.reject(err);
    }

    const tombKey = "propositions:" + base.id;
    if (tombstonesCache.has(tombKey)) {
      const err = makeTombstoneError("propositions", base.id);
      storageStatus.lastWriteError = err;
      emit({ topic: "error", error: err });
      return Promise.reject(err);
    }

    const existing = propositionsCache.get(base.id);
    if (existing && existing.courseId !== base.courseId) {
      return Promise.reject(
        makeValidationError(`禁止跨课程覆盖命题 ${base.id}（${existing.courseId} -> ${base.courseId}）`)
      );
    }

    const hasExplicitRev = typeof record.revision === "number";
    const existingRev = existing ? (typeof existing.revision === "number" ? existing.revision : 0) : 0;
    if (hasExplicitRev) {
      if (existing && record.revision !== existingRev) {
        const err = makeConflictError("propositions", base.id, record.revision, existingRev);
        storageStatus.lastWriteError = err;
        emit({ topic: "error", error: err });
        return Promise.reject(err);
      }
      if (!existing && record.revision > 1) {
        const err = makeConflictError("propositions", base.id, record.revision, 0);
        storageStatus.lastWriteError = err;
        emit({ topic: "error", error: err });
        return Promise.reject(err);
      }
    }

    const expectedRev = hasExplicitRev ? record.revision : existingRev;
    const nextRev = expectedRev + 1;
    const prop = {
      ...canonicalFields(record),
      id: base.id,
      courseId: base.courseId,
      title: base.title,
      statement: base.statement,
      premises: base.premises,
      reasoning: base.reasoning,
      sourceChatIds: base.sourceChatIds,
      createdAt: existing ? existing.createdAt : base.createdAt,
      updatedAt: Date.now(),
      revision: nextRev
    };

    const prevProp = existing ? clone(existing) : null;
    propositionsCache.set(prop.id, clone(prop));
    emit({ topic: "propositions", id: prop.id });

    return enqueueEntityWrite(tombKey, async () => {
      if (tombstonesCache.has(tombKey)) {
        propositionsCache.delete(prop.id);
        const err = makeTombstoneError("propositions", prop.id);
        storageStatus.lastWriteError = err;
        emit({ topic: "propositions", id: prop.id });
        emit({ topic: "error", error: err });
        throw err;
      }
      try {
        await persistPutWithCas("propositions", prop.id, prop, {
          expectedRevision: expectedRev,
          checkTombstone: true
        });
        storageStatus.lastWriteError = null;
        postSync("propositions", prop.id);
        return clone(prop);
      } catch (err) {
        storageStatus.lastWriteError = err;
        if (err && err.code === "TOMBSTONE") {
          tombstonesCache.set(tombKey, { col: "propositions", id: prop.id, deletedAt: Date.now() });
          propositionsCache.delete(prop.id);
        } else if (err && err.code === "CONFLICT") {
          try {
            await reloadEntity("propositions", prop.id);
          } catch (_) {
            if (prevProp) propositionsCache.set(prop.id, prevProp);
            else propositionsCache.delete(prop.id);
          }
        } else {
          if (prevProp) propositionsCache.set(prop.id, prevProp);
          else propositionsCache.delete(prop.id);
        }
        emit({ topic: "propositions", id: prop.id });
        emit({ topic: "error", error: err });
        throw err;
      }
    });
  }

  function findPropositionDependents(propId) {
    for (const p of propositionsCache.values()) {
      if (p.id === propId) continue;
      if (Array.isArray(p.premises) && p.premises.includes(propId)) {
        return { kind: "proposition", id: p.id };
      }
    }
    for (const c of candidatesCache.values()) {
      if (c.confirmedPropositionId === propId) {
        return { kind: "candidate", id: c.id };
      }
      if (c.status === "confirmed") {
        if (c.matchId === propId) {
          return { kind: "candidate", id: c.id };
        }
        if (Array.isArray(c.premises) && c.premises.includes(propId)) {
          return { kind: "candidate", id: c.id };
        }
      }
    }
    return null;
  }

  function deleteProposition(id, opts) {
    let strId;
    try {
      strId = normalizeRequiredString(id, "proposition.id");
    } catch (err) {
      return Promise.reject(err);
    }
    const o = isPlainObject(opts) ? opts : {};
    const hasExplicitRev =
      typeof o.expectedRevision === "number" || typeof o.revision === "number";
    const explicitRev =
      typeof o.expectedRevision === "number" ? o.expectedRevision : o.revision;

    const tombKey = "propositions:" + strId;
    const existing = propositionsCache.get(strId);

    if (hasExplicitRev) {
      const existingRev = existing
        ? (typeof existing.revision === "number" ? existing.revision : 0)
        : 0;
      if (existing && explicitRev !== existingRev) {
        const err = makeConflictError("propositions", strId, explicitRev, existingRev);
        storageStatus.lastWriteError = err;
        emit({ topic: "error", error: err });
        return Promise.reject(err);
      }
      if (!existing && explicitRev > 0) {
        const err = makeConflictError("propositions", strId, explicitRev, 0);
        storageStatus.lastWriteError = err;
        emit({ topic: "error", error: err });
        return Promise.reject(err);
      }
    }

    const dep = findPropositionDependents(strId);
    if (dep) {
      const err = makeValidationError(
        dep.kind === "proposition"
          ? `无法删除命题 ${strId}：仍被命题 ${dep.id} 引用为前置条件`
          : `无法删除命题 ${strId}：仍被已确认候选 ${dep.id} 引用`
      );
      storageStatus.lastWriteError = err;
      emit({ topic: "error", error: err });
      return Promise.reject(err);
    }

    if (!existing && tombstonesCache.has(tombKey) && !hasExplicitRev) {
      return Promise.resolve();
    }

    const expectedRev = hasExplicitRev
      ? explicitRev
      : existing
      ? (typeof existing.revision === "number" ? existing.revision : 0)
      : undefined;

    const tombRecord = { col: "propositions", id: strId, deletedAt: Date.now() };
    const prevProp = existing ? clone(existing) : null;
    const prevTomb = tombstonesCache.get(tombKey) || null;
    propositionsCache.delete(strId);
    tombstonesCache.set(tombKey, tombRecord);
    emit({ topic: "propositions", id: strId });

    return enqueueEntityWrite(tombKey, async () => {
      const queuedDep = findPropositionDependents(strId);
      if (queuedDep) {
        if (prevTomb) tombstonesCache.set(tombKey, prevTomb);
        else tombstonesCache.delete(tombKey);
        if (prevProp) propositionsCache.set(strId, prevProp);
        const err = makeValidationError(
          queuedDep.kind === "proposition"
            ? `无法删除命题 ${strId}：仍被命题 ${queuedDep.id} 引用为前置条件`
            : `无法删除命题 ${strId}：仍被已确认候选 ${queuedDep.id} 引用`
        );
        storageStatus.lastWriteError = err;
        emit({ topic: "propositions", id: strId });
        emit({ topic: "error", error: err });
        throw err;
      }
      try {
        await persistDeleteWithTombstone("propositions", strId, tombRecord, {
          expectedRevision: expectedRev
        });
        storageStatus.lastWriteError = null;
        postSync("propositions", strId);
      } catch (err) {
        storageStatus.lastWriteError = err;
        if (prevTomb) tombstonesCache.set(tombKey, prevTomb);
        else tombstonesCache.delete(tombKey);
        if (err && err.code === "CONFLICT") {
          try {
            await reloadEntity("propositions", strId);
          } catch (_) {
            if (prevProp) propositionsCache.set(strId, prevProp);
          }
        } else {
          if (prevProp) propositionsCache.set(strId, prevProp);
          else propositionsCache.delete(strId);
        }
        emit({ topic: "propositions", id: strId });
        emit({ topic: "error", error: err });
        throw err;
      }
    });
  }

  function listCandidates(filter) {
    const f = filter || {};
    const out = [];
    for (const cand of candidatesCache.values()) {
      if (f.courseId && cand.courseId !== f.courseId) continue;
      if (f.chatId && cand.chatId !== f.chatId) continue;
      if (f.status && cand.status !== f.status) continue;
      out.push(clone(cand));
    }
    out.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return out;
  }

  function getCandidate(id) {
    if (!id) return null;
    const rec = candidatesCache.get(String(id));
    return rec ? clone(rec) : null;
  }

  function saveCandidate(record) {
    let base;
    try {
      base = validateCandidateInput(record, propositionsCache, candidatesCache, chatsCache);
    } catch (err) {
      return Promise.reject(err);
    }

    const tombKey = "candidates:" + base.id;
    if (tombstonesCache.has(tombKey)) {
      const err = makeTombstoneError("candidates", base.id);
      storageStatus.lastWriteError = err;
      emit({ topic: "error", error: err });
      return Promise.reject(err);
    }

    const existing = candidatesCache.get(base.id);
    if (existing && existing.courseId !== base.courseId) {
      return Promise.reject(
        makeValidationError(`禁止跨课程覆盖候选 ${base.id}（${existing.courseId} -> ${base.courseId}）`)
      );
    }

    const hasExplicitRev = typeof record.revision === "number";
    const existingRev = existing ? (typeof existing.revision === "number" ? existing.revision : 0) : 0;
    if (hasExplicitRev) {
      if (existing && record.revision !== existingRev) {
        const err = makeConflictError("candidates", base.id, record.revision, existingRev);
        storageStatus.lastWriteError = err;
        emit({ topic: "error", error: err });
        return Promise.reject(err);
      }
      if (!existing && record.revision > 1) {
        const err = makeConflictError("candidates", base.id, record.revision, 0);
        storageStatus.lastWriteError = err;
        emit({ topic: "error", error: err });
        return Promise.reject(err);
      }
    }

    const expectedRev = hasExplicitRev ? record.revision : existingRev;
    const nextRev = expectedRev + 1;
    const cand = {
      ...canonicalFields(record),
      id: base.id,
      courseId: base.courseId,
      chatId: base.chatId,
      title: base.title,
      statement: base.statement,
      premises: base.premises,
      reasoning: base.reasoning,
      sourceMessageIds: base.sourceMessageIds,
      matchId: base.matchId,
      confirmedPropositionId: base.confirmedPropositionId,
      identityReason: base.identityReason,
      status: base.status,
      createdAt: existing ? existing.createdAt : base.createdAt,
      updatedAt: Date.now(),
      revision: nextRev
    };

    const prevCand = existing ? clone(existing) : null;
    candidatesCache.set(cand.id, clone(cand));
    emit({ topic: "candidates", id: cand.id });

    return enqueueEntityWrite(tombKey, async () => {
      if (tombstonesCache.has(tombKey)) {
        candidatesCache.delete(cand.id);
        const err = makeTombstoneError("candidates", cand.id);
        storageStatus.lastWriteError = err;
        emit({ topic: "candidates", id: cand.id });
        emit({ topic: "error", error: err });
        throw err;
      }
      try {
        await persistPutWithCas("candidates", cand.id, cand, {
          expectedRevision: expectedRev,
          checkTombstone: true
        });
        storageStatus.lastWriteError = null;
        postSync("candidates", cand.id);
        return clone(cand);
      } catch (err) {
        storageStatus.lastWriteError = err;
        if (err && err.code === "TOMBSTONE") {
          tombstonesCache.set(tombKey, { col: "candidates", id: cand.id, deletedAt: Date.now() });
          candidatesCache.delete(cand.id);
        } else if (err && err.code === "CONFLICT") {
          try {
            await reloadEntity("candidates", cand.id);
          } catch (_) {
            if (prevCand) candidatesCache.set(cand.id, prevCand);
            else candidatesCache.delete(cand.id);
          }
        } else {
          if (prevCand) candidatesCache.set(cand.id, prevCand);
          else candidatesCache.delete(cand.id);
        }
        emit({ topic: "candidates", id: cand.id });
        emit({ topic: "error", error: err });
        throw err;
      }
    });
  }

  function deleteCandidate(id) {
    if (!id) return Promise.resolve();
    const strId = String(id);
    const tombKey = "candidates:" + strId;
    const tombRecord = { col: "candidates", id: strId, deletedAt: Date.now() };
    const prevCand = candidatesCache.has(strId) ? clone(candidatesCache.get(strId)) : null;
    const prevTomb = tombstonesCache.get(tombKey) || null;
    candidatesCache.delete(strId);
    tombstonesCache.set(tombKey, tombRecord);
    emit({ topic: "candidates", id: strId });
    return enqueueEntityWrite(tombKey, async () => {
      try {
        await persistDeleteWithTombstone("candidates", strId, tombRecord);
        storageStatus.lastWriteError = null;
        postSync("candidates", strId);
      } catch (err) {
        storageStatus.lastWriteError = err;
        if (prevTomb) tombstonesCache.set(tombKey, prevTomb);
        else tombstonesCache.delete(tombKey);
        if (prevCand) candidatesCache.set(strId, prevCand);
        emit({ topic: "candidates", id: strId });
        emit({ topic: "error", error: err });
        throw err;
      }
    });
  }

  // --- Prompt overrides ---

  function hasOverride(role) {
    const rec = promptsCache.get(role);
    return Boolean(rec && typeof rec.text === "string" && rec.text.length > 0);
  }

  function getPrompt(role) {
    if (hasOverride(role)) return promptsCache.get(role).text;
    const defaults = LH.prompts && LH.prompts.DEFAULTS;
    return (defaults && defaults[role] && defaults[role].system) || "";
  }

  function setPromptOverride(role, text) {
    if (text == null || String(text) === "") {
      promptsCache.delete(role);
      emit({ topic: "prompts", id: role });
      return persistWrite("prompts", role, null, "prompts", role, true);
    }
    const rec = { id: role, text: String(text), updatedAt: Date.now() };
    promptsCache.set(role, rec);
    emit({ topic: "prompts", id: role });
    return persistWrite("prompts", role, clone(rec), "prompts", role, false);
  }

  // --- Hub mastery ---

  function normalizeHubMasteryIds(ids) {
    if (ids == null) return [];
    let values = ids;
    if (isPlainObject(ids)) {
      values = Object.keys(ids).filter((k) => !DANGEROUS_KEYS.has(k.trim()) && Boolean(ids[k]));
    } else if (!Array.isArray(ids) && !(ids instanceof Set)) {
      throw makeValidationError("hub_mastery ids 必须为数组、Set 或对象映射");
    }
    const unique = new Set();
    for (const value of values) {
      if (typeof value !== "string") continue;
      const id = value.trim();
      if (id) unique.add(id);
    }
    return Array.from(unique);
  }

  function hubMasteryStorageKey(courseId) {
    return "hub:" + courseId + ":mastered";
  }

  function readLocalHubMastery(courseId) {
    try {
      const raw = localStorage.getItem(hubMasteryStorageKey(courseId));
      return raw ? normalizeHubMasteryIds(JSON.parse(raw)) : [];
    } catch (_) {
      return [];
    }
  }

  function mirrorLocalHubMastery(courseId, idList) {
    try {
      const mapObj = Object.fromEntries(idList.map((id) => [id, true]));
      localStorage.setItem(hubMasteryStorageKey(courseId), JSON.stringify(mapObj));
    } catch (_) {
      /* localStorage may be unavailable */
    }
  }

  function getHubMastery(courseId) {
    if (typeof courseId !== "string" || !courseId.trim()) return [];
    const cid = courseId.trim();
    if (hubMasteryCache.has(cid)) {
      const rec = hubMasteryCache.get(cid);
      return Array.isArray(rec?.ids) ? rec.ids.slice() : normalizeHubMasteryIds(rec);
    }
    return readLocalHubMastery(cid);
  }

  async function saveHubMastery(courseId, ids) {
    const cid = normalizeRequiredString(courseId, "courseId");
    const normalizedIds = normalizeHubMasteryIds(ids);
    return writeHubMastery(cid, normalizedIds, Date.now(), 0);
  }

  async function writeHubMastery(cid, normalizedIds, updatedAt, incomingRev) {
    const key = "hub_mastery:" + cid;
    if (tombstonesCache.has(key)) {
      const err = makeTombstoneError("hub_mastery", cid);
      storageStatus.lastWriteError = err;
      emit({ topic: "error", error: err });
      throw err;
    }
    const existing = hubMasteryCache.get(cid);
    const expectedRev = existing && typeof existing.revision === "number" ? existing.revision : 0;
    const record = {
      courseId: cid,
      ids: normalizedIds,
      updatedAt,
      revision: Math.max(expectedRev + 1, incomingRev)
    };
    let prevRec = existing ? clone(existing) : null;
    let prevIds = getHubMastery(cid);
    hubMasteryCache.set(cid, clone(record));
    mirrorLocalHubMastery(cid, normalizedIds);
    emit({ topic: "hub_mastery", id: cid });
    if (!backend) return normalizedIds.slice();

    return enqueueEntityWrite(key, async () => {
      // A preceding queued write may have rolled back our optimistic starting state.
      const current = hubMasteryCache.get(cid);
      if ((current?.revision ?? 0) < record.revision) {
        prevRec = current ? clone(current) : null;
        prevIds = getHubMastery(cid);
      }
      try {
        await persistPutWithCas("hub_mastery", cid, record, {
          expectedRevision: expectedRev,
          checkTombstone: true
        });
        storageStatus.lastWriteError = null;
        if ((hubMasteryCache.get(cid)?.revision ?? 0) < record.revision) {
          hubMasteryCache.set(cid, clone(record));
          mirrorLocalHubMastery(cid, normalizedIds);
          emit({ topic: "hub_mastery", id: cid });
        }
        postSync("hub_mastery", cid);
        return normalizedIds.slice();
      } catch (err) {
        storageStatus.lastWriteError = err;
        let reloaded = false;
        if (err && err.code === "CONFLICT") {
          try {
            await reloadEntity("hub_mastery", cid);
            if (!hubMasteryCache.has(cid)) mirrorLocalHubMastery(cid, prevRec ? [] : prevIds);
            reloaded = true;
          } catch (_) {
            /* restore the previous state below */
          }
        }
        if (!reloaded) {
          if (prevRec) hubMasteryCache.set(cid, prevRec);
          else hubMasteryCache.delete(cid);
          mirrorLocalHubMastery(cid, prevIds);
        }
        emit({ topic: "hub_mastery", id: cid });
        emit({ topic: "error", error: err });
        throw err;
      }
    });
  }

  // --- Export / Import ---

  function exportBundle(opts) {
    const stripSecrets = Boolean(opts && opts.stripSecrets);
    const settingsCopy = getSettings();
    if (Array.isArray(settingsCopy.profiles)) {
      for (const p of settingsCopy.profiles) {
        delete p.extraHeaders;
      }
    }
    const chats = Array.from(chatsCache.values()).map((c) => {
      const copy = clone(c);
      if (stripSecrets) {
        if (copy.pending && typeof copy.pending === "object") {
          delete copy.pending.solution;
          delete copy.pending.correctIndex;
          if (copy.pending.payload && typeof copy.pending.payload === "object") {
            delete copy.pending.payload.solution;
            delete copy.pending.payload.correctIndex;
          }
        }
        if (Array.isArray(copy.messages)) {
          for (const m of copy.messages) {
            if (m && Array.isArray(m.toolCalls)) {
              for (const tc of m.toolCalls) {
                if (tc && tc.arguments && typeof tc.arguments === "object") {
                  delete tc.arguments.solution;
                  delete tc.arguments.correctIndex;
                }
              }
            }
          }
        }
      }
      return copy;
    });
    return {
      version: 2,
      exportedAt: Date.now(),
      settings: settingsCopy,
      chats,
      cardThreads: Array.from(cardThreadsCache.values()).map((t) => clone(t)),
      evidence: Array.from(evidenceCache.values()).map((e) => clone(e)),
      prompts: Array.from(promptsCache.values()).map((p) => clone(p)),
      propositions: Array.from(propositionsCache.values()).map((p) => clone(p)),
      candidates: Array.from(candidatesCache.values()).map((c) => clone(c)),
      hubMastery: Array.from(hubMasteryCache.values()).map((h) => clone(h))
    };
  }

  function importBundle(obj) {
    if (!obj || typeof obj !== "object") return Promise.resolve();
    try {
      ensureReady();
      const safeObj = clone(obj);
      const writes = [];
      const touchedTopics = new Set();

      // Build merged chat view for cross-course reference checks
      const simulatedChatMap = new Map(chatsCache);
      const pendingChatWrites = [];
      if (Array.isArray(safeObj.chats)) {
        for (const c of safeObj.chats) {
          if (!c || !c.id) continue;
          const tomb = tombstonesCache.get("chats:" + c.id);
          if (tomb && tomb.deletedAt >= (c.updatedAt || 0)) continue;
          const cur = chatsCache.get(c.id);
          if (!cur || (c.updatedAt || 0) > (cur.updatedAt || 0)) {
            const expectedRev = cur ? (typeof cur.revision === "number" ? cur.revision : 0) : 0;
            const nextRev = Math.max(
              expectedRev + 1,
              typeof c.revision === "number" ? c.revision : 1
            );
            const cloned = clone(c);
            cloned.revision = nextRev;
            simulatedChatMap.set(c.id, cloned);
            pendingChatWrites.push({ rec: cloned, expectedRev });
          }
        }
      }

      // Validate imported propositions before mutating caches
      const simulatedPropMap = new Map(propositionsCache);
      const candidateIncomingProps = [];
      if (Array.isArray(safeObj.propositions)) {
        for (const raw of safeObj.propositions) {
          if (!isPlainObject(raw)) {
            return Promise.reject(makeValidationError("导入的 Proposition 必须为对象"));
          }
          const id = normalizeRequiredString(raw.id, "proposition.id");
          const courseId = normalizeRequiredString(raw.courseId, "proposition.courseId");
          const title = normalizeRequiredString(raw.title, "proposition.title");
          const statement = normalizeRequiredString(raw.statement, "proposition.statement");
          const tomb = tombstonesCache.get("propositions:" + id);
          if (tomb && tomb.deletedAt >= (raw.updatedAt || 0)) continue;
          const cur = propositionsCache.get(id);
          if (cur && cur.courseId !== courseId) {
            return Promise.reject(makeValidationError(`导入禁止跨课程覆盖命题：${id}`));
          }
          if (!cur || (raw.updatedAt || 0) > (cur.updatedAt || 0)) {
            const expectedRev = cur ? (typeof cur.revision === "number" ? cur.revision : 0) : 0;
            const nextRev = Math.max(
              expectedRev + 1,
              typeof raw.revision === "number" ? raw.revision : 1
            );
            const sanitized = {
              ...canonicalFields(raw),
              id,
              courseId,
              title,
              statement,
              premises: normalizeStringArray(raw.premises, "premises"),
              reasoning: normalizeOptionalString(raw.reasoning, "reasoning"),
              sourceChatIds: normalizeStringArray(raw.sourceChatIds, "sourceChatIds"),
              createdAt: typeof raw.createdAt === "number" ? raw.createdAt : Date.now(),
              updatedAt: typeof raw.updatedAt === "number" ? raw.updatedAt : Date.now(),
              revision: nextRev
            };
            simulatedPropMap.set(id, sanitized);
            candidateIncomingProps.push({ rec: sanitized, expectedRev });
          }
        }
        for (const item of candidateIncomingProps) {
          validatePropositionInput(item.rec, simulatedPropMap, simulatedChatMap);
        }
      }

      // Validate imported candidates before mutating caches
      const simulatedCandMap = new Map(candidatesCache);
      const candidateIncomingCands = [];
      if (Array.isArray(safeObj.candidates)) {
        for (const raw of safeObj.candidates) {
          if (!isPlainObject(raw)) {
            return Promise.reject(makeValidationError("导入的 Candidate 必须为对象"));
          }
          const id = normalizeRequiredString(raw.id, "candidate.id");
          const courseId = normalizeRequiredString(raw.courseId, "candidate.courseId");
          const tomb = tombstonesCache.get("candidates:" + id);
          if (tomb && tomb.deletedAt >= (raw.updatedAt || 0)) continue;
          const cur = candidatesCache.get(id);
          if (cur && cur.courseId !== courseId) {
            return Promise.reject(makeValidationError(`导入禁止跨课程覆盖候选：${id}`));
          }
          if (!cur || (raw.updatedAt || 0) > (cur.updatedAt || 0)) {
            const expectedRev = cur ? (typeof cur.revision === "number" ? cur.revision : 0) : 0;
            const nextRev = Math.max(
              expectedRev + 1,
              typeof raw.revision === "number" ? raw.revision : 1
            );
            const tempCand = Object.assign({}, raw, { id, courseId });
            simulatedCandMap.set(id, tempCand);
            candidateIncomingCands.push({
              raw: tempCand,
              expectedRev,
              nextRev,
              updatedAt: raw.updatedAt
            });
          }
        }
        for (const item of candidateIncomingCands) {
          const validated = validateCandidateInput(
            item.raw,
            simulatedPropMap,
            simulatedCandMap,
            simulatedChatMap
          );
          item.rec = {
            ...canonicalFields(item.raw),
            id: validated.id,
            courseId: validated.courseId,
            chatId: validated.chatId,
            title: validated.title,
            statement: validated.statement,
            premises: validated.premises,
            reasoning: validated.reasoning,
            sourceMessageIds: validated.sourceMessageIds,
            matchId: validated.matchId,
            confirmedPropositionId: validated.confirmedPropositionId,
            identityReason: validated.identityReason,
            status: validated.status,
            createdAt: validated.createdAt,
            updatedAt: typeof item.updatedAt === "number" ? item.updatedAt : Date.now(),
            revision: item.nextRev
          };
        }
      }

      const masteryRows = Array.isArray(safeObj.hubMastery) ? safeObj.hubMastery : safeObj.hub_mastery;
      const pendingMastery = new Map();
      if (Array.isArray(masteryRows)) {
        for (const raw of masteryRows) {
          const cid = normalizeRequiredString(raw?.courseId, "hub_mastery.courseId");
          const current = pendingMastery.get(cid) || hubMasteryCache.get(cid);
          const updatedAt = typeof raw.updatedAt === "number" ? raw.updatedAt : 0;
          if (current && updatedAt <= (current.updatedAt || 0)) continue;
          pendingMastery.set(cid, {
            ids: normalizeHubMasteryIds(raw.ids),
            updatedAt,
            revision: typeof raw.revision === "number" ? raw.revision : 0
          });
        }
      }

      for (const [cid, rec] of pendingMastery) {
        writes.push(writeHubMastery(cid, rec.ids, rec.updatedAt, rec.revision));
      }

      // Explicitly ignore safeObj.auth
      if (safeObj.settings && Array.isArray(safeObj.settings.profiles)) {
        const existingById = new Map(settingsCache.profiles.map((p) => [p.id, p]));
        const mergedProfiles = settingsCache.profiles.slice();
        for (const imp of safeObj.settings.profiles) {
          if (!imp || !imp.id) continue;
          const cur = existingById.get(imp.id);
          if (cur) {
            const idx = mergedProfiles.findIndex((p) => p.id === imp.id);
            mergedProfiles[idx] = Object.assign({}, cur, imp, {
              extraHeaders: cur.extraHeaders || {}
            });
            mergedProfiles[idx].thinkingEffort = normalizeThinkingEffort(mergedProfiles[idx].thinkingEffort);
            mergedProfiles[idx].modelSlots = normalizeModelSlots(mergedProfiles[idx].modelSlots);
          } else {
            const cleanImp = Object.assign({}, imp);
            delete cleanImp.extraHeaders;
            mergedProfiles.push(defaultProfile(cleanImp));
          }
        }
        settingsCache = Object.assign({}, settingsCache, {
          profiles: mergedProfiles,
          modelSlots: normalizeModelSlots(safeObj.settings.modelSlots || settingsCache.modelSlots),
          contextBudget: safeObj.settings.contextBudget || settingsCache.contextBudget
        });
        touchedTopics.add("settings");
        writes.push(
          persistWrite("settings", "settings", clone(settingsCache), "settings", undefined, false)
        );
      }

      for (const item of pendingChatWrites) {
        const c = item.rec;
        const tombKey = "chats:" + c.id;
        const hadTombstone = tombstonesCache.has(tombKey);
        const prevTomb = hadTombstone ? tombstonesCache.get(tombKey) : null;
        const prevChat = chatsCache.get(c.id) || null;
        tombstonesCache.delete(tombKey);
        chatsCache.set(c.id, c);
        touchedTopics.add("chats");
        writes.push(
          enqueueEntityWrite(tombKey, async () => {
            try {
              const payload = truncateChatForPersist(c);
              await persistPutWithCas("chats", c.id, payload, {
                expectedRevision: item.expectedRev,
                checkTombstone: false
              });
              await clearPersistentTombstone("chats", c.id, hadTombstone);
              lastPersistedChats.set(c.id, clone(payload));
              storageStatus.lastWriteError = null;
              postSync("chats", c.id);
            } catch (err) {
              storageStatus.lastWriteError = err;
              if (prevTomb) tombstonesCache.set(tombKey, prevTomb);
              if (prevChat) chatsCache.set(c.id, prevChat);
              else chatsCache.delete(c.id);
              emit({ topic: "chats", id: c.id });
              emit({ topic: "error", error: err });
              throw err;
            }
          })
        );
      }

      if (Array.isArray(safeObj.cardThreads)) {
        for (const t of safeObj.cardThreads) {
          if (!t || !t.key) continue;
          const cur = cardThreadsCache.get(t.key);
          if (!cur || (t.updatedAt || 0) > (cur.updatedAt || 0)) {
            const cloned = clone(t);
            cardThreadsCache.set(t.key, cloned);
            touchedTopics.add("cardThreads");
            writes.push(
              persistWrite("cardThreads", t.key, clone(cloned), "cardThreads", t.key, false)
            );
          }
        }
      }

      if (Array.isArray(safeObj.evidence)) {
        for (const e of safeObj.evidence) {
          if (!e || !e.id) continue;
          const cur = evidenceCache.get(e.id);
          if (!cur || (e.at || 0) > (cur.at || 0)) {
            const prevEv = cur ? clone(cur) : null;
            const cloned = clone(e);
            if (!("chapterKey" in cloned)) cloned.chapterKey = null;
            if (!("title" in cloned)) cloned.title = null;
            if (!("concept" in cloned)) cloned.concept = null;
            if (!("rawRef" in cloned)) cloned.rawRef = null;
            evidenceCache.set(e.id, cloned);
            touchedTopics.add("evidence");
            writes.push(
              persistWrite("evidence", e.id, clone(cloned), "evidence", e.id, false).catch(
                (err) => {
                  if (prevEv) evidenceCache.set(e.id, prevEv);
                  else evidenceCache.delete(e.id);
                  emit({ topic: "evidence", id: e.id });
                  throw err;
                }
              )
            );
          }
        }
      }

      if (Array.isArray(safeObj.prompts)) {
        for (const p of safeObj.prompts) {
          const id = p && (p.id || p.role);
          if (!id || !p.text) continue;
          const cur = promptsCache.get(id);
          if (!cur || (p.updatedAt || 0) > (cur.updatedAt || 0)) {
            const rec = { id, text: String(p.text), updatedAt: p.updatedAt || Date.now() };
            promptsCache.set(id, rec);
            touchedTopics.add("prompts");
            writes.push(persistWrite("prompts", id, clone(rec), "prompts", id, false));
          }
        }
      }

      for (const item of candidateIncomingProps) {
        const p = item.rec;
        const tombKey = "propositions:" + p.id;
        const hadTombstone = tombstonesCache.has(tombKey);
        const prevTomb = hadTombstone ? tombstonesCache.get(tombKey) : null;
        const prevProp = propositionsCache.has(p.id) ? clone(propositionsCache.get(p.id)) : null;
        tombstonesCache.delete(tombKey);
        propositionsCache.set(p.id, clone(p));
        touchedTopics.add("propositions");
        writes.push(
          enqueueEntityWrite(tombKey, async () => {
            try {
              await persistPutWithCas("propositions", p.id, p, {
                expectedRevision: item.expectedRev,
                checkTombstone: false
              });
              await clearPersistentTombstone("propositions", p.id, hadTombstone);
              storageStatus.lastWriteError = null;
              postSync("propositions", p.id);
            } catch (err) {
              storageStatus.lastWriteError = err;
              if (prevTomb) tombstonesCache.set(tombKey, prevTomb);
              if (prevProp) propositionsCache.set(p.id, prevProp);
              else propositionsCache.delete(p.id);
              emit({ topic: "propositions", id: p.id });
              emit({ topic: "error", error: err });
              throw err;
            }
          })
        );
      }

      for (const item of candidateIncomingCands) {
        const c = item.rec;
        const tombKey = "candidates:" + c.id;
        const hadTombstone = tombstonesCache.has(tombKey);
        const prevTomb = hadTombstone ? tombstonesCache.get(tombKey) : null;
        const prevCand = candidatesCache.has(c.id) ? clone(candidatesCache.get(c.id)) : null;
        tombstonesCache.delete(tombKey);
        candidatesCache.set(c.id, clone(c));
        touchedTopics.add("candidates");
        writes.push(
          enqueueEntityWrite(tombKey, async () => {
            try {
              await persistPutWithCas("candidates", c.id, c, {
                expectedRevision: item.expectedRev,
                checkTombstone: false
              });
              await clearPersistentTombstone("candidates", c.id, hadTombstone);
              storageStatus.lastWriteError = null;
              postSync("candidates", c.id);
            } catch (err) {
              storageStatus.lastWriteError = err;
              if (prevTomb) tombstonesCache.set(tombKey, prevTomb);
              if (prevCand) candidatesCache.set(c.id, prevCand);
              else candidatesCache.delete(c.id);
              emit({ topic: "candidates", id: c.id });
              emit({ topic: "error", error: err });
              throw err;
            }
          })
        );
      }

      for (const topic of touchedTopics) {
        emit({ topic });
      }
      return Promise.all(writes).then(() => undefined);
    } catch (err) {
      return Promise.reject(err);
    }
  }

  function subscribe(fn) {
    if (typeof fn !== "function") return () => {};
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  // A summary or knowledge extraction contributes to totals but has its own context window.
  function addModelUsage(previous, call, mainTurn = false) {
    const prev = previous || {};
    const u = call || {};
    const prompt = u.prompt || 0;
    const completion = u.completion || 0;
    const read = u.cacheRead || 0;
    const write = u.cacheWrite || 0;
    const disjoint = u.cacheDisjoint || write > 0 || prompt < read;
    const prevCache = (prev.cacheRead || 0) + (prev.cacheWrite || 0);
    const prevPrompt = prev.prompt || 0;
    const prevFresh = prev.freshPrompt ?? (prevPrompt < prevCache ? prevPrompt : prevPrompt - prevCache);
    const next = {
      ...prev,
      prompt: prevPrompt + prompt,
      completion: (prev.completion || 0) + completion,
      cacheRead: (prev.cacheRead || 0) + read,
      cacheWrite: (prev.cacheWrite || 0) + write,
      freshPrompt: prevFresh + (disjoint ? prompt : Math.max(0, prompt - read)),
      calls: (prev.calls || 0) + 1
    };
    if (prev.calls > 0 && !prevPrompt && !prev.completion && !prevCache) next.incompleteHistory = true;
    if (u.estimated) next.hasEstimates = true;
    if (mainTurn) {
      next.lastContextTokens = prompt + completion + (disjoint ? read + write : 0);
      next.lastContextEstimated = Boolean(u.contextEstimated);
      next.compactedSinceLastTurn = false;
    }
    return next;
  }

  LH.store = {
    addModelUsage,
    PRESETS,
    DB_VERSION,
    PROVIDER_PRESETS: PRESETS,
    init,
    getStorageStatus,
    getProxyToken,
    isProxyMode,
    isLoopbackHost,
    isLocalOrLanHost,
    createMemoryBackend,
    createIdbBackend,
    createProxyBackend,
    getSettings,
    updateSettings,
    getActiveProfile,
    getProfileForRole,
    normalizeThinkingEffort,
    normalizeSlotThinkingEffort,
    saveProfile,
    deleteProfile,
    setKey,
    setKeyRemembered,
    getKey,
    keyStatus,
    hasProxyKey,
    confirmKeyRebind,
    forgetKey,
    isKeyRemembered,
    isReady,
    getServerHealth,
    refreshServerHealth,
    fetchNetworkInfo,
    setSandboxEnabled,
    listChats,
    getChat,
    createChat,
    saveChat,
    deleteChat,
    getCardThread,
    saveCardThread,
    listCardThreads,
    addEvidence,
    deleteEvidence,
    listEvidence,
    getOverlay,
    saveOverlay,
    addEvidenceV2,
    listEvidenceV2,
    deriveState,
    listPropositions,
    getProposition,
    saveProposition,
    deleteProposition,
    listCandidates,
    getCandidate,
    saveCandidate,
    deleteCandidate,
    getPrompt,
    hasOverride,
    setPromptOverride,
    truncateChatForPersist,
    getHubMastery,
    saveHubMastery,
    exportBundle,
    importBundle,
    subscribe
  };
})();

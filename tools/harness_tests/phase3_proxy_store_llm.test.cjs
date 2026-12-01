"use strict";
const H = require("./_load.cjs");
const assert = H.assert;

function createFakeProxyServer(initialData) {
  const seed = initialData || {};
  const collections = {
    settings: seed.settings ? structuredClone(seed.settings) : [],
    chats: seed.chats ? structuredClone(seed.chats) : [],
    cardThreads: seed.cardThreads ? structuredClone(seed.cardThreads) : [],
    evidence: seed.evidence ? structuredClone(seed.evidence) : [],
    prompts: seed.prompts ? structuredClone(seed.prompts) : [],
    propositions: seed.propositions ? structuredClone(seed.propositions) : [],
    candidates: seed.candidates ? structuredClone(seed.candidates) : [],
    tombstones: seed.tombstones ? structuredClone(seed.tombstones) : []
  };
  const auth = new Map(Object.entries(seed.auth || {}));
  let sandbox = Object.assign(
    { enabled: false, toolchains: { c: true, cpp: true, python: true, sympy: true } },
    seed.sandbox ? structuredClone(seed.sandbox) : {}
  );
  const requests = [];
  let failAuthPut = false;
  let healthDisconnected = false;

  function findRow(col, id) {
    const arr = collections[col] || [];
    return arr.findIndex((r) => String(r.id) === String(id));
  }

  const fetchImpl = async (url, init) => {
    const u = String(url);
    const o = init || {};
    const method = (o.method || "GET").toUpperCase();
    const headers = o.headers || {};
    const body = typeof o.body === "string" && o.body ? JSON.parse(o.body) : null;
    requests.push({ url: u, method, headers, body });

    if (u === "/api/health") {
      if (healthDisconnected) {
        throw new TypeError("Failed to fetch");
      }
      return H.jsonResponse({
        ok: true,
        version: 3,
        proxy: true,
        sandbox: structuredClone(sandbox),
        storage: { persistent: true, backend: "proxy" }
      });
    }

    if (u === "/api/sandbox" && method === "PUT") {
      sandbox.enabled = Boolean(body && body.enabled);
      return H.jsonResponse({ ok: true, sandbox: structuredClone(sandbox) });
    }

    if (u === "/api/auth/status" && method === "GET") {
      const profiles = {};
      for (const [pid, rec] of auth.entries()) {
        profiles[pid] = { hasKey: true, boundUrl: rec.boundUrl, updatedAt: rec.updatedAt || 1000 };
      }
      return H.jsonResponse({ ok: true, profiles });
    }

    if (u.startsWith("/api/auth/")) {
      const pid = decodeURIComponent(u.slice("/api/auth/".length));
      if (method === "PUT") {
        if (failAuthPut) {
          return H.jsonResponse({ error: { code: "IO_ERROR", message: "模拟写入 auth.json 失败" } }, 500);
        }
        if (body && typeof body.rebindUrl === "string") {
          const cur = auth.get(pid);
          if (!cur) return H.jsonResponse({ error: { code: "NOT_FOUND", message: "missing" } }, 404);
          cur.boundUrl = body.rebindUrl;
          return H.jsonResponse({ ok: true, hasKey: true, boundUrl: cur.boundUrl });
        }
        if (!body || !body.key) {
          auth.delete(pid);
          return H.jsonResponse({ ok: true, hasKey: false, boundUrl: "" });
        }
        auth.set(pid, { key: body.key, boundUrl: body.boundUrl || "", updatedAt: Date.now() });
        return H.jsonResponse({ ok: true, hasKey: true, boundUrl: body.boundUrl || "" });
      }
      if (method === "DELETE") {
        auth.delete(pid);
        return H.jsonResponse({ ok: true });
      }
    }

    if (u === "/api/store" && method === "GET") {
      return H.jsonResponse({ ok: true, collections: structuredClone(collections) });
    }

    if (u.startsWith("/api/store/")) {
      const rest = u.slice("/api/store/".length);
      const slash = rest.indexOf("/");
      const col = decodeURIComponent(rest.slice(0, slash));
      const id = decodeURIComponent(rest.slice(slash + 1));
      if (col === "auth" || !(col in collections)) {
        return H.jsonResponse({ error: { code: "FORBIDDEN", message: "forbidden collection" } }, 403);
      }
      const arr = collections[col];
      const idx = findRow(col, id);

      if (method === "GET") {
        if (idx < 0) return H.jsonResponse({ error: { code: "NOT_FOUND", message: "not found" } }, 404);
        return H.jsonResponse({ ok: true, id, value: structuredClone(arr[idx].value) });
      }

      if (method === "PUT") {
        if (body && body.checkTombstone && col !== "tombstones") {
          const tombKey = col + ":" + id;
          if (findRow("tombstones", tombKey) >= 0) {
            return H.jsonResponse({ error: { code: "TOMBSTONE", message: "entity deleted" } }, 409);
          }
        }
        if (body && typeof body.expectedRevision === "number") {
          if (idx >= 0) {
            const curVal = arr[idx].value || {};
            const curRev = typeof curVal.revision === "number" ? curVal.revision : 0;
            if (curRev !== body.expectedRevision) {
              return H.jsonResponse(
                { error: { code: "CONFLICT", message: "revision mismatch", actualRevision: curRev } },
                409
              );
            }
          } else if (body.expectedRevision > 1) {
            return H.jsonResponse(
              { error: { code: "CONFLICT", message: "missing record", actualRevision: 0 } },
              409
            );
          }
        }
        const row = { id, value: structuredClone(body.value) };
        if (idx >= 0) arr[idx] = row;
        else arr.push(row);
        return H.jsonResponse({ ok: true });
      }

      if (method === "DELETE") {
        if (body && typeof body.expectedRevision === "number") {
          if (idx >= 0) {
            const curVal = arr[idx].value || {};
            const curRev = typeof curVal.revision === "number" ? curVal.revision : 0;
            if (curRev !== body.expectedRevision) {
              return H.jsonResponse(
                { error: { code: "CONFLICT", message: "revision mismatch", actualRevision: curRev } },
                409
              );
            }
          } else if (body.expectedRevision > 0) {
            return H.jsonResponse(
              { error: { code: "CONFLICT", message: "missing record", actualRevision: 0 } },
              409
            );
          }
        }
        if (idx >= 0) arr.splice(idx, 1);
        if (body && body.tombstone) {
          const tombKey = col + ":" + id;
          const tIdx = findRow("tombstones", tombKey);
          const tRow = { id: tombKey, value: structuredClone(body.tombstone) };
          if (tIdx >= 0) collections.tombstones[tIdx] = tRow;
          else collections.tombstones.push(tRow);
        }
        return H.jsonResponse({ ok: true });
      }
    }

    return H.jsonResponse({ error: { code: "NOT_FOUND", message: "unhandled " + u } }, 404);
  };

  return {
    fetchImpl,
    collections,
    auth,
    sandbox,
    requests,
    setFailAuthPut(v) {
      failAuthPut = Boolean(v);
    },
    setHealthDisconnected(v) {
      healthDisconnected = Boolean(v);
    }
  };
}

function makeProxyDom(token, proxyVer, host) {
  return {
    querySelector(sel) {
      if (sel === 'meta[name="lh-local-token"]' && token != null) {
        return { getAttribute: () => token };
      }
      if (sel === 'meta[name="lh-local-proxy"]' && proxyVer != null) {
        return { getAttribute: () => proxyVer };
      }
      return null;
    },
    _host: host || "127.0.0.1"
  };
}

function makeProxyCtx(opts) {
  const o = opts || {};
  const ctx = H.createContext(
    Object.assign(
      {
        location: {
          protocol: "http:",
          hostname: o.hostname !== undefined ? o.hostname : "127.0.0.1",
          href: `http://${o.hostname !== undefined ? o.hostname : "127.0.0.1"}:8765/`
        },
        document: makeProxyDom(o.token !== undefined ? o.token : "v3-token-abc", o.proxyVer !== undefined ? o.proxyVer : "v3"),
        fetch: o.fetchImpl
      },
      o.extra || {}
    )
  );
  H.loadModules(ctx, ["store", "llm"]);
  return ctx;
}

H.test("1. getProxyToken enforces protocol, loopback host, and v3 meta guard; supports proxyToken injection", async () => {
  // file:// -> empty
  const fileCtx = makeProxyCtx({ extra: { location: { protocol: "file:", hostname: "" } } });
  assert.equal(fileCtx.LearnHarness.store.getProxyToken(), "");

  // missing v3 meta -> empty
  const noV3Ctx = makeProxyCtx({ proxyVer: null });
  assert.equal(noV3Ctx.LearnHarness.store.getProxyToken(), "");

  // lookalike host -> empty
  const badHostCtx = makeProxyCtx({ hostname: "localhost.attacker.example" });
  assert.equal(badHostCtx.LearnHarness.store.getProxyToken(), "");

  // valid loopback hosts (127.0.0.1, localhost, [::1]) -> token
  for (const host of ["127.0.0.1", "localhost", "[::1]"]) {
    const okCtx = makeProxyCtx({ hostname: host, token: "tok-" + host });
    assert.equal(okCtx.LearnHarness.store.getProxyToken(), "tok-" + host);
  }

  // explicit proxyToken in init works even on file://
  const srv = createFakeProxyServer();
  const injCtx = makeProxyCtx({
    extra: { location: { protocol: "file:", hostname: "" } },
    token: null,
    proxyVer: null
  });
  await injCtx.LearnHarness.store.init({ proxyToken: "injected-tok", proxyFetch: srv.fetchImpl });
  assert.equal(injCtx.LearnHarness.store.getProxyToken(), "injected-tok");
  assert.equal(injCtx.LearnHarness.store.isProxyMode(), true);
});

H.test("2. v3 proxy auto-detection loads /api/store snapshot, /api/auth/status, /api/health and sets proxy status", async () => {
  const srv = createFakeProxyServer({
    settings: [
      {
        id: "settings",
        value: {
          version: 1,
          activeProfileId: "p-ds",
          profiles: [
            {
              id: "p-ds",
              name: "DeepSeek",
              presetId: "deepseek",
              baseUrl: "https://api.deepseek.com/v1",
              model: "deepseek-chat",
              keyless: false
            }
          ],
          contextBudget: 16000
        }
      }
    ],
    chats: [
      {
        id: "chat-1",
        value: {
          id: "chat-1",
          version: 1,
          revision: 2,
          courseId: "j1ac",
          kind: "teach",
          goal: "Induction",
          messages: [],
          createdAt: 100,
          updatedAt: 200
        }
      }
    ],
    auth: {
      "p-ds": { key: "sk-server-secret", boundUrl: "https://api.deepseek.com/v1" }
    },
    sandbox: { enabled: true, toolchains: { c: true, cpp: false, python: true, sympy: true } }
  });

  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const store = ctx.LearnHarness.store;
  await store.init();

  assert.equal(store.isProxyMode(), true);
  const st = store.getStorageStatus();
  assert.equal(st.initialized, true);
  assert.equal(st.ready, true);
  assert.equal(st.persistent, true);
  assert.equal(st.degraded, false);
  assert.equal(st.backendType, "proxy");
  assert.equal(st.backend, "proxy");

  assert.equal(store.getChat("chat-1").goal, "Induction");
  assert.equal(store.hasProxyKey("p-ds"), true);
  assert.equal(store.getKey("p-ds"), "");
  assert.equal(store.keyStatus("p-ds"), "ok");
  assert.equal(store.isReady().ok, true);

  const health = store.getServerHealth();
  assert.equal(health.connected, true);
  assert.equal(health.version, 3);
  assert.equal(health.sandbox.enabled, true);
  assert.equal(health.sandbox.toolchains.c, true);
  assert.equal(health.sandbox.toolchains.cpp, false);

  // Snapshot GET /api/store only called once during init
  const storeGets = srv.requests.filter((r) => r.url === "/api/store" && r.method === "GET");
  assert.equal(storeGets.length, 1);
  assert.equal(storeGets[0].headers["X-LH-Token"], "v3-token-abc");
});

H.test("3. explicit opts.backend disables proxy auto-detection and preserves non-proxy mode", async () => {
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  assert.equal(store.isProxyMode(), false);
  assert.equal(store.getStorageStatus().backendType, "memory");
  assert.equal(srv.requests.length, 0);
});

H.test("4. proxy mode key management: no plaintext in sessionStorage/authCache, url_changed, confirmKeyRebind, forgetKey, isReady", async () => {
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const store = ctx.LearnHarness.store;
  await store.init();

  const p = store.getActiveProfile();
  await store.saveProfile({ id: p.id, baseUrl: "https://api.deepseek.com/v1/", model: "deepseek-chat" });
  assert.equal(store.keyStatus(p.id), "missing");
  assert.equal(store.hasProxyKey(p.id), false);
  assert.equal(store.isKeyRemembered(p.id), false);
  assert.equal(store.isReady().ok, false);

  await store.setKey(p.id, "sk-proxy-only-999", { remember: false });
  assert.equal(store.getKey(p.id), "");
  assert.equal(store.hasProxyKey(p.id), true);
  assert.equal(store.isKeyRemembered(p.id), true);
  assert.equal(store.keyStatus(p.id), "ok");
  assert.equal(store.isReady().ok, true);
  assert.equal(ctx.sessionStorage._map.size, 0);
  assert.equal(ctx.localStorage._map.size, 0);
  assert.equal(srv.auth.get(p.id).key, "sk-proxy-only-999");
  assert.equal(srv.auth.get(p.id).boundUrl, "https://api.deepseek.com/v1");

  // setKeyRemembered is a resolved no-op in proxy mode
  await store.setKeyRemembered(p.id, false);
  assert.equal(store.hasProxyKey(p.id), true);
  assert.equal(store.isKeyRemembered(p.id), true);

  // Changing baseUrl triggers url_changed
  await store.saveProfile({ id: p.id, baseUrl: "https://api.siliconflow.cn/v1" });
  assert.equal(store.keyStatus(p.id), "url_changed");
  assert.equal(store.isReady().ok, false);

  // confirmKeyRebind updates boundUrl on server without resending plaintext key
  await store.confirmKeyRebind(p.id);
  assert.equal(store.keyStatus(p.id), "ok");
  assert.equal(store.isReady().ok, true);
  assert.equal(srv.auth.get(p.id).boundUrl, "https://api.siliconflow.cn/v1");
  assert.equal(srv.auth.get(p.id).key, "sk-proxy-only-999");

  // forgetKey deletes server key
  await store.forgetKey(p.id);
  assert.equal(store.hasProxyKey(p.id), false);
  assert.equal(store.keyStatus(p.id), "missing");
  assert.equal(srv.auth.has(p.id), false);

  // setKey with empty string routes to forgetKey
  await store.setKey(p.id, "sk-temp");
  assert.equal(store.hasProxyKey(p.id), true);
  await store.setKey(p.id, "");
  assert.equal(store.hasProxyKey(p.id), false);
});

H.test("5. proxy mode setKey rolls back proxyAuthMeta and emits error event when server fails", async () => {
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const store = ctx.LearnHarness.store;
  await store.init();

  const p = store.getActiveProfile();
  await store.saveProfile({ id: p.id, baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" });

  const errors = [];
  store.subscribe((ev) => {
    if (ev.topic === "error") errors.push(ev.error);
  });

  srv.setFailAuthPut(true);
  await assert.rejects(() => store.setKey(p.id, "sk-fail-write"), /auth\.json/);
  assert.equal(store.hasProxyKey(p.id), false);
  assert.equal(store.keyStatus(p.id), "missing");
  assert.equal(errors.length, 1);
});

H.test("6. exportBundle in proxy mode never includes auth, keys, extraHeaders, or proxy tokens", async () => {
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl, token: "secret-proxy-token-xyz" });
  const store = ctx.LearnHarness.store;
  await store.init();

  const p = store.getActiveProfile();
  await store.saveProfile({
    id: p.id,
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat",
    extraHeaders: { "X-Internal": "hdr-secret" }
  });
  await store.setKey(p.id, "sk-never-in-export");

  const raw = JSON.stringify(store.exportBundle());
  assert.equal(raw.includes("sk-never-in-export"), false);
  assert.equal(raw.includes("hdr-secret"), false);
  assert.equal(raw.includes("secret-proxy-token-xyz"), false);
  assert.equal("auth" in store.exportBundle(), false);
});

H.test("7. createProxyBackend treats auth collection as no-op and URL-encodes special entity IDs", async () => {
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const backend = ctx.LearnHarness.store.createProxyBackend({
    fetchImpl: srv.fetchImpl,
    token: "tok-1"
  });

  // auth operations must never hit /api/store/auth
  assert.deepEqual(JSON.parse(JSON.stringify(await backend.getAll("auth"))), []);
  assert.equal(await backend.get("auth", "p1"), undefined);
  await backend.put("auth", "p1", { key: "sk-x" });
  await backend.delete("auth", "p1");
  await backend.putIfMatch("auth", "p1", { key: "sk-x" }, { expectedRevision: 0 });
  await backend.deleteWithTombstone("auth", "p1", { col: "auth", id: "p1" });
  assert.equal(srv.requests.some((r) => r.url.includes("/api/store/auth")), false);

  // Special IDs with :, /, Chinese characters are encoded via encodeURIComponent
  const specialId = "j1ac:ch1/概念:1";
  await backend.putIfMatch("propositions", specialId, { id: specialId, revision: 1 }, { expectedRevision: 0 });
  const putReq = srv.requests.find((r) => r.method === "PUT" && r.url.includes("/api/store/propositions/"));
  assert.equal(putReq.url, "/api/store/propositions/" + encodeURIComponent(specialId));
  const got = await backend.get("propositions", specialId);
  assert.equal(got.id, specialId);
});

H.test("8. createProxyBackend handles HTTP 409 CONFLICT rollback and TOMBSTONE protection", async () => {
  const srv = createFakeProxyServer();
  const ctxA = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const ctxB = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const sA = ctxA.LearnHarness.store;
  const sB = ctxB.LearnHarness.store;

  await sA.init();
  const chatA = await sA.createChat({ courseId: "j1ac", kind: "teach", goal: "CAS" });

  await sB.init();
  const staleB = sB.getChat(chatA.id);
  assert.equal(staleB.revision, 1);

  // Tab A advances revision to 2
  chatA.goal = "Updated by A";
  await sA.saveChat(chatA);
  assert.equal(chatA.revision, 2);

  // Tab B attempts stale write -> 409 CONFLICT -> rolls back to A's state
  staleB.goal = "Stale B overwrite";
  await assert.rejects(() => sB.saveChat(staleB), (err) => err && err.code === "CONFLICT");
  assert.equal(staleB.revision, 1);
  assert.equal(sB.getChat(chatA.id).goal, "Updated by A");
  assert.equal(sB.getChat(chatA.id).revision, 2);

  // Tab A deletes chat -> tombstone created on server
  await sA.deleteChat(chatA.id);
  assert.equal(sA.getChat(chatA.id), null);

  // Tab B tries to write to deleted chat -> 409 TOMBSTONE -> removes from Tab B cache
  const refB = sB.getChat(chatA.id);
  refB.goal = "Zombie write";
  await assert.rejects(() => sB.saveChat(refB), (err) => err && err.code === "TOMBSTONE");
  assert.equal(sB.getChat(chatA.id), null);
});

H.test("9. BroadcastChannel syncs entities, deletes, auth, and sandbox in proxy mode across tabs", async () => {
  if (typeof BroadcastChannel === "undefined") {
    console.log("SKIP BroadcastChannel proxy sync (BroadcastChannel unavailable)");
    return;
  }
  const srv = createFakeProxyServer();
  const ctxA = makeProxyCtx({ fetchImpl: srv.fetchImpl, extra: { BroadcastChannel } });
  const ctxB = makeProxyCtx({ fetchImpl: srv.fetchImpl, extra: { BroadcastChannel } });
  const sA = ctxA.LearnHarness.store;
  const sB = ctxB.LearnHarness.store;

  await sA.init();
  await sB.init();

  const chat = await sA.createChat({ courseId: "mfc", kind: "teach", goal: "Limits" });
  const prop = await sA.saveProposition({ id: "prop-bc", courseId: "mfc", title: "Epsilon", statement: "S" });
  await new Promise((r) => setTimeout(r, 40));

  assert.equal(sB.getChat(chat.id).goal, "Limits");
  assert.equal(sB.getProposition(prop.id).title, "Epsilon");

  await sA.deleteChat(chat.id);
  await new Promise((r) => setTimeout(r, 40));
  assert.equal(sB.getChat(chat.id), null);

  const profId = sA.getActiveProfile().id;
  await sA.saveProfile({ id: profId, baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" });
  await sA.setKey(profId, "sk-cross-tab");
  await sA.setSandboxEnabled(true);
  await new Promise((r) => setTimeout(r, 40));

  assert.equal(sB.hasProxyKey(profId), true);
  assert.equal(sB.getServerHealth().sandbox.enabled, true);
});

H.test("10. getServerHealth, refreshServerHealth, and setSandboxEnabled behavior in proxy vs non-proxy mode", async () => {
  // Non-proxy mode defaults & rejection
  const nonProxyCtx = makeProxyCtx({
    token: null,
    proxyVer: null,
    extra: { location: { protocol: "file:", hostname: "" } }
  });
  const nonProxyStore = nonProxyCtx.LearnHarness.store;
  await nonProxyStore.init({ backend: nonProxyStore.createMemoryBackend() });
  const defHealth = nonProxyStore.getServerHealth();
  assert.equal(defHealth.connected, false);
  assert.equal(defHealth.version, null);
  assert.deepEqual(defHealth.sandbox, {
    enabled: false,
    toolchains: { c: false, cpp: false, python: false, sympy: false }
  });
  await assert.rejects(() => nonProxyStore.setSandboxEnabled(true), /代理模式/);

  // Proxy mode toggle + disconnect refresh
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const store = ctx.LearnHarness.store;
  await store.init();

  const events = [];
  store.subscribe((ev) => events.push(ev));

  assert.equal(store.getServerHealth().sandbox.enabled, false);
  const updated = await store.setSandboxEnabled(true);
  assert.equal(updated.sandbox.enabled, true);
  assert.equal(store.getServerHealth().sandbox.enabled, true);
  assert.ok(events.some((e) => e.topic === "settings"));

  srv.setHealthDisconnected(true);
  const down = await store.refreshServerHealth();
  assert.equal(down.connected, false);
  assert.equal(down.sandbox.enabled, false);
});

H.test("11. proxy mode routes public HTTPS provider through /api/llm with profileId and no Authorization header", async () => {
  const srv = createFakeProxyServer({
    settings: [
      {
        id: "settings",
        value: {
          version: 1,
          activeProfileId: "prof-ds",
          profiles: [
            {
              id: "prof-ds",
              name: "DeepSeek",
              presetId: "deepseek",
              baseUrl: "https://api.deepseek.com/v1",
              model: "deepseek-chat",
              keyless: false
            }
          ],
          contextBudget: 16000
        }
      }
    ],
    auth: {
      "prof-ds": { key: "sk-hidden-on-proxy", boundUrl: "https://api.deepseek.com/v1" }
    }
  });

  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const { store, llm } = ctx.LearnHarness;
  await store.init();

  const profile = store.getActiveProfile();
  const apiKey = store.getKey(profile.id);
  assert.equal(apiKey, "");

  const llmCalls = [];
  const res = await llm.chat({
    profile,
    apiKey,
    messages: [{ role: "user", content: "证明极限" }],
    fetchImpl: async (url, init) => {
      llmCalls.push({ url, init, envelope: JSON.parse(init.body) });
      return H.sseResponse(H.assistantSse({ content: "已通过代理回答" }));
    }
  });

  assert.equal(res.content, "已通过代理回答");
  assert.equal(llmCalls.length, 1);
  assert.equal(llmCalls[0].url, "/api/llm");
  assert.equal(llmCalls[0].init.headers["X-LH-Token"], "v3-token-abc");
  assert.equal(llmCalls[0].envelope.url, "https://api.deepseek.com/v1/chat/completions");
  assert.equal(llmCalls[0].envelope.profileId, "prof-ds");
  assert.equal(llmCalls[0].envelope.testOnly, undefined);
  assert.equal(llmCalls[0].envelope.headers.Authorization, undefined);
});

H.test("12. testConnection and listModels({ testOnly: true }) forward testOnly flag while preserving direct fallback", async () => {
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const { store, llm } = ctx.LearnHarness;
  await store.init();

  const captured = [];
  const mockFetch = async (url, init) => {
    captured.push({ url, envelope: JSON.parse(init.body) });
    if (captured.length === 1) {
      return H.jsonResponse({ data: [{ id: "deepseek-chat" }] });
    }
    return H.sseResponse(H.assistantSse({ content: "pong" }));
  };

  const models = await llm.listModels({
    profile: { id: "draft-1", baseUrl: "https://api.deepseek.com/v1" },
    apiKey: "sk-draft",
    testOnly: true,
    fetchImpl: mockFetch
  });
  assert.deepEqual(JSON.parse(JSON.stringify(models)), ["deepseek-chat"]);
  assert.equal(captured[0].url, "/api/llm");
  assert.equal(captured[0].envelope.testOnly, true);
  assert.equal(captured[0].envelope.profileId, "draft-1");
  assert.equal(captured[0].envelope.headers.Authorization, "Bearer sk-draft");

  const conn = await llm.testConnection({
    profile: { id: "draft-1", baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" },
    apiKey: "",
    fetchImpl: mockFetch
  });
  assert.equal(conn.ok, true);
  assert.equal(captured[1].envelope.testOnly, true);
  assert.equal(captured[1].envelope.profileId, "draft-1");
});

H.test("13. /api/llm 403 URL_CHANGED throws LlmError('auth'), while stale token 403 throws LlmError('network')", async () => {
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const { store, llm } = ctx.LearnHarness;
  await store.init();

  await assert.rejects(
    () =>
      llm.chat({
        profile: { id: "p1", baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" },
        apiKey: "",
        messages: [{ role: "user", content: "hi" }],
        fetchImpl: async () =>
          new Response(
            JSON.stringify({ error: { code: "URL_CHANGED", message: "url changed on proxy" } }),
            { status: 403, headers: { "X-LH-Error": "bridge" } }
          )
      }),
    (err) => err instanceof llm.LlmError && err.kind === "auth" && err.status === 403 && /重绑/.test(err.message)
  );

  await assert.rejects(
    () =>
      llm.chat({
        profile: { id: "p1", baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" },
        apiKey: "",
        messages: [{ role: "user", content: "hi" }],
        fetchImpl: async () =>
          new Response(
            JSON.stringify({ error: { code: "FORBIDDEN", message: "bad token" } }),
            { status: 403, headers: { "X-LH-Error": "bridge" } }
          )
      }),
    (err) => err instanceof llm.LlmError && err.kind === "network" && err.status === 403 && /刷新/.test(err.message)
  );
});

H.test("14. runVerify: missing token, success payload, 403 SANDBOX_DISABLED, and AbortController abort", async () => {
  // Missing token -> LlmError('network')
  const noTokCtx = makeProxyCtx({
    token: null,
    proxyVer: null,
    extra: { location: { protocol: "file:", hostname: "" } }
  });
  await assert.rejects(
    () => noTokCtx.LearnHarness.llm.runVerify({ language: "python", code: "print(42)" }),
    (err) => err instanceof noTokCtx.LearnHarness.llm.LlmError && err.kind === "network"
  );

  // Connected proxy
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const { store, llm } = ctx.LearnHarness;
  await store.init();

  const expected = {
    ok: true,
    language: "c",
    stage: "run",
    exitCode: 0,
    stdout: "42\n",
    stderr: "",
    timedOut: false,
    truncated: false,
    durationMs: 35
  };
  let runCall = null;
  const res = await llm.runVerify({
    language: "c",
    code: "#include <stdio.h>\nint main(){printf(\"42\\n\");}",
    stdin: "1 2",
    fetchImpl: async (url, init) => {
      runCall = { url, init, body: JSON.parse(init.body) };
      return H.jsonResponse(expected);
    }
  });
  assert.equal(runCall.url, "/api/run");
  assert.equal(runCall.init.method, "POST");
  assert.equal(runCall.init.headers["X-LH-Token"], "v3-token-abc");
  assert.equal(runCall.body.language, "c");
  assert.equal(runCall.body.stdin, "1 2");
  assert.deepEqual(JSON.parse(JSON.stringify(res)), expected);

  // 403 SANDBOX_DISABLED
  await assert.rejects(
    () =>
      llm.runVerify({
        language: "python",
        code: "print(1)",
        fetchImpl: async () =>
          H.jsonResponse(
            { error: { code: "SANDBOX_DISABLED", message: "复算沙盒未开启，请在 AI 设置中显式开启" } },
            403
          )
      }),
    (err) => err instanceof llm.LlmError && err.status === 403 && /复算沙盒未开启/.test(err.message)
  );

  // 403 generic bridge token error
  await assert.rejects(
    () =>
      llm.runVerify({
        language: "python",
        code: "print(1)",
        fetchImpl: async () =>
          H.jsonResponse({ error: { code: "FORBIDDEN", message: "bad token" } }, 403)
      }),
    (err) => err instanceof llm.LlmError && err.kind === "network" && err.status === 403
  );

  // AbortController already aborted
  const ac = new AbortController();
  ac.abort();
  await assert.rejects(
    () => llm.runVerify({ language: "python", code: "print(1)", signal: ac.signal }),
    (err) => err instanceof llm.LlmError && err.kind === "aborted"
  );
});

H.test("15. rawEndpoint /chat/completions listModels & empty baseUrl setKey in proxy mode", async () => {
  const srv = createFakeProxyServer();
  const ctx = makeProxyCtx({ fetchImpl: srv.fetchImpl });
  const { store, llm } = ctx.LearnHarness;
  await store.init();

  const p = store.getActiveProfile();
  // Empty baseUrl setKey stores boundUrl="" without failing, and becomes url_changed once baseUrl is filled
  await store.saveProfile({ id: p.id, baseUrl: "", model: "gpt-4o-mini" });
  await store.setKey(p.id, "sk-early-key");
  assert.equal(store.hasProxyKey(p.id), true);
  assert.equal(srv.auth.get(p.id).boundUrl, "");
  assert.equal(store.isReady().ok, false);

  // Fill /chat/completions rawEndpoint URL -> url_changed until confirmKeyRebind
  const rawBase = "https://relay.example.com/custom/v1/chat/completions";
  await store.saveProfile({ id: p.id, baseUrl: rawBase, rawEndpoint: true, model: "gpt-4o-mini" });
  assert.equal(store.keyStatus(p.id), "url_changed");
  assert.equal(store.isReady().ok, false);

  await store.confirmKeyRebind(p.id);
  assert.equal(store.keyStatus(p.id), "ok");
  assert.equal(store.isReady().ok, true);
  assert.equal(srv.auth.get(p.id).boundUrl, rawBase);

  const calls = [];
  const models = await llm.listModels({
    profile: store.getActiveProfile(),
    apiKey: "",
    fetchImpl: async (url, init) => {
      calls.push({ url, envelope: JSON.parse(init.body) });
      return H.jsonResponse({ data: [{ id: "gpt-4o-mini" }] });
    }
  });
  assert.deepEqual(JSON.parse(JSON.stringify(models)), ["gpt-4o-mini"]);
  assert.equal(calls[0].envelope.method, "GET");
  assert.equal(calls[0].envelope.url, "https://relay.example.com/custom/v1/models");
  assert.equal(calls[0].envelope.profileId, p.id);
  assert.equal(calls[0].envelope.headers.Authorization, undefined);
});

H.test("16. BroadcastChannel settings sync in proxy mode uses /api/store/settings/settings instead of full snapshot", async () => {
  if (typeof BroadcastChannel === "undefined") {
    console.log("SKIP BroadcastChannel settings sync (BroadcastChannel unavailable)");
    return;
  }
  const srv = createFakeProxyServer();
  const ctxA = makeProxyCtx({ fetchImpl: srv.fetchImpl, extra: { BroadcastChannel } });
  const ctxB = makeProxyCtx({ fetchImpl: srv.fetchImpl, extra: { BroadcastChannel } });
  const sA = ctxA.LearnHarness.store;
  const sB = ctxB.LearnHarness.store;

  await sA.init();
  await sB.init();
  const initialSnapshotGets = srv.requests.filter((r) => r.url === "/api/store" && r.method === "GET").length;

  await sA.updateSettings({ contextBudget: 24000 });
  await new Promise((r) => setTimeout(r, 40));

  assert.equal(sB.getSettings().contextBudget, 24000);
  const afterSnapshotGets = srv.requests.filter((r) => r.url === "/api/store" && r.method === "GET").length;
  const settingsEntityGets = srv.requests.filter(
    (r) => r.url === "/api/store/settings/settings" && r.method === "GET"
  ).length;
  assert.equal(afterSnapshotGets, initialSnapshotGets);
  assert.ok(settingsEntityGets >= 1);
});

H.test("17. getProxyToken accepts LAN IPv4/IPv6 ULA/link-local/.local/single-label and rejects public/metadata/https/file hosts", async () => {
  const allowedHosts = [
    "127.0.0.1",
    "127.0.1.1",
    "localhost",
    "[::1]",
    "192.168.1.50",
    "192.168.6.134",
    "10.0.0.1",
    "10.255.255.254",
    "172.16.0.1",
    "172.31.255.254",
    "[fd00::1]",
    "[fc00:1234::abcd]",
    "[fe80::1]",
    "[fe80::1%25en0]",
    "[::ffff:192.168.1.5]",
    "my-pc.local",
    "study-host"
  ];
  for (const host of allowedHosts) {
    const ctx = makeProxyCtx({ hostname: host, token: "lan-tok-" + host });
    assert.equal(ctx.LearnHarness.store.getProxyToken(), "lan-tok-" + host, `expected token on ${host}`);
    assert.equal(ctx.LearnHarness.store.isLocalOrLanHost(host), true, `expected isLocalOrLanHost(${host})`);
  }

  const rejectedHosts = [
    "",
    "example.com",
    "coursehub.github.io",
    "localhost.attacker.example",
    "my-pc.local.attacker.example",
    "192.168.1.1.nip.io",
    "172.15.255.255",
    "172.32.0.1",
    "192.167.1.1",
    "192.169.1.1",
    "169.254.169.254",
    "0.0.0.0",
    "8.8.8.8",
    "127.256.0.1",
    "[2001:4860:4860::8888]",
    "[fd00:ec2::254]",
    "[fec0::1]",
    "[::ffff:8.8.8.8]",
    ".local",
    "2130706433",
    "0x7f000001"
  ];
  for (const host of rejectedHosts) {
    const ctx = makeProxyCtx({ hostname: host, token: "should-not-leak" });
    assert.equal(ctx.LearnHarness.store.getProxyToken(), "", `expected empty token on ${host}`);
    assert.equal(ctx.LearnHarness.store.isLocalOrLanHost(host), false, `expected !isLocalOrLanHost(${host})`);
  }

  // https:// on LAN IP is rejected (harness server is http-only)
  const httpsLanCtx = makeProxyCtx({
    extra: { location: { protocol: "https:", hostname: "192.168.1.50" } }
  });
  assert.equal(httpsLanCtx.LearnHarness.store.getProxyToken(), "");

  // ordinary static HTTP on LAN IP without v3 meta -> empty token (no broken API calls)
  const staticLanCtx = makeProxyCtx({
    hostname: "192.168.1.50",
    token: null,
    proxyVer: null
  });
  assert.equal(staticLanCtx.LearnHarness.store.getProxyToken(), "");
});

H.test("18. LAN client end-to-end: proxy store persistence, /api/llm routing for host Ollama + remote API + LAN gateway, and fetchNetworkInfo", async () => {
  const srv = createFakeProxyServer({
    settings: [
      {
        id: "settings",
        value: {
          version: 1,
          activeProfileId: "p-ollama",
          profiles: [
            {
              id: "p-ollama",
              name: "Host Ollama",
              presetId: "ollama",
              baseUrl: "http://127.0.0.1:11434/v1",
              model: "qwen2.5",
              keyless: true
            },
            {
              id: "p-remote",
              name: "DeepSeek",
              presetId: "deepseek",
              baseUrl: "https://api.deepseek.com/v1",
              model: "deepseek-chat",
              keyless: false
            },
            {
              id: "p-lan-ollama",
              name: "LAN Ollama",
              presetId: "ollama",
              baseUrl: "http://192.168.6.50:11434/v1",
              model: "llama3",
              keyless: true
            }
          ],
          contextBudget: 16000
        }
      }
    ],
    chats: [
      {
        id: "pc-chat-1",
        value: {
          id: "pc-chat-1",
          version: 1,
          revision: 1,
          courseId: "j1ac",
          kind: "teach",
          goal: "Synced from PC",
          messages: [],
          createdAt: 100,
          updatedAt: 200
        }
      }
    ],
    auth: {
      "p-remote": { key: "sk-host-secret", boundUrl: "https://api.deepseek.com/v1" }
    }
  });

  const wrappedFetch = async (url, init) => {
    if (String(url) === "/api/health") {
      return H.jsonResponse({
        ok: true,
        version: 3,
        proxy: true,
        network: { mode: "lan" },
        sandbox: { enabled: true, toolchains: { c: true, cpp: true, python: true, sympy: false } },
        storage: { persistent: true, backend: "proxy" }
      });
    }
    if (String(url) === "/api/network-info") {
      assert.equal(init.headers["X-LH-Token"], "lan-phone-token");
      return H.jsonResponse({
        ok: true,
        mode: "lan",
        bindHost: "0.0.0.0",
        port: 8765,
        localUrl: "http://127.0.0.1:8765",
        lanUrls: ["http://192.168.6.134:8765"],
        primaryLanUrl: "http://192.168.6.134:8765",
        hostname: "study-pc",
        mdnsUrl: "http://study-pc.local:8765"
      });
    }
    return srv.fetchImpl(url, init);
  };

  const ctx = makeProxyCtx({
    hostname: "192.168.6.134",
    token: "lan-phone-token",
    fetchImpl: wrappedFetch
  });
  const { store, llm } = ctx.LearnHarness;
  await store.init();

  assert.equal(store.isProxyMode(), true);
  assert.equal(store.getStorageStatus().backendType, "proxy");
  assert.equal(store.getChat("pc-chat-1").goal, "Synced from PC");
  assert.equal(store.getServerHealth().network.mode, "lan");

  // Phone writes new chat -> persisted to host PC via /api/store
  const phoneChat = await store.createChat({ courseId: "j1ac", kind: "teach", goal: "Created on phone" });
  assert.ok(srv.collections.chats.some((r) => r.id === phoneChat.id && r.value.goal === "Created on phone"));

  // Phone calls host PC's Ollama (127.0.0.1:11434) and remote DeepSeek through /api/llm
  const llmCalls = [];
  const llmFetch = async (url, init) => {
    llmCalls.push({ url, token: init.headers["X-LH-Token"], env: JSON.parse(init.body) });
    return H.sseResponse(H.assistantSse({ content: "ok" }));
  };
  await llm.chat({
    profile: store.getSettings().profiles[0],
    apiKey: "",
    messages: [{ role: "user", content: "q1" }],
    fetchImpl: llmFetch
  });
  await llm.chat({
    profile: store.getSettings().profiles[1],
    apiKey: store.getKey("p-remote"),
    messages: [{ role: "user", content: "q2" }],
    fetchImpl: llmFetch
  });
  await llm.chat({
    profile: store.getSettings().profiles[2],
    apiKey: "",
    messages: [{ role: "user", content: "q3" }],
    fetchImpl: llmFetch
  });
  assert.equal(llmCalls.length, 3);
  assert.equal(llmCalls[0].url, "/api/llm");
  assert.equal(llmCalls[0].token, "lan-phone-token");
  assert.equal(llmCalls[0].env.url, "http://127.0.0.1:11434/v1/chat/completions");
  assert.equal(llmCalls[1].url, "/api/llm");
  assert.equal(llmCalls[1].env.url, "https://api.deepseek.com/v1/chat/completions");
  assert.equal(llmCalls[1].env.profileId, "p-remote");
  assert.equal(llmCalls[1].env.headers.Authorization, undefined);
  assert.equal(llmCalls[2].url, "/api/llm");
  assert.equal(llmCalls[2].env.url, "http://192.168.6.50:11434/v1/chat/completions");

  // fetchNetworkInfo returns normalized server LAN info and degrades to null when unavailable
  const netInfo = await store.fetchNetworkInfo();
  assert.equal(netInfo.mode, "lan");
  assert.equal(netInfo.primaryLanUrl, "http://192.168.6.134:8765");
  assert.equal(netInfo.lanUrls[0], "http://192.168.6.134:8765");
  assert.equal(netInfo.mdnsUrl, "http://study-pc.local:8765");

  const offlineCtx = makeProxyCtx({
    token: null,
    proxyVer: null,
    extra: { location: { protocol: "file:", hostname: "" } }
  });
  assert.equal(await offlineCtx.LearnHarness.store.fetchNetworkInfo(), null);
});

H.run();

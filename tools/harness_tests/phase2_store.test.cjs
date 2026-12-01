"use strict";
const H = require("./_load.cjs");
const assert = H.assert;

function makeStoreCtx(extra) {
  const ctx = H.createContext(
    Object.assign(
      {
        LearnHarness: {
          prompts: {
            DEFAULTS: {
              teacher: { system: "DEFAULT_TEACHER_PROMPT" },
              prober: { system: "DEFAULT_PROBER_PROMPT" },
              practitioner: { system: "DEFAULT_PRACTITIONER_PROMPT" },
              extractor: { system: "DEFAULT_EXTRACTOR_PROMPT" }
            }
          }
        }
      },
      extra || {}
    )
  );
  H.loadModules(ctx, ["store"]);
  return ctx;
}

function deepContainsString(obj, needle) {
  if (typeof obj === "string") return obj.includes(needle);
  if (Array.isArray(obj)) return obj.some((x) => deepContainsString(x, needle));
  if (obj && typeof obj === "object") {
    for (const k of Object.keys(obj)) {
      if (k.includes(needle) || deepContainsString(obj[k], needle)) return true;
    }
  }
  return false;
}

H.test("IDB v1 -> v2 upgrade preserves all legacy data and supports new stores", async () => {
  const fidb = H.tryRequire("fake-indexeddb");
  if (!fidb) {
    console.log("SKIP IDB v1 -> v2 upgrade (fake-indexeddb not installed)");
    return;
  }

  const dbName = "lh-upgrade-v1-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
  const v1Stores = ["settings", "chats", "cardThreads", "evidence", "auth", "prompts"];

  // Seed a v1 database manually with Phase 1 schema (no propositions/candidates/tombstones, no revision on chat)
  await new Promise((resolve, reject) => {
    const req = fidb.indexedDB.open(dbName, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const s of v1Stores) {
        if (!db.objectStoreNames.contains(s)) db.createObjectStore(s);
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction(v1Stores, "readwrite");
      tx.objectStore("settings").put(
        {
          version: 1,
          activeProfileId: "p-v1",
          profiles: [
            {
              id: "p-v1",
              name: "Legacy",
              presetId: "deepseek",
              baseUrl: "https://api.deepseek.com/v1",
              model: "deepseek-chat",
              keyless: false
            }
          ],
          contextBudget: 12000
        },
        "settings"
      );
      tx.objectStore("auth").put(
        { key: "sk-v1-secret", boundUrl: "https://api.deepseek.com/v1", remember: true },
        "p-v1"
      );
      tx.objectStore("chats").put(
        {
          id: "chat-v1",
          version: 1,
          courseId: "j1ac",
          chapterKey: "ch1",
          kind: "teach",
          phase: "teach",
          goal: "Legacy Goal",
          messages: [{ id: "m1", role: "user", content: "hello", createdAt: 100 }],
          createdAt: 100,
          updatedAt: 200
        },
        "chat-v1"
      );
      tx.objectStore("evidence").put(
        {
          id: "ev-v1",
          courseId: "j1ac",
          nodeRef: "n-legacy",
          chatId: "chat-v1",
          kind: "check",
          outcome: "pass",
          confidence: 85,
          at: 150
        },
        "ev-v1"
      );
      tx.objectStore("cardThreads").put(
        { key: "ct-v1", courseId: "j1ac", title: "Card", messages: [], updatedAt: 120 },
        "ct-v1"
      );
      tx.objectStore("prompts").put({ id: "teacher", text: "LEGACY_PROMPT", updatedAt: 130 }, "teacher");
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => reject(tx.error);
    };
    req.onerror = () => reject(req.error);
  });

  // Open via Phase 2 store (upgrades to v2)
  const ctx = makeStoreCtx({ indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange });
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createIdbBackend(dbName) });

  assert.equal(store.getStorageStatus().persistent, true);
  assert.equal(store.getSettings().contextBudget, 12000);
  assert.equal(store.getKey("p-v1"), "sk-v1-secret");
  assert.equal(store.deriveState("j1ac", "n-legacy"), "held");
  assert.equal(store.getCardThread("ct-v1").title, "Card");
  assert.equal(store.getPrompt("teacher"), "LEGACY_PROMPT");

  // Legacy chat preserved and editable
  const legacyChat = store.getChat("chat-v1");
  assert.equal(legacyChat.goal, "Legacy Goal");
  legacyChat.messages.push({ id: "m2", role: "assistant", content: "v2 reply", createdAt: 300 });
  await store.saveChat(legacyChat);
  assert.equal(legacyChat.revision, 1);

  // New Phase 2 stores work and persist across re-init
  const prop = await store.saveProposition({
    id: "prop-after-upgrade",
    courseId: "j1ac",
    title: "Bezout",
    statement: "gcd(a,b) = ax + by",
    premises: [],
    reasoning: "Euclidean algorithm",
    sourceChatIds: ["chat-v1"]
  });
  const cand = await store.saveCandidate({
    id: "cand-after-upgrade",
    courseId: "j1ac",
    chatId: "chat-v1",
    title: "Candidate 1",
    statement: "Statement 1",
    premises: [prop.id],
    status: "pending"
  });

  const ctx2 = makeStoreCtx({ indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange });
  const store2 = ctx2.LearnHarness.store;
  await store2.init({ backend: store2.createIdbBackend(dbName) });
  assert.equal(store2.getChat("chat-v1").messages.length, 2);
  assert.equal(store2.getProposition(prop.id).title, "Bezout");
  assert.equal(store2.getCandidate(cand.id).premises[0], prop.id);
});

H.test("transient init failure allows retry and getStorageStatus distinguishes persistent vs memory degraded", async () => {
  // 1. Transient init failure then recovery
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const mem = store.createMemoryBackend();
  let failOnce = true;
  const flakyBackend = {
    async getAll(col) {
      if (failOnce) throw new Error("Transient IDB failure");
      return mem.getAll(col);
    },
    put: (col, id, val) => mem.put(col, id, val),
    delete: (col, id) => mem.delete(col, id)
  };

  await assert.rejects(() => store.init({ backend: flakyBackend }), /Transient IDB failure/);
  const stFail = store.getStorageStatus();
  assert.equal(stFail.initialized, false);
  assert.equal(stFail.initializing, false);
  assert.ok(stFail.lastInitError.includes("Transient IDB failure"));

  failOnce = false;
  await store.init({ backend: flakyBackend });
  const stOk = store.getStorageStatus();
  assert.equal(stOk.initialized, true);
  assert.equal(stOk.lastInitError, null);

  // 2. Fallback to memory when indexedDB is unavailable -> degraded: true, persistent: false
  const ctxDegraded = makeStoreCtx({ indexedDB: undefined });
  const sDegraded = ctxDegraded.LearnHarness.store;
  await sDegraded.init();
  const stDeg = sDegraded.getStorageStatus();
  assert.equal(stDeg.initialized, true);
  assert.equal(stDeg.persistent, false);
  assert.equal(stDeg.degraded, true);
  assert.equal(stDeg.backendType, "memory");
});

H.test("propositions and candidates: CRUD, DAG acyclicity, course isolation, no personal mastery fields, anti-proto-pollution", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  const chatJ1 = await store.createChat({ courseId: "j1ac", kind: "teach", goal: "GCD" });
  const chatC = await store.createChat({ courseId: "c-lang", kind: "teach", goal: "Pointers" });

  // Strip personal mastery fields and prevent prototype pollution
  const pollutedInput = JSON.parse(
    JSON.stringify({
      id: "p1",
      courseId: "j1ac",
      title: "Base Divisibility",
      statement: "d | a and d | b => d | (a - b)",
      premises: [],
      reasoning: "Linearity",
      sourceChatIds: [chatJ1.id],
      held: true,
      edge: ["x"],
      state: "held",
      confidence: 95
    }).replace("{", '{"__proto__":{"polluted":true},')
  );
  const p1 = await store.saveProposition(pollutedInput);
  assert.equal(({}).polluted, undefined);
  assert.equal("held" in p1, false);
  assert.equal("edge" in p1, false);
  assert.equal("state" in p1, false);
  assert.equal("confidence" in p1, false);

  const p2 = await store.saveProposition({
    id: "p2",
    courseId: "j1ac",
    title: "Step 2",
    statement: "gcd(a,b) = gcd(b, a mod b)",
    premises: ["p1"],
    sourceChatIds: [chatJ1.id]
  });
  const p3 = await store.saveProposition({
    id: "p3",
    courseId: "j1ac",
    title: "Step 3",
    statement: "Euclidean termination",
    premises: ["p1", "p2"] // diamond DAG allowed
  });
  assert.deepEqual(store.getProposition("p3").premises, ["p1", "p2"]);

  // Reject self-reference, unknown premise, and cycle (p1 -> p3 -> p2 -> p1)
  await assert.rejects(() =>
    store.saveProposition({ id: "p-self", courseId: "j1ac", title: "S", statement: "S", premises: ["p-self"] })
  );
  await assert.rejects(() =>
    store.saveProposition({ id: "p-unk", courseId: "j1ac", title: "U", statement: "U", premises: ["does-not-exist"] })
  );
  await assert.rejects(() =>
    store.saveProposition({
      id: "p1",
      courseId: "j1ac",
      title: "Base Divisibility",
      statement: "d | a and d | b => d | (a - b)",
      premises: ["p3"]
    })
  );

  // Cross-course isolation checks
  const pC = await store.saveProposition({
    id: "pc1",
    courseId: "c-lang",
    title: "Pointer dereference",
    statement: "*p reads target"
  });
  await assert.rejects(() =>
    store.saveProposition({
      id: "p-cross-premise",
      courseId: "j1ac",
      title: "Bad",
      statement: "Bad",
      premises: [pC.id]
    })
  );
  await assert.rejects(() =>
    store.saveProposition({
      id: "p-cross-chat",
      courseId: "j1ac",
      title: "Bad Chat",
      statement: "Bad Chat",
      sourceChatIds: [chatC.id]
    })
  );
  await assert.rejects(() =>
    store.saveProposition({
      id: pC.id,
      courseId: "j1ac",
      title: "Hijack",
      statement: "Hijack"
    })
  );

  // Candidates CRUD + cross-course rejection
  const c1 = await store.saveCandidate({
    id: "cand1",
    courseId: "j1ac",
    chatId: chatJ1.id,
    title: "Cand 1",
    statement: "S1",
    premises: ["p1", "cand2"], // forward batch candidate ID allowed
    matchId: "p2",
    identityReason: "Similar to Step 2",
    status: "pending"
  });
  assert.equal(c1.status, "pending");
  assert.equal(store.listCandidates({ courseId: "j1ac", chatId: chatJ1.id, status: "pending" }).length, 1);
  assert.equal(store.listCandidates({ courseId: "c-lang" }).length, 0);

  await assert.rejects(() =>
    store.saveCandidate({
      courseId: "j1ac",
      chatId: chatC.id,
      title: "Cross Chat",
      statement: "S"
    })
  );
  await assert.rejects(() =>
    store.saveCandidate({
      courseId: "j1ac",
      chatId: chatJ1.id,
      title: "Cross Match",
      statement: "S",
      matchId: pC.id
    })
  );
  await assert.rejects(() =>
    store.saveCandidate({
      courseId: "j1ac",
      chatId: chatJ1.id,
      title: "Cross Premise",
      statement: "S",
      premises: [pC.id]
    })
  );
  await assert.rejects(() =>
    store.saveCandidate({
      courseId: "j1ac",
      chatId: chatJ1.id,
      title: "Bad Status",
      statement: "S",
      status: "unknown_status"
    })
  );

  assert.equal(store.listPropositions({ courseId: "j1ac" }).length, 3);
  assert.equal(store.listPropositions({ courseId: "c-lang" }).length, 1);
});

H.test("export/import includes propositions & candidates, strips auth/extraHeaders, supports reverse-order premises, blocks cross-course", async () => {
  const ctx1 = makeStoreCtx();
  const s1 = ctx1.LearnHarness.store;
  await s1.init({ backend: s1.createMemoryBackend() });

  const prof = s1.getActiveProfile();
  await s1.saveProfile({
    id: prof.id,
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat",
    extraHeaders: { "X-Secret": "hdr-leak" }
  });
  await s1.setKey(prof.id, "sk-top-secret-export", { remember: true });

  const chat = await s1.createChat({ courseId: "j1ac", kind: "teach", goal: "G" });
  const pA = await s1.saveProposition({ id: "pa", courseId: "j1ac", title: "A", statement: "SA" });
  const pB = await s1.saveProposition({ id: "pb", courseId: "j1ac", title: "B", statement: "SB", premises: [pA.id] });
  await s1.saveCandidate({
    id: "ca",
    courseId: "j1ac",
    chatId: chat.id,
    title: "C",
    statement: "SC",
    matchId: pB.id,
    status: "pending"
  });

  const bundle = s1.exportBundle();
  assert.equal("auth" in bundle, false);
  assert.equal(deepContainsString(bundle, "sk-top-secret-export"), false);
  assert.equal(deepContainsString(bundle, "hdr-leak"), false);
  assert.equal(bundle.propositions.length, 2);
  assert.equal(bundle.candidates.length, 1);

  // Reverse propositions order so child appears before parent during import
  bundle.propositions = [pB, pA];

  const ctx2 = makeStoreCtx();
  const s2 = ctx2.LearnHarness.store;
  await s2.init({ backend: s2.createMemoryBackend() });
  await s2.importBundle(bundle);

  assert.equal(s2.listPropositions({ courseId: "j1ac" }).length, 2);
  assert.equal(s2.getProposition("pb").premises[0], "pa");
  assert.equal(s2.getCandidate("ca").matchId, "pb");

  // Newer wins on importBundle
  await s2.importBundle({
    propositions: [Object.assign({}, pA, { title: "A-older", updatedAt: pA.updatedAt - 1000 })]
  });
  assert.equal(s2.getProposition("pa").title, "A");
  await s2.importBundle({
    propositions: [Object.assign({}, pA, { title: "A-newer", updatedAt: pA.updatedAt + 1000 })]
  });
  assert.equal(s2.getProposition("pa").title, "A-newer");

  // Reject cross-course import without mutating existing store
  await assert.rejects(() =>
    s2.importBundle({
      propositions: [{ id: "bad-imp", courseId: "c-lang", title: "Bad", statement: "Bad", premises: ["pa"] }]
    })
  );
  assert.equal(s2.getProposition("bad-imp"), null);
});

H.test("tombstones block stale saveChat and saveCandidate across reloads and prevent resurrection", async () => {
  const fidb = H.tryRequire("fake-indexeddb");
  const dbName = "lh-tombstone-" + Date.now();
  const ctx1 = makeStoreCtx(fidb ? { indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange } : {});
  const s1 = ctx1.LearnHarness.store;
  const backend1 = fidb ? s1.createIdbBackend(dbName) : s1.createMemoryBackend();
  await s1.init({ backend: backend1 });

  const chat = await s1.createChat({ courseId: "j1ac", kind: "teach", goal: "ToDelete" });
  const staleChatSnapshot = structuredClone(chat);
  const cand = await s1.saveCandidate({
    id: "cand-del",
    courseId: "j1ac",
    chatId: chat.id,
    title: "Cand",
    statement: "S"
  });
  const staleCand = structuredClone(cand);

  // Export before delete to verify importBundle also respects tombstones
  const preDeleteBundle = s1.exportBundle();

  await s1.deleteChat(chat.id);
  await s1.deleteCandidate(cand.id);
  assert.equal(s1.getChat(chat.id), null);
  assert.equal(s1.getCandidate(cand.id), null);

  // Late async saveChat on in-memory reference (like F06 running agent callback) must reject & NOT resurrect
  chat.messages.push({ id: "late", role: "assistant", content: "zombie", createdAt: Date.now() });
  await assert.rejects(() => s1.saveChat(chat), (err) => err && err.code === "TOMBSTONE");
  assert.equal(s1.getChat(chat.id), null);

  await assert.rejects(() => s1.saveCandidate(staleCand), (err) => err && err.code === "TOMBSTONE");
  assert.equal(s1.getCandidate(cand.id), null);

  // Older exportBundle import does NOT resurrect deleted chat/candidate
  await s1.importBundle(preDeleteBundle);
  assert.equal(s1.getChat(chat.id), null);
  assert.equal(s1.getCandidate(cand.id), null);

  // Re-init fresh context from persisted backend still enforces tombstone
  if (fidb) {
    const ctx2 = makeStoreCtx({ indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange });
    const s2 = ctx2.LearnHarness.store;
    await s2.init({ backend: s2.createIdbBackend(dbName) });
    assert.equal(s2.getChat(chat.id), null);
    await assert.rejects(() => s2.saveChat(staleChatSnapshot), (err) => err && err.code === "TOMBSTONE");
    assert.equal(s2.getChat(chat.id), null);
  }
});

H.test("cross-context stale write rejection via real IDB transaction CAS (F03)", async () => {
  const fidb = H.tryRequire("fake-indexeddb");
  if (!fidb) {
    console.log("SKIP cross-context IDB CAS (fake-indexeddb not installed)");
    return;
  }

  const dbName = "lh-cas-idb-" + Date.now();
  const ctxA = makeStoreCtx({ indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange, BroadcastChannel });
  const ctxB = makeStoreCtx({ indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange, BroadcastChannel });
  const sA = ctxA.LearnHarness.store;
  const sB = ctxB.LearnHarness.store;

  await sA.init({ backend: sA.createIdbBackend(dbName) });
  const chatA = await sA.createChat({ courseId: "j1ac", kind: "teach", goal: "Shared" });

  // Context B initializes and obtains a reference to the chat at revision 1
  await sB.init({ backend: sB.createIdbBackend(dbName) });
  const staleRefB = sB.getChat(chatA.id);
  assert.equal(staleRefB.revision, 1);

  // Context A writes "A edit" -> revision 2
  chatA.messages.push({ id: "ma", role: "user", content: "A edit", createdAt: Date.now() });
  await sA.saveChat(chatA);
  assert.equal(chatA.revision, 2);

  // Wait for BroadcastChannel sync to update B's cache
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(sB.getChat(chatA.id).messages[0].content, "A edit");

  // Context B mutates its old stale reference and attempts saveChat -> MUST reject and NOT overwrite A edit
  staleRefB.messages.push({ id: "mb", role: "user", content: "B edit", createdAt: Date.now() });
  await assert.rejects(() => sB.saveChat(staleRefB), (err) => err && err.code === "CONFLICT");
  assert.equal(staleRefB.revision, 1);
  assert.equal(sB.getChat(chatA.id).messages.length, 1);
  assert.equal(sB.getChat(chatA.id).messages[0].content, "A edit");

  // Also test WITHOUT BroadcastChannel (pure IDB transaction CAS across contexts)
  const ctxC = makeStoreCtx({ indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange });
  const sC = ctxC.LearnHarness.store;
  await sC.init({ backend: sC.createIdbBackend(dbName) });
  const staleRefC = sC.getChat(chatA.id); // rev 2
  assert.equal(staleRefC.revision, 2);

  chatA.messages.push({ id: "ma2", role: "assistant", content: "A edit 2", createdAt: Date.now() });
  await sA.saveChat(chatA); // rev 3

  staleRefC.messages.push({ id: "mc", role: "user", content: "C stale", createdAt: Date.now() });
  await assert.rejects(() => sC.saveChat(staleRefC), (err) => err && err.code === "CONFLICT");
  assert.equal(sC.getChat(chatA.id).messages.length, 2);
  assert.equal(sC.getChat(chatA.id).messages[1].content, "A edit 2");

  // Same-object live reference sequential writes still work for agent.js
  chatA.messages.push({ id: "ma3", role: "user", content: "A edit 3", createdAt: Date.now() });
  await sA.saveChat(chatA);
  assert.equal(chatA.revision, 4);
  assert.equal(sA.getChat(chatA.id), chatA);
});

H.test("custom backend compatibility: minimal {getAll,put,delete} supports CAS, tombstones, and missing tombstone collection", async () => {
  const storeMap = new Map();
  for (const c of ["settings", "chats", "cardThreads", "evidence", "auth", "prompts", "propositions", "candidates"]) {
    storeMap.set(c, new Map());
  }
  // Strict custom backend that only knows the 8 data collections (throws on "tombstones")
  const strictCustomBackend = {
    async getAll(col) {
      if (!storeMap.has(col)) throw new Error("Unknown collection: " + col);
      return Array.from(storeMap.get(col).entries()).map(([id, value]) => ({ id, value: structuredClone(value) }));
    },
    async put(col, id, value) {
      if (!storeMap.has(col)) throw new Error("Unknown collection: " + col);
      storeMap.get(col).set(String(id), structuredClone(value));
    },
    async delete(col, id) {
      if (!storeMap.has(col)) throw new Error("Unknown collection: " + col);
      storeMap.get(col).delete(String(id));
    }
  };

  const ctxA = makeStoreCtx();
  const ctxB = makeStoreCtx();
  const sA = ctxA.LearnHarness.store;
  const sB = ctxB.LearnHarness.store;

  await sA.init({ backend: strictCustomBackend });
  const cA = await sA.createChat({ courseId: "j1ac", kind: "teach", goal: "Custom" });

  await sB.init({ backend: strictCustomBackend });
  const cB = sB.getChat(cA.id);

  cA.goal = "Updated A";
  await sA.saveChat(cA);

  cB.goal = "Stale B";
  await assert.rejects(() => sB.saveChat(cB), (err) => err && err.code === "CONFLICT");
  assert.equal(sB.getChat(cA.id).goal, "Updated A");

  await sA.deleteChat(cA.id);
  await assert.rejects(() => sA.saveChat(cA), (err) => err && err.code === "TOMBSTONE");
});

H.test("setKeyRemembered migrates key without re-entering and preserves URL binding (F07)", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  const id = store.getActiveProfile().id;
  await store.saveProfile({ id, baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" });
  await store.setKey(id, "sk-remember-toggle", { remember: true });
  assert.equal(store.isKeyRemembered(id), true);
  assert.equal((await backend.getAll("auth")).length, 1);

  // Uncheck "remember" without passing key string again
  await store.setKeyRemembered(id, false);
  assert.equal(store.isKeyRemembered(id), false);
  assert.equal((await backend.getAll("auth")).length, 0);
  assert.ok(ctx.sessionStorage._map.has("lh:auth:" + id));
  assert.equal(store.getKey(id), "sk-remember-toggle");

  // Re-check "remember"
  await store.setKeyRemembered(id, true);
  assert.equal(store.isKeyRemembered(id), true);
  assert.equal((await backend.getAll("auth")).length, 1);
  assert.equal(ctx.sessionStorage._map.has("lh:auth:" + id), false);

  // URL changed: setKeyRemembered(false) must migrate key to session WITHOUT clearing url_changed guard
  await store.saveProfile({ id, baseUrl: "https://changed.example.com/v1" });
  assert.equal(store.keyStatus(id), "url_changed");
  await store.setKeyRemembered(id, false);
  assert.equal(store.isKeyRemembered(id), false);
  assert.equal(store.keyStatus(id), "url_changed");
  assert.equal(store.getKey(id), "");

  await store.confirmKeyRebind(id);
  assert.equal(store.keyStatus(id), "ok");
  assert.equal(store.getKey(id), "sk-remember-toggle");

  // Compatibility with UI calling setKey(id, getKey(id), { remember })
  await store.setKeyRemembered(id, true);
  await store.setKey(id, store.getKey(id), { remember: false });
  assert.equal(store.isKeyRemembered(id), false);
  assert.equal(store.getKey(id), "sk-remember-toggle");
});

H.test("BroadcastChannel syncs propositions, candidates, and deletes across tabs", async () => {
  if (typeof BroadcastChannel === "undefined") {
    console.log("SKIP BroadcastChannel propositions sync (BroadcastChannel unavailable)");
    return;
  }
  const ctxA = makeStoreCtx({ BroadcastChannel });
  const ctxB = makeStoreCtx({ BroadcastChannel });
  const sA = ctxA.LearnHarness.store;
  const sB = ctxB.LearnHarness.store;
  const shared = sA.createMemoryBackend();

  await sA.init({ backend: shared });
  await sB.init({ backend: shared });

  const eventsB = [];
  sB.subscribe((e) => eventsB.push(e));

  const chat = await sA.createChat({ courseId: "j1ac", kind: "teach", goal: "Sync" });
  const prop = await sA.saveProposition({ id: "p-sync", courseId: "j1ac", title: "SyncP", statement: "S" });
  const cand = await sA.saveCandidate({
    id: "c-sync",
    courseId: "j1ac",
    chatId: chat.id,
    title: "SyncC",
    statement: "S"
  });

  await new Promise((r) => setTimeout(r, 30));
  assert.equal(sB.getProposition(prop.id).title, "SyncP");
  assert.equal(sB.getCandidate(cand.id).title, "SyncC");
  assert.ok(eventsB.some((e) => e.topic === "propositions" && e.id === prop.id));
  assert.ok(eventsB.some((e) => e.topic === "candidates" && e.id === cand.id));

  await sA.deleteCandidate(cand.id);
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(sB.getCandidate(cand.id), null);
});

H.run();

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
              prober: { system: "DEFAULT_PROBER_PROMPT" }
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

H.test("init is idempotent and creates default custom profile", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });
  await store.init({ backend }); // idempotent

  const settings = store.getSettings();
  assert.equal(settings.version, 1);
  assert.equal(settings.contextBudget, 16000);
  assert.equal(settings.profiles.length, 1);

  const active = store.getActiveProfile();
  assert.equal(active.id, settings.activeProfileId);
  assert.equal(active.presetId, "custom");
  assert.equal(active.baseUrl, "");
  assert.equal(active.model, "");
  assert.equal(active.keyless, false);
});

H.test("PRESETS contains required providers and keyless flags", () => {
  const ctx = makeStoreCtx();
  const presets = ctx.LearnHarness.store.PRESETS;
  const byId = new Map(presets.map((p) => [p.id, p]));
  for (const id of ["custom", "deepseek", "siliconflow", "openrouter", "dashscope", "ollama", "lmstudio"]) {
    assert.ok(byId.has(id), "missing preset " + id);
    const p = byId.get(id);
    assert.ok(typeof p.nameZh === "string" && p.nameZh.length > 0);
    assert.ok(typeof p.nameEn === "string" && p.nameEn.length > 0);
  }
  assert.equal(byId.get("deepseek").baseUrl, "https://api.deepseek.com/v1");
  assert.equal(byId.get("deepseek").model, "deepseek-chat");
  assert.equal(byId.get("ollama").keyless, true);
  assert.equal(byId.get("lmstudio").keyless, true);
  assert.equal(byId.get("custom").keyless, false);
});

H.test("profile save, active switching, updateSettings, and deleteProfile", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  const firstId = store.getActiveProfile().id;
  await assert.rejects(() => store.deleteProfile(firstId));

  await store.saveProfile({
    id: "p2",
    name: "DS",
    presetId: "deepseek",
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat"
  });
  assert.equal(store.getActiveProfile().id, "p2");
  assert.equal(store.getSettings().profiles.length, 2);

  await store.updateSettings({ contextBudget: 8000 });
  assert.equal(store.getSettings().contextBudget, 8000);

  await store.deleteProfile("p2");
  assert.equal(store.getSettings().profiles.length, 1);
  assert.equal(store.getActiveProfile().id, firstId);
});

H.test("security: remember:false uses sessionStorage only, not localStorage or auth backend", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  const p = store.getActiveProfile();
  await store.saveProfile({ id: p.id, baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" });
  await store.setKey(p.id, "sk-session-secret-123", { remember: false });

  assert.equal(store.getKey(p.id), "sk-session-secret-123");
  assert.equal(store.keyStatus(p.id), "ok");
  assert.ok(ctx.sessionStorage._map.has("lh:auth:" + p.id));
  assert.equal(ctx.localStorage._map.size, 0);
  const authRows = await backend.getAll("auth");
  assert.equal(authRows.length, 0);
});

H.test("security: sessionStorage unavailable/throws falls back to in-module Map", async () => {
  const brokenStorage = {
    getItem() { throw new Error("SecurityError"); },
    setItem() { throw new Error("SecurityError"); },
    removeItem() { throw new Error("SecurityError"); }
  };
  const ctx = makeStoreCtx({ sessionStorage: brokenStorage });
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  const p = store.getActiveProfile();
  await store.saveProfile({ id: p.id, baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" });
  await store.setKey(p.id, "sk-map-fallback-999", { remember: false });

  assert.equal(store.getKey(p.id), "sk-map-fallback-999");
  assert.equal(store.keyStatus(p.id), "ok");
  assert.equal((await backend.getAll("auth")).length, 0);
});

H.test("security: switching remember true<->false moves key cleanly between sessionStorage and auth", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  const p = store.getActiveProfile();
  await store.saveProfile({ id: p.id, baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" });

  await store.setKey(p.id, "sk-switch-111", { remember: false });
  assert.ok(ctx.sessionStorage._map.has("lh:auth:" + p.id));
  assert.equal((await backend.getAll("auth")).length, 0);

  // false -> true
  await store.setKey(p.id, "sk-switch-111", { remember: true });
  assert.equal(ctx.sessionStorage._map.has("lh:auth:" + p.id), false);
  const authRows1 = await backend.getAll("auth");
  assert.equal(authRows1.length, 1);
  assert.equal(authRows1[0].value.key, "sk-switch-111");

  // true -> false
  await store.setKey(p.id, "sk-switch-111", { remember: false });
  assert.ok(ctx.sessionStorage._map.has("lh:auth:" + p.id));
  const authRows2 = await backend.getAll("auth");
  assert.equal(authRows2.length, 0);
});

H.test("security: URL binding, normalization, url_changed, confirmKeyRebind, and deleteProfile forgets key", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  await store.saveProfile({
    id: "p-bind",
    baseUrl: "HTTPS://Api.DeepSeek.COM/v1///",
    model: "deepseek-chat"
  });
  await store.setKey("p-bind", "sk-bound-777", { remember: true });
  assert.equal(store.keyStatus("p-bind"), "ok");
  assert.equal(store.getKey("p-bind"), "sk-bound-777");

  // Equivalent normalized URL should still be ok
  await store.saveProfile({ id: "p-bind", baseUrl: "https://api.deepseek.com/v1" });
  assert.equal(store.keyStatus("p-bind"), "ok");
  assert.equal(store.getKey("p-bind"), "sk-bound-777");

  // Different URL -> url_changed, getKey returns ""
  await store.saveProfile({ id: "p-bind", baseUrl: "https://evil.example.com/v1" });
  assert.equal(store.keyStatus("p-bind"), "url_changed");
  assert.equal(store.getKey("p-bind"), "");

  // confirmKeyRebind restores access
  await store.confirmKeyRebind("p-bind");
  assert.equal(store.keyStatus("p-bind"), "ok");
  assert.equal(store.getKey("p-bind"), "sk-bound-777");

  // deleteProfile forgets key
  await store.deleteProfile("p-bind");
  assert.equal((await backend.getAll("auth")).length, 0);
  assert.equal(ctx.sessionStorage._map.has("lh:auth:p-bind"), false);
});

H.test("keyStatus transitions and isReady reasons", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  let r = store.isReady();
  assert.equal(r.ok, false);
  assert.ok(r.reason.includes("Base URL"));

  const id = store.getActiveProfile().id;
  await store.saveProfile({ id, baseUrl: "https://api.deepseek.com/v1" });
  r = store.isReady();
  assert.equal(r.ok, false);
  assert.ok(r.reason.includes("Model"));

  await store.saveProfile({ id, model: "deepseek-chat" });
  assert.equal(store.keyStatus(id), "missing");
  r = store.isReady();
  assert.equal(r.ok, false);
  assert.ok(r.reason.includes("API Key"));

  await store.setKey(id, "sk-ready-1", { remember: false });
  assert.equal(store.keyStatus(id), "ok");
  assert.equal(store.isReady().ok, true);

  await store.saveProfile({ id, baseUrl: "https://other.example.com/v1" });
  assert.equal(store.keyStatus(id), "url_changed");
  r = store.isReady();
  assert.equal(r.ok, false);
  assert.ok(r.reason.length > 0);

  await store.saveProfile({ id, keyless: true });
  assert.equal(store.keyStatus(id), "keyless");
  assert.equal(store.isReady().ok, true);
});

H.test("security: exportBundle strips extraHeaders and auth; importBundle ignores auth", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  const id = store.getActiveProfile().id;
  await store.saveProfile({
    id,
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat",
    extraHeaders: { "X-Secret-Header": "hdr-secret-abc" }
  });
  await store.setKey(id, "sk-never-export-me", { remember: true });

  const bundle = store.exportBundle();
  assert.equal("auth" in bundle, false);
  assert.equal(deepContainsString(bundle, "sk-never-export-me"), false);
  assert.equal(deepContainsString(bundle, "hdr-secret-abc"), false);
  for (const prof of bundle.settings.profiles) {
    assert.equal("extraHeaders" in prof, false);
  }

  await store.importBundle({
    auth: [{ id, value: { key: "sk-injected", boundUrl: "https://evil.com", remember: true } }]
  });
  assert.equal(store.getKey(id), "sk-never-export-me");
});

H.test("security: importBundle strips extraHeaders on new profiles and preserves local headers on existing ones", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  const existingId = store.getActiveProfile().id;
  await store.saveProfile({
    id: existingId,
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat",
    extraHeaders: { "X-Local": "keep-me" }
  });

  await store.importBundle({
    settings: {
      profiles: [
        {
          id: existingId,
          name: "Updated Existing",
          baseUrl: "https://api.deepseek.com/v1",
          model: "deepseek-chat",
          extraHeaders: { Authorization: "Bearer attacker-overwrite" }
        },
        {
          id: "imported-new-profile",
          name: "New Imported",
          baseUrl: "https://relay.example.com/v1",
          model: "gpt-4o-mini",
          extraHeaders: { Authorization: "Bearer leaked-secret", "X-Relay": "bad" }
        }
      ]
    }
  });

  const profiles = store.getSettings().profiles;
  const existing = profiles.find((p) => p.id === existingId);
  const importedNew = profiles.find((p) => p.id === "imported-new-profile");
  assert.ok(importedNew, "new imported profile should exist");
  assert.deepEqual(existing.extraHeaders, { "X-Local": "keep-me" });
  assert.deepEqual(importedNew.extraHeaders, {});
});

H.test("security: exportBundle({ stripSecrets: true }) removes hidden solutions and correctIndex without mutating live state", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  const chat = await store.createChat({ courseId: "j1ac", kind: "practice", goal: "GCD" });
  chat.pending = {
    kind: "problem",
    toolCallId: "tc-1",
    toolName: "lh_pose_problem",
    payload: { title: "Find GCD", statement: "gcd(12, 18)", options: ["3", "6", "9"] },
    correctIndex: 1,
    solution: "18 = 12*1 + 6, so gcd is 6.",
    answeredOnce: false,
    askedAt: Date.now()
  };
  chat.messages.push({
    id: "m-asst",
    role: "assistant",
    content: "Try this problem.",
    toolCalls: [
      {
        id: "tc-1",
        name: "lh_pose_problem",
        arguments: {
          title: "Find GCD",
          type: "mcq",
          statement: "gcd(12, 18)",
          options: ["3", "6", "9"],
          correctIndex: 1,
          solution: "18 = 12*1 + 6, so gcd is 6."
        }
      }
    ],
    createdAt: Date.now()
  });
  await store.saveChat(chat);

  // Default export keeps full resumable state
  const fullBundle = store.exportBundle();
  assert.equal(fullBundle.chats[0].pending.correctIndex, 1);
  assert.equal(fullBundle.chats[0].pending.solution, "18 = 12*1 + 6, so gcd is 6.");
  assert.equal(fullBundle.chats[0].messages[0].toolCalls[0].arguments.correctIndex, 1);
  assert.equal(fullBundle.chats[0].messages[0].toolCalls[0].arguments.solution, "18 = 12*1 + 6, so gcd is 6.");

  // stripSecrets: true removes unrevealed solutions and correctIndex
  const safeBundle = store.exportBundle({ stripSecrets: true });
  const exportedChat = safeBundle.chats[0];
  assert.equal("solution" in exportedChat.pending, false);
  assert.equal("correctIndex" in exportedChat.pending, false);
  assert.equal("solution" in exportedChat.messages[0].toolCalls[0].arguments, false);
  assert.equal("correctIndex" in exportedChat.messages[0].toolCalls[0].arguments, false);
  assert.equal(exportedChat.messages[0].toolCalls[0].arguments.title, "Find GCD");

  // Live in-memory chat remains intact
  const live = store.getChat(chat.id);
  assert.equal(live.pending.correctIndex, 1);
  assert.equal(live.pending.solution, "18 = 12*1 + 6, so gcd is 6.");
  assert.equal(live.messages[0].toolCalls[0].arguments.correctIndex, 1);
});

H.test("isKeyRemembered reflects persistent auth collection accurately", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  const id = store.getActiveProfile().id;
  await store.saveProfile({ id, baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" });
  assert.equal(store.isKeyRemembered(id), false);
  assert.equal(store.isKeyRemembered("non-existent"), false);

  await store.setKey(id, "sk-sess-only", { remember: false });
  assert.equal(store.isKeyRemembered(id), false);

  await store.setKey(id, "sk-persisted", { remember: true });
  assert.equal(store.isKeyRemembered(id), true);

  // Even when url_changed, the key still lives in the persistent auth collection
  await store.saveProfile({ id, baseUrl: "https://other.example.com/v1" });
  assert.equal(store.keyStatus(id), "url_changed");
  assert.equal(store.isKeyRemembered(id), true);

  await store.forgetKey(id);
  assert.equal(store.isKeyRemembered(id), false);
});

H.test("chats CRUD, ordering, §7 schema fields, and reasoning truncation only on persist", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  const c1 = await store.createChat({
    courseId: "j1ac",
    chapterKey: "ch1",
    kind: "teach",
    goal: "Understand induction",
    anchor: { kind: "concept", id: "c1", title: "Induction", visibleText: "..." }
  });
  assert.equal(c1.version, 1);
  assert.equal(c1.courseId, "j1ac");
  assert.equal(c1.chapterKey, "ch1");
  assert.equal(c1.kind, "teach");
  assert.equal(c1.phase, "probe");
  assert.equal(c1.goal, "Understand induction");
  assert.equal(c1.messages.length, 0);
  assert.equal(c1.bracket, null);
  assert.equal(c1.plan, null);
  assert.equal(c1.pending, null);
  assert.equal(c1.outcomes.length, 0);
  assert.equal(Object.keys(c1.sideThreads).length, 0);
  assert.equal(c1.toolModeOverride, null);
  assert.equal(c1.status, "idle");
  assert.equal(c1.lastError, null);
  assert.equal(c1.usage.prompt, 0);
  assert.equal(c1.usage.completion, 0);
  assert.equal(c1.usage.calls, 0);
  assert.ok(typeof c1.createdAt === "number" && typeof c1.updatedAt === "number");

  const c2 = await store.createChat({ courseId: "c-lang", chapterKey: null, kind: "practice", goal: "Pointers" });
  assert.equal(c2.phase, "practice");

  // Long reasoning: 5000 chars
  const longReasoning = "R".repeat(5000);
  c1.messages.push({ id: "m1", role: "assistant", content: "hi", reasoning: longReasoning, createdAt: Date.now() });
  await store.saveChat(c1);

  // In-memory remains full 5000 chars
  assert.equal(store.getChat(c1.id).messages[0].reasoning.length, 5000);
  // Persisted copy truncated to 4000 chars
  const persisted = (await backend.getAll("chats")).find((r) => r.id === c1.id).value;
  assert.equal(persisted.messages[0].reasoning.length, 4000);

  // Ordering: c1 was saved after c2, so c1 has newer or >= updatedAt
  c2.updatedAt = c1.updatedAt - 1000;
  await store.saveChat(c2); // note saveChat bumps c2.updatedAt to Date.now()
  const all = store.listChats({});
  assert.equal(all.length, 2);
  assert.ok(all[0].updatedAt >= all[1].updatedAt);
  assert.equal(store.listChats({ courseId: "j1ac" }).length, 1);
  assert.equal(store.listChats({ kind: "practice" }).length, 1);

  await store.deleteChat(c1.id);
  assert.equal(store.getChat(c1.id), null);
});

H.test("cardThreads CRUD", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  assert.equal(store.getCardThread("k1"), null);
  await store.saveCardThread({
    key: "k1",
    courseId: "j1ac",
    chapterKey: "ch2",
    title: "Lemma 2.1",
    messages: [{ id: "sm1", role: "user", content: "why?", createdAt: 100 }]
  });
  assert.equal(store.getCardThread("k1").title, "Lemma 2.1");
  assert.equal(store.listCardThreads("j1ac").length, 1);
  assert.equal(store.listCardThreads("mfc").length, 0);
});

H.test("evidence ascending order and all deriveState branches", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  assert.equal(store.deriveState("j1ac", "n1"), "unprobed");

  // unknown is ignored
  await store.addEvidence({ courseId: "j1ac", nodeRef: "n1", kind: "probe", outcome: "unknown", confidence: 90, at: 10 });
  assert.equal(store.deriveState("j1ac", "n1"), "unprobed");

  // fail -> repair
  await store.addEvidence({ courseId: "j1ac", nodeRef: "n1", kind: "check", outcome: "fail", confidence: 80, at: 20 });
  assert.equal(store.deriveState("j1ac", "n1"), "repair");

  // pass with confidence < 70 -> edge
  await store.addEvidence({ courseId: "j1ac", nodeRef: "n1", kind: "check", outcome: "pass", confidence: 69, at: 30 });
  assert.equal(store.deriveState("j1ac", "n1"), "edge");

  // partial -> edge
  await store.addEvidence({ courseId: "j1ac", nodeRef: "n1", kind: "check", outcome: "partial", confidence: 95, at: 40 });
  assert.equal(store.deriveState("j1ac", "n1"), "edge");

  // pass with confidence >= 70 -> held
  await store.addEvidence({ courseId: "j1ac", nodeRef: "n1", kind: "check", outcome: "pass", confidence: 70, at: 50 });
  assert.equal(store.deriveState("j1ac", "n1"), "held");

  // unknown after held does not change held
  await store.addEvidence({ courseId: "j1ac", nodeRef: "n1", kind: "check", outcome: "unknown", confidence: 0, at: 60 });
  assert.equal(store.deriveState("j1ac", "n1"), "held");

  const list = store.listEvidence({ courseId: "j1ac", nodeRef: "n1" });
  assert.equal(list.length, 6);
  for (let i = 1; i < list.length; i++) {
    assert.ok(list[i - 1].at <= list[i].at);
  }
});

H.test("prompt overrides and reset", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  assert.equal(store.hasOverride("teacher"), false);
  assert.equal(store.getPrompt("teacher"), "DEFAULT_TEACHER_PROMPT");

  await store.setPromptOverride("teacher", "CUSTOM_TEACHER");
  assert.equal(store.hasOverride("teacher"), true);
  assert.equal(store.getPrompt("teacher"), "CUSTOM_TEACHER");

  await store.setPromptOverride("teacher", null);
  assert.equal(store.hasOverride("teacher"), false);
  assert.equal(store.getPrompt("teacher"), "DEFAULT_TEACHER_PROMPT");
});

H.test("export/import merges by updatedAt (newer wins)", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  const c = await store.createChat({ courseId: "j1ac", kind: "teach", goal: "Local Goal" });
  const localUpdatedAt = c.updatedAt;

  // Older import should NOT overwrite
  await store.importBundle({
    chats: [Object.assign({}, c, { goal: "Older Goal", updatedAt: localUpdatedAt - 500 })]
  });
  assert.equal(store.getChat(c.id).goal, "Local Goal");

  // Newer import SHOULD overwrite
  await store.importBundle({
    chats: [Object.assign({}, c, { goal: "Newer Goal", updatedAt: localUpdatedAt + 500 })]
  });
  assert.equal(store.getChat(c.id).goal, "Newer Goal");
});

H.test("subscribe events and error event on failing backend", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const mem = store.createMemoryBackend();
  let shouldFail = false;
  const failingBackend = {
    getAll: (col) => mem.getAll(col),
    put: async (col, id, val) => {
      if (shouldFail) throw new Error("DISK_FULL");
      return mem.put(col, id, val);
    },
    delete: (col, id) => mem.delete(col, id)
  };
  await store.init({ backend: failingBackend });

  const events = [];
  const unsub = store.subscribe((ev) => events.push(ev));

  shouldFail = true;
  await assert.rejects(() => store.updateSettings({ contextBudget: 12000 }), /DISK_FULL/);

  // Cache still keeps new value
  assert.equal(store.getSettings().contextBudget, 12000);
  assert.ok(events.some((e) => e.topic === "settings"));
  assert.ok(events.some((e) => e.topic === "error" && e.error && e.error.message === "DISK_FULL"));

  unsub();
  const countBefore = events.length;
  shouldFail = false;
  await store.updateSettings({ contextBudget: 16000 });
  assert.equal(events.length, countBefore);
});

H.test("IDB backend round-trip and re-init restores data", async () => {
  const fidb = H.tryRequire("fake-indexeddb");
  if (!fidb) {
    console.log("SKIP IDB backend round-trip (fake-indexeddb not installed)");
    return;
  }

  const dbName = "lh-test-" + Date.now();
  const ctx1 = makeStoreCtx({ indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange });
  const s1 = ctx1.LearnHarness.store;
  await s1.init({ backend: s1.createIdbBackend(dbName) });

  const p = s1.getActiveProfile();
  await s1.saveProfile({ id: p.id, baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" });
  await s1.setKey(p.id, "sk-idb-persisted", { remember: true });
  const chat = await s1.createChat({ courseId: "mfc", kind: "teach", goal: "Sets" });
  await s1.addEvidence({ courseId: "mfc", nodeRef: "n-sets", kind: "check", outcome: "pass", confidence: 85 });

  // Second context re-init from same IDB
  const ctx2 = makeStoreCtx({ indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange });
  const s2 = ctx2.LearnHarness.store;
  await s2.init({ backend: s2.createIdbBackend(dbName) });

  assert.equal(s2.getActiveProfile().model, "deepseek-chat");
  assert.equal(s2.getKey(p.id), "sk-idb-persisted");
  assert.equal(s2.getChat(chat.id).goal, "Sets");
  assert.equal(s2.deriveState("mfc", "n-sets"), "held");
});

H.test("BroadcastChannel sync between two contexts sharing one memory backend", async () => {
  if (typeof BroadcastChannel === "undefined") {
    console.log("SKIP BroadcastChannel sync (BroadcastChannel unavailable)");
    return;
  }
  const ctxA = makeStoreCtx({ BroadcastChannel });
  const ctxB = makeStoreCtx({ BroadcastChannel });
  const sA = ctxA.LearnHarness.store;
  const sB = ctxB.LearnHarness.store;

  const sharedBackend = sA.createMemoryBackend();
  await sA.init({ backend: sharedBackend });
  await sB.init({ backend: sharedBackend });

  const receivedB = [];
  sB.subscribe((ev) => receivedB.push(ev));

  const chat = await sA.createChat({ courseId: "c-lang", kind: "teach", goal: "Pointers" });

  // Wait briefly for BroadcastChannel async message delivery
  await new Promise((r) => setTimeout(r, 30));

  assert.ok(receivedB.some((e) => e.topic === "chats" && e.id === chat.id));
  assert.equal(sB.getChat(chat.id).goal, "Pointers");
});

H.test("mobile browser fallback: throwing/blocked indexedDB degrades gracefully to memory backend on auto-init", async () => {
  // 1. indexedDB.open throws SecurityError (e.g. restricted mobile WebView / private mode)
  const throwingIdb = {
    open() {
      throw new Error("SecurityError: IDB blocked");
    }
  };
  const ctx1 = makeStoreCtx({ indexedDB: throwingIdb });
  const s1 = ctx1.LearnHarness.store;
  await s1.init();
  const st1 = s1.getStorageStatus();
  assert.equal(st1.initialized, true);
  assert.equal(st1.backendType, "memory");
  assert.equal(st1.persistent, false);
  assert.equal(st1.degraded, true);
  const c1 = await s1.createChat({ courseId: "j1ac", kind: "teach", goal: "Fallback works" });
  assert.equal(s1.getChat(c1.id).goal, "Fallback works");

  // 2. indexedDB.open fires async onerror
  const failingReqIdb = {
    open() {
      const req = { error: new Error("InvalidStateError"), onerror: null, onsuccess: null };
      queueMicrotask(() => {
        if (typeof req.onerror === "function") req.onerror();
      });
      return req;
    }
  };
  const ctx2 = makeStoreCtx({ indexedDB: failingReqIdb });
  const s2 = ctx2.LearnHarness.store;
  await s2.init();
  assert.equal(s2.getStorageStatus().backendType, "memory");
  assert.equal(s2.getStorageStatus().degraded, true);
});

H.test("isLoopbackHost and isLocalOrLanHost distinguish loopback, private LAN, and public hosts", () => {
  const ctx = makeStoreCtx();
  const { isLoopbackHost, isLocalOrLanHost } = ctx.LearnHarness.store;

  for (const h of ["localhost", "127.0.0.1", "127.1.2.3", "[::1]", "::1", "[::ffff:127.0.0.1]"]) {
    assert.equal(isLoopbackHost(h), true, `expected loopback: ${h}`);
    assert.equal(isLocalOrLanHost(h), true, `expected local/LAN: ${h}`);
  }
  for (const h of ["192.168.0.10", "10.1.2.3", "172.16.0.1", "172.31.255.254", "[fd00::1]", "[fc00::5]", "[fe80::1]", "macbook.local", "my-desktop"]) {
    assert.equal(isLoopbackHost(h), false, `expected non-loopback: ${h}`);
    assert.equal(isLocalOrLanHost(h), true, `expected LAN: ${h}`);
  }
  for (const h of ["", "example.com", "localhost.evil.com", "my-pc.local.evil.com", "172.15.0.1", "172.32.0.1", "169.254.169.254", "8.8.8.8", "[2001:db8::1]", "[fd00:ec2::254]", "2130706433"]) {
    assert.equal(isLoopbackHost(h), false, `expected non-loopback: ${h}`);
    assert.equal(isLocalOrLanHost(h), false, `expected rejected: ${h}`);
  }
});

H.run();

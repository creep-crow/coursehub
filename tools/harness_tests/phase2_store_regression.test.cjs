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

H.test("importBundle resurrection newer than tombstone clears memory & persistent tombstones and allows subsequent writes", async () => {
  const fidb = H.tryRequire("fake-indexeddb");
  const dbName = "lh-resurrect-" + Date.now();

  const ctx1 = makeStoreCtx(fidb ? { indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange } : {});
  const s1 = ctx1.LearnHarness.store;
  const backend1 = fidb ? s1.createIdbBackend(dbName) : s1.createMemoryBackend();
  await s1.init({ backend: backend1 });

  const chat = await s1.createChat({ courseId: "j1ac", kind: "teach", goal: "Initial Chat" });
  const prop = await s1.saveProposition({
    id: "prop-res",
    courseId: "j1ac",
    title: "Prop Res",
    statement: "S-Prop"
  });
  const cand = await s1.saveCandidate({
    id: "cand-res",
    courseId: "j1ac",
    chatId: chat.id,
    title: "Cand Res",
    statement: "S-Cand",
    status: "pending"
  });

  await s1.deleteCandidate(cand.id);
  await s1.deleteProposition(prop.id);
  await s1.deleteChat(chat.id);

  assert.equal(s1.getChat(chat.id), null);
  assert.equal(s1.getProposition(prop.id), null);
  assert.equal(s1.getCandidate(cand.id), null);

  // Older/equal bundle must NOT resurrect
  await s1.importBundle({
    chats: [Object.assign({}, chat, { updatedAt: 1, goal: "Too Old" })],
    propositions: [Object.assign({}, prop, { updatedAt: 1, title: "Too Old" })],
    candidates: [Object.assign({}, cand, { updatedAt: 1, title: "Too Old" })]
  });
  assert.equal(s1.getChat(chat.id), null);
  assert.equal(s1.getProposition(prop.id), null);
  assert.equal(s1.getCandidate(cand.id), null);

  // Newer bundle MUST resurrect and clear both memory and persistent tombstones
  const futureTs = Date.now() + 20000;
  await s1.importBundle({
    chats: [Object.assign({}, chat, { updatedAt: futureTs, goal: "Resurrected Chat" })],
    propositions: [Object.assign({}, prop, { updatedAt: futureTs, title: "Resurrected Prop" })],
    candidates: [Object.assign({}, cand, { updatedAt: futureTs, title: "Resurrected Cand" })]
  });

  const liveChat = s1.getChat(chat.id);
  assert.ok(liveChat);
  assert.equal(liveChat.goal, "Resurrected Chat");
  assert.equal(s1.getProposition(prop.id).title, "Resurrected Prop");
  assert.equal(s1.getCandidate(cand.id).title, "Resurrected Cand");

  // Subsequent writes in the same context must succeed (no lingering memory or persistent tombstone)
  liveChat.goal = "Edited After Resurrect";
  await s1.saveChat(liveChat);
  assert.equal(s1.getChat(chat.id).goal, "Edited After Resurrect");

  const updatedProp = await s1.saveProposition({
    id: prop.id,
    courseId: "j1ac",
    title: "Edited Prop",
    statement: "S-Prop-2",
    revision: s1.getProposition(prop.id).revision
  });
  assert.equal(updatedProp.title, "Edited Prop");

  const updatedCand = await s1.saveCandidate({
    id: cand.id,
    courseId: "j1ac",
    chatId: chat.id,
    title: "Edited Cand",
    statement: "S-Cand-2",
    revision: s1.getCandidate(cand.id).revision
  });
  assert.equal(updatedCand.title, "Edited Cand");

  // Re-init fresh context against same backend: tombstones must stay cleared and writes still allowed
  const ctx2 = makeStoreCtx(fidb ? { indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange } : {});
  const s2 = ctx2.LearnHarness.store;
  const backend2 = fidb ? s2.createIdbBackend(dbName) : backend1;
  await s2.init({ backend: backend2 });

  const reloadedChat = s2.getChat(chat.id);
  assert.equal(reloadedChat.goal, "Edited After Resurrect");
  reloadedChat.goal = "Edited After Reload";
  await s2.saveChat(reloadedChat);
  assert.equal(s2.getChat(chat.id).goal, "Edited After Reload");
});

H.test("importBundle returns rejected Promise instead of synchronous throw for invalid propositions and candidates", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  const malformedPayloads = [
    { propositions: [{ id: "" }] },
    { propositions: [{ id: "p1", courseId: "", title: "T", statement: "S" }] },
    { propositions: [{ id: "p1", courseId: "j1ac", title: "T", statement: "S", premises: "not-an-array" }] },
    { propositions: [{ id: "p1", courseId: "j1ac", title: "T", statement: "S", sourceChatIds: [123] }] },
    { candidates: [{ id: "" }] },
    { candidates: [{ id: "c1", courseId: "" }] },
    { candidates: [{ id: "c1", courseId: "j1ac", chatId: "chat1", title: "T", statement: "S", premises: 42 }] }
  ];

  for (const payload of malformedPayloads) {
    let syncThrew = false;
    let promise;
    try {
      promise = store.importBundle(payload);
    } catch (_) {
      syncThrew = true;
    }
    assert.equal(syncThrew, false, "importBundle must not throw synchronously for " + JSON.stringify(payload));
    assert.ok(promise && typeof promise.then === "function");
    await assert.rejects(() => promise);
  }
});

H.test("ordinary backend persistence failure rolls back cache for saveChat/createChat/saveProposition/saveCandidate while keeping same-object ref on success", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  const mem = store.createMemoryBackend();
  let failPut = false;
  let failDelete = false;
  const flakyBackend = {
    getAll: (col) => mem.getAll(col),
    get: (col, id) => mem.get(col, id),
    put: async (col, id, val) => {
      if (failPut) throw new Error("QuotaExceededError");
      return mem.put(col, id, val);
    },
    delete: async (col, id) => {
      if (failDelete) throw new Error("DeleteIOError");
      return mem.delete(col, id);
    }
  };
  await store.init({ backend: flakyBackend });

  // Same-object reference works on normal success
  const chat = await store.createChat({ courseId: "j1ac", kind: "teach", goal: "Persisted Goal" });
  assert.equal(store.getChat(chat.id), chat);
  chat.messages.push({ id: "m1", role: "user", content: "ok", createdAt: 10 });
  await store.saveChat(chat);
  assert.equal(store.getChat(chat.id), chat);
  assert.equal(chat.revision, 2);

  // When backend fails during saveChat after in-place mutation, cache MUST NOT pretend write succeeded
  failPut = true;
  chat.goal = "Unpersisted Mutated Goal";
  await assert.rejects(() => store.saveChat(chat), /QuotaExceededError/);
  assert.equal(chat.revision, 2);
  assert.equal(store.getChat(chat.id).goal, "Persisted Goal");
  assert.equal(store.getChat(chat.id).revision, 2);

  // Even when reloadEntity (backend.get/getAll) also fails during rollback, lastPersistedChats fallback protects cache
  let failReload = false;
  const origGet = flakyBackend.get;
  flakyBackend.get = async (col, id) => {
    if (failReload) throw new Error("ReadIOError");
    return origGet(col, id);
  };
  failReload = true;
  chat.goal = "Double Failure Goal";
  await assert.rejects(() => store.saveChat(chat), /QuotaExceededError/);
  assert.equal(store.getChat(chat.id).goal, "Persisted Goal");
  failReload = false;
  flakyBackend.get = origGet;

  // Failed createChat must not stay in cache
  await assert.rejects(() => store.createChat({ courseId: "j1ac", kind: "teach", goal: "Ghost" }), /QuotaExceededError/);
  assert.equal(store.listChats({ courseId: "j1ac" }).length, 1);

  // Recovery: once backend works again, saving succeeds and preserves live object reference
  failPut = false;
  chat.goal = "Recovered Goal";
  await store.saveChat(chat);
  assert.equal(store.getChat(chat.id), chat);
  assert.equal(store.getChat(chat.id).goal, "Recovered Goal");
  assert.equal(chat.revision, 3);

  // Proposition & Candidate cache rollback on ordinary backend failure (both new and update)
  const p1 = await store.saveProposition({ id: "p-rb", courseId: "j1ac", title: "P1", statement: "S1" });
  const c1 = await store.saveCandidate({
    id: "c-rb",
    courseId: "j1ac",
    chatId: chat.id,
    title: "C1",
    statement: "SC1",
    status: "pending"
  });

  failPut = true;
  await assert.rejects(
    () => store.saveProposition({ id: "p-new-fail", courseId: "j1ac", title: "NewFail", statement: "NF" }),
    /QuotaExceededError/
  );
  assert.equal(store.getProposition("p-new-fail"), null);

  await assert.rejects(
    () => store.saveProposition({ id: p1.id, courseId: "j1ac", title: "P1-FailUpdate", statement: "S1", revision: p1.revision }),
    /QuotaExceededError/
  );
  assert.equal(store.getProposition(p1.id).title, "P1");
  assert.equal(store.getProposition(p1.id).revision, p1.revision);

  await assert.rejects(
    () => store.saveCandidate({ id: "c-new-fail", courseId: "j1ac", chatId: chat.id, title: "CF", statement: "SCF" }),
    /QuotaExceededError/
  );
  assert.equal(store.getCandidate("c-new-fail"), null);

  await assert.rejects(
    () => store.saveCandidate({ id: c1.id, courseId: "j1ac", chatId: chat.id, title: "C1-FailUpdate", statement: "SC1", revision: c1.revision }),
    /QuotaExceededError/
  );
  assert.equal(store.getCandidate(c1.id).title, "C1");
  assert.equal(store.getCandidate(c1.id).revision, c1.revision);

  // Delete failure also rolls back cache & tombstone
  failDelete = true;
  await assert.rejects(() => store.deleteProposition(p1.id), /DeleteIOError/);
  assert.equal(store.getProposition(p1.id).title, "P1");
});

H.test("candidate whitelist preserves confirmedPropositionId with same-course validation and import/export", async () => {
  const ctx = makeStoreCtx();
  const store = ctx.LearnHarness.store;
  await store.init({ backend: store.createMemoryBackend() });

  const chatJ1 = await store.createChat({ courseId: "j1ac", kind: "teach", goal: "G1" });
  const pJ1 = await store.saveProposition({ id: "pj1", courseId: "j1ac", title: "PJ1", statement: "SJ1" });
  const pC = await store.saveProposition({ id: "pc1", courseId: "c-lang", title: "PC1", statement: "SC1" });

  // Reject unknown or cross-course confirmedPropositionId
  await assert.rejects(() =>
    store.saveCandidate({
      id: "c-bad-unk",
      courseId: "j1ac",
      chatId: chatJ1.id,
      title: "Bad",
      statement: "S",
      status: "confirmed",
      confirmedPropositionId: "does-not-exist"
    })
  );
  await assert.rejects(() =>
    store.saveCandidate({
      id: "c-bad-cross",
      courseId: "j1ac",
      chatId: chatJ1.id,
      title: "Bad",
      statement: "S",
      status: "confirmed",
      confirmedPropositionId: pC.id
    })
  );

  // Valid same-course confirmedPropositionId is preserved
  const saved = await store.saveCandidate({
    id: "c-ok",
    courseId: "j1ac",
    chatId: chatJ1.id,
    title: "Confirmed",
    statement: "S",
    matchId: null,
    confirmedPropositionId: pJ1.id,
    status: "confirmed"
  });
  assert.equal(saved.confirmedPropositionId, pJ1.id);
  assert.equal(store.getCandidate("c-ok").confirmedPropositionId, pJ1.id);

  // Export & Import preserve confirmedPropositionId and reject cross-course on import
  const bundle = store.exportBundle();
  assert.equal(bundle.candidates.find((c) => c.id === "c-ok").confirmedPropositionId, pJ1.id);

  const ctx2 = makeStoreCtx();
  const s2 = ctx2.LearnHarness.store;
  await s2.init({ backend: s2.createMemoryBackend() });
  await s2.importBundle(bundle);
  assert.equal(s2.getCandidate("c-ok").confirmedPropositionId, pJ1.id);

  await assert.rejects(() =>
    s2.importBundle({
      candidates: [
        {
          id: "c-imp-cross",
          courseId: "j1ac",
          chatId: chatJ1.id,
          title: "BadImp",
          statement: "S",
          status: "confirmed",
          confirmedPropositionId: pC.id
        }
      ]
    })
  );
});

H.test("deleteProposition enforces dependency checks, supports rollback, tombstones, and revision/CAS", async () => {
  const fidb = H.tryRequire("fake-indexeddb");
  const dbName = "lh-del-prop-" + Date.now();
  const ctxA = makeStoreCtx(fidb ? { indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange } : {});
  const ctxB = makeStoreCtx(fidb ? { indexedDB: fidb.indexedDB, IDBKeyRange: fidb.IDBKeyRange } : {});
  const sA = ctxA.LearnHarness.store;
  const sB = ctxB.LearnHarness.store;

  const sharedMem = sA.createMemoryBackend();
  await sA.init({ backend: fidb ? sA.createIdbBackend(dbName) : sharedMem });

  const chat = await sA.createChat({ courseId: "j1ac", kind: "teach", goal: "G" });
  const pRoot = await sA.saveProposition({ id: "p-root", courseId: "j1ac", title: "Root", statement: "R" });
  const pChild = await sA.saveProposition({
    id: "p-child",
    courseId: "j1ac",
    title: "Child",
    statement: "C",
    premises: [pRoot.id]
  });

  // Blocked while pChild references pRoot
  await assert.rejects(() => sA.deleteProposition(pRoot.id));
  assert.ok(sA.getProposition(pRoot.id));

  // Deleting unreferenced pChild succeeds and records tombstone
  await sA.deleteProposition(pChild.id);
  assert.equal(sA.getProposition(pChild.id), null);
  await assert.rejects(
    () => sA.saveProposition({ id: pChild.id, courseId: "j1ac", title: "Zombie", statement: "Z" }),
    (err) => err && err.code === "TOMBSTONE"
  );

  // Pending/discarded candidate with advisory matchId does NOT block deleting pRoot
  const cPending = await sA.saveCandidate({
    id: "c-advisory",
    courseId: "j1ac",
    chatId: chat.id,
    title: "Advisory",
    statement: "S",
    matchId: pRoot.id,
    status: "pending"
  });
  // Confirmed candidate with confirmedPropositionId DOES block deleting pRoot
  const cConfirmed = await sA.saveCandidate({
    id: "c-confirmed",
    courseId: "j1ac",
    chatId: chat.id,
    title: "Confirmed",
    statement: "S",
    confirmedPropositionId: pRoot.id,
    status: "confirmed"
  });
  await assert.rejects(() => sA.deleteProposition(pRoot.id));

  // Once confirmed candidate is deleted, only pending advisory candidate remains -> deleteProposition allowed
  await sA.deleteCandidate(cConfirmed.id);
  assert.ok(sA.getCandidate(cPending.id));

  // Cross-context CAS on deleteProposition: ctxB holds stale rev 1, ctxA bumps to rev 2
  await sB.init({ backend: fidb ? sB.createIdbBackend(dbName) : sharedMem });
  assert.equal(sB.getProposition(pRoot.id).revision, 1);

  await sA.saveProposition({
    id: pRoot.id,
    courseId: "j1ac",
    title: "Root Updated",
    statement: "R2",
    revision: pRoot.revision
  });

  await assert.rejects(() => sB.deleteProposition(pRoot.id), (err) => err && err.code === "CONFLICT");
  // Reloaded rev 2 in sB after CONFLICT
  assert.equal(sB.getProposition(pRoot.id).revision, 2);
  assert.equal(sB.getProposition(pRoot.id).title, "Root Updated");

  // Explicit wrong expectedRevision rejects
  await assert.rejects(
    () => sB.deleteProposition(pRoot.id, { expectedRevision: 1 }),
    (err) => err && err.code === "CONFLICT"
  );

  // Matching expectedRevision deletes cleanly
  await sB.deleteProposition(pRoot.id, { expectedRevision: 2 });
  assert.equal(sB.getProposition(pRoot.id), null);
});

H.test("addEvidence preserves chapterKey, title, and concept across exportBundle and importBundle", async () => {
  const ctx1 = makeStoreCtx();
  const s1 = ctx1.LearnHarness.store;
  await s1.init({ backend: s1.createMemoryBackend() });

  const ev = await s1.addEvidence({
    id: "ev-fields-1",
    courseId: "j1ac",
    chapterKey: "ch2",
    nodeRef: "j1ac:ch2:abcd1234",
    title: "数学归纳法",
    concept: "Mathematical Induction",
    chatId: "chat-1",
    kind: "check",
    outcome: "pass",
    confidence: 88,
    at: 12345
  });

  assert.equal(ev.chapterKey, "ch2");
  assert.equal(ev.title, "数学归纳法");
  assert.equal(ev.concept, "Mathematical Induction");

  const list1 = s1.listEvidence({ courseId: "j1ac" });
  assert.equal(list1.length, 1);
  assert.equal(list1[0].chapterKey, "ch2");
  assert.equal(list1[0].title, "数学归纳法");
  assert.equal(list1[0].concept, "Mathematical Induction");

  const bundle = s1.exportBundle();
  assert.equal(bundle.evidence[0].chapterKey, "ch2");
  assert.equal(bundle.evidence[0].title, "数学归纳法");
  assert.equal(bundle.evidence[0].concept, "Mathematical Induction");

  const ctx2 = makeStoreCtx();
  const s2 = ctx2.LearnHarness.store;
  await s2.init({ backend: s2.createMemoryBackend() });
  await s2.importBundle(bundle);

  const list2 = s2.listEvidence({ courseId: "j1ac" });
  assert.equal(list2.length, 1);
  assert.equal(list2[0].chapterKey, "ch2");
  assert.equal(list2[0].title, "数学归纳法");
  assert.equal(list2[0].concept, "Mathematical Induction");
});

H.run();

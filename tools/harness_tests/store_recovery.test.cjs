"use strict";
const H = require("./_load.cjs");
const { assert, test } = H;

async function setup(backend) {
  const graph = { nodes: [{ id: "n" }], edges: [] };
  const ctx = H.createContext({ CourseHub: { get: () => ({ data: { graph } }) }, BroadcastChannel: undefined });
  const lh = H.loadModules(ctx, ["store", "learner_model", "agent"]);
  backend ||= lh.store.createMemoryBackend();
  await lh.store.init({ backend });
  return { ...lh, backend };
}

const grade = { id: "grade", courseId: "course", nodeRef: "n", outcome: "pass", at: 100 };

test("Withdrawing a grade after reading and reloading preserves only passive credit", async () => {
  const { store, learnerModel, backend } = await setup();
  await store.addEvidence(grade);
  const viewed = store.getOverlay("course");
  learnerModel.applyPassiveExposure(viewed, "n", "worked_example");
  await store.saveOverlay("course", viewed);
  const reloaded = (await setup(backend)).store;
  await reloaded.deleteEvidence(grade.id);
  const result = reloaded.getOverlay("course");
  assert.equal(result.records.length, 0);
  assert.equal(result.applied.grade, undefined);
  assert.equal(result.nodes.n.S, 0);
  assert.equal(result.nodes.n.held, false);
  assert.equal(result.nodes.n.passiveCredit, 0.05);
  assert.equal(result.nodes.n.p, 0.25);
});

test("Later evidence preserves imported grades that only exist in a saved baseline", async () => {
  const { store, learnerModel } = await setup();
  const imported = learnerModel.createEmptyOverlay("course");
  learnerModel.applyEvidenceToOverlay(imported, { nodes: [{ id: "other" }], edges: [] },
    { courseId: "course", nodeId: "other", id: "imported", outcome: "pass", at: 10 });
  await store.saveOverlay("course", imported);
  await store.addEvidence(grade);
  const result = store.getOverlay("course");
  assert.equal(result.applied.imported, true);
  assert.equal(result.nodes.other.held, true);
  assert.equal(result.applied.grade, true);
});

for (const stage of ["mirror", "projection"]) {
  test(`A withdrawal interrupted during ${stage} completes after reopening and retrying`, async () => {
    const { store, backend } = await setup();
    await store.addEvidence(grade);
    const method = stage === "mirror" ? "deleteWithTombstone" : "putIfMatch";
    const perform = backend[method].bind(backend);
    backend[method] = async () => {
      backend[method] = perform;
      throw new Error(`storage interrupted during ${stage}`);
    };
    await assert.rejects(store.deleteEvidence(grade.id), /storage interrupted/);
    const reloaded = (await setup(backend)).store;
    await reloaded.deleteEvidence(grade.id);
    assert.equal((await backend.getAll("evidence")).length, 0);
    assert.equal((await backend.getAll("evidence_v2")).length, 0);
    assert.equal(reloaded.getOverlay("course").applied.grade, undefined);
  });
}

test("Overlapping add and withdraw preserve request order across both ledgers", async () => {
  const { store, backend } = await setup();
  await Promise.all([store.addEvidence(grade), store.deleteEvidence(grade.id)]);
  await Promise.all([store.addEvidenceV2({ ...grade, id: "direct" }), store.deleteEvidence("direct")]);
  assert.equal(store.getOverlay("course").applied.direct, undefined);
  assert.equal((await backend.getAll("evidence")).length, 0);
  assert.equal((await backend.getAll("evidence_v2")).length, 0);
});

test("IndexedDB backend retries synchronous failures when storage becomes available", async () => {
  const ctx = H.createContext({ indexedDB: undefined });
  const db = H.loadModules(ctx, ["store"]).store.createIdbBackend("recovery");
  await assert.rejects(db.getAll("chats"), /not available/);
  ctx.indexedDB = { open() { throw new Error("storage unavailable"); } };
  await assert.rejects(db.getAll("chats"), /storage unavailable/);
  const fake = H.tryRequire("fake-indexeddb");
  if (!fake) H.skip("successful indexedDB reopen requires fake-indexeddb");
  ctx.indexedDB = new fake.IDBFactory();
  await db.put("chats", "hello", { id: "hello" });
  assert.equal((await db.get("chats", "hello")).id, "hello");
});

test("Stopping a delayed verification keeps the pending answer intact", async () => {
  const { store } = await setup();
  const chat = await store.createChat({ courseId: "course" });
  chat.pending = { kind: "check", toolCallId: "check", format: "numeric", targetConceptId: "n", verifySpec: { expected: 1 } };
  await store.saveChat(chat);
  const ctx = H.createContext({ LearnHarness: { store }, BroadcastChannel: undefined });
  let enter, release;
  const entered = new Promise(resolve => { enter = resolve; });
  const result = new Promise(resolve => { release = resolve; });
  const lh = H.loadModules(ctx, ["agent"]);
  lh.verifier = { verifySubmission(_answer, { signal }) { enter(signal); return result; } };
  const pending = lh.agent.submitAnswer(chat.id, { answer: "1" });
  const signal = await entered;
  assert.equal(lh.agent.isRunning(chat.id), true);
  lh.agent.abort(chat.id);
  assert.equal(signal.aborted, true);
  release({ status: "PASS" });
  await assert.rejects(pending, { name: "AbortError" });
  assert.equal(lh.agent.isRunning(chat.id), false);
  assert.equal(store.getChat(chat.id).pending.toolCallId, "check");
  assert.equal(store.getChat(chat.id).messages.length, 0);
  assert.equal(store.listEvidence({ courseId: "course" }).length, 0);
});

test("Deleting during transcription cancels the vision request and ignores late text", async () => {
  const { store, backend } = await setup();
  const chat = await store.createChat({ courseId: "course" });
  let enter, finish;
  const started = new Promise(resolve => { enter = resolve; });
  const response = new Promise(resolve => { finish = resolve; });
  const ctx = H.createContext({ atob, LearnHarness: { store,
    sketchpad: { hashImageBytes: async () => "sketch" },
    llm: { chat(request) { enter(request.signal); return response; } }
  } });
  const { agent } = H.loadModules(ctx, ["agent"]);
  const pending = agent.submitAnswer(chat.id, { attachment: "data:image/png;base64,iVBORw0KGgo=" });
  const signal = await started;
  await agent.deleteChat(chat.id);
  assert.equal(signal.aborted, true);
  finish({ content: "one plus one" });
  await assert.rejects(pending, { name: "AbortError" });
  assert.equal(store.getChat(chat.id), null);
  assert.equal(await backend.get("chats", chat.id), undefined);
  assert.equal(chat.sketchTranscripts, undefined);
});

test("A failed delete keeps the restored chat available for subsequent commands", async () => {
  const { store, agent, backend } = await setup();
  const chat = await store.createChat({ courseId: "course" });
  backend.deleteWithTombstone = async () => { throw new Error("write interrupted"); };
  await assert.rejects(agent.deleteChat(chat.id), /write interrupted/);
  await agent.setPacingMode(chat.id, "deep");
  assert.equal(store.getChat(chat.id).pacingMode, "deep");
});

H.run();

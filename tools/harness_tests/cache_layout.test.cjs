"use strict";
const H = require("./_load.cjs");
const { assert } = H;
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const hash = value => createHash("sha256").update(JSON.stringify(value), "utf8").digest("hex");
const plain = value => JSON.parse(JSON.stringify(value));
const j1node = "j1ac:ch5:02cf69b1";
const sasNode = "sas:ch3:a3de2e6e";

async function environment(backend) {
  const ctx = H.createContext();
  H.loadFiles(ctx, ["assets/core/hub.js"]);
  for (const id of ["j1ac", "sas"]) {
    const dir = `courses/${id}/`;
    const chapters = fs.readdirSync(path.join(H.ROOT, dir, "chapters")).sort();
    H.loadFiles(ctx, ["course.js", ...chapters.map(n => "chapters/" + n), "graph.js", "past_exams.js", "misconceptions.js"].map(n => dir + n));
  }
  const LH = H.loadModules(ctx, ["learner_model", "policy", "prompts", "sanitize", "llm", "store", "view", "agent", "knowledge"]);
  backend ||= LH.store.createMemoryBackend();
  await LH.store.init({ backend });
  return { ctx, LH, backend };
}

H.test("within-phase system prefix and native schemas have identical UTF-8 hashes across live-state changes", async () => {
  const { LH } = await environment();
  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", anchor: { id: j1node } });
  chat.phase = "teach";
  chat.messages.push({ id: "k", role: "user", display: "kickoff", content: "Teach" }, { id: "a", role: "assistant", content: "Begin" }, { id: "u", role: "user", content: "Continue" });
  await LH.store.saveProfile({ id: "p", baseUrl: "http://localhost", model: "test", keyless: true, toolMode: "native" });
  const requests = [];
  LH.llm.chat = async opts => {
    requests.push({ prefix: hash(opts.messages[0]), schemas: hash(opts.tools), wire: opts.messages });
    return { mode: "native", content: "Think about the example", toolCalls: [] };
  };
  await LH.agent.retry(chat.id);
  chat.plan = { goalTitle: "practice", nodes: [{ id: "x", title: "x", conceptRef: j1node, deps: [] }] };
  chat.bracket = { held: ["可复用的前提".repeat(200)], edge: ["next"] };
  chat.summary = "summary marker";
  chat.summaryThroughId = "a";
  await LH.agent.sendMessage(chat.id, "Next step");
  assert.equal(requests.length, 2);
  assert.equal(requests[0].prefix, requests[1].prefix);
  assert.equal(requests[0].schemas, requests[1].schemas);
  assert.ok(requests[1].wire.some(m => m.role === "user" && m.content.includes(chat.summary)));
  const latest = chat.messages.filter(m => m.stateSnapshot).at(-1).stateSnapshot;
  assert.match(latest, /^\[STATE_SNAPSHOT turn=\d+; supersedes all prior snapshots\]/);
  assert.match(latest, /summary=1/);
  assert.ok(latest.length <= 420);
  assert.ok(LH.llm.estimateWireMsgTokens({ content: latest }) <= 120);
  assert.equal(requests[1].wire[0].content.includes("summary marker"), false);
});

H.test("a target bundle appears once on entry and again only for a changed target", async () => {
  const { LH } = await environment();
  await LH.store.saveProfile({ id: "p", baseUrl: "http://localhost", model: "test", keyless: true });
  const id2 = "j1ac:ch1:8540d964";
  const requests = [];
  LH.llm.chat = async opts => {
    requests.push(opts.messages);
    const targetConceptId = requests.length === 1 ? j1node : id2;
    return { mode: "native", toolCalls: [{ id: `q${requests.length}`, name: "lh_pose_probe", arguments: {
      targetConceptId, explanation: "Private reference", format: "free", concept: "Concept", prompt: "Explain."
    } }] };
  };
  const chat = await LH.agent.startTeach({ courseId: "j1ac", anchor: { id: j1node, visibleText: "unique anchor passage" } });
  await LH.agent.submitAnswer(chat.id, { answer: "first" });
  await LH.agent.submitAnswer(chat.id, { answer: "second" });
  assert.equal(requests.length, 3);
  assert.deepEqual(Array.from(chat.messages.filter(m => m.nodeBundle), m => JSON.parse(m.nodeBundle).nodeId), [j1node, id2]);
  const finalWire = requests.at(-1).map(m => m.content).join("\n");
  assert.equal(finalWire.split("unique anchor passage").length - 1, 1);
  for (const id of [j1node, id2]) assert.equal(finalWire.split(`"nodeId":"${id}"`).length - 1, 1);
});

H.test("lh_lookup_course resolves real J1AC and SAS cards, chapter, search, lab and exam references", async () => {
  const { LH } = await environment();
  for (const [id, nodeId] of [["j1ac", j1node], ["sas", sasNode]]) {
    const lookup = args => LH.agent.lookupCourseContent(args, id);
    const card = lookup({ nodeId });
    assert.ok(card.contentEn && card.contentZh);
    assert.equal(card.labLink, `#/${id}/labs`);
    assert.ok(lookup({ chapterKey: card.chapterKey }).some(c => c.nodeId === nodeId));
    assert.ok(lookup({ query: card.labelEn }).some(c => c.nodeId === nodeId));
    assert.ok(card.examinerFeedback.length > 0);
    const exam = card.examinerFeedback[0];
    assert.equal(lookup({ examId: exam.examId }).qNum, exam.qNum);
    assert.match(exam.examId, new RegExp(`^${id}:exam:`));
  }
  assert.ok(LH.agent.lookupCourseContent({ nodeId: j1node }, "sas").error);
});

H.test("role-specific profiles and evidence projections survive reopening the same backend", async () => {
  const { LH, backend } = await environment();
  for (const id of ["cheap", "vision", "primary"]) await LH.store.saveProfile({ id, model: id, baseUrl: `https://${id}.example` });
  await LH.store.saveProfile({ id: "primary", modelSlots: { strong: { model: "reason" }, cheap: "cheap", vision: { profileId: "vision", model: "image" } } });
  await LH.store.saveOverlay("sas", LH.learnerModel.createEmptyOverlay("sas"));
  await LH.store.addEvidenceV2({ id: "evt", courseId: "sas", nodeId: sasNode, outcome: "pass", confidence: 82, at: 12345 });
  const { LH: reloaded } = await environment(backend);
  for (const [role, id, model] of [["strong", "primary", "reason"], ["cheap", "cheap", "cheap"], ["vision", "vision", "image"]]) {
    const profile = reloaded.store.getProfileForRole(role);
    assert.equal(profile.id, id);
    assert.equal(profile.baseUrl, `https://${id}.example`);
    assert.equal(profile.model, model);
  }
  const rows = await reloaded.store.listEvidenceV2("sas", sasNode);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, "evt");
  assert.deepEqual(plain(reloaded.store.getOverlay("sas")), plain(LH.store.getOverlay("sas")));
  assert.ok(reloaded.store.getOverlay("sas").nodes[sasNode].S > 0);
});

H.test("simplifyChains preserves alternative clauses, scope and partial support", async () => {
  const { LH } = await environment();
  const chains = [
    { premises: ["a"], conclusion: "b" }, { premises: ["b"], conclusion: "goal" },
    { premises: ["a", "x"], conclusion: "goal" }, { premises: ["x"], conclusion: "goal" },
    { premises: ["a", "x"], conclusion: "goal", partial: true },
    { premises: ["a", "x"], conclusion: "goal", scope: "finite" }
  ];
  const result = plain(LH.knowledge.simplifyChains(chains));
  assert.deepEqual(result, chains.filter((_, i) => i !== 2));
});

H.test("bilingual titles and normalized LaTeX resolve to the same canonical course ID", async () => {
  const { LH } = await environment();
  const card = LH.agent.lookupCourseContent({ nodeId: j1node }, "j1ac");
  for (const item of [{ title: card.labelZh }, { title: card.labelEn }, { titleZh: card.labelZh, titleEn: card.labelEn }]) {
    assert.equal(LH.knowledge.matchCanonicalNode("j1ac", item).canonicalNodeId, j1node);
  }
  const product = LH.agent.lookupCourseContent({ query: "Cartesian Product" }, "j1ac").find(c => c.nodeId && c.labelEn.includes("Cartesian"));
  const matched = LH.knowledge.matchCanonicalNode("j1ac", { title: "Counting pairs", statement: String.raw`$ |A \times B| = |A|\,\cdot |B| $` });
  assert.deepEqual(plain(matched), { canonicalNodeId: product.nodeId, canonicalRelation: "refines" });
});

H.run();

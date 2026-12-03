"use strict";
const H = require("./_load.cjs");
const { assert } = H;
const plain = value => JSON.parse(JSON.stringify(value));
const policy = H.loadModules(H.createContext(), ["policy"]).policy;
const graph = { nodes: [{ id: "a" }, { id: "b" }], edges: [{ premises: ["a"], conclusion: "b" }] };
const plan = { goalTitle: "Sum", nodes: [{ id: "first", title: "A", deps: [], conceptRef: "a" }, { id: "next", title: "B", deps: ["first"], conceptRef: "b" }] };
const pose = { questionPhase: "check", nodeId: "first", targetConceptId: "a", explanation: "Adding one to one yields two.", correctAnswer: "2", stepClaim: "Count two units", format: "free", prompt: "1 + 1?" };
const problem = { targetConceptId: "a", modelSolution: "Count two units.", title: "Count", type: "calc", statement: "1 + 1?" };
const call = (name, args) => ({ name, arguments: args });

async function environment(respond) {
  const ctx = H.createContext({ CourseHub: { get: () => ({ data: { graph } }) } });
  const LH = H.loadModules(ctx, ["learner_model", "policy", "prompts", "store", "llm", "view", "agent"]);
  await LH.store.init({ backend: LH.store.createMemoryBackend() });
  await LH.store.saveProfile({ id: "test", baseUrl: "http://localhost", model: "test", keyless: true });
  const requests = [];
  LH.llm.chat = async opts => {
    requests.push(opts);
    const calls = respond(requests.length, opts);
    return { content: "", mode: "native", toolCalls: calls.map((tc, i) => ({ ...tc, id: `tc-${requests.length}-${i}` })) };
  };
  return { LH, requests };
}

H.test("regime selection respects precedence and inclusive thresholds", () => {
  const s = { prereqReadiness: 0.75, elementInteractivity: 3, pMastery: 0.599 };
  assert.deepEqual(plain(policy.selectRegime({ ...s, elementInteractivity: 4 })), { regime: "WEF", label: "Worked-Example Fading" });
  assert.deepEqual(plain(policy.selectRegime(s)), { regime: "PF", label: "Productive Failure", maxGenerationTurns: 2 });
  for (const promotion of [{ pMastery: 0.60 }, { maxTierPassed: 2 }]) {
    assert.deepEqual(plain(policy.selectRegime({ ...s, ...promotion })), { regime: "SF_DP", label: "Scaffold-Faded Practice", targetTierMin: 2, antiExpertiseReversal: true });
  }
  for (const repair of [{ activeMalRuleProb: 0.60 }, { q1Hypercorrection: true }]) {
    assert.deepEqual(plain(policy.selectRegime({ ...s, maxTierPassed: 4, ...repair })), { regime: "MRP", label: "Misconception Refutation", scheduleRetestHours: [4, 24] });
  }
  assert.deepEqual(plain(policy.selectRegime({ pacingMode: "sprint", q1Hypercorrection: true })), { regime: "EXAM_SPRINT", label: "Exam Sprint", skipProber: true, skipPF: true, optionalConfidence: true, allowEscapeHatches: true });
});

H.test("all six gates reject violations and accept the corresponding allowed action", () => {
  const check = (args, state) => policy.validateGate("lh_pose_check", args, state);
  for (const state of [{ activeProblem: true }, { practicePause: true }]) assert.equal(policy.validateGate("lh_pose_problem", problem, state).ok, false);
  assert.ok(policy.validateGate("lh_pose_problem", problem, {}).ok);
  const next = { ...pose, nodeId: "next" };
  assert.equal(check(next, { plan }).ok, false);
  assert.ok(check(next, { plan, unlockedNodes: new Set(["first"]) }).ok);
  for (let i = 0; i <= 5; i++) assert.equal(policy.nextAllowedRung(`R${i}`), `R${Math.min(5, i + 1)}`);
  assert.equal(check({ ...pose, rung: "R5" }, { currentRung: "R0" }).ok, false);
  assert.equal(check({ ...pose, rung: "R1" }, { currentRung: "R3" }).ok, false);
  assert.ok(check({ ...pose, rung: "R2" }, { currentRung: "R1" }).ok);
  for (const state of [{ generationTurns: 2 }, { action: "dont_know" }]) {
    assert.match(check({ ...pose, questionPhase: "predict" }, { regime: "PF", ...state }).error, /PF_CONSOLIDATE/);
    assert.ok(check(pose, { regime: "PF", ...state }).ok);
  }
  for (let tier = 1; tier <= 4; tier++) {
    assert.equal(policy.enforceTransferTierCap(tier, "mcq"), 1);
    assert.equal(policy.enforceTransferTierCap(tier, "proof"), tier);
  }
  assert.equal(check({ ...pose, format: "mcq", transferTier: 4 }).ok, false);
  // Order-independent commitment check (Gemini / Protobuf Struct alphabetical key serialization)
  assert.equal(check({ correctAnswer: "2", explanation: "Because..." }).ok, true);
  assert.equal(
    policy.validateGate("lh_pose_probe", {
      concept: "Sum",
      correctIndex: 1,
      explanation: "1 + 1 = 2.",
      format: "mcq",
      options: ["1", "2"],
      prompt: "1 + 1?",
      targetConceptId: "a"
    }, { canonicalNodeIds: new Set(["a"]) }).ok,
    true
  );
  for (const missing of [{ correctIndex: 1 }, { explanation: "   ", correctIndex: 1 }, { correctAnswer: "2" }, { modelSolution: "" }]) {
    const res = check(missing);
    assert.equal(res.ok, false);
    assert.match(res.error, /commit/i);
  }
  assert.equal(
    policy.validateGate("lh_pose_problem", {
      correctIndex: 1,
      options: ["1", "2"],
      solution: "Adding one to one yields two.",
      statement: "1 + 1?",
      targetConceptId: "a",
      title: "Sum",
      type: "mcq"
    }, { canonicalNodeIds: new Set(["a"]) }).ok,
    true
  );
  const noProblemCommit = policy.validateGate("lh_pose_problem", {
    correctIndex: 1,
    options: ["1", "2"],
    statement: "1 + 1?",
    targetConceptId: "a",
    title: "Sum",
    type: "mcq"
  });
  assert.equal(noProblemCommit.ok, false);
  assert.match(noProblemCommit.error, /commit/i);
  assert.equal(check(pose, { canonicalNodeIds: new Set(["b"]) }).ok, false);
  assert.ok(check(pose, { canonicalNodeIds: new Set(["a"]) }).ok);
  assert.deepEqual(plain(policy.MISS_CLASSES), ["cue", "discrimination", "execution", "careless", "structural"]);
});

H.test("startTeach accepts alphabetically sorted Gemini-style MCQ probe on Turn 1", async () => {
  const alphabeticalProbe = {
    concept: "Unit addition",
    correctIndex: 1,
    explanation: "Adding one unit to one unit gives two.",
    format: "mcq",
    options: ["1", "2", "3"],
    prompt: "What is 1 + 1?",
    targetConceptId: "a"
  };
  assert.deepEqual(Object.keys(alphabeticalProbe), Object.keys(alphabeticalProbe).slice().sort());
  const { LH, requests } = await environment(() => [call("lh_pose_probe", alphabeticalProbe)]);
  const chat = await LH.agent.startTeach({ courseId: "course", pacingMode: "deep" });
  assert.equal(requests.length, 1);
  assert.equal(chat.status, "idle");
  assert.equal(chat.lastError, null);
  assert.equal(chat.pending?.kind, "probe");
  assert.equal(chat.pending.correctIndex, 1);
  assert.equal(chat.pending.payload.correctIndex, undefined);
  assert.equal(chat.pending.payload.explanation, undefined);
  assert.equal(chat.pending.payload.prompt, "What is 1 + 1?");
});

H.test("wire schemas put the canonical target and private commitment before the keys", () => {
  const { prompts } = H.loadModules(H.createContext(), ["prompts"]);
  for (const name of prompts.QUESTION_TOOLS) {
    const fields = Object.keys(prompts.TOOLS[name].function.parameters.properties);
    assert.deepEqual(fields.slice(0, 3), ["questionPhase", "nodeId", "targetConceptId"]);
    for (const key of ["correctAnswer", "correctIndex"]) {
      for (const commitment of ["explanation", "modelSolution"]) assert.ok(fields.indexOf(commitment) >= 0 && fields.indexOf(commitment) < fields.indexOf(key));
    }
    for (const field of ["transferTier", "rung", "missClass", "malRuleIds", "verifySpec"]) assert.ok(fields.includes(field));
  }
});

for (const [method, override] of [["skipStep", "skipped"], ["revealSolution", "revealed"]]) {
  H.test(`${method} unlocks a downstream check with zero learner-model change`, async () => {
    const { LH, requests } = await environment(n => n === 1 ? [call("lh_plan_init", plan), call("lh_pose_check", pose)] : [call("lh_pose_check", { ...pose, nodeId: "next", targetConceptId: "b", previousOutcome: "pass" })]);
    const chat = await LH.agent.startTeach({ courseId: "course", pacingMode: "sprint" });
    assert.equal(chat.pending.payload.nodeId, "first");
    assert.equal(chat.pending.payload.explanation, undefined);
    assert.equal(chat.pending.payload.correctAnswer, undefined);
    assert.match(requests[0].messages.at(-1).content, /EXAM_SPRINT/);
    assert.equal(requests[0].tools.some(t => t.function.name === "lh_pose_probe"), false);
    await LH.agent.setPacingMode(chat.id, "deep");
    assert.equal(LH.agent.getPacingMode(chat), "deep");
    const released = await LH.agent[method](chat, "first");
    assert.equal(released.pending, null);
    assert.equal(released.messages.some(m => m.role === "assistant" && m.content === pose.explanation), override === "revealed");
    await LH.agent[method](chat.id, "first");
    const continued = await LH.agent.sendMessage(chat.id, "Continue");
    assert.equal(continued.pending.payload.nodeId, "next");
    const ledger = await LH.store.listEvidenceV2("course", "a");
    assert.equal(ledger.length, 1);
    assert.equal(ledger[0].override, override);
    const overlay = LH.store.getOverlay("course");
    assert.deepEqual(plain(overlay.nodes), {});
    assert.equal(LH.learnerModel.computeBrierCalibration(overlay.records).N, 0);
    assert.equal(continued.outcomes.length, 0);
  });
}

H.test("verification runs only for a verifySpec, retries once, and never exposes a rejected problem", async () => {
  for (const succeeds of [false, true]) {
    const { LH, requests } = await environment(() => [call("lh_pose_problem", { ...problem, verifySpec: { kind: "integer" } })]);
    let checks = 0;
    LH.verifier = { preDeliveryCheck(tc, ctx) {
      checks++;
      assert.equal(tc.name, "lh_pose_problem");
      assert.equal(ctx.courseId, "course");
      return { ok: succeeds && checks === 2, reasons: ["recheck solution"] };
    } };
    const chat = await LH.agent.startPractice({ courseId: "course" });
    assert.equal(checks, 2);
    assert.equal(requests.length, 2);
    assert.equal(chat.acceptedQuestions?.length || 0, succeeds ? 1 : 0);
    assert.equal(chat.pending?.toolCallId || null, succeeds ? "tc-2-0" : null);
    if (!succeeds) assert.equal(chat.lastError.kind, "pre_delivery");
  }
  const { LH } = await environment(() => [call("lh_pose_problem", problem)]);
  LH.verifier = { preDeliveryCheck() { throw Error("unexpected check"); } };
  assert.equal((await LH.agent.startPractice({ courseId: "course" })).pending.kind, "problem");
});

H.test("practice keeps its problem across hints and waits for a learner turn after conclude", async () => {
  const conclude = call("lh_conclude_problem", { outcome: "solved", feedback: "Correct", recallCue: "Count" });
  const { LH, requests } = await environment(n => {
    if (n === 2) return [];
    if (n === 3) return [call("lh_pose_problem", problem)];
    if (n === 4) return [conclude, call("lh_pose_problem", problem)];
    return [call("lh_pose_problem", problem)];
  });
  const chat = await LH.agent.startPractice({ courseId: "course" });
  await LH.agent.submitAnswer(chat.id, { action: "hint" });
  assert.equal(chat.pending.rung, "R1");
  await assert.rejects(LH.agent.nextProblem(chat.id), /active problem/);
  await LH.agent.submitAnswer(chat.id, { answer: "2" });
  assert.equal(chat.pending, null);
  assert.equal(requests.length, 4);
  assert.equal(chat.acceptedQuestions.length, 1);
  assert.equal(chat.acceptedQuestions[0].concluded, true);
  await LH.agent.nextProblem(chat.id);
  assert.equal(chat.pending.toolCallId, "tc-5-0");
});

H.test("validateGate aggregates all failing gates in one call with concrete valid parameter hints", () => {
  const canonicalNodeIds = new Set(["mfc:ch2:0463250f", "mfc:ch3:adec9b7c", "mfc:ch3:c34ffb54"]);
  const multi = policy.validateGate("lh_pose_probe", {
    concept: "Continuity",
    format: "mcq",
    transferTier: 2,
    rung: "R3",
    targetConceptId: "mfc:ch3:unknown",
    options: ["Yes", "No"],
    correctIndex: 0,
    prompt: "Is f continuous?"
  }, { currentRung: "R0", canonicalNodeIds });
  assert.equal(multi.ok, false);
  assert.match(multi.error, /Hint gate:.*R0.*R1/i);
  assert.match(multi.error, /Transfer gate:.*"free" or "predict"/i);
  assert.match(multi.error, /Provide a canonical targetConceptId.*mfc:ch3:adec9b7c.*mfc:ch3:c34ffb54/);
  assert.match(multi.error, /commit/i);

  const checkMulti = policy.validateGate("lh_pose_check", {
    nodeId: "next",
    format: "mcq",
    transferTier: 2,
    rung: "R4",
    questionPhase: "predict",
    targetConceptId: "wrong",
    explanation: ""
  }, { plan, unlockedNodes: new Set(), currentRung: "R0", regime: "PF", generationTurns: 2, canonicalNodeIds });
  assert.equal(checkMulti.ok, false);
  assert.match(checkMulti.error, /Plan gate: first/);
  assert.match(checkMulti.error, /Hint gate:/);
  assert.match(checkMulti.error, /PF_CONSOLIDATE:.*questionPhase: "check"/);
  assert.match(checkMulti.error, /Transfer gate:.*"code_fill"/);
  assert.match(checkMulti.error, /Provide a canonical targetConceptId/);
  assert.match(checkMulti.error, /commit/i);
});

H.test("PF_CONSOLIDATE skips diagnostic lh_pose_probe after dont_know while enforcing questionPhase on checks", () => {
  const probeRes = policy.validateGate("lh_pose_probe", {
    concept: "Limit",
    format: "mcq",
    options: ["A", "B"],
    correctIndex: 0,
    explanation: "Check baseline limit rule.",
    prompt: "Which statement holds?",
    targetConceptId: "a"
  }, { regime: "PF", action: "dont_know", generationTurns: 2, canonicalNodeIds: new Set(["a"]) });
  assert.equal(probeRes.ok, true);

  const checkRes = policy.validateGate("lh_pose_check", {
    nodeId: "first",
    format: "free",
    explanation: "Worked solution.",
    prompt: "Apply it.",
    targetConceptId: "a"
  }, { regime: "PF", action: "dont_know", canonicalNodeIds: new Set(["a"]) });
  assert.equal(checkRes.ok, false);
  assert.match(checkRes.error, /PF_CONSOLIDATE:.*questionPhase: "check"/);
});

H.run();

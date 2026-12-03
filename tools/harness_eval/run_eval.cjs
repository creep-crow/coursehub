#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const { createContext, loadFiles, loadModules } = require("../harness_tests/_load.cjs");
const cases = require("./golden_cases.json");
const courses = ["j1ac", "c-lang", "mfc", "sas"];
const now = Date.UTC(2026, 4, 1);
const threshold = 0.9;

async function environment(course) {
  let serial = 0;
  const ctx = createContext({
    Date: class extends Date { constructor(...args) { super(...(args.length ? args : [now])); } static now() { return now; } },
    crypto: { randomUUID: () => `golden-${++serial}` },
    performance: { now: () => 0 }, // Evaluate content verdicts independently of host scheduling.
    fetch: () => { throw new Error("Unexpected network request during replay"); }
  });
  const dir = `courses/${course}/`;
  loadFiles(ctx, ["assets/core/hub.js", dir + "course.js"]);
  const rec = ctx.CourseHub.get(course);
  const chapters = rec.manifest.scripts.filter(name => name.startsWith("chapters/"));
  loadFiles(ctx, [...chapters, "graph.js", "past_exams.js", "misconceptions.js", "exam_blueprint.js"].map(name => dir + name));
  const lh = loadModules(ctx, ["learner_model", "policy", "verifier", "exam_planner", "citations", "prompts", "store", "llm", "view", "agent"]);
  await lh.store.init({ backend: lh.store.createMemoryBackend() });
  await lh.store.saveProfile({ id: "golden", model: "replay", baseUrl: "http://localhost", keyless: true });
  return { ...lh, hub: ctx.CourseHub, data: rec.data };
}

function call(name, args) { return { name, arguments: args }; }
function replay(env, turns) {
  const requests = [];
  env.llm.chat = async request => {
    const i = requests.length;
    requests.push(request);
    assert.ok(i < turns.length, "Unexpected model turn");
    return { content: "", mode: "native", toolCalls: turns[i].map((tc, j) => ({ ...tc, id: `turn-${i}-${j}` })) };
  };
  return requests;
}
function near(value, expected) {
  assert.ok(Math.abs(value - expected) < 1e-8, `Expected ${expected}, received ${value}`);
}
function verdict(actual, status, rules = []) {
  assert.equal(actual.status, status);
  assert.equal(actual.tier, "tier0");
  assert.equal(actual.penalize, status === "INCORRECT");
  assert.deepEqual([...actual.matchedMalRules], rules);
}
function witness({ verifier }, c) {
  const spec = { type: "witness", claim: c.rule };
  for (const [answer, valid] of [[c.invalid, false], [c.valid, true]]) {
    verdict(verifier.verifySubmission({ type: "witness", answer }, { verifySpec: spec }), valid ? "CORRECT" : "INCORRECT");
    const check = verifier.preDeliveryCheck({ verifySpec: { ...spec, witness: c.valid }, arguments: { witness: answer } });
    assert.equal(check.ok, valid);
    assert.equal(check.reasons.length > 0, !valid);
  }
}
async function commit(env, c) {
  const { policy, prompts, verifier } = env;
  for (const name of ["lh_pose_probe", "lh_pose_check", "lh_pose_problem"]) {
    const keys = Object.keys(prompts.TOOLS[name].function.parameters.properties);
    for (const field of ["explanation", "modelSolution"]) {
      for (const answer of ["correctIndex", "correctAnswer"]) {
        assert.ok(keys.includes(field) && keys.indexOf(field) < keys.indexOf(answer), `${name} must commit ${field} before ${answer}`);
      }
    }
  }
  const args = { targetConceptId: c.target, format: "mcq", prompt: c.prompt, options: c.options };
  const gate = fields => policy.validateGate("lh_pose_check", { ...args, ...fields });
  assert.equal(gate({ explanation: c.explanation, correctIndex: c.key, transferTier: 1 }).ok, true);
  assert.equal(gate({ correctIndex: c.key, explanation: c.explanation, transferTier: 1 }).ok, true);
  assert.match(gate({ explanation: "   ", correctIndex: c.key }).error, /commit/i);
  assert.match(gate({ correctIndex: c.key }).error, /commit/i);
  for (const transferTier of [2, 3, 4]) {
    assert.match(gate({ explanation: c.explanation, correctIndex: c.key, transferTier }).error, /transfer/i);
  }
  for (const [answer, status] of [[c.choice, "INCORRECT"], [c.key, "CORRECT"]]) {
    verdict(verifier.verifySubmission({ type: "mcq", answer, confidence: 100 }, { correctIndex: c.key, options: c.options }), status);
  }
  const probe = { ...args, concept: "Modular inverse", explanation: c.explanation, correctIndex: c.key,
    transferTier: 1, verifySpec: { type: "mcq", expected: c.options[c.key] } };
  replay(env, [[call("lh_pose_probe", probe)], [call("lh_pose_probe", { ...probe, previousOutcome: "pass" })]]);
  const chat = await env.agent.startTeach({ courseId: c.course });
  assert.equal(chat.pending.correctIndex, c.key);
  assert.equal(chat.pending.payload.correctIndex, undefined);
  assert.equal(chat.pending.payload.explanation, undefined);
  const continued = await env.agent.submitAnswer(chat.id, { selectedIndex: c.choice, answer: c.en, confidence: 100 });
  assert.equal(continued.pending?.toolCallId, "turn-1-0");
  const evidence = await env.store.listEvidenceV2(c.course, c.target);
  assert.deepEqual(Array.from(evidence, e => [e.outcome, e.confidence, e.transferTier]), [["fail", 100, 1]]);
}
async function citation(env, c) {
  const forged = c.target.replace(/[^:]+$/, "deadbeef");
  const ref = env.citations.validateRef(c.course, c.target);
  assert.equal(ref.status, "verified");
  assert.equal(ref.target.id, c.target);
  assert.equal(env.citations.validateRef(c.course, forged).status, "unverified");
  const requests = replay(env, [[c.target, forged].map(nodeId => call("lh_lookup_course", { nodeId })), []]);
  const chat = await env.agent.startTeach({ courseId: c.course });
  assert.ok(requests[0].tools.some(t => t.function.name === "lh_lookup_course"));
  const rows = chat.messages.filter(m => m.role === "tool" && m.toolName === "lh_lookup_course").map(m => JSON.parse(m.content));
  assert.equal(rows.length, 2);
  const [card, miss] = rows;
  assert.ok(miss.error);
  assert.equal(card.nodeId, c.target);
  assert.ok(card.labelEn.includes(c.labelContains));
  assert.ok(card.contentEn?.trim() && card.contentZh?.trim());
  assert.equal(card.labelEn, env.data.graph.nodes.find(n => n.id === c.target).labelEn);
  assert.equal(`${c.course}:${card.chapterKey}:${env.hub.fingerprint(card.type + "|" + card.labelEn)}`, c.target);
  if (c.wrong) {
    assert.deepEqual([...env.learnerModel.checkConventionBleed(c.course, c.wrong)], [c.rule]);
    assert.deepEqual([...env.learnerModel.checkConventionBleed(c.course, c.right)], []);
  }
}
async function code(env, c) {
  for (const [answer, rules] of [[c.bad, [c.rule]], [c.good, []]]) {
    verdict(env.verifier.verifySubmission({ type: "code_write", answer }, {}), rules.length ? "INCORRECT" : "CHECKS_PASSED", rules);
    const gate = env.verifier.preDeliveryCheck({ verifySpec: { type: "code", code: c.good }, arguments: { code: answer } });
    assert.equal(gate.ok, !rules.length);
    assert.deepEqual([...gate.reasons], rules);
  }
  if (c.target) await citation(env, c);
}
function practice({ policy }, c) {
  const args = { targetConceptId: c.target, type: "proof", statement: c.prompt, modelSolution: c.solution };
  const gate = (state, extra) => policy.validateGate("lh_pose_problem", { ...args, ...extra }, state);
  assert.match(gate({ activeProblem: true }).error, /PracticeGate/);
  assert.match(gate({ practicePause: true }).error, /practice-pause/);
  assert.equal(gate({}).ok, true);
  for (let i = 0; i <= 5; i++) {
    const currentRung = `R${i}`;
    assert.equal(policy.nextAllowedRung(currentRung), `R${Math.min(5, i + 1)}`);
    for (let j = 0; j <= 5; j++) assert.equal(gate({ currentRung }, { rung: `R${j}` }).ok, j === i || j === i + 1);
  }
}
async function sprint(env, c) {
  const plan = { goalTitle: "Arithmetic conversions", nodes: [
    { id: "division", title: "Integer division", conceptRef: c.target, deps: [] },
    { id: "promotion", title: "Mixed arithmetic", conceptRef: c.next, deps: ["division"] }
  ] };
  const first = { questionPhase: "check", nodeId: "division", targetConceptId: c.target, explanation: c.solution,
    stepClaim: "Evaluate an integer quotient", format: "free", prompt: c.prompt };
  const next = { ...first, nodeId: "promotion", targetConceptId: c.next, prompt: c.nextPrompt,
    stepClaim: "Identify promotion", explanation: "Division with a double operand produces a floating quotient." };
  assert.match(env.policy.validateGate("lh_pose_check", next, { plan }).error, /division/);
  assert.match(env.policy.validateGate("lh_goal_reached", {}, { plan, unlockedNodes: new Set(["division"]) }).error, /promotion/);
  const regime = env.policy.selectRegime({ pacingMode: "sprint", prereqReadiness: 1, elementInteractivity: 1 });
  assert.equal(regime.regime, "EXAM_SPRINT");
  assert.ok(regime.skipPF && regime.skipProber && regime.allowEscapeHatches && regime.optionalConfidence);
  // Start with measured recall and calibration so resetting either also fails the case.
  await env.store.addEvidenceV2({ id: "baseline", courseId: c.course, nodeId: c.target, outcome: "pass", confidence: 80, at: now - 86400000 });
  const before = env.store.getOverlay(c.course);
  assert.ok(before.nodes[c.target].S > 0);
  const nodes = JSON.stringify(before.nodes), records = JSON.stringify(before.records);
  assert.equal(env.learnerModel.computeBrierCalibration(before.records).N, 1);
  for (const [method, tag] of [["skipStep", "skipped"], ["revealSolution", "revealed"]]) {
    const requests = replay(env, [[call("lh_plan_init", plan), call("lh_pose_check", first)], [call("lh_pose_check", next)]]);
    const chat = await env.agent.startTeach({ courseId: c.course, pacingMode: "sprint" });
    assert.equal(chat.pending?.payload.nodeId, first.nodeId);
    assert.equal(chat.pending.payload.explanation, undefined);
    assert.equal(requests[0].tools.some(t => t.function.name === "lh_pose_probe"), false);
    const released = await env.agent[method](chat.id, first.nodeId);
    assert.equal(released.pending, null);
    assert.equal(released.messages.some(m => m.role === "assistant" && m.content === c.solution), tag === "revealed");
    const continued = await env.agent.sendMessage(chat.id, "Continue / 继续");
    assert.equal(continued.pending?.payload.nodeId, next.nodeId);
    const rows = await env.store.listEvidenceV2(c.course, c.target);
    assert.deepEqual(Array.from(rows.filter(r => r.chatId === chat.id), r => r.override), [tag]);
    const after = env.store.getOverlay(c.course);
    assert.equal(JSON.stringify(after.nodes), nodes);
    assert.equal(JSON.stringify(after.records), records);
    assert.equal(env.learnerModel.computeBrierCalibration(after.records).N, 1);
  }
}
function domain({ verifier }, c) {
  const spec = { expected: c.expected, domain: c.interval };
  const submission = { type: "numeric", answer: c.answer };
  verdict(verifier.verifySubmission(submission, spec), "INCORRECT", [c.rule]);
  verdict(verifier.verifySubmission(submission, { ...spec, excludedPoints: [c.hole] }), "CORRECT");
}
async function translation({ verifier }, c) {
  const spec = { kind: "quantifiers" };
  verdict(verifier.verifySubmission({ type: "math_pad", answer: c.reversed }, spec), "INCORRECT", [c.rule]);
  for (const [roundTripText, status] of [[c.reversed, "TRANSLATION_AMBIGUOUS"], [c.source, "CHECKS_PASSED"]]) {
    const { ast: blocks, body } = verifier.checkQuantifierOrder(roundTripText);
    const formalizerFn = async () => ({ roundTripText, ast: { kind: "quantifiers", blocks, body } });
    verdict(await verifier.verifySubmission({ type: "proof", answer: c.source }, { hasCheapSlot: true, formalizerFn }), status);
  }
}
async function mcq(env, c) {
  const pose = options => call("lh_pose_probe", { targetConceptId: c.target, concept: "Derivative", format: "mcq", prompt: c.prompt,
    explanation: "Apply the power rule to x squared.", correctIndex: 0, options, verifySpec: { type: "mcq", expected: c.expected } });
  for (const options of c.drafts) {
    const tc = pose(options);
    const gate = env.verifier.preDeliveryCheck({ ...tc, verifySpec: tc.arguments.verifySpec });
    assert.equal(gate.ok, false);
    assert.match(gate.reasons.join(" "), /exactly one true option/);
  }
  replay(env, c.drafts.map(options => [pose(options)]));
  const rejected = await env.agent.startTeach({ courseId: c.course });
  assert.equal(rejected.lastError?.kind, "pre_delivery");
  assert.ok(!rejected.pending && !rejected.acceptedQuestions?.length);
  replay(env, [[pose(c.drafts[1])], [pose(c.corrected)]]);
  const repaired = await env.agent.startTeach({ courseId: c.course });
  assert.equal(repaired.pending?.toolCallId, "turn-1-0");
  assert.deepEqual([...repaired.pending.payload.options], c.corrected);
  assert.equal(repaired.acceptedQuestions.length, 1);
}
function sequence({ verifier }, c) {
  const spec = { kind: "sequence", partialSums: true, claim: "cauchy", n: c.n, epsilon: c.epsilon };
  const sample = verifier.inspectSequence(c.term, spec);
  assert.ok(sample.adjacentGap < c.epsilon && sample.tailGap >= c.epsilon);
  verdict(verifier.verifySubmission({ type: "math_pad", answer: c.term }, spec), "INCORRECT", [c.rule]);
  verdict(verifier.verifySubmission({ type: "math_pad", answer: c.control }, spec), "CHECKS_PASSED");
}
async function circular(env, c) {
  const context = { kind: "citations", targetNodeId: c.target, graph: env.data.graph };
  for (const [id, rules] of [[c.downstream, [c.rule]], [c.upstream, []]]) {
    verdict(env.verifier.verifySubmission({ type: "math_pad", answer: [id] }, context), rules.length ? "INCORRECT" : "CHECKS_PASSED", rules);
  }
  await citation(env, c);
}
function convention({ learnerModel }, c) {
  const check = scope => [...learnerModel.checkConventionBleed(c.course, c.answer, scope)];
  assert.deepEqual(check(c.defaultScope), [c.rule]);
  for (const scope of c.scoped) assert.deepEqual(check(scope), []);
}
function pf({ policy }, c) {
  const { regime, maxGenerationTurns } = policy.selectRegime({ prereqReadiness: 0.75, elementInteractivity: 3 });
  assert.equal(regime, "PF");
  assert.equal(maxGenerationTurns, 2);
  const gate = (generationTurns, questionPhase) => policy.validateGate("lh_pose_check",
    { targetConceptId: c.target, prompt: c.prompt, explanation: c.solution, questionPhase }, { regime, generationTurns });
  assert.equal(gate(1, "predict").ok, true);
  assert.match(gate(2, "predict").error, /PF_CONSOLIDATE/);
  assert.equal(gate(2, "check").ok, true);
}
function examOptions(env, c) {
  return { now, examDateTs: now, overlay: env.learnerModel.createEmptyOverlay(c.course), graph: env.data.graph, blueprint: env.data.examBlueprint };
}
function paper(env, c) {
  const options = examOptions(env, c);
  const cold = env.examPlanner.computeExamReadiness(options);
  near(cold.verifiedFloorMarks, 0);
  near(cold.potentialCeilingMarks, c.max);
  const core = options.blueprint.items.filter(item => item.syllabusScope === "core");
  const weight = item => item.marks * item.recurrenceWeight;
  const total = core.reduce((sum, item) => sum + weight(item), 0);
  for (const { id } of options.graph.nodes) env.learnerModel.applyEvidenceToOverlay(options.overlay, options.graph, { nodeId: id, outcome: "pass" }, now);
  const full = env.examPlanner.computeExamReadiness(options);
  assert.equal(full.paperMaxMarks, c.max);
  near(full.expectedMarks, c.max);
  near(full.evaluatedCoverage, 1);
  assert.deepEqual(Array.from(full.items, item => item.id).sort(), Array.from(core, item => item.id).sort());
  for (const id of c.optional) assert.ok(full.pruned.optional.some(item => item.id === id), `Missing optional item ${id}`);
  const marks = new Map(full.items.map(item => [item.id, item.expectedMarks]));
  for (const item of core) near(marks.get(item.id), c.max * weight(item) / total);
}
function closure(env, c) {
  const options = examOptions(env, c);
  const original = JSON.stringify(options.overlay);
  const plan = budgetMinutes => env.examPlanner.planMinimumPath({ ...options, budgetMinutes });
  assert.equal(plan(c.plans[0].minutes - 1).steps.length, 0);
  for (const p of c.plans) {
    const run = plan(p.minutes);
    assert.equal(run.steps.length, 1);
    const [step] = run.steps;
    assert.equal(step.itemId, p.item);
    assert.deepEqual([...step.closure].sort(), [...p.closure].sort());
    const item = options.blueprint.items.find(row => row.id === p.item);
    assert.deepEqual([...step.clause], [...item.conceptClauses[0]]);
    assert.equal(step.estimatedMinutes, p.minutes);
    assert.equal(run.totalMinutes, p.minutes);
    near(run.baselineMarks, 0);
    near(run.forecastMarks, p.marks);
    near(step.deltaMarks, p.marks);
    near(step.roi, p.marks / p.minutes);
    assert.equal(JSON.stringify(options.overlay), original);
  }
}

const checks = { witness, commit, citation, code, practice, sprint, domain, translation, mcq, sequence, circular, convention, pf, paper, closure };
async function runEval() {
  assert.equal(cases.length, 20);
  assert.equal(new Set(cases.map(c => c.id)).size, 20, "Expected unique case IDs");
  const results = [], perCourse = {};
  for (const course of courses) {
    const group = cases.filter(c => c.course === course);
    assert.equal(group.length, 5, `Expected five ${course} cases`);
    let passed = 0;
    for (const c of group) {
      try {
        assert.match(c.en, /[A-Za-z]/);
        assert.match(c.zh, /\p{Script=Han}/u);
        const env = await environment(course);
        if (c.rule) assert.ok(env.data.misconceptions.some(r => r.id === c.rule && r.courseId === course), `Missing course rule ${c.rule}`);
        await checks[c.check](env, c);
        results.push({ course, id: c.id, ok: true });
        passed++;
      } catch (error) {
        results.push({ course, id: c.id, ok: false, error: error.message });
      }
    }
    perCourse[course] = { passed, total: group.length, passRate: passed / group.length };
  }
  const passed = results.filter(r => r.ok).length;
  return { results, perCourse, passed, total: results.length, passRate: passed / results.length };
}
function printReport(report) {
  console.log("Phase 3 golden evaluation\n\nCourse     Passed     Rate");
  function row(label, r) {
    console.log(`${label.padEnd(10)} ${`${r.passed}/${r.total}`.padStart(5)} ${(r.passRate * 100).toFixed(0).padStart(7)}%`);
  }
  for (const [course, counts] of Object.entries(report.perCourse)) row(course, counts);
  console.log("--------------------------");
  row("Overall", report);
  for (const r of report.results.filter(r => !r.ok)) console.error(`FAIL ${r.course} / ${r.id}\n${r.error}`);
}
module.exports = { runEval };
if (require.main === module) {
  runEval().then(report => {
    printReport(report);
    process.exitCode = report.passRate >= threshold ? 0 : 1;
  }).catch(error => { console.error(error); process.exitCode = 1; });
}

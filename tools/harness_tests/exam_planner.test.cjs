"use strict";
const H = require("./_load.cjs");
const { assert } = H;
const ctx = H.createContext();
const LH = H.loadModules(ctx, ["learner_model", "exam_planner"]);
const model = LH.learnerModel;
const { computeExamReadiness: score, planMinimumPath: plan } = LH.examPlanner;
const now = 1700000000000, day = 86400000;
function item(id, marks, conceptClauses, extra) {
  return { id, marks, conceptClauses, syllabusScope: "core", ...extra };
}
function fixture(courseId, items, minutes = { a: 5, b: 10 }, edges = []) {
  return { now, examDateTs: now, overlay: model.createEmptyOverlay(courseId),
    graph: { nodes: Object.entries(minutes).map(([id, estimatedMinutes]) => ({ id, estimatedMinutes })), edges },
    blueprint: { paperMaxMarks: courseId === "sas" ? 50 : 100, items } };
}
function review(f, id) {
  model.applyEvidenceToOverlay(f.overlay, f.graph, { nodeId: id, outcome: "pass" }, now);
}
function near(actual, expected) { assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} differs from ${expected}`); }

H.test("weighted core marks normalize to each paper and optional and legacy items are listed separately", () => {
  for (const [course, max] of [["sas", 50], ["j1ac", 100]]) {
    const f = fixture(course, [item("one", 3, [["a"]], { recurrenceWeight: 2 }), item("two", 2, [["b"]]),
      item("option", 80, [["b"]], { syllabusScope: "optional" }), item("old", 100, [["b"]], { syllabusScope: "legacy" })]);
    review(f, "a");
    const result = score(f);
    near(result.expectedMarks, 0.75 * max);
    near(result.verifiedFloorMarks, 0.75 * max);
    near(result.evaluatedCoverage, 0.75);
    near(result.potentialCeilingMarks, max);
    assert.equal(result.items.length, 2);
    for (const [scope, id] of [["optional", "option"], ["legacy", "old"]]) {
      assert.equal(result.prunedCounts[scope], 1);
      assert.equal(result.pruned[scope][0].id, id);
    }
    review(f, "b");
    near(score(f).expectedMarks, max);
  }
});

H.test("cold start, passive exposure, partial coverage and exam-day alternative clause recall", () => {
  const f = fixture("sas", [item("exam", 5, [["a", "b"], ["c"]])], { a: 3, b: 4, c: 6 });
  model.applyPassiveExposure(f.overlay, "a", "chapter");
  const cold = score(f);
  assert.equal(cold.evaluatedCoverage, 0);
  assert.equal(cold.verifiedFloorMarks, 0);
  assert.equal(cold.potentialCeilingMarks, 50);
  review(f, "a"); review(f, "b"); review(f, "c");
  f.examDateTs += 7 * day;
  const result = score(f);
  near(result.expectedMarks, 50 * model.computeEffectiveRetrievability(f.overlay, f.graph, "c", f.examDateTs));
  near(result.potentialCeilingMarks, result.verifiedFloorMarks);
  assert.ok(result.expectedMarks < 50);
});

H.test("effective exam-day mal-rule activations multiply with both kappa bounds", () => {
  const f = fixture("sas", [item("one", 12, [["a"]], { hazardMalRules: [{ id: "x", kappa: 0.01 }, { id: "y", kappa: 1 }] })]);
  review(f, "a");
  for (const id of ["x", "y"]) model.recordMalRuleHit(f.overlay, id, now);
  model.recordMalRuleResist(f.overlay, "y", now);
  f.examDateTs += 7 * day;
  const a = model.effectiveActivation(f.overlay.malRules.y, f.examDateTs);
  const result = score(f);
  near(result.items[0].hazardFactor, (1 - 0.15 * 0.5) * (1 - 0.5 * a));
  near(result.expectedMarks, 50 * result.items[0].hazardFactor * result.items[0].readiness);
});

H.test("all prerequisites of a multi-premise item are packed together, with shared nodes charged once", () => {
  const f = fixture("j1ac", [item("joint", 8, [["a", "b"]]), item("follow", 2, [["b", "c"]])],
    { root: 2, a: 3, b: 3, c: 6 }, ["a", "b"].map(conclusion => ({ conclusion, premises: ["root"] })));
  const original = JSON.stringify(f.overlay);
  const run = budgetMinutes => plan({ ...f, budgetMinutes });
  assert.equal(run(7).steps.length, 0);
  const first = run(8);
  assert.equal(first.steps.length, 1);
  assert.deepEqual(Array.from(first.steps[0].closure), ["root", "a", "b"]);
  near(first.steps[0].deltaMarks, 80);
  near(first.steps[0].roi, 10);
  const full = run(14);
  assert.deepEqual(Array.from(full.steps[1].closure), ["c"]);
  near(full.steps[1].deltaMarks, 20);
  near(full.forecastMarks, 100);
  near(full.totalMinutes, 14);
  assert.equal(JSON.stringify(f.overlay), original);
});

H.test("minimum-cost closure accounts for overlap between alternative prerequisite paths", () => {
  const f = fixture("sas", [item("question", 5, [["x", "y"]])], { a: 4, b: 5, x: 1, y: 1 }, [
    { conclusion: "x", premises: ["a"] }, { conclusion: "x", premises: ["b"] }, { conclusion: "y", premises: ["b"] }]);
  const result = plan({ ...f, budgetMinutes: 7 });
  assert.equal(result.steps.length, 1);
  assert.deepEqual(Array.from(result.steps[0].closure), ["b", "x", "y"]);
  near(result.forecastMarks, 50);
});

H.test("ROI uses indirect gains across the whole paper and skips unaffordable groups", () => {
  const f = fixture("sas", [item("root", 4, [["a"]]), item("dependent", 4, [["b"]]), item("large", 12, [["c"]])],
    { a: 2, b: 4, c: 12 }, [{ conclusion: "b", premises: ["a"] }]);
  review(f, "b");
  const result = plan({ ...f, budgetMinutes: 2 });
  assert.deepEqual(Array.from(result.steps[0].closure), ["a"]);
  assert.ok(result.steps[0].deltaMarks > 10);
  near(result.forecastMarks, 20);
});

H.test("standalone and route mounts render the range, safe labels, controls and anchored launch", async () => {
  const f = fixture("sas", [item("exam", 4, [["a", "b"]], { title: "Proof <A>", hazardMalRules: [{ id: "rule", kappa: 0.4 }] })]);
  model.recordMalRuleHit(f.overlay, "rule", now);
  let extension;
  ctx.CourseHub = { get: () => ({ data: { examBlueprint: f.blueprint, graph: f.graph,
    misconceptions: [{ id: "rule", counterexampleEn: "Consider n = 1." }] } }), registerExtension(ext) { extension = ext; } };
  LH.store = { getOverlay: () => f.overlay };
  H.loadModules(ctx, ["exam_planner_ui"]);
  const parts = new Map();
  const container = { innerHTML: "", querySelector(key) {
    if (!parts.has(key)) parts.set(key, { innerHTML: "", value: "" });
    return parts.get(key);
  } };
  await LH.examPlannerUI.renderInto(container, "sas");
  const html = () => [container.innerHTML, ...Array.from(parts.values(), p => p.innerHTML)].join("");
  assert.match(html(), /0–40 \/ 50/);
  assert.doesNotMatch(html(), /Expected marks<|\p{Extended_Pictographic}/u);
  assert.match(html(), /Proof &lt;A&gt;/);
  assert.match(html(), /Consider n = 1/);
  assert.match(html(), /#\/sas\/harness\/teach\/a/);
  const range = container.querySelector('input[type="range"]');
  range.value = 0; range.oninput();
  assert.doesNotMatch(html(), /#\/sas\/harness\/teach/);
  assert.ok(extension.views["exam-readiness"]);
  extension.afterRender({ view: "exam-readiness", courseId: "sas" }, { querySelector: () => null });
});

H.run();

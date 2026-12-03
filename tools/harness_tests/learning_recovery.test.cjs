"use strict";
const H = require("./_load.cjs");
const { assert } = H;
const { learnerModel: model, examPlanner } = H.loadModules(H.createContext(), ["learner_model", "exam_planner"]);
const graph = { nodes: [{ id: "multiplication" }], edges: [] };
const now = 1700000000000;

H.test("contrary evidence can reverse a long streak and recover legacy saturated probabilities", () => {
  const overlay = model.createEmptyOverlay("math");
  function observe(outcome, i) {
    model.applyEvidenceToOverlay(overlay, graph, { id: `${outcome}_${i}`, nodeId: "multiplication", outcome }, now + i * 1000);
  }
  for (let i = 0; i < 20; i++) observe("pass", i);
  assert.ok(overlay.nodes.multiplication.p > 0.99);
  for (let i = 20; i < 50; i++) observe("fail", i);
  assert.ok(overlay.nodes.multiplication.p < 0.01);
  assert.ok(model.bayesianUpdate(1, "fail") < 1);
  assert.ok(model.bayesianUpdate(0, "pass") > 0);
});

H.test("a newly failed concept lowers the exam forecast and produces a repair within budget", () => {
  const overlay = model.createEmptyOverlay("math");
  model.applyEvidenceToOverlay(overlay, graph, { id: "first", nodeId: "multiplication", outcome: "fail" }, now);
  const options = { now, examDateTs: now, graph, overlay, budgetMinutes: 10,
    blueprint: { paperMaxMarks: 100, items: [{ id: "one", marks: 1, syllabusScope: "core", conceptClauses: [["multiplication"]] }] } };
  const score = examPlanner.computeExamReadiness(options);
  assert.equal(score.evaluatedCoverage, 1);
  assert.ok(score.expectedMarks < 10);
  assert.equal(score.verifiedFloorMarks, score.expectedMarks);
  const plan = examPlanner.planMinimumPath(options);
  assert.equal(plan.baselineMarks, score.expectedMarks);
  assert.equal(plan.steps.length, 1);
  assert.deepEqual(Array.from(plan.steps[0].closure), ["multiplication"]);
  assert.equal(plan.forecastMarks, 100);
  assert.equal(overlay.nodes.multiplication.failed, true);
});

H.run();

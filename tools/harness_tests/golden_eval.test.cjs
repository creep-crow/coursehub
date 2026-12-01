"use strict";
const { assert, test, run } = require("./_load.cjs");
const { runEval } = require("../harness_eval/run_eval.cjs");

test("Phase 3 golden evaluation passes at least 90% of 20 cases across four courses", async () => {
  const report = await runEval();
  assert.equal(report.total, 20);
  assert.deepEqual(Object.keys(report.perCourse).sort(), ["c-lang", "j1ac", "mfc", "sas"]);
  for (const [course, counts] of Object.entries(report.perCourse)) {
    const rows = report.results.filter(r => r.course === course);
    assert.equal(rows.length, 5);
    assert.equal(counts.total, 5);
    assert.equal(counts.passed, rows.filter(r => r.ok).length);
    assert.equal(counts.passRate, counts.passed / 5);
  }
  const failures = report.results.filter(r => !r.ok);
  assert.equal(report.passed, 20 - failures.length);
  assert.equal(report.passRate, report.passed / 20);
  const diagnostics = failures.map(r => `${r.course} / ${r.id}\n${r.error}`).join("\n");
  if (failures.length) console.log(diagnostics);
  assert.ok(report.passRate >= 0.9, `${report.passed}/20 passed\n${diagnostics}`);
});

run();

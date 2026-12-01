"use strict";
const fs = require("node:fs");
const path = require("node:path");
const H = require("./_load.cjs");
const { test, assert } = H;
const M = require("../../assets/harness/learner_model.js");
const DAY = 86400000;
const courses = {};
const ctx = H.createContext({ CourseHub: { data(id) { return courses[id] || (courses[id] = {}); } } });
const files = fs.readdirSync(path.join(H.ROOT, "courses")).map(id => `courses/${id}/graph.js`)
  .filter(file => fs.existsSync(path.join(H.ROOT, file)));
H.loadFiles(ctx, files);

function close(actual, expected, tolerance = 1e-12) {
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} differs from ${expected}`);
}
function graph(ids, edges) {
  return M.buildSurmiseGraph({ nodes: ids.split(" ").map(id => ({ id })),
    edges: edges.map(([conclusion, premises, partial]) => ({ conclusion, premises: premises.split(" "), partial })) });
}
function seed(overlay, id, patch = {}) {
  overlay.nodes[id] = { S: 1, D: 5, p: 0.5, failed: false, held: false, lastReviewTs: 0,
    implicitCredit: 0, passiveCredit: 0, ...patch };
  return overlay.nodes[id];
}

test("CommonJS and zero-build VM expose the same API, repeat loading preserves the instance", () => {
  const first = H.loadModules(ctx, ["learner_model"]).learnerModel;
  assert.deepEqual(Object.keys(first).sort(), Object.keys(M).sort());
  assert.equal(H.loadModules(ctx, ["learner_model"]).learnerModel, first);
  assert.equal(first.fsrsInit(3).S, M.fsrsInit(3).S);
});

test("All 296 real nodes have finite cold-start metrics and all 36 roots form the outer fringe", () => {
  assert.equal(files.length, 4);
  let roots = 0, total = 0;
  for (const [id, { graph: raw }] of Object.entries(courses)) {
    const graph = M.buildSurmiseGraph(raw), overlay = M.createEmptyOverlay(id);
    const incoming = new Set(raw.edges.map(e => e.conclusion));
    const expected = [...raw.nodes].map(n => n.id).filter(n => !incoming.has(n));
    const { inner, outer } = M.computeFringes(graph, new Set());
    assert.ok(expected.length);
    assert.deepEqual([...outer], expected);
    assert.equal(inner.length, 0);
    for (const q of expected) {
      assert.deepEqual(graph.sigma[q], [[]]);
      assert.equal(M.computePrereqReadiness(overlay, graph, q, 0), 1);
    }
    for (const q of graph.ids) {
      const view = M.deriveViewState(overlay, id, q, graph, 0);
      assert.equal(view.status, "unprobed");
      for (const x of [view.p, view.retrievability, view.readiness]) assert.ok(x >= 0 && x <= 1);
    }
    assert.equal(Object.keys(overlay.nodes).length, 0);
    roots += expected.length;
    total += graph.ids.length;
  }
  assert.equal(roots, 36);
  assert.equal(total, 296);
});

test("OR of ANDs, min across each clause, partial reminders and cold priors", () => {
  const g = graph("a b c x y", [["x", "a b"], ["x", "c"], ["y", "b", true]]);
  assert.deepEqual(M.computeFringes(g, ["a"]), { inner: ["a"], outer: ["b", "c", "y"] });
  assert.ok(M.computeFringes(g, ["a", "b"]).outer.includes("x"));
  assert.deepEqual(M.computeFringes(g, ["c", "x"]).inner, ["x"]);
  assert.ok(M.computeFringes(g, ["a", "b", "c", "x"]).inner.includes("c"));
  const o = M.createEmptyOverlay("test");
  seed(o, "a", { S: 0, p: 0.9 }); seed(o, "b", { p: 0.8 }); seed(o, "c", { S: 0, p: 0.71 });
  close(M.computePrereqReadiness(o, g, "x", DAY), 0.8 * 0.9);
  close(M.computePrereqReadiness(o, g, "x", 100 * DAY), 0.71);
  assert.equal(M.computePrereqReadiness(o, g, "y", DAY), 1);
});

test("BLIM posterior uses clamped slip and MCQ or verified-response guessing", () => {
  close(M.bayesianUpdate(0.5, "pass", { k: 4, slip: 0 }), 0.98 / (0.98 + 0.25));
  close(M.bayesianUpdate(0.5, "fail", { k: 4, slip: 1 }), 0.15 / (0.15 + 0.75));
  close(M.bayesianUpdate(0.5, "pass", { kind: "proof", slip: 0.1 }), 0.9 / 0.92);
  close(M.bayesianUpdate(0.5, "fail", { kind: "construction", slip: 0.1 }), 0.1 / 1.08);
  const g = graph("a b c d e", [["b", "a"], ["c", "b", true], ["d", "c", true], ["e", "d"]]);
  const o = M.createEmptyOverlay("test");
  for (const id of g.ids) seed(o, id, { p: 0.001 });
  o.nodes.a.p = 0.5; o.nodes.b.p = 0.3;
  assert.equal(M.selectOptimalProbe(o, g, "e"), "b"); // 3 hops, even across low-weight edges
  assert.equal(M.selectOptimalProbe(o, g, "d"), "a");
  o.nodes.e.p = 0.5;
  assert.equal(M.selectOptimalProbe(o, g, "e"), "e");
});

test("FSRS-6 initializes all grades, inverts the forgetting curve and damps difficulty", () => {
  const w = M.FSRS_WEIGHTS;
  assert.equal(w.length, 21);
  for (let grade = 1; grade <= 4; grade++) {
    const { S, D } = M.fsrsInit(grade);
    close(S, [0.212, 1.2931, 2.3065, 8.2956][grade - 1]);
    close(D, Math.max(1, 6.4133 - Math.exp(0.8334 * (grade - 1)) + 1));
    close(M.fsrsRetrievability(S, S), 0.9, 1e-9);
    for (const target of [0.6, 0.9, 0.95, 1]) close(M.fsrsRetrievability(M.fsrsInterval(S, target), S), target);
    close(M.fsrsUpdateDifficulty(6, grade), 0.001 * M.fsrsInit(4).D + 0.999 * (6 - 3.0194 * (grade - 3) * 4 / 9));
  }
  assert.equal(M.fsrsUpdateDifficulty(1, 4), 1);
  assert.equal(M.fsrsRetrievability(0, 0), 0);
});

test("Same-day grade guards, cross-day success and both branches of the lapse cap", () => {
  const w = M.FSRS_WEIGHTS, D = 5;
  for (const grade of [1, 2, 3, 4]) {
    const S = 1e6;
    const scaled = Math.exp(w[17] * (grade - 3 + w[18])) * S ** -w[19];
    close(M.fsrsReview({ S, D }, grade, 0.99999).S, S * (grade >= 3 ? Math.max(1, scaled) : scaled));
  }
  for (const grade of [2, 3, 4]) {
    const growth = Math.exp(w[8]) * 6 * (Math.exp(w[10] * 0.1) - 1);
    close(M.fsrsReview({ S: 1, D }, grade, 1).S, 1 + growth * (grade === 2 ? w[15] : grade === 4 ? w[16] : 1));
  }
  for (const [S, t, capped] of [[0.01, 1e6, true], [10, 2, false]]) {
    const R = M.fsrsRetrievability(t, S), cap = S / Math.exp(w[17] * w[18]);
    const lapse = w[11] * D ** -w[12] * ((S + 1) ** w[13] - 1) * Math.exp(w[14] * (1 - R));
    assert.equal(lapse >= cap, capped);
    close(M.fsrsReview({ S, D }, 1, t).S, Math.min(cap, lapse));
  }
});

test("Observation grades cover every pass boundary in tiers 1–4, with override and failure precedence", () => {
  for (const transferTier of [1, 2, 3, 4]) {
    for (const confidence of [0, 59, 60, 79, 80, 100]) {
      const e = { outcome: "pass", confidence, transferTier, hintsUsed: 0 };
      assert.equal(M.mapObservationToGrade(e), confidence < 60 ? 2 : confidence >= 80 && transferTier >= 3 ? 4 : 3);
      assert.equal(M.mapObservationToGrade({ ...e, hintsUsed: 1 }), 2);
      for (const flag of [{ outcome: "fail" }, { malRuleTriggered: true }, { isDontKnow: true }]) {
        assert.equal(M.mapObservationToGrade({ ...e, ...flag }), 1);
        assert.equal(M.mapObservationToGrade({ ...e, ...flag, isOverride: true }), null);
      }
    }
  }
});

test("Real SAS diamond credits the shared modulus prerequisite once using its strongest path", () => {
  const g = M.buildSurmiseGraph(courses.sas.graph), o = M.createEmptyOverlay("sas");
  const child = "sas:ch2:eda3d01b", via = "sas:ch2:fcbcd3a0", parent = "sas:ch1:986c6e84";
  assert.ok(g.sigma[child][0].includes(via) && g.sigma[child][0].includes(parent));
  assert.ok(g.sigma[via][0].includes(parent));
  const p = seed(o, parent), sibling = seed(o, via, { implicitCredit: 0.65 });
  const gain = M.fsrsReview(p, 3, 5).S - 1;
  M.propagateFIRe(o, g, child, 3, 5 * DAY);
  close(p.S, 1 + 0.6 * gain); close(p.implicitCredit, 0.6);
  assert.equal(p.lastReviewTs, 0);
  close(sibling.implicitCredit, 0.25); assert.equal(sibling.lastReviewTs, 5 * DAY);
  M.propagateFIRe(o, g, child, 3, 5 * DAY);
  close(p.implicitCredit, 0.2); assert.equal(p.lastReviewTs, 5 * DAY);
  close(sibling.implicitCredit, 0.25);
});

test("FIRe skips young and well-retained reviews, caps depth, prunes weak paths, floors only cold priors", () => {
  const g = graph("a b c d e f g h", [["b", "a"], ["c", "b"], ["d", "c"], ["e", "d f g"], ["f", "h", true], ["h", "a"]]);
  const o = M.createEmptyOverlay("test");
  const young = seed(o, "d", { lastReviewTs: 4.5 * DAY }), retained = seed(o, "g", { S: 1000 });
  seed(o, "h", { S: 0, p: 0 });
  M.propagateFIRe(o, g, "e", 3, 5 * DAY);
  assert.equal(young.S, 1); assert.equal(retained.S, 1000);
  close(o.nodes.f.p, 0.55 * 0.6); close(o.nodes.h.p, 0.55 * 0.6 * 0.3);
  assert.equal(o.nodes.h.S, 0); assert.equal(o.nodes.h.implicitCredit, 0);
  assert.ok(o.nodes.b); assert.equal(o.nodes.a, undefined);
  for (const p of Object.values(o.nodes)) for (const k of ["S", "D", "p", "implicitCredit"]) assert.ok(Number.isFinite(p[k]));
});

test("Upward recall multiplies each clause, recurses into reviewed parents and uses cold/failed fallbacks", () => {
  const g = graph("a b c x y", [["x", "a b"], ["x", "c", true], ["y", "x"]]), o = M.createEmptyOverlay("test");
  seed(o, "x"); seed(o, "y"); seed(o, "a", { S: 0, p: 0.9 }); seed(o, "c", { S: 0, failed: true });
  const support = Math.max((0.9 * 0.75) ** 0.3, 0.35 ** 0.3);
  close(M.computeEffectiveRetrievability(o, g, "y", DAY), 0.9 * (0.9 * support) ** 0.6);
  assert.equal(M.blameAttribution(o, g, "x", DAY), null);
  seed(o, "a", { S: 2 }); seed(o, "b", { S: 0.3 });
  assert.equal(M.blameAttribution(o, g, "x", 100 * DAY), "b");
  close(M.computeEffectiveRetrievability(o, g, "x", 100 * DAY), M.fsrsRetrievability(100, 1) * 0.35 ** 0.3);
  assert.equal(M.scoreInterleaveCandidate("x", "x", 1), 0);
  assert.equal(M.scoreInterleaveCandidate("b", "x", 0.7), 0.7);
});

test("Repeated misconception hits strengthen, resistance suppresses and 45% of suppression recovers", () => {
  const o = M.createEmptyOverlay("test"), rule = "M";
  const first = M.recordMalRuleHit(o, rule, 0).activation;
  const high = M.recordMalRuleHit(o, rule, 0).activation;
  assert.ok(high > first);
  const state = M.recordMalRuleResist(o, rule, DAY);
  const low = M.effectiveActivation(state, DAY);
  assert.ok(low < high && M.effectiveActivation(state, 2 * DAY) > low);
  close(M.effectiveActivation(state, 10000 * DAY), low + 0.45 * (high - low));
  assert.equal(M.effectiveActivation(undefined, 0), 0);
});

test("Convention bleed distinguishes natural-number declarations, PMI and default indices from local summation indices", () => {
  const n = "M-CONV-N0-BLEED";
  for (const id of ["sas", "j1ac"]) {
    assert.deepEqual(M.checkConventionBleed(id, String.raw`\mathbb{N}=\{0,1,2,\ldots\}`), [n]);
    assert.deepEqual(M.checkConventionBleed(id, "n=0", { kind: "PMI base case" }), [n]);
    assert.deepEqual(M.checkConventionBleed(id, "n=0", "default sequence index"), [n]);
    assert.deepEqual(M.checkConventionBleed(id, "N includes 0"), [n]);
    assert.deepEqual(M.checkConventionBleed(id, "n=0"), []);
    assert.deepEqual(M.checkConventionBleed(id, "The induction step also works for n=0"), []);
    assert.deepEqual(M.checkConventionBleed(id, "Set the threshold N=0 here"), []);
  }
  for (const s of [String.raw`\sum_{n=0}^{\infty} a_n x^n`, "n=0 for (x-c)^n", "geometric series starting at n=0"]) {
    assert.deepEqual(M.checkConventionBleed("sas", s, "default sequence index"), []);
  }
  assert.deepEqual(M.checkConventionBleed("mfc", "ℕ={1,2,3,...}"), [n]);
  assert.deepEqual(M.checkConventionBleed("mfc", "ℕ={0,1,2,...}"), []);
  for (const s of [String.raw`\log x = \log_{10}x`, "log is base 10", "log(100) = 2"]) {
    assert.deepEqual(M.checkConventionBleed("mfc", s), ["M-CONV-LOG-BLEED"]);
    assert.deepEqual(M.checkConventionBleed("sas", s), []);
  }
  for (const s of [String.raw`\log x = \ln x`, String.raw`\ln x`, String.raw`\log_{10}(100)=2`, "log(100) = 2 ln(10)",
    String.raw`\log x = \log_{10}x / \log_{10}e`]) {
    assert.deepEqual(M.checkConventionBleed("mfc", s), []);
  }
});

test("Murphy components match a direct binned score including partial failures and window exclusions", () => {
  const records = [0, 30, 50, 70, 90, 100].flatMap(confidence =>
    ["partial", "fail", "pass"].map(outcome => ({ outcome, confidence })));
  const excluded = [{ action: "dont_know" }, { outcome: "dont_know" }, { isOverride: true }, { sliderTouched: false }, { confidenceTouched: false }]
    .map(flags => ({ outcome: "pass", confidence: 90, ...flags }));
  const cal = M.computeBrierCalibration([...records, ...excluded]);
  assert.equal(cal.N, 18);
  const direct = records.reduce((sum, e) => sum + (e.confidence / 100 - Number(e.outcome === "pass")) ** 2, 0) / records.length;
  close(cal.BS, direct); close(cal.RES, 0); close(cal.UNC, 2 / 9); close(cal.REL, direct - 2 / 9);
  assert.equal(cal.BS, cal.REL - cal.RES + cal.UNC);
  assert.equal(M.computeBrierCalibration([...records, ...excluded], 2).N, 2);
  close(M.computeBrierCalibration([{ outcome: "fail", confidence: 86 }]).BS, 0.9 ** 2);
  const perfect = M.computeBrierCalibration([{ outcome: "pass", confidence: 100 }, { outcome: "fail", confidence: 0 }]);
  close(perfect.RES, 0.25); close(perfect.BS, 0);
  const empty = M.computeBrierCalibration(excluded);
  assert.equal(empty.N, 0);
  for (const key of ["BS", "REL", "RES", "UNC"]) assert.equal(empty[key], null);
});

test("Alert gates at 10 and 15 observations and hypercorrection from the first error", () => {
  const records = Array.from({ length: 31 }, (_, i) => ({ outcome: i % 2 ? "pass" : "fail", confidence: 100 }));
  const cal = n => M.computeBrierCalibration(records.slice(0, n));
  assert.equal(cal(9).illusionAlert, false); assert.equal(cal(10).illusionAlert, true);
  assert.equal(cal(14).lowResolutionAlert, false); assert.equal(cal(15).lowResolutionAlert, true);
  assert.equal(cal(31).N, 30);
  assert.equal(M.isQ1Hypercorrection(75, "fail"), true);
  assert.equal(M.isQ1Hypercorrection(75, "partial"), true);
  assert.equal(M.isQ1Hypercorrection(74, "fail"), false);
  assert.equal(M.isQ1Hypercorrection(100, "pass"), false);
});

test("Overlay integration caps passive credit, replays evidence once across JSON reloads and emits a bounded snapshot", () => {
  const g = courses.sas.graph, q = g.nodes[0].id, o = M.createEmptyOverlay("sas");
  const prior = M.deriveViewState(o, "sas", q, g, 0).p;
  for (let i = 0; i < 30; i++) M.applyPassiveExposure(o, q, "worked_example");
  close(o.nodes[q].p, prior + 0.10); assert.equal(o.nodes[q].S, 0);
  assert.equal(o.nodes[q].lastReviewTs, null); assert.equal(o.nodes[q].held, false);
  assert.equal(M.deriveViewState(o, "sas", q, g, 0).status, "unprobed");
  const ev = { id: "obs", courseId: "sas", nodeRef: q, at: DAY, outcome: "pass", confidence: 90, transferTier: 3 };
  M.applyEvidenceToOverlay(o, g, { ...ev, isOverride: true });
  M.applyEvidenceToOverlay(o, g, { ...ev, courseId: "mfc" });
  assert.equal(o.nodes[q].S, 0);
  M.applyEvidenceToOverlay(o, g, ev);
  assert.equal(o.nodes[q].S, M.fsrsInit(4).S);
  assert.equal(M.deriveViewState(o, "sas", q, g, DAY).status, "held");
  const restored = JSON.parse(JSON.stringify(o));
  M.applyEvidenceToOverlay(restored, g, ev, DAY * 2);
  assert.equal(JSON.stringify(restored), JSON.stringify(o));
  M.applyEvidenceToOverlay(o, g, { ...ev, id: "second", outcome: "fail", action: "dont_know" }, DAY * 2);
  assert.equal(M.deriveViewState(o, "sas", q, g, DAY * 2).status, "repair");
  assert.equal(M.computeBrierCalibration(o.records).N, 1);
  const snapshot = M.compileTelemetrySnapshot(o, g, { turn: Number.MAX_SAFE_INTEGER });
  assert.match(snapshot, /^\[STATE_SNAPSHOT turn=9007199254740991; supersedes all prior snapshots\] .*repair=1/);
  assert.doesNotMatch(snapshot, /[\r\n]/);
  assert.ok(snapshot.length <= 420 && Buffer.byteLength(snapshot) <= 120);
});

H.run();

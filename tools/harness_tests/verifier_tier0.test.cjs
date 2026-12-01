"use strict";
const vm = require("node:vm");
const { performance } = require("node:perf_hooks");
const { test, assert, loadModules, loadFiles, run } = require("./_load.cjs");
const courses = {};
const sandbox = vm.createContext({ window: {}, CourseHub: { data(id) { return courses[id] ||= {}; } } },
  { codeGeneration: { strings: false, wasm: false } });
sandbox.window = sandbox;
const V = loadModules(sandbox, ["verifier"]).verifier;
loadFiles(sandbox, ["courses/sas/graph.js"]);
const { graph } = courses.sas;
const mct = "sas:ch3:6d4f0197", completeness = "sas:ch1:2e272ef3", cauchy = "sas:ch3:a3de2e6e";
const approx = (a, b) => assert.ok(Math.abs(a - b) < 1e-10, `${a} differs from ${b}`);
function hits(check, ...ids) {
  assert.deepEqual([...check.matchedMalRules].sort(), ids.sort());
}
function abstained(check, status, tier) {
  assert.deepEqual(structuredClone(check), { status, tier, penalize: false, matchedMalRules: [] });
}

test("isolated ES2020 browser module loads once without DOM, network or string code generation", () => {
  assert.equal(typeof sandbox.fetch, "undefined");
  assert.equal(typeof sandbox.document, "undefined");
  assert.equal(loadModules(sandbox, ["verifier"]).verifier, V);
});
test("MFC parser precedence, implicit products, constants and all supported functions", () => {
  for (const [expression, expected] of [
    ["-2^2", -4], ["2^3^2", 512], ["2^-2", 0.25], ["(-2)^2", 4], ["+2x(x+1)(x-1)", 12],
    ["1e-2 + .4", 0.41], ["sin(pi/2)+cos(0)+tan(pi/4)", 3], ["ln(exp(3))+log(e)", 4],
    ["floor(sqrt(8))+ceil(abs(-1.1))", 4], ["8/2*3", 12]
  ]) approx(V.evaluateExpression(expression, { x: 2 }), expected);
  assert.equal(V.parseExpression("-2^2").arg.op, "^");
  for (const expr of ["", "1.2.3", "Math.PI", "1;throw 0", "constructor(1)", "__proto__", "x[0]", "1+", "(3", "sin 1", "1e999"]) {
    assert.throws(() => V.evaluateExpression(expr));
    assert.equal(V.checkNumericEquiv(expr, expr).ok, false, expr);
  }
});
test("MFC equivalence samples interior points, respects domain exclusions and finds removable holes", () => {
  const eq = V.checkNumericEquiv;
  assert.ok(eq("(x+1)(x-1)", "x^2-1").ok);
  assert.ok(eq("sin(x)^2+cos(x)^2", 1).ok);
  assert.ok(eq("0", "5e-8").ok);
  assert.equal(eq("0", "2e-7").ok, false);
  const sampleOptions = { domain: [0, 1], seed: 1123 };
  const mismatch = eq("x(x-1)", 0, sampleOptions);
  assert.equal(mismatch.ok, false);
  assert.ok(mismatch.point > 0 && mismatch.point < 1);
  assert.equal(eq("x(x-1)", 0, sampleOptions).point, mismatch.point);
  for (const [src, target, point] of [["(x^2-1)/(x-1)", "x+1", 1], ["(7x-3)/(7x-3)", 1, 3 / 7]]) {
    const check = eq(src, target);
    assert.equal(check.ok, false);
    hits(check, "M-MFC-CANCEL-DOM");
    approx(check.point, point);
    assert.ok(eq(src, target, { excludedPoints: [point] }).ok);
    assert.ok(eq(src, target, { domain: [2, 5] }).ok);
  }
  hits(eq("(x^2-9)/(x^2-9)", 1), "M-MFC-CANCEL-DOM");
  const restricted = eq("sqrt(x)^2", "x");
  assert.equal(restricted.ok, false); hits(restricted);
  assert.ok(eq("sqrt(x^2)", "x", { domain: [0, 3] }).ok);
  assert.equal(eq("sqrt(x^2)", "x").ok, false);
  assert.equal(eq("1/0", "sqrt(-1)").ok, false);
  assert.ok(eq("sqrt(x)", "sqrt(x)", { domain: [0, 1] }).ok);
});
test("SAS harmonic adjacent increments and separate parity samples for Cauchy–Hadamard", () => {
  const harmonic = V.inspectSequence("1/n", { partialSums: true, claim: "cauchy", n: 256 });
  hits(harmonic, "M-SAS-ADJ-CAUCHY");
  approx(harmonic.adjacentGap, 1 / 257);
  assert.ok(harmonic.tailGap >= 0.5);
  hits(V.inspectSequence("1/n", { claim: "cauchy" }));
  hits(V.inspectSequence("1/n", { partialSums: true }));
  const roots = V.inspectSequence(n => n % 2 ? 1 : 2 ** n, { rootGrowth: true, claim: "limit" });
  hits(roots, "M-SAS-LIMSUP-DROP");
  approx(roots.even, 2); approx(roots.odd, 1); approx(1 / roots.sampledLimsup, 0.5);
  hits(V.inspectSequence("1+1/n", { claim: "limit" }));
});
test("J1AC exact modular arithmetic, signed Bézout coefficients, primality and complex coordinates", () => {
  const large = 9007199254740993123456n;
  assert.equal(V.modPow(-large, 19, 997), ((-large) ** 19n % 997n + 997n) % 997n);
  assert.equal(V.modPow(20, 0, 1), 0n);
  for (const [a, b] of [[30n, -21n], [0n, -5n], [0n, 0n], [large, 6n]]) {
    const { gcd, x, y } = V.extGcd(a, b);
    assert.equal(a * x + b * y, gcd);
    assert.equal(gcd, V.gcd(a, b));
    assert.ok(gcd >= 0n);
  }
  assert.throws(() => V.modPow(1, -1, 7));
  assert.throws(() => V.gcd(Number.MAX_SAFE_INTEGER + 1, 6));
  for (const p of [2, 3, 97, "18446744073709551557"]) assert.equal(V.isPrime(p), true);
  for (const c of [-1, 0, 1, 4, 341, 3215031751]) assert.equal(V.isPrime(c), false);
  assert.equal(V.congruenceRootCount(6, 3, 9), 3n);
  assert.equal(V.congruenceRootCount(6, 4, 9), 0n);
  assert.equal(V.congruenceRootCount(0, 0, 11), 11n);
  assert.ok(V.checkComplexEquiv({ re: 0, im: -2 }, { r: 2, theta: 3 * Math.PI / 2 }).ok);
  assert.equal(V.checkComplexEquiv({ re: 1, im: 0 }, { r: 1, theta: Math.PI }).ok, false);
});
const squareClaim = "M-AC-COPRIME-DROP";
test("J1AC witnesses establish the premise and independently refute the conclusion", () => {
  for (const [rule, witness] of [
    ["M-AC-BEZOUT-CONV", { a: 3, b: -1, x: 2, y: 2, h: 4 }], [squareClaim, { a: 2, b: 8 }],
    ["M-AC-MOD-DIV", { c: 2, x: 4, y: 1, n: 6 }], ["M-AC-MOD-DIV", { a: 2, b: 2, n: 6 }],
    ["M-AC-INSUFF-FACTORS-3-4", { n: 12 }], [{ premise: w => w > 0, conclusion: w => w % 2 === 0 }, 3],
    [{ premise: { left: "a^2", op: ">", right: 0 }, conclusion: { left: "a", op: ">", right: 0 } }, { a: -3 }]
  ]) {
    const check = V.verifyCounterexample(rule, witness);
    assert.ok(check.ok); assert.equal(check.premiseHolds, true); assert.equal(check.conclusionHolds, false);
    hits(check);
  }
  for (const w of [{ a: 2, b: 3 }, { a: 4, b: 9 }, { a: -2, b: -8 }, { a: 2 }]) assert.equal(V.verifyCounterexample(squareClaim, w).ok, false);
  assert.equal(V.verifyCounterexample({ premise: () => true, conclusion: () => undefined }, 0).ok, false);
  assert.equal(V.verifyCounterexample("M-AC-MOD-DIV", { a: 2, b: 1, n: 6 }).ok, false);
});
test("MFC/SAS quantifier order and J1AC distinct binders", () => {
  for (const expr of [String.raw`\exists N \forall \varepsilon`, String.raw`\exists \delta>0,\forall \epsilon>0`, "∃δ ∀ε"]) hits(V.checkQuantifierOrder(expr), "M-MFC-QUANT-FLIP");
  const correct = V.checkQuantifierOrder("∀ε>0, ∃N ∀n≥N: P(n,ε)");
  hits(correct); assert.equal(correct.ast.length, 3); assert.equal(correct.body, "≥N: P(n,ε)");
  hits(V.checkQuantifierOrder("∀ distinct x,y,z: R(x,y,z)"), "M-AC-QUANT-DIST");
  hits(V.checkQuantifierOrder("∀x,y,z pairwise distinct: R(x,y,z)"), "M-AC-QUANT-DIST");
  hits(V.checkQuantifierOrder("∀x,y,z: R(x,y,z)"));
  hits(V.checkQuantifierOrder("∃δ: P(δ) ∧ (∀ε: Q(ε))"));
  assert.equal(V.checkQuantifierOrder("∀").ok, false);
});
test("SAS proof citations use real hyperedge directions and terminate even on cyclic input", () => {
  hits(V.checkProofCircularity(mct, [mct], graph), "M-SAS-CIRCULAR");
  hits(V.checkProofCircularity(mct, [cauchy], graph), "M-SAS-CIRCULAR");
  assert.ok(V.checkProofCircularity(mct, [completeness], graph).ok);
  assert.equal(V.checkProofCircularity(mct, ["missing"], graph).ok, false);
  const cycle = { nodes: ["A", "B", "C"].map(id => ({ id })), edges: [{ premises: ["B"], conclusion: "A" }, { premises: ["A"], conclusion: "B" }] };
  assert.ok(V.checkProofCircularity("C", ["B"], cycle).ok);
});
test("C linter detects all requested mal-rules in executable tokens", () => {
  for (const [code, id] of [
    ["double r = 5 / 9;", "M-C-INT-DIV"], ["float f; f = (5/9);", "M-C-INT-DIV"],
    ["double scale; int z = (5 / 9) * scale;", "M-C-INT-DIV"],
    ['int n; char c; scanf("%d", &n); scanf("%c", &c);', "M-C-SCANF-NL"],
    ['int x, y; scanf("%d %d", &x,y);', "M-C-SCANF-ADDR"],
    ["while ((x = next()) != 0) {}", "M-C-ASSIGN-COND"], ["if (x = 3) x++;", "M-C-ASSIGN-COND"],
    ["int a[3]; ++a;", "M-C-ARR-LVALUE"], ["int a[3]; a++;", "M-C-ARR-LVALUE"],
    ['char s[5] = "Hello";', "M-C-ARR-LVALUE"], ["i = i++;", "M-C-UB-MEMORY"],
    ["free(p); *p = 1;", "M-C-UB-MEMORY"], ["free(p); p->value;", "M-C-UB-MEMORY"],
    ["int *p = malloc(4); return *p;", "M-C-UB-MEMORY"], ["p = malloc(4); if (p) use(p); *p;", "M-C-UB-MEMORY"]
  ]) hits(V.lintCCode(code), id);
});
test("C linter respects lexical boundaries, scanf formats, pointer resets and guarded paths", () => {
  for (const code of [
    'printf("if (x = 2) { free(p); *p; }"); /* double x=5/9; */ // arr++',
    'int n; char c; scanf("%d",&n); scanf(" %c", &c);', 'int *p; scanf("%d",p);',
    'int n; char c; scanf("%d", &n); getchar(); scanf("%c", &c);',
    'char s[6]="Hello"; char t[2]="a\\0"; char q=\'"\';',
    'int i; i++; int arr[5]; ++arr[1];',
    'double a=5.0/9; double b=1.0 * 5 / 9; double c=(double)5/9; int n=5/9;',
    'if (x == 3 && y != 0) { x += 1; }', 'free(p); p=&other; *p=3;',
    'int x=5/9 + 2.0*3; double y=(1.0+2)*5/9;',
    'int *p=malloc(sizeof *p); if (!p) return; *p=0;', 'int *p=malloc(4); if (p != NULL) { *p=2; }',
    'void f(int x) { int *p=malloc(4); if (p == NULL) return; else *p=1; }'
  ]) assert.deepEqual([...V.lintCCode(code).matchedMalRules], [], code);
});
test("structured formats return synchronously and never access the formalizer", () => {
  let accesses = 0;
  for (const [type, answer, spec, status] of [
    ["mcq", 1, { correctIndex: 1 }, "CORRECT"], ["mcq", 0, { correctIndex: 1 }, "INCORRECT"],
    ["numeric", "2^3", { expected: 8 }, "CORRECT"], ["math_pad", "2x", { expected: "x+x" }, "CORRECT"],
    ["witness", { a: 2, b: 8 }, { claim: squareClaim }, "CORRECT"],
    ["code_fill", "x + 1", { expected: "x+1" }, "CORRECT"], ["code_fill", "x-1", { expected: "x+1" }, "INCORRECT"],
    ["code_write", "int sum(int a,int b){return a+b;}", {}, "CHECKS_PASSED"], ["code_write", "i=i++;", {}, "INCORRECT"]
  ]) {
    const check = V.verifySubmission({ type, answer }, { verifySpec: spec, hasCheapSlot: true, get formalizerFn() { accesses++; } });
    assert.equal(check.status, status); assert.equal(check.tier, "tier0"); assert.equal(check.penalize, status === "INCORRECT");
  }
  assert.equal(accesses, 0);
  hits(V.verifySubmission({ type: "math_pad", answer: "∃δ∀ε" }, { kind: "quantifiers" }), "M-MFC-QUANT-FLIP");
  hits(V.verifySubmission({ type: "math_pad", answer: "1/n" }, { kind: "sequence", partialSums: true, claim: "cauchy" }), "M-SAS-ADJ-CAUCHY");
});
test("free proofs require a cheap slot and independently matching source, proposed and round-trip ASTs", async () => {
  const answer = "∃N ∀ε>0: P(N,ε)", q = V.checkQuantifierOrder(answer);
  const ast = { kind: "quantifiers", blocks: q.ast, body: q.body };
  for (const type of ["proof", "free"]) {
    const submission = { type, answer };
    for (const flag of [false, undefined, 1]) abstained(V.verifySubmission(submission, { hasCheapSlot: flag,
      get formalizerFn() { assert.fail("unbudgeted call"); } }), "SOFT_RUBRIC", "rubric");
    const check = await V.verifySubmission(submission, { hasCheapSlot: true, formalizerFn: async () => ({ ast, roundTripText: String.raw`\exists N \forall \varepsilon>0: P(N,ε)` }) });
    hits(check, "M-MFC-QUANT-FLIP"); assert.equal(check.penalize, true);
    for (const proposal of [null, { ambiguous: true, ast, roundTripText: answer }, { ast },
      { ast, roundTripText: "∀ε ∃N>0: P(N,ε)" }, { ast, roundTripText: "∃N ∀ε>0: ¬P(N,ε)" },
      { ast: { ...ast, body: "unrelated claim" }, roundTripText: answer }]) {
      abstained(await V.verifySubmission(submission, { hasCheapSlot: true, formalizerFn: () => proposal }), "TRANSLATION_AMBIGUOUS", "tier0");
    }
    abstained(await V.verifySubmission(submission, { hasCheapSlot: true, formalizerFn: () => { throw Error("offline"); } }), "TRANSLATION_AMBIGUOUS", "tier0");
  }
  const plainText = { type: "proof", answer: "This theorem follows from completeness." };
  abstained(await V.verifySubmission(plainText, { hasCheapSlot: true, formalizerFn: () => ({ ast, roundTripText: plainText.answer }) }), "TRANSLATION_AMBIGUOUS", "tier0");
  const citation = `cite ${cauchy}`;
  hits(await V.verifySubmission({ type: "free", answer: citation }, { graph, targetNodeId: mct, hasCheapSlot: true,
    formalizerFn: () => ({ ast: { kind: "citations", citedNodeIds: [cauchy] }, roundTripText: citation }) }), "M-SAS-CIRCULAR");
});
test("pre-delivery gate opts in per call and checks the actual options, witness or C snippet", () => {
  const gate = V.preDeliveryCheck;
  assert.ok(gate({ get arguments() { assert.fail("unrequested verification"); } }).ok);
  const mcq = { type: "mcq", expected: 4 };
  assert.ok(gate({ verifySpec: mcq, options: ["2+2", "2+3"], correctIndex: 0 }).ok);
  for (const options of [[4, "2+2"], [3, 5], [4, "garbage"]]) assert.ok(gate({ verifySpec: mcq, options }).reasons.length);
  assert.equal(gate({ verifySpec: mcq, options: [3, 4], correctIndex: 0 }).ok, false);
  assert.ok(gate({ verifySpec: { type: "mcq", truthValues: [false, true] }, options: ["A", "B"], correctIndex: 1 }).ok);
  const spec = { type: "false_statement", claim: squareClaim, witness: { a: 2, b: 8 } };
  assert.ok(gate({ verifySpec: spec }).ok);
  for (const w of [{ a: 2, b: 3 }, { a: 4, b: 9 }]) assert.equal(gate({ verifySpec: spec, arguments: { witness: w } }).ok, false);
  const code = "double r=5/9; i=i++;";
  const bad = gate({ verifySpec: { type: "code", code: "int x;", intendedMalRules: ["M-C-INT-DIV"] }, arguments: { codeTemplate: code } });
  assert.deepEqual([...bad.reasons], ["M-C-UB-MEMORY"]);
  const serialized = gate({ verifySpec: { type: "code", code: "int x;" }, arguments: JSON.stringify({ codeTemplate: "i = i++;" }) });
  assert.deepEqual([...serialized.reasons], ["M-C-UB-MEMORY"]);
  assert.ok(gate({ verifySpec: { type: "code", code: "double r=5.0/9;" } }).ok);
  assert.equal(gate({ verifySpec: { type: "unknown" } }).ok, false);
});
test("representative synchronous Tier 0 calls and each opt-in delivery path finish under 15 ms", () => {
  const checks = [() => V.verifySubmission({ type: "numeric", answer: "(x+1)(x-1)" }, { expected: "x^2-1" }),
    () => V.checkProofCircularity(mct, [cauchy], graph), () => V.inspectSequence("1/n", { partialSums: true }),
    () => V.preDeliveryCheck({ verifySpec: { type: "mcq", expected: 3 }, options: ["sqrt(9)", 1, 4, 5] }),
    () => V.preDeliveryCheck({ verifySpec: { type: "code", code: "int *p=malloc(4); if (!p) return; *p=2;" } }),
    () => V.preDeliveryCheck({ verifySpec: { type: "witness", claim: squareClaim, witness: { a: 2, b: 8 } } })];
  let max = 0;
  for (const check of checks) {
    const start = performance.now(); check(); max = Math.max(max, performance.now() - start);
  }
  console.log(`  Slowest measured call ${max.toFixed(3)} ms`);
  assert.ok(max < 15, `Tier 0 took ${max.toFixed(3)} ms`);
});
test("Tier 1 authenticates the opt-in POST and falls back for disabled, offline and unavailable toolchains", async () => {
  const fallback = { ok: false, fallbackTier0: true }, payload = { courseId: "sas" };
  const fetchFn = async (url, init) => {
    assert.equal(url, "/api/verify/tier1"); assert.equal(init.method, "POST");
    assert.equal(init.headers["X-LH-Token"], "test-token"); assert.deepEqual(JSON.parse(init.body), payload);
    return { ok: true, json: async () => ({ ok: true, verified: false }) };
  };
  const opts = { enabled: true, token: "test-token", fetchFn };
  assert.deepEqual(structuredClone(await V.escalateTier1(payload, opts)), { ok: true, verified: false });
  for (const options of [undefined, { enabled: false, get fetchFn() { assert.fail(); } },
    { ...opts, fetchFn: () => Promise.reject(Error("offline")) }, { ...opts, fetchFn: () => ({ ok: false, status: 503 }) },
    { ...opts, fetchFn: () => ({ ok: true, json: () => ({ ok: true, toolchainAvailable: false }) }) }]) {
    assert.deepEqual(structuredClone(await V.escalateTier1(payload, options)), fallback);
  }
});
run();

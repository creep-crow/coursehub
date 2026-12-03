"use strict";
const H = require("./_load.cjs");
const assert = H.assert;
const plain = (v) => JSON.parse(JSON.stringify(v));

function makePrompts() {
  const ctx = H.createContext();
  const lh = H.loadModules(ctx, ["prompts"]);
  return { ctx, P: lh.prompts };
}

H.test("exports ROLES, QUESTION_TOOLS, DEFAULTS, GUARDRAIL and is idempotent", () => {
  const { ctx, P } = makePrompts();
  assert.deepEqual(plain(P.ROLES), ["prober", "teacher", "practitioner", "side", "extractor"]);
  assert.deepEqual(plain(P.QUESTION_TOOLS), ["lh_pose_probe", "lh_pose_check", "lh_pose_problem"]);
  for (const role of P.ROLES) {
    assert.ok(P.DEFAULTS[role], `missing DEFAULTS.${role}`);
    assert.ok(typeof P.DEFAULTS[role].titleZh === "string" && P.DEFAULTS[role].titleZh.length > 0);
    assert.ok(typeof P.DEFAULTS[role].titleEn === "string" && P.DEFAULTS[role].titleEn.length > 0);
    assert.ok(typeof P.DEFAULTS[role].descZh === "string" && P.DEFAULTS[role].descZh.length > 0);
    assert.ok(typeof P.DEFAULTS[role].system === "string" && P.DEFAULTS[role].system.length > 50);
  }
  assert.ok(typeof P.GUARDRAIL === "string" && P.GUARDRAIL.length > 50);
  // Idempotent reload
  const before = P;
  H.loadModules(ctx, ["prompts"]);
  assert.equal(ctx.LearnHarness.prompts, before);
});

H.test("GUARDRAIL forbids fabricating years, question numbers, and marks", () => {
  const { P } = makePrompts();
  const g = P.GUARDRAIL.toLowerCase();
  assert.ok(g.includes("year"), "GUARDRAIL must mention years");
  assert.ok(g.includes("question number"), "GUARDRAIL must mention question numbers");
  assert.ok(g.includes("mark"), "GUARDRAIL must mention marks");
  assert.ok(g.includes("uncertain"), "GUARDRAIL must mention uncertainty");
  assert.ok(P.GUARDRAIL.includes("$...$") && P.GUARDRAIL.includes("$$...$$"), "GUARDRAIL must specify LaTeX delimiters");
});

H.test("toolsFor returns expected tool sets per role and [] for side/extractor", () => {
  const { P } = makePrompts();
  const names = (role) => P.toolsFor(role).map((t) => t.function.name);
  assert.deepEqual(plain(names("prober")), ["lh_pose_probe", "lh_probe_done"]);
  assert.deepEqual(plain(names("teacher")), ["lh_plan_init", "lh_pose_check", "lh_goal_reached"]);
  assert.deepEqual(plain(names("practitioner")), ["lh_pose_problem", "lh_conclude_problem"]);
  assert.deepEqual(plain(P.toolsFor("side")), []);
  assert.deepEqual(plain(P.toolsFor("extractor")), []);
  assert.deepEqual(plain(P.toolsFor("nonexistent")), []);
});

H.test("every schema in TOOLS is valid JSON-schema-ish (type object, required subset of properties)", () => {
  const { P } = makePrompts();
  const toolNames = Object.keys(P.TOOLS);
  assert.equal(toolNames.length, 7);

  function checkObjectSchema(schema, label) {
    assert.equal(schema.type, "object", `${label} must have type: 'object'`);
    assert.ok(schema.properties && typeof schema.properties === "object", `${label} must have properties`);
    if (schema.required !== undefined) {
      assert.ok(Array.isArray(schema.required), `${label}.required must be an array`);
      for (const req of schema.required) {
        assert.ok(Object.prototype.hasOwnProperty.call(schema.properties, req), `${label}.required '${req}' missing from properties`);
      }
    }
  }

  for (const name of toolNames) {
    const t = P.TOOLS[name];
    assert.equal(t.type, "function");
    assert.equal(t.function.name, name);
    assert.ok(typeof t.function.description === "string" && t.function.description.length > 0);
    checkObjectSchema(t.function.parameters, name);
  }

  checkObjectSchema(P.TOOLS.lh_plan_init.function.parameters.properties.nodes.items, "lh_plan_init.nodes.items");
  checkObjectSchema(P.TOOLS.lh_pose_check.function.parameters.properties.knowledgePoints.items, "lh_pose_check.knowledgePoints.items");
  checkObjectSchema(P.TOOLS.lh_pose_problem.function.parameters.properties.knowledgePoints.items, "lh_pose_problem.knowledgePoints.items");
});

H.test("languageInstruction and composeSystem include GUARDRAIL, language, and handle overrides", () => {
  const { P } = makePrompts();
  const zh = P.languageInstruction("zh");
  const en = P.languageInstruction("en");
  const bi = P.languageInstruction("bilingual");
  assert.ok(zh.includes("Chinese") && zh.includes("English"));
  assert.ok(en.includes("English only"));
  assert.ok(bi.includes("Chinese") && bi.includes("English"));

  const sysDefault = P.composeSystem("teacher", { lang: "zh" });
  assert.ok(sysDefault.includes(P.DEFAULTS.teacher.system));
  assert.ok(sysDefault.includes(P.GUARDRAIL));
  assert.ok(sysDefault.includes(zh));

  const sysOverride = P.composeSystem("teacher", { override: "Custom teacher prompt", lang: "en" });
  assert.ok(sysOverride.startsWith("Custom teacher prompt"));
  assert.ok(!sysOverride.includes(P.DEFAULTS.teacher.system));
  assert.ok(sysOverride.includes(P.GUARDRAIL));
  assert.ok(sysOverride.includes(en));

  const sysEmptyOverride = P.composeSystem("prober", { override: "   ", lang: "bilingual" });
  assert.ok(sysEmptyOverride.includes(P.DEFAULTS.prober.system));
});

H.test("validateToolCall rejects unknown tools and non-object args", () => {
  const { P } = makePrompts();
  const r1 = P.validateToolCall("lh_does_not_exist", {});
  assert.equal(r1.ok, false);
  assert.ok(r1.error.includes("Unknown tool"));

  assert.equal(P.validateToolCall("lh_pose_probe", null).ok, false);
  assert.equal(P.validateToolCall("lh_pose_probe", []).ok, false);
  assert.equal(P.validateToolCall("lh_pose_probe", "str").ok, false);
});

H.test("validateToolCall checks required fields and enums across tools", () => {
  const { P } = makePrompts();

  // lh_pose_probe
  let r = P.validateToolCall("lh_pose_probe", { format: "free", prompt: "hi" });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("concept"));

  r = P.validateToolCall("lh_pose_probe", { concept: "div", format: "invalid", prompt: "hi" });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("format"));

  // lh_probe_done
  r = P.validateToolCall("lh_probe_done", { concreteGoal: "  Goal  ", held: [" a "], edge: [] });
  assert.equal(r.ok, true);
  assert.equal(r.value.concreteGoal, "Goal");
  assert.deepEqual(plain(r.value.held), ["a"]);

  r = P.validateToolCall("lh_probe_done", { concreteGoal: "Goal", held: "not-array", edge: [] });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("held"));

  // lh_goal_reached
  r = P.validateToolCall("lh_goal_reached", { synthesis: "   " });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("synthesis"));

  // lh_conclude_problem
  r = P.validateToolCall("lh_conclude_problem", { outcome: "bad", feedback: "ok", recallCue: "cue" });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("outcome"));

  r = P.validateToolCall("lh_conclude_problem", { outcome: "solved", feedback: " good ", recallCue: " cue " });
  assert.equal(r.ok, true);
  assert.equal(r.value.feedback, "good");
});

H.test("validateToolCall handles mcq options bounds, correctIndex string coercion, and non-mcq stripping", () => {
  const { P } = makePrompts();

  // Too few options
  let r = P.validateToolCall("lh_pose_probe", {
    concept: "c", format: "mcq", prompt: "p", options: ["only1"], correctIndex: 0
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("options"));

  // Too many options (7)
  r = P.validateToolCall("lh_pose_probe", {
    concept: "c", format: "mcq", prompt: "p", options: ["1", "2", "3", "4", "5", "6", "7"], correctIndex: 0
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("options"));

  // Out of range correctIndex
  r = P.validateToolCall("lh_pose_probe", {
    concept: "c", format: "mcq", prompt: "p", options: ["a", "b"], correctIndex: 2
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("correctIndex"));

  r = P.validateToolCall("lh_pose_probe", {
    concept: "c", format: "mcq", prompt: "p", options: ["a", "b"], correctIndex: -1
  });
  assert.equal(r.ok, false);

  // String "2" -> number 2
  r = P.validateToolCall("lh_pose_probe", {
    concept: "c", format: "mcq", prompt: "p", options: [" a ", " b ", " c "], correctIndex: "2"
  });
  assert.equal(r.ok, true);
  assert.equal(r.value.correctIndex, 2);
  assert.deepEqual(plain(r.value.options), ["a", "b", "c"]);

  // Non-mcq strips options and correctIndex
  r = P.validateToolCall("lh_pose_probe", {
    concept: "c", format: "free", prompt: "p", options: ["a", "b"], correctIndex: 0
  });
  assert.equal(r.ok, true);
  assert.equal("options" in r.value, false);
  assert.equal("correctIndex" in r.value, false);
});

H.test("validateToolCall enforces code_fill codeTemplate and knowledgePoints", () => {
  const { P } = makePrompts();

  // Missing codeTemplate
  let r = P.validateToolCall("lh_pose_check", {
    nodeId: "n1", stepClaim: "s", format: "code_fill", prompt: "fill",
    knowledgePoints: [{ title: "t", detail: "d" }]
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("codeTemplate"));

  // Missing knowledgePoints
  r = P.validateToolCall("lh_pose_check", {
    nodeId: "n1", stepClaim: "s", format: "code_fill", prompt: "fill",
    codeTemplate: "int x = /* TODO */;"
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("knowledgePoints"));

  // KnowledgePoint missing detail
  r = P.validateToolCall("lh_pose_check", {
    nodeId: "n1", stepClaim: "s", format: "code_fill", prompt: "fill",
    codeTemplate: "int x = /* TODO */;",
    knowledgePoints: [{ title: "t", detail: "   " }]
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("knowledgePoints"));

  // Same hard requirement for lh_pose_problem
  r = P.validateToolCall("lh_pose_problem", {
    title: "P1", type: "code_fill", statement: "Fill", solution: "ans",
    codeTemplate: "int a;", knowledgePoints: []
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("knowledgePoints"));

  // Valid code_fill
  r = P.validateToolCall("lh_pose_problem", {
    title: " P1 ", type: "code_fill", statement: " Fill ", solution: " ans ",
    codeTemplate: " int a = /* TODO */; ",
    knowledgePoints: [{ title: " Types ", detail: " int is 32-bit " }]
  });
  assert.equal(r.ok, true);
  assert.deepEqual(plain(r.value.knowledgePoints), [{ title: "Types", detail: "int is 32-bit" }]);
});

H.test("validateToolCall validates lh_plan_init DAG constraints", () => {
  const { P } = makePrompts();

  // < 2 nodes
  let r = P.validateToolCall("lh_plan_init", {
    goalTitle: "G",
    nodes: [{ id: "n1", title: "N1", deps: [] }]
  });
  assert.equal(r.ok, false);

  // > 10 nodes
  const eleven = Array.from({ length: 11 }, (_, i) => ({ id: "n" + i, title: "N" + i, deps: [] }));
  r = P.validateToolCall("lh_plan_init", { goalTitle: "G", nodes: eleven });
  assert.equal(r.ok, false);

  // Duplicate id
  r = P.validateToolCall("lh_plan_init", {
    goalTitle: "G",
    nodes: [
      { id: "n1", title: "A", deps: [] },
      { id: "n1", title: "B", deps: [] }
    ]
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("Duplicate"));

  // Dangling dep
  r = P.validateToolCall("lh_plan_init", {
    goalTitle: "G",
    nodes: [
      { id: "n1", title: "A", deps: [] },
      { id: "n2", title: "B", deps: ["missing"] }
    ]
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("dangling"));

  // Self-dep
  r = P.validateToolCall("lh_plan_init", {
    goalTitle: "G",
    nodes: [
      { id: "n1", title: "A", deps: ["n1"] },
      { id: "n2", title: "B", deps: [] }
    ]
  });
  assert.equal(r.ok, false);

  // 3-cycle
  r = P.validateToolCall("lh_plan_init", {
    goalTitle: "G",
    nodes: [
      { id: "a", title: "A", deps: ["c"] },
      { id: "b", title: "B", deps: ["a"] },
      { id: "c", title: "C", deps: ["b"] }
    ]
  });
  assert.equal(r.ok, false);
  assert.ok(r.error.toLowerCase().includes("cycle"));

  // Valid DAG
  r = P.validateToolCall("lh_plan_init", {
    goalTitle: " Bezout ",
    nodes: [
      { id: " n1 ", title: " Div ", deps: [] },
      { id: " n2 ", title: " Mod ", deps: [" n1 "] },
      { id: " goal ", title: " Bezout ", deps: [" n1 ", " n2 "] }
    ]
  });
  assert.equal(r.ok, true);
  assert.equal(r.value.goalTitle, "Bezout");
  assert.deepEqual(plain(r.value.nodes[2].deps), ["n1", "n2"]);
});

H.test("validateToolCall checks ctx.planNodeIds and silently drops invalid previousOutcome", () => {
  const { P } = makePrompts();

  let r = P.validateToolCall("lh_pose_check", {
    nodeId: "n99", stepClaim: "s", format: "free", prompt: "q", previousOutcome: "bogus"
  }, { planNodeIds: ["n1", "n2"] });
  assert.equal(r.ok, false);
  assert.ok(r.error.includes("nodeId"));

  r = P.validateToolCall("lh_pose_check", {
    nodeId: " n1 ", stepClaim: " s ", format: "free", prompt: " q ", previousOutcome: "bogus"
  }, { planNodeIds: ["n1", "n2"] });
  assert.equal(r.ok, true);
  assert.equal("previousOutcome" in r.value, false);
  assert.equal(r.value.nodeId, "n1");

  r = P.validateToolCall("lh_pose_check", {
    nodeId: "n1", stepClaim: "s", format: "free", prompt: "q", previousOutcome: "pass"
  }, { planNodeIds: ["n1", "n2"] });
  assert.equal(r.ok, true);
  assert.equal(r.value.previousOutcome, "pass");
});

H.test("roleOf maps tool names to roles and returns null for unknown", () => {
  const { P } = makePrompts();
  assert.equal(P.roleOf("lh_pose_probe"), "prober");
  assert.equal(P.roleOf("lh_probe_done"), "prober");
  assert.equal(P.roleOf("lh_plan_init"), "teacher");
  assert.equal(P.roleOf("lh_pose_check"), "teacher");
  assert.equal(P.roleOf("lh_goal_reached"), "teacher");
  assert.equal(P.roleOf("lh_pose_problem"), "practitioner");
  assert.equal(P.roleOf("lh_conclude_problem"), "practitioner");
  assert.equal(P.roleOf("lh_unknown"), null);
  assert.equal(P.roleOf(""), null);
  assert.equal(P.roleOf(null), null);
});

H.test("validateToolCall enforces ctx.role when provided and stays backward compatible when omitted", () => {
  const { P } = makePrompts();
  const validCheck = { nodeId: "n1", stepClaim: "s", format: "free", prompt: "q" };
  const validProblem = { title: "T", type: "calc", statement: "S", solution: "Sol" };

  // Backward compatible when ctx or ctx.role is absent
  assert.equal(P.validateToolCall("lh_pose_check", validCheck).ok, true);
  assert.equal(P.validateToolCall("lh_pose_check", validCheck, {}).ok, true);

  // Matching role succeeds
  assert.equal(P.validateToolCall("lh_pose_check", validCheck, { role: "teacher" }).ok, true);
  assert.equal(P.validateToolCall("lh_pose_problem", validProblem, { role: "practitioner" }).ok, true);

  // Cross-role calls fail with exact error format
  const r1 = P.validateToolCall("lh_pose_problem", validProblem, { role: "teacher" });
  assert.equal(r1.ok, false);
  assert.equal(r1.error, "tool lh_pose_problem is not available in the teacher phase");

  const r2 = P.validateToolCall("lh_goal_reached", { synthesis: "done" }, { role: "prober" });
  assert.equal(r2.ok, false);
  assert.equal(r2.error, "tool lh_goal_reached is not available in the prober phase");

  const r3 = P.validateToolCall("lh_pose_probe", { concept: "c", format: "free", prompt: "p" }, { role: "side" });
  assert.equal(r3.ok, false);
  assert.equal(r3.error, "tool lh_pose_probe is not available in the side phase");
});

H.test("extractor composeSystem omits languageInstruction and code-fence guidance and uses JSON-only guardrail", () => {
  const { P } = makePrompts();
  for (const lang of ["zh", "en", "bilingual"]) {
    const sys = P.composeSystem("extractor", { lang });
    assert.ok(sys.includes(P.DEFAULTS.extractor.system));
    assert.ok(!sys.includes("LANGUAGE MODE"), `extractor should not include languageInstruction (${lang})`);
    assert.ok(!sys.includes("fenced code blocks"), "extractor should not include code-fence guidance");
    assert.ok(!sys.includes("```lang"), "extractor should not include markdown code fence example");
    assert.ok(/json only/i.test(sys), "extractor guardrail must enforce JSON only");
    assert.ok(/never fabricate/i.test(sys), "extractor guardrail must forbid fabrication");
  }
});

H.test("pedagogical prompt rules: previousOutcome rubric, teacher landmarks/hints, conceptRef, and GUARDRAIL", () => {
  const { P } = makePrompts();

  // previousOutcome rubric in prober & teacher
  for (const role of ["prober", "teacher"]) {
    const sys = P.DEFAULTS[role].system;
    assert.ok(sys.includes("previousOutcome"), `${role} must mention previousOutcome`);
    assert.ok(sys.includes("70%"), `${role} rubric must specify 70% confidence threshold`);
    assert.ok(sys.includes("partial") && sys.includes("fail") && sys.includes("pass"), `${role} rubric must cover pass/partial/fail`);
  }

  // teacher specifics
  const t = P.DEFAULTS.teacher.system;
  assert.ok(!t.includes("at most one question tool"), "teacher must not permit zero tools on normal turns");
  assert.ok(t.includes("Action: hint"), "teacher must match agent.js hint marker");
  assert.ok(/without any tool call/i.test(t), "teacher hint exception must reply without tool call");
  assert.ok(/coarse/i.test(t) && /finer single/i.test(t), "teacher must distinguish coarse landmarks vs finer steps");
  assert.ok(t.includes("Node 2"), "teacher must forbid labeling by node");
  assert.ok(/unconditionally true/i.test(t), "teacher must state starting foundation when bare");
  assert.ok(/never advance past.*partial.*fail.*without repairing/i.test(t), "teacher must repair before advancing");

  // practitioner hint rule
  const pr = P.DEFAULTS.practitioner.system;
  assert.ok(pr.includes("Action: hint"), "practitioner must match agent.js hint marker");
  assert.ok(/without any tool call/i.test(pr), "practitioner hint exception must reply without tool call");
  assert.ok(pr.includes("isolated: true"), "practitioner must describe prerequisite isolation");

  // conceptRef ID guardrail
  const cRefDesc = P.TOOLS.lh_plan_init.function.parameters.properties.nodes.items.properties.conceptRef.description;
  assert.equal(cRefDesc, "Only set if an exact ID appears in the course context; otherwise omit.");

  // GUARDRAIL reasoning & no-reveal checks
  const g = P.GUARDRAIL.toLowerCase();
  assert.ok(g.includes("reasoning") && g.includes("ask"), "GUARDRAIL must require asking for missing reasoning");
  assert.ok(g.includes("never reveal") && g.includes("conclude"), "GUARDRAIL must forbid revealing answers except via conclude path");
});

H.test("all role prompts remain compact (<= 900 rough tokens chars/4 per role)", () => {
  const { P } = makePrompts();
  for (const role of P.ROLES) {
    const rawTokens = Math.ceil(P.DEFAULTS[role].system.length / 4);
    const composedTokens = Math.ceil(P.composeSystem(role, { lang: "zh" }).length / 4);
    assert.ok(rawTokens <= 900, `${role} raw prompt too large: ${rawTokens} tokens`);
    assert.ok(composedTokens <= 900, `${role} composed prompt too large: ${composedTokens} tokens`);
  }
});

H.test("prober and teacher default to mcq over short-answer formats while keeping all formats valid", () => {
  const { P } = makePrompts();

  const probeFmt = P.TOOLS.lh_pose_probe.function.parameters.properties.format;
  const checkFmt = P.TOOLS.lh_pose_check.function.parameters.properties.format;
  assert.equal(probeFmt.enum[0], "mcq");
  assert.equal(checkFmt.enum[0], "mcq");
  assert.ok(/mcq/i.test(probeFmt.description) && /short-answer|text box/i.test(probeFmt.description));
  assert.ok(/mcq/i.test(checkFmt.description) && /short-answer|text box/i.test(checkFmt.description));

  assert.ok(/default to `format:\s*"mcq"`/i.test(P.GUARDRAIL));
  assert.ok(/format:\s*"mcq"`/i.test(P.DEFAULTS.prober.system));
  assert.ok(/format:\s*"mcq"`/i.test(P.DEFAULTS.teacher.system));

  // Backward compatibility: free, predict, mcq, and code_fill all remain valid
  assert.equal(P.validateToolCall("lh_pose_probe", { concept: "c", format: "free", prompt: "p" }).ok, true);
  assert.equal(P.validateToolCall("lh_pose_probe", { concept: "c", format: "predict", prompt: "p" }).ok, true);
  assert.equal(P.validateToolCall("lh_pose_probe", { concept: "c", format: "mcq", prompt: "p", options: ["a", "b"], correctIndex: 0 }).ok, true);
  assert.equal(P.validateToolCall("lh_pose_check", { nodeId: "n1", stepClaim: "s", format: "free", prompt: "p" }).ok, true);
  assert.equal(P.validateToolCall("lh_pose_check", { nodeId: "n1", stepClaim: "s", format: "predict", prompt: "p" }).ok, true);
  assert.equal(P.validateToolCall("lh_pose_check", { nodeId: "n1", stepClaim: "s", format: "mcq", prompt: "p", options: ["a", "b"], correctIndex: 1 }).ok, true);
  assert.equal(P.validateToolCall("lh_pose_check", { nodeId: "n1", stepClaim: "s", format: "code_fill", prompt: "p", codeTemplate: "int x;", knowledgePoints: [{ title: "t", detail: "d" }] }).ok, true);
});

H.test("validateToolCall backfills lh_pose_problem solution from modelSolution or explanation", () => {
  const { P } = makePrompts();
  const base = { title: "Sum", type: "calc", statement: "Compute 1 + 1." };

  const fromModel = P.validateToolCall("lh_pose_problem", { ...base, modelSolution: "  1 + 1 = 2  " });
  assert.equal(fromModel.ok, true);
  assert.equal(fromModel.value.solution, "1 + 1 = 2");

  const fromExpl = P.validateToolCall("lh_pose_problem", { ...base, explanation: "  Two units.  " });
  assert.equal(fromExpl.ok, true);
  assert.equal(fromExpl.value.solution, "Two units.");

  const preferNonEmpty = P.validateToolCall("lh_pose_problem", { ...base, modelSolution: "   ", explanation: "Fallback steps." });
  assert.equal(preferNonEmpty.ok, true);
  assert.equal(preferNonEmpty.value.solution, "Fallback steps.");
});

H.test("validateToolCall strips null/empty optional fields, normalizes rung/transferTier/malRuleIds, defaults root deps, and lists planNodeIds", () => {
  const { P } = makePrompts();

  // Null / empty optional fields on question tools are stripped instead of rejected
  const probe = P.validateToolCall("lh_pose_probe", {
    concept: "Continuity",
    format: "free",
    prompt: "State Def 3.17.",
    questionPhase: null,
    rung: "",
    missClass: null,
    transferTier: null,
    verifySpec: null,
    malRuleIds: null,
    targetConceptId: "   ",
    nodeId: ""
  });
  assert.equal(probe.ok, true);
  for (const key of ["questionPhase", "rung", "missClass", "transferTier", "verifySpec", "malRuleIds", "targetConceptId", "nodeId"]) {
    assert.equal(key in probe.value, false, `${key} should be stripped when null/empty`);
  }

  // Lowercase rung + string transferTier + malRuleIds trimming + non-null verifySpec object preserved
  const coerced = P.validateToolCall("lh_pose_probe", {
    concept: "Continuity",
    format: "predict",
    prompt: "Predict limit.",
    rung: "r0",
    questionPhase: "PREDICT",
    transferTier: "2",
    malRuleIds: [" M-MFC-1 ", ""],
    verifySpec: { kind: "integer" }
  });
  assert.equal(coerced.ok, true);
  assert.equal(coerced.value.rung, "R0");
  assert.equal(coerced.value.questionPhase, "predict");
  assert.equal(coerced.value.transferTier, 2);
  assert.deepEqual(plain(coerced.value.malRuleIds), ["M-MFC-1"]);
  assert.deepEqual(plain(coerced.value.verifySpec), { kind: "integer" });

  // Genuine invalid values still fail with actionable hints
  const badRung = P.validateToolCall("lh_pose_probe", { concept: "c", format: "free", prompt: "p", rung: "R9" });
  assert.equal(badRung.ok, false);
  assert.match(badRung.error, /Invalid rung.*R0/);

  const badTier = P.validateToolCall("lh_pose_probe", { concept: "c", format: "free", prompt: "p", transferTier: 9 });
  assert.equal(badTier.ok, false);
  assert.match(badTier.error, /Invalid transferTier.*1 to 4/);

  // Null isolated stripped on lh_pose_problem
  const prob = P.validateToolCall("lh_pose_problem", {
    title: "T",
    type: "calc",
    statement: "S",
    solution: "Sol",
    isolated: null
  });
  assert.equal(prob.ok, true);
  assert.equal("isolated" in prob.value, false);

  // Root node omitting deps defaults to [] in lh_plan_init
  const planRes = P.validateToolCall("lh_plan_init", {
    goalTitle: "Continuity",
    nodes: [
      { id: "n1", title: "Accumulation point" },
      { id: "n2", title: "Epsilon-delta continuity", deps: ["n1"] }
    ]
  });
  assert.equal(planRes.ok, true);
  assert.deepEqual(plain(planRes.value.nodes[0].deps), []);

  // Invalid nodeId on lh_pose_check lists valid ctx.planNodeIds
  const badNode = P.validateToolCall("lh_pose_check", {
    nodeId: "mfc:ch3:c34ffb54",
    stepClaim: "s",
    format: "free",
    prompt: "q"
  }, { planNodeIds: ["n1", "n2"] });
  assert.equal(badNode.ok, false);
  assert.match(badNode.error, /n1, n2/);

  // Shared schema descriptions document rung, questionPhase, transferTier, previousOutcome, and verifySpec
  for (const name of P.QUESTION_TOOLS) {
    const props = P.TOOLS[name].function.parameters.properties;
    assert.match(props.rung.description, /R0.*unaided/i);
    assert.match(props.questionPhase.description, /PF_CONSOLIDATE/);
    assert.match(props.transferTier.description, /mcq/i);
    assert.match(props.verifySpec.description, /omit/i);
  }
  assert.match(P.TOOLS.lh_pose_probe.function.parameters.properties.previousOutcome.description, /validation error/i);
});

H.run();

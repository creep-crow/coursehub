/* Phase 3 v2 Workbench Modularity, UX Wiring, Offline KaTeX & DESIGN.md Hygiene Gate */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const H = require("./_load.cjs");
const { assert } = H;

function readRel(rel) {
  return fs.readFileSync(path.join(H.ROOT, rel), "utf8");
}

function makeDocStub() {
  const mkEl = (tag) => ({
    tagName: String(tag || "DIV").toUpperCase(),
    style: { setProperty() {}, removeProperty() {} },
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    attributes: {},
    children: [],
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    hasAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attributes, k); },
    removeAttribute(k) { delete this.attributes[k]; },
    appendChild(c) { this.children.push(c); return c; },
    removeChild() {},
    addEventListener() {},
    removeEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    closest() { return null; },
    focus() {},
    contains() { return false; },
    innerHTML: "",
    textContent: ""
  });
  return {
    readyState: "complete",
    documentElement: mkEl("html"),
    head: mkEl("head"),
    body: mkEl("body"),
    createElement: mkEl,
    createTextNode(t) { return { textContent: String(t || "") }; },
    getElementById() { return null; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener() {},
    removeEventListener() {}
  };
}

H.test("Modular UI split meets line budgets and loads full Phase 0-3 stack cleanly", () => {
  const uiFiles = [
    ["assets/harness/ui.js", 2000],
    ["assets/harness/ui_shell.js", 2500],
    ["assets/harness/ui_workbench.js", 2500],
    ["assets/harness/ui_dock.js", 2500],
    ["assets/harness/ui_mathpad.js", 2500],
    ["assets/harness/ui_modals.js", 2500]
  ];
  for (const [rel, cap] of uiFiles) {
    const full = path.join(H.ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing modular UI file: ${rel}`);
    const lines = fs.readFileSync(full, "utf8").split(/\r?\n/).length;
    assert.ok(lines < cap, `${rel} has ${lines} lines (expected < ${cap})`);
  }
  for (const extra of [
    "assets/harness/learner_model.js",
    "assets/harness/policy.js",
    "assets/harness/verifier.js",
    "assets/harness/exam_planner.js",
    "assets/harness/exam_planner_ui.js",
    "assets/harness/sketchpad.js",
    "assets/harness/course_bridge.js"
  ]) {
    assert.ok(fs.existsSync(path.join(H.ROOT, extra)), `Missing v2 module: ${extra}`);
  }

  const doc = makeDocStub();
  const ctx = H.createContext({
    document: doc,
    window: undefined,
    addEventListener() {},
    removeEventListener() {},
    matchMedia() { return { matches: false, addEventListener() {}, removeEventListener() {} }; },
    requestAnimationFrame(fn) { return setTimeout(fn, 0); },
    cancelAnimationFrame(id) { clearTimeout(id); }
  });
  ctx.document = doc;
  H.loadFiles(ctx, ["assets/core/hub.js"]);
  const LH = H.loadModules(ctx, [
    "themes", "prompts", "sanitize", "citations",
    "learner_model", "policy", "verifier",
    "store", "llm", "view", "agent", "knowledge",
    "exam_planner", "graph_ui", "sketchpad",
    "ui", "exam_planner_ui", "course_bridge"
  ]);
  assert.ok(LH && LH.ui && LH.learnerModel && LH.policy && LH.verifier && LH.examPlanner && LH.examPlannerUI && LH.sketchpad && LH.courseBridge);
});

H.test("Phase 2-3 v2 Workbench UX controls are wired across modular UI files", () => {
  const wb = readRel("assets/harness/ui_workbench.js");
  const dock = readRel("assets/harness/ui_dock.js");
  const modals = readRel("assets/harness/ui_modals.js");
  const shell = readRel("assets/harness/ui_shell.js");
  const ui = readRel("assets/harness/ui.js");

  // Dual pacing mode (Deep Mastery / Exam Sprint)
  assert.ok(wb.includes("Exam Sprint") && wb.includes("setPacingMode"), "Missing Deep Mastery / Exam Sprint toggle");
  // Predict open vs Check collapsed + reading thinking notes
  assert.ok(dock.includes("isReadingCheck") && dock.includes("data-lh-check-reveal"), "Missing check-collapse & reveal button");
  assert.ok(wb.includes("isReadingCheck") || wb.includes("isDockCollapsed"), "Workbench must share check-collapse concealment");
  // Pollution-free Skip / Reveal escape hatches
  assert.ok(dock.includes("skipStep") && dock.includes("revealSolution"), "Missing Skip / Reveal escape hatches");
  // 6-stop confidence rail with untouched tracking
  assert.ok(dock.includes("confidenceTouched") || ui.includes("confidenceTouched"), "Missing confidence untouched tracking");
  // Right rail Calibration & Fringe accordion
  assert.ok(wb.includes("Calibration") && shell.includes("Calibration"), "Missing Calibration & Fringe accordion");
  // Sketchpad Ctrl+Shift+D mount
  assert.ok(dock.includes("sketchpad") && (dock.includes("shiftKey") || ui.includes("shiftKey")), "Missing Sketchpad mount / shortcut");
  // Settings 3-slot BYOK (per-role model override + profile selector) + protocol selector + Magpie preset
  assert.ok(modals.includes("modelSlots") && modals.includes("lhSetSlotModel-") && modals.includes("protocol"), "Missing 3-slot BYOK per-role model override or protocol selector in Settings");
  // Exam Readiness route forwarding
  assert.ok(shell.includes("exam-readiness") && shell.includes("examPlannerUI"), "Missing exam-readiness route integration");
});

H.test("the dock reuses a sketch across redraws, attaches its export, and disposes it when the draft changes", async () => {
  const document = makeDocStub();
  const LH = H.loadModules(H.createContext({ document }), ["ui_dock"]);
  const draft = { sketchOpen: false };
  const runtime = { actions: {}, dockDrafts: new Map([["chat:one", draft]]), md: text => `<p>${text}</p>`, math() {}, refreshIfHarnessView() {} };
  const image = { dataUrl: "data:image/png;base64,AA==", width: 100, height: 40, hash: "test" };
  const instances = [];
  LH.sketchpad = { createPad(container, options) {
    assert.equal(options.shortcut, false);
    const pad = {
      setContext(context) { this.context = context; },
      setExpanded(value) { this.isExpanded = value; },
      exportPng: async () => image,
      destroy() { this.destroyed = true; }
    };
    instances.push({ container, pad, onAttach: options.onAttach });
    return pad;
  } };
  LH.uiModules.dock(runtime);
  const dock = document.createElement("section");
  dock.dataset.lhDraftKey = "chat:one";
  const host = document.createElement("div");
  host.closest = () => dock;
  host.dataset.prompt = "Solve for x";
  const toggle = document.createElement("button");
  const attach = { disabled: false };
  const drawer = { hidden: true };
  const elements = { "[data-sketch-host]": host, '[data-lh-action="attach-sketch"]': attach,
    '[data-lh-action="toggle-sketch"]': toggle, "#lhSketchBody": drawer };
  dock.querySelector = selector => elements[selector];
  const trigger = { closest: () => dock };
  runtime.actions["expand-sketch"](trigger);
  assert.equal(drawer.hidden, false);
  assert.equal(toggle.getAttribute("aria-expanded"), "true");
  assert.equal(instances[0].pad.isExpanded, true);
  assert.equal(instances[0].pad.context.problemHtml, "<p>Solve for x</p>");
  assert.equal(instances[0].pad.context.onMathRender, runtime.math);
  runtime.syncSketch(dock);
  assert.equal(instances.length, 1);
  assert.equal(host.children.at(-1), instances[0].container);
  await instances[0].onAttach();
  assert.equal(draft.attachment, image);
  assert.equal(instances[0].pad.isExpanded, false);
  attach.disabled = true;
  runtime.syncSketch(dock);
  assert.equal(instances[0].pad.context.disabled, true);
  assert.equal(instances[0].pad.context.attached, true);
  dock.dataset.lhDraftKey = "chat:two";
  runtime.dockDrafts.set("chat:two", { sketchOpen: true });
  runtime.syncSketch(dock);
  assert.equal(instances[0].pad.destroyed, true);
  assert.equal(instances.length, 2);
  runtime.syncSketch(null);
  assert.equal(instances[1].pad.destroyed, true);
});

H.test("Offline KaTeX 0.16.11 vendored completely with zero external CDN links", () => {
  const html = readRel("index.html");
  const externalTags = html.match(/<(?:link|script)\b[^>]*\b(?:href|src)\s*=\s*["']https?:\/\//gi) || [];
  assert.equal(externalTags.length, 0, `Found external CDN tags in index.html: ${externalTags.join(", ")}`);
  assert.ok(html.includes("./assets/vendor/katex/katex.min.css"), "Missing local KaTeX CSS");
  assert.ok(html.includes("./assets/vendor/katex/katex.min.js"), "Missing local KaTeX JS");

  const css = readRel("assets/vendor/katex/katex.min.css");
  const fontRefs = new Set();
  for (const m of css.matchAll(/url\((fonts\/[^)"']+)\)/g)) fontRefs.add(m[1]);
  assert.ok(fontRefs.size >= 60, `Expected >= 60 KaTeX font references, got ${fontRefs.size}`);
  const missing = [];
  for (const ref of fontRefs) {
    if (!fs.existsSync(path.join(H.ROOT, "assets", "vendor", "katex", ref))) missing.push(ref);
  }
  assert.deepEqual(missing, [], `Missing vendored KaTeX fonts: ${missing.join(", ")}`);
});

H.test("DESIGN.md zero-emoji hygiene across index.html, harness, and new course metadata", () => {
  const emojiRe = /\p{Emoji_Presentation}/u;
  const targets = [
    "index.html",
    "assets/harness/harness.css",
    ...fs.readdirSync(path.join(H.ROOT, "assets", "harness"))
      .filter((f) => f.endsWith(".js"))
      .map((f) => path.join("assets", "harness", f)),
    "courses/j1ac/misconceptions.js",
    "courses/c-lang/misconceptions.js",
    "courses/mfc/misconceptions.js",
    "courses/sas/misconceptions.js",
    "courses/j1ac/exam_blueprint.js",
    "courses/c-lang/exam_blueprint.js",
    "courses/mfc/exam_blueprint.js",
    "courses/sas/exam_blueprint.js"
  ];
  const violations = [];
  for (const rel of targets) {
    const text = readRel(rel);
    const m = text.match(emojiRe);
    if (m) violations.push(`${rel} (${m[0]})`);
  }
  assert.deepEqual(violations, [], `Found pictographic emojis: ${violations.join(", ")}`);
});

H.run();

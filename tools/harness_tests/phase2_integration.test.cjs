"use strict";
const fs = require("node:fs");
const path = require("node:path");
const H = require("./_load.cjs");

H.test("Phase2 entry point loads every module and the pilot graph", () => {
  const html = fs.readFileSync(path.join(H.ROOT, "index.html"), "utf8");
  const scripts = [...html.matchAll(/<script[^>]+src="(assets\/harness\/[^\"]+)"/g)].map(m => m[1]);
  H.assert.deepEqual(scripts, ["themes", "prompts", "sanitize", "citations", "learner_model", "policy", "verifier", "store", "llm", "view", "agent", "knowledge", "exam_planner", "graph_ui", "sketchpad", "ui_mathpad", "ui_modals", "ui_dock", "ui_workbench", "ui_shell", "ui", "exam_planner_ui", "course_bridge"].map(n => `assets/harness/${n}.js`));
  const ctx = H.createContext();
  H.loadFiles(ctx, ["assets/core/hub.js", "courses/j1ac/course.js"]);
  const rec = ctx.CourseHub.get("j1ac");
  H.assert.ok(rec.manifest.scripts.includes("graph.js"));
  H.loadFiles(ctx, rec.manifest.scripts.map(s => "courses/j1ac/" + s));
  const graph = rec.data.graph;
  H.assert.equal(graph.nodes.length, 32);
  const expected = new Set();
  for (const chapter of rec.manifest.chapters) for (const section of rec.data[chapter.key].sections) {
    for (const c of section.concepts) expected.add(`j1ac:${chapter.key}:${ctx.CourseHub.fingerprint(c.type + "|" + c.labelEn)}`);
  }
  H.assert.deepEqual(new Set(graph.nodes.map(n => n.id)), expected);
  const partial = graph.edges.find(e => e.conclusion === "j1ac:ch3:5b433b71");
  H.assert.equal(partial.partial, true);
  H.assert.match(partial.ref, /NOT derived/);
});

H.test("JSON recovery preserves quoted code and only removes structural trailing commas", () => {
  const ctx = H.createContext();
  const LH = H.loadModules(ctx, ["llm"]);
  const expected = { prompt: 'literal ,} and ,] with "quotes" and \\ path', items: ["x,}", "y,]"] };
  const malformed = JSON.stringify(expected).replace(/\]\}$/, ",],}");
  H.assert.deepEqual(JSON.parse(JSON.stringify(LH.llm.healJson(malformed))), expected);
  H.assert.deepEqual(JSON.parse(JSON.stringify(LH.llm.healJson('prefix {"code":"arr[1,] and obj,}",} suffix'))), { code: "arr[1,] and obj,}" });
});

H.test("Markdown links restore nested code and math tokens without exposing HTML", () => {
  const ctx = H.createContext();
  const LH = H.loadModules(ctx, ["sanitize"]);
  const html = LH.sanitize.renderMarkdown('[`API`](https://example.com) and [$x_1$](https://example.com) and [`<img onerror=1>`](https://example.com)');
  H.assert.ok(!html.includes("\u0000"));
  H.assert.match(html, /<code>API<\/code>/);
  H.assert.ok(html.includes("$x_1$"));
  H.assert.ok(!html.includes("<img"));
  H.assert.ok(html.includes("&lt;img onerror=1&gt;"));
});

H.run();

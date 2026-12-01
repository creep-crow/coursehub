/* Phase 4 tests for LH.graphUi (balanced layout, hyperedge junctions, zoom/pan, search spotlight, Chains explorer & keyboard nav) */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const H = require("./_load.cjs");
const { assert } = H;

const jsdom = H.tryRequire("jsdom");

function readText(rel) {
  return fs.readFileSync(path.join(H.ROOT, rel), "utf8");
}

function stripHtmlAssets(html) {
  return html
    .replace(/<link\b[^>]*>/gi, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

async function flush(ticks = 8) {
  for (let i = 0; i < ticks; i++) {
    await new Promise((r) => setTimeout(r, 0));
  }
}

function normalizeGraph(graph) {
  if (!graph || !Array.isArray(graph.nodes) || !graph.nodes.length) return null;
  const nodes = graph.nodes.filter((n) => n && n.id);
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const prereqsByTarget = new Map();
  const dependentsBySource = new Map();
  const edgeList = [];
  const seenEdge = new Set();

  function addEdge(from, to, meta) {
    if (!from || !to || from === to) return;
    const key = `${from}->${to}`;
    if (!prereqsByTarget.has(to)) prereqsByTarget.set(to, []);
    if (!dependentsBySource.has(from)) dependentsBySource.set(from, []);
    if (!prereqsByTarget.get(to).some((x) => x.id === from)) {
      prereqsByTarget.get(to).push({ id: from, meta: meta || null });
    }
    if (!dependentsBySource.get(from).some((x) => x.id === to)) {
      dependentsBySource.get(from).push({ id: to, meta: meta || null });
    }
    if (!seenEdge.has(key)) {
      seenEdge.add(key);
      edgeList.push({ from, to, meta: meta || null });
    }
  }

  for (const n of nodes) {
    const deps = Array.isArray(n.prereqs) ? n.prereqs : Array.isArray(n.deps) ? n.deps : [];
    for (const dep of deps) {
      const depId = typeof dep === "string" ? dep : dep && dep.id;
      if (depId) addEdge(depId, n.id, typeof dep === "object" ? dep : null);
    }
  }
  if (Array.isArray(graph.edges)) {
    for (const e of graph.edges) {
      if (!e) continue;
      if (Array.isArray(e.premises) && e.conclusion) {
        for (const prem of e.premises) {
          if (typeof prem === "string" && prem) addEdge(prem, e.conclusion, e);
        }
        continue;
      }
      const from = e.from || e.source;
      const to = e.to || e.target;
      if (from && to) addEdge(from, to, e);
    }
  }
  return { nodes, nodeMap, prereqsByTarget, dependentsBySource, edgeList };
}

function createAgentStub() {
  const calls = { teach: [], practice: [] };
  return {
    _calls: calls,
    subscribe() {
      return () => {};
    },
    async startTeach(opts) {
      calls.teach.push(opts);
      const chat = await window.LearnHarness.store.createChat({
        courseId: opts.courseId,
        chapterKey: opts.chapterKey,
        kind: "teach",
        goal: opts.goal,
        anchor: opts.anchor
      });
      return chat;
    },
    async startPractice(opts) {
      calls.practice.push(opts);
      const chat = await window.LearnHarness.store.createChat({
        courseId: opts.courseId,
        chapterKey: opts.chapterKey,
        kind: "practice",
        goal: opts.goal,
        anchor: opts.anchor
      });
      return chat;
    },
    isRunning() {
      return false;
    },
    abort() {}
  };
}

async function bootHarnessGraphWindow(opts) {
  const o = opts || {};
  const { JSDOM } = jsdom;
  const cleanHtml = stripHtmlAssets(readText("index.html"));
  const dom = new JSDOM(cleanHtml, {
    url: "https://coursehub.local/",
    runScripts: "outside-only",
    pretendToBeVisual: true
  });
  const win = dom.window;

  Object.defineProperty(win, "localStorage", { value: H.createStorage(), configurable: true });
  Object.defineProperty(win, "sessionStorage", { value: H.createStorage(), configurable: true });
  Object.defineProperty(win, "indexedDB", { value: undefined, configurable: true });
  win.scrollTo = () => {};
  win.renderMathInElement = () => {};
  win.history.replaceState = () => {};

  const origAppend = win.HTMLHeadElement.prototype.appendChild;
  win.HTMLHeadElement.prototype.appendChild = function (el) {
    if (el && el.tagName === "SCRIPT" && el.src) {
      const rel = String(el.src).replace(/^https?:\/\/[^/]+\//, "").replace(/^\/+/, "");
      try {
        const code = readText(rel);
        win.eval(code);
        queueMicrotask(() => el.onload && el.onload());
      } catch (err) {
        queueMicrotask(() => el.onerror && el.onerror(err));
      }
      return el;
    }
    return origAppend.call(this, el);
  };

  win.eval(readText("assets/core/hub.js"));
  win.CourseHub.configure({ courses: ["courses/j1ac/", "courses/mfc/"] });
  win.eval(readText("assets/core/app.js"));

  for (const mod of ["prompts", "sanitize", "citations", "store", "llm"]) {
    win.eval(readText(`assets/harness/${mod}.js`));
  }
  win.eval(`window.LearnHarness.agent = (${createAgentStub.toString()})();`);
  for (const name of H.UI_MODULES) win.eval(readText(`assets/harness/${name}.js`));
  win.eval(readText("assets/harness/graph_ui.js"));

  if (o.loadCourses !== false) {
    win.eval(readText("courses/j1ac/graph.js"));
    win.eval(readText("courses/mfc/graph.js"));
  }

  win.dispatchEvent(new win.Event("DOMContentLoaded"));
  await flush(12);
  await win.LearnHarness.ui.ensureStore().catch(() => {});
  await flush(6);

  return { dom, win, doc: win.document, LH: win.LearnHarness };
}

function mountGraphHost(win, doc, courseId, gs, ctxOverride) {
  const host = doc.createElement("div");
  host.className = "lh-graph-page";
  host.setAttribute("data-lh-course", courseId);
  doc.body.appendChild(host);

  const navCalls = [];
  if (!win.APP) win.APP = {};
  win.APP.navigate = (view) => navCalls.push(view);

  const course = win.CourseHub && win.CourseHub.get ? win.CourseHub.get(courseId) : null;
  const ctx = ctxOverride || { courseId, course };

  function renderHost(helpersOverride) {
    const rawGraph = course && course.data && course.data.graph ? course.data.graph : null;
    const norm = normalizeGraph(rawGraph);
    const helpers =
      helpersOverride === null
        ? undefined
        : Object.assign(
            {
              refresh: () => renderHost(helpersOverride)
            },
            helpersOverride || {}
          );
    host.innerHTML = win.LearnHarness.graphUi.renderCourseGraphSection(ctx, courseId, norm, gs, helpers);
    win.LearnHarness.graphUi.afterRender(ctx, host, gs, helpers);
  }

  host.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lh-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-lh-action");
    win.LearnHarness.graphUi.handleAction(action, btn, e, {
      courseId,
      gs,
      helpers: { refresh: () => renderHost() }
    });
  });

  renderHost();
  return { host, renderHost, navCalls };
}

H.test("1. Empty graph (norm === null) renders .lh-skeleton-section .lh-empty-state cleanly", async () => {
  if (!jsdom) return;
  const { win, doc, LH } = await bootHarnessGraphWindow({ loadCourses: false });
  const html = LH.graphUi.renderCourseGraphSection({ courseId: "empty" }, "empty", null, {});
  const host = doc.createElement("div");
  host.innerHTML = html;
  assert.ok(host.querySelector(".lh-skeleton-section .lh-empty-state"), "empty state rendered when norm is null");
  win.close();
});

H.test("2. Standalone LH.graphUi works with omitted helpers via built-in fallbacks", async () => {
  if (!jsdom) return;
  const { win, doc, LH } = await bootHarnessGraphWindow();
  const norm = normalizeGraph(win.CourseHub.get("j1ac").data.graph);
  const gs = { chapter: "", selectedNodeId: "", showOutline: false };
  const html = LH.graphUi.renderCourseGraphSection({ courseId: "j1ac" }, "j1ac", norm, gs);
  const host = doc.createElement("div");
  host.innerHTML = html;
  LH.graphUi.afterRender({ courseId: "j1ac" }, host, gs);

  assert.ok(host.querySelectorAll(".lh-course-node").length >= 20, "renders j1ac nodes without helpers arg");
  assert.ok(host.querySelectorAll(".lh-course-edge").length >= 10, "renders j1ac edges without helpers arg");
  assert.ok(host.querySelector(".lh-inspector-card[data-lh-selected-node]"), "renders inspector card");
  win.close();
});

H.test("3. Balanced multi-rank row wrapping on mfc (87 nodes) caps every sub-row at <= 6 columns", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootHarnessGraphWindow();
  const mfcGraph = win.CourseHub.get("mfc").data.graph;
  assert.strictEqual(mfcGraph.nodes.length, 87, "mfc graph has 87 nodes");

  const gs = { chapter: "", selectedNodeId: "", showOutline: false };
  const { host } = mountGraphHost(win, doc, "mfc", gs);

  const nodes = Array.from(host.querySelectorAll(".lh-course-node"));
  assert.strictEqual(nodes.length, 87, "all 87 mfc nodes rendered in canvas");

  const byRowY = new Map();
  for (const n of nodes) {
    const ry = n.getAttribute("data-lh-row-y");
    byRowY.set(ry, (byRowY.get(ry) || 0) + 1);
  }
  assert.ok(byRowY.size >= 15, "wrapped into multiple compact sub-rows");
  for (const [ry, count] of byRowY.entries()) {
    assert.ok(count <= 6, `row at y=${ry} has ${count} <= 6 columns`);
  }

  const svg = host.querySelector(".lh-course-svg-wrap svg");
  const nativeW = Number(svg.getAttribute("width"));
  assert.ok(nativeW <= 1250, `compact SVG width (${nativeW}px <= 1250px)`);
  win.close();
});

H.test("4. Zoom controls preserve 1:1 native width at zoom=1 and scale width/height on zoom-in/out/reset/fit", async () => {
  if (!jsdom) return;
  const { win, doc, LH } = await bootHarnessGraphWindow();
  const gs = { chapter: "", selectedNodeId: "", showOutline: false };
  const { host, renderHost } = mountGraphHost(win, doc, "j1ac", gs);

  const wrap = host.querySelector(".lh-course-svg-wrap");
  const svg = wrap.querySelector("svg");
  const nativeW = Number(wrap.getAttribute("data-lh-native-w"));
  const nativeH = Number(wrap.getAttribute("data-lh-native-h"));
  assert.strictEqual(Number(svg.getAttribute("width")), nativeW, "zoom=1 width matches nativeW");
  assert.strictEqual(Number(svg.getAttribute("height")), nativeH, "zoom=1 height matches nativeH");
  assert.strictEqual(svg.style.maxWidth, "none", "svg max-width is none at zoom=1");

  // Zoom in
  host.querySelector('[data-lh-action="graph-zoom-in"]').click();
  assert.ok(gs.zoom > 1, "zoom-in increases gs.zoom");
  let svgAfter = host.querySelector(".lh-course-svg-wrap svg");
  assert.strictEqual(svgAfter.getAttribute("viewBox"), `0 0 ${nativeW} ${nativeH}`, "viewBox stays fixed on zoom");
  assert.ok(Number(svgAfter.getAttribute("width")) > nativeW, "scaled width > nativeW after zoom-in");

  // Zoom out twice -> below 1
  host.querySelector('[data-lh-action="graph-zoom-out"]').click();
  host.querySelector('[data-lh-action="graph-zoom-out"]').click();
  assert.ok(gs.zoom < 1, "zoom-out decreases gs.zoom below 1");
  svgAfter = host.querySelector(".lh-course-svg-wrap svg");
  assert.ok(Number(svgAfter.getAttribute("width")) < nativeW, "scaled width < nativeW after zoom-out");

  // Zoom reset -> back to 1:1 native
  host.querySelector('[data-lh-action="graph-zoom-reset"]').click();
  assert.strictEqual(gs.zoom, 1, "zoom-reset restores zoom=1");
  svgAfter = host.querySelector(".lh-course-svg-wrap svg");
  assert.strictEqual(Number(svgAfter.getAttribute("width")), nativeW, "zoom-reset restores nativeW");

  // Zoom fit with simulated container width
  const curWrap = host.querySelector(".lh-course-svg-wrap");
  Object.defineProperty(curWrap, "clientWidth", { value: 600, configurable: true });
  await LH.graphUi.handleAction("graph-zoom-fit", host.querySelector('[data-lh-action="graph-zoom-fit"]'), null, {
    courseId: "j1ac",
    gs,
    helpers: { refresh: () => renderHost() }
  });
  assert.ok(gs.zoom >= 0.35 && gs.zoom < 1, `zoom-fit computes finite zoom (${gs.zoom})`);
  win.close();
});

H.test("5. Multi-premise hyperedges in j1ac render .lh-graph-junction circles with ref/partial tooltips and highlighting", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootHarnessGraphWindow();
  const gs = { chapter: "", selectedNodeId: "j1ac:ch3:5b433b71", showOutline: false };
  const { host } = mountGraphHost(win, doc, "j1ac", gs);

  const junctions = host.querySelectorAll(".lh-graph-junction");
  assert.ok(junctions.length >= 5, "j1ac multi-premise hyperedges render junction circles");

  const partialJunc = host.querySelector('.lh-graph-junction[data-lh-conclusion="j1ac:ch3:5b433b71"]');
  assert.ok(partialJunc, "partial hyperedge junction rendered for j1ac:ch3:5b433b71");
  assert.ok(partialJunc.classList.contains("highlighted"), "selected conclusion highlights its junction");
  assert.ok(partialJunc.classList.contains("is-partial"), "partial hyperedge junction has .is-partial");

  const titleText = partialJunc.querySelector("title").textContent;
  assert.ok(titleText.includes("Partial") || titleText.includes("部分推导"), "junction tooltip notes partial entailment");
  assert.ok(titleText.includes("PDF p."), "junction tooltip includes verifiable ref");

  const branches = host.querySelectorAll('.lh-course-edge.is-premise-branch[data-lh-to="j1ac:ch3:5b433b71"]');
  assert.strictEqual(branches.length, 3, "all 3 premise branches converge into junction");
  assert.ok(branches[0].classList.contains("highlighted"), "premise branches highlighted when conclusion selected");
  assert.ok(
    host.querySelector('.lh-course-edge.is-joint-stem.highlighted[data-lh-to="j1ac:ch3:5b433b71"]'),
    "joint stem arrow highlighted"
  );
  win.close();
});

H.test("6. Live search input spotlights matching nodes (.is-search-match / .is-search-dim) without removing nodes", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootHarnessGraphWindow();
  const gs = { chapter: "", selectedNodeId: "", showOutline: false };
  const { host } = mountGraphHost(win, doc, "j1ac", gs);

  const totalNodes = host.querySelectorAll(".lh-course-node").length;
  const searchEl = host.querySelector("#lhGraphSearchInput");
  searchEl.value = "Bézout";
  searchEl.dispatchEvent(new win.Event("input", { bubbles: true }));

  assert.strictEqual(gs.searchQuery, "Bézout", "searchQuery stored in gs");
  const allNodesAfter = host.querySelectorAll(".lh-course-node");
  assert.strictEqual(allNodesAfter.length, totalNodes, "no nodes removed from DOM in Canvas spotlight mode");
  const matches = host.querySelectorAll(".lh-course-node.is-search-match");
  const dimmed = host.querySelectorAll(".lh-course-node.is-search-dim");
  assert.ok(matches.length >= 1, "at least one node matched Bézout");
  assert.strictEqual(matches.length + dimmed.length, totalNodes, "all non-matching nodes dimmed");
  assert.ok(
    host.querySelector("#lhGraphSearchCount").textContent.includes(`${matches.length} / ${totalNodes}`),
    "search count updated"
  );

  // Re-render preserves clear button and clears spotlight on click
  const { host: host2 } = mountGraphHost(win, doc, "j1ac", gs);
  const clearBtn = host2.querySelector('[data-lh-action="graph-clear-search"]');
  assert.ok(clearBtn, "clear search button rendered when query active");
  clearBtn.click();
  assert.strictEqual(gs.searchQuery, "", "clear search resets query");
  assert.strictEqual(host2.querySelectorAll(".lh-course-node.is-search-dim").length, 0, "dimming cleared");
  win.close();
});

H.test("7. Canvas background drag-pan and Ctrl+Wheel cursor-centered zoom update scroll & SVG size", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootHarnessGraphWindow();
  const gs = { chapter: "", selectedNodeId: "", showOutline: false };
  const { host } = mountGraphHost(win, doc, "j1ac", gs);

  const wrap = host.querySelector(".lh-course-svg-wrap");
  wrap.scrollLeft = 100;
  wrap.scrollTop = 80;

  // Drag on wrap background pans scrollLeft/scrollTop
  wrap.dispatchEvent(new win.MouseEvent("mousedown", { button: 0, clientX: 200, clientY: 200, bubbles: true }));
  assert.ok(wrap.classList.contains("is-panning"), "is-panning added on background mousedown");
  wrap.dispatchEvent(new win.MouseEvent("mousemove", { clientX: 160, clientY: 150, bubbles: true }));
  assert.strictEqual(wrap.scrollLeft, 140, "scrollLeft panned by deltaX");
  assert.strictEqual(wrap.scrollTop, 130, "scrollTop panned by deltaY");
  wrap.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true }));
  assert.ok(!wrap.classList.contains("is-panning"), "is-panning removed on mouseup");

  // Ctrl+wheel zoom in
  const svg = wrap.querySelector("svg");
  const wBefore = Number(svg.getAttribute("width"));
  wrap.dispatchEvent(new win.WheelEvent("wheel", { deltaY: -120, ctrlKey: true, clientX: 50, clientY: 50, bubbles: true, cancelable: true }));
  assert.ok(gs.zoom > 1, "Ctrl+wheel up zooms in");
  assert.ok(Number(svg.getAttribute("width")) > wBefore, "SVG width scales immediately on wheel zoom");
  assert.ok(Number.isFinite(wrap.scrollLeft) && Number.isFinite(wrap.scrollTop), "scroll coordinates remain finite");
  win.close();
});

H.test("8. Preserves existing DOM selectors (.lh-graph-outline, inspector) and returns false for ui.js actions", async () => {
  if (!jsdom) return;
  const { win, doc, LH } = await bootHarnessGraphWindow();
  const gs = { chapter: "", selectedNodeId: "j1ac:ch5:02cf69b1", showOutline: true };
  const { host } = mountGraphHost(win, doc, "j1ac", gs);

  assert.ok(host.querySelector('[data-lh-action="toggle-graph-outline"]'), "toggle-graph-outline present");
  assert.ok(host.querySelector(".lh-graph-outline"), "graph outline rendered when showOutline=true");
  const insp = host.querySelector('.lh-inspector-card[data-lh-selected-node="j1ac:ch5:02cf69b1"]');
  assert.ok(insp, "inspector card matches selected node");
  assert.ok(insp.querySelector(".lh-inspector-ref"), "inspector ref present");
  assert.ok(insp.querySelectorAll(".lh-dep-chip").length >= 2, "inspector dep chips present");
  assert.ok(insp.querySelector('[data-lh-action="teach-graph-node"]'), "teach-graph-node button present");
  assert.ok(insp.querySelector('[data-lh-action="practice-graph-node"]'), "practice-graph-node button present");

  for (const act of ["filter-graph-chapter", "select-graph-node", "toggle-graph-outline", "teach-graph-node", "practice-graph-node", "jump-cite"]) {
    const handled = await LH.graphUi.handleAction(act, null, null, { courseId: "j1ac", gs });
    assert.strictEqual(handled, false, `handleAction returns false for existing ui.js action '${act}'`);
  }
  win.close();
});

H.test("9. Chains mode renders chapter folders and Personal Library propositions", async () => {
  if (!jsdom) return;
  const { win, doc, LH } = await bootHarnessGraphWindow();
  await LH.store.saveProposition({
    id: "prop_chain_1",
    courseId: "j1ac",
    title: "费马小定理推论",
    statement: "若 p 为素数则 a^p ≡ a (mod p)",
    premises: [],
    reasoning: "由归纳法或群阶得出"
  });

  const gs = { chapter: "", selectedNodeId: "", showOutline: false };
  const { host } = mountGraphHost(win, doc, "j1ac", gs);

  host.querySelector('[data-lh-action="graph-view-mode"][data-lh-mode="chains"]').click();
  assert.strictEqual(gs.viewMode, "chains", "switched to chains viewMode");
  assert.ok(host.querySelector(".lh-chains-view"), "chains view rendered");
  assert.ok(host.querySelector('.lh-chain-tree[role="tree"]'), "accessible role=tree container rendered");
  assert.ok(host.querySelector('.lh-chain-row[data-lh-chapter="ch1"]'), "ch1 folder rendered");
  assert.ok(host.querySelector('.lh-chain-row[data-lh-chapter="ch5"]'), "ch5 folder rendered");
  assert.ok(host.querySelector('.lh-chain-row[data-lh-chapter="personal"]'), "personal library folder rendered");
  assert.strictEqual(host.querySelector(".lh-course-svg-wrap"), null, "canvas SVG hidden in chains mode");
  win.close();
});

H.test("10. Chains keyboard nav: Search ArrowDown -> ArrowRight expand -> ArrowDown/Up -> Layer 3 premises -> ArrowLeft collapse", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootHarnessGraphWindow();
  const gs = { chapter: "", selectedNodeId: "", showOutline: false, viewMode: "chains" };
  const { host } = mountGraphHost(win, doc, "j1ac", gs);

  // ArrowDown from search input focuses .lh-chain-tree at first chapter row
  const searchEl = host.querySelector("#lhGraphSearchInput");
  searchEl.focus();
  searchEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));

  let treeEl = host.querySelector(".lh-chain-tree");
  assert.strictEqual(doc.activeElement, treeEl, "ArrowDown in search focuses .lh-chain-tree");
  assert.strictEqual(gs.focusedRowKey, "ch:ch1", "first chapter folder focused");

  // ArrowRight expands ch1
  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
  treeEl = host.querySelector(".lh-chain-tree");
  assert.ok(gs.expandedChapters.has("ch1"), "ArrowRight expanded ch1");
  assert.ok(host.querySelectorAll('.lh-chain-row[data-lh-parent-key="ch:ch1"]').length >= 4, "ch1 child nodes visible");

  // ArrowRight again enters first child node
  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
  treeEl = host.querySelector(".lh-chain-tree");
  assert.ok(gs.focusedRowKey.startsWith("node:ch1:"), "ArrowRight moved focus to first child node");

  // ArrowDown to derived node j1ac:ch1:2c00fb2e (4th in ch1)
  for (let i = 0; i < 3; i++) {
    treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
    treeEl = host.querySelector(".lh-chain-tree");
  }
  assert.strictEqual(gs.focusedRowKey, "node:ch1:j1ac:ch1:2c00fb2e", "ArrowDown navigated to derived theorem");
  assert.strictEqual(gs.selectedNodeId, "j1ac:ch1:2c00fb2e", "inspector selection synced with ArrowDown");

  // ArrowRight expands Layer 3 joint premises & verifiable source
  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
  treeEl = host.querySelector(".lh-chain-tree");
  assert.ok(gs.expandedDerivations.has("node:ch1:j1ac:ch1:2c00fb2e"), "ArrowRight expanded derivation");
  const premRows = host.querySelectorAll('.lh-chain-row[data-lh-parent-key="node:ch1:j1ac:ch1:2c00fb2e"]');
  assert.ok(premRows.length >= 3, "Layer 3 joint premises and source row rendered");

  // ArrowRight into premise row, then ArrowLeft back to derivation, ArrowLeft collapses derivation, ArrowLeft returns to ch1
  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
  treeEl = host.querySelector(".lh-chain-tree");
  assert.ok(gs.focusedRowKey.startsWith("prem:ch1:j1ac:ch1:2c00fb2e:"), "ArrowRight entered Layer 3 premise");

  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }));
  treeEl = host.querySelector(".lh-chain-tree");
  assert.strictEqual(gs.focusedRowKey, "node:ch1:j1ac:ch1:2c00fb2e", "ArrowLeft returned to parent derivation row");

  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }));
  treeEl = host.querySelector(".lh-chain-tree");
  assert.ok(!gs.expandedDerivations.has("node:ch1:j1ac:ch1:2c00fb2e"), "ArrowLeft collapsed expanded derivation");

  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }));
  treeEl = host.querySelector(".lh-chain-tree");
  assert.strictEqual(gs.focusedRowKey, "ch:ch1", "ArrowLeft returned focus to parent chapter row");

  // ArrowUp at top stays at top without wrapping
  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }));
  assert.strictEqual(gs.focusedRowKey, "ch:ch1", "ArrowUp at top does not wrap");

  // Verify partial badge appears in ch3
  gs.expandedChapters.add("ch3");
  host.querySelector('[data-lh-action="graph-view-mode"][data-lh-mode="chains"]').click();
  assert.ok(host.querySelector(".lh-chain-badge-partial"), "partial derivation badge rendered in Chains view");
  win.close();
});

H.test("11. Space toggles multi-node context checkboxes and shows selection bar", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootHarnessGraphWindow();
  const gs = {
    chapter: "",
    selectedNodeId: "",
    showOutline: false,
    viewMode: "chains",
    expandedChapters: new Set(["ch1"]),
    focusedRowKey: "node:ch1:j1ac:ch1:e4764976"
  };
  const { host } = mountGraphHost(win, doc, "j1ac", gs);

  let treeEl = host.querySelector(".lh-chain-tree");
  treeEl.focus();
  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true }));
  assert.ok(gs.checkedNodeIds.has("j1ac:ch1:e4764976"), "Space checked first node");

  treeEl = host.querySelector(".lh-chain-tree");
  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
  treeEl = host.querySelector(".lh-chain-tree");
  treeEl.dispatchEvent(new win.KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true }));
  assert.strictEqual(gs.checkedNodeIds.size, 2, "Space checked second node");

  const bar = host.querySelector(".lh-chains-selection-bar");
  assert.ok(bar, "sticky selection bar rendered");
  assert.ok(bar.textContent.includes("2"), "selection bar shows checked count 2");

  host.querySelector('[data-lh-action="chains-clear-checked"]').click();
  assert.strictEqual(gs.checkedNodeIds.size, 0, "chains-clear-checked clears all checked nodes");
  assert.strictEqual(host.querySelector(".lh-chains-selection-bar"), null, "selection bar hidden when empty");
  win.close();
});

H.test("12. Launching startTeach & startPractice with checked nodes passes multi-node anchor & navigates", async () => {
  if (!jsdom) return;
  const { win, doc, LH } = await bootHarnessGraphWindow();
  const gs = {
    chapter: "",
    selectedNodeId: "",
    showOutline: false,
    viewMode: "chains",
    expandedChapters: new Set(["ch1"]),
    checkedNodeIds: new Set(["j1ac:ch1:e4764976", "j1ac:ch1:f489a641"])
  };
  const { host, navCalls } = mountGraphHost(win, doc, "j1ac", gs);

  host.querySelector('[data-lh-action="chains-teach-checked"]').click();
  await flush(8);
  assert.strictEqual(LH.agent._calls.teach.length, 1, "startTeach called once");
  const teachCall = LH.agent._calls.teach[0];
  assert.strictEqual(teachCall.courseId, "j1ac", "courseId passed to startTeach");
  assert.strictEqual(teachCall.chapterKey, "ch1", "shared chapterKey passed");
  assert.strictEqual(teachCall.anchor.nodeIds.length, 2, "anchor includes both checked nodeIds");
  assert.ok(teachCall.anchor.visibleText.includes("PDF p."), "anchor visibleText summarizes verifiable refs");
  assert.strictEqual(navCalls[navCalls.length - 1], "harness", "navigated to harness view");

  host.querySelector('[data-lh-action="chains-practice-checked"]').click();
  await flush(8);
  assert.strictEqual(LH.agent._calls.practice.length, 1, "startPractice called once");
  assert.strictEqual(LH.agent._calls.practice[0].anchor.nodeIds.length, 2, "practice anchor includes both checked nodeIds");
  assert.strictEqual(navCalls[navCalls.length - 1], "harness-practice", "navigated to harness-practice view");
  win.close();
});

H.test("13. Evidence state from LH.store colors graph nodes in both Canvas and Chains views", async () => {
  if (!jsdom) return;
  const { win, doc, LH } = await bootHarnessGraphWindow();
  await LH.store.addEvidence({
    courseId: "j1ac",
    chapterKey: "ch5",
    nodeRef: "j1ac:ch5:02cf69b1",
    kind: "check",
    outcome: "pass",
    confidence: 95,
    at: 5000
  });
  await LH.store.addEvidence({
    courseId: "j1ac",
    chapterKey: "ch5",
    nodeRef: "j1ac:ch5:02cf69b1",
    kind: "practice",
    outcome: "pass",
    confidence: 92,
    at: 6000
  });

  const gs = { chapter: "", selectedNodeId: "j1ac:ch5:02cf69b1", showOutline: false, expandedChapters: new Set(["ch5"]) };
  const { host } = mountGraphHost(win, doc, "j1ac", gs);
  const bezout = host.querySelector('.lh-course-node[data-lh-node-id="j1ac:ch5:02cf69b1"]');
  assert.ok(bezout && bezout.classList.contains("ev-held"), "Canvas node reflects ev-held state");

  host.querySelector('[data-lh-action="graph-view-mode"][data-lh-mode="chains"]').click();
  const ch5Row = host.querySelector('.lh-chain-row[data-lh-chapter="ch5"]');
  assert.ok(ch5Row.textContent.includes("1/"), "Chains chapter summary counts 1 mastered node");
  const bezoutRow = host.querySelector('.lh-chain-row[data-lh-node-id="j1ac:ch5:02cf69b1"]');
  assert.ok(bezoutRow && bezoutRow.querySelector(".lh-ev-dot.state-held"), "Chains node row shows state-held dot");
  win.close();
});

H.test("14. XSS payload in synthetic graph node/edge/search is strictly escaped", async () => {
  if (!jsdom) return;
  const { win, doc, LH } = await bootHarnessGraphWindow({ loadCourses: false });
  const xss = '<img src=x onerror="window.__xss=1">';
  const synGraph = {
    nodes: [
      { id: "n1", chapter: "ch1", labelZh: xss, ref: xss },
      { id: "n2", chapter: "ch1", labelZh: "Conclusion", ref: xss }
    ],
    edges: [{ premises: ["n1"], conclusion: "n2", ref: xss, partial: true, scope: xss }]
  };
  const norm = normalizeGraph(synGraph);
  const gs = {
    chapter: "",
    selectedNodeId: "n2",
    searchQuery: xss,
    viewMode: "chains",
    expandedChapters: new Set(["ch1"]),
    expandedDerivations: new Set(["node:ch1:n2"])
  };
  const html = LH.graphUi.renderCourseGraphSection({ courseId: "xss" }, "xss", norm, gs);
  const host = doc.createElement("div");
  host.innerHTML = html;
  assert.strictEqual(host.querySelectorAll("img").length, 0, "no unescaped img tag rendered");
  assert.strictEqual(win.__xss, undefined, "no XSS executed");
  win.close();
});

H.run();

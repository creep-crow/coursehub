/* Phase 4 UI Workbench tests for LearnHarness (ui.js + harness.css + themes.js + view.js + graph_ui.js) */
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

async function flush(ticks = 10) {
  for (let i = 0; i < ticks; i++) {
    await new Promise((r) => setTimeout(r, 0));
  }
}

function createAgentStub() {
  const listeners = new Set();
  const running = new Set();
  return {
    _submits: [],
    _nextCalls: [],
    _messages: [],
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    emit(ev) {
      for (const fn of Array.from(listeners)) fn(ev);
    },
    async startTeach({ courseId, chapterKey, goal, anchor }) {
      return window.LearnHarness.store.createChat({ courseId, chapterKey, kind: "teach", goal, anchor });
    },
    async startPractice({ courseId, chapterKey, goal, anchor }) {
      return window.LearnHarness.store.createChat({ courseId, chapterKey, kind: "practice", goal, anchor });
    },
    async submitAnswer(chatId, ans) {
      this._submits.push({ chatId, ans });
      return window.LearnHarness.store.getChat(chatId);
    },
    async nextProblem(chatId) {
      this._nextCalls.push(chatId);
      return window.LearnHarness.store.getChat(chatId);
    },
    async sendMessage(chatId, text) {
      this._messages.push({ chatId, text });
      return window.LearnHarness.store.getChat(chatId);
    },
    async retry(chatId) {
      return window.LearnHarness.store.getChat(chatId);
    },
    abort(chatId) {
      running.delete(chatId);
    },
    isRunning(chatId) {
      return running.has(chatId);
    },
    setRunning(chatId, val) {
      if (val) running.add(chatId);
      else running.delete(chatId);
    },
    async askSide({ threadKey, chatId, courseId, chapterKey, title, visibleText, quote, question }) {
      this._lastSide = { threadKey, chatId, courseId, chapterKey, title, visibleText, quote, question };
      return { key: threadKey, courseId, chapterKey, title, messages: [{ id: "s1", role: "user", content: question }] };
    },
    abortSide() {},
    deriveNodeStatus(chat) {
      const map = {};
      ((chat && chat.plan && chat.plan.nodes) || []).forEach((n, i) => {
        map[n.id] = i === 0 ? "held" : i === 1 ? "current" : "pending";
      });
      return map;
    }
  };
}

async function bootPhase4Window(opts) {
  const o = opts || {};
  const { JSDOM } = jsdom;
  const cleanHtml = stripHtmlAssets(readText("index.html"));
  const dom = new JSDOM(cleanHtml, {
    url: "https://coursehub.local/",
    runScripts: "outside-only",
    pretendToBeVisual: true
  });
  const win = dom.window;

  Object.defineProperty(win, "localStorage", { value: o.localStorage || H.createStorage(), configurable: true });
  Object.defineProperty(win, "sessionStorage", { value: o.sessionStorage || H.createStorage(), configurable: true });
  Object.defineProperty(win, "indexedDB", { value: undefined, configurable: true });
  win.scrollTo = () => {};
  win.renderMathInElement = () => {};
  win.history.replaceState = (s, t, url) => {
    if (typeof url === "string" && url.startsWith("#")) {
      win.location.hash = url;
    }
  };

  const origAppend = win.HTMLHeadElement.prototype.appendChild;
  win.HTMLHeadElement.prototype.appendChild = function (el) {
    if (el && el.tagName === "SCRIPT" && el.src) {
      const rel = String(el.src).replace(/^https?:\/\/[^/]+\//, "").replace(/^\/+/, "");
      try {
        win.eval(readText(rel));
        queueMicrotask(() => el.onload && el.onload());
      } catch (err) {
        queueMicrotask(() => el.onerror && el.onerror(err));
      }
      return el;
    }
    return origAppend.call(this, el);
  };

  win.eval(readText("assets/core/hub.js"));
  win.CourseHub.configure({ courses: ["courses/j1ac/"] });
  win.eval(readText("assets/core/app.js"));

  if (o.withThemes !== false && fs.existsSync(path.join(H.ROOT, "assets/harness/themes.js"))) {
    win.eval(readText("assets/harness/themes.js"));
  }
  for (const mod of ["prompts", "sanitize", "citations", "store", "llm"]) {
    win.eval(readText(`assets/harness/${mod}.js`));
  }
  if (o.withView !== false && fs.existsSync(path.join(H.ROOT, "assets/harness/view.js"))) {
    win.eval(readText("assets/harness/view.js"));
  }
  if (o.useStubAgent !== false) {
    win.eval(`window.LearnHarness.agent = (${createAgentStub.toString()})();`);
  } else {
    win.eval(readText("assets/harness/agent.js"));
  }
  if (o.withGraphUi && fs.existsSync(path.join(H.ROOT, "assets/harness/graph_ui.js"))) {
    win.eval(readText("assets/harness/graph_ui.js"));
  }
  if (typeof o.beforeUi === "function") {
    await o.beforeUi(win);
  }

  for (const name of H.UI_MODULES) win.eval(readText(`assets/harness/${name}.js`));
  win.dispatchEvent(new win.Event("DOMContentLoaded"));
  await flush(14);
  await win.LearnHarness.ui.ensureStore();
  await flush(6);
  return { dom, win, doc: win.document };
}

H.test("1. Focus sidebar toggle (header button & Mod+B) persists in localStorage", async () => {
  if (!jsdom) return;
  const ls = H.createStorage();
  const { win, doc } = await bootPhase4Window({ localStorage: ls });

  const toggleBtn = doc.querySelector('[data-lh-action="toggle-focus-sidebar"]');
  assert.ok(toggleBtn, "focus sidebar toggle button exists in header");
  assert.equal(doc.body.classList.contains("lh-sidebar-collapsed"), false);

  toggleBtn.click();
  await flush(2);
  assert.equal(doc.body.classList.contains("lh-sidebar-collapsed"), true);
  assert.equal(ls.getItem("lh:ui:sidebarCollapsed"), "1");

  // Mod+B toggles back
  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "b", ctrlKey: true, bubbles: true }));
  await flush(2);
  assert.equal(doc.body.classList.contains("lh-sidebar-collapsed"), false);
  assert.equal(ls.getItem("lh:ui:sidebarCollapsed"), "0");
  win.close();
});

H.test("2. Shortcuts modal opens via '?' outside inputs, suppressed inside textarea, closes on Esc", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  const LH = win.LearnHarness;
  const prof = LH.store.getActiveProfile();
  await LH.store.saveProfile(Object.assign({}, prof, { baseUrl: "http://127.0.0.1:11434/v1", model: "qwen", keyless: true }));
  win.location.hash = "#/j1ac/harness";
  await flush(10);

  const ta = doc.getElementById("lhLaunchGoal");
  assert.ok(ta, "launch goal textarea should render");
  ta.focus();
  ta.dispatchEvent(new win.KeyboardEvent("keydown", { key: "?", bubbles: true }));
  await flush(2);
  assert.equal(doc.getElementById("lhShortcutsBackdrop"), null, "'?' inside textarea must not open shortcuts modal");

  doc.body.focus();
  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "?", bubbles: true }));
  await flush(2);
  const bd = doc.getElementById("lhShortcutsBackdrop");
  assert.ok(bd && bd.classList.contains("open"), "'?' outside inputs opens shortcuts modal");

  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await flush(2);
  assert.equal(bd.classList.contains("open"), false, "Esc closes shortcuts modal");
  win.close();
});

H.test("3. Mod+F opens in-session find bar, counts matches, steps with Enter/Shift+Enter, closes with Esc", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Find Bar Test" });
  chat.messages = [
    { id: "m1", role: "user", content: "Goal", display: "kickoff", createdAt: 1 },
    { id: "m2", role: "assistant", agentRole: "prober", content: "First Euclid mention here.", createdAt: 2 },
    { id: "m3", role: "user", display: "answer", content: "ans", answer: { answer: "euclid again" }, createdAt: 3 },
    { id: "m4", role: "assistant", agentRole: "teacher", content: "Third EUCLID occurrence.", createdAt: 4 }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "f", ctrlKey: true, bubbles: true }));
  await flush(4);
  const findInp = doc.getElementById("lhFindInput");
  assert.ok(findInp, "Mod+F opens #lhFindInput in workbench");

  findInp.value = "euclid";
  findInp.dispatchEvent(new win.Event("input", { bubbles: true }));
  await flush(2);

  assert.equal(doc.querySelectorAll(".lh-find-match-block").length, 3, "3 blocks match case-insensitively");
  assert.equal(doc.getElementById("lhFindCount").textContent, "1 / 3 (3)");

  findInp.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  assert.equal(doc.getElementById("lhFindCount").textContent, "2 / 3 (3)");

  findInp.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", shiftKey: true, bubbles: true }));
  assert.equal(doc.getElementById("lhFindCount").textContent, "1 / 3 (3)");

  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await flush(4);
  assert.equal(doc.getElementById("lhFindBar"), null, "Esc closes find bar");
  win.close();
});

H.test("4. Appearance studio in Settings (openAppearance / Mod+K) keeps 3 role='tab' tabs & validates JSON import", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window({ withThemes: true });
  const LH = win.LearnHarness;

  LH.ui.openAppearance();
  await flush(6);

  // Must keep exactly 3 role="tab" elements!
  assert.equal(doc.querySelectorAll('.lh-modal-tab[role="tab"]').length, 3, "must keep exactly 3 role='tab' buttons");
  const themeCards = doc.querySelectorAll(".lh-theme-card");
  assert.ok(themeCards.length >= 10, "all 10 preset themes rendered");

  // Select graphite-dark preset
  const darkCard = doc.querySelector('[data-lh-action="select-theme"][data-lh-theme-id="graphite-dark"]');
  darkCard.click();
  await flush(4);
  assert.equal(doc.documentElement.getAttribute("data-lh-theme"), "graphite-dark");

  // Toggle serif titles
  const serifCb = doc.getElementById("lhSerifTitlesToggle");
  serifCb.click();
  await flush(4);
  assert.equal(doc.documentElement.getAttribute("data-lh-serif"), "0");

  // 12-color override + reset all
  const colorInputs = doc.querySelectorAll('input[type="color"][data-lh-color-key]');
  assert.equal(colorInputs.length, 12, "12 semantic color override controls rendered");
  colorInputs[0].value = "#abcdef";
  colorInputs[0].dispatchEvent(new win.Event("change", { bubbles: true }));
  await flush(4);
  assert.equal(LH.themes.getAppearance().overrides.background, "#abcdef");

  doc.querySelector('[data-lh-action="reset-all-theme-colors"]').click();
  await flush(4);
  assert.equal(Object.keys(LH.themes.getAppearance().overrides).length, 0);

  // Invalid theme JSON shows clear validation error
  const jsonTa = doc.getElementById("lhThemeImportJson");
  jsonTa.value = '{"name":"Bad","mode":"light","colors":{"background":"#fff"}}';
  jsonTa.dispatchEvent(new win.Event("input", { bubbles: true }));
  doc.querySelector('[data-lh-action="import-theme-json"]').click();
  await flush(4);
  const errEl = doc.querySelector("#lhModalBody .lh-alert.err");
  assert.ok(errEl && errEl.textContent.includes("colors."), "invalid theme JSON surfaces validation error");

  // Calling openSettings() resets subtab to connection with #lhSetBaseUrl in DOM
  LH.ui.closeSettings();
  LH.ui.openSettings();
  await flush(4);
  assert.ok(doc.getElementById("lhSetBaseUrl"), "openSettings defaults back to connection subtab");
  LH.ui.closeSettings();
  win.close();
});

H.test("5. Honest 'I don't know' button in probe/check dock submits action='dont_know' without adding radio inputs", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "IDK Test" });
  chat.phase = "probe";
  chat.pending = {
    kind: "probe",
    toolCallId: "tc_idk_1",
    toolName: "lh_pose_probe",
    payload: { concept: "整除", format: "mcq", prompt: "选对的", options: ["A1", "A2", "A3"] },
    answeredOnce: false
  };
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  assert.equal(doc.querySelectorAll('input[name="lhDockMcq"]').length, 3, "radio count equals options.length");
  const idkBtn = doc.querySelector('[data-lh-action="dont-know"]');
  assert.ok(idkBtn, "dont-know button rendered in probe dock");

  idkBtn.click();
  await flush(6);
  assert.equal(LH.agent._submits.length, 1);
  assert.equal(LH.agent._submits[0].ans.action, "dont_know");
  assert.equal(LH.agent._submits[0].ans.confidence, 0);
  win.close();
});

H.test("6. Selection popover Cite button inserts removable citation chip into dock draft and submits citations", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Cite Chip Test" });
  chat.phase = "teach";
  chat.messages = [
    { id: "m1", role: "user", content: "Goal", display: "kickoff", createdAt: 1 },
    { id: "m2", role: "assistant", agentRole: "teacher", content: "Consider the well-ordering principle.", createdAt: 2 }
  ];
  chat.pending = {
    kind: "check",
    toolCallId: "tc_cite_1",
    toolName: "lh_pose_check",
    payload: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "解释一下" },
    answeredOnce: false
  };
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  const proseEl = doc.querySelector('.lh-turn-prose[data-lh-msg-id="m2"]');
  win.getSelection = () => ({
    toString: () => "well-ordering principle",
    anchorNode: proseEl.firstChild || proseEl,
    rangeCount: 0
  });
  proseEl.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true, clientX: 50, clientY: 90 }));
  await flush(2);

  const citeBtn = doc.querySelector('#lhSelPopover [data-lh-action="cite-selection"]');
  assert.ok(citeBtn, "selection popover has Cite button");
  citeBtn.click();
  await flush(4);

  let chips = doc.querySelectorAll(".lh-dock .lh-cite-chip");
  assert.equal(chips.length, 1, "citation chip added to dock");
  assert.ok(chips[0].textContent.includes("well-ordering principle"));
  assert.equal(doc.activeElement.id, "lhDockThinking", "Cite focuses #lhDockThinking");

  // Add second citation, remove first, and submit
  const proseEl2 = doc.querySelector('.lh-turn-prose[data-lh-msg-id="m2"]');
  win.getSelection = () => ({
    toString: () => "Consider the",
    anchorNode: proseEl2.firstChild || proseEl2,
    rangeCount: 0
  });
  proseEl2.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true, clientX: 60, clientY: 90 }));
  await flush(2);
  doc.querySelector('#lhSelPopover [data-lh-action="cite-selection"]').click();
  await flush(4);
  assert.equal(doc.querySelectorAll(".lh-dock .lh-cite-chip").length, 2);

  doc.querySelector('.lh-dock [data-lh-action="remove-cite-chip"]').click();
  await flush(4);
  chips = doc.querySelectorAll(".lh-dock .lh-cite-chip");
  assert.equal(chips.length, 1);
  assert.ok(chips[0].textContent.includes("Consider the"));

  const ans = doc.getElementById("lhDockAnswer");
  ans.value = "Because every nonempty subset of N has a least element.";
  ans.dispatchEvent(new win.Event("input", { bubbles: true }));
  doc.querySelector('[data-lh-action="submit-answer"]').click();
  await flush(4);

  assert.equal(LH.agent._submits.length, 1);
  assert.equal(LH.agent._submits[0].ans.citations.length, 1);
  assert.equal(LH.agent._submits[0].ans.citations[0].quote, "Consider the");
  win.close();
});

H.test("7. Collapsible dock shows Thinking-while-reading synced with draft.thinking & expands on Enter", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Collapse Dock" });
  chat.pending = { kind: "check", toolCallId: "tc_col", toolName: "lh_pose_check", payload: { format: "free", prompt: "Q" }, answeredOnce: false };
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  doc.querySelector('[data-lh-action="toggle-dock-collapse"]').click();
  await flush(4);
  assert.ok(doc.querySelector(".lh-dock.is-collapsed"), "dock enters collapsed state");
  const readThink = doc.getElementById("lhDockThinking");
  assert.ok(readThink && readThink.classList.contains("lh-reading-think"), "reading-think textarea rendered when collapsed");

  readThink.value = "Draft thought while reading";
  readThink.dispatchEvent(new win.Event("input", { bubbles: true }));

  doc.body.focus();
  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  await flush(4);
  assert.equal(doc.querySelector(".lh-dock.is-collapsed"), null, "Enter expands collapsed dock");
  assert.equal(doc.getElementById("lhDockThinking").value, "Draft thought while reading", "draft.thinking preserved across collapse/expand");
  win.close();
});

H.test("8. Dock keyboard walk: ArrowUp/Down walks choices+IDK without wrap, Space selects, ArrowLeft/Right adjusts confidence, Tab jumps to think box", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Kbd Walk" });
  chat.pending = {
    kind: "probe",
    toolCallId: "tc_walk",
    toolName: "lh_pose_probe",
    payload: { concept: "c", format: "mcq", prompt: "P", options: ["One", "Two"] },
    answeredOnce: false
  };
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  const firstRadio = doc.querySelector('.lh-dock input[name="lhDockMcq"]');
  firstRadio.focus();
  firstRadio.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
  await flush(2);
  let rows = Array.from(doc.querySelectorAll(".lh-mcq-option, .lh-mcq-idk-row"));
  assert.equal(rows.length, 3, "2 options + 1 IDK row");
  assert.ok(rows[1].classList.contains("is-walked"), "walked to second option");

  doc.activeElement.dispatchEvent(new win.KeyboardEvent("keydown", { key: " ", bubbles: true }));
  await flush(2);
  assert.equal(rows[1].querySelector("input").checked, true, "Space selects walked radio option");

  // ArrowDown to IDK row and another ArrowDown does NOT wrap
  doc.activeElement.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
  assert.ok(rows[2].classList.contains("is-walked"));
  doc.activeElement.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
  assert.ok(rows[2].classList.contains("is-walked"), "stops at end without wrapping");

  // ArrowRight adjusts confidence by +10
  doc.activeElement.dispatchEvent(new win.KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
  assert.equal(doc.getElementById("lhDockConfidence").value, "60");
  assert.ok(doc.getElementById("lhDockConfLabel").textContent.includes("60%"));

  // Tab jumps to #lhDockThinking
  doc.activeElement.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
  assert.equal(doc.activeElement.id, "lhDockThinking", "Tab from choice row focuses #lhDockThinking");
  win.close();
});

H.test("9. Practice Pause renders Next Problem button and triggers agent.nextProblem on click or Enter", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  const LH = win.LearnHarness;

  const pChat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "practice", goal: "Practice Pause" });
  pChat.pending = null;
  pChat.messages = [
    { id: "m1", role: "user", content: "start", display: "kickoff", createdAt: 1 },
    {
      id: "m2",
      role: "assistant",
      agentRole: "practitioner",
      content: "Done!",
      toolCalls: [{ id: "tc_c", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "Good", recallCue: "Cue", solution: "Sol" } }],
      createdAt: 2
    }
  ];
  await LH.store.saveChat(pChat);

  win.location.hash = "#/j1ac/harness-practice";
  await flush(10);
  LH.ui.selectPracticeChat("j1ac", pChat.id);
  await flush(6);

  const nextBtn = doc.querySelector('[data-lh-action="next-problem"]');
  assert.ok(nextBtn, "Practice pause renders Next Problem button");
  nextBtn.click();
  await flush(4);
  assert.deepEqual(Array.from(LH.agent._nextCalls), [pChat.id]);

  // Plain Enter outside inputs also triggers next-problem
  doc.body.focus();
  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  await flush(4);
  assert.deepEqual(Array.from(LH.agent._nextCalls), [pChat.id, pChat.id]);
  win.close();
});

H.test("10. Context & cache stats bar + popover and compaction-cut divider preserve full message history", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window({ withView: true });
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Stats & Cut" });
  chat.summary = "Earlier discussion about divisibility.";
  chat.summaryThroughId = "m2";
  chat.usage = {
    prompt: 1000,
    completion: 240,
    cacheRead: 600,
    cacheWrite: 100,
    calls: 3,
    lastContextTokens: 1240
  };
  chat.messages = [
    { id: "m1", role: "user", content: "Goal", display: "kickoff", createdAt: 1 },
    { id: "m2", role: "assistant", agentRole: "prober", content: "OLD_HISTORY_VISIBLE", createdAt: 2 },
    { id: "m3", role: "assistant", agentRole: "teacher", content: "NEW_STEP_VISIBLE", createdAt: 3 }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  // Compaction cut rendered AND old history remains visible
  const cut = doc.querySelector("details.lh-compaction-cut");
  assert.ok(cut, "compaction-cut details rendered");
  assert.ok(cut.textContent.includes("Earlier discussion about divisibility"));
  const streamText = doc.querySelector(`[data-lh-stream="${chat.id}"]`).textContent;
  assert.ok(streamText.includes("OLD_HISTORY_VISIBLE"), "old messages before cut remain visible");
  assert.ok(streamText.includes("NEW_STEP_VISIBLE"));

  // Stats bar + popover
  const statsBar = doc.querySelector(".lh-stats-bar");
  assert.ok(statsBar && statsBar.textContent.includes("1,240"), "stats bar shows context usage");
  assert.ok(statsBar.textContent.includes("60%"), "stats bar shows cache hit percentage");
  assert.equal(doc.querySelector(".lh-stats-popover"), null);

  doc.querySelector('[data-lh-action="toggle-session-stats"]').click();
  await flush(4);
  const pop = doc.querySelector(".lh-stats-popover");
  assert.ok(pop && pop.textContent.includes("600"), "stats popover expands with cache read details");
  win.close();
});

H.test("the stats bar distinguishes legacy missing usage, local estimates and a later exact context", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  try {
    const { store, ui } = win.LearnHarness;
    const chat = await store.createChat({ courseId: "j1ac", kind: "teach", goal: "统计" });
    chat.usage.calls = 2;
    await store.saveChat(chat);
    win.location.hash = "#/j1ac/harness";
    await flush(10);
    ui.selectChat("j1ac", chat.id);
    await flush();
    const bar = () => doc.querySelector(".lh-stats-bar").textContent;
    assert.match(bar(), /未记录/);
    assert.match(bar(), /— \//);
    chat.usage = store.addModelUsage(chat.usage, { prompt: 81, completion: 12, estimated: true, contextEstimated: true }, true);
    await store.saveChat(chat);
    await flush();
    assert.match(bar(), /≈93/);
    assert.match(bar(), /含估算/);
    assert.match(bar(), /历史用量不全/);
    chat.usage = store.addModelUsage(chat.usage, { prompt: 104, completion: 18 }, true);
    await store.saveChat(chat);
    await flush();
    assert.match(bar(), /122/);
    assert.doesNotMatch(bar(), /≈/);
    assert.match(bar(), /185/);
    assert.match(bar(), /含估算/);
    await store.updateSettings({ contextBudget: 100000 });
    await flush();
    assert.match(bar(), /<1%/);
  } finally {
    win.close();
  }
});

H.test("11. Monograph stream: reasoning-first, continuation divider, inline plan + zoom modal (no duplicate SVG graph nodes), Braille spinner, code copy", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window({ withView: true });
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Monograph" });
  chat.phase = "teach";
  chat.plan = {
    goalTitle: "G",
    nodes: [
      { id: "n1", title: "Step 1", deps: [] },
      { id: "n2", title: "Step 2", deps: ["n1"] }
    ]
  };
  chat.messages = [
    { id: "m1", role: "user", content: "Goal", display: "kickoff", createdAt: 1 },
    {
      id: "m2",
      role: "assistant",
      agentRole: "teacher",
      reasoning: "First think",
      content: "```c\nint x = 1;\n```",
      toolCalls: [{ id: "tc_p", name: "lh_plan_init", arguments: chat.plan }],
      createdAt: 2
    },
    { id: "m3", role: "assistant", agentRole: "teacher", content: "Continuation step", createdAt: 3 }
  ];
  await LH.store.saveChat(chat);
  LH.agent.setRunning(chat.id, true);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  // Reasoning-first
  const thinkEl = doc.querySelector(".lh-think-details");
  const proseEl = doc.querySelector('.lh-turn-prose[data-lh-msg-id="m2"]');
  assert.ok((thinkEl.compareDocumentPosition(proseEl) & win.Node.DOCUMENT_POSITION_FOLLOWING) !== 0, "thinking details precedes prose");

  // Continuation divider + is-continuation
  assert.ok(doc.querySelector(".lh-step-divider"), "step divider between consecutive assistant steps");
  assert.ok(doc.querySelector('.lh-turn-entry.is-continuation .lh-turn-prose[data-lh-msg-id="m3"]'), "second step has is-continuation");

  // Inline plan block + exact graph node count inside #mainContent
  assert.ok(doc.querySelector(".lh-inline-plan"), "inline plan block rendered");
  assert.equal(doc.getElementById("mainContent").querySelectorAll("svg g.lh-graph-node").length, 2, "mainContent keeps exactly plan.nodes.length SVG graph nodes");

  // Zoom map modal opens
  doc.querySelector('.lh-inline-plan [data-lh-action="open-map-zoom"]').click();
  await flush(4);
  assert.ok(doc.getElementById("lhMapZoomBackdrop").classList.contains("open"), "zoom map modal opens");
  doc.querySelector('[data-lh-action="close-map-zoom"]').click();
  await flush(4);

  // Braille spinner & code copy button
  assert.ok(doc.querySelector(".lh-running-bar .lh-braille-spinner"), "Braille spinner rendered when running");
  assert.ok(doc.querySelector('.lh-stream-col pre [data-lh-action="copy-code"]'), "hover copy button attached to code block");
  win.close();
});

H.test("12. Side panel: 8-direction resize handles persist dimensions & 'Go to current step ->' switches to latest assistant thread", async () => {
  if (!jsdom) return;
  const ls = H.createStorage();
  const { win, doc } = await bootPhase4Window({ localStorage: ls });
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Side Resize & Goto" });
  chat.messages = [
    { id: "m1", role: "user", content: "Goal", display: "kickoff", createdAt: 1 },
    { id: "m2", role: "assistant", agentRole: "prober", content: "Older step", createdAt: 2 },
    { id: "m3", role: "assistant", agentRole: "teacher", content: "Latest step", createdAt: 3 }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  // Open side thread on older step m2
  doc.querySelector('[data-lh-action="open-step-side"][data-lh-msg-id="m2"]').click();
  await flush(4);

  const panel = doc.getElementById("lhSidePanel");
  assert.ok(panel && panel.classList.contains("open"));
  assert.equal(panel.querySelectorAll(".lh-side-resize[data-lh-resize]").length, 8, "all 8 resize handles rendered");

  // Simulate SE drag resize
  panel.getBoundingClientRect = () => ({ left: 100, top: 100, right: 500, bottom: 600, width: 400, height: 500 });
  const se = panel.querySelector('[data-lh-resize="se"]');
  se.dispatchEvent(new win.MouseEvent("mousedown", { bubbles: true, clientX: 500, clientY: 600 }));
  doc.dispatchEvent(new win.MouseEvent("mousemove", { bubbles: true, clientX: 560, clientY: 640 }));
  doc.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true }));
  await flush(2);
  assert.equal(panel.style.width, "460px");
  assert.equal(panel.style.height, "540px");

  // "Go to current step ->" button shown because m2 !== m3
  const gotoBtn = panel.querySelector('[data-lh-action="side-goto-current"]');
  assert.ok(gotoBtn && gotoBtn.textContent.includes("回到当前步"), "Go to current step button rendered on older thread");
  gotoBtn.click();
  await flush(4);

  // After switching to m3, button disappears and resized dimensions persist!
  assert.equal(panel.querySelector('[data-lh-action="side-goto-current"]'), null, "button hidden on latest step thread");
  assert.equal(panel.style.width, "460px", "floating width persisted across thread switch");
  assert.equal(panel.style.height, "540px", "floating height persisted across thread switch");
  LH.ui.closeSidePanel();
  win.close();
});

H.test("13. Collapsible sessions rail & plan panel toggles work in workbench", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Rail Toggle" });
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  doc.querySelector('[data-lh-action="toggle-sessions-rail"]').click();
  await flush(2);
  assert.ok(doc.querySelector(".lh-workbench.sessions-collapsed"));

  doc.querySelector('[data-lh-action="toggle-plan-panel"]').click();
  await flush(2);
  assert.ok(doc.querySelector(".lh-split.plan-collapsed"));
  win.close();
});

H.test("14. LH.graphUi delegation & harness.css Phase 4 invariants", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window({ withGraphUi: true });
  await win.CourseHub.loadCourse("j1ac");

  win.location.hash = "#/j1ac/harness-graph";
  await flush(12);

  assert.ok(doc.querySelector(".lh-graph-toolbar"), "graph_ui.js toolbar rendered via UI hook");
  assert.ok(doc.getElementById("lhGraphSearchInput"), "graph_ui.js search input rendered");

  // Mod+F in harness-graph focuses #lhGraphSearchInput
  doc.body.focus();
  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "f", ctrlKey: true, bubbles: true }));
  await flush(2);
  assert.equal(doc.activeElement.id, "lhGraphSearchInput");

  // CSS invariants
  const css = readText("assets/harness/harness.css");
  assert.equal(/color:\s*(?:#fff\b|#ffffff\b|white\b)/i.test(css), false, "no hardcoded white text color");
  assert.equal(/fonts\.googleapis|cdn\.jsdelivr|unpkg\.com/i.test(css), false, "no external CDN URLs");
  assert.ok(css.includes("@keyframes lhBrailleSpin"), "Braille spinner keyframes present");
  assert.ok(css.includes(".lh-side-resize"), "8-dir resize styles present");
  assert.ok(css.includes(".lh-compaction-cut"), "compaction cut styles present");
  win.close();
});

H.test("15. Mobile workbench right rail defaults collapsed, opens as slide-over drawer with scroll lock, closes on backdrop/Esc/select", async () => {
  if (!jsdom) return;
  const ls = H.createStorage();
  const { win, doc } = await bootPhase4Window({ localStorage: ls });
  Object.defineProperty(win, "innerWidth", { value: 375, configurable: true });
  Object.defineProperty(win, "innerHeight", { value: 812, configurable: true });
  const LH = win.LearnHarness;

  const c1 = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Mobile Session 1" });
  const c2 = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Mobile Session 2" });
  await LH.store.saveChat(c1);
  await LH.store.saveChat(c2);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", c1.id);
  await flush(6);

  // Collapsed by default on mobile without mutating desktop preference
  assert.equal(doc.querySelector(".lh-workbench-2col.mobile-rail-open"), null, "mobile rail defaults collapsed");
  assert.equal(doc.body.classList.contains("lh-mobile-scroll-lock"), false, "body scroll unlocked initially");

  // Open mobile rail drawer
  const toggleBtn = doc.querySelector('.lh-session-bar [data-lh-action="toggle-wb-rail"]');
  assert.ok(toggleBtn, "rail toggle button rendered in session bar");
  assert.equal(toggleBtn.getAttribute("aria-expanded"), "false");
  toggleBtn.click();
  await flush(4);

  assert.ok(doc.querySelector(".lh-workbench-2col.mobile-rail-open"), "mobile rail drawer opens");
  assert.ok(doc.querySelector(".lh-wb-rail.mobile-open"), "rail has mobile-open class");
  assert.ok(doc.querySelector(".lh-wb-rail-backdrop.open"), "rail backdrop opens");
  assert.equal(doc.body.classList.contains("lh-mobile-scroll-lock"), true, "body scroll locked while mobile drawer open");
  assert.equal(ls.getItem("lh:wb_rail_collapsed"), null, "mobile drawer toggle must not overwrite desktop lh:wb_rail_collapsed");

  // Backdrop click closes drawer and unlocks scroll
  doc.querySelector(".lh-wb-rail-backdrop").click();
  await flush(4);
  assert.equal(doc.querySelector(".lh-workbench-2col.mobile-rail-open"), null, "backdrop closes mobile drawer");
  assert.equal(doc.body.classList.contains("lh-mobile-scroll-lock"), false, "body scroll unlocked on backdrop close");

  // Re-open and close with Escape
  doc.querySelector('.lh-session-bar [data-lh-action="toggle-wb-rail"]').click();
  await flush(4);
  assert.ok(doc.querySelector(".lh-workbench-2col.mobile-rail-open"));
  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await flush(4);
  assert.equal(doc.querySelector(".lh-workbench-2col.mobile-rail-open"), null, "Escape closes mobile drawer");
  assert.equal(doc.body.classList.contains("lh-mobile-scroll-lock"), false);

  // Re-open and select another chat -> auto-closes drawer
  doc.querySelector('.lh-session-bar [data-lh-action="toggle-wb-rail"]').click();
  await flush(4);
  const c2Btn = doc.querySelector(`.lh-session-select[data-lh-chat-id="${c2.id}"]`);
  assert.ok(c2Btn, "second session listed in drawer");
  c2Btn.click();
  await flush(4);
  assert.equal(doc.querySelector(".lh-workbench-2col.mobile-rail-open"), null, "selecting a chat closes mobile drawer");
  assert.ok(doc.querySelector(".lh-goal-heading").textContent.includes("Mobile Session 2"));
  win.close();
});

H.test("16. Mobile floating side companion sheet renders backdrop, locks scroll, and dismisses on backdrop tap", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  Object.defineProperty(win, "innerWidth", { value: 375, configurable: true });
  Object.defineProperty(win, "innerHeight", { value: 812, configurable: true });
  const LH = win.LearnHarness;

  LH.ui.openSidePanel({
    threadKey: "mobile_card_1",
    chatId: null,
    courseId: "j1ac",
    chapterKey: "ch1",
    title: "Mobile Side Sheet",
    visibleText: "Test context",
    quote: ""
  });
  await flush(4);

  const panel = doc.getElementById("lhSidePanel");
  const bd = doc.getElementById("lhSideBackdrop");
  assert.ok(panel && panel.classList.contains("open"), "side panel opens");
  assert.ok(bd && bd.classList.contains("open"), "side backdrop opens on mobile");
  assert.equal(doc.body.classList.contains("lh-mobile-scroll-lock"), true, "body scroll locked while side sheet open on mobile");
  assert.ok(panel.querySelector(".lh-side-close-btn"), "dedicated mobile close button class present");

  bd.click();
  await flush(4);
  assert.equal(panel.classList.contains("open"), false, "backdrop tap closes side sheet");
  assert.equal(bd.classList.contains("open"), false, "backdrop closes");
  assert.equal(doc.body.classList.contains("lh-mobile-scroll-lock"), false, "scroll lock released");
  win.close();
});

H.test("17. Settings modal shows localhost + LAN gateway hint and optional read-only LAN Access URL pill in proxy mode", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window();
  const LH = win.LearnHarness;

  // Direct mode: shows localhost + LAN hint, silently omits LAN URL pill
  LH.ui.openSettings();
  await flush(4);
  const directText = doc.getElementById("lhModalBody").textContent;
  assert.ok(directText.includes("http://127.0.0.1:8765"), "gateway hint mentions localhost URL");
  assert.ok(directText.includes("http://<LAN-IP>:8765"), "gateway hint mentions LAN IP URL");
  assert.equal(doc.querySelector(".lh-lan-info-box"), null, "no LAN URL pill in direct/offline mode");
  LH.ui.closeSettings();

  // Proxy mode with /api/network-info available via store.fetchNetworkInfo
  LH.store.isProxyMode = () => true;
  LH.store.fetchNetworkInfo = async () => ({
    ok: true,
    mode: "lan",
    port: 8765,
    localUrl: "http://127.0.0.1:8765",
    lanUrls: ["http://192.168.6.134:8765"],
    primaryLanUrl: "http://192.168.6.134:8765"
  });
  LH.ui.openSettings();
  await flush(8);

  const lanBox = doc.querySelector(".lh-lan-info-box");
  assert.ok(lanBox, "LAN Access URL box rendered in proxy mode when network-info returns lanUrls");
  assert.ok(lanBox.textContent.includes("http://192.168.6.134:8765"), "LAN URL displayed in pill");
  const copyBtn = lanBox.querySelector('[data-lh-action="copy-lan-url"]');
  assert.ok(copyBtn && copyBtn.getAttribute("data-lh-url") === "http://192.168.6.134:8765", "copy LAN URL button present");
  LH.ui.closeSettings();
  win.close();
});

H.test("18. Touch-friendly Knowledge Graph: single-finger pan, two-finger pinch-to-zoom, and tap junction banner", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase4Window({ withGraphUi: true });
  await win.CourseHub.loadCourse("j1ac");
  win.location.hash = "#/j1ac/harness-graph";
  await flush(12);

  const wrap = doc.querySelector(".lh-course-svg-wrap");
  assert.ok(wrap, "course graph canvas rendered");
  wrap.scrollLeft = 100;
  wrap.scrollTop = 90;

  function makeTouchEvent(type, touches) {
    const ev = new win.Event(type, { bubbles: true, cancelable: true });
    ev.touches = touches;
    return ev;
  }

  // Single-finger drag to pan
  wrap.dispatchEvent(makeTouchEvent("touchstart", [{ clientX: 200, clientY: 200 }]));
  wrap.dispatchEvent(makeTouchEvent("touchmove", [{ clientX: 150, clientY: 160 }]));
  assert.ok(wrap.classList.contains("is-panning"), "single-finger drag sets is-panning");
  assert.equal(wrap.scrollLeft, 150, "touch pan updates scrollLeft");
  assert.equal(wrap.scrollTop, 130, "touch pan updates scrollTop");
  wrap.dispatchEvent(makeTouchEvent("touchend", []));
  assert.equal(wrap.classList.contains("is-panning"), false, "touchend clears is-panning");

  // Two-finger pinch-out zooms in
  const svg = wrap.querySelector("svg");
  const wBefore = Number(svg.getAttribute("width"));
  wrap.dispatchEvent(
    makeTouchEvent("touchstart", [
      { clientX: 100, clientY: 100 },
      { clientX: 200, clientY: 100 }
    ])
  );
  wrap.dispatchEvent(
    makeTouchEvent("touchmove", [
      { clientX: 80, clientY: 100 },
      { clientX: 240, clientY: 100 }
    ])
  );
  const wAfterPinchOut = Number(svg.getAttribute("width"));
  assert.ok(wAfterPinchOut > wBefore, "two-finger pinch-out increases SVG display width");
  wrap.dispatchEvent(makeTouchEvent("touchend", []));

  // Tap junction circle opens docked junction banner inside .lh-graph-pane
  const junc = doc.querySelector('.lh-graph-junction[data-lh-action="graph-inspect-junction"]');
  assert.ok(junc, "hyperedge junction is interactive for touch tap");
  junc.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
  await flush(4);
  const banner = doc.querySelector(".lh-graph-pane .lh-graph-junction-banner");
  assert.ok(banner && !banner.hidden && banner.textContent.trim().length > 0, "tapping junction displays docked banner");
  banner.querySelector('[data-lh-action="graph-close-junction-banner"]').click();
  await flush(2);
  assert.equal(banner.hidden, true, "closing junction banner hides it");
  win.close();
});

H.test("19. Mobile & DESIGN.md compliance invariants across harness.css, graph_ui.js, and ui.js", () => {
  const css = readText("assets/harness/harness.css");
  const graphJs = readText("assets/harness/graph_ui.js");
  const uiJs = H.readUiSource();

  // Mobile layout, touch target, safe-area & iOS zoom invariants
  assert.ok(css.includes("100dvh"), "uses 100dvh viewport height");
  assert.ok(css.includes("90dvh"), "mobile side sheet uses 90dvh");
  assert.ok(css.includes("92dvh"), "mobile modal sheet uses 92dvh");
  assert.ok(css.includes("env(safe-area-inset-bottom"), "uses safe-area-inset-bottom");
  assert.ok(css.includes("touch-action: none"), "graph canvas disables browser touch hijack");
  assert.ok(css.includes("min-height: 44px"), "enforces 44px mobile touch targets");
  assert.ok(css.includes("font-size: 16px"), "enforces 16px inputs on mobile to prevent iOS zoom");

  // DESIGN.md banned rules
  const bannedFontsRe = /\b(?:Inter|Georgia|Cambria|Times New Roman|Garamond|Palatino)\b/i;
  assert.equal(bannedFontsRe.test(css), false, "zero banned fonts in harness.css");
  assert.equal(bannedFontsRe.test(graphJs), false, "zero banned fonts in graph_ui.js");
  assert.equal(/#000000\b|#000\b|rgba\(\s*0\s*,\s*0\s*,\s*0\b/i.test(css), false, "zero pure black in harness.css");
  assert.equal(/#000000\b|#000\b|rgba\(\s*0\s*,\s*0\s*,\s*0\b/i.test(graphJs), false, "zero pure black in graph_ui.js");
  assert.equal(/#000000\b/i.test(uiJs), false, "zero #000000 in ui.js");
  const emojiRe = /\p{Emoji_Presentation}/u;
  assert.equal(emojiRe.test(css), false, "zero pictographic emojis in harness.css");
  assert.equal(emojiRe.test(graphJs), false, "zero pictographic emojis in graph_ui.js");
  assert.equal(emojiRe.test(uiJs), false, "zero pictographic emojis in ui.js");
});

H.run();

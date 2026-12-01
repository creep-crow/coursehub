/* Phase 3 tests for LH.citations + UI integration (citations, jump, lh_verify card, proxy/sandbox settings) */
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
    async submitAnswer(chatId) {
      return window.LearnHarness.store.getChat(chatId);
    },
    async sendMessage(chatId) {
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
    async askSide({ threadKey, courseId, chapterKey, title, visibleText, quote, question }) {
      this._lastSide = { threadKey, courseId, chapterKey, title, visibleText, quote, question };
      return { key: threadKey, courseId, chapterKey, title, messages: [{ id: "s1", role: "user", content: question }] };
    },
    abortSide() {},
    deriveNodeStatus(chat) {
      const map = {};
      ((chat && chat.plan && chat.plan.nodes) || []).forEach((n, i) => {
        map[n.id] = i === 0 ? "current" : "pending";
      });
      return map;
    },
    buildWireMessages() {
      return [];
    }
  };
}

async function bootPhase3Window(opts) {
  const o = opts || {};
  const { JSDOM } = jsdom;
  const cleanHtml = stripHtmlAssets(readText("index.html"));
  const dom = new JSDOM(cleanHtml, {
    url: o.url || "https://coursehub.local/",
    runScripts: "outside-only",
    pretendToBeVisual: true
  });
  const win = dom.window;

  Object.defineProperty(win, "localStorage", { value: o.localStorage || H.createStorage(), configurable: true });
  Object.defineProperty(win, "sessionStorage", { value: o.sessionStorage || H.createStorage(), configurable: true });
  Object.defineProperty(win, "indexedDB", { value: undefined, configurable: true });
  if (o.fetch) win.fetch = o.fetch;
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
  win.CourseHub.configure({
    courses: o.courses || ["courses/j1ac/", "courses/c-lang/"]
  });
  win.eval(readText("assets/core/app.js"));

  for (const mod of ["prompts", "sanitize", "citations", "store", "llm"]) {
    win.eval(readText(`assets/harness/${mod}.js`));
  }

  if (o.useStubAgent) {
    win.eval(`window.LearnHarness.agent = (${createAgentStub.toString()})();`);
  } else {
    win.eval(readText("assets/harness/agent.js"));
  }

  win.eval(`
    (function () {
      const ag = window.LearnHarness.agent;
      const origSub = ag.subscribe.bind(ag);
      const captured = [];
      ag.subscribe = function (fn) {
        captured.push(fn);
        return origSub(fn);
      };
      window.__emitAgentEvent = function (ev) {
        captured.forEach((fn) => fn(ev));
      };
    })();
  `);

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

H.test("1. Unloaded course returns null index, status='unloaded', never falsely flags unverified", async () => {
  if (!jsdom) return;
  const { win } = await bootPhase3Window({ useStubAgent: true });
  const C = win.LearnHarness.citations;

  // j1ac is registered in manifest but not lazy-loaded yet
  assert.equal(C.buildCourseIndex("j1ac"), null, "unloaded course buildCourseIndex must return null");
  assert.equal(C.validateRef("j1ac", "j1ac-ch5-q999").status, "unloaded");
  assert.equal(C.validateRef("j1ac", "Lemma 5.99").status, "unloaded");

  const input = "<p>参见 j1ac-ch5-q999 和 Lemma 5.99 与 定理 9.99。</p>";
  const annotated = C.annotateHtml(input, "j1ac");
  assert.equal(annotated, input, "unloaded course must leave HTML untouched without false unverified badge");
  win.close();
});

H.test("2. validateRef verifies real j1ac concept, lecture, practice, pastExam & numbered items", async () => {
  if (!jsdom) return;
  const { win } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("j1ac");
  const C = win.LearnHarness.citations;

  const idx = C.buildCourseIndex("j1ac");
  assert.ok(idx && idx.hasNumberedItems === true, "j1ac index built with hasNumberedItems=true");

  const rConcept = C.validateRef("j1ac", "j1ac:ch5:02cf69b1");
  assert.equal(rConcept.status, "verified");
  assert.equal(rConcept.kind, "concept");
  assert.equal(rConcept.target.chapterKey, "ch5");

  const rLecAlias = C.validateRef("j1ac", "j1ac-ch6-ex2");
  assert.equal(rLecAlias.status, "verified");
  assert.equal(rLecAlias.kind, "lecture");
  assert.equal(rLecAlias.target.id, "ch6-ex2");
  assert.equal(rLecAlias.target.chapterKey, "ch6");

  const rPrac = C.validateRef("j1ac", "q-ch5-1");
  assert.equal(rPrac.status, "verified");
  assert.equal(rPrac.kind, "practice");
  assert.equal(rPrac.target.chapterKey, "ch5");

  const rExam = C.validateRef("j1ac", "j1ac:exam:2025-26:Question 1 (a)–(d)");
  assert.equal(rExam.status, "verified");
  assert.equal(rExam.kind, "pastExam");

  const rLem = C.validateRef("j1ac", "Lemma 5.19");
  assert.equal(rLem.status, "verified");
  assert.equal(rLem.target.chapterKey, "ch5");

  const rThm = C.validateRef("j1ac", "Theorem 6.19");
  assert.equal(rThm.status, "verified");
  assert.equal(rThm.target.chapterKey, "ch6");

  const rZhThm = C.validateRef("j1ac", "定理 6.19");
  assert.equal(rZhThm.status, "verified");
  assert.equal(rZhThm.target.chapterKey, "ch6");
  win.close();
});

H.test("3. validateRef detects fabricated IDs/numbers as unverified and plain text as plain", async () => {
  if (!jsdom) return;
  const { win } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("j1ac");
  const C = win.LearnHarness.citations;

  assert.equal(C.validateRef("j1ac", "j1ac-ch5-q999").status, "unverified");
  assert.equal(C.validateRef("j1ac", "j1ac:ch5:deadbeef").status, "unverified");
  assert.equal(C.validateRef("j1ac", "Lemma 5.99").status, "unverified");
  assert.equal(C.validateRef("j1ac", "定理 9.99").status, "unverified");
  assert.equal(C.validateRef("j1ac", "Section 5.4").status, "plain");
  assert.equal(C.validateRef("j1ac", "普通中文概念").status, "plain");
  win.close();
});

H.test("4. annotateHtml marks verified tokens with .lh-cite-ok and fabricated ones with .lh-cite-unverified", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("j1ac");
  const LH = win.LearnHarness;

  const mdText = [
    "请复习 j1ac-ch6-ex2、q-ch5-1、j1ac:ch5:02cf69b1，以及 Lemma 5.19 和 Theorem 6.19。",
    "警惕编造的 j1ac-ch5-q999、Lemma 5.99 与 定理 9.99。"
  ].join("\n\n");

  const safeHtml = LH.sanitize.renderMarkdown(mdText);
  const annotated = LH.citations.annotateHtml(safeHtml, "j1ac");

  const host = doc.createElement("div");
  host.innerHTML = annotated;

  const okTexts = Array.from(host.querySelectorAll(".lh-cite-ok")).map((el) => el.textContent);
  for (const expected of ["j1ac-ch6-ex2", "q-ch5-1", "j1ac:ch5:02cf69b1", "Lemma 5.19", "Theorem 6.19"]) {
    assert.ok(okTexts.some((t) => t.includes(expected)), `expected .lh-cite-ok for ${expected}`);
  }
  assert.ok(
    host.querySelectorAll('button.lh-cite-ok[data-lh-action="jump-cite"][data-lh-cite]').length === 5,
    "all 5 verified items are clickable jump-cite buttons"
  );

  const unvEls = Array.from(host.querySelectorAll(".lh-cite-unverified"));
  assert.equal(unvEls.length, 3, "3 fabricated citations marked unverified");
  for (const expected of ["j1ac-ch5-q999", "Lemma 5.99", "定理 9.99"]) {
    const match = unvEls.find((el) => el.textContent.includes(expected));
    assert.ok(match && match.textContent.includes("未核实"), `expected unverified badge for ${expected}`);
  }
  win.close();
});

H.test("5. annotateHtml never mutates code, pre, a, button, tag attributes, or KaTeX math spans", async () => {
  if (!jsdom) return;
  const { win } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("j1ac");
  const LH = win.LearnHarness;

  const html = [
    `<p data-cite="Lemma 5.99" title="j1ac-ch5-q999">`,
    `<code>Lemma 5.99</code> `,
    `<a href="https://example.com/j1ac-ch5-q999">Lemma 5.99</a> `,
    `<button type="button">q-ch5-1</button> `,
    `$Lemma 5.99$ $$定理 9.99$$ \\(Lemma 5.99\\) \\[j1ac-ch5-q999\\]`,
    `</p>`,
    `<pre class="lh-code"><code>q-ch5-1 and Lemma 5.99</code></pre>`
  ].join("");

  const out = LH.citations.annotateHtml(html, "j1ac");
  assert.equal(out, html, "protected elements, attributes, and math delimiters must remain byte-for-byte intact");
  win.close();
});

H.test("6. Non-numbered course (c-lang) verifies IDs without false numbered-item badges", async () => {
  if (!jsdom) return;
  const { win } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("c-lang");
  const C = win.LearnHarness.citations;

  const idx = C.buildCourseIndex("c-lang");
  assert.ok(idx && idx.hasNumberedItems === false, "c-lang does not use formal numbered theorems");
  assert.equal(C.validateRef("c-lang", "c-lang-ch1-q1").status, "verified");
  assert.equal(C.validateRef("c-lang", "c-ch1-ex1").status, "verified");
  assert.equal(C.validateRef("c-lang", "c-lang-ch99-q999").status, "unverified");
  assert.equal(C.validateRef("c-lang", "Theorem 5.99").status, "plain");

  const out = C.annotateHtml("<p>参见 c-lang-ch1-q1 与 Theorem 5.99。</p>", "c-lang");
  assert.ok(out.includes("lh-cite-ok"), "c-lang real ID verified");
  assert.ok(!out.includes("lh-cite-unverified"), "Theorem 5.99 must not be flagged unverified in c-lang");
  win.close();
});

H.test("7. Clicking .lh-cite-ok for practice q-ch5-1 jumps to ch5 practice tab and flashes #card-q-ch5-1", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("j1ac");
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Jump Practice" });
  chat.messages = [
    { id: "m1", role: "user", content: "Jump Practice", display: "kickoff", createdAt: 1 },
    { id: "m2", role: "assistant", agentRole: "teacher", content: "请看练习题 q-ch5-1 。", createdAt: 2 }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(12);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  let scrolledTarget = null;
  win.HTMLElement.prototype.scrollIntoView = function () {
    scrolledTarget = this;
  };

  const citeBtn = doc.querySelector('.lh-turn-prose button.lh-cite-ok[data-lh-action="jump-cite"]');
  assert.ok(citeBtn, "assistant message renders clickable .lh-cite-ok button");
  citeBtn.click();
  await flush(18);

  const st = win.APP.state();
  assert.equal(st.courseId, "j1ac");
  assert.equal(st.currentView, "ch5", "navigated to ch5");
  assert.equal(st.currentChapterTab, "practice", "switched to practice tab");

  const card = doc.getElementById("card-q-ch5-1");
  assert.ok(card, "#card-q-ch5-1 rendered");
  assert.ok(card.classList.contains("lh-cite-flash"), "target card receives .lh-cite-flash highlight");
  assert.equal(scrolledTarget, card, "scrollIntoView called on target card");
  win.close();
});

H.test("8. Clicking .lh-cite-ok for j1ac-ch6-ex2 and j1ac:ch5:02cf69b1 switches tabs and flashes cards", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("j1ac");
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Jump Lec & Concept" });
  chat.messages = [
    { id: "m1", role: "user", content: "Jump", display: "kickoff", createdAt: 1 },
    {
      id: "m2",
      role: "assistant",
      agentRole: "teacher",
      content: "先看 j1ac-ch6-ex2 ，再看 j1ac:ch5:02cf69b1 。",
      createdAt: 2
    }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(12);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  const citeBtns = doc.querySelectorAll('.lh-turn-prose button.lh-cite-ok[data-lh-action="jump-cite"]');
  assert.equal(citeBtns.length, 2);

  citeBtns[0].click();
  await flush(18);
  assert.equal(win.APP.state().currentView, "ch6");
  assert.equal(win.APP.state().currentChapterTab, "exercises");
  const lecSlot = doc.querySelector('[data-lh-card-id="ch6-ex2"]');
  assert.ok(lecSlot && lecSlot.closest(".question-card").classList.contains("lh-cite-flash"), "ch6-ex2 card highlighted");

  // Jump back to workbench and click concept card citation
  win.APP.navigate("harness");
  await flush(12);
  const conceptBtn = doc.querySelectorAll('.lh-turn-prose button.lh-cite-ok[data-lh-action="jump-cite"]')[1];
  conceptBtn.click();
  await flush(18);
  assert.equal(win.APP.state().currentView, "ch5");
  assert.equal(win.APP.state().currentChapterTab, "concepts");
  const conceptSlot = doc.querySelector('[data-lh-card-id="j1ac:ch5:02cf69b1"]');
  assert.ok(conceptSlot && conceptSlot.closest(".concept-card").classList.contains("lh-cite-flash"), "concept card highlighted");
  win.close();
});

H.test("9. Plan graph & conclusion cards & side panel render verified/unverified citations", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("j1ac");
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Plan & Conclusions" });
  chat.phase = "completed";
  chat.plan = {
    goalTitle: "Bézout",
    nodes: [
      { id: "n1", title: "裴蜀定理", summary: "Bézout", deps: [], conceptRef: "j1ac:ch5:02cf69b1" },
      { id: "n2", title: "虚假节点", summary: "Fake", deps: ["n1"], conceptRef: "j1ac:ch5:deadbeef" }
    ]
  };
  chat.messages = [
    { id: "m1", role: "user", content: "Goal", display: "kickoff", createdAt: 1 },
    {
      id: "m2",
      role: "assistant",
      agentRole: "teacher",
      content: "总结阶段",
      toolCalls: [
        {
          id: "tc_goal",
          name: "lh_goal_reached",
          arguments: { synthesis: "依据 Theorem 6.19 与虚假的 Lemma 5.99。" }
        },
        {
          id: "tc_conc",
          name: "lh_conclude_problem",
          arguments: {
            outcome: "solved",
            feedback: "参考 q-ch5-1",
            recallCue: "Bézout",
            solution: "详见 j1ac-ch6-ex2 ，勿信 定理 9.99。"
          }
        }
      ],
      createdAt: 2
    }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(12);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  const planRefs = doc.querySelector(".lh-plan-refs");
  assert.ok(planRefs, "plan node conceptRef list rendered");
  assert.ok(planRefs.querySelector(".lh-cite-ok"), "verified conceptRef rendered as jump button");
  assert.ok(planRefs.querySelector(".lh-cite-unverified") && planRefs.textContent.includes("未核实"), "unverified conceptRef flagged");

  const conc = doc.querySelector(".lh-conclusion-card");
  assert.ok(conc.querySelector(".lh-cite-ok"), "lh_goal_reached synthesis verified citation rendered");
  assert.ok(conc.querySelector(".lh-cite-unverified"), "lh_goal_reached synthesis unverified citation flagged");

  const pracConc = doc.querySelector(".lh-practice-conclusion");
  assert.ok(pracConc.querySelector(".lh-cite-ok"), "lh_conclude_problem feedback/solution verified citation rendered");
  assert.ok(pracConc.querySelector(".lh-cite-unverified"), "lh_conclude_problem solution unverified citation flagged");

  // Side panel reply citation annotation
  LH.ui.openSidePanel({
    threadKey: `chat:${chat.id}:m2`,
    chatId: chat.id,
    courseId: "j1ac",
    chapterKey: "ch5",
    title: "Side Cite",
    visibleText: "ctx",
    quote: ""
  });
  chat.sideThreads = {
    [`chat:${chat.id}:m2`]: {
      messages: [
        { id: "su1", role: "user", content: "出处?" },
        { id: "sa1", role: "assistant", content: "见 Lemma 5.19，不要编造 Lemma 5.99。" }
      ]
    }
  };
  await LH.store.saveChat(chat);
  LH.ui.openSidePanel({
    threadKey: `chat:${chat.id}:m2`,
    chatId: chat.id,
    courseId: "j1ac",
    chapterKey: "ch5",
    title: "Side Cite",
    visibleText: "ctx",
    quote: ""
  });
  await flush(6);
  const sideBody = doc.getElementById("lhSideBody");
  assert.ok(sideBody.querySelector(".lh-cite-ok"), "side panel reply renders verified citation");
  assert.ok(sideBody.querySelector(".lh-cite-unverified"), "side panel reply flags unverified citation");
  LH.ui.closeSidePanel();
  win.close();
});

H.test("10. Graph inspector (harness-graph) validates selNode.conceptRef & provides card jump", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("j1ac");
  const g = win.CourseHub.data("j1ac").graph;
  g.nodes[0].conceptRef = "j1ac-ch5-q999";
  g.nodes[1].conceptRef = "q-ch5-1";

  win.location.hash = "#/j1ac/harness-graph";
  await flush(12);

  // Select first node -> unverified conceptRef + verified node id jump button
  const n0 = doc.querySelector(`.lh-course-node[data-lh-node-id="${g.nodes[0].id}"]`);
  n0.focus();
  n0.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  await flush(6);
  let insp = doc.querySelector(".lh-inspector-card");
  assert.ok(insp.querySelector(".lh-cite-unverified"), "inspector flags unverified selNode.conceptRef");
  assert.ok(insp.querySelector('[data-lh-action="jump-cite"]'), "inspector offers jump-cite for verified node id");

  // Select second node -> verified conceptRef button
  const n1 = doc.querySelector(`.lh-course-node[data-lh-node-id="${g.nodes[1].id}"]`);
  n1.focus();
  n1.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  await flush(6);
  insp = doc.querySelector(".lh-inspector-card");
  assert.ok(insp.querySelector(".lh-inspector-ref .lh-cite-ok"), "inspector renders verified selNode.conceptRef jump button");
  win.close();
});

H.test("11. ui.js renders lh_verify cards for ok/compile/runtime/timeout and escapes XSS", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({ useStubAgent: true });
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Verify Cards" });
  chat.messages = [
    { id: "m1", role: "user", content: "Verify", display: "kickoff", createdAt: 1 },
    {
      id: "mv1",
      role: "tool",
      toolCallId: "tc_v1",
      toolName: "lh_verify",
      display: "verify",
      content: "{}",
      verify: {
        purpose: "验证 Bézout 系数 <script>window.__xss=1</script>",
        language: "python",
        code: "print(2*3 - 5) # <img src=x onerror=alert(1)>",
        ok: true,
        stage: "run",
        exitCode: 0,
        stdout: "1\n<script>window.__xss2=1</script>",
        stderr: "",
        timedOut: false,
        truncated: false,
        durationMs: 42
      },
      createdAt: 2
    },
    {
      id: "mv2",
      role: "tool",
      toolCallId: "tc_v2",
      toolName: "lh_verify",
      display: "verify",
      content: "{}",
      verify: {
        purpose: "C11 编译测试",
        language: "c",
        code: "int main(){return 0}",
        ok: false,
        stage: "compile",
        exitCode: 1,
        stdout: "",
        stderr: "error: expected ';'<img src=x onerror=alert(2)>",
        timedOut: false,
        truncated: true,
        durationMs: 18
      },
      createdAt: 3
    },
    {
      id: "mv3",
      role: "tool",
      toolCallId: "tc_v3",
      toolName: "lh_verify",
      display: "verify",
      content: "{}",
      verify: {
        purpose: "C++11 运行异常测试",
        language: "cpp",
        code: "int main(){return 2;}",
        ok: false,
        stage: "run",
        exitCode: 2,
        stdout: "",
        stderr: "segfault",
        timedOut: false,
        truncated: false,
        durationMs: 31
      },
      createdAt: 4
    },
    {
      id: "mv4",
      role: "tool",
      toolCallId: "tc_v4",
      toolName: "lh_verify",
      display: "verify",
      content: "{}",
      verify: {
        purpose: "超时测试",
        language: "python",
        code: "while True: pass",
        ok: false,
        stage: "run",
        exitCode: null,
        stdout: "",
        stderr: "timeout",
        timedOut: true,
        truncated: false,
        durationMs: 10000
      },
      createdAt: 5
    }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(12);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  const cards = Array.from(doc.querySelectorAll(".lh-verify-card"));
  assert.equal(cards.length, 4, "all 4 verify cards rendered");
  assert.ok(cards[0].textContent.includes("Python 3") && cards[0].textContent.includes("✓ 复算通过") && cards[0].textContent.includes("42ms"));
  assert.ok(cards[1].textContent.includes("C11") && cards[1].textContent.includes("✕ 编译错误") && cards[1].textContent.includes("截断"));
  assert.ok(cards[2].textContent.includes("C++11") && cards[2].textContent.includes("✕ 运行异常"));
  assert.ok(cards[3].textContent.includes("✕ 超时终止") && cards[3].textContent.includes("10000ms"));

  const streamEl = doc.querySelector(`[data-lh-stream="${chat.id}"]`);
  assert.equal(streamEl.querySelectorAll("script").length, 0, "no <script> injected by verify fields");
  assert.equal(streamEl.querySelectorAll("img, [onerror]").length, 0, "no onerror img injected by verify fields");
  win.close();
});

H.test("12. Collapsed .lh-verify-details is stripped when selecting text for side panel", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({ useStubAgent: true });
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Selection Strip" });
  chat.messages = [
    { id: "m1", role: "user", content: "Goal", display: "kickoff", createdAt: 1 },
    {
      id: "mv1",
      role: "tool",
      toolCallId: "tc_v1",
      toolName: "lh_verify",
      display: "verify",
      content: "{}",
      verify: {
        purpose: "Verify",
        language: "python",
        code: "SECRET_VERIFY_SOURCE_XYZ",
        ok: true,
        stage: "run",
        exitCode: 0,
        stdout: "SECRET_VERIFY_STDOUT_XYZ",
        stderr: "",
        timedOut: false,
        truncated: false,
        durationMs: 12
      },
      createdAt: 2
    },
    { id: "m2", role: "assistant", agentRole: "teacher", content: "PICKABLE_ASSISTANT_TEXT", createdAt: 3 }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(12);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  const purposeEl = doc.querySelector(".lh-verify-purpose");
  win.getSelection = () => ({
    toString: () => "Verify",
    anchorNode: purposeEl.firstChild || purposeEl,
    rangeCount: 0
  });
  purposeEl.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true, clientX: 50, clientY: 90 }));
  await flush(4);
  doc.querySelector('[data-lh-action="ask-selection"]').click();
  await flush(4);

  let capturedVisible = "";
  LH.agent.askSide = async (opts) => {
    capturedVisible = opts.visibleText;
    return { key: opts.threadKey, messages: [] };
  };
  doc.getElementById("lhSideInput").value = "explain";
  doc.querySelector('[data-lh-action="send-side"]').click();
  await flush(4);

  assert.ok(capturedVisible.includes("Verify"));
  assert.equal(capturedVisible.includes("PICKABLE_ASSISTANT_TEXT"), false, "selection in .lh-verify-card scopes visibleText to .lh-verify-card");
  assert.ok(!capturedVisible.includes("SECRET_VERIFY_SOURCE_XYZ"), "collapsed verify code must be stripped");
  assert.ok(!capturedVisible.includes("SECRET_VERIFY_STDOUT_XYZ"), "collapsed verify stdout must be stripped");
  win.close();
});

H.test("13. Settings modal in direct mode shows start_harness.bat hint & preserves #lhSetRememberKey", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({ useStubAgent: true });
  const LH = win.LearnHarness;

  LH.ui.openSettings();
  await flush(6);

  const banner = doc.querySelector(".lh-proxy-banner.is-direct");
  assert.ok(banner, "direct mode banner rendered");
  assert.ok(banner.textContent.includes("浏览器直连模式") && banner.textContent.includes("start_harness.bat"));
  assert.ok(doc.getElementById("lhSetRememberKey"), "#lhSetRememberKey preserved in direct mode");
  assert.equal(doc.getElementById("lhSetSandboxEnabled"), null, "sandbox checkbox hidden in direct mode");
  LH.ui.closeSettings();
  win.close();
});

H.test("14. Settings modal in proxy mode renders toolchains, toggles sandbox, forgets key, passes testOnly: true without clearing draft", async () => {
  if (!jsdom) return;

  const sandboxCalls = [];
  const forgetCalls = [];
  const listModelCalls = [];
  const testConnCalls = [];

  const { win, doc } = await bootPhase3Window({
    useStubAgent: true,
    beforeUi(w) {
      const s = w.LearnHarness.store;
      let sandboxState = false;
      let hasKey = true;
      s.isProxyMode = () => true;
      s.hasProxyKey = () => hasKey;
      s.keyStatus = () => (hasKey ? "ok" : "missing");
      s.getKey = () => "";
      s.getServerHealth = () => ({
        connected: true,
        version: 3,
        sandbox: {
          enabled: sandboxState,
          toolchains: { c: true, cpp: false, python: true, sympy: true }
        }
      });
      s.setSandboxEnabled = async (enabled) => {
        sandboxCalls.push(enabled);
        sandboxState = Boolean(enabled);
        return s.getServerHealth();
      };
      s.forgetKey = async (pid) => {
        forgetCalls.push(pid);
        hasKey = false;
      };
      w.LearnHarness.llm.listModels = async (opts) => {
        listModelCalls.push(opts);
        return ["deepseek-chat", "deepseek-reasoner"];
      };
      w.LearnHarness.llm.testConnection = async (opts) => {
        testConnCalls.push(opts);
        return { latencyMs: 35, reply: "pong" };
      };
    }
  });

  const LH = win.LearnHarness;
  const active = LH.store.getActiveProfile();
  await LH.store.saveProfile(Object.assign({}, active, { baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat", keyless: false }));

  LH.ui.openSettings();
  await flush(6);

  const banner = doc.querySelector(".lh-proxy-banner.is-proxy");
  assert.ok(banner, "proxy banner rendered");
  assert.ok(banner.textContent.includes("本地代理已连接"));
  assert.ok(banner.textContent.includes("C11 gcc") && banner.textContent.includes("C++11 g++") && banner.textContent.includes("Python 3") && banner.textContent.includes("SymPy"));
  assert.ok(doc.querySelector(".lh-tc-chip.ok"), "available toolchain chip marked ok");
  assert.ok(doc.querySelector(".lh-tc-chip.off"), "unavailable toolchain chip marked off");
  assert.ok(doc.getElementById("lhSetApiKey"), "#lhSetApiKey preserved in proxy mode");
  assert.ok(doc.getElementById("lhModalBackdrop").textContent.includes("密钥由本机代理保管"));

  // Toggle sandbox checkbox
  const sbCb = doc.getElementById("lhSetSandboxEnabled");
  assert.ok(sbCb && sbCb.checked === false);
  sbCb.click();
  await flush(6);
  assert.deepEqual(sandboxCalls, [true], "clicking sandbox checkbox calls store.setSandboxEnabled(true)");
  assert.equal(doc.getElementById("lhSetSandboxEnabled").checked, true);

  // Unsaved draft fetch-models & test-connection pass testOnly: true without clearing form
  const urlInp = doc.getElementById("lhSetBaseUrl");
  const keyInp = doc.getElementById("lhSetApiKey");
  const modInp = doc.getElementById("lhSetModel");
  urlInp.value = "https://draft.example.com/v1";
  urlInp.dispatchEvent(new win.Event("input", { bubbles: true }));
  keyInp.value = "sk-draft-123";
  keyInp.dispatchEvent(new win.Event("input", { bubbles: true }));
  modInp.value = "custom-draft-model";
  modInp.dispatchEvent(new win.Event("input", { bubbles: true }));

  doc.querySelector('[data-lh-action="fetch-models"]').click();
  await flush(6);
  assert.equal(listModelCalls.length, 1);
  assert.equal(listModelCalls[0].testOnly, true, "fetch-models passes testOnly: true");
  assert.equal(doc.getElementById("lhSetBaseUrl").value, "https://draft.example.com/v1", "unsaved Base URL draft preserved");
  assert.equal(doc.getElementById("lhSetApiKey").value, "sk-draft-123", "unsaved API Key draft preserved");
  assert.equal(doc.getElementById("lhSetModel").value, "custom-draft-model", "unsaved Model draft preserved");

  doc.querySelector('[data-lh-action="test-connection"]').click();
  await flush(6);
  assert.equal(testConnCalls.length, 1);
  assert.equal(testConnCalls[0].testOnly, true, "test-connection passes testOnly: true");

  // Forget key button calls store.forgetKey
  doc.querySelector('[data-lh-action="forget-key"]').click();
  await flush(6);
  assert.deepEqual(forgetCalls, [active.id], "forget-key button calls store.forgetKey");
  assert.equal(doc.getElementById("lhSetApiKey").value, "");

  LH.ui.closeSettings();
  win.close();
});

H.test("15. harness.css Phase 3 styles keep theme-token, zero-CDN & focus-visible invariants", () => {
  const css = readText("assets/harness/harness.css");
  assert.equal(/color:\s*(?:#fff\b|#ffffff\b|white\b)/i.test(css), false, "no hardcoded white text color");
  assert.equal(/fonts\.googleapis|cdn\.jsdelivr|unpkg\.com/i.test(css), false, "no external CDN links");
  assert.ok(css.includes(".lh-cite-ok:focus-visible"), "focus-visible rule for citation button");
  assert.ok(css.includes(".lh-verify-details summary:focus-visible"), "focus-visible rule for verify details summary");
  assert.ok(css.includes(".lh-cite-flash"), "flash highlight class defined");
  assert.ok(css.includes("--lh-edge-text: #92400e"), "WCAG AA light-mode edge text token");
  assert.ok(css.includes("--lh-held-text: #065f46"), "WCAG AA light-mode held text token");
  assert.ok(/\.lh-stream-col\s*\{[^}]*min-width:\s*0/.test(css), ".lh-stream-col has min-width: 0");
  assert.ok(/\.lh-map-col\s*\{[^}]*min-width:\s*0/.test(css), ".lh-map-col has min-width: 0");
});

H.test("16. [P1-1] Exam IDs with spaces, parentheses, and &amp; match longest prefix cleanly; unloaded stays untouched; fake exam flagged", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({
    useStubAgent: true,
    courses: ["courses/j1ac/", "courses/c-lang/", "courses/mfc/"]
  });
  await win.CourseHub.loadCourse("j1ac");
  await win.CourseHub.loadCourse("mfc");
  const LH = win.LearnHarness;

  // 1. Real exam IDs with spaces, parentheses, and & (encoded as &amp; by renderMarkdown)
  const mdText = [
    "参见 j1ac:exam:2025-26:Question 1 (a)–(d)。",
    "以及 mfc:exam:2025-26:Question 2 (a)–(d) & Official Feedback。",
    "未加载课程真题 c-lang:exam:Lab 01–03:Lab 01 · Demo & More Practice 1–3 原样保留。",
    "虚假真题 j1ac:exam:2099-00:FakeQ 应标未核实。"
  ].join("\n\n");
  const safeHtml = LH.sanitize.renderMarkdown(mdText);
  const annotated = LH.citations.annotateHtml(safeHtml, "j1ac");

  const host = doc.createElement("div");
  host.innerHTML = annotated;

  const okBtns = Array.from(host.querySelectorAll("button.lh-cite-ok"));
  assert.equal(okBtns.length, 2, "both j1ac and mfc real exam IDs wrapped as .lh-cite-ok");
  assert.equal(okBtns[0].textContent.includes("j1ac:exam:2025-26:Question 1 (a)–(d)"), true);
  assert.equal(okBtns[1].textContent.includes("mfc:exam:2025-26:Question 2 (a)–(d) & Official Feedback"), true);

  // Unloaded c-lang exam stays untouched
  assert.ok(host.textContent.includes("c-lang:exam:Lab 01–03:Lab 01 · Demo & More Practice 1–3"));
  const unvEls = Array.from(host.querySelectorAll(".lh-cite-unverified"));
  assert.equal(unvEls.length, 1, "only loaded-course fabricated exam ID is flagged unverified");
  assert.ok(unvEls[0].textContent.includes("j1ac:exam:2099-00:FakeQ"));
  win.close();
});

H.test("17. [P1-2 & P2-2 & P2-3] Trailing periods, HTML comments, raw '<', dollar amounts, Thm./Def. abbrevs, and dynamic CourseHub IDs", async () => {
  if (!jsdom) return;
  const { win, doc } = await bootPhase3Window({ useStubAgent: true });
  await win.CourseHub.loadCourse("j1ac");
  const LH = win.LearnHarness;

  // P1-2: trailing period outside chip, sub-numbering 1.1.2 skipped
  const p12Html = LH.citations.annotateHtml(
    "<p>By Theorem 6.19. See j1ac-ch6-ex2. Fake Theorem 99.99. Skip Theorem 1.1.2 and 定理 6.19.</p>",
    "j1ac"
  );
  const h1 = doc.createElement("div");
  h1.innerHTML = p12Html;
  const ok1 = Array.from(h1.querySelectorAll(".lh-cite-ok")).map((el) => el.textContent);
  assert.ok(ok1.some((t) => t.includes("Theorem 6.19") && !t.endsWith(".")));
  assert.ok(ok1.some((t) => t.includes("j1ac-ch6-ex2") && !t.endsWith(".")));
  assert.ok(ok1.some((t) => t.includes("定理 6.19") && !t.endsWith(".")));
  assert.ok(h1.innerHTML.includes("</button>."), "trailing period stays outside button");
  const unv1 = Array.from(h1.querySelectorAll(".lh-cite-unverified")).map((el) => el.textContent);
  assert.equal(unv1.length, 1);
  assert.ok(unv1[0].includes("Theorem 99.99") && !unv1[0].includes("Theorem 99.99."));
  assert.ok(!ok1.some((t) => t.includes("Theorem 1.1")) && !unv1.some((t) => t.includes("Theorem 1.1")), "Theorem 1.1.2 must remain plain text");

  // P2-2: comments with quotes, raw '< b$', currency '$5', and '\n\n' inside '$'
  const p22Html = LH.citations.annotateHtml(
    "<!-- don't break --><p>$a < b$ and j1ac-ch6-ex2 and $c > d$.</p><p>$5 and Theorem 6.19 and $x$.</p><p>$unclosed\n\nTheorem 6.19 and $y$.</p>",
    "j1ac"
  );
  const h2 = doc.createElement("div");
  h2.innerHTML = p22Html;
  assert.equal(h2.querySelectorAll(".lh-cite-ok").length, 3, "j1ac-ch6-ex2 and both Theorem 6.19 annotated despite '< b$', '$5', and '\\n\\n'");

  // P2-3: extractNumberedEntries & prose abbreviations (Thm. / Def.) + dynamic CourseHub course
  const rec = win.CourseHub.defineCourse({
    id: "math9",
    chapters: [{ key: "ch1", navZh: "Ch1" }]
  });
  rec.loaded = true;
  win.CourseHub.data("math9").ch1 = {
    sections: [
      {
        id: "1.1",
        concepts: [
          { type: "theorem", labelEn: "Thm. 1.7 (Test Theorem)", labelZh: "Thm. 1.7" },
          { type: "definition", labelEn: "Def. 1.2 (Test Def)", labelZh: "Def. 1.2" }
        ]
      }
    ],
    practiceQuestions: [{ id: "math9-ch1-q1", titleZh: "Q1" }]
  };
  assert.equal(LH.citations.validateRef("math9", "Thm. 1.7").status, "verified");
  assert.equal(LH.citations.validateRef("math9", "Def. 1.2").status, "verified");
  const p23Html = LH.citations.annotateHtml("<p>See Thm. 1.7, Def. 1.2, and math9-ch1-q1.</p>", "math9");
  const h3 = doc.createElement("div");
  h3.innerHTML = p23Html;
  assert.equal(h3.querySelectorAll(".lh-cite-ok").length, 3, "dynamic course ID and Thm./Def. abbrevs annotated");
  win.close();
});

H.test("18. [P1-4 & P2-1 & P2-6] Stopped banner retry-turn, .lh-verify-card selection scope, and disabled forget-key focus fallback", async () => {
  if (!jsdom) return;
  let retryCalledWith = null;
  let hasKey = true;

  const { win, doc } = await bootPhase3Window({
    useStubAgent: true,
    beforeUi(w) {
      const s = w.LearnHarness.store;
      s.isProxyMode = () => true;
      s.hasProxyKey = () => hasKey;
      s.keyStatus = () => (hasKey ? "ok" : "missing");
      s.getKey = () => "";
      s.getServerHealth = () => ({ connected: true, sandbox: { enabled: false, toolchains: {} } });
      s.forgetKey = async () => {
        hasKey = false;
      };
    }
  });
  const LH = win.LearnHarness;
  LH.agent.retry = async (cid) => {
    retryCalledWith = cid;
    return LH.store.getChat(cid);
  };

  // Create stopped teach chat (idle, pending=null, phase='teach')
  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Stopped Chat" });
  chat.phase = "teach";
  chat.status = "idle";
  chat.pending = null;
  chat.messages = [
    { id: "m1", role: "user", content: "Goal", display: "kickoff", createdAt: 1 },
    {
      id: "mv1",
      role: "tool",
      toolCallId: "tc_v1",
      toolName: "lh_verify",
      display: "verify",
      content: "{}",
      verify: { purpose: "Verify inside card", language: "python", code: "print(1)", ok: true, stage: "run", exitCode: 0, stdout: "1", stderr: "", timedOut: false, truncated: false, durationMs: 5 },
      createdAt: 2
    },
    { id: "m2", role: "assistant", agentRole: "teacher", content: "OUTSIDE_VERIFY_CARD_TEXT", aborted: true, createdAt: 3 }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(12);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  // P1-4: stopped banner + retry-turn button
  const stoppedBanner = doc.querySelector(".lh-stopped-banner");
  assert.ok(stoppedBanner, ".lh-stopped-banner rendered for stopped teach chat");
  assert.ok(stoppedBanner.textContent.includes("已停止本轮生成"));
  const retryBtn = stoppedBanner.querySelector('[data-lh-action="retry-turn"]');
  assert.ok(retryBtn, "retry-turn button rendered inside .lh-stopped-banner");
  retryBtn.click();
  await flush(4);
  assert.equal(retryCalledWith, chat.id, "clicking retry-turn calls agent.retry(chatId)");

  // P2-1: selection inside .lh-verify-card scopes visibleText to .lh-verify-card (excludes OUTSIDE_VERIFY_CARD_TEXT)
  const purposeEl = doc.querySelector(".lh-verify-purpose");
  win.getSelection = () => ({
    toString: () => "Verify inside card",
    anchorNode: purposeEl.firstChild || purposeEl,
    rangeCount: 0
  });
  purposeEl.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true, clientX: 50, clientY: 90 }));
  await flush(4);
  doc.querySelector('[data-lh-action="ask-selection"]').click();
  await flush(4);
  let capturedVisible = "";
  LH.agent.askSide = async (opts) => {
    capturedVisible = opts.visibleText;
    return { key: opts.threadKey, messages: [] };
  };
  doc.getElementById("lhSideInput").value = "explain";
  doc.querySelector('[data-lh-action="send-side"]').click();
  await flush(4);
  assert.ok(capturedVisible.includes("Verify inside card"));
  assert.equal(capturedVisible.includes("OUTSIDE_VERIFY_CARD_TEXT"), false, "selection in .lh-verify-card must not fall back to #mainContent");
  LH.ui.closeSidePanel();

  // P2-6: forget-key when focused must not leave focus on disabled button / document.body
  LH.ui.openSettings();
  await flush(6);
  const forgetBtn = doc.querySelector('[data-lh-action="forget-key"]');
  assert.ok(forgetBtn && !forgetBtn.disabled);
  forgetBtn.focus();
  forgetBtn.click();
  await flush(6);
  const afterForgetBtn = doc.querySelector('[data-lh-action="forget-key"]');
  assert.equal(afterForgetBtn.disabled, true);
  assert.notEqual(doc.activeElement, doc.body, "focus must fall back inside modal instead of document.body");
  assert.notEqual(doc.activeElement, afterForgetBtn, "focus must not stay on disabled forget-key button");
  assert.ok(doc.getElementById("lhModalBackdrop").contains(doc.activeElement), "focus remains inside settings modal");
  LH.ui.closeSettings();
  win.close();
});

H.run();

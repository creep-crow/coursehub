/* Phase 2 UI tests for LearnHarness (practice, evidence, graph, inbox & Phase 1 fixes) */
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

function createAgentStub() {
  const listeners = new Set();
  const running = new Set();
  const deleted = [];
  return {
    _deleted: deleted,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    emit(ev) {
      for (const fn of Array.from(listeners)) fn(ev);
    },
    async startTeach({ courseId, chapterKey, goal, anchor }) {
      return window.LearnHarness.store.createChat({
        courseId,
        chapterKey,
        kind: "teach",
        goal,
        anchor
      });
    },
    async startPractice({ courseId, chapterKey, goal, anchor }) {
      return window.LearnHarness.store.createChat({
        courseId,
        chapterKey,
        kind: "practice",
        goal,
        anchor
      });
    },
    async submitAnswer(chatId, ans) {
      this._lastSubmit = { chatId, ans };
      return window.LearnHarness.store.getChat(chatId);
    },
    async sendMessage(chatId, text) {
      this._lastMessage = { chatId, text };
      return window.LearnHarness.store.getChat(chatId);
    },
    async retry(chatId) {
      return window.LearnHarness.store.getChat(chatId);
    },
    async deleteChat(chatId) {
      deleted.push(chatId);
      running.delete(chatId);
      await window.LearnHarness.store.deleteChat(chatId);
    },
    abort(chatId) {
      running.delete(chatId);
    },
    isRunning(chatId) {
      return running.has(chatId);
    },
    async askSide({ threadKey, chatId, courseId, chapterKey, title, visibleText, quote, question }) {
      this._lastSide = { threadKey, chatId, courseId, chapterKey, title, visibleText, quote, question };
      return {
        key: threadKey,
        courseId,
        chapterKey,
        title,
        messages: [{ id: "s1", role: "user", content: question }]
      };
    },
    abortSide() {},
    deriveNodeStatus() {
      return {};
    },
    buildWireMessages() {
      return [];
    }
  };
}

async function bootPhase2Window(opts) {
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
      // Simulate a course without a dependency graph even now that j1ac's real
      // manifest loads graph.js. Explicit manual loading below still works.
      if (rel === "courses/j1ac/graph.js" && o.loadJ1acGraph === false) {
        queueMicrotask(() => el.onload && el.onload());
        return el;
      }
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
  win.CourseHub.configure({ courses: ["courses/j1ac/"] });
  win.eval(readText("assets/core/app.js"));

  for (const mod of o.mods || ["prompts", "sanitize", "store", "llm"]) {
    win.eval(readText(`assets/harness/${mod}.js`));
  }

  if (o.beforeUi) o.beforeUi(win);

  if (o.useStubAgent) {
    win.eval(`window.LearnHarness.agent = (${createAgentStub.toString()})();`);
  } else {
    win.eval(readText("assets/harness/agent.js"));
  }

  if (o.withKnowledge && fs.existsSync(path.join(H.ROOT, "assets/harness/knowledge.js"))) {
    win.eval(readText("assets/harness/knowledge.js"));
  }

  for (const name of H.UI_MODULES) win.eval(readText(`assets/harness/${name}.js`));
  if (o.loadJ1acGraph && fs.existsSync(path.join(H.ROOT, "courses/j1ac/graph.js"))) {
    win.eval(readText("courses/j1ac/graph.js"));
  }

  win.dispatchEvent(new win.Event("DOMContentLoaded"));
  await flush(12);
  if (!o.skipAutoEnsureStore) {
    await win.LearnHarness.ui.ensureStore().catch(() => {});
    await flush(8);
  }
  return { dom, win, doc: win.document };
}

(async () => {
  if (!jsdom) {
    console.log("SKIP phase2_ui.test.cjs: jsdom not installed");
    return;
  }

  // Test 1: Practice view (launch, resume, tf, code_fill w/ KP, isolation, hint, conclude, secret & XSS protection)
  {
    const { win, doc } = await bootPhase2Window({ useStubAgent: true, withKnowledge: false });
    await win.LearnHarness.store.saveProfile({
      id: "p1",
      name: "P1",
      baseUrl: "https://api.example.com/v1",
      model: "m1",
      keyless: true
    });
    await win.LearnHarness.store.updateSettings({ activeProfileId: "p1" });

    // Create a teach chat (should NOT appear in practice list) and a practice chat
    const teachChat = await win.LearnHarness.store.createChat({
      courseId: "j1ac",
      chapterKey: "ch1",
      kind: "teach",
      goal: "Teach only"
    });
    const practiceChat = await win.LearnHarness.store.createChat({
      courseId: "j1ac",
      chapterKey: "ch5",
      kind: "practice",
      goal: "不剧透综合盲测"
    });
    practiceChat.messages = [
      { id: "m1", role: "user", content: "practice", display: "kickoff", createdAt: 100 },
      {
        id: "m2",
        role: "assistant",
        agentRole: "practitioner",
        content: "先独立思考下题 <script>window.__xss=1</script>：",
        toolCalls: [
          {
            id: "tc_prob",
            name: "lh_pose_problem",
            arguments: {
              format: "tf",
              prompt: "判断：若 $\\gcd(a,b)=1$ 且 $a\\mid bc$，则 $a\\mid c$。",
              options: ["真", "假"],
              correctIndex: 0,
              solution: "ULTRA_SECRET_PRACTICE_SOLUTION",
              isolated: true,
              isolatedTarget: "Euclid 引理前置隔离"
            }
          }
        ],
        createdAt: 110
      }
    ];
    practiceChat.pending = {
      kind: "problem",
      toolCallId: "tc_prob",
      payload: {
        format: "tf",
        prompt: "判断：若 $\\gcd(a,b)=1$ 且 $a\\mid bc$，则 $a\\mid c$。",
        options: ["真", "假"],
        correctIndex: 0,
        solution: "ULTRA_SECRET_PRACTICE_SOLUTION",
        isolated: true,
        isolatedTarget: "Euclid 引理前置隔离"
      }
    };
    await win.LearnHarness.store.saveChat(practiceChat);

    win.location.hash = "#/j1ac/harness-practice";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);

    // Practice session list includes practiceChat, excludes teachChat
    const sessionTitles = Array.from(doc.querySelectorAll(".lh-practice-workbench .lh-session-title")).map(
      (el) => el.textContent
    );
    assert.ok(sessionTitles.includes("不剧透综合盲测"), "practice view lists practice chat");
    assert.ok(!sessionTitles.includes("Teach only"), "practice view filters out teach chat");

    // Isolation banner + TF radio options + no secret leak + no script tag
    const html = doc.getElementById("mainContent").innerHTML;
    assert.ok(html.includes("Euclid 引理前置隔离"), "isolation banner rendered");
    assert.ok(!html.includes("ULTRA_SECRET_PRACTICE_SOLUTION"), "pending.solution never leaked");
    assert.ok(!html.includes("correctIndex"), "correctIndex never leaked");
    assert.ok(!doc.querySelector("#mainContent script"), "XSS script sanitized");
    assert.strictEqual(doc.querySelectorAll('.lh-dock input[name="lhDockMcq"]').length, 2, "tf renders 2 radio options");

    // Request hint sends action: "hint"
    doc.querySelector('[data-lh-action="request-hint"]').click();
    await flush(6);
    assert.strictEqual(win.LearnHarness.agent._lastSubmit.ans.action, "hint", "request-hint sends action=hint");

    // Conclude problem renders outcome, feedback, recallCue, revealed solution
    practiceChat.pending = null;
    practiceChat.messages.push({
      id: "m3",
      role: "assistant",
      agentRole: "practitioner",
      content: "很棒！",
      toolCalls: [
        {
          id: "tc_conclude",
          name: "lh_conclude_problem",
          arguments: {
            outcome: "assisted",
            feedback: "你在提示后完成了等价代换。<img src=x onerror=window.__xss2=1>",
            recallCue: "看到 coprime + divisibility 时立即联想 Bezout 线性组合",
            solution: "由 $au+bv=1$ 两边乘 $c$ 即得 $auc+bvc=c$。"
          }
        }
      ],
      createdAt: 130
    });
    await win.LearnHarness.store.saveChat(practiceChat);
    win.APP.refresh();
    await flush(8);

    const conclusion = doc.querySelector(".lh-practice-conclusion");
    assert.ok(conclusion, "lh_conclude_problem card rendered");
    assert.ok(conclusion.textContent.includes("提示后解决"), "assisted outcome pill shown");
    assert.ok(conclusion.textContent.includes("Bezout 线性组合"), "recallCue rendered");
    assert.ok(conclusion.textContent.includes("auc+bvc=c"), "revealed solution inside details");
    assert.ok(!conclusion.querySelector("img, [onerror]"), "XSS attribute sanitized in feedback");

    // Clicking "再练一题" / "+ 新建练习" opens unprompted practice launch panel & calls startPractice
    doc.querySelector('[data-lh-action="new-practice"]').click();
    await flush(6);
    assert.ok(doc.getElementById("lhPracticeChapter"), "practice launch panel rendered");
    doc.getElementById("lhPracticeChapter").value = "ch2";
    doc.querySelector('[data-lh-action="start-practice"]').click();
    await flush(8);
    const allPractice = win.LearnHarness.store.listChats({ courseId: "j1ac" }).filter((c) => c.kind === "practice");
    assert.strictEqual(allPractice.length, 2, "startPractice created a new practice chat");
    console.log("PASS Phase 2 UI: harness-practice launch, resume, tf, isolation, hint, conclusion, XSS & secret safety");
  }

  // Test 2: Evidence view (legend, deriveState, filters, timeline, jump back to teach vs practice & deleted chat)
  {
    const { win, doc } = await bootPhase2Window({ useStubAgent: true, loadJ1acGraph: true });
    const s = win.LearnHarness.store;
    const teachC = await s.createChat({ courseId: "j1ac", chapterKey: "ch1", kind: "teach", goal: "集合推导" });
    const pracC = await s.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "practice", goal: "数论盲测" });

    await s.addEvidence({
      courseId: "j1ac",
      chapterKey: "ch1",
      nodeRef: "j1ac:ch1:8540d964",
      kind: "check",
      outcome: "pass",
      confidence: 88,
      chatId: teachC.id,
      at: 1000
    });
    await s.addEvidence({
      courseId: "j1ac",
      chapterKey: "ch1",
      nodeRef: "j1ac:ch1:8540d964",
      kind: "practice",
      outcome: "pass",
      confidence: 92,
      chatId: pracC.id,
      at: 2000
    });
    await s.addEvidence({
      courseId: "j1ac",
      chapterKey: "ch5",
      nodeRef: "j1ac:ch5:02cf69b1",
      kind: "probe",
      outcome: "fail",
      confidence: 70,
      chatId: "deleted-chat-id",
      at: 3000
    });

    win.location.hash = "#/j1ac/harness-evidence";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);

    const evPage = doc.querySelector(".lh-evidence-page");
    assert.ok(evPage, "evidence view rendered");
    assert.ok(!/\b(Held|Edge|Bracket|DAG Plan)\b/.test(evPage.textContent), "no banned English internal jargon");
    assert.strictEqual(doc.querySelectorAll(".lh-tl-item").length, 3, "timeline lists all 3 evidence items");

    // Filter by state = repair -> only 1 item (j1ac:ch5:02cf69b1), shows "原会话已删除"
    doc.querySelector('[data-lh-action="filter-ev-state"][data-lh-state="repair"]').click();
    await flush(6);
    assert.strictEqual(doc.querySelectorAll(".lh-tl-item").length, 1, "state filter narrows timeline to repair");
    assert.ok(doc.querySelector(".lh-tl-item").textContent.includes("原会话已删除"), "missing source chat handled gracefully");

    // Clear filter & filter by chapter = ch1
    doc.querySelector('[data-lh-action="reset-ev-filters"]').click();
    await flush(6);
    const chSel = doc.getElementById("lhEvChapterFilter");
    chSel.value = "ch1";
    chSel.dispatchEvent(new win.Event("change", { bubbles: true }));
    await flush(6);
    assert.strictEqual(doc.querySelectorAll(".lh-tl-item").length, 2, "chapter filter narrows timeline to ch1");

    // Jump from practice evidence jumps to harness-practice
    const jumpBtns = doc.querySelectorAll('[data-lh-action="jump-session"]');
    jumpBtns[0].click(); // newest first (at=2000 -> pracC)
    await flush(8);
    assert.strictEqual(win.APP.state().currentView, "harness-practice", "jump from practice evidence navigates to harness-practice");
    assert.strictEqual(doc.querySelector(".lh-goal-heading").textContent, "数论盲测", "active practice chat switched");
    console.log("PASS Phase 2 UI: harness-evidence legend, deriveState, filters, timeline & session jump");
  }

  // Test 3: Graph view (real j1ac/graph.js hyperedges + empty state + keyboard + Proposition Inbox w/ LH.knowledge)
  {
    const { win, doc } = await bootPhase2Window({ useStubAgent: true, withKnowledge: false, loadJ1acGraph: false });
    const s = win.LearnHarness.store;

    // 3a: Graceful degradation when data.graph and LH.knowledge are absent
    win.location.hash = "#/j1ac/harness-graph";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);
    assert.ok(doc.querySelector(".lh-skeleton-section .lh-empty-state"), "empty state rendered when course graph absent");
    assert.ok(doc.querySelector(".lh-inbox-panel .lh-alert.warn"), "graceful notice rendered when LH.knowledge absent");

    // 3b: Load real j1ac/graph.js + mock LH.knowledge + existing same-course & cross-course propositions
    win.eval(readText("courses/j1ac/graph.js"));
    await s.addEvidence({
      courseId: "j1ac",
      chapterKey: "ch5",
      nodeRef: "j1ac:ch5:02cf69b1",
      kind: "practice",
      outcome: "pass",
      confidence: 90,
      at: 5000
    });
    await s.addEvidence({
      courseId: "j1ac",
      chapterKey: "ch5",
      nodeRef: "j1ac:ch5:02cf69b1",
      kind: "check",
      outcome: "pass",
      confidence: 95,
      at: 6000
    });

    const existingProp = await s.saveProposition({
      id: "prop_j1ac_1",
      courseId: "j1ac",
      title: "带余除法存在唯一性",
      statement: "对任意整数 a 与正整数 b，存在唯一 q, r 使得 a = qb + r。",
      premises: [],
      reasoning: "良序原理"
    });
    await s.saveProposition({
      id: "prop_other_course",
      courseId: "c-lang",
      title: "指针解引用",
      statement: "不应出现在 j1ac 匹配选项中",
      premises: [],
      reasoning: ""
    });

    const compChat = await s.createChat({
      courseId: "j1ac",
      chapterKey: "ch5",
      kind: "teach",
      goal: "Bézout 引理推导"
    });
    compChat.phase = "completed";
    await s.saveChat(compChat);
    const cand1 = await s.saveCandidate({
      id: "cand_1",
      courseId: "j1ac",
      chatId: compChat.id,
      title: "Bézout 最小正线性组合",
      statement: "集合 S={ax+by>0} 的最小元 d 等于 gcd(a,b)。",
      premises: [existingProp.id],
      reasoning: "由带余除法可得余数为 0",
      sourceMessageIds: ["m1"],
      matchId: existingProp.id,
      identityReason: "与已有命题思路相近但可自行选择是否合并",
      status: "pending"
    });

    // Install fake LH.knowledge
    let knSubs = [];
    let runningSet = new Set();
    let confirmCalls = [];
    let discardCalls = [];
    let failNextExtract = true;
    win.LearnHarness.knowledge = {
      subscribe(fn) {
        knSubs.push(fn);
        return () => {
          knSubs = knSubs.filter((f) => f !== fn);
        };
      },
      isRunning(cid) {
        return runningSet.has(cid);
      },
      async extractChat(cid) {
        if (failNextExtract) {
          failNextExtract = false;
          throw new Error("模型 JSON 解析超时");
        }
        return [cand1];
      },
      async confirmCandidate(id, patch) {
        confirmCalls.push({ id, patch });
        const c = s.getCandidate(id);
        c.status = "confirmed";
        await s.saveCandidate(c);
        return s.saveProposition({
          id: patch.matchId || "prop_new_2",
          courseId: "j1ac",
          title: patch.title || c.title,
          statement: patch.statement || c.statement,
          premises: c.premises,
          reasoning: patch.reasoning || c.reasoning,
          sourceChatIds: [c.chatId]
        });
      },
      async discardCandidate(id) {
        discardCalls.push(id);
        const c = s.getCandidate(id);
        c.status = "discarded";
        await s.saveCandidate(c);
      }
    };

    win.APP.refresh();
    await flush(10);

    // Real j1ac graph rendered with edges and evidence state coloring
    assert.ok(doc.querySelectorAll(".lh-course-node").length >= 20, "j1ac course graph nodes rendered");
    assert.ok(doc.querySelectorAll(".lh-course-edge").length >= 10, "j1ac hyperedges rendered as SVG paths");
    const bezoutNode = doc.querySelector('.lh-course-node[data-lh-node-id="j1ac:ch5:02cf69b1"]');
    assert.ok(bezoutNode && bezoutNode.classList.contains("ev-held"), "graph node colored by deriveState (held)");

    // Keyboard activation (Enter) selects node and shows prerequisites & ref
    bezoutNode.focus();
    bezoutNode.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await flush(6);
    const insp = doc.querySelector(".lh-inspector-card");
    assert.strictEqual(insp.getAttribute("data-lh-selected-node"), "j1ac:ch5:02cf69b1", "Enter selects graph node");
    assert.ok(insp.textContent.includes("Bézout"), "inspector shows node details");
    assert.ok(insp.textContent.includes("PDF p."), "inspector shows verifiable source ref");
    assert.ok(insp.querySelectorAll(".lh-dep-chip").length >= 2, "inspector lists prerequisites/dependents");

    // Accessible node outline toggle
    doc.querySelector('[data-lh-action="toggle-graph-outline"]').click();
    await flush(6);
    assert.ok(doc.querySelector(".lh-graph-outline"), "accessible node list toggled open");

    // Separate personal propositions & candidate inbox: matchId dropdown only lists same-course propositions
    const matchOpts = Array.from(
      doc.querySelectorAll('.lh-cand-card[data-lh-cand-id="cand_1"] select[data-lh-cand-field="matchId"] option')
    ).map((o) => o.value);
    assert.ok(matchOpts.includes("prop_j1ac_1"), "same-course match option included");
    assert.ok(!matchOpts.includes("prop_other_course"), "cross-course proposition excluded from matchId options");

    // Extraction error displays friendly error message without crashing
    doc.querySelector('[data-lh-action="extract-from-inbox"]').click();
    await flush(8);
    assert.ok(doc.querySelector(".lh-inbox-panel .lh-alert.err").textContent.includes("模型 JSON 解析超时"), "extraction error displayed cleanly");

    // Edit candidate fields and switch matchId to "" (new proposition), then confirm
    const card = doc.querySelector('.lh-cand-card[data-lh-cand-id="cand_1"]');
    const titleInp = card.querySelector('[data-lh-cand-field="title"]');
    titleInp.value = "Bézout 等式构造性证明";
    titleInp.dispatchEvent(new win.Event("input", { bubbles: true }));
    const matchSel = card.querySelector('[data-lh-cand-field="matchId"]');
    matchSel.value = "";
    matchSel.dispatchEvent(new win.Event("change", { bubbles: true }));
    card.querySelector('[data-lh-action="confirm-candidate"]').click();
    await flush(8);

    assert.strictEqual(confirmCalls.length, 1, "confirmCandidate invoked once");
    assert.strictEqual(confirmCalls[0].patch.title, "Bézout 等式构造性证明", "edited title passed to confirmCandidate");
    assert.strictEqual(confirmCalls[0].patch.matchId, null, "edited matchId='' passed as null");
    assert.ok(doc.querySelector('.lh-prop-item[data-lh-prop-id="prop_new_2"]'), "confirmed proposition rendered in Personal Propositions");
    console.log("PASS Phase 2 UI: harness-graph (j1ac hyperedges, deriveState, keyboard), empty state & Proposition Inbox");
  }

  // Test 4: Phase 1 Fixes F01, F06, F07, F09, F10, F13
  {
    // F09: ensureStore failure does NOT poison retry
    let failOnce = true;
    const { win, doc } = await bootPhase2Window({
      useStubAgent: true,
      skipAutoEnsureStore: true,
      beforeUi(w) {
        const origInit = w.LearnHarness.store.init;
        w.LearnHarness.store.init = async function () {
          if (failOnce) {
            failOnce = false;
            throw new Error("模拟存储初始化失败");
          }
          return origInit.apply(this, arguments);
        };
      }
    });
    win.location.hash = "#/j1ac/harness";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);
    assert.ok(doc.querySelector('[data-lh-action="retry-store-init"]'), "F09: retry button rendered on store init failure");
    doc.querySelector('[data-lh-action="retry-store-init"]').click();
    await flush(12);
    assert.ok(!doc.querySelector('[data-lh-action="retry-store-init"]'), "F09: store init succeeds on retry");

    // Memory-only storage notice shown in workbench and Data tab
    assert.ok(doc.querySelector(".lh-storage-notice"), "F09: memory-only storage notice rendered");

    // F01 & F07: Settings drafts preserved across test-connection; F07 toggles rememberKey ONLY on same bound URL
    doc.getElementById("lhHeaderSettingsBtn").click();
    await flush(6);
    const active = win.LearnHarness.store.getActiveProfile();
    await win.LearnHarness.store.saveProfile({
      id: active.id,
      name: "MyProfile",
      baseUrl: "https://api.example.com/v1",
      model: "gpt-4o-mini",
      keyless: false
    });
    await win.LearnHarness.store.setKey(active.id, "sk-keep-me", { remember: true });
    assert.strictEqual(win.LearnHarness.store.isKeyRemembered(active.id), true, "key starts remembered");
    win.LearnHarness.ui.openSettings();
    await flush(6);

    // Edit model & uncheck rememberKey WITHOUT typing key, then click test-connection (re-renders modal!)
    win.fetch = async () => ({
      ok: true,
      status: 200,
      async json() {
        return { choices: [{ message: { content: "pong" } }] };
      },
      async text() {
        return '{"choices":[{"message":{"content":"pong"}}]}';
      }
    });
    const modInp = doc.getElementById("lhSetModel");
    modInp.value = "gpt-4o-edited";
    modInp.dispatchEvent(new win.Event("input", { bubbles: true }));
    const remCb = doc.getElementById("lhSetRememberKey");
    remCb.checked = false;
    remCb.dispatchEvent(new win.Event("change", { bubbles: true }));

    doc.querySelector('[data-lh-action="test-connection"]').click();
    await flush(10);
    assert.strictEqual(doc.getElementById("lhSetModel").value, "gpt-4o-edited", "F01: edited model preserved across test-connection re-render");
    assert.strictEqual(doc.getElementById("lhSetRememberKey").checked, false, "F01: unchecked rememberKey preserved across re-render");

    // Save with same URL + unchecked rememberKey -> F07 toggles isKeyRemembered to false while preserving key
    doc.querySelector('[data-lh-action="save-settings"]').click();
    await flush(8);
    assert.strictEqual(win.LearnHarness.store.keyStatus(active.id), "ok", "F07: key remains ok on same URL");
    assert.strictEqual(win.LearnHarness.store.getKey(active.id), "sk-keep-me", "F07: key value preserved");
    assert.strictEqual(win.LearnHarness.store.isKeyRemembered(active.id), false, "F07: rememberKey toggled to false");

    // URL changed + toggled rememberKey -> does NOT rebind key automatically!
    const urlInp = doc.getElementById("lhSetBaseUrl");
    urlInp.value = "https://other.example.com/v1";
    urlInp.dispatchEvent(new win.Event("input", { bubbles: true }));
    doc.getElementById("lhSetRememberKey").checked = true;
    doc.getElementById("lhSetRememberKey").dispatchEvent(new win.Event("change", { bubbles: true }));
    doc.querySelector('[data-lh-action="save-settings"]').click();
    await flush(8);
    assert.strictEqual(win.LearnHarness.store.keyStatus(active.id), "url_changed", "F07: URL change still blocks automatic key rebinding");
    doc.querySelector('[data-lh-action="close-settings"]').click();
    await flush(6);

    // F06: Delete chat uses agent.deleteChat
    const cDel = await win.LearnHarness.store.createChat({ courseId: "j1ac", chapterKey: "ch1", kind: "teach", goal: "To delete" });
    win.APP.refresh();
    await flush(8);
    doc.querySelector(`[data-lh-action="delete-chat"][data-lh-chat-id="${cDel.id}"]`).click();
    await flush(8);
    assert.ok(win.LearnHarness.agent._deleted.includes(cDel.id), "F06: delete-chat calls agent.deleteChat");

    // F10: Per-thread side panel draft isolation
    win.LearnHarness.ui.openSidePanel({ threadKey: "t1", courseId: "j1ac", chapterKey: "ch1", title: "T1", visibleText: "V1", quote: "" });
    await flush(6);
    const sInp = doc.getElementById("lhSideInput");
    sInp.value = "Draft for thread 1";
    sInp.dispatchEvent(new win.Event("input", { bubbles: true }));
    win.LearnHarness.ui.openSidePanel({ threadKey: "t2", courseId: "j1ac", chapterKey: "ch1", title: "T2", visibleText: "V2", quote: "" });
    await flush(6);
    assert.strictEqual(doc.getElementById("lhSideInput").value, "", "F10: switching thread clears previous thread's draft from UI");
    win.LearnHarness.ui.openSidePanel({ threadKey: "t1", courseId: "j1ac", chapterKey: "ch1", title: "T1", visibleText: "V1", quote: "" });
    await flush(6);
    assert.strictEqual(doc.getElementById("lhSideInput").value, "Draft for thread 1", "F10: returning to thread 1 restores its draft");
    win.LearnHarness.ui.closeSidePanel();

    // F13: Selection popover strips closed <details> body (keeps summary) & resolves legal chapterKey (never "harness")
    win.location.hash = "#/j1ac/harness";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(8);
    const main = doc.getElementById("mainContent");
    main.innerHTML = `<div class="lh-turn-entry"><p id="selTarget">Pickable theorem phrase</p><details><summary>展开提示</summary><p>HIDDEN_COLLAPSED_PROOF</p></details></div>`;
    const targetNode = doc.getElementById("selTarget").firstChild;
    win.getSelection = () => ({
      toString: () => "Pickable theorem phrase",
      anchorNode: targetNode,
      rangeCount: 0
    });
    main.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true, clientX: 60, clientY: 80 }));
    await flush(6);
    doc.querySelector('[data-lh-action="ask-selection"]').click();
    await flush(6);
    const sInp2 = doc.getElementById("lhSideInput");
    sInp2.value = "Why?";
    doc.querySelector('[data-lh-action="send-side"]').click();
    await flush(6);
    const sideCall = win.LearnHarness.agent._lastSide;
    assert.ok(sideCall.visibleText.includes("展开提示"), "F13: summary retained");
    assert.ok(!sideCall.visibleText.includes("HIDDEN_COLLAPSED_PROOF"), "F13: collapsed details content stripped");
    assert.notStrictEqual(sideCall.chapterKey, "harness", "F13: chapterKey is never view name 'harness'");
    console.log("PASS Phase 2 UI: Phase 1 fixes F01, F06, F07, F09, F10, F13");
  }

  // Test 5: CSS & Theme / Bilingual / Responsive checks
  {
    const css = readText("assets/harness/harness.css");
    assert.ok(!/color:\s*(?:#fff\b|#ffffff\b|white\b)/i.test(css), "no hardcoded white text color in harness.css");
    assert.ok(!/fonts\.googleapis|cdn\.jsdelivr|unpkg\.com/i.test(css), "no external CDN links in harness.css");
    assert.ok(css.includes("@media (max-width: 960px)"), "narrow viewport <=960px rule present");
    assert.ok(css.includes("@media (max-width: 1480px)"), "docked <=1480px rule present");
    assert.ok(css.includes(".lh-timeline::before"), "evidence chronological timeline CSS present");
    assert.ok(css.includes(".lh-course-node"), "graph SVG node CSS present");
    console.log("PASS Phase 2 UI: CSS responsive, theme-token, and zero-CDN invariants");
  }

  console.log("phase2_ui.test.cjs: 5/5 passed");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});

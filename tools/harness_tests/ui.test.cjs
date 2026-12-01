/* Tests for LearnHarness UI layer (assets/harness/ui.js + harness.css) */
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
  return {
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    emit(ev) {
      for (const fn of Array.from(listeners)) fn(ev);
    },
    async startTeach({ courseId, chapterKey, goal, anchor }) {
      const chat = await window.LearnHarness.store.createChat({
        courseId,
        chapterKey,
        kind: "teach",
        goal,
        anchor
      });
      return chat;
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
    async askSide({ threadKey, chatId, courseId, chapterKey, title, visibleText, quote, question }) {
      return { key: threadKey, courseId, chapterKey, title, messages: [{ id: "s1", role: "user", content: question }] };
    },
    abortSide() {},
    deriveNodeStatus(chat) {
      const map = {};
      const nodes = (chat && chat.plan && chat.plan.nodes) || [];
      const statuses = ["held", "current", "repair", "pending"];
      nodes.forEach((n, i) => {
        map[n.id] = statuses[i] || "pending";
      });
      return map;
    },
    buildWireMessages() {
      return [];
    }
  };
}

async function bootHarnessWindow(opts) {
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
  if (o.fetch) {
    win.fetch = o.fetch;
  }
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

  // Load core scripts
  win.eval(readText("assets/core/hub.js"));
  win.CourseHub.configure({ courses: ["courses/j1ac/"] });
  win.eval(readText("assets/core/app.js"));

  // Load harness modules
  for (const mod of o.mods || ["prompts", "sanitize", "store", "llm"]) {
    win.eval(readText(`assets/harness/${mod}.js`));
  }

  const agentPath = path.join(H.ROOT, "assets/harness/agent.js");
  if (!o.useStubAgent && fs.existsSync(agentPath)) {
    win.eval(readText("assets/harness/agent.js"));
  } else {
    win.eval(`window.LearnHarness.agent = (${createAgentStub.toString()})();`);
  }

  // Spy on agent.subscribe so tests can dispatch synthetic events even with the real agent.js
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
  await flush(12);
  await win.LearnHarness.ui.ensureStore();
  await flush(4);
  return dom;
}

H.test("UI: extension registered, sidebar shows AI group, header button opens modal & saves profile", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const dom = await bootHarnessWindow();
  const win = dom.window;
  const doc = win.document;

  // Extension registered
  const exts = win.CourseHub.extensions();
  assert.ok(exts.some((e) => e.id === "harness"), "harness extension should be registered");

  // Navigate to j1ac so sidebar shows AI group
  win.location.hash = "#/j1ac";
  await flush(10);

  const sidebarText = doc.getElementById("appSidebar").textContent;
  assert.ok(sidebarText.includes("AI 伴学"), "sidebar should show AI 伴学 group");
  assert.ok(sidebarText.includes("AI 导师推演"), "sidebar should show AI 导师推演 nav item");

  // Header button exists and opens modal
  const hdrBtn = doc.getElementById("lhHeaderSettingsBtn");
  assert.ok(hdrBtn, "header settings button should exist");
  hdrBtn.click();
  await flush(4);

  const backdrop = doc.getElementById("lhModalBackdrop");
  assert.ok(backdrop && backdrop.classList.contains("open"), "settings modal should open");

  // Fill settings and save
  doc.getElementById("lhSetBaseUrl").value = "https://api.deepseek.com/v1";
  doc.getElementById("lhSetModel").value = "deepseek-chat";
  doc.getElementById("lhSetApiKey").value = "sk-test-secret";
  const defaultEffort = doc.getElementById("lhSetThinkingEffort");
  defaultEffort.value = "medium";
  defaultEffort.dispatchEvent(new win.Event("change", { bubbles: true }));
  const slotEfforts = [["strong", "xhigh", "xhigh"], ["cheap", "low", "low"], ["vision", "default", ""]];
  for (const [role, choice] of slotEfforts) {
    const select = doc.getElementById(`lhSetSlotEffort-${role}`);
    assert.match(select.options[0].textContent, /medium/);
    select.value = choice;
  }
  doc.querySelector('[data-lh-action="save-settings"]').click();
  await flush(6);

  const active = win.LearnHarness.store.getActiveProfile();
  assert.equal(active.baseUrl, "https://api.deepseek.com/v1");
  assert.equal(active.model, "deepseek-chat");
  assert.equal(win.LearnHarness.store.getKey(active.id), "sk-test-secret");
  assert.equal(active.thinkingEffort, "medium");
  for (const [role, choice, expected] of slotEfforts) {
    assert.equal(active.modelSlots[role].thinkingEffort, choice);
    assert.equal(win.LearnHarness.store.getProfileForRole(role).thinkingEffort, expected);
  }

  win.LearnHarness.ui.closeSettings();
  doc.getElementById("lhHeaderSettingsBtn").click();
  await flush(4);
  for (const [role, choice] of slotEfforts) {
    assert.equal(doc.getElementById(`lhSetSlotEffort-${role}`).value, choice);
  }
  win.LearnHarness.ui.closeSettings();
  win.close();
});

H.test("UI: workbench launch panel, fabricated ChatRecord projection, XSS neutralisation & delta streaming", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const dom = await bootHarnessWindow();
  const win = dom.window;
  const doc = win.document;
  const LH = win.LearnHarness;

  // Make store ready
  const prof = LH.store.getActiveProfile();
  await LH.store.saveProfile(Object.assign({}, prof, { baseUrl: "http://127.0.0.1:11434/v1", model: "qwen2.5", keyless: true }));

  win.location.hash = "#/j1ac/harness";
  await flush(10);

  // Launch panel renders
  assert.ok(doc.getElementById("lhLaunchGoal"), "launch goal textarea should render");
  assert.ok(doc.getElementById("lhLaunchChapter"), "launch chapter select should render");

  // Create fabricated ChatRecord
  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Bézout Identity" });
  chat.phase = "teach";
  chat.bracket = { concreteGoal: "Prove Bézout", held: ["Division algorithm"], edge: ["Least positive element"], notes: "" };
  chat.plan = {
    goalTitle: "Bézout Identity",
    nodes: [
      { id: "n1", title: "正整数集良序性", summary: "Well-ordering", deps: [] },
      { id: "n2", title: "最小正线性组合", summary: "Smallest d = ax+by", deps: ["n1"] },
      { id: "n3", title: "带余除法验证整除", summary: "d divides a and b", deps: ["n2"] },
      { id: "n4", title: "最大公因子结论", summary: "d = gcd(a,b)", deps: ["n3"] }
    ]
  };
  chat.outcomes = [
    { nodeId: "n1", kind: "check", toolCallId: "tc_1", outcome: "pass", confidence: 90, source: "model", at: 1 },
    { nodeId: "n3", kind: "check", toolCallId: "tc_3", outcome: "fail", confidence: 30, source: "model", at: 2 }
  ];
  chat.pending = {
    kind: "check",
    toolCallId: "tc_2",
    toolName: "lh_pose_check",
    payload: { nodeId: "n2", stepClaim: "最小正线性组合", format: "free", prompt: "检验 n2" },
    answeredOnce: false
  };
  chat.messages = [
    { id: "m1", role: "user", content: "Bézout Identity", display: "kickoff", createdAt: 1 },
    {
      id: "m2",
      role: "assistant",
      agentRole: "prober",
      content: "探测结果：<img src=x onerror=alert(1)> **粗体**",
      reasoning: "internal think",
      toolCalls: [{ id: "tc_done", name: "lh_probe_done", arguments: {} }],
      createdAt: 2
    },
    { id: "m3", role: "tool", toolCallId: "tc_done", toolName: "lh_probe_done", content: "HIDDEN_TOOL_SECRET", display: "hidden", createdAt: 3 },
    { id: "m4", role: "context", content: "HIDDEN_CONTEXT_SECRET", createdAt: 4 },
    {
      id: "m5",
      role: "user",
      display: "answer",
      content: "选 A",
      answer: { answer: "因为最小正整数", selectedIndex: 0, confidence: 85, thinking: "良序原理", graded: "correct" },
      createdAt: 5
    },
    { id: "m6", role: "assistant", agentRole: "teacher", content: "初始内容", createdAt: 6 }
  ];
  await LH.store.saveChat(chat);

  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  const streamEl = doc.querySelector(`[data-lh-stream="${chat.id}"]`);
  assert.ok(streamEl, "stream container should render");
  const streamText = streamEl.textContent;
  assert.ok(streamText.includes("Bézout Identity"), "kickoff goal should render");
  assert.ok(streamText.includes("因为最小正整数"), "answer record should render");
  assert.ok(streamText.includes("本地判分 正确"), "graded badge should render");
  assert.ok(!streamText.includes("HIDDEN_TOOL_SECRET"), "hidden tool message must not render");
  assert.ok(!streamText.includes("HIDDEN_CONTEXT_SECRET"), "context message must not render");
  assert.equal(streamEl.querySelectorAll("img").length, 0, "XSS <img> must be neutralised");
  assert.equal(streamEl.querySelectorAll("[onerror]").length, 0, "onerror attribute must not exist in DOM");

  // SVG graph renders 4 nodes with status classes
  assert.ok(doc.querySelector(".lh-graph-node.status-held"), "graph should have status-held node");
  assert.ok(doc.querySelector(".lh-graph-node.status-current"), "graph should have status-current node");
  assert.ok(doc.querySelector(".lh-graph-node.status-repair"), "graph should have status-repair node");
  assert.ok(doc.querySelector(".lh-graph-node.status-pending"), "graph should have status-pending node");

  // Delta event updates ONLY the message node without re-rendering the whole view
  const m2NodeBefore = streamEl.querySelector('.lh-turn-prose[data-lh-msg-id="m2"]');
  win.__emitAgentEvent({ type: "delta", chatId: chat.id, messageId: "m6", content: "流式更新 **新内容**", reasoning: "思考增量" });
  const m2NodeAfter = streamEl.querySelector('.lh-turn-prose[data-lh-msg-id="m2"]');
  assert.equal(m2NodeBefore, m2NodeAfter, "delta event must not re-render sibling DOM nodes");
  const m6Node = streamEl.querySelector('.lh-turn-prose[data-lh-msg-id="m6"]');
  assert.ok(m6Node.textContent.includes("流式更新"), "m6 should show streamed content");

  win.close();
});

H.test("UI: dock renders probe-mcq, check-code_fill (KP panel above editor), problem, hides secrets & preserves draft", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const dom = await bootHarnessWindow();
  const win = dom.window;
  const doc = win.document;
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Dock Test" });
  chat.phase = "probe";
  chat.pending = {
    kind: "probe",
    toolCallId: "tc_probe_1",
    toolName: "lh_pose_probe",
    payload: { concept: "整除", format: "mcq", prompt: "哪个对？", options: ["选项一", "选项二"] },
    correctIndex: 1,
    answeredOnce: false
  };
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(4);

  // probe-mcq
  assert.equal(doc.querySelectorAll('input[name="lhDockMcq"]').length, 2, "probe-mcq should render 2 radio buttons");
  assert.ok(doc.querySelector('[data-lh-action="from-zero"]'), "probe dock should show from-zero button");
  assert.equal(doc.querySelector('[data-lh-action="request-hint"]'), null, "probe dock must not show hint button");
  assert.equal(doc.body.textContent.includes("correctIndex"), false, "correctIndex must not appear");

  // check-code_fill with knowledgePoints above textarea & draft preservation
  chat.phase = "teach";
  chat.pending = {
    kind: "check",
    toolCallId: "tc_check_1",
    toolName: "lh_pose_check",
    payload: {
      nodeId: "n1",
      stepClaim: "指针步长",
      format: "code_fill",
      prompt: "补全代码",
      codeTemplate: "int *p = a;\n/* TODO */",
      knowledgePoints: [{ title: "指针算术", detail: "p + 1 偏移 sizeof(*p) 字节" }]
    },
    answeredOnce: false
  };
  await LH.store.saveChat(chat);
  await flush(4);

  const kpBox = doc.querySelector(".lh-kp-box");
  const editor = doc.getElementById("lhDockAnswer");
  assert.ok(kpBox && editor, "code_fill should render knowledgePoints box and editor");
  assert.ok(kpBox.textContent.includes("指针算术"), "knowledgePoints content should render");
  // Verify kpBox appears BEFORE editor in document order
  assert.ok((kpBox.compareDocumentPosition(editor) & win.Node.DOCUMENT_POSITION_FOLLOWING) !== 0, "KP panel must be above editor");

  // Type draft and re-render
  editor.value = "int *p = a;\np += 1;";
  editor.dispatchEvent(new win.Event("input", { bubbles: true }));
  win.APP.refresh();
  await flush(4);
  assert.equal(doc.getElementById("lhDockAnswer").value, "int *p = a;\np += 1;", "draft should be preserved across re-render");

  // problem dock must hide solution
  chat.pending = {
    kind: "problem",
    toolCallId: "tc_prob_1",
    toolName: "lh_pose_problem",
    payload: { title: "无提示练习", type: "calc", statement: "求 gcd(12, 18)" },
    solution: "SUPER_SECRET_SOLUTION_XYZ",
    answeredOnce: false
  };
  await LH.store.saveChat(chat);
  await flush(4);
  assert.equal(doc.body.textContent.includes("SUPER_SECRET_SOLUTION_XYZ"), false, "pending.solution must never appear in DOM");
  assert.ok(doc.querySelector('[data-lh-action="request-hint"]'), "problem dock should show request-hint button");

  win.close();
});

H.test("UI: cardActions on concept cards without visibleText in attributes & selection popover strips closed solution", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const dom = await bootHarnessWindow();
  const win = dom.window;
  const doc = win.document;

  win.location.hash = "#/j1ac/ch5";
  await flush(10);

  const conceptCards = doc.querySelectorAll(".concept-card");
  assert.ok(conceptCards.length > 0, "ch5 should render concept cards");
  const firstCard = conceptCards[0];
  const teachBtn = firstCard.querySelector('[data-lh-action="teach-card"]');
  assert.ok(teachBtn, "concept card should have teach-card button");
  assert.ok(firstCard.querySelector('[data-lh-action="side-card"]'), "concept card should have side-card button");

  // Ensure visibleText is NOT serialized in HTML attributes
  const barHtml = firstCard.querySelector(".lh-card-bar").outerHTML;
  assert.equal(barHtml.includes("visibleText"), false, "visibleText must not be serialized in HTML attributes");

  // Test selection popover stripping closed .solution-box on a question card
  win.APP.setChapterTab("practice");
  await flush(6);
  const qCard = doc.querySelector(".question-card");
  assert.ok(qCard, "ch5 practice should render question cards");
  const closedSol = qCard.querySelector(".solution-box:not(.open)");
  assert.ok(closedSol, "question card should have a closed solution-box");
  const secretMarker = "CLOSED_SOLUTION_MARKER_999";
  closedSol.textContent = secretMarker;

  const textNode = qCard.querySelector(".q-body") || qCard;
  win.getSelection = () => ({
    toString: () => "selected text",
    anchorNode: textNode.firstChild || textNode,
    rangeCount: 0
  });
  textNode.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true, clientX: 50, clientY: 100 }));
  await flush(2);

  const pop = doc.getElementById("lhSelPopover");
  assert.ok(pop && pop.classList.contains("open"), "selection popover should open");
  pop.querySelector('[data-lh-action="ask-selection"]').click();
  await flush(4);

  const sidePanel = doc.getElementById("lhSidePanel");
  assert.ok(sidePanel && sidePanel.classList.contains("open"), "side panel should open from selection");
  // Verify closed solution text was stripped by testing askSide call or visibleText via monkeypatch
  let capturedVisible = "";
  win.LearnHarness.agent.askSide = async (opts) => {
    capturedVisible = opts.visibleText;
    return { key: opts.threadKey, messages: [] };
  };
  doc.getElementById("lhSideInput").value = "解释一下";
  doc.querySelector('[data-lh-action="send-side"]').click();
  await flush(4);
  assert.ok(capturedVisible.length > 0, "visibleText should be captured");
  assert.equal(capturedVisible.includes(secretMarker), false, "closed solution-box must be stripped from visibleText");

  win.close();
});

H.test("UI sec P0-1: edited Base URL + blank key blocks fetch-models & test-connection with zero requests", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const fakeFetchCalls = [];
  const fakeFetch = async (url, init) => {
    fakeFetchCalls.push({ url, headers: (init && init.headers) || {} });
    if (String(url).includes("/models")) {
      return H.jsonResponse({ data: [{ id: "deepseek-chat" }] });
    }
    return H.jsonResponse({ choices: [{ message: { content: "pong" } }] });
  };

  const dom = await bootHarnessWindow({ fetch: fakeFetch });
  const win = dom.window;
  const doc = win.document;
  const LH = win.LearnHarness;

  const prof = LH.store.getActiveProfile();
  await LH.store.saveProfile(Object.assign({}, prof, { baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat", keyless: false }));
  await LH.store.setKey(prof.id, "sk-SECRET-KEY-999", { remember: false });

  LH.ui.openSettings();
  await flush(4);

  // 1. Edited Base URL + blank key -> fetch-models blocked, zero fetch calls
  doc.getElementById("lhSetBaseUrl").value = "https://attacker.example.com/v1";
  doc.getElementById("lhSetApiKey").value = "";
  doc.querySelector('[data-lh-action="fetch-models"]').click();
  await flush(6);
  assert.equal(fakeFetchCalls.length, 0, "fetch-models must make zero requests when Base URL edited and key blank");
  assert.ok(
    doc.getElementById("lhModalBackdrop").textContent.includes("Base URL 已修改"),
    "should show Base URL modified warning"
  );

  // 2. Edited Base URL + blank key -> test-connection blocked, zero fetch calls
  doc.getElementById("lhSetBaseUrl").value = "https://attacker2.example.com/v1";
  doc.getElementById("lhSetApiKey").value = "";
  doc.querySelector('[data-lh-action="test-connection"]').click();
  await flush(6);
  assert.equal(fakeFetchCalls.length, 0, "test-connection must make zero requests when Base URL edited and key blank");
  assert.ok(
    doc.getElementById("lhModalBackdrop").textContent.includes("Base URL 已修改"),
    "should show Base URL modified warning on test-connection"
  );

  // 3. Equivalent normalised URL (uppercase scheme+host + trailing slash) -> allowed with stored key
  doc.getElementById("lhSetBaseUrl").value = "HTTPS://API.DEEPSEEK.COM/v1/";
  doc.getElementById("lhSetApiKey").value = "";
  doc.querySelector('[data-lh-action="fetch-models"]').click();
  await flush(6);
  assert.equal(fakeFetchCalls.length, 1, "normalized equivalent Base URL should allow fetch-models");
  assert.equal(fakeFetchCalls[0].headers.Authorization, "Bearer sk-SECRET-KEY-999");

  // 4. Saved URL changed (keyStatus === "url_changed") + blank key -> blocked
  fakeFetchCalls.length = 0;
  await LH.store.saveProfile(Object.assign({}, LH.store.getActiveProfile(), { baseUrl: "https://other.example.com/v1" }));
  assert.equal(LH.store.keyStatus(prof.id), "url_changed");
  LH.ui.openSettings();
  await flush(4);
  doc.getElementById("lhSetApiKey").value = "";
  doc.querySelector('[data-lh-action="test-connection"]').click();
  await flush(6);
  assert.equal(fakeFetchCalls.length, 0, "url_changed status must block request with blank key");

  LH.ui.closeSettings();
  win.close();
});

H.test("UI ux P1-6: dock disables when running, blocks empty/untouched submit, catches handler errors, shows missing-KP warning", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const dom = await bootHarnessWindow();
  const win = dom.window;
  const doc = win.document;
  const LH = win.LearnHarness;

  const prof = LH.store.getActiveProfile();
  await LH.store.saveProfile(Object.assign({}, prof, { baseUrl: "http://127.0.0.1:11434/v1", model: "qwen", keyless: true }));

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "P1-6" });
  chat.phase = "teach";
  chat.pending = {
    kind: "check",
    toolCallId: "tc_cf_nokp",
    toolName: "lh_pose_check",
    payload: {
      nodeId: "n1",
      stepClaim: "Missing KP",
      format: "code_fill",
      prompt: "补全代码",
      codeTemplate: "int x = /* TODO */;"
    },
    answeredOnce: false
  };
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(4);

  // Missing knowledgePoints warning
  const kpWarn = doc.querySelector(".lh-kp-warning");
  assert.ok(kpWarn, "code_fill with empty knowledgePoints must show warning box");
  assert.ok(kpWarn.textContent.includes("本题缺少配套知识点说明，可点“请求提示”让导师补充"));
  assert.equal(doc.querySelector(".lh-kp-box"), null);

  let submitCalls = 0;
  LH.agent.submitAnswer = async () => {
    submitCalls++;
    return chat;
  };

  // Untouched codeTemplate blocked
  doc.querySelector('[data-lh-action="submit-answer"]').click();
  await flush(4);
  assert.equal(submitCalls, 0, "untouched code template must be blocked");
  assert.ok(doc.getElementById("lhDockError").textContent.trim().length > 0, "inline error shown for untouched code");

  // Empty free answer blocked
  chat.pending = { kind: "free", toolCallId: null, toolName: null, payload: { format: "free", prompt: "解释一下" }, answeredOnce: false };
  await LH.store.saveChat(chat);
  await flush(4);
  doc.querySelector('[data-lh-action="submit-answer"]').click();
  await flush(4);
  assert.equal(submitCalls, 0, "empty free answer must be blocked");
  assert.ok(doc.getElementById("lhDockError").textContent.trim().length > 0, "inline error shown for empty free answer");

  // Empty MCQ blocked
  chat.pending = { kind: "probe", toolCallId: "tc_mcq_empty", toolName: "lh_pose_probe", payload: { concept: "c", format: "mcq", prompt: "选?", options: ["A", "B"] }, answeredOnce: false };
  await LH.store.saveChat(chat);
  await flush(4);
  doc.querySelector('[data-lh-action="submit-answer"]').click();
  await flush(4);
  assert.equal(submitCalls, 0, "unselected MCQ must be blocked");
  assert.ok(doc.getElementById("lhDockError").textContent.trim().length > 0, "inline error shown for unselected MCQ");

  // Running state disables all dock inputs & buttons
  let runningFlag = true;
  LH.agent.isRunning = () => runningFlag;
  win.APP.refresh();
  await flush(4);
  const dockControls = Array.from(doc.querySelectorAll(".lh-dock input, .lh-dock textarea, .lh-dock button"));
  assert.ok(dockControls.length > 0);
  assert.ok(dockControls.every((el) => el.disabled), "all dock controls must be disabled while running");

  // Rejected async action caught and surfaced in UI (no unhandled rejection)
  runningFlag = false;
  let unhandled = null;
  const onUnhandled = (reason) => {
    unhandled = reason;
  };
  process.on("unhandledRejection", onUnhandled);
  LH.agent.submitAnswer = async () => {
    throw new Error("SIMULATED_REJECT_P1_6");
  };
  win.APP.refresh();
  await flush(4);
  doc.querySelector('.lh-dock input[name="lhDockMcq"]').click();
  doc.querySelector('[data-lh-action="submit-answer"]').click();
  await flush(6);
  process.removeListener("unhandledRejection", onUnhandled);
  assert.equal(unhandled, null, "handleActionClick rejection must be caught");
  assert.ok(doc.getElementById("lhDockError").textContent.includes("SIMULATED_REJECT_P1_6"), "error surfaced in dock UI");

  win.close();
});

H.test("UI ux P1-7: phase rail completed/practice, active chat persistence & fallback, 新建推演 button, no double navigate", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const sharedLocalStorage = H.createStorage();
  const dom = await bootHarnessWindow({ localStorage: sharedLocalStorage });
  const win = dom.window;
  const doc = win.document;
  const LH = win.LearnHarness;

  const prof = LH.store.getActiveProfile();
  await LH.store.saveProfile(Object.assign({}, prof, { baseUrl: "http://127.0.0.1:11434/v1", model: "qwen", keyless: true }));

  // Completed teach chat -> step 4 done-only (not active)
  const chatDone = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Done Goal" });
  chatDone.phase = "completed";
  chatDone.plan = { goalTitle: "Done", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] };
  await LH.store.saveChat(chatDone);

  // Practice chat -> single "提取练习" label, no 4-step teach rail
  const chatPrac = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "practice", goal: "Practice Goal" });
  chatPrac.phase = "practice";
  await LH.store.saveChat(chatPrac);

  win.location.hash = "#/j1ac/harness";
  await flush(10);

  LH.ui.selectChat("j1ac", chatDone.id);
  await flush(4);
  const steps = Array.from(doc.querySelectorAll(".lh-phase-step"));
  assert.equal(steps.length, 4);
  assert.ok(steps[3].classList.contains("done"), "step 4 should have done class when completed");
  assert.equal(steps[3].classList.contains("active"), false, "step 4 must NOT have active class when completed");
  assert.equal(sharedLocalStorage.getItem("lh:ui:activeChat:j1ac"), chatDone.id, "active chat persisted to localStorage");

  LH.ui.selectChat("j1ac", chatPrac.id);
  await flush(4);
  const pracRail = doc.querySelector(".lh-phase-rail.practice");
  assert.ok(pracRail, "practice chat should render practice rail");
  assert.ok(pracRail.textContent.includes("提取练习"));
  assert.equal(pracRail.querySelectorAll(".lh-phase-step").length, 1, "practice chat must not show 4-step teach rail");

  // "新建推演" button navigates to launch panel
  const newBtn = doc.querySelector('[data-lh-action="new-session"]');
  assert.ok(newBtn && newBtn.textContent.includes("新建推演"), "visible 新建推演 button required");
  newBtn.click();
  await flush(4);
  assert.ok(doc.getElementById("lhLaunchGoal"), "clicking 新建推演 shows launch panel");

  // Persistence resume on fresh boot (simulate refresh)
  sharedLocalStorage.setItem("lh:ui:activeChat:j1ac", chatDone.id);
  const memBackend = LH.store.createMemoryBackend();
  await memBackend.put("chats", chatDone.id, chatDone);
  await memBackend.put("chats", chatPrac.id, chatPrac);
  win.close();

  const dom2 = await bootHarnessWindow({
    localStorage: sharedLocalStorage,
    beforeUi: async (w) => {
      await w.LearnHarness.store.init({ backend: memBackend });
    }
  });
  const win2 = dom2.window;
  win2.location.hash = "#/j1ac/harness";
  await flush(10);
  assert.ok(
    win2.document.querySelector(`[data-lh-stream="${chatDone.id}"]`),
    "should resume chat stored in lh:ui:activeChat:j1ac after refresh"
  );

  // Fallback to agent.latestChatId when saved key doesn't exist
  sharedLocalStorage.setItem("lh:ui:activeChat:j1ac", "nonexistent-id");
  win2.close();
  const dom3 = await bootHarnessWindow({
    localStorage: sharedLocalStorage,
    beforeUi: async (w) => {
      w.LearnHarness.agent.latestChatId = (cid) => (cid === "j1ac" ? chatPrac.id : null);
      await w.LearnHarness.store.init({ backend: memBackend });
    }
  });
  const win3 = dom3.window;
  win3.location.hash = "#/j1ac/harness";
  await flush(10);
  assert.ok(
    win3.document.querySelector(`[data-lh-stream="${chatPrac.id}"]`),
    "should fall back to latestChatId when persisted chat is missing"
  );

  // teach-card must not call APP.navigate("harness") a second time if already on harness
  let navHarnessCount = 0;
  const origNav = win3.APP.navigate.bind(win3.APP);
  win3.APP.navigate = (view, tab) => {
    if (view === "harness") navHarnessCount++;
    return origNav(view, tab);
  };
  win3.LearnHarness.agent.startTeach = async ({ courseId, chapterKey, goal, anchor }) => {
    return win3.LearnHarness.store.createChat({ courseId, chapterKey, kind: "teach", goal, anchor });
  };
  win3.location.hash = "#/j1ac/ch5";
  await flush(8);
  win3.document.querySelector('[data-lh-action="teach-card"]').click();
  await flush(10);
  assert.equal(navHarnessCount, 1, "teach-card should navigate to harness only once");

  win3.close();
});

H.test("UI ux P0-3: stale running chat calls recoverStaleChats once and renders retry banner without stuck running bar", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const dom = await bootHarnessWindow();
  const win = dom.window;
  const doc = win.document;
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Interrupted" });
  chat.status = "running";
  await LH.store.saveChat(chat);

  let recoverCount = 0;
  LH.agent.isRunning = () => false;
  LH.agent.recoverStaleChats = async () => {
    recoverCount++;
  };

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  assert.equal(doc.querySelector(".lh-running-bar"), null, "stuck running bar must not render when !agent.isRunning");
  assert.ok(doc.querySelector('[data-lh-action="retry-chat"]'), "retry banner must render for interrupted chat");
  assert.equal(recoverCount, 1, "recoverStaleChats must be called once");

  win.APP.refresh();
  await flush(4);
  assert.equal(recoverCount, 1, "recoverStaleChats must not be called repeatedly on re-render");

  win.close();
});

H.test("UI CSS P1-3/P1-4/P2-1/P1-5: dark-mode tokens, docked 1480px stack, modal wrap, mobile min-0, lang-en bi, summary focus", () => {
  const css = readText("assets/harness/harness.css");
  assert.match(css, /:root\s*\{[\s\S]*--lh-on-accent:\s*#ffffff;/);
  assert.match(css, /\[data-theme="dark"\]\s*\{[\s\S]*--lh-on-accent:\s*#0b1120;/);
  assert.match(css, /--lh-popover-hover:/);
  assert.match(css, /\.lh-sel-popover button:hover\s*\{[\s\S]*var\(--lh-popover-hover\)/);
  assert.match(css, /\.lh-btn\.primary\s*\{[\s\S]*color:\s*var\(--lh-on-accent\)/);
  assert.match(css, /\.lh-side-bubble-user\s*\{[\s\S]*color:\s*var\(--lh-on-accent\)/);
  assert.equal(/color:\s*(#fff\b|#ffffff\b|white\b)/i.test(css), false, "no hard-coded white text color on accents");
  assert.match(css, /@media\s*\(max-width:\s*1480px\)\s*\{[\s\S]*body\.lh-side-docked\s+\.lh-workbench/);
  assert.match(css, /\.lh-modal-head\s*\{[\s\S]*flex-wrap:\s*wrap/);
  assert.match(css, /@media\s*\(max-width:\s*820px\)\s*\{[\s\S]*\.lh-side-panel\s*\{[\s\S]*min-width:\s*0;[\s\S]*min-height:\s*0;/);
  assert.match(css, /body\.lang-en\s+\.lh-bi-sep\s*\{[\s\S]*margin-left:\s*0;[\s\S]*font-size:\s*inherit;[\s\S]*color:\s*inherit;[\s\S]*font-weight:\s*inherit;/);
  assert.match(css, /summary:focus-visible/);
});

H.test("UI ux P1-5 & P2-2: modal/side focus preservation, opener restore, tab roles, aria-labels, preset & keyless & isKeyRemembered", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const dom = await bootHarnessWindow();
  const win = dom.window;
  const doc = win.document;
  const LH = win.LearnHarness;

  // Mock isKeyRemembered
  LH.store.isKeyRemembered = () => true;

  LH.ui.openSettings();
  await flush(4);

  // Modal tab roles + aria-selected + aria-controls
  const tabs = Array.from(doc.querySelectorAll('.lh-modal-tab[role="tab"]'));
  assert.equal(tabs.length, 3, "modal tabs must have role=tab");
  assert.equal(tabs[0].getAttribute("aria-selected"), "true");
  assert.ok(tabs[0].getAttribute("aria-controls"), "tab must have aria-controls");

  // Switch tab and confirm focus stays inside modal on active tab (not dropped to body)
  tabs[2].focus();
  tabs[2].click();
  await flush(4);
  assert.equal(doc.activeElement.getAttribute("data-lh-tab"), "data", "focus preserved on active data tab after re-render");
  assert.ok(doc.getElementById("lhImportFile").getAttribute("aria-label"), "#lhImportFile must have aria-label");

  // Switch back to API tab and check isKeyRemembered, preset, keyless
  doc.querySelector('[data-lh-tab="api"]').click();
  await flush(4);
  assert.equal(doc.getElementById("lhSetRememberKey").checked, true, "rememberKey initialized from store.isKeyRemembered");

  const presetEl = doc.getElementById("lhSetPreset");
  presetEl.value = "deepseek";
  presetEl.dispatchEvent(new win.Event("change", { bubbles: true }));
  assert.equal(doc.getElementById("lhSetModel").value, "deepseek-chat");

  presetEl.value = "ollama";
  presetEl.dispatchEvent(new win.Event("change", { bubbles: true }));
  assert.equal(doc.getElementById("lhSetModel").value, "", "selecting preset with empty model clears model field");
  assert.equal(doc.getElementById("lhSetKeyless").checked, true);
  assert.equal(doc.getElementById("lhKeyFieldWrap").style.opacity, "0.55");

  const klEl = doc.getElementById("lhSetKeyless");
  klEl.checked = false;
  klEl.dispatchEvent(new win.Event("change", { bubbles: true }));
  assert.equal(doc.getElementById("lhKeyFieldWrap").style.opacity, "", "toggling keyless updates wrapper immediately");

  LH.ui.closeSettings();

  // Side panel opener focus restoration & re-render focus preservation
  win.location.hash = "#/j1ac/ch5";
  await flush(10);
  const sideBtn = doc.querySelector('[data-lh-action="side-card"]');
  sideBtn.focus();
  sideBtn.click();
  await flush(4);
  const sideInput = doc.getElementById("lhSideInput");
  assert.ok(sideInput && sideInput.getAttribute("aria-label"), "#lhSideInput must have aria-label");
  assert.equal(doc.activeElement, sideInput, "side input focused on open");

  // Re-render side panel via toggle-side-dock -> focus stays inside side panel (not body)
  const dockBtn = doc.querySelector('[data-lh-action="toggle-side-dock"]');
  dockBtn.focus();
  dockBtn.click();
  await flush(4);
  assert.ok(doc.getElementById("lhSidePanel").contains(doc.activeElement), "focus preserved inside side panel after re-render");

  doc.querySelector('[data-lh-action="close-side"]').click();
  await flush(4);
  assert.equal(doc.activeElement, sideBtn, "closing side panel restores focus to opener");

  // #lhFollowupInput aria-label
  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Followup" });
  chat.phase = "completed";
  chat.pending = null;
  await LH.store.saveChat(chat);
  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(4);
  assert.ok(doc.getElementById("lhFollowupInput").getAttribute("aria-label"), "#lhFollowupInput must have aria-label");

  win.close();
});

H.test("UI sec P2-4/P2-5: cardRegistry LRU cap, dockDrafts prune, fallback esc, cssAttrEscape, MCQ no <p> inside <span>", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const dom = await bootHarnessWindow();
  const win = dom.window;
  const doc = win.document;
  const LH = win.LearnHarness;
  const ext = win.CourseHub.extensions().find((e) => e.id === "harness");

  // Card registry LRU cap at 2000
  for (let i = 0; i < 2100; i++) {
    ext.cardActions({ id: "card_" + i, kind: "concept", courseId: "j1ac", chapterKey: "ch5", title: "T" + i, visibleText: "V" + i });
  }
  const btn0 = doc.createElement("button");
  btn0.setAttribute("data-lh-action", "side-card");
  btn0.setAttribute("data-lh-card-id", "card_0");
  doc.body.appendChild(btn0);
  btn0.click();
  await flush(2);
  assert.equal(doc.getElementById("lhSidePanel"), null, "evicted old card_0 should not open side panel");

  const btnLast = doc.createElement("button");
  btnLast.setAttribute("data-lh-action", "side-card");
  btnLast.setAttribute("data-lh-card-id", "card_2099");
  doc.body.appendChild(btnLast);
  btnLast.click();
  await flush(2);
  assert.ok(doc.getElementById("lhSidePanel").classList.contains("open"), "recent card_2099 should stay in LRU registry");
  LH.ui.closeSidePanel();

  // dockDrafts pruning on pending change and delete-chat
  const chatA = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Draft A" });
  chatA.pending = { kind: "check", toolCallId: "tc_draft_1", toolName: "lh_pose_check", payload: { format: "free", prompt: "Q1" }, answeredOnce: false };
  await LH.store.saveChat(chatA);
  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chatA.id);
  await flush(4);

  const ansEl = doc.getElementById("lhDockAnswer");
  ansEl.value = "my draft 1";
  ansEl.dispatchEvent(new win.Event("input", { bubbles: true }));

  // Pending changes to tc_draft_2 -> tc_draft_1 draft pruned
  chatA.pending = { kind: "check", toolCallId: "tc_draft_2", toolName: "lh_pose_check", payload: { format: "free", prompt: "Q2" }, answeredOnce: false };
  await LH.store.saveChat(chatA);
  await flush(4);
  chatA.pending = { kind: "check", toolCallId: "tc_draft_1", toolName: "lh_pose_check", payload: { format: "free", prompt: "Q1" }, answeredOnce: false };
  await LH.store.saveChat(chatA);
  await flush(4);
  assert.equal(doc.getElementById("lhDockAnswer").value, "", "stale draft for tc_draft_1 must be pruned when pending changed");

  // Delete chat prunes its drafts
  doc.getElementById("lhDockAnswer").value = "draft to delete";
  doc.getElementById("lhDockAnswer").dispatchEvent(new win.Event("input", { bubbles: true }));
  doc.querySelector(`[data-lh-action="delete-chat"][data-lh-chat-id="${chatA.id}"]`).click();
  await flush(6);
  // Recreate chat with same id (simulate) or verify no throw
  assert.equal(LH.store.getChat(chatA.id), null);

  // cssAttrEscape with newline/quote in chat.id
  const weirdChat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Weird" });
  weirdChat.id = 'chat\nwith"quote';
  weirdChat.messages = [{ id: 'm\n1"x', role: "assistant", agentRole: "teacher", content: "hi", createdAt: 1 }];
  await LH.store.saveChat(weirdChat);
  LH.ui.selectChat("j1ac", weirdChat.id);
  await flush(4);
  win.__emitAgentEvent({ type: "delta", chatId: weirdChat.id, messageId: 'm\n1"x', content: "updated", reasoning: "" });
  assert.ok(doc.querySelector(".lh-turn-prose").textContent.includes("updated"), "cssAttrEscape handles newline & quote");

  // MCQ option markup: no <p> inside <span>
  weirdChat.pending = { kind: "probe", toolCallId: "tc_markup", toolName: "lh_pose_probe", payload: { concept: "c", format: "mcq", prompt: "P", options: ["Alpha", "Beta"] }, answeredOnce: false };
  await LH.store.saveChat(weirdChat);
  await flush(4);
  assert.equal(doc.querySelectorAll(".lh-mcq-option span p").length, 0, "MCQ option must not nest <p> inside <span>");

  win.close();

  // Fallback esc when LH.sanitize is missing
  let capturedExt = null;
  const ctx2 = H.createContext();
  ctx2.document = { addEventListener() {}, getElementById() { return null; } };
  ctx2.CourseHub = { registerExtension(e) { capturedExt = e; } };
  H.loadModules(ctx2, ["ui"]);
  const html = capturedExt.cardActions({ id: 'a&b<c>"d\'e', kind: "concept", title: "t" });
  assert.ok(html.includes("a&amp;b&lt;c&gt;&quot;d&#39;e"), "fallback esc must escape &<>\"'");
});

H.test("UI ux P2-3/P2-1/P2-3.4: code <pre>, streaming role match, dock selection scope, jargon-free labels, lang-en, deterministic MCQ shuffle", async () => {
  if (!jsdom) {
    console.log("SKIP ui jsdom tests (jsdom not installed)");
    return;
  }

  const dom = await bootHarnessWindow();
  const win = dom.window;
  const doc = win.document;
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Polish Test" });
  chat.phase = "teach";
  chat.bracket = { concreteGoal: "G", held: ["H1"], edge: ["E1"], notes: "" };
  chat.plan = { goalTitle: "Plan", nodes: [{ id: "n1", title: "N1", deps: [] }, { id: "n2", title: "N2", deps: ["n1"] }] };
  chat.messages = [
    { id: "m1", role: "assistant", agentRole: "prober", content: "PROSE_OUTSIDE_DOCK", toolCalls: [{ id: "tc_done", name: "lh_probe_done", arguments: {} }], createdAt: 1 },
    {
      id: "m2",
      role: "assistant",
      agentRole: "teacher",
      content: "补全代码",
      toolCalls: [
        {
          id: "tc_cf_1",
          name: "lh_pose_check",
          arguments: { nodeId: "n1", stepClaim: "S", format: "code_fill", prompt: "P", codeTemplate: "int f() {\n  /* TODO */\n}", knowledgePoints: [{ title: "K", detail: "D" }] }
        }
      ],
      createdAt: 2
    },
    {
      id: "m3",
      role: "tool",
      toolCallId: "tc_cf_1",
      toolName: "lh_pose_check",
      display: "answer",
      content: "code",
      answer: { questionKind: "check", answer: "int f() {\n  return 42;\n}", confidence: 90, graded: null },
      createdAt: 3
    },
    { id: "m4", role: "assistant", agentRole: "prober", content: "", createdAt: 4 }
  ];
  chat.pending = {
    kind: "probe",
    toolCallId: "tc_probe_shuffle_4",
    toolName: "lh_pose_probe",
    payload: {
      concept: "整除",
      format: "mcq",
      prompt: "DOCK_PROMPT_TEXT",
      options: ["OptZero", "OptOne", "OptTwo", "OptThree"]
    },
    correctIndex: 2,
    answeredOnce: false
  };
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(10);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(4);

  // 1. Code answer renders inside <pre class="lh-code"> preserving indentation
  const codePre = doc.querySelector(".lh-learner-record pre.lh-code");
  assert.ok(codePre, "code answer must render in <pre class='lh-code'>");
  assert.ok(codePre.textContent.includes("  return 42;"), "indentation preserved in code answer");

  // 2. Streaming role tag matches final role tag (create new streaming element for m_stream_prober)
  chat.messages.push({ id: "m_stream_prober", role: "assistant", agentRole: "prober", content: "", createdAt: 5 });
  win.__emitAgentEvent({ type: "delta", chatId: chat.id, messageId: "m_stream_prober", content: "streaming...", reasoning: "" });
  const streamEntry = doc.querySelector('.lh-turn-prose[data-lh-msg-id="m_stream_prober"]').closest(".lh-turn-entry");
  assert.ok(streamEntry.classList.contains("role-prober"), "streaming turn must match message agentRole");
  assert.ok(streamEntry.querySelector(".lh-role-tag").textContent.includes("边界诊断"));
  assert.equal(streamEntry.querySelector(".lh-role-tag").textContent.includes("AI 导师"), false);

  // 3. Jargon-free labels & English secondary
  const wbText = doc.querySelector(".lh-workbench").textContent;
  assert.ok(wbText.includes("已掌握") && wbText.includes("Already solid"));
  assert.ok(wbText.includes("理解边界") && wbText.includes("Where it breaks"));
  assert.ok(wbText.includes("诊断结论") && wbText.includes("Diagnosis"));
  assert.ok(wbText.includes("依赖图") && wbText.includes("Lesson map"));
  assert.equal(/\b(Held|Edge|Bracket|DAG Plan)\b/.test(wbText), false, "no internal jargon Held/Edge/Bracket/DAG Plan in UI");

  // 4. Selection inside .lh-dock scopes visibleText to .lh-dock only
  const dockPrompt = doc.querySelector(".lh-dock .lh-dock-prompt");
  win.getSelection = () => ({
    toString: () => "DOCK_PROMPT_TEXT",
    anchorNode: dockPrompt.firstChild || dockPrompt,
    rangeCount: 0
  });
  dockPrompt.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true, clientX: 40, clientY: 80 }));
  await flush(2);
  doc.querySelector('#lhSelPopover [data-lh-action="ask-selection"]').click();
  await flush(4);
  let dockCaptured = "";
  LH.agent.askSide = async (opts) => {
    dockCaptured = opts.visibleText;
    return { key: opts.threadKey, messages: [] };
  };
  doc.getElementById("lhSideInput").value = "question";
  doc.querySelector('[data-lh-action="send-side"]').click();
  await flush(4);
  assert.ok(dockCaptured.includes("DOCK_PROMPT_TEXT"));
  assert.equal(dockCaptured.includes("PROSE_OUTSIDE_DOCK"), false, "dock selection must not include turn prose outside dock");
  LH.ui.closeSidePanel();

  // 5. Bilingual / English mode check
  doc.body.classList.add("lang-en");
  assert.ok(doc.querySelectorAll(".lh-dock .en-block-secondary").length >= 4, "dock strings wrapped with bilingual spans");
  assert.ok(doc.querySelectorAll(".lh-legend .en-block-secondary").length === 5, "graph legend wrapped with bilingual spans");
  doc.body.classList.remove("lang-en");

  // 6. Deterministic MCQ shuffle & mapping back to original index
  const renderedLabels = Array.from(doc.querySelectorAll(".lh-mcq-opt-body")).map((el) => el.textContent.trim());
  const originalOrder = ["A. OptZero", "B. OptOne", "C. OptTwo", "D. OptThree"];
  assert.notDeepEqual(renderedLabels, originalOrder, "MCQ options for tc_probe_shuffle_4 should be shuffled");

  // Re-render and verify deterministic order
  win.APP.refresh();
  await flush(4);
  const renderedLabels2 = Array.from(doc.querySelectorAll(".lh-mcq-opt-body")).map((el) => el.textContent.trim());
  assert.deepEqual(renderedLabels2, renderedLabels, "MCQ shuffle must be deterministic per toolCallId");

  // Click display radio #0, verify submitted selectedIndex maps back to the original index of that option
  let submitted = null;
  LH.agent.submitAnswer = async (cid, payload) => {
    submitted = payload;
    return chat;
  };
  const radios = doc.querySelectorAll('.lh-dock input[name="lhDockMcq"]');
  const firstLabelText = renderedLabels[0]; // e.g. "A. OptTwo"
  const origOptions = ["OptZero", "OptOne", "OptTwo", "OptThree"];
  const expectedOrigIdx = origOptions.findIndex((opt) => firstLabelText.includes(opt));
  radios[0].click();
  doc.querySelector('[data-lh-action="submit-answer"]').click();
  await flush(4);
  assert.equal(submitted.selectedIndex, expectedOrigIdx, "display index must map back to original index");

  // Verify learner answer record shows original option letter/text consistently
  chat.messages.push({
    id: "m_mcq_ask",
    role: "assistant",
    agentRole: "prober",
    content: "DOCK_PROMPT_TEXT",
    toolCalls: [
      {
        id: "tc_probe_shuffle_4",
        name: "lh_pose_probe",
        arguments: { concept: "整除", format: "mcq", prompt: "DOCK_PROMPT_TEXT", options: origOptions, correctIndex: 2 }
      }
    ],
    createdAt: 5
  });
  chat.messages.push({
    id: "m_mcq_ans",
    role: "tool",
    toolCallId: "tc_probe_shuffle_4",
    toolName: "lh_pose_probe",
    display: "answer",
    content: `Learner answer: ${String.fromCharCode(65 + expectedOrigIdx)}`,
    answer: { questionKind: "probe", answer: "", selectedIndex: expectedOrigIdx, confidence: 80, graded: "correct" },
    createdAt: 6
  });
  chat.pending = null;
  await LH.store.saveChat(chat);
  await flush(4);
  const lastRec = Array.from(doc.querySelectorAll(".lh-learner-record")).pop().textContent;
  assert.ok(lastRec.includes(`选项 ${String.fromCharCode(65 + expectedOrigIdx)}`), "learner record shows original option letter");
  assert.ok(lastRec.includes(origOptions[expectedOrigIdx]), "learner record shows original option text");

  win.close();
});

H.run();

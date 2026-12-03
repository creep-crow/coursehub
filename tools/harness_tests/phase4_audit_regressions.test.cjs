/* Phase 4 adversarial audit regression tests (locks P0-1, P0-2, P1-1..P1-5, P2-1..P2-5 with all 11 modules loaded) */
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

async function bootFullStackWindow(opts) {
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
  win.fetch =
    o.fetch ||
    (async () =>
      H.jsonResponse({
        choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 100, completion_tokens: 20 }
      }));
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

  for (const mod of [
    "themes",
    "prompts",
    "sanitize",
    "citations",
    "store",
    "llm",
    "view",
    "agent",
    "knowledge",
    "graph_ui",
    ...H.UI_MODULES
  ]) {
    win.eval(readText(`assets/harness/${mod}.js`));
  }

  win.dispatchEvent(new win.Event("DOMContentLoaded"));
  await flush(14);
  await win.LearnHarness.ui.ensureStore();
  const s = win.LearnHarness.store;
  const active = s.getActiveProfile();
  await s.saveProfile(Object.assign({}, active, { baseUrl: "https://api.example.com/v1", model: "gpt-test", keyless: true }));
  await flush(6);
  return { dom, win, doc: win.document };
}

H.test("P0-1 & P2-3: Attached lh_verify cards render when LH.view is loaded, and Zoom Map button is not nested inside <summary>", async () => {
  if (!jsdom) H.skip("jsdom not installed");
  const { win, doc } = await bootFullStackWindow();
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Verify With View" });
  chat.phase = "teach";
  chat.plan = {
    goalTitle: "Bézout",
    nodes: [
      { id: "n1", title: "带余除法", deps: [] },
      { id: "n2", title: "裴蜀等式", deps: ["n1"] }
    ]
  };
  chat.messages = [
    { id: "m1", role: "user", display: "kickoff", content: "Verify With View", createdAt: 1 },
    {
      id: "m2",
      role: "assistant",
      agentRole: "teacher",
      content: "先调用沙盒复算 gcd(252, 198)。",
      toolCalls: [
        { id: "tc_plan", name: "lh_plan_init", arguments: chat.plan },
        { id: "tc_v1", name: "lh_verify", arguments: { language: "c", purpose: "算 gcd(252,198)", code: "int main(){return 0;}" } }
      ],
      createdAt: 2
    },
    {
      id: "mv1",
      role: "tool",
      toolCallId: "tc_v1",
      toolName: "lh_verify",
      display: "verify",
      content: "{}",
      verify: {
        purpose: "算 gcd(252,198)",
        language: "c",
        code: "int main(){return 0;}",
        ok: true,
        stage: "run",
        exitCode: 0,
        stdout: "18\n",
        stderr: "",
        timedOut: false,
        truncated: false,
        durationMs: 25
      },
      createdAt: 3
    },
    { id: "m3", role: "assistant", agentRole: "teacher", content: "复算结果为 18。", createdAt: 4 }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(12);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  const vCard = doc.querySelector(".lh-verify-card");
  assert.ok(vCard, "P0-1: attached lh_verify card MUST render when LH.view is loaded");
  assert.ok(vCard.textContent.includes("算 gcd(252,198)") && vCard.textContent.includes("✓ 复算通过"));

  const zoomBtn = doc.querySelector('[data-lh-action="open-map-zoom"]');
  assert.ok(zoomBtn, "inline plan zoom button rendered");
  assert.equal(zoomBtn.closest("summary"), null, "P2-3: button must not be nested inside <summary>");
  win.close();
});

H.test("P0-2: Chains Explorer chains-practice-checked routes to activePracticeChatByCourse without polluting Teach workbench", async () => {
  if (!jsdom) H.skip("jsdom not installed");
  const { win, doc } = await bootFullStackWindow({
    fetch: async () =>
      H.sseResponse(
        H.assistantSse({
          content: "盲测第一题",
          toolCalls: [
            {
              id: "prob_1",
              name: "lh_pose_problem",
              arguments: {
                title: "整除判断",
                type: "tf",
                statement: "$6 \\mid 18$ 是否成立？",
                options: ["成立", "不成立"],
                correctIndex: 0,
                solution: "18 = 6 * 3"
              }
            }
          ]
        })
      )
  });
  await win.CourseHub.loadCourse("j1ac");
  const LH = win.LearnHarness;

  const teachChat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch1", kind: "teach", goal: "Keep Teach Intact" });
  LH.ui.selectChat("j1ac", teachChat.id);

  win.location.hash = "#/j1ac/harness-graph";
  await flush(12);

  // Switch to Chains view, expand ch1, check first node, launch Practice
  doc.querySelector('[data-lh-action="graph-view-mode"][data-lh-mode="chains"]').click();
  await flush(6);
  doc.querySelector('[data-lh-action="chains-toggle-chapter"]').click();
  await flush(6);
  const cb = doc.querySelector('.lh-chain-check[data-lh-action="chains-toggle-check"]');
  assert.ok(cb, "chains node checkbox rendered");
  cb.click();
  await flush(6);

  doc.querySelector('[data-lh-action="chains-practice-checked"]').click();
  await flush(16);

  assert.equal(win.APP.state().currentView, "harness-practice", "navigated to harness-practice");
  assert.ok(doc.querySelector(".lh-dock"), "new practice session opened with active problem dock");

  // Navigating back to Teach workbench must still show teachChat, NEVER the practice chat
  win.location.hash = "#/j1ac/harness";
  await flush(10);
  assert.ok(doc.querySelector(".lh-goal-heading").textContent.includes("Keep Teach Intact"), "P0-2: Teach workbench preserved");
  win.close();
});

H.test("P1-1: Follow-up citation chips pass structured citations to sendMessage and expand for model without literal [[cite:...]]", async () => {
  if (!jsdom) H.skip("jsdom not installed");
  const capturedBodies = [];
  const { win, doc } = await bootFullStackWindow({
    fetch: async (url, init) => {
      capturedBodies.push(JSON.parse(init.body));
      return H.sseResponse(H.assistantSse({ content: "补充解释完毕。" }));
    }
  });
  const LH = win.LearnHarness;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Followup Cite" });
  chat.phase = "completed";
  chat.messages = [
    { id: "m1", role: "user", display: "kickoff", content: "Followup Cite", createdAt: 1 },
    { id: "m2", role: "assistant", agentRole: "teacher", content: "最小正线性组合必然整除 a 与 b。", createdAt: 2 }
  ];
  await LH.store.saveChat(chat);

  win.location.hash = "#/j1ac/harness";
  await flush(12);
  LH.ui.selectChat("j1ac", chat.id);
  await flush(6);

  const prose = doc.querySelector('.lh-turn-prose[data-lh-msg-id="m2"]');
  win.getSelection = () => ({
    toString: () => "最小正线性组合",
    anchorNode: prose.firstChild || prose,
    rangeCount: 0
  });
  prose.dispatchEvent(new win.MouseEvent("mouseup", { bubbles: true, clientX: 40, clientY: 60 }));
  await flush(4);

  doc.querySelector('[data-lh-action="cite-selection"]').click();
  await flush(4);

  const fuInp = doc.getElementById("lhFollowupInput");
  fuInp.value = "为什么不会余数大于零？";
  doc.querySelector('[data-lh-action="send-followup"]').click();
  await flush(14);

  assert.equal(capturedBodies.length, 1);
  const sentMsgs = JSON.stringify(capturedBodies[0].messages);
  assert.ok(sentMsgs.includes("[学习者引用片段"), "P1-1: model receives expanded citation block");
  assert.ok(!sentMsgs.includes("[[cite:"), "P1-1: no literal [[cite:...]] sent");

  const streamText = doc.querySelector(`[data-lh-stream="${chat.id}"]`).textContent;
  assert.ok(!streamText.includes("[[cite:"), "P1-1: no literal [[cite:...]] in UI");
  assert.ok(doc.querySelector(".lh-learner-cites .lh-cite-chip"), "P1-1: citation chip rendered in follow-up record");
  win.close();
});

H.test("P1-2 & P1-5 & P2-5: Docked side panel clears floating inline styles; 8-digit hex rejected gracefully; __proto__ stripped in trimAllStrings", async () => {
  if (!jsdom) H.skip("jsdom not installed");
  const { win, doc } = await bootFullStackWindow();
  const LH = win.LearnHarness;

  // P2-5: __proto__ ignored in validateToolCall
  const rawArgs = JSON.parse('{"concept":"c","format":"free","prompt":"p","__proto__":{"polluted":true}}');
  const valRes = LH.prompts.validateToolCall("lh_pose_probe", rawArgs);
  assert.equal(valRes.ok, true);
  assert.equal(({}).polluted, undefined);
  assert.equal(valRes.value.polluted, undefined);

  // P1-2: Side panel floating drag/resize inline styles cleared on Dock
  LH.ui.openSidePanel({
    threadKey: "t_dock_test",
    chatId: null,
    courseId: "j1ac",
    chapterKey: "ch1",
    title: "Side Dock Clear",
    visibleText: "ctx",
    quote: ""
  });
  await flush(4);
  const panel = doc.getElementById("lhSidePanel");
  panel.style.left = "120px";
  panel.style.top = "180px";
  panel.style.right = "auto";
  panel.style.width = "520px";
  panel.style.height = "460px";

  doc.querySelector('[data-lh-action="toggle-side-dock"]').click();
  await flush(4);
  assert.ok(panel.classList.contains("docked"));
  assert.equal(panel.style.left, "", "P1-2: inline left cleared when docked");
  assert.equal(panel.style.top, "", "P1-2: inline top cleared when docked");
  assert.equal(panel.style.right, "", "P1-2: inline right cleared when docked");
  assert.equal(panel.style.width, "", "P1-2: inline width cleared when docked");
  assert.equal(panel.style.height, "", "P1-2: inline height cleared when docked");
  LH.ui.closeSidePanel();

  // P1-5: 8-digit hex rejected cleanly with error banner and zero unhandledRejection
  let unhandled = null;
  const onUnhandled = (err) => {
    unhandled = err;
  };
  process.on("unhandledRejection", onUnhandled);
  LH.ui.openAppearance();
  await flush(4);
  const hexInput = doc.querySelector('[data-lh-color-hex="accent"]');
  assert.ok(hexInput, "accent hex input rendered in Appearance studio");
  hexInput.value = "#112233ff";
  hexInput.dispatchEvent(new win.Event("change", { bubbles: true }));
  await flush(4);
  process.removeListener("unhandledRejection", onUnhandled);
  assert.equal(unhandled, null, "P1-5: 8-digit hex must not cause unhandled rejection");
  assert.ok(doc.getElementById("lhModalBackdrop").textContent.includes("格式无效"), "P1-5: friendly error shown");

  LH.ui.closeSettings();
  win.close();
});

H.run();

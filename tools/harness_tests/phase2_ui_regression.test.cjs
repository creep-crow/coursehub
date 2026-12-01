/* Phase 2 UI regression tests covering P1-1..P1-3 and P2-1..P2-4 fixes */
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

async function bootUiWindow(opts) {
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

  for (const mod of ["prompts", "sanitize", "store", "llm", "agent", "knowledge", ...H.UI_MODULES]) {
    win.eval(readText(`assets/harness/${mod}.js`));
  }
  if (o.loadGraph && fs.existsSync(path.join(H.ROOT, "courses/j1ac/graph.js"))) {
    win.eval(readText("courses/j1ac/graph.js"));
  }

  win.dispatchEvent(new win.Event("DOMContentLoaded"));
  await flush(12);
  await win.LearnHarness.ui.ensureStore();
  await flush(8);
  return { dom, win, doc: win.document };
}

async function configureProfile(win, baseUrl = "https://api.example.com/v1", apiKey = "sk-test-123") {
  const s = win.LearnHarness.store;
  const active = s.getActiveProfile();
  await s.saveProfile({
    id: active.id,
    name: "Test Profile",
    presetId: "custom",
    baseUrl,
    model: "gpt-test",
    toolMode: "native"
  });
  await s.setKey(active.id, apiKey, { remember: false });
}

function makeChatResp(content, toolCalls) {
  const obj = {
    id: "cmpl_reg",
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: content || "",
          tool_calls: (toolCalls || []).map((tc, i) => ({
            id: tc.id || `tc_${i}`,
            type: "function",
            function: {
              name: tc.name,
              arguments: typeof tc.arguments === "string" ? tc.arguments : JSON.stringify(tc.arguments || {})
            }
          }))
        },
        finish_reason: toolCalls && toolCalls.length ? "tool_calls" : "stop"
      }
    ],
    usage: { prompt_tokens: 50, completion_tokens: 20 }
  };
  const body = JSON.stringify(obj);
  return {
    ok: true,
    status: 200,
    headers: { get: (k) => (String(k).toLowerCase() === "content-type" ? "application/json" : null) },
    async text() {
      return body;
    },
    async json() {
      return obj;
    }
  };
}

(async () => {
  if (!jsdom) {
    console.log("SKIP phase2_ui_regression.test.cjs: jsdom not installed");
    return;
  }

  // -------------------------------------------------------------------------
  // Regression 1 (P1-1): Workbench filters out practice chats
  // -------------------------------------------------------------------------
  {
    const { win, doc } = await bootUiWindow();
    const s = win.LearnHarness.store;
    await configureProfile(win);

    const pracChat = await s.createChat({
      courseId: "j1ac",
      chapterKey: "ch5",
      kind: "practice",
      goal: "Practice Only Goal"
    });
    // Even if localStorage activeChat was pointed at a practice chat, workbench must ignore it
    win.localStorage.setItem("lh:ui:activeChat:j1ac", pracChat.id);

    win.location.hash = "#/j1ac/harness";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);

    const titles1 = Array.from(doc.querySelectorAll(".lh-workbench .lh-session-title")).map((e) => e.textContent);
    assert.ok(!titles1.includes("Practice Only Goal"), "P1-1: practice chat excluded from teach workbench sidebar");
    assert.ok(!doc.querySelector(".lh-phase-rail.practice"), "P1-1: practice phase rail never rendered on #/harness");
    assert.ok(doc.querySelector(".lh-launch-panel"), "P1-1: launch panel shown when no teach chats exist");

    // Add older teach chat while newer practice chat exists
    const teachChat = await s.createChat({
      courseId: "j1ac",
      chapterKey: "ch2",
      kind: "teach",
      goal: "Teach Session Goal"
    });
    teachChat.updatedAt = Date.now() - 50000;
    await s.saveChat(teachChat);
    win.localStorage.removeItem("lh:ui:activeChat:j1ac");
    win.APP.refresh();
    await flush(10);

    const titles2 = Array.from(doc.querySelectorAll(".lh-workbench .lh-session-title")).map((e) => e.textContent);
    assert.deepStrictEqual(titles2, ["Teach Session Goal"], "P1-1: workbench sidebar lists only teach chats");
    assert.ok(doc.querySelector(".lh-goal-heading").textContent.includes("Teach Session Goal"), "P1-1: workbench selects teach chat over newer practice chat");
    console.log("PASS P1-1: workbench listChats & active selection filter out practice chats");
  }

  // -------------------------------------------------------------------------
  // Regression 2 (P1-2): Evidence chapter fallback & human-readable labels (no UUIDs)
  // -------------------------------------------------------------------------
  {
    const { win, doc } = await bootUiWindow({ loadGraph: true });
    const s = win.LearnHarness.store;
    await configureProfile(win);

    const teachCh2 = await s.createChat({
      courseId: "j1ac",
      chapterKey: "ch2",
      kind: "teach",
      goal: "数学归纳法"
    });
    const pracCh5 = await s.createChat({
      courseId: "j1ac",
      chapterKey: "ch5",
      kind: "practice",
      goal: "欧几里得算法练习 <script>window.__evXss=1</script>"
    });
    pracCh5.messages = [
      {
        id: "pm1",
        role: "assistant",
        toolCalls: [
          {
            id: "call_99",
            name: "lh_pose_problem",
            arguments: { title: "辗转相除求余", statement: "Compute gcd" }
          }
        ],
        createdAt: 100
      }
    ];
    await s.saveChat(pracCh5);

    const deletedPrac = await s.createChat({
      courseId: "j1ac",
      chapterKey: "ch4",
      kind: "practice",
      goal: "Deleted Practice"
    });
    await s.deleteChat(deletedPrac.id);

    // Probe evidence without chapterKey/title -> falls back to teachCh2.chapterKey + strips "free:"
    await s.addEvidence({
      courseId: "j1ac",
      nodeRef: "free:归纳基步骤",
      chatId: teachCh2.id,
      kind: "probe",
      outcome: "partial",
      confidence: 60,
      at: 1000
    });
    // Practice evidence without chapterKey/title -> falls back to pracCh5.chapterKey + problem title
    await s.addEvidence({
      courseId: "j1ac",
      nodeRef: `practice:${pracCh5.id}:call_99`,
      chatId: pracCh5.id,
      kind: "practice",
      outcome: "fail",
      confidence: 40,
      at: 2000
    });
    // Deleted practice evidence without chapterKey/title -> never leaks UUID/practice: prefix
    await s.addEvidence({
      courseId: "j1ac",
      nodeRef: `practice:${deletedPrac.id}:call_del`,
      chatId: deletedPrac.id,
      kind: "practice",
      outcome: "pass",
      confidence: 85,
      at: 3000
    });
    // Evidence carrying explicit chapterKey + title (with XSS attempt)
    await s.addEvidence({
      courseId: "j1ac",
      chapterKey: "ch3",
      title: "矩阵秩性质<img src=x onerror=window.__evXss=2>",
      nodeRef: "practice:fake-uuid-999:call_xyz",
      chatId: "missing-chat",
      kind: "practice",
      outcome: "pass",
      confidence: 90,
      at: 4000
    });

    win.location.hash = "#/j1ac/harness-evidence";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);

    const allConceptTexts = Array.from(doc.querySelectorAll(".lh-tl-concept, .lh-ev-concept-chip")).map((el) => el.textContent);
    for (const txt of allConceptTexts) {
      assert.ok(!txt.includes("practice:"), `P1-2: no raw practice: prefix exposed (${txt})`);
      assert.ok(!txt.includes("free:"), `P1-2: no raw free: prefix exposed (${txt})`);
      assert.ok(!txt.includes(pracCh5.id), `P1-2: no internal chat UUID exposed (${txt})`);
      assert.ok(!txt.includes(deletedPrac.id), `P1-2: no deleted chat UUID exposed (${txt})`);
      assert.ok(!txt.includes("fake-uuid-999"), `P1-2: no fake UUID exposed (${txt})`);
    }
    assert.ok(!doc.querySelector(".lh-evidence-page script, .lh-evidence-page img[onerror]"), "P1-2: XSS sanitized in evidence titles");

    // Filter ch5 -> shows pracCh5 practice evidence with readable problem title
    let chFilter = doc.getElementById("lhEvChapterFilter");
    chFilter.value = "ch5";
    chFilter.dispatchEvent(new win.Event("change", { bubbles: true }));
    await flush(6);
    assert.strictEqual(doc.querySelectorAll(".lh-tl-item").length, 1, "P1-2: ch5 filter finds practice evidence via chat.chapterKey");
    assert.ok(doc.querySelector(".lh-tl-concept").textContent.includes("辗转相除求余"), "P1-2: practice title resolved from lh_pose_problem");

    // Filter ch2 -> finds probe evidence via teachCh2.chapterKey
    chFilter = doc.getElementById("lhEvChapterFilter");
    chFilter.value = "ch2";
    chFilter.dispatchEvent(new win.Event("change", { bubbles: true }));
    await flush(6);
    assert.strictEqual(doc.querySelectorAll(".lh-tl-item").length, 1, "P1-2: ch2 filter finds probe evidence via chat.chapterKey");
    assert.strictEqual(doc.querySelector(".lh-tl-concept").textContent, "归纳基步骤", "P1-2: free: prefix stripped");

    // Filter ch3 -> finds explicit chapterKey/title record
    chFilter = doc.getElementById("lhEvChapterFilter");
    chFilter.value = "ch3";
    chFilter.dispatchEvent(new win.Event("change", { bubbles: true }));
    await flush(6);
    assert.strictEqual(doc.querySelectorAll(".lh-tl-item").length, 1, "P1-2: ch3 filter finds record via ev.chapterKey");
    assert.ok(doc.querySelector(".lh-tl-concept").textContent.includes("矩阵秩性质"), "P1-2: explicit ev.title displayed");
    console.log("PASS P1-2: evidence chapter fallback & clean human-readable labels");
  }

  // -------------------------------------------------------------------------
  // Regression 3 (P1-3 & P2-4): confirm-rebind refreshes background & missing key message
  // -------------------------------------------------------------------------
  {
    const { win, doc } = await bootUiWindow();
    const s = win.LearnHarness.store;

    // P2-4: Empty profile with missing key -> accurate "请先填写 API Key" error
    win.location.hash = "#/j1ac/harness";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(8);
    doc.getElementById("lhHeaderSettingsBtn").click();
    await flush(6);

    const urlInp = doc.getElementById("lhSetBaseUrl");
    const modInp = doc.getElementById("lhSetModel");
    urlInp.value = "https://new-profile.example.com/v1";
    urlInp.dispatchEvent(new win.Event("input", { bubbles: true }));
    modInp.value = "gpt-4o-mini";
    modInp.dispatchEvent(new win.Event("input", { bubbles: true }));

    doc.querySelector('[data-lh-action="test-connection"]').click();
    await flush(8);
    const missingErr = doc.querySelector("#lhModalBody .lh-alert.err")?.textContent || "";
    assert.ok(missingErr.includes("请先填写 API Key"), `P2-4: expected missing-key prompt, got "${missingErr}"`);
    assert.ok(!missingErr.includes("Base URL 已修改"), "P2-4: must not falsely claim Base URL changed on empty profile");

    // Configure real key, save, then change Base URL and save -> url_changed state
    const keyInp = doc.getElementById("lhSetApiKey");
    keyInp.value = "sk-bound-secret";
    keyInp.dispatchEvent(new win.Event("input", { bubbles: true }));
    doc.querySelector('[data-lh-action="save-settings"]').click();
    await flush(8);

    const urlInp2 = doc.getElementById("lhSetBaseUrl");
    urlInp2.value = "https://changed.example.com/v1";
    urlInp2.dispatchEvent(new win.Event("input", { bubbles: true }));
    doc.querySelector('[data-lh-action="save-settings"]').click();
    await flush(8);
    assert.strictEqual(s.keyStatus(s.getActiveProfile().id), "url_changed", "profile enters url_changed state");

    // Background workbench should currently show unconfigured warning
    const warnBefore = doc.querySelector(".lh-launch-panel .lh-alert.warn");
    assert.ok(warnBefore, "P1-3: background workbench shows unconfigured warning before confirm-rebind");

    // Click confirm-rebind -> background workbench refreshes immediately (warning disappears)
    doc.querySelector('[data-lh-action="confirm-rebind"]').click();
    await flush(8);
    assert.strictEqual(s.keyStatus(s.getActiveProfile().id), "ok", "P1-3: keyStatus becomes ok after confirm-rebind");
    assert.ok(!doc.querySelector(".lh-launch-panel .lh-alert.warn"), "P1-3: background launch warning cleared immediately on confirm-rebind");
    doc.querySelector('[data-lh-action="close-settings"]').click();
    console.log("PASS P1-3 & P2-4: confirm-rebind refreshes background & empty profile key error accurate");
  }

  // -------------------------------------------------------------------------
  // Regression 4 (P2-1): Candidate premises editor + patch.premises on confirm
  // -------------------------------------------------------------------------
  {
    const { win, doc } = await bootUiWindow({ loadGraph: true });
    const s = win.LearnHarness.store;
    await configureProfile(win);

    const chat = await s.createChat({
      courseId: "j1ac",
      chapterKey: "ch5",
      kind: "teach",
      goal: "质因数分解"
    });
    chat.phase = "completed";
    await s.saveChat(chat);

    const sameCourseProp = await s.saveProposition({
      id: "prop_same_1",
      courseId: "j1ac",
      title: "带余除法",
      statement: "a = qb + r",
      premises: [],
      reasoning: "良序"
    });
    await s.saveProposition({
      id: "prop_other_1",
      courseId: "c-lang",
      title: "跨课程命题",
      statement: "Should never appear",
      premises: [],
      reasoning: ""
    });

    const candDiscard = await s.saveCandidate({
      id: "cand_discard",
      courseId: "j1ac",
      chatId: chat.id,
      title: "冗余前置",
      statement: "待丢弃",
      premises: [],
      reasoning: "",
      status: "pending"
    });
    const candPendingOther = await s.saveCandidate({
      id: "cand_pending_other",
      courseId: "j1ac",
      chatId: chat.id,
      title: "同课可选前置候选",
      statement: "可添加为前置",
      premises: [],
      reasoning: "",
      status: "pending"
    });
    const candDep = await s.saveCandidate({
      id: "cand_dep",
      courseId: "j1ac",
      chatId: chat.id,
      title: "依赖前置的命题",
      statement: "编辑前提后可确认入库",
      premises: [candDiscard.id],
      reasoning: "推导",
      status: "pending"
    });

    win.location.hash = "#/j1ac/harness-graph";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);

    // Discard cand_discard -> dependent cand_dep shows discarded warning and premise editor
    doc.querySelector(`[data-lh-action="discard-candidate"][data-lh-cand-id="${candDiscard.id}"]`).click();
    await flush(8);
    const depCard = doc.querySelector(`.lh-cand-card[data-lh-cand-id="${candDep.id}"]`);
    assert.ok(depCard.querySelector('[data-lh-cand-field="premises"]'), "P2-1: premise editor rendered");
    assert.ok(depCard.querySelector(".lh-dep-chip.is-discarded"), "P2-1: discarded premise chip highlighted");
    assert.ok(depCard.querySelector(".lh-cand-prem-warn"), "P2-1: discarded premise warning shown");

    // Verify addPremise select lists same-course prop & pending candidate, excludes cross-course & discarded
    const addSel = depCard.querySelector('[data-lh-cand-field="addPremise"]');
    const addOpts = Array.from(addSel.options).map((o) => o.value);
    assert.ok(addOpts.includes(sameCourseProp.id), "P2-1: same-course proposition available in addPremise");
    assert.ok(addOpts.includes(candPendingOther.id), "P2-1: same-course pending candidate available in addPremise");
    assert.ok(!addOpts.includes("prop_other_1"), "P2-1: cross-course proposition excluded");
    assert.ok(!addOpts.includes(candDiscard.id), "P2-1: discarded candidate excluded from addPremise");

    // Remove discarded premise, add confirmed same-course proposition, and confirm cand_dep
    depCard.querySelector(`[data-lh-action="remove-cand-premise"][data-lh-premise-id="${candDiscard.id}"]`).click();
    await flush(6);
    const addSel2 = doc.querySelector(`.lh-cand-card[data-lh-cand-id="${candDep.id}"] [data-lh-cand-field="addPremise"]`);
    addSel2.value = sameCourseProp.id;
    addSel2.dispatchEvent(new win.Event("change", { bubbles: true }));
    await flush(6);

    doc.querySelector(`[data-lh-action="confirm-candidate"][data-lh-cand-id="${candDep.id}"]`).click();
    await flush(8);

    assert.ok(!doc.querySelector(".lh-inbox-panel .lh-alert.err"), "P2-1: no error after replacing discarded premise");
    const savedProps = s.listPropositions({ courseId: "j1ac" });
    const confirmedDep = savedProps.find((p) => p.title === "依赖前置的命题");
    assert.ok(confirmedDep, "P2-1: dependent candidate confirmed into propositions");
    assert.deepStrictEqual(Array.from(confirmedDep.premises), [sameCourseProp.id], "P2-1: updated patch.premises persisted");
    console.log("PASS P2-1: candidate premises editor allows removing discarded & adding same-course premises");
  }

  // -------------------------------------------------------------------------
  // Regression 5 (P2-2): force:true re-extract button & accurate 0-pending status
  // -------------------------------------------------------------------------
  {
    let llmCalls = 0;
    const { win, doc } = await bootUiWindow({
      loadGraph: true,
      fetch: async () => {
        llmCalls++;
        if (llmCalls === 1 || llmCalls === 2) {
          return makeChatResp(
            JSON.stringify({
              propositions: [
                {
                  localId: "c1",
                  title: "德摩根定律",
                  statement: "(A ∪ B)^c = A^c ∩ B^c",
                  premises: [],
                  reasoning: "元素隶属等价",
                  sourceMessageIds: ["m2"]
                }
              ]
            })
          );
        }
        return makeChatResp(JSON.stringify({ matches: [] }));
      }
    });
    const s = win.LearnHarness.store;
    await configureProfile(win);

    const doneChat = await s.createChat({
      courseId: "j1ac",
      chapterKey: "ch1",
      kind: "teach",
      goal: "集合论德摩根律"
    });
    doneChat.phase = "completed";
    doneChat.messages = [
      { id: "m1", role: "user", content: "证明德摩根律", display: "kickoff", createdAt: 1 },
      { id: "m2", role: "assistant", content: "元素属于补集当且仅当不属于并集。", createdAt: 2 }
    ];
    await s.saveChat(doneChat);

    win.location.hash = "#/j1ac/harness-graph";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);

    // 1st extract -> produces 1 pending candidate
    doc.querySelector('[data-lh-action="extract-from-inbox"]').click();
    await flush(15);
    assert.strictEqual(doc.querySelectorAll(".lh-cand-card").length, 1, "initial extract produces 1 pending candidate");
    const status1 = doc.querySelector(".lh-inbox-panel .lh-alert.ok")?.textContent || "";
    assert.ok(status1.includes("1 条待确认"), `accurate pending status (${status1})`);

    // Discard it
    doc.querySelector('[data-lh-action="discard-candidate"]').click();
    await flush(8);
    assert.strictEqual(doc.querySelectorAll(".lh-cand-card").length, 0, "candidate discarded");

    // 2nd normal extract -> hits cache, 0 pending -> MUST NOT say "已提取 1 条候选命题，请在知识图谱收件箱中确认"
    const callsBeforeCached = llmCalls;
    doc.querySelector('[data-lh-action="extract-from-inbox"]').click();
    await flush(10);
    assert.strictEqual(llmCalls, callsBeforeCached, "cached extract makes 0 LLM calls");
    const statusCached = doc.querySelector(".lh-inbox-panel .lh-alert.ok")?.textContent || "";
    assert.ok(!statusCached.includes("已提取 1 条"), `P2-2: must not mislead with '已提取 1 条', got "${statusCached}"`);
    assert.ok(statusCached.includes("已丢弃") && statusCached.includes("强制重提"), `P2-2: accurately reports discarded history & force option (${statusCached})`);

    // Explicit force re-extract button -> bypasses cache and creates new pending candidate
    const forceBtn = doc.querySelector('[data-lh-action="reextract-from-inbox"]');
    assert.ok(forceBtn, "P2-2: explicit force re-extract button rendered in inbox");
    forceBtn.click();
    await flush(15);
    assert.ok(llmCalls > callsBeforeCached, "P2-2: force re-extract invoked LLM");
    assert.strictEqual(doc.querySelectorAll(".lh-cand-card").length, 1, "P2-2: force re-extract restored pending candidate to inbox");

    // Also check workbench session bar has reextract-chat when chat has history
    win.location.hash = "#/j1ac/harness";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);
    assert.ok(doc.querySelector('[data-lh-action="reextract-chat"]'), "P2-2: session bar also exposes force re-extract button");
    console.log("PASS P2-2: explicit force:true re-extract & accurate 0-new-candidate messaging");
  }

  // -------------------------------------------------------------------------
  // Regression 6 (P2-3): delete-chat closes bound side panel
  // -------------------------------------------------------------------------
  {
    const { win, doc } = await bootUiWindow();
    const s = win.LearnHarness.store;
    await configureProfile(win);

    const c1 = await s.createChat({ courseId: "j1ac", chapterKey: "ch1", kind: "teach", goal: "Chat To Delete" });
    win.location.hash = "#/j1ac/harness";
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
    await flush(10);

    // Open side panel bound to c1
    win.LearnHarness.ui.openSidePanel({
      threadKey: `chat:${c1.id}:m1`,
      chatId: c1.id,
      courseId: "j1ac",
      chapterKey: "ch1",
      title: "Chat Side",
      visibleText: "ctx",
      quote: "q"
    });
    await flush(6);
    assert.ok(doc.getElementById("lhSidePanel").classList.contains("open"), "side panel opened for c1");

    // Delete c1 -> side panel must close
    doc.querySelector(`[data-lh-action="delete-chat"][data-lh-chat-id="${c1.id}"]`).click();
    await flush(10);
    assert.ok(!doc.getElementById("lhSidePanel").classList.contains("open"), "P2-3: deleting bound chat closes side panel");

    // Opening side panel on a static card (chatId: null) stays open when deleting an unrelated chat
    const c2 = await s.createChat({ courseId: "j1ac", chapterKey: "ch1", kind: "teach", goal: "Unrelated Chat" });
    win.APP.refresh();
    await flush(6);
    win.LearnHarness.ui.openSidePanel({
      threadKey: "card:c1",
      chatId: null,
      courseId: "j1ac",
      chapterKey: "ch1",
      title: "Card Side",
      visibleText: "card text",
      quote: ""
    });
    await flush(6);
    doc.querySelector(`[data-lh-action="delete-chat"][data-lh-chat-id="${c2.id}"]`).click();
    await flush(8);
    assert.ok(doc.getElementById("lhSidePanel").classList.contains("open"), "P2-3: unrelated card side panel stays open");
    console.log("PASS P2-3: delete-chat closes bound side panel without disturbing unrelated threads");
  }

  // -------------------------------------------------------------------------
  // Regression 7: Bilingual (lang-en), focus-visible, theme CSS invariants
  // -------------------------------------------------------------------------
  {
    const css = readText("assets/harness/harness.css");
    assert.ok(!/color:\s*(?:#fff\b|#ffffff\b|white\b)/i.test(css), "no hardcoded white text color in harness.css");
    assert.ok(!/fonts\.googleapis|cdn\.jsdelivr|unpkg\.com/i.test(css), "no external CDN links in harness.css");
    assert.ok(css.includes(".lh-chip-remove:focus-visible"), "focus-visible rule on premise remove button");
    assert.ok(css.includes(".lh-premise-select:focus-visible"), "focus-visible rule on premise select");
    console.log("PASS CSS/Theme/A11y invariants");
  }

  console.log("phase2_ui_regression.test.cjs: all passed");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});

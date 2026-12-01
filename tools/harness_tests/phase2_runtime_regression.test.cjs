"use strict";
const H = require("./_load.cjs");
const assert = H.assert;

async function setupEnv(opts) {
  const o = opts || {};
  const ctx = H.createContext({
    APP: { state: () => ({ langMode: o.langMode || "zh" }) }
  });
  const LH = H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "agent"]);
  const backend = o.backend || LH.store.createMemoryBackend();
  await LH.store.init({ backend });

  const p = LH.store.getActiveProfile();
  await LH.store.saveProfile({
    id: p.id,
    name: "Test",
    baseUrl: "https://api.example.com/v1",
    model: "gpt-test",
    toolMode: o.toolMode || "auto"
  });
  await LH.store.setKey(p.id, "sk-test-123", { remember: true });

  return { ctx, LH, backend };
}

H.test("REG-1. [R1] askSide persists final reply for in-session & card threads across real backend reload", async () => {
  const { ctx, LH, backend } = await setupEnv();

  let replyText = "旁路真实回答-会话";
  ctx.fetch = H.fakeFetch(async () => H.sseResponse(H.assistantSse({ content: replyText })));

  // Variant A: In-session side thread
  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "裴蜀引理" });
  let backendAtSideEnd = null;
  const unsub = LH.agent.subscribe((ev) => {
    if (ev && ev.type === "side_end" && ev.threadKey === "tk_sess") {
      backendAtSideEnd = backend.get("chats", chat.id);
    }
  });

  const t1 = await LH.agent.askSide({ chatId: chat.id, threadKey: "tk_sess", question: "为什么?" });
  unsub();

  assert.equal(t1.messages.length, 2);
  assert.equal(t1.messages[1].content, "旁路真实回答-会话");
  assert.equal(t1.messages[1].streaming, false);

  const persistedBeforeReload = await backend.get("chats", chat.id);
  assert.equal(persistedBeforeReload.sideThreads.tk_sess.messages[1].content, "旁路真实回答-会话");
  assert.equal(persistedBeforeReload.sideThreads.tk_sess.messages[1].streaming, false);

  const waitedSideEnd = await backendAtSideEnd;
  assert.ok(waitedSideEnd, "side_end must fire");
  assert.equal(waitedSideEnd.sideThreads.tk_sess.messages[1].streaming, false, "backend must already be saved before side_end");

  // Simulate full reload from backend
  await LH.store.init({ backend });
  const reloadedChat = LH.store.getChat(chat.id);
  assert.equal(reloadedChat.sideThreads.tk_sess.messages[1].content, "旁路真实回答-会话");
  assert.equal(reloadedChat.sideThreads.tk_sess.messages[1].streaming, false);

  // Variant B: Standalone card thread
  replyText = "旁路真实回答-卡片";
  const t2 = await LH.agent.askSide({
    threadKey: "card:j1ac:ch5:bezout",
    courseId: "j1ac",
    chapterKey: "ch5",
    title: "裴蜀引理",
    question: "卡片问题?"
  });
  assert.equal(t2.messages[1].content, "旁路真实回答-卡片");
  assert.equal(t2.messages[1].streaming, false);

  const persistedCard = await backend.get("cardThreads", "card:j1ac:ch5:bezout");
  assert.equal(persistedCard.messages[1].content, "旁路真实回答-卡片");
  assert.equal(persistedCard.messages[1].streaming, false);

  // Simulate full reload from backend for cardThreads
  await LH.store.init({ backend });
  const reloadedCard = LH.store.getCardThread("card:j1ac:ch5:bezout");
  assert.equal(reloadedCard.messages[1].content, "旁路真实回答-卡片");
  assert.equal(reloadedCard.messages[1].streaming, false);
});

H.test("REG-2. [R1] askSide abortSide cleans up streaming placeholder in backend across reload", async () => {
  const { ctx, LH, backend } = await setupEnv();

  ctx.fetch = (_url, init) =>
    new Promise((_resolve, reject) => {
      init.signal.addEventListener("abort", () => {
        const err = new Error("Aborted");
        err.name = "AbortError";
        reject(err);
      });
    });

  const chat = await LH.store.createChat({ courseId: "j1ac", kind: "teach", goal: "Abort side" });
  const p = LH.agent.askSide({ chatId: chat.id, threadKey: "tk_abort", question: "会中断的问题" });
  await new Promise((r) => setTimeout(r, 15));
  LH.agent.abortSide("tk_abort");
  await p;

  await LH.store.init({ backend });
  const reloaded = LH.store.getChat(chat.id);
  const msgs = reloaded.sideThreads.tk_abort.messages;
  assert.equal(msgs.length, 1, "empty aborted streaming placeholder must be removed from backend");
  assert.equal(msgs[0].role, "user");
});

H.test("REG-3. [R1/R6] askSide retries cleanly on CAS CONFLICT from concurrent saveChat", async () => {
  const { ctx, LH, backend } = await setupEnv();

  const chat = await LH.store.createChat({ courseId: "j1ac", kind: "teach", goal: "CAS side" });
  ctx.fetch = H.fakeFetch(async () => {
    // Simulate concurrent knowledge.extractChat writing lastExtractedSig via shallow copy
    const cur = LH.store.getChat(chat.id);
    await LH.store.saveChat(Object.assign({}, cur, { lastExtractedSig: "sig_concurrent" }));
    return H.sseResponse(H.assistantSse({ content: "并发合并后的回答" }));
  });

  const th = await LH.agent.askSide({ chatId: chat.id, threadKey: "tk_cas", question: "并发测试" });
  assert.equal(th.messages[1].content, "并发合并后的回答");
  assert.equal(th.messages[1].streaming, false);

  await LH.store.init({ backend });
  const reloaded = LH.store.getChat(chat.id);
  assert.equal(reloaded.lastExtractedSig, "sig_concurrent", "concurrent field update must be preserved");
  assert.equal(reloaded.sideThreads.tk_cas.messages[1].content, "并发合并后的回答");
  assert.equal(reloaded.sideThreads.tk_cas.messages[1].streaming, false);
});

H.test("REG-4. [R2] recoverStaleChats single-flight lock prevents duplicate tool replies and duplicate evidence", async () => {
  const { LH, backend } = await setupEnv();

  const origAddEvidence = LH.store.addEvidence;
  let addCount = 0;
  LH.store.addEvidence = async (ev) => {
    addCount++;
    await new Promise((r) => setTimeout(r, 15));
    return origAddEvidence(ev);
  };

  // Case A: unsettled lh_probe_done with previousOutcome
  const c1 = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch2", kind: "teach", goal: "G1" });
  c1.status = "running";
  c1.messages.push({ id: "k1", role: "user", content: "kick", display: "kickoff", createdAt: 1 });
  c1.messages.push({
    id: "a1",
    role: "assistant",
    agentRole: "prober",
    content: "Q1",
    toolCalls: [{ id: "q1", name: "lh_pose_probe", arguments: { concept: "归纳基", format: "free", prompt: "P?" } }],
    createdAt: 2
  });
  c1.messages.push({ id: "t1", role: "tool", toolCallId: "q1", toolName: "lh_pose_probe", content: "ans", display: "answer", createdAt: 3 });
  c1.messages.push({
    id: "a2",
    role: "assistant",
    agentRole: "prober",
    content: "Done",
    toolCalls: [{ id: "done1", name: "lh_probe_done", arguments: { concreteGoal: "g", held: ["归纳基"], edge: [], previousOutcome: "pass" } }],
    createdAt: 4
  });
  await LH.store.saveChat(c1);

  // Case B: unsettled lh_conclude_problem
  const c2 = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "practice", goal: "G2" });
  c2.status = "running";
  c2.acceptedQuestions = [{ toolCallId: "p1", kind: "problem", title: "欧几里得算法", isolated: false, isolatedTarget: "", concluded: false, askedAt: 1 }];
  c2.messages.push({ id: "pk1", role: "user", content: "kick", display: "kickoff", createdAt: 1 });
  c2.messages.push({
    id: "pa1",
    role: "assistant",
    agentRole: "practitioner",
    content: "Problem",
    toolCalls: [{ id: "p1", name: "lh_pose_problem", arguments: { title: "欧几里得算法", type: "calc", statement: "S", solution: "SOL" } }],
    createdAt: 2
  });
  c2.messages.push({ id: "pt1", role: "tool", toolCallId: "p1", toolName: "lh_pose_problem", content: "ans", display: "answer", createdAt: 3 });
  c2.messages.push({
    id: "pa2",
    role: "assistant",
    agentRole: "practitioner",
    content: "Conclude",
    toolCalls: [{ id: "conc1", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "good", recallCue: "cue" } }],
    createdAt: 4
  });
  await LH.store.saveChat(c2);

  await Promise.all([
    LH.agent.recoverStaleChats(),
    LH.agent.recoverStaleChats(),
    LH.agent.recoverStaleChats()
  ]);

  assert.equal(addCount, 2, "addEvidence must be called exactly once per unsettled evidence event");
  await LH.store.init({ backend });

  const rc1 = LH.store.getChat(c1.id);
  const rc2 = LH.store.getChat(c2.id);
  assert.equal(rc1.status, "error");
  assert.equal(rc1.lastError && rc1.lastError.kind, "interrupted");
  assert.equal(rc1.messages.filter((m) => m.role === "tool" && m.toolCallId === "done1").length, 1);
  assert.equal(rc2.status, "error");
  assert.equal(rc2.lastError && rc2.lastError.kind, "interrupted");
  assert.equal(rc2.messages.filter((m) => m.role === "tool" && m.toolCallId === "conc1").length, 1);
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 2);

  // Mixed concurrent global recoverStaleChats() + submitAnswer() allowChatId on another stale pending chat
  const c3 = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch1", kind: "teach", goal: "G3" });
  c3.status = "running";
  c3.messages.push({ id: "k3", role: "user", content: "kick", display: "kickoff", createdAt: 1 });
  c3.messages.push({
    id: "a3",
    role: "assistant",
    agentRole: "prober",
    content: "Q3",
    toolCalls: [{ id: "q3", name: "lh_pose_probe", arguments: { concept: "子集", format: "free", prompt: "P3?" } }],
    createdAt: 2
  });
  await LH.store.saveChat(c3);

  const { ctx } = await setupEnv();
  // Test per-chat lock between recoverStaleChats() and recoverStaleChats({ allowChatId })
  const rGlobal = LH.agent.recoverStaleChats();
  const rAllow = LH.agent.recoverStaleChats({ allowChatId: c3.id });
  await Promise.all([rGlobal, rAllow]);
  const rc3 = LH.store.getChat(c3.id);
  assert.equal(rc3.status, "idle");
  assert.equal(rc3.pending.toolCallId, "q3");
  void ctx;
});

H.test("REG-5. [P1-1] latestChatId filters to teach chats only so practice never leaks into main workbench", async () => {
  const { LH } = await setupEnv();

  // Only a practice chat exists -> latestChatId(courseId) must return null
  const pOnly = await LH.store.createChat({ courseId: "mfc", kind: "practice", goal: "Practice Only" });
  assert.equal(LH.agent.latestChatId("mfc"), null);
  assert.equal(LH.agent.latestChatId("mfc", "practice"), pOnly.id);

  // Older teach chat + newer practice chat -> latestChatId(courseId) returns teach chat
  const tOld = await LH.store.createChat({ courseId: "j1ac", kind: "teach", goal: "Older Teach" });
  await new Promise((r) => setTimeout(r, 10));
  const pNew = await LH.store.createChat({ courseId: "j1ac", kind: "practice", goal: "Newer Practice" });

  assert.equal(LH.agent.latestChatId("j1ac"), tOld.id);
  assert.equal(LH.agent.latestChatId("j1ac", "teach"), tOld.id);
  assert.equal(LH.agent.latestChatId("j1ac", "practice"), pNew.id);
});

H.test("REG-6. [P1-2] upsertOutcomeAndEvidence & local MCQ grading attach chapterKey and readable concept/title while preserving nodeRef", async () => {
  const { ctx, LH } = await setupEnv();

  const capturedPayloads = [];
  const origAddEvidence = LH.store.addEvidence;
  LH.store.addEvidence = async (ev) => {
    capturedPayloads.push(JSON.parse(JSON.stringify(ev)));
    return origAddEvidence(ev);
  };

  // Part A: Teach session in ch2 (MCQ probe -> downgrade on probe_done -> plan_init + check -> goal_reached)
  ctx.fetch = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "probe_1",
              name: "lh_pose_probe",
              arguments: { concept: "归纳基", format: "mcq", prompt: "n=1 时命题是否成立？", options: ["成立", "不成立"], correctIndex: 0 }
            }
          ]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "done_1",
              name: "lh_probe_done",
              arguments: { concreteGoal: "数学归纳法", held: [], edge: ["归纳基"], previousOutcome: "partial" }
            }
          ]
        })
      );
    }
    if (idx === 2) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "plan_1",
              name: "lh_plan_init",
              arguments: {
                goalTitle: "数学归纳法",
                nodes: [
                  { id: "n1", title: "归纳步骤", deps: [], conceptRef: "j1ac:ch2:7b20bdcd" },
                  { id: "n2", title: "数学归纳法结论", deps: ["n1"] }
                ]
              }
            },
            {
              id: "chk_1",
              name: "lh_pose_check",
              arguments: { nodeId: "n1", stepClaim: "由 P(k) 推 P(k+1)", format: "free", prompt: "如何过渡？" }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "gr_1", name: "lh_goal_reached", arguments: { synthesis: "已完成", previousOutcome: "pass" } }]
      })
    );
  });

  const teachChat = await LH.agent.startTeach({ courseId: "j1ac", chapterKey: "ch2", goal: "数学归纳法" });
  await LH.agent.submitAnswer(teachChat.id, { selectedIndex: 0, confidence: 80, action: "answer" });
  await LH.agent.submitAnswer(teachChat.id, { answer: "假设 P(k) 成立再证 P(k+1)", confidence: 90, action: "answer" });

  assert.equal(capturedPayloads.length, 3, "local probe + downgraded probe + check");

  // 1. Local MCQ probe evidence
  assert.equal(capturedPayloads[0].nodeRef, `chat:${teachChat.id}:probe:归纳基`);
  assert.equal(capturedPayloads[0].chapterKey, "ch2");
  assert.equal(capturedPayloads[0].concept, "归纳基");
  assert.equal(capturedPayloads[0].title, "归纳基");

  // 2. Downgraded probe evidence via upsertOutcomeAndEvidence
  assert.equal(capturedPayloads[1].nodeRef, `chat:${teachChat.id}:probe:归纳基`);
  assert.equal(capturedPayloads[1].chapterKey, "ch2");
  assert.equal(capturedPayloads[1].concept, "归纳基");
  assert.equal(capturedPayloads[1].title, "归纳基");
  assert.equal(capturedPayloads[1].outcome, "partial");

  // 3. Check evidence via upsertOutcomeAndEvidence
  assert.equal(capturedPayloads[2].nodeRef, "j1ac:ch2:7b20bdcd");
  assert.equal(capturedPayloads[2].chapterKey, "ch2");
  assert.equal(capturedPayloads[2].concept, "归纳步骤");
  assert.equal(capturedPayloads[2].title, "归纳步骤");

  // Part B: Practice session in ch5 (isolated problem -> conclude)
  ctx.fetch = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "prob_ch5",
              name: "lh_pose_problem",
              arguments: {
                title: "欧几里得盲测",
                type: "calc",
                statement: "求 gcd(24, 18)",
                isolated: true,
                isolatedTarget: "带余除法",
                solution: "6"
              }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          {
            id: "conc_ch5",
            name: "lh_conclude_problem",
            arguments: { outcome: "solved", feedback: "正确", recallCue: "辗转相除" }
          }
        ]
      })
    );
  });

  const pracChat = await LH.agent.startPractice({ courseId: "j1ac", chapterKey: "ch5", goal: "第五章综合练习" });
  await LH.agent.submitAnswer(pracChat.id, { answer: "6", confidence: 95, action: "answer" });

  assert.equal(capturedPayloads.length, 4);
  const pracEv = capturedPayloads[3];
  assert.equal(pracEv.nodeRef, `chat:${pracChat.id}:problem:prob_ch5`, "practice nodeRef format must be preserved");
  assert.equal(pracEv.chapterKey, "ch5");
  assert.equal(pracEv.title, "欧几里得盲测");
  assert.equal(pracEv.concept, "带余除法");
  assert.ok(!pracEv.title.includes(pracChat.id), "title must be human-readable, not internal chat UUID");
});

H.run();

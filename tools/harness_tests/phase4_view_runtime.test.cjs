"use strict";
const H = require("./_load.cjs");
const assert = H.assert;
const plain = (v) => JSON.parse(JSON.stringify(v));

function assertPaired(messages) {
  let pendingIds = null;
  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    if (m.role === "assistant") {
      assert.equal(pendingIds, null, `Unanswered tool_calls before assistant at index ${i}`);
      if (Array.isArray(m.tool_calls) && m.tool_calls.length > 0) {
        pendingIds = new Set(m.tool_calls.map((tc) => tc.id));
      }
    } else if (m.role === "tool") {
      assert.ok(pendingIds && pendingIds.has(m.tool_call_id), `Unexpected tool message ${m.tool_call_id} at index ${i}`);
      pendingIds.delete(m.tool_call_id);
      if (pendingIds.size === 0) pendingIds = null;
    } else if (m.role === "user") {
      assert.equal(pendingIds, null, `Unanswered tool_calls before user at index ${i}`);
    }
  }
  assert.equal(pendingIds, null, "Unanswered tool_calls at end of messages");
}

async function setupEnv(opts) {
  const o = opts || {};
  const ctx = H.createContext({
    APP: { state: () => ({ langMode: o.langMode || "zh" }) },
    CourseHub: {
      get(id) {
        if (id !== "j1ac") return null;
        return {
          manifest: {
            id: "j1ac",
            meta: { code: "J1AC", titleZh: "集合论与整数", titleEn: "Sets & Integers" },
            chapters: [{ key: "ch5", navZh: "第 5 章", navEn: "Ch 5" }]
          },
          data: {
            ch5: {
              titleZh: "第五章",
              titleEn: "Chapter 5",
              sections: [
                {
                  id: "5.4",
                  titleZh: "5.4 裴蜀引理",
                  titleEn: "5.4 Bezout",
                  concepts: [{ type: "theorem", labelZh: "裴蜀引理", labelEn: "Bezout Lemma" }]
                }
              ]
            }
          }
        };
      }
    }
  });
  const modules = o.withoutView
    ? ["prompts", "sanitize", "store", "llm", "agent"]
    : ["prompts", "sanitize", "store", "llm", "view", "agent"];
  const LH = H.loadModules(ctx, modules);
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

H.test("1. projectView groups consecutive same-role assistants with step dividers and splits on role change", async () => {
  const { LH } = await setupEnv();
  const chat = {
    id: "c1",
    kind: "teach",
    phase: "teach",
    goal: "裴蜀引理",
    bracket: { concreteGoal: "理解裴蜀引理", held: ["整除"], edge: ["线性组合"] },
    sideThreads: {
      "chat:c1:a2": { messages: [{ id: "s1", role: "user", content: "q" }, { id: "s2", role: "assistant", content: "a" }] }
    },
    messages: [
      { id: "k1", role: "user", display: "kickoff", content: "Goal" },
      { id: "a1", role: "assistant", agentRole: "prober", content: "Probe 1", toolCalls: [{ id: "tc1", name: "lh_pose_probe", arguments: {} }] },
      { id: "t1", role: "tool", toolCallId: "tc1", display: "answer", content: "ans1" },
      { id: "a2", role: "assistant", agentRole: "prober", content: "Done probing", toolCalls: [{ id: "tc2", name: "lh_probe_done", arguments: {} }] },
      { id: "h2", role: "tool", toolCallId: "tc2", display: "hidden", content: "{}" },
      { id: "a3", role: "assistant", agentRole: "teacher", content: "Teach step 1", toolCalls: [{ id: "tc3", name: "lh_plan_init", arguments: {} }] },
      { id: "h3", role: "tool", toolCallId: "tc3", display: "hidden", content: "{}" },
      { id: "a4", role: "assistant", agentRole: "teacher", content: "Teach step 2" }
    ]
  };

  const vm = LH.view.projectView(chat);
  assert.equal(vm.latestAssistantId, "a4");
  assert.deepEqual(
    plain(vm.items.map((it) => it.type)),
    ["kickoff", "assistant-group", "learner-answer", "assistant-group", "assistant-group"]
  );

  const proberGrp = vm.items[2 + 1];
  assert.equal(proberGrp.agentRole, "prober");
  assert.equal(proberGrp.steps.length, 1);
  assert.equal(proberGrp.steps[0].hasStepDivider, false);
  assert.equal(proberGrp.steps[0].sideCount, 2);
  assert.deepEqual(plain(proberGrp.steps[0].handoff), chat.bracket);

  const teacherGrp = vm.items[4];
  assert.equal(teacherGrp.agentRole, "teacher");
  assert.equal(teacherGrp.steps.length, 2);
  assert.equal(teacherGrp.steps[0].stepIndex, 0);
  assert.equal(teacherGrp.steps[0].hasStepDivider, false);
  assert.equal(teacherGrp.steps[1].stepIndex, 1);
  assert.equal(teacherGrp.steps[1].hasStepDivider, true);
});

H.test("2. projectView enforces reasoning-first partitioning and positive streaming gate", async () => {
  const { LH } = await setupEnv();
  const chat = {
    id: "c2",
    kind: "teach",
    phase: "teach",
    status: "running",
    messages: [
      { id: "k1", role: "user", display: "kickoff", content: "G" },
      { id: "a_old", role: "assistant", agentRole: "teacher", content: "Old settled", reasoning: "  old thought  " },
      { id: "a_live", role: "assistant", agentRole: "teacher", content: "", reasoning: "" }
    ]
  };

  const vm = LH.view.projectView(chat, { isRunning: true, streamingIds: new Set(["a_live"]) });
  const grp = vm.items[1];
  assert.equal(grp.steps.length, 2);
  assert.equal(grp.steps[0].isStreaming, false, "settled message must never resurrect streaming state");
  assert.equal(grp.steps[0].reasoning, "old thought");
  assert.equal(grp.steps[1].id, "a_live");
  assert.equal(grp.steps[1].isStreaming, true, "live streamingId mounts even with empty content/reasoning");

  const keys = Object.keys(grp.steps[0]);
  assert.ok(keys.indexOf("reasoning") < keys.indexOf("content"), "reasoning precedes content");
  assert.ok(keys.indexOf("content") < keys.indexOf("cards"), "content precedes cards");
});

H.test("3. projectView attaches planBlock only on latest lh_plan_init and joins committedSolution on lh_conclude_problem", async () => {
  const { LH } = await setupEnv();
  const planObj = { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] };
  const chat = {
    id: "c3",
    kind: "practice",
    phase: "practice",
    plan: planObj,
    messages: [
      { id: "k1", role: "user", display: "kickoff", content: "Practice" },
      { id: "a1", role: "assistant", agentRole: "practitioner", content: "Plan 1", toolCalls: [{ id: "pl1", name: "lh_plan_init", arguments: {} }] },
      { id: "a2", role: "assistant", agentRole: "practitioner", content: "Plan 2", toolCalls: [{ id: "pl2", name: "lh_plan_init", arguments: {} }] },
      {
        id: "a3",
        role: "assistant",
        agentRole: "practitioner",
        content: "Problem",
        toolCalls: [{ id: "prob1", name: "lh_pose_problem", arguments: { title: "P", type: "calc", statement: "2+2", solution: "COMMITTED_SOL_4" } }]
      },
      { id: "ans1", role: "tool", toolCallId: "prob1", display: "answer", content: "4" },
      {
        id: "a4",
        role: "assistant",
        agentRole: "practitioner",
        content: "Done",
        toolCalls: [{ id: "conc1", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "Nice", recallCue: "Add" } }]
      }
    ]
  };

  const vm = LH.view.projectView(chat);
  const firstGrp = vm.items[1];
  assert.equal(firstGrp.steps[0].planBlock, null, "older lh_plan_init must not carry planBlock");
  assert.deepEqual(plain(firstGrp.steps[1].planBlock), planObj, "latest lh_plan_init carries planBlock");

  const concludeGrp = vm.items[3];
  assert.deepEqual(plain(concludeGrp.steps[0].practiceConclusion), {
    outcome: "solved",
    feedback: "Nice",
    recallCue: "Add",
    solution: "COMMITTED_SOL_4"
  });
});

H.test("4. projectView attaches verifyCards to originating assistant step and keeps standalone verify-card chronological", async () => {
  const { LH } = await setupEnv();
  const chat = {
    id: "c4",
    kind: "teach",
    phase: "teach",
    messages: [
      { id: "k1", role: "user", display: "kickoff", content: "Verify" },
      { id: "mv_standalone", role: "tool", toolCallId: "tc_ext", toolName: "lh_verify", display: "verify", verify: { language: "c", purpose: "Standalone", ok: true } },
      {
        id: "a1",
        role: "assistant",
        agentRole: "teacher",
        content: "Checking",
        toolCalls: [{ id: "tc_v1", name: "lh_verify", arguments: { language: "python", purpose: "Attached", code: "print(1)" } }]
      },
      { id: "mv_attached", role: "tool", toolCallId: "tc_v1", toolName: "lh_verify", display: "verify", verify: { language: "python", purpose: "Attached", ok: true } },
      { id: "a2", role: "assistant", agentRole: "teacher", content: "After verify" }
    ]
  };

  const vm = LH.view.projectView(chat);
  assert.deepEqual(
    plain(vm.items.map((it) => it.type)),
    ["kickoff", "verify-card", "assistant-group"]
  );
  assert.equal(vm.items[1].id, "mv_standalone");
  const grp = vm.items[2];
  assert.equal(grp.steps.length, 2);
  assert.equal(grp.steps[0].verifyCards.length, 1);
  assert.equal(grp.steps[0].verifyCards[0].id, "mv_attached");
  assert.equal(grp.steps[1].verifyCards.length, 0);
});

H.test("5. projectView emits compaction-cut at summaryThroughId while preserving 100% of earlier and later messages", async () => {
  const { LH } = await setupEnv();
  const chat = {
    id: "c5",
    kind: "teach",
    phase: "teach",
    summary: "已掌握整除与带余除法。",
    summaryThroughId: "t1",
    messages: [
      { id: "k1", role: "user", display: "kickoff", content: "Goal" },
      { id: "a1", role: "assistant", agentRole: "prober", content: "Early probe", toolCalls: [{ id: "q1", name: "lh_pose_probe", arguments: {} }] },
      { id: "t1", role: "tool", toolCallId: "q1", display: "answer", content: "Early answer" },
      { id: "a2", role: "assistant", agentRole: "teacher", content: "Recent teach" }
    ]
  };

  const vm = LH.view.projectView(chat);
  assert.deepEqual(
    plain(vm.items.map((it) => it.type)),
    ["kickoff", "assistant-group", "learner-answer", "compaction-cut", "assistant-group"]
  );
  assert.equal(vm.items[3].id, "cut_t1");
  assert.equal(vm.items[3].throughId, "t1");
  assert.equal(vm.items[3].summary, "已掌握整除与带余除法。");
  assert.equal(vm.items[1].steps[0].id, "a1", "earlier messages stay visible");
  assert.equal(vm.items[4].steps[0].id, "a2", "later messages stay visible");
});

H.test("6. projectView derives dock states including practice-pause and followup", async () => {
  const { LH } = await setupEnv();
  const cPending = { id: "d1", kind: "teach", phase: "probe", pending: { kind: "probe", toolCallId: "p1" }, messages: [] };
  assert.equal(LH.view.projectView(cPending).dock.kind, "probe");

  const cPause = {
    id: "d2",
    kind: "practice",
    phase: "practice",
    pending: null,
    messages: [
      { id: "k1", role: "user", display: "kickoff", content: "P" },
      { id: "a1", role: "assistant", agentRole: "practitioner", content: "Concluded", toolCalls: [{ id: "c1", name: "lh_conclude_problem", arguments: {} }] },
      { id: "t1", role: "tool", toolCallId: "c1", display: "hidden", content: "{}" }
    ]
  };
  assert.equal(LH.view.projectView(cPause).dock.kind, "practice-pause");

  cPause.messages.push({ id: "u_next", role: "user", display: "practice-next", content: "Action: next_problem" });
  assert.equal(LH.view.projectView(cPause).dock.kind, "followup");

  const cCompleted = { id: "d3", kind: "teach", phase: "completed", pending: null, messages: [] };
  assert.equal(LH.view.projectView(cCompleted).dock.kind, "followup");
});

H.test("7. llm.js parses cache tokens across OpenAI, DeepSeek, and Anthropic (JSON & SSE) without breaking zero-cache shape", async () => {
  const { LH } = await setupEnv();
  let mode = 0;
  const fetchImpl = H.fakeFetch(() => {
    mode++;
    if (mode === 1) {
      // OpenAI SSE: cached_tokens
      return H.sseResponse([
        { choices: [{ index: 0, delta: { content: "oa" }, finish_reason: "stop" }] },
        { choices: [], usage: { prompt_tokens: 1000, completion_tokens: 100, prompt_tokens_details: { cached_tokens: 800 } } }
      ]);
    }
    if (mode === 2) {
      // DeepSeek JSON: prompt_cache_hit_tokens + prompt_cache_miss_tokens (must NOT double-count miss into cacheWrite)
      return H.jsonResponse({
        choices: [{ index: 0, message: { role: "assistant", content: "ds" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 500, completion_tokens: 50, prompt_cache_hit_tokens: 400, prompt_cache_miss_tokens: 100 }
      });
    }
    // Anthropic-style SSE: cache_read_input_tokens + cache_creation_input_tokens
    return H.sseResponse([
      { choices: [{ index: 0, delta: { content: "ant" }, finish_reason: "stop" }] },
      { choices: [], usage: { prompt_tokens: 50, completion_tokens: 40, cache_read_input_tokens: 300, cache_creation_input_tokens: 150 } }
    ]);
  });

  const p = { baseUrl: "https://api.example.com/v1", model: "gpt-test" };
  const r1 = await LH.llm.chat({ profile: p, apiKey: "k", messages: [{ role: "user", content: "1" }], fetchImpl });
  assert.deepEqual(plain(r1.usage), { prompt: 1000, completion: 100, cacheRead: 800, cacheWrite: 0 });

  const r2 = await LH.llm.chat({ profile: p, apiKey: "k", messages: [{ role: "user", content: "2" }], fetchImpl });
  assert.deepEqual(plain(r2.usage), { prompt: 500, completion: 50, cacheRead: 400, cacheWrite: 0 });

  const r3 = await LH.llm.chat({ profile: p, apiKey: "k", messages: [{ role: "user", content: "3" }], fetchImpl });
  assert.deepEqual(plain(r3.usage), { prompt: 50, completion: 40, cacheRead: 300, cacheWrite: 150 });
});

H.test("8. computeSessionStats calculates weighted cacheHitRate, contextPct, and compaction invalidation", async () => {
  const { LH } = await setupEnv();
  const s1 = LH.view.computeSessionStats(
    {
      summary: "summary text",
      usage: { prompt: 1000, completion: 200, cacheRead: 750, cacheWrite: 0, calls: 2, lastContextTokens: 8000, compactedSinceLastTurn: false }
    },
    { contextBudget: 16000 }
  );
  assert.equal(s1.lastContextTokens, 8000);
  assert.equal(s1.contextPct, 50);
  assert.equal(s1.cacheHitRate, 0.75);
  assert.equal(s1.invalidatedByCompaction, false);
  assert.equal(s1.hasSummary, true);

  // Anthropic style where prompt is disjoint fresh input alongside cacheRead + cacheWrite
  const sAnt = LH.view.computeSessionStats(
    { usage: { prompt: 100, completion: 50, cacheRead: 300, cacheWrite: 100 } },
    { contextBudget: 10000 }
  );
  assert.equal(sAnt.cacheHitRate, 300 / 500);

  // Low 1% cacheHitRate precision check (0.01 must stay 0.01, never 100%)
  const sLow = LH.view.computeSessionStats(
    { usage: { prompt: 1000, completion: 20, cacheRead: 10, cacheWrite: 0 } },
    { contextBudget: 10000 }
  );
  assert.equal(sLow.cacheHitRate, 0.01);

  // Invalidated by compaction
  const sComp = LH.view.computeSessionStats(
    { summary: "compacted", usage: { prompt: 1000, completion: 200, cacheRead: 0, cacheWrite: 0, lastContextTokens: 8000, compactedSinceLastTurn: true } },
    { contextBudget: 16000 }
  );
  assert.equal(sComp.invalidatedByCompaction, true);
  assert.equal(sComp.lastContextTokens, null);
  assert.equal(sComp.contextPct, null);

  const legacy = { usage: { calls: 1, prompt: 60, completion: 20 } };
  assert.equal(LH.view.computeSessionStats(legacy).lastContextTokens, 80);
  legacy.usage.calls = 2;
  assert.equal(LH.view.computeSessionStats(legacy).lastContextTokens, null);
});

H.test("9. agent.js usage & compaction accounting sets lastContextTokens, cacheRead/Write, and compactedSinceLastTurn", async () => {
  const { ctx, LH } = await setupEnv();
  await LH.store.updateSettings({ contextBudget: 420 });

  const chat = await LH.store.createChat({ courseId: "j1ac", kind: "practice", goal: "Compact Stats" });
  const pad = "已知条件与推导过程示例文字。".repeat(12);
  chat.messages.push({ id: "k0", role: "user", content: "KICKOFF", display: "kickoff", createdAt: 1 });
  for (let i = 0; i < 6; i++) {
    chat.messages.push({
      id: `a${i}`,
      role: "assistant",
      content: `Step ${i} ${pad}`,
      toolCalls: [{ id: `p${i}`, name: "lh_pose_problem", arguments: { title: `T${i}`, type: "calc", statement: `S${i}`, solution: `SOL${i}` } }],
      createdAt: 10 + i * 2
    });
    chat.messages.push({ id: `t${i}`, role: "tool", toolCallId: `p${i}`, toolName: "lh_pose_problem", content: `ans${i}`, display: "answer", createdAt: 11 + i * 2 });
  }
  await LH.store.saveChat(chat);

  // First: trigger compaction + main call -> wait, main call sets compactedSinceLastTurn=false!
  // So let's test: (a) compaction succeeded and main call fails (or inspect during main call), AND (b) normal call sets lastContextTokens + cacheRead
  let statsDuringMainCall = null;
  ctx.fetch = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      // Compaction summarizer response
      const evs = H.assistantSse({ content: "摘要完成" });
      evs.push({ choices: [], usage: { prompt_tokens: 300, completion_tokens: 50, prompt_cache_hit_tokens: 200 } });
      return H.sseResponse(evs);
    }
    // Check chat.usage right after compaction before main turn finishes
    const midChat = LH.store.getChat(chat.id);
    statsDuringMainCall = LH.view.computeSessionStats(midChat, LH.store.getSettings());
    const evs = H.assistantSse({
      toolCalls: [{ id: "p_new", name: "lh_pose_problem", arguments: { title: "N", type: "calc", statement: "1+1", solution: "2" } }]
    });
    evs.push({ choices: [], usage: { prompt_tokens: 180, completion_tokens: 20, prompt_tokens_details: { cached_tokens: 100 } } });
    return H.sseResponse(evs);
  });

  const after = await LH.agent.sendMessage(chat.id, "继续");
  assert.equal(statsDuringMainCall.invalidatedByCompaction, true, "compaction invalidates context meter until main turn finishes");
  assert.equal(statsDuringMainCall.lastContextTokens, null);

  assert.equal(after.usage.prompt, 480);
  assert.equal(after.usage.completion, 70);
  assert.equal(after.usage.cacheRead, 300);
  assert.equal(after.usage.lastContextTokens, 200, "lastContextTokens comes from main turn (180+20), NOT summarizer (350)");
  assert.equal(after.usage.compactedSinceLastTurn, false);
});

H.test("10. agent.getStreamingState tracks active streamingMessageId in flight and clears when settled", async () => {
  const { ctx, LH } = await setupEnv();
  let resolveStream;
  let capturedStateDuringStream = null;
  ctx.fetch = H.fakeFetch(
    () =>
      new Promise((resolve) => {
        resolveStream = () =>
          resolve(
            H.sseResponse(
              H.assistantSse({
                toolCalls: [{ id: "q1", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q?" } }]
              })
            )
          );
      })
  );

  const p = LH.agent.startTeach({ courseId: "j1ac", goal: "Stream Test" });
  await new Promise((r) => setTimeout(r, 20));
  const chatId = LH.store.listChats({ courseId: "j1ac" })[0].id;
  capturedStateDuringStream = LH.agent.getStreamingState(chatId);
  assert.equal(capturedStateDuringStream.isRunning, true);
  assert.equal(capturedStateDuringStream.streamingIds.length, 1);

  const chatInFlight = LH.store.getChat(chatId);
  const vmLive = LH.view.projectView(chatInFlight, capturedStateDuringStream);
  assert.equal(vmLive.items[1].steps[0].isStreaming, true);
  assert.equal(vmLive.items[1].steps[0].id, capturedStateDuringStream.streamingIds[0]);

  resolveStream();
  await p;
  const settledState = LH.agent.getStreamingState(chatId);
  assert.equal(settledState.isRunning, false);
  assert.deepEqual(plain(settledState.streamingIds), []);
});

H.test("11. submitAnswer with action:'dont_know' records fail/confidence:0 evidence, clears pending, and sends honest boundary", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "pr_1", name: "lh_pose_probe", arguments: { concept: "线性组合", format: "free", prompt: "什么是线性组合？" } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "done_1", name: "lh_probe_done", arguments: { concreteGoal: "G", held: [], edge: ["线性组合"] } }]
        })
      );
    }
    if (idx === 2) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            { id: "pl_1", name: "lh_plan_init", arguments: { goalTitle: "G", nodes: [{ id: "n1", title: "基础", deps: [], conceptRef: "j1ac:ch5:base" }, { id: "n2", title: "目标", deps: ["n1"] }] } },
            { id: "chk_1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "mcq", prompt: "Q?", options: ["A", "B"], correctIndex: 1 } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "chk_repair", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S0", format: "free", prompt: "Simpler?", previousOutcome: "fail" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", chapterKey: "ch5", goal: "G" });
  const afterProbeDk = await LH.agent.submitAnswer(chat.id, { action: "dont_know", thinking: "还没学过" });

  // Probe outcome & evidence recorded as fail with confidence 0
  assert.equal(afterProbeDk.outcomes[0].outcome, "fail");
  assert.equal(afterProbeDk.outcomes[0].confidence, 0);
  const probeEvs = LH.store.listEvidence({ courseId: "j1ac", nodeRef: `chat:${chat.id}:probe:线性组合` });
  assert.equal(probeEvs.length, 1);
  assert.equal(probeEvs[0].outcome, "fail");
  assert.equal(probeEvs[0].confidence, 0);

  const probeAnsMsg = afterProbeDk.messages.find((m) => m.display === "answer" && m.toolCallId === "pr_1");
  assert.equal(probeAnsMsg.answer.dontKnow, true);
  assert.equal(probeAnsMsg.answer.confidence, 0);
  assert.ok(probeAnsMsg.content.includes("Learner response: I don't know (honest boundary — chose not to guess)"));
  assert.ok(probeAnsMsg.content.includes("Think-out-loud: 还没学过"));
  assert.ok(probeAnsMsg.content.includes("Action: dont_know"));

  // Check pending is chk_1 -> submit dont_know -> records fail/0 on j1ac:ch5:base and transitions to repair check
  const afterCheckDk = await LH.agent.submitAnswer(chat.id, { action: "dont_know" });
  assert.equal(afterCheckDk.pending.toolCallId, "chk_repair");
  const checkEvs = LH.store.listEvidence({ courseId: "j1ac", nodeRef: "j1ac:ch5:base" });
  assert.equal(checkEvs.length, 1);
  assert.equal(checkEvs[0].outcome, "fail");
  assert.equal(checkEvs[0].confidence, 0);
  assertPaired(fake.calls[3].body.messages);
});

H.test("12. Citations normalize, expand into wire messages, and preserve answer.citations & userMsg.citations", async () => {
  const { ctx, LH } = await setupEnv();
  const cits = [
    { id: "c1", title: "Lemma 5.4", quote: "  xa + yb = gcd(a, b)  ", sourceId: "j1ac:ch5:bez" },
    { quote: "x".repeat(700) }
  ];
  const norm = LH.view.normalizeCitations(cits);
  assert.equal(norm.length, 2);
  assert.equal(norm[0].quote, "xa + yb = gcd(a, b)");
  assert.equal(norm[1].quote.length, 600);

  const expandedInline = LH.view.expandCitationsForModel("请解释这句 ⟦cite:定理1|若 d|a 且 d|b，则 d|(a+b)⟧", norm.slice(0, 1));
  assert.ok(expandedInline.includes("[学习者引用片段 · Lemma 5.4]\n> xa + yb = gcd(a, b)"));
  assert.ok(expandedInline.includes("[学习者引用片段 · 定理1]\n> 若 d|a 且 d|b，则 d|(a+b)"));
  assert.ok(expandedInline.endsWith("请解释这句"));

  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "p1", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q?" } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "gr1", name: "lh_probe_done", arguments: { concreteGoal: "G", held: ["c"], edge: [] } }]
        })
      );
    }
    return H.sseResponse(H.assistantSse({ content: "Followup answered" }));
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  const afterAns = await LH.agent.submitAnswer(chat.id, {
    answer: "由定义可得",
    confidence: 85,
    action: "answer",
    citations: [{ title: "Lemma 5.4", quote: "xa + yb = gcd(a, b)" }]
  });
  const ansMsg = afterAns.messages.find((m) => m.display === "answer");
  assert.equal(ansMsg.answer.citations.length, 1);
  assert.equal(ansMsg.answer.citations[0].title, "Lemma 5.4");
  const req1Tool = fake.calls[1].body.messages.find((m) => m.role === "tool");
  assert.ok(req1Tool.content.includes("[学习者引用片段 · Lemma 5.4]\n> xa + yb = gcd(a, b)"));

  // Completed followup via sendMessage with citations
  afterAns.phase = "completed";
  afterAns.pending = null;
  await LH.store.saveChat(afterAns);
  const afterFollow = await LH.agent.sendMessage(chat.id, "为什么这里成立？", {
    citations: [{ title: "Note", quote: "d divides both" }]
  });
  const fMsg = afterFollow.messages.find((m) => m.role === "user" && m.content === "为什么这里成立？");
  assert.ok(fMsg && fMsg.citations.length === 1);
  const lastUserWire = fake.calls[fake.calls.length - 1].body.messages.filter((m) => m.role === "user").pop();
  assert.ok(lastUserWire.content.includes("[学习者引用片段 · Note]\n> d divides both"));
  assert.ok(lastUserWire.content.includes("为什么这里成立？"));
});

H.test("13. agent.nextProblem transitions from practice-pause dock to next Practitioner problem", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "p1", name: "lh_pose_problem", arguments: { title: "P1", type: "calc", statement: "1+1=?", solution: "2" } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "c1", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "Good", recallCue: "Add" } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "p2", name: "lh_pose_problem", arguments: { title: "P2", type: "calc", statement: "2+3=?", solution: "5" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startPractice({ courseId: "j1ac", goal: "算术" });
  const paused = await LH.agent.submitAnswer(chat.id, { answer: "2", confidence: 90, action: "answer" });
  assert.equal(LH.view.projectView(paused).dock.kind, "practice-pause");

  const nextChat = await LH.agent.nextProblem(chat.id);
  const nextMarker = nextChat.messages.find((m) => m.display === "practice-next");
  assert.ok(nextMarker);
  assert.ok(nextMarker.content.includes("Action: next_problem"));
  assert.equal(nextChat.pending.toolCallId, "p2");
  assert.equal(LH.view.projectView(nextChat).dock.kind, "problem");
  assertPaired(fake.calls[2].body.messages);
});

H.test("14. buildWireMessages parity when view.js is present vs absent", async () => {
  const envWithView = await setupEnv({ withoutView: false });
  const envNoView = await setupEnv({ withoutView: true });

  function buildSampleChat() {
    return {
      id: "c_par",
      courseId: "j1ac",
      chapterKey: "ch5",
      kind: "teach",
      phase: "teach",
      goal: "G",
      summary: "摘要内容",
      summaryThroughId: "t1",
      messages: [
        { id: "k1", role: "user", display: "kickoff", content: "KICKOFF" },
        { id: "a1", role: "assistant", agentRole: "prober", content: "P1", toolCalls: [{ id: "tc1", name: "lh_pose_probe", arguments: {} }] },
        { id: "t1", role: "tool", toolCallId: "tc1", toolName: "lh_pose_probe", display: "answer", content: "ans1" },
        { id: "c_ctx", role: "context", content: "side note" },
        { id: "u1", role: "user", content: "follow 1", citations: [{ title: "Ref", quote: "q1" }] },
        { id: "a_fail", role: "assistant", content: "partial", failed: true }
      ]
    };
  }

  const w1 = envWithView.LH.agent.buildWireMessages(buildSampleChat(), "teacher");
  const w2 = envNoView.LH.agent.buildWireMessages(buildSampleChat(), "teacher");
  assert.deepEqual(plain(w1), plain(w2));
  assertPaired(w1);
  assert.ok(w1.some((m) => m.role === "user" && m.content.includes("<summary_data>")));
  assert.ok(w1.some((m) => m.role === "user" && m.content.includes("[学习者引用片段 · Ref]\n> q1")));
  assert.notEqual(w1[w1.length - 1].role, "assistant");
});

H.test("15. prompts.js includes dont_know and practice conclude-pause contracts", async () => {
  const { LH } = await setupEnv();
  const P = LH.prompts;
  assert.ok(P.DEFAULTS.prober.system.includes("Action: dont_know"));
  assert.ok(P.DEFAULTS.teacher.system.includes("Action: dont_know"));
  assert.ok(P.DEFAULTS.practitioner.system.includes("Action: next_problem"));
  assert.ok(P.DEFAULTS.practitioner.system.includes("do NOT pose a new `lh_pose_problem` in the same message"));
});

H.test("16. projectView records rejectedTools after posedQuestion and suppresses cards for rejected tool calls", async () => {
  const { LH } = await setupEnv();
  const chat = {
    id: "c_rej_view",
    kind: "teach",
    phase: "probe",
    goal: "G",
    messages: [
      { id: "k1", role: "user", display: "kickoff", content: "Goal" },
      {
        id: "a_lk",
        role: "assistant",
        agentRole: "prober",
        content: "",
        reasoning: "Look up course",
        toolCalls: [{ id: "tc_lk", name: "lh_lookup_course", arguments: { chapterKey: "ch5" } }]
      },
      { id: "t_lk", role: "tool", toolCallId: "tc_lk", toolName: "lh_lookup_course", display: "hidden", content: "[]" },
      {
        id: "a_rej",
        role: "assistant",
        agentRole: "prober",
        content: "",
        reasoning: "Bad probe and disallowed goal",
        toolCalls: [
          { id: "tc_bad_probe", name: "lh_pose_probe", arguments: { concept: "x", format: "mcq", prompt: "Hidden?" } },
          { id: "tc_bad_goal", name: "lh_goal_reached", arguments: { synthesis: "Must not render" } }
        ]
      },
      {
        id: "t_bad_probe",
        role: "tool",
        toolCallId: "tc_bad_probe",
        toolName: "lh_pose_probe",
        display: "hidden",
        content: JSON.stringify({ error: "Commit explanation before answer" })
      },
      {
        id: "t_bad_goal",
        role: "tool",
        toolCallId: "tc_bad_goal",
        toolName: "lh_goal_reached",
        display: "hidden",
        content: JSON.stringify({ error: "tool lh_goal_reached is not available in the prober phase" })
      }
    ]
  };

  const vm = LH.view.projectView(chat);
  const grp = vm.items[1];
  assert.equal(grp.type, "assistant-group");
  assert.equal(grp.steps.length, 2);

  const s0 = grp.steps[0];
  assert.deepEqual(plain(s0.rejectedTools), []);
  const s1 = grp.steps[1];
  const keys = Object.keys(s1);
  assert.ok(keys.indexOf("reasoning") < keys.indexOf("content"));
  assert.ok(keys.indexOf("content") < keys.indexOf("cards"));
  assert.ok(keys.indexOf("cards") < keys.indexOf("posedQuestion"));
  assert.ok(keys.indexOf("posedQuestion") < keys.indexOf("rejectedTools"));
  assert.equal(s1.posedQuestion, null);
  assert.equal(s1.conclusion, null, "rejected lh_goal_reached must not attach conclusion");
  assert.equal(s1.cards.length, 0, "rejected tool calls must not emit cards");
  assert.deepEqual(plain(s1.rejectedTools), [
    { toolCallId: "tc_bad_probe", toolName: "lh_pose_probe", error: "Commit explanation before answer" },
    { toolCallId: "tc_bad_goal", toolName: "lh_goal_reached", error: "tool lh_goal_reached is not available in the prober phase" }
  ]);
});

H.test("17. projectView annotates isLookupOnly, isRejectedAttempt, and superseded flags across error, live-retry, and succeeded groups", async () => {
  const { LH } = await setupEnv();
  const baseMsgs = [
    { id: "k1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "a_lk1",
      role: "assistant",
      agentRole: "prober",
      content: "",
      reasoning: "Lookup 1",
      toolCalls: [{ id: "tc_lk1", name: "lh_lookup_course", arguments: { chapterKey: "ch3" } }]
    },
    { id: "t_lk1", role: "tool", toolCallId: "tc_lk1", toolName: "lh_lookup_course", display: "hidden", content: "[]" },
    {
      id: "a_lk2",
      role: "assistant",
      agentRole: "prober",
      content: "",
      reasoning: "Lookup 2",
      toolCalls: [{ id: "tc_lk2", name: "lh_lookup_course", arguments: { chapterKey: "ch2" } }]
    },
    { id: "t_lk2", role: "tool", toolCallId: "tc_lk2", toolName: "lh_lookup_course", display: "hidden", content: "[]" },
    {
      id: "a_rej",
      role: "assistant",
      agentRole: "prober",
      content: "Orphaned preamble before rejected tool call",
      reasoning: "Try probe",
      toolCalls: [{ id: "tc_rej", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q?" } }]
    },
    {
      id: "t_rej",
      role: "tool",
      toolCallId: "tc_rej",
      toolName: "lh_pose_probe",
      display: "hidden",
      content: JSON.stringify({ error: "Transfer gate" })
    }
  ];

  // 1. Settled error group (isRunning = false, no primary step): superseded must stay FALSE so diagnostics remain visible
  const failedChat = { id: "c_sup_err", kind: "teach", phase: "probe", status: "error", messages: baseMsgs.slice() };
  const vmErr = LH.view.projectView(failedChat, { isRunning: false });
  const gErr = vmErr.items[1];
  assert.equal(gErr.steps.length, 3);
  assert.equal(gErr.steps[0].isLookupOnly, true);
  assert.equal(gErr.steps[1].isLookupOnly, true);
  assert.equal(gErr.steps[2].isRejectedAttempt, true);
  assert.deepEqual(plain(gErr.steps.map((s) => s.superseded)), [false, false, false]);

  // 2. Live retrying group (isRunning = true): lookup and rejected steps fold immediately while retrying,
  // even if stale settled step IDs are still present in streamingIds alongside a newly streaming trailing step!
  const vmLive = LH.view.projectView(failedChat, {
    isRunning: true,
    streamingIds: new Set(["a_lk1", "a_lk2", "a_rej"])
  });
  assert.deepEqual(plain(vmLive.items[1].steps.map((s) => s.isStreaming)), [false, false, false]);
  assert.deepEqual(plain(vmLive.items[1].steps.map((s) => s.superseded)), [true, true, true]);

  const liveWithActive4 = {
    id: "c_sup_live4",
    kind: "teach",
    phase: "probe",
    status: "running",
    messages: baseMsgs.concat([{ id: "a_live4", role: "assistant", agentRole: "prober", content: "", reasoning: "" }])
  };
  const vmLive4 = LH.view.projectView(liveWithActive4, {
    isRunning: true,
    streamingIds: new Set(["a_lk1", "a_lk2", "a_rej", "a_live4"])
  });
  assert.deepEqual(plain(vmLive4.items[1].steps.map((s) => s.isStreaming)), [false, false, false, true]);
  assert.deepEqual(plain(vmLive4.items[1].steps.map((s) => s.superseded)), [true, true, true, false]);

  // 3. Settled succeeded group (Call 4 poses valid probe): steps[0..2] superseded, step[3] primary, key order preserved
  const okMsgs = baseMsgs.concat([
    {
      id: "a_ok",
      role: "assistant",
      agentRole: "prober",
      content: "Final valid intro",
      reasoning: "Valid probe",
      toolCalls: [{ id: "tc_ok", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Valid Q?" } }]
    }
  ]);
  const okChat = {
    id: "c_sup_ok",
    kind: "teach",
    phase: "probe",
    status: "idle",
    pending: { kind: "probe", toolCallId: "tc_ok", toolName: "lh_pose_probe", payload: { format: "free", prompt: "Valid Q?" } },
    messages: okMsgs
  };
  const vmOk = LH.view.projectView(okChat, { isRunning: false });
  const gOk = vmOk.items[1];
  assert.equal(gOk.steps.length, 4);
  assert.deepEqual(plain(gOk.steps.map((s) => s.superseded)), [true, true, true, false]);
  const keys = Object.keys(gOk.steps[2]);
  assert.ok(keys.indexOf("rejectedTools") < keys.indexOf("isRejectedAttempt"));
  assert.ok(keys.indexOf("isRejectedAttempt") < keys.indexOf("isLookupOnly"));
  assert.ok(keys.indexOf("isLookupOnly") < keys.indexOf("superseded"));
});

H.run();

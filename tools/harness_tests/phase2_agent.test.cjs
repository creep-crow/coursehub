"use strict";
const H = require("./_load.cjs");
const assert = H.assert;

function fnv1a(str) {
  let h = 0x811c9dc5;
  const s = String(str || "");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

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

function assertAllRequestsPaired(fakeFetch) {
  for (let i = 0; i < fakeFetch.calls.length; i++) {
    const body = fakeFetch.calls[i].body;
    if (body && Array.isArray(body.messages)) {
      assertPaired(body.messages);
    }
  }
}

async function setupEnv(opts) {
  const o = opts || {};
  const divId = `j1ac:ch5:${fnv1a("theorem|Division Theorem")}`;
  const bezId = `j1ac:ch5:${fnv1a("theorem|Bézout's Lemma")}`;
  const ctx = H.createContext({
    APP: { state: () => ({ langMode: o.langMode || "zh" }) },
    CourseHub: {
      fingerprint: fnv1a,
      get(id) {
        if (id === "nograph") {
          return {
            manifest: {
              id: "nograph",
              meta: { code: "NG", titleZh: "无图课程", titleEn: "No Graph" }
            },
            data: {}
          };
        }
        if (id !== "j1ac") return null;
        return {
          manifest: {
            id: "j1ac",
            meta: { code: "J1AC", titleZh: "集合论、复数与整数", titleEn: "Set Theory, Complex Numbers & Integers" },
            overview: {
              conventionsZh: "自然数从 1 开始。",
              habitsZh: "<p>禁用计算器。</p>"
            },
            chapters: [{ key: "ch5", navZh: "第 5 章", navEn: "Ch 5" }]
          },
          data: {
            ch5: {
              titleZh: "第五章：整数理论",
              titleEn: "Chapter 5: Integers",
              sections: [
                {
                  id: "5.1",
                  titleZh: "5.1 带余除法",
                  titleEn: "5.1 Divisibility",
                  concepts: [{ type: "theorem", labelZh: "带余除法定理", labelEn: "Division Theorem" }]
                },
                {
                  id: "5.4",
                  titleZh: "5.4 裴蜀引理",
                  titleEn: "5.4 Bézout's Lemma",
                  concepts: [{ type: "theorem", labelZh: "裴蜀引理", labelEn: "Bézout's Lemma" }]
                }
              ]
            },
            graph: o.withoutGraph
              ? undefined
              : {
                  version: 1,
                  nodes: [
                    { id: divId, chapter: "ch5", ref: "Theorem 5.1", labelZh: "带余除法定理", labelEn: "Division Theorem" },
                    { id: bezId, chapter: "ch5", ref: "Lemma 5.4", labelZh: "裴蜀引理", labelEn: "Bézout's Lemma" }
                  ],
                  edges: [
                    { premises: [divId], conclusion: bezId, ref: "Proof of Lemma 5.4, p.52" }
                  ]
                }
          }
        };
      }
    }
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

  return { ctx, LH, backend, divId, bezId };
}

H.test("P2-1. Practitioner loop: hint does not grade/reveal solution, isolated prereq & conclude reveals committed solution", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "prob_main",
              name: "lh_pose_problem",
              arguments: {
                title: "线性丢番图方程",
                type: "mcq",
                statement: "方程 6x+9y=5 是否有整数解？",
                options: ["有", "无"],
                correctIndex: 1,
                solution: "因为 gcd(6,9)=3 不能整除 5，故无解。"
              }
            }
          ]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          content: "先做一个前置隔离练习：",
          toolCalls: [
            {
              id: "prob_iso",
              name: "lh_pose_problem",
              arguments: {
                title: "前置：求 gcd(6,9)",
                type: "calc",
                statement: "计算 gcd(6,9)",
                isolated: true,
                isolatedTarget: "裴蜀引理前置公因数",
                solution: "gcd(6,9)=3"
              }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        content: "总结完成。",
        toolCalls: [
          {
            id: "conc_1",
            name: "lh_conclude_problem",
            arguments: {
              outcome: "assisted",
              feedback: "先算最大公因数就能立即判断。",
              recallCue: "ax+by=c 有整数解当且仅当 gcd(a,b)|c"
            }
          }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startPractice({ courseId: "j1ac", chapterKey: "ch5", goal: "丢番图方程" });
  assert.equal(chat.pending.kind, "problem");
  assert.equal(chat.pending.payload.solution, undefined, "solution must not be in pending.payload");
  assert.equal(chat.pending.payload.correctIndex, undefined, "correctIndex must not be in pending.payload");

  // Hint even with selectedIndex must NOT trigger local grading or record fail evidence
  const afterHint = await LH.agent.submitAnswer(chat.id, { answer: "", selectedIndex: 0, action: "hint" });
  assert.equal(afterHint.outcomes.length, 0, "hint must not record local MCQ outcome");
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 0);
  assert.equal(afterHint.pending.toolCallId, "prob_iso");
  assert.equal(afterHint.pending.payload.isolated, true);
  assert.equal(afterHint.pending.payload.isolatedTarget, "裴蜀引理前置公因数");
  assert.equal(afterHint.pending.payload.solution, undefined);

  // Conclude without repeating solution: runtime must reveal committed solution on lh_conclude_problem
  const afterAns = await LH.agent.submitAnswer(chat.id, { answer: "3", action: "answer" });
  assert.equal(afterAns.pending, null);
  const concludeMsg = afterAns.messages.find(
    (m) => m.role === "assistant" && Array.isArray(m.toolCalls) && m.toolCalls[0].name === "lh_conclude_problem"
  );
  assert.ok(concludeMsg, "must have conclude message");
  assert.equal(concludeMsg.toolCalls[0].arguments.solution, "gcd(6,9)=3");

  const evs = LH.store.listEvidence({ courseId: "j1ac" });
  assert.equal(evs.length, 1);
  assert.equal(evs[0].outcome, "partial");
  assert.equal(evs[0].nodeRef, `chat:${chat.id}:problem:prob_iso`);
  assertAllRequestsPaired(fake);
});

H.test("P2-2. Model-based summary compaction: tool-less request, strips secrets & reasoning, preserves original messages, counts usage", async () => {
  const { ctx, LH } = await setupEnv();
  await LH.store.updateSettings({ contextBudget: 420 });

  const chat = await LH.store.createChat({ courseId: "j1ac", kind: "practice", goal: "Big Practice" });
  const pad = "已知条件与讨论步骤内容填充文本。".repeat(12);
  chat.messages.push({ id: "k0", role: "user", content: "KICKOFF", display: "kickoff", createdAt: 1 });
  chat.messages.push({
    id: "a0",
    role: "assistant",
    content: "Q0 " + pad,
    reasoning: "SECRET_REASONING_SHOULD_NOT_COMPACT",
    toolCalls: [
      {
        id: "p0",
        name: "lh_pose_problem",
        arguments: {
          title: "T0",
          type: "mcq",
          statement: "S0",
          options: ["A", "B"],
          correctIndex: 1,
          solution: "SECRET_SOLUTION_UNREVEALED"
        }
      }
    ],
    createdAt: 2
  });
  chat.messages.push({ id: "t0", role: "tool", toolCallId: "p0", toolName: "lh_pose_problem", content: "Learner answer: B", display: "answer", createdAt: 3 });
  chat.messages.push({
    id: "a1",
    role: "assistant",
    content: "Q1 " + pad,
    reasoning: "SECRET_REASONING_2",
    toolCalls: [{ id: "p1", name: "lh_pose_problem", arguments: { title: "T1", type: "calc", statement: "S1", solution: "ANOTHER_SECRET" } }],
    createdAt: 4
  });
  chat.messages.push({ id: "t1", role: "tool", toolCallId: "p1", toolName: "lh_pose_problem", content: "ans1", display: "answer", createdAt: 5 });
  // Protected tail (>= 8 messages)
  for (let i = 2; i <= 5; i++) {
    chat.messages.push({
      id: `a${i}`,
      role: "assistant",
      content: `Tail ${i}`,
      toolCalls: [{ id: `p${i}`, name: "lh_pose_problem", arguments: { title: `T${i}`, type: "calc", statement: `S${i}`, solution: `SOL${i}` } }],
      createdAt: 10 + i * 2
    });
    chat.messages.push({ id: `t${i}`, role: "tool", toolCallId: `p${i}`, toolName: "lh_pose_problem", content: `ans${i}`, display: "answer", createdAt: 11 + i * 2 });
  }
  const origCount = chat.messages.length;
  await LH.store.saveChat(chat);

  let seenSummaryCall = null;
  let seenMainCall = null;
  const fake = H.fakeFetch((_url, _init, body, idx) => {
    if (idx === 0) {
      seenSummaryCall = body;
      const evs = H.assistantSse({ content: "已验证 T0/T1 练习进展。" });
      evs.push({ choices: [], usage: { prompt_tokens: 120, completion_tokens: 30 } });
      return H.sseResponse(evs);
    }
    seenMainCall = body;
    const evs = H.assistantSse({
      toolCalls: [
        { id: "p_next", name: "lh_pose_problem", arguments: { title: "Next", type: "calc", statement: "Solve next", solution: "S_next" } }
      ]
    });
    evs.push({ choices: [], usage: { prompt_tokens: 80, completion_tokens: 20 } });
    return H.sseResponse(evs);
  });
  ctx.fetch = fake;

  const after = await LH.agent.sendMessage(chat.id, "继续下一题");
  assert.ok(seenSummaryCall, "compaction LLM call must happen");
  assert.ok(!seenSummaryCall.tools || seenSummaryCall.tools.length === 0, "compaction request must be tool-less");
  const summaryReqText = JSON.stringify(seenSummaryCall.messages);
  assert.ok(!summaryReqText.includes("SECRET_REASONING"), "reasoning must NOT enter compaction input");
  assert.ok(!summaryReqText.includes("SECRET_SOLUTION_UNREVEALED"), "unrevealed solution must NOT enter compaction input");
  assert.ok(!summaryReqText.includes("ANOTHER_SECRET"), "unrevealed solution 2 must NOT enter compaction input");
  assert.ok(!summaryReqText.includes("correctIndex"), "correctIndex must NOT enter compaction input");

  assert.equal(after.summary, "已验证 T0/T1 练习进展。");
  assert.equal(after.summaryThroughId, "t1");
  assert.equal(after.messages.length, origCount + 2, "original messages must remain intact (plus new user + assistant)");
  assert.equal(after.usage.calls, 2);
  assert.equal(after.usage.prompt, 200);
  assert.equal(after.usage.completion, 50);

  // Main call must use summary as untrusted user context & remain paired
  assert.ok(seenMainCall);
  assertPaired(seenMainCall.messages);
  const sysContent = seenMainCall.messages[0].content;
  assert.ok(sysContent.includes("不可信上下文数据"), "system must warn about untrusted summary");
  const wireUserSummary = seenMainCall.messages.find((m) => m.role === "user" && m.content.includes("<summary_data>"));
  assert.ok(wireUserSummary, "summary must be injected as untrusted user data block");
  assert.ok(wireUserSummary.content.includes("已验证 T0/T1 练习进展。"));

  // Synchronous buildWireMessages uses persisted summary without network calls
  const callsBeforeSync = fake.calls.length;
  const syncWire = LH.agent.buildWireMessages(after, "practitioner");
  assert.equal(fake.calls.length, callsBeforeSync, "buildWireMessages must be synchronous with no network calls");
  assertPaired(syncWire.slice(0, -1));
  assert.equal(syncWire[syncWire.length - 1].tool_calls[0].id, "p_next");
  assert.ok(syncWire.some((m) => m.role === "user" && m.content.includes("已验证 T0/T1 练习进展。")));
});

H.test("P2-3. Compaction failure falls back to whole-group trim; compaction abort cancels cleanly", async () => {
  const { ctx, LH } = await setupEnv();
  await LH.store.updateSettings({ contextBudget: 350 });

  function seedLargeChat(chat) {
    const pad = "占位长度讨论步骤文本。".repeat(12);
    chat.messages.push({ id: "k0", role: "user", content: "KICKOFF", display: "kickoff", createdAt: 1 });
    for (let i = 0; i < 6; i++) {
      chat.messages.push({
        id: `a${i}`,
        role: "assistant",
        content: `Msg ${i} ${pad}`,
        toolCalls: [{ id: `q${i}`, name: "lh_pose_problem", arguments: { title: `T${i}`, type: "calc", statement: `S${i}`, solution: `SOL${i}` } }],
        createdAt: 10 + i * 2
      });
      chat.messages.push({ id: `t${i}`, role: "tool", toolCallId: `q${i}`, toolName: "lh_pose_problem", content: `ans${i}`, display: "answer", createdAt: 11 + i * 2 });
    }
  }

  // Case A: compaction fails (500) -> fallback whole-group trim, turn still succeeds
  const c1 = await LH.store.createChat({ courseId: "j1ac", kind: "practice", goal: "Fallback" });
  seedLargeChat(c1);
  const origLen1 = c1.messages.length;
  await LH.store.saveChat(c1);

  const fake1 = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) return new Response("Server Error", { status: 500 });
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "q_ok", name: "lh_pose_problem", arguments: { title: "OK", type: "calc", statement: "Done", solution: "S" } }]
      })
    );
  });
  ctx.fetch = fake1;

  const after1 = await LH.agent.sendMessage(c1.id, "continue");
  assert.equal(after1.status, "idle");
  assert.equal(after1.summary, null);
  assert.equal(after1.messages.length, origLen1 + 2);
  assert.ok(fake1.calls[1].body.messages.some((m) => m.role === "user" && m.content.includes("[较早的对话已省略]")));
  assertAllRequestsPaired(fake1);

  // Case B: compaction aborted -> cancels turn cleanly without corrupting history
  const c2 = await LH.store.createChat({ courseId: "j1ac", kind: "practice", goal: "AbortCompact" });
  seedLargeChat(c2);
  const origLen2 = c2.messages.length;
  await LH.store.saveChat(c2);

  ctx.fetch = (_url, init) => {
    return new Promise((_resolve, reject) => {
      init.signal.addEventListener("abort", () => {
        const err = new Error("Aborted");
        err.name = "AbortError";
        reject(err);
      });
    });
  };

  const pendingP = LH.agent.sendMessage(c2.id, "go");
  await new Promise((r) => setTimeout(r, 15));
  LH.agent.abort(c2.id);
  const after2 = await pendingP;
  assert.equal(after2.status, "idle");
  assert.equal(after2.summary, null);
  assert.equal(after2.messages.length, origLen2 + 1);
});

H.test("P2-4. Course dependency graph context: FNV-1a ID match, predecessors & refs injected; missing graph runs normally", async () => {
  const { LH, divId, bezId } = await setupEnv();

  const chat = await LH.store.createChat({
    courseId: "j1ac",
    chapterKey: "ch5",
    kind: "teach",
    goal: "裴蜀引理",
    anchor: { kind: "concept", id: bezId, title: "裴蜀引理" }
  });
  chat.phase = "teach";
  chat.plan = {
    goalTitle: "裴蜀引理",
    nodes: [{ id: "n1", title: "裴蜀引理", conceptRef: bezId }]
  };
  chat.messages.push({ id: "k", role: "user", content: "kick", display: "kickoff", createdAt: 1 });

  const wire = LH.agent.buildWireMessages(chat, "teacher");
  const sys = wire[0].content;
  assert.ok(sys.includes(`[${divId}]`), "chapter concept must include FNV-1a card ID");
  assert.ok(sys.includes(`[${bezId}]`), "chapter concept must include FNV-1a card ID for Bezout");
  assert.ok(sys.includes("课程依赖图直接前驱"), "must inject dependency graph predecessors");
  assert.ok(sys.includes(divId), "must include direct predecessor ID");
  assert.ok(sys.includes("Theorem 5.1"), "must include predecessor verifiable ref");
  assert.ok(sys.includes("Proof of Lemma 5.4, p.52"), "must include edge verifiable ref");

  // Course without graph runs normally
  const chatNoGraph = await LH.store.createChat({
    courseId: "nograph",
    kind: "teach",
    goal: "无图目标"
  });
  chatNoGraph.messages.push({ id: "k2", role: "user", content: "kick", display: "kickoff", createdAt: 1 });
  const wireNoGraph = LH.agent.buildWireMessages(chatNoGraph, "prober");
  assert.ok(!wireNoGraph[0].content.includes("课程依赖图直接前驱"));
});

H.test("P2-5. [F04] Sync command lock rejects concurrent submitAnswer before mutating state or evidence; submissionId idempotent", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "mcq_1",
              name: "lh_pose_probe",
              arguments: { concept: "div", format: "mcq", prompt: "Q?", options: ["A", "B"], correctIndex: 1 }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "d1", name: "lh_probe_done", arguments: { concreteGoal: "g", held: ["div"], edge: [], previousOutcome: "pass" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "test" });

  // Concurrent submitAnswer calls synchronously
  const p1 = LH.agent.submitAnswer(chat.id, { selectedIndex: 1, action: "answer", submissionId: "sub_1" });
  const p2 = LH.agent.submitAnswer(chat.id, { selectedIndex: 0, action: "answer", submissionId: "sub_2" });

  const [r1, r2] = await Promise.allSettled([p1, p2]);
  assert.equal(r1.status, "fulfilled");
  assert.equal(r2.status, "rejected");
  assert.ok(r2.reason.message.includes("运行中"));

  const answers = r1.value.messages.filter((m) => m.display === "answer");
  assert.equal(answers.length, 1, "only one answer must be written");
  assert.equal(answers[0].answer.selectedIndex, 1);
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 1);

  // Re-submitting same submissionId is idempotent
  const r3 = await LH.agent.submitAnswer(chat.id, { selectedIndex: 1, action: "answer", submissionId: "sub_1" });
  assert.equal(r3.messages.filter((m) => m.display === "answer").length, 1);
});

H.test("P2-6. [F02] recoverStaleChats replays unsettled toolCalls snapshot idempotently and retry() stays tool-paired", async () => {
  const { ctx, LH, backend } = await setupEnv();

  const chat = await LH.store.createChat({ courseId: "j1ac", goal: "recover tools" });
  chat.status = "running";
  chat.pending = null;
  chat.messages.push({ id: "k0", role: "user", content: "kick", display: "kickoff", createdAt: 1 });
  chat.messages.push({
    id: "a_crash",
    role: "assistant",
    agentRole: "prober",
    content: "Let me ask you:",
    toolCalls: [
      { id: "q_crash", name: "lh_pose_probe", arguments: { concept: "c1", format: "free", prompt: "What is gcd(2,4)?" } }
    ],
    createdAt: 2
  });
  await LH.store.saveChat(chat);

  // Re-init fresh store on same backend to simulate page reload
  await LH.store.init({ backend });
  const recovered = await LH.agent.recoverStaleChats();
  assert.equal(recovered.length, 1);

  const reloaded = LH.store.getChat(chat.id);
  assert.equal(reloaded.status, "idle");
  assert.ok(reloaded.pending, "pending must be restored from unsettled toolCall");
  assert.equal(reloaded.pending.toolCallId, "q_crash");
  assert.equal(reloaded.pending.payload.prompt, "What is gcd(2,4)?");

  // Retry while pending is open should NOT send unpaired tool_calls to LLM
  const fake = H.fakeFetch(() => H.sseResponse(H.assistantSse({ content: "should not be called" })));
  ctx.fetch = fake;
  const retried = await LH.agent.retry(chat.id);
  assert.equal(fake.calls.length, 0);
  assert.equal(retried.pending.toolCallId, "q_crash");

  // Submitting answer now sends paired tool reply
  ctx.fetch = H.fakeFetch(() =>
    H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "done_1", name: "lh_probe_done", arguments: { concreteGoal: "g", held: ["c1"], edge: [], previousOutcome: "pass" } }]
      })
    )
  );
  const answered = await LH.agent.submitAnswer(chat.id, { answer: "2", action: "answer" });
  assert.equal(answered.phase, "teach");
  assertPaired(ctx.fetch.calls[0].body.messages);
});

H.test("P2-7. [F08] previousOutcome binds to actually accepted question, never rejected toolCall in same message", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "bad_q",
              name: "lh_pose_probe",
              arguments: { concept: "wrong_concept", format: "mcq", prompt: "Invalid MCQ without options" }
            },
            {
              id: "acc_q",
              name: "lh_pose_probe",
              arguments: { concept: "right_concept", format: "free", prompt: "Valid Q" }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          {
            id: "done_f08",
            name: "lh_probe_done",
            arguments: { concreteGoal: "g", held: ["right_concept"], edge: [], previousOutcome: "pass" }
          }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "test" });
  assert.equal(chat.pending.toolCallId, "acc_q");

  const after = await LH.agent.submitAnswer(chat.id, { answer: "ok", action: "answer" });
  assert.equal(after.outcomes.length, 1);
  assert.equal(after.outcomes[0].toolCallId, "acc_q", "outcome must bind to accepted toolCallId");

  const rightEvs = LH.store.listEvidence({ courseId: "j1ac", nodeRef: `chat:${chat.id}:probe:right_concept` });
  const wrongEvs = LH.store.listEvidence({ courseId: "j1ac", nodeRef: `chat:${chat.id}:probe:wrong_concept` });
  assert.equal(rightEvs.length, 1);
  assert.equal(wrongEvs.length, 0, "rejected toolCall must never receive evidence");
  assertAllRequestsPaired(fake);
});

H.test("P2-8. [F05] askSide generation guard prevents stale cleanup from popping newer placeholder or overwriting newer card thread", async () => {
  const { ctx, LH } = await setupEnv();

  let callNum = 0;
  ctx.fetch = (_url, init) => {
    const myCall = ++callNum;
    if (myCall === 1) {
      // First request hangs until aborted, then waits a tick before rejecting to exercise late cleanup
      return new Promise((_resolve, reject) => {
        init.signal.addEventListener("abort", () => {
          setTimeout(() => {
            const err = new Error("Aborted");
            err.name = "AbortError";
            reject(err);
          }, 15);
        });
      });
    }
    return Promise.resolve(H.sseResponse(H.assistantSse({ content: "第二条旁路回答" })));
  };

  // Variant A: Card side thread (no chatId)
  const cardKey = "card:j1ac:ch5:bezout";
  const p1 = LH.agent.askSide({ threadKey: cardKey, courseId: "j1ac", title: "裴蜀引理", question: "第一问" });
  await new Promise((r) => setTimeout(r, 5));
  const preReg = LH.store.getCardThread(cardKey);
  assert.ok(preReg, "card thread must be registered in store before LLM resolves");

  const p2 = LH.agent.askSide({ threadKey: cardKey, courseId: "j1ac", title: "裴蜀引理", question: "第二问" });
  const [, th2] = await Promise.all([p1, p2]);
  await new Promise((r) => setTimeout(r, 30));

  const finalCard = LH.store.getCardThread(cardKey);
  assert.ok(finalCard.messages.some((m) => m.role === "assistant" && m.content === "第二条旁路回答"), "second answer must remain in card thread");
  assert.equal(th2.messages.filter((m) => m.role === "assistant" && m.content === "第二条旁路回答").length, 1);

  // Variant B: In-session side thread
  callNum = 0;
  const chat = await LH.store.createChat({ courseId: "j1ac", goal: "side test" });
  await LH.store.saveChat(chat);

  const s1 = LH.agent.askSide({ chatId: chat.id, threadKey: "sess_tk", question: "问1" });
  await new Promise((r) => setTimeout(r, 5));
  const s2 = LH.agent.askSide({ chatId: chat.id, threadKey: "sess_tk", question: "问2" });
  await Promise.all([s1, s2]);
  await new Promise((r) => setTimeout(r, 30));

  const reloaded = LH.store.getChat(chat.id);
  const st = reloaded.sideThreads.sess_tk;
  assert.ok(st.messages.some((m) => m.role === "assistant" && m.content === "第二条旁路回答"), "second answer must not be popped by first abort");
});

H.test("P2-9. [F06] deleteChat cancels active main turn & side thread and prevents resurrection via tombstone", async () => {
  const { ctx, LH } = await setupEnv();

  const chat = await LH.store.createChat({ courseId: "j1ac", goal: "delete while running" });
  chat.messages.push({ id: "k0", role: "user", content: "kick", display: "kickoff", createdAt: 1 });
  await LH.store.saveChat(chat);

  const abortedSignals = [];
  ctx.fetch = (_url, init) => {
    abortedSignals.push(init.signal);
    return new Promise((_resolve, reject) => {
      init.signal.addEventListener("abort", () => {
        setTimeout(() => {
          const err = new Error("Aborted");
          err.name = "AbortError";
          reject(err);
        }, 20);
      });
    });
  };

  const turnP = LH.agent.sendMessage(chat.id, "start");
  const sideP = LH.agent.askSide({ chatId: chat.id, threadKey: "side_del", question: "side q" });
  await new Promise((r) => setTimeout(r, 10));

  assert.equal(LH.agent.isRunning(chat.id), true);
  await LH.agent.deleteChat(chat.id);

  assert.equal(LH.store.getChat(chat.id), null, "deleted chat must not exist immediately");
  assert.ok(abortedSignals.every((s) => s.aborted), "both main and side controllers must abort");

  await Promise.allSettled([turnP, sideP]);
  await new Promise((r) => setTimeout(r, 40));

  assert.equal(LH.store.getChat(chat.id), null, "deleted chat must NOT resurrect after background cleanup");
  assert.equal(LH.agent.isRunning(chat.id), false);
});

H.run();

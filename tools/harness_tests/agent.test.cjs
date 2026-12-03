"use strict";
const H = require("./_load.cjs");
const assert = H.assert;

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
  const ctx = H.createContext({
    APP: { state: () => ({ langMode: o.langMode || "zh" }) },
    CourseHub: {
      get(id) {
        if (id !== "j1ac") return null;
        return {
          manifest: {
            id: "j1ac",
            meta: { code: "J1AC", titleZh: "集合论、复数与整数", titleEn: "Set Theory, Complex Numbers & Integers" },
            overview: { habitsZh: "<p>课程约定：自然数从 1 开始；禁用计算器。</p>" },
            chapters: [{ key: "ch5", navZh: "第 5 章：整数", navEn: "Ch 5: Integers" }]
          },
          data: {
            ch5: {
              titleZh: "第五章：整数理论",
              titleEn: "Chapter 5: Integers",
              sections: [
                {
                  id: "5.1",
                  titleZh: "5.1 整除与带余除法",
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
            }
          }
        };
      }
    }
  });

  const LH = H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "agent"]);
  const backend = o.backend || LH.store.createMemoryBackend();
  await LH.store.init({ backend });

  if (!o.skipProfile) {
    const p = LH.store.getActiveProfile();
    await LH.store.saveProfile({
      id: p.id,
      name: "Test",
      baseUrl: "https://api.example.com/v1",
      model: "gpt-test",
      toolMode: o.toolMode || "auto"
    });
    if (!o.skipKey) {
      await LH.store.setKey(p.id, "sk-test-123", { remember: true });
    }
  }

  return { ctx, LH, backend };
}

H.test("1. Full happy path: startTeach -> probe -> submitAnswer -> probe_done -> plan_init + pose_check", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          content: "我们先确认一下前置概念。",
          toolCalls: [
            {
              id: "call_probe_1",
              name: "lh_pose_probe",
              arguments: { concept: "整除", format: "free", prompt: "什么是 a 整除 b？" }
            }
          ]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          content: "",
          toolCalls: [
            {
              id: "call_done_1",
              name: "lh_probe_done",
              arguments: {
                concreteGoal: "理解裴蜀引理",
                held: ["整除定义"],
                edge: ["线性组合"],
                previousOutcome: "pass"
              }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        content: "让我们从整除的线性组合开始。",
        toolCalls: [
          {
            id: "call_plan_1",
            name: "lh_plan_init",
            arguments: {
              goalTitle: "裴蜀引理",
              nodes: [
                { id: "n1", title: "线性组合", deps: [] },
                { id: "n2", title: "裴蜀等式", deps: ["n1"] }
              ]
            }
          },
          {
            id: "call_check_1",
            name: "lh_pose_check",
            arguments: {
              nodeId: "n1",
              stepClaim: "若 d 整除 a 和 b，则 d 整除 xa+yb",
              format: "free",
              prompt: "为什么 d 一定整除 3a+5b？"
            }
          }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", chapterKey: "ch5", goal: "裴蜀引理" });
  assert.equal(chat.pending.kind, "probe");
  assert.equal(chat.phase, "probe");

  const updated = await LH.agent.submitAnswer(chat.id, { answer: "存在整数 k 使 b=ka", confidence: 90, action: "answer" });
  assert.equal(fake.calls.length, 3);
  assert.equal(updated.phase, "teach");
  assert.equal(updated.pending.kind, "check");
  assert.equal(updated.pending.payload.nodeId, "n1");
  assert.ok(updated.bracket);
  assert.equal(updated.bracket.concreteGoal, "理解裴蜀引理");
  assert.ok(updated.plan);
  assert.equal(updated.plan.nodes.length, 2);
  assertAllRequestsPaired(fake);
});

H.test("2. lh_plan_init alone automatically continues within the same turn", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "c1", name: "lh_probe_done", arguments: { concreteGoal: "g", held: ["h"], edge: ["e"] } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "c2",
              name: "lh_plan_init",
              arguments: { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "c3", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", chapterKey: "ch5", goal: "G" });
  assert.equal(fake.calls.length, 3);
  assert.equal(chat.pending.kind, "check");
  assertAllRequestsPaired(fake);
});

H.test("3. Tool pairing helper validates multi-turn requests", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "p1", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q1" } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "p2", name: "lh_pose_probe", arguments: { concept: "c2", format: "free", prompt: "Q2", previousOutcome: "pass" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "test" });
  await LH.agent.submitAnswer(chat.id, { answer: "ans1", action: "answer" });
  assert.equal(fake.calls.length, 2);
  assertAllRequestsPaired(fake);
});

H.test("4. Hint then answer: hint keeps pending, next answer writes role:'user' not second tool reply", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "call_q1", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q1" } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          content: "提示：想想余数范围。",
          toolCalls: [{ id: "call_q1_hint", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "再试试？" } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "call_done", name: "lh_probe_done", arguments: { concreteGoal: "g", held: [], edge: ["c"] } }]
      })
    );
  });
  ctx.fetch = fake;

  // Test specifically when model replies to hint WITHOUT replacing pending (e.g. text-only or same pending)
  // Actually let's test the case where model returns text-only on hint OR another tool:
  // Wait: if model returns text-only on hint, Rule 8 would set pending=free!
  // Let's test Rule 4 directly: after hint, if pending is kept (e.g. model didn't replace pending or we check the message roles):
  // Let's simulate: idx=0 poses call_q1; learner clicks hint -> writes role:"tool" for call_q1, answeredOnce becomes true, pending kept;
  // if model returns text-only (no tool) in xml-disabled mode or we inspect chat.messages before/after:
  const { ctx: ctx2, LH: LH2 } = await setupEnv({ toolMode: "native" });
  const fake2 = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "call_q1", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q1" } }]
        })
      );
    }
    if (idx === 1) {
      // Model gives a hint as text (no tool) in native-only mode -> pending becomes free, OR let's check toolCallId
      return H.sseResponse(H.assistantSse({ content: "Hint: check remainder." }));
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "call_q2", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q2" } }]
      })
    );
  });
  ctx2.fetch = fake2;

  const chat = await LH2.agent.startTeach({ courseId: "j1ac", goal: "test" });
  const afterHint = await LH2.agent.submitAnswer(chat.id, { answer: "", action: "hint" });
  const toolMsgsAfterHint = afterHint.messages.filter((m) => m.role === "tool" && m.toolCallId === "call_q1");
  assert.equal(toolMsgsAfterHint.length, 1);

  const afterAns = await LH2.agent.submitAnswer(chat.id, { answer: "final ans", action: "answer" });
  const toolMsgsAfterAns = afterAns.messages.filter((m) => m.role === "tool" && m.toolCallId === "call_q1");
  assert.equal(toolMsgsAfterAns.length, 1, "Must never send a second tool reply for call_q1");
  const userAns = afterAns.messages.filter((m) => m.role === "user" && m.display === "answer");
  assert.equal(userAns.length, 1);
  assertAllRequestsPaired(fake2);
});

H.test("5. Multiple question tools in one message: first kept, second gets error tool result", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            { id: "q_first", name: "lh_pose_probe", arguments: { concept: "c1", format: "free", prompt: "First?" } },
            { id: "q_second", name: "lh_pose_probe", arguments: { concept: "c2", format: "free", prompt: "Second?" } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "done1", name: "lh_probe_done", arguments: { concreteGoal: "g", held: ["c1"], edge: ["c2"] } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "test" });
  assert.equal(chat.pending.toolCallId, "q_first");
  const ignoredErr = chat.messages.find((m) => m.role === "tool" && m.toolCallId === "q_second");
  assert.ok(ignoredErr);
  assert.ok(ignoredErr.content.includes("only one pending question"));

  await LH.agent.submitAnswer(chat.id, { answer: "ok", action: "answer" });
  assertAllRequestsPaired(fake);
});

H.test("6. Validation failure: code_fill without knowledgePoints retries and succeeds; 3 invalid stops", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "d1", name: "lh_probe_done", arguments: { concreteGoal: "g", held: [], edge: ["e"] } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            { id: "p1", name: "lh_plan_init", arguments: { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] } },
            { id: "bad_chk", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "code_fill", prompt: "Fill", codeTemplate: "int x = __;" } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          {
            id: "good_chk",
            name: "lh_pose_check",
            arguments: {
              nodeId: "n1",
              stepClaim: "S",
              format: "code_fill",
              prompt: "Fill",
              codeTemplate: "int x = __;",
              knowledgePoints: [{ title: "变量初始化", detail: "整数类型赋值" }]
            }
          }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake.calls.length, 3);
  assert.equal(chat.pending.toolCallId, "good_chk");
  assertAllRequestsPaired(fake);

  // Variant 2: 3 consecutive invalid calls with empty prose -> stops after max 2 retries (3 calls total) in tool_validation error (no bare free dock)
  const { ctx: ctx2, LH: LH2 } = await setupEnv();
  const fake2 = H.fakeFetch((_url, _init, _body, idx) => {
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "bad_" + idx, name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "Q" } }]
      })
    );
  });
  ctx2.fetch = fake2;

  const chat2 = await LH2.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake2.calls.length, 3);
  assert.equal(chat2.pending, null);
  assert.equal(chat2.status, "error");
  assert.equal(chat2.lastError.kind, "tool_validation");
  assert.ok(chat2.lastError.message.includes("options"));
  assertAllRequestsPaired(fake2);

  // Variant 3: 3 consecutive invalid calls WITH orphaned preamble prose -> still tool_validation error, NEVER bare free dock
  const { ctx: ctx3, LH: LH3 } = await setupEnv();
  const fake3 = H.fakeFetch((_url, _init, _body, idx) => {
    return H.sseResponse(
      H.assistantSse({
        content: idx === 2 ? "在开始推演之前，我们先做一个简短的边界诊断：" : "",
        toolCalls: [{ id: "bad_prose_" + idx, name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "Q" } }]
      })
    );
  });
  ctx3.fetch = fake3;

  const chat3 = await LH3.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake3.calls.length, 3);
  assert.equal(chat3.status, "error");
  assert.equal(chat3.lastError.kind, "tool_validation");
  assert.equal(chat3.pending, null, "orphaned prose on a rejected tool call must never produce a free dock");
  assertAllRequestsPaired(fake3);
});

H.test("7. Silent no-tool fallback: native text -> xml retry -> toolModeOverride='xml'; second variant: xml also no tool -> free", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(H.assistantSse({ content: "请问你知道什么是整数吗？" }));
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          content: '我们先探测一下。\n<lh_tool name="lh_pose_probe">{"concept":"整数","format":"free","prompt":"什么是整数？"}</lh_tool>'
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        content: '<lh_tool name="lh_probe_done">{"concreteGoal":"G","held":["整数"],"edge":[]}</lh_tool>'
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake.calls.length, 2);
  assert.equal(fake.calls[1].body.tools, undefined, "XML retry must not send tools");
  const sysMsg = fake.calls[1].body.messages.find((m) => m.role === "system");
  assert.ok(sysMsg.content.includes("lh_tool"));
  assert.equal(chat.pending.kind, "probe");
  assert.equal(chat.toolModeOverride, "xml");

  await LH.agent.submitAnswer(chat.id, { answer: "正负整数和0", action: "answer" });
  assert.equal(fake.calls[2].body.tools, undefined, "Subsequent turns must use xml mode");
  assertAllRequestsPaired(fake);

  // Variant 2: XML retry also has no tool -> pending.kind = "free", toolCallId = null
  const { ctx: ctx2, LH: LH2 } = await setupEnv();
  const fake2 = H.fakeFetch(() => H.sseResponse(H.assistantSse({ content: "Plain text reply." })));
  ctx2.fetch = fake2;
  const chat2 = await LH2.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake2.calls.length, 2);
  assert.equal(chat2.pending.kind, "free");
  assert.equal(chat2.pending.toolCallId, null);
  assertAllRequestsPaired(fake2);
});

H.test("8. Loop limit: 4 consecutive continueTurn calls without question stops with loop_limit", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    // Updated for sec P1-1 role-scope check: practitioner cannot call lh_plan_init,
    // so test loop_limit in teach phase (idx=0 transitions prober -> teacher via lh_probe_done, idx>=1 repeats lh_plan_init).
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            { id: "done_0", name: "lh_probe_done", arguments: { concreteGoal: "G", held: [], edge: ["A"] } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          {
            id: "plan_" + idx,
            name: "lh_plan_init",
            arguments: { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] }
          }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake.calls.length, 4);
  assert.equal(chat.status, "error");
  assert.equal(chat.lastError.kind, "loop_limit");
  assertAllRequestsPaired(fake);
});

H.test("9. Local grading: MCQ probe with correctIndex 1, submit 0 -> incorrect, source local, no correctIndex in payload", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "mcq_1",
              name: "lh_pose_probe",
              arguments: { concept: "hcf", format: "mcq", prompt: "hcf(12,18)?", options: ["3", "6", "12"], correctIndex: 1 }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "done_1", name: "lh_probe_done", arguments: { concreteGoal: "g", held: [], edge: ["hcf"] } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(chat.pending.payload.correctIndex, undefined);
  assert.equal(chat.pending.correctIndex, 1);

  const after = await LH.agent.submitAnswer(chat.id, { selectedIndex: 0, confidence: 80, action: "answer" });
  const toolMsg = after.messages.find((m) => m.role === "tool" && m.toolCallId === "mcq_1");
  assert.ok(toolMsg.content.includes("incorrect"));
  const localOut = after.outcomes.find((o) => o.source === "local");
  assert.ok(localOut);
  assert.equal(localOut.outcome, "fail");
  assertAllRequestsPaired(fake);
});

H.test("10. previousOutcome records outcome and LH.store.addEvidence with conceptRef", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "d1", name: "lh_probe_done", arguments: { concreteGoal: "g", held: [], edge: ["e"] } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "p1",
              name: "lh_plan_init",
              arguments: {
                goalTitle: "G",
                nodes: [
                  { id: "n1", title: "Bézout", deps: [], conceptRef: "j1ac:ch5:bezout" },
                  { id: "n2", title: "Euclid", deps: ["n1"] }
                ]
              }
            },
            { id: "c1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "gr1", name: "lh_goal_reached", arguments: { synthesis: "Done", previousOutcome: "pass" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  const after = await LH.agent.submitAnswer(chat.id, { answer: "yes", confidence: 95, action: "answer" });
  assert.equal(after.phase, "completed");
  assert.equal(after.outcomes.length, 1);
  assert.equal(after.outcomes[0].source, "model");
  assert.equal(after.outcomes[0].outcome, "pass");
  assert.equal(after.outcomes[0].nodeId, "n1");

  const evs = LH.store.listEvidence({ courseId: "j1ac", nodeRef: "j1ac:ch5:bezout" });
  assert.equal(evs.length, 1);
  assert.equal(evs[0].outcome, "pass");
  assert.equal(evs[0].confidence, 95);
  assertAllRequestsPaired(fake);
});

H.test("11. Error & retry: 401 sets error status & auth kind, no empty placeholder; retry succeeds", async () => {
  const { ctx, LH } = await setupEnv();
  let failOnce = true;
  const fake = H.fakeFetch(() => {
    if (failOnce) {
      failOnce = false;
      return H.jsonResponse({ error: { message: "bad key" } }, 401);
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "p1", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q?" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(chat.status, "error");
  assert.equal(chat.lastError.kind, "auth");
  assert.equal(chat.messages.filter((m) => m.role === "assistant").length, 0);

  const retried = await LH.agent.retry(chat.id);
  assert.equal(retried.status, "idle");
  assert.equal(retried.lastError, null);
  assert.equal(retried.pending.kind, "probe");
  assertAllRequestsPaired(fake);
});

H.test("12. Abort mid-stream keeps partial content with aborted:true", async () => {
  const { ctx, LH } = await setupEnv();
  const enc = new TextEncoder();
  let streamCtrl;
  const fake = H.fakeFetch(() => {
    const stream = new ReadableStream({
      start(controller) {
        streamCtrl = controller;
        controller.enqueue(
          enc.encode('data: {"choices":[{"index":0,"delta":{"content":"Partial hello"}}]}\n\n')
        );
      }
    });
    return new Response(stream, { status: 200, headers: { "content-type": "text/event-stream" } });
  });
  ctx.fetch = fake;

  let chatId = null;
  const unsub = LH.agent.subscribe((ev) => {
    if (ev.type === "delta" && ev.content === "Partial hello") {
      LH.agent.abort(ev.chatId);
      try {
        streamCtrl.close();
      } catch (_) {}
    }
    if (ev.chatId) chatId = ev.chatId;
  });

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  unsub();
  assert.ok(chatId);
  const last = chat.messages[chat.messages.length - 1];
  assert.equal(last.role, "assistant");
  assert.equal(last.content, "Partial hello");
  assert.equal(last.aborted, true);
  assert.equal(LH.agent.isRunning(chat.id), false);
});

H.test("13. sendMessage while pending unanswered replies to pending toolCallId", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "q_pend", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q?" } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "d1", name: "lh_probe_done", arguments: { concreteGoal: "g", held: ["c"], edge: [] } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  await LH.agent.sendMessage(chat.id, "这是我的回答");
  const toolReply = chat.messages.find((m) => m.role === "tool" && m.toolCallId === "q_pend");
  assert.ok(toolReply);
  assert.ok(toolReply.content.includes("这是我的回答"));
  assertAllRequestsPaired(fake);
});

H.test("14. Concurrency: submitAnswer while turn running rejects without corrupting state", async () => {
  const { ctx, LH } = await setupEnv();
  let resolveFetch;
  const fake = H.fakeFetch(
    () =>
      new Promise((resolve) => {
        resolveFetch = () =>
          resolve(
            H.sseResponse(
              H.assistantSse({
                toolCalls: [{ id: "q1", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q?" } }]
              })
            )
          );
      })
  );
  ctx.fetch = fake;

  const p = LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  await new Promise((r) => setTimeout(r, 20));
  const chats = LH.store.listChats({ courseId: "j1ac" });
  assert.equal(chats.length, 1);
  const runningId = chats[0].id;
  assert.equal(LH.agent.isRunning(runningId), true);

  let rejected = false;
  try {
    await LH.agent.submitAnswer(runningId, { answer: "concurrent" });
  } catch (_) {
    rejected = true;
  }
  assert.equal(rejected, true);
  resolveFetch();
  const chat = await p;
  assert.equal(chat.pending.toolCallId, "q1");
  assert.equal(LH.agent.isRunning(runningId), false);
});

H.test("15. Side question in-session: stored in sideThreads, synced once in next main turn, no spoiler", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "prob_1",
              name: "lh_pose_problem",
              arguments: {
                title: "练习",
                type: "mcq",
                statement: "求 2+2",
                options: ["3", "4"],
                correctIndex: 1,
                solution: "SECRET_SOLUTION_XYZ"
              }
            }
          ]
        })
      );
    }
    if (idx === 1) {
      const allText = JSON.stringify(body.messages);
      assert.equal(allText.includes("SECRET_SOLUTION_XYZ"), false, "Side thread must not see hidden solution");
      return H.sseResponse(H.assistantSse({ content: "加法就是合并数量。" }));
    }
    if (idx === 2) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "concl_1", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "Good", recallCue: "Add" } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          {
            id: "prob_2",
            name: "lh_pose_problem",
            arguments: { title: "练习2", type: "calc", statement: "3+3?", solution: "6" }
          }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startPractice({ courseId: "j1ac", goal: "算术" });
  await LH.agent.askSide({
    threadKey: "t1",
    chatId: chat.id,
    title: "练习",
    visibleText: "求 2+2",
    quote: "2+2",
    question: "什么是加法？"
  });
  assert.ok(chat.sideThreads.t1);
  assert.equal(chat.sideThreads.t1.messages.length, 2);

  await LH.agent.submitAnswer(chat.id, { selectedIndex: 1, action: "answer" });
  const req2Msgs = fake.calls[2].body.messages;
  const sideMsgs2 = req2Msgs.filter((m) => m.role === "user" && m.content.startsWith("[旁路问答记录]"));
  assert.equal(sideMsgs2.length, 1);

  await LH.agent.sendMessage(chat.id, "再来一题");
  const req3Msgs = fake.calls[3].body.messages;
  const sideMsgs3 = req3Msgs.filter((m) => m.role === "user" && m.content.startsWith("[旁路问答记录]"));
  assert.equal(sideMsgs3.length, 1, "Must not duplicate side context on following turn");
  assertAllRequestsPaired(fake);
});

H.test("16. Card side thread (no chatId) persisted via LH.store.getCardThread", async () => {
  const { ctx, LH } = await setupEnv();
  ctx.fetch = H.fakeFetch(() => H.sseResponse(H.assistantSse({ content: "这是卡片旁路解答。" })));

  const th = await LH.agent.askSide({
    threadKey: "card:j1ac:ch5:1",
    courseId: "j1ac",
    chapterKey: "ch5",
    title: "裴蜀引理",
    visibleText: "存在整数 x, y 使 xa+yb=h",
    question: "x 和 y 唯一吗？"
  });
  assert.equal(th.messages.length, 2);
  const stored = LH.store.getCardThread("card:j1ac:ch5:1");
  assert.ok(stored);
  assert.equal(stored.messages[1].content, "这是卡片旁路解答。");
});

H.test("17. buildWireMessages budget trimming drops whole groups, keeps kickoff & last 8, inserts ellipsis", async () => {
  const { LH } = await setupEnv();
  await LH.store.updateSettings({ contextBudget: 200 });
  const chat = await LH.store.createChat({ courseId: "j1ac", goal: "test" });

  chat.messages.push({ id: "k", role: "user", content: "KICKOFF", display: "kickoff", createdAt: 1 });
  for (let i = 0; i < 6; i++) {
    chat.messages.push({
      id: "a" + i,
      role: "assistant",
      content: "Long explanation ".repeat(15),
      toolCalls: [{ id: "tc" + i, name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q" + i } }],
      createdAt: 2 + i * 2
    });
    chat.messages.push({
      id: "t" + i,
      role: "tool",
      toolCallId: "tc" + i,
      toolName: "lh_pose_probe",
      content: "Learner answer " + i,
      createdAt: 3 + i * 2
    });
  }

  const wire = LH.agent.buildWireMessages(chat, "prober");
  assertPaired(wire);
  // Updated for ux P2-3.5: ellipsis marker is merged into kickoff rather than emitted as a consecutive user message
  assert.ok(wire[1].content.includes("KICKOFF"));
  assert.ok(wire[1].content.includes("[较早的对话已省略]"));
  for (let i = 1; i < wire.length; i++) {
    assert.ok(!(wire[i - 1].role === "user" && wire[i].role === "user"), "Must not emit consecutive user messages");
  }
  assert.ok(wire.length < chat.messages.length + 1);
});

H.test("18. not_configured: no key -> error kind 'not_configured', zero fetch calls", async () => {
  const { ctx, LH } = await setupEnv({ skipKey: true });
  const fake = H.fakeFetch(() => H.sseResponse(H.assistantSse({ content: "should not run" })));
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake.calls.length, 0);
  assert.equal(chat.status, "error");
  assert.equal(chat.lastError.kind, "not_configured");
});

H.test("19. deriveNodeStatus across scripted sequence and completed phase", async () => {
  const { LH } = await setupEnv();
  const chat = {
    phase: "teach",
    plan: {
      goalTitle: "G",
      nodes: [
        { id: "n1", title: "A", deps: [] },
        { id: "n2", title: "B", deps: ["n1"] },
        { id: "n3", title: "C", deps: ["n2"] },
        { id: "n4", title: "D", deps: ["n3"] }
      ]
    },
    messages: [
      { role: "assistant", toolCalls: [{ id: "1", name: "lh_pose_check", arguments: { nodeId: "n1" } }] },
      { role: "assistant", toolCalls: [{ id: "2", name: "lh_pose_check", arguments: { nodeId: "n2" } }] },
      { role: "assistant", toolCalls: [{ id: "3", name: "lh_pose_check", arguments: { nodeId: "n3" } }] }
    ],
    // Updated for ux P1-2: "held" requires pass AND confidence >= 70; completed phase no longer forces unchecked/partial nodes to held
    outcomes: [
      { nodeId: "n1", outcome: "pass", confidence: 80 },
      { nodeId: "n2", outcome: "partial", confidence: 50 }
    ],
    pending: { kind: "check", payload: { nodeId: "n3" } }
  };

  const st1 = Object.assign({}, LH.agent.deriveNodeStatus(chat));
  assert.deepEqual(st1, { n1: "held", n2: "visited", n3: "current", n4: "pending" });

  chat.outcomes.push({ nodeId: "n3", outcome: "fail", confidence: 40 });
  chat.pending = { kind: "check", payload: { nodeId: "n4" } };
  const st2 = Object.assign({}, LH.agent.deriveNodeStatus(chat));
  assert.deepEqual(st2, { n1: "held", n2: "visited", n3: "repair", n4: "current" });

  chat.phase = "completed";
  chat.pending = null;
  chat.outcomes.push({ nodeId: "n3", outcome: "pass", confidence: 85 });
  const st3 = Object.assign({}, LH.agent.deriveNodeStatus(chat));
  assert.deepEqual(st3, { n1: "held", n2: "visited", n3: "held", n4: "pending" });
});

H.test("20. Persistence: fresh context re-initialized on same memory backend sees chat with pending intact", async () => {
  const { ctx, LH, backend } = await setupEnv();
  ctx.fetch = H.fakeFetch(() =>
    H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "p_persist", name: "lh_pose_probe", arguments: { concept: "整除", format: "free", prompt: "Q?" } }]
      })
    )
  );

  const chat = await LH.agent.startTeach({ courseId: "j1ac", chapterKey: "ch5", goal: "G" });
  assert.equal(chat.pending.toolCallId, "p_persist");

  const { LH: LH2 } = await setupEnv({ backend, skipProfile: true });
  const restored = LH2.store.getChat(chat.id);
  assert.ok(restored);
  assert.equal(restored.pending.toolCallId, "p_persist");
  assert.equal(restored.pending.kind, "probe");
});

H.test("21. [sec P0-2] Non-abort mid-stream error pops partial assistant message; buildWireMessages drops trailing failed/aborted-empty assistant", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse([
        { choices: [{ index: 0, delta: { content: "Partial before error" } }] },
        { error: { message: "mid-stream boom" } }
      ]);
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "p_rec", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q?" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(chat.status, "error");
  assert.equal(chat.messages.filter((m) => m.role === "assistant").length, 0, "Partial failed assistant must be removed");

  const retried = await LH.agent.retry(chat.id);
  assert.equal(retried.status, "idle");
  assert.equal(retried.pending.toolCallId, "p_rec");
  const retrySent = fake.calls[1].body.messages;
  assert.notEqual(retrySent[retrySent.length - 1].role, "assistant", "retry() must not end with assistant turn");
  assertAllRequestsPaired(fake);

  // Defensive drop in buildWireMessages for failed / aborted-empty trailing assistant
  const c1 = await LH.store.createChat({ courseId: "j1ac", goal: "G" });
  c1.messages.push({ id: "u1", role: "user", content: "Hi", display: "kickoff", createdAt: 1 });
  c1.messages.push({ id: "a1", role: "assistant", content: "bad partial", failed: true, createdAt: 2 });
  const w1 = LH.agent.buildWireMessages(c1, "prober");
  assert.equal(w1[w1.length - 1].role, "user");

  c1.messages[1] = { id: "a2", role: "assistant", content: "", reasoning: "", aborted: true, createdAt: 2 };
  const w2 = LH.agent.buildWireMessages(c1, "prober");
  assert.equal(w2[w2.length - 1].role, "user");
});

H.test("22. [sec P1-2 / ux P0-1] Hint request + plain-text reply preserves pending without XML retry or free replacement", async () => {
  const { ctx, LH } = await setupEnv({ toolMode: "auto" });
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "prob_mcq",
              name: "lh_pose_problem",
              arguments: {
                title: "公因数",
                type: "mcq",
                statement: "求 hcf(12, 18)",
                options: ["3", "6", "12"],
                correctIndex: 1,
                solution: "gcd(12,18)=6"
              }
            }
          ]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(H.assistantSse({ content: "提示：分别列出 12 和 18 的所有正因数。" }));
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "concl_1", name: "lh_conclude_problem", arguments: { outcome: "assisted", feedback: "对！", recallCue: "列举公因数" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startPractice({ courseId: "j1ac", goal: "公因数" });
  assert.equal(chat.pending.kind, "problem");

  const afterHint = await LH.agent.submitAnswer(chat.id, { answer: "", action: "hint" });
  assert.equal(fake.calls.length, 2, "Must NOT trigger unwanted XML fallback retry on hint");
  assert.equal(afterHint.pending.kind, "problem");
  assert.equal(afterHint.pending.toolCallId, "prob_mcq");
  assert.equal(afterHint.pending.correctIndex, 1);
  assert.equal(afterHint.pending.solution, "gcd(12,18)=6");
  assert.equal(JSON.stringify(afterHint.pending.payload.options), JSON.stringify(["3", "6", "12"]));
  assert.equal(afterHint.pending.answeredOnce, true);
  assert.equal(afterHint.messages[afterHint.messages.length - 1].role, "assistant");
  assert.ok(afterHint.messages[afterHint.messages.length - 1].content.includes("提示"));

  const afterAns = await LH.agent.submitAnswer(chat.id, { selectedIndex: 1, confidence: 85, action: "answer" });
  assert.equal(afterAns.pending, null);
  assertAllRequestsPaired(fake);
});

H.test("23. [sec P1-1] Role scope rejects out-of-role tool calls and enforces retry budget", async () => {
  // Variant A: teacher calls lh_probe_done & lh_pose_problem -> rejected, then valid plan_init + pose_check succeeds
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "d1", name: "lh_probe_done", arguments: { concreteGoal: "G", held: [], edge: ["E"] } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "bad_role_1", name: "lh_probe_done", arguments: { concreteGoal: "G2", held: [], edge: [] } }]
        })
      );
    }
    if (idx === 2) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "bad_role_2",
              name: "lh_pose_problem",
              arguments: { title: "P", type: "calc", statement: "1+1", solution: "2" }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          { id: "p1", name: "lh_plan_init", arguments: { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] } },
          { id: "c1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake.calls.length, 4);
  assert.equal(chat.phase, "teach");
  assert.equal(chat.pending.kind, "check");
  const err1 = chat.messages.find((m) => m.role === "tool" && m.toolCallId === "bad_role_1");
  const err2 = chat.messages.find((m) => m.role === "tool" && m.toolCallId === "bad_role_2");
  assert.equal(err1.content, JSON.stringify({ error: "tool lh_probe_done is not available in the teacher phase" }));
  assert.equal(err2.content, JSON.stringify({ error: "tool lh_pose_problem is not available in the teacher phase" }));
  assertAllRequestsPaired(fake);

  // Variant B: prober repeatedly calling lh_goal_reached with empty prose hits retry budget and stops in tool_validation error instead of completing or showing bare free dock
  const { ctx: ctx2, LH: LH2 } = await setupEnv();
  const fake2 = H.fakeFetch((_url, _init, _body, idx) =>
    H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "gr_" + idx, name: "lh_goal_reached", arguments: { synthesis: "skip!" } }]
      })
    )
  );
  ctx2.fetch = fake2;
  const chat2 = await LH2.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake2.calls.length, 3);
  assert.equal(chat2.phase, "probe");
  assert.equal(chat2.pending, null);
  assert.equal(chat2.status, "error");
  assert.equal(chat2.lastError.kind, "tool_validation");
  assertAllRequestsPaired(fake2);
});

H.test("24. [sec P1-5] Question tool + lh_goal_reached in same message: goal wins, no pending, pairing intact", async () => {
  // Order A: [lh_pose_check, lh_goal_reached]
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "d1", name: "lh_probe_done", arguments: { concreteGoal: "G", held: [], edge: ["E"] } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            { id: "p1", name: "lh_plan_init", arguments: { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] } },
            { id: "q1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } },
            { id: "gr1", name: "lh_goal_reached", arguments: { synthesis: "Done!" } }
          ]
        })
      );
    }
    return H.sseResponse(H.assistantSse({ content: "Followup reply." }));
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(chat.phase, "completed");
  assert.equal(chat.pending, null);
  const q1Tool = chat.messages.find((m) => m.role === "tool" && m.toolCallId === "q1");
  assert.ok(q1Tool && q1Tool.content.includes("ignored because the goal was reached"));
  assertPaired(LH.agent.buildWireMessages(chat, "teacher"));
  await LH.agent.sendMessage(chat.id, "谢谢");
  assertAllRequestsPaired(fake);

  // Order B: [lh_goal_reached, lh_pose_check]
  const { ctx: ctx2, LH: LH2 } = await setupEnv();
  const fake2 = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "d1", name: "lh_probe_done", arguments: { concreteGoal: "G", held: [], edge: ["E"] } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          { id: "p1", name: "lh_plan_init", arguments: { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] } },
          { id: "gr1", name: "lh_goal_reached", arguments: { synthesis: "Done!" } },
          { id: "q2", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }
        ]
      })
    );
  });
  ctx2.fetch = fake2;
  const chat2 = await LH2.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(chat2.phase, "completed");
  assert.equal(chat2.pending, null);
  const q2Tool = chat2.messages.find((m) => m.role === "tool" && m.toolCallId === "q2");
  assert.ok(q2Tool && q2Tool.content.includes("ignored because the goal was reached"));
  assertPaired(LH2.agent.buildWireMessages(chat2, "teacher"));
  assertAllRequestsPaired(fake2);
});

H.test("25. [sec P1-4] Tool call IDs trimmed, empty regenerated, intra-message & cross-turn duplicates deduplicated", async () => {
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse([
        {
          choices: [
            {
              index: 0,
              delta: {
                tool_calls: [
                  { index: 0, id: "  same_id  ", type: "function", function: { name: "lh_pose_probe", arguments: '{"concept":"c1","format":"free","prompt":"Q1"}' } },
                  { index: 1, id: "same_id", type: "function", function: { name: "lh_pose_probe", arguments: '{"concept":"c2","format":"free","prompt":"Q2"}' } },
                  { index: 2, id: "   ", type: "function", function: { name: "lh_pose_probe", arguments: '{"concept":"c3","format":"free","prompt":"Q3"}' } }
                ]
              },
              finish_reason: "tool_calls"
            }
          ]
        }
      ]);
    }
    if (idx === 1) {
      return H.sseResponse([
        {
          choices: [
            {
              index: 0,
              delta: {
                tool_calls: [
                  { index: 0, id: "same_id", type: "function", function: { name: "lh_pose_probe", arguments: '{"concept":"c4","format":"free","prompt":"Q4"}' } }
                ]
              },
              finish_reason: "tool_calls"
            }
          ]
        }
      ]);
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "done_final", name: "lh_probe_done", arguments: { concreteGoal: "G", held: ["c1"], edge: [] } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  const a0 = chat.messages.find((m) => m.role === "assistant");
  const ids0 = a0.toolCalls.map((tc) => tc.id);
  assert.equal(ids0[0], "same_id");
  assert.equal(new Set(ids0).size, 3, "Intra-message duplicate & blank IDs must become 3 unique IDs");
  assert.ok(ids0.every((id) => id.trim().length > 0 && id === id.trim()));
  assert.equal(chat.pending.toolCallId, "same_id");

  const after1 = await LH.agent.submitAnswer(chat.id, { answer: "a1", action: "answer" });
  assert.notEqual(after1.pending.toolCallId, "same_id", "Cross-turn duplicate ID must be regenerated");
  await LH.agent.submitAnswer(chat.id, { answer: "a2", action: "answer" });
  assertAllRequestsPaired(fake);
});

H.test("26. [ux P0-3] recoverStaleChats cleans up interrupted running chats and retry() works cleanly", async () => {
  const { ctx, LH } = await setupEnv();
  const chatA = await LH.store.createChat({ courseId: "j1ac", goal: "A" });
  chatA.status = "running";
  chatA.messages.push({ id: "uA", role: "user", content: "kickoff A", display: "kickoff", createdAt: 1 });
  chatA.messages.push({ id: "aA", role: "assistant", content: "", reasoning: "", createdAt: 2 });
  await LH.store.saveChat(chatA);

  const chatB = await LH.store.createChat({ courseId: "j1ac", goal: "B" });
  chatB.status = "running";
  chatB.messages.push({ id: "uB", role: "user", content: "kickoff B", display: "kickoff", createdAt: 1 });
  chatB.messages.push({ id: "aB", role: "assistant", content: "Partial output", reasoning: "", createdAt: 2 });
  await LH.store.saveChat(chatB);

  const recovered = await LH.agent.recoverStaleChats();
  assert.equal(recovered.length, 2);

  const gotA = LH.store.getChat(chatA.id);
  assert.equal(gotA.status, "error");
  assert.equal(gotA.lastError.kind, "interrupted");
  assert.equal(gotA.lastError.message, "上一轮请求在页面刷新或关闭时中断，请点击重试。");
  assert.equal(gotA.messages.length, 1, "Empty placeholder must be dropped");

  const gotB = LH.store.getChat(chatB.id);
  assert.equal(gotB.status, "error");
  assert.equal(gotB.lastError.kind, "interrupted");
  assert.equal(gotB.messages[1].aborted, true, "Non-empty partial assistant must be marked aborted:true");

  const fake = H.fakeFetch(() =>
    H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "p_retry", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Q?" } }]
      })
    )
  );
  ctx.fetch = fake;

  const retriedB = await LH.agent.retry(chatB.id);
  assert.equal(retriedB.status, "idle");
  assert.equal(retriedB.lastError, null);
  assert.equal(retriedB.pending.toolCallId, "p_retry");
  const wireSent = fake.calls[0].body.messages;
  assert.notEqual(wireSent[wireSent.length - 1].role, "assistant", "retry() must not send trailing assistant message");
  assertAllRequestsPaired(fake);

  // Lazy recovery via public entry point (startTeach)
  const chatC = await LH.store.createChat({ courseId: "j1ac", goal: "C" });
  chatC.status = "running";
  chatC.messages.push({ id: "uC", role: "user", content: "kickoff C", display: "kickoff", createdAt: 1 });
  chatC.messages.push({ id: "aC", role: "assistant", content: "", reasoning: "", createdAt: 2 });
  await LH.store.saveChat(chatC);

  await LH.agent.startTeach({ courseId: "j1ac", goal: "New" });
  const gotC = LH.store.getChat(chatC.id);
  assert.equal(gotC.status, "error");
  assert.equal(gotC.lastError.kind, "interrupted");
  assert.equal(gotC.messages.length, 1);
});

H.test("27. [ux P1-2] deriveNodeStatus requires confidence >= 70 for held and avoids completed blanket override", async () => {
  const { LH } = await setupEnv();
  const chat = {
    phase: "teach",
    plan: {
      goalTitle: "G",
      nodes: [
        { id: "n1", title: "Conf 70", deps: [] },
        { id: "n2", title: "Conf 69", deps: ["n1"] },
        { id: "n3", title: "Conf null", deps: ["n2"] },
        { id: "n4", title: "Partial", deps: ["n3"] },
        { id: "n5", title: "Fail", deps: ["n4"] },
        { id: "n6", title: "Unchecked", deps: ["n5"] }
      ]
    },
    messages: [],
    outcomes: [
      { nodeId: "n1", outcome: "pass", confidence: 70 },
      { nodeId: "n2", outcome: "pass", confidence: 69 },
      { nodeId: "n3", outcome: "pass", confidence: null },
      { nodeId: "n4", outcome: "partial", confidence: 95 },
      { nodeId: "n5", outcome: "fail", confidence: 90 }
    ],
    pending: null
  };

  assert.deepEqual(Object.assign({}, LH.agent.deriveNodeStatus(chat)), {
    n1: "held",
    n2: "visited",
    n3: "visited",
    n4: "visited",
    n5: "repair",
    n6: "pending"
  });

  chat.phase = "completed";
  assert.deepEqual(Object.assign({}, LH.agent.deriveNodeStatus(chat)), {
    n1: "held",
    n2: "visited",
    n3: "visited",
    n4: "visited",
    n5: "repair",
    n6: "pending"
  });
});

H.test("28. [ux P1-2.3] Duplicate evidence: model previousOutcome updates local MCQ entry on downgrade without adding a second row", async () => {
  // Variant A: local correct (pass) downgraded by model to partial
  const { ctx, LH } = await setupEnv();
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "d1", name: "lh_probe_done", arguments: { concreteGoal: "G", held: [], edge: ["E"] } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "p1",
              name: "lh_plan_init",
              arguments: {
                goalTitle: "G",
                nodes: [
                  { id: "n1", title: "A", deps: [], conceptRef: "j1ac:ch5:n1" },
                  { id: "n2", title: "B", deps: ["n1"] }
                ]
              }
            },
            {
              id: "chk_1",
              name: "lh_pose_check",
              arguments: {
                nodeId: "n1",
                stepClaim: "S",
                format: "mcq",
                prompt: "Q?",
                options: ["wrong", "right"],
                correctIndex: 1
              }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "gr1", name: "lh_goal_reached", arguments: { synthesis: "Done", previousOutcome: "partial" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  const after = await LH.agent.submitAnswer(chat.id, {
    selectedIndex: 1,
    confidence: 85,
    thinking: "I guessed randomly",
    action: "answer"
  });
  assert.equal(after.outcomes.length, 1);
  assert.equal(after.outcomes[0].source, "local");
  assert.equal(after.outcomes[0].outcome, "partial");
  const evs = LH.store.listEvidence({ courseId: "j1ac", nodeRef: "j1ac:ch5:n1" });
  assert.equal(evs.length, 1, "Must only record one evidence row per question");
  assert.equal(evs[0].outcome, "partial");
  assert.equal(LH.store.deriveState("j1ac", "j1ac:ch5:n1"), "edge");
  assertAllRequestsPaired(fake);

  // Variant B: local incorrect (fail) must not be upgraded by model previousOutcome="pass"
  const { ctx: ctx2, LH: LH2 } = await setupEnv();
  const fake2 = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "d1", name: "lh_probe_done", arguments: { concreteGoal: "G", held: [], edge: ["E"] } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "p1",
              name: "lh_plan_init",
              arguments: {
                goalTitle: "G",
                nodes: [
                  { id: "n1", title: "A", deps: [], conceptRef: "j1ac:ch5:n1" },
                  { id: "n2", title: "B", deps: ["n1"] }
                ]
              }
            },
            {
              id: "chk_2",
              name: "lh_pose_check",
              arguments: {
                nodeId: "n1",
                stepClaim: "S",
                format: "mcq",
                prompt: "Q?",
                options: ["wrong", "right"],
                correctIndex: 1
              }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "gr2", name: "lh_goal_reached", arguments: { synthesis: "Done", previousOutcome: "pass" } }]
      })
    );
  });
  ctx2.fetch = fake2;
  const chat2 = await LH2.agent.startTeach({ courseId: "j1ac", goal: "G" });
  const after2 = await LH2.agent.submitAnswer(chat2.id, { selectedIndex: 0, confidence: 90, action: "answer" });
  assert.equal(after2.outcomes.length, 1);
  assert.equal(after2.outcomes[0].source, "local");
  assert.equal(after2.outcomes[0].outcome, "fail");
  const evs2 = LH2.store.listEvidence({ courseId: "j1ac", nodeRef: "j1ac:ch5:n1" });
  assert.equal(evs2.length, 1);
  assert.equal(evs2[0].outcome, "fail");
  assertAllRequestsPaired(fake2);
});

H.test("29. [ux P2-3.5] buildWireMessages merges consecutive user/context messages with blank line while keeping tool pairing", async () => {
  const { LH } = await setupEnv();
  const chat = await LH.store.createChat({ courseId: "j1ac", goal: "G" });
  chat.messages.push(
    { id: "k", role: "user", content: "KICKOFF", display: "kickoff", createdAt: 1 },
    { id: "a1", role: "assistant", content: "Probe", toolCalls: [{ id: "tc1", name: "lh_pose_probe", arguments: {} }], createdAt: 2 },
    { id: "t1", role: "tool", toolCallId: "tc1", toolName: "lh_pose_probe", content: "ans1", createdAt: 3 },
    { id: "c1", role: "context", content: "Side Q&A", display: "hidden", createdAt: 4 },
    { id: "u2", role: "user", content: "Follow-up 1", createdAt: 5 },
    { id: "u3", role: "user", content: "Follow-up 2", createdAt: 6 }
  );

  const wire = LH.agent.buildWireMessages(chat, "prober");
  assertPaired(wire);
  for (let i = 1; i < wire.length; i++) {
    assert.ok(!(wire[i - 1].role === "user" && wire[i].role === "user"), "Consecutive user messages must be merged");
  }
  assert.equal(wire[2].role, "assistant");
  assert.equal(wire[3].role, "tool");
  assert.equal(wire[4].role, "user");
  assert.equal(wire[4].content, "[旁路问答记录]\nSide Q&A\n\nFollow-up 1\n\nFollow-up 2");
});

H.test("30. [ux P0-4 part] Course context includes conventionsZh verbatim before habitsZh and truncates <= 700 without odd unescaped $", async () => {
  let habitsHtml = "";
  const ctx = H.createContext({
    APP: { state: () => ({ langMode: "zh" }) },
    CourseHub: {
      get(id) {
        if (id !== "custom_course") return null;
        return {
          manifest: {
            id: "custom_course",
            meta: { code: "CC101", titleZh: "测试课程", titleEn: "Test Course" },
            overview: {
              conventionsZh: "自然数集 $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$",
              habitsZh: habitsHtml
            }
          },
          data: {}
        };
      }
    }
  });
  const LH = H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "agent"]);
  await LH.store.init({ backend: LH.store.createMemoryBackend() });
  const chat = await LH.store.createChat({ courseId: "custom_course", goal: "G" });
  chat.messages.push({ id: "k", role: "user", content: "hi", display: "kickoff", createdAt: 1 });

  // Place a semicolon inside $...$ right before 700 chars so boundary truncation lands inside the formula and triggers odd-$ rollback
  const prefix = "第一条核心约定说明，务必牢记基本边界。".repeat(34); // 680 chars
  habitsHtml = `<p>${prefix} 公式 $a + b; ${"x".repeat(40)}$ 结束。</p>`;

  const wire = LH.agent.buildWireMessages(chat, "prober");
  const sys = wire[0].content;
  const convLabel = "课程符号约定：自然数集 $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$";
  const habitsHeader = "课程约定与常见易错点摘要：\n";
  const convIdx = sys.indexOf(convLabel);
  const habIdx = sys.indexOf(habitsHeader);
  assert.ok(convIdx >= 0, "conventionsZh must be included verbatim");
  assert.ok(habIdx > convIdx, "conventionsZh must appear before habits excerpt");

  const excerpt = sys.slice(habIdx + habitsHeader.length);
  assert.ok(excerpt.length <= 700, `Excerpt length ${excerpt.length} must be <= 700`);
  assert.equal(excerpt.includes("$a + b"), false, "Must cut back before the unmatched $");
  let unescaped = 0;
  for (let i = 0; i < excerpt.length; i++) {
    if (excerpt[i] === "\\") { i++; continue; }
    if (excerpt[i] === "$") unescaped++;
  }
  assert.equal(unescaped % 2, 0, "Excerpt must not have an odd number of unescaped $ signs");
});

H.test("31. [ux P1-7.3 support] latestChatId returns most recently updated chat id for course or null", async () => {
  const { LH } = await setupEnv();
  assert.equal(LH.agent.latestChatId("j1ac"), null);

  const c1 = await LH.store.createChat({ courseId: "j1ac", goal: "First" });
  const c2 = await LH.store.createChat({ courseId: "j1ac", goal: "Second" });
  const cOther = await LH.store.createChat({ courseId: "c-lang", goal: "Other" });

  // Ensure distinct updatedAt ordering
  c1.updatedAt = 1000;
  c2.updatedAt = 2000;
  cOther.updatedAt = 9999;
  // Save c2 first, then c1 with newer content? Note saveChat sets updatedAt = Date.now(), so delay 5ms
  await new Promise((r) => setTimeout(r, 5));
  await LH.store.saveChat(c1);
  assert.equal(LH.agent.latestChatId("j1ac"), c1.id);

  await new Promise((r) => setTimeout(r, 5));
  await LH.store.saveChat(c2);
  assert.equal(LH.agent.latestChatId("j1ac"), c2.id);
  assert.equal(LH.agent.latestChatId("c-lang"), cOther.id);
  assert.equal(LH.agent.latestChatId("missing"), null);
});

H.test("32. Lookup + 3 rejected thinking-only probes stops in tool_validation error (no bare free dock) and recovers on retry", async () => {
  const { ctx, LH } = await setupEnv();
  const errors = [];
  LH.agent.subscribe((ev) => {
    if (ev.type === "error") errors.push(ev.error);
  });

  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          reasoning: "Let me look up chapter 5 first.",
          toolCalls: [{ id: "lk_1", name: "lh_lookup_course", arguments: { chapterKey: "ch5" } }]
        })
      );
    }
    if (idx <= 3) {
      return H.sseResponse(
        H.assistantSse({
          reasoning: `Attempt ${idx} reasoning`,
          toolCalls: [{ id: "bad_p_" + idx, name: "lh_pose_probe", arguments: { concept: "div", format: "mcq", prompt: "Q?" } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        content: "我们来探测一下边界。",
        toolCalls: [
          {
            id: "good_p",
            name: "lh_pose_probe",
            arguments: { concept: "div", format: "mcq", prompt: "2 divides 6?", options: ["Yes", "No"], correctIndex: 0 }
          }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", chapterKey: "ch5", goal: "Divisibility" });
  assert.equal(fake.calls.length, 4, "1 lookup + 3 failed validation attempts");
  assert.equal(chat.status, "error");
  assert.equal(chat.pending, null, "must not set bare questionless free dock");
  assert.equal(chat.lastError.kind, "tool_validation");
  assert.ok(chat.lastError.message.includes("options"), "surfaces last validation reason");
  assert.equal(errors.length, 1);
  assertAllRequestsPaired(fake);

  const retried = await LH.agent.retry(chat.id);
  assert.equal(fake.calls.length, 5);
  assert.equal(retried.status, "idle");
  assert.equal(retried.lastError, null);
  assert.equal(retried.pending.kind, "probe");
  assert.equal(retried.pending.toolCallId, "good_p");
  assertAllRequestsPaired(fake);
});

H.test("33. Thinking-only empty no-tool turn ends in empty_response error, marks failed, and retry pops it without consecutive assistants", async () => {
  const { ctx, LH } = await setupEnv({ toolMode: "native" });
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(H.assistantSse({ reasoning: "Only internal thought, forgot visible text." }));
    }
    return H.sseResponse(
      H.assistantSse({
        content: "请回答探测题。",
        toolCalls: [{ id: "p_ok", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "What is gcd?" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fake.calls.length, 1);
  assert.equal(chat.status, "error");
  assert.equal(chat.lastError.kind, "empty_response");
  assert.equal(chat.pending, null);
  const lastMsg = chat.messages[chat.messages.length - 1];
  assert.equal(lastMsg.role, "assistant");
  assert.equal(lastMsg.failed, true);

  const retried = await LH.agent.retry(chat.id);
  assert.equal(fake.calls.length, 2);
  const retryWire = fake.calls[1].body.messages;
  assert.equal(retryWire[retryWire.length - 1].role, "user", "failed thinking-only assistant must be stripped before retry");
  assert.equal(retried.status, "idle");
  assert.equal(retried.pending.kind, "probe");
  assert.equal(retried.pending.toolCallId, "p_ok");
  assertAllRequestsPaired(fake);
});

H.test("34. Validation exhaustion preserves active pending after hint, and retry clears legacy questionless free pending", async () => {
  const { ctx, LH } = await setupEnv({ toolMode: "native" });
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "p_keep", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Original Q?" } }]
        })
      );
    }
    if (idx <= 3) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "bad_after_hint_" + idx, name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "Broken" } }]
        })
      );
    }
    return H.sseResponse(H.assistantSse({ content: "Hint: think about remainder." }));
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(chat.pending.toolCallId, "p_keep");
  const afterHintFail = await LH.agent.submitAnswer(chat.id, { answer: "", action: "hint" });
  assert.equal(afterHintFail.status, "error");
  assert.equal(afterHintFail.lastError.kind, "tool_validation");
  assert.equal(afterHintFail.pending.kind, "probe", "must preserve original pending instead of clobbering with free");
  assert.equal(afterHintFail.pending.toolCallId, "p_keep");
  assertAllRequestsPaired(fake);

  const afterRetry = await LH.agent.retry(chat.id);
  assert.equal(afterRetry.status, "idle");
  assert.equal(afterRetry.pending.toolCallId, "p_keep");
  assertAllRequestsPaired(fake);

  // Legacy persisted broken chat: questionless free pending with thinking-only assistant turns -> retry clears pending and regenerates
  const legacy = await LH.store.createChat({ courseId: "j1ac", goal: "Legacy Broken" });
  legacy.phase = "probe";
  legacy.status = "idle";
  legacy.pending = { kind: "free", toolCallId: null, toolName: null, payload: { prompt: "" }, answeredOnce: true, askedAt: 1 };
  legacy.messages = [
    { id: "lk1", role: "user", display: "kickoff", content: "Goal" },
    { id: "la1", role: "assistant", agentRole: "prober", content: "", reasoning: "only thinking" }
  ];
  await LH.store.saveChat(legacy);

  ctx.fetch = H.fakeFetch(() =>
    H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "p_leg_ok", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Recovered Q?" } }]
      })
    )
  );
  const fixed = await LH.agent.retry(legacy.id);
  assert.equal(fixed.status, "idle");
  assert.equal(fixed.pending.kind, "probe");
  assert.equal(fixed.pending.toolCallId, "p_leg_ok");
  assertAllRequestsPaired(ctx.fetch);
});

H.test("35. Lookup budget + retry bonus: 2 lookups + 2 rejected probes + valid 5th call succeeds; 3rd lookup round capped; orphaned prose + empty step errors", async () => {
  // Variant A: 2 lookups + 2 invalid probes with orphaned prose + 3rd valid probe (5 calls total) succeeds without loop_limit
  const { ctx, LH } = await setupEnv({ toolMode: "native" });
  const fakeA = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0 || idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          reasoning: "Lookup #" + (idx + 1),
          toolCalls: [{ id: "lk_" + idx, name: "lh_lookup_course", arguments: { chapterKey: "ch5" } }]
        })
      );
    }
    if (idx === 2 || idx === 3) {
      return H.sseResponse(
        H.assistantSse({
          content: "在开始推演前，我们先看一个边界问题：",
          reasoning: "Invalid probe #" + idx,
          toolCalls: [{ id: "bad_p_" + idx, name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "Missing options?" } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        content: "请回答下面的诊断问题：",
        toolCalls: [{ id: "p_ok_5", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Explain Bezout?" } }]
      })
    );
  });
  ctx.fetch = fakeA;

  const chatA = await LH.agent.startTeach({ courseId: "j1ac", chapterKey: "ch5", goal: "裴蜀引理" });
  assert.equal(fakeA.calls.length, 5);
  assert.equal(chatA.status, "idle");
  assert.equal(chatA.lastError, null);
  assert.equal(chatA.pending.kind, "probe");
  assert.equal(chatA.pending.toolCallId, "p_ok_5");
  assertAllRequestsPaired(fakeA);

  // Variant B: 3rd round of lh_lookup_course hits 2-round lookup cap and forces question pose on Call 4
  const { ctx: ctxB, LH: LHB } = await setupEnv({ toolMode: "native" });
  const fakeB = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx <= 2) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "lk3_" + idx, name: "lh_lookup_course", arguments: { chapterKey: "ch5" } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "p_after_cap", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Pose after cap?" } }]
      })
    );
  });
  ctxB.fetch = fakeB;

  const chatB = await LHB.agent.startTeach({ courseId: "j1ac", chapterKey: "ch5", goal: "裴蜀引理" });
  assert.equal(fakeB.calls.length, 4);
  const capToolMsg = chatB.messages.find((m) => m.role === "tool" && m.toolCallId === "lk3_2");
  assert.ok(capToolMsg && capToolMsg.content.includes("lh_lookup_course limit (2 rounds per turn) reached"));
  assert.equal(chatB.status, "idle");
  assert.equal(chatB.pending.toolCallId, "p_after_cap");
  assertAllRequestsPaired(fakeB);

  // Variant C: Rejected probe WITH orphaned prose followed by thinking-only empty response -> empty_response error, NEVER bare free
  const { ctx: ctxC, LH: LHC } = await setupEnv({ toolMode: "native" });
  const fakeC = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          content: "在开始推演定义之前，先做一个简短诊断：",
          toolCalls: [{ id: "rej_c0", name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "No options?" } }]
        })
      );
    }
    return H.sseResponse(H.assistantSse({ content: "", reasoning: "Model gave up with empty content" }));
  });
  ctxC.fetch = fakeC;

  const chatC = await LHC.agent.startTeach({ courseId: "j1ac", goal: "G" });
  assert.equal(fakeC.calls.length, 2);
  assert.equal(chatC.status, "error");
  assert.equal(chatC.lastError.kind, "empty_response");
  assert.equal(chatC.pending, null);
  assertAllRequestsPaired(fakeC);
});

H.test("36. Real MFC integration: chapterKey:null + anchor:null resolves canonical IDs, preserves Zone 1 cache, syncs SF_DP regime, heals valid aliases, and rejects forged IDs", async () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const { createHash } = require("node:crypto");
  const sha = (v) => createHash("sha256").update(JSON.stringify(v), "utf8").digest("hex");

  const ctx = H.createContext({ APP: { state: () => ({ langMode: "zh" }) } });
  H.loadFiles(ctx, ["assets/core/hub.js"]);
  const mfcDir = "courses/mfc/";
  const chFiles = fs.readdirSync(path.join(H.ROOT, mfcDir, "chapters")).sort().map((n) => mfcDir + "chapters/" + n);
  const extras = ["graph.js", "past_exams.js", "misconceptions.js"]
    .filter((f) => fs.existsSync(path.join(H.ROOT, mfcDir, f)))
    .map((f) => mfcDir + f);
  H.loadFiles(ctx, [mfcDir + "course.js", ...chFiles, ...extras]);
  const LH = H.loadModules(ctx, ["learner_model", "policy", "prompts", "sanitize", "llm", "store", "view", "verifier", "agent", "knowledge"]);
  await LH.store.init({ backend: LH.store.createMemoryBackend() });
  const profMfc = LH.store.getActiveProfile();
  await LH.store.saveProfile({ id: profMfc.id, name: "MFC", baseUrl: "https://api.example.com/v1", model: "gemini-test", toolMode: "native" });
  await LH.store.setKey(profMfc.id, "sk-mfc", { remember: true });

  // 1. Check range goal matching ("定理 3.23–3.27 与注记 3.32–3.33" -> mfc:ch3:0a199849)
  const rangeChat = await LH.store.createChat({
    courseId: "mfc",
    chapterKey: null,
    anchor: null,
    kind: "teach",
    goal: "定理 3.23–3.27 与注记 3.32–3.33"
  });
  rangeChat.messages.push({ id: "rk1", role: "user", display: "kickoff", content: "Kick" });
  const rangeWire = LH.agent.buildWireMessages(rangeChat, "prober");
  assert.ok(rangeWire[0].content.includes("mfc:ch3:0a199849"), "range goal must expose canonical ID mfc:ch3:0a199849");

  // 2. Real screenshot reproduction: chapterKey: null, anchor: null, goal: "定义 3.17 与 命题 3.18"
  const fake = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      // Forged canonical-format hex ID -> must NOT be healed, must be rejected by policy.js
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "mfc_forged",
              name: "lh_pose_probe",
              arguments: {
                targetConceptId: "mfc:ch3:deadbeef",
                explanation: "海涅定理要求对任意趋于 x0 但不等于 x0 的序列均收敛到同一极限。",
                format: "free",
                transferTier: 2,
                concept: "定义 3.17 与 命题 3.18",
                prompt: "若仅对单调趋于 x0 的序列极限存在，能否推出函数极限存在？请给出理由。"
              }
            }
          ]
        })
      );
    }
    if (idx === 1) {
      // Unrecognized non-canonical string -> must NOT be healed, must be rejected
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "mfc_bogus",
              name: "lh_pose_probe",
              arguments: {
                targetConceptId: "not-a-node",
                explanation: "海涅定理要求对任意趋于 x0 但不等于 x0 的序列均收敛到同一极限。",
                format: "free",
                transferTier: 2,
                concept: "定义 3.17 与 命题 3.18",
                prompt: "若仅对单调趋于 x0 的序列极限存在，能否推出函数极限存在？请给出理由。"
              }
            }
          ]
        })
      );
    }
    // Call 3: omitted targetConceptId -> healed deterministically to targetForTurn ("mfc:ch3:c34ffb54") and accepted!
    return H.sseResponse(
      H.assistantSse({
        content: "我们先检验序列刻画的充要条件边界：",
        toolCalls: [
          {
            id: "mfc_healed",
            name: "lh_pose_probe",
            arguments: {
              explanation: "海涅定理要求对任意满足 x_n != x0 且 x_n -> x0 的序列都有 f(x_n) -> L。",
              format: "free",
              transferTier: 2,
              concept: "序列极限与函数极限的关系（海涅定理）",
              prompt: "设 f(x) = sin(1/x)，取 x_n = 1/(n*pi) 时 f(x_n) = 0，为什么仍不能推出 x -> 0 时极限为 0？"
            }
          }
        ]
      })
    );
  });
  ctx.fetch = fake;

  // Seed prior pass at tier 2 on mfc:ch3:c34ffb54 so node regime is SF_DP (reproducing the exact WEF vs SF_DP desync when targetForTurn was empty)
  const priorChat = await LH.store.createChat({ courseId: "mfc", chapterKey: "ch3", goal: "Prior" });
  priorChat.outcomes = [{ targetConceptId: "mfc:ch3:c34ffb54", outcome: "pass", transferTier: 2, at: 1 }];
  await LH.store.saveChat(priorChat);

  const chat = await LH.agent.startTeach({
    courseId: "mfc",
    chapterKey: null,
    anchor: null,
    goal: "定义 3.17 与 命题 3.18"
  });
  assert.equal(fake.calls.length, 3);
  assert.equal(chat.status, "idle");
  assert.equal(chat.pending.kind, "probe");
  assert.equal(chat.pending.toolCallId, "mfc_healed");
  assert.equal(chat.acceptedQuestions.at(-1).targetConceptId, "mfc:ch3:c34ffb54", "omitted targetConceptId must heal to matched goal node");

  // Verify Zone 1 system message exposed mfc:ch3:c34ffb54, cross-chapter ch2 predecessor mfc:ch2:0463250f, and full-course index
  const sys0 = fake.calls[0].body.messages[0].content;
  assert.ok(sys0.includes("mfc:ch3:c34ffb54"), "system context must expose target canonical ID");
  assert.ok(sys0.includes("mfc:ch2:0463250f"), "system context must expose cross-chapter ch2 predecessor ID");
  assert.ok(sys0.includes("课程图谱节点索引 (canonical targetConceptId)"), "chapterKey:null chat must expose compact chapter-grouped canonical ID index");

  // Verify Zone 3 STATE_SNAPSHOT reflected target=mfc:ch3:c34ffb54 and synchronized SF_DP regime with gateState (not WEF!)
  const snapMsg = chat.messages.find((m) => m.stateSnapshot);
  assert.equal(snapMsg && snapMsg.targetNodeId, "mfc:ch3:c34ffb54");
  assert.ok(snapMsg && snapMsg.stateSnapshot.includes("target=mfc:ch3:c34ffb54"), "STATE_SNAPSHOT must show matched target node");
  assert.ok(snapMsg.stateSnapshot.includes("regime=SF_DP"), "STATE_SNAPSHOT regime must synchronize SF_DP with gateState instead of falling back to WEF");
  assert.equal(chat.acceptedQuestions.at(-1).regime, "SF_DP", "STATE_SNAPSHOT regime and gateState regime must match 1-to-1");

  // Verify Zone 1 prefix hash stays strictly identical across live plan/bracket/summary mutations
  const prefixBefore = sha(LH.agent.buildWireMessages(chat, "prober")[0]);
  chat.plan = { goalTitle: "G", nodes: [{ id: "p1", title: "预备", conceptRef: "mfc:ch2:0463250f", deps: [] }] };
  chat.bracket = { concreteGoal: "G", held: ["h"], edge: ["e"] };
  chat.summary = "compacted";
  chat.summaryThroughId = chat.messages[0].id;
  const prefixAfter = sha(LH.agent.buildWireMessages(chat, "prober")[0]);
  assert.equal(prefixBefore, prefixAfter, "Zone 1 system message must remain byte-identical across live state mutations");
  assertAllRequestsPaired(fake);
});

H.test("37. Empty verifySpec:{} is stripped cleanly, and preDeliveryCheck failure retries with actionable hint without consuming validationRetries", async () => {
  const ctx = H.createContext({ APP: { state: () => ({ langMode: "zh" }) } });
  const LH = H.loadModules(ctx, ["learner_model", "policy", "prompts", "sanitize", "llm", "store", "view", "verifier", "agent"]);
  await LH.store.init({ backend: LH.store.createMemoryBackend() });
  const profV = LH.store.getActiveProfile();
  await LH.store.saveProfile({ id: profV.id, name: "V", baseUrl: "https://api.example.com/v1", model: "gpt-test", toolMode: "native" });
  await LH.store.setKey(profV.id, "sk-v", { remember: true });

  // Variant A: verifySpec: {} stripped -> succeeds on Call 1 instead of failing preDeliveryCheck
  const fakeA = H.fakeFetch(() =>
    H.sseResponse(
      H.assistantSse({
        toolCalls: [
          {
            id: "vs_empty",
            name: "lh_pose_probe",
            arguments: {
              explanation: "Committed reasoning first.",
              concept: "c",
              format: "free",
              prompt: "Explain?",
              verifySpec: {}
            }
          }
        ]
      })
    )
  );
  ctx.fetch = fakeA;
  const chatA = await LH.agent.startTeach({ courseId: "j1ac", goal: "Empty VerifySpec" });
  assert.equal(fakeA.calls.length, 1);
  assert.equal(chatA.status, "idle");
  assert.equal(chatA.pending.toolCallId, "vs_empty");

  // Variant B: 2 validation failures + 1 preDeliveryCheck failure + 4th call omitting verifySpec -> succeeds!
  const fakeB = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0 || idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "val_fail_" + idx, name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "No options" } }]
        })
      );
    }
    if (idx === 2) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "pd_fail",
              name: "lh_pose_probe",
              arguments: {
                explanation: "2 + 2 = 4.",
                concept: "c",
                format: "mcq",
                prompt: "2+2=?",
                options: ["3", "4"],
                correctIndex: 1,
                verifySpec: { kind: "numeric_expr", expr: "2+2", expected: 999 }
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
            id: "pd_fixed",
            name: "lh_pose_probe",
            arguments: {
              explanation: "2 + 2 = 4.",
              concept: "c",
              format: "mcq",
              prompt: "2+2=?",
              options: ["3", "4"],
              correctIndex: 1
            }
          }
        ]
      })
    );
  });
  ctx.fetch = fakeB;
  const chatB = await LH.agent.startTeach({ courseId: "j1ac", goal: "PreDelivery Decoupled" });
  assert.equal(fakeB.calls.length, 4);
  const pdErrMsg = chatB.messages.find((m) => m.role === "tool" && m.toolCallId === "pd_fail");
  assert.ok(pdErrMsg && pdErrMsg.content.includes("fix verifySpec or omit optional verifySpec"));
  assert.equal(chatB.status, "idle");
  assert.equal(chatB.pending.toolCallId, "pd_fixed");
  assertAllRequestsPaired(fakeB);
});

H.run();

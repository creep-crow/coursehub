/* Phase 2 Knowledge Regression Tests (Real store + knowledge, no Phase 2 store shim) */
"use strict";
const H = require("./_load.cjs");
const assert = H.assert;

async function setupRealEnv(fetchHandler) {
  const ctx = H.createContext({
    fetch: H.fakeFetch(fetchHandler || (async () => H.jsonResponse({ choices: [{ message: { content: "{}" } }] })))
  });
  const LH = H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "agent", "knowledge"]);
  const backend = LH.store.createMemoryBackend();
  await LH.store.init({ backend });

  const prof = LH.store.getActiveProfile();
  await LH.store.saveProfile(
    Object.assign({}, prof, {
      baseUrl: "https://api.example.test/v1",
      model: "test-model",
      keyless: false
    })
  );
  await LH.store.setKey(prof.id, "sk-test-real", { remember: true });
  return { ctx, LH, backend };
}

async function createCompletedTeachChat(LH, courseId, goal) {
  const chat = await LH.store.createChat({ courseId: courseId || "j1ac", kind: "teach", goal: goal || "归纳法推演" });
  chat.phase = "completed";
  chat.messages.push(
    { id: "m1", role: "user", content: "请推导数学归纳法", createdAt: 1000 },
    {
      id: "m2",
      role: "assistant",
      content: "首先回顾良序原理。",
      reasoning: "SECRET_INTERNAL_COT_MUST_NOT_LEAK",
      createdAt: 2000
    },
    {
      id: "m3",
      role: "assistant",
      content: "由此完成第一数学归纳法。",
      toolCalls: [
        {
          id: "tc_done",
          name: "lh_goal_reached",
          arguments: { synthesis: "良序原理推出归纳法。" }
        }
      ],
      createdAt: 3000
    }
  );
  await LH.store.saveChat(chat);
  return chat;
}

H.test("R4-1: concurrent confirmCandidate double-click creates exactly one proposition with no CONFLICT", async () => {
  const { LH } = await setupRealEnv();
  const chat = await createCompletedTeachChat(LH, "j1ac", "并发确认测试");
  const cand = await LH.store.saveCandidate({
    id: "cand_race_1",
    courseId: "j1ac",
    chatId: chat.id,
    title: "并发命题",
    statement: "同一候选并发确认只能生成一条命题。",
    premises: [],
    reasoning: "单飞串行锁保护。",
    sourceMessageIds: ["m2"],
    status: "pending"
  });

  const settled = await Promise.allSettled([
    LH.knowledge.confirmCandidate(cand.id, { title: "并发命题（编辑）" }),
    LH.knowledge.confirmCandidate(cand.id)
  ]);

  assert.equal(settled[0].status, "fulfilled", settled[0].reason && settled[0].reason.message);
  assert.equal(settled[1].status, "fulfilled", settled[1].reason && settled[1].reason.message);
  assert.equal(settled[0].value.id, settled[1].value.id, "both calls must return the same proposition");

  const props = LH.store.listPropositions({ courseId: "j1ac" });
  assert.equal(props.length, 1, "must create exactly 1 proposition, zero orphans");
  assert.equal(props[0].title, "并发命题（编辑）");

  const savedCand = LH.store.getCandidate(cand.id);
  assert.equal(savedCand.status, "confirmed");
  assert.equal(savedCand.matchId, props[0].id);

  // Concurrent confirm vs discard on same candidate must serialize cleanly
  const cand2 = await LH.store.saveCandidate({
    id: "cand_race_cd",
    courseId: "j1ac",
    chatId: chat.id,
    title: "确认与丢弃竞争",
    statement: "只能成功一个。",
    premises: [],
    status: "pending"
  });
  const cdRes = await Promise.allSettled([
    LH.knowledge.confirmCandidate(cand2.id),
    LH.knowledge.discardCandidate(cand2.id)
  ]);
  assert.equal(cdRes[0].status, "fulfilled");
  assert.equal(cdRes[1].status, "rejected");
  assert.match(cdRes[1].reason.message, /已确认/);
});

H.test("R4-2: second-write saveCandidate failure recovery (deterministic retry & deleteProposition rollback)", async () => {
  const { LH } = await setupRealEnv();
  const chat = await createCompletedTeachChat(LH, "j1ac", "第二写失败恢复");

  // Case A: Without store.deleteProposition (deterministic target ID prevents duplicate orphans on retry)
  const origDeleteProp = LH.store.deleteProposition;
  delete LH.store.deleteProposition;

  const candA = await LH.store.saveCandidate({
    id: "cand_recover_det",
    courseId: "j1ac",
    chatId: chat.id,
    title: "无 deleteProposition 恢复",
    statement: "确定性 ID 防重复孤儿。",
    premises: [],
    status: "pending"
  });

  const origSaveCand = LH.store.saveCandidate;
  let failOnce = true;
  LH.store.saveCandidate = async (rec) => {
    if (rec && rec.id === candA.id && rec.status === "confirmed" && failOnce) {
      failOnce = false;
      throw new Error("Simulated saveCandidate failure A");
    }
    return origSaveCand(rec);
  };

  await assert.rejects(() => LH.knowledge.confirmCandidate(candA.id), /Simulated saveCandidate failure A/);
  assert.equal(LH.store.getCandidate(candA.id).status, "pending");

  // Retry succeeds and reuses the same deterministic proposition ID -> total 1 proposition
  LH.store.saveCandidate = origSaveCand;
  const propA = await LH.knowledge.confirmCandidate(candA.id, { title: "重试后标题" });
  const allPropsAfterA = LH.store.listPropositions({ courseId: "j1ac" });
  assert.equal(allPropsAfterA.length, 1, "must not leave duplicate orphan propositions");
  assert.equal(allPropsAfterA[0].id, propA.id);
  assert.equal(allPropsAfterA[0].title, "重试后标题");

  // Case B: With store.deleteProposition (including tombstone behavior) -> rolls back new prop & retry succeeds
  const tombstonedProps = new Set();
  const deletedPropCalls = [];
  const origSaveProp = LH.store.saveProposition;
  LH.store.saveProposition = async (rec) => {
    if (rec && tombstonedProps.has(rec.id)) {
      const e = new Error(`实体已删除，拒绝复活（propositions:${rec.id}）`);
      e.code = "TOMBSTONE";
      throw e;
    }
    return origSaveProp(rec);
  };
  LH.store.deleteProposition = async (propId) => {
    deletedPropCalls.push(propId);
    tombstonedProps.add(propId);
    // Use real store or simulate removal from propositionsCache if deleteProposition wasn't in store yet
    if (typeof origDeleteProp === "function") {
      return origDeleteProp(propId);
    }
    // Simulate removal by verifying via backend/listPropositions only if origDeleteProp exists;
    // here we test our knowledge.js guard + tombstone fallback!
  };

  const candB = await LH.store.saveCandidate({
    id: "cand_recover_del",
    courseId: "j1ac",
    chatId: chat.id,
    title: "有 deleteProposition 回滚",
    statement: "二写失败应安全回滚新建命题。",
    premises: [],
    status: "pending"
  });

  let failB = true;
  LH.store.saveCandidate = async (rec) => {
    if (rec && rec.id === candB.id && rec.status === "confirmed" && failB) {
      failB = false;
      throw new Error("Simulated saveCandidate failure B");
    }
    return origSaveCand(rec);
  };

  await assert.rejects(() => LH.knowledge.confirmCandidate(candB.id), /Simulated saveCandidate failure B/);
  assert.equal(deletedPropCalls.length, 1, "must invoke deleteProposition for newly created unreferenced prop");

  // Retry succeeds even though deterministic ID was tombstoned by rollback
  LH.store.saveCandidate = origSaveCand;
  const propB = await LH.knowledge.confirmCandidate(candB.id);
  assert.ok(propB && propB.id);
  assert.notEqual(propB.id, deletedPropCalls[0], "retry after tombstoned rollback falls back to fresh ID");

  // Case C: Merge into existing proposition (patch.matchId) -> saveCandidate failure must NOT delete targetProp, must restore it
  const targetBefore = LH.store.getProposition(propA.id);
  const candC = await LH.store.saveCandidate({
    id: "cand_merge_rollback",
    courseId: "j1ac",
    chatId: chat.id,
    title: "合并回滚测试",
    statement: "合并失败应恢复原命题。",
    premises: [],
    reasoning: "不应残留的推理",
    status: "pending"
  });

  const delCallsBeforeMerge = deletedPropCalls.length;
  LH.store.saveCandidate = async (rec) => {
    if (rec && rec.id === candC.id && rec.status === "confirmed") {
      throw new Error("Simulated saveCandidate failure on merge");
    }
    return origSaveCand(rec);
  };

  await assert.rejects(
    () =>
      LH.knowledge.confirmCandidate(candC.id, {
        matchId: propA.id,
        title: "污染后的标题",
        statement: "污染后的陈述",
        reasoning: "不应残留的推理"
      }),
    /Simulated saveCandidate failure on merge/
  );

  assert.equal(deletedPropCalls.length, delCallsBeforeMerge, "must NEVER delete pre-existing merged targetProp");
  const targetAfter = LH.store.getProposition(propA.id);
  assert.equal(targetAfter.title, targetBefore.title, "merged targetProp title must be restored");
  assert.equal(targetAfter.statement, targetBefore.statement, "merged targetProp statement must be restored");
  assert.equal(targetAfter.reasoning, targetBefore.reasoning, "merged targetProp reasoning must be restored");
});

H.test("R3: incremental extractChat remaps skipped duplicate tempId to existing candidate/proposition", async () => {
  let round = 0;
  const { LH } = await setupRealEnv(async (_url, _init, body) => {
    round++;
    const sys = (body.messages && body.messages[0] && body.messages[0].content) || "";
    if (sys.includes("Identity Reviewer")) {
      return H.jsonResponse({ choices: [{ message: { content: JSON.stringify({ reviews: [] }) } }] });
    }
    if (round === 1) {
      return H.jsonResponse({
        choices: [
          {
            message: {
              content: JSON.stringify({
                candidates: [
                  { tempId: "t1", title: "命题1", statement: "陈述1", premises: [], sourceMessageIds: ["m2"] }
                ]
              })
            }
          }
        ]
      });
    }
    return H.jsonResponse({
      choices: [
        {
          message: {
            content: JSON.stringify({
              candidates: [
                { tempId: "t1", title: "命题1", statement: "陈述1", premises: [], sourceMessageIds: ["m2"] },
                { tempId: "t2", title: "命题2", statement: "陈述2", premises: ["t1"], sourceMessageIds: ["m4"] }
              ]
            })
          }
        }
      ]
    });
  });

  const chat = await createCompletedTeachChat(LH, "j1ac", "增量前提重映射");
  const cands1 = await LH.knowledge.extractChat(chat.id);
  assert.equal(cands1.length, 1);
  const cand1 = cands1[0];

  // Append a message so sig changes, triggering incremental extraction without force
  const live = LH.store.getChat(chat.id);
  live.messages.push({ id: "m4", role: "assistant", content: "补充第二部分推演。", createdAt: 4000 });
  await LH.store.saveChat(live);

  const cands2 = await LH.knowledge.extractChat(chat.id);
  assert.equal(cands2.length, 1, "duplicate 命题1 should be skipped");
  assert.equal(cands2[0].title, "命题2");
  assert.deepEqual(cands2[0].premises, [cand1.id], "skipped tempId must remap to existing pending candidate ID");

  // Confirming 命题2 before 命题1 cleanly reports unconfirmed dependency (not unknown ID!)
  await assert.rejects(() => LH.knowledge.confirmCandidate(cands2[0].id), /尚未确认/);
  const prop1 = await LH.knowledge.confirmCandidate(cand1.id);
  const prop2 = await LH.knowledge.confirmCandidate(cands2[0].id);
  assert.deepEqual(prop2.premises, [prop1.id]);

  // Round 3: when 命题1 is already confirmed, incremental skip remaps directly to prop1.id
  const chatB = await createCompletedTeachChat(LH, "j1ac", "已确认前置重映射");
  round = 0;
  const b1 = await LH.knowledge.extractChat(chatB.id);
  const bProp1 = await LH.knowledge.confirmCandidate(b1[0].id);

  const liveB = LH.store.getChat(chatB.id);
  liveB.messages.push({ id: "m4", role: "assistant", content: "补充结论。", createdAt: 4000 });
  await LH.store.saveChat(liveB);

  const b2 = await LH.knowledge.extractChat(chatB.id);
  assert.equal(b2.length, 1);
  assert.deepEqual(b2[0].premises, [bProp1.id], "confirmed duplicate skips directly to proposition ID");
  const bProp2 = await LH.knowledge.confirmCandidate(b2[0].id);
  assert.deepEqual(bProp2.premises, [bProp1.id]);
});

H.test("P2-1 & P2-2: force:true re-extracts discarded candidates, non-force ignores discarded, and patch.premises edits dependencies", async () => {
  let llmCalls = 0;
  const { LH } = await setupRealEnv(async () => {
    llmCalls++;
    return H.jsonResponse({
      choices: [
        {
          message: {
            content: JSON.stringify({
              candidates: [
                { tempId: "a", title: "前置引理", statement: "引理陈述", premises: [], sourceMessageIds: ["m2"] },
                { tempId: "b", title: "主定理", statement: "主定理陈述", premises: ["a"], sourceMessageIds: ["m3"] }
              ]
            })
          }
        }
      ]
    });
  });

  const chat = await createCompletedTeachChat(LH, "j1ac", "丢弃与重提测试");
  const cands = await LH.knowledge.extractChat(chat.id);
  assert.equal(llmCalls, 1);
  assert.equal(cands.length, 2);

  // Discard both candidates
  await LH.knowledge.discardCandidate(cands[0].id);
  await LH.knowledge.discardCandidate(cands[1].id);

  // Calling extractChat WITHOUT force must NOT pretend discarded records are newly extracted
  const nonForce = await LH.knowledge.extractChat(chat.id);
  assert.equal(llmCalls, 1, "non-force unchanged sig should not re-call LLM");
  assert.deepEqual(nonForce, [], "must not return discarded candidates as new extraction");

  // Calling extractChat WITH { force: true } re-extracts fresh pending candidates
  const forced = await LH.knowledge.extractChat(chat.id, { force: true });
  assert.equal(llmCalls, 2);
  assert.equal(forced.length, 2);
  assert.ok(forced.every((c) => c.status === "pending" && c.id !== cands[0].id && c.id !== cands[1].id));

  // Discard premise forced[0]; confirming forced[1] without editing premises must reject
  await LH.knowledge.discardCandidate(forced[0].id);
  await assert.rejects(() => LH.knowledge.confirmCandidate(forced[1].id), /已丢弃/);

  // Cross-course / self-ref / invalid premises edits are rejected
  const otherChat = await createCompletedTeachChat(LH, "mfc", "跨课程会话");
  const otherProp = await LH.store.saveProposition({
    id: "prop_mfc_isolated",
    courseId: "mfc",
    title: "MFC",
    statement: "S",
    premises: [],
    reasoning: "",
    sourceChatIds: [otherChat.id]
  });
  await assert.rejects(
    () => LH.knowledge.confirmCandidate(forced[1].id, { premises: [otherProp.id] }),
    /跨课程/
  );
  await assert.rejects(
    () => LH.knowledge.confirmCandidate(forced[1].id, { premises: [forced[1].id] }),
    /自引用/
  );

  // Editing premises via patch.premises removes discarded premise and confirms cleanly
  const confirmedMain = await LH.knowledge.confirmCandidate(forced[1].id, { premises: [] });
  assert.deepEqual(confirmedMain.premises, []);
});

H.test("R6: mid-loop deleteChat and abort roll back partial candidate writes without resurrection", async () => {
  const { LH } = await setupRealEnv(async () =>
    H.jsonResponse({
      choices: [
        {
          message: {
            content: JSON.stringify({
              candidates: [
                { tempId: "p1", title: "P1", statement: "S1", premises: [], sourceMessageIds: ["m2"] },
                { tempId: "p2", title: "P2", statement: "S2", premises: ["p1"], sourceMessageIds: ["m3"] }
              ]
            })
          }
        }
      ]
    })
  );

  // Subcase A: deleteChat happens during 1st saveCandidate
  const chatDel = await createCompletedTeachChat(LH, "j1ac", "中途删除会话");
  const origSaveCand = LH.store.saveCandidate;
  let countA = 0;
  LH.store.saveCandidate = async (rec) => {
    countA++;
    if (countA === 1) {
      const p = await origSaveCand(rec);
      await LH.agent.deleteChat(chatDel.id);
      return p;
    }
    return origSaveCand(rec);
  };

  await assert.rejects(() => LH.knowledge.extractChat(chatDel.id), /取消|删除|aborted/);
  assert.equal(LH.store.getChat(chatDel.id), null, "deleted chat must remain deleted");
  assert.equal(LH.store.listCandidates({ chatId: chatDel.id }).length, 0, "no orphan candidates may remain");

  // Subcase B: knowledge.abort(chatId) happens during 1st saveCandidate (and restores sig for retry)
  const chatAbort = await createCompletedTeachChat(LH, "j1ac", "中途取消提取");
  let countB = 0;
  LH.store.saveCandidate = async (rec) => {
    countB++;
    if (countB === 1) {
      const p = await origSaveCand(rec);
      LH.knowledge.abort(chatAbort.id);
      return p;
    }
    return origSaveCand(rec);
  };

  await assert.rejects(() => LH.knowledge.extractChat(chatAbort.id), /取消|aborted/);
  assert.equal(LH.store.listCandidates({ chatId: chatAbort.id }).length, 0, "aborted batch must roll back");

  // Retry succeeds cleanly after restoring saveCandidate
  LH.store.saveCandidate = origSaveCand;
  const retried = await LH.knowledge.extractChat(chatAbort.id);
  assert.equal(retried.length, 2);
});

H.test("R6-2 & security: concurrent askSide does not conflict with extractChat and hidden answers never leak", async () => {
  let releaseExtract;
  let releaseSide;
  const outboundBodies = [];
  const { LH } = await setupRealEnv(async (_url, _init, body) => {
    const text = JSON.stringify(body);
    outboundBodies.push(text);
    const sys = (body.messages && body.messages[0] && body.messages[0].content) || "";
    if (sys.includes("Knowledge Graph Extractor") || text.includes("PHASE 2 OUTPUT REQUIREMENTS")) {
      await new Promise((r) => {
        releaseExtract = r;
      });
      return H.jsonResponse({
        choices: [
          {
            message: {
              content: JSON.stringify({
                candidates: [
                  { tempId: "p1", title: "侧窗并发命题", statement: "不冲突。", premises: [], sourceMessageIds: ["m2"] }
                ]
              })
            }
          }
        ]
      });
    }
    await new Promise((r) => {
      releaseSide = r;
    });
    return H.sseResponse(H.assistantSse({ content: "旁路解释完成" }));
  });

  const chat = await createCompletedTeachChat(LH, "j1ac", "旁路与提取并发");
  // Add a hidden pending answer to confirm spoiler protection remains intact
  chat.pending = {
    kind: "problem",
    toolCallId: "tc_secret",
    correctIndex: 2,
    solution: "TOP_SECRET_PENDING_SOLUTION"
  };
  await LH.store.saveChat(chat);

  const liveBefore = LH.store.getChat(chat.id);
  const extractPromise = LH.knowledge.extractChat(chat.id);
  const sidePromise = LH.agent.askSide({
    chatId: chat.id,
    threadKey: "side_t1",
    question: "为什么成立？"
  });

  // Wait a microtask for both fetch calls to register
  await new Promise((r) => setTimeout(r, 20));
  if (releaseExtract) releaseExtract();
  const extracted = await extractPromise;
  assert.equal(extracted.length, 1);

  if (releaseSide) releaseSide();
  await sidePromise;

  const liveAfter = LH.store.getChat(chat.id);
  assert.equal(liveBefore, liveAfter, "extractChat must preserve the live cached chat object reference");
  assert.ok(liveAfter.lastExtractedSig, "extractChat sig must be persisted");
  assert.ok(liveAfter.sideThreads && liveAfter.sideThreads.side_t1, "side thread must be preserved");

  const extractorOutbound = outboundBodies.find((s) => s.includes("PHASE 2 OUTPUT REQUIREMENTS")) || "";
  assert.ok(!extractorOutbound.includes("TOP_SECRET_PENDING_SOLUTION"), "hidden pending solution must never leak");
  assert.ok(!extractorOutbound.includes("SECRET_INTERNAL_COT_MUST_NOT_LEAK"), "reasoning must never leak");
});

H.run();

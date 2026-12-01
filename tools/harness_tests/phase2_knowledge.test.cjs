/* Phase 2 Knowledge Extraction, Identity Review & Proposition Merge Tests */
"use strict";
const H = require("./_load.cjs");
const assert = H.assert;

function ensurePhase2Store(ctx) {
  const LH = ctx.LearnHarness;
  const store = LH.store;
  if (typeof store.listPropositions === "function") {
    return;
  }
  const props = new Map();
  const cands = new Map();
  const deletedChats = new Set();

  store.listPropositions = (filter) => {
    const f = filter || {};
    const out = [];
    for (const p of props.values()) {
      if (f.courseId && p.courseId !== f.courseId) continue;
      out.push(structuredClone(p));
    }
    return out;
  };
  store.getProposition = (id) => {
    const p = props.get(id);
    return p ? structuredClone(p) : null;
  };
  store.saveProposition = async (record) => {
    const copy = structuredClone(record);
    props.set(copy.id, copy);
    return copy;
  };
  store.listCandidates = (filter) => {
    const f = filter || {};
    const out = [];
    for (const c of cands.values()) {
      if (f.courseId && c.courseId !== f.courseId) continue;
      if (f.chatId && c.chatId !== f.chatId) continue;
      if (f.status && c.status !== f.status) continue;
      out.push(structuredClone(c));
    }
    return out;
  };
  store.getCandidate = (id) => {
    const c = cands.get(id);
    return c ? structuredClone(c) : null;
  };
  store.saveCandidate = async (record) => {
    const copy = structuredClone(record);
    cands.set(copy.id, copy);
    return copy;
  };
  store.deleteCandidate = async (id) => {
    cands.delete(id);
  };

  // Mirror Phase 2 store contract: deleteChat marks deleted and saveChat rejects deleted entities
  const origDeleteChat = store.deleteChat.bind(store);
  const origSaveChat = store.saveChat.bind(store);
  store.deleteChat = async (id) => {
    deletedChats.add(id);
    return origDeleteChat(id);
  };
  store.saveChat = async (chat) => {
    if (deletedChats.has(chat.id)) {
      throw new Error("会话已删除，拒绝写回（避免复活）");
    }
    return origSaveChat(chat);
  };
}

async function setupEnv(fetchHandler) {
  const ctx = H.createContext({
    fetch: H.fakeFetch(fetchHandler || (async () => H.sseResponse(H.assistantSse({ content: "{}" }))))
  });
  H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "agent", "knowledge"]);
  await ctx.LearnHarness.store.init();
  ensurePhase2Store(ctx);

  const p = ctx.LearnHarness.store.getActiveProfile();
  await ctx.LearnHarness.store.saveProfile(
    Object.assign({}, p, {
      baseUrl: "https://api.example.test/v1",
      model: "test-model",
      keyless: false
    })
  );
  await ctx.LearnHarness.store.setKey(p.id, "sk-test-secret", false);
  return ctx;
}

function makeCompletedTeachChat(id, courseId) {
  const now = Date.now();
  return {
    id,
    version: 1,
    courseId,
    chapterKey: "ch1",
    kind: "teach",
    phase: "completed",
    goal: "理解数学归纳法",
    anchor: null,
    bracket: { concreteGoal: "数学归纳法", held: ["基础步"], edge: ["归纳假设"], notes: "" },
    plan: {
      goalTitle: "数学归纳法",
      nodes: [
        { id: "n1", title: "最小数原理", summary: "非空正整数子集必有最小元", deps: [], conceptRef: null },
        { id: "n2", title: "第一数学归纳法", summary: "基础步与归纳步推出全称命题", deps: ["n1"], conceptRef: null }
      ]
    },
    messages: [
      { id: "m1", role: "user", content: "讲讲数学归纳法", ts: now - 5000 },
      {
        id: "m2",
        role: "assistant",
        content: "先看最小数原理与第一数学归纳法的等价性。",
        reasoning: "SECRET_TEACHER_COT_SHOULD_NOT_LEAK",
        toolCalls: [
          {
            id: "tc_plan",
            name: "lh_plan_init",
            arguments: {
              goalTitle: "数学归纳法",
              nodes: [{ id: "n1", title: "最小数原理", summary: "良序性", deps: [] }]
            }
          }
        ],
        ts: now - 4000
      },
      {
        id: "m_ctx",
        role: "context",
        display: "hidden",
        content: "SECRET_SIDE_THREAD_CONTEXT_LEAK",
        ts: now - 3500
      },
      {
        id: "m3",
        role: "assistant",
        content: "我们已完成全部推演。",
        toolCalls: [
          {
            id: "tc_done",
            name: "lh_goal_reached",
            arguments: {
              synthesis: "由良序性可推出第一数学归纳法。",
              practiceFocus: "练习构造反例集合"
            }
          }
        ],
        ts: now - 2000
      }
    ],
    pending: null,
    outcomes: [],
    sideThreads: {
      c1: [{ role: "user", content: "SECRET_SIDE_THREAD_MAP_LEAK" }]
    },
    toolModeOverride: null,
    status: "idle",
    lastError: null,
    usage: { prompt: 10, completion: 5, calls: 1 },
    createdAt: now - 6000,
    updatedAt: now - 1000
  };
}

function makeConcludedPracticeChat(id, courseId) {
  const now = Date.now();
  return {
    id,
    version: 1,
    courseId,
    chapterKey: "ch1",
    kind: "practice",
    phase: "practice",
    goal: "反证法练习",
    anchor: null,
    bracket: null,
    plan: null,
    messages: [
      { id: "pm1", role: "user", content: "出一道集合论证明题", ts: now - 5000 },
      {
        id: "pm2",
        role: "assistant",
        content: "请作答下面的练习题。",
        reasoning: "SECRET_PRACTITIONER_REASONING_LEAK",
        toolCalls: [
          {
            id: "tc_prob",
            name: "lh_pose_problem",
            arguments: {
              title: "有限集合的幂集基数",
              type: "mcq",
              difficulty: 2,
              statement: "若 |A|=n，则 |P(A)| 等于多少？",
              options: ["n^2", "2^n", "n!"],
              correctIndex: 1,
              solution: "SECRET_POSE_PROBLEM_SOLUTION_DO_NOT_LEAK",
              knowledgePoints: [{ title: "幂集基数", detail: "每个元素有选或不选两种选择" }]
            }
          }
        ],
        ts: now - 4000
      },
      {
        id: "pm3",
        role: "tool",
        toolCallId: "tc_prob",
        toolName: "lh_pose_problem",
        display: "answer",
        content: "Local grading: incorrect (learner chose 0, correct is 1)\n本地判分：错误（学习者选 0，正确答案 1）",
        answer: {
          questionKind: "problem",
          prompt: "若 |A|=n，则 |P(A)| 等于多少？",
          answer: "n^2",
          selectedIndex: 0,
          confidence: 60,
          thinking: "我猜是平方",
          action: "hint",
          graded: "incorrect"
        },
        ts: now - 3000
      },
      {
        id: "pm4",
        role: "assistant",
        content: "很好，我们现在揭晓完整解答。",
        toolCalls: [
          {
            id: "tc_conclude",
            name: "lh_conclude_problem",
            arguments: {
              outcome: "guided",
              feedback: "每个元素独立取舍，共 2^n 个子集。",
              recallCue: "子集 ↔ 特征函数",
              solution: "REVEALED_SOLUTION_2_POW_N"
            }
          }
        ],
        ts: now - 1000
      }
    ],
    // Simulate a lingering/unclosed pending object with secret answer fields
    pending: {
      kind: "problem",
      toolCallId: "tc_prob",
      correctIndex: 1,
      solution: "SECRET_PENDING_SOLUTION_MUST_NEVER_LEAK"
    },
    outcomes: [],
    sideThreads: { x: [{ role: "user", content: "SECRET_PRACTICE_SIDE_THREAD" }] },
    toolModeOverride: null,
    status: "idle",
    lastError: null,
    usage: { prompt: 0, completion: 0, calls: 0 },
    createdAt: now - 6000,
    updatedAt: now - 500
  };
}

H.test("eligibility: rejects incomplete teach, open practice, and running chats", async () => {
  const ctx = await setupEnv();
  const LH = ctx.LearnHarness;

  const incompleteTeach = makeCompletedTeachChat("chat_inc", "j1ac");
  incompleteTeach.phase = "teach";
  await LH.store.saveChat(incompleteTeach);

  const openPractice = makeConcludedPracticeChat("chat_open_p", "j1ac");
  openPractice.messages = openPractice.messages.slice(0, 2); // no lh_conclude_problem
  await LH.store.saveChat(openPractice);

  const runningChat = makeCompletedTeachChat("chat_run", "j1ac");
  runningChat.status = "running";
  await LH.store.saveChat(runningChat);

  await assert.rejects(() => LH.knowledge.extractChat("chat_inc"), /已完成推演|completed/);
  await assert.rejects(() => LH.knowledge.extractChat("chat_open_p"), /已完成练习|lh_conclude_problem/);
  await assert.rejects(() => LH.knowledge.extractChat("chat_run"), /运行中/);
});

H.test("two-stage tool-less pipeline, same-course isolation, provenance, and advisory matchId", async () => {
  const requests = [];
  let callNum = 0;
  const ctx = await setupEnv(async (_url, _init, body) => {
    requests.push(body);
    callNum++;
    if (callNum === 1) {
      // Stage 1: returns { propositions, chains } format with tempIds
      return H.jsonResponse({
        choices: [
          {
            message: {
              content: JSON.stringify({
                propositions: [
                  {
                    tempId: "t1",
                    titleZh: "良序原理",
                    titleEn: "Well-Ordering Principle",
                    statementZh: "正整数集的每个非空子集都有最小元。",
                    premises: [],
                    sourceMessageIds: ["m2", "fake_nonexistent_id"]
                  },
                  {
                    tempId: "t2",
                    title: "第一数学归纳法",
                    statement: "若 P(1) 成立且 P(k) 推 P(k+1)，则对所有 n>=1 有 P(n) 成立。",
                    premises: ["t1"],
                    sourceMessageIds: ["m3"]
                  }
                ],
                chains: [
                  {
                    premises: ["t1"],
                    conclusion: "t2",
                    justificationZh: "假设存在反例集合 S，由良序原理取最小元即可导出矛盾。"
                  }
                ]
              })
            }
          }
        ],
        usage: { prompt_tokens: 120, completion_tokens: 60 }
      });
    }
    // Stage 2: identity review
    return H.jsonResponse({
      choices: [
        {
          message: {
            content: JSON.stringify({
              reviews: [
                {
                  tempId: "t1",
                  decision: "same",
                  matchId: "prop_j1ac_wo",
                  identityReason: "与已有良序原理命题实质相同"
                },
                {
                  tempId: "t2",
                  decision: "same",
                  matchId: "prop_other_course_secret", // cross-course ID returned by model must be rejected/nulled
                  identityReason: "跨课程误匹配应被忽略"
                }
              ]
            })
          }
        }
      ],
      usage: { prompt_tokens: 80, completion_tokens: 30 }
    });
  });

  const LH = ctx.LearnHarness;
  await LH.store.saveProposition({
    id: "prop_j1ac_wo",
    courseId: "j1ac",
    title: "良序原理（旧）",
    statement: "任何非空自然数子集有最小元素。",
    premises: [],
    reasoning: "基本公理",
    sourceChatIds: ["old_chat"],
    createdAt: 1000,
    updatedAt: 1000
  });
  await LH.store.saveProposition({
    id: "prop_other_course_secret",
    courseId: "mfc",
    title: "OTHER_COURSE_MFC_SECRET_PROP",
    statement: "OTHER_COURSE_MFC_STATEMENT_SECRET",
    premises: [],
    reasoning: "",
    sourceChatIds: ["mfc_chat"],
    createdAt: 1000,
    updatedAt: 1000
  });

  const chat = makeCompletedTeachChat("chat_j1ac_1", "j1ac");
  Object.assign(chat.usage, { lastContextTokens: 15, cacheRead: 2, lastContextEstimated: true, hasEstimates: true });
  await LH.store.saveChat(chat);

  const candidates = await LH.knowledge.extractChat("chat_j1ac_1");
  assert.equal(requests.length, 2, "must make exactly 2 LLM requests (extract + identity review)");

  for (const req of requests) {
    assert.ok(!req.tools || req.tools.length === 0, "both stages must be tool-less");
    const serialized = JSON.stringify(req);
    assert.ok(!serialized.includes("OTHER_COURSE_MFC_SECRET_PROP"), "other-course proposition must NEVER appear in LLM requests");
    assert.ok(!serialized.includes("prop_other_course_secret"), "other-course proposition ID must NEVER appear in LLM requests");
  }

  // Stage 2 request must not carry raw chat transcript
  const stage2Text = JSON.stringify(requests[1]);
  assert.ok(!stage2Text.includes("讲讲数学归纳法"), "stage 2 should inspect candidates + same-course props, not transcript");
  assert.ok(stage2Text.includes("prop_j1ac_wo"));

  assert.equal(candidates.length, 2);
  const c1 = candidates[0];
  const c2 = candidates[1];
  assert.equal(c1.status, "pending", "stage 2 must NOT auto-confirm or auto-merge");
  assert.equal(c1.matchId, "prop_j1ac_wo");
  assert.match(c1.identityReason, /实质相同/);
  assert.deepEqual(c1.sourceMessageIds, ["m2"], "unverified sourceMessageIds must be filtered out");

  // tempId "t1" in c2.premises must resolve to c1's stable candidate id
  assert.deepEqual(c2.premises, [c1.id]);
  assert.equal(c2.matchId, null, "cross-course matchId from stage 2 must be forced to null");
  assert.match(c2.reasoning, /反例集合/);

  // Usage accounted on both chat and LH.knowledge.getUsage()
  const updatedChat = LH.store.getChat("chat_j1ac_1");
  assert.equal(updatedChat.usage.prompt, 10 + 120 + 80);
  assert.equal(updatedChat.usage.completion, 5 + 60 + 30);
  assert.equal(updatedChat.usage.lastContextTokens, 15);
  assert.equal(updatedChat.usage.cacheRead, 2);
  assert.equal(updatedChat.usage.lastContextEstimated, true);
  assert.equal(updatedChat.usage.hasEstimates, true);
  assert.equal(updatedChat.extractionUsage.calls, 2);
  assert.equal(LH.knowledge.getUsage().calls, 2);
});

H.test("security: pending hidden answers, correctIndex, solution, reasoning, and side-threads never leak", async () => {
  const outboundBodies = [];
  const ctx = await setupEnv(async (_url, _init, body) => {
    outboundBodies.push(JSON.stringify(body));
    return H.jsonResponse({
      choices: [
        {
          message: {
            content: JSON.stringify({
              candidates: [
                {
                  tempId: "p1",
                  title: "有限集幂集基数",
                  statement: "对于 n 元集合 A，其幂集 P(A) 的基数为 2^n。",
                  premises: [],
                  reasoning: "每个元素独立选择是否在子集中，由乘法原理得 2^n。",
                  sourceMessageIds: ["pm2", "pm3", "pm4"]
                }
              ]
            })
          }
        }
      ],
      usage: { prompt_tokens: 50, completion_tokens: 25 }
    });
  });

  const LH = ctx.LearnHarness;
  const pChat = makeConcludedPracticeChat("chat_sec_p", "j1ac");
  // Even if chat.phase is explicitly completed while lingering pending exists, secrets must not leak
  pChat.phase = "completed";
  await LH.store.saveChat(pChat);

  const cands = await LH.knowledge.extractChat("chat_sec_p");
  assert.equal(outboundBodies.length, 1, "no same-course props -> skips stage 2 call");

  const sent = outboundBodies[0];
  const forbidden = [
    "SECRET_PENDING_SOLUTION_MUST_NEVER_LEAK",
    "SECRET_POSE_PROBLEM_SOLUTION_DO_NOT_LEAK",
    "SECRET_PRACTITIONER_REASONING_LEAK",
    "SECRET_PRACTICE_SIDE_THREAD",
    "correct is 1",
    "正确答案 1",
    "correctIndex"
  ];
  for (const s of forbidden) {
    assert.ok(!sent.includes(s), "outbound request leaked forbidden secret: " + s);
  }
  assert.ok(sent.includes("REVEALED_SOLUTION_2_POW_N"), "revealed lh_conclude_problem solution should be available");
  assert.equal(cands.length, 1);
  assert.ok(cands[0].sourceMessageIds.includes("pm4"));
  const candJson = JSON.stringify(cands);
  for (const s of forbidden) {
    assert.ok(!candJson.includes(s), "candidate leaked forbidden secret: " + s);
  }
});

H.test("manual confirm, explicit matchId merge, reasoning deduplication, idempotency, and discard", async () => {
  const ctx = await setupEnv(async () =>
    H.jsonResponse({
      choices: [
        {
          message: {
            content: JSON.stringify({
              candidates: [
                {
                  tempId: "c1",
                  title: "相同标题命题",
                  statement: "新提取的陈述。",
                  premises: [],
                  reasoning: "步骤一：取最小反例。\n步骤二：推出矛盾。",
                  sourceMessageIds: ["m2"]
                },
                {
                  tempId: "c2",
                  title: "后续推论",
                  statement: "由前件可得结论。",
                  premises: ["c1"],
                  reasoning: "直接代入即可。",
                  sourceMessageIds: ["m3"]
                }
              ]
            })
          }
        }
      ]
    })
  );

  const LH = ctx.LearnHarness;
  // Seed an existing proposition with identical title AND another proposition for explicit merge
  await LH.store.saveProposition({
    id: "prop_same_title",
    courseId: "j1ac",
    title: "相同标题命题",
    statement: "原有命题 A",
    premises: [],
    reasoning: "已有推导",
    sourceChatIds: ["old_a"],
    createdAt: 1000,
    updatedAt: 1000
  });
  await LH.store.saveProposition({
    id: "prop_merge_target",
    courseId: "j1ac",
    title: "合并目标",
    statement: "合并目标原始陈述",
    premises: [],
    reasoning: "步骤一：取最小反例。\n原推理链：由定义出发。",
    sourceChatIds: ["chat_prev"],
    createdAt: 1000,
    updatedAt: 1000
  });

  // Return stage 2 review suggesting prop_same_title on c1
  let step = 0;
  ctx.fetch = H.fakeFetch(async () => {
    step++;
    if (step === 1) {
      return H.jsonResponse({
        choices: [
          {
            message: {
              content: JSON.stringify({
                candidates: [
                  {
                    tempId: "c1",
                    title: "相同标题命题",
                    statement: "新提取的陈述。",
                    premises: [],
                    reasoning: "步骤一： 取最小反例。\n步骤二：推出矛盾。",
                    sourceMessageIds: ["m2"]
                  },
                  {
                    tempId: "c2",
                    title: "后续推论",
                    statement: "由前件可得结论。",
                    premises: ["c1"],
                    reasoning: "直接代入即可。",
                    sourceMessageIds: ["m3"]
                  },
                  {
                    tempId: "c3",
                    title: "待丢弃命题",
                    statement: "不需要入库的辅助引理。",
                    premises: [],
                    reasoning: "",
                    sourceMessageIds: ["m2"]
                  }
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
              reviews: [
                {
                  tempId: "c1",
                  decision: "same",
                  matchId: "prop_same_title",
                  identityReason: "标题与含义相近"
                }
              ]
            })
          }
        }
      ]
    });
  });

  const chat = makeCompletedTeachChat("chat_merge_test", "j1ac");
  await LH.store.saveChat(chat);

  const cands = await LH.knowledge.extractChat("chat_merge_test");
  const [c1, c2, c3] = cands;

  // Ordered confirmation: c2 depends on c1, so confirming c2 first must fail
  await assert.rejects(() => LH.knowledge.confirmCandidate(c2.id), /尚未确认|依赖顺序/);

  // Confirming c1 WITHOUT patch.matchId MUST NOT auto-merge onto cand.matchId or identical title!
  const c1CopyCheck = structuredClone(c1);
  assert.equal(c1CopyCheck.matchId, "prop_same_title");
  // Now test explicit merge into prop_merge_target (editing title & reasoning)
  const merged = await LH.knowledge.confirmCandidate(c1.id, {
    title: "合并后的标题",
    statement: "合并后的陈述",
    reasoning: "步骤一：取最小反例。\n步骤二：推出矛盾。\n步骤二：  推出矛盾。",
    matchId: "prop_merge_target"
  });
  assert.equal(merged.id, "prop_merge_target");
  assert.equal(merged.title, "合并后的标题");
  assert.equal(merged.statement, "合并后的陈述");
  assert.deepEqual(merged.sourceChatIds, ["chat_prev", "chat_merge_test"]);
  assert.equal(merged.held, undefined, "Proposition must not store mastery fields");
  assert.equal(merged.edge, undefined, "Proposition must not store mastery fields");
  // Reasoning lines must be merged & deduplicated (no duplicate "步骤一" or "步骤二")
  const reasoningLines = merged.reasoning.split("\n");
  assert.deepEqual(reasoningLines, [
    "步骤一：取最小反例。",
    "原推理链：由定义出发。",
    "步骤二：推出矛盾。"
  ]);

  // Repeated confirmation is strictly idempotent
  const mergedAgain = await LH.knowledge.confirmCandidate(c1.id);
  assert.deepEqual(mergedAgain, merged);

  // Confirming c2 now resolves premise c1.id -> prop_merge_target!
  const p2 = await LH.knowledge.confirmCandidate(c2.id);
  assert.deepEqual(p2.premises, ["prop_merge_target"]);

  // Confirming a candidate whose cand.matchId is set WITHOUT passing patch.matchId creates a NEW prop
  await LH.store.saveCandidate({
    id: "cand_no_automerge",
    courseId: "j1ac",
    chatId: "chat_merge_test",
    title: "相同标题命题", // identical title to prop_same_title!
    statement: "独立陈述",
    premises: [],
    reasoning: "独立推导",
    sourceMessageIds: ["m2"],
    matchId: "prop_same_title", // advisory only
    identityReason: "建议匹配",
    status: "pending",
    createdAt: Date.now(),
    updatedAt: Date.now()
  });
  const createdNew = await LH.knowledge.confirmCandidate("cand_no_automerge");
  assert.notEqual(createdNew.id, "prop_same_title", "must never auto-merge by cand.matchId or identical title");

  // Discard keeps audit record and prevents later confirmation
  const discarded = await LH.knowledge.discardCandidate(c3.id);
  assert.equal(discarded.status, "discarded");
  assert.equal(LH.store.getCandidate(c3.id).status, "discarded");
  await assert.rejects(() => LH.knowledge.confirmCandidate(c3.id), /已丢弃/);
});

H.test("rejects malicious JSON, oversized payloads, invalid premises, cross-course merges, and cycles", async () => {
  const maliciousResponses = [
    // 1. Prototype pollution literal
    '{"__proto__":{"polluted":true},"candidates":[{"tempId":"a","title":"t","statement":"s"}]}',
    // 2. Non-object root
    '[{"tempId":"a","title":"t","statement":"s"}]',
    // 3. Oversized (> 120KB)
    '{"candidates":[{"tempId":"a","title":"t","statement":"' + "x".repeat(125000) + '"}]}',
    // 4. Too many candidates (> 24)
    JSON.stringify({
      candidates: Array.from({ length: 25 }, (_, i) => ({
        tempId: "p" + i,
        title: "T" + i,
        statement: "S" + i
      }))
    }),
    // 5. Self-reference
    JSON.stringify({
      candidates: [{ tempId: "p1", title: "Self", statement: "S", premises: ["p1"] }]
    }),
    // 6. Cycle in batch
    JSON.stringify({
      candidates: [
        { tempId: "p1", title: "A", statement: "SA", premises: ["p2"] },
        { tempId: "p2", title: "B", statement: "SB", premises: ["p1"] }
      ]
    }),
    // 7. Cross-course / unknown premise in batch
    JSON.stringify({
      candidates: [{ tempId: "p1", title: "Cross", statement: "S", premises: ["prop_mfc_1"] }]
    })
  ];

  let idx = 0;
  const ctx = await setupEnv(async () =>
    H.jsonResponse({ choices: [{ message: { content: maliciousResponses[idx++] } }] })
  );
  const LH = ctx.LearnHarness;
  await LH.store.saveProposition({
    id: "prop_mfc_1",
    courseId: "mfc",
    title: "MFC 命题",
    statement: "跨课程命题",
    premises: [],
    reasoning: "",
    sourceChatIds: [],
    createdAt: 100,
    updatedAt: 100
  });
  const chat = makeCompletedTeachChat("chat_mal", "j1ac");
  await LH.store.saveChat(chat);

  for (let i = 0; i < maliciousResponses.length; i++) {
    await assert.rejects(
      () => LH.knowledge.extractChat("chat_mal"),
      (err) => Boolean(err && typeof err.message === "string" && err.message.length > 0),
      "case " + i + " should reject"
    );
    assert.equal(LH.knowledge.isRunning("chat_mal"), false);
    assert.equal(LH.store.listCandidates({ chatId: "chat_mal" }).length, 0, "no partial candidates saved");
  }
  assert.equal(({}).polluted, undefined, "prototype must not be polluted");

  // Confirm-time rejections: cross-course matchId, cross-course premise, self-ref, and cycle
  await LH.store.saveProposition({
    id: "prop_b",
    courseId: "j1ac",
    title: "B",
    statement: "SB",
    premises: [],
    reasoning: "",
    sourceChatIds: [],
    createdAt: 100,
    updatedAt: 100
  });
  await LH.store.saveProposition({
    id: "prop_a",
    courseId: "j1ac",
    title: "A",
    statement: "SA",
    premises: ["prop_b"],
    reasoning: "",
    sourceChatIds: [],
    createdAt: 100,
    updatedAt: 100
  });
  await LH.store.saveCandidate({
    id: "cand_bad",
    courseId: "j1ac",
    chatId: "chat_mal",
    title: "Bad",
    statement: "S",
    premises: [],
    reasoning: "",
    sourceMessageIds: ["m2"],
    matchId: null,
    identityReason: "",
    status: "pending",
    createdAt: 100,
    updatedAt: 100
  });

  await assert.rejects(
    () => LH.knowledge.confirmCandidate("cand_bad", { matchId: "prop_mfc_1" }),
    /跨课程/
  );
  await assert.rejects(
    () => LH.knowledge.confirmCandidate("cand_bad", { premises: ["prop_mfc_1"] }),
    /跨课程/
  );
  await assert.rejects(
    () => LH.knowledge.confirmCandidate("cand_bad", { premises: ["unknown_prop"] }),
    /未知前提/
  );
  await assert.rejects(
    () => LH.knowledge.confirmCandidate("cand_bad", { matchId: "prop_b", premises: ["prop_b"] }),
    /自引用/
  );
  await assert.rejects(
    () => LH.knowledge.confirmCandidate("cand_bad", { matchId: "prop_b", premises: ["prop_a"] }),
    /循环|环/
  );
});

H.test("mutex, idempotency, atomic rollback on save failure, and deleted-chat guard", async () => {
  let releaseFirst;
  let calls = 0;
  const ctx = await setupEnv(async (_url, init) => {
    calls++;
    if (calls === 1) {
      await new Promise((res, rej) => {
        releaseFirst = res;
        if (init.signal) {
          init.signal.addEventListener("abort", () => {
            const e = new Error("Aborted");
            e.name = "AbortError";
            rej(e);
          });
        }
      });
    }
    return H.jsonResponse({
      choices: [
        {
          message: {
            content: JSON.stringify({
              candidates: [
                { tempId: "p1", title: "P1", statement: "S1", premises: [] },
                { tempId: "p2", title: "P2", statement: "S2", premises: ["p1"] }
              ]
            })
          }
        }
      ]
    });
  });

  const LH = ctx.LearnHarness;
  const events = [];
  const unsub = LH.knowledge.subscribe((e) => events.push(e));

  const chat1 = makeCompletedTeachChat("chat_mutex", "j1ac");
  await LH.store.saveChat(chat1);

  const p1 = LH.knowledge.extractChat("chat_mutex");
  assert.equal(LH.knowledge.isRunning("chat_mutex"), true);
  // Concurrent extractChat on same chatId must be rejected by mutex
  await assert.rejects(() => LH.knowledge.extractChat("chat_mutex"), /正在提取中/);

  releaseFirst();
  const res1 = await p1;
  assert.equal(res1.length, 2);
  assert.equal(LH.knowledge.isRunning("chat_mutex"), false);
  assert.ok(events.some((e) => e.type === "start" && e.chatId === "chat_mutex"));
  assert.ok(events.some((e) => e.type === "updated" && e.chatId === "chat_mutex"));
  assert.ok(events.some((e) => e.type === "end" && e.chatId === "chat_mutex"));

  // Idempotent repeat extraction on unchanged chat makes 0 extra LLM calls
  const callsBeforeIdem = calls;
  const resRepeat = await LH.knowledge.extractChat("chat_mutex");
  assert.equal(calls, callsBeforeIdem, "idempotent repeat should not invoke LLM");
  assert.equal(resRepeat.length, 2);

  // Atomic rollback: if 2nd saveCandidate fails, 1st candidate is deleted (no half-batch)
  const chatRoll = makeCompletedTeachChat("chat_rollback", "j1ac");
  await LH.store.saveChat(chatRoll);
  const origSaveCand = LH.store.saveCandidate;
  let saveCount = 0;
  LH.store.saveCandidate = async (rec) => {
    saveCount++;
    if (saveCount === 2) throw new Error("Simulated IDB write failure");
    return origSaveCand(rec);
  };
  await assert.rejects(() => LH.knowledge.extractChat("chat_rollback"), /Simulated IDB write failure/);
  assert.equal(LH.store.listCandidates({ chatId: "chat_rollback" }).length, 0, "half-batch must be rolled back");

  // Retry succeeds after restoring saveCandidate
  LH.store.saveCandidate = origSaveCand;
  const retried = await LH.knowledge.extractChat("chat_rollback");
  assert.equal(retried.length, 2);

  // Deleted-chat guard: deleting chat while Stage 1 is in flight prevents writeback and resurrection
  let releaseSlow;
  ctx.fetch = H.fakeFetch(async () => {
    await new Promise((r) => {
      releaseSlow = r;
    });
    return H.jsonResponse({
      choices: [{ message: { content: JSON.stringify({ candidates: [{ tempId: "x", title: "X", statement: "SX" }] }) } }]
    });
  });
  const chatDel = makeCompletedTeachChat("chat_del_race", "j1ac");
  await LH.store.saveChat(chatDel);
  const delPromise = LH.knowledge.extractChat("chat_del_race");
  await LH.store.deleteChat("chat_del_race");
  if (releaseSlow) releaseSlow();
  await assert.rejects(() => delPromise, /已取消|已删除|aborted/);
  assert.equal(LH.store.getChat("chat_del_race"), null, "deleted chat must not be resurrected");
  assert.equal(LH.store.listCandidates({ chatId: "chat_del_race" }).length, 0, "deleted chat must not leave candidates");

  unsub();
});

H.run();

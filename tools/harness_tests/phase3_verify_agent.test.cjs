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
        if (id !== "c-lang") return null;
        return {
          manifest: {
            id: "c-lang",
            meta: { code: "C101", titleZh: "C 语言程序设计", titleEn: "C Programming" },
            overview: { conventionsZh: "遵循 ANSI C / C11 标准。" },
            chapters: [{ key: "ch05", navZh: "第 5 章：指针", navEn: "Ch 5: Pointers" }]
          },
          data: {
            ch05: {
              titleZh: "第五章：指针与数组",
              titleEn: "Chapter 5: Pointers and Arrays",
              sections: [
                {
                  id: "5.1",
                  titleZh: "5.1 指针算术",
                  titleEn: "5.1 Pointer Arithmetic",
                  concepts: [{ type: "rule", labelZh: "指针步长规则", labelEn: "Pointer Stride Rule" }]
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

  const p = LH.store.getActiveProfile();
  await LH.store.saveProfile({
    id: p.id,
    name: "Test",
    baseUrl: "https://api.example.com/v1",
    model: "gpt-test",
    toolMode: o.toolMode || "auto"
  });
  await LH.store.setKey(p.id, "sk-test-123", { remember: true });

  const verifyCalls = [];
  if (o.proxyMode !== undefined) {
    LH.store.isProxyMode = () => Boolean(o.proxyMode);
  }
  if (o.serverHealth !== undefined) {
    LH.store.getServerHealth = () => o.serverHealth;
  }
  if (o.runVerify !== undefined) {
    LH.llm.runVerify = async (req) => {
      verifyCalls.push(req);
      return o.runVerify(req, verifyCalls.length - 1);
    };
  } else if (o.proxyMode) {
    LH.llm.runVerify = async (req) => {
      verifyCalls.push(req);
      return {
        ok: true,
        language: req.language,
        stage: "run",
        exitCode: 0,
        stdout: "verified_ok\n",
        stderr: "",
        timedOut: false,
        truncated: false,
        durationMs: 12
      };
    };
  }

  return { ctx, LH, backend, verifyCalls };
}

H.test("1. prompts.toolsFor is backward compatible by default and appends lh_verify only for teacher/practitioner when enableVerify:true", () => {
  const ctx = H.createContext();
  const LH = H.loadModules(ctx, ["prompts"]);
  const P = LH.prompts;

  assert.equal(Object.keys(P.TOOLS).length, 7);
  assert.ok(P.TOOLS.lh_verify && P.TOOLS.lh_verify.function.name === "lh_verify");
  assert.deepEqual(plain(P.QUESTION_TOOLS), ["lh_pose_probe", "lh_pose_check", "lh_pose_problem"]);

  const names = (role, opts) => P.toolsFor(role, opts).map((t) => t.function.name);

  assert.deepEqual(plain(names("teacher")), ["lh_plan_init", "lh_pose_check", "lh_goal_reached"]);
  assert.deepEqual(plain(names("teacher", {})), ["lh_plan_init", "lh_pose_check", "lh_goal_reached"]);
  assert.deepEqual(plain(names("teacher", { enableVerify: false })), ["lh_plan_init", "lh_pose_check", "lh_goal_reached"]);
  assert.deepEqual(plain(names("practitioner")), ["lh_pose_problem", "lh_conclude_problem"]);
  assert.deepEqual(plain(names("practitioner", { enableVerify: false })), ["lh_pose_problem", "lh_conclude_problem"]);

  assert.deepEqual(plain(names("teacher", { enableVerify: true })), ["lh_plan_init", "lh_pose_check", "lh_goal_reached", "lh_verify"]);
  assert.deepEqual(plain(names("practitioner", { enableVerify: true })), ["lh_pose_problem", "lh_conclude_problem", "lh_verify"]);
  assert.deepEqual(plain(names("prober", { enableVerify: true })), ["lh_pose_probe", "lh_probe_done"]);
  assert.deepEqual(plain(names("side", { enableVerify: true })), []);
  assert.deepEqual(plain(names("extractor", { enableVerify: true })), []);
});

H.test("2. composeSystem injects verify guidelines only for teacher/practitioner when enableVerify:true", () => {
  const ctx = H.createContext();
  const LH = H.loadModules(ctx, ["prompts"]);
  const P = LH.prompts;

  const tOff = P.composeSystem("teacher", { lang: "zh" });
  assert.ok(!tOff.includes("lh_verify"));

  const tOn = P.composeSystem("teacher", { lang: "zh", enableVerify: true, availableLanguages: ["c", "python"] });
  assert.ok(tOn.includes("[复算沙盒（lh_verify）使用规范]"));
  assert.ok(tOn.includes("c, python"));
  assert.ok(tOn.includes("最多调用 2 次"));

  const prOn = P.composeSystem("practitioner", { lang: "zh", enableVerify: true, availableLanguages: ["cpp"] });
  assert.ok(prOn.includes("[复算沙盒（lh_verify）使用规范]"));
  assert.ok(prOn.includes("cpp"));

  for (const r of ["prober", "side", "extractor"]) {
    const sys = P.composeSystem(r, { lang: "zh", enableVerify: true, availableLanguages: ["c", "python"] });
    assert.ok(!sys.includes("[复算沙盒（lh_verify）使用规范]"), `${r} must not receive verify instructions`);
  }
});

H.test("3. validateToolCall('lh_verify') checks fields, preserves code/stdin whitespace, and filters availableLanguages", () => {
  const ctx = H.createContext();
  const LH = H.loadModules(ctx, ["prompts"]);
  const P = LH.prompts;

  const pyCode = "def f():\n    return 42\n\nprint(f())\n";
  const rawStdin = "  10 20\n";
  const okRes = P.validateToolCall("lh_verify", {
    language: " python ",
    purpose: "  验证函数返回值  ",
    code: pyCode,
    stdin: rawStdin
  });
  assert.equal(okRes.ok, true);
  assert.equal(okRes.value.language, "python");
  assert.equal(okRes.value.purpose, "验证函数返回值");
  assert.equal(okRes.value.code, pyCode, "code indentation and trailing newline must be preserved");
  assert.equal(okRes.value.stdin, rawStdin, "stdin whitespace and newline must be preserved");

  const defaultStdin = P.validateToolCall("lh_verify", {
    language: "c",
    purpose: "check",
    code: "int main(void){return 0;}"
  });
  assert.equal(defaultStdin.ok, true);
  assert.equal(defaultStdin.value.stdin, "");

  // Invalid language / empty code / oversized code & stdin
  assert.equal(P.validateToolCall("lh_verify", { language: "rust", purpose: "x", code: "fn main(){}" }).ok, false);
  assert.equal(P.validateToolCall("lh_verify", { language: "c", purpose: "  ", code: "int main(){}" }).ok, false);
  assert.equal(P.validateToolCall("lh_verify", { language: "c", purpose: "x", code: "   \n  " }).ok, false);
  assert.equal(P.validateToolCall("lh_verify", { language: "c", purpose: "x", code: "a".repeat(64001) }).ok, false);
  assert.equal(P.validateToolCall("lh_verify", { language: "c", purpose: "x", code: "int main(){}", stdin: 123 }).ok, false);
  assert.equal(P.validateToolCall("lh_verify", { language: "c", purpose: "x", code: "int main(){}", stdin: "a".repeat(16001) }).ok, false);

  // availableLanguages filtering (Array and Set)
  const availArr = P.validateToolCall(
    "lh_verify",
    { language: "cpp", purpose: "test", code: "int main(){}" },
    { availableLanguages: ["c", "python"] }
  );
  assert.equal(availArr.ok, false);
  assert.equal(availArr.error, "Toolchain for 'cpp' is not available on this host");

  const availSet = P.validateToolCall(
    "lh_verify",
    { language: "c", purpose: "test", code: "int main(){}" },
    { availableLanguages: new Set(["python"]) }
  );
  assert.equal(availSet.ok, false);
  assert.equal(availSet.error, "Toolchain for 'c' is not available on this host");

  // Role check
  assert.equal(
    P.validateToolCall("lh_verify", { language: "c", purpose: "test", code: "int main(){}" }, { role: "prober" }).ok,
    false
  );
  assert.equal(
    P.validateToolCall("lh_verify", { language: "c", purpose: "test", code: "int main(){}" }, { role: "teacher" }).ok,
    true
  );
});

H.test("4. getVerifyCapabilities dynamically inspects proxy mode, sandbox.enabled, toolchains, and LH.llm.runVerify", async () => {
  // Default (non-proxy)
  const env1 = await setupEnv({});
  assert.deepEqual(plain(env1.LH.agent.getVerifyCapabilities()), { enableVerify: false, availableLanguages: [] });

  // Proxy mode but sandbox disabled
  const env2 = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: false, toolchains: { c: true, cpp: true, python: true, sympy: true } } }
  });
  assert.deepEqual(plain(env2.LH.agent.getVerifyCapabilities()), { enableVerify: false, availableLanguages: [] });

  // Proxy + sandbox enabled + partial toolchains (sympy is not added as language)
  const env3 = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, cpp: false, python: true, sympy: true } } }
  });
  assert.deepEqual(plain(env3.LH.agent.getVerifyCapabilities()), { enableVerify: true, availableLanguages: ["c", "python"] });

  // Proxy + sandbox enabled but no toolchains available
  const env4 = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: false, cpp: false, python: false, sympy: false } } }
  });
  assert.deepEqual(plain(env4.LH.agent.getVerifyCapabilities()), { enableVerify: false, availableLanguages: [] });
});

H.test("5. Sandbox disabled or non-proxy mode rejects lh_verify with 'tool lh_verify is not available' and retries cleanly", async () => {
  const { ctx, LH } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: false, toolchains: { c: true, cpp: true, python: true } } }
  });

  const fake = H.fakeFetch((_url, _init, body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "done_1", name: "lh_probe_done", arguments: { concreteGoal: "指针", held: [], edge: ["步长"] } }]
        })
      );
    }
    if (idx === 1) {
      // Teacher tools must NOT include lh_verify when sandbox is disabled
      const toolNames = (body.tools || []).map((t) => t.function.name);
      assert.equal(toolNames.includes("lh_verify"), false);
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            { id: "bad_v", name: "lh_verify", arguments: { language: "c", purpose: "test", code: "int main(){return 0;}" } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          { id: "p1", name: "lh_plan_init", arguments: { goalTitle: "指针", nodes: [{ id: "n1", title: "地址", deps: [] }, { id: "n2", title: "步长", deps: ["n1"] }] } },
          { id: "chk1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "c-lang", chapterKey: "ch05", goal: "指针" });
  assert.equal(fake.calls.length, 3);
  assert.equal(chat.status, "idle");
  assert.equal(chat.pending.toolCallId, "chk1");
  const errTool = chat.messages.find((m) => m.role === "tool" && m.toolCallId === "bad_v");
  assert.ok(errTool);
  assert.equal(errTool.display, "hidden");
  assert.ok(errTool.content.includes("tool lh_verify is not available"));
  assertAllRequestsPaired(fake);
});

H.test("6. Teacher happy path: probe_done -> plan_init -> lh_verify (C & Python) -> pose_check (5 calls exceeds base 4 without loop_limit)", async () => {
  const { ctx, LH, verifyCalls } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, cpp: false, python: true, sympy: true } } },
    runVerify: (req, idx) => {
      if (idx === 0) {
        return {
          ok: true,
          language: req.language,
          stage: "run",
          exitCode: 0,
          stdout: "sizeof=4 diff=12\n",
          stderr: "",
          timedOut: false,
          truncated: false,
          durationMs: 41
        };
      }
      return {
        ok: true,
        language: req.language,
        stage: "run",
        exitCode: 0,
        stdout: "3\n",
        stderr: "",
        timedOut: false,
        truncated: false,
        durationMs: 18
      };
    }
  });

  const fake = H.fakeFetch((_url, _init, body, idx) => {
    if (idx === 0) {
      // Prober must NOT have lh_verify
      const toolNames = (body.tools || []).map((t) => t.function.name);
      assert.equal(toolNames.includes("lh_verify"), false);
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "done_1", name: "lh_probe_done", arguments: { concreteGoal: "指针步长", held: ["数组"], edge: ["指针算术"] } }]
        })
      );
    }
    if (idx === 1) {
      const toolNames = (body.tools || []).map((t) => t.function.name);
      assert.equal(toolNames.includes("lh_verify"), true);
      assert.ok(body.messages[0].content.includes("[复算沙盒（lh_verify）使用规范]"));
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            { id: "plan_1", name: "lh_plan_init", arguments: { goalTitle: "指针步长", nodes: [{ id: "n1", title: "地址差", deps: [] }, { id: "n2", title: "步长", deps: ["n1"] }] } }
          ]
        })
      );
    }
    if (idx === 2) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "v_c",
              name: "lh_verify",
              arguments: {
                language: "c",
                purpose: "验证 int 指针加 3 的字节偏移",
                code: "#include <stdio.h>\nint main(void){int a[5]; printf(\"sizeof=%zu diff=%td\\n\", sizeof(int), (char*)(a+3)-(char*)a); return 0;}"
              }
            }
          ]
        })
      );
    }
    if (idx === 3) {
      // Model should see real stdout from v_c in wire messages
      const vToolMsg = body.messages.find((m) => m.role === "tool" && m.tool_call_id === "v_c");
      assert.ok(vToolMsg && vToolMsg.content.includes("sizeof=4 diff=12"));
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "v_py",
              name: "lh_verify",
              arguments: {
                language: "python",
                purpose: "验证偏移量与元素个数关系",
                code: "print(12 // 4)\n"
              }
            }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        content: "实测显示 `sizeof(int)=4` 字节，`a+3` 与 `a` 相差 12 字节。",
        toolCalls: [
          { id: "chk_1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "p+k 偏移 k*sizeof(*p) 字节", format: "predict", prompt: "若 int 占 4 字节，p+3 地址增加多少字节？" } }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "c-lang", chapterKey: "ch05", goal: "指针步长" });
  assert.equal(fake.calls.length, 5, "5 model calls (probe_done + plan_init + 2 lh_verify + pose_check) must succeed");
  assert.equal(verifyCalls.length, 2);
  assert.equal(chat.status, "idle");
  assert.equal(chat.pending.toolCallId, "chk_1");

  const verifyMsgs = chat.messages.filter((m) => m.role === "tool" && m.display === "verify");
  assert.equal(verifyMsgs.length, 2);
  assert.equal(verifyMsgs[0].verify.language, "c");
  assert.equal(verifyMsgs[0].verify.purpose, "验证 int 指针加 3 的字节偏移");
  assert.equal(verifyMsgs[0].verify.ok, true);
  assert.equal(verifyMsgs[0].verify.exitCode, 0);
  assert.equal(verifyMsgs[0].verify.stdout, "sizeof=4 diff=12\n");
  assert.equal(verifyMsgs[0].verify.durationMs, 41);
  assert.equal(verifyMsgs[1].verify.language, "python");
  assert.equal(verifyMsgs[1].verify.stdout, "3\n");
  assertAllRequestsPaired(fake);
});

H.test("7. Practitioner verifies calculation via lh_verify before posing problem; hidden solution stays secret", async () => {
  const { ctx, LH, verifyCalls } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, cpp: true, python: true, sympy: true } } },
    runVerify: () => ({
      ok: true,
      language: "python",
      stage: "run",
      exitCode: 0,
      stdout: "x = 7\n",
      stderr: "",
      timedOut: false,
      truncated: false,
      durationMs: 15
    })
  });

  const fake = H.fakeFetch((_url, _init, body, idx) => {
    if (idx === 0) {
      const toolNames = (body.tools || []).map((t) => t.function.name);
      assert.equal(toolNames.includes("lh_verify"), true);
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            {
              id: "v_prac",
              name: "lh_verify",
              arguments: {
                language: "python",
                purpose: "验算同余方程解",
                code: "print('x =', [x for x in range(11) if (3*x) % 11 == 10][0])\n"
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
            id: "prob_1",
            name: "lh_pose_problem",
            arguments: {
              title: "线性同余",
              type: "calc",
              statement: "求 3x ≡ 10 (mod 11) 的最小非负整数解",
              solution: "SECRET_PRACTICE_SOLUTION_7"
            }
          }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startPractice({ courseId: "c-lang", goal: "模运算" });
  assert.equal(verifyCalls.length, 1);
  assert.equal(chat.pending.kind, "problem");
  assert.equal(chat.pending.payload.solution, undefined);
  assert.equal(chat.pending.solution, "SECRET_PRACTICE_SOLUTION_7");
  const vMsg = chat.messages.find((m) => m.display === "verify");
  assert.ok(vMsg && vMsg.verify.stdout === "x = 7\n");
  assertAllRequestsPaired(fake);
});

H.test("8. Per-turn lh_verify limit (2): 3rd call returns hidden limit error and continues turn without calling runVerify", async () => {
  const { ctx, LH, verifyCalls } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, cpp: true, python: true } } }
  });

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
            { id: "v1", name: "lh_verify", arguments: { language: "python", purpose: "p1", code: "print(1)" } },
            { id: "v2", name: "lh_verify", arguments: { language: "python", purpose: "p2", code: "print(2)" } },
            { id: "v3", name: "lh_verify", arguments: { language: "python", purpose: "p3", code: "print(3)" } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "c1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "c-lang", goal: "G" });
  assert.equal(verifyCalls.length, 2, "runVerify must only be invoked twice per turn");
  assert.equal(chat.status, "idle");
  assert.equal(chat.pending.toolCallId, "c1");

  const v3Msg = chat.messages.find((m) => m.role === "tool" && m.toolCallId === "v3");
  assert.ok(v3Msg);
  assert.equal(v3Msg.display, "hidden");
  assert.ok(v3Msg.content.includes("lh_verify limit (2 per turn) reached"));
  assertAllRequestsPaired(fake);
});

H.test("9. Sandbox error / compile error / timeout never crashes turn and leaves tool_calls paired", async () => {
  // Case A: runVerify throws transport/runtime error
  const { ctx, LH } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, python: true } } },
    runVerify: (_req, idx) => {
      if (idx === 0) {
        throw new Error("Sandbox daemon unreachable");
      }
      return {
        ok: false,
        language: "c",
        stage: "compile",
        exitCode: 1,
        stdout: "",
        stderr: "main.c:1:1: error: expected ';'",
        timedOut: false,
        truncated: false,
        durationMs: 25
      };
    }
  });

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
            { id: "v_throw", name: "lh_verify", arguments: { language: "python", purpose: "check", code: "print(1)" } }
          ]
        })
      );
    }
    if (idx === 2) {
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [
            { id: "v_compile", name: "lh_verify", arguments: { language: "c", purpose: "compile check", code: "int main(){return 0}" } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "chk1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "c-lang", goal: "G" });
  assert.equal(chat.status, "idle");
  assert.equal(chat.pending.toolCallId, "chk1");

  const mThrow = chat.messages.find((m) => m.toolCallId === "v_throw");
  assert.equal(mThrow.display, "verify");
  assert.equal(mThrow.verify.ok, false);
  assert.equal(mThrow.verify.stage, "error");
  assert.equal(mThrow.verify.exitCode, null);
  assert.ok(mThrow.verify.stderr.includes("Sandbox daemon unreachable"));

  const mCompile = chat.messages.find((m) => m.toolCallId === "v_compile");
  assert.equal(mCompile.display, "verify");
  assert.equal(mCompile.verify.ok, false);
  assert.equal(mCompile.verify.stage, "compile");
  assert.equal(mCompile.verify.exitCode, 1);
  assertAllRequestsPaired(fake);
});

H.test("10. Unavailable toolchain in validateToolCall triggers automatic retry in agent loop", async () => {
  const { ctx, LH, verifyCalls } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: false, cpp: false, python: true } } }
  });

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
            { id: "v_cpp", name: "lh_verify", arguments: { language: "cpp", purpose: "check", code: "int main(){return 0;}" } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          { id: "v_py", name: "lh_verify", arguments: { language: "python", purpose: "check", code: "print(42)" } },
          { id: "chk1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "c-lang", goal: "G" });
  assert.equal(verifyCalls.length, 1);
  assert.equal(verifyCalls[0].language, "python");
  const cppErr = chat.messages.find((m) => m.toolCallId === "v_cpp");
  assert.equal(cppErr.display, "hidden");
  assert.ok(cppErr.content.includes("Toolchain for 'cpp' is not available on this host"));
  assert.equal(chat.pending.toolCallId, "chk1");
  assertAllRequestsPaired(fake);
});

H.test("11. XML fallback mode supports <lh_tool name='lh_verify'> end-to-end", async () => {
  const { ctx, LH, verifyCalls } = await setupEnv({
    toolMode: "xml",
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, cpp: false, python: true } } },
    runVerify: () => ({
      ok: true,
      language: "python",
      stage: "run",
      exitCode: 0,
      stdout: "256\n",
      stderr: "",
      timedOut: false,
      truncated: false,
      durationMs: 9
    })
  });

  const fake = H.fakeFetch((_url, _init, body, idx) => {
    if (idx === 0) {
      assert.ok(body.messages[0].content.includes("lh_verify"));
      return H.sseResponse(
        H.assistantSse({
          content: '<lh_tool name="lh_verify">{"language":"python","purpose":"算 2**8","code":"print(2**8)"}</lh_tool>'
        })
      );
    }
    const userMsgs = body.messages.filter((m) => m.role === "user").map((m) => m.content).join("\n");
    assert.ok(userMsgs.includes("[工具结果 lh_verify]"));
    assert.ok(userMsgs.includes("256"));
    return H.sseResponse(
      H.assistantSse({
        content: '<lh_tool name="lh_pose_problem">{"title":"幂运算","type":"calc","statement":"2^8=?","solution":"256"}</lh_tool>'
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startPractice({ courseId: "c-lang", goal: "幂运算" });
  assert.equal(verifyCalls.length, 1);
  assert.equal(chat.pending.kind, "problem");
  assert.equal(chat.messages.filter((m) => m.display === "verify").length, 1);
});

H.test("12. Compaction preserves concise verify results, strips large verify.code & hidden solution, and buildWireMessages stays paired", async () => {
  const { ctx, LH } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, python: true } } }
  });
  await LH.store.updateSettings({ contextBudget: 420 });

  const chat = await LH.store.createChat({ courseId: "c-lang", kind: "practice", goal: "Verify Compaction" });
  const hugeCode = "/* HUGE_VERIFY_CODE_MARKER */\n" + "int x = 0;\n".repeat(120);
  const pad = "已知步骤与讨论内容。".repeat(12);
  chat.messages.push({ id: "k0", role: "user", content: "KICKOFF", display: "kickoff", createdAt: 1 });
  chat.messages.push({
    id: "a0",
    role: "assistant",
    content: "Let me verify " + pad,
    toolCalls: [
      { id: "v0", name: "lh_verify", arguments: { language: "c", purpose: "检查溢出行为", code: hugeCode, stdin: "SECRET_STDIN" } }
    ],
    createdAt: 2
  });
  chat.messages.push({
    id: "t0",
    role: "tool",
    toolCallId: "v0",
    toolName: "lh_verify",
    display: "verify",
    content: JSON.stringify({ ok: true, stage: "run", exitCode: 0, stdout: "OVERFLOW_OUTPUT_42\n", stderr: "", timedOut: false, truncated: false }),
    verify: {
      purpose: "检查溢出行为",
      language: "c",
      code: hugeCode,
      ok: true,
      stage: "run",
      exitCode: 0,
      stdout: "OVERFLOW_OUTPUT_42\n",
      stderr: "",
      timedOut: false,
      truncated: false,
      durationMs: 10
    },
    createdAt: 3
  });
  // Protected tail >= 8 messages with unrevealed pending solution
  for (let i = 1; i <= 5; i++) {
    chat.messages.push({
      id: `a${i}`,
      role: "assistant",
      content: `Step ${i}`,
      toolCalls: [
        {
          id: `p${i}`,
          name: "lh_pose_problem",
          arguments: { title: `T${i}`, type: "mcq", statement: `S${i}`, options: ["A", "B"], correctIndex: 1, solution: `UNREVEALED_SOL_${i}` }
        }
      ],
      createdAt: 10 + i * 2
    });
    if (i < 5) {
      chat.messages.push({ id: `t${i}`, role: "tool", toolCallId: `p${i}`, toolName: "lh_pose_problem", content: `ans${i}`, display: "answer", createdAt: 11 + i * 2 });
    }
  }
  chat.pending = {
    kind: "problem",
    toolCallId: "p5",
    toolName: "lh_pose_problem",
    payload: { title: "T5", type: "mcq", statement: "S5", options: ["A", "B"] },
    correctIndex: 1,
    solution: "UNREVEALED_SOL_5",
    answeredOnce: false,
    askedAt: 20
  };
  await LH.store.saveChat(chat);

  // Verify buildWireMessages keeps v0 paired under normal budget before compaction
  await LH.store.updateSettings({ contextBudget: 16000 });
  const fullWire = LH.agent.buildWireMessages(chat, "practitioner");
  assertPaired(fullWire.slice(0, -1));
  assert.ok(fullWire.some((m) => m.role === "tool" && m.tool_call_id === "v0"));

  // Now shrink budget so sync budget trimming and async summary compaction trigger; pairing still holds
  await LH.store.updateSettings({ contextBudget: 420 });
  const syncWire = LH.agent.buildWireMessages(chat, "practitioner");
  assertPaired(syncWire.slice(0, -1));

  let summaryBody = null;
  const fake = H.fakeFetch((_url, _init, body, idx) => {
    if (idx === 0) {
      summaryBody = body;
      return H.sseResponse(H.assistantSse({ content: "已完成溢出复算验证。" }));
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "conc_1", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "Good", recallCue: "Cue" } }]
      })
    );
  });
  ctx.fetch = fake;

  await LH.agent.submitAnswer(chat.id, { selectedIndex: 1, confidence: 90, action: "answer" });
  assert.ok(summaryBody, "compaction request must fire");
  const summaryInput = JSON.stringify(summaryBody.messages);
  assert.ok(summaryInput.includes("OVERFLOW_OUTPUT_42"), "compaction must preserve concise verify output");
  assert.ok(summaryInput.includes("检查溢出行为"), "compaction must preserve verify purpose");
  assert.equal(summaryInput.includes("HUGE_VERIFY_CODE_MARKER"), false, "compaction must NOT include huge verify.code");
  assert.equal(summaryInput.includes("UNREVEALED_SOL"), false, "compaction must NOT leak hidden solution");
  assert.equal(summaryInput.includes("correctIndex"), false, "compaction must NOT leak correctIndex");
});

H.test("13. Abort during in-flight lh_verify settles tool calls cleanly without corrupting pairing", async () => {
  const { ctx, LH } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, python: true } } },
    runVerify: (req) =>
      new Promise((_resolve, reject) => {
        req.signal.addEventListener("abort", () => {
          const err = new Error("Aborted");
          err.name = "AbortError";
          reject(err);
        });
      })
  });

  ctx.fetch = H.fakeFetch((_url, _init, _body, idx) => {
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
          { id: "v_abort", name: "lh_verify", arguments: { language: "python", purpose: "slow", code: "while True: pass" } }
        ]
      })
    );
  });

  let chatId = null;
  const unsub = LH.agent.subscribe((ev) => {
    if (ev && ev.chatId) chatId = ev.chatId;
  });
  const p = LH.agent.startTeach({ courseId: "c-lang", goal: "G" });
  await new Promise((r) => setTimeout(r, 20));
  assert.ok(chatId);
  LH.agent.abort(chatId);
  const chat = await p;
  unsub();

  assert.equal(chat.status, "idle");
  assert.equal(LH.agent.isRunning(chat.id), false);
  const wire = LH.agent.buildWireMessages(chat, "teacher");
  assertPaired(wire);
});

H.test("14. previousOutcome after intermediate lh_verify still preserves learner answer confidence and updates node to held", async () => {
  const { ctx, LH } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, python: true } } }
  });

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
            { id: "chk1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S1", format: "free", prompt: "Q1?" } }
          ]
        })
      );
    }
    if (idx === 2) {
      // Teacher runs lh_verify before judging previousOutcome on next call
      return H.sseResponse(
        H.assistantSse({
          toolCalls: [{ id: "v_mid", name: "lh_verify", arguments: { language: "python", purpose: "verify", code: "print(1)" } }]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          { id: "chk2", name: "lh_pose_check", arguments: { nodeId: "n2", stepClaim: "S2", format: "free", prompt: "Q2?", previousOutcome: "pass" } }
        ]
      })
    );
  });
  ctx.fetch = fake;

  const chat = await LH.agent.startTeach({ courseId: "c-lang", goal: "G" });
  const after = await LH.agent.submitAnswer(chat.id, { answer: "My reasoned answer", confidence: 88, action: "answer" });
  assert.equal(after.outcomes.length, 1);
  assert.equal(after.outcomes[0].nodeId, "n1");
  assert.equal(after.outcomes[0].confidence, 88);
  assert.equal(LH.agent.deriveNodeStatus(after).n1, "held");
  assertAllRequestsPaired(fake);
});

H.test("15. [P1-3 & P1-4] Same-message [question, lh_verify] aborted in sandbox pairs both tools, rolls back acceptedQuestions, and retry() continues", async () => {
  const { ctx, LH } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, python: true } } },
    runVerify: (req) =>
      new Promise((_resolve, reject) => {
        req.signal.addEventListener("abort", () => {
          const err = new Error("Aborted");
          err.name = "AbortError";
          reject(err);
        });
      })
  });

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
            { id: "chk_abort", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } },
            { id: "v_abort", name: "lh_verify", arguments: { language: "python", purpose: "slow", code: "while True: pass" } }
          ]
        })
      );
    }
    return H.sseResponse(
      H.assistantSse({
        toolCalls: [
          { id: "chk_next", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S2", format: "free", prompt: "Q2?" } }
        ]
      })
    );
  });
  ctx.fetch = fake;

  let chatId = null;
  const unsub = LH.agent.subscribe((ev) => {
    if (ev && ev.chatId) chatId = ev.chatId;
  });
  const p = LH.agent.startTeach({ courseId: "c-lang", goal: "G" });
  await new Promise((r) => setTimeout(r, 20));
  assert.ok(chatId);
  LH.agent.abort(chatId);
  const chat = await p;
  unsub();

  assert.equal(chat.status, "idle");
  assert.equal(chat.pending, null);
  assert.equal((chat.acceptedQuestions || []).some((q) => q && q.toolCallId === "chk_abort"), false, "aborted question must be rolled back from acceptedQuestions");

  const tChk = chat.messages.find((m) => m.role === "tool" && m.toolCallId === "chk_abort");
  const tVer = chat.messages.find((m) => m.role === "tool" && m.toolCallId === "v_abort");
  assert.ok(tChk && tChk.display === "hidden" && tChk.content.includes("Turn aborted before question was posed"), "uncommitted question toolCall must receive hidden error reply");
  assert.ok(tVer && tVer.display === "hidden" && tVer.content.includes("Sandbox execution aborted"));
  assertPaired(LH.agent.buildWireMessages(chat, "teacher"));

  const retried = await LH.agent.retry(chat.id);
  assert.equal(retried.status, "idle");
  assert.equal(retried.pending && retried.pending.toolCallId, "chk_next");
  assertAllRequestsPaired(fake);
});

H.test("16. [P1-5] recoverStaleChats settles partially replied trailing tool batches idempotently", async () => {
  const { LH, verifyCalls } = await setupEnv({
    proxyMode: true,
    serverHealth: { connected: true, sandbox: { enabled: true, toolchains: { c: true, python: true } } }
  });

  // Case A: plan_init already replied, lh_verify + lh_pose_check unsettled, status="idle"
  const chatA = await LH.store.createChat({ courseId: "c-lang", kind: "teach", goal: "Partial Batch A" });
  chatA.phase = "teach";
  chatA.status = "idle";
  chatA.plan = { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] };
  chatA.messages.push(
    { id: "k1", role: "user", content: "G", display: "kickoff", createdAt: 1 },
    {
      id: "a1",
      role: "assistant",
      agentRole: "teacher",
      content: "",
      toolCalls: [
        { id: "tc_plan", name: "lh_plan_init", arguments: { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] } },
        { id: "tc_ver", name: "lh_verify", arguments: { language: "python", purpose: "calc", code: "print(7)" } },
        { id: "tc_chk", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }
      ],
      createdAt: 2
    },
    {
      id: "t_plan",
      role: "tool",
      toolCallId: "tc_plan",
      toolName: "lh_plan_init",
      content: JSON.stringify({ ok: true, nodeCount: 2 }),
      display: "hidden",
      createdAt: 3
    }
  );
  await LH.store.saveChat(chatA);

  const recovered1 = await LH.agent.recoverStaleChats();
  assert.equal(recovered1.length, 1);
  assert.equal(verifyCalls.length, 1);
  const gotA = LH.store.getChat(chatA.id);
  assert.equal(gotA.status, "idle");
  assert.equal(gotA.pending && gotA.pending.toolCallId, "tc_chk");
  assert.equal(gotA.messages.filter((m) => m.role === "tool" && m.toolCallId === "tc_plan").length, 1, "already-replied tool must not be duplicated");
  assert.equal(gotA.messages.filter((m) => m.role === "tool" && m.toolCallId === "tc_ver").length, 1);

  // Idempotent on second run when tc_chk is pending
  const recovered2 = await LH.agent.recoverStaleChats();
  assert.equal(recovered2.length, 0);
  assert.equal(verifyCalls.length, 1);

  // Case B: partial batch ending with unsettled lh_verify only (no question) sets interrupted error for retry
  const chatB = await LH.store.createChat({ courseId: "c-lang", kind: "teach", goal: "Partial Batch B" });
  chatB.phase = "teach";
  chatB.status = "idle";
  chatB.messages.push(
    { id: "k2", role: "user", content: "G", display: "kickoff", createdAt: 1 },
    {
      id: "a2",
      role: "assistant",
      agentRole: "teacher",
      content: "",
      toolCalls: [
        { id: "tc_plan2", name: "lh_plan_init", arguments: { goalTitle: "G", nodes: [{ id: "n1", title: "A", deps: [] }, { id: "n2", title: "B", deps: ["n1"] }] } },
        { id: "tc_ver2", name: "lh_verify", arguments: { language: "python", purpose: "calc2", code: "print(8)" } }
      ],
      createdAt: 2
    },
    {
      id: "t_plan2",
      role: "tool",
      toolCallId: "tc_plan2",
      toolName: "lh_plan_init",
      content: JSON.stringify({ ok: true, nodeCount: 2 }),
      display: "hidden",
      createdAt: 3
    }
  );
  await LH.store.saveChat(chatB);

  const recoveredB = await LH.agent.recoverStaleChats();
  assert.equal(recoveredB.length, 1);
  const gotB = LH.store.getChat(chatB.id);
  assert.equal(gotB.status, "error");
  assert.equal(gotB.lastError && gotB.lastError.kind, "interrupted");
  assertPaired(LH.agent.buildWireMessages(gotB, "teacher"));
});

H.run();

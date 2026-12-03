"use strict";
const H = require("./_load.cjs");
const assert = H.assert;

function plain(v) {
  return JSON.parse(JSON.stringify(v));
}

function deepEqual(a, b) {
  assert.deepEqual(plain(a), b);
}

function makeCtx(extra) {
  const ctx = H.createContext(extra);
  const LH = H.loadModules(ctx, ["llm"]);
  return { ctx, LH, llm: LH.llm };
}

const SAMPLE_TOOLS = [
  {
    type: "function",
    function: {
      name: "lh_pose_check",
      description: "Pose a comprehension check question",
      parameters: {
        type: "object",
        properties: {
          nodeId: { type: "string" },
          prompt: { type: "string" }
        },
        required: ["nodeId", "prompt"]
      }
    }
  }
];

/* 1. resolveUrls */
H.test("resolveUrls: bare deepseek domain", () => {
  const { llm } = makeCtx();
  deepEqual(llm.resolveUrls("https://api.deepseek.com"), {
    chatUrl: "https://api.deepseek.com/v1/chat/completions",
    modelsUrl: "https://api.deepseek.com/v1/models"
  });
});

H.test("resolveUrls: trailing slash", () => {
  const { llm } = makeCtx();
  deepEqual(llm.resolveUrls("https://api.deepseek.com/"), {
    chatUrl: "https://api.deepseek.com/v1/chat/completions",
    modelsUrl: "https://api.deepseek.com/v1/models"
  });
});

H.test("resolveUrls: /v1 suffix", () => {
  const { llm } = makeCtx();
  deepEqual(llm.resolveUrls("https://api.deepseek.com/v1"), {
    chatUrl: "https://api.deepseek.com/v1/chat/completions",
    modelsUrl: "https://api.deepseek.com/v1/models"
  });
});

H.test("resolveUrls: dashscope /compatible-mode/v1", () => {
  const { llm } = makeCtx();
  deepEqual(llm.resolveUrls("https://dashscope.aliyuncs.com/compatible-mode/v1"), {
    chatUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
    modelsUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1/models"
  });
});

H.test("resolveUrls: zhipu /api/paas/v4", () => {
  const { llm } = makeCtx();
  deepEqual(llm.resolveUrls("https://open.bigmodel.cn/api/paas/v4"), {
    chatUrl: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
    modelsUrl: "https://open.bigmodel.cn/api/paas/v4/models"
  });
});

H.test("resolveUrls: volcengine /api/v3", () => {
  const { llm } = makeCtx();
  deepEqual(llm.resolveUrls("https://ark.cn-beijing.volces.com/api/v3"), {
    chatUrl: "https://ark.cn-beijing.volces.com/api/v3/chat/completions",
    modelsUrl: "https://ark.cn-beijing.volces.com/api/v3/models"
  });
});

H.test("resolveUrls: local ollama http://127.0.0.1:11434/v1", () => {
  const { llm } = makeCtx();
  deepEqual(llm.resolveUrls("http://127.0.0.1:11434/v1"), {
    chatUrl: "http://127.0.0.1:11434/v1/chat/completions",
    modelsUrl: "http://127.0.0.1:11434/v1/models"
  });
});

H.test("resolveUrls: full /chat/completions URL", () => {
  const { llm } = makeCtx();
  deepEqual(llm.resolveUrls("https://relay.example.com/custom/v2/chat/completions"), {
    chatUrl: "https://relay.example.com/custom/v2/chat/completions",
    modelsUrl: "https://relay.example.com/custom/v2/models"
  });
});

H.test("resolveUrls: rawEndpoint true", () => {
  const { llm } = makeCtx();
  const r = llm.resolveUrls("https://relay.example.com/my-endpoint", { rawEndpoint: true });
  assert.equal(r.chatUrl, "https://relay.example.com/my-endpoint");
});

/* 2. SSE streaming */
H.test("SSE: 1-byte chunks with Chinese and emoji reassemble exactly", async () => {
  const { llm } = makeCtx();
  const target = "你好世界！🚀✨ 测试多字节UTF-8";
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse(
      [
        { choices: [{ index: 0, delta: { content: "你好世界！" } }] },
        { choices: [{ index: 0, delta: { content: "🚀✨ " } }] },
        { choices: [{ index: 0, delta: { content: "测试多字节UTF-8" }, finish_reason: "stop" }] }
      ],
      { chunkSize: 1 }
    )
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl
  });
  assert.equal(res.content, target);
  assert.equal(res.finishReason, "stop");
});

H.test("SSE: CRLF line endings, comment lines, blank lines, data: without space", async () => {
  const { llm } = makeCtx();
  const enc = new TextEncoder();
  const raw =
    ": keep-alive\r\n" +
    "\r\n" +
    'data:{"choices":[{"index":0,"delta":{"content":"A"}}]}\r\n' +
    ": another comment\r\n" +
    'data: {"choices":[{"index":0,"delta":{"content":"B"},"finish_reason":"stop"}]}\r\n' +
    "data:[DONE]\r\n";
  const fetchImpl = H.fakeFetch(
    () =>
      new Response(enc.encode(raw), {
        status: 200,
        headers: { "content-type": "text/event-stream" }
      })
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl
  });
  assert.equal(res.content, "AB");
});

H.test("SSE: stream ending without [DONE] still completes", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse(
      [{ choices: [{ index: 0, delta: { content: "complete without done" }, finish_reason: "stop" }] }],
      { noDone: true }
    )
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl
  });
  assert.equal(res.content, "complete without done");
});

H.test("SSE: error packet throws LlmError", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse([{ error: { message: "upstream overloaded" } }])
  );
  await assert.rejects(
    () =>
      llm.chat({
        profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
        apiKey: "sk-test",
        messages: [{ role: "user", content: "hi" }],
        fetchImpl
      }),
    (err) => err instanceof llm.LlmError && (err.kind === "server" || err.kind === "bad_request") && /upstream overloaded/.test(err.detail)
  );
});

/* 3. Reasoning & <think> */
H.test("reasoning_content and inline <think> both separated", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse([
      { choices: [{ index: 0, delta: { reasoning_content: "api step 1" } }] },
      { choices: [{ index: 0, delta: { content: "<think>inline step 2</think>\n\nFinal answer." } }] }
    ])
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-reasoner" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl
  });
  assert.equal(res.content, "Final answer.");
  assert.ok(res.reasoning.includes("api step 1"));
  assert.ok(res.reasoning.includes("inline step 2"));
});

H.test("unclosed <think> during streaming is placed into snapshot.reasoning", async () => {
  const { llm } = makeCtx();
  const snapshots = [];
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(enc.encode('data: {"choices":[{"delta":{"content":"<think>thinking"}}]}\n\n'));
      await new Promise((r) => setTimeout(r, 65));
      controller.enqueue(enc.encode('data: {"choices":[{"delta":{"content":" more</think>Visible"}}]}\n\n'));
      controller.enqueue(enc.encode("data: [DONE]\n\n"));
      controller.close();
    }
  });
  const fetchImpl = H.fakeFetch(
    () => new Response(stream, { status: 200, headers: { "content-type": "text/event-stream" } })
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    onDelta: (snap) => snapshots.push(snap),
    fetchImpl
  });
  assert.ok(snapshots.length >= 2);
  assert.equal(snapshots[0].content, "");
  assert.equal(snapshots[0].reasoning, "thinking");
  assert.equal(res.content, "Visible");
  assert.equal(res.reasoning, "thinking more");
});

/* 4. Native tool calls & healJson */
H.test("native tool call with arguments split across 6 deltas", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse([
      { choices: [{ delta: { tool_calls: [{ index: 0, id: "call_1", type: "function", function: { name: "lh_pose_check", arguments: "" } }] } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: '{"nodeId":' } }] } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: '"n1",' } }] } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: '"prompt":' } }] } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: '"What is ' } }] } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: 'a pointer?"' } }] } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: "}" } }] }, finish_reason: "tool_calls" }] }
    ])
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    fetchImpl
  });
  assert.equal(res.toolCalls.length, 1);
  assert.equal(res.toolCalls[0].id, "call_1");
  assert.equal(res.toolCalls[0].name, "lh_pose_check");
  deepEqual(res.toolCalls[0].arguments, { nodeId: "n1", prompt: "What is a pointer?" });
  assert.equal(res.toolCalls[0].parseError, undefined);
});

H.test("two parallel native tool calls", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse(
      H.assistantSse({
        toolCalls: [
          { id: "c1", name: "tool_a", arguments: { x: 1 } },
          { id: "c2", name: "tool_b", arguments: { y: 2 } }
        ]
      })
    )
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    fetchImpl
  });
  assert.equal(res.toolCalls.length, 2);
  assert.equal(res.toolCalls[0].name, "tool_a");
  deepEqual(res.toolCalls[0].arguments, { x: 1 });
  assert.equal(res.toolCalls[1].name, "tool_b");
  deepEqual(res.toolCalls[1].arguments, { y: 2 });
});

H.test("native tool call with missing index falls back to array position", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse([
      { choices: [{ delta: { tool_calls: [{ id: "c_no_idx", type: "function", function: { name: "lh_pose_check", arguments: '{"a":' } }] } }] },
      { choices: [{ delta: { tool_calls: [{ function: { arguments: "42}" } }] }, finish_reason: "tool_calls" }] }
    ])
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    fetchImpl
  });
  assert.equal(res.toolCalls.length, 1);
  assert.equal(res.toolCalls[0].id, "c_no_idx");
  deepEqual(res.toolCalls[0].arguments, { a: 42 });
});

H.test("native tool call with malformed args sets parseError and arguments {}", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse(
      H.assistantSse({
        toolCalls: [{ id: "c_bad", name: "lh_pose_check", arguments: "{not valid json" }]
      })
    )
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    fetchImpl
  });
  assert.equal(res.toolCalls.length, 1);
  deepEqual(res.toolCalls[0].arguments, {});
  assert.equal(res.toolCalls[0].argumentsRaw, "{not valid json");
  assert.ok(typeof res.toolCalls[0].parseError === "string" && res.toolCalls[0].parseError.length > 0);
});

H.test("healJson heals ```json fences, trailing commas, and extracts first balanced object", () => {
  const { llm } = makeCtx();
  deepEqual(llm.healJson('```json\n{"a": 1, "b": [1, 2,],}\n```'), { a: 1, b: [1, 2] });
  deepEqual(llm.healJson('Here it is: {"x": "hi}"} trailing {"y": 2}'), { x: "hi}" });
  assert.throws(() => llm.healJson("completely invalid"));
});

/* 5. XML tool mode */
H.test("xml mode: no tools in body, system has protocol + tool names, history rewritten", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse(H.assistantSse({ content: 'Let us check.<lh_tool name="lh_pose_check">{"nodeId":"n1","prompt":"q1"}</lh_tool>' }))
  );
  const messages = [
    { role: "system", content: "You are a tutor." },
    { role: "user", content: "Teach me." },
    {
      role: "assistant",
      content: "Sure.",
      tool_calls: [{ id: "call_99", type: "function", function: { name: "lh_pose_check", arguments: '{"nodeId":"n0"}' } }]
    },
    { role: "tool", tool_call_id: "call_99", content: "answer=42" }
  ];
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages,
    tools: SAMPLE_TOOLS,
    toolMode: "xml",
    fetchImpl
  });

  const sent = fetchImpl.calls[0].body;
  assert.equal(sent.tools, undefined);
  assert.equal(sent.tool_choice, undefined);
  assert.equal(sent.messages[0].role, "system");
  assert.ok(sent.messages[0].content.includes("lh_pose_check"));
  assert.ok(sent.messages[0].content.includes("<lh_tool"));
  assert.equal(sent.messages[2].role, "assistant");
  assert.equal(sent.messages[2].tool_calls, undefined);
  assert.ok(sent.messages[2].content.includes('<lh_tool name="lh_pose_check">{"nodeId":"n0"}</lh_tool>'));
  assert.equal(sent.messages[3].role, "user");
  assert.ok(sent.messages[3].content.startsWith("[工具结果 lh_pose_check]"));

  assert.equal(res.mode, "xml");
  assert.equal(res.content, "Let us check.");
  assert.equal(res.toolCalls.length, 1);
  assert.match(res.toolCalls[0].id, /^xml_0_/);
  assert.equal(res.toolCalls[0].name, "lh_pose_check");
  deepEqual(res.toolCalls[0].arguments, { nodeId: "n1", prompt: "q1" });
});

H.test("xml mode: unclosed <lh_tool hidden from streaming snapshot", async () => {
  const { llm } = makeCtx();
  const snapshots = [];
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(enc.encode('data: {"choices":[{"delta":{"content":"Visible text\\n<lh_tool name=\\"lh_pose_check\\">{\\"nodeId\\":"}}]}\n\n'));
      await new Promise((r) => setTimeout(r, 65));
      controller.enqueue(enc.encode('data: {"choices":[{"delta":{"content":"\\"n1\\"}</lh_tool>"}}]}\n\n'));
      controller.enqueue(enc.encode("data: [DONE]\n\n"));
      controller.close();
    }
  });
  const fetchImpl = H.fakeFetch(
    () => new Response(stream, { status: 200, headers: { "content-type": "text/event-stream" } })
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    toolMode: "xml",
    onDelta: (s) => snapshots.push(s),
    fetchImpl
  });
  assert.equal(snapshots[0].content, "Visible text");
  assert.equal(res.content, "Visible text");
  assert.equal(res.toolCalls.length, 1);
});

/* 6. Auto fallback */
H.test("auto fallback: 400 mentioning tools retries once in xml mode", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch((url, init, body, idx) => {
    if (idx === 0) {
      return H.jsonResponse({ error: { message: "tools is not supported by this model" } }, 400);
    }
    return H.sseResponse(H.assistantSse({ content: "fallback ok" }));
  });
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    toolMode: "auto",
    fetchImpl
  });
  assert.equal(fetchImpl.calls.length, 2);
  assert.ok(Array.isArray(fetchImpl.calls[0].body.tools));
  assert.equal(fetchImpl.calls[1].body.tools, undefined);
  assert.equal(res.mode, "xml");
  assert.equal(res.content, "fallback ok");
});

H.test("auto fallback: 400 unrelated to tools does NOT retry", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.jsonResponse({ error: { message: "invalid max_tokens value" } }, 400)
  );
  await assert.rejects(
    () =>
      llm.chat({
        profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
        apiKey: "sk-test",
        messages: [{ role: "user", content: "hi" }],
        tools: SAMPLE_TOOLS,
        toolMode: "auto",
        fetchImpl
      }),
    (err) => err instanceof llm.LlmError && err.kind === "bad_request" && err.status === 400
  );
  assert.equal(fetchImpl.calls.length, 1);
});

/* 7. Non-SSE JSON response */
H.test("non-SSE JSON response parsed from choices[0].message", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() =>
    H.jsonResponse({
      choices: [
        {
          index: 0,
          message: {
            role: "assistant",
            content: "Plain JSON reply",
            reasoning_content: "thought",
            tool_calls: [{ id: "tc1", type: "function", function: { name: "lh_pose_check", arguments: '{"nodeId":"n1"}' } }]
          },
          finish_reason: "tool_calls"
        }
      ],
      usage: { prompt_tokens: 10, completion_tokens: 20 }
    })
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    fetchImpl
  });
  assert.equal(res.content, "Plain JSON reply");
  assert.equal(res.reasoning, "thought");
  assert.equal(res.toolCalls.length, 1);
  deepEqual(res.toolCalls[0].arguments, { nodeId: "n1" });
  deepEqual(res.usage, { prompt: 10, completion: 20 });
});

/* 8. Headers & model params */
H.test("Authorization header present with key, absent with empty string, extraHeaders merged", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() => H.sseResponse(H.assistantSse({ content: "ok" })));

  await llm.chat({
    profile: {
      baseUrl: "https://api.deepseek.com",
      model: "deepseek-chat",
      extraHeaders: { "X-Custom": "abc" }
    },
    apiKey: "sk-123",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl
  });
  assert.equal(fetchImpl.calls[0].init.headers.Authorization, "Bearer sk-123");
  assert.equal(fetchImpl.calls[0].init.headers["X-Custom"], "abc");

  await llm.chat({
    profile: { baseUrl: "http://127.0.0.1:11434/v1", model: "llama3" },
    apiKey: "",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl
  });
  assert.equal("Authorization" in fetchImpl.calls[1].init.headers, false);
});

H.test("temperature omitted for reasoning models, kept for chat models, max_tokens sent", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch(() => H.sseResponse(H.assistantSse({ content: "ok" })));

  await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-reasoner", temperature: 0.7, maxTokens: 512 },
    apiKey: "sk-1",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl
  });
  assert.equal(fetchImpl.calls[0].body.temperature, undefined);
  assert.equal(fetchImpl.calls[0].body.max_tokens, 512);

  await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat", temperature: 0.7, maxTokens: 256 },
    apiKey: "sk-1",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl
  });
  assert.equal(fetchImpl.calls[1].body.temperature, 0.7);
  assert.equal(fetchImpl.calls[1].body.max_tokens, 256);
});

/* 9. Error classification */
for (const [status, expectedKind] of [
  [401, "auth"],
  [403, "auth"],
  [404, "not_found"],
  [429, "rate_limit"],
  [500, "server"],
  [422, "bad_request"]
]) {
  H.test(`HTTP ${status} maps to LlmError kind "${expectedKind}"`, async () => {
    const { llm } = makeCtx();
    const fetchImpl = H.fakeFetch(() => H.textResponse("error body", status));
    await assert.rejects(
      () =>
        llm.chat({
          profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
          apiKey: "sk-1",
          messages: [{ role: "user", content: "hi" }],
          fetchImpl
        }),
      (err) => err instanceof llm.LlmError && err.kind === expectedKind && err.status === status
    );
  });
}

H.test("fetch TypeError maps to network error mentioning CORS/跨域 and local/LAN URLs", async () => {
  const { llm } = makeCtx({ location: { protocol: "file:", href: "file:///index.html" } });
  const fetchImpl = H.fakeFetch(() => {
    throw new TypeError("Failed to fetch");
  });
  await assert.rejects(
    () =>
      llm.chat({
        profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
        apiKey: "sk-1",
        messages: [{ role: "user", content: "hi" }],
        fetchImpl
      }),
    (err) =>
      err instanceof llm.LlmError &&
      err.kind === "network" &&
      /CORS|跨域/.test(err.message) &&
      /127\.0\.0\.1:8765/.test(err.message) &&
      /<LAN-IP>:8765/.test(err.message)
  );

  const { llm: lanLlm } = makeCtx({ location: { protocol: "http:", hostname: "192.168.1.50", href: "http://192.168.1.50:8765/" } });
  await assert.rejects(
    () =>
      lanLlm.chat({
        profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
        apiKey: "sk-1",
        messages: [{ role: "user", content: "hi" }],
        fetchImpl
      }),
    (err) =>
      err instanceof lanLlm.LlmError &&
      err.kind === "network" &&
      /127\.0\.0\.1:8765/.test(err.message) &&
      /<LAN-IP>:8765/.test(err.message)
  );
});

H.test("abort mid-stream via AbortController maps to kind aborted", async () => {
  const { llm } = makeCtx();
  const ac = new AbortController();
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    pull(controller) {
      controller.enqueue(enc.encode('data: {"choices":[{"delta":{"content":"part1"}}]}\n\n'));
      ac.abort();
    }
  });
  const fetchImpl = H.fakeFetch(
    () => new Response(stream, { status: 200, headers: { "content-type": "text/event-stream" } })
  );
  await assert.rejects(
    () =>
      llm.chat({
        profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
        apiKey: "sk-1",
        messages: [{ role: "user", content: "hi" }],
        signal: ac.signal,
        fetchImpl
      }),
    (err) => err instanceof llm.LlmError && err.kind === "aborted"
  );
});

/* 10. onDelta throttling */
H.test("onDelta throttled for many tiny chunks and final snapshot delivered", async () => {
  const { llm } = makeCtx();
  const events = Array.from({ length: 40 }, (_, i) => ({
    choices: [{ index: 0, delta: { content: String(i % 10) } }]
  }));
  const snaps = [];
  const fetchImpl = H.fakeFetch(() => H.sseResponse(events, { chunkSize: 1 }));
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-1",
    messages: [{ role: "user", content: "hi" }],
    onDelta: (s) => snaps.push(s),
    fetchImpl
  });
  assert.ok(snaps.length >= 1 && snaps.length < 15, `expected throttled calls, got ${snaps.length}`);
  assert.equal(snaps[snaps.length - 1].content, res.content);
});

/* 11. listModels */
H.test("listModels handles {data:[{id}]}, [{id}], and [string] shapes sorted & deduped", async () => {
  const { llm } = makeCtx();
  const shapes = [
    { data: [{ id: "z-model" }, { id: "a-model" }, { id: "a-model" }] },
    [{ id: "m2" }, { id: "m1" }],
    ["s2", "s1", "s2"]
  ];
  let idx = 0;
  const fetchImpl = H.fakeFetch(() => H.jsonResponse(shapes[idx++]));
  const profile = { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" };

  deepEqual(await llm.listModels({ profile, apiKey: "k", fetchImpl }), ["a-model", "z-model"]);
  deepEqual(await llm.listModels({ profile, apiKey: "k", fetchImpl }), ["m1", "m2"]);
  deepEqual(await llm.listModels({ profile, apiKey: "k", fetchImpl }), ["s1", "s2"]);
});

/* 12. testConnection */
H.test("testConnection returns ok, latencyMs, and truncated reply", async () => {
  const { llm } = makeCtx();
  const longReply = "OK-" + "x".repeat(100);
  const fetchImpl = H.fakeFetch(() => H.sseResponse(H.assistantSse({ content: longReply })));
  const res = await llm.testConnection({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-1",
    fetchImpl
  });
  assert.equal(res.ok, true);
  assert.equal(typeof res.latencyMs, "number");
  assert.equal(res.reply.length, 60);
  assert.equal(fetchImpl.calls[0].body.max_tokens, 16);
});

/* 13. P1-3: XML tool parsing isolation & code-block masking */
H.test("P1-3: native-mode literal <lh_tool> stays visible, never truncates, and produces no toolCalls", async () => {
  const { llm } = makeCtx();
  const literal =
    'Example tag: <lh_tool name="lh_pose_probe">{"concept":"x","format":"free","prompt":"y"}</lh_tool> and unclosed <lh_tool name="bar">';
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse(H.assistantSse({ content: literal }))
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    toolMode: "native",
    fetchImpl
  });
  assert.equal(res.mode, "native");
  assert.equal(res.toolCalls.length, 0);
  assert.equal(res.content, literal);
});

H.test("P1-3: xml-mode tag inside a fence or inline code is not executed and stays visible", async () => {
  const { llm } = makeCtx();
  const body = [
    "Here is a fenced example:",
    "```xml",
    '<lh_tool name="lh_pose_check">{"nodeId":"n1","prompt":"fake"}</lh_tool>',
    "```",
    'And inline `<lh_tool name="lh_pose_check">{"nodeId":"n2","prompt":"fake2"}</lh_tool>`.'
  ].join("\n");
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse(H.assistantSse({ content: body }))
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    toolMode: "xml",
    fetchImpl
  });
  assert.equal(res.mode, "xml");
  assert.equal(res.toolCalls.length, 0);
  assert.equal(res.content, body);
});

H.test("P1-3: xml-mode real tag after a fence is executed while fenced tag stays visible", async () => {
  const { llm } = makeCtx();
  const visiblePart = [
    "Code demo:",
    "```xml",
    '<lh_tool name="lh_pose_check">{"nodeId":"fake","prompt":"ignore"}</lh_tool>',
    "```",
    "Now the real check:"
  ].join("\n");
  const full = visiblePart + '\n<lh_tool name="lh_pose_check">{"nodeId":"n1","prompt":"real"}</lh_tool>';
  const fetchImpl = H.fakeFetch(() =>
    H.sseResponse(H.assistantSse({ content: full }))
  );
  const res = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    toolMode: "xml",
    fetchImpl
  });
  assert.equal(res.toolCalls.length, 1);
  assert.equal(res.toolCalls[0].name, "lh_pose_check");
  deepEqual(res.toolCalls[0].arguments, { nodeId: "n1", prompt: "real" });
  assert.equal(res.content, visiblePart);
});

H.test("P1-3: xml-mode unclosed <lh_tool> inside fence does not truncate", async () => {
  const { llm } = makeCtx();
  const closedFenceWithUnclosedTag = [
    "Example:",
    "```xml",
    '<lh_tool name="broken">{"nodeId":"n1"',
    "```",
    "Text after fence remains visible."
  ].join("\n");

  const snapStream = [];
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(
        enc.encode('data: {"choices":[{"delta":{"content":"Streaming fence:\\n```xml\\n<lh_tool name=\\"open\\">"}}]}\n\n')
      );
      await new Promise((r) => setTimeout(r, 65));
      controller.enqueue(
        enc.encode('data: {"choices":[{"delta":{"content":"{\\"a\\":1}\\n```\\nAfter."}}]}\n\n')
      );
      controller.enqueue(enc.encode("data: [DONE]\n\n"));
      controller.close();
    }
  });

  let callIdx = 0;
  const fetchImpl = H.fakeFetch(() => {
    if (callIdx++ === 0) {
      return H.sseResponse(H.assistantSse({ content: closedFenceWithUnclosedTag }));
    }
    return new Response(stream, { status: 200, headers: { "content-type": "text/event-stream" } });
  });

  const res1 = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    toolMode: "xml",
    fetchImpl
  });
  assert.equal(res1.toolCalls.length, 0);
  assert.equal(res1.content, closedFenceWithUnclosedTag);

  const res2 = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    toolMode: "xml",
    onDelta: (s) => snapStream.push(s),
    fetchImpl
  });
  assert.ok(snapStream[0].content.includes('<lh_tool name="open">'), "unclosed tag inside open fence should remain visible during streaming");
  assert.equal(res2.toolCalls.length, 0);
  assert.ok(res2.content.endsWith("After."));
});

/* 14. P1-4: Tool call ID normalization & deduplication */
H.test("P1-4: tool call ids are trimmed, blank ids generated as call_<n>_<rand>, and duplicates made unique", async () => {
  const { llm } = makeCtx();
  let callNum = 0;
  const fetchImpl = H.fakeFetch(() => {
    if (callNum++ === 0) {
      // SSE streaming response with padded, whitespace-only, empty, and duplicate IDs
      return H.sseResponse([
        {
          choices: [
            {
              delta: {
                tool_calls: [
                  { index: 0, id: "  padded_id  ", type: "function", function: { name: "lh_pose_check", arguments: '{"a":1}' } },
                  { index: 1, id: "   ", type: "function", function: { name: "lh_pose_check", arguments: '{"a":2}' } },
                  { index: 2, id: "dup_id", type: "function", function: { name: "lh_pose_check", arguments: '{"a":3}' } },
                  { index: 3, id: " dup_id ", type: "function", function: { name: "lh_pose_check", arguments: '{"a":4}' } }
                ]
              },
              finish_reason: "tool_calls"
            }
          ]
        }
      ]);
    }
    // Non-SSE JSON response
    return H.jsonResponse({
      choices: [
        {
          index: 0,
          message: {
            role: "assistant",
            content: "",
            tool_calls: [
              { id: "\t", type: "function", function: { name: "lh_pose_check", arguments: '{"b":1}' } },
              { id: "same", type: "function", function: { name: "lh_pose_check", arguments: '{"b":2}' } },
              { id: "same", type: "function", function: { name: "lh_pose_check", arguments: '{"b":3}' } }
            ]
          },
          finish_reason: "tool_calls"
        }
      ]
    });
  });

  const resSse = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    fetchImpl
  });
  assert.equal(resSse.toolCalls.length, 4);
  assert.equal(resSse.toolCalls[0].id, "padded_id");
  assert.match(resSse.toolCalls[1].id, /^call_1_[a-z0-9]+$/);
  assert.equal(resSse.toolCalls[2].id, "dup_id");
  assert.notEqual(resSse.toolCalls[3].id, "dup_id");
  assert.equal(new Set(resSse.toolCalls.map((t) => t.id)).size, 4);

  const resJson = await llm.chat({
    profile: { baseUrl: "https://api.deepseek.com", model: "deepseek-chat" },
    apiKey: "sk-test",
    messages: [{ role: "user", content: "hi" }],
    tools: SAMPLE_TOOLS,
    fetchImpl
  });
  assert.equal(resJson.toolCalls.length, 3);
  assert.match(resJson.toolCalls[0].id, /^call_0_[a-z0-9]+$/);
  assert.equal(resJson.toolCalls[1].id, "same");
  assert.notEqual(resJson.toolCalls[2].id, "same");
  assert.equal(new Set(resJson.toolCalls.map((t) => t.id)).size, 3);
});

H.test("streaming requests opt into usage and merge partial usage-only packets once", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch((_url, _init, body) => {
    assert.deepEqual(body.stream_options, { include_usage: true });
    return H.sseResponse([
      { choices: [{ delta: { content: "结果" } }], usage: null },
      { choices: [], usage: { input_tokens: 126 } },
      { choices: [], usage: { input_tokens: 126, output_tokens: 0, total_tokens: 139 } },
      { choices: [], usage: { output_tokens: 13 } }
    ], { chunkSize: 9 });
  });
  const result = await llm.chat({ profile: { baseUrl: "https://example.test/v1", model: "m" },
    messages: [{ role: "user", content: "开始" }], fetchImpl });
  deepEqual(result.usage, { prompt: 126, completion: 13 });
});

H.test("rejecting stream_options retries once and estimates missing usage from the actual tool request and reply", async () => {
  const { llm } = makeCtx();
  const fetchImpl = H.fakeFetch((_url, _init, body, index) => {
    if (index === 0) return H.textResponse("Unknown field stream_options", 422);
    assert.equal(body.stream_options, undefined);
    assert.deepEqual(body.tools, SAMPLE_TOOLS);
    return H.sseResponse(H.assistantSse({
      reasoning: "核对前提",
      toolCalls: [{ name: "lh_pose_check", arguments: { prompt: "请继续推理" } }]
    }));
  });
  const result = await llm.chat({ profile: { baseUrl: "https://example.test/v1", model: "m" },
    messages: [{ role: "user", content: "开始" }], tools: SAMPLE_TOOLS, fetchImpl });
  assert.equal(fetchImpl.calls.length, 2);
  assert.ok(result.usage.prompt > 6, "includes the native tool schema");
  assert.ok(result.usage.completion > 4, "includes tool output as well as reasoning");
  assert.equal(result.usage.estimated, true);
});

H.test("JSON usage preserves exact zeros, fills missing splits and flags all-zero placeholders", async () => {
  const { llm } = makeCtx();
  const read = async (usage, content) => (await llm.chat({
    profile: { baseUrl: "https://example.test/v1", model: "m" },
    messages: [{ role: "user", content: "题目" }],
    fetchImpl: H.fakeFetch(() => H.jsonResponse({ choices: [{ message: { content } }], usage }))
  })).usage;
  deepEqual(await read({ input_tokens: 10, output_tokens: 0 }, ""), { prompt: 10, completion: 0 });
  deepEqual(await read({ prompt_tokens: 10, total_tokens: 17 }, "结果"), { prompt: 10, completion: 7 });
  const partial = await read({ completion_tokens: 9 }, "结果");
  assert.deepEqual([partial.prompt, partial.completion, partial.estimated], [6, 9, true]);
  const onlyTotal = await read({ total_tokens: 30 }, "结果");
  assert.deepEqual([onlyTotal.prompt, onlyTotal.completion, onlyTotal.contextEstimated], [28, 2, false]);
  const placeholder = await read({ prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 }, "结果");
  assert.deepEqual([placeholder.prompt, placeholder.completion, placeholder.contextEstimated], [6, 2, true]);
});

for (const [name, events, noDone, kind] of [
  ["invalid packet between valid deltas", ['{"choices": incomplete', { choices: [{ delta: { content: "Third." } }] }], false, "parse"],
  ["stream ending before a finish marker", [], true, "network"]
]) {
  H.test(`SSE rejects ${name} after receiving text`, async () => {
    const { llm } = makeCtx();
    const first = { choices: [{ delta: { content: "First. " } }] };
    const request = llm.chat({ profile: { baseUrl: "https://relay.example/v1", model: "tutor" },
      messages: [{ role: "user", content: "Hi" }],
      fetchImpl: H.fakeFetch(() => H.sseResponse([first, ...events], { noDone })) });
    await assert.rejects(request, error => error.kind === kind);
  });
}

H.test("multiline SSE with split CRLF stops, cancels and unlocks at [DONE]", async () => {
  const { llm } = makeCtx();
  const enc = new TextEncoder();
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) {
      for (const chunk of ['data: {"choices":\r', '\ndata: [{"delta":{"content":"hello"}}]}\r', '\n\r', '\ndata: [DONE]\r\n\r\n']) {
        controller.enqueue(enc.encode(chunk));
      }
    },
    cancel() { cancelled = true; }
  });
  const result = await llm.chat({ profile: { baseUrl: "https://relay.example/v1", model: "tutor" },
    messages: [{ role: "user", content: "Hi" }],
    fetchImpl: H.fakeFetch(() => new Response(body, { headers: { "Content-Type": "text/event-stream" } })) });
  assert.equal(result.content, "hello");
  assert.equal(cancelled, true);
  assert.equal(body.locked, false);
});

H.test("aborting an idle SSE reader rejects and releases the underlying stream", async () => {
  const { llm } = makeCtx();
  const aborter = new AbortController();
  let cancelled = false;
  const body = new ReadableStream({
    pull() { queueMicrotask(() => aborter.abort()); },
    cancel() { cancelled = true; }
  }, { highWaterMark: 0 });
  const request = llm.chat({ profile: { baseUrl: "https://relay.example/v1", model: "tutor" }, signal: aborter.signal,
    messages: [{ role: "user", content: "Hi" }],
    fetchImpl: H.fakeFetch(() => new Response(body, { headers: { "Content-Type": "text/event-stream" } })) });
  await assert.rejects(request, error => error.kind === "aborted");
  assert.equal(cancelled, true);
  assert.equal(body.locked, false);
});

H.run();

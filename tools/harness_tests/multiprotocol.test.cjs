"use strict";
const H = require("./_load.cjs");
const { assert } = H;
const llm = H.loadModules(H.createContext(), ["llm"]).llm;
const plain = value => JSON.parse(JSON.stringify(value));
const tool = { name: "lookup", description: "Look up a lesson", parameters: { type: "object", properties: { n: { type: "integer" } } } };
const system = { role: "system", content: "Tutor rules" };
const user = { role: "user", content: "Find lesson 1" };
const messages = [system, user, { role: "assistant", content: "Checking", tool_calls: [
  { id: "t1", type: "function", function: { name: "lookup", arguments: '{"n":1}' } }
] }, { role: "tool", tool_call_id: "t1", content: "Found" }];
const options = (protocol, extra = {}) => ({ profile: { baseUrl: "https://relay.example/v1", model: "tutor", protocol, maxTokens: 80 },
  apiKey: "secret", tools: [{ type: "function", function: tool }], messages, ...extra });

H.test("legacy presets select Chat, including Magpie with a provider-qualified model", () => {
  const { store } = H.loadModules(H.createContext(), ["store"]);
  for (const preset of store.PRESETS.filter(p => p.baseUrl)) {
    assert.equal(llm.detectProtocol(preset), "openai-chat", preset.id);
    const req = llm.buildProtocolRequest({ ...options(), profile: preset });
    assert.equal(req.url, preset.baseUrl + "/chat/completions");
    assert.equal(req.body.model, preset.model);
    assert.equal(req.headers.Authorization, preset.keyless ? undefined : "Bearer secret");
    assert.deepEqual(plain(req.body.messages), messages);
    assert.deepEqual(plain(req.body.tools[0].function), tool);
  }
});

H.test("protocol selection accepts explicit overrides, raw paths and official hosts", () => {
  for (const [url, protocol] of [["https://api.anthropic.com", "anthropic-messages"],
    ["https://generativelanguage.googleapis.com/v1beta", "gemini-native"], ["https://relay.example/v1/messages", "anthropic-messages"],
    ["https://relay.example/api/responses?api-version=1", "openai-responses"],
    ["https://relay.example/v1beta/models/tutor:generateContent", "gemini-native"]]) {
    assert.equal(llm.detectProtocol(url), protocol);
    assert.equal(llm.detectProtocol({ baseUrl: url, protocol: "openai-chat" }), "openai-chat");
  }
});

H.test("Anthropic translates history, results, schemas and one stable prefix breakpoint", () => {
  const req = llm.buildProtocolRequest(options("anthropic-messages"));
  assert.equal(req.url, "https://relay.example/v1/messages");
  assert.deepEqual(plain(req.headers), { Accept: "text/event-stream, application/json", "Content-Type": "application/json",
    "x-api-key": "secret", "anthropic-version": "2023-06-01" });
  assert.deepEqual(plain(req.body), { model: "tutor", stream: true, max_tokens: 80,
    system: [{ type: "text", text: system.content, cache_control: { type: "ephemeral" } }],
    messages: [{ role: "user", content: [{ type: "text", text: user.content }] },
      { role: "assistant", content: [{ type: "text", text: "Checking" }, { type: "tool_use", id: "t1", name: "lookup", input: { n: 1 } }] },
      { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "Found" }] }],
    tools: [{ name: tool.name, description: tool.description, input_schema: tool.parameters }] });
  for (const extra of [{ cacheRetention: "none" }, { messages: [system, user] }]) {
    assert.doesNotMatch(JSON.stringify(llm.buildProtocolRequest(options("anthropic-messages", extra)).body), /cache_control/);
  }
});

H.test("Responses sends bearer auth, input items and flat tool definitions", () => {
  const req = llm.buildProtocolRequest(options("openai-responses", { stream: false }));
  assert.equal(req.url, "https://relay.example/v1/responses");
  assert.equal(req.headers.Authorization, "Bearer secret");
  assert.deepEqual(plain(req.body), { model: "tutor", input: [system, user, { role: "assistant", content: "Checking" },
    { type: "function_call", call_id: "t1", name: "lookup", arguments: '{"n":1}' },
    { type: "function_call_output", call_id: "t1", output: "Found" }], stream: false, max_output_tokens: 80,
    tools: [{ type: "function", ...tool }] });
});

H.test("Gemini uses header auth and native function declarations, calls and results", () => {
  for (const stream of [true, false]) {
    const req = llm.buildProtocolRequest(options("gemini-native", { stream }));
    assert.equal(req.url, "https://relay.example/v1/models/tutor:" + (stream ? "streamGenerateContent?alt=sse" : "generateContent"));
    assert.equal(req.headers["x-goog-api-key"], "secret");
    assert.equal(req.headers.Authorization, undefined);
    assert.deepEqual(plain(req.body), { systemInstruction: { parts: [{ text: system.content }] }, contents: [
      { role: "user", parts: [{ text: user.content }] },
      { role: "model", parts: [{ text: "Checking" }, { functionCall: { id: "t1", name: "lookup", args: { n: 1 } } }] },
      { role: "user", parts: [{ functionResponse: { id: "t1", name: "lookup", response: { output: "Found" } } }] }],
      tools: [{ functionDeclarations: [{ name: tool.name, description: tool.description, parametersJsonSchema: tool.parameters }] }],
      generationConfig: { maxOutputTokens: 80 } });
  }
  for (const query of ["?key=secret", "?alt=sse&%6Bey=secret"]) {
    assert.throws(() => llm.buildProtocolRequest({ profile: { baseUrl: "https://generativelanguage.googleapis.com" + query } }),
      err => err.kind === "bad_request" && !err.message.includes("secret"));
  }
});

const geminiParts = [{ text: "Hello" }, { functionCall: { name: "lookup", args: { n: 1 } }, thoughtSignature: "signed/+" }];
const responseOutput = [{ type: "message", content: [{ type: "output_text", text: "Hello" }] },
  { type: "function_call", call_id: "id1", name: "lookup", arguments: '{"n":1}' }];
const chatMessage = { content: "Hello", tool_calls: [{ id: "id1", function: { name: "lookup", arguments: '{"n":1}' } }] };
const fixtures = {
  "openai-chat": [{ choices: [{ message: chatMessage, finish_reason: "tool_calls" }] },
    [{ choices: [{ delta: chatMessage, finish_reason: "tool_calls" }] }]],
  "anthropic-messages": [{ content: [{ type: "text", text: "Hello" }, { type: "tool_use", id: "id1", name: "lookup", input: { n: 1 } }], stop_reason: "tool_use" }, [
    { type: "message_start", message: { usage: { input_tokens: 10, cache_read_input_tokens: 3 } } },
    { type: "content_block_delta", index: 0, delta: { text: "Hello" } },
    { type: "content_block_start", index: 1, content_block: { type: "tool_use", id: "id1", name: "lookup", input: {} } },
    { type: "content_block_delta", index: 1, delta: { partial_json: '{"n":' } },
    { type: "content_block_delta", index: 1, delta: { partial_json: "1}" } },
    { type: "message_delta", delta: { stop_reason: "tool_use" }, usage: { output_tokens: 8 } }]],
  "openai-responses": [{ output: responseOutput, status: "completed" }, [
    { type: "response.output_text.delta", delta: "Hello" },
    { type: "response.output_item.added", output_index: 1, item: { ...responseOutput[1], arguments: "" } },
    { type: "response.function_call_arguments.delta", output_index: 1, delta: '{"n":1}' },
    { type: "response.completed", response: { status: "completed", output: responseOutput, usage: { input_tokens: 10, output_tokens: 8 } } }]],
  "gemini-native": [{ candidates: [{ content: { parts: geminiParts }, finishReason: "STOP" }] }, [
    { candidates: [{ content: { parts: [geminiParts[0]] } }] },
    { candidates: [{ content: { parts: [geminiParts[1]] }, finishReason: "STOP" }], usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 8 } }]]
};
for (const [protocol, [json, events]] of Object.entries(fixtures)) {
  H.test(protocol + " normalizes JSON and incremental SSE through chat and the pure parser", async () => {
    for (const stream of [true, false]) {
      const fetchImpl = H.fakeFetch(() => stream ? H.sseResponse(events, { chunkSize: 1, noDone: true }) : H.jsonResponse(json));
      const opts = options(protocol, { stream, fetchImpl });
      const req = llm.buildProtocolRequest(opts);
      const payload = stream ? events.map(e => "data: " + JSON.stringify(e) + "\n\n").join("") : json;
      const parsed = llm.parseProtocolResponse(protocol, payload, req.body);
      const live = await llm.chat(opts);
      assert.equal(live.content, "Hello");
      assert.equal(live.finishReason, "tool_calls");
      assert.equal(live.toolCalls.length, 1);
      assert.equal(live.toolCalls[0].name, "lookup");
      assert.deepEqual(plain(live.toolCalls[0].arguments), { n: 1 });
      assert.deepEqual(plain(live), { ...plain(parsed), mode: "native" });
      if (stream && protocol !== "openai-chat") assert.deepEqual([live.usage.prompt, live.usage.completion], [10, 8]);
      if (stream && protocol === "anthropic-messages") assert.equal(live.usage.cacheRead, 3);
      if (protocol === "gemini-native") {
        const id = live.toolCalls[0].id;
        const replay = llm.buildProtocolRequest(options(protocol, { messages: [user, { role: "assistant", tool_calls: [{ id, function: chatMessage.tool_calls[0].function }] }] }));
        assert.equal(replay.body.contents[1].parts[0].thoughtSignature, "signed/+");
      }
    }
  });
}

H.test("native model listing uses sibling URL, credential header and usable model IDs", async () => {
  const fetchImpl = H.fakeFetch((url, init) => {
    assert.equal(url, "https://generativelanguage.googleapis.com/v1beta/models");
    assert.equal(init.headers["x-goog-api-key"], "test");
    return H.jsonResponse({ models: [{ name: "models/m" }] });
  });
  const models = await llm.listModels({ profile: { baseUrl: "https://generativelanguage.googleapis.com/v1beta/models/m:generateContent" }, apiKey: "test", fetchImpl });
  assert.deepEqual(plain(models), ["m"]);

  // Magpie provider-qualified model names (e.g. ai-studio/gemini-4-neon) must not break gemini-native listModels or chat
  const magpieFetch = H.fakeFetch((url) => {
    assert.equal(url, "http://127.0.0.1:3425/v1beta/models");
    return H.jsonResponse({ models: [{ name: "models/ai-studio/gemini-4-neon" }] });
  });
  const magpieModels = await llm.listModels({
    profile: { baseUrl: "http://127.0.0.1:3425", model: "ai-studio/gemini-4-neon", protocol: "gemini-native", keyless: true },
    apiKey: "",
    fetchImpl: magpieFetch
  });
  assert.deepEqual(plain(magpieModels), ["ai-studio/gemini-4-neon"]);

  // rawEndpoint on bare host URL still resolves /v1/models for listModels
  const rawFetch = H.fakeFetch((url) => {
    assert.equal(url, "http://127.0.0.1:3425/v1/models");
    return H.jsonResponse({ data: [{ id: "auto/gpt-6.2-astra" }] });
  });
  const rawModels = await llm.listModels({
    profile: { baseUrl: "http://127.0.0.1:3425", rawEndpoint: true, keyless: true },
    apiKey: "",
    fetchImpl: rawFetch
  });
  assert.deepEqual(plain(rawModels), ["auto/gpt-6.2-astra"]);
});

H.test("Gemini-native alphabetically sorted lh_pose_probe passes validateToolCall and validateGate", async () => {
  const LH = H.loadModules(H.createContext(), ["llm", "prompts", "policy"]);
  const geminiArgs = {
    concept: "Theorem 3.23",
    correctIndex: 2,
    explanation: "Apply the monotone convergence theorem to the bounded increasing sequence.",
    format: "mcq",
    options: ["Diverges", "Oscillates", "Converges to its supremum"],
    prompt: "What happens to a bounded increasing real sequence?",
    targetConceptId: "sas:ch3:6d4f0197"
  };
  const payload = {
    candidates: [{
      content: {
        parts: [
          { thought: true, text: "Designing a diagnostic probe." },
          { functionCall: { name: "lh_pose_probe", args: geminiArgs }, thoughtSignature: "sig-alpha" }
        ]
      },
      finishReason: "STOP"
    }]
  };
  const req = LH.llm.buildProtocolRequest({
    profile: { baseUrl: "https://generativelanguage.googleapis.com/v1beta", model: "gemini-2.5-pro", protocol: "gemini-native" },
    apiKey: "secret",
    tools: LH.prompts.toolsFor("prober"),
    messages: [system, user],
    stream: false
  });
  const parsed = LH.llm.parseProtocolResponse("gemini-native", payload, req.body);
  assert.equal(parsed.toolCalls.length, 1);
  assert.equal(parsed.toolCalls[0].name, "lh_pose_probe");
  assert.deepEqual(Object.keys(parsed.toolCalls[0].arguments), Object.keys(geminiArgs).sort());
  const valRes = LH.prompts.validateToolCall(parsed.toolCalls[0].name, parsed.toolCalls[0].arguments, { role: "prober" });
  assert.equal(valRes.ok, true);
  const gate = LH.policy.validateGate(parsed.toolCalls[0].name, valRes.value, { canonicalNodeIds: new Set(["sas:ch3:6d4f0197"]) });
  assert.equal(gate.ok, true);
});

H.test("Gemini and Anthropic history replay falls back to {} on malformed tool arguments", () => {
  const malformedMessages = [
    system,
    user,
    {
      role: "assistant",
      content: "",
      tool_calls: [{ id: "bad1", type: "function", function: { name: "lookup", arguments: "{not-valid-json" } }]
    },
    { role: "tool", tool_call_id: "bad1", name: "lookup", content: '{"error":"Invalid JSON"}' }
  ];
  const geminiReq = llm.buildProtocolRequest(options("gemini-native", { messages: malformedMessages }));
  assert.deepEqual(plain(geminiReq.body.contents[1].parts[0].functionCall.args), {});
  const anthropicReq = llm.buildProtocolRequest(options("anthropic-messages", { messages: malformedMessages }));
  assert.deepEqual(plain(anthropicReq.body.messages[1].content[0].input), {});
});
H.test("sketch messages retain the drawing and caption in each provider's wire format", () => {
  const data = "aGVsbG8=";
  const url = `data:image/png;base64,${data}`;
  const content = [{ type: "text", text: "My sketch" }, { type: "image_url", image_url: { url } }];
  const bodyFor = protocol => llm.buildProtocolRequest(options(protocol, { messages: [{ role: "user", content }] })).body;
  assert.deepEqual(plain(bodyFor("openai-chat").messages[0].content), content);
  assert.deepEqual(plain(bodyFor("openai-responses").input[0].content), [
    { type: "input_text", text: "My sketch" }, { type: "input_image", image_url: url }]);
  assert.deepEqual(plain(bodyFor("anthropic-messages").messages[0].content), [
    { type: "text", text: "My sketch" }, { type: "image", source: { type: "base64", media_type: "image/png", data } }]);
  assert.deepEqual(plain(bodyFor("gemini-native").contents[0].parts), [
    { text: "My sketch" }, { inlineData: { mimeType: "image/png", data } }]);
});

H.test("Google's OpenAI-compatible endpoint uses chat and models sibling paths", () => {
  const baseUrl = "https://generativelanguage.googleapis.com/v1beta/openai";
  assert.equal(llm.detectProtocol(baseUrl), "openai-chat");
  assert.deepEqual(plain(llm.resolveUrls(baseUrl)), {
    chatUrl: baseUrl + "/chat/completions", modelsUrl: baseUrl + "/models" });
});

H.run();

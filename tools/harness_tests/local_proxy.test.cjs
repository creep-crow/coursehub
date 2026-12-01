"use strict";
const H = require("./_load.cjs");
const { assert } = H;

function client(extra = {}) {
  const ctx = H.createContext(Object.assign({
    location: { protocol: "http:", hostname: "127.0.0.1", href: "http://127.0.0.1:8765/" },
    document: { querySelector: () => ({ getAttribute: () => "session-token" }) }
  }, extra));
  return H.loadModules(ctx, ["llm"]).llm;
}
const profile = { baseUrl: "http://127.0.0.1:9000/v1", model: "magpie-test" };

H.test("local chat uses authenticated same-origin bridge and preserves upstream body and signal", async () => {
  const llm = client();
  const controller = new AbortController();
  let called = false;
  const result = await llm.chat({
    profile: Object.assign({}, profile, { extraHeaders: { "X-Custom": "yes" } }),
    apiKey: "test-key", messages: [{ role: "user", content: "你好" }], signal: controller.signal,
    fetchImpl: async (url, init) => {
      called = true;
      assert.equal(url, "/api/llm");
      assert.equal(init.method, "POST");
      assert.equal(init.headers["X-LH-Token"], "session-token");
      assert.equal(init.headers.Authorization, undefined);
      assert.equal(init.signal, controller.signal);
      const envelope = JSON.parse(init.body);
      assert.equal(envelope.url, "http://127.0.0.1:9000/v1/chat/completions");
      assert.equal(envelope.headers.Authorization, "Bearer test-key");
      assert.equal(envelope.headers["X-Custom"], "yes");
      assert.equal(JSON.parse(envelope.body).messages[0].content, "你好");
      return H.sseResponse(H.assistantSse({ content: "已连接" }));
    }
  });
  assert(called);
  assert.equal(result.content, "已连接");
});

H.test("models via localhost and IPv6 loopback are bridged as GET without chat payload", async () => {
  for (const host of ["localhost", "[::1]"]) {
    const llm = client();
    const result = await llm.listModels({
      profile: { baseUrl: `http://${host}:9000/v1` }, apiKey: "",
      fetchImpl: async (url, init) => {
        assert.equal(url, "/api/llm");
        const envelope = JSON.parse(init.body);
        assert.equal(envelope.method, "GET");
        assert.equal(envelope.url, `http://${host}:9000/v1/models`);
        assert.equal(envelope.body, undefined);
        assert.equal(envelope.headers.Authorization, undefined);
        return H.jsonResponse({ data: [{ id: "model-z" }, { id: "model-a" }] });
      }
    });
    assert.equal(result.join(","), "model-a,model-z");
  }
});

for (const [name, extra, baseUrl] of [
  ["file page", { location: { protocol: "file:", hostname: "" } }, profile.baseUrl],
  ["ordinary static server", { document: { querySelector: () => null } }, profile.baseUrl],
  ["public API", {}, "https://api.example.com/v1"],
  ["hostname lookalike", {}, "http://localhost.attacker.example/v1"]
]) {
  H.test(`${name} keeps direct requests`, async () => {
    const llm = client(extra);
    await llm.listModels({ profile: { baseUrl }, fetchImpl: async (url, init) => {
      assert.equal(url, baseUrl + "/models");
      assert.equal(init.method, "GET");
      assert.equal(init.headers["X-LH-Token"], undefined);
      return H.jsonResponse({ data: [] });
    } });
  });
}

H.test("stale local token reports refresh, while upstream 403 remains an auth error", async () => {
  const llm = client();
  for (const bridge of [true, false]) {
    await assert.rejects(() => llm.listModels({ profile, fetchImpl: async () => new Response(
      JSON.stringify({ error: { message: "rejected" } }),
      { status: 403, headers: bridge ? { "X-LH-Error": "bridge" } : {} }
    ) }), err => err.kind === (bridge ? "network" : "auth") && (!bridge || /刷新/.test(err.message)));
  }
});

H.test("unreachable gateway reports bridge reason with HTTP status", async () => {
  const llm = client();
  await assert.rejects(() => llm.chat({ profile, messages: [], fetchImpl: async () => new Response(
    JSON.stringify({ error: { message: "无法连接本地网关" } }),
    { status: 502, headers: { "X-LH-Error": "bridge" } }
  ) }), err => err.kind === "network" && err.status === 502 && /无法连接本地网关/.test(err.message));
});

H.test("LAN page origins bridge host loopback LLM gateways and verify sandbox via same-origin token", async () => {
  const lanHosts = [
    "192.168.1.50",
    "10.0.0.5",
    "172.16.0.1",
    "172.31.255.254",
    "[fd00::1]",
    "[fc12:3456::1]",
    "[fe80::1]",
    "[fe80::1%25en0]",
    "my-macbook.local",
    "desktop-pc01"
  ];
  for (const host of lanHosts) {
    const llm = client({
      location: { protocol: "http:", hostname: host, href: `http://${host}:8765/` }
    });
    let hitProxy = false;
    const res = await llm.chat({
      profile: { baseUrl: "http://127.0.0.1:11434/v1", model: "qwen2.5" },
      apiKey: "",
      messages: [{ role: "user", content: "hi from phone" }],
      fetchImpl: async (url, init) => {
        hitProxy = true;
        assert.equal(url, "/api/llm", `expected /api/llm on LAN host ${host}`);
        assert.equal(init.headers["X-LH-Token"], "session-token");
        const env = JSON.parse(init.body);
        assert.equal(env.url, "http://127.0.0.1:11434/v1/chat/completions");
        return H.sseResponse(H.assistantSse({ content: "lan-ok" }));
      }
    });
    assert(hitProxy, `LAN host ${host} should route through /api/llm`);
    assert.equal(res.content, "lan-ok");

    // Verify sandbox token detection also works on LAN origin
    const verifyRes = await llm.runVerify({
      language: "python",
      code: "print(1)",
      fetchImpl: async (url, init) => {
        assert.equal(url, "/api/run");
        assert.equal(init.headers["X-LH-Token"], "session-token");
        return H.jsonResponse({ ok: true, language: "python", stage: "run", exitCode: 0, stdout: "1\n", stderr: "" });
      }
    });
    assert.equal(verifyRes.ok, true);
  }
});

H.test("public domains, non-RFC1918 IPs, metadata IPs, and https LAN origins never trust DOM token", async () => {
  const rejectedLocations = [
    { protocol: "http:", hostname: "example.com" },
    { protocol: "http:", hostname: "localhost.attacker.example" },
    { protocol: "http:", hostname: "my-pc.local.attacker.example" },
    { protocol: "http:", hostname: "172.15.0.1" },
    { protocol: "http:", hostname: "172.32.0.1" },
    { protocol: "http:", hostname: "192.169.1.1" },
    { protocol: "http:", hostname: "169.254.169.254" },
    { protocol: "http:", hostname: "8.8.8.8" },
    { protocol: "http:", hostname: "[2001:4860:4860::8888]" },
    { protocol: "http:", hostname: "[fd00:ec2::254]" },
    { protocol: "http:", hostname: "2130706433" },
    { protocol: "https:", hostname: "192.168.1.50" },
    { protocol: "file:", hostname: "" }
  ];
  for (const loc of rejectedLocations) {
    const llm = client({ location: loc });
    await llm.listModels({
      profile,
      fetchImpl: async (url, init) => {
        assert.equal(url, profile.baseUrl + "/models", `expected direct request on ${loc.protocol}//${loc.hostname}`);
        assert.equal(init.headers["X-LH-Token"], undefined);
        return H.jsonResponse({ data: [] });
      }
    });
    await assert.rejects(
      () => llm.runVerify({ language: "python", code: "print(1)" }),
      (err) => err instanceof llm.LlmError && err.kind === "network"
    );
  }
});

H.test("ordinary static server on LAN IP without injected meta keeps direct requests", async () => {
  const llm = client({
    location: { protocol: "http:", hostname: "192.168.1.50", href: "http://192.168.1.50:8080/" },
    document: { querySelector: () => null }
  });
  await llm.listModels({
    profile,
    fetchImpl: async (url, init) => {
      assert.equal(url, profile.baseUrl + "/models");
      assert.equal(init.headers["X-LH-Token"], undefined);
      return H.jsonResponse({ data: [] });
    }
  });
});

H.run();

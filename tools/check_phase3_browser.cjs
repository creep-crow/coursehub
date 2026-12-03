"use strict";
const fs = require("node:fs");
const os = require("node:os");
const readline = require("node:readline");
const http = require("node:http");
const path = require("node:path");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");

const ROOT = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const playwrightPath = process.env.LH_PLAYWRIGHT_MODULE || require.resolve("playwright-core", {
  paths: [path.join(ROOT, ".wave-tools"), __dirname]
});
const { chromium } = require(playwrightPath);
const launchOptions = { chromiumSandbox: true };
if (process.env.LH_CHROME_EXECUTABLE) launchOptions.executablePath = path.resolve(process.env.LH_CHROME_EXECUTABLE);
// A common output root keeps each phase's screenshots and result file together.
const outputRoot = process.env.LH_BROWSER_OUT || path.join(ROOT, "docs/course-work/harness");
const OUT = path.resolve(outputRoot, "phase3-screenshots");
fs.mkdirSync(OUT, { recursive: true });

function readServerUrl(proc) {
  return new Promise((resolve, reject) => {
    const lines = readline.createInterface({ input: proc.stdout });
    const timeout = setTimeout(() => finish(new Error("Local server startup timed out")), 10000);
    const onExit = (code) => finish(new Error(`Local server exited during startup (${code})`));
    function finish(error, url) {
      clearTimeout(timeout);
      lines.close();
      proc.removeListener("error", finish);
      proc.removeListener("exit", onExit);
      if (error) reject(error);
      else resolve(url);
    }
    proc.once("error", finish);
    proc.once("exit", onExit);
    lines.on("line", (line) => {
      const match = line.match(/^\s*Local:\s+(http:\/\/127\.0\.0\.1:\d+)\/\s*$/);
      if (match) finish(null, match[1]);
    });
  });
}

(async () => {
  const tmpDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "lh-phase3-e2e-"));
  const SECRET_KEY = "sk-phase3-proxy-secret-do-not-expose";

  let modelCalls = 0;
  let sawInjectedAuth = false;
  let sawRealGccOutput = false;

  const mockGateway = http.createServer((req, res) => {
    let body = "";
    req.setEncoding("utf8");
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const auth = req.headers["authorization"] || "";
      if (auth !== `Bearer ${SECRET_KEY}`) {
        res.writeHead(401, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: { message: "Missing or wrong proxy-injected key" } }));
        return;
      }
      sawInjectedAuth = true;

      if (req.method === "GET" && req.url.endsWith("/models")) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ data: [{ id: "phase3-tutor-v1" }] }));
        return;
      }

      modelCalls++;
      const parsed = body ? JSON.parse(body) : {};
      const msgs = parsed.messages || [];

      const sendTool = (name, args, content = "") => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            choices: [
              {
                message: {
                  role: "assistant",
                  content,
                  tool_calls: [
                    {
                      id: "p3_call_" + modelCalls,
                      type: "function",
                      function: { name, arguments: JSON.stringify(args) }
                    }
                  ]
                },
                finish_reason: "tool_calls"
              }
            ],
            usage: { prompt_tokens: 80, completion_tokens: 45 }
          })
        );
      };

      // Handle ping from testConnection
      if (msgs.length === 1 && msgs[0].content === "ping") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            choices: [{ message: { role: "assistant", content: "pong-via-proxy" }, finish_reason: "stop" }]
          })
        );
        return;
      }

      // Check if previous message is a tool output from lh_verify
      const lastMsg = msgs[msgs.length - 1] || {};
      if (lastMsg.role === "tool" && String(lastMsg.content || "").includes("gcd(252,198)=18")) {
        sawRealGccOutput = true;
        sendTool(
          "lh_pose_check",
          {
            nodeId: "n1",
            targetConceptId: "j1ac:ch5:02cf69b1",
            explanation: "252 - 198 = 54, 198 - 3(54) = 36, and 54 - 36 = 18. Substitution gives 18 = 4(252) - 5(198).",
            questionPhase: "check",
            stepClaim: "欧几里得算法每步保持最大公因数不变，实测 gcd(252, 198) = 18。",
            format: "free",
            prompt: "请结合裴蜀系数回代步骤，写出 $18 = 252x + 198y$ 的一组整数解 $(x, y)$。"
          },
          [
            "我们已经通过 C11 复算沙盒实测得到 $\\gcd(252, 198) = 18$。",
            "",
            "在继续回代之前，你可以对照讲义中的 Lemma 5.19、强化题 q-ch5-1 以及历年真题 j1ac:exam:2025-26:Question 1 (a)–(d)。",
            "（对比测试：若某处误引不存在的 Lemma 5.99 或 j1ac-ch5-q999，界面会自动标出警示。）"
          ].join("\n")
        );
        return;
      }

      if (lastMsg.role === "tool" && String(lastMsg.content || "").includes('"phase":"teach"')) {
        sendTool("lh_plan_init", {
          goalTitle: "裴蜀引理与欧几里得回代",
          nodes: [
            {
              id: "n1",
              title: "带余除法不变量与公因数",
              summary: "验证 gcd(a, b) = gcd(b, r)",
              deps: [],
              conceptRef: "j1ac:ch5:02cf69b1"
            },
            {
              id: "n2",
              title: "扩展回代构造线性组合",
              summary: "将余数逆向消元得到 ax + by = d",
              deps: ["n1"],
              conceptRef: "j1ac:ch5:02cf69b1"
            }
          ]
        });
        return;
      }

      if (lastMsg.role === "tool" && String(lastMsg.content || "").includes('"nodeCount":2')) {
        sendTool(
          "lh_verify",
          {
            language: "c",
            purpose: "用 C11 实测欧几里得算法计算 gcd(252, 198)",
            code: [
              "#include <stdio.h>",
              "static int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }",
              "int main(void) {",
              "  printf(\"gcd(252,198)=%d\\n\", gcd(252, 198));",
              "  return 0;",
              "}"
            ].join("\n")
          },
          "先调用本地 C11 沙盒复算 $\\gcd(252, 198)$ 的精确值。"
        );
        return;
      }

      // Initial probe -> immediately complete probe to enter teach phase
      sendTool("lh_probe_done", {
        concreteGoal: "掌握 gcd(252, 198) 的欧几里得消元与裴蜀回代",
        held: ["整除定义", "带余除法"],
        edge: ["逆向回代符号控制"],
        notes: "直接进入单步推演与沙盒验证"
      });
    });
  });

  await new Promise((resolve) => mockGateway.listen(0, "127.0.0.1", resolve));
  const gwPort = mockGateway.address().port;

  const pyExe = process.platform === "win32" ? "python" : "python3";
  const serverProc = spawn(
    pyExe,
    ["-I", path.join(ROOT, "tools/harness_server.py"), "--local-only", "--port", "0", "--no-browser", "--data-dir", tmpDataDir],
    { stdio: ["ignore", "pipe", "inherit"] }
  );

  let browser = null;
  try {
    const baseUrl = await readServerUrl(serverProc);

    browser = await chromium.launch(launchOptions);
    const ctx1 = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await ctx1.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const serveLocal = (route) => new URL(route.request().url()).origin === baseUrl ? route.continue() : route.abort();
    await page.route(/^https?:/, serveLocal);

    await page.goto(`${baseUrl}/#/j1ac/harness`);
    await page.addStyleTag({
      content: "*, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }"
    });
    await page.waitForFunction(
      () => window.APP && window.LearnHarness?.ui && window.LearnHarness?.citations && window.CourseHub?.get("j1ac")?.data.graph
    );
    await page.evaluate(() => window.LearnHarness.ui.ensureStore());

    const proxyDetected = await page.evaluate(() => ({
      isProxy: LearnHarness.store.isProxyMode(),
      status: LearnHarness.store.getStorageStatus(),
      health: LearnHarness.store.getServerHealth()
    }));
    assert.equal(proxyDetected.isProxy, true, "Store must auto-detect v3 local proxy");
    assert.equal(proxyDetected.status.backend, "proxy");
    assert.equal(proxyDetected.health.connected, true);

    async function screenshotPair(targetPage, name) {
      for (const theme of ["light", "dark"]) {
        await targetPage.evaluate((t) => document.documentElement.setAttribute("data-theme", t), theme);
        await targetPage.screenshot({ path: path.join(OUT, `${name}-${theme}.png`) });
      }
    }

    // 1. Open AI Settings, configure gateway + key on proxy, enable lh_verify sandbox
    await page.evaluate(() => LearnHarness.ui.openSettings());
    await page.waitForSelector(".lh-proxy-banner");
    await page.fill("#lhSetBaseUrl", `http://127.0.0.1:${gwPort}/v1`);
    await page.fill("#lhSetApiKey", SECRET_KEY);
    await page.click('[data-lh-action="fetch-models"]');
    await page.waitForFunction(
      () => document.querySelectorAll("#lhModelList option").length === 1
    );
    await page.fill("#lhSetModel", "phase3-tutor-v1");
    await page.click('[data-lh-action="test-connection"]');
    await page.waitForFunction(() =>
      /pong-via-proxy/.test(document.querySelector(".lh-modal .lh-alert")?.textContent || "")
    );
    await page.click('[data-lh-action="save-settings"]');
    await page.waitForFunction(() => LearnHarness.store.isReady().ok === true);

    // Enable sandbox via checkbox
    const sbChecked = await page.isChecked("#lhSetSandboxEnabled");
    if (!sbChecked) {
      await page.click("#lhSetSandboxEnabled");
      await page.waitForFunction(() => LearnHarness.store.getServerHealth().sandbox.enabled === true);
    }

    await screenshotPair(page, "01-settings-proxy");

    // Verify secret key is NEVER in browser storage or JS getKey(), only in server data_dir/auth.json
    const browserSecretCheck = await page.evaluate((secret) => {
      const pid = LearnHarness.store.getActiveProfile().id;
      const ss = JSON.stringify(sessionStorage);
      const ls = JSON.stringify(localStorage);
      const bundle = JSON.stringify(LearnHarness.store.exportBundle());
      return {
        getKey: LearnHarness.store.getKey(pid),
        keyStatus: LearnHarness.store.keyStatus(pid),
        leakedInSession: ss.includes(secret),
        leakedInLocal: ls.includes(secret),
        leakedInBundle: bundle.includes(secret)
      };
    }, SECRET_KEY);
    assert.equal(browserSecretCheck.getKey, "");
    assert.equal(browserSecretCheck.keyStatus, "ok");
    assert.equal(browserSecretCheck.leakedInSession, false);
    assert.equal(browserSecretCheck.leakedInLocal, false);
    assert.equal(browserSecretCheck.leakedInBundle, false);
    assert.equal(fs.existsSync(path.join(tmpDataDir, "auth.json")), true);

    await page.click('[data-lh-action="close-settings"]');

    // 2. Start tutoring session -> runs real gcc via lh_verify + renders verified & unverified citations
    await page.fill("#lhLaunchGoal", "推导裴蜀引理并用 C 验证 gcd(252, 198)");
    await page.click('[data-lh-action="start-teach"]');

    const verifyCard = page.locator(".lh-verify-card").first();
    await verifyCard.waitFor({ timeout: 15000 });
    const verifyReport = await verifyCard.textContent();
    assert.ok(verifyReport.includes("gcd(252,198)=18"), `C11 verification failed: ${verifyReport}`);
    await page.waitForSelector(".lh-dock", { timeout: 15000 });
    assert.equal(sawInjectedAuth, true, "Proxy must inject server-held API key");
    assert.equal(sawRealGccOutput, true, "Agent must receive real gcc stdout from /api/run");

    // Expand .lh-verify-details so real compiled C11 code and stdout are visible in screenshot
    await page.evaluate(() => {
      const det = document.querySelector(".lh-verify-details");
      if (det) det.open = true;
    });

    const citeCheck = await page.evaluate(() => {
      const okTexts = [...document.querySelectorAll(".lh-turn-prose .lh-cite-ok")].map((el) => el.textContent.trim());
      const unvTexts = [...document.querySelectorAll(".lh-turn-prose .lh-cite-unverified")].map((el) =>
        el.textContent.trim()
      );
      const verifyText = document.querySelector(".lh-verify-card")?.textContent || "";
      return { okTexts, unvTexts, verifyText };
    });
    assert.ok(citeCheck.verifyText.includes("gcd(252,198)=18"), "Verify card must display real gcc output");
    assert.ok(citeCheck.okTexts.some((t) => t.includes("Lemma 5.19")), "Lemma 5.19 must be verified");
    assert.ok(citeCheck.okTexts.some((t) => t.includes("q-ch5-1")), "q-ch5-1 must be verified");
    assert.ok(
      citeCheck.okTexts.some((t) => t.includes("j1ac:exam:2025-26:Question 1 (a)–(d)")),
      "Full past exam ID with spaces/parens must be verified"
    );
    assert.ok(citeCheck.unvTexts.some((t) => t.includes("Lemma 5.99") && t.includes("未核实")), "Lemma 5.99 must be flagged unverified");
    assert.ok(citeCheck.unvTexts.some((t) => t.includes("j1ac-ch5-q999") && t.includes("未核实")), "j1ac-ch5-q999 must be flagged unverified");

    await screenshotPair(page, "02-verify-citations");
    await page.locator(".lh-dock").scrollIntoViewIfNeeded();
    await screenshotPair(page, "06-citations-dock");

    // Check responsive viewports (320, 390, 768, 1024) on workbench with verify card & citation chips
    const viewportChecks = [];
    for (const width of [320, 390, 768, 1024]) {
      await page.setViewportSize({ width, height: 844 });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      const m = await page.evaluate(() => ({
        width: innerWidth,
        scroll: document.documentElement.scrollWidth
      }));
      assert.ok(m.scroll <= width + 2, `Workbench overflow at ${width}px: scrollWidth=${m.scroll}`);
      viewportChecks.push(m);
      if (width === 390) {
        await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
        await page.screenshot({ path: path.join(OUT, "05-mobile-verify-dark.png") });
      }
    }
    await page.setViewportSize({ width: 1440, height: 1000 });

    // Click verified citation q-ch5-1 and verify navigation + highlight flash
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll(".lh-turn-prose .lh-cite-ok")].find((b) =>
        b.textContent.includes("q-ch5-1")
      );
      if (btn) btn.click();
    });
    await page.waitForSelector("#card-q-ch5-1.lh-cite-flash", { timeout: 5000 });

    // 3. Open a brand-new isolated BrowserContext to verify disk persistence via harness_server.py
    const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page2 = await ctx2.newPage();
    page2.on("pageerror", (e) => errors.push(e.message));
    await page2.route(/^https?:/, serveLocal);
    await page2.goto(`${baseUrl}/#/j1ac/harness`);
    await page2.addStyleTag({
      content: "*, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }"
    });
    await page2.waitForFunction(() => window.LearnHarness?.ui);
    await page2.evaluate(() => window.LearnHarness.ui.ensureStore());
    const persistedCheck = await page2.evaluate(() => {
      const chats = LearnHarness.store.listChats({ courseId: "j1ac", kind: "teach" });
      return {
        chatCount: chats.length,
        hasVerifyMsg: chats[0]?.messages?.some((m) => m.display === "verify") || false,
        ready: LearnHarness.store.isReady().ok
      };
    });
    assert.equal(persistedCheck.chatCount, 1, "Fresh browser context must load chat persisted on proxy disk");
    assert.equal(persistedCheck.hasVerifyMsg, true, "Persisted chat must retain lh_verify record");
    assert.equal(persistedCheck.ready, true, "Fresh browser context must recognize proxy-stored API key");

    // 4. Verify & screenshot new mfc (87 nodes) and c-lang (107 nodes) dependency graphs
    await page2.goto(`${baseUrl}/#/mfc/harness-graph`);
    await page2.addStyleTag({
      content: "*, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }"
    });
    await page2.waitForFunction(() => CourseHub.get("mfc")?.data?.graph?.nodes?.length === 87);
    await page2.waitForSelector(".lh-course-node");
    const mfcGraphInfo = await page2.evaluate(() => {
      const svg = document.querySelector(".lh-course-svg-wrap svg");
      return {
        domNodes: document.querySelectorAll(".lh-course-node").length,
        width: svg.getBoundingClientRect().width,
        native: svg.width.baseVal.value
      };
    });
    assert.equal(mfcGraphInfo.domNodes, 87);
    assert.ok(mfcGraphInfo.width >= mfcGraphInfo.native - 1, "MFC graph SVG must not scale down text");
    await screenshotPair(page2, "03-mfc-graph");

    await page2.goto(`${baseUrl}/#/c-lang/harness-graph`);
    await page2.addStyleTag({
      content: "*, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }"
    });
    await page2.waitForFunction(() => CourseHub.get("c-lang")?.data?.graph?.nodes?.length === 107);
    await page2.waitForSelector(".lh-course-node");
    const clangGraphInfo = await page2.evaluate(() => {
      const svg = document.querySelector(".lh-course-svg-wrap svg");
      return {
        domNodes: document.querySelectorAll(".lh-course-node").length,
        width: svg.getBoundingClientRect().width,
        native: svg.width.baseVal.value
      };
    });
    assert.equal(clangGraphInfo.domNodes, 107);
    assert.ok(clangGraphInfo.width >= clangGraphInfo.native - 1, "C-lang graph SVG must not scale down text");
    await screenshotPair(page2, "04-clang-graph");

    assert.equal(errors.length, 0, "Page runtime errors: " + errors.join("\n"));

    const screenshots = fs
      .readdirSync(OUT)
      .filter((n) => n.endsWith(".png"))
      .sort();
    fs.writeFileSync(
      path.join(OUT, "browser-result.json"),
      JSON.stringify(
        {
          passed: true,
          proxyServer: true,
          realGccSandboxExecuted: sawRealGccOutput,
          proxyKeyIsolated: true,
          diskPersistenceAcrossContexts: true,
          mfcGraph: mfcGraphInfo,
          clangGraph: clangGraphInfo,
          viewports: viewportChecks,
          screenshots,
          errors
        },
        null,
        2
      )
    );
    console.log(
      `PASS Phase 3 proxy browser E2E: server auth isolation -> real gcc lh_verify -> citation jump & unverified badge -> cross-context disk persistence -> mfc(87) & c-lang(107) graphs; screenshots=${screenshots.length}`
    );
  } finally {
    if (browser) await browser.close();
    serverProc.kill("SIGTERM");
    mockGateway.close();
    fs.rmSync(tmpDataDir, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

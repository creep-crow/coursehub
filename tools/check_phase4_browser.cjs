"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const { chromium } = require(process.env.LH_PLAYWRIGHT_MODULE || "playwright-core");

const ROOT = process.argv[2] || path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "artifacts/phase4-screenshots");
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--allow-file-access-from-files"]
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 920 } });
  const page = await context.newPage();

  const errors = [];
  page.on("pageerror", (err) => errors.push("pageerror: " + err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push("console.error: " + msg.text());
  });

  // Intercept CDN KaTeX for deterministic offline test speed without network console errors
  await page.route("https://cdn.jsdelivr.net/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: route.request().url().endsWith(".css") ? "text/css" : "application/javascript",
      body: ""
    })
  );

  let mockTurn = 0;
  await page.route("https://api.mock-lh.local/**", async (route) => {
    mockTurn++;
    let payload;
    if (mockTurn === 1) {
      payload = {
        id: "cmpl_p4_1",
        choices: [
          {
            index: 0,
            message: {
              role: "assistant",
              reasoning_content: "学习者想推导裴蜀引理。先探测其对带余除法余数下降不变量的掌握。",
              content: "在进入推导前，我们先确认一个基础性质。",
              tool_calls: [
                {
                  id: "tc_probe_1",
                  type: "function",
                  function: {
                    name: "lh_pose_probe",
                    arguments: JSON.stringify({
                      concept: "带余除法余数上界",
                      format: "mcq",
                      prompt: "对整数 $a$ 与正整数 $d$，带余除法 $a = qd + r$ 中余数 $r$ 满足什么条件？",
                      options: ["$0 \\le r < d$", "$0 < r \\le d$", "$-d < r < d$"],
                      correctIndex: 0
                    })
                  }
                }
              ]
            },
            finish_reason: "tool_calls"
          }
        ],
        usage: { prompt_tokens: 900, completion_tokens: 140, prompt_cache_hit_tokens: 540, prompt_cache_miss_tokens: 360 }
      };
    } else if (mockTurn === 2) {
      // Learner clicked honest "I don't know" -> Prober hands off cleanly to Teacher
      payload = {
        id: "cmpl_p4_2",
        choices: [
          {
            index: 0,
            message: {
              role: "assistant",
              content: "收到，我们不靠死记硬背，直接从正整数集最小元出发一步步推出来。",
              tool_calls: [
                {
                  id: "tc_done_1",
                  type: "function",
                  function: {
                    name: "lh_probe_done",
                    arguments: JSON.stringify({
                      concreteGoal: "从带余除法与良序性构造推导裴蜀等式 ax + by = gcd(a, b)",
                      held: ["整数整除定义"],
                      edge: ["带余除法余数严格递减", "最小正线性组合整除性"],
                      previousOutcome: "fail"
                    })
                  }
                }
              ]
            },
            finish_reason: "tool_calls"
          }
        ],
        usage: { prompt_tokens: 1100, completion_tokens: 160, prompt_cache_hit_tokens: 770, prompt_cache_miss_tokens: 330 }
      };
    } else {
      payload = {
        id: "cmpl_p4_3",
        choices: [
          {
            index: 0,
            message: {
              role: "assistant",
              reasoning_content: "建立两步依赖图，并针对节点 n1 提出第一个单步检验。",
              content:
                "考虑集合 $S = \\{ ax + by \\mid x, y \\in \\mathbb{Z},\\ ax + by > 0 \\}$。只要 $a, b$ 不全为 $0$，取 $x = \\pm 1$ 就能放进一个正整数，因此 $S$ 非空。参见 Lemma 5.19 与练习 q-ch5-1。\n\n```c\nint gcd_step(int a, int b) {\n  return b == 0 ? a : gcd_step(b, a % b);\n}\n```",
              tool_calls: [
                {
                  id: "tc_plan_1",
                  type: "function",
                  function: {
                    name: "lh_plan_init",
                    arguments: JSON.stringify({
                      goalTitle: "裴蜀引理构造链",
                      nodes: [
                        { id: "n1", title: "正线性组合集非空与最小元", summary: "S 非空故有最小正整数 d", deps: [], conceptRef: "j1ac:ch5:02cf69b1" },
                        { id: "n2", title: "带余除法反证 d 整除 a, b", summary: "若 r > 0 则 r 也在 S 中且更小", deps: ["n1"] }
                      ]
                    })
                  }
                },
                {
                  id: "tc_check_1",
                  type: "function",
                  function: {
                    name: "lh_pose_check",
                    arguments: JSON.stringify({
                      nodeId: "n1",
                      stepClaim: "最小元 d = ax_0 + by_0 除以 a 的余数 r 仍属于线性组合",
                      format: "mcq",
                      prompt: "设 $d = ax_0 + by_0$ 是 $S$ 中最小正整数，把 $a$ 除以 $d$ 写成 $a = qd + r$（$0 \\le r < d$），则 $r$ 可以写成什么？",
                      options: ["$a(1 - qx_0) + b(-qy_0)$", "$a(1 + qx_0) + b(qy_0)$", "无法写成 $a, b$ 的整数线性组合"],
                      correctIndex: 0
                    })
                  }
                }
              ]
            },
            finish_reason: "tool_calls"
          }
        ],
        usage: { prompt_tokens: 1480, completion_tokens: 220, prompt_cache_hit_tokens: 1036, prompt_cache_miss_tokens: 444 }
      };
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(payload)
    });
  });

  const entryUrl = pathToFileURL(path.join(ROOT, "index.html")).href;
  await page.goto(entryUrl + "#/j1ac/harness");
  await page.addStyleTag({ content: "*, *::before, *::after { transition-duration: 0s !important; animation-duration: 0s !important; }" });
  await page.waitForFunction(() => window.LearnHarness && window.LearnHarness.themes && window.LearnHarness.view && window.LearnHarness.graphUi && window.LearnHarness.ui);
  await page.evaluate(async () => {
    await window.LearnHarness.ui.ensureStore();
    const s = window.LearnHarness.store;
    const active = s.getActiveProfile();
    await s.saveProfile(Object.assign({}, active, {
      baseUrl: "https://api.mock-lh.local/v1",
      model: "deepseek-chat",
      keyless: true
    }));
  });

  // 1. Set Graphite Dark theme & start a Teach session
  await page.evaluate(() => window.LearnHarness.themes.setTheme("graphite-dark"));
  await page.waitForSelector("#lhLaunchGoal");
  await page.fill("#lhLaunchGoal", "从带余除法出发推导裴蜀引理，并理解回代构造");
  await page.click('[data-lh-action="start-teach"]');
  await page.waitForSelector('.lh-dock [data-lh-action="dont-know"]');

  // Screenshot 1: Probe dock with honest "I don't know" in Graphite Studio Dark (#141414)
  await page.screenshot({ path: path.join(OUT, "01-probe-graphite-dark.png") });

  // 2. Click honest "I don't know" -> triggers handoff + inline plan + check + stats bar
  await page.click('.lh-dock [data-lh-action="dont-know"]');
  await page.waitForSelector(".lh-inline-plan");

  // Add a synthetic compaction summary on earlier message + expand stats popover + cite selection
  await page.evaluate(async () => {
    const s = window.LearnHarness.store;
    const chat = s.listChats({ courseId: "j1ac" })[0];
    const firstAst = chat.messages.find((m) => m.role === "assistant");
    chat.summary = "学习者在探测阶段诚实标记带余除法余数条件边界，已切换至从正线性组合非空性出发的单步推导。";
    chat.summaryThroughId = firstAst.id;
    await s.saveChat(chat);
    window.APP.refresh();
  });
  await page.waitForSelector("details.lh-compaction-cut");

  // Select text and insert Citation Chip into Dock
  await page.evaluate(() => {
    const prose = Array.from(document.querySelectorAll(".lh-turn-prose")).pop();
    const range = document.createRange();
    range.selectNodeContents(prose.querySelector("p") || prose);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    prose.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, clientX: 520, clientY: 360 }));
  });
  await page.waitForSelector('#lhSelPopover.open [data-lh-action="cite-selection"]');
  await page.click('#lhSelPopover [data-lh-action="cite-selection"]');
  await page.waitForSelector(".lh-dock .lh-cite-chip");
  await page.click('[data-lh-action="toggle-session-stats"]');
  await page.waitForSelector(".lh-stats-popover");

  // Screenshot 2: Continuous Monograph Stream + Compaction Cut + Inline Plan + Cite Chip + Session Stats (Graphite Dark)
  await page.screenshot({ path: path.join(OUT, "02-monograph-workbench-dark.png") });

  // 3. Switch to Oxford Vellum Light + Focus Mode (Mod+B collapsed sidebar) + Frosted Side Companion on older step ("Go to current step ->")
  await page.evaluate(() => window.LearnHarness.themes.setTheme("oxford-light"));
  await page.keyboard.press("Control+b");
  await page.evaluate(() => {
    const firstStepBtn = document.querySelector('.lh-step-side-btn[data-lh-action="open-step-side"]');
    if (firstStepBtn) firstStepBtn.click();
  });
  await page.waitForSelector('#lhSidePanel.open [data-lh-action="side-goto-current"]');
  await page.screenshot({ path: path.join(OUT, "03-focus-oxford-light-side.png") });
  await page.click('[data-lh-action="close-side"]');
  await page.keyboard.press("Control+b"); // restore sidebar

  // 4. Open Appearance & 12-Color Theme Studio (Catppuccin Mocha preview)
  await page.evaluate(() => window.LearnHarness.themes.setTheme("catppuccin-mocha"));
  await page.click('[data-lh-action="open-appearance"]');
  await page.waitForSelector(".lh-theme-card");
  await page.screenshot({ path: path.join(OUT, "04-appearance-studio-mocha.png") });
  await page.click('[data-lh-action="close-settings"]');

  // 5. Open '?' Keyboard Shortcuts Cheat Sheet
  await page.keyboard.press("?");
  await page.waitForSelector("#lhShortcutsBackdrop.open");
  await page.screenshot({ path: path.join(OUT, "05-shortcuts-modal.png") });
  await page.keyboard.press("Escape");

  // 6. Knowledge Graph Canvas (balanced <=6-col sub-rows + hyperedge junctions + search spotlight)
  await page.evaluate(() => window.LearnHarness.themes.setTheme("graphite-dark"));
  await page.evaluate(() => window.APP.navigate("harness-graph"));
  await page.waitForSelector(".lh-course-node");
  await page.fill("#lhGraphSearchInput", "Bézout");
  const junctionCount = await page.locator(".lh-graph-junction").count();
  assert.ok(junctionCount >= 3, `Expected >= 3 joint-premise junctions in j1ac, got ${junctionCount}`);
  const svgCheck = await page.locator(".lh-course-svg-wrap svg").evaluate((el) => ({
    renderedW: el.getBoundingClientRect().width,
    nativeW: el.width.baseVal.value
  }));
  assert.ok(svgCheck.renderedW >= svgCheck.nativeW - 1, "Default zoom=1 keeps 1:1 native SVG text scale");
  await page.screenshot({ path: path.join(OUT, "06-graph-canvas-junctions-dark.png") });

  // 7. Switch to Chains Explorer View + expand chapter & derivation premises + check 2 nodes
  await page.click('[data-lh-action="graph-view-mode"][data-lh-mode="chains"]');
  await page.fill("#lhGraphSearchInput", "");
  await page.waitForSelector(".lh-chain-tree");
  await page.evaluate(() => {
    const chRows = document.querySelectorAll('[data-lh-action="chains-toggle-chapter"]');
    if (chRows[4]) chRows[4].click(); // ch5
    else if (chRows[0]) chRows[0].click();
  });
  await page.waitForSelector(".lh-chain-node");
  await page.evaluate(() => {
    const toggles = document.querySelectorAll('[data-lh-action="chains-toggle-derivation"]');
    if (toggles[0]) toggles[0].click();
    const checks = document.querySelectorAll('.lh-chain-check[data-lh-action="chains-toggle-check"]');
    if (checks[0]) checks[0].click();
    if (checks[1]) checks[1].click();
  });
  await page.waitForSelector(".lh-chains-selection-bar");
  await page.screenshot({ path: path.join(OUT, "07-chains-explorer-dark.png") });

  // 8. CourseHub Lecture Chapter View in Rosé Pine Dawn (verifying whole-site shell & card/code chrome melt)
  await page.evaluate(() => window.LearnHarness.themes.setTheme("rose-pine-dawn"));
  await page.evaluate(() => window.APP.navigate("ch5"));
  await page.waitForSelector(".concept-card");
  await page.screenshot({ path: path.join(OUT, "08-lecture-rose-pine-dawn.png") });

  // 9. Mobile 390px responsiveness check
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.APP.navigate("harness"));
  await page.waitForSelector(".lh-dock");
  const mobileMetrics = await page.evaluate(() => ({
    innerW: window.innerWidth,
    scrollW: document.documentElement.scrollWidth,
    wide: [...document.querySelectorAll("*")]
      .filter((e) => e.getBoundingClientRect().right > window.innerWidth + 2)
      .slice(0, 12)
      .map((e) => ({
        tag: e.tagName,
        id: e.id,
        cls: String(e.className).slice(0, 50),
        left: Math.round(e.getBoundingClientRect().left),
        right: Math.round(e.getBoundingClientRect().right)
      }))
  }));
  assert.ok(mobileMetrics.scrollW <= mobileMetrics.innerW + 2, `Mobile overflow: ${JSON.stringify(mobileMetrics)}`);
  await page.screenshot({ path: path.join(OUT, "09-mobile-workbench.png") });

  assert.equal(errors.length, 0, "Unexpected runtime errors:\n" + errors.join("\n"));
  fs.writeFileSync(
    path.join(OUT, "browser-result.json"),
    JSON.stringify({ passed: true, junctionCount, svgCheck, mobileMetrics, screenshots: fs.readdirSync(OUT).filter((f) => f.endsWith(".png")) }, null, 2)
  );
  console.log("PASS Phase 4 browser visual & interaction E2E; screenshots=" + fs.readdirSync(OUT).filter((f) => f.endsWith(".png")).length);
  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});

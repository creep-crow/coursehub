"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");

const ROOT = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const playwrightPath = process.env.LH_PLAYWRIGHT_MODULE || require.resolve("playwright-core", {
  paths: [path.join(ROOT, ".wave-tools"), __dirname]
});
const { chromium } = require(playwrightPath);
const launchOptions = { chromiumSandbox: true };
if (process.env.LH_CHROME_EXECUTABLE) launchOptions.executablePath = path.resolve(process.env.LH_CHROME_EXECUTABLE);
// A common output root keeps each phase's screenshots and result file together.
const outputRoot = process.env.LH_BROWSER_OUT || path.join(ROOT, "docs/course-work/harness");
const OUT = path.resolve(outputRoot, "phase4-screenshots");
fs.mkdirSync(OUT, { recursive: true });

// Use a fresh page with the normal transition durations for the core layout checks.
async function checkCourseLayout(page, entryUrl) {
  const findings = [];
  const check = (ok, detail) => { if (!ok) findings.push(detail); };
  const go = async (hash, selector) => {
    await page.goto(entryUrl + hash);
    await page.waitForSelector(selector, { state: "attached" });
  };
  async function resize(width) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await Promise.allSettled(Array.from(document.getAnimations()).filter(a => a instanceof CSSTransition).map(a => a.finished));
    });
  }
  async function mode(value) {
    await page.locator(`#appHeader [data-lang="${value}"]`).click();
    await page.mouse.move(1, 1);
  }
  await resize(1440);
  await go("#/j1ac", ".hero-banner");
  await page.evaluate(() => window.LearnHarness.themes.setTheme("graphite-dark"));
  const headerMetrics = {};
  for (const language of ["bilingual", "en", "zh"]) {
    await mode(language);
    await resize(1440);
    const metrics = await page.evaluate(() => {
      const header = document.querySelector("#appHeader").getBoundingClientRect();
      const select = document.querySelector("#courseSwitcher").getBoundingClientRect();
      // Let the browser composite each CSS color, including wide-gamut or alpha colors.
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      function luminance() {
        const rgb = Array.from(ctx.getImageData(0, 0, 1, 1).data).slice(0, 3).map(byte => {
          const s = byte / 255;
          return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
      }
      const contrast = Array.from(document.querySelectorAll("#appHeader .lang-btn:not(.active)"), button => {
        const layers = [];
        for (let el = button; el; el = el.parentElement) layers.unshift(getComputedStyle(el).backgroundColor);
        for (const color of ["white", ...layers]) { ctx.fillStyle = color; ctx.fillRect(0, 0, 1, 1); }
        const bg = luminance();
        ctx.fillStyle = getComputedStyle(button).color;
        ctx.fillRect(0, 0, 1, 1);
        const fg = luminance();
        return (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
      });
      return { top: select.top, bottom: select.bottom, headerTop: header.top, headerBottom: header.bottom, contrast };
    });
    headerMetrics[language] = metrics;
    check(metrics.bottom > metrics.top && metrics.top >= metrics.headerTop - 1 && metrics.bottom <= metrics.headerBottom + 1,
      `${language} course selector extends outside its header: ${JSON.stringify(metrics)}`);
    check(metrics.contrast.length === 2 && metrics.contrast.every(ratio => ratio >= 4.5),
      `${language} dark inactive language-button contrast: ${metrics.contrast.join(", ")}`);
  }

  for (const [hash, selector, en, zh] of [
    ["#/", "#hub-details h2", /Course Hub/i, /课程中心/],
    ["#/sas/ch4", "#chapter-details h2", /Infinite Series/i, /无穷级数/],
    ["#/sas/ch4", ".section-header", /Partial Sums/i, /部分和/]
  ]) {
    await go(hash, selector);
    for (const language of ["en", "zh", "bilingual"]) {
      await mode(language);
      const heading = await page.locator(selector).first().innerText();
      check(en.test(heading) === (language !== "zh") && zh.test(heading) === (language !== "en"),
        `${hash} ${selector} (${language}): ${heading}`);
    }
  }

  const routeMetrics = {};
  for (const [hash, ready] of [["#/sas/ch4", "#chapter-details"], ["#/mfc/labs", "#mfc_ch1_set"], ["#/sas/labs", ".lab-card"]]) {
    await go(hash, ready);
    for (const width of [375, 1440]) {
      await resize(width);
      const metrics = await page.evaluate(() => {
        const rect = el => { const { left, right, width } = el.getBoundingClientRect(); return { left, right, width }; };
        const main = document.getElementById("mainContent");
        const sidebar = document.getElementById("appSidebar");
        const tables = Array.from(main.querySelectorAll("table")).filter(el => el.getClientRects().length);
        const inaccessible = tables.filter(table => {
          let scroll = table;
          while (scroll !== main && scroll && !(/^(auto|scroll)$/.test(getComputedStyle(scroll).overflowX) && scroll.scrollWidth > scroll.clientWidth + 1)) scroll = scroll.parentElement;
          const bounds = rect(table);
          if (!scroll || scroll === main) return bounds.left < -1 || bounds.right > innerWidth + 1;
          const outer = rect(scroll);
          scroll.focus({ preventScroll: true });
          return outer.left < -1 || outer.right > innerWidth + 1 || document.activeElement !== scroll;
        }).map(table => table.textContent.trim().slice(0, 60));
        return { viewport: document.documentElement.clientWidth, main: rect(main), sidebar: rect(sidebar), tables: tables.length, inaccessible };
      });
      routeMetrics[`${hash} ${width}`] = metrics;
      check(metrics.main.width > width / 2 && metrics.main.left >= -1 && metrics.main.right <= metrics.viewport + 1,
        `${hash} ${width}px main: ${JSON.stringify(metrics.main)}`);
      check(width === 375 ? metrics.sidebar.right <= 1 : metrics.sidebar.width > 0 && metrics.sidebar.left >= -1 && metrics.sidebar.right <= metrics.main.left + 1,
        `${hash} ${width}px settled sidebar: ${JSON.stringify(metrics.sidebar)}`);
      if (width === 375) {
        if (hash.startsWith("#/sas")) check(metrics.tables > 0, `${hash} table fixture missing`);
        check(!metrics.inaccessible.length, `${hash} inaccessible or unclipped wide tables: ${metrics.inaccessible.join(", ")}`);
      }
    }
  }
  await go("#/sas/harness", ".lh-launch-panel .lh-alert.warn");
  await mode("en");
  const setupNotice = await page.locator(".lh-launch-panel .lh-alert.warn").first().innerText();
  const settings = page.locator("#lhHeaderSettingsBtn");
  check(setupNotice.includes("Enter the API base URL.") && !/\p{Script=Han}/u.test(setupNotice), `English setup notice: ${setupNotice}`);
  check(/^AI settings$/i.test(await settings.getAttribute("aria-label")) && /AI settings/i.test(await settings.innerText()),
    "The English settings button must have a visible label and accessible name");
  assert.deepEqual(findings, [], "Course layout or language regressions");
  return { headerMetrics, routeMetrics, setupNotice };
}

(async () => {
  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({ viewport: { width: 1440, height: 920 } });
  const page = await context.newPage();

  const errors = [];
  page.on("pageerror", (err) => errors.push("pageerror: " + err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push("console.error: " + msg.text());
  });

  await page.route(/^https?:/, route => route.abort());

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
                      targetConceptId: "j1ac:ch5:f36ebc72",
                      explanation: "For d > 0, choosing q as the floor of a/d gives 0 <= a - qd < d.",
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
                      targetConceptId: "j1ac:ch5:02cf69b1",
                      explanation: "From a = qd + r and d = ax0 + by0, substitution gives r = a(1 - qx0) + b(-qy0).",
                      questionPhase: "check",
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
  await page.locator('#lhSidePanel button[data-lh-action="close-side"]').click();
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
  const chapter = page.locator('[data-lh-action="chains-toggle-chapter"][data-lh-chapter="ch5"]');
  if (await chapter.getAttribute("aria-expanded") !== "true") await chapter.click();
  await page.waitForSelector(".lh-chain-node");
  await page.locator('[data-lh-action="chains-toggle-derivation"]').first().click();
  const checks = page.locator('.lh-chain-check[data-lh-action="chains-toggle-check"]');
  await checks.nth(0).check();
  await checks.nth(1).check();
  assert.equal(await page.locator('.lh-chain-check:checked').count(), 2);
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

  const coreContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const corePage = await coreContext.newPage();
  corePage.on("pageerror", err => errors.push("pageerror: " + err.message));
  await corePage.route(/^https?:/, route => route.abort());
  const coreLayout = await checkCourseLayout(corePage, entryUrl);
  await coreContext.close();
  assert.equal(errors.length, 0, "Unexpected runtime errors:\n" + errors.join("\n"));
  fs.writeFileSync(
    path.join(OUT, "browser-result.json"),
    JSON.stringify({ passed: true, coreLayout, junctionCount, svgCheck, mobileMetrics, screenshots: fs.readdirSync(OUT).filter((f) => f.endsWith(".png")) }, null, 2)
  );
  console.log("PASS Phase 4 browser visual & interaction E2E; screenshots=" + fs.readdirSync(OUT).filter((f) => f.endsWith(".png")).length);
  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});

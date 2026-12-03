"use strict";
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const playwrightPath = process.env.LH_PLAYWRIGHT_MODULE || require.resolve("playwright-core", {
  paths: [path.join(ROOT, ".wave-tools"), __dirname]
});
const { chromium } = require(playwrightPath);
const launchOptions = { chromiumSandbox: true };
if (process.env.LH_CHROME_EXECUTABLE) launchOptions.executablePath = path.resolve(process.env.LH_CHROME_EXECUTABLE);
// A common output root keeps each phase's screenshots and result file together.
const outputRoot = process.env.LH_BROWSER_OUT || path.join(ROOT, "docs/course-work/harness");
const OUT = path.resolve(outputRoot, "phase2-screenshots");
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const browser = await chromium.launch(launchOptions);
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/^https?:/, route => route.abort());
  let calls = 0;
  await page.route('https://phase2.example.test/**', async r => {
    calls++;
    const tool = (name, args, content = '') => ({ choices: [{ message: { role: 'assistant', content, tool_calls: [{ id: 'call_' + calls, type: 'function', function: { name, arguments: JSON.stringify(args) } }] }, finish_reason: 'tool_calls' }] });
    const text = content => ({ choices: [{ message: { role: 'assistant', content }, finish_reason: 'stop' }], usage: { prompt_tokens: 50, completion_tokens: 30 } });
    let response;
    if (calls === 1) response = tool('lh_pose_problem', { targetConceptId: 'j1ac:ch5:12dd84bf', questionPhase: 'check', title: '整数判断', type: 'mcq', difficulty: 'easy', statement: '已知整数 $a=12$、$b=18$。以下哪个数是它们的最大公因数？', options: ['3', '6', '12'], correctIndex: 1, solution: '用带余除法：$18=12+6$，$12=2\\times6$，因此最大公因数为 $6$。' }, '先独立判断，再写下你选择的理由。');
    else if (calls === 2) response = tool('lh_conclude_problem', { outcome: 'solved', feedback: '你找到了最后一个非零余数，并说明它为什么同时整除两个数。', recallCue: '最大公因数在一次带余相除后保持不变。', solution: '$18=1\\times12+6$，$12=2\\times6$，所以 $\\gcd(12,18)=6$。' });
    else if (calls === 3) response = text(JSON.stringify({ propositions: [{ tempId: 't1', title: '欧几里得算法的不变量', statement: '若 a=qb+r，则 gcd(a,b)=gcd(b,r)。', premises: [], reasoning: 'a、b 的公因数也整除 r=a-qb；b、r 的公因数也整除 a=qb+r。' }] }));
    else if (calls === 4) response = text(JSON.stringify({ reviews: [{ tempId: 't1', decision: 'different', matchId: null, identityReason: '新命题描述算法不变量，已有节点只给出整除定义。' }] }));
    else response = text('例如 $18=12+6$。一个数若同时整除 18 与 12，也一定整除它们的差 6。反方向同理，所以公因数集合没有改变。');
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(response) });
  });
  await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + '#/j1ac/harness-practice');
  await page.addStyleTag({ content: '*, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }' });
  await page.waitForFunction(() => window.APP && window.LearnHarness?.ui && CourseHub.get('j1ac')?.data.graph);
  await page.evaluate(async () => { const L = LearnHarness; await L.ui.ensureStore(); const p = L.store.getActiveProfile(); await L.store.saveProfile({ ...p, baseUrl: 'https://phase2.example.test/v1', model: 'browser-test', keyless: true }); await L.store.saveProposition({ id: 'base-divides', courseId: 'j1ac', title: '整除的定义', statement: 'd 整除 a 表示 a 是 d 的整数倍。', premises: [], reasoning: '', sourceChatIds: [] }); APP.refresh(); });
  await page.waitForSelector('#lhPracticeChapter');
  await page.selectOption('#lhPracticeChapter', 'ch5');
  await page.click('[data-lh-action="start-practice"]');
  await page.click('[data-lh-check-reveal]');
  await page.waitForSelector('.lh-mcq-option');
  async function screenshot(name) { for (const theme of ['light', 'dark']) { await page.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme); await page.screenshot({ path: path.join(OUT, name + '-' + theme + '.png') }); } }
  await screenshot('01-practice');
  await page.locator('.lh-mcq-option').filter({ has: page.locator('input[data-lh-orig-index="1"]') }).click();
  await page.locator('input[name="lhConfidenceStop"]').last().check();
  await page.fill('#lhDockThinking', '18 除以 12 余 6，12 除以 6 余 0，最后非零余数是 6。');
  await page.click('.lh-dock [data-lh-action="submit-answer"]');
  await page.waitForSelector('[data-lh-action="extract-chat"]');
  await screenshot('02-conclusion');
  await page.click('[data-lh-action="extract-chat"]');
  await page.waitForFunction(() => LearnHarness.store.listCandidates({ courseId: 'j1ac', status: 'pending' }).length === 1);
  await page.evaluate(() => APP.navigate('harness-evidence'));
  await page.waitForSelector('.lh-tl-item');
  await screenshot('03-evidence');
  await page.evaluate(() => APP.navigate('harness-graph'));
  await page.waitForSelector('.lh-course-node');
  const graphSize = await page.locator('.lh-course-svg-wrap svg').evaluate(e => ({ width: e.getBoundingClientRect().width, native: e.width.baseVal.value }));
  assert.ok(graphSize.width >= graphSize.native - 1, 'Graph labels are scaled down');
  await screenshot('04-graph');
  await page.locator('[data-lh-action="confirm-candidate"]').scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(OUT, '05-inbox-dark.png') });
  await page.click('[data-lh-action="confirm-candidate"]');
  await page.waitForFunction(() => LearnHarness.store.listPropositions({ courseId: 'j1ac' }).length === 2);
  await page.evaluate(() => APP.navigate('harness-evidence'));
  await page.waitForSelector('.lh-tl-item');
  const sizes = [];
  for (const width of [320, 390, 768, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    const size = await page.evaluate(() => {
      const header = document.querySelector('.app-header').getBoundingClientRect();
      const controls = [...document.querySelectorAll('.header-left, .header-controls > *')].map(e => { const r = e.getBoundingClientRect(); return { id: e.id || e.className, x: r.x, y: r.y, right: r.right, bottom: r.bottom }; });
      return { width: innerWidth, scroll: document.documentElement.scrollWidth, headerBottom: header.bottom, sidebarRight: document.querySelector('.app-sidebar').getBoundingClientRect().right, mainTop: document.querySelector('.app-main').getBoundingClientRect().top, controls };
    });
    assert.ok(size.scroll <= width + 2, 'Mobile page overflows: ' + JSON.stringify(size));
    assert.ok(size.mainTop >= size.headerBottom - 1, 'Header covers content');
    if (width <= 820) assert.ok(size.sidebarRight <= 1, 'Closed sidebar covers content');
    for (const c of size.controls) assert.ok(c.x >= -1 && c.right <= width + 1 && c.y >= -1 && c.bottom <= size.headerBottom + 1, 'Header control is clipped: ' + JSON.stringify(c));
    sizes.push(size);
    if (width === 390) await page.screenshot({ path: path.join(OUT, '06-mobile-evidence-dark.png') });
  }
  await page.reload();
  await page.waitForFunction(() => LearnHarness.ui && CourseHub.get('j1ac')?.data.graph);
  await page.evaluate(() => LearnHarness.ui.ensureStore());
  assert.equal(await page.evaluate(() => LearnHarness.store.listPropositions({ courseId:'j1ac' }).length), 2);
  assert.equal(await page.evaluate(() => LearnHarness.store.listCandidates({ courseId:'j1ac', status:'confirmed' }).length), 1);
  assert.equal(errors.length, 0, errors.join('\n'));
  fs.writeFileSync(path.join(OUT, 'browser-result.json'), JSON.stringify({ passed:true, mockModel:true, calls, screenshots:fs.readdirSync(OUT).filter(n=>n.endsWith('.png')), viewports:sizes, graph:graphSize, errors }, null, 2));
  console.log('PASS file:// browser flow: practice -> local grading -> extraction -> inbox confirmation -> reload; screenshots=' + fs.readdirSync(OUT).filter(n=>n.endsWith('.png')).length);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });

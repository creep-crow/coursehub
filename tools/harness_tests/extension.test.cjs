/* Tests for CourseHub extension point (hub.js + app.js) & zero-impact guarantee. */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const H = require("./_load.cjs");
const { assert } = H;

const jsdom = H.tryRequire("jsdom");

function readText(rel) {
  return fs.readFileSync(path.join(H.ROOT, rel), "utf8");
}

function stripHtmlAssets(html) {
  return html
    .replace(/<link\b[^>]*>/gi, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

async function flush(ticks = 6) {
  for (let i = 0; i < ticks; i++) {
    await new Promise((r) => setTimeout(r, 0));
  }
}

async function bootAppWindow({ useBaseline, courses }) {
  const { JSDOM } = jsdom;
  const htmlRel = useBaseline ? "tools/harness_tests/fixtures/baseline/index.html" : "index.html";
  const hubRel = useBaseline ? "tools/harness_tests/fixtures/baseline/hub.js" : "assets/core/hub.js";
  const appRel = useBaseline ? "tools/harness_tests/fixtures/baseline/app.js" : "assets/core/app.js";

  const cleanHtml = stripHtmlAssets(readText(htmlRel));
  const dom = new JSDOM(cleanHtml, {
    url: "https://coursehub.local/",
    runScripts: "outside-only",
    pretendToBeVisual: true
  });
  const win = dom.window;

  Object.defineProperty(win, "localStorage", { value: H.createStorage(), configurable: true });
  win.scrollTo = () => {};
  win.renderMathInElement = () => {};
  win.history.replaceState = (s, t, url) => {
    if (typeof url === "string" && url.startsWith("#")) {
      win.location.hash = url;
    }
  };

  // Deterministic Math.random for proof-id generation
  let seed = 1;
  win.Math.random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  win.__resetSeed = () => {
    seed = 1;
  };

  // Intercept <script> injection from hub.js so loadRegistry/loadCourse load real course files from disk
  const origAppend = win.HTMLHeadElement.prototype.appendChild;
  win.HTMLHeadElement.prototype.appendChild = function (el) {
    if (el && el.tagName === "SCRIPT" && el.src) {
      const rel = String(el.src).replace(/^https?:\/\/[^/]+\//, "").replace(/^\/+/, "");
      try {
        const code = readText(rel);
        win.eval(code);
        queueMicrotask(() => el.onload && el.onload());
      } catch (err) {
        queueMicrotask(() => el.onerror && el.onerror(err));
      }
      return el;
    }
    return origAppend.call(this, el);
  };

  win.eval(readText(hubRel));
  win.CourseHub.configure({ courses: courses || ["courses/j1ac/"] });
  win.eval(readText(appRel));
  await flush(10);
  return dom;
}

H.test("CourseHub.fingerprint & registerExtension unit tests", () => {
  const ctx = H.createContext();
  H.loadFiles(ctx, ["assets/core/hub.js"]);
  const Hub = ctx.CourseHub;

  const fp1 = Hub.fingerprint("theorem|Bézout's Identity");
  const fp2 = Hub.fingerprint("theorem|Bézout's Identity");
  const fp3 = Hub.fingerprint("definition|集合与关系 · Sets");
  assert.equal(fp1, fp2);
  assert.match(fp1, /^[0-9a-f]{8}$/);
  assert.match(fp3, /^[0-9a-f]{8}$/);
  assert.notEqual(fp1, fp3);
  assert.notEqual(Hub.fingerprint("a"), Hub.fingerprint("b"));

  assert.deepEqual(Array.from(Hub.extensions()), []);
  Hub.registerExtension({ id: "ext-a", tag: 1 });
  Hub.registerExtension({ id: "ext-b", tag: 2 });
  Hub.registerExtension({ id: "ext-a", tag: 3 }); // overwrite same id
  const list = Hub.extensions();
  assert.equal(list.length, 2);
  assert.equal(list.find((e) => e.id === "ext-a").tag, 3);
});

H.test("no extensions: responsive routes retain baseline navigation and study material", async () => {
  if (!jsdom) return H.skip("jsdom not installed");

  const baseDom = await bootAppWindow({ useBaseline: true });
  const modDom = await bootAppWindow({ useBaseline: false });

  async function captureRoute(dom, hash, afterNav) {
    const win = dom.window;
    win.__resetSeed();
    if (win.location.hash !== hash) {
      win.location.hash = hash;
      await flush(8);
    }
    if (afterNav) {
      win.__resetSeed();
      await afterNav(win);
      await flush(4);
    }
    // Desktop and phone use different controls for the same destinations and course material.
    const main = win.document.getElementById("mainContent");
    const sidebar = win.document.getElementById("appSidebar");
    const texts = selector => Array.from(main.querySelectorAll(selector), el => el.textContent.trim());
    return {
      destinations: Array.from(sidebar.querySelectorAll(".nav-item"), el => [
        el.dataset.course, el.dataset.target, el.classList.contains("active")
      ]),
      headings: texts(".chapter-overview-card h3, .section-header h3"),
      passages: texts(".lang-col > div"),
      questionIds: Array.from(main.querySelectorAll(".question-card"), el => el.id),
      solutionIds: Array.from(main.querySelectorAll(".solution-box"), el => el.id),
      extensionSlots: main.querySelectorAll(".lh-card-slot").length
    };
  }

  const routes = [
    ["home", "#/"],
    ["overview", "#/j1ac"],
    ["ch5-concepts", "#/j1ac/ch5", (w) => w.APP.setChapterTab("concepts")],
    ["ch5-exercises", "#/j1ac/ch5", (w) => w.APP.setChapterTab("exercises")],
    ["ch5-practice", "#/j1ac/ch5", (w) => w.APP.setChapterTab("practice")],
    ["practice", "#/j1ac/practice"],
    ["past-exams", "#/j1ac/past-exams"],
    [
      "search-bezout",
      "#/j1ac",
      (w) => {
        const inp = w.document.getElementById("globalSearchInput");
        inp.value = "Bézout";
        inp.dispatchEvent(new w.Event("input", { bubbles: true }));
        inp.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      }
    ]
  ];

  for (const [label, hash, fn] of routes) {
    const b = await captureRoute(baseDom, hash, fn);
    const m = await captureRoute(modDom, hash, fn);
    if (hash.startsWith("#/j1ac")) {
      // The historical fixture rendered its course-directory link with a missing target.
      // Check the repaired destination before comparing the rest of the navigation.
      const oldHome = b.destinations.find(item => item[0] === undefined && item[1] === "");
      assert.ok(oldHome, `baseline course directory link on ${label}`);
      oldHome[0] = "";
      oldHome[1] = undefined;
      assert.ok(m.destinations.some(item => item[0] === "" && item[1] === undefined),
        `course directory must be reachable on ${label}`);
    }
    for (const key of Object.keys(b)) {
      assert.deepEqual(m[key], b[key], `${key} mismatch on ${label}`);
    }
    if (label === "ch5-concepts") assert.ok(m.passages.length > 0);
    if (label === "past-exams") assert.ok(m.solutionIds.length > 0);
    if (label === "search-bezout") assert.ok(m.passages.some(p => p.includes("Bézout")));
  }

  assert.equal(modDom.window.document.getElementById("lhHeaderSlot"), null, "lhHeaderSlot must not exist with no extensions");
  baseDom.window.close();
  modDom.window.close();
});

H.test("extension hooks: views, sidebar, headerControls, cardActions, afterRender & error isolation", async () => {
  if (!jsdom) return H.skip("jsdom not installed");

  const dom = await bootAppWindow({ useBaseline: false });
  const win = dom.window;
  const capturedCards = [];
  const afterRenderCalls = [];

  win.CourseHub.registerExtension({
    id: "test-tutor",
    views: {
      harness: {
        icon: "🤖",
        navZh: "AI 伴学",
        navEn: "AI Tutor",
        render(ctx) {
          assert.equal(ctx.courseId, "j1ac");
          assert.equal(ctx.view, "harness");
          assert.ok(ctx.course && ctx.course.id === "j1ac");
          assert.equal(typeof ctx.helpers.escapeHtml, "function");
          assert.equal(typeof ctx.helpers.bilingualBlock, "function");
          assert.equal(typeof ctx.helpers.formatRichText, "function");
          assert.equal(typeof ctx.helpers.renderMathInContainer, "function");
          return `<div id="extHarnessView">Hello ${ctx.helpers.escapeHtml(ctx.courseId)}</div>`;
        }
      }
    },
    headerControls(ctx) {
      return `<button id="lhTestHdrBtn">${ctx.courseId || "home"}</button>`;
    },
    cardActions(card) {
      capturedCards.push(card);
      return `<button class="t">x</button>`;
    },
    afterRender(ctx, mainEl) {
      afterRenderCalls.push({ view: ctx.view, hasMain: Boolean(mainEl && mainEl.id === "mainContent") });
    }
  });

  // 1. Extension view route
  win.location.hash = "#/j1ac/harness";
  await flush(8);
  assert.ok(win.document.getElementById("extHarnessView"), "extension view should render");
  const sidebarHtml = win.document.getElementById("appSidebar").innerHTML;
  assert.ok(Array.from(win.document.querySelectorAll("#appSidebar .sidebar-group-label"), el => el.textContent)
    .some(label => /AI 伴学\s*·\s*AI tutor/i.test(label)), "sidebar should include the bilingual AI tutor group");
  assert.ok(sidebarHtml.includes('data-target="harness"'), "sidebar should include harness navItem");
  const hdrSlot = win.document.getElementById("lhHeaderSlot");
  assert.ok(hdrSlot, "lhHeaderSlot should exist");
  assert.equal(win.document.querySelector(".header-controls").firstElementChild, hdrSlot);
  assert.ok(hdrSlot.innerHTML.includes("lhTestHdrBtn"));
  assert.ok(afterRenderCalls.some((c) => c.view === "harness" && c.hasMain));

  // 2. Cards across ch5 tabs + past-exams
  capturedCards.length = 0;
  win.location.hash = "#/j1ac/ch5";
  await flush(8);
  assert.ok(win.document.querySelector(".concept-card .lh-card-slot button.t"), "concept card should have lh-card-slot");

  win.APP.setChapterTab("exercises");
  await flush(4);
  assert.ok(win.document.querySelector(".question-card .lh-card-slot button.t"), "lecture card should have lh-card-slot");

  win.APP.setChapterTab("practice");
  await flush(4);
  assert.ok(win.document.querySelector(".question-card .lh-card-slot button.t"), "practice card should have lh-card-slot");

  win.location.hash = "#/j1ac/past-exams";
  await flush(8);
  assert.ok(win.document.querySelector(".question-card .lh-card-slot button.t"), "past-exam card should have lh-card-slot");

  const conceptCard = capturedCards.find((c) => c.kind === "concept");
  const lectureCard = capturedCards.find((c) => c.kind === "lecture");
  const practiceCard = capturedCards.find((c) => c.kind === "practice");
  const pastExamCard = capturedCards.find((c) => c.kind === "pastExam");
  assert.ok(conceptCard && lectureCard && practiceCard && pastExamCard);
  assert.match(conceptCard.id, /^j1ac:ch5:[0-9a-f]{8}$/);
  assert.equal(conceptCard.chapterKey, "ch5");
  assert.equal(practiceCard.chapterKey, "ch5");
  assert.equal(lectureCard.chapterKey, "ch5");
  assert.equal(pastExamCard.chapterKey, null);
  assert.match(pastExamCard.id, /^j1ac:exam:/);

  // Verify visibleText does not leak solutionEn
  const ch5 = win.CourseHub.get("j1ac").data.ch5;
  const qSample = ch5.practiceQuestions.find((q) => q.id === practiceCard.id && q.solutionEn);
  assert.ok(qSample, "should find matching practice question");
  const solSnippet = qSample.solutionEn.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 40);
  assert.ok(solSnippet.length >= 10);
  assert.equal(practiceCard.visibleText.includes(solSnippet), false, "visibleText must not contain solution text");

  // 3. Throwing extension must not break rendering
  const origErr = win.console.error;
  win.console.error = () => {};
  win.CourseHub.registerExtension({
    id: "broken-ext",
    views: {
      bad: {
        icon: "💥",
        navZh: "Bad",
        render() {
          throw new Error("view boom");
        }
      }
    },
    headerControls() {
      throw new Error("hdr boom");
    },
    cardActions() {
      throw new Error("card boom");
    },
    afterRender() {
      throw new Error("after boom");
    }
  });

  win.location.hash = "#/j1ac/ch5";
  await flush(8);
  win.APP.setChapterTab("concepts");
  await flush(4);
  assert.ok(win.document.querySelector(".concept-card"), "rendering should survive throwing extension");
  win.location.hash = "#/j1ac/bad";
  await flush(8);
  win.console.error = origErr;
  dom.window.close();
});

H.test("app.js stripTags preserves bare '<' and math delimiters across all 3 courses", async () => {
  if (!jsdom) return H.skip("jsdom not installed");

  const dom = await bootAppWindow({
    useBaseline: false,
    courses: ["courses/j1ac/", "courses/mfc/", "courses/c-lang/"]
  });
  const win = dom.window;
  const capturedByCardKey = new Map();

  win.CourseHub.registerExtension({
    id: "capture-visible-text",
    cardActions(card) {
      capturedByCardKey.set(`${card.courseId}:${card.kind}:${card.id}`, card.visibleText);
      return "";
    }
  });

  const doc = win.document;
  const jsdomText = (html) => {
    if (!html) return "";
    const d = doc.createElement("div");
    d.innerHTML = String(html);
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  };
  const countUnescapedDollars = (s) => (String(s).replace(/\\\$/g, "").match(/\$/g) || []).length;
  const countDoubleDollars = (s) => (String(s).replace(/\\\$/g, "").match(/\$\$/g) || []).length;

  let checkedCount = 0;
  let foundDivisionTheorem = false;

  for (const cid of ["j1ac", "mfc", "c-lang"]) {
    win.location.hash = `#/${cid}`;
    await flush(10);
    const rec = win.CourseHub.get(cid);
    assert.ok(rec && rec.manifest && rec.data, `Course ${cid} should load`);

    for (const chDef of rec.manifest.chapters || []) {
      const ch = rec.data[chDef.key];
      if (!ch) continue;

      win.location.hash = `#/${cid}/${chDef.key}`;
      await flush(6);
      win.APP.setChapterTab("concepts");
      await flush(2);
      win.APP.setChapterTab("exercises");
      await flush(2);
      win.APP.setChapterTab("practice");
      await flush(2);

      for (const sec of ch.sections || []) {
        for (const c of sec.concepts || []) {
          const fp = win.CourseHub.fingerprint(`${c.type || ""}|${c.labelEn || ""}`);
          const id = `${cid}:${chDef.key}:${fp}`;
          const visibleText = capturedByCardKey.get(`${cid}:concept:${id}`);
          assert.ok(typeof visibleText === "string" && visibleText.length > 0, `Missing captured concept ${id}`);
          checkedCount++;

          const refPair = [jsdomText(c.contentEn), jsdomText(c.contentZh)].filter(Boolean).join("\n");
          assert.equal(
            countUnescapedDollars(visibleText),
            countUnescapedDollars(refPair),
            `${cid}/${chDef.key} concept ${c.labelEn}: unescaped $ mismatch`
          );
          const srcPair = `${c.contentEn || ""}\n${c.contentZh || ""}`;
          if (countDoubleDollars(srcPair) % 2 === 0) {
            assert.equal(countDoubleDollars(visibleText) % 2, 0, `${cid}/${chDef.key} concept ${c.labelEn}: odd $$`);
          }
          if (cid === "j1ac" && chDef.key === "ch5" && /Division Theorem/i.test(c.labelEn || "")) {
            foundDivisionTheorem = true;
            assert.ok(visibleText.includes("0 \\le r < d.$$ Here $q$ is the quotient"), "Division Theorem text around '<' must survive");
          }
        }
      }

      (ch.lectureExercises || []).forEach((ex, idx) => {
        const id = ex.id || `${cid}:${chDef.key}:lec:${idx}`;
        const visibleText = capturedByCardKey.get(`${cid}:lecture:${id}`);
        assert.ok(typeof visibleText === "string", `Missing captured lecture ${id}`);
        checkedCount++;
        const refPair = [jsdomText(ex.questionEn), jsdomText(ex.questionZh)].filter(Boolean).join("\n");
        assert.equal(
          countUnescapedDollars(visibleText),
          countUnescapedDollars(refPair),
          `${cid}/${chDef.key} lecture ${id}: unescaped $ mismatch`
        );
      });

      for (const q of ch.practiceQuestions || []) {
        const visibleText = capturedByCardKey.get(`${cid}:practice:${q.id}`);
        assert.ok(typeof visibleText === "string", `Missing captured practice ${q.id}`);
        checkedCount++;
        const refPair = [jsdomText(q.questionEn), jsdomText(q.questionZh)].filter(Boolean).join("\n");
        assert.equal(
          countUnescapedDollars(visibleText),
          countUnescapedDollars(refPair),
          `${cid}/${chDef.key} practice ${q.id}: unescaped $ mismatch`
        );
      }
    }
  }

  assert.ok(foundDivisionTheorem, "Should have verified j1ac ch5 Division Theorem");
  assert.ok(checkedCount > 600, `Expected > 600 items checked, got ${checkedCount}`);
  dom.window.close();
});

H.test("app.js renderMathInContainer sets trust:false, skips extension views, and caps offline retries", async () => {
  if (!jsdom) return H.skip("jsdom not installed");

  const dom = await bootAppWindow({ useBaseline: false });
  const win = dom.window;
  const mathCalls = [];
  win.renderMathInElement = (el, opts) => {
    mathCalls.push({ el, opts });
  };
  win.CourseHub.registerExtension({
    id: "math-check-ext",
    views: {
      tutor: {
        icon: "🤖",
        navZh: "Tutor",
        render() {
          return `<div id="tutorView">$x$</div>`;
        }
      }
    }
  });

  // Non-extension route calls renderMathInElement with trust: false
  mathCalls.length = 0;
  win.location.hash = "#/j1ac/ch1";
  await flush(8);
  assert.ok(mathCalls.length >= 1, "Built-in route should call renderMathInElement");
  assert.equal(mathCalls[0].opts.trust, false);
  assert.equal(mathCalls[0].opts.throwOnError, false);

  // Extension view skips app.js's own renderMathInContainer
  mathCalls.length = 0;
  win.location.hash = "#/j1ac/tutor";
  await flush(8);
  assert.ok(win.document.getElementById("tutorView"), "Extension view should render");
  assert.equal(mathCalls.length, 0, "Extension view must skip app.js renderMathInContainer");

  // Retry loop caps at 40 when renderMathInElement is missing
  win.renderMathInElement = undefined;
  const origSetTimeout = win.setTimeout;
  let scheduled = 0;
  win.setTimeout = (fn) => {
    scheduled++;
    if (scheduled <= 60) fn();
    return scheduled;
  };
  win.APP.renderMathInContainer(win.document.getElementById("mainContent"));
  assert.equal(scheduled, 40, `Expected exactly 40 retries before stopping silently, got ${scheduled}`);
  win.setTimeout = origSetTimeout;

  dom.window.close();
});

H.run();

/* Tests for assets/harness/sanitize.js */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const H = require("./_load.cjs");

const ALLOWED_TAGS = new Set([
  "p", "br", "strong", "em", "code", "pre",
  "h4", "h5", "h6", "ul", "ol", "li", "blockquote",
  "table", "thead", "tbody", "tr", "th", "td", "a", "hr", "span"
]);

const FORBIDDEN_TAGS = new Set([
  "script", "iframe", "img", "svg", "object", "embed", "style"
]);

function makeSanitize() {
  const ctx = H.createContext();
  H.loadModules(ctx, ["sanitize"]);
  return { ctx, S: ctx.LearnHarness.sanitize };
}

/* ------------------------------------------------------------------ 1. escapeHtml & NUL */

H.test("escapeHtml escapes & < > \" ' and strips NUL", () => {
  const { S } = makeSanitize();
  H.assert.equal(S.escapeHtml(`<script>alert("x" & 'y')</script>`), "&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;");
  H.assert.equal(S.escapeHtml("a\u0000b\u0000c"), "abc");
  H.assert.equal(S.escapeHtml(null), "");
  H.assert.equal(S.escapeHtml(undefined), "");
  H.assert.equal(S.escapeHtml(123), "123");
});

/* ------------------------------------------------------------------ 2. XSS Corpus */

const XSS_CORPUS = [
  { name: "raw script", input: "<script>alert(1)</script>" },
  { name: "img onerror", input: "<img src=x onerror=alert(1)>" },
  { name: "svg onload", input: "<svg onload=alert(1)>" },
  { name: "link javascript:", input: "[x](javascript:alert(1))" },
  { name: "link JaVaScRiPt:", input: "[x](JaVaScRiPt:alert(1))" },
  { name: "link entity-encoded javascript:", input: "[x](java&#115;cript:alert(1))" },
  { name: "link hex entity javascript:", input: "[x](java&#x73;cript:alert(1))" },
  { name: "link leading-space javascript:", input: "[x](  javascript:alert(1))" },
  { name: "link data:", input: "[x](data:text/html,<script>)" },
  { name: "link vbscript:", input: "[x](vbscript:msgbox)" },
  { name: "breakout in link text", input: `["><script>alert(1)</script>](https://example.com)` },
  { name: "breakout in link url", input: `[x](https://example.com/"><script>alert(1)</script>)` },
  { name: "raw anchor javascript:", input: `<a href="javascript:alert(1)">click</a>` },
  { name: "raw iframe", input: `<iframe src="https://evil.com"></iframe>` },
  { name: "markdown image syntax", input: `![a](x" onerror="alert(1))` },
  { name: "code block breakout", input: "```html\n</code></pre><script>alert(1)</script>\n```" },
  { name: "table cell raw html", input: "| col |\n| --- |\n| <b onmouseover=alert(1)>hi</b> |" },
  { name: "math breakout", input: "$x </span><script>alert(1)</script>$" },
  { name: "data-lang quote breakout", input: '```c" onclick="x\nint a = 1;\n```' },
  { name: "nul byte obfuscation", input: "<scr\u0000ipt>alert(1)</scr\u0000ipt>" }
];

H.test("XSS corpus produces no raw executable tags or dangerous hrefs", () => {
  const { S } = makeSanitize();
  for (const tc of XSS_CORPUS) {
    const out = S.renderMarkdown(tc.input);
    H.assert.ok(!/<script\b/i.test(out), `${tc.name}: raw <script> found in ${out}`);
    H.assert.ok(!/<img\b/i.test(out), `${tc.name}: raw <img> found in ${out}`);
    H.assert.ok(!/<svg\b/i.test(out), `${tc.name}: raw <svg> found in ${out}`);
    H.assert.ok(!/<iframe\b/i.test(out), `${tc.name}: raw <iframe> found in ${out}`);
    H.assert.ok(!/<[a-z][^>]*\son[a-z]+\s*=/i.test(out), `${tc.name}: event handler attr found in ${out}`);
    H.assert.ok(!/href\s*=\s*"\s*(?:javascript|data|vbscript):/i.test(out), `${tc.name}: dangerous href found in ${out}`);
  }
});

const jsdom = H.tryRequire("jsdom");
H.test("XSS corpus DOM audit via jsdom (whitelist, no on*, safe href)", () => {
  if (!jsdom) H.skip("jsdom not installed");
  const { S } = makeSanitize();
  const { JSDOM } = jsdom;
  for (const tc of XSS_CORPUS) {
    const out = S.renderMarkdown(tc.input);
    const dom = new JSDOM(`<!doctype html><body>${out}</body>`);
    const body = dom.window.document.body;
    const all = body.querySelectorAll("*");
    for (const el of all) {
      const tag = el.tagName.toLowerCase();
      H.assert.ok(!FORBIDDEN_TAGS.has(tag), `${tc.name}: forbidden tag <${tag}>`);
      H.assert.ok(ALLOWED_TAGS.has(tag), `${tc.name}: non-whitelisted tag <${tag}>`);
      for (const attr of el.attributes) {
        const name = attr.name.toLowerCase();
        H.assert.ok(!name.startsWith("on"), `${tc.name}: event attr ${name} on <${tag}>`);
        H.assert.ok(name !== "style" && name !== "src", `${tc.name}: forbidden attr ${name} on <${tag}>`);
        if (name === "href") {
          H.assert.ok(/^(https?:|#)/i.test(attr.value), `${tc.name}: unsafe href="${attr.value}"`);
        }
      }
    }
  }
});

/* ------------------------------------------------------------------ 3. Markdown Formatting */

H.test("renderMarkdown headings #..### map to h4..h6", () => {
  const { S } = makeSanitize();
  const out = S.renderMarkdown("# H1\n## H2\n### H3\n#### H4");
  H.assert.ok(out.includes("<h4>H1</h4>"));
  H.assert.ok(out.includes("<h5>H2</h5>"));
  H.assert.ok(out.includes("<h6>H3</h6>"));
  H.assert.ok(out.includes("<h6>H4</h6>"));
});

H.test("renderMarkdown bold, italic, and inline code literalness", () => {
  const { S } = makeSanitize();
  const out = S.renderMarkdown("This is **bold** and *italic* and `*not italic*`.");
  H.assert.ok(out.includes("<strong>bold</strong>"));
  H.assert.ok(out.includes("<em>italic</em>"));
  H.assert.ok(out.includes("<code>*not italic*</code>"));
  H.assert.ok(!out.includes("<em>not italic</em>"));
});

H.test("renderMarkdown unordered & ordered lists with one nesting level", () => {
  const { S } = makeSanitize();
  const md = "- item 1\n  - nested a\n  - nested b\n- item 2\n\n1. first\n2. second";
  const out = S.renderMarkdown(md);
  H.assert.ok(out.includes("<ul><li>item 1<ul><li>nested a</li><li>nested b</li></ul></li><li>item 2</li></ul>"));
  H.assert.ok(out.includes("<ol><li>first</li><li>second</li></ol>"));
});

H.test("renderMarkdown blockquote, hr, and paragraph <br>", () => {
  const { S } = makeSanitize();
  const md = "> quoted **text**\n\n---\n\nline one\nline two";
  const out = S.renderMarkdown(md);
  H.assert.ok(out.includes("<blockquote><p>quoted <strong>text</strong></p></blockquote>"));
  H.assert.ok(out.includes("<hr>"));
  H.assert.ok(out.includes("<p>line one<br>line two</p>"));
});

H.test("renderMarkdown GFM table with alignment row and inline formatting", () => {
  const { S } = makeSanitize();
  const md = "| Name | Score |\n| :--- | ---: |\n| **Alice** | `100` |";
  const out = S.renderMarkdown(md);
  H.assert.ok(out.includes('<table class="course-table">'));
  H.assert.ok(out.includes("<th>Name</th><th>Score</th>"));
  H.assert.ok(out.includes("<td><strong>Alice</strong></td><td><code>100</code></td>"));
});

H.test("renderMarkdown fenced code block with language and safe links", () => {
  const { S } = makeSanitize();
  const out1 = S.renderMarkdown("```c\nint x = 1;\n```");
  H.assert.equal(out1, '<pre class="lh-code" data-lang="c"><code>int x = 1;</code></pre>');

  const out2 = S.renderMarkdown("[docs](https://example.com/a?b=1&c=2) and [sec](#sec-1)");
  H.assert.ok(out2.includes('<a href="https://example.com/a?b=1&amp;c=2" target="_blank" rel="noopener noreferrer">docs</a>'));
  H.assert.ok(out2.includes('<a href="#sec-1" target="_blank" rel="noopener noreferrer">sec</a>'));
});

/* ------------------------------------------------------------------ 4. Math & Money Disambiguation */

H.test("renderMarkdown preserves math spans and backslashes without emphasis", () => {
  const { S } = makeSanitize();
  const out1 = S.renderMarkdown("$a*b*c$");
  H.assert.ok(out1.includes("$a*b*c$"));
  H.assert.ok(!out1.includes("<em>"));

  const out2 = S.renderMarkdown("$$\\sum_{i=1}^n i$$");
  H.assert.ok(out2.includes("$$\\sum_{i=1}^n i$$"));

  const out3 = S.renderMarkdown("\\(x_1\\) 和 \\[y_2\\] 在中文里");
  H.assert.ok(out3.includes("\\(x_1\\)"));
  H.assert.ok(out3.includes("\\[y_2\\]"));
  H.assert.ok(out3.includes("在中文里"));

  const out4 = S.renderMarkdown("`price $a*b$`");
  H.assert.equal(out4, "<p><code>price $a*b$</code></p>");
});

H.test("renderMarkdown does not treat money as math", () => {
  const { S } = makeSanitize();
  const out = S.renderMarkdown("price $5 and $10 total");
  H.assert.equal(out, "<p>price $5 and $10 total</p>");

  const out2 = S.renderMarkdown("range $5-$10 with *bold*");
  H.assert.ok(out2.includes("$5-$10"));
  H.assert.ok(out2.includes("<em>bold</em>"));
});

/* ------------------------------------------------------------------ 5. stripForModel */

H.test("stripForModel converts course HTML and preserves ch05.js code block newlines", () => {
  const { S } = makeSanitize();

  // Load real ch05.js with stubbed CourseHub.data()
  const ch05Path = path.join(H.ROOT, "courses", "c-lang", "chapters", "ch05.js");
  const ch05Code = fs.readFileSync(ch05Path, "utf8");
  const bucket = {};
  const chCtx = vm.createContext({
    CourseHub: {
      data: () => bucket
    }
  });
  vm.runInContext(ch05Code, chCtx, { filename: "ch05.js" });

  const q = bucket.ch5 && bucket.ch5.practiceQuestions && bucket.ch5.practiceQuestions[0];
  H.assert.ok(q && q.questionEn, "ch05.js practiceQuestions[0].questionEn should exist");

  const stripped = S.stripForModel(q.questionEn);
  H.assert.ok(stripped.includes("int count = 2;\nfor ( ; count <= 10; count = count + 2);\n    printf(\"%d \", count);"), "Code newlines & <= should survive");
  H.assert.ok(stripped.includes("- 2 4 6 8 10"), "List items should have '- ' prefix");
  H.assert.ok(!/<[a-z/][^>]*>/i.test(stripped), "No HTML tags should remain");

  // Also test math preservation in stripForModel
  const mathHtml = "<p>Condition ($0$) is <strong>false</strong>.</p>";
  H.assert.equal(S.stripForModel(mathHtml), "Condition ($0$) is false.");

  // Regression for P0-2: bare '<' in math inequality before a real HTML tag
  const divThm = "$$a = qd + r \\quad \\text{and} \\quad 0 \\le r < d.$$ Here $q$ is the <strong>quotient</strong>.";
  const divStripped = S.stripForModel(divThm);
  H.assert.ok(divStripped.includes("0 \\le r < d.$$ Here $q$ is the quotient."), "Bare '<' must not swallow text up to <strong>");
});

function loadCourseFields() {
  const courseIds = ["j1ac", "mfc", "c-lang"];
  const fields = [];

  for (const cid of courseIds) {
    const courses = {};
    const CourseHub = {
      defineCourse(m) { courses[m.id] = { manifest: m, data: {}, labs: null }; },
      data(id) { if (!courses[id]) courses[id] = { manifest: null, data: {}, labs: null }; return courses[id].data; },
      registerLabs() {},
      configure() {},
      storage: { get: (k, f) => f, set() {}, courseGet: (c, k, f) => f, courseSet() {} }
    };
    const fakeEl = () => ({ innerHTML: "", value: "", style: {}, classList: { add() {}, remove() {}, toggle() {} }, addEventListener() {}, querySelectorAll: () => [], appendChild() {} });
    const cCtx = vm.createContext({
      CourseHub, console, Math, Number, String, Array, Object, JSON, BigInt, Set, Map,
      window: { APP: { renderMathInContainer() {} }, CourseHub },
      document: { getElementById: fakeEl, querySelector: fakeEl, querySelectorAll: () => [], createElement: fakeEl },
      setTimeout: () => 0, clearTimeout() {}
    });
    const dir = path.join(H.ROOT, "courses", cid);
    vm.runInContext(fs.readFileSync(path.join(dir, "course.js"), "utf8"), cCtx, { filename: `courses/${cid}/course.js` });
    const manifest = courses[cid].manifest;
    for (const rel of manifest.scripts || []) {
      vm.runInContext(fs.readFileSync(path.join(dir, rel), "utf8"), cCtx, { filename: `courses/${cid}/${rel}` });
    }
    for (const chDef of manifest.chapters || []) {
      const ch = courses[cid].data[chDef.key];
      if (!ch) continue;
      for (const sec of ch.sections || []) {
        for (const c of sec.concepts || []) {
          if (c.contentEn) fields.push({ label: `${cid}/${chDef.key}/concept/${c.labelEn}/en`, html: c.contentEn });
          if (c.contentZh) fields.push({ label: `${cid}/${chDef.key}/concept/${c.labelEn}/zh`, html: c.contentZh });
        }
      }
      for (const q of [...(ch.lectureExercises || []), ...(ch.practiceQuestions || [])]) {
        if (q.questionEn) fields.push({ label: `${cid}/${chDef.key}/q/${q.id}/en`, html: q.questionEn });
        if (q.questionZh) fields.push({ label: `${cid}/${chDef.key}/q/${q.id}/zh`, html: q.questionZh });
      }
    }
  }

  H.assert.ok(fields.length > 1000, `Expected > 1000 course fields, got ${fields.length}`);

  return fields;
}

H.test("stripForModel preserves math delimiters across all 3 courses", () => {
  const { S } = makeSanitize();
  const countDoubleDollars = (s) => (String(s).replace(/\\\$/g, "").match(/\$\$/g) || []).length;
  for (const f of loadCourseFields()) {
    const stripped = S.stripForModel(f.html);
    if (countDoubleDollars(f.html) % 2 === 0) {
      H.assert.equal(countDoubleDollars(stripped) % 2, 0, `${f.label}: odd $$ count after stripForModel`);
    }
  }
});

H.test("stripForModel dollar counts match DOM text across all 3 courses", () => {
  if (!jsdom) H.skip("jsdom not installed");
  const { S } = makeSanitize();
  const countUnescapedDollars = (s) => (String(s).replace(/\\\$/g, "").match(/\$/g) || []).length;
  const refDoc = new jsdom.JSDOM("<!doctype html><body></body>").window.document;
  for (const f of loadCourseFields()) {
    const stripped = S.stripForModel(f.html);
    const div = refDoc.createElement("div");
    div.innerHTML = f.html;
    const refText = div.textContent || "";
    H.assert.equal(
      countUnescapedDollars(stripped),
      countUnescapedDollars(refText),
      `${f.label}: unescaped $ count mismatch vs jsdom textContent`
    );
  }
});

/* ------------------------------------------------------------------ 6. renderMath */

H.test("renderMath calls renderMathInElement with trust:false and does not retry when missing", () => {
  const { ctx, S } = makeSanitize();
  // When renderMathInElement is absent: no throw, no setTimeout
  let scheduled = false;
  ctx.setTimeout = () => {
    scheduled = true;
  };
  S.renderMath({ tagName: "DIV" });
  H.assert.equal(scheduled, false);

  // When renderMathInElement is present
  let calledWith = null;
  ctx.renderMathInElement = (el, opts) => {
    calledWith = { el, opts };
  };
  const fakeEl = { id: "box" };
  S.renderMath(fakeEl);
  H.assert.equal(calledWith.el, fakeEl);
  H.assert.equal(calledWith.opts.trust, false);
  H.assert.equal(calledWith.opts.throwOnError, false);
  H.assert.equal(calledWith.opts.delimiters.length, 4);
});

/* ------------------------------------------------------------------ 7. Performance (200 KB) */

H.test("renderMarkdown handles 200 KB adversarial input in < 500 ms", () => {
  const { S } = makeSanitize();
  const chunk = "text **bold** *em* `code` $x+y$ $5 and $10 [bad](javascript:x) * `[ $\n";
  const big = chunk.repeat(Math.ceil((200 * 1024) / chunk.length));
  const t0 = Date.now();
  const out = S.renderMarkdown(big);
  const dt = Date.now() - t0;
  H.assert.ok(out.length > 0);
  H.assert.ok(dt < 500, `Expected < 500 ms, got ${dt} ms`);
});

H.test("renderMarkdown caps blockquote nesting depth and handles 5000 '>' without stack overflow", () => {
  const { S } = makeSanitize();
  const deepSingleLine = ">".repeat(5000) + " deep text";
  const t0 = Date.now();
  const out = S.renderMarkdown(deepSingleLine);
  const dt = Date.now() - t0;
  const depth = (out.match(/<blockquote>/g) || []).length;
  H.assert.ok(depth <= 8, `Expected blockquote depth <= 8, got ${depth}`);
  H.assert.ok(out.includes("&gt;") && out.includes("deep text"), "Deeper '>' should render as escaped text");
  H.assert.ok(dt < 200, `Expected < 200 ms, got ${dt} ms`);

  const spacedSingleLine = "> ".repeat(5000) + "spaced";
  const t1 = Date.now();
  const outSpaced = S.renderMarkdown(spacedSingleLine);
  const dtSpaced = Date.now() - t1;
  H.assert.ok((outSpaced.match(/<blockquote>/g) || []).length <= 8);
  H.assert.ok(outSpaced.includes("spaced"));
  H.assert.ok(dtSpaced < 200, `Expected < 200 ms, got ${dtSpaced} ms`);
});

H.run();

/* Phase 5 tests: Optional Thinking Effort (store + llm + ui) & Math Symbol Input / Live LaTeX Preview / Guide */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const H = require("./_load.cjs");
const { assert } = H;

function readText(rel) {
  return fs.readFileSync(path.join(H.ROOT, rel), "utf8");
}

function makeMinimalDomWindow(extra) {
  const listeners = new Map();
  const elementsById = new Map();

  function makeClassList() {
    const set = new Set();
    return {
      add: (...cls) => cls.forEach((c) => set.add(c)),
      remove: (...cls) => cls.forEach((c) => set.delete(c)),
      toggle: (c, force) => {
        if (force === undefined) {
          if (set.has(c)) set.delete(c);
          else set.add(c);
          return set.has(c);
        }
        if (force) set.add(c);
        else set.delete(c);
        return Boolean(force);
      },
      contains: (c) => set.has(c)
    };
  }

  function makeEl(tagName) {
    let _id = "";
    let _innerHTML = "";
    const attrs = new Map();
    const children = [];
    const el = {
      tagName: String(tagName || "DIV").toUpperCase(),
      nodeType: 1,
      style: {},
      classList: makeClassList(),
      value: "",
      disabled: false,
      selectionStart: 0,
      selectionEnd: 0,
      isConnected: true,
      children,
      set id(v) {
        if (_id && elementsById.get(_id) === el) elementsById.delete(_id);
        _id = String(v || "");
        if (_id) elementsById.set(_id, el);
      },
      get id() {
        return _id;
      },
      set innerHTML(v) {
        _innerHTML = String(v || "");
      },
      get innerHTML() {
        return _innerHTML;
      },
      set className(v) {
        String(v || "")
          .split(/\s+/)
          .filter(Boolean)
          .forEach((c) => el.classList.add(c));
      },
      setAttribute(k, v) {
        if (k === "id") el.id = v;
        attrs.set(String(k), String(v));
      },
      getAttribute(k) {
        return attrs.has(String(k)) ? attrs.get(String(k)) : null;
      },
      removeAttribute(k) {
        attrs.delete(String(k));
      },
      appendChild(child) {
        children.push(child);
        if (child && child.id) elementsById.set(child.id, child);
        return child;
      },
      addEventListener() {},
      querySelector() {
        return null;
      },
      querySelectorAll() {
        return [];
      },
      closest() {
        return null;
      },
      focus() {},
      setSelectionRange(s, e) {
        el.selectionStart = s;
        el.selectionEnd = e;
      },
      dispatchEvent() {
        return true;
      },
      getBoundingClientRect() {
        return { left: 100, top: 100, right: 500, bottom: 300, width: 400, height: 200 };
      }
    };
    return el;
  }

  const body = makeEl("body");
  const documentElement = makeEl("html");
  const doc = {
    body,
    documentElement,
    activeElement: body,
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    getElementById(id) {
      return elementsById.get(String(id)) || null;
    },
    createElement(tag) {
      return makeEl(tag);
    },
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
    contains() {
      return true;
    },
    _registerElement(el) {
      if (el && el.id) elementsById.set(el.id, el);
    },
    _listeners: listeners
  };

  const ctx = H.createContext(
    Object.assign(
      {
        document: doc,
        innerWidth: 1280,
        innerHeight: 800,
        addEventListener() {},
        renderMathInElement() {}
      },
      extra || {}
    )
  );
  doc.defaultView = ctx;
  body.ownerDocument = doc;
  return { ctx, doc, makeEl };
}

/* 1. Store tests for thinkingEffort */
H.test("store: defaultProfile has empty thinkingEffort, saveProfile normalizes, export/import preserves", async () => {
  const ctx = H.createContext({
    LearnHarness: {
      prompts: { DEFAULTS: { teacher: { system: "T" } } }
    }
  });
  H.loadModules(ctx, ["store"]);
  const store = ctx.LearnHarness.store;
  const backend = store.createMemoryBackend();
  await store.init({ backend });

  const def = store.getActiveProfile();
  assert.equal(def.thinkingEffort, "");

  await store.saveProfile({ id: def.id, baseUrl: "https://api.openai.com/v1", model: "gpt-5", thinkingEffort: "HIGH" });
  assert.equal(store.getActiveProfile().thinkingEffort, "high");

  await store.saveProfile({ id: def.id, thinkingEffort: "xhigh" });
  assert.equal(store.getActiveProfile().thinkingEffort, "xhigh");

  await store.saveProfile({ id: def.id, thinkingEffort: "invalid-level" });
  assert.equal(store.getActiveProfile().thinkingEffort, "");

  await store.saveProfile({ id: def.id, thinkingEffort: "medium" });
  const bundle = store.exportBundle({ stripSecrets: true });
  assert.equal(bundle.settings.profiles[0].thinkingEffort, "medium");

  // Import into fresh store
  const ctx2 = H.createContext({
    LearnHarness: {
      prompts: { DEFAULTS: { teacher: { system: "T" } } }
    }
  });
  H.loadModules(ctx2, ["store"]);
  const store2 = ctx2.LearnHarness.store;
  await store2.init({ backend: store2.createMemoryBackend() });
  await store2.importBundle(bundle);
  const importedProf = store2.getSettings().profiles.find((p) => p.id === def.id);
  assert.ok(importedProf, "imported profile should exist");
  assert.equal(importedProf.thinkingEffort, "medium");
});

H.test("store: slot efforts inherit, override, and survive backup while preserving routing", async () => {
  async function newStore() {
    const { store } = H.loadModules(H.createContext(), ["store"]);
    await store.init({ backend: store.createMemoryBackend() });
    return store;
  }
  const store = await newStore();
  await store.saveProfile({ id: "relay", model: "relay-default", baseUrl: "https://relay.example", thinkingEffort: "low" });
  await store.updateSettings({ modelSlots: {
    strong: { profileId: "relay", model: "relay-strong", thinkingEffort: "minimal" },
    cheap: { profileId: "relay", model: "relay-cheap" }
  } });
  await store.saveProfile({ id: "main", model: "default-model", baseUrl: "https://main.example", thinkingEffort: "medium", modelSlots: {
    strong: { model: "gpt-5", thinkingEffort: "HIGH" },
    cheap: { thinkingEffort: " xhigh " },
    vision: { thinkingEffort: "default" }
  } });
  function verifySlots(s) {
    for (const [role, id, model, effort] of [
      ["strong", "main", "gpt-5", "high"],
      ["cheap", "relay", "relay-cheap", "xhigh"],
      ["vision", "main", "default-model", ""]
    ]) {
      const p = s.getProfileForRole(role);
      assert.deepEqual([p.id, p.model, p.thinkingEffort], [id, model, effort]);
    }
    assert.equal(s.getActiveProfile().thinkingEffort, "medium");
  }
  verifySlots(store);
  const restored = await newStore();
  await restored.importBundle(store.exportBundle({ stripSecrets: true }));
  await restored.updateSettings({ activeProfileId: "main" });
  verifySlots(restored);

  await store.saveProfile({ id: "main", modelSlots: {
    strong: { model: "gpt-5", thinkingEffort: "" },
    cheap: "relay",
    vision: { thinkingEffort: "unsupported" }
  } });
  assert.equal(store.getProfileForRole("strong").thinkingEffort, "medium");
  assert.equal(store.getProfileForRole("cheap").model, "relay-default");
  assert.equal(store.getProfileForRole("cheap").thinkingEffort, "low");
  assert.equal(store.getProfileForRole("vision").thinkingEffort, "medium");
  assert.equal(store.getActiveProfile().modelSlots.vision, null);
  await store.saveProfile({ id: "main", modelSlots: {} });
  assert.equal(store.getProfileForRole("strong").thinkingEffort, "minimal");
});

/* 2. LLM tests for reasoning_effort, temperature omission, and 400 fallback */
H.test("llm: slot effort reaches Chat Completions and Responses, including Responses retry", async () => {
  const { store, llm } = H.loadModules(H.createContext(), ["store", "llm"]);
  await store.init({ backend: store.createMemoryBackend() });
  const { id } = store.getActiveProfile();
  await store.saveProfile({ id, baseUrl: "https://api.example.com/v1", model: "test-model", thinkingEffort: "medium", modelSlots: {
    strong: { thinkingEffort: "high" }, cheap: { thinkingEffort: "low" }, vision: { thinkingEffort: "default" }
  } });
  for (const [role, effort] of [["strong", "high"], ["cheap", "low"], ["vision", undefined]]) {
    const opts = { profile: store.getProfileForRole(role), messages: [{ role: "user", content: "Hi" }] };
    assert.equal(llm.buildProtocolRequest(opts).body.reasoning_effort, effort);
    opts.profile.protocol = "openai-responses";
    assert.equal(llm.buildProtocolRequest(opts).body.reasoning?.effort, effort);
  }
  const profile = { ...store.getProfileForRole("strong"), protocol: "openai-responses" };
  for (const rejected of ["reasoning.effort", "temperature"]) {
    let firstAttempt = true;
    const fetchImpl = H.fakeFetch(() => {
      if (firstAttempt) {
        firstAttempt = false;
        return H.textResponse(JSON.stringify({ error: { message: `Unsupported parameter: '${rejected}'` } }), 400);
      }
      return H.jsonResponse({ output: [{ type: "message", content: [{ type: "output_text", text: "ok" }] }] });
    });
    const result = await llm.chat({ profile, messages: [{ role: "user", content: "Hi" }], fetchImpl });
    assert.equal(result.content, "ok");
    assert.equal(fetchImpl.calls.length, 2);
    assert.equal(fetchImpl.calls[0].body.reasoning.effort, "high");
    assert.equal(fetchImpl.calls[0].body.temperature, 0.4);
    assert.equal(fetchImpl.calls[1].body.reasoning?.effort, rejected === "temperature" ? "high" : undefined);
    assert.equal(fetchImpl.calls[1].body.temperature, rejected === "temperature" ? undefined : 0.4);
  }
});
H.test("llm: reasoning_effort omitted by default, sent when set, and gpt-5/o-series omit temperature", async () => {
  const ctx = H.createContext();
  const LH = H.loadModules(ctx, ["llm"]);
  const fetchImpl = H.fakeFetch(() => H.sseResponse(H.assistantSse({ content: "ok" })));

  // Default empty effort -> omitted
  await LH.llm.chat({
    profile: { baseUrl: "https://api.openai.com/v1", model: "gpt-4o", temperature: 0.5, thinkingEffort: "" },
    apiKey: "sk-1",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl
  });
  assert.equal("reasoning_effort" in fetchImpl.calls[0].body, false);
  assert.equal(fetchImpl.calls[0].body.temperature, 0.5);

  // Configured efforts sent cleanly
  for (const eff of ["none", "minimal", "low", "medium", "high", "xhigh"]) {
    await LH.llm.chat({
      profile: { baseUrl: "https://api.openai.com/v1", model: "gpt-4o", temperature: 0.3, thinkingEffort: eff },
      apiKey: "sk-1",
      messages: [{ role: "user", content: "hi" }],
      fetchImpl
    });
    const lastCall = fetchImpl.calls[fetchImpl.calls.length - 1];
    assert.equal(lastCall.body.reasoning_effort, eff);
  }

  // gpt-5 / openai/gpt-5 / o3-mini omit temperature while preserving reasoning_effort
  for (const model of ["gpt-5", "openai/gpt-5", "o3-mini"]) {
    await LH.llm.chat({
      profile: { baseUrl: "https://openrouter.ai/api/v1", model, temperature: 0.7, thinkingEffort: "high" },
      apiKey: "sk-1",
      messages: [{ role: "user", content: "hi" }],
      fetchImpl
    });
    const lastCall = fetchImpl.calls[fetchImpl.calls.length - 1];
    assert.equal(lastCall.body.reasoning_effort, "high");
    assert.equal("temperature" in lastCall.body, false, `${model} should omit temperature`);
  }
});

H.test("llm: retries once without reasoning_effort or temperature on HTTP 400 rejection", async () => {
  const ctx = H.createContext();
  const LH = H.loadModules(ctx, ["llm"]);

  // Case A: upstream rejects reasoning_effort
  let idxA = 0;
  const fetchA = H.fakeFetch(() => {
    if (idxA++ === 0) {
      return H.textResponse(JSON.stringify({ error: { message: "Unknown parameter: 'reasoning_effort'" } }), 400);
    }
    return H.sseResponse(H.assistantSse({ content: "recovered-effort" }));
  });
  const resA = await LH.llm.chat({
    profile: { baseUrl: "https://api.example.com/v1", model: "custom-model", temperature: 0.4, thinkingEffort: "high" },
    apiKey: "sk-1",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl: fetchA
  });
  assert.equal(resA.content, "recovered-effort");
  assert.equal(fetchA.calls.length, 2);
  assert.equal(fetchA.calls[0].body.reasoning_effort, "high");
  assert.equal("reasoning_effort" in fetchA.calls[1].body, false);
  assert.equal(fetchA.calls[1].body.temperature, 0.4);

  // Case B: upstream rejects temperature when reasoning_effort is set
  let idxB = 0;
  const fetchB = H.fakeFetch(() => {
    if (idxB++ === 0) {
      return H.textResponse(JSON.stringify({ error: { message: "Unsupported value: 'temperature' is not supported with reasoning" } }), 400);
    }
    return H.sseResponse(H.assistantSse({ content: "recovered-temp" }));
  });
  const resB = await LH.llm.chat({
    profile: { baseUrl: "https://api.example.com/v1", model: "custom-reasoning-model", temperature: 0.4, thinkingEffort: "medium" },
    apiKey: "sk-1",
    messages: [{ role: "user", content: "hi" }],
    fetchImpl: fetchB
  });
  assert.equal(resB.content, "recovered-temp");
  assert.equal(fetchB.calls.length, 2);
  assert.equal(fetchB.calls[0].body.temperature, 0.4);
  assert.equal("temperature" in fetchB.calls[1].body, false);
  assert.equal(fetchB.calls[1].body.reasoning_effort, "medium");
});

/* 3. UI Math helpers & integration tests */
H.test("ui _mathHelpers: isCursorInsideMath, expandMathSnippet, hasMathDelimiters, hasBareLatexCommand", async () => {
  const { ctx } = makeMinimalDomWindow();
  const LH = H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "ui"]);
  const mh = LH.ui._mathHelpers;
  assert.ok(mh, "LH.ui._mathHelpers should be exposed");

  // isCursorInsideMath
  assert.equal(mh.isCursorInsideMath("hello ", 6), false);
  assert.equal(mh.isCursorInsideMath("$x + $", 5), true);
  assert.equal(mh.isCursorInsideMath("$x + y$ after", 10), false);
  assert.equal(mh.isCursorInsideMath("$x + y$", 6), true);
  assert.equal(mh.isCursorInsideMath("$$a^2$$", 4), true);
  assert.equal(mh.isCursorInsideMath("$$a^2$$ done", 10), false);
  assert.equal(mh.isCursorInsideMath("\\(a+b\\)", 4), true);
  assert.equal(mh.isCursorInsideMath("\\(a+b\\) ", 8), false);
  assert.equal(mh.isCursorInsideMath("\\[a+b\\]", 4), true);
  assert.equal(mh.isCursorInsideMath("\\[a+b\\] ", 8), false);
  assert.equal(mh.isCursorInsideMath("`$` text", 5), false);
  assert.equal(mh.isCursorInsideMath("```\n$\n```\ntext", 13), false);
  assert.equal(mh.isCursorInsideMath("escaped \\$5 ", 12), false);
  assert.equal(mh.isCursorInsideMath("$unclosed\n\nnew para", 17), false);

  // expandMathSnippet: LaTeX mode outside math vs inside math vs selection vs display vs unicode
  const frac = { label: "a/b", latex: "\\frac{#}{¤}" };
  const r1 = mh.expandMathSnippet(frac, "", false, "latex");
  assert.equal(r1.insertText, "$\\frac{}{}$");
  assert.equal(r1.caretOffset, 7); // right inside numerator {}

  const r2 = mh.expandMathSnippet(frac, "x+1", false, "latex");
  assert.equal(r2.insertText, "$\\frac{x+1}{}$");
  assert.equal(r2.caretOffset, 12); // right inside denominator {}

  const alpha = { label: "α", latex: "\\alpha", unicode: "α" };
  const r3 = mh.expandMathSnippet(alpha, "", true, "latex");
  assert.equal(r3.insertText, "\\alpha");
  assert.equal(r3.caretOffset, 6);

  const r4 = mh.expandMathSnippet(alpha, "", false, "unicode");
  assert.equal(r4.insertText, "α");
  assert.equal(r4.caretOffset, 1);

  const cases = { label: "{ cases", latex: "\\begin{cases} # \\\\ ¤ \\end{cases}", display: true };
  const r5 = mh.expandMathSnippet(cases, "x > 0", false, "latex");
  assert.equal(r5.insertText.includes("\n\n"), false, "display wrapper must never introduce \\n\\n blank line");
  assert.ok(r5.insertText.startsWith("$$\n\\begin{cases} x > 0"), "display wrapper uses single \\n");

  // hasMathDelimiters & hasBareLatexCommand
  assert.equal(mh.hasMathDelimiters("Solve $x^2=1$"), true);
  assert.equal(mh.hasMathDelimiters("Cost is $5 and $10"), false);
  assert.equal(mh.hasMathDelimiters("Inline `\\frac{1}{2}`"), false);
  assert.equal(mh.hasBareLatexCommand("\\frac{1}{2}"), true);
  assert.equal(mh.hasBareLatexCommand("$\\frac{1}{2}$"), false);
  assert.equal(mh.hasBareLatexCommand("`\\frac{1}{2}`"), false);
  assert.equal(mh.hasBareLatexCommand("plain english text"), false);
});

H.test("ui: openMathPad & symbol insertion updates target textarea and respects invariants", async () => {
  const { ctx, doc, makeEl } = makeMinimalDomWindow();
  const LH = H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "ui"]);

  const ta = makeEl("textarea");
  ta.id = "lhDockAnswer";
  ta.value = "Result is ";
  ta.selectionStart = 10;
  ta.selectionEnd = 10;
  doc._registerElement(ta);

  const opened = LH.ui.openMathPad({ targetId: "lhDockAnswer", tab: "symbols" });
  assert.equal(opened, true, "openMathPad should open for #lhDockAnswer");
  const pad = doc.getElementById("lhMathPad");
  assert.ok(pad && pad.classList.contains("open"), "#lhMathPad should have open class");
  assert.ok(pad.innerHTML.includes("符号面板") && pad.innerHTML.includes("LaTeX 手册"));

  // Simulate clicking first symbol (\frac{#}{¤}) via document click listener
  const clickListeners = doc._listeners.get("click") || [];
  const fakeBtn = makeEl("button");
  fakeBtn.setAttribute("data-lh-action", "insert-math-sym");
  fakeBtn.setAttribute("data-lh-cat", "core");
  fakeBtn.setAttribute("data-lh-sym-idx", "0");
  fakeBtn.closest = (sel) => (sel === "[data-lh-action]" ? fakeBtn : null);
  for (const fn of clickListeners) {
    await fn({ target: fakeBtn });
  }
  assert.equal(ta.value, "Result is $\\frac{}{}$");
  assert.equal(ta.selectionStart, 17);

  LH.ui.closeMathPad();
  assert.equal(pad.classList.contains("open"), false);

  // Source & CSS invariants
  const uiSrc = H.readUiSource();
  const cssSrc = readText("assets/harness/harness.css");

  assert.ok(uiSrc.includes("id=\"lhSetThinkingEffort\""), "Settings modal must render #lhSetThinkingEffort");
  for (const opt of ['value=""', 'value="none"', 'value="minimal"', 'value="low"', 'value="medium"', 'value="high"', 'value="xhigh"']) {
    assert.ok(uiSrc.includes(opt), `Settings thinking effort option ${opt} present`);
  }
  assert.ok(uiSrc.includes('id="lhSetSlotEffort-${role}"') && uiSrc.includes('value="default"'));
  assert.ok(uiSrc.includes('const slotRoles = ["strong", "cheap", "vision"]'));
  assert.equal(/\b(Held|Edge|Bracket|DAG Plan)\b/.test(uiSrc), false, "No forbidden internal jargon in ui.js");
  assert.ok(cssSrc.includes(".lh-math-pad"), "CSS has .lh-math-pad");
  assert.ok(cssSrc.includes(".lh-math-toolbar"), "CSS has .lh-math-toolbar");
  assert.ok(cssSrc.includes(".lh-math-preview"), "CSS has .lh-math-preview");
  assert.equal(/color:\s*(?:#fff\b|#ffffff\b|white\b)/i.test(cssSrc), false, "No hardcoded white color in harness.css");
  assert.equal(/fonts\.googleapis|cdn\.jsdelivr|unpkg\.com/i.test(cssSrc), false, "No external CDN URLs in harness.css");
});

H.run();

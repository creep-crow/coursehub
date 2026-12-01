"use strict";
const H = require("./_load.cjs");
const { assert } = H;
const { webcrypto } = require("node:crypto");
const plain = value => JSON.parse(JSON.stringify(value));

async function environment() {
  const ctx = H.createContext({ atob, crypto: webcrypto });
  const LH = H.loadModules(ctx, ["prompts", "store", "llm", "view", "agent", "sketchpad"]);
  await LH.store.init({ backend: LH.store.createMemoryBackend() });
  for (const id of ["vision", "cheap", "main"]) {
    await LH.store.saveProfile({ id, model: id, keyless: true, baseUrl: "http://localhost", toolMode: "native" });
  }
  await LH.store.saveProfile({ id: "main", modelSlots: { cheap: "cheap", vision: "vision" } });
  return LH;
}

H.test("crop includes pen radius and padding, clips to the page, and bounds both output dimensions", async () => {
  const { sketchpad: pad } = await environment();
  assert.equal(pad.computeCropBounds([], 20, 20), null);
  const stroke = { width: 4, points: [{ x: 12, y: 10 }, { x: 18, y: 14 }] };
  assert.deepEqual(plain(pad.computeCropBounds([stroke], 40, 40)), { x: 2, y: 0, width: 26, height: 24, outputWidth: 26, outputHeight: 24 });
  assert.equal(pad.computeCropBounds([{ ...stroke, tool: "eraser" }], 20, 20), null);
  assert.ok(pad.strokeWidth(4, 1) > pad.strokeWidth(4, 0));
  for (const [width, height] of [[8000, 1000], [1000, 8000]]) {
    const marks = [{ points: [{ x: 0, y: 0 }, { x: width, y: height }] }];
    for (const max of [1200, 7000]) {
      const b = pad.computeCropBounds(marks, width, height, max);
      assert.equal(Math.max(b.outputWidth, b.outputHeight), Math.min(2000, max));
      assert.equal(b.outputWidth / b.outputHeight, width / height);
      assert.equal(b.width, width);
      assert.equal(b.height, height);
    }
  }
});

H.test("world ink bounds include pen radii beyond every page edge and exclude erasers", async () => {
  const { sketchpad } = await environment();
  const line = (width, x, y) => ({ width, points: [{ x, y }] });
  const eraser = { ...line(100, -9000, 9000), tool: "eraser" };
  assert.equal(sketchpad.computeInkBounds([]), null);
  assert.equal(sketchpad.computeInkBounds([eraser]), null);
  const marks = [line(8, -50, -1000), line(4, 1500, 940), eraser];
  assert.deepEqual(plain(sketchpad.computeInkBounds(marks, 0)),
    { left: -54, top: -1004, right: 1502, bottom: 942, width: 1556, height: 1946 });
  assert.deepEqual(plain(sketchpad.computeInkBounds(marks)),
    { left: -62, top: -1012, right: 1510, bottom: 950, width: 1572, height: 1962 });
  for (const [input, expected] of [[NaN, 1], [Infinity, 1], [-1, 1], [0, 1], [0.01, 0.25], [0.25, 0.25], [1.5, 1.5], [4, 4], [99, 4]]) {
    assert.equal(sketchpad.clampZoom(input), expected);
  }
});

// A fixed CSS viewport and a no-op drawing surface exercise camera and focus
// through real event handlers without requiring a browser or native canvas.
function padFixture() {
  function eventTarget() {
    const listeners = new Map();
    return {
      addEventListener(type, fn) { if (!listeners.has(type)) listeners.set(type, new Set()); listeners.get(type).add(fn); },
      removeEventListener(type, fn) { listeners.get(type)?.delete(fn); },
      fire(type, props) {
        const event = { type, target: this, preventDefault() { this.defaultPrevented = true; }, stopPropagation() {}, ...props };
        for (const fn of listeners.get(type) || []) fn(event);
        return event;
      },
      listenerCount() { return Array.from(listeners.values()).reduce((sum, set) => sum + set.size, 0); }
    };
  }
  const document = eventTarget();
  const drawing = {};
  for (const name of ["save", "restore", "setTransform", "scale", "translate", "clearRect", "beginPath", "arc", "fill", "moveTo", "lineTo", "quadraticCurveTo", "stroke"]) drawing[name] = () => {};
  document.createElement = tag => {
    const attributes = new Map();
    return {
      ...eventTarget(), ownerDocument: document, tagName: tag.toUpperCase(), className: "", dataset: {}, children: [],
      style: { setProperty(key, value) { this[key] = value; }, removeProperty(key) { delete this[key]; } },
      get classList() {
        const names = new Set(this.className.split(/\s+/).filter(Boolean));
        const toggle = (name, on = !names.has(name)) => {
          if (on) names.add(name); else names.delete(name);
          this.className = Array.from(names).join(" ");
          return on;
        };
        return { contains: name => names.has(name), toggle,
          add: (...items) => items.forEach(name => toggle(name, true)), remove: (...items) => items.forEach(name => toggle(name, false)) };
      },
      setAttribute(name, val) { attributes.set(name, String(val)); },
      getAttribute(name) { return attributes.get(name) ?? null; },
      removeAttribute(name) { attributes.delete(name); },
      insertBefore(el, before) { el.remove(); this.children.splice(this.children.indexOf(before), 0, el); el.parentNode = this; return el; },
      appendChild(el) { el.remove(); this.children.push(el); el.parentNode = this; return el; },
      append(...items) { for (const el of items) this.appendChild(el); },
      remove() { if (this.parentNode) this.parentNode.children.splice(this.parentNode.children.indexOf(this), 1); this.parentNode = null; },
      contains(el) { return this === el || this.children.some(child => child.contains(el)); },
      get isConnected() { return document.body.contains(this); },
      focus() { document.activeElement = this; },
      getContext: () => drawing,
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 1000, height: 620 }),
      clientWidth: 1000, clientHeight: 620, setPointerCapture() {}, releasePointerCapture() {}
    };
  };
  document.body = document.createElement("body");
  document.querySelector = selector => document.body.children.find(el => el.classList.contains(selector.slice(1))) || null;
  const win = H.createContext({ ...eventTarget(), document, PointerEvent: class {}, devicePixelRatio: 1,
    getComputedStyle: () => ({ color: "#111" }) });
  document.defaultView = win;
  const { sketchpad } = H.loadModules(win, ["sketchpad"]);
  const container = document.body.appendChild(document.createElement("div"));
  const opener = document.body.appendChild(document.createElement("button"));
  opener.focus();
  return { pad: sketchpad.createPad(container), container, document, win, opener };
}

H.test("zoom preserves the pointer anchor, pan uses CSS deltas, and fit locates off-page ink", () => {
  const { pad } = padFixture();
  const center = () => [pad.camera.zoom, pad.camera.centerX, pad.camera.centerY];
  assert.deepEqual(center(), [1, 500, 310]);
  assert.notEqual(pad.camera, pad.camera);
  pad.setZoom(2, 200, 110);
  assert.deepEqual(center(), [2, 350, 210]);
  pad.panBy(40, -20);
  assert.deepEqual(center(), [2, 330, 220]);
  pad.resetView();
  assert.deepEqual(center(), [1, 500, 310]);
  pad.panBy(-1600, 1400);
  const point = { button: 0, pointerType: "pen", pointerId: 5, pressure: 0.5, clientX: 100, clientY: 210 };
  pad.canvas.fire("pointerdown", point);
  pad.canvas.fire("pointerup", { ...point, clientX: 900, clientY: 410 });
  pad.resetView();
  pad.fitToContent();
  assert.equal(pad.camera.centerX, 2100);
  assert.equal(pad.camera.centerY, -1090);
  assert.ok(pad.camera.zoom * 804 <= 1000 && pad.camera.zoom * 204 <= 620, "fit includes the pen radius");
  pad.resetView();
  assert.deepEqual(center(), [1, 500, 310]);
  pad.destroy();
});

H.test("expanded view retains the canvas, restores focus and cleans up document and window handlers", () => {
  const { pad, container, document, win, opener } = padFixture();
  const canvas = pad.canvas;
  assert.equal(pad.isExpanded, false);
  pad.setExpanded(true);
  assert.equal(pad.isExpanded, true);
  assert.ok(document.body.contains(canvas) && !container.contains(canvas));
  assert.notEqual(document.activeElement, opener);
  document.body.focus();
  document.fire("keydown", { key: "Escape", target: document.body });
  assert.equal(pad.isExpanded, false);
  assert.ok(container.contains(canvas));
  assert.equal(document.activeElement, opener);
  pad.setExpanded(true);
  pad.destroy();
  assert.deepEqual(document.body.children, [container, opener]);
  assert.equal(document.body.contains(canvas), false);
  assert.equal(document.listenerCount(), 0);
  assert.equal(win.listenerCount(), 0);
});

H.test("clear is undoable and drawing after undo discards the redo branch", async () => {
  const { sketchpad } = await environment();
  const stack = sketchpad.createStrokeStack();
  const line = { points: [{ x: 2, y: 3 }] };
  const eraser = { ...line, tool: "eraser" };
  stack.undo(); stack.add(line); stack.add(eraser); stack.clear();
  assert.deepEqual(plain(stack.strokes), []);
  stack.undo(); assert.deepEqual(plain(stack.strokes), [line, eraser]);
  stack.redo(); assert.deepEqual(plain(stack.strokes), []);
  stack.undo(); stack.undo(); stack.add(line);
  assert.equal(stack.canRedo, false);
  assert.deepEqual(plain(stack.strokes), [line, line]);
});

H.test("hash is SHA-256 over exactly the submitted bytes", async () => {
  const { sketchpad } = await environment();
  const bytes = Buffer.from("xabc!").subarray(1, 4);
  const hash = await sketchpad.hashImageBytes(bytes);
  assert.equal(hash, "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  assert.equal(await sketchpad.hashImageBytes(Uint8Array.from(bytes)), hash);
  assert.notEqual(await sketchpad.hashImageBytes(Buffer.from("abd")), hash);
});

H.test("anchored estimates charge only messages after the provider's last input, including tool calls", async () => {
  const { agent, llm } = await environment();
  const prefix = { id: "input", role: "user", content: "ignored by anchor".repeat(10000) };
  const assistant = { role: "assistant", toolCalls: [{ id: "q", name: "ask", arguments: { prompt: "Which?" } }] };
  const answer = { role: "tool", content: "A", stateSnapshot: "current state" };
  const delta = llm.estimateWireMsgTokens({ tool_calls: [{ function: { name: "ask", arguments: '{"prompt":"Which?"}' } }] }) + llm.estimateWireMsgTokens({ content: "A\n\ncurrent state" });
  for (const key of ["input_tokens", "prompt_tokens"]) {
    const anchor = { messageId: "input", usage: { [key]: 163 } };
    assert.equal(agent.estimateContextTokens([prefix], anchor), 163);
    assert.equal(agent.estimateContextTokens([prefix, assistant, answer], anchor), 163 + delta);
  }
  assert.equal(agent.estimateContextTokens([prefix, assistant, answer], { messageId: "missing", prompt_tokens: 1 }), llm.estimateWireMsgTokens(prefix) + delta);
});

H.test("schema-directed healing preserves free text and canonical values and heals nested plan nodes", async () => {
  const { agent } = await environment();
  const raw = { conceptId: "A", answer: "false", isolated: "false", transferTier: "2", confidence: "80", statement: "[1,2]", verifySpec: '{"type":"calc"}', malRuleIds: '["a","b"]' };
  const fixed = agent.prepareArguments("lh_pose_problem", JSON.stringify(raw));
  assert.deepEqual(plain(fixed), { targetConceptId: "A", correctAnswer: "false", isolated: false, transferTier: 2, confidence: 80, statement: "[1,2]", verifySpec: { type: "calc" }, malRuleIds: ["a", "b"] });
  assert.deepEqual(plain(agent.prepareArguments("lh_pose_problem", fixed)), plain(fixed));
  assert.equal(raw.isolated, "false");
  assert.equal(agent.prepareArguments("lh_pose_problem", { ...raw, isolated: "true", correctAnswer: "given" }).correctAnswer, "given");
  assert.equal(agent.prepareArguments("lh_pose_problem", { isolated: "true" }).isolated, true);
  assert.deepEqual(plain(agent.prepareArguments("lh_plan_init", { nodes: '[{"deps":"[]"}]' })), { nodes: [{ deps: [] }] });
  assert.equal(agent.prepareArguments("lh_verify", { code: "false" }).code, "false");
});

async function longChat(LH) {
  const chat = await LH.store.createChat({ goal: "history" });
  chat.plan = { goalTitle: "plan to preserve", nodes: [] };
  chat.pending = { kind: "free", answeredOnce: true };
  chat.messages.push({ id: "k", role: "user", display: "kickoff", content: "Begin" });
  for (let i = 0; i < 12; i++) {
    chat.messages.push({ id: "a" + i, role: "assistant", content: "Lesson " + i, toolCalls: [{ id: "q" + i, name: "lh_pose_probe", arguments: { prompt: "Question " + i, correctAnswer: "private key" } }] });
    chat.messages.push({ id: "u" + i, role: "tool", toolCallId: "q" + i, display: "answer", content: "My answer " + i, stateSnapshot: `[STATE_SNAPSHOT turn=${i}]` });
  }
  await LH.store.saveChat(chat);
  return chat;
}

H.test("think-time compaction deduplicates work, preserves full UI history, folds snapshots and keeps wire pairs", async () => {
  const LH = await environment();
  const chat = await longChat(LH);
  const before = JSON.stringify(chat.messages);
  let calls = 0;
  LH.llm.chat = async opts => {
    calls++;
    assert.equal(opts.profile.id, "cheap");
    assert.equal(opts.cacheRetention, "none");
    assert.ok(!JSON.stringify(opts.messages).includes("private key"));
    return { content: "Progress summary" };
  };
  const first = LH.agent.scheduleThinkTimeCompaction(chat, { threshold: 1 });
  assert.equal(first, LH.agent.scheduleThinkTimeCompaction(chat));
  assert.equal(calls, 0);
  assert.equal(await first, "compacted");
  const marker = chat.messages.at(-1);
  assert.equal(marker.role, "compaction");
  assert.equal(marker.kind, "compaction");
  assert.deepEqual(plain(marker.preservedPlan), plain(chat.plan));
  assert.equal(JSON.stringify(chat.messages.slice(0, -1)), before);
  const items = LH.view.projectView(chat).items;
  assert.equal(items.filter(i => i.type === "learner-answer").length, 12);
  assert.equal(items.filter(i => i.type === "compaction-cut").length, 1);
  const wire = LH.view.toLlmMessages(chat);
  assert.ok(wire.length < chat.messages.length);
  const text = JSON.stringify(wire);
  for (const value of ["Progress summary", "plan to preserve", "My answer 11"]) assert.ok(text.includes(value));
  assert.equal(text.includes("My answer 0"), false);
  assert.equal((text.match(/STATE_SNAPSHOT/g) || []).length, 1);
  for (let i = 0; i < wire.length; i++) if (wire[i].tool_calls) assert.equal(wire[i + 1].tool_call_id, wire[i].tool_calls[0].id);
  assert.equal(await LH.agent.scheduleThinkTimeCompaction(chat, { threshold: 1 }), "skipped");
  assert.equal(calls, 1);
});

H.test("a learner turn supersedes an in-flight cheap summary without waiting for it", async () => {
  const LH = await environment();
  const chat = await longChat(LH);
  let started, finish;
  const ready = new Promise(resolve => { started = resolve; });
  LH.llm.chat = opts => {
    if (opts.profile.id !== "cheap") return { mode: "native", content: "Continue" };
    started();
    return new Promise(resolve => { finish = () => resolve({ content: "Obsolete" }); });
  };
  const job = LH.agent.scheduleThinkTimeCompaction(chat, { threshold: 1 });
  await ready;
  await LH.agent.sendMessage(chat.id, "Moving on");
  finish();
  assert.equal(await job, "skipped");
  assert.ok(!chat.messages.some(m => m.role === "compaction"));
});

H.test("live turns persist the usage anchor, accept healed questions and reuse sketch transcriptions", async () => {
  const LH = await environment();
  let main = 0, vision = 0;
  const dataUrl = "data:image/png;base64,iVBORw0KGgo=";
  LH.llm.chat = async opts => {
    if (opts.profile.id === "vision") {
      vision++;
      assert.equal(opts.messages[0].content[1].image_url.url, dataUrl);
      return { content: "x = 2" };
    }
    main++;
    if (main > 1) assert.ok(JSON.stringify(opts.messages).includes("x = 2"));
    return { mode: "native", usage: { prompt: 850, completion: 40 }, toolCalls: [{ id: "q" + main, name: "lh_pose_probe", arguments: { concept: "x", format: "mcq", prompt: "Which?", correctIndex: 1, options: '["1","2"]' } }] };
  };
  const chat = await LH.agent.startTeach({ goal: "x" });
  assert.deepEqual(plain(chat.pending.payload.options), ["1", "2"]);
  assert.equal(chat.lastUsageAnchor.messageId, chat.messages[0].id);
  assert.equal(chat.lastUsageAnchor.prompt_tokens, 850);
  for (let i = 0; i < 2; i++) await LH.agent.submitAnswer(chat.id, { attachment: { dataUrl }, selectedIndex: 1 });
  assert.equal(vision, 1);
  assert.equal(main, 3);
  assert.equal(JSON.stringify(chat).includes(dataUrl), false);
});

H.run();

/* Shared helpers for LearnHarness tests. Node built-ins only (jsdom optional via tryRequire).
 * Usage:
 *   const H = require("./_load.cjs");
 *   H.test("name", async () => { ... });
 *   H.run();
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const ROOT = path.resolve(__dirname, "..", "..");
const tests = [];
const channelHandles = new Set();
const { BroadcastChannel, MessageChannel } = require("node:worker_threads");

class TestBroadcastChannel extends BroadcastChannel {
  constructor(...args) {
    super(...args);
    channelHandles.add(this);
  }
}

class TestMessageChannel extends MessageChannel {
  constructor() {
    super();
    channelHandles.add(this.port1);
    channelHandles.add(this.port2);
  }
}

class SkippedTest extends Error {}

function skip(reason) {
  throw new SkippedTest(reason);
}

function test(name, fn) {
  tests.push({ name, fn });
}

async function run() {
  let failed = 0;
  let skipped = 0;
  for (const t of tests) {
    const unfinished = () => {
      console.log(`FAIL ${t.name} (event loop drained while the test was pending)`);
      process.exitCode = 1;
    };
    process.once("beforeExit", unfinished);
    try {
      await t.fn();
      console.log("PASS " + t.name);
    } catch (e) {
      if (e instanceof SkippedTest) {
        skipped++;
        console.log(`SKIP ${t.name} (${e.message})`);
      } else {
        failed++;
        console.log("FAIL " + t.name);
        console.log("     " + (e && e.stack ? e.stack.split("\n").slice(0, 6).join("\n     ") : e));
      }
    } finally {
      process.removeListener("beforeExit", unfinished);
      for (const handle of channelHandles) handle.close();
      channelHandles.clear();
    }
  }
  const file = path.basename(process.argv[1] || "");
  console.log(`${file}: ${tests.length - failed - skipped} passed, ${failed} failed, ${skipped} skipped`);
  if (failed) process.exit(1);
}

function createStorage() {
  const m = new Map();
  return {
    get length() {
      return m.size;
    },
    key(i) {
      return Array.from(m.keys())[i] ?? null;
    },
    getItem(k) {
      return m.has(String(k)) ? m.get(String(k)) : null;
    },
    setItem(k, v) {
      m.set(String(k), String(v));
    },
    removeItem(k) {
      m.delete(String(k));
    },
    clear() {
      m.clear();
    },
    _map: m
  };
}

/** A vm context that looks enough like a browser window for the harness modules. */
function createContext(extra) {
  const win = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    queueMicrotask,
    Promise,
    fetch: (...a) => globalThis.fetch(...a),
    Response,
    Request,
    Headers,
    ReadableStream,
    TextEncoder,
    TextDecoder,
    AbortController,
    AbortSignal,
    DOMException,
    BroadcastChannel,
    MessageChannel,
    URL,
    structuredClone,
    performance,
    crypto: globalThis.crypto,
    location: { protocol: "file:", href: "file:///self-study/index.html", hash: "" },
    localStorage: createStorage(),
    sessionStorage: createStorage(),
    navigator: { userAgent: "node-test" }
  };
  Object.assign(win, extra || {});
  if (win.BroadcastChannel === BroadcastChannel) win.BroadcastChannel = TestBroadcastChannel;
  if (win.MessageChannel === MessageChannel) win.MessageChannel = TestMessageChannel;
  win.window = win;
  win.globalThis = win;
  win.self = win;
  return vm.createContext(win);
}

/** Execute assets/harness/<name>.js inside ctx, in the given order. Returns ctx.LearnHarness. */
const UI_MODULES = ["ui_mathpad", "ui_modals", "ui_dock", "ui_workbench", "ui_shell", "ui"];

function readUiSource() {
  return UI_MODULES.map(name => fs.readFileSync(path.join(ROOT, "assets/harness", name + ".js"), "utf8")).join("\n");
}

function loadModules(ctx, names) {
  for (const n of names.flatMap(name => name === "ui" ? UI_MODULES : [name])) {
    const rel = path.join("assets", "harness", n + ".js");
    const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
    vm.runInContext(code, ctx, { filename: rel });
  }
  return ctx.LearnHarness;
}

/** Run arbitrary project-relative script files in ctx (e.g. hub.js). */
function loadFiles(ctx, rels) {
  for (const rel of rels) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
  }
  return ctx;
}

const enc = new TextEncoder();

/** Build an SSE Response. events: objects (JSON-encoded) or raw strings. Appends [DONE] unless opts.noDone. */
function sseResponse(events, opts) {
  const o = Object.assign({ chunkSize: 0, status: 200, headers: {}, noDone: false }, opts || {});
  let text = "";
  for (const ev of events) {
    text += "data: " + (typeof ev === "string" ? ev : JSON.stringify(ev)) + "\n\n";
  }
  if (!o.noDone) text += "data: [DONE]\n\n";
  const bytes = enc.encode(text);
  const size = o.chunkSize > 0 ? o.chunkSize : bytes.length;
  let i = 0;
  const stream = new ReadableStream({
    pull(controller) {
      if (i >= bytes.length) {
        controller.close();
        return;
      }
      controller.enqueue(bytes.slice(i, i + size));
      i += size;
    }
  });
  return new Response(stream, {
    status: o.status,
    headers: Object.assign({ "content-type": "text/event-stream; charset=utf-8" }, o.headers)
  });
}

function jsonResponse(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { "content-type": "application/json" }
  });
}

function textResponse(text, status) {
  return new Response(String(text), { status: status || 200, headers: { "content-type": "text/plain" } });
}

/** Fake fetch. handler(url, init, parsedBody, callIndex) -> Response | Promise<Response>. */
function fakeFetch(handler) {
  const calls = [];
  const f = async (url, init) => {
    init = init || {};
    let body = null;
    if (typeof init.body === "string") {
      try {
        body = JSON.parse(init.body);
      } catch (_) {
        body = init.body;
      }
    }
    const call = { url: String(url), init, body };
    calls.push(call);
    if (init.signal && init.signal.aborted) {
      const err = new Error("The operation was aborted.");
      err.name = "AbortError";
      throw err;
    }
    return handler(String(url), init, body, calls.length - 1);
  };
  f.calls = calls;
  return f;
}

/** Convenience: SSE chunks for an assistant turn with optional text and native tool calls. */
function assistantSse({ content, reasoning, toolCalls }) {
  const events = [];
  if (reasoning) events.push({ choices: [{ index: 0, delta: { reasoning_content: reasoning } }] });
  if (content) events.push({ choices: [{ index: 0, delta: { content } }] });
  (toolCalls || []).forEach((tc, i) => {
    const args = typeof tc.arguments === "string" ? tc.arguments : JSON.stringify(tc.arguments || {});
    events.push({
      choices: [
        {
          index: 0,
          delta: {
            tool_calls: [{ index: i, id: tc.id || "call_" + i, type: "function", function: { name: tc.name, arguments: "" } }]
          }
        }
      ]
    });
    events.push({ choices: [{ index: 0, delta: { tool_calls: [{ index: i, function: { arguments: args } }] } }] });
  });
  events.push({ choices: [{ index: 0, delta: {}, finish_reason: toolCalls && toolCalls.length ? "tool_calls" : "stop" }] });
  return events;
}

function tryRequire(name) {
  let resolved;
  try {
    resolved = require.resolve(name);
  } catch (err) {
    if (err.code === "MODULE_NOT_FOUND") return null;
    throw err;
  }
  // Loading a broken installation must fail the test, not silently skip it.
  return require(resolved);
}

module.exports = {
  ROOT,
  assert,
  skip,
  test,
  run,
  createContext,
  createStorage,
  UI_MODULES,
  readUiSource,
  loadModules,
  loadFiles,
  sseResponse,
  jsonResponse,
  textResponse,
  fakeFetch,
  assistantSse,
  tryRequire
};

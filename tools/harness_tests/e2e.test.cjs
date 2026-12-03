/* End-to-end: real core engine + real j1ac course + all six harness modules in jsdom, with a scripted fake API.
 * Clicks through launch → MCQ probe → probe_done → plan + code_fill check, the way a learner would.
 * Added during integration after finding that MCQ selections were lost on submit (radio `change` not
 * reaching the draft map), so the local-grading line never reached the model.
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const H = require("./_load.cjs");
const { assert } = H;
const jsdom = H.tryRequire("jsdom");
const read = (r) => fs.readFileSync(path.join(H.ROOT, r), "utf8");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function boot(replies) {
  const html = read("index.html").replace(/<script[^>]*><\/script>/g, "").replace(/<link[^>]*>/g, "");
  const dom = new jsdom.JSDOM(html, {
    url: pathToFileURL(path.join(H.ROOT, "index.html")).href,
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true
  });
  const w = dom.window;
  const errors = [];
  w.console.error = (...a) => errors.push(a.map(String).join(" "));
  w.console.warn = () => {};
  w.indexedDB = undefined;
  w.scrollTo = () => {};
  Object.defineProperty(w, "localStorage", { value: H.createStorage(), configurable: true });
  Object.defineProperty(w, "sessionStorage", { value: H.createStorage(), configurable: true });
  Object.assign(w, { TextEncoder, TextDecoder, ReadableStream, Response, Headers });
  const bodies = [];
  let step = 0;
  w.fetch = async (url, init) => {
    bodies.push({ url, init, body: JSON.parse(init.body) });
    return H.sseResponse(replies[step++] || H.assistantSse({ content: "end" }));
  };
  w.eval(read("assets/core/hub.js"));
  w.eval(read("courses/registry.js"));
  w.eval(read("assets/core/app.js"));
  for (const m of ["prompts", "sanitize", "store", "llm", "agent", ...H.UI_MODULES]) w.eval(read("assets/harness/" + m + ".js"));
  w.document.dispatchEvent(new w.Event("DOMContentLoaded"));
  await wait(300);
  w.location.hash = "#/j1ac/harness";
  await wait(400);
  const LH = w.LearnHarness;
  await LH.store.init();
  await LH.store.saveProfile({ ...LH.store.getActiveProfile(), baseUrl: "https://api.example.com/v1", model: "m1" });
  await LH.store.setKey(LH.store.getActiveProfile().id, "sk-SECRET-e2e", { remember: false });
  w.APP.refresh();
  await wait(100);
  return { w, LH, bodies, errors, main: () => w.document.getElementById("mainContent") };
}

const REPLIES = [
  H.assistantSse({
    content: "先看你对整除的理解。",
    toolCalls: [
      {
        id: "c1",
        name: "lh_pose_probe",
        arguments: {
          concept: "整除",
          format: "mcq",
          prompt: "$3 \\mid 12$ 成立吗？<img src=x onerror=alert(1)>",
          options: ["成立", "不成立"],
          correctIndex: 0
        }
      }
    ]
  }),
  H.assistantSse({
    toolCalls: [
      { id: "c2", name: "lh_probe_done", arguments: { concreteGoal: "理解裴蜀引理", held: ["整除"], edge: ["线性组合"], previousOutcome: "pass" } }
    ]
  }),
  H.assistantSse({
    content: "从线性组合出发。",
    toolCalls: [
      {
        id: "c3",
        name: "lh_plan_init",
        arguments: {
          goalTitle: "裴蜀引理",
          nodes: [
            { id: "n1", title: "整除", deps: [] },
            { id: "n2", title: "线性组合集合", deps: ["n1"] },
            { id: "goal", title: "裴蜀引理", deps: ["n2"] }
          ]
        }
      },
      {
        id: "c4",
        name: "lh_pose_check",
        arguments: {
          nodeId: "n2",
          stepClaim: "S 非空",
          format: "code_fill",
          prompt: "补全 gcd 函数",
          codeTemplate: "int g(int a,int b){ return b? /* TODO */ : a; }",
          knowledgePoints: [{ title: "递归", detail: "gcd(a,b)=gcd(b,a mod b)" }]
        }
      }
    ]
  })
];

H.test("E2E: launch → MCQ probe (local grading) → probe_done → plan + code_fill check", async () => {
  if (!jsdom) H.skip("jsdom not installed");
  const { w, LH, bodies, errors, main } = await boot(REPLIES);

  assert.ok(w.document.getElementById("lhHeaderSlot"), "header AI button slot");
  assert.ok(w.document.getElementById("appSidebar").textContent.includes("AI 伴学"), "sidebar AI group");

  const goal = main().querySelector("textarea");
  assert.ok(goal, "launch goal textarea");
  goal.value = "理解裴蜀引理";
  goal.dispatchEvent(new w.Event("input", { bubbles: true }));
  main().querySelector('[data-lh-action="start-teach"]').click();
  await wait(600);

  let dock = main().querySelector(".lh-dock");
  assert.ok(dock, "probe dock rendered");
  assert.equal(dock.querySelectorAll('input[type="radio"]').length, 2);
  const liveOn = [...main().querySelectorAll("*")].filter((e) => [...e.attributes].some((a) => /^on/i.test(a.name)));
  assert.equal(liveOn.length, 0, "no live on* attributes from injected model text");
  assert.ok(!main().querySelector("img"), "injected <img> neutralised");
  assert.ok(!/correctIndex/.test(main().innerHTML), "correctIndex never in DOM");

  // Select option A by click only (jsdom does not fire `change` here) and submit.
  dock.querySelectorAll('input[type="radio"]')[0].click();
  dock.querySelector('[data-lh-action="submit-answer"]').click();
  await wait(900);

  const chat = LH.store.listChats({ courseId: "j1ac" })[0];
  assert.equal(chat.phase, "teach");
  assert.equal(chat.pending && chat.pending.kind, "check");
  assert.equal(chat.plan.nodes.length, 3);
  assert.equal(bodies.length, 3, "probe, probe_done, plan+check = 3 model calls");

  const toolMsg = bodies[1].body.messages.find((m) => m.role === "tool");
  assert.ok(/Selected option: A/.test(toolMsg.content), "selected option forwarded");
  assert.ok(/Local grading: correct/.test(toolMsg.content), "local grading forwarded to the model");
  assert.equal(chat.outcomes.filter((o) => o.source === "local").length, 1, "local outcome recorded");

  // Authorization header present, key never persisted to localStorage.
  assert.equal(bodies[0].init.headers.Authorization, "Bearer sk-SECRET-e2e");
  assert.ok(!JSON.stringify(Object.assign({}, w.localStorage._map ? Object.fromEntries(w.localStorage._map) : {})).includes("SECRET"));

  dock = main().querySelector(".lh-dock");
  const reveal = dock.querySelector("[data-lh-check-reveal]");
  assert.ok(reveal, "reading-mode check can be revealed");
  assert.equal(dock.querySelector(".lh-kp-box, #lhDockAnswer"), null, "answer controls hidden until reveal");
  reveal.click();
  dock = main().querySelector(".lh-dock");
  const kp = dock.querySelector(".lh-kp-box");
  const editor = dock.querySelector("#lhDockAnswer");
  assert.ok(editor, "code editor for revealed check");
  assert.ok(kp, "knowledge-points panel for code_fill");
  assert.ok(kp.compareDocumentPosition(editor) & w.Node.DOCUMENT_POSITION_FOLLOWING, "knowledge points shown above the editor");

  const nodes = main().querySelectorAll("svg g.lh-graph-node");
  assert.equal(nodes.length, 3, "dependency graph nodes");
  assert.ok(main().querySelector("g.lh-graph-node.status-current"), "current node highlighted");

  w.location.hash = "#/j1ac/ch5";
  await wait(300);
  assert.ok(main().querySelectorAll(".lh-card-slot").length > 0, "card actions on chapter view");
  assert.deepEqual(errors, [], "no console.error during the flow");
  w.close();
});

// jsdom + BroadcastChannel can keep handles open; exit explicitly once results are printed.
H.run().then(() => process.exit(0));

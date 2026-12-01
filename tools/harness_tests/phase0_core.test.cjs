"use strict";

const H = require("./_load.cjs");
const { assert } = H;
const modules = ["prompts", "sanitize", "store", "llm", "agent"];
const courseId = "p0";
const copy = value => value === undefined ? undefined : JSON.parse(JSON.stringify(value));

function fnv1a(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, 0);
}

function concept(label) {
  return {
    id: `${courseId}:ch1:${fnv1a("definition|" + label)}`,
    chapter: "ch1",
    labelEn: label,
    labelZh: label,
    type: "definition"
  };
}

const [base, first, second] = ["Premise", "First target", "Second target"].map(concept);
const graph = {
  nodes: [base, first, second],
  edges: [
    { premises: [base.id], conclusion: first.id },
    { premises: [base.id], conclusion: second.id }
  ]
};
const courseObj = {
  manifest: { id: courseId, meta: { code: "P0", titleZh: "P0测试", titleEn: "P0 Test" } },
  data: { graph }
};

function load(options = {}) {
  const ctx = H.createContext(options);
  ctx.CourseHub = ctx.window.CourseHub = {
    fingerprint: fnv1a,
    get(id) { return id === courseId ? (options.courseObj || courseObj) : null; }
  };
  ctx.APP = ctx.window.APP = { state: () => ({ langMode: "zh" }) };
  for (const key of ["localStorage", "indexedDB", "fetch"]) {
    if (key in options) ctx[key] = ctx.window[key] = options[key];
  }
  const LH = H.loadModules(ctx, modules);
  return { ctx, ...LH };
}

function chatFor(anchor = null) {
  return { id: "chat-p0", courseId, anchor, mode: "teach", messages: [], turns: [], plan: { nodes: [] } };
}

H.test("P0-1. resolveNodeRef priority order (explicit -> plan -> anchor -> graph title -> ephemeral) + rawRef", () => {
  const { agent } = load();
  const chat = chatFor({ nodeIds: [second.id, first.id] });
  chat.plan.nodes.push(
    { id: "n1", courseNodeId: base.id, title: first.labelEn },
    { id: "n_leg", conceptRef: "p0:ch1:legacy" }
  );
  function expect(kind, raw, nodeRef, resolvedBy, extra = {}) {
    const args = [chat, kind, raw, "call-p0", { courseObj, ...extra }];
    const result = agent.resolveNodeRefDetailed(...args);
    assert.equal(result.rawRef, raw);
    assert.equal(result.nodeRef, nodeRef);
    assert.equal(result.resolvedBy, resolvedBy);
    assert.equal(agent.resolveNodeRef(...args), nodeRef);
  }
  expect("probe", "n1", first.id, "explicit", { targetConceptId: first.id });
  expect("probe", "n1", base.id, "plan");
  expect("probe", first.labelEn, base.id, "plan");
  expect("check", "n_leg", "p0:ch1:legacy", "plan_conceptRef");
  chat.plan.nodes = [];
  expect("probe", first.labelEn, second.id, "anchor");
  chat.anchor = { id: `${second.id}|${first.id}` };
  expect("probe", first.labelEn, second.id, "anchor");
  chat.anchor = null;
  expect("probe", first.labelEn, first.id, "graph_title");
  for (const raw of ["First target extra", "Unmapped topic"]) {
    expect("probe", raw, `chat:chat-p0:probe:${raw}`, "ephemeral");
  }
});

function toolResponse(name, args, id) {
  return H.sseResponse(H.assistantSse({ toolCalls: [{ id, name, arguments: args }] }));
}

async function answeredChat(mode, anchor, raw, explicit) {
  const practice = mode === "practice";
  const target = explicit ? { targetConceptId: explicit } : {};
  const probe = { concept: raw, format: "free", prompt: "Explain the premise.", ...target };
  const problem = { title: raw, type: "calc", statement: "Solve for x.", solution: "Apply the premise.", ...target };
  const responses = [
    toolResponse(practice ? "lh_pose_problem" : "lh_pose_probe", practice ? problem : probe, "pose-1"),
    practice
      ? toolResponse("lh_conclude_problem", { outcome: "solved", feedback: "Correct", recallCue: "Premise" }, "grade-1")
      : toolResponse("lh_pose_probe", { ...probe, previousOutcome: "pass" }, "grade-1")
  ];
  const fetchImpl = H.fakeFetch((_url, _init, _body, idx) => responses[idx]);
  const app = load({ fetch: fetchImpl });
  const backend = app.store.createMemoryBackend();
  await app.store.init({ backend, fetchImpl });
  const profile = { id: "p0-profile", name: "P0", baseUrl: "https://p0.invalid/v1", model: "test" };
  await app.store.saveProfile(profile);
  await app.store.setKey(profile.id, "test-key");
  const options = { courseId, courseObj, anchor, profileId: profile.id, fetchImpl };
  const result = practice ? await app.agent.startPractice(options) : await app.agent.startTeach(options);
  const chat = result.chat || result;
  await app.agent.submitAnswer(chat.id, { answer: "Apply the premise.", confidence: 95, action: "answer" });
  return { ...app, backend, chat: app.store.getChat(chat.id) };
}

H.test("P0-2. End-to-end Prober & Practitioner evidence maps to canonical FNV-1a IDs with rawRef preserved", async () => {
  const cases = [
    [{ nodeIds: [first.id] }, "A probe", undefined, first.id],
    [{ id: `${second.id}|${first.id}` }, "A problem", undefined, second.id],
    [{ nodeIds: [second.id] }, "Explicit topic", first.id, first.id],
    [null, first.labelEn, undefined, first.id],
    [null, "Unmapped topic", undefined, null]
  ];
  for (const mode of ["teach", "practice"]) {
    const kind = mode === "teach" ? "probe" : "problem";
    for (const [anchor, raw, explicit, expected] of cases) {
      const { store, chat } = await answeredChat(mode, anchor, raw, explicit);
      const rows = await store.listEvidence({ courseId });
      const row = rows.find(item => item.rawRef === raw);
      assert.ok(row, `${mode} must persist evidence for ${raw}`);
      assert.equal(row.nodeRef, expected ?? (kind === "problem" ? `chat:${chat.id}:problem:pose-1` : `chat:${chat.id}:probe:${raw}`));
    }
  }
});

H.test("P0-3. buildGraphPredecessorsBlock & buildWireMessages support multi-node anchors with clean target/predecessor deduplication", () => {
  const repeatedCourse = {
    manifest: courseObj.manifest,
    data: { graph: { nodes: graph.nodes, edges: [...graph.edges, ...graph.edges] } }
  };
  const { agent } = load({ courseObj: repeatedCourse });
  const ids = [second.id, first.id, second.id];
  for (const anchor of [{ nodeIds: ids }, { id: ids.join("|") }]) {
    const chat = chatFor(anchor);
    const block = agent.buildGraphPredecessorsBlock(chat, repeatedCourse);
    assert.ok(block.startsWith("课程依赖图直接前驱（可核实引用）："));
    const targets = block.split(/^\s*-\s+/m).slice(1);
    assert.equal(targets.length, 2);
    for (const node of [first, second]) {
      const target = targets.find(text => text.startsWith(`${node.id} (`));
      assert.ok(target, node.id);
      assert.equal(target.split(base.id).length - 1, 1);
    }
    const wire = agent.buildWireMessages(chat, "prober");
    assert.ok(wire[0].content.includes(block));
  }
});

function names(items) {
  const result = Array.from(items);
  result.contains = value => result.includes(value);
  return result;
}

// Finish only after request handlers and their follow-up requests have run.
function indexedDbFixture() {
  const databases = new Map();
  function open(name, version) {
    const req = {};
    queueMicrotask(() => {
      if (!databases.has(name)) databases.set(name, { version: 0, stores: new Map() });
      const state = databases.get(name);
      const db = {
        get version() { return state.version; },
        get objectStoreNames() { return names(state.stores.keys()); },
        close() {},
        createObjectStore(col, opts) {
          assert.ok(!state.stores.has(col), `duplicate store ${col}`);
          state.stores.set(col, { keyPath: opts?.keyPath ?? null, indexes: new Set(), rows: new Map() });
          return req.transaction.objectStore(col);
        },
        transaction() {
          let aborted = false;
          let pending = 0;
          let finished = false;
          function finish() {
            if (pending || finished) return;
            finished = true;
            if (aborted) tx.onabort?.({ target: tx });
            else tx.oncomplete?.({ target: tx });
          }
          function request(action) {
            const r = {};
            pending++;
            queueMicrotask(() => {
              if (!aborted) {
                r.result = copy(action());
                r.onsuccess?.({ target: r });
              }
              pending--;
              queueMicrotask(finish);
            });
            return r;
          }
          const tx = {
            abort() { aborted = true; },
            objectStore(col) {
              const store = state.stores.get(col);
              assert.ok(store, `unknown store ${col}`);
              const { indexes, keyPath, rows } = store;
              return {
                keyPath,
                indexNames: { _set: indexes, contains: key => indexes.has(key) },
                createIndex(key, path) {
                  assert.ok(!indexes.has(key), `duplicate index ${key}`);
                  assert.equal(typeof path, "string");
                  indexes.add(key);
                },
                put(value, key) {
                  if (keyPath && arguments.length >= 2 && key !== undefined) {
                    throw new Error("DataError: inline keyPath store cannot take explicit key");
                  }
                  const id = keyPath ? value[keyPath] : key;
                  assert.ok(id != null, `missing key in ${col}`);
                  const record = copy(value);
                  return request(() => { rows.set(id, record); return id; });
                },
                get: key => request(() => rows.get(key)),
                delete: key => request(() => { rows.delete(key); }),
                getAll: () => request(() => Array.from(rows.values())),
                getAllKeys: () => request(() => Array.from(rows.keys()))
              };
            }
          };
          queueMicrotask(finish);
          return tx;
        }
      };
      req.result = db;
      if (version > state.version) {
        const oldVersion = state.version;
        state.version = version;
        req.transaction = db.transaction();
        req.onupgradeneeded?.({ target: req, oldVersion, newVersion: version });
      }
      req.onsuccess?.({ target: req });
    });
    return req;
  }
  return { open, databases };
}

function openLegacy(idb, name) {
  return new Promise(resolve => {
    const req = idb.open(name, 2);
    req.onupgradeneeded = () => {
      const chats = req.result.createObjectStore("chats");
      chats.put({ id: "legacy", title: "Version two" }, "legacy");
    };
    req.onsuccess = () => { req.result.close(); resolve(); };
  });
}

H.test("P0-4. IndexedDB DB_VERSION===3, idempotent v2->v3 upgrade, inline keyPath round-trip and legacy data", async () => {
  const idb = indexedDbFixture();
  const dbName = "p0-upgrade";
  await openLegacy(idb, dbName);
  for (let attempt = 0; attempt < 2; attempt++) {
    const { store } = load({ indexedDB: idb });
    assert.equal(store.DB_VERSION, 3);
    const backend = await store.createIdbBackend(dbName);
    await store.init({ backend });
    const state = idb.databases.get(dbName);
    assert.equal(state.version, 3);
    const evidence = state.stores.get("evidence_v2");
    for (const index of ["courseId", "nodeId"]) assert.ok(evidence.indexes.has(index), index);
    assert.equal((await store.getChat("legacy")).title, "Version two");
    if (!attempt) await store.addEvidence({ id: "e1", courseId, nodeRef: first.id, rawRef: "raw-1", outcome: "pass" });
    const matches = (await store.listEvidence({ courseId })).filter(row => row.nodeRef === first.id);
    assert.equal(matches.length, 1);
    assert.equal(matches[0].rawRef, "raw-1");
    for (const [col, keyPath, value] of [
      ["overlays", "courseId", { courseId, schemaVersion: 3, concepts: {} }],
      ["evidence_v2", "id", { id: "ev2-1", courseId, nodeId: first.id, outcome: "pass" }],
      ["hub_mastery", "courseId", { courseId, ids: [first.id], revision: 1 }]
    ]) {
      assert.equal(state.stores.get(col).keyPath, keyPath);
      const key = value[keyPath];
      if (!attempt) await backend.put(col, key, value);
      assert.deepEqual(copy(await backend.get(col, key)), value);
    }
  }
});

H.test("P0-5. getHubMastery/saveHubMastery round-trip across IDB, memory, localStorage mirror and offline fallback", async () => {
  const idb = indexedDbFixture();
  for (const type of ["memory", "idb"]) {
    const app = load({ indexedDB: idb });
    const storage = app.ctx.window.localStorage;
    const backend = type === "memory" ? app.store.createMemoryBackend() : await app.store.createIdbBackend("p0-mastery");
    await app.store.init({ backend });
    const ids = [first.id, second.id];
    const key = `hub:${courseId}:mastered`;
    assert.deepEqual(copy(await app.store.saveHubMastery(courseId, ids)).sort(), [...ids].sort());
    assert.deepEqual(JSON.parse(storage.getItem(key)), { [first.id]: true, [second.id]: true });
    await app.store.saveHubMastery(courseId, { [first.id]: false, [second.id]: true });
    assert.deepEqual(copy(await app.store.getHubMastery(courseId)), [second.id]);
    assert.deepEqual(JSON.parse(storage.getItem(key)), { [second.id]: true });
    if (type === "idb") {
      const reload = load({ indexedDB: idb }).store;
      await reload.init({ backend: await reload.createIdbBackend("p0-mastery") });
      assert.deepEqual(copy(await reload.getHubMastery(courseId)), [second.id]);
    }
    const offline = load({ localStorage: storage }).store;
    await offline.init({ backend: offline.createMemoryBackend() });
    assert.deepEqual(copy(await offline.getHubMastery(courseId)), [second.id]);
  }
});

function proxyFixture() {
  const collections = Object.fromEntries(["settings", "profiles", "chats", "evidence", "overlays", "evidence_v2", "hub_mastery"].map(col => [col, []]));
  const puts = [];
  const conflicts = [];
  async function fetchImpl(url, options = {}) {
    const path = new URL(url, "http://localhost").pathname;
    const method = options.method || "GET";
    if (path === "/api/health") return H.jsonResponse({ ok: true, version: 3, proxy: true, sandbox: { enabled: false, toolchains: { c: false, cpp: false, python: true, sympy: true } } });
    if (path === "/api/auth/status") return H.jsonResponse({ ok: true, profiles: {} });
    if (path === "/api/store") return H.jsonResponse({ ok: true, collections: copy(collections) });
    const match = /^\/api\/store\/([^/]+)\/([^/]+)$/.exec(path);
    assert.ok(match, `${method} ${path}`);
    const [, col, encodedId] = match;
    const id = decodeURIComponent(encodedId);
    const rows = collections[col] ||= [];
    const index = rows.findIndex(row => row.id === id);
    if (method === "GET") return index < 0 ? H.jsonResponse({ ok: false }, 404) : H.jsonResponse({ ok: true, ...copy(rows[index]) });
    assert.equal(method, "PUT");
    const body = JSON.parse(options.body);
    const actualRevision = index < 0 ? 0 : rows[index].value.revision;
    puts.push({ col, id, ...body });
    if (body.expectedRevision != null && body.expectedRevision !== actualRevision) {
      conflicts.push({ col, actualRevision });
      return H.jsonResponse({ error: { code: "CONFLICT", actualRevision } }, 409);
    }
    const record = { id, value: copy(body.value) };
    if (index < 0) rows.push(record);
    else rows[index] = record;
    return H.jsonResponse({ ok: true });
  }
  return { collections, puts, conflicts, fetchImpl };
}

H.test("P0-6. hub_mastery proxy sync with CAS expectedRevision, checkTombstone, and 409 CONFLICT reload", async () => {
  const server = proxyFixture();
  const { fetchImpl } = server;
  async function client() {
    const { store } = load({ fetch: fetchImpl });
    await store.init({ backend: await store.createProxyBackend({ fetchImpl }), fetchImpl });
    return store;
  }
  const writer = await client();
  await writer.saveHubMastery(courseId, [first.id]);
  const stale = await client();
  assert.deepEqual(copy(await stale.getHubMastery(courseId)), [first.id]);
  const revision = server.collections.hub_mastery[0].value.revision;
  await writer.saveHubMastery(courseId, [second.id]);
  const puts = server.puts.filter(row => row.col === "hub_mastery");
  assert.equal(puts.length, 2);
  assert.equal(puts[0].expectedRevision, 0);
  assert.equal(puts[1].expectedRevision, revision);
  assert.ok(puts.every(row => row.id === courseId && row.checkTombstone === true));
  await assert.rejects(() => stale.saveHubMastery(courseId, []));
  assert.equal(server.conflicts.length, 1);
  assert.deepEqual(server.collections.hub_mastery[0].value.ids, [second.id]);
  assert.deepEqual(copy(await stale.getHubMastery(courseId)), [second.id]);
});

H.test("P0-7. PRESETS & PROVIDER_PRESETS include Magpie Gateway (Local) preset and keep all 7 existing presets intact", () => {
  const { store } = load();
  assert.strictEqual(store.PROVIDER_PRESETS, store.PRESETS);
  assert.equal(store.PRESETS.length, 8);
  const ids = store.PRESETS.map(preset => preset.id);
  for (const id of ["custom", "deepseek", "siliconflow", "openrouter", "dashscope", "ollama", "lmstudio"]) {
    assert.ok(ids.includes(id), id);
  }
  const magpie = store.PRESETS.find(preset => preset.id === "magpie");
  assert.ok(magpie);
  assert.equal(magpie.nameEn, "Magpie Gateway (Local)");
  assert.equal(magpie.baseUrl, "http://127.0.0.1:3425/v1");
  assert.equal(magpie.model, "auto/gpt-6.2-sol");
  assert.strictEqual(magpie.keyless, true);
  assert.ok(magpie.noteZh.trim());
  assert.ok(magpie.noteEn.trim());
});

H.test("P0-8. truncateChatForPersist strips older _rollback snapshots while preserving withdrawal after reload", async () => {
  const { store, agent, chat, backend } = await answeredChat("teach", { nodeIds: [first.id] }, "A probe");
  assert.strictEqual(agent.canWithdrawAnswer(chat.id), true);
  const index = chat.messages.findIndex(message => message._rollback);
  assert.ok(index >= 0, "submitted answer must have a rollback snapshot");
  const answered = chat.messages[index];
  const latest = copy(answered._rollback);
  const transcript = copy(chat.messages.slice(0, index));
  const older = [];
  for (let turn = 1; turn < 40; turn++) {
    transcript.push({ role: "assistant", content: `Explain how the premise applies in example ${turn}.` });
    const answer = { ...copy(answered), id: `older-${turn}` };
    delete answer._rollback;
    older.push({ ...answer, _rollback: { ...copy(latest), messages: copy(transcript) } });
    transcript.push(answer);
  }
  chat.messages.splice(index, 0, ...older);
  const before = JSON.stringify(chat);
  const maxBytes = Buffer.byteLength(before) * 0.25;
  function assertCompact(compact) {
    assert.equal(compact.messages.length, chat.messages.length);
    for (let i = 0; i < compact.messages.length; i++) {
      if (i === index + older.length) assert.deepEqual(copy(compact.messages[i]._rollback), latest);
      else assert.ok(!("_rollback" in compact.messages[i]), `unexpected rollback on message ${i}`);
    }
    assert.ok(Buffer.byteLength(JSON.stringify(compact)) <= maxBytes);
  }
  const compact = store.truncateChatForPersist(chat);
  assert.equal(JSON.stringify(chat), before);
  assert.equal(chat.messages.filter(message => message._rollback).length, 40);
  assertCompact(compact);
  await store.saveChat(chat);
  assertCompact(await backend.get("chats", chat.id));
  const reload = load();
  await reload.store.init({ backend });
  assert.strictEqual(reload.agent.canWithdrawAnswer(chat.id), true);
  const withdrawRes = await reload.agent.withdrawAnswer(chat.id);
  const restoredChat = reload.store.getChat(chat.id);
  assert.equal(restoredChat.messages.length, index + older.length, "turn 40 answer and trailing reply removed");
  assert.ok(restoredChat.pending && restoredChat.pending.toolCallId === "pose-1", "turn 40 pending question restored");
  assert.deepEqual(copy(restoredChat.outcomes), latest.outcomes, "rollback outcomes restored");
  assert.equal(withdrawRes.withdrawnAnswer.answer, "Apply the premise.");
});

if (require.main === module) H.run();

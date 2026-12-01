/* Course interactions and anchored tutor sessions. Works with plain script tags. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  const hub = window.CourseHub;
  if (LH.courseBridge || !hub?.events) return;

  const catalogs = new WeakMap();
  const pending = new Map();
  let activeLink = null;

  function catalog(courseId) {
    const rec = hub.get(courseId);
    if (!rec) return null;
    if (catalogs.has(rec)) return catalogs.get(rec);
    const { data } = rec;
    const items = new Map();
    const concepts = new Map();
    const graph = data.graph;

    function addQuestion(kind, itemId, chapterKey, question, title) {
      const refs = [question.targetConceptId, question.nodeId, ...(question.nodeIds || [])];
      // A numbered course reference can identify a concept even on older cards.
      const source = question.sourceEn || question.sourceTagEn || question.topicEn || "";
      for (const ref of source.match(/\b(?:Theorem|Lemma|Definition|Example|Proposition|Corollary)\s+\d+\.\d+[a-z]?\b/gi) || []) {
        const target = LH.citations?.validateRef(courseId, ref)?.target;
        if (target?.kind === "concept") refs.push(target.id);
      }
      const nodeIds = [...new Set(refs.filter(id => concepts.has(id)))];
      // An unmapped exercise has its own stable anchor. Keep its self-assessment
      // on the exercise instead of assigning it to an unrelated chapter concept.
      const id = nodeIds[0] || `${courseId}:${chapterKey || "exam"}:${hub.fingerprint(`${kind}|${itemId}`)}`;
      items.set(itemId, { id, itemId, kind, courseId, chapterKey, title: title || itemId, nodeIds,
        text: question.questionEn || question.questionZh });
    }

    const chapters = rec.manifest?.chapters || [];
    for (const { key } of chapters) {
      for (const section of data[key]?.sections || []) {
        for (const c of section.concepts || []) {
          const id = `${courseId}:${key}:${hub.fingerprint(`${c.type || ""}|${c.labelEn || ""}`)}`;
          const entry = { id, itemId: id, kind: "concept", courseId, chapterKey: key, nodeIds: [id],
            title: c.labelZh || c.labelEn, text: c.contentEn || c.contentZh };
          concepts.set(id, entry);
          items.set(id, entry);
        }
      }
    }
    for (const { key } of chapters) {
      (data[key]?.lectureExercises || []).forEach((ex, i) => addQuestion("lecture", ex.id || `${courseId}:${key}:lec:${i}`,
        key, ex, ex.sourceZh || ex.titleZh || ex.sourceEn || ex.titleEn));
      for (const q of data[key]?.practiceQuestions || []) {
        addQuestion("practice", q.id, key, q, q.sourceTagZh || q.sourceTagEn);
      }
    }
    for (const paper of data.pastExams?.papers || []) {
      for (const q of paper.questions || []) {
        addQuestion("exam", `${courseId}:exam:${paper.year}:${q.qNum}`, null, q, q.topicZh || q.topicEn);
      }
    }
    const result = { items, graph };
    if (rec.loaded) catalogs.set(rec, result);
    return result;
  }

  // Serialize read/modify/write operations from consecutive renders and clicks.
  function enqueue(courseId, operation) {
    const work = (pending.get(courseId) || Promise.resolve()).then(operation);
    const tail = work.catch(() => {});
    pending.set(courseId, tail);
    tail.then(() => { if (pending.get(courseId) === tail) pending.delete(courseId); });
    return work;
  }

  function expose(courseId, ids, kind) {
    const { store, learnerModel: model } = LH;
    if (!ids.length || !store?.getOverlay || !store.saveOverlay || !model?.applyPassiveExposure) return;
    return enqueue(courseId, async () => {
      await store.init?.();
      const overlay = store.getOverlay(courseId) || model.createEmptyOverlay(courseId);
      let changed = false;
      for (const id of new Set(ids)) {
        const before = overlay.nodes[id]?.passiveCredit || 0;
        // The model owns the cumulative 0.10 cap and leaves FSRS and held alone.
        const state = model.applyPassiveExposure(overlay, id, kind);
        if (state.passiveCredit !== before) changed = true;
      }
      if (changed) await store.saveOverlay(courseId, overlay);
    });
  }

  function mastery({ courseId, itemId, mastered }) {
    const { store, learnerModel: model } = LH;
    if (!store?.addEvidenceV2 || !model) return;
    const course = catalog(courseId);
    const item = course?.items.get(itemId);
    const nodeId = item?.id || itemId;
    const evidence = { courseId, itemId, nodeId, rawRef: itemId, kind: item?.kind || "practice",
      source: "mastery:changed", outcome: mastered ? "pass" : "fail", at: Date.now(), confidenceTouched: false };
    return enqueue(courseId, async () => {
      await store.init?.();
      const saved = await store.addEvidenceV2(evidence);
      if (!store.getOverlay || !store.saveOverlay || !model.applyEvidenceToOverlay) return;
      const overlay = store.getOverlay(courseId) || model.createEmptyOverlay(courseId);
      // The v2 store normally projects the ledger itself. Direct projection is
      // needed for item-only anchors and stores that only append the evidence.
      if (saved?.id && overlay.applied?.[saved.id]) return;
      const graph = course?.graph?.nodes.some(n => n.id === nodeId) ? course.graph : { nodes: [{ id: nodeId }], edges: [] };
      const updated = model.applyEvidenceToOverlay(overlay, graph, { ...evidence, ...saved });
      await store.saveOverlay(courseId, updated || overlay);
    });
  }

  function linkFor(item, mode) {
    const base = `#/${encodeURIComponent(item.courseId)}/harness/${mode}/${encodeURIComponent(item.id)}`;
    return item.id === item.itemId ? base : `${base}/${encodeURIComponent(item.itemId)}`;
  }

  function action(bar, item, mode, label) {
    const doc = bar.ownerDocument;
    const link = doc.createElement("a");
    link.className = "lh-mini-btn";
    link.href = linkFor(item, mode);
    link.textContent = label;
    const existing = mode === "teach" && bar.querySelector('[data-lh-action="teach-card"]');
    if (existing) existing.replaceWith(link);
    else bar.appendChild(link);
  }

  async function openLink(route, item, mode) {
    if (activeLink === route) return;
    activeLink = route;
    const practice = mode === "practice";
    const start = practice ? LH.agent?.startPractice : LH.agent?.startTeach;
    if (!start) return;
    await LH.store?.init?.();
    if (window.location.hash !== route) return;
    const { text, ...anchor } = item;
    const template = window.document.createElement("template");
    template.innerHTML = text || "";
    anchor.visibleText = template.content.textContent.trim();
    const existing = LH.store?.listChats?.({ courseId: item.courseId }).find(chat =>
      (chat.kind === "practice") === practice && chat.anchor?.id === item.id && chat.anchor?.itemId === item.itemId);
    const chat = existing || await start({ courseId: item.courseId, chapterKey: item.chapterKey, goal: item.title, anchor });
    if (window.location.hash !== route || !chat?.id) return;
    if (practice) LH.ui?.selectPracticeChat(item.courseId, chat.id);
    else LH.ui?.selectChat(item.courseId, chat.id);
  }

  async function decorate({ route, courseId }) {
    const main = window.document?.getElementById?.("mainContent");
    if (!main || !courseId) { activeLink = null; return; }
    const course = catalog(courseId);
    if (!course) return;
    const parts = route.split("/");
    if (parts[2] === "harness" && ["teach", "practice"].includes(parts[3]) && parts[4]) {
      const item = course.items.get(decodeURIComponent(parts[5] || parts[4]));
      if (item && linkFor(item, parts[3]) === route) return openLink(route, item, parts[3]);
    }
    activeLink = null;
    const pills = [];
    for (const card of main.querySelectorAll(".concept-card, .question-card")) {
      if (card.dataset.bridgeReady) continue;
      const item = course.items.get(card.dataset.itemId || card.querySelector(".solution-box")?.dataset.itemId);
      if (!item) continue;
      card.dataset.bridgeReady = "1";
      let bar = card.querySelector(".lh-card-bar");
      if (!bar) {
        bar = main.ownerDocument.createElement("div");
        bar.className = "lh-card-bar";
        card.appendChild(bar);
      }
      if (item.kind === "concept") {
        action(bar, item, "teach", "推演此概念");
        pills.push([card, item.id]);
      }
      action(bar, item, "practice", "针对练习");
    }
    if (!pills.length || !course.graph || !LH.store?.getOverlay || !LH.learnerModel?.deriveViewState) return;
    await LH.store.init?.();
    await pending.get(courseId);
    const model = LH.learnerModel;
    const overlay = LH.store.getOverlay(courseId) || model.createEmptyOverlay(courseId);
    const graph = model.buildSurmiseGraph(course.graph);
    for (const [card, id] of pills) {
      if (!card.isConnected || !graph.clauses[id]) continue;
      const state = model.deriveViewState(overlay, courseId, id, graph);
      const pill = main.ownerDocument.createElement("span");
      pill.className = "lh-count-pill tabular-nums";
      const labels = [`R_eff ${Math.round(state.retrievability * 100)}%`];
      if (state.status === "repair" || (overlay.nodes[id]?.S > 0 && state.retrievability < 0.9)) labels.push("待复习");
      else if (state.readiness >= 0.9) labels.push("就绪");
      pill.textContent = labels.join(" · ");
      card.querySelector(".concept-top")?.appendChild(pill);
    }
  }

  const subscriptions = [
    hub.events.on("chapter:viewed", e => expose(e.courseId, e.conceptIds || [], "chapter")),
    hub.events.on("lab:interacted", e => {
      const nodes = hub.get(e.courseId)?.data.graph?.nodes || [];
      return expose(e.courseId, nodes.filter(n => n.chapter === e.chapterKey || n.id === e.labId).map(n => n.id), "lab");
    }),
    hub.events.on("mastery:changed", mastery),
    hub.events.on("route:rendered", decorate)
  ];
  LH.courseBridge = { dispose() { subscriptions.forEach(off => off()); delete LH.courseBridge; } };
})();

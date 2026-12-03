/* LearnHarness UI — shell. Installed by the UI facade after all scripts load. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  const modules = LH.uiModules = LH.uiModules || {};
  modules.shell = function (runtime) {
    function ensureCandidateDraft(candId, propMap) {
      let d = runtime.candidateDrafts.get(candId);
      const cand =
        runtime.storeReady && runtime.store() && typeof runtime.store().getCandidate === "function"
          ? runtime.store().getCandidate(candId)
          : null;
      if (d) {
        if (!Array.isArray(d.premises)) {
          d.premises = cand && Array.isArray(cand.premises) ? cand.premises.slice() : [];
        }
        return d;
      }
      d = {
        title: (cand && cand.title) || "",
        statement: (cand && cand.statement) || "",
        reasoning: (cand && cand.reasoning) || "",
        matchId: cand && cand.matchId && (!propMap || propMap.has(cand.matchId)) ? cand.matchId : "",
        premises: cand && Array.isArray(cand.premises) ? cand.premises.slice() : []
      };
      runtime.candidateDrafts.set(candId, d);
      return d;
    }
    const knowledgeRunningChats = new Set();
    runtime.knowledgeError = "";
    runtime.knowledgeStatusMsg = "";

    // Selection popover state
    runtime.pendingSelection = null; // { quote, visibleText, threadKey, chatId, courseId, chapterKey, title }


    /* ==========================================================================
     * Component C3: Learning Evidence View (`#/<courseId>/harness-evidence`)
     * ======================================================================== */

    function parseNodeRefChapter(nodeRef, courseId) {
      if (typeof nodeRef !== "string" || !nodeRef) return "";
      if (nodeRef.startsWith("practice:") || nodeRef.startsWith("free:")) return "";
      const parts = nodeRef.split(":");
      if (parts.length >= 3 && (!courseId || parts[0] === courseId) && parts[1]) {
        return parts[1];
      }
      return "";
    }

    function findPracticeProblemTitle(chat, callId) {
      if (!chat || !Array.isArray(chat.messages)) return "";
      for (let i = chat.messages.length - 1; i >= 0; i--) {
        const m = chat.messages[i];
        if (!m || m.role !== "assistant" || !Array.isArray(m.toolCalls)) continue;
        for (const tc of m.toolCalls) {
          if (!tc || tc.name !== "lh_pose_problem") continue;
          if (callId && tc.id !== callId) continue;
          const args = tc.arguments && typeof tc.arguments === "object" ? tc.arguments : null;
          if (args && typeof args.title === "string" && args.title.trim()) {
            return args.title.trim();
          }
        }
      }
      return "";
    }

    function formatEvidenceLabel(ev, gn, chat) {
      if (ev && typeof ev.title === "string" && ev.title.trim()) {
        const txt = ev.title.trim();
        return { text: txt, html: runtime.esc(txt), explicit: true };
      }
      if (ev && typeof ev.concept === "string" && ev.concept.trim()) {
        const txt = ev.concept.trim();
        return { text: txt, html: runtime.esc(txt), explicit: true };
      }
      if (gn) {
        const txt = gn.titleZh || gn.title || gn.labelZh || gn.labelEn || ev.nodeRef;
        return { text: txt, html: runtime.esc(txt), explicit: true };
      }
      const ref = ev && typeof ev.nodeRef === "string" ? ev.nodeRef : "";
      if (ref.startsWith("practice:")) {
        const parts = ref.split(":");
        const callId = parts.length >= 3 ? parts.slice(2).join(":") : "";
        const probTitle = findPracticeProblemTitle(chat, callId);
        if (probTitle) return { text: probTitle, html: runtime.esc(probTitle), explicit: true };
        if (chat && typeof chat.goal === "string" && chat.goal.trim()) {
          const g = chat.goal.trim();
          return { text: g, html: runtime.esc(g), explicit: true };
        }
        return { text: "提取练习", html: runtime.bi("提取练习", "Retrieval Practice"), explicit: false };
      }
      if (ref.startsWith("free:")) {
        const topic = ref.slice(5).trim();
        if (topic) return { text: topic, html: runtime.esc(topic), explicit: true };
        return { text: "概念诊断", html: runtime.bi("概念诊断", "Concept Probe"), explicit: false };
      }
      const fallback = ref || "学习记录";
      return { text: fallback, html: runtime.esc(fallback), explicit: false };
    }

    function resolveEvidenceChapter(ev, gn, chat, courseId) {
      return (
        (ev && ev.chapterKey) ||
        (gn && (gn.chapterKey || gn.chapter)) ||
        (chat && chat.chapterKey) ||
        parseNodeRefChapter(ev && ev.nodeRef, courseId) ||
        ""
      );
    }

    function renderEvidenceView(ctx) {
      runtime.ensureStoreIfNeeded();
      if (!runtime.storeReady) {
        return runtime.renderStoreInitBanner("正在加载学习证据…", "Loading Learning Evidence…");
      }

      const s = runtime.store();
      const courseId = ctx.courseId || "";
      const allEv = typeof s.listEvidence === "function" ? s.listEvidence({ courseId }) : [];
      const graph = runtime.getCourseGraph(courseId);
      const graphNodeMap = new Map();
      if (graph && Array.isArray(graph.nodes)) {
        for (const gn of graph.nodes) {
          if (gn && gn.id) graphNodeMap.set(gn.id, gn);
        }
      }

      // Build unique nodeRef directory from evidence + graph nodes
      const nodeMetaMap = new Map();
      for (const ev of allEv) {
        if (!ev || !ev.nodeRef) continue;
        const gn = graphNodeMap.get(ev.nodeRef);
        const chat = ev.chatId && typeof s.getChat === "function" ? s.getChat(ev.chatId) : null;
        const chKey = resolveEvidenceChapter(ev, gn, chat, courseId);
        const labelObj = formatEvidenceLabel(ev, gn, chat);
        const prev = nodeMetaMap.get(ev.nodeRef);
        if (!prev) {
          nodeMetaMap.set(ev.nodeRef, {
            nodeRef: ev.nodeRef,
            label: labelObj.text,
            labelHtml: labelObj.html,
            hasExplicit: labelObj.explicit,
            chapterKey: chKey
          });
        } else {
          if (!prev.chapterKey && chKey) prev.chapterKey = chKey;
          if (!prev.hasExplicit && labelObj.explicit) {
            prev.label = labelObj.text;
            prev.labelHtml = labelObj.html;
            prev.hasExplicit = true;
          }
        }
      }
      for (const gn of graphNodeMap.values()) {
        if (!nodeMetaMap.has(gn.id)) {
          const lbl = gn.titleZh || gn.title || gn.labelZh || gn.labelEn || gn.id;
          nodeMetaMap.set(gn.id, {
            nodeRef: gn.id,
            label: lbl,
            labelHtml: runtime.esc(lbl),
            hasExplicit: true,
            chapterKey: gn.chapterKey || gn.chapter || ""
          });
        }
      }

      const derivedByRef = new Map();
      const stateCounts = { held: 0, edge: 0, repair: 0, unprobed: 0 };
      for (const ref of nodeMetaMap.keys()) {
        const st = typeof s.deriveState === "function" ? s.deriveState(courseId, ref) : "unprobed";
        derivedByRef.set(ref, st);
        if (stateCounts[st] != null) stateCounts[st]++;
      }

      const filters = runtime.getEvidenceFilters(courseId);
      const chapters = (ctx.course && ctx.course.manifest && ctx.course.manifest.chapters) || [];
      const chapterOpts = [
        `<option value="">${runtime.bi("全部章节", "All chapters")}</option>`,
        ...chapters.map(
          (ch) => `<option value="${runtime.esc(ch.key)}" ${filters.chapter === ch.key ? "selected" : ""}>${runtime.esc(ch.navZh || ch.key)}${ch.navEn ? " · " + runtime.esc(ch.navEn) : ""}</option>`
        )
      ].join("");

      const stateOpts = [
        { v: "", zh: "全部状态", en: "All states" },
        { v: "held", zh: "已掌握", en: "Solid" },
        { v: "edge", zh: "理解边界", en: "Frontier" },
        { v: "repair", zh: "待修补", en: "Needs repair" },
        { v: "unprobed", zh: "未探测", en: "Unprobed" }
      ]
        .map((o) => `<option value="${runtime.esc(o.v)}" ${filters.state === o.v ? "selected" : ""}>${runtime.esc(o.zh)}${o.en ? " (" + runtime.esc(o.en) + ")" : ""}</option>`)
        .join("");

      // Filter evidence items
      const filteredEv = allEv
        .filter((ev) => {
          if (!ev) return false;
          const evState = derivedByRef.get(ev.nodeRef) || (typeof s.deriveState === "function" ? s.deriveState(courseId, ev.nodeRef) : "unprobed");
          const gn = graphNodeMap.get(ev.nodeRef);
          const chat = ev.chatId && typeof s.getChat === "function" ? s.getChat(ev.chatId) : null;
          const meta = nodeMetaMap.get(ev.nodeRef);
          const evChapter = resolveEvidenceChapter(ev, gn, chat, courseId) || (meta && meta.chapterKey) || "";
          if (filters.chapter && evChapter !== filters.chapter) return false;
          if (filters.state && evState !== filters.state) return false;
          if (filters.nodeRef && ev.nodeRef !== filters.nodeRef) return false;
          return true;
        })
        .slice()
        .sort((a, b) => (filters.order === "asc" ? (a.at || 0) - (b.at || 0) : (b.at || 0) - (a.at || 0)));

      // Concept snapshot chips (matching chapter/state filters)
      const conceptChips = Array.from(nodeMetaMap.values())
        .filter((m) => {
          const st = derivedByRef.get(m.nodeRef) || "unprobed";
          if (filters.chapter && m.chapterKey !== filters.chapter) return false;
          if (filters.state && st !== filters.state) return false;
          return true;
        })
        .slice(0, 28)
        .map((m) => {
          const st = derivedByRef.get(m.nodeRef) || "unprobed";
          const activeCls = filters.nodeRef === m.nodeRef ? "active" : "";
          return `
            <button type="button" class="lh-ev-concept-chip state-${runtime.esc(st)} ${activeCls}" data-lh-action="filter-ev-concept" data-lh-node-ref="${runtime.esc(m.nodeRef)}">
              <span class="lh-ev-dot state-${runtime.esc(st)}" aria-hidden="true"></span>
              <span>${m.labelHtml}</span>
            </button>
          `;
        })
        .join("");

      const timelineHtml = filteredEv.length
        ? `<ol class="lh-timeline" ${runtime.labelAttr("aria-label", "学习证据时间线", "Learning evidence timeline")}>
            ${filteredEv
              .map((ev) => {
                const st = derivedByRef.get(ev.nodeRef) || "unprobed";
                const stInfo = runtime.deriveStateInfo(st);
                const gn = graphNodeMap.get(ev.nodeRef);
                const chat = ev.chatId && typeof s.getChat === "function" ? s.getChat(ev.chatId) : null;
                const meta = nodeMetaMap.get(ev.nodeRef);
                const labelHtml =
                  ev.title || ev.concept
                    ? runtime.esc(String(ev.title || ev.concept).trim())
                    : meta
                    ? meta.labelHtml
                    : formatEvidenceLabel(ev, gn, chat).html;
                const chKey = resolveEvidenceChapter(ev, gn, chat, courseId) || (meta && meta.chapterKey) || "";
                const outcomeText =
                  ev.outcome === "pass"
                    ? runtime.bi("通过", "Pass")
                    : ev.outcome === "partial"
                    ? runtime.bi("部分通过", "Partial")
                    : runtime.bi("失误 / 待修补", "Fail");
                const kindText =
                  ev.kind === "probe"
                    ? runtime.bi("边界探测", "Diagnostic")
                    : ev.kind === "check"
                    ? runtime.bi("步骤检验", "Step Check")
                    : ev.kind === "practice"
                    ? runtime.bi("提取练习", "Practice")
                    : runtime.bi("回顾", "Recall");
                const jumpBtn = chat
                  ? `<button type="button" class="lh-mini-btn accent" data-lh-action="jump-session" data-lh-course-id="${runtime.esc(courseId)}" data-lh-chat-id="${runtime.esc(chat.id)}">${runtime.bi("跳回原会话", "Open Session")} →</button>`
                  : `<span class="lh-hint-text">${runtime.bi("原会话已删除", "Source session deleted")}</span>`;

                return `
                  <li class="lh-tl-item outcome-${runtime.esc(ev.outcome || "partial")}" data-lh-ev-id="${runtime.esc(ev.id)}">
                    <div class="lh-tl-marker state-${runtime.esc(st)}" aria-hidden="true"></div>
                    <div class="lh-tl-row">
                      <div class="lh-tl-head">
                        <span class="lh-tl-time">${runtime.esc(runtime.formatTimestamp(ev.at))}</span>
                        ${chKey ? `<span class="lh-chapter-tag">${runtime.chapterDisplayName(ctx, chKey)}</span>` : ""}
                        <span class="lh-state-pill state-${runtime.esc(st)}" data-lh-state="${runtime.esc(st)}">${runtime.bi(stInfo.zh, stInfo.en)}</span>
                        <span class="lh-tl-kind">${kindText}</span>
                      </div>
                      <div class="lh-tl-main">
                        <strong class="lh-tl-concept">${labelHtml}</strong>
                        <div class="lh-tl-metrics">
                          <span class="lh-outcome-tag outcome-${runtime.esc(ev.outcome || "partial")}">${outcomeText}</span>
                          ${ev.confidence != null ? `<span class="lh-conf-pill">${runtime.esc(ev.confidence)}%</span>` : ""}
                          ${jumpBtn}
                        </div>
                      </div>
                    </div>
                  </li>
                `;
              })
              .join("")}
          </ol>`
        : `<div class="lh-empty-state">
             <p>${
               allEv.length === 0
                 ? runtime.bi("当前课程还没有学习证据记录。在「AI 导师推演」或「提取练习」中完成诊断、步骤检验或练习后，这里会按时间线积累你的真实能力证据。", "No learning evidence yet for this course. Complete diagnostics, step checks, or retrieval practice to build your timeline.")
                 : runtime.bi("当前筛选条件下没有匹配的证据条目。", "No evidence entries match the current filters.")
             }</p>
           </div>`;

      return `
        <div class="lh-evidence-page" data-lh-course="${runtime.esc(courseId)}">
          ${runtime.renderStorageStatusNotice()}
          <header class="lh-page-head">
            <div>
              <h2>${runtime.bi("学习证据时间线", "Learning Evidence Timeline")}</h2>
              <p class="lh-hint-text">${runtime.bi("能力状态由真实作答、提示依赖与提取练习结果动态推导，而不是“讲过即掌握”。", "Mastery states are derived dynamically from your actual answers, hint reliance, and retrieval outcomes — never from passive exposure.")}</p>
            </div>
            <div class="lh-ev-counts">
              <button type="button" class="lh-state-chip state-held ${filters.state === "held" ? "active" : ""}" data-lh-action="filter-ev-state" data-lh-state="held">${runtime.bi("已掌握", "Solid")} (${stateCounts.held})</button>
              <button type="button" class="lh-state-chip state-edge ${filters.state === "edge" ? "active" : ""}" data-lh-action="filter-ev-state" data-lh-state="edge">${runtime.bi("理解边界", "Frontier")} (${stateCounts.edge})</button>
              <button type="button" class="lh-state-chip state-repair ${filters.state === "repair" ? "active" : ""}" data-lh-action="filter-ev-state" data-lh-state="repair">${runtime.bi("待修补", "Needs repair")} (${stateCounts.repair})</button>
              <button type="button" class="lh-state-chip state-unprobed ${filters.state === "unprobed" ? "active" : ""}" data-lh-action="filter-ev-state" data-lh-state="unprobed">${runtime.bi("未探测", "Unprobed")} (${stateCounts.unprobed})</button>
            </div>
          </header>

          <section class="lh-ev-legend-bar" ${runtime.labelAttr("aria-label", "能力状态说明", "Mastery states")}>
            <div class="lh-ev-legend-item"><span class="lh-state-pill state-held">${runtime.bi("已掌握", "Solid")}</span><span>${runtime.bi("近期独立检验连续通过且把握度稳定", "Recent unassisted checks passed reliably")}</span></div>
            <div class="lh-ev-legend-item"><span class="lh-state-pill state-edge">${runtime.bi("理解边界", "Frontier")}</span><span>${runtime.bi("正处于部分正确或依赖提示的临界区", "Partial or hint-assisted frontier")}</span></div>
            <div class="lh-ev-legend-item"><span class="lh-state-pill state-repair">${runtime.bi("待修补", "Needs repair")}</span><span>${runtime.bi("近期出现关键误区或失误，建议针对性巩固", "Recent failure or misconception detected")}</span></div>
            <div class="lh-ev-legend-item"><span class="lh-state-pill state-unprobed">${runtime.bi("未探测", "Unprobed")}</span><span>${runtime.bi("尚未在本课程留下相关检验记录", "No recorded evidence yet")}</span></div>
          </section>

          <section class="lh-ev-toolbar">
            <div class="lh-ev-filter-group">
              <label for="lhEvChapterFilter">${runtime.bi("章节筛选", "Chapter")}</label>
              <select id="lhEvChapterFilter" class="lh-select">${chapterOpts}</select>
            </div>
            <div class="lh-ev-filter-group">
              <label for="lhEvStateFilter">${runtime.bi("状态筛选", "State")}</label>
              <select id="lhEvStateFilter" class="lh-select">${stateOpts}</select>
            </div>
            <div class="lh-ev-filter-group">
              <label for="lhEvOrderFilter">${runtime.bi("排序", "Order")}</label>
              <select id="lhEvOrderFilter" class="lh-select">
                ${runtime.localizedOption("desc", "最新优先", "Newest first", filters.order !== "asc")}
                ${runtime.localizedOption("asc", "最早优先", "Oldest first", filters.order === "asc")}
              </select>
            </div>
            ${
              filters.chapter || filters.state || filters.nodeRef
                ? `<button type="button" class="lh-btn" data-lh-action="reset-ev-filters">${runtime.bi("清除筛选", "Reset Filters")}</button>`
                : ""
            }
          </section>

          ${conceptChips ? `<section class="lh-ev-concept-strip" ${runtime.labelAttr("aria-label", "概念状态概览", "Concept mastery overview")}>${conceptChips}</section>` : ""}

          <section class="lh-ev-timeline-wrap">
            ${timelineHtml}
          </section>
        </div>
      `;
    }

    /* ==========================================================================
     * Component C4: Knowledge Graph & Proposition Inbox (`#/<courseId>/harness-graph`)
     * ======================================================================== */

    function nodeChapterKey(n) {
      if (!n) return "";
      return n.chapterKey || n.chapter || "";
    }

    function normalizeCourseGraph(graph) {
      if (!graph || !Array.isArray(graph.nodes) || !graph.nodes.length) return null;
      const nodes = graph.nodes.filter((n) => n && n.id);
      const nodeMap = new Map(nodes.map((n) => [n.id, n]));
      const prereqsByTarget = new Map();
      const dependentsBySource = new Map();
      const edgeList = [];
      const seenEdge = new Set();

      function addEdge(from, to, meta) {
        if (!from || !to || from === to) return;
        const key = `${from}->${to}`;
        if (!prereqsByTarget.has(to)) prereqsByTarget.set(to, []);
        if (!dependentsBySource.has(from)) dependentsBySource.set(from, []);
        if (!prereqsByTarget.get(to).some((x) => x.id === from)) {
          prereqsByTarget.get(to).push({ id: from, meta: meta || null });
        }
        if (!dependentsBySource.get(from).some((x) => x.id === to)) {
          dependentsBySource.get(from).push({ id: to, meta: meta || null });
        }
        if (!seenEdge.has(key)) {
          seenEdge.add(key);
          edgeList.push({ from, to, meta: meta || null });
        }
      }

      for (const n of nodes) {
        const deps = Array.isArray(n.prereqs) ? n.prereqs : Array.isArray(n.deps) ? n.deps : [];
        for (const dep of deps) {
          const depId = typeof dep === "string" ? dep : dep && dep.id;
          if (depId) addEdge(depId, n.id, typeof dep === "object" ? dep : null);
        }
      }
      if (Array.isArray(graph.edges)) {
        for (const e of graph.edges) {
          if (!e) continue;
          if (Array.isArray(e.premises) && e.conclusion) {
            for (const prem of e.premises) {
              if (typeof prem === "string" && prem) addEdge(prem, e.conclusion, e);
            }
            continue;
          }
          const from = e.from || e.source;
          const to = e.to || e.target;
          if (from && to) addEdge(from, to, e);
        }
      }

      return { nodes, nodeMap, prereqsByTarget, dependentsBySource, edgeList };
    }

    function graphNodeTitle(n) {
      if (!n) return "";
      if (document.body?.classList.contains("lang-en") && (n.titleEn || n.labelEn)) return n.titleEn || n.labelEn;
      return n.titleZh || n.labelZh || n.title || n.titleEn || n.labelEn || n.id;
    }

    function graphNodeBiTitle(n) {
      if (!n) return "";
      const zh = n.titleZh || n.labelZh || n.title || n.id;
      const en = n.titleEn || n.labelEn || "";
      return runtime.bi(zh, en && en !== zh ? en : "");
    }

    async function startFromGraphNode(courseId, nodeId, isPractice) {
      const norm = normalizeCourseGraph(runtime.getCourseGraph(courseId));
      const node = norm && norm.nodeMap.get(nodeId);
      if (!node || !runtime.agent()) return;
      await runtime.ensureStore();
      const title = graphNodeTitle(node);
      const nCh = nodeChapterKey(node) || null;
      const targetView = isPractice ? "harness-practice" : "harness";
      runtime.pendingStartLaunch = { courseId, navigate: true, kind: isPractice ? "practice" : "teach", targetView };
      try {
        const anchor = {
          id: node.id,
          kind: node.kind || node.type || "concept",
          courseId,
          chapterKey: nCh,
          title,
          visibleText: node.summary || title
        };
        const fn = isPractice ? runtime.agent().startPractice : runtime.agent().startTeach;
        const chat = await fn({
          courseId,
          chapterKey: nCh,
          goal: isPractice ? `${title} · 针对性提取练习` : title,
          anchor
        });
        if (chat && chat.id) {
          if (isPractice) runtime.setActivePracticeChat(courseId, chat.id);
          else runtime.setActiveChat(courseId, chat.id);
        }
      } finally {
        runtime.pendingStartLaunch = null;
      }
      if (window.APP && typeof window.APP.navigate === "function") {
        window.APP.navigate(targetView);
      }
    }

    function getGraphHelpers() {
      return {
        esc: runtime.esc,
        md: runtime.md,
        mdCited: runtime.mdCited,
        mdInline: runtime.mdInline,
        bi: runtime.bi,
        math: runtime.math,
        store: runtime.store,
        agent: runtime.agent,
        citations: runtime.citations,
        getCourseGraph: runtime.getCourseGraph,
        normalizeCourseGraph,
        nodeChapterKey,
        graphNodeTitle,
        graphNodeBiTitle,
        chapterDisplayName: runtime.chapterDisplayName,
        deriveStateInfo: runtime.deriveStateInfo,
        renderValidatedRefChip: runtime.renderValidatedRefChip,
        wrapSvgLabel: runtime.wrapSvgLabel,
        refresh: runtime.refreshIfHarnessView,
        refreshIfHarnessView: runtime.refreshIfHarnessView,
        getGraphState: runtime.getGraphState,
        selectChat: runtime.setActiveChat,
        selectPracticeChat: runtime.setActivePracticeChat,
        setActiveChat: runtime.setActiveChat,
        setActivePracticeChat: runtime.setActivePracticeChat,
        ensureStore: runtime.ensureStore,
        startFromGraphNode
      };
    }

    function renderCourseGraphSection(ctx, courseId, norm, gs) {
      const gUi = runtime.graphUi();
      if (gUi && typeof gUi.renderCourseGraphSection === "function") {
        return gUi.renderCourseGraphSection(ctx, courseId, norm, gs, getGraphHelpers());
      }
      const s = runtime.store();
      if (!norm) {
        return `
          <section class="lh-skeleton-section">
            <div class="lh-section-header">
              <div>
                <h3>${runtime.bi("课程骨架依赖图", "Course Knowledge Skeleton")}</h3>
                <p class="lh-hint-text">${runtime.bi("来自课程讲义与定理证明关系的严谨前置图谱。", "Authoritative concept & theorem dependency skeleton from course materials.")}</p>
              </div>
            </div>
            <div class="lh-empty-state">
              <p>${runtime.bi("当前课程暂未配置课程骨架依赖图（CourseHub.data.graph 为空）。你仍可在下方使用「个人知识命题库」与「命题收件箱」。", "No course dependency skeleton is configured for this course yet. Personal Propositions and Inbox below remain available.")}</p>
            </div>
          </section>
        `;
      }

      const chapters = (ctx.course && ctx.course.manifest && ctx.course.manifest.chapters) || [];
      const presentChapters = Array.from(new Set(norm.nodes.map((n) => nodeChapterKey(n)).filter(Boolean)));
      const chapterPills = [
        `<button type="button" class="lh-filter-pill ${!gs.chapter ? "active" : ""}" data-lh-action="filter-graph-chapter" data-lh-chapter="">${runtime.bi("全部章节", "All Chapters")} (${norm.nodes.length})</button>`,
        ...presentChapters.map((ck) => {
          const ch = chapters.find((c) => c.key === ck);
          const label = ch ? ch.navZh || ck : ck;
          const cnt = norm.nodes.filter((n) => nodeChapterKey(n) === ck).length;
          return `<button type="button" class="lh-filter-pill ${gs.chapter === ck ? "active" : ""}" data-lh-action="filter-graph-chapter" data-lh-chapter="${runtime.esc(ck)}">${runtime.esc(label)} (${cnt})</button>`;
        })
      ].join("");

      const visibleNodes = gs.chapter ? norm.nodes.filter((n) => nodeChapterKey(n) === gs.chapter) : norm.nodes;
      const visibleSet = new Set(visibleNodes.map((n) => n.id));
      if (!gs.selectedNodeId || !visibleSet.has(gs.selectedNodeId)) {
        gs.selectedNodeId = visibleNodes[0] ? visibleNodes[0].id : "";
      }

      // Topological depth among visible nodes
      const depthCache = new Map();
      function getDepth(id, visiting) {
        if (depthCache.has(id)) return depthCache.get(id);
        if (visiting.has(id)) return 0;
        visiting.add(id);
        let d = 0;
        const prereqs = norm.prereqsByTarget.get(id) || [];
        for (const pr of prereqs) {
          if (visibleSet.has(pr.id)) {
            d = Math.max(d, 1 + getDepth(pr.id, visiting));
          }
        }
        visiting.delete(id);
        depthCache.set(id, d);
        return d;
      }

      const rowsByDepth = new Map();
      for (const n of visibleNodes) {
        const d = getDepth(n.id, new Set());
        if (!rowsByDepth.has(d)) rowsByDepth.set(d, []);
        rowsByDepth.get(d).push(n);
      }

      const nodeW = 152;
      const nodeH = 54;
      const colGap = 16;
      const rowGap = 34;
      const padX = 16;
      const padY = 16;

      const maxDepth = Math.max(0, ...Array.from(rowsByDepth.keys()));
      let maxPerRow = 1;
      for (const arr of rowsByDepth.values()) maxPerRow = Math.max(maxPerRow, arr.length);

      const svgW = Math.max(360, padX * 2 + maxPerRow * nodeW + Math.max(0, maxPerRow - 1) * colGap);
      const svgH = padY * 2 + (maxDepth + 1) * nodeH + maxDepth * rowGap;

      const pos = new Map();
      for (const [depth, arr] of rowsByDepth.entries()) {
        const rowW = arr.length * nodeW + Math.max(0, arr.length - 1) * colGap;
        const startX = (svgW - rowW) / 2;
        arr.forEach((n, idx) => {
          pos.set(n.id, { x: startX + idx * (nodeW + colGap), y: padY + depth * (nodeH + rowGap) });
        });
      }

      const stateById = new Map();
      for (const n of visibleNodes) {
        stateById.set(n.id, typeof s.deriveState === "function" ? s.deriveState(courseId, n.id) : "unprobed");
      }

      const edgesSvg = [];
      for (const e of norm.edgeList) {
        const src = pos.get(e.from);
        const dst = pos.get(e.to);
        if (!src || !dst) continue;
        const isActiveEdge = e.from === gs.selectedNodeId || e.to === gs.selectedNodeId;
        const x1 = src.x + nodeW / 2;
        const y1 = src.y + nodeH;
        const x2 = dst.x + nodeW / 2;
        const y2 = dst.y;
        const cy = (y1 + y2) / 2;
        edgesSvg.push(
          `<path class="lh-course-edge ${isActiveEdge ? "highlighted" : ""}" d="M ${x1} ${y1} C ${x1} ${cy}, ${x2} ${cy}, ${x2} ${y2}" marker-end="url(#lhCourseArrow)" />`
        );
      }

      const nodesSvg = visibleNodes
        .map((n) => {
          const p = pos.get(n.id);
          const evState = stateById.get(n.id) || "unprobed";
          const selectedCls = n.id === gs.selectedNodeId ? "selected" : "";
          const label = graphNodeTitle(n);
          const lines = runtime.wrapSvgLabel(label, 11);
          const textY = lines.length === 1 ? p.y + 31 : p.y + 22;
          const tspans = lines
            .map((ln, idx) => `<tspan x="${p.x + nodeW / 2}" dy="${idx === 0 ? 0 : 15}">${runtime.esc(ln)}</tspan>`)
            .join("");
          return `
            <g class="lh-course-node ev-${runtime.esc(evState)} ${selectedCls}" tabindex="0" role="button" aria-label="${runtime.esc(label)}" data-lh-action="select-graph-node" data-lh-node-id="${runtime.esc(n.id)}">
              <title>${runtime.esc(label)} (${runtime.esc(evState)})</title>
              <rect x="${p.x}" y="${p.y}" width="${nodeW}" height="${nodeH}" />
              <text x="${p.x + nodeW / 2}" y="${textY}" text-anchor="middle">${tspans}</text>
            </g>
          `;
        })
        .join("");

      // Inspector for selected node
      const selNode = gs.selectedNodeId ? norm.nodeMap.get(gs.selectedNodeId) : null;
      let inspectorHtml = `<p class="lh-hint-text">${runtime.bi("点击图中节点查看前置依赖与讲义出处。", "Select a node in the graph to inspect prerequisites and sources.")}</p>`;
      if (selNode) {
        const selState = typeof s.deriveState === "function" ? s.deriveState(courseId, selNode.id) : "unprobed";
        const stInfo = runtime.deriveStateInfo(selState);
        const evCount = typeof s.listEvidence === "function" ? s.listEvidence({ courseId, nodeRef: selNode.id }).length : 0;
        const prereqs = norm.prereqsByTarget.get(selNode.id) || [];
        const deps = norm.dependentsBySource.get(selNode.id) || [];

        const prereqBtns = prereqs.length
          ? prereqs
              .map((pr) => {
                const target = norm.nodeMap.get(pr.id);
                const tTitle = target ? graphNodeTitle(target) : pr.id;
                const reason = pr.meta && (pr.meta.ref || pr.meta.source || pr.meta.reason || pr.meta.proof) ? ` · ${pr.meta.ref || pr.meta.source || pr.meta.reason || pr.meta.proof}` : "";
                return `<button type="button" class="lh-dep-chip" data-lh-action="select-graph-node" data-lh-node-id="${runtime.esc(pr.id)}">← ${runtime.esc(tTitle)}${runtime.esc(reason)}</button>`;
              })
              .join("")
          : `<span class="lh-hint-text">${runtime.bi("基础概念（无前置节点）", "Foundational node (no prerequisites)")}</span>`;

        const depBtns = deps.length
          ? deps
              .map((dp) => {
                const target = norm.nodeMap.get(dp.id);
                const tTitle = target ? graphNodeTitle(target) : dp.id;
                return `<button type="button" class="lh-dep-chip" data-lh-action="select-graph-node" data-lh-node-id="${runtime.esc(dp.id)}">→ ${runtime.esc(tTitle)}</button>`;
              })
              .join("")
          : `<span class="lh-hint-text">${runtime.bi("暂无下游延伸节点", "No downstream dependents")}</span>`;

        const refParts = [];
        if (selNode.sectionId) refParts.push("Sec " + selNode.sectionId);
        if (selNode.ref) refParts.push(selNode.ref);
        if (selNode.source) refParts.push(selNode.source);
        if (selNode.pdfPage) refParts.push("PDF p." + selNode.pdfPage);
        const refStr = refParts.join(" · ");
        const selCh = nodeChapterKey(selNode);
        const conceptRefHtml = selNode.conceptRef
          ? `<div class="lh-inspector-ref"><strong>${runtime.bi("概念引用：", "Concept ref: ")}</strong>${runtime.renderValidatedRefChip(courseId, selNode.conceptRef)}</div>`
          : "";
        const cMod = runtime.citations();
        const nodeCiteRes =
          selNode.id && cMod && typeof cMod.validateRef === "function"
            ? cMod.validateRef(courseId, selNode.id)
            : null;
        const jumpCardBtn =
          nodeCiteRes && nodeCiteRes.status === "verified" && nodeCiteRes.target
            ? `<button type="button" class="lh-btn" data-lh-action="jump-cite" data-lh-cite="${runtime.esc(JSON.stringify(nodeCiteRes.target))}">↗ ${runtime.bi("打开讲义卡片", "Open Card")}</button>`
            : "";

        inspectorHtml = `
          <div class="lh-inspector-card" data-lh-selected-node="${runtime.esc(selNode.id)}">
            <div class="lh-inspector-head">
              <div>
                <h4>${graphNodeBiTitle(selNode)}</h4>
                <div class="lh-inspector-meta">
                  ${selCh ? `<span class="lh-chapter-tag">${runtime.chapterDisplayName(ctx, selCh)}</span>` : ""}
                  ${selNode.kind || selNode.type ? `<span class="lh-kind-pill">${runtime.esc(selNode.kind || selNode.type)}</span>` : ""}
                  ${selNode.optional ? `<span class="lh-kind-pill">${runtime.bi("选学", "Optional")}</span>` : ""}
                  <span class="lh-state-pill state-${runtime.esc(selState)}" data-lh-state="${runtime.esc(selState)}">${runtime.bi(stInfo.zh, stInfo.en)} (${evCount})</span>
                </div>
              </div>
            </div>
            ${selNode.summary ? `<div class="lh-inspector-summary">${runtime.md(selNode.summary)}</div>` : ""}
            ${refStr ? `<div class="lh-inspector-ref"><strong>${runtime.bi("出处依据：", "Source ref: ")}</strong><span>${runtime.esc(refStr)}</span></div>` : ""}
            ${conceptRefHtml}
            <div class="lh-inspector-group">
              <strong>${runtime.bi("直接前置依赖", "Direct Prerequisites")}</strong>
              <div class="lh-dep-list">${prereqBtns}</div>
            </div>
            <div class="lh-inspector-group">
              <strong>${runtime.bi("下游延伸概念", "Downstream Dependents")}</strong>
              <div class="lh-dep-list">${depBtns}</div>
            </div>
            <div class="lh-inspector-actions">
              <button type="button" class="lh-btn primary" data-lh-action="teach-graph-node" data-lh-node-id="${runtime.esc(selNode.id)}">${runtime.bi("单步推演此节点", "Tutor this node")}</button>
              <button type="button" class="lh-btn" data-lh-action="practice-graph-node" data-lh-node-id="${runtime.esc(selNode.id)}">${runtime.bi("针对此节点练习", "Practice this node")}</button>
              ${jumpCardBtn}
            </div>
          </div>
        `;
      }

      const outlineHtml = gs.showOutline
        ? `<div class="lh-graph-outline">
            <ul class="lh-outline-list">
              ${visibleNodes
                .map((n) => {
                  const st = stateById.get(n.id) || "unprobed";
                  const stInfo = runtime.deriveStateInfo(st);
                  return `<li>
                    <button type="button" class="lh-outline-btn ${n.id === gs.selectedNodeId ? "active" : ""}" data-lh-action="select-graph-node" data-lh-node-id="${runtime.esc(n.id)}">
                      <span class="lh-ev-dot state-${runtime.esc(st)}" aria-hidden="true"></span>
                      <span>${runtime.esc(graphNodeTitle(n))}</span>
                      <span class="lh-state-pill state-${runtime.esc(st)}">${runtime.bi(stInfo.zh, stInfo.en)}</span>
                    </button>
                  </li>`;
                })
                .join("")}
            </ul>
          </div>`
        : "";

      return `
        <section class="lh-skeleton-section">
          <div class="lh-section-header">
            <div>
              <h3>${runtime.bi("课程骨架依赖图", "Course Knowledge Skeleton")}</h3>
              <p class="lh-hint-text">${runtime.bi("依据讲义与证明依赖构建的有向层次图；节点颜色由你的实时学习证据状态决定。", "Directed prerequisite hierarchy from course materials; node colors reflect your evidence state.")}</p>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <button type="button" class="lh-btn" data-lh-action="toggle-graph-outline">${gs.showOutline ? runtime.bi("收起节点清单", "Hide Node List") : runtime.bi("键盘/列表视图", "Accessible Node List")}</button>
            </div>
          </div>
          <div class="lh-filter-row">${chapterPills}</div>
          <div class="lh-graph-legend">
            <span class="lh-graph-legend-item"><span class="lh-swatch" style="background:var(--lh-held);"></span>${runtime.bi("已掌握", "Solid")}</span>
            <span class="lh-graph-legend-item"><span class="lh-swatch" style="background:var(--lh-edge);"></span>${runtime.bi("理解边界", "Frontier")}</span>
            <span class="lh-graph-legend-item"><span class="lh-swatch" style="background:var(--lh-repair);"></span>${runtime.bi("待修补", "Needs repair")}</span>
            <span class="lh-graph-legend-item"><span class="lh-swatch" style="background:var(--text-muted);"></span>${runtime.bi("未探测", "Unprobed")}</span>
          </div>
          ${outlineHtml}
          <div class="lh-graph-layout">
            <div class="lh-course-svg-wrap" tabindex="0" role="region" ${runtime.labelAttr("aria-label", "课程图谱，可横向滚动", "Scrollable course graph")}>
              <svg width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}" role="img" ${runtime.labelAttr("aria-label", "课程知识依赖图", "Course knowledge graph")}>
                <defs>
                  <marker id="lhCourseArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
                  </marker>
                </defs>
                ${edgesSvg.join("")}
                ${nodesSvg}
              </svg>
            </div>
            <aside class="lh-graph-inspector" ${runtime.labelAttr("aria-label", "节点详情", "Node details")}>
              ${inspectorHtml}
            </aside>
          </div>
        </section>
      `;
    }

    function renderInboxAndPropositionsSection(ctx, courseId, gs) {
      const s = runtime.store();
      const kn = runtime.knowledge();
      const hasPropStore = typeof s.listPropositions === "function";
      const hasCandStore = typeof s.listCandidates === "function";
      const propositions = hasPropStore ? s.listPropositions({ courseId }) : [];
      const propMap = new Map(propositions.map((p) => [p.id, p]));
      const allCandidates = hasCandStore ? s.listCandidates({ courseId }) : [];
      const pendingCandidates = allCandidates.filter((c) => c && c.status === "pending");
      const processedCount = allCandidates.length - pendingCandidates.length;

      const chats = s.listChats({ courseId });
      const eligibleChats = chats.filter((c) => runtime.isChatEligibleForExtract(c));
      if (!gs.extractChatId && eligibleChats.length > 0) {
        gs.extractChatId = eligibleChats[0].id;
      } else if (gs.extractChatId && !eligibleChats.some((c) => c.id === gs.extractChatId)) {
        gs.extractChatId = eligibleChats[0] ? eligibleChats[0].id : "";
      }

      const anyRunning =
        knowledgeRunningChats.size > 0 ||
        (kn && typeof kn.isRunning === "function" && eligibleChats.some((c) => kn.isRunning(c.id)));
      const selectedChatRunning = Boolean(
        gs.extractChatId &&
          (knowledgeRunningChats.has(gs.extractChatId) ||
            (kn && typeof kn.isRunning === "function" && kn.isRunning(gs.extractChatId)))
      );
      const selectedChatObj = gs.extractChatId ? eligibleChats.find((c) => c.id === gs.extractChatId) : null;
      const selectedHasHistory = Boolean(
        selectedChatObj &&
          (selectedChatObj.lastExtractedSig || allCandidates.some((c) => c && c.chatId === selectedChatObj.id))
      );

      const extractControls = !kn
        ? `<div class="lh-alert warn">${runtime.bi("知识提取流水线模块（knowledge.js）尚未加载，暂无法自动提取新命题。", "Knowledge pipeline module (knowledge.js) is not loaded yet.")}</div>`
        : eligibleChats.length === 0
        ? `<p class="lh-hint-text">${runtime.bi("完成至少一次「AI 导师推演」或「提取练习」结题后，即可在此提取个人知识命题。", "Complete at least one tutoring or practice session to extract personal propositions here.")}</p>`
        : `
          <div class="lh-extract-bar">
            <select id="lhExtractChatSelect" class="lh-select" ${runtime.labelAttr("aria-label", "选择要提取命题的会话", "Choose a session to extract propositions from")}>
              ${eligibleChats
                .map(
                  (c) =>
                    `<option value="${runtime.esc(c.id)}" ${gs.extractChatId === c.id ? "selected" : ""}>${runtime.esc(c.goal || c.id)} (${c.kind === "practice" ? "练习" : "推演"})</option>`
                )
                .join("")}
            </select>
            <button type="button" class="lh-btn primary" data-lh-action="extract-from-inbox" ${selectedChatRunning ? "disabled" : ""}>
              ${selectedChatRunning ? runtime.bi("正在提取…", "Extracting…") : runtime.bi("提取候选命题", "Extract Candidates")}
            </button>
            ${
              selectedHasHistory
                ? `<button type="button" class="lh-btn" data-lh-action="reextract-from-inbox" ${selectedChatRunning ? "disabled" : ""} title="${runtime.esc("忽略已提取缓存并重新调用 AI 提取")}">
                     ${runtime.bi("强制重提", "Force Re-extract")}
                   </button>`
                : ""
            }
            ${anyRunning ? `<span class="lh-running-pill">${runtime.bi("流水线运行中…", "Extraction running…")}</span>` : ""}
          </div>
        `;

      const inboxStatusHtml = [
        runtime.knowledgeError ? `<div class="lh-alert err" role="alert">${runtime.esc(runtime.knowledgeError)}</div>` : "",
        runtime.knowledgeStatusMsg ? `<div class="lh-alert ok" role="status">${runtime.esc(runtime.knowledgeStatusMsg)}</div>` : ""
      ].join("");

      const candById = new Map(allCandidates.map((c) => [c.id, c]));

      const pendingHtml = !hasCandStore
        ? `<p class="lh-hint-text">${runtime.bi("当前存储版本暂不支持候选收件箱。", "Current store version does not support candidate inbox.")}</p>`
        : pendingCandidates.length === 0
        ? `<p class="lh-hint-text">${runtime.bi("收件箱暂无待确认命题。", "No pending proposition candidates in the inbox.")}</p>`
        : pendingCandidates
            .map((cand) => {
              const existingDraft = runtime.candidateDrafts.get(cand.id);
              const draft = existingDraft
                ? {
                    title: existingDraft.title,
                    statement: existingDraft.statement,
                    reasoning: existingDraft.reasoning,
                    matchId: existingDraft.matchId,
                    premises: Array.isArray(existingDraft.premises)
                      ? existingDraft.premises
                      : Array.isArray(cand.premises)
                      ? cand.premises.slice()
                      : []
                  }
                : {
                    title: cand.title || "",
                    statement: cand.statement || "",
                    reasoning: cand.reasoning || "",
                    matchId: cand.matchId && propMap.has(cand.matchId) ? cand.matchId : "",
                    premises: Array.isArray(cand.premises) ? cand.premises.slice() : []
                  };
              const matchedProp = cand.matchId ? propMap.get(cand.matchId) : null;
              const srcChat = cand.chatId ? s.getChat(cand.chatId) : null;

              const matchOptions = [
                `${runtime.localizedOption("", "作为全新命题入库", "Create as new proposition", !draft.matchId)}`,
                ...propositions.map(
                  (p) =>
                    `<option value="${runtime.esc(p.id)}" ${draft.matchId === p.id ? "selected" : ""}>${runtime.bi("合并到已有命题：", "Merge into: ")}${runtime.esc(p.title || p.id)}</option>`
                )
              ].join("");

              const draftPremises = Array.isArray(draft.premises) ? draft.premises : [];
              const discardedPremises = [];
              const pendingPremises = [];
              const premiseChipsHtml = draftPremises
                .map((pid) => {
                  const prop = propMap.get(pid);
                  const premCand = candById.get(pid);
                  let title = pid;
                  let stateCls = "";
                  let badgeHtml = "";
                  if (prop) {
                    title = prop.title || pid;
                  } else if (premCand) {
                    title = premCand.title || pid;
                    if (premCand.status === "discarded") {
                      stateCls = "is-discarded";
                      badgeHtml = ` <span class="lh-chip-badge err">${runtime.bi("已丢弃", "Discarded")}</span>`;
                      discardedPremises.push(pid);
                    } else if (premCand.status === "pending") {
                      stateCls = "is-pending";
                      badgeHtml = ` <span class="lh-chip-badge warn">${runtime.bi("待确认", "Pending")}</span>`;
                      pendingPremises.push(pid);
                    }
                  } else {
                    stateCls = "is-discarded";
                    badgeHtml = ` <span class="lh-chip-badge err">${runtime.bi("无效", "Missing")}</span>`;
                    discardedPremises.push(pid);
                  }
                  return `
                    <span class="lh-dep-chip editable ${stateCls}" data-lh-premise-id="${runtime.esc(pid)}">
                      <span>${runtime.esc(title)}${badgeHtml}</span>
                      <button type="button" class="lh-chip-remove" data-lh-action="remove-cand-premise" data-lh-cand-id="${runtime.esc(cand.id)}" data-lh-premise-id="${runtime.esc(pid)}" ${runtime.labelAttr("aria-label", "移除前提 " + title, "Remove premise " + title)} ${runtime.labelAttr("title", "移除前提", "Remove premise")}>✕</button>
                    </span>
                  `;
                })
                .join("");

              const addableProps = propositions.filter(
                (p) => p && !draftPremises.includes(p.id) && p.id !== draft.matchId
              );
              const addableCands = pendingCandidates.filter(
                (c) => c && c.id !== cand.id && !draftPremises.includes(c.id)
              );
              const addPremiseOptions = [
                `<option value="">${runtime.bi("+ 添加前提（同课程）…", "+ Add premise (same-course)…")}</option>`,
                addableProps.length
                  ? `<optgroup label="${runtime.esc("已确认个人命题")}">${addableProps
                      .map((p) => `<option value="${runtime.esc(p.id)}">${runtime.esc(p.title || p.id)}</option>`)
                      .join("")}</optgroup>`
                  : "",
                addableCands.length
                  ? `<optgroup label="${runtime.esc("待确认候选命题")}">${addableCands
                      .map((c) => `<option value="${runtime.esc(c.id)}">${runtime.esc(c.title || c.id)}</option>`)
                      .join("")}</optgroup>`
                  : ""
              ].join("");
              const hasAddablePremise = addableProps.length > 0 || addableCands.length > 0;

              return `
                <article class="lh-cand-card" data-lh-cand-id="${runtime.esc(cand.id)}">
                  <div class="lh-cand-head">
                    <div class="lh-cand-source">
                      <span class="lh-dock-badge">${runtime.bi("待确认候选", "Pending Candidate")}</span>
                      ${
                        srcChat
                          ? `<button type="button" class="lh-mini-btn" data-lh-action="jump-session" data-lh-course-id="${runtime.esc(courseId)}" data-lh-chat-id="${runtime.esc(srcChat.id)}">${runtime.bi("来源会话：", "Source: ")}${runtime.esc(srcChat.goal || srcChat.id)}</button>`
                          : `<span class="lh-hint-text">${runtime.bi("来源会话：", "Source: ")}${runtime.esc(cand.chatId || "未知")}</span>`
                      }
                      ${Array.isArray(cand.sourceMessageIds) && cand.sourceMessageIds.length ? `<span class="lh-hint-text">(${cand.sourceMessageIds.length} msgs)</span>` : ""}
                    </div>
                  </div>

                  ${
                    cand.matchId || cand.identityReason
                      ? `<div class="lh-match-suggest">
                           <strong>${runtime.bi("系统匹配建议：", "Suggested match: ")}</strong>
                           <span>${matchedProp ? runtime.esc(matchedProp.title || matchedProp.id) : cand.matchId ? runtime.esc(cand.matchId) : runtime.bi("无明显重复，建议新建", "No close match (new)")}</span>
                           ${cand.identityReason ? `<div class="lh-hint-text" style="margin-top:3px;">${runtime.esc(cand.identityReason)}</div>` : ""}
                         </div>`
                      : ""
                  }

                  <div class="lh-cand-fields">
                    <div class="lh-field">
                      <label>${runtime.bi("命题标题", "Title")}</label>
                      <input type="text" class="lh-input" data-lh-cand-field="title" data-lh-cand-id="${runtime.esc(cand.id)}" value="${runtime.esc(draft.title)}" />
                    </div>
                    <div class="lh-field">
                      <label>${runtime.bi("命题陈述", "Statement")}</label>
                      <textarea class="lh-textarea" rows="2" data-lh-cand-field="statement" data-lh-cand-id="${runtime.esc(cand.id)}">${runtime.esc(draft.statement)}</textarea>
                    </div>
                    <div class="lh-field">
                      <label>${runtime.bi("推导 / 依据说明", "Reasoning")}</label>
                      <textarea class="lh-textarea" rows="2" data-lh-cand-field="reasoning" data-lh-cand-id="${runtime.esc(cand.id)}">${runtime.esc(draft.reasoning)}</textarea>
                    </div>
                    <div class="lh-field">
                      <label>${runtime.bi("确认去向（仅限同课程命题）", "Merge Target (Same-Course Only)")}</label>
                      <select class="lh-select" data-lh-cand-field="matchId" data-lh-cand-id="${runtime.esc(cand.id)}">${matchOptions}</select>
                    </div>
                  </div>

                  <div class="lh-cand-premises" data-lh-cand-field="premises" data-lh-cand-id="${runtime.esc(cand.id)}">
                    <strong>${runtime.bi("引用前提：", "Premises: ")}</strong>
                    ${premiseChipsHtml || `<span class="lh-hint-text">${runtime.bi("暂无前提", "None")}</span>`}
                    <select class="lh-select lh-premise-select" data-lh-cand-field="addPremise" data-lh-cand-id="${runtime.esc(cand.id)}" ${runtime.labelAttr("aria-label", "添加前置前提", "Add prerequisite")} ${hasAddablePremise ? "" : "disabled"}>
                      ${addPremiseOptions}
                    </select>
                  </div>
                  ${
                    discardedPremises.length
                      ? `<div class="lh-alert err lh-cand-prem-warn" role="status">${runtime.bi("存在已丢弃或无效的前置依赖，请点击 ✕ 移除或更换为有效前提后再确认入库。", "Contains discarded or invalid premise(s). Remove with ✕ or replace before confirming.")}</div>`
                      : pendingPremises.length
                      ? `<div class="lh-hint-text">${runtime.bi("提示：请先确认上述未入库的前置候选命题，再确认本条。", "Note: Confirm pending prerequisite candidates above before confirming this one.")}</div>`
                      : ""
                  }

                  <div class="lh-cand-actions">
                    <button type="button" class="lh-btn danger" data-lh-action="discard-candidate" data-lh-cand-id="${runtime.esc(cand.id)}" ${!kn ? "disabled" : ""}>${runtime.bi("丢弃", "Discard")}</button>
                    <button type="button" class="lh-btn primary" data-lh-action="confirm-candidate" data-lh-cand-id="${runtime.esc(cand.id)}" ${!kn ? "disabled" : ""}>${runtime.bi("确认入库", "Confirm & Save")}</button>
                  </div>
                </article>
              `;
            })
            .join("");

      const propsHtml = !hasPropStore
        ? `<p class="lh-hint-text">${runtime.bi("当前存储版本暂不支持个人知识命题库。", "Current store version does not support personal propositions.")}</p>`
        : propositions.length === 0
        ? `<div class="lh-empty-state"><p>${runtime.bi("个人知识命题库尚空。确认收件箱中的候选命题后，将沉淀于此。", "No personal propositions yet. Confirm candidates from the inbox to build your personal knowledge library.")}</p></div>`
        : `<div class="lh-prop-list">
            ${propositions
              .map((p) => {
                const premiseChips = (p.premises || [])
                  .map((pid) => {
                    const target = propMap.get(pid);
                    return `<span class="lh-dep-chip static">${runtime.esc(target ? target.title || pid : pid)}</span>`;
                  })
                  .join("");
                const srcBtns = (p.sourceChatIds || [])
                  .map((cid) => {
                    const c = s.getChat(cid);
                    if (!c) return `<span class="lh-hint-text">${runtime.esc(cid)}</span>`;
                    return `<button type="button" class="lh-mini-btn" data-lh-action="jump-session" data-lh-course-id="${runtime.esc(courseId)}" data-lh-chat-id="${runtime.esc(c.id)}">${runtime.esc(c.goal || c.id)}</button>`;
                  })
                  .join("");
                return `
                  <article class="lh-prop-item" data-lh-prop-id="${runtime.esc(p.id)}">
                    <div class="lh-prop-head">
                      <h4>${runtime.esc(p.title || p.id)}</h4>
                      <span class="lh-hint-text">${runtime.esc(runtime.formatTimestamp(p.updatedAt || p.createdAt))}</span>
                    </div>
                    ${p.statement ? `<div class="lh-prop-body">${runtime.md(p.statement)}</div>` : ""}
                    ${p.reasoning ? `<div class="lh-prop-reasoning"><strong>${runtime.bi("推理记录：", "Reasoning: ")}</strong>${runtime.mdInline(p.reasoning)}</div>` : ""}
                    ${premiseChips ? `<div class="lh-prop-meta"><strong>${runtime.bi("依赖前提：", "Premises: ")}</strong>${premiseChips}</div>` : ""}
                    ${srcBtns ? `<div class="lh-prop-meta"><strong>${runtime.bi("来源会话：", "Sources: ")}</strong>${srcBtns}</div>` : ""}
                  </article>
                `;
              })
              .join("")}
          </div>`;

      return `
        <section class="lh-personal-section">
          <div class="lh-section-header">
            <div>
              <h3>${runtime.bi("个人知识命题与收件箱", "Personal Propositions & Inbox")}</h3>
              <p class="lh-hint-text">${runtime.bi("个人提取的知识总结独立于课程骨架存放，须经你审核编辑后才会入库。", "Personal extracted propositions are stored separately from the course skeleton and require your review before confirmation.")}</p>
            </div>
          </div>

          <div class="lh-personal-grid">
            <div class="lh-inbox-panel">
              <div class="lh-panel-subhead">
                <h4>${runtime.bi("命题待确认收件箱", "Proposition Inbox")} ${pendingCandidates.length ? `<span class="lh-count-pill">${pendingCandidates.length}</span>` : ""}</h4>
                ${processedCount > 0 ? `<span class="lh-hint-text">${runtime.bi(`已处理 ${processedCount} 条历史记录`, `${processedCount} processed`)}</span>` : ""}
              </div>
              ${extractControls}
              ${inboxStatusHtml}
              <div class="lh-cand-list">${pendingHtml}</div>
            </div>

            <div class="lh-propositions-panel">
              <div class="lh-panel-subhead">
                <h4>${runtime.bi("个人命题库", "Personal Propositions")} <span class="lh-count-pill">${propositions.length}</span></h4>
              </div>
              ${propsHtml}
            </div>
          </div>
        </section>
      `;
    }

    function renderGraphView(ctx) {
      runtime.ensureStoreIfNeeded();
      runtime.ensureKnowledgeSub();
      if (!runtime.storeReady) {
        return runtime.renderStoreInitBanner("正在初始化知识图谱…", "Initializing Knowledge Graph…");
      }

      const courseId = ctx.courseId || "";
      const gs = runtime.getGraphState(courseId);
      const rawGraph = runtime.getCourseGraph(courseId);
      const norm = normalizeCourseGraph(rawGraph);

      return `
        <div class="lh-graph-page" data-lh-course="${runtime.esc(courseId)}">
          ${runtime.renderStorageStatusNotice()}
          ${renderCourseGraphSection(ctx, courseId, norm, gs)}
          ${renderInboxAndPropositionsSection(ctx, courseId, gs)}
        </div>
      `;
    }

    /* ==========================================================================
     * Component D: Card Actions
     * ======================================================================== */

    function cardActions(card) {
      if (!card || !card.id) return "";
      if (runtime.cardRegistry.has(card.id)) runtime.cardRegistry.delete(card.id);
      runtime.cardRegistry.set(card.id, card);
      while (runtime.cardRegistry.size > runtime.MAX_CARD_REGISTRY) {
        const oldestKey = runtime.cardRegistry.keys().next().value;
        runtime.cardRegistry.delete(oldestKey);
      }

      const thread = runtime.storeReady && runtime.store() ? runtime.store().getCardThread(card.id) : null;
      const count = thread && Array.isArray(thread.messages) ? thread.messages.length : 0;
      const countBadge = count > 0 ? `<span class="lh-count-pill">${count}</span>` : "";

      const teachBtn =
        card.kind === "concept"
          ? `<button type="button" class="lh-mini-btn accent" data-lh-action="teach-card" data-lh-card-id="${runtime.esc(card.id)}">${runtime.bi("推演此概念", "Tutor this concept")}</button>`
          : "";

      const sideBtn = `<button type="button" class="lh-mini-btn" data-lh-action="side-card" data-lh-card-id="${runtime.esc(card.id)}">${runtime.bi("旁路追问", "Ask Side")} ${countBadge}</button>`;

      return `<div class="lh-card-bar">${teachBtn}${sideBtn}</div>`;
    }

    /* ==========================================================================
     * Component E: Side Companion Panel (Per-thread state · F10)
     * ======================================================================== */

    function ensureSideBackdrop() {
      let bd = document.getElementById("lhSideBackdrop");
      if (!bd) {
        bd = document.createElement("div");
        bd.id = "lhSideBackdrop";
        bd.className = "lh-side-backdrop";
        bd.setAttribute("data-lh-action", "close-side");
        bd.setAttribute("aria-hidden", "true");
        document.body.appendChild(bd);
      }
      return bd;
    }

    function ensureSidePanelRoot() {
      ensureSideBackdrop();
      let panel = document.getElementById("lhSidePanel");
      if (!panel) {
        panel = document.createElement("aside");
        panel.id = "lhSidePanel";
        panel.className = "lh-side-panel";
        panel.setAttribute("data-lh-aria-label-zh", "旁路追问助手");
        panel.setAttribute("data-lh-aria-label-en", "Side questions");
        panel.setAttribute("aria-label", runtime.labelText("旁路追问助手", "Side questions"));
        document.body.appendChild(panel);
        initSideDrag(panel);
      }
      return panel;
    }

    function initSideDrag(panel) {
      let dragging = false;
      let resizeDir = "";
      let startX = 0;
      let startY = 0;
      let origLeft = 0;
      let origTop = 0;
      let origRight = 0;
      let origBottom = 0;
      let origWidth = 0;
      let origHeight = 0;

      panel.addEventListener("mousedown", (e) => {
        if (runtime.sidePrefs.docked) return;
        const resizeHandle = e.target.closest && e.target.closest("[data-lh-resize]");
        if (resizeHandle) {
          resizeDir = resizeHandle.getAttribute("data-lh-resize") || "";
          const rect = panel.getBoundingClientRect();
          startX = e.clientX;
          startY = e.clientY;
          origLeft = rect.left;
          origTop = rect.top;
          origRight = rect.right;
          origBottom = rect.bottom;
          origWidth = rect.width || 400;
          origHeight = rect.height || 500;
          panel.style.right = "auto";
          panel.style.bottom = "auto";
          panel.style.left = origLeft + "px";
          panel.style.top = origTop + "px";
          panel.style.width = origWidth + "px";
          panel.style.height = origHeight + "px";
          e.preventDefault();
          return;
        }

        const head = e.target.closest(".lh-side-head");
        if (!head || e.target.closest("button")) return;
        dragging = true;
        const rect = panel.getBoundingClientRect();
        startX = e.clientX;
        startY = e.clientY;
        origLeft = rect.left;
        origTop = rect.top;
        panel.style.right = "auto";
        panel.style.bottom = "auto";
        panel.style.left = origLeft + "px";
        panel.style.top = origTop + "px";
        e.preventDefault();
      });

      document.addEventListener("mousemove", (e) => {
        if (resizeDir) {
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          const winW = typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1280;
          const winH = typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 800;
          const minW = 340;
          const minH = 260;

          let newLeft = origLeft;
          let newTop = origTop;
          let newWidth = origWidth;
          let newHeight = origHeight;

          if (resizeDir.includes("e")) {
            const maxW = Math.max(minW, winW - origLeft - 8);
            newWidth = Math.max(minW, Math.min(maxW, origWidth + dx));
          }
          if (resizeDir.includes("w")) {
            const maxW = Math.max(minW, origRight - 8);
            newWidth = Math.max(minW, Math.min(maxW, origWidth - dx));
            newLeft = origRight - newWidth;
          }
          if (resizeDir.includes("s")) {
            const maxH = Math.max(minH, winH - origTop - 8);
            newHeight = Math.max(minH, Math.min(maxH, origHeight + dy));
          }
          if (resizeDir.includes("n")) {
            const maxH = Math.max(minH, origBottom - 8);
            newHeight = Math.max(minH, Math.min(maxH, origHeight - dy));
            newTop = origBottom - newHeight;
          }

          panel.style.left = newLeft + "px";
          panel.style.top = newTop + "px";
          panel.style.width = newWidth + "px";
          panel.style.height = newHeight + "px";
          runtime.sidePrefs.left = newLeft;
          runtime.sidePrefs.top = newTop;
          runtime.sidePrefs.width = newWidth;
          runtime.sidePrefs.height = newHeight;
          return;
        }

        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const left = Math.max(8, Math.min(window.innerWidth - 120, origLeft + dx));
        const top = Math.max(8, Math.min(window.innerHeight - 80, origTop + dy));
        panel.style.left = left + "px";
        panel.style.top = top + "px";
        runtime.sidePrefs.left = left;
        runtime.sidePrefs.top = top;
      });

      document.addEventListener("mouseup", () => {
        if (dragging || resizeDir) {
          dragging = false;
          resizeDir = "";
          runtime.saveSidePrefs();
        }
      });
    }

    function getActiveSideMessages() {
      if (!runtime.sideContext || !runtime.storeReady || !runtime.store()) return [];
      if (runtime.sideContext.chatId) {
        const c = runtime.store().getChat(runtime.sideContext.chatId);
        const t = c && c.sideThreads && c.sideThreads[runtime.sideContext.threadKey];
        return (t && t.messages) || [];
      }
      const ct = runtime.store().getCardThread(runtime.sideContext.threadKey);
      return (ct && ct.messages) || [];
    }

    function openSidePanel(ctx, opener) {
      if (runtime.sideOpen && runtime.sideContext) {
        const curInp = document.getElementById("lhSideInput");
        if (curInp) {
          runtime.getSideState(runtime.sideContext.threadKey).draft = curInp.value;
        }
      }
      runtime.sideOpener =
        opener ||
        (document.activeElement && document.activeElement !== document.body ? document.activeElement : null);
      runtime.sideContext = ctx;
      runtime.sideOpen = true;
      runtime.syncMobileScrollLock();
      const needStore = !runtime.storeReady;
      renderSidePanel();
      const input = document.getElementById("lhSideInput");
      if (input) input.focus();
      if (needStore) {
        runtime.ensureStore()
          .then(() => {
            if (runtime.sideOpen) renderSidePanel();
          })
          .catch(() => {});
      }
    }

    function closeSidePanel() {
      if (runtime.sideOpen && runtime.sideContext) {
        const curInp = document.getElementById("lhSideInput");
        if (curInp) {
          runtime.getSideState(runtime.sideContext.threadKey).draft = curInp.value;
        }
      }
      runtime.sideOpen = false;
      runtime.syncMobileScrollLock();
      const panel = document.getElementById("lhSidePanel");
      if (panel) panel.classList.remove("open");
      const bd = document.getElementById("lhSideBackdrop");
      if (bd) bd.classList.remove("open");
      document.body.classList.remove("lh-side-docked");
      if (runtime.mathPadState.open && runtime.mathPadState.targetId === "lhSideInput") {
        const nextTarget = runtime.resolveActiveMathTargetId("");
        if (nextTarget) {
          runtime.mathPadState.targetId = nextTarget;
          runtime.renderMathPad();
        } else {
          runtime.closeMathPad();
        }
      }
      const opener = runtime.sideOpener;
      runtime.sideOpener = null;
      if (opener && document.contains(opener) && typeof opener.focus === "function") {
        try {
          opener.focus();
        } catch (_) {
          /* ignore */
        }
      }
    }

    function renderSidePanel() {
      const panel = ensureSidePanelRoot();
      const bd = ensureSideBackdrop();
      panel.classList.toggle("open", runtime.sideOpen);
      bd.classList.toggle("open", runtime.sideOpen);
      runtime.syncMobileScrollLock();
      if (!runtime.sideOpen || !runtime.sideContext) {
        document.body.classList.remove("lh-side-docked");
        return;
      }

      const hadFocusInside = panel.contains(document.activeElement);
      const focusDesc = hadFocusInside ? runtime.captureFocusDescriptor(panel) : null;
      const threadState = runtime.getSideState(runtime.sideContext.threadKey);

      panel.classList.toggle("docked", Boolean(runtime.sidePrefs.docked));
      document.body.classList.toggle("lh-side-docked", Boolean(runtime.sidePrefs.docked));
      if (runtime.sidePrefs.docked) {
        panel.style.left = "";
        panel.style.top = "";
        panel.style.right = "";
        panel.style.bottom = "";
        panel.style.width = "";
        panel.style.height = "";
      } else {
        const winW = typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1280;
        const winH = typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 800;
        if (runtime.sidePrefs.width != null && Number.isFinite(Number(runtime.sidePrefs.width))) {
          const w = Math.max(340, Math.min(Math.max(340, winW - 16), Number(runtime.sidePrefs.width)));
          panel.style.width = w + "px";
        }
        if (runtime.sidePrefs.height != null && Number.isFinite(Number(runtime.sidePrefs.height))) {
          const h = Math.max(260, Math.min(Math.max(260, winH - 16), Number(runtime.sidePrefs.height)));
          panel.style.height = h + "px";
        }
        if (runtime.sidePrefs.left != null && runtime.sidePrefs.top != null) {
          panel.style.right = "auto";
          panel.style.bottom = "auto";
          panel.style.left = Math.max(8, Math.min(winW - 120, Number(runtime.sidePrefs.left))) + "px";
          panel.style.top = Math.max(8, Math.min(winH - 80, Number(runtime.sidePrefs.top))) + "px";
        }
      }

      let gotoCurrentBtn = "";
      if (runtime.sideContext.chatId && runtime.storeReady && runtime.store()) {
        const chat = runtime.store().getChat(runtime.sideContext.chatId);
        const latestAst =
          chat && Array.isArray(chat.messages)
            ? chat.messages.slice().reverse().find((m) => m && m.role === "assistant")
            : null;
        const latestKey = latestAst ? `chat:${chat.id}:${latestAst.id}` : null;
        if (latestKey && runtime.sideContext.threadKey !== latestKey) {
          gotoCurrentBtn = `<button type="button" class="lh-mini-btn accent lh-side-goto-btn" data-lh-action="side-goto-current" data-lh-chat-id="${runtime.esc(chat.id)}" data-lh-msg-id="${runtime.esc(latestAst.id)}">${runtime.bi("回到当前步 →", "Go to current step →")}</button>`;
        }
      }

      const quoteHtml = runtime.sideContext.quote
        ? `<div class="lh-side-quote"><strong>${runtime.bi("引用：", "Quote: ")}</strong>${runtime.esc(runtime.sideContext.quote)}</div>`
        : "";

      const resizeHandlesHtml = `
        <div class="lh-side-resize lh-resize-n" data-lh-resize="n"></div>
        <div class="lh-side-resize lh-resize-s" data-lh-resize="s"></div>
        <div class="lh-side-resize lh-resize-e" data-lh-resize="e"></div>
        <div class="lh-side-resize lh-resize-w" data-lh-resize="w"></div>
        <div class="lh-side-resize lh-resize-nw" data-lh-resize="nw"></div>
        <div class="lh-side-resize lh-resize-ne" data-lh-resize="ne"></div>
        <div class="lh-side-resize lh-resize-sw" data-lh-resize="sw"></div>
        <div class="lh-side-resize lh-resize-se" data-lh-resize="se"></div>
      `;

      panel.innerHTML = `
        ${resizeHandlesHtml}
        <div class="lh-side-head">
          <span class="lh-side-title">${runtime.esc(runtime.sideContext.title || "旁路追问")}</span>
          <div class="lh-side-head-actions">
            ${gotoCurrentBtn}
            <button type="button" class="lh-btn lh-side-dock-btn" data-lh-action="toggle-side-dock">${runtime.sidePrefs.docked ? runtime.bi("浮动", "Float") : runtime.bi("停靠", "Dock")}</button>
            <button type="button" class="lh-btn lh-side-close-btn" data-lh-action="close-side" ${runtime.labelAttr("aria-label", "关闭旁路追问", "Close side questions")}>✕</button>
          </div>
        </div>
        ${quoteHtml}
        <div class="lh-side-body" id="lhSideBody" aria-live="polite"></div>
        <div class="lh-side-math-strip">
          ${runtime.renderMathToolbarHtml("lhSideInput", { compact: true, disabled: Boolean(threadState.streaming) })}
          ${runtime.renderMathPreviewSlotHtml("lhSideInput", threadState.draft)}
        </div>
        <div class="lh-side-foot">
          <textarea id="lhSideInput" class="lh-textarea" rows="2" ${runtime.labelAttr("placeholder", "输入旁路问题… (Enter 发送，Shift+Enter 换行)", "Enter a side question… (Enter to send, Shift+Enter for a new line)")} ${runtime.labelAttr("aria-label", "旁路追问输入框", "Side question")}>${runtime.esc(threadState.draft)}</textarea>
          ${
            threadState.streaming
              ? `<button type="button" class="lh-btn danger" data-lh-action="abort-side">${runtime.bi("停止", "Stop")}</button>`
              : `<button type="button" class="lh-btn primary" data-lh-action="send-side">${runtime.bi("发送", "Send")}</button>`
          }
        </div>
      `;
      renderSidePanelBody();
      runtime.refreshAllMathPreviews(panel);
      if (runtime.mathPadState.open) {
        runtime.renderMathPad();
      }

      if (hadFocusInside || document.activeElement === document.body) {
        runtime.restoreFocusDescriptor(panel, focusDesc, "#lhSideInput");
      }
    }

    function renderSidePanelBody() {
      const body = document.getElementById("lhSideBody");
      if (!body || !runtime.sideContext) return;
      const msgs = getActiveSideMessages();
      const threadState = runtime.getSideState(runtime.sideContext.threadKey);
      const errBanner = threadState.error ? `<div class="lh-alert err">${runtime.esc(threadState.error)}</div>` : "";
      if (!msgs.length) {
        body.innerHTML =
          errBanner +
          `<p class="lh-hint-text">${runtime.bi("在此针对当前内容自由追问，不会打断主推演，也不会剧透未揭晓的解答。", "Ask side questions about this content without interrupting the main session or spoiling hidden solutions.")}</p>`;
        return;
      }
      body.innerHTML =
        msgs
          .map((m) => {
            if (m.role === "user") {
              return `<div class="lh-side-bubble-user">${runtime.md(m.content || "")}</div>`;
            }
            return `<div class="lh-side-reply" data-lh-side-msg-id="${runtime.esc(m.id)}">${runtime.mdCited(m.content || "", runtime.sideContext.courseId || "")}</div>`;
          })
          .join("") + errBanner;
      runtime.math(body);
      body.scrollTop = body.scrollHeight;
    }

    function updateSideDeltaDom(ev) {
      const body = document.getElementById("lhSideBody");
      if (!body) return;
      let node = body.querySelector(`.lh-side-reply[data-lh-side-msg-id="${runtime.cssAttrEscape(ev.messageId)}"]`);
      if (!node) {
        renderSidePanelBody();
        node = body.querySelector(`.lh-side-reply[data-lh-side-msg-id="${runtime.cssAttrEscape(ev.messageId)}"]`);
        if (!node) {
          node = document.createElement("div");
          node.className = "lh-side-reply";
          node.setAttribute("data-lh-side-msg-id", ev.messageId || "");
          body.appendChild(node);
        }
      }
      node.innerHTML = runtime.md(ev.content || "");
      runtime.math(node);
      body.scrollTop = body.scrollHeight;
    }

    /* ==========================================================================
     * Component F: Selection Popover (F13: strip collapsed details + legal chapterKey)
     * ======================================================================== */

    function ensurePopoverRoot() {
      let pop = document.getElementById("lhSelPopover");
      if (!pop) {
        pop = document.createElement("div");
        pop.id = "lhSelPopover";
        pop.className = "lh-sel-popover";
        pop.innerHTML = `
          <button type="button" data-lh-action="ask-selection">${runtime.bi("旁路追问", "Ask Side")}</button>
          <button type="button" data-lh-action="cite-selection">${runtime.bi("引用", "Cite")}</button>
        `;
        document.body.appendChild(pop);
      }
      return pop;
    }

    function hidePopover() {
      runtime.pendingSelection = null;
      const pop = document.getElementById("lhSelPopover");
      if (pop) pop.classList.remove("open");
    }

    function extractCleanVisibleText(container) {
      if (!container) return "";
      const clone = container.cloneNode(true);
      const hiddenBoxes = clone.querySelectorAll(
        ".solution-box:not(.open), .hint-box:not(.open), .proof-box:not(.open)"
      );
      hiddenBoxes.forEach((el) => el.remove());
      clone.querySelectorAll("details:not([open])").forEach((det) => {
        Array.from(det.childNodes).forEach((child) => {
          if (!(child.nodeType === 1 && child.tagName && child.tagName.toLowerCase() === "summary")) {
            child.remove();
          }
        });
      });
      return String(clone.textContent || "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 2400);
    }

    function resolveLegalChapterKey(st, card, activeChat) {
      if (card && card.chapterKey) return card.chapterKey;
      const chapters = (st && st.course && st.course.manifest && st.course.manifest.chapters) || [];
      if (st && st.currentView && chapters.some((ch) => ch.key === st.currentView)) {
        return st.currentView;
      }
      if (activeChat && activeChat.chapterKey) return activeChat.chapterKey;
      return null;
    }

    function handleSelectionMouseUp(e) {
      const main = document.getElementById("mainContent");
      if (!main || !main.contains(e.target)) return;

      const sel = window.getSelection ? window.getSelection() : null;
      const text = sel ? String(sel.toString() || "").trim() : "";
      if (!text || text.length > 1200) {
        hidePopover();
        return;
      }

      let node = sel.anchorNode || e.target;
      if (node && node.nodeType === 3) node = node.parentElement;
      const enclosing =
        node && typeof node.closest === "function"
          ? node.closest(".concept-card, .question-card, .lh-turn-entry, .lh-dock, .lh-turn, .lh-verify-card, .lh-conclusion-card, .lh-handoff-card")
          : null;
      const visibleText = extractCleanVisibleText(enclosing || main);

      const st = window.APP && typeof window.APP.state === "function" ? window.APP.state() : {};
      const courseId = st.courseId || "";
      const activeChatId = courseId
        ? st.currentView === "harness-practice"
          ? runtime.activePracticeChatByCourse.get(courseId)
          : runtime.activeChatByCourse.get(courseId)
        : null;
      let threadKey = "sel:" + (courseId || "hub");
      let chatId = null;
      let title = "划词追问";
      let matchedCard = null;
      let activeChat = null;

      if (
        (st.currentView === "harness" || st.currentView === "harness-practice") &&
        activeChatId &&
        runtime.storeReady &&
        runtime.store()
      ) {
        const chat = runtime.store().getChat(activeChatId);
        if (chat) {
          activeChat = chat;
          const lastAst = (chat.messages || []).slice().reverse().find((m) => m.role === "assistant");
          threadKey = `chat:${chat.id}:${lastAst ? lastAst.id : "none"}`;
          chatId = chat.id;
          title = chat.goal || "推演旁路追问";
        }
      } else if (enclosing) {
        const cardBtn = enclosing.querySelector("[data-lh-card-id]");
        const cardId = cardBtn ? cardBtn.getAttribute("data-lh-card-id") : null;
        const card = cardId ? runtime.cardRegistry.get(cardId) : null;
        if (card) {
          matchedCard = card;
          threadKey = card.id;
          title = card.title || title;
        }
      }

      runtime.pendingSelection = {
        quote: text,
        visibleText,
        threadKey,
        chatId,
        courseId,
        chapterKey: resolveLegalChapterKey(st, matchedCard, activeChat),
        title
      };

      const pop = ensurePopoverRoot();
      pop.classList.add("open");
      const winW = typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1280;
      const winH = typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 800;
      const popW = pop.offsetWidth || 168;
      const popH = pop.offsetHeight || 40;
      let left = (e.clientX || 20) - popW / 2;
      let top = (e.clientY || 20) - popH - 8;
      if (sel.rangeCount > 0 && typeof sel.getRangeAt === "function") {
        const rect = sel.getRangeAt(0).getBoundingClientRect();
        if (rect && (rect.width || rect.height)) {
          left = rect.left + rect.width / 2 - popW / 2;
          top = rect.top - popH - 8;
          if (top < 8) {
            top = rect.bottom + 8;
          }
        }
      }
      left = Math.max(8, Math.min(Math.max(8, winW - popW - 8), left));
      top = Math.max(8, Math.min(Math.max(8, winH - popH - 8), top));
      pop.style.left = left + "px";
      pop.style.top = top + "px";
    }


    async function triggerChatExtraction(chatId, opts) {
      const o = opts || {};
      const force = Boolean(o.force);
      const kn = runtime.knowledge();
      if (!kn || typeof kn.extractChat !== "function") {
        runtime.knowledgeError = "知识提取模块尚未加载";
        runtime.refreshIfHarnessView();
        return;
      }
      runtime.knowledgeError = "";
      runtime.knowledgeStatusMsg = "";
      knowledgeRunningChats.add(chatId);
      runtime.refreshIfHarnessView();
      try {
        const cands = await kn.extractChat(chatId, force ? { force: true } : undefined);
        const list = Array.isArray(cands) ? cands : [];
        const pendingCount = list.filter((c) => c && c.status === "pending").length;
        if (pendingCount > 0) {
          runtime.knowledgeStatusMsg = `已提取 ${pendingCount} 条待确认候选命题，请在知识图谱收件箱中确认`;
        } else {
          const s = runtime.store();
          const chatObj = s && typeof s.getChat === "function" ? s.getChat(chatId) : null;
          const allForChat =
            s && chatObj && typeof s.listCandidates === "function"
              ? s.listCandidates({ courseId: chatObj.courseId, chatId })
              : list;
          const confirmedCount = allForChat.filter((c) => c && c.status === "confirmed").length;
          const discardedCount = allForChat.filter((c) => c && c.status === "discarded").length;
          if (!force && (confirmedCount > 0 || discardedCount > 0)) {
            const parts = [];
            if (confirmedCount > 0) parts.push(`${confirmedCount} 条已入库`);
            if (discardedCount > 0) parts.push(`${discardedCount} 条已丢弃`);
            runtime.knowledgeStatusMsg = `该会话无新增待确认候选（历史记录：${parts.join("、")}）。如需重新生成，请点击「强制重提」。`;
          } else {
            runtime.knowledgeStatusMsg = "本次未发现新的候选命题";
          }
        }
      } catch (err) {
        runtime.knowledgeError = err && err.message ? err.message : "命题提取失败";
      } finally {
        knowledgeRunningChats.delete(chatId);
        runtime.refreshIfHarnessView();
      }
    }

    function extractStepVisibleText(chatId, msgId) {
      const proseEl = msgId
        ? document.querySelector(`.lh-turn-prose[data-lh-msg-id="${runtime.cssAttrEscape(msgId)}"]`)
        : null;
      const entryEl = proseEl ? proseEl.closest(".lh-turn-entry") : null;
      if (entryEl) return extractCleanVisibleText(entryEl);
      if (runtime.storeReady && runtime.store() && chatId) {
        const chat = runtime.store().getChat(chatId);
        const m = chat && Array.isArray(chat.messages) ? chat.messages.find((x) => x && x.id === msgId) : null;
        if (m && m.content) return String(m.content).slice(0, 2400);
      }
      return "";
    }


    async function sendSideQuestion() {
      if (!runtime.sideContext || !runtime.agent()) return;
      const tk = runtime.sideContext.threadKey;
      const ctxSnap = Object.assign({}, runtime.sideContext);
      const st = runtime.getSideState(tk);
      if (st.streaming) return;
      const inp = document.getElementById("lhSideInput");
      const question = inp ? inp.value.trim() : "";
      if (!question) return;
      inp.value = "";
      st.draft = "";
      st.error = "";
      st.streaming = true;
      renderSidePanel();
      try {
        await runtime.agent().askSide({
          threadKey: ctxSnap.threadKey,
          chatId: ctxSnap.chatId || undefined,
          courseId: ctxSnap.courseId,
          chapterKey: ctxSnap.chapterKey,
          title: ctxSnap.title,
          visibleText: ctxSnap.visibleText,
          quote: ctxSnap.quote,
          question
        });
      } catch (err) {
        st.error = err && err.message ? err.message : "旁路追问失败";
      } finally {
        st.streaming = false;
        if (runtime.sideOpen && runtime.sideContext && runtime.sideContext.threadKey === tk) {
          renderSidePanel();
        }
      }
    }


    runtime.actions["jump-cite"] = async (target) => {
        const raw = target.getAttribute("data-lh-cite") || target.getAttribute("data-lh-cite-target");
        const c = runtime.citations();
        if (raw && c && typeof c.navigateToTarget === "function") {
          let parsed = null;
          try {
            parsed = JSON.parse(raw);
          } catch (_) {
            parsed = null;
          }
          if (parsed) await c.navigateToTarget(parsed);
        }
        return;
    };

    runtime.actions["filter-ev-state"] = (target) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const courseId = st.courseId || "";
        const val = target.getAttribute("data-lh-state") || "";
        const f = runtime.getEvidenceFilters(courseId);
        f.state = f.state === val ? "" : val;
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["filter-ev-concept"] = (target) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const courseId = st.courseId || "";
        const ref = target.getAttribute("data-lh-node-ref") || "";
        const f = runtime.getEvidenceFilters(courseId);
        f.nodeRef = f.nodeRef === ref ? "" : ref;
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["reset-ev-filters"] = () => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const courseId = st.courseId || "";
        runtime.evidenceFilterByCourse.set(courseId, { chapter: "", state: "", nodeRef: "", order: "desc" });
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["filter-graph-chapter"] = (target) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const courseId = st.courseId || "";
        const gs = runtime.getGraphState(courseId);
        gs.chapter = target.getAttribute("data-lh-chapter") || "";
        gs.selectedNodeId = "";
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["select-graph-node"] = (target) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const courseId = st.courseId || "";
        const nodeId = target.getAttribute("data-lh-node-id") || "";
        const fromCanvasNode = Boolean(target && target.classList && target.classList.contains("lh-course-node"));
        if (nodeId) {
          const gs = runtime.getGraphState(courseId);
          const norm = normalizeCourseGraph(runtime.getCourseGraph(courseId));
          const node = norm && norm.nodeMap.get(nodeId);
          const nCh = nodeChapterKey(node);
          if (gs.chapter && nCh && nCh !== gs.chapter) {
            gs.chapter = "";
          }
          gs.selectedNodeId = nodeId;
          runtime.refreshIfHarnessView();
          if (
            fromCanvasNode &&
            typeof window !== "undefined" &&
            typeof window.innerWidth === "number" &&
            window.innerWidth <= 768
          ) {
            const insp = document.querySelector(".lh-graph-inspector");
            if (insp && typeof insp.scrollIntoView === "function") {
              try {
                insp.scrollIntoView({ behavior: "smooth", block: "nearest" });
              } catch (_) {
                /* ignore */
              }
            }
          }
        }
        return;
    };

    runtime.actions["toggle-graph-outline"] = () => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const gs = runtime.getGraphState(st.courseId || "");
        gs.showOutline = !gs.showOutline;
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["teach-graph-node"] = async (target, e, action) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const courseId = st.courseId || "";
        const nodeId = target.getAttribute("data-lh-node-id") || "";
        await startFromGraphNode(courseId, nodeId, action === "practice-graph-node");
        return;
    };

    runtime.actions["practice-graph-node"] = runtime.actions["teach-graph-node"];

    runtime.actions["extract-chat"] = async (target, e, action) => {
        const chatId = target.getAttribute("data-lh-chat-id");
        if (chatId) await triggerChatExtraction(chatId, { force: action === "reextract-chat" });
        return;
    };

    runtime.actions["reextract-chat"] = runtime.actions["extract-chat"];

    runtime.actions["extract-from-inbox"] = async (target, e, action) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const selEl = document.getElementById("lhExtractChatSelect");
        const gs = runtime.getGraphState(st.courseId || "");
        const chatId = (selEl && selEl.value) || gs.extractChatId;
        if (chatId) {
          gs.extractChatId = chatId;
          await triggerChatExtraction(chatId, { force: action === "reextract-from-inbox" });
        }
        return;
    };

    runtime.actions["reextract-from-inbox"] = runtime.actions["extract-from-inbox"];

    runtime.actions["remove-cand-premise"] = (target) => {
        const candId = target.getAttribute("data-lh-cand-id");
        const premId = target.getAttribute("data-lh-premise-id");
        if (candId && premId) {
          const d = ensureCandidateDraft(candId);
          d.premises = d.premises.filter((id) => id !== premId);
          runtime.knowledgeError = "";
          runtime.refreshIfHarnessView();
        }
        return;
    };

    runtime.actions["confirm-candidate"] = async (target) => {
        const candId = target.getAttribute("data-lh-cand-id");
        const kn = runtime.knowledge();
        if (!candId || !kn || typeof kn.confirmCandidate !== "function") return;
        const cardEl = document.querySelector(`.lh-cand-card[data-lh-cand-id="${runtime.cssAttrEscape(candId)}"]`);
        const readField = (field) => {
          if (!cardEl) return undefined;
          const el = cardEl.querySelector(`[data-lh-cand-field="${field}"]`);
          return el ? el.value : undefined;
        };
        const draft = runtime.candidateDrafts.get(candId) || {};
        const title = readField("title") !== undefined ? readField("title").trim() : draft.title;
        const statement = readField("statement") !== undefined ? readField("statement").trim() : draft.statement;
        const reasoning = readField("reasoning") !== undefined ? readField("reasoning").trim() : draft.reasoning;
        const rawMatch = readField("matchId") !== undefined ? readField("matchId") : draft.matchId;
        const matchId = rawMatch ? rawMatch : null;
        const patch = { title, statement, reasoning, matchId };
        if (Array.isArray(draft.premises)) {
          patch.premises = draft.premises.slice();
        }

        runtime.knowledgeError = "";
        runtime.knowledgeStatusMsg = "";
        await kn.confirmCandidate(candId, patch);
        runtime.candidateDrafts.delete(candId);
        runtime.knowledgeStatusMsg = "已确认并存入个人命题库";
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["discard-candidate"] = async (target) => {
        const candId = target.getAttribute("data-lh-cand-id");
        const kn = runtime.knowledge();
        if (!candId || !kn || typeof kn.discardCandidate !== "function") return;
        runtime.knowledgeError = "";
        runtime.knowledgeStatusMsg = "";
        await kn.discardCandidate(candId);
        runtime.candidateDrafts.delete(candId);
        runtime.knowledgeStatusMsg = "已丢弃该候选命题";
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["teach-card"] = async (target) => {
        const cardId = target.getAttribute("data-lh-card-id");
        const card = runtime.cardRegistry.get(cardId);
        if (!card || !runtime.agent()) return;
        await runtime.ensureStore();
        runtime.pendingStartLaunch = { courseId: card.courseId, navigate: true, kind: "teach", targetView: "harness" };
        try {
          const chat = await runtime.agent().startTeach({
            courseId: card.courseId,
            chapterKey: card.chapterKey,
            goal: card.title,
            anchor: card
          });
          if (chat && chat.id) {
            runtime.setActiveChat(card.courseId, chat.id);
          }
        } finally {
          runtime.pendingStartLaunch = null;
        }
        if (window.APP && typeof window.APP.navigate === "function") {
          const cur = typeof window.APP.state === "function" ? window.APP.state() : {};
          const targetHash = "#/" + card.courseId + "/harness";
          if (window.location.hash !== targetHash && (cur.courseId !== card.courseId || cur.currentView !== "harness")) {
            window.APP.navigate("harness");
          }
        }
        return;
    };

    runtime.actions["side-card"] = (target) => {
        const cardId = target.getAttribute("data-lh-card-id");
        const card = runtime.cardRegistry.get(cardId);
        if (!card) return;
        openSidePanel(
          {
            threadKey: card.id,
            chatId: null,
            courseId: card.courseId,
            chapterKey: card.chapterKey,
            title: card.title,
            visibleText: card.visibleText,
            quote: ""
          },
          target
        );
        return;
    };

    runtime.actions["close-side"] = () => {
        closeSidePanel();
        return;
    };

    runtime.actions["toggle-side-dock"] = () => {
        if (runtime.sideContext) {
          const curInp = document.getElementById("lhSideInput");
          if (curInp) runtime.getSideState(runtime.sideContext.threadKey).draft = curInp.value;
        }
        runtime.sidePrefs.docked = !runtime.sidePrefs.docked;
        runtime.saveSidePrefs();
        renderSidePanel();
        return;
    };

    runtime.actions["send-side"] = async () => {
        await sendSideQuestion();
        return;
    };

    runtime.actions["abort-side"] = () => {
        if (runtime.sideContext && runtime.agent()) {
          runtime.agent().abortSide(runtime.sideContext.threadKey);
        }
        if (runtime.sideContext) {
          runtime.getSideState(runtime.sideContext.threadKey).streaming = false;
        }
        renderSidePanel();
        return;
    };

    runtime.actions["ask-selection"] = () => {
        if (runtime.pendingSelection) {
          const ctx = Object.assign({}, runtime.pendingSelection);
          hidePopover();
          openSidePanel(ctx, null);
        }
        return;
    };

    function afterRender(ctx, mainEl) {
      runtime.syncSketch(mainEl);
      runtime.bindCalibrationToggle(mainEl);
      if (ctx?.view === "exam-readiness") {
        LH.examPlannerUI?.renderInto(mainEl?.querySelector(".lh-ep-mount"), ctx.courseId);
      }
      runtime.ensureAgentSub();
      runtime.ensureKnowledgeSub();
      if (mainEl) {
        runtime.math(mainEl);
        runtime.refreshAllMathPreviews(mainEl);
        runtime.attachCodeCopyButtons(mainEl);
        if (runtime.findState.open && runtime.findState.query) {
          runtime.applyFindMatches(false);
        }
      }
      if (runtime.mathPadState.open) {
        const validId = runtime.resolveActiveMathTargetId(runtime.mathPadState.targetId);
        if (!validId) {
          runtime.closeMathPad();
        } else {
          runtime.mathPadState.targetId = validId;
          runtime.renderMathPad();
        }
      }
      if (ctx && ctx.view === "harness-graph") {
        const gUi = runtime.graphUi();
        if (gUi && typeof gUi.afterRender === "function") {
          gUi.afterRender(ctx, mainEl, runtime.getGraphState(ctx.courseId || ""), getGraphHelpers());
        }
      }
    }

    function registerExtension() {
      if (window.CourseHub && typeof window.CourseHub.registerExtension === "function") {
        window.CourseHub.registerExtension({
          id: "harness",
          views: {
            harness: {
              icon: runtime.svgIcon("compass", 16),
              navZh: "AI 导师推演",
              navEn: "AI Tutor Workbench",
              render: runtime.renderWorkbench
            },
            "harness-practice": {
              icon: runtime.svgIcon("pencil", 16),
              navZh: "提取练习",
              navEn: "Retrieval Practice",
              render: runtime.renderPracticeView
            },
            "harness-evidence": {
              icon: runtime.svgIcon("chart", 16),
              navZh: "学习证据",
              navEn: "Learning Evidence",
              render: renderEvidenceView
            },
            "exam-readiness": {
              icon: runtime.svgIcon("chart", 16),
              navZh: "备考规划",
              navEn: "Exam readiness",
              render: () => '<div class="lh-ep-mount"></div>'
            },
            "harness-graph": {
              icon: runtime.svgIcon("graph", 16),
              navZh: "知识图谱",
              navEn: "Knowledge Graph",
              render: renderGraphView
            }
          },
          cardActions,
          headerControls: runtime.headerControls,
          afterRender
        });
      }
    }

    Object.assign(runtime, {
      knowledgeRunningChats, updateSideDeltaDom, renderSidePanel, renderSidePanelBody,
      getGraphHelpers, ensureCandidateDraft, hidePopover, closeSidePanel, sendSideQuestion,
      handleSelectionMouseUp, registerExtension, openSidePanel, extractStepVisibleText
    });
  };
})();

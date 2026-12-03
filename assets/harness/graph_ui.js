/* ============================================================================
 * LearnHarness for CourseHub — Graph Canvas & Chains Explorer UI (`LH.graphUi`)
 * Pure ES2020 IIFE, zero third-party dependencies, works over file:// and http://.
 * ========================================================================== */
(function () {
  "use strict";

  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.graphUi) return;

  const MAX_COLS_PER_SUBROW = 6;
  const MIN_ZOOM = 0.35;
  const MAX_ZOOM = 2.2;
  const ZOOM_STEP = 0.15;

  const NODE_W = 160;
  const NODE_H = 56;
  const COL_GAP = 18;
  const SUBROW_GAP = 30;
  const DEPTH_GAP = 42;
  const PAD_X = 18;
  const PAD_Y = 20;

  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };

  function defaultEsc(s) {
    if (LH.sanitize && typeof LH.sanitize.escapeHtml === "function") {
      return LH.sanitize.escapeHtml(s);
    }
    return String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
  }

  function graphLabel(zh, en) {
    const classes = window.document?.body?.classList;
    if (!en || zh === en) return zh;
    return classes?.contains("lang-en") ? en : classes?.contains("lang-zh") ? zh : `${zh} / ${en}`;
  }

  function defaultBi(zh, en, escFn) {
    const e = escFn || defaultEsc;
    if (!en || !zh || en === zh) return e(zh || en);
    return `<span class="zh-inline">${e(zh)}</span><span class="en-block-secondary lh-bi-sep">${e(en)}</span>`;
  }

  function defaultMd(s, escFn) {
    if (LH.sanitize && typeof LH.sanitize.renderMarkdown === "function") {
      return LH.sanitize.renderMarkdown(s);
    }
    return (escFn || defaultEsc)(s);
  }

  function defaultMdInline(s, mdFn) {
    const html = String(mdFn(s) || "").trim();
    const m = html.match(/^<p>([\s\S]*)<\/p>$/);
    if (m && !/<\/p>/i.test(m[1])) return m[1];
    return html;
  }

  function defaultDeriveStateInfo(state) {
    if (state === "held") return { key: "held", zh: "已掌握", en: "Solid" };
    if (state === "edge") return { key: "edge", zh: "理解边界", en: "Frontier" };
    if (state === "repair") return { key: "repair", zh: "待修补", en: "Needs repair" };
    return { key: "unprobed", zh: "未探测", en: "Unprobed" };
  }

  function defaultGraphNodeTitle(n) {
    if (!n) return "";
    if (window.document?.body?.classList.contains("lang-en") && (n.titleEn || n.labelEn)) return n.titleEn || n.labelEn;
    return n.titleZh || n.labelZh || n.title || n.titleEn || n.labelEn || n.id;
  }

  function defaultGraphNodeBiTitle(n, biFn) {
    if (!n) return "";
    const zh = n.titleZh || n.labelZh || n.title || n.id;
    const en = n.titleEn || n.labelEn || "";
    return biFn(zh, en && en !== zh ? en : "");
  }

  function resolveHelpers(helpers) {
    const h = helpers || {};
    const esc = typeof h.esc === "function" ? h.esc : defaultEsc;
    const bi = typeof h.bi === "function" ? h.bi : (zh, en) => defaultBi(zh, en, esc);
    const md = typeof h.md === "function" ? h.md : (s) => defaultMd(s, esc);
    const mdInline = typeof h.mdInline === "function" ? h.mdInline : (s) => defaultMdInline(s, md);
    const getStore = () => (typeof h.store === "function" ? h.store() : h.store || LH.store);
    const getCitations = () => (typeof h.citations === "function" ? h.citations() : h.citations || LH.citations);
    const deriveStateInfo = typeof h.deriveStateInfo === "function" ? h.deriveStateInfo : defaultDeriveStateInfo;
    const graphNodeTitle = typeof h.graphNodeTitle === "function" ? h.graphNodeTitle : defaultGraphNodeTitle;
    const graphNodeBiTitle =
      typeof h.graphNodeBiTitle === "function"
        ? h.graphNodeBiTitle
        : (n) => defaultGraphNodeBiTitle(n, bi);
    const chapterDisplayName =
      typeof h.chapterDisplayName === "function"
        ? h.chapterDisplayName
        : (ctx, chapterKey) => {
            if (!chapterKey) return bi("全课程 / 未分章", "Course-wide");
            const chapters = (ctx && ctx.course && ctx.course.manifest && ctx.course.manifest.chapters) || [];
            const hit = chapters.find((ch) => ch.key === chapterKey);
            if (!hit) return esc(chapterKey);
            return bi(hit.navZh || hit.key, hit.navEn || "");
          };
    const renderValidatedRefChip =
      typeof h.renderValidatedRefChip === "function"
        ? h.renderValidatedRefChip
        : (courseId, rawRef, displayLabel) => {
            const refStr = String(rawRef || "").trim();
            if (!refStr) return "";
            const text = displayLabel || refStr;
            const c = getCitations();
            if (!c || typeof c.validateRef !== "function") {
              return `<span>${esc(text)}</span>`;
            }
            const vr = c.validateRef(courseId, refStr);
            if (vr.status === "verified" && vr.target) {
              const tip = `已核实课程来源：${vr.label || refStr}（点击跳转）`;
              return `<button type="button" class="lh-cite lh-cite-ok" data-lh-action="jump-cite" data-lh-cite="${esc(
                JSON.stringify(vr.target)
              )}" title="${esc(tip)}"><span class="lh-cite-icon" aria-hidden="true">↗</span><span>${esc(text)}</span></button>`;
            }
            if (vr.status === "unverified") {
              return `<span class="lh-cite lh-cite-unverified" title="当前课程数据中未找到该编号，请谨慎核对"><span>${esc(
                text
              )}</span><em class="lh-unverified-badge">未核实</em></span>`;
            }
            return `<span>${esc(text)}</span>`;
          };
    const refresh =
      typeof h.refresh === "function"
        ? h.refresh
        : () => {
            if (window.APP && typeof window.APP.refresh === "function") {
              window.APP.refresh();
            }
          };

    return {
      esc,
      bi,
      md,
      mdInline,
      getStore,
      getCitations,
      chapterDisplayName,
      deriveStateInfo,
      graphNodeTitle,
      graphNodeBiTitle,
      renderValidatedRefChip,
      refresh,
      selectChat: typeof h.selectChat === "function" ? h.selectChat : null,
      selectPracticeChat: typeof h.selectPracticeChat === "function" ? h.selectPracticeChat : null
    };
  }

  function ensureStyles() {
    if (typeof document === "undefined" || !document.head) return;
    if (document.getElementById("lhGraphUiStyles")) return;
    const style = document.createElement("style");
    style.id = "lhGraphUiStyles";
    style.textContent = `
      .lh-graph-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
        padding: 8px 10px;
        border: 1px solid var(--border-color, #dfe3ea);
        border-radius: 10px;
        background: var(--bg-primary, #ffffff);
      }
      .lh-graph-view-switch {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px;
        border-radius: 8px;
        background: var(--bg-secondary, #f2f4f8);
        border: 1px solid var(--border-color, #dfe3ea);
      }
      .lh-view-tab {
        appearance: none;
        border: 0;
        background: transparent;
        color: var(--text-secondary, #525b6e);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 600;
        padding: 5px 10px;
        border-radius: 6px;
        cursor: pointer;
      }
      .lh-view-tab.active {
        background: var(--bg-primary, #ffffff);
        color: var(--brand-primary, #1e4fd6);
        box-shadow: var(--shadow-sm, 0 1px 2px rgba(15, 23, 42, 0.06));
      }
      .lh-graph-search-wrap {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex: 1 1 220px;
        max-width: 380px;
      }
      .lh-graph-search-input {
        width: 100%;
        min-width: 0;
        padding: 5px 10px;
        border-radius: 7px;
        border: 1px solid var(--border-color, #dfe3ea);
        background: var(--bg-secondary, #f7f8fa);
        color: var(--text-primary, #161922);
        font-family: inherit;
        font-size: 12.5px;
      }
      .lh-graph-search-count {
        font-size: 12px;
        color: var(--text-secondary, #525b6e);
        white-space: nowrap;
      }
      .lh-graph-zoom-controls {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .lh-graph-zoom-controls .lh-mini-btn {
        min-width: 28px;
      }
      .lh-filter-row-scroll {
        display: flex;
        flex-wrap: nowrap;
        align-items: center;
        gap: 6px;
        overflow-x: auto;
        padding-bottom: 4px;
        margin-bottom: 10px;
        scrollbar-width: thin;
      }
      .lh-filter-row-scroll .lh-filter-pill {
        flex: 0 0 auto;
        white-space: nowrap;
      }
      .lh-graph-ch-select {
        flex: 0 0 auto;
        max-width: 190px;
        font-size: 12px;
        padding: 4px 8px;
      }
      .lh-course-svg-wrap {
        cursor: grab;
        position: relative;
        touch-action: none;
        -webkit-user-select: none;
        user-select: none;
      }
      .lh-course-svg-wrap.is-panning {
        cursor: grabbing;
        user-select: none;
      }
      .lh-course-svg-wrap svg {
        display: block;
        margin: 0 auto;
        max-width: none;
      }
      .lh-graph-junction-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        padding: 8px 11px;
        border-radius: 8px;
        border: 1px solid var(--border-strong, #c5ccd8);
        background: var(--bg-secondary, #ffffff);
        color: var(--text-primary, #161922);
        font-size: 12.5px;
        line-height: 1.45;
      }
      .lh-graph-junction-banner[hidden] {
        display: none;
      }
      .lh-graph-pane {
        min-width: 0;
        max-width: 100%;
      }
      @media (max-width: 768px) {
        .lh-graph-toolbar {
          gap: 8px;
        }
        .lh-graph-view-switch {
          flex: 1 1 100%;
        }
        .lh-view-tab {
          flex: 1 1 0;
          min-height: 44px;
          padding: 8px 10px;
          font-size: 13px;
        }
        .lh-graph-search-wrap {
          flex: 1 1 100%;
          min-width: 0;
          max-width: 100%;
        }
        .lh-graph-search-input {
          min-height: 44px;
          font-size: 16px;
          padding: 8px 12px;
        }
        .lh-graph-zoom-controls {
          flex-wrap: wrap;
          gap: 6px;
          width: 100%;
        }
        .lh-graph-zoom-controls .lh-mini-btn {
          min-width: 44px;
          min-height: 44px;
          padding: 8px 12px;
          justify-content: center;
        }
        .lh-filter-row-scroll {
          max-width: 100%;
          -webkit-overflow-scrolling: touch;
        }
        .lh-filter-row-scroll .lh-filter-pill,
        .lh-graph-ch-select {
          min-height: 44px;
          font-size: 14px;
        }
        .lh-graph-ch-select {
          max-width: 100%;
          font-size: 16px;
        }
        .lh-course-svg-wrap {
          max-height: 52vh;
          max-height: 52dvh;
          min-height: 240px;
        }
        .lh-chain-row {
          min-height: 44px;
          flex-wrap: wrap;
        }
        .lh-chain-toggle {
          min-width: 36px;
          min-height: 36px;
        }
        .lh-chain-check {
          width: 20px;
          height: 20px;
        }
      }
      .lh-course-node { --lh-node-color: var(--text-muted, #5F6775); }
      .lh-course-node.ev-held { --lh-node-color: #047857; }
      .lh-course-node.ev-edge { --lh-node-color: #B45309; }
      .lh-course-node.ev-repair { --lh-node-color: #BE123C; }
      [data-theme="dark"] .lh-course-node.ev-held { --lh-node-color: #22C55E; }
      [data-theme="dark"] .lh-course-node.ev-edge { --lh-node-color: #F59E0B; }
      [data-theme="dark"] .lh-course-node.ev-repair { --lh-node-color: #EF4444; }
      .lh-recall-metric { font-variant-numeric: tabular-nums; white-space: nowrap; }
      .lh-zoom-dot, [data-lh-detail="low"] .lh-zoom-detail { display: none; }
      [data-lh-detail="low"] .lh-zoom-dot { display: inline; }
      .lh-course-node.is-search-match rect {
        stroke: var(--brand-primary, #1e4fd6);
        stroke-width: 3;
      }
      .lh-course-node.is-search-dim {
        opacity: 0.28;
      }
      .lh-course-edge.is-partial {
        stroke-dasharray: 5 3;
      }
      .lh-graph-junction {
        fill: var(--bg-primary, #ffffff);
        stroke: var(--border-strong, #64748b);
        stroke-width: 2;
        cursor: help;
        transition: fill 0.15s ease, stroke 0.15s ease, r 0.15s ease;
      }
      .lh-graph-junction.highlighted {
        fill: var(--brand-primary, #1e4fd6);
        stroke: var(--brand-primary, #1e4fd6);
      }
      .lh-graph-junction.is-partial {
        stroke-dasharray: 2 2;
      }
      .lh-chains-view {
        background: var(--bg-primary, #ffffff);
        border: 1px solid var(--border-color, #dfe3ea);
        border-radius: 10px;
        padding: 10px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .lh-chains-selection-bar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--lh-goal-soft, rgba(30, 79, 214, 0.1));
        border: 1px solid var(--brand-primary, #1e4fd6);
        font-size: 12.5px;
      }
      .lh-chains-selection-actions {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .lh-chain-tree {
        outline: none;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .lh-chain-tree:focus-visible {
        box-shadow: 0 0 0 2px var(--brand-primary, #1e4fd6);
        border-radius: 6px;
      }
      .lh-chain-row {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 8px;
        border-radius: 7px;
        border: 1px solid transparent;
        cursor: pointer;
        font-size: 13px;
        line-height: 1.35;
      }
      .lh-chain-row:hover {
        background: var(--bg-secondary, #f2f4f8);
      }
      .lh-chain-row.is-selected {
        background: var(--lh-goal-soft, rgba(30, 79, 214, 0.08));
      }
      .lh-chain-row.is-focused {
        border-color: var(--brand-primary, #1e4fd6);
        background: var(--lh-goal-soft, rgba(30, 79, 214, 0.12));
      }
      .lh-chain-row[aria-level="2"] {
        padding-left: 24px;
      }
      .lh-chain-row[aria-level="3"] {
        padding-left: 46px;
        font-size: 12.5px;
        color: var(--text-secondary, #525b6e);
      }
      .lh-chain-chapter {
        font-weight: 700;
        background: var(--bg-secondary, #f7f8fa);
      }
      .lh-chain-toggle {
        appearance: none;
        border: 0;
        background: transparent;
        color: var(--text-secondary, #525b6e);
        font-family: inherit;
        font-size: 12px;
        width: 20px;
        height: 20px;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex: 0 0 auto;
      }
      .lh-chain-spacer {
        width: 20px;
        flex: 0 0 auto;
      }
      .lh-chain-title {
        flex: 1 1 auto;
        min-width: 0;
      }
      .lh-chain-meta {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex: 0 0 auto;
        font-size: 11.5px;
        color: var(--text-secondary, #525b6e);
      }
      .lh-chain-badge-partial {
        display: inline-block;
        padding: 1px 6px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 600;
        background: var(--lh-edge-soft, rgba(217, 119, 6, 0.14));
        color: var(--lh-edge, #b45309);
        border: 1px solid var(--lh-edge, #d97706);
      }
      .lh-chain-check {
        flex: 0 0 auto;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  function clampZoom(z) {
    const num = Number(z);
    if (!Number.isFinite(num)) return 1;
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, num));
    return Math.round(clamped * 100) / 100;
  }

  function normalizeSet(val) {
    if (
      val &&
      (val instanceof Set ||
        (typeof val.has === "function" &&
          typeof val.add === "function" &&
          typeof val.delete === "function" &&
          typeof val.clear === "function"))
    ) {
      return val;
    }
    if (Array.isArray(val)) return new Set(val);
    return new Set();
  }

  function ensureGsDefaults(gs) {
    const state = gs && typeof gs === "object" ? gs : {};
    if (state.viewMode !== "chains") state.viewMode = "canvas";
    state.zoom = state.zoom == null ? 1 : clampZoom(state.zoom);
    if (typeof state.searchQuery !== "string") state.searchQuery = "";
    state.expandedChapters = normalizeSet(state.expandedChapters);
    state.expandedDerivations = normalizeSet(state.expandedDerivations);
    state.checkedNodeIds = normalizeSet(state.checkedNodeIds);
    if (typeof state.focusedRowKey !== "string") state.focusedRowKey = "";
    return state;
  }

  function nodeChapterKey(n) {
    if (!n) return "";
    return n.chapterKey || n.chapter || "";
  }

  function wrapSvgLabel(text, maxChars) {
    const s = String(text || "").trim();
    if (s.length <= maxChars) return [s];
    const line1 = s.slice(0, maxChars);
    let line2 = s.slice(maxChars);
    if (line2.length > maxChars) line2 = line2.slice(0, maxChars - 1) + "…";
    return [line1, line2];
  }

  function chapterOrderComparator(ctx) {
    const chapters = (ctx && ctx.course && ctx.course.manifest && ctx.course.manifest.chapters) || [];
    const indexMap = new Map();
    chapters.forEach((ch, idx) => {
      if (ch && ch.key) indexMap.set(ch.key, idx);
    });
    return function getRank(ck) {
      if (!ck) return 999999;
      if (indexMap.has(ck)) return indexMap.get(ck);
      const m = String(ck).match(/(\d+)/);
      if (m) return 10000 + Number(m[1]);
      return 50000;
    };
  }

  function splitBalancedSubRows(arr, maxCols) {
    if (!arr.length) return [];
    if (arr.length <= maxCols) return [arr];
    const numSubRows = Math.ceil(arr.length / maxCols);
    const base = Math.floor(arr.length / numSubRows);
    const rem = arr.length % numSubRows;
    const rows = [];
    let offset = 0;
    for (let r = 0; r < numSubRows; r++) {
      const size = base + (r < rem ? 1 : 0);
      rows.push(arr.slice(offset, offset + size));
      offset += size;
    }
    return rows;
  }

  function getRawHyperedges(courseId, norm) {
    const rawEdges = [];
    let fromCourseHub = null;
    if (courseId && window.CourseHub && typeof window.CourseHub.get === "function") {
      const c = window.CourseHub.get(courseId);
      if (c && c.data && c.data.graph && Array.isArray(c.data.graph.edges)) {
        fromCourseHub = c.data.graph.edges;
      }
    }
    if (fromCourseHub) {
      for (const e of fromCourseHub) {
        if (!e) continue;
        if (Array.isArray(e.premises) && e.conclusion) {
          const premises = Array.from(new Set(e.premises.filter((p) => typeof p === "string" && p && p !== e.conclusion)));
          rawEdges.push({
            premises,
            conclusion: e.conclusion,
            partial: Boolean(e.partial),
            scope: e.scope || "",
            ref: e.ref || e.source || e.reason || ""
          });
        }
      }
      return rawEdges;
    }

    // Fallback: reconstruct from norm.edgeList metadata
    if (norm && Array.isArray(norm.edgeList)) {
      const seenMeta = new Set();
      for (const e of norm.edgeList) {
        const m = e && e.meta;
        if (m && Array.isArray(m.premises) && m.conclusion) {
          const key = `${m.conclusion}|${m.premises.join(",")}`;
          if (seenMeta.has(key)) continue;
          seenMeta.add(key);
          const premises = Array.from(new Set(m.premises.filter((p) => typeof p === "string" && p && p !== m.conclusion)));
          rawEdges.push({
            premises,
            conclusion: m.conclusion,
            partial: Boolean(m.partial),
            scope: m.scope || "",
            ref: m.ref || m.source || m.reason || ""
          });
        }
      }
    }
    return rawEdges;
  }

  function nodeMatchesQuery(n, queryLower, H) {
    if (!queryLower) return true;
    const fields = [
      n.id,
      nodeChapterKey(n),
      n.sectionId,
      n.ref,
      n.source,
      n.labelZh,
      n.labelEn,
      n.title,
      n.titleZh,
      n.titleEn,
      n.summary,
      H.graphNodeTitle(n)
    ];
    for (const f of fields) {
      if (f && String(f).toLowerCase().includes(queryLower)) return true;
    }
    return false;
  }

  function propMatchesQuery(p, queryLower) {
    if (!queryLower) return true;
    const fields = [p.id, p.title, p.statement, p.reasoning];
    for (const f of fields) {
      if (f && String(f).toLowerCase().includes(queryLower)) return true;
    }
    return false;
  }

  function computeBalancedLayout(ctx, visibleNodes, norm) {
    const visibleSet = new Set(visibleNodes.map((n) => n.id));
    const origIndex = new Map();
    visibleNodes.forEach((n, i) => origIndex.set(n.id, i));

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

    const getChRank = chapterOrderComparator(ctx);
    const depths = Array.from(rowsByDepth.keys()).sort((a, b) => a - b);

    const visualRows = [];
    for (const d of depths) {
      const arr = rowsByDepth.get(d).slice();
      arr.sort((a, b) => {
        const ra = getChRank(nodeChapterKey(a));
        const rb = getChRank(nodeChapterKey(b));
        if (ra !== rb) return ra - rb;
        const ca = nodeChapterKey(a);
        const cb = nodeChapterKey(b);
        if (ca !== cb) return ca < cb ? -1 : 1;
        return (origIndex.get(a.id) || 0) - (origIndex.get(b.id) || 0);
      });
      const subRows = splitBalancedSubRows(arr, MAX_COLS_PER_SUBROW);
      subRows.forEach((sub, subIdx) => {
        visualRows.push({ depth: d, subIdx, nodes: sub });
      });
    }

    let maxCols = 1;
    for (const vr of visualRows) {
      if (vr.nodes.length > maxCols) maxCols = vr.nodes.length;
    }

    const svgW = Math.max(360, PAD_X * 2 + maxCols * NODE_W + Math.max(0, maxCols - 1) * COL_GAP);
    const pos = new Map();
    let curY = PAD_Y;
    for (let r = 0; r < visualRows.length; r++) {
      const vr = visualRows[r];
      if (r > 0) {
        const prev = visualRows[r - 1];
        curY += prev.depth === vr.depth ? SUBROW_GAP : DEPTH_GAP;
      }
      const rowW = vr.nodes.length * NODE_W + Math.max(0, vr.nodes.length - 1) * COL_GAP;
      const startX = (svgW - rowW) / 2;
      vr.nodes.forEach((n, colIdx) => {
        pos.set(n.id, {
          x: startX + colIdx * (NODE_W + COL_GAP),
          y: curY,
          depth: vr.depth,
          subRowIdx: vr.subIdx,
          colIdx
        });
      });
      curY += NODE_H;
    }

    const svgH = Math.max(120, curY + PAD_Y);
    return { pos, svgW, svgH, visualRows, depthCache };
  }

  function recallDetails(id, H) {
    const view = H.nodeViews.get(id);
    if (!view) return "";
    const recall = Number.isFinite(view.retrievability) ? `<span class="lh-recall-metric">R<sub>eff</sub> ${Math.round(100 * view.retrievability)}%</span>` : "";
    const notes = H.activeRules.filter(r => (!r.nodeId || r.nodeId === id) && (!r.corruptsNodeIds || r.corruptsNodeIds.includes(id))).map(r =>
      `<span>${H.bi(r.titleZh || r.title || r.id, r.titleEn || "")} ${H.bi(r.counterexampleZh || r.counterexample || "", r.counterexampleEn || "")}</span>`);
    return [recall, ...notes].join(" ");
  }

  function renderInspector(ctx, courseId, norm, gs, hyperedgesByConclusion, H) {
    const { esc, bi, md, getStore, getCitations, chapterDisplayName, deriveStateInfo, graphNodeTitle, graphNodeBiTitle, renderValidatedRefChip } = H;
    const s = getStore();
    const selNode = gs.selectedNodeId ? norm.nodeMap.get(gs.selectedNodeId) : null;
    if (!selNode) {
      return `<p class="lh-hint-text">${bi("点击图中节点查看前置依赖与讲义出处。", "Select a node in the graph to inspect prerequisites and sources.")}</p>`;
    }

    const selState = H.nodeViews.get(selNode.id)?.status ?? s?.deriveState?.(courseId, selNode.id) ?? "unprobed";
    const stInfo = deriveStateInfo(selState);
    const evCount = s && typeof s.listEvidence === "function" ? s.listEvidence({ courseId, nodeRef: selNode.id }).length : 0;
    const prereqs = norm.prereqsByTarget.get(selNode.id) || [];
    const deps = norm.dependentsBySource.get(selNode.id) || [];

    const prereqBtns = prereqs.length
      ? prereqs
          .map((pr) => {
            const target = norm.nodeMap.get(pr.id);
            const tTitle = target ? graphNodeTitle(target) : pr.id;
            const reason =
              pr.meta && (pr.meta.ref || pr.meta.source || pr.meta.reason || pr.meta.proof)
                ? ` · ${pr.meta.ref || pr.meta.source || pr.meta.reason || pr.meta.proof}`
                : "";
            return `<button type="button" class="lh-dep-chip" data-lh-action="select-graph-node" data-lh-node-id="${esc(
              pr.id
            )}">← ${esc(tTitle)}${esc(reason)}${pr.meta?.partial ? ` <span class="lh-chain-badge-partial">${bi("部分推导", "Partial")}</span>` : ""}</button>`;
          })
          .join("")
      : `<span class="lh-hint-text">${bi("基础概念（无前置节点）", "Foundational node (no prerequisites)")}</span>`;

    const depBtns = deps.length
      ? deps
          .map((dp) => {
            const target = norm.nodeMap.get(dp.id);
            const tTitle = target ? graphNodeTitle(target) : dp.id;
            return `<button type="button" class="lh-dep-chip" data-lh-action="select-graph-node" data-lh-node-id="${esc(
              dp.id
            )}">→ ${esc(tTitle)}</button>`;
          })
          .join("")
      : `<span class="lh-hint-text">${bi("暂无下游延伸节点", "No downstream dependents")}</span>`;

    const refParts = [];
    if (selNode.sectionId) refParts.push("Sec " + selNode.sectionId);
    if (selNode.ref) refParts.push(selNode.ref);
    if (selNode.source) refParts.push(selNode.source);
    if (selNode.pdfPage) refParts.push("PDF p." + selNode.pdfPage);
    const refStr = refParts.join(" · ");
    const selCh = nodeChapterKey(selNode);
    const conceptRefHtml = selNode.conceptRef
      ? `<div class="lh-inspector-ref"><strong>${bi("概念引用：", "Concept ref: ")}</strong>${renderValidatedRefChip(
          courseId,
          selNode.conceptRef
        )}</div>`
      : "";

    const hyperedges = hyperedgesByConclusion.get(selNode.id) || [];
    const partialNotes = hyperedges
      .filter((he) => he.partial || he.scope)
      .map(
        (he) =>
          `<div class="lh-inspector-ref"><span class="lh-chain-badge-partial">${bi(
            "部分推导",
            "Partial"
          )}</span> <span>${esc(he.scope || he.ref || "")}</span></div>`
      )
      .join("");

    const cMod = getCitations();
    const nodeCiteRes =
      selNode.id && cMod && typeof cMod.validateRef === "function" ? cMod.validateRef(courseId, selNode.id) : null;
    const jumpCardBtn =
      nodeCiteRes && nodeCiteRes.status === "verified" && nodeCiteRes.target
        ? `<button type="button" class="lh-btn" data-lh-action="jump-cite" data-lh-cite="${esc(
            JSON.stringify(nodeCiteRes.target)
          )}">↗ ${bi("打开讲义卡片", "Open Card")}</button>`
        : "";

    return `
      <div class="lh-inspector-card" data-lh-selected-node="${esc(selNode.id)}">
        <div class="lh-inspector-head">
          <div>
            <h4>${graphNodeBiTitle(selNode)}</h4>
            <div class="lh-inspector-meta">
              ${selCh ? `<span class="lh-chapter-tag">${chapterDisplayName(ctx, selCh)}</span>` : ""}
              ${selNode.kind || selNode.type ? `<span class="lh-kind-pill">${esc(selNode.kind || selNode.type)}</span>` : ""}
              ${selNode.optional ? `<span class="lh-kind-pill">${bi("选学", "Optional")}</span>` : ""}
              <span class="lh-state-pill state-${esc(selState)}" data-lh-state="${esc(selState)}">${bi(
      stInfo.zh,
      stInfo.en
    )} (${evCount})</span>
            </div>
          </div>
        </div>
        ${selNode.summary ? `<div class="lh-inspector-summary">${md(selNode.summary)}</div>` : ""}
        ${refStr ? `<div class="lh-inspector-ref"><strong>${bi("出处依据：", "Source ref: ")}</strong><span>${esc(refStr)}</span></div>` : ""}
        ${conceptRefHtml}
        ${recallDetails(selNode.id, H)}
        ${partialNotes}
        <div class="lh-inspector-group">
          <strong>${bi("直接前置依赖", "Direct Prerequisites")}</strong>
          <div class="lh-dep-list">${prereqBtns}</div>
        </div>
        <div class="lh-inspector-group">
          <strong>${bi("下游延伸概念", "Downstream Dependents")}</strong>
          <div class="lh-dep-list">${depBtns}</div>
        </div>
        <div class="lh-inspector-actions">
          <button type="button" class="lh-btn primary" data-lh-action="teach-graph-node" data-lh-node-id="${esc(
            selNode.id
          )}">${bi("单步推演此节点", "Tutor this node")}</button>
          <button type="button" class="lh-btn" data-lh-action="practice-graph-node" data-lh-node-id="${esc(
            selNode.id
          )}">${bi("针对此节点练习", "Practice this node")}</button>
          ${jumpCardBtn}
        </div>
      </div>
    `;
  }

  function renderCanvasContent(ctx, courseId, norm, visibleNodes, gs, stateById, rawHyperedges, H) {
    const { esc, graphNodeTitle } = H;
    const { pos, svgW, svgH } = computeBalancedLayout(ctx, visibleNodes, norm);

    const zoom = gs.zoom || 1;
    const isNativeZoom = Math.abs(zoom - 1) < 0.001;
    const displayW = isNativeZoom ? svgW : Math.max(120, Math.round(svgW * zoom));
    const displayH = isNativeZoom ? svgH : Math.max(60, Math.round(svgH * zoom));

    const coveredPairs = new Set();
    const normalPaths = [];
    const activePaths = [];
    const normalJunctions = [];
    const activeJunctions = [];

    // Group multi-premise hyperedges targeting each conclusion
    const multiByConc = new Map();
    for (const he of rawHyperedges) {
      if (!he || !Array.isArray(he.premises) || he.premises.length < 2) continue;
      if (!pos.has(he.conclusion)) continue;
      if (!he.premises.every((p) => pos.has(p))) continue;
      if (!multiByConc.has(he.conclusion)) multiByConc.set(he.conclusion, []);
      multiByConc.get(he.conclusion).push(he);
    }

    for (const [concId, list] of multiByConc.entries()) {
      const dst = pos.get(concId);
      const dstCenterX = dst.x + NODE_W / 2;
      const dstTopY = dst.y;
      const count = list.length;
      list.forEach((he, idx) => {
        const offset = count > 1 ? (idx - (count - 1) / 2) * 18 : 0;
        const jx = dstCenterX + offset;
        const jy = dstTopY - 16;
        const isActive = gs.selectedNodeId === concId || he.premises.includes(gs.selectedNodeId);
        const partialCls = he.partial ? "is-partial" : "";
        const activeCls = isActive ? "highlighted" : "";
        const targetArr = isActive ? activePaths : normalPaths;
        const junctionArr = isActive ? activeJunctions : normalJunctions;

        for (const premId of he.premises) {
          coveredPairs.add(`${premId}->${concId}`);
          const src = pos.get(premId);
          const x1 = src.x + NODE_W / 2;
          const y1 = src.y + NODE_H;
          const cy = (y1 + jy) / 2;
          targetArr.push(
            `<path class="lh-course-edge is-premise-branch ${activeCls} ${partialCls}" data-lh-from="${esc(
              premId
            )}" data-lh-to="${esc(concId)}" d="M ${x1} ${y1} C ${x1} ${cy}, ${jx} ${cy}, ${jx} ${jy}" />`
          );
        }

        const tipParts = [`${he.premises.length} 项联合前提`];
        if (he.partial) tipParts.push("部分推导 (Partial)");
        if (he.scope) tipParts.push(he.scope);
        if (he.ref) tipParts.push(he.ref);
        const tipText = tipParts.join(" · ");

        junctionArr.push(
          `<circle class="lh-graph-junction ${activeCls} ${partialCls}" cx="${jx}" cy="${jy}" r="5" tabindex="0" role="button" aria-label="${esc(tipText)}" data-lh-action="graph-inspect-junction" data-lh-tip="${esc(tipText)}" data-lh-conclusion="${esc(
            concId
          )}"><title>${esc(tipText)}</title></circle>`
        );

        const stemEndX = dstCenterX + offset * 0.5;
        targetArr.push(
          `<path class="lh-course-edge is-joint-stem ${activeCls} ${partialCls}" data-lh-to="${esc(
            concId
          )}" d="M ${jx} ${jy} L ${stemEndX} ${dstTopY}" marker-end="url(#${
            isActive ? "lhCourseArrowActive" : "lhCourseArrow"
          })" />`
        );
      });
    }

    for (const e of norm.edgeList) {
      const pairKey = `${e.from}->${e.to}`;
      if (coveredPairs.has(pairKey)) continue;
      const src = pos.get(e.from);
      const dst = pos.get(e.to);
      if (!src || !dst) continue;
      const isActiveEdge = e.from === gs.selectedNodeId || e.to === gs.selectedNodeId;
      const isPartial = Boolean(e.meta && e.meta.partial);
      const x1 = src.x + NODE_W / 2;
      const y1 = src.y + NODE_H;
      const x2 = dst.x + NODE_W / 2;
      const y2 = dst.y;
      const cy = (y1 + y2) / 2;
      const targetArr = isActiveEdge ? activePaths : normalPaths;
      targetArr.push(
        `<path class="lh-course-edge ${isActiveEdge ? "highlighted" : ""} ${
          isPartial ? "is-partial" : ""
        }" d="M ${x1} ${y1} C ${x1} ${cy}, ${x2} ${cy}, ${x2} ${y2}" marker-end="url(#${
          isActiveEdge ? "lhCourseArrowActive" : "lhCourseArrow"
        })" />`
      );
    }

    const q = String(gs.searchQuery || "").trim().toLowerCase();
    const nodesSvg = visibleNodes
      .map((n) => {
        const p = pos.get(n.id);
        const evState = stateById.get(n.id) || "unprobed";
        const selectedCls = n.id === gs.selectedNodeId ? "selected" : "";
        let searchCls = "";
        if (q) {
          searchCls = nodeMatchesQuery(n, q, H) ? "is-search-match" : "is-search-dim";
        }
        const label = graphNodeTitle(n);
        const lines = wrapSvgLabel(label, 12);
        const view = H.nodeViews.get(n.id);
        const cx = p.x + 13, cy = p.y + 13;
        const percent = Math.max(0, Math.min(100, Math.round((view?.retrievability || 0) * 100)));
        const marker = `<circle class="lh-zoom-dot" cx="${cx}" cy="${cy}" r="3" fill="var(--lh-node-color)" />
          ${view ? `<circle class="lh-zoom-detail" cx="${cx}" cy="${cy}" r="6" fill="none" stroke="var(--lh-node-color)" stroke-width="2" pathLength="100" stroke-dasharray="${percent} 100" transform="rotate(-90 ${cx} ${cy})" />` : ""}
          ${H.outerFringe.has(n.id) ? `<rect class="lh-zoom-detail" x="${p.x - 3}" y="${p.y - 3}" width="${NODE_W + 6}" height="${NODE_H + 6}" rx="8" style="fill:none;stroke:var(--brand-primary,#1E4FD6);stroke-dasharray:4 3" />` : ""}`;
        const textY = lines.length === 1 ? p.y + 32 : p.y + 23;
        const tspans = lines
          .map((ln, idx) => `<tspan x="${p.x + NODE_W / 2}" dy="${idx === 0 ? 0 : 15}">${esc(ln)}</tspan>`)
          .join("");
        return `
          <g class="lh-course-node ev-${esc(evState)} ${selectedCls} ${searchCls}" tabindex="0" role="button" aria-label="${esc(
          label
        )}" data-lh-action="select-graph-node" data-lh-node-id="${esc(n.id)}" data-lh-row-y="${p.y}">
            <title>${esc(label)} (${esc(evState)})</title>
            <rect x="${p.x}" y="${p.y}" width="${NODE_W}" height="${NODE_H}" />
            ${marker}
            <text x="${p.x + NODE_W / 2}" y="${textY}" text-anchor="middle">${tspans}</text>
          </g>
        `;
      })
      .join("");

    return `
      <div class="lh-graph-pane">
        <div class="lh-course-svg-wrap" tabindex="0" role="region" aria-label="${defaultEsc(graphLabel("课程图谱，可拖拽平移与双指缩放", "Pannable and pinch-zoomable course graph"))}" data-lh-native-w="${svgW}" data-lh-native-h="${svgH}">
          <svg data-lh-detail="${zoom >= 0.75 ? "high" : "low"}" width="${displayW}" height="${displayH}" viewBox="0 0 ${svgW} ${svgH}" style="width:${displayW}px;height:${displayH}px;max-width:none;" role="group" aria-label="${defaultEsc(graphLabel("课程知识依赖图", "Course knowledge graph"))}">
            <defs>
              <marker id="lhCourseArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong, #64748b)" />
              </marker>
              <marker id="lhCourseArrowActive" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--brand-primary, #1e4fd6)" />
              </marker>
            </defs>
            ${normalPaths.join("")}
            ${normalJunctions.join("")}
            ${activePaths.join("")}
            ${activeJunctions.join("")}
            ${nodesSvg}
          </svg>
        </div>
        <div class="lh-graph-junction-banner" role="status" aria-live="polite" hidden></div>
      </div>
    `;
  }

  function buildChainsRowsHtml(ctx, courseId, norm, visibleNodes, gs, stateById, hyperedgesByConclusion, H) {
    const { esc, bi, chapterDisplayName, deriveStateInfo, graphNodeTitle, renderValidatedRefChip, getStore } = H;
    const s = getStore();
    const q = String(gs.searchQuery || "").trim().toLowerCase();
    const getChRank = chapterOrderComparator(ctx);

    const nodesByCh = new Map();
    for (const n of visibleNodes) {
      if (q && !nodeMatchesQuery(n, q, H)) continue;
      const ck = nodeChapterKey(n) || "_general";
      if (!nodesByCh.has(ck)) nodesByCh.set(ck, []);
      nodesByCh.get(ck).push(n);
    }

    const chapterKeys = Array.from(nodesByCh.keys()).sort((a, b) => {
      if (a === "_general") return 1;
      if (b === "_general") return -1;
      const ra = getChRank(a);
      const rb = getChRank(b);
      if (ra !== rb) return ra - rb;
      return a < b ? -1 : a > b ? 1 : 0;
    });

    const propositions = s && typeof s.listPropositions === "function" ? s.listPropositions({ courseId }) : [];
    const matchingProps = q ? propositions.filter((p) => propMatchesQuery(p, q)) : propositions;

    const rows = [];

    for (const ck of chapterKeys) {
      const chNodes = nodesByCh.get(ck) || [];
      const heldCount = chNodes.filter((n) => stateById.get(n.id) === "held").length;
      const chKey = `ch:${ck}`;
      const isExpanded = q ? true : gs.expandedChapters.has(ck);
      const isFocused = gs.focusedRowKey === chKey;
      const chTitle = ck === "_general" ? bi("通用节点", "General") : chapterDisplayName(ctx, ck);

      rows.push(`
        <div class="lh-chain-row lh-chain-chapter ${isFocused ? "is-focused" : ""}"
             role="treeitem"
             aria-level="1"
             aria-expanded="${isExpanded ? "true" : "false"}"
             data-lh-row-key="${esc(chKey)}"
             data-lh-row-kind="chapter"
             data-lh-chapter="${esc(ck)}"
             data-lh-expandable="true"
             data-lh-expanded="${isExpanded ? "true" : "false"}"
             data-lh-action="chains-toggle-chapter">
          <span class="lh-chain-toggle" aria-hidden="true">${isExpanded ? "▾" : "▸"}</span>
          <span class="lh-chain-title">${chTitle}</span>
          <span class="lh-chain-meta">
            <span>${heldCount}/${chNodes.length} ${bi("已掌握", "solid")}</span>
          </span>
        </div>
      `);

      if (isExpanded) {
        for (const n of chNodes) {
          const st = stateById.get(n.id) || "unprobed";
          const stInfo = deriveStateInfo(st);
          const nodeKey = `node:${ck}:${n.id}`;
          const hyperList = hyperedgesByConclusion.get(n.id) || [];
          const primaryHe = hyperList[0] || null;
          const fallbackPrereqs = (norm.prereqsByTarget.get(n.id) || []).map((p) => p.id);
          const premises = hyperList.length ? [...new Set(hyperList.flatMap(he => he.premises))] : fallbackPrereqs;
          const isPartial = hyperList.some((he) => he.partial);
          const edgeRef = (primaryHe && primaryHe.ref) || n.ref || "";
          const edgeScope = (primaryHe && primaryHe.scope) || "";
          const isExpandable = premises.length > 0 || Boolean(edgeRef);
          const isNodeExpanded = isExpandable && gs.expandedDerivations.has(nodeKey);
          const isChecked = gs.checkedNodeIds.has(n.id);
          const isSelected = gs.selectedNodeId === n.id;
          const isNodeFocused = gs.focusedRowKey === nodeKey;
          const title = graphNodeTitle(n);

          rows.push(`
            <div class="lh-chain-row lh-chain-node ${isSelected ? "is-selected" : ""} ${isNodeFocused ? "is-focused" : ""}"
                 role="treeitem"
                 aria-level="2"
                 aria-selected="${isSelected ? "true" : "false"}"
                 ${isExpandable ? `aria-expanded="${isNodeExpanded ? "true" : "false"}"` : ""}
                 data-lh-row-key="${esc(nodeKey)}"
                 data-lh-parent-key="${esc(chKey)}"
                 data-lh-row-kind="node"
                 data-lh-node-id="${esc(n.id)}"
                 data-lh-expandable="${isExpandable ? "true" : "false"}"
                 data-lh-expanded="${isNodeExpanded ? "true" : "false"}"
                 data-lh-action="chains-select-node">
              ${
                isExpandable
                  ? `<button type="button" class="lh-chain-toggle" aria-label="${esc(
                      isNodeExpanded ? graphLabel("折叠推导前提", "Collapse premises") : graphLabel("展开推导前提", "Expand premises")
                    )}" data-lh-action="chains-toggle-derivation" data-lh-deriv-key="${esc(nodeKey)}">${
                      isNodeExpanded ? "▾" : "▸"
                    }</button>`
                  : `<span class="lh-chain-spacer" aria-hidden="true"></span>`
              }
              <input type="checkbox" class="lh-chain-check" data-lh-action="chains-toggle-check" data-lh-node-id="${esc(
                n.id
              )}" ${isChecked ? "checked" : ""} aria-label="${esc(graphLabel("选择 " + title, "Select " + title))}" />
              <span class="lh-ev-dot state-${esc(st)}" aria-hidden="true"></span>
              <span class="lh-chain-title">${esc(title)}</span>
              <span class="lh-chain-meta">
                ${isPartial ? `<span class="lh-chain-badge-partial">${bi("部分推导", "Partial")}</span>` : ""}
                ${
                  premises.length > 0
                    ? `<span>${premises.length} ${bi("前提", "premises")}</span>`
                    : `<span>${bi("基础定义", "Base")}</span>`
                }
                <span class="lh-state-pill state-${esc(st)}">${bi(stInfo.zh, stInfo.en)}</span>
                ${recallDetails(n.id, H)}
              </span>
            </div>
          `);

          if (isNodeExpanded) {
            for (const premId of premises) {
              const premNode = norm.nodeMap.get(premId);
              const premTitle = premNode ? graphNodeTitle(premNode) : premId;
              const premSt = premNode
                ? stateById.get(premId) ||
                  (s && typeof s.deriveState === "function" ? s.deriveState(courseId, premId) : "unprobed")
                : "unprobed";
              const premStInfo = deriveStateInfo(premSt);
              const premKey = `prem:${ck}:${n.id}:${premId}`;
              const isPremFocused = gs.focusedRowKey === premKey;
              const isPremChecked = gs.checkedNodeIds.has(premId);

              rows.push(`
                <div class="lh-chain-row lh-chain-premise ${isPremFocused ? "is-focused" : ""}"
                     role="treeitem"
                     aria-level="3"
                     data-lh-row-key="${esc(premKey)}"
                     data-lh-parent-key="${esc(nodeKey)}"
                     data-lh-row-kind="premise"
                     data-lh-node-id="${esc(premId)}"
                     data-lh-expandable="false"
                     data-lh-action="chains-select-node">
                  <span class="lh-chain-spacer" aria-hidden="true"></span>
                  <input type="checkbox" class="lh-chain-check" data-lh-action="chains-toggle-check" data-lh-node-id="${esc(
                    premId
                  )}" ${isPremChecked ? "checked" : ""} aria-label="${esc(graphLabel("选择前置 " + premTitle, "Select prerequisite " + premTitle))}" />
                  <span class="lh-ev-dot state-${esc(premSt)}" aria-hidden="true"></span>
                  <span class="lh-chain-title">← ${esc(premTitle)}</span>
                  <span class="lh-chain-meta">
                    ${hyperList.some(he => he.partial && he.premises.includes(premId)) ? `<span class="lh-chain-badge-partial">${bi("部分推导", "Partial")}</span>` : ""}
                    ${recallDetails(premId, H)}
                    <span class="lh-state-pill state-${esc(premSt)}">${bi(premStInfo.zh, premStInfo.en)}</span>
                  </span>
                </div>
              `);
            }

            if (edgeRef || edgeScope) {
              const srcKey = `src:${ck}:${n.id}`;
              const isSrcFocused = gs.focusedRowKey === srcKey;
              const refChip = n.conceptRef ? renderValidatedRefChip(courseId, n.conceptRef) : "";
              rows.push(`
                <div class="lh-chain-row lh-chain-source-row ${isSrcFocused ? "is-focused" : ""}"
                     role="treeitem"
                     aria-level="3"
                     data-lh-row-key="${esc(srcKey)}"
                     data-lh-parent-key="${esc(nodeKey)}"
                     data-lh-row-kind="source"
                     data-lh-expandable="false">
                  <span class="lh-chain-spacer" aria-hidden="true"></span>
                  <span class="lh-chain-title">
                    ${edgeRef ? `<strong>${bi("出处：", "Ref: ")}</strong><span>${esc(edgeRef)}</span>` : ""}
                    ${edgeScope ? `<span class="lh-hint-text"> · ${esc(edgeScope)}</span>` : ""}
                    ${refChip ? ` ${refChip}` : ""}
                  </span>
                </div>
              `);
            }
          }
        }
      }
    }

    // Personal Library folder
    if (matchingProps.length > 0) {
      const pChKey = "ch:personal";
      const isExpanded = q ? true : gs.expandedChapters.has("personal");
      const isFocused = gs.focusedRowKey === pChKey;
      rows.push(`
        <div class="lh-chain-row lh-chain-chapter ${isFocused ? "is-focused" : ""}"
             role="treeitem"
             aria-level="1"
             aria-expanded="${isExpanded ? "true" : "false"}"
             data-lh-row-key="${esc(pChKey)}"
             data-lh-row-kind="chapter"
             data-lh-chapter="personal"
             data-lh-expandable="true"
             data-lh-expanded="${isExpanded ? "true" : "false"}"
             data-lh-action="chains-toggle-chapter">
          <span class="lh-chain-toggle" aria-hidden="true">${isExpanded ? "▾" : "▸"}</span>
          <span class="lh-chain-title">${bi("个人知识命题库", "Personal Library")}</span>
          <span class="lh-chain-meta"><span>${matchingProps.length} ${bi("条命题", "items")}</span></span>
        </div>
      `);

      if (isExpanded) {
        const propById = new Map(propositions.map((p) => [p.id, p]));
        for (const p of matchingProps) {
          const propRowKey = `prop:${p.id}`;
          const checkId = `prop:${p.id}`;
          const propPrems = Array.isArray(p.premises) ? p.premises : [];
          const isExpandable = propPrems.length > 0 || Boolean(p.reasoning);
          const isPropExpanded = isExpandable && gs.expandedDerivations.has(propRowKey);
          const isChecked = gs.checkedNodeIds.has(checkId);
          const isPropFocused = gs.focusedRowKey === propRowKey;

          rows.push(`
            <div class="lh-chain-row lh-chain-node ${isPropFocused ? "is-focused" : ""}"
                 role="treeitem"
                 aria-level="2"
                 ${isExpandable ? `aria-expanded="${isPropExpanded ? "true" : "false"}"` : ""}
                 data-lh-row-key="${esc(propRowKey)}"
                 data-lh-parent-key="ch:personal"
                 data-lh-row-kind="prop"
                 data-lh-node-id="${esc(checkId)}"
                 data-lh-expandable="${isExpandable ? "true" : "false"}"
                 data-lh-expanded="${isPropExpanded ? "true" : "false"}">
              ${
                isExpandable
                  ? `<button type="button" class="lh-chain-toggle" aria-label="${esc(isPropExpanded ? graphLabel("折叠前提", "Collapse premises") : graphLabel("展开前提", "Expand premises"))}" data-lh-action="chains-toggle-derivation" data-lh-deriv-key="${esc(
                      propRowKey
                    )}">${isPropExpanded ? "▾" : "▸"}</button>`
                  : `<span class="lh-chain-spacer" aria-hidden="true"></span>`
              }
              <input type="checkbox" class="lh-chain-check" data-lh-action="chains-toggle-check" data-lh-node-id="${esc(
                checkId
              )}" ${isChecked ? "checked" : ""} aria-label="${esc(graphLabel("选择命题 " + (p.title || p.id), "Select proposition " + (p.title || p.id)))}" />
              <span class="lh-chain-title">${esc(p.title || p.id)}</span>
              <span class="lh-chain-meta">${p.canonicalNodeId && norm.nodeMap.has(p.canonicalNodeId) ? `<button type="button" class="lh-dep-chip" data-lh-action="select-graph-node" data-lh-node-id="${esc(p.canonicalNodeId)}">${esc(p.canonicalRelation)} · ${esc(graphNodeTitle(norm.nodeMap.get(p.canonicalNodeId)))}</button>` : bi("个人命题", "Personal")}</span>
            </div>
          `);

          if (isPropExpanded) {
            for (const pid of propPrems) {
              const target = propById.get(pid);
              const pTitle = target ? target.title || pid : pid;
              const premKey = `prem:personal:${p.id}:${pid}`;
              rows.push(`
                <div class="lh-chain-row lh-chain-premise ${gs.focusedRowKey === premKey ? "is-focused" : ""}"
                     role="treeitem"
                     aria-level="3"
                     data-lh-row-key="${esc(premKey)}"
                     data-lh-parent-key="${esc(propRowKey)}"
                     data-lh-row-kind="source"
                     data-lh-expandable="false">
                  <span class="lh-chain-spacer" aria-hidden="true"></span>
                  <span class="lh-chain-title">← ${esc(pTitle)}</span>
                </div>
              `);
            }
            if (p.reasoning) {
              const rKey = `src:personal:${p.id}`;
              rows.push(`
                <div class="lh-chain-row lh-chain-source-row ${gs.focusedRowKey === rKey ? "is-focused" : ""}"
                     role="treeitem"
                     aria-level="3"
                     data-lh-row-key="${esc(rKey)}"
                     data-lh-parent-key="${esc(propRowKey)}"
                     data-lh-row-kind="source"
                     data-lh-expandable="false">
                  <span class="lh-chain-spacer" aria-hidden="true"></span>
                  <span class="lh-chain-title"><strong>${bi("推理：", "Reasoning: ")}</strong>${esc(p.reasoning)}</span>
                </div>
              `);
            }
          }
        }
      }
    }

    if (!rows.length) {
      return `<p class="lh-hint-text">${bi("没有匹配的推导链条目。", "No matching derivation chains found.")}</p>`;
    }
    return rows.join("");
  }

  function renderChainsContent(ctx, courseId, norm, visibleNodes, gs, stateById, hyperedgesByConclusion, H) {
    const { esc, bi } = H;
    const checkedCount = gs.checkedNodeIds.size;
    const selectionBar =
      checkedCount > 0
        ? `
        <div class="lh-chains-selection-bar" role="region" aria-label="${defaultEsc(graphLabel("已选推演上下文", "Selected study context"))}">
          <span>${bi(`已选 ${checkedCount} 个节点作为推演上下文`, `${checkedCount} node(s) selected as context`)}</span>
          <div class="lh-chains-selection-actions">
            <button type="button" class="lh-btn primary" data-lh-action="chains-teach-checked">${bi(
              "带选中节点发起推演",
              "Tutor Selected"
            )}</button>
            <button type="button" class="lh-btn" data-lh-action="chains-practice-checked">${bi(
              "针对选中节点发起练习",
              "Practice Selected"
            )}</button>
            <button type="button" class="lh-mini-btn" data-lh-action="chains-clear-checked">${bi(
              "清空选择",
              "Clear"
            )}</button>
          </div>
        </div>
      `
        : "";

    const treeRows = buildChainsRowsHtml(ctx, courseId, norm, visibleNodes, gs, stateById, hyperedgesByConclusion, H);

    return `
      <div class="lh-chains-view">
        ${selectionBar}
        <div class="lh-chain-tree" tabindex="0" role="tree" aria-label="${defaultEsc(graphLabel("推导链树视图", "Derivation chains explorer"))}">
          ${treeRows}
        </div>
      </div>
    `;
  }

  function renderCourseGraphSection(ctx, courseId, norm, gs, helpers) {
    ensureStyles();
    const H = resolveHelpers(helpers);
    const { esc, bi, getStore, deriveStateInfo, graphNodeTitle } = H;

    if (!norm) {
      return `
        <section class="lh-skeleton-section">
          <div class="lh-section-header">
            <div>
              <h3>${bi("课程骨架依赖图", "Course Knowledge Skeleton")}</h3>
              <p class="lh-hint-text">${bi(
                "来自课程讲义与定理证明关系的严谨前置图谱。",
                "Authoritative concept & theorem dependency skeleton from course materials."
              )}</p>
            </div>
          </div>
          <div class="lh-empty-state">
            <p>${bi(
              "当前课程暂未配置课程骨架依赖图（CourseHub.data.graph 为空）。你仍可在下方使用「个人知识命题库」与「命题收件箱」。",
              "No course dependency skeleton is configured for this course yet. Personal Propositions and Inbox below remain available."
            )}</p>
          </div>
        </section>
      `;
    }

    const state = ensureGsDefaults(gs);
    const s = getStore();
    const chapters = (ctx && ctx.course && ctx.course.manifest && ctx.course.manifest.chapters) || [];
    const presentChapters = Array.from(new Set(norm.nodes.map((n) => nodeChapterKey(n)).filter(Boolean)));
    const getChRank = chapterOrderComparator(ctx);
    presentChapters.sort((a, b) => {
      const ra = getChRank(a);
      const rb = getChRank(b);
      if (ra !== rb) return ra - rb;
      return a < b ? -1 : a > b ? 1 : 0;
    });

    const chapterPills = [
      `<button type="button" class="lh-filter-pill ${
        !state.chapter ? "active" : ""
      }" data-lh-action="filter-graph-chapter" data-lh-chapter="">${bi("全部章节", "All Chapters")} (${
        norm.nodes.length
      })</button>`,
      ...presentChapters.map((ck) => {
        const ch = chapters.find((c) => c.key === ck);
        const label = ch ? graphLabel(ch.navZh || ck, ch.navEn) : ck;
        const cnt = norm.nodes.filter((n) => nodeChapterKey(n) === ck).length;
        return `<button type="button" class="lh-filter-pill ${
          state.chapter === ck ? "active" : ""
        }" data-lh-action="filter-graph-chapter" data-lh-chapter="${esc(ck)}">${esc(label)} (${cnt})</button>`;
      })
    ].join("");

    const chapterSelectHtml =
      presentChapters.length > 7
        ? `<select id="lhGraphChapterSelect" class="lh-select lh-graph-ch-select" aria-label="${defaultEsc(graphLabel("按章节跳转", "Filter by chapter"))}">
            <option value="" ${!state.chapter ? "selected" : ""}>${esc(graphLabel("全部章节", "All chapters"))} (${norm.nodes.length})</option>
            ${presentChapters
              .map((ck) => {
                const ch = chapters.find((c) => c.key === ck);
                const label = ch ? graphLabel(ch.navZh || ck, ch.navEn) : ck;
                const cnt = norm.nodes.filter((n) => nodeChapterKey(n) === ck).length;
                return `<option value="${esc(ck)}" ${state.chapter === ck ? "selected" : ""}>${esc(
                  label
                )} (${cnt})</option>`;
              })
              .join("")}
          </select>`
        : "";

    const visibleNodes = state.chapter
      ? norm.nodes.filter((n) => nodeChapterKey(n) === state.chapter)
      : norm.nodes;
    const visibleSet = new Set(visibleNodes.map((n) => n.id));
    if (!state.selectedNodeId || !visibleSet.has(state.selectedNodeId)) {
      state.selectedNodeId = visibleNodes[0] ? visibleNodes[0].id : "";
    }

    const rawHyperedges = getRawHyperedges(courseId, norm);
    const stateById = new Map();
    H.nodeViews = new Map();
    H.outerFringe = new Set();
    H.activeRules = [];
    const overlay = s?.getOverlay?.(courseId);
    const model = LH.learnerModel;
    if (overlay && model?.deriveViewState) {
      const raw = { nodes: norm.nodes, edges: rawHyperedges };
      const graph = model.buildSurmiseGraph?.(raw) || raw;
      const known = new Set();
      const now = Date.now();
      for (const n of norm.nodes) {
        const view = model.deriveViewState(overlay, courseId, n.id, graph, now);
        if (!view) continue;
        const status = view.status || view.state || view;
        H.nodeViews.set(n.id, typeof view === "string" ? { status } : view);
        stateById.set(n.id, status);
        if (status === "held") known.add(n.id);
      }
      H.outerFringe = new Set(model.computeFringes?.(graph, known)?.outer || []);
      const catalog = window.CourseHub?.get?.(courseId)?.data?.misconceptions || [];
      H.activeRules = Object.entries(overlay.malRules || {}).flatMap(([id, rule]) => {
        const definition = catalog.find(r => r.id === id) || { ...rule, id };
        return (model.effectiveActivation?.(rule, now) ?? rule.activation) >= (definition.kappa ?? 0.25) ? [definition] : [];
      });
    }
    for (const n of visibleNodes) {
      if (!stateById.has(n.id)) stateById.set(n.id, s?.deriveState?.(courseId, n.id) || "unprobed");
    }
    const hyperedgesByConclusion = new Map();
    const chains = LH.knowledge?.simplifyChains?.(rawHyperedges) || rawHyperedges;
    for (const he of chains) {
      if (!hyperedgesByConclusion.has(he.conclusion)) hyperedgesByConclusion.set(he.conclusion, []);
      hyperedgesByConclusion.get(he.conclusion).push(he);
    }

    const q = String(state.searchQuery || "").trim().toLowerCase();
    const matchCount = q ? visibleNodes.filter((n) => nodeMatchesQuery(n, q, H)).length : visibleNodes.length;
    const countLabel = q ? `${matchCount} / ${visibleNodes.length}` : `${visibleNodes.length}`;

    const isChains = state.viewMode === "chains";
    const zoomPct = Math.round((state.zoom || 1) * 100);

    const outlineHtml =
      !isChains && state.showOutline
        ? `<div class="lh-graph-outline">
            <ul class="lh-outline-list">
              ${visibleNodes
                .map((n) => {
                  const st = stateById.get(n.id) || "unprobed";
                  const stInfo = deriveStateInfo(st);
                  return `<li>
                    <button type="button" class="lh-outline-btn ${
                      n.id === state.selectedNodeId ? "active" : ""
                    }" data-lh-action="select-graph-node" data-lh-node-id="${esc(n.id)}">
                      <span class="lh-ev-dot state-${esc(st)}" aria-hidden="true"></span>
                      <span>${esc(graphNodeTitle(n))}</span>
                      <span class="lh-state-pill state-${esc(st)}">${bi(stInfo.zh, stInfo.en)}</span>
                    </button>
                  </li>`;
                })
                .join("")}
            </ul>
          </div>`
        : "";

    const mainGraphPane = isChains
      ? renderChainsContent(ctx, courseId, norm, visibleNodes, state, stateById, hyperedgesByConclusion, H)
      : renderCanvasContent(ctx, courseId, norm, visibleNodes, state, stateById, rawHyperedges, H);

    const inspectorHtml = renderInspector(ctx, courseId, norm, state, hyperedgesByConclusion, H);

    return `
      <section class="lh-skeleton-section" data-lh-graph-mode="${isChains ? "chains" : "canvas"}">
        <div class="lh-section-header">
          <div>
            <h3>${bi("课程骨架依赖图", "Course Knowledge Skeleton")}</h3>
            <p class="lh-hint-text">${bi(
              "依据讲义与证明依赖构建的有向层次图；节点颜色由你的实时学习证据状态决定。",
              "Directed prerequisite hierarchy from course materials; node colors reflect your evidence state."
            )}</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="lh-btn" data-lh-action="toggle-graph-outline" aria-expanded="${state.showOutline && !isChains}" ${isChains ? "hidden" : ""}>${
              state.showOutline ? bi("收起节点清单", "Hide Node List") : bi("键盘/列表视图", "Accessible Node List")
            }</button>
          </div>
        </div>

        <div class="lh-graph-toolbar" role="toolbar" aria-label="${defaultEsc(graphLabel("图谱视图与缩放控制", "Graph view and zoom controls"))}">
          <div class="lh-graph-view-switch" role="group" aria-label="${defaultEsc(graphLabel("图谱视图模式", "Graph view"))}">
            <button type="button" class="lh-view-tab ${
              !isChains ? "active" : ""
            }" aria-pressed="${!isChains}" data-lh-action="graph-view-mode" data-lh-mode="canvas">${bi("画布图谱", "Canvas")}</button>
            <button type="button" class="lh-view-tab ${
              isChains ? "active" : ""
            }" aria-pressed="${isChains}" data-lh-action="graph-view-mode" data-lh-mode="chains">${bi("推导链视图", "Chains")}</button>
          </div>

          <div class="lh-graph-search-wrap">
            <input id="lhGraphSearchInput" class="lh-graph-search-input" type="search" value="${esc(
              state.searchQuery
            )}" placeholder="${esc(graphLabel("搜索概念、定理或编号…", "Search concepts, theorems or IDs…"))}" aria-label="${defaultEsc(graphLabel("搜索图谱节点", "Search graph nodes"))}" />
            <span id="lhGraphSearchCount" class="lh-graph-search-count">${esc(countLabel)}</span>
            ${
              state.searchQuery
                ? `<button type="button" class="lh-mini-btn" data-lh-action="graph-clear-search" aria-label="${defaultEsc(graphLabel("清除搜索", "Clear search"))}">✕</button>`
                : ""
            }
          </div>

          ${
            !isChains
              ? `<div class="lh-graph-zoom-controls" role="group" aria-label="${defaultEsc(graphLabel("画布缩放控制", "Canvas zoom controls"))}">
                  <button type="button" class="lh-mini-btn" data-lh-action="graph-zoom-out" aria-label="${esc(graphLabel("缩小", "Zoom out"))}">−</button>
                  <button type="button" class="lh-mini-btn" data-lh-action="graph-zoom-reset" title="${esc(
                    graphLabel("重置 100%", "Reset to 100%")
                  )}">${zoomPct}%</button>
                  <button type="button" class="lh-mini-btn" data-lh-action="graph-zoom-in" aria-label="${esc(graphLabel("放大", "Zoom in"))}">+</button>
                  <button type="button" class="lh-mini-btn" data-lh-action="graph-zoom-fit" title="${esc(
                    graphLabel("适应容器宽度", "Fit canvas width")
                  )}">${bi("适应窗口", "Fit")}</button>
                </div>`
              : ""
          }
        </div>

        <div class="lh-filter-row lh-filter-row-scroll">${chapterSelectHtml}${chapterPills}</div>
        <div class="lh-graph-legend">
          <span class="lh-graph-legend-item"><span class="lh-swatch" style="background:var(--lh-held);"></span>${bi(
            "已掌握",
            "Solid"
          )}</span>
          <span class="lh-graph-legend-item"><span class="lh-swatch" style="background:var(--lh-edge);"></span>${bi(
            "理解边界",
            "Frontier"
          )}</span>
          <span class="lh-graph-legend-item"><span class="lh-swatch" style="background:var(--lh-repair);"></span>${bi(
            "待修补",
            "Needs repair"
          )}</span>
          <span class="lh-graph-legend-item"><span class="lh-swatch" style="background:var(--text-muted);"></span>${bi(
            "未探测",
            "Unprobed"
          )}</span>
        </div>
        ${outlineHtml}
        <div class="lh-graph-layout">
          ${mainGraphPane}
          <aside class="lh-graph-inspector" aria-label="${defaultEsc(graphLabel("节点详情", "Node details"))}">
            ${inspectorHtml}
          </aside>
        </div>
      </section>
    `;
  }

  function applyCanvasSearchSpotlight(mainEl, norm, gs, H) {
    const q = String((gs && gs.searchQuery) || "").trim().toLowerCase();
    const nodes = mainEl.querySelectorAll(".lh-course-node");
    let matched = 0;
    nodes.forEach((el) => {
      const id = el.getAttribute("data-lh-node-id") || "";
      const n = norm && norm.nodeMap ? norm.nodeMap.get(id) : null;
      if (!q) {
        el.classList.remove("is-search-match", "is-search-dim");
        matched++;
      } else {
        const hit = n ? nodeMatchesQuery(n, q, H) : (el.textContent || "").toLowerCase().includes(q);
        el.classList.toggle("is-search-match", hit);
        el.classList.toggle("is-search-dim", !hit);
        if (hit) matched++;
      }
    });
    const countEl = mainEl.querySelector("#lhGraphSearchCount");
    if (countEl) {
      countEl.textContent = q ? `${matched} / ${nodes.length}` : `${nodes.length}`;
    }
  }

  function getCourseGraphNorm(courseId) {
    if (!courseId || !window.CourseHub || typeof window.CourseHub.get !== "function") return null;
    const c = window.CourseHub.get(courseId);
    const g = c && c.data && c.data.graph;
    if (!g || !Array.isArray(g.nodes) || !g.nodes.length) return null;
    const nodes = g.nodes.filter((n) => n && n.id);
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
    if (Array.isArray(g.edges)) {
      for (const e of g.edges) {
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

  function applySvgZoomDom(wrap, zoom) {
    const svg = wrap && wrap.querySelector("svg");
    if (!svg) return;
    const nativeW = Number(wrap.getAttribute("data-lh-native-w")) || Number(svg.getAttribute("width")) || 360;
    const nativeH = Number(wrap.getAttribute("data-lh-native-h")) || Number(svg.getAttribute("height")) || 240;
    const isNative = Math.abs(zoom - 1) < 0.001;
    const displayW = isNative ? nativeW : Math.max(120, Math.round(nativeW * zoom));
    const displayH = isNative ? nativeH : Math.max(60, Math.round(nativeH * zoom));
    svg.setAttribute("data-lh-detail", zoom >= 0.75 ? "high" : "low");
    svg.setAttribute("width", String(displayW));
    svg.setAttribute("height", String(displayH));
    svg.style.width = `${displayW}px`;
    svg.style.height = `${displayH}px`;
    svg.style.maxWidth = "none";
    const section = wrap.closest(".lh-skeleton-section");
    const resetBtn = section && section.querySelector('[data-lh-action="graph-zoom-reset"]');
    if (resetBtn) {
      resetBtn.textContent = `${Math.round(zoom * 100)}%`;
    }
  }

  function bindCanvasInteractions(wrap, stateEnv) {
    wrap.__lhStateEnv = stateEnv;
    if (wrap.__lhCanvasBound) return;
    wrap.__lhCanvasBound = true;

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    wrap.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest(".lh-course-node, button, a, input, select")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      origLeft = wrap.scrollLeft;
      origTop = wrap.scrollTop;
      wrap.classList.add("is-panning");
    });

    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      wrap.classList.remove("is-panning");
    };

    wrap.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      wrap.scrollLeft = origLeft - (e.clientX - startX);
      wrap.scrollTop = origTop - (e.clientY - startY);
    });
    wrap.addEventListener("mouseup", stopDrag);
    wrap.addEventListener("mouseleave", stopDrag);

    wrap.addEventListener(
      "wheel",
      (e) => {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) return;
        e.preventDefault();
        const env = wrap.__lhStateEnv;
        if (!env || !env.gs) return;
        const rect = wrap.getBoundingClientRect ? wrap.getBoundingClientRect() : { left: 0, top: 0 };
        const offsetX = (e.clientX || 0) - rect.left;
        const offsetY = (e.clientY || 0) - rect.top;
        const oldZoom = env.gs.zoom || 1;
        const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
        const newZoom = clampZoom(oldZoom * factor);
        if (newZoom === oldZoom) return;

        const contentX = (wrap.scrollLeft + offsetX) / oldZoom;
        const contentY = (wrap.scrollTop + offsetY) / oldZoom;
        env.gs.zoom = newZoom;
        applySvgZoomDom(wrap, newZoom);
        wrap.scrollLeft = Math.max(0, contentX * newZoom - offsetX);
        wrap.scrollTop = Math.max(0, contentY * newZoom - offsetY);
      },
      { passive: false }
    );

    // Touch pan (1-finger drag) & pinch-to-zoom (2-finger gesture)
    let touchMode = "none"; // "none" | "pan" | "pinch"
    let touchStartX = 0;
    let touchStartY = 0;
    let touchOrigLeft = 0;
    let touchOrigTop = 0;
    let touchMoved = false;
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    let pinchContentX = 0;
    let pinchContentY = 0;
    let suppressClickUntil = 0;

    function touchPairMetrics(t1, t2) {
      const rect = wrap.getBoundingClientRect ? wrap.getBoundingClientRect() : { left: 0, top: 0 };
      const dx = (t2.clientX || 0) - (t1.clientX || 0);
      const dy = (t2.clientY || 0) - (t1.clientY || 0);
      const dist = Math.hypot(dx, dy);
      const midX = ((t1.clientX || 0) + (t2.clientX || 0)) / 2 - rect.left;
      const midY = ((t1.clientY || 0) + (t2.clientY || 0)) / 2 - rect.top;
      return { dist, midX, midY };
    }

    function beginPinch(t1, t2) {
      const env = wrap.__lhStateEnv;
      const curZoom = (env && env.gs && env.gs.zoom) || 1;
      const m = touchPairMetrics(t1, t2);
      touchMode = "pinch";
      touchMoved = true;
      pinchStartDist = Math.max(1, m.dist);
      pinchStartZoom = curZoom;
      pinchContentX = (wrap.scrollLeft + m.midX) / curZoom;
      pinchContentY = (wrap.scrollTop + m.midY) / curZoom;
      wrap.classList.add("is-panning");
    }

    wrap.addEventListener(
      "touchstart",
      (e) => {
        const touches = e.touches;
        if (!touches || !touches.length) return;
        if (touches.length === 1) {
          const t = touches[0];
          // A new tap after a pan or pinch is a separate activation.
          suppressClickUntil = 0;
          touchMode = "pan";
          touchStartX = t.clientX || 0;
          touchStartY = t.clientY || 0;
          touchOrigLeft = wrap.scrollLeft;
          touchOrigTop = wrap.scrollTop;
          touchMoved = false;
        } else if (touches.length >= 2) {
          if (e.cancelable !== false && typeof e.preventDefault === "function") e.preventDefault();
          beginPinch(touches[0], touches[1]);
        }
      },
      { passive: false }
    );

    wrap.addEventListener(
      "touchmove",
      (e) => {
        const touches = e.touches;
        if (!touches || !touches.length) return;
        if (touches.length >= 2) {
          if (e.cancelable !== false && typeof e.preventDefault === "function") e.preventDefault();
          const env = wrap.__lhStateEnv;
          if (!env || !env.gs) return;
          if (touchMode !== "pinch") {
            beginPinch(touches[0], touches[1]);
            return;
          }
          const m = touchPairMetrics(touches[0], touches[1]);
          const scale = m.dist / Math.max(1, pinchStartDist);
          const newZoom = clampZoom(pinchStartZoom * scale);
          env.gs.zoom = newZoom;
          applySvgZoomDom(wrap, newZoom);
          wrap.scrollLeft = Math.max(0, pinchContentX * newZoom - m.midX);
          wrap.scrollTop = Math.max(0, pinchContentY * newZoom - m.midY);
          return;
        }
        if (touchMode === "pan" && touches.length === 1) {
          const t = touches[0];
          const dx = (t.clientX || 0) - touchStartX;
          const dy = (t.clientY || 0) - touchStartY;
          if (!touchMoved && Math.hypot(dx, dy) > 6) {
            touchMoved = true;
            wrap.classList.add("is-panning");
          }
          if (touchMoved) {
            if (e.cancelable !== false && typeof e.preventDefault === "function") e.preventDefault();
            wrap.scrollLeft = touchOrigLeft - dx;
            wrap.scrollTop = touchOrigTop - dy;
          }
        }
      },
      { passive: false }
    );

    const endTouch = (e) => {
      const remaining = (e && e.touches) || [];
      if (touchMoved || touchMode === "pinch") {
        suppressClickUntil = Date.now() + 320;
      }
      if (remaining.length === 1) {
        const t = remaining[0];
        touchMode = "pan";
        touchStartX = t.clientX || 0;
        touchStartY = t.clientY || 0;
        touchOrigLeft = wrap.scrollLeft;
        touchOrigTop = wrap.scrollTop;
        touchMoved = true;
      } else if (remaining.length === 0) {
        touchMode = "none";
        touchMoved = false;
        wrap.classList.remove("is-panning");
      }
    };

    wrap.addEventListener("touchend", endTouch, { passive: true });
    wrap.addEventListener("touchcancel", endTouch, { passive: true });
    wrap.addEventListener(
      "click",
      (e) => {
        if (e.detail > 0 && Date.now() < suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );
  }

  function bindChainsTreeInteractions(treeEl, stateEnv) {
    treeEl.__lhStateEnv = stateEnv;
    if (treeEl.__lhTreeBound) return;
    treeEl.__lhTreeBound = true;

    treeEl.addEventListener("keydown", (e) => {
      if (e.target !== treeEl || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
      const env = treeEl.__lhStateEnv;
      if (!env || !env.gs) return;
      const { gs, helpers } = env;
      const rows = Array.from(treeEl.querySelectorAll(".lh-chain-row"));
      if (!rows.length) return;

      const curKey = gs.focusedRowKey;
      const curIdx = rows.findIndex((r) => r.getAttribute("data-lh-row-key") === curKey);
      const activeIdx = curIdx < 0 ? 0 : curIdx;
      const curRow = rows[activeIdx];

      const key = e.key;
      function focusRow(row) {
        const nodeId = row.getAttribute("data-lh-node-id") || "";
        gs.focusedRowKey = row.getAttribute("data-lh-row-key") || "";
        treeEl.setAttribute("aria-activedescendant", row.id);
        rows.forEach(item => item.classList.toggle("is-focused", item === row));
        if (nodeId && !nodeId.startsWith("prop:") && nodeId !== gs.selectedNodeId) {
          gs.selectedNodeId = nodeId;
          gs._restoreTreeFocus = true;
          helpers.refresh();
        } else row.scrollIntoView?.({ block: "nearest" });
      }

      if (["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) {
        e.preventDefault();
        const index = key === "Home" ? 0 : key === "End" ? rows.length - 1 :
          Math.max(0, Math.min(rows.length - 1, curIdx + (key === "ArrowUp" ? -1 : 1)));
        focusRow(rows[index]);
        return;
      }

      if (key === "ArrowRight") {
        e.preventDefault();
        const expandable = curRow.getAttribute("data-lh-expandable") === "true";
        const expanded = curRow.getAttribute("data-lh-expanded") === "true";
        const kind = curRow.getAttribute("data-lh-row-kind") || "";
        if (!expandable) return;
        if (!expanded) {
          if (kind === "chapter") {
            const ck = curRow.getAttribute("data-lh-chapter") || "";
            if (ck) gs.expandedChapters.add(ck);
          } else {
            gs.expandedDerivations.add(curRow.getAttribute("data-lh-row-key") || "");
          }
          gs.focusedRowKey = curRow.getAttribute("data-lh-row-key") || "";
          gs._restoreTreeFocus = true;
          helpers.refresh();
        } else if (activeIdx + 1 < rows.length) {
          const child = rows[activeIdx + 1];
          if (child.getAttribute("data-lh-parent-key") === (curRow.getAttribute("data-lh-row-key") || "")) {
            focusRow(child);
          }
        }
        return;
      }

      if (key === "ArrowLeft") {
        e.preventDefault();
        const expandable = curRow.getAttribute("data-lh-expandable") === "true";
        const expanded = curRow.getAttribute("data-lh-expanded") === "true";
        const kind = curRow.getAttribute("data-lh-row-kind") || "";
        if (expandable && expanded) {
          if (kind === "chapter") {
            const ck = curRow.getAttribute("data-lh-chapter") || "";
            if (ck) gs.expandedChapters.delete(ck);
          } else {
            gs.expandedDerivations.delete(curRow.getAttribute("data-lh-row-key") || "");
          }
          gs.focusedRowKey = curRow.getAttribute("data-lh-row-key") || "";
          gs._restoreTreeFocus = true;
          helpers.refresh();
        } else {
          const parentKey = curRow.getAttribute("data-lh-parent-key") || "";
          if (parentKey) {
            const parentRow = rows.find((r) => r.getAttribute("data-lh-row-key") === parentKey);
            if (parentRow) {
              focusRow(parentRow);
            }
          }
        }
        return;
      }

      if (key === " " || key === "Spacebar") {
        if (e.target && typeof e.target.matches === "function" && e.target.matches("input, button")) {
          return;
        }
        e.preventDefault();
        const nodeId = curRow.getAttribute("data-lh-node-id") || "";
        if (!nodeId) return;
        if (gs.checkedNodeIds.has(nodeId)) gs.checkedNodeIds.delete(nodeId);
        else gs.checkedNodeIds.add(nodeId);
        gs._restoreTreeFocus = true;
        helpers.refresh();
        return;
      }

      if (key === "Enter") {
        const kind = curRow.getAttribute("data-lh-row-kind") || "";
        if (kind === "chapter") {
          e.preventDefault();
          const ck = curRow.getAttribute("data-lh-chapter") || "";
          if (ck) {
            if (gs.expandedChapters.has(ck)) gs.expandedChapters.delete(ck);
            else gs.expandedChapters.add(ck);
            gs._restoreTreeFocus = true;
            helpers.refresh();
          }
        } else {
          const nodeId = curRow.getAttribute("data-lh-node-id") || "";
          if (nodeId && !nodeId.startsWith("prop:")) {
            e.preventDefault();
            gs.selectedNodeId = nodeId;
            gs._restoreTreeFocus = true;
            helpers.refresh();
          }
        }
      }
    });
  }

  function bindSearchInteractions(searchEl, stateEnv) {
    searchEl.__lhStateEnv = stateEnv;
    if (searchEl.__lhSearchBound) return;
    searchEl.__lhSearchBound = true;

    const applySearchValue = (isComposing) => {
      const env = searchEl.__lhStateEnv;
      if (!env || !env.gs) return;
      const { gs, mainEl, courseId, helpers } = env;
      gs.searchQuery = searchEl.value || "";
      if (gs.viewMode === "chains") {
        if (isComposing) return;
        const selStart = searchEl.selectionStart;
        const selEnd = searchEl.selectionEnd;
        gs._restoreSearchFocus = { start: selStart, end: selEnd };
        helpers.refresh();
      } else {
        const norm = env.norm || getCourseGraphNorm(courseId);
        applyCanvasSearchSpotlight(mainEl, norm, gs, helpers);
      }
    };

    searchEl.addEventListener("input", (e) => {
      applySearchValue(Boolean(e && e.isComposing));
    });
    searchEl.addEventListener("compositionend", () => {
      applySearchValue(false);
    });

    searchEl.addEventListener("keydown", (e) => {
      const env = searchEl.__lhStateEnv;
      if (!env || !env.gs) return;
      const { gs, mainEl, helpers } = env;
      if (e.key === "ArrowDown" && gs.viewMode === "chains") {
        e.preventDefault();
        const treeEl = mainEl.querySelector(".lh-chain-tree");
        if (!treeEl) return;
        const firstRow = treeEl.querySelector(".lh-chain-row");
        if (firstRow) {
          const firstKey = firstRow.getAttribute("data-lh-row-key") || "";
          const firstNodeId = firstRow.getAttribute("data-lh-node-id") || "";
          gs.focusedRowKey = firstKey;
          treeEl.querySelectorAll(".lh-chain-row").forEach((r) => r.classList.toggle("is-focused", r === firstRow));
          if (firstNodeId && !firstNodeId.startsWith("prop:") && firstNodeId !== gs.selectedNodeId) {
            gs.selectedNodeId = firstNodeId;
            gs._restoreTreeFocus = true;
            helpers.refresh();
            return;
          }
        }
        treeEl.focus();
      } else if (e.key === "Enter" && gs.viewMode !== "chains") {
        const firstMatch = mainEl.querySelector(".lh-course-node.is-search-match");
        if (firstMatch) {
          e.preventDefault();
          const nid = firstMatch.getAttribute("data-lh-node-id") || "";
          if (nid) {
            gs.selectedNodeId = nid;
            helpers.refresh();
          }
        }
      }
    });
  }

  window.addEventListener?.("coursehub:languagechange", () => {
    document.querySelector(".lh-skeleton-section")?.__lhLanguageUpdate?.();
  });

  function afterRender(ctx, mainEl, gs, helpers) {
    if (!mainEl) return;
    const H = resolveHelpers(helpers);
    const state = ensureGsDefaults(gs);
    const courseId = (ctx && ctx.courseId) || (mainEl.querySelector(".lh-graph-page") && mainEl.querySelector(".lh-graph-page").getAttribute("data-lh-course")) || "";
    const norm = getCourseGraphNorm(courseId);
    const env = { ctx, mainEl, courseId, gs: state, helpers: H, norm };

    const section = mainEl.querySelector(".lh-skeleton-section");
    if (section) section.__lhLanguageUpdate = () => {
      section.outerHTML = renderCourseGraphSection(ctx, courseId, norm, state, helpers);
      afterRender(ctx, mainEl, state, helpers);
    };
    const wrap = mainEl.querySelector(".lh-course-svg-wrap");
    if (wrap) {
      bindCanvasInteractions(wrap, env);
    }

    const searchEl = mainEl.querySelector("#lhGraphSearchInput");
    if (searchEl) {
      bindSearchInteractions(searchEl, env);
    }

    const chSel = mainEl.querySelector("#lhGraphChapterSelect");
    if (chSel) {
      chSel.__lhStateEnv = env;
      if (!chSel.__lhBound) {
        chSel.__lhBound = true;
        chSel.addEventListener("change", () => {
          const curEnv = chSel.__lhStateEnv;
          if (!curEnv || !curEnv.gs) return;
          curEnv.gs.chapter = chSel.value || "";
          curEnv.gs.selectedNodeId = "";
          curEnv.helpers.refresh();
        });
      }
    }

    const treeEl = mainEl.querySelector(".lh-chain-tree");
    if (treeEl) {
      const rows = [...treeEl.querySelectorAll(".lh-chain-row")];
      rows.forEach((row, i) => { row.id = `lhChainRow-${i}`; });
      const active = rows.find(row => row.getAttribute("data-lh-row-key") === state.focusedRowKey);
      if (active) treeEl.setAttribute("aria-activedescendant", active.id);
      bindChainsTreeInteractions(treeEl, env);
      if (state._restoreTreeFocus) {
        state._restoreTreeFocus = false;
        try {
          treeEl.focus({ preventScroll: true });
        } catch (_) {
          treeEl.focus();
        }
        const focused = treeEl.querySelector(".lh-chain-row.is-focused");
        if (focused && typeof focused.scrollIntoView === "function") {
          focused.scrollIntoView({ block: "nearest" });
        }
      }
    }

    if (state._restoreSearchFocus && searchEl) {
      const pos = state._restoreSearchFocus;
      state._restoreSearchFocus = null;
      searchEl.focus();
      if (typeof searchEl.setSelectionRange === "function" && pos && pos.start != null) {
        try {
          searchEl.setSelectionRange(pos.start, pos.end);
        } catch (_) {
          /* ignore */
        }
      }
    }
  }

  async function launchCheckedContext(isPractice, courseId, gs, H) {
    const ag = LH.agent;
    if (!ag) return false;
    if (LH.ui && typeof LH.ui.ensureStore === "function") {
      await LH.ui.ensureStore();
    }
    const s = H.getStore();
    const norm = getCourseGraphNorm(courseId);
    const props = s && typeof s.listPropositions === "function" ? s.listPropositions({ courseId }) : [];
    const propMap = new Map(props.map((p) => [p.id, p]));

    const items = [];
    for (const id of gs.checkedNodeIds) {
      if (id.startsWith("prop:")) {
        const pid = id.slice(5);
        const p = propMap.get(pid);
        if (p) {
          items.push({
            id: p.id,
            kind: "proposition",
            chapterKey: null,
            title: p.title || p.id,
            ref: p.reasoning || "",
            summary: p.statement || ""
          });
        }
      } else if (norm && norm.nodeMap.has(id)) {
        const n = norm.nodeMap.get(id);
        items.push({
          id: n.id,
          kind: n.kind || n.type || "concept",
          chapterKey: nodeChapterKey(n) || null,
          title: H.graphNodeTitle(n),
          ref: [n.sectionId ? "Sec " + n.sectionId : "", n.ref || "", n.source || ""].filter(Boolean).join(" · "),
          summary: n.summary || ""
        });
      }
    }

    if (!items.length) return true;

    const chapters = Array.from(new Set(items.map((x) => x.chapterKey).filter(Boolean)));
    const chapterKey = chapters.length === 1 ? chapters[0] : null;
    const goal =
      items.length === 1
        ? isPractice
          ? `${items[0].title} · 针对性提取练习`
          : items[0].title
        : isPractice
        ? `${items[0].title} 等 ${items.length} 个节点 · 联合提取练习`
        : `${items[0].title} 等 ${items.length} 个节点推演`;

    const anchor = {
      id: items.map((x) => x.id).join("|"),
      kind: items.length === 1 ? items[0].kind : "chain_context",
      courseId,
      chapterKey,
      title: items.map((x) => x.title).join(" + "),
      nodeIds: items.map((x) => x.id),
      refs: items.map((x) => ({ id: x.id, title: x.title, ref: x.ref })),
      visibleText: items
        .map((x) => `- ${x.title}${x.ref ? " [" + x.ref + "]" : ""}${x.summary ? ": " + x.summary : ""}`)
        .join("\n")
    };

    const fn = isPractice ? ag.startPractice : ag.startTeach;
    if (typeof fn !== "function") return true;
    const chat = await fn({
      courseId,
      chapterKey,
      goal,
      anchor
    });
    if (chat && chat.id) {
      if (isPractice) {
        if (H.selectPracticeChat) {
          H.selectPracticeChat(courseId, chat.id);
        } else if (LH.ui && typeof LH.ui.selectPracticeChat === "function") {
          LH.ui.selectPracticeChat(courseId, chat.id);
        }
      } else if (H.selectChat) {
        H.selectChat(courseId, chat.id);
      } else if (LH.ui && typeof LH.ui.selectChat === "function") {
        LH.ui.selectChat(courseId, chat.id);
      }
    }
    const targetView = isPractice ? "harness-practice" : "harness";
    if (window.APP && typeof window.APP.navigate === "function") {
      window.APP.navigate(targetView);
    }
    return true;
  }

  async function handleAction(action, target, e, env) {
    const o = env || {};
    const courseId = o.courseId || "";
    const gs = ensureGsDefaults(o.gs);
    const H = resolveHelpers(o.helpers);

    if (action === "graph-view-mode") {
      const mode = target && target.getAttribute("data-lh-mode");
      gs.viewMode = mode === "chains" ? "chains" : "canvas";
      H.refresh();
      return true;
    }

    if (action === "graph-zoom-in") {
      gs.zoom = clampZoom((gs.zoom || 1) + ZOOM_STEP);
      H.refresh();
      return true;
    }

    if (action === "graph-zoom-out") {
      gs.zoom = clampZoom((gs.zoom || 1) - ZOOM_STEP);
      H.refresh();
      return true;
    }

    if (action === "graph-zoom-reset") {
      gs.zoom = 1;
      H.refresh();
      return true;
    }

    if (action === "graph-zoom-fit") {
      const wrap = document.querySelector(".lh-course-svg-wrap");
      const nativeW = wrap ? Number(wrap.getAttribute("data-lh-native-w")) : 0;
      const clientW = wrap ? wrap.clientWidth : 0;
      if (nativeW > 0 && clientW > 40) {
        gs.zoom = clampZoom((clientW - 24) / nativeW);
      } else {
        gs.zoom = 0.75;
      }
      H.refresh();
      return true;
    }

    if (action === "graph-clear-search") {
      gs.searchQuery = "";
      gs._restoreSearchFocus = { start: 0, end: 0 };
      H.refresh();
      return true;
    }

    if (action === "graph-inspect-junction") {
      const tip = (target && target.getAttribute("data-lh-tip")) || "";
      const pane = target && target.closest ? target.closest(".lh-graph-pane") : null;
      const banner = pane ? pane.querySelector(".lh-graph-junction-banner") : document.querySelector(".lh-graph-junction-banner");
      if (banner && tip) {
        banner.__lhOpener = target;
        banner.hidden = false;
        banner.innerHTML = `<span>${H.esc(tip)}</span><button type="button" class="lh-mini-btn" data-lh-action="graph-close-junction-banner" aria-label="${defaultEsc(graphLabel("关闭联合前提提示", "Close premise details"))}">✕</button>`;
      }
      return true;
    }

    if (action === "graph-close-junction-banner") {
      const banner = target && target.closest ? target.closest(".lh-graph-junction-banner") : document.querySelector(".lh-graph-junction-banner");
      if (banner) {
        banner.__lhOpener?.focus?.();
        banner.__lhOpener = null;
        banner.hidden = true;
        banner.innerHTML = "";
      }
      return true;
    }

    if (action === "chains-toggle-chapter") {
      const ck = target && target.getAttribute("data-lh-chapter");
      const rowKey = target && target.getAttribute("data-lh-row-key");
      if (ck) {
        if (gs.expandedChapters.has(ck)) gs.expandedChapters.delete(ck);
        else gs.expandedChapters.add(ck);
      }
      if (rowKey) gs.focusedRowKey = rowKey;
      gs._restoreTreeFocus = true;
      H.refresh();
      return true;
    }

    if (action === "chains-toggle-derivation") {
      const dKey = target && target.getAttribute("data-lh-deriv-key");
      if (dKey) {
        if (gs.expandedDerivations.has(dKey)) gs.expandedDerivations.delete(dKey);
        else gs.expandedDerivations.add(dKey);
        gs.focusedRowKey = dKey;
      }
      gs._restoreTreeFocus = true;
      H.refresh();
      return true;
    }

    if (action === "chains-select-node") {
      const nid = target && target.getAttribute("data-lh-node-id");
      const rowKey = target && target.getAttribute("data-lh-row-key");
      if (rowKey) gs.focusedRowKey = rowKey;
      if (nid && !nid.startsWith("prop:")) {
        gs.selectedNodeId = nid;
      }
      gs._restoreTreeFocus = true;
      H.refresh();
      return true;
    }

    if (action === "chains-toggle-check") {
      const nid = target && target.getAttribute("data-lh-node-id");
      if (nid) {
        if (gs.checkedNodeIds.has(nid)) gs.checkedNodeIds.delete(nid);
        else gs.checkedNodeIds.add(nid);
      }
      const row = target && target.closest && target.closest(".lh-chain-row");
      const rowKey = row && row.getAttribute("data-lh-row-key");
      if (rowKey) gs.focusedRowKey = rowKey;
      H.refresh();
      return true;
    }

    if (action === "chains-clear-checked") {
      gs.checkedNodeIds.clear();
      H.refresh();
      return true;
    }

    if (action === "chains-teach-checked" || action === "chains-practice-checked") {
      return launchCheckedContext(action === "chains-practice-checked", courseId, gs, H);
    }

    return false;
  }

  LH.graphUi = {
    renderCourseGraphSection,
    afterRender,
    handleAction
  };
})();

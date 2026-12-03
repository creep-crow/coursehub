/* ============================================================================
 * LearnHarness for CourseHub — UI Layer (Workbench, Practice, Evidence, Graph, Side, Settings)
 * Pure ES2020 IIFE, zero third-party dependencies, works over file:// and http://.
 * ========================================================================== */
(function () {
  "use strict";

  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.ui) return;
  const runtime = { actions: Object.create(null) };

  const SIDE_PREFS_KEY = "lh:ui:side";
  const SIDEBAR_COLLAPSED_KEY = "lh:ui:sidebarCollapsed";
  const WB_RAIL_COLLAPSED_KEY = "lh:wb_rail_collapsed";
  const SESSIONS_COLLAPSED_KEY = "lh:sessions_collapsed";
  const PLAN_COLLAPSED_KEY = "lh:plan_collapsed";
  const MATH_PAD_PREFS_KEY = "lh:ui:mathPad";
  const ACTIVE_CHAT_KEY_PREFIX = "lh:ui:activeChat:";
  const ACTIVE_PRACTICE_KEY_PREFIX = "lh:ui:activePracticeChat:";
  const MAX_CARD_REGISTRY = 2000;
  const HARNESS_VIEWS = new Set([
    "harness",
    "harness-practice",
    "harness-evidence",
    "harness-graph"
  ]);

  // Lazy module accessors (per CONTRACTS / PHASE2_CONTRACTS / PHASE4)
  const store = () => LH.store;
  const sanitize = () => LH.sanitize;
  const citations = () => LH.citations;
  const prompts = () => LH.prompts;
  const llm = () => LH.llm;
  const agent = () => LH.agent;
  const knowledge = () => LH.knowledge;
  const themes = () => LH.themes;
  const view = () => LH.view;
  const graphUi = () => LH.graphUi;

  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };
  const esc = (s) =>
    sanitize()
      ? sanitize().escapeHtml(s)
      : String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);

  const LH_SVG_ICONS = {
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    sidebar: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v5.5L5.2 17.6A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-2.9L14 8.5V3"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88"/><path d="M14.47 14.48 20 20"/><path d="M8.12 8.12 12 12"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    menu: '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    graph: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2 6.2 15.8"/><path d="M13.2 7.2 17.8 15.8"/><path d="M7.5 18h9"/>',
    panelRight: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>'
  };

  function svgIcon(name, size) {
    const body = LH_SVG_ICONS[name] || "";
    const s = Number(size) || 14;
    return `<svg class="lh-svg-icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }
  const md = (s) => (sanitize() ? sanitize().renderMarkdown(s) : esc(s));
  function mdCited(s, courseId) {
    const html = md(s);
    const c = citations();
    if (c && typeof c.annotateHtml === "function") {
      return c.annotateHtml(html, courseId);
    }
    return html;
  }
  function renderValidatedRefChip(courseId, rawRef, displayLabel) {
    const refStr = String(rawRef || "").trim();
    if (!refStr) return "";
    const text = displayLabel || refStr;
    const c = citations();
    if (!c || typeof c.validateRef !== "function") {
      return `<span>${esc(text)}</span>`;
    }
    const vr = c.validateRef(courseId, refStr);
    if (vr.status === "verified" && vr.target) {
      const tip = `已核实课程来源：${vr.label || refStr}（点击跳转）`;
      return `<button type="button" class="lh-cite lh-cite-ok" data-lh-action="jump-cite" data-lh-cite="${esc(JSON.stringify(vr.target))}" title="${esc(tip)}"><span class="lh-cite-icon" aria-hidden="true">↗</span><span>${esc(text)}</span></button>`;
    }
    if (vr.status === "unverified") {
      return `<span class="lh-cite lh-cite-unverified" title="当前课程数据中未找到该编号，请谨慎核对"><span>${esc(text)}</span><em class="lh-unverified-badge">未核实</em></span>`;
    }
    return `<span>${esc(text)}</span>`;
  }
  function mdInline(s) {
    const html = md(s).trim();
    const m = html.match(/^<p>([\s\S]*)<\/p>$/);
    if (m && !/<\/p>/i.test(m[1])) return m[1];
    return html;
  }
  const math = (el) => {
    if (el && sanitize() && typeof sanitize().renderMath === "function") {
      sanitize().renderMath(el);
    }
  };

  function bi(zh, en) {
    if (!en || !zh || en === zh) return esc(zh || en);
    return `<span class="zh-inline">${esc(zh)}</span><span class="en-block-secondary lh-bi-sep" lang="en">${esc(en)}</span>`;
  }

  function labelText(zh, en) {
    const classes = window.document?.body?.classList;
    if (!en || zh === en) return zh;
    if (!zh || classes?.contains("lang-en")) return en;
    return classes?.contains("lang-zh") ? zh : `${zh} / ${en}`;
  }

  function labelAttr(attr, zh, en) {
    return `${attr}="${esc(labelText(zh, en))}" data-lh-${attr}-zh="${esc(zh)}" data-lh-${attr}-en="${esc(en)}"`;
  }

  function localizedOption(value, zh, en, selected = false) {
    return `<option value="${esc(value)}" ${selected ? "selected" : ""} data-lh-option-zh="${esc(zh)}" data-lh-option-en="${esc(en)}">${esc(labelText(zh, en))}</option>`;
  }

  function syncLanguageLabels() {
    for (const option of document.querySelectorAll("option[data-lh-option-zh]")) {
      option.textContent = labelText(option.dataset.lhOptionZh, option.dataset.lhOptionEn);
    }
    for (const attr of ["aria-label", "title", "placeholder"]) {
      const prefix = `data-lh-${attr}`;
      for (const el of document.querySelectorAll(`[${prefix}-zh]`)) {
        el.setAttribute(attr, labelText(el.getAttribute(`${prefix}-zh`), el.getAttribute(`${prefix}-en`)));
      }
    }
  }

  const setupGuidance = {
    profile: "Choose or create an API profile.",
    baseUrl: "Enter the API base URL.",
    model: "Enter a model name.",
    origin: "The API address changed. Confirm or re-enter the API key.",
    key: "Enter an API key."
  };

  function readinessLabels(result) {
    if (result.ok) return ["AI 接口已就绪", "AI connection ready"];
    return [result.reason || "请配置 AI 接口", setupGuidance[result.reasonCode] || "Open AI settings to finish configuring the connection."];
  }

  function confBandParts(val) {
    const n = Number(val);
    if (n < 25) return ["纯属猜测", "Pure guess"];
    if (n < 55) return ["不太确定", "Unsure"];
    if (n < 80) return ["大致有把握", "Mostly sure"];
    return ["理所当然", "Obvious"];
  }

  function confBandHtml(val) {
    const parts = confBandParts(val);
    return bi(parts[0], parts[1]);
  }

  function cssAttrEscape(val) {
    const s = String(val == null ? "" : val);
    if (typeof CSS !== "undefined" && CSS && typeof CSS.escape === "function") {
      return CSS.escape(s);
    }
    return s.replace(/["\\\n\r]/g, (ch) => {
      if (ch === "\n") return "\\a ";
      if (ch === "\r") return "\\d ";
      return "\\" + ch;
    });
  }

  function normalizeUrl(url) {
    if (typeof url !== "string") return "";
    const trimmed = url.trim();
    if (!trimmed) return "";
    try {
      const u = new URL(trimmed);
      const origin = (u.protocol + "//" + u.host).toLowerCase();
      const path = (u.pathname || "").replace(/\/+$/, "");
      return origin + path + (u.search || "");
    } catch (_) {
      return trimmed
        .replace(/^([a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^/?#]+)/, (m) => m.toLowerCase())
        .replace(/\/+$/, "");
    }
  }

  function hashSeed32(str) {
    if (window.CourseHub && typeof window.CourseHub.fingerprint === "function") {
      return parseInt(window.CourseHub.fingerprint(String(str || "")), 16) >>> 0;
    }
    const s = String(str == null ? "" : str);
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }

  function getMcqOrder(count, toolCallId) {
    const arr = [];
    for (let i = 0; i < count; i++) arr.push(i);
    if (count <= 1) return arr;
    let h = hashSeed32(toolCallId || "free");
    for (let i = count - 1; i > 0; i--) {
      const j = h % (i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
      h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    }
    return arr;
  }

  function roleDisplayInfo(role) {
    if (role === "prober") {
      return { cls: "prober", label: bi("边界诊断", "Diagnosis") };
    }
    if (role === "practitioner") {
      return { cls: "practitioner", label: bi("练习教练", "Practice Coach") };
    }
    return { cls: "teacher", label: bi("单步推演", "Step-by-step Tutor") };
  }

  function deriveStateInfo(state) {
    if (state === "held") return { key: "held", zh: "已掌握", en: "Solid" };
    if (state === "edge") return { key: "edge", zh: "理解边界", en: "Frontier" };
    if (state === "repair") return { key: "repair", zh: "待修补", en: "Needs repair" };
    return { key: "unprobed", zh: "未探测", en: "Unprobed" };
  }

  function isMemoryOnlyStorage() {
    const s = store();
    if (s && typeof s.getStorageStatus === "function") {
      const st = s.getStorageStatus();
      if (st && st.initialized) return !st.persistent;
    }
    if (s && typeof s.isPersistent === "function") return !s.isPersistent();
    if (s && typeof s.getPersistenceMode === "function") return s.getPersistenceMode() === "memory";
    return typeof indexedDB === "undefined" || !indexedDB;
  }

  function getCourseGraph(courseId) {
    if (!courseId || !window.CourseHub || typeof window.CourseHub.get !== "function") return null;
    const c = window.CourseHub.get(courseId);
    const g = c && c.data && c.data.graph;
    if (!g || !Array.isArray(g.nodes) || !g.nodes.length) return null;
    return g;
  }

  function chapterDisplayName(ctx, chapterKey) {
    if (!chapterKey) return bi("全课程 / 未分章", "Course-wide");
    const chapters = (ctx && ctx.course && ctx.course.manifest && ctx.course.manifest.chapters) || [];
    const hit = chapters.find((ch) => ch.key === chapterKey);
    if (!hit) return esc(chapterKey);
    return bi(hit.navZh || hit.key, hit.navEn || "");
  }

  function formatTimestamp(ts) {
    const n = Number(ts);
    if (!Number.isFinite(n) || n <= 0) return "";
    try {
      return new Date(n).toLocaleString();
    } catch (_) {
      return String(n);
    }
  }


  let storeInitPromise = null;
  runtime.storeReady = false;
  runtime.storeInitError = "";
  let storeRuntimeError = "";
  let storeUnsub = null;
  let agentUnsub = null;
  let knowledgeUnsub = null;

  const activeChatByCourse = new Map(); // courseId -> chatId | "" (explicit launch)
  const activePracticeChatByCourse = new Map(); // courseId -> chatId | ""
  const dockDrafts = new Map(); // `${chatId}:${toolCallId || "free"}` -> { answer, selectedIndex, confidence, thinking, error }
  const lastSubmittedDraftByChat = new Map(); // chatId -> { toolCallId, answer, selectedIndex, confidence, thinking, citations }

  const cardRegistry = new Map(); // cardId -> card (LRU capped at MAX_CARD_REGISTRY)

  runtime.sidebarCollapsed = loadSidebarCollapsed();
  runtime.wbRailCollapsed = loadBoolPref(WB_RAIL_COLLAPSED_KEY, false);
  runtime.sessionsRailCollapsed = loadBoolPref(SESSIONS_COLLAPSED_KEY, false);
  runtime.planPanelCollapsed = loadBoolPref(PLAN_COLLAPSED_KEY, false);
  runtime.wbMobileRailOpen = false;
  runtime.wbMobileRailOpener = null;
  runtime.practiceMobileRailOpen = false;
  runtime.practiceMobileRailOpener = null;
  const networkInfoState = { loaded: false, loading: false, data: null };
  const dockCollapsedByChat = new Map(); // chatId -> boolean
  const followupCitationsByChat = new Map(); // chatId -> Array<{ id, quote, title }>
  const statsPopoverOpenByChat = new Set(); // chatId
  const streamingMsgIdsByChat = new Map(); // chatId -> Set<msgId>


  runtime.sideOpen = false;
  runtime.sideContext = null; // { threadKey, chatId, courseId, chapterKey, title, visibleText, quote }
  runtime.sideOpener = null;
  const sideThreadStates = new Map(); // threadKey -> { draft, streaming, error }
  runtime.sidePrefs = loadSidePrefs();
  runtime.pendingStartLaunch = null; // { courseId, navigate, kind, targetView }
  runtime.staleRecoveredOnce = false;
  runtime.workbenchError = "";

  // Phase 2 view states
  const evidenceFilterByCourse = new Map(); // courseId -> { chapter: "", state: "", nodeRef: "", order: "desc" }
  const graphStateByCourse = new Map(); // courseId -> { chapter: "", selectedNodeId: "", showOutline: false, extractChatId: "", showAudit: false }
  const candidateDrafts = new Map(); // candidateId -> { title, statement, reasoning, matchId, premises }

  function loadStoredId(prefix, courseId) {
    if (!courseId) return null;
    try {
      return localStorage.getItem(prefix + courseId) || null;
    } catch (_) {
      return null;
    }
  }

  function saveStoredId(prefix, courseId, chatId) {
    if (!courseId) return;
    try {
      if (chatId) localStorage.setItem(prefix + courseId, chatId);
      else localStorage.removeItem(prefix + courseId);
    } catch (_) {
      /* ignore */
    }
  }

  function setActiveChat(courseId, chatId) {
    if (!courseId) return;
    if (chatId) {
      activeChatByCourse.set(courseId, chatId);
      saveStoredId(ACTIVE_CHAT_KEY_PREFIX, courseId, chatId);
    } else {
      activeChatByCourse.set(courseId, "");
      saveStoredId(ACTIVE_CHAT_KEY_PREFIX, courseId, null);
    }
  }

  function setActivePracticeChat(courseId, chatId) {
    if (!courseId) return;
    if (chatId) {
      activePracticeChatByCourse.set(courseId, chatId);
      saveStoredId(ACTIVE_PRACTICE_KEY_PREFIX, courseId, chatId);
    } else {
      activePracticeChatByCourse.set(courseId, "");
      saveStoredId(ACTIVE_PRACTICE_KEY_PREFIX, courseId, null);
    }
  }

  function getSideState(threadKey) {
    const k = String(threadKey || "default");
    let st = sideThreadStates.get(k);
    if (!st) {
      st = { draft: "", streaming: false, error: "" };
      sideThreadStates.set(k, st);
    }
    return st;
  }

  function getEvidenceFilters(courseId) {
    const k = String(courseId || "");
    let f = evidenceFilterByCourse.get(k);
    if (!f) {
      f = { chapter: "", state: "", nodeRef: "", order: "desc" };
      evidenceFilterByCourse.set(k, f);
    }
    return f;
  }

  function getGraphState(courseId) {
    const k = String(courseId || "");
    let g = graphStateByCourse.get(k);
    if (!g) {
      g = { chapter: "", selectedNodeId: "", showOutline: false, extractChatId: "", showAudit: false };
      graphStateByCourse.set(k, g);
    }
    return g;
  }


  function loadBoolPref(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === "1" || raw === "true") return true;
      if (raw === "0" || raw === "false") return false;
      return Boolean(fallback);
    } catch (_) {
      return Boolean(fallback);
    }
  }

  function saveBoolPref(key, val) {
    try {
      localStorage.setItem(key, val ? "1" : "0");
    } catch (_) {
      /* ignore */
    }
  }

  function isMobileWorkbenchViewport() {
    return typeof window !== "undefined" && typeof window.innerWidth === "number" && window.innerWidth <= 960;
  }

  function isMobileSheetViewport() {
    return typeof window !== "undefined" && typeof window.innerWidth === "number" && window.innerWidth <= 820;
  }

  function syncMobileScrollLock() {
    if (typeof document === "undefined" || !document.body) return;
    const isMobile = isMobileWorkbenchViewport();
    const lock =
      Boolean(runtime.modalOpen || runtime.shortcutsOpen || runtime.mapZoomOpen) ||
      Boolean(isMobile && (runtime.wbMobileRailOpen || runtime.practiceMobileRailOpen)) ||
      Boolean(isMobileSheetViewport() && runtime.sideOpen);
    document.body.classList.toggle("lh-mobile-scroll-lock", lock);
  }

  function closeWbMobileRail(restoreFocus) {
    if (!runtime.wbMobileRailOpen) return;
    runtime.wbMobileRailOpen = false;
    syncMobileScrollLock();
    const opener = runtime.wbMobileRailOpener;
    runtime.wbMobileRailOpener = null;
    refreshIfHarnessView();
    if (restoreFocus) {
      const target = opener?.isConnected ? opener : document.querySelector(".lh-wb-rail-toggle-btn");
      target?.focus();
    }
  }

  function closePracticeMobileRail(restoreFocus) {
    if (!runtime.practiceMobileRailOpen) return;
    runtime.practiceMobileRailOpen = false;
    syncMobileScrollLock();
    const opener = runtime.practiceMobileRailOpener;
    runtime.practiceMobileRailOpener = null;
    refreshIfHarnessView();
    if (restoreFocus) {
      const target = opener?.isConnected ? opener : document.querySelector(".lh-practice-rail-toggle-btn");
      target?.focus();
    }
  }


  function applyWbRailCollapsed(val) {
    runtime.wbRailCollapsed = Boolean(val);
    saveBoolPref(WB_RAIL_COLLAPSED_KEY, runtime.wbRailCollapsed);
  }

  function renderWbRailToggleBtnHtml() {
    if (isMobileWorkbenchViewport()) {
      return `<button type="button" class="lh-mini-btn lh-wb-rail-toggle-btn" data-lh-action="toggle-wb-rail" ${labelAttr("title", "打开/收起会话与导图抽屉", "Toggle sessions and map")} aria-expanded="${runtime.wbMobileRailOpen ? "true" : "false"}">${svgIcon("panelRight", 14)} ${runtime.wbMobileRailOpen ? bi("收起侧栏", "Hide Panel") : bi("会话与导图", "Sessions & Map")}</button>`;
    }
    return `<button type="button" class="lh-mini-btn lh-wb-rail-toggle-btn" data-lh-action="toggle-wb-rail" ${labelAttr("title", "收起/展开推演侧栏", "Toggle workbench panel")} aria-expanded="${runtime.wbRailCollapsed ? "false" : "true"}">${svgIcon("panelRight", 14)} ${runtime.wbRailCollapsed ? bi("展开侧栏", "Show Panel") : bi("收起侧栏", "Hide Panel")}</button>`;
  }

  function loadSidebarCollapsed() {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function applySidebarCollapsed(val) {
    runtime.sidebarCollapsed = Boolean(val);
    try {
      if (typeof document !== "undefined" && document.body) {
        document.body.classList.toggle("lh-sidebar-collapsed", runtime.sidebarCollapsed);
      }
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, runtime.sidebarCollapsed ? "1" : "0");
    } catch (_) {
      /* ignore */
    }
  }

  function toggleFocusSidebar() {
    applySidebarCollapsed(!runtime.sidebarCollapsed);
    runtime.updateHeaderButtonDom();
  }

  function loadSidePrefs() {
    try {
      const raw = localStorage.getItem(SIDE_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return Object.assign({ docked: false, left: null, top: null, width: null, height: null }, parsed);
        }
      }
    } catch (_) {
      /* ignore */
    }
    return { docked: false, left: null, top: null, width: null, height: null };
  }

  function saveSidePrefs() {
    try {
      localStorage.setItem(SIDE_PREFS_KEY, JSON.stringify(runtime.sidePrefs));
    } catch (_) {
      /* ignore */
    }
  }

  /* ==========================================================================
   * Lazy Store, Agent & Knowledge Subscriptions
   * ======================================================================== */

  function ensureStore() {
    if (runtime.storeReady) return Promise.resolve();
    if (!storeInitPromise) {
      const s = store();
      if (!s || typeof s.init !== "function") return Promise.resolve();
      runtime.storeInitError = "";
      storeInitPromise = Promise.resolve()
        .then(() => s.init())
        .then(() => {
          runtime.storeReady = true;
          runtime.storeInitError = "";
          if (!storeUnsub && typeof s.subscribe === "function") {
            storeUnsub = s.subscribe((ev) => {
              runtime.updateHeaderButtonDom();
              if (ev && ev.topic === "error") {
                const msg =
                  (ev.error && ev.error.message) ||
                  (typeof ev.error === "string" ? ev.error : "本地数据存储写入失败");
                storeRuntimeError = msg;
                surfaceUiError("store", new Error(msg));
                return;
              }
              if (ev && ev.topic === "chats" && ev.id && runtime.pendingStartLaunch) {
                const info = runtime.pendingStartLaunch;
                runtime.pendingStartLaunch = null;
                if (info.kind === "practice") setActivePracticeChat(info.courseId, ev.id);
                else setActiveChat(info.courseId, ev.id);
                if (info.navigate && window.APP && typeof window.APP.navigate === "function") {
                  const st = typeof window.APP.state === "function" ? window.APP.state() : {};
                  const targetView = info.targetView || "harness";
                  const targetHash = "#/" + info.courseId + "/" + targetView;
                  if (
                    window.location.hash !== targetHash &&
                    (st.courseId !== info.courseId || st.currentView !== targetView)
                  ) {
                    window.APP.navigate(targetView);
                    return;
                  }
                }
              }
              if (
                ev &&
                (ev.topic === "chats" ||
                  ev.topic === "settings" ||
                  ev.topic === "evidence" ||
                  ev.topic === "propositions" ||
                  ev.topic === "candidates")
              ) {
                refreshIfHarnessView();
              }
            });
          }
          ensureAgentSub();
          ensureKnowledgeSub();
          runtime.updateHeaderButtonDom();
          if (runtime.modalOpen) runtime.renderSettingsModal();
          if (window.APP && typeof window.APP.refresh === "function") {
            window.APP.refresh();
          }
        })
        .catch((err) => {
          runtime.storeReady = false;
          storeInitPromise = null;
          runtime.storeInitError = err && err.message ? err.message : String(err || "初始化失败");
          runtime.updateHeaderButtonDom();
          if (runtime.modalOpen) runtime.renderSettingsModal();
          refreshIfHarnessView();
          throw err;
        });
    }
    return storeInitPromise;
  }

  function ensureStoreIfNeeded() {
    if (!runtime.storeReady && !runtime.storeInitError) {
      ensureStore().catch(() => {});
    }
  }

  function retryStoreInit() {
    runtime.storeReady = false;
    storeInitPromise = null;
    runtime.storeInitError = "";
    storeRuntimeError = "";
    runtime.updateHeaderButtonDom();
    refreshIfHarnessView();
    if (runtime.modalOpen) runtime.renderSettingsModal();
    return ensureStore();
  }

  function ensureAgentSub() {
    if (agentUnsub) return;
    const ag = agent();
    if (!ag || typeof ag.subscribe !== "function") return;
    agentUnsub = ag.subscribe(handleAgentEvent);
  }

  function ensureKnowledgeSub() {
    if (knowledgeUnsub) return;
    const kn = knowledge();
    if (!kn || typeof kn.subscribe !== "function") return;
    knowledgeUnsub = kn.subscribe(handleKnowledgeEvent);
  }

  function handleKnowledgeEvent(ev) {
    if (!ev || !ev.type) return;
    if (ev.type === "start") {
      if (ev.chatId) runtime.knowledgeRunningChats.add(ev.chatId);
      runtime.knowledgeError = "";
      runtime.knowledgeStatusMsg = "";
      refreshIfHarnessView();
      return;
    }
    if (ev.type === "end") {
      if (ev.chatId) runtime.knowledgeRunningChats.delete(ev.chatId);
      refreshIfHarnessView();
      return;
    }
    if (ev.type === "error") {
      if (ev.chatId) runtime.knowledgeRunningChats.delete(ev.chatId);
      runtime.knowledgeError =
        (ev.error && ev.error.message) ||
        (typeof ev.error === "string" ? ev.error : "命题提取失败");
      refreshIfHarnessView();
      return;
    }
    if (ev.type === "updated") {
      refreshIfHarnessView();
    }
  }

  function refreshIfHarnessView() {
    if (!window.APP || typeof window.APP.state !== "function") return;
    const st = window.APP.state();
    if (st && HARNESS_VIEWS.has(st.currentView)) {
      window.APP.refresh();
    }
  }

  function handleAgentEvent(ev) {
    if (!ev || !ev.type) return;

    if (ev.type === "delta") {
      if (ev.chatId && ev.messageId) {
        let set = streamingMsgIdsByChat.get(ev.chatId);
        if (!set) {
          set = new Set();
          streamingMsgIdsByChat.set(ev.chatId, set);
        }
        set.clear();
        set.add(ev.messageId);
      }
      const st = window.APP && window.APP.state ? window.APP.state() : {};
      const courseId = st.courseId || null;
      const activeId = courseId
        ? st.currentView === "harness-practice"
          ? activePracticeChatByCourse.get(courseId)
          : activeChatByCourse.get(courseId)
        : null;
      if (activeId && ev.chatId !== activeId) return;
      runtime.updateDeltaDom(ev);
      return;
    }

    if (ev.type === "turn_end" || ev.type === "error") {
      if (ev.chatId) streamingMsgIdsByChat.delete(ev.chatId);
      refreshIfHarnessView();
      return;
    }

    if (ev.type === "chat_updated") {
      refreshIfHarnessView();
      return;
    }

    if (ev.type === "side_delta") {
      if (runtime.sideOpen && runtime.sideContext && runtime.sideContext.threadKey === ev.threadKey) {
        runtime.updateSideDeltaDom(ev);
      }
      return;
    }

    if (ev.type === "side_end") {
      if (ev.threadKey) {
        getSideState(ev.threadKey).streaming = false;
      }
      if (runtime.sideOpen && runtime.sideContext && runtime.sideContext.threadKey === ev.threadKey) {
        runtime.renderSidePanel();
      }
    }
  }

  function renderStoreInitBanner(zhLabel, enLabel) {
    if (runtime.storeInitError) {
      return `
        <div class="lh-launch-panel lh-init-error-card" role="alert">
          <h3>${bi("本地存储初始化失败", "Storage Initialization Failed")}</h3>
          <div class="lh-alert err">${esc(runtime.storeInitError)}</div>
          <button type="button" class="lh-btn primary" data-lh-action="retry-store-init">${bi("重试初始化", "Retry Initialization")}</button>
        </div>
      `;
    }
    return `<div class="lh-loading" role="status" aria-live="polite"><div class="lh-loading-bars" aria-hidden="true"><span class="lh-shimmer-bar w-lg"></span><span class="lh-shimmer-bar w-md"></span><span class="lh-shimmer-bar w-sm"></span></div><span class="lh-loading-label">${bi(zhLabel, enLabel)}</span></div>`;
  }

  function renderStorageStatusNotice() {
    const parts = [];
    if (storeRuntimeError) {
      parts.push(`<div class="lh-alert err" role="alert">${esc(storeRuntimeError)}</div>`);
    }
    if (runtime.storeReady && isMemoryOnlyStorage()) {
      parts.push(
        `<div class="lh-storage-notice">${bi("当前处于内存临时存储模式（刷新页面后会话与证据不会保留）", "In-memory storage mode active (sessions and evidence are not persisted across reload)")}</div>`
      );
    }
    return parts.join("");
  }


  function surfaceUiError(action, err) {
    const msg = err && err.message ? err.message : String(err || "操作失败");
    if (runtime.modalOpen) {
      runtime.modalStatusMsg = { kind: "err", text: msg };
      runtime.renderSettingsModal();
      return;
    }
    if (runtime.sideOpen && (action === "send-side" || action === "abort-side" || action === "ask-selection")) {
      if (runtime.sideContext) {
        getSideState(runtime.sideContext.threadKey).error = msg;
      }
      runtime.renderSidePanelBody();
      return;
    }
    if (action === "submit-answer" || action === "request-hint" || action === "from-zero") {
      const errEl = document.getElementById("lhDockError");
      if (errEl) {
        errEl.innerHTML = `<div class="lh-alert err" style="margin:8px 0 0;">${esc(msg)}</div>`;
        return;
      }
    }
    if (
      action === "extract-chat" ||
      action === "reextract-chat" ||
      action === "extract-from-inbox" ||
      action === "reextract-from-inbox" ||
      action === "confirm-candidate" ||
      action === "discard-candidate" ||
      action === "remove-cand-premise"
    ) {
      runtime.knowledgeError = msg;
      refreshIfHarnessView();
      return;
    }
    runtime.workbenchError = msg;
    const st = window.APP && typeof window.APP.state === "function" ? window.APP.state() : {};
    if (st && HARNESS_VIEWS.has(st.currentView)) {
      refreshIfHarnessView();
      return;
    }
    const main = document.getElementById("mainContent");
    if (main) {
      let banner = document.getElementById("lhGlobalErrBanner");
      if (!banner) {
        banner = document.createElement("div");
        banner.id = "lhGlobalErrBanner";
        banner.className = "lh-alert err";
        banner.setAttribute("role", "alert");
        main.prepend(banner);
      }
      banner.textContent = msg;
    }
  }

  function getActiveChatForCurrentView(st) {
    if (!st || !st.courseId) return null;
    if (st.currentView === "harness-practice") {
      return activePracticeChatByCourse.get(st.courseId) || null;
    }
    return activeChatByCourse.get(st.courseId) || null;
  }


  runtime.actions["toggle-focus-sidebar"] = () => {
      toggleFocusSidebar();
      return;
  };

  runtime.actions["open-appearance"] = (target) => {
      runtime.openSettingsModal(target, { tab: "api", subtab: "appearance" });
      return;
  };

  runtime.actions["open-shortcuts"] = (target) => {
      runtime.openShortcutsModal(target);
      return;
  };

  runtime.actions["close-shortcuts"] = () => {
      runtime.closeShortcutsModal();
      return;
  };

  runtime.actions["open-map-zoom"] = (target) => {
      const chatId = target.getAttribute("data-lh-chat-id");
      if (runtime.wbMobileRailOpen) {
        runtime.wbMobileRailOpen = false;
      }
      runtime.openMapZoomModal(chatId, target);
      return;
  };

  runtime.actions["close-map-zoom"] = () => {
      runtime.closeMapZoomModal();
      return;
  };

  async function handleActionClick(action, target, e) {
    ensureAgentSub();
    ensureKnowledgeSub();
    runtime.workbenchError = "";

    const gUi = graphUi();
    if (gUi && typeof gUi.handleAction === "function") {
      const st = window.APP && typeof window.APP.state === "function" ? window.APP.state() : {};
      const courseId = st.courseId || "";
      const handled = await gUi.handleAction(action, target, e, {
        courseId,
        gs: getGraphState(courseId),
        helpers: runtime.getGraphHelpers()
      });
      if (handled) return;
    }
    return runtime.actions[action]?.(target, e, action);
  }

  function isTypingTarget(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.isContentEditable) return true;
    const tag = el.tagName ? el.tagName.toUpperCase() : "";
    if (tag === "TEXTAREA" || tag === "SELECT") return true;
    if (tag === "INPUT") {
      const tp = String(el.type || "text").toLowerCase();
      return tp !== "radio" && tp !== "checkbox" && tp !== "range" && tp !== "button" && tp !== "submit";
    }
    return false;
  }


  function bindDocumentListeners() {
    window.addEventListener?.("coursehub:languagechange", syncLanguageLabels);
    document.addEventListener("click", (e) => {
      const backdrop = document.getElementById("lhModalBackdrop");
      if (runtime.modalOpen && e.target === backdrop) {
        runtime.closeSettingsModal();
        return;
      }
      const scBackdrop = document.getElementById("lhShortcutsBackdrop");
      if (runtime.shortcutsOpen && e.target === scBackdrop) {
        runtime.closeShortcutsModal();
        return;
      }
      const mzBackdrop = document.getElementById("lhMapZoomBackdrop");
      if (runtime.mapZoomOpen && e.target === mzBackdrop) {
        runtime.closeMapZoomModal();
        return;
      }
      const actionEl = e.target.closest("[data-lh-action]");
      if (actionEl) {
        const action = actionEl.getAttribute("data-lh-action");
        Promise.resolve(handleActionClick(action, actionEl, e)).catch((err) => {
          surfaceUiError(action, err);
        });
      }
    });

    runtime.bindSettingsChanges();
    document.addEventListener("change", async (e) => {
      const t = e.target;
      if (!t) return;

      // Evidence filter selects
      if (t.id === "lhEvChapterFilter" || t.id === "lhEvStateFilter" || t.id === "lhEvOrderFilter") {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const f = getEvidenceFilters(st.courseId || "");
        if (t.id === "lhEvChapterFilter") f.chapter = t.value;
        else if (t.id === "lhEvStateFilter") f.state = t.value;
        else f.order = t.value === "asc" ? "asc" : "desc";
        refreshIfHarnessView();
        return;
      }

      // Graph extract selector & candidate matchId / addPremise
      if (t.id === "lhExtractChatSelect") {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        getGraphState(st.courseId || "").extractChatId = t.value;
        refreshIfHarnessView();
        return;
      }
      if (t.getAttribute && t.getAttribute("data-lh-cand-field") === "matchId") {
        const candId = t.getAttribute("data-lh-cand-id");
        if (candId) {
          const d = runtime.ensureCandidateDraft(candId);
          d.matchId = t.value;
        }
        return;
      }
      if (t.getAttribute && t.getAttribute("data-lh-cand-field") === "addPremise") {
        const candId = t.getAttribute("data-lh-cand-id");
        const premId = t.value;
        if (candId && premId) {
          const d = runtime.ensureCandidateDraft(candId);
          if (!d.premises.includes(premId)) d.premises.push(premId);
          runtime.knowledgeError = "";
          refreshIfHarnessView();
        }
        return;
      }

      if (t.name === "lhConfidenceStop" && t.checked) {
        const draft = dockDrafts.get(t.closest(".lh-dock").dataset.lhDraftKey);
        draft.confidence = Number(t.value);
        draft.confidenceTouched = true;
        t.closest("fieldset").classList.remove("untouched");
        return;
      }

      // MCQ radio in dock
      if (t.name === "lhDockMcq") {
        const dock = t.closest(".lh-dock");
        if (dock) {
          const key = dock.getAttribute("data-lh-draft-key");
          const d = dockDrafts.get(key) || {
            answer: "",
            selectedIndex: null,
            confidence: 50,
            thinking: "",
            citations: [],
            error: ""
          };
          const origAttr = t.getAttribute("data-lh-orig-index");
          d.selectedIndex = origAttr != null ? Number(origAttr) : Number(t.value);
          d.error = "";
          dockDrafts.set(key, d);
          const errEl = document.getElementById("lhDockError");
          if (errEl) errEl.innerHTML = "";
          dock.querySelectorAll(".lh-mcq-option").forEach((lbl) => {
            const inp = lbl.querySelector("input[type='radio']");
            lbl.classList.toggle("selected", Boolean(inp && inp.checked));
          });
        }
      }
    });

    document.addEventListener("input", (e) => {
      const t = e.target;
      if (!t) return;

      if (t.id && runtime.AI_MATH_INPUT_IDS.has(t.id)) {
        runtime.lastMathInputMeta = {
          id: t.id,
          start: typeof t.selectionStart === "number" ? t.selectionStart : (t.value || "").length,
          end: typeof t.selectionEnd === "number" ? t.selectionEnd : (t.value || "").length
        };
        runtime.updateMathPreviewForInput(t);
      }

      if (t.id === "lhFindInput") {
        runtime.findState.query = t.value;
        runtime.findState.activeIdx = 0;
        runtime.applyFindMatches(false);
        return;
      }

      if (t.id === "lhThemeImportJson") {
        runtime.themeImportTextDraft = t.value;
        return;
      }

      if (t.id === "lhSideInput" && runtime.sideContext) {
        getSideState(runtime.sideContext.threadKey).draft = t.value;
        return;
      }

      if (t.closest && t.closest("#lhModalBody") && t.id && t.id.startsWith("lhSet")) {
        runtime.syncSettingsDraftFromDom();
        return;
      }

      const candField = t.getAttribute && t.getAttribute("data-lh-cand-field");
      if (candField && candField !== "addPremise" && candField !== "premises") {
        const candId = t.getAttribute("data-lh-cand-id");
        if (candId) {
          const d = runtime.ensureCandidateDraft(candId);
          d[candField] = t.value;
        }
        return;
      }

      const dock = t.closest && t.closest(".lh-dock");
      if (dock) {
        const key = dock.getAttribute("data-lh-draft-key");
        const d = dockDrafts.get(key) || {
          answer: "",
          selectedIndex: null,
          confidence: 50,
          thinking: "",
          citations: [],
          error: ""
        };
        if (t.id === "lhDockAnswer") {
          d.answer = t.value;
          d.error = "";
          const errEl = document.getElementById("lhDockError");
          if (errEl) errEl.innerHTML = "";
        } else if (t.id === "lhDockConfidence") {
          d.confidence = Number(t.value);
          const lbl = document.getElementById("lhDockConfLabel");
          if (lbl) lbl.innerHTML = `${d.confidence}% · ${confBandHtml(d.confidence)}`;
        } else if (t.id === "lhDockThinking") d.thinking = t.value;
        dockDrafts.set(key, d);
      }
    });

    document.addEventListener("keydown", (e) => {
      const mod = e.ctrlKey || e.metaKey;

      if (e.key === "Escape") {
        if (runtime.shortcutsOpen) {
          runtime.closeShortcutsModal();
          return;
        }
        if (runtime.mapZoomOpen) {
          runtime.closeMapZoomModal();
          return;
        }
        if (runtime.modalOpen) {
          runtime.closeSettingsModal();
          return;
        }
        if (runtime.findState.open) {
          e.preventDefault();
          runtime.closeFindBar();
          return;
        }
        if (runtime.pendingSelection) {
          runtime.hidePopover();
          return;
        }
        if (runtime.mathPadState.open) {
          runtime.closeMathPad();
          return;
        }
        if (runtime.wbMobileRailOpen) {
          closeWbMobileRail(true);
          return;
        }
        if (runtime.practiceMobileRailOpen) {
          closePracticeMobileRail(true);
          return;
        }
        if (runtime.sideOpen) {
          runtime.closeSidePanel();
          return;
        }
      }

      if (e.defaultPrevented || e.isComposing) return;
      if (runtime.modalOpen && e.target?.matches?.('.lh-modal-tab[role="tab"]') &&
          ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
        const tabs = Array.from(e.target.parentElement.querySelectorAll('[role="tab"]'));
        const index = tabs.indexOf(e.target);
        const next = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 :
          (index + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        e.preventDefault();
        tabs[next].focus();
        tabs[next].click();
        return;
      }
      if (runtime.handleMathKey(e, mod)) return;
      // Global Mod+B (Focus Sidebar), Mod+K (Appearance), Mod+, (Settings), Mod+F (In-session Find / Graph Search)
      if (mod && !e.altKey && (e.key === "b" || e.key === "B")) {
        e.preventDefault();
        toggleFocusSidebar();
        return;
      }
      if (mod && !e.altKey && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        runtime.openSettingsModal(document.activeElement, { tab: "api", subtab: "appearance" });
        return;
      }
      if (mod && !e.altKey && e.key === ",") {
        e.preventDefault();
        runtime.openSettingsModal(document.activeElement);
        return;
      }
      if (mod && !e.altKey && !runtime.modalOpen && !runtime.shortcutsOpen && !runtime.mapZoomOpen && (e.key === "f" || e.key === "F")) {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        if (st.currentView === "harness-graph") {
          const gsInp = document.getElementById("lhGraphSearchInput");
          if (gsInp) {
            e.preventDefault();
            gsInp.focus();
            if (typeof gsInp.select === "function") gsInp.select();
            return;
          }
        } else if (st.currentView === "harness" || st.currentView === "harness-practice") {
          if (document.querySelector(".lh-stream-col")) {
            e.preventDefault();
            runtime.openFindBar();
            return;
          }
        }
      }

      // '?' opens/toggles shortcuts cheat sheet outside typing fields
      if (e.key === "?" && !mod && !e.altKey && !e.isComposing && !isTypingTarget(e.target)) {
        e.preventDefault();
        if (runtime.shortcutsOpen) runtime.closeShortcutsModal();
        else runtime.openShortcutsModal(e.target);
        return;
      }

      // In-session find bar Enter / Shift+Enter
      if (e.target && e.target.id === "lhFindInput" && e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        runtime.stepFindMatch(e.shiftKey ? -1 : 1);
        return;
      }

      // Keyboard activation on SVG graph nodes or theme cards
      if (
        (e.key === "Enter" || e.key === " ") &&
        e.target &&
        e.target.getAttribute &&
        e.target.getAttribute("role") === "button" &&
        (e.target.getAttribute("data-lh-action") === "graph-inspect-junction" ||
          e.target.getAttribute("data-lh-action") === "select-graph-node" ||
          e.target.getAttribute("data-lh-action") === "select-theme")
      ) {
        e.preventDefault();
        const act = e.target.getAttribute("data-lh-action");
        Promise.resolve(handleActionClick(act, e.target, e)).catch((err) => {
          surfaceUiError(act, err);
        });
        return;
      }

      // Include the mobile workbench drawers in the same keyboard boundary as dialogs.
      if (e.key === "Tab") {
        const id = runtime.shortcutsOpen ? "lhShortcutsBackdrop" : runtime.mapZoomOpen ? "lhMapZoomBackdrop" :
          runtime.modalOpen ? "lhModalBackdrop" : null;
        const backdrop = id ? document.getElementById(id) :
          document.querySelector('.lh-workbench [role="dialog"][aria-modal="true"]');
        if (backdrop) {
          const focusables = Array.from(
            backdrop.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]')
          ).filter(el => {
            if (el.tabIndex < 0 || el.matches(':disabled, input[type="hidden"]') || el.closest('[hidden], [inert]')) return false;
            for (let parent = el; parent !== backdrop; parent = parent.parentElement) {
              if (window.getComputedStyle(parent).display === "none") return false;
              if (parent.matches("details:not([open])") && !parent.querySelector("summary")?.contains(el)) return false;
            }
            return true;
          });
          if (focusables.length) {
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && (document.activeElement === first || !backdrop.contains(document.activeElement))) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && (document.activeElement === last || !backdrop.contains(document.activeElement))) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      }

      // Ctrl/Cmd+Enter in dock or followup submits
      if (mod && e.key === "Enter" && !e.isComposing && e.target) {
        if (e.target.closest && e.target.closest(".lh-dock")) {
          e.preventDefault();
          const btn = document.querySelector('.lh-dock [data-lh-action="submit-answer"]');
          if (btn && !btn.disabled) btn.click();
          return;
        }
        if (e.target.id === "lhFollowupInput") {
          e.preventDefault();
          const btn = document.querySelector('[data-lh-action="send-followup"]');
          if (btn && !btn.disabled) btn.click();
          return;
        }
      }

      if (runtime.handleDockKey(e, mod)) return;

      // Enter in side panel input sends (Shift+Enter newline)
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.target && e.target.id === "lhSideInput") {
        e.preventDefault();
        runtime.sendSideQuestion();
      }
    });

    const recordMathTargetFocus = (el) => {
      if (!el || !el.id || !runtime.AI_MATH_INPUT_IDS.has(el.id)) return;
      const start = typeof el.selectionStart === "number" ? el.selectionStart : (el.value || "").length;
      const end = typeof el.selectionEnd === "number" ? el.selectionEnd : start;
      runtime.lastMathInputMeta = { id: el.id, start, end };
      if (runtime.mathPadState.open && runtime.mathPadState.targetId !== el.id) {
        runtime.mathPadState.targetId = el.id;
        runtime.renderMathPad();
      }
    };
    document.addEventListener("focusin", (e) => recordMathTargetFocus(e.target));
    document.addEventListener("keyup", (e) => recordMathTargetFocus(e.target));
    document.addEventListener("select", (e) => recordMathTargetFocus(e.target));
    document.addEventListener("mouseup", (e) => {
      recordMathTargetFocus(e.target);
      runtime.handleSelectionMouseUp(e);
    });
    document.addEventListener("mousedown", (e) => {
      const pop = document.getElementById("lhSelPopover");
      if (pop && pop.classList.contains("open") && !pop.contains(e.target)) {
        runtime.hidePopover();
      }
      const keepFocusActionEl =
        e.target &&
        e.target.closest &&
        e.target.closest(
          '[data-lh-action="insert-math-sym"], [data-lh-action="insert-math-example"], [data-lh-action="math-wrap-inline"], [data-lh-action="math-wrap-display"], [data-lh-action="math-wrap-all-inline"]'
        );
      if (keepFocusActionEl) {
        e.preventDefault();
      }
    });
    if (typeof window.addEventListener === "function") {
      window.addEventListener("scroll", runtime.hidePopover, { passive: true });
      window.addEventListener(
        "resize",
        () => {
          runtime.hidePopover();
          if (!isMobileWorkbenchViewport()) {
            let changed = false;
            if (runtime.wbMobileRailOpen) {
              runtime.wbMobileRailOpen = false;
              runtime.wbMobileRailOpener = null;
              changed = true;
            }
            if (runtime.practiceMobileRailOpen) {
              runtime.practiceMobileRailOpen = false;
              runtime.practiceMobileRailOpener = null;
              changed = true;
            }
            if (changed) refreshIfHarnessView();
          }
          syncMobileScrollLock();
        },
        { passive: true }
      );
    }
  }

  Object.assign(runtime, {
    MATH_PAD_PREFS_KEY, esc, bi, labelAttr, labelText, localizedOption, readinessLabels, svgIcon, md, cssAttrEscape, math, networkInfoState, store,
    themes, ensureStoreIfNeeded, syncMobileScrollLock, ensureStore, renderStoreInitBanner,
    prompts, isMemoryOnlyStorage, normalizeUrl, retryStoreInit, refreshIfHarnessView, llm,
    applyWbRailCollapsed, dockDrafts, dockCollapsedByChat, mdInline, getMcqOrder, confBandHtml,
    getActiveChatForCurrentView, followupCitationsByChat, agent, lastSubmittedDraftByChat,
    isTypingTarget, roleDisplayInfo, mdCited, isMobileWorkbenchViewport,
    renderWbRailToggleBtnHtml, view, streamingMsgIdsByChat, statsPopoverOpenByChat,
    renderValidatedRefChip, knowledge, ensureAgentSub, ensureKnowledgeSub, activeChatByCourse,
    loadStoredId, ACTIVE_CHAT_KEY_PREFIX, setActiveChat, saveStoredId, renderStorageStatusNotice,
    activePracticeChatByCourse, ACTIVE_PRACTICE_KEY_PREFIX, setActivePracticeChat,
    chapterDisplayName, closeWbMobileRail, closePracticeMobileRail, saveBoolPref,
    SESSIONS_COLLAPSED_KEY, PLAN_COLLAPSED_KEY, sideThreadStates, candidateDrafts,
    getCourseGraph, getEvidenceFilters, deriveStateInfo, formatTimestamp, citations,
    getGraphState, graphUi, cardRegistry, MAX_CARD_REGISTRY, saveSidePrefs, getSideState,
    evidenceFilterByCourse
  });

  for (const name of ["mathpad", "modals", "dock", "workbench", "shell"]) {
    LH.uiModules[name](runtime);
  }

  applySidebarCollapsed(runtime.sidebarCollapsed);
  bindDocumentListeners();
  ensureStore().catch(() => {});

  runtime.registerExtension();

  if (window.APP && typeof window.APP.refresh === "function") {
    window.APP.refresh();
  }

  LH.ui = {
    ensureStore,
    retryStoreInit,
    openSettings: runtime.openSettingsModal,
    openAppearance(opener) {
      return runtime.openSettingsModal(opener, { tab: "api", subtab: "appearance" });
    },
    openShortcuts: runtime.openShortcutsModal,
    toggleFocusSidebar,
    closeSettings: runtime.closeSettingsModal,
    openSidePanel: runtime.openSidePanel,
    closeSidePanel: runtime.closeSidePanel,
    openMathPad: runtime.openMathPad,
    closeMathPad: runtime.closeMathPad,
    _renderWorkbench: runtime.renderWorkbench,
    _renderPracticeView: runtime.renderPracticeView,
    _mathHelpers: {
      isCursorInsideMath: runtime.isCursorInsideMath,
      expandMathSnippet: runtime.expandMathSnippet,
      hasMathDelimiters: runtime.hasMathDelimiters,
      hasBareLatexCommand: runtime.hasBareLatexCommand,
      wrapBareMathText: runtime.wrapBareMathText
    },
    selectChat(courseId, chatId) {
      if (courseId && chatId) setActiveChat(courseId, chatId);
      refreshIfHarnessView();
    },
    selectPracticeChat(courseId, chatId) {
      if (courseId && chatId) setActivePracticeChat(courseId, chatId);
      refreshIfHarnessView();
    }
  };
})();

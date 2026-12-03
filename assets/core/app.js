/* ============================================================================
 * Course engine — renders ANY course registered with CourseHub.
 *
 * Routes (hash-based, work over file://):
 *   #/                      course selection home page
 *   #/<courseId>            course overview
 *   #/<courseId>/<view>     view ∈ { practice | past-exams | labs | <chapterKey> }
 *
 * Nothing in this file is specific to a single course: chapter keys, titles,
 * overview text, labs, etc. all come from courses/<id>/course.js and its data.
 * ========================================================================== */
(function () {
  "use strict";

  const Hub = window.CourseHub;
  const BUILTIN_VIEWS = ["overview", "practice", "past-exams", "labs"];

  function preference(key, legacyKey, fallback, allowed) {
    let legacy;
    try { legacy = localStorage.getItem(legacyKey); } catch { /* Storage can be unavailable over file://. */ }
    const value = Hub.storage.get(key, legacy || fallback);
    return allowed.includes(value) ? value : fallback;
  }

  const STATE = {
    courseId: null,
    course: null,
    currentView: "overview",
    currentChapterTab: "concepts",
    langMode: preference("lang", "legacy_course_lang", "bilingual", ["bilingual", "zh", "en"]),
    theme: preference("theme", "legacy_course_theme", "light", ["light", "dark"]),
    masteredIds: {},
    practiceFilterChapter: "all",
    practiceFilterType: "all",
    practiceFilterDiff: "all",
    practiceFilterStatus: "all",
    chapterPracticeFilter: "all",
    selectedExamIndex: 0
  };

  /* ------------------------------------------------------------------ helpers */
  const $ = (id) => document.getElementById(id);
  const escapeHtml = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const C_HEADER_RE = /<(stdio\.h|math\.h|string\.h|ctype\.h|stdlib\.h|iostream|stdbool\.h|limits\.h|time\.h|float\.h|stdint\.h|errno\.h|stddef\.h|assert\.h)>/gi;

  function sanitizeInlineHtml(str) {
    if (str == null) return "";
    const s = String(str);
    if (!s.includes("<")) return s;
    const escapeMathLt = (mathStr) => mathStr.replace(/<([A-Za-z])/g, "&lt;$1");
    const isEscapedAt = (idx) => {
      let bs = 0;
      for (let k = idx - 1; k >= 0 && s[k] === "\\"; k--) bs++;
      return bs % 2 === 1;
    };
    const findClose = (start, closer) => {
      for (let j = start; j < s.length; j++) {
        if (closer === "$" || closer === "$$") {
          if (s[j] === "$" && !isEscapedAt(j)) {
            if (closer === "$$") {
              if (j + 1 < s.length && s[j + 1] === "$") return j;
            } else {
              if (j + 1 >= s.length || s[j + 1] !== "$") return j;
            }
          }
          if (closer === "$" && s[j] === "<" && /^<\/?(?:p|div|ul|ol|li|table|pre)\b/i.test(s.slice(j))) {
            return -1;
          }
        } else {
          if (s[j] === "\\" && s[j + 1] === closer[1] && !isEscapedAt(j)) return j;
        }
      }
      return -1;
    };
    let out = "";
    let i = 0;
    const n = s.length;
    while (i < n) {
      if (s[i] === "<") {
        const blockMatch = s.slice(i).match(/^<(pre|code|svg)(?:\s[^>]*)?>[\s\S]*?<\/\1>/i);
        if (blockMatch) {
          out += blockMatch[1].toLowerCase() === "svg" ? blockMatch[0] : blockMatch[0].replace(C_HEADER_RE, "&lt;$1&gt;");
          i += blockMatch[0].length;
          continue;
        }
        const hdrMatch = s.slice(i).match(/^<(stdio\.h|math\.h|string\.h|ctype\.h|stdlib\.h|iostream|stdbool\.h|limits\.h|time\.h|float\.h|stdint\.h|errno\.h|stddef\.h|assert\.h)>/i);
        if (hdrMatch) {
          out += `&lt;${hdrMatch[1]}&gt;`;
          i += hdrMatch[0].length;
          continue;
        }
      }
      if (s[i] === "\\" && i + 1 < n) {
        if (s[i + 1] === "\\") {
          out += "\\\\";
          i += 2;
          continue;
        }
        if (s[i + 1] === "$") {
          out += "\\$";
          i += 2;
          continue;
        }
        if (s[i + 1] === "[" || s[i + 1] === "(") {
          const closer = s[i + 1] === "[" ? "\\]" : "\\)";
          const end = findClose(i + 2, closer);
          if (end !== -1) {
            out += escapeMathLt(s.slice(i, end + 2));
            i = end + 2;
            continue;
          }
        }
      }
      if (s[i] === "$") {
        if (i + 1 < n && s[i + 1] === "$") {
          const end = findClose(i + 2, "$$");
          if (end !== -1) {
            out += escapeMathLt(s.slice(i, end + 2));
            i = end + 2;
            continue;
          }
        } else {
          const end = findClose(i + 1, "$");
          if (end !== -1) {
            out += escapeMathLt(s.slice(i, end + 1));
            i = end + 1;
            continue;
          }
        }
      }
      out += s[i];
      i += 1;
    }
    return out;
  }

  const manifest = () => (STATE.course ? STATE.course.manifest : {});
  const courseData = () => (STATE.course ? STATE.course.data : {});
  const chapterDefs = () => manifest().chapters || [];
  const chapterKeys = () => chapterDefs().map((c) => c.key);
  const courseLabs = () => (STATE.course ? STATE.course.labs : null);
  const pastExams = () => {
    const pe = courseData().pastExams;
    return pe && Array.isArray(pe.papers) && pe.papers.length ? pe : null;
  };
  const navLabel = (key, fallback) => (manifest().nav && manifest().nav[key]) || fallback;

  let masteryWriteSeq = 0;

  function masteredMapToArray(map) {
    return Object.keys(map || {}).filter(id => Boolean(map[id])).sort();
  }

  function normalizeMasteredMap(raw) {
    const out = Object.create(null);
    const ids = Array.isArray(raw) ? raw : raw?.ids;
    if (Array.isArray(ids)) {
      for (const id of ids) {
        if (typeof id === "string" && id.trim()) out[id] = true;
      }
    } else if (raw && typeof raw === "object") {
      for (const id of Object.keys(raw)) {
        if (raw[id] === true) out[id] = true;
      }
    }
    return out;
  }

  function sameMasteredSet(a, b) {
    const left = masteredMapToArray(a);
    const right = masteredMapToArray(b);
    return left.length === right.length && left.every((id, i) => id === right[i]);
  }

  async function saveMasteredToHarness(courseId, ids) {
    const store = window.LearnHarness?.store;
    if (typeof store?.saveHubMastery !== "function") return;
    try {
      if (typeof store.init === "function") await store.init();
      await store.saveHubMastery(courseId, ids);
    } catch (err) {
      console.warn("[CourseHub] saveHubMastery failed:", err);
    }
  }

  function saveMastered() {
    masteryWriteSeq++;
    if (STATE.courseId) {
      Hub.storage.courseSet(STATE.courseId, "mastered", STATE.masteredIds);
      saveMasteredToHarness(STATE.courseId, masteredMapToArray(STATE.masteredIds));
    }
    updateProgressUI();
  }

  async function hydrateMasteredFromHarness(courseId) {
    const store = window.LearnHarness?.store;
    if (typeof store?.getHubMastery !== "function") return;
    const expectedSeq = masteryWriteSeq;
    const targetCourse = courseId;
    try {
      if (typeof store.init === "function") await store.init();
      if (STATE.courseId !== targetCourse || masteryWriteSeq !== expectedSeq) return;
      const remote = await Promise.resolve(store.getHubMastery(targetCourse));
      if (STATE.courseId !== targetCourse || masteryWriteSeq !== expectedSeq) return;
      const localArr = masteredMapToArray(STATE.masteredIds);
      if (remote == null) {
        if (localArr.length) await saveMasteredToHarness(targetCourse, localArr);
        return;
      }
      const remoteMap = normalizeMasteredMap(remote);
      const remoteArr = masteredMapToArray(remoteMap);
      const isExplicitRecord = typeof remote === "object" && !Array.isArray(remote) && Boolean(remote.updatedAt || remote.revision);
      if (!remoteArr.length && localArr.length && !isExplicitRecord) {
        await saveMasteredToHarness(targetCourse, localArr);
        return;
      }
      if (sameMasteredSet(STATE.masteredIds, remoteMap)) return;
      STATE.masteredIds = remoteMap;
      Hub.storage.courseSet(targetCourse, "mastered", STATE.masteredIds);
      updateProgressUI();
      if (STATE.currentView === "overview" || STATE.currentView === "practice" ||
          (chapterKeys().includes(STATE.currentView) && STATE.currentChapterTab === "practice")) {
        render();
      }
    } catch (err) {
      console.warn("[CourseHub] getHubMastery failed:", err);
    }
  }

  function getAllPracticeQuestions() {
    const list = [];
    chapterKeys().forEach((key) => {
      const ch = courseData()[key];
      if (ch && Array.isArray(ch.practiceQuestions)) {
        ch.practiceQuestions.forEach((q) => {
          list.push({ ...q, chapterId: key, chapterTitleZh: ch.titleZh, chapterTitleEn: ch.titleEn });
        });
      }
    });
    return list;
  }

  function updateProgressUI() {
    const pill = $("progressPill");
    const allQ = getAllPracticeQuestions();
    const done = allQ.filter((q) => STATE.masteredIds[q.id]).length;
    const summary = `${done} / ${allQ.length}`;
    if (pill) {
      pill.style.display = STATE.course ? "" : "none";
      const label = uiText("已掌握", "Mastered");
      $("masteredLabel").textContent = label;
      pill.title = uiText("打开题库", "Open practice bank");
      pill.setAttribute("aria-label", `${label} ${summary}. ${pill.title}`);
    }
    const el = $("masteredCountText");
    if (el) el.textContent = summary;
    const sbCount = document.querySelector(".mobile-mastered-count");
    if (sbCount) sbCount.textContent = summary;
  }

  /* ------------------------------------------------------------------ mobile drawer & search */
  const MOBILE_DRAWER_BP = 960;

  function isMobileViewport() {
    return typeof window !== "undefined" && window.innerWidth <= MOBILE_DRAWER_BP;
  }

  const expandedSummaries = new Set();

  function uiText(zh, en, bilingual = `${zh} · ${en}`) {
    if (STATE.langMode === "en") return en || zh;
    if (STATE.langMode === "zh") return zh || en;
    return bilingual;
  }

  function readingLabel(zh, en, both = `${zh} · ${en}`) {
    return `<span data-reading-zh="${escapeHtml(zh)}" data-reading-en="${escapeHtml(en)}" data-reading-both="${escapeHtml(both)}">${sanitizeInlineHtml(uiText(zh, en, both))}</span>`;
  }

  function groupLabel(key, zh, en) {
    const label = navLabel(key, `${zh} · ${en}`);
    const split = label.indexOf(" · ");
    return split < 0 ? label : uiText(label.slice(0, split), label.slice(split + 3));
  }

  function compactLabel(zh, en) {
    return `<span class="compact-zh" lang="zh-CN">${sanitizeInlineHtml(zh)}</span><span class="compact-en" lang="en">${sanitizeInlineHtml(en || zh)}</span>`;
  }

  function mobileHeading(zh, en, metaZh, metaEn) {
    return `<div class="mobile-page-heading"><h2>${compactLabel(zh, en)}</h2><p>${compactLabel(metaZh, metaEn)}</p></div>`;
  }

  function summaryToggle(id, zh, en) {
    return `<button type="button" class="study-summary-toggle" aria-controls="${id}" aria-expanded="${expandedSummaries.has(id)}" onclick="window.APP.toggleSummary(this)">
      ${compactLabel(zh, en)} ${iconSvg("chevronUp", 16)}
    </button>`;
  }

  let searchTimer = null;
  let searchOpener = null;

  function cancelSearch() {
    clearTimeout(searchTimer);
    searchTimer = null;
  }

  function runSearch() {
    cancelSearch();
    if (!STATE.course || parseHash().courseId !== STATE.courseId) return;
    render();
    if (isMobileViewport()) window.scrollTo({ top: 0, behavior: "instant" });
  }

  function syncSearchClearBtn() {
    const clearBtn = $("searchClearBtn");
    const input = $("globalSearchInput");
    const header = $("appHeader");
    if (!clearBtn) return;
    const hasText = Boolean(input && input.value.length > 0);
    const mobileOpen = Boolean(header && header.classList.contains("mobile-search-open"));
    clearBtn.hidden = !(hasText || mobileOpen);
  }

  function openMobileSearch() {
    if (!STATE.course) return;
    closeMobileDrawer(false);
    const header = $("appHeader");
    const btn = $("mobileSearchBtn");
    const input = $("globalSearchInput");
    if (header) header.classList.add("mobile-search-open");
    document.body.classList.add("mobile-search-open");
    if (btn) btn.setAttribute("aria-expanded", "true");
    syncSearchClearBtn();
    input?.focus({ preventScroll: true });
  }

  function closeMobileSearch(restoreFocus) {
    const header = $("appHeader");
    const btn = $("mobileSearchBtn");
    const wasOpen = Boolean(header && header.classList.contains("mobile-search-open"));
    if (header) header.classList.remove("mobile-search-open");
    document.body.classList.remove("mobile-search-open");
    if (btn) btn.setAttribute("aria-expanded", "false");
    syncSearchClearBtn();
    if (restoreFocus && wasOpen && btn) btn.focus();
  }

  function toggleMobileSearch() {
    const header = $("appHeader");
    if (header && header.classList.contains("mobile-search-open")) closeMobileSearch(true);
    else openMobileSearch();
  }

  let drawerOpener = null;
  function openMobileDrawer() {
    if (!isMobileViewport() || $("appSidebar")?.classList.contains("open")) return;
    drawerOpener = document.activeElement;
    closeMobileSearch(false);
    const sb = $("appSidebar");
    const bd = $("sidebarBackdrop");
    const btn = $("mobileMenuBtn");
    if (!sb) return;
    sb.classList.add("open");
    if (bd) bd.classList.add("open");
    if (isMobileViewport()) {
      document.body.classList.add("mobile-drawer-open");
      $("appHeader").inert = true;
      document.querySelector(".app-main").inert = true;
      sb.setAttribute("role", "dialog");
      sb.setAttribute("aria-modal", "true");
    }
    if (btn) btn.setAttribute("aria-expanded", "true");
    const focusTarget = sb.querySelector(".mobile-drawer-close, .mobile-course-switcher, .nav-item.active, .nav-item");
    focusTarget?.focus({ preventScroll: true });
  }

  function closeMobileDrawer(restoreFocus) {
    const sb = $("appSidebar");
    const bd = $("sidebarBackdrop");
    const btn = $("mobileMenuBtn");
    const wasOpen = Boolean(sb && sb.classList.contains("open"));
    if (sb) sb.classList.remove("open");
    if (bd) bd.classList.remove("open");
    if (document.body.classList.contains("mobile-drawer-open")) {
      $("appHeader").inert = false;
      document.querySelector(".app-main").inert = false;
      sb.removeAttribute("role");
      sb.removeAttribute("aria-modal");
    }
    document.body.classList.remove("mobile-drawer-open");
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (wasOpen && restoreFocus) {
      const opener = drawerOpener?.isConnected && drawerOpener !== document.body ? drawerOpener : btn;
      opener?.focus({ preventScroll: true });
    }
    drawerOpener = null;
  }

  function toggleMobileDrawer() {
    const sb = $("appSidebar");
    if (sb && sb.classList.contains("open")) closeMobileDrawer(true);
    else openMobileDrawer();
  }

  function renderMathAttempt(container, attempt) {
    if (!container) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false }
          ],
          throwOnError: false,
          trust: false
        });
      } catch (e) {
        console.warn("KaTeX render warning:", e);
      }
    } else if (attempt < 40) {
      setTimeout(() => renderMathAttempt(container, attempt + 1), 250);
    }
  }

  function renderMathInContainer(container) {
    if (container?.closest?.(".lab-output")) wrapScrollableTables(container);
    renderMathAttempt(container, 0);
  }

  /** Accepts HTML, or plain text with **bold** and blank-line paragraphs. */
  function formatRichText(str) {
    if (!str) return "";
    let s = sanitizeInlineHtml(String(str));
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    if (!/<(p|ul|ol|div|table|li)\b/i.test(s)) {
      s = s.replace(/\n\n+/g, "</p><p>").replace(/\n/g, "<br/>");
      s = `<p>${s}</p>`;
    }
    return s;
  }

  function bilingualBlock(enHtml, zhHtml) {
    return `
      <div class="bilingual-grid math-rich">
        <div class="lang-col en-col en-block-secondary">
          <span class="lang-badge en">English</span>
          <div>${formatRichText(enHtml)}</div>
        </div>
        <div class="lang-col zh-col zh-block">
          <span class="lang-badge zh">中文精讲</span>
          <div>${formatRichText(zhHtml)}</div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------ monochrome bespoke SVG icons */
  const ICONS = {
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    bookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    scroll: '<path d="M19 20H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9l4 4v11a2 2 0 0 1-1 1.73"/><path d="M15 3v4h4"/><path d="M9 11h6"/><path d="M9 15h4"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v5.5L5.2 17.6A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-2.9L14 8.5V3"/><path d="M7.5 14.5h9"/>',
    bot: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M9 16.5h6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M21 20H3"/>',
    flame: '<path d="M12 3c2.5 3.2 5 5.6 5 9a5 5 0 1 1-10 0c0-2.1 1-4 2.5-5.8.2 1.7 1.1 2.8 2.5 3.3-.6-2.2-.3-4.3 0-6.5Z"/>',
    pin: '<path d="m12 17 0 5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6a1 1 0 0 1 1-1h.5V3h-9v2H8a1 1 0 0 1 1 1Z"/>',
    chevronUp: '<path d="m18 15-6-6-6 6"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L21 8l-3-3"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A6 6 0 1 0 7.5 11.5c.76.76 1.23 1.52 1.41 2.5"/>',
    ruler: '<path d="M21.3 8.7 15.3 2.7a1 1 0 0 0-1.4 0L2.7 13.9a1 1 0 0 0 0 1.4l6 6a1 1 0 0 0 1.4 0L21.3 10.1a1 1 0 0 0 0-1.4Z"/><path d="m7.5 10.5 2 2"/><path d="m10.5 7.5 2 2"/><path d="m13.5 4.5 2 2"/><path d="m4.5 13.5 2 2"/>',
    warn: '<path d="m12 3 9 16H3L12 3z"/><path d="M12 10v4"/><circle cx="12" cy="16.75" r=".6" fill="currentColor"/>',
    star: '<polygon points="12 3 14.8 8.7 21 9.6 16.5 14 17.6 20.2 12 17.3 6.4 20.2 7.5 14 3 9.6 9.2 8.7 12 3"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    construct: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 7v10"/><path d="M17 7v10"/><path d="m7 17 10-10"/>',
    menu: '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>'
  };

  const EMOJI_ICON_MAP = {
    "\u{1F4DA}": "book",
    "\u{1F4D8}": "book",
    "\u{1F4D6}": "bookOpen",
    "\u{1F3E0}": "home",
    "\u{1F50D}": "search",
    "\u{1F3C6}": "trophy",
    "\u{1F9ED}": "compass",
    "\u{1F3AF}": "target",
    "\u{1F4DC}": "scroll",
    "\u{1F9EA}": "flask",
    "\u{1F916}": "bot",
    "\u{1F464}": "user",
    "\u2795": "plus",
    "\u{1F4DD}": "note",
    "\u{1F4CA}": "chart",
    "\u{1F525}": "flame",
    "\u{1F4CC}": "pin",
    "\u{1F53C}": "chevronUp",
    "\u{1F511}": "key",
    "\u26A1": "bolt",
    "\u{1F4A1}": "bulb",
    "\u{1F4D0}": "ruler",
    "\u26A0\uFE0F": "warn",
    "\u26A0": "warn",
    "\u{1F31F}": "star",
    "\u2606": "star",
    "\u{1F6A7}": "construct",
    "\u{1F4A5}": "bolt",
    "\u2630": "menu"
  };

  const EMOJI_CHAR_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u23F3\u2B50\u26A0\u2726\u2606\uFE0F]/gu;

  function iconSvg(name, size = 16) {
    const body = ICONS[name] || ICONS.book;
    return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function renderMetaIcon(raw, fallback = "book", size = 16) {
    const s = raw == null ? "" : String(raw).trim();
    if (!s) return iconSvg(fallback, size);
    if (EMOJI_ICON_MAP[s]) return iconSvg(EMOJI_ICON_MAP[s], size);
    if (EMOJI_CHAR_RE.test(s)) {
      const stripped = s.replace(EMOJI_CHAR_RE, "").trim();
      if (!stripped) return iconSvg(fallback, size);
      return `<span class="meta-glyph" aria-hidden="true">${escapeHtml(stripped)}</span>`;
    }
    if (s.length <= 4) {
      return `<span class="meta-glyph" aria-hidden="true">${escapeHtml(s)}</span>`;
    }
    return iconSvg(fallback, size);
  }

  function stripLeadingEmoji(str) {
    return String(str == null ? "" : str).replace(EMOJI_CHAR_RE, "").trim();
  }

  function emptyState(titleZh, textZh) {
    return `
      <div class="empty-state">
        <div class="empty-state-illustration" aria-hidden="true">
          <svg width="84" height="64" viewBox="0 0 84 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="10" y="14" width="64" height="40" rx="6" opacity="0.35"/>
            <path d="M22 24h16a4 4 0 0 1 4 4v18a3 3 0 0 0-3-3H22z"/>
            <path d="M62 24H46a4 4 0 0 0-4 4v18a3 3 0 0 1 3-3h17z"/>
            <circle cx="42" cy="14" r="3"/>
          </svg>
        </div>
        <h3>${titleZh}</h3>
        <p>${textZh || ""}</p>
      </div>`;
  }

  /* ------------------------------------------------------------------ extensions */
  function getExtensions() {
    return typeof Hub.extensions === "function" ? Hub.extensions() : [];
  }

  function buildExtContext() {
    return {
      courseId: STATE.courseId,
      view: STATE.currentView,
      course: STATE.course,
      state: STATE,
      helpers: {
        escapeHtml,
        bilingualBlock,
        formatRichText,
        renderMathInContainer
      }
    };
  }

  function getExtensionViews() {
    const views = [];
    getExtensions().forEach((ext) => {
      if (!ext || !ext.views) return;
      Object.keys(ext.views).forEach((viewId) => {
        const def = ext.views[viewId];
        if (def && typeof def.render === "function") {
          views.push({ viewId, def, ext });
        }
      });
    });
    return views;
  }

  function findExtensionView(viewId) {
    return getExtensionViews().find((v) => v.viewId === viewId) || null;
  }

  function stripTags(str) {
    if (!str) return "";
    return String(str)
      .replace(/<!--[\s\S]*?-->|<\/?[A-Za-z][A-Za-z0-9-]*(?:\s[^<>]*)?\/?>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  function visibleFromPair(en, zh) {
    return [stripTags(en), stripTags(zh)].filter(Boolean).join("\n");
  }

  function renderCardActions(card) {
    const exts = getExtensions();
    if (!exts.length) return "";
    const ctx = buildExtContext();
    const parts = [];
    exts.forEach((ext) => {
      if (!ext || typeof ext.cardActions !== "function") return;
      try {
        const html = ext.cardActions(card, ctx);
        if (html) parts.push(String(html));
      } catch (e) {
        console.error("[ext:cardActions]", e);
      }
    });
    const combined = parts.join("");
    return combined ? `<div class="lh-card-slot">${combined}</div>` : "";
  }

  function renderHeaderExtensions() {
    const exts = getExtensions().filter((e) => e && typeof e.headerControls === "function");
    if (!exts.length) {
      const existing = $("lhHeaderSlot");
      if (existing) existing.innerHTML = "";
      return;
    }
    const ctx = buildExtContext();
    const parts = [];
    exts.forEach((ext) => {
      try {
        const html = ext.headerControls(ctx);
        if (html) parts.push(String(html));
      } catch (e) {
        console.error("[ext:headerControls]", e);
      }
    });
    const combined = parts.join("");
    if (!combined) {
      const existing = $("lhHeaderSlot");
      if (existing) existing.innerHTML = "";
      return;
    }
    let slot = $("lhHeaderSlot");
    if (!slot) {
      const controls = document.querySelector(".header-controls");
      if (!controls) return;
      slot = document.createElement("div");
      slot.id = "lhHeaderSlot";
      slot.className = "lh-header-slot";
      controls.insertBefore(slot, controls.firstChild);
    }
    slot.innerHTML = combined;
  }

  /* ------------------------------------------------------------------ router */
  function parseHash() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(part => {
      try { return decodeURIComponent(part); } catch { return part; }
    });
    const practiceLink = parts[1] === "harness" && parts[2] === "practice" && parts[3];
    return { courseId: parts[0] || null, view: practiceLink ? "harness-practice" : parts[1] || "overview" };
  }

  function buildHash(courseId, view) {
    if (!courseId) return "#/";
    return `#/${encodeURIComponent(courseId)}${view && view !== "overview" ? "/" + encodeURIComponent(view) : ""}`;
  }

  function activateCourse(rec) {
    STATE.courseId = rec.id;
    STATE.course = rec;
    STATE.masteredIds = normalizeMasteredMap(Hub.storage.courseGet(rec.id, "mastered", {}));
    STATE.currentChapterTab = "concepts";
    STATE.practiceFilterChapter = "all";
    STATE.practiceFilterType = "all";
    STATE.practiceFilterDiff = "all";
    STATE.practiceFilterStatus = "all";
    STATE.chapterPracticeFilter = "all";
    STATE.selectedExamIndex = 0;
    // Labs' inline onclick handlers call window.APP_LABS.*; legacy data may read window.MATH_COURSE_DATA.
    window.APP_LABS = rec.labs || null;
    window.MATH_COURSE_DATA = rec.data;
    Hub.storage.set("lastCourse", rec.id);
    masteryWriteSeq++;
    hydrateMasteredFromHarness(rec.id);
  }

  function deactivateCourse() {
    STATE.courseId = null;
    STATE.course = null;
    STATE.masteredIds = {};
    window.APP_LABS = null;
    window.MATH_COURSE_DATA = null;
  }

  let routeToken = 0;
  async function route() {
    const token = ++routeToken;
    const requestedHash = location.hash;
    cancelSearch();
    searchOpener = null;
    expandedSummaries.clear();
    const { courseId, view } = parseHash();
    const search = $("globalSearchInput");
    if (search) search.value = "";
    closeMobileSearch(false);
    closeMobileDrawer(true);

    if (!courseId) {
      deactivateCourse();
      renderShell();
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const rec = Hub.get(courseId);
    if (!rec || !rec.manifest) {
      deactivateCourse();
      renderShell();
      $("mainContent").innerHTML = emptyState(`未找到课程 “${escapeHtml(courseId)}”`, `请检查 <code>courses/registry.js</code>。<br/><a href="#/">← 返回课程中心</a>`);
      emitRoute("not-found");
      return;
    }

    if (STATE.courseId !== courseId) {
      // Stop interactions and pending mastery reads for the course being left.
      deactivateCourse();
      renderShell();
      const meta = rec.manifest.meta;
      const loadingTitle = escapeHtml(uiText(meta.titleZh || rec.id, meta.titleEn || rec.id));
      $("mainContent").innerHTML = `
        <div class="hub-skeleton" aria-busy="true" aria-label="${uiText("正在加载", "Loading")} ${loadingTitle}">
          <div class="hub-skeleton-hero">
            <div class="hub-skeleton-line w-32"></div>
            <div class="hub-skeleton-line w-65 h-lg"></div>
            <div class="hub-skeleton-line w-48"></div>
          </div>
          <div class="hub-skeleton-grid">
            <div class="hub-skeleton-card">
              <div class="hub-skeleton-line w-40"></div>
              <div class="hub-skeleton-line w-75 h-md"></div>
              <div class="hub-skeleton-line w-60"></div>
            </div>
            <div class="hub-skeleton-card">
              <div class="hub-skeleton-line w-35"></div>
              <div class="hub-skeleton-line w-70 h-md"></div>
              <div class="hub-skeleton-line w-55"></div>
            </div>
          </div>
        </div>`;
      await Hub.loadCourse(courseId);
      if (token !== routeToken || location.hash !== requestedHash) return;
      activateCourse(rec);
    }

    const normalizedView = view === "exams" && pastExams() ? "past-exams" : view;
    const valid = BUILTIN_VIEWS.includes(normalizedView) || chapterKeys().includes(normalizedView) || Boolean(findExtensionView(normalizedView));
    STATE.currentView = valid ? normalizedView : "overview";
    renderShell();
    closeMobileDrawer(false);
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ------------------------------------------------------------------ shell (header + sidebar) */
  function navItem({ target, course, icon, zh, en, active }) {
    const attr = course !== undefined ? `data-course="${escapeHtml(course)}"` : `data-target="${escapeHtml(target)}"`;
    return `
      <button type="button" class="nav-item ${active ? "active" : ""}" ${attr}${active ? ' aria-current="page"' : ""}>
        <span class="nav-icon">${icon}</span>
        <span class="nav-text">
          <span class="nav-title-zh" lang="zh-CN">${zh}</span>
          <span class="nav-title-en" lang="en">${en || ""}</span>
        </span>
      </button>`;
  }

  function courseOptions(courses) {
    const options = courses.map(({ id, manifest: { meta } }) => {
      const title = uiText(meta.titleZh || id, meta.titleEn || id);
      return `<option value="${escapeHtml(id)}" ${id === STATE.courseId ? "selected" : ""}>${escapeHtml(title)}</option>`;
    });
    return `<option value="">${uiText("全部课程", "All courses")}</option>` + options.join("");
  }

  function renderMobileDrawerTools(courses) {
    const allQ = STATE.course ? getAllPracticeQuestions() : [];
    const done = STATE.course ? allQ.filter((q) => STATE.masteredIds[q.id]).length : 0;

    return `
      <div class="mobile-drawer-header">
        <span class="mobile-drawer-title">${iconSvg("book", 16)} <span>${uiText("课程导航", "Navigation")}</span></span>
        <button type="button" class="mobile-drawer-close" data-drawer-close aria-label="${uiText("关闭导航菜单", "Close navigation")}">${iconSvg("close", 18)}</button>
      </div>
      <div class="mobile-drawer-tools">
        <label class="mobile-drawer-field">
          <span class="mobile-drawer-label">${uiText("切换课程", "Switch course")}</span>
          <select class="course-switcher mobile-course-switcher" aria-label="${uiText("切换课程", "Switch course")}">${courseOptions(courses)}</select>
        </label>
        <div class="mobile-drawer-field">
          <span class="mobile-drawer-label">${uiText("阅读语言", "Reading language")}</span>
          <div class="lang-switcher mobile-lang-switcher" role="group" aria-label="${uiText("阅读语言", "Reading language")}">
            <button type="button" class="lang-btn ${STATE.langMode === "bilingual" ? "active" : ""}" data-lang="bilingual">中英对照</button>
            <button type="button" class="lang-btn ${STATE.langMode === "zh" ? "active" : ""}" data-lang="zh">中文精读</button>
            <button type="button" class="lang-btn ${STATE.langMode === "en" ? "active" : ""}" data-lang="en">English</button>
          </div>
        </div>
        ${
          STATE.course
            ? `<button type="button" class="mobile-progress-btn" data-mobile-progress>
                <span class="mobile-progress-left">${iconSvg("trophy", 16)} <span>${uiText("题库掌握进度", "Practice mastery")}</span></span>
                <span class="mobile-mastered-count tabular-nums">${done} / ${allQ.length}</span>
              </button>`
            : ""
        }
      </div>
    `;
  }

  function renderSidebar() {
    const sb = $("appSidebar");
    if (!sb) return;
    const courses = Hub.list();
    const mobileToolsHtml = renderMobileDrawerTools(courses);

    if (!STATE.course) {
      sb.innerHTML = `
        ${mobileToolsHtml}
        <div class="sidebar-group-label">${uiText("全部课程", "All courses")}</div>
        ${courses
          .map((r) =>
            navItem({ course: r.id, icon: renderMetaIcon(r.manifest.meta.icon, "book", 16), zh: r.manifest.meta.titleZh || r.id, en: r.manifest.meta.titleEn || r.manifest.meta.code })
          )
          .join("")}
      `;
      return;
    }

    const v = STATE.currentView;
    const hasPractice = getAllPracticeQuestions().length > 0;
    const extViews = getExtensionViews();
    const extViewsHtml = extViews.length
      ? `
      <div class="sidebar-group-label">${uiText("AI 伴学", "AI Tutor")}</div>
      ${extViews.map(({ viewId, def }) => navItem({ target: viewId, icon: renderMetaIcon(def.icon, "bot", 16), zh: def.navZh || viewId, en: def.navEn || "", active: v === viewId })).join("")}`
      : "";
    sb.innerHTML = `
      ${mobileToolsHtml}
      <div class="sidebar-group-label">${groupLabel("overviewGroup", "总览与真题中心", "Overview")}</div>
      ${navItem({ target: "overview", icon: iconSvg("compass", 16), zh: navLabel("overviewZh", "课程总览与考情雷达"), en: navLabel("overviewEn", "Syllabus &amp; Exam Habits"), active: v === "overview" })}
      ${hasPractice ? navItem({ target: "practice", icon: iconSvg("target", 16), zh: navLabel("practiceZh", "分类强化题库与自测"), en: navLabel("practiceEn", "All Practice &amp; Quiz Bank"), active: v === "practice" }) : ""}
      ${pastExams() ? navItem({ target: "past-exams", icon: iconSvg("scroll", 16), zh: navLabel("pastExamsZh", "历年真题全解"), en: navLabel("pastExamsEn", "Past Exam Papers"), active: v === "past-exams" }) : ""}

      <div class="sidebar-group-label">${groupLabel("chaptersGroup", "章节精讲", "Chapters")}</div>
      ${chapterDefs().map((c) => navItem({ target: c.key, icon: renderMetaIcon(c.icon, "book", 16), zh: c.navZh || c.key, en: c.navEn, active: v === c.key })).join("")}

      ${
        courseLabs()
          ? `<div class="sidebar-group-label">${groupLabel("labsGroup", "交互式实验室", "Quick Labs")}</div>
             ${navItem({ target: "labs", icon: iconSvg("flask", 16), zh: navLabel("labsZh", "交互实验室汇总"), en: navLabel("labsEn", "Interactive Sandbox"), active: v === "labs" })}`
          : ""
      }${extViewsHtml}

      <div class="sidebar-group-label">${uiText("课程中心", "Course hub")}</div>
      ${navItem({ course: "", icon: iconSvg("home", 16), zh: "返回全部课程", en: "All Courses" })}
    `;
  }

  function renderShell() {
    const site = Hub.site();
    const m = STATE.course ? manifest() : null;
    const brand = (m && m.brand) || {};
    const badge = $("brandBadge");
    const title = $("brandTitle");
    const mobileTitle = $("mobileBrandTitle");
    const sub = $("brandSubtitle");
    if (badge) badge.innerHTML = renderMetaIcon(brand.badge || (m && m.meta.icon) || site.badge || "", "book", 18);
    const zhTitle = m ? m.meta.titleZh || m.id : site.titleZh || "课程中心";
    const enTitle = m ? m.meta.titleEn || m.id : site.titleEn || "Course Hub";
    if (title) title.textContent = uiText(zhTitle, enTitle, brand.titleZh || `${zhTitle} · ${enTitle}`);
    if (mobileTitle) mobileTitle.textContent = m ? uiText(zhTitle, m.meta.code || enTitle, zhTitle) : uiText("课程中心", "Course Hub", "课程中心");
    if (sub) sub.textContent = m
      ? uiText(m.meta.descZh || zhTitle, brand.subtitle || m.meta.descEn || enTitle, brand.subtitle || m.meta.descEn || "")
      : uiText("讲义精讲 · 真题题库 · 交互实验室", "Lecture notes, past papers & interactive labs", site.subtitle || "");
    document.title = uiText(zhTitle, enTitle);

    const back = document.querySelector(".brand-logo");
    if (back) back.title = uiText("返回课程中心", "Back to course hub");
    const labels = {
      appSidebar: uiText("课程导航", "Course navigation"),
      mobileMenuBtn: uiText("打开课程导航", "Open course navigation"),
      courseSwitcher: uiText("切换课程", "Switch course"),
      mobileSearchBtn: uiText("搜索课程内容", "Search course"),
      globalSearchInput: uiText("搜索课程内容", "Search course"),
      searchClearBtn: uiText("清除或关闭搜索", "Clear or close search")
    };
    for (const [id, label] of Object.entries(labels)) {
      const control = $(id);
      if (!control) continue;
      control.setAttribute("aria-label", label);
      if (control.hasAttribute("title")) control.title = label;
    }
    const searchWrap = $("searchWrapper");
    if (searchWrap) searchWrap.style.display = STATE.course ? "" : "none";
    const mobileSearchBtn = $("mobileSearchBtn");
    if (mobileSearchBtn) mobileSearchBtn.style.display = STATE.course ? "" : "none";
    if (!STATE.course) closeMobileSearch(false);
    const search = $("globalSearchInput");
    if (search) {
      const zh = m?.searchPlaceholderZh || m?.searchPlaceholder?.split(/\s*\(e\.g\./i)[0] || "搜索课程内容…";
      const en = m?.searchPlaceholderEn || "Search this course…";
      search.placeholder = uiText(zh, en, `${zh} · ${en}`);
    }
    syncSearchClearBtn();

    const sw = $("courseSwitcher");
    if (sw) {
      sw.innerHTML = courseOptions(Hub.list());
      sw.value = STATE.courseId || "";
    }

    renderSidebar();
    applyLang();
    updateProgressUI();
    renderHeaderExtensions();
  }

  /* ------------------------------------------------------------------ views: hub home */
  function renderHome() {
    const site = Hub.site();
    const courses = Hub.list();
    const totalChapters = courses.reduce((sum, r) => sum + ((r.manifest.chapters || []).length), 0);
    const activeCount = courses.filter((r) => r.manifest.status !== "draft").length;
    const cards = courses
      .map((r) => {
        const m = r.manifest;
        const meta = m.meta || {};
        const mastered = Object.keys(normalizeMasteredMap(Hub.storage.courseGet(r.id, "mastered", {}))).length;
        const tags = (meta.tags || []).map((t) => `<span class="q-badge source">${escapeHtml(t)}</span>`).join(" ");
        return `
          <a class="chapter-overview-card" href="${buildHash(r.id, "overview")}">
            <div>
              <div class="card-top-row">
                <span class="course-card-icon">${renderMetaIcon(meta.icon, "book", 18)}</span>
                <span class="card-badges-row">
                  ${meta.code ? `<span class="q-badge source">${escapeHtml(meta.code)}</span>` : ""}
                  ${m.status === "draft" ? `<span class="status-badge draft">${uiText("建设中", "Draft")}</span>` : `<span class="status-badge active">${uiText("可学习", "Ready")}</span>`}
                </span>
              </div>
              <h3 class="card-heading">${sanitizeInlineHtml(uiText(meta.titleZh || r.id, meta.titleEn || r.id, meta.titleZh || r.id))}</h3>
              <p class="card-title-en bilingual-only">${sanitizeInlineHtml(meta.titleEn || "")}</p>
              <p class="zh-block card-desc-zh">${sanitizeInlineHtml(meta.descZh || "")}</p>
              <p class="en-block-secondary card-desc-en">${sanitizeInlineHtml(meta.descEn || "")}</p>
              <div class="card-tags-row">${tags}</div>
            </div>
            <div class="card-footer-row">
              <span class="card-meta-line">${iconSvg("book", 14)} <span class="tabular-nums">${(m.chapters || []).length}</span> ${uiText("章", "chapters", "章")} <span class="course-attribution">${meta.lecturer ? `<span class="meta-sep">·</span> ${iconSvg("user", 14)} ${escapeHtml(meta.lecturer)}` : ""} ${meta.term ? `<span class="meta-sep">·</span> ${escapeHtml(meta.term)}` : ""}</span></span>
              <span class="card-mastered-link">${uiText("已掌握", "Mastered", "已掌握")} <span class="tabular-nums">${mastered}</span> ${iconSvg("arrowRight", 14)}</span>
            </div>
          </a>`;
      })
      .join("");

    return `
      ${mobileHeading("课程目录", "Courses", `${courses.length} 门课程 · ${totalChapters} 章`, `${courses.length} courses · ${totalChapters} chapters`)}
      ${summaryToggle("hub-details", "学习说明", "Study guide")}
      <div class="study-summary-panel hero-banner hero-split" id="hub-details">
        <div class="hero-split-main">
          <div class="hero-badge-row">
            <span class="hero-tag tabular-nums">${uiText(`${courses.length} 门课程`, `${courses.length} courses`)}</span>
            <span class="hero-tag exam-weight">${uiText("中英对照 · 讲义精讲 · 真题题库 · 交互实验室", "Lecture notes, past papers and labs", "中英对照 · 讲义精讲 · 真题题库 · 交互实验室")}</span>
          </div>
          <h2>${sanitizeInlineHtml(uiText(site.titleZh || "课程中心", site.titleEn || "Course Hub"))}</h2>
          <p class="hero-sub">${sanitizeInlineHtml(uiText("讲义精讲 · 真题题库 · 交互实验室", "Lecture notes, past papers and interactive labs", site.subtitle || ""))}</p>
        </div>
        <div class="hero-split-rail">
          <div class="takeaways-box">
            <div class="takeaways-title">${iconSvg("compass", 15)} ${uiText("学习导航", "Hub overview")}</div>
            <div class="takeaways-grid">
              <div class="takeaway-item"><div>${uiText(`${activeCount} / ${courses.length} 门课程已就绪，共 ${totalChapters} 章。`, `${activeCount} of ${courses.length} courses are ready, with ${totalChapters} chapters.`, `${activeCount} / ${courses.length} 门课程已就绪，共 ${totalChapters} 章。`)}</div></div>
              <div class="takeaway-item"><div>${uiText("英文讲义术语与中文推导并排呈现。", "Read English lecture terminology alongside Chinese explanations.", "英文讲义术语与中文推导并排呈现。")}</div></div>
              <div class="takeaway-item"><div>${uiText("题库掌握进度与笔记保存在当前浏览器。", "Your browser saves practice progress and notes locally.", "题库掌握进度与笔记保存在当前浏览器。")}</div></div>
            </div>
          </div>
        </div>
      </div>

      <h3 class="section-heading-row desktop-list-heading">${iconSvg("book", 18)} <span>${uiText("选择课程", "Choose a course")}</span></h3>
      <div class="chapter-grid hub-course-grid">
        ${cards}
        <div class="chapter-overview-card add-course-card" style="cursor:default;">
          <div>
            <div class="course-card-icon">${iconSvg("plus", 20)}</div>
            <h3 class="card-heading" style="margin:10px 0 6px;">${uiText("添加新课程", "Add a Course")}</h3>
            <p class="zh-block card-desc-zh">在项目根目录运行脚手架命令，自动生成课程骨架并登记到 <code>courses/registry.js</code>：</p>
            <pre class="code-snippet">python tools/new_course.py c-lang "C 语言程序设计" "C Programming"</pre>
            <p class="zh-block card-desc-zh">然后按 <code>docs/ADDING_A_COURSE.md</code> 填写章节内容，并运行 <code>python tools/validate.py</code> 校验。</p>
            <p class="en-block-secondary card-desc-en">Run the scaffold command in the project directory, add chapters using <code>docs/ADDING_A_COURSE.md</code>, then run <code>python tools/validate.py</code>.</p>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------ views: course overview */
  function renderOverview() {
    const m = manifest();
    const ov = m.overview || {};
    const allQ = getAllPracticeQuestions();
    const totalMastered = allQ.filter((q) => STATE.masteredIds[q.id]).length;
    let totalExercises = 0;
    let totalSections = 0;
    chapterKeys().forEach((k) => {
      const c = courseData()[k];
      if (c) {
        totalExercises += (c.lectureExercises || []).length;
        totalSections += (c.sections || []).length;
      }
    });
    const pe = pastExams();

    const chapterCardsHtml = chapterDefs()
      .map((def) => {
        const key = def.key;
        const ch = courseData()[key];
        if (!ch) {
          return `
            <a class="chapter-overview-card" href="${buildHash(STATE.courseId, key)}">
              <div>
                <span class="q-badge source">${renderMetaIcon(def.icon, "book", 14)} ${key}</span>
                <h3 class="card-heading" style="margin:8px 0 4px;">${readingLabel(def.navZh || key, def.navEn || key, def.navZh || key)}</h3>
                <p class="card-title-en bilingual-only">${def.navEn || ""}</p>
              </div>
              <div class="card-footer-row card-footer-muted">${iconSvg("construct", 14)} 内容建设中 · Coming soon</div>
            </a>`;
        }
        const qCount = (ch.practiceQuestions || []).length;
        const exCount = (ch.lectureExercises || []).length;
        const secCount = (ch.sections || []).length;
        const doneCount = (ch.practiceQuestions || []).filter((q) => STATE.masteredIds[q.id]).length;
        return `
          <a class="chapter-overview-card" href="${buildHash(STATE.courseId, key)}">
            <div>
              <div class="card-top-row" style="margin-bottom:8px;">
                <span class="q-badge source">${ch.number || key}</span>
                <span class="exam-weight-text">${ch.examWeight || ""}</span>
              </div>
              <h3 class="card-heading">${readingLabel(ch.titleZh || def.navZh, ch.titleEn || def.navEn, ch.titleZh || def.navZh)}</h3>
              <p class="card-title-en bilingual-only">${sanitizeInlineHtml(ch.titleEn || def.navEn || "")}</p>
              <p class="zh-block card-desc-zh">${sanitizeInlineHtml(ch.subtitleZh || "")}</p>
              <p class="en-block-secondary card-desc-en">${sanitizeInlineHtml(ch.subtitleEn || "")}</p>
            </div>
            <div class="card-footer-row">
              <span class="card-meta-line">${iconSvg("book", 14)} <span class="tabular-nums">${secCount}</span> 节精讲 · ${iconSvg("note", 14)} <span class="tabular-nums">${exCount}</span> 讲义题 · ${iconSvg("target", 14)} <span class="tabular-nums">${qCount}</span> 强化题</span>
              <span class="card-mastered-link">已掌握 <span class="tabular-nums">${doneCount}/${qCount}</span> ${iconSvg("arrowRight", 14)}</span>
            </div>
          </a>`;
      })
      .join("");

    const highlights = (ov.highlights || [])
      .map((h) => `<div class="takeaway-item"><div><div class="zh-block">${sanitizeInlineHtml(h.zh || "")}</div><div class="en-block-secondary takeaway-en">${sanitizeInlineHtml(h.en || "")}</div></div></div>`)
      .join("");

    return `
      ${mobileHeading("章节目录", "Chapters", `${chapterDefs().length} 章 · ${totalSections} 节精讲`, `${chapterDefs().length} chapters · ${totalSections} sections`)}
      ${summaryToggle("course-details", "课程介绍与学习建议", "Course guide")}
      <div class="study-summary-panel" id="course-details">
      <div class="hero-banner hero-split">
        <div class="hero-split-main">
          <div class="hero-badge-row">
            ${(ov.tags || []).map((t) => `<span class="hero-tag">${t}</span>`).join("")}
            ${ov.weightTag ? `<span class="hero-tag exam-weight">${ov.weightTag}</span>` : ""}
          </div>
          <h2>${readingLabel(m.meta.titleZh || m.id, m.meta.titleEn || m.id, ov.title || `${m.meta.titleZh} · ${m.meta.titleEn || ""}`)}</h2>
          <p class="hero-sub">${readingLabel(m.meta.descZh || "", m.meta.descEn || "", ov.intro || m.meta.descZh || "")}</p>
        </div>
        <div class="hero-split-rail">
          <div class="takeaways-box">
            <div class="takeaways-title">${iconSvg("chart", 15)} ${readingLabel("学习资源与进度", "Course Statistics")}</div>
            <div class="takeaways-grid">
              <div class="takeaway-item"><div><strong class="tabular-nums">${chapterDefs().length} 章 / ${totalSections} 节精讲：</strong>概念直觉图解 + 定义定理 + 可展开的逐步证明。</div></div>
              <div class="takeaway-item"><div><strong class="tabular-nums">${totalExercises} 道讲义例题与留白全解：</strong>讲义中只给题目未给解答的例题与练习，全部提供中英双语推导。</div></div>
              <div class="takeaway-item"><div><strong class="tabular-nums">${allQ.length} 道强化练习（已掌握 ${totalMastered}/${allQ.length}）：</strong>判断+反例、计算与证明题，支持掌握度追踪。</div></div>
              <div class="takeaway-item"><div><strong>${courseLabs() ? "交互式实验室" : "实验室：暂无"}${pe ? ` + ${pe.papers.length} 套历年真题` : ""}：</strong>${courseLabs() ? "动态可视化与分步演算。" : ""}${pe ? "完整真题与标准解答。" : ""}</div></div>
              ${highlights}
            </div>
          </div>
        </div>
      </div>

      ${
        ov.habitsEn || ov.habitsZh
          ? `<div class="intuition-card">
              <div class="intuition-header">${iconSvg("flame", 16)} ${stripLeadingEmoji(ov.habitsTitle) || "命题规律 · Exam Habits"}</div>
              ${bilingualBlock(ov.habitsEn, ov.habitsZh)}
            </div>`
          : ""
      }

      </div>
      <h3 class="section-heading-row desktop-list-heading">${iconSvg("book", 18)} <span>${readingLabel("章节导航与学习进度", "Chapters")}</span></h3>
      <div class="chapter-grid">${chapterCardsHtml}</div>
    `;
  }

  /* ------------------------------------------------------------------ solution controls */
  const EXPAND_SOLUTIONS_KEY = "hub:expand_solutions";
  const EXAM_SOLUTION_LABEL = "查看真题标准解答与评分要点 (Show Solution)";
  const HIDE_SOLUTION_LABEL = "收起解答 (Hide Solution)";

  function getExpandSolutionsDefault() {
    try {
      return localStorage.getItem(EXPAND_SOLUTIONS_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function setExpandSolutionsDefault(enabled) {
    try {
      localStorage.setItem(EXPAND_SOLUTIONS_KEY, enabled ? "1" : "0");
    } catch (_) {
      // Page controls also work when storage is unavailable.
    }
  }

  function renderSolutionToggle(solId, open, closedText, openText = HIDE_SOLUTION_LABEL) {
    return `<button type="button" class="action-btn primary${open ? " is-open" : ""}" aria-expanded="${open}" aria-controls="${escapeHtml(solId)}"
        data-sol-toggle="${escapeHtml(solId)}" data-closed-text="${escapeHtml(closedText)}" data-open-text="${escapeHtml(openText)}"
        onclick="window.APP.toggleBox(this.dataset.solToggle, this, this.dataset.closedText, this.dataset.openText)">
      <span class="toggle-btn-icon" aria-hidden="true">${iconSvg("bookOpen", 15)}</span>
      <span class="toggle-btn-icon-open" aria-hidden="true">${iconSvg("chevronUp", 15)}</span>
      <span class="toggle-btn-label">${open ? openText : closedText}</span>
    </button>`;
  }

  function pageSolutionLabel(allOpen) {
    return allOpen ? "收起本页全部解答 (Collapse Page)" : "展开本页全部解答 (Expand Page)";
  }

  function renderSolutionsToolbar() {
    const openByDefault = getExpandSolutionsDefault();
    return `<div class="filter-bar solution-toolbar">
      <button type="button" class="filter-chip${openByDefault ? " active" : ""}" role="switch" aria-checked="${openByDefault}" data-solution-default-toggle onclick="window.APP.toggleExpandSolutionsDefault()">
        ${iconSvg(openByDefault ? "check" : "bookOpen", 14)} <span>默认展开全部解答</span><span class="en-block-secondary"> · Expand All by Default</span>
      </button>
      <button type="button" class="action-btn${openByDefault ? " is-open" : ""}" data-solution-page-toggle onclick="window.APP.togglePageSolutions()">
        <span class="toggle-btn-icon" aria-hidden="true">${iconSvg("bookOpen", 15)}</span>
        <span class="toggle-btn-icon-open" aria-hidden="true">${iconSvg("chevronUp", 15)}</span>
        <span class="toggle-btn-label">${pageSolutionLabel(openByDefault)}</span>
      </button>
    </div>`;
  }

  function allPageSolutionsOpen(main) {
    return Boolean(main.querySelector(".solution-box")) && !main.querySelector(".solution-box:not(.open)");
  }

  function syncSolutionsToolbarUI() {
    const main = $("mainContent");
    if (!main) return;
    const pref = main.querySelector("[data-solution-default-toggle]");
    if (pref) {
      const enabled = getExpandSolutionsDefault();
      pref.classList.toggle("active", enabled);
      pref.setAttribute("aria-checked", String(enabled));
      const icon = pref.querySelector("svg");
      if (icon) icon.outerHTML = iconSvg(enabled ? "check" : "bookOpen", 14);
    }
    const page = main.querySelector("[data-solution-page-toggle]");
    if (page) {
      const allOpen = allPageSolutionsOpen(main);
      page.classList.toggle("is-open", allOpen);
      const pageLabel = page.querySelector(".toggle-btn-label");
      if (pageLabel) pageLabel.textContent = pageSolutionLabel(allOpen);
    }
  }

  function emitSolution(box, open, expandedByDefault = false) {
    Hub.events.emit("solution:toggled", {
      courseId: STATE.courseId, kind: box.dataset.kind, itemId: box.dataset.itemId, open, expandedByDefault
    });
  }

  function setAllPageSolutions(open, expandedByDefault = false) {
    const main = $("mainContent");
    if (!main) return;
    main.querySelectorAll(".solution-box").forEach(box => {
      const wasOpen = box.classList.contains("open");
      box.classList.toggle("open", open);
      if (open && !wasOpen) renderMathInContainer(box);
      if (open !== wasOpen) emitSolution(box, open, expandedByDefault);
    });
    main.querySelectorAll("[data-sol-toggle]").forEach(btn => {
      btn.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      const lbl = btn.querySelector(".toggle-btn-label");
      if (lbl) lbl.textContent = open ? btn.dataset.openText : btn.dataset.closedText;
    });
    syncSolutionsToolbarUI();
  }

  /* ------------------------------------------------------------------ cards */
  function conceptId(chapterKey, c) {
    return `${STATE.courseId}:${chapterKey}:${Hub.fingerprint(`${c.type || ""}|${c.labelEn || ""}`)}`;
  }

  function renderConceptCard(c, idx, chapterKey) {
    const hasProof = Boolean(c.proofEn || c.proofZh);
    const proofId = `proof-${idx}-${Math.random().toString(36).slice(2, 7)}`;
    const chKey = chapterKey || null;
    const id = conceptId(chKey || "", c);
    const cardHtml = renderCardActions({
      kind: "concept",
      courseId: STATE.courseId,
      chapterKey: chKey,
      id,
      title: c.labelZh || c.labelEn || "",
      visibleText: visibleFromPair(c.contentEn, c.contentZh)
    });
    return `
      <div class="concept-card type-${c.type || "definition"}" data-item-id="${escapeHtml(id)}">
        <div class="concept-top">
          <div class="concept-title-row">
            <span class="zh-inline">${sanitizeInlineHtml(c.labelZh || "")}</span>
            <span class="en-block-secondary concept-label-en">${sanitizeInlineHtml(c.labelEn || "")}</span>
          </div>
          <span class="concept-type-pill">${c.type || "concept"}</span>
        </div>
        ${bilingualBlock(c.contentEn, c.contentZh)}
        ${
          c.noteEn || c.noteZh
            ? `<div class="concept-note-box">
                <div class="concept-note-title">${iconSvg("pin", 15)} ${readingLabel("助学精要与易错提示", "Key Insight & Exam Tip")}</div>
                ${bilingualBlock(c.noteEn, c.noteZh)}
              </div>`
            : ""
        }
        ${
          hasProof
            ? `<div>
                <button class="proof-toggle-btn" onclick="window.APP.toggleBox('${proofId}', this, '展开完整证明与逐步拆解 (Show Step-by-Step Proof)', '收起证明 (Hide Proof)')">
                  <span class="toggle-btn-icon" aria-hidden="true">${iconSvg("search", 15)}</span>
                  <span class="toggle-btn-icon-open" aria-hidden="true">${iconSvg("chevronUp", 15)}</span>
                  <span class="toggle-btn-label">展开完整证明与逐步拆解 (Show Step-by-Step Proof)</span>
                </button>
                <div class="proof-box" id="${proofId}">
                  <div class="proof-box-title">${iconSvg("ruler", 15)} ${readingLabel("严谨证明与跳步补全", "Rigorous Proof & Step-by-Step Commentary")}</div>
                  ${bilingualBlock(c.proofEn, c.proofZh)}
                </div>
              </div>`
            : ""
        }${cardHtml}
      </div>
    `;
  }

  function renderPracticeCard(q, chapterKey, lectureId) {
    const isMastered = Boolean(STATE.masteredIds[lectureId || q.id]);
    const hintId = `hint-${q.id}`;
    const solId = `sol-${q.id}`;
    const typeLabels = { tf: "判断+反例 / True-False", calc: "计算 / Computation", proof: "严谨证明 / Proof", code: "编程 / Coding", mcq: "选择 / Multiple Choice" };
    const diffLabels = { easy: "基础 Easy", medium: "真题标准 Medium", hard: "拔高压轴 Hard" };
    const cardHtml = renderCardActions({
      kind: lectureId ? "lecture" : "practice",
      courseId: STATE.courseId,
      chapterKey: q.chapterId || chapterKey || null,
      id: lectureId || q.id || "",
      title: q.sourceTagZh || q.sourceTagEn || q.titleZh || q.titleEn || q.id || "",
      visibleText: visibleFromPair(q.questionEn, q.questionZh)
    });
    return `
      <div class="question-card ${isMastered ? "mastered" : ""}" id="card-${q.id}">
        <div class="question-meta">
          <div class="meta-badges">
            <span class="q-badge source">${sanitizeInlineHtml(q.sourceTagZh || q.sourceTagEn || "Practice")}</span>
            <span class="q-badge type-${q.type || "calc"}">${typeLabels[q.type] || q.type || "Practice"}</span>
            <span class="q-badge diff-${q.difficulty || "medium"}">${diffLabels[q.difficulty] || "Medium"}</span>
          </div>
          <button class="mastery-btn ${isMastered ? "active" : ""}" data-item-id="${escapeHtml(lectureId || q.id)}" onclick="window.APP.toggleMastery(this.dataset.itemId)">
            ${isMastered ? `${iconSvg("check", 14)} 已掌握 Mastered` : `${iconSvg("star", 14)} 标记掌握 Mark Mastered`}
          </button>
        </div>
        ${bilingualBlock(q.questionEn, q.questionZh)}
        <div class="question-actions">
          ${
            q.hintEn || q.hintZh
              ? `<button class="action-btn" onclick="window.APP.toggleBox('${hintId}', this, '查看解题提示 (Show Hint)', '隐藏提示 (Hide Hint)')">
                  <span class="toggle-btn-icon" aria-hidden="true">${iconSvg("bulb", 15)}</span>
                  <span class="toggle-btn-icon-open" aria-hidden="true">${iconSvg("chevronUp", 15)}</span>
                  <span class="toggle-btn-label">查看解题提示 (Show Hint)</span>
                </button>`
              : ""
          }
          ${renderSolutionToggle(solId, false, "查看中英双语详细解析 (Show Full Solution)", "收起解析 (Hide Solution)")}
        </div>
        ${
          q.hintEn || q.hintZh
            ? `<div class="hint-box" id="${hintId}">
                <div class="hint-box-title">${iconSvg("bulb", 15)} 破题切入点 · Key Hint</div>
                ${bilingualBlock(q.hintEn, q.hintZh)}
              </div>`
            : ""
        }
        <div class="solution-box" id="${solId}" data-kind="${lectureId ? "lecture" : "practice"}" data-item-id="${escapeHtml(lectureId || q.id)}">
          ${
            q.answerShortEn || q.answerShortZh
              ? `<div class="quick-answer-row">
                  <strong class="quick-answer-label">${iconSvg("target", 15)} 核心结论 / Quick Answer:</strong>
                  <span class="zh-inline" style="margin-left:6px;">${sanitizeInlineHtml(q.answerShortZh || "")}</span>
                  <span class="en-block-secondary" style="margin-left:10px;color:var(--text-secondary);">(${sanitizeInlineHtml(q.answerShortEn || "")})</span>
                </div>`
              : ""
          }
          <div class="solution-box-title">${iconSvg("note", 15)} 完整步骤解析 · Step-by-Step Solution</div>
          ${bilingualBlock(q.solutionEn, q.solutionZh)}
        </div>${cardHtml}
      </div>
    `;
  }

  function renderLectureExerciseCard(ex, idx, chapterKey) {
    const solId = `lec-sol-${ex.id || idx}`;
    const itemId = ex.id || `${STATE.courseId}:${chapterKey || ""}:lec:${idx}`;
    const openByDefault = getExpandSolutionsDefault();
    const chKey = chapterKey || null;
    const cardHtml = renderCardActions({
      kind: "lecture",
      courseId: STATE.courseId,
      chapterKey: chKey,
      id: itemId,
      title: ex.sourceZh || ex.titleZh || ex.sourceEn || ex.titleEn || "",
      visibleText: visibleFromPair(ex.questionEn, ex.questionZh)
    });
    return `
      <div class="question-card">
        <div class="question-meta">
          <div class="meta-badges">
            <span class="q-badge source">${iconSvg("book", 14)} ${sanitizeInlineHtml(ex.sourceZh || ex.sourceEn || ex.titleZh || "")}</span>
            <span class="en-block-secondary" style="font-size:12.5px;color:var(--text-muted);">${sanitizeInlineHtml(ex.sourceEn || ex.titleEn || "")}</span>
          </div>
        </div>
        ${bilingualBlock(ex.questionEn, ex.questionZh)}
        <div class="question-actions">
          ${renderSolutionToggle(solId, openByDefault, "展开讲义原题完整解答与拓展 (Show Full Solution)")}
        </div>
        <div class="solution-box${openByDefault ? " open" : ""}" id="${solId}" data-kind="lecture" data-item-id="${escapeHtml(itemId)}">
          ${bilingualBlock(ex.solutionEn, ex.solutionZh)}
          ${
            ex.keyPointEn || ex.keyPointZh
              ? `<div class="concept-note-box" style="margin-top:12px;">
                  <div class="takeaway-ext-title">${iconSvg("key", 15)} 考点升华与延伸 · Takeaway &amp; Extension</div>
                  ${bilingualBlock(ex.keyPointEn, ex.keyPointZh)}
                </div>`
              : ""
          }
        </div>${cardHtml}
      </div>
    `;
  }

  /* ------------------------------------------------------------------ views: chapter */
  function renderChapterView(chKey) {
    const ch = courseData()[chKey];
    const def = chapterDefs().find((c) => c.key === chKey) || {};
    if (!ch) {
      return emptyState(`${def.navZh || chKey} · 内容建设中`, `尚未在 <code>CourseHub.data("${escapeHtml(STATE.courseId)}").${escapeHtml(chKey)}</code> 中注册本章数据。`);
    }

    const labs = courseLabs();
    const labHtml = labs && typeof labs.renderLabForChapter === "function" ? labs.renderLabForChapter(chKey) || "" : "";
    if (STATE.currentChapterTab === "lab" && !labHtml) STATE.currentChapterTab = "concepts";

    const secCount = (ch.sections || []).length;
    const exCount = (ch.lectureExercises || []).length;
    const qCount = (ch.practiceQuestions || []).length;
    const doneCount = (ch.practiceQuestions || []).filter((q) => STATE.masteredIds[q.id]).length;

    const takeawaysHtml = (ch.keyTakeaways || [])
      .map(
        (t) => `
        <div class="takeaway-item">
          <div>
            <div class="zh-block">${sanitizeInlineHtml(t.zh)}</div>
            <div class="en-block-secondary takeaway-en">${sanitizeInlineHtml(t.en)}</div>
          </div>
        </div>`
      )
      .join("");

    let tabBodyHtml = "";

    if (STATE.currentChapterTab === "concepts") {
      const sections = ch.sections || [];
      const pillsHtml = (ch.sections || []).map((s) => `<a class="section-pill" href="javascript:void(0)" onclick="document.getElementById('sec-${s.id}')?.scrollIntoView({behavior:'smooth'})">${readingLabel(s.titleZh, s.titleEn, s.titleZh)}</a>`).join("");
      const sectionsHtml = (ch.sections || [])
        .map((s, sIdx) => {
          const conceptsHtml = (s.concepts || []).map((c, cIdx) => renderConceptCard(c, `${sIdx}-${cIdx}`, chKey)).join("");
          return `
            <div class="section-block" id="sec-${s.id}">
              <div class="section-header">
                <h3>${readingLabel(s.titleZh, s.titleEn, s.titleZh)}</h3>
                <span class="section-title-en bilingual-only">${sanitizeInlineHtml(s.titleEn)}</span>
              </div>
              ${
                s.intuition
                  ? `<div class="intuition-card">
                      <div class="intuition-header">${iconSvg("bulb", 16)} ${readingLabel("比讲义原文更好懂的直觉突破", "Intuitive Breakdown & Mental Model")}</div>
                      ${bilingualBlock(s.intuition.en, s.intuition.zh)}
                    </div>`
                  : ""
              }
              ${conceptsHtml}
            </div>
          `;
        })
        .join("");
      const sectionOptions = [["", "选择小节", "Choose a section"], ...sections.map(s => [`sec-${s.id}`, stripTags(s.titleZh), stripTags(s.titleEn)])];
      tabBodyHtml = `${sections.length ? mobileSelect("section-jump", compactLabel("跳至小节", "Jump to section"), sectionOptions, "") : ""}
        <div class="section-pills">${pillsHtml}</div>${sectionsHtml}`;
    } else if (STATE.currentChapterTab === "lab") {
      tabBodyHtml = labHtml;
    } else if (STATE.currentChapterTab === "exercises") {
      const exCards = (ch.lectureExercises || []).map((ex, i) => renderLectureExerciseCard(ex, i, chKey)).join("");
      tabBodyHtml = `
        <div class="intuition-card">
          <div class="intuition-header">${iconSvg("book", 16)} 讲义留白例题与课后证明全解 · Lecture Notes Unworked Examples &amp; Exercises</div>
          <p>${manifest().lectureExercisesIntro || "讲义中未给出解答的例题与练习的完整中英双语推导。"}</p>
        </div>
        ${exCards ? renderSolutionsToolbar() : ""}
        ${exCards || emptyState("暂无讲义例题", "")}
      `;
    } else if (STATE.currentChapterTab === "practice") {
      const patternsHtml = (ch.examPatterns || [])
        .map(
          (p) => `
          <div class="pattern-card">
            <div class="pattern-header">
              <strong style="font-size:15.5px;color:var(--text-primary);">${sanitizeInlineHtml(p.titleZh)}</strong>
              <span class="pattern-freq">${p.freq || "高频 · Core"}</span>
            </div>
            <div class="en-block-secondary" style="font-size:12.5px;color:var(--brand-primary);font-weight:600;margin-bottom:8px;">${sanitizeInlineHtml(p.titleEn)}</div>
            ${bilingualBlock(p.descEn, p.descZh)}
          </div>`
        )
        .join("");

      const filteredQs = (ch.practiceQuestions || []).filter((q) => STATE.chapterPracticeFilter === "all" || q.type === STATE.chapterPracticeFilter);
      const types = Array.from(new Set((ch.practiceQuestions || []).map((q) => q.type).filter(Boolean)));
      const typeNames = { tf: "判断+反例 True/False", calc: "计算 Calculation", proof: "严谨证明 Proof", code: "编程 Coding", mcq: "选择 MCQ" };

      tabBodyHtml = `
        ${patternsHtml ? `<h3 class="section-heading-row" style="margin-bottom:14px;">${iconSvg("search", 17)} <span>本章历年考频规律与避坑指南 · Past Exam Question-Setting Habits</span></h3><div class="patterns-grid">${patternsHtml}</div>` : ""}
        <div class="filter-bar">
          <strong style="font-size:13.5px;">题型筛选 / Filter by Type:</strong>
          <button class="filter-chip ${STATE.chapterPracticeFilter === "all" ? "active" : ""}" onclick="window.APP.setChapterPracticeFilter('all')">全部 All (<span class="tabular-nums">${qCount}</span>)</button>
          ${types.map((t) => `<button class="filter-chip ${STATE.chapterPracticeFilter === t ? "active" : ""}" onclick="window.APP.setChapterPracticeFilter('${t}')">${typeNames[t] || t}</button>`).join("")}
        </div>
        ${filteredQs.map((q) => renderPracticeCard(q, chKey)).join("")}
      `;
    }

    const tabBtn = (id, iconName, label, shortZh, shortEn, badge) =>
      `<button type="button" class="chapter-tab-btn ${STATE.currentChapterTab === id ? "active" : ""}" aria-pressed="${STATE.currentChapterTab === id}" aria-controls="chapterTabContent" onclick="window.APP.setChapterTab('${id}')">${iconSvg(iconName, 15)} <span class="tab-long-label">${readingLabel(label, shortEn, label)}</span><span class="tab-short-label">${compactLabel(shortZh, shortEn)}</span> <span class="tab-count-badge">${readingLabel(badge === "Live" ? "互动" : badge, badge === "Live" ? "Live" : badge.split(" ")[0], badge)}</span></button>`;

    const railHtml = `<div class="takeaways-box">
          <div class="takeaways-title">${iconSvg("chart", 15)} ${readingLabel("本章内容结构", "Chapter Structure")}</div>
          <div class="takeaways-grid">
            <div class="takeaway-item"><div>${readingLabel(`${secCount} 节精讲，含定义、定理与逐步推导。`, `${secCount} sections with definitions, theorems and derivations.`, `${secCount} 节精讲，含定义、定理与逐步推导。`)}</div></div>
            <div class="takeaway-item"><div>${readingLabel(`${exCount} 道讲义例题与完整推导。`, `${exCount} lecture examples with worked solutions.`, `${exCount} 道讲义例题与完整推导。`)}</div></div>
            <div class="takeaway-item"><div>${readingLabel(`已掌握 ${doneCount}/${qCount} 道强化练习。`, `${doneCount} of ${qCount} practice questions mastered.`, `已掌握 ${doneCount}/${qCount} 道强化练习。`)}</div></div>
          </div>
        </div>`;

    const takeawaysFullHtml = takeawaysHtml
      ? `<div class="hero-split-full">
          <div class="takeaways-box">
            <div class="takeaways-title">${iconSvg("bolt", 15)} ${readingLabel("本章核心考点速览", "Key Chapter Takeaways")}</div>
            <div class="takeaways-grid">${takeawaysHtml}</div>
          </div>
        </div>`
      : "";

    const chList = chapterDefs();
    const chIdx = chList.findIndex((c) => c.key === chKey);
    const prevCh = chIdx > 0 ? chList[chIdx - 1] : null;
    const nextCh = chIdx >= 0 && chIdx < chList.length - 1 ? chList[chIdx + 1] : null;
    const pagerHtml = `
      <nav class="chapter-pager" aria-label="章节切换 / Chapter Navigation">
        ${
          prevCh
            ? `<button type="button" class="chapter-pager-btn prev" onclick="window.APP.navigate('${escapeHtml(prevCh.key)}')">
                <span class="pager-dir">${iconSvg("arrowLeft", 15)} ${readingLabel("上一章", "Previous")}</span>
                <span class="pager-name">${readingLabel(prevCh.navZh || prevCh.key, prevCh.navEn || prevCh.key, prevCh.navZh || prevCh.key)}</span>
              </button>`
            : `<button type="button" class="chapter-pager-btn prev" onclick="window.APP.navigate('overview')">
                <span class="pager-dir">${iconSvg("arrowLeft", 15)} ${readingLabel("返回总览", "Overview")}</span>
                <span class="pager-name">${navLabel("overviewZh", "课程总览与考情雷达")}</span>
              </button>`
        }
        ${
          nextCh
            ? `<button type="button" class="chapter-pager-btn next" onclick="window.APP.navigate('${escapeHtml(nextCh.key)}')">
                <span class="pager-dir">${readingLabel("下一章", "Next")} ${iconSvg("arrowRight", 15)}</span>
                <span class="pager-name">${readingLabel(nextCh.navZh || nextCh.key, nextCh.navEn || nextCh.key, nextCh.navZh || nextCh.key)}</span>
              </button>`
            : `<button type="button" class="chapter-pager-btn next" onclick="window.APP.navigate('${pastExams() ? "past-exams" : "practice"}')">
                <span class="pager-dir">${pastExams() ? "历年真题 · Past Exams" : "强化题库 · Practice"} ${iconSvg("arrowRight", 15)}</span>
                <span class="pager-name">${pastExams() ? navLabel("pastExamsZh", "历年真题全解") : navLabel("practiceZh", "分类强化题库与自测")}</span>
              </button>`
        }
      </nav>
    `;

    return `
      ${mobileHeading(ch.titleZh || def.navZh, ch.titleEn || def.navEn, `${secCount} 节精讲 · ${exCount} 道例题 · ${qCount} 道练习`, `${secCount} sections · ${exCount} examples · ${qCount} questions`)}
      ${summaryToggle("chapter-details", "本章导读与考点", "Chapter guide")}
      <div class="study-summary-panel hero-banner hero-split" id="chapter-details">
        <div class="hero-split-main">
          <div class="hero-badge-row">
            <span class="hero-tag">${readingLabel(`第 ${chIdx + 1} 章`, ch.number || def.navEn || chKey, ch.number || def.navEn || chKey)}</span>
            ${ch.examWeight ? `<span class="hero-tag exam-weight">${ch.examWeight}</span>` : ""}
          </div>
          <h2>${readingLabel(ch.titleZh, ch.titleEn || ch.titleZh)}</h2>
          <p class="hero-sub">${readingLabel(ch.subtitleZh || "", ch.subtitleEn || "")}</p>
        </div>
        <div class="hero-split-rail">
          ${railHtml}
        </div>
        ${takeawaysFullHtml}
      </div>

      <div class="chapter-tabs" role="group" aria-label="章节内容 / Chapter views">
        ${tabBtn("concepts", "bookOpen", "概念精讲与定理证明", "精讲", "Notes", `${secCount} 节`)}
        ${labHtml ? tabBtn("lab", "flask", "交互式实验室", "实验", "Lab", "Live") : ""}
        ${tabBtn("exercises", "note", "讲义例题与留白全解", "例题", "Examples", `${exCount} 题`)}
        ${tabBtn("practice", "flame", "考情规律与强化题库", "练习", "Practice", `${qCount} 题`)}
      </div>

      <div id="chapterTabContent">${tabBodyHtml}</div>
      ${pagerHtml}
    `;
  }

  /* ------------------------------------------------------------------ views: practice bank */
  function mobileSelect(id, label, options, current) {
    const optionHtml = options.map(([value, zh, en]) => {
      const languages = en ? ` data-zh="${escapeHtml(zh)}" data-en="${escapeHtml(en)}"` : "";
      const text = STATE.langMode === "en" && en ? en : zh;
      return `<option value="${escapeHtml(value)}"${value === current ? " selected" : ""}${languages}>${escapeHtml(text)}</option>`;
    }).join("");
    return `<label class="mobile-select-field" for="${id}"><span>${label}</span>
      <select id="${id}">${optionHtml}</select></label>`;
  }

  function renderLabsView() {
    const labs = courseLabs();
    if (!labs) return emptyState("本课程暂无交互实验室", "");
    const options = chapterDefs().filter(ch => labs.renderLabForChapter?.(ch.key))
      .map(ch => [ch.key, ch.navZh || ch.key, ch.navEn]);
    const picker = options.length ? mobileSelect("lab-chapter", compactLabel("按章节打开实验", "Open a chapter lab"),
      [["", "选择章节", "Choose a chapter"], ...options], "") : "";
    return picker + labs.renderAllLabsView();
  }

  function renderPracticeBankView() {
    const allQ = getAllPracticeQuestions();
    const totalMastered = allQ.filter((q) => STATE.masteredIds[q.id]).length;
    const filtered = allQ.filter((q) => {
      if (STATE.practiceFilterChapter !== "all" && q.chapterId !== STATE.practiceFilterChapter) return false;
      if (STATE.practiceFilterType !== "all" && q.type !== STATE.practiceFilterType) return false;
      if (STATE.practiceFilterDiff !== "all" && q.difficulty !== STATE.practiceFilterDiff) return false;
      if (STATE.practiceFilterStatus === "mastered" && !STATE.masteredIds[q.id]) return false;
      if (STATE.practiceFilterStatus === "unmastered" && STATE.masteredIds[q.id]) return false;
      return true;
    });
    const types = Array.from(new Set(allQ.map((q) => q.type).filter(Boolean)));
    const typeNames = { tf: "判断+反例 (True/False)", calc: "计算 (Calculation)", proof: "证明 (Proof)", code: "编程 (Coding)", mcq: "选择 (MCQ)" };
    const typeNamesEn = { tf: "True / False", calc: "Calculation", proof: "Proof", code: "Coding", mcq: "Multiple choice" };
    const chapterOptions = [["all", "全部章节", "All chapters"], ...chapterDefs().map(c => [c.key, c.navZh || c.key, c.navEn])];
    const filters = [
      ["chapter", "章节", "Chapter", STATE.practiceFilterChapter, [["all", "全部章节"], ...chapterDefs().map((c, i) => [c.key, c.shortLabel || `Ch ${i + 1}`])]],
      ["type", "题型", "Type", STATE.practiceFilterType, [["all", "全部题型", "All types"], ...types.map(t => [t, typeNames[t] || t, typeNamesEn[t]])]],
      ["diff", "难度", "Difficulty", STATE.practiceFilterDiff, [["all", "全部", "All levels"], ["easy", "基础", "Easy"], ["medium", "标准", "Medium"], ["hard", "拔高", "Hard"]]],
      ["status", "掌握状态", "Mastery", STATE.practiceFilterStatus, [["all", "全部", "All"], ["unmastered", "待攻克 Unmastered", "Unmastered"], ["mastered", "已掌握 Mastered", "Mastered"]]]
    ];
    const filterRows = filters.map(([field, zh, en, current, options]) => `<div class="filter-row">
      ${mobileSelect("bank-" + field, compactLabel(zh, en), field === "chapter" ? chapterOptions : options, current)}
      <strong class="filter-label">${zh}:</strong><div class="filter-group">
        ${options.map(([val, label]) => `<button type="button" class="filter-chip ${current === val ? "active" : ""}" aria-pressed="${current === val}" onclick="window.APP.setBankFilter('${field}','${val}')">${escapeHtml(label)}</button>`).join("")}
      </div></div>`).join("");

    return `
      ${mobileHeading("练习题库", "Practice bank", `已掌握 ${totalMastered} / ${allQ.length} 题`, `${totalMastered} of ${allQ.length} mastered`)}
      ${summaryToggle("practice-details", "题库说明", "Practice guide")}
      <div class="study-summary-panel hero-banner hero-split" id="practice-details">
        <div class="hero-split-main">
          <div class="hero-badge-row">
            <span class="hero-tag">Intensive Practice &amp; Self-Test Bank</span>
            <span class="hero-tag exam-weight tabular-nums">共收录 ${allQ.length} 道练习</span>
          </div>
          <h2 class="hero-title-row">${iconSvg("target", 22)} <span>分类强化题库与考前自测中心</span></h2>
          <p class="hero-sub">支持按章节、题型、难度及掌握状态自由组合筛选。建议先独立思考，再展开提示与中英双语详解。</p>
        </div>
        <div class="hero-split-rail">
          <div class="takeaways-box">
            <div class="takeaways-title">${iconSvg("chart", 15)} 题库统计 · Practice Progress</div>
            <div class="takeaways-grid">
              <div class="takeaway-item"><div><strong class="tabular-nums">已掌握 ${totalMastered} / ${allQ.length} 题：</strong>覆盖 <span class="tabular-nums">${chapterDefs().length}</span> 个章节。</div></div>
              <div class="takeaway-item"><div><strong class="tabular-nums">当前筛选结果：</strong>共 <span class="tabular-nums">${filtered.length}</span> 道题目。</div></div>
            </div>
          </div>
        </div>
      </div>

      <div class="filter-bar bank-filters">${filterRows}</div>

      <div style="margin-bottom:14px;font-size:14px;color:var(--text-secondary);font-weight:600;">
        当前筛选出 <strong class="tabular-nums">${filtered.length}</strong> 道题目：
      </div>

      ${filtered.map((q) => renderPracticeCard(q)).join("")}
    `;
  }

  /* ------------------------------------------------------------------ views: past exams */
  function renderPastExamsView() {
    const pe = pastExams();
    if (!pe) return emptyState("本课程暂无历年真题", `在 <code>CourseHub.data("${escapeHtml(STATE.courseId)}").pastExams</code> 中注册试卷后即可显示。`);
    if (STATE.selectedExamIndex >= pe.papers.length) STATE.selectedExamIndex = 0;

    const paperTabs = pe.papers
      .map(
        (p, idx) => `
        <button class="filter-chip ${STATE.selectedExamIndex === idx ? "active" : ""}" onclick="window.APP.selectPastPaper(${idx})">
          ${iconSvg("scroll", 14)} <span class="tabular-nums">${p.year}</span> (${p.titleShort || "Exam"})
        </button>`
      )
      .join("");

    const activePaper = pe.papers[STATE.selectedExamIndex];
    const paperOptions = pe.papers.map((p, i) => [i, `${p.year} · ${p.titleShort || p.titleZh || p.titleEn || "Exam"}`]);
    const openByDefault = getExpandSolutionsDefault();
    const questionsHtml = (activePaper.questions || [])
      .map((q, idx) => {
        const solId = `pe-sol-${activePaper.year}-${idx}`;
        const itemId = `${STATE.courseId}:exam:${activePaper.year}:${q.qNum}`;
        const cardHtml = renderCardActions({
          kind: "pastExam",
          courseId: STATE.courseId,
          chapterKey: null,
          id: itemId,
          title: `${activePaper.year} · ${q.qNum}${q.topicZh ? " " + q.topicZh : q.topicEn ? " " + q.topicEn : ""}`,
          visibleText: visibleFromPair(q.questionEn, q.questionZh)
        });
        return `
          <div class="question-card">
            <div class="question-meta">
              <div class="meta-badges">
                <span class="q-badge source tabular-nums">${activePaper.year} · ${q.qNum}</span>
                <span class="q-badge type-calc">${sanitizeInlineHtml(q.topicZh || q.topicEn || "")}</span>
                ${q.marks ? `<span class="q-badge diff-medium tabular-nums">[${q.marks}]</span>` : ""}
              </div>
            </div>
            ${bilingualBlock(q.questionEn, q.questionZh)}
            <div class="question-actions">
              ${renderSolutionToggle(solId, openByDefault, EXAM_SOLUTION_LABEL)}
            </div>
            <div class="solution-box${openByDefault ? " open" : ""}" id="${solId}" data-kind="exam" data-item-id="${escapeHtml(itemId)}">
              ${bilingualBlock(q.solutionEn, q.solutionZh)}
            </div>${cardHtml}
          </div>
        `;
      })
      .join("");

    return `
      ${mobileHeading("历年真题", "Past papers", `${pe.papers.length} 套试卷`, `${pe.papers.length} papers`)}
      ${summaryToggle("archive-details", "真题档案说明", "Archive guide")}
      <div class="study-summary-panel hero-banner hero-split" id="archive-details">
        <div class="hero-split-main">
          <div class="hero-badge-row">
            <span class="hero-tag">${manifest().meta.code || ""} Past Examination Archive</span>
            <span class="hero-tag exam-weight tabular-nums">${pe.papers.length} 套历年真题全解</span>
          </div>
          <h2 class="hero-title-row">${iconSvg("scroll", 22)} <span>历年真题全卷解析</span></h2>
          <div class="hero-sub">${pe.overview ? formatRichText(pe.overview.zh) : ""}</div>
        </div>
        <div class="hero-split-rail">
          <div class="takeaways-box">
            <div class="takeaways-title">${iconSvg("scroll", 15)} 试卷档案 · Current Paper</div>
            <div class="takeaways-grid">
              <div class="takeaway-item"><div><strong class="tabular-nums">收录年份：</strong>共 <span class="tabular-nums">${pe.papers.length}</span> 套完整试卷。</div></div>
              <div class="takeaway-item"><div><strong class="tabular-nums">当前试卷：</strong><span class="tabular-nums">${activePaper.year}</span> · <span class="tabular-nums">${(activePaper.questions || []).length}</span> 道大题。</div></div>
            </div>
          </div>
        </div>
      </div>

      <div class="filter-bar paper-picker">
        ${mobileSelect("exam-paper", compactLabel("选择试卷", "Select paper"), paperOptions, STATE.selectedExamIndex)}
        <strong style="font-size:13.5px;">选择试卷年份 / Select Exam Paper:</strong>
        ${paperTabs}
      </div>

      ${summaryToggle("paper-details", "本卷说明", "Paper overview")}
      <div class="study-summary-panel intuition-card" id="paper-details">
        <div class="intuition-header">${iconSvg("pin", 16)} ${sanitizeInlineHtml(activePaper.titleZh || "")} · ${sanitizeInlineHtml(activePaper.titleEn || "")}</div>
        ${bilingualBlock(activePaper.summaryEn, activePaper.summaryZh)}
      </div>

      ${questionsHtml ? renderSolutionsToolbar() : ""}
      ${questionsHtml}
    `;
  }

  /* ------------------------------------------------------------------ views: search */
  function renderSearchView(query) {
    const qLower = query.trim().toLowerCase();
    const openByDefault = getExpandSolutionsDefault();
    const results = [];
    chapterKeys().forEach((key) => {
      const ch = courseData()[key];
      if (!ch) return;
      (ch.sections || []).forEach((s) => {
        (s.concepts || []).forEach((c, idx) => {
          const hay = `${c.labelEn} ${c.labelZh} ${c.contentEn} ${c.contentZh} ${c.noteEn || ""} ${c.noteZh || ""}`.toLowerCase();
          if (hay.includes(qLower)) results.push({ kind: "concept", item: c, idx: `${key}-${s.id}-${idx}`, chapterKey: key });
        });
      });
      (ch.lectureExercises || []).forEach((le, idx) => {
        const hay = `${le.sourceTagEn || ""} ${le.sourceTagZh || ""} ${le.questionEn} ${le.questionZh} ${le.solutionEn} ${le.solutionZh}`.toLowerCase();
        if (hay.includes(qLower)) results.push({ kind: "lecture", item: le, chapterKey: key, lectureId: le.id || `${STATE.courseId}:${key}:lec:${idx}` });
      });
      (ch.practiceQuestions || []).forEach((pq) => {
        const hay = `${pq.sourceTagEn} ${pq.sourceTagZh} ${pq.questionEn} ${pq.questionZh} ${pq.solutionEn} ${pq.solutionZh}`.toLowerCase();
        if (hay.includes(qLower)) results.push({ kind: "practice", item: pq, chapterKey: key });
      });
    });

    const pe = pastExams();
    if (pe && Array.isArray(pe.papers)) {
      pe.papers.forEach((p, pIdx) => {
        (p.questions || []).forEach((q, qIdx) => {
          const hay = `${p.year} ${p.titleEn || ""} ${p.titleZh || ""} ${q.qNum || ""} ${q.topicEn || ""} ${q.topicZh || ""} ${q.questionEn || ""} ${q.questionZh || ""} ${q.solutionEn || ""} ${q.solutionZh || ""}`.toLowerCase();
          if (hay.includes(qLower)) {
            results.push({
              kind: "pastExam",
              item: q,
              paper: p,
              solId: `search-pe-sol-${pIdx}-${qIdx}`
            });
          }
        });
      });
    }

    return `
      <div class="filter-bar search-results-bar">
        <div class="search-results-summary" role="status">${iconSvg("search", 15)} <strong>“${escapeHtml(query)}”</strong> · ${uiText(`${results.length} 条结果`, `${results.length} results`)}${results.length > 40 ? ` (${uiText("显示前 40 条", "showing first 40")})` : ""}</div>
        <button type="button" class="action-btn" onclick="window.APP.clearSearch()">${uiText("清除搜索", "Clear search")}</button>
      </div>
      ${
        results.length
          ? results
              .slice(0, 40)
              .map((r) => {
                if (r.kind === "concept") return renderConceptCard(r.item, r.idx, r.chapterKey);
                if (r.kind === "pastExam") {
                  const q = r.item;
                  const itemId = `${STATE.courseId}:exam:${r.paper.year}:${q.qNum}`;
                  const cardHtml = renderCardActions({
                    kind: "pastExam",
                    courseId: STATE.courseId,
                    chapterKey: null,
                    id: itemId,
                    title: `${r.paper.year} · ${q.qNum}${q.topicZh ? " " + q.topicZh : q.topicEn ? " " + q.topicEn : ""}`,
                    visibleText: visibleFromPair(q.questionEn, q.questionZh)
                  });
                  return `
                    <div class="question-card">
                      <div class="question-meta">
                        <div class="meta-badges">
                          <span class="q-badge source tabular-nums">${escapeHtml(r.paper.year)} · ${escapeHtml(q.qNum || "")}</span>
                          <span class="q-badge type-calc">${escapeHtml(q.topicZh || q.topicEn || "")}</span>
                          ${q.marks ? `<span class="q-badge diff-medium tabular-nums">[${escapeHtml(q.marks)}]</span>` : ""}
                        </div>
                      </div>
                      ${bilingualBlock(q.questionEn, q.questionZh)}
                      <div class="question-actions">
                        ${renderSolutionToggle(r.solId, openByDefault, EXAM_SOLUTION_LABEL)}
                      </div>
                      <div class="solution-box${openByDefault ? " open" : ""}" id="${r.solId}" data-kind="exam" data-item-id="${escapeHtml(itemId)}">
                        ${bilingualBlock(q.solutionEn, q.solutionZh)}
                      </div>${cardHtml}
                    </div>
                  `;
                }
                return renderPracticeCard(r.item, r.chapterKey, r.lectureId);
              })
              .join("")
          : emptyState(uiText("未找到匹配内容", "No matching results"), uiText("请尝试更短的关键词或其他术语。", "Try a shorter keyword or another term."))
      }
    `;
  }

  function wrapScrollableTables(container) {
    if (!container || typeof container.querySelectorAll !== "function") return;
    container.querySelectorAll("table").forEach((tbl) => {
      if (tbl.closest(".katex, .table-scroll-wrap")) return;
      let wrap = tbl.parentElement;
      if (!wrap || !["auto", "scroll"].includes(wrap.style.overflowX)) {
        wrap = document.createElement("div");
        tbl.parentNode.insertBefore(wrap, tbl);
        wrap.appendChild(tbl);
      }
      wrap.classList.add("table-scroll-wrap");
      wrap.tabIndex = 0;
      wrap.setAttribute("role", "region");
      wrap.setAttribute("aria-label", uiText("可横向滚动的表格", "Scrollable table"));
    });
  }

  function emitLab(card) {
    const labId = card.querySelector(".lab-output[id]")?.id || card.id || STATE.currentView;
    const chapterKey = STATE.currentView === "labs"
      ? chapterKeys().find(key => labId.split("_").includes(key)) || null : STATE.currentView;
    Hub.events.emit("lab:interacted", { courseId: STATE.courseId, labId, chapterKey });
  }

  function emitRoute(view) {
    Hub.events.emit("route:rendered", { route: location.hash || "#/", courseId: STATE.courseId, view });
  }

  /* ------------------------------------------------------------------ render */
  function render() {
    const main = $("mainContent");
    if (!main) return;

    if (!STATE.course) {
      main.innerHTML = renderHome();
      updateProgressUI();
      emitRoute("home");
      return;
    }

    const q = ($("globalSearchInput")?.value || "").trim();
    const view = STATE.currentView;
    const extView = q.length < 2 ? findExtensionView(view) : null;
    let html;
    let isExtView = false;
    if (q.length >= 2) html = renderSearchView(q);
    else if (view === "overview") html = renderOverview();
    else if (view === "practice") html = renderPracticeBankView();
    else if (view === "past-exams") html = renderPastExamsView();
    else if (view === "labs") html = renderLabsView();
    else if (chapterKeys().includes(view)) html = renderChapterView(view);
    else if (extView) {
      isExtView = true;
      try {
        html = extView.def.render(buildExtContext()) || "";
      } catch (e) {
        console.error("[ext:view]", e);
        html = "";
      }
    } else html = renderOverview();

    const errors = STATE.course.errors || [];
    const errorBanner = errors.length
      ? `<div class="load-error">${iconSvg("warn", 16)} 部分课程文件加载失败（请检查 course.js 中的 scripts 路径）：<br/><code>${errors.map(escapeHtml).join("<br/>")}</code></div>`
      : "";

    main.innerHTML = errorBanner + html;
    updateProgressUI();
    if (!isExtView) {
      wrapScrollableTables(main);
      renderMathInContainer(main);
    }

    const labs = courseLabs();
    if (labs && typeof labs.initActiveLabs === "function" && q.length < 2) {
      if (view === "labs" || (chapterKeys().includes(view) && STATE.currentChapterTab === "lab")) {
        try {
          labs.initActiveLabs(view);
        } catch (e) {
          console.error("[labs]", e);
        }
      }
    }

    if (q.length < 2 && chapterKeys().includes(view) && courseData()[view]) {
      const conceptIds = (courseData()[view].sections || []).flatMap(section =>
        (section.concepts || []).map(concept => conceptId(view, concept)));
      Hub.events.emit("chapter:viewed", { courseId: STATE.courseId, chapterKey: view,
        conceptIds: STATE.currentChapterTab === "concepts" ? conceptIds : [] });
    }
    if (view === "labs" || STATE.currentChapterTab === "lab") wrapScrollableTables(main);
    main.querySelectorAll(".lab-card").forEach(emitLab);
    main.querySelectorAll(".solution-box.open[data-kind]").forEach(box => emitSolution(box, true, true));

    const exts = getExtensions();
    if (exts.length) {
      const ctx = buildExtContext();
      exts.forEach((ext) => {
        if (!ext || typeof ext.afterRender !== "function") return;
        try {
          ext.afterRender(ctx, main);
        } catch (e) {
          console.error("[ext:afterRender]", e);
        }
      });
    }
    emitRoute(q.length >= 2 ? "search" : view);
  }

  /* ------------------------------------------------------------------ public API (used by inline handlers & labs) */
  window.APP = {
    navigate(view, tab) {
      if (tab) STATE.currentChapterTab = tab;
      closeMobileDrawer(true);
      const h = buildHash(STATE.courseId, view);
      if (location.hash === h) route();
      else location.hash = h;
    },
    openCourse(courseId) {
      closeMobileDrawer(true);
      location.hash = buildHash(courseId || null, "overview");
    },
    goHome() {
      closeMobileDrawer(true);
      location.hash = "#/";
    },
    clearSearch() {
      cancelSearch();
      const input = $("globalSearchInput");
      if (input) input.value = "";
      const wasMobile = $("appHeader")?.classList.contains("mobile-search-open");
      closeMobileSearch(true);
      syncSearchClearBtn();
      render();
      if (!wasMobile) (isMobileViewport() ? $("mobileSearchBtn") : input)?.focus({ preventScroll: true });
    },
    openDrawer: openMobileDrawer,
    closeDrawer: () => closeMobileDrawer(true),
    toggleSummary(btn) {
      const id = btn.getAttribute("aria-controls");
      if (expandedSummaries.has(id)) expandedSummaries.delete(id);
      else expandedSummaries.add(id);
      btn.setAttribute("aria-expanded", String(expandedSummaries.has(id)));
    },
    setChapterTab(tab) {
      const tabs = document.querySelector(".chapter-tabs");
      const sticky = isMobileViewport() && tabs && tabs.getBoundingClientRect().top <= $("appHeader").offsetHeight + 5;
      STATE.currentChapterTab = tab;
      render();
      if (isMobileViewport()) {
        document.querySelector(".chapter-tab-btn.active")?.focus({ preventScroll: true });
        if (sticky) $("chapterTabContent")?.scrollIntoView({ behavior: "instant" });
      }
    },
    setChapterPracticeFilter(type) {
      STATE.chapterPracticeFilter = type;
      render();
    },
    setBankFilter(field, val) {
      if (field === "chapter") STATE.practiceFilterChapter = val;
      if (field === "type") STATE.practiceFilterType = val;
      if (field === "diff") STATE.practiceFilterDiff = val;
      if (field === "status") STATE.practiceFilterStatus = val;
      render();
    },
    selectPastPaper(idx) {
      STATE.selectedExamIndex = idx;
      render();
    },
    toggleMastery(qId) {
      if (STATE.masteredIds[qId]) delete STATE.masteredIds[qId];
      else STATE.masteredIds[qId] = true;
      saveMastered();
      Hub.events.emit("mastery:changed", {
        courseId: STATE.courseId, itemId: qId, mastered: Boolean(STATE.masteredIds[qId]), masteredMap: { ...STATE.masteredIds }
      });
      render();
    },
    toggleBox(boxId, btn, closedText, openText) {
      const box = $(boxId);
      if (!box) return;
      const isOpen = box.classList.toggle("open");
      if (btn && btn.hasAttribute("aria-expanded")) btn.setAttribute("aria-expanded", String(isOpen));
      if (btn) {
        const label = btn.querySelector(".toggle-btn-label");
        if (label) {
          label.textContent = isOpen ? openText : closedText;
          btn.classList.toggle("is-open", isOpen);
        } else {
          btn.textContent = isOpen ? openText : closedText;
        }
      }
      if (isOpen) renderMathInContainer(box);
      if (box.classList.contains("solution-box")) {
        syncSolutionsToolbarUI();
        emitSolution(box, isOpen);
      }
    },
    toggleExpandSolutionsDefault() {
      const next = !getExpandSolutionsDefault();
      setExpandSolutionsDefault(next);
      setAllPageSolutions(next, next);
    },
    togglePageSolutions() {
      const main = $("mainContent");
      if (!main) return;
      const allOpen = allPageSolutionsOpen(main);
      setAllPageSolutions(!allOpen);
    },
    renderMathInContainer,
    refresh: render,
    state: () => STATE
  };

  /* ------------------------------------------------------------------ boot */
  function applyTheme() {
    const btn = $("themeToggleBtn");
    const themeColor = STATE.theme === "dark" ? "#141414" : "#f7f8fa";
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", themeColor));
    if (STATE.theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    if (btn) {
      btn.title = STATE.theme === "dark" ? uiText("切换为浅色主题", "Switch to light theme") : uiText("切换为深色主题", "Switch to dark theme");
      btn.setAttribute("aria-label", btn.title);
    }
  }

  function applyLang() {
    document.documentElement.lang = STATE.langMode === "en" ? "en" : "zh-CN";
    document.body.classList.remove("lang-bilingual", "lang-zh", "lang-en");
    document.body.classList.add(`lang-${STATE.langMode}`);
    const labels = {
      bilingual: uiText("中英对照", "Bilingual", "中英"),
      zh: uiText("中文", "Chinese", "中文"),
      en: uiText("英文", "English", "English")
    };
    document.querySelectorAll(".lang-switcher").forEach(group => {
      group.title = uiText("阅读语言", "Reading language");
      group.setAttribute("aria-label", group.title);
    });
    document.querySelectorAll(".lang-btn").forEach(b => {
      const active = b.dataset.lang === STATE.langMode;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
      b.textContent = labels[b.dataset.lang];
    });
  }

  function setLangMode(lang) {
    if (!lang || lang === STATE.langMode) return;
    const drawerWasOpen = $("appSidebar")?.classList.contains("open");
    STATE.langMode = lang;
    Hub.storage.set("lang", lang);
    renderShell();
    applyTheme();
    if (drawerWasOpen) document.querySelector(`.mobile-lang-switcher [data-lang="${lang}"]`)?.focus({ preventScroll: true });
    document.querySelectorAll(".mobile-select-field option[data-en]").forEach(option => {
      option.textContent = lang === "en" ? option.dataset.en : option.dataset.zh;
    });
    $("mainContent")?.querySelectorAll(".table-scroll-wrap").forEach(wrap => wrap.setAttribute("aria-label", uiText("可横向滚动的表格", "Scrollable table")));
    $("mainContent")?.querySelectorAll("[data-reading-zh]").forEach(label => {
      const { readingZh, readingEn, readingBoth } = label.dataset;
      const text = uiText(readingZh, readingEn, readingBoth);
      label.innerHTML = sanitizeInlineHtml(text);
      if (text.includes("$") || text.includes("\\(")) renderMathInContainer(label);
    });
    if (($("globalSearchInput")?.value || "").trim().length >= 2) runSearch();
    else if (!STATE.course && $("mainContent")?.querySelector(".hub-course-grid")) render();
    window.dispatchEvent(new Event("coursehub:languagechange"));
  }

  async function boot() {
    applyTheme();
    applyLang();

    document.querySelectorAll(".header-controls .lang-btn").forEach((b) =>
      b.addEventListener("click", () => setLangMode(b.dataset.lang))
    );
    $("themeToggleBtn")?.addEventListener("click", () => {
      STATE.theme = STATE.theme === "dark" ? "light" : "dark";
      Hub.storage.set("theme", STATE.theme);
      applyTheme();
    });
    $("mobileMenuBtn")?.addEventListener("click", toggleMobileDrawer);
    $("sidebarBackdrop")?.addEventListener("click", () => closeMobileDrawer(true));
    $("mobileSearchBtn")?.addEventListener("click", toggleMobileSearch);
    $("searchClearBtn")?.addEventListener("click", () => {
      const input = $("globalSearchInput");
      if (input && input.value.length > 0) {
        input.value = "";
        cancelSearch();
        syncSearchClearBtn();
        render();
        input.focus();
      } else {
        closeMobileSearch(true);
      }
    });
    const search = $("globalSearchInput");
    search?.addEventListener("input", event => {
      syncSearchClearBtn();
      cancelSearch();
      if (!event.isComposing) searchTimer = setTimeout(runSearch, 160);
    });
    search?.addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.isComposing && event.keyCode !== 229) {
        event.preventDefault();
        runSearch();
      }
    });
    $("courseSwitcher")?.addEventListener("change", (e) => window.APP.openCourse(e.target.value));
    for (const type of ["click", "change", "input"]) {
      $("mainContent")?.addEventListener(type, event => {
        const control = event.target.closest(`[on${type}]`);
        const card = control?.closest(".lab-card");
        if (card && control.getAttribute(`on${type}`).includes("APP_LABS")) emitLab(card);
      });
    }
    $("mainContent")?.addEventListener("change", (e) => {
      const select = e.target.closest(".mobile-select-field select");
      if (!select || !select.id) return;
      if (select.id === "section-jump") {
        $(select.value)?.scrollIntoView();
        select.selectedIndex = 0;
        return;
      }
      if (select.id === "lab-chapter" && select.value) {
        window.APP.navigate(select.value, "lab");
        return;
      }
      if (select.id === "exam-paper") window.APP.selectPastPaper(Number(select.value));
      else if (select.id.startsWith("bank-")) window.APP.setBankFilter(select.id.slice(5), select.value);
      $(select.id)?.focus({ preventScroll: true });
    });
    $("progressPill")?.addEventListener("click", () => window.APP.navigate("practice"));
    $("appSidebar")?.addEventListener("click", (e) => {
      if (e.target.closest("[data-drawer-close]")) {
        closeMobileDrawer(true);
        return;
      }
      const langBtn = e.target.closest(".lang-btn");
      if (langBtn) {
        setLangMode(langBtn.dataset.lang);
        return;
      }
      if (e.target.closest("[data-mobile-progress]")) {
        window.APP.navigate("practice");
        return;
      }
      const btn = e.target.closest(".nav-item");
      if (!btn) return;
      if (btn.hasAttribute("data-course")) window.APP.openCourse(btn.getAttribute("data-course"));
      else window.APP.navigate(btn.dataset.target);
    });
    $("appSidebar")?.addEventListener("change", (e) => {
      const sw = e.target.closest(".mobile-course-switcher");
      if (!sw) return;
      window.APP.openCourse(sw.value);
    });
    document.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.isComposing || e.keyCode === 229) return;
      const drawerOpen = $("appSidebar")?.classList.contains("open");
      const inDialog = e.target.closest?.('[role="dialog"], dialog[open]');
      if (drawerOpen && e.key === "Tab") {
        const controls = $("appSidebar").querySelectorAll('button:not(:disabled), select:not(:disabled), a[href]');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first || !e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          (e.shiftKey ? last : first)?.focus();
        }
        return;
      }
      if (e.key === "/" && STATE.course && !drawerOpen && !inDialog &&
          !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey &&
          !e.target.isContentEditable && !e.target.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) {
        e.preventDefault();
        searchOpener = document.activeElement;
        if (isMobileViewport()) openMobileSearch();
        else search?.focus({ preventScroll: true });
        return;
      }
      if (e.key !== "Escape") return;
      if (drawerOpen) {
        e.preventDefault();
        closeMobileDrawer(true);
      } else if (!inDialog && ($("appHeader").classList.contains("mobile-search-open") || search === document.activeElement)) {
        e.preventDefault();
        window.APP.clearSearch();
        if (searchOpener?.isConnected && searchOpener !== document.body) searchOpener.focus({ preventScroll: true });
        else if (!isMobileViewport()) $("mainContent")?.focus({ preventScroll: true });
        searchOpener = null;
      }
    });
    window.addEventListener("resize", () => {
      if (!isMobileViewport()) {
        closeMobileDrawer(false);
        closeMobileSearch(false);
      }
    });
    await Hub.loadRegistry();
    window.addEventListener("hashchange", route);

    // First visit without a hash: resume the last course (or the only course).
    if (!location.hash || location.hash === "#") {
      const list = Hub.list();
      const last = Hub.storage.get("lastCourse", null);
      const target = list.find((r) => r.id === last) || (list.length === 1 ? list[0] : null);
      if (target) {
        history.replaceState(null, "", buildHash(target.id, "overview"));
      }
    }
    route();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

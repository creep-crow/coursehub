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

  const STATE = {
    courseId: null,
    course: null,
    currentView: "overview",
    currentChapterTab: "concepts",
    langMode: Hub.storage.get("lang", localStorage.getItem("legacy_course_lang") || "bilingual"),
    theme: Hub.storage.get("theme", localStorage.getItem("legacy_course_theme") || "light"),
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

  function saveMastered() {
    if (STATE.courseId) Hub.storage.courseSet(STATE.courseId, "mastered", STATE.masteredIds);
    updateProgressUI();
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
    if (!pill) return;
    pill.style.display = STATE.course ? "" : "none";
    const allQ = getAllPracticeQuestions();
    const done = allQ.filter((q) => STATE.masteredIds[q.id]).length;
    const el = $("masteredCountText");
    if (el) el.textContent = `${done} / ${allQ.length}`;
  }

  function renderMathInContainer(container) {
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
          throwOnError: false
        });
      } catch (e) {
        console.warn("KaTeX render warning:", e);
      }
    } else {
      setTimeout(() => renderMathInContainer(container), 250);
    }
  }

  /** Accepts HTML, or plain text with **bold** and blank-line paragraphs. */
  function formatRichText(str) {
    if (!str) return "";
    let s = String(str);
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

  function emptyState(titleZh, textZh) {
    return `
      <div class="empty-state">
        <div class="empty-state-icon">🚧</div>
        <h3>${titleZh}</h3>
        <p>${textZh || ""}</p>
      </div>`;
  }

  /* ------------------------------------------------------------------ router */
  function parseHash() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    return { courseId: parts[0] || null, view: parts[1] || "overview" };
  }

  function buildHash(courseId, view) {
    if (!courseId) return "#/";
    return `#/${encodeURIComponent(courseId)}${view && view !== "overview" ? "/" + encodeURIComponent(view) : ""}`;
  }

  function activateCourse(rec) {
    STATE.courseId = rec.id;
    STATE.course = rec;
    STATE.masteredIds = Hub.storage.courseGet(rec.id, "mastered", {});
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
  }

  function deactivateCourse() {
    STATE.courseId = null;
    STATE.course = null;
    STATE.masteredIds = {};
    window.APP_LABS = null;
  }

  let routeToken = 0;
  async function route() {
    const token = ++routeToken;
    const { courseId, view } = parseHash();
    const search = $("globalSearchInput");
    if (search) search.value = "";

    if (!courseId) {
      deactivateCourse();
      renderShell();
      render();
      return;
    }

    const rec = Hub.get(courseId);
    if (!rec || !rec.manifest) {
      deactivateCourse();
      renderShell();
      $("mainContent").innerHTML = emptyState(`未找到课程 “${escapeHtml(courseId)}”`, `请检查 <code>courses/registry.js</code>。<br/><a href="#/">← 返回课程中心</a>`);
      return;
    }

    if (STATE.courseId !== courseId) {
      $("mainContent").innerHTML = `<div class="empty-state"><div class="empty-state-icon">⏳</div><h3>正在加载课程 ${escapeHtml(rec.manifest.meta.titleZh || rec.id)} ...</h3></div>`;
      await Hub.loadCourse(courseId);
      if (token !== routeToken) return;
      activateCourse(rec);
    }

    const valid = BUILTIN_VIEWS.includes(view) || chapterKeys().includes(view);
    STATE.currentView = valid ? view : "overview";
    renderShell();
    $("appSidebar")?.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
    render();
  }

  /* ------------------------------------------------------------------ shell (header + sidebar) */
  function navItem({ target, course, icon, zh, en, active }) {
    const attr = course ? `data-course="${escapeHtml(course)}"` : `data-target="${escapeHtml(target)}"`;
    return `
      <button class="nav-item ${active ? "active" : ""}" ${attr}>
        <span class="nav-icon">${icon}</span>
        <span class="nav-text">
          <span class="nav-title-zh">${zh}</span>
          <span class="nav-title-en">${en || ""}</span>
        </span>
      </button>`;
  }

  function renderSidebar() {
    const sb = $("appSidebar");
    if (!sb) return;
    const courses = Hub.list();

    if (!STATE.course) {
      sb.innerHTML = `
        <div class="sidebar-group-label">全部课程 · All Courses</div>
        ${courses
          .map((r) =>
            navItem({ course: r.id, icon: r.manifest.meta.icon || "📘", zh: r.manifest.meta.titleZh || r.id, en: r.manifest.meta.code || r.manifest.meta.titleEn })
          )
          .join("")}
      `;
      return;
    }

    const v = STATE.currentView;
    const hasPractice = getAllPracticeQuestions().length > 0;
    sb.innerHTML = `
      <div class="sidebar-group-label">${navLabel("overviewGroup", "总览与真题中心 · Overview")}</div>
      ${navItem({ target: "overview", icon: "🧭", zh: navLabel("overviewZh", "课程总览与考情雷达"), en: navLabel("overviewEn", "Syllabus &amp; Exam Habits"), active: v === "overview" })}
      ${hasPractice ? navItem({ target: "practice", icon: "🎯", zh: navLabel("practiceZh", "分类强化题库与自测"), en: navLabel("practiceEn", "All Practice &amp; Quiz Bank"), active: v === "practice" }) : ""}
      ${pastExams() ? navItem({ target: "past-exams", icon: "📜", zh: navLabel("pastExamsZh", "历年真题全解"), en: navLabel("pastExamsEn", "Past Exam Papers"), active: v === "past-exams" }) : ""}

      <div class="sidebar-group-label">${navLabel("chaptersGroup", "章节精讲 · Chapters")}</div>
      ${chapterDefs().map((c) => navItem({ target: c.key, icon: c.icon || "📘", zh: c.navZh || c.key, en: c.navEn, active: v === c.key })).join("")}

      ${
        courseLabs()
          ? `<div class="sidebar-group-label">${navLabel("labsGroup", "交互式实验室 · Quick Labs")}</div>
             ${navItem({ target: "labs", icon: "🧪", zh: navLabel("labsZh", "交互实验室汇总"), en: navLabel("labsEn", "Interactive Sandbox"), active: v === "labs" })}`
          : ""
      }

      <div class="sidebar-group-label">课程中心 · Hub</div>
      ${navItem({ course: "", icon: "🏠", zh: "返回全部课程", en: "All Courses" })}
    `;
  }

  function renderShell() {
    const site = Hub.site();
    const m = STATE.course ? manifest() : null;
    const brand = (m && m.brand) || {};
    const badge = $("brandBadge");
    const title = $("brandTitle");
    const sub = $("brandSubtitle");
    if (badge) badge.textContent = brand.badge || (m && m.meta.icon) || site.badge || "📚";
    if (title) title.textContent = brand.titleZh || (m ? `${m.meta.titleZh} · ${m.meta.titleEn || ""}` : `${site.titleZh || ""} · ${site.titleEn || ""}`);
    if (sub) sub.textContent = brand.subtitle || (m ? m.meta.descEn || "" : site.subtitle || "");

    document.title = m ? `${m.meta.code ? m.meta.code + " · " : ""}${m.meta.titleZh} | ${site.titleZh || "Course Hub"}` : `${site.titleZh || ""} | ${site.titleEn || "Course Hub"}`;

    const searchWrap = $("searchWrapper");
    if (searchWrap) searchWrap.style.display = STATE.course ? "" : "none";
    const search = $("globalSearchInput");
    if (search && m) search.placeholder = m.searchPlaceholder || "搜索定理 / 真题 / 概念...";

    const sw = $("courseSwitcher");
    if (sw) {
      sw.innerHTML =
        `<option value="">🏠 全部课程 All Courses</option>` +
        Hub.list()
          .map((r) => `<option value="${escapeHtml(r.id)}" ${r.id === STATE.courseId ? "selected" : ""}>${r.manifest.meta.icon || "📘"} ${escapeHtml(r.manifest.meta.code || r.manifest.meta.titleZh || r.id)}</option>`)
          .join("");
      sw.value = STATE.courseId || "";
    }

    renderSidebar();
    updateProgressUI();
  }

  /* ------------------------------------------------------------------ views: hub home */
  function renderHome() {
    const site = Hub.site();
    const courses = Hub.list();
    const cards = courses
      .map((r) => {
        const m = r.manifest;
        const meta = m.meta || {};
        const mastered = Object.keys(Hub.storage.courseGet(r.id, "mastered", {}) || {}).length;
        const tags = (meta.tags || []).map((t) => `<span class="q-badge source">${escapeHtml(t)}</span>`).join(" ");
        return `
          <div class="chapter-overview-card" onclick="window.APP.openCourse('${escapeHtml(r.id)}')">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
                <span class="course-card-icon">${meta.icon || "📘"}</span>
                <span style="display:flex;gap:6px;align-items:center;">
                  ${meta.code ? `<span class="q-badge source">${escapeHtml(meta.code)}</span>` : ""}
                  ${m.status === "draft" ? `<span class="status-badge draft">建设中 Draft</span>` : `<span class="status-badge active">可学习 Ready</span>`}
                </span>
              </div>
              <h3 style="font-size:19px;margin-bottom:4px;">${meta.titleZh || r.id}</h3>
              <p class="en-block-secondary" style="font-size:13.5px;color:var(--brand-primary);font-weight:600;margin-bottom:8px;">${meta.titleEn || ""}</p>
              <p class="zh-block" style="font-size:13.5px;color:var(--text-secondary);margin-bottom:8px;">${meta.descZh || ""}</p>
              <p class="en-block-secondary" style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;">${meta.descEn || ""}</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${tags}</div>
            </div>
            <div style="border-top:1px solid var(--border-color);padding-top:12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:var(--text-secondary);">
              <span>📚 ${(m.chapters || []).length} 章 ${meta.lecturer ? "· 👤 " + escapeHtml(meta.lecturer) : ""} ${meta.term ? "· " + escapeHtml(meta.term) : ""}</span>
              <span style="font-weight:700;color:var(--accent-emerald);">已掌握 ${mastered} 题 →</span>
            </div>
          </div>`;
      })
      .join("");

    return `
      <div class="hero-banner">
        <div class="hero-badge-row">
          <span class="hero-tag">${courses.length} 门课程 · ${courses.length} Course${courses.length === 1 ? "" : "s"}</span>
          <span class="hero-tag exam-weight">中英对照 · 讲义精讲 · 真题题库 · 交互实验室</span>
        </div>
        <h2>${site.badge || "📚"} ${site.titleZh || "课程中心"} · <span style="font-weight:600;opacity:0.92;">${site.titleEn || "Course Hub"}</span></h2>
        <p class="hero-sub">${site.subtitle || ""}</p>
      </div>

      <h3 style="font-size:21px;margin:24px 0 12px;">📚 选择课程 · Choose a Course</h3>
      <div class="chapter-grid">
        ${cards}
        <div class="chapter-overview-card add-course-card" style="cursor:default;">
          <div>
            <div class="course-card-icon">➕</div>
            <h3 style="font-size:18px;margin:10px 0 6px;">添加新课程 · Add a Course</h3>
            <p class="zh-block" style="font-size:13px;color:var(--text-secondary);">在项目根目录运行脚手架命令，自动生成课程骨架并登记到 <code>courses/registry.js</code>：</p>
            <pre class="code-snippet">python tools/new_course.py c-lang "C 语言程序设计" "C Programming"</pre>
            <p class="zh-block" style="font-size:13px;color:var(--text-secondary);">然后按 <code>docs/ADDING_A_COURSE.md</code> 填写章节内容，并运行 <code>python tools/validate.py</code> 校验。</p>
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
            <div class="chapter-overview-card" onclick="window.APP.navigate('${key}')">
              <div>
                <span class="q-badge source">${def.icon || "📘"} ${key}</span>
                <h3 style="font-size:19px;margin:8px 0 4px;">${def.navZh || key}</h3>
                <p class="en-block-secondary" style="font-size:13.5px;color:var(--brand-primary);font-weight:600;">${def.navEn || ""}</p>
              </div>
              <div style="border-top:1px solid var(--border-color);padding-top:12px;font-size:12.5px;color:var(--text-muted);">🚧 内容建设中 · Coming soon</div>
            </div>`;
        }
        const qCount = (ch.practiceQuestions || []).length;
        const exCount = (ch.lectureExercises || []).length;
        const secCount = (ch.sections || []).length;
        const doneCount = (ch.practiceQuestions || []).filter((q) => STATE.masteredIds[q.id]).length;
        return `
          <div class="chapter-overview-card" onclick="window.APP.navigate('${key}')">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="q-badge source">${ch.number || key}</span>
                <span style="font-size:12px;color:var(--accent-amber);font-weight:700;">${ch.examWeight || ""}</span>
              </div>
              <h3 style="font-size:19px;margin-bottom:4px;">${ch.titleZh || def.navZh}</h3>
              <p class="en-block-secondary" style="font-size:13.5px;color:var(--brand-primary);font-weight:600;margin-bottom:8px;">${ch.titleEn || def.navEn || ""}</p>
              <p class="zh-block" style="font-size:13.5px;color:var(--text-secondary);margin-bottom:10px;">${ch.subtitleZh || ""}</p>
              <p class="en-block-secondary" style="font-size:12.5px;color:var(--text-muted);margin-bottom:12px;">${ch.subtitleEn || ""}</p>
            </div>
            <div style="border-top:1px solid var(--border-color);padding-top:12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:var(--text-secondary);">
              <span>📚 ${secCount} 节精讲 · 📝 ${exCount} 讲义题 · 🎯 ${qCount} 强化题</span>
              <span style="font-weight:700;color:var(--accent-emerald);">已掌握 ${doneCount}/${qCount} →</span>
            </div>
          </div>`;
      })
      .join("");

    const highlights = (ov.highlights || [])
      .map((h) => `<div class="takeaway-item"><div><div class="zh-block">${h.zh || ""}</div><div class="en-block-secondary" style="font-size:12.5px;color:#cbd5e1;">${h.en || ""}</div></div></div>`)
      .join("");

    return `
      <div class="hero-banner">
        <div class="hero-badge-row">
          ${(ov.tags || []).map((t) => `<span class="hero-tag">${t}</span>`).join("")}
          ${ov.weightTag ? `<span class="hero-tag exam-weight">${ov.weightTag}</span>` : ""}
        </div>
        <h2>${ov.title || `${m.meta.titleZh} · ${m.meta.titleEn || ""}`}</h2>
        <p class="hero-sub">${ov.intro || m.meta.descZh || ""}</p>
        <div class="takeaways-box">
          <div class="takeaways-title">📊 学习资源与进度 · Course Statistics</div>
          <div class="takeaways-grid">
            <div class="takeaway-item"><strong>${chapterDefs().length} 章 / ${totalSections} 节精讲：</strong>概念直觉图解 + 定义定理 + 可展开的逐步证明。</div>
            <div class="takeaway-item"><strong>${totalExercises} 道讲义例题与留白全解：</strong>讲义中只给题目未给解答的例题与练习，全部提供中英双语推导。</div>
            <div class="takeaway-item"><strong>${allQ.length} 道强化练习（已掌握 ${totalMastered}/${allQ.length}）：</strong>判断+反例、计算与证明题，支持掌握度追踪。</div>
            <div class="takeaway-item"><strong>${courseLabs() ? "交互式实验室" : "实验室：暂无"}${pe ? ` + ${pe.papers.length} 套历年真题` : ""}：</strong>${courseLabs() ? "动态可视化与分步演算。" : ""}${pe ? "完整真题与标准解答。" : ""}</div>
            ${highlights}
          </div>
        </div>
      </div>

      ${
        ov.habitsEn || ov.habitsZh
          ? `<div class="intuition-card">
              <div class="intuition-header">${ov.habitsTitle || "🔥 命题规律 · Exam Habits"}</div>
              ${bilingualBlock(ov.habitsEn, ov.habitsZh)}
            </div>`
          : ""
      }

      <h3 style="font-size:21px;margin:24px 0 12px;">📚 章节导航与学习进度 · Chapters</h3>
      <div class="chapter-grid">${chapterCardsHtml}</div>
    `;
  }

  /* ------------------------------------------------------------------ cards */
  function renderConceptCard(c, idx) {
    const hasProof = Boolean(c.proofEn || c.proofZh);
    const proofId = `proof-${idx}-${Math.random().toString(36).slice(2, 7)}`;
    return `
      <div class="concept-card type-${c.type || "definition"}">
        <div class="concept-top">
          <div class="concept-title-row">
            <span class="zh-inline">${c.labelZh || ""}</span>
            <span class="en-block-secondary" style="font-weight:600;color:var(--text-muted);margin-left:6px;">${c.labelEn || ""}</span>
          </div>
          <span class="concept-type-pill">${c.type || "concept"}</span>
        </div>
        ${bilingualBlock(c.contentEn, c.contentZh)}
        ${
          c.noteEn || c.noteZh
            ? `<div class="concept-note-box">
                <div style="font-weight:700;color:var(--accent-emerald);margin-bottom:4px;">📌 助学精要与易错提示 · Key Insight &amp; Exam Tip</div>
                ${bilingualBlock(c.noteEn, c.noteZh)}
              </div>`
            : ""
        }
        ${
          hasProof
            ? `<div>
                <button class="proof-toggle-btn" onclick="window.APP.toggleBox('${proofId}', this, '🔍 展开完整证明与逐步拆解 (Show Step-by-Step Proof)', '🔼 收起证明 (Hide Proof)')">
                  🔍 展开完整证明与逐步拆解 (Show Step-by-Step Proof)
                </button>
                <div class="proof-box" id="${proofId}">
                  <div style="font-weight:700;color:var(--accent-purple);margin-bottom:8px;">📐 严谨证明与跳步补全 · Rigorous Proof &amp; Step-by-Step Commentary</div>
                  ${bilingualBlock(c.proofEn, c.proofZh)}
                </div>
              </div>`
            : ""
        }
      </div>
    `;
  }

  function renderPracticeCard(q) {
    const isMastered = Boolean(STATE.masteredIds[q.id]);
    const hintId = `hint-${q.id}`;
    const solId = `sol-${q.id}`;
    const typeLabels = { tf: "判断+反例 / True-False", calc: "计算 / Computation", proof: "严谨证明 / Proof", code: "编程 / Coding", mcq: "选择 / Multiple Choice" };
    const diffLabels = { easy: "基础 Easy", medium: "真题标准 Medium", hard: "拔高压轴 Hard" };
    return `
      <div class="question-card ${isMastered ? "mastered" : ""}" id="card-${q.id}">
        <div class="question-meta">
          <div class="meta-badges">
            <span class="q-badge source">${q.sourceTagZh || q.sourceTagEn || "Practice"}</span>
            <span class="q-badge type-${q.type || "calc"}">${typeLabels[q.type] || q.type || "Practice"}</span>
            <span class="q-badge diff-${q.difficulty || "medium"}">${diffLabels[q.difficulty] || "Medium"}</span>
          </div>
          <button class="mastery-btn ${isMastered ? "active" : ""}" onclick="window.APP.toggleMastery('${q.id}')">
            ${isMastered ? "✓ 已掌握 Mastered" : "☆ 标记掌握 Mark Mastered"}
          </button>
        </div>
        ${bilingualBlock(q.questionEn, q.questionZh)}
        <div class="question-actions">
          ${
            q.hintEn || q.hintZh
              ? `<button class="action-btn" onclick="window.APP.toggleBox('${hintId}', this, '💡 查看解题提示 (Show Hint)', '🔼 隐藏提示 (Hide Hint)')">💡 查看解题提示 (Show Hint)</button>`
              : ""
          }
          <button class="action-btn primary" onclick="window.APP.toggleBox('${solId}', this, '📖 查看中英双语详细解析 (Show Full Solution)', '🔼 收起解析 (Hide Solution)')">📖 查看中英双语详细解析 (Show Full Solution)</button>
        </div>
        ${
          q.hintEn || q.hintZh
            ? `<div class="hint-box" id="${hintId}">
                <div style="font-weight:700;color:var(--accent-amber);margin-bottom:6px;">💡 破题切入点 · Key Hint</div>
                ${bilingualBlock(q.hintEn, q.hintZh)}
              </div>`
            : ""
        }
        <div class="solution-box" id="${solId}">
          ${
            q.answerShortEn || q.answerShortZh
              ? `<div style="padding-bottom:10px;margin-bottom:10px;border-bottom:1px dashed rgba(5,150,105,0.3);">
                  <strong style="color:var(--accent-emerald);">🎯 核心结论 / Quick Answer:</strong>
                  <span class="zh-inline" style="margin-left:6px;">${q.answerShortZh || ""}</span>
                  <span class="en-block-secondary" style="margin-left:10px;color:var(--text-secondary);">(${q.answerShortEn || ""})</span>
                </div>`
              : ""
          }
          <div style="font-weight:700;color:var(--accent-emerald);margin-bottom:8px;">📝 完整步骤解析 · Step-by-Step Solution</div>
          ${bilingualBlock(q.solutionEn, q.solutionZh)}
        </div>
      </div>
    `;
  }

  function renderLectureExerciseCard(ex, idx) {
    const solId = `lec-sol-${ex.id || idx}`;
    return `
      <div class="question-card">
        <div class="question-meta">
          <div class="meta-badges">
            <span class="q-badge source">📘 ${ex.sourceZh || ex.sourceEn || ex.titleZh || ""}</span>
            <span class="en-block-secondary" style="font-size:12.5px;color:var(--text-muted);">${ex.sourceEn || ex.titleEn || ""}</span>
          </div>
        </div>
        ${bilingualBlock(ex.questionEn, ex.questionZh)}
        <div class="question-actions">
          <button class="action-btn primary" onclick="window.APP.toggleBox('${solId}', this, '📖 展开讲义原题完整解答与拓展 (Show Full Solution)', '🔼 收起解答 (Hide Solution)')">
            🔼 收起解答 (Hide Solution)
          </button>
        </div>
        <div class="solution-box open" id="${solId}">
          ${bilingualBlock(ex.solutionEn, ex.solutionZh)}
          ${
            ex.keyPointEn || ex.keyPointZh
              ? `<div class="concept-note-box" style="margin-top:12px;">
                  <div style="font-weight:700;color:var(--brand-primary);margin-bottom:4px;">🔑 考点升华与延伸 · Takeaway &amp; Extension</div>
                  ${bilingualBlock(ex.keyPointEn, ex.keyPointZh)}
                </div>`
              : ""
          }
        </div>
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

    const takeawaysHtml = (ch.keyTakeaways || [])
      .map(
        (t) => `
        <div class="takeaway-item">
          <div>
            <div class="zh-block">${t.zh}</div>
            <div class="en-block-secondary" style="font-size:12.5px;color:#cbd5e1;">${t.en}</div>
          </div>
        </div>`
      )
      .join("");

    let tabBodyHtml = "";

    if (STATE.currentChapterTab === "concepts") {
      const pillsHtml = (ch.sections || []).map((s) => `<a class="section-pill" href="javascript:void(0)" onclick="document.getElementById('sec-${s.id}')?.scrollIntoView({behavior:'smooth'})">${s.titleZh}</a>`).join("");
      const sectionsHtml = (ch.sections || [])
        .map((s, sIdx) => {
          const conceptsHtml = (s.concepts || []).map((c, cIdx) => renderConceptCard(c, `${sIdx}-${cIdx}`)).join("");
          return `
            <div class="section-block" id="sec-${s.id}">
              <div class="section-header">
                <h3>${s.titleZh}</h3>
                <span class="section-title-en">${s.titleEn}</span>
              </div>
              ${
                s.intuition
                  ? `<div class="intuition-card">
                      <div class="intuition-header">💡 比讲义原文更好懂的直觉突破 · Intuitive Breakdown &amp; Mental Model</div>
                      ${bilingualBlock(s.intuition.en, s.intuition.zh)}
                    </div>`
                  : ""
              }
              ${conceptsHtml}
            </div>
          `;
        })
        .join("");
      tabBodyHtml = `<div class="section-pills">${pillsHtml}</div>${sectionsHtml}`;
    } else if (STATE.currentChapterTab === "lab") {
      tabBodyHtml = labHtml;
    } else if (STATE.currentChapterTab === "exercises") {
      const exCards = (ch.lectureExercises || []).map((ex, i) => renderLectureExerciseCard(ex, i)).join("");
      tabBodyHtml = `
        <div class="intuition-card">
          <div class="intuition-header">📘 讲义留白例题与课后证明全解 · Lecture Notes Unworked Examples &amp; Exercises</div>
          <p>${manifest().lectureExercisesIntro || "讲义中未给出解答的例题与练习的完整中英双语推导。"}</p>
        </div>
        ${exCards || emptyState("暂无讲义例题", "")}
      `;
    } else if (STATE.currentChapterTab === "practice") {
      const patternsHtml = (ch.examPatterns || [])
        .map(
          (p) => `
          <div class="pattern-card">
            <div class="pattern-header">
              <strong style="font-size:15.5px;color:var(--text-primary);">${p.titleZh}</strong>
              <span class="pattern-freq">${p.freq || "★★★★★"}</span>
            </div>
            <div class="en-block-secondary" style="font-size:12.5px;color:var(--brand-primary);font-weight:600;margin-bottom:8px;">${p.titleEn}</div>
            ${bilingualBlock(p.descEn, p.descZh)}
          </div>`
        )
        .join("");

      const filteredQs = (ch.practiceQuestions || []).filter((q) => STATE.chapterPracticeFilter === "all" || q.type === STATE.chapterPracticeFilter);
      const types = Array.from(new Set((ch.practiceQuestions || []).map((q) => q.type).filter(Boolean)));
      const typeNames = { tf: "判断+反例 True/False", calc: "计算 Calculation", proof: "严谨证明 Proof", code: "编程 Coding", mcq: "选择 MCQ" };

      tabBodyHtml = `
        ${patternsHtml ? `<h3 style="margin-bottom:14px;">🔍 本章历年考频规律与避坑指南 · Past Exam Question-Setting Habits</h3><div class="patterns-grid">${patternsHtml}</div>` : ""}
        <div class="filter-bar">
          <strong style="font-size:13.5px;">题型筛选 / Filter by Type:</strong>
          <button class="filter-chip ${STATE.chapterPracticeFilter === "all" ? "active" : ""}" onclick="window.APP.setChapterPracticeFilter('all')">全部 All (${qCount})</button>
          ${types.map((t) => `<button class="filter-chip ${STATE.chapterPracticeFilter === t ? "active" : ""}" onclick="window.APP.setChapterPracticeFilter('${t}')">${typeNames[t] || t}</button>`).join("")}
        </div>
        ${filteredQs.map((q) => renderPracticeCard(q)).join("")}
      `;
    }

    const tabBtn = (id, label, badge) =>
      `<button class="chapter-tab-btn ${STATE.currentChapterTab === id ? "active" : ""}" onclick="window.APP.setChapterTab('${id}')">${label} <span class="tab-count-badge">${badge}</span></button>`;

    return `
      <div class="hero-banner">
        <div class="hero-badge-row">
          <span class="hero-tag">${ch.number || def.navEn || chKey}</span>
          ${ch.examWeight ? `<span class="hero-tag exam-weight">${ch.examWeight}</span>` : ""}
        </div>
        <h2>${ch.titleZh} · <span style="font-weight:600;opacity:0.92;">${ch.titleEn || ""}</span></h2>
        <p class="hero-sub">${ch.subtitleZh || ""} <span class="en-block-secondary">${ch.subtitleEn ? `(${ch.subtitleEn})` : ""}</span></p>
        ${
          takeawaysHtml
            ? `<div class="takeaways-box">
                <div class="takeaways-title">⚡ 本章核心考点速览 · Key Chapter Takeaways</div>
                <div class="takeaways-grid">${takeawaysHtml}</div>
              </div>`
            : ""
        }
      </div>

      <div class="chapter-tabs">
        ${tabBtn("concepts", "📖 概念精讲与定理证明", `${secCount} 节`)}
        ${labHtml ? tabBtn("lab", "🧪 交互式实验室", "Live") : ""}
        ${tabBtn("exercises", "📝 讲义例题与留白全解", `${exCount} 题`)}
        ${tabBtn("practice", "🔥 考情规律与强化题库", `${qCount} 题`)}
      </div>

      <div id="chapterTabContent">${tabBodyHtml}</div>
    `;
  }

  /* ------------------------------------------------------------------ views: practice bank */
  function renderPracticeBankView() {
    const allQ = getAllPracticeQuestions();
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
    const chip = (field, val, label, cur) =>
      `<button class="filter-chip ${cur === val ? "active" : ""}" onclick="window.APP.setBankFilter('${field}','${val}')">${label}</button>`;

    return `
      <div class="hero-banner">
        <div class="hero-badge-row">
          <span class="hero-tag">Intensive Practice &amp; Self-Test Bank</span>
          <span class="hero-tag exam-weight">共收录 ${allQ.length} 道练习</span>
        </div>
        <h2>🎯 分类强化题库与考前自测中心</h2>
        <p class="hero-sub">支持按章节、题型、难度及掌握状态自由组合筛选。建议先独立思考，再展开提示与中英双语详解。</p>
      </div>

      <div class="filter-bar">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;width:100%;">
          <strong style="font-size:13px;min-width:70px;">所属章节:</strong>
          ${chip("chapter", "all", "全部章节", STATE.practiceFilterChapter)}
          ${chapterDefs().map((c, idx) => chip("chapter", c.key, c.shortLabel || `Ch ${idx + 1}`, STATE.practiceFilterChapter)).join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;width:100%;margin-top:6px;">
          <strong style="font-size:13px;min-width:70px;">题型:</strong>
          ${chip("type", "all", "全部题型", STATE.practiceFilterType)}
          ${types.map((t) => chip("type", t, typeNames[t] || t, STATE.practiceFilterType)).join("")}
          <strong style="font-size:13px;margin-left:14px;">难度:</strong>
          ${chip("diff", "all", "全部", STATE.practiceFilterDiff)}
          ${chip("diff", "easy", "基础", STATE.practiceFilterDiff)}
          ${chip("diff", "medium", "标准", STATE.practiceFilterDiff)}
          ${chip("diff", "hard", "拔高", STATE.practiceFilterDiff)}
          <strong style="font-size:13px;margin-left:14px;">掌握状态:</strong>
          ${chip("status", "all", "全部", STATE.practiceFilterStatus)}
          ${chip("status", "unmastered", "待攻克 Unmastered", STATE.practiceFilterStatus)}
          ${chip("status", "mastered", "已掌握 Mastered", STATE.practiceFilterStatus)}
        </div>
      </div>

      <div style="margin-bottom:14px;font-size:14px;color:var(--text-secondary);font-weight:600;">
        当前筛选出 <strong>${filtered.length}</strong> 道题目：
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
          📜 ${p.year} (${p.titleShort || "Exam"})
        </button>`
      )
      .join("");

    const activePaper = pe.papers[STATE.selectedExamIndex];
    const questionsHtml = (activePaper.questions || [])
      .map((q, idx) => {
        const solId = `pe-sol-${activePaper.year}-${idx}`;
        return `
          <div class="question-card">
            <div class="question-meta">
              <div class="meta-badges">
                <span class="q-badge source">${activePaper.year} · ${q.qNum}</span>
                <span class="q-badge type-calc">${q.topicZh || q.topicEn || ""}</span>
                ${q.marks ? `<span class="q-badge diff-medium">[${q.marks}]</span>` : ""}
              </div>
            </div>
            ${bilingualBlock(q.questionEn, q.questionZh)}
            <div class="question-actions">
              <button class="action-btn primary" onclick="window.APP.toggleBox('${solId}', this, '📖 查看真题标准解答与评分要点 (Show Solution)', '🔼 收起解答 (Hide Solution)')">
                🔼 收起解答 (Hide Solution)
              </button>
            </div>
            <div class="solution-box open" id="${solId}">
              ${bilingualBlock(q.solutionEn, q.solutionZh)}
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="hero-banner">
        <div class="hero-badge-row">
          <span class="hero-tag">${manifest().meta.code || ""} Past Examination Archive</span>
          <span class="hero-tag exam-weight">${pe.papers.length} 套历年真题全解</span>
        </div>
        <h2>📜 历年真题全卷解析</h2>
        <div class="hero-sub">${pe.overview ? formatRichText(pe.overview.zh) : ""}</div>
      </div>

      <div class="filter-bar">
        <strong style="font-size:13.5px;">选择试卷年份 / Select Exam Paper:</strong>
        ${paperTabs}
      </div>

      <div class="intuition-card">
        <div class="intuition-header">📌 ${activePaper.titleZh || ""} · ${activePaper.titleEn || ""}</div>
        ${bilingualBlock(activePaper.summaryEn, activePaper.summaryZh)}
      </div>

      ${questionsHtml}
    `;
  }

  /* ------------------------------------------------------------------ views: search */
  function renderSearchView(query) {
    const qLower = query.trim().toLowerCase();
    const results = [];
    chapterKeys().forEach((key) => {
      const ch = courseData()[key];
      if (!ch) return;
      (ch.sections || []).forEach((s) => {
        (s.concepts || []).forEach((c, idx) => {
          const hay = `${c.labelEn} ${c.labelZh} ${c.contentEn} ${c.contentZh} ${c.noteEn || ""} ${c.noteZh || ""}`.toLowerCase();
          if (hay.includes(qLower)) results.push({ kind: "concept", item: c, idx: `${key}-${s.id}-${idx}` });
        });
      });
      (ch.lectureExercises || []).forEach((le) => {
        const hay = `${le.sourceTagEn || ""} ${le.sourceTagZh || ""} ${le.questionEn} ${le.questionZh} ${le.solutionEn} ${le.solutionZh}`.toLowerCase();
        if (hay.includes(qLower)) results.push({ kind: "practice", item: le });
      });
      (ch.practiceQuestions || []).forEach((pq) => {
        const hay = `${pq.sourceTagEn} ${pq.sourceTagZh} ${pq.questionEn} ${pq.questionZh} ${pq.solutionEn} ${pq.solutionZh}`.toLowerCase();
        if (hay.includes(qLower)) results.push({ kind: "practice", item: pq });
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
      <div class="filter-bar" style="justify-content:space-between;">
        <div>🔍 搜索关键词 <strong>"${escapeHtml(query)}"</strong> 共找到 <strong>${results.length}</strong> 条匹配内容（含讲义概念、章节题库与历年真题/考官反馈）</div>
        <button class="action-btn" onclick="document.getElementById('globalSearchInput').value=''; window.APP.refresh();">清除搜索 Clear Search</button>
      </div>
      ${results
        .slice(0, 40)
        .map((r) => {
          if (r.kind === "concept") return renderConceptCard(r.item, r.idx);
          if (r.kind === "pastExam") {
            const q = r.item;
            return `
              <div class="question-card">
                <div class="question-meta">
                  <div class="meta-badges">
                    <span class="q-badge source">${escapeHtml(r.paper.year)} · ${escapeHtml(q.qNum || "")}</span>
                    <span class="q-badge type-calc">${escapeHtml(q.topicZh || q.topicEn || "")}</span>
                    ${q.marks ? `<span class="q-badge diff-medium">[${escapeHtml(q.marks)}]</span>` : ""}
                  </div>
                </div>
                ${bilingualBlock(q.questionEn, q.questionZh)}
                <div class="question-actions">
                  <button class="action-btn primary" onclick="window.APP.toggleBox('${r.solId}', this, '📖 查看真题标准解答与评分要点 (Show Solution)', '🔼 收起解答 (Hide Solution)')">
                    🔼 收起解答 (Hide Solution)
                  </button>
                </div>
                <div class="solution-box open" id="${r.solId}">
                  ${bilingualBlock(q.solutionEn, q.solutionZh)}
                </div>
              </div>
            `;
          }
          return renderPracticeCard(r.item);
        })
        .join("")}
    `;
  }

  /* ------------------------------------------------------------------ render */
  function render() {
    const main = $("mainContent");
    if (!main) return;

    if (!STATE.course) {
      main.innerHTML = renderHome();
      updateProgressUI();
      return;
    }

    const q = ($("globalSearchInput")?.value || "").trim();
    const view = STATE.currentView;
    let html;
    if (q.length >= 2) html = renderSearchView(q);
    else if (view === "overview") html = renderOverview();
    else if (view === "practice") html = renderPracticeBankView();
    else if (view === "past-exams") html = renderPastExamsView();
    else if (view === "labs") html = courseLabs() ? courseLabs().renderAllLabsView() : emptyState("本课程暂无交互实验室", "");
    else if (chapterKeys().includes(view)) html = renderChapterView(view);
    else html = renderOverview();

    const errors = STATE.course.errors || [];
    const errorBanner = errors.length
      ? `<div class="load-error">⚠️ 部分课程文件加载失败（请检查 course.js 中的 scripts 路径）：<br/><code>${errors.map(escapeHtml).join("<br/>")}</code></div>`
      : "";

    main.innerHTML = errorBanner + html;
    updateProgressUI();
    renderMathInContainer(main);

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
  }

  /* ------------------------------------------------------------------ public API (used by inline handlers & labs) */
  window.APP = {
    navigate(view, tab) {
      if (tab) STATE.currentChapterTab = tab;
      const h = buildHash(STATE.courseId, view);
      if (location.hash === h) route();
      else location.hash = h;
    },
    openCourse(courseId) {
      location.hash = buildHash(courseId || null, "overview");
    },
    goHome() {
      location.hash = "#/";
    },
    setChapterTab(tab) {
      STATE.currentChapterTab = tab;
      render();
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
      render();
    },
    toggleBox(boxId, btn, closedText, openText) {
      const box = $(boxId);
      if (!box) return;
      const isOpen = box.classList.toggle("open");
      if (btn) btn.textContent = isOpen ? openText : closedText;
      if (isOpen) renderMathInContainer(box);
    },
    renderMathInContainer,
    refresh: render,
    state: () => STATE
  };

  /* ------------------------------------------------------------------ boot */
  function applyTheme() {
    const btn = $("themeToggleBtn");
    if (STATE.theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      if (btn) btn.textContent = "☀️";
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (btn) btn.textContent = "🌙";
    }
  }

  function applyLang() {
    document.body.classList.remove("lang-bilingual", "lang-zh", "lang-en");
    document.body.classList.add(`lang-${STATE.langMode}`);
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === STATE.langMode));
  }

  async function boot() {
    applyTheme();
    applyLang();

    document.querySelectorAll(".lang-btn").forEach((b) =>
      b.addEventListener("click", () => {
        STATE.langMode = b.dataset.lang;
        Hub.storage.set("lang", STATE.langMode);
        applyLang();
      })
    );
    $("themeToggleBtn")?.addEventListener("click", () => {
      STATE.theme = STATE.theme === "dark" ? "light" : "dark";
      Hub.storage.set("theme", STATE.theme);
      applyTheme();
    });
    $("mobileMenuBtn")?.addEventListener("click", () => $("appSidebar")?.classList.toggle("open"));
    $("globalSearchInput")?.addEventListener("input", render);
    $("courseSwitcher")?.addEventListener("change", (e) => window.APP.openCourse(e.target.value));
    $("progressPill")?.addEventListener("click", () => window.APP.navigate("practice"));
    $("appSidebar")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".nav-item");
      if (!btn) return;
      if (btn.hasAttribute("data-course")) window.APP.openCourse(btn.getAttribute("data-course"));
      else window.APP.navigate(btn.dataset.target);
    });
    window.addEventListener("hashchange", route);

    await Hub.loadRegistry();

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

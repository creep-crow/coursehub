/* Standalone exam planner and CourseHub sidebar view. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  if (LH.examPlannerUI) return;
  const mounts = new WeakMap();
  const settings = new Map();
  const icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 20V4m0 16h16M7 15l4-5 4 2 5-7"/></svg>';
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function bi(zh, en) {
    if (!zh || !en || zh === en) return esc(zh || en);
    return `<span class="zh-inline">${esc(zh)}</span> <span class="en-block-secondary" lang="en">${esc(en)}</span>`;
  }
  function setBudgetValue(range) {
    const n = range.value;
    const classes = range.ownerDocument?.body?.classList;
    const zh = `${n} 分钟`, en = `${n} minutes`;
    range.setAttribute?.("aria-valuetext", classes?.contains("lang-en") ? en : classes?.contains("lang-zh") ? zh : `${zh} / ${en}`);
  }
  window.addEventListener?.("coursehub:languagechange", () => {
    document.querySelectorAll('.lh-ep-field input[type="range"]').forEach(setBudgetValue);
  });

  const marks = value => Number(value.toFixed(1));
  const percent = value => `${Math.round(value * 100)}%`;
  const title = bi("备考规划", "Exam readiness");
  function name(record, id) {
    const zh = record?.titleZh || record?.labelZh;
    const en = record?.titleEn || record?.labelEn;
    if (zh || en) return bi(zh, en);
    const reference = [record?.parentPaperYear, record?.subPart].filter(Boolean).join(" · ");
    return esc(record?.title || reference || id);
  }
  function empty(courseId, message) {
    return `<section class="lh-ep-card"><h2 class="lh-ep-title">${title}</h2><p>${icon} ${message}</p><a class="lh-ep-link" href="#/${encodeURIComponent(courseId)}/practice">${bi("打开课程题库", "Open course practice")}</a></section>`;
  }

  function queue(plan, items, nodes, courseId) {
    if (!plan.steps.length) return `<p>${icon} ${bi("当前预算下没有可提升预计得分的组合。可调整时长或考试日期。", "No group of concepts adds marks within this budget. Try another budget or exam date.")}</p>`;
    return `<p>${bi(`${plan.totalMinutes} 分钟`, `${plan.totalMinutes} min`)} · ${bi("掌握后预计增加", "Gain if mastered")} <strong>+${marks(plan.forecastMarks - plan.baselineMarks)}</strong></p>
      <ol class="lh-ep-list">${plan.steps.map(step => {
      const tags = step.closure.map(id => `<li class="lh-ep-tag">${name(nodes.get(id), id)}</li>`).join("");
      const href = `#/${encodeURIComponent(courseId)}/harness/teach/${encodeURIComponent(step.closure[0])}`;
      return `<li><h4>${name(items.get(step.itemId), step.itemId)}</h4><ul class="lh-ep-tags">${tags}</ul>
        <p>${bi(`${step.estimatedMinutes} 分钟`, `${step.estimatedMinutes} min`)} · +${marks(step.deltaMarks)} ${bi("预计分", "expected marks")}</p>
        <a class="lh-ep-link" href="${esc(href)}">${bi("推演首个概念", "Study first concept")}</a></li>`;
    }).join("")}</ol>`;
  }

  function forecastPanel(result, rules) {
    const range = `${marks(result.verifiedFloorMarks)}–${marks(result.potentialCeilingMarks)}`;
    const score = result.evaluatedCoverage > 0
      ? `<p>${bi("预计得分", "Expected marks")} <strong>${marks(result.expectedMarks)} / ${result.paperMaxMarks}</strong></p>` : "";
    const hazardList = result.hazards.map(hazard => {
      const rule = rules.get(hazard.id) || hazard;
      return `<li><details><summary>${name(rule, hazard.id)} · ${percent(hazard.penalty)}</summary><p>${bi(rule.counterexampleZh, rule.counterexampleEn || rule.counterexample)}</p></details></li>`;
    }).join("");
    const prunedList = ["optional", "legacy"].map(scope => {
      const label = scope === "optional" ? bi("选修", "Optional") : bi("旧考纲", "Legacy");
      return `<p>${label} (${result.prunedCounts[scope]})${result.pruned[scope].length ? ' · ' + result.pruned[scope].map(item => name(item, item.id)).join(", ") : ""}</p>`;
    }).join("");
    return `<section class="lh-ep-section"><h3>${bi("试卷预测", "Paper forecast")}</h3>
      <p>${bi("已评估覆盖率", "Assessed coverage")} <strong>${percent(result.evaluatedCoverage)}</strong></p>${score}
      <p>${bi("已验证底分 / 潜力区间", "Verified floor to potential ceiling")}</p>
      <p class="lh-ep-score">${range} / ${result.paperMaxMarks}</p></section>
      <section class="lh-ep-section"><h3>${bi("易错规则", "Misconception risks")}</h3>
      ${hazardList ? `<ul class="lh-ep-list">${hazardList}</ul>` : `<p>${bi("尚无已记录的活跃风险。", "No active risks recorded.")}</p>`}</section>
      <details class="lh-ep-section"><summary>${bi("未计入的考纲条目", "Excluded syllabus items")}</summary>${prunedList}</details>`;
  }

  async function renderInto(container, courseId) {
    if (!container) return;
    const token = {};
    mounts.set(container, token);
    try {
      const data = window.CourseHub?.get?.(courseId)?.data;
      if (!LH.examPlanner || !LH.learnerModel || !data?.graph || !data.examBlueprint?.items?.some(item => item.syllabusScope === "core")) {
        container.innerHTML = empty(courseId, bi("课程尚未提供核心考纲映射。可先练习已收录的题目。", "This course has no mapped core exam items yet. You can practice its published questions."));
        return;
      }
      await LH.store?.init?.();
      if (mounts.get(container) !== token) return;
      const overlay = LH.store?.getOverlay?.(courseId) || LH.learnerModel.createEmptyOverlay(courseId);
      const prefs = settings.get(courseId) || { minutes: 120, date: "" };
      settings.set(courseId, prefs);
      const { graph, examBlueprint: blueprint } = data;
      const items = new Map(blueprint.items.map(item => [item.id, item]));
      const nodes = new Map(graph.nodes.map(node => [node.id, node]));
      const rules = new Map((data.misconceptions || []).map(rule => [rule.id, rule]));
      container.innerHTML = `<section class="lh-ep-page"><h2 class="lh-ep-title">${title}</h2><div class="lh-ep-grid">
        <section class="lh-ep-card lh-ep-main"><h3>${bi("复习队列", "Study queue")}</h3>
        <label class="lh-ep-field">${bi("可用时间", "Study budget")} <span data-minutes aria-hidden="true"></span>
        <input type="range" min="0" max="480" step="5" value="${prefs.minutes}"></label>
        <div data-queue></div></section><aside class="lh-ep-card lh-ep-aside">
        <label class="lh-ep-field">${bi("考试日期", "Exam date")}<input type="date" value="${esc(prefs.date)}"></label>
        <p data-countdown role="status"></p><div data-forecast></div></aside></div></section>`;
      const range = container.querySelector('input[type="range"]'), date = container.querySelector('input[type="date"]');
      function update(includeForecast) {
        const now = Date.now(), today = new Date(now);
        const exam = prefs.date ? new Date(`${prefs.date}T00:00:00`) : today;
        const options = { blueprint, graph, overlay, examDateTs: Math.max(now, +exam), now, budgetMinutes: prefs.minutes };
        const plan = LH.examPlanner.planMinimumPath(options);
        setBudgetValue(range);
        container.querySelector('[data-minutes]').innerHTML = bi(`${prefs.minutes} 分钟`, `${prefs.minutes} min`);
        container.querySelector('[data-queue]').innerHTML = queue(plan, items, nodes, courseId);
        if (includeForecast) {
          const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
          const days = Math.max(0, Math.round((exam - midnight) / 86400000));
          container.querySelector('[data-countdown]').innerHTML = prefs.date ? bi(`距考试 ${days} 天`, `${days} ${days === 1 ? "day" : "days"} to exam`) : bi("按今天的记忆状态预测", "Forecast for today");
          container.querySelector('[data-forecast]').innerHTML = forecastPanel(LH.examPlanner.computeExamReadiness(options), rules);
        }
      }
      range.oninput = () => { prefs.minutes = Number(range.value); update(false); };
      date.onchange = () => { prefs.date = date.value; update(true); };
      update(true);
    } catch (error) {
      if (mounts.get(container) === token) container.innerHTML = empty(courseId, bi("无法读取备考数据，请重新打开规划页。", "Exam data could not be loaded. Reopen the planner to retry."));
      console.error("[exam planner]", error);
    }
  }
  LH.examPlannerUI = { renderInto };
  // Standalone hosts can mount the planner without loading the workbench shell.
  if (LH.ui) return;
  window.CourseHub?.registerExtension?.({ id: "exam-planner", views: {
    "exam-readiness": { icon: "∑", navZh: "备考规划", navEn: "Exam readiness", render: () => '<div class="lh-ep-mount"></div>' }
  }, afterRender(ctx, main) {
    if (ctx.view === "exam-readiness") renderInto(main?.querySelector?.(".lh-ep-mount"), ctx.courseId);
  } });
})();

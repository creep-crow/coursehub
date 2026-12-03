/* LearnHarness UI — workbench. Installed by the UI facade after all scripts load. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  const modules = LH.uiModules = LH.uiModules || {};
  modules.workbench = function (runtime) {
    const findState = { open: false, query: "", activeIdx: 0, totalBlocks: 0, totalHits: 0, opener: null };

    function updateDeltaDom(ev) {
      const stream = document.querySelector(`[data-lh-stream="${runtime.cssAttrEscape(ev.chatId)}"]`);
      if (!stream) return;

      let proseEl = stream.querySelector(`.lh-turn-prose[data-lh-msg-id="${runtime.cssAttrEscape(ev.messageId)}"]`);
      if (!proseEl) {
        const shellEntry = stream.querySelector(".lh-superseded-shell");
        if (shellEntry) {
          shellEntry.classList.remove("lh-superseded-shell");
          shellEntry.setAttribute("data-lh-entry-msg-id", ev.messageId || "");
          const sideBtn = shellEntry.querySelector(".lh-step-side-btn");
          if (sideBtn) sideBtn.setAttribute("data-lh-msg-id", ev.messageId || "");
          proseEl = shellEntry.querySelector(".lh-turn-prose");
          if (proseEl) proseEl.setAttribute("data-lh-msg-id", ev.messageId || "");
        }
      }
      if (!proseEl) {
        const chat = runtime.storeReady && runtime.store() ? runtime.store().getChat(ev.chatId) : null;
        const msg = chat && Array.isArray(chat.messages) ? chat.messages.find((m) => m.id === ev.messageId) : null;
        const inferredRole =
          (msg && msg.agentRole) ||
          ev.agentRole ||
          (chat ? (chat.kind === "practice" ? "practitioner" : chat.phase === "probe" ? "prober" : "teacher") : "teacher");
        const roleInfo = runtime.roleDisplayInfo(inferredRole);

        const prevEntries = stream.querySelectorAll(".lh-turn-entry");
        const lastEntry = prevEntries.length ? prevEntries[prevEntries.length - 1] : null;
        const isCont = Boolean(lastEntry && lastEntry.classList.contains(`role-${roleInfo.cls}`) && stream.lastElementChild === (stream.querySelector(".lh-running-bar") || lastEntry));

        if (isCont) {
          const divEl = document.createElement("div");
          divEl.className = "lh-step-divider";
          divEl.setAttribute("aria-hidden", "true");
          const rb0 = stream.querySelector(".lh-running-bar");
          if (rb0) stream.insertBefore(divEl, rb0);
          else stream.appendChild(divEl);
        }

        const entry = document.createElement("div");
        entry.className = `lh-turn-entry role-${runtime.esc(roleInfo.cls)}${isCont ? " is-continuation" : ""}`;
        entry.setAttribute("data-lh-entry-msg-id", ev.messageId || "");
        entry.innerHTML = `
          <div class="lh-turn-header">
            <span class="lh-role-tag"><span class="lh-braille-spinner" aria-hidden="true"></span>${roleInfo.label}</span>
            <button type="button" class="lh-step-side-btn" data-lh-action="open-step-side" data-lh-chat-id="${runtime.esc(ev.chatId)}" data-lh-msg-id="${runtime.esc(ev.messageId)}" title="针对此步旁路追问"><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 3.5h11v7.5H6l-3.5 2.5V3.5z"/></svg></button>
          </div>
          <details class="lh-think-details lh-step-think" style="display:none"><summary>${runtime.bi("思考过程", "Thinking")}</summary><div class="lh-think-body"></div></details>
          <div class="lh-turn-prose" data-lh-msg-id="${runtime.esc(ev.messageId)}"></div>
        `;
        const runningBar = stream.querySelector(".lh-running-bar");
        if (runningBar) stream.insertBefore(entry, runningBar);
        else stream.appendChild(entry);
        proseEl = entry.querySelector(".lh-turn-prose");
      }

      const entryEl = proseEl.closest(".lh-turn-entry");
      if (entryEl) {
        const roleTag = entryEl.querySelector(".lh-role-tag");
        if (roleTag && !roleTag.querySelector(".lh-braille-spinner")) {
          const sp = document.createElement("span");
          sp.className = "lh-braille-spinner";
          sp.setAttribute("aria-hidden", "true");
          roleTag.insertBefore(sp, roleTag.firstChild);
        }
      }
      if (entryEl && ev.reasoning) {
        let details = entryEl.querySelector(".lh-step-think");
        if (!details) {
          details = document.createElement("details");
          details.className = "lh-think-details lh-step-think";
          details.innerHTML = `<summary>${runtime.bi("思考过程", "Thinking")}</summary><div class="lh-think-body"></div>`;
          proseEl.parentNode.insertBefore(details, proseEl);
        } else if (details.compareDocumentPosition(proseEl) & 2) {
          // Ensure reasoning-first: details always sits above proseEl
          proseEl.parentNode.insertBefore(details, proseEl);
        }
        details.style.display = "";
        const body = details.querySelector(".lh-think-body");
        if (body) body.textContent = ev.reasoning;
      }

      const chatForCite = runtime.storeReady && runtime.store() ? runtime.store().getChat(ev.chatId) : null;
      proseEl.innerHTML = runtime.mdCited(ev.content || "", (chatForCite && chatForCite.courseId) || "");
      runtime.math(proseEl);
      attachCodeCopyButtons(proseEl);
    }

    /* ==========================================================================
     * Shared Chat Stream, Dock & Extraction Helpers
     * ======================================================================== */

    function isChatEligibleForExtract(chat) {
      if (!chat || chat.status === "running") return false;
      const ag = runtime.agent();
      if (ag && typeof ag.isRunning === "function" && ag.isRunning(chat.id)) return false;
      if (chat.phase === "completed") return true;
      if (chat.kind === "practice" && !chat.pending) {
        const msgs = Array.isArray(chat.messages) ? chat.messages : [];
        return msgs.some(
          (m) =>
            m &&
            ((m.role === "tool" && m.toolName === "lh_conclude_problem") ||
              (m.role === "assistant" &&
                Array.isArray(m.toolCalls) &&
                m.toolCalls.some((tc) => tc && tc.name === "lh_conclude_problem")))
        );
      }
      return false;
    }

    function renderPhaseRail(chat) {
      if (chat && chat.kind === "practice") {
        return `
          <div class="lh-phase-rail practice" ${runtime.labelAttr("aria-label", "提取练习", "Retrieval practice")}>
            <div class="lh-phase-step active">
              <span class="lh-phase-index">${runtime.svgIcon("pencil", 12)}</span>
              <div class="lh-phase-meta">
                <strong>${runtime.bi("提取练习", "Retrieval Practice")}</strong>
              </div>
            </div>
          </div>
        `;
      }

      const phase = chat ? chat.phase : "probe";
      const hasPlan = Boolean(chat && chat.plan && Array.isArray(chat.plan.nodes) && chat.plan.nodes.length);
      const isCompleted = phase === "completed";

      const steps = [
        {
          idx: 1,
          zh: "诊断结论",
          en: "Diagnosis",
          done: Boolean(chat && phase !== "probe"),
          active: Boolean(chat && phase === "probe")
        },
        {
          idx: 2,
          zh: "依赖图",
          en: "Lesson map",
          done: hasPlan,
          active: Boolean(chat && phase === "teach" && !hasPlan)
        },
        {
          idx: 3,
          zh: "单步推演",
          en: "Step-by-step",
          done: isCompleted,
          active: Boolean(chat && phase === "teach" && hasPlan)
        },
        {
          idx: 4,
          zh: "融会贯通",
          en: "Synthesized",
          done: isCompleted,
          active: false
        }
      ];

      return `
        <div class="lh-phase-rail" ${runtime.labelAttr("aria-label", "推演阶段", "Derivation stages")}>
          ${steps
            .map(
              (st) => `
            <div class="lh-phase-step ${st.done ? "done" : ""} ${st.active ? "active" : ""}">
              <span class="lh-phase-index">${st.done ? "✓" : st.idx}</span>
              <div class="lh-phase-meta">
                <strong>${runtime.bi(st.zh, st.en)}</strong>
              </div>
            </div>`
            )
            .join("")}
        </div>
      `;
    }

    function renderSessionList(courseId, chats, activeChatId, opts) {
      const o = opts || {};
      const ag = runtime.agent();
      const isPractice = Boolean(o.practiceMode);
      const newAction = isPractice ? "new-practice" : "new-session";
      const selectAction = isPractice ? "select-practice-chat" : "select-chat";
      const titleHtml = isPractice ? runtime.bi("练习会话", "Practice Sessions") : runtime.bi("推演会话", "Sessions");
      const newBtnHtml = isPractice ? runtime.bi("新建练习", "New Practice") : runtime.bi("新建推演", "New Session");
      const emptyText = isPractice
        ? runtime.bi("暂无练习会话，请在右侧发起无提示练习。", "No practice sessions yet. Start an unprompted practice on the right.")
        : runtime.bi("暂无会话，请在左侧发起新推演。", "No sessions yet. Start a new one on the left.");
      const colTag = isPractice ? "aside" : "section";

      const items = chats
        .map((c) => {
          const isActive = c.id === activeChatId;
          const cRunning = Boolean(ag && typeof ag.isRunning === "function" && ag.isRunning(c.id));
          const concluded = c.kind === "practice" && isChatEligibleForExtract(c);
          const statusLabel = cRunning
            ? runtime.bi("思考中", "Running")
            : c.status === "running"
            ? runtime.bi("已中断", "Interrupted")
            : c.status === "error"
            ? runtime.bi("出错", "Error")
            : c.phase === "completed" || concluded
            ? runtime.bi("已结题", "Concluded")
            : c.phase === "teach"
            ? runtime.bi("推演中", "Tutoring")
            : c.kind === "practice"
            ? runtime.bi("练习中", "Practicing")
            : runtime.bi("诊断中", "Diagnosing");
          return `
            <div class="lh-session-item ${isActive ? "active" : ""}">
              <button type="button" class="lh-session-select" data-lh-action="${selectAction}" data-lh-chat-id="${runtime.esc(c.id)}">
                <span class="lh-session-title">${runtime.esc(c.goal || (isPractice ? "提取练习" : "未命名推演"))}</span>
                <span class="lh-session-meta"><span>${statusLabel}</span>${c.chapterKey ? `<span>· ${runtime.esc(c.chapterKey)}</span>` : ""}</span>
              </button>
              <button type="button" class="lh-session-del" data-lh-action="delete-chat" data-lh-chat-id="${runtime.esc(c.id)}" ${runtime.labelAttr("title", "删除会话", "Delete session")} ${runtime.labelAttr("aria-label", "删除会话", "Delete session")}>✕</button>
            </div>
          `;
        })
        .join("");

      const mobileOpenCls = isPractice && runtime.practiceMobileRailOpen && runtime.isMobileWorkbenchViewport() ? " mobile-open" : "";
      return `
        <${colTag} class="lh-sessions-col${mobileOpenCls}" ${mobileOpenCls ? 'role="dialog" aria-modal="true"' : ""} ${runtime.labelAttr("aria-label", isPractice ? "练习会话列表" : "推演会话列表", isPractice ? "Practice sessions" : "Tutor sessions")}>
          <div class="lh-sessions-head">
            <h3>${titleHtml}</h3>
            <div class="lh-sessions-head-actions">
              <button type="button" class="lh-btn primary lh-new-session-btn" data-lh-action="${newAction}">+ ${newBtnHtml}</button>
              ${
                !isPractice
                  ? `<button type="button" class="lh-mini-btn lh-rail-accordion-btn" data-lh-action="toggle-sessions-rail" ${runtime.labelAttr("title", "折叠/展开会话列表", "Toggle session list")} ${runtime.labelAttr("aria-label", "折叠或展开会话列表", "Toggle session list")} aria-expanded="${runtime.sessionsRailCollapsed ? "false" : "true"}">${runtime.svgIcon(runtime.sessionsRailCollapsed ? "chevronRight" : "chevronDown", 14)}</button>`
                  : `<button type="button" class="lh-mini-btn lh-mobile-rail-close-only" data-lh-action="close-practice-mobile-rail" ${runtime.labelAttr("title", "关闭练习会话列表", "Close practice sessions")} ${runtime.labelAttr("aria-label", "关闭练习会话列表", "Close practice sessions")}>✕</button>`
              }
            </div>
          </div>
          <div class="lh-session-list">
            ${items || `<p class="lh-hint-text">${emptyText}</p>`}
          </div>
        </${colTag}>
      `;
    }

    const launchModes = new Map();
    const expandedCalibration = new Set();

    function pacingToggle(courseId, chat, running) {
      const mode = chat ? chat.pacingMode || "deep" : launchModes.get(courseId) || "deep";
      return `<div class="lh-pacing-toggle" role="group" ${runtime.labelAttr("aria-label", "学习节奏", "Pacing")} data-course="${runtime.esc(courseId)}" data-chat="${runtime.esc(chat?.id || "")}">
        ${[["deep", "精学", "Deep Mastery"], ["sprint", "冲刺", "Exam Sprint"]].map(([value, zh, en]) => `<button type="button" data-lh-action="set-pacing" data-mode="${value}" aria-pressed="${value === mode}" ${running ? "disabled" : ""}>${runtime.bi(zh, en)}</button>`).join("")}
      </div>`;
    }

    runtime.actions["set-pacing"] = async target => {
      const group = target.closest(".lh-pacing-toggle");
      const mode = target.dataset.mode;
      if (target.getAttribute("aria-pressed") === "true") return;
      if (group.dataset.chat) {
        await LH.agent.setPacingMode(group.dataset.chat, mode);
        runtime.refreshIfHarnessView();
      } else {
        launchModes.set(group.dataset.course, mode);
        for (const button of group.querySelectorAll("button")) button.setAttribute("aria-pressed", String(button === target));
      }
    };

    function calibrationRail(courseId) {
      const model = LH.learnerModel;
      const overlay = runtime.store().getOverlay?.(courseId);
      const graph = runtime.getCourseGraph(courseId);
      const calibration = model?.computeBrierCalibration(overlay?.records || []);
      const known = Object.keys(overlay?.nodes || {}).filter(id => overlay.nodes[id].held);
      const outer = graph && model ? model.computeFringes(graph, known).outer.slice(0, 2) : [];
      const graphHref = `#/${encodeURIComponent(courseId)}/harness-graph`;
      const rows = outer.map(id => {
        const node = graph.nodes.find(n => n.id === id);
        const title = node?.titleZh || node?.labelZh || node?.titleEn || id;
        return `<a class="lh-fringe-link" href="${graphHref}" data-lh-action="open-fringe-node" data-node="${runtime.esc(id)}" title="${runtime.esc(title)}">K<sup>O</sup> · ${runtime.esc(title)}</a>`;
      });
      return `<details class="lh-calibration" data-course="${runtime.esc(courseId)}" ${expandedCalibration.has(courseId) ? "open" : ""}>
        <summary>${runtime.bi("校准与学习边界", "Calibration & Fringe")}</summary>
        <div class="lh-calibration-lines"><span>Brier ${calibration?.N ? calibration.BS.toFixed(2) : "—"} · ${runtime.bi("偏差", "Bias")} ${calibration?.N ? Math.round(100 * calibration.bias) + "%" : "—"}</span>
        ${rows.join("")}<a href="#/${encodeURIComponent(courseId)}/exam-readiness">${runtime.bi("备考规划", "Exam Readiness")}</a></div></details>`;
    }

    runtime.actions["open-fringe-node"] = target => {
      const gs = runtime.getGraphState(target.closest("details").dataset.course);
      gs.chapter = "";
      gs.selectedNodeId = target.dataset.node;
    };

    function bindCalibrationToggle(main) {
      const details = main?.querySelector?.(".lh-calibration");
      details?.addEventListener("toggle", () => {
        if (!details.isConnected) return;
        if (details.open) expandedCalibration.add(details.dataset.course);
        else expandedCalibration.delete(details.dataset.course);
      });
    }

    function renderLaunchPanel(ctx) {
      const s = runtime.store();
      const ready = s.isReady();
      if (!ready.ok) {
        return `
          <div class="lh-launch-panel">
            <div class="lh-launch-head">
              <h3>${runtime.bi("AI 导师推演工作台", "AI Tutor Workbench")}</h3>
              ${runtime.renderWbRailToggleBtnHtml()}
            </div>
            <div class="lh-alert warn">
              ${runtime.bi(...runtime.readinessLabels(ready))}
            </div>
            <button type="button" class="lh-btn primary" data-lh-action="open-settings">${runtime.bi("打开 AI 设置", "Open AI Settings")}</button>
          </div>
        `;
      }

      const chapters = (ctx.course && ctx.course.manifest && ctx.course.manifest.chapters) || [];
      const chapterOpts = [
        `<option value="">不限定章节（全课程）</option>`,
        ...chapters.map((ch) => `<option value="${runtime.esc(ch.key)}">${runtime.esc(ch.navZh || ch.key)}${ch.navEn ? " · " + runtime.esc(ch.navEn) : ""}</option>`)
      ].join("");

      const chips = chapters
        .slice(0, 6)
        .map((ch) => {
          const title = ch.navZh || ch.navEn || ch.key;
          return `<button type="button" class="lh-preset-chip" data-lh-action="fill-goal" data-lh-goal="${runtime.esc(title)}" data-lh-chapter="${runtime.esc(ch.key)}">${runtime.esc(title)}</button>`;
        })
        .join("");

      return `
        <div class="lh-launch-panel">
          <div class="lh-launch-head">
            <h3>${runtime.bi("发起一次单步推演", "Start a Guided Derivation")}</h3>
            ${runtime.renderWbRailToggleBtnHtml()}
          </div>
          <p>${runtime.bi("输入你想真正弄懂的概念、定理或代码机制。导师会先探测你的理解边界，再构建最小依赖图，一次一步陪你推导出结论。", "Enter a concept, theorem, or code mechanic you want to make obvious from first principles.")}</p>
          ${pacingToggle(ctx.courseId)}
          <div class="lh-launch-form">
            <div class="lh-field">
              <div class="lh-field-head">
                <label for="lhLaunchGoal">${runtime.bi("学习目标", "Learning Goal")}</label>
                ${runtime.renderMathToolbarHtml("lhLaunchGoal", { compact: true })}
              </div>
              <textarea id="lhLaunchGoal" class="lh-textarea" rows="3" ${runtime.labelAttr("placeholder", "例如：为什么 Bézout 等式能由带余除法与最小正整数存在性推出？", "For example, how do division with remainder and the least positive integer imply Bézout’s identity?")}></textarea>
              ${runtime.renderMathPreviewSlotHtml("lhLaunchGoal", "")}
            </div>
            <div class="lh-launch-row">
              <div class="lh-field" style="flex:1;min-width:200px;">
                <label for="lhLaunchChapter">${runtime.bi("聚焦章节（可选）", "Focus Chapter (Optional)")}</label>
                <select id="lhLaunchChapter" class="lh-select">${chapterOpts}</select>
              </div>
              <div style="align-self:flex-end;">
                <button type="button" class="lh-btn primary" data-lh-action="start-teach">${runtime.bi("开始推演", "Start")}</button>
              </div>
            </div>
            ${chips ? `<div><span class="lh-hint-text">${runtime.bi("快速填入章节主题：", "Quick fill chapter topic:")}</span><div class="lh-preset-chips">${chips}</div></div>` : ""}
          </div>
        </div>
      `;
    }

    function renderPracticeLaunchPanel(ctx) {
      const s = runtime.store();
      const ready = s.isReady();
      const sessionsToggleBtn = `<button type="button" class="lh-mini-btn lh-practice-rail-toggle-btn" data-lh-action="toggle-sessions-rail" ${runtime.labelAttr("title", "打开/收起练习会话列表", "Toggle practice sessions")} ${runtime.labelAttr("aria-label", "打开或收起练习会话列表", "Toggle practice sessions")} aria-expanded="${runtime.isMobileWorkbenchViewport() ? (runtime.practiceMobileRailOpen ? "true" : "false") : runtime.sessionsRailCollapsed ? "false" : "true"}">${runtime.svgIcon("menu", 14)} ${runtime.bi("练习会话", "Sessions")}</button>`;
      if (!ready.ok) {
        return `
          <div class="lh-launch-panel">
            <div class="lh-launch-head">
              <h3>${runtime.bi("无提示提取练习", "Unprompted Retrieval Practice")}</h3>
              ${sessionsToggleBtn}
            </div>
            <div class="lh-alert warn">
              ${runtime.bi(...runtime.readinessLabels(ready))}
            </div>
            <button type="button" class="lh-btn primary" data-lh-action="open-settings">${runtime.bi("打开 AI 设置", "Open AI Settings")}</button>
          </div>
        `;
      }

      const chapters = (ctx.course && ctx.course.manifest && ctx.course.manifest.chapters) || [];
      const chapterOpts = [
        `<option value="">全课程综合提取（不指定章节）</option>`,
        ...chapters.map((ch) => `<option value="${runtime.esc(ch.key)}">${runtime.esc(ch.navZh || ch.key)}${ch.navEn ? " · " + runtime.esc(ch.navEn) : ""}</option>`)
      ].join("");

      const chips = chapters
        .slice(0, 6)
        .map((ch) => {
          const title = ch.navZh || ch.navEn || ch.key;
          return `<button type="button" class="lh-preset-chip" data-lh-action="fill-practice-goal" data-lh-goal="${runtime.esc(title + " · 综合练习")}" data-lh-chapter="${runtime.esc(ch.key)}">${runtime.esc(title)}</button>`;
        })
        .join("");

      return `
        <div class="lh-launch-panel">
          <div class="lh-launch-head">
            <h3>${runtime.bi("发起一次无提示提取练习", "Start Unprompted Retrieval Practice")}</h3>
            ${sessionsToggleBtn}
          </div>
          <p>${runtime.bi("教练不会提前剧透本题考察哪个定理或解法。先尝试独立判断与推导；卡住时可请求最小提示，或进入前置概念隔离演练。", "The coach will not spoil which theorem or technique applies upfront. Attempt it first; request a minimal hint or isolate a prerequisite only when stuck.")}</p>
          ${pacingToggle(ctx.courseId)}
          <div class="lh-launch-form">
            <div class="lh-launch-row">
              <div class="lh-field" style="flex:1;min-width:220px;">
                <label for="lhPracticeChapter">${runtime.bi("练习章节范围", "Practice Scope")}</label>
                <select id="lhPracticeChapter" class="lh-select">${chapterOpts}</select>
              </div>
              <div style="align-self:flex-end;">
                <button type="button" class="lh-btn primary" data-lh-action="start-practice">${runtime.bi("开始无提示练习", "Start Practice")}</button>
              </div>
            </div>
            <div class="lh-field">
              <div class="lh-field-head">
                <label for="lhPracticeGoal">${runtime.bi("练习方向（可选，留空即按章节盲测）", "Practice Focus (Optional — leave blank for blind retrieval)")}</label>
                ${runtime.renderMathToolbarHtml("lhPracticeGoal", { compact: true })}
              </div>
              <textarea id="lhPracticeGoal" class="lh-textarea" rows="2" ${runtime.labelAttr("placeholder", "可选：例如“真题风格综合判断”或留空由教练盲测出题", "Optional. Describe a practice goal or leave blank for a blind test.")}></textarea>
              ${runtime.renderMathPreviewSlotHtml("lhPracticeGoal", "")}
            </div>
            ${chips ? `<div><span class="lh-hint-text">${runtime.bi("按章节快速启动：", "Quick start by chapter:")}</span><div class="lh-preset-chips">${chips}</div></div>` : ""}
          </div>
        </div>
      `;
    }

    function parseToolArgs(rawArgs) {
      if (!rawArgs) return {};
      if (typeof rawArgs === "object") return rawArgs;
      if (typeof rawArgs === "string") {
        try {
          const parsed = JSON.parse(rawArgs);
          return parsed && typeof parsed === "object" ? parsed : {};
        } catch (_) {
          return {};
        }
      }
      return {};
    }

    function getRejectedToolErrors(chat) {
      const rejected = new Map();
      const msgs = Array.isArray(chat && chat.messages) ? chat.messages : [];
      for (let i = 0; i < msgs.length; i++) {
        const m = msgs[i];
        if (!m || m.role !== "tool" || m.display !== "hidden" || !m.toolCallId) continue;
        if (typeof m.content === "string" && m.content.trim().startsWith("{")) {
          try {
            const parsed = JSON.parse(m.content);
            if (parsed && typeof parsed.error === "string" && parsed.error && !rejected.has(m.toolCallId)) {
              rejected.set(m.toolCallId, parsed.error);
            }
          } catch (_) {
            /* ignore */
          }
        }
      }
      return rejected;
    }

    function getRejectedToolCallIds(chat) {
      return new Set(getRejectedToolErrors(chat).keys());
    }

    function extractPosedQuestionFromToolCalls(tcs, chat) {
      if (!Array.isArray(tcs) || !tcs.length) return null;
      const rejectedIds = getRejectedToolCallIds(chat);
      const kindMap = {
        lh_pose_probe: "probe",
        lh_pose_check: "check",
        lh_pose_problem: "problem"
      };
      for (let j = 0; j < tcs.length; j++) {
        const tc = tcs[j];
        if (!tc || !kindMap[tc.name]) continue;
        if (tc.id && rejectedIds.has(tc.id)) continue;
        const args = parseToolArgs(tc.arguments);
        const prompt = String(args.prompt || args.statement || "").trim();
        if (!prompt) continue;
        return {
          toolCallId: tc.id || "",
          toolName: tc.name,
          kind: kindMap[tc.name],
          concept: args.concept || "",
          stepClaim: args.stepClaim || "",
          title: args.title || "",
          format: args.format || args.type || "free",
          difficulty: args.difficulty || "",
          isolated: Boolean(args.isolated),
          isolatedTarget: args.isolatedTarget || "",
          prompt: args.prompt || args.statement || "",
          options: Array.isArray(args.options) ? args.options.slice() : [],
          knowledgePoints: Array.isArray(args.knowledgePoints) ? args.knowledgePoints.slice() : [],
          isPendingActive: Boolean(chat && chat.pending && chat.pending.toolCallId === tc.id)
        };
      }
      return null;
    }

    function renderPosedQuestionCard(pq, chat, courseId) {
      if (!pq || !pq.prompt) return "";
      const cid = courseId || (chat && chat.courseId) || "";
      const kindBadge =
        pq.kind === "probe"
          ? runtime.bi("边界探测", "Diagnostic")
          : pq.kind === "check"
          ? runtime.bi("步骤检验", "Step Check")
          : pq.kind === "problem"
          ? runtime.bi("提取练习", "Practice")
          : runtime.bi("问题", "Question");
      const diffBadge = pq.difficulty ? `<span class="lh-diff-pill">${runtime.esc(pq.difficulty)}</span>` : "";
      const subtitle = pq.concept || pq.stepClaim || pq.title || "";
      const subtitleHtml = subtitle ? `<span class="lh-posed-q-subtitle">${runtime.mdInline(subtitle)}</span>` : "";
      const isolatedHtml = pq.isolated
        ? `<div class="lh-posed-q-isolated"><strong>${runtime.bi("前置概念隔离演练", "Isolated Prerequisite Drill")}</strong>${pq.isolatedTarget ? `<span> · ${runtime.esc(pq.isolatedTarget)}</span>` : ""}</div>`
        : "";
      const promptHtml = `<div class="lh-posed-q-prompt">${runtime.mdCited(pq.prompt, cid)}</div>`;

      let optionsHtml = "";
      if (
        (pq.format === "mcq" || pq.format === "tf" || !pq.format) &&
        Array.isArray(pq.options) &&
        pq.options.length > 0
      ) {
        optionsHtml = `
          <ol class="lh-posed-q-options">
            ${pq.options
              .map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                return `<li class="lh-posed-q-option"><span class="lh-posed-q-opt-letter">${letter}.</span><div class="lh-posed-q-opt-text">${runtime.mdInline(opt)}</div></li>`;
              })
              .join("")}
          </ol>
        `;
      }

      let kpHtml = "";
      if (
        (pq.format === "code_fill" || !pq.format) &&
        Array.isArray(pq.knowledgePoints) &&
        pq.knowledgePoints.length > 0
      ) {
        kpHtml = `
          <details class="lh-posed-q-kp">
            <summary>${runtime.bi(`本题涉及的知识点 (${pq.knowledgePoints.length})`, `Key knowledge points (${pq.knowledgePoints.length})`)}</summary>
            <div class="lh-posed-q-kp-list">
              ${pq.knowledgePoints
                .map(
                  (kp) =>
                    `<div class="lh-kp-item"><strong>${runtime.esc((kp && kp.title) || "")}：</strong><span>${runtime.mdInline((kp && kp.detail) || "")}</span></div>`
                )
                .join("")}
            </div>
          </details>
        `;
      }

      return `
        <div class="lh-posed-question-card type-${runtime.esc(pq.kind || "check")}" data-lh-question-call-id="${runtime.esc(pq.toolCallId || "")}">
          <div class="lh-posed-q-head">
            <span class="lh-posed-q-badge">${kindBadge}</span>
            ${diffBadge}
            ${subtitleHtml}
          </div>
          ${isolatedHtml}
          ${promptHtml}
          ${optionsHtml}
          ${kpHtml}
        </div>
      `;
    }

    function findWithdrawableAnswerMsgIdFallback(chat) {
      if (!chat || !Array.isArray(chat.messages)) return "";
      const msgs = chat.messages;
      let rejectedIds = null;
      for (let i = msgs.length - 1; i >= 0; i--) {
        const m = msgs[i];
        if (!m) continue;
        if (m.role === "assistant" || m.role === "context") continue;
        if (m.role === "tool" && m.display !== "answer") continue;
        if (m.display === "answer") {
          const hasRollback = Boolean(m._rollback && m._rollback.pending);
          const isFree = Boolean(m.answer && m.answer.questionKind === "free");
          let hasPriorQuestion = false;
          if (!hasRollback && !isFree) {
            if (!rejectedIds) rejectedIds = getRejectedToolCallIds(chat);
            for (let k = i - 1; k >= 0; k--) {
              const pm = msgs[k];
              if (pm && pm.role === "assistant" && Array.isArray(pm.toolCalls)) {
                if (
                  pm.toolCalls.some(
                    (tc) =>
                      tc &&
                      (tc.name === "lh_pose_probe" || tc.name === "lh_pose_check" || tc.name === "lh_pose_problem") &&
                      !(tc.id && rejectedIds.has(tc.id))
                  )
                ) {
                  hasPriorQuestion = true;
                  break;
                }
              }
            }
          }
          return hasRollback || isFree || hasPriorQuestion ? m.id || "__answer__" : "";
        }
        if (m.role === "user") return "";
      }
      return "";
    }

    function canWithdrawChat(chat) {
      if (!chat) return false;
      const ag = runtime.agent();
      if (!ag || typeof ag.withdrawAnswer !== "function") return false;
      if (typeof ag.canWithdrawAnswer === "function") {
        return Boolean(ag.canWithdrawAnswer(chat));
      }
      return Boolean(findWithdrawableAnswerMsgIdFallback(chat));
    }

    function findQuestionToolForMessage(chat, msg) {
      const msgs = Array.isArray(chat && chat.messages) ? chat.messages : [];
      if (msg && msg.toolCallId) {
        for (let i = 0; i < msgs.length; i++) {
          const tcs = msgs[i] && msgs[i].toolCalls;
          if (!Array.isArray(tcs)) continue;
          const hit = tcs.find((tc) => tc && tc.id === msg.toolCallId);
          if (hit) return hit;
        }
      }
      const idx = msgs.indexOf(msg);
      if (idx > 0) {
        for (let i = idx - 1; i >= 0; i--) {
          const m = msgs[i];
          if (m && m.role === "assistant" && Array.isArray(m.toolCalls)) {
            for (let j = m.toolCalls.length - 1; j >= 0; j--) {
              const tc = m.toolCalls[j];
              if (tc && (tc.name === "lh_pose_probe" || tc.name === "lh_pose_check" || tc.name === "lh_pose_problem")) {
                return tc;
              }
            }
          }
        }
      }
      return null;
    }

    function renderLearnerAnswerRecord(msg, chat, item) {
      const ans = msg.answer || {};
      const tc = findQuestionToolForMessage(chat, msg);
      const args = parseToolArgs(tc && tc.arguments);
      const optLetter =
        ans.selectedIndex != null && Number.isFinite(Number(ans.selectedIndex))
          ? String.fromCharCode(65 + Number(ans.selectedIndex))
          : null;
      const origOptText =
        optLetter && Array.isArray(args.options) && args.options[Number(ans.selectedIndex)] != null
          ? String(args.options[Number(ans.selectedIndex)])
          : "";
      const conf = ans.confidence != null ? Number(ans.confidence) : null;
      const confHtml =
        conf != null
          ? `<span class="lh-conf-pill">${conf}% · ${runtime.confBandHtml(conf)}</span>`
          : "";
      const outcome = ans.verifiedOutcome || chat.outcomes?.find(o => o.toolCallId && o.toolCallId === msg.toolCallId)?.outcome;
      const mistake = ans.graded === "incorrect" || outcome === "fail" || outcome === "partial";
      const refutation = mistake && conf >= 75 && (!ans.action || ans.action === "answer")
        ? `<aside class="lh-refutation-card"><strong>${runtime.bi("高把握度错答", "High-confidence error")}</strong>
          ${runtime.mdCited(args.explanation || args.modelSolution || args.solution || (args.options || [])[args.correctIndex] || "请重新核对推理依据 / Recheck your reasoning.", chat.courseId)}</aside>` : "";
      const gradeHtml =
        ans.graded === "correct"
          ? `<span class="lh-grade-badge correct">${runtime.bi("本地判分 正确", "Local check: Correct")}</span>`
          : ans.graded === "incorrect"
          ? `<span class="lh-grade-badge incorrect">${runtime.bi("本地判分 错误", "Local check: Incorrect")}</span>`
          : "";

      const ag = runtime.agent();
      const withdrawSupported = Boolean(ag && typeof ag.withdrawAnswer === "function");
      let canWithdraw = false;
      if (withdrawSupported) {
        if (item && typeof item.canWithdraw === "boolean") {
          canWithdraw = item.canWithdraw;
        } else if (chat) {
          const wid = findWithdrawableAnswerMsgIdFallback(chat);
          canWithdraw = Boolean(wid && (msg && msg.id ? wid === msg.id : wid === "__answer__"));
        }
      }
      const withdrawBtnHtml = canWithdraw
        ? `<button type="button" class="lh-mini-btn lh-withdraw-btn" data-lh-action="withdraw-answer" data-lh-chat-id="${runtime.esc((chat && chat.id) || "")}" data-lh-msg-id="${runtime.esc((msg && msg.id) || "")}" title="撤回此次提交并回到作答框修改">↺ ${runtime.bi("撤回重答", "Withdraw & Edit")}</button>`
        : "";

      const typed = ans.answer != null ? String(ans.answer).trim() : "";
      const actionNote =
        ans.action === "hint"
          ? runtime.bi("请求了最小提示", "Asked for a hint")
          : ans.action === "from_zero"
          ? runtime.bi("表示几乎从零开始", "Starting from scratch")
          : ans.action === "dont_know"
          ? runtime.bi("诚实标记不知道（不瞎猜）", "I don't know (marked honestly)")
          : "";
      const mainText = typed;
      const fmt = ans.format || args.format || args.type || "";
      const isCodeAnswer =
        fmt === "code_fill" ||
        fmt === "code_write" ||
        (typeof mainText === "string" && /\n[ \t]+\S/.test(mainText));
      const answerBodyHtml = !mainText
        ? actionNote
          ? `<div class="lh-learner-action">${actionNote}</div>`
          : ""
        : isCodeAnswer
        ? `<pre class="lh-code">${runtime.esc(mainText)}</pre>`
        : `<div class="lh-learner-prose">${runtime.md(mainText)}</div>`;

      const cites = Array.isArray(ans.citations) ? ans.citations : [];
      const citesHtml = cites.length
        ? `<div class="lh-dock-citations">${cites
            .map((c) => `<span class="lh-cite-chip"><span class="lh-cite-chip-text">“${runtime.esc(String((c && c.quote) || "").slice(0, 80))}”</span></span>`)
            .join("")}</div>`
        : "";

      return `
        <div class="lh-learner-record">
          <div class="lh-learner-meta">
            <span><strong>${runtime.bi("我的作答", "My Answer")}</strong>${optLetter ? ` · ${runtime.bi("选项 " + optLetter, "Option " + optLetter)}${origOptText ? ` · ${runtime.esc(origOptText)}` : ""}` : ""}</span>
            <span class="lh-pill-group">${confHtml}${gradeHtml}${withdrawBtnHtml}</span>
          </div>
          ${answerBodyHtml}
          ${refutation}
          ${citesHtml}
          ${ans.thinking ? `<div class="lh-learner-thinking"><strong>${runtime.bi("思考过程：", "Thinking: ")}</strong><span class="lh-learner-thinking-body">${runtime.mdInline(ans.thinking)}</span></div>` : ""}
        </div>
      `;
    }

    function outcomeDisplayInfo(outcome) {
      if (outcome === "solved") return { cls: "solved", zh: "独立解决", en: "Solved independently" };
      if (outcome === "assisted") return { cls: "assisted", zh: "提示后解决", en: "Solved with hint" };
      return { cls: "revealed", zh: "已揭晓解析", en: "Solution revealed" };
    }

    function renderVerifyCard(m) {
      const v = (m && m.verify) || {};
      const langMap = { c: "C11", cpp: "C++11", python: "Python 3" };
      const langLabel = langMap[v.language] || String(v.language || "");
      let statusCls = "err";
      let statusText = "✕ 运行异常";
      if (v.timedOut) {
        statusCls = "timeout";
        statusText = "✕ 超时终止";
      } else if (v.ok) {
        statusCls = "ok";
        statusText = "✓ 复算通过";
      } else if (v.stage === "compile") {
        statusCls = "err";
        statusText = "✕ 编译错误";
      }
      const dur = Number.isFinite(Number(v.durationMs)) ? `${Number(v.durationMs)}ms` : "";
      const hasStdout = Boolean(v.stdout && String(v.stdout).length);
      const hasStderr = Boolean(v.stderr && String(v.stderr).length);
      const truncHtml = v.truncated
        ? `<div class="lh-verify-trunc">${runtime.bi("输出已截断（超出 64KB 上限）", "Output truncated (exceeded 64KB limit)")}</div>`
        : "";
      return `
        <div class="lh-verify-card status-${runtime.esc(statusCls)}">
          <div class="lh-verify-head">
            <span class="lh-verify-icon" aria-hidden="true">${runtime.svgIcon("flask", 14)}</span>
            <span class="lh-verify-lang">${runtime.esc(langLabel)}</span>
            <span class="lh-verify-purpose">${runtime.esc(v.purpose || "")}</span>
            <span class="lh-verify-meta">
              <span class="lh-verify-pill status-${runtime.esc(statusCls)}">${runtime.esc(statusText)}</span>
              ${dur ? `<span class="lh-verify-dur">${runtime.esc(dur)}</span>` : ""}
            </span>
          </div>
          <details class="lh-verify-details">
            <summary>${runtime.bi("查看复算代码与输出", "View verification code & output")}</summary>
            <div class="lh-verify-body">
              <div class="lh-verify-sec-label">${runtime.bi("源码", "Code")}</div>
              <pre class="lh-code"><code>${runtime.esc(v.code || "")}</code></pre>
              ${hasStdout ? `<div class="lh-verify-sec-label">stdout</div><pre class="lh-code"><code>${runtime.esc(v.stdout)}</code></pre>` : ""}
              ${hasStderr ? `<div class="lh-verify-sec-label">stderr</div><pre class="lh-code lh-verify-stderr"><code>${runtime.esc(v.stderr)}</code></pre>` : ""}
              ${!hasStdout && !hasStderr ? `<div class="lh-hint-text">${runtime.bi("（无输出）", "(No output)")}</div>` : ""}
              ${truncHtml}
            </div>
          </details>
        </div>
      `;
    }

    function renderCompactionCut(summary, throughId) {
      return `
        <details class="lh-compaction-cut" data-lh-through-id="${runtime.esc(throughId || "")}">
          <summary>${runtime.svgIcon("scissors", 14)} ${runtime.bi("上下文已摘要折叠 · 历史记录完整保留，点击查看发往模型的摘要", "Context compacted · full history kept above, click to inspect summary sent to model")}</summary>
          <div class="lh-compaction-body">${runtime.md(summary || "")}</div>
        </details>
      `;
    }

    function renderInlinePlanBlock(chat, planArg) {
      const plan = planArg || (chat && chat.plan);
      if (!plan || !Array.isArray(plan.nodes) || !plan.nodes.length) return "";
      const ag = runtime.agent();
      const statusMap = ag && typeof ag.deriveNodeStatus === "function" ? ag.deriveNodeStatus(chat) : {};
      const pills = plan.nodes
        .map((n) => {
          const st = statusMap[n.id] || "pending";
          return `<span class="lh-inline-plan-pill status-${runtime.esc(st)}">${runtime.esc(n.title || n.id)}</span>`;
        })
        .join("");
      return `
        <div class="lh-inline-plan-wrap">
          <details class="lh-inline-plan" open>
            <summary>
              <span>${plan.goalTitle ? runtime.esc(plan.goalTitle) : runtime.bi("最小依赖路径", "Lesson map")} (${plan.nodes.length})</span>
            </summary>
            <div class="lh-inline-plan-pills">
              ${pills}
              <button type="button" class="lh-mini-btn" data-lh-action="open-map-zoom" data-lh-chat-id="${runtime.esc(chat.id)}">${runtime.bi("放大查看依赖图", "Zoom Map")}</button>
            </div>
          </details>
        </div>
      `;
    }

    function countStepSideReplies(chat, msgId) {
      if (!chat || !msgId || !chat.sideThreads) return 0;
      const tk = `chat:${chat.id}:${msgId}`;
      const th = chat.sideThreads[tk];
      return th && Array.isArray(th.messages) ? th.messages.length : 0;
    }

    function renderAssistantStep(m, chat, stepMeta) {
      const meta = stepMeta || {};
      const courseId = chat && chat.courseId ? chat.courseId : "";
      const msgId = m.id || meta.id || "";
      const role = m.agentRole || meta.agentRole || (chat.kind === "practice" ? "practitioner" : "teacher");
      const roleInfo = runtime.roleDisplayInfo(role);
      const isCont = Boolean(meta.isContinuation);
      const reasoning = m.reasoning != null ? m.reasoning : meta.reasoning;
      const content = m.content != null ? m.content : meta.content;
      const tcs = Array.isArray(m.toolCalls) ? m.toolCalls : Array.isArray(meta.toolCalls) ? meta.toolCalls : [];

      // Reasoning-First: always render .lh-think-details above .lh-turn-prose
      const thinkHtml =
        reasoning && String(reasoning).trim()
          ? `<details class="lh-think-details lh-step-think"><summary>${runtime.bi("思考过程", "Thinking")}</summary><div class="lh-think-body">${runtime.esc(reasoning)}</div></details>`
          : "";

      const rejectedErrorMap = Array.isArray(meta.rejectedTools) ? null : getRejectedToolErrors(chat);
      const rejectedTools = Array.isArray(meta.rejectedTools)
        ? meta.rejectedTools
        : tcs
            .filter((tc) => tc && tc.id && rejectedErrorMap && rejectedErrorMap.has(tc.id))
            .map((tc) => ({ toolCallId: tc.id, toolName: tc.name || "", error: rejectedErrorMap.get(tc.id) || "" }));
      const rejectedIdSet = new Set(rejectedTools.map((rt) => rt && rt.toolCallId).filter(Boolean));

      let planBlockHtml = "";
      if (meta.planBlock) {
        planBlockHtml = renderInlinePlanBlock(chat, meta.planBlock);
      } else if (tcs.some((tc) => tc && tc.name === "lh_plan_init" && !(tc.id && rejectedIdSet.has(tc.id)))) {
        const planTc = tcs.find((tc) => tc && tc.name === "lh_plan_init" && !(tc.id && rejectedIdSet.has(tc.id)));
        planBlockHtml = renderInlinePlanBlock(chat, (planTc && planTc.arguments) || chat.plan);
      }

      let cardsHtml = "";
      for (let j = 0; j < tcs.length; j++) {
        const tc = tcs[j];
        if (!tc || (tc.id && rejectedIdSet.has(tc.id))) continue;
        if (tc.name === "lh_probe_done" && chat.bracket) {
          const b = chat.bracket;
          cardsHtml += `
            <div class="lh-handoff-card">
              <h4>${runtime.bi("诊断结论 · 交接至单步推演", "Diagnosis · Moving to step-by-step tutoring")}</h4>
              <div><strong>${runtime.bi("具体目标：", "Specific goal: ")}</strong>${runtime.esc(b.concreteGoal || "")}</div>
              <div><strong>${runtime.bi("已掌握：", "Already solid: ")}</strong>${(b.held || []).map((h) => runtime.esc(h)).join("；") || runtime.bi("无", "None")}</div>
              <div><strong>${runtime.bi("理解边界：", "Where it breaks: ")}</strong>${(b.edge || []).map((e) => runtime.esc(e)).join("；") || runtime.bi("从零开始", "Starting from scratch")}</div>
            </div>
          `;
        } else if (tc.name === "lh_goal_reached") {
          const args = parseToolArgs(tc.arguments);
          cardsHtml += `
            <div class="lh-conclusion-card">
              <h4>${runtime.bi("目标已贯通", "Goal Synthesized")}</h4>
              <div class="lh-turn-prose">${runtime.mdCited(args.synthesis || "", courseId)}</div>
              ${args.practiceFocus ? `<p style="margin-top:8px;font-size:13px;"><strong>${runtime.bi("建议练习方向：", "Suggested practice: ")}</strong>${runtime.esc(args.practiceFocus)}</p>` : ""}
            </div>
          `;
        } else if (tc.name === "lh_conclude_problem") {
          const args = parseToolArgs(tc.arguments);
          const solText = args.solution || (meta.practiceConclusion && meta.practiceConclusion.solution) || "";
          const oc = outcomeDisplayInfo(args.outcome);
          cardsHtml += `
            <div class="lh-conclusion-card lh-practice-conclusion">
              <div class="lh-conclude-head">
                <h4>${runtime.bi("练习结题总结", "Practice Conclusion")}</h4>
                <span class="lh-outcome-pill outcome-${runtime.esc(oc.cls)}">${runtime.bi(oc.zh, oc.en)}</span>
              </div>
              ${args.feedback ? `<div class="lh-turn-prose">${runtime.mdCited(args.feedback, courseId)}</div>` : ""}
              ${
                args.recallCue
                  ? `<div class="lh-recall-cue"><strong>${runtime.bi("记忆提取线索", "Recall Cue")}: </strong><span>${runtime.mdInline(args.recallCue)}</span></div>`
                  : ""
              }
              ${
                solText
                  ? `<details class="lh-solution-reveal"><summary>${runtime.bi("查看完整参考解析", "View Full Solution")}</summary><div class="lh-turn-prose" style="margin-top:8px;">${runtime.mdCited(solText, courseId)}</div></details>`
                  : ""
              }
            </div>
          `;
        }
      }

      const pq = meta.posedQuestion !== undefined ? meta.posedQuestion : extractPosedQuestionFromToolCalls(tcs, chat);
      const showPosedQuestion = Boolean(
        pq &&
          (!chat ||
            !chat.pending ||
            chat.pending.toolCallId !== pq.toolCallId ||
            (runtime.isDockCollapsed(chat) && !runtime.isReadingCheck(chat)))
      );
      const posedQuestionHtml = showPosedQuestion ? renderPosedQuestionCard(pq, chat, courseId) : "";

      const verifyList = Array.isArray(meta.verifyCards) ? meta.verifyCards : [];
      const verifyHtml = verifyList.length ? verifyList.map((vc) => renderVerifyCard(vc)).join("") : "";

      const hasAcceptedArtifact = Boolean(verifyHtml || planBlockHtml || cardsHtml || posedQuestionHtml || pq);
      const isRejectedOnly = Boolean(
        rejectedTools.length > 0 && !hasAcceptedArtifact && !meta.isStreaming && !m.aborted
      );
      const hasVisibleBody = Boolean(String(content || "").trim() || hasAcceptedArtifact);
      let statusNoteHtml = "";
      if (isRejectedOnly) {
        statusNoteHtml = `<div class="lh-turn-status lh-hint-text is-rejected" role="note">${runtime.bi("本步工具调用未通过校验，未生成有效题目", "Tool call failed validation; no valid question produced")}</div>`;
      } else if (!hasVisibleBody && !meta.isStreaming && !m.aborted) {
        if (tcs.some((tc) => tc && tc.name === "lh_lookup_course")) {
          statusNoteHtml = `<div class="lh-turn-status lh-hint-text is-internal" role="note">${runtime.bi("已查阅课程资料", "Checked course reference")}</div>`;
        } else if (m.failed || meta.failed) {
          statusNoteHtml = `<div class="lh-turn-status lh-hint-text is-empty" role="note">${runtime.bi("本步未输出有效题目或正文", "No visible question or response produced")}</div>`;
        }
      }

      const sideCount = typeof meta.sideCount === "number" ? meta.sideCount : countStepSideReplies(chat, msgId);
      const sideBtnHtml = msgId
        ? `<button type="button" class="lh-step-side-btn ${sideCount > 0 ? "has-replies" : ""}" data-lh-action="open-step-side" data-lh-chat-id="${runtime.esc(chat.id)}" data-lh-msg-id="${runtime.esc(msgId)}" title="针对此步旁路追问"><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 3.5h11v7.5H6l-3.5 2.5V3.5z"/></svg>${sideCount > 0 ? `<span class="lh-count-pill">${sideCount}</span>` : ""}</button>`
        : "";

      const dividerHtml = isCont ? `<div class="lh-step-divider" aria-hidden="true"></div>` : "";
      const streamingBadge = meta.isStreaming ? `<span class="lh-braille-spinner" aria-hidden="true"></span>` : "";
      const supersededTraceHtml = typeof meta.supersededTraceHtml === "string" ? meta.supersededTraceHtml : "";
      const proseCls = isRejectedOnly && String(content || "").trim() ? "lh-turn-prose is-orphaned-prose" : "lh-turn-prose";

      return `
        ${dividerHtml}
        <div class="lh-turn-entry role-${runtime.esc(roleInfo.cls)}${isCont ? " is-continuation" : ""}" data-lh-entry-msg-id="${runtime.esc(msgId)}">
          <div class="lh-turn-header">
            <span class="lh-role-tag">${streamingBadge}${roleInfo.label}</span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              ${m.aborted ? `<span>${runtime.bi("已停止", "Stopped")}</span>` : ""}
              ${sideBtnHtml}
            </span>
          </div>
          ${supersededTraceHtml}
          ${thinkHtml}
          <div class="${proseCls}" data-lh-msg-id="${runtime.esc(msgId)}">${runtime.mdCited(content || "", courseId)}</div>
          ${statusNoteHtml}
          ${verifyHtml}
          ${planBlockHtml}
          ${cardsHtml}
          ${posedQuestionHtml}
        </div>
      `;
    }

    function renderSupersededTrace(supersededSteps) {
      if (!Array.isArray(supersededSteps) || !supersededSteps.length) return "";
      const allLookup = supersededSteps.every((s) => Boolean(s && s.isLookupOnly));
      const anyLookup = supersededSteps.some((s) => Boolean(s && s.isLookupOnly));
      const count = supersededSteps.length;
      const summaryLabel = allLookup
        ? runtime.bi(`已查阅课程资料 (${count})`, `Checked course reference (${count})`)
        : anyLookup
        ? runtime.bi(`前置检索与自动修正记录 (${count})`, `Course lookup & self-correction trace (${count})`)
        : runtime.bi(`自动修正记录 (${count})`, `Self-correction trace (${count})`);
      const lines = supersededSteps.map((st, idx) => {
        const tag = st.isLookupOnly
          ? runtime.bi(`[${idx + 1}] 查阅课程资料`, `[${idx + 1}] Course lookup`)
          : st.isRejectedAttempt
          ? runtime.bi(`[${idx + 1}] 工具调用自动修正`, `[${idx + 1}] Tool call self-correction`)
          : runtime.bi(`[${idx + 1}] 空响应自动重试`, `[${idx + 1}] Empty step retried`);
        const r = st.reasoning && String(st.reasoning).trim() ? `\n${runtime.esc(String(st.reasoning).trim())}` : "";
        return `${tag}${r}`;
      });
      return `<details class="lh-think-details lh-superseded-trace"><summary>${summaryLabel}</summary><div class="lh-think-body">${lines.join("\n\n")}</div></details>`;
    }

    function renderStreamMessages(chat, isRunning) {
      const v = runtime.view();
      if (v && typeof v.projectView === "function") {
        const streamingIds = isRunning ? (runtime.streamingMsgIdsByChat.get(chat.id) || new Set()) : new Set();
        const s = runtime.store();
        const settings = s && typeof s.getSettings === "function" ? s.getSettings() : {};
        const proj = v.projectView(chat, { isRunning: Boolean(isRunning), streamingIds }, { settings });
        const items = Array.isArray(proj) ? proj : proj && Array.isArray(proj.items) ? proj.items : null;
        if (items) {
          const out = [];
          for (const item of items) {
            if (!item) continue;
            if (item.type === "compaction-cut") {
              out.push(renderCompactionCut(item.summary || chat.summary || "", item.throughId || chat.summaryThroughId || ""));
            } else if (item.type === "kickoff") {
              const kickoffLabel = chat.kind === "practice" ? runtime.bi("练习范围：", "Practice Focus: ") : runtime.bi("推演目标：", "Goal: ");
              out.push(`<div class="lh-kickoff-header"><strong>${kickoffLabel}</strong>${runtime.mdInline(item.goal || chat.goal || item.content || "")}</div>`);
            } else if (item.type === "answer" || item.type === "learner-answer") {
              out.push(renderLearnerAnswerRecord(item.message || item.msg || item, chat, item));
            } else if (item.type === "verify" || item.type === "verify-card") {
              out.push(renderVerifyCard(item.message || item.msg || item));
            } else if (item.type === "practice-next") {
              out.push(`<div class="lh-step-divider" aria-hidden="true"></div>`);
            } else if (item.type === "user" || item.type === "followup" || item.type === "learner-followup") {
              const um = item.message || item.msg || item;
              const uCites = Array.isArray(um.citations) ? um.citations : [];
              const uCitesHtml = uCites.length
                ? `<div class="lh-learner-cites">${uCites.map((c) => `<span class="lh-cite-chip static">${runtime.svgIcon("quote", 12)} ${runtime.esc(String(c.quote || "").slice(0, 80))}</span>`).join("")}</div>`
                : "";
              out.push(`<div class="lh-learner-record"><div class="lh-learner-meta"><strong>${runtime.bi("追问", "Follow-up")}</strong></div>${uCitesHtml}<div class="lh-learner-prose">${runtime.md(um.content || "")}</div></div>`);
            } else if (item.type === "assistant-group") {
              const steps = Array.isArray(item.steps) ? item.steps : [];
              const supersededSteps = steps.filter((s) => Boolean(s && s.superseded));
              const visibleSteps = steps.filter((s) => !s || !s.superseded);
              const traceHtml = renderSupersededTrace(supersededSteps);
              if (visibleSteps.length === 0 && supersededSteps.length > 0) {
                const role = item.agentRole || (chat.kind === "practice" ? "practitioner" : "teacher");
                const roleInfo = runtime.roleDisplayInfo(role);
                const lastSup = supersededSteps[supersededSteps.length - 1];
                const lastId = (lastSup && lastSup.id) || item.id || "";
                out.push(`
                  <div class="lh-turn-entry role-${runtime.esc(roleInfo.cls)} lh-superseded-shell" data-lh-entry-msg-id="${runtime.esc(lastId)}">
                    <div class="lh-turn-header">
                      <span class="lh-role-tag"><span class="lh-braille-spinner" aria-hidden="true"></span>${roleInfo.label}</span>
                      <button type="button" class="lh-step-side-btn" data-lh-action="open-step-side" data-lh-chat-id="${runtime.esc(chat.id)}" data-lh-msg-id="${runtime.esc(lastId)}" title="针对此步旁路追问"><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 3.5h11v7.5H6l-3.5 2.5V3.5z"/></svg></button>
                    </div>
                    ${traceHtml}
                    <details class="lh-think-details lh-step-think" style="display:none"><summary>${runtime.bi("思考过程", "Thinking")}</summary><div class="lh-think-body"></div></details>
                    <div class="lh-turn-prose" data-lh-msg-id=""></div>
                  </div>
                `);
              } else {
                visibleSteps.forEach((step, visIdx) => {
                  const stepMsg = step.message || step.msg || step;
                  out.push(
                    renderAssistantStep(
                      stepMsg,
                      chat,
                      Object.assign({}, step, {
                        isContinuation: visIdx > 0,
                        supersededTraceHtml: visIdx === 0 ? traceHtml : ""
                      })
                    )
                  );
                });
              }
            } else if (item.type === "assistant" || item.type === "assistant-step") {
              const stepMsg = item.message || item.msg || item;
              out.push(renderAssistantStep(stepMsg, chat, item));
            }
          }
          return out.join("");
        }
      }

      // Fallback projection when LH.view is not loaded
      const msgs = Array.isArray(chat.messages) ? chat.messages : [];
      const out = [];
      let prevWasAssistant = false;
      let compactionInserted = false;
      const hasSummary = Boolean(chat && chat.summary && String(chat.summary).trim());
      const throughId = (chat && chat.summaryThroughId) || "";
      const fallbackWithdrawableId = findWithdrawableAnswerMsgIdFallback(chat);

      for (let i = 0; i < msgs.length; i++) {
        const m = msgs[i];
        if (!m) continue;
        if (m.display === "hidden" || m.role === "context") {
          if (hasSummary && !compactionInserted && throughId && m.id === throughId) {
            out.push(renderCompactionCut(chat.summary, throughId));
            compactionInserted = true;
            prevWasAssistant = false;
          }
          continue;
        }

        if (m.role === "user" && m.display === "kickoff") {
          const kickoffLabel = chat.kind === "practice" ? runtime.bi("练习范围：", "Practice Focus: ") : runtime.bi("推演目标：", "Goal: ");
          out.push(`<div class="lh-kickoff-header"><strong>${kickoffLabel}</strong>${runtime.mdInline(chat.goal || m.content)}</div>`);
          prevWasAssistant = false;
        } else if ((m.role === "user" || m.role === "tool") && m.display === "answer") {
          const canWithdrawFallback = Boolean(
            fallbackWithdrawableId && (m.id ? m.id === fallbackWithdrawableId : fallbackWithdrawableId === "__answer__")
          );
          out.push(renderLearnerAnswerRecord(m, chat, { canWithdraw: canWithdrawFallback }));
          prevWasAssistant = false;
        } else if (m.role === "tool" && m.display === "verify" && m.verify) {
          out.push(renderVerifyCard(m));
          prevWasAssistant = false;
        } else if (m.role === "tool") {
          /* skip hidden tool */
        } else if (m.role === "user") {
          out.push(`<div class="lh-learner-record"><div class="lh-learner-meta"><strong>${runtime.bi("追问", "Follow-up")}</strong></div><div class="lh-learner-prose">${runtime.md(m.content || "")}</div></div>`);
          prevWasAssistant = false;
        } else if (m.role === "assistant") {
          out.push(renderAssistantStep(m, chat, { isContinuation: prevWasAssistant }));
          prevWasAssistant = true;
        }

        if (hasSummary && !compactionInserted && throughId && m.id === throughId) {
          out.push(renderCompactionCut(chat.summary, throughId));
          compactionInserted = true;
          prevWasAssistant = false;
        }
      }
      if (hasSummary && !compactionInserted) {
        out.unshift(renderCompactionCut(chat.summary, throughId));
      }
      return out.join("");
    }


    function fallbackComputeSessionStats(chat, settings) {
      const budget = (settings && Number(settings.contextBudget)) || 16000;
      const usage = (chat && chat.usage) || {};
      const totalInput = Number(usage.prompt || usage.input || 0);
      const totalOutput = Number(usage.completion || usage.output || 0);
      const cacheRead = Number(usage.cacheRead || usage.cachedTokens || 0);
      const cacheWrite = Number(usage.cacheWrite || 0);
      const calls = Number(usage.calls || 0);
      const compacted = Boolean(usage.compactedSinceLastTurn || usage.compactedPending);
      const hasDisjointFresh = typeof usage.freshPrompt === "number" && Number.isFinite(usage.freshPrompt) && usage.freshPrompt >= 0;
      const denom = hasDisjointFresh
        ? Number(usage.freshPrompt) + cacheRead + cacheWrite
        : totalInput < cacheRead + cacheWrite
        ? totalInput + cacheRead + cacheWrite
        : Math.max(totalInput, cacheRead);
      let contextUsed = usage.lastContextTokens != null ? Number(usage.lastContextTokens) : null;
      if (contextUsed == null && calls > 0 && !compacted) {
        const singleTurn = calls === 1 && !chat?.summary && !chat?.extractionUsage?.calls;
        contextUsed = Number(usage.lastPrompt || 0) || (singleTurn && denom + totalOutput > 0 ? denom + totalOutput : null);
      }
      if (contextUsed == null && calls === 0) contextUsed = 0;
      const contextPct =
        !compacted && contextUsed != null && budget > 0
          ? Math.min(100, Math.round((contextUsed / budget) * 100))
          : null;
      const cacheHitRate = cacheRead > 0 && denom > 0 ? Math.min(1, cacheRead / denom) : null;
      return {
        contextUsed,
        contextBudget: budget,
        contextPct,
        compacted,
        totalInput: denom,
        totalOutput,
        cacheRead,
        cacheWrite,
        cacheHitRate,
        calls
      };
    }

    function formatInt(n) {
      const num = Number(n);
      if (!Number.isFinite(num)) return "0";
      try {
        return num.toLocaleString();
      } catch (_) {
        return String(num);
      }
    }

    function renderSessionStatsBar(chat) {
      if (!chat) return "";
      const s = runtime.store();
      const settings = s && typeof s.getSettings === "function" ? s.getSettings() : {};
      const v = runtime.view();
      const raw =
        v && typeof v.computeSessionStats === "function"
          ? v.computeSessionStats(chat, settings)
          : fallbackComputeSessionStats(chat, settings);
      const stats = raw || fallbackComputeSessionStats(chat, settings);

      const budget = Number(stats.contextBudget ?? stats.budget ?? settings.contextBudget ?? 16000);
      const used = stats.contextUsed ?? stats.lastContextTokens ?? null;
      const compacted = Boolean(stats.compacted ?? stats.isCompactedPending ?? stats.invalidatedByCompaction ?? false);
      const pct =
        stats.contextPct ?? stats.contextPercent ?? (!compacted && used != null && budget > 0 ? Math.min(100, Math.round((used / budget) * 100)) : null);
      const totalIn = Number(stats.totalInput ?? stats.inputTokens ?? stats.prompt ?? 0);
      const totalOut = Number(stats.totalOutput ?? stats.outputTokens ?? stats.completion ?? 0);
      const cacheRead = Number(stats.cacheRead ?? stats.cacheReadTokens ?? 0);
      const cacheWrite = Number(stats.cacheWrite ?? stats.cacheWriteTokens ?? 0);
      const rawCacheRate = stats.cacheHitRate != null ? Number(stats.cacheHitRate) : null;
      const cacheRate =
        rawCacheRate == null
          ? null
          : rawCacheRate > 0 && rawCacheRate <= 1
          ? Math.round(rawCacheRate * 100)
          : Math.round(rawCacheRate);
      const calls = Number(stats.calls ?? stats.callCount ?? 0);

      const usage = chat.usage || {};
      const unrecorded = calls > 0 && !totalIn && !totalOut;
      const missingText = runtime.bi("未记录", "Unrecorded");
      const ctxValue = used != null ? (usage.lastContextEstimated ? "≈" : "") + formatInt(used) : (calls ? "—" : "0");
      const windowText = `${ctxValue} / ${formatInt(budget)}`;
      const percentText = pct === 0 && used > 0 ? "&lt;1" : pct;
      const ctxText = compacted
        ? `${runtime.bi("上下文", "Context")}: ? / ${formatInt(budget)} (${runtime.bi("已摘要压缩", "Compacted")})`
        : `${runtime.bi("上下文", "Context")}: ${windowText}${pct != null ? " (" + percentText + "%)" : ""}`;
      const inputText = unrecorded ? missingText : formatInt(totalIn);
      const outputText = unrecorded ? missingText : formatInt(totalOut);
      const notes = [];
      if (usage.hasEstimates) notes.push(runtime.bi("含估算", "Includes estimates"));
      if (usage.incompleteHistory) notes.push(runtime.bi("历史用量不全", "Partial history"));
      const totalsNote = notes.length ? " (" + notes.join(" · ") + ")" : "";
      const meterFill = compacted ? 0 : Math.max(0, Math.min(100, pct || 0));
      const popOpen = runtime.statsPopoverOpenByChat.has(chat.id);

      return `
        <div class="lh-stats-wrap" data-lh-stats-chat="${runtime.esc(chat.id)}">
          <div class="lh-stats-bar">
            <div class="lh-stats-items">
              <span class="lh-stats-meter">
                <span>${ctxText}</span>
                <span class="lh-stats-track" aria-hidden="true"><span class="lh-stats-fill" style="width:${meterFill}%;"></span></span>
              </span>
              <span>Token: ${runtime.bi("入", "In")} ${inputText} / ${runtime.bi("出", "Out")} ${outputText}${totalsNote}</span>
              ${cacheRate != null ? `<span>${runtime.bi("缓存命中", "Cache Hit")}: ${runtime.esc(cacheRate)}%</span>` : ""}
              <span>${runtime.bi("调用", "Calls")}: ${runtime.esc(calls)} ${runtime.bi("次", "")}</span>
            </div>
            <button type="button" class="lh-mini-btn" data-lh-action="toggle-session-stats" data-lh-chat-id="${runtime.esc(chat.id)}" aria-expanded="${popOpen ? "true" : "false"}">${runtime.bi("统计详情", "Stats")}</button>
          </div>
          ${
            popOpen
              ? `<div class="lh-stats-popover" role="region" ${runtime.labelAttr("aria-label", "上下文与缓存详情", "Context and cache details")}>
                   <div class="lh-stats-popover-grid">
                     <div><strong>${runtime.bi("当前窗口占用：", "Window used: ")}</strong>${compacted ? runtime.bi("待下一轮响应更新", "Pending next turn") : windowText}</div>
                     <div><strong>${runtime.bi("累计输入 Token：", "Total Input: ")}</strong>${inputText}</div>
                     <div><strong>${runtime.bi("累计输出 Token：", "Total Output: ")}</strong>${outputText}</div>
                     <div><strong>${runtime.bi("缓存读取 / 写入：", "Cache Read / Write: ")}</strong>${formatInt(cacheRead)} / ${formatInt(cacheWrite)}</div>
                     <div><strong>${runtime.bi("观测缓存命中率：", "Observed Cache Hit: ")}</strong>${cacheRate != null ? `${runtime.esc(cacheRate)}%` : runtime.bi("暂无缓存数据", "N/A")}</div>
                     <div><strong>${runtime.bi("模型调用次数：", "Model Calls: ")}</strong>${runtime.esc(calls)}</div>
                   </div>
                   ${usage.hasEstimates ? `<div class="lh-hint-text">${runtime.bi("接口缺报的 Token 数量按实际请求和回复内容估算。", "Missing token counts are estimated from the request and response.")}</div>` : ""}
                   <div class="lh-hint-text">${runtime.bi("当上下文接近预算上限时，系统会自动将早期回合压缩为摘要（界面保留全部可见历史）。缓存命中率 = cacheRead / (freshInput + cacheRead + cacheWrite)。", "When context approaches budget, older turns are summarized for the model while full history remains visible here.")}</div>
                 </div>`
              : ""
          }
        </div>
      `;
    }

    function wrapSvgLabel(text, maxChars) {
      const s = String(text || "").trim();
      if (s.length <= maxChars) return [s];
      const line1 = s.slice(0, maxChars);
      let line2 = s.slice(maxChars);
      if (line2.length > maxChars) line2 = line2.slice(0, maxChars - 1) + "…";
      return [line1, line2];
    }

    function renderPlanSvgMarkup(chat, arrowId) {
      const plan = chat && chat.plan;
      if (!plan || !Array.isArray(plan.nodes) || !plan.nodes.length) return "";
      const nodes = plan.nodes;
      const byId = new Map(nodes.map((n) => [n.id, n]));
      const depthCache = new Map();

      function getDepth(id, visiting) {
        if (depthCache.has(id)) return depthCache.get(id);
        if (visiting.has(id)) return 0;
        visiting.add(id);
        const n = byId.get(id);
        let d = 0;
        if (n && Array.isArray(n.deps) && n.deps.length) {
          for (const dep of n.deps) {
            if (byId.has(dep)) {
              d = Math.max(d, 1 + getDepth(dep, visiting));
            }
          }
        }
        visiting.delete(id);
        depthCache.set(id, d);
        return d;
      }

      const cols = new Map();
      for (const n of nodes) {
        const d = getDepth(n.id, new Set());
        if (!cols.has(d)) cols.set(d, []);
        cols.get(d).push(n);
      }

      const nodeW = 132;
      const nodeH = 50;
      const colGap = 14;
      const rowGap = 30;
      const padX = 12;
      const padY = 14;

      const maxDepth = Math.max(0, ...Array.from(cols.keys()));
      let maxPerRow = 1;
      for (const arr of cols.values()) maxPerRow = Math.max(maxPerRow, arr.length);

      const svgW = padX * 2 + maxPerRow * nodeW + Math.max(0, maxPerRow - 1) * colGap;
      const svgH = padY * 2 + (maxDepth + 1) * nodeH + maxDepth * rowGap;

      const pos = new Map();
      for (const [depth, arr] of cols.entries()) {
        const rowWidth = arr.length * nodeW + Math.max(0, arr.length - 1) * colGap;
        const startX = (svgW - rowWidth) / 2;
        arr.forEach((n, i) => {
          pos.set(n.id, { x: startX + i * (nodeW + colGap), y: padY + depth * (nodeH + rowGap) });
        });
      }

      const ag = runtime.agent();
      const statusMap = ag && typeof ag.deriveNodeStatus === "function" ? ag.deriveNodeStatus(chat) : {};
      const mId = arrowId || "lhArrow";

      const edgesSvg = [];
      for (const n of nodes) {
        const target = pos.get(n.id);
        if (!target || !Array.isArray(n.deps)) continue;
        for (const depId of n.deps) {
          const src = pos.get(depId);
          if (!src) continue;
          const x1 = src.x + nodeW / 2;
          const y1 = src.y + nodeH;
          const x2 = target.x + nodeW / 2;
          const y2 = target.y;
          const cy = (y1 + y2) / 2;
          edgesSvg.push(
            `<path class="lh-graph-edge" d="M ${x1} ${y1} C ${x1} ${cy}, ${x2} ${cy}, ${x2} ${y2}" marker-end="url(#${runtime.esc(mId)})" />`
          );
        }
      }

      const nodesSvg = nodes
        .map((n) => {
          const p = pos.get(n.id);
          const st = statusMap[n.id] || "pending";
          const lines = wrapSvgLabel(n.title || n.id, 10);
          const textY = lines.length === 1 ? p.y + 29 : p.y + 21;
          const tspans = lines
            .map((ln, idx) => `<tspan x="${p.x + nodeW / 2}" dy="${idx === 0 ? 0 : 15}">${runtime.esc(ln)}</tspan>`)
            .join("");
          return `
            <g class="lh-graph-node status-${runtime.esc(st)}" data-lh-node-id="${runtime.esc(n.id)}">
              <title>${runtime.esc(n.summary || n.title || n.id)}</title>
              <rect x="${p.x}" y="${p.y}" width="${nodeW}" height="${nodeH}" />
              <text x="${p.x + nodeW / 2}" y="${textY}" text-anchor="middle">${tspans}</text>
            </g>
          `;
        })
        .join("");

      return `
        <svg width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}" style="max-width:100%;height:auto;display:block;margin:0 auto;" role="img" ${runtime.labelAttr("aria-label", "概念依赖图", "Concept dependencies")}>
          <defs>
            <marker id="${runtime.esc(mId)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
            </marker>
          </defs>
          ${edgesSvg.join("")}
          ${nodesSvg}
        </svg>
      `;
    }

    function renderPlanGraph(chat) {
      const plan = chat && chat.plan;
      const toggleBtnHtml = `<button type="button" class="lh-mini-btn lh-rail-accordion-btn" data-lh-action="toggle-plan-panel" ${runtime.labelAttr("title", "折叠/展开依赖图", "Toggle dependency map")} ${runtime.labelAttr("aria-label", "折叠或展开依赖图", "Toggle dependency map")} aria-expanded="${runtime.planPanelCollapsed ? "false" : "true"}">${runtime.svgIcon(runtime.planPanelCollapsed ? "chevronRight" : "chevronDown", 14)}</button>`;
      if (!plan || !Array.isArray(plan.nodes) || !plan.nodes.length) {
        return `
          <section class="lh-map-col" ${runtime.labelAttr("aria-label", "依赖规划图", "Dependency map")}>
            <div class="lh-map-header">
              <h4>${runtime.bi("最小依赖图", "Lesson map")}</h4>
              <div class="lh-map-header-actions">${toggleBtnHtml}</div>
            </div>
            <p class="lh-hint-text">${runtime.bi("完成边界诊断后，导师将在此绘制从已掌握前置概念到目标的最小依赖图。", "After diagnosis, the tutor will draw the minimal lesson map from solid prerequisites to your goal here.")}</p>
          </section>
        `;
      }

      const planRefs = plan.nodes
        .filter((n) => n && typeof n.conceptRef === "string" && n.conceptRef.trim())
        .map((n) => {
          const chip = runtime.renderValidatedRefChip(chat.courseId || "", n.conceptRef, n.conceptRef);
          return `<div class="lh-plan-ref-item"><span class="lh-plan-ref-title">${runtime.esc(n.title || n.id)}</span>${chip}</div>`;
        })
        .join("");

      return `
        <section class="lh-map-col" ${runtime.labelAttr("aria-label", "依赖规划图", "Dependency map")}>
          <div class="lh-map-header">
            <h4>${plan.goalTitle ? runtime.esc(plan.goalTitle) : runtime.bi("最小依赖图", "Lesson map")}</h4>
            <div class="lh-map-header-actions">
              <button type="button" class="lh-mini-btn" data-lh-action="open-map-zoom" data-lh-chat-id="${runtime.esc(chat.id)}" ${runtime.labelAttr("title", "放大查看依赖图", "Enlarge dependency map")} ${runtime.labelAttr("aria-label", "放大查看依赖图", "Enlarge dependency map")}>⤢</button>
              ${toggleBtnHtml}
            </div>
          </div>
          <div class="lh-svg-stage">
            ${renderPlanSvgMarkup(chat, "lhArrow")}
          </div>
          ${planRefs ? `<div class="lh-plan-refs" ${runtime.labelAttr("aria-label", "概念来源引用", "Concept sources")}>${planRefs}</div>` : ""}
          <div class="lh-legend">
            <span class="lh-legend-item"><span class="lh-swatch" style="background:var(--lh-held);"></span>${runtime.bi("已掌握", "Already solid")}</span>
            <span class="lh-legend-item"><span class="lh-swatch" style="background:var(--lh-goal);"></span>${runtime.bi("当前", "Current")}</span>
            <span class="lh-legend-item"><span class="lh-swatch" style="background:var(--lh-repair);"></span>${runtime.bi("待修补", "Needs repair")}</span>
            <span class="lh-legend-item"><span class="lh-swatch" style="background:var(--lh-edge);"></span>${runtime.bi("已访问", "Visited")}</span>
            <span class="lh-legend-item"><span class="lh-swatch" style="background:var(--text-muted);"></span>${runtime.bi("未开始", "Pending")}</span>
          </div>
        </section>
      `;
    }


    function renderFindBarHtml() {
      if (!findState.open) return "";
      const label = findState.query
        ? findState.totalBlocks > 0
          ? `${findState.activeIdx + 1} / ${findState.totalBlocks} (${findState.totalHits})`
          : "0 / 0"
        : "0 / 0";
      return `
        <div class="lh-find-bar" id="lhFindBar" role="search" ${runtime.labelAttr("aria-label", "会话内查找", "Find in session")}>
          <input type="search" id="lhFindInput" class="lh-input lh-find-input" ${runtime.labelAttr("placeholder", "会话内查找… (Enter 下一个 / Shift+Enter 上一个 / Esc 关闭)", "Find in session… (Enter for next, Shift+Enter for previous, Esc to close)")} ${runtime.labelAttr("aria-label", "会话内查找", "Find in session")} value="${runtime.esc(findState.query)}" />
          <span class="lh-find-count" id="lhFindCount">${runtime.esc(label)}</span>
          <button type="button" class="lh-mini-btn" data-lh-action="find-prev" ${runtime.labelAttr("aria-label", "上一个匹配", "Previous match")}>↑</button>
          <button type="button" class="lh-mini-btn" data-lh-action="find-next" ${runtime.labelAttr("aria-label", "下一个匹配", "Next match")}>↓</button>
          <button type="button" class="lh-mini-btn" data-lh-action="find-close" ${runtime.labelAttr("aria-label", "关闭查找", "Close search")}>✕</button>
        </div>
      `;
    }

    function applyFindMatches(scrollToActive) {
      const stream = document.querySelector(".lh-stream-messages");
      if (!stream) return;
      const blocks = Array.from(
        stream.querySelectorAll(".lh-turn-entry, .lh-learner-record, .lh-verify-card, .lh-kickoff-header, .lh-compaction-cut")
      );
      blocks.forEach((b) => b.classList.remove("lh-find-match-block", "lh-find-match-active"));

      const q = String(findState.query || "").trim().toLowerCase();
      const matched = [];
      let totalHits = 0;
      if (q) {
        for (const b of blocks) {
          const txt = String(b.textContent || "").toLowerCase();
          let pos = 0;
          let hitsInBlock = 0;
          while ((pos = txt.indexOf(q, pos)) !== -1) {
            hitsInBlock++;
            pos += q.length;
          }
          if (hitsInBlock > 0) {
            b.classList.add("lh-find-match-block");
            matched.push(b);
            totalHits += hitsInBlock;
          }
        }
      }

      findState.totalBlocks = matched.length;
      findState.totalHits = totalHits;
      if (matched.length === 0) {
        findState.activeIdx = 0;
      } else {
        if (findState.activeIdx >= matched.length) findState.activeIdx = 0;
        if (findState.activeIdx < 0) findState.activeIdx = matched.length - 1;
        const activeEl = matched[findState.activeIdx];
        activeEl.classList.add("lh-find-match-active");
        if (scrollToActive && typeof activeEl.scrollIntoView === "function") {
          try {
            activeEl.scrollIntoView({ block: "center", behavior: "smooth" });
          } catch (_) {
            /* ignore */
          }
        }
      }

      const cntEl = document.getElementById("lhFindCount");
      if (cntEl) {
        cntEl.textContent =
          q && findState.totalBlocks > 0
            ? `${findState.activeIdx + 1} / ${findState.totalBlocks} (${findState.totalHits})`
            : "0 / 0";
      }
    }

    function openFindBar() {
      if (!findState.open) {
        findState.opener = document.activeElement;
      }
      findState.open = true;
      runtime.refreshIfHarnessView();
      const inp = document.getElementById("lhFindInput");
      if (inp) {
        inp.focus();
        if (typeof inp.select === "function") inp.select();
      }
      applyFindMatches(false);
    }

    function closeFindBar() {
      const opener = findState.opener;
      findState.open = false;
      findState.query = "";
      findState.activeIdx = 0;
      findState.totalBlocks = 0;
      findState.totalHits = 0;
      findState.opener = null;
      runtime.refreshIfHarnessView();
      if (opener && document.contains(opener) && typeof opener.focus === "function") {
        try {
          opener.focus();
        } catch (_) {
          /* ignore */
        }
      }
    }

    function stepFindMatch(delta) {
      if (!findState.open || findState.totalBlocks === 0) return;
      findState.activeIdx = (findState.activeIdx + delta + findState.totalBlocks) % findState.totalBlocks;
      applyFindMatches(true);
    }

    function attachCodeCopyButtons(rootEl) {
      if (!rootEl || typeof rootEl.querySelectorAll !== "function") return;
      const pres = rootEl.querySelectorAll(".lh-stream-col pre, .lh-turn-prose pre, .lh-verify-body pre");
      pres.forEach((pre) => {
        if (pre.querySelector('[data-lh-action="copy-code"]')) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lh-code-copy-btn";
        btn.setAttribute("data-lh-action", "copy-code");
        btn.setAttribute("aria-label", "复制代码");
        btn.innerHTML = runtime.bi("复制", "Copy");
        pre.appendChild(btn);
      });
    }

    function renderExtractChatBar(chat) {
      const kn = runtime.knowledge();
      if (!kn || typeof kn.extractChat !== "function" || !isChatEligibleForExtract(chat)) return "";
      const running =
        runtime.knowledgeRunningChats.has(chat.id) ||
        (typeof kn.isRunning === "function" && Boolean(kn.isRunning(chat.id)));
      const s = runtime.store();
      const existing =
        s && typeof s.listCandidates === "function"
          ? s.listCandidates({ courseId: chat.courseId, chatId: chat.id })
          : [];
      const hasHistory = existing.length > 0 || Boolean(chat.lastExtractedSig);
      return `
        <button type="button" class="lh-btn" data-lh-action="extract-chat" data-lh-chat-id="${runtime.esc(chat.id)}" ${running ? "disabled" : ""}>
          ${running ? runtime.bi("正在提取命题…", "Extracting…") : runtime.bi("提取知识命题", "Extract Propositions")}
        </button>
        ${
          hasHistory
            ? `<button type="button" class="lh-btn" data-lh-action="reextract-chat" data-lh-chat-id="${runtime.esc(chat.id)}" ${running ? "disabled" : ""} title="${runtime.esc("忽略已提取缓存并重新调用 AI 提取")}">
                 ${runtime.bi("强制重提", "Force Re-extract")}
               </button>`
            : ""
        }
      `;
    }

    /* ==========================================================================
     * Component C1: Workbench View (`#/<courseId>/harness`)
     * ======================================================================== */

    function renderChatStatusBanners(chat, isRunning, opts) {
      const o = opts || {};
      const isInterrupted = chat.status === "running" && !isRunning;
      const withdrawBtnHtml = canWithdrawChat(chat)
        ? `<button type="button" class="lh-btn" data-lh-action="withdraw-answer" data-lh-chat-id="${runtime.esc(chat.id)}">↺ ${runtime.bi("撤回重答", "Withdraw & Edit")}</button>`
        : "";

      const runningHtml = isRunning
        ? `<div class="lh-running-bar">
             <span><span class="lh-braille-spinner" aria-hidden="true"></span>${runtime.bi(o.runningZh || "正在思考…", o.runningEn || "Thinking…")}</span>
             <span style="display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap;">
               ${withdrawBtnHtml}
               <button type="button" class="lh-btn danger" data-lh-action="abort-chat" data-lh-chat-id="${runtime.esc(chat.id)}">${runtime.bi("停止", "Stop")}</button>
             </span>
           </div>`
        : "";

      const showErrBanner = (chat.status === "error" && chat.lastError) || isInterrupted;
      const errObj =
        chat.status === "error" && chat.lastError
          ? chat.lastError
          : { kind: "interrupted", message: o.interruptedMsg || "上次推演在完成前中断，可点击重试继续。" };

      const errHtml = showErrBanner
        ? `<div class="lh-alert err lh-session-err" role="alert" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
             <span>${runtime.esc(errObj.message || "请求出错")}</span>
             <span style="display:flex;gap:8px;flex-wrap:wrap;">
               ${withdrawBtnHtml}
               ${
                 errObj.kind === "not_configured" || errObj.kind === "auth"
                   ? `<button type="button" class="lh-btn" data-lh-action="open-settings">${runtime.bi("打开 AI 设置", "Open AI Settings")}</button>`
                   : ""
               }
               <button type="button" class="lh-btn primary" data-lh-action="retry-chat" data-lh-chat-id="${runtime.esc(chat.id)}">${runtime.bi("重试", "Retry")}</button>
             </span>
           </div>`
        : "";

      const stoppedHtml =
        !isRunning && chat.status === "idle" && !chat.pending && chat.phase !== "completed" && !o.suppressStopped
          ? `<div class="lh-alert warn lh-stopped-banner" role="status" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
               <span>${runtime.bi("已停止本轮生成", "Generation stopped")}</span>
               <span style="display:flex;gap:8px;flex-wrap:wrap;">
                 ${withdrawBtnHtml}
                 <button type="button" class="lh-btn primary" data-lh-action="retry-turn" data-lh-chat-id="${runtime.esc(chat.id)}">${runtime.bi("继续推演 / 重试本步", "Continue / Retry Step")}</button>
               </span>
             </div>`
          : "";

      return { runningHtml, errHtml, stoppedHtml };
    }

    function renderWorkbench(ctx) {
      runtime.ensureStoreIfNeeded();
      runtime.ensureAgentSub();
      runtime.ensureKnowledgeSub();
      if (!runtime.storeReady) {
        return runtime.renderStoreInitBanner("正在初始化 AI 导师工作台…", "Initializing AI Tutor Workbench…");
      }

      const courseId = ctx.courseId || "";
      const chats = runtime.store()
        .listChats({ courseId })
        .filter((c) => c && c.kind !== "practice");
      const ag = runtime.agent();

      let activeId = runtime.activeChatByCourse.has(courseId) ? runtime.activeChatByCourse.get(courseId) : undefined;
      if (activeId === undefined) {
        const savedId = runtime.loadStoredId(runtime.ACTIVE_CHAT_KEY_PREFIX, courseId);
        const savedChat = savedId ? runtime.store().getChat(savedId) : null;
        if (savedChat && savedChat.courseId === courseId && savedChat.kind !== "practice") {
          activeId = savedChat.id;
        } else {
          const agLatest = ag && typeof ag.latestChatId === "function" ? ag.latestChatId(courseId, "teach") : null;
          const latestChat = agLatest ? runtime.store().getChat(agLatest) : null;
          if (latestChat && latestChat.courseId === courseId) {
            activeId = latestChat.id;
          } else if (chats.length > 0) {
            activeId = chats[0].id;
          } else {
            activeId = "";
          }
        }
        if (activeId) {
          runtime.setActiveChat(courseId, activeId);
        }
      }

      let chat = activeId ? runtime.store().getChat(activeId) : null;
      if (activeId && (!chat || chat.courseId !== courseId)) {
        chat = chats[0] || null;
        activeId = chat ? chat.id : "";
        if (activeId) {
          runtime.setActiveChat(courseId, activeId);
        } else {
          runtime.activeChatByCourse.delete(courseId);
          runtime.saveStoredId(runtime.ACTIVE_CHAT_KEY_PREFIX, courseId, null);
        }
      }

      const sessionsHtml = renderSessionList(courseId, chats, activeId || null, { practiceMode: false });
      const noticeHtml = runtime.renderStorageStatusNotice();
      const wbErrHtml = runtime.workbenchError
        ? `<div class="lh-alert err lh-workbench-err" role="alert">${runtime.esc(runtime.workbenchError)}</div>`
        : "";
      const knNoticeHtml =
        runtime.knowledgeError
          ? `<div class="lh-alert err" role="alert">${runtime.esc(runtime.knowledgeError)}</div>`
          : runtime.knowledgeStatusMsg
          ? `<div class="lh-alert ok" role="status">${runtime.esc(runtime.knowledgeStatusMsg)}</div>`
          : "";

      const mobileRailActive = runtime.isMobileWorkbenchViewport() && runtime.wbMobileRailOpen;
      const rootCls = `lh-workbench lh-workbench-2col${runtime.wbRailCollapsed ? " rail-collapsed" : ""}${runtime.sessionsRailCollapsed ? " sessions-collapsed" : ""}${runtime.planPanelCollapsed ? " plan-collapsed" : ""}${mobileRailActive ? " mobile-rail-open" : ""}`;
      const railBackdropHtml = `<div class="lh-wb-rail-backdrop${mobileRailActive ? " open" : ""}" data-lh-action="close-wb-mobile-rail" aria-hidden="true"></div>`;
      const renderWbRail = (activeChat) => `
        <aside class="lh-wb-rail${mobileRailActive ? " mobile-open" : ""}" ${mobileRailActive ? 'role="dialog" aria-modal="true"' : ""} ${runtime.labelAttr("aria-label", "会话与依赖导图", "Sessions and dependency map")}>
          <div class="lh-wb-rail-head">
            <span class="lh-wb-rail-title">${runtime.svgIcon("panelRight", 14)} ${runtime.bi("会话与导图", "Sessions & Map")}</span>
            <button type="button" class="lh-mini-btn lh-wb-rail-close-btn" data-lh-action="toggle-wb-rail" ${runtime.labelAttr("title", "收起/展开推演侧栏", "Toggle workbench panel")} ${runtime.labelAttr("aria-label", "收起或展开推演侧栏", "Toggle workbench panel")} aria-expanded="${runtime.isMobileWorkbenchViewport() ? (runtime.wbMobileRailOpen ? "true" : "false") : runtime.wbRailCollapsed ? "false" : "true"}">${runtime.svgIcon("panelRight", 14)} ${runtime.bi("收起", "Hide")}</button>
          </div>
          ${sessionsHtml}
          ${renderPlanGraph(activeChat)}
          ${calibrationRail(courseId)}
        </aside>
      `;

      if (!chat) {
        return `
          <div class="${rootCls}" data-lh-course="${runtime.esc(courseId)}">
            <div class="lh-main-col">
              ${noticeHtml}
              ${wbErrHtml}
              ${knNoticeHtml}
              ${renderLaunchPanel(ctx)}
            </div>
            ${railBackdropHtml}
            ${renderWbRail(null)}
          </div>
        `;
      }

      runtime.pruneDockDraftsForChat(chat.id, runtime.getDraftKey(chat));

      const isRunning = Boolean(ag && typeof ag.isRunning === "function" && ag.isRunning(chat.id));
      const isInterrupted = chat.status === "running" && !isRunning;
      if (isInterrupted && !runtime.staleRecoveredOnce && ag && typeof ag.recoverStaleChats === "function") {
        runtime.staleRecoveredOnce = true;
        Promise.resolve(ag.recoverStaleChats()).catch(() => {});
      }

      const { runningHtml, errHtml, stoppedHtml } = renderChatStatusBanners(chat, isRunning, {
        runningZh: "正在思考…",
        runningEn: "Thinking…",
        interruptedMsg: "上次推演在完成前中断，可点击重试继续。"
      });

      const fCites = runtime.followupCitationsByChat.get(chat.id) || [];
      const followupHtml =
        !chat.pending && chat.phase === "completed" && !isRunning
          ? `<div class="lh-followup-wrap">
               ${runtime.renderCitationsChipsHtml(fCites, "remove-followup-cite-chip")}
               <div class="lh-followup-tools">${runtime.renderMathToolbarHtml("lhFollowupInput", { compact: true })}</div>
               <div class="lh-followup-box">
                 <textarea id="lhFollowupInput" class="lh-textarea" rows="2" ${runtime.labelAttr("placeholder", "已贯通！可继续自由追问…", "Ask another question…")} ${runtime.labelAttr("aria-label", "继续自由追问", "Ask a follow-up question")}></textarea>
                 <button type="button" class="lh-btn primary" data-lh-action="send-followup" data-lh-chat-id="${runtime.esc(chat.id)}">${runtime.bi("发送", "Send")}</button>
               </div>
               ${runtime.renderMathPreviewSlotHtml("lhFollowupInput", "")}
             </div>`
          : "";

      return `
        <div class="${rootCls}" data-lh-course="${runtime.esc(courseId)}">
          <div class="lh-main-col">
            ${noticeHtml}
            ${wbErrHtml}
            ${knNoticeHtml}
            ${renderPhaseRail(chat)}
            <div class="lh-split${runtime.planPanelCollapsed ? " plan-collapsed" : ""}">
              <div class="lh-stream-col">
                <div class="lh-session-bar">
                  <div class="lh-session-bar-left">
                    <span class="lh-goal-heading">${runtime.esc(chat.goal || "AI 推演")}</span>
                  </div>
                  <div class="lh-session-bar-right">
                    ${pacingToggle(courseId, chat, isRunning)}
                    ${renderExtractChatBar(chat)}
                    <button type="button" class="lh-mini-btn lh-wb-quick-new-btn" data-lh-action="new-session" title="新建推演">+ ${runtime.bi("新建推演", "New Session")}</button>
                    ${runtime.renderWbRailToggleBtnHtml()}
                  </div>
                </div>
                ${renderFindBarHtml()}
                <div class="lh-stream-messages" data-lh-stream="${runtime.esc(chat.id)}" aria-live="polite">
                  ${renderStreamMessages(chat, isRunning)}
                  ${runningHtml}
                </div>
                ${errHtml}
                ${stoppedHtml}
                ${runtime.renderDock(chat, isRunning)}
                ${followupHtml}
                ${renderSessionStatsBar(chat)}
              </div>
            </div>
          </div>
          ${railBackdropHtml}
          ${renderWbRail(chat)}
        </div>
      `;
    }

    /* ==========================================================================
     * Component C2: Practice View (`#/<courseId>/harness-practice`)
     * ======================================================================== */

    function renderPracticeView(ctx) {
      runtime.ensureStoreIfNeeded();
      runtime.ensureAgentSub();
      runtime.ensureKnowledgeSub();
      if (!runtime.storeReady) {
        return runtime.renderStoreInitBanner("正在初始化提取练习…", "Initializing Retrieval Practice…");
      }

      const courseId = ctx.courseId || "";
      const allChats = runtime.store().listChats({ courseId });
      const practiceChats = allChats.filter((c) => c && c.kind === "practice");
      const ag = runtime.agent();

      let activeId = runtime.activePracticeChatByCourse.has(courseId)
        ? runtime.activePracticeChatByCourse.get(courseId)
        : undefined;
      if (activeId === undefined) {
        const savedId = runtime.loadStoredId(runtime.ACTIVE_PRACTICE_KEY_PREFIX, courseId);
        const savedChat = savedId ? runtime.store().getChat(savedId) : null;
        if (savedChat && savedChat.courseId === courseId && savedChat.kind === "practice") {
          activeId = savedChat.id;
        } else if (practiceChats.length > 0) {
          activeId = practiceChats[0].id;
        } else {
          activeId = "";
        }
        if (activeId) {
          runtime.setActivePracticeChat(courseId, activeId);
        }
      }

      let chat = activeId ? runtime.store().getChat(activeId) : null;
      if (activeId && (!chat || chat.courseId !== courseId || chat.kind !== "practice")) {
        chat = practiceChats[0] || null;
        activeId = chat ? chat.id : "";
        if (activeId) runtime.setActivePracticeChat(courseId, activeId);
        else {
          runtime.activePracticeChatByCourse.delete(courseId);
          runtime.saveStoredId(runtime.ACTIVE_PRACTICE_KEY_PREFIX, courseId, null);
        }
      }

      const sessionsHtml = renderSessionList(courseId, practiceChats, activeId || null, {
        practiceMode: true
      });
      const noticeHtml = runtime.renderStorageStatusNotice();
      const wbErrHtml = runtime.workbenchError
        ? `<div class="lh-alert err lh-workbench-err" role="alert">${runtime.esc(runtime.workbenchError)}</div>`
        : "";
      const knNoticeHtml =
        runtime.knowledgeError
          ? `<div class="lh-alert err" role="alert">${runtime.esc(runtime.knowledgeError)}</div>`
          : runtime.knowledgeStatusMsg
          ? `<div class="lh-alert ok" role="status">${runtime.esc(runtime.knowledgeStatusMsg)}</div>`
          : "";

      const mobilePracticeOpen = runtime.isMobileWorkbenchViewport() && runtime.practiceMobileRailOpen;
      const practiceBackdropHtml = `<div class="lh-wb-rail-backdrop${mobilePracticeOpen ? " open" : ""}" data-lh-action="close-practice-mobile-rail" aria-hidden="true"></div>`;

      if (!chat) {
        return `
          <div class="lh-workbench lh-practice-workbench${runtime.sessionsRailCollapsed ? " sessions-collapsed" : ""}${mobilePracticeOpen ? " mobile-rail-open" : ""}" data-lh-course="${runtime.esc(courseId)}">
            ${practiceBackdropHtml}
            ${sessionsHtml}
            <div class="lh-main-col">
              ${noticeHtml}
              ${wbErrHtml}
              ${renderPracticeLaunchPanel(ctx)}
            </div>
          </div>
        `;
      }

      runtime.pruneDockDraftsForChat(chat.id, runtime.getDraftKey(chat));
      const isRunning = Boolean(ag && typeof ag.isRunning === "function" && ag.isRunning(chat.id));
      const isInterrupted = chat.status === "running" && !isRunning;
      if (isInterrupted && !runtime.staleRecoveredOnce && ag && typeof ag.recoverStaleChats === "function") {
        runtime.staleRecoveredOnce = true;
        Promise.resolve(ag.recoverStaleChats()).catch(() => {});
      }

      const isPracticeConcluded = !chat.pending && !isRunning && isChatEligibleForExtract(chat);
      const { runningHtml, errHtml, stoppedHtml } = renderChatStatusBanners(chat, isRunning, {
        runningZh: "教练正在出题/批改…",
        runningEn: "Coach is thinking…",
        interruptedMsg: "上次练习在完成前中断，可点击重试继续。",
        suppressStopped: isChatEligibleForExtract(chat)
      });

      const practicePauseHtml = isPracticeConcluded
        ? `<div class="lh-practice-pause-bar">
             <div class="lh-practice-pause-info">
               <strong>${runtime.bi("本题已结题 · 复盘停顿", "Problem Concluded · Review Pause")}</strong>
               <span class="lh-hint-text">${runtime.bi("先核对解析与提取线索，准备好后按 Enter 或点击进入下一题", "Review the solution and recall cue, then press Enter or click for the next problem")}</span>
             </div>
             <button type="button" class="lh-btn primary" data-lh-action="next-problem" data-lh-chat-id="${runtime.esc(chat.id)}">${runtime.bi("下一题 (Enter)", "Next Problem (Enter)")}</button>
           </div>`
        : "";

      const fCites = runtime.followupCitationsByChat.get(chat.id) || [];
      const followupHtml =
        !chat.pending && !isRunning
          ? `${practicePauseHtml}
             <div class="lh-followup-wrap">
               ${runtime.renderCitationsChipsHtml(fCites, "remove-followup-cite-chip")}
               <div class="lh-followup-tools">${runtime.renderMathToolbarHtml("lhFollowupInput", { compact: true })}</div>
               <div class="lh-followup-box">
                 <textarea id="lhFollowupInput" class="lh-textarea" rows="2" ${runtime.labelAttr("placeholder", "可继续向教练追问思路，或点右侧新建下一题…", "Ask about the solution or start another problem…")} ${runtime.labelAttr("aria-label", "继续练习追问", "Ask a practice follow-up")}></textarea>
                 <div style="display:flex;gap:8px;flex-wrap:wrap;">
                   <button type="button" class="lh-btn primary" data-lh-action="send-followup" data-lh-chat-id="${runtime.esc(chat.id)}">${runtime.bi("发送", "Send")}</button>
                   <button type="button" class="lh-btn" data-lh-action="new-practice">${runtime.bi("再练一题", "New Practice")}</button>
                 </div>
               </div>
               ${runtime.renderMathPreviewSlotHtml("lhFollowupInput", "")}
             </div>`
          : "";

      return `
        <div class="lh-workbench lh-practice-workbench${runtime.sessionsRailCollapsed ? " sessions-collapsed" : ""}${mobilePracticeOpen ? " mobile-rail-open" : ""}" data-lh-course="${runtime.esc(courseId)}">
          ${practiceBackdropHtml}
          ${sessionsHtml}
          <div class="lh-main-col">
            ${noticeHtml}
            ${wbErrHtml}
            ${knNoticeHtml}
            ${renderPhaseRail(chat)}
            <div class="lh-stream-col">
              <div class="lh-session-bar">
                <div class="lh-session-bar-left">
                  <button type="button" class="lh-mini-btn lh-practice-rail-toggle-btn" data-lh-action="toggle-sessions-rail" ${runtime.labelAttr("title", "折叠/展开会话列表", "Toggle session list")} ${runtime.labelAttr("aria-label", "折叠或展开会话列表", "Toggle session list")} aria-expanded="${runtime.isMobileWorkbenchViewport() ? (runtime.practiceMobileRailOpen ? "true" : "false") : runtime.sessionsRailCollapsed ? "false" : "true"}">${runtime.svgIcon("menu", 14)}</button>
                  <span class="lh-goal-heading">${runtime.esc(chat.goal || "提取练习")}</span>
                  ${chat.chapterKey ? `<span class="lh-chapter-tag">${runtime.chapterDisplayName(ctx, chat.chapterKey)}</span>` : ""}
                </div>
                <div class="lh-session-bar-right">${pacingToggle(courseId, chat, isRunning)}${renderExtractChatBar(chat)}</div>
              </div>
              ${renderFindBarHtml()}
              <div class="lh-stream-messages" data-lh-stream="${runtime.esc(chat.id)}" aria-live="polite">
                ${renderStreamMessages(chat, isRunning)}
                ${runningHtml}
              </div>
              ${errHtml}
              ${stoppedHtml}
              ${runtime.renderDock(chat, isRunning)}
              ${followupHtml}
              ${renderSessionStatsBar(chat)}
            </div>
          </div>
        </div>
      `;
    }


    runtime.actions["toggle-wb-rail"] = (target) => {
        const isCheckbox = Boolean(
          target && target.tagName === "INPUT" && String(target.type).toLowerCase() === "checkbox"
        );
        if (!isCheckbox && runtime.isMobileWorkbenchViewport()) {
          if (runtime.wbMobileRailOpen) {
            runtime.closeWbMobileRail(true);
          } else {
            runtime.wbMobileRailOpener = target || document.activeElement;
            runtime.wbMobileRailOpen = true;
            runtime.syncMobileScrollLock();
            runtime.refreshIfHarnessView();
            const closeBtn = document.querySelector(".lh-wb-rail .lh-wb-rail-close-btn");
            if (closeBtn && typeof closeBtn.focus === "function") closeBtn.focus();
          }
          return;
        }
        const next = isCheckbox ? Boolean(target.checked) : !runtime.wbRailCollapsed;
        runtime.applyWbRailCollapsed(next);
        runtime.refreshIfHarnessView();
        if (runtime.modalOpen) runtime.renderSettingsModal();
        return;
    };

    runtime.actions["close-wb-mobile-rail"] = () => {
        runtime.closeWbMobileRail(true);
        return;
    };

    runtime.actions["toggle-sessions-rail"] = (target) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        if (st.currentView === "harness-practice" && runtime.isMobileWorkbenchViewport()) {
          if (runtime.practiceMobileRailOpen) {
            runtime.closePracticeMobileRail(true);
          } else {
            runtime.practiceMobileRailOpener = target || document.activeElement;
            runtime.practiceMobileRailOpen = true;
            runtime.syncMobileScrollLock();
            runtime.refreshIfHarnessView();
            const closeBtn = document.querySelector(".lh-practice-workbench .lh-mobile-rail-close-only");
            if (closeBtn && typeof closeBtn.focus === "function") closeBtn.focus();
          }
          return;
        }
        runtime.sessionsRailCollapsed = !runtime.sessionsRailCollapsed;
        runtime.saveBoolPref(runtime.SESSIONS_COLLAPSED_KEY, runtime.sessionsRailCollapsed);
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["close-practice-mobile-rail"] = () => {
        runtime.closePracticeMobileRail(true);
        return;
    };

    runtime.actions["toggle-plan-panel"] = () => {
        runtime.planPanelCollapsed = !runtime.planPanelCollapsed;
        runtime.saveBoolPref(runtime.PLAN_COLLAPSED_KEY, runtime.planPanelCollapsed);
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["toggle-session-stats"] = (target) => {
        const chatId = target.getAttribute("data-lh-chat-id");
        if (chatId) {
          if (runtime.statsPopoverOpenByChat.has(chatId)) runtime.statsPopoverOpenByChat.delete(chatId);
          else runtime.statsPopoverOpenByChat.add(chatId);
          runtime.refreshIfHarnessView();
        }
        return;
    };

    runtime.actions["open-step-side"] = (target) => {
        const chatId = target.getAttribute("data-lh-chat-id");
        const msgId = target.getAttribute("data-lh-msg-id");
        if (chatId && msgId && runtime.storeReady && runtime.store()) {
          const chat = runtime.store().getChat(chatId);
          if (chat) {
            runtime.openSidePanel(
              {
                threadKey: `chat:${chat.id}:${msgId}`,
                chatId: chat.id,
                courseId: chat.courseId || "",
                chapterKey: chat.chapterKey || null,
                title: chat.goal || "单步旁路追问",
                visibleText: runtime.extractStepVisibleText(chat.id, msgId),
                quote: ""
              },
              target
            );
          }
        }
        return;
    };

    runtime.actions["side-goto-current"] = (target) => {
        const chatId = target.getAttribute("data-lh-chat-id") || (runtime.sideContext && runtime.sideContext.chatId);
        if (chatId && runtime.storeReady && runtime.store()) {
          const chat = runtime.store().getChat(chatId);
          const latestAst =
            chat && Array.isArray(chat.messages)
              ? chat.messages.slice().reverse().find((m) => m && m.role === "assistant")
              : null;
          if (chat && latestAst) {
            runtime.openSidePanel(
              {
                threadKey: `chat:${chat.id}:${latestAst.id}`,
                chatId: chat.id,
                courseId: chat.courseId || (runtime.sideContext && runtime.sideContext.courseId) || "",
                chapterKey: chat.chapterKey || (runtime.sideContext && runtime.sideContext.chapterKey) || null,
                title: chat.goal || (runtime.sideContext && runtime.sideContext.title) || "旁路追问",
                visibleText: runtime.extractStepVisibleText(chat.id, latestAst.id),
                quote: ""
              },
              target
            );
          }
        }
        return;
    };

    runtime.actions["copy-code"] = async (target, e, action) => {
        const pre = target.closest("pre");
        if (pre) {
          const codeEl = pre.querySelector("code");
          let txt = "";
          if (codeEl) {
            txt = codeEl.textContent || "";
          } else {
            const clone = pre.cloneNode(true);
            clone.querySelectorAll('[data-lh-action="copy-code"]').forEach((el) => el.remove());
            txt = clone.textContent || "";
          }
          try {
            if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
              await navigator.clipboard.writeText(txt);
            }
          } catch (_) {
            /* ignore */
          }
          target.textContent = "✓";
          setTimeout(() => {
            if (document.contains(target)) target.innerHTML = runtime.bi("复制", "Copy");
          }, 1200);
        }
        return;
    };

    runtime.actions["find-prev"] = () => {
        stepFindMatch(-1);
        return;
    };

    runtime.actions["find-next"] = () => {
        stepFindMatch(1);
        return;
    };

    runtime.actions["find-close"] = () => {
        closeFindBar();
        return;
    };

    runtime.actions["new-session"] = () => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        if (st.courseId) runtime.setActiveChat(st.courseId, "");
        if (runtime.wbMobileRailOpen) {
          runtime.wbMobileRailOpen = false;
          runtime.syncMobileScrollLock();
        }
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["new-practice"] = () => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        if (st.courseId) runtime.setActivePracticeChat(st.courseId, "");
        if (runtime.practiceMobileRailOpen) {
          runtime.practiceMobileRailOpen = false;
          runtime.syncMobileScrollLock();
        }
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["select-chat"] = (target) => {
        const chatId = target.getAttribute("data-lh-chat-id");
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        if (st.courseId && chatId) runtime.setActiveChat(st.courseId, chatId);
        if (runtime.wbMobileRailOpen) {
          runtime.wbMobileRailOpen = false;
          runtime.syncMobileScrollLock();
        }
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["select-practice-chat"] = (target) => {
        const chatId = target.getAttribute("data-lh-chat-id");
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        if (st.courseId && chatId) runtime.setActivePracticeChat(st.courseId, chatId);
        if (runtime.practiceMobileRailOpen) {
          runtime.practiceMobileRailOpen = false;
          runtime.syncMobileScrollLock();
        }
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["delete-chat"] = async (target) => {
        const chatId = target.getAttribute("data-lh-chat-id");
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        if (chatId) {
          runtime.pruneDockDraftsForChat(chatId, "");
          runtime.lastSubmittedDraftByChat.delete(chatId);
          const ag = runtime.agent();
          if (runtime.sideContext && runtime.sideContext.chatId === chatId) {
            if (ag && typeof ag.abortSide === "function") ag.abortSide(runtime.sideContext.threadKey);
            if (runtime.sideOpen) runtime.closeSidePanel();
            runtime.sideContext = null;
          }
          const sidePrefix = `chat:${chatId}:`;
          for (const tk of Array.from(runtime.sideThreadStates.keys())) {
            if (tk.startsWith(sidePrefix)) runtime.sideThreadStates.delete(tk);
          }
          if (st.courseId) {
            if (runtime.activeChatByCourse.get(st.courseId) === chatId) {
              runtime.activeChatByCourse.delete(st.courseId);
              runtime.saveStoredId(runtime.ACTIVE_CHAT_KEY_PREFIX, st.courseId, null);
            } else if (runtime.loadStoredId(runtime.ACTIVE_CHAT_KEY_PREFIX, st.courseId) === chatId) {
              runtime.saveStoredId(runtime.ACTIVE_CHAT_KEY_PREFIX, st.courseId, null);
            }
            if (runtime.activePracticeChatByCourse.get(st.courseId) === chatId) {
              runtime.activePracticeChatByCourse.delete(st.courseId);
              runtime.saveStoredId(runtime.ACTIVE_PRACTICE_KEY_PREFIX, st.courseId, null);
            } else if (runtime.loadStoredId(runtime.ACTIVE_PRACTICE_KEY_PREFIX, st.courseId) === chatId) {
              runtime.saveStoredId(runtime.ACTIVE_PRACTICE_KEY_PREFIX, st.courseId, null);
            }
          }
          if (ag && typeof ag.deleteChat === "function") {
            await ag.deleteChat(chatId);
          } else {
            if (ag && typeof ag.abort === "function") ag.abort(chatId);
            await runtime.store().deleteChat(chatId);
          }
          runtime.refreshIfHarnessView();
        }
        return;
    };

    runtime.actions["fill-goal"] = (target) => {
        const g = target.getAttribute("data-lh-goal") || "";
        const ch = target.getAttribute("data-lh-chapter") || "";
        const goalEl = document.getElementById("lhLaunchGoal");
        const chEl = document.getElementById("lhLaunchChapter");
        if (goalEl) {
          goalEl.value = g;
          runtime.updateMathPreviewForInput(goalEl);
        }
        if (chEl && ch) chEl.value = ch;
        return;
    };

    runtime.actions["fill-practice-goal"] = (target) => {
        const g = target.getAttribute("data-lh-goal") || "";
        const ch = target.getAttribute("data-lh-chapter") || "";
        const goalEl = document.getElementById("lhPracticeGoal");
        const chEl = document.getElementById("lhPracticeChapter");
        if (goalEl) {
          goalEl.value = g;
          runtime.updateMathPreviewForInput(goalEl);
        }
        if (chEl && ch) chEl.value = ch;
        return;
    };

    runtime.actions["start-teach"] = async () => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const goalEl = document.getElementById("lhLaunchGoal");
        const chEl = document.getElementById("lhLaunchChapter");
        const goal = goalEl ? goalEl.value.trim() : "";
        const chapterKey = chEl && chEl.value ? chEl.value : null;
        if (!goal || !runtime.agent()) return;
        runtime.pendingStartLaunch = { courseId: st.courseId || "", navigate: false, kind: "teach", targetView: "harness" };
        try {
          const chat = await runtime.agent().startTeach({
            courseId: st.courseId || "",
            chapterKey,
            goal,
            pacingMode: launchModes.get(st.courseId) || "deep",
            anchor: null
          });
          if (chat && chat.id && st.courseId) {
            runtime.setActiveChat(st.courseId, chat.id);
          }
        } finally {
          runtime.pendingStartLaunch = null;
        }
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["start-practice"] = async () => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const goalEl = document.getElementById("lhPracticeGoal");
        const chEl = document.getElementById("lhPracticeChapter");
        const chapterKey = chEl && chEl.value ? chEl.value : null;
        let goal = goalEl ? goalEl.value.trim() : "";
        if (!goal) {
          if (chapterKey) {
            const chapters = (st.course && st.course.manifest && st.course.manifest.chapters) || [];
            const ch = chapters.find((c) => c.key === chapterKey);
            goal = (ch && (ch.navZh || ch.navEn) ? (ch.navZh || ch.navEn) : chapterKey) + " · 综合提取练习";
          } else {
            goal = "全课程综合提取练习";
          }
        }
        if (!runtime.agent() || typeof runtime.agent().startPractice !== "function") return;
        runtime.pendingStartLaunch = { courseId: st.courseId || "", navigate: false, kind: "practice", targetView: "harness-practice" };
        try {
          const chat = await runtime.agent().startPractice({
            courseId: st.courseId || "",
            chapterKey,
            goal,
            pacingMode: launchModes.get(st.courseId) || "deep",
            anchor: null
          });
          if (chat && chat.id && st.courseId) {
            runtime.setActivePracticeChat(st.courseId, chat.id);
          }
        } finally {
          runtime.pendingStartLaunch = null;
        }
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["next-problem"] = async (target) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const chatId = target.getAttribute("data-lh-chat-id") || runtime.getActiveChatForCurrentView(st);
        if (chatId && runtime.agent()) {
          if (typeof runtime.agent().nextProblem === "function") {
            await runtime.agent().nextProblem(chatId);
          } else {
            await runtime.agent().sendMessage(chatId, "请出下一道练习题");
          }
        }
        return;
    };

    runtime.actions["abort-chat"] = (target) => {
        const chatId = target.getAttribute("data-lh-chat-id");
        if (chatId && runtime.agent()) runtime.agent().abort(chatId);
        return;
    };

    runtime.actions["retry-chat"] = async (target) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const chatId = target.getAttribute("data-lh-chat-id") || runtime.getActiveChatForCurrentView(st);
        if (chatId && runtime.agent()) await runtime.agent().retry(chatId);
        return;
    };

    runtime.actions["retry-turn"] = runtime.actions["retry-chat"];

    runtime.actions["send-followup"] = async (target) => {
        const chatId = target.getAttribute("data-lh-chat-id");
        const inp = document.getElementById("lhFollowupInput");
        const text = inp ? inp.value.trim() : "";
        const cites = (chatId && runtime.followupCitationsByChat.get(chatId)) || [];
        if (chatId && (text || cites.length) && runtime.agent()) {
          if (inp) inp.value = "";
          runtime.followupCitationsByChat.delete(chatId);
          await runtime.agent().sendMessage(chatId, text, cites.length ? { citations: cites } : undefined);
        }
        return;
    };

    runtime.actions["jump-session"] = (target) => {
        const chatId = target.getAttribute("data-lh-chat-id");
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const courseId = target.getAttribute("data-lh-course-id") || st.courseId || "";
        if (!chatId || !runtime.storeReady || !runtime.store()) return;
        const chat = runtime.store().getChat(chatId);
        if (!chat) return;
        const targetView = chat.kind === "practice" ? "harness-practice" : "harness";
        if (chat.kind === "practice") runtime.setActivePracticeChat(courseId || chat.courseId, chat.id);
        else runtime.setActiveChat(courseId || chat.courseId, chat.id);
        if (window.APP && typeof window.APP.navigate === "function") {
          window.APP.navigate(targetView);
        }
        return;
    };

    Object.assign(runtime, {
      bindCalibrationToggle,
      updateDeltaDom, findState, applyFindMatches, closeFindBar, openFindBar, stepFindMatch,
      renderWorkbench, renderPracticeView, renderPlanSvgMarkup, canWithdrawChat, wrapSvgLabel,
      isChatEligibleForExtract, attachCodeCopyButtons
    });
  };
})();

/* LearnHarness UI — dock. Installed by the UI facade after all scripts load. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  const modules = LH.uiModules = LH.uiModules || {};
  modules.dock = function (runtime) {
    let withdrawEpoch = 0;

    function pruneDockDraftsForChat(chatId, activeKey) {
      if (!chatId) return;
      const prefix = chatId + ":";
      for (const key of Array.from(runtime.dockDrafts.keys())) {
        if (key.startsWith(prefix) && key !== activeKey) {
          runtime.dockDrafts.delete(key);
        }
      }
    }


    function getDraftKey(chat) {
      if (!chat || !chat.pending) return "";
      return `${chat.id}:${chat.pending.toolCallId || "free"}`;
    }

    function renderCitationsChipsHtml(list, actionName, disabledAttr) {
      if (!Array.isArray(list) || !list.length) return "";
      const act = actionName || "remove-cite-chip";
      const dis = disabledAttr || "";
      return `
        <div class="lh-dock-citations" ${runtime.labelAttr("aria-label", "已引用片段", "Cited excerpts")}>
          ${list
            .map(
              (c, idx) => `
            <span class="lh-cite-chip" data-lh-cite-idx="${idx}">
              <span class="lh-cite-chip-text">“${runtime.esc(String((c && c.quote) || "").slice(0, 60))}${c && c.quote && c.quote.length > 60 ? "…" : ""}”</span>
              <button type="button" class="lh-chip-remove" data-lh-action="${runtime.esc(act)}" data-lh-cite-idx="${idx}" ${runtime.labelAttr("aria-label", "移除引用", "Remove citation")} ${dis}>✕</button>
            </span>`
            )
            .join("")}
        </div>
      `;
    }

    const confidenceStops = [0, 30, 50, 70, 90, 100];
    let sketch = null;

    function pendingMeta(chat) {
      return chat.acceptedQuestions?.find(q => q.toolCallId === chat.pending?.toolCallId);
    }

    function questionPhase(chat) {
      if (chat.pending?.payload?.questionPhase) return chat.pending.payload.questionPhase;
      return chat.pending?.kind === "check" ? pendingMeta(chat)?.questionPhase || "" : "";
    }

    function usesConfidenceStops(chat) {
      return Boolean(questionPhase(chat) || chat.pacingMode === "sprint" || (chat.pacingMode && LH.policy));
    }

    function isReadingCheck(chat) {
      return chat.pacingMode !== "sprint" && questionPhase(chat) === "check";
    }

    function isDockCollapsed(chat) {
      const choice = runtime.dockCollapsedByChat.get(chat.id);
      if (choice && choice.key === getDraftKey(chat)) return choice.collapsed;
      return isReadingCheck(chat);
    }

    function confidenceRail(draft, isRunning, sprint) {
      return `<fieldset class="lh-confidence-rail${draft.confidenceTouched ? "" : " untouched"}" ${isRunning ? "disabled" : ""}>
        <legend>${sprint ? runtime.bi("把握度（可选）", "Confidence (optional)") : runtime.bi("把握度", "Confidence")}</legend>
        ${confidenceStops.map(n => `<label><input type="radio" name="lhConfidenceStop" value="${n}" ${draft.confidenceTouched && n === draft.confidence ? "checked" : ""}><span>${n}%</span></label>`).join("")}
      </fieldset>`;
    }

    function escapeBar(chat, disabledAttr) {
      if (chat.pacingMode !== "sprint") return "";
      const q = pendingMeta(chat);
      const p = chat.pending.payload || {};
      const nodeId = p.nodeId || p.targetConceptId || q?.nodeId || q?.targetConceptId;
      if (!nodeId) return "";
      return `<div class="lh-escape-bar" data-node="${runtime.esc(nodeId)}">
        <button type="button" data-lh-action="skip-step" ${disabledAttr}>${runtime.bi("跳过此步", "Skip")}</button>
        <button type="button" data-lh-action="reveal-solution" ${disabledAttr}>${runtime.bi("直接看解", "Reveal")}</button></div>`;
    }

    async function overrideCurrentStep(target, action) {
      const dock = target.closest(".lh-dock");
      const chat = runtime.store().getChat(dock.dataset.lhChatId);
      if (chat?.pacingMode !== "sprint" || getDraftKey(chat) !== dock.dataset.lhDraftKey) return;
      const nodeId = target.parentElement.dataset.node;
      if (action === "skip-step") await LH.agent.skipStep(chat.id, nodeId);
      else await LH.agent.revealSolution(chat.id, nodeId);
      runtime.refreshIfHarnessView();
    }
    runtime.actions["skip-step"] = target => overrideCurrentStep(target, "skip-step");
    runtime.actions["reveal-solution"] = target => overrideCurrentStep(target, "reveal-solution");

    function sketchDrawer(draft, disabledAttr, problemStem) {
      if (!LH.sketchpad) return "";
      return `<div class="lh-sketch-drawer">
        <div class="lh-sketch-drawer-bar">
          <button type="button" class="lh-mini-btn" data-lh-action="toggle-sketch" aria-controls="lhSketchBody" aria-expanded="${!!draft.sketchOpen}" ${disabledAttr}>${runtime.svgIcon("pencil", 16)} ${runtime.bi("手写草稿板", "Sketchpad")} (Ctrl+Shift+D)</button>
          <button type="button" class="lh-mini-btn" data-lh-action="expand-sketch" aria-haspopup="dialog" ${disabledAttr}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M15 3h6v6 M9 21H3v-6 M21 3l-7 7 M3 21l7-7"/></svg> ${runtime.bi("放大书写", "Fullscreen")}</button>
        </div>
        <div id="lhSketchBody" ${draft.sketchOpen ? "" : "hidden"}>
          ${problemStem ? `<header class="lh-sketch-stem">${runtime.md(problemStem)}</header>` : ""}
          <div data-sketch-host data-prompt="${runtime.esc(problemStem || "")}"></div>
          <button type="button" class="lh-btn" data-lh-action="attach-sketch" ${disabledAttr}>${runtime.bi("附上手稿", "Attach sketch")}</button>
        </div>
        ${draft.attachment ? `<button type="button" class="lh-mini-btn" data-lh-action="remove-sketch" ${disabledAttr}>${runtime.bi("移除已附手稿", "Remove attached sketch")}</button>` : ""}
      </div>`;
    }

    function syncSketch(main) {
      const host = main?.querySelector?.("[data-sketch-host]");
      const dock = host?.closest(".lh-dock");
      const key = dock?.dataset.lhDraftKey;
      if (sketch && sketch.key !== key) { sketch.pad.destroy(); sketch = null; }
      const draft = runtime.dockDrafts.get(key);
      if (!host || !draft?.sketchOpen) {
        sketch?.pad.setExpanded(false);
        return;
      }
      if (!sketch) {
        const container = document.createElement("div");
        const pad = LH.sketchpad.createPad(container, { shortcut: false, onAttach: () => attachSketch(true) });
        sketch = { key, container, pad };
      }
      if (sketch.container.parentNode !== host) host.appendChild(sketch.container);
      sketch.pad.setContext({
        problemHtml: runtime.md(host.dataset.prompt || ""),
        attached: Boolean(draft.attachment),
        disabled: dock.querySelector('[data-lh-action="attach-sketch"]').disabled,
        onMathRender: runtime.math
      });
    }

    function openSketchDrawer(target, expand) {
      const dock = target.closest(".lh-dock");
      const draft = runtime.dockDrafts.get(dock.dataset.lhDraftKey);
      draft.sketchOpen = expand || !draft.sketchOpen;
      dock.querySelector('[data-lh-action="toggle-sketch"]').setAttribute("aria-expanded", String(draft.sketchOpen));
      dock.querySelector("#lhSketchBody").hidden = !draft.sketchOpen;
      syncSketch(dock);
      if (expand) sketch?.pad.setExpanded(true);
    }
    runtime.actions["toggle-sketch"] = target => openSketchDrawer(target, false);
    runtime.actions["expand-sketch"] = target => openSketchDrawer(target, true);

    async function attachSketch(closeExpanded) {
      const current = sketch;
      if (!current) return;
      const image = await current.pad.exportPng();
      if (current !== sketch || !runtime.dockDrafts.has(current.key)) return;
      if (!image) throw new Error("请先书写并完成笔画 / Finish a stroke before attaching");
      runtime.dockDrafts.get(current.key).attachment = image;
      if (closeExpanded) current.pad.setExpanded(false);
      runtime.refreshIfHarnessView();
    }
    runtime.actions["attach-sketch"] = () => attachSketch(false);
    runtime.actions["remove-sketch"] = target => {
      delete runtime.dockDrafts.get(target.closest(".lh-dock").dataset.lhDraftKey).attachment;
      runtime.refreshIfHarnessView();
    };

    function hasVisibleTurnContent(chat) {
      const msgs = Array.isArray(chat && chat.messages) ? chat.messages : [];
      const rejectedIds = new Set();
      for (let i = 0; i < msgs.length; i++) {
        const m = msgs[i];
        if (!m || m.role !== "tool" || m.display !== "hidden" || !m.toolCallId || !m.content) continue;
        try {
          const parsed = JSON.parse(m.content);
          if (parsed && typeof parsed.error === "string" && parsed.error) rejectedIds.add(m.toolCallId);
        } catch (_) {
          /* ignore */
        }
      }
      const cardTools = new Set([
        "lh_probe_done",
        "lh_plan_init",
        "lh_goal_reached",
        "lh_conclude_problem",
        "lh_pose_probe",
        "lh_pose_check",
        "lh_pose_problem"
      ]);
      for (let i = msgs.length - 1; i >= 0; i--) {
        const m = msgs[i];
        if (!m) continue;
        if (m.role === "user" || m.display === "answer" || m.display === "kickoff" || m.display === "override") break;
        if (m.role === "tool" && m.display === "verify" && m.verify) return true;
        if (m.role === "assistant") {
          const tcs = Array.isArray(m.toolCalls) ? m.toolCalls : [];
          const allToolsRejected =
            tcs.length > 0 && tcs.every((tc) => Boolean(tc && tc.id && rejectedIds.has(tc.id)));
          if (!allToolsRejected && typeof m.content === "string" && m.content.trim()) return true;
          if (
            tcs.some((tc) => tc && cardTools.has(tc.name) && !(tc.id && rejectedIds.has(tc.id)))
          ) {
            return true;
          }
        }
      }
      return false;
    }

    function renderDock(chat, isRunning) {
      const p = chat && chat.pending;
      if (!p) return "";

      const draftKey = getDraftKey(chat);
      pruneDockDraftsForChat(chat.id, draftKey);

      const payload = p.payload || {};
      const format = payload.format || payload.type || (p.kind === "free" ? "free" : "free");
      const disabledAttr = isRunning ? "disabled" : "";

      let draft = runtime.dockDrafts.get(draftKey);
      if (!draft) {
        draft = {
          answer: format === "code_fill" ? payload.codeTemplate || "" : "",
          selectedIndex: null,
          confidence: 50,
          thinking: "",
          citations: [],
          error: ""
        };
        runtime.dockDrafts.set(draftKey, draft);
      } else if (!Array.isArray(draft.citations)) {
        draft.citations = [];
      }

      const kindBadge =
        p.kind === "probe"
          ? runtime.bi("边界探测", "Diagnostic")
          : p.kind === "check"
          ? runtime.bi("步骤检验", "Step Check")
          : p.kind === "problem"
          ? runtime.bi("提取练习", "Practice")
          : runtime.bi("自由回答", "Free Response");

      const label = payload.concept || payload.stepClaim || payload.title || "";
      const promptText = payload.prompt || payload.statement || "";
      const regime = pendingMeta(chat)?.regime || payload.regime;
      const tier = LH.policy?.enforceTransferTierCap(payload.transferTier, format);
      const metaTag = regime ? `<span class="lh-step-meta">${runtime.esc(regime)} · T${tier || 1}</span>` : "";
      const isCollapsed = isDockCollapsed(chat);
      const v2 = usesConfidenceStops(chat);

      if (isCollapsed) {
        const concealedCheck = isReadingCheck(chat);
        const toggle = `<button type="button" class="lh-mini-btn lh-dock-collapse-btn" data-lh-action="toggle-dock-collapse" data-lh-chat-id="${runtime.esc(chat.id)}" aria-expanded="false" ${concealedCheck ? "data-lh-check-reveal" : ""} ${disabledAttr}>${concealedCheck ? runtime.bi("检验理解", "Check Understanding") : runtime.bi("展开作答", "Expand")}</button>`;
        return `
          <div class="lh-dock type-${runtime.esc(p.kind)} is-collapsed${concealedCheck ? " lh-check-collapse" : ""}" data-lh-draft-key="${runtime.esc(draftKey)}" data-lh-chat-id="${runtime.esc(chat.id)}">
            ${concealedCheck ? "" : `<div class="lh-dock-top">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="lh-dock-badge">${kindBadge}</span>${metaTag}
                ${label ? `<span class="lh-dock-label">${runtime.esc(label)}</span>` : ""}
              </div>
              ${toggle}
            </div>
            <div class="lh-dock-collapsed-bar">
              <span>${runtime.bi("待答问题已收起 · 按 Enter 展开作答", "Question collapsed · press Enter to expand and answer")}</span>
            </div>`}
            <div class="lh-thinking-field lh-reading-thinking-field">
              <div class="lh-field-head">
                <label for="lhDockThinking">
                  <span>${runtime.bi("边读边思", "Thinking notes while reading")}</span>
                </label>
                ${runtime.renderMathToolbarHtml("lhDockThinking", { disabled: isRunning, compact: true })}
              </div>
              <textarea id="lhDockThinking" class="lh-textarea lh-reading-think" rows="2" ${runtime.labelAttr("placeholder", "边读边想：随手记录思路或疑问…", "Record your reasoning or questions as you read…")} ${disabledAttr}>${runtime.esc(draft.thinking)}</textarea>
              ${runtime.renderMathPreviewSlotHtml("lhDockThinking", draft.thinking)}
            </div>
            ${renderCitationsChipsHtml(draft.citations, "remove-cite-chip", disabledAttr)}
            ${concealedCheck ? toggle : ""}
            ${escapeBar(chat, disabledAttr)}
            ${sketchDrawer(draft, disabledAttr, concealedCheck ? "" : promptText)}
          </div>
        `;
      }

      const isolationHtml = payload.isolated
        ? `<div class="lh-isolation-banner" role="status">
             <strong>${runtime.bi("前置概念隔离演练", "Isolated Prerequisite Drill")}</strong>
             ${payload.isolatedTarget ? `<span> · ${runtime.esc(payload.isolatedTarget)}</span>` : ""}
             <div class="lh-hint-text" style="margin-top:2px;">${runtime.bi("先巩固这一关键前置步骤，再回到原题继续完成推导。", "Strengthen this prerequisite step first, then return to the main problem.")}</div>
           </div>`
        : "";

      let kpHtml = "";
      if (format === "code_fill") {
        if (Array.isArray(payload.knowledgePoints) && payload.knowledgePoints.length) {
          kpHtml = `
            <div class="lh-kp-box">
              <div class="lh-kp-title">${runtime.bi("本题涉及的知识点（作答前请先对照阅读）", "Key knowledge points for this task (read before coding)")}</div>
              ${payload.knowledgePoints
                .map(
                  (kp) => `
                <div class="lh-kp-item">
                  <strong>${runtime.esc(kp.title || "")}：</strong>
                  <span>${runtime.mdInline(kp.detail || "")}</span>
                </div>`
                )
                .join("")}
            </div>
          `;
        } else {
          kpHtml = `
            <div class="lh-alert warn lh-kp-warning" role="status">
              ${runtime.bi("本题缺少配套知识点说明，可点“请求提示”让导师补充", "This code-completion task has no accompanying knowledge points. Click \"Request Hint\" to ask the tutor to add them.")}
            </div>
          `;
        }
      }

      const showDontKnow = p.kind === "probe" || p.kind === "check";
      const idkBtnHtml = showDontKnow
        ? `<button type="button" class="lh-mcq-idk-row" data-lh-action="dont-know" ${disabledAttr}>${runtime.bi("不知道（诚实标记理解边界，不瞎猜）", "I don't know (mark boundary honestly)")}</button>`
        : "";

      let inputHtml = "";
      const hasChoiceOptions = (format === "mcq" || format === "tf") && Array.isArray(payload.options) && payload.options.length > 0;
      if (hasChoiceOptions) {
        const order = runtime.getMcqOrder(payload.options.length, p.toolCallId || "free");
        inputHtml = `
          <div class="lh-mcq-list" role="radiogroup" ${runtime.labelAttr("aria-label", "选择题选项", "Answer choices")}>
            ${order
              .map((origIdx, pos) => {
                const opt = payload.options[origIdx];
                const letter = String.fromCharCode(65 + pos);
                const isSel = draft.selectedIndex != null && Number(draft.selectedIndex) === origIdx;
                return `
                  <label class="lh-mcq-option ${isSel ? "selected" : ""}">
                    <input type="radio" name="lhDockMcq" value="${pos}" data-lh-orig-index="${origIdx}" ${isSel ? "checked" : ""} ${disabledAttr} />
                    <div class="lh-mcq-opt-body"><strong>${letter}.</strong> ${runtime.mdInline(opt)}</div>
                  </label>
                `;
              })
              .join("")}
          </div>
          ${idkBtnHtml}
        `;
      } else if (format === "code_fill") {
        inputHtml = `
          ${kpHtml}
          <div class="lh-field">
            <label for="lhDockAnswer">${runtime.bi("代码补全编辑器", "Code Completion Editor")}</label>
            <textarea id="lhDockAnswer" class="lh-textarea lh-code-editor" rows="7" spellcheck="false" ${disabledAttr}>${runtime.esc(draft.answer)}</textarea>
          </div>
          ${idkBtnHtml}
        `;
      } else if (format === "code_write") {
        inputHtml = `
          <div class="lh-field">
            <label for="lhDockAnswer">${runtime.bi("代码作答区", "Code Editor")}</label>
            <textarea id="lhDockAnswer" class="lh-textarea lh-code-editor" rows="7" spellcheck="false" ${runtime.labelAttr("placeholder", "编写完整代码或关键函数…", "Write the program or required function…")} ${disabledAttr}>${runtime.esc(draft.answer)}</textarea>
          </div>
          ${idkBtnHtml}
        `;
      } else {
        const rows = format === "proof" ? 5 : 3;
        inputHtml = `
          <div class="lh-field">
            <div class="lh-field-head">
              <label for="lhDockAnswer">${runtime.bi("你的回答", "Your Answer")}</label>
              ${runtime.renderMathToolbarHtml("lhDockAnswer", { disabled: isRunning })}
            </div>
            <textarea id="lhDockAnswer" class="lh-textarea" rows="${rows}" ${runtime.labelAttr("placeholder", "输入你的回答… (Ctrl+Enter 提交)", "Enter your answer… (Ctrl+Enter to submit)")} ${disabledAttr}>${runtime.esc(draft.answer)}</textarea>
            ${runtime.renderMathPreviewSlotHtml("lhDockAnswer", draft.answer)}
          </div>
          ${idkBtnHtml}
        `;
      }

      const isEmptyFreeRecovery =
        p.kind === "free" &&
        !String(promptText || "").trim() &&
        !hasVisibleTurnContent(chat);
      const freeRecoveryBanner = isEmptyFreeRecovery
        ? `<div class="lh-alert warn lh-free-recovery-banner" role="status">${runtime.bi("上一轮未生成有效题目或正文，可点击“重试本步”重新生成。", "No question or visible response was generated in the previous turn. Click Retry Step to regenerate.")}</div>`
        : "";
      const retryFreeBtn = isEmptyFreeRecovery
        ? `<button type="button" class="lh-btn" data-lh-action="retry-turn" data-lh-chat-id="${runtime.esc(chat.id)}" ${disabledAttr}>${runtime.bi("重试本步", "Retry Step")}</button>`
        : "";

      const hintBtn =
        p.kind === "check" || p.kind === "problem"
          ? `<button type="button" class="lh-btn" data-lh-action="request-hint" ${disabledAttr}>${runtime.bi("请求提示", "Request Hint")}</button>`
          : "";
      const fromZeroBtn =
        p.kind === "probe"
          ? `<button type="button" class="lh-btn" data-lh-action="from-zero" ${disabledAttr}>${runtime.bi("我几乎从零开始", "Starting from scratch")}</button>`
          : "";

      const diffBadge = payload.difficulty
        ? `<span class="lh-diff-pill">${runtime.esc(payload.difficulty)}</span>`
        : "";

      const errBanner = draft.error
        ? `<div class="lh-alert warn" style="margin:8px 0 0;">${runtime.esc(draft.error)}</div>`
        : "";

      return `
        <div class="lh-dock type-${runtime.esc(p.kind)}" data-lh-draft-key="${runtime.esc(draftKey)}" data-lh-chat-id="${runtime.esc(chat.id)}">
          <div class="lh-dock-top">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="lh-dock-badge">${kindBadge}</span>${metaTag}
              ${diffBadge}
              ${label ? `<span class="lh-dock-label">${runtime.esc(label)}</span>` : ""}
            </div>
            <button type="button" class="lh-mini-btn lh-dock-collapse-btn" data-lh-action="toggle-dock-collapse" data-lh-chat-id="${runtime.esc(chat.id)}" aria-expanded="true" ${disabledAttr}>${runtime.bi("收起作答", "Collapse")}</button>
          </div>
          ${isolationHtml}
          ${freeRecoveryBanner}
          ${promptText ? `<div class="lh-dock-prompt">${runtime.md(promptText)}</div>` : ""}
          ${inputHtml}
          ${sketchDrawer(draft, disabledAttr, promptText)}
          ${escapeBar(chat, disabledAttr)}
          <div class="lh-epistemic-fields">
            ${v2 ? confidenceRail(draft, isRunning, chat.pacingMode === "sprint") : `<div class="lh-slider-row">
              <label for="lhDockConfidence">${runtime.bi("把握度", "Confidence")}</label>
              <div class="lh-slider-wrap">
                <input id="lhDockConfidence" type="range" min="0" max="100" value="${runtime.esc(draft.confidence)}" ${disabledAttr} />
                <span id="lhDockConfLabel" class="lh-conf-pill">${runtime.esc(draft.confidence)}% · ${runtime.confBandHtml(draft.confidence)}</span>
              </div>
            </div>`}
            <div class="lh-thinking-field">
              <div class="lh-field-head">
                <label for="lhDockThinking">
                  <span>${runtime.bi("思考框", "Think out loud")}</span>
                  <span class="lh-hint-text">${runtime.bi("写出你的推理依据或卡点", "Note your reasoning or where you're stuck")}</span>
                </label>
                ${runtime.renderMathToolbarHtml("lhDockThinking", { disabled: isRunning, compact: true })}
              </div>
              <textarea id="lhDockThinking" class="lh-textarea" rows="2" ${runtime.labelAttr("placeholder", "可选：写下你为什么这样想…", "Optional. Explain your reasoning…")} ${disabledAttr}>${runtime.esc(draft.thinking)}</textarea>
              ${runtime.renderMathPreviewSlotHtml("lhDockThinking", draft.thinking)}
              ${renderCitationsChipsHtml(draft.citations, "remove-cite-chip", disabledAttr)}
            </div>
          </div>
          <div class="lh-dock-error" id="lhDockError" role="alert">${errBanner}</div>
          <div class="lh-dock-actions">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${hintBtn}
              ${fromZeroBtn}
              ${retryFreeBtn}
            </div>
            <button type="button" class="lh-btn primary" data-lh-action="submit-answer" ${disabledAttr}>${runtime.bi("提交 (Ctrl+Enter)", "Submit (Ctrl+Enter)")}</button>
          </div>
        </div>
      `;
    }


    runtime.actions["toggle-dock-collapse"] = (target) => {
        const chatId = target.getAttribute("data-lh-chat-id") || runtime.getActiveChatForCurrentView(window.APP && window.APP.state ? window.APP.state() : {});
        if (chatId) {
          const chat = runtime.store().getChat(chatId);
          runtime.dockCollapsedByChat.set(chatId, { key: getDraftKey(chat), collapsed: !isDockCollapsed(chat) });
          runtime.refreshIfHarnessView();
        }
        return;
    };

    runtime.actions["remove-cite-chip"] = (target) => {
        const idx = Number(target.getAttribute("data-lh-cite-idx"));
        const dock = target.closest(".lh-dock");
        const key = dock ? dock.getAttribute("data-lh-draft-key") : "";
        const d = key ? runtime.dockDrafts.get(key) : null;
        if (d && Array.isArray(d.citations) && Number.isInteger(idx) && idx >= 0) {
          d.citations.splice(idx, 1);
          runtime.dockDrafts.set(key, d);
          runtime.refreshIfHarnessView();
        }
        return;
    };

    runtime.actions["remove-followup-cite-chip"] = (target) => {
        const idx = Number(target.getAttribute("data-lh-cite-idx"));
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const chatId = runtime.getActiveChatForCurrentView(st);
        const list = chatId ? runtime.followupCitationsByChat.get(chatId) : null;
        if (list && Number.isInteger(idx) && idx >= 0) {
          list.splice(idx, 1);
          runtime.refreshIfHarnessView();
        }
        return;
    };

    runtime.actions["cite-selection"] = () => {
        if (runtime.pendingSelection) {
          const snap = Object.assign({}, runtime.pendingSelection);
          runtime.hidePopover();
          const st = window.APP && window.APP.state ? window.APP.state() : {};
          const chatId = runtime.getActiveChatForCurrentView(st);
          const chat = chatId && runtime.storeReady && runtime.store() ? runtime.store().getChat(chatId) : null;
          if (chat && (st.currentView === "harness" || st.currentView === "harness-practice")) {
            const entry = {
              id: "cite_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
              quote: snap.quote,
              title: snap.title || ""
            };
            if (chat.pending) {
              const key = getDraftKey(chat);
              const d = runtime.dockDrafts.get(key) || {
                answer: "",
                selectedIndex: null,
                confidence: 50,
                thinking: "",
                citations: [],
                error: ""
              };
              if (!Array.isArray(d.citations)) d.citations = [];
              d.citations.push(entry);
              runtime.dockDrafts.set(key, d);
              runtime.refreshIfHarnessView();
              const focusEl = document.getElementById("lhDockThinking") || document.getElementById("lhDockAnswer");
              if (focusEl && !focusEl.disabled && typeof focusEl.focus === "function") focusEl.focus();
            } else {
              let list = runtime.followupCitationsByChat.get(chat.id);
              if (!list) {
                list = [];
                runtime.followupCitationsByChat.set(chat.id, list);
              }
              list.push(entry);
              runtime.refreshIfHarnessView();
              const fEl = document.getElementById("lhFollowupInput");
              if (fEl && typeof fEl.focus === "function") fEl.focus();
            }
          } else {
            runtime.openSidePanel(snap, null);
          }
        }
        return;
    };

    runtime.actions["submit-answer"] = async (target, e, action) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const chatId = runtime.getActiveChatForCurrentView(st);
        if (!chatId || !runtime.agent()) return;
        if (typeof runtime.agent().isRunning === "function" && runtime.agent().isRunning(chatId)) return;
        const chat = runtime.store().getChat(chatId);
        if (!chat || !chat.pending) return;

        const draftKey = getDraftKey(chat);
        const draft = runtime.dockDrafts.get(draftKey) || {};
        const payload = chat.pending.payload || {};
        const format = payload.format || payload.type || (chat.pending.kind === "free" ? "free" : "free");
        const ansEl = document.getElementById("lhDockAnswer");
        const confEl = document.getElementById("lhDockConfidence");
        const thinkEl = document.getElementById("lhDockThinking");

        const rawAnswer = ansEl ? ansEl.value : draft.answer || "";
        const checkedRadio = document.querySelector('.lh-dock input[name="lhDockMcq"]:checked');
        let rawSelectedIndex = null;
        if (checkedRadio) {
          const displayIdx = Number(checkedRadio.value);
          if (Array.isArray(payload.options) && Number.isFinite(displayIdx)) {
            const order = runtime.getMcqOrder(payload.options.length, chat.pending.toolCallId || "free");
            rawSelectedIndex = order[displayIdx] != null ? order[displayIdx] : displayIdx;
          } else {
            rawSelectedIndex = displayIdx;
          }
        } else if (draft.selectedIndex != null) {
          rawSelectedIndex = Number(draft.selectedIndex);
        }

        const rawConfidence = confEl ? Number(confEl.value) : Number(draft.confidence ?? 50);
        const thinking = thinkEl ? thinkEl.value : draft.thinking || "";
        const citationsList = Array.isArray(draft.citations) ? draft.citations.slice() : [];

        const answer = action === "dont-know" ? "" : rawAnswer;
        const selectedIndex = action === "dont-know" ? null : rawSelectedIndex;
        const v2 = usesConfidenceStops(chat);
        const confidence = action === "dont-know" ? 0 : v2 && !draft.confidenceTouched ? null : rawConfidence;
        const submitAction =
          action === "request-hint"
            ? "hint"
            : action === "from-zero"
            ? "from_zero"
            : action === "dont-know"
            ? "dont_know"
            : "answer";

        const isChoiceInput =
          (format === "mcq" || format === "tf") && Array.isArray(payload.options) && payload.options.length > 0;
        if (submitAction === "answer") {
          let validationMsg = "";
          if (isChoiceInput) {
            if (selectedIndex == null || !Number.isFinite(selectedIndex)) {
              validationMsg = "请先选择一个选项后再提交";
            }
          } else if (format === "code_fill") {
            const tpl = String(payload.codeTemplate || "").replace(/\r\n/g, "\n").trim();
            const cur = String(answer || "").replace(/\r\n/g, "\n").trim();
            if (!cur || (tpl && cur === tpl)) {
              validationMsg = "请先补全代码后再提交";
            }
          } else if (!String(answer || "").trim() && !draft.attachment) {
            validationMsg = "请先填写回答后再提交";
          }
          if (!validationMsg && v2 && chat.pacingMode !== "sprint" && !draft.confidenceTouched) {
            validationMsg = "请选择把握度 / Select your confidence";
          }
          if (validationMsg) {
            draft.error = validationMsg;
            runtime.dockDrafts.set(draftKey, draft);
            const errEl = document.getElementById("lhDockError");
            if (errEl) {
              errEl.innerHTML = `<div class="lh-alert warn" style="margin:8px 0 0;">${runtime.esc(validationMsg)}</div>`;
            }
            return;
          }
        }

        draft.error = "";
        const errEl = document.getElementById("lhDockError");
        if (errEl) errEl.innerHTML = "";

        const pendingToolCallId = chat.pending.toolCallId || null;
        runtime.lastSubmittedDraftByChat.set(chatId, {
          confidenceTouched: draft.confidenceTouched,
          toolCallId: pendingToolCallId,
          answer: rawAnswer,
          selectedIndex: rawSelectedIndex,
          confidence: rawConfidence,
          thinking,
          citations: citationsList.slice()
        });
        if (submitAction !== "hint") {
          runtime.dockDrafts.delete(draftKey);
        }

        const epochAtSubmit = withdrawEpoch;
        try {
          await runtime.agent().submitAnswer(chatId, {
            toolCallId: pendingToolCallId,
            attachment: submitAction === "answer" ? draft.attachment : undefined,
            answer,
            selectedIndex,
            confidence,
            thinking,
            citations: citationsList,
            action: submitAction
          });
        } catch (err) {
          if (submitAction !== "hint" && epochAtSubmit === withdrawEpoch && !runtime.dockDrafts.has(draftKey)) {
            const curChat = runtime.storeReady && runtime.store() ? runtime.store().getChat(chatId) : null;
            if (
              curChat &&
              curChat.pending &&
              (curChat.pending.toolCallId || null) === pendingToolCallId &&
              !runtime.canWithdrawChat(curChat)
            ) {
              runtime.dockDrafts.set(draftKey, {
                  ...draft,
                answer: rawAnswer,
                selectedIndex: rawSelectedIndex,
                confidence: rawConfidence,
                thinking,
                citations: citationsList.slice(),
                error: ""
              });
            }
          }
          throw err;
        }
        return;
    };

    runtime.actions["request-hint"] = runtime.actions["submit-answer"];

    runtime.actions["from-zero"] = runtime.actions["submit-answer"];

    runtime.actions["dont-know"] = runtime.actions["submit-answer"];

    runtime.actions["withdraw-answer"] = async (target, e, action) => {
        const st = window.APP && window.APP.state ? window.APP.state() : {};
        const chatId = target.getAttribute("data-lh-chat-id") || runtime.getActiveChatForCurrentView(st);
        const msgId = target.getAttribute("data-lh-msg-id") || "";
        if (!chatId || !runtime.agent() || typeof runtime.agent().withdrawAnswer !== "function") return;
        withdrawEpoch++;
        const res = await runtime.agent().withdrawAnswer(chatId, msgId ? { messageId: msgId } : undefined);
        const restoredChat = (res && res.chat) || (runtime.storeReady && runtime.store() ? runtime.store().getChat(chatId) : null);
        const wa = (res && res.withdrawnAnswer) || {};
        const snap = runtime.lastSubmittedDraftByChat.get(chatId) || null;
        runtime.lastSubmittedDraftByChat.delete(chatId);
        const restoredPending = (res && res.pending) || (restoredChat && restoredChat.pending) || null;
        const restoredToolCallId = (restoredPending && restoredPending.toolCallId) || wa.toolCallId || null;
        const snapMatches = Boolean(
          snap &&
            ((snap.toolCallId && restoredToolCallId && snap.toolCallId === restoredToolCallId) ||
              (!snap.toolCallId && !restoredToolCallId) ||
              wa.action === "dont_know" ||
              wa.action === "from_zero")
        );
        const isZeroedAction = wa.action === "dont_know" || wa.action === "from_zero";
        const restoredDraft = {
          confidenceTouched: snapMatches ? snap.confidenceTouched : wa.confidence != null,
          answer:
            wa.answer != null && String(wa.answer) !== ""
              ? String(wa.answer)
              : snapMatches && snap.answer != null
              ? String(snap.answer)
              : "",
          selectedIndex:
            wa.selectedIndex != null && Number.isFinite(Number(wa.selectedIndex))
              ? Number(wa.selectedIndex)
              : snapMatches && snap.selectedIndex != null && Number.isFinite(Number(snap.selectedIndex))
              ? Number(snap.selectedIndex)
              : null,
          confidence:
            isZeroedAction && snapMatches && snap.confidence != null && Number.isFinite(Number(snap.confidence))
              ? Number(snap.confidence)
              : wa.confidence != null && Number.isFinite(Number(wa.confidence))
              ? Number(wa.confidence)
              : snapMatches && snap.confidence != null && Number.isFinite(Number(snap.confidence))
              ? Number(snap.confidence)
              : 50,
          thinking:
            wa.thinking != null && String(wa.thinking) !== ""
              ? String(wa.thinking)
              : snapMatches && snap.thinking != null
              ? String(snap.thinking)
              : "",
          citations:
            Array.isArray(wa.citations) && wa.citations.length > 0
              ? wa.citations.slice()
              : snapMatches && Array.isArray(snap.citations)
              ? snap.citations.slice()
              : [],
          error: ""
        };
        if (restoredChat && restoredChat.pending) {
          runtime.dockDrafts.set(getDraftKey(restoredChat), restoredDraft);
        }
        runtime.dockCollapsedByChat.set(chatId, { key: getDraftKey(restoredChat), collapsed: false });
        runtime.refreshIfHarnessView();
        const ansEl = document.getElementById("lhDockAnswer");
        if (ansEl && !ansEl.disabled) {
          if (typeof ansEl.focus === "function") ansEl.focus();
          const len = (ansEl.value || "").length;
          if (typeof ansEl.setSelectionRange === "function") {
            ansEl.setSelectionRange(len, len);
          }
        }
        return;
    };

    function handleDockKey(e, mod) {
      if (e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && !e.repeat && !e.isComposing && e.key.toLowerCase() === "d" && !runtime.modalOpen && !runtime.shortcutsOpen && !runtime.mapZoomOpen && !runtime.sideOpen) {
        const button = document.querySelector('[data-lh-action="toggle-sketch"]');
        if (button && !button.disabled) { e.preventDefault(); button.click(); return true; }
      }
      // Leave keyboard activation, focus movement and resizing to the sketchpad.
      if (e.target?.name === "lhConfidenceStop" || e.target?.closest?.(".lh-sketch-root, .lh-sketch-drawer-bar")) return false;
        // Dock keyboard walk (MCQ / TF + Idk row + Confidence slider + Tab to think box)
        const dock = document.querySelector(".lh-dock");
        if (dock && !dock.classList.contains("is-collapsed") && e.target && dock.contains(e.target)) {
          const rows = Array.from(dock.querySelectorAll(".lh-mcq-option, .lh-mcq-idk-row"));
          if (rows.length > 0 && (e.key === "ArrowDown" || e.key === "ArrowUp") && !runtime.isTypingTarget(e.target)) {
            e.preventDefault();
            let curIdx = rows.findIndex((r) => r === e.target || r.contains(e.target) || r.classList.contains("is-walked"));
            if (curIdx === -1) curIdx = e.key === "ArrowDown" ? 0 : rows.length - 1;
            else curIdx = Math.max(0, Math.min(rows.length - 1, curIdx + (e.key === "ArrowDown" ? 1 : -1)));
            rows.forEach((r, idx) => r.classList.toggle("is-walked", idx === curIdx));
            const targetRow = rows[curIdx];
            const focusEl = targetRow.matches("button")
              ? targetRow
              : targetRow.querySelector("input[type='radio']") || targetRow;
            if (focusEl && !focusEl.disabled && typeof focusEl.focus === "function") focusEl.focus();
            return true;
          }
          if (rows.length > 0 && e.key === " " && !runtime.isTypingTarget(e.target)) {
            const walkedRow =
              rows.find((r) => r === e.target || r.contains(e.target)) ||
              rows.find((r) => r.classList.contains("is-walked"));
            if (walkedRow) {
              e.preventDefault();
              const radio = walkedRow.querySelector("input[type='radio']");
              if (radio && !radio.disabled) radio.click();
              else if (walkedRow.matches("button") && !walkedRow.disabled) walkedRow.click();
              return true;
            }
          }
          if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !runtime.isTypingTarget(e.target)) {
            const slider = document.getElementById("lhDockConfidence");
            if (slider && !slider.disabled) {
              e.preventDefault();
              const step = e.key === "ArrowRight" ? 10 : -10;
              const nextVal = Math.max(0, Math.min(100, Number(slider.value || 50) + step));
              slider.value = String(nextVal);
              const key = dock.getAttribute("data-lh-draft-key");
              const d = runtime.dockDrafts.get(key) || { answer: "", selectedIndex: null, confidence: 50, thinking: "", citations: [], error: "" };
              d.confidence = nextVal;
              runtime.dockDrafts.set(key, d);
              const lbl = document.getElementById("lhDockConfLabel");
              if (lbl) lbl.innerHTML = `${nextVal}% · ${runtime.confBandHtml(nextVal)}`;
              return true;
            }
          }
          if (e.key === "Tab" && !e.shiftKey && e.target) {
            const onChoice = e.target.closest && e.target.closest(".lh-mcq-option, .lh-mcq-idk-row");
            if (onChoice) {
              const thinkEl = document.getElementById("lhDockThinking");
              if (thinkEl && !thinkEl.disabled) {
                e.preventDefault();
                thinkEl.focus();
                return true;
              }
            }
          }
        }

        // Plain Enter outside typing fields / interactive elements: expand collapsed dock or advance practice next-problem
        if (
          e.key === "Enter" &&
          !mod &&
          !e.shiftKey &&
          !e.altKey &&
          !e.isComposing &&
          !runtime.modalOpen &&
          !runtime.shortcutsOpen &&
          !runtime.mapZoomOpen &&
          !runtime.isTypingTarget(e.target) &&
          !(e.target && e.target.closest && e.target.closest("#lhSidePanel"))
        ) {
          const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
          const roleAttr = e.target && e.target.getAttribute ? e.target.getAttribute("role") : "";
          if (tag !== "BUTTON" && tag !== "A" && tag !== "SUMMARY" && roleAttr !== "button" && roleAttr !== "treeitem") {
            const collapsedDockBtn = document.querySelector('.lh-dock.is-collapsed [data-lh-action="toggle-dock-collapse"]');
            if (collapsedDockBtn) {
              e.preventDefault();
              collapsedDockBtn.click();
              return true;
            }
            const nextProbBtn = document.querySelector('[data-lh-action="next-problem"]');
            if (nextProbBtn && !nextProbBtn.disabled) {
              e.preventDefault();
              nextProbBtn.click();
              return true;
            }
          }
        }
    }

    Object.assign(runtime, {
      isReadingCheck, isDockCollapsed, syncSketch, handleDockKey, pruneDockDraftsForChat, getDraftKey, renderCitationsChipsHtml, renderDock
    });
  };
})();

/* LearnHarness UI — modals. Installed by the UI facade after all scripts load. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  const modules = LH.uiModules = LH.uiModules || {};
  modules.modals = function (runtime) {
    // Modal & Settings draft state (F01)
    runtime.modalOpen = false;
    let modalTab = "api"; // "api" | "prompts" | "data"
    let apiSubtab = "connection"; // "connection" | "appearance" | "shortcuts"
    let modalOpener = null;
    runtime.modalStatusMsg = null; // { kind: "ok" | "err" | "warn", text: string }
    let fetchedModels = [];
    const settingsDrafts = new Map(); // profileId -> draft fields
    let settingsContextBudgetDraft = null;


    runtime.shortcutsOpen = false;
    let shortcutsOpener = null;
    runtime.mapZoomOpen = false;
    let mapZoomChatId = null;
    let mapZoomOpener = null;

    runtime.themeImportTextDraft = "";

    function captureFocusDescriptor(container) {
      const ae = document.activeElement;
      if (!ae || !container || !container.contains(ae)) return null;
      if (ae.id) return { id: ae.id };
      const action = ae.getAttribute("data-lh-action");
      if (action) {
        return {
          action,
          tab: ae.getAttribute("data-lh-tab"),
          profileId: ae.getAttribute("data-lh-profile-id"),
          role: ae.getAttribute("data-lh-role"),
          nodeId: ae.getAttribute("data-lh-node-id"),
          candId: ae.getAttribute("data-lh-cand-id")
        };
      }
      return null;
    }

    function restoreFocusDescriptor(container, desc, fallbackSelector) {
      if (!container) return;
      let target = null;
      if (desc) {
        if (desc.id) {
          target = document.getElementById(desc.id);
        }
        if (!target && desc.action) {
          let sel = `[data-lh-action="${runtime.cssAttrEscape(desc.action)}"]`;
          if (desc.tab) sel += `[data-lh-tab="${runtime.cssAttrEscape(desc.tab)}"]`;
          if (desc.profileId) sel += `[data-lh-profile-id="${runtime.cssAttrEscape(desc.profileId)}"]`;
          if (desc.role) sel += `[data-lh-role="${runtime.cssAttrEscape(desc.role)}"]`;
          if (desc.nodeId) sel += `[data-lh-node-id="${runtime.cssAttrEscape(desc.nodeId)}"]`;
          if (desc.candId) sel += `[data-lh-cand-id="${runtime.cssAttrEscape(desc.candId)}"]`;
          target = container.querySelector(sel);
        }
      }
      if (target && target.disabled) {
        target = null;
      }
      if (!target && fallbackSelector) {
        const fb = container.querySelector(fallbackSelector);
        if (fb && !fb.disabled) target = fb;
      }
      if (target && !target.disabled && typeof target.focus === "function") {
        try {
          target.focus();
        } catch (_) {
          /* ignore */
        }
      }
    }


    function readMetaTagContent(name) {
      try {
        if (typeof document !== "undefined" && document && typeof document.querySelector === "function") {
          const el = document.querySelector('meta[name="' + name + '"]');
          return el && typeof el.getAttribute === "function" ? el.getAttribute("content") || "" : "";
        }
      } catch (_) {
        /* ignore */
      }
      return "";
    }

    function normalizeNetworkInfoPayload(raw) {
      if (!raw || typeof raw !== "object") return null;
      const rawLan = Array.isArray(raw.lanUrls)
        ? raw.lanUrls
        : Array.isArray(raw.lan_urls)
        ? raw.lan_urls
        : [];
      const seen = new Set();
      const lanUrls = [];
      const pushUrl = (val) => {
        const s = typeof val === "string" ? val.trim() : "";
        if (s && /^https?:\/\//i.test(s) && !seen.has(s)) {
          seen.add(s);
          lanUrls.push(s);
        }
      };
      pushUrl(raw.primaryLanUrl);
      for (const u of rawLan) pushUrl(u);
      const localUrlRaw = typeof raw.localUrl === "string" ? raw.localUrl : typeof raw.local_url === "string" ? raw.local_url : "";
      const localUrl = /^https?:\/\//i.test(localUrlRaw.trim()) ? localUrlRaw.trim() : "";
      const mdnsUrlRaw = typeof raw.mdnsUrl === "string" ? raw.mdnsUrl : "";
      const mdnsUrl = /^https?:\/\//i.test(mdnsUrlRaw.trim()) ? mdnsUrlRaw.trim() : "";
      const mode = typeof raw.mode === "string" ? raw.mode.trim() : "";
      const port = Number.isFinite(Number(raw.port)) ? Number(raw.port) : null;
      if (!lanUrls.length && !localUrl && !mode) return null;
      return { mode, port, lanUrls, primaryLanUrl: lanUrls[0] || "", localUrl, mdnsUrl };
    }

    function loadNetworkInfoIfNeeded(force) {
      if (runtime.networkInfoState.loading) return;
      if (runtime.networkInfoState.loaded && !force) return;
      if (typeof location === "undefined" || !location || (location.protocol !== "http:" && location.protocol !== "https:")) {
        return;
      }
      const s = runtime.store();
      if (!runtime.storeReady || !s || typeof s.isProxyMode !== "function" || !s.isProxyMode()) return;

      const fetcher =
        typeof s.fetchNetworkInfo === "function"
          ? () => Promise.resolve(s.fetchNetworkInfo())
          : typeof fetch === "function"
          ? () => {
              const headers = {};
              const tok = readMetaTagContent("lh-local-token");
              if (tok) headers["X-LH-Token"] = tok;
              return fetch("/api/network-info", { method: "GET", headers, credentials: "same-origin" }).then((res) =>
                res && res.ok ? res.json() : null
              );
            }
          : null;
      if (!fetcher) return;

      runtime.networkInfoState.loading = true;
      Promise.resolve()
        .then(() => fetcher())
        .then((data) => {
          runtime.networkInfoState.data = normalizeNetworkInfoPayload(data);
          runtime.networkInfoState.loaded = true;
          runtime.networkInfoState.loading = false;
          if (runtime.modalOpen && modalTab === "api" && apiSubtab === "connection") {
            renderSettingsModal();
          }
        })
        .catch(() => {
          runtime.networkInfoState.data = null;
          runtime.networkInfoState.loaded = true;
          runtime.networkInfoState.loading = false;
        });
    }


    /* ==========================================================================
     * Component A: Header Control
     * ======================================================================== */

    function renderHeaderButtonInner() {
      let dotClass = "warn";
      let tip = ["正在初始化…", "Initializing the AI connection…"];
      if (runtime.storeInitError) {
        dotClass = "warn";
        tip = ["存储初始化失败：" + runtime.storeInitError, "Storage could not be initialized. Open settings to retry."];
      } else if (runtime.storeReady && runtime.store()) {
        const r = runtime.store().isReady();
        dotClass = r.ok ? "ready" : "warn";
        tip = runtime.readinessLabels(r);
      }
      const hasThemes = Boolean(runtime.themes());
      const sidebarBtn = `<button type="button" class="lh-status-btn lh-hdr-compact" data-lh-action="toggle-focus-sidebar" ${runtime.labelAttr("title", "折叠/展开侧栏 (Ctrl+B)", "Toggle sidebar (Ctrl+B)")} ${runtime.labelAttr("aria-label", "折叠或展开侧栏", "Toggle sidebar")} aria-pressed="${runtime.sidebarCollapsed ? "true" : "false"}">${runtime.svgIcon("sidebar", 14)}</button>`;
      const themeBtn = hasThemes
        ? `<button type="button" class="lh-status-btn lh-hdr-compact lh-hdr-appearance" data-lh-action="open-appearance" ${runtime.labelAttr("title", "主题与排版 (Ctrl+K)", "Appearance (Ctrl+K)")} ${runtime.labelAttr("aria-label", "主题与排版", "Appearance")}><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 2a6 6 0 0 1 0 12V2z" fill="currentColor" stroke="none"/></svg></button>`
        : "";
      const helpBtn = `<button type="button" class="lh-status-btn lh-hdr-compact lh-hdr-shortcuts" data-lh-action="open-shortcuts" ${runtime.labelAttr("title", "键盘快捷键 (?)", "Keyboard shortcuts (?)")} ${runtime.labelAttr("aria-label", "键盘快捷键", "Keyboard shortcuts")}>?</button>`;
      return `
        ${sidebarBtn}
        <button type="button" class="lh-status-btn lh-hdr-settings" id="lhHeaderSettingsBtn" data-lh-action="open-settings" ${runtime.labelAttr("title", ...tip)} ${runtime.labelAttr("aria-label", "AI 设置", "AI settings")}>
          <span class="lh-dot ${dotClass}" aria-hidden="true"></span>
          <span class="lh-hdr-settings-label">${runtime.bi("AI 设置", "AI Settings")}</span>
        </button>
        ${themeBtn}
        ${helpBtn}
      `;
    }

    function headerControls() {
      runtime.ensureStoreIfNeeded();
      return renderHeaderButtonInner();
    }

    function updateHeaderButtonDom() {
      const slot = document.getElementById("lhHeaderSlot");
      if (!slot) return;
      slot.innerHTML = renderHeaderButtonInner();
    }

    /* ==========================================================================
     * Component B: Settings Modal (API / System Prompts / Data)
     * ======================================================================== */

    function ensureModalRoot() {
      let backdrop = document.getElementById("lhModalBackdrop");
      if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.id = "lhModalBackdrop";
        backdrop.className = "lh-modal-backdrop";
        backdrop.setAttribute("role", "dialog");
        backdrop.setAttribute("aria-modal", "true");
        backdrop.setAttribute("aria-labelledby", "lhModalTitle");
        document.body.appendChild(backdrop);
      }
      return backdrop;
    }

    function openSettingsModal(opener, opts) {
      const o = opts && typeof opts === "object" ? opts : {};
      if (!runtime.modalOpen) modalOpener = opener || document.activeElement;
      runtime.modalOpen = true;
      modalTab = o.tab || "api";
      apiSubtab = o.subtab || "connection";
      runtime.modalStatusMsg = null;
      settingsDrafts.clear();
      settingsContextBudgetDraft = null;
      runtime.syncMobileScrollLock();
      const needStore = !runtime.storeReady;
      renderSettingsModal();
      if (runtime.storeReady) {
        loadNetworkInfoIfNeeded(false);
      }
      const backdrop = ensureModalRoot();
      const focusTarget = backdrop.querySelector(".lh-modal-tab.active");
      if (focusTarget && typeof focusTarget.focus === "function") {
        focusTarget.focus();
      }
      if (needStore) {
        runtime.ensureStore()
          .then(() => {
            loadNetworkInfoIfNeeded(false);
            if (runtime.modalOpen) renderSettingsModal();
          })
          .catch(() => {
            if (runtime.modalOpen) renderSettingsModal();
          });
      }
    }

    function closeSettingsModal() {
      runtime.modalOpen = false;
      settingsDrafts.clear();
      settingsContextBudgetDraft = null;
      runtime.syncMobileScrollLock();
      const backdrop = document.getElementById("lhModalBackdrop");
      if (backdrop) backdrop.classList.remove("open");
      if (modalOpener && typeof modalOpener.focus === "function") {
        try {
          const target = modalOpener.isConnected ? modalOpener :
            document.getElementById(modalOpener.id) || document.querySelector(`[data-lh-action="${runtime.cssAttrEscape(modalOpener.getAttribute("data-lh-action") || "open-settings")}"]`);
          target?.focus();
        } catch (_) {
          /* ignore */
        }
      }
      modalOpener = null;
    }

    const slotRoles = ["strong", "cheap", "vision"];
    const slotRoleMeta = {
      strong: ["主讲推演 (strong)", "Primary / Strong"],
      cheap: ["辅助整理 (cheap)", "Aux / Cheap"],
      vision: ["识图手写 (vision)", "Vision / Sketch"]
    };
    const protocols = ["auto", "openai-chat", "anthropic-messages", "openai-responses", "gemini-native"];

    function slotProfileId(slot) {
      if (typeof slot === "string") return slot;
      return slot && typeof slot.profileId === "string" ? slot.profileId : "";
    }

    function slotModelOverride(slot) {
      return slot && typeof slot === "object" && typeof slot.model === "string" ? slot.model : "";
    }

    function slotThinkingEffortOverride(slot) {
      return runtime.store()?.normalizeSlotThinkingEffort?.(slot?.thinkingEffort) ?? "";
    }

    function slotFallbackLabels(active, settings, role, slot, model, effort) {
      const globalSlot = settings.modelSlots?.[role];
      const ownRoute = slotProfileId(slot) || slotModelOverride(slot);
      const profileId = slotProfileId(ownRoute ? slot : globalSlot);
      const target = settings.profiles.find(p => p.id === profileId);
      const useActive = !target || target.id === active.id;
      const fallbackModel = (!ownRoute && (!profileId || target) && slotModelOverride(globalSlot)) ||
        (useActive ? model : target.model);
      const globalEffort = ownRoute ? "" : slotThinkingEffortOverride(globalSlot);
      const fallbackEffort = globalEffort === "default" ? "" : globalEffort ||
        (useActive ? effort : target.thinkingEffort);
      return {
        modelPlaceholder: fallbackModel ? `留空使用 ${fallbackModel}` : "留空使用配置的模型",
        effortLabel: `思考强度：继承配置（${fallbackEffort || "模型默认"}）`
      };
    }

    function refreshSlotFallbackHints() {
      const store = runtime.store();
      const active = store?.getActiveProfile();
      const draft = active && settingsDrafts.get(active.id);
      if (!draft) return;
      const settings = store.getSettings();
      for (const role of slotRoles) {
        const labels = slotFallbackLabels(active, settings, role, draft.modelSlots[role], draft.model, draft.thinkingEffort);
        const modelInput = document.getElementById(`lhSetSlotModel-${role}`);
        const inheritOption = document.getElementById(`lhSetSlotEffort-${role}`)?.querySelector('option[value=""]');
        if (modelInput) modelInput.placeholder = labels.modelPlaceholder;
        if (inheritOption) inheritOption.textContent = labels.effortLabel;
      }
    }

    function readRoutingFields(active) {
      const prior = settingsDrafts.get(active.id)?.modelSlots || active.modelSlots || {};
      const modelSlots = {};
      for (const role of slotRoles) {
        const profEl = document.getElementById(`lhSetSlot-${role}`);
        const modEl = document.getElementById(`lhSetSlotModel-${role}`);
        const effEl = document.getElementById(`lhSetSlotEffort-${role}`);
        const profileId = profEl ? String(profEl.value || "").trim() : slotProfileId(prior[role]);
        const model = modEl ? String(modEl.value || "").trim() : slotModelOverride(prior[role]);
        const thinkingEffort = slotThinkingEffortOverride(effEl ? { thinkingEffort: effEl.value } : prior[role]);
        modelSlots[role] = model || thinkingEffort ? {
          ...(profileId ? { profileId } : {}),
          ...(model ? { model } : {}),
          ...(thinkingEffort ? { thinkingEffort } : {})
        } : profileId || null;
      }
      return { protocol: document.getElementById("lhSetProtocol")?.value || active.protocol || "auto", modelSlots };
    }

    function syncSettingsDraftFromDom() {
      if (!runtime.storeReady || !runtime.store()) return;
      const baseEl = document.getElementById("lhSetBaseUrl");
      if (!baseEl) return;
      const active = runtime.store().getActiveProfile();
      if (!active) return;
      const val = (id) => {
        const el = document.getElementById(id);
        return el ? el.value : "";
      };
      const checked = (id) => {
        const el = document.getElementById(id);
        return Boolean(el && el.checked);
      };
      settingsDrafts.set(active.id, {
        ...readRoutingFields(active),
        presetId: val("lhSetPreset") || active.presetId || "custom",
        name: val("lhSetName"),
        baseUrl: val("lhSetBaseUrl"),
        model: val("lhSetModel"),
        keyless: checked("lhSetKeyless"),
        apiKeyInput: val("lhSetApiKey"),
        rememberKey: checked("lhSetRememberKey"),
        rawEndpoint: checked("lhSetRawEndpoint"),
        toolMode: val("lhSetToolMode") || "auto",
        thinkingEffort: val("lhSetThinkingEffort") || "",
        temperature: val("lhSetTemp"),
        maxTokens: val("lhSetMaxTokens"),
        extraHeadersText: val("lhSetExtraHeaders")
      });
      const budgetStr = val("lhSetContextBudget");
      if (budgetStr !== "") settingsContextBudgetDraft = budgetStr;
    }

    function renderSettingsModal() {
      const backdrop = ensureModalRoot();
      backdrop.classList.toggle("open", runtime.modalOpen);
      if (!runtime.modalOpen) return;

      const hadFocusInside = backdrop.contains(document.activeElement);
      const focusDesc = hadFocusInside ? captureFocusDescriptor(backdrop) : null;

      let bodyHtml = "";
      if (!runtime.storeReady) {
        bodyHtml = runtime.renderStoreInitBanner("正在加载设置…", "Loading settings…");
      } else if (modalTab === "api") {
        bodyHtml = renderSettingsApiTab();
      } else if (modalTab === "prompts") {
        bodyHtml = renderSettingsPromptsTab();
      } else {
        bodyHtml = renderSettingsDataTab();
      }

      const alertHtml = runtime.modalStatusMsg
        ? `<div class="lh-alert ${runtime.esc(runtime.modalStatusMsg.kind)}" role="status">${runtime.esc(runtime.modalStatusMsg.text)}</div>`
        : "";

      const activeTabId =
        modalTab === "api" ? "lhTabApi" : modalTab === "prompts" ? "lhTabPrompts" : "lhTabData";

      backdrop.innerHTML = `
        <div class="lh-modal">
          <div class="lh-modal-head">
            <div class="lh-modal-head-top">
              <h3 id="lhModalTitle" class="lh-modal-title">${runtime.bi("AI 导师设置", "AI Tutor Settings")}</h3>
              <button type="button" class="lh-btn lh-modal-close-btn" data-lh-action="close-settings" ${runtime.labelAttr("aria-label", "关闭设置", "Close settings")}>✕</button>
            </div>
            <div class="lh-modal-tabs" role="tablist" aria-labelledby="lhModalTitle">
              <button type="button" id="lhTabApi" class="lh-modal-tab ${modalTab === "api" ? "active" : ""}" role="tab" tabindex="${modalTab === "api" ? 0 : -1}" aria-selected="${modalTab === "api" ? "true" : "false"}" aria-controls="lhModalBody" data-lh-action="modal-tab" data-lh-tab="api">${runtime.bi("接口配置", "API")}</button>
              <button type="button" id="lhTabPrompts" class="lh-modal-tab ${modalTab === "prompts" ? "active" : ""}" role="tab" tabindex="${modalTab === "prompts" ? 0 : -1}" aria-selected="${modalTab === "prompts" ? "true" : "false"}" aria-controls="lhModalBody" data-lh-action="modal-tab" data-lh-tab="prompts">${runtime.bi("系统提示词", "Prompts")}</button>
              <button type="button" id="lhTabData" class="lh-modal-tab ${modalTab === "data" ? "active" : ""}" role="tab" tabindex="${modalTab === "data" ? 0 : -1}" aria-selected="${modalTab === "data" ? "true" : "false"}" aria-controls="lhModalBody" data-lh-action="modal-tab" data-lh-tab="data">${runtime.bi("数据", "Data")}</button>
            </div>
          </div>
          <div class="lh-modal-body" id="lhModalBody" role="tabpanel" aria-labelledby="${activeTabId}">
            ${alertHtml}
            ${bodyHtml}
          </div>
        </div>
      `;

      if (hadFocusInside || document.activeElement === document.body) {
        restoreFocusDescriptor(backdrop, focusDesc, ".lh-modal-tab.active");
      }
    }

    const DEFAULT_THEME_COLOR_KEYS = [
      "background",
      "surface",
      "border",
      "text",
      "textMuted",
      "accent",
      "bold",
      "italic",
      "code",
      "error",
      "success",
      "warning"
    ];

    const THEME_COLOR_LABELS = {
      background: ["页面底色", "Background"],
      surface: ["卡片表面", "Surface"],
      border: ["边界细线", "Border"],
      text: ["主正文色", "Text"],
      textMuted: ["次要说明", "Muted Text"],
      accent: ["强调主题色", "Accent"],
      bold: ["加粗重点", "Bold"],
      italic: ["斜体强调", "Italic"],
      code: ["代码字色", "Code"],
      error: ["错误警示", "Error"],
      success: ["成功通过", "Success"],
      warning: ["提示警告", "Warning"]
    };

    function renderShortcutsTableHtml() {
      const rows = [
        ["Ctrl/Cmd + B", "折叠/展开课程导航栏（专注模式）", "Toggle sidebar (Focus mode)"],
        ["Ctrl/Cmd + K", "打开主题与外观面板", "Open Appearance & Themes"],
        ["Ctrl/Cmd + ,", "打开 AI 导师设置", "Open AI Tutor Settings"],
        ["Ctrl/Cmd + F", "会话内查找 / 图谱节点搜索", "In-session find / Graph search"],
        ["Ctrl + Shift + D", "展开或收起手写草稿板", "Toggle handwriting sketchpad"],
        ["Ctrl/Cmd + Wheel · Space + Drag", "缩放手写内容、平移画布，按 Esc 退出放大书写", "Zoom and pan the sketchpad. Press Esc to return."],
        ["Alt + M", "打开或关闭数学符号输入器", "Toggle Math & LaTeX Pad"],
        ["?", "打开或关闭快捷键速查表", "Toggle shortcuts cheat sheet"],
        ["↑ / ↓", "在选择题与「不知道」行间走查", "Walk MCQ options & I don't know"],
        ["Space", "选中当前走查的选项", "Select walked option"],
        ["← / →", "按 10% 调节把握度滑块", "Adjust confidence slider by 10%"],
        ["Tab", "从选项快速跳到思考框", "Jump from choices to think box"],
        ["Ctrl/Cmd + Enter", "提交作答或发送追问", "Submit answer or send follow-up"],
        ["Enter", "展开折叠的作答坞 / 练习下一题", "Expand collapsed dock / Next problem"],
        ["Esc", "关闭弹窗、查找栏或旁路面板", "Close modal, find bar or side panel"]
      ];
      return `
        <table class="lh-shortcuts-table">
          <thead>
            <tr>
              <th>${runtime.bi("快捷键", "Shortcut")}</th>
              <th>${runtime.bi("功能说明", "Action")}</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                ([kbd, zh, en]) => `
              <tr>
                <td><kbd class="lh-kbd">${runtime.esc(kbd)}</kbd></td>
                <td>${runtime.bi(zh, en)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      `;
    }

    function renderAppearanceLayoutCardHtml() {
      return `
        <div class="lh-prompt-card">
          <h4 style="font-size:14.5px;margin-bottom:8px;">${runtime.bi("工作台布局", "Workbench Layout")}</h4>
          <label class="lh-check-row" for="lhWbRailCollapsedToggle" style="margin:0;cursor:pointer;">
            <input id="lhWbRailCollapsedToggle" type="checkbox" data-lh-action="toggle-wb-rail" ${runtime.wbRailCollapsed ? "checked" : ""} />
            <span>${runtime.bi("默认收起推演侧栏（会话与导图）", "Collapse derivation sidebar (Sessions & Map)")}</span>
          </label>
        </div>
      `;
    }

    function renderAppearancePanel() {
      const t = runtime.themes();
      if (!t) {
        const isDark = typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark";
        return `
          <div class="lh-prompt-card">
            <h4>${runtime.bi("主题与排版外观", "Appearance & Typography")}</h4>
            <p class="lh-hint-text" style="margin:6px 0 10px;">
              ${runtime.bi("12 色主题引擎（themes.js）尚未加载，当前可使用基础深浅色切换。", "12-color theme engine (themes.js) is not loaded; basic light/dark toggle is available.")}
            </p>
            <button type="button" class="lh-btn" data-lh-action="toggle-basic-theme">
              ${isDark ? runtime.bi("切换为浅色模式", "Switch to Light Mode") : runtime.bi("切换为深色模式", "Switch to Dark Mode")}
            </button>
          </div>
          ${renderAppearanceLayoutCardHtml()}
        `;
      }

      const state =
        (typeof t.getAppearance === "function" && t.getAppearance()) ||
        (typeof t.getState === "function" && t.getState()) ||
        {};
      const list = typeof t.listThemes === "function" ? t.listThemes() : [];
      const activeTheme =
        (typeof t.getActiveTheme === "function" && t.getActiveTheme()) ||
        list.find((item) => item && item.id === (state.themeId || state.activeThemeId)) ||
        list[0] ||
        {};
      const activeId = state.themeId || state.activeThemeId || activeTheme.id || "";
      const serifOn = Boolean(
        typeof t.getSerifTitles === "function" ? t.getSerifTitles() : state.serifTitles
      );
      const overrides =
        (typeof t.getOverrides === "function" ? t.getOverrides() : state.overrides) || {};
      const effectiveColors =
        (typeof t.effectiveColors === "function" && t.effectiveColors(activeTheme, state)) ||
        (typeof t.getEffectiveColors === "function" && t.getEffectiveColors()) ||
        Object.assign({}, activeTheme.colors || {}, overrides);
      const colorKeys =
        (Array.isArray(t.THEME_COLOR_KEYS) && t.THEME_COLOR_KEYS) ||
        (Array.isArray(t.COLOR_KEYS) && t.COLOR_KEYS) ||
        DEFAULT_THEME_COLOR_KEYS;

      const presetsHtml = list
        .map((item) => {
          const colors = item.colors || {};
          const isActive = item.id === activeId;
          const isCustom = item.builtin === false || Boolean(item.custom);
          const swatches = [colors.background, colors.surface, colors.accent, colors.text]
            .filter(Boolean)
            .map((c) => `<span class="lh-theme-swatch" style="background:${runtime.esc(c)};"></span>`)
            .join("");
          const title = item.nameZh || item.name || item.nameEn || item.id;
          return `
            <div class="lh-theme-card ${isActive ? "active" : ""}" role="button" tabindex="0" aria-pressed="${isActive}" data-lh-action="select-theme" data-lh-theme-id="${runtime.esc(item.id)}">
              <div class="lh-theme-card-head">
                <span>${runtime.esc(title)}</span>
                <span class="lh-theme-mode-badge">${item.mode === "dark" ? "Dark" : "Light"}</span>
              </div>
              <div class="lh-theme-swatches">${swatches}</div>
              ${
                isCustom
                  ? `<button type="button" class="lh-btn danger lh-theme-del-btn" data-lh-action="delete-custom-theme" data-lh-theme-id="${runtime.esc(item.id)}">${runtime.bi("删除", "Delete")}</button>`
                  : ""
              }
            </div>
          `;
        })
        .join("");

      const colorRowsHtml = colorKeys
        .map((key) => {
          const lbl = THEME_COLOR_LABELS[key] || [key, ""];
          const rawVal = String(overrides[key] || effectiveColors[key] || "#161922");
          const hexVal = /^#[0-9a-fA-F]{6}$/.test(rawVal) ? rawVal : "#161922";
          const isOverridden = Boolean(overrides[key]);
          return `
            <div class="lh-color-row" data-lh-color-row="${runtime.esc(key)}">
              <span class="lh-color-row-label">${runtime.bi(lbl[0], lbl[1])}</span>
              <input type="color" class="lh-color-picker" data-lh-color-key="${runtime.esc(key)}" value="${runtime.esc(hexVal)}" aria-label="${runtime.esc(key)}" />
              <input type="text" class="lh-input lh-color-hex" data-lh-color-hex="${runtime.esc(key)}" value="${runtime.esc(rawVal)}" aria-label="${runtime.esc(key)} hex" />
              <button type="button" class="lh-mini-btn" data-lh-action="reset-theme-color" data-lh-color-key="${runtime.esc(key)}" ${isOverridden ? "" : "disabled"} title="重置该色值">↺</button>
            </div>
          `;
        })
        .join("");

      return `
        <div class="lh-prompt-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <h4 style="font-size:14.5px;">${runtime.bi("精选学术主题预设", "Academic Theme Presets")}</h4>
            <label class="lh-check-row" style="margin:0;cursor:pointer;">
              <input id="lhSerifTitlesToggle" type="checkbox" data-lh-action="toggle-serif-titles" ${serifOn ? "checked" : ""} />
              <span>${runtime.bi("衬线学术标题", "Academic Serif Titles")}</span>
            </label>
          </div>
          <div class="lh-theme-grid">${presetsHtml}</div>
        </div>

        ${renderAppearanceLayoutCardHtml()}

        <div class="lh-prompt-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <h4 style="font-size:14.5px;">${runtime.bi("12 色语义微调覆盖", "12-Color Semantic Overrides")}</h4>
            <button type="button" class="lh-btn" data-lh-action="reset-all-theme-colors">${runtime.bi("重置全部覆盖", "Reset All Overrides")}</button>
          </div>
          <div class="lh-color-grid">${colorRowsHtml}</div>
        </div>

        <div class="lh-prompt-card">
          <h4 style="font-size:14.5px;margin-bottom:8px;">${runtime.bi("主题 JSON 导入与导出", "Import & Export Theme JSON")}</h4>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;">
            <button type="button" class="lh-btn primary" data-lh-action="export-theme-json">${runtime.bi("导出当前主题 JSON", "Export Theme JSON")}</button>
            <label class="lh-btn" style="cursor:pointer;">
              ${runtime.bi("从文件导入主题 JSON", "Import JSON File")}
              <input type="file" id="lhImportThemeFile" accept=".json,application/json" style="display:none;" ${runtime.labelAttr("aria-label", "导入主题 JSON 文件", "Import a theme JSON file")} />
            </label>
          </div>
          <div class="lh-field">
            <label for="lhThemeImportJson">${runtime.bi("或直接粘贴主题 JSON 导入", "Or paste theme JSON to import")}</label>
            <textarea id="lhThemeImportJson" class="lh-textarea lh-code-editor" rows="3" placeholder='{"name":"My Theme","mode":"light","colors":{...}}'>${runtime.esc(runtime.themeImportTextDraft)}</textarea>
            <div style="display:flex;justify-content:flex-end;margin-top:6px;">
              <button type="button" class="lh-btn" data-lh-action="import-theme-json">${runtime.bi("校验并导入主题", "Validate & Import")}</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderSettingsApiTab() {
      const subtabBarHtml = `
        <div class="lh-subtab-bar">
          <button type="button" class="lh-subtab-btn ${apiSubtab === "connection" ? "active" : ""}" data-lh-action="api-subtab" data-lh-subtab="connection">${runtime.bi("接口连接", "Connection")}</button>
          <button type="button" class="lh-subtab-btn ${apiSubtab === "appearance" ? "active" : ""}" data-lh-action="api-subtab" data-lh-subtab="appearance">${runtime.bi("主题外观", "Appearance")}</button>
          <button type="button" class="lh-subtab-btn ${apiSubtab === "shortcuts" ? "active" : ""}" data-lh-action="api-subtab" data-lh-subtab="shortcuts">${runtime.bi("快捷键", "Shortcuts")}</button>
        </div>
      `;

      if (apiSubtab === "appearance") {
        return subtabBarHtml + renderAppearancePanel();
      }
      if (apiSubtab === "shortcuts") {
        return subtabBarHtml + `<div class="lh-prompt-card">${renderShortcutsTableHtml()}</div>`;
      }

      const s = runtime.store();
      const settings = s.getSettings();
      const profiles = settings.profiles || [];
      const active = s.getActiveProfile() || profiles[0];
      const draft = active ? settingsDrafts.get(active.id) : null;

      const ks = active ? s.keyStatus(active.id) : "missing";
      const proxyMode = typeof s.isProxyMode === "function" && s.isProxyMode();
      const health = typeof s.getServerHealth === "function" ? s.getServerHealth() : null;
      const sandbox = (health && health.sandbox) || {};
      const tc = sandbox.toolchains || {};
      const sandboxEnabled = Boolean(sandbox.enabled);
      const hasSavedProxyKey =
        proxyMode && active && (typeof s.hasProxyKey === "function" ? s.hasProxyKey(active.id) : ks === "ok" || ks === "url_changed");
      const savedRemembered =
        active && typeof s.isKeyRemembered === "function" ? Boolean(s.isKeyRemembered(active.id)) : false;
      const isRemembered =
        draft && draft.rememberKey !== undefined ? Boolean(draft.rememberKey) : savedRemembered;
      const presets = s.PRESETS || [];

      const curPresetId = draft ? draft.presetId : active.presetId;
      const curName = draft ? draft.name : active.name || "";
      const curBaseUrl = draft ? draft.baseUrl : active.baseUrl || "";
      const curModel = draft ? draft.model : active.model || "";
      const curKeyless = draft ? Boolean(draft.keyless) : Boolean(active.keyless);
      const curApiKeyInput = draft && typeof draft.apiKeyInput === "string" ? draft.apiKeyInput : "";
      const curRawEndpoint = draft ? Boolean(draft.rawEndpoint) : Boolean(active.rawEndpoint);
      const curToolMode = draft ? draft.toolMode : active.toolMode || "auto";
      const curThinkingEffort = draft && draft.thinkingEffort !== undefined ? draft.thinkingEffort : (active.thinkingEffort || "");
      const curTemp = draft && draft.temperature !== "" ? draft.temperature : active.temperature ?? 0.4;
      const curMaxTokens = draft && draft.maxTokens !== "" ? draft.maxTokens : active.maxTokens ?? 4096;
      const curBudget =
        settingsContextBudgetDraft != null && settingsContextBudgetDraft !== ""
          ? settingsContextBudgetDraft
          : settings.contextBudget ?? 16000;
      const headersJson =
        draft && typeof draft.extraHeadersText === "string"
          ? draft.extraHeadersText
          : JSON.stringify(active.extraHeaders || {}, null, 2);

      const profileChips = profiles
        .map(
          (p) => `
        <button type="button" class="lh-profile-chip ${active && p.id === active.id ? "active" : ""}" data-lh-action="select-profile" data-lh-profile-id="${runtime.esc(p.id)}">
          ${runtime.esc(p.name || p.model || "未命名配置")}
        </button>`
        )
        .join("");

      const protocol = draft?.protocol || active.protocol || "auto";
      const slotPickers = slotRoles.map(role => {
        const curSlot = (draft?.modelSlots || active.modelSlots)?.[role];
        const selectedProf = slotProfileId(curSlot);
        const curSlotModel = slotModelOverride(curSlot);
        const curSlotEffort = slotThinkingEffortOverride(curSlot);
        const labels = slotFallbackLabels(active, settings, role, curSlot, curModel, curThinkingEffort);
        const meta = slotRoleMeta[role] || [role, role];
        const slotQuickSelect = fetchedModels.length
          ? `<select class="lh-select" id="lhSetSlotModelSelect-${role}" data-lh-slot-model-select="${role}" style="margin-top:4px;" ${runtime.labelAttr("aria-label", meta[0] + "快速选择模型", meta[1] + " model selection")}>
               ${runtime.localizedOption("", `从已拉取的 ${fetchedModels.length} 个模型中选用…`, `Choose from ${fetchedModels.length} fetched models…`)}
               ${fetchedModels.map((m) => `<option value="${runtime.esc(m)}" ${m === curSlotModel ? "selected" : ""}>${runtime.esc(m)}</option>`).join("")}
             </select>`
          : "";
        return `<div class="lh-field" style="padding:10px;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-tertiary);">
          <label for="lhSetSlotModel-${role}" style="font-weight:600;">${runtime.bi(meta[0], meta[1])}</label>
          <input id="lhSetSlotModel-${role}" class="lh-input" type="text" list="lhModelList" value="${runtime.esc(curSlotModel)}" placeholder="${runtime.esc(labels.modelPlaceholder)}" />
          ${slotQuickSelect}
          <select class="lh-select" id="lhSetSlotEffort-${role}" style="margin-top:4px;" ${runtime.labelAttr("aria-label", meta[0] + "思考强度", meta[1] + " reasoning effort")}>
            <option value="" ${curSlotEffort === "" ? "selected" : ""}>${runtime.esc(labels.effortLabel)}</option>
            <option value="default" ${curSlotEffort === "default" ? "selected" : ""} data-lh-option-zh="思考强度：模型默认" data-lh-option-en="Reasoning: Model default">${runtime.labelText("思考强度：模型默认", "Reasoning: Model default")}</option>
            ${runtime.localizedOption("none", "思考强度：关闭 (none)", "Reasoning: Off", curSlotEffort === "none")}
            ${runtime.localizedOption("minimal", "思考强度：极简 (minimal)", "Reasoning: Minimal", curSlotEffort === "minimal")}
            ${runtime.localizedOption("low", "思考强度：低 (low)", "Reasoning: Low", curSlotEffort === "low")}
            ${runtime.localizedOption("medium", "思考强度：中 (medium)", "Reasoning: Medium", curSlotEffort === "medium")}
            ${runtime.localizedOption("high", "思考强度：高 (high)", "Reasoning: High", curSlotEffort === "high")}
            ${runtime.localizedOption("xhigh", "思考强度：超高 (xhigh)", "Reasoning: Extra high", curSlotEffort === "xhigh")}
          </select>
          <select class="lh-select" id="lhSetSlot-${role}" style="margin-top:4px;" ${runtime.labelAttr("aria-label", meta[0] + "来源配置", meta[1] + " source profile")}>
            ${runtime.localizedOption("", "配置：自动选择", "Profile: Automatic")}
            ${profiles.map(p => `<option value="${runtime.esc(p.id)}" ${selectedProf === p.id ? "selected" : ""}>${runtime.esc(`配置：${p.name || p.model || p.id}`)}</option>`).join("")}
          </select>
        </div>`;
      }).join("");
      const presetOpts = presets
        .map(
          (pr) => `<option value="${runtime.esc(pr.id)}" ${curPresetId === pr.id ? "selected" : ""}>${runtime.esc(pr.nameZh)} (${runtime.esc(pr.nameEn)})</option>`
        )
        .join("");

      const modelDatalist = fetchedModels.map((m) => `<option value="${runtime.esc(m)}"></option>`).join("");
      const modelPickerHtml = fetchedModels.length
        ? `<select id="lhSetModelSelect" class="lh-select" style="margin-top:6px;" ${runtime.labelAttr("aria-label", "从已拉取的模型中选择", "Select a fetched model")}>
             <option value="">${runtime.esc(`已拉取 ${fetchedModels.length} 个模型 — 点此直接选用`)}</option>
             ${fetchedModels.map((m) => `<option value="${runtime.esc(m)}" ${m === curModel ? "selected" : ""}>${runtime.esc(m)}</option>`).join("")}
           </select>`
        : "";

      const urlChangedBanner =
        ks === "url_changed"
          ? `<div class="lh-alert warn">
               ${runtime.bi("接口地址已变更，为防止密钥泄漏，已暂停自动发送旧密钥。", "Base URL changed; automatic sending of the old key is paused for security.")}
               <button type="button" class="lh-btn" style="margin-left:8px;" data-lh-action="confirm-rebind" data-lh-profile-id="${runtime.esc(active.id)}">${runtime.bi("确认继续使用旧密钥", "Confirm rebinding old key")}</button>
             </div>`
          : "";

      const netInfo = proxyMode ? runtime.networkInfoState.data : null;
      const lanUrlsList = netInfo && Array.isArray(netInfo.lanUrls) ? netInfo.lanUrls : [];
      const lanAccessHtml =
        proxyMode && lanUrlsList.length > 0
          ? `<div class="lh-lan-info-box" ${runtime.labelAttr("aria-label", "局域网访问地址", "Local network addresses")}>
               <span class="lh-hint-text lh-lan-info-label">${runtime.bi("局域网访问地址（同 Wi-Fi 手机/平板可直接打开）：", "LAN Access URL (open directly on phones/tablets on the same Wi-Fi):")}</span>
               <div class="lh-lan-url-list">
                 ${lanUrlsList
                   .map(
                     (u) => `
                   <div class="lh-lan-url-pill">
                     <code class="lh-lan-url-code">${runtime.esc(u)}</code>
                     <button type="button" class="lh-mini-btn lh-lan-copy-btn" data-lh-action="copy-lan-url" data-lh-url="${runtime.esc(u)}">${runtime.bi("复制", "Copy")}</button>
                   </div>`
                   )
                   .join("")}
               </div>
             </div>`
          : "";

      const proxyBannerHtml = proxyMode
        ? `<div class="lh-proxy-banner is-proxy">
             <div class="lh-proxy-status-row">
               <span class="lh-proxy-badge ok">${runtime.svgIcon("shield", 14)} 本地代理已连接（密钥存储于本机代理目录，不进入浏览器存储；学习数据持久化到主机磁盘，支持同局域网设备共享访问）</span>
             </div>
             ${lanAccessHtml}
             <div class="lh-toolchain-row">
               <span class="lh-hint-text">${runtime.bi("本机工具链：", "Host toolchains:")}</span>
               <span class="lh-tc-chip ${tc.c ? "ok" : "off"}">${tc.c ? "✓" : "✕"} C11 gcc</span>
               <span class="lh-tc-chip ${tc.cpp ? "ok" : "off"}">${tc.cpp ? "✓" : "✕"} C++11 g++</span>
               <span class="lh-tc-chip ${tc.python ? "ok" : "off"}">${tc.python ? "✓" : "✕"} Python 3</span>
               <span class="lh-tc-chip ${tc.sympy ? "ok" : "off"}">${tc.sympy ? "✓" : "✕"} SymPy</span>
             </div>
             <label class="lh-check-row lh-sandbox-toggle" for="lhSetSandboxEnabled">
               <input id="lhSetSandboxEnabled" type="checkbox" data-lh-action="toggle-sandbox" ${sandboxEnabled ? "checked" : ""} />
               <span>启用 <code>lh_verify</code> 代码与数学复算沙盒（供 AI 导师与练习角色调用本机编译器/Python 实测验证；10 秒超时、64KB 输出上限；Windows 标准库下无网络隔离，仅在可信环境下开启）</span>
             </label>
           </div>`
        : `<div class="lh-proxy-banner is-direct">
             <span>当前为浏览器直连模式。双击 <code>start_harness.bat</code> 打开可启用代理侧密钥隔离、本机文件持久化、局域网多端访问与 C/Python 复算沙盒。</span>
           </div>`;

      const keyRightColHtml = proxyMode
        ? `<div class="lh-field" style="justify-content:flex-end;gap:8px;">
             <div class="lh-proxy-key-note">${runtime.bi("密钥由本机代理保管（不写入浏览器）", "Keys are kept by the local proxy (never stored in the browser)")}</div>
             <div>
               <button type="button" class="lh-btn danger" data-lh-action="forget-key" data-lh-profile-id="${runtime.esc(active.id)}" ${hasSavedProxyKey ? "" : "disabled"}>${runtime.bi("清除已存密钥", "Clear Stored Key")}</button>
             </div>
           </div>`
        : `<div class="lh-field" style="justify-content:flex-end;">
             <label class="lh-check-row" style="margin:0;">
               <input id="lhSetRememberKey" type="checkbox" ${isRemembered ? "checked" : ""} />
               <span>${runtime.bi("记住密钥（存入本机浏览器）", "Remember key (store in browser)")}</span>
             </label>
             <span class="lh-hint-text">${runtime.bi("风险提示：勾选后密钥将写入浏览器本地存储，仅限个人可信设备使用；默认仅保留在当前标签页会话中。", "Security note: stores the key in browser storage on trusted personal devices only; otherwise kept for this tab session only.")}</span>
           </div>`;

      return `
        ${subtabBarHtml}
        ${proxyBannerHtml}

        <div class="lh-profile-bar">
          ${profileChips}
          <button type="button" class="lh-btn" data-lh-action="add-profile">+ ${runtime.bi("新建配置", "New Profile")}</button>
          ${profiles.length > 1 ? `<button type="button" class="lh-btn danger" data-lh-action="delete-profile" data-lh-profile-id="${runtime.esc(active.id)}">${runtime.bi("删除当前", "Delete")}</button>` : ""}
        </div>

        ${urlChangedBanner}
        <div class="lh-form-grid">
          <label class="lh-field">${runtime.bi("接口协议", "Protocol")}<select id="lhSetProtocol" class="lh-select">
            ${protocols.map(p => `<option value="${p}" ${p === protocol ? "selected" : ""}>${p}</option>`).join("")}
          </select></label>
        </div>

        <div class="lh-field" style="margin-bottom:12px;">
          <span style="font-size:13px;font-weight:600;color:var(--text-primary);">${runtime.bi("分角色模型与思考强度", "Models and thinking effort by role")}</span>
          <div class="lh-form-grid" style="margin-top:6px;">
            ${slotPickers}
          </div>
        </div>

        <div class="lh-form-grid">
          <div class="lh-field">
            <label for="lhSetPreset">${runtime.bi("预设服务商", "Preset")}</label>
            <select id="lhSetPreset" class="lh-select" data-lh-field="presetId">
              ${presetOpts}
            </select>
          </div>
          <div class="lh-field">
            <label for="lhSetName">${runtime.bi("配置名称", "Name")}</label>
            <input id="lhSetName" class="lh-input" type="text" value="${runtime.esc(curName)}" />
          </div>
        </div>

        <div class="lh-form-grid">
          <div class="lh-field">
            <label for="lhSetBaseUrl">${runtime.bi("接口地址", "Base URL")}</label>
            <input id="lhSetBaseUrl" class="lh-input" type="text" value="${runtime.esc(curBaseUrl)}" placeholder="https://api.deepseek.com/v1" />
            <span class="lh-hint-text">${runtime.bi("本机与局域网代理（Magpie / Ollama / LM Studio）：通过 start_harness.bat 启动后，本机可访问 http://127.0.0.1:8765，同一局域网内的手机/平板可直接打开 http://<LAN-IP>:8765；此处保持填写主机本地网关地址（如 http://127.0.0.1:11434/v1），局域网设备的本地 LLM 请求会自动经由主机转发。", "Local & LAN Proxy (Magpie / Ollama / LM Studio): after running start_harness.bat, open http://127.0.0.1:8765 on this PC or http://<LAN-IP>:8765 directly on phones/tablets on the same LAN. Keep entering the host PC's gateway URL here (e.g. http://127.0.0.1:11434/v1); local LLM requests from LAN devices are forwarded automatically through the host PC.")}</span>
          </div>
          <div class="lh-field">
            <label for="lhSetModel">${runtime.bi("模型名称", "Model")}</label>
            <div class="lh-model-input-row">
              <input id="lhSetModel" class="lh-input" type="text" list="lhModelList" value="${runtime.esc(curModel)}" placeholder="deepseek-chat" />
              <button type="button" class="lh-btn" data-lh-action="fetch-models">${runtime.bi("拉取模型列表", "Fetch Models")}</button>
            </div>
            <datalist id="lhModelList">${modelDatalist}</datalist>
            ${modelPickerHtml}
          </div>
        </div>

        <div class="lh-check-row">
          <input id="lhSetKeyless" type="checkbox" ${curKeyless ? "checked" : ""} />
          <label for="lhSetKeyless">${runtime.bi("无需密钥（本地模型如 Ollama / LM Studio）", "No API key required (local models like Ollama / LM Studio)")}</label>
        </div>

        <div class="lh-form-grid" id="lhKeyFieldWrap" style="${curKeyless ? "opacity:0.55;" : ""}">
          <div class="lh-field">
            <label for="lhSetApiKey">API Key ${ks === "ok" ? runtime.bi("（已设置，留空则保持不变）", "(saved; leave blank to keep)") : ""}</label>
            <input id="lhSetApiKey" class="lh-input" type="password" value="${runtime.esc(curApiKeyInput)}" placeholder="${ks === "ok" ? "••••••••" : "sk-..."}" autocomplete="off" />
          </div>
          ${keyRightColHtml}
        </div>

        <div class="lh-check-row">
          <input id="lhSetRawEndpoint" type="checkbox" ${curRawEndpoint ? "checked" : ""} />
          <label for="lhSetRawEndpoint">${runtime.bi("直接使用完整 Endpoint（不自动拼接 /v1/chat/completions）", "Use raw endpoint URL (do not append /v1/chat/completions)")}</label>
        </div>

        <div class="lh-form-grid" style="margin-top:8px;">
          <div class="lh-field">
            <label for="lhSetToolMode">${runtime.bi("工具调用模式", "Tool Mode")}</label>
            <select id="lhSetToolMode" class="lh-select">
              <option value="auto" ${curToolMode === "auto" ? "selected" : ""}>auto（优先原生，失败自动降级 XML）</option>
              <option value="native" ${curToolMode === "native" ? "selected" : ""}>native（仅原生 function calling）</option>
              <option value="xml" ${curToolMode === "xml" ? "selected" : ""}>xml（纯文本标签协议）</option>
            </select>
          </div>
          <div class="lh-field">
            <label for="lhSetThinkingEffort">${runtime.bi("默认思考强度", "Default thinking effort")}</label>
            <select id="lhSetThinkingEffort" class="lh-select">
              <option value="" ${curThinkingEffort === "" ? "selected" : ""}>默认（跟随模型 / Default）</option>
              <option value="none" ${curThinkingEffort === "none" ? "selected" : ""}>关闭思考 (none)</option>
              <option value="minimal" ${curThinkingEffort === "minimal" ? "selected" : ""}>极简 (minimal)</option>
              <option value="low" ${curThinkingEffort === "low" ? "selected" : ""}>低 (low)</option>
              <option value="medium" ${curThinkingEffort === "medium" ? "selected" : ""}>中 (medium)</option>
              <option value="high" ${curThinkingEffort === "high" ? "selected" : ""}>高 (high)</option>
              <option value="xhigh" ${curThinkingEffort === "xhigh" ? "selected" : ""}>超高 (xhigh)</option>
            </select>
            <span class="lh-hint-text">${runtime.bi("可选：向兼容接口发送 reasoning_effort；不支持时自动忽略。", "Optional: sends reasoning_effort; ignored automatically if unsupported.")}</span>
          </div>
          <div class="lh-field">
            <label for="lhSetTemp">Temperature (0–2)</label>
            <input id="lhSetTemp" class="lh-input" type="number" step="0.1" min="0" max="2" value="${runtime.esc(curTemp)}" />
          </div>
          <div class="lh-field">
            <label for="lhSetMaxTokens">Max Tokens</label>
            <input id="lhSetMaxTokens" class="lh-input" type="number" min="64" step="64" value="${runtime.esc(curMaxTokens)}" />
          </div>
          <div class="lh-field">
            <label for="lhSetContextBudget">${runtime.bi("上下文预算", "Context Budget")}</label>
            <input id="lhSetContextBudget" class="lh-input" type="number" min="2000" step="1000" value="${runtime.esc(curBudget)}" />
          </div>
        </div>

        <div class="lh-field" style="margin-bottom:14px;">
          <label for="lhSetExtraHeaders">${runtime.bi("自定义请求头 (JSON 对象)", "Extra Headers (JSON object)")}</label>
          <textarea id="lhSetExtraHeaders" class="lh-textarea lh-code-editor" rows="3">${runtime.esc(headersJson)}</textarea>
        </div>

        <div class="lh-modal-actions-footer">
          <button type="button" class="lh-btn" data-lh-action="test-connection">${runtime.bi("测试连接", "Test Connection")}</button>
          <button type="button" class="lh-btn primary" data-lh-action="save-settings">${runtime.bi("保存配置", "Save")}</button>
        </div>
      `;
    }

    function renderSettingsPromptsTab() {
      const p = runtime.prompts();
      const s = runtime.store();
      if (!p || !s) return "";
      return p.ROLES.map((role) => {
        const def = p.DEFAULTS[role] || {};
        const overridden = s.hasOverride(role);
        const val = s.getPrompt(role);
        return `
          <div class="lh-prompt-card" data-lh-role="${runtime.esc(role)}">
            <div class="lh-prompt-head">
              <div class="lh-prompt-title" id="lhPromptTitle_${runtime.esc(role)}">
                <strong class="zh-inline">${runtime.esc(def.titleZh || role)}</strong>
                <span class="en-block-secondary lh-bi-sep">${runtime.esc(def.titleEn || "")}</span>
                ${overridden ? `<span class="lh-conf-pill" style="margin-left:6px;">${runtime.bi("已自定义", "Customized")}</span>` : ""}
              </div>
              <div class="lh-prompt-actions">
                <button type="button" class="lh-btn" data-lh-action="reset-prompt" data-lh-role="${runtime.esc(role)}">${runtime.bi("恢复默认", "Reset")}</button>
                <button type="button" class="lh-btn primary" data-lh-action="save-prompt" data-lh-role="${runtime.esc(role)}">${runtime.bi("保存", "Save")}</button>
              </div>
            </div>
            <p class="lh-hint-text" style="margin-bottom:8px;">${runtime.bi(def.descZh || "", def.descEn || "")}</p>
            <textarea class="lh-textarea lh-code-editor" id="lhPrompt_${runtime.esc(role)}" aria-labelledby="lhPromptTitle_${runtime.esc(role)}" rows="5">${runtime.esc(val)}</textarea>
          </div>
        `;
      }).join("");
    }

    function renderSettingsDataTab() {
      const memNotice = runtime.isMemoryOnlyStorage()
        ? `<div class="lh-alert warn" role="status">${runtime.bi("当前浏览器环境未启用持久化 IndexedDB，学习数据仅保存在当前会话内存中，刷新页面后会清空。请及时导出 JSON 备份。", "IndexedDB persistence is unavailable in this environment; learning data is kept in memory only and will be lost on reload. Export JSON backups regularly.")}</div>`
        : "";
      return `
        ${memNotice}
        <div class="lh-prompt-card">
          <h4 style="font-size:14.5px;margin-bottom:6px;">${runtime.bi("导出学习记录与配置", "Export Backup")}</h4>
          <p class="lh-hint-text" style="margin-bottom:10px;">
            ${runtime.bi("导出所有推演会话、旁路问答、学习证据、个人命题、提示词覆盖及接口配置（不含 API Key 与自定义请求头 extraHeaders，密钥绝不会被导出）。", "Export all tutoring sessions, side threads, evidence, propositions, prompt overrides, and settings (API keys and extraHeaders are never exported).")}
          </p>
          <button type="button" class="lh-btn primary" data-lh-action="export-bundle">${runtime.bi("导出 JSON 备份", "Export JSON")}</button>
        </div>
        <div class="lh-prompt-card">
          <h4 style="font-size:14.5px;margin-bottom:6px;">${runtime.bi("导入备份", "Import Backup")}</h4>
          <p class="lh-hint-text" style="margin-bottom:10px;">
            ${runtime.bi("选择先前导出的 JSON 文件进行合并导入（同 ID 记录以更新时间较新者为准；导入不会覆盖或写入密钥）。", "Choose a previously exported JSON file to merge (newer updatedAt wins; keys are never imported).")}
          </p>
          <input type="file" id="lhImportFile" accept=".json,application/json" ${runtime.labelAttr("aria-label", "选择要导入的 JSON 备份文件", "Select a JSON backup to import")} />
        </div>
      `;
    }

    function readApiFormIntoDraft() {
      const s = runtime.store();
      const active = s.getActiveProfile();
      if (!active) return null;
      syncSettingsDraftFromDom();
      const val = (id) => {
        const el = document.getElementById(id);
        return el ? el.value : "";
      };
      const checked = (id) => {
        const el = document.getElementById(id);
        return Boolean(el && el.checked);
      };

      const headersRaw = val("lhSetExtraHeaders").trim() || "{}";
      let extraHeaders = {};
      try {
        const parsed = JSON.parse(headersRaw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          return { error: "Extra Headers 必须是合法的 JSON 对象（例如 {\"X-Foo\":\"bar\"}）" };
        }
        extraHeaders = parsed;
      } catch (e) {
        return { error: "Extra Headers JSON 解析失败：" + (e && e.message ? e.message : "格式错误") };
      }

      const temp = Number(val("lhSetTemp"));
      const maxTokens = Number(val("lhSetMaxTokens"));
      const contextBudget = Number(val("lhSetContextBudget"));

      return {
        profile: {
          id: active.id,
          ...readRoutingFields(active),
          presetId: val("lhSetPreset") || active.presetId || "custom",
          name: val("lhSetName").trim() || "未命名配置",
          baseUrl: val("lhSetBaseUrl").trim(),
          model: val("lhSetModel").trim(),
          keyless: checked("lhSetKeyless"),
          rawEndpoint: checked("lhSetRawEndpoint"),
          toolMode: val("lhSetToolMode") || "auto",
          thinkingEffort: val("lhSetThinkingEffort") || "",
          temperature: Number.isFinite(temp) ? temp : 0.4,
          maxTokens: Number.isFinite(maxTokens) && maxTokens > 0 ? maxTokens : 4096,
          extraHeaders
        },
        apiKeyInput: val("lhSetApiKey"),
        rememberKey: checked("lhSetRememberKey"),
        contextBudget: Number.isFinite(contextBudget) && contextBudget >= 2000 ? contextBudget : 16000
      };
    }


    function ensureShortcutsModalRoot() {
      let bd = document.getElementById("lhShortcutsBackdrop");
      if (!bd) {
        bd = document.createElement("div");
        bd.id = "lhShortcutsBackdrop";
        bd.className = "lh-modal-backdrop lh-shortcuts-backdrop";
        bd.setAttribute("role", "dialog");
        bd.setAttribute("aria-modal", "true");
        bd.setAttribute("aria-labelledby", "lhShortcutsTitle");
        document.body.appendChild(bd);
      }
      return bd;
    }

    function openShortcutsModal(opener) {
      shortcutsOpener = opener || document.activeElement;
      runtime.shortcutsOpen = true;
      runtime.syncMobileScrollLock();
      const bd = ensureShortcutsModalRoot();
      bd.classList.add("open");
      bd.innerHTML = `
        <div class="lh-modal">
          <div class="lh-modal-head">
            <div class="lh-modal-head-top">
              <h3 id="lhShortcutsTitle" class="lh-modal-title">${runtime.bi("键盘快捷键速查", "Keyboard Shortcuts")}</h3>
              <button type="button" class="lh-btn lh-modal-close-btn" data-lh-action="close-shortcuts" ${runtime.labelAttr("aria-label", "关闭快捷键面板", "Close keyboard shortcuts")}>✕</button>
            </div>
          </div>
          <div class="lh-modal-body">${renderShortcutsTableHtml()}</div>
        </div>
      `;
      const closeBtn = bd.querySelector('[data-lh-action="close-shortcuts"]');
      if (closeBtn && typeof closeBtn.focus === "function") closeBtn.focus();
    }

    function closeShortcutsModal() {
      runtime.shortcutsOpen = false;
      runtime.syncMobileScrollLock();
      const bd = document.getElementById("lhShortcutsBackdrop");
      if (bd) bd.classList.remove("open");
      if (shortcutsOpener && document.contains(shortcutsOpener) && typeof shortcutsOpener.focus === "function") {
        try {
          shortcutsOpener.focus();
        } catch (_) {
          /* ignore */
        }
      }
      shortcutsOpener = null;
    }

    function ensureMapZoomRoot() {
      let bd = document.getElementById("lhMapZoomBackdrop");
      if (!bd) {
        bd = document.createElement("div");
        bd.id = "lhMapZoomBackdrop";
        bd.className = "lh-modal-backdrop lh-map-zoom-backdrop";
        bd.setAttribute("role", "dialog");
        bd.setAttribute("aria-modal", "true");
        bd.setAttribute("aria-labelledby", "lhMapZoomTitle");
        document.body.appendChild(bd);
      }
      return bd;
    }

    function openMapZoomModal(chatId, opener) {
      const chat = runtime.storeReady && runtime.store() && chatId ? runtime.store().getChat(chatId) : null;
      if (!chat || !chat.plan) return;
      mapZoomOpener = opener || document.activeElement;
      runtime.mapZoomOpen = true;
      mapZoomChatId = chatId;
      runtime.syncMobileScrollLock();
      const bd = ensureMapZoomRoot();
      bd.classList.add("open");
      bd.innerHTML = `
        <div class="lh-modal">
          <div class="lh-modal-head">
            <div class="lh-modal-head-top">
              <h3 id="lhMapZoomTitle" class="lh-modal-title">${runtime.esc(chat.plan.goalTitle || "最小依赖图")}</h3>
              <button type="button" class="lh-btn lh-modal-close-btn" data-lh-action="close-map-zoom" ${runtime.labelAttr("aria-label", "关闭放大依赖图", "Close enlarged dependency map")}>✕</button>
            </div>
          </div>
          <div class="lh-modal-body">
            <div class="lh-svg-stage" style="padding:16px;">${runtime.renderPlanSvgMarkup(chat, "lhArrowZoom")}</div>
          </div>
        </div>
      `;
      const closeBtn = bd.querySelector('[data-lh-action="close-map-zoom"]');
      if (closeBtn && typeof closeBtn.focus === "function") closeBtn.focus();
    }

    function closeMapZoomModal() {
      runtime.mapZoomOpen = false;
      mapZoomChatId = null;
      runtime.syncMobileScrollLock();
      const bd = document.getElementById("lhMapZoomBackdrop");
      if (bd) bd.classList.remove("open");
      if (mapZoomOpener && document.contains(mapZoomOpener) && typeof mapZoomOpener.focus === "function") {
        try {
          mapZoomOpener.focus();
        } catch (_) {
          /* ignore */
        }
      }
      mapZoomOpener = null;
    }


    function resolveFormApiKey(parsed) {
      const p = parsed.profile;
      if (p.keyless) return { ok: true, apiKey: "" };
      const typed = String(parsed.apiKeyInput || "").trim();
      if (typed) return { ok: true, apiKey: typed };
      const s = runtime.store();
      const saved = (s.getSettings().profiles || []).find((pr) => pr.id === p.id) || s.getActiveProfile();
      const sameUrl = Boolean(saved && runtime.normalizeUrl(p.baseUrl) === runtime.normalizeUrl(saved.baseUrl));
      const ks = typeof s.keyStatus === "function" ? s.keyStatus(p.id) : "missing";
      if (sameUrl && ks === "ok") {
        return { ok: true, apiKey: s.getKey(p.id) };
      }
      if (ks === "url_changed" || (!sameUrl && ks === "ok")) {
        return {
          ok: false,
          error: "Base URL 已修改：请重新输入 API Key，或先保存并确认继续使用旧密钥"
        };
      }
      return {
        ok: false,
        error: "请先填写 API Key"
      };
    }


    async function importThemeFromText(rawText) {
      const t = runtime.themes();
      if (!t) return;
      const fn = t.importThemeJson || t.importTheme;
      if (typeof fn !== "function") {
        runtime.modalStatusMsg = { kind: "err", text: "当前主题模块不支持导入功能" };
        renderSettingsModal();
        return;
      }
      try {
        const res = await fn(rawText);
        if (res && res.ok === false) {
          runtime.modalStatusMsg = { kind: "err", text: res.error || "主题 JSON 校验失败" };
        } else {
          runtime.themeImportTextDraft = "";
          runtime.modalStatusMsg = { kind: "ok", text: "主题导入并已应用" };
        }
      } catch (err) {
        runtime.modalStatusMsg = { kind: "err", text: (err && err.message) || "主题 JSON 格式无效" };
      }
      renderSettingsModal();
    }


    runtime.actions["copy-lan-url"] = async (target) => {
        const url = target.getAttribute("data-lh-url") || "";
        if (url) {
          try {
            if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
              await navigator.clipboard.writeText(url);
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

    runtime.actions["api-subtab"] = (target) => {
        if (apiSubtab === "connection") syncSettingsDraftFromDom();
        apiSubtab = target.getAttribute("data-lh-subtab") || "connection";
        runtime.modalStatusMsg = null;
        renderSettingsModal();
        return;
    };

    runtime.actions["toggle-basic-theme"] = () => {
        const btn = document.getElementById("themeToggleBtn");
        if (btn) btn.click();
        else {
          const isDark = document.documentElement.getAttribute("data-theme") === "dark";
          if (isDark) document.documentElement.removeAttribute("data-theme");
          else document.documentElement.setAttribute("data-theme", "dark");
        }
        renderSettingsModal();
        return;
    };

    runtime.actions["select-theme"] = (target) => {
        const themeId = target.getAttribute("data-lh-theme-id");
        const t = runtime.themes();
        if (t && themeId) {
          if (typeof t.setTheme === "function") t.setTheme(themeId);
          else if (typeof t.applyTheme === "function") t.applyTheme(themeId);
          runtime.modalStatusMsg = null;
          renderSettingsModal();
        }
        return;
    };

    runtime.actions["delete-custom-theme"] = (target, e) => {
        if (e && typeof e.stopPropagation === "function") e.stopPropagation();
        const themeId = target.getAttribute("data-lh-theme-id");
        const t = runtime.themes();
        if (t && themeId) {
          const fn = t.deleteCustomTheme || t.deleteTheme;
          if (typeof fn === "function") fn(themeId);
          runtime.modalStatusMsg = { kind: "ok", text: "已删除自定义主题" };
          renderSettingsModal();
        }
        return;
    };

    runtime.actions["toggle-serif-titles"] = (target) => {
        const t = runtime.themes();
        if (t && typeof t.setSerifTitles === "function") {
          t.setSerifTitles(Boolean(target.checked));
          renderSettingsModal();
        }
        return;
    };

    runtime.actions["reset-theme-color"] = (target) => {
        const key = target.getAttribute("data-lh-color-key");
        const t = runtime.themes();
        if (t && key && typeof t.setColorOverride === "function") {
          t.setColorOverride(key, null);
          renderSettingsModal();
        }
        return;
    };

    runtime.actions["reset-all-theme-colors"] = () => {
        const t = runtime.themes();
        if (t) {
          if (typeof t.resetOverrides === "function") t.resetOverrides();
          else if (typeof t.clearOverrides === "function") t.clearOverrides();
          else if (typeof t.setColorOverride === "function") {
            const keys = t.THEME_COLOR_KEYS || t.COLOR_KEYS || DEFAULT_THEME_COLOR_KEYS;
            keys.forEach((k) => t.setColorOverride(k, null));
          }
          runtime.modalStatusMsg = { kind: "ok", text: "已重置全部颜色覆盖" };
          renderSettingsModal();
        }
        return;
    };

    runtime.actions["export-theme-json"] = () => {
        const t = runtime.themes();
        if (t) {
          const fn = t.exportActiveTheme || t.exportThemeJson || t.exportTheme;
          if (typeof fn === "function") {
            const raw = fn();
            const jsonStr = typeof raw === "string" ? raw : JSON.stringify(raw, null, 2);
            runtime.themeImportTextDraft = jsonStr;
            try {
              const blob = new Blob([jsonStr], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "learnharness-theme.json";
              document.body.appendChild(a);
              a.click();
              a.remove();
              setTimeout(() => URL.revokeObjectURL(url), 1000);
            } catch (_) {
              /* jsdom / non-blob fallback */
            }
            runtime.modalStatusMsg = { kind: "ok", text: "已导出当前主题 JSON" };
            renderSettingsModal();
          }
        }
        return;
    };

    runtime.actions["import-theme-json"] = async () => {
        const ta = document.getElementById("lhThemeImportJson");
        const raw = ta ? ta.value : runtime.themeImportTextDraft;
        await importThemeFromText(raw);
        return;
    };

    runtime.actions["retry-store-init"] = async () => {
        await runtime.retryStoreInit();
        return;
    };

    runtime.actions["open-settings"] = (target) => {
        openSettingsModal(target);
        return;
    };

    runtime.actions["close-settings"] = () => {
        closeSettingsModal();
        return;
    };

    runtime.actions["modal-tab"] = (target) => {
        if (modalTab === "api") syncSettingsDraftFromDom();
        modalTab = target.getAttribute("data-lh-tab") || "api";
        runtime.modalStatusMsg = null;
        renderSettingsModal();
        return;
    };

    runtime.actions["select-profile"] = async (target) => {
        syncSettingsDraftFromDom();
        const id = target.getAttribute("data-lh-profile-id");
        if (id) {
          await runtime.store().updateSettings({ activeProfileId: id });
          runtime.modalStatusMsg = null;
          renderSettingsModal();
        }
        return;
    };

    runtime.actions["add-profile"] = async () => {
        syncSettingsDraftFromDom();
        await runtime.store().saveProfile({ name: "新配置", presetId: "custom", baseUrl: "", model: "" });
        runtime.modalStatusMsg = null;
        renderSettingsModal();
        return;
    };

    runtime.actions["delete-profile"] = async (target) => {
        syncSettingsDraftFromDom();
        const id = target.getAttribute("data-lh-profile-id");
        try {
          await runtime.store().deleteProfile(id);
          settingsDrafts.delete(id);
          runtime.modalStatusMsg = { kind: "ok", text: "已删除配置" };
        } catch (err) {
          runtime.modalStatusMsg = { kind: "err", text: err && err.message ? err.message : "删除失败" };
        }
        renderSettingsModal();
        return;
    };

    runtime.actions["confirm-rebind"] = async (target) => {
        syncSettingsDraftFromDom();
        const id = target.getAttribute("data-lh-profile-id");
        await runtime.store().confirmKeyRebind(id);
        runtime.modalStatusMsg = { kind: "ok", text: "已确认复用旧密钥" };
        renderSettingsModal();
        updateHeaderButtonDom();
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["toggle-sandbox"] = async (target) => {
        syncSettingsDraftFromDom();
        const s = runtime.store();
        if (s && typeof s.setSandboxEnabled === "function") {
          const enabled = Boolean(target.checked);
          await s.setSandboxEnabled(enabled);
          runtime.modalStatusMsg = {
            kind: "ok",
            text: enabled ? "已开启 lh_verify 复算沙盒" : "已关闭 lh_verify 复算沙盒"
          };
          renderSettingsModal();
        }
        return;
    };

    runtime.actions["forget-key"] = async (target) => {
        syncSettingsDraftFromDom();
        const s = runtime.store();
        const active = s && s.getActiveProfile ? s.getActiveProfile() : null;
        const id = target.getAttribute("data-lh-profile-id") || (active && active.id);
        if (s && id) {
          await s.forgetKey(id);
          const inp = document.getElementById("lhSetApiKey");
          if (inp) inp.value = "";
          const d = settingsDrafts.get(id);
          if (d) d.apiKeyInput = "";
          runtime.modalStatusMsg = { kind: "ok", text: "已清除已存密钥" };
          renderSettingsModal();
          updateHeaderButtonDom();
          runtime.refreshIfHarnessView();
        }
        return;
    };

    runtime.actions["fetch-models"] = async () => {
        const parsed = readApiFormIntoDraft();
        if (parsed && parsed.error) {
          runtime.modalStatusMsg = { kind: "err", text: parsed.error };
          renderSettingsModal();
          return;
        }
        const keyRes = resolveFormApiKey(parsed);
        if (!keyRes.ok) {
          runtime.modalStatusMsg = { kind: "err", text: keyRes.error };
          renderSettingsModal();
          return;
        }
        const p = parsed.profile;
        runtime.modalStatusMsg = { kind: "warn", text: "正在拉取模型列表…" };
        renderSettingsModal();
        try {
          fetchedModels = await runtime.llm().listModels({ profile: p, apiKey: keyRes.apiKey, testOnly: true });
          if (fetchedModels.length > 0) {
            runtime.modalStatusMsg = { kind: "ok", text: `成功拉取 ${fetchedModels.length} 个模型，可在下方下拉框直接选用。` };
          } else {
            runtime.modalStatusMsg = { kind: "warn", text: "接口连接成功，但返回了空模型列表，请手动填写模型名或检查网关配置。" };
          }
        } catch (err) {
          runtime.modalStatusMsg = { kind: "err", text: err && err.message ? err.message : "拉取模型失败" };
        }
        renderSettingsModal();
        const modalBody = document.getElementById("lhModalBody");
        if (modalBody && runtime.modalStatusMsg && runtime.modalStatusMsg.kind === "err") {
          modalBody.scrollTop = 0;
        }
        return;
    };

    runtime.actions["save-settings"] = async () => {
        const parsed = readApiFormIntoDraft();
        if (!parsed || parsed.error) {
          runtime.modalStatusMsg = { kind: "err", text: (parsed && parsed.error) || "表单错误" };
          renderSettingsModal();
          return;
        }
        const s = runtime.store();
        const prevSaved = (s.getSettings().profiles || []).find((pr) => pr.id === parsed.profile.id) || null;
        const prevKeyStatus = s.keyStatus(parsed.profile.id);
        const prevRemembered = typeof s.isKeyRemembered === "function" ? Boolean(s.isKeyRemembered(parsed.profile.id)) : false;
        const sameBoundUrl = Boolean(prevSaved && runtime.normalizeUrl(parsed.profile.baseUrl) === runtime.normalizeUrl(prevSaved.baseUrl));
        const existingKey =
          !parsed.profile.keyless && !parsed.apiKeyInput && sameBoundUrl && prevKeyStatus === "ok"
            ? s.getKey(parsed.profile.id)
            : "";

        await s.saveProfile(parsed.profile);
        await s.updateSettings({ contextBudget: parsed.contextBudget });
        if (parsed.profile.keyless) {
          await s.forgetKey(parsed.profile.id);
        } else if (parsed.apiKeyInput) {
          await s.setKey(parsed.profile.id, parsed.apiKeyInput, { remember: parsed.rememberKey });
        } else if (sameBoundUrl && prevKeyStatus === "ok" && prevRemembered !== parsed.rememberKey && existingKey) {
          await s.setKey(parsed.profile.id, existingKey, { remember: parsed.rememberKey });
        }

        settingsDrafts.delete(parsed.profile.id);
        settingsContextBudgetDraft = null;
        runtime.modalStatusMsg = { kind: "ok", text: "配置已保存" };
        renderSettingsModal();
        updateHeaderButtonDom();
        runtime.refreshIfHarnessView();
        return;
    };

    runtime.actions["test-connection"] = async () => {
        const parsed = readApiFormIntoDraft();
        if (!parsed || parsed.error) {
          runtime.modalStatusMsg = { kind: "err", text: (parsed && parsed.error) || "表单错误" };
          renderSettingsModal();
          return;
        }
        const keyRes = resolveFormApiKey(parsed);
        if (!keyRes.ok) {
          runtime.modalStatusMsg = { kind: "err", text: keyRes.error };
          renderSettingsModal();
          return;
        }
        const p = parsed.profile;
        runtime.modalStatusMsg = { kind: "warn", text: "正在测试连接…" };
        renderSettingsModal();
        try {
          const res = await runtime.llm().testConnection({ profile: p, apiKey: keyRes.apiKey, testOnly: true });
          runtime.modalStatusMsg = { kind: "ok", text: `连接成功（${res.latencyMs}ms）：${res.reply || "(空回复)"}` };
        } catch (err) {
          runtime.modalStatusMsg = { kind: "err", text: err && err.message ? err.message : "连接失败" };
        }
        renderSettingsModal();
        return;
    };

    runtime.actions["save-prompt"] = async (target) => {
        const role = target.getAttribute("data-lh-role");
        const ta = document.getElementById("lhPrompt_" + role);
        if (role && ta) {
          await runtime.store().setPromptOverride(role, ta.value);
          runtime.modalStatusMsg = { kind: "ok", text: `已保存 ${role} 系统提示词` };
          renderSettingsModal();
        }
        return;
    };

    runtime.actions["reset-prompt"] = async (target) => {
        const role = target.getAttribute("data-lh-role");
        if (role) {
          await runtime.store().setPromptOverride(role, null);
          runtime.modalStatusMsg = { kind: "ok", text: `已恢复 ${role} 默认提示词` };
          renderSettingsModal();
        }
        return;
    };

    runtime.actions["export-bundle"] = () => {
        const bundle = runtime.store().exportBundle();
        const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `learnharness-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        runtime.modalStatusMsg = { kind: "ok", text: "已导出备份文件（不含密钥）" };
        renderSettingsModal();
        return;
    };

    function bindSettingsChanges() {
      document.addEventListener("change", async (e) => {
        const t = e.target;
        if (!t) return;

        // Appearance theme color picker & hex input & file import
        if (t.getAttribute && t.getAttribute("data-lh-color-key")) {
          const key = t.getAttribute("data-lh-color-key");
          const th = runtime.themes();
          if (th && typeof th.setColorOverride === "function") {
            th.setColorOverride(key, t.value);
            renderSettingsModal();
          }
          return;
        }
        if (t.getAttribute && t.getAttribute("data-lh-color-hex")) {
          const key = t.getAttribute("data-lh-color-hex");
          const th = runtime.themes();
          const val = String(t.value || "").trim();
          if (th && typeof th.setColorOverride === "function") {
            try {
              if (!val) {
                th.setColorOverride(key, null);
                runtime.modalStatusMsg = null;
              } else if (/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(val)) {
                th.setColorOverride(key, val);
                runtime.modalStatusMsg = null;
              } else {
                runtime.modalStatusMsg = { kind: "err", text: `颜色 ${key} 格式无效（需 #rgb 或 #rrggbb）` };
              }
            } catch (err) {
              runtime.modalStatusMsg = { kind: "err", text: (err && err.message) || `颜色 ${key} 设置失败` };
            }
            renderSettingsModal();
          }
          return;
        }
        if (t.id === "lhWbRailCollapsedToggle") {
          const next = Boolean(t.checked);
          if (next !== runtime.wbRailCollapsed) {
            runtime.applyWbRailCollapsed(next);
            runtime.refreshIfHarnessView();
            if (runtime.modalOpen) renderSettingsModal();
          }
          return;
        }

        if (t.id === "lhImportThemeFile" && t.files && t.files[0]) {
          try {
            const raw = await t.files[0].text();
            await importThemeFromText(raw);
          } catch (err) {
            runtime.modalStatusMsg = { kind: "err", text: (err && err.message) || "读取主题文件失败" };
            renderSettingsModal();
          }
          return;
        }

        // Preset select in settings
        if (t.id === "lhSetPreset" && runtime.storeReady) {
          const preset = (runtime.store().PRESETS || []).find((p) => p.id === t.value);
          if (preset) {
            const urlEl = document.getElementById("lhSetBaseUrl");
            const modEl = document.getElementById("lhSetModel");
            const klEl = document.getElementById("lhSetKeyless");
            const wrapEl = document.getElementById("lhKeyFieldWrap");
            const protocolEl = document.getElementById("lhSetProtocol");
            if (protocolEl) protocolEl.value = preset.protocol || "auto";
            if (urlEl) urlEl.value = preset.baseUrl || "";
            if (modEl) modEl.value = preset.model || "";
            if (klEl) klEl.checked = Boolean(preset.keyless);
            if (wrapEl) wrapEl.style.opacity = preset.keyless ? "0.55" : "";
          }
          syncSettingsDraftFromDom();
          refreshSlotFallbackHints();
          return;
        }

        if (t.id === "lhSetModelSelect" && t.value) {
          const modEl = document.getElementById("lhSetModel");
          if (modEl) modEl.value = t.value;
          syncSettingsDraftFromDom();
          refreshSlotFallbackHints();
          return;
        }

        const slotRoleSelect = t.getAttribute && t.getAttribute("data-lh-slot-model-select");
        if (slotRoleSelect && t.value) {
          const slotModEl = document.getElementById(`lhSetSlotModel-${slotRoleSelect}`);
          if (slotModEl) slotModEl.value = t.value;
          syncSettingsDraftFromDom();
          refreshSlotFallbackHints();
          return;
        }

        if (t.id === "lhSetKeyless") {
          const wrapEl = document.getElementById("lhKeyFieldWrap");
          if (wrapEl) wrapEl.style.opacity = t.checked ? "0.55" : "";
          syncSettingsDraftFromDom();
          return;
        }

        if (t.closest && t.closest("#lhModalBody") && t.id && t.id.startsWith("lhSet")) {
          syncSettingsDraftFromDom();
          if (t.id === "lhSetModel" || t.id === "lhSetThinkingEffort" ||
              t.id.startsWith("lhSetSlot-") || t.id.startsWith("lhSetSlotModel-")) {
            refreshSlotFallbackHints();
          }
          return;
        }

        // Import bundle file
        if (t.id === "lhImportFile" && t.files && t.files[0]) {
          try {
            const text = await t.files[0].text();
            const obj = JSON.parse(text);
            await runtime.store().importBundle(obj);
            runtime.modalStatusMsg = { kind: "ok", text: "备份导入成功" };
          } catch (err) {
            runtime.modalStatusMsg = { kind: "err", text: "导入失败：" + (err && err.message ? err.message : "无效 JSON") };
          }
          renderSettingsModal();
          runtime.refreshIfHarnessView();
          return;
        }
      });
    }

    Object.assign(runtime, {
      updateHeaderButtonDom, renderSettingsModal, openSettingsModal, openShortcutsModal,
      closeShortcutsModal, openMapZoomModal, closeMapZoomModal, closeSettingsModal,
      bindSettingsChanges, syncSettingsDraftFromDom, captureFocusDescriptor,
      restoreFocusDescriptor, headerControls
    });
  };
})();

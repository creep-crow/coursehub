/* ============================================================================
 * LearnHarness for CourseHub — 12-Color Semantic Theme & Typography Engine
 * Pure ES2020 IIFE, zero dependencies, works over file:// and http://.
 * ========================================================================== */
(function () {
  "use strict";

  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.themes) return;

  const STORAGE_KEY = "lh:appearance";
  const DEFAULT_LIGHT_ID = "oxford-light";
  const DEFAULT_DARK_ID = "graphite-dark";
  const iconStart = '<svg class="lh-svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  const SUN_ICON_SVG = `${iconStart}<circle cx="12" cy="12" r="4"/><path d="M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.5 1.5 M17.5 17.5L19 19 M5 19l1.5-1.5 M17.5 6.5L19 5"/></svg>`;
  const MOON_ICON_SVG = `${iconStart}<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

  const THEME_COLOR_KEYS = Object.freeze([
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
  ]);

  const BUILTIN_THEMES = Object.freeze([
    {
      id: "oxford-light",
      name: "Oxford Vellum",
      nameZh: "牛津纸白",
      mode: "light",
      builtin: true,
      colors: {
        background: "#f7f8fa",
        surface: "#ffffff",
        border: "#dfe3ea",
        text: "#161922",
        textMuted: "#5f6775",
        accent: "#1e4fd6",
        bold: "#161922",
        italic: "#374151",
        code: "#b45309",
        error: "#be123c",
        success: "#047857",
        warning: "#b45309"
      }
    },
    {
      id: "graphite-dark",
      name: "Graphite Studio",
      nameZh: "碳墨暗室",
      mode: "dark",
      builtin: true,
      colors: {
        background: "#141414",
        surface: "#1c1c1c",
        border: "#383838",
        text: "#e6e6e6",
        textMuted: "#8d8d8d",
        accent: "#7aa2f7",
        bold: "#e6e6e6",
        italic: "#98b4f8",
        code: "#f59e0b",
        error: "#ef4444",
        success: "#22c55e",
        warning: "#f59e0b"
      }
    },
    {
      id: "catppuccin-latte",
      name: "Catppuccin Latte",
      nameZh: "拿铁浅色",
      mode: "light",
      builtin: true,
      colors: {
        background: "#eff1f5",
        surface: "#ffffff",
        border: "#ccd0da",
        text: "#4c4f69",
        textMuted: "#6c6f85",
        accent: "#1e66f5",
        bold: "#30334a",
        italic: "#8839ef",
        code: "#b94504",
        error: "#d20f39",
        success: "#2d7d1e",
        warning: "#a16207"
      }
    },
    {
      id: "catppuccin-frappe",
      name: "Catppuccin Frappé",
      nameZh: "冷萃暗色",
      mode: "dark",
      builtin: true,
      colors: {
        background: "#303446",
        surface: "#383c52",
        border: "#51576d",
        text: "#c6d0f5",
        textMuted: "#a5adce",
        accent: "#8caaee",
        bold: "#e5e9f0",
        italic: "#ca9ee6",
        code: "#ef9f76",
        error: "#e78284",
        success: "#a6d189",
        warning: "#e5c890"
      }
    },
    {
      id: "catppuccin-macchiato",
      name: "Catppuccin Macchiato",
      nameZh: "玛奇朵",
      mode: "dark",
      builtin: true,
      colors: {
        background: "#24273a",
        surface: "#2d3147",
        border: "#494d64",
        text: "#cad3f5",
        textMuted: "#a5adcb",
        accent: "#8aadf4",
        bold: "#e2e8f0",
        italic: "#c6a0f6",
        code: "#f5a97f",
        error: "#ed8796",
        success: "#a6da95",
        warning: "#eed49f"
      }
    },
    {
      id: "catppuccin-mocha",
      name: "Catppuccin Mocha",
      nameZh: "摩卡暗色",
      mode: "dark",
      builtin: true,
      colors: {
        background: "#1e1e2e",
        surface: "#26263a",
        border: "#45475a",
        text: "#cdd6f4",
        textMuted: "#a6adc8",
        accent: "#89b4fa",
        bold: "#f5f7ff",
        italic: "#cba6f7",
        code: "#fab387",
        error: "#f38ba8",
        success: "#a6e3a1",
        warning: "#f9e2af"
      }
    },
    {
      id: "rose-pine",
      name: "Rosé Pine",
      nameZh: "松烟玫瑰",
      mode: "dark",
      builtin: true,
      colors: {
        background: "#191724",
        surface: "#1f1d2e",
        border: "#403d52",
        text: "#e0def4",
        textMuted: "#908caa",
        accent: "#c4a7e7",
        bold: "#f2f0ff",
        italic: "#ebbcba",
        code: "#f6c177",
        error: "#eb6f92",
        success: "#9ccfd8",
        warning: "#f6c177"
      }
    },
    {
      id: "rose-pine-dawn",
      name: "Rosé Pine Dawn",
      nameZh: "破晓松烟",
      mode: "light",
      builtin: true,
      colors: {
        background: "#faf4ed",
        surface: "#fffaf3",
        border: "#dfdad5",
        text: "#575279",
        textMuted: "#797593",
        accent: "#286983",
        bold: "#433e63",
        italic: "#786194",
        code: "#b4637a",
        error: "#b4637a",
        success: "#286983",
        warning: "#9c5e0f"
      }
    },
    {
      id: "gruvbox-dark",
      name: "Gruvbox Dark",
      nameZh: "复古暖暗",
      mode: "dark",
      builtin: true,
      colors: {
        background: "#1d2021",
        surface: "#282828",
        border: "#504945",
        text: "#ebdbb2",
        textMuted: "#a89984",
        accent: "#83a598",
        bold: "#fbf1c7",
        italic: "#d3869b",
        code: "#fabd2f",
        error: "#fb4934",
        success: "#b8bb26",
        warning: "#fe8019"
      }
    },
    {
      id: "nvchad-onedark",
      name: "OneDark Studio",
      nameZh: "极客深灰",
      mode: "dark",
      builtin: true,
      colors: {
        background: "#1e222a",
        surface: "#252a34",
        border: "#3e4451",
        text: "#c8ccd4",
        textMuted: "#7f848e",
        accent: "#61afef",
        bold: "#e5e9f0",
        italic: "#c678dd",
        code: "#e5c07b",
        error: "#e06c75",
        success: "#98c379",
        warning: "#d19a66"
      }
    }
  ]);

  /* ------------------------------------------------------------------ hex & WCAG helpers */
  function normalizeHex(raw) {
    if (typeof raw !== "string") return null;
    const s = raw.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(s)) {
      const r = s[1];
      const g = s[2];
      const b = s[3];
      return ("#" + r + r + g + g + b + b).toLowerCase();
    }
    return null;
  }

  function hexToRgb(hex) {
    const h = normalizeHex(hex);
    if (!h) return [0, 0, 0];
    return [
      parseInt(h.slice(1, 3), 16),
      parseInt(h.slice(3, 5), 16),
      parseInt(h.slice(5, 7), 16)
    ];
  }

  function rgbToHex(r, g, b) {
    const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
    return (
      "#" +
      [clamp(r), clamp(g), clamp(b)]
        .map((v) => v.toString(16).padStart(2, "0"))
        .join("")
    );
  }

  function mixHex(hexA, hexB, weightB) {
    const w = Math.max(0, Math.min(1, Number(weightB) || 0));
    const [r1, g1, b1] = hexToRgb(hexA);
    const [r2, g2, b2] = hexToRgb(hexB);
    return rgbToHex(
      r1 + (r2 - r1) * w,
      g1 + (g2 - g1) * w,
      b1 + (b2 - b1) * w
    );
  }

  function rgbaStr(hex, alpha) {
    const [r, g, b] = hexToRgb(hex);
    const a = Math.max(0, Math.min(1, Number(alpha) || 0));
    return `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(3))})`;
  }

  function relativeLuminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastRatio(hexA, hexB) {
    const l1 = relativeLuminance(hexA);
    const l2 = relativeLuminance(hexB);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function computeOnAccent(hex) {
    const norm = normalizeHex(hex);
    if (!norm) return "#ffffff";
    const cWhite = contrastRatio(norm, "#ffffff");
    const cDark = contrastRatio(norm, "#0b1120");
    return cDark > cWhite ? "#0b1120" : "#ffffff";
  }

  function ensureContrast(fgHex, bgHex, minRatio, mode) {
    const fg = normalizeHex(fgHex) || "#161922";
    const bg = normalizeHex(bgHex) || "#ffffff";
    if (contrastRatio(fg, bg) >= minRatio) return fg;
    const target = mode === "dark" ? "#ffffff" : "#0b1120";
    let best = fg;
    for (let i = 1; i <= 20; i++) {
      const cand = mixHex(fg, target, i * 0.05);
      best = cand;
      if (contrastRatio(cand, bg) >= minRatio) return cand;
    }
    return best;
  }

  /* ------------------------------------------------------------------ cloning & validation */
  function cloneTheme(t) {
    return {
      id: t.id,
      name: t.name,
      nameZh: t.nameZh || t.name,
      mode: t.mode,
      builtin: Boolean(t.builtin),
      colors: Object.assign({}, t.colors)
    };
  }

  function validateColorsObj(colors) {
    if (!colors || typeof colors !== "object" || Array.isArray(colors)) {
      return { ok: false, error: "colors must be a plain object with the 12 semantic color keys" };
    }
    const normalized = {};
    for (const key of THEME_COLOR_KEYS) {
      if (!Object.prototype.hasOwnProperty.call(colors, key) || colors[key] == null) {
        return { ok: false, error: `colors.${key} is missing (must be a valid #hex color)` };
      }
      const norm = normalizeHex(colors[key]);
      if (!norm) {
        return { ok: false, error: `colors.${key} must be a valid #hex color (got ${JSON.stringify(colors[key])})` };
      }
      normalized[key] = norm;
    }
    return { ok: true, colors: normalized };
  }

  function parseThemeFile(raw) {
    let obj = raw;
    if (typeof raw === "string") {
      try {
        obj = JSON.parse(raw);
      } catch (err) {
        return { ok: false, error: `Invalid JSON: ${err && err.message ? err.message : String(err)}` };
      }
    }
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
      return { ok: false, error: "Theme data must be a JSON object" };
    }
    const name = typeof obj.name === "string" ? obj.name.trim() : "";
    if (!name || !/[\p{L}\p{N}]/u.test(name)) {
      return { ok: false, error: "name must be a non-empty string containing a letter, digit, or CJK character" };
    }
    if (obj.mode !== "light" && obj.mode !== "dark") {
      return { ok: false, error: 'mode must be "light" or "dark"' };
    }
    const colorsRes = validateColorsObj(obj.colors);
    if (!colorsRes.ok) return colorsRes;
    return {
      ok: true,
      theme: {
        name,
        mode: obj.mode,
        colors: colorsRes.colors
      }
    };
  }

  /* ------------------------------------------------------------------ state & storage */
  const listeners = new Set();
  let observer = null;
  let clickStartMode = null;

  function safeStorageGet(key) {
    try {
      if (typeof localStorage === "undefined") return null;
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(key, val);
    } catch (_) {
      /* ignore quota / privacy errors */
    }
  }

  function detectInitialMode() {
    if (typeof document !== "undefined" && document.documentElement) {
      if (document.documentElement.getAttribute("data-theme") === "dark") return "dark";
    }
    const hubRaw = safeStorageGet("hub:theme");
    if (hubRaw) {
      try {
        if (JSON.parse(hubRaw) === "dark") return "dark";
      } catch (_) {
        if (hubRaw === "dark") return "dark";
      }
    }
    const chTheme = safeStorageGet("coursehub_theme");
    if (chTheme === "dark" || chTheme === '"dark"') return "dark";
    const legacy = safeStorageGet("legacy_course_theme");
    if (legacy === "dark" || legacy === '"dark"') return "dark";
    return "light";
  }

  function createDefaultAppearance() {
    const mode = detectInitialMode();
    return {
      themeId: mode === "dark" ? DEFAULT_DARK_ID : DEFAULT_LIGHT_ID,
      lastLightId: DEFAULT_LIGHT_ID,
      lastDarkId: DEFAULT_DARK_ID,
      overrides: {},
      serifTitles: true,
      customThemes: []
    };
  }

  function findThemeById(id, customList) {
    const builtin = BUILTIN_THEMES.find((t) => t.id === id);
    if (builtin) return builtin;
    const list = customList || state.customThemes;
    return list.find((t) => t.id === id) || null;
  }

  function loadInitialAppearance() {
    const fallback = createDefaultAppearance();
    const raw = safeStorageGet(STORAGE_KEY);
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fallback;

      const customThemes = [];
      const seenIds = new Set(BUILTIN_THEMES.map((t) => t.id));
      if (Array.isArray(parsed.customThemes)) {
        for (const ct of parsed.customThemes) {
          if (!ct || typeof ct !== "object") continue;
          const id = typeof ct.id === "string" ? ct.id.trim() : "";
          if (!id || seenIds.has(id)) continue;
          const check = parseThemeFile(ct);
          if (!check.ok) continue;
          seenIds.add(id);
          customThemes.push({
            id,
            name: check.theme.name,
            nameZh: typeof ct.nameZh === "string" && ct.nameZh.trim() ? ct.nameZh.trim() : check.theme.name,
            mode: check.theme.mode,
            builtin: false,
            colors: check.theme.colors
          });
        }
      }

      const overrides = {};
      if (parsed.overrides && typeof parsed.overrides === "object" && !Array.isArray(parsed.overrides)) {
        for (const key of THEME_COLOR_KEYS) {
          if (Object.prototype.hasOwnProperty.call(parsed.overrides, key)) {
            const norm = normalizeHex(parsed.overrides[key]);
            if (norm) overrides[key] = norm;
          }
        }
      }

      const lastLightCandidate = findThemeById(parsed.lastLightId, customThemes);
      const lastLightId = lastLightCandidate && lastLightCandidate.mode === "light" ? lastLightCandidate.id : DEFAULT_LIGHT_ID;
      const lastDarkCandidate = findThemeById(parsed.lastDarkId, customThemes);
      const lastDarkId = lastDarkCandidate && lastDarkCandidate.mode === "dark" ? lastDarkCandidate.id : DEFAULT_DARK_ID;

      const activeCandidate = findThemeById(parsed.themeId, customThemes);
      const themeId = activeCandidate ? activeCandidate.id : fallback.themeId;

      return {
        themeId,
        lastLightId,
        lastDarkId,
        overrides,
        serifTitles: typeof parsed.serifTitles === "boolean" ? parsed.serifTitles : true,
        customThemes
      };
    } catch (_) {
      return fallback;
    }
  }

  let state = loadInitialAppearance();

  function persist() {
    safeStorageSet(STORAGE_KEY, JSON.stringify(state));
  }

  function getAppearance() {
    return {
      themeId: state.themeId,
      lastLightId: state.lastLightId,
      lastDarkId: state.lastDarkId,
      overrides: Object.assign({}, state.overrides),
      serifTitles: state.serifTitles,
      customThemes: state.customThemes.map(cloneTheme)
    };
  }

  function listThemes() {
    return BUILTIN_THEMES.map(cloneTheme).concat(state.customThemes.map(cloneTheme));
  }

  function getActiveTheme() {
    const found = findThemeById(state.themeId);
    if (found) return cloneTheme(found);
    const fb = findThemeById(DEFAULT_LIGHT_ID);
    return cloneTheme(fb);
  }

  function effectiveColors(theme, appearance) {
    const t = theme || getActiveTheme();
    const app = appearance || state;
    const ov = (app && app.overrides) || {};
    const out = {};
    for (const key of THEME_COLOR_KEYS) {
      const ovHex = normalizeHex(ov[key]);
      const baseHex = normalizeHex(t.colors && t.colors[key]);
      out[key] = ovHex || baseHex || "#161922";
    }
    return out;
  }

  /* ------------------------------------------------------------------ CSS vars & DOM sync */
  function themeCssVars(colors, mode) {
    const m = mode === "dark" ? "dark" : "light";
    const c = effectiveColors({ colors: colors || {} }, { overrides: {} });
    const isDark = m === "dark";

    const wellBg = mixHex(c.background, c.text, isDark ? 0.04 : 0.03);
    const surfaceHover = mixHex(c.surface, c.text, isDark ? 0.05 : 0.03);
    const bgTertiary = mixHex(c.surface, c.background, 0.45);
    const wellOrTertiary = isDark ? mixHex(c.surface, c.text, 0.045) : mixHex(c.background, c.text, 0.035);
    const heldSoftBg = mixHex(c.surface, c.success, isDark ? 0.15 : 0.11);
    const edgeSoftBg = mixHex(c.surface, c.warning, isDark ? 0.15 : 0.12);

    const heldText = ensureContrast(c.success, heldSoftBg, 4.5, m);
    const edgeText = ensureContrast(c.warning, edgeSoftBg, 4.5, m);

    return {
      // CourseHub core tokens
      "--bg-primary": c.background,
      "--bg-secondary": c.surface,
      "--bg-tertiary": wellOrTertiary,
      "--bg-accent-soft": rgbaStr(c.accent, isDark ? 0.16 : 0.1),
      "--bg-intuition": mixHex(c.surface, c.warning, isDark ? 0.12 : 0.08),
      "--bg-proof": bgTertiary,
      "--bg-solution": mixHex(c.surface, c.success, isDark ? 0.12 : 0.08),
      "--bg-trap": mixHex(c.surface, c.error, isDark ? 0.12 : 0.08),
      "--text-primary": c.text,
      "--text-secondary": mixHex(c.text, c.textMuted, 0.42),
      "--text-muted": c.textMuted,
      "--border-color": c.border,
      "--border-strong": mixHex(c.border, c.textMuted, 0.38),
      "--brand-primary": c.accent,
      "--brand-secondary": mixHex(c.accent, c.italic, 0.35),
      "--brand-hover": isDark ? mixHex(c.accent, "#ffffff", 0.15) : rgbToHex(...hexToRgb(c.accent).map(channel => channel * 0.86)),
      "--accent-amber": c.warning,
      "--accent-emerald": c.success,
      "--accent-rose": c.error,

      // Harness tokens
      "--lh-bg": c.background,
      "--lh-surface": c.surface,
      "--lh-surface-hover": surfaceHover,
      "--lh-well-bg": wellBg,
      "--lh-border": c.border,
      "--lh-text": c.text,
      "--lh-muted": c.textMuted,
      "--lh-accent": c.accent,
      "--lh-on-accent": computeOnAccent(c.accent),
      "--lh-ink-strong": c.bold,
      "--lh-ink-italic": c.italic,
      "--lh-ink-code": c.code,
      "--lh-held": c.success,
      "--lh-held-text": heldText,
      "--lh-held-soft": rgbaStr(c.success, isDark ? 0.15 : 0.11),
      "--lh-edge": c.warning,
      "--lh-edge-text": edgeText,
      "--lh-edge-soft": rgbaStr(c.warning, isDark ? 0.15 : 0.12),
      "--lh-repair": c.error,
      "--lh-repair-soft": rgbaStr(c.error, isDark ? 0.15 : 0.11),
      "--lh-goal": c.accent,
      "--lh-goal-soft": rgbaStr(c.accent, isDark ? 0.16 : 0.11),
      "--lh-canvas-bg": mixHex(c.background, c.surface, isDark ? 0.25 : 0.3),
      "--lh-canvas-dot": rgbaStr(c.textMuted, isDark ? 0.16 : 0.2),
      "--lh-dock-bg": c.surface,
      "--lh-dock-border": mixHex(c.border, c.textMuted, 0.28),
      "--lh-float-bg": rgbaStr(c.surface, isDark ? 0.86 : 0.9),
      "--lh-popover-hover": rgbaStr(c.text, 0.08)
    };
  }

  function applyToDocument(doc) {
    const d = doc || (typeof document !== "undefined" ? document : null);
    if (!d || !d.documentElement) return;
    const root = d.documentElement;
    const theme = getActiveTheme();
    const colors = effectiveColors(theme);
    const vars = themeCssVars(colors, theme.mode);

    for (const key of Object.keys(vars)) {
      root.style.setProperty(key, vars[key]);
    }
    root.style.colorScheme = theme.mode;

    if (theme.mode === "dark") {
      if (root.getAttribute("data-theme") !== "dark") {
        root.setAttribute("data-theme", "dark");
      }
    } else if (root.hasAttribute("data-theme")) {
      root.removeAttribute("data-theme");
    }

    root.setAttribute("data-lh-theme", theme.id);
    root.setAttribute("data-lh-serif", state.serifTitles ? "1" : "0");

    // Drain any self-caused MutationObserver records synchronously
    if (observer && typeof observer.takeRecords === "function") {
      observer.takeRecords();
    }

    const btn = typeof d.getElementById === "function" ? d.getElementById("themeToggleBtn") : null;
    if (btn) {
      btn.innerHTML = theme.mode === "dark" ? SUN_ICON_SVG : MOON_ICON_SVG;
      btn.setAttribute("data-lh-icon-mode", theme.mode);
      const zh = theme.mode === "dark" ? "切换为浅色主题" : "切换为深色主题";
      const en = theme.mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
      const classes = d.body?.classList;
      btn.setAttribute("aria-label", classes?.contains("lang-en") ? en : classes?.contains("lang-zh") ? zh : `${zh} / ${en}`);
    }
  }

  function syncCourseHubTheme(mode) {
    try {
      if (typeof window !== "undefined") {
        if (window.CourseHub && window.CourseHub.storage && typeof window.CourseHub.storage.set === "function") {
          window.CourseHub.storage.set("theme", mode);
        }
        if (window.APP && typeof window.APP.state === "function") {
          const st = window.APP.state();
          if (st && typeof st === "object") st.theme = mode;
        }
      }
    } catch (_) {
      /* ignore */
    }
  }

  function notify() {
    if (!listeners.size) return;
    const payload = {
      theme: getActiveTheme(),
      appearance: getAppearance(),
      colors: effectiveColors()
    };
    for (const fn of Array.from(listeners)) {
      try {
        fn(payload);
      } catch (_) {
        /* isolate subscriber errors */
      }
    }
  }

  /* ------------------------------------------------------------------ public mutators */
  function setTheme(themeId) {
    const found = findThemeById(themeId);
    if (!found) {
      throw new Error(`Unknown theme "${themeId}"`);
    }
    state.themeId = found.id;
    if (found.mode === "light") state.lastLightId = found.id;
    else state.lastDarkId = found.id;
    persist();
    syncCourseHubTheme(found.mode);
    applyToDocument();
    notify();
    return cloneTheme(found);
  }

  function toggleMode() {
    const active = getActiveTheme();
    const targetMode = active.mode === "dark" ? "light" : "dark";
    let targetId = targetMode === "dark" ? state.lastDarkId : state.lastLightId;
    const candidate = findThemeById(targetId);
    if (!candidate || candidate.mode !== targetMode) {
      targetId = targetMode === "dark" ? DEFAULT_DARK_ID : DEFAULT_LIGHT_ID;
    }
    return setTheme(targetId);
  }

  function setColorOverride(key, hexOrNull) {
    if (!THEME_COLOR_KEYS.includes(key)) {
      throw new Error(`Unknown color key "${key}"`);
    }
    if (hexOrNull == null || String(hexOrNull).trim() === "") {
      delete state.overrides[key];
    } else {
      const norm = normalizeHex(String(hexOrNull));
      if (!norm) {
        throw new Error(`Invalid hex color for "${key}": ${JSON.stringify(hexOrNull)}`);
      }
      state.overrides[key] = norm;
    }
    persist();
    applyToDocument();
    notify();
    return effectiveColors();
  }

  function resetOverrides() {
    state.overrides = {};
    persist();
    applyToDocument();
    notify();
    return effectiveColors();
  }

  function setSerifTitles(enabled) {
    state.serifTitles = Boolean(enabled);
    persist();
    applyToDocument();
    notify();
    return state.serifTitles;
  }

  function slugifyName(name) {
    const base = String(name || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return base || "custom-theme";
  }

  function uniqueThemeId(baseSlug) {
    const used = new Set(
      BUILTIN_THEMES.map((t) => t.id).concat(state.customThemes.map((t) => t.id))
    );
    if (!used.has(baseSlug)) return baseSlug;
    let n = 2;
    while (used.has(`${baseSlug}-${n}`)) n++;
    return `${baseSlug}-${n}`;
  }

  function importThemeJson(raw) {
    const parsed = parseThemeFile(raw);
    if (!parsed.ok) return parsed;
    const id = uniqueThemeId(slugifyName(parsed.theme.name));
    const theme = {
      id,
      name: parsed.theme.name,
      nameZh: parsed.theme.name,
      mode: parsed.theme.mode,
      builtin: false,
      colors: Object.assign({}, parsed.theme.colors)
    };
    state.customThemes.push(theme);
    const activated = setTheme(theme.id);
    return { ok: true, theme: activated };
  }

  function deleteCustomTheme(id) {
    if (BUILTIN_THEMES.some((t) => t.id === id)) return false;
    const idx = state.customThemes.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    const removed = state.customThemes[idx];
    state.customThemes.splice(idx, 1);

    if (state.lastLightId === id) state.lastLightId = DEFAULT_LIGHT_ID;
    if (state.lastDarkId === id) state.lastDarkId = DEFAULT_DARK_ID;

    if (state.themeId === id) {
      const fallbackId = removed.mode === "dark" ? state.lastDarkId : state.lastLightId;
      setTheme(findThemeById(fallbackId) ? fallbackId : (removed.mode === "dark" ? DEFAULT_DARK_ID : DEFAULT_LIGHT_ID));
    } else {
      persist();
      notify();
    }
    return true;
  }

  function exportActiveTheme() {
    const t = getActiveTheme();
    return {
      name: t.name,
      mode: t.mode,
      colors: effectiveColors(t)
    };
  }

  function subscribe(fn) {
    if (typeof fn !== "function") return function () {};
    listeners.add(fn);
    return function () {
      listeners.delete(fn);
    };
  }

  /* ------------------------------------------------------------------ DOM hooks */
  function setupDocumentHooks() {
    if (typeof document === "undefined" || !document.documentElement) return;

    applyToDocument(document);

    // Coordinate cleanly with CourseHub's native #themeToggleBtn whether app.js is loaded or not
    document.addEventListener(
      "click",
      (e) => {
        const btn = e.target && typeof e.target.closest === "function" ? e.target.closest("#themeToggleBtn") : null;
        if (!btn) return;
        const attrMode = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        clickStartMode = attrMode;
      },
      true
    );

    document.addEventListener(
      "click",
      (e) => {
        const btn = e.target && typeof e.target.closest === "function" ? e.target.closest("#themeToggleBtn") : null;
        if (!btn) return;
        const currentAttrMode = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        if (clickStartMode !== null && currentAttrMode !== clickStartMode) {
          // app.js (or another handler) already flipped data-theme; sync our theme palette to match
          clickStartMode = null;
          const active = getActiveTheme();
          if (active.mode !== currentAttrMode) {
            const targetId = currentAttrMode === "dark" ? state.lastDarkId : state.lastLightId;
            setTheme(findThemeById(targetId) ? targetId : (currentAttrMode === "dark" ? DEFAULT_DARK_ID : DEFAULT_LIGHT_ID));
          } else {
            applyToDocument(document);
          }
        } else {
          // No native handler flipped data-theme; toggle ourselves
          clickStartMode = null;
          toggleMode();
        }
      },
      false
    );

    if (typeof MutationObserver === "function") {
      observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.type === "attributes" && m.attributeName === "data-theme") {
            const attrMode = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
            const active = getActiveTheme();
            if (attrMode !== active.mode) {
              const targetId = attrMode === "dark" ? state.lastDarkId : state.lastLightId;
              setTheme(findThemeById(targetId) ? targetId : (attrMode === "dark" ? DEFAULT_DARK_ID : DEFAULT_LIGHT_ID));
            }
            break;
          }
        }
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
    }
  }

  setupDocumentHooks();

  LH.themes = {
    THEME_COLOR_KEYS,
    BUILTIN_THEMES,
    listThemes,
    getAppearance,
    getActiveTheme,
    effectiveColors,
    setTheme,
    toggleMode,
    setColorOverride,
    resetOverrides,
    setSerifTitles,
    parseThemeFile,
    importThemeJson,
    deleteCustomTheme,
    exportActiveTheme,
    computeOnAccent,
    themeCssVars,
    applyToDocument,
    subscribe
  };
})();

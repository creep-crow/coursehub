/* Unit & jsdom tests for assets/harness/themes.js (LH.themes). */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const H = require("./_load.cjs");
const { assert } = H;

const jsdom = H.tryRequire("jsdom");

function hexContrast(a, b) {
  const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const lum = (h) => {
    const [r, g, bl] = rgb(h).map((c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const l1 = lum(a);
  const l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function loadThemes(extra) {
  const ctx = H.createContext(extra);
  H.loadModules(ctx, ["themes"]);
  return { ctx, themes: ctx.LearnHarness.themes };
}

H.test("1. All 10 built-in presets exist and validate via parseThemeFile", () => {
  const { themes } = loadThemes();
  assert.equal(themes.THEME_COLOR_KEYS.length, 12);
  assert.deepEqual(Array.from(themes.THEME_COLOR_KEYS), [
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

  const expectedIds = [
    "oxford-light",
    "graphite-dark",
    "catppuccin-latte",
    "catppuccin-frappe",
    "catppuccin-macchiato",
    "catppuccin-mocha",
    "rose-pine",
    "rose-pine-dawn",
    "gruvbox-dark",
    "nvchad-onedark"
  ];
  assert.equal(themes.BUILTIN_THEMES.length, 10);
  assert.deepEqual(
    Array.from(themes.BUILTIN_THEMES, (t) => t.id),
    expectedIds
  );

  for (const preset of themes.BUILTIN_THEMES) {
    assert.equal(preset.builtin, true);
    assert.ok(preset.name && preset.nameZh, `Missing name/nameZh for ${preset.id}`);
    const parsed = themes.parseThemeFile({
      name: preset.name,
      mode: preset.mode,
      colors: preset.colors
    });
    assert.equal(parsed.ok, true, `Preset ${preset.id} failed parseThemeFile: ${parsed.error}`);
  }
});

H.test("2. Built-in presets meet WCAG legibility for text, onAccent, and status pills", () => {
  const { themes } = loadThemes();
  for (const preset of themes.BUILTIN_THEMES) {
    const c = preset.colors;
    assert.ok(hexContrast(c.text, c.background) >= 4.5, `${preset.id}: text vs background contrast too low`);
    assert.ok(hexContrast(c.text, c.surface) >= 4.5, `${preset.id}: text vs surface contrast too low`);
    assert.ok(hexContrast(c.textMuted, c.surface) >= 3.5, `${preset.id}: textMuted vs surface contrast too low`);
    const onAccent = themes.computeOnAccent(c.accent);
    assert.ok(hexContrast(onAccent, c.accent) >= 4.5, `${preset.id}: onAccent contrast too low`);
    const vars = themes.themeCssVars(c, preset.mode);
    assert.ok(hexContrast(vars["--lh-held-text"], c.surface) >= 4.5, `${preset.id}: --lh-held-text contrast too low`);
    assert.ok(hexContrast(vars["--lh-edge-text"], c.surface) >= 4.5, `${preset.id}: --lh-edge-text contrast too low`);
  }
});

H.test("3. parseThemeFile rejects invalid JSON, bad fields, missing keys, bad hex with explicit field names", () => {
  const { themes } = loadThemes();
  const base = themes.BUILTIN_THEMES[0];

  const badJson = themes.parseThemeFile("{broken json");
  assert.equal(badJson.ok, false);
  assert.match(badJson.error, /JSON/i);

  const badName = themes.parseThemeFile({ name: "---", mode: "light", colors: base.colors });
  assert.equal(badName.ok, false);
  assert.match(badName.error, /\bname\b/);

  const badMode = themes.parseThemeFile({ name: "My Theme", mode: "sepia", colors: base.colors });
  assert.equal(badMode.ok, false);
  assert.match(badMode.error, /\bmode\b/);

  const missingColors = themes.parseThemeFile({ name: "My Theme", mode: "light" });
  assert.equal(missingColors.ok, false);
  assert.match(missingColors.error, /\bcolors\b/);

  const missingAccent = Object.assign({}, base.colors);
  delete missingAccent.accent;
  const rMissingKey = themes.parseThemeFile({ name: "My Theme", mode: "light", colors: missingAccent });
  assert.equal(rMissingKey.ok, false);
  assert.ok(rMissingKey.error.includes("colors.accent"), `Expected colors.accent in: ${rMissingKey.error}`);

  const badHexColors = Object.assign({}, base.colors, { warning: "orange" });
  const rBadHex = themes.parseThemeFile({ name: "My Theme", mode: "light", colors: badHexColors });
  assert.equal(rBadHex.ok, false);
  assert.ok(rBadHex.error.includes("colors.warning"), `Expected colors.warning in: ${rBadHex.error}`);
});

H.test("4. parseThemeFile normalizes #rgb shorthand to lowercase #rrggbb", () => {
  const { themes } = loadThemes();
  const base = themes.BUILTIN_THEMES[0];
  const colors = Object.assign({}, base.colors, { accent: "#ABC", surface: "#FFF" });
  const res = themes.parseThemeFile(JSON.stringify({ name: "短期主题 Test", mode: "light", colors }));
  assert.equal(res.ok, true);
  assert.equal(res.theme.colors.accent, "#aabbcc");
  assert.equal(res.theme.colors.surface, "#ffffff");
});

H.test("5. setTheme and toggleMode remember lastLightId and lastDarkId & sync CourseHub.storage", () => {
  const hubWrites = [];
  const { ctx, themes } = loadThemes({
    CourseHub: {
      storage: {
        set(k, v) {
          hubWrites.push([k, v]);
        }
      }
    }
  });

  assert.equal(themes.getActiveTheme().id, "oxford-light");

  themes.setTheme("rose-pine-dawn");
  assert.equal(themes.getAppearance().lastLightId, "rose-pine-dawn");

  themes.setTheme("catppuccin-mocha");
  assert.equal(themes.getActiveTheme().id, "catppuccin-mocha");
  assert.equal(themes.getAppearance().lastDarkId, "catppuccin-mocha");
  assert.deepEqual(hubWrites[hubWrites.length - 1], ["theme", "dark"]);

  const flippedLight = themes.toggleMode();
  assert.equal(flippedLight.id, "rose-pine-dawn");
  assert.deepEqual(hubWrites[hubWrites.length - 1], ["theme", "light"]);

  const flippedDark = themes.toggleMode();
  assert.equal(flippedDark.id, "catppuccin-mocha");

  const saved = JSON.parse(ctx.localStorage.getItem("lh:appearance"));
  assert.equal(saved.themeId, "catppuccin-mocha");
  assert.equal(saved.lastLightId, "rose-pine-dawn");
  assert.equal(saved.lastDarkId, "catppuccin-mocha");
});

H.test("6. setColorOverride & resetOverrides persist across setTheme switches", () => {
  const { themes } = loadThemes();
  themes.setColorOverride("accent", "#ABC");
  assert.equal(themes.effectiveColors().accent, "#aabbcc");

  themes.setTheme("gruvbox-dark");
  assert.equal(themes.effectiveColors().accent, "#aabbcc");
  assert.equal(themes.effectiveColors().background, "#1d2021");

  themes.setColorOverride("accent", null);
  assert.equal(themes.effectiveColors().accent, "#83a598");

  themes.setColorOverride("code", "#ff00aa");
  assert.equal(themes.effectiveColors().code, "#ff00aa");
  themes.resetOverrides();
  assert.deepEqual(Object.assign({}, themes.getAppearance().overrides), {});
  assert.equal(themes.effectiveColors().code, "#fabd2f");

  assert.throws(() => themes.setColorOverride("notAKey", "#112233"));
  assert.throws(() => themes.setColorOverride("accent", "not-hex"));
});

H.test("7. exportActiveTheme bakes overrides in; importThemeJson round-trips & handles slug collisions", () => {
  const { themes } = loadThemes();
  themes.setTheme("oxford-light");
  themes.setColorOverride("accent", "#123456");

  const exported = themes.exportActiveTheme();
  assert.equal(exported.name, "Oxford Vellum");
  assert.equal(exported.mode, "light");
  assert.equal(exported.colors.accent, "#123456");

  // Importing with the same name as builtin must NOT overwrite builtin and should suffix -2, -3
  const imp1 = themes.importThemeJson(JSON.stringify(exported));
  assert.equal(imp1.ok, true);
  assert.equal(imp1.theme.id, "oxford-vellum");
  assert.equal(imp1.theme.builtin, false);
  assert.equal(themes.getActiveTheme().id, "oxford-vellum");

  const imp2 = themes.importThemeJson(exported);
  assert.equal(imp2.ok, true);
  assert.equal(imp2.theme.id, "oxford-vellum-2");

  const imp3 = themes.importThemeJson(exported);
  assert.equal(imp3.ok, true);
  assert.equal(imp3.theme.id, "oxford-vellum-3");

  // Builtin id collision check (e.g. name "Oxford Light")
  const impBuiltinCollision = themes.importThemeJson(
    Object.assign({}, exported, { name: "Oxford Light" })
  );
  assert.equal(impBuiltinCollision.ok, true);
  assert.equal(impBuiltinCollision.theme.id, "oxford-light-2");
  assert.ok(themes.listThemes().some((t) => t.id === "oxford-light" && t.builtin === true));
});

H.test("8. deleteCustomTheme refuses built-in themes and falls back cleanly when active", () => {
  const { themes } = loadThemes();
  assert.equal(themes.deleteCustomTheme("oxford-light"), false);
  assert.equal(themes.deleteCustomTheme("nonexistent"), false);

  const baseDark = themes.BUILTIN_THEMES.find((t) => t.id === "graphite-dark");
  const imp = themes.importThemeJson({
    name: "Midnight Ink",
    mode: "dark",
    colors: baseDark.colors
  });
  assert.equal(imp.ok, true);
  assert.equal(themes.getActiveTheme().id, "midnight-ink");

  assert.equal(themes.deleteCustomTheme("midnight-ink"), true);
  assert.equal(themes.getActiveTheme().id, "graphite-dark");
  assert.equal(themes.listThemes().some((t) => t.id === "midnight-ink"), false);
});

H.test("9. computeOnAccent picks #0b1120 on light accents and #ffffff on dark accents", () => {
  const { themes } = loadThemes();
  assert.equal(themes.computeOnAccent("#ffffff"), "#0b1120");
  assert.equal(themes.computeOnAccent("#7aa2f7"), "#0b1120");
  assert.equal(themes.computeOnAccent("#f9e2af"), "#0b1120");
  assert.equal(themes.computeOnAccent("#000000"), "#ffffff");
  assert.equal(themes.computeOnAccent("#1e4fd6"), "#ffffff");
  assert.equal(themes.computeOnAccent("#be123c"), "#ffffff");
});

H.test("10. themeCssVars outputs all CourseHub core and Harness tokens", () => {
  const { themes } = loadThemes();
  const oxford = themes.BUILTIN_THEMES[0];
  const vars = themes.themeCssVars(oxford.colors, oxford.mode);
  const required = [
    "--bg-primary",
    "--bg-secondary",
    "--bg-tertiary",
    "--bg-accent-soft",
    "--bg-proof",
    "--text-primary",
    "--text-secondary",
    "--text-muted",
    "--border-color",
    "--border-strong",
    "--brand-primary",
    "--brand-secondary",
    "--brand-hover",
    "--accent-amber",
    "--accent-emerald",
    "--accent-rose",
    "--lh-bg",
    "--lh-surface",
    "--lh-surface-hover",
    "--lh-well-bg",
    "--lh-border",
    "--lh-text",
    "--lh-muted",
    "--lh-accent",
    "--lh-on-accent",
    "--lh-ink-strong",
    "--lh-ink-italic",
    "--lh-ink-code",
    "--lh-held",
    "--lh-held-text",
    "--lh-held-soft",
    "--lh-edge",
    "--lh-edge-text",
    "--lh-edge-soft",
    "--lh-repair",
    "--lh-repair-soft",
    "--lh-goal",
    "--lh-goal-soft",
    "--lh-canvas-bg",
    "--lh-dock-bg",
    "--lh-dock-border",
    "--lh-float-bg"
  ];
  for (const key of required) {
    assert.ok(typeof vars[key] === "string" && vars[key].length > 0, `Missing CSS var ${key}`);
  }
  assert.equal(vars["--bg-primary"], "#f7f8fa");
  assert.equal(vars["--lh-bg"], "#f7f8fa");
  assert.equal(vars["--lh-on-accent"], "#ffffff");
});

H.test("11. applyToDocument sets CSS vars, data-theme, data-lh-theme, and data-lh-serif in jsdom", () => {
  if (!jsdom) {
    console.log("SKIP jsdom test (jsdom not installed)");
    return;
  }
  const { JSDOM } = jsdom;
  const dom = new JSDOM('<!doctype html><html><body><button id="themeToggleBtn"></button></body></html>', {
    url: "https://coursehub.local/",
    runScripts: "outside-only"
  });
  const win = dom.window;
  Object.defineProperty(win, "localStorage", { value: H.createStorage(), configurable: true });
  win.eval(fs.readFileSync(path.join(H.ROOT, "assets/harness/themes.js"), "utf8"));

  const T = win.LearnHarness.themes;
  const root = win.document.documentElement;
  assert.equal(root.getAttribute("data-theme"), null);
  assert.equal(root.getAttribute("data-lh-theme"), "oxford-light");
  assert.equal(root.getAttribute("data-lh-serif"), "1");
  assert.equal(root.style.getPropertyValue("--bg-primary"), "#f7f8fa");

  T.setTheme("graphite-dark");
  assert.equal(root.getAttribute("data-theme"), "dark");
  assert.equal(root.getAttribute("data-lh-theme"), "graphite-dark");
  assert.equal(root.style.getPropertyValue("--bg-primary"), "#141414");
  const darkBtn = win.document.getElementById("themeToggleBtn");
  assert.equal(darkBtn.getAttribute("data-lh-icon-mode"), "dark");
  assert.ok(darkBtn.querySelector("svg"), "dark theme toggle must render inline svg");
  assert.equal(/[\u{1F300}-\u{1FAFF}\u2600-\u26FF]/u.test(darkBtn.textContent || ""), false);

  T.setSerifTitles(false);
  assert.equal(root.getAttribute("data-lh-serif"), "0");
  T.setSerifTitles(true);
  assert.equal(root.getAttribute("data-lh-serif"), "1");

  T.setTheme("oxford-light");
  assert.equal(root.hasAttribute("data-theme"), false);
  const lightBtn = win.document.getElementById("themeToggleBtn");
  assert.equal(lightBtn.getAttribute("data-lh-icon-mode"), "light");
  assert.ok(lightBtn.querySelector("svg"), "light theme toggle must render inline svg");
  assert.equal(/[\u{1F300}-\u{1FAFF}\u2600-\u26FF]/u.test(lightBtn.textContent || ""), false);
  dom.window.close();
});

H.test("12. Initial mode detects data-theme / coursehub_theme / legacy_course_theme when lh:appearance is absent", () => {
  if (!jsdom) {
    console.log("SKIP jsdom test (jsdom not installed)");
    return;
  }
  const { JSDOM } = jsdom;
  const dom = new JSDOM('<!doctype html><html data-theme="dark"><body></body></html>', {
    url: "https://coursehub.local/",
    runScripts: "outside-only"
  });
  const win = dom.window;
  Object.defineProperty(win, "localStorage", { value: H.createStorage(), configurable: true });
  win.eval(fs.readFileSync(path.join(H.ROOT, "assets/harness/themes.js"), "utf8"));
  assert.equal(win.LearnHarness.themes.getActiveTheme().id, "graphite-dark");
  dom.window.close();

  const ctx2 = H.createContext();
  ctx2.localStorage.setItem("legacy_course_theme", "dark");
  H.loadModules(ctx2, ["themes"]);
  assert.equal(ctx2.LearnHarness.themes.getActiveTheme().id, "graphite-dark");
});

H.test("13. #themeToggleBtn click & external data-theme mutation switch modes without infinite recursion", async () => {
  if (!jsdom) {
    console.log("SKIP jsdom test (jsdom not installed)");
    return;
  }
  const { JSDOM } = jsdom;
  const dom = new JSDOM('<!doctype html><html><body><button id="themeToggleBtn">🌙</button></body></html>', {
    url: "https://coursehub.local/",
    runScripts: "outside-only"
  });
  const win = dom.window;
  Object.defineProperty(win, "localStorage", { value: H.createStorage(), configurable: true });

  // Simulate app.js native handler toggling data-theme on click
  let appTheme = "light";
  const btn = win.document.getElementById("themeToggleBtn");
  btn.addEventListener("click", () => {
    appTheme = appTheme === "dark" ? "light" : "dark";
    if (appTheme === "dark") win.document.documentElement.setAttribute("data-theme", "dark");
    else win.document.documentElement.removeAttribute("data-theme");
  });

  win.eval(fs.readFileSync(path.join(H.ROOT, "assets/harness/themes.js"), "utf8"));
  const T = win.LearnHarness.themes;

  let notifyCount = 0;
  T.subscribe(() => {
    notifyCount++;
  });

  T.setTheme("catppuccin-latte");
  T.setTheme("catppuccin-mocha");
  T.setTheme("catppuccin-latte");
  notifyCount = 0;

  // Click #themeToggleBtn -> should flip to catppuccin-mocha cleanly
  btn.click();
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(T.getActiveTheme().id, "catppuccin-mocha");
  assert.equal(notifyCount, 1);

  // Click again -> should flip back to catppuccin-latte
  btn.click();
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(T.getActiveTheme().id, "catppuccin-latte");
  assert.equal(notifyCount, 2);

  // External data-theme mutation (as in browser check scripts) -> MutationObserver syncs smoothly
  win.document.documentElement.setAttribute("data-theme", "dark");
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(T.getActiveTheme().id, "catppuccin-mocha");
  assert.equal(notifyCount, 3);

  dom.window.close();
});

H.test("14. subscribe isolates throwing subscribers and supports unsubscribe", () => {
  const { themes } = loadThemes();
  const seen = [];
  const unsub1 = themes.subscribe(() => {
    throw new Error("boom");
  });
  const unsub2 = themes.subscribe((ev) => seen.push(ev.theme.id));

  themes.setTheme("rose-pine");
  assert.deepEqual(seen, ["rose-pine"]);

  unsub2();
  themes.setTheme("oxford-light");
  assert.deepEqual(seen, ["rose-pine"]);
  unsub1();
});

H.run();

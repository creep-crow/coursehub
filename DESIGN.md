# Design System: CourseHub — Bilingual Self-Study Course Center

**Role:** Academic Editorial Workstation  
**Scope:** Root Hub (`index.html`, `assets/core/*`), Course Manifests (`courses/*`), and AI Tutor & Knowledge Graph Workbench (`assets/harness/*`)

---

## 1. Visual Theme & Atmosphere

CourseHub is calibrated as an **Academic Editorial Workstation**: a calm, disciplined, high-contrast study environment uniting classical academic vellum clarity in light mode with focused studio precision in dark mode. Every element earns its place through pedagogical utility—clear typographic hierarchy, distraction-free reading measures, and crisp structural hairlines.

### 4-Dial Aesthetic Calibration

| Dial | Level | Specification |
| :--- | :---: | :--- |
| **Creativity** | `7` | Expressive editorial serif headlines (`Instrument Serif` / `Fraunces`) paired with geometric humanist prose (`Plus Jakarta Sans` / `Outfit`), asymmetric Bento grids, monochrome inline SVG iconography, and zero pictographic emoji clutter. |
| **Density** | `6` | Balanced daily study and workstation density: comfortable `65ch–68ch` reading columns for mathematical proofs and prose alongside compact, `tabular-nums` course telemetry and workbench controls. |
| **Variance** | `7` | Offset asymmetric layouts: split-screen Hero, 12-column Bento landing grid, and 2-column editorial chapter grid. Symmetrical 3-equal-card rows and centered Heroes are banned. |
| **Motion Intent** | `6` | Fluid spring-physics transitions and tactile micro-interactions (`cubic-bezier(0.22, 1, 0.36, 1)`), staggered card reveals, and skeletal shimmer loaders, strictly confined to GPU-composited properties and honoring `prefers-reduced-motion`. |

---

## 2. Color Palette & Roles

CourseHub ships two built-in neutral-disciplined themes—**Oxford Vellum (`oxford-light`)** and **Graphite Studio (`graphite-dark`)**—governed by a strict **single-accent discipline** (`< 80%` HSL saturation) with zero pure black (`#000000`) and zero neon or purple glows.

### Oxford Vellum Light (`oxford-light`)

- **Oxford Vellum** (`#F7F8FA`) — Primary canvas background (`--bg-primary`); cool-neutral archival paper surface.
- **Pure Vellum Surface** (`#FFFFFF`) — Elevated card, modal, sidebar, and container fill (`--bg-secondary`).
- **Slate Mist Well** (`#EEF1F6`) — Recessed surfaces, code/input wells, and secondary button resting fills (`--bg-tertiary`, `--lh-well-bg`).
- **Archival Hairline** (`#DFE3EA`) — `1px` structural card borders, table rules, and section dividers (`--border-color`).
- **Pressed Pewter Border** (`#C5CCD8`) — Emphasized borders, interactive hover hairlines, and input outlines (`--border-strong`).
- **Obsidian Scholar Ink** (`#161922`) — Primary headings, theorem titles, and high-contrast body ink (`--text-primary`). Never pure black `#000000`.
- **Graphite Slate** (`#374151`) — Secondary prose, bilingual commentary, and extended explanations (`--text-secondary`).
- **Muted Pewter** (`#5F6775`) — Metadata, timestamps, chapter indices, and muted helper labels (`--text-muted`).
- **Oxford Cobalt** (`#1E4FD6`) — Single primary accent (`< 80%` saturation) for primary CTAs, active navigation indicators, links, and focus rings (`--brand-primary`).
- **Royal Cobalt** (`#173FB0`) — Primary accent hover state (`--brand-hover`).
- **Deep Indigo Slate** (`#2B459E`) — Secondary brand anchor (`--brand-secondary`).
- **Cobalt Wash** (`rgba(30, 79, 214, 0.10)`) — Active tab, badge, and highlight tint (`--bg-accent-soft`).
- **Vellum On-Accent** (`#FFFFFF`) — High-contrast foreground ink on solid Oxford Cobalt buttons (`--lh-on-accent`).
- **Diffused Ink Shadow** (`rgba(15, 23, 42, 0.04)` / `0.06` / `0.08`) — Background-tinted elevation shadows (`--shadow-sm`, `--shadow-md`, `--shadow-lg`).

### Graphite Studio Dark (`graphite-dark`)

- **Graphite Studio Canvas** (`#141414`) — Primary dark canvas background (`--bg-primary`); off-black charcoal, never pure black `#000000`.
- **Elevated Charcoal Surface** (`#1C1C1C`) — Card, panel, and modal container fill (`--bg-secondary`).
- **Recessed Carbon Well** (`#242424`) — Recessed wells, hover tiles, and secondary interactive fills (`--bg-tertiary`; `#1E1E1E` for `--lh-well-bg`).
- **Carbon Hairline** (`#383838`) — `1px` structural borders and dividers (`--border-color`).
- **Ash Hairline** (`#4D4D4D`) — Emphasized borders and interactive hover strokes (`--border-strong`).
- **Vellum Chalk** (`#E6E6E6`) — Primary headings and body text (`--text-primary`).
- **Silver Mist** (`#C2C5CC`) — Secondary prose and mathematical commentary (`--text-secondary`).
- **Muted Graphite** (`#8D8D8D`) — Metadata, timestamps, and secondary captions (`--text-muted`).
- **Periwinkle Cobalt** (`#7AA2F7`) — Single dark-mode accent (`< 80%` saturation) for CTAs, active indicators, and focus rings (`--brand-primary`).
- **Soft Periwinkle** (`#9AB9FA`) — Primary accent hover state (`--brand-hover`).
- **Pale Periwinkle** (`#98B4F8`) — Secondary brand anchor (`--brand-secondary`).
- **Periwinkle Wash** (`rgba(122, 162, 247, 0.16)`) — Active pill and highlight tint (`--bg-accent-soft`).
- **Midnight Slate Ink** (`#0B1120`) — High-contrast foreground ink on solid Periwinkle Cobalt buttons (`--lh-on-accent`).
- **Carbon Elevation Shadow** (`rgba(10, 12, 18, 0.28)` / `0.36` / `0.48`) — Background-tinted dark shadows (`--shadow-sm`, `--shadow-md`, `--shadow-lg`).

### Pedagogical Semantic Accents & Callouts

- **Burnished Amber** (`#B45309` light / `#F59E0B` dark) — Inline code ink (`--lh-ink-code`), intuition prompts, and warning accents (`--accent-amber`); paired with **Amber Vellum Tint** (`#FDF8EB` light / `#262016` dark) for intuition blocks (`--bg-intuition`).
- **Scholar Emerald** (`#047857` light / `#22C55E` dark) — Mastered progress, verified solutions, and success feedback (`--accent-emerald`); paired with **Sage Paper Tint** (`#EFFAF5` light / `#16241D` dark) for solution blocks (`--bg-solution`).
- **Crimson Margin** (`#BE123C` light / `#EF4444` dark) — Pitfall warnings, validation errors, and destructive state alerts (`--accent-rose`); paired with **Rose Margin Tint** (`#FEF2F4` light / `#29181B` dark) for trap callouts (`--bg-trap`).
- **Proof Neutral Tint** (`#F9FAFC` light / `#181818` dark) — Formal theorem and proof enclosure background (`--bg-proof`).

---

## 3. Typography Rules

Typography pairs expressive modern academic serifs for editorial titles with crisp humanist sans-serif prose and technical monospace telemetry.

- **Display / Editorial Titles (`--lh-font-title`):** `"Instrument Serif", "Fraunces", "Noto Serif SC", "Source Han Serif SC", serif`
  - **Treatment:** Tight tracking (`-0.025em`), compressed leading (`1.1`–`1.15`), fluid sizing via `clamp(1.75rem, 3.2vw, 2.75rem)`, hierarchy driven by contrast and form rather than oversized text.
  - **Scope:** Reserved for editorial headers (`.hero-banner h2`, `.chapter-hero h2`, `.lh-goal-heading`). Never used in compact utility toolbars, data tables, or dense telemetry panels.
- **Body / UI Prose (`--lh-font-prose`):** `"Plus Jakarta Sans", "Outfit", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`
  - **Treatment:** Relaxed leading (`1.65`), `1rem` (`16px`) baseline (`14px` absolute minimum for compact labels), optimal **`65ch–68ch`** reading measure across lecture notes, definitions, and AI tutor responses (`.lh-turn-prose`).
- **Monospace & Numerical Telemetry (`--lh-font-mono`):** `"JetBrains Mono", "Cascadia Mono", "Consolas", ui-monospace, monospace`
  - **Treatment:** Used for C/C++ code blocks, math/command tokens, course codes, typographic chapter indices (`01`, `02`, …), and workbench telemetry.
  - **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` to all progress counters, mastery percentages, step indicators, token counts, and stats grids (`.lh-stats-*`).
- **Banned Fonts:**
  - `Inter` is strictly **BANNED** across all CSS and UI contexts.
  - Generic/system-default serifs (`Georgia`, `Cambria`, `Times New Roman`, `Garamond`, `Palatino`) are strictly **BANNED**.

---

## 4. Component Stylings

- **Buttons:** Flat surfaces with tactile active feedback (`transform: scale(0.98)` on `:active`, subtle `-1px` lift or border/background shift on `:hover`). Primary buttons use solid single-accent fill (`--brand-primary`) with `--lh-on-accent` foreground ink; secondary buttons use hairline borders (`1px solid var(--border-color)`). Zero neon outer glows and zero custom mouse cursors.
- **Cards & Containers:** Crisp `1px` hairline border (`var(--border-color)`), elevated surface (`var(--bg-secondary)`), consistent radii (`6px` small, `10px` medium, `14px` large), and diffused background-tinted shadows (`0 10px 24px -8px rgba(15, 23, 42, 0.06)` light / `rgba(10, 12, 18, 0.36)` dark). High-density lists and nested proof steps use `border-top` dividers or negative space rather than nested card boxes.
- **Inputs & Forms:** Labels positioned cleanly above inputs with a `0.5rem` vertical gap, optional muted helper text, inline contextual error messages below in Crimson Margin (`#BE123C` / `#EF4444`), and a crisp single-accent focus ring (`2px` offset). Floating labels are banned.
- **Loaders:** Skeletal shimmer bars (`.lh-loading`) matching target container dimensions and corner radii, animated exclusively via `transform` and `opacity` — circular spinners are banned.
- **Empty & Error States:** Empty states render composed monochrome inline SVG illustrations (`stroke="currentColor"`, `stroke-width="1.75"`, `aria-hidden="true"`) paired with actionable study guidance — never bare `"No data"` text. Errors provide inline contextual recovery actions.
- **Iconography & Zero-Emoji Standard:** All UI chrome, navigation entries, callout badges, and course manifests use monochrome inline SVGs (`16px`–`18px`, `stroke="currentColor"`, `stroke-width="1.75"`) or crisp typographic characters (`CH`, `01`–`15`, `∑`, `C`, `∫`). Pictographic emojis are prohibited.

---

## 5. Layout & Responsive Principles

- **Grid-First Architecture:** All structural regions use native CSS Grid—flexbox `calc()` percentage hacks are banned.
- **Asymmetric Split Hero:** The landing Hero separates left-aligned editorial title, bilingual summary, and **1** primary CTA from a right-aligned structured telemetry/study-index zone. Zero text overlaps media or cards; zero filler scroll-down chrome.
- **12-Column Bento Home Grid:** Course selection and hub overview cards use an asymmetric 12-column CSS Grid (e.g., weighted `7fr / 5fr` or multi-span Bento tiles), eliminating generic 3-equal-card feature rows.
- **2-Column Editorial Chapter Grid:** Chapter views arrange primary `65ch–68ch` reading columns alongside complementary companion panels, theorem summaries, or interactive sandboxes.
- **2-Column Collapsible AI Tutor Workbench:** The AI Tutor workbench (`#/course/harness`) pairs a wide primary derivation stream (or goal launcher) on the left with a single `332px` sticky right rail combining **Sessions** and the **Dependency Map** as vertically stacked accordions; the unified rail collapses cleanly to full-width stream mode via the workbench header toggle or the Settings -> Appearance preference (`lh:wb_rail_collapsed`).
- **Containment & Viewport Height:** Main workspace shells are constrained within `max-width: 1400px` centered with responsive horizontal gutters (`1rem` mobile, `2rem` tablet, `4rem` desktop). Full-height drawers, side rails, and workbench views use `min-height: 100dvh` (`100dvh` with `100vh` fallback where needed, never bare `h-screen`).
- **Responsive Collapse & Touch Discipline:**
  - Below `< 768px` (and `<= 600px` for dense workbench toolbars), all multi-column grids strictly collapse to a single column (`width: 100%`) with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
  - All interactive buttons, nav links, and toggles enforce `>= 44px` minimum touch target dimensions on mobile viewports.
  - **Verification Viewports:** Every route (`#/`, `#/<course>`, `#/<course>/<ch>`, `#/<course>/harness`) must be verified at **`375px`**, **`768px`**, and **`1440px`** in both Oxford Vellum Light and Graphite Studio Dark.

---

## 6. Motion & Interaction

- **Spring Physics Easing:** Default UI transitions use spring-like deceleration (`cubic-bezier(0.22, 1, 0.36, 1)` approximating `stiffness: 100, damping: 20`). Linear easing is reserved out of interactive UI.
- **Staggered Card Reveal:** Course cards, Bento tiles, and list items reveal sequentially via lightweight cascaded delays (`animation-delay: calc(var(--index, 0) * 60ms)` capped cleanly) rather than abrupt simultaneous pop-in.
- **Hardware-Accelerated Properties Only:** Animations mutate **exclusively** `transform` and `opacity` (plus non-layout-shifting `background-color` / `border-color` state transitions). Never animate `top`, `left`, `width`, `height`, or `padding`.
- **Reduced Motion Accessibility:** All entrance animations, hover lifts, and skeletal shimmers gracefully collapse under `@media (prefers-reduced-motion: reduce)`.

---

## 7. Anti-Patterns (Banned)

Treat any occurrence of the following as a design failure:

1. **No Pictographic Emojis:** Zero emojis anywhere in UI chrome, buttons, headings, course manifests (`courses/*/course.js`, `courses/registry.js`), CSS, or alt text.
2. **No Banned Fonts:** Zero `Inter`, and zero generic serifs (`Georgia`, `Cambria`, `Times New Roman`, `Garamond`, `Palatino`).
3. **No Pure Black:** Never use `#000000` or `#000` in backgrounds, ink, borders, or shadows.
4. **No Neon or Purple Glows:** Never use oversaturated accents (`>= 80%`), AI-purple gradients, or neon outer `box-shadow` halos.
5. **No Mixed Gray Temperatures or Hardcoded White Ink:** Keep neutral palettes strictly consistent per theme and use `--lh-on-accent` / semantic tokens rather than hardcoded `color: #fff` in workbench CSS.
6. **No External CDN Dependencies:** All styles, icons, and fonts degrade cleanly offline via local/system fallbacks without blocking external CDNs.
7. **No 3-Equal-Card Feature Rows & No Centered Heroes:** Maintain asymmetric split Heroes and 12-column Bento / 2-column editorial grids.
8. **No Overlapping Elements or `z-index` Spam:** Reserve `z-index` strictly for sticky Navbar/Header, Sidebars, Modals, and Overlays.
9. **No Circular Spinners & No `h-screen` Traps:** Use skeletal shimmers only and `min-height: 100dvh`.
10. **No Filler Chrome or AI Copy Clichés:** Ban `"Scroll to explore"`, bouncing chevrons, `"LABEL // YEAR"` tags, fabricated SLA metrics, and cliché copy (`"Elevate"`, `"Seamless"`, `"Unleash"`, `"Next-Gen"`, `"Revolutionize"`).

/* ============================================================================
 * Course: sas | J1SAS Sequences and Series — 6 Interactive Mathematical Labs
 *
 * Contract:
 *   CourseHub.registerLabs("sas", {
 *     renderLabForChapter(chKey),
 *     renderAllLabsView(),
 *     initActiveLabs(view),
 *     ...labHandlers
 *   })
 *
 * Design & Engineering Invariants:
 *   - Zero pictographic emojis (DESIGN.md §4 & §7.1); monochrome inline SVG only.
 *   - Theme CSS tokens only (Oxford Vellum Light & Graphite Studio Dark safe).
 *   - All DOM IDs prefixed with `sas_`; inline handlers call `window.APP_LABS.*`.
 *   - Strict numeric/domain validation, HTML escaping, and KaTeX re-rendering.
 * ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ helpers */
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  function fmt(v, digits = 6) {
    if (typeof v !== "number" || !Number.isFinite(v)) {
      if (v === Infinity) return "\\infty";
      if (v === -Infinity) return "-\\infty";
      return "—";
    }
    if (Math.abs(v) < 1e-14) return "0";
    const av = Math.abs(v);
    if (av >= 1e7 || av < 1e-5) return fmtSci(v, Math.min(digits, 4));
    const r = Math.round(v);
    if (Math.abs(v - r) < 1e-10) return String(r);
    const raw = v.toFixed(digits);
    const s = raw.includes(".") ? raw.replace(/0+$/, "").replace(/\.$/, "") : raw;
    return s === "-0" || s === "" ? "0" : s;
  }

  function fmtPlain(v, digits = 4) {
    if (typeof v !== "number" || !Number.isFinite(v)) return String(v);
    if (Math.abs(v) < 1e-14) return "0";
    const av = Math.abs(v);
    if (av >= 1e6 || av < 1e-4) return v.toExponential(Math.max(1, digits - 1));
    const r = Math.round(v);
    if (Math.abs(v - r) < 1e-10) return String(r);
    const raw = v.toFixed(digits);
    const s = raw.includes(".") ? raw.replace(/0+$/, "").replace(/\.$/, "") : raw;
    return s === "-0" || s === "" ? "0" : s;
  }

  function fmtSci(v, sig = 4) {
    if (typeof v !== "number" || !Number.isFinite(v)) return "—";
    if (v === 0) return "0";
    const av = Math.abs(v);
    if (av >= 1e-3 && av < 1e5) {
      const r = Math.round(v);
      if (Math.abs(v - r) < 1e-10) return String(r);
      return Number(v.toPrecision(sig)).toString();
    }
    const [mant, expPart] = v.toExponential(Math.max(1, sig - 1)).split("e");
    const exp = Number(expPart);
    return `${mant} \\times 10^{${exp}}`;
  }

  function readNum(id, fallback) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const raw = String(el.value == null ? "" : el.value).trim();
    if (raw === "") return NaN;
    const mSqrt = /^sqrt\(\s*([0-9]+(?:\.[0-9]+)?)\s*\)$/i.exec(raw);
    if (mSqrt) return Math.sqrt(Number(mSqrt[1]));
    return Number(raw);
  }

  function readStr(id, fallback) {
    const el = document.getElementById(id);
    if (!el || el.value == null || el.value === "") return fallback;
    return String(el.value);
  }

  function setGroupVisible(id, visible) {
    const el = document.getElementById(id);
    if (el && el.style) el.style.display = visible ? "" : "none";
  }

  function renderMath(el) {
    if (el && window.APP && typeof window.APP.renderMathInContainer === "function") {
      window.APP.renderMathInContainer(el);
    }
  }

  function bigGcd(a, b) {
    let x = a < 0n ? -a : a;
    let y = b < 0n ? -b : b;
    while (y !== 0n) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x === 0n ? 1n : x;
  }

  function numGcd(a, b) {
    let x = Math.abs(Math.trunc(a));
    let y = Math.abs(Math.trunc(b));
    while (y !== 0) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x || 1;
  }

  function bigIsqrt(n) {
    if (n < 0n) return -1n;
    if (n < 2n) return n;
    let x = 1n << BigInt((n.toString(2).length + 1) >> 1);
    while (true) {
      const y = (x + n / x) >> 1n;
      if (y >= x) return x;
      x = y;
    }
  }

  function strToRational(raw) {
    const s = String(raw == null ? "" : raw).trim();
    const m =
      /^([+-]?)(\d+)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(s) ||
      /^([+-]?)\.(\d+)(?:[eE]([+-]?\d+))?$/.exec(s);
    if (!m) return null;
    let neg, intPart, fracPart, exp;
    if (/^[+-]?\./.test(s)) {
      neg = m[1] === "-";
      intPart = "0";
      fracPart = m[2] || "";
      exp = m[3] ? parseInt(m[3], 10) : 0;
    } else {
      neg = m[1] === "-";
      intPart = m[2] || "0";
      fracPart = m[3] || "";
      exp = m[4] ? parseInt(m[4], 10) : 0;
    }
    if (!Number.isFinite(exp) || Math.abs(exp) > 30) return null;
    const digits = (intPart + fracPart).replace(/^0+/, "") || "0";
    if (digits === "0") return { n: 0n, d: 1n };
    let num = BigInt(digits);
    const scale = exp - fracPart.length;
    let den = 1n;
    if (scale >= 0) num *= 10n ** BigInt(scale);
    else den = 10n ** BigInt(-scale);
    if (neg) num = -num;
    const g = bigGcd(num, den);
    return { n: num / g, d: den / g };
  }

  function decimalToRational(val) {
    if (!Number.isFinite(val)) return null;
    return strToRational(Number(val.toPrecision(15)).toString()) || strToRational(val.toExponential(14));
  }

  function readRational(id, fallbackVal) {
    const el = document.getElementById(id);
    if (el && el.value != null) {
      const r = strToRational(String(el.value).trim());
      if (r) return r;
    }
    return decimalToRational(fallbackVal);
  }

  function ratCmpSq(pRat, cRat) {
    const lhs = pRat.n * pRat.n * cRat.d;
    const rhs = cRat.n * pRat.d * pRat.d;
    return lhs === rhs ? 0 : lhs < rhs ? -1 : 1;
  }

  function ratAdd(a, b) {
    const n = a.n * b.d + b.n * a.d;
    const d = a.d * b.d;
    const g = bigGcd(n, d);
    return { n: n / g, d: d / g };
  }

  function ratMul(a, b) {
    const n = a.n * b.n;
    const d = a.d * b.d;
    const g = bigGcd(n, d);
    return { n: n / g, d: d / g };
  }

  function ratDiv(a, b) {
    if (b.n === 0n) return null;
    const sign = b.n < 0n ? -1n : 1n;
    const n = sign * a.n * b.d;
    const d = sign * a.d * b.n;
    const g = bigGcd(n, d);
    return { n: n / g, d: d / g };
  }

  function ratToLatex(r) {
    if (!r) return "—";
    if (r.n.toString().length > 10 || r.d.toString().length > 10) return null;
    if (r.d === 1n) return r.n.toString();
    return `\\frac{${r.n.toString()}}{${r.d.toString()}}`;
  }

  function logFactorial(n) {
    let s = 0;
    for (let k = 2; k <= n; k++) s += Math.log(k);
    return s;
  }

  function svgIcon(name, size = 16) {
    const paths = {
      flask: '<path d="M9 3h6"/><path d="M10 3v5.5L5.2 17.6A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-2.9L14 8.5V3"/><path d="M7.5 14.5h9"/>',
      compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>',
      chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M21 20H3"/>',
      layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/>',
      sliders: '<line x1="4" y1="6" x2="20" y2="6"/><circle cx="9" cy="6" r="2"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="11" cy="18" r="2"/>',
      sigma: '<path d="M18 4H6l6 8-6 8h12"/>'
    };
    return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.flask}</svg>`;
  }

  function svgBox(w, h, inner, label) {
    return `<div style="overflow-x:auto;margin:12px 0;">
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label || "Mathematical visualization")}" style="max-width:100%;height:auto;background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:8px;display:block;font-family:var(--lh-font-mono,monospace);">
        ${inner}
      </svg>
    </div>`;
  }

  function errorBanner(msg) {
    return `<div style="padding:10px 14px;border-radius:6px;background:var(--bg-trap);border-left:3px solid var(--accent-rose);color:var(--accent-rose);font-weight:600;">${msg}</div>`;
  }

  function infoBox(borderVar, bgVar, html) {
    return `<div style="margin:10px 0;padding:12px 14px;border-radius:6px;background:var(${bgVar});border:1px solid var(--border-color);border-left:3px solid var(${borderVar});">${html}</div>`;
  }

  /* ==========================================================================
   * LAB 1 (Ch 1): Completeness & Rational Approximation Lab
   * ======================================================================== */
  function renderCh1Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>${svgIcon("compass", 18)} Ch 1 交互实验室：实数完备性、有理逼近与阿基米德稠密构造器 (Completeness &amp; Rational Approximation Lab)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>例 8、定理 6–7</strong> 与 <strong>Lecture 1 / Seminar 1 证明 2–4</strong>：探索集合 $E = \\{p \\in \\mathbb{Q} : p &gt; 0,\\ p^2 &lt; c\\}$ 与上界集 $F = \\{p \\in \\mathbb{Q} : p &gt; 0,\\ p^2 &gt; c\\}$，对比 Lecture 1 的 Rudin 有理步 $q = p - \\frac{p^2-c}{p+K}$（$c=2$ 时 $K=2$）与 Seminar 1 的牛顿步 $q = p - \\frac{p^2-c}{2p}$；并实时构造阿基米德阈值 $N$ 与区间 $(x, y)$ 内的有理数 $m/N \\in \\mathbb{Q}$。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label for="sas_ch1_c">目标常数 c (&gt; 0, 默认 2):</label>
            <input type="number" id="sas_ch1_c" class="lab-input" value="2" step="0.5" min="0.25" max="100" onchange="window.APP_LABS.runCh1Lab()" />
          </div>
          <div class="control-group">
            <label for="sas_ch1_p0">初始正有理数 p₀ (默认 2):</label>
            <input type="number" id="sas_ch1_p0" class="lab-input" value="2" step="0.25" min="0.1" max="100" onchange="window.APP_LABS.runCh1Lab()" />
          </div>
          <div class="control-group">
            <label for="sas_ch1_steps">迭代步数 Steps (1–8):</label>
            <input type="number" id="sas_ch1_steps" class="lab-input" style="min-width:80px;" value="5" min="1" max="8" onchange="window.APP_LABS.runCh1Lab()" />
          </div>
          <div class="control-group">
            <label for="sas_ch1_x">区间左端点 x:</label>
            <input type="number" id="sas_ch1_x" class="lab-input" style="min-width:105px;" value="1.414" step="0.001" onchange="window.APP_LABS.runCh1Lab()" />
          </div>
          <div class="control-group">
            <label for="sas_ch1_y">区间右端点 y (&gt; x):</label>
            <input type="number" id="sas_ch1_y" class="lab-input" style="min-width:105px;" value="1.415" step="0.001" onchange="window.APP_LABS.runCh1Lab()" />
          </div>
          <button type="button" class="lab-btn" onclick="window.APP_LABS.runCh1Lab()">运行构造 Compute</button>
        </div>
        <div class="lab-output" id="sas_ch1_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * LAB 2 (Ch 2): ε-N Convergence Tube & Growth-Rate Race Lab
   * ======================================================================== */
  function renderCh2Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>${svgIcon("chart", 18)} Ch 2 交互实验室：$\\varepsilon$-$N$ 收敛管道与阶数增长竞赛 (Convergence Tube &amp; Growth-Rate Race Lab)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定义 13、例 25–26</strong> 与 <strong>2023–26 真题 Q1</strong>：调节容差 $\\varepsilon &gt; 0$，核验闭式证明阈值 $N_{\\text{proof}}(\\varepsilon)$ 与实际尾段最小阈值 $N_{\\min}(\\varepsilon)$，直观观察数列点落入 $(L-\\varepsilon, L+\\varepsilon)$ 管道（或发散震荡拒绝进入管道），并对比 $n^s \\ll \\lambda^n \\ll n! \\ll n^n$ 增长阶梯。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label for="sas_ch2_seq">选择讲义/真题数列 Sequence:</label>
            <select id="sas_ch2_seq" class="lab-select" onchange="window.APP_LABS.runCh2Lab()">
              <option value="cos_n2">aₙ = cos(n) / n² → 0 (2023–24 Q1b)</option>
              <option value="rat_1000">aₙ = 1000n / (n² + 1) → 0 (2024–25 Q1c)</option>
              <option value="sin_2n">aₙ = sin(n) / 2ⁿ → 0 (2024–25 Q1d)</option>
              <option value="rat_quad">aₙ = (1 - 2n²) / (3n² + 1) → -2/3 (2023–24 Q1c(i))</option>
              <option value="nth_root">aₙ = n^(1/n) → 1 (Notes Ex 25 / 2024–25 Q2d)</option>
              <option value="pow_fact">aₙ = 10ⁿ / n! → 0 (Notes Ex 26(v) Growth Race)</option>
              <option value="sin_pi2">aₙ = sin(nπ / 2) [Divergent] (2023–24 Q1d)</option>
            </select>
          </div>
          <div class="control-group">
            <label for="sas_ch2_eps">容差 ε (0.0001 – 5):</label>
            <input type="number" id="sas_ch2_eps" class="lab-input" style="min-width:95px;" value="0.1" step="0.01" min="0.0001" max="5" onchange="window.APP_LABS.runCh2Lab()" />
          </div>
          <div class="control-group">
            <label for="sas_ch2_maxn">绘图项数 Max n (10–80):</label>
            <input type="number" id="sas_ch2_maxn" class="lab-input" style="min-width:85px;" value="35" min="10" max="80" onchange="window.APP_LABS.runCh2Lab()" />
          </div>
          <button type="button" class="lab-btn" onclick="window.APP_LABS.runCh2Lab()">绘制 ε-N 管道 Plot Tube</button>
        </div>
        <div class="lab-output" id="sas_ch2_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * LAB 3 (Ch 3): Monotone Recursion, e-Brackets, Stolz & limsup/liminf Lab
   * ======================================================================== */
  function renderCh3Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>${svgIcon("layers", 18)} Ch 3 交互实验室：单调递归、$e$-双边夹逼、Stolz 与上下极限可视化 (MCT, $e$-Brackets, Stolz &amp; $\\limsup$/$\\liminf$ Lab)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定理 14–16、引理 4、定理 21–22</strong> 与 <strong>2023–26 压轴题</strong>：三模式自由切换——(a) 递归数列 $a_{n+1}=\\sqrt{c+a_n}$ 的单调收敛三步曲；(b) $(1+1/n)^n &lt; e &lt; (1+1/n)^{n+1}$ 与 Stolz 定理 $\\frac{H_n}{\\ln n} \\to 1$；(c) 尾段上确界 $M_n=\\sup_{k\\ge n}a_k$ 与下确界 $m_n=\\inf_{k\\ge n}a_k$ 逼近 $\\limsup / \\liminf$。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label for="sas_ch3_mode">实验模式 Mode:</label>
            <select id="sas_ch3_mode" class="lab-select" onchange="window.APP_LABS.runCh3Lab()">
              <option value="mct">(a) 单调递归 aₙ₊₁ = √(c + aₙ) (2024–25 Q1f)</option>
              <option value="ebracket">(b) e-夹逼与 Stolz 定理 Hₙ/ln(n) → 1 (Thm 15 &amp; 2023–24 Q2c)</option>
              <option value="limsup">(c) 尾段确界 Mₙ, mₙ 与 limsup / liminf (Thm 21–22)</option>
            </select>
          </div>
          <div class="control-group" id="sas_ch3_grp_c">
            <label for="sas_ch3_c">递归常数 c (&gt; 0, 默认 2):</label>
            <input type="number" id="sas_ch3_c" class="lab-input" style="min-width:90px;" value="2" step="0.5" min="0.25" max="20" onchange="window.APP_LABS.runCh3Lab()" />
          </div>
          <div class="control-group" id="sas_ch3_grp_a1">
            <label for="sas_ch3_a1">首项 a₁ (≥ 0, 默认 √2 ≈ 1.414214):</label>
            <input type="number" id="sas_ch3_a1" class="lab-input" style="min-width:115px;" value="1.414214" step="0.2" min="0" max="20" onchange="window.APP_LABS.runCh3Lab()" />
          </div>
          <div class="control-group" id="sas_ch3_grp_osc" style="display:none;">
            <label for="sas_ch3_osc">振荡数列 Preset:</label>
            <select id="sas_ch3_osc" class="lab-select" onchange="window.APP_LABS.runCh3Lab()">
              <option value="osc_decay">aₙ = (-1)ⁿ(1 + 1/n)  [limsup = 1, liminf = -1]</option>
              <option value="osc_trig">aₙ = cos(nπ/3) + 2/n  [limsup = 1, liminf = -1]</option>
              <option value="osc_conv">aₙ = 2 + (-1)ⁿ/n  [limsup = liminf = 2]</option>
              <option value="osc_unb">aₙ = nπ cos(nπ)  [±∞, 2025–26 Q1d]</option>
            </select>
          </div>
          <div class="control-group">
            <label for="sas_ch3_n">项数 N (5–100):</label>
            <input type="number" id="sas_ch3_n" class="lab-input" style="min-width:80px;" value="20" min="5" max="100" onchange="window.APP_LABS.runCh3Lab()" />
          </div>
          <button type="button" class="lab-btn" onclick="window.APP_LABS.runCh3Lab()">运行分析 Analyze</button>
        </div>
        <div class="lab-output" id="sas_ch3_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * LAB 4 (Ch 4): Partial Sums, Riemann Rearrangement & Cauchy Product Lab
   * ======================================================================== */
  function renderCh4Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>${svgIcon("sigma", 18)} Ch 4 交互实验室：交错调和重排、黎曼目标逼近与柯西乘积发散反例 (Rearrangement &amp; Cauchy Product Lab)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>例 37、例 40、定理 29、定义 23、例 41</strong> 与 <strong>2024–25 Q2g</strong>：直观对比条件收敛级数原顺序部分和（$\\to \\ln 2$）、例 40 重排（$\\to \\frac{1}{2}\\ln 2$）及任意目标 $\\gamma \\in [-1, 2]$ 的贪心重排轨迹；并验证两个条件收敛级数 $\\sum \\frac{(-1)^{n-1}}{\\sqrt{n}}$ 的柯西乘积通项 $|c_n| \\ge \\frac{n-1}{n}$ 且 $|c_n| \\ge \\frac{2(n-1)}{n} \\ge 1$（趋近 $\\pi$ 而非 $0$）。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label for="sas_ch4_mode">实验模式 Mode:</label>
            <select id="sas_ch4_mode" class="lab-select" onchange="window.APP_LABS.runCh4Lab()">
              <option value="rearr">(a) 交错调和部分和、例 40 重排与黎曼目标 γ (Thm 29)</option>
              <option value="cauchy">(b) 柯西乘积发散反例 cₙ (Ex 41 &amp; 2024–25 Q2g)</option>
            </select>
          </div>
          <div class="control-group" id="sas_ch4_grp_gamma">
            <label for="sas_ch4_gamma">黎曼重排目标 γ (-1 至 2):</label>
            <input type="number" id="sas_ch4_gamma" class="lab-input" style="min-width:95px;" value="1.0" step="0.1" min="-1" max="2" onchange="window.APP_LABS.runCh4Lab()" />
          </div>
          <div class="control-group">
            <label for="sas_ch4_n">计算项数 N (6–80):</label>
            <input type="number" id="sas_ch4_n" class="lab-input" style="min-width:85px;" value="30" min="6" max="80" onchange="window.APP_LABS.runCh4Lab()" />
          </div>
          <button type="button" class="lab-btn" onclick="window.APP_LABS.runCh4Lab()">运行演算 Run Simulation</button>
        </div>
        <div class="lab-output" id="sas_ch4_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * LAB 5 (Ch 5): Series Convergence Test Workbench
   * ======================================================================== */
  function renderCh5Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>${svgIcon("sliders", 18)} Ch 5 交互实验室：级数敛散性五大判别法联合诊断工作台 (Series Convergence Test Workbench)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定理 31–36、例 42–45</strong> 与 <strong>2023–26 级数判别真题</strong>：选择经典级数并调节参数，并行运行 <strong>项趋零（Null）、比值（Ratio）、根值（Root）、莱布尼茨（Leibniz）与柯西凝聚（Cauchy Condensation）</strong> 五大判别法，给出绝对收敛 / 条件收敛 / 发散的严格三分类结论与部分和可视化。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label for="sas_ch5_preset">选择级数 Series Preset:</label>
            <select id="sas_ch5_preset" class="lab-select" onchange="window.APP_LABS.onCh5PresetChange()">
              <option value="log_p">∑ 1 / (k (ln k)^p)  [k ≥ 2] (Ex 45 &amp; 2025–26 Q2c)</option>
              <option value="krk">∑ k r^k  [k ≥ 1] (Ex 43)</option>
              <option value="cn_fact">∑ c^n / n!  [n ≥ 1] (2024–25 Q2e)</option>
              <option value="alt_p">∑ (-1)^(n-1) / n^p  [n ≥ 1] (Ex 44 &amp; 2024–25 Q2f)</option>
              <option value="six_nn">∑ c^n / n^n  [n ≥ 1] (2025–26 Q2e at c = 6)</option>
              <option value="null_trap">∑ (-1)^n / n^(1/n)  [n ≥ 1] (2024–25 Q2d Null Trap)</option>
            </select>
          </div>
          <div class="control-group" id="sas_ch5_grp_param">
            <label id="sas_ch5_param_label" for="sas_ch5_param">参数 p / r / c:</label>
            <input type="number" id="sas_ch5_param" class="lab-input" style="min-width:95px;" value="1" step="0.25" onchange="window.APP_LABS.runCh5Lab()" />
          </div>
          <div class="control-group">
            <label for="sas_ch5_n">展示项数 N (6–60):</label>
            <input type="number" id="sas_ch5_n" class="lab-input" style="min-width:85px;" value="20" min="6" max="60" onchange="window.APP_LABS.runCh5Lab()" />
          </div>
          <button type="button" class="lab-btn" onclick="window.APP_LABS.runCh5Lab()">运行联合诊断 Run Tests</button>
        </div>
        <div class="lab-output" id="sas_ch5_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * LAB 6 (Ch 6): Cauchy-Hadamard Power Series & Taylor Approximator Lab
   * ======================================================================== */
  function renderCh6Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>${svgIcon("flask", 18)} Ch 6 交互实验室：Cauchy–Hadamard 收敛半径分析与泰勒多项式逼近器 (Power Series &amp; Taylor Lab)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定理 37–42、例 47–54</strong> 与 <strong>2023–26 幂级数压轴题</strong>：(a) 可视化 $|a_n|^{1/n}$ 的双支振荡与上极限 $\\rho = \\limsup |a_n|^{1/n}$、收敛半径 $R = 1/\\rho$ 及双端点敛散判定（含 2024–25 Q2h）；(b) 绘制常见函数及例 53 柯西乘积 $e^{-3x}\\cos(2x)$ 的 $N$ 阶麦克劳林多项式 $T_N(x)$ 与精确曲线对比。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label for="sas_ch6_mode">实验模式 Mode:</label>
            <select id="sas_ch6_mode" class="lab-select" onchange="window.APP_LABS.runCh6Lab()">
              <option value="ch_radius">(a) Cauchy–Hadamard 半径与端点诊断 (Thm 38 &amp; 23–26 Exams)</option>
              <option value="taylor">(b) 麦克劳林 / 泰勒 N 阶多项式逼近绘图 (Sec 4.6–4.7)</option>
            </select>
          </div>
          <div class="control-group" id="sas_ch6_grp_ps">
            <label for="sas_ch6_ps">幂级数 Power Series:</label>
            <select id="sas_ch6_ps" class="lab-select" onchange="window.APP_LABS.runCh6Lab()">
              <option value="q24_2h">∑ [(3 + (-1)ⁿ)ⁿ / n] xⁿ  (2024–25 Q2h, R = 1/4)</option>
              <option value="q23_2d">∑ [2ⁿ / (n + 1)] xⁿ  (2023–24 Q2d, R = 1/2)</option>
              <option value="q25_2f">∑ xⁿ / √n  (2025–26 Q2f, R = 1)</option>
              <option value="ex47_log">∑ xⁿ / n  (Notes Ex 47, R = 1)</option>
            </select>
          </div>
          <div class="control-group" id="sas_ch6_grp_fn" style="display:none;">
            <label for="sas_ch6_fn">目标函数 Function f(x):</label>
            <select id="sas_ch6_fn" class="lab-select" onchange="window.APP_LABS.runCh6Lab()">
              <option value="exp">eˣ  (R = ∞)</option>
              <option value="sin">sin(x)  (R = ∞)</option>
              <option value="cos">cos(x)  (R = ∞)</option>
              <option value="ln1p">ln(1 + x)  (R = 1, S = (-1, 1])</option>
              <option value="geom">1 / (1 - x)  (R = 1, S = (-1, 1))</option>
              <option value="exp_cos">e⁻³ˣ cos(2x)  (Notes Ex 53, R = ∞)</option>
            </select>
          </div>
          <div class="control-group" id="sas_ch6_grp_deg" style="display:none;">
            <label for="sas_ch6_deg">泰勒阶数 Degree N (0–12):</label>
            <input type="number" id="sas_ch6_deg" class="lab-input" style="min-width:80px;" value="4" min="0" max="12" onchange="window.APP_LABS.runCh6Lab()" />
          </div>
          <div class="control-group">
            <label for="sas_ch6_x">测试点 x₀:</label>
            <input type="number" id="sas_ch6_x" class="lab-input" style="min-width:90px;" value="0.2" step="0.05" onchange="window.APP_LABS.runCh6Lab()" />
          </div>
          <div class="control-group" id="sas_ch6_grp_n">
            <label for="sas_ch6_n">观察项数 N (8–40):</label>
            <input type="number" id="sas_ch6_n" class="lab-input" style="min-width:80px;" value="24" min="8" max="40" onchange="window.APP_LABS.runCh6Lab()" />
          </div>
          <button type="button" class="lab-btn" onclick="window.APP_LABS.runCh6Lab()">运行分析 Analyze</button>
        </div>
        <div class="lab-output" id="sas_ch6_out"></div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------ core math helpers for Ch 6 */
  function maclaurinCoeffs(fnKey, maxDeg) {
    const coeffs = new Array(maxDeg + 1).fill(0);
    if (fnKey === "exp") {
      let fact = 1;
      for (let k = 0; k <= maxDeg; k++) {
        if (k > 0) fact *= k;
        coeffs[k] = 1 / fact;
      }
    } else if (fnKey === "sin") {
      let fact = 1;
      for (let k = 0; k <= maxDeg; k++) {
        if (k > 0) fact *= k;
        if (k % 2 === 1) {
          const m = (k - 1) / 2;
          coeffs[k] = (m % 2 === 0 ? 1 : -1) / fact;
        }
      }
    } else if (fnKey === "cos") {
      let fact = 1;
      for (let k = 0; k <= maxDeg; k++) {
        if (k > 0) fact *= k;
        if (k % 2 === 0) {
          const m = k / 2;
          coeffs[k] = (m % 2 === 0 ? 1 : -1) / fact;
        }
      }
    } else if (fnKey === "ln1p") {
      for (let k = 1; k <= maxDeg; k++) {
        coeffs[k] = (k % 2 === 1 ? 1 : -1) / k;
      }
    } else if (fnKey === "geom") {
      for (let k = 0; k <= maxDeg; k++) coeffs[k] = 1;
    } else if (fnKey === "exp_cos") {
      // Exact 0-indexed Cauchy product of e^{-3x} and cos(2x) (Notes Ex 53)
      const a = new Array(maxDeg + 1).fill(0);
      const b = new Array(maxDeg + 1).fill(0);
      let fact = 1;
      for (let k = 0; k <= maxDeg; k++) {
        if (k > 0) fact *= k;
        a[k] = Math.pow(-3, k) / fact;
        if (k % 2 === 0) {
          const m = k / 2;
          b[k] = ((m % 2 === 0 ? 1 : -1) * Math.pow(2, k)) / fact;
        }
      }
      for (let n = 0; n <= maxDeg; n++) {
        let sum = 0;
        for (let k = 0; k <= n; k++) sum += a[k] * b[n - k];
        coeffs[n] = sum;
      }
    }
    return coeffs;
  }

  function evalPoly(coeffs, x) {
    let acc = 0;
    for (let k = coeffs.length - 1; k >= 0; k--) acc = acc * x + coeffs[k];
    return acc;
  }

  /* ==========================================================================
   * REGISTRATION & RUNNERS
   * ======================================================================== */
  const CH5_DEFAULT_PARAMS = {
    log_p: 1,
    krk: 0.5,
    cn_fact: 10,
    alt_p: 0.5,
    six_nn: 6,
    null_trap: 1
  };

  CourseHub.registerLabs("sas", {
    renderLabForChapter(chKey) {
      if (chKey === "ch1") return renderCh1Lab();
      if (chKey === "ch2") return renderCh2Lab();
      if (chKey === "ch3") return renderCh3Lab();
      if (chKey === "ch4") return renderCh4Lab();
      if (chKey === "ch5") return renderCh5Lab();
      if (chKey === "ch6") return renderCh6Lab();
      return "";
    },

    renderAllLabsView() {
      return `
        <div class="hero-banner">
          <div class="hero-badge-row">
            <span class="hero-tag">J1SAS Interactive Analysis Labs</span>
            <span class="hero-tag exam-weight">Ch 1–6 全覆盖 · 实数完备性 / 数列 / 级数 / 幂级数与泰勒逼近</span>
          </div>
          <h2>${svgIcon("flask", 22)} J1SAS 数列与级数六大交互数学实验室汇总</h2>
          <p class="hero-sub">覆盖 $\\mathbb{Q}$ 确界缺失与阿基米德有理构造、$\\varepsilon$-$N$ 管道与阶数竞赛、单调递归与 $e$-夹逼/Stolz/$\\limsup$、交错调和重排与柯西乘积发散反例、五大级数敛散判别工作台，以及 Cauchy–Hadamard 上极限半径与麦克劳林/泰勒多项式逼近。</p>
        </div>
        ${renderCh1Lab()}
        ${renderCh2Lab()}
        ${renderCh3Lab()}
        ${renderCh4Lab()}
        ${renderCh5Lab()}
        ${renderCh6Lab()}
      `;
    },

    initActiveLabs(view) {
      if (view === "ch1" || view === "labs") this.runCh1Lab();
      if (view === "ch2" || view === "labs") this.runCh2Lab();
      if (view === "ch3" || view === "labs") this.runCh3Lab();
      if (view === "ch4" || view === "labs") this.runCh4Lab();
      if (view === "ch5" || view === "labs") this.runCh5Lab();
      if (view === "ch6" || view === "labs") this.runCh6Lab();
    },

    onCh5PresetChange() {
      const preset = readStr("sas_ch5_preset", "log_p");
      const pEl = document.getElementById("sas_ch5_param");
      if (pEl && Object.prototype.hasOwnProperty.call(CH5_DEFAULT_PARAMS, preset)) {
        pEl.value = String(CH5_DEFAULT_PARAMS[preset]);
      }
      this.runCh5Lab();
    },

    /* ----------------------------------------------------------------------
     * RUNNER 1 — Ch 1 Completeness & Rational Approximation Lab
     * -------------------------------------------------------------------- */
    runCh1Lab() {
      const out = document.getElementById("sas_ch1_out");
      if (!out) return;

      const c = readNum("sas_ch1_c", 2);
      const p0 = readNum("sas_ch1_p0", 2);
      const stepsRaw = readNum("sas_ch1_steps", 5);
      const x = readNum("sas_ch1_x", 1.414);
      const y = readNum("sas_ch1_y", 1.415);

      if (!Number.isFinite(c) || c <= 0 || c > 1000) {
        out.innerHTML = errorBanner("请输入有效正实数 $c \\in (0, 1000]$。");
        renderMath(out);
        return;
      }
      if (!Number.isFinite(p0) || p0 <= 0 || p0 > 1000) {
        out.innerHTML = errorBanner("请输入有效初始正有理数 $p_0 \\in (0, 1000]$。");
        renderMath(out);
        return;
      }
      if (!Number.isFinite(stepsRaw) || !Number.isInteger(stepsRaw) || stepsRaw < 1 || stepsRaw > 8) {
        out.innerHTML = errorBanner("迭代步数须为 $1$ 至 $8$ 之间的整数。");
        renderMath(out);
        return;
      }
      if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) > 1e6 || Math.abs(y) > 1e6 || x >= y) {
        out.innerHTML = errorBanner("区间端点须为有限实数且满足 $x &lt; y$（$|x|, |y| \\le 10^6$）。");
        renderMath(out);
        return;
      }
      const xRat = readRational("sas_ch1_x", x);
      const yRat = readRational("sas_ch1_y", y);
      const gapTooSmall =
        xRat && yRat
          ? (yRat.n * xRat.d - xRat.n * yRat.d) * 1000000n < xRat.d * yRat.d
          : y - x < 1e-6 - 1e-15;
      if (gapTooSmall) {
        out.innerHTML = errorBanner("区间宽度 $y - x$ 须不小于 $10^{-6}$（避免极窄区间浮点舍入失真）。");
        renderMath(out);
        return;
      }

      const steps = stepsRaw;
      const rootC = Math.sqrt(c);
      // Rudin denominator constant K: K = 2 when c = 2 (exact Lecture 1 Slide 8-9), else max(2, floor(sqrt(c)) + 1) so K^2 > c always
      const K = Math.abs(c - 2) < 1e-12 ? 2 : Math.max(2, Math.floor(rootC) + 1);
      const cRat = readRational("sas_ch1_c", c);
      const p0Rat = readRational("sas_ch1_p0", p0);
      const kRat = { n: BigInt(K), d: 1n };
      const twoRat = { n: 2n, d: 1n };

      const isRationalRoot = (() => {
        if (!cRat || cRat.n <= 0n || cRat.d <= 0n) return false;
        const rn = bigIsqrt(cRat.n);
        const rd = bigIsqrt(cRat.d);
        return rn * rn === cRat.n && rd * rd === cRat.d;
      })();

      const sideInit = (() => {
        if (p0Rat && cRat) {
          const cmp = ratCmpSq(p0Rat, cRat);
          return cmp === 0 ? "exact" : cmp < 0 ? "E" : "F";
        }
        if (isRationalRoot && Math.abs(p0 * p0 - c) < 1e-12) return "exact";
        return p0 * p0 < c ? "E" : "F";
      })();

      const rows = [];
      let pR = p0;
      let pN = p0;
      let rR = p0Rat;
      let rN = p0Rat;

      const rudinPts = [pR];
      const newtonPts = [pN];

      for (let k = 1; k <= steps; k++) {
        // Rudin step: q = p - (p^2 - c)/(p + K) = (K p + c) / (p + K)
        pR = (K * pR + c) / (pR + K);
        if (rR && cRat) {
          rR = ratDiv(ratAdd(ratMul(kRat, rR), cRat), ratAdd(rR, kRat));
        } else {
          rR = null;
        }
        // Seminar 1 Newton step: q = p - (p^2 - c)/(2p) = (p + c/p)/2
        pN = 0.5 * (pN + c / pN);
        if (rN && cRat) {
          rN = ratDiv(ratAdd(rN, ratDiv(cRat, rN)), twoRat);
        } else {
          rN = null;
        }
        rudinPts.push(pR);
        newtonPts.push(pN);
        const rTex = ratToLatex(rR);
        const nTex = ratToLatex(rN);
        const sideR =
          rR && cRat
            ? (ratCmpSq(rR, cRat) === 0 ? "= \\sqrt{c}" : ratCmpSq(rR, cRat) < 0 ? "\\in E" : "\\in F")
            : sideInit === "exact"
              ? "= \\sqrt{c}"
              : sideInit === "E"
                ? "\\in E"
                : "\\in F";
        const sideN =
          rN && cRat
            ? (ratCmpSq(rN, cRat) === 0 ? "= \\sqrt{c}" : ratCmpSq(rN, cRat) < 0 ? "\\in E" : "\\in F")
            : sideInit === "exact"
              ? "= \\sqrt{c}"
              : "\\in F";
        rows.push({
          k,
          pR,
          pRDisp: rTex ? `${rTex} \\approx ${fmt(pR, 6)}` : fmt(pR, 8),
          errR: pR - rootC,
          sideR,
          pN,
          pNDisp: nTex ? `${nTex} \\approx ${fmt(pN, 8)}` : fmt(pN, 10),
          errN: pN - rootC,
          sideN
        });
      }

      // Seminar 1 Gap 2: if p0 in E (p0^2 < c), construct N > (2*p0 + 1)/(c - p0^2) so p0 + 1/N in E
      let gap2Html = "";
      if (sideInit === "E") {
        let NmaxStr = "";
        let pPlusNote = "";
        if (p0Rat && cRat) {
          const numN = (2n * p0Rat.n + p0Rat.d) * p0Rat.d * cRat.d;
          const denN = cRat.n * p0Rat.d * p0Rat.d - p0Rat.n * p0Rat.n * cRat.d;
          const NmaxBig = numN / denN + 1n;
          NmaxStr = NmaxBig.toString();
          if (NmaxBig <= 1000000000000n) {
            const NmaxNum = Number(NmaxBig);
            const pPlus = p0 + 1 / NmaxNum;
            pPlusNote = `则 $q = p_0 + \\frac{1}{${NmaxStr}} \\approx ${fmt(pPlus, 6)} &gt; p_0$ 且 $q^2 \\approx ${fmt(pPlus * pPlus, 6)} &lt; ${fmt(c)}$，`;
          } else {
            pPlusNote = `则 $q = p_0 + \\frac{1}{${NmaxStr}} &gt; p_0$ 且精确满足 $q^2 &lt; ${fmt(c)}$，`;
          }
        } else {
          const NmaxNum = Math.floor((2 * p0 + 1) / (c - p0 * p0)) + 1;
          const pPlus = p0 + 1 / NmaxNum;
          NmaxStr = String(NmaxNum);
          pPlusNote = `则 $q = p_0 + \\frac{1}{${NmaxStr}} \\approx ${fmt(pPlus, 6)} &gt; p_0$ 且 $q^2 \\approx ${fmt(pPlus * pPlus, 6)} &lt; ${fmt(c)}$，`;
        }
        gap2Html = infoBox(
          "--accent-emerald",
          "--bg-solution",
          `<strong>Seminar 1 漏洞修补（证明 $E$ 无最大元）：</strong> 当前 $p_0 = ${fmt(p0)} \\in E$（$p_0^2 &lt; ${fmt(c)}$）。按 Seminar 1 讲义取正整数 $N = \\left[ \\frac{2p_0 + 1}{c - p_0^2} \\right] + 1 = \\mathbf{${NmaxStr}}$（讲义记下取整 $[x] := \\lfloor x \\rfloor$），${pPlusNote}故 $q \\in E$，证明 $p_0$ 不是 $E$ 的上界！`
        );
      } else if (sideInit === "F") {
        gap2Html = infoBox(
          "--brand-primary",
          "--bg-accent-soft",
          `<strong>上界集 $F$ 无最小元见证：</strong> 当前 $p_0 = ${fmt(p0)} \\in F$（$p_0^2 &gt; ${fmt(c)}$）。Rudin 步给出 $q_1 = p_0 - \\frac{p_0^2 - ${fmt(c)}}{p_0 + ${K}} = ${rows[0].pRDisp} &lt; p_0$ 且 $q_1^2 - ${fmt(c)} = \\frac{(${K}^2 - ${fmt(c)})(p_0^2 - ${fmt(c)})}{(p_0 + ${K})^2} &gt; 0$；Seminar 1 牛顿步给出 $q_1^{\\text{Newt}} = p_0 - \\frac{p_0^2 - ${fmt(c)}}{2p_0} = ${rows[0].pNDisp} &lt; p_0$ 且 $(q_1^{\\text{Newt}})^2 - ${fmt(c)} = \\left(\\frac{p_0^2 - ${fmt(c)}}{2p_0}\\right)^2 &gt; 0$，二者皆留在 $F$ 内并严格更小。`
        );
      } else {
        gap2Html = infoBox(
          "--accent-amber",
          "--bg-intuition",
          `<strong>恰好命中根：</strong> 当前 $p_0^2 = ${fmt(c)}$，故 $p_0 = \\sqrt{${fmt(c)}} \\in \\mathbb{Q}$ 本身就是 $E$ 在 $\\mathbb{Q}$ 中的精确上确界。尝试非完全平方数（如 $c = 2, 3, 5$）以观察 $\\mathbb{Q}$ 缺失确界原理。`
        );
      }

      // SVG number line comparing Rudin vs Newton trajectories
      const allPts = [rootC, ...rudinPts, ...newtonPts];
      const lo0 = Math.min(...allPts);
      const hi0 = Math.max(...allPts);
      const padSpan = Math.max(0.15, (hi0 - lo0) * 0.18);
      const xMin = Math.max(0, lo0 - padSpan);
      const xMax = hi0 + padSpan;
      const W = 620, H = 150, padL = 42, padR = 24;
      const mx = (v) => padL + ((v - xMin) / Math.max(1e-9, xMax - xMin)) * (W - padL - padR);
      const xRoot = mx(rootC);

      const rudinDots = rudinPts.map((v, i) => {
        const cx = mx(v);
        return `<circle cx="${cx.toFixed(1)}" cy="54" r="${i === 0 ? 4.5 : 3.8}" fill="var(--brand-primary)" opacity="${(0.45 + 0.55 * (i / steps)).toFixed(2)}" />` +
          (i <= 2 || i === steps ? `<text x="${cx.toFixed(1)}" y="42" text-anchor="middle" font-size="10" fill="var(--brand-primary)">R${i}</text>` : "");
      }).join("");

      const newtonDots = newtonPts.map((v, i) => {
        const cx = mx(v);
        return `<circle cx="${cx.toFixed(1)}" cy="98" r="${i === 0 ? 4.5 : 3.8}" fill="var(--accent-emerald)" opacity="${(0.45 + 0.55 * (i / steps)).toFixed(2)}" />` +
          (i <= 2 ? `<text x="${cx.toFixed(1)}" y="116" text-anchor="middle" font-size="10" fill="var(--accent-emerald)">N${i}</text>` : "");
      }).join("");

      const svgHtml = svgBox(
        W,
        H,
        `
          <rect x="${padL}" y="22" width="${Math.max(0, xRoot - padL).toFixed(1)}" height="106" fill="var(--bg-accent-soft)" opacity="0.55" />
          <line x1="${padL}" y1="76" x2="${W - padR}" y2="76" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="${xRoot.toFixed(1)}" y1="20" x2="${xRoot.toFixed(1)}" y2="132" stroke="var(--accent-rose)" stroke-width="2" stroke-dasharray="4 3" />
          <text x="${xRoot.toFixed(1)}" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-rose)">√${fmtPlain(c, 3)} ≈ ${fmtPlain(rootC, 5)}</text>
          <text x="${padL + 6}" y="35" font-size="10" fill="var(--text-muted)">E: p² &lt; c</text>
          <text x="${W - padR - 6}" y="35" text-anchor="end" font-size="10" fill="var(--text-muted)">F: p² &gt; c</text>
          <line x1="${mx(rudinPts[0]).toFixed(1)}" y1="54" x2="${mx(rudinPts[steps]).toFixed(1)}" y2="54" stroke="var(--brand-primary)" stroke-width="1.4" opacity="0.6" />
          <line x1="${mx(newtonPts[0]).toFixed(1)}" y1="98" x2="${mx(newtonPts[steps]).toFixed(1)}" y2="98" stroke="var(--accent-emerald)" stroke-width="1.4" opacity="0.6" />
          ${rudinDots}
          ${newtonDots}
          <text x="${padL}" y="142" font-size="10" fill="var(--brand-primary)">● Rudin: p - (p²-c)/(p+${K})</text>
          <text x="${W - padR}" y="142" text-anchor="end" font-size="10" fill="var(--accent-emerald)">● Newton (Sem 1): p - (p²-c)/(2p)</text>
        `,
        "Rudin vs Newton rational approximation trajectories around sqrt(c)"
      );

      // Part 2: Archimedean N & Rational in (x, y) (Thm 6, Thm 7 & Seminar 1 Proof 3-4)
      const gap = y - x;
      let Nden = Math.floor(1 / gap) + 1;
      let mRaw = Math.floor(Nden * x) + 1;
      if (xRat && yRat) {
        const diffN = yRat.n * xRat.d - xRat.n * yRat.d;
        const diffD = xRat.d * yRat.d;
        if (diffN > 0n) {
          const exactN = diffD / diffN + 1n;
          if (exactN <= 1000000000n) Nden = Number(exactN);
        }
        const nBig = BigInt(Nden);
        const prod = nBig * xRat.n;
        let qFloor = prod / xRat.d;
        if (prod < 0n && prod % xRat.d !== 0n) qFloor -= 1n;
        mRaw = Number(qFloor + 1n);
      } else {
        while (Nden * gap <= 1 + 1e-12 && Nden < 1e9) Nden++;
        mRaw = Math.floor(Nden * x) + 1;
        while ((mRaw / Nden <= x || mRaw / Nden >= y) && Nden < 1e9) {
          Nden++;
          mRaw = Math.floor(Nden * x) + 1;
        }
      }
      const g = numGcd(mRaw, Nden);
      const mRed = mRaw / g;
      const nRed = Nden / g;
      const qVal = mRaw / Nden;
      const signCase =
        x > 0
          ? "正区间 $0 &lt; x &lt; y$（直接适用 Seminar 1 正区间构造）"
          : x < 0 && y > 0
            ? "跨零区间 $x &lt; 0 &lt; y$（$0 \\in \\mathbb{Q}$ 立即满足，通用公式也给出 $m/N$）"
            : y < 0
              ? "负区间 $x &lt; y &lt; 0$（Seminar 1 漏洞修复：先对 $0 &lt; -y &lt; -x$ 构造再取负，通用公式 $m = [Nx] + 1$ 统一覆盖！）"
              : x === 0
                ? "边界情形 $x = 0 &lt; y$（取 $N &gt; 1/y$ 得 $0 &lt; 1/N &lt; y$）"
                : "边界情形 $x &lt; y = 0$（取 $N &gt; 1/(-x)$ 得 $x &lt; -1/N &lt; 0$）";

      const archWitness =
        x > 0
          ? (() => {
              if (xRat && yRat && xRat.n > 0n) {
                const nABig = yRat.n <= 0n ? 1n : (yRat.n * xRat.d) / (yRat.d * xRat.n) + 1n;
                const excN = nABig * xRat.n * yRat.d - yRat.n * xRat.d;
                const excD = xRat.d * yRat.d;
                const excess = Number(excN) / Number(excD);
                if (nABig <= 1000000000000n) {
                  const nANum = Number(nABig);
                  const prodVal = nANum * x;
                  const prodTex = Math.abs(prodVal - y) < Math.abs(y) * 1e-6 ? `${fmt(y)} + ${fmtSci(excess, 3)}` : fmt(prodVal, 6);
                  return `由阿基米德性质（定理 6，$x = ${fmt(x)} &gt; 0$），最小正整数 $n = \\mathbf{${nABig.toString()}}$ 使 $nx = ${prodTex} &gt; y = ${fmt(y)}$。`;
                }
                return `由阿基米德性质（定理 6，$x = ${fmt(x)} &gt; 0$），精确最小正整数 $n = \\mathbf{${nABig.toString()}}$ 使 $nx = ${fmt(y)} + ${fmtSci(excess, 3)} &gt; y = ${fmt(y)}$。`;
              }
              const nA = Math.max(1, Math.floor(y / x) + 1);
              return `由阿基米德性质（定理 6，$x = ${fmt(x)} &gt; 0$），最小正整数 $n = \\mathbf{${nA}}$ 使 $nx = ${fmt(nA * x, 6)} &gt; y = ${fmt(y)}$。`;
            })()
          : `阿基米德步长 $d = y - x = ${fmt(gap, 6)} &gt; 0$，存在最小正整数 $N = \\mathbf{${Nden}}$ 使 $N(y - x) = ${fmt(Nden * gap, 6)} &gt; 1$。`;

      const verifyDigits = Math.min(9, Math.max(6, Math.ceil(-Math.log10(gap)) + 2));
      out.innerHTML = `
        <p><strong>1. 集合 $E = \\{p \\in \\mathbb{Q} : p &gt; 0,\\ p^2 &lt; ${fmt(c)}\\}$ 与有理逼近对比（$\\sqrt{${fmt(c)}} \\approx ${fmt(rootC, 8)}${isRationalRoot ? "$，注意：该根恰为有理数" : " \\notin \\mathbb{Q}$"}）：</strong></p>
        ${gap2Html}
        ${svgHtml}
        <table class="step-table">
          <thead>
            <tr>
              <th>步数 $k$</th>
              <th>Lecture 1 Rudin 步 $q_k = \\frac{${K}p + ${fmt(c)}}{p + ${K}}$</th>
              <th>归属 &amp; 误差 $q_k - \\sqrt{c}$</th>
              <th>Seminar 1 牛顿步 $q_k^{\\text{Newt}} = \\frac{1}{2}(p + c/p)$</th>
              <th>归属 &amp; 误差 $q_k^{\\text{Newt}} - \\sqrt{c}$</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r) => `<tr>
                  <td>$${r.k}$</td>
                  <td>$${r.pRDisp}$</td>
                  <td>$${r.sideR},\\; ${fmtSci(r.errR, 3)}$</td>
                  <td>$${r.pNDisp}$</td>
                  <td>$${r.sideN},\\; ${fmtSci(r.errN, 3)}$</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-color);">
          <p><strong>2. 阿基米德性质与 $\\mathbb{Q}$ 在 $\\mathbb{R}$ 中的稠密性构造（定理 6–7 &amp; Seminar 1 证明 3–4；讲义记下取整 $[x] := \\lfloor x \\rfloor$）：</strong></p>
          <ul>
            <li><strong>符号情形诊断：</strong> ${signCase}</li>
            <li><strong>阿基米德见证元：</strong> ${archWitness}</li>
            <li><strong>精确有理数构造：</strong> 取 $N = ${Nden}$（放大间隔 $N(y - x) = ${fmt(Nden * gap, 6)} &gt; 1$），取整数 $m = [Nx] + 1 = ${mRaw}$，得最简分数
              $$q = \\frac{${mRaw}}{${Nden}}${g > 1 ? ` = \\frac{${mRed}}{${nRed}}` : ""} \\approx \\mathbf{${fmt(qVal, verifyDigits)}} \\in \\mathbb{Q}, \\quad \\text{验证：}\\; ${fmt(x, verifyDigits)} &lt; \\frac{${mRed}}{${nRed}} &lt; ${fmt(y, verifyDigits)}.$$
            </li>
          </ul>
        </div>
      `;
      renderMath(out);
    },

    /* ----------------------------------------------------------------------
     * RUNNER 2 — Ch 2 ε-N Convergence Tube & Growth-Rate Race Lab
     * -------------------------------------------------------------------- */
    runCh2Lab() {
      const out = document.getElementById("sas_ch2_out");
      if (!out) return;

      const seqKey = readStr("sas_ch2_seq", "cos_n2");
      const eps = readNum("sas_ch2_eps", 0.1);
      const maxN = readNum("sas_ch2_maxn", 35);

      if (!Number.isFinite(eps) || eps < 1e-4 || eps > 5) {
        out.innerHTML = errorBanner("请输入有效容差 $\\varepsilon \\in [10^{-4}, 5]$（避免极小容差浮点溢出）。");
        renderMath(out);
        return;
      }
      if (!Number.isFinite(maxN) || !Number.isInteger(maxN) || maxN < 10 || maxN > 80) {
        out.innerHTML = errorBanner("绘图项数须为 $10$ 至 $80$ 之间的整数。");
        renderMath(out);
        return;
      }

      const defs = {
        cos_n2: {
          latex: "a_n = \\frac{\\cos n}{n^2}",
          source: "2023–24 Q1(b)",
          converges: true,
          limit: 0,
          limitTex: "0",
          eval: (n) => Math.cos(n) / (n * n),
          nProof: (e) => {
            let N = Math.floor(1 / Math.sqrt(e)) + 1;
            while (1 / (N * N) >= e) N++;
            return N;
          },
          proofTex: (e, N) => `\\left|\\frac{\\cos n}{n^2} - 0\\right| \\le \\frac{1}{n^2} &lt; ${fmt(e)} \\impliedby n &gt; \\frac{1}{\\sqrt{${fmt(e)}}} \\implies N_{\\text{proof}} = \\left[ \\frac{1}{\\sqrt{\\varepsilon}} \\right] + 1 = \\mathbf{${N}}`,
          scanLimit: 4000
        },
        rat_1000: {
          latex: "a_n = \\frac{1000n}{n^2 + 1}",
          source: "2024–25 Q1(c)",
          converges: true,
          limit: 0,
          limitTex: "0",
          eval: (n) => (1000 * n) / (n * n + 1),
          nProof: (e) => {
            let N = Math.floor(1000 / e) + 1;
            while (1000 / N >= e) N++;
            return N;
          },
          proofTex: (e, N) => `0 &lt; \\frac{1000n}{n^2+1} &lt; \\frac{1000}{n} &lt; ${fmt(e)} \\impliedby N_{\\text{proof}} = \\left[ \\frac{1000}{\\varepsilon} \\right] + 1 = \\mathbf{${N}}`,
          exactMin: (e) => {
            // 1000 n / (n^2 + 1) < e  <=>  e n^2 - 1000 n + e > 0
            if (e >= 500) return 1;
            const disc = 1000 * 1000 - 4 * e * e;
            const root = (1000 + Math.sqrt(Math.max(0, disc))) / (2 * e);
            let N = Math.max(1, Math.floor(root) + 1);
            while ((1000 * N) / (N * N + 1) >= e) N++;
            while (N > 1 && (1000 * (N - 1)) / ((N - 1) * (N - 1) + 1) < e) N--;
            return N;
          }
        },
        sin_2n: {
          latex: "a_n = \\frac{\\sin n}{2^n}",
          source: "2024–25 Q1(d)",
          converges: true,
          limit: 0,
          limitTex: "0",
          eval: (n) => Math.sin(n) / Math.pow(2, n),
          nProof: (e) => {
            let N = Math.max(1, Math.floor(Math.log2(1 / e)) + 1);
            while (Math.pow(2, -N) >= e) N++;
            return N;
          },
          proofTex: (e, N) => `\\left|\\frac{\\sin n}{2^n}\\right| \\le \\frac{1}{2^n} &lt; ${fmt(e)} \\impliedby n &gt; \\log_2(1/\\varepsilon) \\implies N_{\\text{proof}} = \\mathbf{${N}}`,
          scanLimit: 100
        },
        rat_quad: {
          latex: "a_n = \\frac{1 - 2n^2}{3n^2 + 1}",
          source: "2023–24 Q1(c)(i)",
          converges: true,
          limit: -2 / 3,
          limitTex: "-\\frac{2}{3}",
          eval: (n) => (1 - 2 * n * n) / (3 * n * n + 1),
          nProof: (e) => {
            let N = Math.floor(Math.sqrt(5 / (9 * e))) + 1;
            while (5 / (9 * N * N) >= e) N++;
            return N;
          },
          proofTex: (e, N) => `\\left|\\frac{1-2n^2}{3n^2+1} + \\frac{2}{3}\\right| = \\frac{5}{3(3n^2+1)} &lt; \\frac{5}{9n^2} &lt; ${fmt(e)} \\implies N_{\\text{proof}} = \\left[ \\sqrt{\\frac{5}{9\\varepsilon}} \\right] + 1 = \\mathbf{${N}}`,
          exactMin: (e) => {
            // 5 / (3(3n^2+1)) < e  <=>  3n^2 + 1 > 5/(3e)
            const rhs = (5 / (3 * e) - 1) / 3;
            if (rhs <= 0) return 1;
            let N = Math.max(1, Math.floor(Math.sqrt(rhs)) + 1);
            while (5 / (3 * (3 * N * N + 1)) >= e) N++;
            return N;
          }
        },
        nth_root: {
          latex: "a_n = n^{1/n}",
          source: "Notes Ex 25 / 2024–25 Q2(d)",
          converges: true,
          limit: 1,
          limitTex: "1",
          eval: (n) => Math.pow(n, 1 / n),
          nProof: (e) => {
            let N = Math.floor(2 / (e * e)) + 2;
            while (Math.sqrt(2 / (N - 1)) >= e) N++;
            return N;
          },
          proofTex: (e, N) => `n^{1/n} - 1 = h_n &lt; \\sqrt{\\frac{2}{n-1}} &lt; ${fmt(e)} \\implies N_{\\text{proof}} = \\left[ \\frac{2}{\\varepsilon^2} \\right] + 2 = \\mathbf{${N}}`,
          exactMin: (e) => {
            // n^(1/n) peaks at n = 3 (3^(1/3) ~ 1.44225), strictly decreases for n >= 3
            if (Math.pow(3, 1 / 3) - 1 < e) return 1;
            let lo = 3, hi = 4;
            while (Math.pow(hi, 1 / hi) - 1 >= e && hi < 1e12) hi *= 2;
            while (lo < hi) {
              const mid = Math.floor((lo + hi) / 2);
              if (Math.pow(mid, 1 / mid) - 1 < e) hi = mid;
              else lo = mid + 1;
            }
            return lo;
          }
        },
        pow_fact: {
          latex: "a_n = \\frac{10^n}{n!}",
          source: "Notes Ex 26(v) Growth-Rate Race",
          converges: true,
          limit: 0,
          limitTex: "0",
          eval: (n) => Math.exp(n * Math.log(10) - logFactorial(n)),
          nProof: (e) => {
            // For n >= 20, a_{n+1}/a_n = 10/(n+1) <= 10/21 < 1/2, so a_n <= a_20 * (1/2)^{n-20}
            const logA20 = 20 * Math.log(10) - logFactorial(20);
            let k = Math.max(0, Math.floor((logA20 - Math.log(e)) / Math.LN2) + 1);
            while (logA20 - k * Math.LN2 >= Math.log(e)) k++;
            return 20 + k;
          },
          proofTex: (e, N) => `n \\ge 20 \\implies \\frac{a_{n+1}}{a_n} = \\frac{10}{n+1} &lt; \\frac{1}{2} \\implies \\frac{10^n}{n!} \\le a_{20}\\left(\\frac{1}{2}\\right)^{n-20} &lt; ${fmt(e)} \\implies N_{\\text{proof}} = \\mathbf{${N}}`,
          exactMin: (e) => {
            // Peak is at n = 9, 10 (~2755.73), strictly decreasing for n >= 10
            let n = 10;
            while (n < 500 && Math.exp(n * Math.log(10) - logFactorial(n)) >= e) n++;
            return n;
          }
        },
        sin_pi2: {
          latex: "a_n = \\sin\\left(\\frac{n\\pi}{2}\\right)",
          source: "2023–24 Q1(d) Divergent Oscillator",
          converges: false,
          limit: NaN,
          limitTex: "\\text{不存在 (DNE)}",
          eval: (n) => [0, 1, 0, -1][((n % 4) + 4) % 4]
        }
      };

      const spec = defs[seqKey];
      if (!spec) {
        out.innerHTML = errorBanner("未知数列预设。");
        return;
      }

      const vals = [];
      for (let n = 1; n <= maxN; n++) vals.push(spec.eval(n));

      let nProof = null;
      let nMin = null;
      if (spec.converges) {
        nProof = spec.nProof(eps);
        if (typeof spec.exactMin === "function") {
          nMin = spec.exactMin(eps);
        } else {
          const cap = Math.max(nProof + 10, spec.scanLimit || 500);
          let lastOutside = 0;
          for (let n = 1; n <= cap; n++) {
            if (Math.abs(spec.eval(n) - spec.limit) >= eps) lastOutside = n;
          }
          nMin = lastOutside + 1;
        }
      }

      // Build responsive SVG plot
      const W = 620, H = 220, padL = 52, padR = 24, padT = 22, padB = 34;
      let yMin = Math.min(...vals);
      let yMax = Math.max(...vals);
      if (spec.converges) {
        yMin = Math.min(yMin, spec.limit - 1.3 * eps);
        yMax = Math.max(yMax, spec.limit + 1.3 * eps);
      } else {
        yMin = Math.min(yMin, -1.25);
        yMax = Math.max(yMax, 1.25);
      }
      if (Math.abs(yMax - yMin) < 1e-9) {
        yMin -= 1;
        yMax += 1;
      }
      const yPad = (yMax - yMin) * 0.08;
      yMin -= yPad;
      yMax += yPad;
      const sx = (n) => padL + ((n - 1) / Math.max(1, maxN - 1)) * (W - padL - padR);
      const sy = (v) => padT + ((yMax - v) / (yMax - yMin)) * (H - padT - padB);

      let tubeSvg = "";
      if (spec.converges) {
        const yTop = sy(spec.limit + eps);
        const yBot = sy(spec.limit - eps);
        const yLim = sy(spec.limit);
        tubeSvg += `<rect x="${padL}" y="${yTop.toFixed(1)}" width="${W - padL - padR}" height="${Math.max(1, yBot - yTop).toFixed(1)}" fill="var(--bg-accent-soft)" />`;
        tubeSvg += `<line x1="${padL}" y1="${yTop.toFixed(1)}" x2="${W - padR}" y2="${yTop.toFixed(1)}" stroke="var(--brand-primary)" stroke-width="1" stroke-dasharray="4 3" />`;
        tubeSvg += `<line x1="${padL}" y1="${yBot.toFixed(1)}" x2="${W - padR}" y2="${yBot.toFixed(1)}" stroke="var(--brand-primary)" stroke-width="1" stroke-dasharray="4 3" />`;
        tubeSvg += `<line x1="${padL}" y1="${yLim.toFixed(1)}" x2="${W - padR}" y2="${yLim.toFixed(1)}" stroke="var(--brand-primary)" stroke-width="1.6" />`;
        if (nProof <= maxN) {
          const xN = sx(nProof);
          tubeSvg += `<line x1="${xN.toFixed(1)}" y1="${padT}" x2="${xN.toFixed(1)}" y2="${H - padB}" stroke="var(--accent-emerald)" stroke-width="1.6" stroke-dasharray="5 3" />`;
          tubeSvg += `<text x="${Math.min(W - padR - 4, xN + 4).toFixed(1)}" y="${padT + 12}" font-size="10" font-weight="700" fill="var(--accent-emerald)">N<tspan dy="3" font-size="8">proof</tspan><tspan dy="-3">=${nProof}</tspan></text>`;
        }
      }

      const dotsSvg = vals
        .map((v, idx) => {
          const n = idx + 1;
          const inside = spec.converges && Math.abs(v - spec.limit) < eps;
          const color = spec.converges ? (inside ? "var(--accent-emerald)" : "var(--accent-rose)") : "var(--accent-amber)";
          return `<circle cx="${sx(n).toFixed(1)}" cy="${sy(v).toFixed(1)}" r="3.4" fill="${color}" />`;
        })
        .join("");

      const svgHtml = svgBox(
        W,
        H,
        `
          ${tubeSvg}
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          ${dotsSvg}
          <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMax, 3)}</text>
          <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMin, 3)}</text>
          <text x="${padL}" y="${H - 12}" font-size="10" fill="var(--text-muted)">n = 1</text>
          <text x="${W - padR}" y="${H - 12}" text-anchor="end" font-size="10" fill="var(--text-muted)">n = ${maxN}</text>
          <text x="${(padL + W - padR) / 2}" y="14" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">${spec.converges ? `ε-Tube (L ± ${fmtPlain(eps, 4)}): Green = inside, Rose = outside` : "Oscillatory Divergence: Subsequences 1, 0, -1, 0"}</text>
        `,
        "Sequence convergence epsilon-N tube plot"
      );

      // Growth-rate race summary table (Notes Ex 26)
      const raceNs = [5, 10, 15, 25];
      const raceRows = raceNs
        .map((n) => {
          const logFact = logFactorial(n) / Math.LN10;
          const logNn = (n * Math.log(n)) / Math.LN10;
          const fmtPow10 = (log10v) => {
            if (log10v < 6) return fmt(Math.pow(10, log10v), 0);
            const e = Math.floor(log10v);
            const m = Math.pow(10, log10v - e);
            return `${m.toFixed(2)} \\times 10^{${e}}`;
          };
          return `<tr>
            <td>$${n}$</td>
            <td>$${n * n}$</td>
            <td>$${fmtPow10(n * Math.LOG10E * Math.LN2)}$</td>
            <td>$${fmtPow10(n)}$</td>
            <td>$${fmtPow10(logFact)}$</td>
            <td>$${fmtPow10(logNn)}$</td>
          </tr>`;
        })
        .join("");

      const statusBlock = spec.converges
        ? infoBox(
            "--accent-emerald",
            "--bg-solution",
            `<p><strong>收敛判定（${esc(spec.source)}）：</strong> $${spec.latex} \\to L = ${spec.limitTex}$。</p>
             <p style="margin-top:6px;"><strong>闭式 $\\varepsilon$-$N$ 证明阈值（讲义记 $[x] := \\lfloor x \\rfloor$）：</strong> $${spec.proofTex(eps, nProof)}$。</p>
             <p style="margin-top:4px;"><strong>数值核验尾段最小阈值：</strong> $N_{\\min}(\\varepsilon) = \\mathbf{${nMin}}$（对一切 $n \\ge ${nMin}$，均有 $|a_n - L| &lt; ${fmt(eps)}$；注意 $N_{\\text{proof}} = ${nProof} \\ge N_{\\min}$ 为考场最简安全上界）。</p>`
          )
        : infoBox(
            "--accent-rose",
            "--bg-trap",
            `<p><strong>发散判定（${esc(spec.source)}）：</strong> $${spec.latex}$ <strong>发散</strong>！子列 $a_{4k+1} = 1 \\to 1$ 与 $a_{4k+3} = -1 \\to -1$ 收敛到不同极限（定理 17）。对任意候选极限 $L \\in \\mathbb{R}$，当 $\\varepsilon \\le 1$ 时不存在任何 $N \\in \\mathbb{N}$ 使 $|a_n - L| &lt; \\varepsilon$ 对所有 $n \\ge N$ 成立。</p>`
          );

      out.innerHTML = `
        ${statusBlock}
        ${svgHtml}
        <p style="margin-top:10px;"><strong>例 26 增长阶数竞赛对照表（$n^2 \\ll 2^n \\ll 10^n \\ll n! \\ll n^n$，注意 $10^n/n!$ 在 $n=9,10$ 达到峰值 $\\approx 2755.73$ 后骤降趋零）：</strong></p>
        <table class="step-table">
          <thead><tr><th>$n$</th><th>$n^2$</th><th>$2^n$</th><th>$10^n$</th><th>$n!$</th><th>$n^n$</th></tr></thead>
          <tbody>${raceRows}</tbody>
        </table>
      `;
      renderMath(out);
    },

    /* ----------------------------------------------------------------------
     * RUNNER 3 — Ch 3 MCT Recursion, e-Brackets/Stolz & limsup/liminf Lab
     * -------------------------------------------------------------------- */
    runCh3Lab() {
      const out = document.getElementById("sas_ch3_out");
      if (!out) return;

      const mode = readStr("sas_ch3_mode", "mct");
      setGroupVisible("sas_ch3_grp_c", mode === "mct");
      setGroupVisible("sas_ch3_grp_a1", mode === "mct");
      setGroupVisible("sas_ch3_grp_osc", mode === "limsup");

      const N = readNum("sas_ch3_n", 20);
      if (!Number.isFinite(N) || !Number.isInteger(N) || N < 5 || N > 100) {
        out.innerHTML = errorBanner("项数 $N$ 须为 $5$ 至 $100$ 之间的整数。");
        renderMath(out);
        return;
      }

      if (mode === "mct") {
        const c = readNum("sas_ch3_c", 2);
        const a1 = readNum("sas_ch3_a1", Math.SQRT2);
        if (!Number.isFinite(c) || c <= 0 || c > 20) {
          out.innerHTML = errorBanner("递归常数 $c$ 须满足 $0 &lt; c \\le 20$。");
          renderMath(out);
          return;
        }
        if (!Number.isFinite(a1) || a1 < 0 || a1 > 20) {
          out.innerHTML = errorBanner("首项 $a_1$ 须满足 $0 \\le a_1 \\le 20$。");
          renderMath(out);
          return;
        }

        const L = (1 + Math.sqrt(1 + 4 * c)) / 2;
        const Lneg = (1 - Math.sqrt(1 + 4 * c)) / 2;
        const orbit = [a1];
        for (let i = 1; i < N; i++) orbit.push(Math.sqrt(c + orbit[i - 1]));

        const monoDir =
          Math.abs(a1 - L) < 1e-12
            ? "常数列（$a_n \\equiv L$）"
            : a1 < L
              ? `严格递增且有上界 $L = ${fmt(L, 6)}$（因为 $a_{n+1}^2 - a_n^2 = c + a_n - a_n^2 = -(a_n - L)(a_n - (${fmt(Lneg, 4)})) &gt; 0$）`
              : `严格递减且有下界 $L = ${fmt(L, 6)}$（因为 $a_{n+1}^2 - a_n^2 = c + a_n - a_n^2 &lt; 0$）`;

        const W = 620, H = 200, padL = 50, padR = 24, padT = 22, padB = 32;
        const yMin = Math.min(...orbit, L) - 0.15;
        const yMax = Math.max(...orbit, L) + 0.15;
        const sx = (i) => padL + (i / Math.max(1, N - 1)) * (W - padL - padR);
        const sy = (v) => padT + ((yMax - v) / Math.max(1e-9, yMax - yMin)) * (H - padT - padB);
        const poly = orbit.map((v, i) => `${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
        const dots = orbit.map((v, i) => `<circle cx="${sx(i).toFixed(1)}" cy="${sy(v).toFixed(1)}" r="3.4" fill="var(--brand-primary)" />`).join("");

        const svgHtml = svgBox(
          W,
          H,
          `
            <line x1="${padL}" y1="${sy(L).toFixed(1)}" x2="${W - padR}" y2="${sy(L).toFixed(1)}" stroke="var(--accent-emerald)" stroke-width="1.6" stroke-dasharray="5 3" />
            <text x="${W - padR - 4}" y="${Math.max(padT + 11, sy(L) - 5).toFixed(1)}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">L = (1 + √(1+4c))/2 ≈ ${fmtPlain(L, 5)}</text>
            <polyline fill="none" stroke="var(--brand-primary)" stroke-width="2" points="${poly}" />
            ${dots}
            <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
            <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
            <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMax, 3)}</text>
            <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMin, 3)}</text>
            <text x="${padL}" y="${H - 10}" font-size="10" fill="var(--text-muted)">n = 1</text>
            <text x="${W - padR}" y="${H - 10}" text-anchor="end" font-size="10" fill="var(--text-muted)">n = ${N}</text>
          `,
          "Monotone recursive sequence orbit plot"
        );

        const showCount = Math.min(N, 10);
        const rows = [];
        for (let i = 0; i < showCount; i++) {
          const diff = i + 1 < N ? orbit[i + 1] - orbit[i] : Math.sqrt(c + orbit[i]) - orbit[i];
          rows.push(`<tr><td>$${i + 1}$</td><td>$${fmt(orbit[i], 8)}$</td><td>$${fmtSci(diff, 3)}$</td><td>$${fmtSci(Math.abs(orbit[i] - L), 3)}$</td></tr>`);
        }

        out.innerHTML = `
          ${infoBox(
            "--accent-emerald",
            "--bg-solution",
            `<p><strong>单调收敛定理（Thm 14 · 2024–25 Q1f 考场三步标准模板）：</strong> $a_1 = ${fmt(a1, 6)},\\; a_{n+1} = \\sqrt{${fmt(c)} + a_n}$。</p>
             <ol style="margin-top:6px;">
               <li><strong>单调性与有界性：</strong> ${monoDir}。</li>
               <li><strong>极限存在性：</strong> 由单调收敛定理（Theorem 14），存在有限极限 $L = \\lim_{n\\to\\infty} a_n \\ge 0$。</li>
               <li><strong>求解极限方程：</strong> 对 $a_{n+1}^2 = ${fmt(c)} + a_n$ 两边取极限得 $L^2 - L - ${fmt(c)} = 0$，解得 $L = \\frac{1 + \\sqrt{1 + 4(${fmt(c)})}}{2} = \\mathbf{${fmt(L, 8)}}$（因 $a_n \\ge 0$ 由引理 3 舍去负根 $${fmt(Lneg, 5)}$）。</li>
             </ol>`
          )}
          ${svgHtml}
          <table class="step-table">
            <thead><tr><th>$n$</th><th>$a_n$</th><th>增量 $a_{n+1} - a_n$</th><th>距极限误差 $|a_n - L|$</th></tr></thead>
            <tbody>${rows.join("")}</tbody>
          </table>
        `;
        renderMath(out);
        return;
      }

      if (mode === "ebracket") {
        const xs = [], ys = [], stolz = [];
        let Hn = 0;
        for (let n = 1; n <= N; n++) {
          const xn = Math.pow(1 + 1 / n, n);
          const yn = Math.pow(1 + 1 / n, n + 1);
          Hn += 1 / n;
          xs.push(xn);
          ys.push(yn);
          stolz.push(n >= 2 ? Hn / Math.log(n) : NaN);
        }

        const W = 620, H = 200, padL = 50, padR = 24, padT = 22, padB = 32;
        const yMin = 1.9, yMax = 4.1;
        const sx = (n) => padL + ((n - 1) / Math.max(1, N - 1)) * (W - padL - padR);
        const sy = (v) => padT + ((yMax - v) / (yMax - yMin)) * (H - padT - padB);
        const polyX = xs.map((v, i) => `${sx(i + 1).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
        const polyY = ys.map((v, i) => `${sx(i + 1).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");

        const svgHtml = svgBox(
          W,
          H,
          `
            <line x1="${padL}" y1="${sy(Math.E).toFixed(1)}" x2="${W - padR}" y2="${sy(Math.E).toFixed(1)}" stroke="var(--accent-emerald)" stroke-width="1.6" stroke-dasharray="5 3" />
            <text x="${W - padR - 4}" y="${(sy(Math.E) - 6).toFixed(1)}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">e ≈ 2.71828</text>
            <polyline fill="none" stroke="var(--brand-primary)" stroke-width="2.2" points="${polyX}" />
            <polyline fill="none" stroke="var(--accent-rose)" stroke-width="2.2" points="${polyY}" />
            <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
            <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
            <text x="${padL + 8}" y="${padT + 12}" font-size="10" fill="var(--accent-rose)">— yₙ = (1+1/n)ⁿ⁺¹ ↘ e</text>
            <text x="${padL + 8}" y="${H - padB - 8}" font-size="10" fill="var(--brand-primary)">— xₙ = (1+1/n)ⁿ ↗ e</text>
            <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">4.1</text>
            <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">1.9</text>
          `,
          "Natural constant e dual monotone brackets"
        );

        const sampleNs = Array.from(new Set([2, 5, 10, Math.min(20, N), N].filter((k) => k >= 2 && k <= N))).sort((a, b) => a - b);
        const rows = sampleNs
          .map((n) => {
            const xn = xs[n - 1], yn = ys[n - 1];
            const lnStep = Math.log(1 + 1 / n);
            const stolzRatio = stolz[n - 1];
            const stolzInc = 1 / ((n + 1) * lnStep);
            return `<tr>
              <td>$${n}$</td>
              <td>$${fmt(xn, 6)}$</td>
              <td>$${fmt(yn, 6)}$</td>
              <td>$${fmt(1 / (n + 1), 5)} &lt; ${fmt(lnStep, 5)} &lt; ${fmt(1 / n, 5)}$</td>
              <td>$${fmt(stolzRatio, 5)}$</td>
              <td>$${fmt(stolzInc, 5)}$</td>
            </tr>`;
          })
          .join("");

        out.innerHTML = `
          ${infoBox(
            "--brand-primary",
            "--bg-accent-soft",
            `<p><strong>自然常数 $e$ 双边单调夹逼（Thm 15 &amp; Lemma 4）与 Stolz 定理（2023–24 Q2c）：</strong></p>
             <p style="margin-top:4px;">由 $x_n = \\left(1+\\frac{1}{n}\\right)^n \\nearrow e$ 且 $y_n = \\left(1+\\frac{1}{n}\\right)^{n+1} \\searrow e$，取对数立得引理 4：$\\frac{1}{n+1} &lt; \\ln\\left(1+\\frac{1}{n}\\right) &lt; \\frac{1}{n}$。对 $H_n = \\sum_{k=1}^n \\frac{1}{k}$ 与 $b_n = \\ln n \\nearrow \\infty$ 用 Stolz 定理：
             $$\\frac{H_{n+1} - H_n}{\\ln(n+1) - \\ln n} = \\frac{1}{(n+1)\\ln\\left(1 + \\frac{1}{n}\\right)} \\in \\left(\\frac{n}{n+1},\\ 1\\right) \\to \\mathbf{1} \\implies \\lim_{n\\to\\infty} \\frac{H_n}{\\ln n} = \\mathbf{1}.$$</p>`
          )}
          ${svgHtml}
          <table class="step-table">
            <thead>
              <tr><th>$n$</th><th>$x_n=(1+1/n)^n$</th><th>$y_n=(1+1/n)^{n+1}$</th><th>引理 4 验证 $\\frac{1}{n+1} &lt; \\ln(1+\\frac{1}{n}) &lt; \\frac{1}{n}$</th><th>$H_n / \\ln n$</th><th>Stolz 差分比</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        `;
        renderMath(out);
        return;
      }

      // Mode (c): limsup & liminf visualizer
      const oscKey = readStr("sas_ch3_osc", "osc_decay");
      const oscDefs = {
        osc_decay: {
          latex: "a_n = (-1)^n\\left(1 + \\frac{1}{n}\\right)",
          bounded: true,
          limsup: 1,
          liminf: -1,
          limsupTex: "1",
          liminfTex: "-1",
          eval: (n) => (n % 2 === 0 ? 1 : -1) * (1 + 1 / n),
          tailSup: (n) => 1 + 1 / (n % 2 === 0 ? n : n + 1),
          tailInf: (n) => -(1 + 1 / (n % 2 === 1 ? n : n + 1))
        },
        osc_trig: {
          latex: "a_n = \\cos\\left(\\frac{n\\pi}{3}\\right) + \\frac{2}{n}",
          bounded: true,
          limsup: 1,
          liminf: -1,
          limsupTex: "1",
          liminfTex: "-1",
          eval: (n) => Math.cos((n * Math.PI) / 3) + 2 / n,
          tailSup: (n) => {
            const kEven = Math.ceil(n / 6) * 6;
            let best = 1 + 2 / kEven;
            for (let k = n; k <= n + 12; k++) best = Math.max(best, Math.cos((k * Math.PI) / 3) + 2 / k);
            return best;
          },
          tailInf: (n) => {
            // min cos(k pi / 3) = -1 at k === 3 (mod 6), and +2/k -> 0 from above so inf_{k>=n} is -1!
            return -1;
          }
        },
        osc_conv: {
          latex: "a_n = 2 + \\frac{(-1)^n}{n}",
          bounded: true,
          limsup: 2,
          liminf: 2,
          limsupTex: "2",
          liminfTex: "2",
          eval: (n) => 2 + (n % 2 === 0 ? 1 : -1) / n,
          tailSup: (n) => 2 + 1 / (n % 2 === 0 ? n : n + 1),
          tailInf: (n) => 2 - 1 / (n % 2 === 1 ? n : n + 1)
        },
        osc_unb: {
          latex: "a_n = n\\pi \\cos(n\\pi) = (-1)^n n\\pi",
          bounded: false,
          limsup: Infinity,
          liminf: -Infinity,
          limsupTex: "+\\infty",
          liminfTex: "-\\infty",
          eval: (n) => (n % 2 === 0 ? 1 : -1) * n * Math.PI
        }
      };

      const oSpec = oscDefs[oscKey] || oscDefs.osc_decay;
      const aArr = [], mSup = [], mInf = [];
      for (let n = 1; n <= N; n++) {
        aArr.push(oSpec.eval(n));
        if (oSpec.bounded) {
          mSup.push(oSpec.tailSup(n));
          mInf.push(oSpec.tailInf(n));
        }
      }

      const W = 620, H = 215, padL = 52, padR = 24, padT = 22, padB = 32;
      const allY = oSpec.bounded ? [...aArr, ...mSup, ...mInf, oSpec.limsup, oSpec.liminf] : aArr;
      let yMin = Math.min(...allY), yMax = Math.max(...allY);
      const yPad = Math.max(0.2, (yMax - yMin) * 0.1);
      yMin -= yPad; yMax += yPad;
      const sx = (n) => padL + ((n - 1) / Math.max(1, N - 1)) * (W - padL - padR);
      const sy = (v) => padT + ((yMax - v) / Math.max(1e-9, yMax - yMin)) * (H - padT - padB);

      let envSvg = "";
      if (oSpec.bounded) {
        const polySup = mSup.map((v, i) => `${sx(i + 1).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
        const polyInf = mInf.map((v, i) => `${sx(i + 1).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
        envSvg += `<line x1="${padL}" y1="${sy(oSpec.limsup).toFixed(1)}" x2="${W - padR}" y2="${sy(oSpec.limsup).toFixed(1)}" stroke="var(--accent-rose)" stroke-width="1.2" stroke-dasharray="4 3" />`;
        envSvg += `<line x1="${padL}" y1="${sy(oSpec.liminf).toFixed(1)}" x2="${W - padR}" y2="${sy(oSpec.liminf).toFixed(1)}" stroke="var(--brand-primary)" stroke-width="1.2" stroke-dasharray="4 3" />`;
        envSvg += `<polyline fill="none" stroke="var(--accent-rose)" stroke-width="2" points="${polySup}" />`;
        envSvg += `<polyline fill="none" stroke="var(--brand-primary)" stroke-width="2" points="${polyInf}" />`;
      } else {
        envSvg += `<line x1="${padL}" y1="${sy(0).toFixed(1)}" x2="${W - padR}" y2="${sy(0).toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />`;
      }

      const dots = aArr.map((v, i) => `<circle cx="${sx(i + 1).toFixed(1)}" cy="${sy(v).toFixed(1)}" r="3.2" fill="var(--text-primary)" />`).join("");
      const svgHtml = svgBox(
        W,
        H,
        `
          ${envSvg}
          ${dots}
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMax, 3)}</text>
          <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMin, 3)}</text>
          <text x="${padL + 6}" y="14" font-size="10" fill="var(--accent-rose)">${oSpec.bounded ? '— Mₙ = sup<tspan dy="3" font-size="8">k≥n</tspan><tspan dy="-3"> aₖ ↘ limsup</tspan>' : "Unbounded above ⇒ Mₙ = +∞ ∀n"}</text>
          <text x="${W - padR - 4}" y="14" text-anchor="end" font-size="10" fill="var(--brand-primary)">${oSpec.bounded ? '— mₙ = inf<tspan dy="3" font-size="8">k≥n</tspan><tspan dy="-3"> aₖ ↗ liminf</tspan>' : "Unbounded below ⇒ mₙ = -∞ ∀n"}</text>
        `,
        "limsup and liminf tail envelope plot"
      );

      const sampleNs = [1, 2, 3, 4, 5, Math.min(10, N), N].filter((v, i, a) => v <= N && a.indexOf(v) === i);
      const rows = sampleNs
        .map((n) => `<tr>
          <td>$${n}$</td>
          <td>$${fmt(aArr[n - 1], 5)}$</td>
          <td>$${oSpec.bounded ? fmt(mSup[n - 1], 5) : "+\\infty"}$</td>
          <td>$${oSpec.bounded ? fmt(mInf[n - 1], 5) : "-\\infty"}$</td>
        </tr>`)
        .join("");

      const convNote = oSpec.limsup === oSpec.liminf
        ? `因为 $\\liminf a_n = \\limsup a_n = ${oSpec.limsupTex}$，由定理 22 知常规极限存在且 $\\lim_{n\\to\\infty} a_n = ${oSpec.limsupTex}$。`
        : `因为 $\\liminf a_n = ${oSpec.liminfTex} &lt; ${oSpec.limsupTex} = \\limsup a_n$，由定理 22 知常规极限 $\\lim_{n\\to\\infty} a_n$ <strong>不存在</strong>。`;

      out.innerHTML = `
        ${infoBox(
          oSpec.limsup === oSpec.liminf ? "--accent-emerald" : "--accent-amber",
          oSpec.limsup === oSpec.liminf ? "--bg-solution" : "--bg-intuition",
          `<p><strong>上下极限诊断（Thm 21–22）：</strong> $${oSpec.latex}$ $\\implies \\limsup_{n\\to\\infty} a_n = \\mathbf{${oSpec.limsupTex}},\\quad \\liminf_{n\\to\\infty} a_n = \\mathbf{${oSpec.liminfTex}}$。</p>
           <p style="margin-top:4px;">${convNote}</p>`
        )}
        ${svgHtml}
        <table class="step-table">
          <thead><tr><th>$n$</th><th>$a_n$</th><th>尾段上确界 $M_n = \\sup_{k\\ge n} a_k$</th><th>尾段下确界 $m_n = \\inf_{k\\ge n} a_k$</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
      renderMath(out);
    },

    /* ----------------------------------------------------------------------
     * RUNNER 4 — Ch 4 Partial Sums, Riemann Rearrangement & Cauchy Product Lab
     * -------------------------------------------------------------------- */
    runCh4Lab() {
      const out = document.getElementById("sas_ch4_out");
      if (!out) return;

      const mode = readStr("sas_ch4_mode", "rearr");
      setGroupVisible("sas_ch4_grp_gamma", mode === "rearr");

      const N = readNum("sas_ch4_n", 30);
      if (!Number.isFinite(N) || !Number.isInteger(N) || N < 6 || N > 80) {
        out.innerHTML = errorBanner("计算项数 $N$ 须为 $6$ 至 $80$ 之间的整数。");
        renderMath(out);
        return;
      }

      if (mode === "rearr") {
        const gamma = readNum("sas_ch4_gamma", 1.0);
        if (!Number.isFinite(gamma) || gamma < -1 || gamma > 2) {
          out.innerHTML = errorBanner("目标实数 $\\gamma$ 须位于 $[-1, 2]$ 内。");
          renderMath(out);
          return;
        }

        // 1. Standard alternating harmonic series: s_n -> ln 2
        const sStd = [];
        let acc = 0;
        for (let k = 1; k <= N; k++) {
          acc += (k % 2 === 1 ? 1 : -1) / k;
          sStd.push(acc);
        }

        // 2. Example 40 rearrangement: sigma(1)=1, sigma(3k-1)=4k-2, sigma(3k)=4k, sigma(3k+1)=2k+1 -> (1/2) ln 2
        const sEx40 = [];
        let acc40 = 0;
        for (let m = 1; m <= N; m++) {
          let idx;
          if (m === 1) idx = 1;
          else if (m % 3 === 2) idx = 4 * ((m + 1) / 3) - 2;
          else if (m % 3 === 0) idx = 4 * (m / 3);
          else idx = 2 * ((m - 1) / 3) + 1;
          const term = (idx % 2 === 1 ? 1 : -1) / idx;
          acc40 += term;
          sEx40.push(acc40);
        }

        // 3. Riemann greedy rearrangement targeting gamma (Thm 29)
        const sRiem = [];
        const rTerms = [];
        let posIdx = 1; // odd denominators 1, 3, 5, ...
        let negIdx = 2; // even denominators 2, 4, 6, ...
        let cur = 0;
        for (let m = 1; m <= N; m++) {
          if (cur < gamma) {
            cur += 1 / posIdx;
            rTerms.push(`+\\frac{1}{${posIdx}}`);
            posIdx += 2;
          } else {
            cur -= 1 / negIdx;
            rTerms.push(`-\\frac{1}{${negIdx}}`);
            negIdx += 2;
          }
          sRiem.push(cur);
        }

        const ln2 = Math.LN2;
        const halfLn2 = 0.5 * Math.LN2;
        const kTriple = Math.floor(N / 3);
        const s3k = sEx40[3 * kTriple - 1];
        const halfS2k = 0.5 * sStd[2 * kTriple - 1];

        const W = 620, H = 220, padL = 52, padR = 24, padT = 22, padB = 34;
        const allY = [...sStd, ...sEx40, ...sRiem, ln2, halfLn2, gamma];
        let yMin = Math.min(...allY), yMax = Math.max(...allY);
        const yPad = Math.max(0.15, (yMax - yMin) * 0.12);
        yMin -= yPad; yMax += yPad;
        const sx = (m) => padL + ((m - 1) / Math.max(1, N - 1)) * (W - padL - padR);
        const sy = (v) => padT + ((yMax - v) / Math.max(1e-9, yMax - yMin)) * (H - padT - padB);

        const polyStd = sStd.map((v, i) => `${sx(i + 1).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
        const poly40 = sEx40.map((v, i) => `${sx(i + 1).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
        const polyR = sRiem.map((v, i) => `${sx(i + 1).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");

        const svgHtml = svgBox(
          W,
          H,
          `
            <line x1="${padL}" y1="${sy(ln2).toFixed(1)}" x2="${W - padR}" y2="${sy(ln2).toFixed(1)}" stroke="var(--brand-primary)" stroke-width="1" stroke-dasharray="4 3" />
            <line x1="${padL}" y1="${sy(halfLn2).toFixed(1)}" x2="${W - padR}" y2="${sy(halfLn2).toFixed(1)}" stroke="var(--accent-amber)" stroke-width="1" stroke-dasharray="4 3" />
            <line x1="${padL}" y1="${sy(gamma).toFixed(1)}" x2="${W - padR}" y2="${sy(gamma).toFixed(1)}" stroke="var(--accent-emerald)" stroke-width="1.2" stroke-dasharray="5 3" />
            <polyline fill="none" stroke="var(--brand-primary)" stroke-width="2" points="${polyStd}" />
            <polyline fill="none" stroke="var(--accent-amber)" stroke-width="2" points="${poly40}" />
            <polyline fill="none" stroke="var(--accent-emerald)" stroke-width="2.2" points="${polyR}" />
            <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
            <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
            <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMax, 3)}</text>
            <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMin, 3)}</text>
            <text x="${padL + 4}" y="14" font-size="10" fill="var(--brand-primary)">— Orig → ln 2 (${fmtPlain(ln2, 4)})</text>
            <text x="${W / 2}" y="14" text-anchor="middle" font-size="10" fill="var(--accent-amber)">— Ex 40 → ½ln 2 (${fmtPlain(halfLn2, 4)})</text>
            <text x="${W - padR - 4}" y="14" text-anchor="end" font-size="10" fill="var(--accent-emerald)">— Riemann → γ=${fmtPlain(gamma, 3)}</text>
          `,
          "Alternating harmonic partial sums vs Example 40 and Riemann greedy rearrangement"
        );

        const showR = Math.min(10, N);
        const previewTerms = rTerms.slice(0, showR).join(" ").replace(/^\+/, "");
        const checkPts = [3, 6, 12, 18, N].filter((v, i, a) => v <= N && a.indexOf(v) === i);
        const rows = checkPts
          .map((m) => `<tr>
            <td>$${m}$</td>
            <td>$${fmt(sStd[m - 1], 6)}$</td>
            <td>$${fmt(sEx40[m - 1], 6)}$</td>
            <td>$${fmt(sRiem[m - 1], 6)}$</td>
            <td>$${fmtSci(Math.abs(sRiem[m - 1] - gamma), 3)}$</td>
          </tr>`)
          .join("");

        out.innerHTML = `
          ${infoBox(
            "--accent-emerald",
            "--bg-solution",
            `<p><strong>条件收敛与重排定理验证（Ex 37, Ex 40, Thm 29）：</strong></p>
             <ul>
               <li><strong>原交错调和级数：</strong> $s_{2k} \\nearrow \\ln 2 \\approx ${fmt(ln2, 6)} \\swarrow s_{2k-1}$，当前 $s_{${N}} = \\mathbf{${fmt(sStd[N - 1], 6)}}$。</li>
               <li><strong>讲义例 40 精确恒等式验证（$k = ${kTriple}$）：</strong> $s^{\\text{Ex40}}_{${3 * kTriple}} = \\mathbf{${fmt(s3k, 8)}} = \\frac{1}{2} s_{${2 * kTriple}} = \\mathbf{${fmt(halfS2k, 8)}} \\to \\frac{1}{2}\\ln 2 \\approx ${fmt(halfLn2, 6)}$。</li>
               <li><strong>黎曼贪心重排（目标 $\\gamma = ${fmt(gamma)}$）：</strong> 前 ${showR} 项为 $${previewTerms}${N > showR ? " + \\cdots" : ""}$，第 ${N} 项部分和 $T_{${N}} = \\mathbf{${fmt(sRiem[N - 1], 6)}}$（距 $\\gamma$ 误差 $${fmtSci(Math.abs(sRiem[N - 1] - gamma), 3)}$；已用正项 ${(posIdx - 1) / 2}$ 个，负项 ${(negIdx - 2) / 2}$ 个）。</li>
             </ul>`
          )}
          ${svgHtml}
          <table class="step-table">
            <thead><tr><th>项数 $m$</th><th>原级数 $s_m$ ($\\to \\ln 2$)</th><th>例 40 $s^{\\text{Ex40}}_m$ ($\\to \\frac{1}{2}\\ln 2$)</th><th>黎曼贪心 $T_m$ ($\\to ${fmt(gamma)}$)</th><th>$|T_m - \\gamma|$</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        `;
        renderMath(out);
        return;
      }

      // Mode (b): Example 41 / 2024-25 Q2g diverging Cauchy product
      const terms = [];
      for (let n = 2; n <= N + 1; n++) {
        let mag = 0;
        for (let k = 1; k <= n - 1; k++) mag += 1 / Math.sqrt(k * (n - k));
        const sign = n % 2 === 0 ? 1 : -1;
        terms.push({
          n,
          cn: sign * mag,
          mag,
          elemBound: (n - 1) / n,
          amgmBound: (2 * (n - 1)) / n
        });
      }

      const W = 620, H = 215, padL = 50, padR = 24, padT = 22, padB = 34;
      const yMin = 0, yMax = 3.45;
      const sx = (idx) => padL + (idx / Math.max(1, terms.length - 1)) * (W - padL - padR);
      const sy = (v) => padT + ((yMax - v) / (yMax - yMin)) * (H - padT - padB);
      const polyMag = terms.map((t, i) => `${sx(i).toFixed(1)},${sy(t.mag).toFixed(1)}`).join(" ");
      const polyAmgm = terms.map((t, i) => `${sx(i).toFixed(1)},${sy(t.amgmBound).toFixed(1)}`).join(" ");
      const polyElem = terms.map((t, i) => `${sx(i).toFixed(1)},${sy(t.elemBound).toFixed(1)}`).join(" ");

      const svgHtml = svgBox(
        W,
        H,
        `
          <line x1="${padL}" y1="${sy(Math.PI).toFixed(1)}" x2="${W - padR}" y2="${sy(Math.PI).toFixed(1)}" stroke="var(--accent-rose)" stroke-width="1.2" stroke-dasharray="4 3" />
          <text x="${W - padR - 4}" y="${(sy(Math.PI) - 5).toFixed(1)}" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-rose)">π ≈ 3.14159</text>
          <polyline fill="none" stroke="var(--accent-rose)" stroke-width="2.2" points="${polyMag}" />
          <polyline fill="none" stroke="var(--brand-primary)" stroke-width="1.8" points="${polyAmgm}" />
          <polyline fill="none" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="4 2" points="${polyElem}" />
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <text x="${padL + 6}" y="14" font-size="10" fill="var(--accent-rose)">— |cₙ| → π</text>
          <text x="${W * 0.48}" y="14" text-anchor="middle" font-size="10" fill="var(--brand-primary)">— AM-GM 2(n-1)/n ≥ 1</text>
          <text x="${W - padR - 4}" y="14" text-anchor="end" font-size="10" fill="var(--accent-amber)">-- (n-1)/n ≥ 1/2</text>
          <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">3.45</text>
          <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">0</text>
        `,
        "Diverging Cauchy product general term magnitude and lower bounds"
      );

      const pick = [2, 3, 4, 5, 10, 20, N + 1].filter((v, i, a) => v <= N + 1 && a.indexOf(v) === i);
      const rows = pick
        .map((n) => {
          const t = terms[n - 2];
          return `<tr>
            <td>$${t.n}$</td>
            <td>$${fmt(t.cn, 6)}$</td>
            <td>$${fmt(t.mag, 6)}$</td>
            <td>$${fmt(t.elemBound, 5)}$</td>
            <td>$${fmt(t.amgmBound, 5)}$</td>
          </tr>`;
        })
        .join("");

      out.innerHTML = `
        ${infoBox(
          "--accent-rose",
          "--bg-trap",
          `<p><strong>柯西乘积发散反例（Def 23, Ex 41 &amp; 2024–25 Q2g）：</strong> 两个因子级数 $\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{\\sqrt{n}}$ 皆条件收敛，但其 1-下标柯西乘积通项为
           $$c_n = \\sum_{k=1}^{n-1} a_k a_{n-k} = (-1)^{n-2} \\sum_{k=1}^{n-1} \\frac{1}{\\sqrt{k(n-k)}}\\quad (n \\ge 2).$$
           由基础界 $k(n-k) &lt; n^2$ 得 $|c_n| &gt; \\sum_{k=1}^{n-1}\\frac{1}{n} = \\frac{n-1}{n} \\ge \\frac{1}{2}$（修正讲义 p. 37 笔误），由 AM-GM 均值不等式 $\\sqrt{k(n-k)} \\le \\frac{n}{2}$ 得更紧下界 $|c_n| \\ge \\frac{2(n-1)}{n} \\ge 1$（实则 $|c_n| \\to \\pi$）。故 $c_n \\not\\to 0$，由项趋零判别法（Null Test）知柯西乘积<strong>发散</strong>！</p>`
        )}
        ${svgHtml}
        <table class="step-table">
          <thead><tr><th>$n$</th><th>$c_n$</th><th>$|c_n|$（渐近 $\\pi \\approx 3.14159$）</th><th>基础界 $(n-1)/n$</th><th>AM-GM 紧界 $2(n-1)/n$</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
      renderMath(out);
    },

    /* ----------------------------------------------------------------------
     * RUNNER 5 — Ch 5 Series Convergence Test Workbench
     * -------------------------------------------------------------------- */
    runCh5Lab() {
      const out = document.getElementById("sas_ch5_out");
      if (!out) return;

      const preset = readStr("sas_ch5_preset", "log_p");
      const param = readNum("sas_ch5_param", CH5_DEFAULT_PARAMS[preset] ?? 1);
      const N = readNum("sas_ch5_n", 20);

      setGroupVisible("sas_ch5_grp_param", preset !== "null_trap");
      const labelEl = document.getElementById("sas_ch5_param_label");
      const labelMap = {
        log_p: "指数参数 p (如 1 或 2):",
        krk: "公比参数 r (如 0.5 或 1):",
        cn_fact: "底数参数 c (如 10 或 1000):",
        alt_p: "指数参数 p (如 0.5, 1, 2):",
        six_nn: "底数参数 c (默认 6):",
        null_trap: "无额外参数"
      };
      if (labelEl) labelEl.textContent = labelMap[preset] || "参数:";

      if (preset !== "null_trap" && (!Number.isFinite(param) || Math.abs(param) > 10000)) {
        out.innerHTML = errorBanner("参数须为有效有限实数（$|\\text{param}| \\le 10000$）。");
        renderMath(out);
        return;
      }
      if (!Number.isFinite(N) || !Number.isInteger(N) || N < 6 || N > 60) {
        out.innerHTML = errorBanner("展示项数 $N$ 须为 $6$ 至 $60$ 之间的整数。");
        renderMath(out);
        return;
      }

      let titleLatex = "", startK = 1, verdict = "", verdictTone = "--accent-emerald", verdictBg = "--bg-solution";
      let nullDiag = "", ratioDiag = "", rootDiag = "", leibnizDiag = "", condDiag = "", exactSumNote = "";
      let termFn = () => 0;
      let signFn = () => 1;
      let logAbsFn = null; // overflow-safe log|a_k|

      if (preset === "log_p") {
        const p = param;
        startK = 2;
        titleLatex = `\\sum_{k=2}^{\\infty} \\frac{1}{k(\\ln k)^{${fmt(p, 3)}}}`;
        logAbsFn = (k) => -Math.log(k) - p * Math.log(Math.log(k));
        signFn = () => 1;
        termFn = (k) => {
          const la = logAbsFn(k);
          return la > 680 ? Infinity : Math.exp(la);
        };
        const conv = p > 1;
        verdict = conv ? "绝对收敛（正项收敛 · Absolutely Convergent）" : "发散（Divergent）";
        verdictTone = conv ? "--accent-emerald" : "--accent-rose";
        verdictBg = conv ? "--bg-solution" : "--bg-trap";
        nullDiag = `$a_k \\to 0$（必要条件满足，无法单独判敛）`;
        ratioDiag = `$\\lim \\frac{a_{k+1}}{a_k} = 1$（<strong>失效 / Inconclusive</strong>）`;
        rootDiag = `$\\lim a_k^{1/k} = 1$（<strong>失效 / Inconclusive</strong>）`;
        leibnizDiag = `不适用（非交错级数，$a_k &gt; 0$）`;
        condDiag =
          p > 0
            ? `适用（非增正项）：凝聚为 $\\sum_{k=1}^\\infty 2^k a_{2^k} = \\frac{1}{(\\ln 2)^{${fmt(p, 3)}}} \\sum_{k=1}^\\infty \\frac{1}{k^{${fmt(p, 3)}}}$，由 $p$-级数知 $p = ${fmt(p, 3)} ${conv ? "&gt; 1 \\implies \\textbf{收敛}" : "\\le 1 \\implies \\textbf{发散}"}$`
            : `当 $p = ${fmt(p, 3)} \\le 0$ 时 $\\frac{1}{k(\\ln k)^p} \\ge \\frac{1}{k}$（$k \\ge 3$），直接与调和级数比较即知<strong>发散</strong>`;
      } else if (preset === "krk") {
        const r = param;
        const ar = Math.abs(r);
        startK = 1;
        titleLatex = `\\sum_{k=1}^{\\infty} k\\,(${fmt(r, 3)})^k`;
        logAbsFn = (k) => (ar === 0 ? -Infinity : Math.log(k) + k * Math.log(ar));
        signFn = (k) => (r < 0 && k % 2 === 1 ? -1 : 1);
        termFn = (k) => {
          if (ar === 0) return 0;
          const la = logAbsFn(k);
          const s = signFn(k);
          return la > 680 ? s * Infinity : s * Math.exp(la);
        };
        const conv = ar < 1;
        verdict = conv ? "绝对收敛（Absolutely Convergent）" : "发散（Divergent）";
        verdictTone = conv ? "--accent-emerald" : "--accent-rose";
        verdictBg = conv ? "--bg-solution" : "--bg-trap";
        nullDiag = conv ? `$a_k \\to 0$（必要条件满足）` : `$|a_k| = k|r|^k ${ar === 1 ? "= k \\to \\infty" : "\\to \\infty"} \\neq 0 \\implies$ <strong>项趋零直接判发散</strong>`;
        ratioDiag = r === 0 ? `$a_k \\equiv 0$（平凡收敛于 $0$）` : `$\\lim \\frac{|a_{k+1}|}{|a_k|} = |r| = ${fmt(ar, 4)}$（${ar < 1 ? "$&lt; 1 \\implies$ 绝对收敛" : ar > 1 ? "$&gt; 1 \\implies$ 发散" : "$= 1$ 失效，须回退项趋零"}）`;
        rootDiag = `$\\lim |a_k|^{1/k} = \\lim k^{1/k}|r| = ${fmt(ar, 4)}$（${ar < 1 ? "$&lt; 1 \\implies$ 绝对收敛" : ar > 1 ? "$&gt; 1 \\implies$ 发散" : "$= 1$ 失效"}）`;
        leibnizDiag = r < 0 ? `交错符号，但仅当 $|r| &lt; 1$ 时 $|a_k| \\to 0$（此时已绝对收敛）` : `不适用（各项同号）`;
        condDiag =
          r === 0
            ? `平凡零级数，无需凝聚`
            : r > 0 && r < 1
              ? `对尾段 $k \\ge \\left[\\frac{r}{1-r}\\right] + 1$，正项 $k r^k$ 单调递减，由定理 25 与定理 36 得凝聚项 $2^k \\cdot 2^k r^{2^k} = 4^k r^{2^k}$（收敛）`
              : r >= 1
                ? `不适用（$k r^k$ 严格递增，不满足定理 36 的非增前提；已由项趋零判别法直接判发散）`
                : `不适用（交错非正项级数）`;
        if (conv) exactSumNote = `精确闭式和（由幂级数逐项求导，Ch 6 Thm 41）：$\\sum_{k=1}^\\infty k r^k = \\frac{r}{(1-r)^2} = \\mathbf{${fmt(r / ((1 - r) * (1 - r)), 6)}}$。`;
      } else if (preset === "cn_fact") {
        const c = param;
        const ac = Math.abs(c);
        startK = 1;
        titleLatex = `\\sum_{n=1}^{\\infty} \\frac{(${fmt(c, 3)})^n}{n!}`;
        logAbsFn = (n) => (ac === 0 ? -Infinity : n * Math.log(ac) - logFactorial(n));
        signFn = (n) => (c < 0 && n % 2 === 1 ? -1 : 1);
        termFn = (n) => {
          if (ac === 0) return 0;
          const la = logAbsFn(n);
          const s = signFn(n);
          return la > 680 ? s * Infinity : s * Math.exp(la);
        };
        verdict = "绝对收敛（对任意 c ∈ ℝ 恒成立 · Absolutely Convergent）";
        verdictTone = "--accent-emerald";
        verdictBg = "--bg-solution";
        nullDiag = `$\\frac{|c|^n}{n!} \\to 0$（例 26(v)；切忌仅靠“$n!$ 增长更快”口头作答，2024–25 Q2e 扣分点！）`;
        ratioDiag = ac === 0 ? `零级数，平凡收敛` : `$\\frac{|a_{n+1}|}{|a_n|} = \\frac{${fmt(ac, 3)}}{n+1} \\to \\mathbf{0} &lt; 1 \\implies$ <strong>比值判别法（Thm 32）直接判绝对收敛</strong>`;
        rootDiag = ac === 0 ? `零级数，$|a_n|^{1/n} \\equiv 0 &lt; 1$（平凡绝对收敛）` : `$|a_n|^{1/n} = \\frac{${fmt(ac, 3)}}{(n!)^{1/n}} \\sim \\frac{e\\cdot ${fmt(ac, 3)}}{n} \\to \\mathbf{0} &lt; 1$（由引理 5，亦判绝对收敛）`;
        leibnizDiag = c < 0 ? `交错项，但已由比值法得更强的绝对收敛` : `不适用（非负项）`;
        condDiag = `无需凝聚（比值法已 1 步终结）`;
        if (Math.abs(c) <= 50) {
          exactSumNote = `精确闭式和：$\\sum_{n=1}^\\infty \\frac{c^n}{n!} = e^{${fmt(c, 3)}} - 1 \\approx \\mathbf{${fmt(Math.exp(c) - 1, 6)}}$。`;
        } else if (c > 50) {
          exactSumNote = `精确闭式和为 $e^{${fmt(c, 3)}} - 1$（量级 $\\approx 10^{${Math.floor(c * Math.LOG10E)}}$；即使 $c = 1000$，从 $n &gt; 1000$ 起比值 $\\frac{1000}{n+1} &lt; 1$，级数依然绝对收敛！）。`;
        } else {
          exactSumNote = `精确闭式和为 $e^{${fmt(c, 3)}} - 1 \\approx \\mathbf{-1}$（因 $0 &lt; e^{${fmt(c, 3)}} &lt; 10^{-21}$，精确和极其接近 $-1$，量级为 $O(1)$；虽然中间项 $|c|^n/n!$ 极大，比值 $|c|/(n+1) \\to 0$ 保证级数仍绝对收敛！）。`;
        }
      } else if (preset === "alt_p") {
        const p = param;
        startK = 1;
        titleLatex = `\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n^{${fmt(p, 3)}}}`;
        logAbsFn = (n) => -p * Math.log(n);
        signFn = (n) => (n % 2 === 1 ? 1 : -1);
        termFn = (n) => {
          const la = logAbsFn(n);
          const s = signFn(n);
          return la > 680 ? s * Infinity : s * Math.exp(la);
        };
        if (p > 1) {
          verdict = "绝对收敛（Absolutely Convergent）";
          verdictTone = "--accent-emerald";
          verdictBg = "--bg-solution";
        } else if (p > 0) {
          verdict = "条件收敛（Conditionally Convergent）";
          verdictTone = "--accent-amber";
          verdictBg = "--bg-intuition";
        } else {
          verdict = "发散（Divergent）";
          verdictTone = "--accent-rose";
          verdictBg = "--bg-trap";
        }
        nullDiag = p > 0 ? `$|a_n| = n^{-${fmt(p, 3)}} \\to 0$（必要条件满足）` : `$|a_n| = n^{${fmt(-p, 3)}} \\not\\to 0 \\implies$ <strong>项趋零直接判发散</strong>`;
        ratioDiag = `$\\lim \\frac{|a_{n+1}|}{|a_n|} = 1$（<strong>失效 / Inconclusive</strong>）`;
        rootDiag = `$\\lim |a_n|^{1/n} = 1$（<strong>失效 / Inconclusive</strong>）`;
        leibnizDiag = p > 0 ? `满足非增且趋零（$p = ${fmt(p, 3)} &gt; 0$）$\\implies$ <strong>莱布尼茨判别法（Thm 35）判原级数收敛</strong>` : `不满足 $|a_n| \\to 0$（失效）`;
        condDiag =
          p >= 0
            ? `对绝对值级数 $\\sum n^{-${fmt(p, 3)}}$（非增非负项）凝聚得 $\\sum 2^{k(1-${fmt(p, 3)})}$：${p > 1 ? "收敛（绝对收敛）" : "发散（故不绝对收敛）"}`
            : `不适用（绝对值 $|a_n| = n^{${fmt(-p, 3)}}$ 严格递增，不满足定理 36 的非增前提；已由项趋零判别法直接判发散）`;
      } else if (preset === "six_nn") {
        const c = param;
        const ac = Math.abs(c);
        startK = 1;
        titleLatex = `\\sum_{n=1}^{\\infty} \\frac{(${fmt(c, 3)})^n}{n^n}`;
        logAbsFn = (n) => (ac === 0 ? -Infinity : n * (Math.log(ac) - Math.log(n)));
        signFn = (n) => (c < 0 && n % 2 === 1 ? -1 : 1);
        termFn = (n) => {
          if (ac === 0) return 0;
          const la = logAbsFn(n);
          const s = signFn(n);
          return la > 680 ? s * Infinity : s * Math.exp(la);
        };
        verdict = "绝对收敛（对任意 c ∈ ℝ 恒成立 · Absolutely Convergent）";
        verdictTone = "--accent-emerald";
        verdictBg = "--bg-solution";
        nullDiag = `$|a_n| = (|c|/n)^n \\to 0$`;
        ratioDiag = ac === 0 ? `零级数` : `$\\frac{|a_{n+1}|}{|a_n|} = \\frac{${fmt(ac, 3)}}{n+1}\\left(1+\\frac{1}{n}\\right)^{-n} \\sim \\frac{${fmt(ac, 3)}}{e(n+1)} \\to 0$（可行但繁琐）`;
        rootDiag = `$|a_n|^{1/n} = \\frac{${fmt(ac, 3)}}{n} \\to \\mathbf{0} &lt; 1 \\implies$ <strong>根值判别法（Thm 34，2025–26 Q2e 考官首推！）一步判绝对收敛</strong>`;
        leibnizDiag = c < 0 ? `交错项，但根值法已直接得绝对收敛` : `不适用（非负项）`;
        condDiag = `无需凝聚（根值法最优）`;
      } else {
        // null_trap: sum (-1)^n / n^(1/n) (2024-25 Q2d)
        startK = 1;
        titleLatex = `\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^{1/n}}`;
        logAbsFn = (n) => -Math.log(n) / n;
        signFn = (n) => (n % 2 === 0 ? 1 : -1);
        termFn = (n) => signFn(n) / Math.pow(n, 1 / n);
        verdict = "发散（Divergent — 2024–25 Q2d 项趋零经典陷阱）";
        verdictTone = "--accent-rose";
        verdictBg = "--bg-trap";
        nullDiag = `由例 25 知 $n^{1/n} \\to 1$，故 $|a_n| = \\frac{1}{n^{1/n}} \\to \\mathbf{1} \\neq 0 \\implies a_n \\not\\to 0$，<strong>项趋零判别法直接判发散！</strong>`;
        ratioDiag = `$\\lim \\frac{|a_{n+1}|}{|a_n|} = 1$（失效）`;
        rootDiag = `$\\lim |a_n|^{1/n} = 1$（失效）`;
        leibnizDiag = `<strong>不适用！</strong> 既不满足 $|a_n| \\to 0$，且 $n^{-1/n}$ 对 $n \\ge 3$ 反而是严格递增的（趋向 $1$）`;
        condDiag = `不适用（交错且不趋零）`;
      }

      // Compute partial sums & values cleanly (safe against overflow for extreme parameters)
      const ks = [], aVals = [], sVals = [], aDisp = [], sDisp = [];
      let sum = 0;
      let overflowed = false;
      for (let i = 0; i < N; i++) {
        const k = startK + i;
        ks.push(k);
        const ak = termFn(k);
        aVals.push(ak);
        if (!Number.isFinite(ak) || Math.abs(ak) > 1e150) {
          overflowed = true;
          const la = logAbsFn ? logAbsFn(k) / Math.LN10 : NaN;
          const sgn = signFn(k) < 0 ? "-" : "";
          aDisp.push(Number.isFinite(la) ? `\\approx ${sgn}10^{${la.toFixed(1)}}` : "\\text{overflow}");
          sVals.push(NaN);
          sDisp.push("\\text{大数（见对数尺度）}");
        } else {
          sum += ak;
          if (!Number.isFinite(sum) || Math.abs(sum) > 1e150) {
            overflowed = true;
            aDisp.push(fmt(ak, 6));
            sVals.push(NaN);
            sDisp.push("\\text{大数（见对数尺度）}");
          } else {
            aDisp.push(fmt(ak, 6));
            sVals.push(sum);
            sDisp.push(fmt(sum, 6));
          }
        }
      }

      // SVG bar + partial-sum plot (falls back cleanly to log10|a_k| if huge terms)
      const W = 620, H = 210, padL = 54, padR = 24, padT = 22, padB = 34;
      let svgInner = "";
      if (overflowed && logAbsFn) {
        const logs = ks.map((k) => logAbsFn(k) / Math.LN10).filter(Number.isFinite);
        const rawLogs = ks.map((k) => logAbsFn(k) / Math.LN10);
        const yMin = (logs.length ? Math.min(...logs) : -1) - 2;
        const yMax = (logs.length ? Math.max(...logs) : 1) + 2;
        const sx = (i) => padL + (i / Math.max(1, N - 1)) * (W - padL - padR);
        const sy = (v) => padT + ((yMax - v) / Math.max(1e-9, yMax - yMin)) * (H - padT - padB);
        const poly = rawLogs
          .map((v, i) => (Number.isFinite(v) ? `${sx(i).toFixed(1)},${sy(v).toFixed(1)}` : null))
          .filter(Boolean)
          .join(" ");
        svgInner = `
          <polyline fill="none" stroke="var(--brand-primary)" stroke-width="2.2" points="${poly}" />
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMax, 4)}</text>
          <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMin, 4)}</text>
          <text x="${(padL + W - padR) / 2}" y="14" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">log₁₀|aₙ| scale (overflow-safe logarithmic view)</text>
        `;
      } else {
        const finiteS = sVals.filter(Number.isFinite);
        const finiteA = aVals.filter(Number.isFinite);
        let yMin = Math.min(0, ...finiteS, ...finiteA);
        let yMax = Math.max(0, ...finiteS, ...finiteA);
        if (!Number.isFinite(yMin) || !Number.isFinite(yMax) || Math.abs(yMax - yMin) < 1e-9) { yMin = -1; yMax = 1; }
        const yPad = (yMax - yMin) * 0.1;
        yMin -= yPad; yMax += yPad;
        const bw = Math.max(3, ((W - padL - padR) / N) * 0.55);
        const sx = (i) => padL + ((i + 0.5) / N) * (W - padL - padR);
        const sy = (v) => padT + ((yMax - v) / (yMax - yMin)) * (H - padT - padB);
        const y0 = sy(0);
        const bars = aVals
          .map((v, i) => {
            if (!Number.isFinite(v)) return "";
            const top = Math.min(y0, sy(v));
            const h = Math.max(1, Math.abs(sy(v) - y0));
            const fill = v >= 0 ? "var(--bg-accent-soft)" : "var(--bg-trap)";
            const stroke = v >= 0 ? "var(--brand-primary)" : "var(--accent-rose)";
            return `<rect x="${(sx(i) - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="1" />`;
          })
          .join("");
        const polyS = sVals
          .map((v, i) => (Number.isFinite(v) ? `${sx(i).toFixed(1)},${sy(v).toFixed(1)}` : null))
          .filter(Boolean)
          .join(" ");
        svgInner = `
          <line x1="${padL}" y1="${y0.toFixed(1)}" x2="${W - padR}" y2="${y0.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />
          ${bars}
          <polyline fill="none" stroke="var(${verdictTone})" stroke-width="2.2" points="${polyS}" />
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMax, 3)}</text>
          <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMin, 3)}</text>
          <text x="${padL + 6}" y="14" font-size="10" fill="var(--text-secondary)">Bars: aₖ | Line: Partial Sum sₙ (k = ${startK}..${startK + N - 1})</text>
        `;
      }

      const svgHtml = svgBox(W, H, svgInner, "Series terms and partial sums plot");

      const sampleIdx = [0, 1, 2, 4, Math.min(9, N - 1), N - 1].filter((v, i, a) => v >= 0 && v < N && a.indexOf(v) === i);
      const tblRows = sampleIdx
        .map((i) => `<tr><td>$${ks[i]}$</td><td>$${aDisp[i]}$</td><td>$${sDisp[i]}$</td></tr>`)
        .join("");

      out.innerHTML = `
        ${infoBox(
          verdictTone,
          verdictBg,
          `<p><strong>待测级数：</strong> $${titleLatex}$ $\\implies$ <strong>最终分类：${verdict}</strong></p>
           ${exactSumNote ? `<p style="margin-top:4px;">${exactSumNote}</p>` : ""}`
        )}
        <table class="step-table">
          <thead><tr><th>判别法 Test</th><th>诊断结果与依据 Diagnostic</th></tr></thead>
          <tbody>
            <tr><td><strong>1. 项趋零判别法 (Null Test)</strong></td><td>${nullDiag}</td></tr>
            <tr><td><strong>2. 比值判别法 (Ratio Test, Thm 32)</strong></td><td>${ratioDiag}</td></tr>
            <tr><td><strong>3. 根值判别法 (Root Test, Thm 34)</strong></td><td>${rootDiag}</td></tr>
            <tr><td><strong>4. 莱布尼茨判别法 (Leibniz, Thm 35)</strong></td><td>${leibnizDiag}</td></tr>
            <tr><td><strong>5. 柯西凝聚判别法 (Cauchy, Thm 36)</strong></td><td>${condDiag}</td></tr>
          </tbody>
        </table>
        ${svgHtml}
        <table class="step-table">
          <thead><tr><th>下标 $k$</th><th>通项 $a_k$</th><th>部分和 $s_k$</th></tr></thead>
          <tbody>${tblRows}</tbody>
        </table>
      `;
      renderMath(out);
    },

    /* ----------------------------------------------------------------------
     * RUNNER 6 — Ch 6 Cauchy-Hadamard Power Series & Taylor Approximator Lab
     * -------------------------------------------------------------------- */
    runCh6Lab() {
      const out = document.getElementById("sas_ch6_out");
      if (!out) return;

      const mode = readStr("sas_ch6_mode", "ch_radius");
      setGroupVisible("sas_ch6_grp_ps", mode === "ch_radius");
      setGroupVisible("sas_ch6_grp_n", mode === "ch_radius");
      setGroupVisible("sas_ch6_grp_fn", mode === "taylor");
      setGroupVisible("sas_ch6_grp_deg", mode === "taylor");

      const x0 = readNum("sas_ch6_x", 0.2);
      if (!Number.isFinite(x0) || Math.abs(x0) > 20) {
        out.innerHTML = errorBanner("测试点 $x_0$ 须位于 $[-20, 20]$ 内。");
        renderMath(out);
        return;
      }

      if (mode === "ch_radius") {
        const psKey = readStr("sas_ch6_ps", "q24_2h");
        const N = readNum("sas_ch6_n", 24);
        if (!Number.isFinite(N) || !Number.isInteger(N) || N < 8 || N > 40) {
          out.innerHTML = errorBanner("观察项数 $N$ 须为 $8$ 至 $40$ 之间的整数。");
          renderMath(out);
          return;
        }

        const psSpecs = {
          q24_2h: {
            source: "2024–25 Q2(h)",
            latex: "\\sum_{n=1}^{\\infty} \\frac{(3 + (-1)^n)^n}{n}\\,x^n",
            startN: 1,
            rho: 4,
            rhoTex: "\\limsup_{n\\to\\infty} |a_n|^{1/n} = \\max\\{2, 4\\} = 4 \\quad (\\text{极限不存在!})",
            R: 0.25,
            RTex: "\\frac{1}{4}",
            leftClosed: false,
            rightClosed: false,
            intervalTex: "\\left(-\\frac{1}{4},\\ \\frac{1}{4}\\right)",
            leftReason: "$x = -\\frac{1}{4}$ 时，偶项为 $+\\frac{1}{n}$（发散），奇项为 $-\\frac{(1/2)^n}{n}$（绝对收敛）；发散级数与收敛级数之和必<strong>发散</strong>！",
            rightReason: "$x = +\\frac{1}{4}$ 时，偶项为 $+\\frac{1}{n}$（调和级数发散），奇项为 $+\\frac{(1/2)^n}{n} &gt; 0$，故部分和趋于 $+\\infty$，<strong>发散</strong>！",
            rootMag: (n) => (3 + (n % 2 === 0 ? 1 : -1)) / Math.pow(n, 1 / n),
            termAt: (n, x) => Math.pow((3 + (n % 2 === 0 ? 1 : -1)) * x, n) / n
          },
          q23_2d: {
            source: "2023–24 Q2(d)",
            latex: "\\sum_{n=0}^{\\infty} \\frac{2^n}{n + 1}\\,x^n",
            startN: 0,
            rho: 2,
            rhoTex: "\\lim_{n\\to\\infty} \\left(\\frac{2^n}{n+1}\\right)^{1/n} = 2",
            R: 0.5,
            RTex: "\\frac{1}{2}",
            leftClosed: true,
            rightClosed: false,
            intervalTex: "\\left[-\\frac{1}{2},\\ \\frac{1}{2}\\right)",
            leftReason: "$x = -\\frac{1}{2}$ 时得 $\\sum_{n=0}^\\infty \\frac{(-1)^n}{n+1}$（交错调和级数），由莱布尼茨判别法（Thm 35）<strong>条件收敛</strong>。",
            rightReason: "$x = +\\frac{1}{2}$ 时得 $\\sum_{n=0}^\\infty \\frac{1}{n+1}$（调和级数），<strong>发散</strong>。",
            rootMag: (n) => (n === 0 ? 1 : 2 / Math.pow(n + 1, 1 / n)),
            termAt: (n, x) => Math.pow(2 * x, n) / (n + 1)
          },
          q25_2f: {
            source: "2025–26 Q2(f)",
            latex: "\\sum_{n=1}^{\\infty} \\frac{x^n}{\\sqrt{n}}",
            startN: 1,
            rho: 1,
            rhoTex: "\\lim_{n\\to\\infty} n^{-1/(2n)} = 1",
            R: 1,
            RTex: "1",
            leftClosed: true,
            rightClosed: false,
            intervalTex: "[-1,\\ 1)",
            leftReason: "$x = -1$ 时得 $\\sum_{n=1}^\\infty \\frac{(-1)^n}{\\sqrt{n}}$，由莱布尼茨判别法（Thm 35）<strong>条件收敛</strong>。",
            rightReason: "$x = 1$ 时得 $\\sum_{n=1}^\\infty \\frac{1}{\\sqrt{n}}$（$p = \\frac{1}{2} \\le 1$ 的 $p$-级数），<strong>发散</strong>。",
            rootMag: (n) => Math.pow(n, -0.5 / n),
            termAt: (n, x) => Math.pow(x, n) / Math.sqrt(n)
          },
          ex47_log: {
            source: "Notes Ex 47",
            latex: "\\sum_{n=1}^{\\infty} \\frac{x^n}{n}",
            startN: 1,
            rho: 1,
            rhoTex: "\\lim_{n\\to\\infty} n^{-1/n} = 1",
            R: 1,
            RTex: "1",
            leftClosed: true,
            rightClosed: false,
            intervalTex: "[-1,\\ 1)",
            leftReason: "$x = -1$ 时得 $-\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n} = -\\ln 2$，<strong>条件收敛</strong>。",
            rightReason: "$x = 1$ 时得调和级数 $\\sum_{n=1}^\\infty \\frac{1}{n}$，<strong>发散</strong>。",
            rootMag: (n) => Math.pow(n, -1 / n),
            termAt: (n, x) => Math.pow(x, n) / n
          }
        };

        const ps = psSpecs[psKey] || psSpecs.q24_2h;
        const roots = [];
        for (let n = 1; n <= N; n++) roots.push({ n, r: ps.rootMag(n) });

        // Evaluate partial sums at x0
        let partialSum = 0;
        const sampleSums = [];
        const checkNs = [1, 2, 4, 8, 12, N];
        for (let n = ps.startN; n <= N; n++) {
          const t = ps.termAt(n, x0);
          partialSum += t;
          if (checkNs.includes(n)) sampleSums.push({ n, t, s: partialSum });
        }

        const ax = Math.abs(x0);
        const atLeft = Math.abs(x0 + ps.R) < 1e-9;
        const atRight = Math.abs(x0 - ps.R) < 1e-9;
        let xStatus = "";
        let xTone = "--accent-emerald";
        if (ax < ps.R - 1e-9) {
          xStatus = `$|x_0| = ${fmt(ax, 5)} &lt; R = ${ps.RTex}$ $\\implies$ 位于开区间内，<strong>绝对收敛</strong>（$S_{${N}}(${fmt(x0, 4)}) \\approx \\mathbf{${fmt(partialSum, 6)}}$）。`;
        } else if (atLeft) {
          xTone = ps.leftClosed ? "--accent-amber" : "--accent-rose";
          xStatus = `位于左端点 $x_0 = -R = -${ps.RTex}$：${ps.leftReason}`;
        } else if (atRight) {
          xTone = ps.rightClosed ? "--accent-amber" : "--accent-rose";
          xStatus = `位于右端点 $x_0 = +R = ${ps.RTex}$：${ps.rightReason}`;
        } else {
          xTone = "--accent-rose";
          xStatus = `$|x_0| = ${fmt(ax, 5)} &gt; R = ${ps.RTex}$ $\\implies$ 超出收敛半径，通项发散（$S_{${N}}(${fmt(x0, 4)}) \\approx ${fmt(partialSum, 5)}$），<strong>发散</strong>！`;
        }

        // SVG: |a_n|^(1/n) scatter + limsup line
        const W = 620, H = 205, padL = 50, padR = 24, padT = 22, padB = 34;
        const yMin = 0, yMax = Math.max(ps.rho * 1.18, ...roots.map((o) => o.r)) + 0.2;
        const sx = (n) => padL + ((n - 1) / Math.max(1, N - 1)) * (W - padL - padR);
        const sy = (v) => padT + ((yMax - v) / Math.max(1e-9, yMax - yMin)) * (H - padT - padB);
        const dots = roots
          .map((o) => `<circle cx="${sx(o.n).toFixed(1)}" cy="${sy(o.r).toFixed(1)}" r="3.6" fill="${o.n % 2 === 0 ? "var(--accent-rose)" : "var(--brand-primary)"}" />`)
          .join("");

        const svgHtml = svgBox(
          W,
          H,
          `
            <line x1="${padL}" y1="${sy(ps.rho).toFixed(1)}" x2="${W - padR}" y2="${sy(ps.rho).toFixed(1)}" stroke="var(--accent-rose)" stroke-width="1.6" stroke-dasharray="5 3" />
            <text x="${W - padR - 4}" y="${Math.max(padT + 11, sy(ps.rho) - 5).toFixed(1)}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-rose)">ρ = limsup |aₙ|^(1/n) = ${ps.rho}  ⇒  R = ${ps.rho === 1 ? "1" : "1/" + ps.rho}</text>
            ${dots}
            <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
            <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
            <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMax, 3)}</text>
            <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">0</text>
            <text x="${padL + 6}" y="14" font-size="10" fill="var(--text-secondary)">Rose: even n | Cobalt: odd n — visualizing |aₙ|^(1/n)</text>
          `,
          "Cauchy-Hadamard root sequence plot"
        );

        out.innerHTML = `
          ${infoBox(
            xTone,
            xTone === "--accent-emerald" ? "--bg-solution" : xTone === "--accent-amber" ? "--bg-intuition" : "--bg-trap",
            `<p><strong>幂级数（${esc(ps.source)}）：</strong> $${ps.latex}$</p>
             <ul>
               <li><strong>Cauchy–Hadamard 上极限（Thm 38）：</strong> $${ps.rhoTex}$ $\\implies$ 收敛半径 $R = \\mathbf{${ps.RTex}}$。</li>
               <li><strong>左端点：</strong> ${ps.leftReason}</li>
               <li><strong>右端点：</strong> ${ps.rightReason}</li>
               <li><strong>完整收敛域：</strong> $S = \\mathbf{${ps.intervalTex}}$。</li>
               <li><strong>当前测试点 $x_0 = ${fmt(x0, 5)}$：</strong> ${xStatus}</li>
             </ul>`
          )}
          ${svgHtml}
          <table class="step-table">
            <thead><tr><th>$n$</th><th>$|a_n|^{1/n}$</th><th>通项 $a_n x_0^n$</th><th>部分和 $S_n(${fmt(x0, 4)})$</th></tr></thead>
            <tbody>
              ${sampleSums
                .map((r) => `<tr><td>$${r.n}$</td><td>$${fmt(ps.rootMag(r.n), 6)}$</td><td>$${fmt(r.t, 6)}$</td><td>$${fmt(r.s, 6)}$</td></tr>`)
                .join("")}
            </tbody>
          </table>
        `;
        renderMath(out);
        return;
      }

      // Mode (b): Taylor / Maclaurin Degree-N Polynomial Plotter
      const fnKey = readStr("sas_ch6_fn", "exp_cos");
      const deg = readNum("sas_ch6_deg", 4);
      if (!Number.isFinite(deg) || !Number.isInteger(deg) || deg < 0 || deg > 12) {
        out.innerHTML = errorBanner("泰勒阶数 $N$ 须为 $0$ 至 $12$ 之间的整数。");
        renderMath(out);
        return;
      }

      const fnSpecs = {
        exp: { latex: "e^x", R: Infinity, RTex: "\\infty", domMin: -2.4, domMax: 2.4, valid: () => true, eval: (x) => Math.exp(x) },
        sin: { latex: "\\sin x", R: Infinity, RTex: "\\infty", domMin: -4.0, domMax: 4.0, valid: () => true, eval: (x) => Math.sin(x) },
        cos: { latex: "\\cos x", R: Infinity, RTex: "\\infty", domMin: -4.0, domMax: 4.0, valid: () => true, eval: (x) => Math.cos(x) },
        ln1p: { latex: "\\ln(1 + x)", R: 1, RTex: "1", domMin: -0.92, domMax: 1.5, valid: (x) => x > -1, eval: (x) => Math.log(1 + x) },
        geom: { latex: "\\frac{1}{1 - x}", R: 1, RTex: "1", domMin: -1.35, domMax: 0.86, valid: (x) => Math.abs(1 - x) > 1e-9, eval: (x) => 1 / (1 - x) },
        exp_cos: { latex: "e^{-3x}\\cos(2x)", R: Infinity, RTex: "\\infty", domMin: -1.1, domMax: 1.1, valid: () => true, eval: (x) => Math.exp(-3 * x) * Math.cos(2 * x) }
      };

      const fs = fnSpecs[fnKey] || fnSpecs.exp;
      const coeffs = maclaurinCoeffs(fnKey, deg);
      const tVal = evalPoly(coeffs, x0);
      const fValid = fs.valid(x0);
      const fVal = fValid ? fs.eval(x0) : NaN;
      const absErr = fValid ? Math.abs(fVal - tVal) : NaN;

      // Format polynomial LaTeX cleanly
      const polyTerms = [];
      for (let k = 0; k <= deg; k++) {
        const ck = coeffs[k];
        if (Math.abs(ck) < 1e-13) continue;
        const sign = ck < 0 ? "-" : polyTerms.length === 0 ? "" : "+";
        const mag = Math.abs(ck);
        const magStr = k > 0 && Math.abs(mag - 1) < 1e-10 ? "" : fmt(mag, 5);
        const xStr = k === 0 ? "" : k === 1 ? "x" : `x^{${k}}`;
        polyTerms.push(`${sign}${magStr}${xStr}`);
      }
      const polyLatex = polyTerms.length ? polyTerms.join(" ") : "0";

      // Plot exact f(x) vs T_N(x) on [domMin, domMax]
      const W = 620, H = 225, padL = 52, padR = 24, padT = 22, padB = 34;
      const samples = 120;
      const xsPlot = [], fPlot = [], tPlot = [];
      for (let i = 0; i <= samples; i++) {
        const xv = fs.domMin + (i / samples) * (fs.domMax - fs.domMin);
        xsPlot.push(xv);
        fPlot.push(fs.valid(xv) ? fs.eval(xv) : NaN);
        tPlot.push(evalPoly(coeffs, xv));
      }
      const finiteF = fPlot.filter(Number.isFinite);
      let yMin = Math.min(...finiteF), yMax = Math.max(...finiteF);
      const span = Math.max(1.5, yMax - yMin);
      const clampMin = yMin - 0.35 * span, clampMax = yMax + 0.35 * span;
      yMin = Math.max(clampMin, Math.min(yMin, ...tPlot));
      yMax = Math.min(clampMax, Math.max(yMax, ...tPlot));
      const yPad = (yMax - yMin) * 0.08;
      yMin -= yPad; yMax += yPad;

      const sx = (xv) => padL + ((xv - fs.domMin) / (fs.domMax - fs.domMin)) * (W - padL - padR);
      const sy = (yv) => {
        const clamped = Math.max(yMin, Math.min(yMax, yv));
        return padT + ((yMax - clamped) / Math.max(1e-9, yMax - yMin)) * (H - padT - padB);
      };

      const polyExact = xsPlot
        .map((xv, i) => (Number.isFinite(fPlot[i]) ? `${sx(xv).toFixed(1)},${sy(fPlot[i]).toFixed(1)}` : null))
        .filter(Boolean)
        .join(" ");
      const polyTaylor = xsPlot.map((xv, i) => `${sx(xv).toFixed(1)},${sy(tPlot[i]).toFixed(1)}`).join(" ");

      let markers = "";
      if (Number.isFinite(fs.R)) {
        for (const bd of [-fs.R, fs.R]) {
          if (bd >= fs.domMin && bd <= fs.domMax) {
            markers += `<line x1="${sx(bd).toFixed(1)}" y1="${padT}" x2="${sx(bd).toFixed(1)}" y2="${H - padB}" stroke="var(--accent-amber)" stroke-width="1.2" stroke-dasharray="4 3" />`;
          }
        }
      }
      if (x0 >= fs.domMin && x0 <= fs.domMax) {
        if (fValid) markers += `<circle cx="${sx(x0).toFixed(1)}" cy="${sy(fVal).toFixed(1)}" r="4.5" fill="var(--brand-primary)" />`;
        markers += `<circle cx="${sx(x0).toFixed(1)}" cy="${sy(tVal).toFixed(1)}" r="4.2" fill="var(--accent-rose)" />`;
      }

      const svgHtml = svgBox(
        W,
        H,
        `
          ${yMin < 0 && yMax > 0 ? `<line x1="${padL}" y1="${sy(0).toFixed(1)}" x2="${W - padR}" y2="${sy(0).toFixed(1)}" stroke="var(--border-color)" stroke-width="1" />` : ""}
          ${fs.domMin < 0 && fs.domMax > 0 ? `<line x1="${sx(0).toFixed(1)}" y1="${padT}" x2="${sx(0).toFixed(1)}" y2="${H - padB}" stroke="var(--border-color)" stroke-width="1" />` : ""}
          ${markers}
          <polyline fill="none" stroke="var(--brand-primary)" stroke-width="2.4" points="${polyExact}" />
          <polyline fill="none" stroke="var(--accent-rose)" stroke-width="2" stroke-dasharray="6 3" points="${polyTaylor}" />
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2" />
          <text x="${padL - 6}" y="${padT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMax, 3)}</text>
          <text x="${padL - 6}" y="${H - padB}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtPlain(yMin, 3)}</text>
          <text x="${padL + 6}" y="14" font-size="10" fill="var(--brand-primary)">— Exact f(x)</text>
          <text x="${W - padR - 4}" y="14" text-anchor="end" font-size="10" fill="var(--accent-rose)">-- Maclaurin T<tspan dy="3" font-size="8">${deg}</tspan><tspan dy="-3">(x)</tspan></text>
          <text x="${padL}" y="${H - 10}" font-size="10" fill="var(--text-muted)">x = ${fs.domMin}</text>
          <text x="${W - padR}" y="${H - 10}" text-anchor="end" font-size="10" fill="var(--text-muted)">x = ${fs.domMax}</text>
        `,
        "Exact function vs Maclaurin polynomial plot"
      );

      out.innerHTML = `
        ${infoBox(
          "--brand-primary",
          "--bg-accent-soft",
          `<p><strong>函数 $f(x) = ${fs.latex}$ 的 $${deg}$ 阶麦克劳林多项式（收敛半径 $R = ${fs.RTex}$）：</strong></p>
           $$T_{${deg}}(x) = ${polyLatex}$$
           <p style="margin-top:4px;">在 $x_0 = ${fmt(x0, 5)}$ 处：${fValid ? `$f(x_0) = \\mathbf{${fmt(fVal, 8)}}$，` : `$f(x_0)$ 无定义，`} $T_{${deg}}(x_0) = \\mathbf{${fmt(tVal, 8)}}$${fValid ? `，绝对误差 $|f(x_0) - T_{${deg}}(x_0)| = \\mathbf{${fmtSci(absErr, 3)}}$` : ""}。<em>（注：讲义第 46 页明确说明余项 $r_m(x) \\to 0$ 的一般证明超出 J1SAS 考纲范围，本实验用于直观观察收敛半径内外的逼近行为。）</em></p>`
        )}
        ${svgHtml}
        <table class="step-table">
          <thead><tr><th>阶数 $k$</th><th>系数 $a_k = f^{(k)}(0)/k!$</th><th>单项 $a_k x_0^k$</th><th>累计 $T_k(${fmt(x0, 4)})$</th></tr></thead>
          <tbody>
            ${coeffs
              .map((ck, k) => {
                const tk = evalPoly(coeffs.slice(0, k + 1), x0);
                return `<tr><td>$${k}$</td><td>$${fmt(ck, 6)}$</td><td>$${fmt(ck * Math.pow(x0, k), 6)}$</td><td>$${fmt(tk, 6)}$</td></tr>`;
              })
              .join("")}
          </tbody>
        </table>
      `;
      renderMath(out);
    }
  });
})();

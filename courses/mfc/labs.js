/* Course: mfc | Interactive Analysis & Calculus Laboratories (All 14 Chapters: Ch 1–12 Core + Optional Ch 13–14).
 * Contract: CourseHub.registerLabs("mfc", { renderLabForChapter(key), renderAllLabsView(), initActiveLabs(view) })
 * Inline onclick/onchange handlers call window.APP_LABS.<fn>().
 */
(function () {
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const fmt = (v, digits = 4) => {
    if (!Number.isFinite(v) || Math.abs(v) < 1e-12) return "0";
    if (Math.abs(v) >= 1e6) return fmtSci(v, Math.min(digits, 5));
    const r = Math.round(v);
    if (Math.abs(v - r) < 1e-9) return String(r);
    const raw = v.toFixed(digits);
    const s = raw.includes(".") ? raw.replace(/0+$/, "").replace(/\.$/, "") : raw;
    return s === "-0" || s === "" ? "0" : s;
  };

  const fmtSci = (v, sig = 4, zeroFloor = 0) => {
    if (!Number.isFinite(v)) return "0";
    const av = Math.abs(v);
    if (av === 0 || av < zeroFloor) return "0";
    if (av >= 1e-3 && av < 1e4) {
      const r = Math.round(v);
      if (Math.abs(v - r) < 1e-10) return String(r);
      return Number(v.toPrecision(sig)).toString();
    }
    const [mant, expPart] = v.toExponential(Math.max(0, sig - 1)).split("e");
    const exp = Number(expPart);
    if (exp >= -3 && exp < 4) {
      return Number(v.toPrecision(sig)).toString();
    }
    return `${mant} \\times 10^{${exp}}`;
  };

  function readNum(id, fallback = NaN) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const raw = String(el.value ?? "").trim();
    if (raw === "") return NaN;
    return Number(raw);
  }

  function simpson(fn, a, b, n = 600) {
    if (Math.abs(b - a) < 1e-15) return 0;
    const m = n % 2 === 0 ? n : n + 1;
    const h = (b - a) / m;
    let s = fn(a) + fn(b);
    for (let i = 1; i < m; i++) {
      s += (i % 2 === 1 ? 4 : 2) * fn(a + i * h);
    }
    return (s * h) / 3;
  }

  function renderMath(el) {
    if (el && window.APP && typeof window.APP.renderMathInContainer === "function") {
      window.APP.renderMathInContainer(el);
    }
  }

  /* ==========================================================================
   * CHAPTER 1 LAB — Supremum / Infimum vs Max / Min & ε-Characterisation
   * ======================================================================== */
  function renderCh1Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 1 交互实验室：上/下确界 ($\\sup / \\inf$) vs 最值 ($\\max / \\min$) 与 $\\varepsilon$-刻画见证器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定义 1.11、例 1.12–1.14 与习题 1.21</strong>：调节任意精度 $\\varepsilon > 0$，直观观察开窗 $(s - \\varepsilon, s]$ 如何捕获集合元素 $a \\in A$（阿基米德见证元），对比为何 $\\sup A$ 恒存在（实数完备性公理）而 $\\max A$ 仅在 $\\sup A \\in A$ 时存在！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>选择讲义经典集合 Set A:</label>
            <select id="mfc_ch1_set" class="lab-select" onchange="window.APP_LABS.runCh1Lab()">
              <option value="ex128">Set 1: A = { n/(n+1) : n ∈ ℕ } (0 ∈ ℕ, cf. Ex 1.13)</option>
              <option value="ex125_1">Set 2: Half-open interval (1, 3] (cf. Ex 1.12 &amp; Exer 1.21)</option>
              <option value="ex125_2">Set 3: { (-1)^n + 1/n : n ∈ ℤ₊ } (Alternating Set)</option>
              <option value="ex125_3">Set 4: { x ∈ ℝ : x² &lt; 2 } = (-√2, √2) (cf. Ex 1.14)</option>
            </select>
          </div>
          <div class="control-group">
            <label>检验精度 ε (0.02 – 1.0):</label>
            <input type="number" id="mfc_ch1_eps" class="lab-input" style="min-width:95px;" value="0.15" step="0.05" min="0.02" max="1.0" onchange="window.APP_LABS.runCh1Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh1Lab()">寻找 ε-见证元 Find Witness</button>
        </div>
        <div class="lab-output" id="mfc_ch1_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 2 LAB — Sequence ε–N Threshold Catcher & Squeeze Visualizer
   * ======================================================================== */
  function renderCh2Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 2 交互实验室：数列极限 $\\varepsilon$–$N$ 阈值捕手与夹逼包络可视化</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定义 2.2、定理 2.18 与习题 2.8 / 2.26</strong>：输入容差 $\\varepsilon > 0$，自动计算最小达标整数下标 $N(\\varepsilon) \\in \\mathbb{N}$，绘制误差管道 $(L - \\varepsilon, L + \\varepsilon)$ 与前 $M$ 项轨迹（含奇偶振荡发散反例对比）。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>选择数列 Sequence (aₙ):</label>
            <select id="mfc_ch2_seq" class="lab-select" onchange="window.APP_LABS.runCh2Lab()">
              <option value="rat1">aₙ = (2n + 3)/(n + 1) → 2  (n ∈ ℕ)</option>
              <option value="squeeze">aₙ = sin(n)/(n + 1) → 0  (Squeeze Thm 2.18)</option>
              <option value="quad">aₙ = (3n² - 1)/(n² + 2) → 3  (Algebra of Limits)</option>
              <option value="div">aₙ = (-1)ⁿ · n/(n + 1)  (Divergent Subsequences!)</option>
            </select>
          </div>
          <div class="control-group">
            <label>管道半宽 ε:</label>
            <input type="number" id="mfc_ch2_eps" class="lab-input" style="min-width:90px;" value="0.12" step="0.02" min="0.02" max="1.2" onchange="window.APP_LABS.runCh2Lab()" />
          </div>
          <div class="control-group">
            <label>展示项数 Max n:</label>
            <input type="number" id="mfc_ch2_maxn" class="lab-input" style="min-width:80px;" value="30" min="12" max="60" onchange="window.APP_LABS.runCh2Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh2Lab()">生成 ε–N 轨迹图 Plot Sequence</button>
        </div>
        <div class="lab-output" id="mfc_ch2_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 3 LAB — Punctured ε–δ Lockbox & Removable Discontinuity Spike
   * ======================================================================== */
  function renderCh3Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 3 交互实验室：非线性函数极限 $\\delta = \\min\\{\\delta_1, \\varepsilon/C\\}$ 锁界仪与单点连续开关</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>例 3.4、习题 3.9、习题 3.16 与定义 3.17</strong>：演示如何先用预锁半径 $\\delta_1$ 控制伴随因子，再算出合法常数 $\\delta(\\varepsilon)$；切换单点异常值 $f(a)$ 直观验证“去心极限无视 $f(a)$，而连续性要求 $f(a) = L$”！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>目标函数 Function:</label>
            <select id="mfc_ch3_fn" class="lab-select" onchange="window.APP_LABS.runCh3Lab()">
              <option value="sq">f(x) = x²  at a (Example 3.4)</option>
              <option value="quad">f(x) = x² - 2x  at a (Ch 3 Practice Q1)</option>
              <option value="recip">f(x) = 1/x  at a &gt; 0 (Ex 3.16(4))</option>
            </select>
          </div>
          <div class="control-group">
            <label>趋近点 a:</label>
            <input type="number" id="mfc_ch3_a" class="lab-input" style="min-width:80px;" value="2" step="0.5" onchange="window.APP_LABS.runCh3Lab()" />
          </div>
          <div class="control-group">
            <label>目标精度 ε:</label>
            <input type="number" id="mfc_ch3_eps" class="lab-input" style="min-width:85px;" value="0.25" step="0.05" min="0.02" max="2" onchange="window.APP_LABS.runCh3Lab()" />
          </div>
          <div class="control-group">
            <label>单点值模式 f(a):</label>
            <select id="mfc_ch3_spike" class="lab-select" onchange="window.APP_LABS.runCh3Lab()">
              <option value="cont">f(a) = L (Continuous at a)</option>
              <option value="spike">f(a) = L + 1.5 (Ex 3.9 Spike: Discontinuous!)</option>
            </select>
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh3Lab()">计算 δ 锁界盒 Compute δ</button>
        </div>
        <div class="lab-output" id="mfc_ch3_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 4 LAB — Secant-to-Tangent Microscope & |x| Corner Diagnostic
   * ======================================================================== */
  function renderCh4Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 4 交互实验室：第一性原理左/右割线显微镜与尖点不可导诊断仪</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定义 4.2、例 4.8 ($|x|$) 与 Week 2 Seminar 1</strong>：同步计算左差商 $\\frac{f(a-|h|)-f(a)}{-|h|}$ 与右差商 $\\frac{f(a+|h|)-f(a)}{|h|}$，观察步长 $|h| \\to 0$ 时左右割线如何合并为切线，或在 $|x|$ 尖点与 $x\\sin(1/x)$ 振荡点处分裂失效！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>测试函数 f(x):</label>
            <select id="mfc_ch4_fn" class="lab-select" onchange="window.APP_LABS.onCh4Preset()">
              <option value="cube">f(x) = x³  (Smooth everywhere)</option>
              <option value="abs">f(x) = |x|  (Corner at a = 0, Ex 4.8!)</option>
              <option value="sqrt">f(x) = √(x + 3)  (Radical on x &gt; -3)</option>
              <option value="osc1">f(x) = x sin(1/x)  (Cont. yet NOT diff. at 0!)</option>
              <option value="osc2">f(x) = x² sin(1/x)  (Diff. at 0 with f'(0) = 0!)</option>
            </select>
          </div>
          <div class="control-group">
            <label>观测点 a:</label>
            <input type="number" id="mfc_ch4_a" class="lab-input" style="min-width:80px;" value="1" step="0.5" onchange="window.APP_LABS.runCh4Lab()" />
          </div>
          <div class="control-group">
            <label>步长 |h| (0.005 – 1.5):</label>
            <input type="number" id="mfc_ch4_h" class="lab-input" style="min-width:95px;" value="0.25" step="0.05" min="0.005" max="1.5" onchange="window.APP_LABS.runCh4Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh4Lab()">放大观测差商 Zoom Secants</button>
        </div>
        <div class="lab-output" id="mfc_ch4_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 5 LAB — Parametric Curve Explorer (Ex 5.28) & L'Hôpital Auditor
   * ======================================================================== */
  function renderCh5Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 5 交互实验室 A：参数曲线轨迹、水平/铅直切线与自交环追踪仪（讲义习题 5.28）</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>5.5 节例 5.27、习题 5.28 与习题 6.20(5)</strong>：拖动或输入参数 $t_0$，实时计算质点坐标 $(x(t_0), y(t_0))$、速度向量 $(x'(t_0), y'(t_0))$ 与切线斜率 $\\frac{dy/dt}{dx/dt}$，自动识别 $x'(t_0)=0$ 处的<strong>铅直切线</strong>与自交点！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>参数曲线 Curve:</label>
            <select id="mfc_ch5_curve" class="lab-select" onchange="window.APP_LABS.runCh5CurveLab()">
              <option value="ex528">Ex 5.28: x = t² + 1, y = t³ - 3t  (Loop &amp; Vertical Tangent)</option>
              <option value="circle">Ex 5.27: x = cos t, y = sin t  (Unit Circle)</option>
              <option value="ex620">Ex 6.20(5): x = 1 + t², y = t - t³</option>
            </select>
          </div>
          <div class="control-group">
            <label>参数时刻 t₀ (-6.28 – 6.28):</label>
            <input type="number" id="mfc_ch5_t" class="lab-input" style="min-width:90px;" value="0" step="0.25" min="-6.28" max="6.28" onchange="window.APP_LABS.runCh5CurveLab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh5CurveLab()">追踪切线 Trace Tangent</button>
          <button class="lab-btn secondary" onclick="document.getElementById('mfc_ch5_curve').value='ex528';document.getElementById('mfc_ch5_t').value='1';window.APP_LABS.runCh5CurveLab();">t₀=1 水平切线</button>
          <button class="lab-btn secondary" onclick="document.getElementById('mfc_ch5_curve').value='ex528';document.getElementById('mfc_ch5_t').value='1.7321';window.APP_LABS.runCh5CurveLab();">t₀=√3 自交点 (4,0)</button>
        </div>
        <div class="lab-output" id="mfc_ch5_curve_out"></div>
      </div>

      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 5 交互实验室 B：洛必达法则四大前提与循环论证审计官（Seminar 2 门诊同款）</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定理 5.6、注记 5.7、习题 5.16 与 Seminar 2</strong>：切换经典极限案例，逐条核查“① 未定式类型、② 循环论证风险、③ 分母导数非零、④ $\\lim f'/g'$ 是否存在”四大关卡！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>选择待审计极限 Limit Case:</label>
            <select id="mfc_ch5_lh" class="lab-select" onchange="window.APP_LABS.runCh5LhLab()">
              <option value="trap_log">TRAP: lim_{x→0⁺} (log x) / x  (Seminar 2 Sign Trap!)</option>
              <option value="trap_sub">TRAP: lim_{x→2} (x + 1)/(x - 1)  (Ex 5.16(8) Non-Indeterminate)</option>
              <option value="circular">CIRCULAR: lim_{h→0} (sin h)/h  (Remark 5.7 Circularity Warning)</option>
              <option value="osc">INCONCLUSIVE: lim_{x→∞} (x + sin x)/x  (f'/g' Oscillates!)</option>
              <option value="valid2">VALID 2-Step: lim_{x→0} (e^x - 1 - x)/x²  (Ex 5.16(4))</option>
              <option value="pow1inf">POWER 1^∞: lim_{x→∞} (1 + 1/x)^x  (Ex 5.16(11))</option>
            </select>
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh5LhLab()">执行四步审计 Audit L'Hôpital</button>
        </div>
        <div class="lab-output" id="mfc_ch5_lh_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 6 LAB — Cubic Sign-Table, Convexity & Closed-Interval [p, q] Solver
   * ======================================================================== */
  function renderCh6Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 6 交互实验室：三次多项式 $f(x)=ax^3+bx^2+cx+d$ 符号表、拐点与闭区间 $[p,q]$ 最值解算器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>例 6.13、习题 6.14 与 Seminar 2 压轴题</strong>：自由设定系数 $(a,b,c,d)$ 与闭区间 $[p,q]$，自动生成 $f'(x)$ 单调符号表、一阶/二阶极值定性（含 $f''=0$ 退化预警）、凹凸拐点，并汇总“内驻点 + 两端点”候选表锁定全局最值！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>三次系数 (a, b, c, d):</label>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <input type="number" id="mfc_ch6_a" class="lab-input" style="width:68px;" value="1" step="1" />
              <input type="number" id="mfc_ch6_b" class="lab-input" style="width:68px;" value="-3" step="1" />
              <input type="number" id="mfc_ch6_c" class="lab-input" style="width:68px;" value="-9" step="1" />
              <input type="number" id="mfc_ch6_d" class="lab-input" style="width:68px;" value="5" step="1" />
            </div>
          </div>
          <div class="control-group">
            <label>闭区间 [p, q]:</label>
            <div style="display:flex;gap:6px;">
              <input type="number" id="mfc_ch6_p" class="lab-input" style="width:72px;" value="-3" step="0.5" />
              <input type="number" id="mfc_ch6_q" class="lab-input" style="width:72px;" value="4" step="0.5" />
            </div>
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh6Lab()">全自动分析曲线 Solve Extrema</button>
          <button class="lab-btn secondary" onclick="document.getElementById('mfc_ch6_a').value='1';document.getElementById('mfc_ch6_b').value='0';document.getElementById('mfc_ch6_c').value='-3';document.getElementById('mfc_ch6_d').value='0';document.getElementById('mfc_ch6_p').value='-2';document.getElementById('mfc_ch6_q').value='3';window.APP_LABS.runCh6Lab();">加载例 6.13 (x³-3x)</button>
          <button class="lab-btn secondary" onclick="document.getElementById('mfc_ch6_a').value='1';document.getElementById('mfc_ch6_b').value='0';document.getElementById('mfc_ch6_c').value='0';document.getElementById('mfc_ch6_d').value='0';document.getElementById('mfc_ch6_p').value='-1';document.getElementById('mfc_ch6_q').value='2';window.APP_LABS.runCh6Lab();">加载例 6.6 (x³ 驻点无极值)</button>
        </div>
        <div class="lab-output" id="mfc_ch6_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 7 LAB — Taylor Approximation, Lagrange Bound & Richardson Extrap.
   * ======================================================================== */
  function renderCh7Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 7 交互实验室：泰勒多项式逼近、拉格朗日误差上界 &amp; Richardson 外推对比仪</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定义 7.1、例 7.3–7.6、定理 7.9、推论 7.10 与习题 7.15 / 7.20（Week 3 Seminar 1）</strong>：对比 $T_n[f;a](x)$ 的真实余项 $|f(x)-T_n(x)|$ 与拉格朗日保证上界 $\\frac{M}{(n+1)!}|x-a|^{n+1}$，并实时检验中心差商 $D(h)$ 经 Richardson 外推 $\\frac{4D(h/2)-D(h)}{3}$ 从 $O(h^2)$ 跃升至 $O(h^4)$ 的消主误差威力！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>展开函数与中心 Preset:</label>
            <select id="mfc_ch7_fn" class="lab-select" onchange="window.APP_LABS.onCh7Preset()">
              <option value="exp">e^x about a = 0 (Ex 7.3, 7.13 &amp; Exer 7.15(1))</option>
              <option value="sin">sin x about a = 0 (Ex 7.4 &amp; Exer 7.15(2))</option>
              <option value="log1">log x about a = 1 (Ex 7.5, powers of x - 1)</option>
              <option value="sqrt1">√x about a = 1 (Exer 7.15(3), domain x &gt; 0)</option>
            </select>
          </div>
          <div class="control-group">
            <label>阶数 n (1–4):</label>
            <select id="mfc_ch7_n" class="lab-select" onchange="window.APP_LABS.runCh7Lab()">
              <option value="1">n = 1 (Linear T₁)</option>
              <option value="2">n = 2 (Quadratic T₂)</option>
              <option value="3" selected>n = 3 (Cubic T₃)</option>
              <option value="4">n = 4 (Quartic T₄)</option>
            </select>
          </div>
          <div class="control-group">
            <label>求值点 x:</label>
            <input type="number" id="mfc_ch7_x" class="lab-input" style="min-width:80px;" value="0.2" step="0.05" onchange="window.APP_LABS.runCh7Lab()" />
          </div>
          <div class="control-group">
            <label>差商步长 h (0.01–0.5):</label>
            <input type="number" id="mfc_ch7_h" class="lab-input" style="min-width:85px;" value="0.1" step="0.02" min="0.01" max="0.5" onchange="window.APP_LABS.runCh7Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh7Lab()">计算余项界与外推 Run Taylor &amp; Extrap</button>
        </div>
        <div class="lab-output" id="mfc_ch7_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 8 LAB — Darboux Sums L(f, P_n) / U(f, P_n) & Darboux Criterion
   * ======================================================================== */
  function renderCh8Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 8 交互实验室：达布上下和 $L(f,P_n) / U(f,P_n)$ 分割加密与可积判据可视化仪</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定义 8.1–8.4、定理 8.5（达布判据）、命题 8.11 ($1_{\\mathbb{Q}}$)、命题 8.14 与习题 8.9 / 8.16</strong>：调节等距分割数 $n$ 与容差 $\\varepsilon > 0$，观察闭子区间确界矩形 $m_i = \\inf f,\\ M_i = \\sup f$ 如何夹逼黎曼积分，对比单点脉冲可积性与狄利克雷函数 $U - L \\equiv 1$ 的本质鸿沟！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>被积函数 Integrand:</label>
            <select id="mfc_ch8_fn" class="lab-select" onchange="window.APP_LABS.runCh8Lab()">
              <option value="quad">f(x) = x² on [0, 1] (Exer 8.9(1), Increasing)</option>
              <option value="lin">f(x) = 2 - x on [0, 2] (Exer 8.9(2), Decreasing)</option>
              <option value="exp2x">f(x) = e^(2x) on [0, 1] (Monotone Telescoping)</option>
              <option value="spike">Spike: f(1/2) = 7, else 0 on [0, 1] (Exer 8.16(2))</option>
              <option value="dirichlet">Dirichlet 1_ℚ(x) on [0, 1] (Prop 8.11 Non-Integrable!)</option>
            </select>
          </div>
          <div class="control-group">
            <label>等分数 n (2–40):</label>
            <input type="number" id="mfc_ch8_n" class="lab-input" style="min-width:80px;" value="8" step="1" min="2" max="40" onchange="window.APP_LABS.runCh8Lab()" />
          </div>
          <div class="control-group">
            <label>目标容差 ε (&gt; 0):</label>
            <input type="number" id="mfc_ch8_eps" class="lab-input" style="min-width:85px;" value="0.25" step="0.05" min="0.02" max="3" onchange="window.APP_LABS.runCh8Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh8Lab()">加密分割检验 Refine Partition</button>
        </div>
        <div class="lab-output" id="mfc_ch8_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 9 LAB — FTC Hypothesis Microscope & Dual p-Integral Explorer
   * ======================================================================== */
  function renderCh9Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 9 交互实验室：FTC 累积函数尖点/脉冲显微镜 &amp; 反常积分双 $p$-阈值探索器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定理 9.1 (FTC I)、例 9.6–9.7（连续性前提反例）与定义 9.10 / 9.15、例 9.12 / 9.16（双 $p$-阈值）</strong>：检验跳跃间断 $\\operatorname{sgn}(t) \\mapsto |x|$ 尖点不可导与单点脉冲 $f(0)=100 \\mapsto F'(0)=1 \\neq f(0)$，对比无穷远 $\\int_1^R x^{-p}\\,dx$（$p>1$ 收敛）与零点奇点 $\\int_{\\varepsilon}^1 x^{-p}\\,dx$（$p<1$ 收敛）的镜像反转！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>探索模式 Mode:</label>
            <select id="mfc_ch9_mode" class="lab-select" onchange="window.APP_LABS.onCh9Preset()">
              <option value="sgn">Ex 9.6: f(t) = sgn(t) ↦ F(x) = |x| (Jump → Corner at 0)</option>
              <option value="pulse">Ex 9.7: f(0) = 100, f(t) = 1 ↦ F(x) = x (F&#39;(0) = 1 ≠ f(0))</option>
              <option value="pinf">Ex 9.12: ∫₁^R x^(-p) dx at ∞ (Threshold p &gt; 1)</option>
              <option value="pzero">Ex 9.16: ∫_ε^1 x^(-p) dx at 0⁺, ε = 1/R (Threshold p &lt; 1)</option>
            </select>
          </div>
          <div class="control-group">
            <label>幂指数 p (-2–4):</label>
            <input type="number" id="mfc_ch9_p" class="lab-input" style="min-width:80px;" value="1.5" step="0.25" min="-2" max="4" onchange="window.APP_LABS.runCh9Lab()" />
          </div>
          <div class="control-group">
            <label>截断尺度 R (&gt; 1, ε=1/R):</label>
            <input type="number" id="mfc_ch9_R" class="lab-input" style="min-width:85px;" value="10" step="2" min="1.5" max="1000" onchange="window.APP_LABS.runCh9Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh9Lab()">运行显微镜与阈值检验 Run FTC &amp; Improper</button>
        </div>
        <div class="lab-output" id="mfc_ch9_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 10 LAB — Substitution Bounds, Parts & Rational Pole Diagnostic
   * ======================================================================== */
  function renderCh10Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 10 交互实验室：定积分换元变限、分部积分递降与有理函数极点诊断仪</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>定理 10.2（例 10.5 换元变限）、定理 10.8（例 10.13 分部截断极限）、例 10.21（不可约二次配方）与例 10.23（跨极点发散禁令）</strong>：直观对照 $x$-域与 $u$-域等面积变换、洛必达消除边界项 $Re^{-R}$，并诊断 $\\int_0^2 \\frac{1}{x-1}\\,dx$ 在 $1\\pm\\varepsilon$ 处的双侧发散！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>积分模型 Method / Case:</label>
            <select id="mfc_ch10_mode" class="lab-select" onchange="window.APP_LABS.runCh10Lab()">
              <option value="sub">Ex 10.5: ∫₀^b 2x/(1 + x²) dx = ∫₁^(1+b²) (1/u) du (Bounds Transform)</option>
              <option value="parts">Ex 10.13: ∫₀^R x e^(-x) dx = 1 - (R + 1)e^(-R) (Parts + Limit)</option>
              <option value="pf_ok">Ex 10.21: ∫₀^b (2x + 3)/(x² + 2x + 2) dx (log + arctan)</option>
              <option value="pf_pole">Ex 10.23: ∫₀^2 1/(x - 1) dx at 1 ± ε (Pole Crossing Diverges!)</option>
            </select>
          </div>
          <div class="control-group">
            <label>上限 b / R (0.2–12):</label>
            <input type="number" id="mfc_ch10_b" class="lab-input" style="min-width:80px;" value="2" step="0.5" min="0.2" max="12" onchange="window.APP_LABS.runCh10Lab()" />
          </div>
          <div class="control-group">
            <label>极点截断 ε (0.005–0.8):</label>
            <input type="number" id="mfc_ch10_eps" class="lab-input" style="min-width:85px;" value="0.08" step="0.02" min="0.005" max="0.8" onchange="window.APP_LABS.runCh10Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh10Lab()">演算积分与极点诊断 Evaluate &amp; Diagnose</button>
        </div>
        <div class="lab-output" id="mfc_ch10_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 11 LAB — Trig Substitution Branch, Hyperbolics & Parity Symmetry
   * ======================================================================== */
  function renderCh11Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 11 交互实验室：三角换元分支、双曲函数族与奇偶对称抵消实验室</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>例 11.7（主分支 $t\\in(-\\pi/2,\\pi/2)$ 保证 $\\cos t > 0$）、定义 11.9、例 11.10（无反双曲记号对数原函数 $\\log(x+\\sqrt{1+x^2})$）与命题 11.13 / 例 11.14</strong>：可视化扇形+三角形面积拆解、双曲曲线族以及对称区间 $[-a,a]$ vs 非对称区间 $[-a,b]$ 的奇偶抵消成败！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>专题模式 Topic:</label>
            <select id="mfc_ch11_mode" class="lab-select" onchange="window.APP_LABS.onCh11Preset()">
              <option value="trig_branch">Ex 11.7: ∫₀^b √(1 - x²) dx via x = sin t, t ∈ (-π/2, π/2)</option>
              <option value="hyp">Ex 11.10: sinh/cosh/tanh &amp; ∫₀^b 1/√(1+x²) dx = log(b+√(1+b²))</option>
              <option value="parity">Ex 11.14 &amp; Exer 11.15: ∫_(-a)^b (x³ + x²) dx (Symmetric vs Asymmetric)</option>
            </select>
          </div>
          <div class="control-group">
            <label>左界幅值 a (&gt; 0):</label>
            <input type="number" id="mfc_ch11_a" class="lab-input" style="min-width:76px;" value="0.8" step="0.2" min="0.1" max="4" onchange="window.APP_LABS.runCh11Lab()" />
          </div>
          <div class="control-group">
            <label>上限 b:</label>
            <input type="number" id="mfc_ch11_b" class="lab-input" style="min-width:76px;" value="0.8" step="0.1" min="-0.95" max="4" onchange="window.APP_LABS.runCh11Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh11Lab()">绘制有向面积与验算 Compute &amp; Plot</button>
          <button class="lab-btn secondary" onclick="document.getElementById('mfc_ch11_mode').value='parity';document.getElementById('mfc_ch11_a').value='2';document.getElementById('mfc_ch11_b').value='2';window.APP_LABS.runCh11Lab();">例 11.14 [-2, 2]</button>
          <button class="lab-btn secondary" onclick="document.getElementById('mfc_ch11_mode').value='parity';document.getElementById('mfc_ch11_a').value='1';document.getElementById('mfc_ch11_b').value='2';window.APP_LABS.runCh11Lab();">习题 11.15(5) [-1, 2]</button>
        </div>
        <div class="lab-output" id="mfc_ch11_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 12 LAB — Non-Elementary Gaussian G(x) & Riemann Sum S_n Squeeze
   * ======================================================================== */
  function renderCh12Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 12 交互实验室：高斯非初等累积函数 $G(x)=\\int_0^x e^{-t^2}\\,dt$ 与黎曼和 $S_n$ 收敛实验室</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对标讲义 <strong>例 12.1、例 12.2 与习题 12.3</strong>：$e^{-t^2}$ 虽无初等原函数，但由连续性与 FTC I 知 $G(x)=\\int_0^x e^{-t^2}\\,dt$ 精确存在且 $G'(x)=e^{-x^2}$；利用单调递减性验证 $S_n = L(f,P_n) \\le G(x) \\le U(f,P_n)$ 及伸缩误差上界 $\\frac{x(1-e^{-x^2})}{n}$！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>讲义基准预设 Preset:</label>
            <select id="mfc_ch12_preset" class="lab-select" onchange="window.APP_LABS.onCh12Preset()">
              <option value="ex122_4">Ex 12.2 Benchmark: x = 1.0, n = 4 (S₄ ≈ 0.6640)</option>
              <option value="ex123_8">Exer 12.3(3): x = 1.0, n = 8 (8 Right-Endpoint Rectangles)</option>
              <option value="fine32">Refined Squeeze: x = 1.0, n = 32 (Tight Darboux Gap)</option>
              <option value="tail18">Extended Bell Tail: x = 1.8, n = 20 (Toward √π/2)</option>
            </select>
          </div>
          <div class="control-group">
            <label>积分上限 x (0.2–2.0):</label>
            <input type="number" id="mfc_ch12_x" class="lab-input" style="min-width:80px;" value="1" step="0.1" min="0.2" max="2.0" onchange="window.APP_LABS.runCh12Lab()" />
          </div>
          <div class="control-group">
            <label>分割数 n (2–64):</label>
            <input type="number" id="mfc_ch12_n" class="lab-input" style="min-width:80px;" value="4" step="1" min="2" max="64" onchange="window.APP_LABS.runCh12Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh12Lab()">对比 G(x) 与伸缩界 Compare G(x) &amp; Sₙ</button>
        </div>
        <div class="lab-output" id="mfc_ch12_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 13 LAB — [Non-Examinable] Partial & Directional Derivative Compass
   * ======================================================================== */
  function renderCh13Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 13 交互实验室（选学不考）：偏导数与罗盘方向导数 $D_u f(a,b) = \\varphi'(0)$ 一维切片仪</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            <strong>【Non-Examinable 选学拓展】</strong>对标讲义 <strong>例 13.2、例 13.3 与例 13.5</strong>：输入任意非零方向向量 $v=(v_1, v_2)$，自动归一化为单位向量 $u=(u_1, u_2)$，生成一维射线切片 $\\varphi(t)=f(a+tu_1, b+tu_2)$ 的图像与导数 $\\varphi'(0)$，对比最速上升方向 $(f_x, f_y)$！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>二元曲面 f(x, y):</label>
            <select id="mfc_ch13_fn" class="lab-select" onchange="window.APP_LABS.onCh13Preset()">
              <option value="ex135">Ex 13.5: f(x,y) = x² + y²  (Paraboloid)</option>
              <option value="ex132">Ex 13.2: f(x,y) = x²y + 3xy² - 4y</option>
              <option value="ex133">Ex 13.3: f(x,y) = e^(xy) + x log(y)  (y &gt; 0)</option>
            </select>
          </div>
          <div class="control-group">
            <label>基点 (a, b):</label>
            <div style="display:flex;gap:6px;">
              <input type="number" id="mfc_ch13_a" class="lab-input" style="width:70px;" value="1" step="0.5" onchange="window.APP_LABS.runCh13Lab()" />
              <input type="number" id="mfc_ch13_b" class="lab-input" style="width:70px;" value="2" step="0.5" onchange="window.APP_LABS.runCh13Lab()" />
            </div>
          </div>
          <div class="control-group">
            <label>方向向量 v = (v₁, v₂):</label>
            <div style="display:flex;gap:6px;">
              <input type="number" id="mfc_ch13_v1" class="lab-input" style="width:70px;" value="1" step="0.5" onchange="window.APP_LABS.runCh13Lab()" />
              <input type="number" id="mfc_ch13_v2" class="lab-input" style="width:70px;" value="1" step="0.5" onchange="window.APP_LABS.runCh13Lab()" />
            </div>
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh13Lab()">归一化并切面求导 Slice Surface</button>
        </div>
        <div class="lab-output" id="mfc_ch13_out"></div>
      </div>
    `;
  }

  /* ==========================================================================
   * CHAPTER 14 LAB — [Non-Examinable] Scalar Arc-Length Line Integral & Retrace
   * ======================================================================== */
  function renderCh14Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 14 交互实验室（选学不考）：参数曲线标量弧长线积分 $\\int_C f\\,ds$ 与重复描迹演示仪</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            <strong>【选学不考 · Non-Examinable】</strong>对标讲义 <strong>定义 14.1、例 14.2（线段）、例 14.3（四分之一圆）、例 14.4（抛物线换元）与重参数化性质（pp. 140–142）</strong>：切换正向/反向参数化验证标量弧长微元 $ds = \\sqrt{x'(t)^2+y'(t)^2}\\,dt$ 的<strong>方向无关性</strong>，并演示单位圆 $[0, 2k\\pi]$ 重复描迹 $k$ 圈使积分值翻 $k$ 倍的现象！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>参数曲线与密度 Curve:</label>
            <select id="mfc_ch14_curve" class="lab-select" onchange="window.APP_LABS.onCh14Preset()">
              <option value="seg">Ex 14.2: Segment γ(t) = (t, 2t), t ∈ [0, 1], f = x + y</option>
              <option value="arc">Ex 14.3: Quarter Circle (cos t, sin t), t ∈ [0, π/2], f = x</option>
              <option value="parab">Ex 14.4: Parabola γ(t) = (t, t²), t ∈ [0, 1], f = x</option>
              <option value="retrace">Retracing: Unit Circle (cos t, sin t) on [0, 2kπ], f = 1</option>
            </select>
          </div>
          <div class="control-group">
            <label>描迹方向 Orientation:</label>
            <select id="mfc_ch14_dir" class="lab-select" onchange="window.APP_LABS.runCh14Lab()">
              <option value="fwd">正向参数化 Forward γ(t) (a → b)</option>
              <option value="rev">反向重参数化 Reverse γ̃(u) = γ(a + b - u)</option>
            </select>
          </div>
          <div class="control-group">
            <label>描迹圈数 k (1–3，重描迹预设生效):</label>
            <input type="number" id="mfc_ch14_k" class="lab-input" style="min-width:75px;" value="1" step="1" min="1" max="3" onchange="window.APP_LABS.runCh14Lab()" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh14Lab()">计算线积分与验证方向 Compute ∫_C f ds</button>
        </div>
        <div class="lab-output" id="mfc_ch14_out"></div>
      </div>
    `;
  }

  CourseHub.registerLabs("mfc", {
    renderLabForChapter(chKey) {
      if (chKey === "ch1") return renderCh1Lab();
      if (chKey === "ch2") return renderCh2Lab();
      if (chKey === "ch3") return renderCh3Lab();
      if (chKey === "ch4") return renderCh4Lab();
      if (chKey === "ch5") return renderCh5Lab();
      if (chKey === "ch6") return renderCh6Lab();
      if (chKey === "ch7") return renderCh7Lab();
      if (chKey === "ch8") return renderCh8Lab();
      if (chKey === "ch9") return renderCh9Lab();
      if (chKey === "ch10") return renderCh10Lab();
      if (chKey === "ch11") return renderCh11Lab();
      if (chKey === "ch12") return renderCh12Lab();
      if (chKey === "ch13") return renderCh13Lab();
      if (chKey === "ch14") return renderCh14Lab();
      return "";
    },

    renderAllLabsView() {
      return `
        <div class="hero-banner">
          <div class="hero-badge-row">
            <span class="hero-tag">J1MFC Interactive Analysis &amp; Calculus Sandbox</span>
            <span class="hero-tag exam-weight">Chapters 1–12 必考核心实验室 + Ch 13–14 选学不考 · Non-Examinable</span>
          </div>
          <h2>🧪 微积分数学基础十四章交互实验室全景汇总</h2>
          <p class="hero-sub">全覆盖实数确界 $\\varepsilon$-见证元、数列 $\\varepsilon$–$N$ 管道、函数 $\\varepsilon$–$\\delta$ 锁界盒、割线显微镜、参数曲线/洛必达审计、三次函数最值、泰勒余项与 Richardson 外推、达布上下和、FTC 反例与双 $p$-积分、换元/分部/有理极点诊断、三角分支/双曲/奇偶对称、高斯非初等积分黎曼和，以及多元方向导数与曲线标量线积分。</p>
        </div>
        ${renderCh1Lab()}
        ${renderCh2Lab()}
        ${renderCh3Lab()}
        ${renderCh4Lab()}
        ${renderCh5Lab()}
        ${renderCh6Lab()}
        ${renderCh7Lab()}
        ${renderCh8Lab()}
        ${renderCh9Lab()}
        ${renderCh10Lab()}
        ${renderCh11Lab()}
        ${renderCh12Lab()}
        ${renderCh13Lab()}
        ${renderCh14Lab()}
      `;
    },

    initActiveLabs(view) {
      if (view === "ch1" || view === "labs") this.runCh1Lab();
      if (view === "ch2" || view === "labs") this.runCh2Lab();
      if (view === "ch3" || view === "labs") this.runCh3Lab();
      if (view === "ch4" || view === "labs") this.runCh4Lab();
      if (view === "ch5" || view === "labs") {
        this.runCh5CurveLab();
        this.runCh5LhLab();
      }
      if (view === "ch6" || view === "labs") this.runCh6Lab();
      if (view === "ch7" || view === "labs") this.runCh7Lab();
      if (view === "ch8" || view === "labs") this.runCh8Lab();
      if (view === "ch9" || view === "labs") this.runCh9Lab();
      if (view === "ch10" || view === "labs") this.runCh10Lab();
      if (view === "ch11" || view === "labs") this.runCh11Lab();
      if (view === "ch12" || view === "labs") this.runCh12Lab();
      if (view === "ch13" || view === "labs") this.runCh13Lab();
      if (view === "ch14" || view === "labs") this.runCh14Lab();
    },

    /* ------------------------------------------------------------------------
     * RUNNER 1 — Ch 1 Supremum / Infimum Explorer
     * ---------------------------------------------------------------------- */
    runCh1Lab() {
      const out = document.getElementById("mfc_ch1_out");
      if (!out) return;
      const key = document.getElementById("mfc_ch1_set")?.value || "ex128";
      const eps = readNum("mfc_ch1_eps", 0.15);
      if (!Number.isFinite(eps) || eps <= 0 || eps > 2) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $0 < \\varepsilon \\le 2$ 的有效实数精度 $\\varepsilon$。</p>`;
        renderMath(out);
        return;
      }

      let meta;
      if (key === "ex128") {
        let n0 = Math.max(0, Math.floor(1 / eps - 1e-12));
        while (1 / (n0 + 1) >= eps - 1e-15) n0 += 1;
        const witness = n0 / (n0 + 1);
        const pts = Array.from({ length: 14 }, (_, n) => n / (n + 1));
        meta = {
          latexA: "A = \\left\\{\\dfrac{n}{n+1} : n \\in \\mathbb{N}\\right\\} = \\left\\{0, \\frac{1}{2}, \\frac{2}{3}, \\frac{3}{4}, \\dots\\right\\}",
          sup: 1,
          inf: 0,
          maxStr: "\\text{DNE（不存在，因 } 1 \\notin A\\text{）}",
          minStr: "0 \\text{（在 } n = 0 \\in \\mathbb{N} \\text{ 处取到！）}",
          witnessVal: witness,
          witnessDesc: `由阿基米德性质取整数 $n_0 = \\lfloor 1/\\varepsilon \\rfloor = ${n0} \\in \\mathbb{N}$（满足 $n_0 + 1 > 1/${fmt(eps)} = ${fmt(1 / eps)}$），得见证元 $a_{${n0}} = \\frac{${n0}}{${n0 + 1}} \\approx ${fmt(witness)} \\in A$，严格落入开窗 $(1 - \\varepsilon, 1] = (${fmt(1 - eps)}, 1]$！`,
          domainMin: -0.2,
          domainMax: 1.2,
          pts,
          intervalBand: null
        };
      } else if (key === "ex125_1") {
        const witness = 3;
        meta = {
          latexA: "A = (1, 3]",
          sup: 3,
          inf: 1,
          maxStr: "3 \\text{（因右端点 } 3 \\in (1, 3]\\text{）}",
          minStr: "\\text{DNE（不存在，因左端点 } 1 \\notin (1, 3]\\text{）}",
          witnessVal: witness,
          witnessDesc: `因右端点 $3 \\in A$，对任意 $\\varepsilon > 0$ 直接取自身 $a = 3 \\in A$ 即满足 $3 > 3 - \\varepsilon = ${fmt(3 - eps)}$；而对下确界 $\\inf A = 1$，取 $b = 1 + \\min\\{1, \\varepsilon/2\\} = ${fmt(1 + Math.min(1, eps / 2))} \\in (1, 3]$ 满足 $b < 1 + \\varepsilon$！`,
          domainMin: 0.6,
          domainMax: 3.4,
          pts: [],
          intervalBand: [1, 3, false, true]
        };
      } else if (key === "ex125_2") {
        let oddN = Math.max(1, Math.floor(1 / eps - 1e-12) + 1);
        if (oddN % 2 === 0) oddN += 1;
        while (1 / oddN >= eps - 1e-15) oddN += 2;
        const infWitness = -1 + 1 / oddN;
        const pts = Array.from({ length: 16 }, (_, idx) => {
          const n = idx + 1;
          return (n % 2 === 0 ? 1 : -1) + 1 / n;
        });
        meta = {
          latexA: "A = \\left\\{(-1)^n + \\dfrac{1}{n} : n \\in \\mathbb{Z}_+\\right\\}",
          sup: 1.5,
          inf: -1,
          maxStr: "\\dfrac{3}{2} = 1.5 \\text{（在 } n = 2 \\text{ 处取到！）}",
          minStr: "\\text{DNE（对一切 } n \\ge 1 \\text{ 恒有 } (-1)^n + 1/n > -1\\text{）}",
          witnessVal: 1.5,
          witnessDesc: `上确界由偶项首项 $n = 2$ 直接达到（$a_2 = 1 + 1/2 = 1.5 > ${fmt(1.5 - eps)}$）；下确界 $\\inf A = -1$ 无最小值，但取奇数 $n = ${oddN} > 1/\\varepsilon$ 即得 $a_{${oddN}} = -1 + \\frac{1}{${oddN}} \\approx ${fmt(infWitness)} < -1 + \\varepsilon = ${fmt(-1 + eps)}$！`,
          domainMin: -1.3,
          domainMax: 1.8,
          pts,
          intervalBand: null
        };
      } else {
        const s = Math.SQRT2;
        const w = Math.max(0, s - eps / 2);
        meta = {
          latexA: "A = \\{x \\in \\mathbb{R} : x^2 < 2\\} = (-\\sqrt{2}, \\sqrt{2})",
          sup: s,
          inf: -s,
          maxStr: "\\text{DNE（}\\sqrt{2} \\notin A\\text{）}",
          minStr: "\\text{DNE（}-\\sqrt{2} \\notin A\\text{）}",
          witnessVal: w,
          witnessDesc: `上确界为无理数 $s = \\sqrt{2} \\approx 1.4142$（有理数域 $\\mathbb{Q}$ 在此出现孔洞，完备性公理保证 $\\mathbb{R}$ 中确界存在！）。取 $a = \\max(0, \\sqrt{2} - \\varepsilon/2) \\approx ${fmt(w)}$，验证 $a^2 \\approx ${fmt(w * w)} < 2 \\implies a \\in A$ 且 $a > \\sqrt{2} - \\varepsilon \\approx ${fmt(s - eps)}$！`,
          domainMin: -1.8,
          domainMax: 1.8,
          pts: [],
          intervalBand: [-s, s, false, false]
        };
      }

      const W = 580, H = 96, pad = 36;
      const mapX = (x) => pad + ((x - meta.domainMin) / (meta.domainMax - meta.domainMin)) * (W - 2 * pad);
      const xSup = mapX(meta.sup);
      const xInf = mapX(meta.inf);
      const xEpsLeft = mapX(Math.max(meta.domainMin, meta.sup - eps));
      const xWit = mapX(meta.witnessVal);

      let setMarks = "";
      if (meta.intervalBand) {
        const [L, R, closedL, closedR] = meta.intervalBand;
        const xL = mapX(L), xR = mapX(R);
        setMarks += `<line x1="${xL}" y1="48" x2="${xR}" y2="48" stroke="#3b82f6" stroke-width="5" />`;
        setMarks += `<circle cx="${xL}" cy="48" r="5" fill="${closedL ? "#3b82f6" : "#ffffff"}" stroke="#3b82f6" stroke-width="2" />`;
        setMarks += `<circle cx="${xR}" cy="48" r="5" fill="${closedR ? "#3b82f6" : "#ffffff"}" stroke="#3b82f6" stroke-width="2" />`;
      }
      for (const p of meta.pts) {
        setMarks += `<circle cx="${mapX(p).toFixed(1)}" cy="48" r="4" fill="#3b82f6" opacity="0.82" />`;
      }

      out.innerHTML = `
        <p><strong>当前集合：</strong> $${meta.latexA}$</p>
        <div style="overflow-x:auto;margin:10px 0;">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
            <rect x="${xEpsLeft.toFixed(1)}" y="22" width="${Math.max(2, xSup - xEpsLeft).toFixed(1)}" height="52" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-dasharray="4 3" />
            <line x1="${pad}" y1="48" x2="${W - pad}" y2="48" stroke="#94a3b8" stroke-width="2" />
            ${setMarks}
            <line x1="${xInf.toFixed(1)}" y1="20" x2="${xInf.toFixed(1)}" y2="76" stroke="#f59e0b" stroke-width="2" />
            <text x="${xInf.toFixed(1)}" y="15" text-anchor="middle" font-size="11" fill="#d97706">inf=${fmt(meta.inf, 3)}</text>
            <line x1="${xSup.toFixed(1)}" y1="20" x2="${xSup.toFixed(1)}" y2="76" stroke="#ef4444" stroke-width="2.2" />
            <text x="${xSup.toFixed(1)}" y="15" text-anchor="middle" font-size="11" fill="#dc2626">sup=${fmt(meta.sup, 3)}</text>
            <circle cx="${xWit.toFixed(1)}" cy="48" r="6" fill="#10b981" stroke="#065f46" stroke-width="1.8" />
            <text x="${xWit.toFixed(1)}" y="88" text-anchor="middle" font-size="11" font-weight="bold" fill="#059669">witness a=${fmt(meta.witnessVal, 3)}</text>
          </svg>
        </div>
        <ul>
          <li><strong>上确界与最大值：</strong> $\\sup A = ${fmt(meta.sup)}$，$\\max A = ${meta.maxStr}$；</li>
          <li><strong>下确界与最小值：</strong> $\\inf A = ${fmt(meta.inf)}$，$\\min A = ${meta.minStr}$；</li>
          <li><strong>定义 1.11（$\\varepsilon = ${fmt(eps)}$）见证验证：</strong> ${meta.witnessDesc}</li>
        </ul>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 2 — Ch 2 Sequence ε–N Threshold & Squeeze Visualizer
     * ---------------------------------------------------------------------- */
    runCh2Lab() {
      const out = document.getElementById("mfc_ch2_out");
      if (!out) return;
      const seq = document.getElementById("mfc_ch2_seq")?.value || "rat1";
      const eps = readNum("mfc_ch2_eps", 0.12);
      const maxNRaw = readNum("mfc_ch2_maxn", 30);
      const maxN = Math.round(maxNRaw);
      if (
        !Number.isFinite(eps) ||
        eps <= 0 ||
        eps > 2 ||
        !Number.isFinite(maxNRaw) ||
        Math.abs(maxNRaw - maxN) > 1e-9 ||
        maxN < 8 ||
        maxN > 80
      ) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $0 < \\varepsilon \\le 2$ 的容差与 $8 \\le M \\le 80$ 的整数项数。</p>`;
        renderMath(out);
        return;
      }

      let L = 0, converges = true, Nthresh = 0, formulaLatex = "", proofNote = "", fn;
      if (seq === "rat1") {
        L = 2;
        fn = (n) => (2 * n + 3) / (n + 1);
        Nthresh = Math.max(0, Math.floor(1 / eps - 1e-12));
        while (1 / (Nthresh + 1) >= eps - 1e-15) Nthresh += 1;
        formulaLatex = "a_n = \\dfrac{2n + 3}{n + 1}, \\quad L = 2";
        proofNote = `误差恒等变形 $|a_n - 2| = \\frac{1}{n + 1} < \\varepsilon \\iff n + 1 > \\frac{1}{\\varepsilon} = ${fmt(1 / eps)}$。按讲义定义 2.2（$0 \\in \\mathbb{N}$），取整数阈值 $N = ${Nthresh} \\in \\mathbb{N}$，则对一切 $n \\ge ${Nthresh}$ 均有 $|a_n - 2| = \\frac{1}{n+1} \\le \\frac{1}{${Nthresh + 1}} \\approx ${fmt(1 / (Nthresh + 1))} < ${fmt(eps)}$ ✅`;
      } else if (seq === "squeeze") {
        L = 0;
        fn = (n) => Math.sin(n) / (n + 1);
        Nthresh = Math.max(0, Math.floor(1 / eps - 1e-12));
        while (1 / (Nthresh + 1) >= eps - 1e-15) Nthresh += 1;
        formulaLatex = "a_n = \\dfrac{\\sin n}{n + 1}, \\quad L = 0";
        proofNote = `夹逼包络：由 $|\\sin n| \\le 1$ 得 $|a_n - 0| \\le \\frac{1}{n + 1}$。取包络阈值 $N = \\lfloor 1/\\varepsilon \\rfloor = ${Nthresh} \\in \\mathbb{N}$，对一切 $n \\ge ${Nthresh}$ 恒有 $|a_n| \\le \\frac{1}{n+1} < ${fmt(eps)}$ ✅`;
      } else if (seq === "quad") {
        L = 3;
        fn = (n) => (3 * n * n - 1) / (n * n + 2);
        Nthresh = Math.max(0, Math.floor(Math.sqrt(Math.max(0, 7 / eps - 2)) - 1e-12) + 1);
        while (7 / (Nthresh * Nthresh + 2) >= eps - 1e-15) Nthresh += 1;
        formulaLatex = "a_n = \\dfrac{3n^2 - 1}{n^2 + 2}, \\quad L = 3";
        proofNote = `误差 $|a_n - 3| = \\frac{7}{n^2 + 2} < \\varepsilon \\iff n^2 > \\frac{7}{\\varepsilon} - 2 = ${fmt(7 / eps - 2)}$，最小达标下标为 $N = ${Nthresh} \\in \\mathbb{N}$ ✅`;
      } else {
        L = 1;
        converges = false;
        fn = (n) => (n % 2 === 0 ? 1 : -1) * (n / (n + 1));
        formulaLatex = "a_n = (-1)^n \\dfrac{n}{n + 1} \\quad (\\text{发散 Divergent!})";
        proofNote = `偶子列 $a_{2k} = \\frac{2k}{2k+1} \\to +1$，奇子列 $a_{2k+1} = -\\frac{2k+1}{2k+2} \\to -1 \\neq +1$！对任何候选极限 $L$，取 $\\varepsilon < 1$ 时无穷多项被甩在管道外，不存在阈值 $N$！`;
      }

      const vals = Array.from({ length: maxN + 1 }, (_, n) => fn(n));
      const yMin = Math.min(L - eps * 1.6, ...vals) - 0.18;
      const yMax = Math.max(L + eps * 1.6, ...vals) + 0.18;
      const W = 580, H = 170, padX = 40, padY = 20;
      const mx = (n) => padX + (n / maxN) * (W - 2 * padX);
      const my = (y) => H - padY - ((y - yMin) / (yMax - yMin)) * (H - 2 * padY);

      const yTop = my(L + eps), yBot = my(L - eps), yLim = my(L);
      const dots = vals
        .map((v, n) => {
          const inside = Math.abs(v - L) < eps;
          return `<circle cx="${mx(n).toFixed(1)}" cy="${my(v).toFixed(1)}" r="3.6" fill="${inside ? "#10b981" : "#ef4444"}" />`;
        })
        .join("");

      const nLine =
        converges && Nthresh <= maxN
          ? `<line x1="${mx(Nthresh).toFixed(1)}" y1="${padY}" x2="${mx(Nthresh).toFixed(1)}" y2="${H - padY}" stroke="#6366f1" stroke-width="1.8" stroke-dasharray="5 3" />
             <text x="${mx(Nthresh).toFixed(1)}" y="${padY - 5}" text-anchor="middle" font-size="11" font-weight="bold" fill="#4f46e5">N=${Nthresh}</text>`
          : "";

      out.innerHTML = `
        <p><strong>当前数列：</strong> $${formulaLatex}$ &emsp;（绿点满足 $|a_n - L| < ${fmt(eps)}$，红点在误差管道外）</p>
        <div style="overflow-x:auto;margin:10px 0;">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
            <rect x="${padX}" y="${yTop.toFixed(1)}" width="${W - 2 * padX}" height="${Math.max(2, yBot - yTop).toFixed(1)}" fill="rgba(16,185,129,0.15)" />
            <line x1="${padX}" y1="${yLim.toFixed(1)}" x2="${W - padX}" y2="${yLim.toFixed(1)}" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3" />
            ${nLine}
            ${dots}
          </svg>
        </div>
        <p>${proofNote}</p>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 3 — Ch 3 Punctured ε–δ Lockbox & Continuity Spike
     * ---------------------------------------------------------------------- */
    runCh3Lab() {
      const out = document.getElementById("mfc_ch3_out");
      if (!out) return;
      const fnKey = document.getElementById("mfc_ch3_fn")?.value || "sq";
      const a = readNum("mfc_ch3_a", 2);
      const eps = readNum("mfc_ch3_eps", 0.25);
      const spike = document.getElementById("mfc_ch3_spike")?.value === "spike";

      if (!Number.isFinite(a) || Math.abs(a) > 20 || !Number.isFinite(eps) || eps <= 0 || eps > 5) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $|a| \\le 20$ 与 $0 < \\varepsilon \\le 5$ 的有限实数。</p>`;
        renderMath(out);
        return;
      }
      if (fnKey === "recip" && a <= 0) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 对 $f(x) = 1/x$（习题 3.16(4) 正半轴锁界模板），请输入正实数 $a > 0$（如 $a = 2$）。</p>`;
        renderMath(out);
        return;
      }

      let L, delta1, CDesc, deltaVal, factorLatex;
      if (fnKey === "sq") {
        L = a * a;
        delta1 = 1;
        const M = 2 * Math.abs(a) + 1;
        deltaVal = Math.min(delta1, eps / M);
        factorLatex = `|x^2 - ${fmt(L)}| = |x - (${fmt(a)})|\\cdot |x + (${fmt(a)})|`;
        CDesc = `先锁预半径 $\\delta_1 = 1$：当 $|x - (${fmt(a)})| < 1$ 时 $|x + (${fmt(a)})| \\le |x - (${fmt(a)})| + 2|${fmt(a)}| < ${fmt(M)}$，故取 $\\delta = \\min\\left\\{1,\\ \\dfrac{${fmt(eps)}}{${fmt(M)}}\\right\\} = \\mathbf{${fmt(deltaVal, 5)}}$`;
      } else if (fnKey === "quad") {
        L = a * a - 2 * a;
        delta1 = 1;
        const M = Math.abs(2 * a - 2) + 1;
        deltaVal = Math.min(delta1, eps / M);
        factorLatex = `|(x^2 - 2x) - (${fmt(L)})| = |x - (${fmt(a)})|\\cdot |x + (${fmt(a - 2)})|`;
        CDesc = `先锁预半径 $\\delta_1 = 1$：当 $|x - (${fmt(a)})| < 1$ 时伴随因子 $|x + (${fmt(a - 2)})| < ${fmt(M)}$，故取 $\\delta = \\min\\left\\{1,\\ \\dfrac{${fmt(eps)}}{${fmt(M)}}\\right\\} = \\mathbf{${fmt(deltaVal, 5)}}$`;
      } else {
        L = 1 / a;
        delta1 = a / 2;
        const denomBound = (a * a) / 2;
        deltaVal = Math.min(delta1, denomBound * eps);
        factorLatex = `\\left|\\dfrac{1}{x} - \\dfrac{1}{${fmt(a)}}\\right| = \\dfrac{|x - ${fmt(a)}|}{${fmt(a)}|x|}`;
        CDesc = `为远离极点 $x = 0$，先锁预半径 $\\delta_1 = a/2 = ${fmt(delta1)}$ 使 $x > a/2 = ${fmt(delta1)} > 0$，从而 $\\frac{1}{a|x|} < \\frac{2}{a^2} = ${fmt(2 / (a * a))}$；取 $\\delta = \\min\\left\\{${fmt(delta1)},\\ \\dfrac{a^2 \\varepsilon}{2}\\right\\} = \\mathbf{${fmt(deltaVal, 5)}}$`;
      }

      const fa = spike ? L + 1.5 : L;
      const statusHtml = spike
        ? `<span style="color:var(--accent-rose);font-weight:700;">❌ 在 $x = ${fmt(a)}$ 处不连续（可去间断点）：</span> 去心极限 $\\lim_{x\\to ${fmt(a)}} f(x) = ${fmt(L)}$ 依然存在（因 $0 < |x - a| < \\delta$ 跳过 $x = a$！），但单点值 $f(${fmt(a)}) = ${fmt(fa)} \\neq ${fmt(L)}$（习题 3.9 核心结论）。`
        : `<span style="color:var(--accent-emerald);font-weight:700;">✅ 在 $x = ${fmt(a)}$ 处连续（定义 3.17）：</span> 去心极限 $\\lim_{x\\to ${fmt(a)}} f(x) = ${fmt(L)}$ 与单点函数值 $f(${fmt(a)}) = ${fmt(fa)}$ 完全相等！`;

      out.innerHTML = `
        <ol>
          <li><strong>因式/通分拆解：</strong> $${factorLatex}$</li>
          <li><strong>两步锁界构造 $\\delta(\\varepsilon)$：</strong> ${CDesc}。</li>
          <li><strong>去心极限 vs 单点连续性裁决：</strong> ${statusHtml}</li>
        </ol>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 4 — Ch 4 Secant-to-Tangent Microscope
     * ---------------------------------------------------------------------- */
    onCh4Preset() {
      const fnKey = document.getElementById("mfc_ch4_fn")?.value || "cube";
      const aInput = document.getElementById("mfc_ch4_a");
      if (aInput && (fnKey === "abs" || fnKey === "osc1" || fnKey === "osc2")) {
        aInput.value = "0";
      } else if (aInput && fnKey === "cube" && readNum("mfc_ch4_a") === 0) {
        aInput.value = "1";
      }
      this.runCh4Lab();
    },

    runCh4Lab() {
      const out = document.getElementById("mfc_ch4_out");
      if (!out) return;
      const fnKey = document.getElementById("mfc_ch4_fn")?.value || "cube";
      const a = readNum("mfc_ch4_a", 0);
      const h = readNum("mfc_ch4_h", 0.25);

      if (!Number.isFinite(a) || Math.abs(a) > 10 || !Number.isFinite(h) || h <= 0 || h > 2) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $|a| \\le 10$ 与 $0 < |h| \\le 2$ 的有效数值。</p>`;
        renderMath(out);
        return;
      }
      if (fnKey === "sqrt" && a - h <= -3) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 对 $\\sqrt{x + 3}$，需满足左邻点 $a - |h| > -3$（当前 $a - |h| = ${fmt(a - h)}$ 超出自然定义域 $(-3, \\infty)$）。</p>`;
        renderMath(out);
        return;
      }

      let f, derivInfo;
      if (fnKey === "cube") {
        f = (x) => x * x * x;
        derivInfo = { diff: true, slope: 3 * a * a, note: `光滑三次函数：$f'(${fmt(a)}) = 3(${fmt(a)})^2 = \\mathbf{${fmt(3 * a * a)}}$，当 $|h| \\to 0$ 时左右割线斜率从两侧对称收敛于 ${fmt(3 * a * a)}。` };
      } else if (fnKey === "abs") {
        f = (x) => Math.abs(x);
        if (Math.abs(a) < 1e-12) {
          derivInfo = { diff: false, slope: null, note: `<strong>尖点不可导（例 4.8 &amp; Seminar 1 错解一）：</strong> 在 $a = 0$ 处尽管连续，但左割线斜率恒为 $-1$、右割线斜率恒为 $+1$，无论 $|h|$ 缩得多小，$-1 \\neq +1$ 永不合并！` };
        } else {
          const s = a > 0 ? 1 : -1;
          derivInfo = { diff: true, slope: s, note: `在非零点 $a = ${fmt(a)} \\neq 0$ 处局部就是直线，当 $|h| < |a|$ 时左右差商均等于 $f'(${fmt(a)}) = \\mathbf{${s}}$。` };
        }
      } else if (fnKey === "sqrt") {
        f = (x) => Math.sqrt(x + 3);
        const s = 1 / (2 * Math.sqrt(a + 3));
        derivInfo = { diff: true, slope: s, note: `分子有理化得差商 $\\frac{1}{\\sqrt{a+h+3}+\\sqrt{a+3}} \\to \\frac{1}{2\\sqrt{${fmt(a + 3)}}} \\approx \\mathbf{${fmt(s, 5)}}$。` };
      } else if (fnKey === "osc1") {
        f = (x) => (Math.abs(x) < 1e-15 ? 0 : x * Math.sin(1 / x));
        if (Math.abs(a) < 1e-12) {
          derivInfo = { diff: false, slope: null, note: `<strong>振荡不可导（第 4 章 Q4(1)）：</strong> 在 $a = 0$ 处差商简化为 $\\sin(1/h)$，随 $h \\to 0$ 在 $[-1, 1]$ 之间无休止剧烈摆动，导数不存在！` };
        } else {
          const s = Math.sin(1 / a) - Math.cos(1 / a) / a;
          derivInfo = { diff: true, slope: s, note: `在 $a = ${fmt(a)} \\neq 0$ 处由乘积与链式法则可导，$f'(${fmt(a)}) \\approx \\mathbf{${fmt(s, 4)}}$。` };
        }
      } else {
        f = (x) => (Math.abs(x) < 1e-15 ? 0 : x * x * Math.sin(1 / x));
        if (Math.abs(a) < 1e-12) {
          derivInfo = { diff: true, slope: 0, note: `<strong>高阶阻尼可导（第 4 章 Q4(2)）：</strong> 在 $a = 0$ 处差商为 $h\\sin(1/h)$，被 $|h|$ 夹逼归零，故 $f'(0) = \\mathbf{0}$（水平切线 $y = 0$）！` };
        } else {
          const s = 2 * a * Math.sin(1 / a) - Math.cos(1 / a);
          derivInfo = { diff: true, slope: s, note: `在 $a = ${fmt(a)} \\neq 0$ 处可导，$f'(${fmt(a)}) \\approx \\mathbf{${fmt(s, 4)}}$。` };
        }
      }

      const fa = f(a);
      const qLeft = (f(a - h) - fa) / -h;
      const qRight = (f(a + h) - fa) / h;

      const xMin = a - 2 * h, xMax = a + 2 * h;
      const samples = [];
      for (let i = 0; i <= 80; i++) {
        const x = xMin + (i / 80) * (xMax - xMin);
        samples.push([x, f(x)]);
      }
      const ys = samples.map((p) => p[1]);
      let yMin = Math.min(...ys), yMax = Math.max(...ys);
      if (yMax - yMin < 1e-4) {
        yMin -= 1;
        yMax += 1;
      } else {
        const pad = 0.18 * (yMax - yMin);
        yMin -= pad;
        yMax += pad;
      }
      const W = 560, H = 175, px = 36, py = 18;
      const mx = (x) => px + ((x - xMin) / (xMax - xMin)) * (W - 2 * px);
      const my = (y) => H - py - ((y - yMin) / (yMax - yMin)) * (H - 2 * py);
      const poly = samples.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ");

      const tanSvg = derivInfo.diff
        ? `<line x1="${mx(xMin).toFixed(1)}" y1="${my(fa + derivInfo.slope * (xMin - a)).toFixed(1)}" x2="${mx(xMax).toFixed(1)}" y2="${my(fa + derivInfo.slope * (xMax - a)).toFixed(1)}" stroke="#10b981" stroke-width="2" />`
        : "";

      out.innerHTML = `
        <div style="overflow-x:auto;margin:8px 0;">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
            <polyline fill="none" stroke="#3b82f6" stroke-width="2.3" points="${poly}" />
            ${tanSvg}
            <line x1="${mx(a - h).toFixed(1)}" y1="${my(f(a - h)).toFixed(1)}" x2="${mx(a).toFixed(1)}" y2="${my(fa).toFixed(1)}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3" />
            <line x1="${mx(a).toFixed(1)}" y1="${my(fa).toFixed(1)}" x2="${mx(a + h).toFixed(1)}" y2="${my(f(a + h)).toFixed(1)}" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3" />
            <circle cx="${mx(a).toFixed(1)}" cy="${my(fa).toFixed(1)}" r="4.8" fill="#111827" />
          </svg>
        </div>
        <ul>
          <li><strong>左割线差商（橙色虚线，$h = -${fmt(h)}$）：</strong> $\\dfrac{f(${fmt(a - h)}) - f(${fmt(a)})}{-${fmt(h)}} = \\mathbf{${fmt(qLeft, 5)}}$ &emsp;|&emsp; <strong>右割线差商（红色虚线，$h = +${fmt(h)}$）：</strong> $\\dfrac{f(${fmt(a + h)}) - f(${fmt(a)})}{+${fmt(h)}} = \\mathbf{${fmt(qRight, 5)}}$</li>
          <li><strong>显微镜诊断结论：</strong> ${derivInfo.note}</li>
        </ul>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 5A & 5B — Ch 5 Parametric Curve & L'Hôpital Auditor
     * ---------------------------------------------------------------------- */
    runCh5CurveLab() {
      const out = document.getElementById("mfc_ch5_curve_out");
      if (!out) return;
      const curve = document.getElementById("mfc_ch5_curve")?.value || "ex528";
      const t0 = readNum("mfc_ch5_t", 0);
      if (!Number.isFinite(t0) || Math.abs(t0) > 6.5) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $|t_0| \\le 6.5$ 的有效参数值。</p>`;
        renderMath(out);
        return;
      }

      let xFn, yFn, dxFn, dyFn, tRange, labelLatex;
      if (curve === "ex528") {
        xFn = (t) => t * t + 1;
        yFn = (t) => t * t * t - 3 * t;
        dxFn = (t) => 2 * t;
        dyFn = (t) => 3 * t * t - 3;
        tRange = [-2.05, 2.05];
        labelLatex = "x(t) = t^2 + 1,\\ y(t) = t^3 - 3t";
      } else if (curve === "circle") {
        xFn = (t) => Math.cos(t);
        yFn = (t) => Math.sin(t);
        dxFn = (t) => -Math.sin(t);
        dyFn = (t) => Math.cos(t);
        tRange = [0, 2 * Math.PI];
        labelLatex = "x(t) = \\cos t,\\ y(t) = \\sin t";
      } else {
        xFn = (t) => 1 + t * t;
        yFn = (t) => t - t * t * t;
        dxFn = (t) => 2 * t;
        dyFn = (t) => 1 - 3 * t * t;
        tRange = [-1.8, 1.8];
        labelLatex = "x(t) = 1 + t^2,\\ y(t) = t - t^3";
      }

      const x0 = xFn(t0), y0 = yFn(t0), dx0 = dxFn(t0), dy0 = dyFn(t0);
      const fmtDeriv = (v) => (Math.abs(v) > 0 && Math.abs(v) < 1e-3 ? fmtSci(v, 4) : fmt(v));
      let tanDesc = "";
      if (Math.abs(dx0) < 1e-7 && Math.abs(dy0) > 1e-7) {
        tanDesc = `<span style="color:var(--accent-rose);font-weight:700;">⚡ 铅直切线预警（$dx/dt = 0$ 而 $dy/dt = ${fmtDeriv(dy0)} \\neq 0$）：</span> 不能除以零！几何切线为<strong>铅直直线 $x = ${fmt(x0)}$</strong>。`;
      } else if (Math.abs(dy0) < 1e-7 && Math.abs(dx0) > 1e-7) {
        tanDesc = `<span style="color:var(--accent-emerald);font-weight:700;">📐 水平切线（$dy/dt = 0,\\ dx/dt = ${fmtDeriv(dx0)} \\neq 0$）：</span> 斜率 $\\frac{dy}{dx} = 0$，切线方程为<strong>水平直线 $y = ${fmt(y0)}$</strong>。`;
      } else {
        const m = dy0 / dx0;
        tanDesc = `斜率 $\\dfrac{dy}{dx} = \\dfrac{${fmtDeriv(dy0)}}{${fmtDeriv(dx0)}} = \\mathbf{${fmtDeriv(m)}}$，切线方程：$y - (${fmt(y0)}) = ${fmtDeriv(m)}\\big(x - (${fmt(x0)})\\big)$。`;
      }

      const pts = [];
      for (let i = 0; i <= 100; i++) {
        const t = tRange[0] + (i / 100) * (tRange[1] - tRange[0]);
        pts.push([xFn(t), yFn(t)]);
      }
      pts.push([x0, y0]);
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const xMin = Math.min(...xs) - 0.6, xMax = Math.max(...xs) + 0.6;
      const yMin = Math.min(...ys) - 0.6, yMax = Math.max(...ys) + 0.6;
      const W = 520, H = 185, pad = 24;
      const mx = (x) => pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
      const my = (y) => H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad);
      const tracePoints = pts.slice(0, 101).map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ");

      let tanLineSvg = "";
      if (Math.abs(dx0) < 1e-7) {
        tanLineSvg = `<line x1="${mx(x0).toFixed(1)}" y1="${pad}" x2="${mx(x0).toFixed(1)}" y2="${H - pad}" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3" />`;
      } else {
        const m = dy0 / dx0;
        const clipPts = [];
        for (const xB of [xMin, xMax]) {
          const yB = y0 + m * (xB - x0);
          if (yB >= yMin - 1e-9 && yB <= yMax + 1e-9) clipPts.push([xB, Math.max(yMin, Math.min(yMax, yB))]);
        }
        if (Math.abs(m) > 1e-9) {
          for (const yB of [yMin, yMax]) {
            const xB = x0 + (yB - y0) / m;
            if (xB > xMin + 1e-9 && xB < xMax - 1e-9) clipPts.push([xB, yB]);
          }
        }
        const [p1, p2] = clipPts.length >= 2 ? [clipPts[0], clipPts[clipPts.length - 1]] : [[xMin, y0], [xMax, y0]];
        tanLineSvg = `<line x1="${mx(p1[0]).toFixed(1)}" y1="${my(p1[1]).toFixed(1)}" x2="${mx(p2[0]).toFixed(1)}" y2="${my(p2[1]).toFixed(1)}" stroke="#10b981" stroke-width="2" stroke-dasharray="5 3" />`;
      }

      out.innerHTML = `
        <p><strong>当前参数曲线：</strong> $${labelLatex}$，在 $t_0 = ${fmt(t0)}$ 处坐标为 $(${fmt(x0)},\\ ${fmt(y0)})$，速度向量 $\\big(x'(t_0), y'(t_0)\\big) = (${fmtDeriv(dx0)},\\ ${fmtDeriv(dy0)})$。</p>
        <div style="overflow-x:auto;margin:8px 0;">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
            <polyline fill="none" stroke="#3b82f6" stroke-width="2.3" points="${tracePoints}" />
            ${tanLineSvg}
            <circle cx="${mx(x0).toFixed(1)}" cy="${my(y0).toFixed(1)}" r="5.2" fill="#ef4444" stroke="#ffffff" stroke-width="1.5" />
          </svg>
        </div>
        <p>${tanDesc}</p>
      `;
      renderMath(out);
    },

    runCh5LhLab() {
      const out = document.getElementById("mfc_ch5_lh_out");
      if (!out) return;
      const key = document.getElementById("mfc_ch5_lh")?.value || "trap_log";
      const cases = {
        trap_log: {
          expr: "\\lim_{x \\to 0^+} \\dfrac{\\log x}{x}",
          c1: "❌ <strong>未通过（非未定式！）</strong>：分子 $\\log x \\to -\\infty$，分母 $x \\to 0^+$（即 $1/x \\to +\\infty$），属于 $(-\\infty) \\times (+\\infty)$ 确定型！",
          c2: "✅ 无循环论证问题。",
          c3: "—（已在第 1 关终止！）",
          c4: "<strong>真实极限 $= -\\infty$</strong>（若盲目套洛必达算 $\\lim \\frac{1/x}{1} = +\\infty$，符号彻底算反！）。"
        },
        trap_sub: {
          expr: "\\lim_{x \\to 2} \\dfrac{x + 1}{x - 1}",
          c1: "❌ <strong>未通过（非未定式，Ex 5.16(8)）</strong>：代入 $x = 2$ 得分子 $\\to 3$、分母 $\\to 1 \\neq 0$！",
          c2: "✅ 无循环论证问题。",
          c3: "—（有理函数在 $x = 2$ 处直接连续！）",
          c4: "<strong>真实极限 $= \\dfrac{2+1}{2-1} = 3$</strong>（误套洛必达会得出假答案 $1$！）。"
        },
        circular: {
          expr: "\\lim_{h \\to 0} \\dfrac{\\sin h}{h}",
          c1: "✅ 确属 $0/0$ 型。",
          c2: "❌ <strong>红牌禁令（注记 5.7 循环论证！）</strong>：在第 4 章证明 $(\\sin x)' = \\cos x$ 时已经先用到了 $\\lim_{h\\to 0}\\frac{\\sin h}{h} = 1$！不能用结论反证前提！",
          c3: "—",
          c4: "<strong>正确证法（命题 4.10）</strong>：用单位圆扇形面积不等式 $\\cos h \\le \\frac{\\sin h}{h} \\le 1$ 夹逼得 $\\mathbf{1}$。"
        },
        osc: {
          expr: "\\lim_{x \\to \\infty} \\dfrac{x + \\sin x}{x}",
          c1: "✅ 确属 $\\infty / \\infty$ 型。",
          c2: "✅ 无循环论证问题。",
          c3: "✅ 分母导数 $(x)' = 1 \\neq 0$。",
          c4: "⚠️ <strong>第 4 关失效（导数比极限不存在）</strong>：$\\lim_{x\\to\\infty}\\frac{1 + \\cos x}{1}$ 振荡无极限！因定理 5.6 是单向充分条件，洛必达失效不代表原极限不存在——直接拆项 $1 + \\frac{\\sin x}{x}$ 由夹逼定理得<strong>真实极限 $= 1$</strong>！"
        },
        valid2: {
          expr: "\\lim_{x \\to 0} \\dfrac{e^x - 1 - x}{x^2}",
          c1: "✅ 确属 $0/0$ 型（Ex 5.16(4)）。",
          c2: "✅ $(e^x)' = e^x$ 已独立建好，无循环论证。",
          c3: "✅ $x \\neq 0$ 时 $(x^2)' = 2x \\neq 0$；洛一次得 $\\frac{e^x - 1}{2x}$ 仍为 $0/0$ 且 $(2x)' = 2 \\neq 0$。",
          c4: "✅ 连续两步洛必达：$\\lim_{x\\to 0}\\frac{e^x - 1}{2x} = \\lim_{x\\to 0}\\frac{e^x}{2} = \\mathbf{\\dfrac{1}{2}}$。"
        },
        pow1inf: {
          expr: "\\lim_{x \\to \\infty} \\left(1 + \\dfrac{1}{x}\\right)^x",
          c1: "✅ 属 $1^\\infty$ 幂指未定式（Ex 5.16(11)），先取指数对数化为 $\\exp\\!\\left(\\frac{\\log(1 + 1/x)}{1/x}\\right)$，指数部分属 $0/0$ 型。",
          c2: "✅ 无循环论证。",
          c3: "✅ 令 $h = 1/x \\to 0^+$，化为 $\\lim_{h\\to 0^+}\\frac{\\log(1 + h)}{h}$，$h' = 1 \\neq 0$。",
          c4: "✅ 指数极限 $= \\lim_{h\\to 0^+}\\frac{1/(1+h)}{1} = 1$；由 $\\exp$ 在 $1$ 处连续（命题 3.39）得<strong>最终极限 $= e^1 = e$</strong>。"
        }
      };
      const c = cases[key] || cases.trap_log;
      out.innerHTML = `
        <p><strong>待审计目标：</strong> $$ ${c.expr} $$</p>
        <ol>
          <li><strong>第 1 关（未定式验身）：</strong> ${c.c1}</li>
          <li><strong>第 2 关（循环论证排查 · Remark 5.7）：</strong> ${c.c2}</li>
          <li><strong>第 3 关（可导与分母导数非零）：</strong> ${c.c3}</li>
          <li><strong>第 4 关（最终裁决与标准解法）：</strong> ${c.c4}</li>
        </ol>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 6 — Ch 6 Cubic Sign-Table, Convexity & [p, q] Global Extrema
     * ---------------------------------------------------------------------- */
    runCh6Lab() {
      const out = document.getElementById("mfc_ch6_out");
      if (!out) return;
      const a = readNum("mfc_ch6_a", 1);
      const b = readNum("mfc_ch6_b", -3);
      const c = readNum("mfc_ch6_c", -9);
      const d = readNum("mfc_ch6_d", 5);
      const p = readNum("mfc_ch6_p", -3);
      const q = readNum("mfc_ch6_q", 4);

      if (![a, b, c, d, p, q].every(Number.isFinite) || [a, b, c, d, p, q].some((v) => Math.abs(v) > 1000) || Math.abs(a) < 1e-9 || p >= q || q - p > 40) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $|a|, |b|, |c|, |d|, |p|, |q| \\le 1000$ 的非零三次项系数 $a \\neq 0$ 以及 $p < q$（宽度 $\\le 40$）的有界闭区间 $[p, q]$。</p>`;
        renderMath(out);
        return;
      }

      const f = (x) => ((a * x + b) * x + c) * x + d;
      const df = (x) => (3 * a * x + 2 * b) * x + c;
      const ddf = (x) => 6 * a * x + 2 * b;

      // Quadratic roots of f'(x) = 3a x^2 + 2b x + c = 0; discriminant = 4(b^2 - 3ac)
      const disc = b * b - 3 * a * c;
      let statPts = [];
      let statSummary = "";
      if (disc > 1e-10) {
        const r1 = (-b - Math.sqrt(disc)) / (3 * a);
        const r2 = (-b + Math.sqrt(disc)) / (3 * a);
        statPts = [Math.min(r1, r2), Math.max(r1, r2)];
        const items = statPts.map((x0) => {
          const s2 = ddf(x0);
          const kind = s2 < 0 ? "局部极大值 Local Max" : "局部极小值 Local Min";
          return `$x = ${fmt(x0)}$（$f(${fmt(x0)}) = ${fmt(f(x0))}$，$f''(${fmt(x0)}) = ${fmt(s2)} ${s2 < 0 ? "< 0" : "> 0"} \\implies$ <strong>${kind}</strong>）`;
        });
        statSummary = `共两个相异驻点：${items.join("；")}。`;
      } else if (Math.abs(disc) <= 1e-10) {
        const x0 = -b / (3 * a);
        statPts = [x0];
        statSummary = `二重退化驻点 $x = ${fmt(x0)}$（$f(${fmt(x0)}) = ${fmt(f(x0))}$）：此处 $f''(${fmt(x0)}) = 0$，<strong>二阶导判别法失效（定理 6.9）</strong>！因两侧 $f'(x) = 3a(x - ${fmt(x0)})^2$ 同号不变号，故<strong>无局部极值</strong>（水平拐点，对照例 6.6）！`;
      } else {
        statSummary = `判别式 $\\Delta/4 = b^2 - 3ac = ${fmt(disc)} < 0$：<strong>无实驻点</strong>，$f'(x)$ 在全实轴恒与 $3a = ${fmt(3 * a)}$ 同号，函数在 $\\mathbb{R}$ 上严格单调！`;
      }

      const xInf = -b / (3 * a);
      const convexInfo =
        a > 0
          ? `在 $(-\\infty, ${fmt(xInf)}]$ 上凹（$f'' < 0$），在 $[${fmt(xInf)}, \\infty)$ 上凸（$f'' > 0$），唯一拐点为 $(${fmt(xInf)},\\ ${fmt(f(xInf))})$。`
          : `在 $(-\\infty, ${fmt(xInf)}]$ 上凸（$f'' > 0$），在 $[${fmt(xInf)}, \\infty)$ 上凹（$f'' < 0$），唯一拐点为 $(${fmt(xInf)},\\ ${fmt(f(xInf))})$。`;

      const cands = [{ x: p, tag: "左端点 Endpoint" }];
      for (const s of statPts) {
        if (s > p + 1e-9 && s < q - 1e-9) {
          cands.push({ x: s, tag: "开区间内驻点 Stationary" });
        }
      }
      cands.push({ x: q, tag: "右端点 Endpoint" });
      for (const item of cands) item.y = f(item.x);

      const maxY = Math.max(...cands.map((k) => k.y));
      const minY = Math.min(...cands.map((k) => k.y));
      const maxAt = cands.filter((k) => Math.abs(k.y - maxY) < 1e-8).map((k) => `x = ${fmt(k.x)}`).join(",\\ ");
      const minAt = cands.filter((k) => Math.abs(k.y - minY) < 1e-8).map((k) => `x = ${fmt(k.x)}`).join(",\\ ");

      const W = 540, H = 175, pad = 28;
      const samples = [];
      for (let i = 0; i <= 90; i++) {
        const x = p + (i / 90) * (q - p);
        samples.push([x, f(x)]);
      }
      const ys = samples.map((pt) => pt[1]);
      let yMin = Math.min(...ys), yMax = Math.max(...ys);
      const yPad = Math.max(0.5, 0.14 * (yMax - yMin));
      yMin -= yPad;
      yMax += yPad;
      const mx = (x) => pad + ((x - p) / (q - p)) * (W - 2 * pad);
      const my = (y) => H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad);
      const poly = samples.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ");
      const candCircles = cands
        .map((k) => {
          const isMax = Math.abs(k.y - maxY) < 1e-8;
          const isMin = Math.abs(k.y - minY) < 1e-8;
          const col = isMax ? "#10b981" : isMin ? "#ef4444" : "#f59e0b";
          return `<circle cx="${mx(k.x).toFixed(1)}" cy="${my(k.y).toFixed(1)}" r="5" fill="${col}" stroke="#fff" stroke-width="1.4" />`;
        })
        .join("");

      const candRows = cands
        .map((k) => `<li><code>${esc(k.tag)}</code> $x = ${fmt(k.x)}$ $\\implies f(${fmt(k.x)}) = \\mathbf{${fmt(k.y)}}$</li>`)
        .join("");

      out.innerHTML = `
        <p><strong>导函数与二阶导：</strong> $f'(x) = ${fmt(3 * a)}x^2 + (${fmt(2 * b)})x + (${fmt(c)})$，&emsp; $f''(x) = ${fmt(6 * a)}x + (${fmt(2 * b)})$。</p>
        <div style="overflow-x:auto;margin:8px 0;">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
            <polyline fill="none" stroke="#3b82f6" stroke-width="2.4" points="${poly}" />
            ${candCircles}
          </svg>
        </div>
        <ul>
          <li><strong>驻点与局部极值定性：</strong> ${statSummary}</li>
          <li><strong>凹凸性与拐点：</strong> ${convexInfo}</li>
          <li><strong>闭区间 $[${fmt(p)}, ${fmt(q)}]$ 候选点表（定理 3.26 &amp; 例 6.13）：</strong>
            <ul style="margin-top:4px;">${candRows}</ul>
          </li>
        </ul>
        <div style="margin-top:8px;padding:10px 14px;background:var(--bg-secondary);border-left:4px solid var(--accent-emerald);border-radius:6px;font-weight:600;">
          🏆 闭区间 $[${fmt(p)}, ${fmt(q)}]$ 全局最大值 $= \\mathbf{${fmt(maxY)}}$（于 $${maxAt}$ 取得） &emsp;|&emsp; 全局最小值 $= \\mathbf{${fmt(minY)}}$（于 $${minAt}$ 取得）
        </div>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 7 — Ch 13 [Non-Examinable] Partial & Directional Derivative Compass
     * ---------------------------------------------------------------------- */
    onCh13Preset() {
      const fnKey = document.getElementById("mfc_ch13_fn")?.value || "ex135";
      const aEl = document.getElementById("mfc_ch13_a");
      const bEl = document.getElementById("mfc_ch13_b");
      if (fnKey === "ex133" && bEl && !(readNum("mfc_ch13_b") > 0)) {
        if (aEl) aEl.value = "1";
        bEl.value = "1";
      }
      this.runCh13Lab();
    },

    runCh13Lab() {
      const out = document.getElementById("mfc_ch13_out");
      if (!out) return;
      const fnKey = document.getElementById("mfc_ch13_fn")?.value || "ex135";
      const a = readNum("mfc_ch13_a", 1);
      const b = readNum("mfc_ch13_b", 2);
      const v1 = readNum("mfc_ch13_v1", 1);
      const v2 = readNum("mfc_ch13_v2", 1);

      const norm = Math.hypot(v1, v2);
      if (![a, b, v1, v2].every(Number.isFinite) || Math.abs(a) > 10 || Math.abs(b) > 10 || Math.abs(v1) > 1e4 || Math.abs(v2) > 1e4 || norm < 1e-9) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $|a|, |b| \\le 10$ 的基点与<strong>非零有界方向向量</strong> $v = (v_1, v_2) \\neq (0, 0)$（$|v_1|, |v_2| \\le 10^4$）。</p>`;
        renderMath(out);
        return;
      }
      if (fnKey === "ex133" && (b <= 0 || Math.abs(a * b) > 12)) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 例 13.3 函数 $e^{xy} + x\\log y$ 的开定义域要求 $y = b > 0$（且数值展示要求 $|ab| \\le 12$），请输入满足条件的基点！</p>`;
        renderMath(out);
        return;
      }

      const u1 = v1 / norm, u2 = v2 / norm;
      let f, fx, fy, labelLatex;
      if (fnKey === "ex135") {
        f = (x, y) => x * x + y * y;
        fx = 2 * a;
        fy = 2 * b;
        labelLatex = "f(x, y) = x^2 + y^2";
      } else if (fnKey === "ex132") {
        f = (x, y) => x * x * y + 3 * x * y * y - 4 * y;
        fx = 2 * a * b + 3 * b * b;
        fy = a * a + 6 * a * b - 4;
        labelLatex = "f(x, y) = x^2 y + 3xy^2 - 4y";
      } else {
        f = (x, y) => Math.exp(x * y) + x * Math.log(y);
        fx = b * Math.exp(a * b) + Math.log(b);
        fy = a * Math.exp(a * b) + a / b;
        labelLatex = "g(x, y) = e^{xy} + x\\log y \\ (y > 0)";
      }

      const du = fx * u1 + fy * u2;
      const gNorm = Math.hypot(fx, fy);
      const tMax = fnKey === "ex133" ? Math.min(0.8, 0.45 * b) : 1.0;
      const hStep = fnKey === "ex133" ? Math.min(1e-5, 0.25 * b) : 1e-5;
      const numPhiPrime = (f(a + hStep * u1, b + hStep * u2) - f(a - hStep * u1, b - hStep * u2)) / (2 * hStep);
      const fmtLin = (c, u) => (Math.abs(u) < 1e-12 ? fmt(c) : u > 0 ? `${fmt(c)} + ${fmt(u)}t` : `${fmt(c)} - ${fmt(-u)}t`);

      const cx = 90, cy = 85, R = 58;
      const uxEnd = cx + R * u1, uyEnd = cy - R * u2;
      const gxEnd = gNorm > 1e-9 ? cx + R * (fx / gNorm) : cx;
      const gyEnd = gNorm > 1e-9 ? cy - R * (fy / gNorm) : cy;

      out.innerHTML = `
        <p><strong>【选学不考 · Non-Examinable】当前曲面：</strong> $${labelLatex}$，基点 $(a, b) = (${fmt(a)}, ${fmt(b)})$，函数值 $= ${fmt(f(a, b))}$。</p>
        <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin:10px 0;">
          <svg width="180" height="170" viewBox="0 0 180 170" style="background:var(--bg-secondary);border-radius:8px;flex-shrink:0;">
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />
            <line x1="16" y1="${cy}" x2="164" y2="${cy}" stroke="#94a3b8" stroke-width="1" />
            <line x1="${cx}" y1="14" x2="${cx}" y2="156" stroke="#94a3b8" stroke-width="1" />
            <line x1="${cx}" y1="${cy}" x2="${gxEnd.toFixed(1)}" y2="${gyEnd.toFixed(1)}" stroke="#f59e0b" stroke-width="2.6" />
            <line x1="${cx}" y1="${cy}" x2="${uxEnd.toFixed(1)}" y2="${uyEnd.toFixed(1)}" stroke="#10b981" stroke-width="2.8" />
            <circle cx="${cx}" cy="${cy}" r="3.5" fill="#1e293b" />
            <text x="90" y="165" text-anchor="middle" font-size="10.5" fill="#475569">绿: u | 橙: (fₓ, fᵧ)</text>
          </svg>
          <div style="flex:1;min-width:260px;">
            <ol style="margin:0;">
              <li><strong>单位方向向量归一化（定义 13.4）：</strong> $\\|v\\| = \\sqrt{(${fmt(v1)})^2 + (${fmt(v2)})^2} = ${fmt(norm)}$，故单位向量 $u = (${fmt(u1)},\\ ${fmt(u2)})$（满足 $u_1^2 + u_2^2 = 1$）。</li>
              <li style="margin-top:6px;"><strong>一阶偏导数（定义 13.1）：</strong> $f_x(${fmt(a)}, ${fmt(b)}) = \\mathbf{${fmt(fx)}}$，&emsp; $f_y(${fmt(a)}, ${fmt(b)}) = \\mathbf{${fmt(fy)}}$。</li>
              <li style="margin-top:6px;"><strong>一维射线切片导数 $\\varphi'(0) = D_u f(a, b)$：</strong> 在 $t \\in [-${fmt(tMax, 2)}, ${fmt(tMax, 2)}]$ 上沿 $\\varphi(t) = f(${fmtLin(a, u1)},\\ ${fmtLin(b, u2)})$ 求导得
              $$ D_u f(${fmt(a)}, ${fmt(b)}) = \\varphi'(0) = \\mathbf{${fmt(du, 5)}} $$
              （中心差商数值复核 $\\approx ${fmt(numPhiPrime, 5)}$，最陡上坡速率 $\\sqrt{f_x^2 + f_y^2} = ${fmt(gNorm, 4)}$）。</li>
            </ol>
          </div>
        </div>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 8 — Ch 7 Taylor Polynomial, Lagrange Error Bound & Richardson
     * ---------------------------------------------------------------------- */
    onCh7Preset() {
      const fnKey = document.getElementById("mfc_ch7_fn")?.value || "exp";
      const xEl = document.getElementById("mfc_ch7_x");
      const hEl = document.getElementById("mfc_ch7_h");
      if (xEl) {
        if (fnKey === "exp") xEl.value = "0.2";
        else if (fnKey === "sin") xEl.value = "0.4";
        else if (fnKey === "log1") xEl.value = "1.2";
        else if (fnKey === "sqrt1") xEl.value = "1.04";
      }
      const hCur = readNum("mfc_ch7_h");
      if (hEl && (!Number.isFinite(hCur) || hCur < 0.01 || hCur > 0.5)) {
        hEl.value = "0.1";
      }
      this.runCh7Lab();
    },

    runCh7Lab() {
      const out = document.getElementById("mfc_ch7_out");
      if (!out) return;
      const fnKey = document.getElementById("mfc_ch7_fn")?.value || "exp";
      const nRaw = readNum("mfc_ch7_n", 3);
      const n = Math.round(nRaw);
      const x = readNum("mfc_ch7_x", 0.2);
      const h = readNum("mfc_ch7_h", 0.1);

      if (
        !Number.isFinite(nRaw) ||
        Math.abs(nRaw - n) > 1e-9 ||
        n < 1 ||
        n > 4 ||
        !Number.isFinite(x) ||
        Math.abs(x) > 4 ||
        !Number.isFinite(h) ||
        h < 0.01 ||
        h > 0.5
      ) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入整数阶数 $n \\in \\{1, 2, 3, 4\\}$、求值点 $|x| \\le 4$ 以及差商步长 $h \\in [0.01, 0.5]$。</p>`;
        renderMath(out);
        return;
      }
      if ((fnKey === "log1" || fnKey === "sqrt1") && (x <= 0 || x - h <= 0)) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 对 $\\log x$ 与 $\\sqrt{x}$（展开中心 $a = 1$，开定义域 $(0, \\infty)$），需满足 $x > 0$ 且中心差商左邻点 $x - h > 0$（当前 $x - h = ${fmt(x - h)}$）。</p>`;
        renderMath(out);
        return;
      }

      const fact = [1, 1, 2, 6, 24, 120];
      let a, f, df, d3f, Tn, polyLatex, fnLatex, M, MDesc, tMin, tMax;

      if (fnKey === "exp") {
        a = 0;
        f = (t) => Math.exp(t);
        df = (t) => Math.exp(t);
        d3f = (t) => Math.exp(t);
        Tn = (t) => {
          let s = 0;
          for (let k = 0; k <= n; k++) s += Math.pow(t, k) / fact[k];
          return s;
        };
        const terms = ["1", "x", "\\dfrac{x^2}{2}", "\\dfrac{x^3}{6}", "\\dfrac{x^4}{24}"];
        polyLatex = terms.slice(0, n + 1).join(" + ");
        fnLatex = "f(x) = e^x,\\quad a = 0";
        M = Math.exp(Math.max(0, x));
        MDesc =
          x > 0
            ? `在 $[0, ${fmt(x)}]$ 上 $|f^{(${n + 1})}(y)| = e^y \\le e^{${fmt(x)}} \\approx ${fmt(M, 5)}$`
            : `在 $[${fmt(x)}, 0]$ 上 $|f^{(${n + 1})}(y)| = e^y \\le e^0 = 1$`;
        tMin = Math.min(-1.1, x - 0.45);
        tMax = Math.max(1.1, x + 0.45);
      } else if (fnKey === "sin") {
        a = 0;
        f = (t) => Math.sin(t);
        df = (t) => Math.cos(t);
        d3f = (t) => -Math.cos(t);
        const c = [0, 1, 0, -1, 0];
        Tn = (t) => {
          let s = 0;
          for (let k = 1; k <= n; k++) s += (c[k] * Math.pow(t, k)) / fact[k];
          return s;
        };
        if (n === 1) polyLatex = "x";
        else if (n === 2) polyLatex = "x \\quad (\\text{偶次项 } f''(0)=0)";
        else if (n === 3) polyLatex = "x - \\dfrac{x^3}{6}";
        else polyLatex = "x - \\dfrac{x^3}{6} \\quad (\\text{偶次项 } f^{(4)}(0)=0)";
        fnLatex = "f(x) = \\sin x,\\quad a = 0";
        M = 1;
        MDesc = `在 $[${fmt(Math.min(0, x))}, ${fmt(Math.max(0, x))}]$ 上 $|f^{(${n + 1})}(y)| \\le 1 = M$`;
        tMin = Math.min(-1.6, x - 0.5);
        tMax = Math.max(1.6, x + 0.5);
      } else if (fnKey === "log1") {
        a = 1;
        f = (t) => Math.log(t);
        df = (t) => 1 / t;
        d3f = (t) => 2 / (t * t * t);
        Tn = (t) => {
          let s = 0;
          for (let k = 1; k <= n; k++) {
            s += (Math.pow(-1, k - 1) * Math.pow(t - 1, k)) / k;
          }
          return s;
        };
        const terms = [
          "(x - 1)",
          "- \\dfrac{(x - 1)^2}{2}",
          "+ \\dfrac{(x - 1)^3}{3}",
          "- \\dfrac{(x - 1)^4}{4}"
        ];
        polyLatex = terms.slice(0, n).join(" ");
        fnLatex = "f(x) = \\log x,\\quad a = 1";
        const yMinDom = Math.min(1, x);
        M = fact[n] / Math.pow(yMinDom, n + 1);
        MDesc = `在 $[${fmt(yMinDom)}, ${fmt(Math.max(1, x))}]$ 上 $|f^{(${n + 1})}(y)| = \\dfrac{${n}!}{y^{${n + 1}}} \\le \\dfrac{${fact[n]}}{${fmt(yMinDom)}^{${n + 1}}} \\approx ${fmt(M, 5)}$`;
        tMin = Math.max(Math.min(0.12, 0.5 * x), Math.min(0.45, x - 0.35));
        tMax = Math.max(1.9, x + 0.45);
      } else {
        a = 1;
        f = (t) => Math.sqrt(t);
        df = (t) => 1 / (2 * Math.sqrt(t));
        d3f = (t) => 3 / (8 * Math.pow(t, 2.5));
        const derivAt1 = [1, 0.5, -0.25, 0.375, -0.9375, 3.28125];
        Tn = (t) => {
          let s = 0;
          for (let k = 0; k <= n; k++) s += (derivAt1[k] / fact[k]) * Math.pow(t - 1, k);
          return s;
        };
        const terms = [
          "1",
          "+ \\dfrac{1}{2}(x - 1)",
          "- \\dfrac{1}{8}(x - 1)^2",
          "+ \\dfrac{1}{16}(x - 1)^3",
          "- \\dfrac{5}{128}(x - 1)^4"
        ];
        polyLatex = terms.slice(0, n + 1).join(" ");
        fnLatex = "f(x) = \\sqrt{x},\\quad a = 1";
        const yMinDom = Math.min(1, x);
        M = Math.abs(derivAt1[n + 1]) / Math.pow(yMinDom, n + 0.5);
        MDesc = `在 $[${fmt(yMinDom)}, ${fmt(Math.max(1, x))}]$ 上 $|f^{(${n + 1})}(y)| = \\dfrac{${fmt(Math.abs(derivAt1[n + 1]), 5)}}{y^{${2 * n + 1}/2}} \\le ${fmt(M, 5)}$`;
        tMin = Math.max(Math.min(0.12, 0.5 * x), Math.min(0.45, x - 0.35));
        tMax = Math.max(1.9, x + 0.45);
      }

      const fx = f(x);
      const tx = Tn(x);
      const dx = x - a;
      let exactErr;
      if (Math.abs(dx) === 0) {
        exactErr = 0;
      } else if (Math.abs(dx) <= 0.25) {
        // High-precision convergent remainder power series to prevent IEEE-754 cancellation when |x - a| is small
        if (fnKey === "exp") {
          let s = 0;
          let term = Math.pow(dx, n + 1) / fact[n + 1];
          for (let k = n + 1; k <= n + 25; k++) {
            s += term;
            term *= dx / (k + 1);
          }
          exactErr = Math.abs(s);
        } else if (fnKey === "sin") {
          const k0 = n <= 2 ? 3 : 5;
          let s = 0;
          let term = (k0 === 3 ? -1 : 1) * (Math.pow(dx, k0) / fact[k0]);
          for (let k = k0; k <= k0 + 24; k += 2) {
            s += term;
            term *= (-dx * dx) / ((k + 1) * (k + 2));
          }
          exactErr = Math.abs(s);
        } else if (fnKey === "log1") {
          let s = 0;
          let pwr = Math.pow(dx, n + 1);
          let sgn = n % 2 === 0 ? 1 : -1;
          for (let k = n + 1; k <= n + 35; k++) {
            s += (sgn * pwr) / k;
            pwr *= dx;
            sgn = -sgn;
          }
          exactErr = Math.abs(s);
        } else {
          let c = 1;
          for (let j = 1; j <= n + 1; j++) c *= (1.5 - j) / j;
          let pwr = Math.pow(dx, n + 1);
          let s = 0;
          for (let k = n + 1; k <= n + 35; k++) {
            s += c * pwr;
            pwr *= dx;
            c *= (1.5 - (k + 1)) / (k + 1);
          }
          exactErr = Math.abs(s);
        }
      } else {
        exactErr = Math.abs(fx - tx);
      }
      const lagBound = (M / fact[n + 1]) * Math.pow(Math.abs(dx), n + 1);

      // Richardson extrapolation on central difference D(h) at point x (Exercise 7.20)
      const Dh = (f(x + h) - f(x - h)) / (2 * h);
      const Dh2 = (f(x + h / 2) - f(x - h / 2)) / h;
      const Rext = (4 * Dh2 - Dh) / 3;
      const dfx = df(x);
      const errDh = Math.abs(Dh - dfx);
      const errRext = Math.abs(Rext - dfx);
      const leadTerm = Math.abs((d3f(x) / 6) * h * h);

      // SVG curve comparison: f(t) vs T_n(t)
      const W = 560, H = 175, px = 34, py = 18;
      const fPts = [], tPts = [];
      for (let i = 0; i <= 84; i++) {
        const t = tMin + (i / 84) * (tMax - tMin);
        fPts.push([t, f(t)]);
        tPts.push([t, Tn(t)]);
      }
      const fYs = fPts.map((p) => p[1]);
      let yLow = Math.min(...fYs, fx, tx);
      let yHigh = Math.max(...fYs, fx, tx);
      const span = Math.max(0.4, yHigh - yLow);
      yLow -= 0.18 * span;
      yHigh += 0.18 * span;
      const clampY = (y) => Math.max(yLow, Math.min(yHigh, y));
      const mx = (t) => px + ((t - tMin) / (tMax - tMin)) * (W - 2 * px);
      const my = (y) => H - py - ((clampY(y) - yLow) / (yHigh - yLow)) * (H - 2 * py);

      const fPoly = fPts.map(([t, y]) => `${mx(t).toFixed(1)},${my(y).toFixed(1)}`).join(" ");
      const tPoly = tPts.map(([t, y]) => `${mx(t).toFixed(1)},${my(y).toFixed(1)}`).join(" ");

      const lagBulletHtml =
        Math.abs(dx) < 1e-15
          ? `<li><strong>拉格朗日保证上界（定理 7.9 &amp; 推论 7.10）：</strong> 当求值点恰为展开中心 $x = a = ${a}$ 时，由定义 7.8 直接有 $R_{${n}}[f; ${a}](${a}) = 0$（定理 7.9 无需取介值区间，误差上界精确为 $\\mathbf{0}$ ✅）。</li>`
          : `<li><strong>拉格朗日保证上界（定理 7.9 &amp; 推论 7.10）：</strong> ${MDesc}，由式 (7.5) 得保证误差界
          $$ |R_{${n}}[f; ${a}](${fmt(x)})| \\le \\dfrac{M}{(${n}+1)!}|${fmt(x)} - ${a}|^{${n + 1}} \\approx \\mathbf{${fmtSci(lagBound, 4)}} $$
          （严格满足真实误差 $\\le$ 拉格朗日上界 ✅）。</li>`;

      out.innerHTML = `
        <p><strong>当前展开：</strong> $${fnLatex}$，&emsp; $T_{${n}}[f; ${a}](x) = ${polyLatex}$。</p>
        <div style="overflow-x:auto;margin:8px 0;">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
            <polyline fill="none" stroke="#3b82f6" stroke-width="2.4" points="${fPoly}" />
            <polyline fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="6 3" points="${tPoly}" />
            <line x1="${mx(x).toFixed(1)}" y1="${my(fx).toFixed(1)}" x2="${mx(x).toFixed(1)}" y2="${my(tx).toFixed(1)}" stroke="#ef4444" stroke-width="2.4" />
            <circle cx="${mx(a).toFixed(1)}" cy="${my(f(a)).toFixed(1)}" r="4.5" fill="#6366f1" />
            <circle cx="${mx(x).toFixed(1)}" cy="${my(fx).toFixed(1)}" r="4.5" fill="#3b82f6" />
            <circle cx="${mx(x).toFixed(1)}" cy="${my(tx).toFixed(1)}" r="4.5" fill="#10b981" />
            <text x="${W - px}" y="15" text-anchor="end" font-size="11" fill="#475569">蓝实线: f(t) | 绿虚线: T_${n}(t) | 紫点: 展开中心 a=${a}</text>
          </svg>
        </div>
        <ul>
          <li><strong>泰勒近似与真实余项（定义 7.8）：</strong> $f(${fmt(x)}) \\approx ${fmt(fx, 6)}$，$T_{${n}}(${fmt(x)}) \\approx ${fmt(tx, 6)}$，真实绝对误差 $|R_{${n}}[f; ${a}](${fmt(x)})| = |f(${fmt(x)}) - T_{${n}}(${fmt(x)})| \\approx \\mathbf{${fmtSci(exactErr, 4)}}$。</li>
          ${lagBulletHtml}
          <li><strong>Richardson 外推消去主误差项（习题 7.20，$h = ${fmt(h)}$）：</strong> 精确导数 $f'(${fmt(x)}) \\approx ${fmt(dfx, 6)}$：
            <ul style="margin-top:4px;">
              <li>二阶中心差商 $D(h) = \\dfrac{f(x+h)-f(x-h)}{2h} \\approx ${fmt(Dh, 6)}$，误差 $|D(h) - f'(x)| \\approx \\mathbf{${fmtSci(errDh, 4)}}$（理论主误差项 $\\bigl|\\frac{f^{(3)}(x)}{6}h^2\\bigr| \\approx ${fmtSci(leadTerm, 4)}$，属 $O(h^2)$）；</li>
              <li>Richardson 线性组合 $\\dfrac{4D(h/2) - D(h)}{3} \\approx ${fmt(Rext, 6)}$，精确消去 $h^2$ 项后残余误差骤降至 $\\mathbf{${fmtSci(errRext, 4)}}$（跃升为 $O(h^4)$ 四阶精度！）。</li>
            </ul>
          </li>
        </ul>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 9 — Ch 8 Darboux Lower/Upper Sums & Darboux Criterion Visualizer
     * ---------------------------------------------------------------------- */
    runCh8Lab() {
      const out = document.getElementById("mfc_ch8_out");
      if (!out) return;
      const fnKey = document.getElementById("mfc_ch8_fn")?.value || "quad";
      const nRaw = readNum("mfc_ch8_n", 8);
      const n = Math.round(nRaw);
      const eps = readNum("mfc_ch8_eps", 0.25);

      if (!Number.isFinite(nRaw) || Math.abs(nRaw - n) > 1e-9 || n < 2 || n > 40 || !Number.isFinite(eps) || eps <= 0 || eps > 5) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入整数等分数 $n \\in [2, 40]$ 与正容差 $0 < \\varepsilon \\le 5$。</p>`;
        renderMath(out);
        return;
      }

      const a = 0;
      const b = fnKey === "lin" ? 2 : 1;
      const dx = (b - a) / n;
      const mArr = [], MArr = [];
      let titleLatex = "", lowerIntLatex = "", upperIntLatex = "", criterionNote = "", integrable = true;

      for (let i = 0; i < n; i++) {
        const xL = a + i * dx;
        const xR = a + (i + 1) * dx;
        if (fnKey === "quad") {
          mArr.push(xL * xL);
          MArr.push(xR * xR);
        } else if (fnKey === "lin") {
          mArr.push(2 - xR);
          MArr.push(2 - xL);
        } else if (fnKey === "exp2x") {
          mArr.push(Math.exp(2 * xL));
          MArr.push(Math.exp(2 * xR));
        } else if (fnKey === "spike") {
          mArr.push(0);
          MArr.push(0.5 >= xL - 1e-12 && 0.5 <= xR + 1e-12 ? 7 : 0);
        } else {
          mArr.push(0);
          MArr.push(1);
        }
      }

      // Exact algebraic sums & telescoping gaps (eliminates IEEE-754 rectangle-sum rounding drift at U - L = eps)
      let Lsum, Usum, gap;
      const calcNReq = (cGap) => {
        let req = Math.max(2, Math.floor(cGap / eps - 1e-12) + 1);
        while (cGap / req >= eps - 1e-12) req += 1;
        return req;
      };

      if (fnKey === "quad") {
        Lsum = ((n - 1) * (2 * n - 1)) / (6 * n * n);
        Usum = ((n + 1) * (2 * n + 1)) / (6 * n * n);
        gap = 1 / n;
        const nReq = calcNReq(1);
        const passed = n >= nReq;
        titleLatex = "f(x) = x^2 \\text{ on } [0, 1] \\quad (\\text{Exer 8.9(1)})";
        lowerIntLatex = "\\dfrac{1}{3}";
        upperIntLatex = "\\dfrac{1}{3}";
        criterionNote = `伸缩抵消得 $U(f,P_n) - L(f,P_n) = \\dfrac{1}{n} = ${fmt(gap, 5)}$。要使差距 $< \\varepsilon = ${fmt(eps)}$，只需取 $n \\ge ${nReq}$：当前 $n = ${n}$ ${passed ? "✅ <strong>已满足达布判据</strong>" : `⏳ 尚未小于 $\\varepsilon$（加密至 $n \\ge ${nReq}$ 即可达标）`}，故 $f \\in \\mathcal{R}([0, 1])$ 且 $\\int_0^1 x^2\\,dx = \\frac{1}{3}$。`;
      } else if (fnKey === "lin") {
        Lsum = (2 * (n - 1)) / n;
        Usum = (2 * (n + 1)) / n;
        gap = 4 / n;
        const nReq = calcNReq(4);
        const passed = n >= nReq;
        titleLatex = "f(x) = 2 - x \\text{ on } [0, 2] \\quad (\\text{Exer 8.9(2)})";
        lowerIntLatex = "2";
        upperIntLatex = "2";
        criterionNote = `单调递减函数：闭子区间确界 $m_i = 2 - x_i,\\ M_i = 2 - x_{i-1}$，故 $U(f,P_n) - L(f,P_n) = \\dfrac{4}{n} = ${fmt(gap, 5)}$。取 $n \\ge ${nReq}$ 即有 $U - L < \\varepsilon = ${fmt(eps)}$（当前 $n = ${n}$ ${passed ? "✅ <strong>已达标</strong>" : `⏳ 加密至 $n \\ge ${nReq}$ 即可达标`}），证得 $\\int_0^2 (2-x)\\,dx = 2$。`;
      } else if (fnKey === "exp2x") {
        const cGap = Math.exp(2) - 1;
        gap = cGap / n;
        Lsum = mArr.reduce((acc, v) => acc + v * dx, 0);
        Usum = Lsum + gap;
        const nReq = calcNReq(cGap);
        const passed = n >= nReq;
        titleLatex = "f(x) = e^{2x} \\text{ on } [0, 1]";
        lowerIntLatex = "\\dfrac{e^2 - 1}{2} \\approx 3.1945";
        upperIntLatex = "\\dfrac{e^2 - 1}{2} \\approx 3.1945";
        criterionNote = `严格递增函数伸缩和：$U(f,P_n) - L(f,P_n) = \\dfrac{e^2 - 1}{n} \\approx ${fmt(gap, 5)}$。取 $n \\ge ${nReq}$ 即满足 $U - L < \\varepsilon = ${fmt(eps)}$（当前 $n = ${n}$ ${passed ? "✅ <strong>已达标</strong>" : `⏳ 加密至 $n \\ge ${nReq}$ 即可达标`}），故 $f \\in \\mathcal{R}([0,1])$。`;
      } else if (fnKey === "spike") {
        const shared = n % 2 === 0;
        Lsum = 0;
        Usum = (shared ? 14 : 7) / n;
        gap = Usum;
        let nOddReq = Math.max(3, Math.floor(7 / eps - 1e-12) + 1);
        if (nOddReq % 2 === 0) nOddReq += 1;
        while (7 / nOddReq >= eps - 1e-12) nOddReq += 2;
        titleLatex = "f(1/2) = 7,\\ f(x) = 0 \\ (x \\neq 1/2) \\text{ on } [0, 1] \\quad (\\text{Prop 8.14 & Exer 8.16(2)})";
        lowerIntLatex = "0";
        upperIntLatex = "0";
        criterionNote = `每个闭子区间均含无穷多个零值点，故 $m_i = \\inf f = 0 \\implies L(f,P_n) = 0$。当前 $n = ${n}$ 为${shared ? `<strong>偶数</strong>，分点 $x_{${n / 2}} = 1/2$ 被相邻两个闭子区间共享，故 $U(f,P_n) = 2 \\times \\frac{7}{n} = \\frac{14}{${n}} \\approx ${fmt(Usum, 5)}$` : `<strong>奇数</strong>，孤立尖峰 $1/2$ 严格落入单个开子区间内部，仅 1 个矩形高为 $7$，故 $U(f,P_n) = \\frac{7}{${n}} \\approx ${fmt(Usum, 5)}$`}！随分网加密 $U - L \\to 0$（例如取奇数 $n \\ge ${nOddReq}$ 即严格满足 $\\frac{7}{n} < \\varepsilon$，或用总宽 $< \\varepsilon/7$ 的隔离小区间包住 $1/2$），证得 $f \\in \\mathcal{R}([0,1])$ 且 $\\int_0^1 f(x)\\,dx = 0$！`;
      } else {
        integrable = false;
        Lsum = 0;
        Usum = 1;
        gap = 1;
        titleLatex = "1_{\\mathbb{Q}}(x) = \\begin{cases} 1, & x \\in \\mathbb{Q} \\\\ 0, & x \\notin \\mathbb{Q} \\end{cases} \\text{ on } [0, 1] \\quad (\\text{Def 8.10 & Prop 8.11})";
        lowerIntLatex = "0";
        upperIntLatex = "1";
        criterionNote = `<span style="color:var(--accent-rose);font-weight:700;">❌ 黎曼不可积（$1_{\\mathbb{Q}} \\notin \\mathcal{R}([0,1])$）：</span> 由有理数与无理数的稠密性，<strong>任何</strong>分割的每个闭子区间上恒有 $m_i = \\inf 1_{\\mathbb{Q}} = 0$ 与 $M_i = \\sup 1_{\\mathbb{Q}} = 1$（注意不可误写为 $\\min/\\max$，除非说明取值已达！）。故对一切分割恒有 $U(1_{\\mathbb{Q}}, P) - L(1_{\\mathbb{Q}}, P) = 1$，当 $\\varepsilon \\le 1$（如 $\\varepsilon = 1/2$）时永无达标分割！`;
      }

      const W = 560, H = 180, px = 36, py = 20;
      const yMax = Math.max(1.2, ...MArr) * 1.12;
      const mx = (x) => px + ((x - a) / (b - a)) * (W - 2 * px);
      const my = (y) => H - py - (y / yMax) * (H - 2 * py);
      const yZero = my(0);

      let rectsSvg = "";
      for (let i = 0; i < n; i++) {
        const xL = mx(a + i * dx);
        const w = Math.max(1, mx(a + (i + 1) * dx) - xL);
        const yU = my(MArr[i]);
        const yL = my(mArr[i]);
        rectsSvg += `<rect x="${xL.toFixed(1)}" y="${yU.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0, yZero - yU).toFixed(1)}" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="0.9" />`;
        rectsSvg += `<rect x="${xL.toFixed(1)}" y="${yL.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0, yZero - yL).toFixed(1)}" fill="rgba(16,185,129,0.34)" stroke="#059669" stroke-width="0.9" />`;
      }

      let curveSvg = "";
      if (fnKey === "quad" || fnKey === "lin" || fnKey === "exp2x") {
        const evalF =
          fnKey === "quad" ? (x) => x * x : fnKey === "lin" ? (x) => 2 - x : (x) => Math.exp(2 * x);
        const pts = [];
        for (let j = 0; j <= 80; j++) {
          const xv = a + (j / 80) * (b - a);
          pts.push(`${mx(xv).toFixed(1)},${my(evalF(xv)).toFixed(1)}`);
        }
        curveSvg = `<polyline fill="none" stroke="#2563eb" stroke-width="2.4" points="${pts.join(" ")}" />`;
      } else if (fnKey === "spike") {
        curveSvg = `
          <line x1="${mx(0).toFixed(1)}" y1="${yZero.toFixed(1)}" x2="${mx(1).toFixed(1)}" y2="${yZero.toFixed(1)}" stroke="#2563eb" stroke-width="2.6" />
          <circle cx="${mx(0.5).toFixed(1)}" cy="${yZero.toFixed(1)}" r="4.2" fill="#ffffff" stroke="#2563eb" stroke-width="2" />
          <circle cx="${mx(0.5).toFixed(1)}" cy="${my(7).toFixed(1)}" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.4" />
        `;
      } else {
        let qDots = "";
        for (let j = 0; j <= 36; j++) {
          const xq = a + (j / 36) * (b - a);
          qDots += `<circle cx="${mx(xq).toFixed(1)}" cy="${my(1).toFixed(1)}" r="2.3" fill="#dc2626" />`;
          if (j < 36) {
            const xir = a + ((j + 0.5) / 36) * (b - a);
            qDots += `<circle cx="${mx(xir).toFixed(1)}" cy="${yZero.toFixed(1)}" r="2.3" fill="#2563eb" />`;
          }
        }
        curveSvg = qDots;
      }

      out.innerHTML = `
        <p><strong>当前函数：</strong> $${titleLatex}$ &emsp;（绿矩形：下和 $L(f, P_{${n}})$；橙矩形：上和差额 $U - L$）</p>
        <div style="overflow-x:auto;margin:8px 0;">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
            <line x1="${px}" y1="${yZero.toFixed(1)}" x2="${W - px}" y2="${yZero.toFixed(1)}" stroke="#64748b" stroke-width="1.5" />
            ${rectsSvg}
            ${curveSvg}
          </svg>
        </div>
        <ul>
          <li><strong>等距分割 $P_{${n}}$ 达布和（定义 8.2）：</strong> $L(f, P_{${n}}) = \\mathbf{${fmt(Lsum, 5)}}$，&emsp; $U(f, P_{${n}}) = \\mathbf{${fmt(Usum, 5)}}$，&emsp; 上下和差 $U(f, P_{${n}}) - L(f, P_{${n}}) = \\mathbf{${fmt(gap, 5)}}$。</li>
          <li><strong>下积分与上积分（定义 8.3–8.4）：</strong> $\\underline{\\int_{${a}}^{${b}}} f = ${lowerIntLatex}$，&emsp; $\\overline{\\int_{${a}}^{${b}}} f = ${upperIntLatex}$ ${integrable ? "（上下积分相等，黎曼可积 ✅）" : "（$\\underline{\\int} f < \\overline{\\int} f$，不可积 ❌）"}。</li>
          <li><strong>达布判据诊断（定理 8.5，目标 $\\varepsilon = ${fmt(eps)}$）：</strong> ${criterionNote}</li>
        </ul>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 10 — Ch 9 FTC Hypothesis Microscope & Dual p-Thresholds
     * ---------------------------------------------------------------------- */
    onCh9Preset() {
      const mode = document.getElementById("mfc_ch9_mode")?.value || "sgn";
      const pEl = document.getElementById("mfc_ch9_p");
      const rEl = document.getElementById("mfc_ch9_R");
      if (mode === "pinf" && pEl) {
        pEl.value = "1.5";
        if (rEl) rEl.value = "10";
      } else if (mode === "pzero" && pEl) {
        pEl.value = "0.5";
        if (rEl) rEl.value = "16";
      }
      this.runCh9Lab();
    },

    runCh9Lab() {
      const out = document.getElementById("mfc_ch9_out");
      if (!out) return;
      const mode = document.getElementById("mfc_ch9_mode")?.value || "sgn";
      const p = readNum("mfc_ch9_p", 1.5);
      const R = readNum("mfc_ch9_R", 10);

      if (!Number.isFinite(p) || Math.abs(p) > 6 || !Number.isFinite(R) || R <= 1.02 || R > 5000) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $|p| \\le 6$ 的幂指数与截断尺度 $1.02 < R \\le 5000$（零点侧对应 $\\varepsilon = 1/R \\in (0, 1)$）。</p>`;
        renderMath(out);
        return;
      }

      if (mode === "sgn" || mode === "pulse") {
        const h = Math.min(1.4, 1 / R);
        const W = 560, H = 175;
        // Left plot: x in [-2, 2], cx = [28, 258]; Right plot: x in [-2, 2], cx = [312, 542]
        const mx1 = (t) => 28 + ((t + 2) / 4) * 230;
        const mx2 = (x) => 312 + ((x + 2) / 4) * 230;

        if (mode === "sgn") {
          const my1 = (y) => 92 - y * 52;
          const my2 = (y) => 148 - (y / 2.2) * 120;
          out.innerHTML = `
            <p><strong>例 9.6 跳跃间断反例：</strong> $f(t) = \\operatorname{sgn}(t)$ 在 $[-2, 2]$ 上黎曼可积但在 $0$ 处不连续；累积函数 $F(x) = \\int_0^x \\operatorname{sgn}(t)\\,dt = |x|$ 在 $0$ 处产生<strong>不可导尖点</strong>！</p>
            <div style="overflow-x:auto;margin:8px 0;">
              <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
                <line x1="28" y1="${my1(0)}" x2="258" y2="${my1(0)}" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="${mx1(0)}" y1="20" x2="${mx1(0)}" y2="160" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="${mx1(-2)}" y1="${my1(-1)}" x2="${mx1(0)}" y2="${my1(-1)}" stroke="#3b82f6" stroke-width="2.6" />
                <line x1="${mx1(0)}" y1="${my1(1)}" x2="${mx1(2)}" y2="${my1(1)}" stroke="#3b82f6" stroke-width="2.6" />
                <circle cx="${mx1(0)}" cy="${my1(-1)}" r="4" fill="#ffffff" stroke="#3b82f6" stroke-width="2" />
                <circle cx="${mx1(0)}" cy="${my1(1)}" r="4" fill="#ffffff" stroke="#3b82f6" stroke-width="2" />
                <circle cx="${mx1(0)}" cy="${my1(0)}" r="4.2" fill="#3b82f6" />
                <text x="143" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">被积函数 f(t) = sgn(t)</text>

                <line x1="312" y1="${my2(0)}" x2="542" y2="${my2(0)}" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="${mx2(0)}" y1="20" x2="${mx2(0)}" y2="160" stroke="#94a3b8" stroke-width="1.2" />
                <polyline fill="none" stroke="#10b981" stroke-width="2.6" points="${mx2(-2)},${my2(2)} ${mx2(0)},${my2(0)} ${mx2(2)},${my2(2)}" />
                <circle cx="${mx2(-h).toFixed(1)}" cy="${my2(h).toFixed(1)}" r="4" fill="#f59e0b" />
                <circle cx="${mx2(h).toFixed(1)}" cy="${my2(h).toFixed(1)}" r="4" fill="#ef4444" />
                <circle cx="${mx2(0)}" cy="${my2(0)}" r="4.5" fill="#111827" />
                <text x="427" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">累积函数 F(x) = ∫₀ˣ sgn(t) dt = |x|</text>
              </svg>
            </div>
            <ul>
              <li><strong>分侧积分验证（习题 9.8(5)）：</strong> 当 $x > 0$ 时 $F(x) = \\int_0^x 1\\,dt = x$；当 $x < 0$ 时由定向约定 $F(x) = -\\int_x^0 (-1)\\,dt = -x$，合并即 $F(x) = |x|$（处处连续）。</li>
              <li><strong>步长 $h = 1/R = ${fmt(h, 4)}$ 处差商对比：</strong> 左差商 $\\dfrac{F(-h)-F(0)}{-h} = -1$，右差商 $\\dfrac{F(+h)-F(0)}{+h} = +1 \\neq -1 \\implies F'(0)$ <strong>不存在</strong>！说明定理 9.1（FTC I）中“$f$ 在该点连续”的假设不可删去。</li>
            </ul>
          `;
        } else {
          const my1 = (y) => 148 - (y / 110) * 120;
          const my2 = (y) => 92 - (y / 2.3) * 62;
          out.innerHTML = `
            <p><strong>例 9.7 &amp; 习题 9.9(4) 单点脉冲反例：</strong> $f(0) = 100$ 且 $f(t) = 1\\ (t \\neq 0)$；由命题 8.14 单点改值不改积分，$F(x) = \\int_0^x f(t)\\,dt = x$ 在 $0$ 处<strong>依然光滑可导</strong>，但导数值不等于脉冲高度！</p>
            <div style="overflow-x:auto;margin:8px 0;">
              <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
                <line x1="28" y1="${my1(0).toFixed(1)}" x2="258" y2="${my1(0).toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="${mx1(0)}" y1="20" x2="${mx1(0)}" y2="160" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="${mx1(-2)}" y1="${my1(1).toFixed(1)}" x2="${mx1(2)}" y2="${my1(1).toFixed(1)}" stroke="#3b82f6" stroke-width="2.5" />
                <circle cx="${mx1(0)}" cy="${my1(1).toFixed(1)}" r="4" fill="#ffffff" stroke="#3b82f6" stroke-width="2" />
                <circle cx="${mx1(0)}" cy="${my1(100).toFixed(1)}" r="5" fill="#ef4444" />
                <text x="${mx1(0) + 8}" y="${my1(100) + 4}" font-size="10.5" font-weight="bold" fill="#dc2626">f(0)=100</text>
                <text x="143" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">单点脉冲函数 f(t)</text>

                <line x1="312" y1="${my2(0).toFixed(1)}" x2="542" y2="${my2(0).toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="${mx2(0)}" y1="20" x2="${mx2(0)}" y2="160" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="${mx2(-2)}" y1="${my2(-2).toFixed(1)}" x2="${mx2(2)}" y2="${my2(2).toFixed(1)}" stroke="#10b981" stroke-width="2.6" />
                <circle cx="${mx2(0)}" cy="${my2(0).toFixed(1)}" r="4.5" fill="#10b981" stroke="#064e3b" stroke-width="1.5" />
                <text x="427" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">累积函数 F(x) = x (斜率恒为 1)</text>
              </svg>
            </div>
            <ul>
              <li><strong>步长 $h = 1/R = ${fmt(h, 4)}$ 处差商：</strong> 左、右差商恒等于 $\\dfrac{(\\pm h) - 0}{\\pm h} = 1 \\implies F'(0) = \\mathbf{1}$ <strong>存在</strong>！</li>
              <li><strong>核心逻辑纠偏（Seminar 2 Slide 2 &amp; Exer 9.9(4)）：</strong> “$f$ 在 $0$ 处不连续”并<strong>不</strong>意味着 $F$ 在 $0$ 处必不可导！真正失效的是等式结论：$F'(0) = 1 \\neq 100 = f(0)$。</li>
            </ul>
          `;
        }
        renderMath(out);
        return;
      }

      // Modes pinf & pzero: Dual p-threshold explorer
      const eps = 1 / R;
      const isOne = Math.abs(p - 1) < 1e-9;
      const pStr = isOne ? "1" : Math.abs(p - 1) < 1e-3 ? Number(p.toPrecision(10)).toString() : fmt(p, 4);
      const expStr = isOne ? "0" : Math.abs(1 - p) < 1e-3 ? fmtSci(1 - p, 4) : fmt(1 - p, 4);
      const fmtLim = (v) => (Math.abs(v) >= 1e4 ? fmtSci(v, 5) : fmt(v, 5));
      const valInfR = isOne ? Math.log(R) : (Math.pow(R, 1 - p) - 1) / (1 - p);
      const valZeroEps = isOne ? -Math.log(eps) : (1 - Math.pow(eps, 1 - p)) / (1 - p);

      const W = 560, H = 175, px = 38, py = 20;
      if (mode === "pinf") {
        const rVis = Math.min(R, 10);
        const xMaxVis = Math.max(2.5, rVis * 1.06);
        const samples = [];
        for (let i = 0; i <= 80; i++) {
          const xv = 1 + (i / 80) * (rVis - 1);
          samples.push([xv, Math.pow(xv, -p)]);
        }
        const yCap = Math.min(12, Math.max(1.2, ...samples.map((s) => s[1])) * 1.15);
        const mx = (x) => px + ((x - 0.6) / (xMaxVis - 0.6)) * (W - 2 * px);
        const my = (y) => H - py - (Math.min(yCap, Math.max(0, y)) / yCap) * (H - 2 * py);
        const areaPoly =
          `${mx(1).toFixed(1)},${my(0).toFixed(1)} ` +
          samples.map(([xv, yv]) => `${mx(xv).toFixed(1)},${my(yv).toFixed(1)}`).join(" ") +
          ` ${mx(rVis).toFixed(1)},${my(0).toFixed(1)}`;
        const curvePoly = samples.map(([xv, yv]) => `${mx(xv).toFixed(1)},${my(yv).toFixed(1)}`).join(" ");

        const verdict =
          p > 1 + 1e-9
            ? `<span style="color:var(--accent-emerald);font-weight:700;">✅ 收敛（$p = ${pStr} > 1$，式 9.4）：</span> 当 $R \\to \\infty$ 时 $R^{1-p} = R^{${expStr}} \\to 0$，极限存在且等于 $\\dfrac{1}{p - 1} = \\mathbf{${fmtLim(1 / (p - 1))}}$（当前截断值 $I(R) \\approx ${fmtSci(valInfR, 5)}$）。`
            : isOne
            ? `<span style="color:var(--accent-rose);font-weight:700;">❌ 临界对数发散（$p = 1$）：</span> $\\int_1^R x^{-1}\\,dx = \\log R = ${fmt(valInfR, 5)} \\to +\\infty$（当 $R \\to \\infty$）。`
            : `<span style="color:var(--accent-rose);font-weight:700;">❌ 发散（$p = ${pStr} < 1$）：</span> 因指数 $1 - p = ${expStr} > 0$，$R^{1-p} \\to +\\infty$，当前截断积分已达 $\\mathbf{${fmtSci(valInfR, 5)}} \\to +\\infty$！`;

        out.innerHTML = `
          <p><strong>第一步必写定义极限（定义 9.10）：</strong> $$ \\int_1^\\infty x^{-p}\\,dx := \\lim_{R \\to \\infty} \\int_1^R x^{-p}\\,dx \\quad (p = ${pStr},\\ R = ${fmt(R)}) $$</p>
          <div style="overflow-x:auto;margin:8px 0;">
            <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
              <polygon points="${areaPoly}" fill="${p > 1 + 1e-9 ? "rgba(16,185,129,0.25)" : "rgba(239,68,68,0.22)"}" />
              <polyline fill="none" stroke="${p > 1 + 1e-9 ? "#059669" : "#dc2626"}" stroke-width="2.4" points="${curvePoly}" />
              <line x1="${px}" y1="${my(0).toFixed(1)}" x2="${W - px}" y2="${my(0).toFixed(1)}" stroke="#64748b" stroke-width="1.4" />
              <text x="${mx(1).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="11" fill="#334155">x=1</text>
              <text x="${mx(rVis).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="11" fill="#334155">R${R > 10 ? " (vis≤10)" : `=${fmt(R)}`}</text>
            </svg>
          </div>
          <ul>
            <li><strong>无穷远收敛裁决（例 9.12）：</strong> ${verdict}</li>
            <li><strong>镜像对照零点奇点（习题 9.19(8)，同一 $p = ${pStr}$，$\\varepsilon = 1/R = ${fmt(eps, 4)}$）：</strong> $\\int_{\\varepsilon}^1 x^{-p}\\,dx \\approx ${fmtSci(valZeroEps, 5)}$——在零点侧结论恰恰相反：${p < 1 - 1e-9 ? `因 $p < 1$ 而<strong>收敛于 $\\frac{1}{1-p} = ${fmtLim(1 / (1 - p))}$</strong>` : "因 $p \\ge 1$ 奇点过陡而<strong>发散</strong>"}！</li>
          </ul>
        `;
      } else {
        const epsVis = Math.max(0.025, eps);
        const samples = [];
        for (let i = 0; i <= 80; i++) {
          const xv = epsVis + (i / 80) * (1 - epsVis);
          samples.push([xv, Math.pow(xv, -p)]);
        }
        const yCap = p > 0 ? Math.min(8, Math.max(2.2, Math.pow(0.08, -Math.min(p, 1.5)))) : Math.max(1.2, Math.pow(1, -p) * 1.2);
        const mx = (x) => px + (x / 1.08) * (W - 2 * px);
        const my = (y) => H - py - (Math.min(yCap, Math.max(0, y)) / yCap) * (H - 2 * py);
        const areaPoly =
          `${mx(epsVis).toFixed(1)},${my(0).toFixed(1)} ` +
          samples.map(([xv, yv]) => `${mx(xv).toFixed(1)},${my(yv).toFixed(1)}`).join(" ") +
          ` ${mx(1).toFixed(1)},${my(0).toFixed(1)}`;
        const curvePoly = samples.map(([xv, yv]) => `${mx(xv).toFixed(1)},${my(yv).toFixed(1)}`).join(" ");

        const verdict =
          p < 1 - 1e-9
            ? `<span style="color:var(--accent-emerald);font-weight:700;">✅ 收敛（$p = ${pStr} < 1$，式 9.6）：</span> 当 $\\varepsilon = 1/R \\to 0^+$ 时 $\\varepsilon^{1-p} = \\varepsilon^{${expStr}} \\to 0$，极限存在且等于 $\\dfrac{1}{1 - p} = \\mathbf{${fmtLim(1 / (1 - p))}}$（当前截断值 $\\approx ${fmtSci(valZeroEps, 5)}$）。`
            : isOne
            ? `<span style="color:var(--accent-rose);font-weight:700;">❌ 临界对数发散（$p = 1$）：</span> $\\int_{\\varepsilon}^1 x^{-1}\\,dx = -\\log\\varepsilon = \\log R = ${fmt(valZeroEps, 5)} \\to +\\infty$。`
            : `<span style="color:var(--accent-rose);font-weight:700;">❌ 端点奇点发散（$p = ${pStr} > 1$）：</span> 因 $1 - p = ${expStr} < 0$，$\\varepsilon^{1-p} = R^{p-1} \\to +\\infty$，当前截断积分已达 $\\mathbf{${fmtSci(valZeroEps, 5)}} \\to +\\infty$！`;

        out.innerHTML = `
          <p><strong>第一步必写右极限定义（定义 9.15）：</strong> $$ \\int_0^1 x^{-p}\\,dx := \\lim_{\\varepsilon \\to 0^+} \\int_{\\varepsilon}^1 x^{-p}\\,dx \\quad \\left(p = ${pStr},\\ \\varepsilon = \\dfrac{1}{R} = ${fmt(eps, 4)}\\right) $$</p>
          <div style="overflow-x:auto;margin:8px 0;">
            <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
              <line x1="${mx(0).toFixed(1)}" y1="14" x2="${mx(0).toFixed(1)}" y2="${my(0).toFixed(1)}" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="4 3" />
              <polygon points="${areaPoly}" fill="${p < 1 - 1e-9 ? "rgba(16,185,129,0.25)" : "rgba(239,68,68,0.22)"}" />
              <polyline fill="none" stroke="${p < 1 - 1e-9 ? "#059669" : "#dc2626"}" stroke-width="2.4" points="${curvePoly}" />
              <line x1="${px}" y1="${my(0).toFixed(1)}" x2="${W - px}" y2="${my(0).toFixed(1)}" stroke="#64748b" stroke-width="1.4" />
              <text x="${mx(epsVis).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="10.5" fill="#dc2626">ε=${fmt(eps, 3)}</text>
              <text x="${mx(1).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="11" fill="#334155">x=1</text>
            </svg>
          </div>
          <ul>
            <li><strong>零点奇点收敛裁决（例 9.16）：</strong> ${verdict}</li>
            <li><strong>镜像对照无穷远（习题 9.19(8)，同一 $p = ${pStr}$，$R = ${fmt(R)}$）：</strong> $\\int_1^R x^{-p}\\,dx \\approx ${fmtSci(valInfR, 5)}$——在无穷远侧 ${p > 1 + 1e-9 ? `因 $p > 1$ 而<strong>收敛于 $\\frac{1}{p-1} = ${fmtLim(1 / (p - 1))}$</strong>` : "因 $p \\le 1$ 衰减过慢而<strong>发散</strong>"}！</li>
          </ul>
        `;
      }
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 11 — Ch 10 Substitution Bounds, Parts & Rational Pole Diagnostic
     * ---------------------------------------------------------------------- */
    runCh10Lab() {
      const out = document.getElementById("mfc_ch10_out");
      if (!out) return;
      const mode = document.getElementById("mfc_ch10_mode")?.value || "sub";
      const b = readNum("mfc_ch10_b", 2);
      const eps = readNum("mfc_ch10_eps", 0.08);

      if (!Number.isFinite(b) || b <= 0 || b > 15 || !Number.isFinite(eps) || eps <= 0 || eps >= 1) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $0 < b \\le 15$ 的上限参数与 $0 < \\varepsilon < 1$ 的极点截断半径。</p>`;
        renderMath(out);
        return;
      }

      const W = 560, H = 175;
      if (mode === "sub") {
        const uMax = 1 + b * b;
        const exact = Math.log(uMax);
        const numX = simpson((x) => (2 * x) / (1 + x * x), 0, b, 400);

        const mx1 = (x) => 26 + (x / (b * 1.08)) * 215;
        const my1 = (y) => 152 - (y / 1.15) * 122;
        const mx2 = (u) => 315 + ((u - 0.8) / Math.max(1.2, uMax * 1.05 - 0.8)) * 220;
        const my2 = (y) => 152 - (y / 1.15) * 122;

        const pts1 = [], pts2 = [];
        for (let i = 0; i <= 50; i++) {
          const xv = (i / 50) * b;
          pts1.push([xv, (2 * xv) / (1 + xv * xv)]);
          const uv = 1 + (i / 50) * (uMax - 1);
          pts2.push([uv, 1 / uv]);
        }
        const poly1 =
          `${mx1(0).toFixed(1)},${my1(0).toFixed(1)} ` +
          pts1.map(([xv, yv]) => `${mx1(xv).toFixed(1)},${my1(yv).toFixed(1)}`).join(" ") +
          ` ${mx1(b).toFixed(1)},${my1(0).toFixed(1)}`;
        const poly2 =
          `${mx2(1).toFixed(1)},${my2(0).toFixed(1)} ` +
          pts2.map(([uv, yv]) => `${mx2(uv).toFixed(1)},${my2(yv).toFixed(1)}`).join(" ") +
          ` ${mx2(uMax).toFixed(1)},${my2(0).toFixed(1)}`;

        out.innerHTML = `
          <p><strong>定理 10.2 换元同步变限（例 10.5 &amp; 习题 10.7）：</strong> 令 $u = 1 + x^2$，$du = 2x\\,dx$，上下限由 $x \\in [0, ${fmt(b)}]$ 同步映射为 $u \\in [1, ${fmt(uMax)}]$！</p>
          <div style="overflow-x:auto;margin:8px 0;">
            <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
              <polygon points="${poly1}" fill="rgba(59,130,246,0.24)" stroke="#2563eb" stroke-width="2" />
              <line x1="20" y1="${my1(0)}" x2="250" y2="${my1(0)}" stroke="#64748b" stroke-width="1.2" />
              <text x="135" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">x-空间: ∫₀^${fmt(b)} 2x/(1+x²) dx</text>
              <text x="280" y="92" text-anchor="middle" font-size="13" font-weight="bold" fill="#059669">⟹</text>
              <polygon points="${poly2}" fill="rgba(16,185,129,0.24)" stroke="#059669" stroke-width="2" />
              <line x1="308" y1="${my2(0)}" x2="545" y2="${my2(0)}" stroke="#64748b" stroke-width="1.2" />
              <text x="427" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#047857">u-空间: ∫₁^${fmt(uMax)} (1/u) du</text>
            </svg>
          </div>
          <ul>
            <li><strong>精确换限计算：</strong> $$ \\int_0^{${fmt(b)}} \\dfrac{2x}{1 + x^2}\\,dx = \\int_1^{${fmt(uMax)}} \\dfrac{1}{u}\\,du = \\big[\\log u\\big]_1^{${fmt(uMax)}} = \\log(${fmt(uMax)}) \\approx \\mathbf{${fmt(exact, 6)}} $$（Simpson 数值复核 $\\approx ${fmt(numX, 6)}$）。</li>
            <li><strong>考官纠错（习题 10.7(2)）：</strong> 若换为 $u$ 后漏改上下限而误写 $\\int_0^{${fmt(b)}} \\frac{1}{u}\\,du$，不仅数值张冠李戴，更在 $u = 0$ 处凭空撞上发散奇点！</li>
          </ul>
        `;
      } else if (mode === "parts") {
        const boundaryTerm = -b * Math.exp(-b);
        const remInt = 1 - Math.exp(-b);
        const total = 1 - (b + 1) * Math.exp(-b);
        const px = 36, py = 20;
        const bVis = Math.max(1.5, Math.min(b, 8));
        const mx = (x) => px + (x / (bVis * 1.06)) * (W - 2 * px);
        const my = (y) => H - py - (y / 1.08) * (H - 2 * py);
        const ptsXE = [], ptsE = [];
        for (let i = 0; i <= 70; i++) {
          const xv = (i / 70) * bVis;
          ptsXE.push([xv, xv * Math.exp(-xv)]);
          ptsE.push([xv, Math.exp(-xv)]);
        }
        const areaPoly =
          `${mx(0).toFixed(1)},${my(0).toFixed(1)} ` +
          ptsXE.map(([xv, yv]) => `${mx(xv).toFixed(1)},${my(yv).toFixed(1)}`).join(" ") +
          ` ${mx(bVis).toFixed(1)},${my(0).toFixed(1)}`;
        const lineE = ptsE.map(([xv, yv]) => `${mx(xv).toFixed(1)},${my(yv).toFixed(1)}`).join(" ");

        out.innerHTML = `
          <p><strong>定理 10.8 分部积分递降与截断极限（例 10.13）：</strong> 在有限区间 $[0, R]$（当前 $R = ${fmt(b)}$）上选 $u(x) = x,\\ v'(x) = e^{-x} \\implies u'(x) = 1,\\ v(x) = -e^{-x}$：</p>
          <div style="overflow-x:auto;margin:8px 0;">
            <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
              <polygon points="${areaPoly}" fill="rgba(59,130,246,0.25)" stroke="#2563eb" stroke-width="2.2" />
              <polyline fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5 3" points="${lineE}" />
              <line x1="${px}" y1="${my(0).toFixed(1)}" x2="${W - px}" y2="${my(0).toFixed(1)}" stroke="#64748b" stroke-width="1.3" />
              <text x="${W - px}" y="16" text-anchor="end" font-size="11" fill="#475569">蓝阴影: x e⁻ˣ | 绿虚线: 降次后 e⁻ˣ</text>
            </svg>
          </div>
          <ul>
            <li><strong>截断区间 $[0, ${fmt(b)}]$ 精确拆解：</strong>
            $$ \\int_0^{${fmt(b)}} x e^{-x}\\,dx = \\big[-x e^{-x}\\big]_0^{${fmt(b)}} + \\int_0^{${fmt(b)}} e^{-x}\\,dx = (${fmt(boundaryTerm, 5)}) + (${fmt(remInt, 5)}) = 1 - (${fmt(b + 1)})e^{-${fmt(b)}} \\approx \\mathbf{${fmt(total, 6)}} $$</li>
            <li><strong>无穷反常积分极限规范（习题 10.16(1)）：</strong> 绝不可把 $\\infty$ 直接代入边界项！由洛必达法则 $\\lim_{R\\to\\infty}\\frac{R}{e^R} = \\lim_{R\\to\\infty}\\frac{1}{e^R} = 0$，得 $\\int_0^\\infty x e^{-x}\\,dx := \\lim_{R\\to\\infty}\\bigl(1 - (R+1)e^{-R}\\bigr) = \\mathbf{1}$（当前距极限仅差 $${fmtSci(1 - total, 4)}$）。</li>
          </ul>
        `;
      } else if (mode === "pf_ok") {
        const logPart = Math.log((b * b + 2 * b + 2) / 2);
        const atanPart = Math.atan(b + 1) - Math.PI / 4;
        const exact = logPart + atanPart;
        const numVal = simpson((x) => (2 * x + 3) / (x * x + 2 * x + 2), 0, b, 400);

        const px = 36, py = 20;
        const xMax = Math.max(2, b * 1.06);
        const samples = [], pLog = [], pAtan = [];
        for (let i = 0; i <= 75; i++) {
          const xv = -1.4 + (i / 75) * (xMax + 1.4);
          const q = xv * xv + 2 * xv + 2;
          samples.push([xv, (2 * xv + 3) / q]);
          pLog.push([xv, (2 * xv + 2) / q]);
          pAtan.push([xv, 1 / q]);
        }
        const allY = [...samples, ...pLog, ...pAtan].map((s) => s[1]);
        const yMin = Math.min(-0.6, ...allY) - 0.15;
        const yMax = Math.max(1.8, ...allY) + 0.15;
        const mx = (x) => px + ((x + 1.4) / (xMax + 1.4)) * (W - 2 * px);
        const my = (y) => H - py - ((y - yMin) / (yMax - yMin)) * (H - 2 * py);

        const shadePts = [];
        for (let i = 0; i <= 45; i++) {
          const xv = (i / 45) * b;
          shadePts.push(`${mx(xv).toFixed(1)},${my((2 * xv + 3) / (xv * xv + 2 * xv + 2)).toFixed(1)}`);
        }
        const shadePoly = `${mx(0).toFixed(1)},${my(0).toFixed(1)} ${shadePts.join(" ")} ${mx(b).toFixed(1)},${my(0).toFixed(1)}`;

        out.innerHTML = `
          <p><strong>例 10.21 不可约二次分母配方拆项：</strong> $x^2 + 2x + 2 = (x + 1)^2 + 1 \\ge 1 > 0$（全实轴无极点！），拆出分母导数 $2x + 2$：</p>
          <div style="overflow-x:auto;margin:8px 0;">
            <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
              <line x1="${px}" y1="${my(0).toFixed(1)}" x2="${W - px}" y2="${my(0).toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" />
              <polygon points="${shadePoly}" fill="rgba(59,130,246,0.22)" />
              <polyline fill="none" stroke="#2563eb" stroke-width="2.4" points="${samples.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ")}" />
              <polyline fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 3" points="${pLog.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ")}" />
              <polyline fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 3" points="${pAtan.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ")}" />
              <text x="${W - px}" y="15" text-anchor="end" font-size="10.5" fill="#475569">蓝: (2x+3)/q | 橙: (2x+2)/q (→log) | 绿: 1/q (→arctan)</text>
            </svg>
          </div>
          <ul>
            <li><strong>精确拆解与定积分值：</strong>
            $$ \\int_0^{${fmt(b)}} \\dfrac{2x + 3}{x^2 + 2x + 2}\\,dx = \\Big[\\log(x^2 + 2x + 2) + \\arctan(x + 1)\\Big]_0^{${fmt(b)}} \\approx ${fmt(logPart, 5)} + ${fmt(atanPart, 5)} \\approx \\mathbf{${fmt(exact, 6)}} $$
            （无需绝对值，因 $x^2+2x+2 > 0$；Simpson 数值复核 $\\approx ${fmt(numVal, 6)}$）。</li>
          </ul>
        `;
      } else {
        const leftInt = Math.log(eps);
        const rightInt = -Math.log(eps);
        const useDouble = eps * 2 < 1;
        const asymDelta = useDouble ? 2 * eps : 0.5 * eps;
        const asymScaleLatex = useDouble ? "2\\varepsilon" : "\\varepsilon/2";
        const asymRight = -Math.log(asymDelta);
        const asymSum = leftInt + asymRight;

        const px = 38, py = 18;
        const yCap = 8;
        const mx = (x) => px + (x / 2) * (W - 2 * px);
        const my = (y) => H - py - ((Math.max(-yCap, Math.min(yCap, y)) + yCap) / (2 * yCap)) * (H - 2 * py);

        const leftPts = [], rightPts = [];
        const eVis = Math.max(0.03, Math.min(0.88, eps));
        for (let i = 0; i <= 40; i++) {
          const xl = (i / 40) * (1 - eVis);
          leftPts.push([xl, 1 / (xl - 1)]);
          const xr = 1 + eVis + (i / 40) * (1 - eVis);
          rightPts.push([xr, 1 / (xr - 1)]);
        }
        const leftShade =
          `${mx(0).toFixed(1)},${my(0).toFixed(1)} ` +
          leftPts.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ") +
          ` ${mx(1 - eVis).toFixed(1)},${my(0).toFixed(1)}`;
        const rightShade =
          `${mx(1 + eVis).toFixed(1)},${my(0).toFixed(1)} ` +
          rightPts.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ") +
          ` ${mx(2).toFixed(1)},${my(0).toFixed(1)}`;

        out.innerHTML = `
          <p><strong>例 10.23 &amp; 习题 10.25(1) 跨极点发散警报：</strong> 尽管 $\\log|x - 1|$ 在 $(-\\infty, 1)$ 与 $(1, \\infty)$ 上各自都是 $\\frac{1}{x-1}$ 的原函数，但在内部奇点 $x = 1$ 处<strong>严禁直接套牛顿–莱布尼茨公式做端点相减</strong>！</p>
          <div style="overflow-x:auto;margin:8px 0;">
            <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
              <line x1="${px}" y1="${my(0).toFixed(1)}" x2="${W - px}" y2="${my(0).toFixed(1)}" stroke="#64748b" stroke-width="1.3" />
              <line x1="${mx(1).toFixed(1)}" y1="12" x2="${mx(1).toFixed(1)}" y2="${H - 12}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3" />
              <polygon points="${leftShade}" fill="rgba(239,68,68,0.25)" stroke="#dc2626" stroke-width="2" />
              <polygon points="${rightShade}" fill="rgba(245,158,11,0.25)" stroke="#d97706" stroke-width="2" />
              <text x="${mx(1) + 6}" y="24" font-size="11" font-weight="bold" fill="#dc2626">极点 x = 1</text>
            </svg>
          </div>
          <ul>
            <li><strong>按定义 9.17 拆分为两个独立单侧反常积分（当前 $\\varepsilon = ${fmt(eps, 4)} \\in (0, 1)$）：</strong>
              <ul style="margin-top:4px;">
                <li>左侧截断 $[0, 1 - \\varepsilon] = [0, ${fmt(1 - eps, 4)}]$：$\\int_0^{1 - \\varepsilon} \\dfrac{1}{x - 1}\\,dx = \\big[\\log|x - 1|\\big]_0^{1 - \\varepsilon} = \\log(${fmt(eps, 4)}) \\approx \\mathbf{${fmt(leftInt, 5)}} \\xrightarrow{\\varepsilon \\to 0^+} -\\infty$（发散！）；</li>
                <li>右侧截断 $[1 + \\varepsilon, 2] = [${fmt(1 + eps, 4)}, 2]$：$\\int_{1 + \\varepsilon}^2 \\dfrac{1}{x - 1}\\,dx = \\big[\\log|x - 1|\\big]_{1 + \\varepsilon}^2 = -\\log(${fmt(eps, 4)}) \\approx \\mathbf{+${fmt(rightInt, 5)}} \\xrightarrow{\\varepsilon \\to 0^+} +\\infty$（亦发散！若右侧改取非对称截断 $[1 + ${asymScaleLatex}, 2] = [${fmt(1 + asymDelta, 4)}, 2]$，右侧积分变为 $-\\log(${fmt(asymDelta, 4)}) \\approx ${fmt(asymRight, 5)}$，左右之和漂移至 $${fmt(asymSum, 5)}$）。</li>
              </ul>
            </li>
            <li><strong>最终裁决：</strong> 因左右两侧极限均非有限实数，$\\int_0^2 \\frac{1}{x - 1}\\,dx$ <strong>发散（Diverges）</strong>！所谓“$\\log|2-1| - \\log|0-1| = 0$”是违反定理 9.3 连续性前提与定义 9.17 的典型零分错解。</li>
          </ul>
        `;
      }
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 12 — Ch 11 Trig Branch, Hyperbolics & Parity Symmetry
     * ---------------------------------------------------------------------- */
    onCh11Preset() {
      const mode = document.getElementById("mfc_ch11_mode")?.value || "trig_branch";
      const bEl = document.getElementById("mfc_ch11_b");
      if (bEl) {
        bEl.min = mode === "trig_branch" ? "-0.95" : "-4";
        bEl.max = mode === "trig_branch" ? "0.95" : "4";
        if (mode === "trig_branch" && !(Math.abs(readNum("mfc_ch11_b")) < 1)) {
          bEl.value = "0.8";
        }
      }
      this.runCh11Lab();
    },

    runCh11Lab() {
      const out = document.getElementById("mfc_ch11_out");
      if (!out) return;
      const mode = document.getElementById("mfc_ch11_mode")?.value || "trig_branch";
      const a = readNum("mfc_ch11_a", 0.8);
      const b = readNum("mfc_ch11_b", 0.8);

      if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || a > 5 || Math.abs(b) > 5) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $0 < a \\le 5$ 与 $|b| \\le 5$ 的有限实数参数。</p>`;
        renderMath(out);
        return;
      }
      if (mode === "trig_branch" && Math.abs(b) >= 1) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 三角换元 $x = \\sin t$ 的开主分支 $t \\in (-\\pi/2, \\pi/2)$ 对应 $-1 < b < 1$（保证 $\\cos t > 0$ 且 $t = \\arcsin x$ 可微），请输入满足 $|b| < 1$ 的上限 $b$！</p>`;
        renderMath(out);
        return;
      }

      const W = 560, H = 178, px = 38, py = 20;
      if (mode === "trig_branch") {
        const tBound = Math.asin(b);
        const cosVal = Math.sqrt(1 - b * b);
        const exact = 0.5 * tBound + 0.5 * b * cosVal;
        const numVal = simpson((x) => Math.sqrt(1 - x * x), 0, b, 400);

        const mx = (x) => px + ((x + 1.15) / 2.3) * (W - 2 * px);
        const my = (y) => H - py - (y / 1.18) * (H - 2 * py);
        const arcPts = [];
        for (let i = 0; i <= 80; i++) {
          const xv = -1 + (i / 80) * 2;
          arcPts.push(`${mx(xv).toFixed(1)},${my(Math.sqrt(Math.max(0, 1 - xv * xv))).toFixed(1)}`);
        }
        const x0 = Math.min(0, b), x1 = Math.max(0, b);
        const shadePts = [];
        for (let i = 0; i <= 40; i++) {
          const xv = x0 + (i / 40) * (x1 - x0);
          shadePts.push(`${mx(xv).toFixed(1)},${my(Math.sqrt(Math.max(0, 1 - xv * xv))).toFixed(1)}`);
        }
        const shadePoly = `${mx(x0).toFixed(1)},${my(0).toFixed(1)} ${shadePts.join(" ")} ${mx(x1).toFixed(1)},${my(0).toFixed(1)}`;

        out.innerHTML = `
          <p><strong>例 11.7 三角换元与主分支选择：</strong> 令 $x = \\sin t$，锁定开分支 $t \\in (-\\pi/2, \\pi/2)$ 使 $\\cos t > 0$，从而 $\\sqrt{1 - x^2} = \\sqrt{\\cos^2 t} = |\\cos t| = +\\cos t$（若误选 $(\\pi/2, 3\\pi/2)$ 分支，此处漏负号将导致全盘变号！）。</p>
          <div style="overflow-x:auto;margin:8px 0;">
            <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
              <polygon points="${shadePoly}" fill="${b >= 0 ? "rgba(16,185,129,0.26)" : "rgba(239,68,68,0.24)"}" />
              <polyline fill="none" stroke="#2563eb" stroke-width="2.5" points="${arcPts.join(" ")}" />
              <line x1="${mx(0).toFixed(1)}" y1="${my(0).toFixed(1)}" x2="${mx(b).toFixed(1)}" y2="${my(cosVal).toFixed(1)}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" />
              <line x1="${px}" y1="${my(0).toFixed(1)}" x2="${W - px}" y2="${my(0).toFixed(1)}" stroke="#64748b" stroke-width="1.3" />
              <circle cx="${mx(b).toFixed(1)}" cy="${my(cosVal).toFixed(1)}" r="4.5" fill="#dc2626" />
              <text x="${W - px}" y="16" text-anchor="end" font-size="10.5" fill="#475569">b = sin t₁ = ${fmt(b)}, t₁ = arcsin(b) ≈ ${fmt(tBound, 4)} rad</text>
            </svg>
          </div>
          <ul>
            <li><strong>降幂公式 (11.1) 与几何面积双验证（习题 11.8(2)）：</strong>
            $$ \\int_0^{${fmt(b)}} \\sqrt{1 - x^2}\\,dx = \\int_0^{${fmt(tBound, 4)}} \\cos^2 t\\,dt = \\dfrac{1}{2}\\arcsin(${fmt(b)}) + \\dfrac{1}{2}(${fmt(b)})\\sqrt{1 - (${fmt(b)})^2} \\approx \\mathbf{${fmt(exact, 6)}} $$
            （扇形有向面积 ${fmt(0.5 * tBound, 5)} $+$ 直角三角形有向面积 ${fmt(0.5 * b * cosVal, 5)}；Simpson 复核 $\\approx ${fmt(numVal, 6)}$）。</li>
          </ul>
        `;
      } else if (mode === "hyp") {
        const sh = Math.sinh(b), ch = Math.cosh(b), th = Math.tanh(b);
        const radArg = b + Math.sqrt(1 + b * b);
        const exact = Math.log(radArg);
        const numVal = simpson((x) => 1 / Math.sqrt(1 + x * x), 0, b, 400);

        const xSpan = Math.max(2, Math.abs(b) + 0.4);
        const ySpan = Math.min(10, Math.cosh(Math.min(2.6, xSpan)) * 1.05);
        const mx = (x) => px + ((x + xSpan) / (2 * xSpan)) * (W - 2 * px);
        const my = (y) => H - py - ((Math.max(-ySpan, Math.min(ySpan, y)) + ySpan) / (2 * ySpan)) * (H - 2 * py);

        const cPts = [], sPts = [], tPts = [];
        for (let i = 0; i <= 76; i++) {
          const xv = -xSpan + (i / 76) * (2 * xSpan);
          cPts.push(`${mx(xv).toFixed(1)},${my(Math.cosh(xv)).toFixed(1)}`);
          sPts.push(`${mx(xv).toFixed(1)},${my(Math.sinh(xv)).toFixed(1)}`);
          tPts.push(`${mx(xv).toFixed(1)},${my(Math.tanh(xv)).toFixed(1)}`);
        }

        out.innerHTML = `
          <p><strong>定义 11.9 双曲函数族与例 11.10 对数原函数（不引入任何反双曲函数记号！）：</strong> 利用 $\\cosh^2 t - \\sinh^2 t = 1$ 与 $\\sinh t + \\cosh t = e^t$ 直接解出 $t = \\log\\bigl(x + \\sqrt{1 + x^2}\\bigr)$。</p>
          <div style="overflow-x:auto;margin:8px 0;">
            <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
              <line x1="${px}" y1="${my(0).toFixed(1)}" x2="${W - px}" y2="${my(0).toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" />
              <line x1="${mx(0).toFixed(1)}" y1="14" x2="${mx(0).toFixed(1)}" y2="${H - 14}" stroke="#94a3b8" stroke-width="1.2" />
              <polyline fill="none" stroke="#f59e0b" stroke-width="2.3" points="${cPts.join(" ")}" />
              <polyline fill="none" stroke="#3b82f6" stroke-width="2.3" points="${sPts.join(" ")}" />
              <polyline fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="5 3" points="${tPts.join(" ")}" />
              <circle cx="${mx(b).toFixed(1)}" cy="${my(sh).toFixed(1)}" r="4.2" fill="#3b82f6" />
              <circle cx="${mx(b).toFixed(1)}" cy="${my(ch).toFixed(1)}" r="4.2" fill="#f59e0b" />
              <text x="${W - px}" y="16" text-anchor="end" font-size="10.5" fill="#475569">橙: cosh x ≥ 1 | 蓝: sinh x | 紫虚线: tanh x ∈ (-1,1)</text>
            </svg>
          </div>
          <ul>
            <li><strong>在 $x = ${fmt(b)}$ 处函数值与恒等式 (11.2)：</strong> $\\sinh(${fmt(b)}) \\approx ${fmt(sh, 5)}$，$\\cosh(${fmt(b)}) \\approx ${fmt(ch, 5)}$，$\\tanh(${fmt(b)}) \\approx ${fmt(th, 5)}$；验证 $\\cosh^2(${fmt(b)}) - \\sinh^2(${fmt(b)}) = \\mathbf{1}$。</li>
            <li><strong>对数原函数积分公式 (11.3)（习题 11.11(4)–(5)）：</strong> 因对一切实数 $x$ 恒有 $\\sqrt{1+x^2} > |x| \\implies x + \\sqrt{1+x^2} > 0$（在 $x = ${fmt(b)}$ 处真数为 ${fmt(radArg, 5)} $> 0$），得
            $$ \\int_0^{${fmt(b)}} \\dfrac{1}{\\sqrt{1 + x^2}}\\,dx = \\Big[\\log\\bigl(x + \\sqrt{1 + x^2}\\bigr)\\Big]_0^{${fmt(b)}} = \\log\\bigl(${fmt(b)} + \\sqrt{1 + (${fmt(b)})^2}\\bigr) \\approx \\mathbf{${fmt(exact, 6)}} $$
            （Simpson 数值复核 $\\approx ${fmt(numVal, 6)}$）。</li>
          </ul>
        `;
      } else {
        const isSym = Math.abs(b - a) < 1e-9;
        const oddInt = (Math.pow(b, 4) - Math.pow(-a, 4)) / 4;
        const evenInt = (Math.pow(b, 3) - Math.pow(-a, 3)) / 3;
        const total = oddInt + evenInt;
        const twiceRightEven = (2 * Math.pow(b, 3)) / 3;

        const xLDom = Math.min(-a, b) - 0.25;
        const xRDom = Math.max(-a, b, 0.5) + 0.25;
        const fPts = [], oPts = [], ePts = [];
        for (let i = 0; i <= 80; i++) {
          const xv = xLDom + (i / 80) * (xRDom - xLDom);
          fPts.push([xv, xv * xv * xv + xv * xv]);
          oPts.push([xv, xv * xv * xv]);
          ePts.push([xv, xv * xv]);
        }
        const allY = [...fPts, ...oPts, ...ePts].map((p) => p[1]);
        const yMin = Math.min(-1, ...allY) * 1.12;
        const yMax = Math.max(1, ...allY) * 1.12;
        const mx = (x) => px + ((x - xLDom) / (xRDom - xLDom)) * (W - 2 * px);
        const my = (y) => H - py - ((y - yMin) / (yMax - yMin)) * (H - 2 * py);

        const s0 = Math.min(-a, b), s1 = Math.max(-a, b);
        const shade = [];
        for (let i = 0; i <= 50; i++) {
          const xv = s0 + (i / 50) * (s1 - s0);
          shade.push(`${mx(xv).toFixed(1)},${my(xv * xv * xv + xv * xv).toFixed(1)}`);
        }
        const shadePoly = `${mx(s0).toFixed(1)},${my(0).toFixed(1)} ${shade.join(" ")} ${mx(s1).toFixed(1)},${my(0).toFixed(1)}`;

        const isDegenerate = Math.abs(b - -a) <= 1e-9;
        const isReversed = b < -a - 1e-9;
        const boundsHeaderDesc = isDegenerate
          ? `当前上下限重合（$-a = b = ${fmt(-a)}$，<strong>退化单点积分 ⚠️</strong>）`
          : isReversed
          ? `当前有向积分由下限 $-a = ${fmt(-a)}$ 到上限 $b = ${fmt(b)}$（跨度闭区间 $[${fmt(b)},\\ ${fmt(-a)}]$，<strong>反向非对称 ⚠️</strong>）`
          : `当前积分区间为 $[${fmt(-a)},\\ ${fmt(b)}]$（${isSym ? "<strong>关于 0 对称区间 ✅</strong>" : "<strong>非对称区间 ⚠️</strong>"}）`;

        const parityVerdictDesc = isSym
          ? `<span style="color:var(--accent-emerald);font-weight:700;">✅ 区间 $[-${fmt(a)}, ${fmt(a)}]$ 对称：</span> 奇函数 $x^3$ 正负面积精确抵消为 $0$，偶函数 $x^2$ 翻倍为 $2\\int_0^{${fmt(a)}} x^2\\,dx = \\dfrac{2(${fmt(a)})^3}{3} = ${fmt(evenInt, 5)}$（例 11.14 当 $a=2$ 时得 $16/3 \\approx 5.3333$）！`
          : isDegenerate
          ? `<span style="color:var(--accent-rose);font-weight:700;">⚠️ 上下限重合（$-a = b = ${fmt(-a)}$，退化单点）：</span> 由定积分约定 $\\int_c^c f(x)\\,dx = 0$，奇部与偶部积分均为 $0$（并非 $[-a, a]$ 对称抵消）。`
          : isReversed
          ? `<span style="color:var(--accent-rose);font-weight:700;">⚠️ 有向积分上下限 $-a = ${fmt(-a)}$ 至 $b = ${fmt(b)}$ 不关于 $0$ 对称（跨度 $[${fmt(b)}, ${fmt(-a)}]$）：</span> 奇函数积分 $= ${fmt(oddInt, 5)} \\neq 0$ <strong>不抵消</strong>，偶函数积分 $= ${fmt(evenInt, 5)} \\neq 2\\int_0^{${fmt(b)}} x^2\\,dx = ${fmt(twiceRightEven, 5)}$！奇偶简化公式仅在 $[-a, a]$ 上合法。`
          : `<span style="color:var(--accent-rose);font-weight:700;">⚠️ 区间 $[${fmt(-a)}, ${fmt(b)}]$ 不对称（习题 11.15(5) 反例）：</span> 奇函数积分 $= ${fmt(oddInt, 5)} \\neq 0$ <strong>不抵消</strong>，偶函数积分 $= ${fmt(evenInt, 5)} \\neq 2\\int_0^{${fmt(b)}} x^2\\,dx = ${fmt(twiceRightEven, 5)}$！奇偶简化公式仅在 $[-a, a]$ 上合法。`;

        out.innerHTML = `
          <p><strong>命题 11.13 奇偶对称拆分（例 11.14 vs 习题 11.15(5)）：</strong> 将 $x^3 + x^2$ 拆为奇部 $x^3$ 与偶部 $x^2$，${boundsHeaderDesc}。</p>
          <div style="overflow-x:auto;margin:8px 0;">
            <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
              <line x1="${px}" y1="${my(0).toFixed(1)}" x2="${W - px}" y2="${my(0).toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" />
              <line x1="${mx(0).toFixed(1)}" y1="14" x2="${mx(0).toFixed(1)}" y2="${H - 14}" stroke="#94a3b8" stroke-width="1.2" />
              <polygon points="${shadePoly}" fill="rgba(59,130,246,0.2)" />
              <polyline fill="none" stroke="#2563eb" stroke-width="2.5" points="${fPts.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ")}" />
              <polyline fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5 3" points="${oPts.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ")}" />
              <polyline fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 3" points="${ePts.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ")}" />
              <text x="${W - px}" y="16" text-anchor="end" font-size="10.5" fill="#475569">蓝: x³+x² | 红虚线: 奇部 x³ | 绿虚线: 偶部 x²</text>
            </svg>
          </div>
          <ul>
            <li><strong>奇部与偶部分项计算：</strong> $\\int_{${fmt(-a)}}^{${fmt(b)}} x^3\\,dx = ${fmt(oddInt, 5)}$，&emsp; $\\int_{${fmt(-a)}}^{${fmt(b)}} x^2\\,dx = ${fmt(evenInt, 5)}$，&emsp; 总积分 $= \\mathbf{${fmt(total, 5)}}$。</li>
            <li><strong>对称性前提诊断：</strong> ${parityVerdictDesc}</li>
          </ul>
        `;
      }
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 13 — Ch 12 Non-Elementary Gaussian G(x) & Riemann Sum S_n
     * ---------------------------------------------------------------------- */
    onCh12Preset() {
      const preset = document.getElementById("mfc_ch12_preset")?.value || "ex122_4";
      const xEl = document.getElementById("mfc_ch12_x");
      const nEl = document.getElementById("mfc_ch12_n");
      if (xEl && nEl) {
        if (preset === "ex122_4") {
          xEl.value = "1";
          nEl.value = "4";
        } else if (preset === "ex123_8") {
          xEl.value = "1";
          nEl.value = "8";
        } else if (preset === "fine32") {
          xEl.value = "1";
          nEl.value = "32";
        } else {
          xEl.value = "1.8";
          nEl.value = "20";
        }
      }
      this.runCh12Lab();
    },

    runCh12Lab() {
      const out = document.getElementById("mfc_ch12_out");
      if (!out) return;
      const x = readNum("mfc_ch12_x", 1);
      const nRaw = readNum("mfc_ch12_n", 4);
      const n = Math.round(nRaw);

      if (!Number.isFinite(x) || x < 0.2 || x > 2.0 || !Number.isFinite(nRaw) || Math.abs(nRaw - n) > 1e-9 || n < 2 || n > 64) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 请输入满足 $x \\in [0.2, 2.0]$ 的积分上限与整数分割数 $n \\in [2, 64]$。</p>`;
        renderMath(out);
        return;
      }

      const gFn = (t) => Math.exp(-t * t);
      const Gx = simpson(gFn, 0, x, 1000);
      const dt = x / n;
      let Sn = 0, Un = 0;
      for (let i = 1; i <= n; i++) {
        Sn += gFn(i * dt) * dt;
        Un += gFn((i - 1) * dt) * dt;
      }
      const teleBound = (x * (1 - Math.exp(-x * x))) / n;
      const trueErr = Gx - Sn;

      const W = 560, H = 180, px = 38, py = 20;
      const mx = (t) => px + (t / (x * 1.05)) * (W - 2 * px);
      const my = (y) => H - py - (y / 1.12) * (H - 2 * py);
      const yZero = my(0);

      let rects = "";
      for (let i = 1; i <= n; i++) {
        const tL = (i - 1) * dt;
        const tR = i * dt;
        const xL = mx(tL);
        const w = Math.max(1, mx(tR) - xL);
        const yU = my(gFn(tL));
        const yS = my(gFn(tR));
        rects += `<rect x="${xL.toFixed(1)}" y="${yU.toFixed(1)}" width="${w.toFixed(1)}" height="${(yZero - yU).toFixed(1)}" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="0.8" />`;
        rects += `<rect x="${xL.toFixed(1)}" y="${yS.toFixed(1)}" width="${w.toFixed(1)}" height="${(yZero - yS).toFixed(1)}" fill="rgba(16,185,129,0.34)" stroke="#059669" stroke-width="0.8" />`;
      }
      const bellPts = [];
      for (let j = 0; j <= 80; j++) {
        const tv = (j / 80) * x;
        bellPts.push(`${mx(tv).toFixed(1)},${my(gFn(tv)).toFixed(1)}`);
      }

      out.innerHTML = `
        <p><strong>例 12.1–12.2 三重辨析：</strong> $e^{-t^2}$ 在 $[0, ${fmt(x)}]$ 连续 $\\implies$ 黎曼积分 $G(${fmt(x)}) = \\int_0^{${fmt(x)}} e^{-t^2}\\,dt$ <strong>精确存在</strong>，且由 FTC I 知 $G'(${fmt(x)}) = e^{-${fmt(x * x)}} \\approx ${fmt(gFn(x), 5)}$（尽管无初等原函数表达式！）。</p>
        <div style="overflow-x:auto;margin:8px 0;">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
            <line x1="${px}" y1="${yZero.toFixed(1)}" x2="${W - px}" y2="${yZero.toFixed(1)}" stroke="#64748b" stroke-width="1.4" />
            ${rects}
            <polyline fill="none" stroke="#2563eb" stroke-width="2.5" points="${bellPts.join(" ")}" />
            <text x="${W - px}" y="16" text-anchor="end" font-size="10.5" fill="#475569">绿矩形: 右端点和 S_${n} = L(f,P_${n}) | 橙顶: 上和 U_${n} | 蓝: e^(-t²)</text>
          </svg>
        </div>
        <ul>
          <li><strong>单调递减夹逼不等式（例 12.2 &amp; 习题 12.3(3)）：</strong> 在 $(0, ${fmt(x)}]$ 上 $(e^{-t^2})' = -2t e^{-t^2} < 0$，故右端点黎曼和恰为下达布和、左端点和为上达布和：
          $$ S_{${n}} = \\mathbf{${fmt(Sn, 6)}} \\;\\le\\; G(${fmt(x)}) \\approx \\mathbf{${fmt(Gx, 6)}} \\;\\le\\; U_{${n}} = \\mathbf{${fmt(Un, 6)}} $$</li>
          <li><strong>伸缩误差界验证：</strong> 真实截断误差 $G(${fmt(x)}) - S_{${n}} \\approx \\mathbf{${fmtSci(trueErr, 4)}}$，严格受控于首尾相消伸缩上界
          $$ U_{${n}} - S_{${n}} = \\dfrac{${fmt(x)}\\bigl(1 - e^{-${fmt(x * x)}}\\bigr)}{${n}} \\approx \\mathbf{${fmtSci(teleBound, 4)}} \\xrightarrow{n \\to \\infty} 0 \\quad \\checkmark $$</li>
        </ul>
      `;
      renderMath(out);
    },

    /* ------------------------------------------------------------------------
     * RUNNER 14 — Ch 14 [Non-Examinable] Scalar Line Integral & Retracing
     * ---------------------------------------------------------------------- */
    onCh14Preset() {
      const curve = document.getElementById("mfc_ch14_curve")?.value || "seg";
      const kEl = document.getElementById("mfc_ch14_k");
      if (kEl) {
        kEl.value = curve === "retrace" ? "2" : "1";
      }
      this.runCh14Lab();
    },

    runCh14Lab() {
      const out = document.getElementById("mfc_ch14_out");
      if (!out) return;
      const curve = document.getElementById("mfc_ch14_curve")?.value || "seg";
      const dir = document.getElementById("mfc_ch14_dir")?.value || "fwd";
      const kRaw = readNum("mfc_ch14_k", 1);
      const k = Math.round(kRaw);

      if (!Number.isFinite(kRaw) || Math.abs(kRaw - k) > 1e-9 || k < 1 || k > 3) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:600;">⚠️ 【选学不考 · Non-Examinable】请输入整数描迹倍数 $k \\in \\{1, 2, 3\\}$。</p>`;
        renderMath(out);
        return;
      }

      let a, b, xFn, yFn, dxFn, dyFn, fScalar, descLatex, exactLatex, exactVal, singleArcLen, tMid;
      if (curve === "seg") {
        a = 0;
        b = 1;
        xFn = (t) => t;
        yFn = (t) => 2 * t;
        dxFn = () => 1;
        dyFn = () => 2;
        fScalar = (x, y) => x + y;
        tMid = 0.5;
        singleArcLen = Math.sqrt(5);
        exactVal = (3 * Math.sqrt(5)) / 2;
        descLatex = "\\gamma(t) = (t, 2t),\\ t \\in [0, 1],\\ f(x, y) = x + y \\quad (\\text{Ex 14.2})";
        exactLatex = "\\dfrac{3\\sqrt{5}}{2}";
      } else if (curve === "arc") {
        a = 0;
        b = Math.PI / 2;
        xFn = (t) => Math.cos(t);
        yFn = (t) => Math.sin(t);
        dxFn = (t) => -Math.sin(t);
        dyFn = (t) => Math.cos(t);
        fScalar = (x) => x;
        tMid = Math.PI / 4;
        singleArcLen = Math.PI / 2;
        exactVal = 1;
        descLatex = "\\gamma(t) = (\\cos t, \\sin t),\\ t \\in [0, \\pi/2],\\ f(x, y) = x \\quad (\\text{Ex 14.3})";
        exactLatex = "1";
      } else if (curve === "parab") {
        a = 0;
        b = 1;
        xFn = (t) => t;
        yFn = (t) => t * t;
        dxFn = () => 1;
        dyFn = (t) => 2 * t;
        fScalar = (x) => x;
        tMid = 0.55;
        singleArcLen = simpson((t) => Math.hypot(1, 2 * t), 0, 1, 600);
        exactVal = (5 * Math.sqrt(5) - 1) / 12;
        descLatex = "\\gamma(t) = (t, t^2),\\ t \\in [0, 1],\\ f(x, y) = x \\quad (\\text{Ex 14.4})";
        exactLatex = "\\dfrac{5\\sqrt{5} - 1}{12}";
      } else {
        a = 0;
        b = 2 * k * Math.PI;
        xFn = (t) => Math.cos(t);
        yFn = (t) => Math.sin(t);
        dxFn = (t) => -Math.sin(t);
        dyFn = (t) => Math.cos(t);
        fScalar = () => 1;
        tMid = Math.PI / 3;
        singleArcLen = 2 * Math.PI;
        exactVal = 2 * k * Math.PI;
        descLatex = `\\gamma(t) = (\\cos t, \\sin t),\\ t \\in [0, ${2 * k}\\pi],\\ f(x, y) = 1 \\quad (\\text{描迹 } k = ${k} \\text{ 圈})`;
        exactLatex = `${2 * k}\\pi`;
      }

      const fwdIntegrand = (t) => fScalar(xFn(t), yFn(t)) * Math.hypot(dxFn(t), dyFn(t));
      const revIntegrand = (u) => {
        const t = a + b - u;
        return fScalar(xFn(t), yFn(t)) * Math.hypot(-dxFn(t), -dyFn(t));
      };
      const numFwd = simpson(fwdIntegrand, a, b, 600);
      const numRev = simpson(revIntegrand, a, b, 600);

      const sgn = dir === "fwd" ? 1 : -1;
      const vx = sgn * dxFn(tMid);
      const vy = sgn * dyFn(tMid);
      const speedMid = Math.hypot(vx, vy);

      // SVG curve + tangent velocity vector
      const pts = [];
      const tPlotEnd = curve === "retrace" ? 2 * Math.PI : b;
      for (let i = 0; i <= 90; i++) {
        const tv = a + (i / 90) * (tPlotEnd - a);
        pts.push([xFn(tv), yFn(tv)]);
      }
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const span = Math.max(1.2, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
      const cxMid = 0.5 * (Math.min(...xs) + Math.max(...xs));
      const cyMid = 0.5 * (Math.min(...ys) + Math.max(...ys));
      const W = 500, H = 180, pad = 26;
      const scale = (Math.min(W * 0.55, H) - 2 * pad) / span;
      const mx = (x) => W * 0.36 + (x - cxMid) * scale;
      const my = (y) => H * 0.52 - (y - cyMid) * scale;

      const poly = pts.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" ");
      const px0 = mx(xFn(tMid)), py0 = my(yFn(tMid));
      const vLen = 34;
      const axEnd = px0 + (vx / speedMid) * vLen;
      const ayEnd = py0 - (vy / speedMid) * vLen;
      const startPt = dir === "fwd" ? [xFn(a), yFn(a)] : [xFn(b), yFn(b)];

      const retraceNote =
        curve === "retrace"
          ? k > 1
            ? `<span style="color:var(--accent-rose);font-weight:700;">⚠️ 重复描迹放大效应（讲义 p. 140）：</span> 单位圆真实几何周长为 $2\\pi \\approx ${fmt(2 * Math.PI, 4)}$，但参数区间 $[0, ${2 * k}\\pi]$ 绕圆周重复走了 $k = ${k}$ 圈，导致 $\\int_0^{${2 * k}\\pi} 1\\,dt = ${2 * k}\\pi \\approx \\mathbf{${fmt(exactVal, 4)}}$（放大为单次描迹的 ${k} 倍！）。`
            : `当前 $k = 1$ 恰好单次描迹单位圆一周（$t \\in [0, 2\\pi]$），积分值 $= 2\\pi \\approx ${fmt(exactVal, 4)}$ 即为单位圆周长（调大 $k = 2, 3$ 可观察重复描迹翻倍现象）。`
          : `单次无驻点描迹下曲线弧长 $\\operatorname{Length}(C) = \\int_C 1\\,ds \\approx ${fmt(singleArcLen, 5)}$（若重复描迹 $k = ${k}$ 次，参数积分将翻倍为 $k\\int_C f\\,ds \\approx ${fmt(k * exactVal, 5)}$）。`;

      out.innerHTML = `
        <p><strong>【选学不考 · Non-Examinable】当前标量线积分（定义 14.1）：</strong> $${descLatex}$</p>
        <div style="overflow-x:auto;margin:8px 0;">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:var(--bg-secondary);border-radius:8px;display:block;">
            <polyline fill="none" stroke="#2563eb" stroke-width="2.6" points="${poly}" />
            <circle cx="${mx(startPt[0]).toFixed(1)}" cy="${my(startPt[1]).toFixed(1)}" r="4.5" fill="#10b981" />
            <circle cx="${px0.toFixed(1)}" cy="${py0.toFixed(1)}" r="4.8" fill="#dc2626" />
            <line x1="${px0.toFixed(1)}" y1="${py0.toFixed(1)}" x2="${axEnd.toFixed(1)}" y2="${ayEnd.toFixed(1)}" stroke="#ef4444" stroke-width="2.6" />
            <circle cx="${axEnd.toFixed(1)}" cy="${ayEnd.toFixed(1)}" r="3.2" fill="#ef4444" />
            <text x="${W - 14}" y="24" text-anchor="end" font-size="11" font-weight="bold" fill="#334155">${dir === "fwd" ? "方向: 正向 γ(t)" : "方向: 反向 γ̃(u)"}</text>
            <text x="${W - 14}" y="42" text-anchor="end" font-size="10.5" fill="#475569">红箭头: 切速度向量 (${fmt(vx, 2)}, ${fmt(vy, 2)})</text>
            <text x="${W - 14}" y="60" text-anchor="end" font-size="10.5" fill="#059669">速率 ||γ'|| = ${fmt(speedMid, 4)} &gt; 0</text>
          </svg>
        </div>
        <ul>
          <li><strong>弧长微元与解析精确值：</strong> $\\int_C f\\,ds := \\int_a^b f(x(t), y(t))\\sqrt{x'(t)^2 + y'(t)^2}\\,dt = ${exactLatex} \\approx \\mathbf{${fmt(exactVal, 6)}}$。</li>
          <li><strong>正向 vs 反向重参数化方向无关性验证：</strong> 切换为反向 $\\tilde{\\gamma}(u) = \\gamma(a + b - u)$ 时，切速度变为 $(-x', -y')$，但速率微元 $\\sqrt{(-x')^2 + (-y')^2} = \\sqrt{x'^2 + y'^2} > 0$ 完全不变：正向数值 $= \\mathbf{${fmt(numFwd, 6)}}$ vs 反向数值 $= \\mathbf{${fmt(numRev, 6)}}$（差值 $${fmtSci(Math.abs(numFwd - numRev), 3)}$，方向完全无关 ✅）。</li>
          <li><strong>描迹重数说明：</strong> ${retraceNote}</li>
        </ul>
      `;
      renderMath(out);
    }
  });
})();

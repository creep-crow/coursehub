/* ============================================================================
 * Course manifest — J1MFC Mathematical Foundations for Calculus (F&C)
 *
 * Loaded eagerly for the course-selection home page; heavy chapter, seminar,
 * and interactive laboratory modules live in `scripts` (loaded lazily).
 * ========================================================================== */
CourseHub.defineCourse({
  id: "mfc",
  schemaVersion: 1,
  status: "active",

  meta: {
    code: "J1MFC",
    icon: "∫",
    titleZh: "微积分的数学基础",
    titleEn: "Mathematical Foundations for Calculus",
    descZh: "微积分与实分析数学核心课：完整覆盖 2026–27《完整版 Lecture Notes》全部 14 章——集合确界与可数性、数列极限、函数极限与连续性、导数与求导技术、极值与曲线分析、泰勒逼近与拉格朗日余项、达布和与黎曼积分、微积分基本定理 FTC 与反常积分、原函数/换元/分部/部分分式、三角与双曲积分及奇偶对称、积分综合专题，含选学不考第 13 章偏导数/方向导数与第 14 章参数曲线标量线积分、2018–2026 共 8 届全考纲（Ch 1–12）真题与考官 Feedback、Week 1–4 共 8 份官方 Seminar 精解及 14 章交互实验室。",
    descEn: "Complete 14-chapter J1MFC companion: sets & sup/inf, ε-N sequences, ε-δ limits & continuity, differentiation & curve analysis, Taylor approximation & remainders, Darboux/Riemann integration, FTC & improper integrals, integration techniques (substitution, parts, partial fractions, trig/hyperbolic, symmetry & Riemann sums), optional Ch 13–14 multivariable & curve integrals, 8 years of Ch 1–12 past exams + examiner feedback (2018–26), 8 official Seminar sheets & 14 interactive labs.",
    institution: "",
    lecturer: "",
    term: "2026–2027",
    tags: ["Calculus", "Real Analysis", "Full Notes Ch 1–14", "Past Exams 18–26", "Bilingual"]
  },

  /* Header branding while this course is open */
  brand: {
    badge: "∫",
    titleZh: "微积分数学基础中英双语学习站 · J1MFC (F&C) Hub",
    subtitle: "Mathematical Foundations for Calculus (2026–27 Full Notes Ch 1–14, Wk 1–4 Seminars & 2018–2026 Past Exams + Feedback)"
  },

  searchPlaceholder: "搜索定义 / 定理 / 历年真题 / 考官反馈 / 研讨题 (e.g. supremum, L'Hôpital, Taylor, Darboux, FTC, improper, Wallis)...",

  /* Sidebar chapter entries — exact Lecture Notes chapter numbers (Ch 1–14) */
  chapters: [
    { key: "ch1", icon: "01", navZh: "第 1 章：集合、函数与实数轴", navEn: "Ch 1: Sets, Functions & Real Line (Wk 1)" },
    { key: "ch2", icon: "02", navZh: "第 2 章：数列与收敛性", navEn: "Ch 2: Sequences & Convergence (Wk 1)" },
    { key: "ch3", icon: "03", navZh: "第 3 章：函数极限与连续性", navEn: "Ch 3: Function Limits & Continuity (Wk 1)" },
    { key: "ch4", icon: "04", navZh: "第 4 章：导数定义与求导法则", navEn: "Ch 4: Derivative & Diff. Rules (Wk 2)" },
    { key: "ch5", icon: "05", navZh: "第 5 章：进阶求导与洛必达法则", navEn: "Ch 5: Further Diff. Techniques (Wk 2)" },
    { key: "ch6", icon: "06", navZh: "第 6 章：导数分析函数与极值", navEn: "Ch 6: Analysing Functions (Wk 2)" },
    { key: "ch7", icon: "07", navZh: "第 7 章：泰勒逼近与局部误差控制", navEn: "Ch 7: Taylor Approximation (Wk 3)" },
    { key: "ch8", icon: "08", navZh: "第 8 章：分割、达布和与黎曼积分", navEn: "Ch 8: Riemann Integration (Wk 3)" },
    { key: "ch9", icon: "09", navZh: "第 9 章：微积分基本定理与反常积分", navEn: "Ch 9: FTC & Improper Integrals (Wk 3)" },
    { key: "ch10", icon: "10", navZh: "第 10 章：原函数与基本积分方法", navEn: "Ch 10: Antiderivatives & Methods (Wk 4)" },
    { key: "ch11", icon: "11", navZh: "第 11 章：三角、双曲积分与对称性", navEn: "Ch 11: Trig & Hyperbolic Integrals (Wk 4)" },
    { key: "ch12", icon: "12", navZh: "第 12 章：积分专题与全书大贯通", navEn: "Ch 12: Other Topics in Integration (Wk 4)" },
    { key: "ch13", icon: "13", navZh: "第 13 章：偏导数与方向导数（选学不考）", navEn: "Ch 13: Partial & Directional Deriv. (Wk 2 · Optional)" },
    { key: "ch14", icon: "14", navZh: "第 14 章：参数曲线标量线积分（选学不考）", navEn: "Ch 14: Curve Integrals (Wk 4 · Optional)" }
  ],

  /* Content scripts, relative to this folder, loaded in order when the course opens */
  scripts: [
    "chapters/ch1_sets_functions.js",
    "chapters/ch2_sequences.js",
    "chapters/ch3_limits_continuity.js",
    "chapters/ch4_derivatives.js",
    "chapters/ch5_techniques.js",
    "chapters/ch6_applications.js",
    "chapters/ch7_taylor.js",
    "chapters/ch8_riemann.js",
    "chapters/ch9_ftc_improper.js",
    "chapters/ch10_antiderivatives.js",
    "chapters/ch11_trig_hyperbolic.js",
    "chapters/ch12_integration_topics.js",
    "chapters/ch13_partials.js",
    "chapters/ch14_curve_integrals.js",
    "graph.js",
    "past_exams.js",
    "labs.js",
    "misconceptions.js",
    "exam_blueprint.js"
  ],

  /* Label overrides for built-in navigation items */
  nav: {
    overviewGroup: "总览、真题与研讨中心 · Overview, Past Exams & Seminars",
    overviewZh: "课程总览与考官避坑雷达",
    overviewEn: "Syllabus, Conventions & Examiner Pitfalls",
    practiceZh: "分类强化题库与真题自测",
    practiceEn: "All Practice & Past-Exam Quiz Bank",
    pastExamsZh: "历年真题与考官反馈 (18–26) + Seminar",
    pastExamsEn: "2018–26 Past Exams, Feedback & Seminars",
    labsZh: "十四章微积分交互实验室汇总",
    labsEn: "Interactive Analysis & Calculus Sandbox (Ch 1–14)",
    chaptersGroup: "讲义章节精讲 · Lecture Notes (Ch 1–12 & Optional Ch 13–14)"
  },

  /* Course overview page */
  overview: {
    tags: ["Real Analysis & Calculus (2026–2027)", "Full Notes Ch 1–14 + Past Papers 2018–2026"],
    weightTag: "Week 1–4 完整版讲义全收录 (必考 Ch 1–12 + 选学 Ch 13–14) · 2018–2026 八届 Ch 1–12 真题与官方 Feedback · 8 份官方 Seminar 精解",
    title: "Mathematical Foundations for Calculus (J1MFC / F&C) · 中英双语课程学习站",
    conventionsZh:
      "本课程 $0\\in\\mathbb{N}$（$\\mathbb{N}=\\{0,1,2,\\dots\\}$），正整数记作 $\\mathbb{Z}_+$。$\\log$ 指自然对数；反三角写 $\\arcsin,\\arccos,\\arctan$；“可数”指有限或可数无穷。第 13–14 章选学不考。",
    intro:
      "严格对标 2026–2027 学年《J1MFC: Mathematical Foundations for Calculus》完整版四周讲义（Parts I–V 共 14 章：涵盖第 1–12 章全部核心必考内容，以及标注为 Non-examinable 选学不考的第 13 章偏导数与方向导数、第 14 章参数曲线上的标量线积分）、课堂手写板书批注、Week 1–4 八次官方 Seminar 研讨单，并完整整合 2018–2026 共八届 J1RAC / J1RA 期末真题与官方考官评卷反馈（Examiner Generic Feedback；注：现行 2026–27 讲义未列入的旧版 J1RAC/J1RA 定理——如单调收敛定理 MCT、介值定理 IVT、罗尔定理与拉格朗日中值定理 MVT——均已显式标注为历年真题拓展补充，严格区分现行讲义法定定理与往届真题衔接）。",
    habitsTitle: "J1MFC (F&C) 讲义符号约定与 2018–2026 历年考官 Feedback 审题清单（Conventions & Examiner Feedback Checklist）",
    habitsEn: String.raw`<ul>
      <li><strong>Convention 1 — Crucial J1MFC Notation Rules (Contrast Carefully with J1AC!):</strong>
        <ul>
          <li><strong>$0 \in \mathbb{N}$ in J1MFC:</strong> Here $\mathbb{N} = \{0, 1, 2, \dots\}$ includes $0$, while positive integers are written $\mathbb{Z}_+ = \{1, 2, 3, \dots\}$, giving $\mathbb{Z}_+ \subsetneq \mathbb{N} \subsetneq \mathbb{Z} \subsetneq \mathbb{Q} \subsetneq \mathbb{R}$. Sequences default to $a : \mathbb{N} \to \mathbb{R}$ starting at $a_0$ (whereas $(1/n)_{n\in\mathbb{Z}_+}$ starts at $n=1$).</li>
          <li><strong>$\log x$ means Natural Logarithm:</strong> Throughout J1MFC, $\log x := \log_e x$ on $(0, \infty)$ is the natural logarithm (inverse of $\exp$), so $(\log x)' = 1/x$. Base-$2$ or base-$10$ logarithms always show the subscript explicitly, e.g. $\log_2 x = \frac{\log x}{\log 2}$.</li>
          <li><strong>Inverse Trig, Reciprocals &amp; Preimages:</strong> Always write $\arcsin, \arccos, \arctan$ (never $\sin^{-1}$). Distinguish $f^{-1}$ (inverse function, defined <em>only</em> when $f$ is bijective), $1/f$ (algebraic reciprocal), and $f^{-1}(F) = \{x \in A : f(x) \in F\}$ (preimage of a set, defined for <em>every</em> function $f : A \to B$, with $f^{-1}(f(E)) \neq E$ in general!).</li>
          <li><strong>Countability Convention:</strong> "Countably infinite" means a bijection $\mathbb{N} \to A$ exists; "countable" means <em>finite or countably infinite</em> (Def. 1.35).</li>
        </ul>
      </li>
      <li><strong>Convention 2 — Quantifier Order &amp; $\varepsilon$–$N$ / $\varepsilon$–$\delta$ Proof Discipline (Week 1 Core):</strong>
        <ul>
          <li><strong>Never Swap Quantifiers:</strong> Bounded above means $\exists M \in \mathbb{R}\ \forall x \in A : x \le M$ (one uniform bound $M$ for the whole set), <em>never</em> $\forall x \in A\ \exists M \in \mathbb{R} : x \le M$ (trivially true for every subset of $\mathbb{R}$ by taking $M = x$!).</li>
          <li><strong>$\varepsilon$–$N$ Thresholds:</strong> In $\forall \varepsilon > 0\ \exists N \in \mathbb{N}\ \forall n \ge N : |a_n - L| < \varepsilon$, fix $\varepsilon > 0$ first, then choose an <em>integer</em> $N \in \mathbb{N}$ (via the Archimedean property) depending on $\varepsilon$ (though classroom board work sometimes writes real $N < \infty$ with strict $n > N$, choosing an integer $N$ in written proofs strictly satisfies Def. 2.2). Also remember: $a_n < b_n$ implies $\lim a_n \le \lim b_n$, <strong>not</strong> strict $<$ (Ex. 2.17)!</li>
          <li><strong>Punctured Limit vs. Continuity at $a$:</strong> $\lim_{x\to a} f(x) = L$ tests $0 < |x - a| < \delta$ and completely ignores $f(a)$ (Ex. 3.9). Continuity at $a \in D$ (Def. 3.17) drops $0 <$ and requires $\lim_{x\to a} f(x) = f(a)$ when $a$ is an accumulation point.</li>
        </ul>
      </li>
      <li><strong>Convention 3 — Domain Integrity &amp; Outermost-Operation Rule in Differentiation (Week 2 Seminar 1 Focus):</strong>
        <ul>
          <li><strong>Cancellation Never Enlarges Domain:</strong> Writing $\frac{x^2 - 1}{x - 1} = x + 1$ or $\frac{x^3 + 2x}{x} = x^2 + 2$ is valid <em>only</em> for $x \neq 1$ (resp. $x \neq 0$). Its derivative has the exact same punctured domain!</li>
          <li><strong>Identify the Outermost Operation First:</strong> Never write $(fg)' = f'g'$ or $(f/g)' = f'/g'$, and never drop the inner factor $g'(x)$ in $((1+x^2)^5)' = 5(1+x^2)^4 \cdot 2x$. Distinguish fixed exponent $x^r$ (power rule), fixed base $b^x$ ($b^x \log b$), and variable base &amp; exponent $u(x)^{v(x)}$ (logarithmic differentiation!).</li>
        </ul>
      </li>
      <li><strong>Convention 4 — Hypothesis Checks for L'Hôpital's Rule, Curves &amp; Extrema (Week 2 Seminar 2 Focus):</strong>
        <ul>
          <li><strong>Four Checks + No Circularity in L'Hôpital:</strong> Verify $0/0$ or $\infty/\infty$ form first (e.g. $\lim_{x\to\infty}\frac{2x-1}{x}$ works by dividing by $x$, while $\lim_{x\to 0^+}\frac{\log x}{x} = -\infty$ is $(-\infty)/0^+$, <em>not</em> indeterminate—blindly differentiating gives $\lim_{x\to 0^+}\frac{1/x}{1} = +\infty$, flipping the sign!). Never apply L'Hôpital to $\lim_{h\to 0}\frac{\sin h}{h}$, $\frac{\cos h - 1}{h}$, or $\frac{e^h - 1}{h}$ because differentiating $\sin x, \cos x, e^x$ already used those exact limits (Remark 5.7)!</li>
          <li><strong>Parametric &amp; Implicit Vertical Tangents:</strong> $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ requires $dx/dt \neq 0$; when $dx/dt = 0$ and $dy/dt \neq 0$, check for a vertical tangent rather than dividing by zero.</li>
          <li><strong>Critical Points &amp; Inconclusive Tests:</strong> Fermat's theorem gives $f'(a) = 0$ only for <em>interior differentiable</em> local extrema—check endpoints, non-differentiable corners ($|x|$ at $0$), and sign changes ($x^3$ has $f'(0)=0$ with no extremum; $f''(a)=0$ in the second-derivative test is <strong>inconclusive</strong>!).</li>
        </ul>
      </li>
      <li><strong>Convention 5 — 2018–2026 Official Examiner Feedback Golden Rules (From J1RAC / J1RA Marking Reports):</strong>
        <ul>
          <li><strong>Mathematical Language &amp; Connectives (2023–26 Feedback):</strong> Never write redundant expressions like "for $\forall$" or "there $\exists$" ($\forall$ already means "for all" and $\exists$ already means "there exists"). Never omit logical connectives ("if ... then ..." / $\implies$): writing bare comma-separated inequalities like "$|x - x_0| \le \delta,\ |f(x) - l| \le \varepsilon$" without "if ... then ..." or specifying which $x$ satisfies the inequality loses marks! When asked to <em>state a definition</em>, write ONLY the definition—never include "Since $f$ is ..." or "Therefore $f$ is ...".</li>
          <li><strong>First Principles &amp; Squeeze Theorem Absolute-Value Trap (2021–24 Feedback):</strong> When a question says "from first principles" or "using the $\varepsilon$–$\delta$ / $\varepsilon$–$N$ definition", using Algebra of Limits scores $0$. Ensure $\delta > 0$ depends only on $\varepsilon$ (and the fixed point $x_0$). When squeezing $x\sin(1/x)$ or $x^n f_m(x)$ as $x \to 0$, you <strong>must</strong> use absolute values $-|x| \le x\sin(1/x) \le |x|$ because $x$ takes negative as well as positive values near $0$ (writing $-x \le x\sin(1/x) \le x$ fails for $x < 0$!). In the proof of the Squeeze Theorem, take $\delta = \min\{\delta_1, \delta_2\}$ (or $N = \max\{N_1, N_2\}$)—never swap $\min$ and $\max$!</li>
          <li><strong>Differentiability vs. Formula Domain &amp; Monotonicity (2024–26 Feedback):</strong> Never prove a function is differentiable by differentiating it first and checking where the derivative formula makes sense—justify differentiability via composition/algebra of differentiable functions <em>before</em> computing $f'$, and use the difference quotient at boundary/corner points (e.g. $\sqrt{1 + \alpha x^3}$ at $x=0$). Never write "$f$ is strictly increasing $\implies f'(x) > 0$" when proving properties of increasing functions: first, $f$ may not even be differentiable; second, even for differentiable strictly increasing functions, $f'$ can vanish at isolated points ($x^3$ at $0$).</li>
          <li><strong>Cite Named Theorems, Distinguish 2026–27 Syllabus Scope &amp; Check Disconnected Domains / Endpoints (2020–26 Feedback):</strong> Always explicitly name the theorem you invoke and verify its full hypotheses. Keep the syllabus distinction clear: <strong>2026–27 J1MFC statutory theorems</strong> include Squeeze Theorem, Sequential Continuity (Thm 3.21), EVT (Thm 3.26), Derivative-Sign Monotonicity/Constant Criterion (Thm 6.1), Fermat's Theorem (Thm 6.5), Taylor's Theorem (Thm 7.9), Darboux Criterion (Thm 8.5), and FTC Part I/II (Thms 9.1/9.3), whereas <strong>MCT, IVT, Rolle's Theorem, and MVT are 2018–26 Legacy J1RAC/J1RA Exam Enrichment</strong> (explicitly omitted from the 2026–27 lecture notes, pp. 38, 72, 83, 100; when solving legacy exam problems with MVT, verify continuity on closed $[a, b]$ AND differentiability on open $(a, b)$). On disconnected domains like $[0, 1] \cup [2, 3]$ or $\mathbb{R}\setminus\{0\}$, $f'(x) \ge 0$ or $F' = f$ applies on each connected interval separately, so antiderivatives of $1/x$ on $(-\infty,0)\cup(0,\infty)$ carry independent constants $C_+, C_-$! On $[a, \infty)$, a unique local minimum is <strong>not</strong> automatically the global minimum—always evaluate the boundary endpoint $f(a)$ (2025–26 Q2(d) trap)!</li>
        </ul>
      </li>
      <li><strong>Convention 6 — Taylor Approximation, Darboux Sums, FTC &amp; Integration Discipline (Weeks 3–4 &amp; 2018–26 Feedback):</strong>
        <ul>
          <li><strong>Finite Taylor Polynomials &amp; Big-$O$ Only (Ch 7, Wk 3 Sem 1):</strong> $T_n[f; a](x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k$ is a <em>finite</em> polynomial expanded in powers of $(x - a)$ (never $x$ when $a \neq 0$, and never conflated with an infinite Taylor series, Remark 7.2). When bounding $|R_n[f; a](x)| \le \frac{M}{(n+1)!}|x - a|^{n+1}$ (Cor. 7.10), state the explicit interval between $a$ and $x$ on which $|f^{(n+1)}(y)| \le M$ holds. J1MFC uses <strong>Big-$O$ notation only</strong> (Def. 7.16: $|r(h)| \le C|h|^p$ on $0 < |h| < \delta$; $r(h)/h^p$ need NOT have a limit, e.g. $h^2\sin(1/h) = O(h^2)$).</li>
          <li><strong>Darboux Sums Use $\inf/\sup$, Never $\min/\max$ (Ch 8, 2018–25 Feedback):</strong> On each closed subinterval $[x_{i-1}, x_i]$, define $m_i = \inf f$ and $M_i = \sup f$—writing $\min$ or $\max$ loses marks because bounded discontinuous functions need not attain extrema (2021–22 Q3 Feedback)! When asked to evaluate $\int_a^b f(x)\,dx$ <em>from the definition</em>, using Newton–Leibniz / antiderivatives scores $0$. Remember $|f| \in \mathcal{R}([a, b]) \not\implies f \in \mathcal{R}([a, b])$ (counterexample $2\cdot 1_{\mathbb{Q}} - 1$, 2023–24 Q4(b)).</li>
          <li><strong>FTC Continuity &amp; Strict Improper-Integral Limits (Ch 9, Wk 3 Sem 2):</strong> FTC Part I ($F'(x) = f(x)$) requires $f$ to be continuous at $x$: jumps can create non-differentiable corners ($\operatorname{sgn} \mapsto |x|$, Ex. 9.6), while single-point spikes leave $F$ differentiable with $F'(0) \neq f(0)$ (Ex. 9.7). Always write the defining limit ($\lim_{R\to\infty}\int_a^R$ or $\lim_{\varepsilon\to 0^+}\int_{a+\varepsilon}^b$) first—never write $[-e^{-x}]_0^\infty$, never cross an interior pole like $\int_0^2 \frac{1}{x-1}\,dx$, and never cancel divergent halves via symmetric $\lim_{R\to\infty}\int_{-R}^R$! Contrast the dual power thresholds: $\int_1^\infty x^{-p}\,dx$ converges iff $p > 1$, whereas $\int_0^1 x^{-p}\,dx$ converges iff $p < 1$.</li>
          <li><strong>Indefinite $+C$, Transformed Bounds &amp; Direct Logarithmic Primitives (Ch 10–12, Wk 4 Sem 1–2):</strong> Never omit $+C$ in indefinite integrals (2021–25 Feedback); before substituting $u = g(x)$, identify the inner function, derivative factor, and missing constant, always transform both definite bounds consistently without mixing $x$ and $u$ (with signed $du = g'(x)\,dx$; injectivity of $g$ is NOT required by Thm. 10.2), return indefinite answers to $x$, and verify by differentiation. In integration by parts, record $u, u', v', v$, explain why the remaining integral is simpler, show both endpoint substitutions in definite problems, and truncate improper parts on a finite interval $[a, R]$ before taking the limit. For partial fractions, state the original domain first and verify the decomposition by recombination. Classify methods and explain the first move before calculating: verify L22 branch positivity on the open branch $t \in (-\pi/2, \pi/2)$ where $\cos t > 0$ for $x = \sin t$, write $\int \frac{1}{\sqrt{1+x^2}}\,dx = \log\bigl(x + \sqrt{1+x^2}\bigr) + C$ directly (no $\operatorname{arsinh}$ notation is used in J1MFC, Eq. 11.3), and protect the $1/x$ parity warning by checking continuity and domain hypotheses before applying symmetry.</li>
        </ul>
      </li>
    </ul>`,
    habitsZh: String.raw`<ul>
      <li><strong>铁律一 —— J1MFC 专属符号约定（务必与 J1AC 严格区分！）：</strong>
        <ul>
          <li><strong>本课程 $0 \in \mathbb{N}$：</strong>在 J1MFC 讲义中，<strong>$\mathbb{N} = \{0, 1, 2, \dots\}$ 包含 $0$</strong>，而正整数集专门记作 $\mathbb{Z}_+ = \{1, 2, 3, \dots\}$，因此真包含链为 $\mathbb{Z}_+ \subsetneq \mathbb{N} \subsetneq \mathbb{Z} \subsetneq \mathbb{Q} \subsetneq \mathbb{R}$。数列默认定义为 $a : \mathbb{N} \to \mathbb{R}$（首项为 $a_0$，如有界性证明中的 $\max\{|a_0|,\dots,|a_{N-1}|\}$），只有含 $1/n$ 等分母时才标明 $(a_n)_{n\in\mathbb{Z}_+}$。</li>
          <li><strong>$\log x$ 恒指自然对数：</strong>全书 $\log x := \log_e x$ 均表示以 $e$ 为底的自然对数（$\exp$ 的反函数，定义域 $(0,\infty)$），求导直接得 $(\log x)' = 1/x$；其他底数必显式写出下标（如 $\log_2 x = \frac{\log x}{\log 2}$）。</li>
          <li><strong>反三角、倒数与逆像记号：</strong>反三角函数统一写作 $\arcsin, \arccos, \arctan$（严禁写 $\sin^{-1}$ 以免与倒数混淆）。严格区分双射的反函数 $f^{-1}$、代数倒数 $1/f$ 以及对<strong>任意函数</strong>都有定义的集合逆像 $f^{-1}(F) = \{x \in A : f(x) \in F\}$（牢记课堂板书警示：$f^{-1}(f([-2,1])) = [-2,2] \neq [-2,1]$！）。</li>
          <li><strong>可数性定义（Def. 1.35）：</strong>“可数无穷（countably infinite）”指存在双射 $\mathbb{N} \to A$；“可数（countable）”指<strong>有限集或可数无穷集</strong>。</li>
        </ul>
      </li>
      <li><strong>铁律二 —— 量词顺序与 $\varepsilon$–$N$ / $\varepsilon$–$\delta$ 严谨证明规范（Week 1 核心）：</strong>
        <ul>
          <li><strong>严禁颠倒量词顺序：</strong>集合有上界定义为 $\exists M \in \mathbb{R}\ \forall x \in A : x \le M$（全集共用同一个常数 $M$），课堂板书专门画叉警告<strong>绝不能写成</strong> $\forall x \in A\ \exists M \in \mathbb{R} : x \le M$（否则取 $M=x$ 对 $\mathbb{R}$ 本身都恒成立！）。</li>
          <li><strong>$\varepsilon$–$N$ 证明与保序性陷阱：</strong>证明 $\forall \varepsilon > 0\ \exists N \in \mathbb{N}\ \forall n \ge N : |a_n - L| < \varepsilon$ 时，必须先任取 $\varepsilon > 0$，再由阿基米德性质选取依赖于 $\varepsilon$ 的整数 $N \in \mathbb{N}$（注：课堂板书常简记为实数阈值 $\exists N < \infty,\ \forall n > N$，笔试答题建议按讲义 Def. 2.2 取整数 $N$ 最稳妥）。切记严格不等式在取极限后会弱化：$a_n < b_n$ 只能推出 $\lim a_n \le \lim b_n$，<strong>推不出</strong>严格小于（Ex. 2.17 反例 $0 < 1/n$）！</li>
          <li><strong>去心极限 vs 单点连续：</strong>函数极限 $\lim_{x\to a} f(x) = L$ 只看去心邻域 $0 < |x - a| < \delta$，与 $f(a)$ 的取值甚至是否有定义<strong>毫无关系</strong>（Ex. 3.9）；而 $a \in D$ 处的连续性（Def. 3.17）去掉了 $0 <$，在聚点处等价于三要素齐全且 $\lim_{x\to a} f(x) = f(a)$。</li>
        </ul>
      </li>
      <li><strong>铁律三 —— 定义域守恒与求导“最外层运算优先”原则（Week 2 Seminar 1 核心）：</strong>
        <ul>
          <li><strong>代数约分绝不扩大原定义域：</strong>化简 $\frac{x^2-1}{x-1} = x+1$ 仅在 $x \neq 1$ 上成立，原函数及其导数在 $x=1$ 处依然<strong>无定义</strong>！</li>
          <li><strong>先看最外层运算再动手求导：</strong>严禁写出 $(fg)' = f'g'$ 或 $(f/g)' = f'/g'$（Seminar 1 经典错题），链式法则切勿漏乘内层导数（如 $((1+x^2)^5)' = 5(1+x^2)^4 \cdot 2x$）。遇到幂指型函数须按“常指数 $x^r$（幂函数法则）、常底数 $b^x$（指数法则 $b^x\log b$）、变底数变指数 $u(x)^{v(x)}$（对数求导法）”精准分流！</li>
        </ul>
      </li>
      <li><strong>铁律四 —— 洛必达法则前提核查、参数曲线与极值判别盲区（Week 2 Seminar 2 核心）：</strong>
        <ul>
          <li><strong>洛必达法则四项检查与循环论证禁令：</strong>动用洛必达前必须先验算确为 $0/0$ 或 $\infty/\infty$ 型（例如 $\lim_{x\to 0^+}\frac{\log x}{x} = -\infty$ 是 $(-\infty)/0^+$ 型，<strong>绝非未定式</strong>，盲目套洛必达算 $\lim_{x\to 0^+}\frac{1/x}{1}$ 会得出符号完全相反的错误答案 $+\infty$！）；同时注意求得的是 $\frac{f'(x)}{g'(x)}$ 而非对整个商做商法则求导。<strong>严禁</strong>对三大基本极限 $\lim_{h\to 0}\frac{\sin h}{h}$、$\frac{\cos h - 1}{h}$、$\frac{e^h - 1}{h}$ 使用洛必达法则——因为 $\sin x, \cos x, e^x$ 的导数公式正是靠它们推出来的，属于典型的循环论证（Remark 5.7）！</li>
          <li><strong>隐函数与参数方程铅直切线：</strong>参数求导公式 $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ 要求 $dx/dt \neq 0$；当 $dx/dt = 0$ 而 $dy/dt \neq 0$ 时（如单位圆在 $t=0$ 或 Ex. 5.28 在 $t=0$），切线为<strong>铅直切线</strong>而非斜率为零。</li>
          <li><strong>驻点、临界点与二阶导失效：</strong>费马定理仅适用于<strong>开区间内部且可导</strong>的极值点！求极值与闭区间最值必须全面排查：① 驻点 $f'(a)=0$（注意 $x^3$ 在 $0$ 处驻点无极值）；② 不可导临界点（如 $|x|$ 在 $0$ 处尖点取极小值）；③ 闭区间端点。使用二阶导数判别法遇到 $f''(a) = 0$ 时<strong>完全失效（Inconclusive）</strong>，必须退回一阶导数符号表！</li>
        </ul>
      </li>
      <li><strong>要点五 —— 2018–2026 八届官方考官评卷反馈（Examiner Feedback）核心规范：</strong>
        <ul>
          <li><strong>数学语言与逻辑连词规范（2023–26 考官反复强调）：</strong>避免写出“for $\forall$”或“there $\exists$”这类重复病句（$\forall$ 已表示 for all，$\exists$ 已表示 there exists）。不可省略逻辑连词“if ... then ...”（若……则……）：如果只写逗号隔开的不等式“$|x - x_0| \le \delta,\ |f(x) - l| \le \varepsilon$”而不写“若 $|x - x_0| \le \delta$ 则 $|f(x) - l| \le \varepsilon$”，或者只写 $|f(x) - A| < \varepsilon$ 却不指明是对哪些 $x$ 成立，均会失分。当题目要求<strong>写出定义（Give the definition）</strong>时，只需写出纯粹的定义本身，若出现“Since（因为）”或“Therefore（所以）”会被判错。</li>
          <li><strong>第一性原理要求与夹逼定理绝对值规范（2021–24 考官反馈）：</strong>凡题干要求“from first principles”或“using the $\varepsilon$–$\delta$ / $\varepsilon$–$N$ definition”，直接套用极限四则运算法则得 $0$ 分；且选取的 $\delta$ 必须严格大于 $0$。在 $x \to 0$ 时对 $x\sin(1/x)$ 或 $x^n f_m(x)$ 用夹逼定理，<strong>必须</strong>加上绝对值写成 $-|x| \le x\sin(1/x) \le |x|$（若漏写绝对值写成 $-x \le x\sin(1/x) \le x$，在 $x < 0$ 时不等号方向不成立）。证明夹逼定理时须取 $\delta = \min\{\delta_1, \delta_2\}$（或 $N = \max\{N_1, N_2\}$），切勿将 $\min$ 与 $\max$ 混淆。</li>
          <li><strong>可导性证明顺序与单调函数证明规范（2024–26 考官反馈）：</strong>判定函数在哪些点可导时，<strong>不可</strong>先算出导数公式再看公式在哪里有意义（2024–25 与 2025–26 考官连续两年指出此错误）——必须先引用初等可导函数的四则/复合定理说明在开区间内可导，边界或疑似尖点须用差商定义检验。证明单调函数性质（如“$f$ 递增、$g$ 严格递增 $\implies f+g$ 严格递增”或“严格递增必单射”）时，<strong>不可</strong>擅自假设函数可导并写 $f'(x) \ge 0, g'(x) > 0$（单调函数未必可导，应直接用序定义 $x < y \implies f(x) \le f(y)$ 证明）。</li>
          <li><strong>指明定理名称、区分现行考纲与往届拓展、不连通域与端点核查（2020–26 考官反馈）：</strong>使用任何定理均须<strong>明确写出定理名称并核对全部前提条件</strong>（注意不能把项数随 $n$ 增长的和式 $\sum_{k=1}^n \frac{1}{\sqrt{n^2+k}}$ 拆成有限项极限相加；若题目要求画图 by plotting its graph，只写解析式不画图不得分）。同时厘清考纲边界：夹逼定理、海涅序列判别（定理 3.21）、最值定理 EVT（定理 3.26）、洛必达法则（定理 5.6）、导数符号判别（定理 6.1）、费马定理（定理 6.5）、泰勒定理（定理 7.9）、达布判据（定理 8.5）与微积分基本定理 FTC I/II（定理 9.1/9.3）属 <strong>2026–27 现行讲义法定定理</strong>；而<strong>单调收敛定理 MCT、介值定理 IVT、罗尔定理与拉格朗日中值定理 MVT 属 2018–26 历年 J1RAC/J1RA 真题拓展补充</strong>（现行讲义 pp. 38, 72, 83, 100 已明确说明本轮课程不讲，做往届真题引用 MVT 时须同时写明闭区间 $[a, b]$ 连续与开区间 $(a, b)$ 可导）。若定义域是不连通的并集（如 $[0, 1] \cup [2, 3]$ 或 $\mathbb{R}\setminus\{0\}$），导数符号与原函数差常数唯一性仅在每个连通子区间内部有效（故 $1/x$ 在 $(-\infty,0)\cup(0,\infty)$ 上的原函数两侧常数 $C_+, C_-$ 彼此独立！）。在半无界区间 $[-5, +\infty)$ 上求全局最小值时，唯一局部极小值点<strong>未必是全局最小值点</strong>，必须同时检验左端点 $f(-5)$ 与 $x \to +\infty$ 趋势（2025–26 Q2(d) 典型考题）。</li>
        </ul>
      </li>
      <li><strong>要点六 —— 泰勒误差界、达布上下和、FTC 与反常积分/原函数规范（Week 3–4 核心 &amp; 2018–26 积分反馈）：</strong>
        <ul>
          <li><strong>有限阶泰勒多项式与大 $O$ 局部误差语言（Ch 7，Week 3 Seminar 1）：</strong>$n$ 阶泰勒多项式 $T_n[f; a](x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k$ 是关于 $(x - a)$ 幂次的<strong>有限项多项式</strong>（$a \neq 0$ 时切勿误写成 $x^k$，也不可与无穷泰勒级数混为一谈，Remark 7.2）。用拉格朗日余项推论 7.10 给误差上界 $\frac{M}{(n+1)!}|x-a|^{n+1}$ 时，必须显式指明对介点 $\xi$ 定界的闭区间及导数上界 $M$ 的由来。全书只定义<strong>大 $O$ 记号</strong>（Def. 7.16：$0 < |h| < \delta \implies |r(h)| \le C|h|^p$），切记 $r(h) = O(h^p)$ 并不要求 $r(h)/h^p$ 极限存在（反例 $h^2\sin(1/h)$）。</li>
          <li><strong>达布上下和必须写 $\inf / \sup$，严禁偷用原函数替代定义法（Ch 8，2018–25 考官反馈）：</strong>闭子区间 $[x_{i-1}, x_i]$ 上的 $m_i = \inf f,\ M_i = \sup f$ 不可写成 $\min / \max$（有界不连续函数未必取到最值，2021–22 Q3 考官专门扣分）！凡要求“由黎曼积分定义求值”，直接找原函数代牛顿–莱布尼茨公式得 $0$ 分。牢记 $|f|$ 可积推不出 $f$ 可积（反例 $2\cdot 1_{\mathbb{Q}} - 1$，2023–24 Q4(b)）。</li>
          <li><strong>FTC 连续性前提与反常积分先写极限铁律（Ch 9，Week 3 Seminar 2）：</strong>FTC 第一部分 $F'(x) = f(x)$ 依赖被积函数在 $x$ 处连续——跳跃间断会产生不可导尖点（$\operatorname{sgn} \mapsto |x|$，Ex. 9.6），而单点脉冲虽使累积函数可导却导致 $F'(0) \neq f(0)$（Ex. 9.7）。一切反常积分必须<strong>先写出定义极限</strong>（$\lim_{R\to\infty}\int_a^R$ 或 $\lim_{\varepsilon\to 0^+}\int_{a+\varepsilon}^b$），严禁写成 $[-e^{-x}]_0^\infty$，严禁跨越内部极点直接代原函数（如 $\int_0^2 \frac{1}{x-1}\,dx$ 发散），严禁用对称极限 $\lim_{R\to\infty}\int_{-R}^R$ 抵消发散的奇函数（如 $\int_{-\infty}^\infty x^3\,dx$ 发散）。熟记对偶幂阈值：$\int_1^\infty x^{-p}\,dx$ 收敛 $\iff p > 1$，而 $\int_0^1 x^{-p}\,dx$ 收敛 $\iff p < 1$。</li>
          <li><strong>不定积分 $+C$、定积分换元变限与双曲对数原函数约定（Ch 10–12，Wk 4 Sem 1–2）：</strong>不定积分切勿漏写 $+C$（2021–25 考官连年提醒扣分）；换元 $u = g(x)$ 前先识别内层函数、导数因子与缺失常数，定积分必须同步变换上下限且严禁混用 $x$ 与 $u$（带号微分 $du = g'(x)\,dx$，定理 10.2 不要求 $g$ 单射），不定积分回代为 $x$ 后以求导验算。分部积分须显式记录 $u, u', v', v$、说明剩余积分更简单、定积分写出两端点代入，反常分部积分务必先在有限区间 $[a, R]$ 上截断再取极限。部分分式分解须先声明原函数定义域，并通过通分还原（recombination）验算。计算前先分类定法并说明第一步：三角换元 $x = \sin t$ 须核验 L22 主分支正号条件，固定开区间分支 $t \in (-\pi/2, \pi/2)$ 以保证 $\sqrt{1-\sin^2 t} = \cos t > 0$；全书不引入反双曲记号 $\operatorname{arsinh}$，统一写作 $\int \frac{1}{\sqrt{1+x^2}}\,dx = \log\bigl(x + \sqrt{1+x^2}\bigr) + C$（式 11.3）；运用奇偶对称前必须先核查连续性与定义域前提，牢记并守住 $1/x$ 跨越原点发散警示。</li>
        </ul>
      </li>
    </ul>`
  },

  /* Intro shown above the "lecture exercises" tab of every chapter */
  lectureExercisesIntro:
    "《J1MFC 完整版 Lecture Notes》各章重点节末均设有核心训练题（涵盖第 1–12 章全部课后习题：Exercises 1.6–1.39、2.8–2.26、3.9–3.40、4.29–4.33、5.16–5.28、6.14/6.20、7.7–7.20、8.9/8.16、9.8–9.19、10.6–10.25、11.5–11.15、12.3–12.9，以及选学 Ch 13–14 配套变式训练），且官方 Week 1–4 共 8 份 Seminar 研讨单直接围绕这些习题展开！讲义原文未附解答，以下提供全部讲义习题 100% 不漏小问的中英双语完整推导与易错点剖析。",

  /* Raw source materials (for reference only; not loaded by the site) */
  sources: []
});

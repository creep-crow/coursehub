/* ============================================================================
 * Course manifest — J1SAS Sequences and Series (数列与级数)
 *
 * Loaded eagerly for the course-selection home page; heavy chapter, past-exam,
 * interactive laboratory, and knowledge-graph modules live in `scripts`.
 * ========================================================================== */
CourseHub.defineCourse({
  id: "sas",
  schemaVersion: 1,
  status: "active",

  meta: {
    code: "J1SAS",
    icon: "∞",
    titleZh: "数列与级数",
    titleEn: "Sequences and Series",
    descZh: "数学分析核心课：完整覆盖课程讲义全部 4 章（集合与有序域、实数完备性、数列极限与夹逼、单调收敛/自然常数 e/Stolz/子列/Bolzano–Weierstrass/Cauchy 准则与上下极限、无穷级数与重排/柯西乘积、收敛判别法、幂级数与 Cauchy–Hadamard/泰勒展开），融入第 1 讲课件与 Seminar 1 证明漏洞诊断、2023–2026 三年真题原卷与官方考官反馈及 6 章交互数学实验室。",
    descEn: "Core real-analysis module: complete coverage of the 4-chapter Lecture Notes (foundations & completeness, sequences & limits, MCT/e/Stolz/subsequences/Cauchy/limsup-liminf, infinite series & rearrangements/Cauchy product, convergence tests, power series & Cauchy-Hadamard/Taylor series), integrated with Lecture 1 & Seminar 1 proof-gap workshop, 2023-2026 past papers with official examiner feedback, and 6 interactive labs.",
    institution: "",
    lecturer: "",
    term: "2024–2026",
    tags: ["Real Analysis", "No Calculator", "Past Exams 23–26", "Bilingual"]
  },

  /* Header branding while this course is open */
  brand: {
    badge: "∞",
    titleZh: "数列与级数中英双语学习站 · J1SAS Hub",
    subtitle: "Sequences and Series (J1SAS) — Lecture Notes, Seminar 1 & Past Exams (2023–26)"
  },

  searchPlaceholder: "搜索定义 / 定理 / 判别法 / 历年真题 / 考官反馈 (e.g. Stolz, Cauchy-Hadamard, limsup, 2025)...",

  /* Sidebar chapter entries — `key` MUST be first property */
  chapters: [
    { key: "ch1", icon: "01", navZh: "第 1 章：集合、序结构与实数完备性", navEn: "Ch 1: Foundations & Completeness (Notes 1.1–1.4)", shortLabel: "Ch 1" },
    { key: "ch2", icon: "02", navZh: "第 2 章：数列极限、运算律与夹逼定理", navEn: "Ch 2: Sequence Limits & Squeeze (Notes 2.1–2.5)", shortLabel: "Ch 2" },
    { key: "ch3", icon: "03", navZh: "第 3 章：单调收敛、Stolz、Cauchy 与上下极限", navEn: "Ch 3: MCT, e, Stolz, Cauchy & limsup (Notes 2.6–2.12)", shortLabel: "Ch 3" },
    { key: "ch4", icon: "04", navZh: "第 4 章：无穷级数、绝对收敛、重排与柯西乘积", navEn: "Ch 4: Series, Rearrangement & Product (Notes 3.1–3.5)", shortLabel: "Ch 4" },
    { key: "ch5", icon: "05", navZh: "第 5 章：级数敛散性判别法精讲与综合策略", navEn: "Ch 5: Convergence Tests & Strategy (Notes 3.6)", shortLabel: "Ch 5" },
    { key: "ch6", icon: "06", navZh: "第 6 章：幂级数、Cauchy–Hadamard 与泰勒展开", navEn: "Ch 6: Power Series & Taylor Series (Notes 4.1–4.7)", shortLabel: "Ch 6" }
  ],

  /* Content scripts, relative to this folder, loaded in order when the course opens */
  scripts: [
    "chapters/ch1_foundations.js",
    "chapters/ch2_sequences_basics.js",
    "chapters/ch3_sequences_advanced.js",
    "chapters/ch4_series_foundations.js",
    "chapters/ch5_series_tests.js",
    "chapters/ch6_power_series.js",
    "graph.js",
    "past_exams.js",
    "labs.js",
    "misconceptions.js",
    "exam_blueprint.js"
  ],

  /* Navigation label overrides */
  nav: {
    pastExamsZh: "历年真题与考官反馈 (2023–2026)",
    pastExamsEn: "Past Exams & Examiner Feedback (2023–2026)",
    labsZh: "六大交互分析实验室汇总",
    labsEn: "Interactive Analysis Labs",
    chaptersGroup: "讲义章节精讲 · Lecture Notes (Ch 1–6)"
  },

  /* Course overview page */
  overview: {
    tags: ["Real Analysis · Sequences & Series", "Past Exams 2023–2026", "Bilingual Notes & Labs"],
    weightTag: "90 min · 50 Marks (25+25) · No Calculator · No Formula Sheet",
    title: "Sequences and Series · 数列与级数中英双语精讲站",
    conventionsZh:
      "本课程自然数从 $1$ 开始：$\\mathbb{N} := \\{1, 2, 3, \\dots\\}$（不含 $0$，含 $0$ 显式写作 $\\mathbb{N} \\cup \\{0\\}$）。真子集记为 $A \\subset B$，子集记为 $A \\subseteq B$。自然对数统一记为 $\\ln$，下取整函数在讲义中记为 $[x]$（等价于 $\\lfloor x \\rfloor$）。第 2.1–2.11 节中“收敛”严格指有限实极限 $l \\in \\mathbb{R}$，发散至 $\\pm\\infty$ 仍属发散；自第 2.12 节起“$\\lim a_n$ 存在”放宽至扩充实数系 $[-\\infty, \\infty]$。一般级数自 $n=1$ 起（Cauchy 乘积为 $\\sum_{n=2}^\\infty \\sum_{k=1}^{n-1} a_k b_{n-k}$），幂级数自 $n=0$ 起（$\\sum_{n=0}^\\infty a_n(x-c)^n$）。考试时长 90 分钟、总分 50 分（Q1 数列 25 分 + Q2 级数 25 分），禁用计算器且不附公式表。泰勒级数余项收敛判定（$r_n(x)\\to 0$）依讲义第 46 页明确超出本课程范围。",
    intro:
      "严格对照《Sequences and Series》课程讲义全部 4 章（含 26 条定义、42 条定理、6 条引理、3 条推论、54 道例题与 15 处留白推导），结合第 1 讲课件与 Seminar 1 证明漏洞诊断（4 组经典“挑刺修补”实例），并逐字收录 2023–24、2024–25、2025–26 三届 J1SAS 数学专业期末真题与官方考官评卷反馈。按知识脉络拆分为 6 个循序渐进的章节，配套 6 个交互可视化实验室与完整概念依赖图谱。",
    habitsTitle: "J1SAS 三年真题命题规律与官方考官反馈避坑总表（2023–2026 Examiner Habits & Pitfalls）",
    habitsEn: String.raw`<ul>
      <li><strong>Habit 1 — Exam Architecture &amp; Conventions (90 min, 50 Marks, No Calculator, No Formula Sheet):</strong> Every paper has 2 equally weighted questions (25 + 25 marks; since 2024–25, Q1 is exclusively <em>Sequences</em> and Q2 is exclusively <em>Series &amp; Power Series</em>). Note course conventions: $\mathbb{N} = \{1, 2, 3, \dots\}$ excludes $0$, natural log is written $\ln$, floor is $[x]$, and verifying whether a Taylor series converges to $f(x)$ via the remainder $r_m(x)$ is explicitly beyond module scope (Notes p. 46).</li>
      <li><strong>Habit 2 — Verbatim Core Definitions Every Single Year (Q1a &amp; Q2a):</strong> The $\varepsilon$-$N$ definition of sequence convergence appears as Q1(a) in <em>every</em> paper (2023–26), and series convergence (convergence of the sequence of partial sums) appeared in 2024–25 Q2(a). Examiner feedback repeatedly warns against swapping quantifiers ($\exists N\,\forall \varepsilon$ instead of $\forall \varepsilon > 0\,\exists N \in \mathbb{N}$).</li>
      <li><strong>Habit 3 — Rigorous Proofs vs. Hand-Waving &amp; Citing What Must Be Proved:</strong> Never cite the Monotone Convergence Theorem when asked to prove it (2023–24 Q2f); never write loose growth claims like "$n!$ grows much faster than $1000^n$" instead of applying the ratio/root test (2024–25 Q2e); and in multi-part MCT problems (2025–26 Q1f), prove all three components explicitly (monotonicity, boundedness/existence of limit, and exact limit value).</li>
      <li><strong>Habit 4 — Standard Toolkit Frequently Forgotten Under Exam Pressure:</strong> Keep these exam-critical tools sharp: $(1 + 1/n)^n \to e$ (2023–24 Q1c(ii), 2025–26 Q1c), $n^{1/n} \to 1$ for the null test (2024–25 Q2d), geometric sum $\sum_{i=0}^\infty r^i = \frac{1}{1-r}$ for $|r|<1$ (2024–25 Q2b, 2025–26 Q2a — note whether the question asks for the <em>value</em>), Stolz–Cesàro theorem (2023–24 Q2c, 2025–26 Q1e), Cauchy condensation / integral test (2025–26 Q2c), Cauchy product definition (2024–25 Q2g), and summation by parts (2025–26 Q2g).</li>
      <li><strong>Habit 5 — Subtle Edge Cases &amp; Classic Fallacies:</strong> Quotient rule fails if denominator limit $a = 0$ (2023–24 Q2a); Cauchy–Hadamard requires $\limsup_{n\to\infty}|a_n|^{1/n}$ when $\lim |a_n|^{1/n}$ does not exist (2024–25 Q2h); $|a_{n+1}-a_n|\to 0$ does <em>not</em> imply Cauchy (2023–24 Q2e); two sub-series having unequal sums does <em>not</em> prove a series diverges (counterexample $a_n = (1/2)^n$, 2025–26 Q2b); and do not assume continuity of $e^x$ when the question explicitly forbids it (2023–24 Q2b).</li>
    </ul>`,
    habitsZh: String.raw`<ul>
      <li><strong>规律一 —— 试卷结构与基本约定（90 分钟 · 50 分 · 禁用计算器与公式表）：</strong>全卷固定 2 道大题各占 25 分（自 2024–25 起稳定为 Q1 纯数列 25 分 + Q2 纯级数与幂级数 25 分）。牢记本课符号约定：$\mathbb{N}=\{1,2,3,\dots\}$ 不含 $0$，自然对数写 $\ln$，下取整写 $[x]$；泰勒余项收敛性分析（判断 $f(x)$ 何时等于其泰勒级数）依讲义第 46 页明确超出本课程范围。</li>
      <li><strong>规律二 —— 核心定义每年必考且年年有人丢分（Q1a 与 Q2a）：</strong>数列收敛的 $\varepsilon$–$N$ 定义在 2023–26 连续三年稳居 Q1(a)（2–3 分），级数收敛定义（部分和数列收敛）也在 2024–25 Q2(a) 独立考查。考官特别指出高频失误：把量词顺序 $\forall \varepsilon > 0\,\exists N \in \mathbb{N}$ 错写为 $\exists N\,\forall \varepsilon$。</li>
      <li><strong>规律三 —— 严谨推导 vs 口头直觉，切忌“循环引用”与“漏步骤”：</strong>题目要求<strong>证明</strong>单调收敛定理时，直接引用 MCT 零分（2023–24 Q2f）；判断 $\sum 1000^n/n!$ 收敛时只写“$n!$ 比 $1000^n$ 增长快得多”过于松散不给分，必须写明比值/根值判别法（2024–25 Q2e）；递推/不等式数列大题（2024–25 Q1f、2025–26 Q1f）务必写全三步：单调性、有界性与极限存在（MCT）、求极限值。</li>
      <li><strong>规律四 —— 考场最容易遗忘的七大标准工具：</strong>极限 $(1+1/n)^n \to e$（2023–24 Q1c(ii)、2025–26 Q1c）；$n^{1/n}\to 1$ 配合项趋零判别法（2024–25 Q2d）；等比级数求和公式 $\sum_{i=0}^\infty r^i = \frac{1}{1-r}$ 及看清题目问“求和”还是“判敛”（2024–25 Q2b、2025–26 Q2a）；Stolz 定理（2023–24 Q2c、2025–26 Q1e）；柯西凝聚判别法或积分判别法（2025–26 Q2c）；柯西乘积定义（2024–25 Q2g）；阿贝尔分部求和恒等式（2025–26 Q2g）。</li>
      <li><strong>规律五 —— 高频边界陷阱与经典逻辑谬误：</strong>商的极限要求分母极限非零，必须区分 $a=0$ 与 $a>0$（2023–24 Q2a）；当 $|a_n|^{1/n}$ 极限不存在时必须用 Cauchy–Hadamard 上极限 $\limsup$（2024–25 Q2h）；相邻项差 $|a_{n+1}-a_n|\to 0$ 不能推出柯西列（2023–24 Q2e）；两个子级数之和不等不能推出原级数发散（反例 $a_n=(1/2)^n$，2025–26 Q2b）；题目禁止假设 $e^x$ 连续性时须先证 $x_n\to 0 \Rightarrow e^{x_n}\to 1$（2023–24 Q2b）。</li>
    </ul>`,
    highlights: [
      { zh: "讲义全覆盖：26 定义 · 42 定理 · 6 引理 · 3 推论 · 54 例题 · 15 处留白推导", en: "Full Notes Coverage: 26 Defs, 42 Thms, 6 Lemmas, 3 Cors, 54 Examples & 15 Unworked Proofs" },
      { zh: "真题全收录：2023–24 / 2024–25 / 2025–26 三届原卷（150 分）+ 官方考官反馈", en: "Past Papers: 2023–26 Complete Math Papers (150 Marks) + Official Examiner Feedback" },
      { zh: "Seminar 1 专题：4 组“证明漏洞诊断与修复”实战（实数完备性与阿基米德性质）", en: "Seminar 1 Workshop: 4 Proof-Gap Diagnostics & Fixes on Real-Number Completeness" }
    ]
  },

  /* Intro shown above the "lecture exercises" tab of every chapter */
  lectureExercisesIntro:
    "《Sequences and Series》课程讲义在多处标注 <em>left as an exercise</em>、<em>(Why?)</em> 或省略对称情形推导，同时 Seminar 1 专门围绕 4 组经典“有漏洞的证明”进行逐行诊断与修复。以下按章补齐全部留白推导、Seminar 研讨题与真题直通训练。",

  /* Raw source materials (verified repo-relative paths) */
  sources: []
});

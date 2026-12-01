/* ============================================================================
 * Course manifest — J1AC Set Theory, Complex Numbers & Integers
 *
 * This file is loaded eagerly (for the course-selection home page), so keep it
 * small: metadata, navigation, overview text and the list of content scripts.
 * Heavy content lives in the files listed under `scripts` (loaded lazily).
 * ========================================================================== */
CourseHub.defineCourse({
  id: "j1ac",
  schemaVersion: 1,
  status: "active", // "active" | "draft" (draft courses show a badge on the home page)

  meta: {
    code: "J1AC",
    icon: "∑",
    titleZh: "集合论、复数与整数",
    titleEn: "Set Theory, Complex Numbers & Integers",
    descZh: "数学基础核心课：集合与符号、数学归纳法、复数、素数、整数与裴蜀定理、模运算（含选学 RSA）。融合 2017–2026 九年真题原卷与官方考官评分反馈。",
    descEn: "Sets, induction, complex numbers, primes, Bézout & modular arithmetic (plus optional RSA) — with 2017–2026 past papers & official examiner feedback.",
    institution: "",
    lecturer: "",
    term: "2026–2027",
    tags: ["Mathematics", "No Calculator", "Bilingual"]
  },

  /* Header branding while this course is open */
  brand: {
    badge: "∑",
    titleZh: "集合论、复数与整数学习站 · J1AC Math Hub",
    subtitle: "Set Theory, Complex Numbers, and Integers (2026–27 Notes) & Past Exams (2017–26)"
  },

  searchPlaceholder: "搜索定理 / 真题 / 概念 (e.g. Bézout, CRT, 2025)...",

  /* Sidebar chapter entries — `key` must match CourseHub.data("j1ac").<key> */
  chapters: [
    { key: "ch1", icon: "01", navZh: "第 1 章：集合与数学符号", navEn: "Ch 1: Sets and Notation" },
    { key: "ch2", icon: "02", navZh: "第 2 章：数学归纳法", navEn: "Ch 2: Mathematical Induction" },
    { key: "ch3", icon: "03", navZh: "第 3 章：复数与多项式", navEn: "Ch 3: Complex Numbers" },
    { key: "ch4", icon: "04", navZh: "第 4 章：素数理论与分布", navEn: "Ch 4: Prime Numbers" },
    { key: "ch5", icon: "05", navZh: "第 5 章：整数与唯一分解", navEn: "Ch 5: Integers & Bézout" },
    { key: "ch6", icon: "06", navZh: "第 6 章：模算术与密码学", navEn: "Ch 6: Modular Arithmetic & RSA" }
  ],

  /* Content scripts, relative to this folder, loaded in order when the course opens */
  scripts: [
    "chapters/ch1_sets.js",
    "chapters/ch2_induction.js",
    "chapters/ch3_complex.js",
    "chapters/ch4_primes.js",
    "chapters/ch5_integers.js",
    "chapters/ch6_modular.js",
    "graph.js",
    "past_exams.js",
    "labs.js",
    "misconceptions.js",
    "exam_blueprint.js"
  ],

  /* Optional label overrides for the built-in navigation items */
  nav: {
    pastExamsZh: "历年真题与考官反馈 (2017–2026)",
    pastExamsEn: "Past Exams & Examiner Feedback (2017–2026)",
    labsZh: "六大交互数学实验室汇总",
    labsEn: "Interactive Math Sandbox",
    chaptersGroup: "讲义章节精讲 · Lecture Notes (Ch 1–6)"
  },

  /* Course overview page */
  overview: {
    tags: ["Core Mathematics (2026–2027)", "Bilingual Notes & Past Exams"],
    weightTag: "No Calculator · 九年真题与考官反馈全收录 (2017–2026)",
    title: "Set Theory, Complex Numbers, and Integers · 数学中英双语全能学习站",
    conventionsZh:
      "本课程自然数从 $1$ 开始：$\\mathbb{N}=\\{1,2,3,\\dots\\}$，含 $0$ 记作 $\\mathbb{N}_0=\\{0,1,2,\\dots\\}$。考试禁用计算器（No Calculator）。第 6.9 节 RSA 依 Remark 6.33 为选学不考。",
    intro:
      "严格对照 2026–2027 最新版《Lecture Notes》第 1–6 章（其中第 3 章复数为 2026–27 新增大纲章节，第 6.9 节 RSA 密码体制依讲义 Remark 6.33 标注为选学不考），完整汇编 2017–2026 共九届 J1AC 历年期末原卷与官方考官评卷反馈（Examiner Feedback，含 2019–20 开卷逐题评析与旧版大纲群论/组合/图论题目标注），提供讲义留白证明解析、高频扣分避坑指南与新大纲专项改编练习。",
    habitsTitle: "九年真题命题规律与考官评卷反馈避坑总表（2017–2026 Examiner's Habits & Pitfall Checklist）",
    habitsEn: String.raw`<ul>
      <li><strong>Habit 1: Strictly "No Calculator" Mental Arithmetic Tricks:</strong> Every closed-book exam forbids calculators! Questions like $5^{2022} \bmod 11$ (2025–26 Q1a), $97^{2025} \bmod 10$ (2025–26 Q2a), $\text{hcf}(751, 502)$ (2025–26 Q1c), $\binom{1001}{999}$ (2025–26 Q3a), $5^n \equiv 1 \pmod{14}$ (2017–18 Q2c, $n=6$), or $(1-i)^{2026}$ (Ch 3 polar form) test <em>Fermat's Little Theorem</em> (<strong>prime moduli only!</strong>), <em>negative remainders ($a \equiv -1$)</em>, <em>Euclidean algorithm</em>, and <em>De Moivre's Theorem</em>—never brute-force expansion!</li>
      <li><strong>Habit 2: "True or False — Justify if True, Give Counterexample if False":</strong> Worth 8–16 marks in recent exams (2023–2026)! Examiners drop one hypothesis from a theorem (e.g., dropping "$a,b$ coprime" in "$ab$ is a square $\implies a,b$ are squares", 2025–26 Q1b(ii)) or reverse an implication (e.g., "$n$ prime $\implies 2^n-1$ prime", where $n=11 \implies 2047 = 23\times 89$ fails, 2025–26 Q1b(iii)). Examiner feedback stresses: a valid counterexample needs <strong>specific concrete numbers</strong> and verification of both hypothesis and negated conclusion!</li>
      <li><strong>Habit 3: Verbatim Definitions, Theorem Hypotheses &amp; Bookwork Proofs:</strong> Papers regularly ask to state <em>Bézout's Lemma</em> (2024–25 Q1a, 2022–23 Q3a, 2017–18 Q6a), prove <em>Fermat's Little Theorem</em> (2021–22 Q3a [7]), prove Lemma 6.18b ($\text{hcf}(a,c)=1 \land \text{hcf}(b,c)=1 \implies \text{hcf}(ab,c)=1$, 2022–23 Q1a [5]), or prove $\mathbb{Q}$ is countable (2021–22 Q2a, 2025–26 Q3c). Missing quantifiers, domain restrictions ($a,b \in \mathbb{Z}$ not both $0$; $p \nmid a$), or claiming Bézout coefficients are unique loses easy marks.</li>
      <li><strong>Habit 4: 2026–27 Syllabus Alignment &amp; 6-Chapter Examiner Feedback Pitfall Checklist:</strong>
        <ul>
          <li><strong>Ch 1 (Sets &amp; Quantifiers):</strong> Never swap Cartesian products with set difference: $(A \times C) \setminus (B \times D) = ((A \setminus B) \times C) \cup (A \times (C \setminus D))$ with $|(A \times C) \setminus (B \times D)| = |A||C| - |A \cap B||C \cap D|$ (2017–18 Q5, 2019–20 Q6). Remember $\forall x, y, z$ does <strong>not</strong> require $x, y, z$ to be distinct (2021–22 Q2d)!</li>
          <li><strong>Ch 2 (Induction &amp; Binomials):</strong> When proving $\exists a_n, b_n \in \mathbb{Z}$ by induction (e.g., $a_n F_{3(n+1)} + b_n F_{3n} = 2$, 2017–18 Q6d), explicitly write the witness update $a_{n+1} = b_n,\; b_{n+1} = a_n - 4b_n$. Use $(1+x)^n$ or $(4+2)^{2n}$ directly for binomial sums rather than induction (2021–22 Q2c).</li>
          <li><strong>Ch 3 (Complex Numbers — New in 2026–27):</strong> Always adjust $\operatorname{Arg}(z) \in (-\pi, \pi]$ for Quadrants II/III ($\arctan(y/x) \pm \pi$), check $w \neq 1$ before inverting $w = \frac{z+1}{z-1}$, and pair conjugate roots $(z - \alpha)(z - \bar{\alpha})$ over $\mathbb{R}[z]$.</li>
          <li><strong>Ch 4 (Primes):</strong> Test primes up to $\lfloor\sqrt{n}\rfloor$ including $11, 13, 17$ ($221 = 13 \times 17$ and $2^{11}-1 = 23 \times 89$ are composite! 2025–26 Q1b), prove prime triplets $p, p+2, p+4$ modulo $3$ (2024–25 Q1d), and factor $n^4 + 4 = (n^2-2n+2)(n^2+2n+2)$ rather than testing small $n$.</li>
          <li><strong>Ch 5 (Integers &amp; Bézout):</strong> Note the converse of Bézout is only valid for $\operatorname{hcf} = 1$: $ax + by = h \not\implies h = \operatorname{hcf}(x,y)$ when $h > 1$ (2017–18 Q6b)! Always substitute Bézout coefficients $(r, s)$ back to verify the units digit (2024–25 Q1c, 2021–22 Q1b).</li>
          <li><strong>Ch 6 (Modular Arithmetic &amp; Optional Sec 6.9 RSA):</strong> When dividing $ax \equiv b \pmod n$ by $h = \operatorname{hcf}(a, n)$, divide the modulus $n$ by $h$ too and list all $h$ lifted solutions modulo $n$ (Lemma 6.14, 2022–23 Q1b, 2018–19 Q1a); cite CRT and write the full congruence class $\pmod M$ (2025–26 Q2d, 2018–19 Q1a); never apply FLT when the modulus is composite ($14$ in 2017–18 Q2c). Note Section 6.9 RSA is marked <em>Optional / Not Assessed</em> in 2026–27 Lecture Notes p. 80 Remark 6.33.</li>
        </ul>
      </li>
    </ul>`,
    habitsZh: String.raw`<ul>
      <li><strong>规律一：全程禁用计算器（No Calculator）的巧算套路：</strong>所有大指数或大数题（如 2025–26 Q1a $5^{2022} \bmod 11$、Q2a $97^{2025}$ 的个位数、Q1c $\text{hcf}(751,502)$、2017–18 Q2c $5^n \equiv 1 \pmod{14}$ 的最小正整数 $n=6$，以及第 3 章复数高次幂 $(1-i)^{2026}$）绝不是考死算，而是考察<strong>费马小定理降幂（仅限素数模！）</strong>、<strong>负余数技巧（如 $7^2 \equiv -1 \bmod 10$，$5^3 \equiv -1 \bmod 14$）</strong>、<strong>辗转相除法</strong>与<strong>复数极坐标/棣莫弗定理</strong>。</li>
      <li><strong>规律二：高频必考“判断正误 + 证明或举反例（True/False + Counterexample）”：</strong>近三年真题（如 2025–26 Q1b, Q2c）分值高达 16 分！出题人常<strong>删去定理的一个前提条件</strong>（如 2025–26 Q1b(ii) 删去定理 5.28 的“$a,b$ 互素”，反例 $a=2,b=8$）或<strong>颠倒原命题与逆命题</strong>（如 2025–26 Q1b(iii)“$n$ 为素数 $\implies 2^n-1$ 为素数”，必背反例 $n=11, 2^{11}-1=2047=23\times 89$）。考官反馈反复强调：举反例必须给出<strong>具体数值</strong>并验证前提成立而结论不成立！</li>
      <li><strong>规律三：定义定理精准默写与讲义留白习题原题重现：</strong>历年多次要求完整默写 <strong>Bézout's Lemma</strong>（2024–25 Q1a、2022–23 Q3a、2017–18 Q6a，漏写“整数 $\mathbb{Z}$”、“不全为零”或误称系数唯一均会扣分）、完整证明 <strong>Fermat's Little Theorem</strong>（2021–22 Q3a [7]）或证明 $\mathbb{Q}$ 可数（2021–22 Q2a、2025–26 Q3c）。讲义留作 <em>Left as an exercise</em> 的 Lemma 6.18b 更直接作为 2022–23 Q1a [5] 原题出现！</li>
      <li><strong>规律四：2026–27 新考纲对标与六章官方考官反馈避坑总表（2017–2026）：</strong>
        <ul>
          <li><strong>第 1 章（集合与量词）：</strong>笛卡尔积不可与差集直接交换：$(A \times C) \setminus (B \times D) = ((A \setminus B) \times C) \cup (A \times (C \setminus D))$，基数公式为 $|A||C| - |A \cap B||C \cap D|$（2017–18 Q5、2019–20 Q6）；全称量词 $\forall x, y, z$ <strong>不代表变量互不相同</strong>（2021–22 Q2d 全场覆没点）；否定全称量词 $\neg\forall x$ 须变为 $\exists x$（区分“非自反”与“反自反”，2019–20 Q7）。</li>
          <li><strong>第 2 章（归纳法与二项式）：</strong>归纳证明存在整数系数（如 $a_n F_{3(n+1)} + b_n F_{3n} = 2$，2017–18 Q6d）时，<strong>必须显式写出新旧系数递推式</strong> $a_{n+1} = b_n,\; b_{n+1} = a_n - 4b_n$；二项式求和（如 $36^n = \sum \binom{2n}{k} 2^{4n-k}$，2021–22 Q2c）优先用二项式定理配凑 $(4+2)^{2n}$，切勿盲目硬套归纳法。</li>
          <li><strong>第 3 章（复数与多项式 · 2026–27 新增核心章）：</strong>求主辐角 $\operatorname{Arg}(z) \in (-\pi, \pi]$ 遇到二、三象限 ($x < 0$) 必须加减 $\pi$；换元 $w = \frac{z+1}{z-1}$ 求解复方程时必须检验 $w \neq 1$；实系数多项式虚根成对出现 $(z-\alpha)(z-\bar{\alpha})$。</li>
          <li><strong>第 4 章（素数）：</strong>素数试除须检至 $\lfloor\sqrt{n}\rfloor$（切记 $221 = 13 \times 17$ 与 $2^{11}-1 = 2047 = 23 \times 89$ 均为合数！2025–26 Q1b）；三生素数 $p, p+2, p+4$ 唯一性须按模 $3$ 余数分类（2024–25 Q1d）；证明 $n^4 + 4$ ($n \ge 2$) 为合数须用添项因式分解 $(n^2-2n+2)(n^2+2n+2)$ 并证明两因子均 $>1$。</li>
          <li><strong>第 5 章（整数与裴蜀定理）：</strong><strong>严禁滥用裴蜀定理的错误逆命题</strong>——当 $h > 1$ 时，$ax + by = h$ <strong>不能</strong>推出 $\operatorname{hcf}(x,y) = h$（2017–18 Q6b 考官头号警告，唯当 $h=1$ 时成立）；求完扩展欧几里得系数务必代回原式验算个位数（2024–25 Q1c、2021–22 Q1b）。</li>
          <li><strong>第 6 章（模算术与选学 Sec 6.9 RSA）：</strong>解线性同余 $ax \equiv b \pmod n$ 除以 $h = \operatorname{hcf}(a,n)$ 时，<strong>模数 $n$ 必须同步除以 $h$</strong>，并还原出模 $n$ 的全部 $h$ 个解（引理 6.14、2022–23 Q1b、2018–19 Q1a）；用 CRT 解同余方程组必须点明 CRT 并写出模 $M$ 的完整同余类（2025–26 Q2d、2018–19 Q1a）；合数模（如模 $14$，2017–18 Q2c）严禁套用费马小定理！注意第 6.9 节 RSA 在 2026–27 讲义第 80 页 Remark 6.33 中已标注为<strong>选学不考（Optional / Not Assessed）</strong>。</li>
        </ul>
      </li>
    </ul>`
  },

  /* Intro shown above the "lecture exercises" tab of every chapter */
  lectureExercisesIntro:
    "本课程《Lecture Notes》中大量例题（以 $\\lrcorner$ 结尾）和定理证明（标有 <em>Left as an exercise</em>）未给出解答，而往年期末真题曾多次直接从这些留白习题中抽取原题！以下提供所收录题目的中英双语详细推导与拓展。",

  /* Migrate progress saved by the old single-course version */
  storage: { legacyMasteredKey: "legacy_math_mastered" },

  /* Raw source materials (for reference only; not loaded by the site) */
  sources: []
});

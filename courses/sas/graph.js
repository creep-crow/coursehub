/* ============================================================================
 * J1SAS Course Dependency Graph — verified premise-to-conclusion hyperedges
 *
 * Conventions:
 *   - Natural numbers start at 1: N = {1, 2, 3, ...} (include 0 as N U {0}).
 *   - Node IDs match CourseHub concept cards:
 *       sas:<chapterKey>:<CourseHub.fingerprint(type + "|" + labelEn)>
 *   - Node labels (labelZh / labelEn) are copied verbatim from ch1..ch6.
 *   - Nodes store NO learner state (no held / edge / repair / visited / mastery / status).
 *   - Every directed hyperedge { premises, conclusion, ref } reflects an explicit
 *     logical dependency verified in chapter proofs, lecture notes (J1SASZhang202425.pdf),
 *     Lecture 1 / Seminar 1, or 2023–26 Past Exams.
 *   - Unproved module results (Thm 29 Riemann, Mertens/Abel, Thm 41 termwise diff,
 *     Sec 4.6 remainder convergence) are marked partial: true with explicit scope.
 * ========================================================================== */
(function () {
  "use strict";

  CourseHub.data("sas").graph = {
    "version": 1,
    "nodes": [
      {
        "id": "sas:ch1:8f638e72",
        "chapter": "ch1",
        "sectionId": "1.1",
        "ref": "Notes Sec 1.1 (Defs 1–2, Rem 1), p. 5",
        "labelZh": "定义 1–2 与注记 1（集合、子集与真子集、集合运算与数系包含链）",
        "labelEn": "Definitions 1–2 & Remark 1 (Sets, Subsets, Operations & Number Hierarchy)"
      },
      {
        "id": "sas:ch1:e96bcce9",
        "chapter": "ch1",
        "sectionId": "1.2",
        "ref": "Notes Sec 1.2 (Defs 3–4, Exs 1–5), pp. 5–6",
        "labelZh": "定义 3–4 与例 1–5（严格全序关系、有序集与三大非序反例）",
        "labelEn": "Definitions 3–4 & Examples 1–5 (Strict Total Order & Non-Order Counterexamples)"
      },
      {
        "id": "sas:ch1:9b4b69ff",
        "chapter": "ch1",
        "sectionId": "1.2",
        "ref": "Notes Sec 1.2 (Defs 5–9, Exs 6–7), pp. 6–7; Lec 1 Slide 5",
        "labelZh": "定义 5–9 与例 6–7（上界/下界、上确界/下确界及其唯一性）",
        "labelEn": "Definitions 5–9 & Examples 6–7 (Upper/Lower Bounds, Supremum, Infimum & Uniqueness)"
      },
      {
        "id": "sas:ch1:01f6cf10",
        "chapter": "ch1",
        "sectionId": "1.2",
        "ref": "Notes Sec 1.2 (Lemma 1, Ex 8), pp. 7–8; Lec 1 Slides 6, 8–9; Sem 1 Proofs 1–2",
        "labelZh": "引理 1 与例 8（根号 2 的无理性与有理数集 Q 不满足上确界性质）",
        "labelEn": "Lemma 1 & Example 8 (Irrationality of sqrt(2) & Q Lacks the l.u.b. Property)"
      },
      {
        "id": "sas:ch1:4960de42",
        "chapter": "ch1",
        "sectionId": "1.2",
        "ref": "Notes Sec 1.2 (Thm 1), p. 8",
        "labelZh": "定理 1（下确界性质）",
        "labelEn": "Theorem 1 (Greatest Lower Bound Property)"
      },
      {
        "id": "sas:ch1:9efc09f4",
        "chapter": "ch1",
        "sectionId": "1.3",
        "ref": "Notes Sec 1.3 (Def 10, Exs 9–10, Rems 2–3), pp. 9–10; Lec 1 Slide 3",
        "labelZh": "定义 10、例 9–10 与注记 2–3（域公理、子域与二元有限域）",
        "labelEn": "Definition 10, Examples 9–10 & Remarks 2–3 (Fields, Subfields & the Two-Element Field)"
      },
      {
        "id": "sas:ch1:150b5dc0",
        "chapter": "ch1",
        "sectionId": "1.3",
        "ref": "Notes Sec 1.3 (Thms 2–4), pp. 10–11",
        "labelZh": "定理 2–4（域公理的基本代数推论）",
        "labelEn": "Theorems 2–4 (Algebraic Consequences of Field Axioms)"
      },
      {
        "id": "sas:ch1:eaeb0312",
        "chapter": "ch1",
        "sectionId": "1.3",
        "ref": "Notes Sec 1.3 (Def 11, Thm 5), p. 11; Lec 1 Slides 4, 7",
        "labelZh": "定义 11 与定理 5（有序域、不等式运算律与复数域 C 为何不能赋序）",
        "labelEn": "Definition 11 & Theorem 5 (Ordered Fields, Sign Rules & Why C Cannot Be Ordered)"
      },
      {
        "id": "sas:ch1:2e272ef3",
        "chapter": "ch1",
        "sectionId": "1.4",
        "ref": "Notes Sec 1.4 (Def 12, Rem 4, Thms 6–7, Ex 11), pp. 12–13; Sem 1 Proofs 3–4",
        "labelZh": "定义 12、注记 4、定理 6–7 与例 11（实数域 R、阿基米德性质与 Q 在 R 中的稠密性）",
        "labelEn": "Definition 12, Remark 4, Theorems 6–7 & Example 11 (Real Field R, Archimedean Property & Denseness of Q)"
      },
      {
        "id": "sas:ch1:3e72d6ea",
        "chapter": "ch1",
        "sectionId": "1.4",
        "ref": "Notes Sec 1.4 (Cor 1, Thms 8–9, Lemma 2, Exs 12–14, Intervals), pp. 12–14",
        "labelZh": "推论 1、定理 8–9、引理 2 与例 12–14（逼近唯一性、n 次方根存在唯一性、有理幂与区间）",
        "labelEn": "Corollary 1, Theorems 8–9, Lemma 2 & Examples 12–14 (Squeeze Uniqueness, nth Roots, Rational Powers & Intervals)"
      },
      {
        "id": "sas:ch1:986c6e84",
        "chapter": "ch1",
        "sectionId": "1.4",
        "ref": "Lec 1 Slide 12 (Modulus & Triangle Inequality); Sem 1 Proofs 1–4; 2024–25 Q1(b)",
        "labelZh": "绝对值、三角不等式与反三角不等式及 Seminar 1 四大证明漏洞清单",
        "labelEn": "Modulus, Triangle & Reverse Triangle Inequalities & Seminar 1 Proof-Gap Checklist"
      },
      {
        "id": "sas:ch2:276029ac",
        "chapter": "ch2",
        "sectionId": "2.1",
        "ref": "Notes Sec 2.1 (Def 13), p. 15; 2023–26 Q1(a)",
        "labelZh": "定义 13（数列与收敛数列的 ε–N 定义，讲义第 15 页）",
        "labelEn": "Definition 13 (Sequence & Convergent Sequence, Notes p. 15)"
      },
      {
        "id": "sas:ch2:181c5090",
        "chapter": "ch2",
        "sectionId": "2.1",
        "ref": "Notes Sec 2.1 (Exs 15–18), pp. 15–16; 2023–24 Q1(b)",
        "labelZh": "例 15–18（直接 ε–N 证明样板与 (-1)^n 的发散反例，讲义第 15–16 页）",
        "labelEn": "Examples 15–18 (Direct ε–N Proofs & Divergence of (-1)^n, Notes pp. 15–16)"
      },
      {
        "id": "sas:ch2:2de060f6",
        "chapter": "ch2",
        "sectionId": "2.2",
        "ref": "Notes Sec 2.2 (Def 14, Ex 19), p. 16; 2023–24 Q1(e), 2024–25 Q1(h)",
        "labelZh": "定义 14 与例 19（发散至 ∞ 或 −∞ 及下界放缩法，讲义第 16 页）",
        "labelEn": "Definition 14 & Example 19 (Divergence to ∞ or -∞, Notes p. 16)"
      },
      {
        "id": "sas:ch2:d142844d",
        "chapter": "ch2",
        "sectionId": "2.3",
        "ref": "Notes Sec 2.3.1 (Thm 10), pp. 16–17",
        "labelZh": "定理 10（数列极限的唯一性，讲义第 16–17 页）",
        "labelEn": "Theorem 10 (Uniqueness of Limits, Notes pp. 16–17)"
      },
      {
        "id": "sas:ch2:fcbcd3a0",
        "chapter": "ch2",
        "sectionId": "2.3",
        "ref": "Notes Sec 2.3.2 (Def 15, Thm 11, Cor 2, Ex 20), pp. 17–18",
        "labelZh": "定义 15、定理 11、推论 2 与例 20（有界性定理、无界必发散及调和部分和发散，讲义第 17–18 页）",
        "labelEn": "Definition 15, Theorem 11, Corollary 2 & Example 20 (Boundedness & Harmonic Divergence, Notes pp. 17–18)"
      },
      {
        "id": "sas:ch2:eda3d01b",
        "chapter": "ch2",
        "sectionId": "2.3",
        "ref": "Notes Sec 2.3.3 (Thm 12, Ex 21), p. 18; 2023–24 Q1(c)(i), 2024–25 Q1(c), 2025–26 Q1(b)",
        "labelZh": "定理 12 与例 21（收敛数列的四则运算法则与最高次幂化简，讲义第 18 页）",
        "labelEn": "Theorem 12 & Example 21 (Algebra of Limits, Notes p. 18)"
      },
      {
        "id": "sas:ch2:88c999a3",
        "chapter": "ch2",
        "sectionId": "2.3",
        "ref": "Notes Sec 2.3.3 (Thm 12(c) hypothesis); 2023–24 Q2(a) & Examiner Feedback",
        "labelZh": "考官高频警示：商法则分母极限为零的陷阱（2023–24 Q2(a)）",
        "labelEn": "Examiner Pitfall: Quotient Rule Denominator-Zero Trap (2023–24 Q2(a))"
      },
      {
        "id": "sas:ch2:a2fa3112",
        "chapter": "ch2",
        "sectionId": "2.4",
        "ref": "Notes Sec 2.4 (Lemma 3, Cor 3), p. 19",
        "labelZh": "引理 3 与推论 3（极限保序性及严格不等号反例，讲义第 19 页）",
        "labelEn": "Lemma 3 & Corollary 3 (Order Preservation of Limits & Strict-Inequality Counterexample, Notes p. 19)"
      },
      {
        "id": "sas:ch2:b9d9f879",
        "chapter": "ch2",
        "sectionId": "2.4",
        "ref": "Notes Sec 2.4 (Thm 13), p. 19",
        "labelZh": "定理 13（夹逼定理 / 三明治定理，讲义第 19 页）",
        "labelEn": "Theorem 13 (Sandwich / Squeeze Theorem, Notes p. 19)"
      },
      {
        "id": "sas:ch2:31748116",
        "chapter": "ch2",
        "sectionId": "2.4",
        "ref": "Notes Sec 2.4 (Exs 22–25, a^(1/n) -> 1), pp. 19–20; 2024–25 Q1(d), Q2(d)",
        "labelZh": "例 22–25 与 a^(1/n) → 1（夹逼经典样板与 √[n]{n} → 1 二项式估计，讲义第 19–20 页）",
        "labelEn": "Examples 22–25 & a^(1/n) -> 1 (Squeeze Benchmarks & Binomial Bound for n^(1/n), Notes pp. 19–20)"
      },
      {
        "id": "sas:ch2:51e3ea67",
        "chapter": "ch2",
        "sectionId": "2.5",
        "ref": "Notes Sec 2.5 (Ex 26(i)–(vi)), p. 20",
        "labelZh": "例 26（六大常见无穷小数列与增长阶层级，讲义第 20 页）",
        "labelEn": "Example 26 (Six Fundamental Null Sequences & Growth Hierarchy, Notes p. 20)"
      },
      {
        "id": "sas:ch2:98b4fb11",
        "chapter": "ch2",
        "sectionId": "2.5",
        "ref": "Notes Sec 2.5 (Ex 26); 2024–25 Q2(e) & Examiner Feedback",
        "labelZh": "考官高频警示：为何口头声称“n! 远大于 1000^n”不给分（2024–25 Q2(e)）",
        "labelEn": "Examiner Pitfall: Why Loose Growth Claims ('n! >> 1000^n') Earn Zero Marks (2024–25 Q2(e))"
      },
      {
        "id": "sas:ch3:05edb3c2",
        "chapter": "ch3",
        "sectionId": "2.6",
        "ref": "Notes Sec 2.6 (Defs 16–17), p. 21",
        "labelZh": "定义 16–17：严格单调数列与单调数列（p. 21）",
        "labelEn": "Definitions 16–17: Strictly Monotone & Monotone Sequences (p. 21)"
      },
      {
        "id": "sas:ch3:6d4f0197",
        "chapter": "ch3",
        "sectionId": "2.6",
        "ref": "Notes Sec 2.6 (Thm 14, Ex 27), p. 21; 2023–24 Q2(f), 2024–25 Q1(f), 2025–26 Q1(f)",
        "labelZh": "定理 14 与例 27：单调收敛定理（MCT）与递推/不等式数列三步模板（p. 21）",
        "labelEn": "Theorem 14 & Example 27: Monotone Convergence Theorem & 3-Step Recursive Template (p. 21)"
      },
      {
        "id": "sas:ch3:1690e548",
        "chapter": "ch3",
        "sectionId": "2.7",
        "ref": "Notes Sec 2.7 (Bernoulli, Thm 15, Def 18), pp. 21–22; 2023–24 Q1(c)(ii), 2025–26 Q1(c)",
        "labelZh": "定理 15 与定义 18：伯努利不等式与自然常数 e 的定义（pp. 21–22）",
        "labelEn": "Theorem 15 & Definition 18: Bernoulli Inequality & Natural Exponent e (pp. 21–22)"
      },
      {
        "id": "sas:ch3:80ad626d",
        "chapter": "ch3",
        "sectionId": "2.7",
        "ref": "Notes Sec 2.7 (Lemma 4), p. 22",
        "labelZh": "引理 4：自然对数增量双侧不等式（p. 22）",
        "labelEn": "Lemma 4: Logarithmic Sandwich Bounds for ln(1 + 1/n) (p. 22)"
      },
      {
        "id": "sas:ch3:4e4ac7bf",
        "chapter": "ch3",
        "sectionId": "2.8",
        "ref": "Notes Sec 2.8 (Thm 16, Cesaro mean), p. 23",
        "labelZh": "定理 16：施托尔茨定理（Stolz 定理，*/∞ 型）与柯西切萨罗均值（p. 23）",
        "labelEn": "Theorem 16: Stolz–Cesaro Theorem (*/∞ Case) & Cauchy's Cesaro Mean (p. 23)"
      },
      {
        "id": "sas:ch3:2beed8bd",
        "chapter": "ch3",
        "sectionId": "2.8",
        "ref": "Notes Sec 2.8 (Ex 28), p. 23; 2023–24 Q2(c), 2025–26 Q1(e)",
        "labelZh": "例 28 与真题应用：$(\\ln n)^\\alpha/n \\to 0$ 及求和比值型极限（p. 23）",
        "labelEn": "Example 28 & Exam Applications: Logarithmic Growth $(\\ln n)^\\alpha/n \\to 0$ and Sum-Over-Scaling Limits (p. 23)"
      },
      {
        "id": "sas:ch3:d43267b5",
        "chapter": "ch3",
        "sectionId": "2.9",
        "ref": "Notes Sec 2.9 (Def 19, Thm 17, Exs 29–31), p. 24; 2023–24 Q1(d)",
        "labelZh": "定义 19、定理 17 与例 29–31：子列定义、极限遗传性与双子列判散准则（p. 24）",
        "labelEn": "Definition 19, Theorem 17 & Examples 29–31: Subsequences & Two-Subsequence Divergence Criterion (p. 24)"
      },
      {
        "id": "sas:ch3:0db103c9",
        "chapter": "ch3",
        "sectionId": "2.9",
        "ref": "Notes Sec 2.10 (Thms 18–19), pp. 24–25",
        "labelZh": "定理 18–19：峰值点单调子列定理与波尔查诺–魏尔斯特拉斯定理（pp. 24–25）",
        "labelEn": "Theorems 18–19: Peak-Index Monotone Subsequence & Bolzano–Weierstrass Theorem (pp. 24–25)"
      },
      {
        "id": "sas:ch3:a3de2e6e",
        "chapter": "ch3",
        "sectionId": "2.11",
        "ref": "Notes Sec 2.11 (Thm 20), p. 25; 2024–25 Q1(e)",
        "labelZh": "定理 20：波尔查诺–柯西收敛准则（柯西列 / 基本列）（p. 25）",
        "labelEn": "Theorem 20: Bolzano–Cauchy Convergence Criterion (Cauchy Sequences) (p. 25)"
      },
      {
        "id": "sas:ch3:8a897cd5",
        "chapter": "ch3",
        "sectionId": "2.11",
        "ref": "Notes Sec 2.11 (Thm 20); 2023–24 Q2(e) & Examiner Feedback",
        "labelZh": "高频易错警示：相邻项差 $|a_{n+1} - a_n| \\to 0$ 不能推出柯西列（2023–24 Q2e）",
        "labelEn": "Adjacent-Difference Trap: $|a_{n+1} - a_n| \\to 0$ Does NOT Imply Cauchy (2023–24 Q2e)"
      },
      {
        "id": "sas:ch3:7b792c01",
        "chapter": "ch3",
        "sectionId": "2.12",
        "ref": "Notes Sec 2.12 (Thms 21–22), pp. 25–27; 2025–26 Q1(d)",
        "labelZh": "定理 21–22：上极限（limsup）、下极限（liminf）的存在性与极限充要刻画（pp. 25–27）",
        "labelEn": "Theorems 21–22: Upper Limit (limsup), Lower Limit (liminf) & Limit Equivalence (pp. 25–27)"
      },
      {
        "id": "sas:ch3:987baba1",
        "chapter": "ch3",
        "sectionId": "2.12",
        "ref": "Notes Sec 2.12 (Lemma 5), p. 27; 2024–25 Q1(g)",
        "labelZh": "引理 5：根值–比值上下极限链与无斯特林公式求 $n/(n!)^{1/n} \\to e$（p. 27）",
        "labelEn": "Lemma 5: Root–Ratio Inequality Chain & Stirling-Free Limit $n/(n!)^{1/n} \\to e$ (p. 27)"
      },
      {
        "id": "sas:ch4:09427212",
        "chapter": "ch4",
        "sectionId": "3.1",
        "ref": "Notes Sec 3.1 & 3.1.1 (Def 20, Null Test), p. 29; 2024–25 Q2(a), 2025–26 Q2(b)",
        "labelZh": "定义 20 与基本性质（部分和、级数敛散性、线性运算法则与项趋零判别法，讲义 p. 29）",
        "labelEn": "Definition 20 & Elementary Properties (Partial Sums, Series Convergence, Linearity & Null Test, Notes p. 29)"
      },
      {
        "id": "sas:ch4:ee39b905",
        "chapter": "ch4",
        "sectionId": "3.1",
        "ref": "Notes Sec 3.1.1 (Thms 23–25, Exs 32–33), pp. 30–31",
        "labelZh": "定理 23–25 与例 32–33（比较判别法、极限比较判别法与尾部不变性，讲义 pp. 30–31）",
        "labelEn": "Theorems 23–25 & Examples 32–33 (Comparison Test, Limit Comparison Test & Tail Invariance, Notes pp. 30–31)"
      },
      {
        "id": "sas:ch4:391ae982",
        "chapter": "ch4",
        "sectionId": "3.1",
        "ref": "Notes Sec 3.1.2 (Exs 34–37), pp. 31–32; 2024–25 Q2(b)–(c), 2025–26 Q2(a)",
        "labelZh": "例 34–37（裂项相消级数、等比级数、调和级数与交错调和级数，讲义 pp. 31–32）",
        "labelEn": "Examples 34–37 (Telescoping Series, Geometric Series, Harmonic & Alternating Harmonic Series, Notes pp. 31–32)"
      },
      {
        "id": "sas:ch4:f80451e3",
        "chapter": "ch4",
        "sectionId": "3.2",
        "ref": "Notes Sec 3.2 (Thm 26), p. 32",
        "labelZh": "定理 26（级数的结合律与发散级数反例，讲义 p. 32）",
        "labelEn": "Theorem 26 (A Kind of Associative Law for Series & Divergent Counterexample, Notes p. 32)"
      },
      {
        "id": "sas:ch4:45f8e5d5",
        "chapter": "ch4",
        "sectionId": "3.2",
        "ref": "Notes Sec 3.2 (Ex 38 p-harmonic series), pp. 32–33",
        "labelZh": "例 38（p-调和级数敛散性的二进分组证明，讲义 pp. 32–33）",
        "labelEn": "Example 38 (The p-Harmonic Series via Dyadic Grouping, Notes pp. 32–33)"
      },
      {
        "id": "sas:ch4:0f44f791",
        "chapter": "ch4",
        "sectionId": "3.3",
        "ref": "Notes Sec 3.3 (Thm 27, Defs 21–22, Ex 39), pp. 33–34",
        "labelZh": "定理 27 与定义 21–22（绝对收敛必收敛、绝对收敛与条件收敛定义，讲义 pp. 33–34）",
        "labelEn": "Theorem 27 & Definitions 21–22 (Absolute Convergence Implies Convergence & Conditional Convergence, Notes pp. 33–34)"
      },
      {
        "id": "sas:ch4:84a86ce8",
        "chapter": "ch4",
        "sectionId": "3.3",
        "ref": "Notes Sec 3.3 (a+, a- decomposition), p. 33",
        "labelZh": "正部与负部分解 $a^+$、$a^-$（绝对收敛与条件收敛的结构刻画，讲义 p. 33）",
        "labelEn": "Positive/Negative Part Decomposition $a^+$ and $a^-$ (Characterization of Absolute vs. Conditional Convergence, Notes p. 33)"
      },
      {
        "id": "sas:ch4:51010332",
        "chapter": "ch4",
        "sectionId": "3.4",
        "ref": "Notes Sec 3.4 (Thm 28 Dirichlet), p. 34",
        "labelZh": "定理 28（狄利克雷重排定理：绝对收敛级数的重排不变性，讲义 p. 34）",
        "labelEn": "Theorem 28 (Dirichlet's Rearrangement Theorem for Absolutely Convergent Series, Notes p. 34)"
      },
      {
        "id": "sas:ch4:89db0ec0",
        "chapter": "ch4",
        "sectionId": "3.4",
        "ref": "Notes Sec 3.4 (Ex 40, Thm 29 Riemann), pp. 34–35",
        "labelZh": "例 40 与定理 29（交错调和级数重排至 A/2 与黎曼重排定理，讲义 pp. 34–35）",
        "labelEn": "Example 40 & Theorem 29 (Half-Sum Rearrangement of Alternating Harmonic Series & Riemann's Theorem, Notes pp. 34–35)"
      },
      {
        "id": "sas:ch4:d662ec8b",
        "chapter": "ch4",
        "sectionId": "3.5",
        "ref": "Notes Sec 3.5 (Thm 30 Cauchy product of abs. conv. series), pp. 35–36",
        "labelZh": "定理 30（柯西定理：绝对收敛级数按任意次序的乘积，讲义 pp. 35–36）",
        "labelEn": "Theorem 30 (Cauchy's Theorem on Products of Absolutely Convergent Series, Notes pp. 35–36)"
      },
      {
        "id": "sas:ch4:485f3cbc",
        "chapter": "ch4",
        "sectionId": "3.5",
        "ref": "Notes Sec 3.5 (Def 23, Mertens & Abel, Ex 41), pp. 36–37; 2024–25 Q2(g)",
        "labelZh": "定义 23、Mertens 与 Abel 定理及例 41（1 起标柯西乘积与条件收敛发散反例，讲义 pp. 36–37）",
        "labelEn": "Definition 23, Mertens & Abel Theorems, and Example 41 (1-Indexed Cauchy Product & Conditional Failure, Notes pp. 36–37)"
      },
      {
        "id": "sas:ch4:e8352edd",
        "chapter": "ch4",
        "sectionId": "3.5",
        "ref": "2025–26 Q2(g) & Examiner Feedback (Abel Summation by Parts)",
        "labelZh": "阿贝尔分部求和法（级数离散分部积分与 2025–26 Q2g 核心技巧）",
        "labelEn": "Abel Summation by Parts (Discrete Integration by Parts for Series, 2025–26 Q2g Technique)"
      },
      {
        "id": "sas:ch5:e20108c6",
        "chapter": "ch5",
        "sectionId": "3.6.1",
        "ref": "Notes Sec 3.6.1 (Thms 31–32), p. 37",
        "labelZh": "定理 31（达朗贝尔判别法）与定理 32（比值判别法）",
        "labelEn": "Theorem 31 (d'Alembert Test) & Theorem 32 (Ratio Test)"
      },
      {
        "id": "sas:ch5:017477c3",
        "chapter": "ch5",
        "sectionId": "3.6.1",
        "ref": "Notes Sec 3.6.1 (Ex 42, l=1 check), p. 37; 2023–24 Q1(f), 2024–25 Q2(e)",
        "labelZh": "例 42 与比值法考场避坑：阶乘约分、l = 1 失效及禁止口头比大小",
        "labelEn": "Example 42 & Ratio-Test Pitfalls: Factorials, l = 1 Inconclusiveness & Loose Growth Claims"
      },
      {
        "id": "sas:ch5:0731e833",
        "chapter": "ch5",
        "sectionId": "3.6.2",
        "ref": "Notes Sec 3.6.2 (Thms 33–34), p. 38",
        "labelZh": "定理 33（柯西根值判别法）与定理 34（根值判别法）",
        "labelEn": "Theorem 33 (Cauchy Test) & Theorem 34 (Root Test)"
      },
      {
        "id": "sas:ch5:20abfe5a",
        "chapter": "ch5",
        "sectionId": "3.6.2",
        "ref": "Notes Sec 3.6.2 (Ex 43), p. 38; Notes Sec 2.12 (Lemma 5); 2025–26 Q2(e)",
        "labelZh": "例 43、2025–26 真题应用与根值法严格强于比值法（引理 5）",
        "labelEn": "Example 43 & Root vs. Ratio Strength Comparison (Lemma 5)"
      },
      {
        "id": "sas:ch5:f9d190f2",
        "chapter": "ch5",
        "sectionId": "3.6.3",
        "ref": "Notes Sec 3.6.3 (Thm 35 Leibniz), pp. 38–39",
        "labelZh": "定理 35（莱布尼茨交错级数判别法）与余项误差估计",
        "labelEn": "Theorem 35 (Leibniz Alternating Series Test) & Remainder Bound"
      },
      {
        "id": "sas:ch5:7152d06a",
        "chapter": "ch5",
        "sectionId": "3.6.3",
        "ref": "Notes Sec 3.6.3 (Ex 44), p. 39; 2024–25 Q2(f), 2025–26 Q2(d)",
        "labelZh": "例 44（交错 p-调和级数全分类）、非单调反例与真题避坑",
        "labelEn": "Example 44 (Alternating p-Harmonic Series) & Failure When Monotonicity Breaks"
      },
      {
        "id": "sas:ch5:e2a7505f",
        "chapter": "ch5",
        "sectionId": "3.6.4",
        "ref": "Notes Sec 3.6.4 (Thm 36 Cauchy Condensation), p. 39",
        "labelZh": "定理 36（柯西凝聚判别法 / 柯西定理）",
        "labelEn": "Theorem 36 (Cauchy Condensation Test)"
      },
      {
        "id": "sas:ch5:52cff934",
        "chapter": "ch5",
        "sectionId": "3.6.4",
        "ref": "Notes Sec 3.6.4 (Ex 45), p. 40; 2025–26 Q2(c)",
        "labelZh": "例 45（对数 p-级数全分类）、2025–26 真题与二重对数级数",
        "labelEn": "Example 45 & Iterated Logarithmic Bertrand Series"
      },
      {
        "id": "sas:ch5:74958d29",
        "chapter": "ch5",
        "sectionId": "3.6.5",
        "ref": "2025–26 Q2(c) & Q1(e) Official Examiner Feedback (Integral Test companion)",
        "labelZh": "注记：积分判别法（2025–26 考官反馈认可的补充判别法）",
        "labelEn": "Integral Test (Exam-Accepted Companion Remark)"
      },
      {
        "id": "sas:ch5:7dac2d8c",
        "chapter": "ch5",
        "sectionId": "3.6.5",
        "ref": "Notes Sec 3.1–3.6 Synthesis; 2023–26 Series Classification Playbook",
        "labelZh": "级数敛散性与绝对/条件三分类六步综合决策表",
        "labelEn": "Master 6-Step Convergence & Absolute/Conditional Classification Flowchart"
      },
      {
        "id": "sas:ch5:14fcd091",
        "chapter": "ch5",
        "sectionId": "3.6.5",
        "ref": "2023–26 Official Examiner Generic Feedback Synthesis (Ch 4–5 traps)",
        "labelZh": "警示：2023–26 三年官方考官反馈揭示的五大高频失分陷阱",
        "labelEn": "Five High-Frequency Exam Traps from 2023–26 Examiner Feedback"
      },
      {
        "id": "sas:ch6:73105288",
        "chapter": "ch6",
        "sectionId": "4.1",
        "ref": "Notes Ch 4 Intro (Set of convergence S, Ex 46), p. 41",
        "labelZh": "幂级数、收敛域 S 与例 46（讲义 p. 41）",
        "labelEn": "Power Series, Set of Convergence S & Example 46 (Notes p. 41)"
      },
      {
        "id": "sas:ch6:9335f152",
        "chapter": "ch6",
        "sectionId": "4.1",
        "ref": "Notes Sec 4.1 (Lemma 6, Thm 37), pp. 41–42",
        "labelZh": "引理 6 与定理 37（绝对收敛盘与收敛半径 R 的存在唯一性，讲义 pp. 41–42）",
        "labelEn": "Lemma 6 & Theorem 37 (Absolute Convergence Disk & Radius of Convergence R, Notes pp. 41–42)"
      },
      {
        "id": "sas:ch6:792d5dac",
        "chapter": "ch6",
        "sectionId": "4.1",
        "ref": "Notes Sec 4.1 (Rem 5, Ex 47), p. 42; 2023–24 Q2(d), 2025–26 Q2(f)",
        "labelZh": "注 5 与例 47（收敛区间结构与四种端点组合总览，讲义 p. 42）",
        "labelEn": "Remark 5 & Example 47 (Convergence Interval & All Four Endpoint Behaviors, Notes p. 42)"
      },
      {
        "id": "sas:ch6:8715bdf2",
        "chapter": "ch6",
        "sectionId": "4.2",
        "ref": "Notes Sec 4.2 (Thm 38 Cauchy–Hadamard), pp. 42–43",
        "labelZh": "定理 38（柯西–阿达马定理，讲义 pp. 42–43）",
        "labelEn": "Theorem 38 (Cauchy–Hadamard Theorem, Notes pp. 42–43)"
      },
      {
        "id": "sas:ch6:2f33bb32",
        "chapter": "ch6",
        "sectionId": "4.2",
        "ref": "Notes Sec 4.2 (Thms 39–40, Exs 48–49), p. 43",
        "labelZh": "定理 39–40 与例 48–49（幂级数根值公式与比值公式，讲义 p. 43）",
        "labelEn": "Theorems 39 & 40 and Examples 48–49 (Root & Ratio Formulas for Power Series, Notes p. 43)"
      },
      {
        "id": "sas:ch6:1a31e87e",
        "chapter": "ch6",
        "sectionId": "4.2",
        "ref": "Notes Sec 4.2 (Thm 38); 2024–25 Q2(h) & Examiner Feedback",
        "labelZh": "考官反馈核心避坑：振荡系数上极限与缺项（零系数）幂级数（2024–25 Q2h）",
        "labelEn": "Examiner Feedback Pitfalls: Oscillating Coefficients & Lacunary (Missing-Power) Series (2024–25 Q2h)"
      },
      {
        "id": "sas:ch6:00a1fbe8",
        "chapter": "ch6",
        "sectionId": "4.3",
        "ref": "Notes Sec 4.3 (Power series centered at c), p. 44",
        "labelZh": "以 c 为中心的幂级数及其收敛半径（讲义 4.3 节，p. 44）",
        "labelEn": "Power Series Centered at c & Radius of Convergence (Notes Sec 4.3, p. 44)"
      },
      {
        "id": "sas:ch6:382835b7",
        "chapter": "ch6",
        "sectionId": "4.3",
        "ref": "Notes Sec 4.3.1–4.3.2 (Addition, Cauchy product, Ex 50), p. 44",
        "labelZh": "逐项加减、柯西乘积与例 50 半径跃升现象（讲义 4.3.1–4.3.2 节，p. 44）",
        "labelEn": "Termwise Addition, Cauchy Product & Example 50 Radius Jump (Notes Sec 4.3.1–4.3.2, p. 44)"
      },
      {
        "id": "sas:ch6:59c61cd0",
        "chapter": "ch6",
        "sectionId": "4.4",
        "ref": "Notes Sec 4.4 (Heine sequential derivative, Def 24), pp. 44–45",
        "labelZh": "海涅序列导数定义与定义 24（无穷次可微函数，讲义 pp. 44–45）",
        "labelEn": "Heine Sequential Derivative & Definition 24 (Infinitely Differentiable Functions, Notes pp. 44–45)"
      },
      {
        "id": "sas:ch6:ac38abc0",
        "chapter": "ch6",
        "sectionId": "4.4",
        "ref": "Notes Sec 4.4 (Thm 41 Differentiability of power series), p. 45",
        "labelZh": "定理 41（幂级数逐项可微性与收敛半径不变性，讲义 p. 45）",
        "labelEn": "Theorem 41 (Term-by-Term Differentiability & Radius Preservation, Notes p. 45)"
      },
      {
        "id": "sas:ch6:e6da0938",
        "chapter": "ch6",
        "sectionId": "4.5",
        "ref": "Notes Sec 4.5 (Defs 25–26, Thm 42, Scope boundary), pp. 45–46",
        "labelZh": "定义 25–26、定理 42 与 J1SAS 范围界定（泰勒/麦克劳林级数与系数唯一性，讲义 pp. 45–46）",
        "labelEn": "Definitions 25–26, Theorem 42 & J1SAS Scope Boundary (Taylor/Maclaurin Series & Uniqueness, Notes pp. 45–46)"
      },
      {
        "id": "sas:ch6:514aea3b",
        "chapter": "ch6",
        "sectionId": "4.5",
        "ref": "Notes Sec 4.6–4.7 (Six standard expansions, Exs 51–54), pp. 46–48",
        "labelZh": "4.6–4.7 节总表：六大标准展开式与幂级数构造四步法（讲义 pp. 46–48）",
        "labelEn": "Section 4.6–4.7 Master Table: Six Standard Expansions & Manipulation Playbook (Notes pp. 46–48)"
      }
    ],
    "edges": [
      {
        "premises": [
          "sas:ch1:8f638e72"
        ],
        "conclusion": "sas:ch1:e96bcce9",
        "ref": "Notes Sec 1.2 (Defs 3–4, Exs 1–5), pp. 5–6: strict total order defined on a set S"
      },
      {
        "premises": [
          "sas:ch1:e96bcce9"
        ],
        "conclusion": "sas:ch1:9b4b69ff",
        "ref": "Notes Sec 1.2 (Defs 5–9, Exs 6–7), pp. 6–7; Lec 1 Slide 5: bounds, sup/inf & uniqueness via order axioms"
      },
      {
        "premises": [
          "sas:ch1:8f638e72",
          "sas:ch1:9b4b69ff"
        ],
        "conclusion": "sas:ch1:01f6cf10",
        "ref": "Notes Sec 1.2 (Lemma 1, Ex 8), pp. 7–8; Sem 1 Proofs 1–2: Q subset structure + Def 7 l.u.b. property failure on E={p in Q: p>0, p^2<2}"
      },
      {
        "premises": [
          "sas:ch1:9b4b69ff"
        ],
        "conclusion": "sas:ch1:4960de42",
        "ref": "Notes Sec 1.2 (Proof of Thm 1), p. 8: l.u.b. property applied to lower-bound set L yields g.l.b. property"
      },
      {
        "premises": [
          "sas:ch1:8f638e72"
        ],
        "conclusion": "sas:ch1:9efc09f4",
        "ref": "Notes Sec 1.3 (Def 10), pp. 9–10: field operations (+, *) defined on a set F"
      },
      {
        "premises": [
          "sas:ch1:9efc09f4"
        ],
        "conclusion": "sas:ch1:150b5dc0",
        "ref": "Notes Sec 1.3 (Proofs of Thms 2–4), pp. 10–11; ch1 sas-ch1-ex1: direct derivations from field axioms Def 10"
      },
      {
        "premises": [
          "sas:ch1:e96bcce9",
          "sas:ch1:9efc09f4",
          "sas:ch1:150b5dc0"
        ],
        "conclusion": "sas:ch1:eaeb0312",
        "ref": "Notes Sec 1.3 (Def 11, Proof of Thm 5), p. 11; Lec 1 Slide 7: order axioms + field laws yield sign rules, 1>0 & impossibility of ordering C"
      },
      {
        "premises": [
          "sas:ch1:9b4b69ff",
          "sas:ch1:01f6cf10",
          "sas:ch1:eaeb0312"
        ],
        "conclusion": "sas:ch1:2e272ef3",
        "ref": "Notes Sec 1.4 (Def 12, Thms 6–7), pp. 12–13; Sem 1 Proofs 3–4: completeness axiom on ordered field R -> Archimedean (via sup N) -> Denseness of Q"
      },
      {
        "premises": [
          "sas:ch1:9b4b69ff",
          "sas:ch1:4960de42",
          "sas:ch1:eaeb0312",
          "sas:ch1:2e272ef3"
        ],
        "conclusion": "sas:ch1:3e72d6ea",
        "ref": "Notes Sec 1.4 (Cor 1, Thms 8–9, Lemma 2, Exs 12–14), pp. 12–14: Archimedean -> Cor 1; completeness sup/inf + ordered field -> nth roots, Lemma 2 & Ex 14"
      },
      {
        "premises": [
          "sas:ch1:01f6cf10",
          "sas:ch1:eaeb0312",
          "sas:ch1:2e272ef3"
        ],
        "conclusion": "sas:ch1:986c6e84",
        "ref": "Lec 1 Slide 12 (Triangle Inequality from ordered-field sign rules) & Sem 1 Proofs 1–4 gap diagnostics; 2024–25 Q1(b)"
      },
      {
        "premises": [
          "sas:ch1:2e272ef3",
          "sas:ch1:986c6e84"
        ],
        "conclusion": "sas:ch2:276029ac",
        "ref": "Notes Sec 2.1 (Def 13), p. 15: real sequences N -> R and epsilon-N distance |a_n - l| < epsilon"
      },
      {
        "premises": [
          "sas:ch1:2e272ef3",
          "sas:ch1:986c6e84",
          "sas:ch2:276029ac"
        ],
        "conclusion": "sas:ch2:181c5090",
        "ref": "Notes Sec 2.1 (Exs 15–18), pp. 15–16: Def 13 + Archimedean floor threshold for 1/n -> 0 & triangle inequality for (-1)^n divergence"
      },
      {
        "premises": [
          "sas:ch1:2e272ef3",
          "sas:ch2:276029ac"
        ],
        "conclusion": "sas:ch2:2de060f6",
        "ref": "Notes Sec 2.2 (Def 14, Ex 19), p. 16: divergence to +/-infinity with Archimedean threshold N=[M]+2"
      },
      {
        "premises": [
          "sas:ch1:986c6e84",
          "sas:ch2:276029ac"
        ],
        "conclusion": "sas:ch2:d142844d",
        "ref": "Notes Sec 2.3.1 (Proof of Thm 10), pp. 16–17: uniqueness via epsilon/2 in Def 13 & triangle inequality"
      },
      {
        "premises": [
          "sas:ch1:986c6e84",
          "sas:ch2:276029ac"
        ],
        "conclusion": "sas:ch2:fcbcd3a0",
        "ref": "Notes Sec 2.3.2 (Def 15, Proof of Thm 11, Cor 2, Ex 20), pp. 17–18: epsilon=1 + triangle inequality -> boundedness -> harmonic divergence"
      },
      {
        "premises": [
          "sas:ch1:986c6e84",
          "sas:ch2:276029ac",
          "sas:ch2:fcbcd3a0"
        ],
        "conclusion": "sas:ch2:eda3d01b",
        "ref": "Notes Sec 2.3.3 (Proof of Thm 12, Ex 21), p. 18; ch2 sas-ch2-ex1: Def 13 + triangle inequality + boundedness Thm 11"
      },
      {
        "premises": [
          "sas:ch2:eda3d01b"
        ],
        "conclusion": "sas:ch2:88c999a3",
        "ref": "Notes Sec 2.3.3 (Thm 12(c) non-zero denominator condition); 2023–24 Q2(a) & Examiner Feedback"
      },
      {
        "premises": [
          "sas:ch2:276029ac",
          "sas:ch2:eda3d01b"
        ],
        "conclusion": "sas:ch2:a2fa3112",
        "ref": "Notes Sec 2.4 (Proofs of Lemma 3 & Cor 3), p. 19: Def 13 contradiction for Lemma 3 + difference rule Thm 12(b) for Cor 3"
      },
      {
        "premises": [
          "sas:ch2:276029ac"
        ],
        "conclusion": "sas:ch2:b9d9f879",
        "ref": "Notes Sec 2.4 (Proof of Thm 13), p. 19: direct epsilon-N proof with N = max{N_1, N_2}"
      },
      {
        "premises": [
          "sas:ch1:3e72d6ea",
          "sas:ch2:181c5090",
          "sas:ch2:b9d9f879"
        ],
        "conclusion": "sas:ch2:31748116",
        "ref": "Notes Sec 2.4 (Exs 22–25, post-Ex 25 a^(1/n)->1), pp. 19–20: Squeeze Thm 13 + Ex 16 (1/n -> 0) + nth roots Thm 8 / Lemma 2"
      },
      {
        "premises": [
          "sas:ch2:eda3d01b",
          "sas:ch2:b9d9f879",
          "sas:ch2:31748116"
        ],
        "conclusion": "sas:ch2:51e3ea67",
        "partial": true,
        "scope": "Derives Ex 26(i), (ii), (iv) conditional on (iii), (v) and (vi) in Ch 2; Ex 26(iii) n^s/lambda^n -> 0 is proved in Ch 3 Example 27 via MCT (Thm 14).",
        "ref": "部分推导 / Partial derivation: Notes Sec 2.5 (Ex 26), p. 20 derives (i),(ii),(v),(vi) via Squeeze & Algebra of Limits; (iii) is deferred to Ch 3 Ex 27 (Thm 14)."
      },
      {
        "premises": [
          "sas:ch2:51e3ea67"
        ],
        "conclusion": "sas:ch2:98b4fb11",
        "ref": "Notes Sec 2.5 (Ex 26 growth hierarchy) & 2024–25 Q2(e) Examiner Feedback"
      },
      {
        "premises": [
          "sas:ch1:e96bcce9",
          "sas:ch2:276029ac"
        ],
        "conclusion": "sas:ch3:05edb3c2",
        "ref": "Notes Sec 2.6 (Defs 16–17), p. 21: order relation applied to consecutive sequence terms"
      },
      {
        "premises": [
          "sas:ch1:4960de42",
          "sas:ch1:2e272ef3",
          "sas:ch2:fcbcd3a0",
          "sas:ch2:eda3d01b",
          "sas:ch3:05edb3c2"
        ],
        "conclusion": "sas:ch3:6d4f0197",
        "ref": "Notes Sec 2.6 (Proof of Thm 14 & Ex 27), p. 21: Completeness sup/inf (Def 12, Thm 1) + Boundedness (Thm 11) + Monotonicity -> MCT; Ex 27 uses Thm 12"
      },
      {
        "premises": [
          "sas:ch2:eda3d01b",
          "sas:ch3:6d4f0197"
        ],
        "conclusion": "sas:ch3:1690e548",
        "ref": "Notes Sec 2.7 (Proof of Thm 15, Def 18), pp. 21–22: Bernoulli inequality + MCT Thm 14 + Algebra of Limits Thm 12"
      },
      {
        "premises": [
          "sas:ch3:1690e548"
        ],
        "conclusion": "sas:ch3:80ad626d",
        "ref": "Notes Sec 2.7 (Proof of Lemma 4), p. 22: taking ln of Thm 15 bracket (1+1/n)^n < e < (1+1/n)^(n+1)"
      },
      {
        "premises": [
          "sas:ch1:986c6e84",
          "sas:ch2:276029ac",
          "sas:ch2:2de060f6",
          "sas:ch3:05edb3c2"
        ],
        "conclusion": "sas:ch3:4e4ac7bf",
        "ref": "Notes Sec 2.8 (Proof of Thm 16), p. 23: strictly increasing y_n -> infinity + telescoping epsilon/3 triangle-inequality proof"
      },
      {
        "premises": [
          "sas:ch2:b9d9f879",
          "sas:ch3:80ad626d",
          "sas:ch3:4e4ac7bf"
        ],
        "conclusion": "sas:ch3:2beed8bd",
        "ref": "Notes Sec 2.8 (Proof of Ex 28), p. 23; 2023–24 Q2(c) & 2025–26 Q1(e): Squeeze Thm 13 + Lemma 4 + Stolz Thm 16"
      },
      {
        "premises": [
          "sas:ch2:276029ac",
          "sas:ch2:2de060f6"
        ],
        "conclusion": "sas:ch3:d43267b5",
        "ref": "Notes Sec 2.9 (Def 19, Proof of Thm 17, Exs 29–31), p. 24: Def 13/14 + n_k >= k yields limit inheritance & two-subsequence divergence"
      },
      {
        "premises": [
          "sas:ch2:fcbcd3a0",
          "sas:ch3:6d4f0197",
          "sas:ch3:d43267b5"
        ],
        "conclusion": "sas:ch3:0db103c9",
        "ref": "Notes Sec 2.10 (Proofs of Thms 18–19), pp. 24–25: peak-index monotone subsequence Thm 18 + boundedness + MCT Thm 14 -> Bolzano–Weierstrass"
      },
      {
        "premises": [
          "sas:ch1:986c6e84",
          "sas:ch2:fcbcd3a0",
          "sas:ch3:d43267b5",
          "sas:ch3:0db103c9"
        ],
        "conclusion": "sas:ch3:a3de2e6e",
        "ref": "Notes Sec 2.11 (Proof of Thm 20), p. 25: triangle inequality, boundedness of Cauchy sequences, Bolzano–Weierstrass Thm 19 & subsequence convergence"
      },
      {
        "premises": [
          "sas:ch2:fcbcd3a0",
          "sas:ch3:a3de2e6e"
        ],
        "conclusion": "sas:ch3:8a897cd5",
        "ref": "Notes Sec 2.11 (Thm 20) & Ex 20 harmonic partial sums counterexample; 2023–24 Q2(e)"
      },
      {
        "premises": [
          "sas:ch1:4960de42",
          "sas:ch1:2e272ef3",
          "sas:ch2:b9d9f879",
          "sas:ch3:6d4f0197",
          "sas:ch3:d43267b5"
        ],
        "conclusion": "sas:ch3:7b792c01",
        "ref": "Notes Sec 2.12 (Proofs of Thms 21–22), pp. 25–27: tail sup/inf M_n, m_n via Completeness + MCT + subsequence construction + Squeeze Thm 13"
      },
      {
        "premises": [
          "sas:ch2:31748116",
          "sas:ch3:1690e548",
          "sas:ch3:7b792c01"
        ],
        "conclusion": "sas:ch3:987baba1",
        "ref": "Notes Sec 2.12 (Lemma 5), p. 27; ch3 sas-ch3-ex4 & 2024–25 Q1(g): limsup/liminf Thms 21–22 + a^(1/n)->1 + Thm 15 ((1+1/n)^n -> e)"
      },
      {
        "premises": [
          "sas:ch2:276029ac",
          "sas:ch2:2de060f6",
          "sas:ch2:d142844d",
          "sas:ch2:eda3d01b",
          "sas:ch3:6d4f0197"
        ],
        "conclusion": "sas:ch4:09427212",
        "ref": "Notes Sec 3.1 & 3.1.1 (Def 20 & Elementary Properties), p. 29: partial sums s_n via Defs 13–14, Thm 10, Thm 12, MCT Thm 14 & Null Test a_n = s_n - s_{n-1}"
      },
      {
        "premises": [
          "sas:ch2:eda3d01b",
          "sas:ch3:6d4f0197",
          "sas:ch4:09427212"
        ],
        "conclusion": "sas:ch4:ee39b905",
        "ref": "Notes Sec 3.1.1 (Thms 23–25, Exs 32–33), pp. 30–31: Thm 23 via partial sums + MCT; Thm 24 via limit bounds + Thm 23; Thm 25 via shifted partial sums + Thm 12"
      },
      {
        "premises": [
          "sas:ch2:fcbcd3a0",
          "sas:ch2:b9d9f879",
          "sas:ch2:51e3ea67",
          "sas:ch3:6d4f0197",
          "sas:ch4:09427212"
        ],
        "conclusion": "sas:ch4:391ae982",
        "ref": "Notes Sec 3.1.2 (Exs 34–37), pp. 31–32: telescoping (Thm 13), geometric (Ex 26), harmonic (Ex 20), alternating harmonic (monotone s_{2n}, s_{2n-1} + MCT)"
      },
      {
        "premises": [
          "sas:ch3:d43267b5",
          "sas:ch4:09427212"
        ],
        "conclusion": "sas:ch4:f80451e3",
        "ref": "Notes Sec 3.2 (Proof of Thm 26), p. 32: grouped partial sum S_i = s_{n_i} inherits limit/divergence by subsequence Thm 17"
      },
      {
        "premises": [
          "sas:ch4:ee39b905",
          "sas:ch4:391ae982",
          "sas:ch4:f80451e3"
        ],
        "conclusion": "sas:ch4:45f8e5d5",
        "ref": "Notes Sec 3.2 (Proof of Ex 38), pp. 32–33: comparison with harmonic Ex 36 (p<=1) & dyadic grouping Thm 26 + geometric Ex 35 (p>1)"
      },
      {
        "premises": [
          "sas:ch1:986c6e84",
          "sas:ch3:a3de2e6e",
          "sas:ch4:09427212",
          "sas:ch4:391ae982"
        ],
        "conclusion": "sas:ch4:0f44f791",
        "ref": "Notes Sec 3.3 (Proof of Thm 27, Defs 21–22, Ex 39), pp. 33–34: Bolzano–Cauchy Thm 20 + triangle inequality -> Thm 27; Ex 37/39 illustrates conditional convergence"
      },
      {
        "premises": [
          "sas:ch4:09427212",
          "sas:ch4:ee39b905",
          "sas:ch4:0f44f791"
        ],
        "conclusion": "sas:ch4:84a86ce8",
        "ref": "Notes Sec 3.3 (a+, a- characterization), p. 33: 0 <= a_n^+, a_n^- <= |a_n| + Comparison Thm 23 + linearity"
      },
      {
        "premises": [
          "sas:ch4:ee39b905",
          "sas:ch4:0f44f791",
          "sas:ch4:84a86ce8"
        ],
        "conclusion": "sas:ch4:51010332",
        "ref": "Notes Sec 3.4 (Proof of Thm 28 Dirichlet), p. 34: nonnegative partial-sum sandwich + |b_n| + positive/negative part decomposition"
      },
      {
        "premises": [
          "sas:ch4:391ae982",
          "sas:ch4:0f44f791",
          "sas:ch4:84a86ce8"
        ],
        "conclusion": "sas:ch4:89db0ec0",
        "partial": true,
        "scope": "Proves Example 40 (half-sum rearrangement of the alternating harmonic series) explicitly; Theorem 29 (Riemann Rearrangement Theorem) is stated without full proof in Notes p. 35.",
        "ref": "部分推导 / Partial derivation: Notes Sec 3.4 (Ex 40 proved via s_{3k} = (1/2)s_{2k}); Thm 29 Riemann stated without full proof (p. 35)."
      },
      {
        "premises": [
          "sas:ch4:f80451e3",
          "sas:ch4:0f44f791",
          "sas:ch4:51010332"
        ],
        "conclusion": "sas:ch4:d662ec8b",
        "ref": "Notes Sec 3.5 (Proof of Thm 30 Cauchy), pp. 35–36: Dirichlet Thm 28 + Associative Law Thm 26 + square-shell grouping S_m = A_m B_m"
      },
      {
        "premises": [
          "sas:ch4:09427212",
          "sas:ch4:45f8e5d5",
          "sas:ch4:0f44f791",
          "sas:ch4:d662ec8b"
        ],
        "conclusion": "sas:ch4:485f3cbc",
        "partial": true,
        "scope": "Derives Def 23 (diagonal Cauchy product) from Thm 30 and proves Ex 41 divergence via Null Test & AM-GM; Mertens and Abel theorems are stated without proof in Notes p. 36.",
        "ref": "部分推导 / Partial derivation: Notes Sec 3.5 (Def 23 & Ex 41 proved; Mertens & Abel stated without proof on p. 36); 2024–25 Q2(g)."
      },
      {
        "premises": [
          "sas:ch2:eda3d01b",
          "sas:ch4:09427212"
        ],
        "conclusion": "sas:ch4:e8352edd",
        "ref": "2025–26 Q2(g) & ch4 sas-ch4-ex6: algebraic partial-sum rearrangement + Algebra of Limits Thm 12 + Def 20"
      },
      {
        "premises": [
          "sas:ch4:ee39b905",
          "sas:ch4:391ae982"
        ],
        "conclusion": "sas:ch5:e20108c6",
        "ref": "Notes Sec 3.6.1 (Proofs of Thms 31–32), p. 37: Comparison Thm 23 & Tail Invariance Thm 25 against geometric series Ex 35"
      },
      {
        "premises": [
          "sas:ch2:98b4fb11",
          "sas:ch4:45f8e5d5",
          "sas:ch5:e20108c6"
        ],
        "conclusion": "sas:ch5:017477c3",
        "ref": "Notes Sec 3.6.1 (Ex 42 & l=1 check via p-series Ex 38), p. 37; 2024–25 Q2(e) rigor warning"
      },
      {
        "premises": [
          "sas:ch4:ee39b905",
          "sas:ch4:391ae982"
        ],
        "conclusion": "sas:ch5:0731e833",
        "ref": "Notes Sec 3.6.2 (Proofs of Thms 33–34), p. 38: Comparison Thm 23 against geometric series Ex 35"
      },
      {
        "premises": [
          "sas:ch2:31748116",
          "sas:ch3:987baba1",
          "sas:ch5:e20108c6",
          "sas:ch5:0731e833"
        ],
        "conclusion": "sas:ch5:20abfe5a",
        "ref": "Notes Sec 3.6.2 (Ex 43 via k^(1/k)->1 Ex 25 + Thm 34), p. 38; Root-vs-Ratio strength comparison via Lemma 5; 2025–26 Q2(e)"
      },
      {
        "premises": [
          "sas:ch2:eda3d01b",
          "sas:ch3:6d4f0197",
          "sas:ch4:09427212"
        ],
        "conclusion": "sas:ch5:f9d190f2",
        "ref": "Notes Sec 3.6.3 (Proof of Thm 35 Leibniz), pp. 38–39: monotone bounded even/odd partial sums + MCT Thm 14 + s_{2n}-s_{2n-1}=-a_{2n} -> 0"
      },
      {
        "premises": [
          "sas:ch4:45f8e5d5",
          "sas:ch4:0f44f791",
          "sas:ch5:f9d190f2"
        ],
        "conclusion": "sas:ch5:7152d06a",
        "ref": "Notes Sec 3.6.3 (Ex 44), p. 39: combines p-series Ex 38, Defs 21–22 & Leibniz Thm 35; 2024–25 Q2(f)"
      },
      {
        "premises": [
          "sas:ch3:6d4f0197",
          "sas:ch4:09427212",
          "sas:ch4:ee39b905"
        ],
        "conclusion": "sas:ch5:e2a7505f",
        "ref": "Notes Sec 3.6.4 (Proof of Thm 36 Cauchy Condensation), p. 39: dyadic partial-sum bracketing + MCT Thm 14"
      },
      {
        "premises": [
          "sas:ch4:45f8e5d5",
          "sas:ch5:e2a7505f"
        ],
        "conclusion": "sas:ch5:52cff934",
        "ref": "Notes Sec 3.6.4 (Proof of Ex 45), p. 40; 2025–26 Q2(c): Thm 36 reduces logarithmic series to p-series Ex 38"
      },
      {
        "premises": [
          "sas:ch3:6d4f0197",
          "sas:ch4:09427212"
        ],
        "conclusion": "sas:ch5:74958d29",
        "ref": "2025–26 Q2(c) Examiner Feedback & ch5 Sec 3.6.5 proof: stair-step integral bounds + MCT Thm 14"
      },
      {
        "premises": [
          "sas:ch4:ee39b905",
          "sas:ch4:0f44f791",
          "sas:ch5:e20108c6",
          "sas:ch5:0731e833",
          "sas:ch5:f9d190f2",
          "sas:ch5:e2a7505f",
          "sas:ch5:74958d29"
        ],
        "conclusion": "sas:ch5:7dac2d8c",
        "ref": "Notes Sec 3.1–3.6 Synthesis: integrates Comparison, Ratio, Root, Leibniz, Condensation, Integral Test & absolute/conditional classification"
      },
      {
        "premises": [
          "sas:ch2:31748116",
          "sas:ch4:09427212",
          "sas:ch4:485f3cbc",
          "sas:ch5:017477c3",
          "sas:ch5:52cff934"
        ],
        "conclusion": "sas:ch5:14fcd091",
        "ref": "2023–26 Examiner Feedback Synthesis: guards n^(1/n)->1 Null trap, loose growth claims, Cauchy product, sub-series fallacy & logarithmic series"
      },
      {
        "premises": [
          "sas:ch4:09427212",
          "sas:ch4:391ae982"
        ],
        "conclusion": "sas:ch6:73105288",
        "ref": "Notes Ch 4 Intro (Ex 46), p. 41: power series as parameter-dependent numerical series; Ex 46 is geometric series Ex 35"
      },
      {
        "premises": [
          "sas:ch1:2e272ef3",
          "sas:ch2:fcbcd3a0",
          "sas:ch4:ee39b905",
          "sas:ch4:391ae982",
          "sas:ch4:0f44f791",
          "sas:ch6:73105288"
        ],
        "conclusion": "sas:ch6:9335f152",
        "ref": "Notes Sec 4.1 (Proofs of Lemma 6 & Thm 37), pp. 41–42: Null Test -> bounded Thm 11 -> geometric comparison Thm 23 -> abs. conv. Thm 27; R = sup E via Completeness Def 12"
      },
      {
        "premises": [
          "sas:ch4:391ae982",
          "sas:ch4:45f8e5d5",
          "sas:ch6:9335f152"
        ],
        "conclusion": "sas:ch6:792d5dac",
        "ref": "Notes Sec 4.1 (Rem 5, Ex 47), p. 42: Thm 37 interval structure + boundary testing via harmonic, alternating harmonic & p-series"
      },
      {
        "premises": [
          "sas:ch3:7b792c01",
          "sas:ch5:0731e833",
          "sas:ch6:9335f152"
        ],
        "conclusion": "sas:ch6:8715bdf2",
        "ref": "Notes Sec 4.2 (Proof of Thm 38 Cauchy–Hadamard), pp. 42–43: 3-case proof using limsup Thm 21, Cauchy Root Test Thm 33, Null Test & Thm 37"
      },
      {
        "premises": [
          "sas:ch3:7b792c01",
          "sas:ch3:987baba1",
          "sas:ch6:8715bdf2"
        ],
        "conclusion": "sas:ch6:2f33bb32",
        "ref": "Notes Sec 4.2 (Proofs of Thms 39–40, Exs 48–49), p. 43: Thm 39 via Thm 38 + Thm 22; Thm 40 via Thm 38 + Lemma 5"
      },
      {
        "premises": [
          "sas:ch6:792d5dac",
          "sas:ch6:8715bdf2",
          "sas:ch6:2f33bb32"
        ],
        "conclusion": "sas:ch6:1a31e87e",
        "ref": "Notes Sec 4.2 (Thm 38 vs Thms 39–40) & 2024–25 Q2(h) Examiner Feedback: oscillating coefficients & lacunary series"
      },
      {
        "premises": [
          "sas:ch6:9335f152",
          "sas:ch6:8715bdf2"
        ],
        "conclusion": "sas:ch6:00a1fbe8",
        "ref": "Notes Sec 4.3, p. 44: translation u = x - c transfers Thms 37–38 to center c"
      },
      {
        "premises": [
          "sas:ch4:09427212",
          "sas:ch4:d662ec8b",
          "sas:ch6:00a1fbe8"
        ],
        "conclusion": "sas:ch6:382835b7",
        "ref": "Notes Sec 4.3.1–4.3.2 (Addition, Cauchy product, Ex 50), p. 44: linearity Def 20 & Cauchy Product Thm 30 on |x-c| < min{R_1, R_2}"
      },
      {
        "premises": [
          "sas:ch2:276029ac"
        ],
        "conclusion": "sas:ch6:59c61cd0",
        "ref": "Notes Sec 4.4 (Heine sequential derivative & Def 24), pp. 44–45: derivative formulated via sequence convergence Def 13"
      },
      {
        "premises": [
          "sas:ch2:31748116",
          "sas:ch6:8715bdf2",
          "sas:ch6:59c61cd0"
        ],
        "conclusion": "sas:ch6:ac38abc0",
        "partial": true,
        "scope": "Proves radius preservation R(f') = R(f) via n^(1/n) -> 1 (Ex 25) and Cauchy–Hadamard (Thm 38); term-by-term differentiability f'(x) = sum n a_n x^(n-1) on (-R, R) is stated without proof in Notes p. 45.",
        "ref": "部分推导 / Partial derivation: Notes Sec 4.4 (Thm 41), p. 45 — radius preservation proved via Ex 25 + Thm 38; termwise differentiation stated without proof."
      },
      {
        "premises": [
          "sas:ch6:00a1fbe8",
          "sas:ch6:59c61cd0",
          "sas:ch6:ac38abc0"
        ],
        "conclusion": "sas:ch6:e6da0938",
        "ref": "Notes Sec 4.5 (Defs 25–26, Proof of Thm 42), pp. 45–46: repeated termwise differentiation via Thm 41 & evaluation at x = c yields a_n = f^(n)(c)/n!"
      },
      {
        "premises": [
          "sas:ch6:382835b7",
          "sas:ch6:ac38abc0",
          "sas:ch6:e6da0938"
        ],
        "conclusion": "sas:ch6:514aea3b",
        "partial": true,
        "scope": "Derives Taylor coefficients from Thm 42 and constructs Exs 51–54 via Sec 4.3 addition/multiplication and Thm 41; proving remainder r_m(x) -> 0 for the 6 standard expansions (Sec 4.6) is explicitly beyond J1SAS scope (Notes p. 46).",
        "ref": "部分推导 / Partial derivation: Notes Sec 4.6–4.7 (Exs 51–54), pp. 46–48; remainder convergence r_m(x) -> 0 marked beyond module scope on p. 46."
      }
    ]
  };
})();

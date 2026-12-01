/* ============================================================================
 * MFC Course Dependency Graph — verified premise-to-conclusion hyperedges
 *
 * Conventions:
 *   - Natural numbers include 0 in J1MFC: N = {0, 1, 2, ...}, Z_+ = {1, 2, 3, ...}.
 *   - log x denotes the natural logarithm; inverse trig uses arcsin, arccos, arctan.
 *   - Node IDs match CourseHub concept cards:
 *       mfc:<chapterKey>:<CourseHub.fingerprint(type + "|" + labelEn)>
 *   - Node labels (labelZh / labelEn) are copied verbatim from ch1..ch14.
 *   - Nodes store NO learner state (no held / repair / edge / visited / mastery / status).
 *   - Every directed edge { premises, conclusion, ref } reflects an explicit
 *     mathematical derivation verified in chapter proofs, lectureExercises, or
 *     完整版lecture note.pdf (PDF page = printed page + 6).
 *   - Chapters 13–14 are explicitly marked Optional / Non-examinable.
 * ========================================================================== */
(function () {
  "use strict";

  CourseHub.data("mfc").graph = {
    "version": 1,
    "nodes": [
      {
        "id": "mfc:ch1:e7725e69",
        "chapter": "ch1",
        "sectionId": "1.1",
        "ref": "ch1 Sec 1.1 (Defs 1.1–1.2, Prop 1.4, Def 1.5); Notes Ch 1 (pp. 2–14 / PDF pp. 8–20)",
        "labelZh": "定义 1.1–1.2、命题 1.4 与定义 1.5（子集、交并差补、德摩根定律与笛卡尔积）",
        "labelEn": "Definitions 1.1–1.2, Proposition 1.4 & Definition 1.5 (Subsets, Operations, De Morgan & Products)"
      },
      {
        "id": "mfc:ch1:88561806",
        "chapter": "ch1",
        "sectionId": "1.1",
        "ref": "ch1 Sec 1.1 / Notes Sec 1.2 (Exs 1.7–1.8, 0 ∈ N convention); Notes Ch 1 (pp. 2–14 / PDF pp. 8–20)",
        "labelZh": "1.2 节与例 1.7–1.8（标准数集真包含链与实数区间运算）",
        "labelEn": "Section 1.2 & Examples 1.7–1.8 (Number Hierarchy & Real Intervals)"
      },
      {
        "id": "mfc:ch1:f5cc7ce5",
        "chapter": "ch1",
        "sectionId": "1.3",
        "ref": "ch1 Sec 1.3 (Defs 1.9–1.11, Exs 1.12–1.14, Completeness & Archimedean Property); Notes Ch 1 (pp. 2–14 / PDF pp. 8–20)",
        "labelZh": "定义 1.9–1.11 与例 1.12–1.14（上下界、最值、上下确界与实数最小上界公理）",
        "labelEn": "Definitions 1.9–1.11 & Examples 1.12–1.14 (Bounds, Max/Min, Sup/Inf & Completeness)"
      },
      {
        "id": "mfc:ch1:23c22758",
        "chapter": "ch1",
        "sectionId": "1.3",
        "ref": "ch1 Sec 1.3 / Notes Sec 1.5 (Prop 1.17, Cors 1.18–1.19); Notes Ch 1 (pp. 2–14 / PDF pp. 8–20)",
        "labelZh": "1.5 节、命题 1.17 与推论 1.18–1.19（绝对值距离、三角不等式与反向三角不等式）",
        "labelEn": "Section 1.5, Proposition 1.17 & Corollaries 1.18–1.19 (Absolute Value & Triangle Inequalities)"
      },
      {
        "id": "mfc:ch1:7d9bf1fa",
        "chapter": "ch1",
        "sectionId": "1.6",
        "ref": "ch1 Sec 1.6 (Defs 1.22–1.26, Exs 1.24, 1.27); Notes Ch 1 (pp. 2–14 / PDF pp. 8–20)",
        "labelZh": "定义 1.22–1.26 与例 1.24、1.27（函数、像集、逆像集与复合函数定义域）",
        "labelEn": "Definitions 1.22–1.26 & Examples 1.24, 1.27 (Functions, Image, Preimage & Composition)"
      },
      {
        "id": "mfc:ch1:f9206f92",
        "chapter": "ch1",
        "sectionId": "1.6",
        "ref": "ch1 Sec 1.6 / Notes Sec 1.7 (Defs 1.29–1.33, Prop 1.32); Notes Ch 1 (pp. 2–14 / PDF pp. 8–20)",
        "labelZh": "定义 1.29–1.33 与命题 1.32（单满双射、反函数充要条件与严格单调必单射）",
        "labelEn": "Definitions 1.29–1.33 & Proposition 1.32 (Injectivity, Surjectivity, Inverse Criterion & Monotonicity)"
      },
      {
        "id": "mfc:ch1:e72b5693",
        "chapter": "ch1",
        "sectionId": "1.8",
        "ref": "ch1 Sec 1.8 (Ex 1.34); Notes Ch 1 (pp. 2–14 / PDF pp. 8–20)",
        "labelZh": "1.8 节与例 1.34（初等函数自然定义域总表与约分定义域警示）",
        "labelEn": "Section 1.8 & Example 1.34 (Elementary Functions, Natural Domains & Cancellation Warning)"
      },
      {
        "id": "mfc:ch1:2810f3b1",
        "chapter": "ch1",
        "sectionId": "1.8",
        "ref": "ch1 Sec 1.8 / Notes Sec 1.9 (Def 1.35, Prop 1.36, Rem 1.37, Thm 1.38); Notes Ch 1 (pp. 2–14 / PDF pp. 8–20)",
        "labelZh": "定义 1.35、命题 1.36、注记 1.37 与定理 1.38（ℤ、ℚ 的可数性与 ℝ 的不可数性）",
        "labelEn": "Definition 1.35, Proposition 1.36, Remark 1.37 & Theorem 1.38 (Countability of ℤ, ℚ & Uncountability of ℝ)"
      },
      {
        "id": "mfc:ch2:0463250f",
        "chapter": "ch2",
        "sectionId": "2.1",
        "ref": "ch2 Sec 2.1 (Defs 2.1–2.2, Rem 2.7); Notes Ch 2 (pp. 16–26 / PDF pp. 22–32)",
        "labelZh": "定义 2.1–2.2 与注记 2.7（数列与值集辨析、ε–N 收敛定义及有限项无关性）",
        "labelEn": "Definitions 2.1–2.2 & Remark 2.7 (Sequences vs. Sets, ε–N Convergence & Finite Changes)"
      },
      {
        "id": "mfc:ch2:43933bd7",
        "chapter": "ch2",
        "sectionId": "2.1",
        "ref": "ch2 Sec 2.1 (Exs 2.3–2.5, Prop 2.6); Notes Ch 2 (pp. 16–26 / PDF pp. 22–32)",
        "labelZh": "例 2.3–2.5 与命题 2.6（三个标准 ε–N 证明示范与 (-1)^n 发散的反证法）",
        "labelEn": "Examples 2.3–2.5 & Proposition 2.6 (Three Direct ε–N Proofs + Divergence of (-1)^n)"
      },
      {
        "id": "mfc:ch2:26bc061f",
        "chapter": "ch2",
        "sectionId": "2.5",
        "ref": "ch2 Sec 2.5 (Thm 2.9, Def 2.10, Thm 2.11); Notes Ch 2 (pp. 16–26 / PDF pp. 22–32)",
        "labelZh": "定理 2.9、定义 2.10 与定理 2.11（极限唯一性与收敛数列必有界）",
        "labelEn": "Theorem 2.9, Definition 2.10 & Theorem 2.11 (Uniqueness of Limits & Convergent ⟹ Bounded)"
      },
      {
        "id": "mfc:ch2:70c65cb8",
        "chapter": "ch2",
        "sectionId": "2.5",
        "ref": "ch2 Sec 2.5 / Notes Sec 2.6 (Thm 2.12, Exs 2.13–2.14); Notes Ch 2 (pp. 16–26 / PDF pp. 22–32)",
        "labelZh": "定理 2.12 与例 2.13–2.14（数列极限四则运算法则与有理分式求极限规范）",
        "labelEn": "Theorem 2.12 & Examples 2.13–2.14 (Algebra of Sequence Limits & Rational Sequences)"
      },
      {
        "id": "mfc:ch2:26fa04de",
        "chapter": "ch2",
        "sectionId": "2.7",
        "ref": "ch2 Sec 2.7 (Prop 2.16, Thm 2.18, Ex 2.19, Rem 2.20); Notes Ch 2 (pp. 16–26 / PDF pp. 22–32)",
        "labelZh": "命题 2.16、定理 2.18、例 2.19 与注记 2.20（保序性与夹逼定理）",
        "labelEn": "Proposition 2.16, Theorem 2.18, Example 2.19 & Remark 2.20 (Order Preservation & Squeeze Theorem)"
      },
      {
        "id": "mfc:ch2:727ca2f4",
        "chapter": "ch2",
        "sectionId": "2.7",
        "ref": "ch2 Sec 2.7 / Notes Sec 2.8 (Def 2.22, Prop 2.24, Ex 2.25); Notes Ch 2 (pp. 16–26 / PDF pp. 22–32)",
        "labelZh": "定义 2.22、命题 2.24 与例 2.25（趋于正负无穷的定义、倒数性质与等比数列全分类）",
        "labelEn": "Definition 2.22, Proposition 2.24 & Example 2.25 (Divergence to ±∞ & Geometric Sequence r^n)"
      },
      {
        "id": "mfc:ch3:adec9b7c",
        "chapter": "ch3",
        "sectionId": "3.1",
        "ref": "ch3 Sec 3.1 (Defs 3.1–3.2, Exs 3.3–3.4, Thm 3.5); Notes Ch 3 (pp. 27–43 / PDF pp. 33–49)",
        "labelZh": "定义 3.1–3.2、例 3.3–3.4 与定理 3.5（聚点、去心 ε–δ 极限、二次函数放缩与唯一性）",
        "labelEn": "Definitions 3.1–3.2, Examples 3.3–3.4 & Theorem 3.5 (Accumulation Point, ε–δ Limit & Uniqueness)"
      },
      {
        "id": "mfc:ch3:c636bfdd",
        "chapter": "ch3",
        "sectionId": "3.1",
        "ref": "ch3 Sec 3.1 / Notes Sec 3.3 (Def 3.6, Thm 3.7, Ex 3.8); Notes Ch 3 (pp. 27–43 / PDF pp. 33–49)",
        "labelZh": "定义 3.6、定理 3.7 与例 3.8（左极限、右极限与双侧极限存在充要条件）",
        "labelEn": "Definition 3.6, Theorem 3.7 & Example 3.8 (One-Sided Limits & Two-Sided Equivalence)"
      },
      {
        "id": "mfc:ch3:b45ac632",
        "chapter": "ch3",
        "sectionId": "3.4",
        "ref": "ch3 Sec 3.4 (Prop 3.10, Thm 3.11, Prop 3.12, Rem 3.15); Notes Ch 3 (pp. 27–43 / PDF pp. 33–49)",
        "labelZh": "命题 3.10、定理 3.11、函数夹逼定理、命题 3.12 与注记 3.15（局部有界性、极限法则与直接代值边界）",
        "labelEn": "Proposition 3.10, Theorem 3.11, Function Squeeze, Proposition 3.12 & Remark 3.15 (Toolkit & 0/0 Cancellation)"
      },
      {
        "id": "mfc:ch3:c34ffb54",
        "chapter": "ch3",
        "sectionId": "3.6",
        "ref": "ch3 Sec 3.6 (Def 3.17, Prop 3.18, Thm 3.21); Notes Ch 3 (pp. 27–43 / PDF pp. 33–49)",
        "labelZh": "定义 3.17、命题 3.18 与定理 3.21（连续性的 ε–δ 定义、聚点判别与海涅序列判别定理）",
        "labelEn": "Definition 3.17, Proposition 3.18 & Theorem 3.21 (ε–δ Continuity & Sequential Characterisation)"
      },
      {
        "id": "mfc:ch3:0a199849",
        "chapter": "ch3",
        "sectionId": "3.6",
        "ref": "ch3 Sec 3.6 / Notes Sec 3.8–3.10 (Thms 3.23–3.27, Exs 3.29–3.31, Rems 3.32–3.33); Notes pp. 37–40 (PDF pp. 43–46)",
        "labelZh": "定理 3.23–3.27 与注记 3.32–3.33（连续函数运算、最值定理、反函数连续定理与间断点分类）",
        "labelEn": "Theorems 3.23–3.27 & Remarks 3.32–3.33 (Building Continuous Functions, EVT, Inverses & Discontinuities)"
      },
      {
        "id": "mfc:ch3:1bd87336",
        "chapter": "ch3",
        "sectionId": "3.11",
        "ref": "ch3 Sec 3.11 (Defs 3.35–3.36, Ex 3.37, Prop 3.39); Notes Sec 3.11, pp. 40–43 (PDF pp. 46–49)",
        "labelZh": "定义 3.35–3.36、基本初等渐近极限与命题 3.39（含 ±∞ 的极限与连续穿极限）",
        "labelEn": "Definitions 3.35–3.36, Standard Asymptotics & Proposition 3.39 (Limits Involving ±∞)"
      },
      {
        "id": "mfc:ch4:e56e4a49",
        "chapter": "ch4",
        "sectionId": "4.1",
        "ref": "ch4 Sec 4.1 (Defs 4.1–4.2, Exs 4.3–4.5, Prop 4.6); Notes Ch 4 (pp. 45–57 / PDF pp. 51–63)",
        "labelZh": "定义 4.1–4.2、例 4.3–4.5 与命题 4.6（差商、导数第一性原理、切线方程与正整数幂法则）",
        "labelEn": "Definitions 4.1–4.2, Examples 4.3–4.5 & Proposition 4.6 (Difference Quotient, Derivative & Positive-Integer Power Rule)"
      },
      {
        "id": "mfc:ch4:e3816e98",
        "chapter": "ch4",
        "sectionId": "4.1",
        "ref": "ch4 Sec 4.1 / Notes Sec 4.2 (Thm 4.7, Ex 4.8); Notes Ch 4 (pp. 45–57 / PDF pp. 51–63)",
        "labelZh": "定理 4.7 与例 4.8（可导必连续定理、逆否判别与绝对值 |x| 尖点反例）",
        "labelEn": "Theorem 4.7 & Example 4.8 (Differentiability Implies Continuity & The |x| Corner Counterexample)"
      },
      {
        "id": "mfc:ch4:91211926",
        "chapter": "ch4",
        "sectionId": "4.3",
        "ref": "ch4 Sec 4.3 (Exs 4.9, 4.11, Prop 4.10, Thm 4.12); Notes Ch 4 (pp. 45–57 / PDF pp. 51–63)",
        "labelZh": "例 4.9、4.11、命题 4.10 与定理 4.12（基本指数/三角极限与初等函数导数标准表）",
        "labelEn": "Examples 4.9, 4.11, Proposition 4.10 & Theorem 4.12 (Fundamental Limits & Standard Derivatives)"
      },
      {
        "id": "mfc:ch4:b54ac120",
        "chapter": "ch4",
        "sectionId": "4.3",
        "ref": "ch4 Sec 4.3 / Notes Sec 4.4 (Thms 4.13, 4.15, 4.17); Notes Ch 4 (pp. 45–57 / PDF pp. 51–63)",
        "labelZh": "定理 4.13、4.15 与 4.17（求导线性性质、乘积法则与商法则）",
        "labelEn": "Theorems 4.13, 4.15 & 4.17 (Linearity, Product Rule & Quotient Rule)"
      },
      {
        "id": "mfc:ch4:6bf7aad0",
        "chapter": "ch4",
        "sectionId": "4.5",
        "ref": "ch4 Sec 4.5 (Thm 4.21, Exs 4.22–4.27, Rem 4.28); Notes Ch 4 (pp. 45–57 / PDF pp. 51–63)",
        "labelZh": "定理 4.21、例 4.22–4.27 与注记 4.28（链式法则、约分定义域守恒与三大常见误区）",
        "labelEn": "Theorem 4.21, Examples 4.22–4.27 & Remark 4.28 (Chain Rule, Domain Guard & Common Pitfalls)"
      },
      {
        "id": "mfc:ch5:2d62dabd",
        "chapter": "ch5",
        "sectionId": "5.1",
        "ref": "ch5 Sec 5.1 (Thm 5.1, Exs 5.2–5.3); Notes Ch 5 (pp. 58–71 / PDF pp. 64–77)",
        "labelZh": "定理 5.1 与例 5.2–5.3（反函数求导定理及其严格证明、自然对数导数推导）",
        "labelEn": "Theorem 5.1 & Examples 5.2–5.3 (Inverse Function Derivative Theorem & (log x)' = 1/x)"
      },
      {
        "id": "mfc:ch5:35c6d5b0",
        "chapter": "ch5",
        "sectionId": "5.1",
        "ref": "ch5 Sec 5.1 (Inverse Trig Derivatives, Ex 5.4, Rem 5.5); Notes Ch 5 (pp. 58–71 / PDF pp. 64–77)",
        "labelZh": "三大反三角函数导数推导、例 5.4 复合定义域收缩与注记 5.5",
        "labelEn": "Inverse Trigonometric Derivatives, Example 5.4 & Remark 5.5"
      },
      {
        "id": "mfc:ch5:d6f98e92",
        "chapter": "ch5",
        "sectionId": "5.2",
        "ref": "ch5 Sec 5.2 (Thm 5.6, Rem 5.7); Notes Sec 5.2, pp. 61–62 (PDF pp. 67–68)",
        "labelZh": "定理 5.6 与注记 5.7（洛必达法则、动笔前四项核查清单与防循环论证禁令）",
        "labelEn": "Theorem 5.6 & Remark 5.7 (L'Hôpital's Rule, 4 Mandatory Checks & Circularity Ban)"
      },
      {
        "id": "mfc:ch5:0de2c28d",
        "chapter": "ch5",
        "sectionId": "5.2",
        "ref": "ch5 Sec 5.2 (Exs 5.8–5.15); Notes pp. 62–64 (PDF pp. 68–70)",
        "labelZh": "例 5.8–5.15 全景实战（多次洛必达、非未定式假动作陷阱、0·∞ 与幂指未定式化归）",
        "labelEn": "Examples 5.8–5.15 (Repeated L'Hôpital, Non-Indeterminate Traps, 0·∞ & Power Forms)"
      },
      {
        "id": "mfc:ch5:ea2bfaa5",
        "chapter": "ch5",
        "sectionId": "5.3",
        "ref": "ch5 Sec 5.3 (Exs 5.17–5.18, Rem 5.19); Notes Ch 5 (pp. 58–71 / PDF pp. 64–77)",
        "labelZh": "5.3 节与例 5.17–5.18、注记 5.19（隐函数求导三步标准流程与曲线点核验）",
        "labelEn": "Section 5.3 & Examples 5.17–5.18, Remark 5.19 (Implicit Differentiation Workflow)"
      },
      {
        "id": "mfc:ch5:c8d09886",
        "chapter": "ch5",
        "sectionId": "5.3",
        "ref": "ch5 Sec 5.3 / Notes Sec 5.4 (Exs 5.20–5.22); Notes Ch 5 (pp. 58–71 / PDF pp. 64–77)",
        "labelZh": "5.4 节与例 5.20–5.22（一般指数导数、实指数幂法则与对数求导法）",
        "labelEn": "Section 5.4 & Examples 5.20–5.22 (General Exponentials, Real Powers & Logarithmic Differentiation)"
      },
      {
        "id": "mfc:ch5:ccb422b3",
        "chapter": "ch5",
        "sectionId": "5.5",
        "ref": "ch5 Sec 5.5 (Def 5.24, Exs 5.25–5.27); Notes Ch 5 (pp. 58–71 / PDF pp. 64–77)",
        "labelZh": "定义 5.24 与例 5.25–5.27（参数求导公式、消参对比与单位圆铅直切线）",
        "labelEn": "Definition 5.24 & Examples 5.25–5.27 (Parametric Tangent Formula & Unit Circle)"
      },
      {
        "id": "mfc:ch6:3afd1a02",
        "chapter": "ch6",
        "sectionId": "6.1",
        "ref": "ch6 Sec 6.1 (Thm 6.1, Defs 6.2–6.4; Rolle & MVT enrichment); Notes Ch 6 (pp. 72–79 / PDF pp. 78–85)",
        "labelZh": "罗尔定理、拉格朗日中值定理、定理 6.1 与定义 6.2–6.4（导数符号单调性定理、局部/全局极值与驻点/临界点）",
        "labelEn": "Rolle's Theorem, Mean Value Theorem, Theorem 6.1 & Definitions 6.2–6.4 (Monotonicity, Extrema & Critical Points)"
      },
      {
        "id": "mfc:ch6:d5b03013",
        "chapter": "ch6",
        "sectionId": "6.1",
        "ref": "ch6 Sec 6.1 / Notes Sec 6.1–6.2 (Thms 6.5, 6.7, 6.9, Exs 6.6, 6.8, 6.10); Notes pp. 73–75 (PDF pp. 79–81)",
        "labelZh": "定理 6.5、6.7、6.9 与例 6.6、6.8、6.10（费马定理、一阶变号判别法与二阶导判别法）",
        "labelEn": "Theorems 6.5, 6.7, 6.9 & Examples 6.6, 6.8, 6.10 (Fermat, 1st & 2nd Derivative Tests)"
      },
      {
        "id": "mfc:ch6:0ff2725f",
        "chapter": "ch6",
        "sectionId": "6.3",
        "ref": "ch6 Sec 6.3 (Exs 6.11–6.13); Notes Sec 6.2–6.4, pp. 75–79 (PDF pp. 81–85)",
        "labelZh": "6.3 节与例 6.11–6.13（凹凸性判别、完整作图清单与闭区间全局最值三类候选点）",
        "labelEn": "Section 6.3 & Examples 6.11–6.13 (Convexity, Curve Analysis & Closed-Interval Candidates)"
      },
      {
        "id": "mfc:ch6:bbb4059a",
        "chapter": "ch6",
        "sectionId": "6.3",
        "ref": "ch6 Sec 6.3 / Notes Sec 6.4 (Exs 6.15–6.19); Notes Ch 6 (pp. 72–79 / PDF pp. 78–85)",
        "labelZh": "6.4 节与例 6.15–6.19（Week 2 求导与极限方法选择总决策树）",
        "labelEn": "Section 6.4 & Examples 6.15–6.19 (Strategic Method Selection Playbook)"
      },
      {
        "id": "mfc:ch7:54339100",
        "chapter": "ch7",
        "sectionId": "7.1",
        "ref": "ch7 Sec 7.1 (Def 7.1, Eq 7.1); Notes pp. 80–81 (PDF pp. 86–87)",
        "labelZh": "高阶导数记号、系数唯一性与定义 7.1（泰勒多项式与麦克劳林多项式，讲义 pp. 80–81）",
        "labelEn": "Higher Derivatives, Coefficient Uniqueness & Definition 7.1 (Taylor Polynomial, Notes pp. 80–81)"
      },
      {
        "id": "mfc:ch7:36aa2380",
        "chapter": "ch7",
        "sectionId": "7.1",
        "ref": "ch7 Sec 7.1 (Exs 7.3–7.6, Fig 7.1); Notes pp. 81–82 (PDF pp. 87–88)",
        "labelZh": "例 7.3–7.6 —— 标准麦克劳林展开、非零中心展开与数值近似（讲义 pp. 81–82）",
        "labelEn": "Examples 7.3–7.6 — Standard Maclaurin & Nonzero-Centre Expansions (Notes pp. 81–82)"
      },
      {
        "id": "mfc:ch7:9515a1fb",
        "chapter": "ch7",
        "sectionId": "7.1",
        "ref": "ch7 Sec 7.1 (Rem 7.2); Notes pp. 81–82 (PDF pp. 87–88)",
        "labelZh": "注记 7.2 与边界反例 —— 有限多项式绝非无穷级数、非零中心常见错解诊断（讲义 pp. 81–82）",
        "labelEn": "Remark 7.2 & Counterexample — Finite Polynomials vs. Infinite Series & Nonzero-Centre Diagnostics (Notes pp. 81–82)"
      },
      {
        "id": "mfc:ch7:5cd84c16",
        "chapter": "ch7",
        "sectionId": "7.2",
        "ref": "ch7 Sec 7.2 (Def 7.8, Thm 7.9, Eqs 7.2–7.4, Fig 7.2); Notes p. 83 (PDF p. 89)",
        "labelZh": "定义 7.8 与定理 7.9 —— 泰勒余项与带拉格朗日余项的泰勒定理（讲义 p. 83）",
        "labelEn": "Definition 7.8 & Theorem 7.9 — Taylor Remainder & Lagrange Remainder Formula (Notes p. 83)"
      },
      {
        "id": "mfc:ch7:800e484a",
        "chapter": "ch7",
        "sectionId": "7.2",
        "ref": "ch7 Sec 7.2 (Cor 7.10, Cond 7.11, Rem 7.12, Exs 7.13–7.14, Eq 7.5); Notes pp. 83–84 (PDF pp. 89–90)",
        "labelZh": "推论 7.10、条件 7.11、注记 7.12 与例 7.13–7.14 —— 拉格朗日误差上界、EVT 保证与对称升阶（讲义 pp. 83–84）",
        "labelEn": "Corollary 7.10, Condition 7.11, Remark 7.12 & Examples 7.13–7.14 — Lagrange Error Bound & Parity Bonus (Notes pp. 83–84)"
      },
      {
        "id": "mfc:ch7:79dac85f",
        "chapter": "ch7",
        "sectionId": "7.3",
        "ref": "ch7 Sec 7.3 (Def 7.16, Ex 7.17, Eq 7.6); Notes p. 85 (PDF p. 91)",
        "labelZh": "定义 7.16 与例 7.17 —— 零点与 a 点附近的大 O 记号及无极限反例（讲义 p. 85）",
        "labelEn": "Definition 7.16 & Example 7.17 — Big-O Notation Near Zero and Near a (Notes p. 85)"
      },
      {
        "id": "mfc:ch7:6b6a395a",
        "chapter": "ch7",
        "sectionId": "7.3",
        "ref": "ch7 Sec 7.3 (Prop 7.18, Eq 7.7, Fig 7.3); Notes pp. 85–87 (PDF pp. 91–93)",
        "labelZh": "命题 7.18 与大 O 运算法则 —— 线性性、指数弱化、步长缩放、除 h 降阶与泰勒余项阶（讲义 pp. 85–87）",
        "labelEn": "Proposition 7.18 & Structural Big-O Rules — Linearity, Scaling, Division & Remainder Order (Notes pp. 85–87)"
      },
      {
        "id": "mfc:ch7:2f305e03",
        "chapter": "ch7",
        "sectionId": "7.3",
        "ref": "ch7 Sec 7.3 (Exer 7.20, Eq 7.8); Notes pp. 87–88 (PDF pp. 93–94) & Wk3 Sem 1 Slide 3",
        "labelZh": "Richardson 外推法 —— 线性组合双步长消去主误差项（讲义 pp. 87–88 & Week 3 Seminar 1 第 3 页）",
        "labelEn": "Richardson Extrapolation — Cancelling Leading Error Terms (Notes pp. 87–88 & Week 3 Seminar 1 Slide 3)"
      },
      {
        "id": "mfc:ch8:9f2df6d5",
        "chapter": "ch8",
        "sectionId": "8.1a",
        "ref": "ch8 Sec 8.1a (Defs 8.1–8.2, Figs 8.1–8.3); Notes pp. 90–91 (PDF pp. 96–97)",
        "labelZh": "定义 8.1–8.2 —— 区间分割、闭子区间确界与达布上下和（讲义 pp. 90–91 / PDF pp. 96–97）",
        "labelEn": "Definitions 8.1–8.2 — Partitions, Subinterval Bounds & Darboux Sums (Notes pp. 90–91 / PDF pp. 96–97)"
      },
      {
        "id": "mfc:ch8:e1f571aa",
        "chapter": "ch8",
        "sectionId": "8.1b",
        "ref": "ch8 Sec 8.1b (Defs 8.3–8.4, Thm 8.5); Notes p. 92 (PDF p. 98)",
        "labelZh": "定义 8.3–8.4 与定理 8.5 —— 下积分、上积分、黎曼可积与达布判据（讲义 p. 92 / PDF p. 98）",
        "labelEn": "Definitions 8.3–8.4 & Theorem 8.5 — Lower/Upper Integrals, Integrability & Darboux Criterion (Notes p. 92 / PDF p. 98)"
      },
      {
        "id": "mfc:ch8:9a66ee90",
        "chapter": "ch8",
        "sectionId": "8.1b",
        "ref": "ch8 Sec 8.1b (Exs 8.6–8.7, Thm 8.8); Notes pp. 92–93 (PDF pp. 98–99)",
        "labelZh": "例 8.6–8.7 与定理 8.8 —— 定义法求定积分示范与闭区间连续函数可积定理（讲义 pp. 92–93 / PDF pp. 98–99）",
        "labelEn": "Examples 8.6–8.7 & Theorem 8.8 — First-Principles Evaluations & Continuous Integrability (Notes pp. 92–93 / PDF pp. 98–99)"
      },
      {
        "id": "mfc:ch8:b7a35fe6",
        "chapter": "ch8",
        "sectionId": "8.2",
        "ref": "ch8 Sec 8.2 (Def 8.10, Prop 8.11, Rem 8.12 Non-examinable); Notes pp. 94–95 (PDF pp. 100–101)",
        "labelZh": "定义 8.10、命题 8.11 与注记 8.12 —— 狄利克雷函数不可积证明与勒贝格积分前瞻（讲义 pp. 94–95 / PDF pp. 100–101）",
        "labelEn": "Definition 8.10, Proposition 8.11 & Remark 8.12 — Non-Integrability of the Dirichlet Function (Notes pp. 94–95 / PDF pp. 100–101)"
      },
      {
        "id": "mfc:ch8:97030f25",
        "chapter": "ch8",
        "sectionId": "8.2",
        "ref": "ch8 Sec 8.2 (Thm 8.13, Eqs 8.1–8.4); Notes pp. 95–96 (PDF pp. 101–102)",
        "labelZh": "定理 8.13、定向约定 (8.3) 与绝对值估计式 (8.4) —— 黎曼积分基本性质（讲义 pp. 95–96 / PDF pp. 101–102）",
        "labelEn": "Theorem 8.13, Orientation (8.3) & Modulus Bound (8.4) — Elementary Integral Properties (Notes pp. 95–96 / PDF pp. 101–102)"
      },
      {
        "id": "mfc:ch8:3e0dcf3f",
        "chapter": "ch8",
        "sectionId": "8.2",
        "ref": "ch8 Sec 8.2 (Prop 8.14, Ex 8.15, Eq 8.5, Fig 8.4); Notes pp. 96–97 (PDF pp. 102–103)",
        "labelZh": "命题 8.14 与例 8.15 —— 改变单点/有限点取值不改变积分及阶梯函数可积性（讲义 pp. 96–97 / PDF pp. 102–103）",
        "labelEn": "Proposition 8.14 & Example 8.15 — Point Modifications & Step Functions (Notes pp. 96–97 / PDF pp. 102–103)"
      },
      {
        "id": "mfc:ch8:0bfe1cd0",
        "chapter": "ch8",
        "sectionId": "8.2",
        "ref": "ch8 Sec 8.2 (Examiner Feedback Diagnostics 2018–2026); Notes pp. 90–97 (PDF pp. 96–103)",
        "labelZh": "考官 Feedback 错解诊断 —— 三大高频失分陷阱与可积性逻辑全图",
        "labelEn": "Examiner Feedback Diagnostics — Three Classic Traps & Integrability Implications Map"
      },
      {
        "id": "mfc:ch9:ca446c02",
        "chapter": "ch9",
        "sectionId": "9.1",
        "ref": "ch9 Sec 9.1 (Eq 9.1, Thm 9.1 FTC Part I, Fig 9.1); Notes pp. 98–99 (PDF pp. 104–105)",
        "labelZh": "累积函数（式 9.1）、Lipschitz 连续性、定理 9.1（微积分基本定理第一部分，第 98–99 页）与复合变限链式法则",
        "labelEn": "Accumulation Function (Eq. 9.1), Lipschitz Continuity, Theorem 9.1 (FTC Part I, pp. 98–99) & Variable-Bounds Chain Rule"
      },
      {
        "id": "mfc:ch9:896a189f",
        "chapter": "ch9",
        "sectionId": "9.2",
        "ref": "ch9 Sec 9.2 (Def 9.2, Thm 9.3 FTC Part II, Eq 9.2, Exs 9.4–9.5); Notes pp. 100–101 (PDF pp. 106–107)",
        "labelZh": "定义 9.2（开区间原函数）、不定积分与定积分辨析及定理 9.3（微积分基本定理第二部分 / 牛顿–莱布尼茨公式，第 100–101 页）",
        "labelEn": "Definition 9.2 (Antiderivative), Indefinite vs Definite Integrals & Theorem 9.3 (FTC Part II / Newton–Leibniz Formula, pp. 100–101)"
      },
      {
        "id": "mfc:ch9:14016902",
        "chapter": "ch9",
        "sectionId": "9.2",
        "ref": "ch9 Sec 9.2 (Exs 9.6–9.7, Figs 9.2–9.3); Notes pp. 101–102 (PDF pp. 107–108) & Wk3 Sem 2 Slide 2",
        "labelZh": "例 9.6 与例 9.7 双反例精析 —— 跳跃间断尖角不可导 vs 单点脉冲可导但导数失配（第 101–102 页 · Seminar 2 第 2 页）",
        "labelEn": "Examples 9.6 & 9.7 Dual Counterexamples — Jump Corner vs Single-Point Spike (pp. 101–102 · Wk3 Sem 2 Slide 2)"
      },
      {
        "id": "mfc:ch9:ab1a5fa0",
        "chapter": "ch9",
        "sectionId": "9.3",
        "ref": "ch9 Sec 9.3 (Defs 9.10, 9.13, Exs 9.11, 9.14, Eq 9.3, Fig 9.4); Notes pp. 103–105 (PDF pp. 109–111)",
        "labelZh": "定义 9.10 与定义 9.13 —— 无穷区间反常积分与全实轴独立拆分定义（第 103–105 页）",
        "labelEn": "Definitions 9.10 & 9.13 — Improper Integrals on Unbounded Intervals & Over the Real Line (pp. 103–105)"
      },
      {
        "id": "mfc:ch9:d9c2bd1c",
        "chapter": "ch9",
        "sectionId": "9.3",
        "ref": "ch9 Sec 9.3 (Ex 9.12, Eq 9.4); Notes p. 104 (PDF p. 110) & Wk3 Sem 2 Slide 3",
        "labelZh": "例 9.12 与判据式 (9.4) —— 无穷远幂函数反常积分收敛充要阈值 p > 1（第 104 页 · Seminar 2 第 3 页）",
        "labelEn": "Example 9.12 & Equation (9.4) — Infinite-Tail Power Threshold p > 1 (p. 104 · Wk3 Sem 2 Slide 3)"
      },
      {
        "id": "mfc:ch9:5ba4bc7d",
        "chapter": "ch9",
        "sectionId": "9.3",
        "ref": "ch9 Sec 9.3 (Defs 9.15, 9.17, Ex 9.16, Eqs 9.5–9.6, Fig 9.5); Notes pp. 105–106 (PDF pp. 111–112)",
        "labelZh": "定义 9.15、定义 9.17、例 9.16 与判据式 (9.6) —— 端点/内部无界瑕积分与零点幂奇点阈值 p < 1（第 105–106 页）",
        "labelEn": "Definitions 9.15 & 9.17, Example 9.16 & Equation (9.6) — Endpoint/Interior Singularities & Zero Power Threshold p < 1 (pp. 105–106)"
      },
      {
        "id": "mfc:ch9:fefb7c9a",
        "chapter": "ch9",
        "sectionId": "9.3",
        "ref": "ch9 Sec 9.3 (Exer 9.18(6,9) & 2019–20 Q11a Feedback); Notes pp. 103–107 (PDF pp. 109–113)",
        "labelZh": "反常积分三大红线禁忌（讲义第 103–107 页 & 2019–20 真题 Q11(a) 考官点名警告）",
        "labelEn": "Three Red-Line Prohibitions in Improper Integrals (Notes pp. 103–107 & 2019–20 Q11(a) Examiner Feedback)"
      },
      {
        "id": "mfc:ch10:4048794e",
        "chapter": "ch10",
        "sectionId": "10.1",
        "ref": "ch10 Sec 10.1 (Def 10.1, Eq 10.1); Notes pp. 108–109 (PDF pp. 114–115)",
        "labelZh": "定义 10.1 与式 (10.1) —— 开区间上的不定积分、连通区间唯一性与不连通域双常数警示（讲义 pp. 108–109）",
        "labelEn": "Definition 10.1 & Equation (10.1) — Indefinite Integrals, Interval Uniqueness & Disconnected Domains (pp. 108–109)"
      },
      {
        "id": "mfc:ch10:c47eb1cb",
        "chapter": "ch10",
        "sectionId": "10.1",
        "ref": "ch10 Sec 10.1 (Unnumbered Primitive Table); Notes p. 109 (PDF p. 115)",
        "labelZh": "八大基本原函数标准表与适用定义域守恒（讲义 p. 109）",
        "labelEn": "Elementary Primitives Table & Domain Guards (Lecture Notes p. 109)"
      },
      {
        "id": "mfc:ch10:2411735e",
        "chapter": "ch10",
        "sectionId": "10.2",
        "ref": "ch10 Sec 10.2 (Thm 10.2, Eq 10.2); Notes p. 110 (PDF p. 116)",
        "labelZh": "定理 10.2 与式 (10.2) —— 换元积分定理、复合函数形式与微分记号本质（讲义 p. 110）",
        "labelEn": "Theorem 10.2 & Equation (10.2) — Substitution Theorem, Composition Form & Differential Shorthand (p. 110)"
      },
      {
        "id": "mfc:ch10:3517831e",
        "chapter": "ch10",
        "sectionId": "10.2",
        "ref": "ch10 Sec 10.2 (Exs 10.3–10.5); Notes pp. 111–112 (PDF pp. 117–118)",
        "labelZh": "例 10.3–10.5 精讲、非单射合法换元算例与“换元忘换限”错解诊断（讲义 pp. 111–112）",
        "labelEn": "Examples 10.3–10.5, Non-Injective Substitution & Bound-Mismatch Diagnosis (pp. 111–112)"
      },
      {
        "id": "mfc:ch10:6f117d5f",
        "chapter": "ch10",
        "sectionId": "10.3",
        "ref": "ch10 Sec 10.3 (Thm 10.8, Eq 10.3, Exs 10.9–10.12); Notes pp. 112–114 (PDF pp. 118–120)",
        "labelZh": "定理 10.8、式 (10.3) 与四大选因子策略 —— 例 10.9–10.12 与循环回代法（讲义 pp. 112–114）",
        "labelEn": "Theorem 10.8, Equation (10.3) & Factor-Selection Strategies — Examples 10.9–10.12 & Cyclic Parts (pp. 112–114)"
      },
      {
        "id": "mfc:ch10:d4493f01",
        "chapter": "ch10",
        "sectionId": "10.3",
        "ref": "ch10 Sec 10.3 (Ex 10.13); Notes p. 114 (PDF p. 120)",
        "labelZh": "例 10.13 核心警示 —— 反常积分中的分部积分：必须先截断闭区间，再用洛必达求边界极限！（讲义 p. 114）",
        "labelEn": "Example 10.13 — Integration by Parts Inside Improper Integrals: Truncate First, Limit Second! (p. 114)"
      },
      {
        "id": "mfc:ch10:bb417bb8",
        "chapter": "ch10",
        "sectionId": "10.4",
        "ref": "ch10 Sec 10.4 (Def 10.17, Fig 10.1, Exs 10.18–10.21); Notes pp. 115–118 (PDF pp. 121–124)",
        "labelZh": "定义 10.17、图 10.1 七步标准流程与部分分式模板 —— 例 10.18–10.21 精讲（讲义 pp. 115–118）",
        "labelEn": "Definition 10.17, Figure 10.1 & Partial-Fraction Templates — Examples 10.18–10.21 (pp. 115–118)"
      },
      {
        "id": "mfc:ch10:3bc37ee4",
        "chapter": "ch10",
        "sectionId": "10.4",
        "ref": "ch10 Sec 10.4 (Thm 10.22, Ex 10.23); Notes pp. 118–119 (PDF pp. 124–125)",
        "labelZh": "定理 10.22 与例 10.23 —— 有理函数区间内必有初等原函数，但严禁跨极点代值！（讲义 pp. 118–119）",
        "labelEn": "Theorem 10.22 & Example 10.23 — Rational Primitives Exist Componentwise, NEVER Across a Pole! (pp. 118–119)"
      },
      {
        "id": "mfc:ch11:b8bff5c5",
        "chapter": "ch11",
        "sectionId": "11.1",
        "ref": "ch11 Sec 11.1 (Eq 11.1, Exs 11.1–11.2); Notes pp. 120–121 (PDF pp. 126–127)",
        "labelZh": "降幂公式 (11.1)、正余弦乘幂奇偶拆分策略、例 11.1–11.2 与 Wallis 递推公式（讲义 pp. 120–121）",
        "labelEn": "Equation (11.1), Parity Strategy for sin^m x cos^n x, Examples 11.1–11.2 & Wallis Reduction (pp. 120–121)"
      },
      {
        "id": "mfc:ch11:96e6a6c5",
        "chapter": "ch11",
        "sectionId": "11.1",
        "ref": "ch11 Sec 11.1 (Exs 11.3–11.4, Exer 11.5(7)); Notes pp. 121–122 (PDF pp. 127–128)",
        "labelZh": "正割与反余弦辨析、例 11.3–11.4（∫ tan x dx 为何必加绝对值）与 ∫ sec x dx（讲义 pp. 121–122）",
        "labelEn": "Secant vs. Arccosine, Examples 11.3–11.4 (∫ tan x dx = -log|cos x| + C) & ∫ sec x dx (pp. 121–122)"
      },
      {
        "id": "mfc:ch11:8ded5e77",
        "chapter": "ch11",
        "sectionId": "11.2",
        "ref": "ch11 Sec 11.2 (Unnumbered Branch Rule for x = sin t); Notes p. 122 (PDF p. 128)",
        "labelZh": "三角换元 x = sin t 的开分支准则 —— 为什么必须锁定 (-π/2, π/2) 与错误分支符号反例（讲义 p. 122）",
        "labelEn": "Branch Rule for x = sin t — Why t ∈ (-π/2, π/2) Is Mandatory & Wrong-Branch Counterexample (p. 122)"
      },
      {
        "id": "mfc:ch11:9a11f1c3",
        "chapter": "ch11",
        "sectionId": "11.2",
        "ref": "ch11 Sec 11.2 (Exs 11.6–11.7); Notes pp. 122–123 (PDF pp. 128–129)",
        "labelZh": "例 11.6 与例 11.7 —— 导出 arcsin x、端点 x = 1 左极限瑕积分与圆面积原函数（讲义 pp. 122–123）",
        "labelEn": "Examples 11.6 & 11.7 — Recovering arcsin x, Improper Limit b → 1⁻ & Area Primitive ∫ √(1-x²) dx (pp. 122–123)"
      },
      {
        "id": "mfc:ch11:066152a7",
        "chapter": "ch11",
        "sectionId": "11.3",
        "ref": "ch11 Sec 11.3 (Def 11.9, Eq 11.2, Fig 11.1); Notes pp. 124–125 (PDF pp. 130–131)",
        "labelZh": "定义 11.9、基本恒等式 (11.2)、图 11.1 单调渐近性质与双曲导数/原函数公式（讲义 pp. 124–125）",
        "labelEn": "Definition 11.9, Equation (11.2), Figure 11.1 Properties & Basic Hyperbolic Calculus (pp. 124–125)"
      },
      {
        "id": "mfc:ch11:42d15fa4",
        "chapter": "ch11",
        "sectionId": "11.3",
        "ref": "ch11 Sec 11.3 (Ex 11.10, Eq 11.3); Notes pp. 125–126 (PDF pp. 131–132)",
        "labelZh": "例 11.10 与式 (11.3) —— 双曲换元 x = sinh t 与全实轴对数原函数 log(x + √(1+x²))（讲义 pp. 125–126）",
        "labelEn": "Example 11.10 & Equation (11.3) — Hyperbolic Substitution & Global Primitive log(x + √(1+x²)) (pp. 125–126)"
      },
      {
        "id": "mfc:ch11:a894fd5b",
        "chapter": "ch11",
        "sectionId": "11.4",
        "ref": "ch11 Sec 11.4 (Def 11.12, Prop 11.13); Notes pp. 126–127 (PDF pp. 132–133)",
        "labelZh": "定义 11.12（对称域与奇偶函数）与命题 11.13（仅假设黎曼可积的达布反射积分对称性，讲义 pp. 126–127）",
        "labelEn": "Definition 11.12 (Symmetric Domains & Parity) & Proposition 11.13 (Integral Symmetry via Darboux Sums, pp. 126–127)"
      },
      {
        "id": "mfc:ch11:b90c9fa1",
        "chapter": "ch11",
        "sectionId": "11.4",
        "ref": "ch11 Sec 11.4 (Ex 11.14 & Unnumbered Warning); Notes p. 128 (PDF p. 134)",
        "labelZh": "例 11.14（奇偶拆项法）与两大对称误用红线 —— 发散反常积分与非对称区间（讲义 p. 128）",
        "labelEn": "Example 11.14 (Splitting Mixed Parity) & Two Fatal Symmetry Traps — Divergent Improper Integrals & Asymmetric Bounds (p. 128)"
      },
      {
        "id": "mfc:ch12:5a9eb558",
        "chapter": "ch12",
        "sectionId": "12.1",
        "ref": "ch12 Sec 12.1 (Three Questions & Ex 12.1); Notes pp. 129–130 (PDF pp. 135–136)",
        "labelZh": "定积分三问辨析与例 12.1 —— 高斯积分及精确累积原函数（讲义 pp. 129–130）",
        "labelEn": "Three Distinct Questions & Example 12.1 — The Gaussian Integral (Lecture Notes pp. 129–130)"
      },
      {
        "id": "mfc:ch12:7f78c997",
        "chapter": "ch12",
        "sectionId": "12.1",
        "ref": "ch12 Sec 12.1 (Ex 12.2 & 2018–19 Q11a); Notes p. 130 (PDF p. 136)",
        "labelZh": "例 12.2 与黎曼和收敛定理 —— 单调伸缩误差界与一般连续函数达布夹逼（讲义 p. 130 及 2018–19 Q11a）",
        "labelEn": "Example 12.2 & Riemann-Sum Convergence — Monotone Telescoping Bound & General Continuous Case (p. 130 & 2018–19 Q11a)"
      },
      {
        "id": "mfc:ch12:d9803346",
        "chapter": "ch12",
        "sectionId": "12.2",
        "ref": "ch12 Sec 12.2 (Fig 12.1 & Strategy Table); Notes p. 131 (PDF p. 137)",
        "labelZh": "图 12.1 积分五步检查规程与首步策略速查表（讲义 p. 131）",
        "labelEn": "Figure 12.1 Five-Step Checking Routine & Strategy Menu Table (Lecture Notes p. 131)"
      },
      {
        "id": "mfc:ch12:91fc3df4",
        "chapter": "ch12",
        "sectionId": "12.2",
        "ref": "ch12 Sec 12.2 (Exs 12.4–12.5); Notes pp. 131–132 (PDF pp. 137–138)",
        "labelZh": "例 12.4 与例 12.5 —— 先换元后分部、先奇偶拆分后反正切的多技术串联（讲义 pp. 131–132）",
        "labelEn": "Examples 12.4 & 12.5 — Chaining Substitution with Parts & Symmetry with Inverse Trig (pp. 131–132)"
      },
      {
        "id": "mfc:ch12:c1d785a3",
        "chapter": "ch12",
        "sectionId": "12.3",
        "ref": "ch12 Sec 12.3 (Six Course-Wide Benchmarks); Notes pp. 133–134 (PDF pp. 139–140)",
        "labelZh": "全书六大基准标尺梳理与三维核心对比表（讲义 pp. 133–134）",
        "labelEn": "Six Course-Wide Benchmarks & The Three-Way Integral Contrast Table (Lecture Notes pp. 133–134)"
      },
      {
        "id": "mfc:ch12:948efadc",
        "chapter": "ch12",
        "sectionId": "12.3",
        "ref": "ch12 Sec 12.3 (Ex 12.8 & 2023–24 Q3b); Notes p. 134 (PDF p. 140)",
        "labelZh": "例 12.8 —— 有限阶泰勒多项式与拉格朗日误差界、及非初等累积函数的泰勒展开（讲义 p. 134 及 2023–24 Q3b）",
        "labelEn": "Example 12.8 — Finite Taylor Approximation, Lagrange Error Bound & Accumulation Taylor Bridge (p. 134 & 2023–24 Q3b)"
      },
      {
        "id": "mfc:ch12:3a810eee",
        "chapter": "ch12",
        "sectionId": "12.3",
        "ref": "ch12 Sec 12.3 (Past-Exam Capstones: 2018–19 Q12b & 2019–20 Q12b)",
        "labelZh": "历年综合分析压轴定理 —— 积分型 Cesàro 平均定理（2018–19 Q12b）与黎曼–勒贝格引理（2019–20 Q12b）",
        "labelEn": "Past-Exam Capstone Theorems — Integral Cesàro Mean (2018–19 Q12b) & Riemann–Lebesgue Lemma (2019–20 Q12b)"
      },
      {
        "id": "mfc:ch13:9748f94c",
        "chapter": "ch13",
        "sectionId": "13.1",
        "ref": "ch13 Sec 13.1 Optional / Non-examinable (Def 13.1, Exs 13.2–13.3); Notes pp. 137–138 (PDF pp. 143–144)",
        "labelZh": "定义 13.1 与例 13.2–13.3（二维内点定义与“冻结变量”求偏导实战）",
        "labelEn": "Definition 13.1 & Examples 13.2–13.3 (Interior Points & Partial Derivatives)"
      },
      {
        "id": "mfc:ch13:fa4ae42a",
        "chapter": "ch13",
        "sectionId": "13.2",
        "ref": "ch13 Sec 13.2 Optional / Non-examinable (Def 13.4, Ex 13.5); Notes pp. 138–139 (PDF pp. 144–145)",
        "labelZh": "定义 13.4 与例 13.5（方向导数的切片定义 φ'(0) 与光滑梯度内积公式衔接）",
        "labelEn": "Definition 13.4 & Example 13.5 (Directional Derivative via 1D Slice φ(t))"
      },
      {
        "id": "mfc:ch14:818939eb",
        "chapter": "ch14",
        "sectionId": "14.1",
        "ref": "ch14 Sec 14.1 Optional / Non-examinable (C^1 Hypothesis & Def 14.1); Notes p. 140 (PDF p. 146)",
        "labelZh": "C¹ 连续可导参数化前提与定义 14.1（平面曲线上的标量弧长线积分）",
        "labelEn": "C¹ Parameterisation Hypothesis & Definition 14.1 (Scalar Line Integral along a Curve)"
      },
      {
        "id": "mfc:ch14:58a258fd",
        "chapter": "ch14",
        "sectionId": "14.1",
        "ref": "ch14 Sec 14.1 Optional / Non-examinable (Enrichment remark instantiating Def 14.1 on Notes p. 140 / PDF p. 146 with gamma(t) = (t, g(t)))",
        "labelZh": "显函数图像特例 y = g(x) 的弧长微元公式与漏乘速率因子警示",
        "labelEn": "Function-Graph Special Case y = g(x) & Guard Against Dropping the Speed Factor"
      },
      {
        "id": "mfc:ch14:8e329a63",
        "chapter": "ch14",
        "sectionId": "14.2",
        "ref": "ch14 Sec 14.2 Optional / Non-examinable (Reparameterisation Invariance & Arc Length); Notes p. 140 (PDF p. 146)",
        "labelZh": "单次非零速重参数化与方向无关性、曲线弧长公式及重复描迹陷阱（讲义 p. 140）",
        "labelEn": "Reparameterisation & Direction Invariance, Arc Length & Multiplicity Warning (Notes p. 140)"
      },
      {
        "id": "mfc:ch14:fbae80aa",
        "chapter": "ch14",
        "sectionId": "14.2",
        "ref": "ch14 Sec 14.2 Optional / Non-examinable (Exs 14.2–14.4, Fig 14.1); Notes pp. 141–142 (PDF pp. 147–148)",
        "labelZh": "讲义例 14.2–14.4 与图 14.1 全解（直线段、四分之一圆与抛物线弧换元）",
        "labelEn": "Worked Examples 14.2–14.4 & Figure 14.1 (Segment, Quarter Circle & Parabolic Arc)"
      }
    ],
    "edges": [
      {
        "premises": [
          "mfc:ch1:7d9bf1fa"
        ],
        "conclusion": "mfc:ch1:f9206f92",
        "partial": true,
        "scope": "Proposition 1.32 (f invertible iff f bijective) and strict monotonicity => injectivity only; Definitions 1.29–1.31 and 1.33 are primitive definitions.",
        "ref": "ch1 Sec 1.6 proofEn (Prop 1.32 via Defs 1.22, 1.26 in mfc:ch1:7d9bf1fa)"
      },
      {
        "premises": [
          "mfc:ch1:88561806",
          "mfc:ch1:f9206f92"
        ],
        "conclusion": "mfc:ch1:2810f3b1",
        "partial": true,
        "scope": "Proposition 1.36 (countability of Z) and Theorem 1.38 (Cantor uncountability of R) only; Definition 1.35 is a definition and Remark 1.37 (countability of Q) is only sketched.",
        "ref": "ch1 Sec 1.8 proofEn (Prop 1.36 via Prop 1.32 inverse criterion + Z/N; Thm 1.38 via surjectivity and (0,1) subset R)"
      },
      {
        "premises": [
          "mfc:ch1:f5cc7ce5",
          "mfc:ch1:23c22758",
          "mfc:ch2:0463250f"
        ],
        "conclusion": "mfc:ch2:43933bd7",
        "ref": "ch2 Sec 2.1 contentEn & proofEn (Exs 2.4–2.5 via Archimedean Property in ch1:f5cc7ce5 & Def 2.2; Prop 2.6 via Def 2.2 & Triangle Inequality Prop 1.17)"
      },
      {
        "premises": [
          "mfc:ch1:23c22758",
          "mfc:ch2:0463250f"
        ],
        "conclusion": "mfc:ch2:26bc061f",
        "partial": true,
        "scope": "Theorems 2.9 (uniqueness of limits) and 2.11 (convergent => bounded) only; Definition 2.10 (bounded sequence) is a definition.",
        "ref": "ch2 Sec 2.5 proofEn (Thm 2.9 via Def 2.2 & Cor 1.18; Thm 2.11 via Def 2.2 & Prop 1.17)"
      },
      {
        "premises": [
          "mfc:ch1:23c22758",
          "mfc:ch2:0463250f",
          "mfc:ch2:43933bd7",
          "mfc:ch2:26bc061f"
        ],
        "conclusion": "mfc:ch2:70c65cb8",
        "ref": "ch2 Sec 2.5 proofEn & contentEn (Thm 2.12 via Def 2.2, Thm 2.11, Prop 1.17 & Cor 1.19; Exs 2.13–2.14 via 1/n -> 0 in ch2:43933bd7)"
      },
      {
        "premises": [
          "mfc:ch2:0463250f",
          "mfc:ch2:43933bd7",
          "mfc:ch2:70c65cb8"
        ],
        "conclusion": "mfc:ch2:26fa04de",
        "ref": "ch2 Sec 2.7 proofEn & contentEn (Prop 2.16 & Thm 2.18 via Def 2.2; Ex 2.19 & Rem 2.20 via 1/n -> 0, Scalar Law in Thm 2.12 & Thm 2.18)"
      },
      {
        "premises": [
          "mfc:ch1:f5cc7ce5",
          "mfc:ch2:0463250f",
          "mfc:ch2:43933bd7",
          "mfc:ch2:26fa04de"
        ],
        "conclusion": "mfc:ch2:727ca2f4",
        "partial": true,
        "scope": "Proposition 2.24 (a_n -> +/-infty => 1/a_n -> 0) and Example 2.25 (r^n convergence classification); Definition 2.22 is a primitive definition.",
        "ref": "ch2 Sec 2.7 contentEn & proofEn (Prop 2.24 via Def 2.2 & Def 2.22; Ex 2.25 via Bernoulli's inequality, Archimedean Property in ch1:f5cc7ce5, Prop 2.6 (-1)^n divergence in ch2:43933bd7, Prop 2.24 & Squeeze Thm 2.18)"
      },
      {
        "premises": [
          "mfc:ch1:23c22758"
        ],
        "conclusion": "mfc:ch3:adec9b7c",
        "partial": true,
        "scope": "Example 3.4 (lim_{x->2} x^2 = 4) and Theorem 3.5 (uniqueness of function limits) only; Definitions 3.1–3.2 are primitive definitions and Example 3.3 is direct linear algebra.",
        "ref": "ch3 Sec 3.1 proofEn (Ex 3.4 via Prop 1.17 Triangle Inequality; Thm 3.5 via Cor 1.18)"
      },
      {
        "premises": [
          "mfc:ch3:adec9b7c"
        ],
        "conclusion": "mfc:ch3:c636bfdd",
        "partial": true,
        "scope": "Theorem 3.7 (two-sided limit criterion) and Example 3.8 only; Definition 3.6 (one-sided limits) is a primitive definition.",
        "ref": "ch3 Sec 3.1 proofEn (Thm 3.7 proved by restricting/combining Def 3.2 in ch3:adec9b7c)"
      },
      {
        "premises": [
          "mfc:ch1:23c22758",
          "mfc:ch3:adec9b7c"
        ],
        "conclusion": "mfc:ch3:b45ac632",
        "partial": true,
        "scope": "Proposition 3.10 (local boundedness) and Function-Limit Squeeze Theorem proved in proofEn; Theorem 3.11 (Algebra of Function Limits), Proposition 3.12 and Remark 3.15 are stated without separate proof in this card.",
        "ref": "ch3 Sec 3.4 proofEn (Prop 3.10 via Def 3.2 & Prop 1.17; Function Squeeze via Def 3.2)"
      },
      {
        "premises": [
          "mfc:ch2:0463250f",
          "mfc:ch2:26fa04de",
          "mfc:ch3:adec9b7c"
        ],
        "conclusion": "mfc:ch3:c34ffb54",
        "partial": true,
        "scope": "Proposition 3.18 and Theorem 3.21 (sequential criterion, forward direction in proofEn and converse in lec-3-22); Definition 3.17 is a primitive definition.",
        "ref": "ch3 Sec 3.6 proofEn & lec-3-22 (Prop 3.18 via Def 3.2; Thm 3.21 via Def 2.2 & Squeeze Thm 2.18)"
      },
      {
        "premises": [
          "mfc:ch1:f5cc7ce5",
          "mfc:ch3:c636bfdd",
          "mfc:ch3:b45ac632",
          "mfc:ch3:c34ffb54"
        ],
        "conclusion": "mfc:ch3:0a199849",
        "partial": true,
        "scope": "Theorem 3.23 (algebra of continuity), Theorem 3.24 (composition continuity in proofEn), and Ex 3.31 jump disproof; in the 2026–27 lecture notes (Notes pp. 37–39 / PDF pp. 43–45), Theorem 3.25 (elementary continuity), Theorem 3.26 (Extreme Value Theorem — proofEn gives legacy exam enrichment for 2018–19 Q1(b)(ii) assuming [a,b] boundedness via Completeness Sec 1.4), and Theorem 3.27 (inverse continuity) are stated without proof.",
        "ref": "ch3 Sec 3.6 proofEn & contentZh (Thm 3.24 via Def 3.17; Thm 3.26 EVT legacy enrichment via Completeness Def 1.11 & Thm 3.23; Ex 3.31 via Thm 3.7 & Thm 3.21); Notes pp. 37–40 (PDF pp. 43–46)"
      },
      {
        "premises": [
          "mfc:ch3:c34ffb54"
        ],
        "conclusion": "mfc:ch3:1bd87336",
        "partial": true,
        "scope": "Proposition 3.39 (passing limits through a continuous function) only; Definitions 3.35–3.36 are primitive definitions and the standard asymptotic limits are stated without proof here.",
        "ref": "ch3 Sec 3.11 proofEn (Prop 3.39 via Def 3.17 continuity of outer function)"
      },
      {
        "premises": [
          "mfc:ch3:adec9b7c",
          "mfc:ch3:b45ac632"
        ],
        "conclusion": "mfc:ch4:e56e4a49",
        "partial": true,
        "scope": "Examples 4.3–4.5 and Proposition 4.6 (positive-integer power rule proved in proofEn via limit laws and punctured cancellation); Definitions 4.1–4.2 are definitions.",
        "ref": "ch4 Sec 4.1 contentEn & proofEn (Def 4.2 limit via Def 3.2; Prop 4.6 via Thm 3.11 & Rem 3.15)"
      },
      {
        "premises": [
          "mfc:ch3:b45ac632",
          "mfc:ch3:c34ffb54",
          "mfc:ch3:c636bfdd",
          "mfc:ch4:e56e4a49"
        ],
        "conclusion": "mfc:ch4:e3816e98",
        "ref": "ch4 Sec 4.1 proofEn & contentEn (Thm 4.7 via Def 4.2, Product Law Thm 3.11 & Prop 3.18; Ex 4.8 via Def 4.2 & one-sided limits Thm 3.7)"
      },
      {
        "premises": [
          "mfc:ch3:b45ac632",
          "mfc:ch3:0a199849",
          "mfc:ch4:e56e4a49"
        ],
        "conclusion": "mfc:ch4:91211926",
        "partial": true,
        "scope": "Proposition 4.10 (fundamental trig limits via Function Squeeze) and Example 4.11 ((sin x)' = cos x); lim_{h->0}(e^h-1)/h = 1 (Ex 4.9), (cos x)' = -sin x, (tan x)' = sec^2 x, and the negative-integer power rule (Ex 4.18, n < 0) are stated without separate proof in this card, and (log x)' = 1/x is derived later in ch5:2d62dabd.",
        "ref": "ch4 Sec 4.3 proofEn (Prop 4.10 via Function Squeeze in ch3:b45ac632 & continuity of cos in ch3:0a199849; Ex 4.11 via Def 4.2 & Thm 3.11)"
      },
      {
        "premises": [
          "mfc:ch3:b45ac632",
          "mfc:ch4:e56e4a49",
          "mfc:ch4:e3816e98"
        ],
        "conclusion": "mfc:ch4:b54ac120",
        "partial": true,
        "scope": "Theorem 4.13 (Linearity) and Theorem 4.15 (Product Rule proved in proofEn); Theorem 4.17 (Quotient Rule) is stated without separate proof in this card.",
        "ref": "ch4 Sec 4.3 proofEn (Thm 4.15 via Def 4.2, Thm 4.7 differentiability => continuity, and Thm 3.11)"
      },
      {
        "premises": [
          "mfc:ch3:b45ac632",
          "mfc:ch3:0a199849",
          "mfc:ch4:e56e4a49",
          "mfc:ch4:e3816e98"
        ],
        "conclusion": "mfc:ch4:6bf7aad0",
        "partial": true,
        "scope": "Theorem 4.21 (Chain Rule proved in proofEn) only; Examples 4.22–4.27 are illustrative applications combining Theorem 4.21 with elementary derivatives (Theorem 4.12 / Example 5.3 / Quotient Rule), and Remark 4.28 is cautionary.",
        "ref": "ch4 Sec 4.5 proofEn (Thm 4.21 via Def 4.2, Thm 4.7 continuity of inner g, Thm 3.24 composition continuity of E(g(x)), and Thm 3.11)"
      },
      {
        "premises": [
          "mfc:ch1:f9206f92",
          "mfc:ch3:b45ac632",
          "mfc:ch3:0a199849",
          "mfc:ch4:e56e4a49",
          "mfc:ch4:91211926"
        ],
        "conclusion": "mfc:ch5:2d62dabd",
        "ref": "ch5 Sec 5.1 proofEn (Thm 5.1 via bijectivity in ch1:f9206f92, Thm 3.27 inverse continuity in ch3:0a199849, Def 4.2 & Thm 3.11; Ex 5.3 via (e^x)' = e^x in ch4:91211926)"
      },
      {
        "premises": [
          "mfc:ch4:91211926",
          "mfc:ch4:6bf7aad0",
          "mfc:ch5:2d62dabd"
        ],
        "conclusion": "mfc:ch5:35c6d5b0",
        "ref": "ch5 Sec 5.1 proofEn & contentEn (arcsin', arccos', arctan' via Thm 5.1 in ch5:2d62dabd & trig derivatives in ch4:91211926; Ex 5.4 via Chain Rule)"
      },
      {
        "premises": [
          "mfc:ch3:b45ac632",
          "mfc:ch4:e56e4a49"
        ],
        "conclusion": "mfc:ch5:d6f98e92",
        "partial": true,
        "scope": "Special 0/0 case (f, g differentiable at a with f(a)=g(a)=0 and g'(a) != 0, proved in proofEn Step 1) only; the general 0/0 and infty/infty cases of Theorem 5.6 are stated without proof in the lecture notes (Notes p. 61; Cauchy MVT enrichment in proofEn Step 2 uses Rolle's Theorem).",
        "ref": "ch5 Sec 5.2 proofEn Step 1 (via Def 4.2 & Quotient Law Thm 3.11); Notes p. 61 (PDF p. 67)"
      },
      {
        "premises": [
          "mfc:ch3:0a199849",
          "mfc:ch3:1bd87336",
          "mfc:ch4:91211926",
          "mfc:ch4:b54ac120",
          "mfc:ch4:6bf7aad0",
          "mfc:ch5:2d62dabd",
          "mfc:ch5:d6f98e92"
        ],
        "conclusion": "mfc:ch5:0de2c28d",
        "ref": "ch5 Sec 5.2 contentEn (Exs 5.8–5.15 via Thm 5.6, Chain Rule Thm 4.21 & Quotient/Product Rules in ch4:b54ac120, derivatives in ch4:91211926 & ch5:2d62dabd, Prop 3.39 in ch3:1bd87336 & continuity in ch3:0a199849); Notes pp. 62–64 (PDF pp. 68–70)"
      },
      {
        "premises": [
          "mfc:ch4:b54ac120",
          "mfc:ch4:6bf7aad0"
        ],
        "conclusion": "mfc:ch5:ea2bfaa5",
        "ref": "ch5 Sec 5.3 contentEn (implicit differentiation of F(x,y)=c via Chain Rule Thm 4.21 & Product Rule Thm 4.15)"
      },
      {
        "premises": [
          "mfc:ch4:91211926",
          "mfc:ch4:b54ac120",
          "mfc:ch4:6bf7aad0",
          "mfc:ch5:2d62dabd"
        ],
        "conclusion": "mfc:ch5:c8d09886",
        "ref": "ch5 Sec 5.3 proofEn & contentEn (b^x, Ex 5.20 x^r, and (log|y|)' = y'/y via Chain Rule, (exp)'=exp, (log x)'=1/x; Exs 5.21–5.22 via Product/Linearity rules)"
      },
      {
        "premises": [
          "mfc:ch3:b45ac632",
          "mfc:ch4:e56e4a49",
          "mfc:ch4:6bf7aad0",
          "mfc:ch5:2d62dabd"
        ],
        "conclusion": "mfc:ch5:ccb422b3",
        "partial": true,
        "scope": "Parametric tangent slope formula dy/dx = y'(t_0)/x'(t_0) (x'(t_0) != 0) proved in proofEn and Examples 5.25–5.27; Definition 5.24 is a definition.",
        "ref": "ch5 Sec 5.5 proofEn (secant quotient via Def 4.2 & Thm 3.11; local inversion via Thm 5.1 & Chain Rule Thm 4.21)"
      },
      {
        "premises": [
          "mfc:ch3:c636bfdd",
          "mfc:ch3:b45ac632",
          "mfc:ch4:e56e4a49"
        ],
        "conclusion": "mfc:ch6:d5b03013",
        "partial": true,
        "scope": "Theorem 6.5 (Fermat's Stationary-Point Theorem, proved on Notes p. 73 / PDF p. 79 via one-sided difference quotients and limit order preservation) only; Theorem 6.7 (First Derivative Test) depends on Theorem 6.1 (ch6:3afd1a02, omitted from incoming premises to preserve DAG acyclicity), and Theorem 6.9 (Second Derivative Test) is stated without proof in the 2026–27 lecture notes (Notes p. 74 / PDF p. 80; derived via Ch 7 Taylor expansion in proofEn).",
        "ref": "ch6 Sec 6.1 proofEn Step 1 (Thm 6.5 Fermat via Def 4.2 difference quotient, one-sided limits in ch3:c636bfdd & limit order preservation in ch3:b45ac632); Notes pp. 73–75 (PDF pp. 79–81)"
      },
      {
        "premises": [
          "mfc:ch3:0a199849",
          "mfc:ch4:b54ac120",
          "mfc:ch6:d5b03013"
        ],
        "conclusion": "mfc:ch6:3afd1a02",
        "partial": true,
        "scope": "Legacy J1RAC/J1RA Exam Enrichment derivation in proofEn (EVT Thm 3.26 + Fermat Thm 6.5 => Rolle's Theorem => Mean Value Theorem => Theorem 6.1); in the 2026–27 lecture notes (Notes p. 72 / PDF p. 78), Rolle's Theorem and MVT are omitted from the course and Theorem 6.1 (monotonicity/constant criterion) is stated without proof, while Definitions 6.2–6.4 are primitive definitions.",
        "ref": "ch6 Sec 6.1 proofEn (Legacy Exam Enrichment: EVT Thm 3.26 + Fermat Thm 6.5 => Rolle => MVT via Linearity Thm 4.13 in ch4:b54ac120 => Thm 6.1); Notes p. 72 (PDF p. 78)"
      },
      {
        "premises": [
          "mfc:ch3:0a199849",
          "mfc:ch6:3afd1a02",
          "mfc:ch6:d5b03013"
        ],
        "conclusion": "mfc:ch6:0ff2725f",
        "partial": true,
        "scope": "Closed-interval global extrema candidate recipe (EVT + Fermat/critical-point classification) and convexity criterion (f'' > 0 => f' strictly increasing via Thm 6.1); Examples 6.11–6.13 are worked applications.",
        "ref": "ch6 Sec 6.3 contentEn (convexity via Thm 6.1 applied to f'; closed-interval candidates via EVT Thm 3.26, Thm 6.5 & Def 6.4)"
      },
      {
        "premises": [
          "mfc:ch4:e56e4a49",
          "mfc:ch4:b54ac120",
          "mfc:ch4:6bf7aad0"
        ],
        "conclusion": "mfc:ch7:54339100",
        "partial": true,
        "scope": "Coefficient uniqueness c_k = f^(k)(a)/k! and derivative-matching identity (T_n[f;a])^(k)(a) = f^(k)(a) proved in proofEn; higher-derivative notation and Definition 7.1 are definitions.",
        "ref": "ch7 Sec 7.1 proofEn (via Power/Chain Rules in ch4 & Linearity Thm 4.13); Notes pp. 80–81 (PDF pp. 86–87)"
      },
      {
        "premises": [
          "mfc:ch4:91211926",
          "mfc:ch5:2d62dabd",
          "mfc:ch5:c8d09886",
          "mfc:ch7:54339100"
        ],
        "conclusion": "mfc:ch7:36aa2380",
        "ref": "ch7 Sec 7.1 contentEn (Exs 7.3–7.6 instantiate Eq 7.1 using derivatives of e^x, sin, cos, log x, and (1+x)^{1/2}); Notes pp. 81–82 (PDF pp. 87–88)"
      },
      {
        "premises": [
          "mfc:ch4:b54ac120",
          "mfc:ch6:3afd1a02",
          "mfc:ch7:54339100"
        ],
        "conclusion": "mfc:ch7:5cd84c16",
        "partial": true,
        "scope": "Enrichment proof sketch of Theorem 7.9 (Lagrange remainder via auxiliary telescoping, Product Rule, and Rolle's Theorem in ch6:3afd1a02); Definition 7.8 is a definition, and Theorem 7.9 is stated without proof in the 2026–27 lecture notes (Notes p. 83).",
        "ref": "ch7 Sec 7.2 proofEn (beyond-notes enrichment via Rolle's Theorem in ch6:3afd1a02 & Product Rule); Notes p. 83 (PDF p. 89)"
      },
      {
        "premises": [
          "mfc:ch3:0a199849",
          "mfc:ch7:5cd84c16"
        ],
        "conclusion": "mfc:ch7:800e484a",
        "partial": true,
        "scope": "Corollary 7.10 (Lagrange error bound) and Remark 7.12 (existence of M via EVT Theorem 3.26); Condition 7.11 is a hypothesis condition and Examples 7.13–7.14 are worked applications.",
        "ref": "ch7 Sec 7.2 proofEn & contentEn (Cor 7.10 via Def 7.8 & Thm 7.9; Rem 7.12 via EVT Thm 3.26); Notes pp. 83–84 (PDF pp. 89–90)"
      },
      {
        "premises": [
          "mfc:ch1:23c22758",
          "mfc:ch3:0a199849",
          "mfc:ch7:79dac85f",
          "mfc:ch7:800e484a"
        ],
        "conclusion": "mfc:ch7:6b6a395a",
        "ref": "ch7 Sec 7.3 proofEn (Prop 7.18 & companion rules via Def 7.16 & Triangle Inequality Prop 1.17; Eq 7.7 via EVT Thm 3.26 & Cor 7.10); Notes pp. 85–87 (PDF pp. 91–93)"
      },
      {
        "premises": [
          "mfc:ch7:54339100",
          "mfc:ch7:6b6a395a"
        ],
        "conclusion": "mfc:ch7:2f305e03",
        "ref": "ch7 Sec 7.3 contentEn, proofEn & lec-7-20 (Eq 7.8 central difference via degree-4 Taylor + Eq 7.7 + Big-O division; Richardson cancellation via Big-O scaling & linearity); Notes pp. 87–88 (PDF pp. 93–94)"
      },
      {
        "premises": [
          "mfc:ch1:f5cc7ce5"
        ],
        "conclusion": "mfc:ch8:9f2df6d5",
        "partial": true,
        "scope": "Existence of finite subinterval bounds m_i, M_i (Completeness of R, Sec 1.4) and Refinement Monotonicity + Cross-Partition Inequality proved in proofEn; Definitions 8.1–8.2 are primitive definitions.",
        "ref": "ch8 Sec 8.1a contentEn & proofEn (bounds via Completeness Def 1.11; refinement via subset inf/sup inequalities); Notes pp. 90–92 (PDF pp. 96–98)"
      },
      {
        "premises": [
          "mfc:ch1:f5cc7ce5",
          "mfc:ch8:9f2df6d5"
        ],
        "conclusion": "mfc:ch8:e1f571aa",
        "partial": true,
        "scope": "Universal inequality (lower <= upper integral) and equivalence of Definition 8.4 and Theorem 8.5 (Darboux Criterion) proved in proofEn; Definitions 8.3–8.4 are definitions, and Theorem 8.5 is stated without proof in the lecture notes (Notes p. 92).",
        "ref": "ch8 Sec 8.1b proofEn (via Def 1.11 sup/inf properties & refinement monotonicity in ch8:9f2df6d5); Notes p. 92 (PDF p. 98)"
      },
      {
        "premises": [
          "mfc:ch1:f5cc7ce5",
          "mfc:ch2:26fa04de",
          "mfc:ch8:e1f571aa"
        ],
        "conclusion": "mfc:ch8:9a66ee90",
        "partial": true,
        "scope": "Examples 8.6 (constant function) and 8.7 (f(x) = x on [0,1]) proved in proofEn; Theorem 8.8 (continuous functions are integrable) is stated without proof in the lecture notes (Notes p. 93).",
        "ref": "ch8 Sec 8.1b proofEn (Ex 8.6 via Def 8.4; Ex 8.7 via Darboux Criterion Thm 8.5, Archimedean property & Squeeze Thm 2.18); Notes pp. 92–93 (PDF pp. 98–99)"
      },
      {
        "premises": [
          "mfc:ch8:e1f571aa"
        ],
        "conclusion": "mfc:ch8:b7a35fe6",
        "partial": true,
        "scope": "Proposition 8.11 (non-integrability of 1_Q) proved in proofEn via Theorem 8.5 / Definition 8.4; Definition 8.10 is a definition and Remark 8.12 is non-examinable outlook.",
        "ref": "ch8 Sec 8.2 proofEn (Prop 8.11 via Darboux Criterion Thm 8.5 & Def 8.4); Notes pp. 94–95 (PDF pp. 100–101)"
      },
      {
        "premises": [
          "mfc:ch8:9a66ee90"
        ],
        "conclusion": "mfc:ch8:97030f25",
        "partial": true,
        "scope": "Derivations of Bounds (8.1) and (8.4) in proofEn from Theorem 8.13(2), Orientation (8.3), and the constant integral Example 8.6 (ch8:9a66ee90); Theorem 8.13(1)–(4) itself is stated without proof in the lecture notes (Notes p. 95).",
        "ref": "ch8 Sec 8.2 proofEn (Bounds 8.1 & 8.4 via Ex 8.6, Thm 8.13(2) & Eq 8.3); Notes pp. 95–96 (PDF pp. 101–102)"
      },
      {
        "premises": [
          "mfc:ch8:e1f571aa",
          "mfc:ch8:9a66ee90",
          "mfc:ch8:97030f25"
        ],
        "conclusion": "mfc:ch8:3e0dcf3f",
        "ref": "ch8 Sec 8.2 proofEn & contentEn (Prop 8.14 via Darboux Criterion Thm 8.5 & Linearity Thm 8.13(1); Ex 8.15 via Ex 8.6; step functions via Thm 8.13(3)–(4)); Notes pp. 96–97 (PDF pp. 102–103)"
      },
      {
        "premises": [
          "mfc:ch3:adec9b7c",
          "mfc:ch3:c34ffb54",
          "mfc:ch4:e56e4a49",
          "mfc:ch4:6bf7aad0",
          "mfc:ch8:9a66ee90",
          "mfc:ch8:97030f25"
        ],
        "conclusion": "mfc:ch9:ca446c02",
        "ref": "ch9 Sec 9.1 proofEn (Lipschitz continuity via Eq 8.4; FTC Part I Thm 9.1 via Ex 8.6, Thm 8.13, Eqs 8.3–8.4, Def 3.17, Defs 3.2 & 4.2; variable-bounds derivative via Chain Rule Thm 4.21); Notes pp. 98–99 (PDF pp. 104–105)"
      },
      {
        "premises": [
          "mfc:ch6:3afd1a02",
          "mfc:ch8:9a66ee90",
          "mfc:ch9:ca446c02"
        ],
        "conclusion": "mfc:ch9:896a189f",
        "partial": true,
        "scope": "Enrichment proof sketch of Theorem 9.3 (FTC Part II / Newton–Leibniz) via Theorem 8.8, FTC Part I (ch9:ca446c02), and MVT zero-derivative corollary (ch6:3afd1a02); Definition 9.2 is a definition, and Theorem 9.3 is stated without complete proof in the 2026–27 lecture notes (Notes p. 100).",
        "ref": "ch9 Sec 9.2 proofEn (beyond-notes proof sketch connecting Thm 8.8, Thm 9.1 & MVT); Notes p. 100 (PDF p. 106)"
      },
      {
        "premises": [
          "mfc:ch4:e3816e98",
          "mfc:ch8:9a66ee90",
          "mfc:ch8:97030f25",
          "mfc:ch8:3e0dcf3f",
          "mfc:ch9:ca446c02"
        ],
        "conclusion": "mfc:ch9:14016902",
        "ref": "ch9 Sec 9.2 proofEn (Exs 9.6 & 9.7 contrasting FTC Part I Thm 9.1 / Eq 9.1 in ch9:ca446c02, verified via Eq 8.3, Ex 8.6, Prop 8.14 & non-differentiability of |x| in Ex 4.8); Notes pp. 101–102 (PDF pp. 107–108)"
      },
      {
        "premises": [
          "mfc:ch3:1bd87336",
          "mfc:ch4:91211926",
          "mfc:ch8:97030f25",
          "mfc:ch9:896a189f"
        ],
        "conclusion": "mfc:ch9:ab1a5fa0",
        "partial": true,
        "scope": "Examples 9.11 & 9.14 (int_0^infty e^{-x} dx = 1 and split divergence of int_{-infty}^infty x^3 dx) and independence of the split point c in proofEn (via interval additivity Thm 8.13(4) & Eq 8.3); Definitions 9.10 and 9.13 are primitive definitions.",
        "ref": "ch9 Sec 9.3 contentEn & proofEn (Exs 9.11 & 9.14 via FTC II Thm 9.3, (e^x)' in ch4:91211926 & Sec 3.11 limits at +/-infty; split-point invariance via Thm 8.13(4) in ch8:97030f25); Notes pp. 103–105 (PDF pp. 109–111)"
      },
      {
        "premises": [
          "mfc:ch3:1bd87336",
          "mfc:ch5:2d62dabd",
          "mfc:ch5:c8d09886",
          "mfc:ch8:9a66ee90",
          "mfc:ch9:896a189f",
          "mfc:ch9:ab1a5fa0"
        ],
        "conclusion": "mfc:ch9:d9c2bd1c",
        "ref": "ch9 Sec 9.3 proofEn (Ex 9.12 / Eq 9.4 proved via Def 9.10, Thm 8.8, FTC II Thm 9.3, real power rule in ch5:c8d09886 & (log x)' in ch5:2d62dabd, & Sec 3.11 limits at infinity); Notes p. 104 (PDF p. 110)"
      },
      {
        "premises": [
          "mfc:ch3:1bd87336",
          "mfc:ch5:2d62dabd",
          "mfc:ch5:c8d09886",
          "mfc:ch8:9a66ee90",
          "mfc:ch9:896a189f"
        ],
        "conclusion": "mfc:ch9:5ba4bc7d",
        "partial": true,
        "scope": "Example 9.16 and Equation (9.6) (int_0^1 x^{-p} dx converges iff p < 1) proved in proofEn; Definitions 9.15 and 9.17 are primitive definitions.",
        "ref": "ch9 Sec 9.3 proofEn (Ex 9.16 / Eq 9.6 proved via Def 9.15, Thm 8.8, FTC II Thm 9.3, real power rule in ch5:c8d09886 & (log x)' in ch5:2d62dabd, & Sec 3.11 limits); Notes pp. 105–106 (PDF pp. 111–112)"
      },
      {
        "premises": [
          "mfc:ch4:6bf7aad0",
          "mfc:ch5:2d62dabd",
          "mfc:ch6:3afd1a02",
          "mfc:ch8:97030f25",
          "mfc:ch9:896a189f"
        ],
        "conclusion": "mfc:ch10:4048794e",
        "partial": true,
        "scope": "Connected-interval antiderivative uniqueness up to +C (proofEn enrichment via zero-derivative criterion Thm 6.1 / MVT; stated without proof on Notes p. 108), disconnected-domain counterexample log|x| + C_+/C_- on R\\{0} (via (log x)' & Chain Rule), and Equation (10.1) recalling FTC II Thm 9.3 with orientation Eq 8.3; Definition 10.1 is a definition.",
        "ref": "ch10 Sec 10.1 contentEn & proofEn (Def 10.1 builds on Def 9.2 & Thm 9.3 in ch9:896a189f + Eq 8.3 in ch8:97030f25; interval +C uniqueness via Thm 6.1 in ch6:3afd1a02; R\\{0} example via ch5:2d62dabd & ch4:6bf7aad0); Notes pp. 108–109 (PDF pp. 114–115)"
      },
      {
        "premises": [
          "mfc:ch4:91211926",
          "mfc:ch4:6bf7aad0",
          "mfc:ch5:2d62dabd",
          "mfc:ch5:35c6d5b0",
          "mfc:ch5:c8d09886",
          "mfc:ch9:896a189f",
          "mfc:ch10:4048794e"
        ],
        "conclusion": "mfc:ch10:c47eb1cb",
        "partial": true,
        "scope": "Verification of the eight elementary indefinite-integral formulas (reversing Ch 4–5 derivatives via Def 9.2 & Def 10.1 +C family) and proofEn check of power primitive (p != -1) and two-sided derivative of log|x|.",
        "ref": "ch10 Sec 10.1 contentEn & proofEn (reversing derivatives from ch4–ch5 via Def 9.2 in ch9:896a189f, Def 10.1 in ch10:4048794e & Chain Rule); Notes p. 109 (PDF p. 115)"
      },
      {
        "premises": [
          "mfc:ch4:6bf7aad0",
          "mfc:ch8:97030f25",
          "mfc:ch9:ca446c02",
          "mfc:ch9:896a189f"
        ],
        "conclusion": "mfc:ch10:2411735e",
        "ref": "ch10 Sec 10.2 proofEn (Thm 10.2 proved via FTC I Thm 9.1, Chain Rule Thm 4.21, Orientation Eq 8.3 & FTC II Thm 9.3); Notes p. 110 (PDF p. 116)"
      },
      {
        "premises": [
          "mfc:ch10:c47eb1cb",
          "mfc:ch10:2411735e"
        ],
        "conclusion": "mfc:ch10:3517831e",
        "ref": "ch10 Sec 10.2 contentEn (Exs 10.3–10.5 & u = x^2 non-injective substitution instantiate Thm 10.2 with elementary primitives); Notes pp. 111–112 (PDF pp. 117–118)"
      },
      {
        "premises": [
          "mfc:ch4:b54ac120",
          "mfc:ch8:97030f25",
          "mfc:ch9:896a189f",
          "mfc:ch10:c47eb1cb"
        ],
        "conclusion": "mfc:ch10:6f117d5f",
        "ref": "ch10 Sec 10.3 proofEn & contentEn (Thm 10.8 via Product Rule Thm 4.15, Linearity Thm 8.13 & FTC II; Exs 10.9–10.12 & cyclic derivation via Thm 10.8 + elementary primitives); Notes pp. 112–114 (PDF pp. 118–120)"
      },
      {
        "premises": [
          "mfc:ch5:d6f98e92",
          "mfc:ch9:ab1a5fa0",
          "mfc:ch10:6f117d5f"
        ],
        "conclusion": "mfc:ch10:d4493f01",
        "ref": "ch10 Sec 10.3 contentEn (Ex 10.13 via Def 9.10 truncation, Thm 10.8 on [0,R], and L'Hôpital Thm 5.6 for lim R e^{-R} = 0); Notes p. 114 (PDF p. 120)"
      },
      {
        "premises": [
          "mfc:ch10:c47eb1cb",
          "mfc:ch10:2411735e"
        ],
        "conclusion": "mfc:ch10:bb417bb8",
        "partial": true,
        "scope": "Integration of partial-fraction terms and general completing-the-square formula for first-power irreducible quadratics (proofEn, Notes p. 118); Definition 10.17 is a definition, and real polynomial factorisation and existence of partial-fraction decompositions are stated without proof (Notes p. 116).",
        "ref": "ch10 Sec 10.4 proofEn & contentEn (via substitution Thm 10.2 & elementary log/power/arctan primitives); Notes pp. 115–118 (PDF pp. 121–124)"
      },
      {
        "premises": [
          "mfc:ch9:5ba4bc7d",
          "mfc:ch10:bb417bb8"
        ],
        "conclusion": "mfc:ch10:3bc37ee4",
        "partial": true,
        "scope": "Example 10.23 divergence proof (and even-order pole contradiction in proofEn) via Definition 9.17 (ch9:5ba4bc7d) and partial-fraction primitives (ch10:bb417bb8); Theorem 10.22 is stated without general proof in the lecture notes (Notes p. 118).",
        "ref": "ch10 Sec 10.4 proofEn & contentEn (Ex 10.23 via Def 9.17 & log|x-1| primitive); Notes pp. 118–119 (PDF pp. 124–125)"
      },
      {
        "premises": [
          "mfc:ch10:c47eb1cb",
          "mfc:ch10:2411735e",
          "mfc:ch10:6f117d5f"
        ],
        "conclusion": "mfc:ch11:b8bff5c5",
        "ref": "ch11 Sec 11.1 contentEn & proofEn (Ex 11.1 via Thm 10.2; Ex 11.2 via Eq 11.1 & elementary primitives; Wallis reduction via Thm 10.8); Notes pp. 120–121 (PDF pp. 126–127)"
      },
      {
        "premises": [
          "mfc:ch4:6bf7aad0",
          "mfc:ch10:c47eb1cb",
          "mfc:ch10:2411735e"
        ],
        "conclusion": "mfc:ch11:96e6a6c5",
        "ref": "ch11 Sec 11.1 contentEn & proofEn ((sec x)' via Chain Rule; Exs 11.3–11.4 & int sec x dx via Thm 10.2 & log/power primitives); Notes pp. 121–122 (PDF pp. 127–128)"
      },
      {
        "premises": [
          "mfc:ch5:35c6d5b0",
          "mfc:ch9:5ba4bc7d",
          "mfc:ch10:2411735e",
          "mfc:ch11:b8bff5c5",
          "mfc:ch11:8ded5e77"
        ],
        "conclusion": "mfc:ch11:9a11f1c3",
        "ref": "ch11 Sec 11.2 contentEn & proofEn (Exs 11.6–11.7 via Thm 10.2 on branch (-pi/2, pi/2), Eq 11.1, Def 9.15 improper limit b -> 1^-, and arcsin' check); Notes pp. 122–123 (PDF pp. 128–129)"
      },
      {
        "premises": [
          "mfc:ch3:1bd87336",
          "mfc:ch4:91211926",
          "mfc:ch4:b54ac120",
          "mfc:ch4:6bf7aad0"
        ],
        "conclusion": "mfc:ch11:066152a7",
        "partial": true,
        "scope": "Equation (11.2), cosh x >= 1, the three hyperbolic derivatives/primitives, and bounds/asymptotes of tanh x (proved in proofEn); Definition 11.9 is a primitive definition.",
        "ref": "ch11 Sec 11.3 proofEn (via (exp)' = exp, Chain/Quotient Rules, Linearity, and limits at +/-infty in ch3:1bd87336); Notes pp. 124–125 (PDF pp. 130–131)"
      },
      {
        "premises": [
          "mfc:ch5:2d62dabd",
          "mfc:ch10:2411735e",
          "mfc:ch11:066152a7"
        ],
        "conclusion": "mfc:ch11:42d15fa4",
        "ref": "ch11 Sec 11.3 contentEn & proofEn (Ex 11.10 / Eq 11.3 via x = sinh t substitution Thm 10.2, Eq 11.2, cosh t > 0, and derivative verification via (log x)' = 1/x in ch5:2d62dabd); Notes pp. 125–126 (PDF pp. 131–132)"
      },
      {
        "premises": [
          "mfc:ch8:e1f571aa",
          "mfc:ch8:97030f25"
        ],
        "conclusion": "mfc:ch11:a894fd5b",
        "partial": true,
        "scope": "Proposition 11.13 (integral symmetry for Riemann integrable even/odd functions) proved in proofEn via reflected Darboux partitions; Definition 11.12 is a primitive definition.",
        "ref": "ch11 Sec 11.4 proofEn (Prop 11.13 via Thm 8.13 subinterval/additivity & Def 8.4 Darboux sums); Notes pp. 126–127 (PDF pp. 132–133)"
      },
      {
        "premises": [
          "mfc:ch8:97030f25",
          "mfc:ch9:896a189f",
          "mfc:ch9:5ba4bc7d",
          "mfc:ch10:c47eb1cb",
          "mfc:ch11:a894fd5b"
        ],
        "conclusion": "mfc:ch11:b90c9fa1",
        "partial": true,
        "scope": "Example 11.14 (evaluating int_{-1}^1 (x^5 cos x + x^2 + 1) dx by linearity + Prop 11.13 parity + FTC II) and disproof of symmetric cancellation on the divergent improper integral int_{-1}^1 (1/x) dx via Def 9.17; the asymmetric-bounds warning is cautionary.",
        "ref": "ch11 Sec 11.4 contentEn (Ex 11.14 via Thm 8.13 linearity, Prop 11.13 in ch11:a894fd5b, power primitive in ch10:c47eb1cb & FTC II Thm 9.3; 1/x pole divergence via Def 9.17 & Ex 9.16 in ch9:5ba4bc7d); Notes p. 128 (PDF p. 134)"
      },
      {
        "premises": [
          "mfc:ch4:6bf7aad0",
          "mfc:ch8:9a66ee90",
          "mfc:ch8:97030f25",
          "mfc:ch9:ca446c02"
        ],
        "conclusion": "mfc:ch12:5a9eb558",
        "partial": true,
        "scope": "Existence of int_0^1 e^{-x^2} dx (Thm 8.8) and verification that G(x) = int_0^x e^{-t^2} dt satisfies G'(x) = e^{-x^2} on R (proofEn); non-elementarity of e^{-x^2} is stated without proof in the lecture notes (Notes pp. 129–130).",
        "ref": "ch12 Sec 12.1 proofEn (via Thm 8.8, Thm 8.13 & Eq 8.3, FTC Part I Thm 9.1, and Chain Rule); Notes pp. 129–130 (PDF pp. 135–136)"
      },
      {
        "premises": [
          "mfc:ch1:f5cc7ce5",
          "mfc:ch2:26fa04de",
          "mfc:ch6:3afd1a02",
          "mfc:ch8:9f2df6d5",
          "mfc:ch8:e1f571aa",
          "mfc:ch8:9a66ee90"
        ],
        "conclusion": "mfc:ch12:7f78c997",
        "ref": "ch12 Sec 12.1 proofEn (Ex 12.2 via Thm 6.1, Thm 8.8, Def 8.4 & Squeeze Thm 2.18; general continuous Riemann-sum convergence via Thm 8.8, Thm 8.5, refinement monotonicity & Archimedean property); Notes p. 130 (PDF p. 136)"
      },
      {
        "premises": [
          "mfc:ch8:9a66ee90",
          "mfc:ch8:97030f25",
          "mfc:ch10:c47eb1cb",
          "mfc:ch10:2411735e",
          "mfc:ch10:6f117d5f",
          "mfc:ch11:a894fd5b"
        ],
        "conclusion": "mfc:ch12:91fc3df4",
        "ref": "ch12 Sec 12.2 contentEn & proofEn (Ex 12.4 via Thm 10.2 + Thm 10.8; Ex 12.5 via Thm 8.8, Thm 8.13, Prop 11.13 & arctan primitive); Notes pp. 131–132 (PDF pp. 137–138)"
      },
      {
        "premises": [
          "mfc:ch4:91211926",
          "mfc:ch4:b54ac120",
          "mfc:ch4:6bf7aad0",
          "mfc:ch7:54339100",
          "mfc:ch7:5cd84c16",
          "mfc:ch7:800e484a",
          "mfc:ch9:ca446c02"
        ],
        "conclusion": "mfc:ch12:948efadc",
        "ref": "ch12 Sec 12.3 proofEn (Ex 12.8 via (e^x)' = e^x in ch4:91211926, Def 7.1, Thm 7.9 & Cor 7.10 in ch7:800e484a; 2023–24 Q3b accumulation Taylor expansion via FTC I Thm 9.1, (e^x)' = e^x, Product/Chain Rules, Def 7.1 & Thm 7.9); Notes p. 134 (PDF p. 140)"
      },
      {
        "premises": [
          "mfc:ch1:23c22758",
          "mfc:ch2:0463250f",
          "mfc:ch3:1bd87336",
          "mfc:ch8:e1f571aa",
          "mfc:ch8:9a66ee90",
          "mfc:ch8:97030f25",
          "mfc:ch9:896a189f",
          "mfc:ch10:c47eb1cb"
        ],
        "conclusion": "mfc:ch12:3a810eee",
        "ref": "ch12 Sec 12.3 proofEn (Integral Cesaro Mean 2018–19 Q12b via Def 3.35, Ex 8.6, Eq 8.4 & Triangle Inequality; Riemann–Lebesgue Lemma 2019–20 Q12b via Darboux Criterion Thm 8.5, Eq 8.4, FTC II Thm 9.3, trig primitive in ch10:c47eb1cb & Def 2.2)"
      },
      {
        "premises": [
          "mfc:ch4:e56e4a49",
          "mfc:ch4:91211926",
          "mfc:ch4:b54ac120",
          "mfc:ch4:6bf7aad0",
          "mfc:ch5:2d62dabd"
        ],
        "conclusion": "mfc:ch13:9748f94c",
        "partial": true,
        "scope": "Worked Examples 13.2–13.3 (computing partial derivatives of x^2 y + 3xy^2 - 4y and e^{xy} + x log y by freezing one variable and applying Ch 4–5 1D differentiation rules); interior-point definition and Definition 13.1 (partial derivatives as 1D difference-quotient limits) are definitions.",
        "ref": "ch13 Sec 13.1 contentEn (Optional / Non-examinable: Def 13.1 reduces to 1D difference quotient Def 4.2 in ch4:e56e4a49; Exs 13.2–13.3 via power/linearity in ch4:e56e4a49 & ch4:b54ac120, Chain Rule in ch4:6bf7aad0, (e^x)' in ch4:91211926 & (log y)' in ch5:2d62dabd); Notes pp. 137–138 (PDF pp. 143–144)"
      },
      {
        "premises": [
          "mfc:ch4:e56e4a49",
          "mfc:ch4:b54ac120",
          "mfc:ch13:9748f94c"
        ],
        "conclusion": "mfc:ch13:fa4ae42a",
        "partial": true,
        "scope": "Recovery of coordinate partial derivatives D_{(1,0)} f = f_x and D_{(0,1)} f = f_y from Definition 13.1 and worked Example 13.5 (evaluating phi'(0) for phi(t) = f(1 + t/sqrt(2), 2 + t/sqrt(2)) via 1D polynomial differentiation); Definition 13.4 is a definition and the C^1 gradient dot-product formula is a preview remark.",
        "ref": "ch13 Sec 13.2 contentEn (Optional / Non-examinable: Def 13.4 slice derivative phi'(0) via Def 4.2 in ch4:e56e4a49, coordinate axes via Def 13.1 in ch13:9748f94c, and Ex 13.5 via linearity/power rules in ch4:e56e4a49 & ch4:b54ac120); Notes pp. 138–139 (PDF pp. 144–145)"
      },
      {
        "premises": [
          "mfc:ch3:0a199849",
          "mfc:ch8:9a66ee90"
        ],
        "conclusion": "mfc:ch14:818939eb",
        "partial": true,
        "scope": "Well-definedness (Riemann integrability) of the scalar line integral in Definition 14.1 proved in proofEn via continuity of algebraic/composite functions (Theorems 3.23–3.25) and Theorem 8.8; Definition 14.1 itself is a definition.",
        "ref": "ch14 Sec 14.1 proofEn (Optional / Non-examinable: C^1 regularity + Ch 3 continuity + Thm 8.8); Notes p. 140 (PDF p. 146)"
      },
      {
        "premises": [
          "mfc:ch14:818939eb"
        ],
        "conclusion": "mfc:ch14:58a258fd",
        "ref": "ch14 Sec 14.1 contentEn (Optional / Non-examinable: enrichment remark instantiating Def 14.1 on Notes p. 140 / PDF p. 146 with gamma(t) = (t, g(t)))"
      },
      {
        "premises": [
          "mfc:ch4:6bf7aad0",
          "mfc:ch8:97030f25",
          "mfc:ch10:2411735e",
          "mfc:ch14:818939eb"
        ],
        "conclusion": "mfc:ch14:8e329a63",
        "partial": true,
        "scope": "Enrichment proof of reversed-traversal and monotonic C^1 reparameterisation invariance (proofEn via Chain Rule, Thm 10.2, and oriented definite integral Eq 8.3); the lecture notes state invariance without proof (Notes p. 140), and arc length (f = 1) is a definition.",
        "ref": "ch14 Sec 14.2 proofEn (Optional / Non-examinable: invariance proved via Chain Rule, Thm 10.2 & Eq 8.3); Notes p. 140 (PDF p. 146)"
      },
      {
        "premises": [
          "mfc:ch4:91211926",
          "mfc:ch9:896a189f",
          "mfc:ch10:c47eb1cb",
          "mfc:ch10:2411735e",
          "mfc:ch14:818939eb"
        ],
        "conclusion": "mfc:ch14:fbae80aa",
        "ref": "ch14 Sec 14.2 contentEn (Optional / Non-examinable: Exs 14.2–14.4 evaluate Def 14.1 via trig derivatives in ch4:91211926, elementary primitives in ch10:c47eb1cb, FTC II Thm 9.3 & substitution Thm 10.2); Notes pp. 141–142 (PDF pp. 147–148)"
      }
    ]
  };
})();

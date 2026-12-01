/* ============================================================================
 * J1AC Course Dependency Graph — verified premise-to-conclusion hyperedges
 *
 * Conventions:
 *   - Natural numbers start at 1: N = {1, 2, 3, ...}.
 *   - Node IDs match CourseHub concept cards:
 *       j1ac:<chapterKey>:<CourseHub.fingerprint(type + "|" + labelEn)>
 *   - Node labels (labelZh / labelEn) are copied verbatim from ch1..ch6.
 *   - Nodes store NO learner state (no held / edge / repair / visited fields).
 *   - Every directed edge { premises, conclusion, ref } reflects an explicit
 *     derivation verified in chapter proofs, lectureExercises, or Lecture-Notes.pdf.
 *   - Section 6.9 (RSA) is marked Optional / Not Assessed per Remark 6.33.
 * ========================================================================== */
(function () {
  "use strict";

  CourseHub.data("j1ac").graph = {
    "version": 1,
    "nodes": [
      {
        "id": "j1ac:ch1:8540d964",
        "chapter": "ch1",
        "sectionId": "1.1",
        "ref": "Sec 1.1 (Def 1.1, Ex 1.2-1.4); PDF p.5-6 (p.1-2)",
        "labelZh": "定义 1.1 与标准数集（集合、元素与基数/阶）",
        "labelEn": "Definition 1.1 & Standard Sets (Sets, Elements, Cardinality)"
      },
      {
        "id": "j1ac:ch1:e4764976",
        "chapter": "ch1",
        "sectionId": "1.2",
        "ref": "Sec 1.2-1.3 (Defs 1.7, 1.9); PDF p.7-8 (p.3-4)",
        "labelZh": "1.2 节与定义 1.7、1.9（区间、子集、真子集与集合相等）",
        "labelEn": "Section 1.2 & Definitions 1.7, 1.9 (Intervals, Subsets & Equality)"
      },
      {
        "id": "j1ac:ch1:f489a641",
        "chapter": "ch1",
        "sectionId": "1.4",
        "ref": "Sec 1.4-1.7 (Defs 1.11, 1.13, 1.15, 1.17, 1.23); PDF p.8-11 (p.4-7)",
        "labelZh": "定义 1.11–1.23（交集、并集、差集、空集与全集下的补集）",
        "labelEn": "Definitions 1.11, 1.13, 1.15, 1.17, 1.23 (Intersection, Union, Difference, Empty Set, Complement)"
      },
      {
        "id": "j1ac:ch1:2c00fb2e",
        "chapter": "ch1",
        "sectionId": "1.4",
        "ref": "Sec 1.6, 1.8 (Thms 1.19, 1.26, 1.28, Cor 1.27); PDF p.10-12 (p.6-8)",
        "labelZh": "定理 1.19、1.26、1.28 与推论 1.27（结合律、德摩根定律与分配律）",
        "labelEn": "Theorems 1.19, 1.26, 1.28 & Corollary 1.27 (Associative, De Morgan's & Distributive Laws)"
      },
      {
        "id": "j1ac:ch1:c5ed55b1",
        "chapter": "ch1",
        "sectionId": "1.9",
        "ref": "Sec 1.9 (Defs 1.29, 1.32); PDF p.13 (p.9)",
        "labelZh": "定义 1.29 与 1.32（笛卡尔积、二元关系与函数的严格定义）",
        "labelEn": "Definitions 1.29 & 1.32 (Cartesian Product, Binary Relations & Functions)"
      },
      {
        "id": "j1ac:ch2:7b20bdcd",
        "chapter": "ch2",
        "sectionId": "2.1",
        "ref": "JS sectionId 2.1 (Thm 2.2); PDF p.15 (p.11)",
        "labelZh": "定理 2.2（数学归纳法原理）",
        "labelEn": "Theorem 2.2 (Principle of Mathematical Induction - PMI)"
      },
      {
        "id": "j1ac:ch2:0a963ebe",
        "chapter": "ch2",
        "sectionId": "2.1",
        "ref": "JS sectionId 2.1 (Ex 2.3); PDF p.16 (p.12)",
        "labelZh": "讲义例 2.3（求和恒等式归纳证明的考场满分模板）",
        "labelEn": "Example 2.3 (Standard Exam Template for Summation Induction)"
      },
      {
        "id": "j1ac:ch2:235b64a9",
        "chapter": "ch2",
        "sectionId": "2.2",
        "ref": "JS sectionId 2.2 (Thm 2.4, Ex 2.5); PDF p.16-17 (p.12-13)",
        "labelZh": "定理 2.4（广义数学归纳法原理）与例 2.5（指数不等式证明）",
        "labelEn": "Theorem 2.4 (Generalized Principle of Mathematical Induction) & Example 2.5"
      },
      {
        "id": "j1ac:ch2:23591342",
        "chapter": "ch2",
        "sectionId": "2.3",
        "ref": "ch2 JS sectionId 2.3 (Strong Induction remark; applied in PDF p.57-58 / p.53-54)",
        "labelZh": "强数学归纳法（Strong Induction，第五章算术基本定理的核心工具）",
        "labelEn": "Strong Induction (Used in Chapter 5 Fundamental Theorem of Arithmetic)"
      },
      {
        "id": "j1ac:ch3:26e9c22b",
        "chapter": "ch3",
        "sectionId": "3.1",
        "ref": "Sec 3.1-3.3 (Defs 3.1-3.16); PDF p.19-23 (p.15-19)",
        "labelZh": "定义 3.1–3.16（虚数单位、复数代数形式、实虚部、共轭与四则运算）",
        "labelEn": "Definitions 3.1–3.16 (Complex Numbers, Re/Im, Conjugate & Division)"
      },
      {
        "id": "j1ac:ch3:07ce5bf5",
        "chapter": "ch3",
        "sectionId": "3.4",
        "ref": "Sec 3.4-3.6 (Defs 3.20-3.22, Props 3.24, 3.26); PDF p.24-27 (p.20-23)",
        "labelZh": "定义 3.20–3.22 与命题 3.24、3.26（模、主辐角与极坐标乘除法）",
        "labelEn": "Definitions 3.20–3.22 & Propositions 3.24, 3.26 (Modulus, Principal Argument, Product & Quotient)"
      },
      {
        "id": "j1ac:ch3:18669e29",
        "chapter": "ch3",
        "sectionId": "3.7",
        "ref": "Sec 3.7-3.10 (Thm 3.29, Cor 3.31, Eqs 3.14-3.15); PDF p.28-31 (p.24-27)",
        "labelZh": "定理 3.29（棣莫弗定理）、欧拉公式与指数-三角互化公式 (3.14)–(3.15)",
        "labelEn": "Theorem 3.29 (De Moivre's Theorem), Euler's Formula & Trig Relations (3.14)–(3.15)"
      },
      {
        "id": "j1ac:ch3:5b433b71",
        "chapter": "ch3",
        "sectionId": "3.11",
        "ref": "Sec 3.11-3.16 (Thms 3.42-3.52, Cors 3.45, 3.50); PDF p.32-39 (p.28-35)",
        "labelZh": "3.11 节（n 次方根公式）与定理 3.42–3.52（因式定理、共轭复根定理与代数基本定理）",
        "labelEn": "Section 3.11 ($n$-th Roots) & Theorems 3.42, 3.43, Corollary 3.45, Theorems 3.47–3.52 (Polynomials)"
      },
      {
        "id": "j1ac:ch4:a24d11d1",
        "chapter": "ch4",
        "sectionId": "4.1",
        "ref": "Sec 4.1 (Defs 4.1, 4.3, 4.5, Rem 4.4); PDF p.41-42 (p.37-38)",
        "labelZh": "定义 4.1、4.3、4.5 与注记 4.4（因子/整除、素数与合数）",
        "labelEn": "Definitions 4.1, 4.3, 4.5 & Remark 4.4 (Factor, Prime & Composite Numbers)"
      },
      {
        "id": "j1ac:ch4:ebdcdefb",
        "chapter": "ch4",
        "sectionId": "4.2",
        "ref": "Sec 4.2 (Thm 4.8); PDF p.42-43 (p.38-39)",
        "labelZh": "定理 4.8 及其逆否命题（梅森数的因式分解定理）",
        "labelEn": "Theorem 4.8 & Contrapositive (Composite Exponent vs Mersenne Prime)"
      },
      {
        "id": "j1ac:ch4:cd3260de",
        "chapter": "ch4",
        "sectionId": "4.3",
        "ref": "Sec 4.3-4.4 (Thms 4.10, 4.11); PDF p.44-45 (p.40-41)",
        "labelZh": "定理 4.10（素数有无穷多个）与定理 4.11（任意长连续合数序列）",
        "labelEn": "Theorem 4.10 (Infinitude of Primes) & Theorem 4.11 (Arbitrarily Large Prime Gaps)"
      },
      {
        "id": "j1ac:ch5:f36ebc72",
        "chapter": "ch5",
        "sectionId": "5.1",
        "ref": "Sec 5.1-5.2 (Lemmas 5.2, 5.3, Thm 5.4); PDF p.47-48 (p.43-44)",
        "labelZh": "引理 5.2、5.3（整除基本性质）与定理 5.4（带余除法定理）",
        "labelEn": "Lemmas 5.2 & 5.3 (Properties of Divisibility) & Theorem 5.4 (Division Theorem)"
      },
      {
        "id": "j1ac:ch5:12dd84bf",
        "chapter": "ch5",
        "sectionId": "5.1",
        "ref": "Sec 5.3 (Defs 5.6, 5.9); PDF p.49 (p.45)",
        "labelZh": "定义 5.6 与 5.9（最大公因数 hcf(a,b) 与互素 Coprime）",
        "labelEn": "Definitions 5.6 & 5.9 (Highest Common Factor hcf(a,b) & Coprime Integers)"
      },
      {
        "id": "j1ac:ch5:02cf69b1",
        "chapter": "ch5",
        "sectionId": "5.4",
        "ref": "Sec 5.4-5.6 (Lemma 5.11, Thm 5.15, Cor 5.17, Lemma 5.19); PDF p.50-56 (p.46-52)",
        "labelZh": "引理 5.11、定理 5.15（裴蜀引理 Bézout's Lemma）、推论 5.17 与引理 5.19（最小公倍数）",
        "labelEn": "Lemma 5.11, Theorem 5.15 (Bézout's Lemma), Corollary 5.17 & Lemma 5.19 (LCM)"
      },
      {
        "id": "j1ac:ch5:b2f62c52",
        "chapter": "ch5",
        "sectionId": "5.7",
        "ref": "Sec 5.7-5.9 (Thms 5.20, 5.24, 5.27-5.29); PDF p.56-62 (p.52-58)",
        "labelZh": "定理 5.20（欧几里得引理）、定理 5.24（算术基本定理）、定理 5.27 与定理 5.28/5.29",
        "labelEn": "Theorem 5.20 (Euclid's Lemma), Theorem 5.24 (FTA), Theorem 5.27 & Theorem 5.28/5.29"
      },
      {
        "id": "j1ac:ch6:fc5f5de0",
        "chapter": "ch6",
        "sectionId": "6.1",
        "ref": "Sec 6.1 (Def 6.1, Ex 6.2); PDF p.63-64 (p.59-60)",
        "labelZh": "定义 6.1 与例 6.2 —— 模 n 同余",
        "labelEn": "Definition 6.1 & Examples 6.2 — Congruence Modulo n"
      },
      {
        "id": "j1ac:ch6:fda3c645",
        "chapter": "ch6",
        "sectionId": "6.1",
        "ref": "Sec 6.1 (Lemma 6.3, Cor 6.4, Lemma 6.5); PDF p.64 (p.60)",
        "labelZh": "引理 6.3、推论 6.4 与引理 6.5 —— 同余数充要条件与等价关系证明",
        "labelEn": "Lemma 6.3, Corollary 6.4 & Lemma 6.5 — Same-Remainder Criterion & Equivalence Relation"
      },
      {
        "id": "j1ac:ch6:0469c134",
        "chapter": "ch6",
        "sectionId": "6.2",
        "ref": "Sec 6.2 (Lemma 6.7); PDF p.65 (p.61)",
        "labelZh": "引理 6.7 —— 同余对加减、乘法与乘方运算的相容性",
        "labelEn": "Lemma 6.7 — Compatibility of Congruence with Addition, Multiplication & Powers"
      },
      {
        "id": "j1ac:ch6:2390252b",
        "chapter": "ch6",
        "sectionId": "6.2",
        "ref": "Sec 6.2 (Exs 6.8-6.10); PDF p.65-67 (p.61-63)",
        "labelZh": "例 6.8(a–c)、6.9 与 6.10 —— 随时取模、高次幂巧算、完全平方数末位与整除判别法",
        "labelEn": "Examples 6.8(a–c), 6.9 & 6.10 — Fast Powers, Square Endings & Digit-Sum Divisibility"
      },
      {
        "id": "j1ac:ch6:bff95acc",
        "chapter": "ch6",
        "sectionId": "6.3",
        "ref": "Sec 6.3 (Thm 6.12, Cor 6.13); PDF p.68-69 (p.64-65)",
        "labelZh": "定理 6.12 与推论 6.13 —— 模 n 乘法逆元存在定理与互素线性同余唯一解",
        "labelEn": "Theorem 6.12 & Corollary 6.13 — Multiplicative Inverse & Coprime Linear Congruence"
      },
      {
        "id": "j1ac:ch6:757c0db4",
        "chapter": "ch6",
        "sectionId": "6.3",
        "ref": "Sec 6.3 (Alg 3, Lemma 6.14, Ex 6.15, Cor 6.16); PDF p.69-71 (p.65-67)",
        "labelZh": "算法 3、引理 6.14、例 6.15 与推论 6.16 —— 一般线性同余降模法则与模消去律",
        "labelEn": "Algorithm 3, Lemma 6.14, Examples 6.15 & Corollary 6.16 — General Case & Cancellation Law"
      },
      {
        "id": "j1ac:ch6:c3550705",
        "chapter": "ch6",
        "sectionId": "6.4",
        "ref": "Sec 6.4 (Lemma 6.18); PDF p.73 (p.69)",
        "labelZh": "引理 6.18 —— 互素整除合并与互素乘积性质（2022–23 真题 Q1a 原题！）",
        "labelEn": "Lemma 6.18 — Coprime Divisibility & Product Properties (Tested in 2022–23 Q1a!)"
      },
      {
        "id": "j1ac:ch6:74e1edd3",
        "chapter": "ch6",
        "sectionId": "6.4",
        "ref": "Sec 6.4 (Thm 6.19, Exs 6.20-6.21); PDF p.73-76 (p.69-72)",
        "labelZh": "定理 6.19 与例 6.20–6.21 —— 中国剩余定理 (CRT) 及其归纳证明",
        "labelEn": "Theorem 6.19 & Examples 6.20–6.21 — The Chinese Remainder Theorem (CRT)"
      },
      {
        "id": "j1ac:ch6:f6f2152f",
        "chapter": "ch6",
        "sectionId": "6.5",
        "ref": "Sec 6.5-6.6 (Defs 6.22, 6.25, Lemma 6.24); PDF p.76-78 (p.72-74)",
        "labelZh": "定义 6.22、6.25 与引理 6.24 —— 同余类 [a]_n 及其在 Z_n 上的加法与乘法",
        "labelEn": "Definitions 6.22, 6.25 & Lemma 6.24 — Congruence Classes [a]_n and Operations on Z_n"
      },
      {
        "id": "j1ac:ch6:fda7c292",
        "chapter": "ch6",
        "sectionId": "6.5",
        "ref": "Sec 6.6-6.7 (Prop 6.27, Lemma 6.28); PDF p.80-82 (p.76-78)",
        "labelZh": "命题 6.27、第 6.7 节与引理 6.28 —— 运算的良定义性与交换环 Z_n 的环公理",
        "labelEn": "Proposition 6.27, Section 6.7 & Lemma 6.28 — Well-Definedness & Ring Structure of Z_n"
      },
      {
        "id": "j1ac:ch6:069ee8ad",
        "chapter": "ch6",
        "sectionId": "6.8",
        "ref": "Sec 6.8 (Thm 6.30, Cor 6.31, Thm 6.32); PDF p.82-84 (p.78-80)",
        "labelZh": "定理 6.30、推论 6.31 与定理 6.32 —— 费马小定理（2021–22 真题考完整证明！）与双素数模推广",
        "labelEn": "Theorem 6.30, Corollary 6.31 & Theorem 6.32 — Fermat's Little Theorem & Modulus pq"
      },
      {
        "id": "j1ac:ch6:c725a5f8",
        "chapter": "ch6",
        "sectionId": "6.8",
        "ref": "Sec 6.9 Optional (Rem 6.33, Ex 6.34); PDF p.84-88 (p.80-84)",
        "labelZh": "第 6.9 节（2026–27 讲义 Remark 6.33 选学不考）与例 6.34 —— RSA 公钥密码体制",
        "labelEn": "Section 6.9 (Optional, Remark 6.33) & Example 6.34 — The RSA Public-Key Cryptosystem"
      }
    ],
    "edges": [
      {
        "premises": [
          "j1ac:ch1:e4764976",
          "j1ac:ch1:f489a641"
        ],
        "conclusion": "j1ac:ch1:2c00fb2e",
        "ref": "ch1 Sec 1.4 proofEn (De Morgan's Law); ch1 lec-1-2; PDF p.10-12 (printed p.6-8, Proof of Thm 1.19, Thm 1.26, Thm 1.28)"
      },
      {
        "premises": [
          "j1ac:ch2:7b20bdcd"
        ],
        "conclusion": "j1ac:ch2:0a963ebe",
        "ref": "ch2 JS sectionId 2.1, Ex 2.3; PDF p.16 (printed p.12, Example 2.3)"
      },
      {
        "premises": [
          "j1ac:ch2:7b20bdcd"
        ],
        "conclusion": "j1ac:ch2:235b64a9",
        "ref": "ch2 JS sectionId 2.2, Thm 2.4; PDF p.16-17 (printed p.12-13, statement and proof of Thm 2.4 via shifted PMI)"
      },
      {
        "premises": [
          "j1ac:ch3:26e9c22b"
        ],
        "conclusion": "j1ac:ch3:07ce5bf5",
        "ref": "ch3 Sec 3.4 Props 3.24 & 3.26; PDF p.26-27 (printed p.22-23, Proofs of Props 3.24 & 3.26)"
      },
      {
        "premises": [
          "j1ac:ch2:7b20bdcd",
          "j1ac:ch3:26e9c22b",
          "j1ac:ch3:07ce5bf5"
        ],
        "conclusion": "j1ac:ch3:18669e29",
        "ref": "PDF p.27-31 (printed p.23-27, Cor 3.28, Thm 3.29 De Moivre proof by induction, Sec 3.8 Euler formula, Sec 3.10 Eqs 3.14-3.15)"
      },
      {
        "premises": [
          "j1ac:ch3:26e9c22b",
          "j1ac:ch3:07ce5bf5",
          "j1ac:ch3:18669e29"
        ],
        "conclusion": "j1ac:ch3:5b433b71",
        "partial": true,
        "scope": "Only n-th roots, Thms 3.42-3.43 and Cors 3.45, 3.50; not Thms 3.47, 3.48 or 3.52 (unproved in the notes).",
        "ref": "部分推导 / Partial derivation only: Sec 3.11 n-th roots, Thms 3.42-3.43, Cors 3.45, 3.50. Thms 3.47, 3.48, 3.52 in this bundled concept are NOT derived by this edge (unproved in the notes). PDF p.32-39 (printed p.28-35)."
      },
      {
        "premises": [
          "j1ac:ch4:a24d11d1"
        ],
        "conclusion": "j1ac:ch4:ebdcdefb",
        "ref": "ch4 Sec 4.2 proofEn (Thm 4.8); PDF p.42-43 (printed p.38-39, Proof of Thm 4.8)"
      },
      {
        "premises": [
          "j1ac:ch4:a24d11d1"
        ],
        "conclusion": "j1ac:ch4:cd3260de",
        "ref": "ch4 JS sectionId 4.3; PDF p.44-45 (printed p.40-41, Proofs of Thm 4.10 & Thm 4.11)"
      },
      {
        "premises": [
          "j1ac:ch4:a24d11d1"
        ],
        "conclusion": "j1ac:ch5:f36ebc72",
        "ref": "ch5 Sec 5.1 proofEn & lec-5-1; PDF p.47-48 (printed p.43-44, Sec 5.1 cites Def 4.1, Lemma 5.2, Lemma 5.3, Thm 5.4)"
      },
      {
        "premises": [
          "j1ac:ch5:f36ebc72",
          "j1ac:ch5:12dd84bf"
        ],
        "conclusion": "j1ac:ch5:02cf69b1",
        "ref": "ch5 Sec 5.4 proofEn (Bézout's Lemma); PDF p.50-56 (printed p.46-52, Lemma 5.11, Thm 5.13, Thm 5.15, Cor 5.17, Lemma 5.19)"
      },
      {
        "premises": [
          "j1ac:ch2:7b20bdcd",
          "j1ac:ch2:23591342",
          "j1ac:ch4:a24d11d1",
          "j1ac:ch5:f36ebc72",
          "j1ac:ch5:12dd84bf",
          "j1ac:ch5:02cf69b1"
        ],
        "conclusion": "j1ac:ch5:b2f62c52",
        "ref": "ch5 Sec 5.7, lec-5-1 (Cor 5.21 induction proof), ch2 JS sectionId 2.3; PDF p.56-61 (printed p.52-57, Thm 5.20, Cor 5.21, Prop 5.23, Thm 5.24 FTA, Thms 5.27-5.29)"
      },
      {
        "premises": [
          "j1ac:ch5:f36ebc72",
          "j1ac:ch6:fc5f5de0"
        ],
        "conclusion": "j1ac:ch6:fda3c645",
        "ref": "ch6 Sec 6.1 proofEn (Lemma 6.3, Lemma 6.5); PDF p.64 (printed p.60, Proofs of Lemma 6.3, Cor 6.4, Lemma 6.5)"
      },
      {
        "premises": [
          "j1ac:ch2:7b20bdcd",
          "j1ac:ch6:fc5f5de0"
        ],
        "conclusion": "j1ac:ch6:0469c134",
        "ref": "ch6 Sec 6.2 proofEn & ch6-ex1 (Lemma 6.7); PDF p.65 (printed p.61, Proof of Lemma 6.7)"
      },
      {
        "premises": [
          "j1ac:ch6:fda3c645",
          "j1ac:ch6:0469c134"
        ],
        "conclusion": "j1ac:ch6:2390252b",
        "ref": "ch6 Sec 6.2 Exs 6.8-6.10; PDF p.65-67 (printed p.61-63, worked Examples 6.8, 6.9, 6.10)"
      },
      {
        "premises": [
          "j1ac:ch5:12dd84bf",
          "j1ac:ch5:02cf69b1",
          "j1ac:ch6:fc5f5de0",
          "j1ac:ch6:0469c134"
        ],
        "conclusion": "j1ac:ch6:bff95acc",
        "ref": "ch6 Sec 6.3 proofEn (Thm 6.12, Cor 6.13); PDF p.68-69 (printed p.64-65, Proofs of Thm 6.12 & Cor 6.13)"
      },
      {
        "premises": [
          "j1ac:ch5:f36ebc72",
          "j1ac:ch5:12dd84bf",
          "j1ac:ch5:02cf69b1",
          "j1ac:ch6:fc5f5de0",
          "j1ac:ch6:0469c134",
          "j1ac:ch6:bff95acc"
        ],
        "conclusion": "j1ac:ch6:757c0db4",
        "ref": "ch6 Sec 6.3 & ch6-ex2 (Lemma 6.14); PDF p.69-71 (printed p.65-67, Alg 3, Lemma 6.14, Cor 6.16)"
      },
      {
        "premises": [
          "j1ac:ch5:f36ebc72",
          "j1ac:ch5:12dd84bf",
          "j1ac:ch5:02cf69b1"
        ],
        "conclusion": "j1ac:ch6:c3550705",
        "ref": "ch6 Sec 6.4 proofEn & ch6-ex3 (Lemma 6.18); PDF p.73 (printed p.69, Lemma 6.18)"
      },
      {
        "premises": [
          "j1ac:ch2:7b20bdcd",
          "j1ac:ch5:02cf69b1",
          "j1ac:ch6:fc5f5de0",
          "j1ac:ch6:0469c134",
          "j1ac:ch6:bff95acc",
          "j1ac:ch6:c3550705"
        ],
        "conclusion": "j1ac:ch6:74e1edd3",
        "ref": "ch6 Sec 6.4 proofEn (Thm 6.19 CRT); PDF p.73-74 (printed p.69-70, Proof of Thm 6.19)"
      },
      {
        "premises": [
          "j1ac:ch6:fda3c645"
        ],
        "conclusion": "j1ac:ch6:f6f2152f",
        "ref": "ch6 Sec 6.5 (Lemma 6.24); PDF p.77 (printed p.73, Proof of Lemma 6.24(a)-(c))"
      },
      {
        "premises": [
          "j1ac:ch6:0469c134",
          "j1ac:ch6:f6f2152f"
        ],
        "conclusion": "j1ac:ch6:fda7c292",
        "ref": "ch6 Sec 6.5 proofEn & ch6-ex4 (Prop 6.27, Lemma 6.28); PDF p.80-81 (printed p.76-77, Proofs of Prop 6.27 & Lemma 6.28)"
      },
      {
        "premises": [
          "j1ac:ch4:a24d11d1",
          "j1ac:ch5:12dd84bf",
          "j1ac:ch5:b2f62c52",
          "j1ac:ch6:0469c134",
          "j1ac:ch6:757c0db4",
          "j1ac:ch6:c3550705"
        ],
        "conclusion": "j1ac:ch6:069ee8ad",
        "ref": "ch6 Sec 6.8 proofEn (Thm 6.30 FLT, Cor 6.31, Thm 6.32); PDF p.83-84 (printed p.79-80, Proofs of Thm 6.30, Cor 6.31, Thm 6.32)"
      },
      {
        "premises": [
          "j1ac:ch4:a24d11d1",
          "j1ac:ch5:12dd84bf",
          "j1ac:ch5:02cf69b1",
          "j1ac:ch6:0469c134",
          "j1ac:ch6:069ee8ad"
        ],
        "conclusion": "j1ac:ch6:c725a5f8",
        "ref": "ch6 Sec 6.8/6.9 (Optional, Remark 6.33); PDF p.84-88 (printed p.80-84, RSA protocol & decryption via EEA + Thm 6.32)"
      }
    ]
  };
})();

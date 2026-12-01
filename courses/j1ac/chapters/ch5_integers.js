/* Course: j1ac | ch5_integers.js — registered via CourseHub.data("j1ac") */
CourseHub.data("j1ac").ch5 = {
  id: "ch5",
  number: "Chapter 5",
  titleEn: "Integers",
  titleZh: "第五章：整数理论、欧几里得算法与算术基本定理",
  subtitleEn: "Linear combinations of factors, Division Theorem, Highest Common Factors (HCF) & coprimality, Euclidean Algorithm, Bézout's Lemma & Extended Euclidean Algorithm, LCM, Euclid's Lemma, Fundamental Theorem of Arithmetic (FTA), irrationality of √a, and Diophantine equations.",
  subtitleZh: "整除线性组合性质、带余除法定理、最大公因数（HCF）与互素、欧几里得算法、裴蜀引理（Bézout's Lemma）与扩展欧几里得算法、最小公倍数、欧几里得引理、算术基本定理（唯一素因数分解）、无理数证明与丢番图方程。",
  examWeight: "超高频必考核心（每年必考 15–25 分！涵盖 HCF/Bézout 计算、Bézout 定理默写、互素证明与完全平方数辨析）",
  keyTakeaways: [
    {
      en: "Lemma 5.3(a) (Linear Combination Rule): If $a \\mid b$ and $a \\mid c$, then $a \\mid (kb + lc)$ for ANY $k, l \\in \\mathbb{Z}$. This powers the Euclidean Algorithm ($\\text{hcf}(a,b) = \\text{hcf}(b,r)$ where $a = qb + r$).",
      zh: "引理 5.3(a)（整除线性组合法则）：若 $a \\mid b$ 且 $a \\mid c$，则对任意整数 $k, l \\in \\mathbb{Z}$ 均有 $a \\mid (kb + lc)$。这是辗转相除法 $\\text{hcf}(a,b) = \\text{hcf}(b,r)$ 的理论根基。"
    },
    {
      en: "Bézout's Lemma (Theorem 5.15, memorize verbatim!): Let $a, b \\in \\mathbb{Z}$ and let $h = \\text{hcf}(a,b)$. Then there exist $x, y \\in \\mathbb{Z}$ such that $h = xa + yb$. In particular, $\\text{hcf}(a,b) = 1 \\iff \\exists x, y \\in \\mathbb{Z}: xa + yb = 1$.",
      zh: "裴蜀引理（Bézout's Lemma, 定理 5.15，历年常考原文默写！）：设 $a, b \\in \\mathbb{Z}$，记 $h = \\text{hcf}(a,b)$，则存在整数 $x, y \\in \\mathbb{Z}$ 使得 $h = xa + yb$。特别地，$a, b$ 互素 $\\iff \\exists x,y \\in \\mathbb{Z}: xa + yb = 1$。"
    },
    {
      en: "Euclid's Lemma (Theorem 5.20): If $p$ is prime and $p \\mid ab$, then $p \\mid a$ or $p \\mid b$ (proved via Bézout!). This implies the Fundamental Theorem of Arithmetic (Theorem 5.24: unique prime factorization).",
      zh: "欧几里得引理（定理 5.20）：若 $p$ 是素数且 $p \\mid ab$，则 $p \\mid a$ 或 $p \\mid b$（利用裴蜀等式 $1 = xp + yb$ 乘以 $a$ 证明）。它是证明算术基本定理（唯一素因数分解，定理 5.24）的核心。"
    },
    {
      en: "Theorem 5.28: If $a, b \\in \\mathbb{N}$ are COPRIME ($\\text{hcf}(a,b)=1$) and $ab = c^n$ is a perfect $n$-th power, then BOTH $a$ and $b$ are perfect $n$-th powers! (Fails if $a,b$ are not coprime, e.g. $a=2, b=8, ab=16=4^2$ — tested in 2025-26 Exam Q1b(ii)!)",
      zh: "定理 5.28：若正整数 $a, b$ 互素（$\\text{hcf}(a,b)=1$）且乘积 $ab = c^n$ 是完全 $n$ 次方幂，则 $a$ 和 $b$ 各自都必是完全 $n$ 次方幂！（2025-26 真题 Q1b(ii) 故意删去“互素”条件设陷阱，反例 $a=2, b=8, ab=16=4^2$！）"
    }
  ],
  sections: [
    {
      id: "5.1",
      titleEn: "5.1–5.3 Factors, Division Theorem, HCF & Coprime Integers",
      titleZh: "5.1–5.3 因子性质、带余除法定理、最大公因数（HCF）与互素",
      intuition: {
        en: String.raw`<p><strong>Why does the Division Theorem $a = qd + r$ insist on $0 \le r < d$?</strong> Without the strict condition $0 \le r < d$, the quotient $q$ and remainder $r$ wouldn't be unique (e.g., $137 = 12 \cdot 11 + 5 = 11 \cdot 11 + 16 = 13 \cdot 11 - 6$). By forcing the remainder $r$ to live in the window $\{0, 1, \dots, d-1\}$, $q$ and $r$ are <strong>100% unique</strong>—even when $a$ is negative!</p>`,
        zh: String.raw`<p><strong>带余除法 $a = qd + r$ 为什么要强行规定余数 $0 \le r < d$？</strong> 如果不限制 $0 \le r < d$，商 $q$ 和余数 $r$ 就不唯一（例如 $137 = 12\times 11 + 5 = 11\times 11 + 16$）。一旦规定余数必须是非负且严格小于除数 $d$（即 $r \in \{0, 1, \dots, d-1\}$），商 $q$ 和余数 $r$ 就<strong>唯一确定</strong>！（⚠️ 注意负数除以正数：例如 $-17$ 除以 $5$，不能写 $-17 = (-3)\times 5 - 2$，必须向下取整写 $-17 = (-4)\times 5 + 3$，商 $q=-4$，余数 $r=3 \in [0,5)$！）</p>`
      },
      concepts: [
        {
          type: "lemma",
          labelEn: "Lemmas 5.2 & 5.3 (Properties of Divisibility) & Theorem 5.4 (Division Theorem)",
          labelZh: "引理 5.2、5.3（整除基本性质）与定理 5.4（带余除法定理）",
          contentEn: String.raw`<ul>
            <li><strong>Lemma 5.3 (Properties of Factors):</strong> Let $a, b, c, k, l \in \mathbb{Z}$.
              <ol>
                <li><strong>(Linear Combination):</strong> If $a \mid b$ and $a \mid c$, then $a \mid (kb + lc)$.</li>
                <li><strong>(Transitivity):</strong> If $a \mid b$ and $b \mid c$, then $a \mid c$.</li>
                <li><strong>(Antisymmetry up to sign):</strong> If $a \mid b$ and $b \mid a$, then $a = \pm b$.</li>
              </ol>
            </li>
            <li><strong>Theorem 5.4 (The Division Theorem):</strong> Let $a \in \mathbb{Z}$ and $d \in \mathbb{N}$. Then there exist <strong>unique</strong> $q, r \in \mathbb{Z}$ such that:
            $$a = qd + r \quad \text{and} \quad 0 \le r < d.$$
            Here $q$ is the <strong>quotient</strong> and $r = a \pmod d$ is the <strong>remainder</strong>. Note that $r = 0 \iff d \mid a$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>引理 5.3（整除的三大核心性质）：</strong> 设 $a, b, c, k, l \in \mathbb{Z}$：
              <ol>
                <li><strong>（线性组合性质）：</strong> 若 $a \mid b$ 且 $a \mid c$，则 $a \mid (kb + lc)$。</li>
                <li><strong>（传递性）：</strong> 若 $a \mid b$ 且 $b \mid c$，则 $a \mid c$。</li>
                <li><strong>（相互整除性）：</strong> 若 $a \mid b$ 且 $b \mid a$，则 $a = \pm b$。</li>
              </ol>
            </li>
            <li><strong>定理 5.4（带余除法定理）：</strong> 设 $a \in \mathbb{Z}$ 且 $d \in \mathbb{N}$。则存在<strong>唯一</strong>的整数 $q, r \in \mathbb{Z}$ 使得：
            $$a = qd + r \quad \text{且} \quad 0 \le r < d.$$
            其中 $q$ 称为<strong>商（Quotient）</strong>，$r$（记作 $a \pmod d$）称为<strong>余数（Remainder）</strong>。特别地，$r = 0 \iff d \mid a$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Uniqueness in Theorem 5.4:</strong> Suppose $a = qd + r = q'd + r'$ with $0 \le r, r' < d$. Then $r - r' = d(q' - q)$. If $q' - q \neq 0$, then $|q' - q| \ge 1 \implies |r - r'| = d|q' - q| \ge d$. However, since $0 \le r, r' < d$, the distance between $r$ and $r'$ satisfies $|r - r'| < d$, a contradiction! Thus $q' - q = 0 \implies q = q'$ and $r = r'$. $\square$</p>`,
          proofZh: String.raw`<p><strong>定理 5.4 唯一性的精妙证明：</strong> 假设存在两组整数使 $a = qd + r = q'd + r'$ 且 $0 \le r, r' < d$。移项得 $r - r' = d(q' - q)$。若 $q' - q \neq 0$，由于它是整数，必有 $|q' - q| \ge 1$，从而 $|r - r'| = d|q' - q| \ge d$。但因为 $r$ 和 $r'$ 都在 $[0, d)$ 区间内，它们之差的绝对值必然满足 $|r - r'| < d$，矛盾！故必有 $q' - q = 0$，即 $q = q'$ 且 $r = r'$。 $\square$</p>`,
          noteEn: String.raw`<strong>Examiner Traps (Theorem 5.4 &amp; 2017–18 Q6b):</strong> (1) Remainder $r$ MUST satisfy $0 \le r < d$ (for $-17$ divided by $5$, $q = -4, r = 3$, never $r = -2$). (2) To prove $\text{hcf}(x+yz, y) = \text{hcf}(x, y)$ (<strong>2017–18 Q6b</strong>), show via Lemma 5.3(a) that both pairs share the <em>exact same set of common factors</em>.`,
          noteZh: String.raw`<strong>⚠️ 考官反馈细节警示（定理 5.4 &amp; 2017–18 Q6b）：</strong> ① 带余除法余数必须满足 $0 \le r < d$（负数如 $-17 = (-4)\times 5 + 3$，余数是 $3$ 而非 $-2$）；② 证 $\text{hcf}(x+yz, y) = \text{hcf}(x, y)$（<strong>2017–18 真题 Q6b</strong>）最稳妥的方法是用引理 5.3(a) 双向证明两数对的公因子集合完全相同。`
        },
        {
          type: "definition",
          labelEn: "Definitions 5.6 & 5.9 (Highest Common Factor hcf(a,b) & Coprime Integers)",
          labelZh: "定义 5.6 与 5.9（最大公因数 hcf(a,b) 与互素 Coprime）",
          contentEn: String.raw`<ul>
            <li><strong>Highest Common Factor (Def 5.6):</strong> For $a, b \in \mathbb{Z}$ not both zero ($a^2 + b^2 \neq 0$), $\text{hcf}(a,b)$ (also written $\gcd(a,b)$) is the largest integer $h$ such that $h \mid a$ and $h \mid b$. By convention, $\text{hcf}(0,0) := 0$, and for $a \neq 0$, $\text{hcf}(a, 0) = |a|$. Also $\text{hcf}(a,b) = \text{hcf}(b,a) = \text{hcf}(-a,b)$.</li>
            <li><strong>Coprime Integers (Def 5.9):</strong> $a, b \in \mathbb{Z}$ are <strong>coprime</strong> (to each other) if $\text{hcf}(a, b) = 1$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>最大公因数（Highest Common Factor, 定义 5.6）：</strong> 设 $a, b \in \mathbb{Z}$ 不全为 0，同时整除 $a$ 和 $b$ 的最大整数称为 $a$ 与 $b$ 的最大公因数，讲义统一记作 <strong>$\text{hcf}(a,b)$</strong>（其他教材也记作 $\gcd(a,b)$）。约定 $\text{hcf}(0,0) := 0$，当 $a > 0$ 时 $\text{hcf}(a,0) = a$。</li>
            <li><strong>互素（Coprime, 定义 5.9）：</strong> 若 $\text{hcf}(a,b) = 1$，则称整数 $a$ 与 $b$ <strong>互素（coprime to each other）</strong>。例如任意两个不同的素数 $p \neq q$ 必互素。</li>
          </ul>`,
          noteEn: String.raw`<strong>Examiner Feedback Warnings (2022–23 Q1a &amp; 2025–26 Q1b):</strong> (1) "Coprime" means $\text{hcf}(a, b) = 1$, <em>not</em> divisibility $a \mid b$ or "$a, b$ are prime" ($8$ and $9$ are composite yet coprime! 2022–23 markers flagged candidates who confused coprimality with divisibility). (2) Coprimality is <strong>not transitive</strong>: $\text{hcf}(2,3) = 1$ and $\text{hcf}(3,4) = 1$, yet $\text{hcf}(2,4) = 2 \neq 1$.`,
          noteZh: String.raw`<strong>⚠️ 考官反馈概念死穴（2022–23 Q1a &amp; 2025–26 Q1b）：</strong> ① “互素（Coprime）”定义为 $\text{hcf}(a,b) = 1$，既不代表整除 $a \mid b$（2022–23 Q1a 考官反馈专门指出把互素当成整除的考生全题零分），也不要求 $a, b$ 本身是素数（如合数 $8$ 与 $9$ 互素）；② 互素<strong>不具有传递性</strong>（如 $2$ 与 $3$ 互素、$3$ 与 $4$ 互素，但 $\text{hcf}(2,4)=2\neq 1$）。`
        }
      ]
    },
    {
      id: "5.4",
      titleEn: "5.4–5.6 Euclidean Algorithm, Bézout's Lemma, Extended Euclidean Algorithm & LCM",
      titleZh: "5.4–5.6 欧几里得算法、裴蜀引理（Bézout's Lemma）、扩展欧几里得算法与最小公倍数",
      intuition: {
        en: String.raw`<p><strong>Why does the Euclidean Algorithm work so fast? (Lemma 5.11):</strong> When you divide $a = qb + r$, any number $c$ that divides both $a$ and $b$ also divides $r = a - qb$; and any number $c$ that divides both $b$ and $r$ also divides $a = qb + r$! Thus the pair $(a,b)$ and the smaller pair $(b,r)$ have the <strong>exact same set of common factors</strong>, so $\text{hcf}(a,b) = \text{hcf}(b,r)$!</p>
        <p><strong>How to do Extended Euclidean Back-Substitution without losing track:</strong></p>
        <ol>
          <li>Write down each division step $a_{k-1} = q_k a_k + a_{k+1}$, and beside each line (where $a_{k+1} \neq 0$), immediately isolate the remainder: $\mathbf{a_{k+1} = a_{k-1} - q_k a_k}$.</li>
          <li>Start from the <strong>second-to-last equation</strong> (which equals $h = \text{hcf}(a,b)$), and replace the smallest remainder using the line above it.</li>
          <li><strong>Golden Rule:</strong> Never multiply out the bracketed numbers $a_k$! Treat the numbers from the division chain like algebraic variables $\mathbf{[2681]}, \mathbf{[931]}, \mathbf{[819]}$ and only combine their coefficients!</li>
        </ol>`,
        zh: String.raw`<p><strong>辗转相除法为什么成立？（引理 5.11）：</strong> 当 $a = qb + r$ 时，任何整除 $a$ 和 $b$ 的公因子 $c$ 必整除 $r = a - qb$；反之任何整除 $b$ 和 $r$ 的公因子也必整除 $a = qb + r$！这意味着 $(a, b)$ 与 $(b, r)$ 拥有<strong>完全相同的公因子集合</strong>，因此最大公因数不变：$\text{hcf}(a, b) = \text{hcf}(b, r)$！</p>
        <p><strong>🔥 考场满分绝技：扩展欧几里得算法（反向回代求 $xa + yb = h$）不出错三原则：</strong></p>
        <ol>
          <li><strong>边除边移项：</strong> 在写正向除法 $a_{k-1} = q_k a_k + a_{k+1}$ 时，顺手在旁边写出余数表达式 $\mathbf{a_{k+1} = a_{k-1} - q_k \cdot a_k}$；</li>
          <li><strong>从倒数第二式起步：</strong> 从余数等于 $h = \text{hcf}(a,b)$ 的那一行开始，自下而上逐层把最小的余数代换掉；</li>
          <li><strong>把余数当成“字母变量”合并同类项，绝不算出乘积！</strong> 在回代过程中，把余数（如 $2681, 931, 819, 112, 35$）看作不可拆开的整体符号，只对它们前面的系数做加减乘法！最后一步一定要代入原数检验 $xa + yb$ 是否确实等于 $h$！</li>
        </ol>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Lemma 5.11, Theorem 5.15 (Bézout's Lemma), Corollary 5.17 & Lemma 5.19 (LCM)",
          labelZh: "引理 5.11、定理 5.15（裴蜀引理 Bézout's Lemma）、推论 5.17 与引理 5.19（最小公倍数）",
          contentEn: String.raw`<ul>
            <li><strong>Lemma 5.11 (Key to Euclidean Algorithm):</strong> Let $a, b, q, r \in \mathbb{Z}$. If $a = qb + r$, then $\text{hcf}(a, b) = \text{hcf}(b, r)$.</li>
            <li><strong>Theorem 5.15 (Bézout's Lemma — Memorize Verbatim!):</strong> Let $a, b \in \mathbb{Z}$ and let $h = \text{hcf}(a, b)$. Then there exist $x, y \in \mathbb{Z}$ such that:
            $$h = xa + yb.$$
            In other words, the highest common factor $h$ can be expressed as an integral linear combination of $a$ and $b$.</li>
            <li><strong>Corollary 5.17:</strong> If $c$ is any common factor of $a$ and $b$, then $c \mid \text{hcf}(a, b)$ (since $c \mid a \land c \mid b \implies c \mid (xa + yb) = h$).</li>
            <li><strong>Least Common Multiple (Def 5.18 &amp; Lemma 5.19):</strong> For $a, b \in \mathbb{N}$, $\text{lcm}(a, b)$ is the smallest $\ell \in \mathbb{N}$ such that $a \mid \ell$ and $b \mid \ell$ (with $\text{lcm}(a,0) = 0$), and satisfies:
            $$\text{lcm}(a, b) \cdot \text{hcf}(a, b) = ab.$$</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>引理 5.11（辗转相除核心引理）：</strong> 设 $a, b, q, r \in \mathbb{Z}$，若 $a = qb + r$，则 $\text{hcf}(a, b) = \text{hcf}(b, r)$。</li>
            <li><strong>定理 5.15（Bézout's Lemma / 裴蜀引理——考场必背英文原句！）：</strong><br/>
            <em>"Let $a, b \in \mathbb{Z}$ and let $h = \text{hcf}(a, b)$. Then there exist $x, y \in \mathbb{Z}$ such that $h = xa + yb$."</em>（即最大公因数 $h$ 可以表示为 $a$ 与 $b$ 的整系数线性组合。）</li>
            <li><strong>推论 5.17：</strong> $a$ 和 $b$ 的任何公因子 $c$ 必整除最大公因数 $\text{hcf}(a,b)$（证明：由 $h = xa + yb$ 及引理 5.3(a) 立得 $c \mid h$）。</li>
            <li><strong>最小公倍数与最大公因数关系（定义 5.18 与引理 5.19）：</strong> 对任意正整数 $a, b \in \mathbb{N}$，有：
            $$\text{lcm}(a, b) \cdot \text{hcf}(a, b) = ab.$$</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Direct / Least-Element Proof of Bézout's Lemma (p. 50):</strong> Assume $a, b \neq 0$ and consider the set of all integral linear combinations $S := \{ua + vb \in \mathbb{Z} \mid u, v \in \mathbb{Z}\}$. Since $|a| \in S \cap \mathbb{N}$, $S \cap \mathbb{N}$ is non-empty and has a least element $h = xa + yb$ ($x, y \in \mathbb{Z}$).</p>
          <ol>
            <li><strong>Show $h \mid a$ and $h \mid b$:</strong> By the Division Theorem, $a = qh + r$ with $0 \le r < h$. Then $r = a - q(xa + yb) = (1 - qx)a + (-qy)b \in S$. If $r > 0$, then $r \in S \cap \mathbb{N}$ with $r < h$, contradicting that $h$ is the least element of $S \cap \mathbb{N}$! Thus $r = 0 \implies h \mid a$. Similarly $h \mid b$.</li>
            <li><strong>Show $h \ge c$ for any common factor $c$:</strong> If $c \mid a$ and $c \mid b$, then by Lemma 5.3(a), $c \mid (xa + yb) = h$, so $c \le h$. Thus $h = \text{hcf}(a, b)$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>裴蜀引理（定理 5.15）的最小正整数直接证法（讲义第 50 页）：</strong> 设 $a, b \neq 0$，考察所有整系数线性组合构成的集合 $S := \{ua + vb \mid u, v \in \mathbb{Z}\}$。因为 $|a| \in S \cap \mathbb{N}$，非空自然数子集 $S \cap \mathbb{N}$ 必有最小元素，记为 $h = xa + yb$ $(x, y \in \mathbb{Z})$。下面证明 $h = \text{hcf}(a,b)$：</p>
          <ol>
            <li><strong>先证 $h$ 是公因子（$h \mid a$ 且 $h \mid b$）：</strong> 由带余除法，设 $a = qh + r$ $(0 \le r < h)$。则余数 $r = a - q(xa + yb) = (1 - qx)a + (-qy)b \in S$。若 $r \neq 0$，则 $r \in S \cap \mathbb{N}$ 且 $r < h$，与 $h$ 是 $S \cap \mathbb{N}$ 中最小元素矛盾！故必有 $r = 0$，即 $h \mid a$。同理 $h \mid b$。</li>
            <li><strong>再证 $h$ 最大：</strong> 对 $a, b$ 的任意公因子 $c \in \mathbb{N}$，由引理 5.3(a) 知 $c \mid (xa + yb) = h$，从而 $c \le h$。故 $h = \text{hcf}(a, b)$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<strong>Four High-Frequency Examiner Feedback Warnings:</strong>
          <ul>
            <li><strong>2017–18 Q6(a):</strong> In Bézout's Lemma, $x, y$ MUST be specified as <strong>integers</strong> ($x, y \in \mathbb{Z}$), and $(x, y)$ is <em>not unique</em>—claiming uniqueness loses marks!</li>
            <li><strong>2017–18 Q6(b):</strong> Writing $ua + vb = c$ only implies $\text{hcf}(a,b) \mid c$ (unless $c = 1$, where $\text{hcf}(a,b) \mid 1 \implies \text{hcf}(a,b) = 1$).</li>
            <li><strong>2024–25 Q1(a):</strong> The <em>extended</em> Euclidean algorithm must track the coefficient updates $(x_{k+1}, y_{k+1}) = (x_{k-1} - q_k x_k, y_{k-1} - q_k y_k)$ (or explicit back-substitution), not merely the remainders $a_k$!</li>
            <li><strong>2021–22 Q1(b):</strong> Always substitute $(x, y)$ back into $xa + yb$ on your exam script to catch sign errors during long back-substitutions.</li>
          </ul>`,
          noteZh: String.raw`<strong>🔥 历年考官反馈四大高频扣分点汇总：</strong>
          <ul>
            <li><strong>2017–18 Q6(a)：</strong> 默写 Bézout's Lemma 必须写明系数<strong>属于整数 $x, y \in \mathbb{Z}$</strong>（实数上平凡），且切忌画蛇添足写“唯一存在”（裴蜀系数有无穷多组，写 unique 必扣分）！</li>
            <li><strong>2017–18 Q6(b)：</strong> 形如 $ua + vb = c$ 的等式只能推出 $\text{hcf}(a,b) \mid c$，<strong>不能</strong>直接推出 $\text{hcf}(a,b) = c$（唯有 $c = 1$ 时因正因子只有 $1$ 才等价于互素）。</li>
            <li><strong>2024–25 Q1(a)：</strong> 画<strong>扩展</strong>欧几里得算法流程图时，必须包含系数 $(x_k, y_k)$ 的同步递推（或反向回代步骤）；只画余数辗转相除只是普通欧几里得算法！</li>
            <li><strong>2021–22 Q1(b)：</strong> 多步回代极易算错正负号，算出 $(x, y)$ 后务必代回 $xa + yb$ 验算！</li>
          </ul>`
        }
      ]
    },
    {
      id: "5.7",
      titleEn: "5.7–5.9 Euclid's Lemma, Fundamental Theorem of Arithmetic (FTA) & Consequences",
      titleZh: "5.7–5.9 欧几里得引理、算术基本定理（唯一分解）及其三大推论",
      intuition: {
        en: String.raw`<p><strong>Why does $p \mid ab \implies p \mid a \text{ or } p \mid b$ hold for primes $p$, but NOT for composites (like $6 \mid 4 \times 3$)?</strong> Because a prime $p$ cannot be split into smaller pieces! If $p \nmid b$, then the only positive factors of $p$ are $1$ and $p$, so $\text{hcf}(p, b) = 1$. By Bézout's Lemma, $1 = xp + yb$; multiplying by $a$ gives $a = axp + y(ab)$, and since $p$ divides both terms on the RHS, $p \mid a$!</p>
        <p><strong>Three Huge Consequences of Unique Prime Factorization (Section 5.9):</strong></p>
        <ol>
          <li><strong>Irrationality of $\sqrt{a}$ (Theorem 5.27):</strong> If $a \in \mathbb{N}$ is not a perfect square, then $\sqrt{a} \notin \mathbb{Q}$.</li>
          <li><strong>Coprime Product $= n$-th Power (Theorem 5.28/5.29):</strong> If $\text{hcf}(a,b) = 1$ and $ab = c^n$, then since $a$ and $b$ share NO prime factors, every prime factor $p_i^{n s_i}$ in $c^n$ must go <em>entirely</em> into $a$ or <em>entirely</em> into $b$! Thus $a$ and $b$ are themselves $n$-th powers!</li>
          <li><strong>Diophantine / Mordell Equations (Example 5.30):</strong> Solving $4x^2 = y^3 + 1 \iff y^3 = (2x+1)(2x-1)$ by showing $\text{hcf}(2x+1, 2x-1) = 1$, so both $2x+1$ and $2x-1$ must be perfect cubes differing by 2!</li>
        </ol>`,
        zh: String.raw`<p><strong>欧几里得引理（定理 5.20：$p \mid ab \implies p \mid a \text{ 或 } p \mid b$）的本质：</strong> 合数不满足这一性质（例如 $6 \mid 4 \times 3 = 12$，但 $6 \nmid 4$ 且 $6 \nmid 3$，因为 $6$ 的素因子 $2$ 和 $3$ 分散到了 $4$ 和 $3$ 里）。而素数 $p$ 是不可再分的“原子”！如果 $p \nmid b$，则 $\text{hcf}(p,b) = 1$，由裴蜀引理写出 $1 = xp + yb$，两边同乘 $a$ 得 $a = (ax)p + y(ab)$，右边两项都被 $p$ 整除，故 $p \mid a$！</p>
        <p><strong>算术基本定理（唯一素因数分解，5.8–5.9 节）的三大威力：</strong></p>
        <ol>
          <li><strong>证明无理数（定理 5.27）：</strong> 只要正整数 $a$ 不是完全平方数，$\sqrt{a}$ 就一定是无理数。</li>
          <li><strong>互素乘积为 $n$ 次方幂（定理 5.28/5.29）：</strong> 若 $\text{hcf}(a,b) = 1$ 且 $ab = c^n$，由于 $a$ 和 $b$ <strong>没有任何公共素因子</strong>，$c^n$ 中每个素因子的 $n$ 的倍数次幂要么整锅端给 $a$，要么整锅端给 $b$，因此 $a$ 和 $b$ 的所有素因子指数全都是 $n$ 的倍数，即 $a, b$ 各自都是完全 $n$ 次方幂！</li>
          <li><strong>秒杀丢番图方程（例 5.30）：</strong> 证 $4x^2 = y^3 + 1$ 无非零整数解——移项因式分解为 $y^3 = (2x+1)(2x-1)$，证明两个奇因子 $2x+1$ 与 $2x-1$ 互素，由定理 5.29 知二者必同时为完全立方数，而相差 2 的完全立方数只有 $1$ 和 $-1$，故 $x=0$！</li>
        </ol>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 5.20 (Euclid's Lemma), Theorem 5.24 (FTA), Theorem 5.27 & Theorem 5.28/5.29",
          labelZh: "定理 5.20（欧几里得引理）、定理 5.24（算术基本定理）、定理 5.27 与定理 5.28/5.29",
          contentEn: String.raw`<ul>
            <li><strong>Theorem 5.20 (Euclid's Lemma) &amp; Corollary 5.21:</strong> If $p \in \mathbb{N}$ is prime and $a, b \in \mathbb{Z}$, then $p \mid ab \implies p \mid a \text{ or } p \mid b$. Generally, $p \mid a_1 a_2 \cdots a_n \implies \exists i \in \{1,\dots,n\}: p \mid a_i$.</li>
            <li><strong>Theorem 5.24 (Fundamental Theorem of Arithmetic):</strong> Every integer $n > 1$ can be written uniquely as a product of ordered primes $n = p_1 p_2 \cdots p_k$ with $p_1 \le p_2 \le \dots \le p_k$ (or in canonical form $n = p_1^{s_1} p_2^{s_2} \cdots p_k^{s_k}$ with $p_1 < p_2 < \dots < p_k$ and $s_i \in \mathbb{N}$).</li>
            <li><strong>Theorem 5.27:</strong> If $a \in \mathbb{N}$ is not a perfect square, then $\sqrt{a}$ is irrational ($\sqrt{a} \notin \mathbb{Q}$).</li>
            <li><strong>Theorem 5.28 (for $\mathbb{N}$) &amp; Theorem 5.29 (for $\mathbb{Z}$):</strong> Let $a, b, n \in \mathbb{N}$. If $a$ is coprime to $b$ ($\text{hcf}(a,b) = 1$) and $ab$ is a perfect $n$-th power ($ab = c^n$), then both $a$ and $b$ are perfect $n$-th powers.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定理 5.20（欧几里得引理）与推论 5.21：</strong> 设 $p$ 为素数，$a, b \in \mathbb{Z}$，若 $p \mid ab$，则 $p \mid a$ 或 $p \mid b$。推广：若 $p \mid a_1 a_2 \cdots a_n$，则存在某个 $i$ 使 $p \mid a_i$。</li>
            <li><strong>定理 5.24（算术基本定理 / 唯一素因数分解定理）：</strong> 任意大于 1 的自然数 $n > 1$ 都可以唯一地分解为递增素数的乘积 $n = p_1^{s_1} p_2^{s_2} \cdots p_k^{s_k}$（其中 $p_1 < p_2 < \dots < p_k$ 为素数，$s_i \in \mathbb{N}$）。约定 $1$ 的素因数分解为空乘积（$k=0$）。</li>
            <li><strong>定理 5.27：</strong> 若自然数 $a \in \mathbb{N}$ 不是完全平方数，则 $\sqrt{a}$ 是无理数。</li>
            <li><strong>定理 5.28（自然数版）与定理 5.29（整数版）：</strong> 设 $a, b, n \in \mathbb{N}$。若 <strong>$a$ 与 $b$ 互素</strong> 且 $ab = c^n$ 是完全 $n$ 次方幂，则 $a$ 和 $b$ 各自都是完全 $n$ 次方幂（若 $a,b \in \mathbb{Z}$，当 $n$ 为奇数时 $a=r^n, b=s^n$；当 $n$ 为偶数时 $a=r^n, b=s^n$ 或 $-a=r^n, -b=s^n$）。</li>
          </ul>`,
          noteEn: String.raw`<strong>Examiner Feedback Pitfalls (2020–21 Q1b, 2023–24 Q1c &amp; 2025–26 Q1b):</strong> (1) Corollary 5.21 gives $p \mid a_1\cdots a_n \implies \exists i: p \mid a_i$ (<em>at least one</em> factor, not every factor; in 2020–21 Q1(b), fix one $k \in \{1,\dots,p-1\}$ and clear $k!$ first). (2) Theorem 5.28 fails without $\text{hcf}(a,b) = 1$ ($2 \times 8 = 16 = 4^2$, 2025–26 Q1(b)(ii)), and in Diophantine factorisations like $y^3 = (3x+1)(3x-1)$, always check whether the two factors are actually coprime before invoking Theorem 5.29!`,
          noteZh: String.raw`<strong>⚠️ 考官反馈三大陷阱（2020–21 Q1b、2023–24 Q1c &amp; 2025–26 Q1b）：</strong> ① 推论 5.21 只能推出素数 $p$ 整除乘积中的<strong>至少一个</strong>因子而非全部因子（2020–21 Q1b 须先固定 $1 \le k \le p-1$ 并去分母写成 $k!\binom{p}{k} = p(p-1)\cdots(p-k+1)$）；② 定理 5.28 绝不可漏掉<strong>互素前提 $\text{hcf}(a,b)=1$</strong>（2025–26 Q1b(ii) 反例 $2\times 8=16$），同理在丢番图方程因式分解（如 $y^3=(3x+1)(3x-1)$）中套用定理 5.29 前必须先核实两因子是否真的恒互素！`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "lec-5-1",
      sourceEn: "Lecture Notes Lemma 5.3 (p. 44) & Corollary 5.21 (p. 52) (Left as Exercises)",
      sourceZh: "讲义留白证明全解：引理 5.3 (a)(b)(c) 整除性质与推论 5.21 欧几里得引理归纳推广",
      questionEn: String.raw`<p><strong>(1) Prove Lemma 5.3 (p. 44):</strong> Let $a, b, c, k, l \in \mathbb{Z}$.</p>
      <ul>
        <li>(a) If $a \mid b$ and $a \mid c$, then $a \mid (kb + lc)$.</li>
        <li>(b) If $a \mid b$ and $b \mid c$, then $a \mid c$.</li>
        <li>(c) If $a \mid b$ and $b \mid a$, then $a = \pm b$.</li>
      </ul>
      <p><strong>(2) Prove Corollary 5.21 (p. 52) by induction on $n$:</strong> If $p \in \mathbb{N}$ is prime and $p \mid a_1 a_2 \cdots a_n$ ($a_i \in \mathbb{Z}$), then $\exists i \in \{1, \dots, n\}$ such that $p \mid a_i$.</p>`,
      questionZh: String.raw`<p><strong>(1) 证明讲义第 44 页留作练习的引理 5.3：</strong> 设 $a, b, c, k, l \in \mathbb{Z}$。</p>
      <ul>
        <li>(a) 若 $a \mid b$ 且 $a \mid c$，则 $a \mid (kb + lc)$。</li>
        <li>(b) 若 $a \mid b$ 且 $b \mid c$，则 $a \mid c$。</li>
        <li>(c) 若 $a \mid b$ 且 $b \mid a$，则 $a = \pm b$。</li>
      </ul>
      <p><strong>(2) 用数学归纳法证明讲义第 52 页推论 5.21：</strong> 设 $p$ 为素数，$a_1, \dots, a_n \in \mathbb{Z}$。若 $p \mid a_1 a_2 \cdots a_n$，则存在 $i \in \{1, \dots, n\}$ 使得 $p \mid a_i$。</p>`,
      solutionEn: String.raw`<p><strong>(1) Proof of Lemma 5.3:</strong></p>
      <ul>
        <li><strong>(a)</strong> Since $a \mid b$ and $a \mid c$, there exist $x, y \in \mathbb{Z}$ such that $b = ax$ and $c = ay$. Then:
        $$kb + lc = k(ax) + l(ay) = a(kx + ly).$$
        Since $k, x, l, y \in \mathbb{Z}$, we have $z := kx + ly \in \mathbb{Z}$, so $a \mid (kb + lc)$.</li>
        <li><strong>(b)</strong> Since $a \mid b$ and $b \mid c$, there exist $x, y \in \mathbb{Z}$ such that $b = ax$ and $c = by$. Substituting $b = ax$ gives $c = (ax)y = a(xy)$ with $xy \in \mathbb{Z}$, so $a \mid c$.</li>
        <li><strong>(c)</strong> Since $a \mid b$ and $b \mid a$, there exist $x, y \in \mathbb{Z}$ such that $b = ax$ and $a = by$. If $a = 0$, then $b = 0 \cdot x = 0$, so $a = \pm b$ holds. If $a \neq 0$, substituting $b = ax$ into $a = by$ gives $a = axy \implies a(1 - xy) = 0$. Since $a \neq 0$, we have $xy = 1$. Since $x, y \in \mathbb{Z}$, the only integer divisors of $1$ are $y = \pm 1$, which implies $a = \pm b$.</li>
      </ul>
      <p><strong>(2) Proof of Corollary 5.21 (by Induction on $n$):</strong></p>
      <ul>
        <li><strong>Base Step ($n = 1$):</strong> If $p \mid a_1$, then $p \mid a_i$ holds with $i = 1$ (and for $n = 2$, this is Theorem 5.20).</li>
        <li><strong>Induction Step:</strong> Suppose the statement holds for some $k \in \mathbb{N}$. Suppose $p \mid a_1 a_2 \cdots a_k a_{k+1} = (a_1 \cdots a_k) \cdot a_{k+1}$. By Theorem 5.20 (applied to $A = a_1 \cdots a_k$ and $B = a_{k+1}$), either $p \mid a_{k+1}$ (in which case we take $i = k+1$) or $p \mid a_1 \cdots a_k$ (in which case by the induction hypothesis $\exists i \in \{1, \dots, k\}$ such that $p \mid a_i$). In both cases, $\exists i \in \{1, \dots, k+1\}$ with $p \mid a_i$. $\square$</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>(1) 引理 5.3 的严格证明：</strong></p>
      <ul>
        <li><strong>(a)</strong> 因 $a \mid b$ 且 $a \mid c$，由定义 4.1 存在 $x, y \in \mathbb{Z}$ 使 $b = ax,\; c = ay$。于是：
        $$kb + lc = k(ax) + l(ay) = a(kx + ly).$$
        因为整数对加乘法封闭，$z := kx + ly \in \mathbb{Z}$，故 $a \mid (kb + lc)$。</li>
        <li><strong>(b)</strong> 存在 $x, y \in \mathbb{Z}$ 使 $b = ax,\; c = by$。代入得 $c = (ax)y = a(xy)$，因 $xy \in \mathbb{Z}$，故 $a \mid c$。</li>
        <li><strong>(c)</strong> 存在 $x, y \in \mathbb{Z}$ 使 $b = ax,\; a = by$。若 $a = 0$，则 $b = 0 \cdot x = 0$，显然 $a = \pm b$；若 $a \neq 0$，代入得 $a = a(xy) \implies xy = 1$。因为 $x, y \in \mathbb{Z}$，整数相乘等于 $1$ 只有 $x = y = 1$ 或 $x = y = -1$，故 $a = \pm b$。</li>
      </ul>
      <p><strong>(2) 推论 5.21 的数学归纳法证明：</strong></p>
      <ul>
        <li><strong>奠基步（$n = 1, 2$）：</strong> $n=1$ 时显然成立；$n=2$ 时即为定理 5.20（欧几里得引理）。</li>
        <li><strong>归纳步：</strong> 假设对某个 $k \ge 1$ 命题成立。当 $p \mid a_1 \cdots a_k a_{k+1}$ 时，将其看作两个整数 $A = a_1 \cdots a_k$ 与 $B = a_{k+1}$ 的乘积 $p \mid A \cdot B$。由定理 5.20 知：$p \mid a_{k+1}$（此时取 $i = k+1$ 即成立），或 $p \mid a_1 \cdots a_k$（此时由归纳假设知存在 $i \in \{1, \dots, k\}$ 使 $p \mid a_i$）。综上，命题对 $n = k+1$ 成立。 $\square$</li>
      </ul>`,
      keyPointEn: String.raw`Notice how Proof (1)(c) carefully handles the case $a = 0$ before cancelling $a$ from $a = axy$! Always check for $0$ before dividing!`,
      keyPointZh: String.raw`满分细节：在证 (1)(c) 从 $a = axy$ 约去 $a$ 之前，必须先单独讨论 $a = 0$ 的情况，否则直接约分会被扣严谨分！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Euclidean & Extended Euclidean Algorithm (Guaranteed 6–20 Marks!)",
      titleZh: "考法一：欧几里得与扩展欧几里得算法（每年必考 6–20 分核心大题！）",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2025–26 Q1(c)</strong> ($\text{hcf}(751, 502)$), <strong>2024–25 Q1(a),(b),(c)</strong> (flowchart + $\text{hcf}(671, 314) = 671x + 314y$, 20 marks!), <strong>2022–23 Q1(c)</strong> ($\text{hcf}(987, 376) = 47$), and <strong>2021–22 Q1(b)</strong> ($\text{hcf}(945, 856) = 945x + 856y$)! Show every division and back-substitution step, include coefficient updates if asked for the <em>extended</em> algorithm (2024–25 Q1a Feedback), and plug $(x,y)$ back in to check signs (2021–22 Q1b Feedback).`,
      descZh: String.raw`<strong>J1AC 每年必考送分大题！</strong> 涵盖 <strong>2021–22 Q1(b)</strong> $\text{hcf}(945,856)$、<strong>2022–23 Q1(c)</strong> $\text{hcf}(987,376)=47$、<strong>2024–25 Q1(a)–(c)</strong> 扩展算法流程图 + $\text{hcf}(671,314)=671x+314y$（合占 20 分！）、<strong>2025–26 Q1(c)</strong> $\text{hcf}(751,502)$。谨记考官反馈：描述<strong>扩展</strong>算法不可漏掉系数递推（2024–25 Q1a），回代完毕必须代回原式验算符号（2021–22 Q1b）！`
    },
    {
      titleEn: "Pattern 2: Bézout's Lemma Bookwork & Coprime / HCF Proofs",
      titleZh: "考法二：裴蜀引理原文默写与互素 / 最大公因数证明",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2017–18 Q6(a),(b)</strong> (state Bézout's Lemma + prove $\text{hcf}(x+yz, y) = \text{hcf}(x,y)$), <strong>2022–23 Q1(a)</strong> ($\gcd(a,c)=1 \land \gcd(b,c)=1 \implies \gcd(ab,c)=1$, Lemma 6.18b), and <strong>2022–23 Q3(a)(i)</strong>! Remember: state $x,y \in \mathbb{Z}$ without claiming uniqueness (2017–18 Q6a), never confuse coprimality with divisibility (2022–23 Q1a), and prove general hcf equalities via common-divisor sets rather than a single linear combination.`,
      descZh: String.raw`<strong>2017–18 Q6(a),(b)</strong>（默写 Bézout 引理 + 证 $\text{hcf}(x+yz,y)=\text{hcf}(x,y)$）、<strong>2022–23 Q1(a)</strong>（讲义引理 6.18b 互素可乘性）与 <strong>2022–23 Q3(a)(i)</strong> 反复考察！牢记三大考官扣分点：① 默写 Bézout 须指明 $x,y \in \mathbb{Z}$ 且不可写唯一（2017–18 Q6a）；② 切勿把互素当成整除（2022–23 Q1a）；③ 一般 $\text{hcf}$ 相等须证公因子集合相同，单写线性组合只能证整除关系（2017–18 Q6b）。`
    },
    {
      titleEn: "Pattern 3: Coprime Counterexamples, Prime Divisibility & Factorial FTA",
      titleZh: "考法三：互素与完全平方数反例、二项式素整除 & 阶乘唯一分解",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>2020–21 Q1(b)</strong> ($p \mid \binom{p}{k}$ for $1 \le k \le p-1$), <strong>2023–24 Q1(c)</strong> (prime factorisation of $10!$), and <strong>2025–26 Q1(b)(i),(ii)</strong> (coprimality is NOT transitive: $a=2,b=3,c=4$; $ab = \text{square} \not\implies a,b = \text{squares}$ without coprimality: $a=2,b=8$).`,
      descZh: String.raw`<strong>2020–21 真题 Q1(b)</strong>（证 $p \mid \binom{p}{k}$，$1\le k\le p-1$）、<strong>2023–24 真题 Q1(c)</strong>（求 $10!$ 的标准素因数分解）与 <strong>2025–26 真题 Q1(b)(i),(ii)</strong>（互素非传递反例 $2,3,4$；删去互素条件后 $ab$ 为平方数反例 $2\times 8=16$）构成高频小题群。`
    }
  ],
  practiceQuestions: []
};

CourseHub.data("j1ac").ch5.practiceQuestions = [
  {
    id: "q-ch5-1",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "2025-26 Exam Q1(c) [6] (+ Bézout Extension) & 2024-25 Exam Q1(b),(c) [7+5]",
    sourceTagZh: "2025-26 真题 Q1(c) [6分]（附 Bézout 拓展）& 2024-25 真题 Q1(b),(c) [7+5分]",
    questionEn: String.raw`<p>(a) [2025-26 Exam Q1(c) [6] + practice extension] Use the Euclidean algorithm to find $\text{hcf}(751, 502)$. <em>(Practice extension: also back-substitute to find $x, y \in \mathbb{Z}$ such that $751x + 502y = \text{hcf}(751, 502)$.)</em></p>
    <p>(b) [2024-25 Exam Q1(b),(c)] Use the Euclidean algorithm to find $\text{hcf}(671, 314)$ [7], and use your working to find $x, y \in \mathbb{Z}$ such that $\text{hcf}(671, 314) = 671x + 314y$. [5]</p>`,
    questionZh: String.raw`<p>(a) [2025-26 真题 Q1(c) [6分] + 拓展练习] 用欧几里得算法求 $\text{hcf}(751, 502)$。<em>（附加回代练习：进一步求出满足 $751x + 502y = \text{hcf}(751, 502)$ 的整数 $x, y$。）</em></p>
    <p>(b) [2024-25 真题 Q1(b),(c)] 用欧几里得算法求 $\text{hcf}(671, 314)$ [7分]，并利用计算过程求出整数 $x, y \in \mathbb{Z}$ 使得 $\text{hcf}(671, 314) = 671x + 314y$。 [5分]</p>`,
    hintEn: String.raw`Keep the division remainders in brackets like $[751], [502], [249], [4]$ when back-substituting so you never make arithmetic errors!`,
    hintZh: String.raw`回代时把每一步的被除数和余数加方括号（如 $[751], [502], [249], [4]$）看作整体，只合并系数！`,
    answerShortEn: String.raw`(a) $\text{hcf}(751, 502) = 1 = 125(751) - 187(502)$; (b) $\text{hcf}(671, 314) = 1 = -73(671) + 156(314)$.`,
    answerShortZh: String.raw`(a) $\text{hcf}(751, 502) = 1 = 125\times 751 - 187\times 502$；(b) $\text{hcf}(671, 314) = 1 = -73\times 671 + 156\times 314$。`,
    solutionEn: String.raw`<p><strong>(a) $\text{hcf}(751, 502)$:</strong></p>
    $$\begin{aligned}
    751 &= 1 \cdot 502 + 249 &&\implies 249 = 751 - 1 \cdot 502 \\
    502 &= 2 \cdot 249 + 4 &&\implies 4 = 502 - 2 \cdot 249 \\
    249 &= 62 \cdot 4 + 1 &&\implies 1 = 249 - 62 \cdot 4 \\
    4 &= 4 \cdot 1 + 0.
    \end{aligned}$$
    Thus $\text{hcf}(751, 502) = \mathbf{1}$. Reversing the steps (back-substitution):
    $$\begin{aligned}
    1 &= 249 - 62 \cdot 4 = 249 - 62 \cdot (502 - 2 \cdot 249) = 125 \cdot 249 - 62 \cdot 502 \\
    &= 125 \cdot (751 - 1 \cdot 502) - 62 \cdot 502 = \mathbf{125} \cdot 751 + (\mathbf{-187}) \cdot 502.
    \end{aligned}$$
    <p><strong>(b) $\text{hcf}(671, 314)$:</strong></p>
    $$\begin{aligned}
    671 &= 2 \cdot 314 + 43 &&\implies 43 = 671 - 2 \cdot 314 \quad (1)\\
    314 &= 7 \cdot 43 + 13 &&\implies 13 = 314 - 7 \cdot 43 \quad (2)\\
    43 &= 3 \cdot 13 + 4 &&\implies 4 = 43 - 3 \cdot 13 \quad (3)\\
    13 &= 3 \cdot 4 + 1 &&\implies 1 = 13 - 3 \cdot 4 \quad (4)\\
    4 &= 4 \cdot 1 + 0.
    \end{aligned}$$
    Thus $\text{hcf}(671, 314) = \mathbf{1}$. Reversing equations (4) to (1):
    $$\begin{aligned}
    1 &= 13 - 3 \cdot 4 = 13 - 3(43 - 3 \cdot 13) = -3 \cdot 43 + 10 \cdot 13 \\
    &= -3 \cdot 43 + 10(314 - 7 \cdot 43) = 10 \cdot 314 - 73 \cdot 43 \\
    &= 10 \cdot 314 - 73(671 - 2 \cdot 314) = \mathbf{-73} \cdot 671 + \mathbf{156} \cdot 314.
    \end{aligned}$$
    (Check: $-73 \times 671 + 156 \times 314 = -48983 + 48984 = 1$! Hence $x = -73, y = 156$.)</p>
    <p><strong>Check both outputs:</strong> In (a), $125\cdot751-187\cdot502=93875-93874=1$. Finding the last non-zero remainder gives the hcf; the back-substitution is the additional work needed to find $x,y$. These coefficients are not unique: replacing $(125,-187)$ by $(125+502,-187-751)=(627,-938)$ adds $502\cdot751-751\cdot502=0$ to the identity and gives another valid pair.</p>`,
    solutionZh: String.raw`<p><strong>(a) 求 $\text{hcf}(751, 502)$：</strong></p>
    $$\begin{aligned}
    751 &= 1 \cdot 502 + 249 &&\implies 249 = 751 - 1 \cdot 502 \\
    502 &= 2 \cdot 249 + 4 &&\implies 4 = 502 - 2 \cdot 249 \\
    249 &= 62 \cdot 4 + 1 &&\implies 1 = 249 - 62 \cdot 4 \\
    4 &= 4 \cdot 1 + 0.
    \end{aligned}$$
    由引理 5.11 得 $\text{hcf}(751, 502) = \mathbf{1}$。反向回代：
    $$1 = 249 - 62(502 - 2 \cdot 249) = 125 \cdot 249 - 62 \cdot 502 = 125(751 - 502) - 62 \cdot 502 = \mathbf{125} \cdot 751 - \mathbf{187} \cdot 502.$$
    <p><strong>(b) 求 $\text{hcf}(671, 314)$ 及 Bézout 系数 $x, y$：</strong></p>
    $$\begin{aligned}
    671 &= 2 \cdot 314 + 43 &&\implies 43 = 671 - 2 \cdot 314 \quad (1)\\
    314 &= 7 \cdot 43 + 13 &&\implies 13 = 314 - 7 \cdot 43 \quad (2)\\
    43 &= 3 \cdot 13 + 4 &&\implies 4 = 43 - 3 \cdot 13 \quad (3)\\
    13 &= 3 \cdot 4 + 1 &&\implies 1 = 13 - 3 \cdot 4 \quad (4)\\
    4 &= 4 \cdot 1 + 0.
    \end{aligned}$$
    因此 $\text{hcf}(671, 314) = \mathbf{1}$。自下而上逐式回代：
    $$\begin{aligned}
    1 &= 13 - 3 \cdot 4 \underset{(3)}{=} 13 - 3(43 - 3 \cdot 13) = -3 \cdot 43 + 10 \cdot 13 \\
    &\underset{(2)}{=} -3 \cdot 43 + 10(314 - 7 \cdot 43) = 10 \cdot 314 - 73 \cdot 43 \\
    &\underset{(1)}{=} 10 \cdot 314 - 73(671 - 2 \cdot 314) = \mathbf{-73} \cdot 671 + \mathbf{156} \cdot 314.
    \end{aligned}$$
    （验算：$-73 \times 671 + 156 \times 314 = -48983 + 48984 = 1$，完全正确！故 $x = -73,\; y = 156$。）</p>
    <p><strong>两个输出都要验算：</strong> (a) 中 $125\cdot751-187\cdot502=93875-93874=1$。找到最后一个非零余数，只是求出了最大公因数；还需反向回代，才能得到题目要求的 $x,y$。系数也并不唯一：把 $(125,-187)$ 改为 $(125+502,-187-751)=(627,-938)$，只是在恒等式中加上 $502\cdot751-751\cdot502=0$，仍然得到一组正确答案。</p>`
  },
  {
    id: "q-ch5-2",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "2022-23 Exam Q1c & 2021-22 Exam Q1b (Extended Euclidean Algorithm)",
    sourceTagZh: "2022-23 真题 Q1c & 2021-22 真题 Q1b（扩展欧几里得算法真题双练）",
    questionEn: String.raw`<p>(a) [2022-23 Exam Q1c] Find $\text{hcf}(987, 376)$ and express it as a linear combination of $987$ and $376$ using the extended Euclidean algorithm. [6]</p>
    <p>(b) [2021-22 Exam Q1b] Use the extended Euclidean algorithm to find $x, y \in \mathbb{Z}$ such that $\text{hcf}(945, 856) = 945x + 856y$. [6]</p>`,
    questionZh: String.raw`<p>(a) [2022-23 真题 Q1c] 使用扩展欧几里得算法求 $\text{hcf}(987, 376)$，并将其表示为 $987$ 与 $376$ 的整系数线性组合。 [6分]</p>
    <p>(b) [2021-22 真题 Q1b] 使用扩展欧几里得算法求出整数 $x, y \in \mathbb{Z}$ 使得 $\text{hcf}(945, 856) = 945x + 856y$。 [6分]</p>`,
    hintEn: String.raw`In (a), notice $\text{hcf}(987, 376) = 47 > 1$ (takes 5 division steps)! In (b), $\text{hcf}(945, 856) = 1$ (10 steps down consecutive Fibonacci remainders).`,
    hintZh: String.raw`注意 (a) 的最大公因数不是 1，而是 $\text{hcf}(987, 376) = 47$（共经 5 步带余除法除尽）！而 (b) 的最大公因数为 $1$（余数恰沿斐波那契数列递降，共 10 步）。`,
    answerShortEn: String.raw`(a) $\text{hcf}(987, 376) = 47 = -3(987) + 8(376)$; (b) $\text{hcf}(945, 856) = 1 = -327(945) + 361(856)$.`,
    answerShortZh: String.raw`(a) $\text{hcf}(987, 376) = 47 = -3\times 987 + 8\times 376$；(b) $\text{hcf}(945, 856) = 1 = -327\times 945 + 361\times 856$。`,
    solutionEn: String.raw`<p><strong>(a) $\text{hcf}(987, 376)$:</strong></p>
    $$\begin{aligned}
    987 &= 2 \cdot 376 + 235 &&\implies 235 = 987 - 2 \cdot 376 \\
    376 &= 1 \cdot 235 + 141 &&\implies 141 = 376 - 1 \cdot 235 \\
    235 &= 1 \cdot 141 + 94 &&\implies 94 = 235 - 1 \cdot 141 \\
    141 &= 1 \cdot 94 + 47 &&\implies 47 = 141 - 1 \cdot 94 \\
    94 &= 2 \cdot 47 + 0.
    \end{aligned}$$
    Thus $\text{hcf}(987, 376) = \mathbf{47}$. Back-substituting:
    $$\begin{aligned}
    47 &= 141 - 94 = 141 - (235 - 141) = 2 \cdot 141 - 235 \\
    &= 2(376 - 235) - 235 = 2 \cdot 376 - 3 \cdot 235 \\
    &= 2 \cdot 376 - 3(987 - 2 \cdot 376) = \mathbf{-3} \cdot 987 + \mathbf{8} \cdot 376.
    \end{aligned}$$
    <p><strong>(b) $\text{hcf}(945, 856)$:</strong></p>
    $$\begin{aligned}
    945 &= 1 \cdot 856 + 89 &&\implies 89 = 945 - 856 \\
    856 &= 9 \cdot 89 + 55 &&\implies 55 = 856 - 9 \cdot 89 \\
    89 &= 1 \cdot 55 + 34 &&\implies 34 = 89 - 55 \\
    55 &= 1 \cdot 34 + 21 &&\implies 21 = 55 - 34 \\
    34 &= 1 \cdot 21 + 13 &&\implies 13 = 34 - 21 \\
    21 &= 1 \cdot 13 + 8 &&\implies 8 = 21 - 13 \\
    13 &= 1 \cdot 8 + 5 &&\implies 5 = 13 - 8 \\
    8 &= 1 \cdot 5 + 3 &&\implies 3 = 8 - 5 \\
    5 &= 1 \cdot 3 + 2 &&\implies 2 = 5 - 3 \\
    3 &= 1 \cdot 2 + 1 &&\implies 1 = 3 - 2.
    \end{aligned}$$
    Since the remainders $89, 55, 34, 21, 13, 8, 5, 3, 2, 1$ are consecutive Fibonacci numbers, back-substituting from $1=3-2$ gives:
      $$\begin{aligned}
    1 &= 3 - (5 - 3) = 2\cdot 3 - 5 = 2(8 - 5) - 5 = 2\cdot 8 - 3\cdot 5 = 2\cdot 8 - 3(13 - 8) = 5\cdot 8 - 3\cdot 13 \\
    &= 5(21 - 13) - 3\cdot 13 = 5\cdot 21 - 8\cdot 13 = 5\cdot 21 - 8(34 - 21) = 13\cdot 21 - 8\cdot 34 \\
    &= 13(55 - 34) - 8\cdot 34 = 13\cdot 55 - 21\cdot 34 = 13\cdot 55 - 21(89 - 55) = 34\cdot 55 - 21\cdot 89 \\
    &= 34(856 - 9\cdot 89) - 21\cdot 89 = 34\cdot 856 - 327\cdot 89 \\
    &= 34\cdot 856 - 327(945 - 856) = \mathbf{-327} \cdot 945 + \mathbf{361} \cdot 856.
    \end{aligned}$$
    (Check: $-327 \times 945 + 361 \times 856 = -309,015 + 309,016 = 1$! Thus $x = -327, y = 361$.)</p>`,
    solutionZh: String.raw`<p><strong>(a) 2022-23 真题 $\text{hcf}(987, 376)$：</strong></p>
    $$\begin{aligned}
    987 &= 2 \cdot 376 + 235 &&\implies 235 = 987 - 2 \cdot 376 \\
    376 &= 1 \cdot 235 + 141 &&\implies 141 = 376 - 235 \\
    235 &= 1 \cdot 141 + 94 &&\implies 94 = 235 - 141 \\
    141 &= 1 \cdot 94 + 47 &&\implies 47 = 141 - 94 \\
    94 &= 2 \cdot 47 + 0.
    \end{aligned}$$
    故 $\text{hcf}(987, 376) = \mathbf{47}$。反向回代：
    $$47 = 141 - 94 = 2\cdot 141 - 235 = 2\cdot 376 - 3\cdot 235 = 2\cdot 376 - 3(987 - 2\cdot 376) = \mathbf{-3}\cdot 987 + \mathbf{8}\cdot 376.$$
    <p><strong>(b) 2021-22 真题 $\text{hcf}(945, 856)$：</strong></p>
    <ul>
      <li>第一步：$945 = 1 \cdot 856 + 89 \implies 89 = 945 - 856$；</li>
      <li>第二步：$856 = 9 \cdot 89 + 55 \implies 55 = 856 - 9 \cdot 89$；</li>
      <li>第三至十步：注意到 $89$ 和 $55$ 正好是相邻的斐波那契数！因此余数依次为 $34, 21, 13, 8, 5, 3, 2, 1$，商全部是 $1$。</li>
      <li>由斐波那契回代规律得 $1 = 34 \cdot 55 - 21 \cdot 89$（验算：$34\times 55 - 21\times 89 = 1870 - 1869 = 1$）。</li>
      <li>继续将 $55 = 856 - 9 \cdot 89$ 与 $89 = 945 - 856$ 代入：
      $$1 = 34(856 - 9 \cdot 89) - 21 \cdot 89 = 34 \cdot 856 - 327 \cdot 89 = 34 \cdot 856 - 327(945 - 856) = \mathbf{-327} \cdot 945 + \mathbf{361} \cdot 856.$$</li>
    </ul>
    （验算：$-327 \times 945 + 361 \times 856 = -309015 + 309016 = 1$，故 $x = -327,\; y = 361$。）</p>`
  },
  {
    id: "q-ch5-3",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2022-23 Exam Q1a & Lecture Notes Lemma 6.18(b)",
    sourceTagZh: "2022-23 真题 Q1a & 讲义第 69 页留白练习 Lemma 6.18(b)（互素可乘性证明）",
    questionEn: String.raw`<p>Suppose that $a, b, c$ are integers, $a$ is coprime to $c$, and $b$ is coprime to $c$. Prove that $ab$ and $c$ are coprime. [5]</p>`,
    questionZh: String.raw`<p>设 $a, b, c \in \mathbb{Z}$，若 $a$ 与 $c$ 互素，且 $b$ 与 $c$ 互素。证明 $ab$ 与 $c$ 互素。（注：本题既是讲义第 69 页引理 6.18(b) 的课后练习，又是 2022-23 期末真题第 1(a) 题！） [5分]</p>`,
    hintEn: String.raw`By Bézout's Lemma, write $x_1 a + y_1 c = 1$ and $x_2 b + y_2 c = 1$, multiply the two equations together, and group the multiples of $c$!`,
    hintZh: String.raw`由裴蜀引理（Bézout's Lemma），写出 $x_1 a + y_1 c = 1$ 与 $x_2 b + y_2 c = 1$，将两式相乘并把含 $c$ 的项合并，立得 $(ab)X + cY = 1$！`,
    answerShortEn: String.raw`Multiply $(x_1 a + y_1 c)(x_2 b + y_2 c) = 1$ to get $(x_1 x_2)(ab) + (x_1 a y_2 + y_1 x_2 b + y_1 y_2 c)c = 1$, so $\text{hcf}(ab, c) = 1$.`,
    answerShortZh: String.raw`将 $x_1 a + y_1 c = 1$ 与 $x_2 b + y_2 c = 1$ 相乘得 $(x_1 x_2)(ab) + (\dots)c = 1$，故 $\text{hcf}(ab, c) = 1$。`,
    solutionEn: String.raw`<p><strong>Proof (via Bézout's Lemma):</strong></p>
    <ol>
      <li>Since $\text{hcf}(a, c) = 1$ and $\text{hcf}(b, c) = 1$, by Bézout's Lemma (Theorem 5.15) there exist integers $x_1, y_1, x_2, y_2 \in \mathbb{Z}$ such that:
      $$x_1 a + y_1 c = 1 \quad \text{and} \quad x_2 b + y_2 c = 1.$$</li>
      <li>Multiplying these two equations together gives:
      $$1 = (x_1 a + y_1 c)(x_2 b + y_2 c) = (x_1 x_2)(ab) + (x_1 a y_2 + y_1 x_2 b + y_1 y_2 c)c.$$</li>
      <li>Let $X := x_1 x_2 \in \mathbb{Z}$ and $Y := x_1 a y_2 + y_1 x_2 b + y_1 y_2 c \in \mathbb{Z}$. Then:
      $$X(ab) + Yc = 1.$$</li>
      <li>Let $h = \text{hcf}(ab, c) \ge 1$. Since $h \mid ab$ and $h \mid c$, by Lemma 5.3(a) we have $h \mid (X(ab) + Yc) = 1$, so $h = 1$. Hence $ab$ and $c$ are coprime. $\square$</li>
    </ol>
    <p><strong>Read “coprime” correctly:</strong> It means hcf equal to $1$, not divisibility. An alternative proof is to suppose $d=\text{hcf}(ab,c)>1$ and take a prime divisor $p$ of $d$. Then $p\mid ab$ forces $p\mid a$ or $p\mid b$ by Euclid's Lemma; together with $p\mid c$, either case contradicts one of the hypotheses. The integral linear combination above is another proof of exactly this conclusion.</p>`,
    solutionZh: String.raw`<p><strong>考场 5 分满分证明（利用 Bézout's Lemma）：</strong></p>
    <ol>
      <li>因为 $a$ 与 $c$ 互素且 $b$ 与 $c$ 互素，即 $\text{hcf}(a,c) = 1$ 且 $\text{hcf}(b,c) = 1$，由裴蜀引理（定理 5.15）知存在整数 $x_1, y_1, x_2, y_2 \in \mathbb{Z}$ 使得：
      $$x_1 a + y_1 c = 1 \quad \text{且} \quad x_2 b + y_2 c = 1.$$</li>
      <li>将两式左右相乘并展开：
      $$1 = (x_1 a + y_1 c)(x_2 b + y_2 c) = (x_1 x_2)(ab) + (x_1 a y_2 + y_1 x_2 b + y_1 y_2 c)c.$$</li>
      <li>令 $X := x_1 x_2 \in \mathbb{Z}$，$Y := x_1 a y_2 + y_1 x_2 b + y_1 y_2 c \in \mathbb{Z}$，则有：
      $$X(ab) + Yc = 1.$$</li>
      <li>设 $h = \text{hcf}(ab, c) \ge 1$。因为 $h \mid ab$ 且 $h \mid c$，由引理 5.3(a) 知 $h \mid (X(ab) + Yc) = 1$，从而 $h = 1$，即 $ab$ 与 $c$ 互素。 $\square$</li>
    </ol>
    <p><strong>“互素”不是“整除”：</strong> 它表示最大公因数为 $1$。还可换一种思路：若 $d=\text{hcf}(ab,c)>1$，取 $d$ 的一个素因子 $p$，则 $p\mid ab$；由欧几里得引理，$p\mid a$ 或 $p\mid b$。再结合 $p\mid c$，无论哪种情况都与题设的一组互素条件矛盾。上面的整数线性组合法与这个反证法证明的是同一个结论。</p>`
  },
  {
    id: "q-ch5-4",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "2025-26 Exam Q1(b)(i)–(ii) [4 of 8] (Coprime & Perfect Square Counterexamples)",
    sourceTagZh: "2025-26 真题 Q1(b)(i)(ii) [8分大题中的4分]（互素传递性与完全平方数条件反例）",
    questionEn: String.raw`<p>Determine whether each of the following statements from 2025–26 Exam Q1(b) (parts (i)–(ii) of an 8-mark, 4-part question; parts (iii)–(iv) are in Ch 4) is True or False. If True, justify your answer; if False, give a concrete counterexample:</p>
    <p>(i) Let $a, b, c \in \mathbb{N}^+$. If $a$ and $b$ are coprime, and $b$ and $c$ are coprime, then $a$ and $c$ are coprime. [2]</p>
    <p>(ii) Let $a, b \in \mathbb{N}^+$ be such that $ab$ is a perfect square. Then $a$ and $b$ are both perfect squares. [2]</p>`,
    questionZh: String.raw`<p>判断下列来自 2025–26 期末真题第 1(b) 题（原卷 (i)–(iv) 四小题合占 8 分，(iii)–(iv) 见第 4 章）的两个命题的真假（若为真给出证明，若为假给出具体反例）：</p>
    <p>(i) 设 $a, b, c \in \mathbb{N}^+$。若 $a$ 与 $b$ 互素，且 $b$ 与 $c$ 互素，则 $a$ 与 $c$ 互素。 [2分]</p>
    <p>(ii) 设 $a, b \in \mathbb{N}^+$ 使得 $ab$ 是完全平方数，则 $a$ 和 $b$ 都是完全平方数。 [2分]</p>`,
    hintEn: String.raw`In (i), try $a = 2, b = 3, c = 2$ (or $c = 4$). In (ii), Theorem 5.28 requires $\text{hcf}(a,b) = 1$! Try $a = 2, b = 8$.`,
    hintZh: String.raw`(i) 互素关系不具有传递性！取 $a=2, b=3, c=2$（或 $c=4$）；(ii) 故意删掉了定理 5.28 中“$a,b$ 互素”的前提！取 $a=2, b=8$。`,
    answerShortEn: String.raw`(i) False ($a=2, b=3, c=2$); (ii) False ($a=2, b=8 \implies ab=16=4^2$).`,
    answerShortZh: String.raw`(i) 假（反例 $a=2, b=3, c=2$）；(ii) 假（反例 $a=2, b=8, ab=16=4^2$）。`,
    solutionEn: String.raw`<ul>
      <li><strong>(i) False!</strong> Counterexample: Let $a = 2, b = 3, c = 2$ (or $c = 4$). Then $\text{hcf}(a,b) = \text{hcf}(2,3) = 1$ and $\text{hcf}(b,c) = \text{hcf}(3,2) = 1$, but $\text{hcf}(a,c) = \text{hcf}(2,2) = 2 \neq 1$, so $a$ and $c$ are not coprime.</li>
      <li><strong>(ii) False!</strong> Counterexample: Let $a = 2$ and $b = 8$ (or $a = 2, b = 2$). Then $ab = 16 = 4^2$ is a perfect square, but neither $a = 2$ nor $b = 8$ is a perfect square! (Note: Theorem 5.28 requires the additional hypothesis that $a$ and $b$ are coprime.)</li>
    </ul>
    <p><strong>A counterexample has two jobs:</strong> It must satisfy every hypothesis and fail the conclusion. In (i), using $a=c=2$ is allowed: separately named variables are not required to be distinct. In (ii), $2\cdot8=16$ checks the square-product hypothesis explicitly. If the missing coprimality assumption were restored, then for every prime the two factor exponents could not both be positive; the even exponent in the product would therefore force each individual exponent to be even, as in Theorem 5.28.</p>`,
    solutionZh: String.raw`<ul>
      <li><strong>(i) False（假）！</strong> 反例：取 $a = 2,\; b = 3,\; c = 2$（若要求互异可取 $c = 4$）。此时 $\text{hcf}(2, 3) = 1$ 且 $\text{hcf}(3, 4) = 1$，但 $\text{hcf}(2, 4) = 2 \neq 1$，故 $a$ 与 $c$ 不互素。</li>
      <li><strong>(ii) False（假）！</strong> 反例：取 $a = 2,\; b = 8$（或 $a = b = 2$）。此时 $ab = 16 = 4^2$ 是完全平方数，但 $a = 2$ 和 $b = 8$ 都不是完全平方数！（出题人故意删去了讲义定理 5.28 中“$a$ is coprime to $b$”这一核心条件！）</li>
    </ul>
    <p><strong>反例必须同时完成两件事：</strong> 满足全部题设，并使结论失败。(i) 中取 $a=c=2$ 完全允许，变量名字不同不代表数值必须不同；(ii) 中则要明确算出 $2\cdot8=16$，核实“乘积为完全平方数”这一前提。若补回互素条件，每个素因子就不能同时出现在两数中；乘积的素因子指数为偶数，便会迫使两数各自的指数都为偶数，这正是定理 5.28 的作用。</p>`
  },
  {
    id: "q-ch5-5",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2017-18 Exam Q6a,b & 2024-25 Exam Q1a (Bézout & Flowchart)",
    sourceTagZh: "2017-18 真题 Q6a,b & 2024-25 真题 Q1a（Bézout 定理默写、HCF 不变性与流程图）",
    questionEn: String.raw`<p>(a) [2017-18 Exam Q6a &amp; 2022-23 Exam Q3a(i)] State <em>Bézout's lemma</em>. [3]</p>
    <p>(b) [2017-18 Exam Q6b] Let $x, y, z$ be positive integers. Prove that $\text{hcf}(x + yz, y) = \text{hcf}(x, y)$. [4]</p>
    <p>(c) [2024-25 Exam Q1a] Describe the steps / flowchart of the <em>extended Euclidean algorithm</em> for finding $h = \text{hcf}(a,b)$ and $x, y \in \mathbb{Z}$ such that $xa + yb = h$. [8]</p>`,
    questionZh: String.raw`<p>(a) [2017-18 真题 Q6a &amp; 2022-23 真题 Q3a(i)] 完整叙述<strong>裴蜀引理（Bézout's lemma）</strong>。 [3分]</p>
    <p>(b) [2017-18 真题 Q6b] 设 $x, y, z$ 为正整数，证明：$\text{hcf}(x + yz, y) = \text{hcf}(x, y)$。 [4分]</p>
    <p>(c) [2024-25 真题 Q1a] 绘制或用结构化步骤清晰描述<strong>扩展欧几里得算法（Extended Euclidean Algorithm）</strong>的流程图（输入正整数 $a \ge b$，输出 $h = \text{hcf}(a,b)$ 及满足 $xa + yb = h$ 的整数 $x, y$）。 [8分]</p>`,
    hintEn: String.raw`For (b), show that any common factor of $x+yz$ and $y$ is a common factor of $x$ and $y$, and vice versa (just like the proof of Lemma 5.11!).`,
    hintZh: String.raw`(b) 完全仿照讲义引理 5.11 的证明：证“$x+yz$ 与 $y$ 的公因子集合”等于“$x$ 与 $y$ 的公因子集合”！(c) 画出初始化 $(x_0,y_0)=(1,0), (x_1,y_1)=(0,1)$ 并随带余除法同步递推 $x_{k+1} = x_{k-1} - q_k x_k$ 的循环流程。`,
    answerShortEn: String.raw`Show $(x+yz, y)$ and $(x, y)$ share the exact same common factors by Lemma 5.3(a).`,
    answerShortZh: String.raw`利用引理 5.3(a) 证明数对 $(x+yz, y)$ 与 $(x, y)$ 具有完全相同的公因子集合。`,
    solutionEn: String.raw`<p><strong>(a) Bézout's Lemma (Theorem 5.15):</strong> Let $a, b \in \mathbb{Z}$ and let $h = \text{hcf}(a, b)$. Then there exist integers $x, y \in \mathbb{Z}$ such that $h = xa + yb$.</p>
    <p><strong>(b) Proof:</strong> Let $c \in \mathbb{Z}$ be a common factor of $x$ and $y$ ($c \mid x$ and $c \mid y$). By Lemma 5.3(a), $c \mid (1 \cdot x + z \cdot y) = x + yz$, so $c$ is a common factor of $x + yz$ and $y$.<br/>
    Conversely, let $c \in \mathbb{Z}$ be a common factor of $x + yz$ and $y$ ($c \mid (x+yz)$ and $c \mid y$). By Lemma 5.3(a), $c \mid (1 \cdot (x+yz) - z \cdot y) = x$, so $c$ is a common factor of $x$ and $y$.<br/>
    Since $(x + yz, y)$ and $(x, y)$ have the exact same set of common factors, they have the same highest common factor: $\text{hcf}(x + yz, y) = \text{hcf}(x, y)$.</p>
    <p><strong>(c) Flowchart / Algorithm Structure for Extended Euclidean Algorithm:</strong></p>
    <ol>
      <li><strong>Start / Input:</strong> Read $a, b \in \mathbb{N}$ with $a \ge b$.</li>
      <li><strong>Initialize:</strong> Set $a_0 \leftarrow a,\; a_1 \leftarrow b$, and Bézout coefficient trackers $(x_0, y_0) \leftarrow (1, 0)$ (since $a_0 = 1a + 0b$) and $(x_1, y_1) \leftarrow (0, 1)$ (since $a_1 = 0a + 1b$), $k \leftarrow 1$.</li>
      <li><strong>Decision (Loop Condition):</strong> Is $a_k \neq 0$?
        <ul>
          <li><strong>If YES ($a_k \neq 0$):</strong>
            <br/>• Divide $a_{k-1}$ by $a_k$ to find quotient $q_k \in \mathbb{Z}$ and remainder $a_{k+1} \in \mathbb{Z}$ with $a_{k-1} = q_k a_k + a_{k+1}$ and $0 \le a_{k+1} < a_k$.
            <br/>• Update Bézout coefficients: $x_{k+1} \leftarrow x_{k-1} - q_k x_k$ and $y_{k+1} \leftarrow y_{k-1} - q_k y_k$ (so $a_{k+1} = x_{k+1}a + y_{k+1}b$).
            <br/>• Increment $k \leftarrow k + 1$ and loop back to Decision.</li>
          <li><strong>If NO ($a_k = 0$):</strong> Proceed to Output.</li>
        </ul>
      </li>
      <li><strong>Output / Stop:</strong> Return $h = a_{k-1}$ and $(x, y) = (x_{k-1}, y_{k-1})$ satisfying $h = xa + yb$.</li>
    </ol>
    <p><strong>Two frequent logical slips:</strong> Bézout's coefficients are <em>integers</em>, and the theorem says that some such pair exists, not that it is unique. Also, an arbitrary identity $ua+vb=h$ only implies $\text{hcf}(a,b)\mid h$; for example $6+10=16$ but $\text{hcf}(6,10)=2$. To certify a proposed positive hcf $h$, also show $h\mid a$ and $h\mid b$: then every common divisor divides the displayed combination $h$, while $h$ is itself a common divisor.</p><p><strong>Why the algorithm is “extended”:</strong> Every remainder carries the invariant $a_k=x_ka+y_kb$. Subtracting $q_k$ times the current row from the previous row updates the remainder and both coefficients together. Keeping only the remainders gives the ordinary Euclidean algorithm and does not yet describe the required extended algorithm.</p>`,
    solutionZh: String.raw`<p><strong>(a) 裴蜀引理（Bézout's Lemma）标准英文默写：</strong><br/>
    <em>"Let $a, b \in \mathbb{Z}$ and let $h = \text{hcf}(a, b)$. Then there exist $x, y \in \mathbb{Z}$ such that $h = xa + yb$."</em></p>
    <p><strong>(b) 证明：</strong> 设 $c$ 是 $x$ 和 $y$ 的任意公因子（即 $c \mid x$ 且 $c \mid y$）。由引理 5.3(a) 知 $c \mid (1\cdot x + z\cdot y) = x + yz$，故 $c$ 也是 $x + yz$ 与 $y$ 的公因子。<br/>
    反之，设 $c$ 是 $x + yz$ 与 $y$ 的任意公因子（即 $c \mid (x+yz)$ 且 $c \mid y$）。由引理 5.3(a) 知 $c \mid (1\cdot(x+yz) - z\cdot y) = x$，故 $c$ 也是 $x$ 与 $y$ 的公因子。<br/>
    因此，数对 $(x+yz, y)$ 与 $(x, y)$ 具有完全相同的公因子集合，故它们的最大公因数必相等：$\text{hcf}(x+yz, y) = \text{hcf}(x, y)$。</p>
    <p><strong>(c) 扩展欧几里得算法流程图（2024-25 真题 Q1a 8分标准结构）：</strong></p>
    <ol>
      <li><strong>【开始 / 输入框 (Start / Input)】</strong> 输入正整数 $a, b \in \mathbb{N}$ $(a \ge b)$。</li>
      <li><strong>【初始化处理框 (Process)】</strong> 令 $a_0 \leftarrow a,\; a_1 \leftarrow b$；初始化线性组合系数 $(x_0, y_0) \leftarrow (1, 0)$（对应 $a_0 = 1\cdot a + 0\cdot b$），$(x_1, y_1) \leftarrow (0, 1)$（对应 $a_1 = 0\cdot a + 1\cdot b$），步数 $k \leftarrow 1$。</li>
      <li><strong>【菱形判断框 (Decision)】</strong> 判断 $a_k \neq 0$ 是否成立？
        <ul>
          <li><strong>若“是（Yes）”：</strong> 进入处理框：① 作带余除法求商 $q_k$ 与余数 $a_{k+1} = a_{k-1} - q_k a_k$ $(0 \le a_{k+1} < a_k)$；② 同步递推系数 $x_{k+1} \leftarrow x_{k-1} - q_k x_k$，$y_{k+1} \leftarrow y_{k-1} - q_k y_k$；③ $k \leftarrow k + 1$，箭头回到判断框。</li>
          <li><strong>若“否（No，即 $a_k = 0$）”：</strong> 跳出循环进入输出框。</li>
        </ul>
      </li>
      <li><strong>【输出 / 结束框 (Output / End)】</strong> 输出最大公因数 $h = a_{k-1}$ 及系数 $x = x_{k-1},\; y = y_{k-1}$（满足 $h = xa + yb$）。</li>
    </ol>
    <p><strong>两个高频逻辑陷阱：</strong> 裴蜀系数必须属于<strong>整数</strong>，定理保证存在，却不保证唯一。另外，任意恒等式 $ua+vb=h$ 只能推出 $\text{hcf}(a,b)\mid h$；例如 $6+10=16$，但 $\text{hcf}(6,10)=2$。若要据此认证一个正的最大公因数 $h$，还必须说明 $h\mid a$、$h\mid b$：这样 $h$ 本身是公因子，而任意公因子都整除线性组合 $h$，结论才完整。</p><p><strong>为什么叫“扩展”欧几里得算法？</strong> 每个余数都同时保留 $a_k=x_ka+y_kb$ 这一恒等式。用前一行减去当前行的 $q_k$ 倍时，余数与两列系数必须同步更新。只写余数递推，描述的仍然只是普通欧几里得算法，还没有完成题目要求的“扩展”部分！</p>`
  },
  {
    id: "q-ch5-6",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "2023-24 Exam Q1c (Prime Factorization of 10!)",
    sourceTagZh: "2023-24 真题 Q1c（无计算器求 10! 的标准素因数分解）",
    questionEn: String.raw`<p>Calculate the prime factorisation of $10!$. [3]</p>`,
    questionZh: String.raw`<p>求 $10!$ 的素因数分解（写成 $p_1^{s_1} p_2^{s_2} \cdots p_k^{s_k}$ 的标准形式）。 [3分]</p>`,
    hintEn: String.raw`Don't multiply $10! = 3,628,800$! Just factor each number $2, 3, 4=2^2, 5, 6=2\cdot 3, 7, 8=2^3, 9=3^2, 10=2\cdot 5$ and add the exponents of $2, 3, 5, 7$!`,
    hintZh: String.raw`千万不要算出 $10! = 3628800$ 再去除！直接把 $2, 3, 4=2^2, 5, 6=2\cdot 3, 7, 8=2^3, 9=3^2, 10=2\cdot 5$ 中素数 $2, 3, 5, 7$ 的指数分别相加（或用勒让德公式）！`,
    answerShortEn: String.raw`$10! = 2^8 \cdot 3^4 \cdot 5^2 \cdot 7$.`,
    answerShortZh: String.raw`$10! = 2^8 \cdot 3^4 \cdot 5^2 \cdot 7$。`,
    solutionEn: String.raw`<p>Write $10! = 2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 \cdot 7 \cdot 8 \cdot 9 \cdot 10$ and factor each composite number into primes:
    $$10! = 2 \cdot 3 \cdot (2^2) \cdot 5 \cdot (2 \cdot 3) \cdot 7 \cdot (2^3) \cdot (3^2) \cdot (2 \cdot 5).$$
    Collecting the powers of each prime $2, 3, 5, 7$:</p>
    <ul>
      <li>Power of $2$: $1 + 2 + 1 + 3 + 1 = 8$ (or by Legendre's formula: $\lfloor\frac{10}{2}\rfloor + \lfloor\frac{10}{4}\rfloor + \lfloor\frac{10}{8}\rfloor = 5 + 2 + 1 = 8$).</li>
      <li>Power of $3$: $1 + 1 + 2 = 4$ ($\lfloor\frac{10}{3}\rfloor + \lfloor\frac{10}{9}\rfloor = 3 + 1 = 4$).</li>
      <li>Power of $5$: $1 + 1 = 2$ ($\lfloor\frac{10}{5}\rfloor = 2$).</li>
      <li>Power of $7$: $1$.</li>
    </ul>
    <p>Therefore, <strong>$10! = 2^8 \cdot 3^4 \cdot 5^2 \cdot 7$</strong>.</p>`,
    solutionZh: String.raw`<p>将 $10! = 2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 \cdot 7 \cdot 8 \cdot 9 \cdot 10$ 中的每个因子分解为素数幂：
    $$10! = 2 \cdot 3 \cdot (2^2) \cdot 5 \cdot (2 \cdot 3) \cdot 7 \cdot (2^3) \cdot (3^2) \cdot (2 \cdot 5).$$
    分别统计各素因子 $2, 3, 5, 7$ 的总指数：</p>
    <ul>
      <li>$2$ 的指数：$1 + 2 + 1 + 3 + 1 = 8$（或用勒让德公式：$\lfloor 10/2 \rfloor + \lfloor 10/4 \rfloor + \lfloor 10/8 \rfloor = 5 + 2 + 1 = 8$）；</li>
      <li>$3$ 的指数：$1 + 1 + 2 = 4$（$\lfloor 10/3 \rfloor + \lfloor 10/9 \rfloor = 3 + 1 = 4$）；</li>
      <li>$5$ 的指数：$1 + 1 = 2$；</li>
      <li>$7$ 的指数：$1$。</li>
    </ul>
    <p>因此，<strong>$10! = 2^8 \cdot 3^4 \cdot 5^2 \cdot 7$</strong>。</p>`
  },
  {
    id: "q-ch5-7",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2020-21 Exam Q1b (Prime Divisibility of Binomial Coefficients)",
    sourceTagZh: "2020-21 真题 Q1b（用欧几里得引理证明 p 整除二项式系数 C(p, k)）",
    questionEn: String.raw`<p>Let $p$ be a prime number. Show that $p \mid \binom{p}{k}$ for all $k = 1, 2, \dots, p - 1$. You may use Corollary 5.21: if $p$ divides the product of a list of integers, then $p$ divides one of the numbers in that list. [3]</p>`,
    questionZh: String.raw`<p>设 $p$ 为素数。证明：对所有 $k = 1, 2, \dots, p - 1$，都有 $p \mid \binom{p}{k}$。（可直接引用推论 5.21：若素数 $p$ 整除若干个整数的乘积，则 $p$ 必整除其中至少一个整数。） [3分]</p>`,
    hintEn: String.raw`Clear the denominator to write $k! \binom{p}{k} = p(p-1)\cdots(p-k+1)$, so $p \mid k!\binom{p}{k}$. Can $p$ divide $k! = 1 \cdot 2 \cdots k$ when $1 \le k \le p-1$?`,
    hintZh: String.raw`去分母写成整数等式 $k! \binom{p}{k} = p(p-1)\cdots(p-k+1)$，从而 $p \mid k! \binom{p}{k}$。由于 $1 \le k \le p-1$，$p$ 能整除 $k! = 1 \cdot 2 \cdots k$ 吗？`,
    answerShortEn: String.raw`$p \mid k!\binom{p}{k} = p(p-1)\cdots(p-k+1)$; since $1 \le k \le p-1$, $p$ divides none of $1,\dots,k$, so by Corollary 5.21 $p \nmid k!$, forcing $p \mid \binom{p}{k}$.`,
    answerShortZh: String.raw`由 $k!\binom{p}{k} = p(p-1)\cdots(p-k+1)$ 知 $p \mid k!\binom{p}{k}$；又因 $k < p$，由推论 5.21 知 $p \nmid k!$，故 $p \mid \binom{p}{k}$。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> By definition of binomial coefficients, for $1 \le k \le p - 1$, $\binom{p}{k} \in \mathbb{N}$ satisfies:
    $$k! \binom{p}{k} = p(p - 1)(p - 2)\cdots(p - k + 1).$$
    Clearly $p$ divides the RHS, so $p \mid k! \binom{p}{k} = 1 \cdot 2 \cdots k \cdot \binom{p}{k}$. By Corollary 5.21 (Euclid's Lemma), $p$ must divide at least one of the factors $1, 2, \dots, k$, or $\binom{p}{k}$. However, since $1 \le k \le p - 1$, every integer $j \in \{1, 2, \dots, k\}$ satisfies $1 \le j < p$, so $p \nmid j$. Therefore, $p$ must divide $\binom{p}{k}$. $\square$</p>
    <p><strong>Keep $k$ arbitrary but fixed:</strong> The proof treats each $k\in\{1,\ldots,p-1\}$ separately. Proving that $p$ divides a product of all the binomial coefficients would establish only that at least one factor is divisible by $p$, not that every factor is. The endpoints are deliberately excluded: $\binom p0=\binom pp=1$, so neither is divisible by $p$.</p>`,
    solutionZh: String.raw`<p><strong>证明：</strong> 对任意 $1 \le k \le p - 1$，二项式系数 $\binom{p}{k} \in \mathbb{N}$ 满足整数等式：
    $$k! \binom{p}{k} = p(p - 1)(p - 2)\cdots(p - k + 1).$$
    上式右端含有因子 $p$，故 $p \mid k! \binom{p}{k} = 1 \cdot 2 \cdots k \cdot \binom{p}{k}$。由推论 5.21（欧几里得引理推广），素数 $p$ 必整除乘积中的某一个因子。然而由于 $1 \le k \le p - 1$，对所有 $j \in \{1, 2, \dots, k\}$ 都有 $1 \le j < p$，故 $p \nmid j$。因此 $p$ 只能整除 $\binom{p}{k}$，即 $p \mid \binom{p}{k}$。 $\square$</p>
    <p><strong>先固定任意一个 $k$，再证明：</strong> 上面的论证对每个 $k\in\{1,\ldots,p-1\}$ 分别成立。若把所有组合数乘在一起，只证明 $p$ 整除那个大乘积，最多能推出“至少一个因子被 $p$ 整除”，推不出“每个因子都被整除”。两个端点也不能混进来：$\binom p0=\binom pp=1$，它们都不被 $p$ 整除！</p>`
  },
  {
    id: "q-ch5-8",
    type: "proof",
    difficulty: "easy",
    sourceTagEn: "Bézout Application (Irreducible Fractions for All n)",
    sourceTagZh: "裴蜀引理经典应用：证明含参分数 (21n+4)/(14n+3) 对任意整数 n 既约",
    questionEn: String.raw`<p>Prove that for every integer $n \in \mathbb{Z}$, $21n + 4$ and $14n + 3$ are coprime (i.e., the fraction $\frac{21n+4}{14n+3}$ is irreducible).</p>`,
    questionZh: String.raw`<p>证明：对任意整数 $n \in \mathbb{Z}$，$21n + 4$ 与 $14n + 3$ 互素（即分数 $\frac{21n+4}{14n+3}$ 恒为最简既约分数）。</p>`,
    hintEn: String.raw`Eliminate $n$ by taking a linear combination: $3(14n + 3) - 2(21n + 4) = 42n + 9 - 42n - 8 = 1$!`,
    hintZh: String.raw`消去 $n$ 的秒杀法：观察 $21n$ 和 $14n$ 的最小公倍数是 $42n$，计算 $3(14n + 3) - 2(21n + 4) = 1$！`,
    answerShortEn: String.raw`$(-2)(21n + 4) + 3(14n + 3) = 1 \implies \text{hcf}(21n+4, 14n+3) = 1$.`,
    answerShortZh: String.raw`由 $(-2)(21n + 4) + 3(14n + 3) = 1$ 及引理 5.3(a) 立得 $\text{hcf}(21n+4, 14n+3) = 1$。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> Observe the integral linear combination that eliminates $n$:
    $$(-2)(21n + 4) + 3(14n + 3) = (-42n - 8) + (42n + 9) = 1.$$
    Let $h = \text{hcf}(21n + 4, 14n + 3) \ge 1$. Since $h \mid (21n + 4)$ and $h \mid (14n + 3)$, by Lemma 5.3(a) we have $h \mid 1$, so $h = 1$. Thus $21n + 4$ and $14n + 3$ are coprime for all $n \in \mathbb{Z}$. $\square$</p>`,
    solutionZh: String.raw`<p><strong>证明：</strong> 构造消去 $n$ 的整系数线性组合：
    $$(-2)(21n + 4) + 3(14n + 3) = (-42n - 8) + (42n + 9) = 1.$$
    设 $h = \text{hcf}(21n + 4, 14n + 3) \ge 1$。因为 $h \mid (21n + 4)$ 且 $h \mid (14n + 3)$，由引理 5.3(a) 知 $h \mid 1$，故 $h = 1$。因此对任意 $n \in \mathbb{Z}$，二者恒互素。 $\square$</p>`
  },
  {
    id: "q-ch5-9",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Section 5.9 (Irrationality Proofs via FTA)",
    sourceTagZh: "讲义 5.9 节无理数证明：证明 √6 与 ∛2 是无理数",
    questionEn: String.raw`<p>Using the Fundamental Theorem of Arithmetic (or the method of Proposition 5.26), prove that:</p>
    <p>(a) $\sqrt{6}$ is irrational. &nbsp;&nbsp;&nbsp;&nbsp; (b) $\sqrt[3]{2}$ is irrational.</p>`,
    questionZh: String.raw`<p>利用算术基本定理（或讲义命题 5.26 的反证法），证明：</p>
    <p>(a) $\sqrt{6}$ 是无理数； &nbsp;&nbsp;&nbsp;&nbsp; (b) $\sqrt[3]{2}$ 是无理数。</p>`,
    hintEn: String.raw`Assume $\sqrt{6} = \frac{a}{b}$ (or $\sqrt[3]{2} = \frac{a}{b}$) with $a, b \in \mathbb{N}$ and $\text{hcf}(a,b) = 1$, square/cube both sides to get $6b^2 = a^2$ (or $2b^3 = a^3$), and use Euclid's Lemma (Theorem 5.20) on the prime $2$!`,
    hintZh: String.raw`设 $\sqrt{6} = a/b$（或 $\sqrt[3]{2} = a/b$），其中 $a, b \in \mathbb{N}$ 且互素 $\text{hcf}(a,b) = 1$。两边平方（或立方）得 $6b^2 = a^2$（或 $2b^3 = a^3$），对素数 $2$ 使用欧几里得引理！`,
    answerShortEn: String.raw`Write as irreducible fraction $a/b$ ($\gcd(a,b)=1$); $2 \mid a^2 \implies 2 \mid a \implies a=2c \implies 2 \mid b$, contradiction.`,
    answerShortZh: String.raw`写成既约分数 $a/b$ $(\text{hcf}(a,b)=1)$，由 $2 \mid a^2$（或 $a^3$）推得 $2 \mid a$，代入再推得 $2 \mid b$，与互素矛盾。`,
    solutionEn: String.raw`<p><strong>(a) Proof that $\sqrt{6} \notin \mathbb{Q}$:</strong> Suppose for a contradiction that $\sqrt{6} \in \mathbb{Q}$. Then we can write $\sqrt{6} = \frac{a}{b}$ with $a, b \in \mathbb{N}$ and $\text{hcf}(a, b) = 1$ (by cancelling common factors). Squaring both sides gives:
    $$6b^2 = a^2 \implies 2(3b^2) = a^2.$$
    Thus $2 \mid a^2$. Since $2$ is prime, by Theorem 5.20 (Euclid's Lemma) $2 \mid a$, so $a = 2c$ for some $c \in \mathbb{N}$. Substituting into $6b^2 = a^2$ gives:
    $$6b^2 = 4c^2 \implies 3b^2 = 2c^2 \implies 2 \mid 3b^2.$$
    Since $2$ is prime and $2 \nmid 3$, by Theorem 5.20 we must have $2 \mid b$. Thus $2$ is a common factor of $a$ and $b$, contradicting $\text{hcf}(a, b) = 1$!</p>
    <p><strong>(b) Proof that $\sqrt[3]{2} \notin \mathbb{Q}$:</strong> Suppose $\sqrt[3]{2} = \frac{a}{b}$ with $a, b \in \mathbb{N}$ and $\text{hcf}(a, b) = 1$. Cubing gives $2b^3 = a^3$, so $2 \mid a^3$. By Corollary 5.21, $2 \mid a$, so $a = 2c$. Then $2b^3 = 8c^3 \implies b^3 = 4c^3 = 2(2c^3)$, so $2 \mid b^3 \implies 2 \mid b$, contradicting $\text{hcf}(a, b) = 1$! $\square$</p>
    <p><strong>Locate the contradiction precisely:</strong> Being rational is not itself contradicted by an equation involving integer squares or cubes. The assumption is that the fraction has already been reduced, so discovering $2\mid a$ and $2\mid b$ contradicts $\text{hcf}(a,b)=1$. This reduced-fraction condition must appear before it is used. Equivalently, unique prime factorisation makes the exponent of $2$ even on the square side but odd in $6b^2$, or a multiple of $3$ on the cube side but $1$ modulo $3$ in $2b^3$.</p>`,
    solutionZh: String.raw`<p><strong>(a) 证明 $\sqrt{6}$ 是无理数：</strong> 反设 $\sqrt{6} \in \mathbb{Q}$，约去公因子后可设 $\sqrt{6} = \frac{a}{b}$，其中 $a, b \in \mathbb{N}$ 且 $\text{hcf}(a, b) = 1$。两边平方得：
    $$6b^2 = a^2 \implies 2(3b^2) = a^2,$$
    故 $2 \mid a^2$。因为 $2$ 是素数，由定理 5.20（欧几里得引理）知 $2 \mid a$，可设 $a = 2c$ $(c \in \mathbb{N})$。代入上式得：
    $$6b^2 = 4c^2 \implies 3b^2 = 2c^2 \implies 2 \mid 3b^2.$$
    因为 $2$ 是素数且 $2 \nmid 3$，再由定理 5.20 得 $2 \mid b$。于是 $2$ 是 $a$ 和 $b$ 的公因子，与 $\text{hcf}(a, b) = 1$ 矛盾！</p>
    <p><strong>(b) 证明 $\sqrt[3]{2}$ 是无理数：</strong> 反设 $\sqrt[3]{2} = \frac{a}{b}$，其中 $a, b \in \mathbb{N}$ 且 $\text{hcf}(a, b) = 1$。两边立方得 $2b^3 = a^3$，故 $2 \mid a^3$。由推论 5.21 知 $2 \mid a$，设 $a = 2c$，代入得 $2b^3 = 8c^3 \implies b^3 = 4c^3 = 2(2c^3)$，故 $2 \mid b^3 \implies 2 \mid b$，同样与 $\text{hcf}(a, b) = 1$ 矛盾！ $\square$</p>
    <p><strong>矛盾究竟发生在哪里？</strong> 出现整数平方或立方的等式，本身并不与“有理数”矛盾；真正的矛盾是：已经把分数约成最简，却又推出 $2\mid a$ 且 $2\mid b$，违反 $\text{hcf}(a,b)=1$。所以“最简分数”条件必须先写明。也可用唯一素因子分解复核：平方一侧的因子 $2$ 的指数为偶数，而 $6b^2$ 中为奇数；立方一侧的指数为 $3$ 的倍数，而 $2b^3$ 中的指数除以 $3$ 余 $1$。</p>`
  },
  {
    id: "q-ch5-10",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Lecture Notes Example 5.30 Counterexample Check (Mordell / Diophantine Equation)",
    sourceTagZh: "讲义例 5.30 变式辨析：判断丢番图方程 9x^2 = y^3 + 1 无非零整数解的真伪并举反例",
    questionEn: String.raw`<p>Determine whether the following claim is true. If false, give a counterexample:</p><p>“The Diophantine equation $9x^2=y^3+1$ has no integer solutions with $x\ne0$.”</p>`,
    questionZh: String.raw`<p>判断下列说法是否正确；若错误，请给出反例：</p><p>“丢番图方程 $9x^2=y^3+1$ 不存在满足 $x\ne0$ 的整数解。”</p>`,
    hintEn: String.raw`Try $x=1$. Also check whether $\gcd(3x+1,3x-1)$ is always $1$ before applying the coprime-product theorem.`,
    hintZh: String.raw`先试 $x=1$。使用互素乘积定理之前，还需检查 $\gcd(3x+1,3x-1)$ 是否总为 $1$。`,
    answerShortEn: String.raw`False: $(x,y)=(1,2)$ and $(-1,2)$ satisfy $9x^2=y^3+1=9$.`,
    answerShortZh: String.raw`错误：$(x,y)=(1,2)$ 和 $(-1,2)$ 都满足 $9x^2=y^3+1=9$。`,
    solutionEn: String.raw`<p><strong>The claim is false.</strong> Taking $x=1$ and $y=2$ gives $9x^2=9=2^3+1$, with $x\ne0$. Likewise $x=-1,y=2$ is a counterexample.</p><p>The proposed factorisation $y^3=(3x+1)(3x-1)$ is correct, but the two factors are not always coprime: at $x=1$, they are $4$ and $2$, with gcd $2$. Thus the coprime-product theorem cannot be applied unconditionally. The lecture example with $4x^2=y^3+1$ uses the always-odd factors $2x+1$ and $2x-1$ and is a different equation.</p>`,
    solutionZh: String.raw`<p><strong>原说法错误。</strong>取 $x=1,y=2$，有 $9x^2=9=2^3+1$，且 $x\ne0$；$x=-1,y=2$ 也是反例。</p><p>分解 $y^3=(3x+1)(3x-1)$ 本身正确，但这两个因子不一定互素：当 $x=1$ 时，它们为 $4$ 和 $2$，最大公因数为 $2$，因此不能直接套用互素乘积定理。讲义中 $4x^2=y^3+1$ 的因子 $2x+1,2x-1$ 总是奇数，是另一道题。</p>`
  },
  {
    id: "q-ch5-11",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Lecture Notes Section 5.6 (HCF and LCM Relationship)",
    sourceTagZh: "讲义 5.6 节最大公因数与最小公倍数综合计算",
    questionEn: String.raw`<p>Find all pairs of natural numbers $(a, b) \in \mathbb{N} \times \mathbb{N}$ with $a \le b$ such that $\text{hcf}(a, b) = 12$ and $\text{lcm}(a, b) = 180$.</p>`,
    questionZh: String.raw`<p>求出所有满足 $a \le b$、$\text{hcf}(a, b) = 12$ 且 $\text{lcm}(a, b) = 180$ 的自然数对 $(a, b) \in \mathbb{N} \times \mathbb{N}$。</p>`,
    hintEn: String.raw`As in the proof of Lemma 5.19 (p. 51), write $a = 12m$ and $b = 12n$ with $\text{hcf}(m, n) = 1$, and use $\text{lcm}(a, b) = 12mn = 180 \implies mn = 15$!`,
    hintZh: String.raw`利用讲义引理 5.19 证明中的标准设法：设 $a = 12m,\; b = 12n$，其中 $\text{hcf}(m, n) = 1$，则 $\text{lcm}(a, b) = 12mn = 180 \implies mn = 15$！`,
    answerShortEn: String.raw`$(a, b) = (12, 180)$ or $(a, b) = (36, 60)$.`,
    answerShortZh: String.raw`$(a, b) = (12, 180)$ 或 $(a, b) = (36, 60)$。`,
    solutionEn: String.raw`<p>Since $d = \text{hcf}(a, b) = 12$, as shown in the proof of Lemma 5.19 (p. 51), we can write $a = 12m$ and $b = 12n$ where $m, n \in \mathbb{N}$ satisfy $m \le n$ and $\text{hcf}(m, n) = 1$. Moreover,
    $$\text{lcm}(a, b) = 12mn = 180 \implies mn = \frac{180}{12} = 15.$$
    The factor pairs $(m, n)$ of $15$ with $m \le n$ are $(1, 15)$ and $(3, 5)$, both of which satisfy $\text{hcf}(m, n) = 1$. Multiplying by $12$ gives the two solutions:
    $$(a, b) = (12, 180) \quad \text{and} \quad (a, b) = (36, 60).$$</p>`,
    solutionZh: String.raw`<p>由讲义第 51 页引理 5.19 的证明过程，因 $d = \text{hcf}(a, b) = 12$，可设 $a = 12m,\; b = 12n$，其中正整数 $m \le n$ 且互素 $\text{hcf}(m, n) = 1$。此时最小公倍数为：
    $$\text{lcm}(a, b) = 12mn = 180 \implies mn = 15.$$
    将 $15$ 分解为两个互素正整数之积（$m \le n$），有 $(m, n) = (1, 15)$ 或 $(m, n) = (3, 5)$。分别乘以 $12$ 得全部两组解：
    $$\mathbf{(a, b) = (12, 180)} \quad \text{或} \quad \mathbf{(a, b) = (36, 60)}.$$</p>`
  },
  {
    id: "q-ch5-12",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Coprime Sum & Product Property",
    sourceTagZh: "互素性质进阶证明：若 a, b 互素，则 a + b 与 ab 必互素",
    questionEn: String.raw`<p>Let $a, b \in \mathbb{Z}$ be coprime integers ($\text{hcf}(a, b) = 1$). Prove that:</p>
    <p>(a) $\text{hcf}(a + b, a) = 1$ and $\text{hcf}(a + b, b) = 1$.</p>
    <p>(b) $\text{hcf}(a + b, ab) = 1$.</p>`,
    questionZh: String.raw`<p>设整数 $a, b \in \mathbb{Z}$ 互素（即 $\text{hcf}(a, b) = 1$）。证明：</p>
    <p>(a) $\text{hcf}(a + b, a) = 1$ 且 $\text{hcf}(a + b, b) = 1$。</p>
    <p>(b) $\text{hcf}(a + b, ab) = 1$。</p>`,
    hintEn: String.raw`Use Lemma 5.11 for (a): $a + b = 1 \cdot a + b \implies \text{hcf}(a+b, a) = \text{hcf}(a, b) = 1$! Then apply 2022-23 Exam Q1a (Lemma 6.18b) to deduce (b) in one line!`,
    hintZh: String.raw`(a) 直接用引理 5.11：$\text{hcf}(a+b, a) = \text{hcf}(a, b) = 1$！(b) 直接调用第 3 题已证的引理 6.18(b)（若 $a$ 与 $c$ 互素且 $b$ 与 $c$ 互素，则 $ab$ 与 $c$ 互素，取 $c = a+b$），一行秒杀！`,
    answerShortEn: String.raw`By Lemma 5.11, $\text{hcf}(a+b,a) = \text{hcf}(a+b,b) = \text{hcf}(a,b) = 1$; then Lemma 6.18(b) gives $\text{hcf}(a+b, ab) = 1$.`,
    answerShortZh: String.raw`由引理 5.11 得 $\text{hcf}(a+b,a)=\text{hcf}(a+b,b)=1$，再由引理 6.18(b) 立得 $\text{hcf}(a+b, ab)=1$。`,
    solutionEn: String.raw`<p><strong>(a) Proof:</strong> Writing $a + b = 1 \cdot a + b$, Lemma 5.11 gives $\text{hcf}(a + b, a) = \text{hcf}(a, b) = 1$. Similarly, writing $a + b = 1 \cdot b + a$ gives $\text{hcf}(a + b, b) = \text{hcf}(b, a) = 1$.</p>
    <p><strong>(b) Proof:</strong> Let $c = a + b$. By part (a), $a$ is coprime to $c$ and $b$ is coprime to $c$. Therefore, by Lemma 6.18(b) (or suppose a prime $p \mid (a+b)$ and $p \mid ab \implies p \mid a$ or $p \mid b \implies p \mid a$ and $p \mid b$, contradiction), $ab$ is coprime to $c = a + b$, i.e., $\text{hcf}(a + b, ab) = 1$. $\square$</p>`,
    solutionZh: String.raw`<p><strong>(a) 证明：</strong> 注意到 $a + b = 1 \cdot a + b$，由讲义引理 5.11 立得 $\text{hcf}(a + b, a) = \text{hcf}(a, b) = 1$。同理 $\text{hcf}(a + b, b) = \text{hcf}(b, a) = 1$。</p>
    <p><strong>(b) 证明（两种证法）：</strong></p>
    <ul>
      <li><strong>法一（调用引理 6.18b）：</strong> 记 $c = a + b$。由 (a) 知 $a$ 与 $c$ 互素，且 $b$ 与 $c$ 互素，故由引理 6.18(b) 直接得出 $ab$ 与 $c = a + b$ 互素，即 $\text{hcf}(a + b, ab) = 1$。</li>
      <li><strong>法二（用欧几里得引理反证）：</strong> 反设 $\text{hcf}(a + b, ab) > 1$，则它们必有某个公共素因子 $p$，使得 $p \mid (a + b)$ 且 $p \mid ab$。由定理 5.20（欧几里得引理），$p \mid a$ 或 $p \mid b$。不妨设 $p \mid a$，结合 $p \mid (a + b)$ 及引理 5.3(a) 得 $p \mid ((a+b) - a) = b$，从而 $p$ 同时整除 $a$ 和 $b$，与 $\text{hcf}(a, b) = 1$ 矛盾！ $\square$</li>
    </ul>`
  },
  {
    id: "q-ch5-13",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Euclidean Algorithm on Mersenne Numbers",
    sourceTagZh: "欧几里得算法与梅森数的完美结合：证明 hcf(2^a - 1, 2^b - 1) = 2^{hcf(a,b)} - 1",
    questionEn: String.raw`<p>Let $a, b \in \mathbb{N}$ with $a = qb + r$, where $q \in \mathbb{N}, r \in \mathbb{N}_0$ and $0 \le r < b$.</p>
    <p>(a) Show that $(2^a - 1) = (2^b - 1)\left(2^{a-b} + 2^{a-2b} + \dots + 2^r\right) + (2^r - 1)$, and deduce that $\text{hcf}(2^a - 1, 2^b - 1) = \text{hcf}(2^b - 1, 2^r - 1)$.</p>
    <p>(b) Conclude that $\text{hcf}(2^a - 1, 2^b - 1) = 2^{\text{hcf}(a, b)} - 1$, and find $\text{hcf}(2^{751} - 1, 2^{502} - 1)$.</p>`,
    questionZh: String.raw`<p>设自然数 $a, b \in \mathbb{N}$ 满足带余除法 $a = qb + r$（其中 $q \in \mathbb{N}, r \in \mathbb{N}_0,\; 0 \le r < b$）。</p>
    <p>(a) 证明：$(2^a - 1) = (2^b - 1)\left(2^{a-b} + 2^{a-2b} + \dots + 2^r\right) + (2^r - 1)$，并由此推出 $\text{hcf}(2^a - 1, 2^b - 1) = \text{hcf}(2^b - 1, 2^r - 1)$。</p>
    <p>(b) 由此得出一般结论 $\text{hcf}(2^a - 1, 2^b - 1) = 2^{\text{hcf}(a, b)} - 1$，并求 $\text{hcf}(2^{751} - 1, 2^{502} - 1)$。</p>`,
    hintEn: String.raw`Write $2^a - 1 = 2^{qb+r} - 2^r + 2^r - 1 = 2^r(2^{qb} - 1) + (2^r - 1)$ and factor $2^{qb} - 1$ as in Theorem 4.8!`,
    hintZh: String.raw`加一项减一项：$2^a - 1 = (2^{qb+r} - 2^r) + (2^r - 1) = 2^r(2^{qb} - 1) + (2^r - 1)$，再对 $2^{qb}-1$ 应用定理 4.8 的因式分解！`,
    answerShortEn: String.raw`Each Euclidean step on $(a,b)$ mirrors on $(2^a-1, 2^b-1)$; since $\text{hcf}(751, 502) = 1$, $\text{hcf}(2^{751}-1, 2^{502}-1) = 2^1 - 1 = 1$.`,
    answerShortZh: String.raw`指数上的每一步辗转相除完全同步到 $2^a-1$ 上；因 $\text{hcf}(751,502)=1$，故 $\text{hcf}(2^{751}-1, 2^{502}-1) = 2^1 - 1 = 1$。`,
    solutionEn: String.raw`<p><strong>(a) Proof:</strong> Since $a = qb + r$, we can write:
    $$2^a - 1 = 2^{qb + r} - 2^r + 2^r - 1 = 2^r\left((2^b)^q - 1\right) + (2^r - 1) = (2^b - 1)\cdot 2^r\left(2^{b(q-1)} + \dots + 1\right) + (2^r - 1).$$
    Let $Q = 2^r(2^{b(q-1)} + \dots + 1) \in \mathbb{Z}$ and $R = 2^r - 1$. Then $2^a - 1 = Q(2^b - 1) + (2^r - 1)$, so by Lemma 5.11, $\text{hcf}(2^a - 1, 2^b - 1) = \text{hcf}(2^b - 1, 2^r - 1)$.</p>
    <p><strong>(b)</strong> Applying the Euclidean algorithm to $(a, b)$, each step $\text{hcf}(a_{k-1}, a_k) = \text{hcf}(a_k, a_{k+1})$ corresponds to $\text{hcf}(2^{a_{k-1}} - 1, 2^{a_k} - 1) = \text{hcf}(2^{a_k} - 1, 2^{a_{k+1}} - 1)$. When the algorithm terminates at $a_m = \text{hcf}(a, b)$ and $a_{m+1} = 0$, we get $\text{hcf}(2^a - 1, 2^b - 1) = \text{hcf}(2^{\text{hcf}(a,b)} - 1, 0) = 2^{\text{hcf}(a,b)} - 1$.<br/>
    Since $\text{hcf}(751, 502) = 1$, we have $\text{hcf}(2^{751} - 1, 2^{502} - 1) = 2^1 - 1 = \mathbf{1}$. $\square$</p>`,
    solutionZh: String.raw`<p><strong>(a) 证明：</strong> 利用 $a = qb + r$，通过加减 $2^r$ 变形：
    $$2^a - 1 = \left(2^{qb+r} - 2^r\right) + (2^r - 1) = 2^r\left((2^b)^q - 1\right) + (2^r - 1) = (2^b - 1)\left(2^{a-b} + 2^{a-2b} + \dots + 2^r\right) + (2^r - 1).$$
    由引理 5.11 立得 $\text{hcf}(2^a - 1, 2^b - 1) = \text{hcf}(2^b - 1, 2^r - 1)$。</p>
    <p><strong>(b)</strong> 这表明对 $(2^a-1, 2^b-1)$ 做欧几里得算法的过程，与对指数 $(a, b)$ 做欧几里得算法的过程完全同步！当余数 $r = 0$ 时，$2^0 - 1 = 0$，最后一个非零余数正是 $2^{\text{hcf}(a,b)} - 1$。<br/>
    由第 1(a) 题知 $\text{hcf}(751, 502) = 1$，故 $\text{hcf}(2^{751} - 1, 2^{502} - 1) = 2^1 - 1 = \mathbf{1}$（互素）。 $\square$</p>`
  },
  {
    id: "q-ch5-14",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Lecture Notes Example 5.25 & FTA Uniqueness",
    sourceTagZh: "讲义例 5.25 拓展：利用算术基本定理秒判大数乘积与因子个数",
    questionEn: String.raw`<p>(a) The numbers $1487, 1559, 1789$, and $1873$ are all prime. Without calculating the products, explain why $1559 \cdot 1789 \neq 1487 \cdot 1873$, and why $2^a \cdot 3^b \neq 5^c \cdot 7^d$ for any $(a,b,c,d) \in \mathbb{N}^4$.</p>
    <p>(b) Given the canonical prime factorisation $n = p_1^{s_1} p_2^{s_2} \cdots p_k^{s_k}$, state a formula for the total number of positive divisors of $n$, and find the number of positive divisors of $8658 = 2 \cdot 3^2 \cdot 13 \cdot 37$ (from Example 5.22).</p>`,
    questionZh: String.raw`<p>(a) 已知 $1487, 1559, 1789, 1873$ 均为素数。在不算出乘积的情况下，解释为什么 $1559 \cdot 1789 \neq 1487 \cdot 1873$，以及为什么对任意正整数 $a,b,c,d \in \mathbb{N}$ 都有 $2^a \cdot 3^b \neq 5^c \cdot 7^d$。</p>
    <p>(b) 设正整数 $n$ 的标准素因数分解为 $n = p_1^{s_1} p_2^{s_2} \cdots p_k^{s_k}$，给出 $n$ 的正因子总个数的公式，并求讲义例 5.22 中 $8658 = 2 \cdot 3^2 \cdot 13 \cdot 37$ 的正因子个数。</p>`,
    hintEn: String.raw`Quote Theorem 5.24(b) (uniqueness of ordered prime factorisation)! For (b), each prime $p_i$ can be chosen with exponent $0, 1, \dots, s_i$, giving $(s_i + 1)$ choices.`,
    hintZh: String.raw`(a) 直接引用定理 5.24(b)（递增素因数分解的唯一性）！(b) 每个素因子 $p_i$ 在因子中的幂次有 $0, 1, \dots, s_i$ 共 $(s_i + 1)$ 种选择，由乘法原理连乘即可！`,
    answerShortEn: String.raw`(a) By Theorem 5.24(b) (FTA uniqueness); (b) $\prod_{i=1}^k (s_i + 1)$, so $(1+1)(2+1)(1+1)(1+1) = 24$ positive divisors.`,
    answerShortZh: String.raw`(a) 由算术基本定理唯一性（定理 5.24b）直接得证；(b) 正因子个数公式为 $\prod_{i=1}^k (s_i+1)$，故 $8658$ 有 $2\times 3\times 2\times 2 = 24$ 个正因子。`,
    solutionEn: String.raw`<p><strong>(a)</strong> If $1559 \cdot 1789 = 1487 \cdot 1873$, then the natural number $N$ would have two different ordered prime factorisations $p_1 p_2 = q_1 q_2$ with $p_1 = 1559 \neq 1487 = q_1$, contradicting the uniqueness part (Theorem 5.24(b)) of the Fundamental Theorem of Arithmetic! Similarly, $2^a \cdot 3^b$ and $5^c \cdot 7^d$ have distinct prime factors, so they can never be equal for any $a,b,c,d \in \mathbb{N}$.</p>
    <p><strong>(b)</strong> By Theorem 5.24, any positive divisor $d \mid n$ has the form $d = p_1^{t_1} p_2^{t_2} \cdots p_k^{t_k}$ where $0 \le t_i \le s_i$ for each $i = 1, \dots, k$. Since there are $(s_i + 1)$ choices for each exponent $t_i$, the total number of positive divisors of $n$ is:
    $$\tau(n) = (s_1 + 1)(s_2 + 1)\cdots(s_k + 1).$$
    For $8658 = 2^1 \cdot 3^2 \cdot 13^1 \cdot 37^1$, the number of positive divisors is $(1+1)(2+1)(1+1)(1+1) = 2 \cdot 3 \cdot 2 \cdot 2 = \mathbf{24}$.</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 根据<strong>定理 5.24(b)（算术基本定理的唯一性）</strong>，任何大于 1 的自然数按递增顺序排列的素因数分解是唯一的。由于 $1559 < 1789$ 与 $1487 < 1873$ 都是递增素数乘积，但第一项 $1559 \neq 1487$，故二者绝不可能相等！同理 $2^a \cdot 3^b$ 与 $5^c \cdot 7^d$ 的素因子集合完全不同，绝不可能相等。</p>
    <p><strong>(b)</strong> 由唯一分解定理，$n$ 的任意正因子必形如 $d = p_1^{t_1} p_2^{t_2} \cdots p_k^{t_k}$，其中每个指数 $t_i \in \{0, 1, \dots, s_i\}$ 有 $(s_i + 1)$ 种独立取法。故正因子总个数公式为：
    $$\tau(n) = (s_1 + 1)(s_2 + 1)\cdots(s_k + 1).$$
    对 $8658 = 2^1 \cdot 3^2 \cdot 13^1 \cdot 37^1$，其正因子个数为 $(1+1)(2+1)(1+1)(1+1) = 2 \times 3 \times 2 \times 2 = \mathbf{24}$ 个。</p>`
  },
  {
    id: "q-ch5-feedback-1",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: String.raw`Adapted exercise: What a Linear Combination Proves`,
    sourceTagZh: String.raw`改编例题：线性组合能推出什么，不能推出什么`,
    questionEn: String.raw`<p>(a) A student writes $(-1)\cdot6+1\cdot10=4$ and concludes that $\text{hcf}(6,10)=4$. Explain the mistake and find the correct hcf.</p><p>(b) Determine all positive integers $c$ for which $6u+10v=c$ has a solution with $u,v\in\mathbb Z$. Give explicit coefficients for every such $c$.</p>`,
    questionZh: String.raw`<p>(a) 某同学由 $(-1)\cdot6+1\cdot10=4$ 断定 $\text{hcf}(6,10)=4$。指出错误并求正确的最大公因数。</p><p>(b) 求所有使 $6u+10v=c$ 存在整数解 $u,v\in\mathbb Z$ 的正整数 $c$，并对每个允许的 $c$ 明确给出一组系数。</p>`,
    hintEn: String.raw`Every linear combination is even. Conversely, first find a combination equal to $2$ and multiply it by a positive integer.`,
    hintZh: String.raw`任何整数线性组合都是偶数；反过来，先凑出 $2$，再乘以任意正整数。`,
    answerShortEn: String.raw`(a) The hcf is $2$, not $4$. (b) Exactly $c=2t$ with $t\in\mathbb N$; take $u=2t,v=-t$.`,
    answerShortZh: String.raw`(a) 最大公因数为 $2$；(b) 恰为所有正偶数 $c=2t$，可取 $u=2t,v=-t$。`,
    solutionEn: String.raw`<p><strong>(a)</strong> The identity shows that every common divisor of $6$ and $10$ divides $4$; it does not show that $4$ divides both $6$ and $10$. Indeed $10=6+4$ and $6=4+2$, so $\text{hcf}(6,10)=2$. A suitable Bézout identity is $2=2\cdot6-1\cdot10$.</p><p><strong>(b) Necessity:</strong> If $6u+10v=c$, then $c=2(3u+5v)$, so $c$ must be even.</p><p><strong>Sufficiency with explicit witnesses:</strong> If $c=2t$ for a positive integer $t$, multiply the identity above by $t$: $c=2t=6(2t)+10(-t).$ Thus $u=2t$ and $v=-t$ are integers giving a solution for every positive even $c$. This proves both directions and shows that the smallest positive value is $2$, exactly the hcf. $\square$</p>`,
    solutionZh: String.raw`<p><strong>(a) 错误所在：</strong> 该恒等式只说明 $6$ 与 $10$ 的任意公因子都整除 $4$，却没有说明 $4$ 本身整除 $6$ 和 $10$。实际计算 $10=6+4$、$6=4+2$，得到 $\text{hcf}(6,10)=2$；对应的裴蜀恒等式为 $2=2\cdot6-1\cdot10$。</p><p><strong>(b) 必要性：</strong> 若 $6u+10v=c$，则 $c=2(3u+5v)$，所以 $c$ 必须为偶数。</p><p><strong>充分性与系数构造：</strong> 若 $c=2t$，其中 $t$ 为正整数，把上面的恒等式乘以 $t$ 即得 $c=2t=6(2t)+10(-t).$ 因此明确取整数 $u=2t$、$v=-t$，便对每个正偶数都得到一组解。两个方向都成立，且最小正值恰为 $2$，与最大公因数一致。 $\square$</p>`
  },
  {
    id: "q-ch5-feedback-2",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: String.raw`Adapted exercise: HCF, Coprime Factors & Perfect Squares`,
    sourceTagZh: String.raw`改编例题：先约去最大公因数，再使用完全平方数定理`,
    questionEn: String.raw`<p>Find all positive integer pairs $(a,b)$ with $a\le b$ such that $\text{hcf}(a,b)=6,\qquad ab=1296.$ Explain why checking the product alone is insufficient, and justify that your list is complete.</p>`,
    questionZh: String.raw`<p>求所有满足 $a\le b$ 且 $\text{hcf}(a,b)=6,\qquad ab=1296$ 的正整数对 $(a,b)$。说明为什么只验算乘积还不够，并证明没有漏解。</p>`,
    hintEn: String.raw`Write $a=6u,b=6v$. Then $uv=36$ and $u,v$ are coprime; apply Theorem 5.28 to these reduced factors.`,
    hintZh: String.raw`令 $a=6u,b=6v$，则 $uv=36$ 且 $u,v$ 互素；定理 5.28 应用于约化后的两数。`,
    answerShortEn: String.raw`$(a,b)=(6,216)$ or $(24,54)$. The reduced pairs are $(u,v)=(1,36),(4,9)$.`,
    answerShortZh: String.raw`全部解为 $(6,216)$、$(24,54)$；约化后的互素因子对为 $(1,36)$、$(4,9)$。`,
    solutionEn: String.raw`<p><strong>Step 1 (Use the hcf condition):</strong> Write $a=6u$, $b=6v$, where $u,v$ are positive integers with $u\le v$ and $\text{hcf}(u,v)=1$. Then $36uv=1296$, so $uv=36$.</p><p><strong>Step 2 (Use coprimality, not just the product):</strong> Since $uv=6^2$ is a perfect square and $u,v$ are coprime, Theorem 5.28 makes both $u$ and $v$ perfect squares. Write $u=r^2$, $v=s^2$ with $1\le r\le s$. Then $(rs)^2=36$ gives $rs=6$. The possible factor pairs are $(r,s)=(1,6),(2,3)$; both are coprime. Hence $(u,v)=(1,36),(4,9)$.</p><p><strong>Step 3 (Recover and verify):</strong> Multiplying by $6$ gives $(a,b)=(6,216),(24,54)$. Both products are $1296$, and both hcf values are $6$. By contrast, $(12,108)$ has product $1296$ but hcf $12$, so it must be rejected. The factor-pair argument exhausts every possible reduced pair.</p>`,
    solutionZh: String.raw`<p><strong>第一步（先使用最大公因数条件）：</strong> 写成 $a=6u$、$b=6v$，其中 $u,v$ 为正整数，$u\le v$ 且 $\text{hcf}(u,v)=1$。由 $36uv=1296$ 得 $uv=36$。</p><p><strong>第二步（平方数定理必须带着互素条件用）：</strong> 因为 $uv=6^2$ 为完全平方数，且 $u,v$ 互素，定理 5.28 推出 $u,v$ 各自都是完全平方数。令 $u=r^2$、$v=s^2$，$1\le r\le s$，则 $(rs)^2=36$，故 $rs=6$。全部因子对为 $(r,s)=(1,6),(2,3)$，均互素，所以 $(u,v)=(1,36),(4,9)$。</p><p><strong>第三步（还原并验算）：</strong> 乘回 $6$，得到 $(a,b)=(6,216),(24,54)$，它们的乘积都为 $1296$，最大公因数也都为 $6$。相比之下，$(12,108)$ 虽然乘积相同，但最大公因数为 $12$，必须排除。因子对已经全部列尽，因此没有其他解。</p>`
  }
];

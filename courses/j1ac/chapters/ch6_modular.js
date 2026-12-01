/* Course: j1ac | ch6_modular.js — registered via CourseHub.data("j1ac") */
CourseHub.data("j1ac").ch6 = {
  id: "ch6",
  number: "Chapter 6",
  titleEn: "Modular Arithmetic, Rings Z_n, Fermat's Little Theorem & RSA (Optional)",
  titleZh: "第六章：模运算、剩余类环 Z_n、费马小定理与选学 RSA",
  subtitleEn: "Congruence modulo n, equivalence relation, modular arithmetic & fast exponentiation, linear congruences ax ≡ b (mod n), Chinese Remainder Theorem (CRT), congruence classes & ring Z_n, Fermat's Little Theorem, and the optional Section 6.9 RSA cryptosystem (Remark 6.33).",
  subtitleZh: "模 n 同余与等价关系、同余算术与快速模幂、线性同余方程 ax ≡ b (mod n)、中国剩余定理 (CRT)、同余类与交换环 Z_n、费马小定理 (FLT) 及其置换证明、以及第 6.9 节选学内容 RSA 公钥密码体制（讲义 Remark 6.33 标注不考）。",
  examWeight: "压轴核心大章（占期末总分 20–30 分！每年必考 FLT 高次幂、线性同余/CRT、剩余类环 Z_n 与同余整除证明；注：第 6.9 节 RSA 在 2026–27 讲义 p.80 Remark 6.33 中标注为选学不考，仅在往年旧卷中出现）",
  keyTakeaways: [
    {
      en: "Definition 6.1 & Negative Remainder Trick: $a \\equiv b \\pmod n \\iff n \\mid (a - b) \\iff a$ and $b$ leave the same remainder mod $n$. When $a \\equiv n-1 \\pmod n$, always replace $a$ with $-1 \\pmod n$ before raising to large powers!",
      zh: "定义 6.1 与负余数巧算：$a \\equiv b \\pmod n \\iff n \\mid (a - b) \\iff a, b$ 除以 $n$ 余数相同。当余数接近 $n$（如 $n-1$）时，先化为负余数 $-1 \\pmod n$ 再算高次幂可一秒破题！"
    },
    {
      en: "Linear Congruences (Algorithm 3 & Lemma 6.14): For $ax \\equiv b \\pmod n$, compute $h = \\text{hcf}(a,n)$. If $h \\nmid b$, NO solutions; if $h \\mid b$, divide $a, b,$ AND the modulus $n$ by $h$ to get $(a/h)x \\equiv (b/h) \\pmod{n/h}$, yielding a unique solution mod $n/h$ (and $h$ solutions mod $n$).",
      zh: "线性同余方程（算法 3 与引理 6.14）：解 $ax \\equiv b \\pmod n$ 先算 $h = \\text{hcf}(a,n)$。若 $h \\nmid b$ 则无解；若 $h \\mid b$，将 $a, b$ 连同模数 $n$ 一起除以 $h$ 化为 $(a/h)x \\equiv (b/h) \\pmod{n/h}$，求逆元得模 $n/h$ 唯一解（还原为模 $n$ 共有 $h$ 个解）。"
    },
    {
      en: "Chinese Remainder Theorem (Theorem 6.19): If $m_1, \\dots, m_k$ are pairwise coprime, the system $x \\equiv a_i \\pmod{m_i}$ has a unique solution modulo $M = m_1 \\cdots m_k$. In exams, solve by successive substitution starting from the largest modulus $x = a_k + m_k y$.",
      zh: "中国剩余定理（定理 6.19）：若模数 $m_1, \\dots, m_k$ 两两互素，则联立同余方程组 $x \\equiv a_i \\pmod{m_i}$ 在模 $M = m_1 \\cdots m_k$ 下有唯一解。考场推荐从最大模数设 $x = a_k + m_k y$ 逐次代入求解。"
    },
    {
      en: "Fermat's Little Theorem (Theorem 6.30) & Optional RSA (Section 6.9, Remark 6.33): If $p$ is prime and $p \\nmid a$, then $a^{p-1} \\equiv 1 \\pmod p$ (and $a^p \\equiv a \\pmod p$ for all $a \\in \\mathbb{Z}$). Section 6.9 RSA is optional / not assessed in the 2026–27 exam (Remark 6.33, p. 80), though tested in legacy papers (2018–19 Q3, 2024–25 Q2b) via $ed \\equiv 1 \\pmod{(p-1)(q-1)}$.",
      zh: "费马小定理（定理 6.30）与选学 RSA（第 6.9 节 Remark 6.33）：若 $p$ 为素数且 $p \\nmid a$，则 $a^{p-1} \\equiv 1 \\pmod p$（对任意整数 $a$ 有 $a^p \\equiv a \\pmod p$）。注意 2026–27 讲义第 80 页 Remark 6.33 明确说明第 6.9 节 RSA 为选学且不纳入本年度期末考核（但 2018–19 Q3、2024–25 Q2b 旧卷曾考私钥 $ed \\equiv 1 \\pmod{(p-1)(q-1)}$）。"
    }
  ],

  sections: [
    {
      id: "6.1",
      titleEn: "6.1 Congruence Modulo n & Equivalence Relation",
      titleZh: "6.1 模 n 同余的定义、同余数判别与等价关系",
      intuition: {
        en: String.raw`<p><strong>Think of Modulo $n$ as Clock Arithmetic:</strong> Imagine wrapping the infinite number line $\mathbb{Z}$ around a circle (clock face) with $n$ ticks labeled $0, 1, 2, \dots, n-1$. Stepping forward or backward by any multiple of $n$ ($+kn$) lands you on the exact same tick! Thus $a \equiv b \pmod n$ simply means "$a$ and $b$ point to the same hour on an $n$-hour clock".</p>
        <p><strong>Why Congruence is an Equivalence Relation:</strong> Just like equality "$=$", congruence modulo $n$ is reflexive, symmetric, and transitive. It partitions the entire set of integers $\mathbb{Z}$ into $n$ disjoint "buckets" (congruence classes) based on their remainder when divided by $n$.</p>`,
        zh: String.raw`<p><strong>把模 $n$ 同余想象成“时钟算术”：</strong> 想象把无穷长的整数数轴 $\mathbb{Z}$ 缠绕到一个标有 $0, 1, 2, \dots, n-1$ 共 $n$ 个刻度的圆盘（表盘）上。只要前进或后退 $n$ 的整数倍（$+kn$），指针就会转过整圈并停在完全相同的刻度上！因此，$a \equiv b \pmod n$ 的直觉含义就是：“$a$ 和 $b$ 在 $n$ 小时制的时钟上指向同一个刻度”。</p>
        <p><strong>为什么同余是等价关系：</strong> 与等号“$=$”一样，模 $n$ 同余满足自反性、对称性和传递性。它把无穷多个整数 $\mathbb{Z}$ 整齐地装进 $n$ 个互不相交的“抽屉”（同余类）里，每个抽屉对应除以 $n$ 的一个余数 $r \in \{0, 1, \dots, n-1\}$。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 6.1 & Examples 6.2 — Congruence Modulo n",
          labelZh: "定义 6.1 与例 6.2 —— 模 n 同余",
          contentEn: String.raw`<p>Let $n \ge 1$ be a fixed positive integer ($n \in \mathbb{N}$). For $a, b \in \mathbb{Z}$, we say that <strong>$a$ is congruent to $b$ modulo $n$</strong>, written</p>
          $$a \equiv b \pmod{n} \quad \text{(or } a \equiv b \bmod n\text{)},$$
          <p>if and only if $n$ divides their difference $a - b$:</p>
          $$a \equiv b \pmod{n} \iff n \mid (a - b) \iff \exists k \in \mathbb{Z}\text{ such that } a = b + kn.$$
          <ul>
            <li><strong>Examples 6.2:</strong> $17 \equiv 5 \pmod{6}$ since $6 \mid (17 - 5) = 12$; $-7 \equiv 3 \pmod{5}$ since $5 \mid (-7 - 3) = -10$; and $a \equiv 0 \pmod n \iff n \mid a$.</li>
          </ul>`,
          contentZh: String.raw`<p>设 $n \ge 1$ 为给定的正整数（$n \in \mathbb{N}$）。对任意整数 $a, b \in \mathbb{Z}$，若 $n$ 整除它们的差 $a - b$，则称 <strong>$a$ 与 $b$ 模 $n$ 同余</strong>，记作：</p>
          $$a \equiv b \pmod{n} \quad \text{（或 } a \equiv b \bmod n\text{）},$$
          <p>即：</p>
          $$a \equiv b \pmod{n} \iff n \mid (a - b) \iff \exists k \in \mathbb{Z}\text{ 使得 } a = b + kn.$$
          <ul>
            <li><strong>例 6.2：</strong> $17 \equiv 5 \pmod{6}$（因 $17 - 5 = 12 = 2 \times 6$）；$-7 \equiv 3 \pmod{5}$（因 $-7 - 3 = -10 = (-2) \times 5$）；特别地，$a \equiv 0 \pmod n \iff n \mid a$。</li>
          </ul>`,
          noteEn: String.raw`Notice the difference between "$a \bmod n$" (which denotes the unique remainder $r \in \{0, \dots, n-1\}$ when $a$ is divided by $n$) and the relation "$a \equiv b \pmod n$" (which is a statement that $n \mid (a-b)$, where $b$ does not have to be in $\{0, \dots, n-1\}$, e.g., $9 \equiv -1 \pmod{10}$ is true!).`,
          noteZh: String.raw`考场规范区分：“$a \bmod n$”作为二元运算时，通常指 $a$ 除以 $n$ 的唯一最小非负余数 $r \in \{0, \dots, n-1\}$；而同余式“$a \equiv b \pmod n$”则是一个关系命题（只要求 $n \mid (a-b)$，$b$ 可以是负数或大数，例如在推导中写 $9 \equiv -1 \pmod{10}$ 完全合法且极其实用，但最终答案若求 remainder 则必须写回 $\{0, \dots, n-1\}$！）。`
        },
        {
          type: "lemma",
          labelEn: "Lemma 6.3, Corollary 6.4 & Lemma 6.5 — Same-Remainder Criterion & Equivalence Relation",
          labelZh: "引理 6.3、推论 6.4 与引理 6.5 —— 同余数充要条件与等价关系证明",
          contentEn: String.raw`<ul>
            <li><strong>Lemma 6.3 (Same Remainder Criterion):</strong> Let $a, b \in \mathbb{Z}$ have division expansions $a = q_1 n + r_1$ and $b = q_2 n + r_2$ with $0 \le r_1, r_2 < n$. Then:
            $$a \equiv b \pmod{n} \iff r_1 = r_2.$$</li>
            <li><strong>Corollary 6.4 (Canonical Representative):</strong> Every integer $a \in \mathbb{Z}$ is congruent modulo $n$ to a <strong>unique</strong> integer $r \in \{0, 1, \dots, n-1\}$ (namely its remainder $a \bmod n$).</li>
            <li><strong>Lemma 6.5 (Congruence is an Equivalence Relation):</strong> For any fixed $n \ge 1$ and all $a, b, c \in \mathbb{Z}$:
              <ol>
                <li><strong>Reflexivity:</strong> $a \equiv a \pmod n$.</li>
                <li><strong>Symmetry:</strong> If $a \equiv b \pmod n$, then $b \equiv a \pmod n$.</li>
                <li><strong>Transitivity:</strong> If $a \equiv b \pmod n$ and $b \equiv c \pmod n$, then $a \equiv c \pmod n$.</li>
              </ol>
            </li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>引理 6.3（同余数判别准则）：</strong> 设 $a, b \in \mathbb{Z}$ 除以 $n$ 的带余除法分别为 $a = q_1 n + r_1$ 和 $b = q_2 n + r_2$（其中 $0 \le r_1, r_2 < n$）。则：
            $$a \equiv b \pmod{n} \iff r_1 = r_2 \quad \text{（即除以 } n \text{ 的余数相等）}.$$</li>
            <li><strong>推论 6.4（最小非负代表元唯一性）：</strong> 每个整数 $a \in \mathbb{Z}$ 都与 $\{0, 1, \dots, n-1\}$ 中的<strong>唯一</strong>整数 $r$ 模 $n$ 同余（即其余数 $r = a \bmod n$）。</li>
            <li><strong>引理 6.5（模 $n$ 同余是等价关系）：</strong> 对任意正整数 $n \ge 1$ 及任意 $a, b, c \in \mathbb{Z}$：
              <ol>
                <li><strong>自反性 (Reflexive)：</strong> $a \equiv a \pmod n$。</li>
                <li><strong>对称性 (Symmetric)：</strong> 若 $a \equiv b \pmod n$，则 $b \equiv a \pmod n$。</li>
                <li><strong>传递性 (Transitive)：</strong> 若 $a \equiv b \pmod n$ 且 $b \equiv c \pmod n$，则 $a \equiv c \pmod n$。</li>
              </ol>
            </li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Lemma 6.3:</strong> Subtracting $b = q_2 n + r_2$ from $a = q_1 n + r_1$ gives $a - b = (q_1 - q_2)n + (r_1 - r_2)$.</p>
          <ul>
            <li>$(\Leftarrow)$ If $r_1 = r_2$, then $a - b = (q_1 - q_2)n$, so $n \mid (a - b)$, hence $a \equiv b \pmod n$.</li>
            <li>$(\Rightarrow)$ If $a \equiv b \pmod n$, then $a = b + kn = (q_2 + k)n + r_2$ with $0 \le r_2 < n$. By the uniqueness of the remainder in the Division Theorem (Theorem 5.4), we must have $r_1 = r_2$.</li>
          </ul>
          <p><strong>Proof of Lemma 6.5:</strong></p>
          <ol>
            <li><strong>Reflexivity:</strong> $a - a = 0 = 0 \cdot n \implies n \mid (a - a) \implies a \equiv a \pmod n$.</li>
            <li><strong>Symmetry:</strong> $a \equiv b \pmod n \implies a - b = kn \implies b - a = (-k)n \implies b \equiv a \pmod n$.</li>
            <li><strong>Transitivity:</strong> If $a - b = kn$ and $b - c = ln$ ($k, l \in \mathbb{Z}$), adding them gives $a - c = (a - b) + (b - c) = (k + l)n$, so $n \mid (a - c) \implies a \equiv c \pmod n$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>引理 6.3 的证明：</strong> 将 $a = q_1 n + r_1$ 与 $b = q_2 n + r_2$ 相减得 $a - b = (q_1 - q_2)n + (r_1 - r_2)$。</p>
          <ul>
            <li>$(\Leftarrow)$ 若 $r_1 = r_2$，则 $a - b = (q_1 - q_2)n$，故 $n \mid (a - b)$，即 $a \equiv b \pmod n$。</li>
            <li>$(\Rightarrow)$ 若 $a \equiv b \pmod n$，则存在 $k \in \mathbb{Z}$ 使 $a = b + kn = (q_2 + k)n + r_2$，且 $0 \le r_2 < n$。由带余除法定理（定理 5.4）中余数的唯一性，必有 $r_1 = r_2$。</li>
          </ul>
          <p><strong>引理 6.5 的证明（标准送分证明）：</strong></p>
          <ol>
            <li><strong>自反性：</strong> 因 $a - a = 0 = 0 \cdot n$，故 $n \mid (a - a)$，即 $a \equiv a \pmod n$。</li>
            <li><strong>对称性：</strong> 若 $a \equiv b \pmod n$，则存在 $k \in \mathbb{Z}$ 使 $a - b = kn$，于是 $b - a = (-k)n$，因 $-k \in \mathbb{Z}$，故 $b \equiv a \pmod n$。</li>
            <li><strong>传递性：</strong> 若 $a - b = kn$ 且 $b - c = ln$ ($k, l \in \mathbb{Z}$)，两式相加消去 $b$ 得 $a - c = (a - b) + (b - c) = (k + l)n$，故 $n \mid (a - c)$，即 $a \equiv c \pmod n$。 $\square$</li>
          </ol>`
        }
      ]
    },

    {
      id: "6.2",
      titleEn: "6.2 Arithmetic with Congruences & Fast Modular Exponentiation",
      titleZh: "6.2 同余算术性质、反复平方法与十进制整除判别",
      intuition: {
        en: String.raw`<p><strong>Why Modular Arithmetic is a Superpower (Reduce Early, Reduce Often!):</strong> Lemma 6.7 says that when computing sums, products, or powers modulo $n$, you never have to wait until the end to take the remainder! You can replace any number with its remainder (or negative remainder) <strong>at every intermediate step</strong>. This keeps all numbers tiny and makes calculator-free computation of $27^{67} \bmod 7$ or $14^{24} \bmod 9$ effortless.</p>`,
        zh: String.raw`<p><strong>为什么同余算术是无计算器考场的“降维打击”（随时取模化简原则）：</strong> 引理 6.7 告诉我们：在模 $n$ 下做加法、乘法或乘方时，<strong>根本不需要把巨大的数字算出来再除以 $n$</strong>！你可以在<strong>每一步中间运算</strong>中随时把任何数字替换成它模 $n$ 的余数（或绝对值更小的负余数）。这能把所有中间结果控制在个位数或两位数以内，让手算 $27^{67} \bmod 7$ 或 $14^{24} \bmod 9$ 变成口算题！</p>`
      },
      concepts: [
        {
          type: "lemma",
          labelEn: "Lemma 6.7 — Compatibility of Congruence with Addition, Multiplication & Powers",
          labelZh: "引理 6.7 —— 同余对加减、乘法与乘方运算的相容性",
          contentEn: String.raw`<p>Let $n \ge 1$ and suppose $a \equiv b \pmod n$ and $a' \equiv b' \pmod n$. Then:</p>
          <ol>
            <li><strong>(a) Addition &amp; Subtraction:</strong> $a + a' \equiv b + b' \pmod n$ and $a - a' \equiv b - b' \pmod n$.</li>
            <li><strong>(b) Multiplication:</strong> $a a' \equiv b b' \pmod n$ <em>(proof left as an exercise in the lecture notes — see full proof below!)</em>.</li>
            <li><strong>(c) Exponentiation:</strong> For every positive integer $m \in \mathbb{N}$, $a^m \equiv b^m \pmod n$.</li>
          </ol>`,
          contentZh: String.raw`<p>设 $n \ge 1$，若 $a \equiv b \pmod n$ 且 $a' \equiv b' \pmod n$，则：</p>
          <ol>
            <li><strong>(a) 加减法保同余：</strong> $a + a' \equiv b + b' \pmod n$ 且 $a - a' \equiv b - b' \pmod n$。</li>
            <li><strong>(b) 乘法保同余：</strong> $a a' \equiv b b' \pmod n$<em>（讲义留作练习，点击下方展开完整证明）</em>。</li>
            <li><strong>(c) 乘方保同余：</strong> 对任意正整数 $m \in \mathbb{N}$，均有 $a^m \equiv b^m \pmod n$。</li>
          </ol>`,
          proofEn: String.raw`<p><strong>Proof of (a):</strong> Write $a - b = kn$ and $a' - b' = ln$ ($k, l \in \mathbb{Z}$). Then $(a \pm a') - (b \pm b') = (a - b) \pm (a' - b') = (k \pm l)n$, which is divisible by $n$.</p>
          <p><strong>Proof of (b) (Lecture Exercise):</strong> From $a = b + kn$ and $a' = b' + ln$, multiplying gives:</p>
          $$aa' = (b + kn)(b' + ln) = bb' + (bl + b'k + kln)n \implies aa' - bb' = (bl + b'k + kln)n.$$
          <p>Since $bl + b'k + kln \in \mathbb{Z}$, $n \mid (aa' - bb')$, so $aa' \equiv bb' \pmod n$.</p>
          <p><strong>Proof of (c) by Induction on $m \ge 1$:</strong> Base case $m=1$ is given ($a^1 \equiv b^1 \pmod n$). If $a^k \equiv b^k \pmod n$ for some $k \ge 1$, applying part (b) to $a^k \equiv b^k \pmod n$ and $a \equiv b \pmod n$ yields $a^{k+1} = a^k \cdot a \equiv b^k \cdot b = b^{k+1} \pmod n$. By PMI, $a^m \equiv b^m \pmod n$ for all $m \ge 1$. $\square$</p>`,
          proofZh: String.raw`<p><strong>(a) 的证明：</strong> 设 $a - b = kn$，$a' - b' = ln$ ($k, l \in \mathbb{Z}$)。则 $(a \pm a') - (b \pm b') = (a - b) \pm (a' - b') = (k \pm l)n$，能被 $n$ 整除。</p>
          <p><strong>(b) 的证明（讲义留白练习）：</strong> 由 $a = b + kn$ 与 $a' = b' + ln$ 相乘得：</p>
          $$aa' = (b + kn)(b' + ln) = bb' + (bl + b'k + kln)n \implies aa' - bb' = (bl + b'k + kln)n.$$
          <p>因 $bl + b'k + kln \in \mathbb{Z}$，故 $n \mid (aa' - bb')$，即 $aa' \equiv bb' \pmod n$。</p>
          <p><strong>(c) 的数学归纳法证明：</strong> 当 $m=1$ 时显然成立。假设当 $m=k$ 时 $a^k \equiv b^k \pmod n$ 成立，结合 $a \equiv b \pmod n$ 并应用第 (b) 问的乘法性质，立得 $a^{k+1} = a^k \cdot a \equiv b^k \cdot b = b^{k+1} \pmod n$。由数学归纳法知对一切 $m \ge 1$ 成立。 $\square$</p>`
        },
        {
          type: "example",
          labelEn: "Examples 6.8(a–c), 6.9 & 6.10 — Fast Powers, Square Endings & Digit-Sum Divisibility",
          labelZh: "例 6.8(a–c)、6.9 与 6.10 —— 随时取模、高次幂巧算、完全平方数末位与整除判别法",
          contentEn: String.raw`<ul>
            <li><strong>Example 6.8(a) ($(107 \times 122 + 73) \bmod 11$, p. 61):</strong> Reduce each number modulo $11$ first: $107 = 9 \times 11 + 8 \equiv 8$, $122 = 11 \times 11 + 1 \equiv 1$, and $73 = 6 \times 11 + 7 \equiv 7 \pmod{11}$. Thus $107 \times 122 + 73 \equiv 8 \times 1 + 7 = 15 \equiv \mathbf{4} \pmod{11}$.</li>
            <li><strong>Example 6.8(b) ($14^{24} \bmod 9$, p. 62):</strong> Reduce the base: $14 \equiv 5 \pmod 9$. Then $14^2 \equiv 5^2 = 25 \equiv 7 \equiv -2 \pmod 9$, and $14^3 \equiv 5 \times (-2) = -10 \equiv -1 \pmod 9$. Therefore:
            $$14^{24} = (14^3)^8 \equiv (-1)^8 = \mathbf{1} \pmod 9.$$</li>
            <li><strong>Example 6.8(c) ($27^{67} \bmod 7$, p. 62):</strong> Since $27 = 4 \times 7 - 1 \equiv -1 \pmod 7$:
            $$27^{67} \equiv (-1)^{67} = -1 \equiv \mathbf{6} \pmod 7.$$</li>
            <li><strong>Example 6.9 (Last Digit of a Square $a^2 \bmod 10$, p. 62):</strong> For any $a \in \mathbb{Z}$, $a \equiv 0, \pm 1, \pm 2, \pm 3, \pm 4, 5 \pmod{10}$. Squaring gives $a^2 \bmod 10 \in \{0, 1, 4, 5, 6, 9\}$. Thus <strong>no perfect square can end in $2, 3, 7,$ or $8$</strong>! (Similarly, $a^2 \bmod 4 \in \{0, 1\}$, so no square is of the form $4k+2$ or $4k+3$.)</li>
            <li><strong>Example 6.10 (Divisibility by $3$, p. 63, &amp; Standard Extensions to $9, 11$):</strong> Write a decimal integer $N = \sum_{k=0}^m d_k 10^k$.
              <ul>
                <li><strong>Lecture Example 6.10 ($\bmod 3$):</strong> Since $10 \equiv 1 \pmod 3$, $N \equiv \sum_{k=0}^m d_k (1)^k = \sum_{k=0}^m d_k \pmod 3$, so $3 \mid N \iff$ the sum of its digits is divisible by $3$ (and identically for $9$ since $10 \equiv 1 \pmod 9$).</li>
                <li><strong>Extension ($\bmod 11$):</strong> Since $10 \equiv -1 \pmod{11}$, $N \equiv \sum_{k=0}^m (-1)^k d_k \pmod{11}$, so $11 \mid N \iff$ the alternating sum of its digits $d_0 - d_1 + d_2 - \dots$ is divisible by $11$.</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>例 6.8(a)（计算 $(107 \times 122 + 73) \bmod 11$，第 61 页）：</strong> 先对各数分别模 $11$ 化简：$107 = 9 \times 11 + 8 \equiv 8$，$122 = 11 \times 11 + 1 \equiv 1$，$73 = 6 \times 11 + 7 \equiv 7 \pmod{11}$。于是 $107 \times 122 + 73 \equiv 8 \times 1 + 7 = 15 \equiv \mathbf{4} \pmod{11}$。</li>
            <li><strong>例 6.8(b)（计算 $14^{24} \bmod 9$，第 62 页）：</strong> 先对底数取模：$14 \equiv 5 \pmod 9$。接着算小次幂寻找 $\pm 1$：$14^2 \equiv 25 \equiv 7 \equiv -2 \pmod 9$，$14^3 \equiv 5 \times (-2) = -10 \equiv -1 \pmod 9$！于是：
            $$14^{24} = (14^3)^8 \equiv (-1)^8 = \mathbf{1} \pmod 9.$$</li>
            <li><strong>例 6.8(c)（计算 $27^{67} \bmod 7$，第 62 页）：</strong> 因 $27 = 4 \times 7 - 1 \equiv -1 \pmod 7$，直接得：
            $$27^{67} \equiv (-1)^{67} = -1 \equiv \mathbf{6} \pmod 7.$$</li>
            <li><strong>例 6.9（完全平方数的末位数字 $a^2 \bmod 10$，第 62 页）：</strong> 任意整数 $a \equiv 0, \pm 1, \pm 2, \pm 3, \pm 4, 5 \pmod{10}$。平方后得 $a^2 \bmod 10 \in \{0, 1, 4, 5, 6, 9\}$。因此<strong>任何完全平方数的个位数字绝不可能是 $2, 3, 7, 8$</strong>！（同理，模 $4$ 下 $a^2 \equiv 0 \text{ 或 } 1 \pmod 4$，绝不可能余 $2$ 或 $3$。）</li>
            <li><strong>例 6.10（被 $3$ 整除的数字和判别法，第 63 页，及 $9, 11$ 拓展）：</strong> 设十进制整数 $N = \sum_{k=0}^m d_k 10^k$：
              <ul>
                <li><strong>讲义例 6.10（模 $3$）：</strong> 因 $10 \equiv 1 \pmod 3$，有 $N \equiv \sum_{k=0}^m d_k (1)^k = \sum_{k=0}^m d_k \pmod 3$，故 $3 \mid N \iff$ 各位数字之和能被 $3$ 整除（同理因 $10 \equiv 1 \pmod 9$，对 $9$ 完全适用）。</li>
                <li><strong>拓展（模 $11$）：</strong> 因 $10 \equiv -1 \pmod{11}$，有 $N \equiv \sum_{k=0}^m (-1)^k d_k = d_0 - d_1 + d_2 - \dots \pmod{11}$，故 $11 \mid N \iff$ 奇偶位数字交错和能被 $11$ 整除。</li>
              </ul>
            </li>
          </ul>`,
          noteEn: String.raw`<strong>Examiner Feedback Pitfalls (2017–18 Q2c, 2021–22 Q1a, 2025–26 Q2a):</strong> (1) <strong>Never apply Fermat's Little Theorem to a composite modulus!</strong> In <strong>2017–18 Q2(c)</strong> ($5^n \equiv 1 \pmod{14}$) and <strong>2025–26 Q2(a)</strong> ($97^{2025} \bmod 10$), writing "$5^{13} \equiv 1 \pmod{14}$" or "$7^9 \equiv 1 \pmod{10}$" is false ($14$ and $10$ are composite); instead find a small power congruent to $\pm 1$ ($5^3 = 125 \equiv -1 \pmod{14} \implies 5^6 \equiv 1$; $7^2 = 49 \equiv -1 \pmod{10} \implies 7^4 \equiv 1$). (2) When asked for the <strong>least</strong> positive $n$ with $a^n \equiv 1 \pmod m$, you MUST explicitly check that $a^1, \dots, a^{n-1} \not\equiv 1 \pmod m$ to justify minimality!`,
          noteZh: String.raw`<strong>考官反馈高频失分警示（2017–18 Q2c、2021–22 Q1a、2025–26 Q2a）：</strong> ① <strong>严禁对合数模套用费马小定理！</strong> 在 <strong>2017–18 Q2(c)</strong>（模 $14$）与 <strong>2025–26 Q2(a)</strong>（末位数字即模 $10$）中，写“$5^{13} \equiv 1 \pmod{14}$”或“$7^9 \equiv 1 \pmod{10}$”均属定理条件误用（$14$ 与 $10$ 非素数！）；正确做法是先算小次幂找 $\pm 1$（如 $5^3 \equiv -1 \pmod{14} \implies 5^6 \equiv 1$；$7^2 \equiv -1 \pmod{10} \implies 7^4 \equiv 1$）。② 若题目要求<strong>最小正整数 (least positive integer)</strong> $n$ 使 $a^n \equiv 1 \pmod m$（2017–18 Q2c），光算出 $5^6 \equiv 1$ 不够，必须逐一列出 $5^1, \dots, 5^5 \not\equiv 1 \pmod{14}$ 以证明最小性！`
        }
      ]
    },

    {
      id: "6.3",
      titleEn: "6.3 Linear Congruence Equations ax ≡ b (mod n)",
      titleZh: "6.3 线性同余方程 ax ≡ b (mod n)、模乘法逆元与消去律",
      intuition: {
        en: String.raw`<p><strong>Why Can't You Always Divide in Modular Arithmetic?</strong> Modulo $12$, notice that $3 \times 2 = 6 \equiv 3 \times 6 = 18 \pmod{12}$, yet $2 \not\equiv 6 \pmod{12}$! Why did cancelling $3$ fail modulo $12$? Because $3$ and $12$ share the common factor $h = \text{hcf}(3, 12) = 3$, so dividing by $3$ also shrinks the period (modulus) from $12$ down to $12/3 = 4$ ($2 \equiv 6 \pmod 4$ is true!).</p>
        <p><strong>Golden Rule for $ax \equiv b \pmod n$:</strong> Always compute $h = \text{hcf}(a, n)$ first:</p>
        <ul>
          <li>If $h = 1$ ($a$ and $n$ are coprime), $a$ has a <strong>multiplicative inverse</strong> $z = a^{-1} \pmod n$ (found via Bézout $za + vn = 1$), and $x \equiv zb \pmod n$ is the <strong>unique solution modulo $n$</strong>.</li>
          <li>If $h > 1$ and $h \nmid b$, there are <strong>0 solutions</strong>.</li>
          <li>If $h > 1$ and $h \mid b$, divide $a, b,$ <strong>AND the modulus $n$</strong> by $h$ to get $(a/h)x \equiv (b/h) \pmod{n/h}$, which has $1$ solution mod $n/h$ and lifts to <strong>$h$ solutions mod $n$</strong>!</li>
        </ul>`,
        zh: String.raw`<p><strong>为什么在同余式里不能随便“两边同除以 $a$”？</strong> 在模 $12$ 下，$3 \times 2 = 6 \equiv 3 \times 6 = 18 \pmod{12}$，但如果直接约去 $3$ 就会得出 $2 \equiv 6 \pmod{12}$ 的荒谬结论！为什么？因为 $3$ 与模数 $12$ 含有公因数 $h = \text{hcf}(3, 12) = 3$，约去 $3$ 的同时<strong>必须把模数 $12$ 也除以 $3$ 变成模 $4$</strong>（而 $2 \equiv 6 \pmod 4$ 完全正确，在模 $12$ 下对应 $2, 6, 10$ 三个解！）。</p>
        <p><strong>解线性同余方程 $ax \equiv b \pmod n$ 的黄金三步曲：</strong> 先算 $h = \text{hcf}(a, n)$：</p>
        <ul>
          <li>若 $h = 1$（互素）：$a$ 在模 $n$ 下存在唯一的<strong>乘法逆元</strong> $z = a^{-1} \pmod n$（由扩展欧几里得算法 $za + vn = 1$ 求出），方程有<strong>模 $n$ 唯一解</strong> $x \equiv zb \pmod n$。</li>
          <li>若 $h > 1$ 且 $h \nmid b$：方程<strong>无解（0 个解）</strong>。</li>
          <li>若 $h > 1$ 且 $h \mid b$：将 $a, b$ <strong>连同模数 $n$ 一起除以 $h$</strong>，化为互素方程 $(a/h)x \equiv (b/h) \pmod{n/h}$，求出模 $n' = n/h$ 的唯一解 $x_0$ 后，每隔 $n'$ 取一个值，共得<strong>模 $n$ 下的 $h$ 个不同余解</strong>：$x_0, x_0+n', \dots, x_0+(h-1)n'$！</li>
        </ul>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 6.12 & Corollary 6.13 — Multiplicative Inverse & Coprime Linear Congruence",
          labelZh: "定理 6.12 与推论 6.13 —— 模 n 乘法逆元存在定理与互素线性同余唯一解",
          contentEn: String.raw`<ul>
            <li><strong>Theorem 6.12 (Multiplicative Inverse Modulo $n$):</strong> Let $a, n \in \mathbb{Z}$ with $n \ge 1$. If $\text{hcf}(a, n) = 1$, then there exists an integer $z \in \mathbb{Z}$ (unique modulo $n$) such that:
            $$a z \equiv 1 \pmod{n}.$$
            <em>How to find $z$:</em> Apply the Extended Euclidean Algorithm (Bézout's Lemma, Theorem 5.15) to find $z, v \in \mathbb{Z}$ such that $za + vn = 1$. Then $za - 1 = (-v)n$, so $az \equiv 1 \pmod n$.</li>
            <li><strong>Corollary 6.13 (Unique Solution when $\text{hcf}(a,n)=1$):</strong> If $\text{hcf}(a, n) = 1$, then for any $b \in \mathbb{Z}$, the linear congruence $ax \equiv b \pmod n$ has the <strong>unique solution modulo $n$</strong>:
            $$x \equiv z b \pmod{n}, \quad \text{where } az \equiv 1 \pmod n.$$</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定理 6.12（模 $n$ 乘法逆元存在定理）：</strong> 设 $a, n \in \mathbb{Z}$ 且 $n \ge 1$。若 $\text{hcf}(a, n) = 1$，则存在模 $n$ 唯一确定的整数 $z \in \mathbb{Z}$，使得：
            $$a z \equiv 1 \pmod{n}.$$
            <em>逆元求法：</em> 利用扩展欧几里得算法（裴蜀引理，定理 5.15）求出整数 $z, v \in \mathbb{Z}$ 使得 $za + vn = 1$。移项得 $za - 1 = (-v)n$，即 $az \equiv 1 \pmod n$。</li>
            <li><strong>推论 6.13（互素时的唯一解）：</strong> 若 $\text{hcf}(a, n) = 1$，则对任意 $b \in \mathbb{Z}$，线性同余方程 $ax \equiv b \pmod n$ 在模 $n$ 下有<strong>唯一解</strong>：
            $$x \equiv z b \pmod{n} \quad \text{（其中 } az \equiv 1 \pmod n\text{）}.$$</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Corollary 6.13:</strong></p>
          <ul>
            <li><em>Existence:</em> Let $z$ satisfy $az \equiv 1 \pmod n$. Setting $x = zb$ gives $ax = a(zb) = (az)b \equiv 1 \cdot b = b \pmod n$.</li>
            <li><em>Uniqueness modulo $n$:</em> Suppose $ax \equiv b \pmod n$. Multiplying both sides by $z$ (Lemma 6.7b) gives $z(ax) \equiv zb \pmod n \implies (za)x \equiv zb \pmod n \implies 1 \cdot x \equiv zb \pmod n$. Thus any two solutions are congruent to $zb \pmod n$, hence congruent to each other modulo $n$. $\square$</li>
          </ul>`,
          proofZh: String.raw`<p><strong>推论 6.13 的证明：</strong></p>
          <ul>
            <li><em>存在性：</em> 设 $az \equiv 1 \pmod n$。取 $x = zb$，由同余乘法性质得 $ax = (az)b \equiv 1 \cdot b = b \pmod n$，故 $x = zb$ 是解。</li>
            <li><em>唯一性：</em> 若 $x$ 满足 $ax \equiv b \pmod n$，两边同乘逆元 $z$ 得 $(za)x \equiv zb \pmod n$。因 $za \equiv 1 \pmod n$，即得 $x \equiv zb \pmod n$。故模 $n$ 下解唯一。 $\square$</li>
          </ul>`
        },
        {
          type: "theorem",
          labelEn: "Algorithm 3, Lemma 6.14, Examples 6.15 & Corollary 6.16 — General Case & Cancellation Law",
          labelZh: "算法 3、引理 6.14、例 6.15 与推论 6.16 —— 一般线性同余降模法则与模消去律",
          contentEn: String.raw`<p>Let $a, b, n \in \mathbb{Z}$ with $n \ge 1$, and let $h = \text{hcf}(a, n)$.</p>
          <ul>
            <li><strong>Lemma 6.14(a) (No Solution Case):</strong> If $h \nmid b$, then $ax \equiv b \pmod n$ has <strong>no solutions</strong>.</li>
            <li><strong>Lemma 6.14(b) (Reduction by $h$):</strong> If $h \mid b$, let $a' = a/h$, $b' = b/h$, and $n' = n/h$. Then $\text{hcf}(a', n') = 1$, and for any $x \in \mathbb{Z}$:
            $$ax \equiv b \pmod{n} \iff a'x \equiv b' \pmod{n'}.$$
            If $x_0 \in \{0, \dots, n'-1\}$ is the unique solution modulo $n'$, then the <strong>$h$ incongruent solutions modulo $n$</strong> are:
            $$x \equiv x_0,\;\; x_0 + n',\;\; x_0 + 2n',\;\; \dots,\;\; x_0 + (h-1)n' \pmod{n}.$$</li>
            <li><strong>Corollary 6.16 (Modular Cancellation Law):</strong> If $ac \equiv bc \pmod n$ and $\text{hcf}(c, n) = 1$, then $a \equiv b \pmod n$.</li>
          </ul>`,
          contentZh: String.raw`<p>设 $a, b, n \in \mathbb{Z}$ ($n \ge 1$)，记最大公因数 $h = \text{hcf}(a, n)$。</p>
          <ul>
            <li><strong>引理 6.14(a)（无解判别）：</strong> 若 $h \nmid b$，则同余方程 $ax \equiv b \pmod n$ <strong>无整数解</strong>。</li>
            <li><strong>引理 6.14(b)（公因数降模定理）：</strong> 若 $h \mid b$，令 $a' = a/h, b' = b/h, n' = n/h$。则 $\text{hcf}(a', n') = 1$，且对任意整数 $x \in \mathbb{Z}$：
            $$ax \equiv b \pmod{n} \iff a'x \equiv b' \pmod{n'}.$$
            若 $x_0 \in \{0, \dots, n'-1\}$ 是模 $n'$ 下的唯一解，则原方程在<strong>模 $n$ 下共有 $h$ 个互不同余的解</strong>：
            $$x \equiv x_0,\;\; x_0 + n',\;\; x_0 + 2n',\;\; \dots,\;\; x_0 + (h-1)n' \pmod{n}.$$</li>
            <li><strong>推论 6.16（模消去律）：</strong> 若 $ac \equiv bc \pmod n$ 且 $\text{hcf}(c, n) = 1$，则可直接约去 $c$ 得 $a \equiv b \pmod n$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Worked Lecture Examples 6.15 (Lecture Notes p. 66):</strong></p>
          <ul>
            <li><strong>Example 6.15(a): Solve $4x \equiv 7 \pmod{11}$.</strong> Here $\text{hcf}(4, 11) = 1$. Since $3 \times 4 = 12 \equiv 1 \pmod{11}$, multiplying both sides by the inverse $3$ gives $x \equiv 3 \times 7 = 21 \equiv \mathbf{10} \pmod{11}$.</li>
            <li><strong>Example 6.15(b): Solve $3x \equiv 7 \pmod{12}$.</strong> Here $h = \text{hcf}(3, 12) = 3$. Since $3 \nmid 7$, Lemma 6.14(a) tells us immediately there are <strong>no solutions</strong>.</li>
            <li><strong>Example 6.15(c): Solve $4x \equiv 6 \pmod{14}$.</strong> Here $h = \text{hcf}(4, 14) = 2 \mid 6$. Dividing coefficients <strong>and modulus</strong> by $2$ gives $2x \equiv 3 \pmod 7$. Multiplying by $4$ ($4 \times 2 = 8 \equiv 1 \pmod 7$) gives $x \equiv 12 \equiv 5 \pmod 7$, which lifts to $h = 2$ classes modulo $14$: $x \equiv \mathbf{5, 12} \pmod{14}$.</li>
            <li><em>Supplementary 5-class illustration ($10x \equiv 5 \pmod{15}$):</em> Dividing by $h = \text{hcf}(10,15) = 5$ gives $2x \equiv 1 \pmod 3 \iff x \equiv 2 \pmod 3$, lifting to $x \equiv 2, 5, 8, 11, 14 \pmod{15}$.</li>
          </ul>`,
          proofZh: String.raw`<p><strong>讲义典型例题 6.15 详解（讲义第 66 页原题）：</strong></p>
          <ul>
            <li><strong>例 6.15(a)：解 $4x \equiv 7 \pmod{11}$。</strong> 因 $\text{hcf}(4, 11) = 1$ 且 $3 \times 4 = 12 \equiv 1 \pmod{11}$，两边同乘逆元 $3$ 得唯一解 $x \equiv 3 \times 7 = 21 \equiv \mathbf{10} \pmod{11}$。</li>
            <li><strong>例 6.15(b)：解 $3x \equiv 7 \pmod{12}$。</strong> 因 $h = \text{hcf}(3, 12) = 3$ 且 $3 \nmid 7$，由引理 6.14(a) 立知<strong>无解</strong>。</li>
            <li><strong>例 6.15(c)：解 $4x \equiv 6 \pmod{14}$。</strong> 因 $h = \text{hcf}(4, 14) = 2 \mid 6$，将系数<strong>连同模数 $14$ 一起除以 $2$</strong> 得 $2x \equiv 3 \pmod 7$。两边同乘逆元 $4$（$4 \times 2 = 8 \equiv 1 \pmod 7$）得模 $7$ 唯一解 $x \equiv 12 \equiv 5 \pmod 7$，还原到模 $14$ 共有 $h = 2$ 个解：$x \equiv \mathbf{5, 12} \pmod{14}$。</li>
            <li><em>补充多解示例（$10x \equiv 5 \pmod{15}$）：</em> 同除以 $h = 5$ 得 $2x \equiv 1 \pmod 3 \iff x \equiv 2 \pmod 3$，在模 $15$ 下对应 $2, 5, 8, 11, 14$ 共 $5$ 个解类。</li>
          </ul>`,
          noteEn: String.raw`<strong>Examiner Feedback Warnings (2022–23 Q1b &amp; 2023–24 Q1b):</strong> (1) In <strong>2022–23 Q1(b)</strong> ($6x \equiv 12 \pmod{18}$), dividing $6x$ and $12$ by $6$ while leaving $\pmod{18}$ unchanged is invalid—you MUST reduce the modulus to $18/6 = 3$! (2) In <strong>2023–24 Q1(b)</strong>, candidates were asked which numbers in $\{14, 41, 40, 15\}$ satisfy $7x \equiv 1 \pmod{26}$: since $x \equiv 15 \pmod{26}$, <strong>both $15$ and $41 = 15 + 26$</strong> are solutions! Never assume integer solutions must lie in $\{0, \dots, n-1\}$ unless specified.`,
          noteZh: String.raw`<strong>考官反馈避坑指南（2022–23 Q1b 与 2023–24 Q1b）：</strong> ① <strong>降模必除模数：</strong> 在 <strong>2022–23 Q1(b)</strong>（$6x \equiv 12 \pmod{18}$）中，若只把左右除以 $6$ 而保留模 $18$，会漏掉解或导致周期算错，必须化为 $x \equiv 2 \pmod 3$！② <strong>警惕大于模数 $n$ 的合法整数解：</strong> 在 <strong>2023–24 Q1(b)</strong> 多选题中，问 $\{14, 41, 40, 15\}$ 中哪些满足 $7x \equiv 1 \pmod{26}$；求出 $x \equiv 15 \pmod{26}$ 后，切记 <strong>$15$ 和 $41 = 15 + 26$ 都是解</strong>！不要漏选大于 $26$ 的同余代表元。`
        }
      ]
    },

    {
      id: "6.4",
      titleEn: "6.4 Simultaneous Congruences & The Chinese Remainder Theorem (CRT)",
      titleZh: "6.4 联立同余方程组与中国剩余定理 (CRT)",
      intuition: {
        en: String.raw`<p><strong>How Successive Substitution Solves Any CRT System Without Memorizing Formulas:</strong> Suppose you want to solve $x \equiv 1 \pmod 2$, $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$. Instead of memorizing a complicated sum formula, just translate one congruence at a time into plain algebra!</p>
        <ol>
          <li>Start with the <strong>largest modulus</strong> ($x \equiv 3 \pmod 5$) and write $x = 3 + 5y$ ($y \in \mathbb{Z}$).</li>
          <li>Plug $x = 3 + 5y$ into the next congruence ($\bmod 3$): $3 + 5y \equiv 2 \pmod 3 \implies 2y \equiv 2 \pmod 3 \implies y \equiv 1 \pmod 3$, so $y = 1 + 3z$. Now $x = 3 + 5(1 + 3z) = 8 + 15z$ (already solved mod $15$!).</li>
          <li>Plug $x = 8 + 15z$ into the last congruence ($\bmod 2$): $8 + 15z \equiv 1 \pmod 2 \implies z \equiv 1 \pmod 2$, so $z = 1 + 2w$, giving $x = 8 + 15(1 + 2w) = 23 + 30w$, i.e., $x \equiv 23 \pmod{30}$!</li>
        </ol>`,
        zh: String.raw`<p><strong>为什么讲义强烈推荐“逐次代入法”解中国剩余定理（无需死记公式、零失误）：</strong> 假设要求解 $x \equiv 1 \pmod 2$，$x \equiv 2 \pmod 3$，$x \equiv 3 \pmod 5$。不需要背复杂的拉格朗日公式，只需把同余式一步步翻译成普通代数式：</p>
        <ol>
          <li>从<strong>最大模数</strong>开始（计算量最小！）：由 $x \equiv 3 \pmod 5$ 令 $x = 3 + 5y$ ($y \in \mathbb{Z}$)。</li>
          <li>代入模 $3$ 方程：$3 + 5y \equiv 2 \pmod 3 \implies 2y \equiv 2 \pmod 3 \implies y \equiv 1 \pmod 3$，故令 $y = 1 + 3z$。代回得 $x = 3 + 5(1 + 3z) = 8 + 15z$（此时前两式已合并为 $x \equiv 8 \pmod{15}$！）。</li>
          <li>再代入模 $2$ 方程：$8 + 15z \equiv 1 \pmod 2 \implies 0 + z \equiv 1 \pmod 2 \implies z = 1 + 2w$。代回得 $x = 8 + 15(1 + 2w) = 23 + 30w$，即 $x \equiv 23 \pmod{30}$！</li>
        </ol>`
      },
      concepts: [
        {
          type: "lemma",
          labelEn: "Lemma 6.18 — Coprime Divisibility & Product Properties (Tested in 2022–23 Q1a!)",
          labelZh: "引理 6.18 —— 互素整除合并与互素乘积性质（2022–23 真题 Q1a 原题！）",
          contentEn: String.raw`<p>Let $a, b, c \in \mathbb{Z}$. Then:</p>
          <ol>
            <li><strong>Lemma 6.18(a) (Coprime Divisors Multiply):</strong> If $a \mid c$, $b \mid c$, and $\text{hcf}(a, b) = 1$, then $ab \mid c$.</li>
            <li><strong>Lemma 6.18(b) (Product of Coprime Numbers):</strong> If $\text{hcf}(a, c) = 1$ and $\text{hcf}(b, c) = 1$, then $\text{hcf}(ab, c) = 1$.</li>
          </ol>`,
          contentZh: String.raw`<p>设 $a, b, c \in \mathbb{Z}$。则：</p>
          <ol>
            <li><strong>引理 6.18(a)（互素因子乘积整除律）：</strong> 若 $a \mid c$，$b \mid c$，且 $\text{hcf}(a, b) = 1$，则必有 $ab \mid c$。</li>
            <li><strong>引理 6.18(b)（互素对乘法的封闭性）：</strong> 若 $\text{hcf}(a, c) = 1$ 且 $\text{hcf}(b, c) = 1$，则必有 $\text{hcf}(ab, c) = 1$。</li>
          </ol>`,
          proofEn: String.raw`<p><strong>Proof of Lemma 6.18(a):</strong> Since $a \mid c$ and $b \mid c$, write $c = ka = lb$ for $k, l \in \mathbb{Z}$. Since $\text{hcf}(a, b) = 1$, by Bézout's Lemma there exist $x, y \in \mathbb{Z}$ such that $xa + yb = 1$. Multiplying by $c$ gives:</p>
          $$c = xac + ybc = xa(lb) + yb(ka) = (xl + yk)(ab) \implies ab \mid c.$$
          <p><strong>Proof of Lemma 6.18(b) (Lecture Exercise &amp; 2022–23 Exam Q1a):</strong> By Bézout's Lemma, there exist integers $x_1, y_1, x_2, y_2 \in \mathbb{Z}$ such that $x_1 a + y_1 c = 1$ and $x_2 b + y_2 c = 1$. Multiplying these two equations together yields:</p>
          $$1 = (x_1 a + y_1 c)(x_2 b + y_2 c) = (x_1 x_2)(ab) + (x_1 a y_2 + y_1 x_2 b + y_1 y_2 c)c.$$
          <p>Since any common factor of $ab$ and $c$ divides this linear combination, it must divide $1$, so $\text{hcf}(ab, c) = 1$. $\square$</p>`,
          proofZh: String.raw`<p><strong>引理 6.18(a) 的证明：</strong> 因 $a \mid c$ 且 $b \mid c$，设 $c = ka = lb$ ($k, l \in \mathbb{Z}$)。因 $\text{hcf}(a, b) = 1$，由裴蜀引理存在 $x, y \in \mathbb{Z}$ 使得 $xa + yb = 1$。两边同乘 $c$ 并交叉代入 $c = lb$ 与 $c = ka$：</p>
          $$c = xac + ybc = xa(lb) + yb(ka) = (xl + yk)(ab) \implies ab \mid c.$$
          <p><strong>引理 6.18(b) 的证明（讲义留白练习 &amp; 2022–23 真题 Q1a 原题）：</strong> 由裴蜀引理，存在整数 $x_1, y_1, x_2, y_2 \in \mathbb{Z}$ 使得 $x_1 a + y_1 c = 1$ 且 $x_2 b + y_2 c = 1$。将两式相乘展开：</p>
          $$1 = (x_1 a + y_1 c)(x_2 b + y_2 c) = (x_1 x_2)(ab) + (x_1 a y_2 + y_1 x_2 b + y_1 y_2 c)c.$$
          <p>因此 $ab$ 与 $c$ 的任何公因数都必须整除它们的整数线性组合 $1$，从而 $\text{hcf}(ab, c) = 1$。 $\square$</p>`
        },
        {
          type: "theorem",
          labelEn: "Theorem 6.19 & Examples 6.20–6.21 — The Chinese Remainder Theorem (CRT)",
          labelZh: "定理 6.19 与例 6.20–6.21 —— 中国剩余定理 (CRT) 及其归纳证明",
          contentEn: String.raw`<p><strong>Theorem 6.19 (Chinese Remainder Theorem):</strong> Let $m_1, m_2, \dots, m_k \in \mathbb{N}$ be <strong>pairwise coprime</strong> positive integers ($\text{hcf}(m_i, m_j) = 1$ whenever $i \neq j$), and let $M = m_1 m_2 \cdots m_k$. Then for any integers $a_1, a_2, \dots, a_k \in \mathbb{Z}$, the system of $k$ simultaneous congruences</p>
          $$x \equiv a_1 \pmod{m_1}, \quad x \equiv a_2 \pmod{m_2}, \quad \dots, \quad x \equiv a_k \pmod{m_k}$$
          <p>has a <strong>unique solution modulo $M$</strong> (i.e., if $x = x_0$ is one solution, then $x$ is a solution $\iff x \equiv x_0 \pmod M$).</p>`,
          contentZh: String.raw`<p><strong>定理 6.19（中国剩余定理 CRT）：</strong> 设 $m_1, m_2, \dots, m_k \in \mathbb{N}$ 是<strong>两两互素</strong>的正整数（即当 $i \neq j$ 时 $\text{hcf}(m_i, m_j) = 1$），记总模数 $M = m_1 m_2 \cdots m_k$。则对任意给定的整数 $a_1, a_2, \dots, a_k \in \mathbb{Z}$，联立同余方程组</p>
          $$x \equiv a_1 \pmod{m_1}, \quad x \equiv a_2 \pmod{m_2}, \quad \dots, \quad x \equiv a_k \pmod{m_k}$$
          <p>在<strong>模 $M$ 意义下有唯一解</strong>（即若 $x_0$ 是一个特解，则全部解为 $x \equiv x_0 \pmod M$）。</p>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 6.19 (Lecture Notes Induction Method):</strong></p>
          <ul>
            <li><strong>Two Moduli ($k=2$):</strong> Consider $x \equiv a_1 \pmod{m_1}$ and $x \equiv a_2 \pmod{m_2}$ with $\text{hcf}(m_1, m_2) = 1$. Any solution to the first congruence has the form $x = a_1 + m_1 y$ ($y \in \mathbb{Z}$). Substituting into the second gives $m_1 y \equiv a_2 - a_1 \pmod{m_2}$. Since $\text{hcf}(m_1, m_2) = 1$, Corollary 6.13 guarantees a unique solution $y \equiv y_0 \pmod{m_2}$, i.e., $y = y_0 + m_2 z$, which gives $x = (a_1 + m_1 y_0) + m_1 m_2 z$, a unique solution modulo $m_1 m_2$.</li>
            <li><strong>Induction Step ($k \ge 3$):</strong> Suppose the first $k-1$ congruences have a unique combined solution $x \equiv b \pmod{m_1 \cdots m_{k-1}}$. By repeated application of Lemma 6.18(b), $\text{hcf}(m_1 \cdots m_{k-1}, m_k) = 1$. Applying the two-moduli case to $x \equiv b \pmod{m_1 \cdots m_{k-1}}$ and $x \equiv a_k \pmod{m_k}$ yields a unique solution modulo $M = m_1 \cdots m_k$. $\square$</li>
          </ul>`,
          proofZh: String.raw`<p><strong>定理 6.19 的证明（讲义逐次合并归纳法）：</strong></p>
          <ul>
            <li><strong>两个方程的情形 ($k=2$)：</strong> 考察 $x \equiv a_1 \pmod{m_1}$ 与 $x \equiv a_2 \pmod{m_2}$，其中 $\text{hcf}(m_1, m_2) = 1$。满足第一式的整数必形如 $x = a_1 + m_1 y$ ($y \in \mathbb{Z}$)。代入第二式得 $m_1 y \equiv a_2 - a_1 \pmod{m_2}$。因 $\text{hcf}(m_1, m_2) = 1$，由推论 6.13 知存在模 $m_2$ 的唯一解 $y \equiv y_0 \pmod{m_2}$，即 $y = y_0 + m_2 z$。代回得 $x = (a_1 + m_1 y_0) + m_1 m_2 z$，这表明在模 $m_1 m_2$ 下有唯一解。</li>
            <li><strong>一般情形 ($k \ge 3$)：</strong> 假设前 $k-1$ 个同余式已合并为唯一解 $x \equiv b \pmod{m_1 \cdots m_{k-1}}$。因 $m_k$ 与 $m_1, \dots, m_{k-1}$ 均互素，反复应用引理 6.18(b) 知 $\text{hcf}(m_1 \cdots m_{k-1}, m_k) = 1$。再对 $x \equiv b \pmod{m_1 \cdots m_{k-1}}$ 与第 $k$ 式 $x \equiv a_k \pmod{m_k}$ 应用两方程情形，即得模 $M = m_1 \cdots m_k$ 下的唯一解。 $\square$</li>
          </ul>`,
          noteEn: String.raw`<strong>Examiner Feedback Full-Mark Checklist (2018–19 Q1, 2022–23 Q1b, 2025–26 Q2d):</strong> Writing down a single guessed integer (e.g., "$x = 58$" in <strong>2025–26 Q2(d)</strong>) without method or completeness earns heavy deductions! Always include all 3 elements: (1) reduce any non-unit equation first and state that the moduli are <strong>pairwise coprime</strong>; (2) show systematic substitution (or CRT weights); and (3) cite the <strong>Chinese Remainder Theorem</strong> to conclude that the <strong>complete solution set</strong> is $x \equiv x_0 \pmod M$ (i.e., $x = x_0 + Mk,\; k \in \mathbb{Z}$).`,
          noteZh: String.raw`<strong>考官反馈 CRT 满分三要素（2018–19 Q1、2022–23 Q1b、2025–26 Q2d）：</strong> 历年考官反馈反复指出，许多考生靠试数只写一个特解（如 2025–26 Q2d 只写“$x = 58$”），未展示推导且漏掉无穷多同余解而丢分！考场作答务必写齐三步：① 先约化含公因数的方程，并指明各模数<strong>两两互素 (pairwise coprime)</strong>；② 清晰写出逐次代入（或 CRT 构造公式）过程；③ 明确点名<strong>由中国剩余定理 (by CRT)</strong> 知模 $M$ 解唯一，写出<strong>完整通解</strong> $x \equiv x_0 \pmod M$（或 $x = x_0 + Mk,\; k \in \mathbb{Z}$）。`
        }
      ]
    },

    {
      id: "6.5",
      titleEn: "6.5–6.7 Congruence Classes, Operations & The Commutative Ring Z_n",
      titleZh: "6.5–6.7 同余类 [a]_n、凯莱运算表与剩余类交换环 Z_n",
      intuition: {
        en: String.raw`<p><strong>From Remainders to Algebraic Objects ($\mathbb{Z}_n$):</strong> Instead of saying "$7$ and $1$ are congruent modulo $6$", we bundle all integers that leave remainder $1$ mod $6$ into a single set $[1]_6 = \{\dots, -11, -5, 1, 7, 13, \dots\}$ called a <strong>congruence class</strong>. Now $\mathbb{Z}_6 = \{[0]_6, [1]_6, [2]_6, [3]_6, [4]_6, [5]_6\}$ is a finite world of just <strong>$6$ elements</strong> where we can add, subtract, and multiply!</p>
        <p><strong>What Does "Well-Defined" Mean? (Proposition 6.27):</strong> Since $[1]_6$ and $[7]_6$ are the exact same set, if we define $[a]_6 + [b]_6 = [a+b]_6$, we must be sure that picking $7$ instead of $1$ gives the same answer! Lemma 6.7 guarantees this.</p>`,
        zh: String.raw`<p><strong>从“同余关系”升级到“有限代数世界 $\mathbb{Z}_n$”：</strong> 与其每次都说“$7$ 和 $1$ 模 $6$ 同余”，不如把所有除以 $6$ 余 $1$ 的整数打包成一个集合 $[1]_6 = \{\dots, -11, -5, 1, 7, 13, \dots\}$，称为一个<strong>同余类（剩余类）</strong>。这样一来，$\mathbb{Z}_6 = \{[0]_6, [1]_6, [2]_6, [3]_6, [4]_6, [5]_6\}$ 就变成了一个<strong>只有 6 个元素的有限数学世界</strong>，在里面可以自由做加、减、乘法！</p>
        <p><strong>什么是“运算是良定义的 (Well-Defined)”（命题 6.27）：</strong> 因为同一个同余类有无穷多个名字（如 $[1]_6 = [7]_6$），当我们通过代表元定义 $[x_0]_n \cdot [y_0]_n = [x_0 y_0]_n$ 时，必须证明：无论你选 $1$ 还是选 $7$ 作为代表元，算出来的乘积同余类都是同一个！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 6.22, 6.25 & Lemma 6.24 — Congruence Classes [a]_n and Operations on Z_n",
          labelZh: "定义 6.22、6.25 与引理 6.24 —— 同余类 [a]_n 及其在 Z_n 上的加法与乘法",
          contentEn: String.raw`<ul>
            <li><strong>Congruence Class (Def 6.22):</strong> For $n \ge 1$ and $a \in \mathbb{Z}$, the <strong>congruence class of $a$ modulo $n$</strong> is the set:
            $$[a]_n = \{x \in \mathbb{Z} : x \equiv a \pmod n\} = \{a + kn : k \in \mathbb{Z}\}.$$</li>
            <li><strong>Partition Properties (Lemma 6.24):</strong>
              <ol>
                <li>$[a]_n = [b]_n \iff a \equiv b \pmod n$.</li>
                <li>Two classes $[a]_n$ and $[b]_n$ are either disjoint ($[a]_n \cap [b]_n = \emptyset$) or identical ($[a]_n = [b]_n$).</li>
                <li>There are exactly $n$ distinct congruence classes modulo $n$, forming the set:
                $$\mathbb{Z}_n = \{[0]_n, [1]_n, [2]_n, \dots, [n-1]_n\}.$$</li>
              </ol>
            </li>
            <li><strong>Operations on $\mathbb{Z}_n$ (Def 6.25):</strong> For $[x_0]_n, [y_0]_n \in \mathbb{Z}_n$, define addition and multiplication by:
            $$[x_0]_n + [y_0]_n := [x_0 + y_0]_n, \qquad [x_0]_n \cdot [y_0]_n := [x_0 y_0]_n.$$</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>同余类（定义 6.22）：</strong> 对正整数 $n \ge 1$ 及 $a \in \mathbb{Z}$，<strong>$a$ 模 $n$ 的同余类（剩余类）</strong>定义为所有与 $a$ 模 $n$ 同余的整数构成的集合：
            $$[a]_n = \{x \in \mathbb{Z} : x \equiv a \pmod n\} = \{a + kn : k \in \mathbb{Z}\}.$$</li>
            <li><strong>同余类的划分性质（引理 6.24）：</strong>
              <ol>
                <li>$[a]_n = [b]_n \iff a \equiv b \pmod n$。</li>
                <li>任意两个同余类 $[a]_n$ 与 $[b]_n$ 要么完全不相交（$[a]_n \cap [b]_n = \emptyset$），要么完全相等（$[a]_n = [b]_n$）。</li>
                <li>模 $n$ 共有且仅有 $n$ 个互不相同的同余类，它们的集合记为：
                $$\mathbb{Z}_n = \{[0]_n, [1]_n, [2]_n, \dots, [n-1]_n\}.$$</li>
              </ol>
            </li>
            <li><strong>$\mathbb{Z}_n$ 上的加法与乘法（定义 6.25）：</strong> 对任意 $[x_0]_n, [y_0]_n \in \mathbb{Z}_n$，定义：
            $$[x_0]_n + [y_0]_n := [x_0 + y_0]_n, \qquad [x_0]_n \cdot [y_0]_n := [x_0 y_0]_n.$$</li>
          </ul>`,
          noteEn: String.raw`<strong>Examiner Feedback Pitfalls (2018–19 Q2 &amp; 2022–23 Q1e — Cayley Tables):</strong> When asked for the Cayley table of $(\mathbb{Z}_n, +)$ or $(\mathbb{Z}_n, \cdot)$ (e.g., $(\mathbb{Z}_5, +)$ in <strong>2022–23 Q1(e)</strong>), write proper congruence-class brackets $[0]_5, \dots, [4]_5$ and reduce every table entry into $\{[0]_n, \dots, [n-1]_n\}$ (do NOT leave unreduced sums like $3+4=7$!). In general operation tables (<strong>2018–19 Q2</strong>), row $a$ and column $b$ always denotes $a * b$ in that order.`,
          noteZh: String.raw`<strong>考官反馈凯莱表规范警示（2018–19 Q2 与 2022–23 Q1e）：</strong> 画 $(\mathbb{Z}_n, +)$ 或 $(\mathbb{Z}_n, \cdot)$ 的凯莱表（如 <strong>2022–23 Q1(e)</strong> 的 $(\mathbb{Z}_5, +)$）时，务必使用标准同余类记号 $[0]_5, \dots, [4]_5$，且表中每一格都必须约化到标准代表元 $\{[0]_n, \dots, [n-1]_n\}$（写成未取模的普通整数如 $3+4=7$ 会直接扣分！）。若运算不交换（如 <strong>2018–19 Q2</strong>），第 $a$ 行第 $b$ 列严格表示 $a * b$，切勿颠倒行列顺序。`
        },
        {
          type: "theorem",
          labelEn: "Proposition 6.27, Section 6.7 & Lemma 6.28 — Well-Definedness & Ring Structure of Z_n",
          labelZh: "命题 6.27、第 6.7 节与引理 6.28 —— 运算的良定义性与交换环 Z_n 的环公理",
          contentEn: String.raw`<ul>
            <li><strong>Proposition 6.27 (Well-Definedness, p. 76):</strong> If $[x_0]_n = [x_0']_n$ and $[y_0]_n = [y_0']_n$, then $[x_0 + y_0]_n = [x_0' + y_0']_n$ and $[x_0 y_0]_n = [x_0' y_0']_n$. Thus addition and multiplication on $\mathbb{Z}_n$ are well-defined (independent of the choice of representatives).</li>
            <li><strong>Section 6.7 &amp; Lemma 6.28 (Commutative Ring Axioms):</strong> $(\mathbb{Z}_n, +, \cdot)$ is a <strong>commutative ring with unity</strong> satisfying:
              <ul>
                <li><strong>Addition Axioms (A0–A4):</strong> Closure, Associativity, Commutativity, Additive Identity $[0]_n$, and Additive Inverse $-[a]_n = [-a]_n = [n-a]_n$.</li>
                <li><strong>Multiplication Axioms (M0–M3):</strong> Closure, Associativity, Commutativity, and Multiplicative Identity $[1]_n$.</li>
                <li><strong>Distributivity (D):</strong> $[a]_n \cdot ([b]_n + [c]_n) = [a]_n \cdot [b]_n + [a]_n \cdot [c]_n$.</li>
              </ul>
            </li>
            <li><strong>Invertible Elements (Units) vs. Zero Divisors:</strong> $[a]_n$ has a multiplicative inverse $[a]_n^{-1} \in \mathbb{Z}_n \iff \text{hcf}(a, n) = 1$. In $\mathbb{Z}_6$, $[1]_6$ and $[5]_6$ are units, whereas $[2]_6 \cdot [3]_6 = [0]_6$ (nonzero classes multiplying to $[0]_n$ are <strong>zero divisors</strong>). When $n = p$ is prime, every nonzero element of $\mathbb{Z}_p$ is invertible, so $\mathbb{Z}_p$ is a <strong>field</strong>!</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>命题 6.27（运算的良定义性）：</strong> 若 $[x_0]_n = [x_0']_n$ 且 $[y_0]_n = [y_0']_n$，则 $[x_0 + y_0]_n = [x_0' + y_0']_n$ 且 $[x_0 y_0]_n = [x_0' y_0']_n$。即 $\mathbb{Z}_n$ 上的加法与乘法结果不依赖于代表元的选取。</li>
            <li><strong>第 6.7 节与引理 6.28（含幺交换环公理）：</strong> $(\mathbb{Z}_n, +, \cdot)$ 构成一个<strong>含幺交换环 (Commutative Ring)</strong>，满足：
              <ul>
                <li><strong>加法公理 (A0–A4)：</strong> 封闭性、结合律、交换律、加法零元 $[0]_n$、加法负元 $-[a]_n = [-a]_n = [n-a]_n$。</li>
                <li><strong>乘法公理 (M0–M3)：</strong> 封闭性、结合律、交换律、乘法单位元 $[1]_n$。</li>
                <li><strong>分配律 (D)：</strong> $[a]_n \cdot ([b]_n + [c]_n) = [a]_n \cdot [b]_n + [a]_n \cdot [c]_n$。</li>
              </ul>
            </li>
            <li><strong>可逆元 (Units) 与零因子 (Zero Divisors)：</strong> $[a]_n$ 在 $\mathbb{Z}_n$ 中有乘法逆元 $\iff \text{hcf}(a, n) = 1$。例如在 $\mathbb{Z}_6$ 中，$[1]_6, [5]_6$ 可逆，而 $[2]_6 \cdot [3]_6 = [6]_6 = [0]_6$（非零元相乘得零元，称为<strong>零因子</strong>）。当且仅当 $n = p$ 为素数时，$\mathbb{Z}_p$ 中所有非零元均可逆，此时 $\mathbb{Z}_p$ 构成一个<strong>域 (Field)</strong>！</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Proposition 6.27:</strong> Suppose $[x_0]_n = [x_0']_n$ and $[y_0]_n = [y_0']_n$. By Lemma 6.24(a), this means $x_0 \equiv x_0' \pmod n$ and $y_0 \equiv y_0' \pmod n$. By Lemma 6.7(a) and (b), we obtain $x_0 + y_0 \equiv x_0' + y_0' \pmod n$ and $x_0 y_0 \equiv x_0' y_0' \pmod n$. Applying Lemma 6.24(a) again gives $[x_0 + y_0]_n = [x_0' + y_0']_n$ and $[x_0 y_0]_n = [x_0' y_0']_n$. $\square$</p>`,
          proofZh: String.raw`<p><strong>命题 6.27 的证明：</strong> 设 $[x_0]_n = [x_0']_n$ 且 $[y_0]_n = [y_0']_n$。由引理 6.24(a) 知 $x_0 \equiv x_0' \pmod n$ 且 $y_0 \equiv y_0' \pmod n$。再由引理 6.7(a) 与 (b) 得 $x_0 + y_0 \equiv x_0' + y_0' \pmod n$ 以及 $x_0 y_0 \equiv x_0' y_0' \pmod n$。再次应用引理 6.24(a) 即得 $[x_0 + y_0]_n = [x_0' + y_0']_n$ 且 $[x_0 y_0]_n = [x_0' y_0']_n$。 $\square$</p>`
        }
      ]
    },

    {
      id: "6.8",
      titleEn: "6.8 Fermat's Little Theorem & 6.9 RSA Cryptosystem (Optional, Remark 6.33)",
      titleZh: "6.8 费马小定理 (FLT)、双素数推广与 6.9 选学 RSA 密码体制（Remark 6.33）",
      intuition: {
        en: String.raw`<p><strong>Why Does Multiplying $\{1, 2, \dots, p-1\}$ by $a$ Just Shuffle Them? (Example 6.29 &amp; FLT Proof):</strong> Take $p = 7$ and $a = 3$. Multiplying $\{1, 2, 3, 4, 5, 6\}$ by $3 \pmod 7$ gives $\{3, 6, 2, 5, 1, 4\}$—the exact same six numbers in a different order! Why? Because $3$ is coprime to $7$, so multiplying by $3 \pmod 7$ is invertible (one-to-one) and never hits $0$. Multiplying all six numbers together gives $(3 \cdot 1)(3 \cdot 2)\cdots(3 \cdot 6) \equiv 1 \cdot 2 \cdots 6 \pmod 7 \implies 3^6 \cdot 6! \equiv 6! \pmod 7 \implies 3^6 \equiv 1 \pmod 7$!</p>
        <p><strong>How FLT Powers RSA Encryption &amp; Decryption:</strong> In RSA, $N = pq$ is a product of two secret primes. By Theorem 6.32, raising any message $m$ to the power $k(p-1)(q-1) + 1$ modulo $pq$ brings you right back to $m$! So if we choose public key $e$ and private key $d$ such that $ed = k(p-1)(q-1) + 1$ (i.e., $ed \equiv 1 \pmod{(p-1)(q-1)}$), then encrypting $c = m^e \bmod N$ and decrypting $c^d = m^{ed} \equiv m \pmod N$ unlocks the message automatically!</p>`,
        zh: String.raw`<p><strong>为什么把 $\{1, 2, \dots, p-1\}$ 同乘以 $a$ 只是给它们“洗牌”？（例 6.29 与费马小定理的灵魂）：</strong> 取素数 $p = 7$ 和 $a = 3$。把 $\{1, 2, 3, 4, 5, 6\}$ 都乘以 $3$ 再模 $7$，得到 $\{3, 6, 2, 5, 1, 4\}$——这恰好还是原来的那 6 个数字，只是顺序被打乱（置换）了！为什么？因为 $\text{hcf}(3,7)=1$，乘以 $3$ 是可逆的一一对应且绝不会变成 $0$。既然两组数是同一批数，把它们全部乘起来必然同余：$(3\times 1)(3\times 2)\cdots(3\times 6) \equiv 1\times 2\cdots 6 \pmod 7 \implies 3^6 \cdot 6! \equiv 6! \pmod 7$，约去与 $7$ 互素的 $6!$ 就得到了 $3^6 \equiv 1 \pmod 7$！</p>
        <p><strong>费马小定理如何成就 RSA 密码学：</strong> 在 RSA 中，公开模数 $N = pq$ 是两个保密大素数的乘积。由定理 6.32，任何明文 $m$ 的 $k(p-1)(q-1)+1$ 次方模 $pq$ 都会神奇地变回 $m$ 本身！因此，只要令公钥 $e$ 与私钥 $d$ 满足 $ed \equiv 1 \pmod{(p-1)(q-1)}$，加密算 $c = m^e \bmod N$，解密算 $c^d = m^{ed} \equiv m \pmod N$ 就能完美还原明文！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 6.30, Corollary 6.31 & Theorem 6.32 — Fermat's Little Theorem & Modulus pq",
          labelZh: "定理 6.30、推论 6.31 与定理 6.32 —— 费马小定理（2021–22 真题考完整证明！）与双素数模推广",
          contentEn: String.raw`<ul>
            <li><strong>Theorem 6.30 (Fermat's Little Theorem):</strong> Let $p$ be a prime and let $a \in \mathbb{Z}$ with $p \nmid a$ (so $\text{hcf}(a, p) = 1$). Then:
            $$a^{p-1} \equiv 1 \pmod{p}.$$</li>
            <li><strong>Corollary 6.31 (Universal Form):</strong> For any prime $p$ and <strong>every</strong> integer $a \in \mathbb{Z}$ (including when $p \mid a$):
            $$a^p \equiv a \pmod{p}.$$</li>
            <li><strong>Theorem 6.32 (Modulus $pq$ for RSA):</strong> Let $p \neq q$ be distinct primes. Then for every integer $a \in \mathbb{Z}$ and every integer $k \ge 0$:
            $$a^{k(p-1)(q-1) + 1} \equiv a \pmod{pq}.$$</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定理 6.30（费马小定理 Fermat's Little Theorem）：</strong> 设 $p$ 为素数，$a \in \mathbb{Z}$ 且 $p \nmid a$（即 $\text{hcf}(a, p) = 1$）。则：
            $$a^{p-1} \equiv 1 \pmod{p}.$$</li>
            <li><strong>推论 6.31（普适形式）：</strong> 对任意素数 $p$ 及<strong>任意</strong>整数 $a \in \mathbb{Z}$（包含 $p \mid a$ 的情形），均有：
            $$a^p \equiv a \pmod{p}.$$</li>
            <li><strong>定理 6.32（双素数乘积模定理 —— RSA 数学核心）：</strong> 设 $p \neq q$ 为两个不同的素数。则对任意整数 $a \in \mathbb{Z}$ 及任意非负整数 $k \ge 0$：
            $$a^{k(p-1)(q-1) + 1} \equiv a \pmod{pq}.$$</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 6.30 (Bookwork Proof — Tested in 2021–22 Exam Q3a):</strong></p>
          <ol>
            <li>Consider the $p-1$ multiples $a, 2a, 3a, \dots, (p-1)a$ reduced modulo $p$.</li>
            <li>For each $i \in \{1, \dots, p-1\}$, since $p$ is prime, $p \nmid i$ and $p \nmid a$, so $p \nmid ia$ by Euclid's Lemma. Thus each remainder $(ia \bmod p)$ lies in $\{1, 2, \dots, p-1\}$.</li>
            <li>Moreover, if $ia \equiv ja \pmod p$ for $1 \le i, j \le p-1$, then since $\text{hcf}(a, p) = 1$, Corollary 6.16 (Cancellation Law) gives $i \equiv j \pmod p$, hence $i = j$.</li>
            <li>Therefore, the remainders of $a, 2a, \dots, (p-1)a$ modulo $p$ are a rearrangement (permutation) of $1, 2, \dots, p-1$. Multiplying all $p-1$ elements together modulo $p$:
            $$a \cdot (2a) \cdots ((p-1)a) \equiv 1 \cdot 2 \cdots (p-1) \pmod p \implies a^{p-1} (p-1)! \equiv (p-1)! \pmod p.$$</li>
            <li>Since $p$ is prime, $\text{hcf}(i, p) = 1$ for all $1 \le i \le p-1$, so $\text{hcf}((p-1)!, p) = 1$ by Lemma 6.18(b). Cancelling $(p-1)!$ by Corollary 6.16 yields $a^{p-1} \equiv 1 \pmod p$. $\square$</li>
          </ol>
          <p><strong>Proof of Theorem 6.32:</strong> Modulo $p$: if $p \mid a$, then $a^{k(p-1)(q-1)+1} \equiv 0 \equiv a \pmod p$; if $p \nmid a$, then by FLT $a^{p-1} \equiv 1 \pmod p$, so $a^{k(p-1)(q-1)+1} = (a^{p-1})^{k(q-1)} \cdot a \equiv 1^{k(q-1)} \cdot a = a \pmod p$. Thus $p \mid (a^{k(p-1)(q-1)+1} - a)$. By symmetry, $q \mid (a^{k(p-1)(q-1)+1} - a)$. Since $\text{hcf}(p, q) = 1$, Lemma 6.18(a) implies $pq \mid (a^{k(p-1)(q-1)+1} - a)$. $\square$</p>`,
          proofZh: String.raw`<p><strong>定理 6.30（费马小定理）的完整证明（2021–22 真题 Q3a 必背满分模板）：</strong></p>
          <ol>
            <li>考察 $p-1$ 个整数 $a, 2a, 3a, \dots, (p-1)a$ 除以 $p$ 的余数。</li>
            <li>对每个 $i \in \{1, \dots, p-1\}$，因 $p$ 为素数，$p \nmid i$ 且 $p \nmid a$，由欧几里得引理知 $p \nmid ia$，故每个余数 $(ia \bmod p)$ 均属于 $\{1, 2, \dots, p-1\}$（不含 $0$）。</li>
            <li>若对 $1 \le i, j \le p-1$ 有 $ia \equiv ja \pmod p$，因 $\text{hcf}(a, p) = 1$，由模消去律（推论 6.16）得 $i \equiv j \pmod p$，从而 $i = j$（两两互不相同）。</li>
            <li>因此，$a, 2a, \dots, (p-1)a$ 模 $p$ 的余数恰好是 $1, 2, \dots, p-1$ 的一个重新排列（置换）。将这 $p-1$ 个同余式全部相乘：
            $$a \cdot (2a) \cdots ((p-1)a) \equiv 1 \cdot 2 \cdots (p-1) \pmod p \implies a^{p-1} (p-1)! \equiv (p-1)! \pmod p.$$</li>
            <li>因 $p$ 为素数，它与 $1, 2, \dots, p-1$ 均互素，由引理 6.18(b) 知 $\text{hcf}((p-1)!, p) = 1$。由推论 6.16 约去 $(p-1)!$ 即得 $a^{p-1} \equiv 1 \pmod p$。 $\square$</li>
          </ol>
          <p><strong>定理 6.32 的证明：</strong> 先看模 $p$：若 $p \mid a$，则 $a^{k(p-1)(q-1)+1} \equiv 0 \equiv a \pmod p$；若 $p \nmid a$，由费马小定理 $a^{p-1} \equiv 1 \pmod p$ 得 $a^{k(p-1)(q-1)+1} = (a^{p-1})^{k(q-1)} a \equiv 1 \cdot a = a \pmod p$。故恒有 $p \mid (a^{k(p-1)(q-1)+1} - a)$。由对称性同理有 $q \mid (a^{k(p-1)(q-1)+1} - a)$。因不同素数 $\text{hcf}(p, q) = 1$，由引理 6.18(a) 立得 $pq \mid (a^{k(p-1)(q-1)+1} - a)$。 $\square$</p>`,
          noteEn: String.raw`<strong>Examiner Feedback Highlights (2021–22 Q3 &amp; 2023–24 Q3b):</strong> (1) When proving FLT (<strong>2021–22 Q3(a) [7]</strong>), examiners deduct marks if you skip explaining why $p \nmid ia$ (so $0$ never appears among remainders) OR if you cancel $(p-1)!$ modulo $p$ without explicitly stating $\text{hcf}((p-1)!, p) = 1$! (2) In quadratic residue questions (<strong>2021–22 Q3(b)–(e)</strong>), check whether $Q_p$ is defined as a subset of $\mathbb{Z}_p$ (so $Q_7 = \{[1]_7, [2]_7, [4]_7\}$) or integer representatives $\{1, 2, 4\}$, and prove implications in the requested direction starting from $[a]_p = [x]_p^2$.`,
          noteZh: String.raw`<strong>考官反馈核心提分点（2021–22 Q3 与 2023–24 Q3b）：</strong> ① 默写费马小定理证明（<strong>2021–22 Q3(a) [7]</strong>）时，两处关键理由缺一不可：必须说明为何余数均非零（$p \nmid i, p \nmid a \implies p \nmid ia$），且在两边约去 $(p-1)!$ 时必须写明 $\text{hcf}((p-1)!, p) = 1$！② 做二次剩余新定义题（<strong>2021–22 Q3(b)–(e)</strong>）时，务必看清题目将 $Q_p$ 定义为 $\mathbb{Z}_p$ 的同余类子集（如原卷 $Q_7 = \{[1]_7, [2]_7, [4]_7\}$）还是整数代表元集合，并严格从已知 $[a]_p = [x]_p^2$ 正向推导，切勿对同余式乱开分数次幂。`
        },
        {
          type: "definition",
          labelEn: "Section 6.9 (Optional, Remark 6.33) & Example 6.34 — The RSA Public-Key Cryptosystem",
          labelZh: "第 6.9 节（2026–27 讲义 Remark 6.33 选学不考）与例 6.34 —— RSA 公钥密码体制",
          contentEn: String.raw`<ol>
            <li><strong>Key Generation:</strong>
              <ul>
                <li>Choose two distinct large primes $p$ and $q$. Compute $N = pq$ and $\phi = (p-1)(q-1)$.</li>
                <li>Choose an encryption exponent $e$ coprime to $(p-1)(q-1)$, i.e., $\text{hcf}(e, (p-1)(q-1)) = 1$. Publish the <strong>Public Key $(N, e)$</strong>.</li>
                <li>Use the Extended Euclidean Algorithm to find the unique <strong>Private Decryption Key $d$</strong> satisfying:
                $$e d \equiv 1 \pmod{(p-1)(q-1)}.$$</li>
              </ul>
            </li>
            <li><strong>Encryption:</strong> To send a plaintext integer $m \in \{0, 1, \dots, N-1\}$, compute ciphertext:
            $$c = m^e \bmod N.$$</li>
            <li><strong>Decryption:</strong> Since $ed = k(p-1)(q-1) + 1$ for some $k \ge 0$, Theorem 6.32 guarantees:
            $$c^d \equiv (m^e)^d = m^{ed} = m^{k(p-1)(q-1)+1} \equiv m \pmod N.$$</li>
            <li><strong>Lecture Example 6.34 ($p=29, q=37, e=11$):</strong> Here $N = 29 \times 37 = 1073$ and $(p-1)(q-1) = 28 \times 36 = 1008$. Solving $11d \equiv 1 \pmod{1008}$ via Euclidean algorithm ($1008 = 91 \times 11 + 7$, $11 = 7 + 4$, $7 = 4 + 3$, $4 = 3 + 1 \implies 1 = 275 \times 11 - 3 \times 1008$) gives private key <strong>$d = 275$</strong>.</li>
          </ol>`,
          contentZh: String.raw`<ol>
            <li><strong>密钥生成 (Key Generation)：</strong>
              <ul>
                <li>选取两个不同的保密大素数 $p, q$，计算公开模数 $N = pq$ 以及 $\phi = (p-1)(q-1)$。</li>
                <li>选取与 $(p-1)(q-1)$ 互素的加密指数 $e$，满足 $\text{hcf}(e, (p-1)(q-1)) = 1$。公开<strong>公钥 $(N, e)$</strong>。</li>
                <li>用扩展欧几里得算法求出 $e$ 在模 $(p-1)(q-1)$ 下的乘法逆元作为<strong>解密私钥 $d$</strong>：
                $$e d \equiv 1 \pmod{(p-1)(q-1)}.$$</li>
              </ul>
            </li>
            <li><strong>加密 (Encryption)：</strong> 发送方将明文整数 $m \in \{0, 1, \dots, N-1\}$ 加密为密文：
            $$c = m^e \bmod N.$$</li>
            <li><strong>解密 (Decryption)：</strong> 因 $ed = k(p-1)(q-1) + 1$，由定理 6.32 知接收方计算 $c^d \bmod N$ 即可还原明文 $m$：
            $$c^d \equiv (m^e)^d = m^{ed} = m^{k(p-1)(q-1)+1} \equiv m \pmod N.$$</li>
            <li><strong>讲义例 6.34 详解（$p=29, q=37, e=11$）：</strong> $N = 29 \times 37 = 1073$，且 $(p-1)(q-1) = 28 \times 36 = 1008$。对 $1008$ 与 $11$ 作辗转相除并回代得 $1 = 275 \times 11 - 3 \times 1008$，故解密私钥为 <strong>$d = 275$</strong>。</li>
          </ol>`,
          noteEn: String.raw`<strong>2026–27 Syllabus Status (Remark 6.33, p. 80) &amp; Legacy Exam Feedback (2018–19 Q3, 2024–25 Q2b):</strong> In the 2026–27 Lecture Notes, Section 6.9 is explicitly marked <em>"(Optional)"</em> and <strong>Remark 6.33</strong> states: <em>"This is an optional section for those who may be interested and the content will not be assessed in the exam."</em> However, because Theorem 6.32 (p. 79) IS in Section 6.8 and RSA appeared in legacy papers (<strong>2018–19 Q3</strong>, <strong>2024–25 Q2(b)</strong>), remember the #1 legacy pitfall if practicing past papers: invert $e$ modulo $(p-1)(q-1)$, NEVER modulo $N = pq$!`,
          noteZh: String.raw`<strong>2026–27 考纲说明（讲义第 80 页 Remark 6.33）与往年真题反馈（2018–19 Q3、2024–25 Q2b）：</strong> 在 2026–27 最新版讲义中，第 6.9 节标题明确标有 <em>(Optional)</em>，且 <strong>Remark 6.33</strong> 原文指出：<em>“本节为供感兴趣同学阅读的选学内容，不在期末考试考察范围内（will not be assessed in the exam）”</em>。但第 6.8 节的<strong>定理 6.32（双素数模定理）仍属核心正文</strong>！若刷往年旧卷（<strong>2018–19 Q3</strong>、<strong>2024–25 Q2(b)</strong>）遇到 RSA 题，切记头号扣分点：求私钥 $d$ 必须对 $\phi = (p-1)(q-1)$ 求逆元，绝不能对 $N = pq$ 求逆元！`
        }
      ]
    }
  ],

  lectureExercises: [
    {
      id: "ch6-ex1",
      sourceEn: "Lecture Notes Page 61 — Lemma 6.7(b) & (c) (Left as Exercise)",
      sourceZh: "讲义第 61 页 —— 引理 6.7(b)(c) 同余乘法与乘方性质证明（留白习题）",
      questionEn: String.raw`<p>Suppose $a \equiv b \pmod n$ and $a' \equiv b' \pmod n$. Prove that:</p>
      <p>(b) $aa' \equiv bb' \pmod n$; &emsp; (c) $a^m \equiv b^m \pmod n$ for all $m \in \mathbb{N}$ by induction.</p>`,
      questionZh: String.raw`<p>设 $a \equiv b \pmod n$ 且 $a' \equiv b' \pmod n$。证明：</p>
      <p>(b) $aa' \equiv bb' \pmod n$； &emsp; (c) 用数学归纳法证明对一切 $m \in \mathbb{N}$ 有 $a^m \equiv b^m \pmod n$。</p>`,
      solutionEn: String.raw`<p><strong>Proof of (b):</strong> Since $a \equiv b \pmod n$ and $a' \equiv b' \pmod n$, there exist integers $k, l \in \mathbb{Z}$ such that $a = b + kn$ and $a' = b' + ln$. Multiplying gives:</p>
      $$aa' = (b + kn)(b' + ln) = bb' + (bl + b'k + kln)n \implies aa' - bb' = (bl + b'k + kln)n.$$
      <p>Since $bl + b'k + kln \in \mathbb{Z}$, $n \mid (aa' - bb')$, so $aa' \equiv bb' \pmod n$.</p>
      <p><strong>Proof of (c):</strong> For $m=1$, $a^1 \equiv b^1 \pmod n$ holds by assumption. Suppose $a^k \equiv b^k \pmod n$ holds for some $k \ge 1$. Applying part (b) to $a^k \equiv b^k \pmod n$ and $a \equiv b \pmod n$ gives $a^{k+1} = a^k \cdot a \equiv b^k \cdot b = b^{k+1} \pmod n$. By PMI, $a^m \equiv b^m \pmod n$ holds for all $m \in \mathbb{N}$. $\square$</p>`,
      solutionZh: String.raw`<p><strong>(b) 的证明：</strong> 由 $a \equiv b \pmod n$ 及 $a' \equiv b' \pmod n$，存在 $k, l \in \mathbb{Z}$ 使得 $a = b + kn$ 且 $a' = b' + ln$。两式相乘展开：</p>
      $$aa' = (b + kn)(b' + ln) = bb' + (bl + b'k + kln)n \implies aa' - bb' = (bl + b'k + kln)n.$$
      <p>因 $bl + b'k + kln \in \mathbb{Z}$，故 $n \mid (aa' - bb')$，即 $aa' \equiv bb' \pmod n$。</p>
      <p><strong>(c) 的证明：</strong> 当 $m=1$ 时 $a^1 \equiv b^1 \pmod n$ 即已知条件。假设当 $m=k$ ($k \ge 1$) 时有 $a^k \equiv b^k \pmod n$，结合 $a \equiv b \pmod n$ 并应用 (b) 的乘法结论得 $a^{k+1} = a^k \cdot a \equiv b^k \cdot b = b^{k+1} \pmod n$。由数学归纳法原理，对一切 $m \in \mathbb{N}$ 成立。 $\square$</p>`,
      keyPointEn: String.raw`Alternative 1-line algebraic trick for (b): write $aa' - bb' = a(a' - b') + (a - b)b'$. Since $n \mid (a' - b')$ and $n \mid (a - b)$, Lemma 5.3(a) immediately gives $n \mid (aa' - bb')$!`,
      keyPointZh: String.raw`(b) 的一行添项拆项技巧：利用恒等式 $aa' - bb' = a(a' - b') + (a - b)b'$。因 $n \mid (a' - b')$ 且 $n \mid (a - b)$，由引理 5.3(a)（整除的线性组合性质）立得 $n \mid (aa' - bb')$！`
    },
    {
      id: "ch6-ex2",
      sourceEn: "Lecture Notes Pages 65–66 — Lemma 6.14(a) & (b) (Left as Exercise)",
      sourceZh: "讲义第 65–66 页 —— 引理 6.14(a)(b) 一般线性同余方程化简定理证明（留白习题）",
      questionEn: String.raw`<p>Let $a, b, n \in \mathbb{Z}$ with $n \ge 1$, and let $h = \text{hcf}(a, n)$. Prove that:</p>
      <p>(a) If $h \nmid b$, then $ax \equiv b \pmod n$ has no solutions.</p>
      <p>(b) If $h \mid b$, set $a' = a/h, b' = b/h, n' = n/h$. Prove that $\text{hcf}(a', n') = 1$ and $ax \equiv b \pmod n \iff a'x \equiv b' \pmod{n'}$.</p>`,
      questionZh: String.raw`<p>设 $a, b, n \in \mathbb{Z}$ ($n \ge 1$)，记 $h = \text{hcf}(a, n)$。证明：</p>
      <p>(a) 若 $h \nmid b$，则同余方程 $ax \equiv b \pmod n$ 无解。</p>
      <p>(b) 若 $h \mid b$，令 $a' = a/h, b' = b/h, n' = n/h$。证明 $\text{hcf}(a', n') = 1$ 且 $ax \equiv b \pmod n \iff a'x \equiv b' \pmod{n'}$。</p>`,
      solutionEn: String.raw`<p><strong>Proof of (a):</strong> Suppose for contradiction that $x \in \mathbb{Z}$ satisfies $ax \equiv b \pmod n$. Then $ax - b = kn \implies b = ax - kn$ for some $k \in \mathbb{Z}$. Since $h = \text{hcf}(a, n)$, we have $h \mid a$ and $h \mid n$, so $h \mid (ax - kn) = b$ by Lemma 5.3(a), contradicting $h \nmid b$.</p>
      <p><strong>Proof of (b):</strong> As in the proof of Lemma 5.19 (p. 51), by Bézout's Lemma (Theorem 5.15) there exist $u, v \in \mathbb{Z}$ with $ua + vn = h$; dividing by $h \ge 1$ gives $u a' + v n' = 1$, so any common divisor of $a'$ and $n'$ divides $1$, hence $\text{hcf}(a', n') = 1$. Moreover, since $h \ge 1 \neq 0$:</p>
      $$ax \equiv b \pmod n \iff \exists k \in \mathbb{Z}: ax - b = kn \iff \exists k \in \mathbb{Z}: h a' x - h b' = k h n' \iff \exists k \in \mathbb{Z}: a'x - b' = kn' \iff a'x \equiv b' \pmod{n'}. \; \square$$`,
      solutionZh: String.raw`<p><strong>(a) 的证明：</strong> 反证法：若存在 $x \in \mathbb{Z}$ 满足 $ax \equiv b \pmod n$，则存在 $k \in \mathbb{Z}$ 使得 $b = ax - kn$。因 $h = \text{hcf}(a, n)$，有 $h \mid a$ 且 $h \mid n$，由引理 5.3(a) 知 $h \mid (ax - kn) = b$，与 $h \nmid b$ 矛盾！</p>
      <p><strong>(b) 的证明：</strong> 仿照第五章引理 5.19 的证明（第 51 页）：由裴蜀引理（定理 5.15）存在 $u, v \in \mathbb{Z}$ 使 $ua + vn = h$；两边同除以 $h \ge 1$ 得 $u a' + v n' = 1$，故 $a'$ 与 $n'$ 的公因数必整除 $1$，即 $\text{hcf}(a', n') = 1$。又因 $h \ge 1 \neq 0$：</p>
      $$ax \equiv b \pmod n \iff \exists k \in \mathbb{Z}: ax - b = kn \iff \exists k \in \mathbb{Z}: h a' x - h b' = k h n' \iff \exists k \in \mathbb{Z}: a'x - b' = kn' \iff a'x \equiv b' \pmod{n'}. \; \square$$`,
      keyPointEn: String.raw`Remember: when lifting $x \equiv x_0 \pmod{n'}$ back to modulo $n = h n'$, write $x = x_0 + t n'$ for $t = 0, 1, \dots, h-1$ to get all $h$ distinct solutions modulo $n$.`,
      keyPointZh: String.raw`切记：求出模 $n'$ 的唯一解 $x_0$ 后，若题目要求模 $n$ 的全部解，需写出 $x \equiv x_0 + t n' \pmod n$（$t = 0, 1, \dots, h-1$），共 $h$ 个解。`
    },
    {
      id: "ch6-ex3",
      sourceEn: "Lecture Notes Pages 68–69 — Example 6.17(b) & Lemma 6.18(b) (Exercises)",
      sourceZh: "讲义第 68–69 页 —— 例 6.17(b) 换序求解与引理 6.18(b) 互素乘积证明（2022–23 真题 Q1a）",
      questionEn: String.raw`<p>(1) Solve $x \equiv 4 \pmod 9$ and $x \equiv 7 \pmod{11}$ starting from the first congruence $x = 4 + 9y$, and verify you get $x \equiv 40 \pmod{99}$.</p>
      <p>(2) Prove Lemma 6.18(b): if $\text{hcf}(a, c) = 1$ and $\text{hcf}(b, c) = 1$, then $\text{hcf}(ab, c) = 1$.</p>`,
      questionZh: String.raw`<p>(1) 从第一个同余式 $x = 4 + 9y$ 出发求解 $x \equiv 4 \pmod 9$ 与 $x \equiv 7 \pmod{11}$，验证所得结果仍为 $x \equiv 40 \pmod{99}$。</p>
      <p>(2) 证明引理 6.18(b)：若 $\text{hcf}(a, c) = 1$ 且 $\text{hcf}(b, c) = 1$，则 $\text{hcf}(ab, c) = 1$。</p>`,
      solutionEn: String.raw`<p><strong>(1) Solution starting from $x = 4 + 9y$:</strong> Substitute $x = 4 + 9y$ into $x \equiv 7 \pmod{11}$:</p>
      $$4 + 9y \equiv 7 \pmod{11} \implies 9y \equiv 3 \pmod{11}.$$
      <p>Since $\text{hcf}(3, 11) = 1$, divide by $3$ to get $3y \equiv 1 \pmod{11}$. Multiplying by $4$ (since $4 \times 3 = 12 \equiv 1 \pmod{11}$) gives $y \equiv 4 \pmod{11}$, so $y = 4 + 11z$. Substituting back gives $x = 4 + 9(4 + 11z) = 40 + 99z \implies x \equiv 40 \pmod{99}$.</p>
      <p><strong>(2) Proof of Lemma 6.18(b):</strong> By Bézout's Lemma, since $\text{hcf}(a,c)=1$ and $\text{hcf}(b,c)=1$, there exist $x_1, y_1, x_2, y_2 \in \mathbb{Z}$ with $x_1 a + y_1 c = 1$ and $x_2 b + y_2 c = 1$. Multiplying them gives $(x_1 x_2)(ab) + (x_1 a y_2 + y_1 x_2 b + y_1 y_2 c)c = 1$, so any common divisor of $ab$ and $c$ divides $1$. Hence $\text{hcf}(ab, c) = 1$. $\square$</p>`,
      solutionZh: String.raw`<p><strong>(1) 从 $x = 4 + 9y$ 出发求解：</strong> 代入 $x \equiv 7 \pmod{11}$ 得 $4 + 9y \equiv 7 \pmod{11} \implies 9y \equiv 3 \pmod{11}$。因 $\text{hcf}(3,11)=1$，两边约去 $3$ 得 $3y \equiv 1 \pmod{11}$，再乘以 $4$（因 $4 \times 3 = 12 \equiv 1 \pmod{11}$）得 $y \equiv 4 \pmod{11}$，故 $y = 4 + 11z$。代回得 $x = 4 + 9(4 + 11z) = 40 + 99z$，即 $x \equiv 40 \pmod{99}$。</p>
      <p><strong>(2) 引理 6.18(b) 的证明：</strong> 由裴蜀引理，存在整数 $x_1, y_1, x_2, y_2 \in \mathbb{Z}$ 使得 $x_1 a + y_1 c = 1$ 且 $x_2 b + y_2 c = 1$。两式相乘得 $(x_1 x_2)(ab) + (x_1 a y_2 + y_1 x_2 b + y_1 y_2 c)c = 1$。由引理 5.3(a) 知 $ab$ 与 $c$ 的任意公因数必整除 $1$，故 $\text{hcf}(ab, c) = 1$。 $\square$</p>`,
      keyPointEn: String.raw`Lemma 6.18(b) was asked verbatim as Question 1(a) in the 2022–23 J1AC Final Exam! Always keep the Bézout product trick $(x_1 a + y_1 c)(x_2 b + y_2 c) = 1$ at your fingertips.`,
      keyPointZh: String.raw`引理 6.18(b) 在 2022–23 学年期末真题第 1(a) 题中被原题考察！把两个裴蜀等式 $(x_1 a + y_1 c)(x_2 b + y_2 c) = 1$ 相乘是数论证明的黄金技巧。`
    },
    {
      id: "ch6-ex4",
      sourceEn: "Lecture Notes Page 76 — Proposition 6.27 Multiplication Well-Definedness (Exercise)",
      sourceZh: "讲义第 76 页 —— 命题 6.27 剩余类环 Z_n 乘法良定义性证明（留白习题）",
      questionEn: String.raw`<p>Prove that multiplication of congruence classes in $\mathbb{Z}_n$ given by $[x_0]_n \cdot [y_0]_n = [x_0 y_0]_n$ is well-defined: that is, if $[x_0]_n = [x_0']_n$ and $[y_0]_n = [y_0']_n$, then $[x_0 y_0]_n = [x_0' y_0']_n$.</p>`,
      questionZh: String.raw`<p>证明 $\mathbb{Z}_n$ 上同余类的乘法 $[x_0]_n \cdot [y_0]_n = [x_0 y_0]_n$ 是良定义的：即若 $[x_0]_n = [x_0']_n$ 且 $[y_0]_n = [y_0']_n$，证明 $[x_0 y_0]_n = [x_0' y_0']_n$。</p>`,
      solutionEn: String.raw`<p><strong>Proof:</strong> Suppose $[x_0]_n = [x_0']_n$ and $[y_0]_n = [y_0']_n$. By Lemma 6.24(a), equality of congruence classes is equivalent to congruence modulo $n$:</p>
      $$x_0 \equiv x_0' \pmod n \quad \text{and} \quad y_0 \equiv y_0' \pmod n.$$
      <p>By Lemma 6.7(b), multiplying these two congruences gives $x_0 y_0 \equiv x_0' y_0' \pmod n$. Applying Lemma 6.24(a) again yields $[x_0 y_0]_n = [x_0' y_0']_n$. Thus the product class does not depend on the choice of representatives. $\square$</p>`,
      solutionZh: String.raw`<p><strong>证明：</strong> 设 $[x_0]_n = [x_0']_n$ 且 $[y_0]_n = [y_0']_n$。由引理 6.24(a)，同余类相等当且仅当代表元模 $n$ 同余：</p>
      $$x_0 \equiv x_0' \pmod n \quad \text{且} \quad y_0 \equiv y_0' \pmod n.$$
      <p>由引理 6.7(b)（同余的乘法相容性），将两式相乘得 $x_0 y_0 \equiv x_0' y_0' \pmod n$。再次应用引理 6.24(a) 即得 $[x_0 y_0]_n = [x_0' y_0']_n$。故乘法结果与代表元的选取无关。 $\square$</p>`,
      keyPointEn: String.raw`In contrast, why is "$[x_0]_n^{[y_0]_n} := [x_0^{y_0}]_n$" NOT well-defined on $\mathbb{Z}_n$? For $n=3$, $[2]_3 = [2]_3$ and $[1]_3 = [4]_3$, but $[2^1]_3 = [2]_3 \neq [2^4]_3 = [16]_3 = [1]_3$! Exponents modulo $p$ live modulo $p-1$ (by FLT), not modulo $p$.`,
      keyPointZh: String.raw`思考延伸：为什么在 $\mathbb{Z}_n$ 上不能定义幂运算“$[x_0]_n^{[y_0]_n} := [x_0^{y_0}]_n$”？因为在模 $3$ 下，$[1]_3 = [4]_3$，但 $[2^1]_3 = [2]_3 \neq [2^4]_3 = [16]_3 = [1]_3$！由费马小定理，指数的周期是 $p-1$ 而不是 $p$。`
    }
  ],

  examPatterns: [
    {
      titleEn: "Pattern 1: Fast Modular Powers & Fermat's Little Theorem (100% Exam Frequency)",
      titleZh: "命题规律一：费马小定理降幂与负余数高次幂计算（100% 历年必考送分题）",
      freq: "★★★★★ (100% 必考)",
      descEn: String.raw`<p>Appears in <strong>every single exam</strong>: $5^{2022} \bmod 11$ (2025–26 Q1a), last digit of $97^{2025}$ (2025–26 Q2a), $7^{222} \bmod 11$ (2023–24 Q1d), $x^{86} \equiv 64 \pmod{29}$ (2022–23 Q3b), $14^8 \bmod 9$ (2021–22 Q1a), $5^{204} \bmod 11$ (2017–18 Q2b). <strong>Strategy:</strong> (1) Reduce the base mod $n$ (use $-1, -2$ when close to $n$); (2) If $n=p$ is prime and $p \nmid a$, divide the exponent by $p-1$ via $a^{p-1} \equiv 1 \pmod p$.</p>`,
      descZh: String.raw`<p><strong>历年出现率 100%：</strong> 2025–26 Q1a ($5^{2022} \bmod 11$)、2025–26 Q2a ($97^{2025}$ 的个位数)、2023–24 Q1d ($7^{222} \bmod 11$)、2022–23 Q3b ($x^{86} \equiv 64 \pmod{29}$)、2021–22 Q1a ($14^8 \bmod 9$)、2017–18 Q2b ($5^{204} \bmod 11$)。<strong>满分策略：</strong> ① 先化简底数（接近模数时用负余数 $-1, -2$）；② 若模数 $p$ 为素数且互素，立刻用费马小定理 $a^{p-1} \equiv 1 \pmod p$ 将指数对 $p-1$ 取余！</p>`
    },
    {
      titleEn: "Pattern 2: Linear Congruences & Chinese Remainder Theorem Systems",
      titleZh: "命题规律二：线性同余化简与中国剩余定理 (CRT) 联立方程组",
      freq: "★★★★★ (高频核心大题)",
      descEn: String.raw`<p>Tested in 2025–26 Q2d ($\bmod 3, 4, 5$), 2023–24 Q1b ($7x \equiv 1 \pmod{26}$), 2022–23 Q1b ($6x \equiv 12 \pmod{18}$ &amp; $3x \equiv 1 \pmod{14}$). <strong>Trap Warning:</strong> Always check if an equation has a common factor $h = \text{hcf}(a, n) > 1$ (like $6x \equiv 12 \pmod{18}$) and divide the equation <strong>and modulus</strong> by $h$ ($x \equiv 2 \pmod 3$) before substituting!</p>`,
      descZh: String.raw`<p><strong>高频大题：</strong> 2025–26 Q2d ($\bmod 3, 4, 5$)、2023–24 Q1b ($7x \equiv 1 \pmod{26}$)、2022–23 Q1b ($6x \equiv 12 \pmod{18}$ 与 $3x \equiv 1 \pmod{14}$)。<strong>避坑指南：</strong> 联立前务必先检查单个方程是否有公因数 $h = \text{hcf}(a, n) > 1$（如 $6x \equiv 12 \pmod{18}$ 必须先连同模数除以 $6$ 化为 $x \equiv 2 \pmod 3$），再从最大模数出发逐次代入！</p>`
    },
    {
      titleEn: "Pattern 3: Composite Divisibility via FLT, Quadratic Residues & Legacy RSA",
      titleZh: "命题规律三：合数整除证明（如 42 | n^7 - n）、二次剩余与旧卷选学 RSA",
      freq: "★★★★☆ (高频压轴证明)",
      descEn: String.raw`<p>Tested in 2023–24 Q3b ($42 \mid n^7 - n$ [6]), 2022–23 Q3b,d ($x^{86} \equiv 64 \pmod{29}$, $2^a + 2 \equiv 0 \pmod{17}$), and 2021–22 Q3 (FLT proof [7] &amp; Quadratic Residues $Q_p \subseteq \mathbb{Z}_p$ [18]). For composite divisibility like $42 \mid (n^7 - n)$ (or Theorem 6.32 mod $pq$), factor $42 = 2 \times 3 \times 7$, prove $n^7 \equiv n$ mod $2, 3,$ and $7$ via FLT, and combine by Lemma 6.18(a). <em>Note:</em> RSA private-key questions (2018–19 Q3, 2024–25 Q2b) belong to Section 6.9, which is marked <strong>Optional / Not Assessed</strong> in the 2026–27 Notes (Remark 6.33, p. 80).</p>`,
      descZh: String.raw`<p><strong>压轴证明常客：</strong> 2023–24 Q3b ($42 \mid n^7 - n$ [6])、2022–23 Q3b,d ($x^{86} \equiv 64 \pmod{29}$ 与指数同余)、2021–22 Q3 (FLT 完整证明 [7] 与二次剩余 $Q_p \subseteq \mathbb{Z}_p$ [18])。证合数整除（如 $42 \mid n^7 - n$ 或定理 6.32 模 $pq$）时，先分解为两两互素素数 $2 \times 3 \times 7$，由费马小定理分别证同余，再由引理 6.18(a) 合并。<em>考纲提示：</em> 往年 RSA 题（2018–19 Q3、2024–25 Q2b）对应讲义第 6.9 节，2026–27 讲义 p.80 Remark 6.33 已标注为<strong>选学且期末不考</strong>。</p>`
    }
  ],
  practiceQuestions: [
    {
      id: "ch6-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2025–26 Exam Q1a & 2023–24 Exam Q1d",
      sourceTagZh: "2025–26 真题 Q1a & 2023–24 真题 Q1d",
      questionEn: String.raw`<p>(a) <strong>(2025–26 Exam Q1a)</strong> Find the remainder when $5^{2022}$ is divided by $11$.</p>
      <p>(b) <strong>(2023–24 Exam Q1d)</strong> Find the remainder when $7^{222}$ is divided by $11$.</p>`,
      questionZh: String.raw`<p>(a) <strong>（2025–26 真题 Q1a）</strong> 求 $5^{2022}$ 除以 $11$ 的余数。</p>
      <p>(b) <strong>（2023–24 真题 Q1d）</strong> 求 $7^{222}$ 除以 $11$ 的余数。</p>`,
      hintEn: String.raw`Since $11$ is prime and $11 \nmid 5, 7$, Fermat's Little Theorem gives $5^{10} \equiv 1 \pmod{11}$ and $7^{10} \equiv 1 \pmod{11}$. Reduce the exponents modulo $10$!`,
      hintZh: String.raw`因 $11$ 是素数且 $11 \nmid 5, 7$，由费马小定理知 $5^{10} \equiv 1 \pmod{11}$ 且 $7^{10} \equiv 1 \pmod{11}$。将指数对 $10$ 取余即可！`,
      answerShortEn: "(a) 3; (b) 5",
      answerShortZh: "(a) 余数为 3；(b) 余数为 5",
      solutionEn: String.raw`<p><strong>(a)</strong> Since $11$ is prime and $\text{hcf}(5, 11) = 1$, Fermat's Little Theorem states that $5^{10} \equiv 1 \pmod{11}$. Writing $2022 = 10 \times 202 + 2$:</p>
      $$5^{2022} = (5^{10})^{202} \cdot 5^2 \equiv 1^{202} \cdot 25 = 25 = 2 \times 11 + 3 \equiv \mathbf{3} \pmod{11}.$$
      <p><strong>(b)</strong> Similarly, $\text{hcf}(7, 11) = 1 \implies 7^{10} \equiv 1 \pmod{11}$. Writing $222 = 10 \times 22 + 2$:</p>
      $$7^{222} = (7^{10})^{22} \cdot 7^2 \equiv 1^{22} \cdot 49 = 49 = 4 \times 11 + 5 \equiv \mathbf{5} \pmod{11}.$$
    <p><strong>Why Fermat's theorem works here:</strong> For a prime $p$ and $p\nmid a$, the remainders of $a,2a,\ldots,(p-1)a$ are non-zero and distinct: $ia\equiv ja\pmod p$ allows cancellation of $a$ and hence gives $i=j$ for $1\le i,j < p$. They therefore reorder $1,\ldots,p-1$. Multiplying gives $(p-1)!a^{p-1}\equiv(p-1)!\pmod p$. Since no factor of $(p-1)!$ is divisible by $p$, this factorial is coprime to $p$ and can be cancelled, proving $a^{p-1}\equiv1\pmod p$. In this example use $p=11$ and $a=5$ or $7$.</p>`,
      solutionZh: String.raw`<p><strong>(a)</strong> 因 $11$ 为素数且 $\text{hcf}(5, 11) = 1$，由费马小定理得 $5^{10} \equiv 1 \pmod{11}$。将指数写为 $2022 = 10 \times 202 + 2$：</p>
      $$5^{2022} = (5^{10})^{202} \cdot 5^2 \equiv 1^{202} \cdot 25 = 25 = 2 \times 11 + 3 \equiv \mathbf{3} \pmod{11}.$$
      <p><strong>(b)</strong> 同理，由 $\text{hcf}(7, 11) = 1$ 得 $7^{10} \equiv 1 \pmod{11}$。因 $222 = 10 \times 22 + 2$：</p>
      $$7^{222} = (7^{10})^{22} \cdot 7^2 \equiv 1^{22} \cdot 49 = 49 = 4 \times 11 + 5 \equiv \mathbf{5} \pmod{11}.$$
    <p><strong>这里为什么能用费马小定理？</strong> 对素数 $p$ 和 $p\nmid a$，$a,2a,\ldots,(p-1)a$ 的余数都非零且互不相同：若 $ia\equiv ja\pmod p$，可约去与 $p$ 互素的 $a$；再由 $1\le i,j < p$ 得 $i=j$。因此这些余数只是 $1,\ldots,p-1$ 的重新排列。全部相乘得到 $(p-1)!a^{p-1}\equiv(p-1)!\pmod p$；而 $(p-1)!$ 的每个因子都不被 $p$ 整除，所以它与 $p$ 互素，可以约去，得到 $a^{p-1}\equiv1\pmod p$。本题对应 $p=11$、$a=5$ 或 $7$。</p>`
    },
    {
      id: "ch6-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2025–26 Exam Q2a & 2021–22 Exam Q1a",
      sourceTagZh: "2025–26 真题 Q2a & 2021–22 真题 Q1a",
      questionEn: String.raw`<p>(a) <strong>(2025–26 Exam Q2a)</strong> Find the last decimal digit of $97^{2025}$.</p>
      <p>(b) <strong>(2021–22 Exam Q1a)</strong> Calculate $14^8 \pmod 9$.</p>`,
      questionZh: String.raw`<p>(a) <strong>（2025–26 真题 Q2a）</strong> 求 $97^{2025}$ 的十进制末位（个位）数字。</p>
      <p>(b) <strong>（2021–22 真题 Q1a）</strong> 计算 $14^8 \pmod 9$。</p>`,
      hintEn: String.raw`For (a), the last digit is $97^{2025} \bmod 10$. Note $97 \equiv 7 \pmod{10}$ and $7^2 = 49 \equiv -1 \pmod{10} \implies 7^4 \equiv 1 \pmod{10}$. For (b), $14 \equiv 5 \pmod 9$ and $14^2 \equiv 25 \equiv -2 \pmod 9$.`,
      hintZh: String.raw`对 (a)，十进制个位数字即 $97^{2025} \bmod 10$。注意 $97 \equiv 7 \pmod{10}$ 且 $7^2 = 49 \equiv -1 \pmod{10} \implies 7^4 \equiv 1 \pmod{10}$。对 (b)，$14 \equiv 5 \pmod 9$ 且 $14^2 \equiv 25 \equiv -2 \pmod 9$。`,
      answerShortEn: "(a) Last digit is 7; (b) 7 (mod 9)",
      answerShortZh: "(a) 个位数字为 7；(b) 7 (mod 9)",
      solutionEn: String.raw`<p><strong>(a)</strong> The last decimal digit is $97^{2025} \bmod 10$. First reduce the base: $97 \equiv 7 \pmod{10}$. Observe that $7^2 = 49 \equiv -1 \pmod{10}$, so $7^4 = (7^2)^2 \equiv (-1)^2 = 1 \pmod{10}$. Since $2025 = 4 \times 506 + 1$:</p>
      $$97^{2025} \equiv (7^4)^{506} \cdot 7^1 \equiv 1^{506} \cdot 7 = \mathbf{7} \pmod{10}.$$
      <p><strong>(b)</strong> Reducing modulo $9$: $14 \equiv 5 \pmod 9 \implies 14^2 \equiv 25 = 3 \times 9 - 2 \equiv -2 \pmod 9$. Raising to the 4th power:</p>
      $$14^8 = (14^2)^4 \equiv (-2)^4 = 16 = 9 + 7 \equiv \mathbf{7} \pmod 9.$$`,
      solutionZh: String.raw`<p><strong>(a)</strong> $97^{2025}$ 的十进制个位数字即 $97^{2025} \bmod 10$。先化简底数：$97 \equiv 7 \pmod{10}$。因 $7^2 = 49 \equiv -1 \pmod{10}$，故 $7^4 \equiv 1 \pmod{10}$。将指数写为 $2025 = 4 \times 506 + 1$：</p>
      $$97^{2025} \equiv (7^4)^{506} \cdot 7^1 \equiv 1^{506} \cdot 7 = \mathbf{7} \pmod{10}.$$
      <p><strong>(b)</strong> 模 $9$ 下化简：$14 \equiv 5 \pmod 9 \implies 14^2 \equiv 25 = 3 \times 9 - 2 \equiv -2 \pmod 9$。两边取 $4$ 次方：</p>
      $$14^8 = (14^2)^4 \equiv (-2)^4 = 16 = 9 + 7 \equiv \mathbf{7} \pmod 9.$$`
    },
    {
      id: "ch6-q3",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2017–18 Exam Q2b,c — Order & Powers",
      sourceTagZh: "2017–18 真题 Q2b,c —— 模幂与最小正周期",
      questionEn: String.raw`<p>(a) Calculate $5^{204} \pmod{11}$.</p>
      <p>(b) Find the least positive integer $n \ge 1$ such that $5^n \equiv 1 \pmod{14}$.</p>`,
      questionZh: String.raw`<p>(a) 计算 $5^{204} \pmod{11}$。</p>
      <p>(b) 求最小的正整数 $n \ge 1$，使得 $5^n \equiv 1 \pmod{14}$。</p>`,
      hintEn: String.raw`For (a), use $5^{10} \equiv 1 \pmod{11}$. For (b), compute $5^1, 5^2, 5^3, \dots \pmod{14}$ using negative remainders ($25 \equiv -3 \pmod{14}$).`,
      hintZh: String.raw`对 (a)，用 $5^{10} \equiv 1 \pmod{11}$。对 (b)，利用负余数（$25 \equiv -3 \pmod{14}$）依次计算 $5^1, 5^2, 5^3, \dots \pmod{14}$。`,
      answerShortEn: "(a) 9; (b) n = 6",
      answerShortZh: "(a) 9；(b) 最小正整数 n = 6",
      solutionEn: String.raw`<p><strong>(a)</strong> By FLT, $5^{10} \equiv 1 \pmod{11}$, so $5^{204} = (5^{10})^{20} \cdot 5^4 \equiv (5^2)^2 = 25^2 \equiv 3^2 = \mathbf{9} \pmod{11}$.</p>
      <p><strong>(b)</strong> Compute successive powers of $5$ modulo $14$:</p>
      <ul>
        <li>$5^1 \equiv 5 \pmod{14}$</li>
        <li>$5^2 = 25 = 2 \times 14 - 3 \equiv 11 \equiv -3 \pmod{14}$</li>
        <li>$5^3 \equiv 5 \times (-3) = -15 \equiv 13 \equiv -1 \pmod{14}$</li>
        <li>$5^4 \equiv -5 \equiv 9 \pmod{14}$, &emsp; $5^5 \equiv 3 \pmod{14}$, &emsp; $5^6 = (5^3)^2 \equiv (-1)^2 = \mathbf{1} \pmod{14}$.</li>
      </ul>
      <p>Thus the least positive integer $n$ is <strong>$n = 6$</strong>.</p>
    <p><strong>Check the modulus and the word “least”:</strong> Fermat's Little Theorem applies in (a) because $11$ is prime and $11\nmid5$. It cannot be used with $p=14$ in (b): $14$ is composite. Moreover, finding $5^6\equiv1\pmod{14}$ proves only that $6$ works. Minimality follows from the complete list $5,11,13,9,3$ for exponents $1,\ldots,5$, none of which equals $1$ modulo $14$.</p>`,
      solutionZh: String.raw`<p><strong>(a)</strong> 由费马小定理 $5^{10} \equiv 1 \pmod{11}$，得 $5^{204} = (5^{10})^{20} \cdot 5^4 \equiv 25^2 \equiv 3^2 = \mathbf{9} \pmod{11}$。</p>
      <p><strong>(b)</strong> 依次计算 $5$ 的各次幂模 $14$ 的余数：</p>
      <ul>
        <li>$5^1 \equiv 5 \pmod{14}$</li>
        <li>$5^2 = 25 = 2 \times 14 - 3 \equiv 11 \equiv -3 \pmod{14}$</li>
        <li>$5^3 \equiv 5 \times (-3) = -15 \equiv 13 \equiv -1 \pmod{14}$</li>
        <li>$5^4 \equiv -5 \equiv 9 \pmod{14}$，&emsp; $5^5 \equiv 3 \pmod{14}$，&emsp; $5^6 = (5^3)^2 \equiv (-1)^2 = \mathbf{1} \pmod{14}$。</li>
      </ul>
      <p>故最小正整数为 <strong>$n = 6$</strong>。</p>
    <p><strong>检查模数，也检查“最小”：</strong> (a) 能用费马小定理，是因为 $11$ 为素数且 $11\nmid5$；(b) 的 $14$ 是合数，不能直接把它代入费马小定理。另一方面，找到 $5^6\equiv1\pmod{14}$ 只能说明 $6$ 可行；最小性的理由是指数 $1,\ldots,5$ 的余数已经全部列出，为 $5,11,13,9,3$，其中没有一个是 $1$。</p>`
    },
    {
      id: "ch6-q4",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2023–24 Exam Q1(b) [4] & Lecture Section 6.3",
      sourceTagZh: "2023–24 真题 Q1(b) [4 分] & 线性同余方程求解",
      questionEn: String.raw`<p>(a) <strong>(2023–24 Exam Q1(b) [4])</strong> Solve the linear congruence $7x \equiv 1 \pmod{26}$, and identify which elements of $\{14, 41, 40, 15\}$ are solutions.</p>
      <p>(b) Find all solutions modulo $35$ to the linear congruence $15x \equiv 25 \pmod{35}$.</p>`,
      questionZh: String.raw`<p>(a) <strong>（2023–24 真题 Q1(b) [4 分]）</strong> 求解线性同余方程 $7x \equiv 1 \pmod{26}$，并指出集合 $\{14, 41, 40, 15\}$ 中哪些数是它的解。</p>
      <p>(b) 求线性同余方程 $15x \equiv 25 \pmod{35}$ 在模 $35$ 下的全部解。</p>`,
      hintEn: String.raw`For (a), use Euclidean algorithm on $26$ and $7$ (or note $7 \times 15 = 105 = 4 \times 26 + 1$), and check ALL candidates modulo $26$ (including $>26$!). For (b), divide everything (including modulus $35$) by $h = \text{hcf}(15, 35) = 5$.`,
      hintZh: String.raw`对 (a)，对 $26$ 与 $7$ 用辗转相除法（或注意 $7 \times 15 = 105 = 4 \times 26 + 1$），并检查全部候选数模 $26$ 的余数（别漏掉大于 $26$ 的数！）。对 (b)，先连同模数 $35$ 一起除以 $h = \text{hcf}(15, 35) = 5$。`,
      answerShortEn: "(a) x ≡ 15 (mod 26), so BOTH 15 and 41; (b) x ≡ 4, 11, 18, 25, 32 (mod 35)",
      answerShortZh: "(a) x ≡ 15 (mod 26)，故 15 与 41 均是解；(b) x ≡ 4, 11, 18, 25, 32 (mod 35)",
      solutionEn: String.raw`<p><strong>(a)</strong> Since $\text{hcf}(7, 26) = 1$, run the Euclidean algorithm: $26 = 3 \times 7 + 5$, $7 = 1 \times 5 + 2$, $5 = 2 \times 2 + 1$. Back-substituting gives $1 = 3(26) - 11(7)$, so $(-11) \cdot 7 \equiv 1 \pmod{26} \implies x \equiv -11 \equiv \mathbf{15} \pmod{26}$. Among $\{14, 41, 40, 15\}$, <strong>both $15$ and $41 = 15 + 26$</strong> satisfy $x \equiv 15 \pmod{26}$ (Examiner Feedback: many candidates missed $41$ because they stopped after finding $15$!).</p>
      <p><strong>(b)</strong> Here $h=\text{hcf}(15,35)=5$. Since $5\mid25$, Lemma 6.14 gives $15x\equiv25\pmod{35}\iff3x\equiv5\pmod7.$ The inverse of $3$ modulo $7$ is $5$, since $3\cdot5=15\equiv1\pmod7$. Thus $x\equiv25\equiv4\pmod7$. Writing $x=4+7t$ and taking $t=0,1,2,3,4$ gives all five distinct classes modulo $35$: $\mathbf{4,11,18,25,32}$. Increasing $t$ by $5$ adds $35$ and repeats a class.</p>
    <p><strong>Do not divide only the coefficient:</strong> Dividing $15x\equiv25\pmod{35}$ by $5$ changes the modulus to $7$, not $35$. First checking $h\mid b$ is essential too: the nearby equation $15x\equiv26\pmod{35}$ has no solutions because $5\nmid26$.</p>`,
      solutionZh: String.raw`<p><strong>(a)</strong> 因 $\text{hcf}(7, 26) = 1$，由辗转相除法：$26 = 3 \times 7 + 5$，$7 = 1 \times 5 + 2$，$5 = 2 \times 2 + 1$。回代得 $1 = 3(26) - 11(7)$，故 $x \equiv -11 \equiv \mathbf{15} \pmod{26}$。在原卷多选集合 $\{14, 41, 40, 15\}$ 中，<strong>$15$ 与 $41 = 15 + 26$ 都是解</strong>！（考官反馈特别指出：不少考生算出 $15$ 后忘了检查大于 $26$ 的同余数 $41$ 而痛失分数。）</p>
      <p><strong>(b)</strong> 先算 $h=\text{hcf}(15,35)=5$。因为 $5\mid25$，由引理 6.14，$15x\equiv25\pmod{35}\iff3x\equiv5\pmod7.$ 由于 $3\cdot5=15\equiv1\pmod7$，$3$ 模 $7$ 的逆元为 $5$；两边乘以 $5$ 得 $x\equiv25\equiv4\pmod7$。写成 $x=4+7t$ 后，取 $t=0,1,2,3,4$，得到模 $35$ 下全部五个不同的解类 $\mathbf{4,11,18,25,32}$。$t$ 每增加 $5$，$x$ 增加 $35$，便回到同一个解类。</p>
    <p><strong>不能只除系数、不改模数：</strong> $15x\equiv25\pmod{35}$ 整体除以 $5$ 后，模数也必须变成 $7$，不能保留 $35$。而且一定要先检查 $h\mid b$：只把右侧改成 $26$，方程 $15x\equiv26\pmod{35}$ 就无解，因为 $5\nmid26$。</p>`
    },
    {
      id: "ch6-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2025–26 Exam Q2d — Chinese Remainder Theorem",
      sourceTagZh: "2025–26 真题 Q2d —— 中国剩余定理三方程联立",
      questionEn: String.raw`<p>(2025–26 Exam Q2d) Solve the system of simultaneous congruences:</p>$$x\equiv1\pmod3,\qquad x\equiv2\pmod4,\qquad x\equiv3\pmod5.$$`,
      questionZh: String.raw`<p>（2025–26 原卷 Q2d）求解联立同余方程组：</p>$$x\equiv1\pmod3,\qquad x\equiv2\pmod4,\qquad x\equiv3\pmod5.$$`,
      hintEn: String.raw`Start with $x=3+5y$. Substitute into the congruence modulo $4$, then modulo $3$.`,
      hintZh: String.raw`从 $x=3+5y$ 开始，先代入模 $4$ 的方程，再代入模 $3$ 的方程。`,
      answerShortEn: "x ≡ 58 (mod 60)",
      answerShortZh: "x ≡ 58 (mod 60)",
      solutionEn: String.raw`<p>Write $x=3+5y$. Modulo $4$, $3+5y\equiv2$ gives $y\equiv3\pmod4$, so $y=3+4z$ and $x=18+20z$. Modulo $3$, $18+20z\equiv1$ gives $2z\equiv1$, hence $z\equiv2\pmod3$. Thus $x=58+60t$ for $t\in\mathbb Z$, or $x\equiv58\pmod{60}$.</p><p>Check: $58\bmod3=1$, $58\bmod4=2$, and $58\bmod5=3$. The moduli are pairwise coprime, so the solution is unique modulo $60$.</p>
    <p><strong>Name the theorem and explain completeness:</strong> By the Chinese Remainder Theorem (Theorem 6.19), the pairwise coprime moduli $3,4,5$ give exactly one solution class modulo $60$. A direct construction is $$x\equiv1\cdot20\cdot2+2\cdot15\cdot3+3\cdot12\cdot3=238\equiv58\pmod{60},$$ because $20\cdot2\equiv1\pmod3$, $15\cdot3\equiv1\pmod4$ and $12\cdot3\equiv1\pmod5$, while each weight is divisible by the other two moduli. The earlier substitutions and the three remainder checks give the same answer. Since $60$ is a multiple of all three moduli, every $58+60t$ works; uniqueness from CRT rules out any other class.</p>`,
      solutionZh: String.raw`<p>设 $x=3+5y$。模 $4$ 有 $3+5y\equiv2$，故 $y\equiv3\pmod4$，写成 $y=3+4z$，得到 $x=18+20z$。再代入模 $3$ 的方程得 $2z\equiv1\pmod3$，故 $z\equiv2\pmod3$。因此通解为 $x=58+60t$（$t\in\mathbb Z$），即 $x\equiv58\pmod{60}$。</p><p>验算：$58\bmod3=1$、$58\bmod4=2$、$58\bmod5=3$；三个模数两两互素，故该解模 $60$ 唯一。</p>
    <p><strong>写出定理名称，并说明为什么是全部解：</strong> 由<strong>中国剩余定理（定理 6.19）</strong>，模数 $3,4,5$ 两两互素，故解在模 $60$ 下唯一。也可直接构造 $$x\equiv1\cdot20\cdot2+2\cdot15\cdot3+3\cdot12\cdot3=238\equiv58\pmod{60},$$ 因为 $20\cdot2\equiv1\pmod3$、$15\cdot3\equiv1\pmod4$、$12\cdot3\equiv1\pmod5$，且每个权重都被另外两个模数整除。这与前面的逐步代入及三次余数验算一致。又因 $60$ 被三个模数整除，每个 $58+60t$ 都是解；定理的唯一性则排除了其他解类。</p>`
    },
    {
      id: "ch6-q6",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2022–23 Exam Q1b — Non-Unit CRT System",
      sourceTagZh: "2022–23 真题 Q1b —— 含公因数化简的同余方程组",
      questionEn: String.raw`<p><strong>(2022–23 Exam Q1b)</strong> Solve the simultaneous congruences:</p>
      $$6x \equiv 12 \pmod{18} \quad \text{and} \quad 3x \equiv 1 \pmod{14}.$$`,
      questionZh: String.raw`<p><strong>（2022–23 真题 Q1b）</strong> 求解联立同余方程组：</p>
      $$6x \equiv 12 \pmod{18} \quad \text{且} \quad 3x \equiv 1 \pmod{14}.$$`,
      hintEn: String.raw`First simplify each congruence: divide $6x \equiv 12 \pmod{18}$ by $h = \text{hcf}(6, 18) = 6$ to get $x \equiv 2 \pmod 3$; multiply $3x \equiv 1 \pmod{14}$ by $5$ to get $x \equiv 5 \pmod{14}$.`,
      hintZh: String.raw`先分别化简：将第一式连同模数 $18$ 除以 $h = \text{hcf}(6, 18) = 6$ 得 $x \equiv 2 \pmod 3$；将第二式两边同乘逆元 $5$ 得 $x \equiv 5 \pmod{14}$。`,
      answerShortEn: "x ≡ 5 (mod 42)",
      answerShortZh: "x ≡ 5 (mod 42)",
      solutionEn: String.raw`<ol>
        <li><strong>Reduce first congruence:</strong> In $6x \equiv 12 \pmod{18}$, $h = \text{hcf}(6, 18) = 6 \mid 12$. Dividing by $6$ (Lemma 6.14b) gives $x \equiv 2 \pmod 3$.</li>
        <li><strong>Reduce second congruence:</strong> In $3x \equiv 1 \pmod{14}$, since $5 \times 3 = 15 \equiv 1 \pmod{14}$, multiplying by $5$ gives $x \equiv 5 \pmod{14}$.</li>
        <li><strong>Combine via CRT:</strong> Write $x = 5 + 14y$. Substituting into $x \equiv 2 \pmod 3$ gives $5 + 14y \equiv 2 \pmod 3 \implies 2y \equiv 0 \pmod 3 \implies y = 3z$. Thus $x = 5 + 42z$, i.e., <strong>$x \equiv 5 \pmod{42}$</strong>.</li>
      </ol>
    <p><strong>Check the original system:</strong> At $x=5$, $6x=30\equiv12\pmod{18}$ and $3x=15\equiv1\pmod{14}$. The reductions were equivalences, so the original system has exactly the same solutions as $x\equiv2\pmod3$, $x\equiv5\pmod{14}$. Theorem 6.19 applies because $\text{hcf}(3,14)=1$, giving the full answer $x=5+42t$ for $t\in\mathbb Z$. The period is $42$, the product of the reduced moduli, rather than the product $18\cdot14$ of the original moduli.</p>`,
      solutionZh: String.raw`<ol>
        <li><strong>化简第一式：</strong> 在 $6x \equiv 12 \pmod{18}$ 中，$h = \text{hcf}(6, 18) = 6 \mid 12$。连同模数除以 $6$（引理 6.14b）得 $x \equiv 2 \pmod 3$。</li>
        <li><strong>化简第二式：</strong> 在 $3x \equiv 1 \pmod{14}$ 中，因 $5 \times 3 = 15 \equiv 1 \pmod{14}$，两边同乘 $5$ 得 $x \equiv 5 \pmod{14}$。</li>
        <li><strong>CRT 联立：</strong> 设 $x = 5 + 14y$，代入 $x \equiv 2 \pmod 3$ 得 $5 + 14y \equiv 2 \pmod 3 \implies 2y \equiv 0 \pmod 3 \implies y = 3z$。故通解为 <strong>$x \equiv 5 \pmod{42}$</strong>。</li>
      </ol>
    <p><strong>回代原方程组验算：</strong> 当 $x=5$ 时，$6x=30\equiv12\pmod{18}$，$3x=15\equiv1\pmod{14}$。前面的约化都是等价变形，所以原方程组与 $x\equiv2\pmod3$、$x\equiv5\pmod{14}$ 的解完全相同。由于 $\text{hcf}(3,14)=1$，定理 6.19 保证全部解为 $x=5+42t$，$t\in\mathbb Z$。周期 $42$ 来自<strong>约化后的模数</strong>，不能直接套用原模数的乘积 $18\cdot14$。</p>`
    },
    {
      id: "ch6-q7",
      type: "calc",
      difficulty: "hard",
      sourceTagEn: "2022–23 Exam Q3b — High-Degree Congruence",
      sourceTagZh: "2022–23 真题 Q3b —— 高次幂同余方程求解",
      questionEn: String.raw`<p><strong>(2022–23 Exam Q3b)</strong> Find all solutions to the congruence equation $x^{86} \equiv 64 \pmod{29}$.</p>`,
      questionZh: String.raw`<p><strong>（2022–23 真题 Q3b）</strong> 求同余方程 $x^{86} \equiv 64 \pmod{29}$ 的全部解。</p>`,
      hintEn: String.raw`Since $29$ is prime and $x \not\equiv 0 \pmod{29}$, FLT gives $x^{28} \equiv 1 \pmod{29}$. Note $86 = 3 \times 28 + 2$ and $64 = 8^2$!`,
      hintZh: String.raw`因 $29$ 为素数且 $29 \nmid x$，由费马小定理得 $x^{28} \equiv 1 \pmod{29}$。注意 $86 = 3 \times 28 + 2$ 且右端 $64 = 8^2$！`,
      answerShortEn: "x ≡ 8 (mod 29) or x ≡ 21 (mod 29)",
      answerShortZh: "x ≡ 8 (mod 29) 或 x ≡ 21 (mod 29)",
      solutionEn: String.raw`<ol>
        <li>If $29 \mid x$, then $x^{86} \equiv 0 \not\equiv 64 \equiv 6 \pmod{29}$, so $\text{hcf}(x, 29) = 1$.</li>
        <li>By Fermat's Little Theorem, $x^{28} \equiv 1 \pmod{29}$. Since $86 = 3 \times 28 + 2$, we have $x^{86} = (x^{28})^3 x^2 \equiv x^2 \pmod{29}$.</li>
        <li>Thus the equation reduces to $x^2 \equiv 64 = 8^2 \pmod{29} \iff 29 \mid (x - 8)(x + 8)$.</li>
        <li>Since $29$ is prime, Euclid's Lemma gives $x \equiv 8 \pmod{29}$ or $x \equiv -8 \equiv \mathbf{21} \pmod{29}$.</li>
      </ol>
    <p><strong>Check both directions:</strong> Conversely, if $x\equiv8$ or $21\equiv-8\pmod{29}$, then $29\nmid x$ and $x^{86}\equiv x^2\equiv64\pmod{29}$, so both classes really are solutions. Every integer has a unique remainder modulo $29$, and the prime-factor argument has restricted that remainder to $8$ or $21$; hence the complete answer is $x=8+29t$ or $x=21+29t$, $t\in\mathbb Z$. The step from $(x-8)(x+8)\equiv0$ to one zero factor uses the primality of $29$, not a general rule for composite moduli.</p>`,
      solutionZh: String.raw`<ol>
        <li>若 $29 \mid x$，则 $x^{86} \equiv 0 \not\equiv 64 \pmod{29}$，无解，故 $\text{hcf}(x, 29) = 1$。</li>
        <li>由费马小定理知 $x^{28} \equiv 1 \pmod{29}$。因 $86 = 3 \times 28 + 2$，有 $x^{86} = (x^{28})^3 x^2 \equiv x^2 \pmod{29}$。</li>
        <li>原方程化为 $x^2 \equiv 64 = 8^2 \pmod{29} \iff 29 \mid (x - 8)(x + 8)$。</li>
        <li>因 $29$ 为素数，由欧几里得引理得 <strong>$x \equiv 8 \pmod{29}$ 或 $x \equiv -8 \equiv 21 \pmod{29}$</strong>。</li>
      </ol>
    <p><strong>把反向检验也写完整：</strong> 反过来，若 $x\equiv8$ 或 $21\equiv-8\pmod{29}$，则 $29\nmid x$，并且 $x^{86}\equiv x^2\equiv64\pmod{29}$，所以两类数确实都是解。每个整数模 $29$ 有唯一余数，而素因子论证已把余数限制为 $8$ 或 $21$，故全部整数解是 $x=8+29t$ 或 $x=21+29t$，$t\in\mathbb Z$。由乘积同余于 $0$ 推出某个因子同余于 $0$，关键依赖 $29$ 为素数，不能照搬到任意合数模数！</p>`
    },
    {
      id: "ch6-q8",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "2023–24 Exam Q3b — Composite Divisibility via FLT",
      sourceTagZh: "2023–24 真题 Q3b —— 费马小定理证合数整除 42 | n^7 - n",
      questionEn: String.raw`<p><strong>(2023–24 Exam Q3b)</strong> Prove that $42 \mid (n^7 - n)$ for every integer $n \in \mathbb{Z}$.</p>`,
      questionZh: String.raw`<p><strong>（2023–24 真题 Q3b）</strong> 证明：对任意整数 $n \in \mathbb{Z}$，均有 $42 \mid (n^7 - n)$。</p>`,
      hintEn: String.raw`Factor $42 = 2 \times 3 \times 7$. Use Corollary 6.31 ($n^p \equiv n \pmod p$) to show $n^7 \equiv n$ modulo $7$, modulo $3$, and modulo $2$, then combine via Lemma 6.18(a).`,
      hintZh: String.raw`将 $42$ 分解为 $2 \times 3 \times 7$。用费马小定理推论 6.31（$n^p \equiv n \pmod p$）分别证模 $7, 3, 2$ 下 $n^7 \equiv n$，再用引理 6.18(a) 合并。`,
      answerShortEn: "Show 2 | (n^7-n), 3 | (n^7-n), 7 | (n^7-n) by FLT, then combine since 2,3,7 are pairwise coprime.",
      answerShortZh: "由费马小定理分别证 2, 3, 7 整除 n^7 - n，再由两两互素合并得 42 | (n^7 - n)。",
      solutionEn: String.raw`<p><strong>Proof:</strong> Note the prime factorization $42 = 2 \times 3 \times 7$, where $2, 3, 7$ are pairwise coprime primes. Let $n \in \mathbb{Z}$:</p>
      <ul>
        <li><strong>Modulo $7$:</strong> By Corollary 6.31 (FLT), $n^7 \equiv n \pmod 7$, so $7 \mid (n^7 - n)$.</li>
        <li><strong>Modulo $3$:</strong> By Corollary 6.31, $n^3 \equiv n \pmod 3$. Thus $n^7 = (n^3)^2 \cdot n \equiv n^2 \cdot n = n^3 \equiv n \pmod 3$, so $3 \mid (n^7 - n)$.</li>
        <li><strong>Modulo $2$:</strong> By Corollary 6.31, $n^2 \equiv n \pmod 2$, which implies $n^7 \equiv n \pmod 2$, so $2 \mid (n^7 - n)$.</li>
      </ul>
      <p>Since $2, 3,$ and $7$ are pairwise coprime, repeated application of Lemma 6.18(a) yields $2 \times 3 \times 7 = 42 \mid (n^7 - n)$. $\square$</p>`,
      solutionZh: String.raw`<p><strong>证明：</strong> 将 $42$ 分解为两两互素的素数乘积 $42 = 2 \times 3 \times 7$。对任意整数 $n \in \mathbb{Z}$：</p>
      <ul>
        <li><strong>模 $7$：</strong> 由费马小定理推论 6.31，直接有 $n^7 \equiv n \pmod 7$，即 $7 \mid (n^7 - n)$。</li>
        <li><strong>模 $3$：</strong> 由推论 6.31 知 $n^3 \equiv n \pmod 3$。于是 $n^7 = (n^3)^2 \cdot n \equiv n^2 \cdot n = n^3 \equiv n \pmod 3$，即 $3 \mid (n^7 - n)$。</li>
        <li><strong>模 $2$：</strong> 由推论 6.31 知 $n^2 \equiv n \pmod 2$，从而 $n^7 \equiv n \pmod 2$，即 $2 \mid (n^7 - n)$。</li>
      </ul>
      <p>因 $2, 3, 7$ 两两互素，由引理 6.18(a) 立得 $2 \times 3 \times 7 = 42 \mid (n^7 - n)$。 $\square$</p>`
    },
    {
      id: "ch6-q9",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2022–23 Exam Q3d — Exponential Congruence",
      sourceTagZh: "2022–23 真题 Q3d —— 指数同余充要条件证明",
      questionEn: String.raw`<p><strong>(2022–23 Exam Q3d)</strong> Prove that for any positive integer $a \in \mathbb{N}$:</p>
      $$2^a + 2 \equiv 0 \pmod{17} \iff a \equiv 5 \pmod 8.$$`,
      questionZh: String.raw`<p><strong>（2022–23 真题 Q3d）</strong> 证明：对任意正整数 $a \in \mathbb{N}$，</p>
      $$2^a + 2 \equiv 0 \pmod{17} \iff a \equiv 5 \pmod 8.$$`,
      hintEn: String.raw`Cancel $2$ from $2(2^{a-1} + 1) \equiv 0 \pmod{17}$ to get $2^{a-1} \equiv -1 \pmod{17}$, then use the period-$8$ cycle of powers of $2 \pmod{17}$ ($2^4 = 16 \equiv -1$, $2^8 \equiv 1$).`,
      hintZh: String.raw`从 $2(2^{a-1} + 1) \equiv 0 \pmod{17}$ 约去 $2$ 得 $2^{a-1} \equiv -1 \pmod{17}$，再利用 $2$ 的幂次模 $17$ 的周期为 $8$（$2^4 = 16 \equiv -1$，$2^8 \equiv 1$）证明。`,
      answerShortEn: "2^a + 2 ≡ 0 (mod 17) ⇔ 2^(a-1) ≡ -1 (mod 17) ⇔ a - 1 ≡ 4 (mod 8) ⇔ a ≡ 5 (mod 8)",
      answerShortZh: "约去 2 化为 2^(a-1) ≡ -1 (mod 17)，由模 17 下周期为 8 且仅 2^4 ≡ -1 得 a-1 ≡ 4 (mod 8)。",
      solutionEn: String.raw`<p><strong>Proof:</strong> Since $\text{hcf}(2, 17) = 1$, Corollary 6.16 (Cancellation Law) gives:</p>
      $$2^a + 2 \equiv 0 \pmod{17} \iff 2(2^{a-1} + 1) \equiv 0 \pmod{17} \iff 2^{a-1} \equiv -1 \equiv 16 \pmod{17}.$$
      <p>Listing the powers of $2$ modulo $17$:</p>
      $$2^0 \equiv 1,\;\; 2^1 \equiv 2,\;\; 2^2 \equiv 4,\;\; 2^3 \equiv 8,\;\; 2^4 = 16 \equiv -1,\;\; 2^5 \equiv -2,\;\; 2^6 \equiv -4,\;\; 2^7 \equiv -8,\;\; 2^8 \equiv 1 \pmod{17}.$$
      <p>Write $a - 1 = 8q + r$ with $0 \le r < 8$. Then $2^{a-1} = (2^8)^q 2^r \equiv 2^r \pmod{17}$. Among $r \in \{0, 1, \dots, 7\}$, $2^r \equiv -1 \pmod{17}$ holds <strong>if and only if $r = 4$</strong>, i.e., $a - 1 \equiv 4 \pmod 8 \iff a \equiv 5 \pmod 8$. $\square$</p>`,
      solutionZh: String.raw`<p><strong>证明：</strong> 因 $\text{hcf}(2, 17) = 1$，由模消去律（推论 6.16）得：</p>
      $$2^a + 2 \equiv 0 \pmod{17} \iff 2(2^{a-1} + 1) \equiv 0 \pmod{17} \iff 2^{a-1} \equiv -1 \equiv 16 \pmod{17}.$$
      <p>列出 $2$ 的幂次模 $17$ 的循环余数：</p>
      $$2^0 \equiv 1,\;\; 2^1 \equiv 2,\;\; 2^2 \equiv 4,\;\; 2^3 \equiv 8,\;\; 2^4 = 16 \equiv -1,\;\; 2^5 \equiv -2,\;\; 2^6 \equiv -4,\;\; 2^7 \equiv -8,\;\; 2^8 \equiv 1 \pmod{17}.$$
      <p>设 $a - 1 = 8q + r$ ($0 \le r < 8$)，则 $2^{a-1} = (2^8)^q 2^r \equiv 2^r \pmod{17}$。在 $r \in \{0, 1, \dots, 7\}$ 中，唯有当 <strong>$r = 4$</strong> 时 $2^r \equiv -1 \pmod{17}$。故 $a - 1 \equiv 4 \pmod 8 \iff a \equiv 5 \pmod 8$。 $\square$</p>`
    },
    {
      id: "ch6-q10",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2021–22 Exam Q3(c),(d),(e) [7+4+4] — Quadratic Residues & Euler's Criterion",
      sourceTagZh: "2021–22 真题 Q3(c),(d),(e) [7+4+4 分] —— 二次剩余与欧拉判别条件",
      questionEn: String.raw`<p><strong>(2021–22 Exam Q3(c),(d),(e))</strong> For an odd prime $p$, let $Q_p = \{[a]_p \in \mathbb{Z}_p \setminus \{[0]_p\} : \exists [x]_p \in \mathbb{Z}_p \text{ with } [x]_p^2 = [a]_p\}$ be the set of non-zero quadratic residue classes modulo $p$.</p>
      <p>(a) Find $Q_7$ (and verify it is closed under multiplication and inverses). &emsp; (b) Prove that if $[a]_p \in Q_p$, then $a^{(p-1)/2} \equiv 1 \pmod p$. &emsp; (c) Deduce that if $[-1]_p = [p-1]_p \in Q_p$, then $p \equiv 1 \pmod 4$.</p>`,
      questionZh: String.raw`<p><strong>（2021–22 真题 Q3(c),(d),(e)）</strong> 对奇素数 $p$，记 $Q_p = \{[a]_p \in \mathbb{Z}_p \setminus \{[0]_p\} : \exists [x]_p \in \mathbb{Z}_p \text{ 使 } [x]_p^2 = [a]_p\}$ 为 $\mathbb{Z}_p$ 中的非零二次剩余同余类集合。</p>
      <p>(a) 求 $Q_7$（并验证其对乘法与求逆封闭）。 &emsp; (b) 证明：若 $[a]_p \in Q_p$，则 $a^{(p-1)/2} \equiv 1 \pmod p$。 &emsp; (c) 由此导出：若 $[-1]_p = [p-1]_p \in Q_p$（即 $-1$ 是模 $p$ 的二次剩余），则 $p \equiv 1 \pmod 4$。</p>`,
      hintEn: String.raw`For (a), compute $[1]_7^2, [2]_7^2, [3]_7^2$ in $\mathbb{Z}_7$. For (b), raise $a \equiv x^2 \pmod p$ to the power $(p-1)/2$ and apply FLT. For (c), set $a = -1$.`,
      hintZh: String.raw`对 (a)，在 $\mathbb{Z}_7$ 中计算 $[1]_7^2, [2]_7^2, [3]_7^2$。对 (b)，将 $a \equiv x^2 \pmod p$ 两边取 $(p-1)/2$ 次幂并应用费马小定理。对 (c)，令 $a = -1$。`,
      answerShortEn: "(a) Q_7 = {[1]_7, [2]_7, [4]_7} (representatives {1, 2, 4}); (b) (x^2)^((p-1)/2) = x^(p-1) ≡ 1 (mod p); (c) (-1)^((p-1)/2) = 1 ⇒ (p-1)/2 is even",
      answerShortZh: "(a) Q_7 = {[1]_7, [2]_7, [4]_7}（代表元 {1, 2, 4}）；(b) 代入 a ≡ x^2 并由费马小定理得证；(c) 指数 (p-1)/2 必为偶数，故 p ≡ 1 (mod 4)。",
      solutionEn: String.raw`<p><strong>(a)</strong> Squaring non-zero classes in $\mathbb{Z}_7$: $[\pm 1]_7^2 = [1]_7$, $[\pm 2]_7^2 = [4]_7$, $[\pm 3]_7^2 = [9]_7 = [2]_7$. Thus <strong>$Q_7 = \{[1]_7, [2]_7, [4]_7\}$</strong> (with canonical representatives $\{1, 2, 4\}$). Note $[1]_7 \in Q_7$, products of squares are squares ($[2]_7^2=[4]_7, [2]_7[4]_7=[1]_7, [4]_7^2=[2]_7$), and $[2]_7^{-1}=[4]_7 \in Q_7$, so $Q_7$ is a subgroup of $(\mathbb{Z}_7\setminus\{[0]_7\}, \cdot)$.</p>
      <p><strong>(b)</strong> If $[a]_p \in Q_p$, then $[a]_p = [x]_p^2 \neq [0]_p$, so $a \equiv x^2 \pmod p$ for some integer $x$ with $p \nmid x$. Raising to the integer power $(p-1)/2$ and applying FLT gives $a^{(p-1)/2} \equiv (x^2)^{(p-1)/2} = x^{p-1} \equiv 1 \pmod p$.</p>
      <p><strong>(c)</strong> If $[-1]_p = [p-1]_p \in Q_p$, part (b) with $a = -1$ gives $(-1)^{(p-1)/2} \equiv 1 \pmod p$. Since $p \ge 3$ is an odd prime, $-1 \not\equiv 1 \pmod p$ (as $p \nmid 2$), so $(-1)^{(p-1)/2} = +1$, forcing $(p-1)/2$ to be even, i.e., $p \equiv 1 \pmod 4$. $\square$</p>
    <p><strong>Congruence classes vs. representatives &amp; proof direction (2021–22 Q3 Examiner Feedback):</strong> On the original 2021–22 paper, $Q_p$ was defined as a subset of $\mathbb{Z}_p \setminus \{[0]_p\}$, so writing $Q_7 = \{[1]_7, [2]_7, [4]_7\}$ (and noting $[-1]_p = [p-1]_p$) matches the exact type of $Q_p$; if a question defines $Q_p \subseteq \{1, \dots, p-1\}$, write $\{1, 2, 4\}$ and $p-1 \in Q_p$. For $p=7$, checking all non-zero classes $[\pm 1]_7, [\pm 2]_7, [\pm 3]_7$ proves $[3]_7, [5]_7, [6]_7 \notin Q_7$. In (b), start from the witness $a \equiv x^2 \pmod p$ and raise to $(p-1)/2$; taking fractional powers of a congruence or proving the converse loses marks! <em>(Note: Original Q3(b) [3] also asked to prove $a^{(p-1)/2} \equiv \pm 1 \pmod p$ for all $p \nmid a$ via $p \mid (a^{(p-1)/2}-1)(a^{(p-1)/2}+1)$.)</em></p>`,
      solutionZh: String.raw`<p><strong>(a)</strong> 计算 $\mathbb{Z}_7$ 中非零同余类的平方：$[\pm 1]_7^2 = [1]_7$，$[\pm 2]_7^2 = [4]_7$，$[\pm 3]_7^2 = [9]_7 = [2]_7$，故 <strong>$Q_7 = \{[1]_7, [2]_7, [4]_7\}$</strong>（最小正代表元为 $\{1, 2, 4\}$）。其中 $[1]_7 \in Q_7$，两两乘积（含自身平方）仍在 $Q_7$ 中，且 $[2]_7^{-1} = [4]_7 \in Q_7$，故构成 $(\mathbb{Z}_7\setminus\{[0]_7\}, \cdot)$ 的子群。</p>
      <p><strong>(b)</strong> 若 $[a]_p \in Q_p$，则存在 $x \in \mathbb{Z}$ ($p \nmid x$) 使 $a \equiv x^2 \pmod p$。两边同取正整数次幂 $(p-1)/2$ 并由费马小定理得 $a^{(p-1)/2} \equiv (x^2)^{(p-1)/2} = x^{p-1} \equiv 1 \pmod p$。</p>
      <p><strong>(c)</strong> 若 $[-1]_p = [p-1]_p \in Q_p$，取代表元 $a = -1$ 代入 (b) 得 $(-1)^{(p-1)/2} \equiv 1 \pmod p$。因奇素数 $p \ge 3$ 下 $p \nmid 2$，故 $-1 \not\equiv 1 \pmod p$，从而必有 $(-1)^{(p-1)/2} = 1$，即指数 $(p-1)/2$ 为偶数，故 $p \equiv 1 \pmod 4$。 $\square$</p>
    <p><strong>同余类记号与证明方向（2021–22 Q3 考官反馈勘误对齐）：</strong> 2021–22 原卷将 $Q_p$ 定义为 $\mathbb{Z}_p \setminus \{[0]_p\}$ 的子集，因此标准写法为同余类集合 $Q_7 = \{[1]_7, [2]_7, [4]_7\}$ 且 $[-1]_p = [p-1]_p \in Q_p$（若变体题定义为 $\{1,\dots,p-1\}$ 的整数子集，则对应写 $\{1,2,4\}$ 与 $p-1 \in Q_p$）。对 $p=7$，遍历全部非零类 $[\pm 1]_7, [\pm 2]_7, [\pm 3]_7$ 即可严密排除 $[3]_7, [5]_7, [6]_7$。(b) 必须从平方表示 $a \equiv x^2 \pmod p$ 出发再取整数次幂 $(p-1)/2$，直接对同余式开根号或证反方向均不给分！<em>（注：原卷 Q3(b) [3 分] 还考察对任意 $p \nmid a$，利用 $p \mid (a^{(p-1)/2}-1)(a^{(p-1)/2}+1)$ 证明 $a^{(p-1)/2} \equiv \pm 1 \pmod p$。）</em></p>`
    },
    {
      id: "ch6-q11",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2024–25 Exam Q2(b)(i) [6] (of [6+6]) — RSA Private Key (Optional Sec 6.9 in 2026–27)",
      sourceTagZh: "2024–25 真题 Q2(b)(i) [6 分]（原卷 (i)+(ii) 共 12 分）—— RSA 私钥计算（2026–27 讲义 6.9 节选学不考）",
      questionEn: String.raw`<p><strong>(2024–25 Exam Q2(b)(i) [6] — Optional Section 6.9 in 2026–27 Notes, Remark 6.33)</strong> In an RSA cryptosystem with primes $p = 29$, $q = 41$, and public encryption exponent $e = 3$, find the public modulus $N$ and the private decryption key $d$.</p>`,
      questionZh: String.raw`<p><strong>（2024–25 真题 Q2(b)(i) [6 分] —— 对应 2026–27 讲义第 6.9 节选学内容，Remark 6.33 标注不考）</strong> 在 RSA 密码系统中，已知素数 $p = 29, q = 41$，公开加密指数 $e = 3$。求公开模数 $N$ 与解密私钥 $d$。</p>`,
      hintEn: String.raw`Compute $(p-1)(q-1) = 28 \times 40 = 1120$ and solve $3d \equiv 1 \pmod{1120}$ using $1120 = 373 \times 3 + 1$.`,
      hintZh: String.raw`先算 $(p-1)(q-1) = 28 \times 40 = 1120$，再利用 $1120 = 373 \times 3 + 1$ 求解 $3d \equiv 1 \pmod{1120}$。`,
      answerShortEn: "N = 1189, d = 747",
      answerShortZh: "公开模数 N = 1189，解密私钥 d = 747",
      solutionEn: String.raw`<p>First compute $N = pq = 29 \times 41 = \mathbf{1189}$ and $\phi = (p-1)(q-1) = 28 \times 40 = \mathbf{1120}$.</p>
      <p>The private key $d$ satisfies $3d \equiv 1 \pmod{1120}$. By division: $1120 = 373 \times 3 + 1 \implies 1 = 1120 - 373 \times 3$, so $d \equiv -373 \equiv 1120 - 373 = \mathbf{747} \pmod{1120}$.</p>
    <p><strong>Keep the keys and moduli separate:</strong> Since $\text{hcf}(3,1120)=1$, the inverse exists, and $3\cdot747=2241=2\cdot1120+1$ checks it. The public key is $(N,e)=(1189,3)$ and the private decryption exponent is $d=747$. For a small plaintext example $m=42$, $$42^2=1764\equiv575\pmod{1189},\qquad c\equiv42^3\equiv575\cdot42=24150\equiv370\pmod{1189}.$$ Decryption gives $c^{747}\equiv42^{2241}\equiv42\pmod{1189}$ by Theorem 6.32, since $2241=2(29-1)(41-1)+1$. The modulus $1120$ is used to find $d$; encryption and decryption both use $N=1189$.</p>`,
      solutionZh: String.raw`<p>首先计算公开模数 $N = pq = 29 \times 41 = \mathbf{1189}$，以及 $\phi = (p-1)(q-1) = 28 \times 40 = \mathbf{1120}$。</p>
      <p>解密私钥 $d$ 满足 $3d \equiv 1 \pmod{1120}$。由带余除法 $1120 = 373 \times 3 + 1$ 得 $1 = 1120 - 373 \times 3$，故 $d \equiv -373 \equiv 1120 - 373 = \mathbf{747} \pmod{1120}$。</p>
    <p><strong>公钥、私钥与两个模数分清楚：</strong> 因为 $\text{hcf}(3,1120)=1$，逆元存在；验算 $3\cdot747=2241=2\cdot1120+1$ 即可。公钥为 $(N,e)=(1189,3)$，私有解密指数为 $d=747$。沿用这组密钥，取小明文 $m=42$ 演示：$$42^2=1764\equiv575\pmod{1189},\qquad c\equiv42^3\equiv575\cdot42=24150\equiv370\pmod{1189}.$$ 解密时，由 $2241=2(29-1)(41-1)+1$ 和定理 6.32，$c^{747}\equiv42^{2241}\equiv42\pmod{1189}$。记住：求 $d$ 时模 $1120$，加密、解密时都模 $N=1189$，不能混用！</p>`
    },
    {
      id: "ch6-q12",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2022–23 Exam Q1e & Section 6.6 — Cayley Tables & Z_n",
      sourceTagZh: "2022–23 真题 Q1e & 第 6.6 节 —— (Z_5, +) 凯莱表与可逆元",
      questionEn: String.raw`<p>(a) <strong>(2022–23 Exam Q1e)</strong> Write down the Cayley table for $(\mathbb{Z}_5, +)$.</p>
      <p>(b) List all invertible elements (units) and all zero divisors in the ring $(\mathbb{Z}_6, +, \cdot)$.</p>`,
      questionZh: String.raw`<p>(a) <strong>（2022–23 真题 Q1e）</strong> 写出 $(\mathbb{Z}_5, +)$ 的加法凯莱运算表 (Cayley Table)。</p>
      <p>(b) 列出交换环 $(\mathbb{Z}_6, +, \cdot)$ 中的所有可逆元（单位）与所有零因子。</p>`,
      hintEn: String.raw`In $(\mathbb{Z}_5, +)$, row $i$ and column $j$ has entry $[i+j]_5$. In $\mathbb{Z}_6$, $[a]_6$ is a unit iff $\text{hcf}(a, 6) = 1$.`,
      hintZh: String.raw`在 $(\mathbb{Z}_5, +)$ 中，第 $i$ 行第 $j$ 列为 $[(i+j) \bmod 5]_5$。在 $\mathbb{Z}_6$ 中，$[a]_6$ 可逆当且仅当 $\text{hcf}(a, 6) = 1$。`,
      answerShortEn: "(a) 5x5 cyclic addition table; (b) Units: {[1]_6, [5]_6}, Zero divisors: {[2]_6, [3]_6, [4]_6}",
      answerShortZh: "(a) 5×5 循环加法表；(b) 可逆元：{[1]_6, [5]_6}，零因子：{[2]_6, [3]_6, [4]_6}",
      solutionEn: String.raw`<p><strong>(a) Cayley Table for $(\mathbb{Z}_5, +)$:</strong></p>
      $$\begin{array}{c|ccccc} + & [0]_5 & [1]_5 & [2]_5 & [3]_5 & [4]_5 \\ \hline [0]_5 & [0]_5 & [1]_5 & [2]_5 & [3]_5 & [4]_5 \\ [1]_5 & [1]_5 & [2]_5 & [3]_5 & [4]_5 & [0]_5 \\ [2]_5 & [2]_5 & [3]_5 & [4]_5 & [0]_5 & [1]_5 \\ [3]_5 & [3]_5 & [4]_5 & [0]_5 & [1]_5 & [2]_5 \\ [4]_5 & [4]_5 & [0]_5 & [1]_5 & [2]_5 & [3]_5 \end{array}$$
      <p><strong>(b)</strong> In $\mathbb{Z}_6$, the units are $\{[1]_6, [5]_6\}$ (since $\text{hcf}(a,6)=1$ for $a=1,5$), and the zero divisors are $\{[2]_6, [3]_6, [4]_6\}$ since $[2]_6 \cdot [3]_6 = [0]_6$ and $[4]_6 \cdot [3]_6 = [0]_6$.</p>
    <p><strong>Read the operation table as classes:</strong> The entry in row $[a]_5$ and column $[b]_5$ is $[a+b]_5$; for example $[3]_5+[4]_5=[7]_5=[2]_5$. The subscript records the modulus, so the table is not ordinary integer addition. For (b), $[5]_6^2=[1]_6$ confirms its inverse, whereas $[2]_6[3]_6=[4]_6[3]_6=[0]_6$ supplies the required non-zero partners for the zero divisors; $[0]_6$ itself is excluded by the convention that a zero divisor is non-zero.</p>`,
      solutionZh: String.raw`<p><strong>(a) $(\mathbb{Z}_5, +)$ 的凯莱加法表：</strong></p>
      $$\begin{array}{c|ccccc} + & [0]_5 & [1]_5 & [2]_5 & [3]_5 & [4]_5 \\ \hline [0]_5 & [0]_5 & [1]_5 & [2]_5 & [3]_5 & [4]_5 \\ [1]_5 & [1]_5 & [2]_5 & [3]_5 & [4]_5 & [0]_5 \\ [2]_5 & [2]_5 & [3]_5 & [4]_5 & [0]_5 & [1]_5 \\ [3]_5 & [3]_5 & [4]_5 & [0]_5 & [1]_5 & [2]_5 \\ [4]_5 & [4]_5 & [0]_5 & [1]_5 & [2]_5 & [3]_5 \end{array}$$
      <p><strong>(b)</strong> 在 $\mathbb{Z}_6$ 中，与 $6$ 互素的可逆元为 $\{[1]_6, [5]_6\}$（逆元均是自身）；零因子为 $\{[2]_6, [3]_6, [4]_6\}$（因 $[2]_6 \cdot [3]_6 = [0]_6$ 且 $[4]_6 \cdot [3]_6 = [0]_6$）。</p>
    <p><strong>运算表的元素是同余类：</strong> 第 $[a]_5$ 行、第 $[b]_5$ 列填 $[a+b]_5$，例如 $[3]_5+[4]_5=[7]_5=[2]_5$。下标记录模数，不能把这张表读成普通整数加法。(b) 中 $[5]_6^2=[1]_6$ 验证了逆元；$[2]_6[3]_6=[4]_6[3]_6=[0]_6$ 则给出了零因子所需的非零配对元素。这里采用零因子本身非零的约定，故不把 $[0]_6$ 列入其中。</p>`
    },
    {
      id: "ch6-q13",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2020–21 Exam Q1(b), (e), (f) [3+5+5] — Binomial Congruences mod p^2",
      sourceTagZh: "2020–21 真题 Q1(b), (e), (f) [3+5+5 分] —— 二项式系数模 p^2 同余",
      questionEn: String.raw`<p><strong>(2020–21 Exam Q1(b), (e), (f))</strong> Let $p$ be a prime.</p>
      <p>(a) <em>[Q1(b), 3 marks]</em> Prove that $p \mid \binom{p}{k}$ for all $1 \le k \le p-1$.</p>
      <p>(b) <em>[Q1(e),(f), 5+5 marks]</em> Using $\binom{2p}{p} = \sum_{k=0}^p \binom{p}{k}^2$, deduce that $\binom{2p}{p} \equiv 2 \pmod{p^2}$, and find $\binom{37}{18} \bmod 361$.</p>`,
      questionZh: String.raw`<p><strong>（2020–21 真题 Q1(b), (e), (f)）</strong> 设 $p$ 为素数。</p>
      <p>(a) <em>[原卷 Q1(b), 3 分]</em> 证明：对所有 $1 \le k \le p-1$，均有 $p \mid \binom{p}{k}$。</p>
      <p>(b) <em>[原卷 Q1(e),(f), 5+5 分]</em> 利用恒等式 $\binom{2p}{p} = \sum_{k=0}^p \binom{p}{k}^2$ 证明 $\binom{2p}{p} \equiv 2 \pmod{p^2}$，并求 $\binom{37}{18} \bmod 361$。</p>`,
      hintEn: String.raw`For (a), use $k!(p-k)!\binom{p}{k} = p!$ and Euclid's Lemma. For (b), note $p \mid \binom{p}{k} \implies p^2 \mid \binom{p}{k}^2$, and for $p=19$, $\binom{38}{19} = 2\binom{37}{18}$.`,
      hintZh: String.raw`对 (a)，由 $k!(p-k)!\binom{p}{k} = p!$ 及欧几里得引理得证。对 (b)，注意 $p \mid \binom{p}{k} \implies p^2 \mid \binom{p}{k}^2$，且取 $p=19$ ($p^2=361$) 时 $\binom{38}{19} = 2\binom{37}{18}$。`,
      answerShortEn: "(a) Euclid's Lemma on k!(p-k)!C(p,k) = p!; (b) C(37,18) ≡ 1 (mod 361)",
      answerShortZh: "(a) 由欧几里得引理得证；(b) 余数为 1 (mod 361)",
      solutionEn: String.raw`<p><strong>(a)</strong> From $k!(p-k)!\binom{p}{k} = p!$, we have $p \mid k!(p-k)!\binom{p}{k}$. Since $1 \le k \le p-1$, every factor of $k!(p-k)!$ is in $\{1, \dots, p-1\}$ and hence coprime to $p$, so $\text{hcf}(k!(p-k)!, p) = 1$. By Euclid's Lemma, $p \mid \binom{p}{k}$.</p>
      <p><strong>(b)</strong> Since $p \mid \binom{p}{k}$ for $1 \le k \le p-1$, squaring gives $p^2 \mid \binom{p}{k}^2$. Thus:</p>
      $$\binom{2p}{p} = \binom{p}{0}^2 + \binom{p}{p}^2 + \sum_{k=1}^{p-1} \binom{p}{k}^2 \equiv 1 + 1 + 0 = 2 \pmod{p^2}.$$
      <p>Setting $p = 19$ ($p^2 = 361$) gives $\binom{38}{19} \equiv 2 \pmod{361}$. Since $\binom{38}{19} = \frac{38}{19}\binom{37}{18} = 2\binom{37}{18}$ and $\text{hcf}(2, 361) = 1$, cancelling $2$ yields $\binom{37}{18} \equiv \mathbf{1} \pmod{361}$. $\square$</p>
    <p><strong>Two details that carry the argument:</strong> The endpoint coefficients are exactly $\binom p0=\binom pp=1$; they account for the $2$, while every interior squared coefficient vanishes modulo $p^2$. In the last step, cancellation of $2$ preserves the modulus only because $\text{hcf}(2,361)=1$. Without coprimality this would fail: $2\cdot1\equiv2\cdot4\pmod6$, but $1\not\equiv4\pmod6$.</p>`,
      solutionZh: String.raw`<p><strong>(a)</strong> 由 $k!(p-k)!\binom{p}{k} = p!$ 知 $p \mid k!(p-k)!\binom{p}{k}$。因 $1 \le k \le p-1$，$k!(p-k)!$ 的各因子均小于素数 $p$，从而 $\text{hcf}(k!(p-k)!, p) = 1$。由欧几里得引理得 $p \mid \binom{p}{k}$。</p>
      <p><strong>(b)</strong> 对 $1 \le k \le p-1$，由 $p \mid \binom{p}{k}$ 平方得 $p^2 \mid \binom{p}{k}^2$。故：</p>
      $$\binom{2p}{p} = \binom{p}{0}^2 + \binom{p}{p}^2 + \sum_{k=1}^{p-1} \binom{p}{k}^2 \equiv 1 + 1 + 0 = 2 \pmod{p^2}.$$
      <p>取素数 $p = 19$ ($p^2 = 361$)，则 $2\binom{37}{18} = \binom{38}{19} \equiv 2 \pmod{361}$。约去与 $361$ 互素的 $2$ 即得 $\binom{37}{18} \equiv \mathbf{1} \pmod{361}$。 $\square$</p>
    <p><strong>真正支撑结论的两个细节：</strong> 两个端点恰好是 $\binom p0=\binom pp=1$，它们贡献余数 $2$；中间各项的平方才都被 $p^2$ 整除。最后约去 $2$ 后还能保留模数 $361$，依靠的是 $\text{hcf}(2,361)=1$。没有互素条件就会失败：$2\cdot1\equiv2\cdot4\pmod6$，但 $1\not\equiv4\pmod6$。</p>`
    },
    {
      id: "ch6-q14",
      type: "tf",
      difficulty: "medium",
      sourceTagEn: "Exam-Style True/False & Counterexamples on Modular Arithmetic",
      sourceTagZh: "真题风格判断+反例辨析 —— 同余消去、平方同余与费马小定理逆命题",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>. If True, give a brief proof; if False, provide an explicit counterexample:</p>
      <p>(a) For any integers $a, b$ and modulus $n \ge 2$, if $a^2 \equiv b^2 \pmod n$, then $a \equiv b \pmod n$ or $a \equiv -b \pmod n$.</p>
      <p>(b) If $n \ge 2$ is an integer such that $2^{n-1} \equiv 1 \pmod n$, then $n$ must be a prime number.</p>`,
      questionZh: String.raw`<p>判断下列命题的<strong>正误 (True / False)</strong>。若正确请给出证明；若错误请举出明确的反例：</p>
      <p>(a) 对任意整数 $a, b$ 及模数 $n \ge 2$，若 $a^2 \equiv b^2 \pmod n$，则必有 $a \equiv b \pmod n$ 或 $a \equiv -b \pmod n$。</p>
      <p>(b) 若整数 $n \ge 2$ 满足 $2^{n-1} \equiv 1 \pmod n$，则 $n$ 必为素数。</p>`,
      hintEn: String.raw`For (a), try a composite modulus like $n = 8$ ($1^2 \equiv 3^2 \pmod 8$) or $n = 15$ ($1^2 \equiv 4^2 \pmod{15}$)! For (b), think of $n = 341 = 11 \times 31$ (since $2^{10} = 1024 = 3 \times 341 + 1 \equiv 1 \pmod{341}$).`,
      hintZh: String.raw`对 (a)，试试合数模 $n = 8$（$1^2 \equiv 3^2 \pmod 8$）或 $n = 12$（$2^2 \equiv 4^2 \pmod{12}$）！对 (b)，费马小定理的逆命题不成立（伪素数 $n = 341 = 11 \times 31$，因 $2^{10} = 1024 = 3 \times 341 + 1 \equiv 1 \pmod{341}$）。`,
      answerShortEn: "(a) FALSE (e.g. n=8, a=1, b=3); (b) FALSE (e.g. n=341=11×31 is composite with 2^340 ≡ 1 mod 341)",
      answerShortZh: "(a) 错误（反例 n=8, a=1, b=3）；(b) 错误（费马小定理逆命题不成立，反例 n=341=11×31）",
      solutionEn: String.raw`<p><strong>(a) FALSE!</strong> While $a^2 \equiv b^2 \pmod p \implies a \equiv \pm b \pmod p$ is true when $p$ is prime (by Euclid's Lemma on $p \mid (a-b)(a+b)$), it fails for composite moduli! <strong>Counterexample:</strong> Let $n = 8, a = 1, b = 3$. Then $1^2 = 1 \equiv 9 = 3^2 \pmod 8$, yet $1 \not\equiv 3 \pmod 8$ and $1 \not\equiv -3 \equiv 5 \pmod 8$.</p>
      <p><strong>(b) FALSE!</strong> The converse of Fermat's Little Theorem is false. <strong>Counterexample:</strong> Let $n = 341 = 11 \times 31$ (composite). Since $2^{10} = 1024 = 3 \times 341 + 1 \equiv 1 \pmod{341}$, raising to the 34th power gives $2^{340} = (2^{10})^{34} \equiv 1^{34} = 1 \pmod{341}$, yet $341 = 11 \times 31$ is composite!</p>`,
      solutionZh: String.raw`<p><strong>(a) 错误 (FALSE)！</strong> 当模数为素数 $p$ 时，由 $p \mid (a-b)(a+b)$ 及欧几里得引理确实有 $a \equiv \pm b \pmod p$；但当模数 $n$ 为<strong>合数</strong>时不成立！<strong>反例：</strong> 取 $n = 8, a = 1, b = 3$，则 $1^2 = 1 \equiv 9 = 3^2 \pmod 8$，但 $1 \not\equiv 3 \pmod 8$ 且 $1 \not\equiv -3 \equiv 5 \pmod 8$。</p>
      <p><strong>(b) 错误 (FALSE)！</strong> 费马小定理的逆命题不成立！<strong>反例（最小基 2 伪素数）：</strong> 取合数 $n = 341 = 11 \times 31$。因为 $2^{10} = 1024 = 3 \times 341 + 1 \equiv 1 \pmod{341}$，两边取 $34$ 次方得 $2^{340} = (2^{10})^{34} \equiv 1 \pmod{341}$，但 $341 = 11 \times 31$ 是合数！</p>`
    },
    {
      id: "ch6-q15",
      type: "calc",
      difficulty: "hard",
      sourceTagEn: "Lecture Example 6.20b & Wilson's Theorem",
      sourceTagZh: "讲义例 6.20b 大模数 CRT 与威尔逊定理证明",
      questionEn: String.raw`<p>(a) <strong>(Lecture Example 6.20b)</strong> Solve the system $x \equiv 3 \pmod 5$, $x \equiv 4 \pmod 7$, $x \equiv 8 \pmod{11}$.</p>
      <p>(b) <strong>(Wilson's Theorem)</strong> Prove that for any prime $p$, $(p-1)! \equiv -1 \pmod p$.</p>`,
      questionZh: String.raw`<p>(a) <strong>（讲义例 6.20b）</strong> 求解联立同余方程组 $x \equiv 3 \pmod 5$，$x \equiv 4 \pmod 7$，$x \equiv 8 \pmod{11}$。</p>
      <p>(b) <strong>（威尔逊定理）</strong> 证明：对任意素数 $p$，均有 $(p-1)! \equiv -1 \pmod p$。</p>`,
      hintEn: String.raw`For (a), start with $x = 8 + 11y$, plug into $\bmod 7$ ($y \equiv 6 \pmod 7 \implies x = 74 + 77z$), then plug into $\bmod 5$. For (b), pair each $a \in \{2, \dots, p-2\}$ with its multiplicative inverse $a^{-1} \pmod p$.`,
      hintZh: String.raw`对 (a)，从最大模数设 $x = 8 + 11y$，代入模 $7$ 得 $y \equiv 6 \pmod 7 \implies x = 74 + 77z$，再代入模 $5$。对 (b)，将 $\{2, \dots, p-2\}$ 中每个元素与其模 $p$ 乘法逆元两两配对。`,
      answerShortEn: "(a) x ≡ 228 (mod 385); (b) Pair inverses in {2,...,p-2} since only 1 and p-1 are self-inverse mod p.",
      answerShortZh: "(a) x ≡ 228 (mod 385)；(b) 仅 1 与 p-1 自逆，其余两两互逆配对相乘得 1。",
      solutionEn: String.raw`<p><strong>(a)</strong> Write $x = 8 + 11y$. Modulo $7$: $8 + 11y \equiv 4 \pmod 7 \implies 1 + 4y \equiv 4 \pmod 7 \implies 4y \equiv 3 \equiv 24 \pmod 7 \implies y \equiv 6 \pmod 7$. Write $y = 6 + 7z$, so $x = 8 + 11(6 + 7z) = 74 + 77z$. Modulo $5$: $74 + 77z \equiv 3 \pmod 5 \implies 4 + 2z \equiv 3 \pmod 5 \implies 2z \equiv 4 \pmod 5 \implies z \equiv 2 \pmod 5$. Write $z = 2 + 5w$, giving $x = 74 + 77(2 + 5w) = 228 + 385w$, i.e., <strong>$x \equiv 228 \pmod{385}$</strong>.</p>
      <p><strong>(b)</strong> For $p=2$, $1! = 1 \equiv -1 \pmod 2$. For an odd prime $p \ge 3$, an element $a \in \{1, \dots, p-1\}$ is its own inverse iff $a^2 \equiv 1 \pmod p \iff p \mid (a-1)(a+1) \iff a = 1$ or $a = p-1$. Thus the remaining $p-3$ elements $\{2, 3, \dots, p-2\}$ partition into $(p-3)/2$ disjoint pairs $\{a, a^{-1}\}$ with $a \cdot a^{-1} \equiv 1 \pmod p$. Multiplying all elements together gives $(p-1)! \equiv 1 \cdot 1^{(p-3)/2} \cdot (p-1) = p - 1 \equiv -1 \pmod p$. $\square$</p>`,
      solutionZh: String.raw`<p><strong>(a)</strong> 由 $x \equiv 8 \pmod{11}$ 设 $x = 8 + 11y$。代入模 $7$：$8 + 11y \equiv 4 \pmod 7 \implies 4y \equiv 3 \equiv 24 \pmod 7 \implies y \equiv 6 \pmod 7$，设 $y = 6 + 7z$，得 $x = 74 + 77z$。代入模 $5$：$74 + 77z \equiv 3 \pmod 5 \implies 4 + 2z \equiv 3 \pmod 5 \implies 2z \equiv 4 \pmod 5 \implies z \equiv 2 \pmod 5$，设 $z = 2 + 5w$，代回得 $x = 74 + 77(2 + 5w) = 228 + 385w$，即 <strong>$x \equiv 228 \pmod{385}$</strong>。</p>
      <p><strong>(b)</strong> 当 $p=2$ 时 $1! = 1 \equiv -1 \pmod 2$。对奇素数 $p \ge 3$，$a \in \{1, \dots, p-1\}$ 满足自逆条件 $a^2 \equiv 1 \pmod p \iff p \mid (a-1)(a+1) \iff a = 1$ 或 $a = p-1$。故其余 $p-3$ 个元素 $\{2, \dots, p-2\}$ 恰可配成 $(p-3)/2$ 对互异的 $\{a, a^{-1}\}$，每对乘积模 $p$ 为 $1$。因此 $(p-1)! \equiv 1 \cdot 1^{(p-3)/2} \cdot (p-1) = p-1 \equiv -1 \pmod p$。 $\square$</p>`
    },
    {
      id: "q-ch6-feedback-1",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: String.raw`Adapted exercise: Reduce Linear Congruences Before CRT`,
      sourceTagZh: String.raw`改编例题：先约化线性同余，再用中国剩余定理`,
      questionEn: String.raw`<p>Solve $6x\equiv9\pmod{15},\qquad4x\equiv8\pmod{14}.$ Give all integer solutions, the least positive solution, and every solution in $0\le x<210$. Explain why the first congruence would be impossible if its right-hand side were changed to $10$.</p>`,
      questionZh: String.raw`<p>解同余方程组 $6x\equiv9\pmod{15},\qquad4x\equiv8\pmod{14}.$ 写出全部整数解、最小正解，以及 $0\le x<210$ 内的全部解。若把第一式右侧改成 $10$，为什么会无解？</p>`,
      hintEn: String.raw`Divide the first equation and its modulus by $3$, and the second by $2$. Solve the resulting system modulo $5$ and $7$.`,
      hintZh: String.raw`第一式连同模数一起除以 $3$，第二式连同模数一起除以 $2$，再解模 $5$、模 $7$ 的方程组。`,
      answerShortEn: String.raw`$x=9+35t$, $t\in\mathbb Z$; least positive solution $9$; in the range: $9,44,79,114,149,184$. The altered equation fails $3\mid10$.`,
      answerShortZh: String.raw`$x=9+35t$，$t\in\mathbb Z$；最小正解为 $9$；区间内为 $9,44,79,114,149,184$。改后的方程不满足 $3\mid10$。`,
      solutionEn: String.raw`<p><strong>Step 1 (Check and reduce):</strong> Since $\text{hcf}(6,15)=3\mid9$, the first equation is equivalent to $2x\equiv3\pmod5$, hence $x\equiv4\pmod5$ after multiplying by the inverse $3$ of $2$. Similarly $\text{hcf}(4,14)=2\mid8$ gives $2x\equiv4\pmod7$, hence $x\equiv2\pmod7$.</p><p><strong>Step 2 (Apply CRT):</strong> Write $x=2+7y$. Modulo $5$, $2+2y\equiv4$, so $y\equiv1\pmod5$ and $x=9+35t$. Since $5,7$ are coprime, Theorem 6.19 makes this the complete solution class modulo $35$.</p><p><strong>Step 3 (Check the original equations and the range):</strong> At $x=9$, $6x=54\equiv9\pmod{15}$ and $4x=36\equiv8\pmod{14}$. Increasing $x$ by $35$ changes the two left sides by $210$ and $140$, divisible by their respective moduli. Thus all $9+35t$ work. The range $0\le x<210$ gives $t=0,1,2,3,4,5$ and the six values listed above; $t=-1$ is negative, so the least positive solution is $9$.</p><p><strong>Altered right-hand side:</strong> $6x\equiv10\pmod{15}$ would require $3\mid10$ by Lemma 6.14, which is false. No CRT calculation is then needed.</p>`,
      solutionZh: String.raw`<p><strong>第一步（先检查可解性，再约化）：</strong> 因为 $\text{hcf}(6,15)=3\mid9$，第一式等价于 $2x\equiv3\pmod5$；乘以 $2$ 模 $5$ 的逆元 $3$，得到 $x\equiv4\pmod5$。同理，$\text{hcf}(4,14)=2\mid8$，第二式等价于 $2x\equiv4\pmod7$，得到 $x\equiv2\pmod7$。</p><p><strong>第二步（应用中国剩余定理）：</strong> 令 $x=2+7y$，模 $5$ 得 $2+2y\equiv4$，故 $y\equiv1\pmod5$，于是 $x=9+35t$。由于 $5,7$ 互素，定理 6.19 保证这就是模 $35$ 下唯一的解类，已经包含全部解。</p><p><strong>第三步（回代原式，并处理范围）：</strong> 当 $x=9$ 时，$6x=54\equiv9\pmod{15}$、$4x=36\equiv8\pmod{14}$。每把 $x$ 增加 $35$，原两式左侧分别增加 $210$ 与 $140$，均被对应模数整除，所以所有 $9+35t$ 都成立。条件 $0\le x<210$ 对应 $t=0,1,2,3,4,5$，得到列出的六个数；$t=-1$ 已为负数，故最小正解为 $9$。</p><p><strong>右侧改变后的情形：</strong> 若第一式变成 $6x\equiv10\pmod{15}$，引理 6.14 要求 $3\mid10$，这显然不成立，因此直接判无解，不必继续做 CRT！</p>`
    },
    {
      id: "q-ch6-feedback-2",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: String.raw`Adapted exercise: FLT with a Composite Target Modulus`,
      sourceTagZh: String.raw`改编例题：目标模数为合数时如何正确使用费马小定理`,
      questionEn: String.raw`<p>(a) Explain why Fermat's Little Theorem does not imply $5^{20}\equiv1\pmod{21}$, and calculate $5^{20}\pmod{21}$ to check the claim.</p><p>(b) Find the remainder of $5^{2026}$ upon division by $21$ by working modulo $3$ and $7$, then combining the results.</p>`,
      questionZh: String.raw`<p>(a) 说明为什么费马小定理不能推出 $5^{20}\equiv1\pmod{21}$，并计算 $5^{20}\pmod{21}$ 检查该断言。</p><p>(b) 分别模 $3$、模 $7$ 计算，再合并结果，求 $5^{2026}$ 除以 $21$ 的余数。</p>`,
      hintEn: String.raw`The number $21$ is not prime, but $3$ and $7$ are. For the exponent $2026$, use $2026=6\cdot337+4$ modulo $7$.`,
      hintZh: String.raw`$21$ 不是素数，但 $3,7$ 都是素数。模 $7$ 时用 $2026=6\cdot337+4$ 降低指数。`,
      answerShortEn: String.raw`(a) $4\pmod{21}$, so the claim is false. (b) $16$, from residues $1\pmod3$ and $2\pmod7$.`,
      answerShortZh: String.raw`(a) 余数为 $4$，原断言为假；(b) 分别模 $3$ 余 $1$、模 $7$ 余 $2$，最终余数为 $16$。`,
      solutionEn: String.raw`<p><strong>(a) Check the hypothesis:</strong> The theorem requires a prime modulus, while $21=3\cdot7$ is composite. Directly, $5^2\equiv4\pmod{21}$ and $5^3\equiv20\equiv-1\pmod{21}$, so $5^6\equiv1\pmod{21}$. Hence $5^{20}=(5^6)^3\cdot5^2\equiv4\pmod{21},$ which is not $1$.</p><p><strong>(b) Work with the prime factors:</strong> Modulo $3$, $5\equiv-1$ and $2026$ is even, so $5^{2026}\equiv1\pmod3$. Modulo $7$, Fermat's Little Theorem gives $5^6\equiv1$, and $5^{2026}\equiv5^4\equiv(5^2)^2\equiv4^2\equiv2\pmod7.$</p><p><strong>Combine and justify the remainder:</strong> If the remainder is $r$, then $r=2+7t$ and $2+t\equiv1\pmod3$, so $t\equiv2\pmod3$ and $r\equiv16\pmod{21}$. CRT applies since $3,7$ are coprime. The unique representative with $0\le r<21$ is $\mathbf{16}$.</p>`,
      solutionZh: String.raw`<p><strong>(a) 先检查定理条件：</strong> 费马小定理要求模数为素数，而 $21=3\cdot7$ 是合数。直接计算 $5^2\equiv4\pmod{21}$、$5^3\equiv20\equiv-1\pmod{21}$，故 $5^6\equiv1\pmod{21}$。于是 $5^{20}=(5^6)^3\cdot5^2\equiv4\pmod{21},$ 并不等于 $1$。</p><p><strong>(b) 分别使用素数模数：</strong> 模 $3$ 时 $5\equiv-1$，而 $2026$ 为偶数，所以 $5^{2026}\equiv1\pmod3$。模 $7$ 时，由费马小定理 $5^6\equiv1$，从而 $5^{2026}\equiv5^4\equiv(5^2)^2\equiv4^2\equiv2\pmod7.$</p><p><strong>合并并确定余数：</strong> 设所求余数为 $r$，由 $r=2+7t$，模 $3$ 得 $2+t\equiv1$，故 $t\equiv2\pmod3$，于是 $r\equiv16\pmod{21}$。由于 $3,7$ 互素，中国剩余定理保证解类唯一；再要求 $0\le r<21$，得到唯一余数 $\mathbf{16}$。</p>`
    }
  ]
};

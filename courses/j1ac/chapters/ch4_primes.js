/* Course: j1ac | ch4_primes.js — registered via CourseHub.data("j1ac") */
CourseHub.data("j1ac").ch4 = {
  id: "ch4",
  number: "Chapter 4",
  titleEn: "Prime Numbers",
  titleZh: "第四章：素数理论与分布",
  subtitleEn: "Divisibility & factors, prime vs composite numbers, Mersenne numbers 2^n - 1 & conjectures, Euclid's proof of the infinitude of primes, and arbitrarily large prime gaps.",
  subtitleZh: "整除与因子定义、素数与合数（为何 1 不是素数）、梅森数 2^n - 1 两大猜想与真伪辨析、欧几里得素数无穷多定理、以及任意长无素数连续区间构造。",
  examWeight: "极高频考点（2023-24、2024-25、2025-26 连续三年直接考察梅森素数与三生素数证明！）",
  keyTakeaways: [
    {
      en: "A prime number $n \\in \\mathbb{N}$ has EXACTLY two positive divisors ($1$ and $n$). Thus $n = 1$ is NEITHER prime NOR composite (it has only 1 positive divisor).",
      zh: "素数必须恰好有两个正因子（$1$ 和 $n$）。因此 $n = 1$ 既不是素数也不是合数（它只有 1 个正因子，若将 1 视为素数会破坏第 5 章唯一素因数分解定理！）。"
    },
    {
      en: "Conjecture 4.6 ('If $n$ is prime, then $2^n - 1$ is prime') is FALSE! Memorize the counterexample $n = 11$: $2^{11} - 1 = 2047 = 23 \\times 89$!",
      zh: "猜想 4.6（“若 $n$ 是素数，则 $2^n - 1$ 是素数”）是假命题（FALSE）！考场必背最小反例：$n = 11$ 是素数，但 $2^{11} - 1 = 2047 = 23 \\times 89$ 是合数！"
    },
    {
      en: "Theorem 4.8 ('If $n$ is composite, then $2^n - 1$ is composite') and its contrapositive ('If $2^n - 1$ is prime, then $n$ is prime') are TRUE! Proved via $2^{ab} - 1 = (2^b - 1)(1 + 2^b + 2^{2b} + \\dots + 2^{(a-1)b})$.",
      zh: "定理 4.8（“若 $n$ 是合数，则 $2^n - 1$ 是合数”）及其逆否命题（“若 $2^n - 1$ 是素数，则 $n$ 必是素数”）均为真命题（TRUE）！证明核心恒等式：$2^{ab} - 1 = (2^b - 1)(1 + 2^b + \\dots + 2^{(a-1)b})$。"
    },
    {
      en: "Euclid's Theorem 4.10 proves there are infinitely many primes via $n = p_1 p_2 \\cdots p_r + 1$; Theorem 4.11 constructs $n$ consecutive composite numbers as $(n+1)! + 2, (n+1)! + 3, \\dots, (n+1)! + (n+1)$.",
      zh: "欧几里得定理 4.10 通过构造 $n = p_1 p_2 \\cdots p_r + 1$ 反证素数无穷多；定理 4.11 通过构造 $(n+1)! + 2, (n+1)! + 3, \\dots, (n+1)! + (n+1)$ 证明存在任意长度的连续合数区间。"
    }
  ],
  sections: [
    {
      id: "4.1",
      titleEn: "4.1 Divisibility, Prime Numbers & Composite Numbers",
      titleZh: "4.1 整除与因子定义、素数与合数严格界定",
      intuition: {
        en: String.raw`<p><strong>Why do mathematicians insist that $1$ is NOT a prime number?</strong> In Chapter 5, we want every natural number $n > 1$ to factor into primes in <strong>one unique way</strong> (e.g., $6 = 2 \cdot 3$). If $1$ were prime, then $6 = 2 \cdot 3 = 1 \cdot 2 \cdot 3 = 1 \cdot 1 \cdot 2 \cdot 3$ would have infinitely many prime factorizations! By defining a prime as having <strong>exactly two distinct positive divisors</strong> ($1$ and $n$), $1$ is cleanly excluded.</p>`,
        zh: String.raw`<p><strong>为什么数学家坚决规定 $1$ 不是素数？</strong> 这是为了保卫第五章的“算术基本定理（唯一素因数分解）”！如果允许 $1$ 是素数，那么 $6 = 2 \cdot 3 = 1 \cdot 2 \cdot 3 = 1 \cdot 1 \cdot 2 \cdot 3$ 就会有无穷多种素因数分解！因此定义 4.3 巧妙地规定：素数必须<strong>恰好有两个不同的非负因子（$1$ 和它本身 $n$）</strong>。因为 $1$ 只有一个正因子，所以 $1$ 自然被排除在素数之外。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 4.1, 4.3, 4.5 & Remark 4.4 (Factor, Prime & Composite Numbers)",
          labelZh: "定义 4.1、4.3、4.5 与注记 4.4（因子/整除、素数与合数）",
          contentEn: String.raw`<ul>
            <li><strong>Factor / Divides (Definition 4.1):</strong> Let $a, b \in \mathbb{Z}$. We say $a$ is a <strong>factor</strong> of $b$ (or $a$ <strong>divides</strong> $b$, written $a \mid b$) if $\exists z \in \mathbb{Z}$ such that $b = az$. Otherwise we write $a \nmid b$.</li>
            <li><strong>Prime Number (Definition 4.3 &amp; Remark 4.4):</strong> A natural number $n \in \mathbb{N}$ is <strong>prime</strong> if it has <em>exactly two</em> non-negative divisors, $1$ and $n$ (equivalently, $n \neq 1$ and the only positive factors of $n$ are $1$ and $n$). First few primes: $2, 3, 5, 7, 11, 13, 17, 19, 23, \dots$</li>
            <li><strong>Composite Number (Definition 4.5):</strong> A natural number $n \in \mathbb{N}$ is <strong>composite</strong> if $n \neq 1$ and there exist $a, b \in \mathbb{N}$ with $1 < a, b < n$ such that $n = ab$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>因子 / 整除（定义 4.1）：</strong> 设 $a, b \in \mathbb{Z}$。若存在整数 $z \in \mathbb{Z}$ 使得 $b = az$，则称 $a$ 是 $b$ 的<strong>因子（Factor）</strong>，或称 $a$ <strong>整除（Divides）</strong> $b$，记作 $a \mid b$；否则记作 $a \nmid b$。（当 $a \neq 0$ 时，$a \mid b \iff \frac{b}{a} \in \mathbb{Z}$。）</li>
            <li><strong>素数 / 质数（定义 4.3 与注记 4.4）：</strong> 自然数 $n \in \mathbb{N}$ 称为<strong>素数（Prime Number）</strong>，如果它<strong>恰好有两个</strong>非负因子 $1$ 和 $n$（等价于：$n \neq 1$ 且 $n$ 的正因子只有 $1$ 和 $n$）。前几个素数为：$2, 3, 5, 7, 11, 13, 17, 19, 23, \dots$（注意 $2$ 是唯一的偶素数！）。</li>
            <li><strong>合数（定义 4.5）：</strong> 自然数 $n \in \mathbb{N}$ 称为<strong>合数（Composite Number）</strong>，如果 $n \neq 1$ 且存在 $a, b \in \mathbb{N}$ 满足 $1 < a, b < n$ 使得 $n = ab$。</li>
          </ul>`,
          noteEn: String.raw`Every natural number $n \in \mathbb{N}$ falls into one of three mutually exclusive categories: (1) the unit $n = 1$, (2) prime numbers, or (3) composite numbers.<br/><strong>Examiner Counterexample Rule (2025–26 Q1b Feedback):</strong> To disprove an implication "If $P(n)$, then $Q(n)$ is prime", your chosen $n$ MUST satisfy the hypothesis $P(n)$ (e.g. $n=11$ is prime for $2^n-1$), and you should state an explicit non-trivial factorisation ($2047 = 23 \times 89$) rather than merely asserting "composite".`,
          noteZh: String.raw`自然数集 $\mathbb{N}$ 的三分法：$\mathbb{N} = \{1\} \cup \{\text{素数}\} \cup \{\text{合数}\}$，$1$ 既非素数也非合数。<br/><strong>⚠️ 考官反馈反例书写规范（2025–26 Q1b）：</strong> 举反例推翻“若 $P(n)$ 则 $Q(n)$ 为素数”时，所选 $n$ <strong>必须先满足前提 $P(n)$</strong>（如选素数 $n=11$），且应写出明确的非平凡分解（如 $2047 = 23 \times 89$），不能只写一句“是合数”了事。`
        }
      ]
    },
    {
      id: "4.2",
      titleEn: "4.2 Mersenne Numbers and Primes (2^n - 1)",
      titleZh: "4.2 梅森数与梅森素数（Mersenne Numbers 2^n - 1）——真题超高频考点！",
      intuition: {
        en: String.raw`<p><strong>Why Examiners Love Mersenne Numbers ($M_n = 2^n - 1$):</strong> If you check $n = 2, 3, 4, 5, 6, 7, 8, 9, 10$, you notice a seductive pattern: for primes $n = 2, 3, 5, 7$, $2^n - 1 = 3, 7, 31, 127$ are ALL prime, while for composites $n = 4, 6, 8, 9, 10$, $2^n - 1 = 15, 63, 255, 511, 1023$ are ALL composite! This leads to two famous conjectures:</p>
        <ul>
          <li><strong>Conjecture 4.6 ($n$ prime $\implies 2^n - 1$ prime): FALSE!</strong> It holds for $n=2,3,5,7$, but breaks at the 5th prime <strong>$n = 11$</strong>: $2^{11} - 1 = 2047 = 23 \times 89$!</li>
          <li><strong>Conjecture 4.7 / Theorem 4.8 ($n$ composite $\implies 2^n - 1$ composite): TRUE!</strong> And by contrapositive, <strong>if $2^n - 1$ is prime, then $n$ MUST be prime!</strong></li>
        </ul>`,
        zh: String.raw`<p><strong>为什么 J1AC 出题人连续三年（2023-24、2025-26 等）死磕梅森数 $2^n - 1$？</strong> 因为前 10 个梅森数极具欺骗性：当 $n = 2, 3, 5, 7$ 为素数时，$2^n - 1 = 3, 7, 31, 127$ 全是素数；当 $n = 4, 6, 8, 9, 10$ 为合数时，$2^n - 1 = 15, 63, 255, 511, 1023$ 全是合数！这引出了两个一真一假的著名猜想：</p>
        <ul>
          <li><strong>猜想 4.6（若 $n$ 是素数 $\implies 2^n - 1$ 是素数）：假命题（FALSE）！</strong> 它对前 4 个素数都成立，但在第 5 个素数 <strong>$n = 11$</strong> 处轰然崩塌：<strong>$2^{11} - 1 = 2047 = 23 \times 89$</strong>！（此外 $n=23, 29$ 也是反例。）</li>
          <li><strong>猜想 4.7 / 定理 4.8（若 $n$ 是合数 $\implies 2^n - 1$ 是合数）：真命题（TRUE）！</strong> 其等价的<strong>逆否命题（Contrapositive）</strong>是：<strong>“若 $2^n - 1$ 是素数，则指数 $n$ 必然是素数！”</strong>（2023-24 真题 Q3a 与 2025-26 真题 Q1b 直接考！）</li>
        </ul>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 4.8 & Contrapositive (Composite Exponent vs Mersenne Prime)",
          labelZh: "定理 4.8 及其逆否命题（梅森数的因式分解定理）",
          contentEn: String.raw`<p><strong>Theorem 4.8:</strong> Let $n \in \mathbb{N}$. If $n$ is composite, then $2^n - 1$ is composite.<br/>
          <strong>Equivalent Contrapositive Statement:</strong> Let $n \in \mathbb{N}$. If $2^n - 1$ is prime (a <em>Mersenne prime</em>), then $n$ must be prime.</p>`,
          contentZh: String.raw`<p><strong>定理 4.8：</strong> 设 $n \in \mathbb{N}$。若 $n$ 是合数，则 $2^n - 1$ 必是合数。<br/>
          <strong>等价逆否命题（2023-24 &amp; 2025-26 真题）：</strong> 设 $n \in \mathbb{N}$。若 $2^n - 1$ 是素数（称为<strong>梅森素数 Mersenne prime</strong>），则 $n$ 必是素数。</p>`,
          noteEn: String.raw`The algebraic identity $t^m - 1 = (t - 1)(1 + t + t^2 + \dots + t^{m-1})$ with $t = 2^b$ and $m = a$ is the engine of this proof and also lets us factor large numbers like $2^{15} - 1 = 32767 = 7 \cdot 31 \cdot 151$!<br/><strong>Examiner Feedback Pitfalls (2023–24 Q3a &amp; 2025–26 Q1b):</strong> (1) Never confuse Theorem 4.8's contrapositive ($2^n-1$ prime $\implies n$ prime, TRUE) with its converse ($n$ prime $\implies 2^n-1$ prime, FALSE at $n=11$). (2) In 2023–24 Q3(a), full marks required ruling out $n = 1$ ($2^1-1=1$ is not prime) AND explicitly verifying that <em>both</em> factors $2^b-1$ and $1+2^b+\dots+2^{(a-1)b}$ are strictly greater than $1$.`,
          noteZh: String.raw`核心工具是等比数列求和/因式分解公式 $t^m - 1 = (t - 1)(1 + t + t^2 + \dots + t^{m-1})$：将 $t = 2^b,\; m = a$ 代入，立得 $2^b - 1 \mid 2^{ab} - 1$！<br/><strong>⚠️ 考官反馈高频失分点（2023–24 Q3a &amp; 2025–26 Q1b）：</strong> ① 严防混淆真命题“$2^n-1$ 为素数 $\implies n$ 为素数”与假命题“$n$ 为素数 $\implies 2^n-1$ 为素数”（反例 $n=11$）；② 在 2023–24 Q3(a) 证明中，必须先排除边界 $n=1$（$2^1-1=1$ 不是素数），并在因式分解后明确说明<strong>两个因子都严格大于 $1$</strong>，漏写任意一处均会扣步骤分！`,
          proofEn: String.raw`<p><strong>Proof of Theorem 4.8:</strong> Since $n$ is composite, there exist $a, b \in \mathbb{N}$ with $1 < a, b < n$ such that $n = ab$. Using the polynomial identity
          $$t^m - 1 = (t - 1)\left(1 + t + t^2 + \dots + t^{m-1}\right)$$
          with $t = 2^b$ and $m = a$, we obtain:
          $$2^n - 1 = 2^{ab} - 1 = (2^b)^a - 1 = (2^b - 1)\left(1 + 2^b + 2^{2b} + \dots + 2^{(a-1)b}\right).$$
          Let $x = 2^b - 1$ and $y = 1 + 2^b + \dots + 2^{(a-1)b}$. Then $2^n - 1 = xy$ with $x, y \in \mathbb{N}$. Since $1 < b < n$, we have $2^1 - 1 < 2^b - 1 < 2^n - 1$, i.e., $1 < x < 2^n - 1$ (which also implies $1 < y < 2^n - 1$). Hence $2^n - 1$ is composite. $\square$</p>`,
          proofZh: String.raw`<p><strong>定理 4.8 的考场满分证明：</strong> 因为 $n$ 是合数，故存在自然数 $a, b \in \mathbb{N}$ 满足 $1 < a, b < n$ 使得 $n = ab$。利用代数恒等式：
          $$t^m - 1 = (t - 1)\left(1 + t + t^2 + \dots + t^{m-1}\right),$$
          取 $t = 2^b,\; m = a$，可得：
          $$2^n - 1 = 2^{ab} - 1 = (2^b)^a - 1 = (2^b - 1)\left(1 + 2^b + 2^{2b} + \dots + 2^{(a-1)b}\right).$$
          记 $x = 2^b - 1 \in \mathbb{N}$，$y = 1 + 2^b + \dots + 2^{(a-1)b} \in \mathbb{N}$，则 $2^n - 1 = xy$。因为 $1 < b < n$，所以 $1 = 2^1 - 1 < 2^b - 1 < 2^n - 1$，即 $1 < x < 2^n - 1$（这也同时蕴含 $1 < y < 2^n - 1$）。因此 $2^n - 1$ 是合数。（若题目要求证“若 $2^n-1$ 是素数则 $n$ 是素数”，先写“Suppose for a contradiction that $n$ is not prime ($n=1$ gives $2^1-1=1$ not prime, so $n$ is composite)”，再写上述步骤得出 $2^n-1$ 是合数，矛盾！） $\square$</p>`
        }
      ]
    },
    {
      id: "4.3",
      titleEn: "4.3–4.4 Infinitude of Primes (Euclid) & Distribution of Primes (Prime Gaps)",
      titleZh: "4.3–4.4 欧几里得素数无穷多定理与素数分布（任意长无素数区间）",
      intuition: {
        en: String.raw`<p><strong>Euclid's Masterpiece (Theorem 4.10):</strong> Suppose someone claims they have a complete, finite list of all primes in the universe: $p_1, p_2, \dots, p_r$. Multiply them all together and add 1:
        $$n = p_1 p_2 \cdots p_r + 1.$$
        Now ask: what is the smallest divisor $d > 1$ of $n$? That smallest divisor $d$ MUST be a prime number! So $d$ must be one of the primes $p_i$ on the list. Being on the list means $p_i$ divides $p_1 p_2 \cdots p_r$, and since $p_i = d$ also divides $n$, $p_i$ must divide their difference $n - p_1 \cdots p_r = 1$—impossible!</p>
        <p><strong>Arbitrarily Large Prime Gaps (Theorem 4.11):</strong> Even though there are infinitely many primes, we can find $1,000,000$ (or any $n$) consecutive integers with <strong>zero primes</strong> among them! Why? Because $(n+1)!$ is divisible by every integer $i \in \{2, 3, \dots, n+1\}$, so $(n+1)! + i$ is also divisible by $i$!</p>`,
        zh: String.raw`<p><strong>欧几里得反证法的神来之笔（定理 4.10）：</strong> 假设世界上只有有限个素数 $p_1, p_2, \dots, p_r$。把它们全部乘起来再加 1，造出新数：
        $$n = p_1 p_2 \cdots p_r + 1.$$
        取 $n$ 的大于 1 的<strong>最小正因子 $d$</strong>（$1 < d < n$）。这个最小因子 $d$ 必然是素数（否则若 $d$ 还有更小的真因子 $c$，$c$ 也会整除 $n$，与 $d$ 最小矛盾）！既然列表包含了全部素数，就有 $d = p_i$。但把 $n$ 除以 $p_i$ 会多出一个余数 $1$（即 $\frac{n}{p_i} = \text{整数} + \frac{1}{p_i} \notin \mathbb{Z}$），与 $p_i \mid n$ 直接矛盾！</p>
        <p><strong>定理 4.11 的直观奥秘（为什么素数之间可以有任意大的荒漠？）：</strong> 想要找连续 $n$ 个合数？令 $m = n + 1$，由于阶乘 $m! = 1 \cdot 2 \cdot 3 \cdots m$ 是 $2, 3, \dots, m$ 所有数的公倍数，因此：
        $$m! + 2 \text{ 能被 } 2 \text{ 整除}, \quad m! + 3 \text{ 能被 } 3 \text{ 整除}, \quad \dots, \quad m! + m \text{ 能被 } m \text{ 整除}！$$
        这 $m - 1 = n$ 个连续自然数一个素数都没有！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 4.10 (Infinitude of Primes) & Theorem 4.11 (Arbitrarily Large Prime Gaps)",
          labelZh: "定理 4.10（素数有无穷多个）与定理 4.11（任意长连续合数序列）",
          contentEn: String.raw`<p><strong>Theorem 4.10 (Euclid, ~350 BC):</strong> There are infinitely many prime numbers.<br/>
          <strong>Theorem 4.11:</strong> For any $n \in \mathbb{N}$, there exists a sequence of $n$ consecutive natural numbers containing no primes—namely, letting $m = n + 1$:
          $$m! + 2,\; m! + 3,\; m! + 4,\; \dots,\; m! + m,$$
          where for each $2 \le i \le m$, $i \mid (m! + i)$ since $m! + i = i \cdot (1 \cdot 2 \cdots (i-1)(i+1)\cdots m + 1)$.</p>`,
          contentZh: String.raw`<p><strong>定理 4.10（欧几里得定理）：</strong> 存在无穷多个素数。<br/>
          <strong>定理 4.11（任意大素数间隔定理）：</strong> 对任意给定的自然数 $n \in \mathbb{N}$，都存在连续 $n$ 个自然数其中不包含任何素数。具体构造：取 $m = n + 1$，考察如下 $n = m - 1$ 个连续自然数：
          $$m! + 2,\; m! + 3,\; m! + 4,\; \dots,\; m! + m.$$
          对每个 $2 \le i \le m$，都有 $m! + i = i \cdot \left(1 \cdot 2 \cdots (i-1)(i+1)\cdots m + 1\right)$，故 $i \mid (m! + i)$ 且 $m! + i > i$，全部为合数。</p>`,
          noteEn: String.raw`<strong>Examiner Feedback Warning (2018–19 Q6 &amp; Euclid-Style Constructions):</strong> Neither Euclid's number $N = p_1 \cdots p_r + 1$ nor $(n!)^2 + 1$ (tested in <strong>2018–19 Exam Q6</strong> to prove a prime $p \equiv 1 \pmod 4$ exists strictly above $n$) is guaranteed to be prime itself! For instance, $2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 + 1 = 30031 = 59 \times 509$ and $(6!)^2 + 1 = 518401 = 13 \times 39877$ are composite. Instead, use Theorem 4.10's smallest-divisor argument (or Proposition 5.23) to pick <em>some</em> prime factor $p \mid ((n!)^2 + 1)$: then $p \le (n!)^2 + 1$, and $p > n$ because any prime $p \le n$ divides $n!$ and hence $(n!)^2$, which would force $p \mid 1$. Similarly, in Theorem 4.11 (or $m! - i$), always state <strong>both</strong> $i \mid (m! + i)$ <strong>and</strong> $1 < i < m! + i$ so $i$ is a <em>proper</em> divisor.`,
          noteZh: String.raw`<strong>考官反馈高频警示（2018–19 Q6 与欧几里得式构造误区）：</strong> 无论是欧几里得构造数 $N = p_1 \cdots p_r + 1$，还是 <strong>2018–19 真题 Q6</strong> 中的 $(n!)^2 + 1$（要求证明必存在大于 $n$ 的模 4 余 1 素因子），<strong>它们本身都不一定是素数</strong>！（例如 $2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 + 1 = 30031 = 59 \times 509$，$(6!)^2 + 1 = 518401 = 13 \times 39877$ 均为合数，直接断言“$(n!)^2+1$ 是素数”会严重失分！）正确写法：仿照定理 4.10 取最小大于 1 的因子（或由命题 5.23）取 $(n!)^2 + 1 \ge 2$ 的<strong>某个素因子</strong> $p$，则 $p \le (n!)^2 + 1$；若 $p \le n$，则 $p \mid n! \implies p \mid (n!)^2$，结合 $p \mid ((n!)^2 + 1)$ 将推出 $p \mid 1$ 矛盾，故必有 $n < p \le (n!)^2 + 1$。同理，在证定理 4.11（或变体 $m! - i$）全为合数时，必须同时写明 $i \mid (m! + i)$ <strong>且</strong> $1 < i < m! + i$（排除因子等于自身的情形）。`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "lec-4-1",
      sourceEn: "Lecture Notes Page 39 (Factoring 2^15 - 1 = 32767 via Theorem 4.8)",
      sourceZh: "讲义第 39 页梅森数分解实例深度解析与拓展（分解 2^15 - 1 与 2^18 - 1）",
      questionEn: String.raw`<p>(a) Explain how the proof of Theorem 4.8 is used on page 39 of the lecture notes to find the complete prime factorisation of $32767 = 2^{15} - 1$ without a calculator.</p>
      <p>(b) Using the same technique, find at least three distinct prime factors of $2^{18} - 1 = 262,143$.</p>`,
      questionZh: String.raw`<p>(a) 详细解析讲义第 39 页如何利用定理 4.8 的证明方法，在不使用计算器的情况下将 $32767 = 2^{15} - 1$ 完全分解为素因数乘积。</p>
      <p>(b) 使用相同方法，找出 $2^{18} - 1 = 262,143$ 的至少三个不同的素因子（并给出其完整素因数分解）。</p>`,
      solutionEn: String.raw`<p><strong>(a) Factoring $2^{15} - 1 = 32767$:</strong> Since $15 = 5 \times 3 = 3 \times 5$, we can apply $2^{ab} - 1 = (2^b - 1)(1 + 2^b + \dots + 2^{(a-1)b})$ in two ways:</p>
      <ul>
        <li>With $b = 5, a = 3$: $2^{15} - 1 = (2^5 - 1)(1 + 2^5 + 2^{10}) = 31 \cdot (1 + 32 + 1024) = 31 \cdot 1057$.</li>
        <li>With $b = 3, a = 5$: $2^{15} - 1 = (2^3 - 1)(1 + 2^3 + 2^6 + 2^9 + 2^{12}) = 7 \cdot 4681$.</li>
      </ul>
      <p>Since $7 \mid 32767 = 31 \cdot 1057$ and $7 \nmid 31$, by Euclid's Lemma $7$ must divide $1057$: indeed $1057 = 7 \cdot 151$. Thus:
      $$32767 = 7 \cdot 31 \cdot 151.$$
      To verify $151$ is prime: since $\sqrt{151} < \sqrt{169} = 13$, we only need to check prime divisors $p \le 11$ ($2, 3, 5, 7, 11$). None of them divide $151$, so $151$ is prime!</p>
      <p><strong>(b) Factoring $2^{18} - 1$:</strong> First use difference of squares $2^{18} - 1 = (2^9 - 1)(2^9 + 1)$:</p>
      <ul>
        <li>For $2^9 - 1$: with $9 = 3 \times 3$, $2^9 - 1 = (2^3 - 1)(1 + 2^3 + 2^6) = 7 \cdot (1 + 8 + 64) = 7 \cdot 73$.</li>
        <li>For $2^9 + 1 = 513$: using $t^3 + 1 = (t + 1)(t^2 - t + 1)$ with $t = 2^3 = 8$, $2^9 + 1 = (8 + 1)(64 - 8 + 1) = 9 \cdot 57 = 3^2 \cdot (3 \cdot 19) = 3^3 \cdot 19$.</li>
      </ul>
      <p>Hence the complete prime factorisation is $2^{18} - 1 = 3^3 \cdot 7 \cdot 19 \cdot 73$.</p>`,
      solutionZh: String.raw`<p><strong>(a) 分解 $2^{15} - 1 = 32767$：</strong> 利用 $15 = 5 \times 3 = 3 \times 5$ 的两种拆法：</p>
      <ul>
        <li>取 $b = 5, a = 3$：$2^{15} - 1 = (2^5 - 1)(1 + 2^5 + 2^{10}) = 31 \times (1 + 32 + 1024) = 31 \times 1057$；</li>
        <li>取 $b = 3, a = 5$：$2^{15} - 1 = (2^3 - 1)(1 + 2^3 + 2^6 + 2^9 + 2^{12}) = 7 \times 4681$。</li>
      </ul>
      <p>由此知 $7$ 必整除 $31 \times 1057$。因 $7$ 与 $31$ 互素，故 $7 \mid 1057$，作除法得 $1057 = 7 \times 151$，于是：
      $$32767 = 7 \cdot 31 \cdot 151.$$
      最后检验 $151$ 是素数：因为 $\sqrt{151} < 13$，只需检验不超过 $11$ 的素数 $2, 3, 5, 7, 11$，均不整除 $151$，故 $151$ 为素数！</p>
      <p><strong>(b) 分解 $2^{18} - 1$：</strong> 先用平方差公式拆为 $2^{18} - 1 = (2^9 - 1)(2^9 + 1)$：</p>
      <ul>
        <li>对 $2^9 - 1$：由 $9 = 3 \times 3$ 得 $2^9 - 1 = (2^3 - 1)(1 + 2^3 + 2^6) = 7 \times (1 + 8 + 64) = 7 \cdot 73$；</li>
        <li>对 $2^9 + 1 = 513$：由立方和公式 $(2^3)^3 + 1 = (2^3 + 1)(2^6 - 2^3 + 1) = 9 \times 57 = 3^3 \cdot 19$。</li>
      </ul>
      <p>因此 $2^{18} - 1 = 3^3 \cdot 7 \cdot 19 \cdot 73$，含四个不同素因子 $3, 7, 19, 73$。</p>`,
      keyPointEn: String.raw`General rule: whenever $d \mid n$, we ALWAYS have $(2^d - 1) \mid (2^n - 1)$! For example, since $1, 2, 3, 6, 9 \mid 18$, $2^2-1=3$, $2^3-1=7$, and $2^9-1=511=7\cdot 73$ all divide $2^{18}-1$.`,
      keyPointZh: String.raw`⚡ 秒杀规律：只要 $d \mid n$，就必然有 $(2^d - 1) \mid (2^n - 1)$！例如求 $2^{15}-1$ 的因子，因为 $3 \mid 15$ 且 $5 \mid 15$，一眼看出 $2^3-1=7$ 和 $2^5-1=31$ 都是它的素因子！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Mersenne Primes 2^n - 1 (Multiple Choice, True/False & Proof)",
      titleZh: "考法一：梅森素数 2^n - 1 的全题型轰炸（选择、判断反例与 6 分大题证明）",
      freq: "★★★★★",
      descEn: String.raw`Appeared in <strong>2023-24 Exam Q1a</strong> (4 marks), <strong>2023-24 Exam Q3a</strong> (6 marks), and <strong>2025-26 Exam Q1b(iii),(iv)</strong> (4 marks)! You must know: (1) $n$ prime $\not\implies 2^n-1$ prime (counterexample $n=11, 2047=23\times 89$), and (2) $2^n-1$ prime $\implies n$ prime (and be able to write the full proof using $2^{ab}-1 = (2^a-1)(2^{a(b-1)} + \dots + 2^a + 1)$!).`,
      descZh: String.raw`<strong>近三年出镜率 100% 的皇牌考点！</strong> 2023-24 考了第 1(a) 选择题（4分）+ 第 3(a) 证明大题（6分），2025-26 又在第 1(b)(iii)(iv) 考了两道判断正误（4分）！务必背熟反例 $2^{11}-1 = 2047 = 23 \times 89$，并熟练默写定理 4.8 的因式分解证明。`
    },
    {
      titleEn: "Pattern 2: Prime Triplets & Divisibility Modulo 3",
      titleZh: "考法二：素数三元组（Triplet Primes p, p+2, p+4）与模 3 余数分类证明",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2024-25 Exam Q1d</strong> (5 marks): "3, 5, 7 is a list of three primes of the form $p, p+2, p+4$. Prove that there are no other 'triplet primes' of this form." Key idea: any integer $p$ satisfies $p \equiv 0, 1, \text{ or } 2 \pmod 3$, so one of $p, p+2, p+4$ is always divisible by 3!`,
      descZh: String.raw`<strong>2024-25 真题 Q1d（5分证明题）！</strong> 证明形如 $p, p+2, p+4$ 的三生素数只有 $3, 5, 7$ 一组。核心破题点：按除以 $3$ 的余数对 $p$ 分类（$p = 3k, 3k+1, 3k+2$），证明 $p, p+2, p+4$ 中必有一个是 $3$ 的倍数，而唯一既是 $3$ 的倍数又是素数的只有 $3$ 本身！`
    },
    {
      titleEn: "Pattern 3: Euclid's Infinitude Proof, (n!)^2 + 1 & Prime Gaps",
      titleZh: "考法三：欧几里得素数无穷多证明（含 2018–19 Q6 变式）与连续合数构造",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>2018–19 Exam Q6</strong> (proving $(n!)^2 + 1$ has a prime factor $p > n$ and deducing infinitely many primes) alongside Theorem 4.10 ($p_1 \cdots p_r + 1$), Theorem 4.11 ($m! + 2, \dots, m! + m$), and primes of the form $4k + 3$. Never assume the constructed number $N$ is itself prime—always extract a prime divisor $p \mid N$!`,
      descZh: String.raw`<strong>2018–19 真题 Q6</strong> 直接考察了欧几里得思想的阶乘变式（证明 $(n!)^2 + 1$ 必含大于 $n$ 的素因子从而推出素数无穷多）！务必熟练掌握定理 4.10（$p_1 \cdots p_r + 1$）、定理 4.11（$(n+1)!+2, \dots, (n+1)!+(n+1)$）及 $4k+3$ 型素数无穷多的反证法，切记取 $N$ 的素因子 $p \mid N$ 导出 $p \mid 1$ 矛盾，不可直接假设 $N$ 本身为素数。`
    }
  ],
  practiceQuestions: []
};

CourseHub.data("j1ac").ch4.practiceQuestions = [
  {
    id: "q-ch4-1",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "2025-26 Exam Q1(b)(iii)–(iv) [4 of 8] + 2023-24 Exam Q1(a) [4]",
    sourceTagZh: "2025-26 真题 Q1(b)(iii)(iv) [8分大题中的4分] & 2023-24 真题 Q1(a) [4分]（梅森素数真题合集）",
    questionEn: String.raw`<p>(a) [2025-26 Exam Q1(b)(iii)–(iv); parts (i)–(ii) are in Ch 5, 8 marks total across 4 parts] Determine whether each statement is True or False (justify if True, give a counterexample if False):</p>
    <ul>
      <li>(iii) Let $n \in \mathbb{N}^+$. If $n$ is prime, then $2^n - 1$ is prime. [2]</li>
      <li>(iv) Let $n \in \mathbb{N}^+$ be such that $2^n - 1$ is prime. Then $n$ must be prime. [2]</li>
    </ul>
    <p>(b) [2023-24 Exam Q1(a)] Which of the following integers are prime? A) $2^5 - 1$ &nbsp; B) $2^7 - 1$ &nbsp; C) $2^9 - 1$ &nbsp; D) $2^{2024} - 1$ [4]</p>`,
    questionZh: String.raw`<p>(a) [2025-26 真题 Q1(b)(iii)–(iv)；原卷 (i)–(iv) 四小题合占 8 分，(i)–(ii) 见第 5 章] 判断下列命题真假（若为真请简要证明，若为假请举反例）：</p>
    <ul>
      <li>(iii) 设 $n \in \mathbb{N}^+$。若 $n$ 是素数，则 $2^n - 1$ 是素数。 [2分]</li>
      <li>(iv) 设 $n \in \mathbb{N}^+$ 使得 $2^n - 1$ 是素数，则 $n$ 必是素数。 [2分]</li>
    </ul>
    <p>(b) [2023-24 真题 Q1(a)] 下列哪些整数是素数？ A) $2^5 - 1$ &nbsp; B) $2^7 - 1$ &nbsp; C) $2^9 - 1$ &nbsp; D) $2^{2024} - 1$ [4分]</p>`,
    hintEn: String.raw`For (a)(iii), use $n = 11$. For (b), note that $9$ and $2024$ are composite, while $2^5 - 1 = 31$ and $2^7 - 1 = 127$ are prime!`,
    hintZh: String.raw`(a)(iii) 举反例 $n = 11$；(b) 注意 $9$ 和 $2024$ 都是合数（由定理 4.8 直接排除 C、D），而 $2^5-1=31$ 与 $2^7-1=127$ 都是梅森素数！`,
    answerShortEn: String.raw`(a)(iii) False ($n=11, 2^{11}-1=2047=23\cdot 89$); (a)(iv) True (Theorem 4.8 contrapositive); (b) A and B ($31$ and $127$).`,
    answerShortZh: String.raw`(a)(iii) 假（反例 $n=11, 2^{11}-1=2047=23\times 89$）；(a)(iv) 真（定理 4.8 逆否命题）；(b) A 和 B（$31$ 与 $127$）。`,
    solutionEn: String.raw`<p><strong>(a)(iii) False!</strong> Counterexample: $n = 11$ is prime, but $2^{11} - 1 = 2047 = 23 \times 89$ is composite.</p>
    <p><strong>(a)(iv) True!</strong> Justification: Since $2^1 - 1 = 1$ is not prime, $n > 1$. If $n$ were composite, say $n = ab$ with $1 < a, b < n$, then by Theorem 4.8, $2^n - 1 = (2^b - 1)(1 + 2^b + \dots + 2^{(a-1)b})$ would be composite, contradicting that $2^n - 1$ is prime. Hence $n$ must be prime.</p>
    <p><strong>(b) A and B ($2^5 - 1 = 31$ and $2^7 - 1 = 127$) are prime.</strong> Since $9 = 3 \times 3$ and $2024 = 2 \times 1012$ are composite, by Theorem 4.8 both $2^9 - 1 = 511 = 7 \times 73$ and $2^{2024} - 1$ are composite.</p>
    <p><strong>Justify the prime answers in (b):</strong> A composite positive integer has a prime divisor at most its square root. Since $\sqrt{31}<6$, test $2,3,5$; none divides $31$. Since $\sqrt{127}<12$, test $2,3,5,7,11$; the last two checks are $127=7\cdot18+1=11\cdot11+6$, and the first three fail immediately. Hence $31$ and $127$ really are prime. For the false implication in (a)(iii), the prime input $n=11$ satisfies the hypothesis; a composite input such as $n=9$ would not be a valid counterexample.</p>`,
    solutionZh: String.raw`<p><strong>(a)(iii) False（假）！</strong> 反例：取素数 $n = 11$，此时 $2^{11} - 1 = 2047 = 23 \times 89$ 是合数。</p>
    <p><strong>(a)(iv) True（真）！</strong> 理由：当 $n = 1$ 时 $2^1 - 1 = 1$ 不是素数，故 $n > 1$。若 $n$ 为合数，即 $n = ab$ $(1 < a, b < n)$，则由定理 4.8 有 $2^n - 1 = (2^b - 1)(1 + 2^b + \dots + 2^{(a-1)b})$ 必为合数，与 $2^n - 1$ 是素数矛盾！因此 $n$ 必为素数。</p>
    <p><strong>(b) A 和 B 是素数：</strong> $2^5 - 1 = 31$ 与 $2^7 - 1 = 127$ 均为梅森素数；而 C 中 $9 = 3\times 3$、D 中 $2024$ 均为合数，由定理 4.8 知 $2^9 - 1$ 与 $2^{2024} - 1$ 必为合数。</p>
    <p><strong>(b) 中判断为素数，也要交代理由：</strong> 合数必有不超过其平方根的素因子。因为 $\sqrt{31}<6$，只需试除 $2,3,5$，均不整除 $31$；因为 $\sqrt{127}<12$，只需试除 $2,3,5,7,11$，其中 $127=7\cdot18+1=11\cdot11+6$，前三个也显然不整除。因此 $31$ 和 $127$ 确实都是素数。另外，(a)(iii) 的反例必须先满足“$n$ 是素数”：$n=11$ 合格，随手选一个合数下标 $n=9$ 并不能反驳该命题！</p>`
  },
  {
    id: "q-ch4-2",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2023-24 Exam Q3a (Mersenne Prime Proof)",
    sourceTagZh: "2023-24 真题 Q3a（证明若 2^n - 1 是素数则 n 是素数）",
    questionEn: String.raw`<p>Show that if $2^n - 1$ is prime, then $n$ is prime. [Hint: $2^{ab} - 1 = (2^a - 1)(2^{a(b-1)} + 2^{a(b-2)} + \dots + 2^a + 1)$] [6]</p>`,
    questionZh: String.raw`<p>证明：若 $2^n - 1$ 是素数，则 $n$ 是素数。[提示：$2^{ab} - 1 = (2^a - 1)(2^{a(b-1)} + 2^{a(b-2)} + \dots + 2^a + 1)$] [6分]</p>`,
    hintEn: String.raw`Prove the contrapositive (or use proof by contradiction): first rule out $n = 1$ since $2^1 - 1 = 1$ is not prime; then assume $n = ab$ with $1 < a, b < n$ and show both factors in the hint are strictly between $1$ and $2^n - 1$!`,
    hintZh: String.raw`用反证法（或证逆否命题）：先排除 $n=1$（因 $2^1-1=1$ 不是素数）；再假设 $n=ab$ $(1 < a,b < n)$，必须明确说明分解出的两个因子都严格大于 $1$ 且小于 $2^n-1$ 才能拿满 6 分！`,
    answerShortEn: String.raw`Rule out $n=1$; if $n=ab$ ($1 < a,b < n$), then $2^a - 1 > 1$ and $2^{a(b-1)} + \dots + 1 > 1$, so $2^n - 1$ is composite.`,
    answerShortZh: String.raw`排除 $n=1$；若 $n=ab$ $(1 < a,b < n)$，则 $2^a-1 > 1$ 且第二因子 $> 1$，故 $2^n-1$ 为合数，矛盾。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> Suppose that $2^n - 1$ is prime ($n \in \mathbb{N}$).</p>
    <ol>
      <li>First, if $n = 1$, then $2^1 - 1 = 1$, which is not prime (by Remark 4.4). Thus $n > 1$.</li>
      <li>Suppose for a contradiction that $n$ is not prime, i.e., $n$ is composite. By Definition 4.5, there exist $a, b \in \mathbb{N}$ with $1 < a, b < n$ such that $n = ab$.</li>
      <li>Using the given identity:
      $$2^n - 1 = 2^{ab} - 1 = \left(2^a - 1\right)\left(2^{a(b-1)} + 2^{a(b-2)} + \dots + 2^a + 1\right).$$</li>
      <li>Let $x = 2^a - 1 \in \mathbb{N}$ and $y = 2^{a(b-1)} + \dots + 2^a + 1 \in \mathbb{N}$. Since $a > 1$, we have $x = 2^a - 1 \ge 2^2 - 1 = 3 > 1$. Since $b > 1$ and $a > 1$, we also have $y \ge 2^a + 1 > 1$.</li>
      <li>Therefore, $2^n - 1 = xy$ with $1 < x, y < 2^n - 1$, which means $2^n - 1$ is composite—contradicting our hypothesis that $2^n - 1$ is prime!</li>
    </ol>
    <p>Hence $n$ must be prime. $\square$</p>
    <p><strong>Keep the implication pointing the right way:</strong> The contradiction starts by retaining the hypothesis that $2^n-1$ is prime and negating only the desired conclusion about $n$. After excluding $n=1$, that negation means $n$ is composite. Factoring is not enough by itself: both displayed factors must be integers greater than $1$. The argument proves a necessary condition on $n$; it does not prove that every prime exponent produces a prime Mersenne number.</p>`,
    solutionZh: String.raw`<p><strong>考场 6 分满分证明：</strong> 设 $n \in \mathbb{N}$ 且 $2^n - 1$ 是素数。</p>
    <ol>
      <li>首先，若 $n = 1$，则 $2^1 - 1 = 1$，而 $1$ 不是素数（Remark 4.4），矛盾。因此必有 $n > 1$。</li>
      <li>反设 $n$ 不是素数，即 $n$ 是合数。由定义 4.5，存在自然数 $a, b \in \mathbb{N}$ 满足 $1 < a, b < n$ 使得 $n = ab$。</li>
      <li>由题设恒等式：
      $$2^n - 1 = 2^{ab} - 1 = \left(2^a - 1\right)\left(2^{a(b-1)} + 2^{a(b-2)} + \dots + 2^a + 1\right).$$</li>
      <li>记 $x = 2^a - 1 \in \mathbb{N}$，$y = 2^{a(b-1)} + \dots + 2^a + 1 \in \mathbb{N}$。因为 $a > 1$，所以 $x = 2^a - 1 \ge 2^2 - 1 = 3 > 1$；又因为 $b > 1$，所以 $y \ge 2^a + 1 > 1$。</li>
      <li>这说明 $2^n - 1 = xy$ 且 $1 < x, y < 2^n - 1$，即 $2^n - 1$ 是合数，与已知 $2^n - 1$ 为素数矛盾！</li>
    </ol>
    <p>因此反设不成立，$n$ 必为素数。 $\square$</p>
    <p><strong>反证法的方向不能颠倒：</strong> 证明时保留题设“$2^n-1$ 是素数”，只否定待证结论“$n$ 是素数”。先排除 $n=1$ 后，才能把“不为素数”解释为“是合数”。写出因式分解还不够，必须说明两个因子都是大于 $1$ 的整数。这只证明了下标为素数是必要条件，并不能倒过来断言“素数下标一定产生梅森素数”。</p>`
  },
  {
    id: "q-ch4-3",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2024-25 Exam Q1d (Triplet Primes p, p+2, p+4)",
    sourceTagZh: "2024-25 真题 Q1d（三生素数 p, p+2, p+4 唯一性证明）",
    questionEn: String.raw`<p>$3, 5, 7$ is a list of three primes of the form $p, p+2, p+4$. Prove that there are no other "triplet primes" of this form. [5]</p>`,
    questionZh: String.raw`<p>$3, 5, 7$ 是一组形如 $p, p+2, p+4$ 的三个素数。证明不存在其他形如 $p, p+2, p+4$ 的“三生素数（triplet primes）”。 [5分]</p>`,
    hintEn: String.raw`By the Division Theorem (or congruence mod 3), any integer $p$ can be written as $p = 3k, 3k+1$, or $3k+2$. Check which of $p, p+2, p+4$ is divisible by 3 in each case!`,
    hintZh: String.raw`利用带余除法（或模 3 同余），将任意正整数 $p$ 按除以 $3$ 的余数分为三类：$p = 3k,\; 3k+1,\; 3k+2$，观察每一种情况下 $p, p+2, p+4$ 哪一个必被 $3$ 整除！`,
    answerShortEn: String.raw`In every case mod 3, one of $p, p+2, p+4$ is a multiple of 3; since 3 is the only prime multiple of 3, $p$ must be 3.`,
    answerShortZh: String.raw`无论 $p \bmod 3$ 余几，$p, p+2, p+4$ 中必有一个是 3 的倍数；而既是 3 的倍数又是素数的只有 3，故 $p=3$。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> Let $p \in \mathbb{N}$ be such that $p, p+2, p+4$ are all prime. By the Division Theorem (Theorem 5.4) with $d = 3$, there exist $q, r \in \mathbb{Z}$ with $r \in \{0, 1, 2\}$ such that $p = 3q + r$. We consider the three possible cases:</p>
    <ul>
      <li><strong>Case 1 ($r = 0$, so $p = 3q$):</strong> Then $3 \mid p$. Since $p$ is prime and its only positive divisors are $1$ and $p$, we must have $p = 3$, which gives the triplet $3, 5, 7$.</li>
      <li><strong>Case 2 ($r = 1$, so $p = 3q + 1$):</strong> Then $p + 2 = (3q + 1) + 2 = 3(q + 1)$, so $3 \mid (p + 2)$. Since $p$ is prime, $p \ge 2$, so $p + 2 > 3$, $p + 2$ has a proper factor $3$ and is composite, contradiction!</li>
      <li><strong>Case 3 ($r = 2$, so $p = 3q + 2$):</strong> Then $p + 4 = (3q + 2) + 4 = 3(q + 2)$, so $3 \mid (p + 4)$. Since $p \ge 2 \implies p + 4 \ge 6 > 3$, $p + 4$ is composite, contradiction!</li>
    </ul>
    <p>Therefore, $p = 3$ is the only solution, and there are no other prime triplets of the form $p, p+2, p+4$. $\square$</p>`,
    solutionZh: String.raw`<p><strong>考场 5 分满分证明：</strong> 设 $p \in \mathbb{N}$ 使得 $p, p+2, p+4$ 均为素数。由带余除法定理（定理 5.4，取除数 $d = 3$），$p$ 可表示为 $p = 3q + r$，其中商 $q \in \mathbb{Z}$，余数 $r \in \{0, 1, 2\}$。分三种情况讨论：</p>
    <ul>
      <li><strong>情况 1（$r = 0$，即 $p = 3q$）：</strong> 此时 $3 \mid p$。因为 $p$ 是素数，其正因子只有 $1$ 和 $p$，故必有 $p = 3$，对应唯一的三生素数 $3, 5, 7$。</li>
      <li><strong>情况 2（$r = 1$，即 $p = 3q + 1$）：</strong> 此时 $p + 2 = 3q + 3 = 3(q + 1)$，故 $3 \mid (p + 2)$。又因为 $p \ge 2 \implies p + 2 \ge 4 > 3$，所以 $p + 2$ 是大于 $3$ 的 $3$ 的倍数（合数），与 $p+2$ 为素数矛盾！</li>
      <li><strong>情况 3（$r = 2$，即 $p = 3q + 2$）：</strong> 此时 $p + 4 = 3q + 6 = 3(q + 2)$，故 $3 \mid (p + 4)$。又因 $p \ge 2 \implies p + 4 \ge 6 > 3$，故 $p + 4$ 为合数，矛盾！</li>
    </ul>
    <p>综上所述，除了 $3, 5, 7$ 之外，不存在其他形如 $p, p+2, p+4$ 的三生素数。 $\square$</p>`
  },
  {
    id: "q-ch4-4",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Generalization of Theorem 4.8 (a^n - 1 Prime)",
    sourceTagZh: "定理 4.8 经典拔高变式：证明若 a^n - 1 是素数则必有 a = 2 且 n 为素数",
    questionEn: String.raw`<p>Let $a, n \in \mathbb{N}$ with $a \ge 2$ and $n \ge 2$. Prove that if $a^n - 1$ is a prime number, then $a = 2$ and $n$ is a prime number.</p>`,
    questionZh: String.raw`<p>设自然数 $a, n \in \mathbb{N}$ 满足 $a \ge 2$ 且 $n \ge 2$。证明：如果 $a^n - 1$ 是素数，则必有 $a = 2$ 且 $n$ 是素数。</p>`,
    hintEn: String.raw`First use $a^n - 1 = (a - 1)(a^{n-1} + a^{n-2} + \dots + 1)$ to show $a - 1 = 1 \implies a = 2$; then apply Theorem 4.8!`,
    hintZh: String.raw`第一步：对 $a^n - 1 = (a - 1)(a^{n-1} + \dots + a + 1)$ 因式分解，因为第二项 $> 1$ 且 $a^n - 1$ 为素数，第一项必为 $a - 1 = 1 \implies a = 2$；第二步：直接套用定理 4.8！`,
    answerShortEn: String.raw`Since $(a-1) \mid (a^n-1)$ and $a^{n-1}+\dots+1 > 1$, primality forces $a - 1 = 1 \implies a = 2$; then Theorem 4.8 gives $n$ prime.`,
    answerShortZh: String.raw`由 $a^n - 1 = (a-1)(a^{n-1}+\dots+1)$ 为素数迫使 $a - 1 = 1 \implies a = 2$，再由定理 4.8 知 $n$ 为素数。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> Suppose $a \ge 2, n \ge 2$ and $a^n - 1$ is prime.</p>
    <ol>
      <li><strong>Proof that $a = 2$:</strong> By the identity $t^n - 1 = (t - 1)(t^{n-1} + t^{n-2} + \dots + t + 1)$ with $t = a$:
      $$a^n - 1 = (a - 1)\left(a^{n-1} + a^{n-2} + \dots + a + 1\right).$$
      Since $a \ge 2$ and $n \ge 2$, the second factor satisfies $a^{n-1} + \dots + 1 \ge a + 1 \ge 3 > 1$. Since $a^n - 1$ is prime, its only positive factors are $1$ and $a^n - 1$, so the first factor must equal $1$:
      $$a - 1 = 1 \implies a = 2.$$</li>
      <li><strong>Proof that $n$ is prime:</strong> Since $a = 2$, $2^n - 1$ is prime. By the contrapositive of Theorem 4.8, $n$ must be prime. $\square$</li>
    </ol>`,
    solutionZh: String.raw`<p><strong>证明：</strong> 设 $a \ge 2, n \ge 2$ 且 $a^n - 1$ 为素数。</p>
    <ol>
      <li><strong>先证 $a = 2$：</strong> 利用恒等式 $a^n - 1 = (a - 1)(a^{n-1} + a^{n-2} + \dots + a + 1)$。因为 $a \ge 2$ 且 $n \ge 2$，第二个括号满足 $a^{n-1} + \dots + 1 \ge a + 1 \ge 3 > 1$。由于 $a^n - 1$ 是素数，其正因子只有 $1$ 和它自身，故第一个括号必等于 $1$：
      $$a - 1 = 1 \implies a = 2.$$</li>
      <li><strong>再证 $n$ 是素数：</strong> 由 $a = 2$ 知 $2^n - 1$ 是素数。根据讲义定理 4.8 的逆否命题，若 $n$ 为合数则 $2^n - 1$ 为合数，故 $n$ 必为素数。 $\square$</li>
    </ol>`
  },
  {
    id: "q-ch4-5",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Fermat Primes Extension (When is 2^n + 1 Prime?)",
    sourceTagZh: "费马素数衍生证明：若 2^n + 1 是素数，则 n 必为 2 的幂",
    questionEn: String.raw`<p>Let $n \in \mathbb{N}$. Prove that if $2^n + 1$ is a prime number, then $n$ cannot have any odd factor $b > 1$ (and therefore $n$ must be a power of $2$, i.e., $n = 2^k$ for some $k \in \mathbb{N}_0$).<br/>
    [Hint: For any odd integer $b \ge 3$, $t^b + 1 = (t + 1)(t^{b-1} - t^{b-2} + \dots - t + 1)$.]</p>`,
    questionZh: String.raw`<p>设 $n \in \mathbb{N}$。证明：如果 $2^n + 1$ 是素数，则 $n$ 不能含有任何大于 $1$ 的奇因子 $b > 1$（从而 $n$ 必然是 $2$ 的幂，即 $n = 2^k,\; k \in \mathbb{N}_0$）。<br/>
    [提示：对任意奇数 $b \ge 3$，有恒等式 $t^b + 1 = (t + 1)(t^{b-1} - t^{b-2} + \dots - t + 1)$。]</p>`,
    hintEn: String.raw`Suppose $n = ab$ where $b \ge 3$ is odd. Set $t = 2^a$ in the hint!`,
    hintZh: String.raw`反设 $n = ab$，其中 $b \ge 3$ 为奇数。在提示恒等式中令 $t = 2^a$，则 $2^n + 1 = (2^a)^b + 1$ 可分解出真因子 $2^a + 1$！`,
    answerShortEn: String.raw`If $n = ab$ with $b \ge 3$ odd, then $(2^a + 1) \mid (2^{ab} + 1)$ with $1 < 2^a + 1 < 2^n + 1$.`,
    answerShortZh: String.raw`若 $n = ab$ 含奇因子 $b \ge 3$，令 $t = 2^a$ 得 $(2^a + 1) \mid (2^n + 1)$ 且 $1 < 2^a + 1 < 2^n + 1$，矛盾。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> Suppose for a contradiction that $2^n + 1$ is prime, and $n$ has an odd factor $b > 1$ (so $b \ge 3$ is odd). Then $n = ab$ for some $a \in \mathbb{N}$. Applying the identity
    $$t^b + 1 = (t + 1)\left(t^{b-1} - t^{b-2} + \dots - t + 1\right)$$
    with $t = 2^a$, we get:
    $$2^n + 1 = (2^a)^b + 1 = (2^a + 1)\left(2^{a(b-1)} - 2^{a(b-2)} + \dots - 2^a + 1\right).$$
    Since $a \ge 1$ and $b \ge 3$, we have $1 < 2^a + 1 \le 2^{n/3} + 1 < 2^n + 1$. Thus $2^a + 1$ is a proper factor of $2^n + 1$, contradicting that $2^n + 1$ is prime! Since $n$ has no odd prime factors, by the Fundamental Theorem of Arithmetic $n = 2^k$ for some $k \in \mathbb{N}_0$. $\square$</p>`,
    solutionZh: String.raw`<p><strong>证明：</strong> 反设 $2^n + 1$ 是素数，但 $n$ 含有大于 1 的奇因子 $b \ge 3$，即 $n = ab$ $(a \in \mathbb{N})$。在奇次幂和恒等式
    $$t^b + 1 = (t + 1)\left(t^{b-1} - t^{b-2} + \dots - t + 1\right)$$
    中取 $t = 2^a$，得：
    $$2^n + 1 = (2^a)^b + 1 = (2^a + 1)\left(2^{a(b-1)} - 2^{a(b-2)} + \dots - 2^a + 1\right).$$
    因为 $a \ge 1$ 且 $b \ge 3$，第一个因子满足 $1 < 3 \le 2^a + 1 < 2^{ab} + 1 = 2^n + 1$。这说明 $2^n + 1$ 是合数，与题设矛盾！因此 $n$ 不含任何奇素因子，只能是 $2$ 的幂 $n = 2^k$（这也解释了为什么讲义例 2.7 中的费马数必须写成 $F_k = 2^{2^k} + 1$！）。 $\square$</p>`
  },
  {
    id: "q-ch4-6",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Lecture Notes Section 4.2 Extension (Factoring 2^12 - 1 & 2^14 - 1)",
    sourceTagZh: "讲义 4.2 节方法应用：无计算器分解 2^12 - 1 与 2^14 - 1",
    questionEn: String.raw`<p>Without using a calculator, find the complete prime factorisation of:</p>
    <p>(a) $2^{12} - 1 = 4095$ &nbsp;&nbsp;&nbsp;&nbsp; (b) $2^{14} - 1 = 16383$</p>`,
    questionZh: String.raw`<p>在不借助计算器的情况下，求出下列梅森数的完整素因数分解：</p>
    <p>(a) $2^{12} - 1 = 4095$ &nbsp;&nbsp;&nbsp;&nbsp; (b) $2^{14} - 1 = 16383$</p>`,
    hintEn: String.raw`Use $a^2 - b^2 = (a-b)(a+b)$ first: $2^{12} - 1 = (2^6 - 1)(2^6 + 1) = 63 \times 65$, and $2^{14} - 1 = (2^7 - 1)(2^7 + 1) = 127 \times 129$!`,
    hintZh: String.raw`先用平方差公式：$2^{12}-1 = (2^6-1)(2^6+1) = 63 \times 65$，$2^{14}-1 = (2^7-1)(2^7+1) = 127 \times 129$！`,
    answerShortEn: String.raw`(a) $3^2 \cdot 5 \cdot 7 \cdot 13$; (b) $3 \cdot 43 \cdot 127$.`,
    answerShortZh: String.raw`(a) $3^2 \cdot 5 \cdot 7 \cdot 13$；(b) $3 \cdot 43 \cdot 127$。`,
    solutionEn: String.raw`<p><strong>(a)</strong> By difference of squares:
    $$2^{12} - 1 = (2^6 - 1)(2^6 + 1) = (2^3 - 1)(2^3 + 1)(64 + 1) = 7 \cdot 9 \cdot 65 = 7 \cdot 3^2 \cdot (5 \cdot 13) = \mathbf{3^2 \cdot 5 \cdot 7 \cdot 13}.$$
    <strong>(b)</strong> Similarly:
    $$2^{14} - 1 = (2^7 - 1)(2^7 + 1) = 127 \cdot 129 = 127 \cdot (3 \cdot 43) = \mathbf{3 \cdot 43 \cdot 127},$$
    since $3, 43, 127$ are all prime.</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 连续应用平方差公式：
    $$2^{12} - 1 = (2^6 - 1)(2^6 + 1) = (2^3 - 1)(2^3 + 1) \times 65 = 7 \times 9 \times (5 \times 13) = \mathbf{3^2 \cdot 5 \cdot 7 \cdot 13}.$$
    <strong>(b)</strong> 同样先用平方差公式：
    $$2^{14} - 1 = (2^7 - 1)(2^7 + 1) = 127 \times 129 = 127 \times (3 \times 43) = \mathbf{3 \cdot 43 \cdot 127},$$
    其中 $3, 43, 127$ 均为素数。</p>`
  },
  {
    id: "q-ch4-7",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Theorem 4.11 Extension (Prime Gaps)",
    sourceTagZh: "讲义定理 4.11 拓展：构造连续合数序列的减法变式",
    questionEn: String.raw`<p>(a) Use the construction of Theorem 4.11 to write down 5 consecutive natural numbers that are all composite, and specify a proper factor for each.</p>
    <p>(b) Let $n \in \mathbb{N}$ with $n \ge 3$, and let $m = n + 1$. Prove that the $n$ consecutive natural numbers
    $$m! - 2,\; m! - 3,\; m! - 4,\; \dots,\; m! - m$$
    also contain no prime numbers.</p>`,
    questionZh: String.raw`<p>(a) 利用讲义定理 4.11 的构造方法，写出 5 个连续的合数，并指明每个数的真因子。</p>
    <p>(b) 设自然数 $n \ge 3$，令 $m = n + 1$。证明以下 $n$ 个连续自然数：
    $$m! - 2,\; m! - 3,\; m! - 4,\; \dots,\; m! - m$$
    同样不包含任何素数。</p>`,
    hintEn: String.raw`For (a), take $m = 5 + 1 = 6$, so $6! = 720$, giving $722, 723, 724, 725, 726$. For (b), show $i \mid (m! - i)$ and $m! - i > i$ for $m \ge 4$.`,
    hintZh: String.raw`(a) 取 $m = 5 + 1 = 6$，$6! = 720$，即 $722, 723, 724, 725, 726$；(b) 对每个 $2 \le i \le m$，提取公因子 $i$ 并说明 $m! - i > i$！`,
    answerShortEn: String.raw`(a) $722, 723, 724, 725, 726$ (divisible by $2, 3, 4, 5, 6$); (b) $m! - i = i(\frac{m!}{i} - 1)$ with $\frac{m!}{i} - 1 \ge 2 > 1$.`,
    answerShortZh: String.raw`(a) $722\sim 726$（分别被 $2,3,4,5,6$ 整除）；(b) $m! - i = i(\frac{m!}{i} - 1)$ 且当 $m \ge 4$ 时两因子均 $> 1$。`,
    solutionEn: String.raw`<p><strong>(a)</strong> Let $m = 5 + 1 = 6$, so $m! = 6! = 720$. The 5 consecutive numbers are:
    $$720 + 2 = 722 \; (2 \mid 722), \quad 723 \; (3 \mid 723), \quad 724 \; (4 \mid 724), \quad 725 \; (5 \mid 725), \quad 726 \; (6 \mid 726).$$
    <strong>(b) Proof:</strong> For each $i \in \{2, 3, \dots, m\}$, since $i$ appears in the product $m! = 1 \cdot 2 \cdots m$, we have:
    $$m! - i = i \cdot \left(1 \cdot 2 \cdots (i-1)(i+1)\cdots m - 1\right).$$
    Since $n\ge3$, $m=n+1\ge4$. For $2\le i\le m$, $\frac{m!}{i}\ge(m-1)!\ge6$, so $m!-i=i(\frac{m!}{i}-1)$ is a product of two integers greater than $1$. Thus every listed number is composite. The restriction is necessary: for $n=2$, $m=3$ gives $3!-3=3$, which is prime. $\square$</p>
    <p><strong>From five numbers to any prescribed length:</strong> Given a positive integer $r$, put $M=(r+1)!$. Then $M+2,M+3,\ldots,M+(r+1)$ are exactly $r$ consecutive composite numbers: for each $2\le j\le r+1$, $j\mid M+j$ and $1 < j < M+j$. For the five-number example, the proper factors are $2,3,4,5,6$ respectively; a proper factor need not itself be prime. The positive-offset construction works even for $r=1,2$, unlike the negative-offset variant in (b), whose bound must still be checked.</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 取 $m = 5 + 1 = 6$，则 $6! = 720$，得到 5 个连续合数：
    $$722 = 2 \times 361,\quad 723 = 3 \times 241,\quad 724 = 4 \times 181,\quad 725 = 5 \times 145,\quad 726 = 6 \times 121.$$
    <strong>(b) 证明与细节辨析：</strong> 对每个 $2 \le i \le m$，提取公因子 $i$ 得：
    $$m! - i = i \cdot \left(\frac{m!}{i} - 1\right).$$
    要使 $m! - i$ 是合数，第二个因子 $\frac{m!}{i} - 1$ 必须严格大于 $1$（即 $\frac{m!}{i} \ge 3$）。当 $m \ge 4$（即 $n \ge 3$）时，$\frac{m!}{i} \ge \frac{m!}{m} = (m-1)! \ge 3! = 6 \ge 3$，故 $\frac{m!}{i} - 1 \ge 5 > 1$，从而所有 $m! - i$ 均为合数！（注：这正好展示了为什么讲义定理 4.11 选用加法 $m! + i$ 而不是减法 $m! - i$——因为 $m! + i$ 对 $n=2, m=3$ 时 $3!+2=8, 3!+3=9$ 依然全是合数，而减法在 $n=2, m=3$ 时 $3!-3=3$ 是素数！）</p>
    <p><strong>从连续五个推广到任意指定长度：</strong> 给定正整数 $r$，令 $M=(r+1)!$，则 $M+2,M+3,\ldots,M+(r+1)$ 恰好是 $r$ 个连续合数：对每个 $2\le j\le r+1$，都有 $j\mid M+j$ 且 $1 < j < M+j$。本题五个数的真因子依次为 $2,3,4,5,6$；真因子本身不必是素数。注意，这个“加上偏移量”的构造在 $r=1,2$ 时也成立，但 (b) 中“减去偏移量”的变式仍然要单独检查下界！</p>`
  },
  {
    id: "q-ch4-8",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Euclid's Theorem 4.10 Variation (Primes of Form 4k + 3)",
    sourceTagZh: "欧几里得定理 4.10 经典变式：证明形如 4k + 3 的素数有无穷多个",
    questionEn: String.raw`<p>Adapt Euclid's proof of Theorem 4.10 to prove that there are infinitely many prime numbers of the form $4k + 3$ ($k \in \mathbb{N}_0$).<br/>
    [Hint: Suppose $p_1, p_2, \dots, p_r$ are all primes of the form $4k+3$, and consider $N = 4p_1 p_2 \cdots p_r - 1$. Show that the product of integers of the form $4k+1$ is again of the form $4k+1$, so $N$ must have at least one prime factor of the form $4k+3$.]</p>`,
    questionZh: String.raw`<p>仿照讲义定理 4.10（欧几里得定理）的反证法，证明：形如 $4k + 3$ $(k \in \mathbb{N}_0)$ 的素数有无穷多个。<br/>
    [提示：反设形如 $4k+3$ 的素数只有有限个 $p_1, p_2, \dots, p_r$，构造 $N = 4p_1 p_2 \cdots p_r - 1 = 4(p_1\cdots p_r - 1) + 3$，说明 $N$ 必含至少一个形如 $4k+3$ 的素因子。]</p>`,
    hintEn: String.raw`Every odd prime is either $4k+1$ or $4k+3$. If all prime factors of $N$ were of the form $4k+1$, their product $N$ would also be $\equiv 1 \pmod 4$, contradicting $N \equiv -1 \equiv 3 \pmod 4$!`,
    hintZh: String.raw`任何奇素数除以 4 余数只能是 $1$ 或 $3$。由于 $(4a+1)(4b+1) = 4(4ab+a+b)+1$，若 $N$ 的所有素因子都是 $4k+1$ 型，则 $N$ 也必为 $4k+1$ 型，与 $N = 4p_1\cdots p_r - 1$ 矛盾！`,
    answerShortEn: String.raw`$N = 4p_1\cdots p_r - 1$ is odd and $\equiv 3 \pmod 4$, so it has a prime factor $q \equiv 3 \pmod 4$, which cannot be any $p_i$.`,
    answerShortZh: String.raw`$N = 4p_1\cdots p_r - 1$ 为 $4k+3$ 型奇数，必含某个 $4k+3$ 型素因子 $q$，而 $q \mid N \implies q \neq p_i$，矛盾。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> Suppose for a contradiction that there are only finitely many primes of the form $4k + 3$, say $p_1, p_2, \dots, p_r$. Consider the integer:
    $$N = 4p_1 p_2 \cdots p_r - 1 = 4(p_1 p_2 \cdots p_r - 1) + 3.$$
    <ol>
      <li>Since $N$ is odd, all prime factors of $N$ are odd primes, hence each prime factor is either of the form $4k + 1$ or $4k + 3$.</li>
      <li>Observe that the product of two integers of the form $4k + 1$ is $(4a + 1)(4b + 1) = 4(4ab + a + b) + 1$, which is again of the form $4k + 1$. Thus, if <em>all</em> prime factors of $N$ were of the form $4k + 1$, their product $N$ would be of the form $4k + 1$, contradicting $N = 4(p_1\cdots p_r - 1) + 3$!</li>
      <li>Hence $N$ must have at least one prime factor $q$ of the form $4k + 3$. Since $p_1, \dots, p_r$ is the complete list of such primes, $q = p_i$ for some $i \in \{1, \dots, r\}$.</li>
      <li>Then $p_i \mid N$ and $p_i \mid 4p_1 \cdots p_r$, so $p_i$ divides $4p_1 \cdots p_r - N = 1$, which is impossible!</li>
    </ol>
    <p>Thus there are infinitely many primes of the form $4k + 3$. $\square$</p>`,
    solutionZh: String.raw`<p><strong>证明：</strong> 反设形如 $4k + 3$ 的素数只有有限个，记为 $p_1, p_2, \dots, p_r$。构造正整数：
    $$N = 4p_1 p_2 \cdots p_r - 1 = 4(p_1 p_2 \cdots p_r - 1) + 3.$$
    <ol>
      <li>因为 $N$ 是大于 1 的奇数，其所有素因子都是奇素数，故每个素因子必属于 $4k+1$ 型或 $4k+3$ 型之一。</li>
      <li>由于两个 $4k+1$ 型整数的乘积 $(4a+1)(4b+1) = 4(4ab+a+b)+1$ 仍为 $4k+1$ 型，如果 $N$ 的所有素因子全都是 $4k+1$ 型，则它们的乘积 $N$ 也必为 $4k+1$ 型，这与 $N$ 是 $4k+3$ 型矛盾！</li>
      <li>因此，$N$ 必含有至少一个形如 $4k+3$ 的素因子 $q$。由假设知必有 $q = p_i$（某个 $1 \le i \le r$）。</li>
      <li>既然 $p_i \mid N$ 且 $p_i \mid 4p_1 \cdots p_r$，则 $p_i \mid (4p_1 \cdots p_r - N) = 1$，矛盾！</li>
    </ol>
    <p>故形如 $4k + 3$ 的素数有无穷多个。 $\square$</p>`
  },
  {
    id: "q-ch4-9",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Divisibility of p^2 - 1 by 24 for Primes p > 3",
    sourceTagZh: "素数平方性质证明：对任意大于 3 的素数 p，必有 24 | (p^2 - 1)",
    questionEn: String.raw`<p>Prove that for every prime number $p > 3$, $24 \mid (p^2 - 1)$.</p>`,
    questionZh: String.raw`<p>证明：对任意满足 $p > 3$ 的素数 $p$，都有 $24 \mid (p^2 - 1)$。</p>`,
    hintEn: String.raw`Factor $p^2 - 1 = (p - 1)(p + 1)$. Since $p$ is odd, $p-1$ and $p+1$ are two consecutive even integers (so $8$ divides their product!), and among the 3 consecutive integers $p-1, p, p+1$, one is divisible by $3$ (and $3 \nmid p$)!`,
    hintZh: String.raw`因式分解 $p^2 - 1 = (p - 1)(p + 1)$。因为 $p > 3$ 是奇素数，故 $p-1$ 与 $p+1$ 是两个连续偶数（乘积必被 $2 \times 4 = 8$ 整除）；且连续三数 $p-1, p, p+1$ 中必有一数被 $3$ 整除，而 $3 \nmid p$！`,
    answerShortEn: String.raw`$p-1, p+1$ are consecutive even integers so $8 \mid (p^2-1)$; $3 \nmid p$ so $3 \mid (p-1)(p+1)$; since $\gcd(3,8)=1$, $24 \mid (p^2-1)$.`,
    answerShortZh: String.raw`$8 \mid (p-1)(p+1)$ 且 $3 \mid (p-1)(p+1)$，由 $\text{hcf}(3,8)=1$ 得 $24 \mid (p^2-1)$。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> Write $p^2 - 1 = (p - 1)(p + 1)$.</p>
    <ul>
      <li><strong>Divisibility by $8$:</strong> Since $p > 3$ is prime, $p$ is odd, so $p - 1$ and $p + 1$ are two consecutive even integers. Out of any two consecutive even integers, one is a multiple of $2$ and the other is a multiple of $4$, so their product is divisible by $2 \times 4 = 8$, i.e., $8 \mid (p^2 - 1)$.</li>
      <li><strong>Divisibility by $3$:</strong> Among the three consecutive integers $p - 1, p, p + 1$, exactly one is divisible by $3$. Since $p > 3$ is prime, $3 \nmid p$, so $3 \mid (p - 1)$ or $3 \mid (p + 1)$. Hence $3 \mid (p - 1)(p + 1) = p^2 - 1$.</li>
      <li>Since $\text{hcf}(3, 8) = 1$, by Lemma 6.18(a), $3 \times 8 = 24 \mid (p^2 - 1)$. $\square$</li>
    </ul>`,
    solutionZh: String.raw`<p><strong>证明：</strong> 将原式因式分解为 $p^2 - 1 = (p - 1)(p + 1)$。</p>
    <ul>
      <li><strong>被 $8$ 整除：</strong> 因为 $p > 3$ 是素数，必为奇数，从而 $p - 1$ 与 $p + 1$ 是两个连续偶数。两个连续偶数中必有一个是 $4$ 的倍数、另一个是 $2$ 的倍数，故它们的乘积必被 $2 \times 4 = 8$ 整除，即 $8 \mid (p^2 - 1)$。</li>
      <li><strong>被 $3$ 整除：</strong> 在三个连续整数 $p - 1, p, p + 1$ 中，必有一个是 $3$ 的倍数。因为 $p > 3$ 是素数，故 $3 \nmid p$，从而 $3$ 必整除 $p - 1$ 或 $p + 1$，故 $3 \mid (p - 1)(p + 1) = p^2 - 1$。</li>
      <li>因为 $\text{hcf}(3, 8) = 1$，由引理 6.18(a) 立得 $24 \mid (p^2 - 1)$。 $\square$</li>
    </ul>`
  },
  {
    id: "q-ch4-10",
    type: "tf",
    difficulty: "easy",
    sourceTagEn: "Prime Generating Polynomials Counterexample (Euler's Polynomial)",
    sourceTagZh: "素数生成多项式经典反例辨析（欧拉素数多项式 n^2 + n + 41）",
    questionEn: String.raw`<p>Consider the conjecture: <em>"For every natural number $n \in \mathbb{N}$, the integer $f(n) = n^2 + n + 41$ is a prime number."</em></p>
    <p>Is this conjecture True or False? Justify your answer.</p>`,
    questionZh: String.raw`<p>考察著名猜想：<em>“对每一个自然数 $n \in \mathbb{N}$，整数 $f(n) = n^2 + n + 41$ 都是素数。”</em></p>
    <p>该猜想是真（True）还是假（False）？请给出理由或具体反例。</p>`,
    hintEn: String.raw`You don't need to test $n=1, 2, \dots, 39$ (which are all prime!)—just plug in $n = 41$ (or $n = 40$)!`,
    hintZh: String.raw`千万不要从 $n=1, 2, 3$ 开始挨个试（前 39 项全是素数！）——直接看常数项 $41$，代入 $n = 41$（或 $n = 40$）！`,
    answerShortEn: String.raw`False! Counterexample: for $n = 41$, $f(41) = 41^2 + 41 + 41 = 41 \times 43$ is composite (also $f(40) = 41^2$).`,
    answerShortZh: String.raw`假（False）！反例：取 $n = 41$，则 $f(41) = 41^2 + 41 + 41 = 41 \times 43$ 为合数（或取 $n = 40$ 得 $f(40) = 41^2$）。`,
    solutionEn: String.raw`<p><strong>False!</strong> Counterexample: Take $n = 41 \in \mathbb{N}$ (or $n = 40$). Then:
    $$f(41) = 41^2 + 41 + 41 = 41(41 + 1 + 1) = 41 \times 43,$$
    and for $n = 40$, $f(40) = 40^2 + 40 + 41 = 40(40 + 1) + 41 = 41 \times 41 = 41^2$. Since both are composite, the conjecture is False.</p>`,
    solutionZh: String.raw`<p><strong>False（假）！</strong> 具体反例：直接取 $n = 41 \in \mathbb{N}$，则：
    $$f(41) = 41^2 + 41 + 41 = 41 \times (41 + 1 + 1) = 41 \times 43,$$
    显然是合数（同理取 $n = 40$ 时，$f(40) = 40(40+1) + 41 = 41^2 = 1681$ 也是合数）。这再次印证了讲义第 4 章的核心思想：哪怕一个猜想对前 39 个自然数全都成立，也不能代替严谨的数学证明！</p>`
  },
  {
    id: "q-ch4-11",
    type: "proof",
    difficulty: "easy",
    sourceTagEn: "Trial Division Bound for Primality Testing",
    sourceTagZh: "素数判定的平方根上界定理证明与应用",
    questionEn: String.raw`<p>(a) Prove that if $n \in \mathbb{N}$ ($n > 1$) is a composite number, then $n$ has a factor $a \in \mathbb{N}$ satisfying $1 < a \le \sqrt{n}$ (and hence a prime factor $p \le \sqrt{n}$).</p>
    <p>(b) Use (a) to determine without a calculator whether $221$ and $223$ are prime or composite.</p>`,
    questionZh: String.raw`<p>(a) 证明：若自然数 $n > 1$ 是合数，则 $n$ 必存在满足 $1 < a \le \sqrt{n}$ 的正因子 $a$（从而必存在素因子 $p \le \sqrt{n}$）。</p>
    <p>(b) 利用 (a) 的结论，在无计算器条件下判断 $221$ 与 $223$ 是素数还是合数。</p>`,
    hintEn: String.raw`If $n = ab$ with $a > \sqrt{n}$ and $b > \sqrt{n}$, then $ab > \sqrt{n}\sqrt{n} = n$, contradiction! For (b), $\sqrt{223} < \sqrt{225} = 15$, so only check primes $2, 3, 5, 7, 11, 13$.`,
    hintZh: String.raw`(a) 若 $n=ab$ 中 $a, b$ 都大于 $\sqrt{n}$，则 $ab > n$ 矛盾！(b) 因 $\sqrt{223} < \sqrt{225} = 15$，只需检验素数 $2, 3, 5, 7, 11, 13$（注意 $221 = 225 - 4 = 15^2 - 2^2$！）。`,
    answerShortEn: String.raw`$221 = 13 \times 17$ is composite; $223$ is prime.`,
    answerShortZh: String.raw`$221 = 13 \times 17$ 是合数；$223$ 是素数。`,
    solutionEn: String.raw`<p><strong>(a) Proof:</strong> Since $n$ is composite, by Definition 4.5 there exist $a, b \in \mathbb{N}$ with $1 < a, b < n$ such that $n = ab$. Without loss of generality, assume $a \le b$. If $a > \sqrt{n}$, then $b \ge a > \sqrt{n}$, so $n = ab > \sqrt{n}\cdot\sqrt{n} = n$, a contradiction! Thus $1 < a \le \sqrt{n}$, and any prime factor $p$ of $a$ satisfies $p \le a \le \sqrt{n}$ and $p \mid n$.</p>
    <p><strong>(b)</strong> Since $14^2 = 196 < 221 < 223 < 225 = 15^2$, we only need to test prime divisors $p \le 14$, namely $p \in \{2, 3, 5, 7, 11, 13\}$:</p>
    <ul>
      <li>For $221$: Notice $221 = 225 - 4 = 15^2 - 2^2 = (15 - 2)(15 + 2) = 13 \times 17$. Thus <strong>$221$ is composite</strong>.</li>
      <li>For $223$: Not divisible by $2$ (odd), $3$ ($2+2+3=7$), $5$ (ends in 3), $7$ ($223 = 7\times 31 + 6$), $11$ ($2-2+3=3$), or $13$ ($223 = 221 + 2 = 13\times 17 + 2$). Thus <strong>$223$ is prime</strong>.</li>
    </ul>
    <p><strong>Why the trial-division list is exhaustive:</strong> If $223$ were composite, part (a) would force one of the tested primes to divide it. Since none does, primality follows by contradiction. The bound is $p\le\sqrt n$, including equality; for $n=49$, testing only primes strictly below $\sqrt{49}=7$ would miss the factor $7$. A large number of failed trial divisions is not a proof unless the square-root bound has been reached.</p>`,
    solutionZh: String.raw`<p><strong>(a) 证明：</strong> 因 $n$ 为合数，由定义 4.5 存在 $1 < a, b < n$ 使 $n = ab$。不妨设 $a \le b$。若 $a > \sqrt{n}$，则 $b \ge a > \sqrt{n}$，从而 $n = ab > \sqrt{n}\cdot\sqrt{n} = n$，矛盾！故必有 $1 < a \le \sqrt{n}$，且 $a$ 的任一素因子 $p$ 满足 $p \le a \le \sqrt{n}$ 且 $p \mid n$。</p>
    <p><strong>(b)</strong> 因为 $\sqrt{223} < \sqrt{225} = 15$，只需检验不超过 $14$ 的素数 $p \in \{2, 3, 5, 7, 11, 13\}$：</p>
    <ul>
      <li>对 $221$：巧用平方差 $221 = 225 - 4 = 15^2 - 2^2 = (15 - 2)(15 + 2) = 13 \times 17$，故 <strong>$221$ 是合数</strong>；</li>
      <li>对 $223$：$2, 3, 5$ 显然不整除；$223 = 7\times 31 + 6$（不被 7 整除）；$223 = 11\times 20 + 3$（不被 11 整除）；$223 = 221 + 2 = 13\times 17 + 2$（不被 13 整除）。故 <strong>$223$ 是素数</strong>。</li>
    </ul>
    <p><strong>为什么这些试除已经足够？</strong> 假如 $223$ 是合数，由 (a) 必有一个已经列出的素数整除它；逐一排除后即得到矛盾，所以它是素数。上界是 $p\le\sqrt n$，<strong>等号不能漏</strong>：例如 $49$ 的平方根为 $7$，若只检查严格小于 $7$ 的素数，就会漏掉因子 $7$。试了很多次都不能整除，还不等于证明了素性；必须说明平方根范围已被全部覆盖。</p>`
  },
  {
    id: "q-ch4-12",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Euclid's Proof Misconception Check (p_1 p_2 ... p_r + 1)",
    sourceTagZh: "欧几里得定理常见误区辨析：前 r 个素数的乘积加 1 一定是素数吗？",
    questionEn: String.raw`<p>Let $p_1 = 2, p_2 = 3, p_3 = 5, \dots, p_r$ be the first $r$ prime numbers. Determine whether the following statement is True or False: <em>"For every $r \in \mathbb{N}$, the Euclid number $E_r = p_1 p_2 \cdots p_r + 1$ is a prime number."</em></p>`,
    questionZh: String.raw`<p>设 $p_1 = 2, p_2 = 3, p_3 = 5, \dots, p_r$ 为前 $r$ 个素数。判断以下命题的真假并说明理由：<em>“对每一个正整数 $r \in \mathbb{N}$，欧几里得数 $E_r = p_1 p_2 \cdots p_r + 1$ 一定是素数。”</em></p>`,
    hintEn: String.raw`In Theorem 4.10, Euclid ONLY assumed for contradiction that $p_1, \dots, p_r$ were ALL the primes in the universe! In reality there are primes $> p_r$, so $E_r$ can be a product of primes $> p_r$ (e.g. $r = 6$: $2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 + 1 = 30031 = 59 \times 509$).`,
    hintZh: String.raw`仔细阅读讲义定理 4.10 的证明！欧几里得从未声称 $p_1\cdots p_r + 1$ 一定是素数，它只需要拥有一个不在 $\{p_1,\dots,p_r\}$ 中的素因子 $d > p_r$ 即可！当 $r=6$ 时，$E_6 = 30031 = 59 \times 509$ 是合数！`,
    answerShortEn: String.raw`False! Counterexample at $r = 6$: $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30,031 = 59 \times 509$ is composite.`,
    answerShortZh: String.raw`假（False）！当 $r = 6$ 时，$E_6 = 2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 + 1 = 30031 = 59 \times 509$ 是合数。`,
    solutionEn: String.raw`<p><strong>False!</strong> While $E_1 = 3, E_2 = 7, E_3 = 31, E_4 = 211, E_5 = 2311$ happen to be prime, for $r = 6$:
    $$E_6 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30,031 = 59 \times 509,$$
    which is composite! Note why this does NOT contradict Euclid's proof of Theorem 4.10: any prime factor $d$ of $E_r$ cannot be in $\{p_1, \dots, p_r\}$, so $E_r$ always guarantees the existence of at least one prime $d > p_r$ (here $59 > 13$ and $509 > 13$), whether $E_r$ itself is prime or composite!</p>`,
    solutionZh: String.raw`<p><strong>False（假）！</strong> 尽管前 5 项 $E_1=3, E_2=7, E_3=31, E_4=211, E_5=2311$ 恰好都是素数，但当 $r = 6$ 时：
    $$E_6 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30,031 = 59 \times 509$$
    是合数！<br/>
    <strong>深度理解：</strong> 这不仅不与定理 4.10 矛盾，反而帮你彻底读懂了讲义第 40 页为什么欧几里得在证明中写“We choose $1 < d < n$ to be a factor of $n$ that is as small as possible. Then $d$ must be a prime number”——不管 $E_r$ 本身是不是素数，它的最小素因子 $d$ 都绝对不可能在 $\{p_1, \dots, p_r\}$ 中（例如这里的 $d = 59 > 13$），这就足以证明在 $p_r$ 之外一定还有新的素数！</p>`
  },
  {
    id: "q-ch4-feedback-1",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: String.raw`Adapted exercise: Necessary Conditions & Counterexamples`,
    sourceTagZh: String.raw`改编例题：孪生素数的必要条件与逆命题反例`,
    questionEn: String.raw`<p>(a) Suppose $p>3$ and both $p$ and $p+2$ are prime. Prove that $6\mid(p+1)$.</p><p>(b) Is the converse true? In other words, if $p>3$ is prime and $6\mid(p+1)$, must $p+2$ be prime? Justify your answer.</p>`,
    questionZh: String.raw`<p>(a) 设 $p>3$，且 $p$ 与 $p+2$ 均为素数，证明 $6\mid(p+1)$。</p><p>(b) 逆命题是否成立：若 $p>3$ 是素数且 $6\mid(p+1)$，是否必有 $p+2$ 为素数？说明理由。</p>`,
    hintEn: String.raw`Among $p,p+1,p+2$, one is divisible by $3$. Which ones are ruled out by the prime assumptions? For (b), try $p=23$.`,
    hintZh: String.raw`三个连续整数 $p,p+1,p+2$ 中必有一个被 $3$ 整除，素数条件排除了哪两个？(b) 可试 $p=23$。`,
    answerShortEn: String.raw`(a) Both $2$ and $3$ divide $p+1$, hence $6$ does. (b) False: $p=23$, but $p+2=25=5^2$.`,
    answerShortZh: String.raw`(a) $2,3$ 同时整除 $p+1$ 且互素，故 $6\mid(p+1)$；(b) 假，取 $p=23$，但 $p+2=25$ 为合数。`,
    solutionEn: String.raw`<p><strong>(a)</strong> Since $p>3$ is prime, it is odd, so $2\mid(p+1)$. Among three consecutive integers one is divisible by $3$. Neither $p$ nor $p+2$ can be divisible by $3$, because both are primes greater than $3$. Hence $3\mid(p+1)$. Since $2$ and $3$ are coprime, $6\mid(p+1)$.</p><p><strong>(b) The converse is false:</strong> Take $p=23$, which is prime, and note that $p+1=24$ is divisible by $6$. Yet $p+2=25=5\cdot5$ is composite. Every hypothesis of the proposed converse holds, while its conclusion fails. The condition in (a) is necessary, but it does not guarantee a pair of primes. $\square$</p>`,
    solutionZh: String.raw`<p><strong>(a) 证明：</strong> 因为 $p>3$ 是素数，它必为奇数，故 $2\mid(p+1)$。三个连续整数中必有一个被 $3$ 整除；但 $p$ 和 $p+2$ 都是大于 $3$ 的素数，所以均不能被 $3$ 整除，只能有 $3\mid(p+1)$。又因 $2,3$ 互素，得到 $6\mid(p+1)$。</p><p><strong>(b) 逆命题为假：</strong> 取素数 $p=23$，则 $p+1=24$ 确实被 $6$ 整除，但 $p+2=25=5\cdot5$ 为合数。这个反例满足逆命题的全部条件，却使结论失败。因此 (a) 只是必要条件，不能保证真的出现一对孪生素数。 $\square$</p>`
  },
  {
    id: "q-ch4-feedback-2",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: String.raw`Adapted exercise: Non-trivial Factors & Exceptional Cases`,
    sourceTagZh: String.raw`改编例题：非平凡因子与不能遗漏的边界情形`,
    questionEn: String.raw`<p>Find all $n\in\mathbb N=\{1,2,3,\ldots\}$ for which $n^4+4$ is prime.</p>`,
    questionZh: String.raw`<p>求所有使 $n^4+4$ 为素数的 $n\in\mathbb N=\{1,2,3,\ldots\}$。</p>`,
    hintEn: String.raw`Write $n^4+4=(n^2+2)^2-(2n)^2$. Check separately when a factor can equal $1$.`,
    hintZh: String.raw`写成 $n^4+4=(n^2+2)^2-(2n)^2$。分解后别忘了单独检查某个因子等于 $1$ 的情形。`,
    answerShortEn: String.raw`Only $n=1$, giving $5$. For $n\ge2$, $(n^2-2n+2)(n^2+2n+2)$ has two integer factors greater than $1$.`,
    answerShortZh: String.raw`仅 $n=1$，此时得到素数 $5$；$n\ge2$ 时可分解为两个大于 $1$ 的整数的乘积。`,
    solutionEn: String.raw`<p><strong>Step 1 (Factorise):</strong> $n^4+4=(n^2+2)^2-(2n)^2=(n^2-2n+2)(n^2+2n+2).$</p><p><strong>Step 2 (Check the factors):</strong> For $n\ge2$, the first factor is $(n-1)^2+1\ge2$, and the second is $(n+1)^2+1>1$. Both are integers greater than $1$, so their product is composite.</p><p><strong>Step 3 (Do not lose the boundary case):</strong> At $n=1$, the two factors are $1$ and $5$. This factorisation does not prove compositeness, because $1$ is not a non-trivial factor; directly, $1^4+4=5$ is prime. Thus $n=1$ is the unique solution. $\square$</p>`,
    solutionZh: String.raw`<p><strong>第一步（因式分解）：</strong> $n^4+4=(n^2+2)^2-(2n)^2=(n^2-2n+2)(n^2+2n+2).$</p><p><strong>第二步（核对因子大小）：</strong> 当 $n\ge2$ 时，第一个因子为 $(n-1)^2+1\ge2$，第二个为 $(n+1)^2+1>1$，所以它们都是大于 $1$ 的整数，乘积必为合数。</p><p><strong>第三步（单独检查边界）：</strong> 当 $n=1$ 时，两个因子变为 $1$ 和 $5$；由于 $1$ 不是非平凡因子，这次分解并不能说明它是合数。直接计算 $1^4+4=5$，确实是素数，因此唯一解为 $n=1$。 $\square$</p>`
  }
];

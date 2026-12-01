/* Course: j1ac | past_exams.js — registered via CourseHub.data("j1ac") */
CourseHub.data("j1ac").pastExams = {
  overview: {
    en: String.raw`<p><strong>J1AC Complete Past Examination &amp; Official Examiner Feedback Archive (2017–2026, No Calculator).</strong> Every paper below is a complete, verbatim question-by-question transcription of the original examination papers with exact official mark allocations <code>[marks]</code>, complete bilingual solutions, and verbatim <strong>Official Examiner Generic Feedback</strong>.</p><p><strong>🧭 2026–27 Syllabus Alignment Badges:</strong> Each question is explicitly tagged with <code>[2026–27 Core Ch 1–6]</code> (Sets, Induction, Complex Numbers, Primes, Integers/Bézout, Modular Arithmetic), <code>[2026–27 Optional Sec 6.9 RSA]</code> (marked <em>optional / not assessed</em> in Lecture Notes p. 80 Remark 6.33), or <code>[Legacy Syllabus]</code> (Permutations $S_n$, Abstract Groups, Combinatorics/Anagrams/Stars-and-Bars, Countability/Equivalence Relations, and Graph Theory). A dedicated <strong>2026–27 Ch 1–6 &amp; Complex Numbers Adapted Practice</strong> tab is also provided at the end.</p>`,
    zh: String.raw`<p><strong>J1AC 历年期末真题原卷与官方考官评卷反馈全集（2017–2026，全程禁用计算器）。</strong>本档案严格对照历年原始试卷与考官评卷总结报告，提供 <strong>2017–2026 共九届期末真题的逐题原貌转录、官方精确分值 <code>[marks]</code>、中英双语满分推导及官方考官评卷反馈（Examiner Generic Feedback）</strong>。</p><p><strong>🧭 2026–27 最新考纲对标标签：</strong>每道真题均显著标注 <code>[2026–27 核心考纲 Ch 1–6]</code>（集合、数学归纳法、复数与多项式、素数、整数与裴蜀定理、模算术与同余）、<code>[2026–27 选学不考 Sec 6.9 RSA]</code>（讲义第 80 页 Remark 6.33 明确标注期末不考）或 <code>[旧版大纲拓展]</code>（置换群 $S_n$、抽象群论、排列组合/隔板法、无穷可数性/等价关系、图论），并在末尾附有 <strong>2026–27 新考纲第 3 章复数与核心题型专项练习卷</strong>。</p>`
  },

  papers: [
    {
      year: '2025-26',
      titleShort: '2025–26 Exam + Feedback',
      titleEn: '2025–2026 J1AC Final Examination & Official Examiner Feedback (3 Hours · 100 Marks)',
      titleZh: '2025–2026 学年 J1AC 期末真题原卷与官方评卷反馈 (3 小时 · 满分 100 分)',
      summaryEn: '4 compulsory questions (25 marks each, 100 marks total): Q1 FLT 5^2022 mod 11 [3], True/False + Counterexample (coprime transitivity, square product, Mersenne 2^n-1 converse & contrapositive) [8], hcf(751,502) [6] & 24 | n(n+1)(n+2)(n+3) [8]; Q2 Last digit of 97^2025 [3], Group theory MCQ [3], S_n cycle True/False [8], CRT mod 3,4,5 [6] & f^2026 in S_8 [5]; Q3 Binomial C(27,2) & C(1001,999) [6], Set/Combinatorics/Countability 7-statement selection [6], Countability of Q [7] & Binomial sum 3^n [6]; Q4 Graph Theory MCQs [6], |E(K_8)| [4] & copies of K_{s,t} in K_n [15]. Includes verbatim 2025–26 General Feedback.',
      summaryZh: '四道必答大题（每题 25 分，满分 100 分）：Q1 5^2022 mod 11 [3]、四大数论命题正误与反例（互素传递性、平方乘积、梅森素数正逆命题）[8]、欧几里得算法 hcf(751,502) [6] 与连续四整数被 24 整除证明 [8]；Q2 97^2025 个位数 [3]、群论单选题 [3]、置换群轮换正误与反例 [8]、中国剩余定理 CRT (mod 3,4,5) [6] 与 S_8 中 f^2026 [5]；Q3 二项式系数 C(27,2) 与 C(1001,999) [6]、集合/组合/可数性七选二 [6]、有理数集 Q 可数无穷证明 [7] 与二项式求和 3^n [6]；Q4 图论三道单选 [6]、完全图 K_8 边数 [4] 与 K_n 中完全二部子图 K_{s,t} 计数（分 s≠t 与 s=t 两类讨论）[15]。含 2025–26 官方评卷反馈全文。',
      questions: [
        {
          qNum: 'Question 1 (a)–(d)',
          topicEn: '[2026–27 Core Ch 2, Ch 4, Ch 5 & Ch 6] Fermat’s Little Theorem, Number Theory True/False Counterexamples, Euclidean Algorithm hcf(751, 502) & 24 | n(n+1)(n+2)(n+3)',
          topicZh: '[2026–27 核心考纲 Ch 2, 4, 5, 6] 费马小定理、数论命题正误与反例、欧几里得算法 hcf(751, 502) 与四个连续正整数乘积被 24 整除',
          marks: '25 marks: (a)3 (b)8 (c)6 (d)8',
          questionEn: String.raw`<p><strong>1. (a)</strong> What is the remainder of $5^{2022}$ divided by $11$? You do not need to justify your answer.<br/>A) $1$ &emsp; B) $2$ &emsp; C) $3$ &emsp; D) $4$ &emsp; E) $5$ <code>[3]</code></p>
<p><strong>(b)</strong> Determine whether each of the following statements is True or False. If True, you need to provide a brief justification of your answer; If False, give a counterexample: <code>[8]</code></p>
<ul>
  <li><strong>(i)</strong> Let $a, b, c \in \mathbb{N}^+$. If $a$ and $b$ are coprime, $b$ and $c$ are coprime, then $a$ and $c$ are coprime.</li>
  <li><strong>(ii)</strong> Let $a, b \in \mathbb{N}^+$ be such that $ab$ is a perfect square. Then $a$ and $b$ are both perfect squares.</li>
  <li><strong>(iii)</strong> Let $n \in \mathbb{N}^+$. If $n$ is prime, then $2^n - 1$ is prime.</li>
  <li><strong>(iv)</strong> Let $n \in \mathbb{N}^+$ be such that $2^n - 1$ is prime. Then $n$ must be prime.</li>
</ul>
<p><strong>(c)</strong> Use the Euclidean algorithm to find $\operatorname{hcf}(751, 502)$. <code>[6]</code></p>
<p><strong>(d)</strong> Prove that $24 \mid n(n+1)(n+2)(n+3)$ for every $n \in \mathbb{N}^+$. <code>[8]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> $5^{2022}$ 除以 $11$ 的余数是多少？（无需写出理由）<br/>A) $1$ &emsp; B) $2$ &emsp; C) $3$ &emsp; D) $4$ &emsp; E) $5$ <code>[3]</code></p>
<p><strong>(b)</strong> 判断下列四个命题的真假（True 或 False）。若为真，请给出简要证明；若为假，请举出一个具体反例：<code>[8]</code></p>
<ul>
  <li><strong>(i)</strong> 设 $a, b, c \in \mathbb{N}^+$。若 $a$ 与 $b$ 互素，且 $b$ 与 $c$ 互素，则 $a$ 与 $c$ 互素。</li>
  <li><strong>(ii)</strong> 设 $a, b \in \mathbb{N}^+$ 使得 $ab$ 是完全平方数，则 $a$ 和 $b$ 都是完全平方数。</li>
  <li><strong>(iii)</strong> 设 $n \in \mathbb{N}^+$。若 $n$ 是素数，则 $2^n - 1$ 是素数。</li>
  <li><strong>(iv)</strong> 设 $n \in \mathbb{N}^+$ 使得 $2^n - 1$ 是素数，则 $n$ 必是素数。</li>
</ul>
<p><strong>(c)</strong> 用欧几里得算法求 $\operatorname{hcf}(751, 502)$。<code>[6]</code></p>
<p><strong>(d)</strong> 证明：对每个正整数 $n \in \mathbb{N}^+$，均有 $24 \mid n(n+1)(n+2)(n+3)$。<code>[8]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [3 marks] Answer: C) $3$.</strong> Since $11$ is prime and $\operatorname{hcf}(5, 11) = 1$, Fermat's Little Theorem gives $5^{10} \equiv 1 \pmod{11}$. Writing $2022 = 10 \times 202 + 2$, we have $5^{2022} = (5^{10})^{202} \cdot 5^2 \equiv 1^{202} \cdot 25 \equiv \mathbf{3} \pmod{11}$.</p>
<p><strong>(b) [8 marks: 2 marks each]</strong></p>
<ul>
  <li><strong>(i) FALSE:</strong> Counterexample: Take $a = 2, b = 3, c = 4$ (or $a = 2, b = 3, c = 2$). Then $\operatorname{hcf}(2, 3) = 1$ and $\operatorname{hcf}(3, 4) = 1$, but $\operatorname{hcf}(2, 4) = 2 \neq 1$, so $a$ and $c$ are not coprime.</li>
  <li><strong>(ii) FALSE:</strong> Counterexample: Take $a = 2$ and $b = 8$ (Theorem 5.28 requires $\operatorname{hcf}(a,b)=1$, which is omitted here!). Then $ab = 16 = 4^2$ is a perfect square, but neither $2$ nor $8$ is a perfect square.</li>
  <li><strong>(iii) FALSE:</strong> Counterexample: Take the prime $n = 11$. Then $2^{11} - 1 = 2047 = 23 \times 89$, which is composite.</li>
  <li><strong>(iv) TRUE:</strong> Since $2^1 - 1 = 1$ is not prime, $n \ge 2$. Suppose for a contradiction that $n$ is composite, say $n = ab$ with integers $1 < a, b < n$. Then $2^n - 1 = 2^{ab} - 1 = (2^a - 1)(2^{a(b-1)} + \dots + 2^a + 1)$, where both factors are integers strictly greater than $1$, contradicting that $2^n - 1$ is prime! Hence $n$ must be prime. $\blacksquare$</li>
</ul>
<p><strong>(c) [6 marks] Euclidean Algorithm:</strong></p>
$$751 = 1 \times 502 + 249, \quad 502 = 2 \times 249 + 4, \quad 249 = 62 \times 4 + \mathbf{1}, \quad 4 = 4 \times 1 + 0.$$
<p>Hence $\operatorname{hcf}(751, 502) = \mathbf{1}$. <em>(Bonus Bézout back-substitution: $1 = 249 - 62(4) = 249 - 62(502 - 2 \times 249) = 125(249) - 62(502) = 125 \times 751 - 187 \times 502$.)</em></p>
<p><strong>(d) [8 marks] Proof that $24 \mid n(n+1)(n+2)(n+3)$:</strong> Let $P = n(n+1)(n+2)(n+3)$.</p>
<ul>
  <li><strong>Method 1 (Coprime Factors $3$ and $8$):</strong> Among any $4$ consecutive integers, at least one is a multiple of $3$, so $3 \mid P$. Moreover, among $4$ consecutive integers, exactly two are even: one is a multiple of $4$ and the other is an additional even number (a multiple of $2$ not divisible by $4$), so their product is divisible by $4 \times 2 = 8$, i.e., $8 \mid P$. Since $\operatorname{hcf}(3, 8) = 1$, Lemma 6.18(a) gives $3 \times 8 = 24 \mid P$.</li>
  <li><strong>Method 2 (Mathematical Induction):</strong> Base case $n=1$: $1 \cdot 2 \cdot 3 \cdot 4 = 24$, divisible by $24$. Inductive step: assume $24 \mid k(k+1)(k+2)(k+3)$. Then $(k+1)(k+2)(k+3)(k+4) = k(k+1)(k+2)(k+3) + 4(k+1)(k+2)(k+3)$. Since the product of $3$ consecutive integers $(k+1)(k+2)(k+3)$ is divisible by $6$, $4(k+1)(k+2)(k+3)$ is divisible by $4 \times 6 = 24$. By PMI, $24 \mid P$ for all $n \in \mathbb{N}^+$.</li>
  <li><strong>Method 3 (Binomial Coefficient):</strong> $n(n+1)(n+2)(n+3) = 24\binom{n+3}{4}$, and $\binom{n+3}{4} \in \mathbb{Z}$. $\blacksquare$</li>
</ul>
<p><strong>📋 Official 2025–26 Examiner Feedback (Q1, verbatim from <code>General feedback.docx</code>):</strong> <em>"Most students did very well on part (a) and part (c). Part (b) recalls contents from our lecture examples and problem sets. Some students struggled with counterexamples. Part (d) is a bit more challenging. Some students failed to recognize that one needs to prove the product has factors 3 and 8, instead, they only proved the product has factors 3 and 4 (or 3 and 2), which is insufficient."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [3 分] 答案：C) $3$。</strong> 因 $11$ 是素数且 $\operatorname{hcf}(5, 11) = 1$，由费马小定理知 $5^{10} \equiv 1 \pmod{11}$。又 $2022 = 10 \times 202 + 2$，故 $5^{2022} = (5^{10})^{202} \cdot 5^2 \equiv 25 \equiv \mathbf{3} \pmod{11}$。</p>
<p><strong>(b) [8 分，每小题 2 分]</strong></p>
<ul>
  <li><strong>(i) 假 (False)：</strong>反例：取 $a = 2, b = 3, c = 4$（或 $c = 2$），满足 $\operatorname{hcf}(2,3) = 1$ 且 $\operatorname{hcf}(3,4) = 1$，但 $\operatorname{hcf}(2,4) = 2 \neq 1$，故互素不具有传递性。</li>
  <li><strong>(ii) 假 (False)：</strong>反例：取 $a = 2, b = 8$（命题漏掉了定理 5.28 中“$\operatorname{hcf}(a,b)=1$”的互素前提！），乘积 $ab = 16 = 4^2$ 是完全平方数，但 $2$ 和 $8$ 均不是完全平方数。</li>
  <li><strong>(iii) 假 (False)：</strong>反例：取素数 $n = 11$，则 $2^{11} - 1 = 2047 = 23 \times 89$ 是合数。</li>
  <li><strong>(iv) 真 (True)：</strong>首先 $n = 1$ 时 $2^1 - 1 = 1$ 不是素数，故 $n \ge 2$。反设 $n$ 是合数，即 $n = ab$ ($1 < a, b < n$)，则由定理 4.8 知 $2^n - 1 = (2^a - 1)(2^{a(b-1)} + \dots + 2^a + 1)$，其中两个因子均严格大于 $1$，与 $2^n - 1$ 是素数矛盾！故 $n$ 必是素数。$\blacksquare$</li>
</ul>
<p><strong>(c) [6 分] 欧几里得算法：</strong>$751 = 1 \times 502 + 249$，$502 = 2 \times 249 + 4$，$249 = 62 \times 4 + \mathbf{1}$，$4 = 4 \times 1 + 0$，故 $\operatorname{hcf}(751, 502) = \mathbf{1}$。<em>（附扩展欧几里得回代练习：$1 = 125 \times 751 - 187 \times 502$。）</em></p>
<p><strong>(d) [8 分] 证明 $24 \mid n(n+1)(n+2)(n+3)$：</strong>记 $P = n(n+1)(n+2)(n+3)$。</p>
<ul>
  <li><strong>证法一（互素因子 $3$ 与 $8$ 拆分法）：</strong>在任意连续 $4$ 个整数中，必有一个 $3$ 的倍数，故 $3 \mid P$；同时连续 $4$ 个整数中恰有两个偶数，其中一个必是 $4$ 的倍数、另一个是额外的 $2$ 的倍数，故乘积必被 $4 \times 2 = 8$ 整除，即 $8 \mid P$。因 $\operatorname{hcf}(3, 8) = 1$，由引理 6.18(a) 得 $3 \times 8 = 24 \mid P$。</li>
  <li><strong>证法二（数学归纳法）：</strong>当 $n=1$ 时 $1 \times 2 \times 3 \times 4 = 24$ 成立；假设 $n=k$ 时 $24 \mid k(k+1)(k+2)(k+3)$，则当 $n=k+1$ 时 $(k+1)(k+2)(k+3)(k+4) = k(k+1)(k+2)(k+3) + 4(k+1)(k+2)(k+3)$，利用连续三整数之积被 $6$ 整除知第二项被 $4 \times 6 = 24$ 整除，故对一切 $n \in \mathbb{N}^+$ 成立。</li>
  <li><strong>证法三（组合数法）：</strong>$n(n+1)(n+2)(n+3) = 24\binom{n+3}{4}$，而组合数 $\binom{n+3}{4}$ 必为整数。$\blacksquare$</li>
</ul>
<p><strong>📋 2025–26 官方评卷反馈 (Q1，译自 <code>General feedback.docx</code>)：</strong><em>“大多数考生在 (a) 和 (c) 表现很好。第 (b) 问考察讲义例题与习题内容，部分考生在构造反例时遇到困难。第 (d) 问稍具挑战性：不少考生未能意识到需要证明乘积含有互素因子 3 和 8，而只证明了含有因子 3 和 4（或 3 和 2），这是不充分的（只能推出被 12 或 6 整除）。”</em></p>`
        },
        {
          qNum: 'Question 2 (a)–(e)',
          topicEn: '[2026–27 Core Ch 6 + Legacy Groups/Permutations] Last Digit of 97^2025, Group Theory MCQ, Cycles in S_n True/False, Chinese Remainder Theorem & f^2026 in S_8',
          topicZh: '[2026–27 核心考纲 Ch 6 + 旧考纲群与置换] 97^2025 个位数字、群论单选题、置换轮换正误与反例、中国剩余定理 CRT 与 S_8 高次幂 f^2026',
          marks: '25 marks: (a)3 (b)3 (c)8 (d)6 (e)5',
          questionEn: String.raw`<p><strong>2. (a)</strong> What is the last digit of $97^{2025}$? You do not need to justify your answer.<br/>A) $1$ &emsp; B) $3$ &emsp; C) $5$ &emsp; D) $7$ &emsp; E) $9$ <code>[3]</code></p>
<p><strong>(b)</strong> Which of the following statements is correct? Select one, and you do not need to justify your answer. <code>[3]</code></p>
<ul>
  <li>A) The permutation group $S_n$ is abelian for every integer $n \ge 1$.</li>
  <li>B) If $G$ is a cyclic group, then $|G|$ must be finite.</li>
  <li>C) If $G$ is a group such that $|G| = 16$, then there may exist $g \in G$ of order $5$.</li>
  <li>D) If $G$ is a group such that $|G|$ is a prime number, then $G$ must be cyclic.</li>
  <li>E) $(\mathbb{Z} \setminus \{0\}, \cdot)$ is a subgroup of $(\mathbb{Q} \setminus \{0\}, \cdot)$.</li>
</ul>
<p><strong>(c)</strong> Determine whether each of the following statements is True or False. If True, you need to provide a brief justification of your answer; If False, give a counterexample: <code>[8]</code></p>
<ul>
  <li><strong>(i)</strong> Any pair of cycles $c, d \in S_5$ must commute, that is, $c \circ d = d \circ c$.</li>
  <li><strong>(ii)</strong> Let $f \in S_7$ be such that $f(n) \neq n$ for all $n \in \{1, 2, \dots, 7\}$. Then $f$ is of order $7$.</li>
  <li><strong>(iii)</strong> If $\sigma$ is a cycle of odd length, then $\sigma^2$ contains only one cycle.</li>
  <li><strong>(iv)</strong> The product of any two $2$-cycles in $S_4$ must not be a $2$-cycle.</li>
</ul>
<p><strong>(d)</strong> Find all solutions to the following system of linear congruences: <code>[6]</code></p>
$$\begin{aligned} x &\equiv 1 \pmod{3} \\ x &\equiv 2 \pmod{4} \\ x &\equiv 3 \pmod{5}. \end{aligned}$$
<p><strong>(e)</strong> Let $f = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\ 2 & 3 & 5 & 6 & 7 & 8 & 1 & 4 \end{pmatrix}$ be a permutation in $S_8$. Express $f^{2026}$ in two-row notation. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>2. (a)</strong> $97^{2025}$ 的末位（个位）数字是多少？（无需写出理由）<br/>A) $1$ &emsp; B) $3$ &emsp; C) $5$ &emsp; D) $7$ &emsp; E) $9$ <code>[3]</code></p>
<p><strong>(b)</strong> 下列哪个命题是正确的？选出一项（无需写出理由）：<code>[3]</code></p>
<ul>
  <li>A) 对每个整数 $n \ge 1$，对称群 $S_n$ 都是阿贝尔群（交换群）。</li>
  <li>B) 若 $G$ 是循环群，则 $|G|$ 必有限。</li>
  <li>C) 若群 $G$ 满足 $|G| = 16$，则可能存在阶为 $5$ 的元素 $g \in G$。</li>
  <li>D) 若群 $G$ 的阶 $|G|$ 是素数，则 $G$ 必为循环群。</li>
  <li>E) $(\mathbb{Z} \setminus \{0\}, \cdot)$ 是 $(\mathbb{Q} \setminus \{0\}, \cdot)$ 的子群。</li>
</ul>
<p><strong>(c)</strong> 判断下列四个命题的真假（True 或 False）。若为真，请给出简要证明；若为假，请举出反例：<code>[8]</code></p>
<ul>
  <li><strong>(i)</strong> $S_5$ 中的任意两个轮换 $c, d$ 必可交换，即 $c \circ d = d \circ c$。</li>
  <li><strong>(ii)</strong> 设 $f \in S_7$ 对所有 $n \in \{1, 2, \dots, 7\}$ 均满足 $f(n) \neq n$，则 $f$ 的阶必为 $7$。</li>
  <li><strong>(iii)</strong> 若 $\sigma$ 是奇数长度的轮换，则 $\sigma^2$ 只包含一个轮换。</li>
  <li><strong>(iv)</strong> $S_4$ 中任意两个 $2$-轮换（对换）的乘积一定不是 $2$-轮换。</li>
</ul>
<p><strong>(d)</strong> 求下列线性同余方程组的全部解：$x \equiv 1 \pmod{3}$，$x \equiv 2 \pmod{4}$，$x \equiv 3 \pmod{5}$。<code>[6]</code></p>
<p><strong>(e)</strong> 设 $f = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\ 2 & 3 & 5 & 6 & 7 & 8 & 1 & 4 \end{pmatrix} \in S_8$，用双行表示法写出 $f^{2026}$。<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [3 marks] Answer: D) $7$.</strong> Working modulo $10$: $97 \equiv 7 \pmod{10}$, $7^2 = 49 \equiv -1 \pmod{10}$, and $7^4 \equiv 1 \pmod{10}$. Since $2025 = 4 \times 506 + 1$, we have $97^{2025} \equiv (7^4)^{506} \cdot 7^1 \equiv \mathbf{7} \pmod{10}$.</p>
<p><strong>(b) [3 marks] Answer: D).</strong></p>
<ul>
  <li><strong>Why D is TRUE:</strong> By Lagrange's Theorem, the order of any non-identity element $g \in G \setminus \{e\}$ divides the prime $|G|$, so $\operatorname{ord}(g) = |G|$ and $G = \langle g \rangle$ is cyclic.</li>
  <li><strong>Why A, B, C, E are FALSE:</strong> A fails for $n \ge 3$ ($S_3$ is non-abelian); B fails because $(\mathbb{Z}, +) = \langle 1 \rangle$ is an infinite cyclic group; C violates Lagrange's Theorem since $5 \nmid 16$; <strong>E is the #1 exam trap</strong>: $2 \in \mathbb{Z} \setminus \{0\}$ has multiplicative inverse $2^{-1} = \frac{1}{2} \notin \mathbb{Z} \setminus \{0\}$, so $\mathbb{Z} \setminus \{0\}$ is not closed under inverses!</li>
</ul>
<p><strong>(c) [8 marks: 2 marks each]</strong></p>
<ul>
  <li><strong>(i) FALSE:</strong> Non-disjoint cycles need not commute. Counterexample in $S_5$: let $c = (1\; 2)$ and $d = (2\; 3)$. Then $c \circ d = (1\; 2\; 3)$ whereas $d \circ c = (1\; 3\; 2) \neq c \circ d$.</li>
  <li><strong>(ii) FALSE:</strong> Counterexample: Let $f = (1\; 2)(3\; 4)(5\; 6\; 7) \in S_7$. Then $f(n) \neq n$ for all $n \in \{1, \dots, 7\}$, but $\operatorname{ord}(f) = \operatorname{lcm}(2, 2, 3) = 6 \neq 7$.</li>
  <li><strong>(iii) TRUE:</strong> Let $\sigma = (a_0\; a_1\; \dots\; a_{m-1})$ have odd length $m = 2k + 1$. Since $\operatorname{hcf}(2, 2k+1) = 1$, $2$ generates the additive group $\mathbb{Z}_{2k+1}$, so stepping by $2$ indices ($a_0 \mapsto a_2 \mapsto a_4 \mapsto \dots$) visits all $2k+1$ elements in a single cycle of length $2k+1$ (and for $m=1$, $\sigma = \mathrm{id}$).</li>
  <li><strong>(iv) TRUE:</strong> Every $2$-cycle has odd parity (sign $-1$), so the product of any two $2$-cycles has even parity (sign $(-1)(-1) = +1$) and therefore can never equal a single $2$-cycle (which has sign $-1$)! Explicitly, for two $2$-cycles $\tau_1, \tau_2 \in S_4$: if $\tau_1 = \tau_2$, $\tau_1 \tau_2 = \mathrm{id}$; if they share one element, $(a\; b)(b\; c) = (a\; b\; c)$ is a $3$-cycle; if they are disjoint, $(a\; b)(c\; d)$ has cycle type $(2, 2)$. In no case is the product a $2$-cycle!</li>
</ul>
<p><strong>(d) [6 marks] Chinese Remainder Theorem:</strong> Write $x = 3 + 5y$. Substituting into $x \equiv 2 \pmod 4$ gives $3 + 5y \equiv 2 \pmod 4 \implies y \equiv 3 \pmod 4$, so $y = 3 + 4z$ and $x = 18 + 20z$. Substituting into $x \equiv 1 \pmod 3$ gives $18 + 20z \equiv 1 \pmod 3 \implies 2z \equiv 1 \pmod 3 \implies z \equiv 2 \pmod 3$, so $z = 2 + 3t$. Since $3, 4, 5$ are pairwise coprime, by the <strong>Chinese Remainder Theorem (Theorem 6.19)</strong> the complete solution is <strong>$x \equiv 58 \pmod{60}$</strong> (i.e., $x = 58 + 60t,\; t \in \mathbb{Z}$; note also $x \equiv -2 \pmod{3, 4, 5}$).</p>
<p><strong>(e) [5 marks]</strong> Decomposing $f$ into disjoint cycles gives $f = (1\; 2\; 3\; 5\; 7)(4\; 6\; 8)$, a $5$-cycle and a $3$-cycle. Thus $\operatorname{ord}(f) = \operatorname{lcm}(5, 3) = 15$. Since $2026 = 15 \times 135 + 1$, we have:</p>
$$f^{2026} = (f^{15})^{135} \circ f^1 = \mathbf{f} = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\ 2 & 3 & 5 & 6 & 7 & 8 & 1 & 4 \end{pmatrix}.$$
<p><strong>📋 Official 2025–26 Examiner Feedback (Q2, verbatim from <code>General feedback.docx</code>):</strong> <em>"a) The majority of students chose the correct option. b) The majority of students chose the wrong option, with most selecting E as the correct answer. c) For (i), (ii), and (iii), most students selected the correct options. However, for (iv), the majority of students selected False as the correct answer. d) Most students did not state which theorem they used to arrive at their solution. In addition, many students did not provide a clear mathematical explanation of how they obtained their final answer. Almost half of the students did not provide the one solution. However, the majority of students who provided an answer obtained the final answer correctly. e) The majority of students carried out the decomposition correctly. However, some students did not clearly explain how the order was obtained. The final part was completed correctly by most students."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [3 分] 答案：D) $7$。</strong> 求个位数即求模 $10$ 余数：$97 \equiv 7 \pmod{10}$，$7^2 = 49 \equiv -1 \pmod{10} \implies 7^4 \equiv 1 \pmod{10}$。由 $2025 = 4 \times 506 + 1$ 得 $97^{2025} \equiv (7^4)^{506} \cdot 7^1 \equiv \mathbf{7} \pmod{10}$。</p>
<p><strong>(b) [3 分] 答案：D)。</strong></p>
<ul>
  <li><strong>D 正确：</strong>由拉格朗日定理，素数阶群 $G$ 中任一非单位元 $g$ 的阶必整除素数 $|G|$，故 $\operatorname{ord}(g) = |G|$，$G = \langle g \rangle$ 必为循环群。</li>
  <li><strong>A, B, C, E 错误原因（考官反馈指出大多数考生误选了 E！）：</strong>A 在 $n \ge 3$ 时不交换；B 反例为无限循环群 $(\mathbb{Z}, +)$；C 中 $5 \nmid 16$ 违反拉格朗日定理；<strong>E 是全场头号陷阱</strong>——在乘法下 $2 \in \mathbb{Z}\setminus\{0\}$ 的逆元是 $\frac{1}{2} \notin \mathbb{Z}\setminus\{0\}$，不满足逆元封闭性，根本不是群！</li>
</ul>
<p><strong>(c) [8 分，每小题 2 分]</strong></p>
<ul>
  <li><strong>(i) 假 (False)：</strong>反例：在 $S_5$ 中取相交轮换 $c = (1\; 2),\; d = (2\; 3)$，则 $c \circ d = (1\; 2\; 3) \neq (1\; 3\; 2) = d \circ c$。</li>
  <li><strong>(ii) 假 (False)：</strong>反例：取 $f = (1\; 2)(3\; 4)(5\; 6\; 7) \in S_7$，它没有不动点（对所有 $n$ 均有 $f(n) \neq n$），但 $\operatorname{ord}(f) = \operatorname{lcm}(2, 2, 3) = 6 \neq 7$。</li>
  <li><strong>(iii) 真 (True)：</strong>设 $\sigma = (a_0\; a_1\; \dots\; a_{2k})$ 长度为奇数 $2k+1$。因 $\operatorname{hcf}(2, 2k+1) = 1$，每次跳 $2$ 步遍历全部 $2k+1$ 个元素，故 $\sigma^2$ 仍为单个长为 $2k+1$ 的轮换。</li>
  <li><strong>(iv) 真 (True)（考官反馈指出大多数考生误判为 False！）：</strong>每个 $2$-轮换都是奇置换（符号为 $-1$），故任意两个 $2$-轮换的乘积必为偶置换（符号为 $(-1)^2 = +1$），绝不可能是奇置换 $2$-轮换！（具体而言：两相同对换相乘得 $\mathrm{id}$，有一个公共元时 $(a\;b)(b\;c)=(a\;b\;c)$ 为 $3$-轮换，不相交时 $(a\;b)(c\;d)$ 为 $(2,2)$ 型双对换，绝不会是单个 $2$-轮换！）</li>
</ul>
<p><strong>(d) [6 分] 中国剩余定理 (CRT)：</strong>由第三式设 $x = 3 + 5y$，代入模 $4$ 得 $3 + 5y \equiv 2 \pmod 4 \implies y \equiv 3 \pmod 4$，令 $y = 3 + 4z$ 得 $x = 18 + 20z$；再代入模 $3$ 得 $18 + 20z \equiv 1 \pmod 3 \implies 2z \equiv 1 \pmod 3 \implies z \equiv 2 \pmod 3$，令 $z = 2 + 3t$。因模数 $3, 4, 5$ 两两互素，由<strong>中国剩余定理（定理 6.19）</strong>知方程组在模 $60$ 下有唯一解类：<strong>$x \equiv 58 \pmod{60}$</strong>（即 $x = 58 + 60t,\; t \in \mathbb{Z}$）。</p>
<p><strong>(e) [5 分]</strong> 将 $f$ 分解为不相交轮换乘积：$f = (1\; 2\; 3\; 5\; 7)(4\; 6\; 8)$。因为不相交轮换的阶等于各轮换长度的最小公倍数，所以 $\operatorname{ord}(f) = \operatorname{lcm}(5, 3) = 15$。由 $2026 = 15 \times 135 + 1$ 得 $f^{2026} = (f^{15})^{135} \circ f^1 = \mathbf{f} = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\ 2 & 3 & 5 & 6 & 7 & 8 & 1 & 4 \end{pmatrix}$。</p>
<p><strong>📋 2025–26 官方评卷反馈 (Q2，译自 <code>General feedback.docx</code>)：</strong><em>“a) 绝大多数考生选对了 D。b) 绝大多数考生答错，其中大多数误选了 E（忽略了非零整数对乘法没有逆元）。c) 在 (i), (ii), (iii) 中大多数考生判断正确，但在 (iv) 中大多数考生错误地选了 False。d) 许多考生未点明使用了哪条定理（中国剩余定理 CRT），也未清晰写出推导过程，近半数考生没有写出完整通解，但给出答案的考生大多算对了 58。e) 大多数考生正确完成了不相交轮换分解，但部分考生未清晰说明阶 15 是如何由最小公倍数得到的。”</em></p>`
        },
        {
          qNum: 'Question 3 (a)–(d)',
          topicEn: '[2026–27 Core Ch 1 & Ch 2 + Legacy Combinatorics/Countability] Binomials C(27,2) & C(1001,999), 7-Statement Selection (A–G), Countability of Q & Binomial Identity 3^n',
          topicZh: '[2026–27 核心考纲 Ch 1, 2 + 旧考纲组合与可数性] 二项式系数 C(27,2) 与 C(1001,999)、集合与计数七选二、有理数集 Q 可数无穷证明与二项式求和 3^n',
          marks: '25 marks: (a)6 (b)6 (c)7 (d)6',
          questionEn: String.raw`<p><strong>3. (a)</strong> Calculate the following: $(i)\; \binom{27}{2}, \quad (ii)\; \binom{1001}{999}$. <code>[6]</code></p>
<p><strong>(b)</strong> Select the two true statements among the following (you do not need to justify your answer): <code>[6]</code></p>
<ul>
  <li><strong>A.</strong> For three finite sets $A, B, C$, inclusion–exclusion says $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C|$.</li>
  <li><strong>B.</strong> If $|S| = n$, then the number of ordered sequences of length $r$ from $S$ with repetition allowed is $r^n$.</li>
  <li><strong>C.</strong> If $|S| = n$ and $r \le n$, then the number of ordered sequences of length $r$ from $S$ with no repetition is $\frac{n!}{r!}$.</li>
  <li><strong>D.</strong> The number of non-negative integer solutions to $x_1 + \cdots + x_n = r$ equals $\binom{n+r-1}{r-1}$.</li>
  <li><strong>E.</strong> If $\sim$ is an equivalence relation, then $x \sim y$ if and only if $[x]_\sim = [y]_\sim$.</li>
  <li><strong>F.</strong> A set $X$ is countable if and only if there exists an injection $X \to \mathbb{N}^+$.</li>
  <li><strong>G.</strong> The interval $[0, 1]$ is countable.</li>
</ul>
<p><strong>(c)</strong> Is $\mathbb{Q}$ countably infinite? Justify your answer. In your answer, you may quote whether $\mathbb{Z} \times \mathbb{Z}$ is countable or not without proof. <code>[7]</code></p>
<p><strong>(d)</strong> Prove that for every integer $n \ge 0$ we have $3^n = \binom{n}{0} + 2\binom{n}{1} + 2^2\binom{n}{2} + 2^3\binom{n}{3} + \cdots + 2^n\binom{n}{n}$. <code>[6]</code></p>`,
          questionZh: String.raw`<p><strong>3. (a)</strong> 计算：$(i)\; \binom{27}{2}, \quad (ii)\; \binom{1001}{999}$。<code>[6]</code></p>
<p><strong>(b)</strong> 从以下七个命题中选出仅有的两个真命题（无需说明理由）：<code>[6]</code></p>
<ul>
  <li><strong>A.</strong> 对任意三个有限集 $A, B, C$，容斥原理为 $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C|$。</li>
  <li><strong>B.</strong> 若 $|S| = n$，则从 $S$ 中可重复地选取长度为 $r$ 的有序序列个数为 $r^n$。</li>
  <li><strong>C.</strong> 若 $|S| = n$ 且 $r \le n$，则从 $S$ 中不重复地选取长度为 $r$ 的有序序列个数为 $\frac{n!}{r!}$。</li>
  <li><strong>D.</strong> 方程 $x_1 + \cdots + x_n = r$ 的非负整数解个数等于 $\binom{n+r-1}{r-1}$。</li>
  <li><strong>E.</strong> 若 $\sim$ 是等价关系，则 $x \sim y$ 当且仅当 $[x]_\sim = [y]_\sim$。</li>
  <li><strong>F.</strong> 集合 $X$ 是可数集当且仅当存在单射 $X \to \mathbb{N}^+$。</li>
  <li><strong>G.</strong> 闭区间 $[0, 1]$ 是可数集。</li>
</ul>
<p><strong>(c)</strong> 有理数集 $\mathbb{Q}$ 是可数无穷集吗？证明你的结论（可直接引用 $\mathbb{Z} \times \mathbb{Z}$ 是否可数的结论而无需证明）。<code>[7]</code></p>
<p><strong>(d)</strong> 证明：对每个非负整数 $n \ge 0$，均有 $3^n = \binom{n}{0} + 2\binom{n}{1} + 2^2\binom{n}{2} + 2^3\binom{n}{3} + \cdots + 2^n\binom{n}{n}$。<code>[6]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [6 marks]</strong></p>
$$\binom{27}{2} = \frac{27 \times 26}{2} = 27 \times 13 = \mathbf{351}, \qquad \binom{1001}{999} = \binom{1001}{2} = \frac{1001 \times 1000}{2} = \mathbf{500,500}.$$
<p><strong>(b) [6 marks] The two true statements are E and F.</strong></p>
<ul>
  <li><strong>Why E &amp; F are TRUE:</strong> E is the fundamental equivalence-class property (Lemma 6.24(a)); F is the characterization of countable sets (finite or countably infinite).</li>
  <li><strong>Why A, B, C, D, G are FALSE:</strong> A omits $+ |A \cap B \cap C|$; B swaps base and exponent (should be $n^r$, not $r^n$); C should be $\frac{n!}{(n-r)!}$, not $\frac{n!}{r!}$; D should be $\binom{n+r-1}{r} = \binom{n+r-1}{n-1}$, not $\binom{n+r-1}{r-1}$; G is false by Cantor's diagonal argument.</li>
</ul>
<p><strong>(c) [7 marks] Yes, $\mathbb{Q}$ is countably infinite.</strong></p>
<ul>
  <li>First, $\mathbb{Q}$ is infinite because it contains the infinite subset $\mathbb{N}^+$.</li>
  <li>Every rational number $q \in \mathbb{Q}$ can be written uniquely in lowest terms as $q = m/n$ with $m \in \mathbb{Z}$, $n \in \mathbb{N}^+$, and $\operatorname{hcf}(m, n) = 1$ (with $0 = 0/1$).</li>
  <li>The map $g : \mathbb{Q} \to \mathbb{Z} \times \mathbb{Z}$ given by $g(m/n) = (m, n)$ is well-defined and injective by the uniqueness of lowest-terms fractions.</li>
  <li>Since $\mathbb{Z} \times \mathbb{Z}$ is countable, there exists an injection $h : \mathbb{Z} \times \mathbb{Z} \to \mathbb{N}^+$. Thus $h \circ g : \mathbb{Q} \to \mathbb{N}^+$ is an injection, so $\mathbb{Q}$ is countable; being infinite, $\mathbb{Q}$ is countably infinite. $\blacksquare$</li>
</ul>
<p><strong>(d) [6 marks]</strong> By the Binomial Theorem $(a + b)^n = \sum_{k=0}^n \binom{n}{k} a^{n-k} b^k$ with $a = 1$ and $b = 2$:</p>
$$3^n = (1 + 2)^n = \sum_{k=0}^n \binom{n}{k} 1^{n-k} 2^k = \binom{n}{0} + 2\binom{n}{1} + 2^2\binom{n}{2} + \cdots + 2^n\binom{n}{n}. \quad \blacksquare$$
<p><strong>📋 Official 2025–26 Examiner Feedback (Q3, verbatim from <code>General feedback.docx</code>):</strong> <em>"Most students did very well on this question. Some students lose marks on (c) due to incomplete proofs."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [6 分]</strong> $\binom{27}{2} = \frac{27 \times 26}{2} = 27 \times 13 = \mathbf{351}$；$\binom{1001}{999} = \binom{1001}{2} = \frac{1001 \times 1000}{2} = \mathbf{500,500}$。</p>
<p><strong>(b) [6 分] 仅有的两个真命题为 E 和 F。</strong>（A 漏了 $+|A \cap B \cap C|$；B 应为 $n^r$ 而非 $r^n$；C 应为 $\frac{n!}{(n-r)!}$；D 隔板法公式应为 $\binom{n+r-1}{r} = \binom{n+r-1}{n-1}$；G 中 $[0,1]$ 不可数。）</p>
<p><strong>(c) [7 分] 是的，$\mathbb{Q}$ 是可数无穷集。证明：</strong>① 因 $\mathbb{N}^+ \subseteq \mathbb{Q}$，故 $\mathbb{Q}$ 为无穷集；② 每个有理数 $q \in \mathbb{Q}$ 可唯一写成既约分数 $q = m/n$（其中 $m \in \mathbb{Z}, n \in \mathbb{N}^+, \operatorname{hcf}(m,n)=1$，规定 $0 = 0/1$），定义 $g(m/n) = (m, n)$ 即得单射 $g : \mathbb{Q} \hookrightarrow \mathbb{Z} \times \mathbb{Z}$；③ 引用 $\mathbb{Z} \times \mathbb{Z}$ 可数知存在单射 $h : \mathbb{Z} \times \mathbb{Z} \hookrightarrow \mathbb{N}^+$，复合得单射 $h \circ g : \mathbb{Q} \hookrightarrow \mathbb{N}^+$，故 $\mathbb{Q}$ 可数且无穷，即为可数无穷集。$\blacksquare$</p>
<p><strong>(d) [6 分]</strong> 在二项式定理 $(a + b)^n = \sum_{k=0}^n \binom{n}{k} a^{n-k} b^k$ 中取 $a = 1, b = 2$，立得 $3^n = (1 + 2)^n = \sum_{k=0}^n 2^k \binom{n}{k}$（亦可用数学归纳法配合帕斯卡恒等式证明）。$\blacksquare$</p>
<p><strong>📋 2025–26 官方评卷反馈 (Q3，译自 <code>General feedback.docx</code>)：</strong><em>“大多数考生在本题表现优异。部分考生在第 (c) 问因证明不完整（如漏掉既约表示唯一性或无穷性说明）而丢分。”</em></p>`
        },
        {
          qNum: 'Question 4 (a)–(e)',
          topicEn: '[Legacy Syllabus: Graph Theory] Graph Properties MCQs (Degrees, Trees, Bipartite), Edges of K_8 & Counting Copies of K_{s,t} in K_n (Two Cases: s ≠ t vs s = t)',
          topicZh: '[旧版大纲拓展：图论] 图论性质单选题（同度顶点、树、二部图）、完全图 K_8 边数与 K_n 中完全二部图 K_{s,t} 的子图计数（分 s ≠ t 与 s = t 两类讨论）',
          marks: '25 marks: (a)2 (b)2 (c)2 (d)4 (e)15',
          questionEn: String.raw`<p><strong>4.</strong> For questions (a)–(c), select one choice among five, and you do not need to justify your answer.</p>
<p><strong>(a)</strong> Which of the statements below is true? <code>[2]</code><br/>
A. Any graph with at least $2$ vertices must have two vertices with the same degree.<br/>
B. Any graph with at least $3$ vertices must have all degrees distinct.<br/>
C. A graph on $n$ vertices can have degrees $0, 1, 2, \dots, n-1$ all occurring exactly once.<br/>
D. Any graph with at least $2$ vertices must contain a cycle.<br/>
E. Any graph with at least $5$ vertices must contain a cycle.</p>
<p><strong>(b)</strong> Let $G$ be a graph with $n$ vertices. Which pair of properties guarantees $G$ is a tree? <code>[2]</code><br/>
A. $G$ is connected and has size $n$. &emsp; B. $G$ is acyclic and has size $n$. &emsp; C. $G$ is connected and has size $n - 1$. &emsp; D. $G$ is disconnected and has size $n - 1$. &emsp; E. $G$ is disconnected and has size $n - 2$.</p>
<p><strong>(c)</strong> A graph is bipartite if and only if: <code>[2]</code><br/>
A. it contains no cycles. &emsp; B. it contains no even-length cycles. &emsp; C. it contains no odd-length cycles. &emsp; D. it is connected. &emsp; E. it is disconnected.</p>
<p><strong>(d)</strong> How many edges does the complete graph $K_8$ have? Justify your answer. <code>[4]</code></p>
<p><strong>(e)</strong> For $s, t, n \in \mathbb{N}$ with $n \ge s + t$, how many copies of $K_{s,t}$ are there in $K_n$? Justify your answer. <code>[15]</code></p>`,
          questionZh: String.raw`<p><strong>4.</strong> 第 (a)–(c) 题为五选一单选题（无需写出理由）。</p>
<p><strong>(a)</strong> 下列哪个命题为真？<code>[2]</code><br/>
A. 任何至少有 $2$ 个顶点的简单图必有两个顶点度数相同。<br/>
B. 任何至少有 $3$ 个顶点的图各顶点度数必互不相同。<br/>
C. $n$ 个顶点的图可以恰好包含度数 $0, 1, 2, \dots, n-1$ 各一次。<br/>
D. 任何至少有 $2$ 个顶点的图必含圈。<br/>
E. 任何至少有 $5$ 个顶点的图必含圈。</p>
<p><strong>(b)</strong> 设图 $G$ 有 $n$ 个顶点。下列哪对性质能保证 $G$ 是一棵树？<code>[2]</code><br/>
A. 连通且边数为 $n$ &emsp; B. 无圈且边数为 $n$ &emsp; C. 连通且边数为 $n - 1$ &emsp; D. 不连通且边数为 $n - 1$ &emsp; E. 不连通且边数为 $n - 2$</p>
<p><strong>(c)</strong> 一个图是二部图（Bipartite）当且仅当：<code>[2]</code><br/>
A. 它不含任何圈 &emsp; B. 它不含偶圈 &emsp; C. 它不含奇圈 &emsp; D. 它是连通的 &emsp; E. 它是不连通的</p>
<p><strong>(d)</strong> 完全图 $K_8$ 有多少条边？请说明理由。<code>[4]</code></p>
<p><strong>(e)</strong> 设 $s, t, n \in \mathbb{N}$ 且 $n \ge s + t$，在完全图 $K_n$ 中共有多少个同构于完全二部图 $K_{s,t}$ 的子图（copies of $K_{s,t}$）？请证明你的结论。<code>[15]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [2 marks] Answer: A.</strong> In any simple graph on $n \ge 2$ vertices, vertex degrees lie in $\{0, 1, \dots, n-1\}$, and a vertex of degree $0$ (isolated) cannot coexist with a vertex of degree $n-1$ (adjacent to all others). Thus the $n$ vertices can take at most $n - 1$ possible degree values ($\{0,\dots,n-2\}$ or $\{1,\dots,n-1\}$), so by the Pigeonhole Principle at least two vertices must have the same degree! (This also shows C is impossible.)</p>
<p><strong>(b) [2 marks] Answer: C</strong> ($G$ is connected and has size $|E| = n - 1$).</p>
<p><strong>(c) [2 marks] Answer: C</strong> (A graph is bipartite iff it contains no odd-length cycles).</p>
<p><strong>(d) [4 marks]</strong> In $K_8$, every pair of distinct vertices is joined by a unique edge, so there are $\binom{8}{2} = \frac{8 \times 7}{2} = \mathbf{28}$ edges (or by the Handshaking Lemma: $8$ vertices each of degree $7$ give $\frac{8 \times 7}{2} = 28$ edges).</p>
<p><strong>(e) [15 marks] Number of copies of $K_{s,t}$ in $K_n$ (Two Cases Required!):</strong> Every choice of two disjoint vertex subsets $A, B \subseteq V(K_n)$ of sizes $|A| = s$ and $|B| = t$ uniquely determines a complete bipartite subgraph $K_{s,t}$ with vertex classes $A$ and $B$ (since $K_n$ contains all possible edges between $A$ and $B$). We must distinguish two cases:</p>
<ul>
  <li><strong>Case 1 ($s \neq t$):</strong> Since the two vertex classes have different sizes ($s \neq t$), the class of size $s$ and the class of size $t$ are uniquely identifiable from the subgraph $K_{s,t}$ (for even when $s=1, t=1$, see Case 2). There are $\binom{n}{s}$ ways to choose the $s$ vertices of $A$ from the $n$ vertices of $K_n$, and $\binom{n - s}{t}$ ways to choose the $t$ vertices of $B$ from the remaining $n - s$ vertices. Hence for $s \neq t$:
  $$\text{Number of copies of } K_{s,t} = \mathbf{\binom{n}{s}\binom{n-s}{t}} = \frac{n!}{s!\,t!\,(n - s - t)!}.$$</li>
  <li><strong>Case 2 ($s = t$):</strong> When the two vertex classes have the <strong>same size</strong> ($s = t$), swapping the roles of $A$ and $B$ produces the <strong>exact same undirected subgraph</strong> $K_{s,s}$! Therefore, choosing $A$ first in $\binom{n}{s}$ ways and $B$ second in $\binom{n-s}{s}$ ways counts every copy of $K_{s,s}$ twice. Dividing by $2$ gives:
  $$\text{Number of copies of } K_{s,s} = \mathbf{\frac{1}{2}\binom{n}{s}\binom{n-s}{s}} = \frac{n!}{2\,(s!)^2\,(n - 2s)!}. \quad \blacksquare$$</li>
</ul>
<p><strong>📋 Official 2025–26 Examiner Feedback (Q4, verbatim from <code>General feedback.docx</code>):</strong> <em>"Q4 was not well scored as the last question (worth 15 points) appeared to be challenging for many students. Most student did not realize that there are two cases here which needs to be discussed separately. The rest of the questions were well scored overall."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [2 分] 答案：A。</strong> 在 $n \ge 2$ 个顶点的简单图中，度数为 $0$（孤立点）与度数为 $n-1$（与其余所有点相邻）的顶点不可能同时存在，故 $n$ 个顶点的度数至多只能取 $n-1$ 种可能值，由鸽巢原理（抽屉原理）知必有两个顶点度数相同（这也直接否定了 C）。</p>
<p><strong>(b) [2 分] 答案：C</strong>（$n$ 阶图是树的充要条件之一是连通且边数 $|E| = n - 1$）。</p>
<p><strong>(c) [2 分] 答案：C</strong>（图是二部图当且仅当它不包含奇圈）。</p>
<p><strong>(d) [4 分]</strong> 在完全图 $K_8$ 中，任意两个不同顶点之间恰有一条边，故边数为 $\binom{8}{2} = \frac{8 \times 7}{2} = \mathbf{28}$ 条（或由握手引理：每个顶点度数为 $7$，故 $|E| = \frac{8 \times 7}{2} = 28$）。</p>
<p><strong>(e) [15 分] $K_n$ 中完全二部子图 $K_{s,t}$ 的计数（必须分 $s \neq t$ 与 $s = t$ 两类讨论！）：</strong>在 $K_n$ 中，选定两个不相交的顶点子集 $A, B \subseteq V(K_n)$（$|A| = s,\; |B| = t$）并连结 $A$ 与 $B$ 之间的全部 $st$ 条边，即构成一个 $K_{s,t}$ 子图。注意两部大小是否相等会直接影响是否重复计数：</p>
<ul>
  <li><strong>情形一（$s \neq t$）：</strong>此时两个划分部的顶点数不同，无法互换。先从 $n$ 个顶点中选 $s$ 个作为第一部 $A$，有 $\binom{n}{s}$ 种选法；再从剩余 $n - s$ 个顶点中选 $t$ 个作为第二部 $B$，有 $\binom{n - s}{t}$ 种选法。由乘法原理得：
  $$\text{当 } s \neq t \text{ 时，} K_{s,t} \text{ 的个数} = \mathbf{\binom{n}{s}\binom{n - s}{t}} = \frac{n!}{s!\,t!\,(n - s - t)!}.$$</li>
  <li><strong>情形二（$s = t$）：</strong>当两部大小相等（$s = t$）时，将选出的两个大小均为 $s$ 的不相交子集 $A$ 和 $B$ 互换，得到的是<strong>完全相同的同一个无向子图 $K_{s,s}$</strong>（正如 2017–18 Q9(d)(ii) 中 $K_{4,4}$ 的计数）！因此分步选取会把每个 $K_{s,s}$ 重复计入 $2$ 次，必须除以 $2$：
  $$\text{当 } s = t \text{ 时，} K_{s,s} \text{ 的个数} = \mathbf{\frac{1}{2}\binom{n}{s}\binom{n - s}{s}} = \frac{n!}{2\,(s!)^2\,(n - 2s)!}. \quad \blacksquare$$</li>
</ul>
<p><strong>📋 2025–26 官方评卷反馈 (Q4，译自 <code>General feedback.docx</code>)：</strong><em>“Q4 得分率不高，因为最后一问（占 15 分）对许多考生而言颇具挑战性。绝大多数考生没有意识到这里存在两种情况（$s \neq t$ 与 $s = t$）需要分开讨论（当 $s = t$ 时互换两部得到同一个图，必须除以 2）。其余小题整体得分良好。”</em></p>`
        }
      ]
    },
    {
      year: '2024-25',
      titleShort: '2024–25 Exam + Feedback',
      titleEn: '2024–2025 J1AC Final Examination & Official Examiner Feedback (J1AC_Math (2).pdf · 3 Hours · 100 Marks)',
      titleZh: '2024–2025 学年 J1AC 期末真题原卷与官方评卷反馈 (J1AC_Math (2).pdf · 3 小时 · 满分 100 分)',
      summaryEn: '4 compulsory questions (25 marks each, 100 marks total): Q1 Bézout Lemma & Euclidean algorithm flowchart [8], hcf(671,314) [7], 671x+314y [5] & triplet primes p,p+2,p+4 [5]; Q2 FLT [2], RSA (p=29,q=41,e=3, deciphering c=(166,53,759)) [12], group (R+, a^b) [3] & permutation f(x)=2x mod (2n+1) [8]; Q3 Binomials C(14,3) & C(114,112) [4], equivalence relation [3], ASSESSMENT anagrams (2 methods) [8] & Stars-and-Bars [10]; Q4 Connected & spanning definitions [4], spanning tree algorithm [4], degree sequences & complement [8] & closed walks on C_97 [9].',
      summaryZh: '四道必答大题（每题 25 分，满分 100 分）：Q1 裴蜀定理与欧几里得算法流程图 [8]、hcf(671,314) [7]、671x+314y [5] 与三生素数 p,p+2,p+4 唯一性证明 [5]；Q2 费马小定理 [2]、RSA (p=29,q=41,e=3, 解密密文 c=(166,53,759) 步骤) [12]、群公理检验 (R+, a^b) [3] 与倍增置换 f(x)=2x mod (2n+1) [8]；Q3 二项式系数 [4]、等价关系定义 [3]、ASSESSMENT 重排（两种方法）[8] 与隔板法 [10]；Q4 连通图与生成子图定义 [4]、生成树算法 [4]、度序列与补图 [8] 及奇圈 C_97 闭途径 [9]。含 2024–25 官方评卷反馈全文。',
      questions: [
        {
          qNum: 'Question 1 (a)–(d)',
          topicEn: '[2026–27 Core Ch 4 & Ch 5] Bézout’s Lemma & Euclidean Algorithm Flowchart, hcf(671, 314) = 671x + 314y & Triplet Primes (p, p+2, p+4)',
          topicZh: '[2026–27 核心考纲 Ch 4, 5] 裴蜀定理叙述与欧几里得算法流程图、hcf(671, 314) = 671x + 314y 及三生素数 p, p+2, p+4 唯一性证明',
          marks: '25 marks: (a)8 (b)7 (c)5 (d)5',
          questionEn: String.raw`<p><strong>1. (a)</strong> State Bézout's Lemma and draw the flowchart for the Euclidean algorithm. <code>[8]</code></p>
<p><strong>(b)</strong> Use the Euclidean algorithm to find $\operatorname{hcf}(671, 314)$. <code>[7]</code></p>
<p><strong>(c)</strong> Find integers $x$ and $y$ such that $\operatorname{hcf}(671, 314) = 671x + 314y$. <code>[5]</code></p>
<p><strong>(d)</strong> Suppose $p$ is a prime such that $p + 2$ and $p + 4$ are also primes. Prove that $p = 3$. (Such primes are called triplet primes.) <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 叙述裴蜀引理（Bézout's Lemma），并画出欧几里得算法（Euclidean algorithm）的流程图。<code>[8]</code></p>
<p><strong>(b)</strong> 用欧几里得算法求 $\operatorname{hcf}(671, 314)$。<code>[7]</code></p>
<p><strong>(c)</strong> 求整数 $x, y \in \mathbb{Z}$，使得 $\operatorname{hcf}(671, 314) = 671x + 314y$。<code>[5]</code></p>
<p><strong>(d)</strong> 设 $p$ 是素数，且 $p + 2$ 与 $p + 4$ 也是素数。证明 $p = 3$。（这样的素数称为三生素数 triplet primes。）<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [8 marks] Bézout's Lemma &amp; Euclidean Algorithm Flowchart:</strong></p>
<ul>
  <li><strong>Bézout's Lemma (Theorem 5.14):</strong> Let $a, b \in \mathbb{Z}$ be integers, not both zero. Then there exist integers $u, v \in \mathbb{Z}$ such that $\operatorname{hcf}(a, b) = au + bv$. (Moreover, $\operatorname{hcf}(a,b)$ is the smallest positive integer of the form $ax + by$ for $x, y \in \mathbb{Z}$.)</li>
  <li><strong>Euclidean Algorithm Flowchart (Lecture Notes Section 5.2):</strong>
    <ol>
      <li><strong>Start / Input:</strong> Non-negative integers $a, b$ (not both $0$, say $a \ge b \ge 0$).</li>
      <li><strong>Decision ($b = 0$?):</strong> Is $b = 0$? If <strong>Yes</strong>, output $a$ as $\operatorname{hcf}$ and <strong>Stop</strong>.</li>
      <li><strong>Process (if No):</strong> Apply the Division Theorem to write $a = qb + r$ with $0 \le r < b$ (i.e., $r := a \bmod b$), then update $(a, b) := (b, r)$ and loop back to the decision diamond $b = 0$?.</li>
    </ol>
  </li>
</ul>
<p><strong>(b) [7 marks] Forward Euclidean Algorithm for $\operatorname{hcf}(671, 314)$:</strong></p>
$$671 = 2 \times 314 + 43, \quad 314 = 7 \times 43 + 13, \quad 43 = 3 \times 13 + 4, \quad 13 = 3 \times 4 + \mathbf{1}, \quad 4 = 4 \times 1 + 0.$$
<p>The last non-zero remainder is $1$, so $\operatorname{hcf}(671, 314) = \mathbf{1}$.</p>
<p><strong>(c) [5 marks] Back-substitution:</strong></p>
$$\begin{aligned}
1 &= 13 - 3 \times 4 = 13 - 3(43 - 3 \times 13) = 10 \times 13 - 3 \times 43 \\
&= 10(314 - 7 \times 43) - 3 \times 43 = 10 \times 314 - 73 \times 43 \\
&= 10 \times 314 - 73(671 - 2 \times 314) = (\mathbf{-73}) \times 671 + \mathbf{156} \times 314.
\end{aligned}$$
<p>Thus <strong>$x = -73,\; y = 156$</strong> (check: $-73 \times 671 + 156 \times 314 = -48983 + 48984 = 1$).</p>
<p><strong>(d) [5 marks] Proof that $p = 3$ is the unique prime with $p, p+2, p+4$ all prime:</strong> By the Division Theorem with divisor $3$, $p = 3q + r$ where $r \in \{0, 1, 2\}$:</p>
<ul>
  <li><strong>Case $r = 0$ ($p \equiv 0 \pmod 3$):</strong> Then $3 \mid p$. Since $p$ is prime, its only positive divisors are $1$ and $p$, so $p = 3$. Indeed, for $p = 3$, $(p, p+2, p+4) = (3, 5, 7)$ are all prime!</li>
  <li><strong>Case $r = 1$ ($p = 3q + 1$, where $q \ge 1$ since $p \ge 2$):</strong> Then $p + 2 = 3q + 3 = 3(q + 1)$. Since $q \ge 1$, $p + 2 \ge 6 > 3$ is a multiple of $3$ strictly greater than $3$, so $p + 2$ is composite, a contradiction.</li>
  <li><strong>Case $r = 2$ ($p = 3q + 2$, where $q \ge 0$):</strong> Then $p + 4 = 3q + 6 = 3(q + 2)$. Since $q \ge 0$, $p + 4 \ge 6 > 3$ is a multiple of $3$ strictly greater than $3$, so $p + 4$ is composite, a contradiction.</li>
</ul>
<p>Hence $p = 3$ is the only solution. $\blacksquare$</p>
<p><strong>📋 Official 2024–25 Examiner Feedback (Q1, verbatim from <code>Feedback on final exam (1).docx</code>):</strong> <em>"1(a): Well done in general. Many students remember the theorem and flowchart very well. 1(b)&(c): Most students know the steps of Euclidean Algorithm and how to work backwards to find the integer solutions. 1(d): Only a few students get full marks on this question. It seems students generally feel unconfident about proof questions."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [8 分] 裴蜀引理叙述与欧几里得算法流程图：</strong></p>
<ul>
  <li><strong>裴蜀引理（定理 5.14）：</strong>设 $a, b \in \mathbb{Z}$ 不全为零，则存在整数 $u, v \in \mathbb{Z}$ 使得 $\operatorname{hcf}(a, b) = au + bv$。</li>
  <li><strong>欧几里得算法流程图（讲义 5.2 节）：</strong>① 输入非负整数 $a, b$（不全为 $0$）；② 判断菱形框 $b = 0$? 若是（Yes），输出 $a$ 作为 $\operatorname{hcf}(a,b)$ 并结束；③ 若否（No），用带余除法求 $a = qb + r$（$0 \le r < b$），更新 $(a, b) := (b, r)$ 并跳回判断框 $b = 0$?。</li>
</ul>
<p><strong>(b) [7 分] 正向辗转相除：</strong>$671 = 2 \times 314 + 43$，$314 = 7 \times 43 + 13$，$43 = 3 \times 13 + 4$，$13 = 3 \times 4 + \mathbf{1}$，$4 = 4 \times 1 + 0$，最后一个非零余数为 $1$，故 $\operatorname{hcf}(671, 314) = \mathbf{1}$。</p>
<p><strong>(c) [5 分] 逆向回代：</strong>$1 = 13 - 3(4) = 10(13) - 3(43) = 10(314) - 73(43) = (\mathbf{-73}) \times 671 + \mathbf{156} \times 314$，即 <strong>$x = -73,\; y = 156$</strong>。</p>
<p><strong>(d) [5 分] 三生素数 $p, p+2, p+4$ 唯一性证明（按模 $3$ 余数分类）：</strong>由带余除法，将素数 $p$ 除以 $3$ 得余数 $r \in \{0, 1, 2\}$：</p>
<ul>
  <li><strong>情形 1 ($p \equiv 0 \pmod 3$)：</strong>此时 $3 \mid p$。因为 $p$ 是素数，必有 $p = 3$（此时 $(3, 5, 7)$ 确皆为素数）。</li>
  <li><strong>情形 2 ($p \equiv 1 \pmod 3$，即 $p = 3q + 1,\; q \ge 1$)：</strong>此时 $p + 2 = 3(q + 1) \ge 6 > 3$，是严格大于 $3$ 的 $3$ 的倍数，故 $p + 2$ 为合数，矛盾！</li>
  <li><strong>情形 3 ($p \equiv 2 \pmod 3$，即 $p = 3q + 2,\; q \ge 0$)：</strong>此时 $p + 4 = 3(q + 2) \ge 6 > 3$，是严格大于 $3$ 的 $3$ 的倍数，故 $p + 4$ 为合数，矛盾！</li>
</ul>
<p>综上，必有 $p = 3$。$\blacksquare$</p>
<p><strong>📋 2024–25 官方评卷反馈 (Q1，译自 <code>Feedback on final exam (1).docx</code>)：</strong><em>“1(a): 总体完成得很好，许多考生对定理和流程图记忆清晰。1(b)&amp;(c): 绝大多数考生掌握了欧几里得算法的步骤以及如何逆向回代求出整数解。1(d): 只有少数考生在本题拿到满分，考生普遍对证明题缺乏信心（不知从模 3 余数切入分类讨论）。”</em></p>`
        },
        {
          qNum: 'Question 2 (a)–(d)',
          topicEn: '[2026–27 Core Ch 6 + Optional Sec 6.9 RSA + Legacy Groups/Permutations] FLT, RSA (p=29, q=41, Deciphering c=(166,53,759)), Group Check (R+, a^b) & Permutation f(x)=2x mod (2n+1)',
          topicZh: '[2026–27 核心 Ch 6 + 选学不考 Sec 6.9 RSA + 旧考纲群与置换] 费马小定理、RSA 解密步骤、群公理判定与倍增置换',
          marks: '25 marks: (a)2 (b)12 (c)3 (d)8',
          questionEn: String.raw`<p><strong>2. (a)</strong> State Fermat's Little Theorem. <code>[2]</code></p>
<p><strong>(b)</strong> Suppose that Alice chooses the primes $p = 29$, $q = 41$ and public key $e = 3$ for the RSA cryptosystem.</p>
<ul>
  <li><strong>(i)</strong> Find the private key $d$ that Alice uses for deciphering. <code>[6]</code></li>
  <li><strong>(ii)</strong> Suppose Alice receives the ciphered message $c = (166, 53, 759)$ which consists of $3$ blocks of integers. Find the steps that Alice uses to decipher the message. (Keep track of your reasoning and write the deciphered message as a formula, it is NOT necessary to find the exact numbers of the message.) <code>[6]</code></li>
</ul>
<p><strong>(c)</strong> Define the binary operation $*$ on $\mathbb{R}^+ = (0, \infty)$ by $a * b = a^b$. Is $(\mathbb{R}^+, *)$ a group? Justify your answer. <code>[3]</code></p>
<p><strong>(d)</strong> Let $n \in \mathbb{N}$ and let $X = \{1, 2, \dots, 2n\}$. Define $f : X \to X$ by letting $f(x)$ be the remainder of $2x$ divided by $2n + 1$. <code>[8]</code></p>
<ul>
  <li><strong>(i)</strong> Prove that $f$ is a permutation of $X$ (i.e., $f \in \operatorname{Sym}(X)$).</li>
  <li><strong>(ii)</strong> For $n = 4$, write $f$ in two-row notation, express $f$ as a product of disjoint cycles, and state its cycle type.</li>
</ul>`,
          questionZh: String.raw`<p><strong>2. (a)</strong> 叙述费马小定理 (Fermat's Little Theorem)。<code>[2]</code></p>
<p><strong>(b)</strong> 设 Alice 在 RSA 密码体制中选取素数 $p = 29, q = 41$ 及公钥指数 $e = 3$。</p>
<ul>
  <li><strong>(i)</strong> 求 Alice 用于解密的私钥 $d$。<code>[6]</code></li>
  <li><strong>(ii)</strong> 设 Alice 收到由 $3$ 个整数块组成的密文 $c = (166, 53, 759)$。写出 Alice 解密该消息的步骤与理由（将解密后的明文写为数学公式即可，无需计算出最终数值）。<code>[6]</code></li>
</ul>
<p><strong>(c)</strong> 在正实数集 $\mathbb{R}^+ = (0, \infty)$ 上定义二元运算 $a * b = a^b$。问 $(\mathbb{R}^+, *)$ 是否构成一个群？请证明你的结论。<code>[3]</code></p>
<p><strong>(d)</strong> 设 $n \in \mathbb{N}$，$X = \{1, 2, \dots, 2n\}$。定义映射 $f : X \to X$ 为：$f(x)$ 是 $2x$ 除以 $2n + 1$ 的余数。<code>[8]</code></p>
<ul>
  <li><strong>(i)</strong> 证明 $f$ 是 $X$ 上的一个置换（即 $f \in \operatorname{Sym}(X)$）。</li>
  <li><strong>(ii)</strong> 当 $n = 4$ 时，写出 $f$ 的双行表示、不相交轮换分解及其轮换型 (cycle type)。</li>
</ul>`,
          solutionEn: String.raw`<p><strong>(a) [2 marks]</strong> Let $p$ be a prime and $a \in \mathbb{Z}$. If $p \nmid a$ (i.e., $\operatorname{hcf}(a, p) = 1$), then $a^{p-1} \equiv 1 \pmod{p}$ (equivalently, $a^p \equiv a \pmod{p}$ for all $a \in \mathbb{Z}$).</p>
<p><strong>(b) [12 marks: (i)6, (ii)6] <em>(Note: Section 6.9 RSA is marked Optional / Not Assessed in the 2026–27 Lecture Notes p. 80 Remark 6.33)</em></strong></p>
<ul>
  <li><strong>(i) Finding private key $d$:</strong> Compute the modulus $N = pq = 29 \times 41 = 1189$ and $\phi = (p-1)(q-1) = 28 \times 40 = 1120$. The private key $d$ satisfies $ed \equiv 1 \pmod{\phi}$, i.e., $3d \equiv 1 \pmod{1120}$. By the Euclidean algorithm, $1120 = 3 \times 373 + 1 \implies 1 = 1120 - 3 \times 373$, so $d \equiv -373 \equiv \mathbf{747} \pmod{1120}$ ($3 \times 747 = 2241 = 2 \times 1120 + 1$).</li>
  <li><strong>(ii) Deciphering steps for $c = (c_1, c_2, c_3) = (166, 53, 759)$:</strong> Since $c_i \equiv m_i^e \pmod{N}$ and $ed = 1 + k(p-1)(q-1)$, by Fermat's Little Theorem and the Chinese Remainder Theorem (Proposition 6.32) each plaintext block $m_i \in \{0, 1, \dots, 1188\}$ is recovered by raising $c_i$ to the power $d = 747$ modulo $N = 1189$:
  $$m_1 = 166^{747} \bmod 1189, \qquad m_2 = 53^{747} \bmod 1189, \qquad m_3 = 759^{747} \bmod 1189$$
  (i.e., the deciphered message is $(m_1, m_2, m_3)$ where $m_i \in \{0, \dots, 1188\}$ satisfies $m_i \equiv c_i^{747} \pmod{1189}$).</li>
</ul>
<p><strong>(c) [3 marks] NOT a group:</strong> The operation $a * b = a^b$ fails <strong>associativity</strong> (and also lacks a two-sided identity element). Counterexample for associativity: take $a = 2, b = 2, c = 3 \in \mathbb{R}^+$. Then $(2 * 2) * 3 = 4^3 = 64$, whereas $2 * (2 * 3) = 2^{(2^3)} = 2^8 = 256 \neq 64$.</p>
<p><strong>(d) [8 marks]</strong></p>
<ul>
  <li><strong>(i) Proof that $f$ is a permutation of $X = \{1, \dots, 2n\}$:</strong> First, for any $x \in X$, $2 \le 2x \le 4n < 2(2n+1)$, and $2n+1 \nmid 2x$ because $\operatorname{hcf}(2, 2n+1) = 1$ and $1 \le x \le 2n < 2n+1$. Thus the remainder $f(x) = 2x \bmod (2n+1)$ lies in $\{1, \dots, 2n\} = X$. Second, if $f(x) = f(y)$ for $x, y \in X$, then $2x \equiv 2y \pmod{2n+1} \implies (2n+1) \mid 2(x - y)$. Since $\operatorname{hcf}(2, 2n+1) = 1$, Corollary 6.16 (Euclid's Lemma) gives $(2n+1) \mid (x - y)$. Since $|x - y| < 2n$, we must have $x = y$. Thus $f : X \to X$ is injective; since $X$ is finite, an injection from $X$ to itself is automatically a bijection (permutation). $\blacksquare$</li>
  <li><strong>(ii) For $n = 4$ ($X = \{1, 2, 3, 4, 5, 6, 7, 8\},\; 2n+1 = 9$):</strong>
  $$f = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\ 2 & 4 & 6 & 8 & 1 & 3 & 5 & 7 \end{pmatrix} = \mathbf{(1\; 2\; 4\; 8\; 7\; 5)(3\; 6)}, \quad \text{cycle type } (6, 2) \text{ (or } 2^1 6^1\text{)}.$$</li>
</ul>
<p><strong>📋 Official 2024–25 Examiner Feedback (Q2, verbatim from <code>Feedback on final exam (1).docx</code>):</strong> <em>"2(a): Most students get full marks on this question. 2(b): Only a few students get full marks on this question. Most students forget the procedure of RSA cryptosystem and the meaning of elements in the definition. 2(c): Most students know the definition of group, and know how to check the conditions, although some of them make mistakes in calculation. 2(d): Nearly half of students get full marks on this question. Many of them forget how to find disjoint cycles and cycle type."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [2 分]</strong> 设 $p$ 为素数，$a \in \mathbb{Z}$。若 $p \nmid a$（即 $\operatorname{hcf}(a,p)=1$），则 $a^{p-1} \equiv 1 \pmod p$。</p>
<p><strong>(b) [12 分：(i)6, (ii)6] <em>（注：2026–27 讲义第 80 页 Remark 6.33 已将第 6.9 节 RSA 标注为选学不考）</em></strong></p>
<ul>
  <li><strong>(i) 求解密私钥 $d$：</strong>计算模数 $N = pq = 29 \times 41 = 1189$ 与 $\phi = (p-1)(q-1) = 28 \times 40 = 1120$。私钥 $d$ 满足 $ed \equiv 1 \pmod{\phi}$，即 $3d \equiv 1 \pmod{1120}$。由辗转相除法 $1120 = 3 \times 373 + 1$ 得 $d \equiv -373 \equiv \mathbf{747} \pmod{1120}$。</li>
  <li><strong>(ii) 解密密文 $c = (166, 53, 759)$ 的步骤与公式：</strong>对每个密文块 $c_i$，由于 $ed \equiv 1 \pmod{(p-1)(q-1)}$，根据费马小定理与中国剩余定理（命题 6.32），Alice 将每个 $c_i$ 计算 $d = 747$ 次幂并对 $N = pq = 1189$ 取最小非负余数 $m_i \in \{0, 1, \dots, 1188\}$：
  $$m_1 \equiv 166^{747} \pmod{1189}, \qquad m_2 \equiv 53^{747} \pmod{1189}, \qquad m_3 \equiv 759^{747} \pmod{1189}$$
  （明文公式即为 $(166^{747} \bmod 1189,\; 53^{747} \bmod 1189,\; 759^{747} \bmod 1189)$）。</li>
</ul>
<p><strong>(c) [3 分] 不是群：</strong>运算 $a * b = a^b$ 不满足<strong>结合律</strong>（且无双侧单位元）。反例：$(2 * 2) * 3 = 4^3 = 64 \neq 2 * (2 * 3) = 2^8 = 256$。</p>
<p><strong>(d) [8 分]</strong></p>
<ul>
  <li><strong>(i)</strong> 因 $\operatorname{hcf}(2, 2n+1) = 1$ 且 $1 \le x \le 2n$，故 $2n+1 \nmid 2x$，余数 $f(x) \in X$。若 $f(x) = f(y)$，则 $2x \equiv 2y \pmod{2n+1}$，由 $\operatorname{hcf}(2, 2n+1) = 1$ 及推论 6.16 消去 $2$ 得 $x \equiv y \pmod{2n+1}$，又 $x, y \in \{1,\dots,2n\}$，故 $x = y$。有限集到自身的单射必为双射，故 $f \in \operatorname{Sym}(X)$。$\blacksquare$</li>
  <li><strong>(ii) 当 $n = 4$（模 $2n+1 = 9$）时：</strong>
  $$f = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\ 2 & 4 & 6 & 8 & 1 & 3 & 5 & 7 \end{pmatrix} = \mathbf{(1\; 2\; 4\; 8\; 7\; 5)(3\; 6)}, \quad \text{轮换型为 } (6, 2).$$</li>
</ul>
<p><strong>📋 2024–25 官方评卷反馈 (Q2，译自 <code>Feedback on final exam (1).docx</code>)：</strong><em>“2(a): 绝大多数考生拿到满分。2(b): 只有少数考生拿到满分，大多数考生忘记了 RSA 密码体制的流程以及定义中各符号（$N=pq$ 与 $(p-1)(q-1)$）的含义。2(c): 大多数考生知道群的定义及如何检验公理，但部分考生计算出错。2(d): 近半数考生拿到满分，但不少考生忘记了如何求不相交轮换分解及轮换型 (cycle type)。”</em></p>`
        },
        {
          qNum: 'Question 3 (a)–(d)',
          topicEn: '[2026–27 Core Ch 1 & Ch 2 + Legacy Combinatorics] Binomial Coefficients, Equivalence Relation, ASSESSMENT Anagrams & Stars-and-Bars',
          topicZh: '[2026–27 核心考纲 Ch 1, 2 + 旧考纲组合计数] 二项式系数、等价关系定义、ASSESSMENT 重排与隔板法概率/不等式',
          marks: '25 marks: (a)4 (b)3 (c)8 (d)10',
          questionEn: String.raw`<p><strong>3. (a)</strong> Compute $\binom{14}{3}$ and $\binom{114}{112}$. <code>[4]</code></p>
<p><strong>(b)</strong> State the definition of an equivalence relation. <code>[3]</code></p>
<p><strong>(c)</strong> How many anagrams are there of 'ASSESSMENT'? Use two different methods to solve this question. Please state clearly the steps of your solutions. <code>[8]</code></p>
<p><strong>(d) (i)</strong> If I choose a non-negative integer solution to the equation $x_1 + x_2 + x_3 + x_4 = 20$ uniformly at random, what is the probability that $x_1 = 5$? <code>[10]</code></p>
<p><strong>(ii)</strong> How many integer solutions are there to $x_1 + x_2 + x_3 \le 46$ with $x_1 \ge 27$, $x_2 \ge -11$, and $x_3 \ge 35$?</p>`,
          questionZh: String.raw`<p><strong>3. (a)</strong> 计算 $\binom{14}{3}$ 与 $\binom{114}{112}$。<code>[4]</code></p>
<p><strong>(b)</strong> 叙述等价关系 (equivalence relation) 的定义。<code>[3]</code></p>
<p><strong>(c)</strong> 单词 'ASSESSMENT' 共有多少种不同的字母重排 (anagrams)？请使用两种不同的方法求解本题，并清晰写出每种方法的步骤。<code>[8]</code></p>
<p><strong>(d) (i)</strong> 从方程 $x_1 + x_2 + x_3 + x_4 = 20$ 的所有非负整数解中等可能地随机选取一个解，求满足 $x_1 = 5$ 的概率。<code>[10]</code></p>
<p><strong>(ii)</strong> 不等式 $x_1 + x_2 + x_3 \le 46$ 在条件 $x_1 \ge 27$，$x_2 \ge -11$ 且 $x_3 \ge 35$ 下共有多少个整数解？</p>`,
          solutionEn: String.raw`<p><strong>(a) [4 marks]</strong> $\binom{14}{3} = \frac{14 \times 13 \times 12}{6} = \mathbf{364}$, and $\binom{114}{112} = \binom{114}{2} = \frac{114 \times 113}{2} = \mathbf{6,441}$.</p>
<p><strong>(b) [3 marks]</strong> A binary relation $\sim$ on a set $X$ is an <strong>equivalence relation</strong> iff for all $x, y, z \in X$ it is: (1) <strong>Reflexive</strong> ($x \sim x$); (2) <strong>Symmetric</strong> ($x \sim y \implies y \sim x$); (3) <strong>Transitive</strong> ($x \sim y \land y \sim z \implies x \sim z$).</p>
<p><strong>(c) [8 marks] Anagrams of 'ASSESSMENT' (length $10$: $\text{S}:4, \text{E}:2, \text{A}:1, \text{M}:1, \text{N}:1, \text{T}:1$):</strong></p>
<ul>
  <li><strong>Method 1 (Multiset Permutation / Division by Symmetry):</strong> Permute all $10$ letters in $10!$ ways and divide by $4!$ (for the $4$ identical $\text{S}$'s) and $2!$ (for the $2$ identical $\text{E}$'s): $\frac{10!}{4!\,2!} = \frac{3,628,800}{48} = \mathbf{75,600}$.</li>
  <li><strong>Method 2 (Successive Slot Selection via Combinations):</strong> Choose $4$ of the $10$ slots for $\text{S}$ in $\binom{10}{4} = 210$ ways, then $2$ of the remaining $6$ slots for $\text{E}$ in $\binom{6}{2} = 15$ ways, and arrange $\text{A, M, N, T}$ in the remaining $4$ slots in $4! = 24$ ways: $210 \times 15 \times 24 = \mathbf{75,600}$.</li>
</ul>
<p><strong>(d) [10 marks]</strong></p>
<ul>
  <li><strong>(i)</strong> Total non-negative integer solutions to $x_1+x_2+x_3+x_4 = 20$: $\binom{20+4-1}{4-1} = \binom{23}{3} = 1,771$. Solutions with $x_1 = 5$ correspond to $x_2+x_3+x_4 = 15$: $\binom{15+3-1}{3-1} = \binom{17}{2} = 136$. Thus the probability is $\frac{\binom{17}{2}}{\binom{23}{3}} = \frac{136}{1771} \quad (\text{or } \mathbf{\frac{136}{1771}})$.</li>
  <li><strong>(ii)</strong> Note the sum of the lower bounds is $27 + (-11) + 35 = 51 > 46$! Specifically, setting $y_1 = x_1 - 27 \ge 0$, $y_2 = x_2 + 11 \ge 0$, $y_3 = x_3 - 35 \ge 0$ gives $y_1 + y_2 + y_3 \le 46 - 51 = -5$, which is impossible since $y_1 + y_2 + y_3 \ge 0$. Thus there are <strong>$0$ solutions</strong>!</li>
</ul>
<p><strong>📋 Official 2024–25 Examiner Feedback (Q3):</strong> <em>"In (c), full marks required clearly explaining TWO genuinely distinct counting methods. In (d)(ii), many students blindly plugged negative numbers into a binomial coefficient formula instead of noticing that $x_1 + x_2 + x_3 \ge 27 - 11 + 35 = 51 > 46$, which immediately gives $0$ solutions!"</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [4 分]</strong> $\binom{14}{3} = \mathbf{364}$，$\binom{114}{112} = \binom{114}{2} = 57 \times 113 = \mathbf{6,441}$。</p>
<p><strong>(b) [3 分]</strong> 集合 $X$ 上的二元关系 $\sim$ 称为<strong>等价关系</strong>，若对所有 $x, y, z \in X$ 满足：(1) <strong>自反性</strong> ($x \sim x$)；(2) <strong>对称性</strong> ($x \sim y \implies y \sim x$)；(3) <strong>传递性</strong> ($x \sim y \land y \sim z \implies x \sim z$)。</p>
<p><strong>(c) [8 分] 'ASSESSMENT' 重排数（共 $10$ 个字母：$\text{S}:4, \text{E}:2, \text{A,M,N,T}:1$）：</strong></p>
<ul>
  <li><strong>方法一（多重集全排列/消序法）：</strong>$\frac{10!}{4!\,2!\,1!\,1!\,1!\,1!} = \frac{3,628,800}{48} = \mathbf{75,600}$。</li>
  <li><strong>方法二（分步选位置法）：</strong>先从 $10$ 个位置选 $4$ 个放 $\text{S}$（$\binom{10}{4}=210$），再从余下 $6$ 个位置选 $2$ 个放 $\text{E}$（$\binom{6}{2}=15$），其余 $4$ 个不同字母全排列（$4!=24$）：$210 \times 15 \times 24 = \mathbf{75,600}$。</li>
</ul>
<p><strong>(d) [10 分]</strong></p>
<ul>
  <li><strong>(i)</strong> 总非负整数解数为 $\binom{20+4-1}{3} = \binom{23}{3} = 1771$；满足 $x_1 = 5$（即 $x_2+x_3+x_4=15$）的解数为 $\binom{15+3-1}{2} = \binom{17}{2} = 136$。故所求概率为 $\mathbf{\frac{136}{1771}}$。</li>
  <li><strong>(ii)</strong> 三个变量的下界之和为 $27 + (-11) + 35 = 51 > 46$！即任意满足下界的整数必有 $x_1 + x_2 + x_3 \ge 51 > 46$，故解的个数为 <strong>$0$</strong>！</li>
</ul>
<p><strong>📋 2024–25 官方评卷反馈 (Q3)：</strong><em>“(c) 必须清晰写出两种不同的计数方法。(d)(ii) 许多考生未检查下界和 $27 - 11 + 35 = 51 > 46$，盲目套用隔板法公式代入负数而失分！”</em></p>`
        },
        {
          qNum: 'Question 4 (a)–(e)',
          topicEn: '[Legacy Syllabus: Graph Theory] Connectedness, Spanning Subgraphs, Spanning Tree Algorithm & Closed Walks on C_97',
          topicZh: '[旧版大纲拓展：图论] 连通图、生成子图定义、补图与生成树算法、奇圈 C_97 上的闭途径长度',
          marks: '25 marks: (a)2 (b)2 (c)4 (d)8 (e)9',
          questionEn: String.raw`<p><strong>4. (a)</strong> State the definition of a connected graph. <code>[2]</code></p>
<p><strong>(b)</strong> State the definition of a spanning subgraph of a graph. <code>[2]</code></p>
<p><strong>(c)</strong> State an algorithm for finding a spanning tree within a connected graph. <code>[4]</code></p>
<p><strong>(d)</strong> Let $G$ be the graph with vertex set $V(G) = \{a, b, c, d, e, f\}$ and edge set $E(G) = \{ac, ad, af, bc, bd, ef\}$. <code>[8]</code></p>
<ul>
  <li><strong>(i)</strong> Draw the complement $\bar{G}$ of $G$.</li>
  <li><strong>(ii)</strong> Write down the degree sequences of $G$ and $\bar{G}$.</li>
  <li><strong>(iii)</strong> Find a spanning tree of $\bar{G}$ using the algorithm from part (c), initialised at vertex $a$. Please state each step clearly.</li>
</ul>
<p><strong>(e)</strong> For which $k \in \mathbb{N}$ does $C_{97}$ contain a closed walk of length $k$? State all the possible choices for $k$, and justify your answer. <code>[9]</code></p>`,
          questionZh: String.raw`<p><strong>4. (a)</strong> 叙述连通图 (connected graph) 的定义。<code>[2]</code></p>
<p><strong>(b)</strong> 叙述图的生成子图 (spanning subgraph) 的定义。<code>[2]</code></p>
<p><strong>(c)</strong> 叙述在连通图中求一棵生成树 (spanning tree) 的算法。<code>[4]</code></p>
<p><strong>(d)</strong> 设图 $G$ 的顶点集为 $V(G) = \{a, b, c, d, e, f\}$，边集为 $E(G) = \{ac, ad, af, bc, bd, ef\}$。<code>[8]</code></p>
<ul>
  <li><strong>(i)</strong> 画出 $G$ 的补图 $\bar{G}$。</li>
  <li><strong>(ii)</strong> 写出 $G$ 与 $\bar{G}$ 的度序列 (degree sequences)。</li>
  <li><strong>(iii)</strong> 从顶点 $a$ 出发，使用 (c) 中的算法求 $\bar{G}$ 的一棵生成树，并清晰写出每一步。</li>
</ul>
<p><strong>(e)</strong> 对哪些正整数 $k \in \mathbb{N}$，圈图 $C_{97}$ 包含长度为 $k$ 的闭途径 (closed walk)？写出所有可能的 $k$ 并证明你的结论。<code>[9]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [2 marks]</strong> A graph $G = (V, E)$ is <strong>connected</strong> if for every pair of vertices $u, v \in V$, there exists a walk (or path) in $G$ from $u$ to $v$.</p>
<p><strong>(b) [2 marks]</strong> A subgraph $H = (V(H), E(H))$ of $G = (V(G), E(G))$ is a <strong>spanning subgraph</strong> if $V(H) = V(G)$ (and $E(H) \subseteq E(G)$).</p>
<p><strong>(c) [4 marks] Spanning Tree Algorithm (Breadth-First / Iterative Vertex Addition):</strong> Start with $T_1 = (\{v_0\}, \emptyset)$. At step $i$ ($1 \le i \le |V|-1$), while $V(T_i) \neq V(G)$, choose an edge $e_i = uv \in E(G)$ with $u \in V(T_i)$ and $v \in V(G) \setminus V(T_i)$, and set $T_{i+1} = (V(T_i) \cup \{v\}, E(T_i) \cup \{e_i\})$. After $|V|-1$ steps, $T_{|V|}$ is a spanning tree of $G$.</p>
<p><strong>(d) [8 marks]</strong></p>
<ul>
  <li><strong>(i) Complement $\bar{G}$:</strong> $V(\bar{G}) = \{a, b, c, d, e, f\}$ and $E(\bar{G}) = \binom{V}{2} \setminus E(G) = \mathbf{\{ab, ae, be, bf, cd, ce, cf, de, df\}}$ ($15 - 6 = 9$ edges).</li>
  <li><strong>(ii) Degree sequences:</strong> In $G$: $\deg_G(a)=3, \deg_G(b)=2, \deg_G(c)=2, \deg_G(d)=2, \deg_G(e)=1, \deg_G(f)=2 \implies \mathbf{(3, 2, 2, 2, 2, 1)}$. In $\bar{G}$ ($\deg_{\bar{G}}(v) = 5 - \deg_G(v)$): $\mathbf{(4, 3, 3, 3, 3, 2)}$.</li>
  <li><strong>(iii) Spanning tree of $\bar{G}$ starting at $a$:</strong> Step 0: $T_1 = (\{a\}, \emptyset)$. Step 1: add $ab, ae \implies V=\{a,b,e\}, E=\{ab, ae\}$. Step 2 (from $b$): add $bf \implies V=\{a,b,e,f\}, E=\{ab, ae, bf\}$. Step 3 (from $e$): add $ce, de \implies V=\{a,b,c,d,e,f\}, E=\mathbf{\{ab, ae, bf, ce, de\}}$ ($5$ edges, connected, acyclic).</li>
</ul>
<p><strong>(e) [9 marks] Closed walks of length $k$ in $C_{97}$:</strong> $C_{97}$ contains a closed walk of length $k \in \mathbb{N}$ <strong>if and only if $k \ge 2$ is even OR $k \ge 97$ is odd</strong> (i.e., $k \in \{2m : m \ge 1\} \cup \{97 + 2m : m \ge 0\}$).</p>
<ul>
  <li><strong>Even $k = 2m \ge 2$:</strong> Pick any edge $uv \in E(C_{97})$ and walk back and forth $m$ times: $u - v - u - v - \dots - u$ (length $2m$).</li>
  <li><strong>Odd $k$:</strong> Any closed walk of odd length must contain an odd cycle. Since the unique cycle in $C_{97}$ has length $97$, no closed walk can have odd length $k < 97$ (deleting the vertices not visited by a walk of length $< 97$ leaves a tree, which is bipartite and has no odd closed walks!). For any odd $k = 97 + 2m$ ($m \ge 0$), traverse the $97$-cycle once and then go back and forth $m$ times along a single edge. $\blacksquare$</li>
</ul>
<p><strong>📋 Official 2024–25 Examiner Feedback (Q4):</strong> <em>"In (b), several students defined a spanning tree instead of a spanning subgraph. In (e), many students forgot that a closed walk (unlike a cycle!) is allowed to repeat vertices and edges, so all even lengths $k = 2, 4, 6, \dots$ and all odd lengths $k = 97, 99, 101, \dots$ are valid."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [2 分]</strong> 图 $G=(V,E)$ 称为<strong>连通图</strong>，若对任意两个顶点 $u, v \in V$，$G$ 中均存在连接 $u$ 与 $v$ 的途径（或路）。</p>
<p><strong>(b) [2 分]</strong> 图 $G$ 的子图 $H$ 称为<strong>生成子图 (spanning subgraph)</strong>，若 $V(H) = V(G)$（包含原图的全部顶点）。</p>
<p><strong>(c) [4 分] 求生成树算法：</strong>初始化 $T_1 = (\{a\}, \emptyset)$；当 $V(T_i) \neq V(G)$ 时，选取一条一端 $u \in V(T_i)$、另一端 $v \notin V(T_i)$ 的边 $uv \in E(G)$，将顶点 $v$ 和边 $uv$ 加入树中，重复 $|V|-1$ 步即得生成树。</p>
<p><strong>(d) [8 分]</strong></p>
<ul>
  <li><strong>(i) 补图 $\bar{G}$ 边集：</strong>$E(\bar{G}) = \mathbf{\{ab, ae, be, bf, cd, ce, cf, de, df\}}$（共 $15 - 6 = 9$ 条边）。</li>
  <li><strong>(ii) 度序列：</strong>$G$ 的度序列为 $\mathbf{(3, 2, 2, 2, 2, 1)}$；$\bar{G}$ 的度序列（用 $5$ 减并倒序）为 $\mathbf{(4, 3, 3, 3, 3, 2)}$。</li>
  <li><strong>(iii) 从 $a$ 出发的生成树：</strong>第 1 步从 $a$ 加入 $ab, ae$；第 2 步从 $b$ 加入 $bf$；第 3 步从 $e$ 加入 $ce, de$，得生成树边集 $E(T) = \mathbf{\{ab, ae, bf, ce, de\}}$。</li>
</ul>
<p><strong>(e) [9 分] $C_{97}$ 中存在长为 $k$ 的闭途径的充要条件：</strong><strong>$k \ge 2$ 为任意正偶数，或 $k \ge 97$ 为任意奇数</strong>（即 $k \in \{2, 4, 6, \dots\} \cup \{97, 99, 101, \dots\}$）。证明：当 $k = 2m \ge 2$ 时，在任意一条边 $uv$ 上往返走 $m$ 次即可；当 $k$ 为奇数时，若 $k < 97$，闭途径无法绕完整个 $97$-圈，所经过的子图是一棵树（二部图，不含奇闭途径），故无解；当 $k = 97 + 2m$ ($m \ge 0$) 时，绕 $C_{97}$ 一周后再在一条边上往返 $m$ 次即得长为 $97+2m$ 的闭途径。$\blacksquare$</p>
<p><strong>📋 2024–25 官方评卷反馈 (Q4)：</strong><em>“(b) 许多考生把生成子图 (spanning subgraph) 误写成了生成树 (spanning tree)。(e) 许多考生混淆了闭途径 (closed walk，允许重复顶点和边) 与圈 (cycle)，漏掉了偶数长度 $2m$ 或 $\ge 97$ 的奇数长度。”</em></p>`
        }
      ]
    },
    {
      year: '2023-24',
      titleShort: '2023–24 Exam + Feedback',
      titleEn: '2023–2024 J1AC Final Examination & Official Examiner Feedback (J1AC_Math (1).pdf & GF_AC.pdf · 3 Hours · 100 Marks)',
      titleZh: '2023–2024 学年 J1AC 期末真题原卷与官方评卷反馈 (J1AC_Math (1).pdf & GF_AC.pdf · 3 小时 · 满分 100 分)',
      summaryEn: '4 compulsory questions (25 marks each, 100 marks total): Q1 Mersenne primes, 7x ≡ 1 (mod 26), prime factorization of 10!, 7^222 mod 11, permutation equation & f^2011 in S_7; Q2 Binomial coefficients & 5-card poker probabilities; Q3 2^n-1 prime => n prime, 42 | n^7-n, 7-cycle square root & Boolean group is Abelian; Q4 2-regular graphs structure & isomorphism classes on 8 and 10 vertices.',
      summaryZh: '四道必答大题（每题 25 分，满分 100 分）：Q1 梅森素数判别、7x ≡ 1 (mod 26)、10! 素因数分解、7^222 mod 11、S_4 置换方程与 S_7 中 f^2011；Q2 二项式系数与五张扑克牌牌型概率；Q3 梅森素数必要条件证明、42 | n^7-n、7-轮换开方与布尔群必为阿贝尔群；Q4 2-正则图结构证明及 8 阶、10 阶非同构分类。含 2023–24 官方评卷反馈全文。',
      questions: [
        {
          qNum: 'Section A · Question 1 (a)–(f)',
          topicEn: '[2026–27 Core Ch 4, Ch 5, Ch 6 + Legacy Permutations] Mersenne Primes, Congruence 7x ≡ 1 (mod 26), 10!, FLT 7^222 mod 11 & Permutations in S_4, S_7',
          topicZh: '[2026–27 核心考纲 Ch 4, 5, 6 + 旧考纲置换群] 梅森素数、同余方程、10! 素因数分解、费马小定理与置换运算',
          marks: '25 marks: (a)4 (b)4 (c)3 (d)4 (e)5 (f)5',
          questionEn: String.raw`<p><strong>1. (a)</strong> Which of the following integers are prime? A) $2^5 - 1 \quad$ B) $2^7 - 1 \quad$ C) $2^9 - 1 \quad$ D) $2^{2024} - 1$ <em>[Hint: use conjectures of Mersenne numbers]</em> <code>[4]</code></p>
<p><strong>(b)</strong> Which elements in the set $\{14, 41, 40, 15\}$ are the solutions of the congruence equation $7x \equiv 1 \pmod{26}$? <code>[4]</code></p>
<p><strong>(c)</strong> Calculate the prime factorization of $10!$. <code>[3]</code></p>
<p><strong>(d)</strong> Use Fermat's Little Theorem to calculate the remainder of $7^{222}$ divided by $11$. <code>[4]</code></p>
<p><strong>(e)</strong> Solve the following permutation equation for $x \in S_4$: $(1\; 4\; 2)^2 \circ x = (2\; 3\; 4)^{-1}$. <code>[5]</code></p>
<p><strong>(f)</strong> Let $f = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ 3 & 7 & 4 & 1 & 6 & 5 & 2 \end{pmatrix} \in S_7$. Find $f^{2011}$. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 下列哪些整数是素数？A) $2^5 - 1 \quad$ B) $2^7 - 1 \quad$ C) $2^9 - 1 \quad$ D) $2^{2024} - 1$ <em>[提示：利用梅森素数的性质]</em> <code>[4]</code></p>
<p><strong>(b)</strong> 集合 $\{14, 41, 40, 15\}$ 中哪些元素是同余方程 $7x \equiv 1 \pmod{26}$ 的解？<code>[4]</code></p>
<p><strong>(c)</strong> 计算 $10!$ 的标准素因数分解。<code>[3]</code></p>
<p><strong>(d)</strong> 利用费马小定理求 $7^{222}$ 除以 $11$ 的余数。<code>[4]</code></p>
<p><strong>(e)</strong> 在 $S_4$ 中求解置换方程：$(1\; 4\; 2)^2 \circ x = (2\; 3\; 4)^{-1}$。<code>[5]</code></p>
<p><strong>(f)</strong> 设 $f = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ 3 & 7 & 4 & 1 & 6 & 5 & 2 \end{pmatrix} \in S_7$，求 $f^{2011}$。<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [4 marks] A) and B) only:</strong> If $2^n - 1$ is prime, $n$ must be prime (since $d \mid n \implies (2^d - 1) \mid (2^n - 1)$). Thus C) $2^9 - 1 = 511 = 7 \times 73$ and D) $2^{2024} - 1$ (divisible by $2^2 - 1 = 3$) are composite, while <strong>A) $2^5 - 1 = 31$</strong> and <strong>B) $2^7 - 1 = 127$</strong> are prime.</p>
<p><strong>(b) [4 marks] $15$ and $41$:</strong> Since $7 \times 15 = 105 = 4 \times 26 + 1 \equiv 1 \pmod{26}$, the solutions satisfy $x \equiv 15 \pmod{26}$. In $\{14, 41, 40, 15\}$, both <strong>$15$</strong> and <strong>$41 = 15 + 26$</strong> satisfy $x \equiv 15 \pmod{26}$.</p>
<p><strong>(c) [3 marks]</strong> Counting prime factors in $10 \times 9 \times 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1$ (or by Legendre's formula): $v_2(10!) = 5 + 2 + 1 = 8$, $v_3(10!) = 3 + 1 = 4$, $v_5(10!) = 2$, $v_7(10!) = 1$. Thus <strong>$10! = 2^8 \times 3^4 \times 5^2 \times 7$</strong>.</p>
<p><strong>(d) [4 marks]</strong> Since $11$ is prime and $11 \nmid 7$, FLT gives $7^{10} \equiv 1 \pmod{11}$. With $222 = 10 \times 22 + 2$, we get $7^{222} = (7^{10})^{22} \cdot 7^2 \equiv 49 = 4 \times 11 + 5 \equiv \mathbf{5} \pmod{11}$.</p>
<p><strong>(e) [5 marks]</strong> Since $(1\; 4\; 2)$ is a $3$-cycle, $((1\; 4\; 2)^2)^{-1} = (1\; 4\; 2)$, and $(2\; 3\; 4)^{-1} = (4\; 3\; 2) = (2\; 4\; 3)$. Multiplying on the left by $(1\; 4\; 2)$ gives:</p>
$$x = (1\; 4\; 2) \circ (2\; 4\; 3) = \mathbf{(1\; 4)(2\; 3)} = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 4 & 3 & 2 & 1 \end{pmatrix}.$$
<p><strong>(f) [5 marks]</strong> Decomposing $f$ into disjoint cycles gives $f = (1\; 3\; 4)(2\; 7)(5\; 6)$, so $\operatorname{ord}(f) = \operatorname{lcm}(3, 2, 2) = 6$. Since $2011 = 6 \times 335 + 1$, we have:</p>
$$f^{2011} = (f^6)^{335} \circ f^1 = \mathbf{f} = (1\; 3\; 4)(2\; 7)(5\; 6) = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ 3 & 7 & 4 & 1 & 6 & 5 & 2 \end{pmatrix}.$$
<p><strong>📋 Official 2023–24 Examiner Feedback (Q1):</strong> <em>"Part (a), (b), (c) and (d) were overall done well. In part (e), some students calculated the inverse of a cycle and the cycle multiplication wrong. In part (f), some students forgot the proper definition of a cycle's order ($\operatorname{lcm}$ of disjoint cycle lengths), which led to incorrect final answers."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [4 分] A) 与 B)：</strong>若 $2^n - 1$ 为素数则 $n$ 必为素数。故 C) $2^9-1 = 511 = 7 \times 73$ 与 D) $2^{2024}-1$ 均为合数，仅有 <strong>A) $2^5-1=31$</strong> 与 <strong>B) $2^7-1=127$</strong> 是素数。</p>
<p><strong>(b) [4 分] $15$ 与 $41$：</strong>因 $7 \times 15 = 105 = 4 \times 26 + 1 \equiv 1 \pmod{26}$，故 $x \equiv 15 \pmod{26}$。集合中满足条件的解为 <strong>$15$</strong> 和 <strong>$41 = 15 + 26$</strong>（注意别漏掉 $41$！）。</p>
<p><strong>(c) [3 分]</strong> 统计 $1,\dots,10$ 中各素因子的幂次得：<strong>$10! = 2^8 \times 3^4 \times 5^2 \times 7$</strong>。</p>
<p><strong>(d) [4 分]</strong> 由费马小定理 $7^{10} \equiv 1 \pmod{11}$，故 $7^{222} = (7^{10})^{22} \cdot 7^2 \equiv 49 \equiv \mathbf{5} \pmod{11}$。</p>
<p><strong>(e) [5 分]</strong> 因 $3$-轮换满足 $((1\; 4\; 2)^2)^{-1} = (1\; 4\; 2)$ 且 $(2\; 3\; 4)^{-1} = (2\; 4\; 3)$，左乘 $(1\; 4\; 2)$ 得：$x = (1\; 4\; 2)(2\; 4\; 3) = \mathbf{(1\; 4)(2\; 3)}$。</p>
<p><strong>(f) [5 分]</strong> 不相交轮换分解为 $f = (1\; 3\; 4)(2\; 7)(5\; 6)$，阶为 $\operatorname{ord}(f) = \operatorname{lcm}(3, 2, 2) = 6$。因 $2011 = 6 \times 335 + 1$，故 $f^{2011} = f^1 = \mathbf{f = (1\; 3\; 4)(2\; 7)(5\; 6)}$。</p>
<p><strong>📋 2023–24 官方评卷反馈 (Q1)：</strong><em>“(a)–(d) 整体作答良好。(e) 部分考生求错了轮换的逆或将轮换复合顺序算反。(f) 部分考生记错了置换阶的定义（应为不相交轮换长度的最小公倍数）。”</em></p>`
        },
        {
          qNum: 'Section A · Question 2 (a)–(b)',
          topicEn: '[2026–27 Core Ch 2 + Legacy Combinatorics] Binomial Coefficients C(26,2), C(1001,999), C(20,10) & 5-Card Poker Hand Probabilities',
          topicZh: '[2026–27 核心考纲 Ch 2 + 旧考纲组合概率] 二项式系数心算与 52 张扑克牌五张牌型（满堂红/四条/同花）概率',
          marks: '25 marks: (a)10 (b)15',
          questionEn: String.raw`<p><strong>2. (a)</strong> Calculate the following: $(i)\; \binom{26}{2}, \quad (ii)\; \binom{1001}{999}, \quad (iii)\; \binom{20}{10}$. <em>[Hint for (iii): $19 \times 17 \times 13 \times 11 = 46189$]</em> <code>[10]</code></p>
<p><strong>(b)</strong> A card player is dealt a hand of $5$ cards from a standard $52$-card deck (4 suits, each containing 13 face values). What is the probability that the player is dealt: <code>[15]</code></p>
<ul>
  <li><strong>(i)</strong> Three cards of the same face value and a pair of the same face value (Full House)?</li>
  <li><strong>(ii)</strong> Four cards of the same face value and one other card (Four of a Kind)?</li>
  <li><strong>(iii)</strong> Five cards of the same suit (Flush, including Straight/Royal Flush)?</li>
</ul>
<p><em>Please write down the mathematical formulations with binomial coefficients and explain your answers. There is no need to compute the exact number.</em></p>`,
          questionZh: String.raw`<p><strong>2. (a)</strong> 计算：$(i)\; \binom{26}{2}, \quad (ii)\; \binom{1001}{999}, \quad (iii)\; \binom{20}{10}$。<em>[提示：$19 \times 17 \times 13 \times 11 = 46189$]</em> <code>[10]</code></p>
<p><strong>(b)</strong> 从标准 $52$ 张扑克牌（$4$ 种花色，每种花色 $13$ 个点数）中随机发 $5$ 张牌。写出下列三种牌型的二项式系数概率表达式并文字说明每个因子的组合意义（无需算出最终小数）：<code>[15]</code></p>
<ul>
  <li><strong>(i)</strong> 三张同点数加一对同点数（满堂红 Full House）；</li>
  <li><strong>(ii)</strong> 四张同点数加一张其他牌（四条 Four of a Kind）；</li>
  <li><strong>(iii)</strong> 五张牌同花色（同花 Flush）。</li>
</ul>`,
          solutionEn: String.raw`<p><strong>(a) [10 marks]</strong></p>
<ul>
  <li><strong>(i)</strong> $\binom{26}{2} = \frac{26 \times 25}{2} = 13 \times 25 = \mathbf{325}$.</li>
  <li><strong>(ii)</strong> $\binom{1001}{999} = \binom{1001}{2} = \frac{1001 \times 1000}{2} = \mathbf{500,500}$.</li>
  <li><strong>(iii)</strong> Simplifying $\frac{20!}{10!\,10!}$ by cancelling even factors $20, 18, 16, 14, 12$ against $10 \times 9 \times 8 \times 7 \times 6$ leaves $2^5 = 32$, and $15 / (5 \times 3) = 1$, $4 / (4 \times 2 \times 1) = 1/2$, so $\binom{20}{10} = 4 \times (19 \times 17 \times 13 \times 11) = 4 \times 46189 = \mathbf{184,756}$.</li>
</ul>
<p><strong>(b) [15 marks: 5 marks each]</strong> Total $5$-card hands: $\binom{52}{5}$.</p>
<ul>
  <li><strong>(i) Full House (Three of a kind + a Pair):</strong> Choose the face value for the triple in $\binom{13}{1} = 13$ ways and its $3$ suits in $\binom{4}{3}$ ways; then choose a different face value for the pair in $\binom{12}{1} = 12$ ways and its $2$ suits in $\binom{4}{2}$ ways:
  $$P(\text{Full House}) = \mathbf{\frac{\binom{13}{1}\binom{4}{3}\binom{12}{1}\binom{4}{2}}{\binom{52}{5}}}.$$</li>
  <li><strong>(ii) Four of a Kind:</strong> Choose the face value for the $4$ matching cards in $\binom{13}{1}$ ways (all $\binom{4}{4}=1$ suits) and choose $1$ remaining card from the $52 - 4 = 48$ other cards in $\binom{48}{1}$ (or $\binom{12}{1}\binom{4}{1}$) ways:
  $$P(\text{Four of a Kind}) = \mathbf{\frac{\binom{13}{1}\binom{4}{4}\binom{48}{1}}{\binom{52}{5}}}.$$</li>
  <li><strong>(iii) Five cards of the same suit:</strong> Choose $1$ of the $4$ suits in $\binom{4}{1}$ ways, and choose $5$ cards out of the $13$ cards in that suit in $\binom{13}{5}$ ways:
  $$P(\text{Same Suit}) = \mathbf{\frac{\binom{4}{1}\binom{13}{5}}{\binom{52}{5}}}.$$</li>
</ul>
<p><strong>📋 Official 2023–24 Examiner Feedback (Q2):</strong> <em>"Most students have done very well in Q2. Most students got the results correct and explained clearly each of the components of the solution."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [10 分]</strong> $(i)\; \binom{26}{2} = \mathbf{325}$；$(ii)\; \binom{1001}{999} = \binom{1001}{2} = \mathbf{500,500}$；$(iii)\; \binom{20}{10} = 4 \times (19 \times 17 \times 13 \times 11) = 4 \times 46189 = \mathbf{184,756}$。</p>
<p><strong>(b) [15 分]</strong> 样本空间总选法数为 $\binom{52}{5}$。</p>
<ul>
  <li><strong>(i) 三带二（Full House）：</strong>先从 $13$ 个点数选 $1$ 个作为三条（$\binom{13}{1}$）并选 $3$ 种花色（$\binom{4}{3}$），再从其余 $12$ 个点数选 $1$ 个作为对子（$\binom{12}{1}$）并选 $2$ 种花色（$\binom{4}{2}$）：$P = \mathbf{\frac{\binom{13}{1}\binom{4}{3}\binom{12}{1}\binom{4}{2}}{\binom{52}{5}}}$。</li>
  <li><strong>(ii) 四条（Four of a Kind）：</strong>从 $13$ 个点数选 $1$ 个全取 $4$ 张（$\binom{13}{1}\binom{4}{4}$），再从其余 $48$ 张牌中任取 $1$ 张单牌（$\binom{48}{1}$）：$P = \mathbf{\frac{\binom{13}{1}\binom{4}{4}\binom{48}{1}}{\binom{52}{5}}}$。</li>
  <li><strong>(iii) 五张同花（Flush）：</strong>从 $4$ 种花色选 $1$ 种（$\binom{4}{1}$），再从该花色的 $13$ 张牌中选 $5$ 张（$\binom{13}{5}$）：$P = \mathbf{\frac{\binom{4}{1}\binom{13}{5}}{\binom{52}{5}}}$。</li>
</ul>
<p><strong>📋 2023–24 官方评卷反馈 (Q2)：</strong><em>“绝大多数考生在 Q2 表现非常出色，计算准确且清晰解释了每个二项式因子的组合意义。”</em></p>`
        },
        {
          qNum: 'Section B · Question 3 (a)–(d)',
          topicEn: '[2026–27 Core Ch 4 & Ch 6 + Legacy Permutations/Groups] Mersenne Prime Proof, 42 | (n^7 - n), 7-Cycle Root & Boolean Group is Abelian',
          topicZh: '[2026–27 核心考纲 Ch 4, 6 + 旧考纲置换与群论] 梅森素数必要条件证明、42 | (n^7-n)、7-轮换还原与布尔群交换性证明',
          marks: '25 marks: (a)6 (b)6 (c)6 (d)7',
          questionEn: String.raw`<p><strong>3. (a)</strong> Show that if $2^n - 1$ is prime, then $n$ is prime. <em>[Hint: $2^{ab} - 1 = (2^a - 1)(2^{a(b-1)} + 2^{a(b-2)} + \cdots + 2^a + 1)$]</em> <code>[6]</code></p>
<p><strong>(b)</strong> Show that if $n$ is a positive integer, then $42$ divides $n^7 - n$. <code>[6]</code></p>
<p><strong>(c)</strong> Let $\beta \in S_7$ be a $7$-cycle with $\beta^4 = (2\; 1\; 4\; 3\; 5\; 6\; 7)$. Find $\beta$. <em>[Hint: check the order of $\beta$]</em> <code>[6]</code></p>
<p><strong>(d) (i)</strong> Write down the definition of an Abelian group. <code>[7]</code></p>
<p><strong>(ii)</strong> A group $(G, *)$ is a Boolean group if and only if all its elements, other than the identity, have order $2$. Prove that every Boolean group is Abelian.</p>`,
          questionZh: String.raw`<p><strong>3. (a)</strong> 证明：若 $2^n - 1$ 是素数，则 $n$ 必是素数。<em>[提示：$2^{ab} - 1 = (2^a - 1)(2^{a(b-1)} + \cdots + 2^a + 1)$]</em> <code>[6]</code></p>
<p><strong>(b)</strong> 证明：若 $n$ 是正整数，则 $42 \mid (n^7 - n)$。<code>[6]</code></p>
<p><strong>(c)</strong> 设 $\beta \in S_7$ 是一个 $7$-轮换，且满足 $\beta^4 = (2\; 1\; 4\; 3\; 5\; 6\; 7)$。求 $\beta$。<em>[提示：利用 $\beta$ 的阶]</em> <code>[6]</code></p>
<p><strong>(d) (i)</strong> 写出阿贝尔群 (Abelian group) 的定义。<code>[7]</code></p>
<p><strong>(ii)</strong> 群 $(G, *)$ 称为布尔群 (Boolean group)，当且仅当其中除单位元外的所有元素的阶均为 $2$。证明：任何布尔群必为阿贝尔群。</p>`,
          solutionEn: String.raw`<p><strong>(a) [6 marks] Proof by contrapositive / contradiction:</strong> Since $2^1 - 1 = 1$ is not prime, $n \ge 2$. Suppose $n$ is composite, so $n = ab$ with integers $1 < a, b < n$. By the given identity:</p>
$$2^n - 1 = 2^{ab} - 1 = (2^a - 1)\left(2^{a(b-1)} + 2^{a(b-2)} + \cdots + 2^a + 1\right).$$
<p>Since $a \ge 2$ and $b \ge 2$, both factors are integers strictly greater than $1$ ($2^a - 1 \ge 3 > 1$ and the second factor $\ge 2^a + 1 \ge 5 > 1$). Hence $2^n - 1$ is composite, contradicting that $2^n - 1$ is prime. Thus $n$ is prime. $\blacksquare$</p>
<p><strong>(b) [6 marks]</strong> Factor $42 = 2 \times 3 \times 7$. By Fermat's Little Theorem (Corollary 6.31):</p>
<ul>
  <li>Modulo $7$ (prime): $n^7 \equiv n \pmod{7} \implies 7 \mid (n^7 - n)$.</li>
  <li>Modulo $3$ (prime): $n^3 \equiv n \pmod{3} \implies n^7 = (n^3)^2 n \equiv n^2 \cdot n = n^3 \equiv n \pmod{3} \implies 3 \mid (n^7 - n)$.</li>
  <li>Modulo $2$ (prime): $n^2 \equiv n \pmod{2} \implies n^7 \equiv n \pmod{2} \implies 2 \mid (n^7 - n)$.</li>
</ul>
<p>Since $2, 3, 7$ are pairwise coprime, Lemma 6.18(a) implies $2 \times 3 \times 7 = 42 \mid (n^7 - n)$. $\blacksquare$</p>
<p><strong>(c) [6 marks]</strong> Since $\beta$ is a $7$-cycle, $\operatorname{ord}(\beta) = 7$, so $\beta^7 = \mathrm{id}$ and $\beta^8 = \beta$. Squaring $\beta^4 = (2\; 1\; 4\; 3\; 5\; 6\; 7)$ (stepping by $2$ positions around the cycle) gives:</p>
$$\beta = \beta^8 = (\beta^4)^2 = (2\; 1\; 4\; 3\; 5\; 6\; 7)^2 = \mathbf{(2\; 4\; 5\; 7\; 1\; 3\; 6)}.$$
<p><strong>(d) [7 marks]</strong></p>
<ul>
  <li><strong>(i)</strong> A group $(G, *)$ is <strong>Abelian</strong> if its binary operation is commutative: $\forall a, b \in G,\; a * b = b * a$.</li>
  <li><strong>(ii)</strong> In a Boolean group $G$, every element $g \in G$ satisfies $g * g = e$, which means $g^{-1} = g$ for all $g \in G$. For any $a, b \in G$, we also have $a * b \in G$, so $(a * b)^{-1} = a * b$. Using the shoe-sock inverse property $(a * b)^{-1} = b^{-1} * a^{-1}$ gives:
  $$a * b = (a * b)^{-1} = b^{-1} * a^{-1} = b * a.$$
  Thus $(G, *)$ is Abelian. $\blacksquare$</li>
</ul>
<p><strong>📋 Official 2023–24 Examiner Feedback (Q3):</strong> <em>"Part (a) was overall done well, although a few students did not understand how to use 'prove by contradiction' to show that $n$ is prime. Part (b) saw mixed results; some students didn't know to use Fermat's Little Theorem. In part (c), some students didn't remember the correct definition of a cycle's order. In part (d), most performed well on (i), and several students managed to prove (ii) using group inverse properties."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [6 分] 反证法/逆否命题证明：</strong>因 $2^1-1=1$ 不是素数，故 $n \ge 2$。假设 $n$ 是合数，则 $n = ab$（其中 $1 < a, b < n$）。由题给恒等式 $2^n - 1 = (2^a - 1)(2^{a(b-1)} + \cdots + 2^a + 1)$，因 $a \ge 2, b \ge 2$，两个因子均严格大于 $1$（$2^a - 1 \ge 3 > 1$ 且第二因子 $\ge 5 > 1$），故 $2^n - 1$ 为合数，矛盾！因此 $n$ 必为素数。$\blacksquare$</p>
<p><strong>(b) [6 分]</strong> 将 $42$ 分解为两两互素的素数之积 $42 = 2 \times 3 \times 7$。由费马小定理：$n^7 \equiv n \pmod 7$；$n^7 = (n^3)^2 n \equiv n^3 \equiv n \pmod 3$；$n^7 \equiv n \pmod 2$。因 $2, 3, 7$ 两两互素，由引理 6.18(a) 得 $42 \mid (n^7 - n)$。$\blacksquare$</p>
<p><strong>(c) [6 分]</strong> 因 $\beta$ 是 $7$-轮换，其阶为 $7$，故 $\beta^7 = \mathrm{id}$，从而 $\beta = \beta^8 = (\beta^4)^2$。将 $\beta^4 = (2\; 1\; 4\; 3\; 5\; 6\; 7)$ 平方（每次跳两步）即得 $\beta = \mathbf{(2\; 4\; 5\; 7\; 1\; 3\; 6)}$。</p>
<p><strong>(d) [7 分]</strong></p>
<ul>
  <li><strong>(i)</strong> 若群 $(G, *)$ 满足交换律（$\forall a, b \in G,\; a * b = b * a$），则称其为<strong>阿贝尔群</strong>。</li>
  <li><strong>(ii)</strong> 布尔群中所有元素满足 $g * g = e$，即每个元素的逆元等于自身 $g^{-1} = g$。对任意 $a, b \in G$，因 $a * b \in G$，有 $a * b = (a * b)^{-1} = b^{-1} * a^{-1} = b * a$，故 $G$ 是阿贝尔群。$\blacksquare$</li>
</ul>
<p><strong>📋 2023–24 官方评卷反馈 (Q3)：</strong><em>“(a) 整体良好。(b) 部分考生不知道用费马小定理拆分为模 $2, 3, 7$ 证明。(c) 部分考生记错了轮换的阶。(d)(ii) 利用群内逆元性质 $(ab)^{-1} = b^{-1}a^{-1}$ 即可简明得证。”</em></p>`
        },
        {
          qNum: 'Section B · Question 4 (a)–(e)',
          topicEn: '[Legacy Syllabus: Graph Theory] 2-Regular Graphs, Structure Proof & Isomorphism Classes on 8 and 10 Vertices',
          topicZh: '[旧版大纲拓展：图论] 2-正则图定义、结构定理证明与 8 阶、10 阶非同构 2-正则图分类',
          marks: '25 marks: (a)3 (b)9 (c)5 (d)3 (e)5',
          questionEn: String.raw`<p><strong>4. (a)</strong> Explain what a $2$-regular graph is. <code>[3]</code></p>
<p><strong>(b)</strong> Draw three distinct $2$-regular graphs, each with $8$ vertices. <code>[9]</code></p>
<p><strong>(c)</strong> Describe the structure of $2$-regular graphs. Justify your answer. <code>[5]</code></p>
<p><strong>(d)</strong> Given two graphs $G_1$ and $G_2$, what condition(s) must be satisfied for them to be isomorphic? <code>[3]</code></p>
<p><strong>(e)</strong> Up to isomorphism, how many distinct $2$-regular graphs are there on $10$ vertices? Describe these graphs. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>4. (a)</strong> 解释什么是 $2$-正则图 ($2$-regular graph)。<code>[3]</code></p>
<p><strong>(b)</strong> 画出三个不同的 $8$ 个顶点的 $2$-正则图。<code>[9]</code></p>
<p><strong>(c)</strong> 描述 $2$-正则图的整体结构，并证明你的结论。<code>[5]</code></p>
<p><strong>(d)</strong> 给定两个图 $G_1$ 与 $G_2$，它们同构 (isomorphic) 必须满足什么条件？<code>[3]</code></p>
<p><strong>(e)</strong> 在同构意义下，$10$ 个顶点上共有多少个互不同构的 $2$-正则图？请描述这些图。<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [3 marks]</strong> A simple graph $G$ is <strong>$2$-regular</strong> if every vertex $v \in V(G)$ has degree exactly $2$ ($\forall v \in V(G),\; \deg(v) = 2$).</p>
<p><strong>(b) [9 marks] Three distinct (non-isomorphic) $2$-regular graphs on $8$ vertices:</strong> (1) $C_8$ (a single $8$-cycle); (2) $C_5 \sqcup C_3$ (disjoint union of a $5$-cycle and a $3$-cycle); (3) $C_4 \sqcup C_4$ (disjoint union of two $4$-cycles).</p>
<p><strong>(c) [5 marks] Structure &amp; Justification:</strong> Every finite $2$-regular simple graph is a <strong>disjoint union of cycles</strong> ($k_i \ge 3$). <em>Proof:</em> In any connected component $H$, start at a vertex $u_1$ and walk along unused edges; since every vertex has degree $2$, each newly entered vertex has a unique exit edge until the walk first revisits a vertex, forming a cycle $C \subseteq H$. Since every vertex of $C$ already has degree $2$ inside $C$, no edge can leave $C$, so $H = C$. $\blacksquare$</p>
<p><strong>(d) [3 marks]</strong> $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$ are <strong>isomorphic</strong> iff there exists a bijection $f : V_1 \to V_2$ such that $\forall u, v \in V_1,\; uv \in E_1 \iff f(u)f(v) \in E_2$.</p>
<p><strong>(e) [5 marks] $5$ isomorphism classes on $10$ vertices</strong> (partitions of $10$ into integers $\ge 3$): (1) $C_{10}$; (2) $C_7 \sqcup C_3$; (3) $C_6 \sqcup C_4$; (4) $C_5 \sqcup C_5$; (5) $C_4 \sqcup C_3 \sqcup C_3$.</p>
<p><strong>📋 Official 2023–24 Examiner Feedback (Q4):</strong> <em>"In (b), some students lost marks because they provided essentially the same graph drawn in different ways—a graph is distinguished by $(V, E)$, not its geometric drawing! In (c), most described the structure correctly, but few proved it rigorously. In (d), some definitions of isomorphism were incomplete."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [3 分]</strong> 若简单图 $G$ 中每个顶点的度数都恰好为 $2$，则称 $G$ 为 <strong>$2$-正则图</strong>。</p>
<p><strong>(b) [9 分] 三个不同的 $8$ 阶 $2$-正则图：</strong>(1) 单个 $8$-圈 $C_8$；(2) $C_5 \sqcup C_3$；(3) $C_4 \sqcup C_4$。</p>
<p><strong>(c) [5 分] 结构与证明：</strong>任意有限 $2$-正则简单图必为<strong>若干个不相交圈的并</strong>。证明：任取一个连通分支 $H$，从一点出发沿未走过的边行走，因每点度数为 $2$，进入新顶点必有唯一离开边，有限步后必首次回到某点形成圈 $C$；因 $C$ 上各点在 $C$ 内度数已满 $2$，无边连向 $C$ 外，故 $H = C$。$\blacksquare$</p>
<p><strong>(d) [3 分]</strong> 存在双射 $f : V_1 \to V_2$ 使得 $\forall u, v \in V_1,\; uv \in E_1 \iff f(u)f(v) \in E_2$。</p>
<p><strong>(e) [5 分] 同构意义下共有 $5$ 个 $10$ 阶 $2$-正则图</strong>（将 $10$ 分拆为 $\ge 3$ 的整数之和）：(1) $C_{10}$；(2) $C_7 \sqcup C_3$；(3) $C_6 \sqcup C_4$；(4) $C_5 \sqcup C_5$；(5) $C_4 \sqcup C_3 \sqcup C_3$。</p>
<p><strong>📋 2023–24 官方评卷反馈 (Q4)：</strong><em>“(b) 部分考生把同一个 $(V,E)$ 画成三种不同几何形状而失分。(c) 很少有考生写出严密证明。(d) 同构定义须同时指明双射与双向保边 $\iff$。”</em></p>`
        }
      ]
    },
    {
      year: '2022-23',
      titleShort: '2022–23 Exam + Feedback',
      titleEn: '2022–2023 J1AC Final Examination & Official Examiner Feedback (Final_exam_math.pdf & generic feedback J1AC 2023 Math.pdf · 3 Hours · 100 Marks)',
      titleZh: '2022–2023 学年 J1AC 期末真题原卷与官方评卷反馈 (Final_exam_math.pdf & generic feedback J1AC 2023 Math.pdf · 3 小时 · 满分 100 分)',
      summaryEn: '4 compulsory questions (25 marks each, 100 marks total): Q1 Coprime product proof (Lemma 6.18b), CRT system (6x≡12 mod 18 & 3x≡1 mod 14), Extended Euclidean hcf(987,376)=47, permutations in S_4 & Cayley table of (Z_5,+); Q2 Stars-and-Bars TV shipping, R uncountable, Vandermonde identity & paths P_{n-1} in K_m; Q3 Bézout & FLT statements, x^86 ≡ 64 (mod 29), a^{pq} ≡ a (mod pq) & 2^a+2 ≡ 0 (mod 17); Q4 Hypercube Q_n & Halved Hypercube HQ_n.',
      summaryZh: '四道必答大题（每题 25 分，满分 100 分）：Q1 互素乘积证明（讲义引理 6.18b 原题）、同余方程组、扩展欧几里得 hcf(987,376)=47、S_4 置换与 (Z_5,+) 凯莱表；Q2 隔板法分配电视机、R 不可数证明、范德蒙恒等式与完全图路计数；Q3 裴蜀引理与费马小定理默写、x^86 ≡ 64 (mod 29)、双素数同余 a^{pq} ≡ a (mod pq) 与 2^a+2 ≡ 0 (mod 17)；Q4 超立方体图 Q_n 与半超立方体图 HQ_n。含 2022–23 官方评卷反馈全文。',
      questions: [
        {
          qNum: 'Section A · Question 1 (a)–(e)',
          topicEn: '[2026–27 Core Ch 5 & Ch 6 + Legacy Permutations/Groups] Coprime Product Proof (Lemma 6.18b), Linear Congruence System, hcf(987, 376), Permutations in S_4 & Cayley Table of (Z_5, +)',
          topicZh: '[2026–27 核心考纲 Ch 5, 6 + 旧考纲置换与群] 互素乘积证明（引理 6.18b）、同余方程组、hcf(987, 376)、S_4 置换运算与 (Z_5, +) 凯莱表',
          marks: '25 marks: (a)5 (b)5 (c)6 (d)5 (e)4',
          questionEn: String.raw`<p><strong>1. (a)</strong> Suppose that $a, b, c$ are integers, $a$ is coprime to $c$, and $b$ is coprime to $c$. Prove that $ab$ and $c$ are coprime. <code>[5]</code></p>
<p><strong>(b)</strong> Find all solutions to the following system of linear congruences: <code>[5]</code></p>
$$\begin{aligned} 6x &\equiv 12 \pmod{18}, \\ 3x &\equiv 1 \pmod{14}. \end{aligned}$$
<p><strong>(c)</strong> Find the following highest common factor and express it as a linear combination of the pair of numbers, using the extended Euclidean algorithm: $\operatorname{hcf}(987, 376)$. <code>[6]</code></p>
<p><strong>(d)</strong> We define the following permutations in $S_4$: <code>[5]</code></p>
<ul>
  <li><strong>(i)</strong> $g_1 := \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 2 & 4 & 3 \end{pmatrix}$ and $g_2 := \begin{pmatrix} 1 & 2 & 3 & 4 \\ 4 & 3 & 2 & 1 \end{pmatrix}$. Express $g_1^{-1},\; g_1 g_2$ and $g_1^2 g_2 g_1^2$ in two-row notation.</li>
  <li><strong>(ii)</strong> Let $g_3 := \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 2 & 4 & 1 \end{pmatrix}$. Is $g_3$ an element of $S_4$? Explain.</li>
</ul>
<p><strong>(e)</strong> Complete the Cayley table for the group of $(\mathbb{Z}_5, +)$. <code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 设 $a, b, c$ 为整数，且 $a$ 与 $c$ 互素，$b$ 与 $c$ 互素。证明：$ab$ 与 $c$ 互素。<code>[5]</code></p>
<p><strong>(b)</strong> 求联立线性同余方程组的全部解：$6x \equiv 12 \pmod{18}$，$3x \equiv 1 \pmod{14}$。<code>[5]</code></p>
<p><strong>(c)</strong> 使用扩展欧几里得算法求 $\operatorname{hcf}(987, 376)$，并将其表示为两数的整数线性组合。<code>[6]</code></p>
<p><strong>(d) (i)</strong> 在 $S_4$ 中设 $g_1 := \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 2 & 4 & 3 \end{pmatrix}$，$g_2 := \begin{pmatrix} 1 & 2 & 3 & 4 \\ 4 & 3 & 2 & 1 \end{pmatrix}$，用双行表示写出 $g_1^{-1},\; g_1 g_2$ 与 $g_1^2 g_2 g_1^2$。<strong>(ii)</strong> 设 $g_3 := \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 2 & 4 & 1 \end{pmatrix}$，问 $g_3$ 是否属于 $S_4$？请说明理由。<code>[5]</code></p>
<p><strong>(e)</strong> 补全加法群 $(\mathbb{Z}_5, +)$ 的凯莱表 (Cayley table)。<code>[4]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [5 marks] Proof via Bézout's Lemma (Lecture Notes Lemma 6.18b):</strong> Since $\operatorname{hcf}(a, c) = 1$ and $\operatorname{hcf}(b, c) = 1$, Bézout's Lemma gives integers $u_1, v_1, u_2, v_2 \in \mathbb{Z}$ such that $a u_1 + c v_1 = 1$ and $b u_2 + c v_2 = 1$. Multiplying these two equations gives:</p>
$$1 = (a u_1 + c v_1)(b u_2 + c v_2) = (ab)(u_1 u_2) + c(a u_1 v_2 + b u_2 v_1 + c v_1 v_2).$$
<p>Any positive common divisor $d$ of $ab$ and $c$ divides this integer linear combination $1$, so $d = 1$. Hence $\operatorname{hcf}(ab, c) = 1$. $\blacksquare$</p>
<p><strong>(b) [5 marks]</strong> Divide $6x \equiv 12 \pmod{18}$ through by $\operatorname{hcf}(6, 18) = 6$ (including the modulus $18$!) to get $x \equiv 2 \pmod{3}$. For $3x \equiv 1 \pmod{14}$, multiply both sides by $3^{-1} \equiv 5 \pmod{14}$ ($3 \times 5 = 15 \equiv 1 \pmod{14}$) to get $x \equiv 5 \pmod{14}$. Since $5 \equiv 2 \pmod{3}$ already satisfies the first congruence and $\operatorname{hcf}(3, 14) = 1$, by CRT the unique solution modulo $3 \times 14 = 42$ is <strong>$x \equiv 5 \pmod{42}$</strong> (i.e., $x = 5 + 42k,\; k \in \mathbb{Z}$).</p>
<p><strong>(c) [6 marks] Extended Euclidean Algorithm for $\operatorname{hcf}(987, 376)$:</strong></p>
$$987 = 2 \times 376 + 235, \quad 376 = 1 \times 235 + 141, \quad 235 = 1 \times 141 + 94, \quad 141 = 1 \times 94 + \mathbf{47}, \quad 94 = 2 \times 47 + 0.$$
<p>Thus $\operatorname{hcf}(987, 376) = \mathbf{47}$. Back-substituting:</p>
$$47 = 141 - 94 = 141 - (235 - 141) = 2(141) - 235 = 2(376 - 235) - 235 = 2(376) - 3(235) = 2(376) - 3(987 - 2 \times 376) = (\mathbf{-3})\times 987 + \mathbf{8}\times 376.$$
<p><strong>(d) [5 marks]</strong></p>
<ul>
  <li><strong>(i)</strong> Since $g_1 = (3\; 4)$ has order $2$, $g_1^{-1} = g_1 = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 2 & 4 & 3 \end{pmatrix}$ and $g_1^2 = \mathrm{id}$. Applying $g_2$ first and then $g_1$:
  $$g_1 g_2 = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 3 & 4 & 2 & 1 \end{pmatrix}, \qquad g_1^2 g_2 g_1^2 = \mathrm{id} \circ g_2 \circ \mathrm{id} = g_2 = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 4 & 3 & 2 & 1 \end{pmatrix}.$$</li>
  <li><strong>(ii) No:</strong> $g_3$ is <strong>not</strong> in $S_4$ because $g_3(1) = g_3(4) = 1$ (not injective) and $3 \notin \operatorname{ran}(g_3)$ (not surjective), so $g_3$ is not a bijection.</li>
</ul>
<p><strong>(e) [4 marks] Cayley table of $(\mathbb{Z}_5, +)$:</strong> The entry in row $[i]_5$ and column $[j]_5$ is $[i + j \bmod 5]_5$ (remember to keep the $[\cdot]_5$ modulo notation!):</p>
<p>Row $[0]_5$: $[0]_5, [1]_5, [2]_5, [3]_5, [4]_5$; Row $[1]_5$: $[1]_5, [2]_5, [3]_5, [4]_5, [0]_5$; Row $[2]_5$: $[2]_5, [3]_5, [4]_5, [0]_5, [1]_5$; Row $[3]_5$: $[3]_5, [4]_5, [0]_5, [1]_5, [2]_5$; Row $[4]_5$: $[4]_5, [0]_5, [1]_5, [2]_5, [3]_5$.</p>
<p><strong>📋 Official 2022–23 Examiner Feedback (Q1):</strong> <em>"(a) A few students got confused between '$a$ is coprime to $c$' and '$a$ is divisible by $c$'. (b) Well done. (c) Well done; a few made arithmetic mistakes in the linear combination. (d) A few students calculated $g_1 g_2$ in the wrong order. (e) A few students lost marks for forgetting to include the modulo $5$ notation $[\cdot]_5$."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [5 分] 裴蜀引理证明（讲义引理 6.18b 原题）：</strong>由 $\operatorname{hcf}(a,c)=1$ 与 $\operatorname{hcf}(b,c)=1$，根据裴蜀定理存在整数 $u_1, v_1, u_2, v_2 \in \mathbb{Z}$ 使 $au_1 + cv_1 = 1$ 且 $bu_2 + cv_2 = 1$。两式相乘得 $(ab)(u_1 u_2) + c(a u_1 v_2 + b u_2 v_1 + c v_1 v_2) = 1$。故 $ab$ 与 $c$ 的任意正公因子必整除 $1$，从而 $\operatorname{hcf}(ab, c) = 1$。$\blacksquare$</p>
<p><strong>(b) [5 分]</strong> 第一式连同模数 $18$ 同除以 $\operatorname{hcf}(6, 18) = 6$ 得 $x \equiv 2 \pmod 3$；第二式同乘 $3$ 模 $14$ 的逆元 $5$ 得 $x \equiv 5 \pmod{14}$。因 $5 \equiv 2 \pmod 3$ 且 $\operatorname{hcf}(3, 14) = 1$，由中国剩余定理得唯一解 <strong>$x \equiv 5 \pmod{42}$</strong>。</p>
<p><strong>(c) [6 分]</strong> 辗转相除：$987 = 2 \times 376 + 235$，$376 = 1 \times 235 + 141$，$235 = 1 \times 141 + 94$，$141 = 1 \times 94 + \mathbf{47}$，$94 = 2 \times 47 + 0$，故 $\operatorname{hcf}(987, 376) = \mathbf{47}$。逆向回代得 $\mathbf{47 = (-3) \times 987 + 8 \times 376}$。</p>
<p><strong>(d) [5 分]</strong> $(i)$ 因 $g_1 = (3\; 4)$ 阶为 $2$，故 $g_1^{-1} = g_1 = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 2 & 4 & 3 \end{pmatrix}$；从右向左复合得 $g_1 g_2 = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 3 & 4 & 2 & 1 \end{pmatrix}$；由 $g_1^2 = \mathrm{id}$ 得 $g_1^2 g_2 g_1^2 = g_2 = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 4 & 3 & 2 & 1 \end{pmatrix}$。$(ii)$ <strong>不属于 $S_4$</strong>：因为 $g_3(1) = g_3(4) = 1$（非单射）且 $3$ 不在值域中（非满射），不是双射。</p>
<p><strong>(e) [4 分]</strong> 第 $[i]_5$ 行第 $[j]_5$ 列填 $[i + j \bmod 5]_5$（切勿漏写 $[\cdot]_5$ 同余类符号！）。</p>
<p><strong>📋 2022–23 官方评卷反馈 (Q1)：</strong><em>“(a) 少数考生把‘互素’与‘整除’混淆。(d) 少数考生把置换乘法 $g_1 g_2$ 的作用顺序算反。(e) 少数考生因漏写模 $5$ 符号 $[\cdot]_5$ 扣分。”</em></p>`
        },
        {
          qNum: 'Section A · Question 2 (a)–(d)',
          topicEn: '[2026–27 Core Ch 1 & Ch 2 + Legacy Combinatorics/Countability/Graphs] Stars-and-Bars TV Shipping, Uncountability of R, Vandermonde Identity & Paths in K_m',
          topicZh: '[2026–27 核心考纲 Ch 1, 2 + 旧考纲组合/可数性/图论] 隔板法分配问题、R 不可数证明、范德蒙恒等式代数证明与完全图路数',
          marks: '25 marks: (a)9 (b)8 (c)4 (d)4',
          questionEn: String.raw`<p><strong>2. (a)</strong> A manufacturer of TVs is shipping $170$ TVs to $5$ stores. At least two of the stores will receive exactly $45$ TVs each, and all stores will receive at least $20$ TVs each. <code>[9]</code></p>
<ul>
  <li><strong>(i)</strong> Find the number of different ways for selecting $2$ stores out of these $5$ stores and shipping $45$ TVs to each of them.</li>
  <li><strong>(ii)</strong> For the remaining $3$ stores, find the number of different ways for shipping the remaining TVs to them.</li>
</ul>
<p><strong>(b)</strong> Write a sketch proof that $\mathbb{R}$ is uncountable. <code>[8]</code></p>
<p><strong>(c)</strong> Let $m, n, k$ be non-negative integers, $k \le n$ and $k \le m$. By using the identity $\sum_{j=0}^{m+n} \binom{m+n}{j} x^j = (1 + x)^{m+n}$, show an algebraic proof of $\sum_{i=0}^{k} \binom{n}{i}\binom{m}{k - i} = \binom{m + n}{k}$. <code>[4]</code></p>
<p><strong>(d)</strong> Let $m, n \in \mathbb{N}^+$ be given such that $m \ge n$. Show that there are $\frac{m!}{2 \cdot (m - n)!}$ many $P_{n-1}$'s in $K_m$, where $P_{n-1}$ denotes a path of length $n - 1$ and $K_m$ denotes a complete graph with $m$ vertices. <code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>2. (a)</strong> 某电视机厂向 $5$ 家门店配送 $170$ 台电视机。其中至少有两家门店各恰好分到 $45$ 台，且所有门店每家至少分到 $20$ 台。<code>[9]</code></p>
<ul>
  <li><strong>(i)</strong> 从 $5$ 家门店中选出 $2$ 家并各配送 $45$ 台，共有多少种不同选法？</li>
  <li><strong>(ii)</strong> 对于剩下的 $3$ 家门店，将剩余的电视机配送给它们（每家至少 $20$ 台），共有多少种不同分法？</li>
</ul>
<p><strong>(b)</strong> 简述证明实数集 $\mathbb{R}$ 不可数 (uncountable) 的过程。<code>[8]</code></p>
<p><strong>(c)</strong> 设 $m, n, k$ 为非负整数且 $k \le n, k \le m$。利用二项式恒等式 $\sum_{j=0}^{m+n} \binom{m+n}{j} x^j = (1 + x)^{m+n}$，给出范德蒙恒等式 $\sum_{i=0}^{k} \binom{n}{i}\binom{m}{k - i} = \binom{m + n}{k}$ 的代数证明。<code>[4]</code></p>
<p><strong>(d)</strong> 设 $m, n \in \mathbb{N}^+$ 且 $m \ge n$。证明：在 $m$ 个顶点的完全图 $K_m$ 中，长度为 $n - 1$ 的路 $P_{n-1}$ 共有 $\frac{m!}{2 \cdot (m - n)!}$ 条。<code>[4]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [9 marks]</strong></p>
<ul>
  <li><strong>(i)</strong> Choosing $2$ stores out of $5$ to receive $45$ TVs each can be done in $\binom{5}{2} = \frac{5 \times 4}{2} = \mathbf{10}$ ways.</li>
  <li><strong>(ii)</strong> After shipping $2 \times 45 = 90$ TVs, there are $170 - 90 = 80$ TVs left for the remaining $3$ stores, with $x_1 + x_2 + x_3 = 80$ and $x_i \ge 20$. Let $y_i = x_i - 20 \ge 0$; then $y_1 + y_2 + y_3 = 80 - 60 = 20$. By Stars-and-Bars, there are $\binom{20 + 3 - 1}{3 - 1} = \binom{22}{2} = \frac{22 \times 21}{2} = \mathbf{231}$ ways.</li>
</ul>
<p><strong>(b) [8 marks] Cantor's Diagonal Argument:</strong> Assume for contradiction that $\mathbb{R}$ (or $(0,1)$) is countable, so we can list all numbers in $(0,1)$ as $x_1, x_2, x_3, \dots$ with decimal expansions $x_i = 0.d_{i1}d_{i2}d_{i3}\dots$ (not ending in $999\dots$). Define $y = 0.b_1 b_2 b_3\dots \in (0,1)$ by choosing $b_n = 1$ if $d_{nn} \neq 1$ and $b_n = 2$ if $d_{nn} = 1$. Since $b_n \neq d_{nn}$ for every $n \in \mathbb{N}^+$, $y \neq x_n$ for all $n$, contradicting that the list was exhaustive. Hence $\mathbb{R}$ is uncountable. $\blacksquare$</p>
<p><strong>(c) [4 marks] Algebraic Proof of Vandermonde's Identity:</strong> For all $x \in \mathbb{R}$, $(1 + x)^{m+n} = (1 + x)^n (1 + x)^m$. Expanding both sides by the Binomial Theorem gives:</p>
$$\sum_{j=0}^{m+n} \binom{m+n}{j} x^j = \left(\sum_{i=0}^{n} \binom{n}{i} x^i\right)\left(\sum_{r=0}^{m} \binom{m}{r} x^r\right).$$
<p>Since $k \le n$ and $k \le m$, collecting the coefficient of $x^k$ on the RHS (where $i + r = k \implies r = k - i$ for $i = 0, 1, \dots, k$) and equating it to the coefficient $\binom{m+n}{k}$ of $x^k$ on the LHS yields $\sum_{i=0}^{k} \binom{n}{i}\binom{m}{k-i} = \binom{m+n}{k}$. $\blacksquare$</p>
<p><strong>(d) [4 marks] Paths $P_{n-1}$ in $K_m$:</strong> A path $P_{n-1}$ of length $n - 1$ consists of $n$ distinct vertices $(v_1, v_2, \dots, v_n)$. In $K_m$, every ordered sequence of $n$ distinct vertices forms a directed path of length $n - 1$, and there are $m(m-1)\cdots(m-n+1) = \frac{m!}{(m-n)!}$ such sequences. For $n \ge 2$, each undirected path $v_1 - v_2 - \dots - v_n$ is counted exactly twice (once as $(v_1, \dots, v_n)$ and once in reverse as $(v_n, \dots, v_1)$). Dividing by $2$ gives $\mathbf{\frac{m!}{2 \cdot (m - n)!}}$. $\blacksquare$</p>
<p><strong>📋 Official 2022–23 Examiner Feedback (Q2):</strong> <em>"(a) Some students did not get full marks on (ii) because of not explaining clearly how $231$ is computed. (b) Generally not answered well; many failed to construct the diagonal sequence $y$. (c) Many students failed to state that equating coefficients of $x^k$ on both sides for $k \le m, n$ gives the result. (d) Some lost marks for not explaining the factor of $1/2$ (reversing the vertex order gives the same undirected path)."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [9 分]</strong> $(i)$ 从 $5$ 家店中选 $2$ 家有 $\binom{5}{2} = \mathbf{10}$ 种。$(ii)$ 剩余 $170 - 90 = 80$ 台分给 $3$ 家店且每家 $x_i \ge 20$，令 $y_i = x_i - 20 \ge 0$，则 $y_1 + y_2 + y_3 = 20$，由隔板法得 $\binom{20+3-1}{3-1} = \binom{22}{2} = \mathbf{231}$ 种。</p>
<p><strong>(b) [8 分]</strong> 反证法：假设 $(0,1) \subseteq \mathbb{R}$ 可数并枚举为 $x_i = 0.d_{i1}d_{i2}d_{i3}\dots$，构造 $y = 0.b_1 b_2 b_3\dots$（当 $d_{nn} \neq 1$ 时取 $b_n = 1$，否则取 $b_n = 2$），则 $y$ 与每个 $x_n$ 在第 $n$ 位小数上不同，矛盾！故 $\mathbb{R}$ 不可数。$\blacksquare$</p>
<p><strong>(c) [4 分]</strong> 利用 $(1+x)^{m+n} = (1+x)^n (1+x)^m$，对右端两个二项式展开相乘；当 $k \le n, k \le m$ 时，比较等式两端 $x^k$ 项的系数（右端由 $i + r = k \implies r = k - i$，$i$ 从 $0$ 到 $k$ 求和）即得 $\sum_{i=0}^k \binom{n}{i}\binom{m}{k-i} = \binom{m+n}{k}$。$\blacksquare$</p>
<p><strong>(d) [4 分]</strong> 长度为 $n-1$ 的路 $P_{n-1}$ 含有 $n$ 个互异顶点。在完全图 $K_m$ 中，任取 $n$ 个顶点的有序排列 $(v_1, \dots, v_n)$ 共有 $\frac{m!}{(m-n)!}$ 种；因无向路正反两个方向 $(v_1, \dots, v_n)$ 与 $(v_n, \dots, v_1)$ 表示同一条路，除以 $2$ 即得 $\mathbf{\frac{m!}{2 \cdot (m - n)!}}$。$\blacksquare$</p>
<p><strong>📋 2022–23 官方评卷反馈 (Q2)：</strong><em>“(a)(ii) 需写明减掉下界 $20$ 后用隔板法的过程。(b) 许多考生未写出对角线序列的显式构造。(c) 需说明比较两端 $x^k$ 的系数。(d) 需解释为何除以 $2$（路的首尾翻转代表同一条无向路）。”</em></p>`
        },
        {
          qNum: 'Section B · Question 3 (a)–(d)',
          topicEn: '[2026–27 Core Ch 5 & Ch 6] Bézout & FLT Statements, x^86 ≡ 64 (mod 29), a^{pq} ≡ a (mod pq) & 2^a + 2 ≡ 0 (mod 17)',
          topicZh: '[2026–27 核心考纲 Ch 5, 6] 裴蜀引理与费马小定理默写、高次同余 x^86 ≡ 64 (mod 29)、双素数同余与指数同余充要条件',
          marks: '25 marks: (a)6 (b)5 (c)6 (d)8',
          questionEn: String.raw`<p><strong>3. (a) (i)</strong> State Bézout's lemma. <strong>(ii)</strong> State Fermat's little theorem. <code>[6]</code></p>
<p><strong>(b)</strong> Find all integers $x$ such that $x^{86} \equiv 64 \pmod{29}$. <code>[5]</code></p>
<p><strong>(c)</strong> Suppose that $p$ and $q$ are distinct primes, $a^p \equiv a \pmod q$ and $a^q \equiv a \pmod p$. Prove that $a^{pq} \equiv a \pmod{pq}$. <code>[6]</code></p>
<p><strong>(d)</strong> Prove that $2^a + 2 \equiv 0 \pmod{17}$ if and only if $a \equiv 5 \pmod 8$. <code>[8]</code></p>`,
          questionZh: String.raw`<p><strong>3. (a) (i)</strong> 叙述裴蜀引理 (Bézout's lemma)。<strong>(ii)</strong> 叙述费马小定理 (Fermat's little theorem)。<code>[6]</code></p>
<p><strong>(b)</strong> 求满足 $x^{86} \equiv 64 \pmod{29}$ 的全部整数 $x$。<code>[5]</code></p>
<p><strong>(c)</strong> 设 $p, q$ 为互异素数，且 $a^p \equiv a \pmod q$，$a^q \equiv a \pmod p$。证明：$a^{pq} \equiv a \pmod{pq}$。<code>[6]</code></p>
<p><strong>(d)</strong> 证明：$2^a + 2 \equiv 0 \pmod{17}$ 当且仅当 $a \equiv 5 \pmod 8$。<code>[8]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [6 marks]</strong></p>
<ul>
  <li><strong>(i) Bézout's Lemma:</strong> Let $a, b \in \mathbb{Z}$ be integers, not both zero. Then there exist integers $x, y \in \mathbb{Z}$ such that $\operatorname{hcf}(a, b) = ax + by$.</li>
  <li><strong>(ii) Fermat's Little Theorem:</strong> Let $p$ be a prime and $a \in \mathbb{Z}$. If $p \nmid a$, then $a^{p-1} \equiv 1 \pmod p$ (and for all $a \in \mathbb{Z}$, $a^p \equiv a \pmod p$).</li>
</ul>
<p><strong>(b) [5 marks]</strong> Since $29$ is prime and $29 \nmid 64$, any solution $x$ satisfies $29 \nmid x$. By Fermat's Little Theorem, $x^{28} \equiv 1 \pmod{29}$. Dividing $86$ by $28$ gives $86 = 3 \times 28 + 2$, so $x^{86} = (x^{28})^3 x^2 \equiv x^2 \pmod{29}$. Thus:</p>
$$x^2 \equiv 64 = 8^2 \pmod{29} \iff 29 \mid (x - 8)(x + 8) \iff \mathbf{x \equiv 8 \text{ or } 21 \pmod{29}} \quad (\text{i.e., } x = 29k \pm 8,\; k \in \mathbb{Z}).$$
<p><strong>(c) [6 marks]</strong> By Fermat's Little Theorem modulo $p$ ($b^p \equiv b \pmod p$) and the given $a^q \equiv a \pmod p$, we have:</p>
$$a^{pq} = (a^q)^p \equiv a^q \equiv a \pmod p \implies p \mid (a^{pq} - a).$$
<p>Similarly, modulo $q$, $a^{pq} = (a^p)^q \equiv a^p \equiv a \pmod q \implies q \mid (a^{pq} - a)$. Since $p$ and $q$ are distinct primes, $\operatorname{hcf}(p, q) = 1$, so Lemma 6.18(a) yields $pq \mid (a^{pq} - a)$, i.e., $a^{pq} \equiv a \pmod{pq}$. $\blacksquare$</p>
<p><strong>(d) [8 marks]</strong> Note $2^4 = 16 \equiv -1 \pmod{17}$ and $2^8 \equiv (-1)^2 = 1 \pmod{17}$, with the first $8$ powers $2^r \bmod 17$ for $r = 0,1,\dots,7$ being $1, 2, 4, 8, 16, 15, 13, 9$ (all distinct!). Also $2^a + 2 \equiv 0 \pmod{17} \iff 2^a \equiv -2 \equiv 15 \pmod{17}$.</p>
<ul>
  <li><strong>($\Leftarrow$) Sufficiency:</strong> If $a \equiv 5 \pmod 8$, write $a = 8q + 5$. Then $2^a = (2^8)^q \cdot 2^5 \equiv 1^q \cdot 32 \equiv 15 \equiv -2 \pmod{17}$, so $2^a + 2 \equiv 0 \pmod{17}$.</li>
  <li><strong>($\Rightarrow$) Necessity:</strong> By the Division Theorem, write $a = 8q + r$ with $0 \le r < 8$. Then $15 \equiv 2^a = (2^8)^q 2^r \equiv 2^r \pmod{17}$. Checking $r \in \{0, 1, \dots, 7\}$, only $r = 5$ gives $2^r \equiv 15 \pmod{17}$. Hence $a \equiv 5 \pmod 8$. $\blacksquare$</li>
</ul>
<p><strong>📋 Official 2022–23 Examiner Feedback (Q3):</strong> <em>"(a) Some students made a mistake in stating the highest common factor part in Bézout's lemma. (b) Some didn't know how to simplify $x^{86}$ using $86 = 3 \times 28 + 2$. (d) Many got the sufficiency ($\Leftarrow$) points, while for necessity ($\Rightarrow$) the key step is writing $a = 8q + r$ with $0 \le r < 8$."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [6 分] (i) 裴蜀引理：</strong>对不全为零的整数 $a, b \in \mathbb{Z}$，存在整数 $x, y \in \mathbb{Z}$ 使得 $\operatorname{hcf}(a, b) = ax + by$。<strong>(ii) 费马小定理：</strong>若 $p$ 为素数且 $p \nmid a$，则 $a^{p-1} \equiv 1 \pmod p$。</p>
<p><strong>(b) [5 分]</strong> 因 $29$ 为素数且 $29 \nmid x$，由费马小定理 $x^{28} \equiv 1 \pmod{29}$。由 $86 = 3 \times 28 + 2$ 得 $x^{86} \equiv x^2 \equiv 64 = 8^2 \pmod{29}$，故 $29 \mid (x-8)(x+8)$，解得 <strong>$x \equiv 8 \text{ 或 } 21 \pmod{29}$</strong>。</p>
<p><strong>(c) [6 分]</strong> 模 $p$ 下由费马小定理及已知条件得 $a^{pq} = (a^q)^p \equiv a^q \equiv a \pmod p$；同理模 $q$ 下有 $a^{pq} = (a^p)^q \equiv a^p \equiv a \pmod q$。因互异素数 $p, q$ 互素，故 $pq \mid (a^{pq} - a)$，即 $a^{pq} \equiv a \pmod{pq}$。$\blacksquare$</p>
<p><strong>(d) [8 分]</strong> 注意 $2^4 = 16 \equiv -1 \pmod{17} \implies 2^8 \equiv 1 \pmod{17}$，且 $r = 0,1,\dots,7$ 时 $2^r \bmod 17$ 依次为 $1, 2, 4, 8, 16, 15, 13, 9$ 互不相同。原式等价于 $2^a \equiv -2 \equiv 15 \pmod{17}$。利用带余除法设 $a = 8q + r$ ($0 \le r < 8$)，则 $2^a = (2^8)^q 2^r \equiv 2^r \pmod{17}$，该式同余于 $15$ 当且仅当 $r = 5$，即 $a \equiv 5 \pmod 8$。$\blacksquare$</p>
<p><strong>📋 2022–23 官方评卷反馈 (Q3)：</strong><em>“(a) 部分考生漏写裴蜀引理中的 $\operatorname{hcf}(a,b)$。(b) 需写出 $86 = 3 \times 28 + 2$ 的带余除法降幂过程。(d) 证明必要性 ($\Rightarrow$) 的关键是用带余除法设 $a = 8q + r$ ($0 \le r < 8$)。”</em></p>`
        },
        {
          qNum: 'Section B · Question 4 (a)–(c)',
          topicEn: '[Legacy Syllabus: Graph Theory] Graph Order/Size/Degree, n-Dimensional Hypercube Q_n & Halved Hypercube HQ_n',
          topicZh: '[旧版大纲拓展：图论] 图的阶/边数/度数定义、n 维超立方体图 Q_n 与半超立方体图 HQ_n 正则性证明',
          marks: '25 marks: (a)6 (b)10 (c)9',
          questionEn: String.raw`<p><strong>4. (a)</strong> Define the following terms: (i) The order of a graph $G$; (ii) The size of a graph $G$; (iii) The degree of a vertex $v$ in a graph $G$. <code>[6]</code></p>
<p><strong>(b)</strong> For $a, b \in \{0, 1\}^n$, define $\Delta(a, b) := \{i \in \{1, \dots, n\} : a_i \neq b_i\}$. The $n$-dimensional hypercube graph $Q_n$ has vertex set $\{0, 1\}^n$ and $ab \in E(Q_n) \iff |\Delta(a, b)| = 1$. <code>[10]</code></p>
<ul>
  <li><strong>(i)</strong> Draw $Q_3$.</li>
  <li><strong>(ii)</strong> Prove that $Q_n$ is $n$-regular and bipartite for each $n \in \mathbb{N}^+$.</li>
</ul>
<p><strong>(c)</strong> Let $HQ_n$ denote the graph whose vertices are sequences $a \in \{0, 1\}^n$ with an even number of $1$'s, and $ab \in E(HQ_n) \iff |\Delta(a, b)| = 2$. <code>[9]</code></p>
<ul>
  <li><strong>(i)</strong> Draw $HQ_4$.</li>
  <li><strong>(ii)</strong> Show that $HQ_n$ is $\frac{n(n-1)}{2}$-regular.</li>
</ul>`,
          questionZh: String.raw`<p><strong>4. (a)</strong> 定义：(i) 图 $G$ 的阶 (order)；(ii) 图 $G$ 的大小/边数 (size)；(iii) 顶点 $v$ 的度数 (degree)。<code>[6]</code></p>
<p><strong>(b)</strong> 对 $a, b \in \{0, 1\}^n$，定义 $\Delta(a, b) := \{i \in \{1, \dots, n\} : a_i \neq b_i\}$。$n$ 维超立方体图 $Q_n$ 顶点集为 $\{0, 1\}^n$，且 $ab \in E(Q_n) \iff |\Delta(a, b)| = 1$。<strong>(i)</strong> 画出 $Q_3$；<strong>(ii)</strong> 证明 $Q_n$ 是 $n$-正则图且是二部图。<code>[10]</code></p>
<p><strong>(c)</strong> 设 $HQ_n$ 的顶点集为 $\{0, 1\}^n$ 中含偶数个 $1$ 的序列，且 $ab \in E(HQ_n) \iff |\Delta(a, b)| = 2$。<strong>(i)</strong> 画出 $HQ_4$；<strong>(ii)</strong> 证明 $HQ_n$ 是 $\frac{n(n-1)}{2}$-正则图。<code>[9]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [6 marks]</strong> (i) <strong>Order</strong> of $G$: the number of vertices $|V(G)|$. (ii) <strong>Size</strong> of $G$: the number of edges $|E(G)|$. (iii) <strong>Degree</strong> $\deg(v)$: the number of edges incident to $v$ (equivalently, the number of neighbours of $v$ in a simple graph).</p>
<p><strong>(b) [10 marks]</strong></p>
<ul>
  <li><strong>(i) $Q_3$:</strong> Cube graph on $8$ vertices $\{000, 001, 010, 011, 100, 101, 110, 111\}$ with $12$ edges connecting strings that differ in exactly $1$ bit.</li>
  <li><strong>(ii) $n$-regular &amp; Bipartite:</strong> For any $a \in \{0,1\}^n$, a neighbour $b$ is obtained by flipping exactly one coordinate $i \in \{1, \dots, n\}$. Since there are $\binom{n}{1} = n$ choices for $i$, every vertex has degree $n$ ($n$-regular). Partition $V(Q_n) = A_{\text{even}} \sqcup A_{\text{odd}}$ according to whether $a$ contains an even or odd number of $1$'s. Flipping a single bit changes the number of $1$'s by $\pm 1$, which always changes its parity! Hence every edge connects a vertex in $A_{\text{even}}$ to a vertex in $A_{\text{odd}}$, so $Q_n$ is bipartite. $\blacksquare$</li>
</ul>
<p><strong>(c) [9 marks]</strong></p>
<ul>
  <li><strong>(i) $HQ_4$:</strong> $V(HQ_4) = \{0000, 0011, 0101, 0110, 1001, 1010, 1100, 1111\}$ ($8$ vertices), where each vertex $a$ is adjacent to the $\binom{4}{2} = 6$ vertices at Hamming distance $2$ (all vertices except $a$ itself and its bitwise complement $\bar{a}$).</li>
  <li><strong>(ii) $\frac{n(n-1)}{2}$-regular:</strong> Fix any $a \in V(HQ_n)$ (which has an even number of $1$'s). Flipping any $2$ coordinates $\{i, j\} \subseteq \{1, \dots, n\}$ changes the number of $1$'s by $-2, 0,$ or $+2$, preserving the even parity of $1$'s! Thus every 2-element subset $\{i, j\} \subseteq \{1, \dots, n\}$ yields a unique neighbour $b \in V(HQ_n)$ with $\Delta(a, b) = \{i, j\}$. Hence $\deg_{HQ_n}(a) = \binom{n}{2} = \frac{n(n-1)}{2}$ for all $a \in V(HQ_n)$. $\blacksquare$</li>
</ul>
<p><strong>📋 Official 2022–23 Examiner Feedback (Q4):</strong> <em>"(a) A few forgot the definition of the order of a graph. (b)(ii) The key is using $|\Delta(a,b)| = 1$ to show the parity of the number of $1$'s changes across every edge. (c)(ii) Convert $|\Delta(a,b)| = 2$ into choosing $2$ positions out of $n$, giving $\binom{n}{2} = \frac{n(n-1)}{2}$."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [6 分]</strong> (i) <strong>阶 (order)</strong>：顶点数 $|V(G)|$；(ii) <strong>大小 (size)</strong>：边数 $|E(G)|$；(iii) <strong>度数 $\deg(v)$</strong>：与顶点 $v$ 关联的边数。</p>
<p><strong>(b) [10 分]</strong> (i) $Q_3$ 为 $8$ 个顶点 $\{0,1\}^3$、$12$ 条边的三维立方体图。(ii) 任取 $a \in \{0,1\}^n$，将其第 $i$ 位 ($i=1,\dots,n$) 取反即得其全部 $n$ 个邻点，故 $Q_n$ 是 $n$-正则图；将顶点按含 $1$ 的个数奇偶性划分为 $A_{\text{even}} \sqcup A_{\text{odd}}$，改变恰好一位必改变 $1$ 的个数的奇偶性，故每条边均连接 $A_{\text{even}}$ 与 $A_{\text{odd}}$，即 $Q_n$ 为二部图。$\blacksquare$</p>
<p><strong>(c) [9 分]</strong> (i) $HQ_4$ 共 $2^{4-1} = 8$ 个偶权顶点，每个顶点与除自身及按位取反顶点 $\bar{a}$ 外的其余 $6$ 个顶点相连（$6$-正则图，共 $24$ 条边）。(ii) 任取偶权序列 $a \in V(HQ_n)$，任选 $n$ 个位置中的 $2$ 个位置同时取反，含 $1$ 的个数变化 $\pm 2$ 或 $0$，仍为偶数！故邻点个数等于从 $n$ 个位置选 $2$ 个位置的组合数 $\binom{n}{2} = \frac{n(n-1)}{2}$，即 $HQ_n$ 是 $\frac{n(n-1)}{2}$-正则图。$\blacksquare$</p>
<p><strong>📋 2022–23 官方评卷反馈 (Q4)：</strong><em>“(b)(ii) 需利用 $|\Delta(a,b)|=1$ 说明相邻顶点中 $1$ 的个数奇偶性相反。(c)(ii) 将 $|\Delta(a,b)|=2$ 转化为从 $n$ 位中选 $2$ 位翻转的组合数 $\binom{n}{2}$。”</em></p>`
        }
      ]
    },
    {
      year: '2021-22',
      titleShort: '2021–22 Exam + Feedback',
      titleEn: '2021–2022 J1AC Final Examination & Official Examiner Feedback (J1AC 2021-22 exam & feedback PDFs · 3 Hours · 100 Marks)',
      titleZh: '2021–2022 学年 J1AC 期末真题原卷与官方评卷反馈 (J1AC 2021-22 exam & feedback PDFs · 3 小时 · 满分 100 分)',
      summaryEn: '4 compulsory questions (25 marks each, 100 marks total): Q1 14^8 mod 9, Extended Euclidean hcf(945,856), induction 2^(20n+2) ≡ 4 (mod 100), S_4 calculations & stabilizer subgroup Fix(x); Q2 Countability of {0} U {pi/n}, equivalence relations ~_A, binomial sum 36^n & graph edge relation E_G; Q3 FLT proof, Quadratic Residues Q_7 & Euler’s criterion (-1 in Q_p => p ≡ 1 mod 4); Q4 Paths in K_m & induced 6-cycle in Q_3.',
      summaryZh: '四道必答大题（每题 25 分，满分 100 分）：Q1 14^8 mod 9、扩展欧几里得 hcf(945,856)、归纳法证模 100 同余、S_4 运算与稳定子群 Fix(x)；Q2 {0} U {pi/n} 可数无穷证明、等价关系 ~_A 下界、二项式和 36^n 与图的边关系传递性；Q3 费马小定理完整证明、模 7 二次剩余群 Q_7 与欧拉判别法；Q4 完全图路数与 Q_3 导出 6-圈。含 2021–22 详细考官评卷反馈。',
      questions: [
        {
          qNum: 'Section A · Question 1 (a)–(e)',
          topicEn: '[2026–27 Core Ch 2, Ch 5, Ch 6 + Legacy Permutations/Groups] 14^8 mod 9, Extended Euclidean hcf(945, 856), Induction 2^{20n+2} ≡ 4 (mod 100), S_4 & Stabilizer Subgroup Fix(x)',
          topicZh: '[2026–27 核心考纲 Ch 2, 5, 6 + 旧考纲置换与子群] 14^8 mod 9、扩展欧几里得 hcf(945, 856)、归纳法证同余、S_4 与不动点子群证明',
          marks: '25 marks: (a)4 (b)6 (c)4 (d)6 (e)5',
          questionEn: String.raw`<p><strong>1. (a)</strong> Find the remainder when $14^8$ is divided by $9$. <code>[4]</code></p>
<p><strong>(b)</strong> Use the extended Euclidean algorithm to find $x, y \in \mathbb{Z}$ s.t. $\operatorname{hcf}(945, 856) = 945x + 856y$. <code>[6]</code></p>
<p><strong>(c)</strong> Use induction to prove that $2^{20n+2} \equiv 4 \pmod{100}$ for all $n \in \mathbb{N}^+$. <code>[4]</code></p>
<p><strong>(d)</strong> Consider $S_4$. Let $f = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 2 & 4 & 3 \end{pmatrix}$ and $g = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 4 & 3 & 2 & 1 \end{pmatrix}$. Calculate $f^2,\; f^2 \circ g^2 \circ f^2$ and $(f \circ g)^{-1}$. <code>[6]</code></p>
<p><strong>(e)</strong> Let $X$ be a set and let $x \in X$ be given. Define $\operatorname{Fix}(x) := \{f \in \operatorname{Sym}(X) : f(x) = x\}$. Prove that $\operatorname{Fix}(x)$ is a subgroup of $\operatorname{Sym}(X)$. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 求 $14^8$ 除以 $9$ 的余数。<code>[4]</code></p>
<p><strong>(b)</strong> 用扩展欧几里得算法求 $x, y \in \mathbb{Z}$ 使得 $\operatorname{hcf}(945, 856) = 945x + 856y$。<code>[6]</code></p>
<p><strong>(c)</strong> 用数学归纳法证明：对一切 $n \in \mathbb{N}^+$，均有 $2^{20n+2} \equiv 4 \pmod{100}$。<code>[4]</code></p>
<p><strong>(d)</strong> 在 $S_4$ 中设 $f = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 2 & 4 & 3 \end{pmatrix}$，$g = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 4 & 3 & 2 & 1 \end{pmatrix}$，计算 $f^2,\; f^2 \circ g^2 \circ f^2$ 与 $(f \circ g)^{-1}$。<code>[6]</code></p>
<p><strong>(e)</strong> 设 $X$ 为集合且 $x \in X$。定义 $\operatorname{Fix}(x) := \{f \in \operatorname{Sym}(X) : f(x) = x\}$。证明 $\operatorname{Fix}(x)$ 是对称群 $\operatorname{Sym}(X)$ 的子群。<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [4 marks]</strong> Modulo $9$: $14 \equiv 5 \equiv -4 \pmod 9 \implies 14^2 \equiv 16 \equiv -2 \pmod 9 \implies 14^8 = (14^2)^4 \equiv (-2)^4 = 16 \equiv \mathbf{7} \pmod 9$.</p>
<p><strong>(b) [6 marks] Extended Euclidean Algorithm for $\operatorname{hcf}(945, 856)$ (Fibonacci-like remainders!):</strong></p>
$$\begin{aligned}
945 &= 1 \times 856 + 89, & 856 &= 9 \times 89 + 55, & 89 &= 1 \times 55 + 34, & 55 &= 1 \times 34 + 21, & 34 &= 1 \times 21 + 13, \\
21 &= 1 \times 13 + 8, & 13 &= 1 \times 8 + 5, & 8 &= 1 \times 5 + 3, & 5 &= 1 \times 3 + 2, & 3 &= 1 \times 2 + \mathbf{1}.
\end{aligned}$$
<p>Back-substituting through the Fibonacci remainders ($1 = 3 - 2 = 2(3) - 5 = 3(5) - 8 = 5(8) - 13 = 8(13) - 21 = 13(21) - 34 = 21(34) - 55 = 34(55) - 21(89) = 34(856 - 9 \times 89) - 21(89) = 34(856) - 327(89)$) gives:</p>
$$1 = (\mathbf{-327}) \times 945 + \mathbf{361} \times 856 \quad (\text{so } x = -327,\; y = 361).$$
<p><strong>(c) [4 marks]</strong> First note $2^{10} = 1024 \equiv 24 \pmod{100} \implies 2^{20} = (2^{10})^2 \equiv 24^2 = 576 \equiv 76 \pmod{100}$. Base case $n = 1$: $2^{22} = 4 \times 2^{20} \equiv 4 \times 76 = 304 \equiv 4 \pmod{100}$. Inductive step: assume $2^{20k+2} \equiv 4 \pmod{100}$. Then $2^{20(k+1)+2} = 2^{20} \cdot 2^{20k+2} \equiv 76 \times 4 = 304 \equiv 4 \pmod{100}$. By PMI, true for all $n \in \mathbb{N}^+$. $\blacksquare$</p>
<p><strong>(d) [6 marks]</strong> Since $f = (3\; 4)$ and $g = (1\; 4)(2\; 3)$ are involutions, $f^2 = \mathrm{id}_4 = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 2 & 3 & 4 \end{pmatrix}$ and $g^2 = \mathrm{id}_4$, so $f^2 \circ g^2 \circ f^2 = \mathbf{\mathrm{id}_4}$. Also $(f \circ g)^{-1} = g^{-1} \circ f^{-1} = g \circ f = \mathbf{\begin{pmatrix} 1 & 2 & 3 & 4 \\ 4 & 3 & 1 & 2 \end{pmatrix}} = (1\; 4\; 2\; 3)$.</p>
<p><strong>(e) [5 marks] Subgroup Test:</strong> (1) <em>Identity:</em> $\mathrm{id}_X(x) = x$, so $\mathrm{id}_X \in \operatorname{Fix}(x)$ (non-empty). (2) <em>Closure:</em> If $f, h \in \operatorname{Fix}(x)$, then $(f \circ h)(x) = f(h(x)) = f(x) = x$, so $f \circ h \in \operatorname{Fix}(x)$. (3) <em>Inverses:</em> If $f \in \operatorname{Fix}(x)$, applying $f^{-1}$ to both sides of $f(x) = x$ gives $x = f^{-1}(x)$, so $f^{-1} \in \operatorname{Fix}(x)$. Thus $\operatorname{Fix}(x) \le \operatorname{Sym}(X)$. $\blacksquare$</p>
<p><strong>📋 Official 2021–22 Examiner Feedback (Q1):</strong> <em>"For (b), most did great on the forward Euclidean algorithm for $\operatorname{hcf}(945, 856)$, but had difficulty getting $x = -327, y = 361$ accurately. For (d), some didn't calculate $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$ in the right order. For (e), many stated the subgroup test conditions inaccurately."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [4 分]</strong> $14 \equiv 5 \equiv -4 \pmod 9 \implies 14^2 \equiv 16 \equiv -2 \pmod 9 \implies 14^8 = (14^2)^4 \equiv (-2)^4 = 16 \equiv \mathbf{7} \pmod 9$。</p>
<p><strong>(b) [6 分]</strong> 辗转相除余数依次为斐波那契数列 $89, 55, 34, 21, 13, 8, 5, 3, 2, 1$，故 $\operatorname{hcf}(945, 856) = 1$；逆向回代得 $1 = (\mathbf{-327}) \times 945 + \mathbf{361} \times 856$（即 $x = -327,\; y = 361$）。</p>
<p><strong>(c) [4 分]</strong> 先算 $2^{10} = 1024 \equiv 24 \pmod{100} \implies 2^{20} \equiv 24^2 = 576 \equiv 76 \pmod{100}$。基础步 $n=1$：$2^{22} \equiv 4 \times 76 = 304 \equiv 4 \pmod{100}$。归纳步：设 $2^{20k+2} \equiv 4 \pmod{100}$，则 $2^{20(k+1)+2} = 2^{20} \cdot 2^{20k+2} \equiv 76 \times 4 = 304 \equiv 4 \pmod{100}$。$\blacksquare$</p>
<p><strong>(d) [6 分]</strong> 因 $f=(3\;4)$ 与 $g=(1\;4)(2\;3)$ 阶均为 $2$，故 $f^2 = \mathrm{id}_4$，$f^2 \circ g^2 \circ f^2 = \mathbf{\mathrm{id}_4}$；且 $(f \circ g)^{-1} = g^{-1} \circ f^{-1} = g \circ f = \mathbf{\begin{pmatrix} 1 & 2 & 3 & 4 \\ 4 & 3 & 1 & 2 \end{pmatrix}}$。</p>
<p><strong>(e) [5 分] 子群判别法：</strong>(1) $\mathrm{id}_X(x) = x \implies \mathrm{id}_X \in \operatorname{Fix}(x)$；(2) 若 $f, h \in \operatorname{Fix}(x)$，则 $(f \circ h)(x) = f(h(x)) = f(x) = x \implies f \circ h \in \operatorname{Fix}(x)$；(3) 若 $f(x) = x$，两边取 $f^{-1}$ 得 $f^{-1}(x) = x \implies f^{-1} \in \operatorname{Fix}(x)$。故 $\operatorname{Fix}(x) \le \operatorname{Sym}(X)$。$\blacksquare$</p>
<p><strong>📋 2021–22 官方评卷反馈 (Q1)：</strong><em>“(b) 许多考生正向辗转相除正确，但在回代求 $x=-327, y=361$ 时算错符号或系数。(d) 注意逆元穿脱法则 $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$。(e) 需严格按子群判别定理验证非空、封闭与逆元。”</em></p>`
        },
        {
          qNum: 'Section A · Question 2 (a)–(d)',
          topicEn: '[2026–27 Core Ch 1 & Ch 2 + Legacy Countability/Relations/Graphs] Countability of {0} U {pi/n}, Equivalence Relations ~_A, Binomial Sum 36^n & Edge Relation E_G',
          topicZh: '[2026–27 核心考纲 Ch 1, 2 + 旧考纲可数性/等价关系/图] {0} U {pi/n} 可数无穷双射、等价关系个数下界、二项式和 36^n 与图的边关系传递性',
          marks: '25 marks: (a)6 (b)7 (c)4 (d)8',
          questionEn: String.raw`<p><strong>2. (a) (i)</strong> Give the definitions of <em>countably-infinite</em> and <em>countable</em> sets. <strong>(ii)</strong> Prove that $X := \{0\} \cup \left\{\frac{\pi}{n} : n \in \mathbb{N}^+\right\}$ is countably-infinite. <code>[6]</code></p>
<p><strong>(b) (i)</strong> Let $X$ be a finite set and let $A \subseteq X$ have at least $2$ elements. Define $\sim_A$ on $X$ by: $x \sim_A y \iff (x = y \text{ or } x, y \in A)$. Prove that $\sim_A$ is an equivalence relation and $A$ is the unique equivalence class of size strictly greater than $1$. <strong>(ii)</strong> Let $n \ge 2$. Use (i) to show there are at least $2^n - n - 1$ equivalence relations on an $n$-element set. <code>[7]</code></p>
<p><strong>(c)</strong> Let $n$ be a non-negative integer. Prove that $36^n = \sum_{k=0}^{2n} \binom{2n}{k} 2^{4n-k}$. <code>[4]</code></p>
<p><strong>(d)</strong> Let $G$ be a graph and define the edge relation $E_G$ on $V(G)$ by $v \,E_G\, w \iff vw \in E(G)$. <strong>(i)</strong> Explain why $E_G$ is symmetric and not reflexive. <strong>(ii)</strong> Find graphs $G$ and $H$ such that $E_G$ is transitive and $E_H$ is not transitive. <code>[8]</code></p>`,
          questionZh: String.raw`<p><strong>2. (a) (i)</strong> 给出可数无穷集与可数集的定义。<strong>(ii)</strong> 证明 $X := \{0\} \cup \left\{\frac{\pi}{n} : n \in \mathbb{N}^+\right\}$ 是可数无穷集。<code>[6]</code></p>
<p><strong>(b) (i)</strong> 设 $X$ 为有限集，子集 $A \subseteq X$ 至少含 $2$ 个元素。在 $X$ 上定义 $x \sim_A y \iff (x = y \text{ 或 } x, y \in A)$。证明 $\sim_A$ 是等价关系，且 $A$ 是唯一元素个数严格大于 $1$ 的等价类。<strong>(ii)</strong> 设 $n \ge 2$，利用 (i) 证明 $n$ 元集合上至少有 $2^n - n - 1$ 个不同的等价关系。<code>[7]</code></p>
<p><strong>(c)</strong> 设 $n \ge 0$ 为非负整数。证明：$36^n = \sum_{k=0}^{2n} \binom{2n}{k} 2^{4n-k}$。<code>[4]</code></p>
<p><strong>(d)</strong> 在图 $G$ 的顶点集 $V(G)$ 上定义边关系 $v \,E_G\, w \iff vw \in E(G)$。<strong>(i)</strong> 解释为何 $E_G$ 是对称的但不是自反的（当 $V(G) \neq \emptyset$ 时）。<strong>(ii)</strong> 分别找出图 $G$ 与 $H$，使得 $E_G$ 具有传递性而 $E_H$ 不具有传递性。<code>[8]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [6 marks]</strong> (i) $X$ is <em>countably-infinite</em> if there exists a bijection $f : \mathbb{N}^+ \to X$; $X$ is <em>countable</em> if it is finite or countably-infinite. (ii) Define $f : \mathbb{N}^+ \to X$ piecewise by <strong>$f(1) = 0$ and $f(n) = \frac{\pi}{n-1}$ for all $n \ge 2$</strong> (Hilbert-hotel shift!). Then $f$ is injective (since $\pi/(n-1) > 0$ and $\pi/(n-1) = \pi/(m-1) \implies n = m$) and surjective onto $\{0\} \cup \{\pi/k : k \in \mathbb{N}^+\} = X$. $\blacksquare$</p>
<p><strong>(b) [7 marks]</strong></p>
<ul>
  <li><strong>(i)</strong> Reflexive: $x = x \implies x \sim_A x$. Symmetric: both $x = y$ and $x, y \in A$ are symmetric in $x, y$. Transitive: if $x \sim_A y$ and $y \sim_A z$, either $x=y$ or $y=z$ (immediate), or $x, y \in A$ and $y, z \in A \implies x, z \in A \implies x \sim_A z$. For $a \in A$, $[a]_{\sim_A} = \{y \in X : y = a \text{ or } y \in A\} = A$, which has size $|A| \ge 2$; for $x \notin A$, $[x]_{\sim_A} = \{x\}$ has size $1$. Thus $A$ is the unique equivalence class of size $> 1$.</li>
  <li><strong>(ii)</strong> By the uniqueness of $A$ in (i), distinct subsets $A, B \subseteq X$ of size $\ge 2$ yield distinct equivalence relations $\sim_A \neq \sim_B$. An $n$-element set has $2^n - \binom{n}{0} - \binom{n}{1} = 2^n - n - 1$ subsets of size $\ge 2$, plus the equality relation $=$ (where all classes have size $1$), giving at least $(2^n - n - 1) + 1 > 2^n - n - 1$ equivalence relations. $\blacksquare$</li>
</ul>
<p><strong>(c) [4 marks]</strong> By the Binomial Theorem with $a = 2$ and $b = 4$:</p>
$$\sum_{k=0}^{2n} \binom{2n}{k} 2^{4n-k} = \sum_{k=0}^{2n} \binom{2n}{k} 2^{2(2n-k)} \cdot 2^k = \sum_{k=0}^{2n} \binom{2n}{k} 4^{2n-k} \cdot 2^k = (4 + 2)^{2n} = 6^{2n} = 36^n. \quad \blacksquare$$
<p><strong>(d) [8 marks]</strong></p>
<ul>
  <li><strong>(i)</strong> Simple graphs have undirected edges ($vw \in E \iff wv \in E$, so symmetric) and no loops ($vv \notin E$, so not reflexive whenever $V(G) \neq \emptyset$).</li>
  <li><strong>(ii) Crucial Quantifier Trap!</strong> Notice that if $G$ has <strong>any</strong> edge $uv \in E(G)$, then $u \,E_G\, v$ and $v \,E_G\, u$; transitivity ($\forall x, y, z$, including $z = x$!) would force $u \,E_G\, u$, i.e., a self-loop $uu \in E(G)$, impossible in a simple graph! Therefore, $E_G$ is transitive <strong>if and only if $G$ has NO edges ($E(G) = \emptyset$, an empty/edgeless graph, where transitivity holds vacuously)!</strong> For $H$ where $E_H$ is not transitive, any graph with at least one edge works (e.g., $H = K_2$ or $P_3$).</li>
</ul>
<p><strong>📋 Official 2021–22 Examiner Feedback (Q2):</strong> <em>"In (a)(ii), a common mistake was defining a bijection to $X \setminus \{0\}$ without mapping an element to $0$, or writing $f(n) = \pi/n$ at $n = 0$. In (c), do not use induction—just apply the Binomial Theorem to $(4+2)^{2n}$! In (d)(ii), NO ONE found a correct graph $G$ where $E_G$ is transitive because students mistakenly thought $\forall x, y, z$ requires $x, y, z$ to be distinct! If $uv \in E(G)$, taking $x=u, y=v, z=u$ violates transitivity because $uu \notin E(G)$, so $G$ must have NO edges!"</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [6 分]</strong> (i) 存在双射 $f: \mathbb{N}^+ \to X$ 称为可数无穷；有限或可数无穷称为可数。(ii) 分段构造双射 $f: \mathbb{N}^+ \to X$：<strong>令 $f(1) = 0$，且当 $n \ge 2$ 时 $f(n) = \frac{\pi}{n-1}$</strong>（希尔伯特旅馆平移法！），显然既是单射又是满射。$\blacksquare$</p>
<p><strong>(b) [7 分]</strong> (i) 易证自反、对称、传递性；当 $a \in A$ 时等价类 $[a]_{\sim_A} = A$（大小 $\ge 2$），当 $x \notin A$ 时等价类 $[x]_{\sim_A} = \{x\}$（大小为 $1$），故 $A$ 是唯一大小 $>1$ 的等价类。(ii) 由 $A$ 的唯一性，不同的大小 $\ge 2$ 的子集 $A \subseteq X$ 产生不同的等价关系 $\sim_A$，而大小 $\ge 2$ 的子集共有 $2^n - \binom{n}{0} - \binom{n}{1} = 2^n - n - 1$ 个（外加全单元素类的相等关系），故至少有 $2^n - n - 1$ 个等价关系。$\blacksquare$</p>
<p><strong>(c) [4 分] 二项式定理秒杀（切勿用归纳法硬算！）：</strong></p>
$$\sum_{k=0}^{2n} \binom{2n}{k} 2^{4n-k} = \sum_{k=0}^{2n} \binom{2n}{k} 4^{2n-k} \cdot 2^k = (4 + 2)^{2n} = 6^{2n} = 36^n. \quad \blacksquare$$
<p><strong>(d) [8 分]</strong> (i) 简单图是无向图（对称）且无自环（非自反）。(ii) <strong>全卷最大量词陷阱！</strong>传递性定义为 $\forall x, y, z \in V(G),\; (x \,E_G\, y \land y \,E_G\, z) \implies x \,E_G\, z$，其中 <strong>$x, y, z$ 不必互异</strong>！只要图 $G$ 含有一条边 $uv \in E(G)$，取 $x = u, y = v, z = u$，由 $u \,E_G\, v$ 且 $v \,E_G\, u$ 就必须推出自环 $u \,E_G\, u$，这在简单图中不可能成立！因此，<strong>$E_G$ 具有传递性当且仅当 $G$ 是不含任何边的空图 ($E(G) = \emptyset$)</strong>（此时前提恒假，传递性空真成立）！而任取含至少一条边的图（如 $H = K_2$ 或 $P_3$），$E_H$ 即不具传递性。</p>
<p><strong>📋 2021–22 官方评卷反馈 (Q2)：</strong><em>“(a)(ii) 许多考生只构造了到 $X \setminus \{0\}$ 的双射而漏掉了 $0$！(c) 用二项式定理 $(4+2)^{2n}$ 一步即得，试图用归纳法的考生几乎全部失败。(d)(ii) 全场无人答对 $G$！因为考生误以为传递性量词 $\forall x,y,z$ 要求 $x,y,z$ 互不相同——事实上只要有一条边 $uv$，取 $z=x=u$ 就会导出矛盾，故 $G$ 必须是无边图！”</em></p>`
        },
        {
          qNum: 'Section B · Question 3 (a)–(e)',
          topicEn: '[2026–27 Core Ch 6 + Legacy Groups] Proof of Fermat’s Little Theorem, Quadratic Residues Q_7 & Euler’s Criterion (-1 in Q_p => p ≡ 1 mod 4)',
          topicZh: '[2026–27 核心考纲 Ch 6 + 旧考纲群论] 费马小定理完整证明、模 7 二次剩余子群 Q_7 与欧拉判别条件证明',
          marks: '25 marks: (a)7 (b)3 (c)7 (d)4 (e)4',
          questionEn: String.raw`<p><strong>3. (a)</strong> State and prove Fermat's little theorem. <code>[7]</code></p>
<p>Let $p$ be an odd prime.</p>
<p><strong>(b)</strong> Show that for all integers $a$ not divisible by $p$, $a^{(p-1)/2} \equiv \pm 1 \pmod p$. <code>[3]</code></p>
<p><em>An integer $a$ is called a quadratic residue modulo $p$ if $a$ is not divisible by $p$ and there exists an integer $x$ such that $x^2 \equiv a \pmod p$.</em></p>
<p><strong>(c)</strong> Define $Q_7 := \{[a]_7 : a \in \mathbb{Z} \text{ is a quadratic residue modulo } 7\}$. Determine the elements of $Q_7$ and show that it is a subgroup of $(\mathbb{Z}_7 \setminus \{[0]_7\}, \cdot)$. <code>[7]</code></p>
<p><strong>(d)</strong> Prove that if $a$ is a quadratic residue modulo $p$, then $a^{(p-1)/2} \equiv 1 \pmod p$. <code>[4]</code></p>
<p><strong>(e)</strong> Show that if $-1$ is a quadratic residue modulo $p$, then $p \equiv 1 \pmod 4$. <code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>3. (a)</strong> 叙述并证明费马小定理 (Fermat's little theorem)。<code>[7]</code></p>
<p>设 $p$ 为奇素数。</p>
<p><strong>(b)</strong> 证明：对所有不被 $p$ 整除的整数 $a$，均有 $a^{(p-1)/2} \equiv \pm 1 \pmod p$。<code>[3]</code></p>
<p><strong>(c)</strong> 定义模 $7$ 的二次剩余集合 $Q_7 := \{[a]_7 : p \nmid a \text{ 且 } \exists x \in \mathbb{Z},\; x^2 \equiv a \pmod 7\}$。求出 $Q_7$ 的全部元素，并证明它是乘法群 $(\mathbb{Z}_7 \setminus \{[0]_7\}, \cdot)$ 的子群。<code>[7]</code></p>
<p><strong>(d)</strong> 证明：若 $a$ 是模 $p$ 的二次剩余，则 $a^{(p-1)/2} \equiv 1 \pmod p$。<code>[4]</code></p>
<p><strong>(e)</strong> 证明：若 $-1$ 是模 $p$ 的二次剩余，则 $p \equiv 1 \pmod 4$。<code>[4]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [7 marks] Statement &amp; Proof of FLT:</strong> If $p$ is prime and $p \nmid a$, then $a^{p-1} \equiv 1 \pmod p$. <em>Proof:</em> Consider the $p-1$ integers $a, 2a, \dots, (p-1)a$. None is divisible by $p$, and if $ia \equiv ja \pmod p$ for $1 \le i, j \le p-1$, cancelling $a$ (since $\operatorname{hcf}(a,p)=1$) gives $i \equiv j \pmod p \implies i = j$. Thus their remainders modulo $p$ are a permutation of $1, 2, \dots, p-1$. Multiplying them together gives $a^{p-1}(p-1)! \equiv (p-1)! \pmod p$. Since $\operatorname{hcf}((p-1)!, p) = 1$, cancelling $(p-1)!$ yields $a^{p-1} \equiv 1 \pmod p$. $\blacksquare$</p>
<p><strong>(b) [3 marks]</strong> Let $b = a^{(p-1)/2}$. By FLT, $b^2 = a^{p-1} \equiv 1 \pmod p$, so $p \mid (b^2 - 1) = (b - 1)(b + 1)$. Since $p$ is prime, Euclid's Lemma gives $p \mid (b - 1)$ or $p \mid (b + 1)$, i.e., $a^{(p-1)/2} \equiv 1 \text{ or } -1 \pmod p$. $\blacksquare$</p>
<p><strong>(c) [7 marks]</strong> Squaring all non-zero classes modulo $7$: $[1]_7^2 = [6]_7^2 = [1]_7$, $[2]_7^2 = [5]_7^2 = [4]_7$, $[3]_7^2 = [4]_7^2 = [2]_7$ (and no square equals $[3]_7, [5]_7,$ or $[6]_7$). Thus <strong>$Q_7 = \{[1]_7, [2]_7, [4]_7\}$</strong>. It is a subgroup because $[1]_7 \in Q_7$, it is closed under multiplication (including squaring elements: $[2]_7 \cdot [2]_7 = [4]_7$, $[2]_7 \cdot [4]_7 = [1]_7$, $[4]_7 \cdot [4]_7 = [2]_7$), and $[1]_7^{-1} = [1]_7,\; [2]_7^{-1} = [4]_7,\; [4]_7^{-1} = [2]_7 \in Q_7$. $\blacksquare$</p>
<p><strong>(d) [4 marks]</strong> Since $a$ is a quadratic residue modulo $p$, $p \nmid a$ and there exists $x \in \mathbb{Z}$ with $x^2 \equiv a \pmod p$ (so $p \nmid x$). Raising both sides to the positive integer power $(p-1)/2$ and applying FLT to $x$ gives:</p>
$$a^{(p-1)/2} \equiv (x^2)^{(p-1)/2} = x^{p-1} \equiv 1 \pmod p. \quad \blacksquare$$
<p><strong>(e) [4 marks]</strong> If $-1$ is a quadratic residue modulo $p$, part (d) gives $(-1)^{(p-1)/2} \equiv 1 \pmod p$. Since $p$ is an <strong>odd</strong> prime ($p \ge 3$), $p \nmid 2$, so $-1 \not\equiv 1 \pmod p$. Since $(-1)^{(p-1)/2} \in \{1, -1\}$, we must have $(-1)^{(p-1)/2} = 1$, which means $(p-1)/2$ is even, i.e., $(p-1)/2 = 2k \implies p = 4k + 1 \equiv 1 \pmod 4$. $\blacksquare$</p>
<p><strong>📋 Official 2021–22 Examiner Feedback (Q3):</strong> <em>"(b) The fact that $p$ is prime is crucial ($p \mid (b-1)(b+1) \implies p \mid (b-1) \text{ or } p \mid (b+1)$)—do not raise a congruence to a fractional power $1/2$! (c) Show why $[3]_7, [5]_7, [6]_7 \notin Q_7$ by squaring all $6$ non-zero elements, and check $[x]_7^2 \in Q_7$ in the subgroup test. (d) A shocking number of students proved the wrong implication! (e) You must use that $p \ge 3$ is odd to justify why $(-1)^{(p-1)/2} \equiv 1 \pmod p \implies (-1)^{(p-1)/2} = 1$."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [7 分]</strong> 见第 6.8 节定理 6.30 的标准重排证明：考察 $\{a, 2a, \dots, (p-1)a\} \bmod p$ 与 $\{1, 2, \dots, p-1\}$ 构成双射，连乘得 $a^{p-1}(p-1)! \equiv (p-1)! \pmod p$，消去与 $p$ 互素的 $(p-1)!$ 即得 $a^{p-1} \equiv 1 \pmod p$。$\blacksquare$</p>
<p><strong>(b) [3 分]</strong> 令 $b = a^{(p-1)/2}$，由费马小定理得 $b^2 = a^{p-1} \equiv 1 \pmod p \implies p \mid (b-1)(b+1)$。因 $p$ 是素数，由欧几里得引理得 $p \mid (b-1)$ 或 $p \mid (b+1)$，即 $a^{(p-1)/2} \equiv \pm 1 \pmod p$。$\blacksquare$</p>
<p><strong>(c) [7 分]</strong> 逐一平方模 $7$ 的全部 $6$ 个非零类：$[\pm 1]_7^2 = [1]_7, [\pm 2]_7^2 = [4]_7, [\pm 3]_7^2 = [2]_7$（而 $[3]_7, [5]_7, [6]_7$ 均不出现），故 <strong>$Q_7 = \{[1]_7, [2]_7, [4]_7\}$</strong>。验证单位元 $[1]_7 \in Q_7$、两两乘积（含自身平方！）封闭且逆元 $[2]_7^{-1} = [4]_7 \in Q_7$，即为子群。$\blacksquare$</p>
<p><strong>(d) [4 分]</strong> 设 $a \equiv x^2 \pmod p$ ($p \nmid x$)，两边同取正整数次幂 $(p-1)/2$ 并对 $x$ 用费马小定理得 $a^{(p-1)/2} \equiv (x^2)^{(p-1)/2} = x^{p-1} \equiv 1 \pmod p$。$\blacksquare$</p>
<p><strong>(e) [4 分]</strong> 由 (d) 知 $(-1)^{(p-1)/2} \equiv 1 \pmod p$。因 $p \ge 3$ 为<strong>奇素数</strong>，有 $-1 \not\equiv 1 \pmod p$，故只能有整数等式 $(-1)^{(p-1)/2} = 1$，从而 $(p-1)/2$ 为偶数，即 $p \equiv 1 \pmod 4$。$\blacksquare$</p>
<p><strong>📋 2021–22 官方评卷反馈 (Q3)：</strong><em>“(b) 严禁对同余式直接开 $1/2$ 次方！必须用 $p \mid (b-1)(b+1)$ 与素数欧几里得引理。(d) 大量考生把证明方向搞反！(e) 必须点明奇素数 $p \ge 3$ 下 $-1 \not\equiv 1 \pmod p$ 才能推出 $(-1)^{(p-1)/2} = 1$。”</em></p>`
        },
        {
          qNum: 'Section B · Question 4 (a)–(e)',
          topicEn: '[Legacy Syllabus: Graph Theory] Graph & Subgraph Definitions, Paths of Length n in K_m & Induced 6-Cycle in 3-Cube Q_3',
          topicZh: '[旧版大纲拓展：图论] 图与子图定义、完全图 K_m 中长为 n 的路数及三维超立方体 Q_3 的导出 6-圈',
          marks: '25 marks: (a)5 (b)6 (c)6 (d)4 (e)4',
          questionEn: String.raw`<p><strong>4. (a)</strong> Define the terms <em>graph</em> and <em>subgraph</em>. <code>[5]</code></p>
<p><strong>(b)</strong> Let $m, n$ be positive integers, with $m > n$. Calculate the number of paths of length $n$ in a complete graph with $m$ vertices. <code>[6]</code></p>
<p>Consider the graph $G$ with vertex set $\{0, 1\}^3$ where the neighbours of $xyz$ are $(1-x)yz,\; x(1-y)z,$ and $xy(1-z)$.</p>
<p><strong>(c)</strong> Draw $G$ and show that it is bipartite. <code>[6]</code></p>
<p><strong>(d)</strong> Find an <em>induced</em> cycle of length $6$ in $G$. <code>[4]</code></p>
<p><strong>(e)</strong> Show that there is no <em>induced</em> cycle in $G$ of longer length. <code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>4. (a)</strong> 定义图 (graph) 与子图 (subgraph)。<code>[5]</code></p>
<p><strong>(b)</strong> 设正整数 $m > n$。计算 $m$ 个顶点的完全图 $K_m$ 中长度为 $n$ 的路 (paths of length $n$) 的数量。<code>[6]</code></p>
<p>设图 $G$ 的顶点集为 $\{0, 1\}^3$，每个顶点 $xyz$ 的邻点为 $(1-x)yz,\; x(1-y)z$ 与 $xy(1-z)$。</p>
<p><strong>(c)</strong> 画出图 $G$ 并证明它是二部图。<code>[6]</code></p>
<p><strong>(d)</strong> 在 $G$ 中找出一作导出子图的 $6$-圈（induced cycle of length $6$）。<code>[4]</code></p>
<p><strong>(e)</strong> 证明 $G$ 中不存在长度大于 $6$ 的导出圈 (induced cycle)。<code>[4]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [5 marks]</strong> A <strong>graph</strong> $G = (V, E)$ consists of a vertex set $V$ and an edge set $E$ of unordered pairs of distinct vertices from $V$. A <strong>subgraph</strong> of $G = (V, E)$ is a graph $H = (V', E')$ with $V' \subseteq V$ and $E' \subseteq E$ (such that both endpoints of every $e \in E'$ lie in $V'$). <em>(Do not confuse with an induced subgraph!)</em></p>
<p><strong>(b) [6 marks]</strong> A path of length $n$ has <strong>$n + 1$</strong> distinct vertices! In $K_m$, there are $m(m-1)\cdots(m-n) = \frac{m!}{(m-n-1)!}$ walks of length $n$ with no repeated vertices. Since each undirected path of length $n \ge 1$ corresponds to exactly $2$ such walks (forward and reverse), the number of paths of length $n$ in $K_m$ is <strong>$\frac{m!}{2(m - n - 1)!}$</strong>.</p>
<p><strong>(c) [6 marks]</strong> $G = Q_3$ is the $3$-cube graph on $\{0,1\}^3$. It is bipartite with vertex classes $V_{\text{even}} = \{000, 011, 101, 110\}$ and $V_{\text{odd}} = \{001, 010, 100, 111\}$ since every edge flips one coordinate and changes the parity of $x + y + z$.</p>
<p><strong>(d) [4 marks] Induced $6$-cycle in $Q_3$:</strong> Delete two opposite antipodal vertices, say $000$ and $111$. The remaining $6$ vertices induce the $6$-cycle <strong>$001 - 011 - 010 - 110 - 100 - 101 - 001$</strong> (every vertex in this subset of size $6$ had $1$ neighbour in $\{000, 111\}$, so its degree in the induced subgraph is $3 - 1 = 2$, forming a chordless induced $C_6$!).</p>
<p><strong>(e) [4 marks] No induced cycle of length $> 6$:</strong> Since $|V(G)| = 8$, any longer cycle would have length $7$ or $8$. There is no cycle of length $7$ because $G$ is bipartite (no odd cycles). An induced subgraph on $8$ vertices must be the entire graph $G = Q_3$ itself, which is $3$-regular ($12$ edges) and therefore is not a cycle $C_8$ ($2$-regular, $8$ edges). Hence no induced cycle of length $> 6$ exists. $\blacksquare$</p>
<p><strong>📋 Official 2021–22 Examiner Feedback (Q4):</strong> <em>"(a) Common mistakes were defining induced subgraphs instead of subgraphs. (b) Many forgot that a path of length $n$ has $n+1$ vertices, and that reversing a walk gives the same undirected path (divide by $2$). (d) Deleting two antipodal vertices like $000$ and $111$ is needed so the $6$-cycle has no chords (is induced!). (e) An induced subgraph on all $8$ vertices is $G$ itself, which is $3$-regular and not $C_8$."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [5 分]</strong> <strong>图</strong> $G = (V, E)$ 由顶点集 $V$ 及由 $V$ 中互异顶点的无序对组成的边集 $E$ 构成；$H = (V', E')$ 称为 $G$ 的<strong>子图</strong>，若 $V' \subseteq V$ 且 $E' \subseteq E$ 且 $E'$ 中每条边的两个端点均在 $V'$ 中。</p>
<p><strong>(b) [6 分]</strong> 长度为 $n$ 的路含有 <strong>$n + 1$</strong> 个互异顶点！在 $K_m$ 中选取 $n+1$ 个顶点的有序排列共有 $\frac{m!}{(m-n-1)!}$ 种，因正反两个方向对应同一条无向路，除以 $2$ 得路数为 <strong>$\frac{m!}{2(m - n - 1)!}$</strong>。</p>
<p><strong>(c) [6 分]</strong> $G$ 即三维超立方体 $Q_3$，按坐标和 $x+y+z$ 的奇偶性划分为 $V_{\text{even}} = \{000, 011, 101, 110\}$ 与 $V_{\text{odd}} = \{001, 010, 100, 111\}$ 即为二部图。</p>
<p><strong>(d) [4 分] 导出 $6$-圈：</strong>删去一对对跖顶点 $000$ 与 $111$，其余 $6$ 个顶点导出无弦的 $6$-圈：<strong>$001 - 011 - 010 - 110 - 100 - 101 - 001$</strong>（每个顶点恰好与 $000$ 或 $111$ 之一相邻，故在导出子图中度数均为 $3 - 1 = 2$）。</p>
<p><strong>(e) [4 分]</strong> 因 $G$ 共 $8$ 个顶点，更长的圈只能是 $7$-圈或 $8$-圈。因 $G$ 是二部图，不含奇圈故无 $7$-圈；而 $8$ 个顶点的导出子图必然是 $G = Q_3$ 本身（每个顶点度数为 $3$，有 $12$ 条边），不是 $2$-正则的 $C_8$，故不存在长度 $>6$ 的导出圈。$\blacksquare$</p>
<p><strong>📋 2021–22 官方评卷反馈 (Q4)：</strong><em>“(a) 切勿把子图写成导出子图。(b) 长为 $n$ 的路有 $n+1$ 个顶点，且无向路需除以 $2$。(d) 导出圈不能有弦，必须删去一对对跖点（如 $000$ 和 $111$）。(e) $8$ 个顶点的导出子图只能是 $G$ 自身，而 $G$ 不是圈。”</em></p>`
        }
      ]
    },
    {
      year: '2020-21',
      titleShort: '2020–21 Exam + Feedback',
      titleEn: '2020–2021 J1AC Final Examination & Official Examiner Feedback (J1AC 2020-21 exam & feedback PDFs · 2 Hours · 50 Marks)',
      titleZh: '2020–2021 学年 J1AC 期末真题原卷与官方评卷反馈 (J1AC 2020-21 exam & feedback PDFs · 2 小时 · 满分 50 分)',
      summaryEn: '2 compulsory questions (25 marks each, 50 marks total): Q1 Combinatorial proof of C(m,n), p | C(p,k), Vandermonde’s identity, C(m+p,p) ≡ C(m,p)+1 (mod p), Wolstenholme-type C(2p,p) ≡ 2 (mod p^2) & C(37,18) mod 361; Q2 Preference relations on U(Z_5) vs U(Z_9), equivalence relation ~_R, finite utility function u(x) & lexicographic order L on R^2 has no utility function.',
      summaryZh: '两道必答大题（每题 25 分，满分 50 分）：Q1 二项式系数组合解释、p | C(p,k)、范德蒙恒等式集合双射证明、卢卡斯型同余、C(2p,p) ≡ 2 (mod p^2) 与 C(37,18) mod 361；Q2 偏好关系（传递性与完全性）在 U(Z_5) 与 U(Z_9) 上的判别、导出等价关系、有限集效用函数及 R^2 字典序不存在实效用函数的不可数反证法。含 2020–21 官方评卷反馈全文。',
      questions: [
        {
          qNum: 'Question 1 (a)–(f)',
          topicEn: '[2026–27 Core Ch 1, Ch 2, Ch 4 & Ch 6] Binomial Coefficient Proofs, p | C(p,k), Vandermonde Identity, C(2p,p) ≡ 2 (mod p^2) & C(37,18) mod 361',
          topicZh: '[2026–27 核心考纲 Ch 1, 2, 4, 6] 二项式系数子集计数证明、素数整除 p | C(p,k)、范德蒙恒等式、模 p^2 同余与 C(37,18) mod 361',
          marks: '25 marks: (a)4 (b)3 (c)6 (d)2 (e)5 (f)5',
          questionEn: String.raw`<p><strong>1.</strong> Throughout this question, let $p$ be a prime number and let $m, n$ be non-negative integers with $m \ge n$.</p>
<p><strong>(a)</strong> Explain why $\binom{m}{n}$ is equal to the number of $n$-element subsets of $\{1, \dots, m\}$. <code>[4]</code></p>
<p><strong>(b)</strong> Show that $p \mid \binom{p}{k}$ for all $k = 1, \dots, p - 1$. You may use the theorem: if $p$ divides the product of a list of integers, then $p$ divides one of the numbers in that list. <code>[3]</code></p>
<p><strong>(c)</strong> Prove that $\binom{m+n}{n} = \sum_{k=0}^{n} \binom{m}{k}\binom{n}{k}$. You may find it helpful to consider pairs of sets $(A, B)$ with $A \subseteq \{1, \dots, m\}$, $B \subseteq \{m + 1, \dots, m + n\}$, and $|A| + |B| = n$. <code>[6]</code></p>
<p><strong>(d)</strong> Use the previous two parts to show that for $m \ge p$, $\binom{m+p}{p} \equiv \binom{m}{p} + 1 \pmod{p}$. <code>[2]</code></p>
<p><strong>(e)</strong> Prove that $\binom{2p}{p} \equiv 2 \pmod{p^2}$. <code>[5]</code></p>
<p><strong>(f)</strong> Calculate $\binom{37}{18} \pmod{361}$. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>1.</strong> 本题中设 $p$ 为素数，$m, n$ 为非负整数且 $m \ge n$。</p>
<p><strong>(a)</strong> 解释为何 $\binom{m}{n} = \frac{m!}{n!(m-n)!}$ 等于 $\{1, \dots, m\}$ 的 $n$ 元子集的个数。<code>[4]</code></p>
<p><strong>(b)</strong> 证明对所有 $k = 1, \dots, p - 1$，均有 $p \mid \binom{p}{k}$。<code>[3]</code></p>
<p><strong>(c)</strong> 证明 $\binom{m+n}{n} = \sum_{k=0}^{n} \binom{m}{k}\binom{n}{k}$。提示：考虑满足 $A \subseteq \{1, \dots, m\}$，$B \subseteq \{m + 1, \dots, m + n\}$ 且 $|A| + |B| = n$ 的集合对 $(A, B)$。<code>[6]</code></p>
<p><strong>(d)</strong> 利用前两问证明：当 $m \ge p$ 时，$\binom{m+p}{p} \equiv \binom{m}{p} + 1 \pmod{p}$。<code>[2]</code></p>
<p><strong>(e)</strong> 证明：$\binom{2p}{p} \equiv 2 \pmod{p^2}$。<code>[5]</code></p>
<p><strong>(f)</strong> 计算 $\binom{37}{18} \pmod{361}$。<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [4 marks]</strong> The number of ordered lists of $n$ distinct elements chosen from $\{1, \dots, m\}$ is $m(m-1)\cdots(m-n+1) = \frac{m!}{(m-n)!}$. Since a subset ignores the order of its $n$ elements and each $n$-element subset can be ordered in $n!$ ways, dividing by $n!$ gives $\frac{m!}{n!(m-n)!} = \binom{m}{n}$ subsets.</p>
<p><strong>(b) [3 marks]</strong> From $k!(p-k)!\binom{p}{k} = p!$, we see that $p$ divides the product $k!(p-k)!\binom{p}{k} = 1 \cdot 2 \cdots k \cdot 1 \cdot 2 \cdots (p-k) \cdot \binom{p}{k}$. Since $1 \le k \le p-1$, every factor in $k!$ and $(p-k)!$ is strictly between $1$ and $p-1$, so $p$ divides none of them. By the given prime divisibility theorem, $p$ must divide $\binom{p}{k}$. $\blacksquare$</p>
<p><strong>(c) [6 marks] Combinatorial Proof:</strong> Every $n$-element subset $S \subseteq \{1, \dots, m+n\}$ is uniquely determined by the pair $(A, B)$ where $A = S \cap \{1, \dots, m\}$ and $B = S \cap \{m+1, \dots, m+n\}$ with $|A| + |B| = n$. Partitioning by $k = |A| \in \{0, 1, \dots, n\}$ (so $|B| = n - k$), there are $\binom{m}{k}$ ways to choose $A$ and $\binom{n}{n-k} = \binom{n}{k}$ ways to choose $B$. Summing over $k = 0, \dots, n$ gives $\binom{m+n}{n} = \sum_{k=0}^n \binom{m}{k}\binom{n}{k}$. $\blacksquare$</p>
<p><strong>(d) [2 marks]</strong> Setting $n = p$ in (c) gives $\binom{m+p}{p} = \binom{m}{0}\binom{p}{0} + \sum_{k=1}^{p-1} \binom{m}{k}\binom{p}{k} + \binom{m}{p}\binom{p}{p}$. Since $\binom{m}{0}=\binom{p}{0}=\binom{p}{p}=1$ and $p \mid \binom{p}{k}$ for $1 \le k \le p-1$ by (b), reducing modulo $p$ gives $\binom{m+p}{p} \equiv 1 + 0 + \binom{m}{p} = \binom{m}{p} + 1 \pmod p$. $\blacksquare$</p>
<p><strong>(e) [5 marks]</strong> Setting $m = n = p$ in (c) gives $\binom{2p}{p} = \sum_{k=0}^p \binom{p}{k}^2 = \binom{p}{0}^2 + \binom{p}{p}^2 + \sum_{k=1}^{p-1} \binom{p}{k}^2$. By (b), $p \mid \binom{p}{k}$ for $1 \le k \le p-1$, so $p^2 \mid \binom{p}{k}^2$. Since $\binom{p}{0}^2 = 1$ and $\binom{p}{p}^2 = 1$, we obtain $\binom{2p}{p} \equiv 1 + 1 + 0 = 2 \pmod{p^2}$. $\blacksquare$</p>
<p><strong>(f) [5 marks]</strong> Note $361 = 19^2$ where $p = 19$ is prime, and $\binom{38}{19} = \frac{38}{19}\binom{37}{18} = 2\binom{37}{18}$. By part (e) with $p = 19$, $2\binom{37}{18} = \binom{38}{19} \equiv 2 \pmod{361}$. Since $\operatorname{hcf}(2, 361) = 1$ ($361$ is odd!), we can cancel $2$ to get <strong>$\binom{37}{18} \equiv 1 \pmod{361}$</strong>.</p>
<p><strong>📋 Official 2020–21 Examiner Feedback (Q1):</strong> <em>"(b) Several students tried using the product of $\binom{p}{k}$ and forgot the hint only gives that ONE factor in a product is divisible by $p$. (c) Explain clearly what $k = |A|$ represents and why $\binom{n}{n-k} = \binom{n}{k}$. (e) State explicitly that $\binom{p}{0} = \binom{p}{p} = 1$. (f) You MUST note that $361$ is odd ($\operatorname{hcf}(2, 361) = 1$) to justify cancelling $2$ from $2\binom{37}{18} \equiv 2 \pmod{361}$!"</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [4 分]</strong> 从 $\{1, \dots, m\}$ 中有序不放回选取 $n$ 个元素共有 $m(m-1)\cdots(m-n+1) = \frac{m!}{(m-n)!}$ 种选法；而每个 $n$ 元子集对应 $n!$ 种不同的排列顺序，除以 $n!$ 消序即得 $\binom{m}{n}$。</p>
<p><strong>(b) [3 分]</strong> 由 $k!(p-k)!\binom{p}{k} = p!$ 知素数 $p$ 整除左端整数乘积。因 $1 \le k \le p-1$，$k!$ 与 $(p-k)!$ 的每个因子均在 $1$ 到 $p-1$ 之间，均不被 $p$ 整除，由题给素数整除定理知必有 $p \mid \binom{p}{k}$。$\blacksquare$</p>
<p><strong>(c) [6 分]</strong> $\{1, \dots, m+n\}$ 的每个 $n$ 元子集唯一对应集合对 $(A, B)$，按 $k = |A| \in \{0, \dots, n\}$ 分类（则 $|B| = n - k$），选 $A$ 有 $\binom{m}{k}$ 种，选 $B$ 有 $\binom{n}{n-k} = \binom{n}{k}$ 种，求和即得范德蒙恒等式。$\blacksquare$</p>
<p><strong>(d) [2 分]</strong> 在 (c) 中令 $n = p$，由 $\binom{m}{0}=\binom{p}{0}=\binom{p}{p}=1$ 及 $1 \le k \le p-1$ 时 $p \mid \binom{p}{k}$，模 $p$ 即得 $\binom{m+p}{p} \equiv \binom{m}{p} + 1 \pmod p$。$\blacksquare$</p>
<p><strong>(e) [5 分]</strong> 在 (c) 中令 $m = n = p$ 得 $\binom{2p}{p} = \binom{p}{0}^2 + \binom{p}{p}^2 + \sum_{k=1}^{p-1} \binom{p}{k}^2$。当 $1 \le k \le p-1$ 时由 $p \mid \binom{p}{k}$ 知 $p^2 \mid \binom{p}{k}^2$，且 $\binom{p}{0}^2 = \binom{p}{p}^2 = 1$，故 $\binom{2p}{p} \equiv 2 \pmod{p^2}$。$\blacksquare$</p>
<p><strong>(f) [5 分]</strong> 注意 $361 = 19^2$（$p=19$ 为素数），且 $\binom{38}{19} = \frac{38}{19}\binom{37}{18} = 2\binom{37}{18}$。由 (e) 知 $2\binom{37}{18} \equiv 2 \pmod{361}$。<strong>因 $361$ 为奇数，$\operatorname{hcf}(2, 361) = 1$</strong>，两边消去 $2$ 得 <strong>$\binom{37}{18} \equiv 1 \pmod{361}$</strong>。</p>
<p><strong>📋 2020–21 官方评卷反馈 (Q1)：</strong><em>“(e) 须明确指出 $\binom{p}{0} = \binom{p}{p} = 1$。(f) 从 $2\binom{37}{18} \equiv 2 \pmod{361}$ 消去 $2$ 时，必须说明 $361$ 是奇数（即 $\operatorname{hcf}(2, 361) = 1$），否则扣步骤分！”</em></p>`
        },
        {
          qNum: 'Question 2 (a)–(e)',
          topicEn: '[2026–27 Core Ch 1 & Ch 6 + Legacy Relations/Countability] Preference Relations on U(Z_5) vs U(Z_9), Equivalence ~_R & Lexicographic Order on R^2',
          topicZh: '[2026–27 核心考纲 Ch 1, 6 + 旧考纲二元关系与可数性] 模乘法群偏好关系、导出等价关系与 R^2 字典序不存在效用函数证明',
          marks: '25 marks: (a)6 (b)4 (c)5 (d)5 (e)5',
          questionEn: String.raw`<p><strong>2.</strong> A binary relation $R$ on $X$ is a <em>preference relation</em> iff $R$ is transitive and <em>total</em> ($\forall x, y \in X$, either $x \mathrel{R} y$ or $y \mathrel{R} x$).</p>
<p><strong>(a)</strong> On $U(\mathbb{Z}_n) = \{[m]_n : \operatorname{hcf}(m, n) = 1\}$, define $x \mathrel{R_n} y \iff \exists k \in \mathbb{Z} \text{ s.t. } x^k = y$. Show that $R_5$ is a preference relation on $U(\mathbb{Z}_5)$, but $R_9$ is <em>not</em> a preference relation on $U(\mathbb{Z}_9)$. <code>[6]</code></p>
<p><strong>(b)</strong> For a preference relation $R$ on $X$, define $x \sim_R y \iff (x \mathrel{R} y \text{ and } y \mathrel{R} x)$. Show that $\sim_R$ is an equivalence relation on $X$. <code>[4]</code></p>
<p><strong>(c)</strong> A function $u : X \to \mathbb{R}$ is a <em>utility function</em> with $x \mathrel{R_u} y \iff u(x) \le u(y)$. Suppose $X$ is finite and define $u(x) = |\{y \in X : y \mathrel{R} x\}|$. Prove that $R = R_u$. <code>[5]</code></p>
<p><strong>(d)</strong> On $\mathbb{R}^2$, define lexicographic order $(x, y) \mathrel{L} (x', y') \iff (x = x' \text{ and } y \le y') \text{ or } (x < x')$. Prove that $L$ is a preference relation on $\mathbb{R}^2$. <code>[5]</code></p>
<p><strong>(e)</strong> Assume there exists a utility function $u : \mathbb{R}^2 \to \mathbb{R}$ with $L = R_u$. For each $x \in \mathbb{R}$, choose $f(x) \in (u(x, 0), u(x, 1)) \cap \mathbb{Q}$. Prove that $f : \mathbb{R} \to \mathbb{Q}$ is injective and derive a contradiction. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>2.</strong> 集合 $X$ 上的二元关系 $R$ 称为<em>偏好关系 (preference relation)</em>，当且仅当 $R$ 满足传递性且满足<em>完全性 (total)</em>：$\forall x, y \in X,\; x \mathrel{R} y \text{ 或 } y \mathrel{R} x$。</p>
<p><strong>(a)</strong> 在模 $n$ 互素同余类乘法群 $U(\mathbb{Z}_n)$ 上定义 $x \mathrel{R_n} y \iff \exists k \in \mathbb{Z},\; x^k = y$。证明 $R_5$ 是 $U(\mathbb{Z}_5)$ 上的偏好关系，但 $R_9$ 不是 $U(\mathbb{Z}_9)$ 上的偏好关系。<code>[6]</code></p>
<p><strong>(b)</strong> 对偏好关系 $R$，定义 $x \sim_R y \iff (x \mathrel{R} y \text{ 且 } y \mathrel{R} x)$。证明 $\sim_R$ 是 $X$ 上的等价关系。<code>[4]</code></p>
<p><strong>(c)</strong> 设 $X$ 为有限集，定义效用函数 $u(x) = |\{y \in X : y \mathrel{R} x\}|$，其中 $x \mathrel{R_u} y \iff u(x) \le u(y)$。证明 $R = R_u$。<code>[5]</code></p>
<p><strong>(d)</strong> 在 $\mathbb{R}^2$ 上定义字典序 $(x, y) \mathrel{L} (x', y') \iff (x = x' \land y \le y') \lor (x < x')$。证明 $L$ 是偏好关系。<code>[5]</code></p>
<p><strong>(e)</strong> 假设存在效用函数 $u : \mathbb{R}^2 \to \mathbb{R}$ 使 $L = R_u$。对每个 $x \in \mathbb{R}$ 选取有理数 $f(x) \in (u(x, 0), u(x, 1)) \cap \mathbb{Q}$。证明 $f : \mathbb{R} \to \mathbb{Q}$ 是单射并导出矛盾。<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [6 marks]</strong> Transitivity holds for any $R_n$: if $x^k = y$ and $y^m = z$, then $x^{km} = z$ ($km \in \mathbb{Z}$). In $U(\mathbb{Z}_5) = \{[1]_5, [2]_5, [3]_5, [4]_5\}$, only $[1]_5$ fails to generate the whole group; since $x^0 = [1]_5$ for all $x$, $[x]_5 \mathrel{R_5} [1]_5$ always holds, while $[2]_5$ and $[3]_5$ are generators and $[4]_5^1 = [4]_5$, so $R_5$ is total! In $U(\mathbb{Z}_9) = \{[1]_9, [2]_9, [4]_9, [5]_9, [7]_9, [8]_9\}$, consider $x = [4]_9$ (powers: $\langle [4]_9 \rangle = \{[1]_9, [4]_9, [7]_9\}$) and $y = [8]_9$ (powers: $\langle [8]_9 \rangle = \{[1]_9, [8]_9\}$). Neither $[4]_9^k = [8]_9$ nor $[8]_9^k = [4]_9$ holds for any $k \in \mathbb{Z}$, so $R_9$ is <strong>not total</strong>!</p>
<p><strong>(b) [4 marks]</strong> (1) <em>Reflexive:</em> Setting $y = x$ in totality ($\forall x, y,\; x \mathrel{R} y \text{ or } y \mathrel{R} x$) gives $x \mathrel{R} x$, so $x \sim_R x$. (2) <em>Symmetric:</em> $(x \mathrel{R} y \land y \mathrel{R} x) \iff (y \mathrel{R} x \land x \mathrel{R} y)$. (3) <em>Transitive:</em> If $x \sim_R y$ and $y \sim_R z$, transitivity of $R$ gives $x \mathrel{R} z$ and $z \mathrel{R} x$, so $x \sim_R z$. $\blacksquare$</p>
<p><strong>(c) [5 marks]</strong> Let $I(x) = \{z \in X : z \mathrel{R} x\}$, so $u(x) = |I(x)|$. If $x \mathrel{R} y$, then by transitivity of $R$, any $z \in I(x)$ ($z \mathrel{R} x$) satisfies $z \mathrel{R} y$, so $I(x) \subseteq I(y) \implies u(x) \le u(y) \iff x \mathrel{R_u} y$. Conversely, if $x \not\mathrel{R} y$, totality gives $y \mathrel{R} x$, so $I(y) \subseteq I(x)$; moreover $x \in I(x)$ (by reflexivity) but $x \notin I(y)$ (since $x \not\mathrel{R} y$), so $I(y) \subsetneq I(x)$. Since $X$ is finite, $u(y) < u(x)$, so $x \not\mathrel{R_u} y$. Hence $R = R_u$. $\blacksquare$</p>
<p><strong>(d) [5 marks]</strong> <em>Totality:</em> For any $(x,y), (x',y') \in \mathbb{R}^2$, trichotomy on $\mathbb{R}$ gives $x < x'$, $x > x'$, or ($x = x'$ and either $y \le y'$ or $y' \le y$), so $(x,y) \mathrel{L} (x',y')$ or $(x',y') \mathrel{L} (x,y)$. <em>Transitivity:</em> If $(x,y) \mathrel{L} (x',y')$ and $(x',y') \mathrel{L} (x'',y'')$, then $x \le x' \le x''$; if $x < x''$ then $(x,y) \mathrel{L} (x'',y'')$, while if $x = x' = x''$ then $y \le y' \le y'' \implies y \le y''$, so $(x,y) \mathrel{L} (x'',y'')$. $\blacksquare$</p>
<p><strong>(e) [5 marks]</strong> Since $(x,0) \mathrel{L} (x,1)$ and $(x,1) \not\mathrel{L} (x,0)$, we have $u(x,0) < u(x,1)$, so $(u(x,0), u(x,1)) \cap \mathbb{Q}$ is non-empty. If $x < x'$, then $(x,1) \mathrel{L} (x',0)$ and $(x',0) \not\mathrel{L} (x,1)$, so $u(x,0) < f(x) < u(x,1) < u(x',0) < f(x') < u(x',1)$. Hence $x \neq x' \implies f(x) \neq f(x')$, so $f : \mathbb{R} \to \mathbb{Q}$ is injective! But $\mathbb{Q}$ is countable while $\mathbb{R}$ is uncountable, so no injection $\mathbb{R} \hookrightarrow \mathbb{Q}$ can exist—contradiction! $\blacksquare$</p>
<p><strong>📋 Official 2020–21 Examiner Feedback (Q2):</strong> <em>"(a) Many falsely claimed $2^k \not\equiv 7 \pmod 9$ (in fact $2^4 = 16 \equiv 7 \pmod 9$!); use non-generators like $[4]_9$ and $[8]_9$ instead. (b) Use totality with $y = x$ to prove reflexivity $x \mathrel{R} x$; do not assume a $y$ with $x \sim_R y$ exists! (e) Use $x < x' \implies (x,1) \mathrel{L} (x',0) \implies f(x) < u(x,1) < u(x',0) < f(x')$ and cite that $\mathbb{R}$ is uncountable while $\mathbb{Q}$ is countable."</em></p>`,
          solutionZh: String.raw`<p><strong>(a) [6 分]</strong> 传递性由 $x^k = y \land y^m = z \implies x^{km} = z$ 对任意 $n$ 恒成立。在 $U(\mathbb{Z}_5)$ 中，$[2]_5, [3]_5$ 为生成元，任意元素 $x^0 = [1]_5$，且 $[4]_5^1 = [4]_5$，故 $R_5$ 满足完全性。但在 $U(\mathbb{Z}_9)$ 中，取 $x = [4]_9$（幂次子群为 $\{[1]_9, [4]_9, [7]_9\}$）与 $y = [8]_9$（幂次子群为 $\{[1]_9, [8]_9\}$），两者互不为对方的幂，故 $R_9$ 不满足完全性！</p>
<p><strong>(b) [4 分]</strong> (1) 自反性：在完全性 $\forall x, y,\; x \mathrel{R} y \lor y \mathrel{R} x$ 中令 $y = x$ 即得 $x \mathrel{R} x \implies x \sim_R x$；(2) 对称性显然；(3) 传递性由 $R$ 的传递性直接得出。$\blacksquare$</p>
<p><strong>(c) [5 分]</strong> 记 $I(x) = \{z \in X : z \mathrel{R} x\}$。若 $x \mathrel{R} y$，由传递性知 $I(x) \subseteq I(y) \implies u(x) \le u(y)$；反之若 $x \not\mathrel{R} y$，由完全性知 $y \mathrel{R} x$，故 $I(y) \subseteq I(x)$，且 $x \in I(x) \setminus I(y)$，因 $X$ 有限故 $u(y) < u(x) \implies x \not\mathrel{R_u} y$。从而 $R = R_u$。$\blacksquare$</p>
<p><strong>(d) [5 分]</strong> 由实数三歧性易证完全性；若 $(x,y) \mathrel{L} (x',y')$ 且 $(x',y') \mathrel{L} (x'',y'')$，分 $x < x''$ 与 $x = x' = x''$（此时 $y \le y' \le y''$）两种情况即证传递性。$\blacksquare$</p>
<p><strong>(e) [5 分]</strong> 当 $x < x'$ 时，由 $(x, 1) \mathrel{L} (x', 0)$ 且 $(x', 0) \not\mathrel{L} (x, 1)$ 知 $u(x, 0) < f(x) < u(x, 1) < u(x', 0) < f(x') < u(x', 1)$，故 $f(x) < f(x')$，即 $f : \mathbb{R} \to \mathbb{Q}$ 是单射！但 $\mathbb{R}$ 不可数而 $\mathbb{Q}$ 可数，不可能存在从不可数集到可数集的单射，矛盾！$\blacksquare$</p>
<p><strong>📋 2020–21 官方评卷反馈 (Q2)：</strong><em>“(a) 切勿误写 $2^k \not\equiv 7 \pmod 9$（事实上 $2^4 = 16 \equiv 7 \pmod 9$，$[2]_9$ 是 $U(\mathbb{Z}_9)$ 的生成元！），应取非生成元 $[4]_9$ 与 $[8]_9$。(b) 证自反性必须在完全性中取 $y=x$，不能凭空假设存在 $y$ 使 $x \sim_R y$！”</em></p>`
        }
      ]
    },
    {
      year: '2019-20',
      titleShort: '2019–20 Examiner Feedback',
      titleEn: '2019–2020 J1AC Official Examiner Feedback Report (Summer 2020 Official Report)',
      titleZh: '2019–2020 学年 J1AC 官方考官评卷总结报告 (2020 年夏官方评卷总结)',
      summaryEn: 'Complete verbatim transcription of the Summer 2020 Official Examiner Feedback across Questions 1–17, highlighting common pitfalls on Cartesian products vs unions/differences (Ch 1), non-reflexive vs irreflexive relations, Stars-and-Bars odd/positive constraints, disjoint vs non-disjoint cycle orders, and subgraph counting.',
      summaryZh: '完整收录 2019–2020 学年官方评卷报告（Q1–Q17 逐题评析），重点剖析笛卡尔积与并/差运算顺序（第 1 章）、“非自反”与“反自反”量词混淆、隔板法奇数/正整数约束、不相交与相交轮换的阶及子图计数陷阱。',
      questions: [
        {
          qNum: '2019–20 Official Examiner Report (Q1–Q17)',
          topicEn: '[2026–27 Core Ch 1–6 & Legacy Syllabus] Verbatim 2019–20 Examiner Feedback & Diagnostic Pitfall Analysis',
          topicZh: '[2026–27 核心考纲 Ch 1–6 与旧考纲对照] 2019–20 官方考官逐题评卷反馈原文与核心避坑诊断',
          marks: 'Official Report / 官方报告',
          questionEn: String.raw`<p><strong>Verbatim Transcription of the 2019–20 Official Examiner Feedback Report (Summer 2020):</strong></p>
<ul>
  <li><strong>General comments:</strong> <em>"This exam resulted in fairly high marks, which was expected given that the assessment was open-book and contained similar questions to the in-term summative assessments. Almost all students answered questions 2, 4, 8–10, and 15 correctly."</em></li>
  <li><strong>Question 1 (Graph Theory &amp; Pigeonhole):</strong> Required proving statements using spanning trees and the pigeonhole principle.</li>
  <li><strong>Question 3 (Combinatorics — Variable Constraints):</strong> <em>"Students should take care to observe the condition on the variables (odd and positive), which is different to the standard example given in lecture notes (non-negative)."</em></li>
  <li><strong>Question 5 (Permutation Order — LCM vs Product):</strong> <em>"A fairly common mistake was to assume that the order of a pairwise-disjoint product of cycles is the product of the orders of those cycles, rather than their lowest common multiple ($\operatorname{lcm}$)."</em></li>
  <li><strong>Question 6 (Ch 1 Set Theory — Cartesian Products):</strong> <em>"I suspect most mistakes were caused by assuming Cartesian products can be swapped with unions / set difference [note $(A \times C) \setminus (B \times D) \neq (A \setminus B) \times (C \setminus D)$!]."</em></li>
  <li><strong>Question 7 (Relations — Not Reflexive vs Irreflexive):</strong> <em>"A common mistake was to confuse a relation not being reflexive ($\neg\forall x, x \mathrel{R} x$, i.e. $\exists x, x \not\mathrel{R} x$) with a relation being irreflexive ($\forall x, x \not\mathrel{R} x$)."</em></li>
  <li><strong>Question 11 (Equivalence Relations &amp; Partitions):</strong> Students struggled with the bijection between equivalence relations and partitions.</li>
  <li><strong>Question 12 (Ch 6 Modular Arithmetic — Least Positive Solution):</strong> <em>"Those who didn't get this correct usually found a number $m$ satisfying the condition, but not the least such number."</em></li>
  <li><strong>Question 13 (Permutations — Non-Disjoint Cycles):</strong> <em>"A fairly common mistake was not noticing the cycles in the product were not disjoint and did not commute."</em></li>
  <li><strong>Questions 14, 16, 17 (Permutation Parity, Subgraph Copies &amp; Complement Graph):</strong> Counting copies of subgraphs (Q16) required breaking into subproblems without overcounting; Q17 is simplified by considering the edge set of the complement graph $\bar{G}$.</li>
</ul>`,
          questionZh: String.raw`<p><strong>2019–2020 学年（2020 年夏）官方考官评卷反馈全文与考点映射：</strong></p>
<ul>
  <li><strong>总体评价：</strong><em>“本次开卷考试整体得分较高，绝大多数考生正确解答了第 2, 4, 8–10, 15 题。”</em></li>
  <li><strong>Q3（变量约束审题）：</strong>务必看清变量限制条件（如要求“正奇数”解 $x_i = 2y_i + 1$，而非讲义例题中的“非负整数”解）。</li>
  <li><strong>Q5（不相交轮换的阶）：</strong>常见错误是把不相交轮换乘积的阶算成各轮换长度的<strong>乘积</strong>，而正确公式应为<strong>最小公倍数 $\operatorname{lcm}$</strong>。</li>
  <li><strong>Q6（第 1 章核心：笛卡尔积与差集）：</strong><strong>切勿误以为笛卡尔积可以与差集直接交换顺序！</strong>注意 $(A \times C) \setminus (B \times D) = \big((A \setminus B) \times C\big) \cup \big(A \times (C \setminus D)\big) \neq (A \setminus B) \times (C \setminus D)$（已收录于第 1 章改编精选题 <code>q-ch1-feedback-1</code>）。</li>
  <li><strong>Q7（第 1 章量词否定：“非自反” vs “反自反”）：</strong>“不是自反的 (not reflexive)”是 $\neg(\forall x,\; x \mathrel{R} x) \equiv \exists x,\; x \not\mathrel{R} x$（只需有一个元素不自反），切勿与“反自反 (irreflexive)：$\forall x,\; x \not\mathrel{R} x$”混淆！</li>
  <li><strong>Q12（第 6 章模运算最小正整数解）：</strong>求出满足同余或整除条件的数 $m$ 后，务必检查它是否为题目要求的<strong>最小 (least)</strong> 正整数！</li>
  <li><strong>Q13（相交轮换不可交换）：</strong>相交的轮换一般不满足交换律，必须先从右向左复合化为不相交轮换后再求阶或高次幂。</li>
</ul>`,
          solutionEn: String.raw`<p><strong>Key Takeaways Applied to 2026–27 Core Chapters 1–6:</strong></p>
<ol>
  <li><strong>Ch 1 Set Algebra &amp; Quantifier Negation:</strong> Never write $(A \times C) \setminus (B \times D) = (A \setminus B) \times (C \setminus D)$—an ordered pair $(x, y) \in A \times C$ fails to lie in $B \times D$ as soon as $x \notin B$ <em>or</em> $y \notin D$, so $|(A \times C) \setminus (B \times D)| = |A||C| - |A \cap B||C \cap D|$ (tested in 2017–18 Q5(b)(iii) and 2019–20 Q6). Likewise, negating $\forall x, P(x)$ gives $\exists x, \neg P(x)$, not $\forall x, \neg P(x)$.</li>
  <li><strong>Ch 5 &amp; Ch 6 Least Positive Integer / Remainder:</strong> When asked for the remainder modulo $n$ or the least positive integer $m$ with $a^m \equiv 1 \pmod n$, always check proper divisors of the period and reduce the final answer into the required range.</li>
</ol>`,
          solutionZh: String.raw`<p><strong>2019–20 考官反馈对 2026–27 新考纲（第 1–6 章）的两大核心启示：</strong></p>
<ol>
  <li><strong>第 1 章集合笛卡尔积差集与量词否定：</strong>有序对 $(x, y) \notin B \times D \iff x \notin B \text{ 或 } y \notin D$（德摩根律），故 $|(A \times C) \setminus (B \times D)| = |A||C| - |A \cap B||C \cap D|$（2017–18 Q5(b)(iii) 与 2019–20 Q6 连续考察）。否定全称量词 $\forall x$ 必须变为存在量词 $\exists x$。</li>
  <li><strong>第 5、6 章“最小正整数 (least)”检验：</strong>求满足 $a^m \equiv 1 \pmod n$ 的最小正整数 $m$ 或最小非负余数时，不能找到一个满足条件的数就停下，必须验证更小的正整数（或周期的真因子）是否成立。</li>
</ol>`
        }
      ]
    },
    {
      year: '2018-19',
      titleShort: '2018–19 Exam + Feedback',
      titleEn: '2018–2019 J1AC Final Examination & Official Examiner Feedback (J1AC 2018-19 exam (Mathematics A).pdf & feedback.pdf · 3 Hours · 101 Marks)',
      titleZh: '2018–2019 学年 J1AC 期末真题原卷与官方评卷反馈 (J1AC 2018-19 exam (Mathematics A).pdf & feedback.pdf · 3 小时 · 101 分)',
      summaryEn: 'Section A (5 compulsory questions, 50 marks) + Section B (best 3 of 4 questions at 17 marks each, 51 marks): Q1 Linear congruences (7x≡5 mod 22, 2x≡10 mod 30, and 2x≡27 mod 30); Q2 Subgroup G of S_7 & Cayley table; Q3 RSA (N=141, e=3, m=120); Q4 Inclusion-Exclusion for surjections; Q5 Ordered choices requiring repetition; Q6 Infinitely many primes p ≡ 1 (mod 4) via (n!)^2+1; Q7 Group (P(X), Δ) & inverse axioms; Q8 Spanning tree & Hamiltonian cycle; Q9 Hypercube graph on P(X).',
      summaryZh: 'Section A 五道必答题（50 分）+ Section B 四选三（每题 17 分，共 51 分）：Q1 线性同余方程组与无解证明；Q2 S_7 的 6 阶子群与凯莱表；Q3 RSA (N=141, e=3, m=120)；Q4 容斥原理求满射个数；Q5 含重复元素的有序选取；Q6 利用 (n!)^2+1 素因子证明模 4 余 1 素数无穷多；Q7 对称差群与群逆元恒等式；Q8 生成树与哈密顿圈；Q9 幂集二部图与二项式定理。含 2018–19 官方评卷反馈全文。',
      questions: [
        {
          qNum: 'Section A · Questions 1–3',
          topicEn: '[2026–27 Core Ch 6 + Optional Sec 6.9 RSA + Legacy Permutations] Linear Congruences (7x≡5 mod 22, 2x≡10 mod 30), Subgroup of S_7 Cayley Table & RSA (N=141, e=3)',
          topicZh: '[2026–27 核心 Ch 6 + 选学不考 Sec 6.9 RSA + 旧考纲置换群] 线性同余方程组与无解证明、S_7 的 6 阶子群凯莱表与 RSA 加解密',
          marks: '25 marks: Q1[8] + Q2[8] + Q3[9]',
          questionEn: String.raw`<p><strong>1. (a)</strong> Find all solutions to the system of linear congruences: $7x \equiv 5 \pmod{22}$ and $2x \equiv 10 \pmod{30}$. <code>[6]</code></p>
<p><strong>(b)</strong> Prove that there is no solution to $2x \equiv 27 \pmod{30}$. <code>[2]</code></p>
<hr/>
<p><strong>2.</strong> In $S_7$, let $g := \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ 3 & 2 & 5 & 4 & 1 & 6 & 7 \end{pmatrix}$ and $h := \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ 1 & 6 & 5 & 7 & 3 & 2 & 4 \end{pmatrix}$. Given that $G := \{\mathrm{id}_7, g, g^2, h, gh, g^2h\}$ is a subgroup of $S_7$: <strong>(a)</strong> Express $g^2, gh$ and $g^2h$ in two-row notation. <code>[3]</code> <strong>(b)</strong> Complete the $6 \times 6$ Cayley table for $G$. <code>[5]</code></p>
<hr/>
<p><strong>3.</strong> Alice uses RSA with public key $(N, e) = (141, 3)$. <strong>(a)</strong> Find Alice's private key $d$. <code>[4]</code> <strong>(b)</strong> Bob wishes to send message $m = 120$ to Alice. Find the ciphertext $c$. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 求线性同余方程组的全部解：$7x \equiv 5 \pmod{22}$，$2x \equiv 10 \pmod{30}$。<code>[6]</code></p>
<p><strong>(b)</strong> 证明 $2x \equiv 27 \pmod{30}$ 无整数解。<code>[2]</code></p>
<hr/>
<p><strong>2.</strong> 在 $S_7$ 中设 $g = (1\; 3\; 5)$，$h = (2\; 6)(3\; 5)(4\; 7)$，已知 $G = \{\mathrm{id}_7, g, g^2, h, gh, g^2h\}$ 是 $S_7$ 的子群：<strong>(a)</strong> 用双行表示写出 $g^2, gh, g^2h$。<code>[3]</code> <strong>(b)</strong> 补全 $G$ 的 $6 \times 6$ 凯莱表。<code>[5]</code></p>
<hr/>
<p><strong>3.</strong> Alice 使用 RSA 算法，公钥为 $(N, e) = (141, 3)$。<strong>(a)</strong> 求私钥 $d$。<code>[4]</code> <strong>(b)</strong> Bob 发送明文 $m = 120$，求密文 $c$。<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>1. (a) [6 marks]</strong> Multiply $7x \equiv 5 \pmod{22}$ by $7^{-1} \equiv -3 \equiv 19 \pmod{22}$ ($7 \times (-3) = -21 \equiv 1 \pmod{22}$) to get $x \equiv -15 \equiv 7 \pmod{22}$. Divide $2x \equiv 10 \pmod{30}$ through by $\operatorname{hcf}(2, 30) = 2$ (including the modulus $30$!) to get $x \equiv 5 \pmod{15}$. Since $\operatorname{hcf}(22, 15) = 1$, by the <strong>Chinese Remainder Theorem</strong> there is a unique solution modulo $22 \times 15 = 330$. Writing $x = 7 + 22k \equiv 5 \pmod{15} \implies 7 + 7k \equiv 5 \pmod{15} \implies 7k \equiv -2 \equiv 28 \pmod{15} \implies k \equiv 4 \pmod{15}$, we get $x = 7 + 22(4) = \mathbf{95}$, so <strong>$x \equiv 95 \pmod{330}$</strong> (check: $7(95) = 665 = 30 \times 22 + 5$ and $2(95) = 190 = 6 \times 30 + 10$).</p>
<p><strong>1. (b) [2 marks]</strong> If $2x \equiv 27 \pmod{30}$, then $2x - 30y = 27$ for some $y \in \mathbb{Z}$; the LHS $2(x - 15y)$ is even, whereas $27$ is odd ($\operatorname{hcf}(2, 30) = 2 \nmid 27$), a contradiction! $\blacksquare$</p>
<p><strong>2. [8 marks]</strong> In cycle notation, $g = (1\; 3\; 5)$ (order $3$) and $h = (2\; 6)(3\; 5)(4\; 7)$ (order $2$), satisfying $g^3 = \mathrm{id}_7$, $h^2 = \mathrm{id}_7$, and $hg = g^2h$ ($G \cong D_6 \cong S_3$):</p>
<ul>
  <li><strong>(a)</strong> $g^2 = (1\; 5\; 3) = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ 5 & 2 & 1 & 4 & 3 & 6 & 7 \end{pmatrix}$, $gh = (1\; 5)(2\; 6)(4\; 7) = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ 5 & 6 & 3 & 7 & 1 & 2 & 4 \end{pmatrix}$, $g^2h = (1\; 3)(2\; 6)(4\; 7) = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ 3 & 6 & 1 & 7 & 5 & 2 & 4 \end{pmatrix}$.</li>
  <li><strong>(b) Cayley Table</strong> (using $g^3 = \mathrm{id}_7$, $h^2 = \mathrm{id}_7$, and $hg = g^2h \implies hg^2 = gh$): Row $g$: $(g, g^2, \mathrm{id}_7, gh, g^2h, h)$; Row $g^2$: $(g^2, \mathrm{id}_7, g, g^2h, h, gh)$; Row $h$: $(h, g^2h, gh, \mathrm{id}_7, g^2, g)$; Row $gh$: $(gh, h, g^2h, g, \mathrm{id}_7, g^2)$; Row $g^2h$: $(g^2h, gh, h, g^2, g, \mathrm{id}_7)$.</li>
</ul>
<p><strong>3. [9 marks]</strong> (a) Factor $141 = 3 \times 47$, so $\phi = (3-1)(47-1) = 2 \times 46 = 92$. Solve $3d \equiv 1 \pmod{92}$: since $3 \times 31 = 93 = 92 + 1 \equiv 1 \pmod{92}$, Alice's private key is <strong>$d = 31$</strong> (or $(141, 31)$). (b) Encrypt $m = 120$ modulo $N = 141$ (NOT modulo $92$!): using negative remainder $120 \equiv -21 \pmod{141}$, we have $(-21)^2 = 441 = 3 \times 141 + 18 \equiv 18 \pmod{141}$, so $c \equiv 120^3 \equiv 18 \times (-21) = -378 = -3 \times 141 + 45 \equiv \mathbf{45} \pmod{141}$.</p>
<p><strong>📋 Official 2018–19 Examiner Feedback (Q1–Q3):</strong> <em>"Q1: Many students did not reference the Chinese Remainder Theorem to justify they had found all solutions. Q2: Use $hg = g^2h$ and always simplify entries to one of the $6$ listed elements $\{\mathrm{id}_7, g, g^2, h, gh, g^2h\}$. Q3: Common errors were using $d=31$ to encrypt instead of $e=3$, expanding $120^3$ directly instead of modular reduction, or reducing modulo $\phi = 92$ instead of $N = 141$!"</em></p>`,
          solutionZh: String.raw`<p><strong>1. (a) [6 分]</strong> 第一式同乘 $7$ 模 $22$ 的逆元 $-3 \equiv 19$ 得 $x \equiv -15 \equiv 7 \pmod{22}$；第二式连同模数除以 $2$ 得 $x \equiv 5 \pmod{15}$。因 $\operatorname{hcf}(22, 15) = 1$，由<strong>中国剩余定理</strong>知模 $330$ 下有唯一解：设 $x = 7 + 22k \equiv 5 \pmod{15} \implies 7k \equiv -2 \equiv 28 \pmod{15} \implies k \equiv 4 \pmod{15}$，得 <strong>$x \equiv 95 \pmod{330}$</strong>。<strong>(b) [2 分]</strong> 因 $\operatorname{hcf}(2, 30) = 2 \nmid 27$（偶数的倍数不可能是奇数），故无解。$\blacksquare$</p>
<p><strong>2. [8 分]</strong> 轮换分解为 $g = (1\; 3\; 5)$，$h = (2\; 6)(3\; 5)(4\; 7)$，满足 $g^3 = h^2 = \mathrm{id}_7$ 且 $hg = g^2h$：(a) $g^2 = (1\; 5\; 3)$，$gh = (1\; 5)(2\; 6)(4\; 7)$，$g^2h = (1\; 3)(2\; 6)(4\; 7)$；(b) 利用 $hg = g^2h$ 与 $hg^2 = gh$ 即可将所有乘积化简为 $G$ 的 $6$ 个标准元素。</p>
<p><strong>3. [9 分]</strong> (a) $141 = 3 \times 47 \implies \phi = 2 \times 46 = 92$。由 $3 \times 31 = 93 \equiv 1 \pmod{92}$ 得私钥 <strong>$d = 31$</strong>。(b) 加密 $m = 120 \equiv -21 \pmod{141}$：$(-21)^2 = 441 \equiv 18 \pmod{141}$，故 $c \equiv 18 \times (-21) = -378 = -3 \times 141 + 45 \equiv \mathbf{45} \pmod{141}$。</p>
<p><strong>📋 2018–19 官方评卷反馈 (Q1–Q3)：</strong><em>“Q1 须引用中国剩余定理说明已求出全部解并代回验算。Q2 凯莱表元素必须化简为给定的 $6$ 个标准形式之一。Q3 切勿在加密时误对 $\phi = 92$ 取模（加密和解密均是对 $N = 141$ 取模！），且巧用 $120 \equiv -21 \pmod{141}$ 可避免直接算 $120^3$。”</em></p>`
        },
        {
          qNum: 'Section A · Questions 4–5 & Section B · Question 6',
          topicEn: '[2026–27 Core Ch 1, Ch 2, Ch 4 & Ch 6 + Legacy Combinatorics] Inclusion-Exclusion for Surjections, Ordered Choices & Infinitely Many Primes p ≡ 1 (mod 4)',
          topicZh: '[2026–27 核心考纲 Ch 1, 2, 4, 6 + 旧考纲组合] 容斥原理求满射个数、有序重复选取与模 4 余 1 素数无穷多证明',
          marks: '42 marks: Q4[13] + Q5[12] + Q6[17]',
          questionEn: String.raw`<p><strong>4.</strong> Let $|X| = m \ge n = |Y|$ with $Y = \{y_1, \dots, y_n\}$. <strong>(a)</strong> State the number of functions $f : X \to Y$, with justification. <code>[3]</code> <strong>(b)</strong> Let $A_i = \{f : X \to Y \mid y_i \notin \operatorname{ran}(f)\}$. For $I \subseteq \{1, \dots, n\}$ with $|I| = k$, determine $\left|\bigcap_{i \in I} A_i\right|$. <code>[4]</code> <strong>(c)</strong> Use Inclusion-Exclusion to show the number of surjections from $X$ to $Y$ is $\sum_{k=0}^n (-1)^k \binom{n}{k} (n - k)^m$. <code>[6]</code></p>
<hr/>
<p><strong>5.</strong> How many choices of $k$ objects from $n$ are there, if we make: <strong>(a)</strong> ordered choices that allow repetition? <code>[3]</code> <strong>(b)</strong> ordered choices that <em>require</em> repetition, if $k \le n$? <code>[5]</code> <strong>(c)</strong> ordered choices that <em>require</em> repetition, if $k > n$? <code>[4]</code> Justify your answers.</p>
<hr/>
<p><strong>6. (a)</strong> State Fermat's little theorem. <code>[5]</code> <strong>(b)</strong> List all primes below $50$ congruent to $1 \pmod 4$. <code>[2]</code> Let $n \ge 2$ and let $p$ be an odd prime factor of $(n!)^2 + 1$. <strong>(c)</strong> Show that $(n!)^{p-1} \equiv (-1)^{(p-1)/2} \pmod p$. <code>[3]</code> <strong>(d)</strong> Use FLT to prove $p \equiv 1 \pmod 4$ (Hint: first show $p \nmid n!$). <code>[5]</code> <strong>(e)</strong> Use (d) to show there are infinitely many primes $p \equiv 1 \pmod 4$. <code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>4.</strong> 设 $|X| = m \ge n = |Y|$。<strong>(a)</strong> 写出从 $X$ 到 $Y$ 的映射总数并说明理由。<code>[3]</code> <strong>(b)</strong> 设 $A_i = \{f : X \to Y \mid y_i \notin \operatorname{ran}(f)\}$，对 $|I| = k$ 求 $\left|\bigcap_{i \in I} A_i\right|$。<code>[4]</code> <strong>(c)</strong> 用容斥原理证明从 $X$ 到 $Y$ 的满射个数为 $\sum_{k=0}^n (-1)^k \binom{n}{k} (n - k)^m$。<code>[6]</code></p>
<hr/>
<p><strong>5.</strong> 从 $n$ 个对象中作 $k$ 次有序选取：<strong>(a)</strong> 允许重复；<code>[3]</code> <strong>(b)</strong> 当 $k \le n$ 时要求必须有重复；<code>[5]</code> <strong>(c)</strong> 当 $k > n$ 时要求必须有重复。<code>[4]</code> 求各自的选法数并说明理由。</p>
<hr/>
<p><strong>6. (a)</strong> 叙述费马小定理。<code>[5]</code> <strong>(b)</strong> 列出 $50$ 以内所有模 $4$ 余 $1$ 的素数。<code>[2]</code> 设 $n \ge 2$，$p$ 为 $(n!)^2 + 1$ 的奇素因子：<strong>(c)</strong> 证明 $(n!)^{p-1} \equiv (-1)^{(p-1)/2} \pmod p$。<code>[3]</code> <strong>(d)</strong> 用费马小定理证明 $p \equiv 1 \pmod 4$（提示：先证 $p \nmid n!$）。<code>[5]</code> <strong>(e)</strong> 证明存在无穷多个模 $4$ 余 $1$ 的素数。<code>[2]</code></p>`,
          solutionEn: String.raw`<p><strong>4. [13 marks]</strong> (a) For each of the $m$ elements $x \in X$, there are $n$ independent choices for $f(x) \in Y$, giving <strong>$n^m$</strong> functions. (b) $\bigcap_{i \in I} A_i$ is the set of functions $f : X \to Y \setminus \{y_i : i \in I\}$; since $|Y \setminus \{y_i : i \in I\}| = n - k$, there are <strong>$(n - k)^m$</strong> such functions. (c) A function is <em>not</em> surjective iff it belongs to $\bigcup_{i=1}^n A_i$. Since there are $\binom{n}{k}$ subsets $I$ of size $k$, Inclusion-Exclusion gives $|\bigcup_{i=1}^n A_i| = \sum_{k=1}^n (-1)^{k+1} \binom{n}{k} (n-k)^m$. Subtracting from the total $n^m$ ($k=0$ term) gives $\mathbf{\sum_{k=0}^n (-1)^k \binom{n}{k} (n - k)^m}$ surjections. $\blacksquare$</p>
<p><strong>5. [12 marks]</strong> (a) Each of the $k$ ordered positions has $n$ choices: <strong>$n^k$</strong>. (b) When $k \le n$, subtract the $n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$ repetition-free ordered choices from $n^k$: <strong>$n^k - \frac{n!}{(n-k)!}$</strong>. (c) When $k > n$, by the Pigeonhole Principle every ordered choice of $k$ objects from $n$ <em>must</em> repeat at least one object (0 repetition-free choices), so all <strong>$n^k$</strong> choices have repetition!</p>
<p><strong>6. [17 marks]</strong> (a) If $p$ is prime and $p \nmid a$, then $a^{p-1} \equiv 1 \pmod p$. (b) Primes $< 50$ with $p \equiv 1 \pmod 4$: <strong>$5, 13, 17, 29, 37, 41$</strong>. (c) Since $p \mid ((n!)^2 + 1)$, we have $(n!)^2 \equiv -1 \pmod p$. Raising to the integer power $(p-1)/2$ gives $(n!)^{p-1} = ((n!)^2)^{(p-1)/2} \equiv (-1)^{(p-1)/2} \pmod p$. (d) If $p \mid n!$, then since $p \mid ((n!)^2 + 1)$, $p$ would divide $1$, impossible! Thus $p \nmid n!$ (and in fact $p > n$). By FLT, $(n!)^{p-1} \equiv 1 \pmod p$, so $(-1)^{(p-1)/2} \equiv 1 \pmod p$. Since $p$ is odd, $-1 \not\equiv 1 \pmod p$, so $(p-1)/2$ is even, i.e., $p \equiv 1 \pmod 4$. (e) Suppose there were only finitely many primes $\equiv 1 \pmod 4$, and let $N$ be the largest such prime. Take $n = N$: since $(N!)^2 + 1$ is odd ($N \ge 5 \ge 2$), every prime factor $p$ of $(N!)^2 + 1$ is odd, satisfies $p \equiv 1 \pmod 4$ by (d), and satisfies $p > N$ (since $p \nmid N!$), contradicting that $N$ was the largest! $\blacksquare$</p>
<p><strong>📋 Official 2018–19 Examiner Feedback (Q4–Q6):</strong> <em>"Q4: Recognise $\bigcap_{i \in I} A_i$ as functions into $Y \setminus I$ of size $(n-k)^m$. Q5: Do not forget to justify your answers! Q6: In (c)–(d), do not assume $(p-1)/2$ is even before proving it! In (e), note $p \nmid n! \implies p > n$, giving a prime $p \equiv 1 \pmod 4$ larger than any given $n$."</em></p>`,
          solutionZh: String.raw`<p><strong>4. [13 分]</strong> (a) $X$ 的每个元素有 $n$ 种独立像选法，共 <strong>$n^m$</strong> 个映射。(b) $\bigcap_{i \in I} A_i$ 即值域落在 $Y \setminus \{y_i : i \in I\}$（共 $n-k$ 个元素）中的映射集，故有 <strong>$(n-k)^m$</strong> 个。(c) 非满射集合为 $\bigcup_{i=1}^n A_i$，由容斥原理从总数 $n^m$ 中减去非满射数即得 $\mathbf{\sum_{k=0}^n (-1)^k \binom{n}{k} (n - k)^m}$。$\blacksquare$</p>
<p><strong>5. [12 分]</strong> (a) 每次有 $n$ 种选法，共 <strong>$n^k$</strong> 种。(b) 当 $k \le n$ 时，用总数减去无重复排列数：<strong>$n^k - \frac{n!}{(n-k)!}$</strong>。(c) 当 $k > n$ 时，由抽屉原理知任何 $k$ 次选取必有重复，故全部 <strong>$n^k$</strong> 种均含重复！</p>
<p><strong>6. [17 分]</strong> (a) 若 $p$ 为素数且 $p \nmid a$，则 $a^{p-1} \equiv 1 \pmod p$。(b) $50$ 以内模 $4$ 余 $1$ 的素数：<strong>$5, 13, 17, 29, 37, 41$</strong>。(c) 由 $(n!)^2 \equiv -1 \pmod p$ 两边取 $(p-1)/2$ 次幂即得 $(n!)^{p-1} \equiv (-1)^{(p-1)/2} \pmod p$。(d) 若 $p \mid n!$，结合 $p \mid ((n!)^2 + 1)$ 得 $p \mid 1$ 矛盾！故 $p \nmid n!$（进而 $p > n$）。由费马小定理 $(n!)^{p-1} \equiv 1 \pmod p$，故 $(-1)^{(p-1)/2} \equiv 1 \pmod p$；因奇素数 $p \ge 3$ 下 $-1 \not\equiv 1 \pmod p$，故 $(p-1)/2$ 为偶数，即 $p \equiv 1 \pmod 4$。(e) 对任意 $n \ge 2$，$(n!)^2 + 1$ 为大于 $1$ 的奇数，其任一素因子 $p$ 必为奇素数，由 (d) 知 $p \equiv 1 \pmod 4$ 且 $p > n$（因 $p \nmid n!$），故模 $4$ 余 $1$ 的素数有无穷多个！$\blacksquare$</p>`
        },
        {
          qNum: 'Section B · Questions 7–9',
          topicEn: '[2026–27 Core Ch 1 & Ch 2 + Legacy Groups/Graphs] Symmetric Difference Group (P(X), Δ), Group Inverse Proofs, Hamiltonian Graph & Hypercube on P(X)',
          topicZh: '[2026–27 核心考纲 Ch 1, 2 + 旧考纲群论与图论] 幂集对称差阿贝尔群、群逆元公理证明、哈密顿图删除顶点连通性与幂集二部图',
          marks: '51 marks: Q7[17] + Q8[17] + Q9[17]',
          questionEn: String.raw`<p><strong>7. (a)</strong> For $A, B \subseteq X$, define $A \mathbin{\Delta} B := (A \setminus B) \cup (B \setminus A)$. Prove that $(\mathscr{P}(X), \Delta)$ is an abelian group (assuming $\Delta$ is associative). <code>[4]</code> <strong>(b)</strong> In a group $(G, *)$, prove carefully using group axioms: (i) $(g^{-1})^{-1} = g$ <code>[2]</code>; (ii) $(gh)^{-1} = h^{-1}g^{-1}$ <code>[4]</code>. <strong>(c)</strong> If $g^{-1} = g$ for all $g \in G$, prove $G$ is abelian. <code>[3]</code> <strong>(d)</strong> Give an example of an abelian group $H$ and $h \in H$ with $h^{-1} \neq h$. <code>[4]</code></p>
<hr/>
<p><strong>8. (a)</strong> Define <em>tree</em> and <em>spanning subgraph</em>. <code>[4]</code> <strong>(b)–(e)</strong> For the 7-vertex graph $G$ with $E(G) = \{ab, ac, ad, ae, bc, bd, bg, cf, cg, de, df, dg, ef, fg\}$: find a spanning tree <code>[3]</code>, its degree sequence <code>[2]</code>, a Hamiltonian cycle <code>[3]</code>, and prove that removing any single vertex leaves a connected subgraph <code>[5]</code>.</p>
<hr/>
<p><strong>9.</strong> For $|X| = n \ge 3$, define $G_n$ on $\mathscr{P}(X)$ where $A$ is adjacent to $A \setminus \{a\}$ ($a \in A$) and $A \cup \{b\}$ ($b \in X \setminus A$). <strong>(a)</strong> Draw $G_3$. <code>[4]</code> <strong>(b)</strong> Prove $G_n$ is bipartite with classes $V = \{A : |A| \text{ even}\}$ and $W = \{A : |A| \text{ odd}\}$. <code>[2]</code> <strong>(c)</strong> Show $G_n$ is <em>not</em> complete bipartite. <code>[2]</code> <strong>(d)</strong> State the Binomial Theorem and use it to prove $|V| = |W|$. <code>[9]</code></p>`,
          questionZh: String.raw`<p><strong>7. (a)</strong> 对 $A, B \subseteq X$ 定义对称差 $A \mathbin{\Delta} B := (A \setminus B) \cup (B \setminus A)$，证明 $(\mathscr{P}(X), \Delta)$ 是阿贝尔群（可直接使用结合律）。<code>[4]</code> <strong>(b)</strong> 在群 $(G, *)$ 中严格用群公理证明：(i) $(g^{-1})^{-1} = g$ <code>[2]</code>；(ii) $(gh)^{-1} = h^{-1}g^{-1}$ <code>[4]</code>。<strong>(c)</strong> 若 $\forall g \in G,\; g^{-1} = g$，证明 $G$ 是阿贝尔群。<code>[3]</code> <strong>(d)</strong> 举出一个阿贝尔群 $H$ 及满足 $h^{-1} \neq h$ 的元素 $h \in H$。<code>[4]</code></p>
<hr/>
<p><strong>8. (a)</strong> 定义树与生成子图。<code>[4]</code> <strong>(b)–(e)</strong> 对 $7$ 顶点图 $G$（边集 $E(G) = \{ab, ac, ad, ae, bc, bd, bg, cf, cg, de, df, dg, ef, fg\}$），写出生成树、度序列 $(5,4,4,4,4,4,3)$、一条哈密顿圈，并利用哈密顿圈证明删去任意一个顶点后仍连通。<code>[13]</code></p>
<hr/>
<p><strong>9.</strong> 在幂集 $\mathscr{P}(X)$ ($|X| = n \ge 3$) 上定义图 $G_n$（相邻子集相差单个元素）：<strong>(a)</strong> 画出 $G_3$；<code>[4]</code> <strong>(b)</strong> 证明 $G_n$ 关于偶基数子集类 $V$ 与奇基数子集类 $W$ 是二部图；<code>[2]</code> <strong>(c)</strong> 证明 $G_n$ 不是完全二部图；<code>[2]</code> <strong>(d)</strong> 叙述二项式定理并证明 $|V| = |W|$。<code>[9]</code></p>`,
          solutionEn: String.raw`<p><strong>7. [17 marks]</strong> (a) Closure: $A \mathbin{\Delta} B \subseteq X$. Identity: $\emptyset$, since $A \mathbin{\Delta} \emptyset = A = \emptyset \mathbin{\Delta} A$. Inverses: every $A \subseteq X$ is its own inverse since $A \mathbin{\Delta} A = \emptyset$. Commutativity: $(A \setminus B) \cup (B \setminus A) = (B \setminus A) \cup (A \setminus B) = B \mathbin{\Delta} A$. (b)(i) Since $g^{-1} * g = e$ and $g * g^{-1} = e$, $g$ satisfies the defining property of the inverse of $g^{-1}$; by uniqueness of inverses, $(g^{-1})^{-1} = g$. (b)(ii) By associativity, $(gh)(h^{-1}g^{-1}) = g(h h^{-1})g^{-1} = g e g^{-1} = g g^{-1} = e$ and $(h^{-1}g^{-1})(gh) = h^{-1}(g^{-1}g)h = h^{-1}eh = e$, so $(gh)^{-1} = h^{-1}g^{-1}$. (c) $gh = (gh)^{-1} = h^{-1}g^{-1} = hg$. (d) Take $H = (\mathbb{Z}, +)$ and $h = 1$ (inverse is $-1 \neq 1$), or $(\mathbb{Z}_3, +)$ with $h = [1]_3$ ($- [1]_3 = [2]_3 \neq [1]_3$).</p>
<p><strong>8. [17 marks]</strong> (a) A <em>tree</em> is a connected acyclic graph; a <em>spanning subgraph</em> of $G$ is a subgraph $H$ with $V(H) = V(G)$. (b) Spanning tree: $\{ab, ac, ad, ae, bg, cf\}$. (c) Degree sequence: <strong>$(5, 4, 4, 4, 4, 4, 3)$</strong> ($\deg(d)=5$, $\deg(e)=3$, others $4$). (d) Hamiltonian cycle: <strong>$a - e - d - f - g - b - c - a$</strong>. (e) Since $G$ has a Hamiltonian cycle $C_7$, deleting any single vertex $v$ from $C_7$ leaves a spanning path $P_6$ on the remaining $6$ vertices, so $G - v$ contains a spanning path and is therefore connected! $\blacksquare$</p>
<p><strong>9. [17 marks]</strong> (a) $G_3$ is the $3$-cube on $\mathscr{P}(\{1,2,3\})$. (b) Every neighbour of $A$ has size $|A| \pm 1$, which has opposite parity to $|A|$, so every edge connects $V$ (even size) and $W$ (odd size). (c) Since $n \ge 3$, $\emptyset \in V$ and $X \in W$ (if $n$ is odd) or any $3$-element subset $B \in W$ has $|B \setminus \emptyset| = 3 \neq 1$, so $\emptyset$ and $B$ are not adjacent; hence $G_n$ is not complete bipartite. (d) By the Binomial Theorem, $(x + y)^n = \sum_{k=0}^n \binom{n}{k} x^{n-k} y^k$. Setting $x = 1, y = -1$ gives:</p>
$$0 = (1 - 1)^n = \sum_{k=0}^n (-1)^k \binom{n}{k} = \sum_{k \text{ even}} \binom{n}{k} - \sum_{k \text{ odd}} \binom{n}{k} = |V| - |W| \implies |V| = |W| = 2^{n-1}. \quad \blacksquare$$`,
          solutionZh: String.raw`<p><strong>7. [17 分]</strong> (a) 单位元为 $\emptyset$（$A \mathbin{\Delta} \emptyset = A$），每个子集的逆元为自身（$A \mathbin{\Delta} A = \emptyset$），且由并集交换律知 $A \mathbin{\Delta} B = B \mathbin{\Delta} A$。(b) 利用结合律验证 $(gh)(h^{-1}g^{-1}) = g(hh^{-1})g^{-1} = e$，由逆元唯一性得证。(c) $gh = (gh)^{-1} = h^{-1}g^{-1} = hg$。(d) 取阿贝尔群 $(\mathbb{Z}, +)$ 及 $h = 1$（其逆元为 $-1 \neq 1$）。</p>
<p><strong>8. [17 分]</strong> (a) 树是连通无圈图；生成子图满足 $V(H) = V(G)$。(c) 度序列为 <strong>$(5, 4, 4, 4, 4, 4, 3)$</strong>。(d) 哈密顿圈：<strong>$a - e - d - f - g - b - c - a$</strong>。(e) <strong>秒杀技巧：</strong>因 $G$ 含有过全部 $7$ 个顶点的哈密顿圈 $C_7$，从圈上删去任意一个顶点 $v$ 后，余下 $6$ 个顶点仍由一条长为 $5$ 的生成路 $P_6$ 串连，故删去任一顶点后子图必连通！$\blacksquare$</p>
<p><strong>9. [17 分]</strong> (b) 增删单个元素必改变子集基数的奇偶性，故每条边均连接偶子集类 $V$ 与奇子集类 $W$。(c) 当 $n \ge 3$ 时，空集 $\emptyset \in V$ 与任意 $3$ 元子集 $B \in W$ 相差 $3$ 个元素故不相邻，因此不是完全二部图。(d) 在二项式定理 $(1 + x)^n = \sum_{k=0}^n \binom{n}{k} x^k$ 中令 $x = -1$ 得 $0 = (1-1)^n = \sum_{k\text{ 偶}} \binom{n}{k} - \sum_{k\text{ 奇}} \binom{n}{k} = |V| - |W|$，故 $|V| = |W|$。$\blacksquare$</p>`
        }
      ]
    },
    {
      year: '2017-18',
      titleShort: '2017–18 Exam + Feedback',
      titleEn: '2017–2018 J1AC Final Examination & Official Examiner Feedback (J1AC 2017-18 exam.pdf & feedback.pdf · 3 Hours · 101 Marks)',
      titleZh: '2017–2018 学年 J1AC 期末真题原卷与官方评卷反馈 (J1AC 2017-18 exam.pdf & feedback.pdf · 3 小时 · 101 分)',
      summaryEn: 'Section A (5 compulsory questions, 50 marks) + Section B (best 3 of 4 questions at 17 marks each, 51 marks): Q1 Uniqueness of group inverse, stabilizer subgroup H <= S_6 & element orders; Q2 FLT, 5^204 mod 11 & least n with 5^n ≡ 1 (mod 14); Q3 Eventual equality equivalence relation on R->R; Q4 Tree leaves & complement degree sequence; Q5 Set cardinalities |P(AxB)|, |(AUB)xC|, |(AxC)\(BxD)|; Q6 Bézout, hcf(x+yz,y)=hcf(x,y) & Fibonacci recurrence F_{3n}; Q7 Cyclic group subgroups & generators of <[2]_84> ∩ <[7]_84>; Q8 Countability of U A^n vs N_0->A; Q9 Complete bipartite graphs.',
      summaryZh: 'Section A 五道必答题（50 分）+ Section B 四选三（每题 17 分，共 51 分）：Q1 群逆元唯一性、S_6 稳定子群与元素阶列表；Q2 费马小定理、5^204 mod 11 与 5^n ≡ 1 (mod 14) 最小正整数 n=6；Q3 实函数最终相等等价关系与等价类不可数证明；Q4 树的叶节点与补图度序列；Q5 集合基数公式 |(AxC)\(BxD)|；Q6 裴蜀引理、hcf(x+yz,y)=hcf(x,y) 与斐波那契 F_{3n} 递推与归纳；Q7 循环群子群交与 Z_84 生成元；Q8 有限序列可数与无穷序列不可数；Q9 完全二部图计数。含 2017–18 官方评卷反馈全文。',
      questions: [
        {
          qNum: 'Section A · Questions 1–5',
          topicEn: '[2026–27 Core Ch 1 & Ch 6 + Legacy Groups/Relations/Graphs] Group Inverses & S_6, FLT 5^204 mod 11 & 5^n ≡ 1 (mod 14), Function Equivalence, Tree Leaves & Set Cardinality |(AxC)\\(BxD)|',
          topicZh: '[2026–27 核心考纲 Ch 1, 6 + 旧考纲群/等价关系/图] 群逆元唯一性与 S_6、5^204 mod 11 与模 14 最小阶、函数等价类不可数、补图度序列与集合基数 |(AxC)\\(BxD)|',
          marks: '50 marks: Q1[14] + Q2[11] + Q3[7] + Q4[6] + Q5[12]',
          questionEn: String.raw`<p><strong>1. (a)</strong> Prove that each $g \in G$ has a unique inverse $g^{-1} \in G$. <code>[4]</code> <strong>(b)</strong> Prove $H := \{f \in S_6 : f(2) = 2\}$ is a permutation group. <code>[4]</code> <strong>(c)</strong> Give a formula for $\operatorname{ord}(f)$ in terms of its cycle shape. <code>[2]</code> <strong>(d)</strong> List all possible orders of elements of $H$. <code>[4]</code></p>
<hr/>
<p><strong>2. (a)</strong> State Fermat's little theorem. <code>[4]</code> <strong>(b)</strong> Compute $5^{204} \pmod{11}$. <code>[4]</code> <strong>(c)</strong> Find the smallest positive integer $n$ such that $5^n \equiv 1 \pmod{14}$. <code>[3]</code></p>
<hr/>
<p><strong>3.</strong> On $X = \{f : \mathbb{R} \to \mathbb{R}\}$, define $f \sim g \iff \exists x \in \mathbb{R},\; \forall y > x,\; f(y) = g(y)$. <strong>(a)</strong> Prove $\sim$ is an equivalence relation. <code>[4]</code> <strong>(b)</strong> Show $[f]_\sim$ is uncountable (Hint: inject $\mathbb{R} \hookrightarrow [f]_\sim$). <code>[3]</code></p>
<hr/>
<p><strong>4.</strong> For the 6-vertex tree $G$ with $E(G) = \{ab, ac, ad, ae, bf\}$: <strong>(a)</strong> Which vertices are leaves? <code>[2]</code> <strong>(b)</strong> Find the degree sequences of $G$ and $\overline{G}$. <code>[4]</code></p>
<hr/>
<p><strong>5. (a)</strong> State the inclusion-exclusion and product rules for two finite sets. <code>[3]</code> <strong>(b)</strong> Given $|A|=a, |B|=b, |C|=c, |D|=d, |A \cap B|=m, |C \cap D|=n$, find formulas for: (i) $|\mathscr{P}(A \times B)|$ <code>[2]</code>; (ii) $|(A \cup B) \times C|$ <code>[3]</code>; (iii) $|(A \times C) \setminus (B \times D)|$ <code>[4]</code>.</p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 证明群 $G$ 中每个元素 $g$ 的逆元唯一。<code>[4]</code> <strong>(b)</strong> 证明 $H := \{f \in S_6 : f(2) = 2\}$ 是置换群。<code>[4]</code> <strong>(c)</strong> 用轮换型给出置换阶的公式。<code>[2]</code> <strong>(d)</strong> 列出 $H$ 中元素所有可能的阶。<code>[4]</code></p>
<hr/>
<p><strong>2. (a)</strong> 叙述费马小定理。<code>[4]</code> <strong>(b)</strong> 计算 $5^{204} \pmod{11}$。<code>[4]</code> <strong>(c)</strong> 求满足 $5^n \equiv 1 \pmod{14}$ 的最小正整数 $n$。<code>[3]</code></p>
<hr/>
<p><strong>3.</strong> 在实函数集 $X = \{f : \mathbb{R} \to \mathbb{R}\}$ 上定义 $f \sim g \iff \exists x \in \mathbb{R},\; \forall y > x,\; f(y) = g(y)$。<strong>(a)</strong> 证明 $\sim$ 是等价关系。<code>[4]</code> <strong>(b)</strong> 证明等价类 $[f]_\sim$ 不可数。<code>[3]</code></p>
<hr/>
<p><strong>4.</strong> 对 $6$ 顶点树 $G$（边集 $E(G) = \{ab, ac, ad, ae, bf\}$）：<strong>(a)</strong> 哪些顶点是叶节点？<code>[2]</code> <strong>(b)</strong> 求 $G$ 与补图 $\overline{G}$ 的度序列。<code>[4]</code></p>
<hr/>
<p><strong>5. (a)</strong> 叙述两个有限集的容斥原理与乘法原理。<code>[3]</code> <strong>(b)</strong> 设 $|A|=a, |B|=b, |C|=c, |D|=d, |A \cap B|=m, |C \cap D|=n$，用 $a,b,c,d,m,n$ 表示：(i) $|\mathscr{P}(A \times B)|$ <code>[2]</code>；(ii) $|(A \cup B) \times C|$ <code>[3]</code>；(iii) $|(A \times C) \setminus (B \times D)|$ <code>[4]</code>。</p>`,
          solutionEn: String.raw`<p><strong>1. [14 marks]</strong> (a) Suppose $h, k \in G$ are both inverses of $g$. Then $h = h * e = h * (g * k) = (h * g) * k = e * k = k$. (b) $\mathrm{id}_6(2) = 2 \implies \mathrm{id}_6 \in H$; if $f, g \in H$, $(f \circ g)(2) = f(2) = 2 \implies f \circ g \in H$; if $f(2) = 2$, $f^{-1}(2) = 2 \implies f^{-1} \in H$. (c) $\operatorname{ord}(f)$ is the <strong>least common multiple ($\operatorname{lcm}$)</strong> of the lengths of its disjoint cycles. (d) Since $H \cong S_5$ (permuting $\{1,3,4,5,6\}$), cycle shapes of $5$ elements are $(1,1,1,1,1), (2,1,1,1), (2,2,1), (3,1,1), (3,2), (4,1), (5)$, giving possible orders <strong>$1, 2, 3, 4, 5, 6$</strong> ($\operatorname{lcm}(3,2)=6$).</p>
<p><strong>2. [11 marks]</strong> (a) If $p$ is prime and $p \nmid a$, $a^{p-1} \equiv 1 \pmod p$. (b) By FLT, $5^{10} \equiv 1 \pmod{11}$, so $5^{204} = (5^{10})^{20} \cdot 5^4 \equiv 25^2 \equiv 3^2 = \mathbf{9} \pmod{11}$. (c) <strong>Warning: $14$ is NOT prime!</strong> Testing powers $n = 1, 2, 3, \dots$ modulo $14$: $5^1 \equiv 5$, $5^2 = 25 \equiv -3$, $5^3 \equiv -15 \equiv -1 \not\equiv 1$, $5^4 \equiv -5$, $5^5 \equiv 3$, $5^6 = (5^3)^2 \equiv (-1)^2 = \mathbf{1} \pmod{14}$. Thus the least positive integer is <strong>$n = 6$</strong>.</p>
<p><strong>3. [7 marks]</strong> (a) Reflexive: take $x = 0$, then $f(y) = f(y)$ for $y > 0$. Symmetric: $f(y) = g(y) \implies g(y) = f(y)$ for $y > x$. Transitive: if $f(y) = g(y)$ for $y > x_1$ and $g(y) = h(y)$ for $y > x_2$, take $x = \max(x_1, x_2)$; then for all $y > x$, $f(y) = g(y) = h(y)$, so $f \sim h$. (b) Define $\Phi : \mathbb{R} \to [f]_\sim$ by letting $\Phi(c)(y) = c$ for $y \le 0$ and $\Phi(c)(y) = f(y)$ for $y > 0$. Then $\Phi(c) \sim f$ (take $x = 0$) and $c_1 \neq c_2 \implies \Phi(c_1)(0) = c_1 \neq c_2 = \Phi(c_2)(0)$, so $\Phi$ is an injection from uncountable $\mathbb{R}$ into $[f]_\sim$; hence $[f]_\sim$ is uncountable. $\blacksquare$</p>
<p><strong>4. [6 marks]</strong> (a) Leaves (degree $1$): <strong>$c, d, e, f$</strong> ($\deg(a)=4, \deg(b)=2$). (b) Degree sequence of $G$: <strong>$(4, 2, 1, 1, 1, 1)$</strong>. Since $|V|=6$, in $\overline{G}$ each vertex has degree $5 - \deg_G(v)$ (NOT $6 - \deg_G(v)$!) and reversing into non-increasing order gives <strong>$(4, 4, 4, 4, 3, 1)$</strong>.</p>
<p><strong>5. [12 marks]</strong> (a) $|A \cup B| = |A| + |B| - |A \cap B|$ and $|A \times B| = |A||B|$. (b)(i) $|\mathscr{P}(A \times B)| = \mathbf{2^{ab}}$. (b)(ii) $|(A \cup B) \times C| = |A \cup B|\cdot|C| = \mathbf{(a + b - m)c}$. (b)(iii) Since $(A \times C) \cap (B \times D) = (A \cap B) \times (C \cap D)$, we have $|(A \times C) \setminus (B \times D)| = |A \times C| - |(A \cap B) \times (C \cap D)| = \mathbf{ac - mn}$.</p>
<p><strong>📋 Official 2017–18 Examiner Feedback (Section A):</strong> <em>"Q2(c): Almost all students did not realise that $14$ is NOT prime and falsely applied FLT to get $n = 13$ instead of $n = 6$! Q4(b): Subtract degrees of $G$ from $|V|-1 = 5$ (not $6$!) and reverse into non-increasing order. Q5(b)(iii): Use $(A \times C) \cap (B \times D) = (A \cap B) \times (C \cap D)$ to get $ac - mn$."</em></p>`,
          solutionZh: String.raw`<p><strong>1. [14 分]</strong> (a) 设 $h, k$ 均为 $g$ 的逆元，则 $h = h * e = h * (g * k) = (h * g) * k = e * k = k$。(b) 验证单位元 $\mathrm{id}_6(2)=2$、复合 $(f \circ g)(2)=2$ 与逆映射 $f^{-1}(2)=2$ 封闭即可。(c) 置换的阶等于各不相交轮换长度的<strong>最小公倍数 $\operatorname{lcm}$</strong>。(d) $H \cong S_5$，$5$ 个元素的轮换分拆给出可能的阶为 <strong>$1, 2, 3, 4, 5, 6$</strong>（其中 $6 = \operatorname{lcm}(3, 2)$）。</p>
<p><strong>2. [11 分]</strong> (a) 若 $p$ 为素数且 $p \nmid a$，则 $a^{p-1} \equiv 1 \pmod p$。(b) $5^{204} = (5^{10})^{20} \cdot 5^4 \equiv 25^2 \equiv 3^2 = \mathbf{9} \pmod{11}$。(c) <strong>高频陷阱：$14$ 不是素数，严禁套用 $n = 14 - 1 = 13$！</strong>逐次计算模 $14$ 的幂：$5^1 \equiv 5, 5^2 \equiv -3, 5^3 \equiv -15 \equiv -1$，故 $5^6 = (5^3)^2 \equiv 1 \pmod{14}$，且 $n=1,2,3,4,5$ 均不为 $1$，最小正整数为 <strong>$n = 6$</strong>。</p>
<p><strong>3. [7 分]</strong> (a) 传递性：若当 $y > x_1$ 时 $f(y)=g(y)$ 且当 $y > x_2$ 时 $g(y)=h(y)$，取 $x = \max(x_1, x_2)$，则当 $y > x$ 时 $f(y)=h(y)$。(b) 构造单射 $\Phi : \mathbb{R} \hookrightarrow [f]_\sim$：当 $y \le 0$ 时令 $\Phi(c)(y) = c$，当 $y > 0$ 时令 $\Phi(c)(y) = f(y)$。则 $\Phi(c) \in [f]_\sim$ 且不同实数 $c$ 给出不同函数，由 $\mathbb{R}$ 不可数知 $[f]_\sim$ 不可数。$\blacksquare$</p>
<p><strong>4. [6 分]</strong> (a) 叶节点（度为 $1$）：<strong>$c, d, e, f$</strong>。(b) $G$ 的度序列为 <strong>$(4, 2, 1, 1, 1, 1)$</strong>；补图 $\overline{G}$ 中每个顶点度数为 $5 - \deg_G(v)$（注意是用 $|V|-1=5$ 减，不是用 $6$ 减！），倒序排列得 <strong>$(4, 4, 4, 4, 3, 1)$</strong>。</p>
<p><strong>5. [12 分]</strong> (b)(i) $\mathbf{2^{ab}}$；(b)(ii) $\mathbf{(a + b - m)c}$；(b)(iii) 利用 $(A \times C) \cap (B \times D) = (A \cap B) \times (C \cap D)$ 得 $|(A \times C) \setminus (B \times D)| = \mathbf{ac - mn}$。</p>
<p><strong>📋 2017–18 官方评卷反馈 (Section A)：</strong><em>“Q2(c) 几乎所有考生都未意识到 $14$ 不是素数，盲目套用费马小定理误写 $n = 13$（正确答案为 $n = 6$）！Q4(b) 补图度数应从 $|V|-1 = 5$ 中减去并倒序排列。Q5(b)(iii) 利用笛卡尔积的交集公式得 $ac - mn$。”</em></p>`
        },
        {
          qNum: 'Section B · Questions 6–9',
          topicEn: '[2026–27 Core Ch 1, Ch 2 & Ch 5 + Legacy Groups/Countability/Graphs] Bézout, hcf(x+yz,y)=hcf(x,y) & Fibonacci F_{3n}, Cyclic Subgroups of Z_84, Countability of U A^n & Complete Bipartite Graphs',
          topicZh: '[2026–27 核心考纲 Ch 1, 2, 5 + 旧考纲循环群/可数性/二部图] 裴蜀引理、hcf(x+yz,y)=hcf(x,y) 与斐波那契 F_{3n} 归纳、Z_84 子群生成元、序列集可数性与完全二部图计数',
          marks: '51 marks (best 3 of 4): Q6[17] + Q7[17] + Q8[17] + Q9[17]',
          questionEn: String.raw`<p><strong>6. (a)</strong> State Bézout's lemma. <code>[3]</code> <strong>(b)</strong> For $x, y, z \in \mathbb{N}$, prove $\operatorname{hcf}(x + yz, y) = \operatorname{hcf}(x, y)$. <code>[4]</code> For Fibonacci numbers $F_1 = F_2 = 1,\; F_{n+2} = F_n + F_{n+1}$: <strong>(c)</strong> Show $F_{3(n+2)} = 4F_{3(n+1)} + F_{3n}$ for all $n \ge 1$. <code>[4]</code> <strong>(d)</strong> Prove that for each $n \ge 1$, there exist integers $a, b \in \mathbb{Z}$ such that $a F_{3(n+1)} + b F_{3n} = 2$. <code>[6]</code></p>
<hr/>
<p><strong>7.</strong> Let $(G, *)$ be a finite cyclic group of order $n$ generated by $g$. <strong>(a)</strong> Prove $H \cap K \le G$ for any $H, K \le G$. <code>[5]</code> <strong>(b)</strong> For $H \le G$ and least positive $k$ with $g^k \in H$, prove $H = \langle g^k \rangle$. <code>[5]</code> <strong>(c)</strong> Find all generators of $\langle [2]_{84} \rangle \cap \langle [7]_{84} \rangle$ in $(\mathbb{Z}_{84}, +)$. <code>[7]</code></p>
<hr/>
<p><strong>8. (a)</strong> Define <em>countably-infinite</em> and <em>countable</em>. <code>[3]</code> For finite $A$ with $|A| = k \ge 2$: <strong>(b)</strong> Do elements of $A^n$ correspond to choices (i) with or without repetition? <code>[1]</code> (ii) respecting or ignoring order? <code>[1]</code> <strong>(c)</strong> State and prove a formula for $|A^n|$. <code>[4]</code> <strong>(d)</strong> Which are countable: (i) $\bigcup_{n=1}^\infty A^n$ <code>[3]</code>; (ii) $F = \{f : \mathbb{N}_0 \to A\}$ <code>[5]</code>?</p>
<hr/>
<p><strong>9. (a)</strong> Define <em>bipartite graph</em> and <em>vertex classes</em>. <code>[3]</code> <strong>(b)</strong> Show the 8-vertex graph with $E = \{ac, ad, bc, bd, fc, fd\}$ and isolated vertices $e, g, h$ is both $2$-by-$6$ and $3$-by-$5$ bipartite. <code>[3]</code> <strong>(c)</strong> Show a complete $m$-by-$n$ bipartite graph is connected. <code>[4]</code> <strong>(d)</strong> Find the number of complete $m$-by-$n$ bipartite graphs on $\{1, \dots, 8\}$ for: (i) $m=6, n=2$ <code>[2]</code>; (ii) $m = 4 = n$ <code>[5]</code>.</p>`,
          questionZh: String.raw`<p><strong>6. (a)</strong> 叙述裴蜀引理。<code>[3]</code> <strong>(b)</strong> 证明 $\operatorname{hcf}(x + yz, y) = \operatorname{hcf}(x, y)$。<code>[4]</code> 对斐波那契数列 $F_1 = F_2 = 1,\; F_{n+2} = F_n + F_{n+1}$：<strong>(c)</strong> 证明 $F_{3(n+2)} = 4F_{3(n+1)} + F_{3n}$。<code>[4]</code> <strong>(d)</strong> 证明对每个正整数 $n \ge 1$，均存在整数 $a, b \in \mathbb{Z}$ 使得 $a F_{3(n+1)} + b F_{3n} = 2$。<code>[6]</code></p>
<hr/>
<p><strong>7.</strong> 设 $G = \langle g \rangle$ 为 $n$ 阶循环群：<strong>(a)</strong> 证明子群之交 $H \cap K \le G$；<code>[5]</code> <strong>(b)</strong> 设 $k$ 是使 $g^k \in H$ 的最小正整数，证明 $H = \langle g^k \rangle$；<code>[5]</code> <strong>(c)</strong> 求 $(\mathbb{Z}_{84}, +)$ 中 $\langle [2]_{84} \rangle \cap \langle [7]_{84} \rangle$ 的全部生成元。<code>[7]</code></p>
<hr/>
<p><strong>8. (a)</strong> 定义可数无穷与可数。<code>[3]</code> 设 $|A| = k \ge 2$：<strong>(b)</strong> $A^n$ 的元素对应 (i) 允许还是不允许重复？(ii) 计序还是不计序？<code>[2]</code> <strong>(c)</strong> 写出并证明 $|A^n|$ 的公式。<code>[4]</code> <strong>(d)</strong> 判断是否可数：(i) $\bigcup_{n=1}^\infty A^n$ <code>[3]</code>；(ii) $F = \{f : \mathbb{N}_0 \to A\}$ <code>[5]</code>。</p>
<hr/>
<p><strong>9. (a)</strong> 定义二部图与顶点划分部。<code>[3]</code> <strong>(b)</strong> 说明含孤立点 $e, g, h$ 的图（边集 $\{ac, ad, bc, bd, fc, fd\}$）既是 $2 \times 6$ 二部图又是 $3 \times 5$ 二部图。<code>[3]</code> <strong>(c)</strong> 证明完全二部图 $K_{m,n}$ ($m,n \ge 1$) 必连通。<code>[4]</code> <strong>(d)</strong> 求顶点集 $\{1, \dots, 8\}$ 上完全 $m \times n$ 二部图的个数：(i) $m=6, n=2$ <code>[2]</code>；(ii) $m = 4 = n$ <code>[5]</code>。</p>`,
          solutionEn: String.raw`<p><strong>6. [17 marks] <em>(High-priority for 2026–27 Ch 2 &amp; Ch 5!)</em></strong></p>
<ul>
  <li><strong>(a)</strong> For $x, y \in \mathbb{Z}$ not both zero, there exist integers $a, b \in \mathbb{Z}$ ( over $\mathbb{Z}$, NOT unique!) such that $\operatorname{hcf}(x, y) = ax + by$.</li>
  <li><strong>(b)</strong> Let $d_1 = \operatorname{hcf}(x + yz, y)$ and $d_2 = \operatorname{hcf}(x, y)$. Since $d_2 \mid x$ and $d_2 \mid y$, $d_2 \mid (x + yz)$ and $d_2 \mid y$, so $d_2 \le d_1$. Conversely, since $d_1 \mid (x + yz)$ and $d_1 \mid y$, $d_1 \mid ((x + yz) - yz) = x$, so $d_1$ is a common divisor of $x$ and $y$, giving $d_1 \le d_2$. Thus $d_1 = d_2$. <em>(Examiner warning: NEVER claim $a(x+yz) + by = h \implies h = \operatorname{hcf}(x+yz, y)$—that converse is FALSE when $h > 1$!)</em></li>
  <li><strong>(c) Direct algebraic expansion (no induction needed!):</strong>
  $$F_{3n+6} = F_{3n+5} + F_{3n+4} = 2F_{3n+4} + F_{3n+3} = 3F_{3n+3} + 2F_{3n+2} = 3F_{3n+3} + F_{3n+2} + (F_{3n+1} + F_{3n}) = 4F_{3n+3} + F_{3n}.$$</li>
  <li><strong>(d) Two Full-Mark Methods:</strong>
    <ul>
      <li><em>Method 1 (Using (b), (c) and Bézout):</em> By induction with (b) and (c), $\operatorname{hcf}(F_{3(n+2)}, F_{3(n+1)}) = \operatorname{hcf}(4F_{3(n+1)} + F_{3n}, F_{3(n+1)}) = \operatorname{hcf}(F_{3n}, F_{3(n+1)}) = \dots = \operatorname{hcf}(F_6, F_3) = \operatorname{hcf}(8, 2) = 2$. By Bézout's Lemma (a), $\exists a, b \in \mathbb{Z}$ with $a F_{3(n+1)} + b F_{3n} = 2$!</li>
      <li><em>Method 2 (Explicit Inductive Witness Update):</em> Base case $n=1$: $F_6 = 8, F_3 = 2$, take $a_1 = 0, b_1 = 1 \implies 0(8) + 1(2) = 2$. Inductive step: assume $\exists a_n, b_n \in \mathbb{Z}$ with $a_n F_{3(n+1)} + b_n F_{3n} = 2$. Since $F_{3n} = F_{3(n+2)} - 4F_{3(n+1)}$ by (c), substituting gives:
      $$\mathbf{b_n} F_{3(n+2)} + \mathbf{(a_n - 4b_n)} F_{3(n+1)} = 2.$$
      Explicitly defining $a_{n+1} := b_n \in \mathbb{Z}$ and $b_{n+1} := a_n - 4b_n \in \mathbb{Z}$ completes the inductive step! $\blacksquare$</li>
    </ul>
  </li>
</ul>
<p><strong>7. [17 marks]</strong> (a) $e \in H \cap K$, and $x, y \in H \cap K \implies xy^{-1} \in H \cap K$. (b)Clearly $\langle g^k \rangle \subseteq H$. Conversely, for any $g^m \in H$, divide $m = qk + r$ ($0 \le r < k$); then $g^r = g^m (g^k)^{-q} \in H$, which forces $r = 0$ by minimality of $k$, so $g^m = (g^k)^q \in \langle g^k \rangle$. (c) Since $\operatorname{lcm}(2, 7) = 14$, $\langle [2]_{84} \rangle \cap \langle [7]_{84} \rangle = \langle [14]_{84} \rangle = \{[0], [14], [28], [42], [56], [70]\}$ (order $84/14 = 6$). Its generators are $[14r]_{84}$ with $\operatorname{hcf}(r, 6) = 1$ ($r = 1, 5$), namely <strong>$[14]_{84}$ and $[70]_{84}$</strong>.</p>
<p><strong>8. [17 marks]</strong> (b) (i) With repetition; (ii) Respecting order. (c) $|A^n| = k^n$ (by induction on $n$ using $A^{n+1} \cong A^n \times A$ and the product rule). (d) (i) $\bigcup_{n=1}^\infty A^n$ is <strong>countable</strong> (countable union of finite sets, or inject into $\mathbb{N}$ via base-$(k+1)$ expansion); (ii) $F = A^{\mathbb{N}_0}$ is <strong>uncountable</strong> by Cantor's diagonal argument.</p>
<p><strong>9. [17 marks]</strong> (b) Isolated vertices $e, g, h$ can be placed on either side: $A = \{c, d\}$ (size $2$) and $B = \{a, b, f, e, g, h\}$ (size $6$) gives $2$-by-$6$; moving $e$ to $A = \{c, d, e\}$ (size $3$) and $B = \{a, b, f, g, h\}$ (size $5$) gives $3$-by-$5$. (c) Any $u \in A, v \in B$ are joined by edge $uv$; any $u, u' \in A$ are joined by path $u - v - u'$ via any $v \in B$. (d) (i) Choose $6$ of $8$ vertices for $A$: $\binom{8}{6} = \mathbf{28}$. (ii) Choose $4$ of $8$ vertices, and <strong>divide by $2$</strong> because swapping the two equal-sized classes $A$ and $B$ yields the exact same graph $K_{4,4}$: $\frac{1}{2}\binom{8}{4} = \frac{70}{2} = \mathbf{35}$.</p>
<p><strong>📋 Official 2017–18 Examiner Feedback (Section B):</strong> <em>"Q6(a): Do NOT quantify Bézout coefficients over $\mathbb{R}$, and do NOT claim $a, b$ are unique! Q6(b): Many used the FALSE implication '$ax + by = h \implies h = \operatorname{hcf}(x,y)$'! Q6(d): You must explicitly express the new coefficients $a' = b,\; b' = a - 4b$ in terms of the old ones. Q9(d)(ii): Remember to divide $\binom{8}{4}$ by $2$ since swapping two vertex classes of equal size $4$ gives the same complete bipartite graph!"</em></p>`,
          solutionZh: String.raw`<p><strong>6. [17 分] <em>（2026–27 新考纲第 2、5 章必读核心母题，已改编收录于 <code>q-ch2-feedback-1</code> 与第 5 章！）</em></strong></p>
<ul>
  <li><strong>(a)</strong> 对不全为零的整数 $x, y$，存在<strong>整数</strong> $a, b \in \mathbb{Z}$（注意：在 $\mathbb{Z}$ 上量化，且系数 $a, b$ <strong>不唯一</strong>！）使得 $\operatorname{hcf}(x, y) = ax + by$。</li>
  <li><strong>(b)</strong> 双向整除证明：任取 $x, y$ 的公因子 $d$，必有 $d \mid (x + yz)$；反之任取 $x + yz$ 与 $y$ 的公因子 $d'$，必有 $d' \mid ((x + yz) - yz) = x$。两边公因子集合完全相同，故最大公因子相等。<em>（考官严厉警告：严禁使用错误逆命题“$ax + by = h \implies h = \operatorname{hcf}(x, y)$”，当 $h > 1$ 时该逆命题不成立！）</em></li>
  <li><strong>(c) 直接代数展开（无需用归纳法）：</strong>$F_{3n+6} = F_{3n+5} + F_{3n+4} = 2F_{3n+4} + F_{3n+3} = 3F_{3n+3} + 2F_{3n+2} = 3F_{3n+3} + F_{3n+2} + F_{3n+1} + F_{3n} = 4F_{3n+3} + F_{3n}$。</li>
  <li><strong>(d) 显式系数递推归纳法（考官满分要求）：</strong>基础步 $n=1$ 时 $F_6 = 8, F_3 = 2$，取 $a_1 = 0, b_1 = 1$ 有 $0(8) + 1(2) = 2$。归纳步：假设存在整数 $a_n, b_n \in \mathbb{Z}$ 使 $a_n F_{3(n+1)} + b_n F_{3n} = 2$。由 (c) 知 $F_{3n} = F_{3(n+2)} - 4F_{3(n+1)}$，代入得：
  $$\mathbf{b_n} F_{3(n+2)} + \mathbf{(a_n - 4b_n)} F_{3(n+1)} = 2.$$
  <strong>显式令 $a_{n+1} := b_n \in \mathbb{Z}$，$b_{n+1} := a_n - 4b_n \in \mathbb{Z}$</strong>，即完成 $n+1$ 的归纳证明！（或法二：由 (b),(c) 归纳证得 $\operatorname{hcf}(F_{3(n+1)}, F_{3n}) = \operatorname{hcf}(F_6, F_3) = \operatorname{hcf}(8, 2) = 2$，再由裴蜀引理立得。）$\blacksquare$</li>
</ul>
<p><strong>7. [17 分]</strong> (b) 任取 $g^m \in H$，作带余除法 $m = qk + r$ ($0 \le r < k$)，则 $g^r = g^m (g^k)^{-q} \in H$，由 $k$ 的最小性知 $r = 0$，故 $H = \langle g^k \rangle$。(c) $\langle [2]_{84} \rangle \cap \langle [7]_{84} \rangle = \langle [14]_{84} \rangle$（$6$ 阶子群），其生成元为满足 $\operatorname{hcf}(r, 6) = 1$ ($r=1, 5$) 的 $[14r]_{84}$，即 <strong>$[14]_{84}$ 与 $[70]_{84}$</strong>。</p>
<p><strong>8. [17 分]</strong> (b) 允许重复、计序。(c) $|A^n| = k^n$。(d) (i) $\bigcup_{n=1}^\infty A^n$ <strong>可数</strong>（可数个有限集之并）；(ii) $F = A^{\mathbb{N}_0}$ <strong>不可数</strong>（康托尔对角线法）。</p>
<p><strong>9. [17 分]</strong> (b) 孤立点 $e, g, h$ 可自由放入任一部，故可构成 $2 \times 6$ 或 $3 \times 5$ 划分。(d) (i) $\binom{8}{6} = \mathbf{28}$；(ii) 因两部大小均为 $4$，互换 $A, B$ 得到同一个无向图 $K_{4,4}$，故必须除以 $2$：$\frac{1}{2}\binom{8}{4} = \mathbf{35}$。</p>
<p><strong>📋 2017–18 官方评卷反馈 (Section B)：</strong><em>“Q6(a) 切勿将裴蜀系数写成实数 $\mathbb{R}$ 或声称其唯一！Q6(b) 切勿误用错误蕴含式‘$ax+by=h \implies h=\operatorname{hcf}(x,y)$’！Q6(d) 必须把新系数 $a_{n+1}=b_n,\; b_{n+1}=a_n-4b_n$ 用旧系数显式表示出来。Q9(d)(ii) 两部大小均为 $4$ 时互换两部得到同一个图，必须除以 $2$！”</em></p>`
        }
      ]
    },
    {
      year: '2026-27-adapted',
      titleShort: '2026–27 Ch 1–6 Adapted Practice',
      titleEn: '2026–2027 New Syllabus Ch 1–6 & Chapter 3 Complex Numbers Adapted Mock Paper (No Calculator)',
      titleZh: '2026–2027 新考纲第 1–6 章与第 3 章复数专项模拟卷（全程禁用计算器）',
      summaryEn: 'Dedicated practice paper aligned strictly with the 2026–27 Lecture Notes (Chapters 1–6), featuring intensive drills on the newly added Chapter 3 Complex Numbers (Cartesian/polar/exponential forms, Principal Argument in (-pi, pi], De Moivre’s Theorem, n-th roots of unity, Chebyshev polynomials, Conjugate Root Theorem) alongside Ch 2 Induction and Ch 4–6 Number Theory.',
      summaryZh: '严格对标 2026–27 最新版《Lecture Notes》第 1–6 章的专项模拟练习，重点强化 2026–27 新增大纲章节——第 3 章复数与多项式（直角/极坐标/指数形式、主辐角 (-pi, pi]、棣莫弗定理、单位根求和、切比雪夫多项式、实系数多项式共轭根定理）及数学归纳法与初等数论综合题。',
      questions: [
        {
          qNum: 'Mock Question 1 (a)–(d)',
          topicEn: '[2026–27 Core Ch 3] Complex Powers, Principal Argument in (-pi, pi], Roots of z^3 = -8i, z^4 = -8 - 8sqrt(3)i & Roots of Unity Sum',
          topicZh: '[2026–27 核心考纲 Ch 3] 复数高次幂、主辐角 (-pi, pi]、复数开方方程与单位根三角求和',
          marks: '25 marks: (a)6 (b)6 (c)7 (d)6',
          questionEn: String.raw`<p><strong>1. (a)</strong> Express $(1 - i)^6$, $\frac{(1+i)^3}{1-i}$, and $(-\sqrt{3} - i)^6$ in Cartesian form $x + iy$ and exponential form $re^{i\theta}$ with $\theta = \operatorname{Arg}(z) \in (-\pi, \pi]$. <code>[6]</code></p>
<p><strong>(b)</strong> Find all complex solutions to $z^3 = -8i$ and $z^2 = 1 + \sqrt{3}i$ in both exponential and Cartesian forms. <code>[6]</code></p>
<p><strong>(c)</strong> Find all four complex solutions to $z^4 = -8 - 8\sqrt{3}i$ in exponential form $re^{i\theta}$ with $\theta \in (-\pi, \pi]$. <code>[7]</code></p>
<p><strong>(d)</strong> Prove that for $z \neq 1$ and $n \ge 1$, $1 + z + \dots + z^{n-1} = \frac{z^n - 1}{z - 1}$. Let $\omega = e^{2\pi i / n}$ ($n \ge 2$); deduce the value of $\sum_{k=0}^{n-1} \omega^k$ and prove that $\sum_{k=0}^{n-1} \cos\left(\frac{2k\pi}{n}\right) = 0$. <code>[6]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 将 $(1 - i)^6$、$\frac{(1+i)^3}{1-i}$ 与 $(-\sqrt{3} - i)^6$ 化为直角坐标形式 $x + iy$ 与主辐角指数形式 $re^{i\theta}$ ($\theta \in (-\pi, \pi]$)。<code>[6]</code></p>
<p><strong>(b)</strong> 求复数方程 $z^3 = -8i$ 与 $z^2 = 1 + \sqrt{3}i$ 的全部指数形式解与直角坐标解。<code>[6]</code></p>
<p><strong>(c)</strong> 求复数方程 $z^4 = -8 - 8\sqrt{3}i$ 的全部四个复数解，用主辐角指数形式 $re^{i\theta}$ ($\theta \in (-\pi, \pi]$) 表示。<code>[7]</code></p>
<p><strong>(d)</strong> 证明对 $z \neq 1$ 有 $1 + z + \dots + z^{n-1} = \frac{z^n - 1}{z - 1}$。设 $\omega = e^{2\pi i/n}$ ($n \ge 2$)，求 $\sum_{k=0}^{n-1} \omega^k$ 并证明 $\sum_{k=0}^{n-1} \cos\left(\frac{2k\pi}{n}\right) = 0$。<code>[6]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [6 marks]</strong></p>
<ul>
  <li>$(1 - i)^6 = (\sqrt{2}e^{-i\pi/4})^6 = 8e^{-i 3\pi/2} = \mathbf{8e^{i\pi/2} = 8i}$.</li>
  <li>$\frac{(1+i)^3}{1-i} = \frac{2\sqrt{2}e^{i 3\pi/4}}{\sqrt{2}e^{-i\pi/4}} = \mathbf{2e^{i\pi} = -2}$.</li>
  <li>$(-\sqrt{3} - i)^6 = (2e^{-i 5\pi/6})^6 = 64e^{-i 5\pi} = \mathbf{64e^{i\pi} = -64}$.</li>
</ul>
<p><strong>(b) [6 marks]</strong></p>
<ul>
  <li>For $z^3 = -8i = 8e^{i(-\pi/2 + 2k\pi)}$ ($k=0,1,2$): $z_0 = 2e^{-i\pi/6} = \mathbf{\sqrt{3} - i}$, $z_1 = 2e^{i\pi/2} = \mathbf{2i}$, $z_2 = 2e^{-i 5\pi/6} = \mathbf{-\sqrt{3} - i}$.</li>
  <li>For $z^2 = 1 + \sqrt{3}i = 2e^{i(\pi/3 + 2k\pi)}$ ($k=0,1$): $z_0 = \sqrt{2}e^{i\pi/6} = \mathbf{\frac{\sqrt{6}}{2} + \frac{\sqrt{2}}{2}i}$, $z_1 = \sqrt{2}e^{-i 5\pi/6} = \mathbf{-\frac{\sqrt{6}}{2} - \frac{\sqrt{2}}{2}i}$.</li>
</ul>
<p><strong>(c) [7 marks]</strong> Let $w = -8 - 8\sqrt{3}i$. Then $|w| = \sqrt{64 + 192} = 16 = 2^4$, and since $w$ is in Quadrant III, $\operatorname{Arg}(w) = -\pi + \frac{\pi}{3} = -\frac{2\pi}{3}$. Taking $4$th roots ($k = -1, 0, 1, 2$ so the angle $-\frac{\pi}{6} + \frac{k\pi}{2}$ lies in $(-\pi, \pi]$) gives: <strong>$2e^{-i 2\pi/3},\; 2e^{-i\pi/6},\; 2e^{i\pi/3},\; 2e^{i 5\pi/6}$</strong>.</p>
<p><strong>(d) [6 marks]</strong> Expanding $(z-1)(1+z+\dots+z^{n-1}) = z^n - 1$ and dividing by $z - 1 \neq 0$ gives the formula. For $\omega = e^{2\pi i/n}$ ($n \ge 2$), $\omega \neq 1$ and $\omega^n = 1$, so $\sum_{k=0}^{n-1} \omega^k = \frac{\omega^n - 1}{\omega - 1} = 0$. Taking real parts yields $\sum_{k=0}^{n-1} \cos(2k\pi/n) = 0$. $\blacksquare$</p>`,
          solutionZh: String.raw`<p><strong>(a) [6 分]</strong> $(1 - i)^6 = \mathbf{8e^{i\pi/2} = 8i}$；$\frac{(1+i)^3}{1-i} = \mathbf{2e^{i\pi} = -2}$；$(-\sqrt{3} - i)^6 = \mathbf{64e^{i\pi} = -64}$（注意主辐角 $\pi \in (-\pi, \pi]$，不能写成 $-\pi$ 或 $-5\pi$！）。</p>
<p><strong>(b) [6 分]</strong> $z^3 = -8i$ 的三个根为 $z_0 = 2e^{-i\pi/6} = \mathbf{\sqrt{3} - i}$，$z_1 = 2e^{i\pi/2} = \mathbf{2i}$，$z_2 = 2e^{-i 5\pi/6} = \mathbf{-\sqrt{3} - i}$；$z^2 = 1 + \sqrt{3}i$ 的两个根为 $\mathbf{\pm\left(\frac{\sqrt{6}}{2} + \frac{\sqrt{2}}{2}i\right)}$。</p>
<p><strong>(c) [7 分]</strong> $w = -8 - 8\sqrt{3}i$ 位于第三象限，模 $|w| = 16 = 2^4$，主辐角 $\operatorname{Arg}(w) = -\pi + \frac{\pi}{3} = -\frac{2\pi}{3}$。开四次方并调整 $k = -1, 0, 1, 2$ 使辐角落在 $(-\pi, \pi]$ 内，得四个根：<strong>$2e^{-i 2\pi/3},\; 2e^{-i\pi/6},\; 2e^{i\pi/3},\; 2e^{i 5\pi/6}$</strong>。</p>
<p><strong>(d) [6 分]</strong> 由 $(z-1)(1+z+\dots+z^{n-1}) = z^n - 1$ 除以 $z-1 \neq 0$ 得等比求和公式。当 $n \ge 2$ 时 $\omega \neq 1$ 且 $\omega^n = 1$，故 $\sum_{k=0}^{n-1} \omega^k = 0$，两边取实部即得 $\sum_{k=0}^{n-1} \cos(2k\pi/n) = 0$。$\blacksquare$</p>`
        },
        {
          qNum: 'Mock Question 2 (a)–(d)',
          topicEn: '[2026–27 Core Ch 2, Ch 3 & Ch 5] Chebyshev Polynomials via De Moivre, Induction Divisibility & Inequalities, and Coprime Sum of Squares',
          topicZh: '[2026–27 核心考纲 Ch 2, 3, 5] 切比雪夫多项式棣莫弗推导、数学归纳法整除与不等式、互素平方和素因子性质',
          marks: '25 marks: (a)7 (b)6 (c)6 (d)6',
          questionEn: String.raw`<p><strong>2. (a)</strong> Using De Moivre's Theorem and the Binomial Theorem, prove that for every integer $n \ge 1$, there exists a polynomial $T_n(X)$ with integer coefficients such that $\cos(nx) = T_n(\cos x)$, and find $T_3(X)$ and $T_4(X)$. <code>[7]</code></p>
<p><strong>(b)</strong> Prove by mathematical induction that $8 \mid (3^{2n} + 7)$ and $6 \mid (2n^3 + 3n^2 + n)$ for all integers $n \ge 1$. <code>[6]</code></p>
<p><strong>(c)</strong> Prove by generalized mathematical induction that $(n+1)^n < n^{n+1}$ for all integers $n \ge 3$. <code>[6]</code></p>
<p><strong>(d)</strong> Let $a, b \in \mathbb{Z}$ with $\operatorname{hcf}(a, b) = 1$, and let $p$ be an odd prime dividing $a^2 + b^2$. Prove that $p \nmid a$, $p \nmid b$, and $p \equiv 1 \pmod 4$. <code>[6]</code></p>`,
          questionZh: String.raw`<p><strong>2. (a)</strong> 利用棣莫弗定理与二项式定理证明：对任意正整数 $n \ge 1$，存在整系数多项式 $T_n(X)$ 使得 $\cos(nx) = T_n(\cos x)$，并写出 $T_3(X)$ 与 $T_4(X)$。<code>[7]</code></p>
<p><strong>(b)</strong> 用数学归纳法证明：对一切正整数 $n \ge 1$，均有 $8 \mid (3^{2n} + 7)$ 且 $6 \mid (2n^3 + 3n^2 + n)$。<code>[6]</code></p>
<p><strong>(c)</strong> 用广义数学归纳法证明：对一切整数 $n \ge 3$，均有 $(n+1)^n < n^{n+1}$。<code>[6]</code></p>
<p><strong>(d)</strong> 设 $a, b \in \mathbb{Z}$ 满足 $\operatorname{hcf}(a, b) = 1$，且奇素数 $p \mid (a^2 + b^2)$。证明：$p \nmid a$，$p \nmid b$，且 $p \equiv 1 \pmod 4$。<code>[6]</code></p>`,
          solutionEn: String.raw`<p><strong>(a) [7 marks]</strong> By De Moivre's Theorem, $\cos(nx) = \operatorname{Re}((\cos x + i\sin x)^n) = \sum_{m=0}^{\lfloor n/2 \rfloor} (-1)^m \binom{n}{2m} (\cos x)^{n-2m} (1 - \cos^2 x)^m$, which is an integer-coefficient polynomial $T_n(\cos x)$ with <strong>$T_3(X) = 4X^3 - 3X$</strong> and <strong>$T_4(X) = 8X^4 - 8X^2 + 1$</strong>.</p>
<p><strong>(b) [6 marks]</strong> For $8 \mid (3^{2n}+7)$: base $n=1$ gives $16 = 8 \times 2$; step $3^{2(k+1)} + 7 = 9(3^{2k}+7) - 56 = 8(9m - 7)$. For $6 \mid (2n^3+3n^2+n)$: base $n=1$ gives $6$; step $2(k+1)^3 + 3(k+1)^2 + (k+1) = (2k^3+3k^2+k) + 6(k^2+2k+1)$.</p>
<p><strong>(c) [6 marks]</strong> Base case $n = 3$: $4^3 = 64 < 3^4 = 81$. Inductive step ($k \ge 3$): assume $\left(\frac{k+1}{k}\right)^k < k$. Then $\left(\frac{k+2}{k+1}\right)^{k+1} < \left(\frac{k+1}{k}\right)^k \cdot \frac{k+1}{k} < k \cdot \frac{k+1}{k} = k + 1$, so $(k+2)^{k+1} < (k+1)^{k+2}$. $\blacksquare$</p>
<p><strong>(d) [6 marks]</strong> If $p \mid a$, then $p \mid (a^2+b^2) \implies p \mid b^2 \implies p \mid b$, contradicting $\operatorname{hcf}(a,b)=1$. Multiply $a^2 \equiv -b^2 \pmod p$ by $(b^{-1})^2 \pmod p$ to get $(ab^{-1})^2 \equiv -1 \pmod p$. Raising to $(p-1)/2$ gives $(-1)^{(p-1)/2} \equiv (ab^{-1})^{p-1} \equiv 1 \pmod p$ by FLT; since $p \ge 3$ is odd, $(p-1)/2$ is even, so $p \equiv 1 \pmod 4$. $\blacksquare$</p>`,
          solutionZh: String.raw`<p><strong>(a) [7 分]</strong> 由棣莫弗定理与二项式定理取实部并将 $\sin^2 x = 1 - \cos^2 x$ 代入得 $\cos(nx) = \sum_{m=0}^{\lfloor n/2 \rfloor} (-1)^m \binom{n}{2m} (\cos x)^{n-2m} (1 - \cos^2 x)^m$，其中 <strong>$T_3(X) = 4X^3 - 3X$</strong>，<strong>$T_4(X) = 8X^4 - 8X^2 + 1$</strong>。</p>
<p><strong>(b) [6 分]</strong> 归纳步分别利用恒等变形 $3^{2(k+1)} + 7 = 9(3^{2k}+7) - 56$ 与 $2(k+1)^3 + 3(k+1)^2 + (k+1) = (2k^3+3k^2+k) + 6(k+1)^2$ 即证。</p>
<p><strong>(c) [6 分]</strong> 归纳基础 $n=3$ 时 $4^3 = 64 < 3^4 = 81$。归纳步将 $(k+1)^k < k^{k+1}$ 改写为 $\left(\frac{k+1}{k}\right)^k < k$，则 $\left(\frac{k+2}{k+1}\right)^{k+1} < \left(\frac{k+1}{k}\right)^{k+1} < k \cdot \frac{k+1}{k} = k+1$，即 $(k+2)^{k+1} < (k+1)^{k+2}$。$\blacksquare$</p>
<p><strong>(d) [6 分]</strong> 若 $p \mid a$ 则 $p \mid b^2 \implies p \mid b$，与 $\operatorname{hcf}(a,b)=1$ 矛盾。在 $a^2 \equiv -b^2 \pmod p$ 两边同乘 $(b^{-1})^2$ 得 $(ab^{-1})^2 \equiv -1 \pmod p$，再取 $(p-1)/2$ 次幂并由费马小定理得 $(-1)^{(p-1)/2} \equiv 1 \pmod p$，因奇素数 $p \ge 3$ 下 $-1 \not\equiv 1 \pmod p$，故 $p \equiv 1 \pmod 4$。$\blacksquare$</p>`
        }
      ]
    }
  ]
};

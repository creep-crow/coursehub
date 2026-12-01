/* ============================================================================
 * Course: sas (J1SAS Sequences and Series)
 * File:   courses/sas/chapters/ch3_sequences_advanced.js
 * Scope:  Lecture Notes Chapter 2, Sections 2.6–2.12 (pp. 21–27)
 *         Defs 16–19, Thms 14–22, Lemmas 4–5, Examples 27–31, Exam Feedback (2023–26)
 * ========================================================================== */
CourseHub.data("sas").ch3 = {
  id: "ch3",
  number: "Chapter 3",
  titleEn: "Sequences II: MCT, e, Stolz, Subsequences, Cauchy & limsup/liminf",
  titleZh: "第 3 章：单调收敛、自然常数 e、Stolz、子列、Cauchy 与上下极限",
  subtitleEn: "Monotone Convergence Theorem (MCT) & 3-step recursive sequences, Bernoulli inequality, natural exponent e & logarithmic bounds, Stolz–Cesaro theorem, subsequences & Bolzano–Weierstrass, Bolzano–Cauchy criterion, and upper/lower limits with the root–ratio inequality.",
  subtitleZh: "单调收敛定理（MCT）与递推/不等式数列三步法、伯努利不等式与自然常数 e、对数增量界、施托尔茨（Stolz）定理、子列与波尔查诺–魏尔斯特拉斯定理、柯西收敛准则，以及上下极限与根值–比值不等式链。",
  examWeight: "高分压轴 · 约 12–18/50 分（2023–26 每年必考递推 MCT、e 型极限、Stolz、Cauchy 与上下极限）",

  keyTakeaways: [
    {
      en: "Monotone Convergence Theorem (Theorem 14): a monotone sequence converges if and only if it is bounded. When asked to prove MCT itself (2023–24 Q2f), derive it from $L := \\sup \\{x_n : n \\in \\mathbb{N}\\}$ via the Completeness Axiom—never cite MCT. For recursive or inequality-defined sequences (2024–25 Q1f, 2025–26 Q1f), complete all three steps: monotonicity, boundedness plus MCT for existence, and solving the limiting relation.",
      zh: "单调收敛定理（定理 14）：单调数列收敛当且仅当它有界。题目要求证明该定理本身时（2023–24 Q2f），必须由完备性公理构造 $L := \\sup \\{x_n : n \\in \\mathbb{N}\\}$ 证出，切忌循环引用；处理递推或不等式数列（2024–25 Q1f、2025–26 Q1f）时务必写全三步：单调性、有界性与 MCT 证极限存在、代入极限求值。"
    },
    {
      en: "Bernoulli's inequality $(1+x)^n \\ge 1 + nx$ ($x \\ge -1$) establishes that $(1+1/n)^n$ increases and $(1+1/n)^{n+1}$ decreases to the same limit $e$ (Theorem 15, Def. 18), yielding the sharp logarithmic bracket $\\frac{1}{n+1} < \\ln(1 + \\frac{1}{n}) < \\frac{1}{n}$ (Lemma 4) and powering every $e$-type exam limit (2023–24 Q1c(ii), 2025–26 Q1c).",
      zh: "伯努利不等式 $(1+x)^n \\ge 1 + nx$（$x \\ge -1$）证明 $(1+1/n)^n$ 严格递增而 $(1+1/n)^{n+1}$ 严格递减至同一极限 $e$（定理 15、定义 18），由此立刻导出对数双侧界 $\\frac{1}{n+1} < \\ln(1 + \\frac{1}{n}) < \\frac{1}{n}$（引理 4），是所有 $e$ 型极限真题（2023–24 Q1c(ii)、2025–26 Q1c）的根基。"
    },
    {
      en: "Stolz's theorem (Theorem 16) is the discrete counterpart of L'Hopital's rule: if $(y_n)$ is strictly increasing and diverges to $\\infty$, then $\\frac{x_{n+1}-x_n}{y_{n+1}-y_n} \\to l \\in \\mathbb{R}$ implies $\\frac{x_n}{y_n} \\to l$. Always verify both denominator hypotheses first, and recognize sum-over-scaling exam targets such as $\\frac{1}{\\ln n}\\sum_{k=1}^n \\frac{1}{k} \\to 1$ and $\\frac{1}{\\sqrt{n}}\\sum_{k=1}^n \\frac{1}{\\sqrt{k}} \\to 2$.",
      zh: "施托尔茨定理（定理 16）是数列的离散洛必达法则：只要分母 $(y_n)$ 严格递增且发散到 $\\infty$，差商 $\\frac{x_{n+1}-x_n}{y_{n+1}-y_n} \\to l \\in \\mathbb{R}$ 即推出 $\\frac{x_n}{y_n} \\to l$。使用前必须先核验分母两项前提，并能敏锐识别 $\\frac{1}{\\ln n}\\sum_{k=1}^n \\frac{1}{k}$ 与 $\\frac{1}{\\sqrt{n}}\\sum_{k=1}^n \\frac{1}{\\sqrt{k}}$ 等求和比值真题。"
    },
    {
      en: "Every real sequence has a monotone subsequence (Theorem 18), so every bounded sequence has a convergent subsequence (Bolzano–Weierstrass, Theorem 19). Together they prove the Bolzano–Cauchy criterion (Theorem 20): convergence in $\\mathbb{R}$ is equivalent to $|x_n - x_m| < \\varepsilon$ for all $n, m \\ge N$. Watch the adjacent-difference trap: $|a_{n+1} - a_n| \\to 0$ alone never guarantees Cauchyness (2023–24 Q2e).",
      zh: "任意实数列必有单调子列（定理 18），故任意有界数列必有收敛子列（波尔查诺–魏尔斯特拉斯定理 19）；由此推出实数域上的柯西收敛准则（定理 20）：收敛等价于对所有 $n, m \\ge N$ 满足 $|x_n - x_m| < \\varepsilon$。切记相邻项差陷阱：仅有 $|a_{n+1} - a_n| \\to 0$ 绝不能推出柯西列（2023–24 Q2e）。"
    },
    {
      en: "In the extended real line $[-\\infty, \\infty]$, $\\limsup_{n\\to\\infty} a_n$ and $\\liminf_{n\\to\\infty} a_n$ exist for every sequence (Theorem 21), and $\\lim_{n\\to\\infty} a_n$ exists if and only if $\\liminf a_n = \\limsup a_n$ (Theorem 22). For positive sequences, Lemma 5 chains $\\liminf \\frac{c_{n+1}}{c_n} \\le \\liminf c_n^{1/n} \\le \\limsup c_n^{1/n} \\le \\limsup \\frac{c_{n+1}}{c_n}$, giving Stirling-free limits like $n/(n!)^{1/n} \\to e$ (2024–25 Q1g).",
      zh: "在扩充实数系 $[-\\infty, \\infty]$ 中，任意实数列的上极限 $\\limsup a_n$ 与下极限 $\\liminf a_n$ 必然存在（定理 21），且广义极限存在当且仅当 $\\liminf a_n = \\limsup a_n$（定理 22）。对正数列，引理 5 的根值–比值链 $\\liminf \\frac{c_{n+1}}{c_n} \\le \\liminf c_n^{1/n} \\le \\limsup c_n^{1/n} \\le \\limsup \\frac{c_{n+1}}{c_n}$ 可不借助斯特林公式直接求得 $n/(n!)^{1/n} \\to e$（2024–25 Q1g）。"
    }
  ],

  sections: [
    /* ========================================================================
     * Section 2.6 — Monotone Sequences & Monotone Convergence Theorem (p. 21)
     * ====================================================================== */
    {
      id: "2.6",
      titleEn: "2.6 Monotone Sequences & the Monotone Convergence Theorem",
      titleZh: "2.6 单调数列与单调收敛定理（MCT）",
      intuition: {
        en: String.raw`<p>Imagine walking east along a straight road that ends at a wall. If every step you take moves you eastward—or at worst lets you stand still—and you can never cross the wall, then you cannot oscillate forever and you cannot escape to infinity; you must settle toward a definite stopping point at or before the wall.</p>
        <p>That simple geometric certainty is the core of the <strong>Monotone Convergence Theorem (MCT)</strong>. Until now, proving a sequence converges by Definition 13 required guessing the limit $L$ in advance. MCT is our first completeness-powered convergence criterion that guarantees a limit <em>exists</em> purely from direction (monotonicity) and a barrier (boundedness)—even before we know what $L$ equals.</p>`,
        zh: String.raw`<p>想象沿一条笔直的道路向东行走，前方立着一堵无法逾越的墙。如果每一步都只朝东前进（至多停在原地绝不回头），又永远跨不过那堵墙，那么你的位置既不可能来回摆动，也不可能奔向无穷，必然会不断逼近墙前（或墙边）的某个确定位置。</p>
        <p>这幅直观图景正是<strong>单调收敛定理（Monotone Convergence Theorem, MCT）</strong>的精髓。此前按定义 13 证收敛，必须先猜出极限值 $L$ 才能验证 $|x_n - L| < \varepsilon$；而 MCT 借助实数完备性，让我们在<strong>尚不知道极限是多少</strong>时，仅凭“单调方向”和“有界屏障”就能断定极限存在，再反过来解出它的精确值。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 16–17: Strictly Monotone & Monotone Sequences (p. 21)",
          labelZh: "定义 16–17：严格单调数列与单调数列（p. 21）",
          contentEn: String.raw`<p>Let $\{x_n\}$ and $\{y_n\}$ be sequences of real numbers (indexed over $\mathbb{N} = \{1, 2, 3, \dots\}$, Lecture Notes p. 21):</p>
          <ul>
            <li><strong>Definition 16 (Strictly Monotone):</strong> $\{x_n\}$ is <strong>(strictly) increasing</strong> if $x_n < x_{n+1}$ for all $n \in \mathbb{N}$; $\{y_n\}$ is <strong>(strictly) decreasing</strong> if $y_n > y_{n+1}$ for all $n \in \mathbb{N}$.</li>
            <li><strong>Definition 17 (Monotone):</strong> $\{x_n\}$ is <strong>non-decreasing</strong> if $x_n \le x_{n+1}$ for all $n \in \mathbb{N}$; $\{y_n\}$ is <strong>non-increasing</strong> if $y_n \ge y_{n+1}$ for all $n \in \mathbb{N}$. Both non-decreasing and non-increasing sequences are called <strong>monotone sequences</strong>.</li>
          </ul>
          <p><strong>Eventual monotonicity:</strong> Because altering finitely many initial terms does not change convergence or the limit, Theorem 14 applies equally whenever $\{x_n\}_{n > N}$ is monotone for some index $N \in \mathbb{N}$ (as in Example 27 below).</p>`,
          contentZh: String.raw`<p>设 $\{x_n\}$ 与 $\{y_n\}$ 为实数列（下标取自 $\mathbb{N} = \{1, 2, 3, \dots\}$，讲义第 21 页）：</p>
          <ul>
            <li><strong>定义 16（严格单调）：</strong>若对一切 $n \in \mathbb{N}$ 均有 $x_n < x_{n+1}$，称 $\{x_n\}$ <strong>（严格）递增（strictly increasing）</strong>；若对一切 $n \in \mathbb{N}$ 均有 $y_n > y_{n+1}$，称 $\{y_n\}$ <strong>（严格）递减（strictly decreasing）</strong>。</li>
            <li><strong>定义 17（单调数列）：</strong>若对一切 $n \in \mathbb{N}$ 均有 $x_n \le x_{n+1}$，称 $\{x_n\}$ <strong>非减（non-decreasing）</strong>；若对一切 $n \in \mathbb{N}$ 均有 $y_n \ge y_{n+1}$，称 $\{y_n\}$ <strong>非增（non-increasing）</strong>。非减数列与非增数列统称为<strong>单调数列（monotone sequences）</strong>。</li>
          </ul>
          <p><strong>最终单调性：</strong>改变有限项不影响数列的敛散性与极限值，因此只要存在 $N \in \mathbb{N}$ 使尾列 $\{x_n\}_{n > N}$ 单调（如下文例 27），同样适用单调收敛定理。</p>`,
          noteEn: String.raw`<p><strong>Why we allow equality ($\le$ / $\ge$):</strong> Requiring strict inequality would exclude constant sequences and steps bounded by a non-negative square (e.g., $a_{n+1} - a_n > \frac{(2a_n - 1)^2}{4(1 - a_n)} \ge 0$ directly establishes the non-decreasing claim in 2025–26 Q1f). Notice also two classic non-implications: (1) <em>Convergent does not imply monotone</em>—counterexample $a_n = \frac{(-1)^n}{n}$ converges to $0$ while alternating sign; (2) <em>Monotone does not imply convergent</em>—counterexample $a_n = n$ is strictly increasing yet unbounded and diverges to $\infty$.</p>`,
          noteZh: String.raw`<p><strong>为何单调定义允许取等号（$\le$ / $\ge$）：</strong>允许相等既涵盖常值数列，也契合不等式推导中自然出现的非负平方下界（如 2025–26 Q1f 中 $a_{n+1} - a_n > \frac{(2a_n - 1)^2}{4(1 - a_n)} \ge 0$ 直接满足题设的非减要求）。同时牢记两个反例：（1）收敛未必单调：$a_n = \frac{(-1)^n}{n}$ 正负交替却收敛于 $0$；（2）单调未必收敛：$a_n = n$ 严格递增但无上界，发散至 $\infty$。</p>`
        },
        {
          type: "theorem",
          labelEn: "Theorem 14 & Example 27: Monotone Convergence Theorem & 3-Step Recursive Template (p. 21)",
          labelZh: "定理 14 与例 27：单调收敛定理（MCT）与递推/不等式数列三步模板（p. 21）",
          contentEn: String.raw`<p><strong>Theorem 14 (Monotone Convergence Theorem, p. 21):</strong> Suppose that $\{x_n\}$ is a monotone sequence. Then $\{x_n\}$ is convergent <strong>if and only if</strong> $\{x_n\}$ is bounded. Specifically, if $\{x_n\}$ is non-decreasing and bounded above, then $\lim_{n\to\infty} x_n = \sup \{x_n : n \in \mathbb{N}\}$; if $\{x_n\}$ is non-increasing and bounded below, then $\lim_{n\to\infty} x_n = \inf \{x_n : n \in \mathbb{N}\}$.</p>
          <p><strong>Example 27 (p. 21 — Proof of Example 26(iii)):</strong> For every $s \in \mathbb{R}$ and $|\lambda| > 1$, $\lim_{n\to\infty} \frac{n^s}{\lambda^n} = 0$.</p>
          <p><strong>Exam Playbook — The Mandatory 3-Step MCT Template (2024–25 Q1f, 2025–26 Q1f):</strong></p>
          <ol>
            <li><strong>Step 1 (Monotonicity):</strong> Prove $a_{n+1} - a_n \ge 0$ (or $\le 0$), or $a_{n+1}/a_n \le 1$ (for $a_n > 0$), via algebra, induction, or contradiction.</li>
            <li><strong>Step 2 (Boundedness &amp; Existence):</strong> Prove an upper bound (for non-decreasing) or lower bound (for non-increasing)—often together with Step 1 by induction—then explicitly invoke <strong>Theorem 14 (MCT)</strong> to conclude $L := \lim_{n\to\infty} a_n \in \mathbb{R}$ exists.</li>
            <li><strong>Step 3 (Limit Value):</strong> Take $n \to \infty$ in the recurrence or inequality using the Algebra of Limits (Theorem 12) and Order Preservation (Lemma 3 / Corollary 3) to solve for $L$, discarding extraneous roots using the sequence bounds.</li>
          </ol>`,
          contentZh: String.raw`<p><strong>定理 14（单调收敛定理，Monotone Convergence Theorem，p. 21）：</strong>设 $\{x_n\}$ 为单调数列，则 $\{x_n\}$ 收敛<strong>当且仅当</strong> $\{x_n\}$ 有界。具体而言，若 $\{x_n\}$ 非减且有上界，则 $\lim_{n\to\infty} x_n = \sup \{x_n : n \in \mathbb{N}\}$；若 $\{x_n\}$ 非增且有下界，则 $\lim_{n\to\infty} x_n = \inf \{x_n : n \in \mathbb{N}\}$。</p>
          <p><strong>例 27（p. 21，补证例 26(iii)）：</strong>对任意 $s \in \mathbb{R}$ 及 $|\lambda| > 1$，有 $\lim_{n\to\infty} \frac{n^s}{\lambda^n} = 0$。</p>
          <p><strong>真题实战三步模板（2024–25 Q1f、2025–26 Q1f 必用）：</strong></p>
          <ol>
            <li><strong>第一步（单调性）：</strong>通过作差 $a_{n+1} - a_n$、作商 $a_{n+1}/a_n$（正项）、数学归纳法或反证法证明非减（或非增）。</li>
            <li><strong>第二步（有界性与极限存在）：</strong>证明相应的上界（非减时）或下界（非增时），并明确引用<strong>单调收敛定理（定理 14）</strong>断言有限极限 $L := \lim_{n\to\infty} a_n \in \mathbb{R}$ 存在。</li>
            <li><strong>第三步（求极限值）：</strong>在递推式或不等式两边令 $n \to \infty$，依据极限运算法则（定理 12）与保序性（引理 3 / 推论 3）解出 $L$，并结合界排除增根。</li>
          </ol>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 14 (Notes p. 21):</strong></p>
          <ol>
            <li><strong>Reduction to non-decreasing case:</strong> Assume $\{x_n\}$ is non-decreasing. (If $\{x_n\}$ is non-increasing, set $y_n := -x_n$; then $\{y_n\}$ is non-decreasing, bounded iff $\{x_n\}$ is bounded, and converges iff $\{x_n\}$ converges.)</li>
            <li><strong>($\Rightarrow$) Convergent implies bounded:</strong> Directly by Theorem 11 (every convergent sequence is bounded).</li>
            <li><strong>($\Leftarrow$) Bounded and non-decreasing implies convergent:</strong> Since the non-empty set $E := \{x_n : n \in \mathbb{N}\}$ is bounded above in $\mathbb{R}$, the least-upper-bound property (Completeness Axiom, Def. 12) guarantees that $L := \sup E \in \mathbb{R}$ exists. Fix any $\varepsilon > 0$. Because $L$ is the <em>least</em> upper bound of $E$, $L - \varepsilon$ is not an upper bound for $E$, so there exists $N \in \mathbb{N}$ such that $x_N > L - \varepsilon$. Since $\{x_n\}$ is non-decreasing and $L$ is an upper bound, every $n \ge N$ satisfies
            $$L - \varepsilon < x_N \le x_n \le L < L + \varepsilon \implies |x_n - L| < \varepsilon.$$
            Hence $\lim_{n\to\infty} x_n = L$. $\square$</li>
          </ol>
          <p><strong>Proof of Example 27 (Notes p. 21):</strong></p>
          <ol>
            <li><strong>Reduction to integer power:</strong> Since $\left|\frac{n^s}{\lambda^n} - 0\right| = \frac{n^s}{|\lambda|^n} \le \frac{n^M}{\mu^n}$ where $\mu := |\lambda| > 1$ and $M \in \mathbb{N}$ is any positive integer with $M > s$, the Sandwich Theorem (Theorem 13) reduces the claim to showing $a_n := \frac{n^M}{\mu^n} \to 0$.</li>
            <li><strong>Eventual monotonicity:</strong> Compute the ratio $\frac{a_{n+1}}{a_n} = \frac{1}{\mu}\left(1 + \frac{1}{n}\right)^M$. Since $\left(1 + \frac{1}{n}\right)^M \to 1^M = 1 < \mu$, there exists $N \in \mathbb{N}$ such that $\left(1 + \frac{1}{n}\right)^M < \mu$ for all $n > N$. Thus $0 < \frac{a_{n+1}}{a_n} < 1$ for all $n > N$, so $\{a_n\}_{n > N}$ is strictly decreasing.</li>
            <li><strong>MCT and limit equation:</strong> For $n > N$, $0 < a_n \le a_{N+1}$, so $\{a_n\}_{n > N}$ is bounded and monotone; by Theorem 14, $a_n \to a$ for some $a \in \mathbb{R}$. Taking $n \to \infty$ in $a_{n+1} = \frac{1}{\mu}\left(1 + \frac{1}{n}\right)^M a_n$ via Theorem 12 gives $a = \frac{1}{\mu} \cdot 1 \cdot a$. Since $\mu > 1$, $\left(1 - \frac{1}{\mu}\right)a = 0 \implies a = 0$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 14 完整证明（讲义 p. 21）：</strong></p>
          <ol>
            <li><strong>归约至非减情形：</strong>不妨设 $\{x_n\}$ 非减（若 $\{x_n\}$ 非增，令 $y_n := -x_n$，则 $\{y_n\}$ 非减，且与 $\{x_n\}$ 同有界、同收敛）。</li>
            <li><strong>必要性（$\Rightarrow$）：</strong>由定理 11（收敛数列必有界）直接得出。</li>
            <li><strong>充分性（$\Leftarrow$）：</strong>非空集合 $E := \{x_n : n \in \mathbb{N}\}$ 有上界，由实数的确界原理（完备性公理，定义 12）知上确界 $L := \sup E \in \mathbb{R}$ 存在。任取 $\varepsilon > 0$，因 $L$ 是<strong>最小</strong>上界，$L - \varepsilon$ 不是 $E$ 的上界，故存在 $N \in \mathbb{N}$ 使 $x_N > L - \varepsilon$。再利用非减性与上界定义，对一切 $n \ge N$ 均有
            $$L - \varepsilon < x_N \le x_n \le L < L + \varepsilon \implies |x_n - L| < \varepsilon,$$
            从而 $\lim_{n\to\infty} x_n = L$。 $\square$</li>
          </ol>
          <p><strong>例 27 证明（讲义 p. 21）：</strong></p>
          <ol>
            <li><strong>放缩到正整数幂：</strong>记 $\mu := |\lambda| > 1$，取正整数 $M > s$，则 $0 \le \left|\frac{n^s}{\lambda^n}\right| = \frac{n^s}{\mu^n} \le \frac{n^M}{\mu^n} =: a_n$。由夹逼定理（定理 13），只需证明 $a_n \to 0$。</li>
            <li><strong>证明最终单调递减：</strong>计算相邻项之比 $\frac{a_{n+1}}{a_n} = \frac{1}{\mu}\left(1 + \frac{1}{n}\right)^M$。因为 $\left(1 + \frac{1}{n}\right)^M \to 1 < \mu$，由极限定义存在 $N \in \mathbb{N}$ 使一切 $n > N$ 满足 $\left(1 + \frac{1}{n}\right)^M < \mu$，故 $0 < \frac{a_{n+1}}{a_n} < 1$，尾列 $\{a_n\}_{n > N}$ 严格递减。</li>
            <li><strong>应用 MCT 与极限方程：</strong>对 $n > N$ 有 $0 < a_n \le a_{N+1}$，由定理 14 知有限极限 $a := \lim_{n\to\infty} a_n$ 存在。在恒等式 $a_{n+1} = \frac{1}{\mu}\left(1 + \frac{1}{n}\right)^M a_n$ 两边令 $n \to \infty$，由极限运算法则（定理 12）得 $a = \frac{1}{\mu}a$；因 $\mu > 1$，立得 $a = 0$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Examiner Feedback Pitfalls (2023–24 Q2f &amp; 2025–26 Q1f):</strong></p>
          <ul>
            <li><strong>Circular citation trap (2023–24 Q2f):</strong> When asked to <em>prove</em> that an increasing bounded-above sequence converges, the examiner noted: <em>"Many students referred to the monotone convergence theorem, but this is exactly what was required to be proved."</em> You must invoke $\sup \{a_n\}$ directly.</li>
            <li><strong>Illegal limit-taking before existence:</strong> Never substitute $L$ into $a_{n+1} = f(a_n)$ before Step 2 proves $\lim a_n$ exists! Counterexample: $a_1 = 2$, $a_{n+1} = 2a_n - 1$ gives $a_n = 2^{n-1} + 1 \to \infty$, yet blindly setting $L = 2L - 1$ yields the bogus answer $L = 1$.</li>
            <li><strong>Missing one of the 3 steps (2025–26 Q1f):</strong> The examiner warned that many students wrote only 1–2 of the three required parts (non-decreasing, existence via MCT, and solving for $L$).</li>
          </ul>`,
          noteZh: String.raw`<p><strong>考官高频扣分点警示（2023–24 Q2f 与 2025–26 Q1f）：</strong></p>
          <ul>
            <li><strong>循环引用零分陷阱（2023–24 Q2f）：</strong>当题目要求<strong>证明</strong>“递增且有上界的数列收敛”时，考官明确批评“许多学生直接引用单调收敛定理，但这恰恰是需要证明的结论”——必须从上确界 $\sup \{a_n\}$ 出发完成 $\varepsilon$–$N$ 证明。</li>
            <li><strong>先假设极限存在再求解的逻辑错误：</strong>在第二步证出极限存在前，绝不能直接令 $a_n, a_{n+1} \to L$！反例：递推 $a_1 = 2,\ a_{n+1} = 2a_n - 1$ 的通项为 $a_n = 2^{n-1} + 1 \to \infty$，盲目解 $L = 2L - 1$ 却会算出虚假极限 $L = 1$。</li>
            <li><strong>漏写三步之一（2025–26 Q1f）：</strong>考官统计显示大量考生只答了“非减、极限存在（MCT）、求极限值”三项中的一两项而失分。</li>
          </ul>`
        }
      ]
    },

    /* ========================================================================
     * Section 2.7 — Natural Exponent e & Logarithmic Bounds (pp. 21–22)
     * ====================================================================== */
    {
      id: "2.7",
      titleEn: "2.7 Natural Exponent e & Logarithmic Bounds",
      titleZh: "2.7 自然常数 e 与对数增量双侧界",
      intuition: {
        en: String.raw`<p>Suppose you deposit £1.00 in a bank paying 100% annual interest (Notes p. 22). Credited once at year-end, you get £2.00; credited twice (50% every 6 months), £$1.5^2 = 2.25$; quarterly, £$1.25^4 \approx 2.4414$; monthly, £$(1 + 1/12)^{12} \approx 2.6130$. As compounding becomes more frequent ($n$ times per year), the payout $(1 + 1/n)^n$ grows—does it blow up to infinity, or hit a ceiling?</p>
        <p>Theorem 15 answers this with surgical precision: $x_n = (1 + 1/n)^n$ climbs strictly upward while its companion $y_n = (1 + 1/n)^{n+1}$ descends strictly downward from $4$, trapping a single universal constant $e \approx 2.71828\dots$ between them. Taking $\ln$ of that tight trap $x_n < e < y_n$ immediately yields Lemma 4, our sharpest elementary estimate for $\ln(1 + 1/n)$.</p>`,
        zh: String.raw`<p>设银行存入 £1.00，年利率 100%（讲义第 22 页）：年底一次计息得 £2.00；半年复利得 £$1.5^2 = 2.25$；按季复利得 £$1.25^4 \approx 2.4414$；按月复利得 £$(1 + 1/12)^{12} \approx 2.6130$。随着一年内计息次数 $n$ 趋于无穷，本利和 $(1 + 1/n)^n$ 不断增大——它会无限暴涨，还是受限于某个天花板？</p>
        <p>定理 15 给出了精确答案：$x_n = (1 + 1/n)^n$ 严格递增，而伴随数列 $y_n = (1 + 1/n)^{n+1}$ 从 $4$ 严格递减，两者从上下两侧将同一个普适常数 $e \approx 2.71828\dots$ 死死夹住。对夹逼不等式 $x_n < e < y_n$ 两边取自然对数，立刻得到引理 4，成为后续处理 $\ln(1 + 1/n)$ 与调和级数增长率的核心利器。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 15 & Definition 18: Bernoulli Inequality & Natural Exponent e (pp. 21–22)",
          labelZh: "定理 15 与定义 18：伯努利不等式与自然常数 e 的定义（pp. 21–22）",
          contentEn: String.raw`<p><strong>Bernoulli Inequality (p. 22):</strong> For every $n \in \mathbb{N}$ and every real number $x \ge -1$,</p>
          $$(1 + x)^n \ge 1 + nx.$$
          <p><em>(Proof by induction is completed in Lecture Exercise 1.)</em></p>
          <p><strong>Theorem 15 (pp. 21–22):</strong> Both sequences $x_n := \left(1 + \frac{1}{n}\right)^n$ and $y_n := \left(1 + \frac{1}{n}\right)^{n+1}$ ($n \in \mathbb{N}$) are convergent, with $\{x_n\}$ strictly increasing, $\{y_n\}$ strictly decreasing, $2 = x_1 \le x_n < y_n \le y_1 = 4$, and $\lim_{n\to\infty} x_n = \lim_{n\to\infty} y_n$.</p>
          <p><strong>Definition 18 (Natural Exponent $e$, p. 22):</strong> The common limit</p>
          $$e := \lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^n \approx 2.718281828\dots$$
          <p>is called the <strong>natural exponent</strong> (or <strong>exponential constant</strong>).</p>
          <p><strong>Key $e$-type transformation tools (via Algebra of Limits &amp; Subsequences):</strong></p>
          <ul>
            <li>Shifted index $m = n + k$: $\left(1 + \frac{1}{n+k}\right)^{n+k} \to e$, and $\left(1 - \frac{1}{n}\right)^n = \left(\frac{n}{n-1}\right)^{-n} = \left[\left(1 + \frac{1}{n-1}\right)^{n-1}\right]^{-1}\left(1 + \frac{1}{n-1}\right)^{-1} \to e^{-1}$.</li>
            <li>Integer numerator $c \in \mathbb{Z}$ via telescoping products: e.g., $\frac{n+2}{n-1} = \left(1 + \frac{1}{n+1}\right)\left(1 + \frac{1}{n}\right)\left(1 + \frac{1}{n-1}\right)$ turns rational $e$-type bases into products of standard $(1 + 1/m)^m$ blocks without assuming continuity of $\ln$ or $e^x$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>伯努利不等式（Bernoulli inequality，p. 22）：</strong>对一切 $n \in \mathbb{N}$ 及一切实数 $x \ge -1$，</p>
          $$(1 + x)^n \ge 1 + nx.$$
          <p><em>（完整数学归纳法证明见本章讲义留白推导 1。）</em></p>
          <p><strong>定理 15（pp. 21–22）：</strong>数列 $x_n := \left(1 + \frac{1}{n}\right)^n$ 与 $y_n := \left(1 + \frac{1}{n}\right)^{n+1}$（$n \in \mathbb{N}$）均收敛，且 $\{x_n\}$ 严格递增、$\{y_n\}$ 严格递减，满足 $2 = x_1 \le x_n < y_n \le y_1 = 4$ 及 $\lim_{n\to\infty} x_n = \lim_{n\to\infty} y_n$。</p>
          <p><strong>定义 18（自然常数 $e$，p. 22）：</strong>上述共同极限</p>
          $$e := \lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^n \approx 2.718281828\dots$$
          <p>称为<strong>自然指数（natural exponent）</strong>或<strong>自然常数 $e$</strong>。</p>
          <p><strong>$e$ 型极限常用初等变形（仅用极限运算法则与子列）：</strong></p>
          <ul>
            <li>平移下标 $m = n + k$：$\left(1 + \frac{1}{n+k}\right)^{n+k} \to e$；负号化倒数：$\left(1 - \frac{1}{n}\right)^n = \left[\left(1 + \frac{1}{n-1}\right)^{n-1}\right]^{-1}\left(1 + \frac{1}{n-1}\right)^{-1} \to e^{-1}$。</li>
            <li>整数步长连乘裂项：如 $\frac{n+2}{n-1} = \left(1 + \frac{1}{n+1}\right)\left(1 + \frac{1}{n}\right)\left(1 + \frac{1}{n-1}\right)$，无需借助 $\ln$/$e^x$ 连续性即可直接化为标准 $(1+1/m)^m$ 乘积。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 15 (Notes p. 22):</strong></p>
          <ol>
            <li><strong>Showing $\{x_n\}$ is strictly increasing:</strong> For any $n \in \mathbb{N}$, form the ratio $x_{n+1}/x_n$ and apply Bernoulli's inequality with $x = -\frac{1}{(n+1)^2} \ge -1$:
            $$\frac{x_{n+1}}{x_n} = \frac{n^n(n+2)^{n+1}}{(n+1)^{2n+1}} = \left(\frac{n^2+2n}{(n+1)^2}\right)^n \frac{n+2}{n+1} = \left(1 - \frac{1}{n^2+2n+1}\right)^n \frac{n+2}{n+1}$$
            $$\ge \left(1 - \frac{n}{n^2+2n+1}\right)\frac{n+2}{n+1} = \frac{n^2+n+1}{(n+1)^2}\cdot\frac{n+2}{n+1} = \frac{n^3+3n^2+3n+2}{n^3+3n^2+3n+1} > 1.$$
            Hence $x_{n+1} > x_n$ for all $n \in \mathbb{N}$.</li>
            <li><strong>Showing $\{y_n\}$ is strictly decreasing:</strong> For any integer $n \ge 2$, form $y_{n-1}/y_n$ and apply Bernoulli's inequality with $x = \frac{1}{n^2 - 1} > 0 > -1$:
            $$\frac{y_{n-1}}{y_n} = \frac{n^{2n+1}}{(n-1)^n(n+1)^{n+1}} = \left(\frac{n^2}{n^2 - 1}\right)^n \frac{n}{n+1} = \left(1 + \frac{1}{n^2 - 1}\right)^n \frac{n}{n+1}$$
            $$\ge \left(1 + \frac{n}{n^2 - 1}\right)\frac{n}{n+1} = \frac{n^2+n-1}{n^2-1}\cdot\frac{n}{n+1} = \frac{n^3+n^2-n}{n^3+n^2-n-1} > 1.$$
            Hence $y_{n-1} > y_n$ for all $n \ge 2$.</li>
            <li><strong>Boundedness, MCT, and equal limits:</strong> Since $y_n = x_n\left(1 + \frac{1}{n}\right) > x_n$, monotonicity gives $2 = x_1 \le x_n < y_n \le y_1 = 4$ for every $n \in \mathbb{N}$. Both monotone sequences are bounded, so by Theorem 14 (MCT) both converge. Finally, taking $n \to \infty$ in $y_n = x_n\left(1 + \frac{1}{n}\right)$ gives $\lim_{n\to\infty} y_n = \left(\lim_{n\to\infty} x_n\right)\cdot 1 = \lim_{n\to\infty} x_n$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 15 完整证明（讲义 p. 22）：</strong></p>
          <ol>
            <li><strong>证明 $\{x_n\}$ 严格递增：</strong>对任意 $n \in \mathbb{N}$ 作商，并在 $x = -\frac{1}{(n+1)^2} \ge -1$ 处应用伯努利不等式：
            $$\frac{x_{n+1}}{x_n} = \frac{n^n(n+2)^{n+1}}{(n+1)^{2n+1}} = \left(\frac{n^2+2n}{(n+1)^2}\right)^n \frac{n+2}{n+1} = \left(1 - \frac{1}{n^2+2n+1}\right)^n \frac{n+2}{n+1}$$
            $$\ge \left(1 - \frac{n}{n^2+2n+1}\right)\frac{n+2}{n+1} = \frac{n^3+3n^2+3n+2}{n^3+3n^2+3n+1} > 1,$$
            故 $x_{n+1} > x_n$。</li>
            <li><strong>证明 $\{y_n\}$ 严格递减：</strong>对任意 $n \ge 2$ 作商 $y_{n-1}/y_n$，并在 $x = \frac{1}{n^2 - 1} > 0$ 处应用伯努利不等式：
            $$\frac{y_{n-1}}{y_n} = \frac{n^{2n+1}}{(n-1)^n(n+1)^{n+1}} = \left(\frac{n^2}{n^2 - 1}\right)^n \frac{n}{n+1} = \left(1 + \frac{1}{n^2 - 1}\right)^n \frac{n}{n+1}$$
            $$\ge \left(1 + \frac{n}{n^2 - 1}\right)\frac{n}{n+1} = \frac{n^3+n^2-n}{n^3+n^2-n-1} > 1,$$
            故 $y_{n-1} > y_n$。</li>
            <li><strong>有界性、MCT 与同极限：</strong>因为 $y_n = x_n\left(1 + \frac{1}{n}\right) > x_n$，结合单调性得 $2 = x_1 \le x_n < y_n \le y_1 = 4$。两数列均单调有界，由定理 14（MCT）皆收敛；在 $y_n = x_n\left(1 + \frac{1}{n}\right)$ 两边取极限，由定理 12 即得 $\lim_{n\to\infty} y_n = \lim_{n\to\infty} x_n$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Common Pitfalls &amp; Examiner Feedback:</strong></p>
          <ul>
            <li><strong>Recalling $(1 + 1/n)^n \to e$ (2025–26 Q1c feedback):</strong> <em>"Students typically answered this part correctly if they recalled the identity for $e$ as a limit of $(1+1/n)^n$, and otherwise, they typically did not."</em></li>
            <li><strong>Exponent mismatch trap (2023–24 Q1c(ii)):</strong> In $\left(1 + \frac{1}{n^2}\right)^n$, the inner step is $1/n^2$ while the exponent is only $n$, not $n^2$! Since $1 \le \left(1 + \frac{1}{n^2}\right)^n \le \left(\left(1 + \frac{1}{n^2}\right)^{n^2}\right)^{1/n} < e^{1/n} \to 1$ (or directly via $1 \le (1 + 1/n^2)^n < 4^{1/n} \to 1$), the limit is $1$, <em>not</em> $e$.</li>
            <li><strong>Bernoulli hypothesis $x \ge -1$ is essential:</strong> For $x = -4 < -1$ and $n = 3$, $(1 + (-4))^3 = -27 < -11 = 1 + 3(-4)$, reversing the inequality.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>易错点与考官反馈：</strong></p>
          <ul>
            <li><strong>牢记定义式 $(1 + 1/n)^n \to e$（2025–26 Q1c 反馈）：</strong>考官指出“凡记住 $(1+1/n)^n \to e$ 的考生大多答对，忘记该恒等式的考生则普遍失手”。</li>
            <li><strong>指数阶数错配陷阱（2023–24 Q1c(ii)）：</strong>对 $\left(1 + \frac{1}{n^2}\right)^n$，底数增量为 $\frac{1}{n^2}$ 而指数仅为 $n$（并非 $n^2$）！由 $1 \le \left(1 + \frac{1}{n^2}\right)^n = \left[\left(1 + \frac{1}{n^2}\right)^{n^2}\right]^{1/n} < 4^{1/n} \to 1$（夹逼定理），其极限是 $1$ 而非 $e$。</li>
            <li><strong>伯努利条件 $x \ge -1$ 不可省略：</strong>取 $x = -4 < -1$、$n = 3$，有 $(1 - 4)^3 = -27 < -11 = 1 + 3(-4)$，不等号反转。</li>
          </ul>`
        },
        {
          type: "lemma",
          labelEn: "Lemma 4: Logarithmic Sandwich Bounds for ln(1 + 1/n) (p. 22)",
          labelZh: "引理 4：自然对数增量双侧不等式（p. 22）",
          contentEn: String.raw`<p><strong>Lemma 4 (Notes p. 22):</strong> For every natural number $n \in \mathbb{N}$,</p>
          $$\frac{1}{n + 1} < \ln\!\left(1 + \frac{1}{n}\right) < \frac{1}{n}.$$
          <p><strong>Immediate Telescoping Consequence (Harmonic Sum Bounds):</strong> Summing the right half $\ln\!\left(1 + \frac{1}{k}\right) < \frac{1}{k}$ from $k = 1$ to $n$ telescopes $\sum_{k=1}^n \ln\!\left(\frac{k+1}{k}\right) = \ln(n + 1)$, giving the lower bound for all $n \in \mathbb{N}$; for $n \ge 2$, summing the left half $\frac{1}{k+1} < \ln\!\left(1 + \frac{1}{k}\right)$ from $k = 1$ to $n - 1$ and adding $1$ yields the strict upper bound $< 1 + \ln n$ (with equality $1 = 1 + \ln 1$ at $n = 1$):</p>
          $$\ln(n + 1) < \sum_{k=1}^n \frac{1}{k} \le 1 + \ln n \qquad (\forall n \in \mathbb{N}; \text{ strictly } < 1 + \ln n \text{ for all } n \ge 2).$$`,
          contentZh: String.raw`<p><strong>引理 4（讲义 p. 22）：</strong>对一切自然数 $n \in \mathbb{N}$，成立严格双侧不等式</p>
          $$\frac{1}{n + 1} < \ln\!\left(1 + \frac{1}{n}\right) < \frac{1}{n}.$$
          <p><strong>直接裂项推论（调和级数部分和双侧界）：</strong>将右半式 $\ln\!\left(1 + \frac{1}{k}\right) < \frac{1}{k}$ 对 $k = 1, \dots, n$ 求和并裂项 $\sum_{k=1}^n \ln\frac{k+1}{k} = \ln(n + 1)$，得一切 $n \in \mathbb{N}$ 的严格下界；对 $n \ge 2$，将左半式 $\frac{1}{k+1} < \ln\!\left(1 + \frac{1}{k}\right)$ 对 $k = 1, \dots, n - 1$ 求和并两边加 $1$，得严格上界 $< 1 + \ln n$（在 $n = 1$ 处取等号 $1 = 1 + \ln 1$）：</p>
          $$\ln(n + 1) < \sum_{k=1}^n \frac{1}{k} \le 1 + \ln n \qquad (\forall n \in \mathbb{N}\text{；对一切 } n \ge 2 \text{ 右端严格小于 } 1 + \ln n).$$`,
          proofEn: String.raw`<p><strong>Proof of Lemma 4 (Notes p. 22):</strong></p>
          <ol>
            <li><strong>Strict bracket around $e$:</strong> From Theorem 15, $\{x_n\}$ is <em>strictly</em> increasing to $e$ and $\{y_n\}$ is <em>strictly</em> decreasing to $e$. Therefore, for every $n \in \mathbb{N}$, $x_n < x_{n+1} \le e \le y_{n+1} < y_n$, i.e.,
            $$\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}.$$</li>
            <li><strong>Applying $\ln$:</strong> Since $\ln$ is strictly increasing on $(0, \infty)$ with $\ln e = 1$, taking natural logarithms across all three expressions gives
            $$n \ln\!\left(1 + \frac{1}{n}\right) < 1 < (n + 1)\ln\!\left(1 + \frac{1}{n}\right).$$</li>
            <li><strong>Isolating $\ln(1 + 1/n)$:</strong> Dividing the left inequality by $n > 0$ gives $\ln(1 + 1/n) < \frac{1}{n}$, and dividing the right inequality by $n + 1 > 0$ gives $\frac{1}{n+1} < \ln(1 + 1/n)$. Combining both yields the lemma. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>引理 4 证明（讲义 p. 22）：</strong></p>
          <ol>
            <li><strong>$e$ 的严格双侧夹逼：</strong>由定理 15 的证明过程知 $\{x_n\}$ <strong>严格</strong>递增趋于 $e$，$\{y_n\}$ <strong>严格</strong>递减趋于 $e$，故对每个 $n \in \mathbb{N}$ 均有 $x_n < x_{n+1} \le e \le y_{n+1} < y_n$，即
            $$\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}.$$</li>
            <li><strong>两边取自然对数：</strong>因 $\ln$ 在 $(0, \infty)$ 上严格递增且 $\ln e = 1$，取对数得
            $$n \ln\!\left(1 + \frac{1}{n}\right) < 1 < (n + 1)\ln\!\left(1 + \frac{1}{n}\right).$$</li>
            <li><strong>分别除正数：</strong>左不等式除以 $n > 0$ 得 $\ln(1 + 1/n) < \frac{1}{n}$，右不等式除以 $n + 1 > 0$ 得 $\frac{1}{n+1} < \ln(1 + 1/n)$，合并即证。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why strict inequality matters &amp; where it is used:</strong> Lemma 4 is the exact bridge connecting Section 2.7 to Section 2.8: it proves Example 28 ($\frac{(\ln n)^\alpha}{n} \to 0$) and solves 2023–24 Q2(c) ($\frac{1}{\ln n}\sum_{k=1}^n \frac{1}{k} \to 1$) via Stolz + Squeeze. Watch the direction: the <em>smaller</em> fraction $\frac{1}{n+1}$ is on the left and the <em>larger</em> fraction $\frac{1}{n}$ is on the right.</p>`,
          noteZh: String.raw`<p><strong>为何需要该引理及高频用途：</strong>引理 4 是沟通 2.7 节与 2.8 节的关键桥梁，在例 28（证明 $\frac{(\ln n)^\alpha}{n} \to 0$）与 2023–24 Q2(c)（Stolz 结合夹逼求 $\frac{1}{\ln n}\sum_{k=1}^n \frac{1}{k} \to 1$）中直接充当核心不等式。注意大小顺序：左端是较小的 $\frac{1}{n+1}$，右端是较大的 $\frac{1}{n}$，切勿写反。</p>`
        }
      ]
    },

    /* ========================================================================
     * Section 2.8 — Stolz Theorem & Applications (p. 23)
     * ====================================================================== */
    {
      id: "2.8",
      titleEn: "2.8 Stolz Theorem & Cesaro Mean Applications",
      titleZh: "2.8 施托尔茨定理（Stolz 定理）与切萨罗均值应用",
      intuition: {
        en: String.raw`<p>Think of tracking the average fuel efficiency of a long road trip: $x_n$ is total fuel used and $y_n$ is total distance driven up to checkpoint $n$. Even if the car burned unusual amounts during the first few miles, if the incremental fuel rate $\frac{x_{n+1} - x_n}{y_{n+1} - y_n}$ settles to a steady value $l$ on every later leg and the total distance $y_n$ grows to infinity, those early miles get diluted away and the overall ratio $\frac{x_n}{y_n}$ must also approach $l$.</p>
        <p><strong>Stolz's theorem (Theorem 16)</strong> formalizes this discrete L'Hopital principle. Whenever an exam limit has a running sum $\sum_{k=1}^n c_k$ in the numerator and an unbounded increasing scale ($n$, $\ln n$, $\sqrt{n}$, $n^p$) in the denominator, taking forward differences $x_{n+1} - x_n$ strips off the summation sign in a single stroke.</p>`,
        zh: String.raw`<p>设想记录一次长途驾驶的平均油耗：$x_n$ 是到达第 $n$ 个路标时的累计耗油量，$y_n$ 是累计里程。哪怕起步几公里油耗偏高，只要后续每一段的增量油耗 $\frac{x_{n+1} - x_n}{y_{n+1} - y_n}$ 趋于稳定常数 $l$，且总里程 $y_n$ 持续严格增加到无穷，起步阶段的偏差就会被彻底稀释，全程平均油耗 $\frac{x_n}{y_n}$ 也必趋于 $l$。</p>
        <p><strong>施托尔茨定理（Stolz 定理，定理 16）</strong>正是数列版本的“离散洛必达法则”。只要考题出现“分子是求和 $\sum_{k=1}^n c_k$、分母是严格递增趋于无穷的尺度（如 $n, \ln n, \sqrt{n}, n^p$）”，作一次前向差分 $x_{n+1} - x_n$ 就能把讨厌的求和号一键消掉。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 16: Stolz–Cesaro Theorem (*/∞ Case) & Cauchy's Cesaro Mean (p. 23)",
          labelZh: "定理 16：施托尔茨定理（Stolz 定理，*/∞ 型）与柯西切萨罗均值（p. 23）",
          contentEn: String.raw`<p><strong>Theorem 16 (Stolz Theorem, p. 23):</strong> Suppose $(y_n)$ is a <strong>strictly increasing</strong> real sequence that diverges to $\infty$, and $(x_n)$ is any real sequence. If</p>
          $$\lim_{n\to\infty} \frac{x_{n+1} - x_n}{y_{n+1} - y_n} = l \in \mathbb{R},$$
          <p>then $\lim_{n\to\infty} \frac{x_n}{y_n} = l$.</p>
          <p><strong>Cauchy's Special Case ($y_n = n$, Cesaro Mean, p. 23):</strong> If $a_n \to a \in \mathbb{R}$, setting $x_n := \sum_{k=1}^n a_k$ and $y_n := n$ gives</p>
          $$\lim_{n\to\infty} \frac{a_1 + a_2 + \cdots + a_n}{n} = a.$$
          <table class="step-table">
            <thead>
              <tr><th>Check Before Applying Stolz</th><th>Why It Is Mandatory</th></tr>
            </thead>
            <tbody>
              <tr><td>1. $y_{n+1} > y_n$ (strictly increasing, at least for $n \ge N_0$)</td><td>Ensures $y_{n+1} - y_n > 0$ so multiplying inequalities preserves direction.</td></tr>
              <tr><td>2. $\lim_{n\to\infty} y_n = \infty$</td><td>Ensures initial-term errors $\frac{x_N - (l \pm \varepsilon/3)y_N}{y_{n+1}} \to 0$ vanish.</td></tr>
              <tr><td>3. $\lim_{n\to\infty} \frac{x_{n+1}-x_n}{y_{n+1}-y_n} = l \in \mathbb{R}$ exists</td><td>Theorem is one-way only: if the difference ratio oscillates, Stolz gives no conclusion.</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p><strong>定理 16（施托尔茨定理 / Stolz 定理，p. 23）：</strong>设实数列 $(y_n)$ <strong>严格递增且发散至 $\infty$</strong>，$(x_n)$ 为任意实数列。若</p>
          $$\lim_{n\to\infty} \frac{x_{n+1} - x_n}{y_{n+1} - y_n} = l \in \mathbb{R},$$
          <p>则 $\lim_{n\to\infty} \frac{x_n}{y_n} = l$。</p>
          <p><strong>柯西特例（$y_n = n$，切萨罗均值 / Cesaro Mean，p. 23）：</strong>若 $a_n \to a \in \mathbb{R}$，取 $x_n := \sum_{k=1}^n a_k$ 与 $y_n := n$，则</p>
          $$\lim_{n\to\infty} \frac{a_1 + a_2 + \cdots + a_n}{n} = a.$$
          <table class="step-table">
            <thead>
              <tr><th>使用 Stolz 定理前的三项必检条件</th><th>不可或缺的原因</th></tr>
            </thead>
            <tbody>
              <tr><td>1. $y_{n+1} > y_n$（严格递增，至少自某项起）</td><td>保证分母差分 $y_{n+1} - y_n > 0$，同乘不等式不改方向。</td></tr>
              <tr><td>2. $\lim_{n\to\infty} y_n = \infty$</td><td>保证前 $N$ 项余量 $\frac{x_N - (l \pm \varepsilon/3)y_N}{y_{n+1}} \to 0$ 被稀释殆尽。</td></tr>
              <tr><td>3. 差分之比极限 $l \in \mathbb{R}$ 存在</td><td>定理仅单向成立：差分比振荡发散时不能反推原比值发散。</td></tr>
            </tbody>
          </table>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 16 (Notes p. 23, $\varepsilon/3$ Telescoping Proof):</strong></p>
          <ol>
            <li><strong>Trap the difference quotient:</strong> Fix $\varepsilon > 0$. Since $\frac{x_{n+1}-x_n}{y_{n+1}-y_n} \to l$ and $y_n \to \infty$, there exists $N \in \mathbb{N}$ such that for every $k \ge N$, $y_k > 0$ and
            $$l - \frac{\varepsilon}{3} < \frac{x_{k+1} - x_k}{y_{k+1} - y_k} < l + \frac{\varepsilon}{3}.$$</li>
            <li><strong>Multiply by $y_{k+1} - y_k > 0$ and telescope:</strong> Because $(y_n)$ is strictly increasing, $y_{k+1} - y_k > 0$, so
            $$\left(l - \frac{\varepsilon}{3}\right)(y_{k+1} - y_k) < x_{k+1} - x_k < \left(l + \frac{\varepsilon}{3}\right)(y_{k+1} - y_k) \qquad (\forall k \ge N).$$
            Summing over $k = N, N+1, \dots, n$ (for any $n \ge N$) telescopes both sides to
            $$\left(l - \frac{\varepsilon}{3}\right)(y_{n+1} - y_N) < x_{n+1} - x_N < \left(l + \frac{\varepsilon}{3}\right)(y_{n+1} - y_N).$$</li>
            <li><strong>Divide by $y_{n+1} > 0$:</strong> Rearranging for $x_{n+1}$ and dividing by $y_{n+1} > 0$ gives, for all $n \ge N$,
            $$\left(l - \frac{\varepsilon}{3}\right) + \frac{x_N - (l - \varepsilon/3)y_N}{y_{n+1}} < \frac{x_{n+1}}{y_{n+1}} < \left(l + \frac{\varepsilon}{3}\right) + \frac{x_N - (l + \varepsilon/3)y_N}{y_{n+1}}.$$</li>
            <li><strong>Dilute the fixed-$N$ error using $y_{n+1} \to \infty$:</strong> With $N$ fixed, both fractions $\frac{x_N - (l \pm \varepsilon/3)y_N}{y_{n+1}}$ tend to $0$ as $n \to \infty$. Hence there exist $N_1, N_2 \ge N$ such that the right-hand side is $< l + \varepsilon$ for all $n \ge N_1$ and the left-hand side is $> l - \varepsilon$ for all $n \ge N_2$. Setting $M := \max\{N_1, N_2\} + 1$, every index $m \ge M$ (writing $m = n + 1$) satisfies $\left|\frac{x_m}{y_m} - l\right| < \varepsilon$. Thus $\frac{x_m}{y_m} \to l$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 16 完整证明（讲义 p. 23，$\varepsilon/3$ 裂项放缩法）：</strong></p>
          <ol>
            <li><strong>锁定差分比的 $\varepsilon/3$ 邻域：</strong>任取 $\varepsilon > 0$。由 $\frac{x_{n+1}-x_n}{y_{n+1}-y_n} \to l$ 与 $y_n \to \infty$，存在 $N \in \mathbb{N}$ 使一切 $k \ge N$ 满足 $y_k > 0$ 且
            $$l - \frac{\varepsilon}{3} < \frac{x_{k+1} - x_k}{y_{k+1} - y_k} < l + \frac{\varepsilon}{3}.$$</li>
            <li><strong>同乘正差分 $y_{k+1} - y_k > 0$ 并裂项求和：</strong>利用 $(y_n)$ 严格递增，得
            $$\left(l - \frac{\varepsilon}{3}\right)(y_{k+1} - y_k) < x_{k+1} - x_k < \left(l + \frac{\varepsilon}{3}\right)(y_{k+1} - y_k) \qquad (\forall k \ge N).$$
            对任意 $n \ge N$，将上式就 $k = N, N+1, \dots, n$ 逐项相加消去中间项，得
            $$\left(l - \frac{\varepsilon}{3}\right)(y_{n+1} - y_N) < x_{n+1} - x_N < \left(l + \frac{\varepsilon}{3}\right)(y_{n+1} - y_N).$$</li>
            <li><strong>移项并同除以正数 $y_{n+1}$：</strong>对一切 $n \ge N$ 有
            $$\left(l - \frac{\varepsilon}{3}\right) + \frac{x_N - (l - \varepsilon/3)y_N}{y_{n+1}} < \frac{x_{n+1}}{y_{n+1}} < \left(l + \frac{\varepsilon}{3}\right) + \frac{x_N - (l + \varepsilon/3)y_N}{y_{n+1}}.$$</li>
            <li><strong>由 $y_{n+1} \to \infty$ 消去首项偏差：</strong>固定 $N$ 后，分子 $x_N - (l \pm \varepsilon/3)y_N$ 为常数，故两分式在 $n \to \infty$ 时均趋于 $0$。于是存在 $N_1, N_2 \ge N$，使 $n \ge N_1$ 时右端 $< l + \varepsilon$、$n \ge N_2$ 时左端 $> l - \varepsilon$。令 $M := \max\{N_1, N_2\} + 1$，则对一切 $m \ge M$（记 $m = n + 1$）均有 $\left|\frac{x_m}{y_m} - l\right| < \varepsilon$，即 $\frac{x_m}{y_m} \to l$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Two Essential Counterexamples &amp; Exam Warning:</strong></p>
          <ul>
            <li><strong>Converse fails:</strong> Take $x_n = (-1)^n$ and $y_n = n$. Then $\frac{x_n}{y_n} \to 0$, yet $\frac{x_{n+1}-x_n}{y_{n+1}-y_n} = 2(-1)^{n+1}$ diverges! Never deduce divergence of $x_n/y_n$ from non-convergence of the difference ratio.</li>
            <li><strong>Bounded denominator fails:</strong> Take $x_n = 2 - \frac{1}{n}$ and $y_n = 1 - \frac{1}{n}$. Here $(y_n)$ is strictly increasing, but $y_n \to 1 \neq \infty$; $\frac{x_{n+1}-x_n}{y_{n+1}-y_n} \equiv 1$, whereas $\lim \frac{x_n}{y_n} = 2 \neq 1$.</li>
            <li><strong>Examiner feedback (2023–24 Q2c &amp; 2025–26 Q1e):</strong> Forgetting Stolz's theorem was the main reason students stalled on $\frac{1}{\ln n}\sum_{k=1}^n \frac{1}{k}$ and $\frac{1}{\sqrt{n}}\sum_{k=1}^n \frac{1}{\sqrt{k}}$.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>两大必知反例与考官提醒：</strong></p>
          <ul>
            <li><strong>逆命题不成立：</strong>取 $x_n = (-1)^n$、$y_n = n$，则 $\frac{x_n}{y_n} \to 0$，但差分比 $\frac{x_{n+1}-x_n}{y_{n+1}-y_n} = 2(-1)^{n+1}$ 振荡发散。绝不能因差分比无极限就断定原比值发散。</li>
            <li><strong>分母不趋于无穷则结论失效：</strong>取 $x_n = 2 - \frac{1}{n}$、$y_n = 1 - \frac{1}{n}$，尽管 $(y_n)$ 严格递增，却收敛于 $1$ 而非 $\infty$：差分比恒为 $1$，而 $\lim \frac{x_n}{y_n} = 2 \neq 1$。</li>
            <li><strong>考官反馈（2023–24 Q2c 与 2025–26 Q1e）：</strong>在 $\frac{1}{\ln n}\sum_{k=1}^n \frac{1}{k}$ 与 $\frac{1}{\sqrt{n}}\sum_{k=1}^n \frac{1}{\sqrt{k}}$ 中，忘记或未识别 Stolz 定理是主要失分原因。</li>
          </ul>`
        },
        {
          type: "example",
          labelEn: "Example 28 & Exam Applications: Logarithmic Growth $(\\ln n)^\\alpha/n \\to 0$ and Sum-Over-Scaling Limits (p. 23)",
          labelZh: "例 28 与真题应用：$(\\ln n)^\\alpha/n \\to 0$ 及求和比值型极限（p. 23）",
          contentEn: String.raw`<p><strong>Example 28 (Notes p. 23):</strong> For every real number $\alpha > 0$,</p>
          $$\lim_{n\to\infty} \frac{(\ln n)^\alpha}{n} = 0.$$
          <p><strong>Two Signature Past-Exam Stolz Calculations:</strong></p>
          <ul>
            <li><strong>2023–24 Q2(c) [4 marks] — Harmonic Sum vs. $\ln n$:</strong> With $x_n = \sum_{k=1}^n \frac{1}{k}$ and $y_n = \ln n$ ($n \ge 2$, strictly increasing to $\infty$),
            $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\frac{1}{n+1}}{\ln(n+1) - \ln n} = \frac{1}{(n+1)\ln(1 + 1/n)}.$$
            By Lemma 4, $\frac{1}{n+1} < \ln(1 + \frac{1}{n}) < \frac{1}{n}$, so $1 < (n+1)\ln(1 + \frac{1}{n}) < \frac{n+1}{n}$, giving $\frac{n}{n+1} < \frac{x_{n+1}-x_n}{y_{n+1}-y_n} < 1$. By the Sandwich Theorem and Stolz's theorem, $\lim_{n\to\infty}\frac{1}{\ln n}\sum_{k=1}^n \frac{1}{k} = 1$.</li>
            <li><strong>2025–26 Q1(e) [5 marks] — Inverse Square-Root Sum vs. $\sqrt{n}$:</strong> With $x_n = \sum_{k=1}^n \frac{1}{\sqrt{k}}$ and $y_n = \sqrt{n}$ (strictly increasing to $\infty$), rationalizing the denominator gives
            $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{1/\sqrt{n+1}}{\sqrt{n+1} - \sqrt{n}} = \frac{\sqrt{n+1} + \sqrt{n}}{\sqrt{n+1}} = 1 + \sqrt{\frac{n}{n+1}} \to 1 + 1 = 2.$$
            By Theorem 16, $\lim_{n\to\infty}\frac{1}{\sqrt{n}}\sum_{k=1}^n \frac{1}{\sqrt{k}} = 2$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>例 28（讲义 p. 23）：</strong>对任意实数 $\alpha > 0$，</p>
          $$\lim_{n\to\infty} \frac{(\ln n)^\alpha}{n} = 0.$$
          <p><strong>两道代表性 Stolz 期末真题：</strong></p>
          <ul>
            <li><strong>2023–24 Q2(c) [4 分] —— 调和部分和与 $\ln n$ 之比：</strong>取 $x_n = \sum_{k=1}^n \frac{1}{k}$、$y_n = \ln n$（$n \ge 2$，严格递增趋于 $\infty$），则
            $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\frac{1}{n+1}}{\ln(n+1) - \ln n} = \frac{1}{(n+1)\ln(1 + 1/n)}.$$
            由引理 4 知 $\frac{1}{n+1} < \ln(1 + \frac{1}{n}) < \frac{1}{n}$，于是 $\frac{n}{n+1} < \frac{x_{n+1}-x_n}{y_{n+1}-y_n} < 1$。由夹逼定理与 Stolz 定理得 $\lim_{n\to\infty}\frac{1}{\ln n}\sum_{k=1}^n \frac{1}{k} = 1$。</li>
            <li><strong>2025–26 Q1(e) [5 分] —— 平方根倒数和与 $\sqrt{n}$ 之比：</strong>取 $x_n = \sum_{k=1}^n \frac{1}{\sqrt{k}}$、$y_n = \sqrt{n}$（严格递增趋于 $\infty$），分母共轭有理化得
            $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{1/\sqrt{n+1}}{\sqrt{n+1} - \sqrt{n}} = \frac{\sqrt{n+1} + \sqrt{n}}{\sqrt{n+1}} = 1 + \sqrt{\frac{n}{n+1}} \to 2.$$
            由定理 16 立得 $\lim_{n\to\infty}\frac{1}{\sqrt{n}}\sum_{k=1}^n \frac{1}{\sqrt{k}} = 2$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Example 28 (Notes p. 23 — Sandwich Reduction + Induction via Stolz &amp; Lemma 4):</strong></p>
          <ol>
            <li><strong>Reduction to integer exponent $\alpha = k \in \mathbb{N}$:</strong> Choose a positive integer $k > \alpha$. Since $\ln n > 1$ for all $n \ge 3$, we have $0 \le \frac{(\ln n)^\alpha}{n} \le \frac{(\ln n)^k}{n}$ for $n \ge 3$. By the Sandwich Theorem, it suffices to prove $\lim_{n\to\infty}\frac{(\ln n)^k}{n} = 0$ for every $k \in \mathbb{N}$.</li>
            <li><strong>Difference estimate for arbitrary $k \in \mathbb{N}$:</strong> Set $x_n = (\ln n)^k$ and $y_n = n$ (strictly increasing to $\infty$). Factoring $A^k - B^k = (A - B)\sum_{j=0}^{k-1} A^{k-1-j}B^j$ and using $\ln(n+1) > \ln n \ge 0$ together with Lemma 4 ($\ln(1 + 1/n) < 1/n$) gives
            $$0 \le (\ln(n+1))^k - (\ln n)^k = \ln\!\left(1 + \frac{1}{n}\right)\sum_{j=0}^{k-1} (\ln(n+1))^{k-1-j}(\ln n)^j \le \frac{k}{n}\big(\ln(n+1)\big)^{k-1}.$$
            Rewriting $\ln(n+1) = \ln(1 + 1/n) + \ln n < \frac{1}{n} + \ln n$ and expanding by the Binomial Theorem yields
            $$0 \le (\ln(n+1))^k - (\ln n)^k \le \frac{k}{n}\left(\frac{1}{n} + \ln n\right)^{k-1} = k \sum_{i=0}^{k-1} \binom{k-1}{i}\frac{1}{n^i}\cdot\frac{(\ln n)^{k-1-i}}{n}.$$</li>
            <li><strong>Induction on $k \in \mathbb{N}$:</strong>
              <ul>
                <li><em>Base case $k = 1$:</em> The bound simplifies to $0 \le \ln(n+1) - \ln n \le \frac{1}{n} \to 0$. By the Sandwich Theorem and Stolz's theorem (Theorem 16), $\frac{\ln n}{n} \to 0$.</li>
                <li><em>Inductive step:</em> Suppose $\frac{(\ln n)^j}{n} \to 0$ for $j = 1, \dots, k$ (noting also $\frac{1}{n} \to 0$ for $j = 0$). Applying the inequality with $k+1$ in place of $k$, every term $\frac{1}{n^i}\cdot\frac{(\ln n)^{k-i}}{n}$ ($0 \le i \le k$) tends to $0$ as $n \to \infty$. Thus $(\ln(n+1))^{k+1} - (\ln n)^{k+1} \to 0$, and Theorem 16 gives $\frac{(\ln n)^{k+1}}{n} \to 0$. By induction, the result holds for all $k \in \mathbb{N}$. $\square$</li>
              </ul>
            </li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 28 完整证明（讲义 p. 23，夹逼归约 + Stolz 与引理 4 归纳法）：</strong></p>
          <ol>
            <li><strong>归约到正整数幂 $\alpha = k \in \mathbb{N}$：</strong>取正整数 $k > \alpha$。对一切 $n \ge 3$ 有 $\ln n > 1$，故 $0 \le \frac{(\ln n)^\alpha}{n} \le \frac{(\ln n)^k}{n}$。由夹逼定理，只需对一切 $k \in \mathbb{N}$ 证明 $\frac{(\ln n)^k}{n} \to 0$。</li>
            <li><strong>对一般 $k \in \mathbb{N}$ 估计前向差分：</strong>取 $x_n = (\ln n)^k$、$y_n = n$（严格递增至 $\infty$）。由因式分解 $A^k - B^k = (A - B)\sum_{j=0}^{k-1} A^{k-1-j}B^j$、$\ln(n+1) > \ln n \ge 0$ 及引理 4（$\ln(1 + 1/n) < 1/n$），得
            $$0 \le (\ln(n+1))^k - (\ln n)^k = \ln\!\left(1 + \frac{1}{n}\right)\sum_{j=0}^{k-1}(\ln(n+1))^{k-1-j}(\ln n)^j \le \frac{k}{n}\big(\ln(n+1)\big)^{k-1}.$$
            再将 $\ln(n+1) = \ln(1 + 1/n) + \ln n < \frac{1}{n} + \ln n$ 代入并作二项式展开：
            $$0 \le (\ln(n+1))^k - (\ln n)^k \le \frac{k}{n}\left(\frac{1}{n} + \ln n\right)^{k-1} = k\sum_{i=0}^{k-1}\binom{k-1}{i}\frac{1}{n^i}\cdot\frac{(\ln n)^{k-1-i}}{n}.$$</li>
            <li><strong>对 $k \in \mathbb{N}$ 施数学归纳法：</strong>
              <ul>
                <li><em>奠基 $k = 1$：</em>上式退化为 $0 \le \ln(n+1) - \ln n \le \frac{1}{n} \to 0$，由夹逼定理与 Stolz 定理（定理 16）即得 $\frac{\ln n}{n} \to 0$。</li>
                <li><em>归纳步：</em>假设对 $j = 1, \dots, k$ 均有 $\frac{(\ln n)^j}{n} \to 0$（且 $j = 0$ 时 $\frac{1}{n} \to 0$）。在差分上界中以 $k+1$ 替代 $k$，右端有限和的每一项 $\frac{1}{n^i}\cdot\frac{(\ln n)^{k-i}}{n}$ 均趋于 $0$，故 $(\ln(n+1))^{k+1} - (\ln n)^{k+1} \to 0$，再由定理 16 推出 $\frac{(\ln n)^{k+1}}{n} \to 0$。由归纳法证毕。 $\square$</li>
              </ul>
            </li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why Example 28 matters across the course:</strong> It proves that any positive power of $\ln n$ grows slower than $n$ (and rewriting $\frac{(\ln n)^\alpha}{n^\beta} = \left(\frac{(\ln n)^{\alpha/\beta}}{n}\right)^\beta$ shows $(\ln n)^\alpha / n^\beta \to 0$ for all $\alpha, \beta > 0$), which becomes vital in Chapter 5 comparison tests. Note also the 2025–26 Q1(e) examiner comment: both Stolz's theorem and the integral comparison bound are accepted for $\frac{1}{\sqrt{n}}\sum_{k=1}^n \frac{1}{\sqrt{k}}$, but Stolz avoids invoking Riemann integration.</p>`,
          noteZh: String.raw`<p><strong>例 28 的跨章价值与方法对比：</strong>它表明对数的任意正次幂都慢于 $n$（将 $\frac{(\ln n)^\alpha}{n^\beta}$ 改写为 $\left(\frac{(\ln n)^{\alpha/\beta}}{n}\right)^\beta$ 即知对任意 $\alpha, \beta > 0$ 均趋于 $0$），在第 5 章级数比较判别法中频繁使用。另据 2025–26 Q1(e) 考官反馈，求 $\frac{1}{\sqrt{n}}\sum_{k=1}^n \frac{1}{\sqrt{k}}$ 时用 Stolz 定理或积分放缩均予认可，但 Stolz 定理完全自足于本课数列工具，书写更快捷严谨。</p>`
        }
      ]
    },

    /* ========================================================================
     * Section 2.9 — Subsequences & Bolzano–Weierstrass (Notes 2.9–2.10, pp. 24–25)
     * ====================================================================== */
    {
      id: "2.9",
      titleEn: "2.9–2.10 Subsequences & the Bolzano–Weierstrass Theorem",
      titleZh: "2.9–2.10 子列与波尔查诺–魏尔斯特拉斯定理",
      intuition: {
        en: String.raw`<p>Imagine filming a runner pacing back and forth along a finite 100-meter track and taking infinitely many snapshots at strictly increasing timestamps. Even if the runner never settles at one single spot, because the track has finite length, infinitely many snapshots must pile up arbitrarily close to at least one location—you can always select a sparser reel of frames that zooms straight into a single point.</p>
        <p>Selecting an infinite subset of terms in their original order creates a <strong>subsequence</strong> (Section 2.9). Subsequences serve two opposite roles in real analysis: finding two subsequences with <em>different</em> limits immediately proves divergence (Theorem 17), while the <strong>Bolzano–Weierstrass Theorem</strong> (Theorem 19) guarantees that any bounded sequence hides at least one convergent subsequence—the engine behind the Cauchy criterion.</p>`,
        zh: String.raw`<p>设想一名跑者在有限长的 100 米跑道上来回奔跑，你在严格递增的时刻拍下无穷张照片。即便他始终不肯停在某一点，由于跑道长度有限，无穷多张照片必然在至少某一个位置附近无限密集堆积——你总能按原有先后顺序抽出一串越来越聚焦于该点的帧画面。</p>
        <p>按严格递增下标从原数列中抽取无穷项就得到<strong>子列（subsequence，第 2.9 节）</strong>。它在分析学中承担一破一立两大核心任务：找到两条极限不同的子列可瞬间证伪收敛（定理 17）；而<strong>波尔查诺–魏尔斯特拉斯定理（定理 19）</strong>则断言任何有界数列内部必藏有一条收敛子列，这是证明柯西收敛准则的决定性支柱。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Definition 19, Theorem 17 & Examples 29–31: Subsequences & Two-Subsequence Divergence Criterion (p. 24)",
          labelZh: "定义 19、定理 17 与例 29–31：子列定义、极限遗传性与双子列判散准则（p. 24）",
          contentEn: String.raw`<p><strong>Definition 19 (Subsequence, p. 24):</strong> Given a sequence $\{x_n\}$, a <strong>subsequence</strong> is a sequence $\{x_{n_i}\}_{i=1}^\infty$ where $\{n_i\}_{i=1}^\infty$ is a <em>strictly increasing</em> sequence of positive integers ($1 \le n_1 < n_2 < n_3 < \cdots$). By induction, $n_k \ge k$ for every $k \in \mathbb{N}$.</p>
          <ul>
            <li><strong>Example 29 (p. 24):</strong> For $x_n = (-1)^n$, taking $n_i = 2i$ yields the constant subsequence $x_{2i} = 1$.</li>
            <li><strong>Example 30 (p. 24):</strong> For $x_n = 0$ (odd $n$) and $x_n = n$ (even $n$), taking $n_k = 2k - 1$ yields $x_{2k-1} = 0$, even though $\{x_n\}$ is unbounded!</li>
          </ul>
          <p><strong>Theorem 17 (Limit Inheritance &amp; Divergence Test, p. 24):</strong></p>
          <ul>
            <li>If $\{x_n\}$ converges to $l \in \mathbb{R}$, then <strong>every</strong> subsequence $\{x_{n_k}\}$ converges to $l$. (Likewise, if $x_n \to \infty$ or $-\infty$, every subsequence diverges to $\infty$ or $-\infty$ respectively.)</li>
            <li><strong>Two-Subsequence Divergence Criterion (Contrapositive):</strong> If $\{x_n\}$ possesses two subsequences converging to <em>distinct</em> limits (or one diverging to $\pm\infty$), then $\{x_n\}$ does not converge.</li>
            <li><strong>Example 31 (p. 24):</strong> For $a_n = (-1)^n$, $a_{2n} = 1 \to 1$ while $a_{2n-1} = -1 \to -1$. Since $1 \neq -1$, $\{a_n\}$ diverges. <em>(PDF Erratum Note: printed Notes p. 24 accidentally prints $a_{2n} \to -1$ on the second line; the odd subsequence is $a_{2n-1} \to -1$.)</em></li>
          </ul>`,
          contentZh: String.raw`<p><strong>定义 19（子列，p. 24）：</strong>设 $\{x_n\}$ 为一数列，若 $\{n_i\}_{i=1}^\infty$ 是<em>严格递增</em>的正整数列（$1 \le n_1 < n_2 < n_3 < \cdots$），则称 $\{x_{n_i}\}_{i=1}^\infty$ 为 $\{x_n\}$ 的一个<strong>子列（subsequence）</strong>。由归纳法立知对一切 $k \in \mathbb{N}$ 有 $n_k \ge k$。</p>
          <ul>
            <li><strong>例 29（p. 24）：</strong>对 $x_n = (-1)^n$，取 $n_i = 2i$ 得常值子列 $x_{2i} = 1$。</li>
            <li><strong>例 30（p. 24）：</strong>设 $x_n = 0$（$n$ 奇）且 $x_n = n$（$n$ 偶），虽然原数列无界发散，但取 $n_k = 2k - 1$ 仍得收敛子列 $x_{2k-1} = 0$。</li>
          </ul>
          <p><strong>定理 17（极限遗传性与双子列判散准则，p. 24）：</strong></p>
          <ul>
            <li>若 $\{x_n\}$ 收敛于 $l \in \mathbb{R}$，则其<strong>任意</strong>子列 $\{x_{n_k}\}$ 均收敛于 $l$。（同理，若 $x_n \to \infty$ 或 $-\infty$，则任意子列也相应发散至 $\infty$ 或 $-\infty$。）</li>
            <li><strong>双子列判散准则（逆否命题）：</strong>若能找出两条收敛到<strong>不同</strong>极限的子列（或一条发散到 $\pm\infty$ 的子列），则原数列发散。</li>
            <li><strong>例 31（p. 24）：</strong>对 $a_n = (-1)^n$，偶子列 $a_{2n} = 1 \to 1$，奇子列 $a_{2n-1} = -1 \to -1$，因 $1 \neq -1$ 故原数列不收敛。<em>（讲义勘误说明：原 PDF 第 24 页第二行误印为 $a_{2n} \to -1$，正确下标为奇子列 $a_{2n-1} \to -1$。）</em></li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 17 (Notes p. 24):</strong></p>
          <ol>
            <li><strong>Key index bound ($n_k \ge k$):</strong> We check by induction that $n_k \ge k$ for all $k \in \mathbb{N}$. Base case: $n_1 \in \mathbb{N} \implies n_1 \ge 1$. Inductive step: if $n_k \ge k$, strict monotonicity gives $n_{k+1} > n_k \ge k$, and since both are integers, $n_{k+1} \ge k + 1$.</li>
            <li><strong>Finite limit case ($x_n \to l \in \mathbb{R}$):</strong> Fix $\varepsilon > 0$. Since $x_n \to l$, there exists $N \in \mathbb{N}$ such that $|x_n - l| < \varepsilon$ for all $n \ge N$. For any $k \ge N$, Step 1 gives $n_k \ge k \ge N$, so $|x_{n_k} - l| < \varepsilon$. Thus $x_{n_k} \to l$.</li>
            <li><strong>Divergence-to-$\infty$ extension:</strong> If $x_n \to \infty$, fix any $M > 0$; there exists $N \in \mathbb{N}$ such that $x_n > M$ for all $n \ge N$. Then $k \ge N \implies n_k \ge k \ge N \implies x_{n_k} > M$, so $x_{n_k} \to \infty$ (the $-\infty$ case is identical with $x_n < M$). $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 17 完整证明（讲义 p. 24）：</strong></p>
          <ol>
            <li><strong>先证下标估计 $n_k \ge k$：</strong>用数学归纳法。$k = 1$ 时 $n_1 \in \mathbb{N}$ 故 $n_1 \ge 1$；若 $n_k \ge k$，因 $n_{k+1} > n_k \ge k$ 且皆为整数，故 $n_{k+1} \ge k + 1$。</li>
            <li><strong>有限极限情形（$x_n \to l \in \mathbb{R}$）：</strong>任取 $\varepsilon > 0$，由 $x_n \to l$ 存在 $N \in \mathbb{N}$ 使一切 $n \ge N$ 满足 $|x_n - l| < \varepsilon$。于是对一切 $k \ge N$，由第一步有 $n_k \ge k \ge N$，立得 $|x_{n_k} - l| < \varepsilon$，故 $x_{n_k} \to l$。</li>
            <li><strong>发散至 $\pm\infty$ 推广：</strong>若 $x_n \to \infty$，任取 $M > 0$，存在 $N \in \mathbb{N}$ 使 $n \ge N \implies x_n > M$；于是 $k \ge N \implies n_k \ge k \ge N \implies x_{n_k} > M$，即 $x_{n_k} \to \infty$（$-\infty$ 情形完全对称）。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Three Pitfalls to Guard Against:</strong></p>
          <ul>
            <li><strong>Order &amp; repetition:</strong> $\{x_1, x_1, x_1, \dots\}$ and $\{x_2, x_1, x_4, x_3, \dots\}$ are <em>not</em> subsequences because their index sequences are not strictly increasing.</li>
            <li><strong>One convergent subsequence proves nothing about convergence:</strong> Example 30 has $x_{2k-1} \to 0$ while $\{x_n\}$ is unbounded. (In 2023–24 Q1d, $\sin(n\pi/2)$ diverges by choosing $n_k = 4k+1 \implies 1$ and $m_k = 4k+3 \implies -1$.)</li>
            <li><strong>Do NOT transfer this criterion to sub-series (2025–26 Q2b feedback):</strong> Two sub-series having different sums does <em>not</em> imply a series diverges (counterexample: $a_n = (1/2)^n$ converges to $1$, yet its odd and even sub-series sum to $2/3 \neq 1/3$).</li>
          </ul>`,
          noteZh: String.raw`<p><strong>三大避坑提醒：</strong></p>
          <ul>
            <li><strong>下标必须严格递增：</strong>重复抽同一项 $\{x_1, x_1, \dots\}$ 或打乱顺序 $\{x_2, x_1, x_4, x_3, \dots\}$ 都<strong>不是</strong>子列。</li>
            <li><strong>仅有一条收敛子列不能推出原数列收敛：</strong>例 30 中奇子列趋于 $0$ 但原数列无界。（2023–24 Q1d 证 $\sin(n\pi/2)$ 发散时，取 $a_{4k+1} = 1 \to 1$ 与 $a_{4k+3} = -1 \to -1$ 即可满分。）</li>
            <li><strong>严禁误迁移到子级数（2025–26 Q2b 考官反馈）：</strong>两条子级数的和不等<strong>不能</strong>说明原级数发散（反例：$a_n = (1/2)^n$ 级数收敛于 $1$，但其奇、偶子级数之和分别为 $2/3$ 与 $1/3$）。</li>
          </ul>`
        },
        {
          type: "theorem",
          labelEn: "Theorems 18–19: Peak-Index Monotone Subsequence & Bolzano–Weierstrass Theorem (pp. 24–25)",
          labelZh: "定理 18–19：峰值点单调子列定理与波尔查诺–魏尔斯特拉斯定理（pp. 24–25）",
          contentEn: String.raw`<p><strong>Theorem 18 (Monotone Subsequence Theorem, p. 24):</strong> <em>Every</em> sequence of real numbers (bounded or unbounded!) has a monotone subsequence.</p>
          <p><strong>Theorem 19 (Bolzano–Weierstrass Theorem, p. 25):</strong> Every <strong>bounded</strong> sequence of real numbers has a convergent subsequence.</p>
          <p><strong>The Peak-Index Picture:</strong> Call an index $n \in \mathbb{N}$ a <strong>peak</strong> (sea-view point looking right) if $a_m \le a_n$ for every $m > n$, and define $S := \{n \in \mathbb{N} : a_m \le a_n \text{ for all } m > n\}$. Either there are infinitely many peaks (forming a non-increasing subsequence), or only finitely many peaks exist—meaning past the last peak, every point has a strictly taller point further down the line (forming a strictly increasing subsequence)!</p>`,
          contentZh: String.raw`<p><strong>定理 18（单调子列存在定理，p. 24）：</strong><strong>任意</strong>实数列（无论是否有界！）都必存在一个单调子列。</p>
          <p><strong>定理 19（波尔查诺–魏尔斯特拉斯定理，Bolzano–Weierstrass Theorem，p. 25）：</strong>任意<strong>有界</strong>实数列必存在一个收敛子列。</p>
          <p><strong>“观海峰值点”几何直觉：</strong>若指标 $n \in \mathbb{N}$ 满足对一切 $m > n$ 均有 $a_m \le a_n$（站在第 $n$ 项向右望去，后面没有更高的山峰挡住视线），称 $n$ 为一个<strong>峰值点（peak）</strong>，记 $S := \{n \in \mathbb{N} : \forall m > n,\ a_m \le a_n\}$。若峰值点有无穷多个，它们依次排列就构成非增子列；若峰值点仅有有限个，越过最后一个峰值点后，每一项右侧必有严格更高的项，顺藤摸瓜就摘出一条严格递增子列！</p>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 18 (Notes p. 24):</strong></p>
          <ol>
            <li><strong>Define the peak set:</strong> Let $S := \{n \in \mathbb{N} : a_m \le a_n \text{ for all } m > n\}$. Since $S \subseteq \mathbb{N}$, either $S$ is finite (possibly empty) or $S$ is infinite.</li>
            <li><strong>Case 1 ($S$ is empty or finite):</strong> Choose $n_1 \in \mathbb{N}$ strictly greater than every element of $S$ (if $S = \emptyset$, take $n_1 = 1$; otherwise $n_1 := \max S + 1$). Since $n_1 \notin S$, by the negation of the defining property of $S$, there exists $n_2 > n_1$ such that $a_{n_2} > a_{n_1}$. Because $n_2 > n_1$ is also larger than every element of $S$, we have $n_2 \notin S$, so there exists $n_3 > n_2$ with $a_{n_3} > a_{n_2}$. Inductively we obtain $n_1 < n_2 < n_3 < \cdots$ with $a_{n_1} < a_{n_2} < a_{n_3} < \cdots$, a strictly increasing subsequence.</li>
            <li><strong>Case 2 ($S$ is infinite):</strong> List the elements of $S$ in strictly increasing order as $n_1 < n_2 < n_3 < \cdots$. For every $k \in \mathbb{N}$, because $n_k \in S$ and $n_{k+1} > n_k$, the definition of $S$ directly yields $a_{n_{k+1}} \le a_{n_k}$. Hence $\{a_{n_k}\}$ is a non-increasing subsequence. $\square$</li>
          </ol>
          <p><strong>Proof of Theorem 19 (Notes p. 25):</strong></p>
          <ol>
            <li>By Theorem 18, the given sequence $\{a_n\}$ has a monotone subsequence $\{a_{n_k}\}$.</li>
            <li>Because $\{a_n\}$ is bounded, there exists $M > 0$ with $|a_n| \le M$ for all $n \in \mathbb{N}$, so $|a_{n_k}| \le M$ for all $k \in \mathbb{N}$; thus $\{a_{n_k}\}$ is both monotone and bounded.</li>
            <li>By the Monotone Convergence Theorem (Theorem 14), $\{a_{n_k}\}$ converges. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 18 完整证明（讲义 p. 24）：</strong></p>
          <ol>
            <li><strong>构造峰值指标集：</strong>令 $S := \{n \in \mathbb{N} : \text{对一切 } m > n \text{ 有 } a_m \le a_n\}$。集合 $S$ 非有限即无限，分两种情形讨论。</li>
            <li><strong>情形 1（$S$ 为空集或有限集）：</strong>取自然数 $n_1$ 大于 $S$ 中的所有元素（若 $S = \emptyset$ 取 $n_1 = 1$，否则取 $n_1 := \max S + 1$）。因 $n_1 \notin S$，按 $S$ 定义的否定必存在 $n_2 > n_1$ 满足 $a_{n_2} > a_{n_1}$。又因 $n_2 > n_1$ 同样大于 $S$ 的一切元素，故 $n_2 \notin S$，从而存在 $n_3 > n_2$ 满足 $a_{n_3} > a_{n_2}$。归纳递推即得严格递增子列 $\{a_{n_k}\}$。</li>
            <li><strong>情形 2（$S$ 为无限集）：</strong>将 $S$ 中全部元素按严格递增次序排成 $n_1 < n_2 < n_3 < \cdots$。对任意 $k \in \mathbb{N}$，因 $n_k \in S$ 且 $n_{k+1} > n_k$，直接由 $S$ 的定义得 $a_{n_{k+1}} \le a_{n_k}$，故 $\{a_{n_k}\}$ 是非增子列。 $\square$</li>
          </ol>
          <p><strong>定理 19 证明（讲义 p. 25）：</strong></p>
          <ol>
            <li>由定理 18，任一实数列 $\{a_n\}$ 均存在单调子列 $\{a_{n_k}\}$。</li>
            <li>由于 $\{a_n\}$ 有界，其子列 $\{a_{n_k}\}$ 依然有界。</li>
            <li>由单调收敛定理（定理 14），有界单调子列 $\{a_{n_k}\}$ 必收敛。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>What Boundedness Rules Out &amp; What Bolzano–Weierstrass Does NOT Promise:</strong> Dropping boundedness breaks Theorem 19 immediately—$a_n = n$ and $a_n = (-1)^n n$ have <em>no</em> convergent subsequence at all (though they still have monotone subsequences by Theorem 18). Moreover, Theorem 19 is a pure existence theorem: it guarantees <em>at least one</em> convergent subsequence, neither claiming the whole sequence converges nor claiming the subsequential limit is unique (e.g., $(-1)^n$ has two distinct subsequential limits $\pm 1$).</p>`,
          noteZh: String.raw`<p><strong>有界性排除了什么？定理 19 未承诺什么？</strong>去掉有界性后定理 19 立刻失效——例如 $a_n = n$ 与 $a_n = (-1)^n n$ 没有任何收敛子列（但依定理 18 仍存在单调子列）。此外，波尔查诺–魏尔斯特拉斯定理只保证收敛子列<strong>存在</strong>，既不意味着原数列本身收敛，也不保证子列极限唯一（如 $(-1)^n$ 同时拥有 $1$ 和 $-1$ 两个子列极限）。</p>`
        }
      ]
    },

    /* ========================================================================
     * Section 2.11 — Bolzano–Cauchy Convergence Criterion (p. 25)
     * ====================================================================== */
    {
      id: "2.11",
      titleEn: "2.11 The Bolzano–Cauchy Convergence Criterion",
      titleZh: "2.11 波尔查诺–柯西收敛准则（柯西列）",
      intuition: {
        en: String.raw`<p>Suppose you are summing $a_n = \sum_{i=1}^n \frac{\sin i}{2^i}$ (2024–25 Q1e). Because $\sin i$ changes sign irregularly, $\{a_n\}$ is <em>not</em> monotone, so MCT fails; and nobody knows a closed-form elementary formula for the limit $A$, so Definition 13 fails too! How can we ever prove $\{a_n\}$ converges?</p>
        <p>Instead of measuring how close $x_n$ gets to an unknown target $A$, the <strong>Bolzano–Cauchy criterion</strong> measures how close the terms $x_n$ and $x_m$ get <em>to each other</em>. If for every tolerance $\varepsilon > 0$, all terms beyond some index $N$ cluster inside an interval of width $< \varepsilon$, then in the complete real line $\mathbb{R}$ there are no "missing holes" for them to aim at—they must converge to a real limit.</p>`,
        zh: String.raw`<p>考察 2024–25 Q1(e) 的数列 $a_n = \sum_{i=1}^n \frac{\sin i}{2^i}$：由于 $\sin i$ 正负无规律交替，$\{a_n\}$ <strong>并不单调</strong>，单调收敛定理无从下手；同时它的极限值 $A$ 没有初等闭式表达式，定义 13 也无法直接套用。这时该如何证明它收敛？</p>
        <p><strong>柯西收敛准则（波尔查诺–柯西准则）</strong>把目光从“$x_n$ 距离未知极限 $A$ 有多近”转向“<strong>数列尾部的任意两项 $x_n$ 与 $x_m$ 彼此有多近</strong>”。只要对任意精度 $\varepsilon > 0$，下标充分大后的所有项都挤在宽度小于 $\varepsilon$ 的小区间内，完备的实数轴 $\mathbb{R}$ 上没有“空洞”，这列数就必然收敛于某个实数。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 20: Bolzano–Cauchy Convergence Criterion (Cauchy Sequences) (p. 25)",
          labelZh: "定理 20：波尔查诺–柯西收敛准则（柯西列 / 基本列）（p. 25）",
          contentEn: String.raw`<p><strong>Theorem 20 (Bolzano–Cauchy Criterion, p. 25):</strong> A sequence $\{x_n\}$ of real numbers is convergent <strong>if and only if</strong> for each $\varepsilon > 0$, there exists a natural number $N \in \mathbb{N}$ such that</p>
          $$|x_n - x_m| < \varepsilon \qquad \text{for all } n \ge N \text{ and } m \ge N.$$
          <p><strong>Terminology:</strong> A sequence satisfying the condition above is called a <strong>fundamental (or Cauchy) sequence</strong>. Notice the equivalent formulation: $\forall \varepsilon > 0,\,\exists N \in \mathbb{N}$ such that $|x_{n+p} - x_n| < \varepsilon$ for all $n \ge N$ and <em>all</em> $p \in \mathbb{N}$.</p>
          <p><strong>Signature Exam Application (2024–25 Q1e [3 marks]):</strong> For $a_n = \sum_{i=1}^n \frac{\sin i}{2^i}$ and any $m > n \ge N$,</p>
          $$|a_m - a_n| = \left|\sum_{i=n+1}^m \frac{\sin i}{2^i}\right| \le \sum_{i=n+1}^m \frac{1}{2^i} = \frac{1}{2^n} - \frac{1}{2^m} < \frac{1}{2^n} \le \frac{1}{2^N} < \varepsilon$$
          <p>whenever $N$ is chosen with $2^N > 1/\varepsilon$ (by the Archimedean property / $2^{-N} \to 0$). By symmetry in $m, n$, $|a_m - a_n| < \varepsilon$ for all $m, n \ge N$, so $\{a_n\}$ converges by Theorem 20.</p>`,
          contentZh: String.raw`<p><strong>定理 20（波尔查诺–柯西收敛准则，Bolzano–Cauchy Criterion，p. 25）：</strong>实数列 $\{x_n\}$ 收敛<strong>当且仅当</strong>对任意 $\varepsilon > 0$，存在自然数 $N \in \mathbb{N}$，使得对一切 $n \ge N$ 与 $m \ge N$，均有</p>
          $$|x_n - x_m| < \varepsilon.$$
          <p><strong>术语：</strong>满足上述条件的数列称为<strong>柯西列（Cauchy sequence / 基本列）</strong>。其等价表述为：$\forall \varepsilon > 0,\,\exists N \in \mathbb{N}$，使对一切 $n \ge N$ 与任意 $p \in \mathbb{N}$ 均有 $|x_{n+p} - x_n| < \varepsilon$。</p>
          <p><strong>经典真题样板（2024–25 Q1e [3 分]）：</strong>对 $a_n = \sum_{i=1}^n \frac{\sin i}{2^i}$ 与任意 $m > n \ge N$，由三角不等式与等比求和得</p>
          $$|a_m - a_n| = \left|\sum_{i=n+1}^m \frac{\sin i}{2^i}\right| \le \sum_{i=n+1}^m \frac{1}{2^i} = \frac{1}{2^n} - \frac{1}{2^m} < \frac{1}{2^n} \le \frac{1}{2^N} < \varepsilon,$$
          <p>只需取 $N \in \mathbb{N}$ 满足 $2^N > 1/\varepsilon$（由 $1/2^N \to 0$ 保证存在）。由 $m, n$ 对称性即对所有 $m, n \ge N$ 有 $|a_m - a_n| < \varepsilon$，依定理 20 知 $\{a_n\}$ 收敛。</p>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 20 (Notes p. 25):</strong></p>
          <ol>
            <li><strong>($\Rightarrow$) Convergent implies Cauchy:</strong> Assume $x_n \to A \in \mathbb{R}$. Given $\varepsilon > 0$, there exists $N \in \mathbb{N}$ such that $|x_n - A| < \frac{\varepsilon}{2}$ for all $n \ge N$. Then for every $n, m \ge N$, the triangle inequality gives
            $$|x_n - x_m| = |(x_n - A) + (A - x_m)| \le |x_n - A| + |x_m - A| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$</li>
            <li><strong>($\Leftarrow$) Step 1 — Every Cauchy sequence is bounded:</strong> Fix $\varepsilon = 1$ (or any $\varepsilon > 0$). By the Cauchy property, there exists $N \in \mathbb{N}$ such that $|x_n - x_m| < 1$ for all $m, n \ge N$; taking $m = N$ yields $x_N - 1 < x_n < x_N + 1$ for all $n \ge N$. Therefore, for <em>all</em> $n \in \mathbb{N}$,
            $$\min\{x_N - 1, x_1, \dots, x_{N-1}\} \le x_n \le \max\{x_N + 1, x_1, \dots, x_{N-1}\},$$
            so $\{x_n\}$ is bounded.</li>
            <li><strong>($\Leftarrow$) Step 2 — Extract a convergent subsequence:</strong> By the Bolzano–Weierstrass Theorem (Theorem 19), the bounded sequence $\{x_n\}$ possesses a convergent subsequence $\{x_{n_k}\}$ with limit $A \in \mathbb{R}$.</li>
            <li><strong>($\Leftarrow$) Step 3 — Lift convergence to the full sequence:</strong> Fix any $\varepsilon > 0$. By the Cauchy condition, choose $N \in \mathbb{N}$ such that $|x_n - x_m| < \frac{\varepsilon}{2}$ for all $m, n \ge N$. Since $x_{n_k} \to A$, choose $K \in \mathbb{N}$ such that $|x_{n_k} - A| < \frac{\varepsilon}{2}$ for all $k \ge K$. Now pick a single index $k \ge K$ large enough that $n_k \ge N$ (possible since $n_k \ge k$). Then for every $n \ge N$,
            $$|x_n - A| \le |x_n - x_{n_k}| + |x_{n_k} - A| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
            Hence $x_n \to A$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 20 完整证明（讲义 p. 25）：</strong></p>
          <ol>
            <li><strong>必要性（$\Rightarrow$，收敛必为柯西列）：</strong>设 $x_n \to A \in \mathbb{R}$。任取 $\varepsilon > 0$，存在 $N \in \mathbb{N}$ 使 $n \ge N$ 时 $|x_n - A| < \frac{\varepsilon}{2}$。于是对一切 $n, m \ge N$，由三角不等式得
            $$|x_n - x_m| = |(x_n - A) + (A - x_m)| \le |x_n - A| + |x_m - A| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$</li>
            <li><strong>充分性（$\Leftarrow$）第一步 —— 柯西列必有界：</strong>取 $\varepsilon = 1$（或任一正数），由柯西条件存在 $N \in \mathbb{N}$ 使 $m, n \ge N$ 时 $|x_n - x_m| < 1$。令 $m = N$，得一切 $n \ge N$ 满足 $x_N - 1 < x_n < x_N + 1$。从而对<strong>全体</strong> $n \in \mathbb{N}$ 均有
            $$\min\{x_N - 1, x_1, \dots, x_{N-1}\} \le x_n \le \max\{x_N + 1, x_1, \dots, x_{N-1}\},$$
            故 $\{x_n\}$ 有界。</li>
            <li><strong>充分性第二步 —— 抽取收敛子列：</strong>由波尔查诺–魏尔斯特拉斯定理（定理 19），有界数列 $\{x_n\}$ 必含收敛子列 $\{x_{n_k}\}$，设 $x_{n_k} \to A \in \mathbb{R}$。</li>
            <li><strong>充分性第三步 —— 提升至全数列收敛：</strong>任取 $\varepsilon > 0$。由柯西条件存在 $N \in \mathbb{N}$ 使 $m, n \ge N$ 时 $|x_n - x_m| < \frac{\varepsilon}{2}$；由 $x_{n_k} \to A$ 存在 $K \in \mathbb{N}$ 使 $k \ge K$ 时 $|x_{n_k} - A| < \frac{\varepsilon}{2}$。固定取一个足够大的 $k \ge K$ 使得 $n_k \ge N$（因 $n_k \ge k$ 总可办到），则对一切 $n \ge N$ 均有
            $$|x_n - A| \le |x_n - x_{n_k}| + |x_{n_k} - A| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,$$
            即 $x_n \to A$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why Completeness of $\mathbb{R}$ Is Hidden Inside the Proof:</strong> Notice the logical dependency chain: Completeness Axiom ($\sup$) $\to$ MCT (Thm 14) $\to$ Bolzano–Weierstrass (Thm 19) $\to$ Bolzano–Cauchy (Thm 20). Over $\mathbb{Q}$ alone, the "if" direction fails: the decimal truncations $1, 1.4, 1.41, 1.414, \dots$ form a Cauchy sequence in $\mathbb{Q}$ whose limit $\sqrt{2} \notin \mathbb{Q}$.</p>`,
          noteZh: String.raw`<p><strong>实数完备性藏在证明的哪一环？</strong>注意完整的逻辑依赖链：完备性公理（上确界）$\to$ 单调收敛定理（定理 14）$\to$ 波尔查诺–魏尔斯特拉斯定理（定理 19）$\to$ 柯西收敛准则（定理 20）。在有理数域 $\mathbb{Q}$ 中充分性并不成立：$\sqrt{2}$ 的有限小数截断列 $1, 1.4, 1.41, 1.414, \dots$ 在 $\mathbb{Q}$ 中是柯西列，却在 $\mathbb{Q}$ 中无极限。</p>`
        },
        {
          type: "warning",
          labelEn: "Adjacent-Difference Trap: $|a_{n+1} - a_n| \\to 0$ Does NOT Imply Cauchy (2023–24 Q2e)",
          labelZh: "高频易错警示：相邻项差 $|a_{n+1} - a_n| \\to 0$ 不能推出柯西列（2023–24 Q2e）",
          contentEn: String.raw`<p><strong>The Classic Fallacy (2023–24 Q2e [3 marks]):</strong> A student claims that $\{a_n\}$ is Cauchy if $\forall \varepsilon > 0,\,\exists N \in \mathbb{N}$ such that $|a_{n+1} - a_n| < \varepsilon$ for all $n \ge N$ (i.e., $a_{n+1} - a_n \to 0$). <strong>This claim is FALSE!</strong></p>
          <p><strong>Why it fails:</strong> The Cauchy condition requires $|a_m - a_n| < \varepsilon$ for <em>all</em> pairs $m, n \ge N$—meaning the gap $p = m - n$ can grow arbitrarily large (e.g., $m = 2n$). Tiny individual steps can still accumulate to $\infty$ when you take enough of them!</p>
          <table class="step-table">
            <thead>
              <tr><th>Counterexample $\{a_n\}$</th><th>Adjacent Step $|a_{n+1} - a_n|$</th><th>Why It Is NOT Cauchy</th></tr>
            </thead>
            <tbody>
              <tr><td>$H_n = \sum_{k=1}^n \frac{1}{k}$ (Harmonic sums)</td><td>$\frac{1}{n+1} \to 0$</td><td>For every $n \in \mathbb{N}$, $|H_{2n} - H_n| = \sum_{k=n+1}^{2n} \frac{1}{k} \ge n \cdot \frac{1}{2n} = \frac{1}{2}$ (violates Cauchy at $\varepsilon = \frac{1}{2}$).</td></tr>
              <tr><td>$a_n = \sqrt{n}$</td><td>$\frac{1}{\sqrt{n+1}+\sqrt{n}} \to 0$</td><td>$a_n \to \infty$ (unbounded), hence not convergent and not Cauchy by Theorem 20; also $|a_{4n} - a_n| = \sqrt{n} \to \infty$.</td></tr>
              <tr><td>$a_n = \ln n$</td><td>$\ln(1 + \frac{1}{n}) < \frac{1}{n} \to 0$</td><td>$a_n \to \infty$, and $|a_{2n} - a_n| = \ln 2 > 0$ for all $n \in \mathbb{N}$.</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p><strong>经典谬误（2023–24 Q2e [3 分] 原题）：</strong>有学生声称，只要对任意 $\varepsilon > 0$ 存在 $N \ge 1$ 使一切 $n \ge N$ 满足 $|a_{n+1} - a_n| < \varepsilon$（即相邻项差趋于 $0$），$\{a_n\}$ 就是柯西列。<strong>该命题为假！</strong></p>
          <p><strong>本质漏洞：</strong>柯西条件要求对<strong>任意</strong> $m, n \ge N$（跨度 $p = m - n$ 可以随 $n$ 任意增长，例如取 $m = 2n$）都有 $|a_m - a_n| < \varepsilon$。即使每一步都越来越小，只要步数足够多，微小增量的累加依然可能保持正下界甚至发散至无穷。</p>
          <table class="step-table">
            <thead>
              <tr><th>标准反例 $\{a_n\}$</th><th>相邻项差 $|a_{n+1} - a_n|$</th><th>为何不是柯西列</th></tr>
            </thead>
            <tbody>
              <tr><td>$H_n = \sum_{k=1}^n \frac{1}{k}$（调和部分和）</td><td>$\frac{1}{n+1} \to 0$</td><td>对一切 $n \in \mathbb{N}$ 有 $|H_{2n} - H_n| = \sum_{k=n+1}^{2n}\frac{1}{k} \ge n\cdot\frac{1}{2n} = \frac{1}{2}$，取 $\varepsilon = \frac{1}{2}$ 直接证伪。</td></tr>
              <tr><td>$a_n = \sqrt{n}$</td><td>$\frac{1}{\sqrt{n+1}+\sqrt{n}} \to 0$</td><td>$a_n \to \infty$ 无界，由定理 20 必非柯西列；且 $|a_{4n} - a_n| = \sqrt{n} \to \infty$。</td></tr>
              <tr><td>$a_n = \ln n$</td><td>$\ln(1 + \frac{1}{n}) < \frac{1}{n} \to 0$</td><td>$a_n \to \infty$，且对一切 $n$ 恒有 $|a_{2n} - a_n| = \ln 2 > 0$。</td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<p><strong>What extra decay DOES guarantee Cauchyness?</strong> If the adjacent steps decay <em>geometrically</em>—i.e., $|a_{n+1} - a_n| \le C r^n$ for some constant $0 \le r < 1$ (as in 2024–25 Q1e and contractive sequences in Practice Q13)—then telescoping gives $|a_m - a_n| \le \sum_{k=n}^{m-1} C r^k < \frac{C r^n}{1 - r} \to 0$, which <em>does</em> satisfy the Cauchy criterion!</p>`,
          noteZh: String.raw`<p><strong>什么条件下可以由相邻项差推出柯西列？</strong>当相邻项差以<strong>等比速度衰减</strong>——即存在常数 $0 \le r < 1$ 与 $C > 0$ 使 $|a_{n+1} - a_n| \le C r^n$（如 2024–25 Q1e 与本章练习第 13 题压缩数列）——裂项求和后被收敛等比尾和 $\frac{C r^n}{1 - r} \to 0$ 控制，这才真正满足柯西条件！</p>`
        }
      ]
    },

    /* ========================================================================
     * Section 2.12 — Upper Limit, Lower Limit & Lemma 5 (pp. 25–27)
     * ====================================================================== */
    {
      id: "2.12",
      titleEn: "2.12 Upper Limit (limsup), Lower Limit (liminf) & Root–Ratio Inequality",
      titleZh: "2.12 上极限（limsup）、下极限（liminf）与根值–比值不等式链",
      intuition: {
        en: String.raw`<p>Most sequences do not converge to a single value—think of $a_n = (-1)^n(2 + 1/n)$ bouncing between $+2$ and $-2$, or $a_n = n\pi\cos(n\pi)$ swinging wildly toward $+\infty$ and $-\infty$. Asking for "the limit" gives a dead-end "does not exist." Instead, ask two sharper questions: what is the <em>highest</em> ceiling the sequence keeps returning to in the long run, and what is the <em>lowest</em> floor it keeps returning to?</p>
        <p>Those asymptotic high-water and low-water marks are the <strong>upper limit</strong> ($\limsup_{n\to\infty} a_n$) and <strong>lower limit</strong> ($\liminf_{n\to\infty} a_n$). Remarkably, they <em>always</em> exist in $[-\infty, \infty]$ for every real sequence (Theorem 21), coincide precisely when the ordinary/extended limit exists (Theorem 22), and power both Stirling-free factorial limits (Lemma 5) and the Cauchy–Hadamard radius of convergence formula in Chapter 6.</p>`,
        zh: String.raw`<p>许多数列并没有单一极限——比如 $a_n = (-1)^n(2 + 1/n)$ 在 $+2$ 与 $-2$ 之间来回跳动，又如 $a_n = n\pi\cos(n\pi)$ 向 $+\infty$ 和 $-\infty$ 剧烈摆动。只问“极限是多少”只能无奈回答“不存在”；但换两个更精准的问题：从长远来看，数列反复逼近的<strong>最高水位</strong>是多少？反复回落的<strong>最低水位</strong>又是多少？</p>
        <p>这两个渐近边界正是<strong>上极限（$\limsup_{n\to\infty} a_n$）与下极限（$\liminf_{n\to\infty} a_n$）</strong>。它们在扩充实数系 $[-\infty, \infty]$ 中对<strong>任何</strong>实数列必然存在（定理 21），两者重合当且仅当广义极限存在（定理 22），并且直接支撑本章引理 5 的根值–比值链与第 6 章的柯西–阿达马收敛半径公式。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorems 21–22: Upper Limit (limsup), Lower Limit (liminf) & Limit Equivalence (pp. 25–27)",
          labelZh: "定理 21–22：上极限（limsup）、下极限（liminf）的存在性与极限充要刻画（pp. 25–27）",
          contentEn: String.raw`<p><strong>Extended Limit Convention (Notes pp. 25–26):</strong> Starting from Section 2.12, we say $\lim_{n\to\infty} a_n$ <strong>exists (is defined)</strong> if $\{a_n\}$ converges in $\mathbb{R}$ OR diverges to $\infty$ or $-\infty$, using the extended order $-\infty < x < \infty$ for all $x \in \mathbb{R}$.</p>
          <p><strong>Subsequential Definition (pp. 25–26):</strong> Consider all subsequences of $\{a_n\}$ whose limit exists in $[-\infty, \infty]$. The maximal such limit is the <em>upper limit</em> $\limsup_{n\to\infty} a_n$, and the minimal such limit is the <em>lower limit</em> $\liminf_{n\to\infty} a_n$.</p>
          <p><strong>Theorem 21 (Existence &amp; Tail-Envelope Formulas, p. 26):</strong> For <em>any</em> real sequence $\{a_n\}$, both $\limsup_{n\to\infty} a_n$ and $\liminf_{n\to\infty} a_n$ exist in $[-\infty, \infty]$, with $\liminf_{n\to\infty} a_n \le \limsup_{n\to\infty} a_n$, and:</p>
          <ul>
            <li>If $\{a_n\}$ is bounded above: $\limsup_{n\to\infty} a_n = \lim_{n\to\infty} \sup_{k \ge n} a_k = \inf_{n \ge 1} \sup_{k \ge n} a_k \in [-\infty, \infty)$ (if $-\infty$, then $\lim_{n\to\infty} a_n = -\infty$).</li>
            <li>If $\{a_n\}$ is bounded below: $\liminf_{n\to\infty} a_n = \lim_{n\to\infty} \inf_{k \ge n} a_k = \sup_{n \ge 1} \inf_{k \ge n} a_k \in (-\infty, \infty]$ (if $\infty$, then $\lim_{n\to\infty} a_n = \infty$).</li>
            <li>$\limsup_{n\to\infty} a_n = \infty \iff \{a_n\}$ is unbounded above.</li>
            <li>$\liminf_{n\to\infty} a_n = -\infty \iff \{a_n\}$ is unbounded below.</li>
          </ul>
          <p><strong>Theorem 22 (p. 27):</strong> $\liminf_{n\to\infty} a_n = \limsup_{n\to\infty} a_n$ <strong>if and only if</strong> $\lim_{n\to\infty} a_n$ exists in $[-\infty, \infty]$; in that case, $\lim_{n\to\infty} a_n = \liminf_{n\to\infty} a_n = \limsup_{n\to\infty} a_n$.</p>`,
          contentZh: String.raw`<p><strong>广义极限约定（讲义 pp. 25–26）：</strong>自 2.12 节起，当 $\{a_n\}$ 收敛于有限实数或发散至 $\pm\infty$ 时，统称 $\lim_{n\to\infty} a_n$ <strong>存在（有定义）</strong>，并在扩充实数系 $[-\infty, \infty]$ 中遵循 $-\infty < x < \infty$（$\forall x \in \mathbb{R}$）。</p>
          <p><strong>子列定义（pp. 25–26）：</strong>考察 $\{a_n\}$ 的一切在 $[-\infty, \infty]$ 中存在极限的子列：所有子列极限中的最大值称为<em>上极限（upper limit）</em> $\limsup_{n\to\infty} a_n$，最小值称为<em>下极限（lower limit）</em> $\liminf_{n\to\infty} a_n$。</p>
          <p><strong>定理 21（存在性与尾包络刻画，p. 26）：</strong>对<strong>任意</strong>实数列 $\{a_n\}$，$\limsup_{n\to\infty} a_n$ 与 $\liminf_{n\to\infty} a_n$ 均在 $[-\infty, \infty]$ 中存在，满足 $\liminf_{n\to\infty} a_n \le \limsup_{n\to\infty} a_n$，且有四条核心推论：</p>
          <ul>
            <li>若 $\{a_n\}$ 有上界，则 $\limsup_{n\to\infty} a_n = \lim_{n\to\infty} \sup_{k \ge n} a_k = \inf_{n \ge 1} \sup_{k \ge n} a_k \in [-\infty, \infty)$（若为 $-\infty$，必有 $\lim_{n\to\infty} a_n = -\infty$）；</li>
            <li>若 $\{a_n\}$ 有下界，则 $\liminf_{n\to\infty} a_n = \lim_{n\to\infty} \inf_{k \ge n} a_k = \sup_{n \ge 1} \inf_{k \ge n} a_k \in (-\infty, \infty]$（若为 $\infty$，必有 $\lim_{n\to\infty} a_n = \infty$）；</li>
            <li>$\limsup_{n\to\infty} a_n = \infty \iff \{a_n\}$ 无上界；</li>
            <li>$\liminf_{n\to\infty} a_n = -\infty \iff \{a_n\}$ 无下界。</li>
          </ul>
          <p><strong>定理 22（p. 27）：</strong>$\liminf_{n\to\infty} a_n = \limsup_{n\to\infty} a_n$ <strong>当且仅当</strong>广义极限 $\lim_{n\to\infty} a_n$ 在 $[-\infty, \infty]$ 中存在；此时三者相等。</p>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 21 ($\limsup$ Case, Notes p. 26 — $\liminf$ Case Proved in Lecture Exercise 3):</strong></p>
          <ol>
            <li><strong>Step 1 ($\{a_n\}$ unbounded above):</strong> Pick $n_1 \ge 1$ with $a_{n_1} > 1$. Because the tail $\{a_n\}_{n > n_1}$ remains unbounded above, $2$ is not an upper bound, so there exists $n_2 > n_1$ with $a_{n_2} > 2$. Inductively we obtain $n_1 < n_2 < \cdots$ with $a_{n_k} > k$, whence $\lim_{k\to\infty} a_{n_k} = \infty$. Since $\infty$ is maximal in $[-\infty, \infty]$, $\limsup_{n\to\infty} a_n = \infty$.</li>
            <li><strong>Step 2 ($\{a_n\}$ bounded above — constructing a subsequence with limit $M$):</strong> Define the tail suprema $M_n := \sup_{k \ge n} a_k < \infty$ (existing by Completeness). Clearly $\{M_n\}$ is non-increasing, so either $M_n \to M \in \mathbb{R}$ (by MCT when bounded below) or $M_n \to -\infty$ (when unbounded below).
              <ul>
                <li><em>Subcase $M = -\infty$:</em> For every $C > 0$, there exists $N$ with $a_n \le M_n < -C$ for all $n \ge N$, so $a_n \to -\infty$. Every subsequence diverges to $-\infty$ (Theorem 17), giving $\limsup a_n = -\infty$.</li>
                <li><em>Subcase $M \in \mathbb{R}$:</em> Two observations hold: (Obs. 1) for any $\varepsilon > 0$, $\exists N$ such that $a_n \le M_n < M + \varepsilon$ for all $n \ge N$; (Obs. 2) for any $\varepsilon > 0$ and any $m \in \mathbb{N}$, $M_m \ge M > M - \varepsilon$, so $\exists k \ge m$ with $a_k > M - \varepsilon$. Choose $n'_1$ so $a_n < M + 1$ for $n > n'_1$, then by Obs. 2 pick $n_1 \ge n'_1 + 1$ with $a_{n_1} > M - 1$, giving $|a_{n_1} - M| < 1$. Inductively, given $n_{k-1}$, pick $n'_k \ge n_{k-1}$ so $a_n < M + \frac{1}{k}$ for $n > n'_k$, then pick $n_k \ge n'_k + 1 > n_{k-1}$ with $a_{n_k} > M - \frac{1}{k}$, giving $|a_{n_k} - M| < \frac{1}{k}$. Thus $a_{n_k} \to M$.</li>
              </ul>
            </li>
            <li><strong>Step 3 (Maximality of $M$):</strong> Let $\{a_{n_k}\}$ be any subsequence whose limit exists. Fix $\varepsilon > 0$ and take $N$ from Obs. 1. For all $k \ge N$, $n_k \ge k \ge N$ gives $a_{n_k} < M + \varepsilon$. Hence $\{a_{n_k}\}$ cannot diverge to $\infty$, and if it converges, $\lim_{k\to\infty} a_{n_k} \le M + \varepsilon$ for every $\varepsilon > 0$, so $\lim_{k\to\infty} a_{n_k} \le M$. Thus $\limsup_{n\to\infty} a_n = M$. $\square$</li>
          </ol>
          <p><strong>Proof of Theorem 22 (Notes p. 27):</strong></p>
          <ol>
            <li><strong>($\Leftarrow$)</strong> If $\lim_{n\to\infty} a_n = L \in [-\infty, \infty]$, Theorem 17 ensures every subsequence has limit $L$, so $\liminf a_n = \limsup a_n = L$.</li>
            <li><strong>($\Rightarrow$)</strong> Assume $\liminf a_n = \limsup a_n = L$.
              <ul>
                <li><em>Case 1 ($L = \infty$):</em> Since $\liminf a_n = \infty \neq -\infty$, $\{a_n\}$ is bounded below, and the Theorem 21 deduction yields $\lim_{n\to\infty} a_n = \infty$.</li>
                <li><em>Case 2 ($L = -\infty$):</em> Since $\limsup a_n = -\infty \neq \infty$, $\{a_n\}$ is bounded above, and the Theorem 21 deduction yields $\lim_{n\to\infty} a_n = -\infty$.</li>
                <li><em>Case 3 ($L = M \in \mathbb{R}$):</em> $\{a_n\}$ is bounded both above and below, so $\lim_{n\to\infty} \sup_{k \ge n} a_k = \lim_{n\to\infty} \inf_{k \ge n} a_k = M$. Given $\varepsilon > 0$, there exists $N \in \mathbb{N}$ such that for all $n \ge N$, $M - \varepsilon < \inf_{k \ge n} a_k \le a_n \le \sup_{k \ge n} a_k < M + \varepsilon$. Thus $\lim_{n\to\infty} a_n = M$. $\square$</li>
              </ul>
            </li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 21 证明（$\limsup$ 情形，讲义 p. 26；$\liminf$ 情形详见本章留白推导 3）：</strong></p>
          <ol>
            <li><strong>第一步（$\{a_n\}$ 无上界）：</strong>取 $n_1 \ge 1$ 使 $a_{n_1} > 1$；由于尾列 $\{a_n\}_{n > n_1}$ 仍无上界，$2$ 不是上界，故存在 $n_2 > n_1$ 使 $a_{n_2} > 2$。归纳可得严格递增下标 $n_1 < n_2 < \cdots$ 使 $a_{n_k} > k \to \infty$。因 $\infty$ 在 $[-\infty, \infty]$ 中最大，故 $\limsup_{n\to\infty} a_n = \infty$。</li>
            <li><strong>第二步（$\{a_n\}$ 有上界 —— 构造极限为 $M$ 的子列）：</strong>令尾上确界 $M_n := \sup_{k \ge n} a_k < \infty$（由完备性存在）。显然 $\{M_n\}$ 非增，故或者有下界并依 MCT 收敛于 $M \in \mathbb{R}$，或者无下界而发散至 $M = -\infty$。
              <ul>
                <li><em>子情形 $M = -\infty$：</em>对任意 $C > 0$，存在 $N$ 使一切 $n \ge N$ 满足 $a_n \le M_n < -C$，从而 $a_n \to -\infty$，一切子列均发散至 $-\infty$，故 $\limsup a_n = -\infty$。</li>
                <li><em>子情形 $M \in \mathbb{R}$：</em>利用两条观察——（观察 1）任取 $\varepsilon > 0$，存在 $N$ 使 $n \ge N$ 时 $a_n \le M_n < M + \varepsilon$；（观察 2）任取 $\varepsilon > 0$ 与 $m \in \mathbb{N}$，因 $M_m \ge M > M - \varepsilon$，由上确界性质存在 $k \ge m$ 使 $a_k > M - \varepsilon$。依次取 $n'_1$ 使 $n > n'_1$ 时 $a_n < M + 1$，再由观察 2 取 $n_1 \ge n'_1 + 1$ 使 $a_{n_1} > M - 1$，得 $|a_{n_1} - M| < 1$；归纳地取 $n'_k \ge n_{k-1}$ 使 $n > n'_k$ 时 $a_n < M + 1/k$，再取 $n_k \ge n'_k + 1 > n_{k-1}$ 使 $a_{n_k} > M - 1/k$，得 $|a_{n_k} - M| < 1/k$，从而 $a_{n_k} \to M$。</li>
              </ul>
            </li>
            <li><strong>第三步（证明 $M$ 的最大性）：</strong>任取一条极限存在的子列 $\{a_{n_k}\}$。固定 $\varepsilon > 0$ 并取观察 1 中的 $N$，对一切 $k \ge N$ 有 $n_k \ge k \ge N$，故 $a_{n_k} < M + \varepsilon$。由此 $\{a_{n_k}\}$ 不可能发散至 $\infty$；若它收敛，必有 $\lim_{k\to\infty} a_{n_k} \le M + \varepsilon$，由 $\varepsilon > 0$ 的任意性得 $\lim_{k\to\infty} a_{n_k} \le M$。因此 $\limsup_{n\to\infty} a_n = M$。 $\square$</li>
          </ol>
          <p><strong>定理 22 证明（讲义 p. 27）：</strong></p>
          <ol>
            <li><strong>充分性（$\Leftarrow$）：</strong>若 $\lim_{n\to\infty} a_n = L \in [-\infty, \infty]$，由定理 17 知所有子列极限均为 $L$，故 $\liminf a_n = \limsup a_n = L$。</li>
            <li><strong>必要性（$\Rightarrow$）：</strong>设 $\liminf a_n = \limsup a_n = L$。
              <ul>
                <li><em>情形 1（$L = \infty$）：</em>因 $\liminf a_n = \infty \neq -\infty$，数列有下界，由定理 21 的推论即得 $\lim_{n\to\infty} a_n = \infty$。</li>
                <li><em>情形 2（$L = -\infty$）：</em>因 $\limsup a_n = -\infty \neq \infty$，数列有上界，由定理 21 的推论即得 $\lim_{n\to\infty} a_n = -\infty$。</li>
                <li><em>情形 3（$L = M \in \mathbb{R}$）：</em>数列既有上界又有下界，故 $\lim_{n\to\infty}\sup_{k \ge n} a_k = \lim_{n\to\infty}\inf_{k \ge n} a_k = M$。任给 $\varepsilon > 0$，存在 $N \in \mathbb{N}$ 使对一切 $n \ge N$ 均有 $M - \varepsilon < \inf_{k \ge n} a_k \le a_n \le \sup_{k \ge n} a_k < M + \varepsilon$，从而 $\lim_{n\to\infty} a_n = M$。 $\square$</li>
              </ul>
            </li>
          </ol>`,
          noteEn: String.raw`<p><strong>Critical Distinctions &amp; Exam Notes:</strong></p>
          <ul>
            <li><strong>$\limsup$ vs. global $\sup$:</strong> $\limsup$ ignores any finite prefix! For $a_1 = 100$ and $a_n = 0$ ($n \ge 2$), $\sup_{n \ge 1} a_n = 100$ while $\limsup_{n\to\infty} a_n = 0$.</li>
            <li><strong>$\limsup a_n = \infty$ does NOT mean $a_n \to \infty$:</strong> In 2025–26 Q1(d), $a_n = n\pi\cos(n\pi) = (-1)^n n\pi$ has $\limsup a_n = \infty$ and $\liminf a_n = -\infty$, so the limit does not exist. (Examiner feedback: <em>"Responses that referred to $\limsup$ and $\liminf$ rarely received less than full marks."</em>)</li>
            <li><strong>Foreshadowing Chapter 6:</strong> In 2024–25 Q2(h), $\sum \frac{(3+(-1)^n)^n}{n}x^n$ has $|c_n|^{1/n}$ oscillating between $2$ and $4$, so $\lim |c_n|^{1/n}$ does not exist and $\limsup |c_n|^{1/n} = 4$ is mandatory!</li>
          </ul>`,
          noteZh: String.raw`<p><strong>核心辨析与真题提示：</strong></p>
          <ul>
            <li><strong>$\limsup$ 不是全局上确界 $\sup$：</strong>上极限完全不受有限前段影响！例如 $a_1 = 100$ 且 $a_n = 0$（$n \ge 2$）时，$\sup_{n \ge 1} a_n = 100$，但 $\limsup_{n\to\infty} a_n = 0$。</li>
            <li><strong>$\limsup a_n = \infty$ 不等于 $a_n \to \infty$：</strong>2025–26 Q1(d) 中 $a_n = n\pi\cos(n\pi) = (-1)^n n\pi$ 满足 $\limsup = \infty$ 且 $\liminf = -\infty$，极限不存在（考官反馈称“明确使用 $\limsup$ 与 $\liminf$ 表述的答卷几乎都拿了满分”）。</li>
            <li><strong>为第 6 章埋下伏笔：</strong>2024–25 Q2(h) 的幂级数 $\sum \frac{(3+(-1)^n)^n}{n}x^n$ 中 $|c_n|^{1/n}$ 在 $2$ 与 $4$ 间振荡，普通极限不存在，必须用上极限 $\limsup |c_n|^{1/n} = 4$ 求收敛半径。</li>
          </ul>`
        },
        {
          type: "lemma",
          labelEn: "Lemma 5: Root–Ratio Inequality Chain & Stirling-Free Limit $n/(n!)^{1/n} \\to e$ (p. 27)",
          labelZh: "引理 5：根值–比值上下极限链与无斯特林公式求 $n/(n!)^{1/n} \\to e$（p. 27）",
          contentEn: String.raw`<p><strong>Lemma 5 (Notes p. 27, stated without proof in the notes):</strong> For any sequence $\{c_n\}$ of <strong>strictly positive</strong> real numbers ($c_n > 0$ for all $n \in \mathbb{N}$),</p>
          $$\liminf_{n\to\infty} \frac{c_{n+1}}{c_n} \le \liminf_{n\to\infty} (c_n)^{1/n} \le \limsup_{n\to\infty} (c_n)^{1/n} \le \limsup_{n\to\infty} \frac{c_{n+1}}{c_n}.$$
          <p><strong>Immediate Squeeze Corollary:</strong> If $\lim_{n\to\infty} \frac{c_{n+1}}{c_n} = L \in [0, \infty]$ exists, then both outer ends equal $L$, so by Theorem 22,</p>
          $$\lim_{n\to\infty} (c_n)^{1/n} = L.$$
          <p><strong>Signature Application — 2024–25 Q1(g) [2 marks] (No Stirling Formula Needed!):</strong> To find $\lim_{n\to\infty} \frac{n}{(n!)^{1/n}}$, rewrite it as $(c_n)^{1/n}$ with $c_n := \frac{n^n}{n!} > 0$. Then</p>
          $$\frac{c_{n+1}}{c_n} = \frac{(n+1)^{n+1}}{(n+1)!}\cdot\frac{n!}{n^n} = \frac{(n+1)^n}{n^n} = \left(1 + \frac{1}{n}\right)^n \to e.$$
          <p>By Lemma 5 and Theorem 22, $\lim_{n\to\infty} \frac{n}{(n!)^{1/n}} = \lim_{n\to\infty} (c_n)^{1/n} = e$.</p>`,
          contentZh: String.raw`<p><strong>引理 5（讲义 p. 27，原讲义未附证明）：</strong>对任意<strong>严格正</strong>实数列 $\{c_n\}$（$\forall n \in \mathbb{N},\ c_n > 0$），恒有根值–比值不等式链：</p>
          $$\liminf_{n\to\infty} \frac{c_{n+1}}{c_n} \le \liminf_{n\to\infty} (c_n)^{1/n} \le \limsup_{n\to\infty} (c_n)^{1/n} \le \limsup_{n\to\infty} \frac{c_{n+1}}{c_n}.$$
          <p><strong>直接推论（比值极限推根值极限）：</strong>若 $\lim_{n\to\infty} \frac{c_{n+1}}{c_n} = L \in [0, \infty]$ 存在，则链条两端相等，由定理 22 立即推出</p>
          $$\lim_{n\to\infty} (c_n)^{1/n} = L.$$
          <p><strong>经典真题应用 —— 2024–25 Q1(g) [2 分]（无需斯特林公式！）：</strong>求 $\lim_{n\to\infty} \frac{n}{(n!)^{1/n}}$，令 $c_n := \frac{n^n}{n!} > 0$，则原式即 $(c_n)^{1/n}$。计算相邻比值：</p>
          $$\frac{c_{n+1}}{c_n} = \frac{(n+1)^{n+1}}{(n+1)!}\cdot\frac{n!}{n^n} = \frac{(n+1)^n}{n^n} = \left(1 + \frac{1}{n}\right)^n \to e.$$
          <p>由引理 5 与定理 22 立得 $\lim_{n\to\infty} \frac{n}{(n!)^{1/n}} = e$。</p>`,
          proofEn: String.raw`<p><strong>Proof of Lemma 5 (Complementing Notes p. 27):</strong></p>
          <ol>
            <li><strong>Middle inequality:</strong> $\liminf_{n\to\infty} (c_n)^{1/n} \le \limsup_{n\to\infty} (c_n)^{1/n}$ holds automatically by definition.</li>
            <li><strong>Right inequality ($\limsup (c_n)^{1/n} \le \limsup \frac{c_{n+1}}{c_n} =: R$):</strong> If $R = \infty$, the inequality is trivial. Assume $R \in [0, \infty)$ is finite, and fix any $q > R$. By the tail characterization of $\limsup$ (Theorem 21, Obs. 1), there exists $N \in \mathbb{N}$ such that $\frac{c_{k+1}}{c_k} < q$ for all $k \ge N$. Multiplying these inequalities for $k = N, N+1, \dots, n - 1$ telescopes to
            $$c_n = c_N \prod_{k=N}^{n-1} \frac{c_{k+1}}{c_k} < c_N q^{n-N} = \left(c_N q^{-N}\right) q^n \qquad (\forall n > N).$$
            Taking $n$th roots gives $(c_n)^{1/n} < (c_N q^{-N})^{1/n} q$. Since $c_N q^{-N} > 0$ is constant, $(c_N q^{-N})^{1/n} \to 1$ (Chapter 2, post-Example 25), so every subsequential limit of $(c_n)^{1/n}$ is $\le q$. Hence $\limsup_{n\to\infty} (c_n)^{1/n} \le q$. Because $q > R$ was arbitrary, $\limsup_{n\to\infty} (c_n)^{1/n} \le R$.</li>
            <li><strong>Left inequality ($L := \liminf \frac{c_{n+1}}{c_n} \le \liminf (c_n)^{1/n}$):</strong> Apply the right inequality to the strictly positive reciprocal sequence $d_n := \frac{1}{c_n}$ (using $\limsup \frac{1}{x_n} = \frac{1}{\liminf x_n}$ for positive sequences, with $1/0 = \infty$ and $1/\infty = 0$), OR prove directly: if $L = 0$, the inequality $0 \le \liminf (c_n)^{1/n}$ is trivial; if $L \in (0, \infty]$, pick any $0 < p < L$, find $N$ with $\frac{c_{k+1}}{c_k} > p$ for all $k \ge N$, telescope to $(c_n)^{1/n} > (c_N p^{-N})^{1/n} p \to p$, yielding $\liminf (c_n)^{1/n} \ge p$, and let $p \uparrow L$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>引理 5 完整证明（补齐讲义 p. 27 留白）：</strong></p>
          <ol>
            <li><strong>中间不等式：</strong>由上下极限定义直接有 $\liminf_{n\to\infty} (c_n)^{1/n} \le \limsup_{n\to\infty} (c_n)^{1/n}$。</li>
            <li><strong>右端不等式（$\limsup (c_n)^{1/n} \le \limsup \frac{c_{n+1}}{c_n} =: R$）：</strong>若 $R = \infty$ 显然成立。设 $R \in [0, \infty)$ 有限，任取 $q > R$。由定理 21 的尾界刻画，存在 $N \in \mathbb{N}$ 使对一切 $k \ge N$ 均有 $\frac{c_{k+1}}{c_k} < q$。将 $k = N, \dots, n - 1$ 连乘消去中间项，得对一切 $n > N$：
            $$c_n = c_N \prod_{k=N}^{n-1} \frac{c_{k+1}}{c_k} < c_N q^{n-N} = (c_N q^{-N}) q^n.$$
            两边开 $n$ 次方得 $(c_n)^{1/n} < (c_N q^{-N})^{1/n} q$。因为 $c_N q^{-N} > 0$ 为固定常数，由第 2 章结果 $a^{1/n} \to 1$ 知右端趋于 $q$，从而 $(c_n)^{1/n}$ 的任意子列极限均 $\le q$，即 $\limsup (c_n)^{1/n} \le q$。由 $q > R$ 的任意性得 $\limsup (c_n)^{1/n} \le R$。</li>
            <li><strong>左端不等式（$L := \liminf \frac{c_{n+1}}{c_n} \le \liminf (c_n)^{1/n}$）：</strong>若 $L = 0$，因 $(c_n)^{1/n} > 0$ 显然成立；若 $L \in (0, \infty]$，任取 $0 < p < L$，存在 $N \in \mathbb{N}$ 使 $k \ge N$ 时 $\frac{c_{k+1}}{c_k} > p$，同理连乘开方得 $(c_n)^{1/n} > (c_N p^{-N})^{1/n} p \to p$，故 $\liminf (c_n)^{1/n} \ge p$，令 $p$ 任意逼近 $L$ 即证。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Strict Inequality Counterexample (Why Root Test Beats Ratio Test in Chapters 5–6):</strong> Define $c_{2k-1} = 2^{k-1}$ and $c_{2k} = 2^k$ ($c_n: 1, 2, 2, 4, 4, 8, \dots$). Then the ratio $\frac{c_{n+1}}{c_n}$ alternates $2, 1, 2, 1, \dots$, so $\liminf \frac{c_{n+1}}{c_n} = 1$ and $\limsup \frac{c_{n+1}}{c_n} = 2$, whereas $(c_n)^{1/n} \to \sqrt{2}$! Thus $1 < \sqrt{2} = \sqrt{2} < 2$—the $n$th root can converge cleanly even when the consecutive ratio oscillates.</p>`,
          noteZh: String.raw`<p><strong>严格不等号反例（揭示第 5–6 章根值判别法强于比值判别法的根源）：</strong>取 $c_{2k-1} = 2^{k-1},\ c_{2k} = 2^k$（即 $1, 2, 2, 4, 4, 8, \dots$）。相邻比值 $\frac{c_{n+1}}{c_n}$ 在 $2$ 与 $1$ 之间交替，故 $\liminf \frac{c_{n+1}}{c_n} = 1$、$\limsup \frac{c_{n+1}}{c_n} = 2$，而 $(c_n)^{1/n} \to \sqrt{2}$！严格不等链 $1 < \sqrt{2} = \sqrt{2} < 2$ 说明：即便比值极限不存在，根值极限仍可存在。</p>`
        }
      ]
    }
  ],

  /* ==========================================================================
   * Lecture Exercises (sas-ch3-ex1 .. sas-ch3-ex6)
   * ======================================================================== */
  lectureExercises: [
    {
      id: "sas-ch3-ex1",
      sourceEn: "Lecture Notes Sec. 2.7 (p. 22, Left as Exercise) — Bernoulli Inequality by Induction",
      sourceZh: "讲义第 2.7 节（p. 22，留白习题）—— 伯努利不等式的数学归纳法证明",
      questionEn: String.raw`<p>Prove <strong>Bernoulli's inequality</strong> by mathematical induction:</p>
      $$(1 + x)^n \ge 1 + nx \qquad \text{for all } n \in \mathbb{N} \text{ and every real number } x \ge -1.$$
      <p>Explain explicitly where the condition $x \ge -1$ is used in the proof, and give a concrete counterexample showing the inequality can fail when $x < -1$.</p>`,
      questionZh: String.raw`<p>用数学归纳法证明<strong>伯努利不等式</strong>：</p>
      $$(1 + x)^n \ge 1 + nx \qquad (\forall n \in \mathbb{N},\ \forall x \ge -1).$$
      <p>明确指出证明中哪一步用到了条件 $x \ge -1$，并举出一个具体反例说明 $x < -1$ 时不等式可能失效。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Multiply the inductive hypothesis by the <em>non-negative</em> factor $1 + x \ge 0$, expand the product, and drop the non-negative square term $kx^2 \ge 0$.</p>
      <ol>
        <li><strong>Base case ($n = 1$):</strong> For every $x \ge -1$, LHS $= (1 + x)^1 = 1 + x = 1 + 1 \cdot x =$ RHS, so equality holds.</li>
        <li><strong>Inductive hypothesis:</strong> Fix $k \in \mathbb{N}$ and assume $(1 + x)^k \ge 1 + kx$ holds for all $x \ge -1$.</li>
        <li><strong>Inductive step ($n = k + 1$):</strong> Because $x \ge -1$, we have <strong>$1 + x \ge 0$</strong>. Multiplying both sides of the inductive hypothesis by $1 + x \ge 0$ preserves the inequality direction:
        $$(1 + x)^{k+1} = (1 + x)^k (1 + x) \ge (1 + kx)(1 + x) = 1 + (k + 1)x + kx^2.$$
        Since $k \in \mathbb{N}$ and $x^2 \ge 0$, we have $kx^2 \ge 0$, so $1 + (k + 1)x + kx^2 \ge 1 + (k + 1)x$. Hence $(1 + x)^{k+1} \ge 1 + (k + 1)x$.</li>
        <li><strong>Conclusion &amp; counterexample for $x < -1$:</strong> By mathematical induction, the inequality holds for all $n \in \mathbb{N}$ and $x \ge -1$. When $x < -1$, $1 + x < 0$ reverses the inequality in Step 3; for example, at $x = -4$ and $n = 3$, $(1 + (-4))^3 = (-3)^3 = -27 < -11 = 1 + 3(-4)$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>在归纳步将归纳假设两边同乘<strong>非负因子</strong> $1 + x \ge 0$（不改变不等号方向），展开后舍去非负平方项 $kx^2 \ge 0$。</p>
      <ol>
        <li><strong>奠基步（$n = 1$）：</strong>对一切 $x \ge -1$，左端 $= (1 + x)^1 = 1 + x =$ 右端，等号成立。</li>
        <li><strong>归纳假设：</strong>设对某 $k \in \mathbb{N}$ 及一切 $x \ge -1$ 成立 $(1 + x)^k \ge 1 + kx$。</li>
        <li><strong>归纳步（$n = k + 1$）：</strong>因为 $x \ge -1$，故 <strong>$1 + x \ge 0$</strong>。在归纳假设两边同乘非负数 $1 + x$ 保持不等号方向不变：
        $$(1 + x)^{k+1} = (1 + x)^k(1 + x) \ge (1 + kx)(1 + x) = 1 + (k + 1)x + kx^2.$$
        由于 $k \ge 1$ 且 $x^2 \ge 0$，有 $kx^2 \ge 0$，因此 $(1 + x)^{k+1} \ge 1 + (k + 1)x$。</li>
        <li><strong>结论与反例：</strong>由数学归纳法得证。若 $x < -1$，则 $1 + x < 0$ 会翻转第三步的不等号；例如取 $x = -4,\ n = 3$，有 $(1 - 4)^3 = -27 < -11 = 1 + 3(-4)$。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`In Theorem 15 (p. 22), Bernoulli is applied to $x = -\frac{1}{(n+1)^2} \in (-1, 0)$ (where $x$ is negative!) as well as $x = \frac{1}{n^2-1} > 0$, which is why proving Bernoulli down to $x \ge -1$—not just $x \ge 0$—is indispensable.`,
      keyPointZh: String.raw`定理 15（p. 22）证明 $x_n$ 递增时取的是负数 $x = -\frac{1}{(n+1)^2} \in (-1, 0)$，因此必须将伯努利不等式证到 $x \ge -1$（而不能仅证 $x \ge 0$）。`
    },
    {
      id: "sas-ch3-ex2",
      sourceEn: "Lecture Notes Sec. 2.8 (p. 23, Inline Check) — Cauchy's Cesaro Mean Theorem via Stolz",
      sourceZh: "讲义第 2.8 节（p. 23，文内推导）—— 用 Stolz 定理证明柯西切萨罗均值定理",
      questionEn: String.raw`<p>Using <strong>Stolz's theorem (Theorem 16)</strong>, prove Cauchy's result: if $\{a_n\}$ is a sequence of real numbers converging to $a \in \mathbb{R}$, then its sequence of arithmetic (Cesaro) means also converges to $a$:</p>
      $$\lim_{n\to\infty} \frac{a_1 + a_2 + \cdots + a_n}{n} = a.$$
      <p>Then show by an explicit counterexample that the converse is false.</p>`,
      questionZh: String.raw`<p>利用<strong>施托尔茨定理（定理 16）</strong>证明柯西的切萨罗均值结论：若实数列 $\{a_n\}$ 收敛于 $a \in \mathbb{R}$，则其前 $n$ 项算术平均亦收敛于 $a$：</p>
      $$\lim_{n\to\infty} \frac{a_1 + a_2 + \cdots + a_n}{n} = a.$$
      <p>再构造一个具体反例说明其逆命题不成立。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Encode the partial sum in $x_n$ and the denominator $n$ in $y_n$; taking forward differences recovers the single term $a_{n+1}$ directly.</p>
      <ol>
        <li><strong>Define $(x_n)$ and $(y_n)$:</strong> Set $x_n := \sum_{k=1}^n a_k$ and $y_n := n$ for all $n \in \mathbb{N}$.</li>
        <li><strong>Verify both denominator hypotheses of Theorem 16:</strong>
          <ul>
            <li>Strictly increasing: $y_{n+1} - y_n = (n + 1) - n = 1 > 0$ for all $n \in \mathbb{N}$.</li>
            <li>Divergence to $\infty$: $\lim_{n\to\infty} y_n = \lim_{n\to\infty} n = \infty$.</li>
          </ul>
        </li>
        <li><strong>Compute the difference quotient:</strong> For every $n \in \mathbb{N}$,
        $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\sum_{k=1}^{n+1} a_k - \sum_{k=1}^n a_k}{(n + 1) - n} = a_{n+1}.$$
        Since $\{a_{n+1}\}$ is a subsequence of $\{a_n\}$ (shifted by $1$), Theorem 17 gives $\lim_{n\to\infty} a_{n+1} = a \in \mathbb{R}$.</li>
        <li><strong>Invoke Theorem 16:</strong> By Stolz's theorem, $\lim_{n\to\infty} \frac{x_n}{y_n} = \lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n a_k = a$.</li>
        <li><strong>Counterexample to the converse:</strong> Let $a_n = (-1)^n$. Its partial sums satisfy $\sum_{k=1}^n (-1)^k \in \{-1, 0\}$, so $\left|\frac{1}{n}\sum_{k=1}^n (-1)^k\right| \le \frac{1}{n} \to 0$, giving Cesaro mean limit $0$, yet $\{(-1)^n\}$ diverges (Example 31). $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>令分子 $x_n$ 为前 $n$ 项和、分母 $y_n = n$，作前向差分即把求和号消去并直接还原出通项 $a_{n+1}$。</p>
      <ol>
        <li><strong>设定 $(x_n)$ 与 $(y_n)$：</strong>对一切 $n \in \mathbb{N}$，令 $x_n := \sum_{k=1}^n a_k$，$y_n := n$。</li>
        <li><strong>核验定理 16 的分母前提：</strong>显然 $y_{n+1} - y_n = 1 > 0$（严格递增），且 $\lim_{n\to\infty} y_n = \infty$。</li>
        <li><strong>计算差分之比：</strong>对一切 $n \in \mathbb{N}$，
        $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\sum_{k=1}^{n+1} a_k - \sum_{k=1}^n a_k}{(n+1) - n} = a_{n+1}.$$
        由于 $\{a_{n+1}\}$ 是 $\{a_n\}$ 的子列，由定理 17 知 $\lim_{n\to\infty} a_{n+1} = a \in \mathbb{R}$。</li>
        <li><strong>应用定理 16：</strong>由施托尔茨定理即得 $\lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n a_k = a$。</li>
        <li><strong>逆命题反例：</strong>取 $a_n = (-1)^n$，则 $\sum_{k=1}^n (-1)^k$ 仅取值 $-1$ 或 $0$，于是 $\left|\frac{1}{n}\sum_{k=1}^n (-1)^k\right| \le \frac{1}{n} \to 0$，算术平均收敛于 $0$，但原数列 $\{(-1)^n\}$ 发散（例 31）。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Cesaro averaging smooths out bounded oscillations, which is why the implication is strictly one-way; the same idea extends immediately to weighted averages $\frac{\sum_{k=1}^n w_k a_k}{\sum_{k=1}^n w_k}$ whenever $w_k > 0$ and $\sum_{k=1}^\infty w_k = \infty$.`,
      keyPointZh: String.raw`算术平均具有“平滑振荡”的效应，因此极限收敛只能单向推均值收敛；同一套 Stolz 论证还可直接推广到正权重加权平均（只要权和发散至 $\infty$）。`
    },
    {
      id: "sas-ch3-ex3",
      sourceEn: "Lecture Notes Sec. 2.12 (p. 26, Analogous Proof Left to Reader) — Theorem 21 (liminf Case)",
      sourceZh: "讲义第 2.12 节（p. 26，留白对称证明）—— 定理 21（下极限 liminf 存在性完整证明）",
      questionEn: String.raw`<p>Complete the omitted half of the proof of <strong>Theorem 21 (Notes p. 26)</strong>: prove directly (following the three-step template) that for <em>any</em> sequence $\{a_n\}$ of real numbers, the lower limit $\liminf_{n\to\infty} a_n$ exists in $[-\infty, \infty]$, and deduce that when $\{a_n\}$ is bounded below,</p>
      $$\liminf_{n\to\infty} a_n = \lim_{n\to\infty} \inf_{k \ge n} a_k = \sup_{n \ge 1} \inf_{k \ge n} a_k.$$`,
      questionZh: String.raw`<p>补全<strong>定理 21（讲义 p. 26）</strong>省略的另一半：参照三步框架直接证明对<strong>任意</strong>实数列 $\{a_n\}$，下极限 $\liminf_{n\to\infty} a_n$ 必在 $[-\infty, \infty]$ 中存在，并推出当 $\{a_n\}$ 有下界时</p>
      $$\liminf_{n\to\infty} a_n = \lim_{n\to\infty} \inf_{k \ge n} a_k = \sup_{n \ge 1} \inf_{k \ge n} a_k.$$`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Mirror the $\limsup$ proof by replacing tail suprema $M_n = \sup_{k \ge n} a_k$ with the <em>non-decreasing</em> sequence of tail infima $m_n := \inf_{k \ge n} a_k$, reversing every inequality consistently.</p>
      <ol>
        <li><strong>Step 1 ($\{a_n\}$ unbounded below):</strong> Choose $n_1 \ge 1$ with $a_{n_1} < -1$. Because $\{a_n\}_{n > n_1}$ remains unbounded below, $-2$ is not a lower bound, so there exists $n_2 > n_1$ with $a_{n_2} < -2$. Inductively we construct $n_1 < n_2 < \cdots$ with $a_{n_k} < -k$ for all $k \in \mathbb{N}$, so $\lim_{k\to\infty} a_{n_k} = -\infty$. Since $-\infty$ is minimal in $[-\infty, \infty]$, $\liminf_{n\to\infty} a_n = -\infty$.</li>
        <li><strong>Step 2 ($\{a_n\}$ bounded below — constructing a subsequence converging to $m$):</strong> For each $n \in \mathbb{N}$, the tail $\{a_k : k \ge n\}$ is non-empty and bounded below, so by Theorem 1 (g.l.b. property) $m_n := \inf_{k \ge n} a_k \in \mathbb{R}$ exists. Since shrinking the set cannot lower its infimum, $m_1 \le m_2 \le m_3 \le \cdots$, i.e., $\{m_n\}$ is non-decreasing.
          <ul>
            <li><em>Subcase $m = \infty$ ($\{m_n\}$ unbounded above):</em> For any $C > 0$, there exists $N$ with $m_N > C$. By monotonicity, $a_n \ge m_n \ge m_N > C$ for all $n \ge N$, so $a_n \to \infty$. By Theorem 17 every subsequence diverges to $\infty$, hence $\liminf a_n = \infty = \lim_{n\to\infty} m_n$.</li>
            <li><em>Subcase $m \in \mathbb{R}$ ($\{m_n\}$ bounded above):</em> By MCT (Theorem 14), $m := \lim_{n\to\infty} m_n = \sup_{n \ge 1} m_n \in \mathbb{R}$ exists. Note two observations: (Obs. 1) $\forall \varepsilon > 0,\,\exists N$ with $a_n \ge m_n > m - \varepsilon$ for all $n \ge N$; (Obs. 2) $\forall \varepsilon > 0,\,\forall r \in \mathbb{N}$, $m_r \le m < m + \varepsilon$, so $\exists k \ge r$ with $a_k < m + \varepsilon$. Choosing $n'_1$ with $a_n > m - 1$ for $n > n'_1$ and then $n_1 \ge n'_1 + 1$ with $a_{n_1} < m + 1$ yields $|a_{n_1} - m| < 1$. Inductively, given $n_{k-1}$, choose $n'_k \ge n_{k-1}$ with $a_n > m - \frac{1}{k}$ for $n > n'_k$, then $n_k \ge n'_k + 1 > n_{k-1}$ with $a_{n_k} < m + \frac{1}{k}$. Thus $|a_{n_k} - m| < \frac{1}{k}$ for all $k \in \mathbb{N}$, so $a_{n_k} \to m$.</li>
          </ul>
        </li>
        <li><strong>Step 3 (Minimality of $m$):</strong> Take any subsequence $\{a_{n_k}\}$ whose limit exists in $[-\infty, \infty]$. Fix $\varepsilon > 0$ and pick $N$ from Obs. 1. For all $k \ge N$, $n_k \ge k \ge N$ gives $a_{n_k} > m - \varepsilon$. Thus $\{a_{n_k}\}$ cannot diverge to $-\infty$, and if it converges, $\lim_{k\to\infty} a_{n_k} \ge m - \varepsilon$ for every $\varepsilon > 0$, forcing $\lim_{k\to\infty} a_{n_k} \ge m$. Therefore $\liminf_{n\to\infty} a_n = m = \lim_{n\to\infty} \inf_{k \ge n} a_k = \sup_{n \ge 1} \inf_{k \ge n} a_k$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>与 $\limsup$ 证明完全对偶，用<strong>非减</strong>的尾下确界列 $m_n := \inf_{k \ge n} a_k$ 替代尾上确界列 $M_n$，所有不等号方向一致反转。</p>
      <ol>
        <li><strong>第一步（$\{a_n\}$ 无下界）：</strong>取 $n_1 \ge 1$ 使 $a_{n_1} < -1$；因尾列 $\{a_n\}_{n > n_1}$ 仍无下界，存在 $n_2 > n_1$ 使 $a_{n_2} < -2$。归纳可得严格递增下标列使 $a_{n_k} < -k \to -\infty$。因 $-\infty$ 在 $[-\infty, \infty]$ 中最小，故 $\liminf_{n\to\infty} a_n = -\infty$。</li>
        <li><strong>第二步（$\{a_n\}$ 有下界 —— 构造收敛到 $m$ 的子列）：</strong>由第 1 章下确界存在性（定理 1），对每个 $n \in \mathbb{N}$ 存在 $m_n := \inf_{k \ge n} a_k \in \mathbb{R}$。集合越缩越小导致下确界不降，故 $\{m_n\}$ 非减。
          <ul>
            <li><em>子情形 $m = \infty$（$\{m_n\}$ 无上界）：</em>任取 $C > 0$，存在 $N$ 使 $m_N > C$，则一切 $n \ge N$ 均有 $a_n \ge m_n \ge m_N > C$，即 $a_n \to \infty$；由定理 17 一切子列发散至 $\infty$，故 $\liminf a_n = \infty$。</li>
            <li><em>子情形 $m \in \mathbb{R}$（$\{m_n\}$ 有上界）：</em>由定理 14（MCT），$m := \lim_{n\to\infty} m_n = \sup_{n \ge 1} m_n \in \mathbb{R}$ 存在。类似有两条观察：（观察 1）$\forall \varepsilon > 0,\,\exists N$ 使 $n \ge N$ 时 $a_n \ge m_n > m - \varepsilon$；（观察 2）$\forall \varepsilon > 0,\,\forall r \in \mathbb{N}$，因 $m_r \le m < m + \varepsilon$，存在 $k \ge r$ 使 $a_k < m + \varepsilon$。先对 $k = 1$ 取 $n'_1$ 使 $n > n'_1$ 时 $a_n > m - 1$，再由观察 2 取 $n_1 \ge n'_1 + 1$ 使 $a_{n_1} < m + 1$，得 $|a_{n_1} - m| < 1$；随后对 $k \ge 2$ 逐步归纳，取 $n'_k \ge n_{k-1}$ 使 $n > n'_k$ 时 $a_n > m - \frac{1}{k}$，再由观察 2 取 $n_k \ge n'_k + 1 > n_{k-1}$ 使 $a_{n_k} < m + \frac{1}{k}$，即得对一切 $k \in \mathbb{N}$ 有 $|a_{n_k} - m| < \frac{1}{k}$，故 $a_{n_k} \to m$。</li>
          </ul>
        </li>
        <li><strong>第三步（证明 $m$ 的最小性）：</strong>对任意极限存在的子列 $\{a_{n_k}\}$ 与任意 $\varepsilon > 0$，取观察 1 的 $N$，当 $k \ge N$ 时 $n_k \ge k \ge N$ 故 $a_{n_k} > m - \varepsilon$。于是子列不可能发散至 $-\infty$，且若收敛必有 $\lim_{k\to\infty} a_{n_k} \ge m - \varepsilon$；由 $\varepsilon$ 任意性得 $\lim_{k\to\infty} a_{n_k} \ge m$。综上 $\liminf_{n\to\infty} a_n = m = \lim_{n\to\infty}\inf_{k \ge n} a_k = \sup_{n \ge 1}\inf_{k \ge n} a_k$。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Quick symmetry check: once $\limsup$ is established, one can also deduce $\liminf_{n\to\infty} a_n = -\limsup_{n\to\infty} (-a_n)$ immediately—a fast sanity check on exams when computing $\liminf$ of oscillating sequences.`,
      keyPointZh: String.raw`对称速查公式：$\liminf_{n\to\infty} a_n = -\limsup_{n\to\infty}(-a_n)$，在考场上检验复杂振荡数列的下极限时极其好用。`
    },
    {
      id: "sas-ch3-ex4",
      sourceEn: "Lecture Notes Sec. 2.12 (Lemma 5, p. 27, Unproved) & 2024–25 Q1(g) — Root–Ratio Proof & $n/(n!)^{1/n}$",
      sourceZh: "讲义第 2.12 节（引理 5，p. 27，无证明定理）与 2024–25 Q1(g) —— 根值–比值链及 $n/(n!)^{1/n}$ 极限",
      questionEn: String.raw`<p>Let $\{c_n\}$ be a sequence of strictly positive real numbers.</p>
      <ol>
        <li>Prove the right-hand inequality $\limsup_{n\to\infty} (c_n)^{1/n} \le \limsup_{n\to\infty} \frac{c_{n+1}}{c_n}$ and explain how the left-hand inequality $\liminf_{n\to\infty} \frac{c_{n+1}}{c_n} \le \liminf_{n\to\infty} (c_n)^{1/n}$ follows immediately via reciprocals.</li>
        <li>Using Lemma 5 (without Stirling's approximation), compute $\lim_{n\to\infty} \frac{n}{(n!)^{1/n}}$ (2024–25 Q1g) and $\lim_{n\to\infty} \frac{1}{n}\big((n+1)(n+2)\cdots(2n)\big)^{1/n}$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $\{c_n\}$ 为严格正实数列。</p>
      <ol>
        <li>证明右端不等式 $\limsup_{n\to\infty} (c_n)^{1/n} \le \limsup_{n\to\infty} \frac{c_{n+1}}{c_n}$，并说明如何取倒数一键导出左端不等式 $\liminf_{n\to\infty} \frac{c_{n+1}}{c_n} \le \liminf_{n\to\infty} (c_n)^{1/n}$。</li>
        <li>利用引理 5（不得借助斯特林近似公式）求 $\lim_{n\to\infty} \frac{n}{(n!)^{1/n}}$（2024–25 Q1g）与 $\lim_{n\to\infty} \frac{1}{n}\big((n+1)(n+2)\cdots(2n)\big)^{1/n}$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Telescoping the consecutive ratios $\prod_{k=N}^{n-1}\frac{c_{k+1}}{c_k} = \frac{c_n}{c_N}$ converts an eventual ratio bound $q$ into an $n$th-root bound $(c_N q^{-N})^{1/n} q \to q$, and taking reciprocals swaps $\limsup$ with $\liminf$.</p>
      <ol>
        <li><strong>Proof of Lemma 5:</strong>
          <ul>
            <li><em>Right inequality:</em> Let $R := \limsup_{n\to\infty} \frac{c_{n+1}}{c_n} \in [0, \infty]$. If $R = \infty$ the claim holds trivially. If $R < \infty$, fix any $q > R$; by Theorem 21 there exists $N \in \mathbb{N}$ such that $\frac{c_{k+1}}{c_k} < q$ for all $k \ge N$. Multiplying from $k = N$ to $n - 1$ gives $c_n < c_N q^{n-N} = (c_N q^{-N})q^n$ for all $n > N$, so $(c_n)^{1/n} < (c_N q^{-N})^{1/n} q$. Since $c_N q^{-N} > 0$, $(c_N q^{-N})^{1/n} \to 1$, whence $\limsup_{n\to\infty} (c_n)^{1/n} \le q$. Letting $q \downarrow R$ gives $\limsup_{n\to\infty} (c_n)^{1/n} \le R$.</li>
            <li><em>Left inequality via reciprocals:</em> Set $d_n := 1/c_n > 0$. Applying the right inequality to $\{d_n\}$ yields
            $$\frac{1}{\liminf_{n\to\infty} (c_n)^{1/n}} = \limsup_{n\to\infty} (d_n)^{1/n} \le \limsup_{n\to\infty} \frac{d_{n+1}}{d_n} = \limsup_{n\to\infty} \frac{c_n}{c_{n+1}} = \frac{1}{\liminf_{n\to\infty} (c_{n+1}/c_n)},$$
            with the standard extended-positive convention $1/0 = \infty$ and $1/\infty = 0$. Taking reciprocals reverses the inequality to $\liminf \frac{c_{n+1}}{c_n} \le \liminf (c_n)^{1/n}$.</li>
          </ul>
        </li>
        <li><strong>Two applications:</strong>
          <ul>
            <li><em>(a) 2024–25 Q1(g):</em> Put $c_n = \frac{n^n}{n!} > 0$, so $\frac{n}{(n!)^{1/n}} = (c_n)^{1/n}$. Then $\frac{c_{n+1}}{c_n} = \frac{(n+1)^{n+1}/(n+1)!}{n^n/n!} = \left(1 + \frac{1}{n}\right)^n \to e$. By Lemma 5 and Theorem 22, $\lim_{n\to\infty} \frac{n}{(n!)^{1/n}} = e$.</li>
            <li><em>(b) Companion factorial product:</em> Put $b_n = \frac{(2n)!}{n!\, n^n} > 0$, so $(b_n)^{1/n} = \frac{1}{n}\big((n+1)\cdots(2n)\big)^{1/n}$. Then
            $$\frac{b_{n+1}}{b_n} = \frac{(2n+2)(2n+1)}{(n+1)\cdot (n+1)} \cdot \left(\frac{n}{n+1}\right)^n = \frac{2(2n+1)}{n+1} \cdot \left[\left(1 + \frac{1}{n}\right)^n\right]^{-1} \to 4 \cdot e^{-1} = \frac{4}{e}.$$
            By Lemma 5 and Theorem 22, the limit is $\frac{4}{e}$. $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>将相邻比值连乘 $\prod_{k=N}^{n-1}\frac{c_{k+1}}{c_k} = \frac{c_n}{c_N}$ 开 $n$ 次方并结合常数开方 $A^{1/n} \to 1$ 证得右端，再对倒数列 $d_n = 1/c_n$ 应用右端即可一步翻出左端。</p>
      <ol>
        <li><strong>引理 5 证明：</strong>
          <ul>
            <li><em>右端不等式：</em>记 $R := \limsup_{n\to\infty}\frac{c_{n+1}}{c_n} \in [0, \infty]$。若 $R = \infty$ 显然成立；若 $R < \infty$，任取 $q > R$，由定理 21 存在 $N \in \mathbb{N}$ 使 $k \ge N$ 时 $\frac{c_{k+1}}{c_k} < q$。连乘 $k = N, \dots, n - 1$ 得 $c_n < (c_N q^{-N})q^n$（$n > N$），开 $n$ 次方得 $(c_n)^{1/n} < (c_N q^{-N})^{1/n} q \to q$，从而 $\limsup (c_n)^{1/n} \le q$。由 $q > R$ 任意性得 $\limsup (c_n)^{1/n} \le R$。</li>
            <li><em>倒数法导出左端：</em>令 $d_n := 1/c_n > 0$，对其应用右端不等式（在 $[0, \infty]$ 中约定 $1/0 = \infty,\ 1/\infty = 0$）：
            $$\frac{1}{\liminf (c_n)^{1/n}} = \limsup (d_n)^{1/n} \le \limsup \frac{d_{n+1}}{d_n} = \frac{1}{\liminf (c_{n+1}/c_n)},$$
            取倒数反转不等号即得 $\liminf \frac{c_{n+1}}{c_n} \le \liminf (c_n)^{1/n}$。</li>
          </ul>
        </li>
        <li><strong>两道经典应用：</strong>
          <ul>
            <li><em>（a）2024–25 Q1(g)：</em>令 $c_n = \frac{n^n}{n!} > 0$，则原数列为 $(c_n)^{1/n}$，且 $\frac{c_{n+1}}{c_n} = \left(1 + \frac{1}{n}\right)^n \to e$。由引理 5 与定理 22 得极限为 $e$。</li>
            <li><em>（b）连乘变式：</em>令 $b_n = \frac{(2n)!}{n!\, n^n} > 0$，则 $(b_n)^{1/n} = \frac{1}{n}\big((n+1)\cdots(2n)\big)^{1/n}$，计算相邻比值：
            $$\frac{b_{n+1}}{b_n} = \frac{(2n+2)(2n+1)}{(n+1)^2}\cdot\left[\left(1 + \frac{1}{n}\right)^n\right]^{-1} \to 4\cdot e^{-1} = \frac{4}{e}.$$
            由引理 5 与定理 22 得极限为 $\frac{4}{e}$。 $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Whenever a limit contains $(n!)^{1/n}$ or a product of $n$ growing factors under an $n$th root, pull every factor inside $(\cdots)^{1/n}$ to form $c_n$ and test $\frac{c_{n+1}}{c_n}$ via Lemma 5.`,
      keyPointZh: String.raw`凡遇到 $(n!)^{1/n}$ 或 $n$ 个因子连乘开 $n$ 次方的极限，先把外层因子全部收进 $n$ 次根号构造正数列 $c_n$，再算比值 $\frac{c_{n+1}}{c_n}$ 并套用引理 5。`
    },
    {
      id: "sas-ch3-ex5",
      sourceEn: "Exam-Linked Workshop (2024–25 Q1f & 2025–26 Q1f) — The 3-Step MCT Recursive & Inequality Drill",
      sourceZh: "真题直通训练（2024–25 Q1f 与 2025–26 Q1f）—— 单调收敛定理三步法（递推型与不等式型）",
      questionEn: String.raw`<p>Apply the <strong>3-step Monotone Convergence Theorem template</strong> to solve both exam archetypes:</p>
      <ol>
        <li><strong>Explicit recursion (2024–25 Q1f [6 marks]):</strong> Let $a_1 = \sqrt{2}$ and $a_{n+1} = \sqrt{2 + a_n}$ for all $n \in \mathbb{N}$. Prove $\{a_n\}$ converges and find its limit.</li>
        <li><strong>Implicit inequality (2025–26 Q1f [7 marks]):</strong> Let $\{b_n\}$ satisfy $0 < b_n < 1$ and $(1 - b_n)b_{n+1} > \frac{1}{4}$ for all $n \in \mathbb{N}$. Prove $\{b_n\}$ is non-decreasing, prove it converges, and find $\lim_{n\to\infty} b_n$.</li>
      </ol>`,
      questionZh: String.raw`<p>运用<strong>单调收敛定理三步模板</strong>，完整求解以下两类真题母题：</p>
      <ol>
        <li><strong>显式递推型（2024–25 Q1f [6 分]）：</strong>设 $a_1 = \sqrt{2}$，且 $a_{n+1} = \sqrt{2 + a_n}$（$\forall n \in \mathbb{N}$）。判断收敛性并求极限。</li>
        <li><strong>隐式不等式型（2025–26 Q1f [7 分]）：</strong>设数列 $\{b_n\}$ 对一切 $n \in \mathbb{N}$ 满足 $0 < b_n < 1$ 且 $(1 - b_n)b_{n+1} > \frac{1}{4}$。证明 $\{b_n\}$ 非减、收敛，并求 $\lim_{n\to\infty} b_n$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> In both problems, examiners allocate separate marks to (1) monotonicity, (2) boundedness + MCT existence, and (3) passing the limit through the relation (using bounds or completing the square to pin down a unique value).</p>
      <ol>
        <li><strong>Part 1 ($a_1 = \sqrt{2},\ a_{n+1} = \sqrt{2 + a_n}$):</strong>
          <ul>
            <li><em>Step 1 (Boundedness $0 < a_n < 2$ by induction):</em> Base case: $0 < \sqrt{2} < 2$. If $0 < a_k < 2$, then $2 < 2 + a_k < 4$, so $0 < \sqrt{2} < a_{k+1} = \sqrt{2 + a_k} < 2$. Hence $0 < a_n < 2$ for all $n \in \mathbb{N}$.</li>
            <li><em>Step 2 (Monotonicity &amp; MCT):</em> Because $a_n > 0$ and $a_n < 2$,
            $$a_{n+1} - a_n = \sqrt{2 + a_n} - a_n = \frac{2 + a_n - a_n^2}{\sqrt{2 + a_n} + a_n} = \frac{(2 - a_n)(a_n + 1)}{\sqrt{2 + a_n} + a_n} > 0.$$
            Thus $\{a_n\}$ is strictly increasing and bounded above by $2$. By Theorem 14 (MCT), $L := \lim_{n\to\infty} a_n \in \mathbb{R}$ exists, with $\sqrt{2} \le L \le 2$.</li>
            <li><em>Step 3 (Limit equation):</em> Squaring $a_{n+1} = \sqrt{2 + a_n}$ gives $a_{n+1}^2 = 2 + a_n$. Letting $n \to \infty$ (Theorem 12 &amp; Theorem 17) yields $L^2 = 2 + L \iff (L - 2)(L + 1) = 0$. Since $L \ge \sqrt{2} > 0$, $L = -1$ is excluded, so $\lim_{n\to\infty} a_n = 2$.</li>
          </ul>
        </li>
        <li><strong>Part 2 ($0 < b_n < 1,\ (1 - b_n)b_{n+1} > \frac{1}{4}$):</strong>
          <ul>
            <li><em>Step 1 (Non-decreasing via completing the square):</em> Since $1 - b_n > 0$, dividing by $1 - b_n$ gives $b_{n+1} > \frac{1}{4(1 - b_n)}$. Subtracting $b_n$ yields
            $$b_{n+1} - b_n > \frac{1}{4(1 - b_n)} - b_n = \frac{1 - 4b_n + 4b_n^2}{4(1 - b_n)} = \frac{(2b_n - 1)^2}{4(1 - b_n)} \ge 0.$$
            Hence $b_{n+1} > b_n$ (strictly increasing, and in particular non-decreasing) for all $n \in \mathbb{N}$.</li>
            <li><em>Step 2 (Existence via MCT):</em> Since $\{b_n\}$ is non-decreasing and bounded above by $1$ (given $0 < b_n < 1$), Theorem 14 (MCT) guarantees $B := \lim_{n\to\infty} b_n \in \mathbb{R}$ exists, with $0 < b_1 \le B \le 1$.</li>
            <li><em>Step 3 (Limit value via Order Preservation):</em> Passing to the limit as $n \to \infty$ in $(1 - b_n)b_{n+1} > \frac{1}{4}$ (using Theorem 12 and Corollary 3, noting strict $>$ weakens to $\ge$ in the limit!) gives
            $$(1 - B)B \ge \frac{1}{4} \iff B^2 - B + \frac{1}{4} \le 0 \iff \left(B - \frac{1}{2}\right)^2 \le 0.$$
            Since a real square is non-negative, $\left(B - \frac{1}{2}\right)^2 = 0$, forcing $B = \frac{1}{2}$. <em>(Sanity check: $b_n = \frac{1}{2} - 2^{-(n+1)}$ explicitly satisfies all hypotheses!)</em> $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>两题严格按考官三步踩分点书写：① 证单调性；② 证有界性并明确引用 MCT 得极限存在；③ 令 $n \to \infty$ 求解方程或不等式并利用界锁定唯一值。</p>
      <ol>
        <li><strong>第 1 题（$a_1 = \sqrt{2},\ a_{n+1} = \sqrt{2 + a_n}$）：</strong>
          <ul>
            <li><em>第一步（归纳法证 $0 < a_n < 2$）：</em>$a_1 = \sqrt{2} \in (0, 2)$；若 $0 < a_k < 2$，则 $2 < 2 + a_k < 4 \implies 0 < \sqrt{2} < a_{k+1} < 2$。故对一切 $n$ 有 $0 < a_n < 2$。</li>
            <li><em>第二步（单调性与 MCT）：</em>由 $0 < a_n < 2$ 作差有理化：
            $$a_{n+1} - a_n = \frac{2 + a_n - a_n^2}{\sqrt{2 + a_n} + a_n} = \frac{(2 - a_n)(a_n + 1)}{\sqrt{2 + a_n} + a_n} > 0,$$
            故 $\{a_n\}$ 严格递增且有上界 $2$。由定理 14（MCT）知有限极限 $L := \lim_{n\to\infty} a_n$ 存在，且 $\sqrt{2} \le L \le 2$。</li>
            <li><em>第三步（极限方程）：</em>对 $a_{n+1}^2 = 2 + a_n$ 两边令 $n \to \infty$，由定理 12 与定理 17 得 $L^2 = 2 + L \iff (L - 2)(L + 1) = 0$。因 $L \ge \sqrt{2} > 0$ 舍去 $-1$，故 $\lim_{n\to\infty} a_n = 2$。</li>
          </ul>
        </li>
        <li><strong>第 2 题（$0 < b_n < 1,\ (1 - b_n)b_{n+1} > \frac{1}{4}$）：</strong>
          <ul>
            <li><em>第一步（配方法证单调非减）：</em>因 $1 - b_n > 0$，两边同除以 $1 - b_n$ 得 $b_{n+1} > \frac{1}{4(1 - b_n)}$，故
            $$b_{n+1} - b_n > \frac{1}{4(1 - b_n)} - b_n = \frac{(2b_n - 1)^2}{4(1 - b_n)} \ge 0,$$
            于是 $b_{n+1} > b_n$，数列严格递增（从而非减）。</li>
            <li><em>第二步（有界性与 MCT）：</em>由已知 $b_n < 1$ 知 $\{b_n\}$ 非减且有上界 $1$，依定理 14（MCT）知极限 $B := \lim_{n\to\infty} b_n \in [b_1, 1]$ 存在。</li>
            <li><em>第三步（保序性求极限值）：</em>在 $(1 - b_n)b_{n+1} > \frac{1}{4}$ 两边令 $n \to \infty$，由极限乘法法则与保序性（推论 3，注意严格大于取极限后变为 $\ge$）得
            $$(1 - B)B \ge \frac{1}{4} \iff \left(B - \frac{1}{2}\right)^2 \le 0,$$
            由于实数平方非负，立得 $B = \frac{1}{2}$。<em>（非空性校验：$b_n = \frac{1}{2} - 2^{-(n+1)}$ 严格满足全部题设条件！）</em> $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`In Part 2, notice how strict $>$ in $(1 - b_n)b_{n+1} > 1/4$ becomes $\ge$ after taking limits—never claim $(1-B)B > 1/4$ (which is impossible!). Completing the square $(2b_n - 1)^2 \ge 0$ is the cleanest exam move.`,
      keyPointZh: String.raw`第 2 题中严格不等号 $>$ 取极限后必须变为 $\ge$，否则 $(1-B)B > 1/4$ 会出现矛盾；通过配方化出 $(2b_n - 1)^2 \ge 0$ 与 $(B - 1/2)^2 \le 0$ 是最利落的满分写法。`
    },
    {
      id: "sas-ch3-ex6",
      sourceEn: "Exam-Linked Drill (2025–26 Q1d & Notes Sec. 2.9, 2.12) — Computing limsup & liminf on Oscillatory / Unbounded Sequences",
      sourceZh: "真题直通训练（2025–26 Q1d 与讲义 2.9、2.12 节）—— 振荡与无界数列的上下极限精算",
      questionEn: String.raw`<p>Find $\limsup_{n\to\infty}$ and $\liminf_{n\to\infty}$ with full justification for each of the following sequences:</p>
      <ol>
        <li>$a_n = n\pi \cos(n\pi)$ (2025–26 Q1d [3 marks]);</li>
        <li>$b_n = (-1)^n \left(2 + \frac{3}{n}\right) + \sin\!\left(\frac{n\pi}{2}\right)$;</li>
        <li>$c_n = \left(1 + \frac{(-1)^n}{n}\right)^n$.</li>
      </ol>`,
      questionZh: String.raw`<p>严格计算下列各数列的上极限（$\limsup$）与下极限（$\liminf$），并说明理由：</p>
      <ol>
        <li>$a_n = n\pi \cos(n\pi)$（2025–26 Q1d [3 分]）；</li>
        <li>$b_n = (-1)^n \left(2 + \frac{3}{n}\right) + \sin\!\left(\frac{n\pi}{2}\right)$；</li>
        <li>$c_n = \left(1 + \frac{(-1)^n}{n}\right)^n$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Partition $\mathbb{N}$ into a finite number of residue classes (mod $2$ or mod $4$) on which every periodic factor becomes constant; every subsequence must visit at least one residue class infinitely often, so the set of all subsequential limits is simply the finite set of class limits!</p>
      <ol>
        <li><strong>(a) $a_n = n\pi \cos(n\pi) = (-1)^n n\pi$:</strong>
          <ul>
            <li>For even indices $n = 2k$, $a_{2k} = 2k\pi \to \infty$, so $\{a_n\}$ is unbounded above; by Theorem 21, $\limsup_{n\to\infty} a_n = \infty$.</li>
            <li>For odd indices $n = 2k - 1$, $a_{2k-1} = -(2k - 1)\pi \to -\infty$, so $\{a_n\}$ is unbounded below; by Theorem 21, $\liminf_{n\to\infty} a_n = -\infty$.</li>
          </ul>
        </li>
        <li><strong>(b) $b_n = (-1)^n\left(2 + \frac{3}{n}\right) + \sin\!\left(\frac{n\pi}{2}\right)$:</strong> Both $(-1)^n$ and $\sin(n\pi/2)$ have period $4$, so split $\mathbb{N}$ into four exhaustive subsequences ($k \in \mathbb{N}$, or $k \ge 0$ for $4k+1, 4k+2, 4k+3$):
          <ul>
            <li>$n = 4k$: $(-1)^{4k} = 1,\ \sin(2k\pi) = 0 \implies b_{4k} = 2 + \frac{3}{4k} \to 2$.</li>
            <li>$n = 4k + 1$: $(-1)^{4k+1} = -1,\ \sin(2k\pi + \frac{\pi}{2}) = 1 \implies b_{4k+1} = -\left(2 + \frac{3}{4k+1}\right) + 1 \to -1$.</li>
            <li>$n = 4k + 2$: $(-1)^{4k+2} = 1,\ \sin(2k\pi + \pi) = 0 \implies b_{4k+2} = 2 + \frac{3}{4k+2} \to 2$.</li>
            <li>$n = 4k + 3$: $(-1)^{4k+3} = -1,\ \sin(2k\pi + \frac{3\pi}{2}) = -1 \implies b_{4k+3} = -\left(2 + \frac{3}{4k+3}\right) - 1 \to -3$.</li>
          </ul>
          Because these four classes partition $\mathbb{N}$, any convergent subsequence must contain infinitely many indices from at least one class (Pigeonhole Principle), so its limit lies in $\{-3, -1, 2\}$. Hence $\limsup_{n\to\infty} b_n = 2$ and $\liminf_{n\to\infty} b_n = -3$.</li>
        <li><strong>(c) $c_n = \left(1 + \frac{(-1)^n}{n}\right)^n$:</strong> Split by parity:
          <ul>
            <li>$n = 2k$: $c_{2k} = \left(1 + \frac{1}{2k}\right)^{2k} \to e$ (subsequence of $(1 + 1/m)^m$, Definition 18 &amp; Theorem 17).</li>
            <li>$n = 2k - 1$ ($k \ge 2$): $c_{2k-1} = \left(1 - \frac{1}{2k-1}\right)^{2k-1} = \left(\frac{2k-2}{2k-1}\right)^{2k-1} = \left[\left(1 + \frac{1}{2k-2}\right)^{2k-2}\right]^{-1}\left(1 + \frac{1}{2k-2}\right)^{-1} \to e^{-1} \cdot 1 = e^{-1}$.</li>
          </ul>
          Since even and odd integers exhaust $\mathbb{N}$, the only subsequential limits are $e$ and $e^{-1}$, so $\limsup_{n\to\infty} c_n = e$ and $\liminf_{n\to\infty} c_n = e^{-1}$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>按周期项的最小公倍周期将自然数集 $\mathbb{N}$ 划分为有限个同余类（如模 $2$ 或模 $4$）；由抽屉原理，任何子列必含某一同余类中的无穷多项，因此全部子列极限恰好就是这有限条同余子列的极限集合。</p>
      <ol>
        <li><strong>（a）$a_n = n\pi\cos(n\pi) = (-1)^n n\pi$：</strong>
          <ul>
            <li>偶子列 $a_{2k} = 2k\pi \to \infty$，说明 $\{a_n\}$ 无上界，由定理 21 得 $\limsup_{n\to\infty} a_n = \infty$；</li>
            <li>奇子列 $a_{2k-1} = -(2k-1)\pi \to -\infty$，说明 $\{a_n\}$ 无下界，由定理 21 得 $\liminf_{n\to\infty} a_n = -\infty$。</li>
          </ul>
        </li>
        <li><strong>（b）$b_n = (-1)^n\left(2 + \frac{3}{n}\right) + \sin\!\left(\frac{n\pi}{2}\right)$：</strong>两项的最小公倍周期为 $4$，将 $\mathbb{N}$ 分为 4 个互补子列：
          <ul>
            <li>$n = 4k$：$b_{4k} = 2 + \frac{3}{4k} \to 2$；</li>
            <li>$n = 4k + 1$：$b_{4k+1} = -\left(2 + \frac{3}{4k+1}\right) + 1 \to -1$；</li>
            <li>$n = 4k + 2$：$b_{4k+2} = 2 + \frac{3}{4k+2} \to 2$；</li>
            <li>$n = 4k + 3$：$b_{4k+3} = -\left(2 + \frac{3}{4k+3}\right) - 1 \to -3$。</li>
          </ul>
          因为四类完全覆盖 $\mathbb{N}$，任一收敛子列必落在至少一类中无穷多次，从而子列极限全体为 $\{-3, -1, 2\}$，故 $\limsup_{n\to\infty} b_n = 2$，$\liminf_{n\to\infty} b_n = -3$。</li>
        <li><strong>（c）$c_n = \left(1 + \frac{(-1)^n}{n}\right)^n$：</strong>按奇偶拆分为互补两列：
          <ul>
            <li>偶子列 $c_{2k} = \left(1 + \frac{1}{2k}\right)^{2k} \to e$（定义 18 与定理 17）；</li>
            <li>奇子列 $c_{2k-1} = \left(1 - \frac{1}{2k-1}\right)^{2k-1} = \left[\left(1 + \frac{1}{2k-2}\right)^{2k-2}\right]^{-1}\left(1 + \frac{1}{2k-2}\right)^{-1} \to e^{-1}$。</li>
          </ul>
          因奇偶自然数穷尽 $\mathbb{N}$，全部子列极限仅为 $\{e^{-1}, e\}$，故 $\limsup_{n\to\infty} c_n = e$，$\liminf_{n\to\infty} c_n = e^{-1}$。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Always state explicitly that your chosen subsequences partition $\mathbb{N}$ (or bound all remaining indices)—merely computing two subsequential limits proves $\limsup \ge M$ and $\liminf \le m$, whereas covering all of $\mathbb{N}$ proves equality!`,
      keyPointZh: String.raw`写答卷时务必点明“所选有限条子列已完整划分 $\mathbb{N}$”：只算两条子列极限只能说明 $\limsup \ge M$、$\liminf \le m$，说明穷尽全体下标才真正证明取等号。`
    }
  ],

  /* ==========================================================================
   * Exam Patterns (4 High-Frequency J1SAS Patterns with Examiner Feedback)
   * ======================================================================== */
  examPatterns: [
    {
      titleEn: "Pattern 1: 3-Step MCT for Recursive/Inequality Sequences & Proving MCT from Scratch",
      titleZh: "题型一：递推/不等式数列 MCT 三步模板，及从确界原理直证 MCT",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>Exam appearances:</strong> 2023–24 Q2(f) [2 marks], 2024–25 Q1(f) [6 marks], 2025–26 Q1(f) [7 marks] — tested in <em>every</em> single exam paper!</li>
        <li><strong>Examiner Error Diagnosis #1 (2023–24 Q2f):</strong>
          <ul>
            <li><em>Common mistake:</em> Quoting "by the Monotone Convergence Theorem, $\{a_n\}$ converges" when asked to prove that an increasing bounded-above sequence converges.</li>
            <li><em>Why it gets 0 marks:</em> That is circular—the question is literally asking for the proof of Theorem 14!</li>
            <li><em>Correct method:</em> Invoke the Completeness Axiom to define $L := \sup \{a_n : n \in \mathbb{N}\}$, use $L - \varepsilon$ not being an upper bound to find $a_N > L - \varepsilon$, and chain $L - \varepsilon < a_N \le a_n \le L < L + \varepsilon$ for $n \ge N$.</li>
          </ul>
        </li>
        <li><strong>Examiner Error Diagnosis #2 (2025–26 Q1f):</strong>
          <ul>
            <li><em>Common mistake:</em> Computing only the limiting value $L$ (or proving monotonicity without stating boundedness + MCT) so 1–2 of the 3 marked parts go missing.</li>
            <li><em>Correct method:</em> Always structure the answer with three labeled paragraphs: (1) Monotonicity ($a_{n+1} - a_n$ via rationalization, induction, or completing the square); (2) Boundedness + explicit citation of MCT to assert $L \in \mathbb{R}$ exists; (3) Substitute $L$ into the limit equation/inequality and verify bounds eliminate extraneous roots.</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>真题分布：</strong>2023–24 Q2(f) [2 分]、2024–25 Q1(f) [6 分]、2025–26 Q1(f) [7 分] —— 连续三年必考重头戏！</li>
        <li><strong>考官错解诊断一（2023–24 Q2f）：</strong>
          <ul>
            <li><em>常见错误：</em>题目要求证明“递增有上界数列收敛”时，直接写“由单调收敛定理知收敛”。</li>
            <li><em>为什么失分：</em>循环论证——题目考查的正是定理 14 本身的证明。</li>
            <li><em>正确写法：</em>由实数完备性令 $L := \sup \{a_n : n \in \mathbb{N}\}$，利用 $L - \varepsilon$ 非上界找到 $a_N > L - \varepsilon$，再由单调性推出对一切 $n \ge N$ 有 $L - \varepsilon < a_N \le a_n \le L < L + \varepsilon$。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断二（2025–26 Q1f）：</strong>
          <ul>
            <li><em>常见错误：</em>未证极限存在就直接把 $a_n, a_{n+1}$ 换成 $L$ 解方程，或漏写单调性、有界性/MCT、求值三步中的某一步。</li>
            <li><em>正确写法：</em>固定分段写清三步：① 单调性（作差有理化、归纳或配方）；② 有界性并明文引用 MCT 得 $L \in \mathbb{R}$ 存在；③ 取极限求解并用上下界剔除增根。</li>
          </ul>
        </li>
      </ul>`
    },
    {
      titleEn: "Pattern 2: e-Type Exponential Limits & Rate-Matching Checks",
      titleZh: "题型二：自然常数 e 型指数极限与阶数匹配检查",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>Exam appearances:</strong> 2023–24 Q1(c)(ii) [part of 6 marks], 2025–26 Q1(c) [4 marks].</li>
        <li><strong>Examiner Error Diagnosis (2025–26 Q1c &amp; 2023–24 Q1c(ii)):</strong>
          <ul>
            <li><em>Common mistake:</em> Forgetting $\lim_{m\to\infty}(1 + 1/m)^m = e$, or mechanically outputting $e$ whenever a $1^\infty$ form appears (writing $(1 + 1/n^2)^n \to e$ instead of $1$).</li>
            <li><em>Correct method:</em> Rewrite rational bases $\frac{an + b}{an + c}$ as reciprocal shifts of $(1 + 1/m)$ or telescoping products of consecutive $(1 + 1/(n+j))$ factors, separate the exact power $m$ from the constant remainder exponent, and check whether the base perturbation $1/g(n)$ matches the exponent $h(n)$ (if $h(n)/g(n) \to 0$, squeeze to $1$ using $1 \le (1 + 1/g(n))^{h(n)} < 4^{h(n)/g(n)}$ or $(1 + 1/n^2)^n = [(1+1/n^2)^{n^2}]^{1/n} < e^{1/n} \to 1$).</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>真题分布：</strong>2023–24 Q1(c)(ii) [合占 6 分]、2025–26 Q1(c) [4 分]。</li>
        <li><strong>考官错解诊断（2025–26 Q1c 与 2023–24 Q1c(ii)）：</strong>
          <ul>
            <li><em>常见错误：</em>忘记 $(1 + 1/m)^m \to e$ 定义，或见到 $1^\infty$ 型不核对阶数就盲目写 $e$（如将 $(1 + 1/n^2)^n$ 误算成 $e$）。</li>
            <li><em>正确写法：</em>先将底数化为 $(1 + 1/m)$ 的倒数或相邻连乘裂项，把指数拆出与分母匹配的整数倍 $m$ 与余项常数；若底数微扰 $1/n^2$ 远小于指数倒数 $1/n$，立刻用 $(1+1/n^2)^n = [(1+1/n^2)^{n^2}]^{1/n} < 4^{1/n} \to 1$ 夹逼得 $1$。</li>
          </ul>
        </li>
      </ul>`
    },
    {
      titleEn: "Pattern 3: Stolz–Cesaro Theorem & Lemma 5 for Sum/Factorial Limits",
      titleZh: "题型三：施托尔茨（Stolz）定理与引理 5 处理求和/阶乘极限",
      freq: "★★★★☆",
      descEn: String.raw`<ul>
        <li><strong>Exam appearances:</strong> 2023–24 Q2(c) [4 marks], 2024–25 Q1(g) [2 marks], 2025–26 Q1(e) [5 marks].</li>
        <li><strong>Examiner Error Diagnosis (2023–24 Q2c &amp; 2025–26 Q1e):</strong>
          <ul>
            <li><em>Common mistake:</em> Trying to sum $\sum_{k=1}^n \frac{1}{k}$ or $\sum_{k=1}^n \frac{1}{\sqrt{k}}$ in closed form, or quoting Stirling's formula (not proved in J1SAS) for $\frac{n}{(n!)^{1/n}}$.</li>
            <li><em>Correct method:</em> For $\frac{\sum_{k=1}^n c_k}{y_n}$ where $y_n$ is strictly increasing to $\infty$, state both denominator conditions and apply <strong>Stolz's theorem (Theorem 16)</strong>—then pair with Lemma 4 (if $y_n = \ln n$) or conjugate rationalization (if $y_n = \sqrt{n}$ or $n^{3/2}$). For $(c_n)^{1/n}$ with factorials, apply <strong>Lemma 5</strong> directly to $\frac{c_{n+1}}{c_n}$.</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>真题分布：</strong>2023–24 Q2(c) [4 分]、2024–25 Q1(g) [2 分]、2025–26 Q1(e) [5 分]。</li>
        <li><strong>考官错解诊断（2023–24 Q2c 与 2025–26 Q1e）：</strong>
          <ul>
            <li><em>常见错误：</em>徒劳寻找 $\sum_{k=1}^n \frac{1}{k}$ 或 $\sum_{k=1}^n \frac{1}{\sqrt{k}}$ 的闭式和，或在 $\frac{n}{(n!)^{1/n}}$ 中引用课内未证的斯特林公式。</li>
            <li><em>正确写法：</em>见到“前 $n$ 项和除以严格递增趋无穷的分母 $y_n$”，先明文验证 $y_n$ 严格递增且 $y_n \to \infty$，再用<strong>定理 16（Stolz）</strong>消去求和号（配引理 4 或共轭有理化）；见到含阶乘的 $n$ 次根号，直接用<strong>引理 5</strong> 化为相邻比值极限。</li>
          </ul>
        </li>
      </ul>`
    },
    {
      titleEn: "Pattern 4: Subsequences, Cauchy Criterion (vs. Adjacent-Step Trap) & limsup/liminf",
      titleZh: "题型四：双子列判散、柯西准则（避开相邻差陷阱）与上下极限计算",
      freq: "★★★★☆",
      descEn: String.raw`<ul>
        <li><strong>Exam appearances:</strong> 2023–24 Q1(d) [5 marks], 2023–24 Q2(e) [3 marks], 2024–25 Q1(e) [3 marks], 2025–26 Q1(d) [3 marks] (plus $\limsup$ inside 2024–25 Q2(h) [6 marks]).</li>
        <li><strong>Checklist for Full Marks:</strong>
          <ul>
            <li><em>Divergence of periodic/oscillating sequences:</em> Exhibit two explicit strictly increasing index sequences $n_k, m_k$ with $a_{n_k} \to L_1 \neq L_2 \leftarrow a_{m_k}$ and cite Theorem 17.</li>
            <li><em>Cauchy proofs (2024–25 Q1e):</em> Assume $m > n \ge N$, bound $|a_m - a_n|$ by a geometric tail $\sum_{k=n+1}^m r^k < \frac{r^{n+1}}{1-r} \le \frac{r^{N+1}}{1-r} < \varepsilon$, and note symmetry in $m, n$.</li>
            <li><em>Disproving $|a_{n+1} - a_n| \to 0 \Rightarrow$ Cauchy (2023–24 Q2e):</em> Give $H_n = \sum_{k=1}^n \frac{1}{k}$ (with $|H_{2n}-H_n| \ge 1/2$) or $a_n = \sqrt{n}$.</li>
            <li><em>$\limsup$/$\liminf$ (2025–26 Q1d):</em> Check unboundedness first ($\limsup = \infty$ or $\liminf = -\infty$); for bounded periodic-perturbation sequences, partition $\mathbb{N}$ into residue classes so no hidden subsequential limit can exist.</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>真题分布：</strong>2023–24 Q1(d) [5 分]、2023–24 Q2(e) [3 分]、2024–25 Q1(e) [3 分]、2025–26 Q1(d) [3 分]（且 $\limsup$ 直接用于 2024–25 Q2(h) [6 分]）。</li>
        <li><strong>满分核对清单：</strong>
          <ul>
            <li><em>振荡判散：</em>显式写出两条严格递增下标 $n_k, m_k$，算出不同极限 $L_1 \neq L_2$ 并引用定理 17。</li>
            <li><em>柯西准则证明（2024–25 Q1e）：</em>先设 $m > n \ge N$，将 $|a_m - a_n|$ 放缩为收敛等比尾和并给出显式 $N$，再由 $m, n$ 对称性收尾。</li>
            <li><em>证伪相邻差命题（2023–24 Q2e）：</em>首选反例 $H_n = \sum_{k=1}^n \frac{1}{k}$（配 $|H_{2n}-H_n| \ge 1/2$）或 $a_n = \sqrt{n}$。</li>
            <li><em>上下极限计算（2025–26 Q1d）：</em>先判是否有上下界（无上界即 $\limsup = \infty$，无下界即 $\liminf = -\infty$）；有界振荡列须用有限个同余类完全划分 $\mathbb{N}$。</li>
          </ul>
        </li>
      </ul>`
    }
  ],

  /* ==========================================================================
   * Practice Questions (sas-ch3-q1 .. sas-ch3-q14: 4 easy, 7 medium, 3 hard)
   * ======================================================================== */
  practiceQuestions: [
    /* ---------- EASY (q1–q4) ---------- */
    {
      id: "sas-ch3-q1",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Adapted exercise · Sec. 2.6 Monotonicity & Boundedness Logic",
      sourceTagZh: "改编例题 · 2.6 节单调性与有界性逻辑辨析",
      questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong> for a real sequence $\{a_n\}$, justifying every answer with a theorem or counterexample:</p>
      <ol>
        <li>Every bounded sequence is convergent.</li>
        <li>Every convergent sequence is monotone.</li>
        <li>Every non-increasing sequence that is bounded below is convergent.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列关于实数列 $\{a_n\}$ 的三个命题是<strong>真（True）</strong>还是<strong>假（False）</strong>，每问须给出对应定理或具体反例：</p>
      <ol>
        <li>任意有界数列均收敛。</li>
        <li>任意收敛数列均单调。</li>
        <li>任意有下界的非增数列均收敛。</li>
      </ol>`,
      hintEn: String.raw`Test (1) and (2) using simple alternating sequences involving $(-1)^n$; for (3), check whether a non-increasing sequence already has an automatic upper bound before applying Theorem 14.`,
      hintZh: String.raw`对（1）（2）尝试含 $(-1)^n$ 的简单交错数列；对（3）注意非增数列的首项天然给出上界，再对照定理 14。`,
      answerShortEn: String.raw`(1) False (counterexample $(-1)^n$); (2) False (counterexample $(-1)^n/n$); (3) True (bounded above by $a_1$ and bounded below by hypothesis, so convergent by Theorem 14).`,
      answerShortZh: String.raw`（1）假（反例 $(-1)^n$）；（2）假（反例 $(-1)^n/n$）；（3）真（首项 $a_1$ 为上界且题设有下界，由定理 14 收敛）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Theorem 14 (MCT) links convergence and boundedness <em>only under the hypothesis of monotonicity</em>; dropping monotonicity breaks (1) and reversing MCT breaks (2).</p>
      <ol>
        <li><strong>False.</strong> Consider $a_n = (-1)^n$. Then $|a_n| = 1$ for all $n \in \mathbb{N}$ (so $\{a_n\}$ is bounded), yet $a_{2k} = 1 \to 1 \neq -1 \leftarrow a_{2k-1}$, so $\{a_n\}$ diverges by Theorem 17 (Example 31).</li>
        <li><strong>False.</strong> Consider $a_n = \frac{(-1)^n}{n}$. Since $|a_n - 0| = \frac{1}{n} \to 0$, $\{a_n\}$ converges to $0$, yet $a_1 = -1 < \frac{1}{2} = a_2 > -\frac{1}{3} = a_3$, so it is neither non-decreasing nor non-increasing.</li>
        <li><strong>True.</strong> Because $\{a_n\}$ is non-increasing, $a_n \le a_1$ for every $n \in \mathbb{N}$, so $a_1$ is automatically an upper bound. Combined with the given lower bound $m \le a_n$, $\{a_n\}$ is bounded (both above and below) and monotone, hence convergent by Theorem 14 (Monotone Convergence Theorem). $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> A non-decreasing sequence only needs an <em>upper</em> bound (since $a_1$ bounds it below), and a non-increasing sequence only needs a <em>lower</em> bound (since $a_1$ bounds it above).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>单调收敛定理（定理 14）只在<strong>单调</strong>前提下将“有界”与“收敛”等价起来；缺少单调性则（1）错，强行要求收敛必单调则（2）错。</p>
      <ol>
        <li><strong>假。</strong>反例 $a_n = (-1)^n$：对一切 $n$ 有 $|a_n| = 1$（有界），但偶子列趋于 $1$、奇子列趋于 $-1$，由定理 17（例 31）发散。</li>
        <li><strong>假。</strong>反例 $a_n = \frac{(-1)^n}{n}$：$|a_n| = \frac{1}{n} \to 0$ 故收敛于 $0$，但 $a_1 = -1 < a_2 = \frac{1}{2} > a_3 = -\frac{1}{3}$，不单调。</li>
        <li><strong>真。</strong>因 $\{a_n\}$ 非增，故对一切 $n \in \mathbb{N}$ 恒有 $a_n \le a_1$，即 $a_1$ 天然是上界；结合题设下界知 $\{a_n\}$ 有界且单调，由定理 14（MCT）必收敛。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>非减数列只需证有上界（下界自动为 $a_1$），非增数列只需证有下界（上界自动为 $a_1$）。</p>`
    },
    {
      id: "sas-ch3-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted exercise · Sec. 2.7 e-Type Limits (2023–24 Q1c(ii) & 2025–26 Q1c Style)",
      sourceTagZh: "改编例题 · 2.7 节自然常数 e 型极限与阶数辨析（仿 2023–24 Q1c(ii) 与 2025–26 Q1c）",
      questionEn: String.raw`<p>Compute the following two limits as $n \to \infty$, justifying every step rigorously from Definition 18 and elementary limit theorems:</p>
      <ol>
        <li>$\displaystyle \lim_{n\to\infty}\left(1 - \frac{3}{n}\right)^{2n + 5}$ (for $n \ge 4$);</li>
        <li>$\displaystyle \lim_{n\to\infty}\left(1 + \frac{2}{n^2}\right)^{3n}$.</li>
      </ol>`,
      questionZh: String.raw`<p>仅借助定义 18 与初等数列极限法则，严格计算以下两个极限（$n \to \infty$）：</p>
      <ol>
        <li>$\displaystyle \lim_{n\to\infty}\left(1 - \frac{3}{n}\right)^{2n + 5}$（$n \ge 4$）；</li>
        <li>$\displaystyle \lim_{n\to\infty}\left(1 + \frac{2}{n^2}\right)^{3n}$。</li>
      </ol>`,
      hintEn: String.raw`For (1), factor $\frac{n - 3}{n} = \frac{n - 3}{n - 2}\cdot\frac{n - 2}{n - 1}\cdot\frac{n - 1}{n}$ so each factor is the reciprocal of $(1 + 1/m)$; for (2), compare $\left(1 + \frac{2}{n^2}\right)^{3n}$ with $\left(\left(1 + \frac{1}{n^2}\right)^{n^2}\right)^{6/n}$ and use Theorem 15's upper bound $(1 + 1/m)^m < 4$ with the Sandwich Theorem.`,
      hintZh: String.raw`第（1）问把 $\frac{n - 3}{n}$ 裂项为 $\frac{n - 3}{n - 2}\cdot\frac{n - 2}{n - 1}\cdot\frac{n - 1}{n}$，每项化为 $(1 + 1/m)^{-1}$；第（2）问注意底数增量是 $2/n^2$ 而指数仅为 $3n$，结合定理 15 的上界 $(1 + 1/m)^m < 4$ 与夹逼定理求极限。`,
      answerShortEn: String.raw`(1) $e^{-6}$; (2) $1$.`,
      answerShortZh: String.raw`（1）$e^{-6}$；（2）$1$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Use telescoping fractions to reduce rational $e$-type bases cleanly to standard $(1 + 1/m)^m \to e$ blocks, and use the Sandwich Theorem whenever the exponent grows strictly slower than the reciprocal of the inner perturbation.</p>
      <ol>
        <li><strong>Part (1):</strong> For $n \ge 4$, write $1 - \frac{3}{n} = \frac{n - 3}{n} = \frac{n - 3}{n - 2}\cdot\frac{n - 2}{n - 1}\cdot\frac{n - 1}{n}$. Notice that for each shift $j \in \{1, 2, 3\}$,
        $$\left(\frac{n - j}{n - j + 1}\right)^{2n + 5} = \left(1 + \frac{1}{n - j}\right)^{-(2n + 5)} = \left[\left(1 + \frac{1}{n - j}\right)^{n - j}\right]^{-2} \left(1 + \frac{1}{n - j}\right)^{-(2j + 5)}.$$
        Setting $m = n - j \to \infty$, Definition 18 and Theorem 17 give $(1 + 1/m)^m \to e$, while $(1 + 1/m)^{-(2j + 5)} \to 1$. Hence each of the three factors converges to $e^{-2}$. By the Product Law (Theorem 12),
        $$\lim_{n\to\infty}\left(1 - \frac{3}{n}\right)^{2n + 5} = e^{-2} \cdot e^{-2} \cdot e^{-2} = e^{-6}.$$</li>
        <li><strong>Part (2):</strong> Observe $1 + \frac{2}{n^2} \le \left(1 + \frac{1}{n^2}\right)^2$ for all $n \in \mathbb{N}$ (since $(1 + 1/n^2)^2 = 1 + 2/n^2 + 1/n^4$). Raising to the $3n$ power gives
        $$1 \le \left(1 + \frac{2}{n^2}\right)^{3n} \le \left(1 + \frac{1}{n^2}\right)^{6n} = \left[\left(1 + \frac{1}{n^2}\right)^{n^2}\right]^{6/n}.$$
        By Theorem 15, $\left(1 + \frac{1}{n^2}\right)^{n^2} < e < 4$ for all $n \in \mathbb{N}$, so $1 \le \left(1 + \frac{2}{n^2}\right)^{3n} < (4^6)^{1/n}$. Since $a^{1/n} \to 1$ for every $a > 0$ (Chapter 2, post-Example 25), the Sandwich Theorem (Theorem 13) yields $\lim_{n\to\infty}\left(1 + \frac{2}{n^2}\right)^{3n} = 1$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Never guess $e$ blindly from "$1^\infty$": always check the product of the perturbation ($\alpha/n^p$) and the exponent ($\beta n^q$). When $p = q$ you get $e^{\alpha\beta}$; when $p > q$ you get $1$ via the Sandwich Theorem.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>用连乘裂项把整数步长的 $e$ 型极限无漏洞地归结为标准 $(1+1/m)^m \to e$；当底数微扰阶数高于指数倒数时，利用 $(1+1/m)^m < 4$ 与 $a^{1/n} \to 1$ 夹逼得 $1$。</p>
      <ol>
        <li><strong>第（1）问：</strong>对 $n \ge 4$，将底数裂项为 $1 - \frac{3}{n} = \frac{n-3}{n} = \frac{n-3}{n-2}\cdot\frac{n-2}{n-1}\cdot\frac{n-1}{n}$。对每个 $j \in \{1, 2, 3\}$，
        $$\left(\frac{n - j}{n - j + 1}\right)^{2n + 5} = \left(1 + \frac{1}{n - j}\right)^{-(2n + 5)} = \left[\left(1 + \frac{1}{n - j}\right)^{n - j}\right]^{-2}\left(1 + \frac{1}{n - j}\right)^{-(2j + 5)}.$$
        令 $m = n - j$，由定义 18 与定理 17 知 $(1+1/m)^m \to e$，余项因子趋于 $1$，故三个因子各自趋于 $e^{-2}$。由乘法法则（定理 12）得原极限为 $(e^{-2})^3 = e^{-6}$。</li>
        <li><strong>第（2）问：</strong>对一切 $n \in \mathbb{N}$ 有 $1 + \frac{2}{n^2} < \left(1 + \frac{1}{n^2}\right)^2$，两边取 $3n$ 次方并利用定理 15 的上界 $\left(1 + \frac{1}{n^2}\right)^{n^2} < 4$：
        $$1 \le \left(1 + \frac{2}{n^2}\right)^{3n} < \left[\left(1 + \frac{1}{n^2}\right)^{n^2}\right]^{6/n} < (4^6)^{1/n}.$$
        因为对任意 $a > 0$ 有 $a^{1/n} \to 1$，由夹逼定理（定理 13）即得极限为 $1$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>遇 $1^\infty$ 型极限先核对底数微扰 $\alpha/n^p$ 与指数 $\beta n^q$ 的阶数：同阶（$p = q$）得 $e^{\alpha\beta}$，微扰更高阶（$p > q$）必夹逼收敛于 $1$。</p>`
    },
    {
      id: "sas-ch3-q3",
      type: "proof",
      difficulty: "easy",
      sourceTagEn: "Adapted exercise · Sec. 2.9 Subsequences (Example 31 & 2023–24 Q1d Style)",
      sourceTagZh: "改编例题 · 2.9 节双子列判散准则（仿例 31 与 2023–24 Q1d）",
      questionEn: String.raw`<p>Does the limit of the sequence $a_n = \cos\!\left(\frac{n\pi}{3}\right)$ ($n \in \mathbb{N}$) exist? Justify your answer rigorously using subsequences.</p>`,
      questionZh: String.raw`<p>数列 $a_n = \cos\!\left(\frac{n\pi}{3}\right)$（$n \in \mathbb{N}$）的极限是否存在？请使用子列严格证明你的结论。</p>`,
      hintEn: String.raw`Pick two strictly increasing arithmetic progressions of indices $n_k$ and $m_k$ along which $\frac{n\pi}{3}$ is an even multiple of $\pi$ and an odd multiple of $\pi$, respectively, then invoke Theorem 17.`,
      hintZh: String.raw`构造两条严格递增的正整数下标列 $n_k$ 与 $m_k$，使 $\frac{n\pi}{3}$ 分别落在 $\pi$ 的偶数倍与奇数倍处，再引用定理 17。`,
      answerShortEn: String.raw`Does not exist: $a_{6k} = \cos(2k\pi) = 1 \to 1$ while $a_{6k+3} = \cos((2k+1)\pi) = -1 \to -1 \neq 1$.`,
      answerShortZh: String.raw`不存在：$a_{6k} = \cos(2k\pi) = 1 \to 1$，而 $a_{6k+3} = \cos((2k+1)\pi) = -1 \to -1 \neq 1$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Apply the contrapositive of Theorem 17 by selecting two constant subsequences with distinct values.</p>
      <ol>
        <li><strong>First subsequence ($n_k = 6k$, $k \in \mathbb{N}$):</strong> Clearly $\{6k\}_{k=1}^\infty$ is strictly increasing in $\mathbb{N}$, and for every $k \in \mathbb{N}$,
        $$a_{6k} = \cos\!\left(\frac{6k\pi}{3}\right) = \cos(2k\pi) = 1 \implies \lim_{k\to\infty} a_{6k} = 1.$$</li>
        <li><strong>Second subsequence ($m_k = 6k + 3$, $k \in \mathbb{N}$):</strong> Clearly $\{6k + 3\}_{k=1}^\infty$ is strictly increasing in $\mathbb{N}$, and for every $k \in \mathbb{N}$,
        $$a_{6k+3} = \cos\!\left(\frac{(6k+3)\pi}{3}\right) = \cos\big((2k + 1)\pi\big) = -1 \implies \lim_{k\to\infty} a_{6k+3} = -1.$$</li>
        <li><strong>Conclusion via Theorem 17:</strong> If $\lim_{n\to\infty} a_n = l \in [-\infty, \infty]$ existed, then Theorem 17 would force every subsequence to share the same limit $l$, contradicting $1 \neq -1$. Therefore $\lim_{n\to\infty} \cos(n\pi/3)$ does not exist. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> For trigonometric sequences $\sin(\alpha n)$ or $\cos(\alpha n)$ with rational $\alpha/\pi$, choose arithmetic-progression indices with common difference equal to the period (here $6$) to produce constant subsequences.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>利用定理 17 的逆否命题（双子列判散准则），按最小正周期 $6$ 抽取两条不同常数的子列。</p>
      <ol>
        <li><strong>第一条子列（$n_k = 6k,\ k \in \mathbb{N}$）：</strong>$\{6k\}$ 严格递增且
        $$a_{6k} = \cos(2k\pi) = 1 \implies \lim_{k\to\infty} a_{6k} = 1.$$</li>
        <li><strong>第二条子列（$m_k = 6k + 3,\ k \in \mathbb{N}$）：</strong>$\{6k + 3\}$ 严格递增且
        $$a_{6k+3} = \cos\big((2k+1)\pi\big) = -1 \implies \lim_{k\to\infty} a_{6k+3} = -1.$$</li>
        <li><strong>引用定理 17 证伪：</strong>若 $\lim_{n\to\infty} a_n$（有限或 $\pm\infty$）存在，由定理 17 全体子列必有同一极限，与 $1 \neq -1$ 矛盾。故极限不存在。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>对周期为 $T$ 的振荡数列，按公差 $T$ 构造等差下标子列即可瞬间得到常值子列。</p>`
    },
    {
      id: "sas-ch3-q4",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted exercise · Sec. 2.12 Computing limsup, liminf & Theorem 22",
      sourceTagZh: "改编例题 · 2.12 节上极限、下极限计算与定理 22 判敛",
      questionEn: String.raw`<p>For the sequence</p>
      $$a_n = (-1)^n \frac{3n + 1}{n + 2} + \frac{1}{n} \qquad (n \in \mathbb{N}),$$
      <p>find $\limsup_{n\to\infty} a_n$ and $\liminf_{n\to\infty} a_n$, and deduce whether $\lim_{n\to\infty} a_n$ exists.</p>`,
      questionZh: String.raw`<p>对数列</p>
      $$a_n = (-1)^n \frac{3n + 1}{n + 2} + \frac{1}{n} \qquad (n \in \mathbb{N}),$$
      <p>求 $\limsup_{n\to\infty} a_n$ 与 $\liminf_{n\to\infty} a_n$，并据此判断 $\lim_{n\to\infty} a_n$ 是否存在。</p>`,
      hintEn: String.raw`Split $\mathbb{N}$ into even ($n = 2k$) and odd ($n = 2k - 1$) indices, compute both limits by dividing numerator and denominator by $n$, and apply Theorem 22.`,
      hintZh: String.raw`将自然数集 $\mathbb{N}$ 按奇偶拆为两条互补子列，分子分母同除以 $n$ 求各自极限，再结合定理 22 下结论。`,
      answerShortEn: String.raw`$\limsup_{n\to\infty} a_n = 3$, $\liminf_{n\to\infty} a_n = -3$; since $-3 \neq 3$, $\lim_{n\to\infty} a_n$ does not exist.`,
      answerShortZh: String.raw`$\limsup_{n\to\infty} a_n = 3$，$\liminf_{n\to\infty} a_n = -3$；因 $-3 \neq 3$，故 $\lim_{n\to\infty} a_n$ 不存在。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Partition $\mathbb{N}$ into its even and odd subsequences so $(-1)^n$ becomes constant on each branch, pinning down the entire set of subsequential limits.</p>
      <ol>
        <li><strong>Even subsequence ($n = 2k$, $k \in \mathbb{N}$):</strong> Since $(-1)^{2k} = 1$,
        $$a_{2k} = \frac{3(2k) + 1}{2k + 2} + \frac{1}{2k} = \frac{3 + \frac{1}{2k}}{1 + \frac{1}{k}} + \frac{1}{2k} \xrightarrow{k\to\infty} \frac{3}{1} + 0 = 3.$$</li>
        <li><strong>Odd subsequence ($n = 2k - 1$, $k \in \mathbb{N}$):</strong> Since $(-1)^{2k-1} = -1$,
        $$a_{2k-1} = -\frac{3(2k - 1) + 1}{(2k - 1) + 2} + \frac{1}{2k - 1} = -\frac{3 - \frac{2}{2k}}{1 + \frac{1}{2k}} + \frac{1}{2k - 1} \xrightarrow{k\to\infty} -3 + 0 = -3.$$</li>
        <li><strong>Exhaustiveness &amp; Theorem 22:</strong> Because $\{2k\} \cup \{2k - 1\} = \mathbb{N}$, any subsequence whose limit exists must contain infinitely many even terms or infinitely many odd terms, so its limit is either $3$ or $-3$. Hence $\limsup_{n\to\infty} a_n = 3$ and $\liminf_{n\to\infty} a_n = -3$. Since $\liminf a_n = -3 \neq 3 = \limsup a_n$, Theorem 22 confirms $\lim_{n\to\infty} a_n$ does not exist. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Adding a null perturbation (here $+1/n \to 0$) shifts neither $\limsup$ nor $\liminf$; only the leading oscillatory asymptotes survive.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>按奇偶将 $\mathbb{N}$ 完整二分，使 $(-1)^n$ 在每支上变为常数，从而确定全部子列极限集合。</p>
      <ol>
        <li><strong>偶子列（$n = 2k$）：</strong>$a_{2k} = \frac{3 + \frac{1}{2k}}{1 + \frac{1}{k}} + \frac{1}{2k} \to 3$。</li>
        <li><strong>奇子列（$n = 2k - 1$）：</strong>$a_{2k-1} = -\frac{3 - \frac{2}{2k}}{1 + \frac{1}{2k}} + \frac{1}{2k - 1} \to -3$。</li>
        <li><strong>穷尽性与定理 22：</strong>奇偶下标完全划分 $\mathbb{N}$，任一极限存在的子列必含无穷多项偶数项或无穷多项奇数项，故全部子列极限恰为 $\{-3, 3\}$。因此 $\limsup_{n\to\infty} a_n = 3$、$\liminf_{n\to\infty} a_n = -3$；因二者不等，由定理 22 知 $\lim_{n\to\infty} a_n$ 不存在。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>加上无穷小扰动（如 $+1/n \to 0$）不会改变原数列的 $\limsup$ 与 $\liminf$。</p>`
    },

    /* ---------- MEDIUM (q5–q11) ---------- */
    {
      id: "sas-ch3-q5",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Sec. 2.6 Direct Proof of MCT (2023–24 Q2f Dual Case)",
      sourceTagZh: "改编例题 · 2.6 节不引用 MCT 直证非增有下界数列收敛（2023–24 Q2f 对偶情形）",
      questionEn: String.raw`<p><strong>Without citing the Monotone Convergence Theorem</strong>, prove directly from the greatest-lower-bound property (Completeness of $\mathbb{R}$) that if a real sequence $\{a_n\}$ is non-increasing and bounded below, then $\{a_n\}$ converges to $L := \inf \{a_n : n \in \mathbb{N}\}$.</p>`,
      questionZh: String.raw`<p><strong>不得引用单调收敛定理</strong>，直接从实数下确界性质（完备性）出发证明：若实数列 $\{a_n\}$ 非增且有下界，则 $\{a_n\}$ 收敛于 $L := \inf \{a_n : n \in \mathbb{N}\}$。</p>`,
      hintEn: String.raw`First justify why $L = \inf \{a_n : n \in \mathbb{N}\}$ exists in $\mathbb{R}$. Then, for any $\varepsilon > 0$, use the fact that $L + \varepsilon$ is NOT a lower bound of $\{a_n : n \in \mathbb{N}\}$ to locate an index $N$, and apply non-increasingness for all $n \ge N$.`,
      hintZh: String.raw`先说明为何下确界 $L$ 存在；再对任意 $\varepsilon > 0$，利用 $L + \varepsilon$ 不是下界找到某一项 $a_N < L + \varepsilon$，最后结合非增性对一切 $n \ge N$ 夹逼。`,
      answerShortEn: String.raw`Existence of $L = \inf \{a_n\}$ follows from completeness (Theorem 1); $\forall \varepsilon > 0$, $\exists N$ with $a_N < L + \varepsilon$, and non-increasingness gives $L - \varepsilon < L \le a_n \le a_N < L + \varepsilon$ for all $n \ge N$.`,
      answerShortZh: String.raw`由完备性（定理 1）知 $L = \inf \{a_n\}$ 存在；对任意 $\varepsilon > 0$ 取 $a_N < L + \varepsilon$，由非增性得一切 $n \ge N$ 满足 $L - \varepsilon < L \le a_n \le a_N < L + \varepsilon$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Mirror the proof of Theorem 14 (Notes p. 21) using $L = \inf \{a_n : n \in \mathbb{N}\}$ and $L + \varepsilon$ in place of $\sup$ and $L - \varepsilon$—avoiding the circular citation error highlighted in 2023–24 Q2(f) feedback.</p>
      <ol>
        <li><strong>Existence of the infimum:</strong> Let $E := \{a_n : n \in \mathbb{N}\} \subseteq \mathbb{R}$. Since $a_1 \in E$, $E$ is non-empty; by hypothesis $E$ is bounded below. By the greatest-lower-bound property of $\mathbb{R}$ (Theorem 1 / Completeness Axiom), $L := \inf E \in \mathbb{R}$ exists.</li>
        <li><strong>Using the $\varepsilon$-characterization of $\inf$:</strong> Fix an arbitrary $\varepsilon > 0$. Because $L$ is the <em>greatest</em> lower bound of $E$ and $L + \varepsilon > L$, the number $L + \varepsilon$ is <em>not</em> a lower bound for $E$. Hence there exists an index $N \in \mathbb{N}$ such that $a_N < L + \varepsilon$.</li>
        <li><strong>Chaining monotonicity for $n \ge N$:</strong> Since $\{a_n\}$ is non-increasing, $a_n \le a_N$ for every $n \ge N$. Since $L$ is a lower bound of $E$, $L \le a_n$ for every $n \in \mathbb{N}$. Therefore, for all $n \ge N$,
        $$L - \varepsilon < L \le a_n \le a_N < L + \varepsilon \implies |a_n - L| < \varepsilon.$$</li>
        <li><strong>Conclusion:</strong> By Definition 13, $\lim_{n\to\infty} a_n = L$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Remember the exact examiner rule from 2023–24 Q2(f): when asked to prove a named theorem, start from the axioms/definitions strictly <em>before</em> that theorem (here Completeness + Definition 13).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>与讲义定理 14（p. 21）对偶，以 $L = \inf \{a_n\}$ 与 $L + \varepsilon$ 替换上确界与 $L - \varepsilon$，从完备性公理直证定义 13，彻底杜绝 2023–24 Q2(f) 考官批评的循环引用。</p>
      <ol>
        <li><strong>下确界存在性：</strong>记 $E := \{a_n : n \in \mathbb{N}\} \subseteq \mathbb{R}$。显然 $a_1 \in E$（非空），且题设 $E$ 有下界。由实数下确界性质（定理 1 / 完备性公理），$L := \inf E \in \mathbb{R}$ 存在。</li>
        <li><strong>应用下确界的 $\varepsilon$ 刻画：</strong>任取 $\varepsilon > 0$。因 $L$ 是<strong>最大</strong>下界且 $L + \varepsilon > L$，故 $L + \varepsilon$ 不是 $E$ 的下界，从而存在 $N \in \mathbb{N}$ 使 $a_N < L + \varepsilon$。</li>
        <li><strong>结合非增性收口：</strong>由非增性知对一切 $n \ge N$ 有 $a_n \le a_N$，再由下界定义知 $L \le a_n$，故对一切 $n \ge N$：
        $$L - \varepsilon < L \le a_n \le a_N < L + \varepsilon \implies |a_n - L| < \varepsilon.$$</li>
        <li><strong>结论：</strong>由定义 13 即证 $\lim_{n\to\infty} a_n = L$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>遇到“证明某定理本身”的考题（如 2023–24 Q2f），务必只调用逻辑链条上游的公理与定义，绝不引用待证结论本身。</p>`
    },
    {
      id: "sas-ch3-q6",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Sec. 2.6 Recursive MCT (2024–25 Q1f Variant)",
      sourceTagZh: "改编例题 · 2.6 节递推数列 MCT 三步法（2024–25 Q1f 变式）",
      questionEn: String.raw`<p>Define the sequence $\{a_n\}$ recursively by $a_1 = 1$ and $a_{n+1} = \sqrt{6 + a_n}$ for all $n \in \mathbb{N}$. Decide whether $\{a_n\}$ is convergent, and if it is, find its limit.</p>`,
      questionZh: String.raw`<p>设数列 $\{a_n\}$ 递归定义为 $a_1 = 1$，且对一切 $n \in \mathbb{N}$ 有 $a_{n+1} = \sqrt{6 + a_n}$。判断 $\{a_n\}$ 是否收敛；若收敛，求其极限。</p>`,
      hintEn: String.raw`Solve the candidate fixed-point equation $L = \sqrt{6 + L}$ on scratch paper to find a candidate upper bound $M > 1$; then execute all three MCT steps formally (induction for $1 \le a_n < M$, monotonicity via $a_{n+1} - a_n$, and solving the limit equation while checking bounds).`,
      hintZh: String.raw`先在草稿纸上解候选不动点方程 $L = \sqrt{6 + L}$ 确定候选上界 $M > 1$，再按严格三步书写：归纳证 $1 \le a_n < M$、作差证递增并用 MCT、最后代回求极限并利用下界舍去增根。`,
      answerShortEn: String.raw`Convergent, with $\lim_{n\to\infty} a_n = 3$.`,
      answerShortZh: String.raw`收敛，且 $\lim_{n\to\infty} a_n = 3$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Follow the 3-step MCT template: establish $1 \le a_n < 3$ by induction, show $a_{n+1} > a_n$ via conjugate rationalization, invoke Theorem 14, and solve $L^2 = 6 + L$ keeping $L \ge 1$.</p>
      <ol>
        <li><strong>Step 1 (Boundedness $1 \le a_n < 3$ by induction):</strong>
          <ul>
            <li><em>Base case ($n = 1$):</em> $a_1 = 1$ satisfies $1 \le 1 < 3$.</li>
            <li><em>Inductive step:</em> Assume $1 \le a_k < 3$. Then $7 \le 6 + a_k < 9$, so $1 < \sqrt{7} \le \sqrt{6 + a_k} = a_{k+1} < \sqrt{9} = 3$. By induction, $1 \le a_n < 3$ for all $n \in \mathbb{N}$.</li>
          </ul>
        </li>
        <li><strong>Step 2 (Strict monotonicity &amp; MCT):</strong> For every $n \in \mathbb{N}$, rationalizing the difference gives
        $$a_{n+1} - a_n = \sqrt{6 + a_n} - a_n = \frac{6 + a_n - a_n^2}{\sqrt{6 + a_n} + a_n} = \frac{(3 - a_n)(a_n + 2)}{\sqrt{6 + a_n} + a_n} > 0,$$
        because $1 \le a_n < 3$ makes $3 - a_n > 0$, $a_n + 2 > 0$, and the denominator positive. Hence $\{a_n\}$ is strictly increasing and bounded above by $3$. By Theorem 14 (Monotone Convergence Theorem), $L := \lim_{n\to\infty} a_n \in \mathbb{R}$ exists, and Corollary 3 gives $1 \le L \le 3$.</li>
        <li><strong>Step 3 (Solving for $L$):</strong> Squaring the recurrence yields $a_{n+1}^2 = 6 + a_n$. Since $a_{n+1} \to L$ (Theorem 17), taking $n \to \infty$ via Theorem 12 gives
        $$L^2 = 6 + L \iff (L - 3)(L + 2) = 0 \implies L = 3 \text{ or } L = -2.$$
        Because $L \ge 1 > 0$, $L = -2$ is impossible; therefore $\lim_{n\to\infty} a_n = 3$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Notice we square $a_{n+1}^2 = 6 + a_n$ before taking limits so we only use the Algebra of Limits (Theorem 12)—no unproved continuity of $\sqrt{x}$ is required.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>严格套用 MCT 三步法：归纳证界 $1 \le a_n < 3$、共轭有理化证递增、引用定理 14 后解 $L^2 = 6 + L$ 并用 $L \ge 1$ 舍去负根。</p>
      <ol>
        <li><strong>第一步（归纳法证 $1 \le a_n < 3$）：</strong>$n = 1$ 时 $1 \le a_1 = 1 < 3$；若 $1 \le a_k < 3$，则 $7 \le 6 + a_k < 9 \implies 1 < \sqrt{7} \le a_{k+1} < 3$。故对一切 $n \in \mathbb{N}$ 有 $1 \le a_n < 3$。</li>
        <li><strong>第二步（严格递增与 MCT）：</strong>对一切 $n \in \mathbb{N}$ 作差并分子有理化：
        $$a_{n+1} - a_n = \frac{6 + a_n - a_n^2}{\sqrt{6 + a_n} + a_n} = \frac{(3 - a_n)(a_n + 2)}{\sqrt{6 + a_n} + a_n} > 0,$$
        故 $\{a_n\}$ 严格递增且有上界 $3$。由定理 14（MCT）知极限 $L := \lim_{n\to\infty} a_n$ 存在，且由保序性 $1 \le L \le 3$。</li>
        <li><strong>第三步（解极限方程）：</strong>将递推式平方为 $a_{n+1}^2 = 6 + a_n$，两边令 $n \to \infty$（定理 12 与定理 17）得 $L^2 = 6 + L \iff (L - 3)(L + 2) = 0$。结合 $L \ge 1$ 舍去 $-2$，故 $\lim_{n\to\infty} a_n = 3$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>先平方化为多项式递推再取极限，仅需极限乘法与加法法则（定理 12），完全避开未证明的开方连续性。</p>`
    },
    {
      id: "sas-ch3-q7",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Sec. 2.7 Rational e-Limit (2025–26 Q1c Variant)",
      sourceTagZh: "改编例题 · 2.7 节有理分式 e 型极限（2025–26 Q1c 变式）",
      questionEn: String.raw`<p>Compute rigorously (using Definition 18 and elementary limit laws only):</p>
      $$\lim_{n\to\infty}\left(\frac{n + 2}{n - 1}\right)^{2n - 3} \qquad (n \ge 2).$$`,
      questionZh: String.raw`<p>仅借助定义 18 与初等数列极限运算法则，严格计算极限：</p>
      $$\lim_{n\to\infty}\left(\frac{n + 2}{n - 1}\right)^{2n - 3} \qquad (n \ge 2).$$`,
      hintEn: String.raw`Rewrite $\frac{n + 2}{n - 1}$ as the telescoping product $\frac{n + 2}{n + 1}\cdot\frac{n + 1}{n}\cdot\frac{n}{n - 1}$, express each factor as $\left(1 + \frac{1}{m}\right)$, and align the exponent $2n - 3$ with $2m$.`,
      hintZh: String.raw`把底数裂项为 $\frac{n + 2}{n + 1}\cdot\frac{n + 1}{n}\cdot\frac{n}{n - 1}$，将每项写成 $1 + \frac{1}{m}$ 并把指数 $2n - 3$ 对齐为 $2m + c$。`,
      answerShortEn: String.raw`$e^6$.`,
      answerShortZh: String.raw`$e^6$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Factoring $\frac{n+2}{n-1}$ into three consecutive unit-step ratios $\left(1 + \frac{1}{n+1}\right)\left(1 + \frac{1}{n}\right)\left(1 + \frac{1}{n-1}\right)$ evaluates the limit using Definition 18 alone, with zero appeals to L'Hopital's rule or continuity of $e^x$.</p>
      <ol>
        <li><strong>Telescoping factorization of the base:</strong> For every integer $n \ge 2$,
        $$\frac{n + 2}{n - 1} = \frac{n + 2}{n + 1}\cdot\frac{n + 1}{n}\cdot\frac{n}{n - 1} = \left(1 + \frac{1}{n + 1}\right)\left(1 + \frac{1}{n}\right)\left(1 + \frac{1}{n - 1}\right).$$</li>
        <li><strong>Evaluating each factor raised to the $(2n - 3)$ power:</strong>
          <ul>
            <li>$\left(1 + \frac{1}{n+1}\right)^{2n - 3} = \left[\left(1 + \frac{1}{n+1}\right)^{n+1}\right]^2 \left(1 + \frac{1}{n+1}\right)^{-5} \to e^2 \cdot 1 = e^2$;</li>
            <li>$\left(1 + \frac{1}{n}\right)^{2n - 3} = \left[\left(1 + \frac{1}{n}\right)^n\right]^2 \left(1 + \frac{1}{n}\right)^{-3} \to e^2 \cdot 1 = e^2$;</li>
            <li>$\left(1 + \frac{1}{n-1}\right)^{2n - 3} = \left[\left(1 + \frac{1}{n-1}\right)^{n-1}\right]^2 \left(1 + \frac{1}{n-1}\right)^{-1} \to e^2 \cdot 1 = e^2$.</li>
          </ul>
          (Each limit follows directly from Definition 18, Theorem 17 on shifted subsequences, and Theorem 12.)</li>
        <li><strong>Combining via the Product Law (Theorem 12):</strong>
        $$\lim_{n\to\infty}\left(\frac{n + 2}{n - 1}\right)^{2n - 3} = e^2 \cdot e^2 \cdot e^2 = e^6. \quad \square$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever $\frac{n + a}{n + b}$ has integer difference $a - b = k > 0$, telescoping it into $k$ factors of the form $(1 + 1/(n + j))$ turns $(1 + k/(n+b))^{\beta n + \gamma}$ into a completely rigorous product of $k$ copies of $e^\beta$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>将 $\frac{n+2}{n-1}$ 拆成三个步长为 $1$ 的连乘因子 $\left(1+\frac{1}{n+1}\right)\left(1+\frac{1}{n}\right)\left(1+\frac{1}{n-1}\right)$，全程仅用定义 18、子列与乘法法则即可严密求解。</p>
      <ol>
        <li><strong>底数连乘裂项：</strong>对一切 $n \ge 2$，
        $$\frac{n + 2}{n - 1} = \left(1 + \frac{1}{n + 1}\right)\left(1 + \frac{1}{n}\right)\left(1 + \frac{1}{n - 1}\right).$$</li>
        <li><strong>逐项配凑指数 $2n - 3$：</strong>
          <ul>
            <li>$\left(1 + \frac{1}{n+1}\right)^{2n - 3} = \left[\left(1 + \frac{1}{n+1}\right)^{n+1}\right]^2 \left(1 + \frac{1}{n+1}\right)^{-5} \to e^2 \cdot 1 = e^2$；</li>
            <li>$\left(1 + \frac{1}{n}\right)^{2n - 3} = \left[\left(1 + \frac{1}{n}\right)^n\right]^2 \left(1 + \frac{1}{n}\right)^{-3} \to e^2 \cdot 1 = e^2$；</li>
            <li>$\left(1 + \frac{1}{n-1}\right)^{2n - 3} = \left[\left(1 + \frac{1}{n-1}\right)^{n-1}\right]^2 \left(1 + \frac{1}{n-1}\right)^{-1} \to e^2 \cdot 1 = e^2$。</li>
          </ul>
        </li>
        <li><strong>应用乘法法则（定理 12）：</strong>三项极限相乘得 $e^2 \cdot e^2 \cdot e^2 = e^6$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>对任意正整数差 $a - b = k$，将 $\frac{n+a}{n+b}$ 裂项为 $k$ 个连续 $(1 + 1/(n+j))$ 因子即可在禁用微积分工具的考场上严密拿下 $e^{k\beta}$。</p>`
    },

    {
      id: "sas-ch3-q8",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Sec. 2.8 Stolz Theorem (2025–26 Q1e Variant)",
      sourceTagZh: "改编例题 · 2.8 节施托尔茨定理与共轭有理化（2025–26 Q1e 变式）",
      questionEn: String.raw`<p>Using <strong>Stolz's theorem (Theorem 16)</strong>, find</p>
      $$\lim_{n\to\infty} \frac{1}{n\sqrt{n}} \sum_{k=1}^n \sqrt{k}.$$`,
      questionZh: String.raw`<p>利用<strong>施托尔茨定理（定理 16）</strong>求极限：</p>
      $$\lim_{n\to\infty} \frac{1}{n\sqrt{n}} \sum_{k=1}^n \sqrt{k}.$$`,
      hintEn: String.raw`Set $x_n = \sum_{k=1}^n \sqrt{k}$ and $y_n = n^{3/2}$. Verify $y_n$ is strictly increasing and diverges to $\infty$, then rationalize $(n+1)^{3/2} - n^{3/2}$ by multiplying top and bottom by $(n+1)^{3/2} + n^{3/2}$.`,
      hintZh: String.raw`令 $x_n = \sum_{k=1}^n \sqrt{k}$、$y_n = n^{3/2}$，先验明分母严格递增且发散至 $\infty$，再对差分 $(n+1)^{3/2} - n^{3/2}$ 乘共轭因子 $(n+1)^{3/2} + n^{3/2}$ 有理化。`,
      answerShortEn: String.raw`$\frac{2}{3}$.`,
      answerShortZh: String.raw`$\frac{2}{3}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Taking forward differences via Stolz removes the sum $\sum_{k=1}^n \sqrt{k}$, and rationalizing $(n+1)^{3/2} - n^{3/2}$ turns the denominator into a clean quadratic polynomial $3n^2 + 3n + 1$.</p>
      <ol>
        <li><strong>Check Stolz hypotheses:</strong> Set $x_n := \sum_{k=1}^n \sqrt{k}$ and $y_n := n\sqrt{n} = n^{3/2}$. For all $n \in \mathbb{N}$, $(n + 1)^{3/2} > n^{3/2}$ (strictly increasing) and $y_n \ge n \to \infty$ (diverges to $\infty$).</li>
        <li><strong>Simplify the difference quotient by conjugation:</strong> For every $n \in \mathbb{N}$,
        $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\sqrt{n+1}}{(n+1)^{3/2} - n^{3/2}} = \frac{\sqrt{n+1}\big((n+1)^{3/2} + n^{3/2}\big)}{(n+1)^3 - n^3} = \frac{(n+1)^2 + n\sqrt{n(n+1)}}{3n^2 + 3n + 1}.$$</li>
        <li><strong>Divide numerator and denominator by $n^2$ and apply Theorem 16:</strong>
        $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\left(1 + \frac{1}{n}\right)^2 + \sqrt{1 + \frac{1}{n}}}{3 + \frac{3}{n} + \frac{1}{n^2}} \xrightarrow{n\to\infty} \frac{1 + 1}{3} = \frac{2}{3}.$$
        By Stolz's theorem (Theorem 16), $\lim_{n\to\infty}\frac{1}{n\sqrt{n}}\sum_{k=1}^n \sqrt{k} = \frac{2}{3}$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Compare with 2025–26 Q1(e) ($\frac{1}{\sqrt{n}}\sum \frac{1}{\sqrt{k}} \to 2$): in both problems, rationalizing $(n+1)^p - n^p$ reduces the Stolz quotient to a routine rational limit.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>用 Stolz 定理作差分一键消去求和号，再通过乘共轭式 $(n+1)^{3/2} + n^{3/2}$ 将分母化为标准二次多项式 $3n^2 + 3n + 1$。</p>
      <ol>
        <li><strong>核验 Stolz 前提：</strong>令 $x_n := \sum_{k=1}^n \sqrt{k}$，$y_n := n^{3/2}$。显然 $(y_n)$ 严格递增且 $y_n \ge n \to \infty$。</li>
        <li><strong>分母有理化化简差分比：</strong>
        $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\sqrt{n+1}}{(n+1)^{3/2} - n^{3/2}} = \frac{\sqrt{n+1}\big((n+1)^{3/2} + n^{3/2}\big)}{(n+1)^3 - n^3} = \frac{(n+1)^2 + n\sqrt{n(n+1)}}{3n^2 + 3n + 1}.$$</li>
        <li><strong>分子分母同除以 $n^2$ 并应用定理 16：</strong>
        $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\left(1 + \frac{1}{n}\right)^2 + \sqrt{1 + \frac{1}{n}}}{3 + \frac{3}{n} + \frac{1}{n^2}} \xrightarrow{n\to\infty} \frac{1 + 1}{3} = \frac{2}{3}.$$
        由施托尔茨定理（定理 16）得原极限为 $\frac{2}{3}$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>与 2025–26 Q1(e)（$\frac{1}{\sqrt{n}}\sum\frac{1}{\sqrt{k}} \to 2$）同源——凡形如 $\frac{1}{n^{p+1}}\sum_{k=1}^n k^p$（$p > -1$）的半整数幂求和，Stolz 配合平方差有理化均一步直出 $\frac{1}{p+1}$。</p>`
    },
    {
      id: "sas-ch3-q9",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Sec. 2.8 Stolz + Lemma 4 (2023–24 Q2c Variant)",
      sourceTagZh: "改编例题 · 2.8 节 Stolz 定理联用引理 4（2023–24 Q2c 变式）",
      questionEn: String.raw`<p>Compute the limit (for $n \ge 2$):</p>
      $$\lim_{n\to\infty} \frac{1}{\ln n} \sum_{k=1}^n \frac{2}{2k + 1}.$$`,
      questionZh: String.raw`<p>计算数列极限（$n \ge 2$）：</p>
      $$\lim_{n\to\infty} \frac{1}{\ln n} \sum_{k=1}^n \frac{2}{2k + 1}.$$`,
      hintEn: String.raw`Apply Stolz's theorem with $x_n = \sum_{k=1}^n \frac{2}{2k+1}$ and $y_n = \ln n$, then trap $y_{n+1} - y_n = \ln(1 + 1/n)$ between $\frac{1}{n+1}$ and $\frac{1}{n}$ using Lemma 4.`,
      hintZh: String.raw`取 $x_n = \sum_{k=1}^n \frac{2}{2k+1}$ 与 $y_n = \ln n$ 应用 Stolz 定理，再用引理 4 的双侧不等式夹逼 $\ln(1 + 1/n)$。`,
      answerShortEn: String.raw`$1$.`,
      answerShortZh: String.raw`$1$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine Theorem 16 (Stolz) with Lemma 4 ($\frac{1}{n+1} < \ln(1 + 1/n) < \frac{1}{n}$) and the Sandwich Theorem.</p>
      <ol>
        <li><strong>Verify Stolz conditions:</strong> For $n \ge 2$, set $x_n := \sum_{k=1}^n \frac{2}{2k+1}$ and $y_n := \ln n$. Since $\ln$ is strictly increasing and $\ln n \to \infty$ as $n \to \infty$ (from $e^M < n \implies \ln n > M$), $(y_n)_{n \ge 2}$ satisfies Theorem 16.</li>
        <li><strong>Form the difference quotient:</strong> For all $n \ge 2$,
        $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\frac{2}{2(n+1) + 1}}{\ln(n + 1) - \ln n} = \frac{2}{(2n + 3)\ln\!\left(1 + \frac{1}{n}\right)}.$$</li>
        <li><strong>Apply Lemma 4 &amp; Sandwich Theorem:</strong> By Lemma 4, $\frac{1}{n+1} < \ln(1 + 1/n) < \frac{1}{n}$, so taking reciprocals gives $n < \frac{1}{\ln(1 + 1/n)} < n + 1$. Multiplying by $\frac{2}{2n + 3} > 0$ yields
        $$\frac{2n}{2n + 3} < \frac{x_{n+1} - x_n}{y_{n+1} - y_n} < \frac{2(n + 1)}{2n + 3}.$$
        Both outer bounds converge to $\frac{2}{2} = 1$ as $n \to \infty$. By the Sandwich Theorem (Theorem 13), $\frac{x_{n+1}-x_n}{y_{n+1}-y_n} \to 1$; by Theorem 16, $\lim_{n\to\infty}\frac{1}{\ln n}\sum_{k=1}^n \frac{2}{2k+1} = 1$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever $y_n = \ln n$ appears in a Stolz denominator, $y_{n+1} - y_n = \ln(1 + 1/n)$ pairs naturally with Lemma 4—avoiding L'Hopital's rule completely.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>将定理 16（Stolz）与引理 4（$\frac{1}{n+1} < \ln(1 + 1/n) < \frac{1}{n}$）及夹逼定理无缝衔接。</p>
      <ol>
        <li><strong>核验 Stolz 前提：</strong>对 $n \ge 2$，令 $x_n := \sum_{k=1}^n \frac{2}{2k+1}$，$y_n := \ln n$，显然 $(y_n)$ 严格递增且发散至 $\infty$。</li>
        <li><strong>计算差分之比：</strong>
        $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{2}{(2n + 3)\ln\!\left(1 + \frac{1}{n}\right)}.$$</li>
        <li><strong>联用引理 4 与夹逼定理：</strong>由引理 4 取倒数得 $n < \frac{1}{\ln(1+1/n)} < n + 1$，同乘 $\frac{2}{2n+3} > 0$ 得
        $$\frac{2n}{2n + 3} < \frac{x_{n+1} - x_n}{y_{n+1} - y_n} < \frac{2(n + 1)}{2n + 3}.$$
        左右两端均趋于 $1$，由夹逼定理（定理 13）知差分比趋于 $1$，再由定理 16 得原极限为 $1$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>分母为 $\ln n$ 的 Stolz 题必产生 $\ln(1 + 1/n)$，直接调用引理 4 夹逼即可 100% 在课程定理体系内严密完证。</p>`
    },
    {
      id: "sas-ch3-q10",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Sec. 2.11 Cauchy Criterion (2024–25 Q1e Variant)",
      sourceTagZh: "改编例题 · 2.11 节柯西收敛准则直接证明（2024–25 Q1e 变式）",
      questionEn: String.raw`<p>Use the <strong>Bolzano–Cauchy convergence criterion (Theorem 20)</strong> directly to prove that the sequence $\{a_n\}$ defined by</p>
      $$a_n = \sum_{k=1}^n \frac{(-1)^{k-1}\cos(k^2)}{3^k} \qquad (n \in \mathbb{N})$$
      <p>converges.</p>`,
      questionZh: String.raw`<p>直接利用<strong>波尔查诺–柯西收敛准则（定理 20）</strong>证明数列</p>
      $$a_n = \sum_{k=1}^n \frac{(-1)^{k-1}\cos(k^2)}{3^k} \qquad (n \in \mathbb{N})$$
      <p>收敛。</p>`,
      hintEn: String.raw`Given $\varepsilon > 0$, assume first $m > n \ge N$, apply the triangle inequality and $|\cos(k^2)| \le 1$, sum the finite geometric progression $\sum_{k=n+1}^m 3^{-k}$, and choose $N$ so its upper bound is $< \varepsilon$.`,
      hintZh: String.raw`任取 $\varepsilon > 0$，先设 $m > n \ge N$，利用三角不等式与 $|\cos(k^2)| \le 1$ 将 $|a_m - a_n|$ 放大为有限等比和 $\sum_{k=n+1}^m 3^{-k}$，再选取足够大的 $N$ 控制在 $\varepsilon$ 内。`,
      answerShortEn: String.raw`For $m > n \ge N$, $|a_m - a_n| \le \sum_{k=n+1}^m 3^{-k} = \frac{1}{2}\left(3^{-n} - 3^{-m}\right) < \frac{1}{2\cdot 3^N} < \varepsilon$ for $N$ sufficiently large; hence $\{a_n\}$ is Cauchy and converges by Theorem 20.`,
      answerShortZh: String.raw`对 $m > n \ge N$ 有 $|a_m - a_n| \le \sum_{k=n+1}^m 3^{-k} < \frac{1}{2\cdot 3^N} < \varepsilon$（取足够大 $N$），由定理 20 知 $\{a_n\}$ 为柯西列故收敛。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $\cos(k^2)$ fluctuates unpredictably in sign, $\{a_n\}$ is non-monotone; bounding $|a_m - a_n|$ by the finite geometric tail $\sum_{k=n+1}^m 3^{-k}$ certifies the Cauchy condition without needing to know the limit.</p>
      <ol>
        <li><strong>Setup &amp; geometric-tail bound:</strong> Fix any $\varepsilon > 0$. For any integers $m > n \ge 1$, the triangle inequality and $|\cos(k^2)| \le 1$ give
        $$|a_m - a_n| = \left|\sum_{k=n+1}^m \frac{(-1)^{k-1}\cos(k^2)}{3^k}\right| \le \sum_{k=n+1}^m \frac{1}{3^k}.$$
        Using the finite geometric sum formula $\sum_{k=n+1}^m r^k = \frac{r^{n+1} - r^{m+1}}{1 - r}$ with $r = \frac{1}{3}$,
        $$\sum_{k=n+1}^m \frac{1}{3^k} = \frac{3^{-(n+1)} - 3^{-(m+1)}}{1 - 1/3} = \frac{1}{2}\left(\frac{1}{3^n} - \frac{1}{3^m}\right) < \frac{1}{2 \cdot 3^n}.$$</li>
        <li><strong>Choosing $N$:</strong> Since $\frac{1}{2 \cdot 3^n} \to 0$ as $n \to \infty$ (Chapter 2, Example 26(ii)), there exists $N \in \mathbb{N}$ such that $\frac{1}{2 \cdot 3^N} < \varepsilon$ (explicitly, any integer $N > \frac{\ln(1/(2\varepsilon))}{\ln 3}$, or $3^N > \frac{1}{2\varepsilon}$).</li>
        <li><strong>Checking all pairs $m, n \ge N$:</strong> If $m = n \ge N$, $|a_m - a_n| = 0 < \varepsilon$. If $m > n \ge N$, then $|a_m - a_n| < \frac{1}{2 \cdot 3^n} \le \frac{1}{2 \cdot 3^N} < \varepsilon$; by symmetry the same holds if $n > m \ge N$.</li>
        <li><strong>Conclusion:</strong> Thus $\{a_n\}$ is a Cauchy sequence, so by the Bolzano–Cauchy convergence criterion (Theorem 20), $\{a_n\}$ converges. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Always explicitly handle all three cases $m > n$, $m = n$, and $m < n$ (via symmetry) after choosing $N$—this prevents minor mark deductions on Cauchy proofs.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>$\cos(k^2)$ 符号无规律导致数列不单调，用三角不等式把 $|a_m - a_n|$ 压进公比为 $\frac{1}{3}$ 的有限等比尾和，即可在不求极限的前提下直接满足柯西准则。</p>
      <ol>
        <li><strong>构造等比尾和上界：</strong>任给 $\varepsilon > 0$。对任意 $m > n \ge 1$，由三角不等式与 $|\cos(k^2)| \le 1$ 及有限等比求和公式得
        $$|a_m - a_n| = \left|\sum_{k=n+1}^m \frac{(-1)^{k-1}\cos(k^2)}{3^k}\right| \le \sum_{k=n+1}^m \frac{1}{3^k} = \frac{1}{2}\left(\frac{1}{3^n} - \frac{1}{3^m}\right) < \frac{1}{2 \cdot 3^n}.$$</li>
        <li><strong>选取 $N$：</strong>因 $\frac{1}{2 \cdot 3^n} \to 0$，存在 $N \in \mathbb{N}$ 满足 $\frac{1}{2 \cdot 3^N} < \varepsilon$。</li>
        <li><strong>检验全部 $m, n \ge N$：</strong>当 $m = n$ 时 $|a_m - a_n| = 0 < \varepsilon$；当 $m > n \ge N$ 时 $|a_m - a_n| < \frac{1}{2 \cdot 3^n} \le \frac{1}{2 \cdot 3^N} < \varepsilon$；由 $m, n$ 对称性，对 $n > m \ge N$ 亦成立。</li>
        <li><strong>结论：</strong>$\{a_n\}$ 为柯西列，依定理 20（柯西收敛准则）收敛。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>柯西证明末尾务必交代 $m = n$ 及 $m, n$ 对称性，保证严格覆盖“一切 $m, n \ge N$”。</p>`
    },
    {
      id: "sas-ch3-q11",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Sec. 2.10–2.11 Bolzano–Weierstrass & Cauchy Discrimination",
      sourceTagZh: "改编例题 · 2.10–2.11 节波尔查诺–魏尔斯特拉斯与柯西列综合辨析",
      questionEn: String.raw`<p>Which <strong>one</strong> of the following statements is <strong>always true</strong> for every sequence $\{a_n\}$ of real numbers?</p>
      <ul>
        <li><strong>(A)</strong> If $\lim_{n\to\infty} |a_{n+1} - a_n| = 0$, then $\{a_n\}$ is a Cauchy sequence.</li>
        <li><strong>(B)</strong> If $\{a_n\}$ is bounded and possesses a convergent subsequence, then $\{a_n\}$ converges.</li>
        <li><strong>(C)</strong> If $\{a_n\}$ is a Cauchy sequence, then $\{a_n\}$ is bounded and every subsequence of $\{a_n\}$ converges to the same finite limit.</li>
        <li><strong>(D)</strong> If $\{a_n\}$ has a monotone subsequence, then $\{a_n\}$ is bounded.</li>
      </ul>`,
      questionZh: String.raw`<p>对任意实数列 $\{a_n\}$，以下四个命题中<strong>唯一恒成立</strong>的是哪一项？</p>
      <ul>
        <li><strong>(A)</strong> 若 $\lim_{n\to\infty} |a_{n+1} - a_n| = 0$，则 $\{a_n\}$ 是柯西列。</li>
        <li><strong>(B)</strong> 若 $\{a_n\}$ 有界且存在收敛子列，则 $\{a_n\}$ 收敛。</li>
        <li><strong>(C)</strong> 若 $\{a_n\}$ 是柯西列，则 $\{a_n\}$ 有界且其任意子列均收敛到同一个有限极限。</li>
        <li><strong>(D)</strong> 若 $\{a_n\}$ 存在单调子列，则 $\{a_n\}$ 有界。</li>
      </ul>`,
      hintEn: String.raw`Test each option against our core counterexamples ($H_n$, $(-1)^n$, and $a_n = n$) and chain Theorems 20, 11, and 17 for the surviving option.`,
      hintZh: String.raw`用本章典型反例（$H_n$、$(-1)^n$、$a_n = n$）逐个筛除干扰项，再串联定理 20、定理 11 与定理 17 验证正确项。`,
      answerShortEn: String.raw`<strong>(C)</strong> (Cauchy $\Rightarrow$ convergent by Theorem 20 $\Rightarrow$ bounded by Theorem 11 and all subsequences share the same limit by Theorem 17).`,
      answerShortZh: String.raw`<strong>(C)</strong>（柯西列由定理 20 收敛，进而由定理 11 有界、由定理 17 一切子列收敛于同一有限极限）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Chain Theorem 20 (Cauchy $\iff$ convergent in $\mathbb{R}$), Theorem 11 (convergent $\Rightarrow$ bounded), and Theorem 17 (every subsequence shares the limit), while disproving (A), (B), (D) with concrete counterexamples.</p>
      <ol>
        <li><strong>(A) is FALSE:</strong> Counterexample $a_n = H_n = \sum_{k=1}^n \frac{1}{k}$ (or $a_n = \sqrt{n}$), where $|a_{n+1} - a_n| \to 0$ yet $\{a_n\}$ is not Cauchy (2023–24 Q2e).</li>
        <li><strong>(B) is FALSE:</strong> Counterexample $a_n = (-1)^n$, which is bounded and has the convergent subsequence $a_{2k} = 1 \to 1$, yet diverges. (By Bolzano–Weierstrass, <em>every</em> bounded sequence has a convergent subsequence!)</li>
        <li><strong>(C) is TRUE:</strong> If $\{a_n\}$ is Cauchy in $\mathbb{R}$, Theorem 20 guarantees $\{a_n\}$ converges to some $A \in \mathbb{R}$. Then Theorem 11 guarantees $\{a_n\}$ is bounded, and Theorem 17 guarantees every subsequence converges to $A$.</li>
        <li><strong>(D) is FALSE:</strong> By Theorem 18, <em>every</em> real sequence—including unbounded $a_n = n$—has a monotone subsequence. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Keep the exact implication map sharp: $\text{Cauchy} \iff \text{Convergent} \implies \text{Bounded} \implies \text{Has convergent subsequence} \implies \text{Has monotone subsequence}$ (where Theorem 18 shows the last property holds unconditionally for all sequences).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>串起定理 20（柯西 $\iff$ 收敛）、定理 11（收敛 $\Rightarrow$ 有界）与定理 17（子列共享极限），同时用标准反例逐一排除其余三项。</p>
      <ol>
        <li><strong>(A) 错：</strong>反例 $H_n = \sum_{k=1}^n \frac{1}{k}$（或 $\sqrt{n}$），满足相邻差趋于 $0$ 但非柯西列（2023–24 Q2e）。</li>
        <li><strong>(B) 错：</strong>反例 $(-1)^n$ 有界且偶子列收敛于 $1$，但原数列发散（由定理 19，任意有界数列本来就都有收敛子列）。</li>
        <li><strong>(C) 正确：</strong>实数柯西列由定理 20 收敛于唯一有限实数 $A$，从而由定理 11 有界，且由定理 17 任意子列均收敛于 $A$。</li>
        <li><strong>(D) 错：</strong>由定理 18，任何实数列（包括无界的 $a_n = n$）都有单调子列。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>牢记单向蕴含链：柯西列 $\iff$ 收敛 $\implies$ 有界 $\implies$ 有收敛子列，而“有单调子列”对全体实数列无条件成立。</p>`
    },

    /* ---------- HARD (q12–q14) ---------- */
    {
      id: "sas-ch3-q12",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted exercise · Sec. 2.6 Implicit-Inequality MCT (2025–26 Q1f Dual)",
      sourceTagZh: "改编例题 · 2.6 节隐式不等式单调收敛（2025–26 Q1f 对偶压轴）",
      questionEn: String.raw`<p>Let $\{a_n\}$ be a sequence of real numbers such that for all $n \in \mathbb{N}$,</p>
      $$0 < a_n < 2 \qquad \text{and} \qquad a_n(2 - a_{n+1}) > 1.$$
      <p>Show that $\{a_n\}$ is strictly decreasing, prove that $\{a_n\}$ converges, and find $\lim_{n\to\infty} a_n$. (Also verify that such sequences actually exist by naming one explicit example!)</p>`,
      questionZh: String.raw`<p>设实数列 $\{a_n\}$ 对一切 $n \in \mathbb{N}$ 满足</p>
      $$0 < a_n < 2 \qquad \text{且} \qquad a_n(2 - a_{n+1}) > 1.$$
      <p>证明 $\{a_n\}$ 严格递减、收敛，并求出 $\lim_{n\to\infty} a_n$。（最后请给出一个显式例子验证满足题设的数列确实存在。）</p>`,
      hintEn: String.raw`Divide $a_n(2 - a_{n+1}) > 1$ by $a_n > 0$ to isolate $a_{n+1}$, compute $a_{n+1} - a_n$, and look for a perfect square $-(a_n - 1)^2$. Then execute Steps 2 and 3 of the MCT template.`,
      hintZh: String.raw`在 $a_n(2 - a_{n+1}) > 1$ 两边同除以 $a_n > 0$ 解出 $a_{n+1}$ 的上界，再计算 $a_{n+1} - a_n$ 并凑出完全平方 $-(a_n - 1)^2$，随后走完 MCT 第二、三步。`,
      answerShortEn: String.raw`Strictly decreasing ($a_{n+1} - a_n < -\frac{(a_n - 1)^2}{a_n} \le 0$), bounded below by $0$, convergent by MCT with $\lim_{n\to\infty} a_n = 1$; explicit witness $a_n = 1 + 2^{-n}$.`,
      answerShortZh: String.raw`严格递减（$a_{n+1} - a_n < -\frac{(a_n - 1)^2}{a_n} \le 0$）、有下界 $0$，由 MCT 收敛且 $\lim_{n\to\infty} a_n = 1$；显式构造例 $a_n = 1 + 2^{-n}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Isolating $a_{n+1}$ turns $a_{n+1} - a_n$ into a negative-definite perfect square $-\frac{(a_n - 1)^2}{a_n} \le 0$, unlocking all three MCT steps cleanly.</p>
      <ol>
        <li><strong>Step 1 (Strict monotonicity):</strong> Because $a_n > 0$, dividing $a_n(2 - a_{n+1}) > 1$ by $a_n$ yields $2 - a_{n+1} > \frac{1}{a_n}$, i.e., $a_{n+1} < 2 - \frac{1}{a_n}$. Subtracting $a_n$ gives
        $$a_{n+1} - a_n < 2 - \frac{1}{a_n} - a_n = -\frac{a_n^2 - 2a_n + 1}{a_n} = -\frac{(a_n - 1)^2}{a_n} \le 0.$$
        Because the first inequality is strict ($<$), we obtain $a_{n+1} - a_n < 0$, so $\{a_n\}$ is <strong>strictly decreasing</strong> for all $n \in \mathbb{N}$.</li>
        <li><strong>Step 2 (Boundedness &amp; Existence via MCT):</strong> Since $\{a_n\}$ is strictly decreasing and bounded below by $0$ (from $0 < a_n < 2$, and bounded above by $a_1 < 2$), Theorem 14 (Monotone Convergence Theorem) guarantees that $L := \lim_{n\to\infty} a_n \in \mathbb{R}$ exists, with $0 \le L \le 2$.</li>
        <li><strong>Step 3 (Limit value):</strong> Passing to the limit as $n \to \infty$ in $a_n(2 - a_{n+1}) > 1$ using Theorem 12 and Order Preservation (Corollary 3, where $>$ becomes $\ge$) gives
        $$L(2 - L) \ge 1 \iff L^2 - 2L + 1 \le 0 \iff (L - 1)^2 \le 0.$$
        Since $(L - 1)^2 \ge 0$ for every real $L$, we must have $(L - 1)^2 = 0$, hence $\lim_{n\to\infty} a_n = 1$.</li>
        <li><strong>Non-vacuousness check (explicit witness):</strong> Take $a_n = 1 + 2^{-n}$. Clearly $1 < a_n \le \frac{3}{2} < 2$ for all $n \in \mathbb{N}$, and
        $$a_n(2 - a_{n+1}) = (1 + 2^{-n})(1 - 2^{-n-1}) = 1 + 2^{-n-1}(1 - 2^{-n}) > 1 \qquad (\forall n \in \mathbb{N}). \quad \square$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever an exam gives $a_n(c - a_{n+1}) > (c/2)^2$ (or $(c - a_n)a_{n+1} > (c/2)^2$ as in 2025–26 Q1f with $c = 1$), AM-GM / completing the square around $c/2$ simultaneously proves monotonicity and forces the limit $L = c/2$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>解出 $a_{n+1}$ 后作差配方得 $-\frac{(a_n - 1)^2}{a_n} \le 0$，一举完成单调性，再用 MCT 与保序性配方锁定极限 $1$。</p>
      <ol>
        <li><strong>第一步（严格递减）：</strong>因 $a_n > 0$，由 $a_n(2 - a_{n+1}) > 1$ 得 $a_{n+1} < 2 - \frac{1}{a_n}$，从而
        $$a_{n+1} - a_n < 2 - \frac{1}{a_n} - a_n = -\frac{(a_n - 1)^2}{a_n} \le 0,$$
        故对一切 $n \in \mathbb{N}$ 有 $a_{n+1} < a_n$，数列严格递减。</li>
        <li><strong>第二步（有界性与 MCT）：</strong>由已知 $a_n > 0$ 知 $\{a_n\}$ 严格递减且有下界 $0$，依定理 14（MCT）知有限极限 $L := \lim_{n\to\infty} a_n \in [0, 2]$ 存在。</li>
        <li><strong>第三步（保序性求极限）：</strong>在 $a_n(2 - a_{n+1}) > 1$ 两边令 $n \to \infty$（定理 12 与推论 3）得
        $$L(2 - L) \ge 1 \iff (L - 1)^2 \le 0,$$
        故唯一可能为 $L = 1$。</li>
        <li><strong>存在性构造校验：</strong>取 $a_n = 1 + 2^{-n}$，则 $0 < a_n \le \frac{3}{2} < 2$ 且 $a_n(2 - a_{n+1}) = (1 + 2^{-n})(1 - 2^{-n-1}) = 1 + 2^{-n-1}(1 - 2^{-n}) > 1$ 对一切 $n \in \mathbb{N}$ 成立，说明题设非空。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>形如 $a_n(c - a_{n+1}) > (c/2)^2$ 或 $(c - a_n)a_{n+1} > (c/2)^2$（2025–26 Q1f 即 $c = 1$）的不等式，本质都是利用均值不等式/完全平方把极限锁死在对称中心 $c/2$。</p>`
    },
    {
      id: "sas-ch3-q13",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted exercise · Sec. 2.11 Contractive Sequences via Cauchy Criterion",
      sourceTagZh: "改编例题 · 2.11 节压缩数列（非单调情形）与柯西收敛准则综合证明",
      questionEn: String.raw`<p>A real sequence $\{x_n\}$ is called <strong>contractive</strong> if there exists a constant $r \in (0, 1)$ such that</p>
      $$|x_{n+2} - x_{n+1}| \le r |x_{n+1} - x_n| \qquad \text{for all } n \in \mathbb{N}.$$
      <ol>
        <li>Prove by induction that $|x_{n+1} - x_n| \le r^{n-1}|x_2 - x_1|$ for all $n \in \mathbb{N}$.</li>
        <li>Prove using the <strong>Bolzano–Cauchy convergence criterion (Theorem 20)</strong> that every contractive sequence converges in $\mathbb{R}$.</li>
        <li>Apply this to the <em>non-monotone</em> sequence $x_1 = 0$, $x_2 = 1$, $x_{n+2} = \frac{1}{3}x_{n+1} + \frac{2}{3}x_n$ ($n \in \mathbb{N}$) to prove convergence and find $\lim_{n\to\infty} x_n$.</li>
      </ol>`,
      questionZh: String.raw`<p>若存在常数 $r \in (0, 1)$ 使实数列 $\{x_n\}$ 对一切 $n \in \mathbb{N}$ 满足</p>
      $$|x_{n+2} - x_{n+1}| \le r |x_{n+1} - x_n|,$$
      <p>则称 $\{x_n\}$ 为<strong>压缩数列（contractive sequence）</strong>。</p>
      <ol>
        <li>用数学归纳法证明：对一切 $n \in \mathbb{N}$，$|x_{n+1} - x_n| \le r^{n-1}|x_2 - x_1|$。</li>
        <li>利用<strong>波尔查诺–柯西收敛准则（定理 20）</strong>证明任意压缩数列必在 $\mathbb{R}$ 中收敛。</li>
        <li>将结论应用于<strong>非单调</strong>递推数列 $x_1 = 0,\ x_2 = 1,\ x_{n+2} = \frac{1}{3}x_{n+1} + \frac{2}{3}x_n$，证明其收敛并求出 $\lim_{n\to\infty} x_n$。</li>
      </ol>`,
      hintEn: String.raw`In (2), telescope $x_m - x_n = \sum_{k=n}^{m-1}(x_{k+1} - x_k)$ and bound by a geometric tail in $r$. In (3), rewrite $x_{n+2} - x_{n+1}$ as a constant multiple of $x_{n+1} - x_n$ to identify the contraction factor $r$, then find a conserved linear combination $x_{n+1} + c x_n$ (or sum the telescoping geometric steps) to pin down the exact limit.`,
      hintZh: String.raw`第（2）问将 $x_m - x_n$ 裂项为 $\sum_{k=n}^{m-1}(x_{k+1}-x_k)$ 并用关于 $r$ 的等比尾和上界控制；第（3）问将 $x_{n+2} - x_{n+1}$ 改写为 $x_{n+1} - x_n$ 的常数倍以确定压缩比 $r$，再寻找守恒线性组合 $x_{n+1} + c x_n$（或对相邻差作等比求和）求出精确极限。`,
      answerShortEn: String.raw`(1)–(2) $|x_m - x_n| \le \frac{r^{n-1}}{1 - r}|x_2 - x_1| \to 0$, so $\{x_n\}$ is Cauchy and converges by Theorem 20; (3) $r = \frac{2}{3}$, and $\lim_{n\to\infty} x_n = \frac{3}{5}$.`,
      answerShortZh: String.raw`（1）–（2）$|x_m - x_n| \le \frac{r^{n-1}}{1 - r}|x_2 - x_1| \to 0$，由定理 20 收敛；（3）压缩比 $r = \frac{2}{3}$，极限 $\lim_{n\to\infty} x_n = \frac{3}{5}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Contractive sequences illustrate why the Cauchy criterion outperforms MCT: even when terms oscillate across the limit (like $x_n$ in Part 3), geometrically decaying step sizes force $|x_m - x_n| \to 0$.</p>
      <ol>
        <li><strong>Part (1) — Induction:</strong> Base case $n = 1$: $|x_2 - x_1| \le r^0 |x_2 - x_1|$ holds with equality. If $|x_{k+1} - x_k| \le r^{k-1}|x_2 - x_1|$, then the contraction hypothesis yields $|x_{k+2} - x_{k+1}| \le r|x_{k+1} - x_k| \le r^k |x_2 - x_1|$. By induction, the bound holds for all $n \in \mathbb{N}$.</li>
        <li><strong>Part (2) — Cauchy proof via Theorem 20:</strong> If $x_2 = x_1$, then $x_n = x_1$ is constant and trivially converges. Assume $|x_2 - x_1| > 0$, and fix any $\varepsilon > 0$. For any integers $m > n \ge 1$, telescoping and applying Part (1) gives
        $$|x_m - x_n| = \left|\sum_{k=n}^{m-1}(x_{k+1} - x_k)\right| \le \sum_{k=n}^{m-1} r^{k-1}|x_2 - x_1| = |x_2 - x_1|\frac{r^{n-1} - r^{m-1}}{1 - r} < \frac{|x_2 - x_1|}{1 - r} r^{n-1}.$$
        Since $0 < r < 1$, $r^{n-1} \to 0$ (Chapter 2, Example 26(ii)), so there exists $N \in \mathbb{N}$ such that $\frac{|x_2 - x_1|}{1 - r} r^{N-1} < \varepsilon$. Then for all $m, n \ge N$ (handling $m = n$ and $m < n$ by symmetry), $|x_m - x_n| < \varepsilon$. Hence $\{x_n\}$ is Cauchy and converges by Theorem 20.</li>
        <li><strong>Part (3) — Application to $x_{n+2} = \frac{1}{3}x_{n+1} + \frac{2}{3}x_n$:</strong> Subtracting $x_{n+1}$ from both sides gives
        $$x_{n+2} - x_{n+1} = -\frac{2}{3}(x_{n+1} - x_n) \implies |x_{n+2} - x_{n+1}| = \frac{2}{3}|x_{n+1} - x_n|.$$
        Thus $\{x_n\}$ is contractive with $r = \frac{2}{3} \in (0, 1)$, so $L := \lim_{n\to\infty} x_n \in \mathbb{R}$ exists by Part (2) (note $x_1 = 0 < x_2 = 1 > x_3 = \frac{1}{3} < x_4 = \frac{7}{9}$, so $\{x_n\}$ is <em>not</em> monotone!). To find $L$, notice that rearranging the recurrence gives the invariant
        $$x_{n+2} + \frac{2}{3}x_{n+1} = x_{n+1} + \frac{2}{3}x_n = \cdots = x_2 + \frac{2}{3}x_1 = 1 \qquad (\forall n \in \mathbb{N}).$$
        (Equivalently, telescoping $x_n = x_1 + \sum_{k=1}^{n-1}\left(-\frac{2}{3}\right)^{k-1} = \frac{1 - (-2/3)^{n-1}}{5/3}$.) Letting $n \to \infty$ gives $\frac{5}{3}L = 1$, hence $\lim_{n\to\infty} x_n = \frac{3}{5}$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Notice that blindly substituting $L$ into $x_{n+2} = \frac{1}{3}x_{n+1} + \frac{2}{3}x_n$ only yields the tautology $L = L$; finding the conserved linear combination $x_{n+1} + \frac{2}{3}x_n = 1$ (or telescoping the differences) pins down $L = \frac{3}{5}$ uniquely.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>压缩数列展示了柯西准则超越 MCT 的真正威力——哪怕数列绕着极限来回振荡（非单调），只要步长按公比 $r \in (0, 1)$ 衰减，就必然成为柯西列并收敛。</p>
      <ol>
        <li><strong>第（1）问（归纳法）：</strong>$n = 1$ 时等号成立；由归纳假设与压缩条件得 $|x_{k+2} - x_{k+1}| \le r|x_{k+1} - x_k| \le r^k|x_2 - x_1|$，归纳完成。</li>
        <li><strong>第（2）问（定理 20 证收敛）：</strong>若 $x_2 = x_1$ 则为常值列显然收敛。设 $|x_2 - x_1| > 0$，任取 $\varepsilon > 0$。对任意 $m > n \ge 1$，裂项并用第（1）问得
        $$|x_m - x_n| \le \sum_{k=n}^{m-1} r^{k-1}|x_2 - x_1| = |x_2 - x_1|\frac{r^{n-1} - r^{m-1}}{1 - r} < \frac{|x_2 - x_1|}{1 - r}r^{n-1}.$$
        由 $0 < r < 1$ 知 $r^{n-1} \to 0$，存在 $N \in \mathbb{N}$ 使 $\frac{|x_2 - x_1|}{1 - r}r^{N-1} < \varepsilon$。结合 $m = n$ 与对称性知对一切 $m, n \ge N$ 有 $|x_m - x_n| < \varepsilon$，由定理 20 收敛。</li>
        <li><strong>第（3）问（具体求解）：</strong>递推式两边同减 $x_{n+1}$ 得 $x_{n+2} - x_{n+1} = -\frac{2}{3}(x_{n+1} - x_n)$，故 $r = \frac{2}{3} \in (0, 1)$，由第（2）问知极限 $L \in \mathbb{R}$ 存在（且前几项 $0, 1, \frac{1}{3}, \frac{7}{9}$ 振荡不单调）。移项得递推不变量
        $$x_{n+2} + \frac{2}{3}x_{n+1} = x_{n+1} + \frac{2}{3}x_n = \cdots = x_2 + \frac{2}{3}x_1 = 1$$
        （等价于裂项求和 $x_n = \sum_{k=1}^{n-1}(-\frac{2}{3})^{k-1} = \frac{3}{5}\left(1 - (-\frac{2}{3})^{n-1}\right)$）。两边令 $n \to \infty$ 得 $\frac{5}{3}L = 1 \implies L = \frac{3}{5}$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>直接往 $x_{n+2} = \frac{1}{3}x_{n+1} + \frac{2}{3}x_n$ 代入 $L$ 只会得到恒等式 $L = L$，无法定出极限；利用守恒量 $x_{n+1} + \frac{2}{3}x_n = \text{const}$ 才能把初值 $x_1, x_2$ 传递到极限。</p>`
    },
    {
      id: "sas-ch3-q14",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted exercise · Sec. 2.12 Lemma 5 Root–Ratio Chain & Strict Inequality (2024–25 Q1g Extension)",
      sourceTagZh: "改编例题 · 2.12 节引理 5 阶乘根值极限与严格不等反例（2024–25 Q1g 进阶）",
      questionEn: String.raw`<ol>
        <li>Using <strong>Lemma 5</strong> and <strong>Theorem 22</strong> (without Stirling's formula), prove that
        $$\lim_{n\to\infty} \frac{\big((2n)!\big)^{1/n}}{n^2} = \frac{4}{e^2}.$$</li>
        <li>Construct a sequence of strictly positive numbers $\{d_n\}$ such that $\lim_{n\to\infty} (d_n)^{1/n}$ exists, yet $\lim_{n\to\infty} \frac{d_{n+1}}{d_n}$ does <strong>not</strong> exist, and compute all four numbers in Lemma 5 for your example.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>利用<strong>引理 5</strong> 与<strong>定理 22</strong>（不得使用斯特林近似公式），证明
        $$\lim_{n\to\infty} \frac{\big((2n)!\big)^{1/n}}{n^2} = \frac{4}{e^2}.$$</li>
        <li>构造一个严格正数列 $\{d_n\}$，使其根值极限 $\lim_{n\to\infty} (d_n)^{1/n}$ 存在，但比值极限 $\lim_{n\to\infty} \frac{d_{n+1}}{d_n}$ <strong>不存在</strong>，并算出引理 5 不等式链中的全部四个数值。</li>
      </ol>`,
      hintEn: String.raw`In (1), write the expression as $(c_n)^{1/n}$ with $c_n = \frac{(2n)!}{n^{2n}}$ and simplify $\frac{c_{n+1}}{c_n}$ using Definition 18. In (2), let consecutive ratios alternate between two positive constants (e.g., $3$ and $1$).`,
      hintZh: String.raw`第（1）问令 $c_n = \frac{(2n)!}{n^{2n}}$，化简 $\frac{c_{n+1}}{c_n}$ 并结合定义 18 与引理 5；第（2）问构造相邻比值在两个正数（如 $3$ 与 $1$）间交替的正数列，使 $d_n^{1/n}$ 收敛于两者的几何平均。`,
      answerShortEn: String.raw`(1) With $c_n = \frac{(2n)!}{n^{2n}}$, $\frac{c_{n+1}}{c_n} = \frac{2(2n+1)}{n+1}\left(1 + \frac{1}{n}\right)^{-2n} \to \frac{4}{e^2}$, so $c_n^{1/n} \to \frac{4}{e^2}$ by Lemma 5; (2) $d_{2k-1} = 3^{k-1},\ d_{2k} = 3^k$ gives $1 < \sqrt{3} = \sqrt{3} < 3$.`,
      answerShortZh: String.raw`（1）取 $c_n = \frac{(2n)!}{n^{2n}}$，得 $\frac{c_{n+1}}{c_n} \to \frac{4}{e^2}$，由引理 5 得极限 $\frac{4}{e^2}$；（2）取 $d_{2k-1} = 3^{k-1},\ d_{2k} = 3^k$，四数严格满足 $1 < \sqrt{3} = \sqrt{3} < 3$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Absorb $n^2$ inside the $n$th root as $n^{2n}$ so Lemma 5 converts $(2n)!$ into a simple product $(2n+2)(2n+1)$; for Part (2), alternating ratio steps $3, 1, 3, 1, \dots$ average geometrically to $\sqrt{3}$ under an $n$th root.</p>
      <ol>
        <li><strong>Part (1) — Applying Lemma 5 to $c_n := \frac{(2n)!}{n^{2n}} > 0$:</strong> Observe that $(c_n)^{1/n} = \frac{((2n)!)^{1/n}}{n^2}$. Compute the consecutive ratio:
        $$\frac{c_{n+1}}{c_n} = \frac{(2n+2)!}{(n+1)^{2n+2}} \cdot \frac{n^{2n}}{(2n)!} = \frac{(2n+2)(2n+1)}{(n+1)^2} \cdot \left(\frac{n}{n+1}\right)^{2n} = \frac{2(2n+1)}{n+1} \cdot \left[\left(1 + \frac{1}{n}\right)^n\right]^{-2}.$$
        As $n \to \infty$, $\frac{2(2n+1)}{n+1} = \frac{4 + 2/n}{1 + 1/n} \to 4$ and $\left(1 + \frac{1}{n}\right)^n \to e$ (Definition 18), so by Theorem 12,
        $$\lim_{n\to\infty} \frac{c_{n+1}}{c_n} = 4 \cdot e^{-2} = \frac{4}{e^2}.$$
        By Lemma 5, $\frac{4}{e^2} \le \liminf_{n\to\infty} (c_n)^{1/n} \le \limsup_{n\to\infty} (c_n)^{1/n} \le \frac{4}{e^2}$. Hence by Theorem 22, $\lim_{n\to\infty} \frac{((2n)!)^{1/n}}{n^2} = \frac{4}{e^2}$.</li>
        <li><strong>Part (2) — Strict inequality witness:</strong> Define $d_{2k-1} := 3^{k-1}$ and $d_{2k} := 3^k$ for all $k \in \mathbb{N}$ (so $d_n: 1, 3, 3, 9, 9, 27, \dots$, all strictly positive).
          <ul>
            <li><em>Consecutive ratios:</em> $\frac{d_{2k}}{d_{2k-1}} = \frac{3^k}{3^{k-1}} = 3$, whereas $\frac{d_{2k+1}}{d_{2k}} = \frac{3^k}{3^k} = 1$. Since even and odd indices partition $\mathbb{N}$, $\liminf_{n\to\infty} \frac{d_{n+1}}{d_n} = 1$ and $\limsup_{n\to\infty} \frac{d_{n+1}}{d_n} = 3$, so $\lim \frac{d_{n+1}}{d_n}$ does not exist (Theorem 22).</li>
            <li><em>$n$th roots:</em> For even $n = 2k$, $(d_{2k})^{1/(2k)} = (3^k)^{1/(2k)} = \sqrt{3}$. For odd $n = 2k - 1$, $(d_{2k-1})^{1/(2k-1)} = 3^{\frac{k-1}{2k-1}} = 3^{\frac{1}{2}} \cdot 3^{-\frac{1}{2(2k-1)}} \to \sqrt{3}$ (since $3^{1/m} \to 1$). Both complementary subsequences converge to $\sqrt{3}$, so $\liminf_{n\to\infty} (d_n)^{1/n} = \limsup_{n\to\infty} (d_n)^{1/n} = \lim_{n\to\infty} (d_n)^{1/n} = \sqrt{3}$.</li>
          </ul>
          Thus Lemma 5 reads strictly as $1 < \sqrt{3} = \sqrt{3} < 3$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Part (2) is the exact mechanism behind Chapters 5–6: whenever a series or power series has alternating growth factors (like 2024–25 Q2h), the Ratio Test fails while Cauchy's Root Test / Cauchy–Hadamard succeeds.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong>第（1）问把分母 $n^2$ 收进 $n$ 次根号化为 $n^{2n}$，借引理 5 将阶乘比值约分为一次有理式与 $(1+1/n)^{-2n}$；第（2）问让相邻比值在 $3$ 与 $1$ 间交替，开 $n$ 次方后几何平均收敛到 $\sqrt{3}$。</p>
      <ol>
        <li><strong>第（1）问：</strong>令正数列 $c_n := \frac{(2n)!}{n^{2n}}$，则 $(c_n)^{1/n} = \frac{((2n)!)^{1/n}}{n^2}$。计算比值：
        $$\frac{c_{n+1}}{c_n} = \frac{(2n+2)(2n+1)}{(n+1)^2}\cdot\left(\frac{n}{n+1}\right)^{2n} = \frac{2(2n+1)}{n+1}\cdot\left[\left(1 + \frac{1}{n}\right)^n\right]^{-2} \to 4\cdot e^{-2} = \frac{4}{e^2}.$$
        由引理 5 夹出 $\liminf (c_n)^{1/n} = \limsup (c_n)^{1/n} = \frac{4}{e^2}$，再由定理 22 得极限为 $\frac{4}{e^2}$。</li>
        <li><strong>第（2）问：</strong>令 $d_{2k-1} := 3^{k-1},\ d_{2k} := 3^k$（$k \in \mathbb{N}$，严格为正）：
          <ul>
            <li><em>相邻比值：</em>$\frac{d_{2k}}{d_{2k-1}} = 3$，$\frac{d_{2k+1}}{d_{2k}} = 1$，奇偶穷尽 $\mathbb{N}$，故 $\liminf \frac{d_{n+1}}{d_n} = 1$，$\limsup \frac{d_{n+1}}{d_n} = 3$，比值极限不存在；</li>
            <li><em>$n$ 次根值：</em>偶子列 $(d_{2k})^{1/(2k)} = \sqrt{3}$，奇子列 $(d_{2k-1})^{1/(2k-1)} = \sqrt{3}\cdot 3^{-\frac{1}{2(2k-1)}} \to \sqrt{3}$，故 $\liminf (d_n)^{1/n} = \limsup (d_n)^{1/n} = \lim (d_n)^{1/n} = \sqrt{3}$。</li>
          </ul>
          引理 5 四数满足严格不等式链 $1 < \sqrt{3} = \sqrt{3} < 3$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong>第（2）问揭示了第 5–6 章的根本现象：对系数交替伸缩的级数或幂级数（如 2024–25 Q2h），比值法失效而根值法 / 柯西–阿达马公式依然精准有效。</p>`
    }
  ]
};

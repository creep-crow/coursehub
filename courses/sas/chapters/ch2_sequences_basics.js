/* Course: sas | ch2_sequences_basics.js — Chapter 2: Sequences I (Notes Sec. 2.1–2.5, pp. 15–20) */
CourseHub.data("sas").ch2 = {
  id: "ch2",
  number: "Chapter 2 · Notes Sec. 2.1–2.5",
  titleEn: "Sequences I: Limits, Algebra of Limits & Squeeze Theorem",
  titleZh: "第 2 章：数列极限、运算法则与夹逼定理",
  subtitleEn: "Convergent sequences and the ε–N definition, divergence to ±∞, uniqueness, boundedness and harmonic divergence, algebra of limits and the denominator-zero trap, order preservation, the Sandwich/Squeeze Theorem, n^(1/n) → 1, and fundamental null sequences.",
  subtitleZh: "收敛数列的 ε–N 定义、发散至 ±∞、极限唯一性与有界性（含调和部分和发散）、四则运算法则与分母趋零陷阱、保序性与夹逼定理、√[n]{n} → 1 及常见无穷小数列的增长阶层级。",
  examWeight: "高频核心 · 2023–26 历年约占 14–18/50 分（Q1(a) 定义连续三年必考）",
  keyTakeaways: [
    {
      en: "Convergence (Def. 13) means $\\forall \\varepsilon > 0,\\ \\exists N \\in \\mathbb{N}$ such that $|a_n - l| < \\varepsilon$ for all $n \\ge N$, where $l \\in \\mathbb{R}$ is strictly finite. Never swap the quantifiers to $\\exists N\\,\\forall \\varepsilon$ (which forces $a_n = l$ eventually) — this is the single most common error flagged on Q1(a) across 2023–26.",
      zh: "收敛（定义 13）指存在有限实数 $l \\in \\mathbb{R}$，使得 $\\forall \\varepsilon > 0,\\ \\exists N \\in \\mathbb{N}$，当 $n \\ge N$ 时总有 $|a_n - l| < \\varepsilon$。切忌将量词顺序颠倒为 $\\exists N\\,\\forall \\varepsilon$（那会强迫数列从某项起恒等于 $l$），这是 2023–26 年 Q1(a) 考官反复指出的首要丢分点。"
    },
    {
      en: "Divergence to $\\infty$ or $-\\infty$ (Def. 14) is still divergence, not convergence. Algebra of Limits (Thm. 12) applies only to finitely convergent sequences — proofs that $a_n + b_n \\to \\infty$ or $b_n \\to \\infty$ must work directly from Definition 14 with an explicit threshold $N = \\max\\{N_1, N_2\\}$.",
      zh: "发散至 $+\\infty$ 或 $-\\infty$（定义 14）仍属发散而非收敛。极限四则运算法则（定理 12）仅适用于收敛到有限实数的数列；证明 $a_n + b_n \\to \\infty$ 或由比值推发散至 $\\infty$ 时，必须直接回到定义 14 构造明确的 $N = \\max\\{N_1, N_2\\}$。"
    },
    {
      en: "Every convergent sequence has a unique limit (Thm. 10) and is bounded (Thm. 11), so unboundedness immediately proves divergence (Cor. 2, e.g. harmonic partial sums in Ex. 20). The converse fails: $\\{(-1)^n\\}$ is bounded yet diverges. In the Quotient Rule (Thm. 12(c)), $\\lim y_n \\neq 0$ is mandatory — ignoring $a = 0$ breaks $\\lim (a_{n+1}/a_n) = 1$ (2023–24 Q2(a)).",
      zh: "收敛数列必具唯一极限（定理 10）且必有界（定理 11），故无界必发散（推论 2，如例 20 调和部分和）；但有界未必收敛（反例 $\\{(-1)^n\\}$）。商法则（定理 12(c)）严格要求分母极限非零，忽略 $a = 0$ 会直接踩中 2023–24 Q2(a) 的经典陷阱。"
    },
    {
      en: "Limits preserve weak inequalities ($x_n \\le y_n \\implies \\lim x_n \\le \\lim y_n$, Cor. 3), never strict ones ($0 < 1/n$ yet both tend to $0$). The Sandwich/Squeeze Theorem (Thm. 13) both proves convergence of the middle sequence and pins down its limit — driving $\\frac{\\sin n\\theta}{n} \\to 0$, $\\frac{2^n}{n!} \\to 0$, $\\frac{n!}{n^n} \\to 0$, and $\\sqrt[n]{n} \\to 1$ (crucial for 2024–25 Q2(d)).",
      zh: "极限保持非严格不等号（推论 3：$x_n \\le y_n \\implies \\lim x_n \\le \\lim y_n$），但绝不保持严格不等号（反例 $0 < 1/n$）。夹逼定理（定理 13）可同时证明中间数列收敛并锁定极限，是 $\\frac{\\sin n\\theta}{n} \\to 0$、$\\frac{2^n}{n!} \\to 0$、$\\frac{n!}{n^n} \\to 0$ 与 $\\sqrt[n]{n} \\to 1$（2024–25 Q2(d) 必记结论）的核心引擎。"
    },
    {
      en: "The six standard null sequences (Ex. 26) encode the growth hierarchy $n^s \\ll \\lambda^n \\ll n! \\ll n^n$ ($s > 0,\\ \\lambda > 1$). Use this hierarchy to predict limits immediately, but never substitute hand-waving like \"$n!$ grows much faster than $1000^n$\" for a formal proof or test — official 2024–25 Q2(e) feedback explicitly warns this earns zero marks.",
      zh: "例 26 的六大无穷小数列刻画了增长阶层级 $n^s \\ll \\lambda^n \\ll n! \\ll n^n$（$s > 0,\\ \\lambda > 1$）。实战中可用该层级快速预判方向，但绝不可用“$n!$ 比 $1000^n$ 增长快得多”这类口头直觉代替严格放缩或判别法——2024–25 Q2(e) 考官反馈明确指出此类含糊表述不给分。"
    }
  ],
  sections: [
    {
      id: "2.1",
      titleEn: "2.1 Convergent Sequences & the ε–N Definition",
      titleZh: "2.1 收敛数列与 ε–N 定义",
      intuition: {
        en: String.raw`<p>Imagine plotting the terms $(n, a_n)$ of a sequence as dots across the horizontal axis $n = 1, 2, 3, \dots$, and drawing a horizontal corridor (tube) of half-width $\varepsilon > 0$ centered at height $l$, namely the strip $(l - \varepsilon, l + \varepsilon)$. Saying "$a_n$ converges to $l$" means: no matter how tightly an adversary shrinks the half-width $\varepsilon$, you can always draw a vertical cutoff line at some natural number $N$ so that <strong>every</strong> dot to the right of $N$ ($n \ge N$) lands strictly inside that strip.</p>
        <p>Why is this game-like formulation essential? Finitely many wild terms at the beginning ($n = 1, 2, \dots, N - 1$) never matter, because you can simply push the cutoff $N$ past them. Conversely, a sequence such as $a_n = (-1)^n$ hops endlessly between $-1$ and $+1$ (a gap of width $2$), so once the adversary sets $\varepsilon = 1$, no horizontal strip of total height $2$ can trap both $-1$ and $+1$ strictly inside it.</p>`,
        zh: String.raw`<p>把数列的各项 $(n, a_n)$ 在坐标系中画成一串横坐标为 $n = 1, 2, 3, \dots$ 的离散点，再围绕目标高度 $y = l$ 画一条半宽为 $\varepsilon > 0$ 的水平管道 $(l - \varepsilon, l + \varepsilon)$。数列“收敛到 $l$”的几何含义正是：无论对手把这条管道压得多窄（$\forall \varepsilon > 0$），你总能在横轴上找到一道竖直分界线 $N \in \mathbb{N}$，使得 $N$ 右侧的<strong>所有</strong>点（$n \ge N$）全都严格落进管道内部。</p>
        <p>这种“先给定精度 $\varepsilon$，再给出阈值 $N$”的博弈结构，精准抓住了极限的本质：前面有限项无论怎么剧烈跳动都无伤大雅，只要把 $N$ 往后推就能跳过它们；但像 $a_n = (-1)^n$ 那样永远在 $-1$ 与 $+1$ 之间来回跃迁（间距为 $2$）的数列，只要对手取 $\varepsilon = 1$，任何宽度为 $2$ 的开管道都无法同时容纳这两个点，因此必然发散。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 13 (Sequence & Convergent Sequence, Notes p. 15)",
          labelZh: "定义 13（数列与收敛数列的 ε–N 定义，讲义第 15 页）",
          contentEn: String.raw`<p><strong>Sequence (Inline definition, Notes p. 15):</strong> A <strong>sequence of real numbers</strong> (实数列), written $\{a_n\}$ or $(a_n)$ (and sometimes simply $a_n$ when context is clear), is a function $f : \mathbb{N} \to \mathbb{R}$ with $f(n) = a_n$, where $\mathbb{N} := \{1, 2, 3, \dots\}$ excludes $0$. The value $a_n$ is called the $n$th term.</p>
          <p><strong>Definition 13 (Limit of a sequence, Notes p. 15):</strong> A sequence $\{a_n\}$ <strong>converges</strong> (收敛) to a real number $l \in \mathbb{R}$ if for every $\varepsilon > 0$, there exists a natural number $N \in \mathbb{N}$ such that</p>
          $$|a_n - l| < \varepsilon \qquad \text{whenever } n \ge N.$$
          <p>In this case we call $\{a_n\}$ a <strong>convergent sequence</strong> with limit $l$, and write $a_n \to l$ as $n \to \infty$ or $\lim_{n\to\infty} a_n = l$. A sequence that fails to converge is said to <strong>diverge</strong> (发散).</p>
          <p><strong>Standard Two-Stage $\varepsilon$–$N$ Proof Template:</strong></p>
          <ol>
            <li><em>Scratchwork (not the proof itself):</em> Simplify or bound $|a_n - l|$ above by a simpler decreasing expression $g(n)$ (e.g. $C/n$), solve $g(n) < \varepsilon$ for $n$, and choose an integer $N \in \mathbb{N}$ exceeding that threshold using the floor function $[x]$ (largest integer $\le x$, equivalent to $\lfloor x \rfloor$).</li>
            <li><em>Formal forward proof:</em> Start with "Let $\varepsilon > 0$ be fixed." Define $N \in \mathbb{N}$ explicitly in terms of $\varepsilon$. Then assume $n \ge N$ and verify the chain $|a_n - l| \le \cdots < \varepsilon$.</li>
          </ol>`,
          contentZh: String.raw`<p><strong>数列（行内定义，讲义第 15 页）：</strong> <strong>实数列（sequence of real numbers）</strong> $\{a_n\}$（亦记作 $(a_n)$，语境清晰时简记 $a_n$）是指定义域为自然数集 $\mathbb{N} := \{1, 2, 3, \dots\}$（不含 $0$）、值域为 $\mathbb{R}$ 的函数 $f : \mathbb{N} \to \mathbb{R}$，其中 $a_n := f(n)$ 称为数列的第 $n$ 项。</p>
          <p><strong>定义 13（数列极限，讲义第 15 页）：</strong> 称数列 $\{a_n\}$ <strong>收敛（converge）</strong>于实数 $l \in \mathbb{R}$，若对任意 $\varepsilon > 0$，存在自然数 $N \in \mathbb{N}$，使得当 $n \ge N$ 时恒有</p>
          $$|a_n - l| < \varepsilon.$$
          <p>此时称 $\{a_n\}$ 为<strong>收敛数列（convergent sequence）</strong>，其极限为 $l$，记作 $a_n \to l\ (n \to \infty)$ 或 $\lim_{n\to\infty} a_n = l$。不收敛的数列称为<strong>发散（diverge）</strong>。</p>
          <p><strong>$\varepsilon$–$N$ 直接证明标准两步法：</strong></p>
          <ol>
            <li><em>草稿逆推：</em> 先化简或放大 $|a_n - l| \le g(n)$（如 $C/n$），由 $g(n) < \varepsilon$ 解出对 $n$ 的下界要求，并用讲义下取整记号 $[x]$（不超过 $x$ 的最大整数，等价于 $\lfloor x \rfloor$）构造自然数 $N \in \mathbb{N}$。</li>
            <li><em>正式顺写：</em> 开篇固定“任给 $\varepsilon > 0$”，明确写出依赖 $\varepsilon$ 的 $N \in \mathbb{N}$；随后在 $n \ge N$ 条件下正向推导出 $|a_n - l| \le \cdots < \varepsilon$。</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why we need it &amp; what it excludes:</strong> Informal phrases like "$a_n$ gets closer and closer to $l$" fail immediately—for instance, $1 + \frac{1}{n}$ gets closer and closer to $0$ yet converges to $1$, whereas $a_n = \frac{\sin n}{n}$ does not approach $0$ monotonically yet still converges to $0$. Note also that in Sections 2.1–2.11, "convergent" strictly requires a <em>finite</em> limit $l \in \mathbb{R}$: diverging to $\pm\infty$ is NOT convergence, and modifying finitely many initial terms never changes convergence or the limit.</p>
          <p><strong>Examiner Feedback Pitfall (2023–26 Q1(a) — Quantifier Order Swap):</strong></p>
          <ul>
            <li><em>Common Error:</em> Writing "There exists $N \in \mathbb{N}$ such that for every $\varepsilon > 0$ and all $n \ge N$, $|a_n - l| < \varepsilon$" ($\exists N\,\forall \varepsilon$).</li>
            <li><em>Why It Is Wrong:</em> Making $N$ independent of $\varepsilon$ forces $|a_n - l| < \varepsilon$ for <em>every</em> $\varepsilon > 0$ simultaneously at each fixed $n \ge N$, which implies $a_n = l$ identically for all $n \ge N$ (an eventually constant sequence!). Under that wrong definition, even $a_n = \frac{1}{n}$ would fail to converge to $0$.</li>
            <li><em>Correct Form:</em> Always place $\forall \varepsilon > 0$ <strong>before</strong> $\exists N \in \mathbb{N}$ (so $N = N(\varepsilon)$ is allowed to depend on $\varepsilon$), and explicitly specify $l \in \mathbb{R}$ and $n \ge N$.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>为何需要它与它排除了什么：</strong> 口语化的“越来越接近 $l$”在数学上漏洞百出——例如 $1 + \frac{1}{n}$ 越来越接近 $0$ 却收敛到 $1$，而 $\frac{\sin n}{n}$ 并非单调靠近 $0$ 却照样收敛到 $0$。同时注意，在第 2.1–2.11 节中“收敛”严格要求极限为<strong>有限实数</strong> $l \in \mathbb{R}$（发散至 $\pm\infty$ 不叫收敛），且改变数列前有限项不影响敛散性与极限值。</p>
          <p><strong>考官高频警示（2023–26 Q1(a) 连续三年强调 —— 量词顺序颠倒）：</strong></p>
          <ul>
            <li><em>常见错误写法：</em> 写成“存在自然数 $N$，使得对任意 $\varepsilon > 0$ 及所有 $n \ge N$ 均有 $|a_n - l| < \varepsilon$”（$\exists N\,\forall \varepsilon$）。</li>
            <li><em>为什么错：</em> 一旦 $N$ 不依赖 $\varepsilon$，对固定的 $n \ge N$ 就会有 $|a_n - l|$ 小于一切正数 $\varepsilon$，从而强迫 $a_n = l$ 恒成立（仅允许最终常值数列！），连 $a_n = \frac{1}{n}$ 都会被判为不收敛到 $0$。</li>
            <li><em>正确写法：</em> 必须先写 $\forall \varepsilon > 0$、再写 $\exists N \in \mathbb{N}$（允许 $N$ 依赖 $\varepsilon$），并写清有限极限 $l \in \mathbb{R}$ 以及适用条件 $n \ge N$。</li>
          </ul>`
        },
        {
          type: "example",
          labelEn: "Examples 15–18 (Direct ε–N Proofs & Divergence of (-1)^n, Notes pp. 15–16)",
          labelZh: "例 15–18（直接 ε–N 证明样板与 (-1)^n 的发散反例，讲义第 15–16 页）",
          contentEn: String.raw`<p>Four foundational blueprints from Notes pp. 15–16 illustrate direct use of Definition 13:</p>
          <ol>
            <li><strong>Example 15 (Constant sequence, p. 15):</strong> If $a_n = C$ for all $n \in \mathbb{N}$, then $\lim_{n\to\infty} a_n = C$. Given any $\varepsilon > 0$, take $N = 1$; for all $n \ge 1$, $|a_n - C| = 0 < \varepsilon$.</li>
            <li><strong>Example 16 (Reciprocal sequence, p. 15):</strong> $\lim_{n\to\infty} \frac{1}{n} = 0$. Given $\varepsilon > 0$, set $N = \left[\frac{1}{\varepsilon}\right] + 1 \in \mathbb{N}$ (where $[x]$ is the largest integer $\le x$). Since $N > \frac{1}{\varepsilon}$, for all $n \ge N$ we have $\left|\frac{1}{n} - 0\right| = \frac{1}{n} \le \frac{1}{N} < \varepsilon$.</li>
            <li><strong>Example 17 (Logarithmic reciprocal, pp. 15–16):</strong> $\lim_{n\to\infty} \frac{1}{\ln n} = 0$ (defined for $n \ge 2$). Given $\varepsilon > 0$, set $N = \left[e^{1/\varepsilon}\right] + 1$. Since $e^{1/\varepsilon} > 1$, we automatically have $N \ge 2$ and $n \ge N > e^{1/\varepsilon}$, so $\frac{1}{\ln n} \le \frac{1}{\ln N} < \frac{1}{\ln(e^{1/\varepsilon})} = \varepsilon$.</li>
            <li><strong>Example 18 (Canonical divergence counterexample, p. 16):</strong> $\{(-1)^n\}$ diverges. Suppose for contradiction that $(-1)^n \to A \in \mathbb{R}$. Taking $\varepsilon = 1$ in Definition 13 yields $N \in \mathbb{N}$ such that $|(-1)^n - A| < 1$ for all $n \ge N$. Picking one odd $n \ge N$ and one even $n \ge N$ gives $|A + 1| < 1$ and $|A - 1| < 1$. By the triangle inequality,
            $$2 = |(A + 1) - (A - 1)| \le |A + 1| + |A - 1| < 1 + 1 = 2,$$
            a contradiction! Hence $\{(-1)^n\}$ diverges.</li>
          </ol>
          <p><strong>Exam Benchmark (2023–24 Q1(b)):</strong> To prove $\frac{\cos n}{n^2} \to 0$ from Definition 13, use $|\cos n| \le 1$ to bound $\left|\frac{\cos n}{n^2} - 0\right| \le \frac{1}{n^2}$. Given $\varepsilon > 0$, choosing $N = \left[\frac{1}{\sqrt{\varepsilon}}\right] + 1$ (or simply $N = \left[\frac{1}{\varepsilon}\right] + 1$ since $\frac{1}{n^2} \le \frac{1}{n}$) gives $\left|\frac{\cos n}{n^2}\right| \le \frac{1}{n^2} \le \frac{1}{N^2} < \varepsilon$ for all $n \ge N$.</p>`,
          contentZh: String.raw`<p>讲义第 15–16 页给出了四道直接运用定义 13 的核心样板：</p>
          <ol>
            <li><strong>例 15（常值数列，p. 15）：</strong> 若 $a_n = C\ (\forall n \in \mathbb{N})$，则 $\lim_{n\to\infty} a_n = C$。任给 $\varepsilon > 0$，取 $N = 1$，对一切 $n \ge 1$ 均有 $|a_n - C| = 0 < \varepsilon$。</li>
            <li><strong>例 16（倒数数列，p. 15）：</strong> $\lim_{n\to\infty} \frac{1}{n} = 0$。任给 $\varepsilon > 0$，取 $N = \left[\frac{1}{\varepsilon}\right] + 1 \in \mathbb{N}$（$[x]$ 为下取整函数）。因 $N > \frac{1}{\varepsilon}$，对所有 $n \ge N$ 有 $\left|\frac{1}{n} - 0\right| = \frac{1}{n} \le \frac{1}{N} < \varepsilon$。</li>
            <li><strong>例 17（对数倒数数列，pp. 15–16）：</strong> $\lim_{n\to\infty} \frac{1}{\ln n} = 0$（从 $n \ge 2$ 起有定义）。任给 $\varepsilon > 0$，取 $N = \left[e^{1/\varepsilon}\right] + 1$。因 $e^{1/\varepsilon} > 1$，自然保证 $N \ge 2$ 且 $n \ge N > e^{1/\varepsilon}$，故 $\frac{1}{\ln n} \le \frac{1}{\ln N} < \frac{1}{\ln(e^{1/\varepsilon})} = \varepsilon$。</li>
            <li><strong>例 18（振荡发散标准反例，p. 16）：</strong> 证明 $\{(-1)^n\}$ 发散。反设 $(-1)^n \to A \in \mathbb{R}$。在定义 13 中取 $\varepsilon = 1$，则存在 $N \in \mathbb{N}$，使对所有 $n \ge N$ 有 $|(-1)^n - A| < 1$。在 $n \ge N$ 中分别取一个奇数与一个偶数，得 $|A + 1| < 1$ 与 $|A - 1| < 1$。由三角不等式：
            $$2 = |(A + 1) - (A - 1)| \le |A + 1| + |A - 1| < 1 + 1 = 2,$$
            产生矛盾！故 $\{(-1)^n\}$ 发散。</li>
          </ol>
          <p><strong>真题直通（2023–24 Q1(b)）：</strong> 按定义证明 $\frac{\cos n}{n^2} \to 0$ 时，先由 $|\cos n| \le 1$ 放大得 $\left|\frac{\cos n}{n^2} - 0\right| \le \frac{1}{n^2}$。任给 $\varepsilon > 0$，取 $N = \left[\frac{1}{\sqrt{\varepsilon}}\right] + 1$（或更省事地利用 $\frac{1}{n^2} \le \frac{1}{n}$ 取 $N = \left[\frac{1}{\varepsilon}\right] + 1$），当 $n \ge N$ 时即得 $\left|\frac{\cos n}{n^2}\right| < \varepsilon$。</p>`,
          noteEn: String.raw`<p><strong>Subtle details to check in $\varepsilon$–$N$ proofs:</strong></p>
          <ul>
            <li><em>Why $N$ must be in $\mathbb{N}$:</em> Writing $N = \frac{1}{\varepsilon}$ is technically sloppy because $\frac{1}{\varepsilon}$ need not be an integer (and for expressions like $\frac{5}{\varepsilon} - 2$, it can even be $\le 0$ when $\varepsilon$ is large!). Always wrap thresholds with floor $[x] + 1$ (and $\max\{1, \dots\}$ if the expression could be $< 1$), or simplify the inequality first so the threshold is strictly positive.</li>
            <li><em>Choosing $\varepsilon$ in a contradiction proof (Ex. 18):</em> Any $\varepsilon \in (0, 1]$ works because the distance between $-1$ and $+1$ is $2$, so half the gap is $1$. Choosing $\varepsilon = 2$ would give $2 < 4$, which is no contradiction at all!</li>
          </ul>`,
          noteZh: String.raw`<p><strong>$\varepsilon$–$N$ 证明中的两大易漏细节：</strong></p>
          <ul>
            <li><em>必须确保 $N \in \mathbb{N}$：</em> 直接令 $N = \frac{1}{\varepsilon}$ 并不严谨，因为它未必是正整数；若逆推出现 $\frac{5}{\varepsilon} - 2$，当 $\varepsilon$ 较大时甚至为负！养成先放大分母（使阈值恒正）再用下取整 $[x] + 1$（或 $\max\{1, [x] + 1\}$）的习惯，可杜绝一切边界漏洞。</li>
            <li><em>反证法中 $\varepsilon$ 的选取（例 18）：</em> 两个聚集点 $-1$ 与 $+1$ 相距 $2$，因此只要取 $\varepsilon \le 1$（不超过间距的一半）就能触发矛盾；若误取 $\varepsilon = 2$，只得到 $2 < 4$，无法推出矛盾。</li>
          </ul>`
        }
      ]
    },
    {
      id: "2.2",
      titleEn: "2.2 Divergence to ∞ or −∞",
      titleZh: "2.2 发散至 +∞ 或 −∞",
      intuition: {
        en: String.raw`<p>Divergent sequences do not all behave the same way. While $\{(-1)^n\}$ stays trapped inside $[-1, 1]$ and oscillates forever, a sequence like $a_n = \frac{n^2 + 1}{n + 1}$ climbs without bound and never turns back. To capture this one-way growth rigorously, we replace the horizontal $\varepsilon$-corridor around $l$ by an arbitrary horizontal <strong>ceiling</strong> $y = M$ ($M > 0$): no matter how high you raise the ceiling, the entire tail $n \ge N$ rises strictly above $M$ and stays there.</p>
        <p>Be careful not to confuse "diverges to $\infty$" with merely "unbounded above." The sequence $b_n = n(1 + (-1)^n)$ takes values $0, 4, 0, 8, 0, 12, \dots$: it shoots past every ceiling on even indices yet drops right back to $0$ on every odd index, so no cutoff $N$ can keep $b_n > 1$ for <em>all</em> $n \ge N$.</p>`,
        zh: String.raw`<p>发散数列的“发散方式”截然不同：$\{(-1)^n\}$ 始终被困在 $[-1, 1]$ 内来回摆动，而 $a_n = \frac{n^2 + 1}{n + 1}$ 则一路攀升、永不回头。为精确刻画这种单向无界增长，只需把围绕 $l$ 的水平管道换成一条任意高的水平<strong>天花板</strong> $y = M$（$M > 0$）：无论天花板抬得多高，从某项 $N$ 起数列的整个尾部都会严格越过 $M$ 并永久停留在其上方。</p>
        <p>切勿把“发散至 $+\infty$”与“无上界”混为一谈！例如 $b_n = n(1 + (-1)^n)$ 依次取 $0, 4, 0, 8, 0, 12, \dots$：它在偶数项上虽然可以任意大，但每到奇数项就跌回 $0$，因此不存在任何 $N$ 能让所有 $n \ge N$ 满足 $b_n > 1$，它既无界也不发散至 $+\infty$。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 14 & Example 19 (Divergence to ∞ or -∞, Notes p. 16)",
          labelZh: "定义 14 与例 19（发散至 ∞ 或 −∞ 及下界放缩法，讲义第 16 页）",
          contentEn: String.raw`<p><strong>Definition 14 (Divergence to $\infty$ or $-\infty$, Notes p. 16):</strong> Let $\{a_n\}$ be a sequence of real numbers.</p>
          <ul>
            <li>$\{a_n\}$ <strong>diverges to $\infty$</strong> (发散至 $+\infty$), written $\lim_{n\to\infty} a_n = \infty$ or $a_n \to \infty$ as $n \to \infty$, if for every positive number $M > 0$, there exists a natural number $N \in \mathbb{N}$ such that $a_n > M$ for all $n \ge N$.</li>
            <li>Likewise, $\{a_n\}$ <strong>diverges to $-\infty$</strong> (发散至 $-\infty$), written $\lim_{n\to\infty} a_n = -\infty$ or $a_n \to -\infty$ as $n \to \infty$, if for every negative number $M < 0$, there exists a natural number $N \in \mathbb{N}$ such that $a_n < M$ for all $n \ge N$.</li>
          </ul>
          <p><em>PDF Erratum Note (p. 16):</em> The printed lecture notes introduce the sequence as $\{a_n\}$ but print $x_n > M$ and $x_n < M$ in the defining inequalities; both refer to the sequence terms $a_n$.</p>
          <p><strong>Example 19 (Notes p. 16):</strong> $\dfrac{n^2 + 1}{n + 1} \to \infty$ as $n \to \infty$, proved directly from Definition 14 by bounding the fraction cleanly from below: $\dfrac{n^2 + 1}{n + 1} \ge \dfrac{n^2 - 1}{n + 1} = n - 1$.</p>`,
          contentZh: String.raw`<p><strong>定义 14（发散至 $\infty$ 或 $-\infty$，讲义第 16 页）：</strong> 设 $\{a_n\}$ 为实数列。</p>
          <ul>
            <li>若对任意正实数 $M > 0$，存在自然数 $N \in \mathbb{N}$，使得对一切 $n \ge N$ 均有 $a_n > M$，则称 $\{a_n\}$ <strong>发散至 $+\infty$</strong>，记作 $\lim_{n\to\infty} a_n = \infty$ 或 $a_n \to \infty\ (n \to \infty)$。</li>
            <li>类似地，若对任意负实数 $M < 0$，存在自然数 $N \in \mathbb{N}$，使得对一切 $n \ge N$ 均有 $a_n < M$，则称 $\{a_n\}$ <strong>发散至 $-\infty$</strong>，记作 $\lim_{n\to\infty} a_n = -\infty$ 或 $a_n \to -\infty\ (n \to \infty)$。</li>
          </ul>
          <p><em>原讲义勘误说明（p. 16）：</em> 讲义 PDF 正文开头记数列为 $\{a_n\}$，但在不等式处误印为 $x_n > M$ 与 $x_n < M$，实际均指 $a_n$。</p>
          <p><strong>例 19（讲义第 16 页）：</strong> 利用下界放缩 $\dfrac{n^2 + 1}{n + 1} \ge \dfrac{n^2 - 1}{n + 1} = n - 1$，直接由定义 14 证明 $\dfrac{n^2 + 1}{n + 1} \to \infty$。</p>`,
          proofEn: String.raw`<p><strong>Proof of Example 19 &amp; Exam Divergence-to-$\infty$ Template:</strong></p>
          <ol>
            <li><strong>Example 19 ($\frac{n^2+1}{n+1} \to \infty$, Notes p. 16):</strong> Let $M > 0$ be arbitrary. Choose $N = [M] + 2 \in \mathbb{N}$. For every $n \ge N$, replacing $+1$ in the numerator by $-1$ strictly simplifies the fraction via difference of squares:
            $$\frac{n^2 + 1}{n + 1} \ge \frac{n^2 - 1}{n + 1} = n - 1 \ge N - 1 = [M] + 1 > M.$$
            Hence $\frac{n^2 + 1}{n + 1} \to \infty$ by Definition 14. $\square$</li>
            <li><strong>Exam Comparison Template (2024–25 Q1(h) &amp; 2023–24 Q1(e) structure):</strong> When proving $a_n + b_n \to \infty$ (given $a_n \to \infty$ and $b_n \to b \in \mathbb{R}$), never write "$\infty + b = \infty$." Instead, first pin down a lower bound on $b_n$ (using $|b_n - b| < 1 \implies b_n > b - 1$ for $n \ge N_1$, or boundedness $|b_n| \le K$ from Thm. 11), then choose $N_2$ so that $a_n > M + K$ (or $a_n > M - b + 1$) for $n \ge N_2$, and set $N = \max\{N_1, N_2\}$. Full exam proofs are practised in <code>sas-ch2-q7</code> and <code>sas-ch2-q8</code>.</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 19 证明与真题发散至 $\infty$ 标准模板：</strong></p>
          <ol>
            <li><strong>例 19（$\frac{n^2+1}{n+1} \to \infty$，讲义第 16 页）：</strong> 任给 $M > 0$，取自然数 $N = [M] + 2 \in \mathbb{N}$。对一切 $n \ge N$，将分子中的 $+1$ 缩小为 $-1$ 以利用平方差约分：
            $$\frac{n^2 + 1}{n + 1} \ge \frac{n^2 - 1}{n + 1} = n - 1 \ge N - 1 = [M] + 1 > M.$$
            由定义 14 即证 $\frac{n^2 + 1}{n + 1} \to \infty$。 $\square$</li>
            <li><strong>真题发散至 $\infty$ 组合模板（对应 2024–25 Q1(h) 与 2023–24 Q1(e)）：</strong> 已知 $a_n \to \infty$、$b_n \to b \in \mathbb{R}$ 要证 $a_n + b_n \to \infty$ 时，严禁套四则运算写“$\infty + b = \infty$”！正确步骤是：先给 $b_n$ 锁定下界（取 $\varepsilon = 1$ 得 $n \ge N_1$ 时 $b_n > b - 1$，或由定理 11 取 $|b_n| \le K$），再对 $a_n \to \infty$ 申请更高阈值 $M + K$（得 $N_2$），最后取 $N = \max\{N_1, N_2\}$ 联立完成证明（完整真题变式演练见题库 <code>sas-ch2-q7</code> 与 <code>sas-ch2-q8</code>）。</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why we need it &amp; what it excludes:</strong> Definition 14 isolates unidirectional blow-up from both bounded oscillation ($\{(-1)^n\}$) and unbounded oscillation ($\{(-1)^n n\}$, which is unbounded above and below yet diverges to <em>neither</em> $+\infty$ nor $-\infty$).</p>
          <p><strong>Examiner Feedback Pitfall (2023–24 Q1(e) &amp; 2024–25 Q1(h)):</strong></p>
          <ul>
            <li><em>Common Error:</em> Writing "$\lim_{n\to\infty} b_n = \lim_{n\to\infty}\frac{b_n}{a_n}\cdot \lim_{n\to\infty} a_n = c \cdot \infty = \infty$" or "$\lim(a_n + b_n) = \infty + b = \infty$."</li>
            <li><em>Why It Loses Marks:</em> Theorem 12 (Algebra of Limits) is proved <em>only</em> for sequences with finite real limits; $\infty$ is not a real number (Ch. 1, p. 14). On 2023–24 Q1(e), examiners noted that many students headed in the right direction yet failed to compose a rigorous Definition 14 proof.</li>
            <li><em>Correct Form:</em> Fix an arbitrary $M > 0$, combine a tail lower bound for the auxiliary sequence ($N_1$) with an adjusted threshold for $a_n \to \infty$ ($N_2$), and conclude $b_n > M$ (or $a_n + b_n > M$) for all $n \ge \max\{N_1, N_2\}$.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>为何需要它与它排除了什么：</strong> 定义 14 把单向发散至 $\pm\infty$ 与振荡发散清晰分开：$\{(-1)^n n\}$ 既无上界也无下界，但它既不发散至 $+\infty$ 也不发散至 $-\infty$。</p>
          <p><strong>考官高频警示（2023–24 Q1(e) 与 2024–25 Q1(h) 反馈）：</strong></p>
          <ul>
            <li><em>常见错误写法：</em> 直接套用极限乘法或加法写“$\lim b_n = \lim\frac{b_n}{a_n}\cdot \lim a_n = c \cdot \infty = \infty$”或“$\lim(a_n + b_n) = \infty + b = \infty$”。</li>
            <li><em>为什么错：</em> 定理 12（四则运算法则）仅对收敛到有限实数的数列成立，$\infty$ 不是实数（第 1 章第 14 页）。2023–24 Q1(e) 考官指出大量考生虽方向正确，但未能写出严格的定义 14 证明而失分。</li>
            <li><em>正确写法：</em> 固定任意 $M > 0$，先为辅助项确定尾部下界（得到 $N_1$），再按该下界调整 $a_n \to \infty$ 的目标门槛（得到 $N_2$），最后令 $N = \max\{N_1, N_2\}$ 推出目标项严格大于 $M$。</li>
          </ul>`
        }
      ]
    },
    {
      id: "2.3",
      titleEn: "2.3 Uniqueness, Boundedness & Algebra of Limits",
      titleZh: "2.3 极限的唯一性、有界性与四则运算法则",
      intuition: {
        en: String.raw`<p>Proving every single limit directly from $\varepsilon$–$N$ would be exhausting—just imagine solving $\left|\frac{3n^2+2n+9}{6n^2+4n+6} - \frac{1}{2}\right| < \varepsilon$ by hand on every exam question! Before we can build an algebraic calculator for limits, however, we need three structural pillars.</p>
        <p>First, a convergent sequence can have only <strong>one</strong> limit: if two distinct points $A \neq B$ both captured the tail inside arbitrarily small $\varepsilon/2$-neighbourhoods, those neighbourhoods would still overlap, violating the triangle inequality. Second, once the tail is trapped inside $(A - 1, A + 1)$ for $n \ge N$, only finitely many terms $a_1, \dots, a_{N-1}$ lie outside, so the entire sequence fits inside a single finite box $[-M, M]$. Third, boundedness is the exact engine that lets us control products $x_n y_n - AB$ and unlock the Algebra of Limits.</p>`,
        zh: String.raw`<p>如果每算一道有理分式极限（如 $\frac{3n^2+2n+9}{6n^2+4n+6}$）都要从头硬解 $\varepsilon$–$N$ 不等式，计算效率会低到无法接受。但在建立“极限计算器”（四则运算法则）之前，必须先夯实三大结构性质。</p>
        <p>第一，极限必须<strong>唯一</strong>：若两个点 $A, B$ 都能用任意小的 $\varepsilon/2$ 邻域捕获尾部，这两个邻域必有公共点，迫使 $|A - B| < \varepsilon$ 对一切 $\varepsilon > 0$ 成立，从而 $A = B$。第二，收敛必<strong>有界</strong>：从 $N$ 项起尾部被锁在 $[A-1, A+1]$ 内，而前面仅有有限项 $a_1, \dots, a_{N-1}$，取最大值即可把整条数列装进一个有限区间 $[-M, M]$。第三，正是这种有界性，让我们在推导乘积法则时能稳稳压住 $|x_n - A|\cdot|y_n|$，从而彻底解放极限计算。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 10 (Uniqueness of Limits, Notes pp. 16–17)",
          labelZh: "定理 10（数列极限的唯一性，讲义第 16–17 页）",
          contentEn: String.raw`<p><strong>Theorem 10 (Uniqueness, Notes pp. 16–17):</strong> If $\lim_{n\to\infty} x_n = A$ and $\lim_{n\to\infty} x_n = B$ for some real numbers $A, B \in \mathbb{R}$, then $A = B$.</p>`,
          contentZh: String.raw`<p><strong>定理 10（唯一性，讲义第 16–17 页）：</strong> 若实数列 $\{x_n\}$ 同时满足 $\lim_{n\to\infty} x_n = A$ 与 $\lim_{n\to\infty} x_n = B$（其中 $A, B \in \mathbb{R}$），则必有 $A = B$。</p>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 10 (Notes p. 17):</strong></p>
          <ol>
            <li><strong>Split the tolerance into $\varepsilon/2$:</strong> Let $\varepsilon > 0$ be fixed. Since $x_n \to A$, Definition 13 gives $N_1 \in \mathbb{N}$ such that $|x_n - A| < \frac{\varepsilon}{2}$ for all $n \ge N_1$. Since $x_n \to B$, there also exists $N_2 \in \mathbb{N}$ such that $|x_n - B| < \frac{\varepsilon}{2}$ for all $n \ge N_2$.</li>
            <li><strong>Pick a common index:</strong> Set $N_3 := \max\{N_1, N_2\} \in \mathbb{N}$. Then both inequalities hold simultaneously at $n = N_3$:
            $$|x_{N_3} - A| < \frac{\varepsilon}{2} \qquad \text{and} \qquad |x_{N_3} - B| < \frac{\varepsilon}{2}.$$</li>
            <li><strong>Apply the triangle inequality:</strong> Adding and subtracting $x_{N_3}$ gives
            $$|A - B| = |(A - x_{N_3}) + (x_{N_3} - B)| \le |x_{N_3} - A| + |x_{N_3} - B| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$</li>
            <li><strong>Conclude $A = B$:</strong> Because $|A - B| < \varepsilon$ holds for <em>every</em> $\varepsilon > 0$, we must have $|A - B| = 0$, i.e. $A = B$ (if $A \neq B$, choosing $\varepsilon = |A - B| > 0$ yields the contradiction $|A - B| < |A - B|$). $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 10 证明（讲义第 17 页）：</strong></p>
          <ol>
            <li><strong>将精度对半拆分为 $\varepsilon/2$：</strong> 任给 $\varepsilon > 0$。因 $x_n \to A$，由定义 13 存在 $N_1 \in \mathbb{N}$ 使 $n \ge N_1$ 时 $|x_n - A| < \frac{\varepsilon}{2}$；因 $x_n \to B$，存在 $N_2 \in \mathbb{N}$ 使 $n \ge N_2$ 时 $|x_n - B| < \frac{\varepsilon}{2}$。</li>
            <li><strong>取公共下标联立：</strong> 令 $N_3 := \max\{N_1, N_2\} \in \mathbb{N}$，则在 $n = N_3$ 处两式同时成立：
            $$|x_{N_3} - A| < \frac{\varepsilon}{2} \qquad \text{且} \qquad |x_{N_3} - B| < \frac{\varepsilon}{2}.$$</li>
            <li><strong>插入 $x_{N_3}$ 并用三角不等式：</strong>
            $$|A - B| = |(A - x_{N_3}) + (x_{N_3} - B)| \le |x_{N_3} - A| + |x_{N_3} - B| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$</li>
            <li><strong>由 $\varepsilon$ 的任意性推出 $A = B$：</strong> 因不等式 $|A - B| < \varepsilon$ 对<em>任意</em> $\varepsilon > 0$ 皆成立，故必有 $|A - B| = 0$，即 $A = B$（若 $A \neq B$，取 $\varepsilon = |A - B| > 0$ 会得 $|A - B| < |A - B|$，矛盾）。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why we need it &amp; common mistake:</strong> Uniqueness is what makes the notation $\lim_{n\to\infty} x_n$ well-defined as a single real number rather than a set of values. Notice why the final step depends crucially on $\varepsilon > 0$ being <em>arbitrary</em>: showing $|A - B| < 1$ for a single fixed $\varepsilon = 1$ does NOT imply $A = B$. Notice also how the $\varepsilon/2$ trick with $N = \max\{N_1, N_2\}$ is the prototype for almost every proof in Chapter 2.</p>`,
          noteZh: String.raw`<p><strong>为何需要它与易错点：</strong> 唯一性保证了记号 $\lim_{n\to\infty} x_n$ 表示一个确定的实数，而非多个可能值。特别留意最后一步依赖 $\varepsilon > 0$ 的<strong>任意性</strong>：仅对某个固定正数证得 $|A - B| < 1$ 绝不能推出 $A = B$。此外，“拆分 $\varepsilon/2$ + 取 $N = \max\{N_1, N_2\}$”是贯穿全章极限证明的标准起手式。</p>`
        },
        {
          type: "theorem",
          labelEn: "Definition 15, Theorem 11, Corollary 2 & Example 20 (Boundedness & Harmonic Divergence, Notes pp. 17–18)",
          labelZh: "定义 15、定理 11、推论 2 与例 20（有界性定理、无界必发散及调和部分和发散，讲义第 17–18 页）",
          contentEn: String.raw`<ul>
            <li><strong>Definition 15 (Bounded sequence, p. 17):</strong> A sequence $\{a_n\}$ is <strong>bounded</strong> (有界) if there exists a real number $M > 0$ such that $|a_n| \le M$ for all $n \in \mathbb{N}$.</li>
            <li><strong>Theorem 11 (Boundedness property, p. 17):</strong> Every convergent sequence is bounded.</li>
            <li><strong>Corollary 2 (Contrapositive test, p. 17):</strong> Every unbounded sequence must diverge.</li>
            <li><strong>Example 20 (Harmonic partial sums diverge, pp. 17–18):</strong> The sequence $s_n := \sum_{k=1}^{n} \frac{1}{k}$ ($n \in \mathbb{N}$) satisfies $s_{2^n} \ge 1 + \frac{n}{2}$ for all $n \in \mathbb{N}$, so $\{s_n\}$ is unbounded and therefore diverges by Corollary 2.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定义 15（有界数列，p. 17）：</strong> 若存在实数 $M > 0$，使得对一切 $n \in \mathbb{N}$ 均有 $|a_n| \le M$，则称数列 $\{a_n\}$ <strong>有界（bounded）</strong>。</li>
            <li><strong>定理 11（收敛必有界，p. 17）：</strong> 任意收敛数列都是有界数列。</li>
            <li><strong>推论 2（逆否判别，p. 17）：</strong> 无界数列必发散。</li>
            <li><strong>例 20（调和数列部分和发散，pp. 17–18）：</strong> 设 $s_n := \sum_{k=1}^{n} \frac{1}{k}\ (n \in \mathbb{N})$。通过二进分组可证对一切 $n \in \mathbb{N}$ 有 $s_{2^n} \ge 1 + \frac{n}{2}$，故 $\{s_n\}$ 无界，由推论 2 即知其发散。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 11 (Notes p. 17):</strong></p>
          <ol>
            <li><strong>Control the tail using $\varepsilon = 1$:</strong> Suppose $a_n \to A \in \mathbb{R}$. Applying Definition 13 with $\varepsilon = 1$ yields $N \in \mathbb{N}$ such that $|a_n - A| < 1$ (in particular $\le 1$) for all $n \ge N$.</li>
            <li><strong>Bound the tail via the triangle inequality:</strong> For all $n \ge N$,
            $$|a_n| = |(a_n - A) + A| \le |a_n - A| + |A| \le |A| + 1.$$</li>
            <li><strong>Absorb the finitely many initial terms:</strong> Define $M := \max\{|a_1|, |a_2|, \dots, |a_{N-1}|, |A| + 1\}$ (if $N = 1$, simply $M := |A| + 1$). Since $|A| + 1 \ge 1 > 0$, we have $M > 0$ and $|a_n| \le M$ for every $n \in \mathbb{N}$. $\square$</li>
          </ol>
          <p><strong>Proof of Example 20 ($s_n = \sum_{k=1}^n \frac{1}{k}$ diverges, Notes pp. 17–18):</strong></p>
          <ol>
            <li><strong>Group terms into dyadic blocks of length $2^{j-1}$:</strong> For any $j \in \mathbb{N}$, every index $k \in \{2^{j-1}+1, \dots, 2^j\}$ satisfies $k \le 2^j$, hence $\frac{1}{k} \ge \frac{1}{2^j}$. Summing the $2^j - 2^{j-1} = 2^{j-1}$ terms in the $j$th block gives
            $$\sum_{k=2^{j-1}+1}^{2^j} \frac{1}{k} \ge \sum_{k=2^{j-1}+1}^{2^j} \frac{1}{2^j} = \frac{2^j - 2^{j-1}}{2^j} = \frac{1}{2}.$$</li>
            <li><strong>Sum $n$ consecutive dyadic blocks:</strong> For every $n \in \mathbb{N}$,
            $$s_{2^n} = 1 + \sum_{j=1}^{n} \sum_{k=2^{j-1}+1}^{2^j} \frac{1}{k} \ge 1 + \sum_{j=1}^{n} \frac{1}{2} = 1 + \frac{n}{2}.$$</li>
            <li><strong>Conclude unboundedness &amp; divergence:</strong> Given any $M > 0$, choosing $n > 2M$ gives $s_{2^n} \ge 1 + \frac{n}{2} > M$. Hence $\{s_n\}$ is unbounded, and by Corollary 2 it diverges. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 11 证明（讲义第 17 页）：</strong></p>
          <ol>
            <li><strong>取 $\varepsilon = 1$ 锁住尾部：</strong> 设 $a_n \to A \in \mathbb{R}$。在定义 13 中取 $\varepsilon = 1$，存在 $N \in \mathbb{N}$，使得对一切 $n \ge N$ 均有 $|a_n - A| < 1$（特别地 $\le 1$）。</li>
            <li><strong>用三角不等式给出尾部统一上界：</strong> 对一切 $n \ge N$，
            $$|a_n| = |(a_n - A) + A| \le |a_n - A| + |A| \le |A| + 1.$$</li>
            <li><strong>收编前面有限项：</strong> 令 $M := \max\{|a_1|, |a_2|, \dots, |a_{N-1}|, |A| + 1\}$（当 $N = 1$ 时直接取 $M := |A| + 1$）。由于 $|A| + 1 \ge 1 > 0$，必有 $M > 0$ 且对一切 $n \in \mathbb{N}$ 满足 $|a_n| \le M$。 $\square$</li>
          </ol>
          <p><strong>例 20 证明（调和部分和 $s_n = \sum_{k=1}^n \frac{1}{k}$ 发散，讲义第 17–18 页）：</strong></p>
          <ol>
            <li><strong>按 $2$ 的幂次分组并缩小每项至块尾：</strong> 对任意 $j \in \mathbb{N}$，第 $j$ 组包含从 $2^{j-1}+1$ 到 $2^j$ 共 $2^{j-1}$ 项，且每项均有 $\frac{1}{k} \ge \frac{1}{2^j}$，于是
            $$\sum_{k=2^{j-1}+1}^{2^j} \frac{1}{k} \ge \sum_{k=2^{j-1}+1}^{2^j} \frac{1}{2^j} = \frac{2^j - 2^{j-1}}{2^j} = \frac{1}{2}.$$</li>
            <li><strong>累加前 $n$ 组得线性下界：</strong> 对任意 $n \in \mathbb{N}$，
            $$s_{2^n} = 1 + \sum_{j=1}^{n} \sum_{k=2^{j-1}+1}^{2^j} \frac{1}{k} \ge 1 + \sum_{j=1}^{n} \frac{1}{2} = 1 + \frac{n}{2}.$$</li>
            <li><strong>由无界推出发散：</strong> 对任意 $M > 0$，取 $n > 2M$ 即有 $s_{2^n} > M$，故 $\{s_n\}$ 无界；由推论 2 知其必然发散。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why we need it &amp; critical converse counterexample:</strong> Theorem 11 supplies the uniform bound $|y_n| \le M$ needed to prove the Product Rule (Thm. 12(b)), while Corollary 2 gives a quick one-step divergence test. <strong>Warning — the converse is FALSE:</strong> boundedness does <em>not</em> imply convergence! The sequence $a_n = (-1)^n$ satisfies $|a_n| \le 1$ for all $n \in \mathbb{N}$ yet diverges (Ex. 18). Also remember Example 20: even though $\frac{1}{k} \to 0$, its partial sums $s_n$ still grow without bound (the classic prelude to the Harmonic Series in Chapter 4).</p>`,
          noteZh: String.raw`<p><strong>为何需要它与核心逆命题反例：</strong> 定理 11 为下一条乘积法则（定理 12(b)）提供了关键的一致界 $|y_n| \le M$，而推论 2 则是快速判别发散的利器。<strong>严防逆命题陷阱：</strong>有界绝不推出收敛！$\{(-1)^n\}$ 满足 $|(-1)^n| \le 1$ 处处有界却发散（例 18）。同时牢记例 20 揭示的深刻事实：即使通项 $\frac{1}{k} \to 0$，部分和 $s_n$ 仍可无界发散（这正是第 4 章调和级数发散的源头）。</p>`
        },
        {
          type: "theorem",
          labelEn: "Theorem 12 & Example 21 (Algebra of Limits, Notes p. 18)",
          labelZh: "定理 12 与例 21（收敛数列的四则运算法则与最高次幂化简，讲义第 18 页）",
          contentEn: String.raw`<p><strong>Theorem 12 (Arithmetic operations / Algebra of Limits, Notes p. 18):</strong> Suppose $\{x_n\}$ and $\{y_n\}$ are <em>convergent</em> sequences and $C \in \mathbb{R}$ is a constant. Then:</p>
          <ol>
            <li><strong>(a) Sum Rule:</strong> $\lim_{n\to\infty}(x_n + y_n) = \lim_{n\to\infty} x_n + \lim_{n\to\infty} y_n$.</li>
            <li><strong>(b) Product Rule:</strong> $\lim_{n\to\infty}(x_n y_n) = \left(\lim_{n\to\infty} x_n\right)\!\left(\lim_{n\to\infty} y_n\right)$. In particular, $\lim_{n\to\infty}(C x_n) = C\left(\lim_{n\to\infty} x_n\right)$ and $\lim_{n\to\infty}(x_n - y_n) = \lim_{n\to\infty} x_n - \lim_{n\to\infty} y_n$.</li>
            <li><strong>(c) Quotient Rule:</strong> If $y_n \neq 0$ for all $n \in \mathbb{N}$ <strong>and</strong> $\lim_{n\to\infty} y_n \neq 0$, then
            $$\lim_{n\to\infty}\left(\frac{x_n}{y_n}\right) = \frac{\lim_{n\to\infty} x_n}{\lim_{n\to\infty} y_n}.$$</li>
          </ol>
          <p><em>(Notes p. 18 proves (b) and leaves (a) and (c) as an exercise — both are proved in full in Lecture Exercise <code>sas-ch2-ex1</code>.)</em></p>
          <p><strong>Example 21 (Rational sequence limit, Notes p. 18):</strong> Divide numerator and denominator by the highest power $n^2$ so that every constituent piece converges individually before invoking Theorem 12:</p>
          $$\frac{3n^2 + 2n + 9}{6n^2 + 4n + 6} = \frac{3 + \frac{2}{n} + \frac{9}{n^2}}{6 + \frac{4}{n} + \frac{6}{n^2}} \xrightarrow[n\to\infty]{\text{Thm. 12}} \frac{3 + 2\cdot 0 + 9\cdot 0}{6 + 4\cdot 0 + 6\cdot 0} = \frac{1}{2}.$$`,
          contentZh: String.raw`<p><strong>定理 12（收敛数列的四则运算法则 / 极限运算法则，讲义第 18 页）：</strong> 设 $\{x_n\}$ 与 $\{y_n\}$ 均为<strong>收敛</strong>数列，$C \in \mathbb{R}$ 为常数，则：</p>
          <ol>
            <li><strong>(a) 加法法则：</strong> $\lim_{n\to\infty}(x_n + y_n) = \lim_{n\to\infty} x_n + \lim_{n\to\infty} y_n$。</li>
            <li><strong>(b) 乘法法则：</strong> $\lim_{n\to\infty}(x_n y_n) = \left(\lim_{n\to\infty} x_n\right)\!\left(\lim_{n\to\infty} y_n\right)$。特别地，对任意常数 $C$ 有 $\lim_{n\to\infty}(C x_n) = C\left(\lim_{n\to\infty} x_n\right)$，以及 $\lim_{n\to\infty}(x_n - y_n) = \lim_{n\to\infty} x_n - \lim_{n\to\infty} y_n$。</li>
            <li><strong>(c) 商法则：</strong> 若对一切 $n \in \mathbb{N}$ 有 $y_n \neq 0$，<strong>且</strong> $\lim_{n\to\infty} y_n \neq 0$，则
            $$\lim_{n\to\infty}\left(\frac{x_n}{y_n}\right) = \frac{\lim_{n\to\infty} x_n}{\lim_{n\to\infty} y_n}.$$</li>
          </ol>
          <p><em>（讲义第 18 页仅证明了 (b)，将 (a) 与 (c) 留作习题——完整推导见本章“讲义留白全解” <code>sas-ch2-ex1</code>。）</em></p>
          <p><strong>例 21（有理分式极限标准写法，讲义第 18 页）：</strong> 分子分母同除以最高次幂 $n^2$，使每一小块均先化为收敛数列（常数或 $1/n^k \to 0$），再调用定理 12：</p>
          $$\frac{3n^2 + 2n + 9}{6n^2 + 4n + 6} = \frac{3 + \frac{2}{n} + \frac{9}{n^2}}{6 + \frac{4}{n} + \frac{6}{n^2}} \xrightarrow[n\to\infty]{\text{定理 12}} \frac{3 + 2\cdot 0 + 9\cdot 0}{6 + 4\cdot 0 + 6\cdot 0} = \frac{1}{2}.$$`,
          proofEn: String.raw`<p><strong>Proof of Theorem 12(b) — Product Rule (Notes p. 18):</strong></p>
          <ol>
            <li><strong>Invoke boundedness of $\{y_n\}$:</strong> Suppose $x_n \to A$ and $y_n \to B$ in $\mathbb{R}$. By Theorem 11, $\{y_n\}$ is bounded, so there exists $M > 0$ such that $|y_n| \le M$ for all $n \in \mathbb{N}$.</li>
            <li><strong>Choose a common cutoff $N$ with safe denominators:</strong> Let $\varepsilon > 0$ be fixed. Since $M > 0$ and $2|A| + 1 \ge 1 > 0$, both $\frac{\varepsilon}{2M}$ and $\frac{\varepsilon}{2|A| + 1}$ are strictly positive. By Definition 13 there exist $N_1, N_2 \in \mathbb{N}$ such that $|x_n - A| < \frac{\varepsilon}{2M}$ for $n \ge N_1$ and $|y_n - B| < \frac{\varepsilon}{2|A| + 1}$ for $n \ge N_2$. Set $N := \max\{N_1, N_2\}$.</li>
            <li><strong>Insert the bridge term $\pm A y_n$ and apply the triangle inequality:</strong> For all $n \ge N$,
            $$\begin{aligned}
            |x_n y_n - AB| &= |x_n y_n - A y_n + A y_n - AB| \\
            &\le |x_n - A|\,|y_n| + |A|\,|y_n - B| \\
            &\le |x_n - A|\,M + |A|\,|y_n - B| \\
            &< \frac{\varepsilon}{2M}\cdot M + |A|\cdot\frac{\varepsilon}{2|A| + 1} < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,
            \end{aligned}$$
            where the last strict inequality uses $\frac{|A|}{2|A| + 1} < \frac{1}{2}$ (valid even when $A = 0$!).</li>
            <li><strong>Immediate corollaries:</strong> Setting $y_n = C$ (Ex. 15) gives $\lim(C x_n) = C\lim x_n$; taking $C = -1$ and applying (a) gives $\lim(x_n - y_n) = \lim x_n - \lim y_n$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 12(b)（乘积法则）证明（讲义第 18 页）：</strong></p>
          <ol>
            <li><strong>调用有界性定理压住 $|y_n|$：</strong> 设 $x_n \to A$、$y_n \to B$。由定理 11 知 $\{y_n\}$ 有界，故存在 $M > 0$ 使 $|y_n| \le M\ (\forall n \in \mathbb{N})$。</li>
            <li><strong>设计无零分母风险的误差配额：</strong> 任给 $\varepsilon > 0$。因 $M > 0$ 且 $2|A| + 1 \ge 1 > 0$，两正数 $\frac{\varepsilon}{2M}$ 与 $\frac{\varepsilon}{2|A|+1}$ 均有定义。由定义 13 存在 $N_1, N_2 \in \mathbb{N}$，使 $n \ge N_1$ 时 $|x_n - A| < \frac{\varepsilon}{2M}$，$n \ge N_2$ 时 $|y_n - B| < \frac{\varepsilon}{2|A|+1}$。令 $N := \max\{N_1, N_2\}$。</li>
            <li><strong>插项 $\pm A y_n$ 并用三角不等式放缩：</strong> 对一切 $n \ge N$，
            $$\begin{aligned}
            |x_n y_n - AB| &= |x_n y_n - A y_n + A y_n - AB| \\
            &\le |x_n - A|\,|y_n| + |A|\,|y_n - B| \\
            &\le |x_n - A|\,M + |A|\,|y_n - B| \\
            &< \frac{\varepsilon}{2M}\cdot M + |A|\cdot\frac{\varepsilon}{2|A| + 1} < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,
            \end{aligned}$$
            最后一步利用了 $\frac{|A|}{2|A|+1} < \frac{1}{2}$（即使 $A = 0$ 也成立且绝不出现除以零！）。</li>
            <li><strong>特例推论：</strong> 令 $y_n \equiv C$（例 15）即得数乘法则 $\lim(C x_n) = C\lim x_n$；再取 $C = -1$ 结合 (a) 即得减法法则。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why the hypotheses matter &amp; two signature techniques:</strong></p>
          <ul>
            <li><em>Prerequisites cannot be skipped:</em> Theorem 12 requires BOTH $\{x_n\}$ and $\{y_n\}$ to converge to finite real limits first. Writing $\lim \frac{3n^2+2n+9}{6n^2+4n+6} = \frac{\lim(3n^2+2n+9)}{\lim(6n^2+4n+6)}$ is invalid because numerator and denominator both diverge! Dividing by $n^2$ first (Example 21) converts both into convergent sequences with nonzero denominator limit $6$.</li>
            <li><em>The "$2|A| + 1$" safeguard:</em> Replacing $2|A|$ with $2|A| + 1$ in the proof of (b) avoids splitting into $A = 0$ vs $A \neq 0$, because $0 \le \frac{|A|}{2|A| + 1} < \frac{1}{2}$ holds for every $A \in \mathbb{R}$.</li>
            <li><em>Exam habit (2024–25 Q1 Feedback):</em> Examiners explicitly noted that students who name the theorem used (e.g. "by the Algebra of Limits, Theorem 12") score higher consistently.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>前提核查与两大高分技巧：</strong></p>
          <ul>
            <li><em>不可跳过收敛前提：</em> 定理 12 要求 $\{x_n\}$ 与 $\{y_n\}$ <strong>各自先收敛到有限实数</strong>。对例 21 若直接拆成分子极限除以分母极限（$\infty/\infty$）属于非法操作；必须先同除以最高次幂 $n^2$，确认分母极限 $6 \neq 0$ 后再套用商法则。</li>
            <li><em>“$2|A| + 1$”防零技巧：</em> 证明 (b) 时把分母写作 $2|A| + 1$ 而非 $2|A|$，可一次性覆盖 $A = 0$ 与 $A \neq 0$ 两种情形且保证 $\frac{|A|}{2|A|+1} < \frac{1}{2}$。</li>
            <li><em>考官打分偏好（2024–25 Q1 反馈）：</em> 考官明确肯定，在极限计算中显式注明“由极限四则运算法则（Algebra of Limits）”的答卷整体得分显著更高。</li>
          </ul>`
        },
        {
          type: "warning",
          labelEn: "Examiner Pitfall: Quotient Rule Denominator-Zero Trap (2023–24 Q2(a))",
          labelZh: "考官高频警示：商法则分母极限为零的陷阱（2023–24 Q2(a)）",
          contentEn: String.raw`<p><strong>Past Exam Case Study (2023–24 Q2(a), 5 marks):</strong> A student claims: <em>"If $\{a_n\}$ is a sequence of positive real numbers with $\lim_{n\to\infty} a_n = a \in [0, \infty)$, then $\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = 1$."</em></p>
          <p><strong>Diagnosis — Distinguish $a > 0$ vs. $a = 0$ (Official Examiner Feedback):</strong></p>
          <ul>
            <li><strong>Case 1 ($a > 0$):</strong> Since $a_n \to a$, the shifted sequence also satisfies $a_{n+1} \to a$. Because $a_n > 0$ for all $n$ and the denominator limit $a \neq 0$, Theorem 12(c) legitimately gives $\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = \frac{a}{a} = 1$.</li>
            <li><strong>Case 2 ($a = 0$):</strong> Theorem 12(c) <strong>does NOT apply</strong> because $\lim_{n\to\infty} a_n = 0$! Hence the student's universal claim over $a \in [0, \infty)$ is <strong>FALSE</strong>.</li>
            <li><strong>Concrete Counterexamples ($a_n > 0,\ a_n \to 0$):</strong>
              <ul>
                <li>$a_n = 2^{-n}$: $a_n > 0$ and $a_n \to 0$, yet $\frac{a_{n+1}}{a_n} = \frac{1}{2} \to \frac{1}{2} \neq 1$.</li>
                <li>$a_n = \frac{1}{n!}$: $a_n > 0$ and $a_n \to 0$, yet $\frac{a_{n+1}}{a_n} = \frac{1}{n + 1} \to 0 \neq 1$.</li>
                <li>$a_n = \frac{2 + (-1)^n}{2^n}$: $a_n > 0$ and $a_n \to 0$, yet $\frac{a_{n+1}}{a_n}$ alternates between $\frac{3}{2}$ and $\frac{1}{6}$, so the limit does not even exist!</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<p><strong>历年真题剖析（2023–24 Q2(a)，5 分）：</strong> 某学生宣称：<em>“若正实数列 $\{a_n\}$ 满足 $\lim_{n\to\infty} a_n = a \in [0, \infty)$，则必有 $\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = 1$。”</em></p>
          <p><strong>核心诊断 —— 必须区分 $a > 0$ 与 $a = 0$（官方考官反馈）：</strong></p>
          <ul>
            <li><strong>情形 1（$a > 0$）：</strong> 由 $a_n \to a$ 知移位数列 $a_{n+1} \to a$。此时分母各项非零且分母极限 $a \neq 0$，定理 12(c) 合法给出 $\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = \frac{a}{a} = 1$。</li>
            <li><strong>情形 2（$a = 0$）：</strong> 分母极限为零，定理 12(c) <strong>彻底失效</strong>！因此该学生对全体 $a \in [0, \infty)$ 的命题为<strong>假命题</strong>。</li>
            <li><strong>三组反例（均满足 $a_n > 0$ 且 $a_n \to 0$）：</strong>
              <ul>
                <li>$a_n = 2^{-n}$：比值恒为 $\frac{a_{n+1}}{a_n} = \frac{1}{2} \neq 1$；</li>
                <li>$a_n = \frac{1}{n!}$：比值 $\frac{a_{n+1}}{a_n} = \frac{1}{n+1} \to 0 \neq 1$；</li>
                <li>$a_n = \frac{2 + (-1)^n}{2^n}$：比值在 $\frac{3}{2}$ 与 $\frac{1}{6}$ 之间反复跳动，极限根本不存在！</li>
              </ul>
            </li>
          </ul>`,
          noteEn: String.raw`<p><strong>Common Error &rarr; Why Wrong &rarr; Correct Approach:</strong></p>
          <ul>
            <li><em>Common Error:</em> Writing "$\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = \frac{\lim a_{n+1}}{\lim a_n} = \frac{a}{a} = 1$" without checking $a \neq 0$.</li>
            <li><em>Why Wrong:</em> When $a = 0$, $\frac{a}{a}$ is the undefined indeterminate expression $\frac{0}{0}$. Note that even a single verified counterexample with $a = 0$ refutes the universal claim, and noting that $a > 0$ is true shows complete mastery of Theorem 12(c).</li>
            <li><em>Related Exam Constraint (2023–24 Q2(b)):</em> Never invoke unproved function properties (such as "continuity of $e^x$") when a question explicitly forbids it — see Lecture Exercise <code>sas-ch2-ex5</code> for how to prove $e^{a_n} \to e^a$ purely from Ch. 2 tools.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>常见错误 &rarr; 为什么错 &rarr; 正确写法：</strong></p>
          <ul>
            <li><em>常见错误：</em> 不检查 $a = 0$ 就直接套用商法则写“$\lim\frac{a_{n+1}}{a_n} = \frac{a}{a} = 1$”。</li>
            <li><em>为什么错：</em> 当 $a = 0$ 时 $\frac{a}{a}$ 是无意义的 $\frac{0}{0}$ 未定式。由于原命题断言对 $a \in [0, \infty)$ 恒成立，只要举出一个 $a = 0$ 的反例（如 $a_n = 2^{-n}$）即可彻底证伪，同时说明 $a > 0$ 情形为真则更契合考官反馈要求。</li>
            <li><em>关联考题禁忌（2023–24 Q2(b)）：</em> 同年 Q2(b) 明确禁止假设 $e^x$ 的连续性来推 $e^{a_n} \to e^a$，完整纯第 2 章证法见讲义习题 <code>sas-ch2-ex5</code>。</li>
          </ul>`
        }
      ]
    },
    {
      id: "2.4",
      titleEn: "2.4 Order Preservation & the Sandwich / Squeeze Theorem",
      titleZh: "2.4 保序性与夹逼定理",
      intuition: {
        en: String.raw`<p>How do we evaluate $\lim_{n\to\infty}\frac{\sin n\theta}{n}$ or $\lim_{n\to\infty}\sqrt[n]{n}$ when the numerator oscillates unpredictably or involves an $n$th root that the Algebra of Limits cannot touch? The key is geometry on the real line: limits respect inequalities ($\le$). If a sequence stays nonnegative forever ($a_n \ge 0$), it can get arbitrarily close to $0$—even land right on $0$—but it can never tunnel across to a strictly negative limit.</p>
        <p>Pushing that idea one step further creates a vise: if a complicated sequence $\{z_n\}$ is pinned between two simpler sequences $x_n \le z_n \le y_n$ whose limits coincide at the same value $A$, then once both outer guards enter the corridor $(A - \varepsilon, A + \varepsilon)$, $\{z_n\}$ has nowhere else to go and is forced to converge to $A$ as well.</p>`,
        zh: String.raw`<p>当面对振荡分子 $\frac{\sin n\theta}{n}$ 或高次根式 $\sqrt[n]{n}$ 时，四则运算法则无从下手。破局的关键来自实数轴的序结构：极限运算保持非严格不等号（$\le$）。若数列恒非负（$a_n \ge 0$），它可以无限贴近 $0$ 甚至最终踩在 $0$ 上，但绝不可能越界收敛到负数。</p>
        <p>把这一思想双向夹紧，就得到强大的<strong>夹逼定理</strong>：只要把复杂的中间数列 $\{z_n\}$ 夹在两条较简单的左右护卫数列 $x_n \le z_n \le y_n$ 之间，且左右护卫收敛到同一个极限 $A$，那么一旦左右护卫双双进入 $(A - \varepsilon, A + \varepsilon)$ 管道，中间数列便无处可逃，不仅极限等于 $A$，连收敛性也一并自动获证。</p>`
      },
      concepts: [
        {
          type: "lemma",
          labelEn: "Lemma 3 & Corollary 3 (Order Preservation of Limits & Strict-Inequality Counterexample, Notes p. 19)",
          labelZh: "引理 3 与推论 3（极限保序性及严格不等号反例，讲义第 19 页）",
          contentEn: String.raw`<ul>
            <li><strong>Lemma 3 (Nonnegativity preserved, Notes p. 19):</strong> Suppose $\{a_n\}$ is a convergent sequence and $a_n \ge 0$ for all $n \in \mathbb{N}$ (in fact, for all $n \ge N_0$ suffices). Then $\lim_{n\to\infty} a_n \ge 0$.</li>
            <li><strong>Corollary 3 (Order preservation, Notes p. 19):</strong> Suppose $\{x_n\}$ and $\{y_n\}$ are convergent sequences and $x_n \le y_n$ for all $n \in \mathbb{N}$ (or all $n \ge N_0$). Then
            $$\lim_{n\to\infty} x_n \le \lim_{n\to\infty} y_n.$$</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>引理 3（非负保号性，讲义第 19 页）：</strong> 设 $\{a_n\}$ 为收敛数列，且对一切 $n \in \mathbb{N}$（事实上只需从某项 $N_0$ 起）有 $a_n \ge 0$，则 $\lim_{n\to\infty} a_n \ge 0$。</li>
            <li><strong>推论 3（极限保序性，讲义第 19 页）：</strong> 设 $\{x_n\}$ 与 $\{y_n\}$ 均为收敛数列，且对一切 $n \in \mathbb{N}$（或 $n \ge N_0$）有 $x_n \le y_n$，则
            $$\lim_{n\to\infty} x_n \le \lim_{n\to\infty} y_n.$$</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Lemma 3 &amp; Corollary 3 (Notes p. 19):</strong></p>
          <ol>
            <li><strong>Proof of Lemma 3:</strong> Set $A := \lim_{n\to\infty} a_n$ and fix an arbitrary $\varepsilon > 0$. By Definition 13, there exists $N \in \mathbb{N}$ such that $|a_n - A| < \varepsilon$ for all $n \ge N$, which expands to $A - \varepsilon < a_n < A + \varepsilon$. Using the right-hand half together with $a_n \ge 0$ gives
            $$A > a_n - \varepsilon \ge 0 - \varepsilon = -\varepsilon \qquad (\forall n \ge N).$$
            Since $A > -\varepsilon$ holds for <em>every</em> $\varepsilon > 0$, we must have $A \ge 0$ (if $A < 0$, taking $\varepsilon = -A > 0$ gives $A > A$, contradiction). $\square$</li>
            <li><strong>Proof of Corollary 3:</strong> Define $a_n := y_n - x_n$. Since $\{x_n\}$ and $\{y_n\}$ converge, Theorem 12(b) guarantees that $\{a_n\}$ converges with $\lim_{n\to\infty} a_n = \lim_{n\to\infty} y_n - \lim_{n\to\infty} x_n$. Because $x_n \le y_n$ gives $a_n \ge 0$ for all $n$, Lemma 3 yields $\lim_{n\to\infty} y_n - \lim_{n\to\infty} x_n \ge 0$, i.e. $\lim_{n\to\infty} x_n \le \lim_{n\to\infty} y_n$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>引理 3 与推论 3 证明（讲义第 19 页）：</strong></p>
          <ol>
            <li><strong>引理 3 证明：</strong> 记 $A := \lim_{n\to\infty} a_n$，任给 $\varepsilon > 0$。由定义 13 存在 $N \in \mathbb{N}$，使得当 $n \ge N$ 时 $|a_n - A| < \varepsilon$，即 $A - \varepsilon < a_n < A + \varepsilon$。由右半边并结合 $a_n \ge 0$ 得
            $$A > a_n - \varepsilon \ge 0 - \varepsilon = -\varepsilon \qquad (\forall n \ge N).$$
            因 $A > -\varepsilon$ 对<em>任意</em> $\varepsilon > 0$ 成立，故必有 $A \ge 0$（若 $A < 0$，取 $\varepsilon = -A > 0$ 即得 $A > A$，矛盾）。 $\square$</li>
            <li><strong>推论 3 证明：</strong> 令 $a_n := y_n - x_n$。由定理 12(b) 知 $\{a_n\}$ 收敛且 $\lim_{n\to\infty} a_n = \lim_{n\to\infty} y_n - \lim_{n\to\infty} x_n$。因 $x_n \le y_n$ 即 $a_n \ge 0$，直接对 $\{a_n\}$ 应用引理 3 即得 $\lim_{n\to\infty} y_n - \lim_{n\to\infty} x_n \ge 0$，即 $\lim_{n\to\infty} x_n \le \lim_{n\to\infty} y_n$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Critical Counterexample (Strict Inequalities Are NOT Preserved!):</strong></p>
          <ul>
            <li><em>Common Error:</em> Assuming $x_n < y_n\ (\forall n \in \mathbb{N})$ implies $\lim_{n\to\infty} x_n < \lim_{n\to\infty} y_n$.</li>
            <li><em>Counterexample:</em> Take $x_n = 0$ and $y_n = \frac{1}{n}$. Here $x_n < y_n$ strictly for every $n \in \mathbb{N}$, yet $\lim_{n\to\infty} x_n = 0 = \lim_{n\to\infty} y_n$.</li>
            <li><em>Takeaway:</em> Passing to the limit always weakens strict $<$ to $\le$ (and $>$ to $\ge$). Also remember that Corollary 3 <em>assumes</em> both sequences already converge—it cannot prove convergence by itself!</li>
          </ul>`,
          noteZh: String.raw`<p><strong>核心反例（严格不等号在取极限后可能退化为等号！）：</strong></p>
          <ul>
            <li><em>常见错误：</em> 由 $x_n < y_n\ (\forall n \in \mathbb{N})$ 直接断言 $\lim_{n\to\infty} x_n < \lim_{n\to\infty} y_n$。</li>
            <li><em>标准反例：</em> 取 $x_n = 0$、$y_n = \frac{1}{n}$，对一切 $n \in \mathbb{N}$ 严格满足 $x_n < y_n$，但两者的极限均为 $0$（相等而非严格小于）。</li>
            <li><em>方法提醒：</em> 取极限总会把严格不等号 $<$ 放宽为 $\le$；同时注意推论 3 的前提是两数列<strong>已各自收敛</strong>，不能单靠它证明收敛性。</li>
          </ul>`
        },
        {
          type: "theorem",
          labelEn: "Theorem 13 (Sandwich / Squeeze Theorem, Notes p. 19)",
          labelZh: "定理 13（夹逼定理 / 三明治定理，讲义第 19 页）",
          contentEn: String.raw`<p><strong>Theorem 13 (Sandwich / Squeeze Theorem, Notes p. 19):</strong> Suppose $\{x_n\}$ and $\{y_n\}$ are convergent sequences with $\lim_{n\to\infty} x_n = \lim_{n\to\infty} y_n$, and suppose</p>
          $$x_n \le z_n \le y_n \qquad \text{for all } n \in \mathbb{N} \text{ (or all } n \ge N_0\text{)}.$$
          <p>Then the middle sequence $\{z_n\}$ <strong>converges</strong>, and</p>
          $$\lim_{n\to\infty} x_n = \lim_{n\to\infty} z_n = \lim_{n\to\infty} y_n.$$`,
          contentZh: String.raw`<p><strong>定理 13（夹逼定理 / 三明治定理，讲义第 19 页）：</strong> 设 $\{x_n\}$ 与 $\{y_n\}$ 均为收敛数列且满足 $\lim_{n\to\infty} x_n = \lim_{n\to\infty} y_n$，若对一切 $n \in \mathbb{N}$（或从某项 $N_0$ 起）有</p>
          $$x_n \le z_n \le y_n,$$
          <p>则中间数列 $\{z_n\}$ <strong>必然收敛</strong>，且</p>
          $$\lim_{n\to\infty} x_n = \lim_{n\to\infty} z_n = \lim_{n\to\infty} y_n.$$`,
          proofEn: String.raw`<p><strong>Proof of Theorem 13 (Notes p. 19):</strong></p>
          <ol>
            <li><strong>Trap both outer sequences inside $(A - \varepsilon, A + \varepsilon)$:</strong> Set $A := \lim_{n\to\infty} x_n = \lim_{n\to\infty} y_n$, and let $\varepsilon > 0$ be arbitrary. By Definition 13 there exist $N_1, N_2 \in \mathbb{N}$ such that
            $$-\varepsilon < x_n - A < \varepsilon \quad (\forall n \ge N_1) \qquad \text{and} \qquad -\varepsilon < y_n - A < \varepsilon \quad (\forall n \ge N_2).$$</li>
            <li><strong>Combine indices and sandwich $z_n - A$:</strong> Let $N := \max\{N_1, N_2\}$ (or $\max\{N_0, N_1, N_2\}$ in the tail version). For all $n \ge N$, subtracting $A$ from $x_n \le z_n \le y_n$ gives
            $$-\varepsilon < x_n - A \le z_n - A \le y_n - A < \varepsilon.$$</li>
            <li><strong>Conclude convergence of $\{z_n\}$:</strong> Therefore $|z_n - A| < \varepsilon$ for all $n \ge N$. By Definition 13, $\{z_n\}$ converges and $\lim_{n\to\infty} z_n = A$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 13 证明（讲义第 19 页）：</strong></p>
          <ol>
            <li><strong>将左右两侧数列关进管道 $(A - \varepsilon, A + \varepsilon)$：</strong> 记 $A := \lim_{n\to\infty} x_n = \lim_{n\to\infty} y_n$，任给 $\varepsilon > 0$。由定义 13 存在 $N_1, N_2 \in \mathbb{N}$ 使得
            $$-\varepsilon < x_n - A < \varepsilon \quad (\forall n \ge N_1) \qquad \text{且} \qquad -\varepsilon < y_n - A < \varepsilon \quad (\forall n \ge N_2).$$</li>
            <li><strong>取公共下标并传递不等式：</strong> 令 $N := \max\{N_1, N_2\}$（尾部版本取 $\max\{N_0, N_1, N_2\}$）。对一切 $n \ge N$，将 $x_n \le z_n \le y_n$ 各项同减 $A$ 得
            $$-\varepsilon < x_n - A \le z_n - A \le y_n - A < \varepsilon.$$</li>
            <li><strong>得出中间数列收敛于 $A$：</strong> 由此即有 $|z_n - A| < \varepsilon\ (\forall n \ge N)$，按定义 13 得 $\{z_n\}$ 收敛且 $\lim_{n\to\infty} z_n = A$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why Theorem 13 is strictly stronger than Corollary 3, and what it excludes:</strong> Corollary 3 assumes convergence of every sequence in the inequality, whereas Theorem 13 <em>creates</em> convergence of $\{z_n\}$ out of nothing! However, the two outer limits MUST be <strong>equal</strong>: if $\lim x_n < \lim y_n$, squeezing tells you nothing about whether $\{z_n\}$ converges (for example $-1 \le (-1)^n \le 1$, yet $\{(-1)^n\}$ diverges). For null limits ($A = 0$), the shorthand form $0 \le |z_n| \le y_n \to 0$ is equivalent to $-y_n \le z_n \le y_n$ and is especially clean.</p>`,
          noteZh: String.raw`<p><strong>与推论 3 的本质差异及适用边界：</strong> 推论 3 要求不等式两边<em>预先都收敛</em>，而夹逼定理直接证明了中间数列 $\{z_n\}$ 收敛！但两侧极限必须<strong>相等</strong>：若 $\lim x_n < \lim y_n$，中间数列完全可能发散（例如 $-1 \le (-1)^n \le 1$，但 $\{(-1)^n\}$ 振荡发散）。当目标极限为 $0$ 时，写成 $0 \le |z_n| \le y_n \to 0$（等价于 $-y_n \le z_n \le y_n$）最为简洁高效。</p>`
        },
        {
          type: "example",
          labelEn: "Examples 22–25 & a^(1/n) -> 1 (Squeeze Benchmarks & Binomial Bound for n^(1/n), Notes pp. 19–20)",
          labelZh: "例 22–25 与 a^(1/n) → 1（夹逼经典样板与 √[n]{n} → 1 二项式估计，讲义第 19–20 页）",
          contentEn: String.raw`<p>Four landmark limits from Notes pp. 19–20 showcase how to build tight outer bounds for Theorem 13:</p>
          <ol>
            <li><strong>Example 22 (Oscillatory numerator, p. 19):</strong> For any $\theta \in \mathbb{R}$, $-\frac{1}{n} \le \frac{\sin(n\theta)}{n} \le \frac{1}{n}$ for all $n \in \mathbb{N}$. Both outer sequences converge to $0$, so $\lim_{n\to\infty}\frac{\sin(n\theta)}{n} = 0$. <em>(Compare 2024–25 Q1(d): $-\frac{1}{2^n} \le \frac{\sin n}{2^n} \le \frac{1}{2^n} \implies \frac{\sin n}{2^n} \to 0$.)</em></li>
            <li><strong>Example 23 (Exponential over factorial, p. 19):</strong> $\lim_{n\to\infty}\frac{2^n}{n!} = 0$. Why does $0 \le \frac{2^n}{n!} \le \frac{4}{n}$ hold for all $n \in \mathbb{N}$? Check $n = 1$ ($2 \le 4$), $n = 2$ ($2 \le 2$), and $n = 3$ ($\frac{4}{3} \le \frac{4}{3}$) directly; for $n \ge 4$, peel off the first two factors and the last factor while bounding the middle factors by $1$:
            $$0 \le \frac{2^n}{n!} = \frac{2}{1}\cdot\frac{2}{2}\cdot\underbrace{\frac{2}{3}\cdot\frac{2}{4}\cdots\frac{2}{n-1}}_{\le 1}\cdot\frac{2}{n} \le 2\cdot 1\cdot 1\cdot\frac{2}{n} = \frac{4}{n} \to 0.$$</li>
            <li><strong>Example 24 (Factorial over $n^n$, p. 20):</strong> $\lim_{n\to\infty}\frac{n!}{n^n} = 0$, because peeling off the first factor $\frac{1}{n}$ leaves $n - 1$ factors each $\le 1$:
            $$0 < \frac{n!}{n^n} = \frac{1}{n}\cdot\frac{2}{n}\cdot\frac{3}{n}\cdots\frac{n}{n} \le \frac{1}{n} \to 0.$$</li>
            <li><strong>Example 25 ($n$th root of $n$, p. 20):</strong> $\lim_{n\to\infty} \sqrt[n]{n} = \lim_{n\to\infty} n^{1/n} = 1$ (proved below via the quadratic term of the Binomial Theorem).</li>
            <li><strong>Post-Example 25 Follow-Up (p. 20):</strong> For every constant $a > 0$, $\lim_{n\to\infty} a^{1/n} = 1$ (proved in full using Theorem 13 and Example 25 in Lecture Exercise <code>sas-ch2-ex2</code>).</li>
          </ol>`,
          contentZh: String.raw`<p>讲义第 19–20 页的四道标志性例题展示了构造夹逼上下界的四大招式：</p>
          <ol>
            <li><strong>例 22（有界振荡分子，p. 19）：</strong> 对任意 $\theta \in \mathbb{R}$，恒有 $-\frac{1}{n} \le \frac{\sin(n\theta)}{n} \le \frac{1}{n}$，两侧均趋于 $0$，由夹逼定理得 $\lim_{n\to\infty}\frac{\sin(n\theta)}{n} = 0$。<em>（对照 2024–25 Q1(d)：$-\frac{1}{2^n} \le \frac{\sin n}{2^n} \le \frac{1}{2^n} \implies \frac{\sin n}{2^n} \to 0$。）</em></li>
            <li><strong>例 23（指数比阶乘，p. 19）：</strong> $\lim_{n\to\infty}\frac{2^n}{n!} = 0$。为什么 $0 \le \frac{2^n}{n!} \le \frac{4}{n}$ 对一切 $n \ge 1$ 成立？直接检验 $n = 1$（$2 \le 4$）、$n = 2$（$2 \le 2$）与 $n = 3$（$\frac{4}{3} \le \frac{4}{3}$）；当 $n \ge 4$ 时保留头两项与末项、将中间因子全部放缩为 $\le 1$：
            $$0 \le \frac{2^n}{n!} = \frac{2}{1}\cdot\frac{2}{2}\cdot\underbrace{\frac{2}{3}\cdot\frac{2}{4}\cdots\frac{2}{n-1}}_{\le 1}\cdot\frac{2}{n} \le 2\cdot 1\cdot 1\cdot\frac{2}{n} = \frac{4}{n} \to 0.$$</li>
            <li><strong>例 24（阶乘比 $n^n$，p. 20）：</strong> $\lim_{n\to\infty}\frac{n!}{n^n} = 0$，保留首因子 $\frac{1}{n}$，其余 $n - 1$ 个因子均不超过 $1$：
            $$0 < \frac{n!}{n^n} = \frac{1}{n}\cdot\frac{2}{n}\cdot\frac{3}{n}\cdots\frac{n}{n} \le \frac{1}{n} \to 0.$$</li>
            <li><strong>例 25（$n$ 的 $n$ 次方根，p. 20）：</strong> $\lim_{n\to\infty} \sqrt[n]{n} = \lim_{n\to\infty} n^{1/n} = 1$（下方给出二项式二次项严格证明）。</li>
            <li><strong>例 25 后续结论（p. 20）：</strong> 对任意常数 $a > 0$，均有 $\lim_{n\to\infty} a^{1/n} = 1$（用夹逼定理与例 25 的完整证明见讲义习题 <code>sas-ch2-ex2</code>）。</li>
          </ol>`,
          proofEn: String.raw`<p><strong>Proof of Example 25 ($\lim_{n\to\infty} \sqrt[n]{n} = 1$, Notes p. 20):</strong></p>
          <ol>
            <li><strong>Isolate the positive excess $h_n$:</strong> For $n = 1$, $\sqrt[1]{1} = 1$. For every integer $n \ge 2$, since $n > 1$ we have $\sqrt[n]{n} > 1$, so write $\sqrt[n]{n} = 1 + h_n$ with $h_n > 0$.</li>
            <li><strong>Apply the Binomial Theorem and keep the $k = 2$ term:</strong> Raising both sides to the $n$th power ($n \ge 2$) and dropping all terms except the $k = 2$ term (which is strictly smaller than the full sum since $1 + n h_n > 0$) yields
            $$n = (1 + h_n)^n = 1 + n h_n + \frac{n(n - 1)}{2}h_n^2 + \cdots + h_n^n > \frac{n(n - 1)}{2}h_n^2.$$</li>
            <li><strong>Solve for $h_n$:</strong> Dividing both sides by $\frac{n(n - 1)}{2} > 0$ gives $h_n^2 < \frac{2}{n - 1}$, so taking positive square roots yields
            $$0 < h_n < \sqrt{\frac{2}{n - 1}} \qquad (\forall n \ge 2).$$</li>
            <li><strong>Squeeze $\sqrt[n]{n} = 1 + h_n$ to $1$:</strong> Adding $1$ gives
            $$1 \le \sqrt[n]{n} \le 1 + \sqrt{\frac{2}{n - 1}} \qquad (\forall n \ge 2).$$
            To verify $\sqrt{\frac{2}{n - 1}} \to 0$ directly from Definition 13: given $\varepsilon > 0$, take $N = \left[\frac{2}{\varepsilon^2}\right] + 2$; then $n \ge N \implies n - 1 > \frac{2}{\varepsilon^2} \implies \sqrt{\frac{2}{n - 1}} < \varepsilon$. Hence $1 + \sqrt{\frac{2}{n - 1}} \to 1$, and by Theorem 13 (Sandwich Theorem), $\lim_{n\to\infty} \sqrt[n]{n} = 1$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 25 证明（$\lim_{n\to\infty} \sqrt[n]{n} = 1$，讲义第 20 页）：</strong></p>
          <ol>
            <li><strong>分离正偏差量 $h_n$：</strong> 当 $n = 1$ 时 $\sqrt[1]{1} = 1$。对一切 $n \ge 2$，因 $n > 1$ 有 $\sqrt[n]{n} > 1$，故设 $\sqrt[n]{n} = 1 + h_n$，其中 $h_n > 0$。</li>
            <li><strong>二项式展开并截取二次项（$k = 2$）：</strong> 两边同取 $n$ 次方，由于展开式各项皆正（且 $1 + n h_n > 0$），只保留 $k = 2$ 项即得严格下界：
            $$n = (1 + h_n)^n = 1 + n h_n + \frac{n(n - 1)}{2}h_n^2 + \cdots + h_n^n > \frac{n(n - 1)}{2}h_n^2.$$</li>
            <li><strong>解出 $h_n$ 的上界：</strong> 两边同除以 $\frac{n(n - 1)}{2} > 0$ 得 $h_n^2 < \frac{2}{n - 1}$，开正平方根即得
            $$0 < h_n < \sqrt{\frac{2}{n - 1}} \qquad (\forall n \ge 2).$$</li>
            <li><strong>夹逼收尾：</strong> 各项加 $1$ 得 $1 \le \sqrt[n]{n} \le 1 + \sqrt{\frac{2}{n - 1}}\ (\forall n \ge 2)$。直接按定义 13 检验 $\sqrt{\frac{2}{n - 1}} \to 0$：任给 $\varepsilon > 0$，取 $N = \left[\frac{2}{\varepsilon^2}\right] + 2$，则 $n \ge N \implies n - 1 > \frac{2}{\varepsilon^2} \implies \sqrt{\frac{2}{n - 1}} < \varepsilon$。于是右端极限为 $1$，由定理 13（夹逼定理）得 $\lim_{n\to\infty} \sqrt[n]{n} = 1$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why the quadratic binomial term ($k = 2$) is indispensable:</strong> If you only kept the linear Bernoulli term $n = (1 + h_n)^n \ge 1 + n h_n$, you would get $h_n \le 1 - \frac{1}{n} \to 1$, which fails to force $h_n \to 0$! Retaining $\binom{n}{2} h_n^2$ introduces an extra factor of $n - 1$ that cancels $n$ and leaves $h_n^2 < \frac{2}{n - 1} \to 0$.</p>
          <p><strong>Exam Alert (2024–25 Q2(d) Feedback):</strong> On the series $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$, examiners remarked: <em>"One can apply the null test to deduce the divergence of the series, if he remembers that $n^{1/n}$ converges to $1$. Unfortunately, this fact, discussed in the lecture, seems to be forgotten by some students."</em> Memorize both $n^{1/n} \to 1$ and $a^{1/n} \to 1$ ($a > 0$)!</p>`,
          noteZh: String.raw`<p><strong>为什么必须保留二项式二次项（$k = 2$）？</strong> 若只保留一次项（伯努利不等式 $n = (1 + h_n)^n \ge 1 + n h_n$），只能解出 $h_n \le 1 - \frac{1}{n} \to 1$，根本压不住 $h_n$ 趋于 $0$！多留一项 $\frac{n(n-1)}{2}h_n^2$ 后，约掉 $n$ 仍余下一个分母因子 $n - 1$，才得以将 $h_n$ 夹逼至 $0$。</p>
          <p><strong>考官记忆警示（2024–25 Q2(d) 反馈）：</strong> 面对级数 $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$，考官专门叹息：只要记得课上讲过的 $n^{1/n} \to 1$，即可由项趋零判别法（通项不趋于 $0$）立即判定发散，但不少考生考场竟忘掉了这一基本结论！务必牢记 $n^{1/n} \to 1$ 与 $a^{1/n} \to 1\ (a > 0)$。</p>`
        }
      ]
    },
    {
      id: "2.5",
      titleEn: "2.5 Frequently Encountered Null Sequences & Growth Hierarchy",
      titleZh: "2.5 常见无穷小数列与增长阶层级",
      intuition: {
        en: String.raw`<p>Compare $1000^n$ and $n!$ for small $n$: at $n = 10$, $1000^{10} = 10^{30}$ dwarfs $10! = 3{,}628{,}800$; in fact, the ratio $a_n = \frac{1000^n}{n!}$ climbs all the way to its tied peak at $n = 999$ and $n = 1000$, reaching roughly $2.49 \times 10^{432}$! Yet from $n = 1000$ onward, each new step multiplies $a_n$ by $\frac{1000}{n + 1} \le \frac{1000}{1001} < 1$, turning the tail into a decaying geometric cascade that collapses to $0$.</p>
        <p>This example teaches two lessons at once: asymptotically, super-exponential $n^n$ crushes factorial $n!$, which crushes exponential $\lambda^n$ ($\lambda > 1$), which crushes polynomial $n^s$ ($s > 0$); yet in a proof, intuition alone earns zero marks—you must exhibit the explicit tail threshold $N$ where the ratio drops below $1$.</p>`,
        zh: String.raw`<p>把 $1000^n$ 与 $n!$ 放到一起赛跑：在 $n = 10$ 时，$1000^{10} = 10^{30}$ 远超 $10! = 3{,}628{,}800$；事实上比值 $a_n = \frac{1000^n}{n!}$ 一路攀升至 $n = 999$ 与 $n = 1000$ 处的并列峰值（约 $2.49 \times 10^{432}$）！然而自 $n = 1000$ 起，此后每前进一步都要乘上严格小于 $1$ 的因子 $\frac{1000}{n + 1} \le \frac{1000}{1001} < 1$，尾部随即变成公比小于 $1$ 的等比衰减，迅速坍缩到 $0$。</p>
        <p>这场“龟兔赛跑”同时给出了两条金律：在渐近意义下，增长速度严格遵循 $n^s\ (s > 0) \ll \lambda^n\ (\lambda > 1) \ll n! \ll n^n$；但在考场上只靠直觉喊口号不给分，必须像上面那样显式锁定拐点 $N$ 并写出尾部不等式或规范判别法。</p>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Example 26 (Six Fundamental Null Sequences & Growth Hierarchy, Notes p. 20)",
          labelZh: "例 26（六大常见无穷小数列与增长阶层级，讲义第 20 页）",
          contentEn: String.raw`<p><strong>Null Sequence (Inline definition, Notes p. 20):</strong> A sequence $\{a_n\}$ of real numbers is called a <strong>null sequence</strong> (无穷小数列 / 零数列) if $\lim_{n\to\infty} a_n = 0$.</p>
          <p><strong>Example 26 (Six Core Null Sequences, Notes p. 20):</strong></p>
          <table class="step-table">
            <thead>
              <tr><th>Part</th><th>Condition</th><th>Null Sequence ($a_n \to 0$)</th><th>Proof Method &amp; Location</th></tr>
            </thead>
            <tbody>
              <tr><td>(i)</td><td>$s > 0$</td><td>$\dfrac{1}{n^s} \to 0$</td><td>Direct $\varepsilon$–$N$ ($N = [\varepsilon^{-1/s}] + 1$) — see <code>sas-ch2-ex3</code></td></tr>
              <tr><td>(ii)</td><td>$|\lambda| < 1$</td><td>$\lambda^n \to 0$</td><td>Bernoulli / Squeeze ($|\lambda| = \frac{1}{1+h}$) — see <code>sas-ch2-ex3</code></td></tr>
              <tr><td>(iii)</td><td>$s \in \mathbb{R},\ |\lambda| > 1$</td><td>$\dfrac{n^s}{\lambda^n} \to 0$</td><td>Monotone Convergence Theorem — Ch. 3, Ex. 27 (Notes p. 21)</td></tr>
              <tr><td>(iv)</td><td>$s \in \mathbb{R}$</td><td>$\dfrac{n^s}{n!} \to 0$</td><td>Algebra of Limits from (iii) &amp; (v): $\frac{n^s}{2^n}\cdot\frac{2^n}{n!}$ — see <code>sas-ch2-ex3</code></td></tr>
              <tr><td>(v)</td><td>$\lambda \in \mathbb{R}$</td><td>$\dfrac{\lambda^n}{n!} \to 0$</td><td>Tail geometric comparison ($a_{N+k} \le a_N(\frac{\mu}{N+1})^k$) — proved below</td></tr>
              <tr><td>(vi)</td><td>—</td><td>$\dfrac{n!}{n^n} \to 0$</td><td>Squeeze $0 < \frac{n!}{n^n} \le \frac{1}{n}$ — proved in Ex. 24 (Sec. 2.4)</td></tr>
            </tbody>
          </table>
          <p><strong>Asymptotic Growth Hierarchy:</strong> For $s > 0$ and $\lambda > 1$, polynomial growth ($n^s$) is beaten by exponential growth ($\lambda^n$), which is beaten by factorial growth ($n!$), which is beaten by super-exponential growth ($n^n$): $n^s \ll \lambda^n \ll n! \ll n^n$.</p>
          <p><em>PDF Errata Notes (p. 20):</em> (1) The first sentence of the printed proof states <em>"Only (iii) and (iv) need proofs"</em>; in fact <strong>(iii) and (v)</strong> require substantive proofs ((v) is proved right below in the PDF, while (iv) follows immediately from (iii) and (v) via Theorem 12(b)). (2) The concluding sentence prints "$\lambda^n$ for some $\lambda > 0$", whereas exponential <em>growth</em> requires <strong>$\lambda > 1$</strong> (for $0 < \lambda < 1$, $\lambda^n \to 0$ by (ii)).</p>`,
          contentZh: String.raw`<p><strong>无穷小数列（行内定义，讲义第 20 页）：</strong> 若实数列 $\{a_n\}$ 满足 $\lim_{n\to\infty} a_n = 0$，则称 $\{a_n\}$ 为<strong>无穷小数列（零数列，null sequence）</strong>。</p>
          <p><strong>例 26（六大常见无穷小数列汇总，讲义第 20 页）：</strong></p>
          <table class="step-table">
            <thead>
              <tr><th>编号</th><th>参数条件</th><th>无穷小数列（$a_n \to 0$）</th><th>证明方法与位置</th></tr>
            </thead>
            <tbody>
              <tr><td>(i)</td><td>$s > 0$</td><td>$\dfrac{1}{n^s} \to 0$</td><td>直接 $\varepsilon$–$N$（$N = [\varepsilon^{-1/s}] + 1$）—— 见 <code>sas-ch2-ex3</code></td></tr>
              <tr><td>(ii)</td><td>$|\lambda| < 1$</td><td>$\lambda^n \to 0$</td><td>伯努利不等式 / 夹逼（$|\lambda| = \frac{1}{1+h}$）—— 见 <code>sas-ch2-ex3</code></td></tr>
              <tr><td>(iii)</td><td>$s \in \mathbb{R},\ |\lambda| > 1$</td><td>$\dfrac{n^s}{\lambda^n} \to 0$</td><td>单调收敛定理 —— 第 3 章例 27（讲义第 21 页）</td></tr>
              <tr><td>(iv)</td><td>$s \in \mathbb{R}$</td><td>$\dfrac{n^s}{n!} \to 0$</td><td>由 (iii) 与 (v) 及乘法法则：$\frac{n^s}{2^n}\cdot\frac{2^n}{n!}$ —— 见 <code>sas-ch2-ex3</code></td></tr>
              <tr><td>(v)</td><td>$\lambda \in \mathbb{R}$</td><td>$\dfrac{\lambda^n}{n!} \to 0$</td><td>尾部等比放缩 $a_{N+k} \le a_N(\frac{\mu}{N+1})^k$ —— 下方给出证明</td></tr>
              <tr><td>(vi)</td><td>—</td><td>$\dfrac{n!}{n^n} \to 0$</td><td>夹逼 $0 < \frac{n!}{n^n} \le \frac{1}{n}$ —— 已在 2.4 节例 24 证毕</td></tr>
            </tbody>
          </table>
          <p><strong>渐近增长阶层级：</strong> 对任意 $s > 0$ 与 $\lambda > 1$，多项式增长 $n^s$ 弱于指数增长 $\lambda^n$，指数增长弱于阶乘增长 $n!$，阶乘增长又弱于超指数增长 $n^n$，即 $n^s \ll \lambda^n \ll n! \ll n^n$。</p>
          <p><em>原讲义勘误说明（p. 20）：</em> （1）讲义 PDF 证明首句印作 <em>“Only (iii) and (iv) need proofs”</em>，实为笔误——真正需要独立证明的是 <strong>(iii) 与 (v)</strong>（下文紧接着证的就是 (v)，而 (iv) 由 (iii) 与 (v) 经定理 12(b) 推出）；（2）段末将指数增长条件印作 $\lambda > 0$，严格应为 <strong>$\lambda > 1$</strong>（若 $0 < \lambda < 1$ 则由 (ii) 衰减趋零）。</p>`,
          proofEn: String.raw`<p><strong>Proof of Example 26(v) ($\lim_{n\to\infty}\frac{\lambda^n}{n!} = 0$ for every $\lambda \in \mathbb{R}$, Notes p. 20):</strong></p>
          <ol>
            <li><strong>Reduce to nonnegative terms:</strong> Set $\mu := |\lambda| \ge 0$ and $a_n := \frac{\mu^n}{n!} = \left|\frac{\lambda^n}{n!}\right|$. Since $-a_n \le \frac{\lambda^n}{n!} \le a_n$, by the Squeeze Theorem (Theorem 13) it suffices to prove $a_n \to 0$.</li>
            <li><strong>Write the one-step recurrence &amp; pick the turning point $N$:</strong> For every $n \in \mathbb{N}$,
            $$a_{n+1} = a_n \cdot \frac{\mu}{n + 1}.$$
            Choose a natural number $N \in \mathbb{N}$ such that $N > \mu$ (for instance $N := [\mu] + 1$), and set $r := \frac{\mu}{N + 1}$. Then $0 \le r < 1$.</li>
            <li><strong>Bound the tail geometrically by induction on $k \ge 1$:</strong> For every integer $m \ge N$, we have $m + 1 \ge N + 1$, so $\frac{\mu}{m + 1} \le \frac{\mu}{N + 1} = r$. Repeating the recurrence $k$ times from $a_N$ yields
            $$0 \le a_{N + k} = a_N \cdot \frac{\mu}{N + 1}\cdot\frac{\mu}{N + 2}\cdots\frac{\mu}{N + k} \le a_N r^k \qquad (\forall k \in \mathbb{N}).$$</li>
            <li><strong>Squeeze the shifted tail &amp; conclude $a_n \to 0$:</strong> Since $0 \le r < 1$, Example 26(ii) gives $r^k \to 0$, so $a_N r^k \to 0$ by Theorem 12(b). By the Squeeze Theorem, $\lim_{k\to\infty} a_{N + k} = 0$. Finally, by index-shift invariance of limits, for any $\varepsilon > 0$ choosing $K \in \mathbb{N}$ so that $a_{N + k} < \varepsilon$ for all $k \ge K$ implies $0 \le a_n < \varepsilon$ for all $n \ge N + K$. Thus $a_n \to 0$, and hence $\frac{\lambda^n}{n!} \to 0$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 26(v) 证明（对任意 $\lambda \in \mathbb{R}$，$\lim_{n\to\infty}\frac{\lambda^n}{n!} = 0$，讲义第 20 页）：</strong></p>
          <ol>
            <li><strong>化归为非负数列：</strong> 令 $\mu := |\lambda| \ge 0$，$a_n := \frac{\mu^n}{n!} = \left|\frac{\lambda^n}{n!}\right|$。因 $-a_n \le \frac{\lambda^n}{n!} \le a_n$，由夹逼定理（定理 13）只需证明 $a_n \to 0$。</li>
            <li><strong>写出相邻项递推并锁定拐点 $N$：</strong> 对一切 $n \in \mathbb{N}$ 有
            $$a_{n+1} = a_n \cdot \frac{\mu}{n + 1}.$$
            取自然数 $N := [\mu] + 1 \in \mathbb{N}$，并记 $r := \frac{\mu}{N + 1}$，则 $0 \le r < 1$。</li>
            <li><strong>尾部公比放缩：</strong> 对一切 $m \ge N$ 均有 $\frac{\mu}{m + 1} \le \frac{\mu}{N + 1} = r$，从第 $N$ 项起连乘 $k$ 步即得
            $$0 \le a_{N + k} = a_N \cdot \frac{\mu}{N + 1}\cdot\frac{\mu}{N + 2}\cdots\frac{\mu}{N + k} \le a_N r^k \qquad (\forall k \in \mathbb{N}).$$</li>
            <li><strong>夹逼移位尾部并还原原下标：</strong> 因 $0 \le r < 1$，由例 26(ii) 知 $r^k \to 0$，由定理 12(b) 得 $a_N r^k \to 0$，再由夹逼定理得 $\lim_{k\to\infty} a_{N + k} = 0$。对任意 $\varepsilon > 0$，取 $K \in \mathbb{N}$ 使 $k \ge K$ 时 $a_{N+k} < \varepsilon$，则对一切 $n \ge N + K$ 均有 $0 \le a_n < \varepsilon$。故 $a_n \to 0$，从而 $\frac{\lambda^n}{n!} \to 0$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why the turning-point technique is reusable:</strong> Even if $a_N$ is astronomically large (e.g. for $\mu = 1000$, $a_{1000} \approx 2.49 \times 10^{432}$), $a_N$ is a <em>fixed constant</em> independent of $k$, so multiplying by $r^k \to 0$ still crushes $a_N r^k$ to $0$. Notice also the index-shift invariance principle used at the end: $\{a_n\}$ converges to $l$ if and only if $\{a_{N + k}\}_{k=1}^\infty$ converges to $l$ for any fixed $N \in \mathbb{N}$.</p>`,
          noteZh: String.raw`<p><strong>尾部拐点法的可迁移价值：</strong> 即使常数 $a_N$ 在数值上大如天文数字（如 $\mu = 1000$ 时 $a_{1000} \approx 2.49 \times 10^{432}$），一旦 $N$ 固定，它便不再随 $k$ 增长，乘以趋零等比数列 $r^k$ 后必然被压回 $0$。同时留意最后一步的<strong>下标平移不变性</strong>：对任意固定 $N \in \mathbb{N}$，$\{a_n\}$ 收敛于 $l$ 当且仅当移位数列 $\{a_{N+k}\}_{k=1}^\infty$ 收敛于 $l$。</p>`
        },
        {
          type: "warning",
          labelEn: "Examiner Pitfall: Why Loose Growth Claims ('n! >> 1000^n') Earn Zero Marks (2024–25 Q2(e))",
          labelZh: "考官高频警示：为何口头声称“n! 远大于 1000^n”不给分（2024–25 Q2(e)）",
          contentEn: String.raw`<p><strong>Official Examiner Feedback (2024–25 Q2(e), on $\sum_{n=1}^{\infty} \frac{1000^n}{n!}$):</strong></p>
          <blockquote>"However, some students lost marks by just referring to that $n!$ grows much faster than $1000^n$. This statement is too loose for getting marks here."</blockquote>
          <p><strong>Common Error &rarr; Why Wrong &rarr; Correct Form:</strong></p>
          <ul>
            <li><em>Common Error:</em> Writing "$n! \gg 1000^n$, so $\frac{1000^n}{n!} \to 0$ (and $\sum \frac{1000^n}{n!}$ converges)."</li>
            <li><em>Why It Fails on Two Levels:</em>
              <ol>
                <li>For a <strong>sequence limit</strong> ($\frac{1000^n}{n!} \to 0$), asserting "$n!$ grows much faster" is an unquantified slogan rather than a proof — when justification is asked, exhibit the tail geometric bound $0 \le a_{1000+k} \le a_{1000}\left(\frac{1000}{1001}\right)^k \to 0$ (Example 26(v)) and invoke Theorem 13.</li>
                <li>For a <strong>series</strong> ($\sum \frac{1000^n}{n!}$), merely knowing that the denominator beats the numerator ($\frac{1000^n}{n!} \to 0$) does NOT even imply convergence of the series! After all, $n$ grows much faster than $1$ (so $\frac{1}{n} \to 0$), yet $\sum \frac{1}{n}$ still diverges (Example 20)! A formal series test — here the Ratio Test $\frac{a_{n+1}}{a_n} = \frac{1000}{n+1} \to 0 < 1$ (Chapter 5, Theorem 32) — is mandatory.</li>
              </ol>
            </li>
            <li><em>Correct Exam Workflow:</em> Use the Example 26 hierarchy to <em>spot</em> the answer instantly, then write down either the explicit squeezing inequality (for sequence limits) or the named convergence test (for series).</li>
          </ul>`,
          contentZh: String.raw`<p><strong>官方考官原话警示（2024–25 Q2(e)，针对 $\sum_{n=1}^{\infty} \frac{1000^n}{n!}$）：</strong></p>
          <blockquote>“部分学生仅仅写出‘$n!$ 比 $1000^n$ 增长快得多’因而丢分；这种表述过于松散，在此不能得分。”</blockquote>
          <p><strong>常见错误 &rarr; 为什么错 &rarr; 正确写法：</strong></p>
          <ul>
            <li><em>常见错误：</em> 仅凭口诀写“因为 $n! \gg 1000^n$，所以 $\frac{1000^n}{n!} \to 0$（从而级数 $\sum \frac{1000^n}{n!}$ 收敛）”。</li>
            <li><em>双重硬伤：</em>
              <ol>
                <li>在<strong>数列极限</strong>证明中，“增长快得多”缺乏量化不等式；要求论证时必须写出例 26(v) 的显式尾部放缩 $0 \le a_{1000+k} \le a_{1000}\left(\frac{1000}{1001}\right)^k \to 0$ 并调用夹逼定理。</li>
                <li>在<strong>级数判敛</strong>中，哪怕严格证出了通项趋零，也根本推不出级数收敛（例如 $n$ 比 $1$ 增长快、$\frac{1}{n} \to 0$，但调和级数部分和依例 20 仍然发散！），必须严格使用比值判别法 $\frac{a_{n+1}}{a_n} = \frac{1000}{n+1} \to 0 < 1$（第 5 章定理 32）。</li>
              </ol>
            </li>
            <li><em>正确考场策略：</em> 用例 26 的增长层级在草稿阶段两秒锁定答案方向，落笔时一律用具体不等式（夹逼）或明确点名的定理（比值/根值判别法）完成得分推导。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Checklist before submitting any growth-rate answer:</strong> Did I prove an explicit inequality (or verify every hypothesis of a named theorem), rather than writing "$\gg$" or "beats"? If yes, full method marks are secured.</p>`,
          noteZh: String.raw`<p><strong>交卷前自查：</strong> 面对阶乘、指数与幂函数的竞争题，我是否在卷面上写出了具体放缩不等式或点名判别法的完整验算，而不是只写了“$\gg$”或“增长更快”？做到前者即可稳拿全部方法分。</p>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "sas-ch2-ex1",
      sourceEn: "Lecture Notes Theorem 12(a) & (c) (Left as Exercise, p. 18)",
      sourceZh: "讲义定理 12(a) 与 (c) 留白证明（和法则与商法则，讲义第 18 页）",
      questionEn: String.raw`<p>Suppose $\{x_n\}$ and $\{y_n\}$ are convergent sequences with $\lim_{n\to\infty} x_n = A$ and $\lim_{n\to\infty} y_n = B$ ($A, B \in \mathbb{R}$). Prove directly from Definition 13 (completing the proofs left as an exercise on Notes p. 18):</p>
      <ol>
        <li><strong>(a) Sum Rule:</strong> $\lim_{n\to\infty}(x_n + y_n) = A + B$.</li>
        <li><strong>(c) Quotient Rule:</strong> If $y_n \neq 0$ for all $n \in \mathbb{N}$ and $B \neq 0$, then $\lim_{n\to\infty}\frac{x_n}{y_n} = \frac{A}{B}$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $\{x_n\}$ 与 $\{y_n\}$ 为收敛数列，且 $\lim_{n\to\infty} x_n = A$、$\lim_{n\to\infty} y_n = B$（$A, B \in \mathbb{R}$）。请直接从定义 13 出发，补全讲义第 18 页留作习题的两项证明：</p>
      <ol>
        <li><strong>(a) 加法法则：</strong> $\lim_{n\to\infty}(x_n + y_n) = A + B$。</li>
        <li><strong>(c) 商法则：</strong> 若对一切 $n \in \mathbb{N}$ 有 $y_n \neq 0$ 且 $B \neq 0$，则 $\lim_{n\to\infty}\frac{x_n}{y_n} = \frac{A}{B}$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> For the Sum Rule, split $\varepsilon$ evenly into $\varepsilon/2 + \varepsilon/2$ and combine indices with $\max\{N_1, N_2\}$. For the Quotient Rule, first prove $\frac{1}{y_n} \to \frac{1}{B}$ by bounding $|y_n|$ strictly away from $0$ (above $\frac{|B|}{2}$), then apply the already-proved Product Rule (Theorem 12(b)).</p>
      <ol>
        <li><strong>Proof of (a) — Sum Rule:</strong>
          <ul>
            <li>Let $\varepsilon > 0$ be fixed. Since $x_n \to A$ and $y_n \to B$, Definition 13 provides $N_1, N_2 \in \mathbb{N}$ such that $|x_n - A| < \frac{\varepsilon}{2}$ for all $n \ge N_1$ and $|y_n - B| < \frac{\varepsilon}{2}$ for all $n \ge N_2$.</li>
            <li>Set $N := \max\{N_1, N_2\} \in \mathbb{N}$. For every $n \ge N$, the triangle inequality gives
            $$|(x_n + y_n) - (A + B)| = |(x_n - A) + (y_n - B)| \le |x_n - A| + |y_n - B| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$</li>
            <li>By Definition 13, $\lim_{n\to\infty}(x_n + y_n) = A + B$.</li>
          </ul>
        </li>
        <li><strong>Proof of (c) — Quotient Rule:</strong>
          <ul>
            <li><em>Step 1 (Bound $|y_n|$ away from $0$):</em> Since $B \neq 0$, we have $\frac{|B|}{2} > 0$. Applying Definition 13 to $y_n \to B$ with tolerance $\frac{|B|}{2}$ yields $N_1 \in \mathbb{N}$ such that $|y_n - B| < \frac{|B|}{2}$ for all $n \ge N_1$. By the reverse triangle inequality, for every $n \ge N_1$:
            $$|y_n| = |B - (B - y_n)| \ge |B| - |y_n - B| > |B| - \frac{|B|}{2} = \frac{|B|}{2} > 0.$$</li>
            <li><em>Step 2 (Prove $\frac{1}{y_n} \to \frac{1}{B}$):</em> Now fix any $\varepsilon > 0$. Since $\frac{|B|^2}{2}\varepsilon > 0$, Definition 13 gives $N_2 \in \mathbb{N}$ such that $|y_n - B| < \frac{|B|^2}{2}\varepsilon$ for all $n \ge N_2$. Set $N := \max\{N_1, N_2\}$. For every $n \ge N$, since $y_n \neq 0$ and $|y_n| > \frac{|B|}{2}$,
            $$\left|\frac{1}{y_n} - \frac{1}{B}\right| = \frac{|B - y_n|}{|y_n|\,|B|} < \frac{\frac{|B|^2}{2}\varepsilon}{\frac{|B|}{2}\cdot |B|} = \varepsilon.$$
            Thus $\lim_{n\to\infty}\frac{1}{y_n} = \frac{1}{B}$.</li>
            <li><em>Step 3 (Invoke the Product Rule):</em> Writing $\frac{x_n}{y_n} = x_n \cdot \frac{1}{y_n}$ and applying Theorem 12(b) to the convergent sequences $\{x_n\}$ and $\{1/y_n\}$ yields
            $$\lim_{n\to\infty}\frac{x_n}{y_n} = \left(\lim_{n\to\infty} x_n\right)\!\left(\lim_{n\to\infty}\frac{1}{y_n}\right) = A \cdot \frac{1}{B} = \frac{A}{B}. \quad \square$$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 加法法则将 $\varepsilon$ 对半拆为 $\varepsilon/2 + \varepsilon/2$ 并取 $N = \max\{N_1, N_2\}$；商法则的核心是先证明 $\frac{1}{y_n} \to \frac{1}{B}$——利用 $B \neq 0$ 将尾部 $|y_n|$ 严格托离零点（$|y_n| > \frac{|B|}{2}$），再对接已证的乘法法则（定理 12(b)）。</p>
      <ol>
        <li><strong>(a) 加法法则证明：</strong>
          <ul>
            <li>任给 $\varepsilon > 0$。因 $x_n \to A$ 且 $y_n \to B$，由定义 13 存在 $N_1, N_2 \in \mathbb{N}$，使得当 $n \ge N_1$ 时 $|x_n - A| < \frac{\varepsilon}{2}$，当 $n \ge N_2$ 时 $|y_n - B| < \frac{\varepsilon}{2}$。</li>
            <li>取 $N := \max\{N_1, N_2\} \in \mathbb{N}$。对一切 $n \ge N$，由三角不等式得
            $$|(x_n + y_n) - (A + B)| = |(x_n - A) + (y_n - B)| \le |x_n - A| + |y_n - B| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$</li>
            <li>按定义 13 即得 $\lim_{n\to\infty}(x_n + y_n) = A + B$。</li>
          </ul>
        </li>
        <li><strong>(c) 商法则证明：</strong>
          <ul>
            <li><em>第一步（将 $|y_n|$ 严格托离零点）：</em> 因 $B \neq 0$，故 $\frac{|B|}{2} > 0$。对 $y_n \to B$ 取容差 $\frac{|B|}{2}$，存在 $N_1 \in \mathbb{N}$，使对一切 $n \ge N_1$ 有 $|y_n - B| < \frac{|B|}{2}$。由反三角不等式，对所有 $n \ge N_1$：
            $$|y_n| = |B - (B - y_n)| \ge |B| - |y_n - B| > |B| - \frac{|B|}{2} = \frac{|B|}{2} > 0.$$</li>
            <li><em>第二步（证明倒数收敛 $\frac{1}{y_n} \to \frac{1}{B}$）：</em> 任给 $\varepsilon > 0$。因 $\frac{|B|^2}{2}\varepsilon > 0$，由定义 13 存在 $N_2 \in \mathbb{N}$，使 $n \ge N_2$ 时 $|y_n - B| < \frac{|B|^2}{2}\varepsilon$。令 $N := \max\{N_1, N_2\}$。对一切 $n \ge N$，结合 $y_n \neq 0$ 与 $|y_n| > \frac{|B|}{2}$：
            $$\left|\frac{1}{y_n} - \frac{1}{B}\right| = \frac{|B - y_n|}{|y_n|\,|B|} < \frac{\frac{|B|^2}{2}\varepsilon}{\frac{|B|}{2}\cdot |B|} = \varepsilon.$$
            因此 $\lim_{n\to\infty}\frac{1}{y_n} = \frac{1}{B}$。</li>
            <li><em>第三步（调用乘法法则收尾）：</em> 记 $\frac{x_n}{y_n} = x_n \cdot \frac{1}{y_n}$，对两个收敛数列 $\{x_n\}$ 与 $\{1/y_n\}$ 应用定理 12(b) 即得
            $$\lim_{n\to\infty}\frac{x_n}{y_n} = \left(\lim_{n\to\infty} x_n\right)\!\left(\lim_{n\to\infty}\frac{1}{y_n}\right) = A \cdot \frac{1}{B} = \frac{A}{B}. \quad \square$$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`The "bounded away from zero" lemma ($y_n \to B \neq 0 \implies |y_n| > \frac{|B|}{2}$ for all $n \ge N_1$) is one of the most reusable moves in real analysis — notice we use the exact same idea whenever a sequence appears in a denominator or when proving $b_n/a_n \to c > 0 \implies b_n > \frac{c}{2}a_n$ (2023–24 Q1(e)).`,
      keyPointZh: String.raw`“保号 / 远离零点”引理（$y_n \to B \neq 0 \implies$ 尾部 $|y_n| > \frac{|B|}{2}$）是实分析中复用率极高的核心技法——不仅用于商法则证明，在 2023–24 Q1(e) 中由 $\frac{b_n}{a_n} \to c > 0$ 推出尾部 $b_n > \frac{c}{2}a_n$ 用的正是同一招。`
    },
    {
      id: "sas-ch2-ex2",
      sourceEn: "Lecture Notes Post-Example 25 Remark (p. 20)",
      sourceZh: "讲义例 25 后续留白推导（a^(1/n) → 1，讲义第 20 页）",
      questionEn: String.raw`<p>Using the Sandwich / Squeeze Theorem (Theorem 13) and Example 25 ($\lim_{n\to\infty} \sqrt[n]{n} = 1$), prove that for <strong>every</strong> real number $a > 0$,</p>
      $$\lim_{n\to\infty} a^{1/n} = 1.$$`,
      questionZh: String.raw`<p>利用夹逼定理（定理 13）与例 25 的结论（$\lim_{n\to\infty} \sqrt[n]{n} = 1$），证明对<strong>任意</strong>正实数 $a > 0$ 均有</p>
      $$\lim_{n\to\infty} a^{1/n} = 1.$$`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Split $a > 0$ into three cases ($a = 1$, $a > 1$, and $0 < a < 1$). For $a > 1$, trap $a$ between $1$ and $n$ once $n \ge a$, take $n$th roots to squeeze against Example 25, and handle $0 < a < 1$ via reciprocals and Theorem 12(c).</p>
      <ol>
        <li><strong>Case 1 ($a = 1$):</strong> For every $n \in \mathbb{N}$, $1^{1/n} = 1$, which is a constant sequence converging to $1$ (Example 15).</li>
        <li><strong>Case 2 ($a > 1$):</strong> By the Archimedean property (Chapter 1, Theorem 6), choose a natural number $N_0 \in \mathbb{N}$ with $N_0 \ge a$ (explicitly, $N_0 = [a] + 1$). Then for all $n \ge N_0$, we have $1 < a \le n$. Since $x \mapsto x^{1/n}$ is strictly increasing on $(0, \infty)$ (if $0 < u < v$ yet $u^{1/n} \ge v^{1/n}$, raising to the $n$th power gives $u \ge v$, contradiction), taking $n$th roots preserves the inequalities:
        $$1 < a^{1/n} \le n^{1/n} \qquad (\forall n \ge N_0).$$
        Because $\lim_{n\to\infty} 1 = 1$ and $\lim_{n\to\infty} n^{1/n} = 1$ (Example 25), the Squeeze Theorem (Theorem 13) yields $\lim_{n\to\infty} a^{1/n} = 1$.</li>
        <li><strong>Case 3 ($0 < a < 1$):</strong> Define $b := \frac{1}{a}$. Then $b > 1$, so Case 2 gives $\lim_{n\to\infty} b^{1/n} = 1 \neq 0$, and clearly $b^{1/n} > 0$ for all $n \in \mathbb{N}$. Writing $a^{1/n} = \frac{1}{b^{1/n}}$ and applying the Quotient Rule (Theorem 12(c)) yields
        $$\lim_{n\to\infty} a^{1/n} = \frac{1}{\lim_{n\to\infty} b^{1/n}} = \frac{1}{1} = 1. \quad \square$$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 按 $a = 1$、$a > 1$、$0 < a < 1$ 三种情形讨论：当 $a > 1$ 且 $n$ 足够大时有 $1 < a \le n$，同开 $n$ 次方根即可夹逼到例 25；当 $0 < a < 1$ 时取倒数 $b = 1/a > 1$，结合商法则归约到第二种情形。</p>
      <ol>
        <li><strong>情形 1（$a = 1$）：</strong> 对所有 $n \in \mathbb{N}$ 有 $1^{1/n} \equiv 1$，由例 15 知极限为 $1$。</li>
        <li><strong>情形 2（$a > 1$）：</strong> 由阿基米德性质（第 1 章定理 6），取自然数 $N_0 := [a] + 1 \in \mathbb{N}$，则对一切 $n \ge N_0$ 有 $1 < a \le n$。因正数开 $n$ 次方根严格递增（若 $0 < u < v$ 而 $u^{1/n} \ge v^{1/n}$，两边 $n$ 次方即得 $u \ge v$，矛盾），两边同开 $n$ 次方得
        $$1 < a^{1/n} \le n^{1/n} \qquad (\forall n \ge N_0).$$
        因左右两端分别以 $1$ 与 $\lim_{n\to\infty} n^{1/n} = 1$（例 25）为极限，由夹逼定理（定理 13）即得 $\lim_{n\to\infty} a^{1/n} = 1$。</li>
        <li><strong>情形 3（$0 < a < 1$）：</strong> 令 $b := \frac{1}{a} > 1$。由情形 2 知 $\lim_{n\to\infty} b^{1/n} = 1 \neq 0$，且 $b^{1/n} > 0\ (\forall n \in \mathbb{N})$。写出 $a^{1/n} = \frac{1}{b^{1/n}}$，由商法则（定理 12(c)）得
        $$\lim_{n\to\infty} a^{1/n} = \frac{1}{\lim_{n\to\infty} b^{1/n}} = \frac{1}{1} = 1. \quad \square$$</li>
      </ol>`,
      keyPointEn: String.raw`Why did linear Bernoulli fail for $n^{1/n}$ in Example 25, yet works cleanly for fixed $a > 1$? Writing $a^{1/n} = 1 + h_n$ ($h_n > 0$) gives $a = (1 + h_n)^n \ge 1 + n h_n \implies 0 < h_n \le \frac{a - 1}{n} \to 0$! Because the numerator $a - 1$ is constant (unlike $n - 1$ in Example 25), the linear term alone suffices here — giving a second independent proof.`,
      keyPointZh: String.raw`对比思考：为何例 25 证 $n^{1/n} \to 1$ 时伯努利一次项失效，而对固定常数 $a > 1$ 却可直接用伯努利不等式？设 $a^{1/n} = 1 + h_n$（$h_n > 0$），则 $a = (1 + h_n)^n \ge 1 + n h_n \implies 0 < h_n \le \frac{a - 1}{n} \to 0$——因为分子 $a - 1$ 不随 $n$ 增长！这提供了另一种不依赖例 25 的独立证法。`
    },
    {
      id: "sas-ch2-ex3",
      sourceEn: "Lecture Notes Example 26(i), (ii), (iv) (Skipped Proofs, p. 20)",
      sourceZh: "讲义例 26(i)、(ii)、(iv) 省略证明补全（讲义第 20 页）",
      questionEn: String.raw`<p>Provide complete, rigorous proofs for the three parts of Example 26 skipped on Notes p. 20:</p>
      <ol>
        <li><strong>(i)</strong> If $s > 0$, then $\lim_{n\to\infty} \dfrac{1}{n^s} = 0$.</li>
        <li><strong>(ii)</strong> If $|\lambda| < 1$, then $\lim_{n\to\infty} \lambda^n = 0$.</li>
        <li><strong>(iv)</strong> Assuming Example 26(iii) and (v), show that for every $s \in \mathbb{R}$, $\lim_{n\to\infty} \dfrac{n^s}{n!} = 0$.</li>
      </ol>`,
      questionZh: String.raw`<p>补全讲义第 20 页例 26 中略去的三项严格证明：</p>
      <ol>
        <li><strong>(i)</strong> 若 $s > 0$，则 $\lim_{n\to\infty} \dfrac{1}{n^s} = 0$。</li>
        <li><strong>(ii)</strong> 若 $|\lambda| < 1$，则 $\lim_{n\to\infty} \lambda^n = 0$。</li>
        <li><strong>(iv)</strong> 在已知例 26(iii) 与 (v) 的前提下，证明对任意 $s \in \mathbb{R}$ 均有 $\lim_{n\to\infty} \dfrac{n^s}{n!} = 0$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Solve $n^{-s} < \varepsilon$ directly for (i); convert $|\lambda| < 1$ into $(1 + h)^{-n}$ and apply the Bernoulli bound $(1 + h)^n \ge 1 + nh$ for (ii); factor $\frac{n^s}{n!} = \frac{n^s}{2^n}\cdot\frac{2^n}{n!}$ for (iv).</p>
      <ol>
        <li><strong>Proof of (i) ($s > 0 \implies \frac{1}{n^s} \to 0$):</strong>
          <p>Let $\varepsilon > 0$ be fixed. Since $s > 0$, $\varepsilon^{-1/s} > 0$, so define $N := \left[\varepsilon^{-1/s}\right] + 1 \in \mathbb{N}$. For every $n \ge N$, we have $n \ge N > \varepsilon^{-1/s}$. Because $t \mapsto t^s$ is strictly increasing on $(0, \infty)$ for $s > 0$, raising both sides to the $s$th power gives $n^s > \varepsilon^{-1}$, hence</p>
          $$\left|\frac{1}{n^s} - 0\right| = \frac{1}{n^s} < \varepsilon \qquad (\forall n \ge N).$$
          <p>By Definition 13, $\lim_{n\to\infty}\frac{1}{n^s} = 0$.</p>
        </li>
        <li><strong>Proof of (ii) ($|\lambda| < 1 \implies \lambda^n \to 0$):</strong>
          <ul>
            <li><em>Subcase $\lambda = 0$:</em> $\lambda^n = 0$ for all $n \in \mathbb{N}$, which converges to $0$ (take $N = 1$).</li>
            <li><em>Subcase $0 < |\lambda| < 1$:</em> Define $h := \frac{1}{|\lambda|} - 1 > 0$, so $|\lambda| = \frac{1}{1 + h}$. By the Binomial Theorem (dropping all terms beyond $k = 1$), $(1 + h)^n \ge 1 + nh > nh$ for all $n \in \mathbb{N}$, so
            $$0 \le |\lambda^n| = \frac{1}{(1 + h)^n} < \frac{1}{nh}.$$
            Given any $\varepsilon > 0$, choose $N := \left[\frac{1}{h\varepsilon}\right] + 1 \in \mathbb{N}$. For all $n \ge N$, $n > \frac{1}{h\varepsilon}$, hence $|\lambda^n - 0| < \frac{1}{nh} < \varepsilon$. <em>(Alternative via $\ln$: for $\varepsilon \in (0, 1)$, $|\lambda|^n < \varepsilon \iff n \ln|\lambda| < \ln\varepsilon \iff n > \frac{\ln\varepsilon}{\ln|\lambda|}$ since $\ln|\lambda| < 0$; taking $N = \max\left\{1, \left[\frac{\ln\varepsilon}{\ln|\lambda|}\right] + 1\right\}$ also works.)</em></li>
          </ul>
        </li>
        <li><strong>Proof of (iv) ($s \in \mathbb{R} \implies \frac{n^s}{n!} \to 0$):</strong>
          <p>Rewrite the term by introducing any base $\lambda > 1$ — for concreteness, $\lambda = 2$:</p>
          $$\frac{n^s}{n!} = \frac{n^s}{2^n} \cdot \frac{2^n}{n!} \qquad (\forall n \in \mathbb{N}).$$
          <p>By Example 26(iii) (with $\lambda = 2 > 1$), $\lim_{n\to\infty}\frac{n^s}{2^n} = 0$; by Example 26(v) (with $\lambda = 2$), $\lim_{n\to\infty}\frac{2^n}{n!} = 0$. Applying the Product Rule (Theorem 12(b)) gives</p>
          $$\lim_{n\to\infty}\frac{n^s}{n!} = 0 \cdot 0 = 0. \quad \square$$
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> (i) 直接按定义解出 $n > \varepsilon^{-1/s}$；(ii) 将 $0 < |\lambda| < 1$ 改写为 $\frac{1}{1 + h}$ 并用二项式一次项（伯努利不等式）压出 $\frac{1}{nh}$ 上界；(iv) 插入指数桥梁 $2^n$ 拆为两项乘积后调用定理 12(b)。</p>
      <ol>
        <li><strong>(i) 证明（$s > 0 \implies \frac{1}{n^s} \to 0$）：</strong>
          <p>任给 $\varepsilon > 0$。因 $s > 0$，有 $\varepsilon^{-1/s} > 0$，令 $N := \left[\varepsilon^{-1/s}\right] + 1 \in \mathbb{N}$。对一切 $n \ge N$，有 $n > \varepsilon^{-1/s}$；由于 $s > 0$ 时幂函数 $t \mapsto t^s$ 在 $(0, \infty)$ 上严格递增，两边取 $s$ 次方得 $n^s > \varepsilon^{-1}$，故</p>
          $$\left|\frac{1}{n^s} - 0\right| = \frac{1}{n^s} < \varepsilon \qquad (\forall n \ge N).$$
          <p>按定义 13 即证 $\lim_{n\to\infty}\frac{1}{n^s} = 0$。</p>
        </li>
        <li><strong>(ii) 证明（$|\lambda| < 1 \implies \lambda^n \to 0$）：</strong>
          <ul>
            <li><em>若 $\lambda = 0$：</em> 恒有 $\lambda^n = 0 \to 0$（取 $N = 1$）。</li>
            <li><em>若 $0 < |\lambda| < 1$：</em> 令 $h := \frac{1}{|\lambda|} - 1 > 0$，则 $|\lambda| = \frac{1}{1 + h}$。由二项式展开仅留前两项得 $(1 + h)^n \ge 1 + nh > nh$，于是
            $$0 \le |\lambda^n| = \frac{1}{(1 + h)^n} < \frac{1}{nh}.$$
            任给 $\varepsilon > 0$，取 $N := \left[\frac{1}{h\varepsilon}\right] + 1 \in \mathbb{N}$，则当 $n \ge N$ 时 $n > \frac{1}{h\varepsilon}$，故 $|\lambda^n - 0| < \frac{1}{nh} < \varepsilon$。<em>（若改用对数求解，需特别留意 $\ln|\lambda| < 0$，不等式两边同除以 $\ln|\lambda|$ 必须反向，且当 $\varepsilon \ge 1$ 时要保证 $N \ge 1$。）</em></li>
          </ul>
        </li>
        <li><strong>(iv) 证明（$s \in \mathbb{R} \implies \frac{n^s}{n!} \to 0$）：</strong>
          <p>插入任意底数 $\lambda > 1$（例如 $\lambda = 2$）将通项拆成乘积：</p>
          $$\frac{n^s}{n!} = \frac{n^s}{2^n} \cdot \frac{2^n}{n!} \qquad (\forall n \in \mathbb{N}).$$
          <p>由例 26(iii)（$\lambda = 2 > 1$）知 $\frac{n^s}{2^n} \to 0$，由例 26(v)（$\lambda = 2$）知 $\frac{2^n}{n!} \to 0$，再由乘法法则（定理 12(b)）立得</p>
          $$\lim_{n\to\infty}\frac{n^s}{n!} = 0 \cdot 0 = 0. \quad \square$$
        </li>
      </ol>`,
      keyPointEn: String.raw`In (ii), the Bernoulli method ($|\lambda| = \frac{1}{1+h}$) is cleaner than taking logarithms because it avoids sign flips from $\ln|\lambda| < 0$ and handles every $\varepsilon > 0$ (even $\varepsilon \ge 1$) in one line. Also note that in (iv), when $s \le 0$ you don't even need (iii): $0 < \frac{n^s}{n!} \le \frac{1}{n!} \le \frac{1}{n} \to 0$ directly.`,
      keyPointZh: String.raw`在证明 (ii) 时，采用 $|\lambda| = \frac{1}{1+h}$ 配合伯努利放缩比取对数更稳妥——既不会因忘记 $\ln|\lambda| < 0$ 变号而出错，又无需对 $\varepsilon \ge 1$ 分类。另注：(iv) 在 $s \le 0$ 时甚至不必调用 (iii)，直接用 $0 < \frac{n^s}{n!} \le \frac{1}{n} \to 0$ 即可夹逼。`
    },
    {
      id: "sas-ch2-ex4",
      sourceEn: "Exam-Linked ε–N Exercise (2024–25 Q1(b) Style)",
      sourceZh: "真题直通 ε–N 训练（2024–25 Q1(b) 题型：绝对值收敛与反三角不等式）",
      questionEn: String.raw`<ol>
        <li>Prove the <strong>reverse triangle inequality</strong>: for all real numbers $x, y \in \mathbb{R}$,
        $$\big||x| - |y|\big| \le |x - y|.$$</li>
        <li>Using Definition 13 and Part 1, prove that if $\{a_n\}$ converges to $a \in \mathbb{R}$, then $\{|a_n|\}$ converges to $|a|$.</li>
        <li>Does the converse hold? That is, if $\{|a_n|\}$ converges, must $\{a_n\}$ converge? Give a counterexample, and identify the unique limit value for which the converse <em>does</em> hold.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>证明<strong>反三角不等式（reverse triangle inequality）</strong>：对任意实数 $x, y \in \mathbb{R}$，均有
        $$\big||x| - |y|\big| \le |x - y|.$$</li>
        <li>直接根据定义 13 与第 1 问结论证明：若数列 $\{a_n\}$ 收敛于 $a \in \mathbb{R}$，则 $\{|a_n|\}$ 收敛于 $|a|$。</li>
        <li>逆命题成立吗？即若 $\{|a_n|\}$ 收敛，是否必有 $\{a_n\}$ 收敛？请给出反例，并指出逆命题成立的唯一特殊极限值。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Derive the reverse triangle inequality by applying the ordinary triangle inequality symmetrically to $x = (x - y) + y$ and $y = (y - x) + x$; then the exact same $N$ that controls $|a_n - a| < \varepsilon$ automatically controls $\big||a_n| - |a|\big| < \varepsilon$.</p>
      <ol>
        <li><strong>Proof of the reverse triangle inequality:</strong> For any $x, y \in \mathbb{R}$, the triangle inequality gives
        $$|x| = |(x - y) + y| \le |x - y| + |y| \implies |x| - |y| \le |x - y|.$$
        Swapping the roles of $x$ and $y$ gives $|y| - |x| \le |y - x| = |x - y|$, i.e. $-(|x| - |y|) \le |x - y|$. Combining both inequalities yields
        $$\big||x| - |y|\big| = \max\{|x| - |y|,\ -(|x| - |y|)\} \le |x - y|.$$</li>
        <li><strong>Proof that $|a_n| \to |a|$ from Definition 13:</strong> Let $\varepsilon > 0$ be fixed. Since $a_n \to a$, Definition 13 supplies $N \in \mathbb{N}$ such that $|a_n - a| < \varepsilon$ for all $n \ge N$. By Part 1 (with $x = a_n,\ y = a$), for every $n \ge N$:
        $$\big||a_n| - |a|\big| \le |a_n - a| < \varepsilon.$$
        Hence $\lim_{n\to\infty} |a_n| = |a|$ by Definition 13.</li>
        <li><strong>Converse check &amp; the special case $0$:</strong>
          <ul>
            <li><em>General converse is FALSE:</em> Take $a_n = (-1)^n$. Then $|a_n| = 1 \to 1$ converges, yet $\{(-1)^n\}$ diverges (Example 18).</li>
            <li><em>Special case where the converse DOES hold ($|a_n| \to 0$):</em> Since $|a_n - 0| = |a_n| = \big||a_n| - 0\big|$, we have the exact equivalence $\lim_{n\to\infty} a_n = 0 \iff \lim_{n\to\infty} |a_n| = 0$. (For any target $L > 0$, $a_n = (-1)^n L$ has $|a_n| = L \to L$ yet diverges.) $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 分别对 $x = (x - y) + y$ 与 $y = (y - x) + x$ 使用三角不等式即得反三角不等式；由此同一个 $N$ 即可直接把 $|a_n - a| < \varepsilon$ 传递到 $\big||a_n| - |a|\big| < \varepsilon$。</p>
      <ol>
        <li><strong>证明反三角不等式：</strong> 对任意 $x, y \in \mathbb{R}$，由三角不等式得
        $$|x| = |(x - y) + y| \le |x - y| + |y| \implies |x| - |y| \le |x - y|.$$
        互换 $x$ 与 $y$ 同理得 $|y| - |x| \le |y - x| = |x - y|$，即 $-(|x| - |y|) \le |x - y|$。两式合并即得
        $$\big||x| - |y|\big| \le |x - y|.$$</li>
        <li><strong>按定义 13 证明 $|a_n| \to |a|$：</strong> 任给 $\varepsilon > 0$。由 $a_n \to a$ 与定义 13，存在 $N \in \mathbb{N}$ 使得对一切 $n \ge N$ 有 $|a_n - a| < \varepsilon$。由第 1 问（取 $x = a_n,\ y = a$），对一切 $n \ge N$ 均有
        $$\big||a_n| - |a|\big| \le |a_n - a| < \varepsilon.$$
        按定义 13 即得 $\lim_{n\to\infty} |a_n| = |a|$。</li>
        <li><strong>逆命题辨析与唯一特例：</strong>
          <ul>
            <li><em>一般情形逆命题不成立：</em> 取 $a_n = (-1)^n$，则 $|a_n| \equiv 1 \to 1$ 收敛，但 $\{(-1)^n\}$ 发散（例 18）。</li>
            <li><em>唯一成立的特例是极限为 $0$：</em> 因 $|a_n - 0| = |a_n| = \big||a_n| - 0\big|$，故 $a_n \to 0 \iff |a_n| \to 0$（而对任意 $L > 0$，$a_n = (-1)^n L$ 均满足 $|a_n| \to L$ 却发散）。 $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`In 2024–25 Q1(b), the hint specifically asked candidates to prove $\big||x| - |y|\big| \le |x - y|$ first. Never skip the second symmetric inequality ($|y| - |x| \le |x - y|$) — showing only $|x| - |y| \le |x - y|$ does not bound the outer absolute value!`,
      keyPointZh: String.raw`2024–25 Q1(b) 明确提示先证反三角不等式。书写时务必把正反两方向 $|x| - |y| \le |x - y|$ 与 $|y| - |x| \le |x - y|$ 都写全，仅写一个方向无法加上外层绝对值。`
    },
    {
      id: "sas-ch2-ex5",
      sourceEn: "Exam-Linked ε–N Exercise (2023–24 Q2(b) Method — Without Continuity of e^x)",
      sourceZh: "真题直通 ε–N 训练（2023–24 Q2(b) 题型：禁用 e^x 连续性证明 e^(a_n) → e^a）",
      questionEn: String.raw`<p><strong>Without assuming the continuity of the function $e^x$ on $(-\infty, \infty)$</strong>, prove that if a sequence $\{a_n\}$ of real numbers converges to $a \in \mathbb{R}$, then $\{e^{a_n}\}$ converges to $e^a$ as $n \to \infty$.</p>`,
      questionZh: String.raw`<p><strong>在不假设函数 $e^x$ 于 $(-\infty, \infty)$ 上连续的前提下</strong>，证明：若实数列 $\{a_n\}$ 收敛于实数 $a \in \mathbb{R}$，则数列 $\{e^{a_n}\}$ 收敛于 $e^a$。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea (Matching 2023–24 Q2(b) Official Examiner Feedback):</strong> Follow a two-stage reduction: (1) prove the zero-limit case $x_n \to 0 \implies e^{x_n} \to 1$ directly using monotonicity of $e^x$ and $\lim_{k\to\infty} e^{\pm 1/k} = 1$ (from <code>sas-ch2-ex2</code>); (2) factor $e^{a_n} = e^a \cdot e^{a_n - a}$ and finish with Theorem 12(b).</p>
      <ol>
        <li><strong>Stage 1 — Prove $x_n \to 0 \implies e^{x_n} \to 1$ (Pure Chapter 2 Proof):</strong>
          <ul>
            <li>Let $\{x_n\}$ converge to $0$, and fix any $\varepsilon > 0$.</li>
            <li>Since $e > 1$, Lecture Exercise <code>sas-ch2-ex2</code> gives $\lim_{k\to\infty} e^{1/k} = 1$, and Theorem 12(c) gives $\lim_{k\to\infty} e^{-1/k} = \frac{1}{1} = 1$. Hence there exist $K_1, K_2 \in \mathbb{N}$ such that $|e^{1/k} - 1| < \varepsilon$ for $k \ge K_1$ and $|e^{-1/k} - 1| < \varepsilon$ for $k \ge K_2$. Fix one integer $k := \max\{K_1, K_2\} \in \mathbb{N}$; then
            $$1 - \varepsilon < e^{-1/k} < 1 < e^{1/k} < 1 + \varepsilon.$$</li>
            <li>Because $x_n \to 0$ and $\frac{1}{k} > 0$, Definition 13 yields $N \in \mathbb{N}$ such that $|x_n - 0| < \frac{1}{k}$, i.e. $-\frac{1}{k} < x_n < \frac{1}{k}$, for all $n \ge N$.</li>
            <li>Since $x \mapsto e^x$ is strictly increasing on $\mathbb{R}$, for every $n \ge N$ we obtain
            $$1 - \varepsilon < e^{-1/k} < e^{x_n} < e^{1/k} < 1 + \varepsilon \implies |e^{x_n} - 1| < \varepsilon.$$
            Thus $\lim_{n\to\infty} e^{x_n} = 1$.</li>
          </ul>
        </li>
        <li><strong>Stage 2 — Pass to the general limit $a_n \to a$:</strong>
          <p>Set $x_n := a_n - a$. By Theorem 12(b), $\lim_{n\to\infty} x_n = a - a = 0$, so Stage 1 yields $\lim_{n\to\infty} e^{x_n} = 1$. Using the exponent law $e^{a_n} = e^a \cdot e^{a_n - a} = e^a e^{x_n}$ and Theorem 12(b) (scalar multiple $C = e^a$),</p>
          $$\lim_{n\to\infty} e^{a_n} = e^a \lim_{n\to\infty} e^{x_n} = e^a \cdot 1 = e^a. \quad \square$$
        </li>
        <li><strong>Compact Alternative for Stage 1 (Using $e^t \ge 1 + t$ &amp; Squeeze Theorem — Non-Circularity Caveat):</strong> If the elementary inequality $e^t \ge 1 + t$ ($\forall t \in \mathbb{R}$) is already permitted without calculus (e.g. derived from $(1 + \frac{1}{n})^n < e < (1 + \frac{1}{n})^{n+1}$, monotonicity, and denseness of $\mathbb{Q}$ — <em>never</em> via $(e^t)' = e^t$ or Taylor series, which would presuppose continuity of $e^x$!), then applying it to $t = -x$ for $x < 1$ gives $e^{-x} \ge 1 - x > 0 \implies e^x \le \frac{1}{1 - x}$. Since $x_n \to 0$, there exists $N_0 \in \mathbb{N}$ such that $|x_n| < \frac{1}{2}$ for all $n \ge N_0$, whence
        $$1 + x_n \le e^{x_n} \le \frac{1}{1 - x_n} \qquad (\forall n \ge N_0).$$
        Since $1 + x_n \to 1$ and $\frac{1}{1 - x_n} \to 1$ (Theorem 12(a),(c)), the Squeeze Theorem forces $e^{x_n} \to 1$. <em>On the exam, Stage 1's primary proof above (using only monotonicity and $e^{\pm 1/k} \to 1$) is the safest choice because it avoids any risk of circularly invoking calculus on $e^x$.</em></li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（严格契合 2023–24 Q2(b) 官方考官反馈）：</strong> 分两步推进：（1）先证零极限特例 $x_n \to 0 \implies e^{x_n} \to 1$（纯第 2 章证法：用 $e^x$ 严格单调递增与 <code>sas-ch2-ex2</code> 的 $e^{\pm 1/k} \to 1$）；（2）利用指数律 $e^{a_n} = e^a e^{a_n - a}$ 归约到第一步并由定理 12(b) 收尾。</p>
      <ol>
        <li><strong>第一步 —— 证明 $x_n \to 0 \implies e^{x_n} \to 1$（纯第 2 章自洽证法）：</strong>
          <ul>
            <li>设 $x_n \to 0$，任给 $\varepsilon > 0$。</li>
            <li>因 $e > 1$，由讲义习题 <code>sas-ch2-ex2</code> 知 $\lim_{k\to\infty} e^{1/k} = 1$，再由商法则（定理 12(c)）知 $\lim_{k\to\infty} e^{-1/k} = 1$。因此存在 $K_1, K_2 \in \mathbb{N}$，使 $k \ge K_1$ 时 $|e^{1/k} - 1| < \varepsilon$、$k \ge K_2$ 时 $|e^{-1/k} - 1| < \varepsilon$。固定一个正整数 $k := \max\{K_1, K_2\}$，便有
            $$1 - \varepsilon < e^{-1/k} < 1 < e^{1/k} < 1 + \varepsilon.$$</li>
            <li>因 $x_n \to 0$ 且 $\frac{1}{k} > 0$，由定义 13 存在 $N \in \mathbb{N}$，使得对一切 $n \ge N$ 有 $-\frac{1}{k} < x_n < \frac{1}{k}$。</li>
            <li>由于指数函数 $x \mapsto e^x$ 在 $\mathbb{R}$ 上严格递增，对一切 $n \ge N$ 均有
            $$1 - \varepsilon < e^{-1/k} < e^{x_n} < e^{1/k} < 1 + \varepsilon \implies |e^{x_n} - 1| < \varepsilon.$$
            从而 $\lim_{n\to\infty} e^{x_n} = 1$。</li>
          </ul>
        </li>
        <li><strong>第二步 —— 推广至一般极限 $a_n \to a$：</strong>
          <p>令 $x_n := a_n - a$。由定理 12(b) 知 $x_n \to 0$，故第一步给出 $e^{x_n} \to 1$。由指数律 $e^{a_n} = e^a \cdot e^{a_n - a} = e^a e^{x_n}$ 及定理 12(b)（常数倍 $C = e^a$）：</p>
          $$\lim_{n\to\infty} e^{a_n} = e^a \lim_{n\to\infty} e^{x_n} = e^a \cdot 1 = e^a. \quad \square$$
        </li>
        <li><strong>第一步的紧致替代法（利用 $e^t \ge 1 + t$ 与夹逼定理 —— 防循环论证警示）：</strong> 若事先获准不经微积分直接使用初等不等式 $e^t \ge 1 + t\ (\forall t \in \mathbb{R})$（例如由 $(1 + \frac{1}{n})^n < e < (1 + \frac{1}{n})^{n+1}$、单调性与 $\mathbb{Q}$ 的稠密性推出——<em>严禁</em>用求导 $(e^t)' = e^t$ 或泰勒级数来证，否则会隐含循环使用 $e^x$ 的连续性！），则令 $t = -x$（$x < 1$）得 $e^{-x} \ge 1 - x > 0 \implies e^x \le \frac{1}{1 - x}$。由 $x_n \to 0$ 知存在 $N_0$ 使 $n \ge N_0$ 时 $|x_n| < \frac{1}{2}$，从而
        $$1 + x_n \le e^{x_n} \le \frac{1}{1 - x_n} \qquad (\forall n \ge N_0).$$
        两端均收敛于 $1$，由夹逼定理得 $e^{x_n} \to 1$。<em>考场作答时，仍推荐优先使用上文第一种主证法（仅依赖单调性与 $e^{\pm 1/k} \to 1$），可彻底规避任何循环论证风险。</em></li>
      </ol>`,
      keyPointEn: String.raw`2023–24 Q2(b) was reported as "not well done" in the official examiner feedback because candidates either illegitimately cited continuity of $e^x$ or did not know how to reduce $a_n \to a$ to $x_n \to 0$. Notice how Method 1 uses ONLY monotonicity of $e^x$ and $a^{1/k} \to 1$ (proved in <code>sas-ch2-ex2</code>) — zero calculus required!`,
      keyPointZh: String.raw`2023–24 Q2(b) 考官反馈指出本题整体得分偏低：主要失分点在于违规引用 $e^x$ 连续性或想不到先化归为 $x_n \to 0 \implies e^{x_n} \to 1$。请体会第一种证法的精妙之处——它完全不借助微积分导数或级数，仅用 $e^x$ 的单调性与 <code>sas-ch2-ex2</code> 的 $a^{1/k} \to 1$ 即自洽证毕！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Verbatim Definition 13 & Direct ε–N Proofs (Q1(a) & Q1(b) Every Year)",
      titleZh: "题型一：定义 13 逐字默写与直接 ε–N 证明（连续三年稳居 Q1(a)/(b)）",
      freq: "★★★★★",
      descEn: String.raw`<strong>Past Paper Frequency:</strong> Definition 13 appeared as Q1(a) in <strong>all three years</strong> (2023–24 [2 marks], 2024–25 [2 marks], 2025–26 [3 marks]), followed immediately by a direct $\varepsilon$–$N$ proof in 2023–24 Q1(b) ($\frac{\cos n}{n^2} \to 0$) and 2024–25 Q1(b) ($|a_n| \to |a|$).<br><strong>Scoring Checklist:</strong> State $l \in \mathbb{R}$ is finite; put $\forall \varepsilon > 0$ strictly <em>before</em> $\exists N \in \mathbb{N}$ (never $\exists N\,\forall \varepsilon$!); verify $|a_n - l| < \varepsilon$ for all $n \ge N$; and in proofs, bound $|a_n - l|$ above cleanly before defining $N = [\text{threshold}] + 1 \in \mathbb{N}$.`,
      descZh: String.raw`<strong>真题频次：</strong> 定义 13 在 2023–24、2024–25、2025–26 连续三年坐镇 Q1(a)（2–3 分），紧随其后常配一道直接按定义证明题（2023–24 Q1(b) $\frac{\cos n}{n^2}\to 0$、2024–25 Q1(b) $|a_n|\to|a|$）。<br><strong>满分核查：</strong> 写明 $l \in \mathbb{R}$ 有限、量词顺序严格为 $\forall \varepsilon > 0\,\exists N \in \mathbb{N}$（严禁颠倒）、适用范围为 $n \ge N$；直接证明时先适当放大 $|a_n - l|$ 再用下取整 $[x] + 1$ 给出明确的自然数 $N$。`
    },
    {
      titleEn: "Pattern 2: Rational Limits, Algebra of Limits & the a = 0 Quotient Trap",
      titleZh: "题型二：有理分式极限计算、四则法则规范引用与 a = 0 商法则陷阱",
      freq: "★★★★★",
      descEn: String.raw`<strong>Past Paper Frequency:</strong> 2023–24 Q1(c)(i) ($\frac{1-2n^2}{3n^2+1}$), 2023–24 Q2(a) ($a_{n+1}/a_n \to 1$ fallacy [5 marks]), 2024–25 Q1(c) ($\frac{1000n}{n^2+1}$ [3 marks]), 2025–26 Q1(b) ($\frac{n+3}{n^2+5n+6}$ [3 marks]).<br><strong>Scoring Checklist:</strong> Divide numerator and denominator by the highest power of $n$ so every piece converges individually; explicitly cite <em>Algebra of Limits (Theorem 12)</em> (2024–25 Q1 feedback confirms naming theorems raises scores); and whenever a quotient involves an abstract limit $a \in [0, \infty)$, always test the boundary case $a = 0$!`,
      descZh: String.raw`<strong>真题频次：</strong> 2023–24 Q1(c)(i) 与 Q2(a)（5 分）、2024–25 Q1(c)（3 分）、2025–26 Q1(b)（3 分）。<br><strong>满分核查：</strong> 分子分母同除以分母最高次幂使各小块分别收敛，并在卷面上明确注明“由极限四则运算法则（定理 12）”（2024–25 Q1 考官明确肯定点名定理更易拿满）；遇到含参商式极限时，务必第一时间检查分母极限能否为 $0$！`
    },
    {
      titleEn: "Pattern 3: Squeeze / Sandwich Theorem for Trig, Roots & Factorial Ratios",
      titleZh: "题型三：夹逼定理攻克三角振荡、n 次方根与阶乘/指数竞争",
      freq: "★★★★★",
      descEn: String.raw`<strong>Past Paper Frequency:</strong> 2024–25 Q1(d) ($\frac{\sin n}{2^n} \to 0$ [3 marks]), 2024–25 Q2(d) (needing $n^{1/n} \to 1$ for the null test), 2024–25 Q2(e) ($\frac{1000^n}{n!}$ anti-hand-waving warning), plus Notes Examples 22–26.<br><strong>Scoring Checklist:</strong> For bounded oscillators ($\sin, \cos, (-1)^n$), write the explicit two-sided sandwich $-y_n \le z_n \le y_n$ and name the Sandwich Theorem; keep $n^{1/n} \to 1$ and $a^{1/n} \to 1$ at your fingertips; and NEVER write loose slogans like "$n! \gg 1000^n$" — prove an explicit inequality or apply a formal test.`,
      descZh: String.raw`<strong>真题频次：</strong> 2024–25 Q1(d)（$\frac{\sin n}{2^n}\to 0$，3 分）、2024–25 Q2(d)（需调用 $n^{1/n}\to 1$）、2024–25 Q2(e)（反口头增长警示）及讲义例 22–26。<br><strong>满分核查：</strong> 遇到 $\sin/\cos/(-1)^n$ 立即写出显式双侧不等式 $-y_n \le z_n \le y_n$ 并点名夹逼定理；熟记 $n^{1/n}\to 1$ 与 $a^{1/n}\to 1$；绝不以“$n! \gg 1000^n$”搪塞，必须给出尾部放缩或正规判别法。`
    },
    {
      titleEn: "Pattern 4: Divergence to ∞ Proofs Directly from Definition 14",
      titleZh: "题型四：严格基于定义 14 的发散至 +∞ 组合证明",
      freq: "★★★★☆",
      descEn: String.raw`<strong>Past Paper Frequency:</strong> 2023–24 Q1(e) ($a_n > 0,\ a_n \to \infty,\ b_n/a_n \to c > 0 \implies b_n \to \infty$ [4 marks]), 2024–25 Q1(h) ($a_n \to \infty,\ b_n$ convergent $\implies a_n + b_n \to \infty$ [3 marks]).<br><strong>Scoring Checklist:</strong> Never invoke Theorem 12 on $\infty$! Fix an arbitrary $M > 0$. Step 1: get a tail lower bound on the auxiliary sequence ($b_n/a_n > c/2$ or $b_n \ge -K$) valid for $n \ge N_1$. Step 2: apply Definition 14 to $a_n \to \infty$ with the boosted target ($2M/c$ or $M + K$) to get $N_2$. Step 3: set $N = \max\{N_1, N_2\}$ and deduce the target exceeds $M$.`,
      descZh: String.raw`<strong>真题频次：</strong> 2023–24 Q1(e)（比值推发散至 $\infty$，4 分）、2024–25 Q1(h)（发散加收敛仍发散至 $\infty$，3 分）。<br><strong>满分核查：</strong> 严禁对 $\infty$ 套用四则运算法则！固定任意 $M > 0$，标准三步走：① 先为辅助数列锁定尾部下界（如 $b_n/a_n > c/2$ 或 $b_n \ge -K$，记阈值 $N_1$）；② 对 $a_n \to \infty$ 申请抬高后的目标门槛（$2M/c$ 或 $M + K$，记阈值 $N_2$）；③ 取 $N = \max\{N_1, N_2\}$ 联立推出目标项严格大于 $M$。`
    }
  ],
  practiceQuestions: [
    {
      id: "sas-ch2-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Adapted Exercise · Def. 13 & 2023–26 Q1(a) Quantifier Order",
      sourceTagZh: "改编例题 · 定义 13 与 2023–26 Q1(a) 量词顺序诊断",
      questionEn: String.raw`<p>Which of the following statements is the exact $\varepsilon$–$N$ definition (Definition 13) of "$\{a_n\}$ converges to $l \in \mathbb{R}$ as $n \to \infty$"?</p>
      <ul>
        <li><strong>(A)</strong> There exists $N \in \mathbb{N}$ such that for every $\varepsilon > 0$ and every $n \ge N$, $|a_n - l| < \varepsilon$.</li>
        <li><strong>(B)</strong> For every $\varepsilon > 0$, there exists $N \in \mathbb{N}$ such that for every $n \ge N$, $|a_n - l| < \varepsilon$.</li>
        <li><strong>(C)</strong> For every $\varepsilon > 0$, there exists $N \in \mathbb{N}$ such that $|a_N - l| < \varepsilon$.</li>
        <li><strong>(D)</strong> For every $n \in \mathbb{N}$, there exists $\varepsilon > 0$ such that $|a_n - l| < \varepsilon$.</li>
      </ul>`,
      questionZh: String.raw`<p>以下哪一项准确表述了“实数列 $\{a_n\}$ 收敛于实数 $l \in \mathbb{R}$”的 $\varepsilon$–$N$ 定义（定义 13）？</p>
      <ul>
        <li><strong>(A)</strong> 存在 $N \in \mathbb{N}$，使得对任意 $\varepsilon > 0$ 及所有 $n \ge N$，均有 $|a_n - l| < \varepsilon$。</li>
        <li><strong>(B)</strong> 对任意 $\varepsilon > 0$，存在 $N \in \mathbb{N}$，使得对所有 $n \ge N$，均有 $|a_n - l| < \varepsilon$。</li>
        <li><strong>(C)</strong> 对任意 $\varepsilon > 0$，存在 $N \in \mathbb{N}$，使得 $|a_N - l| < \varepsilon$。</li>
        <li><strong>(D)</strong> 对任意 $n \in \mathbb{N}$，存在 $\varepsilon > 0$，使得 $|a_n - l| < \varepsilon$。</li>
      </ul>`,
      hintEn: String.raw`Check three things in order: whether $N$ is allowed to depend on $\varepsilon$, whether the inequality holds for an entire tail $n \ge N$ (not just one term), and whether $\varepsilon$ is universally quantified first.`,
      hintZh: String.raw`依次核对三件事：$N$ 是否允许随 $\varepsilon$ 变化？不等式是对整个尾部 $n \ge N$ 成立还是仅对单个下标成立？$\varepsilon$ 是否置于最外层全称量词？`,
      answerShortEn: String.raw`(B)`,
      answerShortZh: String.raw`(B)`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> In Definition 13, $\varepsilon > 0$ comes first ($\forall \varepsilon > 0$), $N \in \mathbb{N}$ depends on $\varepsilon$ ($\exists N \in \mathbb{N}$), and $|a_n - l| < \varepsilon$ must hold for the entire tail $n \ge N$.</p>
      <ol>
        <li><strong>Why (B) is correct:</strong> It matches Definition 13 (Notes p. 15) word for word.</li>
        <li><strong>Why (A) fails (2023–24 Q1(a) examiner warning):</strong> Fixing $N$ before $\varepsilon$ forces $|a_n - l| < \varepsilon$ for <em>every</em> $\varepsilon > 0$ at each $n \ge N$, so $a_n = l$ identically for all $n \ge N$ (eventually constant); even $a_n = \frac{1}{n}$ fails (A) for $l = 0$.</li>
        <li><strong>Why (C) fails:</strong> Checking only a single term $a_N$ ignores the rest of the tail. For example, $a_{2k} = \frac{1}{k}$ and $a_{2k-1} = 10$ satisfies (C) for $l = 0$ yet diverges!</li>
        <li><strong>Why (D) fails:</strong> Choosing $\varepsilon$ after $n$ makes the condition vacuous — <em>every</em> sequence (even $a_n = n$) satisfies (D) by taking $\varepsilon = |a_n - l| + 1$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever you write Definition 13 on an exam, verify the exact chain of quantifiers $\forall \varepsilon > 0 \to \exists N \in \mathbb{N} \to \forall n \ge N,\ |a_n - l| < \varepsilon$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 定义 13 要求 $\varepsilon > 0$ 先行给出（$\forall \varepsilon > 0$），$N \in \mathbb{N}$ 随后依赖 $\varepsilon$ 选出（$\exists N \in \mathbb{N}$），且误差界对整个尾部 $n \ge N$ 一致成立。</p>
      <ol>
        <li><strong>(B) 正确：</strong> 与讲义第 15 页定义 13 逐字吻合。</li>
        <li><strong>(A) 错误（2023–24 Q1(a) 考官点名误区）：</strong> 先固定 $N$ 再任取 $\varepsilon > 0$，会迫使所有 $n \ge N$ 满足 $a_n = l$（最终常值数列），连 $a_n = \frac{1}{n}$ 都无法满足。</li>
        <li><strong>(C) 错误：</strong> 只要求单个下标 $N$ 处接近 $l$，不约束后续各项；例如偶数项 $a_{2k} = \frac{1}{k}$、奇数项 $a_{2k-1} = 10$ 满足 (C) 却明显发散。</li>
        <li><strong>(D) 错误：</strong> 对每个 $n$ 临时取 $\varepsilon = |a_n - l| + 1$，任何发散数列（如 $a_n = n$）都平凡满足 (D)。</li>
      </ol>
      <p><strong>方法总结：</strong> 默写定义 13 时务必默念“先 $\forall \varepsilon > 0$，再 $\exists N \in \mathbb{N}$，后 $\forall n \ge N$”，并可顺手用 $a_n = 1/n$ 与 $a_n = (-1)^n$ 检验自己写下的句子。</p>`
    },
    {
      id: "sas-ch2-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted Exercise · Thm. 12 & Ex. 21 Rational Limits (cf. 2023–26 Q1)",
      sourceTagZh: "改编例题 · 定理 12 与例 21 有理分式极限计算（对照 2023–26 Q1）",
      questionEn: String.raw`<p>Compute the following limits, justifying every step using the Algebra of Limits (Theorem 12) and standard null sequences:</p>
      <p>(a) $\displaystyle\lim_{n\to\infty} \frac{4n^2 - 7n + 5}{2n^2 + 3n - 1}$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty} \frac{5n + 12}{3n^2 + 2n + 1}$ &emsp;&emsp; (c) $\displaystyle\lim_{n\to\infty} \frac{(2n + 1)(3n - 4)}{5n^2 + n}$</p>`,
      questionZh: String.raw`<p>利用极限四则运算法则（定理 12）与常见无穷小数列计算下列极限，并写出规范推导步骤：</p>
      <p>(a) $\displaystyle\lim_{n\to\infty} \frac{4n^2 - 7n + 5}{2n^2 + 3n - 1}$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty} \frac{5n + 12}{3n^2 + 2n + 1}$ &emsp;&emsp; (c) $\displaystyle\lim_{n\to\infty} \frac{(2n + 1)(3n - 4)}{5n^2 + n}$</p>`,
      hintEn: String.raw`Divide numerator and denominator of each fraction by the highest power of $n$ appearing in the denominator ($n^2$ in all three parts), verify that the new denominator limit is nonzero, then apply Theorem 12.`,
      hintZh: String.raw`将每个分式的分子分母同除以分母中 $n$ 的最高次幂（三题均为 $n^2$），确认化简后分母的极限非零，再调用定理 12。`,
      answerShortEn: String.raw`(a) $2$; (b) $0$; (c) $\frac{6}{5}$.`,
      answerShortZh: String.raw`(a) $2$；(b) $0$；(c) $\frac{6}{5}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Divide numerator and denominator by the dominant power $n^2$ so every term becomes a constant or a null sequence $c/n^k \to 0$, then invoke Theorem 12 (checking nonzero denominator limits).</p>
      <ol>
        <li><strong>Part (a):</strong> Note $2n^2 + 3n - 1 \ge 4 > 0$ for all $n \in \mathbb{N}$. Dividing top and bottom by $n^2$ gives
        $$\frac{4n^2 - 7n + 5}{2n^2 + 3n - 1} = \frac{4 - \frac{7}{n} + \frac{5}{n^2}}{2 + \frac{3}{n} - \frac{1}{n^2}}.$$
        Since $\frac{1}{n} \to 0$ and $\frac{1}{n^2} \to 0$, the numerator converges to $4 - 0 + 0 = 4$ and the denominator converges to $2 + 0 - 0 = 2 \neq 0$. By Theorem 12 (Algebra of Limits), the limit is $\frac{4}{2} = 2$.</li>
        <li><strong>Part (b):</strong> Dividing top and bottom by $n^2$ gives
        $$\frac{5n + 12}{3n^2 + 2n + 1} = \frac{\frac{5}{n} + \frac{12}{n^2}}{3 + \frac{2}{n} + \frac{1}{n^2}} \xrightarrow[n\to\infty]{\text{Thm. 12}} \frac{0 + 0}{3 + 0 + 0} = 0$$
        (denominator limit $3 \neq 0$).</li>
        <li><strong>Part (c):</strong> Expanding the numerator gives $(2n + 1)(3n - 4) = 6n^2 - 5n - 4$. Dividing top and bottom by $n^2$ yields
        $$\frac{6n^2 - 5n - 4}{5n^2 + n} = \frac{6 - \frac{5}{n} - \frac{4}{n^2}}{5 + \frac{1}{n}} \xrightarrow[n\to\infty]{\text{Thm. 12}} \frac{6 - 0 - 0}{5 + 0} = \frac{6}{5}$$
        (denominator limit $5 \neq 0$).</li>
      </ol>
      <p><strong>Method Summary:</strong> For any rational function $P(n)/Q(n)$, divide top and bottom by $n^{\deg Q}$ before citing Theorem 12: if $\deg P = \deg Q$ you obtain the ratio of leading coefficients; if $\deg P < \deg Q$ the limit is $0$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 分子分母同除以分母最高次幂 $n^2$，把各项化为常数或趋零项 $c/n^k$，核实分母极限非零后显式引用定理 12。</p>
      <ol>
        <li><strong>(a)</strong> 对所有 $n \in \mathbb{N}$ 分母 $2n^2 + 3n - 1 \ge 4 > 0$。分子分母同除以 $n^2$：
        $$\frac{4n^2 - 7n + 5}{2n^2 + 3n - 1} = \frac{4 - \frac{7}{n} + \frac{5}{n^2}}{2 + \frac{3}{n} - \frac{1}{n^2}}.$$
        因 $\frac{1}{n} \to 0$、$\frac{1}{n^2} \to 0$，分子趋于 $4$，分母趋于 $2 \neq 0$。由定理 12（极限四则运算法则），极限为 $\frac{4}{2} = 2$。</li>
        <li><strong>(b)</strong> 分子分母同除以 $n^2$：
        $$\frac{5n + 12}{3n^2 + 2n + 1} = \frac{\frac{5}{n} + \frac{12}{n^2}}{3 + \frac{2}{n} + \frac{1}{n^2}} \xrightarrow[n\to\infty]{\text{定理 12}} \frac{0 + 0}{3 + 0 + 0} = 0$$
        （分母极限 $3 \neq 0$）。</li>
        <li><strong>(c)</strong> 展开分子得 $(2n + 1)(3n - 4) = 6n^2 - 5n - 4$，上下同除以 $n^2$：
        $$\frac{6n^2 - 5n - 4}{5n^2 + n} = \frac{6 - \frac{5}{n} - \frac{4}{n^2}}{5 + \frac{1}{n}} \xrightarrow[n\to\infty]{\text{定理 12}} \frac{6 - 0 - 0}{5 + 0} = \frac{6}{5}$$
        （分母极限 $5 \neq 0$）。</li>
      </ol>
      <p><strong>方法总结：</strong> 处理有理分式 $P(n)/Q(n)$ 时，务必先除以 $n^{\deg Q}$ 再引用定理 12，不可对发散的分子分母直接拆分求极限。</p>`
    },
    {
      id: "sas-ch2-q3",
      type: "proof",
      difficulty: "easy",
      sourceTagEn: "Adapted Exercise · Def. 13 & Ex. 16 Direct ε–N Proof",
      sourceTagZh: "改编例题 · 定义 13 与例 16 直接 ε–N 证明训练",
      questionEn: String.raw`<p>Prove <strong>directly from Definition 13</strong> (without invoking the Algebra of Limits) that</p>
      $$\lim_{n\to\infty} \frac{3n + 1}{n + 2} = 3.$$`,
      questionZh: String.raw`<p>请<strong>直接从定义 13 出发</strong>（不得调用极限四则运算法则）证明：</p>
      $$\lim_{n\to\infty} \frac{3n + 1}{n + 2} = 3.$$`,
      hintEn: String.raw`First combine $\frac{3n+1}{n+2} - 3$ over a common denominator, take its absolute value, and optionally simplify the denominator via $n + 2 > n$ so your chosen $N \in \mathbb{N}$ is automatically positive for every $\varepsilon > 0$.`,
      hintZh: String.raw`先将 $\frac{3n+1}{n+2} - 3$ 通分化简并取绝对值；利用 $n + 2 > n$ 适当放大分式，可使构造出的 $N$ 对任意 $\varepsilon > 0$ 自动属于 $\mathbb{N}$。`,
      answerShortEn: String.raw`$\left|\frac{3n+1}{n+2} - 3\right| = \frac{5}{n+2} < \frac{5}{n} < \varepsilon$ for all $n \ge N := \left[\frac{5}{\varepsilon}\right] + 1$.`,
      answerShortZh: String.raw`取 $N := \left[\frac{5}{\varepsilon}\right] + 1$，则对一切 $n \ge N$ 有 $\left|\frac{3n+1}{n+2} - 3\right| = \frac{5}{n+2} < \frac{5}{n} < \varepsilon$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Compute the exact error $\left|\frac{3n+1}{n+2} - 3\right| = \frac{5}{n+2}$, then bound it cleanly by $\frac{5}{n}$ so that $N = \left[\frac{5}{\varepsilon}\right] + 1 \in \mathbb{N}$ works uniformly for every $\varepsilon > 0$ without worrying about negative thresholds.</p>
      <ol>
        <li><strong>Simplify the distance $|a_n - 3|$:</strong> For every $n \in \mathbb{N}$,
        $$\left|\frac{3n + 1}{n + 2} - 3\right| = \left|\frac{(3n + 1) - 3(n + 2)}{n + 2}\right| = \left|\frac{-5}{n + 2}\right| = \frac{5}{n + 2}.$$</li>
        <li><strong>Define $N \in \mathbb{N}$ for an arbitrary $\varepsilon > 0$:</strong> Let $\varepsilon > 0$ be fixed, and define $N := \left[\frac{5}{\varepsilon}\right] + 1$. Since $\frac{5}{\varepsilon} > 0$, we have $N \in \mathbb{N}$ and $N > \frac{5}{\varepsilon}$.</li>
        <li><strong>Verify the inequality for all $n \ge N$:</strong> For every integer $n \ge N$, since $n + 2 > n \ge N > \frac{5}{\varepsilon}$, we obtain
        $$\left|\frac{3n + 1}{n + 2} - 3\right| = \frac{5}{n + 2} < \frac{5}{n} \le \frac{5}{N} < \varepsilon.$$</li>
        <li><strong>Conclusion:</strong> By Definition 13, $\lim_{n\to\infty}\frac{3n + 1}{n + 2} = 3$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> You do NOT need the smallest possible $N$ in an $\varepsilon$–$N$ proof! Replacing $\frac{5}{n+2}$ by the slightly larger $\frac{5}{n}$ avoids the trap of $N = \left[\frac{5}{\varepsilon} - 2\right] + 1 \le 0$ when $\varepsilon \ge \frac{5}{2}$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先通分算出误差 $\left|\frac{3n+1}{n+2} - 3\right| = \frac{5}{n+2}$，再放缩为更简洁的 $\frac{5}{n}$，即可直接取 $N = \left[\frac{5}{\varepsilon}\right] + 1 \in \mathbb{N}$，免去讨论 $\varepsilon$ 较大时阈值变负的麻烦。</p>
      <ol>
        <li><strong>化简误差项 $|a_n - 3|$：</strong> 对一切 $n \in \mathbb{N}$，
        $$\left|\frac{3n + 1}{n + 2} - 3\right| = \left|\frac{(3n + 1) - 3(n + 2)}{n + 2}\right| = \left|\frac{-5}{n + 2}\right| = \frac{5}{n + 2}.$$</li>
        <li><strong>针对任意 $\varepsilon > 0$ 构造自然数 $N$：</strong> 任给 $\varepsilon > 0$，令 $N := \left[\frac{5}{\varepsilon}\right] + 1$。因 $\frac{5}{\varepsilon} > 0$，必有 $N \in \mathbb{N}$ 且 $N > \frac{5}{\varepsilon}$。</li>
        <li><strong>验证 $n \ge N$ 时的误差界：</strong> 对任意 $n \ge N$，由 $n + 2 > n \ge N > \frac{5}{\varepsilon}$ 得
        $$\left|\frac{3n + 1}{n + 2} - 3\right| = \frac{5}{n + 2} < \frac{5}{n} \le \frac{5}{N} < \varepsilon.$$</li>
        <li><strong>下结论：</strong> 由定义 13 证毕 $\lim_{n\to\infty}\frac{3n + 1}{n + 2} = 3$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> $\varepsilon$–$N$ 证明追求的是“存在一个合法的 $N \in \mathbb{N}$”，而非最小 $N$。适度丢弃分母中的正常数（$n + 2 > n$）往往能让证明既简短又杜绝 $N \le 0$ 的漏洞。</p>`
    },
    {
      id: "sas-ch2-q4",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted Exercise · Thm. 13 & Ex. 22 Squeeze Theorem (cf. 2024–25 Q1(d))",
      sourceTagZh: "改编例题 · 定理 13 与例 22 夹逼定理求振荡极限（对照 2024–25 Q1(d)）",
      questionEn: String.raw`<p>Evaluate each limit and justify your answer rigorously using the Sandwich / Squeeze Theorem (Theorem 13) and Algebra of Limits (Theorem 12):</p>
      <p>(a) $\displaystyle\lim_{n\to\infty} \frac{3\cos(2n) - (-1)^n}{n + 1}$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty} \frac{n + \sin(n^2)}{2n + 5}$</p>`,
      questionZh: String.raw`<p>利用夹逼定理（定理 13）与极限运算法则（定理 12）严格计算下列极限：</p>
      <p>(a) $\displaystyle\lim_{n\to\infty} \frac{3\cos(2n) - (-1)^n}{n + 1}$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty} \frac{n + \sin(n^2)}{2n + 5}$</p>`,
      hintEn: String.raw`In (a), use the triangle inequality together with $|\cos(2n)| \le 1$ and $|(-1)^n| = 1$ to trap the numerator inside $[-4, 4]$. In (b), either bound $\sin(n^2) \in [-1, 1]$ directly or divide top and bottom by $n$ first.`,
      hintZh: String.raw`(a) 用三角不等式及 $|\cos(2n)| \le 1$、$|(-1)^n| = 1$ 把分子夹在 $[-4, 4]$ 内；(b) 可直接利用 $-1 \le \sin(n^2) \le 1$ 夹逼整式，或先上下同除以 $n$ 再对 $\frac{\sin(n^2)}{n}$ 夹逼。`,
      answerShortEn: String.raw`(a) $0$; (b) $\frac{1}{2}$.`,
      answerShortZh: String.raw`(a) $0$；(b) $\frac{1}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Isolate bounded oscillatory pieces ($\cos(2n)$, $(-1)^n$, $\sin(n^2)$) inside constant intervals, divide by the growing denominator, and apply Theorem 13.</p>
      <ol>
        <li><strong>Part (a):</strong> For every $n \in \mathbb{N}$, $|\cos(2n)| \le 1$ and $|(-1)^n| = 1$, so by the triangle inequality
        $$\big|3\cos(2n) - (-1)^n\big| \le 3|\cos(2n)| + |(-1)^n| \le 3 + 1 = 4.$$
        Dividing by $n + 1 > 0$ gives the explicit sandwich
        $$-\frac{4}{n + 1} \le \frac{3\cos(2n) - (-1)^n}{n + 1} \le \frac{4}{n + 1} \qquad (\forall n \in \mathbb{N}).$$
        Since $\frac{4}{n + 1} = \frac{4/n}{1 + 1/n} \to 0$ (by Theorem 12), both outer sequences converge to $0$. By Theorem 13 (Sandwich Theorem), $\lim_{n\to\infty}\frac{3\cos(2n) - (-1)^n}{n + 1} = 0$.</li>
        <li><strong>Part (b):</strong> Since $-1 \le \sin(n^2) \le 1$ and $2n + 5 > 0$ for every $n \in \mathbb{N}$, we obtain
        $$\frac{n - 1}{2n + 5} \le \frac{n + \sin(n^2)}{2n + 5} \le \frac{n + 1}{2n + 5} \qquad (\forall n \in \mathbb{N}).$$
        Dividing numerator and denominator of both outer bounds by $n$ and applying Theorem 12 gives
        $$\lim_{n\to\infty}\frac{1 - \frac{1}{n}}{2 + \frac{5}{n}} = \frac{1}{2} \qquad \text{and} \qquad \lim_{n\to\infty}\frac{1 + \frac{1}{n}}{2 + \frac{5}{n}} = \frac{1}{2}.$$
        By Theorem 13 (Sandwich Theorem), $\lim_{n\to\infty}\frac{n + \sin(n^2)}{2n + 5} = \frac{1}{2}$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever $\sin$, $\cos$, or $(-1)^n$ appears inside a limit, never write "$\lim \sin(n^2)$" (it does not exist!). Instead, replace the bounded factor by $\pm 1$ in a two-sided inequality and cite Theorem 13.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 绝不可对不存在极限的振荡项单独写 $\lim$，而应将其整体锁定在常数区间内，再配合分母构造两侧同极限的夹逼不等式。</p>
      <ol>
        <li><strong>(a)</strong> 对任意 $n \in \mathbb{N}$，由 $|\cos(2n)| \le 1$、$|(-1)^n| = 1$ 及三角不等式得
        $$\big|3\cos(2n) - (-1)^n\big| \le 3|\cos(2n)| + |(-1)^n| \le 4.$$
        两边同除以 $n + 1 > 0$ 得显式双侧夹逼：
        $$-\frac{4}{n + 1} \le \frac{3\cos(2n) - (-1)^n}{n + 1} \le \frac{4}{n + 1} \qquad (\forall n \in \mathbb{N}).$$
        由定理 12 知 $\pm\frac{4}{n+1} = \pm\frac{4/n}{1+1/n} \to 0$，故由定理 13（夹逼定理）得原极限为 $0$。</li>
        <li><strong>(b)</strong> 由 $-1 \le \sin(n^2) \le 1$ 及 $2n + 5 > 0$ 得
        $$\frac{n - 1}{2n + 5} \le \frac{n + \sin(n^2)}{2n + 5} \le \frac{n + 1}{2n + 5} \qquad (\forall n \in \mathbb{N}).$$
        对左右两端的分子分母同除以 $n$ 并由定理 12 得
        $$\lim_{n\to\infty}\frac{1 - \frac{1}{n}}{2 + \frac{5}{n}} = \frac{1}{2}, \qquad \lim_{n\to\infty}\frac{1 + \frac{1}{n}}{2 + \frac{5}{n}} = \frac{1}{2}.$$
        由定理 13（夹逼定理）即得 $\lim_{n\to\infty}\frac{n + \sin(n^2)}{2n + 5} = \frac{1}{2}$。</li>
      </ol>
      <p><strong>方法总结：</strong> 在 2024–25 Q1(d) 这类题中，卷面上写出明确的双侧不等式并点名“Sandwich / Squeeze Theorem”是拿满方法分的关键。</p>`
    },
    {
      id: "sas-ch2-q5",
      type: "tf",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Sec. 2.3–2.4 True/False Concept Diagnostics",
      sourceTagZh: "改编例题 · 2.3–2.4 节概念辨析与反例构造",
      questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong> (give a short proof if True, or a concrete counterexample if False):</p>
      <ol>
        <li>Every bounded sequence of real numbers converges.</li>
        <li>If $\{x_n\}$ and $\{y_n\}$ are convergent sequences with $x_n < y_n$ for all $n \in \mathbb{N}$, then $\lim_{n\to\infty} x_n < \lim_{n\to\infty} y_n$.</li>
        <li>If $\{x_n\}$ and $\{x_n + y_n\}$ both converge, then $\{y_n\}$ must converge.</li>
        <li>If $\{x_n\}$ and $\{x_n y_n\}$ both converge, then $\{y_n\}$ must converge.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列四个命题的<strong>真假（True / False）</strong>（真则给出简短证明，假则举出具体反例）：</p>
      <ol>
        <li>每个有界实数列都是收敛数列。</li>
        <li>若收敛数列 $\{x_n\}$ 与 $\{y_n\}$ 对一切 $n \in \mathbb{N}$ 满足 $x_n < y_n$，则 $\lim_{n\to\infty} x_n < \lim_{n\to\infty} y_n$。</li>
        <li>若 $\{x_n\}$ 与 $\{x_n + y_n\}$ 均收敛，则 $\{y_n\}$ 必然收敛。</li>
        <li>若 $\{x_n\}$ 与 $\{x_n y_n\}$ 均收敛，则 $\{y_n\}$ 必然收敛。</li>
      </ol>`,
      hintEn: String.raw`Test (1) and (4) with $\{(-1)^n\}$; test (2) with a strict inequality that shrinks to $0$ in the limit; for (3) and (4), try solving algebraically for $y_n$ and check whether division by a zero limit is required.`,
      hintZh: String.raw`用 $\{(-1)^n\}$ 检验 (1) 与 (4)；用间距趋零的严格不等式检验 (2)；对 (3)(4) 尝试由已知数列反解出 $y_n$，检查是否会遇到除以零极限的问题。`,
      answerShortEn: String.raw`1: False ($a_n = (-1)^n$); 2: False ($x_n = 0 < 1/n = y_n$); 3: True ($y_n = (x_n + y_n) - x_n$); 4: False ($x_n = 1/n,\ y_n = (-1)^n$).`,
      answerShortZh: String.raw`1：假（反例 $(-1)^n$）；2：假（反例 $x_n = 0 < 1/n = y_n$）；3：真（$y_n = (x_n + y_n) - x_n$）；4：假（反例 $x_n = 1/n,\ y_n = (-1)^n$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Check exact hypotheses of Theorems 11–12 and Corollary 3 — boundedness is only necessary (not sufficient), limits weaken $<$ to $\le$, subtraction always works, while division fails whenever $\lim x_n = 0$.</p>
      <ol>
        <li><strong>Statement 1 — False:</strong> Take $a_n = (-1)^n$. Then $|a_n| = 1 \le 1$ for all $n \in \mathbb{N}$ (bounded), yet $\{a_n\}$ diverges (Example 18).</li>
        <li><strong>Statement 2 — False:</strong> Take $x_n = 0$ and $y_n = \frac{1}{n}$. Both converge and $x_n < y_n$ for all $n \in \mathbb{N}$, yet $\lim_{n\to\infty} x_n = 0 = \lim_{n\to\infty} y_n$. (Corollary 3 only guarantees $\le$.)</li>
        <li><strong>Statement 3 — True:</strong> Write $y_n = (x_n + y_n) - x_n$. Since both $\{x_n + y_n\}$ and $\{x_n\}$ converge, the difference rule in Theorem 12(b) guarantees that $\{y_n\}$ converges (to $\lim(x_n + y_n) - \lim x_n$).</li>
        <li><strong>Statement 4 — False:</strong> Take $x_n = \frac{1}{n}$ (or $x_n = 0$) and $y_n = (-1)^n$. Then $x_n \to 0$ and $x_n y_n = \frac{(-1)^n}{n} \to 0$ (both converge), yet $y_n = (-1)^n$ diverges! (Trying to write $y_n = \frac{x_n y_n}{x_n}$ fails Theorem 12(c) because $\lim x_n = 0$; the statement becomes True only if you add $\lim x_n \neq 0$.)</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever a problem asks to invert a sum, difference, or product of convergent sequences, subtraction is always safe, whereas dividing by $x_n$ requires checking $\lim x_n \neq 0$ (the exact lesson of Theorem 12(c)).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 逐条核对定理 11、定理 12 与推论 3 的精确前提——有界非充分条件、取极限把 $<$ 弱化为 $\le$、减法无附加条件，而除法受制于分母极限非零。</p>
      <ol>
        <li><strong>命题 1 —— False（假）：</strong> 取 $a_n = (-1)^n$，处处满足 $|a_n| \le 1$ 有界，但由例 18 知其发散。</li>
        <li><strong>命题 2 —— False（假）：</strong> 取 $x_n = 0$、$y_n = \frac{1}{n}$，对一切 $n \in \mathbb{N}$ 有 $x_n < y_n$，但两极限同为 $0$（推论 3 仅保 $\le$）。</li>
        <li><strong>命题 3 —— True（真）：</strong> 写成 $y_n = (x_n + y_n) - x_n$，因 $\{x_n + y_n\}$ 与 $\{x_n\}$ 均收敛，由定理 12(b) 减法法则立得 $\{y_n\}$ 收敛。</li>
        <li><strong>命题 4 —— False（假）：</strong> 取 $x_n = \frac{1}{n}$（或 $x_n \equiv 0$）与 $y_n = (-1)^n$，则 $x_n \to 0$ 且 $x_n y_n = \frac{(-1)^n}{n} \to 0$ 均收敛，但 $\{y_n\}$ 发散！写成 $y_n = \frac{x_n y_n}{x_n}$ 必须补充前提 $\lim x_n \neq 0$ 才能调用定理 12(c)。</li>
      </ol>
      <p><strong>方法总结：</strong> 辨析数列敛散性真假命题时，先用 $\{(-1)^n\}$ 与 $\{1/n\}$ 两把“万用反例钥匙”排查，再检查是否暗中除以了趋于 $0$ 的数列。</p>`
    },
    {
      id: "sas-ch2-q6",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Def. 13 Direct ε–N Proof with Trig Numerator (2023–24 Q1(b) Style)",
      sourceTagZh: "改编例题 · 定义 13 含三角振荡分子的直接 ε–N 证明（2023–24 Q1(b) 题型）",
      questionEn: String.raw`<p>Using <strong>Definition 13 directly</strong> (without invoking the Sandwich Theorem or Algebra of Limits), prove that</p>
      $$\lim_{n\to\infty} \frac{2\sin(3n) - 1}{n^2 + 3} = 0.$$`,
      questionZh: String.raw`<p>请<strong>直接按定义 13</strong>（不得调用夹逼定理或四则运算法则）证明：</p>
      $$\lim_{n\to\infty} \frac{2\sin(3n) - 1}{n^2 + 3} = 0.$$`,
      hintEn: String.raw`Apply the triangle inequality to bound $|2\sin(3n) - 1|$ by a positive constant, drop the $+3$ in the denominator ($n^2 + 3 > n^2$), and then choose $N \in \mathbb{N}$ explicitly in terms of $\varepsilon$.`,
      hintZh: String.raw`先用三角不等式把分子 $|2\sin(3n) - 1|$ 放大为常数上界，再放缩分母 $n^2 + 3 > n^2$，据此显式构造依赖 $\varepsilon$ 的自然数 $N$。`,
      answerShortEn: String.raw`$\left|\frac{2\sin(3n)-1}{n^2+3}\right| \le \frac{3}{n^2+3} < \frac{3}{n^2} < \varepsilon$ for all $n \ge N := \left[\sqrt{\frac{3}{\varepsilon}}\right] + 1$ (or $N := \left[\frac{3}{\varepsilon}\right] + 1$).`,
      answerShortZh: String.raw`取 $N := \left[\sqrt{\frac{3}{\varepsilon}}\right] + 1$（或 $N := \left[\frac{3}{\varepsilon}\right] + 1$），则对一切 $n \ge N$ 有 $\left|\frac{2\sin(3n)-1}{n^2+3}\right| \le \frac{3}{n^2+3} < \frac{3}{n^2} < \varepsilon$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Strip away the oscillation first using the triangle inequality $|2\sin(3n) - 1| \le 3$ and simplify the denominator via $n^2 + 3 > n^2$, reducing the problem to choosing $N > \sqrt{3/\varepsilon}$.</p>
      <ol>
        <li><strong>Bound $|a_n - 0|$ cleanly:</strong> Since $|\sin(3n)| \le 1$ and $n^2 + 3 > n^2 > 0$ for all $n \in \mathbb{N}$, the triangle inequality gives
        $$\left|\frac{2\sin(3n) - 1}{n^2 + 3} - 0\right| = \frac{|2\sin(3n) - 1|}{n^2 + 3} \le \frac{2|\sin(3n)| + 1}{n^2 + 3} \le \frac{3}{n^2 + 3} < \frac{3}{n^2}.$$</li>
        <li><strong>Declare $N \in \mathbb{N}$ for an arbitrary $\varepsilon > 0$:</strong> Let $\varepsilon > 0$ be fixed. Define $N := \left[\sqrt{\frac{3}{\varepsilon}}\right] + 1 \in \mathbb{N}$. Then $N > \sqrt{\frac{3}{\varepsilon}}$, so $N^2 > \frac{3}{\varepsilon}$, i.e. $\frac{3}{N^2} < \varepsilon$.</li>
        <li><strong>Complete the chain for all $n \ge N$:</strong> Whenever $n \ge N$, we have $n^2 \ge N^2$, hence
        $$\left|\frac{2\sin(3n) - 1}{n^2 + 3} - 0\right| < \frac{3}{n^2} \le \frac{3}{N^2} < \varepsilon.$$</li>
        <li><strong>Conclusion:</strong> By Definition 13, $\lim_{n\to\infty}\frac{2\sin(3n) - 1}{n^2 + 3} = 0$. <em>(Note: since $n^2 \ge n$, taking $N := \left[\frac{3}{\varepsilon}\right] + 1$ also gives $\frac{3}{n^2} \le \frac{3}{n} < \varepsilon$ and avoids square roots altogether.)</em> $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Direct $\varepsilon$–$N$ proofs with trigonometric numerators follow a fixed 3-move recipe: triangle inequality on the numerator $\to$ drop positive constants in the denominator $\to$ set $N = [\text{threshold}] + 1$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先用三角不等式把分子振荡统一压在常数 $3$ 以内，再舍去分母中的 $+3$ 得 $\frac{3}{n^2}$，将原式化归为简单的开方阈值问题。</p>
      <ol>
        <li><strong>放大误差项 $|a_n - 0|$：</strong> 对一切 $n \in \mathbb{N}$，因 $|\sin(3n)| \le 1$ 且 $n^2 + 3 > n^2 > 0$，由三角不等式得
        $$\left|\frac{2\sin(3n) - 1}{n^2 + 3} - 0\right| = \frac{|2\sin(3n) - 1|}{n^2 + 3} \le \frac{2|\sin(3n)| + 1}{n^2 + 3} \le \frac{3}{n^2 + 3} < \frac{3}{n^2}.$$</li>
        <li><strong>构造依赖 $\varepsilon$ 的自然数 $N$：</strong> 任给 $\varepsilon > 0$，令 $N := \left[\sqrt{\frac{3}{\varepsilon}}\right] + 1 \in \mathbb{N}$，则 $N > \sqrt{\frac{3}{\varepsilon}}$，从而 $N^2 > \frac{3}{\varepsilon}$，即 $\frac{3}{N^2} < \varepsilon$。</li>
        <li><strong>正向验证 $n \ge N$：</strong> 当 $n \ge N$ 时有 $n^2 \ge N^2$，故
        $$\left|\frac{2\sin(3n) - 1}{n^2 + 3} - 0\right| < \frac{3}{n^2} \le \frac{3}{N^2} < \varepsilon.$$</li>
        <li><strong>下结论：</strong> 由定义 13 证得原极限为 $0$。<em>（注：利用 $n^2 \ge n$ 进一步放大为 $\frac{3}{n}$，取 $N = \left[\frac{3}{\varepsilon}\right] + 1$ 同样完全严谨。）</em> $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 2023–24 Q1(b) 一类题目的标准三板斧：分子三角不等式取常上界 $\to$ 分母去正项化简 $\to$ 用下取整 $[x] + 1$ 写出明确的 $N \in \mathbb{N}$。</p>`
    },
    {
      id: "sas-ch2-q7",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Exam-Linked Exercise · Def. 14 Ratio Divergence to ∞ (2023–24 Q1(e) Style)",
      sourceTagZh: "真题直通训练 · 定义 14 比值推发散至 +∞（2023–24 Q1(e) 题型）",
      questionEn: String.raw`<p>Let $\{a_n\}$ and $\{b_n\}$ be sequences of real numbers satisfying $a_n > 0$ for all $n \in \mathbb{N}$, $a_n \to \infty$, and $\lim_{n\to\infty}\frac{b_n}{a_n} = c$ for some constant $c \in (0, \infty)$.</p>
      <ol>
        <li>Prove <strong>directly from Definition 14</strong> that $\{b_n\}$ diverges to $\infty$ as $n \to \infty$.</li>
        <li>Does the conclusion still hold if $c = 0$? Justify with a concrete counterexample.</li>
      </ol>`,
      questionZh: String.raw`<p>设实数列 $\{a_n\}$ 与 $\{b_n\}$ 满足：$a_n > 0\ (\forall n \in \mathbb{N})$，$a_n \to \infty$，且 $\lim_{n\to\infty}\frac{b_n}{a_n} = c$（其中 $c \in (0, \infty)$ 为正常数）。</p>
      <ol>
        <li>请<strong>直接从定义 14 出发</strong>证明 $\{b_n\}$ 发散至 $+\infty$。</li>
        <li>若将条件改为 $c = 0$，结论还成立吗？请用具体反例说明。</li>
      </ol>`,
      hintEn: String.raw`In Part 1, apply Definition 13 to $\frac{b_n}{a_n} \to c$ with the specific tolerance $\varepsilon = \frac{c}{2} > 0$ to obtain a positive lower bound $b_n > \frac{c}{2}a_n$ for $n \ge N_1$, then use Definition 14 on $a_n \to \infty$ with an appropriately scaled threshold.`,
      hintZh: String.raw`第 1 问先对 $\frac{b_n}{a_n} \to c$ 取特定容差 $\varepsilon = \frac{c}{2} > 0$，利用 $a_n > 0$ 导出尾部下界 $b_n > \frac{c}{2}a_n$（$n \ge N_1$），再对 $a_n \to \infty$ 申请按比例放大的门槛。`,
      answerShortEn: String.raw`(1) For $n \ge \max\{N_1, N_2\}$, $b_n > \frac{c}{2}a_n > \frac{c}{2}\cdot\frac{2M}{c} = M$; (2) False for $c = 0$ (e.g. $a_n = n,\ b_n = 1$).`,
      answerShortZh: String.raw`(1) 取 $N = \max\{N_1, N_2\}$ 使 $b_n > \frac{c}{2}a_n > M$；(2) $c = 0$ 时不成立（反例 $a_n = n,\ b_n = 1$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $c > 0$, we can trap the ratio $\frac{b_n}{a_n}$ strictly above $\frac{c}{2} > 0$ for all sufficiently large $n$; multiplying by $a_n > 0$ transfers the divergence of $a_n$ directly to $b_n$.</p>
      <ol>
        <li><strong>Proof of Part 1 (from Definition 14):</strong>
          <ul>
            <li><em>Step 1 (Lower bound on $b_n/a_n$):</em> Since $c > 0$, choose $\varepsilon = \frac{c}{2} > 0$ in Definition 13 applied to $\frac{b_n}{a_n} \to c$. There exists $N_1 \in \mathbb{N}$ such that $\left|\frac{b_n}{a_n} - c\right| < \frac{c}{2}$ for all $n \ge N_1$, which implies
            $$\frac{b_n}{a_n} > c - \frac{c}{2} = \frac{c}{2} \qquad (\forall n \ge N_1).$$
            Because $a_n > 0$ for every $n \in \mathbb{N}$, multiplying both sides by $a_n$ preserves the inequality:
            $$b_n > \frac{c}{2} a_n \qquad (\forall n \ge N_1).$$</li>
            <li><em>Step 2 (Threshold for $a_n \to \infty$):</em> Now fix an arbitrary $M > 0$. Then $\frac{2M}{c} > 0$. Since $a_n \to \infty$, Definition 14 provides $N_2 \in \mathbb{N}$ such that $a_n > \frac{2M}{c}$ for all $n \ge N_2$.</li>
            <li><em>Step 3 (Combine via $N = \max\{N_1, N_2\}$):</em> Set $N := \max\{N_1, N_2\} \in \mathbb{N}$. For every $n \ge N$, both inequalities hold simultaneously, yielding
            $$b_n > \frac{c}{2} a_n > \frac{c}{2} \cdot \frac{2M}{c} = M.$$
            By Definition 14, $b_n \to \infty$.</li>
          </ul>
        </li>
        <li><strong>Part 2 ($c = 0$ fails):</strong> The conclusion is <strong>False</strong> when $c = 0$. Counterexample: take $a_n = n > 0$ and $b_n = 1$. Then $a_n \to \infty$ and $\frac{b_n}{a_n} = \frac{1}{n} \to 0$, yet $b_n \equiv 1$ converges to $1$ and does NOT diverge to $\infty$ (taking $b_n = -n^{1/2}$ even makes $b_n \to -\infty$!). $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Never multiply limits when one factor is $\infty$! Notice where every hypothesis was used: $c > 0$ ensured $\frac{c}{2} > 0$ and $\frac{2M}{c} > 0$, while $a_n > 0$ kept the inequality direction intact when multiplying by $a_n$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 严禁直接写“$\lim b_n = c \cdot \infty = \infty$”；利用 $c > 0$ 先将尾部的比值 $\frac{b_n}{a_n}$ 托在正数 $\frac{c}{2}$ 之上，再乘以 $a_n > 0$ 即可把 $a_n \to \infty$ 严格传递到 $b_n$。</p>
      <ol>
        <li><strong>第 1 问证明（严格按定义 14）：</strong>
          <ul>
            <li><em>第一步（给比值锁定正下界）：</em> 因 $c > 0$，对 $\frac{b_n}{a_n} \to c$ 在定义 13 中取 $\varepsilon = \frac{c}{2} > 0$，存在 $N_1 \in \mathbb{N}$ 使对一切 $n \ge N_1$ 有 $\left|\frac{b_n}{a_n} - c\right| < \frac{c}{2}$，即 $\frac{b_n}{a_n} > \frac{c}{2}$。因为 $a_n > 0$，两边同乘 $a_n$ 不等号方向不变，得
            $$b_n > \frac{c}{2} a_n \qquad (\forall n \ge N_1).$$</li>
            <li><em>第二步（为 $a_n$ 设定按比例放大的门槛）：</em> 任给 $M > 0$，则 $\frac{2M}{c} > 0$。由 $a_n \to \infty$ 及定义 14，存在 $N_2 \in \mathbb{N}$ 使对一切 $n \ge N_2$ 有 $a_n > \frac{2M}{c}$。</li>
            <li><em>第三步（联立阈值）：</em> 令 $N := \max\{N_1, N_2\} \in \mathbb{N}$。对一切 $n \ge N$，两式同时成立：
            $$b_n > \frac{c}{2} a_n > \frac{c}{2} \cdot \frac{2M}{c} = M.$$
            按定义 14 即证 $b_n \to \infty$。</li>
          </ul>
        </li>
        <li><strong>第 2 问（$c = 0$ 时不成立）：</strong> 反例：取 $a_n = n > 0$、$b_n = 1$，则 $a_n \to \infty$ 且 $\frac{b_n}{a_n} = \frac{1}{n} \to 0$，但 $b_n \equiv 1$ 收敛于 $1$ 而非发散至 $\infty$（若取 $b_n = -\sqrt{n}$ 甚至发散至 $-\infty$）。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 核查每个条件在证明中的落点——$c > 0$ 保证了 $\frac{c}{2} > 0$ 与 $\frac{2M}{c} > 0$，$a_n > 0$ 保证了乘以 $a_n$ 不变号；缺一不可。</p>`
    },
    {
      id: "sas-ch2-q8",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Exam-Linked Exercise · Def. 14 Sum with Bounded/Convergent Sequence (2024–25 Q1(h) Style)",
      sourceTagZh: "真题直通训练 · 定义 14 发散加有界/收敛数列仍发散至 +∞（2024–25 Q1(h) 题型）",
      questionEn: String.raw`<ol>
        <li>Prove <strong>directly from Definition 14</strong> that if $\{a_n\}$ diverges to $\infty$ and $\{b_n\}$ is bounded (in particular, if $\{b_n\}$ converges, by Theorem 11), then $\{a_n + b_n\}$ diverges to $\infty$.</li>
        <li>Using Part 1 and Definition 14, show that $\displaystyle\lim_{n\to\infty}\left(\frac{n^2 + 3}{2n + 1} - 5\cos n\right) = \infty$.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>请<strong>直接从定义 14 出发</strong>证明：若 $\{a_n\}$ 发散至 $+\infty$ 且 $\{b_n\}$ 有界（特别地，当 $\{b_n\}$ 收敛时由定理 11 自动有界），则 $\{a_n + b_n\}$ 发散至 $+\infty$。</li>
        <li>利用第 1 问与定义 14 证明：$\displaystyle\lim_{n\to\infty}\left(\frac{n^2 + 3}{2n + 1} - 5\cos n\right) = \infty$。</li>
      </ol>`,
      hintEn: String.raw`In Part 1, extract a uniform bound $|b_n| \le K$ (so $b_n \ge -K$) and apply Definition 14 to $a_n \to \infty$ with the boosted ceiling $M + K$. In Part 2, compare $2n + 1$ with $3n$ to get a simple linear lower bound on $\frac{n^2+3}{2n+1}$.`,
      hintZh: String.raw`第 1 问先由有界性取 $|b_n| \le K$（即 $b_n \ge -K$），再对 $a_n \to \infty$ 申请抬高后的门槛 $M + K$；第 2 问用 $2n + 1 \le 3n$ 给出 $\frac{n^2+3}{2n+1}$ 的简单线性下界。`,
      answerShortEn: String.raw`(1) $|b_n| \le K \implies b_n \ge -K$; taking $a_n > M + K$ gives $a_n + b_n > M$. (2) $\frac{n^2+3}{2n+1} \ge \frac{n}{3} \to \infty$ and $|-5\cos n| \le 5$, so the sum diverges to $\infty$.`,
      answerShortZh: String.raw`(1) 由 $|b_n| \le K$ 得 $b_n \ge -K$，取 $a_n > M + K$ 即得 $a_n + b_n > M$；(2) $\frac{n^2+3}{2n+1} \ge \frac{n}{3} \to \infty$ 且 $|-5\cos n| \le 5$ 有界，故和发散至 $\infty$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> A bounded sequence can drag $a_n$ downward by at most a fixed constant $K$, so demanding $a_n > M + K$ guarantees $a_n + b_n > M$.</p>
      <ol>
        <li><strong>Proof of Part 1:</strong>
          <ul>
            <li>Since $\{b_n\}$ is bounded (note: if $\{b_n\}$ is given convergent as in 2024–25 Q1(h), Theorem 11 guarantees boundedness immediately), Definition 15 supplies a constant $K > 0$ such that $|b_n| \le K$ for all $n \in \mathbb{N}$. In particular, $b_n \ge -K$ for all $n \in \mathbb{N}$.</li>
            <li>Now let $M > 0$ be arbitrary. Then $M + K > 0$. Because $a_n \to \infty$, Definition 14 yields $N \in \mathbb{N}$ such that $a_n > M + K$ for all $n \ge N$.</li>
            <li>Consequently, for every $n \ge N$:
            $$a_n + b_n > (M + K) + (-K) = M.$$
            By Definition 14, $a_n + b_n \to \infty$.</li>
          </ul>
        </li>
        <li><strong>Proof of Part 2:</strong>
          <ul>
            <li>Set $a_n := \frac{n^2 + 3}{2n + 1}$ and $b_n := -5\cos n$. For every $n \in \mathbb{N}$, $2n + 1 \le 2n + n = 3n$ and $n^2 + 3 > n^2$, so
            $$a_n = \frac{n^2 + 3}{2n + 1} > \frac{n^2}{3n} = \frac{n}{3}.$$
            Given any $M > 0$, choosing $N := [3M] + 1 \in \mathbb{N}$ gives $a_n > \frac{n}{3} \ge \frac{N}{3} > M$ for all $n \ge N$; hence $a_n \to \infty$.</li>
            <li>Meanwhile $|b_n| = 5|\cos n| \le 5$ for all $n \in \mathbb{N}$, so $\{b_n\}$ is bounded (with $K = 5$).</li>
            <li>By Part 1, $a_n + b_n = \frac{n^2 + 3}{2n + 1} - 5\cos n \to \infty$. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Notice that proving Part 1 for <em>bounded</em> $\{b_n\}$ is strictly more general than for convergent $\{b_n\}$ (allowing oscillating perturbations like $-5\cos n$!) and makes 2024–25 Q1(h) a clean three-line deduction via Theorem 11.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 有界数列 $\{b_n\}$ 最多把 $a_n$ 向下拉低一个固定常数 $K$，只要把 $a_n$ 的门槛顺势抬高到 $M + K$，即可迫使 $a_n + b_n > M$。</p>
      <ol>
        <li><strong>第 1 问证明：</strong>
          <ul>
            <li>因 $\{b_n\}$ 有界（在 2024–25 Q1(h) 中条件为 $\{b_n\}$ 收敛，可先引用定理 11 推出其有界），由定义 15 存在常数 $K > 0$ 使 $|b_n| \le K\ (\forall n \in \mathbb{N})$，特别地 $b_n \ge -K$。</li>
            <li>任给 $M > 0$，则 $M + K > 0$。由 $a_n \to \infty$ 及定义 14，存在 $N \in \mathbb{N}$ 使得对一切 $n \ge N$ 有 $a_n > M + K$。</li>
            <li>于是对所有 $n \ge N$：
            $$a_n + b_n > (M + K) - K = M.$$
            按定义 14 即证 $a_n + b_n \to \infty$。</li>
          </ul>
        </li>
        <li><strong>第 2 问证明：</strong>
          <ul>
            <li>记 $a_n := \frac{n^2 + 3}{2n + 1}$，$b_n := -5\cos n$。对一切 $n \in \mathbb{N}$，由 $n^2 + 3 > n^2$ 与 $2n + 1 \le 3n$ 得
            $$a_n = \frac{n^2 + 3}{2n + 1} > \frac{n^2}{3n} = \frac{n}{3}.$$
            任给 $M > 0$，取 $N := [3M] + 1 \in \mathbb{N}$，则对一切 $n \ge N$ 有 $a_n > \frac{n}{3} \ge \frac{N}{3} > M$，故 $a_n \to \infty$。</li>
            <li>同时 $|b_n| = 5|\cos n| \le 5\ (\forall n \in \mathbb{N})$，故 $\{b_n\}$ 有界（取 $K = 5$）。</li>
            <li>由第 1 问立得 $\frac{n^2 + 3}{2n + 1} - 5\cos n \to \infty$。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 先调用定理 11 把“收敛”转化为“有界”，写 2024–25 Q1(h) 时甚至只需找一个 $N$ 而无需写 $\max\{N_1, N_2\}$，既简洁又能直接覆盖振荡扰动项 $-5\cos n$。</p>`
    },
    {
      id: "sas-ch2-q9",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Sec. 2.3–2.4 Conjugate Rationalization Limits",
      sourceTagZh: "改编例题 · 2.3–2.4 节根式差（∞ − ∞ 型）有理化求极限",
      questionEn: String.raw`<p>Compute the following limits with full justification (using only Chapter 2 theorems — do <em>not</em> assume unproved continuity of $\sqrt{x}$):</p>
      <p>(a) $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2 + 4n} - n\right)$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2 + 3n + 1} - \sqrt{n^2 - n + 5}\right)$</p>`,
      questionZh: String.raw`<p>严格计算下列极限（仅使用第 2 章定理，并显式论证根号项的收敛性）：</p>
      <p>(a) $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2 + 4n} - n\right)$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2 + 3n + 1} - \sqrt{n^2 - n + 5}\right)$</p>`,
      hintEn: String.raw`Multiply and divide each difference $\sqrt{A} - \sqrt{B}$ by its conjugate $\sqrt{A} + \sqrt{B}$ to resolve the "$\infty - \infty$" form, divide numerator and denominator by $n$, and justify $\sqrt{1 + u_n} \to 1$ when $u_n \to 0$ via $\left|\sqrt{1 + u_n} - 1\right| = \frac{|u_n|}{\sqrt{1 + u_n} + 1} \le |u_n|$.`,
      hintZh: String.raw`对 $\sqrt{A} - \sqrt{B}$ 分子分母同乘共轭式 $\sqrt{A} + \sqrt{B}$ 消除“$\infty - \infty$”未定型，再上下同除以 $n$；最后利用 $\left|\sqrt{1 + u_n} - 1\right| = \frac{|u_n|}{\sqrt{1 + u_n} + 1} \le |u_n|$ 严格说明根式趋于 $1$。`,
      answerShortEn: String.raw`(a) $2$; (b) $2$.`,
      answerShortZh: String.raw`(a) $2$；(b) $2$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Resolve each "$\infty - \infty$" indeterminate difference by multiplying top and bottom by the conjugate radical, divide by $n$, and use the elementary squeeze $\left|\sqrt{1 + u_n} - 1\right| \le |u_n|$ to evaluate the resulting square roots rigorously.</p>
      <ol>
        <li><strong>Auxiliary check ($\sqrt{1 + u_n} \to 1$ whenever $u_n \ge -1$ and $u_n \to 0$):</strong> Since $\sqrt{1 + u_n} + 1 \ge 1$, rationalizing gives
        $$0 \le \left|\sqrt{1 + u_n} - 1\right| = \frac{|(1 + u_n) - 1|}{\sqrt{1 + u_n} + 1} = \frac{|u_n|}{\sqrt{1 + u_n} + 1} \le |u_n| \to 0,$$
        so $\sqrt{1 + u_n} \to 1$ by Theorem 13 (Squeeze Theorem).</li>
        <li><strong>Part (a):</strong> Multiplying top and bottom by $\sqrt{n^2 + 4n} + n > 0$ and dividing by $n$ gives
        $$\sqrt{n^2 + 4n} - n = \frac{(n^2 + 4n) - n^2}{\sqrt{n^2 + 4n} + n} = \frac{4n}{\sqrt{n^2 + 4n} + n} = \frac{4}{\sqrt{1 + \frac{4}{n}} + 1}.$$
        Since $u_n = \frac{4}{n} \to 0$, Step 1 gives $\sqrt{1 + \frac{4}{n}} \to 1$, so by Theorem 12(a),(c) (denominator limit $2 \neq 0$), the limit is $\frac{4}{1 + 1} = 2$.</li>
        <li><strong>Part (b):</strong> Note $n^2 - n + 5 = n(n - 1) + 5 \ge 5 > 0$ for all $n \in \mathbb{N}$. Rationalizing and dividing top and bottom by $n$ yields
        $$\sqrt{n^2 + 3n + 1} - \sqrt{n^2 - n + 5} = \frac{(n^2 + 3n + 1) - (n^2 - n + 5)}{\sqrt{n^2 + 3n + 1} + \sqrt{n^2 - n + 5}} = \frac{4 - \frac{4}{n}}{\sqrt{1 + \frac{3}{n} + \frac{1}{n^2}} + \sqrt{1 - \frac{1}{n} + \frac{5}{n^2}}}.$$
        Since $\frac{3}{n} + \frac{1}{n^2} \to 0$ and $-\frac{1}{n} + \frac{5}{n^2} \to 0$, Step 1 gives both denominator square roots converging to $1$. By Theorem 12 (denominator limit $1 + 1 = 2 \neq 0$), the limit is $\frac{4 - 0}{1 + 1} = 2$.</li>
      </ol>
      <p><strong>Method Summary:</strong> For differences of square roots of quadratic polynomials $\sqrt{n^2 + bn + c} - \sqrt{n^2 + dn + e}$, conjugate rationalization turns $\infty - \infty$ into a clean quotient converging to $\frac{b - d}{2}$ (here $\frac{4 - 0}{2} = 2$ and $\frac{3 - (-1)}{2} = 2$).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 遇到根式差“$\infty - \infty$”时，先用分子有理化把差转化为分式再同除以 $n$，并配合 $\left|\sqrt{1 + u_n} - 1\right| \le |u_n|$ 完成无跳步的严格夹逼。</p>
      <ol>
        <li><strong>预备小引理（若 $u_n \ge -1$ 且 $u_n \to 0$，则 $\sqrt{1 + u_n} \to 1$）：</strong> 由 $\sqrt{1 + u_n} + 1 \ge 1$，有理化得
        $$0 \le \left|\sqrt{1 + u_n} - 1\right| = \frac{|u_n|}{\sqrt{1 + u_n} + 1} \le |u_n| \to 0,$$
        由夹逼定理（定理 13）即得 $\sqrt{1 + u_n} \to 1$。</li>
        <li><strong>(a)</strong> 上下同乘共轭式 $\sqrt{n^2 + 4n} + n > 0$ 后再同除以 $n$：
        $$\sqrt{n^2 + 4n} - n = \frac{4n}{\sqrt{n^2 + 4n} + n} = \frac{4}{\sqrt{1 + \frac{4}{n}} + 1}.$$
        由预备引理知 $\sqrt{1 + \frac{4}{n}} \to 1$，再由定理 12(a),(c)（分母极限 $2 \neq 0$）得极限为 $\frac{4}{1 + 1} = 2$。</li>
        <li><strong>(b)</strong> 注意对一切 $n \in \mathbb{N}$ 有 $n^2 - n + 5 = n(n - 1) + 5 \ge 5 > 0$。分子有理化并上下同除以 $n$：
        $$\sqrt{n^2 + 3n + 1} - \sqrt{n^2 - n + 5} = \frac{4n - 4}{\sqrt{n^2 + 3n + 1} + \sqrt{n^2 - n + 5}} = \frac{4 - \frac{4}{n}}{\sqrt{1 + \frac{3}{n} + \frac{1}{n^2}} + \sqrt{1 - \frac{1}{n} + \frac{5}{n^2}}}.$$
        因 $\frac{3}{n} + \frac{1}{n^2} \to 0$ 且 $-\frac{1}{n} + \frac{5}{n^2} \to 0$，由预备引理知分母两个根式均趋于 $1$；再由定理 12 得极限为 $\frac{4}{1 + 1} = 2$。</li>
      </ol>
      <p><strong>方法总结：</strong> 凡 $\sqrt{n^2 + bn + c} - \sqrt{n^2 + dn + e}$ 型极限，共轭有理化后极限总为 $\frac{b - d}{2}$（可用于瞬间心算验算）。</p>`
    },
    {
      id: "sas-ch2-q10",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Thm. 13 & Ex. 25 Max-Term Squeeze for nth Roots",
      sourceTagZh: "改编例题 · 定理 13 与例 25 求和式 n 次方根的“最大项夹逼法”",
      questionEn: String.raw`<p>Using the Sandwich / Squeeze Theorem (Theorem 13) together with $\sqrt[n]{n} \to 1$ (Example 25) and $a^{1/n} \to 1$ ($a > 0$, <code>sas-ch2-ex2</code>), evaluate:</p>
      <p>(a) $\displaystyle\lim_{n\to\infty}\left(2^n + 3^n + 5^n\right)^{1/n}$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty}\left(n^2 + 3n + 1\right)^{1/n}$</p>`,
      questionZh: String.raw`<p>利用夹逼定理（定理 13）以及 $\sqrt[n]{n} \to 1$（例 25）、$a^{1/n} \to 1$（$a > 0$，<code>sas-ch2-ex2</code>），计算下列极限：</p>
      <p>(a) $\displaystyle\lim_{n\to\infty}\left(2^n + 3^n + 5^n\right)^{1/n}$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty}\left(n^2 + 3n + 1\right)^{1/n}$</p>`,
      hintEn: String.raw`For a finite sum of $k$ positive terms inside an $n$th root, bound the sum below by its largest single term (or by $1$) and above by $k$ times its largest term, then take $n$th roots.`,
      hintZh: String.raw`面对 $n$ 次方根内的有限正项和，下界保留其中最大的一项（或常数 $1$），上界放大为“项数 $\times$ 最大项”，再两边开 $n$ 次方根即可夹逼。`,
      answerShortEn: String.raw`(a) $5$; (b) $1$.`,
      answerShortZh: String.raw`(a) $5$；(b) $1$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> In an $n$th root of a fixed-length sum of positive terms, any constant multiplicative factor $C$ vanishes under the $n$th root because $C^{1/n} \to 1$, so the single dominant term determines the limit.</p>
      <ol>
        <li><strong>Part (a):</strong> For every $n \in \mathbb{N}$, the largest term inside the root is $5^n$, and $2^n < 3^n < 5^n$, so
        $$5^n < 2^n + 3^n + 5^n < 5^n + 5^n + 5^n = 3\cdot 5^n.$$
        Taking positive $n$th roots (which preserves inequalities on $(0, \infty)$) gives
        $$5 < \left(2^n + 3^n + 5^n\right)^{1/n} < 5\cdot 3^{1/n} \qquad (\forall n \in \mathbb{N}).$$
        Since $3^{1/n} \to 1$ (<code>sas-ch2-ex2</code>), Theorem 12(b) gives $5\cdot 3^{1/n} \to 5$. By Theorem 13 (Sandwich Theorem), $\lim_{n\to\infty}(2^n + 3^n + 5^n)^{1/n} = 5$.</li>
        <li><strong>Part (b):</strong> For every $n \in \mathbb{N}$, we have $1 < n^2 + 3n + 1 \le n^2 + 3n^2 + n^2 = 5n^2$. Taking $n$th roots gives
        $$1 < \left(n^2 + 3n + 1\right)^{1/n} \le 5^{1/n}\cdot\left(n^{1/n}\right)^2 \qquad (\forall n \in \mathbb{N}).$$
        Since $5^{1/n} \to 1$ (<code>sas-ch2-ex2</code>) and $n^{1/n} \to 1$ (Example 25), Theorem 12(b) yields $5^{1/n}(n^{1/n})^2 \to 1\cdot 1^2 = 1$. By Theorem 13, $\lim_{n\to\infty}(n^2 + 3n + 1)^{1/n} = 1$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever you see $(c_1^n + \cdots + c_k^n)^{1/n}$ with $c_i > 0$, sandwich between $M^n$ and $k M^n$ where $M = \max\{c_1, \dots, c_k\}$; similarly, any fixed-degree positive polynomial $P(n)$ satisfies $P(n)^{1/n} \to 1$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 常数因子 $C$ 在开 $n$ 次方根后满足 $C^{1/n} \to 1$，因此固定项数的正项和在开 $n$ 次方根后的极限完全由其中增长最快的最大项主导。</p>
      <ol>
        <li><strong>(a)</strong> 对任意 $n \in \mathbb{N}$，由 $0 < 2^n < 3^n < 5^n$ 得
        $$5^n < 2^n + 3^n + 5^n < 3\cdot 5^n.$$
        三边同开正 $n$ 次方根得
        $$5 < \left(2^n + 3^n + 5^n\right)^{1/n} < 5\cdot 3^{1/n} \qquad (\forall n \in \mathbb{N}).$$
        由 $3^{1/n} \to 1$（<code>sas-ch2-ex2</code>）及定理 12(b) 知右端趋于 $5$，由夹逼定理（定理 13）得原极限为 $5$。</li>
        <li><strong>(b)</strong> 对任意 $n \in \mathbb{N}$，有 $1 < n^2 + 3n + 1 \le n^2 + 3n^2 + n^2 = 5n^2$。同开 $n$ 次方根得
        $$1 < \left(n^2 + 3n + 1\right)^{1/n} \le 5^{1/n}\cdot\left(n^{1/n}\right)^2 \qquad (\forall n \in \mathbb{N}).$$
        由 $5^{1/n} \to 1$ 与 $n^{1/n} \to 1$（例 25）及乘法法则（定理 12(b)），右端收敛于 $1 \times 1^2 = 1$；再由定理 13 得原极限为 $1$。</li>
      </ol>
      <p><strong>方法总结：</strong> 牢记“最大项夹逼”口诀：对 $(c_1^n + \cdots + c_k^n)^{1/n}$ 取 $M = \max\{c_i\}$ 夹在 $M$ 与 $k^{1/n}M$ 之间；对任意固定次数的正多项式 $P(n)$，恒有 $P(n)^{1/n} \to 1$。</p>`
    },
    {
      id: "sas-ch2-q11",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Exam-Linked Exercise · Thm. 12(c) Denominator-Zero Trap (2023–24 Q2(a) Style)",
      sourceTagZh: "真题直通训练 · 定理 12(c) 分母极限为零陷阱与反例构造（2023–24 Q2(a) 题型）",
      questionEn: String.raw`<p>A student claims: <em>"If $\{a_n\}$ is a sequence of positive real numbers satisfying $\lim_{n\to\infty} a_n = a$ for some $a \in [0, \infty)$, then $\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = 1$."</em></p>
      <ol>
        <li>Prove that the claim is <strong>true</strong> under the stricter hypothesis $a \in (0, \infty)$.</li>
        <li>Disprove the student's general claim (over $a \in [0, \infty)$) by constructing <strong>two</strong> counterexamples with $a_n > 0$ and $a_n \to 0$:
          <ul>
            <li>one where $\lim_{n\to\infty}\frac{a_{n+1}}{a_n}$ exists as a finite number different from $1$;</li>
            <li>one where $\lim_{n\to\infty}\frac{a_{n+1}}{a_n}$ does not exist at all.</li>
          </ul>
        </li>
      </ol>`,
      questionZh: String.raw`<p>某学生宣称：<em>“若正实数列 $\{a_n\}$ 满足 $\lim_{n\to\infty} a_n = a \in [0, \infty)$，则必有 $\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = 1$。”</em></p>
      <ol>
        <li>证明：在更严格的条件 $a \in (0, \infty)$ 下，该结论<strong>成立</strong>。</li>
        <li>针对原命题（允许 $a = 0$）构造<strong>两个</strong>满足 $a_n > 0$ 且 $a_n \to 0$ 的反例加以证伪：
          <ul>
            <li>第一个反例使 $\lim_{n\to\infty}\frac{a_{n+1}}{a_n}$ 存在但不等于 $1$；</li>
            <li>第二个反例使 $\lim_{n\to\infty}\frac{a_{n+1}}{a_n}$ 根本不存在。</li>
          </ul>
        </li>
      </ol>`,
      hintEn: String.raw`For Part 1, check the hypotheses of Theorem 12(c) after showing the shifted sequence $\{a_{n+1}\}$ shares the same limit $a$. For Part 2, think of a positive null sequence whose consecutive ratio is a constant $\neq 1$, then modify it with a bounded positive alternating factor so the ratio oscillates.`,
      hintZh: String.raw`第 1 问先说明移位数列 $\{a_{n+1}\}$ 仍收敛于 $a$，再核对定理 12(c) 的前提；第 2 问先构想一个相邻项之比为非 $1$ 常数的正无穷小数列，再给它乘上一个有界正交替因子使比值产生振荡。`,
      answerShortEn: String.raw`(1) $a_{n+1} \to a > 0 \implies \frac{a_{n+1}}{a_n} \to \frac{a}{a} = 1$ by Thm. 12(c). (2) Claim is FALSE: $a_n = 3^{-n} \to 0$ gives $\frac{a_{n+1}}{a_n} = \frac{1}{3} \neq 1$; $a_n = \frac{2+(-1)^n}{2^n} \to 0$ gives $\frac{a_{n+1}}{a_n}$ alternating between $\frac{3}{2}$ and $\frac{1}{6}$ (limit DNE).`,
      answerShortZh: String.raw`(1) $a > 0$ 时由 $a_{n+1} \to a$ 与定理 12(c) 得比值趋于 $a/a = 1$；(2) 原命题为假：反例一 $a_n = 3^{-n}$ 比值恒为 $\frac{1}{3} \neq 1$；反例二 $a_n = \frac{2+(-1)^n}{2^n}$ 比值在 $\frac{3}{2}$ 与 $\frac{1}{6}$ 间交替振荡（极限不存在）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Theorem 12(c) (Quotient Rule) requires $\lim_{n\to\infty} a_n \neq 0$, which splits the problem cleanly at $a = 0$ versus $a > 0$ (matching the 2023–24 Q2(a) official examiner feedback).</p>
      <ol>
        <li><strong>Case $a > 0$ (True):</strong> First verify $\lim_{n\to\infty} a_{n+1} = a$: given $\varepsilon > 0$, since $a_n \to a$ there exists $N \in \mathbb{N}$ such that $|a_n - a| < \varepsilon$ for all $n \ge N$; then for all $n \ge N$, $n + 1 > N$, so $|a_{n+1} - a| < \varepsilon$. Because $a_n > 0$ for all $n$ and $a = \lim_{n\to\infty} a_n \neq 0$, the Quotient Rule (Theorem 12(c)) yields
        $$\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = \frac{\lim_{n\to\infty} a_{n+1}}{\lim_{n\to\infty} a_n} = \frac{a}{a} = 1.$$</li>
        <li><strong>Case $a = 0$ (General claim is FALSE — two counterexamples):</strong>
          <ul>
            <li><em>Counterexample 1 (limit exists, $\neq 1$):</em> Let $a_n = 3^{-n}$. Then $a_n > 0$ for all $n \in \mathbb{N}$ and $\lim_{n\to\infty} a_n = 0$ (Example 26(ii) with $\lambda = \frac{1}{3}$). Yet for every $n \in \mathbb{N}$,
            $$\frac{a_{n+1}}{a_n} = \frac{3^{-(n+1)}}{3^{-n}} = \frac{1}{3} \implies \lim_{n\to\infty}\frac{a_{n+1}}{a_n} = \frac{1}{3} \neq 1.$$</li>
            <li><em>Counterexample 2 (limit does not exist):</em> Let $a_n = \frac{2 + (-1)^n}{2^n}$. Since $2 + (-1)^n \in \{1, 3\}$, we have $0 < \frac{1}{2^n} \le a_n \le \frac{3}{2^n}$ for all $n \in \mathbb{N}$, so $a_n > 0$ and $a_n \to 0$ by Theorem 13. Computing consecutive ratios:
            <ul>
              <li>For odd $n$: $a_n = \frac{1}{2^n}$ and $a_{n+1} = \frac{3}{2^{n+1}}$, so $\frac{a_{n+1}}{a_n} = \frac{3}{2}$.</li>
              <li>For even $n$: $a_n = \frac{3}{2^n}$ and $a_{n+1} = \frac{1}{2^{n+1}}$, so $\frac{a_{n+1}}{a_n} = \frac{1}{6}$.</li>
            </ul>
            Just as in Example 18, taking $\varepsilon = \frac{1}{2} < \frac{1}{2}\left(\frac{3}{2} - \frac{1}{6}\right) = \frac{2}{3}$ shows no real number $L$ can satisfy both $\left|\frac{3}{2} - L\right| < \frac{1}{2}$ and $\left|\frac{1}{6} - L\right| < \frac{1}{2}$ (otherwise $\frac{4}{3} = \left|\frac{3}{2} - \frac{1}{6}\right| < 1$, contradiction). Hence $\lim_{n\to\infty}\frac{a_{n+1}}{a_n}$ does not exist. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever an exam gives $a \in [0, \infty)$ (closed bracket at $0$!), immediately check whether a theorem fails at the endpoint $a = 0$ — in 2023–24 Q2(a), that single closed bracket was the entire key to the 5-mark question.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 商法则（定理 12(c)）强制要求分母极限非零，因此 $a = 0$ 与 $a > 0$ 构成天然分水岭（与 2023–24 Q2(a) 官方考官反馈完全一致）。</p>
      <ol>
        <li><strong>情形 $a > 0$（结论成立）：</strong> 先按定义 13 确认移位数列 $a_{n+1} \to a$：任给 $\varepsilon > 0$，由 $a_n \to a$ 存在 $N \in \mathbb{N}$ 使 $n \ge N$ 时 $|a_n - a| < \varepsilon$，于是对一切 $n \ge N$ 有 $n + 1 > N$，从而 $|a_{n+1} - a| < \varepsilon$。因 $a_n > 0$ 且分母极限 $a \neq 0$，由定理 12(c) 得
        $$\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = \frac{\lim_{n\to\infty} a_{n+1}}{\lim_{n\to\infty} a_n} = \frac{a}{a} = 1.$$</li>
        <li><strong>情形 $a = 0$（原命题为假，给出两类反例）：</strong>
          <ul>
            <li><em>反例一（比值极限存在但不为 $1$）：</em> 取 $a_n = 3^{-n} > 0$。由例 26(ii)（$\lambda = \frac{1}{3}$）知 $a_n \to 0$，但对一切 $n \in \mathbb{N}$ 有
            $$\frac{a_{n+1}}{a_n} = \frac{3^{-(n+1)}}{3^{-n}} = \frac{1}{3} \to \frac{1}{3} \neq 1.$$</li>
            <li><em>反例二（比值极限不存在）：</em> 取 $a_n = \frac{2 + (-1)^n}{2^n}$。因 $2 + (-1)^n \in \{1, 3\}$，故 $0 < \frac{1}{2^n} \le a_n \le \frac{3}{2^n}$，由夹逼定理知 $a_n > 0$ 且 $a_n \to 0$。计算相邻项之比：
            <ul>
              <li>当 $n$ 为奇数时，$a_n = \frac{1}{2^n}$、$a_{n+1} = \frac{3}{2^{n+1}}$，故 $\frac{a_{n+1}}{a_n} = \frac{3}{2}$；</li>
              <li>当 $n$ 为偶数时，$a_n = \frac{3}{2^n}$、$a_{n+1} = \frac{1}{2^{n+1}}$，故 $\frac{a_{n+1}}{a_n} = \frac{1}{6}$。</li>
            </ul>
            仿照例 18 反证：若比值收敛于 $L \in \mathbb{R}$，取 $\varepsilon = \frac{1}{2}$ 将推出 $\frac{4}{3} = \left|\frac{3}{2} - \frac{1}{6}\right| \le \left|\frac{3}{2} - L\right| + \left|L - \frac{1}{6}\right| < 1$，矛盾！故比值极限不存在。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 读题时对闭区间端点 $a \in [0, \infty)$ 保持高度警觉——在 2023–24 Q2(a) 中，正是一个闭括号把 $a = 0$ 放进假设里，使整条命题由真变假。</p>`
    },
    {
      id: "sas-ch2-q12",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted Exercise · Sec. 2.4–2.5 Squeeze on Sums & Rigorous Factorial Bound (cf. 2024–25 Q2(e))",
      sourceTagZh: "改编例题 · 2.4–2.5 节和式夹逼与 100^n / n! 严格尾部放缩（对照 2024–25 Q2(e)）",
      questionEn: String.raw`<ol>
        <li>Using the Sandwich / Squeeze Theorem (Theorem 13), prove that
        $$\lim_{n\to\infty} \sum_{k=1}^{n} \frac{1}{\sqrt{n^2 + k}} = 1.$$</li>
        <li>Without citing Example 26(v) as a black box, prove rigorously via an explicit tail inequality and the Squeeze Theorem that
        $$\lim_{n\to\infty} \frac{100^n}{n!} = 0,$$
        and briefly explain why writing "$n!$ grows much faster than $100^n$" earns zero marks in J1SAS exams.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>利用夹逼定理（定理 13）证明：
        $$\lim_{n\to\infty} \sum_{k=1}^{n} \frac{1}{\sqrt{n^2 + k}} = 1.$$</li>
        <li>不直接套用例 26(v) 的结论，请通过显式尾部不等式与夹逼定理严格证明
        $$\lim_{n\to\infty} \frac{100^n}{n!} = 0,$$
        并简述为何在 J1SAS 考试中只写“$n!$ 比 $100^n$ 增长快得多”不能得分。</li>
      </ol>`,
      hintEn: String.raw`In Part 1, compare every summand against the smallest and largest terms in the sum to eliminate the index $k$. In Part 2, inspect the one-step ratio $a_{m+1}/a_m$, locate the turning index beyond which it stays bounded strictly below $1$, and bound the tail by a decaying geometric sequence.`,
      hintZh: String.raw`第 1 问把全部加数统一夹在最小项与最大项之间以消去求和指标 $k$；第 2 问考察相邻项比值 $a_{m+1}/a_m$，找到它开始严格小于 $1$ 的拐点下标，再用公比小于 $1$ 的等比数列压住尾部。`,
      answerShortEn: String.raw`(1) $\frac{n}{\sqrt{n^2+n}} \le \sum_{k=1}^{n} \frac{1}{\sqrt{n^2+k}} \le \frac{n}{\sqrt{n^2+1}}$, both $\to 1$; (2) for all $k \ge 0$, $0 < \frac{100^{100+k}}{(100+k)!} \le \frac{100^{100}}{100!}\left(\frac{100}{101}\right)^k \to 0$.`,
      answerShortZh: String.raw`(1) $\frac{n}{\sqrt{n^2+n}} \le \sum_{k=1}^{n} \frac{1}{\sqrt{n^2+k}} \le \frac{n}{\sqrt{n^2+1}}$，两端均趋于 $1$；(2) 对一切 $k \ge 0$ 有 $0 < \frac{100^{100+k}}{(100+k)!} \le \frac{100^{100}}{100!}\left(\frac{100}{101}\right)^k \to 0$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> In Part 1, bounding every summand by the extreme terms ($k = n$ and $k = 1$) collapses an $n$-term sum into a single fraction; in Part 2, splitting off the first $100$ factors traps the remaining tail under a geometric decay with ratio $\frac{100}{101} < 1$.</p>
      <ol>
        <li><strong>Proof of Part 1:</strong> For every $n \in \mathbb{N}$ and each $k \in \{1, 2, \dots, n\}$, we have $n^2 + 1 \le n^2 + k \le n^2 + n$, so taking reciprocals of positive square roots yields
        $$\frac{1}{\sqrt{n^2 + n}} \le \frac{1}{\sqrt{n^2 + k}} \le \frac{1}{\sqrt{n^2 + 1}}.$$
        Summing all $n$ terms over $k = 1, \dots, n$ and dividing numerator and denominator by $n > 0$ gives
        $$\frac{1}{\sqrt{1 + \frac{1}{n}}} = \frac{n}{\sqrt{n^2 + n}} \le \sum_{k=1}^{n}\frac{1}{\sqrt{n^2 + k}} \le \frac{n}{\sqrt{n^2 + 1}} = \frac{1}{\sqrt{1 + \frac{1}{n^2}}}.$$
        Since $0 \le \sqrt{1 + u_n} - 1 = \frac{u_n}{\sqrt{1 + u_n} + 1} \le \frac{u_n}{2} \to 0$ for both $u_n = \frac{1}{n}$ and $u_n = \frac{1}{n^2}$, both denominators converge to $1 \neq 0$. By Theorem 12(c), both outer bounds converge to $\frac{1}{1} = 1$, and by Theorem 13 (Sandwich Theorem), $\lim_{n\to\infty}\sum_{k=1}^{n}\frac{1}{\sqrt{n^2 + k}} = 1$.</li>
        <li><strong>Proof of Part 2:</strong> Define $a_n := \frac{100^n}{n!}$ ($n \in \mathbb{N}$). For every integer $m \ge 100$,
        $$\frac{a_{m+1}}{a_m} = \frac{100}{m + 1} \le \frac{100}{101}.$$
        Set $r := \frac{100}{101} \in (0, 1)$. Multiplying the ratio inequality $k$ times from $m = 100$ to $m = 100 + k - 1$ gives, for every integer $k \ge 0$,
        $$0 < a_{100 + k} \le a_{100}\, r^k = \frac{100^{100}}{100!}\left(\frac{100}{101}\right)^k.$$
        Since $a_{100}$ is a fixed positive constant and $0 < r < 1$, Example 26(ii) and Theorem 12(b) yield $a_{100} r^k \to 0$ as $k \to \infty$. By Theorem 13, $\lim_{k\to\infty} a_{100 + k} = 0$, and by index-shift invariance, $\lim_{n\to\infty} a_n = 0$.</li>
        <li><strong>Why hand-waving earns zero marks (2024–25 Q2(e) Feedback):</strong> Examiners explicitly warned on $\sum \frac{1000^n}{n!}$ that claiming "$n!$ grows much faster than $1000^n$" is <em>"too loose for getting marks."</em> Without an explicit inequality (above) or a formal test (like the Ratio Test for series), the slogan neither quantifies how fast the ratio decays nor establishes whether a corresponding sum converges. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Remember both power tools from this problem: "extreme-term squeezing" for $n$-term sums whose summands vary slightly with $k$, and "turning-point geometric comparison" ($N = [\mu] + 1$) for exponential-over-factorial ratios.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第 1 问用“首尾极值项夹逼”把 $n$ 项和收束为单一分式；第 2 问以 $N = 100$ 为拐点把前 100 项提为常数，用公比 $r = \frac{100}{101} < 1$ 的等比数列压住全部尾部。</p>
      <ol>
        <li><strong>第 1 问证明：</strong> 对一切 $n \in \mathbb{N}$ 与 $1 \le k \le n$，有 $n^2 + 1 \le n^2 + k \le n^2 + n$，开方取倒数得
        $$\frac{1}{\sqrt{n^2 + n}} \le \frac{1}{\sqrt{n^2 + k}} \le \frac{1}{\sqrt{n^2 + 1}}.$$
        对 $k = 1, \dots, n$ 求和后将分子分母同除以 $n > 0$：
        $$\frac{1}{\sqrt{1 + \frac{1}{n}}} = \frac{n}{\sqrt{n^2 + n}} \le \sum_{k=1}^{n}\frac{1}{\sqrt{n^2 + k}} \le \frac{n}{\sqrt{n^2 + 1}} = \frac{1}{\sqrt{1 + \frac{1}{n^2}}}.$$
        对 $u_n = \frac{1}{n}$ 及 $u_n = \frac{1}{n^2}$，由 $0 \le \sqrt{1 + u_n} - 1 = \frac{u_n}{\sqrt{1 + u_n} + 1} \le \frac{u_n}{2} \to 0$ 知两分母均趋于 $1 \neq 0$。由定理 12(c) 两端均收敛于 $1$，再由夹逼定理（定理 13）证得原和式极限为 $1$。</li>
        <li><strong>第 2 问证明：</strong> 记 $a_n := \frac{100^n}{n!}$。对一切 $m \ge 100$ 有 $\frac{a_{m+1}}{a_m} = \frac{100}{m + 1} \le \frac{100}{101}$。令 $r := \frac{100}{101} \in (0, 1)$，连乘 $k$ 步即得对所有 $k \ge 0$：
        $$0 < a_{100 + k} \le a_{100}\, r^k = \frac{100^{100}}{100!}\left(\frac{100}{101}\right)^k.$$
        因 $a_{100}$ 为固定正常数且 $0 < r < 1$，由例 26(ii) 与定理 12(b) 得 $a_{100} r^k \to 0$。由夹逼定理得 $\lim_{k\to\infty} a_{100 + k} = 0$，由下标平移不变性即得 $\lim_{n\to\infty} a_n = 0$。</li>
        <li><strong>为何口头表述不给分（2024–25 Q2(e) 反馈）：</strong> 考官针对 $\sum \frac{1000^n}{n!}$ 明确指出，仅声称“$n!$ 增长远快于 $1000^n$”过于松散不给分——缺乏定量不等式既无法构成数列极限证明，在级数题中更无法区分收敛与发散（通项趋零并不推级数收敛）。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 和式极限先看加数上下界能否“缩成同阶”，阶乘与指数竞争则永远锁定拐点 $N = [\mu] + 1$ 转化为等比衰减。</p>`
    },
    {
      id: "sas-ch2-q13",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted Exercise · Def. 14 & Ex. 26(v) Divergence of (n!)^(1/n) to ∞",
      sourceTagZh: "改编例题 · 定义 14 与例 26(v) 两种纯第 2 章证法证明 (n!)^(1/n) → +∞",
      questionEn: String.raw`<p>Unlike $n^{1/n} \to 1$ (Example 25), the geometric mean $(n!)^{1/n}$ of the first $n$ positive integers diverges to $\infty$. Prove $\lim_{n\to\infty} (n!)^{1/n} = \infty$ in <strong>two independent ways</strong> using only Chapter 2 tools:</p>
      <ol>
        <li><strong>Method 1 (Algebraic pairing + Definition 14):</strong> Show that $k(n + 1 - k) \ge n$ for all integers $1 \le k \le n$, deduce $(n!)^2 \ge n^n$ (hence $(n!)^{1/n} \ge \sqrt{n}$), and conclude $(n!)^{1/n} \to \infty$ directly from Definition 14.</li>
        <li><strong>Method 2 (Three-line proof from Example 26(v)):</strong> Using $\lim_{n\to\infty}\frac{\lambda^n}{n!} = 0$ for every $\lambda \in \mathbb{R}$, deduce $(n!)^{1/n} \to \infty$ directly from Definition 14.</li>
      </ol>`,
      questionZh: String.raw`<p>与 $n^{1/n} \to 1$（例 25）截然不同，前 $n$ 个自然数的几何平均 $(n!)^{1/n}$ 发散至 $+\infty$。请仅用第 2 章工具，用<strong>两种独立方法</strong>证明 $\lim_{n\to\infty} (n!)^{1/n} = \infty$：</p>
      <ol>
        <li><strong>方法一（首尾配对 + 定义 14）：</strong> 证明对一切整数 $1 \le k \le n$ 均有 $k(n + 1 - k) \ge n$，由此推出 $(n!)^2 \ge n^n$（即 $(n!)^{1/n} \ge \sqrt{n}$），再直接按定义 14 证明 $(n!)^{1/n} \to \infty$。</li>
        <li><strong>方法二（巧用例 26(v) 三行速证）：</strong> 利用对一切 $\lambda \in \mathbb{R}$ 均有 $\lim_{n\to\infty}\frac{\lambda^n}{n!} = 0$，直接由定义 14 推出 $(n!)^{1/n} \to \infty$。</li>
      </ol>`,
      hintEn: String.raw`In Method 1, check the sign of $k(n + 1 - k) - n$ for $1 \le k \le n$ by factoring, then pair the forward and reversed products of $n!$. In Method 2, translate the Definition 14 goal $(n!)^{1/n} > M$ into a ratio inequality comparing $M^n$ and $n!$.`,
      hintZh: String.raw`方法一通过因式分解判断 $k(n + 1 - k) - n$ 在 $1 \le k \le n$ 上的符号，再将正序与倒序的 $n!$ 逐项配对相乘；方法二把定义 14 的目标 $(n!)^{1/n} > M$ 改写为比较 $M^n$ 与 $n!$ 的比值不等式。`,
      answerShortEn: String.raw`Method 1: $(n!)^2 = \prod_{k=1}^n k(n+1-k) \ge n^n \implies (n!)^{1/n} \ge \sqrt{n} > M$ for $n \ge [M^2] + 1$. Method 2: $\frac{M^n}{n!} \to 0 \implies \frac{M^n}{n!} < 1$ for $n \ge N \implies (n!)^{1/n} > M$.`,
      answerShortZh: String.raw`方法一：$(n!)^2 = \prod_{k=1}^n k(n+1-k) \ge n^n \implies (n!)^{1/n} \ge \sqrt{n} > M$（取 $N = [M^2] + 1$）；方法二：由 $\frac{M^n}{n!} \to 0$ 取 $\varepsilon = 1$ 得 $n \ge N$ 时 $n! > M^n \implies (n!)^{1/n} > M$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Showing $(n!)^{1/n} > M$ is equivalent to showing $n! > M^n$ — which follows either from the elementary pairing bound $(n!)^2 \ge n^n$ or immediately from Example 26(v) with $\lambda = M$.</p>
      <ol>
        <li><strong>Method 1 (Pairing inequality + Definition 14):</strong>
          <ul>
            <li>For any integer $k$ with $1 \le k \le n$, both $k - 1 \ge 0$ and $n - k \ge 0$, so
            $$k(n + 1 - k) - n = kn + k - k^2 - n = (k - 1)(n - k) \ge 0 \implies k(n + 1 - k) \ge n.$$</li>
            <li>Multiplying all $n$ factors as $k$ runs from $1$ to $n$ pairs $1 \cdot 2 \cdots n$ with $n \cdots 2 \cdot 1$:
            $$(n!)^2 = \left(\prod_{k=1}^{n} k\right)\!\left(\prod_{k=1}^{n}(n + 1 - k)\right) = \prod_{k=1}^{n} k(n + 1 - k) \ge \prod_{k=1}^{n} n = n^n.$$</li>
            <li>Taking positive $(2n)$th roots gives $(n!)^{1/n} \ge \sqrt{n}$ for every $n \in \mathbb{N}$.</li>
            <li>Now let $M > 0$ be arbitrary, and set $N := [M^2] + 1 \in \mathbb{N}$. For every $n \ge N$, $n > M^2$, so $(n!)^{1/n} \ge \sqrt{n} > M$. By Definition 14, $(n!)^{1/n} \to \infty$.</li>
          </ul>
        </li>
        <li><strong>Method 2 (Three-line proof from Example 26(v)):</strong>
          <ul>
            <li>Let $M > 0$ be arbitrary. Applying Example 26(v) with $\lambda = M$ gives $\lim_{n\to\infty}\frac{M^n}{n!} = 0$.</li>
            <li>Taking $\varepsilon = 1$ in Definition 13 yields $N \in \mathbb{N}$ such that $\left|\frac{M^n}{n!} - 0\right| = \frac{M^n}{n!} < 1$ for all $n \ge N$.</li>
            <li>Rearranging gives $n! > M^n$, and taking positive $n$th roots yields $(n!)^{1/n} > M$ for all $n \ge N$. By Definition 14, $(n!)^{1/n} \to \infty$. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Method 1 gives an explicit closed-form $N(M) = [M^2] + 1$ with zero prerequisites; Method 2 showcases how every null sequence of the form $M^n / c_n \to 0$ immediately proves $c_n^{1/n} \to \infty$. <em>(Preview of Ch. 3 &amp; 2024–25 Q1(g): in fact $(n!)^{1/n}$ grows linearly like $n/e$, because $\frac{n}{(n!)^{1/n}} \to e$!)</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 要证 $(n!)^{1/n} > M$ 本质上就是证 $n! > M^n$——既可用首尾配对导出 $(n!)^2 \ge n^n$，也可直接用例 26(v) 的 $\frac{M^n}{n!} \to 0$ 一步击穿。</p>
      <ol>
        <li><strong>方法一（首尾配对 + 定义 14）：</strong>
          <ul>
            <li>对任意 $1 \le k \le n$，因 $k - 1 \ge 0$ 且 $n - k \ge 0$，有
            $$k(n + 1 - k) - n = (k - 1)(n - k) \ge 0 \implies k(n + 1 - k) \ge n.$$</li>
            <li>将 $n!$ 正序与倒序相乘并逐项配对：
            $$(n!)^2 = \prod_{k=1}^{n} k(n + 1 - k) \ge \prod_{k=1}^{n} n = n^n.$$</li>
            <li>两边取正的 $2n$ 次方根，得 $(n!)^{1/n} \ge \sqrt{n}\ (\forall n \in \mathbb{N})$。</li>
            <li>任给 $M > 0$，取 $N := [M^2] + 1 \in \mathbb{N}$。当 $n \ge N$ 时 $n > M^2$，故 $(n!)^{1/n} \ge \sqrt{n} > M$。由定义 14 即证 $(n!)^{1/n} \to \infty$。</li>
          </ul>
        </li>
        <li><strong>方法二（由例 26(v) 三行速证）：</strong>
          <ul>
            <li>任给 $M > 0$，在例 26(v) 中令 $\lambda = M$ 得 $\lim_{n\to\infty}\frac{M^n}{n!} = 0$。</li>
            <li>在定义 13 中取 $\varepsilon = 1$，存在 $N \in \mathbb{N}$ 使得对一切 $n \ge N$ 有 $\frac{M^n}{n!} < 1$。</li>
            <li>移项得 $n! > M^n$，两边开正 $n$ 次方根即得 $(n!)^{1/n} > M\ (\forall n \ge N)$。由定义 14 证毕 $(n!)^{1/n} \to \infty$。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 方法一不借助任何引理即给出显式 $N(M) = [M^2] + 1$；方法二揭示了一个通法：只要对一切 $M > 0$ 有 $M^n / c_n \to 0$，立得 $c_n^{1/n} \to \infty$。<em>（第 3 章预告：2024–25 Q1(g) 将更精确地证明 $\frac{n}{(n!)^{1/n}} \to e$，即 $(n!)^{1/n}$ 实际上按 $n/e$ 线性增长。）</em></p>`
    },
    {
      id: "sas-ch2-q14",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted Exercise · Def. 13 & Lemma 3 Square-Root Limit Without Continuity",
      sourceTagZh: "改编例题 · 定义 13 与引理 3 禁用连续性证明 √(a_n) → √a（含 a = 0 边界）",
      questionEn: String.raw`<p><strong>Without assuming the continuity of $\sqrt{x}$ on $[0, \infty)$:</strong></p>
      <ol>
        <li>Suppose $\{a_n\}$ satisfies $a_n \ge 0$ for all $n \in \mathbb{N}$ and converges to $a \in \mathbb{R}$. First justify why $\sqrt{a}$ is well-defined, and then prove directly from Definition 13 that $\lim_{n\to\infty} \sqrt{a_n} = \sqrt{a}$ (handling both $a = 0$ and $a > 0$ carefully!).</li>
        <li>Using Part 1, Example 26(i), and Theorem 12, rigorously compute
        $$\lim_{n\to\infty}\left(\sqrt{n + \sqrt{n}} - \sqrt{n}\right).$$</li>
      </ol>`,
      questionZh: String.raw`<p><strong>在不假设函数 $\sqrt{x}$ 在 $[0, \infty)$ 上连续的前提下：</strong></p>
      <ol>
        <li>设数列 $\{a_n\}$ 满足 $a_n \ge 0\ (\forall n \in \mathbb{N})$ 且收敛于 $a \in \mathbb{R}$。先说明为何 $\sqrt{a}$ 有定义，再直接按定义 13 证明 $\lim_{n\to\infty} \sqrt{a_n} = \sqrt{a}$（注意区分 $a = 0$ 与 $a > 0$ 两种情形）。</li>
        <li>结合第 1 问、例 26(i) 与定理 12，严格计算
        $$\lim_{n\to\infty}\left(\sqrt{n + \sqrt{n}} - \sqrt{n}\right).$$</li>
      </ol>`,
      hintEn: String.raw`In Part 1, first use an order-preservation result from Section 2.4 to ensure $a \ge 0$; then treat $a = 0$ directly by squaring the target inequality, and handle $a > 0$ via conjugate rationalization. In Part 2, rationalize the difference before dividing by the dominant radical.`,
      hintZh: String.raw`第 1 问先用 2.4 节的保序结论保证 $a \ge 0$，随后对 $a = 0$ 直接平方化简、对 $a > 0$ 通过分子有理化与分母下界放缩；第 2 问先共轭有理化再同除以主导根式。`,
      answerShortEn: String.raw`(1) $a \ge 0$ by Lemma 3; for $a = 0$ take $a_n < \varepsilon^2$, for $a > 0$ take $|a_n - a| < \varepsilon\sqrt{a}$. (2) $\frac{1}{2}$.`,
      answerShortZh: String.raw`(1) 由引理 3 得 $a \ge 0$，$a = 0$ 取容差 $\varepsilon^2$，$a > 0$ 取容差 $\varepsilon\sqrt{a}$；(2) $\frac{1}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Lemma 3 ensures $a \ge 0$ so $\sqrt{a}$ exists; splitting into $a = 0$ (where dividing by $\sqrt{a}$ would fail!) and $a > 0$ (where conjugate rationalization gives denominator $\ge \sqrt{a} > 0$) completes the direct $\varepsilon$–$N$ proof.</p>
      <ol>
        <li><strong>Proof of Part 1 ($\sqrt{a_n} \to \sqrt{a}$):</strong>
          <ul>
            <li><em>Well-definedness of $\sqrt{a}$:</em> Since $a_n \ge 0$ for all $n \in \mathbb{N}$ and $a_n \to a$, Lemma 3 yields $a \ge 0$, so $\sqrt{a} \in [0, \infty)$ is well-defined.</li>
            <li><em>Case 1 ($a = 0$):</em> Fix $\varepsilon > 0$. Then $\varepsilon^2 > 0$. Since $a_n \to 0$, Definition 13 yields $N \in \mathbb{N}$ such that $|a_n - 0| = a_n < \varepsilon^2$ for all $n \ge N$. Taking nonnegative square roots gives $|\sqrt{a_n} - 0| = \sqrt{a_n} < \varepsilon$ for all $n \ge N$.</li>
            <li><em>Case 2 ($a > 0$):</em> Fix $\varepsilon > 0$. Then $\varepsilon\sqrt{a} > 0$. Since $a_n \to a$, Definition 13 yields $N \in \mathbb{N}$ such that $|a_n - a| < \varepsilon\sqrt{a}$ for all $n \ge N$. Using $\sqrt{a_n} + \sqrt{a} \ge \sqrt{a} > 0$, rationalizing gives for all $n \ge N$:
            $$\big|\sqrt{a_n} - \sqrt{a}\big| = \frac{|a_n - a|}{\sqrt{a_n} + \sqrt{a}} \le \frac{|a_n - a|}{\sqrt{a}} < \frac{\varepsilon\sqrt{a}}{\sqrt{a}} = \varepsilon.$$</li>
            <li>In both cases, $\lim_{n\to\infty}\sqrt{a_n} = \sqrt{a}$ by Definition 13.</li>
          </ul>
        </li>
        <li><strong>Computation of Part 2:</strong> Multiplying top and bottom by the conjugate $\sqrt{n + \sqrt{n}} + \sqrt{n} > 0$ and then dividing numerator and denominator by $\sqrt{n} > 0$ gives
        $$\sqrt{n + \sqrt{n}} - \sqrt{n} = \frac{(n + \sqrt{n}) - n}{\sqrt{n + \sqrt{n}} + \sqrt{n}} = \frac{\sqrt{n}}{\sqrt{n + \sqrt{n}} + \sqrt{n}} = \frac{1}{\sqrt{1 + \frac{1}{\sqrt{n}}} + 1}.$$
        By Example 26(i) with $s = \frac{1}{2} > 0$, $\frac{1}{\sqrt{n}} \to 0$, so $1 + \frac{1}{\sqrt{n}} \to 1$ by Theorem 12(a). Applying Part 1 yields $\sqrt{1 + \frac{1}{\sqrt{n}}} \to \sqrt{1} = 1$. Finally, Theorem 12(a) and (c) (denominator limit $1 + 1 = 2 \neq 0$) give
        $$\lim_{n\to\infty}\left(\sqrt{n + \sqrt{n}} - \sqrt{n}\right) = \frac{1}{1 + 1} = \frac{1}{2}. \quad \square$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Compare this with <code>sas-ch2-ex5</code> (2023–24 Q2(b), $e^{a_n} \to e^a$): whenever continuity is forbidden, always check boundary points like $a = 0$ separately! <em>(Bonus unified bound: in fact $\big|\sqrt{x} - \sqrt{y}\big| \le \sqrt{|x - y|}$ holds for all $x, y \ge 0$ since $(\sqrt{x}-\sqrt{y})^2 \le |\sqrt{x}-\sqrt{y}|(\sqrt{x}+\sqrt{y}) = |x - y|$, which handles $a = 0$ and $a > 0$ simultaneously with tolerance $\varepsilon^2$!)</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先用引理 3 确保 $\sqrt{a}$ 有意义；再针对 $a = 0$（不可除以 $\sqrt{a}$）与 $a > 0$（共轭有理化分母有正下界 $\sqrt{a}$）分别完成直接 $\varepsilon$–$N$ 证明。</p>
      <ol>
        <li><strong>第 1 问证明（$\sqrt{a_n} \to \sqrt{a}$）：</strong>
          <ul>
            <li><em>说明 $\sqrt{a}$ 有定义：</em> 因 $a_n \ge 0\ (\forall n \in \mathbb{N})$ 且 $a_n \to a$，由引理 3 得 $a \ge 0$，故 $\sqrt{a} \in [0, \infty)$ 有定义。</li>
            <li><em>情形 1（$a = 0$）：</em> 任给 $\varepsilon > 0$，则 $\varepsilon^2 > 0$。由 $a_n \to 0$ 及定义 13，存在 $N \in \mathbb{N}$ 使 $n \ge N$ 时 $0 \le a_n < \varepsilon^2$，开非负平方根即得 $|\sqrt{a_n} - 0| = \sqrt{a_n} < \varepsilon$。</li>
            <li><em>情形 2（$a > 0$）：</em> 任给 $\varepsilon > 0$，则 $\varepsilon\sqrt{a} > 0$。由 $a_n \to a$ 及定义 13，存在 $N \in \mathbb{N}$ 使 $n \ge N$ 时 $|a_n - a| < \varepsilon\sqrt{a}$。利用 $\sqrt{a_n} + \sqrt{a} \ge \sqrt{a} > 0$ 有理化得：对一切 $n \ge N$，
            $$\big|\sqrt{a_n} - \sqrt{a}\big| = \frac{|a_n - a|}{\sqrt{a_n} + \sqrt{a}} \le \frac{|a_n - a|}{\sqrt{a}} < \frac{\varepsilon\sqrt{a}}{\sqrt{a}} = \varepsilon.$$</li>
            <li>综上，由定义 13 证得 $\lim_{n\to\infty}\sqrt{a_n} = \sqrt{a}$。</li>
          </ul>
        </li>
        <li><strong>第 2 问计算：</strong> 分子分母同乘共轭式 $\sqrt{n + \sqrt{n}} + \sqrt{n} > 0$，再同除以 $\sqrt{n} > 0$：
        $$\sqrt{n + \sqrt{n}} - \sqrt{n} = \frac{\sqrt{n}}{\sqrt{n + \sqrt{n}} + \sqrt{n}} = \frac{1}{\sqrt{1 + \frac{1}{\sqrt{n}}} + 1}.$$
        由例 26(i)（$s = \frac{1}{2} > 0$）知 $\frac{1}{\sqrt{n}} \to 0$，由定理 12(a) 知 $1 + \frac{1}{\sqrt{n}} \to 1$，由第 1 问得 $\sqrt{1 + \frac{1}{\sqrt{n}}} \to \sqrt{1} = 1$；最后由定理 12(a),(c)（分母极限 $2 \neq 0$）得
        $$\lim_{n\to\infty}\left(\sqrt{n + \sqrt{n}} - \sqrt{n}\right) = \frac{1}{1 + 1} = \frac{1}{2}. \quad \square$$</li>
      </ol>
      <p><strong>方法总结：</strong> 与 <code>sas-ch2-ex5</code>（2023–24 Q2(b)，禁用 $e^x$ 连续性）形成完美姊妹题：凡禁用连续性时，务必警惕 $a = 0$ 这类分母退化边界。<em>（附统一不等式技巧：对一切 $x, y \ge 0$ 恒有 $|\sqrt{x} - \sqrt{y}| \le \sqrt{|x - y|}$，只需一次申请容差 $\varepsilon^2$ 即可同时覆盖 $a = 0$ 与 $a > 0$！）</em></p>`
    }
  ]
};

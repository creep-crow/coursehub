/* Course: sas | ch4_series_foundations.js — Notes Chapter 3, Sections 3.1–3.5 (pp. 29–37) + Summation by Parts */
CourseHub.data("sas").ch4 = {
  id: "ch4",
  number: "Chapter 4",
  titleEn: "Infinite Series I: Partial Sums, Absolute Convergence, Rearrangement & Cauchy Product",
  titleZh: "第 4 章：无穷级数基础、绝对收敛、重排与柯西乘积",
  subtitleEn: "Partial sums and series convergence (Def. 20), linearity & null test, comparison and limit comparison tests (Thm. 23–25), geometric, telescoping & p-harmonic benchmarks, associative law (Thm. 26), absolute vs. conditional convergence (Thm. 27, Def. 21–22), Dirichlet & Riemann rearrangement theorems (Thm. 28–29), Cauchy product (Thm. 30, Def. 23, Mertens & Abel), and Abel summation by parts.",
  subtitleZh: "部分和与级数收敛定义（定义 20）、线性性与项趋零判别法、比较与极限比较判别法（定理 23–25）、等比/裂项与 p-调和基准级数、级数结合律（定理 26）、绝对收敛与条件收敛（定理 27、定义 21–22）、狄利克雷与黎曼重排定理（定理 28–29）、柯西乘积（定理 30、定义 23、Mertens 与 Abel 定理）及阿贝尔分部求和。",
  examWeight: "核心必考（约 10–15/50 分 · 2024–25 Q2a/b/c/d/g & 2025–26 Q2a/b/g）",
  keyTakeaways: [
    {
      en: "A series $\\sum_{k=1}^\\infty a_k$ converges if and only if its sequence of partial sums $\\{s_n\\}$ ($s_n = \\sum_{k=1}^n a_k$) converges to a finite real limit (Def. 20, p. 29). Convergence implies $a_k \\to 0$ (Null Test), but $a_k \\to 0$ does NOT imply convergence (harmonic series Ex. 36), and two sub-series having unequal sums does NOT imply divergence ($a_n = (1/2)^n$, 2025–26 Q2b).",
      zh: "级数 $\\sum_{k=1}^\\infty a_k$ 收敛当且仅当其部分和数列 $\\{s_n\\}$（$s_n = \\sum_{k=1}^n a_k$）收敛于有限实数（定义 20，p. 29）。收敛必有 $a_k \\to 0$（项趋零判别法），但其逆不成立（调和级数例 36）；且两个子级数之和不等不能推出原级数发散（反例 $a_n = (1/2)^n$，2025–26 Q2b 考官反馈）。"
    },
    {
      en: "Know exact sums and comparison benchmarks cold: geometric series $\\sum_{k=0}^\\infty r^k = \\frac{1}{1-r}$ for $|r| < 1$ (watch the starting index! 2024–25 Q2b, 2025–26 Q2a), telescoping partial fractions (Ex. 34, 2024–25 Q2c), Comparison & Limit Comparison Tests (Thm. 23–24), Tail Invariance (Thm. 25), and $p$-harmonic series $\\sum_{k=1}^\\infty \\frac{1}{k^p}$ converging iff $p > 1$ (Ex. 38).",
      zh: "熟记精确求和与比较基准：等比级数 $\\sum_{k=0}^\\infty r^k = \\frac{1}{1-r}$（$|r|<1$，务必核对起始指标！2024–25 Q2b、2025–26 Q2a）、裂项部分分式求和（例 34、2024–25 Q2c）、比较与极限比较判别法（定理 23–24）、尾部不变性（定理 25）以及 $p$-调和级数 $\\sum_{k=1}^\\infty \\frac{1}{k^p}$ 收敛当且仅当 $p > 1$（例 38）。"
    },
    {
      en: "Grouping terms (inserting parentheses) extracts a subsequence $S_i = s_{n_i}$ of partial sums. The associative law holds for nonnegative series and for convergent series (Thm. 26), but fails for oscillatory divergent series such as $\\sum_{k=1}^\\infty (-1)^{k-1}$; removing brackets from a convergent grouped series is invalid without extra justification.",
      zh: "给级数加括号分组相当于抽取部分和数列的子列 $S_i = s_{n_i}$。结合律对非负项级数与收敛级数成立（定理 26），但对振荡发散级数如 $\\sum_{k=1}^\\infty (-1)^{k-1}$ 失效；反之，从收敛的分组级数中拆去括号在缺乏额外条件时并不合法。"
    },
    {
      en: "Absolute convergence ($\\sum |a_k|$ converges) implies convergence (Thm. 27) and is equivalent to both $\\sum a_n^+$ and $\\sum a_n^-$ converging. Under absolute convergence, every rearrangement converges absolutely to the same sum (Dirichlet, Thm. 28); under conditional convergence, both $\\sum a_n^+ = \\infty$ and $\\sum a_n^- = \\infty$, and rearrangements can hit any $\\gamma \\in [-\\infty, \\infty]$ (Riemann, Thm. 29; Ex. 40).",
      zh: "绝对收敛（$\\sum |a_k|$ 收敛）必蕴含收敛（定理 27），且等价于正部级数 $\\sum a_n^+$ 与负部级数 $\\sum a_n^-$ 同时收敛。绝对收敛级数任意重排仍绝对收敛于原和（狄利克雷定理 28）；条件收敛级数的正负部级数均发散至 $\\infty$，可通过重排收敛至任意 $\\gamma \\in [-\\infty, \\infty]$（黎曼定理 29、例 40）。"
    },
    {
      en: "For 1-indexed series, the Cauchy product is $\\sum_{n=2}^\\infty \\sum_{k=1}^{n-1} a_k b_{n-k}$ (Def. 23, p. 37): two absolutely convergent series multiply cleanly in any enumeration order (Cauchy, Thm. 30; weakened to one absolute by Mertens), whereas two conditionally convergent series can have a divergent Cauchy product (Ex. 41 / 2024–25 Q2g). For termwise products $u_n v_n$, Abel Summation by Parts yields $\\sum_{n=1}^N n(a_n - a_{n+1}) = \\sum_{n=1}^N a_n - N a_{N+1}$ (2025–26 Q2g).",
      zh: "对于从 $1$ 起标的级数，柯西乘积定义为 $\\sum_{n=2}^\\infty \\sum_{k=1}^{n-1} a_k b_{n-k}$（定义 23，p. 37）：两绝对收敛级数按任意双射次序相乘均绝对收敛于原和之积（柯西定理 30；Mertens 放宽至至少一个绝对收敛），但两条件收敛级数的柯西乘积可能发散（例 41 / 2024–25 Q2g）。处理逐项乘积 $u_n v_n$ 时，阿贝尔分部求和给出 $\\sum_{n=1}^N n(a_n - a_{n+1}) = \\sum_{n=1}^N a_n - N a_{N+1}$（2025–26 Q2g）。"
    }
  ],
  sections: [
    {
      id: "3.1",
      titleEn: "3.1 Partial Sums, Elementary Properties, Null Test & Comparison Tests (Notes pp. 29–32)",
      titleZh: "3.1 部分和与级数收敛定义、基本性质、项趋零判别法与比较判别法（讲义 pp. 29–32）",
      intuition: {
        en: String.raw`<p>Imagine walking across a 1-metre room by covering $\frac{1}{2}$ m, then $\frac{1}{4}$ m, then $\frac{1}{8}$ m, and so on. You take infinitely many steps, yet the cumulative distances $\frac{1}{2}, \frac{3}{4}, \frac{7}{8}, \dots$ approach $1$ m smoothly. By contrast, taking steps of length $1, \frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots$ still shrinks each step toward $0$, yet the total distance grows without bound past every milestone.</p>
        <p>Why do these two shrinking-step journeys behave so differently? Because an infinite series is <strong>not</strong> an infinite edition of finite addition—it is defined strictly as the limit of its sequence of finite <strong>partial sums</strong> $\{s_n\}$. Every property in Chapter 4 (linearity, comparison, grouping, rearrangement, multiplication) is ultimately a statement about the sequence $\{s_n\}$ built from Chapters 2–3.</p>`,
        zh: String.raw`<p>设想穿过一间 $1$ 米宽的房间：第一步走 $\frac{1}{2}$ 米，第二步走 $\frac{1}{4}$ 米，第三步走 $\frac{1}{8}$ 米，如此无限走下去。虽然走了无穷多步，累计路程 $\frac{1}{2}, \frac{3}{4}, \frac{7}{8}, \dots$ 却平稳逼近 $1$ 米。相反，若每步长度改为 $1, \frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots$，步长同样趋向于 $0$，累计路程却能缓慢突破任何有限距离，直奔无穷。</p>
        <p>为什么同样是步长趋零的无穷累加，结局截然相反？因为无穷级数并不是“把有限加法做无穷次”，它的唯一严格定义是<strong>部分和数列（sequence of partial sums）</strong> $\{s_n\}$ 的极限。本章所有核心法则——线性运算、比较判别、加括号分组、重排与柯西乘积——本质上都是把第 2–3 章的数列极限定理翻译到 $\{s_n\}$ 上。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 20 & Elementary Properties (Partial Sums, Series Convergence, Linearity & Null Test, Notes p. 29)",
          labelZh: "定义 20 与基本性质（部分和、级数敛散性、线性运算法则与项趋零判别法，讲义 p. 29）",
          contentEn: String.raw`<p>Let $\{a_k\}_{k=1}^\infty$ be a sequence of real numbers (with $\mathbb{N} := \{1, 2, 3, \dots\}$). Define the sequence of <strong>partial sums</strong> $\{s_n\}_{n=1}^\infty$ by</p>
          $$s_n := \sum_{k=1}^{n} a_k = a_1 + a_2 + \cdots + a_n \qquad (n \in \mathbb{N}),$$
          <p>and denote the corresponding infinite <strong>series</strong> by $\sum_{k=1}^\infty a_k$.</p>
          <ul>
            <li><strong>Definition 20 (Convergent and Divergent Series, p. 29):</strong> The series $\sum_{k=1}^\infty a_k$ <strong>converges</strong> if the sequence of partial sums $\{s_n\}$ converges (to a finite real number); otherwise it is <strong>divergent</strong>. It <strong>diverges to $\infty$</strong> (resp. $-\infty$) if $\{s_n\}$ diverges to $\infty$ (resp. $-\infty$). We write $\sum_{k=1}^\infty a_k = c$ if $\lim_{n\to\infty} s_n = c \in [-\infty, \infty]$, and call $c$ the <strong>value</strong> of the series.</li>
            <li><strong>Five Elementary Properties (Sec. 3.1.1, p. 29):</strong>
              <ol>
                <li><em>Uniqueness:</em> If $\sum_{k=1}^\infty a_k$ converges, its value is unique.</li>
                <li><em>Termwise Sum:</em> If $\sum_{k=1}^\infty a_k$ and $\sum_{k=1}^\infty b_k$ converge, then $\sum_{k=1}^\infty (a_k + b_k)$ converges to $\sum_{k=1}^\infty a_k + \sum_{k=1}^\infty b_k$.</li>
                <li><em>Scalar Multiple:</em> For any $c \in \mathbb{R}$, if $\sum_{k=1}^\infty a_k$ converges, then $\sum_{k=1}^\infty c a_k$ converges to $c \sum_{k=1}^\infty a_k$.</li>
                <li><em>Nonnegative Dichotomy:</em> If $a_k \ge 0$ for all $k \in \mathbb{N}$, then $\{s_n\}$ is non-decreasing, so $\sum_{k=1}^\infty a_k$ either converges (iff $\{s_n\}$ is bounded above) or diverges to $\infty$.</li>
                <li><em>Null Test (Divergence Test):</em> If $\sum_{k=1}^\infty a_k$ converges, then $\lim_{k\to\infty} a_k = 0$. Equivalently (contrapositive): if $a_k \not\to 0$, then $\sum_{k=1}^\infty a_k$ <strong>diverges</strong>.</li>
              </ol>
            </li>
          </ul>`,
          contentZh: String.raw`<p>设 $\{a_k\}_{k=1}^\infty$ 为实数列（按本课约定 $\mathbb{N} := \{1, 2, 3, \dots\}$）。构造其<strong>部分和数列（partial sums）</strong> $\{s_n\}_{n=1}^\infty$：</p>
          $$s_n := \sum_{k=1}^{n} a_k = a_1 + a_2 + \cdots + a_n \qquad (n \in \mathbb{N}),$$
          <p>并将对应的无穷<strong>级数（series）</strong>记为 $\sum_{k=1}^\infty a_k$。</p>
          <ul>
            <li><strong>定义 20（收敛级数与发散级数，p. 29）：</strong> 若部分和数列 $\{s_n\}$ 收敛（至某个有限实数），则称级数 $\sum_{k=1}^\infty a_k$ <strong>收敛（converges）</strong>；否则称其<strong>发散（divergent）</strong>。若 $\{s_n\}$ 发散至 $\infty$（或 $-\infty$），则称该级数发散至 $\infty$（或 $-\infty$）。当 $\lim_{n\to\infty} s_n = c \in [-\infty, \infty]$ 时，记 $\sum_{k=1}^\infty a_k = c$，并称 $c$ 为级数的<strong>值（value）</strong>。</li>
            <li><strong>五条基本性质（第 3.1.1 节，p. 29）：</strong>
              <ol>
                <li><em>和的唯一性：</em> 若 $\sum_{k=1}^\infty a_k$ 收敛，则其值唯一。</li>
                <li><em>逐项相加：</em> 若 $\sum_{k=1}^\infty a_k$ 与 $\sum_{k=1}^\infty b_k$ 均收敛，则 $\sum_{k=1}^\infty (a_k + b_k)$ 收敛且等于 $\sum_{k=1}^\infty a_k + \sum_{k=1}^\infty b_k$。</li>
                <li><em>数乘齐次性：</em> 对任意 $c \in \mathbb{R}$，若 $\sum_{k=1}^\infty a_k$ 收敛，则 $\sum_{k=1}^\infty c a_k$ 收敛且等于 $c\sum_{k=1}^\infty a_k$。</li>
                <li><em>非负项二分法：</em> 若 $a_k \ge 0$ 对一切 $k \in \mathbb{N}$ 成立，则 $\{s_n\}$ 非减，故 $\sum_{k=1}^\infty a_k$ 要么收敛（当且仅当 $\{s_n\}$ 有上界），要么发散至 $\infty$。</li>
                <li><em>项趋零判别法（发散判别法，Null Test）：</em> 若 $\sum_{k=1}^\infty a_k$ 收敛，则必有 $\lim_{k\to\infty} a_k = 0$。其逆否命题更常用：若 $\{a_k\}$ 不收敛于 $0$，则 $\sum_{k=1}^\infty a_k$ 必<strong>发散</strong>。</li>
              </ol>
            </li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Elementary Properties 1–5 (Notes p. 29):</strong></p>
          <ol>
            <li><strong>Uniqueness and Linearity (Properties 1–3):</strong> Let $s_n = \sum_{k=1}^n a_k$ and $t_n = \sum_{k=1}^n b_k$. The partial sums of $\sum (a_k + b_k)$ and $\sum c a_k$ are $s_n + t_n$ and $c s_n$. Uniqueness (Theorem 10) and Algebra of Limits (Theorem 12) for sequences immediately give Properties 1–3.</li>
            <li><strong>Nonnegative Dichotomy (Property 4):</strong> When $a_k \ge 0$, we have $s_{n+1} - s_n = a_{n+1} \ge 0$ for all $n \in \mathbb{N}$, so $\{s_n\}$ is non-decreasing. If $\{s_n\}$ is bounded above, it converges by the Monotone Convergence Theorem (Theorem 14). If $\{s_n\}$ is not bounded above, then for every $M \in \mathbb{R}$ there exists $N \in \mathbb{N}$ with $s_N > M$; by monotonicity, $s_n \ge s_N > M$ for all $n \ge N$, so $s_n \to \infty$.</li>
            <li><strong>Null Test (Property 5):</strong> Suppose $\sum_{k=1}^\infty a_k = C \in \mathbb{R}$, meaning $\lim_{n\to\infty} s_n = C$. Since $\{s_{n-1}\}_{n \ge 2}$ is a shifted copy (subsequence) of $\{s_n\}$, we also have $\lim_{n\to\infty} s_{n-1} = C$. Expressing the $n$th term as a difference of consecutive partial sums for $n \ge 2$ gives
            $$\lim_{n\to\infty} a_n = \lim_{n\to\infty} (s_n - s_{n-1}) = \lim_{n\to\infty} s_n - \lim_{n\to\infty} s_{n-1} = C - C = 0.$$
            Taking the contrapositive yields the Null Test: $a_k \not\to 0 \implies \sum_{k=1}^\infty a_k$ diverges. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>五条基本性质证明（讲义 p. 29）：</strong></p>
          <ol>
            <li><strong>唯一性与线性法则（性质 1–3）：</strong> 记 $s_n = \sum_{k=1}^n a_k$，$t_n = \sum_{k=1}^n b_k$。级数 $\sum (a_k + b_k)$ 与 $\sum c a_k$ 的部分和分别为 $s_n + t_n$ 与 $c s_n$。直接应用数列极限的唯一性（定理 10）与四则运算法则（定理 12）即得性质 1–3。</li>
            <li><strong>非负项二分法（性质 4）：</strong> 当 $a_k \ge 0$ 时，对一切 $n \in \mathbb{N}$ 有 $s_{n+1} - s_n = a_{n+1} \ge 0$，故 $\{s_n\}$ 非减。若 $\{s_n\}$ 有上界，由单调收敛定理（定理 14）知其收敛；若无上界，则对任意 $M \in \mathbb{R}$ 存在 $N \in \mathbb{N}$ 使 $s_N > M$，由非减性对一切 $n \ge N$ 均有 $s_n \ge s_N > M$，故 $s_n \to \infty$。</li>
            <li><strong>项趋零判别法（性质 5）：</strong> 设 $\sum_{k=1}^\infty a_k = C \in \mathbb{R}$，即 $\lim_{n\to\infty} s_n = C$。平移后的数列 $\{s_{n-1}\}_{n \ge 2}$ 同样收敛于 $C$。将通项 $a_n$ 写为相邻部分和之差（$n \ge 2$），由数列极限减法法则得
            $$\lim_{n\to\infty} a_n = \lim_{n\to\infty}(s_n - s_{n-1}) = \lim_{n\to\infty} s_n - \lim_{n\to\infty} s_{n-1} = C - C = 0.$$
            取逆否命题即得项趋零判别法：若 $a_k \not\to 0$，则 $\sum_{k=1}^\infty a_k$ 发散。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why It Matters &amp; PDF Erratum Note:</strong> Definition 20 reduces infinite sums to finite partial sums, ruling out vague intuitive arithmetic. <em>PDF Erratum (p. 29):</em> The printed PDF writes $\lim_{k\to\infty} s_n = c$ in Definition 20 (a dummy-variable mismatch) and introduces $\{s_k\}$ for $s_n$; the mathematically correct limit variable is $\lim_{n\to\infty} s_n = c$.</p>
          <ul>
            <li><strong>Examiner Pitfall 1 (2024–25 Q2a):</strong> <em>Common Error:</em> Writing "$a_n \to 0$" as the definition of a convergent series. <em>Why Wrong:</em> $a_n \to 0$ is only a necessary condition (counterexample: $\sum 1/n$ diverges). The examiner explicitly noted: <em>"convergence of a series means the convergence of the sequence of partial sums."</em> <em>Correct Approach:</em> Always define $s_n = \sum_{k=1}^n a_k$ first, then state that $\{s_n\}$ converges to some $c \in \mathbb{R}$.</li>
            <li><strong>Examiner Pitfall 2 (2025–26 Q2b — Sub-Series Divergence Fallacy):</strong> <em>Common Error:</em> Arguing on $\sum_{n=1}^\infty \sin(n\pi/2)$ that because two sub-series $\sum_k a_{n_k}$ and $\sum_k a_{m_k}$ have different sums, $\sum a_n$ must diverge. <em>Why Wrong:</em> Unlike subsequence limits of a sequence, sub-series only add a <em>portion</em> of the terms! The examiner's own counterexample is $a_n = (1/2)^n$: the odd sub-series sums to $\sum_{k=1}^\infty (1/2)^{2k-1} = \frac{2}{3}$, the even sub-series sums to $\sum_{k=1}^\infty (1/2)^{2k} = \frac{1}{3} \neq \frac{2}{3}$, yet $\sum_{n=1}^\infty (1/2)^n = 1$ converges! <em>Correct Approach:</em> Use the Null Test ($\sin(n\pi/2)$ oscillates through $1, 0, -1, 0, \dots \not\to 0$, or in 2024–25 Q2d use $n^{1/n} \to 1 \implies (-1)^n / n^{1/n} \not\to 0$).</li>
          </ul>`,
          noteZh: String.raw`<p><strong>概念价值与讲义勘误说明：</strong> 定义 20 用严格的部分和极限取代含糊的“无穷加号”，排除了对发散级数做形式代数的危险。<em>原讲义勘误（p. 29）：</em> 原 PDF 在定义 20 处误将 $\lim_{n\to\infty} s_n = c$ 印作 $\lim_{k\to\infty} s_n = c$（哑变量不匹配），并混写了 $\{s_k\}$ 与 $s_n$；正确写法应统一对 $n \to \infty$ 取极限。</p>
          <ul>
            <li><strong>考官反馈避坑一（2024–25 Q2a）：</strong> <em>常见错误：</em> 把级数收敛的定义写成“$a_n \to 0$”。<em>为什么错：</em> $a_n \to 0$ 只是必要非充分条件（反例：调和级数 $\sum 1/n$）。考官评语直指：<em>“convergence of a series means the convergence of the sequence of partial sums.”</em> <em>正确写法：</em> 先显式写出部分和 $s_n = \sum_{k=1}^n a_k$，再声明数列 $\{s_n\}$ 收敛于某个有限实数 $c \in \mathbb{R}$。</li>
            <li><strong>考官反馈避坑二（2025–26 Q2b —— 子级数不等谬误）：</strong> <em>常见错误：</em> 判别 $\sum_{n=1}^\infty \sin(n\pi/2)$ 发散时，仿照数列子列定理写成“取两个子列使子级数 $\sum_k a_{n_k} \neq \sum_k a_{m_k}$，故原级数发散”。<em>为什么错：</em> 子级数只加了原级数的一部分项，把正项级数拆成两半本来就可能不相等！考官给出的反例极为犀利：取 $a_n = (1/2)^n$，奇数项子级数之和为 $\frac{2}{3}$，偶数项子级数之和为 $\frac{1}{3} \neq \frac{2}{3}$，但原级数 $\sum_{n=1}^\infty (1/2)^n = 1$ 收敛！<em>正确写法：</em> 直接用项趋零判别法（$\sin(n\pi/2)$ 取值周期为 $1, 0, -1, 0$ 不趋于 $0$；又如 2024–25 Q2d 利用 $n^{1/n} \to 1$ 说明通项不趋于 $0$）。</li>
          </ul>`
        },
        {
          type: "theorem",
          labelEn: "Theorems 23–25 & Examples 32–33 (Comparison Test, Limit Comparison Test & Tail Invariance, Notes pp. 30–31)",
          labelZh: "定理 23–25 与例 32–33（比较判别法、极限比较判别法与尾部不变性，讲义 pp. 30–31）",
          contentEn: String.raw`<p>For nonnegative series, we rarely have a closed form for $s_n$. Instead, we bound an unfamiliar series against a known benchmark (such as a geometric or $p$-harmonic series) and ignore any finite head of messy terms.</p>
          <ul>
            <li><strong>Theorem 23 (Comparison Test, p. 30):</strong> Suppose $0 \le a_k \le b_k$ for all $k \in \mathbb{N}$.
              <ol>
                <li>If $\sum_{k=1}^\infty b_k$ converges, then $\sum_{k=1}^\infty a_k$ converges (and $\sum_{k=1}^\infty a_k \le \sum_{k=1}^\infty b_k$).</li>
                <li>If $\sum_{k=1}^\infty a_k$ diverges, then $\sum_{k=1}^\infty b_k$ diverges.</li>
              </ol>
            </li>
            <li><strong>Theorem 24 (Limit Comparison Test / "Comparison test'", p. 30):</strong> Suppose $a_k > 0$ and $b_k > 0$ for all $k \in \mathbb{N}$, and $\lim_{k\to\infty} \frac{a_k}{b_k} = l \in (0, \infty)$. Then $\sum_{k=1}^\infty a_k$ converges <strong>if and only if</strong> $\sum_{k=1}^\infty b_k$ converges.</li>
            <li><strong>Theorem 25 (Tail Invariance, pp. 30–31):</strong> For any $M \in \mathbb{N}$, the series $\sum_{k=1}^\infty a_k$ converges if and only if the tail series $\sum_{k=1}^\infty a_{M+k} = \sum_{k=M+1}^\infty a_k$ converges. (Warning: dropping the first $M$ terms preserves convergence/divergence, but <em>changes the value</em> by $\sum_{k=1}^M a_k$!)</li>
            <li><strong>Lecture Benchmarks (Examples 32–33, p. 30):</strong>
              <ul>
                <li><em>Ex. 32:</em> $\frac{k+3}{k^3+2k^2+3k+1} = \frac{1 + 3/k}{k^2(1 + 2/k + 3/k^2 + 1/k^3)} \le \frac{4}{k^2}$ for all $k \ge 1$. Since $\sum_{k=1}^\infty \frac{4}{k^2}$ converges (Ex. 38, $p=2$), $\sum_{k=1}^\infty \frac{k+3}{k^3+2k^2+3k+1}$ converges by Theorem 23.</li>
                <li><em>Ex. 33:</em> $\sqrt{\frac{k+4}{k^2+3k+1}} = \sqrt{\frac{1 + 4/k}{k(1 + 3/k + 1/k^2)}} \ge \sqrt{\frac{1}{5k}}$ for all $k \ge 1$ (since $1 + 4/k \ge 1$ and $1 + 3/k + 1/k^2 \le 5$). Since $\sum_{k=1}^\infty \frac{1}{\sqrt{5k}}$ diverges (Ex. 38, $p = 1/2$), the given series diverges by Theorem 23.</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<p>面对大多数非负项级数，我们无法写出部分和 $s_n$ 的闭式公式。核心策略是将其与已知基准级数（等比级数或 $p$-调和级数）放缩比较，并允许忽略前面有限项的干扰。</p>
          <ul>
            <li><strong>定理 23（比较判别法，Comparison Test，p. 30）：</strong> 设对一切 $k \in \mathbb{N}$ 有 $0 \le a_k \le b_k$。
              <ol>
                <li>若大级数 $\sum_{k=1}^\infty b_k$ 收敛，则小级数 $\sum_{k=1}^\infty a_k$ 亦收敛（且 $\sum a_k \le \sum b_k$）；</li>
                <li>若小级数 $\sum_{k=1}^\infty a_k$ 发散，则大级数 $\sum_{k=1}^\infty b_k$ 亦发散。</li>
              </ol>
            </li>
            <li><strong>定理 24（极限比较判别法，Comparison test'，p. 30）：</strong> 设 $a_k > 0,\ b_k > 0$（$\forall k \in \mathbb{N}$），且 $\lim_{k\to\infty}\frac{a_k}{b_k} = l \in (0, \infty)$。则 $\sum_{k=1}^\infty a_k$ 收敛<strong>当且仅当</strong> $\sum_{k=1}^\infty b_k$ 收敛。</li>
            <li><strong>定理 25（尾部不变性，pp. 30–31）：</strong> 对任意 $M \in \mathbb{N}$，$\sum_{k=1}^\infty a_k$ 收敛当且仅当去掉前 $M$ 项后的尾部级数 $\sum_{k=1}^\infty a_{M+k} = \sum_{k=M+1}^\infty a_k$ 收敛。（注意：改变有限项不改敛散性，但会<strong>改变级数的和</strong>，差值为 $\sum_{k=1}^M a_k$！）</li>
            <li><strong>讲义放缩样板（例 32–33，p. 30）：</strong>
              <ul>
                <li><em>例 32：</em> 对一切 $k \ge 1$，提取最高次幂得 $\frac{k+3}{k^3+2k^2+3k+1} = \frac{1 + 3/k}{k^2(1 + 2/k + 3/k^2 + 1/k^3)} \le \frac{4}{k^2}$。因 $\sum_{k=1}^\infty \frac{4}{k^2}$ 收敛（例 38，$p = 2$），由定理 23 知原级数收敛。</li>
                <li><em>例 33：</em> 对一切 $k \ge 1$，分子 $1 + 4/k \ge 1$，分母中 $1 + 3/k + 1/k^2 \le 5$，故 $\sqrt{\frac{k+4}{k^2+3k+1}} = \sqrt{\frac{1 + 4/k}{k(1 + 3/k + 1/k^2)}} \ge \frac{1}{\sqrt{5k}}$。因 $\sum_{k=1}^\infty \frac{1}{\sqrt{5k}}$ 发散（例 38，$p = 1/2$），由定理 23 知原级数发散。</li>
              </ul>
            </li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proofs of Theorems 23, 24 &amp; 25 (Notes pp. 30–31):</strong></p>
          <ol>
            <li><strong>Theorem 25 (Tail Invariance — proved first as a tool for Theorem 24):</strong> Let $s_n = \sum_{k=1}^n a_k$ and $t_n = \sum_{j=1}^n a_{M+j}$ for fixed $M \in \mathbb{N}$. For every $n \in \mathbb{N}$, splitting the sum at $M$ gives
            $$s_{n+M} - \sum_{k=1}^{M} a_k = \sum_{j=1}^{n} a_{M+j} = t_n.$$
            Because $\sum_{k=1}^M a_k$ is a fixed constant and $\{s_{n+M}\}_{n \ge 1}$ is a tail shift of $\{s_n\}$, $\{s_n\}$ converges as $n \to \infty$ if and only if $\{t_n\}$ converges.</li>
            <li><strong>Theorem 23 (Comparison Test):</strong> Let $A_n = \sum_{k=1}^n a_k$ and $B_n = \sum_{k=1}^n b_k$. Since $0 \le a_k \le b_k$, both $\{A_n\}$ and $\{B_n\}$ are non-decreasing and $0 \le A_n \le B_n$ for all $n \in \mathbb{N}$.
              <ul>
                <li><em>(a)</em> If $\sum b_k = B < \infty$, then $A_n \le B_n \le B$ for all $n$, so $\{A_n\}$ is non-decreasing and bounded above; by the Monotone Convergence Theorem (Theorem 14), $\sum a_k$ converges.</li>
                <li><em>(b)</em> Contrapositive of (a): if $\sum b_k$ converged then $\sum a_k$ would converge, contradicting divergence of $\sum a_k$.</li>
              </ul>
            </li>
            <li><strong>Theorem 24 (Limit Comparison Test):</strong> Fix $\varepsilon = \frac{l}{2} > 0$, so that $l - \varepsilon = \frac{l}{2} > 0$ and $l + \varepsilon = \frac{3l}{2} > 0$. Since $\lim_{k\to\infty} \frac{a_k}{b_k} = l$, there exists $N \in \mathbb{N}$ such that for all $k > N$,
            $$0 < \frac{l}{2} b_k < a_k < \frac{3l}{2} b_k.$$
            <ul>
              <li><em>($\Leftarrow$)</em> If $\sum_{k=1}^\infty b_k$ converges, then $\sum_{k=N+1}^\infty b_k$ converges (Theorem 25), hence $\sum_{k=N+1}^\infty \frac{3l}{2} b_k$ converges (scalar linearity), so $\sum_{k=N+1}^\infty a_k$ converges (Theorem 23), and finally $\sum_{k=1}^\infty a_k$ converges (Theorem 25).</li>
              <li><em>($\Rightarrow$)</em> Conversely, if $\sum_{k=1}^\infty a_k$ converges, then $\sum_{k=N+1}^\infty a_k$ converges (Theorem 25). From $0 < b_k < \frac{2}{l} a_k$ for all $k > N$, linearity and Theorem 23 show $\sum_{k=N+1}^\infty b_k$ converges, so $\sum_{k=1}^\infty b_k$ converges (Theorem 25). $\square$</li>
            </ul>
            </li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 23、24、25 完整证明（讲义 pp. 30–31）：</strong></p>
          <ol>
            <li><strong>定理 25（尾部不变性，先证以供定理 24 调用）：</strong> 固定 $M \in \mathbb{N}$，令 $s_n = \sum_{k=1}^n a_k$，$t_n = \sum_{j=1}^n a_{M+j}$。对任意 $n \in \mathbb{N}$，将前 $n+M$ 项在 $M$ 处切开得
            $$s_{n+M} - \sum_{k=1}^{M} a_k = \sum_{j=1}^{n} a_{M+j} = t_n.$$
            因 $\sum_{k=1}^M a_k$ 为常数且 $\{s_{n+M}\}_{n\ge 1}$ 与 $\{s_n\}$ 同敛散，故 $\{s_n\}$ 收敛当且仅当 $\{t_n\}$ 收敛。</li>
            <li><strong>定理 23（比较判别法）：</strong> 令 $A_n = \sum_{k=1}^n a_k$，$B_n = \sum_{k=1}^n b_k$。由 $0 \le a_k \le b_k$ 知 $\{A_n\}$ 与 $\{B_n\}$ 均非减，且对一切 $n \in \mathbb{N}$ 有 $0 \le A_n \le B_n$。
              <ul>
                <li><em>(a)</em> 若 $\sum b_k = B < \infty$，则 $A_n \le B_n \le B$ 有上界，由单调收敛定理（定理 14）知 $\sum a_k$ 收敛；</li>
                <li><em>(b)</em> 即 (a) 的逆否命题：若 $\sum b_k$ 收敛则必推出 $\sum a_k$ 收敛，与 $\sum a_k$ 发散矛盾。</li>
              </ul>
            </li>
            <li><strong>定理 24（极限比较判别法）：</strong> 取定 $\varepsilon = \frac{l}{2} > 0$，确保下界系数 $l - \varepsilon = \frac{l}{2} > 0$。由 $\lim_{k\to\infty}\frac{a_k}{b_k} = l$ 知存在 $N \in \mathbb{N}$，使对一切 $k > N$ 有
            $$0 < \frac{l}{2} b_k < a_k < \frac{3l}{2} b_k.$$
            <ul>
              <li><em>($\Leftarrow$)</em> 若 $\sum_{k=1}^\infty b_k$ 收敛，则由定理 25 得 $\sum_{k=N+1}^\infty b_k$ 收敛，数乘得 $\sum_{k=N+1}^\infty \frac{3l}{2} b_k$ 收敛，再由定理 23 得 $\sum_{k=N+1}^\infty a_k$ 收敛，最后由定理 25 得 $\sum_{k=1}^\infty a_k$ 收敛。</li>
              <li><em>($\Rightarrow$)</em> 反之，若 $\sum_{k=1}^\infty a_k$ 收敛，则 $\sum_{k=N+1}^\infty a_k$ 收敛（定理 25）；由 $0 < b_k < \frac{2}{l} a_k$（$k > N$），数乘与定理 23 给出 $\sum_{k=N+1}^\infty b_k$ 收敛，再用定理 25 即得 $\sum_{k=1}^\infty b_k$ 收敛。 $\square$</li>
            </ul>
            </li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why These Hypotheses Cannot Be Dropped:</strong></p>
          <ul>
            <li><strong>Nonnegativity ($a_k \ge 0$) is mandatory in Theorem 23:</strong> Take $a_k = -1$ and $b_k = 0$. Then $a_k \le b_k$ and $\sum b_k = 0$ converges, yet $\sum a_k = -\infty$ diverges!</li>
            <li><strong>Why $l \in (0, \infty)$ is needed for "if and only if" in Theorem 24:</strong> Notice why choosing $\varepsilon = l/2$ (instead of arbitrary $\varepsilon > 0$) matters in the converse proof—we need $l - \varepsilon > 0$ so that $b_k < \frac{1}{l-\varepsilon} a_k$! When $l = 0$ or $l = \infty$, only <em>one-way</em> implications survive (e.g., $a_k = 1/k^2, b_k = 1/k$ has $a_k/b_k \to 0$ with $\sum a_k$ convergent and $\sum b_k$ divergent).</li>
            <li><strong>Practical Synergy with Theorem 25:</strong> Combining Theorems 23 and 25 means $0 \le a_k \le b_k$ only needs to hold <em>eventually</em> (for all $k \ge N$), saving tedious case-checking on the first few terms.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>前提边界与易错警示：</strong></p>
          <ul>
            <li><strong>非负条件 $a_k \ge 0$ 绝不可省：</strong> 若放任 $a_k < 0$，取 $a_k = -1,\ b_k = 0$，虽有 $a_k \le b_k$ 且 $\sum b_k = 0$ 收敛，但 $\sum a_k = -\infty$ 发散！</li>
            <li><strong>为何定理 24 要求 $l \in (0, \infty)$ 才有双向充要性：</strong> 证反方向时必须取 $0 < \varepsilon < l$（如 $\varepsilon = l/2$）才能保证 $l - \varepsilon > 0$ 并两边同除得到 $b_k < \frac{1}{l-\varepsilon}a_k$。当 $l = 0$ 或 $l = \infty$ 时，双向等价失效（例如 $a_k = 1/k^2,\ b_k = 1/k$ 满足 $a_k/b_k \to 0$，$\sum a_k$ 收敛但 $\sum b_k$ 发散），此时只能做单向判定。</li>
            <li><strong>与定理 25 联用的实战价值：</strong> 只要放缩不等式 $0 \le a_k \le b_k$ 对所有充分大的 $k \ge N$ 成立，就足以套用比较判别法，不必纠结前几项的微小例外。</li>
          </ul>`
        },
        {
          type: "example",
          labelEn: "Examples 34–37 (Telescoping Series, Geometric Series, Harmonic & Alternating Harmonic Series, Notes pp. 31–32)",
          labelZh: "例 34–37（裂项相消级数、等比级数、调和级数与交错调和级数，讲义 pp. 31–32）",
          contentEn: String.raw`<p>Four canonical series anchor all explicit summation and counterexample arguments in J1SAS:</p>
          <ol>
            <li><strong>Example 34 (General Telescoping Series, p. 31):</strong> For any $n_0 \in \mathbb{N}$ and $a \in \mathbb{R}$,
            $$\sum_{k=1}^{\infty} \frac{a}{k(k + n_0)} = \frac{a}{n_0}\sum_{k=1}^{n_0} \frac{1}{k}.$$
            In particular, $n_0 = 1, a = 1$ gives $\sum_{k=1}^\infty \frac{1}{k(k+1)} = 1$.</li>
            <li><strong>Example 35 (Geometric Series, p. 31):</strong> The geometric series $\sum_{k=1}^\infty r^{k-1} = \sum_{i=0}^\infty r^i$ has partial sum $\sum_{k=1}^n r^{k-1} = \frac{1 - r^n}{1 - r}$ for $r \neq 1$. It <strong>converges</strong> if $|r| < 1$ with value
            $$\sum_{k=1}^{\infty} r^{k-1} = \sum_{i=0}^{\infty} r^i = \frac{1}{1 - r},$$
            and <strong>diverges</strong> if $|r| \ge 1$ (since $r^{k-1} \not\to 0$). More generally, starting at index $m$ with coefficient $c$ gives $\sum_{k=m}^\infty c r^k = \frac{c r^m}{1 - r} = \frac{\text{first term}}{1 - \text{ratio}}$ for $|r| < 1$.</li>
            <li><strong>Example 36 (Harmonic Series, p. 31):</strong> $\sum_{k=1}^\infty \frac{1}{k} = \infty$. Its partial sums $\{H_n\}$ are non-decreasing and unbounded above (Ch. 2, Example 20), giving the classic counterexample to the converse of the Null Test ($\frac{1}{k} \to 0$, yet $\sum \frac{1}{k}$ diverges).</li>
            <li><strong>Example 37 (Alternating Harmonic Series, p. 32):</strong> The series
            $$\sum_{k=1}^{\infty} (-1)^{k-1}\frac{1}{k} = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots$$
            <strong>converges</strong> to a finite limit $A$ satisfying $\frac{1}{2} \le A \le 1$ (in fact $A = \ln 2 \approx 0.693147$, proved via Taylor series later).</li>
          </ol>`,
          contentZh: String.raw`<p>以下四个核心基准级数是全课程显式求和与构造反例的基石：</p>
          <ol>
            <li><strong>例 34（一般裂项相消级数，p. 31）：</strong> 对任意 $n_0 \in \mathbb{N}$ 与 $a \in \mathbb{R}$，
            $$\sum_{k=1}^{\infty} \frac{a}{k(k + n_0)} = \frac{a}{n_0}\sum_{k=1}^{n_0} \frac{1}{k}.$$
            特别地，$n_0 = 1,\ a = 1$ 给出 $\sum_{k=1}^\infty \frac{1}{k(k+1)} = 1$。</li>
            <li><strong>例 35（等比级数，Geometric Series，p. 31）：</strong> 当 $r \neq 1$ 时，$\sum_{k=1}^\infty r^{k-1} = \sum_{i=0}^\infty r^i$ 的前 $n$ 项部分和为 $\frac{1 - r^n}{1 - r}$。当 $|r| < 1$ 时<strong>收敛</strong>，其值为
            $$\sum_{k=1}^{\infty} r^{k-1} = \sum_{i=0}^{\infty} r^i = \frac{1}{1 - r};$$
            当 $|r| \ge 1$ 时因 $r^{k-1} \not\to 0$ 而<strong>发散</strong>。一般地，若从指标 $m$ 开始，记住口诀 $\sum_{k=m}^\infty c r^k = \frac{c r^m}{1 - r} = \frac{\text{首项}}{1 - \text{公比}}$（$|r| < 1$）。</li>
            <li><strong>例 36（调和级数，Harmonic Series，p. 31）：</strong> $\sum_{k=1}^\infty \frac{1}{k} = \infty$。其部分和数列非减且无上界（第 2 章例 20），它是反驳“项趋零判别法逆命题”的最经典反例（$\frac{1}{k} \to 0$，但级数发散）。</li>
            <li><strong>例 37（交错调和级数，Alternating Harmonic Series，p. 32）：</strong> 级数
            $$\sum_{k=1}^{\infty} (-1)^{k-1}\frac{1}{k} = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots$$
            <strong>收敛</strong>于某个有限实数 $A$，且满足 $\frac{1}{2} \le A \le 1$（其精确值 $A = \ln 2 \approx 0.693147$ 将在幂级数/泰勒展开中见到）。</li>
          </ol>`,
          proofEn: String.raw`<p><strong>Proof of Example 34 (Telescoping Partial Sum + Squeeze Theorem, Notes p. 31):</strong></p>
          <ol>
            <li><strong>Partial-fraction decomposition and index shift:</strong> For any integer $m > n_0$, multiply the $m$th partial sum of $\sum \frac{1}{k(k+n_0)}$ by $n_0$ and split $\frac{n_0}{k(k+n_0)} = \frac{1}{k} - \frac{1}{k+n_0}$:
            $$n_0 \sum_{k=1}^{m} \frac{1}{k(k + n_0)} = \sum_{k=1}^{n_0} \frac{1}{k} + \sum_{k=n_0+1}^{m} \frac{1}{k} - \sum_{j=n_0+1}^{m+n_0} \frac{1}{j} = \sum_{k=1}^{n_0} \frac{1}{k} - \sum_{j=m+1}^{m+n_0} \frac{1}{j},$$
            where we set $j = k + n_0$ in the second sum and cancelled the overlapping block $n_0 + 1 \le j \le m$.</li>
            <li><strong>Squeezing the remaining $n_0$-term tail to $0$:</strong> Every term in $\sum_{j=m+1}^{m+n_0} \frac{1}{j}$ satisfies $0 < \frac{1}{j} \le \frac{1}{m}$, so
            $$0 \le \sum_{j=m+1}^{m+n_0} \frac{1}{j} \le \sum_{j=m+1}^{m+n_0} \frac{1}{m} = \frac{n_0}{m} \longrightarrow 0 \qquad (m \to \infty).$$
            By the Squeeze Theorem (Theorem 13), the tail vanishes as $m \to \infty$. Multiplying by $\frac{a}{n_0}$ yields $\sum_{k=1}^\infty \frac{a}{k(k+n_0)} = \frac{a}{n_0}\sum_{k=1}^{n_0}\frac{1}{k}$.</li>
          </ol>
          <p><strong>Proof of Example 37 (Alternating Harmonic Series via Even/Odd Partial Sums, Notes p. 32):</strong></p>
          <ol>
            <li><strong>Monotonicity of even and odd subsequences:</strong> Let $s_n = \sum_{k=1}^n (-1)^{k-1}\frac{1}{k}$. For every $n \in \mathbb{N}$,
            $$s_{2n+2} - s_{2n} = \frac{1}{2n+1} - \frac{1}{2n+2} > 0, \qquad s_{2n+1} - s_{2n-1} = -\frac{1}{2n} + \frac{1}{2n+1} < 0,$$
            so $\{s_{2n}\}$ is strictly increasing and $\{s_{2n-1}\}$ is strictly decreasing.</li>
            <li><strong>Mutual bounds and MCT:</strong> Moreover, $s_{2n} = s_{2n-1} - \frac{1}{2n} < s_{2n-1}$, so for every $n \in \mathbb{N}$,
            $$\frac{1}{2} = s_2 \le s_{2n} < s_{2n-1} \le s_1 = 1.$$
            Hence $\{s_{2n}\}$ is increasing and bounded above by $1$, and $\{s_{2n-1}\}$ is decreasing and bounded below by $\frac{1}{2}$. By the Monotone Convergence Theorem (Theorem 14), both $L_{\text{even}} := \lim_{n\to\infty} s_{2n}$ and $L_{\text{odd}} := \lim_{n\to\infty} s_{2n-1}$ exist in $[\frac{1}{2}, 1]$.</li>
            <li><strong>Matching the two limits:</strong> Since $s_{2n} - s_{2n-1} = -\frac{1}{2n} \to 0$, we obtain $L_{\text{even}} - L_{\text{odd}} = 0$, i.e. $L_{\text{even}} = L_{\text{odd}} =: A \in [\frac{1}{2}, 1]$. Because the even and odd subsequences partition $\mathbb{N}$ and share the same limit $A$, $\{s_n\}$ converges to $A$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 34 证明（裂项相消与夹逼定理，讲义 p. 31）：</strong></p>
          <ol>
            <li><strong>部分分式拆分与指标平移：</strong> 对任意整数 $m > n_0$，将 $\sum_{k=1}^m \frac{1}{k(k+n_0)}$ 乘以 $n_0$ 并裂项为 $\frac{1}{k} - \frac{1}{k+n_0}$，再对后一和式令 $j = k + n_0$ 抵消中间重叠段 $n_0 + 1 \le j \le m$：
            $$n_0 \sum_{k=1}^{m} \frac{1}{k(k + n_0)} = \sum_{k=1}^{n_0} \frac{1}{k} + \sum_{k=n_0+1}^{m} \frac{1}{k} - \sum_{j=n_0+1}^{m+n_0} \frac{1}{j} = \sum_{k=1}^{n_0} \frac{1}{k} - \sum_{j=m+1}^{m+n_0} \frac{1}{j}.$$</li>
            <li><strong>夹逼消除 $n_0$ 项余尾：</strong> 余尾中每一项都满足 $0 < \frac{1}{j} \le \frac{1}{m}$，故
            $$0 \le \sum_{j=m+1}^{m+n_0} \frac{1}{j} \le \sum_{j=m+1}^{m+n_0} \frac{1}{m} = \frac{n_0}{m} \longrightarrow 0 \qquad (m \to \infty).$$
            由夹逼定理（定理 13），余尾趋于 $0$。两边同乘 $\frac{a}{n_0}$ 即得 $\sum_{k=1}^\infty \frac{a}{k(k+n_0)} = \frac{a}{n_0}\sum_{k=1}^{n_0}\frac{1}{k}$。</li>
          </ol>
          <p><strong>例 37 证明（交错调和级数奇偶子列夹逼法，讲义 p. 32）：</strong></p>
          <ol>
            <li><strong>偶子列递增、奇子列递减：</strong> 记 $s_n = \sum_{k=1}^n (-1)^{k-1}\frac{1}{k}$。对一切 $n \in \mathbb{N}$，
            $$s_{2n+2} - s_{2n} = \frac{1}{2n+1} - \frac{1}{2n+2} > 0, \qquad s_{2n+1} - s_{2n-1} = -\frac{1}{2n} + \frac{1}{2n+1} < 0,$$
            因此 $\{s_{2n}\}$ 严格递增，$\{s_{2n-1}\}$ 严格递减。</li>
            <li><strong>双向有界与单调收敛定理：</strong> 又由 $s_{2n} = s_{2n-1} - \frac{1}{2n} < s_{2n-1}$ 得对一切 $n \in \mathbb{N}$ 有
            $$\frac{1}{2} = s_2 \le s_{2n} < s_{2n-1} \le s_1 = 1.$$
            故 $\{s_{2n}\}$ 递增有上界 $1$，$\{s_{2n-1}\}$ 递减有下界 $\frac{1}{2}$。由单调收敛定理（定理 14），两极限 $L_{\text{even}} := \lim_{n\to\infty} s_{2n}$ 与 $L_{\text{odd}} := \lim_{n\to\infty} s_{2n-1}$ 均存在且落在 $[\frac{1}{2}, 1]$ 内。</li>
            <li><strong>合并奇偶子列：</strong> 因 $s_{2n} - s_{2n-1} = -\frac{1}{2n} \to 0$，故 $L_{\text{even}} = L_{\text{odd}} =: A \in [\frac{1}{2}, 1]$。由于偶子列与奇子列覆盖全部正整数且收敛于同一极限 $A$，原部分和数列 $\{s_n\}$ 收敛于 $A$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Examiner Feedback Warnings (2024–25 Q2b &amp; 2025–26 Q2a):</strong></p>
          <ul>
            <li><strong>Geometric Formula &amp; Starting Index:</strong> In 2025–26 Q2(a) ($\sum_{n=0}^\infty e^{-n}$), the examiner noted: <em>"quite a few students failed to remember the formula for geometric series; either completely had no idea or remembered it inaccurately. $\sum_{i=0}^\infty a^i = 1/(1-a)$ if $|a|<1$."</em> Always check the <strong>first term</strong>! If $n$ starts at $0$, the first term is $r^0 = 1$; if $n$ starts at $1$, $\sum_{n=1}^\infty r^n = \frac{r}{1-r}$ (not $\frac{1}{1-r}$).</li>
            <li><strong>Read the Command Verb (2024–25 Q2b):</strong> On $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{2^{n-1}}$, the examiner remarked that some students spent effort proving convergence without actually computing the requested <strong>value</strong> $\frac{1}{1 - (-1/2)} = \frac{2}{3}$.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>考官反馈高频警示（2024–25 Q2b 与 2025–26 Q2a）：</strong></p>
          <ul>
            <li><strong>牢记等比公式与起始指标：</strong> 2025–26 Q2(a) 考 $\sum_{n=0}^\infty e^{-n}$，考官专门指出不少考生竟记错或完全忘记 $\sum_{i=0}^\infty a^i = \frac{1}{1-a}$（$|a|<1$）。计算前务必核对<strong>首项</strong>：$n=0$ 起步首项为 $1$；若 $n=1$ 起步算 $\sum_{n=1}^\infty r^n$，首项是 $r$，和为 $\frac{r}{1-r}$ 而非 $\frac{1}{1-r}$！</li>
            <li><strong>审清题干问“值”还是问“敛散性”（2024–25 Q2b）：</strong> 考官反馈指出，在求 $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{2^{n-1}}$ 之值时，有学生只顾着证明级数收敛却忘了算出题目要的数值 $\frac{1}{1 - (-1/2)} = \frac{2}{3}$。</li>
          </ul>`
        }
      ]
    },
    {
      id: "3.2",
      titleEn: "3.2 A Kind of Associative Law & The p-Harmonic Series (Notes pp. 32–33)",
      titleZh: "3.2 级数的结合律与 p-调和级数（讲义 pp. 32–33）",
      intuition: {
        en: String.raw`<p>Consider Grandi's series $1 - 1 + 1 - 1 + \cdots$. If you insert parentheses as $(1 - 1) + (1 - 1) + \cdots$, every block is $0$ and the grouped series converges to $0$. Yet shifting the parentheses by one term gives $1 + (-1 + 1) + (-1 + 1) + \cdots = 1$! Clearly, finite arithmetic's associative law does <strong>not</strong> carry over unconditionally to infinite series.</p>
        <p>Why? Inserting parentheses replaces the full partial-sum sequence $\{s_n\}$ with a <strong>subsequence</strong> $\{S_i\} = \{s_{n_i}\}$. If $\{s_n\}$ already converges (or climbs monotonically because all terms are nonnegative), every subsequence shares its limit; if $\{s_n\}$ oscillates without converging, a carefully chosen subsequence can freeze on one value and hide the divergence. That same grouping idea, applied to positive terms in dyadic blocks of sizes $1, 2, 4, 8, \dots$, turns the $p$-harmonic series into a simple geometric series.</p>`,
        zh: String.raw`<p>考察格兰迪级数（Grandi's series）$1 - 1 + 1 - 1 + \cdots$。如果按 $(1 - 1) + (1 - 1) + \cdots$ 加括号，每组都是 $0$，分组后的级数收敛于 $0$；但如果错开一项加括号变成 $1 + (-1 + 1) + (-1 + 1) + \cdots$，结果竟变成 $1$！显然，有限加法的结合律绝不能无条件照搬到无穷级数。</p>
        <p>背后的本质极为清晰：给级数加括号，等价于把原来的部分和数列 $\{s_n\}$ 抽取为一个<strong>子列</strong> $\{S_i\} = \{s_{n_i}\}$。如果 $\{s_n\}$ 本身收敛（或者因为各项非负而单调递增），子列极限必然忠实反映原极限；但如果 $\{s_n\}$ 本身在振荡发散，加括号就可能“恰好每次都踩在同一个高度”，掩盖掉原级数的发散。把这套合法的加括号工具用在正项级数上（按长度 $1, 2, 4, 8, \dots$ 二进分组），就能直接把 $p$-调和级数压进等比级数中完成证明。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 26 (A Kind of Associative Law for Series & Divergent Counterexample, Notes p. 32)",
          labelZh: "定理 26（级数的结合律与发散级数反例，讲义 p. 32）",
          contentEn: String.raw`<p>Given a series $\sum_{k=1}^\infty a_k$ and any strictly increasing sequence of natural numbers $n_1 < n_2 < n_3 < \cdots$, form the <strong>grouped series</strong> $\sum_{i=1}^\infty b_i$ by setting</p>
          $$b_1 := a_1 + \cdots + a_{n_1}, \qquad b_2 := a_{n_1+1} + \cdots + a_{n_2}, \qquad b_i := \sum_{k=n_{i-1}+1}^{n_i} a_k \quad (i \ge 2, \; n_0 := 0).$$
          <p>We say the <strong>associative law applies</strong> to $\sum_{k=1}^\infty a_k$ if every such grouped series $\sum_{i=1}^\infty b_i$ has the same value (in $[-\infty, \infty]$) as $\sum_{k=1}^\infty a_k$.</p>
          <ul>
            <li><strong>Theorem 26 (Associative Law for Series, p. 32):</strong>
              <ol>
                <li><strong>(a) Nonnegative terms:</strong> If $a_k \ge 0$ for all $k \in \mathbb{N}$, then the associative law applies to $\sum_{k=1}^\infty a_k$ (both in the finite limit case and the $\infty$ case, and in both directions: $\sum a_k = l \iff \sum b_i = l$ for $l \in [0, \infty]$).</li>
                <li><strong>(b) Convergent series:</strong> If $\sum_{k=1}^\infty a_k$ converges to $c \in \mathbb{R}$, then every grouped series $\sum_{i=1}^\infty b_i$ also converges to $c$.</li>
              </ol>
            </li>
            <li><strong>Counterexample for Oscillatory Divergent Series:</strong> For $\sum_{k=1}^\infty (-1)^{k-1}$, $s_n$ alternates $1, 0, 1, 0, \dots$ and diverges. Grouping by pairs ($n_i = 2i$) yields $b_i = 1 - 1 = 0$ with sum $0$; grouping as $n_i = 2i - 1$ yields $1 + 0 + 0 + \cdots = 1$.</li>
          </ul>`,
          contentZh: String.raw`<p>给定级数 $\sum_{k=1}^\infty a_k$ 与任意严格递增的正整数列 $n_1 < n_2 < n_3 < \cdots$，将相邻项加括号合并得到<strong>分组级数（grouped series）</strong> $\sum_{i=1}^\infty b_i$（记 $n_0 := 0$）：</p>
          $$b_1 := a_1 + \cdots + a_{n_1}, \qquad b_2 := a_{n_1+1} + \cdots + a_{n_2}, \qquad b_i := \sum_{k=n_{i-1}+1}^{n_i} a_k \quad (i \ge 2).$$
          <p>若任意这样加括号得到的 $\sum_{i=1}^\infty b_i$ 与原级数 $\sum_{k=1}^\infty a_k$ 在 $[-\infty, \infty]$ 中具有相同的值，则称<strong>结合律（associative law）</strong>适用于 $\sum_{k=1}^\infty a_k$。</p>
          <ul>
            <li><strong>定理 26（级数的结合律，p. 32）：</strong>
              <ol>
                <li><strong>(a) 非负项情形：</strong> 若对一切 $k \in \mathbb{N}$ 有 $a_k \ge 0$，则结合律适用于 $\sum_{k=1}^\infty a_k$（无论极限 $l \in [0, \infty]$ 有限还是为 $\infty$，均有双向等价 $\sum a_k = l \iff \sum b_i = l$）。</li>
                <li><strong>(b) 收敛级数情形：</strong> 若 $\sum_{k=1}^\infty a_k$ 收敛于 $c \in \mathbb{R}$，则任意分组级数 $\sum_{i=1}^\infty b_i$ 必收敛于同一值 $c$。</li>
              </ol>
            </li>
            <li><strong>振荡发散级数反例：</strong> 对 $\sum_{k=1}^\infty (-1)^{k-1}$，部分和为 $1, 0, 1, 0, \dots$ 发散。按 $n_i = 2i$ 两两加括号得 $0 + 0 + \cdots = 0$；按 $n_i = 2i - 1$ 分组得 $1 + 0 + 0 + \cdots = 1$，结合律彻底失效。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 26 (Notes p. 32, including the $l = \infty$ case):</strong></p>
          <ol>
            <li><strong>Subsequence identity:</strong> Let $s_n = \sum_{k=1}^n a_k$ and $S_i = \sum_{j=1}^i b_j$. By telescoping the block indices, $S_i = \sum_{k=1}^{n_i} a_k = s_{n_i}$ for every $i \in \mathbb{N}$. Since $\{n_i\}$ is strictly increasing in $\mathbb{N}$, $\{S_i\}$ is a subsequence of $\{s_n\}$.</li>
            <li><strong>Forward direction (proves (b) and half of (a)):</strong> By the subsequence limit theorem (Theorem 17, plus its $\pm\infty$ analogue), if $\lim_{n\to\infty} s_n = l \in [-\infty, \infty]$, then $\lim_{i\to\infty} S_i = l$. This immediately proves part (b) and the ($\Rightarrow$) direction of part (a).</li>
            <li><strong>Converse direction for $a_k \ge 0$ (completing (a)):</strong> Assume $a_k \ge 0$, so both $\{s_n\}$ and $\{S_i\}$ are non-decreasing. Note by induction that $n_i \ge i$ for all $i \in \mathbb{N}$ ($n_1 \ge 1$, and $n_{i+1} \ge n_i + 1 \ge i + 1$), whence $s_i \le s_{n_i} = S_i$.
              <ul>
                <li><em>Case $0 \le l < \infty$:</em> Suppose $S_i \to l$. Since $\{S_i\}$ is non-decreasing, $l = \sup\{S_i : i \in \mathbb{N}\}$, so $s_i \le S_i \le l$ for all $i \in \mathbb{N}$. Given $\varepsilon > 0$, choose $I \in \mathbb{N}$ with $0 \le l - S_I < \varepsilon$. Setting $N := n_I$, for every $n \ge N$ monotonicity gives $S_I = s_{n_I} \le s_n \le l$, so $0 \le l - s_n \le l - S_I < \varepsilon$. Thus $s_n \to l$.</li>
                <li><em>Case $l = \infty$:</em> Suppose $S_i \to \infty$. Given any $M \in \mathbb{R}$, choose $I \in \mathbb{N}$ such that $S_I = s_{n_I} > M$. Setting $N := n_I$, monotonicity of $\{s_n\}$ gives $s_n \ge s_{n_I} > M$ for all $n \ge N$, so $s_n \to \infty$. $\square$</li>
              </ul>
            </li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 26 完整证明（含 $l = \infty$ 情形，讲义 p. 32）：</strong></p>
          <ol>
            <li><strong>子列恒等式：</strong> 记 $s_n = \sum_{k=1}^n a_k$，$S_i = \sum_{j=1}^i b_j$。将各块首尾相接得 $S_i = \sum_{k=1}^{n_i} a_k = s_{n_i}$。由于 $\{n_i\}$ 是严格递增的正整数列，$\{S_i\}$ 正是 $\{s_n\}$ 的一个子列。</li>
            <li><strong>正向推导（同时证毕 (b) 与 (a) 的一半）：</strong> 由子列极限定理（定理 17 及其广义极限 $\pm\infty$ 版本），若 $\lim_{n\to\infty} s_n = l \in [-\infty, \infty]$，则必有 $\lim_{i\to\infty} S_i = l$。这直接完成了 (b) 以及 (a) 的正向证明。</li>
            <li><strong>非负项 $a_k \ge 0$ 的反向推导（补全 (a)）：</strong> 由 $a_k \ge 0$ 知 $\{s_n\}$ 与 $\{S_i\}$ 均非减。归纳易证 $n_i \ge i$（$n_1 \ge 1$，且 $n_{i+1} \ge n_i + 1 \ge i + 1$），从而 $s_i \le s_{n_i} = S_i$ 对一切 $i \in \mathbb{N}$ 成立。
              <ul>
                <li><em>情形 $0 \le l < \infty$：</em> 设 $S_i \to l$。由非减性知 $l = \sup\{S_i : i \in \mathbb{N}\}$，故对一切 $i$ 有 $s_i \le S_i \le l$。任给 $\varepsilon > 0$，存在 $I \in \mathbb{N}$ 使 $0 \le l - S_I < \varepsilon$。令 $N := n_I$，则对一切 $n \ge N$，由单调性有 $S_I = s_{n_I} \le s_n \le l$，从而 $0 \le l - s_n \le l - S_I < \varepsilon$，故 $s_n \to l$。</li>
                <li><em>情形 $l = \infty$：</em> 设 $S_i \to \infty$。任给 $M \in \mathbb{R}$，存在 $I \in \mathbb{N}$ 使 $S_I = s_{n_I} > M$。令 $N := n_I$，由 $\{s_n\}$ 非减知对一切 $n \ge N$ 有 $s_n \ge s_{n_I} > M$，故 $s_n \to \infty$。 $\square$</li>
              </ul>
            </li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why Direction Matters — Common Error vs. Correct Use:</strong></p>
          <ul>
            <li><strong>Common Error:</strong> Seeing a general (sign-changing) series $\sum a_k$, grouping adjacent terms so $\sum b_i$ converges, and concluding that $\sum a_k$ converges.</li>
            <li><strong>Why Wrong:</strong> Part (b) is <em>one-way</em>: $\sum a_k$ converges $\implies \sum b_i$ converges, NOT the converse! Grandi's series $(1-1)+(1-1)+\cdots = 0$ is the classic refutation.</li>
            <li><strong>Correct Approach:</strong> To infer convergence of $\sum a_k$ <em>from</em> a grouped series $\sum b_i$, you MUST either verify $a_k \ge 0$ (Theorem 26(a) — used in Example 38 below!) OR prove directly that the intermediate partial sums between $s_{n_i}$ and $s_{n_{i+1}}$ stay close to $S_i$ (as in Example 40 and Practice Question Q8).</li>
          </ul>`,
          noteZh: String.raw`<p><strong>单向与双向的本质分水岭 —— 常见错误诊断：</strong></p>
          <ul>
            <li><strong>常见错误：</strong> 对含正负项的一般级数 $\sum a_k$，先加括号算出分组级数 $\sum b_i$ 收敛，便直接断言原级数 $\sum a_k$ 收敛。</li>
            <li><strong>为什么错：</strong> 定理 26(b) 只是<strong>单向蕴含</strong>（原级数收敛 $\implies$ 加括号后收敛），不能倒推去括号！反例 $(1-1)+(1-1)+\cdots = 0$ 收敛，但去括号后的 $\sum (-1)^{k-1}$ 发散。</li>
            <li><strong>正确写法：</strong> 要从分组级数 $\sum b_i$ 收敛反推原级数 $\sum a_k$ 收敛，必须二选一：① 确认各项非负（套用定理 26(a)，如下方例 38）；② 对变号级数，额外证明夹在 $s_{n_i}$ 与 $s_{n_{i+1}}$ 之间的所有中间部分和也都趋向同一极限（如例 40 与练习题 Q8）。</li>
          </ul>`
        },
        {
          type: "example",
          labelEn: "Example 38 (The p-Harmonic Series via Dyadic Grouping, Notes pp. 32–33)",
          labelZh: "例 38（p-调和级数敛散性的二进分组证明，讲义 pp. 32–33）",
          contentEn: String.raw`<p>For any parameter $0 < p < \infty$, the <strong>$p$-harmonic series</strong> ($p$-series) is</p>
          $$\sum_{k=1}^{\infty} \frac{1}{k^p} = 1 + \frac{1}{2^p} + \frac{1}{3^p} + \frac{1}{4^p} + \cdots$$
          <p><strong>Classification Theorem (Example 38, pp. 32–33):</strong> $\sum_{k=1}^\infty \frac{1}{k^p}$ <strong>converges if $p > 1$</strong> and <strong>diverges if $p \le 1$</strong>. <em>(Boundary extension: for $p \le 0$, $\frac{1}{k^p} = k^{|p|} \ge 1 \not\to 0$, so it diverges immediately by the Null Test.)</em></p>
          <p>For $p > 1$, grouping terms at dyadic endpoints $n_j = 2^j - 1$ ($j \ge 1$) produces blocks whose sizes double while their denominators grow by $2^p$:</p>
          <table class="step-table">
            <thead>
              <tr><th>Block $b_j$</th><th>Index range ($2^{j-1} \le i \le 2^j - 1$)</th><th># terms</th><th>Upper bound per term</th><th>Block bound $b_j \le$</th></tr>
            </thead>
            <tbody>
              <tr><td>$b_1$</td><td>$i = 1$</td><td>$1 = 2^0$</td><td>$1 / 1^p$</td><td>$2^0 / (2^0)^p = (2^{1-p})^0 = 1$</td></tr>
              <tr><td>$b_2$</td><td>$i = 2, 3$</td><td>$2 = 2^1$</td><td>$1 / 2^p$</td><td>$2^1 / (2^1)^p = (2^{1-p})^1$</td></tr>
              <tr><td>$b_3$</td><td>$i = 4, 5, 6, 7$</td><td>$4 = 2^2$</td><td>$1 / 4^p$</td><td>$2^2 / (2^2)^p = (2^{1-p})^2$</td></tr>
              <tr><td>$b_{k+1}$</td><td>$2^k \le i \le 2^{k+1} - 1$</td><td>$2^k$</td><td>$1 / (2^k)^p$</td><td>$2^k / (2^k)^p = (2^{1-p})^k$</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p>对任意参数 $0 < p < \infty$，称下述正项级数为 <strong>$p$-调和级数（$p$-harmonic series）</strong>：</p>
          $$\sum_{k=1}^{\infty} \frac{1}{k^p} = 1 + \frac{1}{2^p} + \frac{1}{3^p} + \frac{1}{4^p} + \cdots$$
          <p><strong>敛散性完全分类（例 38，pp. 32–33）：</strong> $\sum_{k=1}^\infty \frac{1}{k^p}$ 当 <strong>$p > 1$ 时收敛</strong>，当 <strong>$p \le 1$ 时发散</strong>。<em>（补充边界：若 $p \le 0$，则 $\frac{1}{k^p} = k^{|p|} \ge 1 \not\to 0$，由项趋零判别法立知发散。）</em></p>
          <p>当 $p > 1$ 时，取二进端点 $n_j = 2^j - 1$（$j \ge 1$）加括号分组，每组项数翻倍为 $2^k$，而组内每项不超过首项 $1/(2^k)^p$：</p>
          <table class="step-table">
            <thead>
              <tr><th>分组 $b_j$</th><th>指标范围（$2^{j-1} \le i \le 2^j - 1$）</th><th>项数</th><th>组内每项上界</th><th>整组上界 $b_j \le$</th></tr>
            </thead>
            <tbody>
              <tr><td>$b_1$</td><td>$i = 1$</td><td>$1 = 2^0$</td><td>$1 / 1^p$</td><td>$2^0 / (2^0)^p = (2^{1-p})^0 = 1$</td></tr>
              <tr><td>$b_2$</td><td>$i = 2, 3$</td><td>$2 = 2^1$</td><td>$1 / 2^p$</td><td>$2^1 / (2^1)^p = (2^{1-p})^1$</td></tr>
              <tr><td>$b_3$</td><td>$i = 4, 5, 6, 7$</td><td>$4 = 2^2$</td><td>$1 / 4^p$</td><td>$2^2 / (2^2)^p = (2^{1-p})^2$</td></tr>
              <tr><td>$b_{k+1}$</td><td>$2^k \le i \le 2^{k+1} - 1$</td><td>$2^k$</td><td>$1 / (2^k)^p$</td><td>$2^k / (2^k)^p = (2^{1-p})^k$</td></tr>
            </tbody>
          </table>`,
          proofEn: String.raw`<p><strong>Proof of Example 38 (Corrected Indexing, Notes pp. 32–33):</strong></p>
          <ol>
            <li><strong>Case $p = 1$:</strong> This is the harmonic series $\sum_{k=1}^\infty \frac{1}{k}$, which diverges (Example 36).</li>
            <li><strong>Case $0 < p < 1$:</strong> For every $k \in \mathbb{N}$, $k^p \le k$ (equality at $k = 1$, strict for $k \ge 2$), so $0 < \frac{1}{k} \le \frac{1}{k^p}$. Since $\sum_{k=1}^\infty \frac{1}{k}$ diverges, $\sum_{k=1}^\infty \frac{1}{k^p}$ diverges by the Comparison Test (Theorem 23(b)).</li>
            <li><strong>Case $p > 1$ via dyadic grouping and Theorem 26(a):</strong> Set $n_j = 2^j - 1$ ($j \in \mathbb{N}$), and define the grouped terms $b_1 = 1$ and $b_{k+1} = \sum_{i=n_k+1}^{n_{k+1}} \frac{1}{i^p} = \sum_{i=2^k}^{2^{k+1}-1} \frac{1}{i^p}$ for $k \ge 1$. Each of the $n_{k+1} - n_k = 2^k$ terms in $b_{k+1}$ satisfies $\frac{1}{i^p} \le \frac{1}{(2^k)^p}$, so
            $$b_1 = 1 = (2^{1-p})^0, \qquad b_{k+1} \le \frac{2^k}{(2^k)^p} = \left(\frac{1}{2^{p-1}}\right)^k = (2^{1-p})^k \quad (k \ge 1).$$
            Summing the first $n$ grouped terms (index $k$ runs from $0$ to $n - 1$!) gives, with ratio $r := 2^{1-p} \in (0, 1)$,
            $$0 \le \sum_{j=1}^{n} b_j \le \sum_{k=0}^{n-1} \frac{2^k}{(2^k)^p} = \sum_{k=0}^{n-1} \left(\frac{1}{2^{p-1}}\right)^k = \frac{1 - (2^{1-p})^n}{1 - 2^{1-p}} < \frac{1}{1 - 2^{1-p}} \qquad (\forall n \in \mathbb{N}).$$
            By the Monotone Convergence Theorem (Theorem 14), $\sum_{j=1}^\infty b_j$ converges. Since every term $\frac{1}{k^p}$ is nonnegative, the Associative Law (Theorem 26(a)) guarantees that the ungrouped $p$-harmonic series $\sum_{k=1}^\infty \frac{1}{k^p}$ converges as well. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 38 严格证明（修正求和指标，讲义 pp. 32–33）：</strong></p>
          <ol>
            <li><strong>情形 $p = 1$：</strong> 即调和级数 $\sum_{k=1}^\infty \frac{1}{k}$，已知发散（例 36）。</li>
            <li><strong>情形 $0 < p < 1$：</strong> 对一切 $k \in \mathbb{N}$ 有 $k^p \le k$（$k = 1$ 取等，$k \ge 2$ 严格成立），故 $0 < \frac{1}{k} \le \frac{1}{k^p}$。由比较判别法（定理 23(b)）及调和级数发散，知 $\sum_{k=1}^\infty \frac{1}{k^p}$ 发散。</li>
            <li><strong>情形 $p > 1$（二进分组 + 定理 26(a)）：</strong> 令 $n_j = 2^j - 1$（$j \in \mathbb{N}$），构造分组项 $b_1 = 1$，$b_{k+1} = \sum_{i=2^k}^{2^{k+1}-1} \frac{1}{i^p}$（$k \ge 1$）。组 $b_{k+1}$ 共含 $n_{k+1} - n_k = 2^k$ 项，每项均不超过 $\frac{1}{(2^k)^p}$，故
            $$b_1 = 1 = (2^{1-p})^0, \qquad b_{k+1} \le \frac{2^k}{(2^k)^p} = \left(\frac{1}{2^{p-1}}\right)^k = (2^{1-p})^k \quad (k \ge 1).$$
            对前 $n$ 组求和（注意右侧指标 $k$ 须从 $0$ 跑到 $n - 1$！），令公比 $r := 2^{1-p} \in (0, 1)$，得
            $$0 \le \sum_{j=1}^{n} b_j \le \sum_{k=0}^{n-1} \frac{2^k}{(2^k)^p} = \sum_{k=0}^{n-1} \left(\frac{1}{2^{p-1}}\right)^k = \frac{1 - (2^{1-p})^n}{1 - 2^{1-p}} < \frac{1}{1 - 2^{1-p}} \qquad (\forall n \in \mathbb{N}).$$
            由单调收敛定理（定理 14），分组级数 $\sum_{j=1}^\infty b_j$ 收敛。因为原级数各项非负，由非负项结合律（定理 26(a)）立得原 $p$-调和级数 $\sum_{k=1}^\infty \frac{1}{k^p}$ 收敛。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>PDF Errata Note (p. 33) &amp; Role as Yardstick:</strong></p>
          <ul>
            <li><strong>Transparent PDF Erratum (p. 33):</strong> The printed PDF writes $\sum_{k=1}^n b_k \le \sum_{k=1}^n \frac{2^k}{(2^k)^p}$ (index $k = 1 \dots n$ instead of $k = 0 \dots n-1$). At $p = 2, n = 1$, the printed inequality reads $b_1 = 1 \le \frac{2}{4} = \frac{1}{2}$, which is false! Because $b_1 = 1 = \frac{2^0}{(2^0)^p}$ and $b_{k+1} \le \frac{2^k}{(2^k)^p}$, the right-hand geometric sum MUST run over $k = 0, 1, \dots, n - 1$ (which still stays strictly below $\frac{1}{1 - 2^{1-p}}$). Likewise, for $0 < p < 1$, writing $\frac{1}{k} \le \frac{1}{k^p}$ avoids the false strict inequality at $k = 1$.</li>
            <li><strong>Bridge to Chapter 5:</strong> This exact dyadic-grouping argument generalizes directly to the <em>Cauchy Condensation Test</em> (Theorem 36 in Chapter 5).</li>
          </ul>`,
          noteZh: String.raw`<p><strong>原讲义勘误说明（p. 33）与知识衔接：</strong></p>
          <ul>
            <li><strong>原 PDF 笔误纠偏（p. 33）：</strong> 原讲义写成了 $\sum_{k=1}^n b_k \le \sum_{k=1}^n \frac{2^k}{(2^k)^p}$（指标写成 $k = 1 \dots n$）。代入 $p = 2,\ n = 1$ 可见左端 $b_1 = 1$ 而右端仅 $\frac{2}{4} = \frac{1}{2}$，不等式不成立！由于 $b_1 = 1 = \frac{2^0}{(2^0)^p}$ 且 $b_{k+1} \le \frac{2^k}{(2^k)^p}$，右端等比和必须从 $k = 0$ 加到 $n - 1$，其上界依然严格小于 $\frac{1}{1 - 2^{1-p}}$。此外，$0 < p < 1$ 时写成 $\frac{1}{k} \le \frac{1}{k^p}$ 也补上了 $k = 1$ 处取等的严谨细节。</li>
            <li><strong>通往第 5 章的桥梁：</strong> 本例的二进分组法正是第 5 章<strong>柯西凝聚判别法（定理 36）</strong>的直接雏形。</li>
          </ul>`
        }
      ]
    },
    {
      id: "3.3",
      titleEn: "3.3 Absolutely and Conditionally Convergent Series (Notes pp. 33–34)",
      titleZh: "3.3 绝对收敛与条件收敛（讲义 pp. 33–34）",
      intuition: {
        en: String.raw`<p>Compare two convergent alternating series: $\sum_{k=1}^\infty (-1)^{k-1}\frac{1}{k^2}$ and $\sum_{k=1}^\infty (-1)^{k-1}\frac{1}{k}$. The first series converges even if you strip away all minus signs ($\sum 1/k^2 < \infty$): its terms shrink fast enough on their own. The second series collapses the instant you remove its minus signs ($\sum 1/k = \infty$): it survives only through a fragile tug-of-war between infinitely large positive and negative pools.</p>
        <p>Splitting every term into its nonnegative <strong>positive part</strong> $a_n^+$ and <strong>negative part</strong> $a_n^-$ exposes this fault line cleanly: <strong>absolute convergence</strong> means both pools are finite (so the series behaves just like a finite sum), whereas <strong>conditional convergence</strong> means both pools are infinite—which will produce the shocking rearrangement and product failures in Sections 3.4–3.5.</p>`,
        zh: String.raw`<p>对比两个都收敛的交错级数：$\sum_{k=1}^\infty (-1)^{k-1}\frac{1}{k^2}$ 与 $\sum_{k=1}^\infty (-1)^{k-1}\frac{1}{k}$。前者即使把负号全改成正号，正项级数 $\sum 1/k^2$ 依然收敛——它靠的是项本身衰减够快；后者一旦拿掉负号就变成发散的调和级数 $\sum 1/k = \infty$——它完全仰仗正项与负项之间极其脆弱的“相互抵消”才能勉强收敛。</p>
        <p>将通项拆成非负的<strong>正部（positive part）</strong> $a_n^+$ 与<strong>负部（negative part）</strong> $a_n^-$，这一分水岭立刻一目了然：<strong>绝对收敛</strong>意味着正项池与负项池各自有限（级数享有接近有限和的全部优良性质），而<strong>条件收敛</strong>意味着正项池与负项池双双发散至 $\infty$——这正是后两节重排反常与柯西乘积失效的真正根源。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 27 & Definitions 21–22 (Absolute Convergence Implies Convergence & Conditional Convergence, Notes pp. 33–34)",
          labelZh: "定理 27 与定义 21–22（绝对收敛必收敛、绝对收敛与条件收敛定义，讲义 pp. 33–34）",
          contentEn: String.raw`<p>Every infinite series of real numbers falls into exactly one of three mutually exclusive categories—<strong>absolutely convergent</strong>, <strong>conditionally convergent</strong>, or <strong>divergent</strong>:</p>
          <ul>
            <li><strong>Theorem 27 (Absolute Convergence $\implies$ Convergence, p. 33):</strong> If $\sum_{k=1}^\infty |a_k|$ converges, then $\sum_{k=1}^\infty a_k$ converges (and by passing the finite triangle inequality to the limit, $\left|\sum_{k=1}^\infty a_k\right| \le \sum_{k=1}^\infty |a_k|$).</li>
            <li><strong>Definition 21 (Absolutely Convergent Series, p. 33):</strong> A series $\sum_{k=1}^\infty a_k$ is <strong>absolutely convergent</strong> if $\sum_{k=1}^\infty |a_k|$ converges.</li>
            <li><strong>Definition 22 (Conditionally Convergent Series, p. 34):</strong> A series $\sum_{k=1}^\infty a_k$ is <strong>conditionally convergent</strong> if $\sum_{k=1}^\infty a_k$ converges while $\sum_{k=1}^\infty |a_k|$ diverges.</li>
            <li><strong>Example 39 (p. 34):</strong> The alternating harmonic series $\sum_{k=1}^\infty (-1)^{k-1}\frac{1}{k}$ converges (Example 37), whereas $\sum_{k=1}^\infty \left|(-1)^{k-1}\frac{1}{k}\right| = \sum_{k=1}^\infty \frac{1}{k} = \infty$ diverges (Example 36). Hence it is <strong>conditionally convergent</strong> (proving that Theorem 27 is a sufficient, not necessary, condition for convergence).</li>
          </ul>`,
          contentZh: String.raw`<p>任意实数项无穷级数必然且仅能落入三类互斥状态之一：<strong>绝对收敛</strong>、<strong>条件收敛</strong>或<strong>发散</strong>：</p>
          <ul>
            <li><strong>定理 27（绝对收敛必收敛，p. 33）：</strong> 若 $\sum_{k=1}^\infty |a_k|$ 收敛，则 $\sum_{k=1}^\infty a_k$ 必收敛（且由有限三角不等式取极限可得 $\left|\sum_{k=1}^\infty a_k\right| \le \sum_{k=1}^\infty |a_k|$）。</li>
            <li><strong>定义 21（绝对收敛级数，p. 33）：</strong> 若 $\sum_{k=1}^\infty |a_k|$ 收敛，则称级数 $\sum_{k=1}^\infty a_k$ <strong>绝对收敛（absolutely convergent）</strong>。</li>
            <li><strong>定义 22（条件收敛级数，p. 34）：</strong> 若 $\sum_{k=1}^\infty a_k$ 收敛但 $\sum_{k=1}^\infty |a_k|$ 发散，则称级数 $\sum_{k=1}^\infty a_k$ <strong>条件收敛（conditionally convergent）</strong>。</li>
            <li><strong>例 39（p. 34）：</strong> 交错调和级数 $\sum_{k=1}^\infty (-1)^{k-1}\frac{1}{k}$ 本身收敛（例 37），但取绝对值后的调和级数 $\sum_{k=1}^\infty \frac{1}{k}$ 发散（例 36），故它是<strong>条件收敛</strong>的（这也说明定理 27 只是收敛的充分而非必要条件）。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 27 via the Bolzano–Cauchy Criterion (Notes p. 33):</strong></p>
          <ol>
            <li><strong>Cauchy hypothesis on $\sum |a_k|$:</strong> Fix $\varepsilon > 0$. Because $\sum_{k=1}^\infty |a_k|$ converges, its partial-sum sequence $\left\{\sum_{k=1}^n |a_k|\right\}$ is a Cauchy sequence (Theorem 20). Hence there exists $N \in \mathbb{N}$ such that for all $m, n \ge N$,
            $$\left|\sum_{k=1}^{n} |a_k| - \sum_{k=1}^{m} |a_k|\right| < \varepsilon.$$</li>
            <li><strong>Triangle-inequality estimate for $\sum a_k$:</strong> Take any $m, n \ge N$.
              <ul>
                <li>If $m > n$, the finite triangle inequality gives
                $$\left|\sum_{k=1}^{n} a_k - \sum_{k=1}^{m} a_k\right| = \left|\sum_{k=n+1}^{m} a_k\right| \le \sum_{k=n+1}^{m} |a_k| = \left|\sum_{k=1}^{n} |a_k| - \sum_{k=1}^{m} |a_k|\right| < \varepsilon.$$</li>
                <li>If $n > m$, swap $m$ and $n$ to obtain the exact same bound $< \varepsilon$.</li>
                <li>If $m = n$, the difference is $0 < \varepsilon$.</li>
              </ul>
            </li>
            <li><strong>Conclusion:</strong> Thus $\left\{\sum_{k=1}^n a_k\right\}$ is a Cauchy sequence, so by the Bolzano–Cauchy Convergence Criterion (Theorem 20) it converges, i.e., $\sum_{k=1}^\infty a_k$ converges. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 27 柯西准则证明（讲义 p. 33）：</strong></p>
          <ol>
            <li><strong>由绝对收敛导出柯西条件：</strong> 任给 $\varepsilon > 0$。因为 $\sum_{k=1}^\infty |a_k|$ 收敛，其部分和数列 $\left\{\sum_{k=1}^n |a_k|\right\}$ 为柯西列（定理 20），故存在 $N \in \mathbb{N}$，使得对一切 $m, n \ge N$ 均有
            $$\left|\sum_{k=1}^{n} |a_k| - \sum_{k=1}^{m} |a_k|\right| < \varepsilon.$$</li>
            <li><strong>利用三角不等式控制原级数部分和之差：</strong> 任取 $m, n \ge N$：
              <ul>
                <li>当 $m > n$ 时，由有限和三角不等式得
                $$\left|\sum_{k=1}^{n} a_k - \sum_{k=1}^{m} a_k\right| = \left|\sum_{k=n+1}^{m} a_k\right| \le \sum_{k=n+1}^{m} |a_k| = \left|\sum_{k=1}^{n} |a_k| - \sum_{k=1}^{m} |a_k|\right| < \varepsilon;$$</li>
                <li>当 $n > m$ 时，互换 $m, n$ 角色同样得到严格小于 $\varepsilon$；</li>
                <li>当 $m = n$ 时，左端为 $0 < \varepsilon$。</li>
              </ul>
            </li>
            <li><strong>应用柯西收敛准则收尾：</strong> 因此 $\left\{\sum_{k=1}^n a_k\right\}$ 为柯西列，由波尔查诺–柯西收敛准则（定理 20）知其收敛，即 $\sum_{k=1}^\infty a_k$ 收敛。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Common Exam Mistake (3-Way Classification):</strong></p>
          <ul>
            <li><strong>Common Error:</strong> Testing $\sum |a_k|$, finding that $\sum |a_k|$ diverges, and immediately concluding that $\sum a_k$ diverges!</li>
            <li><strong>Why Wrong:</strong> Divergence of $\sum |a_k|$ only rules out <em>absolute</em> convergence—it leaves both <em>conditional convergence</em> (like $\sum (-1)^{k-1}/k$ or $\sum (-1)^{k-1}/\sqrt{k}$ in 2024–25 Q2f) and <em>divergence</em> open!</li>
            <li><strong>Correct Approach:</strong> Follow the two-stage decision tree: first test $\sum |a_k|$; if it converges, stop and declare <strong>absolutely convergent</strong> (Theorem 27). If $\sum |a_k|$ diverges, test the original signed series $\sum a_k$ (e.g., via Null Test, even/odd partial sums, Leibniz Test in Ch. 5, or Summation by Parts) to distinguish <strong>conditionally convergent</strong> from <strong>divergent</strong>.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>三分类考题高频误区诊断：</strong></p>
          <ul>
            <li><strong>常见错误：</strong> 先考察绝对值级数 $\sum |a_k|$，算出它发散后就直接下结论“原级数发散”！</li>
            <li><strong>为什么错：</strong> $\sum |a_k|$ 发散仅仅排除了“绝对收敛”，原级数仍可能<strong>条件收敛</strong>（如例 39 与 2024–25 Q2f 的 $\sum (-1)^{n-1}/\sqrt{n}$），也可能真正发散。</li>
            <li><strong>正确写法：</strong> 严格按两步决策：第一步查 $\sum |a_k|$，若收敛直接由定理 27 判为<strong>绝对收敛</strong>；若 $\sum |a_k|$ 发散，再回头对带符号的原级数 $\sum a_k$ 检验（项趋零判别法、奇偶部分和、第 5 章莱布尼茨判别法或分部求和），从而准确区分<strong>条件收敛</strong>与<strong>发散</strong>。</li>
          </ul>`
        },
        {
          type: "proposition",
          labelEn: "Positive/Negative Part Decomposition $a^+$ and $a^-$ (Characterization of Absolute vs. Conditional Convergence, Notes p. 33)",
          labelZh: "正部与负部分解 $a^+$、$a^-$（绝对收敛与条件收敛的结构刻画，讲义 p. 33）",
          contentEn: String.raw`<p>For every real number $a \in \mathbb{R}$, define its nonnegative <strong>positive part</strong> $a^+$ and <strong>negative part</strong> $a^-$ by</p>
          $$a^+ := \max\{0, a\} \ge 0, \qquad a^- := \max\{0, -a\} \ge 0,$$
          <p>which satisfy the two pointwise identities $|a| = a^+ + a^-$ and $a = a^+ - a^-$ (as well as $0 \le a^+ \le |a|$ and $0 \le a^- \le |a|$).</p>
          <ul>
            <li><strong>Characterization of Absolute Convergence (Notes p. 33):</strong> $\sum_{n=1}^\infty a_n$ converges <strong>absolutely</strong> if and only if <strong>both</strong> nonnegative series $\sum_{n=1}^\infty a_n^+$ and $\sum_{n=1}^\infty a_n^-$ converge.</li>
            <li><strong>Structure of Conditional Convergence (Key Engine for Riemann's Theorem):</strong> If $\sum_{n=1}^\infty a_n$ is <strong>conditionally convergent</strong>, then <strong>both</strong> $\sum_{n=1}^\infty a_n^+ = \infty$ and $\sum_{n=1}^\infty a_n^- = \infty$.</li>
          </ul>`,
          contentZh: String.raw`<p>对任意实数 $a \in \mathbb{R}$，定义其非负的<strong>正部（positive part）</strong> $a^+$ 与<strong>负部（negative part）</strong> $a^-$：</p>
          $$a^+ := \max\{0, a\} \ge 0, \qquad a^- := \max\{0, -a\} \ge 0,$$
          <p>它们恒满足两条基本恒等式 $|a| = a^+ + a^-$ 与 $a = a^+ - a^-$（以及不等式 $0 \le a^+ \le |a|$、$0 \le a^- \le |a|$）。</p>
          <ul>
            <li><strong>绝对收敛的充要刻画（讲义 p. 33）：</strong> $\sum_{n=1}^\infty a_n$ <strong>绝对收敛</strong>当且仅当正部级数 $\sum_{n=1}^\infty a_n^+$ 与负部级数 $\sum_{n=1}^\infty a_n^-$ <strong>同时收敛</strong>。</li>
            <li><strong>条件收敛的发散结构（黎曼重排定理的动力引擎）：</strong> 若 $\sum_{n=1}^\infty a_n$ <strong>条件收敛</strong>，则正部级数与负部级数必<strong>同时发散至无穷</strong>：$\sum_{n=1}^\infty a_n^+ = \infty$ 且 $\sum_{n=1}^\infty a_n^- = \infty$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Both Characterizations (Notes p. 33):</strong></p>
          <ol>
            <li><strong>Absolute convergence ($\Rightarrow$):</strong> If $\sum_{n=1}^\infty |a_n|$ converges, then since $0 \le a_n^+ \le |a_n|$ and $0 \le a_n^- \le |a_n|$ for all $n \in \mathbb{N}$, the Comparison Test (Theorem 23(a)) yields convergence of both $\sum_{n=1}^\infty a_n^+$ and $\sum_{n=1}^\infty a_n^-$.</li>
            <li><strong>Absolute convergence ($\Leftarrow$):</strong> Conversely, if both $\sum_{n=1}^\infty a_n^+$ and $\sum_{n=1}^\infty a_n^-$ converge, then by termwise linearity (Sec. 3.1.1), $\sum_{n=1}^\infty |a_n| = \sum_{n=1}^\infty (a_n^+ + a_n^-) = \sum_{n=1}^\infty a_n^+ + \sum_{n=1}^\infty a_n^-$ converges.</li>
            <li><strong>Conditional convergence ($\sum a_n^+ = \sum a_n^- = \infty$):</strong> Assume $\sum_{n=1}^\infty a_n$ converges while $\sum_{n=1}^\infty |a_n|$ diverges. Because $a_n^+, a_n^- \ge 0$, each of $\sum a_n^+$ and $\sum a_n^-$ either converges or diverges to $\infty$ (Property 4, p. 29).
              <ul>
                <li>They cannot both converge (otherwise $\sum |a_n|$ would converge by Step 2).</li>
                <li>If $\sum a_n^+$ converged while $\sum a_n^- = \infty$, then $\sum_{k=1}^n a_k = \sum_{k=1}^n a_k^+ - \sum_{k=1}^n a_k^- \to -\infty$, contradicting convergence of $\sum a_n$. Symmetrically, $\sum a_n^+ = \infty$ with $\sum a_n^-$ convergent would force $\sum_{k=1}^n a_k \to +\infty$.</li>
              </ul>
              Hence necessarily $\sum_{n=1}^\infty a_n^+ = \infty$ and $\sum_{n=1}^\infty a_n^- = \infty$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>正负部刻画完整证明（讲义 p. 33）：</strong></p>
          <ol>
            <li><strong>绝对收敛（$\Rightarrow$）：</strong> 若 $\sum_{n=1}^\infty |a_n|$ 收敛，由 $0 \le a_n^+ \le |a_n|$ 及 $0 \le a_n^- \le |a_n|$，直接由比较判别法（定理 23(a)）知 $\sum_{n=1}^\infty a_n^+$ 与 $\sum_{n=1}^\infty a_n^-$ 均收敛。</li>
            <li><strong>绝对收敛（$\Leftarrow$）：</strong> 若 $\sum_{n=1}^\infty a_n^+$ 与 $\sum_{n=1}^\infty a_n^-$ 均收敛，由级数线性加法性质（第 3.1.1 节）得 $\sum_{n=1}^\infty |a_n| = \sum_{n=1}^\infty (a_n^+ + a_n^-) = \sum_{n=1}^\infty a_n^+ + \sum_{n=1}^\infty a_n^-$ 收敛。</li>
            <li><strong>条件收敛必有双发散（$\sum a_n^+ = \sum a_n^- = \infty$）：</strong> 设 $\sum a_n$ 收敛且 $\sum |a_n|$ 发散。因 $a_n^+, a_n^- \ge 0$，两非负项级数各自要么收敛、要么发散至 $\infty$（第 3.1.1 节性质 4）。
              <ul>
                <li>二者不可能同时收敛，否则由第 2 步推出 $\sum |a_n|$ 收敛，矛盾；</li>
                <li>若 $\sum a_n^+$ 收敛而 $\sum a_n^- = \infty$，则部分和 $\sum_{k=1}^n a_k = \sum_{k=1}^n a_k^+ - \sum_{k=1}^n a_k^- \to -\infty$，与 $\sum a_n$ 收敛矛盾；反之若 $\sum a_n^+ = \infty$ 而 $\sum a_n^-$ 收敛，则部分和趋于 $+\infty$，同样矛盾。</li>
              </ul>
              因此必有 $\sum_{n=1}^\infty a_n^+ = \infty$ 且 $\sum_{n=1}^\infty a_n^- = \infty$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>PDF Erratum (p. 33) &amp; Sign Convention Warning:</strong></p>
          <ul>
            <li><strong>Transparent PDF Erratum (p. 33):</strong> The printed PDF contains a typographical slip writing $\sum_{n=1}^\infty a_n^+ + \sum_{n=1}^\infty a_n^+ = \sum_{n=1}^\infty |a_n|$; the second summand must be $a_n^-$, giving $\sum_{n=1}^\infty a_n^+ + \sum_{n=1}^\infty a_n^- = \sum_{n=1}^\infty |a_n|$.</li>
            <li><strong>Sign Convention Trap:</strong> Despite its name, the "negative part" $a^- = \max\{0, -a\}$ is always <strong>nonnegative</strong> ($a^- \ge 0$). For example, if $a = -3$, then $a^+ = 0$ and $a^- = +3$, so $a^+ - a^- = 0 - 3 = -3 = a$ and $a^+ + a^- = 3 = |a|$.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>原讲义勘误（p. 33）与符号防错提示：</strong></p>
          <ul>
            <li><strong>原 PDF 笔误纠偏（p. 33）：</strong> 原讲义将 $\sum_{n=1}^\infty a_n^+ + \sum_{n=1}^\infty a_n^- = \sum_{n=1}^\infty |a_n|$ 误印为 $\sum a_n^+ + \sum a_n^+ = \sum |a_n|$，第二项应为负部 $a_n^-$。</li>
            <li><strong>符号约定易错点：</strong> 虽然名叫“负部”，但 $a^- = \max\{0, -a\}$ 本身恒<strong>非负</strong>（$a^- \ge 0$）！例如当 $a = -3$ 时，$a^+ = 0,\ a^- = +3$，因此 $a^+ - a^- = -3 = a$ 且 $a^+ + a^- = 3 = |a|$，切勿写反加减号。</li>
          </ul>`
        }
      ]
    },
    {
      id: "3.4",
      titleEn: "3.4 Rearrangement of Series: Dirichlet & Riemann Theorems (Notes pp. 34–35)",
      titleZh: "3.4 级数的重排：狄利克雷定理与黎曼重排定理（讲义 pp. 34–35）",
      intuition: {
        en: String.raw`<p>In finite arithmetic, changing the order of summands never alters the sum ($1 - \frac{1}{2} + \frac{1}{3} = 1 + \frac{1}{3} - \frac{1}{2}$). For an infinite series, reordering via a bijection $\sigma : \mathbb{N} \to \mathbb{N}$ builds a completely different partial-sum sequence, so why should its limit stay the same?</p>
        <p>Think of your positive terms as money deposited and negative terms as withdrawals. If total deposits $\sum a_n^+$ and total withdrawals $\sum a_n^-$ are both finite (absolute convergence), then reordering transactions never changes the net balance (Dirichlet, Theorem 28). If both deposits and withdrawals are infinite while individual transactions shrink to $0$ (conditional convergence), you can schedule deposits until your balance crosses any target $\gamma$, then schedule withdrawals to dip just below $\gamma$, steering the limit to <strong>any</strong> extended real number $\gamma \in [-\infty, \infty]$ you want (Riemann, Theorem 29)!</p>`,
        zh: String.raw`<p>在有限加法中，交换加数顺序绝不改变结果（$1 - \frac{1}{2} + \frac{1}{3} = 1 + \frac{1}{3} - \frac{1}{2}$）。但对无穷级数而言，通过双射 $\sigma : \mathbb{N} \to \mathbb{N}$ 打乱项的次序后，得到的是一个全新的部分和数列，其极限为何还会保持不变？</p>
        <p>把正项看作无穷多笔收入，负项看作无穷多笔支出。若总收入 $\sum a_n^+$ 与总支出 $\sum a_n^-$ 均有限（绝对收敛），无论怎么调换记账顺序，最终净余额恒定不变（狄利克雷定理 28）。相反，若总收入与总支出均为无穷大，同时单笔金额趋于 $0$（条件收敛），你完全可以先狂记收入直到余额超过任意预设目标 $\gamma$，再记支出刚好跌破 $\gamma$，来回微调把最终极限精准操控到任意扩充实数 $\gamma \in [-\infty, \infty]$（黎曼重排定理 29）！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 28 (Dirichlet's Rearrangement Theorem for Absolutely Convergent Series, Notes p. 34)",
          labelZh: "定理 28（狄利克雷重排定理：绝对收敛级数的重排不变性，讲义 p. 34）",
          contentEn: String.raw`<p><strong>Rearrangement (Inline Definition, p. 34):</strong> Let $\sigma : \mathbb{N} \to \mathbb{N}$ be a <strong>bijection</strong> (one-to-one and onto permutation of $\mathbb{N}$). Setting $b_n := a_{\sigma(n)}$ defines a <strong>rearrangement</strong> $\{b_n\}$ of $\{a_n\}$, and $\sum_{n=1}^\infty b_n$ is called a <strong>rearrangement</strong> of $\sum_{n=1}^\infty a_n$.</p>
          <p><strong>Theorem 28 (Dirichlet, p. 34):</strong> Suppose $\sum_{n=1}^\infty a_n$ is <strong>absolutely convergent</strong>, and $\{b_n\}$ is any rearrangement of $\{a_n\}$. Then:</p>
          <ol>
            <li><strong>(a)</strong> $\sum_{n=1}^\infty b_n$ is also <strong>absolutely convergent</strong>;</li>
            <li><strong>(b)</strong> $\sum_{n=1}^\infty b_n = \sum_{n=1}^\infty a_n$.</li>
          </ol>`,
          contentZh: String.raw`<p><strong>重排定义（讲义 p. 34）：</strong> 设 $\sigma : \mathbb{N} \to \mathbb{N}$ 为自然数集到自身的<strong>双射（bijection / 置换）</strong>。令 $b_n := a_{\sigma(n)}$，称 $\{b_n\}$ 为 $\{a_n\}$ 的一个<strong>重排（rearrangement）</strong>，称级数 $\sum_{n=1}^\infty b_n$ 为 $\sum_{n=1}^\infty a_n$ 的一个重排。</p>
          <p><strong>定理 28（狄利克雷定理，Dirichlet，p. 34）：</strong> 设级数 $\sum_{n=1}^\infty a_n$ <strong>绝对收敛</strong>，$\{b_n\}$ 是 $\{a_n\}$ 的任意重排。则：</p>
          <ol>
            <li><strong>(a)</strong> $\sum_{n=1}^\infty b_n$ 依然<strong>绝对收敛</strong>；</li>
            <li><strong>(b)</strong> 重排不改变和值：$\sum_{n=1}^\infty b_n = \sum_{n=1}^\infty a_n$。</li>
          </ol>`,
          proofEn: String.raw`<p><strong>Three-Step Proof of Theorem 28 (Notes p. 34):</strong></p>
          <ol>
            <li><strong>Step 1 — Nonnegative case ($a_n \ge 0$ for all $n \in \mathbb{N}$):</strong> Fix any $M \in \mathbb{N}$ and set $M' := \max\{\sigma(1), \sigma(2), \dots, \sigma(M)\}$. Because $\sigma$ is injective, the indices $\sigma(1), \dots, \sigma(M)$ are distinct elements of $\{1, \dots, M'\}$, and every $a_k \ge 0$, so
            $$\sum_{n=1}^{M} b_n = \sum_{n=1}^{M} a_{\sigma(n)} \le \sum_{k=1}^{M'} a_k \le \sum_{k=1}^{\infty} a_k < \infty.$$
            Since $\left\{\sum_{n=1}^M b_n\right\}$ is non-decreasing and bounded above by $\sum_{k=1}^\infty a_k$, the Monotone Convergence Theorem (Theorem 14) implies $\sum_{n=1}^\infty b_n$ converges (absolutely, since $b_n \ge 0$) and $\sum_{n=1}^\infty b_n \le \sum_{n=1}^\infty a_n$.
            Now use bijectivity of $\sigma$: $a_n = b_{\sigma^{-1}(n)}$ expresses $\{a_n\}$ as a rearrangement of $\{b_n\}$ via $\sigma^{-1}$. Repeating the same argument with $(a, b, \sigma)$ replaced by $(b, a, \sigma^{-1})$ gives $\sum_{n=1}^\infty a_n \le \sum_{n=1}^\infty b_n$. Hence $\sum_{n=1}^\infty b_n = \sum_{n=1}^\infty a_n$.</li>
            <li><strong>Step 2 — Proof of (a) for general real $a_n$:</strong> Since $|b_n| = |a_{\sigma(n)}| \ge 0$ is a rearrangement of $\{|a_n|\}$ and $\sum_{n=1}^\infty |a_n|$ converges, Step 1 gives $\sum_{n=1}^\infty |b_n| = \sum_{n=1}^\infty |a_n| < \infty$, so $\sum_{n=1}^\infty b_n$ converges absolutely.</li>
            <li><strong>Step 3 — Proof of (b) via $a^+, a^-$ decomposition:</strong> By Section 3.3, absolute convergence of $\sum a_n$ and $\sum b_n$ implies that all four nonnegative series $\sum a_n^+$, $\sum a_n^-$, $\sum b_n^+$, $\sum b_n^-$ converge, with $\sum a_n = \sum a_n^+ - \sum a_n^-$ and $\sum b_n = \sum b_n^+ - \sum b_n^-$. Observing that $b_n^+ = a_{\sigma(n)}^+$ and $b_n^- = a_{\sigma(n)}^-$, Step 1 gives $\sum_{n=1}^\infty b_n^+ = \sum_{n=1}^\infty a_n^+$ and $\sum_{n=1}^\infty b_n^- = \sum_{n=1}^\infty a_n^-$. Subtracting yields $\sum_{n=1}^\infty b_n = \sum_{n=1}^\infty a_n$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 28 三步标准证明（讲义 p. 34）：</strong></p>
          <ol>
            <li><strong>第一步 —— 非负项情形（$\forall n \ge 1,\ a_n \ge 0$）：</strong> 任取 $M \in \mathbb{N}$，记 $M' := \max\{\sigma(1), \sigma(2), \dots, \sigma(M)\}$。因为 $\sigma$ 是单射，$\sigma(1), \dots, \sigma(M)$ 是 $\{1, \dots, M'\}$ 中互不相同的指标，再结合 $a_k \ge 0$ 得
            $$\sum_{n=1}^{M} b_n = \sum_{n=1}^{M} a_{\sigma(n)} \le \sum_{k=1}^{M'} a_k \le \sum_{k=1}^{\infty} a_k < \infty.$$
            由此 $\left\{\sum_{n=1}^M b_n\right\}$ 非减且以 $\sum a_k$ 为上界，由单调收敛定理（定理 14）知 $\sum_{n=1}^\infty b_n$ 收敛且 $\sum_{n=1}^\infty b_n \le \sum_{n=1}^\infty a_n$。
            再由 $\sigma$ 的双射性，记 $a_n = b_{\sigma^{-1}(n)}$，即 $\{a_n\}$ 也是 $\{b_n\}$ 通过逆双射 $\sigma^{-1}$ 得到的重排；将上述论证中的 $(a, b, \sigma)$ 换为 $(b, a, \sigma^{-1})$，同理得 $\sum_{n=1}^\infty a_n \le \sum_{n=1}^\infty b_n$。合并两方向不等式即证 $\sum_{n=1}^\infty b_n = \sum_{n=1}^\infty a_n$。</li>
            <li><strong>第二步 —— 一般实数项证明 (a)：</strong> 因 $|b_n| = |a_{\sigma(n)}| \ge 0$ 且 $\sum |a_n|$ 收敛，对非负列 $\{|a_n|\}$ 应用第一步得 $\sum_{n=1}^\infty |b_n| = \sum_{n=1}^\infty |a_n| < \infty$，故 $\sum_{n=1}^\infty b_n$ 绝对收敛。</li>
            <li><strong>第三步 —— 用正负部分解证明 (b)：</strong> 由第 3.3 节，$\sum a_n$ 与 $\sum b_n$ 的绝对收敛保证 $\sum a_n^\pm$ 与 $\sum b_n^\pm$ 四个非负项级数均收敛，且 $\sum a_n = \sum a_n^+ - \sum a_n^-$、$\sum b_n = \sum b_n^+ - \sum b_n^-$。注意到 $b_n^+ = a_{\sigma(n)}^+$ 与 $b_n^- = a_{\sigma(n)}^-$，对正负部分别用第一步得 $\sum b_n^+ = \sum a_n^+$ 与 $\sum b_n^- = \sum a_n^-$，两式相减即得 $\sum_{n=1}^\infty b_n = \sum_{n=1}^\infty a_n$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why Every Detail of the Proof Matters:</strong></p>
          <ul>
            <li><strong>Why $\sigma$ must be a bijection:</strong> Injectivity ensures no term $a_k$ is double-counted in $\sum_{n=1}^M a_{\sigma(n)} \le \sum_{k=1}^{M'} a_k$; surjectivity ensures $\sigma^{-1}$ exists so the reverse inequality $\sum a_n \le \sum b_n$ holds (without surjectivity, dropping $a_1 > 0$ would strictly lower the sum!).</li>
            <li><strong>What it rules out:</strong> Theorem 28 guarantees that for any absolutely convergent series (and for any convergent nonnegative series), you can freely reorder terms—a critical stepping stone in Cauchy's Product Theorem (Theorem 30).</li>
          </ul>`,
          noteZh: String.raw`<p><strong>证明关键点与概念边界：</strong></p>
          <ul>
            <li><strong>为何必须要求 $\sigma$ 是双射：</strong> 单射保证了 $\sum_{n=1}^M a_{\sigma(n)} \le \sum_{k=1}^{M'} a_k$ 中没有任何项被重复计数；满射保证了逆映射 $\sigma^{-1}$ 存在，从而才能反向推出 $\sum a_n \le \sum b_n$（若非满射、漏掉某个 $a_1 > 0$，和值就会严格变小）。</li>
            <li><strong>理论桥梁作用：</strong> 狄利克雷定理为绝对收敛级数发放了“任意调换求和次序的通行证”，这将在第 3.5 节柯西乘积定理（定理 30）的证明中被直接调用。</li>
          </ul>`
        },
        {
          type: "example",
          labelEn: "Example 40 & Theorem 29 (Half-Sum Rearrangement of Alternating Harmonic Series & Riemann's Theorem, Notes pp. 34–35)",
          labelZh: "例 40 与定理 29（交错调和级数重排至 A/2 与黎曼重排定理，讲义 pp. 34–35）",
          contentEn: String.raw`<p>Without absolute convergence, Dirichlet's Theorem collapses dramatically—even a clean periodic rearrangement changes the sum:</p>
          <ul>
            <li><strong>Example 40 (Half-Sum Rearrangement, pp. 34–35):</strong> Let $a_k = (-1)^{k-1}\frac{1}{k}$ and $A := \sum_{k=1}^\infty a_k \ge \frac{1}{2}$ (Example 37). Define $\sigma : \mathbb{N} \to \mathbb{N}$ by $\sigma(1) = 1$ and, for every $k \ge 1$,
            $$\sigma(3k - 1) = 4k - 2, \qquad \sigma(3k) = 4k, \qquad \sigma(3k + 1) = 2k + 1.$$
            Putting $b_n := a_{\sigma(n)}$ places <strong>one positive odd term followed by two negative even terms</strong> in each 3-term cycle:
            $$1 - \frac{1}{2} - \frac{1}{4} + \frac{1}{3} - \frac{1}{6} - \frac{1}{8} + \frac{1}{5} - \frac{1}{10} - \frac{1}{12} + \cdots + \frac{1}{2k-1} - \frac{1}{4k-2} - \frac{1}{4k} + \cdots$$
            Then $\sum_{n=1}^\infty b_n = \frac{A}{2} \neq A$ (numerically $\frac{1}{2}\ln 2 \approx 0.346574$ instead of $\ln 2 \approx 0.693147$).</li>
            <li><strong>Theorem 29 (Riemann's Rearrangement Theorem, p. 35, stated without proof in Notes):</strong> If $\sum_{n=1}^\infty a_n$ is <strong>conditionally convergent</strong> and $\gamma \in [-\infty, \infty]$ is any extended real number, then there exists a rearrangement $\{b_n\}$ of $\{a_n\}$ such that $\sum_{n=1}^\infty b_n = \gamma$. <em>(One can even construct rearrangements whose partial sums oscillate with no limit at all!)</em></li>
          </ul>`,
          contentZh: String.raw`<p>一旦失去绝对收敛，狄利克雷定理瞬间崩塌——哪怕只是极其规整的周期性重排，也会彻底改变级数的和：</p>
          <ul>
            <li><strong>例 40（交错调和级数重排得原和一半，pp. 34–35）：</strong> 令 $a_k = (-1)^{k-1}\frac{1}{k}$，记其和为 $A := \sum_{k=1}^\infty a_k \ge \frac{1}{2}$（例 37）。定义双射 $\sigma : \mathbb{N} \to \mathbb{N}$ 为 $\sigma(1) = 1$，且对任意 $k \ge 1$：
            $$\sigma(3k - 1) = 4k - 2, \qquad \sigma(3k) = 4k, \qquad \sigma(3k + 1) = 2k + 1.$$
            令 $b_n := a_{\sigma(n)}$，即每 3 项周期取<strong>“一正（奇数分母）配两负（偶数分母）”</strong>：
            $$1 - \frac{1}{2} - \frac{1}{4} + \frac{1}{3} - \frac{1}{6} - \frac{1}{8} + \frac{1}{5} - \frac{1}{10} - \frac{1}{12} + \cdots + \frac{1}{2k-1} - \frac{1}{4k-2} - \frac{1}{4k} + \cdots$$
            则该重排级数收敛于 $\frac{A}{2} \neq A$（数值上由 $\ln 2 \approx 0.693147$ 减半为 $\frac{1}{2}\ln 2 \approx 0.346574$）。</li>
            <li><strong>定理 29（黎曼重排定理，Riemann，p. 35，讲义仅陈述不证）：</strong> 若 $\sum_{n=1}^\infty a_n$ <strong>条件收敛</strong>，则对任意扩充实数 $\gamma \in [-\infty, \infty]$，均存在 $\{a_n\}$ 的一个重排 $\{b_n\}$ 使得 $\sum_{n=1}^\infty b_n = \gamma$。<em>（甚至还可以重排使其部分和无限振荡而无极限！）</em></li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Example 40 (Notes pp. 34–35) &amp; Constructive Intuition for Theorem 29:</strong></p>
          <ol>
            <li><strong>Evaluating the $3k$-th partial sum $s_{3k}$:</strong> Grouping the first $3k$ terms of $\sum b_n$ in blocks of $3$ (a finite sum, where associativity always holds!) yields
            $$s_{3k} = \sum_{n=1}^{3k} b_n = \sum_{j=1}^{k}\left(\frac{1}{2j - 1} - \frac{1}{4j - 2} - \frac{1}{4j}\right) = \sum_{j=1}^{k}\left(\frac{1}{4j - 2} - \frac{1}{4j}\right) = \frac{1}{2}\sum_{j=1}^{k}\left(\frac{1}{2j - 1} - \frac{1}{2j}\right) = \frac{1}{2}\sum_{m=1}^{2k} (-1)^{m-1}\frac{1}{m}.$$
            Since $\sum_{m=1}^{2k}(-1)^{m-1}\frac{1}{m}$ is the even partial sum of the alternating harmonic series, $\lim_{k\to\infty} s_{3k} = \frac{A}{2}$.</li>
            <li><strong>Controlling the intermediate partial sums $s_{3k+1}$ and $s_{3k+2}$ (CRITICAL — do not stop at $s_{3k}$!):</strong> Fix $\varepsilon > 0$.
              <ul>
                <li>Since $s_{3k} \to \frac{A}{2}$, choose $N \in \mathbb{N}$ so that $\left|s_{3k} - \frac{A}{2}\right| < \frac{\varepsilon}{4}$ for all $k \ge N$.</li>
                <li>Note $s_{3k+1} = s_{3k} + \frac{1}{2k+1}$. Choose $M_1 \ge N$ with $\frac{1}{2k+1} < \frac{\varepsilon}{4}$ for all $k \ge M_1$; then $\left|s_{3k+1} - \frac{A}{2}\right| \le \left|s_{3k} - \frac{A}{2}\right| + \frac{1}{2k+1} < \frac{\varepsilon}{2}$ for all $k \ge M_1$.</li>
                <li>Note $s_{3k+2} = s_{3k+1} - \frac{1}{4k+2}$. Choose $M_2 \ge M_1$ with $\frac{1}{4k+2} < \frac{\varepsilon}{2}$ for all $k \ge M_2$; then $\left|s_{3k+2} - \frac{A}{2}\right| \le \left|s_{3k+1} - \frac{A}{2}\right| + \frac{1}{4k+2} < \varepsilon$ for all $k \ge M_2$.</li>
              </ul>
              Consequently, for every $m \ge 3M_2$ (writing $m = 3k + r$ with $r \in \{0, 1, 2\}$ gives $k \ge M_2 \ge M_1 \ge N$), we have $\left|s_m - \frac{A}{2}\right| < \varepsilon$. Thus $\sum_{n=1}^\infty b_n = \frac{A}{2} \neq A$ (since $A \ge \frac{1}{2} > 0$). $\square$</li>
            <li><strong>Why Riemann's Theorem (Theorem 29) works (Intuition Sketch for finite $\gamma \in \mathbb{R}$):</strong> Separate $\{a_n\}$ into its nonnegative subsequence $\{p_j\}$ and strictly negative subsequence $\{-q_j\}$. Because $\sum a_n$ is conditionally convergent, Section 3.3 proved $\sum p_j = \infty$ and $\sum q_j = \infty$, while the Null Test gives $p_j \to 0$ and $q_j \to 0$. Repeatedly add just enough unused $p_j$'s to exceed $\gamma$ (possible since $\sum p_j = \infty$), then subtract just enough unused $q_j$'s to drop below $\gamma$ (possible since $\sum q_j = \infty$). Each overshoot past $\gamma$ is at most the single turning term $p_j$ or $q_j$, which shrinks to $0$, forcing the partial sums to converge to $\gamma$!</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 40 完整证明（讲义 pp. 34–35）与定理 29 构造直觉：</strong></p>
          <ol>
            <li><strong>计算 $3k$ 项部分和 $s_{3k}$：</strong> 对有限和 $s_{3k}$ 按每 3 项合法加括号并化简 $\frac{1}{2j-1} - \frac{1}{4j-2} = \frac{1}{4j-2}$：
            $$s_{3k} = \sum_{n=1}^{3k} b_n = \sum_{j=1}^{k}\left(\frac{1}{2j - 1} - \frac{1}{4j - 2} - \frac{1}{4j}\right) = \sum_{j=1}^{k}\left(\frac{1}{4j - 2} - \frac{1}{4j}\right) = \frac{1}{2}\sum_{j=1}^{k}\left(\frac{1}{2j - 1} - \frac{1}{2j}\right) = \frac{1}{2}\sum_{m=1}^{2k} (-1)^{m-1}\frac{1}{m}.$$
            因右端和式是原交错调和级数的偶部分和，故 $\lim_{k\to\infty} s_{3k} = \frac{A}{2}$。</li>
            <li><strong>严格控制中间部分和 $s_{3k+1}$ 与 $s_{3k+2}$（关键！不能只算到 $s_{3k}$ 就停步）：</strong> 任给 $\varepsilon > 0$：
              <ul>
                <li>由 $s_{3k} \to \frac{A}{2}$，取 $N \in \mathbb{N}$ 使对一切 $k \ge N$ 有 $\left|s_{3k} - \frac{A}{2}\right| < \frac{\varepsilon}{4}$；</li>
                <li>由 $s_{3k+1} = s_{3k} + \frac{1}{2k+1}$，取 $M_1 \ge N$ 使对一切 $k \ge M_1$ 有 $\frac{1}{2k+1} < \frac{\varepsilon}{4}$，则 $\left|s_{3k+1} - \frac{A}{2}\right| \le \left|s_{3k} - \frac{A}{2}\right| + \frac{1}{2k+1} < \frac{\varepsilon}{2}$；</li>
                <li>由 $s_{3k+2} = s_{3k+1} - \frac{1}{4k+2}$，取 $M_2 \ge M_1$ 使对一切 $k \ge M_2$ 有 $\frac{1}{4k+2} < \frac{\varepsilon}{2}$，则 $\left|s_{3k+2} - \frac{A}{2}\right| \le \left|s_{3k+1} - \frac{A}{2}\right| + \frac{1}{4k+2} < \varepsilon$。</li>
              </ul>
              因此对一切 $m \ge 3M_2$（写作 $m = 3k + r,\ r \in \{0, 1, 2\}$，必有 $k \ge M_2 \ge M_1 \ge N$），均有 $\left|s_m - \frac{A}{2}\right| < \varepsilon$。因 $A \ge \frac{1}{2} > 0$，故 $\sum_{n=1}^\infty b_n = \frac{A}{2} \neq A$。 $\square$</li>
            <li><strong>黎曼重排定理（定理 29）构造机制（以有限目标 $\gamma \in \mathbb{R}$ 为例）：</strong> 将 $\{a_n\}$ 拆成非负项子列 $\{p_j\}$ 与负项子列 $\{-q_j\}$。由第 3.3 节，条件收敛保证 $\sum p_j = \infty$ 且 $\sum q_j = \infty$，同时项趋零判别法保证 $p_j \to 0,\ q_j \to 0$。交替按序加入最少个数的正项 $p_j$ 刚好越过 $\gamma$（因 $\sum p_j = \infty$ 总能越过），再加入最少个数的负项 $-q_j$ 刚好跌破 $\gamma$（因 $\sum q_j = \infty$ 总能跌破）。每次越界误差不超过最后加上去的那一项 $p_j$ 或 $q_j$，而它们都趋于 $0$，于是重排部分和必收敛于 $\gamma$！</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Subtle Pitfall &amp; Minor PDF Errata (p. 35):</strong></p>
          <ul>
            <li><strong>Common Proof Gap:</strong> Showing only $s_{3k} \to \frac{A}{2}$ and stopping! Because $\{b_n\}$ has both positive and negative terms, Theorem 26(a) does NOT apply—you MUST control the remaining residue classes $s_{3k+1}$ and $s_{3k+2}$ (Step 2 above) AND verify that $\sigma$ is a bijection (done in Lecture Exercise 4).</li>
            <li><strong>Minor PDF Typos (p. 35):</strong> The printed PDF writes $b_k = b_{\sigma(k)}$ (means $b_k = a_{\sigma(k)}$) in Example 40, and calls $\gamma \in [-\infty, \infty]$ "any real number" in Theorem 29 (means any <em>extended</em> real number).</li>
          </ul>`,
          noteZh: String.raw`<p><strong>证明高频漏步与原讲义勘误（p. 35）：</strong></p>
          <ul>
            <li><strong>常见逻辑漏洞：</strong> 算出 $s_{3k} \to \frac{A}{2}$ 就草率结束！因为 $\{b_n\}$ 含正负项，不能倒推套用非负项结合律（定理 26(a)）——必须像第二步那样同时控制 $s_{3k+1}$ 与 $s_{3k+2}$，并且验证 $\sigma$ 确实是双射（详见本章讲义留白推导 4）。</li>
            <li><strong>原 PDF 轻微笔误（p. 35）：</strong> 例 40 印作 $b_k = b_{\sigma(k)}$（应为 $b_k = a_{\sigma(k)}$）；定理 29 称 $\gamma \in [-\infty, \infty]$ 为 “any real number”（应准确表述为扩充实数 extended real number）。</li>
          </ul>`
        }
      ]
    },
    {
      id: "3.5",
      titleEn: "3.5 Product of Series, Cauchy Product & Abel Summation by Parts (Notes pp. 35–37 & 2025–26 Q2g)",
      titleZh: "3.5 级数乘积、柯西乘积与阿贝尔分部求和（讲义 pp. 35–37 与 2025–26 Q2g）",
      intuition: {
        en: String.raw`<p>Expanding the product of two finite sums $\left(\sum_{n=1}^M a_n\right)\left(\sum_{k=1}^M b_k\right)$ produces an $M \times M$ grid of products $a_n b_k$. For two infinite series, this becomes an infinite grid $\mathbb{N} \times \mathbb{N}$ that can be traversed along squares, rows, or anti-diagonals. Summing along anti-diagonals $n + k = \text{const}$ yields the <strong>Cauchy product</strong>—precisely how polynomials and power series multiply.</p>
        <p>Yet Section 3.4 already warned us that order matters unless convergence is absolute! When both factors converge absolutely, <em>every</em> enumeration of the grid converges absolutely to $(\sum a_n)(\sum b_k)$ (Cauchy, Theorem 30); when both converge only conditionally, even the diagonal Cauchy product can blow up (Example 41 / 2024–25 Q2g). Finally, for termwise products $u_n v_n$ (a 1D sum rather than a 2D grid), <strong>Abel Summation by Parts</strong> provides the discrete analogue of integration by parts—the exact key behind 2025–26 Q2(g).</p>`,
        zh: String.raw`<p>展开两个有限和的乘积 $\left(\sum_{n=1}^M a_n\right)\left(\sum_{k=1}^M b_k\right)$ 会得到一张 $M \times M$ 的乘积网格 $a_n b_k$。推广到两个无穷级数时，网格变为无穷二维阵 $\mathbb{N} \times \mathbb{N}$，可以按正方形壳层、按行或按反对角线来加总。沿反对角线 $n + k = \text{常数}$ 收集同类项，便得到<strong>柯西乘积（Cauchy product）</strong>——它正是第 6 章幂级数相乘的自然法则。</p>
        <p>但第 3.4 节已经敲响警钟：没有绝对收敛，求和次序的改变可能毁掉极限！两级数都绝对收敛时，按任意双射次序加总整张二维阵均绝对收敛于原和之积（柯西定理 30）；若两级数均仅条件收敛，就连最规整的柯西乘积也可能发散（例 41 / 2024–25 Q2g）。最后，面对一维逐项乘积级数 $\sum u_n v_n$，<strong>阿贝尔分部求和（Abel Summation by Parts）</strong>充当了离散版的分部积分，正是攻克 2025–26 Q2(g) 压轴证明的钥匙。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 30 (Cauchy's Theorem on Products of Absolutely Convergent Series, Notes pp. 35–36)",
          labelZh: "定理 30（柯西定理：绝对收敛级数按任意次序的乘积，讲义 pp. 35–36）",
          contentEn: String.raw`<p>Consider the infinite product array $(a_n b_k)_{n, k \ge 1}$ of two series $\sum_{n=1}^\infty a_n$ and $\sum_{n=1}^\infty b_n$. Any ordering of all entries in this array is specified by a bijection $s \mapsto (n_s, k_s)$ from $\mathbb{N}$ onto $\mathbb{N} \times \mathbb{N}$, producing the single series $\sum_{s=1}^\infty a_{n_s} b_{k_s}$.</p>
          <p><strong>Theorem 30 (Cauchy, pp. 35–36):</strong> Assume $\sum_{n=1}^\infty a_n$ and $\sum_{n=1}^\infty b_n$ are <strong>absolutely convergent</strong> series of real numbers. Then for <strong>every</strong> bijection $s \mapsto (n_s, k_s)$ from $\mathbb{N}$ onto $\mathbb{N} \times \mathbb{N}$, the series $\sum_{s=1}^\infty a_{n_s} b_{k_s}$ is <strong>absolutely convergent</strong>, and</p>
          $$\sum_{s=1}^{\infty} a_{n_s} b_{k_s} = \left(\sum_{n=1}^{\infty} a_n\right)\left(\sum_{n=1}^{\infty} b_n\right).$$`,
          contentZh: String.raw`<p>考虑两个级数 $\sum_{n=1}^\infty a_n$ 与 $\sum_{n=1}^\infty b_n$ 构成的全部乘积二维阵 $(a_n b_k)_{n, k \ge 1}$。任意遍历该二维阵全部元素的次序都对应一个从 $\mathbb{N}$ 到 $\mathbb{N} \times \mathbb{N}$ 的双射 $s \mapsto (n_s, k_s)$，由此形成单重级数 $\sum_{s=1}^\infty a_{n_s} b_{k_s}$。</p>
          <p><strong>定理 30（柯西定理，Cauchy，pp. 35–36）：</strong> 假设实数项级数 $\sum_{n=1}^\infty a_n$ 与 $\sum_{n=1}^\infty b_n$ 均<strong>绝对收敛</strong>。则对<strong>任意</strong>双射 $s \mapsto (n_s, k_s) : \mathbb{N} \to \mathbb{N} \times \mathbb{N}$，级数 $\sum_{s=1}^\infty a_{n_s} b_{k_s}$ 均<strong>绝对收敛</strong>，且其和与遍历次序无关：</p>
          $$\sum_{s=1}^{\infty} a_{n_s} b_{k_s} = \left(\sum_{n=1}^{\infty} a_n\right)\left(\sum_{n=1}^{\infty} b_n\right).$$`,
          proofEn: String.raw`<p><strong>Two-Part Proof of Theorem 30 (Synthesizing MCT, Dirichlet &amp; Associative Law, Notes p. 36):</strong></p>
          <ol>
            <li><strong>Part 1 — Absolute convergence of $\sum_{s=1}^\infty a_{n_s} b_{k_s}$:</strong> Fix any $M \in \mathbb{N}$, and let $J := \max\{n_s, k_s : s = 1, \dots, M\}$. Because $s \mapsto (n_s, k_s)$ is injective, all $M$ pairs $(n_s, k_s)$ are distinct elements of the $J \times J$ grid $\{1, \dots, J\}^2$. Since every $|a_i b_j| \ge 0$ and the partial sums of $\sum |a_n|$ and $\sum |b_k|$ are bounded above by their convergent sums,
            $$\sum_{s=1}^{M} |a_{n_s} b_{k_s}| \le \sum_{i=1}^{J}\sum_{j=1}^{J} |a_i|\,|b_j| = \left(\sum_{i=1}^{J} |a_i|\right)\left(\sum_{j=1}^{J} |b_j|\right) \le \left(\sum_{n=1}^{\infty} |a_n|\right)\left(\sum_{k=1}^{\infty} |b_k|\right) < \infty.$$
            The partial sums $\sum_{s=1}^M |a_{n_s} b_{k_s}|$ are therefore non-decreasing and bounded above independently of $M$. By the Monotone Convergence Theorem (Theorem 14), $\sum_{s=1}^\infty a_{n_s} b_{k_s}$ converges absolutely.</li>
            <li><strong>Part 2 — Computing the sum via square shells:</strong> Since $\sum_{s=1}^\infty a_{n_s} b_{k_s}$ converges absolutely, Dirichlet's Theorem (Theorem 28) permits rearranging it without altering its value into the <em>square-shell ordering</em>:
            $$a_1 b_1 + a_1 b_2 + a_2 b_2 + a_2 b_1 + a_1 b_3 + a_2 b_3 + a_3 b_3 + a_3 b_2 + a_3 b_1 + \cdots$$
            This rearranged series is also convergent (in fact absolutely), so by the Associative Law (Theorem 26(b)) we may group the $m$th L-shaped shell of $2m - 1$ terms together:
            $$(a_1 b_1) + (a_1 b_2 + a_2 b_2 + a_2 b_1) + (a_1 b_3 + a_2 b_3 + a_3 b_3 + a_3 b_2 + a_3 b_1) + \cdots$$
            Denote the partial sums of this grouped series by $S_m$, and let $A_m := \sum_{n=1}^m a_n$, $B_m := \sum_{k=1}^m b_k$. By construction, the first $m$ shells cover the exact $m \times m$ square $\{1, \dots, m\}^2$, so $S_m = A_m B_m$ for every $m \in \mathbb{N}$. By the Product Law for sequences (Theorem 12(b)),
            $$\sum_{s=1}^{\infty} a_{n_s} b_{k_s} = \lim_{m\to\infty} S_m = \lim_{m\to\infty} (A_m B_m) = \left(\sum_{n=1}^{\infty} a_n\right)\left(\sum_{k=1}^{\infty} b_k\right). \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 30 两步证明（单调收敛 + 狄利克雷重排 + 结合律综合大合唱，讲义 p. 36）：</strong></p>
          <ol>
            <li><strong>第一步 —— 证明 $\sum_{s=1}^\infty a_{n_s} b_{k_s}$ 绝对收敛：</strong> 任取 $M \in \mathbb{N}$，记 $J := \max\{n_s, k_s : s = 1, \dots, M\}$。由于双射 $s \mapsto (n_s, k_s)$ 为单射，这 $M$ 个二元组是正方形网格 $\{1, \dots, J\}^2$ 中互不相同的格点。结合非负性及绝对收敛级数部分和不超过总和的性质，得
            $$\sum_{s=1}^{M} |a_{n_s} b_{k_s}| \le \sum_{i=1}^{J}\sum_{j=1}^{J} |a_i|\,|b_j| = \left(\sum_{i=1}^{J} |a_i|\right)\left(\sum_{j=1}^{J} |b_j|\right) \le \left(\sum_{n=1}^{\infty} |a_n|\right)\left(\sum_{k=1}^{\infty} |b_k|\right) < \infty.$$
            可见非减数列 $\left\{\sum_{s=1}^M |a_{n_s} b_{k_s}|\right\}$ 有与 $M$ 无关的常数上界，由单调收敛定理（定理 14）知 $\sum_{s=1}^\infty a_{n_s} b_{k_s}$ 绝对收敛。</li>
            <li><strong>第二步 —— 用正方形壳层重排求值：</strong> 既已绝对收敛，由狄利克雷定理（定理 28）可将其无损重排为逐层包覆的正方形壳层次序：
            $$a_1 b_1 + a_1 b_2 + a_2 b_2 + a_2 b_1 + a_1 b_3 + a_2 b_3 + a_3 b_3 + a_3 b_2 + a_3 b_1 + \cdots$$
            该重排级数依然收敛，故可由结合律（定理 26(b)）将第 $m$ 个 L 形壳层的 $2m - 1$ 项加括号合并：
            $$(a_1 b_1) + (a_1 b_2 + a_2 b_2 + a_2 b_1) + (a_1 b_3 + a_2 b_3 + a_3 b_3 + a_3 b_2 + a_3 b_1) + \cdots$$
            记此分组级数的前 $m$ 项部分和为 $S_m$，并令 $A_m := \sum_{n=1}^m a_n$、$B_m := \sum_{k=1}^m b_k$。前 $m$ 个壳层恰好不重不漏地拼出 $m \times m$ 方阵 $\{1, \dots, m\}^2$，故对一切 $m \in \mathbb{N}$ 有 $S_m = A_m B_m$。由数列乘法极限定理（定理 12(b)），
            $$\sum_{s=1}^{\infty} a_{n_s} b_{k_s} = \lim_{m\to\infty} S_m = \lim_{m\to\infty} (A_m B_m) = \left(\sum_{n=1}^{\infty} a_n\right)\left(\sum_{k=1}^{\infty} b_k\right). \quad \square$$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why Every Theorem in Chapter 4 Feeds Into Theorem 30:</strong> Notice the clean chain of logic: Part 1 uses <strong>MCT</strong> (Ch. 3) to get absolute convergence; Part 2 invokes <strong>Dirichlet's Theorem</strong> (Thm. 28) to switch from arbitrary bijection $(n_s, k_s)$ to square shells, then invokes the <strong>Associative Law</strong> (Thm. 26(b)) to bracket each shell into $S_m = A_m B_m$. <em>Proof polish:</em> Directly bounding $\sum_{i=1}^J |a_i| \le \sum_{n=1}^\infty |a_n|$ avoids the PDF's slightly loose phrasing "passing to the limit as $J \to \infty$" while $M$ is fixed.</p>`,
          noteZh: String.raw`<p><strong>全章定理的汇流点：</strong> 请体会定理 30 证明的架构之美——第一步靠<strong>单调收敛定理</strong>拿下绝对收敛；第二步用<strong>狄利克雷重排定理（定理 28）</strong>把任意双射切到正方形壳层，再用<strong>结合律（定理 26(b)）</strong>加括号凑出 $S_m = A_m B_m$。<em>细节打磨：</em> 直接用非负级数部分和不超过总和 $\sum_{i=1}^J |a_i| \le \sum_{n=1}^\infty |a_n|$，比原讲义在固定 $M$ 时写“令 $J \to \infty$”更加严谨流畅。</p>`
        },
        {
          type: "definition",
          labelEn: "Definition 23, Mertens & Abel Theorems, and Example 41 (1-Indexed Cauchy Product & Conditional Failure, Notes pp. 36–37)",
          labelZh: "定义 23、Mertens 与 Abel 定理及例 41（1 起标柯西乘积与条件收敛发散反例，讲义 pp. 36–37）",
          contentEn: String.raw`<p>Grouping the infinite product array $(a_n b_k)_{n, k \ge 1}$ along anti-diagonals $k + j = n$ ($n = 2, 3, 4, \dots$) produces the most important product series in analysis:</p>
          <ul>
            <li><strong>Definition 23 (Cauchy Product of 1-Indexed Series, p. 37):</strong> The <strong>Cauchy product</strong> of $\sum_{n=1}^\infty a_n$ and $\sum_{n=1}^\infty b_n$ is the series
            $$\sum_{n=2}^{\infty} c_n := \sum_{n=2}^{\infty}\left(\sum_{k=1}^{n-1} a_k b_{n-k}\right) = a_1 b_1 + (a_1 b_2 + a_2 b_1) + (a_1 b_3 + a_2 b_2 + a_3 b_1) + \cdots$$
            <em>(Index convention bridge: for 0-indexed power series $\sum_{n=0}^\infty a_n x^n$ in Chapter 6, the same diagonal rule shifts to $\sum_{n=0}^\infty \left(\sum_{k=0}^n a_k b_{n-k}\right) x^n$.)</em></li>
            <li><strong>Hierarchy of Cauchy Product Convergence Theorems (Notes p. 36):</strong></li>
          </ul>
          <table class="step-table">
            <thead>
              <tr><th>Result</th><th>Hypotheses on $\sum a_n$ &amp; $\sum b_n$</th><th>Conclusion on Cauchy Product $\sum_{n=2}^\infty c_n$</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Cauchy (Thm. 30 + Thm. 26(b))</strong></td><td><strong>Both</strong> converge absolutely</td><td>Converges <strong>absolutely</strong> to $(\sum a_n)(\sum b_n)$</td></tr>
              <tr><td><strong>Mertens (p. 36, unproved)</strong></td><td>Both converge; <strong>at least one</strong> absolutely</td><td><strong>Converges</strong> to $(\sum a_n)(\sum b_n)$</td></tr>
              <tr><td><strong>Abel (p. 36, unproved)</strong></td><td>Both converge (possibly both conditionally)</td><td><strong>If</strong> $\sum c_n$ converges, its value MUST be $(\sum a_n)(\sum b_n)$</td></tr>
              <tr><td><strong>Example 41 (p. 37 / 2024–25 Q2g)</strong></td><td>Both conditionally convergent: $a_n = b_n = \frac{(-1)^{n-1}}{\sqrt{n}}$</td><td>Cauchy product <strong>diverges</strong> ($|c_n| \not\to 0$)!</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p>将乘积二维阵 $(a_n b_k)_{n, k \ge 1}$ 按反对角线 $k + j = n$（$n = 2, 3, 4, \dots$）分组相加，即得到分析学中最核心的级数乘积形式：</p>
          <ul>
            <li><strong>定义 23（1 起标级数的柯西乘积，Cauchy Product，p. 37）：</strong> 级数 $\sum_{n=1}^\infty a_n$ 与 $\sum_{n=1}^\infty b_n$ 的<strong>柯西乘积</strong>定义为
            $$\sum_{n=2}^{\infty} c_n := \sum_{n=2}^{\infty}\left(\sum_{k=1}^{n-1} a_k b_{n-k}\right) = a_1 b_1 + (a_1 b_2 + a_2 b_1) + (a_1 b_3 + a_2 b_2 + a_3 b_1) + \cdots$$
            <em>（指标对照提示：第 6 章幂级数从 $n = 0$ 起标，同一反对角线规则自然平移为 $\sum_{n=0}^\infty \left(\sum_{k=0}^n a_k b_{n-k}\right) x^n$，切勿混用起始指标！）</em></li>
            <li><strong>柯西乘积收敛定理谱系对照（讲义 p. 36）：</strong></li>
          </ul>
          <table class="step-table">
            <thead>
              <tr><th>定理 / 例题</th><th>对因子级数 $\sum a_n,\ \sum b_n$ 的条件</th><th>对柯西乘积 $\sum_{n=2}^\infty c_n$ 的结论</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>柯西定理（定理 30 + 26(b)）</strong></td><td><strong>两者均</strong>绝对收敛</td><td><strong>绝对收敛</strong>于 $(\sum a_n)(\sum b_n)$</td></tr>
              <tr><td><strong>Mertens 定理（p. 36 提及）</strong></td><td>两者均收敛，且<strong>至少一个</strong>绝对收敛</td><td><strong>收敛</strong>于 $(\sum a_n)(\sum b_n)$</td></tr>
              <tr><td><strong>Abel 定理（p. 36 提及）</strong></td><td>两者均收敛（允许均条件收敛）</td><td><strong>若</strong> $\sum c_n$ 收敛，则其值必等于 $(\sum a_n)(\sum b_n)$</td></tr>
              <tr><td><strong>例 41（p. 37 / 2024–25 Q2g）</strong></td><td>两者均条件收敛：$a_n = b_n = \frac{(-1)^{n-1}}{\sqrt{n}}$</td><td>柯西乘积<strong>发散</strong>（$|c_n| \not\to 0$）！</td></tr>
            </tbody>
          </table>`,
          proofEn: String.raw`<p><strong>Rigorous Proof of Example 41 / 2024–25 Q2(g) (With Corrected Lower Bounds, Notes p. 37):</strong></p>
          <ol>
            <li><strong>Computing the $n$th Cauchy-product term $c_n$ ($n \ge 2$):</strong> Take $a_n = b_n = (-1)^{n-1}\frac{1}{\sqrt{n}}$ ($n \ge 1$). Both $\sum a_n$ and $\sum b_n$ are conditionally convergent (convergent by the alternating-series argument, while $\sum 1/\sqrt{n}$ diverges by Example 38 with $p = \frac{1}{2}$). By Definition 23, for every $n \ge 2$,
            $$c_n = \sum_{k=1}^{n-1} a_k b_{n-k} = \sum_{k=1}^{n-1} \frac{(-1)^{k-1}}{\sqrt{k}} \cdot \frac{(-1)^{n-k-1}}{\sqrt{n-k}} = (-1)^{n-2} \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n - k)}}.$$</li>
            <li><strong>Two airtight lower bounds on $|c_n|$ (correcting PDF p. 37):</strong>
              <ul>
                <li><em>Method A (Direct elementary bound):</em> For every $1 \le k \le n - 1$, both $k < n$ and $n - k < n$, so $\sqrt{k}\sqrt{n-k} < \sqrt{n}\sqrt{n} = n$. Summing over the $n - 1$ terms yields
                $$|c_n| = \sum_{k=1}^{n-1} \frac{1}{\sqrt{k}\sqrt{n - k}} > \sum_{k=1}^{n-1} \frac{1}{n} = \frac{n - 1}{n} \ge \frac{1}{2} \qquad (\forall n \ge 2).$$</li>
                <li><em>Method B (Sharper AM–GM bound):</em> By AM–GM, $\sqrt{k(n - k)} \le \frac{k + (n - k)}{2} = \frac{n}{2}$, so $\frac{1}{\sqrt{k(n-k)}} \ge \frac{2}{n}$ for every $1 \le k \le n - 1$, giving
                $$|c_n| \ge \sum_{k=1}^{n-1} \frac{2}{n} = \frac{2(n - 1)}{n} \ge 1 \qquad (\forall n \ge 2).$$
                <em>(In fact, $|c_n|$ is a Riemann sum for $\int_0^1 \frac{dx}{\sqrt{x(1-x)}} = \pi$, so $|c_n| \to \pi \approx 3.14159$!)</em></li>
              </ul>
            </li>
            <li><strong>Applying the Null Test:</strong> Under either bound, $|c_n| \ge \frac{1}{2}$ (indeed $\ge 1$) for all $n \ge 2$, so $c_n \not\to 0$. By the Null Test (Sec. 3.1.1), the Cauchy product $\sum_{n=2}^\infty c_n$ <strong>diverges</strong>. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 41 / 2024–25 Q2(g) 严格证明（修正下界放缩，讲义 p. 37）：</strong></p>
          <ol>
            <li><strong>写出第 $n$ 项柯西乘积通项 $c_n$（$n \ge 2$）：</strong> 设 $a_n = b_n = (-1)^{n-1}\frac{1}{\sqrt{n}}$（$n \ge 1$），两个级数均条件收敛（交错收敛，但取绝对值为 $p = \frac{1}{2}$ 级数发散）。按定义 23，对一切 $n \ge 2$，所有乘积项的符号完全一致为 $(-1)^{k-1}(-1)^{n-k-1} = (-1)^{n-2}$：
            $$c_n = \sum_{k=1}^{n-1} a_k b_{n-k} = (-1)^{n-2} \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n - k)}}.$$</li>
            <li><strong>给出两种无懈可击的下界估计（修正原 PDF 第 37 页错误）：</strong>
              <ul>
                <li><em>方法一（直接放缩法）：</em> 对每个 $1 \le k \le n - 1$，均有 $k < n$ 且 $n - k < n$，故 $\sqrt{k}\sqrt{n-k} < \sqrt{n}\sqrt{n} = n$。对全部 $n - 1$ 项求和得
                $$|c_n| = \sum_{k=1}^{n-1} \frac{1}{\sqrt{k}\sqrt{n - k}} > \sum_{k=1}^{n-1} \frac{1}{n} = \frac{n - 1}{n} \ge \frac{1}{2} \qquad (\forall n \ge 2).$$</li>
                <li><em>方法二（均值不等式 AM–GM 精确下界）：</em> 由均值不等式 $\sqrt{k(n - k)} \le \frac{k + (n - k)}{2} = \frac{n}{2}$，得 $\frac{1}{\sqrt{k(n-k)}} \ge \frac{2}{n}$，求和立得
                $$|c_n| \ge \sum_{k=1}^{n-1} \frac{2}{n} = \frac{2(n - 1)}{n} \ge 1 \qquad (\forall n \ge 2).$$
                <em>（数值上 $|c_n|$ 实为 $\int_0^1 \frac{dx}{\sqrt{x(1-x)}} = \pi$ 的黎曼和，故 $|c_n| \to \pi \approx 3.14159$！）</em></li>
              </ul>
            </li>
            <li><strong>调用项趋零判别法：</strong> 无论采用哪种下界，均有 $|c_n| \ge \frac{1}{2}$（乃至 $\ge 1$），故 $c_n \not\to 0$。由项趋零判别法（第 3.1.1 节），柯西乘积 $\sum_{n=2}^\infty c_n$ <strong>发散</strong>。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Examiner Feedback (2024–25 Q2g) &amp; PDF Erratum (p. 37):</strong></p>
          <ul>
            <li><strong>Examiner Pitfall (2024–25 Q2g):</strong> The 2024–25 exam tested Example 41 verbatim, and the examiner wrote: <em>"This part turned out to be challenging, because most students forgot the definition of Cauchy product of the two series."</em> Memorize $c_n = \sum_{k=1}^{n-1} a_k b_{n-k}$ ($n \ge 2$) for 1-indexed series and note how $(-1)^{k-1}(-1)^{n-k-1} = (-1)^{n-2}$ pulls out of the sum so all terms add constructively!</li>
            <li><strong>Transparent PDF Erratum (p. 37):</strong> The printed PDF writes $\sum_{k=1}^{n-1} \frac{1}{\sqrt{k}\sqrt{n-k}} > \sum_{k=1}^{n-1} \frac{1}{\sqrt{n}\sqrt{n}} = 1$. In fact, $\sum_{k=1}^{n-1} \frac{1}{n} = \frac{n-1}{n}$ (there are $n - 1$ summands, not $n$), and at $n = 2$ we have $|c_2| = \frac{1}{\sqrt{1}\sqrt{1}} = 1$, which is NOT strictly $> 1$! Using either $> \frac{n-1}{n} \ge \frac{1}{2}$ or AM–GM $\ge \frac{2(n-1)}{n} \ge 1$ makes the proof 100% rigorous for every $n \ge 2$.</li>
          </ul>`,
          noteZh: String.raw`<p><strong>考官反馈（2024–25 Q2g）与原讲义勘误（p. 37）：</strong></p>
          <ul>
            <li><strong>考官警示（2024–25 Q2g）：</strong> 2024–25 年期末 Q2(g) 原封不动考查了例 41，考官反馈直指失分主因：<em>“most students forgot the definition of Cauchy product of the two series.”</em> 务必牢记 1 起标柯西乘积通项 $c_n = \sum_{k=1}^{n-1} a_k b_{n-k}$（$n \ge 2$），并观察因子 $(-1)^{k-1}(-1)^{n-k-1} = (-1)^{n-2}$ 提到求和号外，导致所有正数同向叠加！</li>
            <li><strong>原 PDF 笔误纠偏（p. 37）：</strong> 原讲义误印为 $\sum_{k=1}^{n-1}\frac{1}{\sqrt{k}\sqrt{n-k}} > \sum_{k=1}^{n-1}\frac{1}{\sqrt{n}\sqrt{n}} = 1$。事实上，求和只有 $n - 1$ 项而非 $n$ 项，故 $\sum_{k=1}^{n-1}\frac{1}{n} = \frac{n-1}{n} \neq 1$；而且代入 $n = 2$ 时 $|c_2| = \frac{1}{\sqrt{1}\sqrt{1}} = 1$，根本不严格大于 $1$！改用 $> \frac{n-1}{n} \ge \frac{1}{2}$ 或均值不等式 $\ge \frac{2(n-1)}{n} \ge 1$，即可使对一切 $n \ge 2$ 的证明完全严密。</li>
          </ul>`
        },
        {
          type: "method",
          labelEn: "Abel Summation by Parts (Discrete Integration by Parts for Series, 2025–26 Q2g Technique)",
          labelZh: "阿贝尔分部求和法（级数离散分部积分与 2025–26 Q2g 核心技巧）",
          contentEn: String.raw`<p>When a series involves a termwise product $\sum u_n v_n$ (or weighted differences $n(a_n - a_{n+1})$), ordinary comparison often fails because signs alternate or weights grow. <strong>Abel Summation by Parts</strong> transfers a finite difference from one factor onto the cumulative sum of the other:</p>
          <ul>
            <li><strong>General Abel Summation by Parts Identity:</strong> Let $\{u_n\}_{n=1}^\infty$ and $\{v_n\}_{n=1}^\infty$ be real sequences, and define partial sums $U_n := \sum_{k=1}^n u_k$ (with $U_0 := 0$). Then for every $N \in \mathbb{N}$,
            $$\sum_{n=1}^{N} u_n v_n = U_N v_{N+1} + \sum_{n=1}^{N} U_n (v_n - v_{n+1}) = U_N v_N - \sum_{n=1}^{N-1} U_n (v_{n+1} - v_n).$$</li>
            <li><strong>2025–26 Q2(g) Specialization ($u_n = 1 \implies U_n = n$, $v_n = a_n$):</strong> Substituting $U_n = n$ and $v_n = a_n$ immediately produces the exact identity highlighted in the 2025–26 examiner feedback:
            $$\sum_{n=1}^{N} n(a_n - a_{n+1}) = \sum_{n=1}^{N} a_n - N a_{N+1} \quad \Longleftrightarrow \quad \sum_{n=1}^{N} a_n = \sum_{n=1}^{N} n(a_n - a_{n+1}) + N a_{N+1}.$$</li>
          </ul>`,
          contentZh: String.raw`<p>当级数呈现逐项乘积 $\sum u_n v_n$ 或加权差分 $n(a_n - a_{n+1})$ 形式时，直接比较法常因变号或权重递增而束手无策。<strong>阿贝尔分部求和（Abel Summation by Parts）</strong>将差分算子从一个因子转移到另一个因子的部分和上，是积分分部法的离散对应：</p>
          <ul>
            <li><strong>一般阿贝尔分部求和恒等式：</strong> 设 $\{u_n\}_{n=1}^\infty$ 与 $\{v_n\}_{n=1}^\infty$ 为实数列，记部分和 $U_n := \sum_{k=1}^n u_k$（约定 $U_0 := 0$）。则对任意 $N \in \mathbb{N}$，
            $$\sum_{n=1}^{N} u_n v_n = U_N v_{N+1} + \sum_{n=1}^{N} U_n (v_n - v_{n+1}) = U_N v_N - \sum_{n=1}^{N-1} U_n (v_{n+1} - v_n).$$</li>
            <li><strong>2025–26 Q2(g) 特化恒等式（取 $u_n = 1 \implies U_n = n,\ v_n = a_n$）：</strong> 代入即得 2025–26 官方考官反馈点出的核心恒等式：
            $$\sum_{n=1}^{N} n(a_n - a_{n+1}) = \sum_{n=1}^{N} a_n - N a_{N+1} \quad \Longleftrightarrow \quad \sum_{n=1}^{N} a_n = \sum_{n=1}^{N} n(a_n - a_{n+1}) + N a_{N+1}.$$</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Algebraic Derivation of Both Identities:</strong></p>
          <ol>
            <li><strong>General identity via $u_n = U_n - U_{n-1}$:</strong> Rewrite each term using $u_n = U_n - U_{n-1}$ ($U_0 = 0$) and shift the index $m = n - 1$ in the second sum:
            $$\sum_{n=1}^{N} u_n v_n = \sum_{n=1}^{N} (U_n - U_{n-1}) v_n = \sum_{n=1}^{N} U_n v_n - \sum_{m=0}^{N-1} U_m v_{m+1} = U_N v_N + \sum_{n=1}^{N-1} U_n (v_n - v_{n+1}).$$
            Adding and subtracting $U_N v_{N+1}$ converts the boundary term cleanly into
            $$U_N v_N + \sum_{n=1}^{N-1} U_n (v_n - v_{n+1}) = U_N v_{N+1} + U_N (v_N - v_{N+1}) + \sum_{n=1}^{N-1} U_n (v_n - v_{n+1}) = U_N v_{N+1} + \sum_{n=1}^{N} U_n (v_n - v_{n+1}).$$</li>
            <li><strong>Direct telescoping check for 2025–26 Q2(g):</strong> Setting $U_n = n$ and $v_n = a_n$ (or expanding directly):
            $$\sum_{n=1}^{N} n(a_n - a_{n+1}) = \sum_{n=1}^{N} n a_n - \sum_{n=1}^{N} n a_{n+1} = \sum_{n=1}^{N} n a_n - \sum_{m=2}^{N+1} (m - 1) a_m = a_1 + \sum_{m=2}^{N} \big(m - (m - 1)\big) a_m - N a_{N+1} = \sum_{n=1}^{N} a_n - N a_{N+1}. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>两式代数恒等推导：</strong></p>
          <ol>
            <li><strong>利用 $u_n = U_n - U_{n-1}$ 推导一般式：</strong> 代入 $u_n = U_n - U_{n-1}$（$U_0 = 0$），并对第二项令 $m = n - 1$ 平移指标：
            $$\sum_{n=1}^{N} u_n v_n = \sum_{n=1}^{N} (U_n - U_{n-1}) v_n = \sum_{n=1}^{N} U_n v_n - \sum_{m=0}^{N-1} U_m v_{m+1} = U_N v_N + \sum_{n=1}^{N-1} U_n (v_n - v_{n+1}).$$
            再补入并减去边界项 $U_N v_{N+1}$，即将 $n = N$ 并入求和号内：
            $$U_N v_N + \sum_{n=1}^{N-1} U_n (v_n - v_{n+1}) = U_N v_{N+1} + \sum_{n=1}^{N} U_n (v_n - v_{n+1}).$$</li>
            <li><strong>2025–26 Q2(g) 特化式直接展开核验：</strong> 取 $U_n = n,\ v_n = a_n$（或直接拆项错位平移 $m = n + 1$）：
            $$\sum_{n=1}^{N} n(a_n - a_{n+1}) = \sum_{n=1}^{N} n a_n - \sum_{m=2}^{N+1} (m - 1) a_m = a_1 + \sum_{m=2}^{N} a_m - N a_{N+1} = \sum_{n=1}^{N} a_n - N a_{N+1}. \quad \square$$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Examiner Feedback &amp; Accuracy Trap (2025–26 Q2g):</strong></p>
          <ul>
            <li><strong>Examiner Comment:</strong> <em>"This part was not answered very well in general; a few students got the key step right though; sometimes they did not write everything accurately. The key observation is that $\sum_{n=1}^N n(a_n - a_{n+1}) = \sum_{n=1}^N a_n - N a_{N+1}$."</em></li>
            <li><strong>Where Students Lose the Final Mark:</strong> The hypothesis gives convergence of $\{n a_n\}$ (say $n a_n \to L$), whereas the boundary term is $N a_{N+1}$ (mismatched indices $N$ vs. $N + 1$!). Do <strong>not</strong> casually assert "$N a_{N+1} \to L$": explicitly rewrite
            $$N a_{N+1} = \frac{N}{N + 1} \cdot (N + 1) a_{N+1} \longrightarrow 1 \cdot L = L \qquad (N \to \infty)$$
            using the Product Law for sequences! (See Lecture Exercise 6 for the complete proof and the bonus fact that $L$ actually must equal $0$.)</li>
          </ul>`,
          noteZh: String.raw`<p><strong>考官反馈与满分细节陷阱（2025–26 Q2g）：</strong></p>
          <ul>
            <li><strong>考官评语：</strong> <em>“This part was not answered very well in general; a few students got the key step right though; sometimes they did not write everything accurately. The key observation is that $\sum_{n=1}^N n(a_n - a_{n+1}) = \sum_{n=1}^N a_n - N a_{N+1}$.”</em></li>
            <li><strong>最易丢分的最后一步：</strong> 题干给的是数列 $\{n a_n\}$ 收敛（设极限为 $L$），但恒等式边界项是指标错位的 $N a_{N+1}$！切忌含糊一笔带过写成“故 $N a_{N+1} \to L$”，必须显式配凑为
            $$N a_{N+1} = \frac{N}{N + 1} \cdot (N + 1) a_{N+1} \longrightarrow 1 \cdot L = L \qquad (N \to \infty)$$
            并用数列乘法法则说明收敛！（完整证明及“事实上必有 $L = 0$”的进阶推论见本章讲义拓展题 6。）</li>
          </ul>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "sas-ch4-ex1",
      sourceEn: "Lecture Notes Sec. 3.1.1 — Theorem 23 Omitted Proof (Comparison Test, Notes p. 30)",
      sourceZh: "讲义第 3.1.1 节 —— 定理 23 留白证明（比较判别法与非负前提反例，讲义 p. 30）",
      questionEn: String.raw`<p>In Notes p. 30, the proof of <strong>Theorem 23 (Comparison Test)</strong> is omitted with the remark <em>"by considering the corresponding sequences of partial sums of the two series, and by applying the monotone convergence theorem."</em></p>
      <ol>
        <li>Give a complete, rigorous proof of both parts of Theorem 23: if $0 \le a_k \le b_k$ for all $k \in \mathbb{N}$, then (a) $\sum_{k=1}^\infty b_k$ converges $\implies \sum_{k=1}^\infty a_k$ converges (with $\sum_{k=1}^\infty a_k \le \sum_{k=1}^\infty b_k$); and (b) $\sum_{k=1}^\infty a_k$ diverges $\implies \sum_{k=1}^\infty b_k$ diverges.</li>
        <li>Show by an explicit counterexample that part (a) fails if the hypothesis $0 \le a_k$ is omitted (leaving only $a_k \le b_k$).</li>
      </ol>`,
      questionZh: String.raw`<p>讲义第 30 页略去了<strong>定理 23（比较判别法）</strong>的详细证明，仅提示“考察两级数的部分和数列并应用单调收敛定理”。</p>
      <ol>
        <li>补全定理 23 两部分的严格证明：若对一切 $k \in \mathbb{N}$ 满足 $0 \le a_k \le b_k$，则 (a) $\sum_{k=1}^\infty b_k$ 收敛 $\implies \sum_{k=1}^\infty a_k$ 收敛（且 $\sum_{k=1}^\infty a_k \le \sum_{k=1}^\infty b_k$）；(b) $\sum_{k=1}^\infty a_k$ 发散 $\implies \sum_{k=1}^\infty b_k$ 发散。</li>
        <li>构造显式反例说明：若删去非负条件 $0 \le a_k$（仅保留 $a_k \le b_k$），结论 (a) 不成立。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Nonnegativity turns partial sums into non-decreasing sequences, so convergence is completely equivalent to boundedness above (Monotone Convergence Theorem, Theorem 14).</p>
      <ol>
        <li><strong>Proof of (a) and (b):</strong> Define the partial sums $A_n := \sum_{k=1}^n a_k$ and $B_n := \sum_{k=1}^n b_k$ for $n \in \mathbb{N}$.
          <ul>
            <li><em>Monotonicity &amp; pointwise order:</em> Since $0 \le a_k \le b_k$ for every $k \in \mathbb{N}$, we have $A_{n+1} - A_n = a_{n+1} \ge 0$ and $B_{n+1} - B_n = b_{n+1} \ge 0$, so both $\{A_n\}$ and $\{B_n\}$ are non-decreasing. Summing $0 \le a_k \le b_k$ from $k = 1$ to $n$ gives $0 \le A_n \le B_n$ for all $n \in \mathbb{N}$.</li>
            <li><em>Part (a):</em> Suppose $\sum_{k=1}^\infty b_k$ converges to $B := \lim_{n\to\infty} B_n \in \mathbb{R}$. Because $\{B_n\}$ is non-decreasing, $B = \sup\{B_n : n \in \mathbb{N}\}$, so $B_n \le B$ for every $n \in \mathbb{N}$. Hence $A_n \le B_n \le B$ for every $n \in \mathbb{N}$, proving $\{A_n\}$ is non-decreasing and bounded above by $B$. By the Monotone Convergence Theorem (Theorem 14), $\{A_n\}$ converges to some $A \in \mathbb{R}$ (i.e. $\sum_{k=1}^\infty a_k$ converges), and order preservation for limits (Lemma 3) gives $A = \lim_{n\to\infty} A_n \le \lim_{n\to\infty} B_n = B$.</li>
            <li><em>Part (b):</em> This is the exact contrapositive of (a). Suppose $\sum_{k=1}^\infty a_k$ diverges. If $\sum_{k=1}^\infty b_k$ were convergent, then part (a) would force $\sum_{k=1}^\infty a_k$ to converge—a contradiction. Hence $\sum_{k=1}^\infty b_k$ must diverge (in fact, to $+\infty$ since $b_k \ge 0$).</li>
          </ul>
        </li>
        <li><strong>Counterexample when $0 \le a_k$ is dropped:</strong> Take $a_k = -1$ and $b_k = \frac{1}{2^k}$ (or even $b_k = 0$) for all $k \in \mathbb{N}$. Then $a_k < b_k$ holds for every $k$ and $\sum_{k=1}^\infty b_k = 1$ converges, yet $A_n = -n \to -\infty$, so $\sum_{k=1}^\infty a_k$ diverges. (Note why divergence must be to $-\infty$ rather than oscillation: whenever $a_k \le b_k$ and $\sum_{k=1}^\infty b_k$ converges, the nonnegative series $\sum_{k=1}^\infty (b_k - a_k)$ either converges or diverges to $+\infty$, so $\sum_{k=1}^\infty a_k$ can only converge or diverge to $-\infty$—it can never oscillate without limit.) $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 各项非负使部分和数列单调非减，从而级数收敛与否完全等价于部分和数列是否有上界（单调收敛定理 14）。</p>
      <ol>
        <li><strong>第 1 问 —— 证明 (a) 与 (b)：</strong> 对 $n \in \mathbb{N}$ 记部分和 $A_n := \sum_{k=1}^n a_k$ 与 $B_n := \sum_{k=1}^n b_k$。
          <ul>
            <li><em>单调性与逐项序关系：</em> 因 $0 \le a_k \le b_k$，故 $A_{n+1} - A_n = a_{n+1} \ge 0$、$B_{n+1} - B_n = b_{n+1} \ge 0$，即 $\{A_n\}$ 与 $\{B_n\}$ 均非减；且对前 $n$ 项累加得 $0 \le A_n \le B_n$（$\forall n \in \mathbb{N}$）。</li>
            <li><em>证明 (a)：</em> 设 $\sum_{k=1}^\infty b_k = B \in \mathbb{R}$。因 $\{B_n\}$ 非减收敛于 $B$，故 $B = \sup\{B_n : n \in \mathbb{N}\}$，从而对一切 $n$ 有 $A_n \le B_n \le B$。于是 $\{A_n\}$ 非减且有上界 $B$，由单调收敛定理（定理 14）知 $\{A_n\}$ 收敛于某实数 $A$（即 $\sum a_k$ 收敛），且由数列极限保序性（引理 3）得 $A \le B$。</li>
            <li><em>证明 (b)：</em> 直接取 (a) 的逆否命题：若 $\sum a_k$ 发散，假设 $\sum b_k$ 收敛，则由 (a) 必推出 $\sum a_k$ 收敛，矛盾！故 $\sum b_k$ 发散（且因 $b_k \ge 0$ 必发散至 $+\infty$）。</li>
          </ul>
        </li>
        <li><strong>第 2 问 —— 去掉非负前提的反例：</strong> 取 $a_k = -1,\ b_k = 2^{-k}$（或 $b_k = 0$）。对一切 $k \in \mathbb{N}$ 均有 $a_k < b_k$ 且 $\sum b_k = 1$ 收敛，但 $A_n = -n \to -\infty$，故 $\sum a_k$ 发散。（顺带指出为何发散必趋于 $-\infty$ 而不会振荡：当 $a_k \le b_k$ 且 $\sum_{k=1}^\infty b_k$ 收敛时，非负项级数 $\sum_{k=1}^\infty (b_k - a_k)$ 要么收敛、要么发散至 $+\infty$，因此 $\sum_{k=1}^\infty a_k$ 只能收敛或发散至 $-\infty$，绝不可能振荡发散。） $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Whenever you apply the Comparison Test on an exam, always explicitly verify $0 \le a_k \le b_k$ (both the lower bound $0$ AND the upper bound $b_k$!)—missing $a_k \ge 0$ leaves the door open to negative-term counterexamples.`,
      keyPointZh: String.raw`考场使用比较判别法时，务必写全双边不等式 $0 \le a_k \le b_k$（既查非负下界 $0$，又查放缩上界 $b_k$）；漏写非负性会直接造成逻辑漏洞。`
    },
    {
      id: "sas-ch4-ex2",
      sourceEn: "Lecture Notes Sec. 3.1.1 — Theorem 24 Converse Proof (Comparison test', Notes p. 30)",
      sourceZh: "讲义第 3.1.1 节 —— 定理 24 反向留白证明（极限比较判别法，讲义 p. 30）",
      questionEn: String.raw`<p>In Notes p. 30, <strong>Theorem 24 (Limit Comparison Test / "Comparison test'")</strong> states that if $a_k > 0$, $b_k > 0$ for all $k \in \mathbb{N}$ and $\lim_{k\to\infty} \frac{a_k}{b_k} = l \in (0, \infty)$, then $\sum_{k=1}^\infty a_k$ converges if and only if $\sum_{k=1}^\infty b_k$ converges. The notes prove only the direction "$\sum b_k$ converges $\implies \sum a_k$ converges" and leave the converse as an exercise.</p>
      <p>Write a complete proof of the converse ("$\sum_{k=1}^\infty a_k$ converges $\implies \sum_{k=1}^\infty b_k$ converges"), paying careful attention to why $\varepsilon$ cannot be chosen arbitrarily large in this direction.</p>`,
      questionZh: String.raw`<p>讲义第 30 页在证明<strong>定理 24（极限比较判别法，Comparison test'）</strong>时，仅给出了“$\sum b_k$ 收敛 $\implies \sum a_k$ 收敛”的证明，而将反方向留作读者自证。</p>
      <p>请完整证明反方向：若 $a_k > 0,\ b_k > 0$（$\forall k \in \mathbb{N}$），$\lim_{k\to\infty}\frac{a_k}{b_k} = l \in (0, \infty)$，且 $\sum_{k=1}^\infty a_k$ 收敛，则 $\sum_{k=1}^\infty b_k$ 收敛；并明确说明为何此处 $\varepsilon$ 不能任意取大。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $l > 0$, choosing a specific tolerance strictly smaller than $l$ (such as $\varepsilon = \frac{l}{2}$) guarantees $l - \varepsilon > 0$, allowing us to divide by $l - \varepsilon$ to bound $b_k$ above by a constant multiple of $a_k$ on a tail.</p>
      <ol>
        <li><strong>Choosing $\varepsilon \in (0, l)$ deliberately:</strong> Since $l \in (0, \infty)$, set $\varepsilon := \frac{l}{2} > 0$. By the $\varepsilon$-$N$ definition of $\lim_{k\to\infty}\frac{a_k}{b_k} = l$ (Definition 13), there exists $N \in \mathbb{N}$ such that for all $k > N$,
        $$\left|\frac{a_k}{b_k} - l\right| < \frac{l}{2} \quad \Longrightarrow \quad \frac{l}{2} < \frac{a_k}{b_k} < \frac{3l}{2}.$$
        <em>(Why arbitrary $\varepsilon > 0$ fails here: if we picked $\varepsilon \ge l$, then $l - \varepsilon \le 0$, so the lower inequality $(l - \varepsilon) b_k < a_k$ would become trivial or reverse direction upon dividing by $l - \varepsilon$!)</em></li>
        <li><strong>Inverting the lower inequality on the tail $k > N$:</strong> Since $b_k > 0$ and $\frac{l}{2} > 0$, multiplying $\frac{l}{2} < \frac{a_k}{b_k}$ by $\frac{2 b_k}{l} > 0$ gives
        $$0 < b_k < \frac{2}{l} a_k \qquad (\forall k > N).$$</li>
        <li><strong>Applying Tail Invariance (Theorem 25), Linearity &amp; Comparison (Theorem 23):</strong>
          <ul>
            <li>Because $\sum_{k=1}^\infty a_k$ converges, the tail series $\sum_{k=N+1}^\infty a_k$ converges by Theorem 25.</li>
            <li>By scalar linearity (Sec. 3.1.1), $\sum_{k=N+1}^\infty \frac{2}{l} a_k$ converges.</li>
            <li>Since $0 < b_k < \frac{2}{l} a_k$ for all $k > N$, Theorem 23(a) implies that $\sum_{k=N+1}^\infty b_k$ converges.</li>
            <li>Finally, applying Theorem 25 again restores the first $N$ terms, proving that $\sum_{k=1}^\infty b_k$ converges. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><em>Alternative shortcut via Quotient Law:</em> Since $l \in (0, \infty)$ is nonzero, $\lim_{k\to\infty}\frac{b_k}{a_k} = \frac{1}{l} \in (0, \infty)$ (Theorem 12(c)), so applying the already-proved forward direction with the roles of $a_k$ and $b_k$ swapped immediately gives the converse!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 紧抓 $l > 0$，专门选取严格小于 $l$ 的正数（例如 $\varepsilon = \frac{l}{2}$），确保 $l - \varepsilon > 0$，从而能在尾部将 $b_k$ 用 $a_k$ 的正常数倍从上方控制住。</p>
      <ol>
        <li><strong>精准选取 $\varepsilon \in (0, l)$：</strong> 因为 $l \in (0, \infty)$，取 $\varepsilon := \frac{l}{2} > 0$。由 $\lim_{k\to\infty}\frac{a_k}{b_k} = l$ 的 $\varepsilon$–$N$ 定义（定义 13），存在 $N \in \mathbb{N}$，使得对一切 $k > N$ 有
        $$\left|\frac{a_k}{b_k} - l\right| < \frac{l}{2} \quad \Longrightarrow \quad \frac{l}{2} < \frac{a_k}{b_k} < \frac{3l}{2}.$$
        <em>（为何此处不能任取 $\varepsilon > 0$：若误取 $\varepsilon \ge l$，则 $l - \varepsilon \le 0$，下界 $(l - \varepsilon)b_k < a_k$ 要么退化为废话 $0 < a_k$，要么同除负数时不等号反向，无法反解 $b_k$ 的上界！）</em></li>
        <li><strong>反解尾部上界（$k > N$）：</strong> 因为 $b_k > 0$ 且 $\frac{l}{2} > 0$，将 $\frac{l}{2} < \frac{a_k}{b_k}$ 两边同乘 $\frac{2 b_k}{l} > 0$，得
        $$0 < b_k < \frac{2}{l} a_k \qquad (\forall k > N).$$</li>
        <li><strong>串联尾部不变性（定理 25）、数乘线性性与比较判别法（定理 23）：</strong>
          <ul>
            <li>因 $\sum_{k=1}^\infty a_k$ 收敛，由定理 25 知尾部级数 $\sum_{k=N+1}^\infty a_k$ 收敛；</li>
            <li>由数乘性质（第 3.1.1 节），$\sum_{k=N+1}^\infty \frac{2}{l} a_k$ 收敛；</li>
            <li>由 $0 < b_k < \frac{2}{l} a_k$（$k > N$）及定理 23(a)，知 $\sum_{k=N+1}^\infty b_k$ 收敛；</li>
            <li>再次应用定理 25 补回前 $N$ 项，即证 $\sum_{k=1}^\infty b_k$ 收敛。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><em>对称捷径解法：</em> 因 $l \in (0, \infty)$ 非零，由数列商极限定理（定理 12(c)）立得 $\lim_{k\to\infty}\frac{b_k}{a_k} = \frac{1}{l} \in (0, \infty)$，直接将正向结论中的 $a_k$ 与 $b_k$ 互换角色即得证！</p>`,
      keyPointEn: String.raw`In any limit proof requiring a positive lower bound from $x_k \to l > 0$, always fix $\varepsilon = l/2$ (never leave $\varepsilon > 0$ unrestricted); this exact move recurs in Quotient Rule, Limit Comparison, and Ratio/Root Test proofs.`,
      keyPointZh: String.raw`凡是从 $x_k \to l > 0$ 导出正下界的证明，切记显式取定 $\varepsilon = l/2$（而非笼统写“任取 $\varepsilon > 0$”）；该技巧在极限商法则、极限比较法及比值/根值判别法中反复出现。`
    },
    {
      id: "sas-ch4-ex3",
      sourceEn: "Lecture Notes Sec. 3.2 — Theorem 26(a) Omitted Case l = ∞ (Associative Law, Notes p. 32)",
      sourceZh: "讲义第 3.2 节 —— 定理 26(a) 留白情形 l = ∞ 验证（非负项级数结合律，讲义 p. 32）",
      questionEn: String.raw`<p>In Notes p. 32, the proof of <strong>Theorem 26(a)</strong> verifies the finite-limit case $0 \le l < \infty$ of the equivalence $\lim_{n\to\infty} s_n = l \iff \lim_{i\to\infty} S_i = l$ for a nonnegative series $\sum_{k=1}^\infty a_k$ ($a_k \ge 0$) and its grouped series $\sum_{i=1}^\infty b_i$ ($S_i = s_{n_i}$), and notes: <em>"The case of $l = \infty$ can be verified in a similar way."</em></p>
      <p>Write a complete proof of the $l = \infty$ case directly from the definition of divergence to $\infty$ (Definition 14), explicitly proving both directions ($\Rightarrow$ and $\Leftarrow$).</p>`,
      questionZh: String.raw`<p>讲义第 32 页在证明<strong>定理 26(a)</strong>（非负项级数结合律）时，仅详细展开了有限极限情形 $0 \le l < \infty$，并对 $l = \infty$ 的情形留白称“可类似验证”。</p>
      <p>设 $a_k \ge 0$（$\forall k \in \mathbb{N}$），$\{n_i\}$ 为严格递增正整数列，记 $s_n = \sum_{k=1}^n a_k$，$S_i = \sum_{j=1}^i b_j = s_{n_i}$。请严格依据发散至 $\infty$ 的定义（定义 14），完整证明双向等价：$\lim_{n\to\infty} s_n = \infty \iff \lim_{i\to\infty} S_i = \infty$。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Use the induction inequality $n_i \ge i$ together with monotonicity of $\{s_n\}$ ($a_k \ge 0$) to transfer the threshold $M$ cleanly between $s_n$ and its subsequence $S_i = s_{n_i}$.</p>
      <ol>
        <li><strong>Preliminary lemma ($n_i \ge i$ for all $i \in \mathbb{N}$):</strong> We prove $n_i \ge i$ by mathematical induction. For $i = 1$, $n_1 \in \mathbb{N} = \{1, 2, \dots\}$ gives $n_1 \ge 1$. Assuming $n_i \ge i$, strict monotonicity of $\{n_i\}$ in $\mathbb{N}$ forces $n_{i+1} \ge n_i + 1 \ge i + 1$. Thus $n_i \ge i$ for all $i \in \mathbb{N}$.</li>
        <li><strong>Forward direction ($\lim_{n\to\infty} s_n = \infty \implies \lim_{i\to\infty} S_i = \infty$):</strong> Fix any $M \in \mathbb{R}$. Since $s_n \to \infty$, by Definition 14 there exists $N \in \mathbb{N}$ such that $s_n > M$ for all $n \ge N$. Take $I := N$. Then for every $i \ge I$, Step 1 gives $n_i \ge i \ge N$, whence
        $$S_i = s_{n_i} > M \qquad (\forall i \ge I).$$
        Hence $\lim_{i\to\infty} S_i = \infty$. <em>(Notice this direction does not even require $a_k \ge 0$: it holds for any sequence diverging to $\infty$!)</em></li>
        <li><strong>Converse direction ($\lim_{i\to\infty} S_i = \infty \implies \lim_{n\to\infty} s_n = \infty$):</strong> Fix any $M \in \mathbb{R}$. Since $S_i \to \infty$, by Definition 14 there exists $I \in \mathbb{N}$ such that $S_I = s_{n_I} > M$. Set $N := n_I \in \mathbb{N}$. Because $a_k \ge 0$ for all $k \in \mathbb{N}$, the partial-sum sequence $\{s_n\}$ is non-decreasing, so for every $n \ge N = n_I$,
        $$s_n \ge s_{n_I} = S_I > M.$$
        Therefore $\lim_{n\to\infty} s_n = \infty$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 结合归纳不等式 $n_i \ge i$ 与非负项级数部分和 $\{s_n\}$ 的单调非减性，在任意给定的大阈值 $M$ 下双向传递发散至 $\infty$ 的定义（定义 14）。</p>
      <ol>
        <li><strong>预备引理（归纳证明 $\forall i \in \mathbb{N},\ n_i \ge i$）：</strong> 当 $i = 1$ 时，$n_1 \in \mathbb{N} = \{1, 2, \dots\}$ 故 $n_1 \ge 1$；若 $n_i \ge i$，由严格递增的正整数列性质知 $n_{i+1} \ge n_i + 1 \ge i + 1$。由数学归纳法得 $n_i \ge i$ 对一切 $i \in \mathbb{N}$ 成立。</li>
        <li><strong>正向证明（$s_n \to \infty \implies S_i \to \infty$）：</strong> 任给 $M \in \mathbb{R}$。由 $s_n \to \infty$（定义 14），存在 $N \in \mathbb{N}$ 使对一切 $n \ge N$ 有 $s_n > M$。令 $I := N$，则对一切 $i \ge I$，由预备引理有 $n_i \ge i \ge N$，从而
        $$S_i = s_{n_i} > M \qquad (\forall i \ge I).$$
        故 $\lim_{i\to\infty} S_i = \infty$。<em>（注：正向甚至不依赖 $a_k \ge 0$，对任意发散至 $\infty$ 的数列及其子列均成立。）</em></li>
        <li><strong>反向证明（$S_i \to \infty \implies s_n \to \infty$）：</strong> 任给 $M \in \mathbb{R}$。由 $S_i \to \infty$（定义 14），存在 $I \in \mathbb{N}$ 使得 $S_I = s_{n_I} > M$。取 $N := n_I \in \mathbb{N}$。因 $a_k \ge 0$，部分和数列 $\{s_n\}$ 单调非减，故对一切 $n \ge N = n_I$ 均有
        $$s_n \ge s_{n_I} = S_I > M.$$
        由此证得 $\lim_{n\to\infty} s_n = \infty$。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Notice the asymmetry of hypotheses: the forward step ($s_n \to \infty \implies s_{n_i} \to \infty$) uses only $n_i \ge i$, while the converse step ($s_{n_i} \to \infty \implies s_n \to \infty$) relies crucially on monotonicity ($a_k \ge 0$) so $\{s_n\}$ cannot dip back below $M$ between $n_i$ and $n_{i+1}$!`,
      keyPointZh: String.raw`体会两个方向对前提的依赖差异：正向只需子列指标 $n_i \ge i$；反向则必须仰仗非负性带来的单调递增，确保 $s_n$ 不会在 $n_i$ 与 $n_{i+1}$ 之间掉回 $M$ 以下。`
    },
    {
      id: "sas-ch4-ex4",
      sourceEn: "Lecture Notes Sec. 3.4 — Example 40 Bijection Verification (Notes p. 35)",
      sourceZh: "讲义第 3.4 节 —— 例 40 留白验证（证明重排映射 σ 为 N 到 N 的双射，讲义 p. 35）",
      questionEn: String.raw`<p>In <strong>Example 40 (Notes pp. 34–35)</strong>, the half-sum rearrangement of the alternating harmonic series is defined via the map $\sigma : \mathbb{N} \to \mathbb{N}$ given by $\sigma(1) = 1$, and for each $k \in \mathbb{N}$,</p>
      $$\sigma(3k - 1) = 4k - 2, \qquad \sigma(3k) = 4k, \qquad \sigma(3k + 1) = 2k + 1.$$
      <p>The notes state <em>"One can check that $\sigma$ is indeed a bijection between two copies of the set of natural numbers."</em> Verify rigorously that (a) $\sigma$ is well-defined on all of $\mathbb{N}$ with values in $\mathbb{N}$, and (b) $\sigma$ is bijective by exhibiting its explicit inverse $\sigma^{-1} : \mathbb{N} \to \mathbb{N}$.</p>`,
      questionZh: String.raw`<p><strong>例 40（讲义 pp. 34–35）</strong>构造了将交错调和级数重排至 $\frac{A}{2}$ 的映射 $\sigma : \mathbb{N} \to \mathbb{N}$：$\sigma(1) = 1$，且对任意 $k \in \mathbb{N}$，</p>
      $$\sigma(3k - 1) = 4k - 2, \qquad \sigma(3k) = 4k, \qquad \sigma(3k + 1) = 2k + 1.$$
      <p>讲义在此留白“读者可自行检验 $\sigma$ 确实是 $\mathbb{N}$ 到 $\mathbb{N}$ 的双射”。请严格验证：(a) $\sigma$ 在整个 $\mathbb{N}$ 上良定义且取值落入 $\mathbb{N}$；(b) 通过显式构造逆映射 $\sigma^{-1} : \mathbb{N} \to \mathbb{N}$ 证明 $\sigma$ 是双射。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Partition the domain $\mathbb{N}$ by remainders modulo $3$ and the codomain $\mathbb{N}$ by remainders modulo $4$ (splitting evens into $\equiv 2$ and $\equiv 0 \pmod 4$, while grouping all odds together); each piece is an affine bijection.</p>
      <ol>
        <li><strong>Well-definedness on $\mathbb{N}$:</strong> Every $n \in \mathbb{N}$ has a unique remainder modulo $3$, giving four pairwise disjoint sets whose union is $\mathbb{N}$:
          <ul>
            <li>$\{1\}$ ($n = 1$), mapped to $1 \in \mathbb{N}$;</li>
            <li>$\{3k + 1 : k \in \mathbb{N}\} = \{4, 7, 10, \dots\}$ ($n \equiv 1 \pmod 3,\ n \ge 4$), mapped to $2k + 1 \in \{3, 5, 7, \dots\} \subset \mathbb{N}$;</li>
            <li>$\{3k - 1 : k \in \mathbb{N}\} = \{2, 5, 8, \dots\}$ ($n \equiv 2 \pmod 3$), mapped to $4k - 2 \in \{2, 6, 10, \dots\} \subset \mathbb{N}$;</li>
            <li>$\{3k : k \in \mathbb{N}\} = \{3, 6, 9, \dots\}$ ($n \equiv 0 \pmod 3$), mapped to $4k \in \{4, 8, 12, \dots\} \subset \mathbb{N}$.</li>
          </ul>
          Hence $\sigma(n)$ is uniquely defined and lies in $\mathbb{N}$ for every $n \in \mathbb{N}$.</li>
        <li><strong>Constructing the explicit inverse $\sigma^{-1} : \mathbb{N} \to \mathbb{N}$:</strong> Notice that the four image sets above—$\{1\}$, $\{3, 5, 7, \dots\}$, $\{2, 6, 10, \dots\}$, and $\{4, 8, 12, \dots\}$—are pairwise disjoint and partition $\mathbb{N}$ (odd $= 1$ or $2k+1$; even $\equiv 2 \pmod 4$; even $\equiv 0 \pmod 4$). Define $\tau : \mathbb{N} \to \mathbb{N}$ by
        $$\tau(m) := \begin{cases} 1, & m = 1, \\[4pt] 3k + 1, & m = 2k + 1 \text{ with } k \in \mathbb{N} \; (\text{i.e. odd } m \ge 3), \\[4pt] 3k - 1, & m = 4k - 2 \text{ with } k \in \mathbb{N} \; (\text{i.e. } m \equiv 2 \pmod 4), \\[4pt] 3k, & m = 4k \text{ with } k \in \mathbb{N} \; (\text{i.e. } m \equiv 0 \pmod 4). \end{cases}$$</li>
        <li><strong>Verifying $\tau(\sigma(n)) = n$ and $\sigma(\tau(m)) = m$:</strong> Checking each of the four branches directly:
          <ul>
            <li>$n = 1$: $\tau(\sigma(1)) = \tau(1) = 1$, and $\sigma(\tau(1)) = \sigma(1) = 1$.</li>
            <li>$n = 3k + 1 \ (k \ge 1)$: $\sigma(3k + 1) = 2k + 1$ (odd $\ge 3$), so $\tau(2k + 1) = 3k + 1$; conversely, $\sigma(\tau(2k + 1)) = \sigma(3k + 1) = 2k + 1$.</li>
            <li>$n = 3k - 1 \ (k \ge 1)$: $\sigma(3k - 1) = 4k - 2$ ($\equiv 2 \pmod 4$), so $\tau(4k - 2) = 3k - 1$; conversely, $\sigma(\tau(4k - 2)) = \sigma(3k - 1) = 4k - 2$.</li>
            <li>$n = 3k \ (k \ge 1)$: $\sigma(3k) = 4k$ ($\equiv 0 \pmod 4$), so $\tau(4k) = 3k$; conversely, $\sigma(\tau(4k)) = \sigma(3k) = 4k$.</li>
          </ul>
          Because $\tau$ is a two-sided inverse of $\sigma$, $\sigma : \mathbb{N} \to \mathbb{N}$ is both injective and surjective, i.e., a bijection. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 按模 $3$ 余数划分定义域 $\mathbb{N}$，按奇偶与模 $4$ 余数划分陪域 $\mathbb{N}$，使每一分支都是一一对应的线性映射，从而直接写出双边逆映射。</p>
      <ol>
        <li><strong>验证良定义性：</strong> 每个正整数 $n \in \mathbb{N}$ 模 $3$ 有唯一余数，从而 $\mathbb{N}$ 被无交划分为四个集合：
          <ul>
            <li>$\{1\}$，映至 $1 \in \mathbb{N}$；</li>
            <li>$\{3k + 1 : k \in \mathbb{N}\} = \{4, 7, 10, \dots\}$，映至全部大于 $1$ 的奇数 $2k + 1 \in \{3, 5, 7, \dots\} \subset \mathbb{N}$；</li>
            <li>$\{3k - 1 : k \in \mathbb{N}\} = \{2, 5, 8, \dots\}$，映至全部模 $4$ 余 $2$ 的偶数 $4k - 2 \in \{2, 6, 10, \dots\} \subset \mathbb{N}$；</li>
            <li>$\{3k : k \in \mathbb{N}\} = \{3, 6, 9, \dots\}$，映至全部 $4$ 的倍数 $4k \in \{4, 8, 12, \dots\} \subset \mathbb{N}$。</li>
          </ul>
          故对任意 $n \in \mathbb{N}$，$\sigma(n)$ 唯一确定且属于 $\mathbb{N}$。</li>
        <li><strong>构造显式逆映射 $\tau : \mathbb{N} \to \mathbb{N}$：</strong> 上述四个像集 $\{1\}$、$\{3, 5, 7, \dots\}$、$\{2, 6, 10, \dots\}$、$\{4, 8, 12, \dots\}$ 同样两两不交且并集恰为 $\mathbb{N}$。据此定义 $\tau : \mathbb{N} \to \mathbb{N}$：
        $$\tau(m) := \begin{cases} 1, & m = 1, \\[4pt] 3k + 1, & m = 2k + 1 \ (k \in \mathbb{N},\ \text{即大于 } 1 \text{ 的奇数}), \\[4pt] 3k - 1, & m = 4k - 2 \ (k \in \mathbb{N},\ \text{即 } m \equiv 2 \pmod 4), \\[4pt] 3k, & m = 4k \ (k \in \mathbb{N},\ \text{即 } m \equiv 0 \pmod 4). \end{cases}$$</li>
        <li><strong>逐分支核验 $\tau(\sigma(n)) = n$ 与 $\sigma(\tau(m)) = m$：</strong>
          <ul>
            <li>$n = 1$：$\tau(\sigma(1)) = \tau(1) = 1$，$\sigma(\tau(1)) = \sigma(1) = 1$；</li>
            <li>$n = 3k + 1 \ (k \ge 1)$：$\tau(\sigma(3k + 1)) = \tau(2k + 1) = 3k + 1$，$\sigma(\tau(2k + 1)) = \sigma(3k + 1) = 2k + 1$；</li>
            <li>$n = 3k - 1 \ (k \ge 1)$：$\tau(\sigma(3k - 1)) = \tau(4k - 2) = 3k - 1$，$\sigma(\tau(4k - 2)) = \sigma(3k - 1) = 4k - 2$；</li>
            <li>$n = 3k \ (k \ge 1)$：$\tau(\sigma(3k)) = \tau(4k) = 3k$，$\sigma(\tau(4k)) = \sigma(3k) = 4k$。</li>
          </ul>
          因 $\tau$ 是 $\sigma$ 的双边逆映射，故 $\sigma : \mathbb{N} \to \mathbb{N}$ 既是单射又是满射，必为双射。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Proving a piecewise map $\mathbb{N} \to \mathbb{N}$ is a bijection is cleanest via an explicit two-sided inverse on disjoint residue-class partitions—no messy case-by-case injectivity equations needed.`,
      keyPointZh: String.raw`证明分段整数映射 $\mathbb{N} \to \mathbb{N}$ 为双射时，最稳妥的方法是按模余数无交划分定义域与陪域，并直接写出双边逆映射，既防漏项又防重复。`
    },
    {
      id: "sas-ch4-ex5",
      sourceEn: "Lecture Notes Sec. 3.5 & Past Exam 2024–25 Q2(g) — Example 41 Corrected Divergence Proof (Notes p. 37)",
      sourceZh: "讲义第 3.5 节与 2024–25 真题 Q2(g) —— 例 41 柯西乘积发散修正精解（讲义 p. 37）",
      questionEn: String.raw`<p>Let $a_n = b_n = \frac{(-1)^{n-1}}{\sqrt{n}}$ for all $n \in \mathbb{N}$ (Notes Example 41, p. 37; tested verbatim in <strong>2024–25 Q2(g) [3 marks]</strong>).</p>
      <ol>
        <li>State the exact definition of the Cauchy product of $\sum_{n=1}^\infty a_n$ and $\sum_{n=1}^\infty b_n$, and compute its first three terms $c_2, c_3, c_4$.</li>
        <li>Identify the algebraic error in the printed PDF p. 37 inequality $\sum_{k=1}^{n-1} \frac{1}{\sqrt{k}\sqrt{n-k}} > \sum_{k=1}^{n-1} \frac{1}{\sqrt{n}\sqrt{n}} = 1$, and give two completely rigorous lower bounds proving that the Cauchy product diverges.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $a_n = b_n = \frac{(-1)^{n-1}}{\sqrt{n}}$（$n \in \mathbb{N}$，讲义例 41，p. 37；原题入选 <strong>2024–25 期末真题 Q2(g) [3 分]</strong>）。</p>
      <ol>
        <li>写出 $\sum_{n=1}^\infty a_n$ 与 $\sum_{n=1}^\infty b_n$ 的柯西乘积严格定义，并算出前三项 $c_2, c_3, c_4$。</li>
        <li>指出原讲义 PDF 第 37 页所印不等式 $\sum_{k=1}^{n-1} \frac{1}{\sqrt{k}\sqrt{n-k}} > \sum_{k=1}^{n-1} \frac{1}{\sqrt{n}\sqrt{n}} = 1$ 中的代数错误，并给出两种完全严谨的下界估计以证明该柯西乘积发散。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> In the 1-indexed Cauchy product $c_n = \sum_{k=1}^{n-1} a_k b_{n-k}$ ($n \ge 2$), the alternating signs align to $(-1)^{n-2}$ so no cancellation occurs inside $c_n$; counting the exact number of summands ($n - 1$) yields a uniform positive lower bound that violates the Null Test.</p>
      <ol>
        <li><strong>Definition 23 &amp; first three terms:</strong> The Cauchy product is $\sum_{n=2}^\infty c_n$ where, for every $n \ge 2$,
        $$c_n := \sum_{k=1}^{n-1} a_k b_{n-k} = \sum_{k=1}^{n-1} \frac{(-1)^{k-1}}{\sqrt{k}} \cdot \frac{(-1)^{n-k-1}}{\sqrt{n-k}} = (-1)^{n-2} \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n - k)}}.$$
        Computing $n = 2, 3, 4$ explicitly:
        <ul>
          <li>$c_2 = (-1)^0 \frac{1}{\sqrt{1 \cdot 1}} = 1$;</li>
          <li>$c_3 = (-1)^1 \left(\frac{1}{\sqrt{1 \cdot 2}} + \frac{1}{\sqrt{2 \cdot 1}}\right) = -\frac{2}{\sqrt{2}} = -\sqrt{2} \approx -1.4142$;</li>
          <li>$c_4 = (-1)^2 \left(\frac{1}{\sqrt{1 \cdot 3}} + \frac{1}{\sqrt{2 \cdot 2}} + \frac{1}{\sqrt{3 \cdot 1}}\right) = \frac{2}{\sqrt{3}} + \frac{1}{2} \approx 1.6547$.</li>
        </ul></li>
        <li><strong>Diagnosing the PDF p. 37 error &amp; two rigorous proofs of divergence:</strong>
          <ul>
            <li><em>What went wrong in the PDF:</em> The sum $\sum_{k=1}^{n-1} \frac{1}{\sqrt{n}\sqrt{n}} = \sum_{k=1}^{n-1} \frac{1}{n}$ has only <strong>$n - 1$ summands</strong>, so its value is $\frac{n - 1}{n}$, NOT $1$! Indeed, at $n = 2$ we just computed $|c_2| = 1$, which is <strong>not</strong> strictly greater than $1$, refuting the printed strict inequality $|c_n| > 1$ at $n = 2$.</li>
            <li><em>Fix 1 (Corrected direct bound):</em> For every $n \ge 2$ and $1 \le k \le n - 1$, we have $k < n$ and $n - k < n$, so $\sqrt{k(n - k)} < n$ and
            $$|c_n| = \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n - k)}} > \sum_{k=1}^{n-1} \frac{1}{n} = \frac{n - 1}{n} = 1 - \frac{1}{n} \ge \frac{1}{2} \qquad (\forall n \ge 2).$$</li>
            <li><em>Fix 2 (Sharper AM–GM bound):</em> For every $1 \le k \le n - 1$, AM–GM gives $\sqrt{k(n - k)} \le \frac{k + (n - k)}{2} = \frac{n}{2}$, so $\frac{1}{\sqrt{k(n - k)}} \ge \frac{2}{n}$ and
            $$|c_n| = \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n - k)}} \ge \sum_{k=1}^{n-1} \frac{2}{n} = \frac{2(n - 1)}{n} \ge 1 \qquad (\forall n \ge 2).$$</li>
            <li><em>Conclusion:</em> Since $|c_n| \ge \frac{1}{2}$ (in fact $|c_n| \ge 1$) for all $n \ge 2$, the sequence $\{c_n\}$ does not converge to $0$. By the Null Test (Sec. 3.1.1), the Cauchy product $\sum_{n=2}^\infty c_n$ <strong>diverges</strong>. $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在 1 起标柯西乘积 $c_n = \sum_{k=1}^{n-1} a_k b_{n-k}$（$n \ge 2$）中，交错符号恒定合并为 $(-1)^{n-2}$，导致内层求和毫无正负抵消；准确清点项数 $n - 1$ 即可给出一致正下界，直接用项趋零判别法击破。</p>
      <ol>
        <li><strong>定义 23 与前三项计算：</strong> 柯西乘积定义为 $\sum_{n=2}^\infty c_n$，其中对任意 $n \ge 2$，
        $$c_n := \sum_{k=1}^{n-1} a_k b_{n-k} = \sum_{k=1}^{n-1} \frac{(-1)^{k-1}}{\sqrt{k}} \cdot \frac{(-1)^{n-k-1}}{\sqrt{n-k}} = (-1)^{n-2} \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n - k)}}.$$
        逐一代入 $n = 2, 3, 4$：
        <ul>
          <li>$c_2 = (-1)^0 \frac{1}{\sqrt{1 \cdot 1}} = 1$；</li>
          <li>$c_3 = (-1)^1 \left(\frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}}\right) = -\sqrt{2} \approx -1.4142$；</li>
          <li>$c_4 = (-1)^2 \left(\frac{1}{\sqrt{3}} + \frac{1}{2} + \frac{1}{\sqrt{3}}\right) = \frac{2}{\sqrt{3}} + \frac{1}{2} \approx 1.6547$。</li>
        </ul></li>
        <li><strong>定位原 PDF 错误并给出两种严格证明：</strong>
          <ul>
            <li><em>原讲义 PDF 第 37 页错在哪里：</em> 和式 $\sum_{k=1}^{n-1}\frac{1}{\sqrt{n}\sqrt{n}} = \sum_{k=1}^{n-1}\frac{1}{n}$ 共有 <strong>$n - 1$ 项</strong>（不是 $n$ 项），因此其和为 $\frac{n - 1}{n}$ 而非 $1$！事实上当 $n = 2$ 时 $|c_2| = 1$，并不严格大于 $1$，直接证伪了原印刷版对 $n = 2$ 的严格不等式 $> 1$。</li>
            <li><em>修正方案一（直接放缩下界）：</em> 对一切 $n \ge 2$ 及 $1 \le k \le n - 1$，有 $k < n$ 且 $n - k < n$，故 $\sqrt{k(n - k)} < n$，累加 $n - 1$ 项得
            $$|c_n| = \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n - k)}} > \sum_{k=1}^{n-1} \frac{1}{n} = \frac{n - 1}{n} = 1 - \frac{1}{n} \ge \frac{1}{2} \qquad (\forall n \ge 2).$$</li>
            <li><em>修正方案二（均值不等式 AM–GM 精确下界）：</em> 对一切 $1 \le k \le n - 1$，由 $\sqrt{k(n - k)} \le \frac{k + (n - k)}{2} = \frac{n}{2}$ 得 $\frac{1}{\sqrt{k(n - k)}} \ge \frac{2}{n}$，求和得
            $$|c_n| = \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n - k)}} \ge \sum_{k=1}^{n-1} \frac{2}{n} = \frac{2(n - 1)}{n} \ge 1 \qquad (\forall n \ge 2).$$</li>
            <li><em>收尾结论：</em> 无论采用哪种下界均有 $|c_n| \ge \frac{1}{2}$（乃至 $\ge 1$），故 $c_n \not\to 0$。由项趋零判别法（第 3.1.1 节），该柯西乘积<strong>发散</strong>。 $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Always verify small-$n$ boundary values ($n = 2$) when writing a lower bound on a Cauchy product! Checking $|c_2| = 1$ immediately catches the off-by-one summand count $n - 1$ vs. $n$.`,
      keyPointZh: String.raw`写柯西乘积下界放缩时，随手代入边界 $n = 2$ 验算 $|c_2| = 1$，一眼就能防住把 $n - 1$ 项误当成 $n$ 项的经典错误。`
    },
    {
      id: "sas-ch4-ex6",
      sourceEn: "Past Exam 2025–26 Q2(g) [5 marks] — Abel Summation by Parts Derivation & Application",
      sourceZh: "2025–26 期末真题 Q2(g) [5 分] —— 阿贝尔分部求和推导、完整证明与极限值进阶推论",
      questionEn: String.raw`<p><strong>(2025–26 Q2(g) [5 marks] + Bonus Analysis)</strong> Consider a sequence of real numbers $\{a_n\}_{n=1}^\infty$. Suppose that:</p>
      <ul>
        <li>the sequence $\{n a_n\}$ converges (say $\lim_{n\to\infty} n a_n = L \in \mathbb{R}$), and</li>
        <li>the series $\sum_{n=1}^\infty n(a_n - a_{n+1})$ converges.</li>
      </ul>
      <ol>
        <li>Derive the finite summation-by-parts identity $\sum_{n=1}^N n(a_n - a_{n+1}) = \sum_{n=1}^N a_n - N a_{N+1}$ for every $N \in \mathbb{N}$.</li>
        <li>Prove rigorously that the series $\sum_{n=1}^\infty a_n$ converges.</li>
        <li><em>Bonus:</em> Prove that the limit $L = \lim_{n\to\infty} n a_n$ must in fact equal $0$, and hence $\sum_{n=1}^\infty a_n = \sum_{n=1}^\infty n(a_n - a_{n+1})$.</li>
      </ol>`,
      questionZh: String.raw`<p><strong>（2025–26 期末真题 Q2(g) [5 分] + 进阶拓展）</strong> 设 $\{a_n\}_{n=1}^\infty$ 为实数列，满足：</p>
      <ul>
        <li>数列 $\{n a_n\}$ 收敛（设 $\lim_{n\to\infty} n a_n = L \in \mathbb{R}$）；</li>
        <li>级数 $\sum_{n=1}^\infty n(a_n - a_{n+1})$ 收敛。</li>
      </ul>
      <ol>
        <li>推导对任意 $N \in \mathbb{N}$ 成立的有限分部求和恒等式：$\sum_{n=1}^N n(a_n - a_{n+1}) = \sum_{n=1}^N a_n - N a_{N+1}$。</li>
        <li>严格证明级数 $\sum_{n=1}^\infty a_n$ 收敛。</li>
        <li><em>进阶拓展：</em> 证明此处极限 $L = \lim_{n\to\infty} n a_n$ 事实上必等于 $0$，从而 $\sum_{n=1}^\infty a_n = \sum_{n=1}^\infty n(a_n - a_{n+1})$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Isolate the partial sum $\sum_{n=1}^N a_n$ via Abel Summation by Parts, then rewrite the index-shifted boundary term $N a_{N+1}$ as $\frac{N}{N+1}\cdot(N+1)a_{N+1}$ so that the Algebra of Limits applies without any logical gap.</p>
      <ol>
        <li><strong>Part 1 — Deriving the summation-by-parts identity:</strong> Fix any $N \in \mathbb{N}$. Expanding the sum and shifting the index $m = n + 1$ in the second sum gives
        $$\sum_{n=1}^{N} n(a_n - a_{n+1}) = \sum_{n=1}^{N} n a_n - \sum_{n=1}^{N} n a_{n+1} = \sum_{n=1}^{N} n a_n - \sum_{m=2}^{N+1} (m - 1) a_m.$$
        Separating the $n = 1$ term from the first sum and the $m = N + 1$ term from the second sum yields
        $$\sum_{n=1}^{N} n(a_n - a_{n+1}) = a_1 + \sum_{m=2}^{N} \big(m - (m - 1)\big) a_m - N a_{N+1} = a_1 + \sum_{m=2}^{N} a_m - N a_{N+1} = \sum_{n=1}^{N} a_n - N a_{N+1}.$$
        <em>(Check boundary $N = 1$: LHS $= 1(a_1 - a_2)$, RHS $= a_1 - 1\cdot a_2$, exact match!)</em></li>
        <li><strong>Part 2 — Proving convergence of $\sum_{n=1}^\infty a_n$:</strong> Rearrange Part 1 to express the $N$th partial sum $s_N := \sum_{n=1}^N a_n$ as
        $$s_N = \sum_{n=1}^{N} n(a_n - a_{n+1}) + N a_{N+1} = T_N + \frac{N}{N + 1}\cdot (N + 1) a_{N+1},$$
        where $T_N := \sum_{n=1}^N n(a_n - a_{n+1})$.
          <ul>
            <li>By hypothesis, $\sum_{n=1}^\infty n(a_n - a_{n+1})$ converges, so $\lim_{N\to\infty} T_N =: T \in \mathbb{R}$ exists (Definition 20).</li>
            <li>By hypothesis, $\lim_{n\to\infty} n a_n = L \in \mathbb{R}$, so the shifted subsequence satisfies $\lim_{N\to\infty} (N + 1) a_{N+1} = L$.</li>
            <li>Also $\lim_{N\to\infty} \frac{N}{N + 1} = \lim_{N\to\infty} \frac{1}{1 + 1/N} = 1$.</li>
          </ul>
          By the Product and Sum Laws for convergent sequences (Theorem 12(a),(b)),
          $$\lim_{N\to\infty} s_N = \lim_{N\to\infty} T_N + \left(\lim_{N\to\infty} \frac{N}{N + 1}\right)\left(\lim_{N\to\infty} (N + 1) a_{N+1}\right) = T + 1 \cdot L = T + L \in \mathbb{R}.$$
          By Definition 20, the series $\sum_{n=1}^\infty a_n$ converges!</li>
        <li><strong>Part 3 (Bonus) — Why necessarily $L = 0$:</strong> Suppose for contradiction that $L \neq 0$. Replacing $a_n$ by $-a_n$ if necessary, assume $L > 0$. Since $\lim_{n\to\infty} n a_n = L > 0$, choosing $\varepsilon = \frac{L}{2}$ yields $N_0 \in \mathbb{N}$ such that $n a_n > \frac{L}{2}$, i.e., $a_n > \frac{L}{2n} > 0$, for all $n \ge N_0$. Since $\sum_{n=N_0}^\infty \frac{L}{2n}$ diverges (Example 36 &amp; Theorem 25), the Comparison Test (Theorem 23(b)) forces $\sum_{n=N_0}^\infty a_n$—and hence $\sum_{n=1}^\infty a_n$—to diverge, contradicting Part 2! Therefore $L = 0$, and $\sum_{n=1}^\infty a_n = T + 0 = \sum_{n=1}^\infty n(a_n - a_{n+1})$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 用阿贝尔分部求和将原级数部分和 $\sum_{n=1}^N a_n$ 孤立出来，再把指标错位的边界项 $N a_{N+1}$ 改写为 $\frac{N}{N+1}\cdot (N+1)a_{N+1}$，从而无缝调用数列极限四则运算法则。</p>
      <ol>
        <li><strong>第 1 问 —— 推导有限分部求和恒等式：</strong> 对任意 $N \in \mathbb{N}$，拆开求和并对第二项做指标平移 $m = n + 1$：
        $$\sum_{n=1}^{N} n(a_n - a_{n+1}) = \sum_{n=1}^{N} n a_n - \sum_{n=1}^{N} n a_{n+1} = \sum_{n=1}^{N} n a_n - \sum_{m=2}^{N+1} (m - 1) a_m.$$
        从第一项抽出 $n = 1$，从第二项抽出 $m = N + 1$，合并中间指标 $m = 2, \dots, N$：
        $$\sum_{n=1}^{N} n(a_n - a_{n+1}) = a_1 + \sum_{m=2}^{N} \big(m - (m - 1)\big) a_m - N a_{N+1} = \sum_{n=1}^{N} a_n - N a_{N+1}.$$
        <em>（边界 $N = 1$ 检验：左 $= 1(a_1 - a_2)$，右 $= a_1 - a_2$，完全吻合。）</em></li>
        <li><strong>第 2 问 —— 严格证明 $\sum_{n=1}^\infty a_n$ 收敛：</strong> 将第 1 问移项，记 $s_N := \sum_{n=1}^N a_n$ 与 $T_N := \sum_{n=1}^N n(a_n - a_{n+1})$，并把边界项配凑出 $(N+1)a_{N+1}$：
        $$s_N = T_N + N a_{N+1} = T_N + \frac{N}{N + 1}\cdot (N + 1) a_{N+1}.$$
          <ul>
            <li>由已知 $\sum_{n=1}^\infty n(a_n - a_{n+1})$ 收敛，依定义 20 知有限极限 $T := \lim_{N\to\infty} T_N \in \mathbb{R}$ 存在；</li>
            <li>由已知 $\lim_{n\to\infty} n a_n = L \in \mathbb{R}$，平移后的子列满足 $\lim_{N\to\infty} (N + 1) a_{N+1} = L$；</li>
            <li>显然 $\lim_{N\to\infty} \frac{N}{N + 1} = \lim_{N\to\infty} \frac{1}{1 + 1/N} = 1$。</li>
          </ul>
          由数列极限乘法与加法法则（定理 12(a),(b)），
          $$\lim_{N\to\infty} s_N = T + 1 \cdot L = T + L \in \mathbb{R}.$$
          依据定义 20，级数 $\sum_{n=1}^\infty a_n$ 收敛！</li>
        <li><strong>第 3 问（进阶推论）—— 证明必有 $L = 0$：</strong> 反证：设 $L \neq 0$，不妨设 $L > 0$（若 $L < 0$ 则对 $\{-a_n\}$ 论证）。由 $n a_n \to L > 0$ 取 $\varepsilon = \frac{L}{2}$，存在 $N_0 \in \mathbb{N}$ 使对一切 $n \ge N_0$ 有 $n a_n > \frac{L}{2}$，即 $a_n > \frac{L}{2n} > 0$。因调和级数尾部 $\sum_{n=N_0}^\infty \frac{L}{2n}$ 发散（例 36 与定理 25），由比较判别法（定理 23(b)）推出 $\sum_{n=1}^\infty a_n$ 发散，与第 2 问矛盾！故必有 $L = 0$，从而 $\sum_{n=1}^\infty a_n = \sum_{n=1}^\infty n(a_n - a_{n+1})$。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`In summation-by-parts proofs, always align the boundary term's index with the known convergent sequence (here $N a_{N+1} = \frac{N}{N+1}\cdot(N+1)a_{N+1}$) and verify the base case $N = 1$ of your finite identity.`,
      keyPointZh: String.raw`分部求和证明的两大满分习惯：① 用 $N = 1$（及 $N = 2$）顺手验算有限恒等式；② 显式对齐边界项指标（如 $N a_{N+1} = \frac{N}{N+1}\cdot(N+1)a_{N+1}$），绝不跳步。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Verbatim Series Convergence Definition & Exact Sums (Geometric + Telescoping)",
      titleZh: "题型一：级数收敛定义逐字默写与精确求和（等比级数与部分分式裂项）",
      freq: "★★★★★",
      descEn: String.raw`<p>Tested heavily in <strong>2024–25 Q2(a) [2], Q2(b) [3], Q2(c) [4]</strong> and <strong>2025–26 Q2(a) [2]</strong>:</p>
      <ul>
        <li><strong>Definition recall (Q2a):</strong> Always define $s_n := \sum_{k=1}^n a_k$ explicitly and state that $\sum_{k=1}^\infty a_k$ converges iff $\{s_n\}$ converges to a finite real number (never write "$a_n \to 0$"!).</li>
        <li><strong>Geometric series (2024–25 Q2b &amp; 2025–26 Q2a):</strong> Identify the first term $a_{\text{first}}$ and common ratio $r$, verify $|r| < 1$, and apply $\frac{a_{\text{first}}}{1 - r}$. Watch starting index $n = 0$ vs. $n = 1$ vs. $n = 2$, and make sure you give the <em>exact value</em> when asked to "find the value".</li>
        <li><strong>Telescoping from definition (2024–25 Q2c):</strong> Use partial fractions to rewrite the summand as $c(u_n - u_{n+k})$, write out the exact $N$th partial sum $s_N$ with explicit cancellation, then take $\lim_{N\to\infty} s_N$.</li>
      </ul>`,
      descZh: String.raw`<p>高频直击 <strong>2024–25 Q2(a)[2]、Q2(b)[3]、Q2(c)[4]</strong> 及 <strong>2025–26 Q2(a)[2]</strong>：</p>
      <ul>
        <li><strong>定义默写（Q2a）：</strong> 必须先写出部分和 $s_n := \sum_{k=1}^n a_k$，再写“$\{s_n\}$ 收敛于有限实数”，切忌误写为“$a_n \to 0$”。</li>
        <li><strong>等比级数求和（2024–25 Q2b、2025–26 Q2a）：</strong> 核对起始指标确定首项 $a_{\text{first}}$ 与公比 $r$，验证 $|r| < 1$ 后套用 $\frac{a_{\text{first}}}{1 - r}$；看清题目要求“求值”还是仅“判敛”。</li>
        <li><strong>按定义裂项求和（2024–25 Q2c）：</strong> 先部分分式拆项为 $c(u_n - u_{n+k})$，写出前 $N$ 项部分和 $s_N$ 的显式消元结果，再令 $N \to \infty$ 求极限。</li>
      </ul>`
    },
    {
      titleEn: "Pattern 2: Null Test Quick-Kill & Avoiding the Sub-Series Divergence Fallacy",
      titleZh: "题型二：项趋零判别法快判发散与规避“子级数不等”谬误",
      freq: "★★★★★",
      descEn: String.raw`<p>Appeared in <strong>2024–25 Q2(d) [2]</strong> ($\sum (-1)^n / n^{1/n}$) and <strong>2025–26 Q2(b) [3]</strong> ($\sum \sin(n\pi/2)$):</p>
      <ul>
        <li><strong>First reflex on any divergence question:</strong> Check $\lim_{n\to\infty} a_n$ before reaching for heavy tests! Keep standard non-zero limits sharp: $n^{1/n} \to 1$, $(1 + 1/n)^n \to e$, and oscillatory trig terms like $\sin(n\pi/2) \in \{1, 0, -1, 0\}$.</li>
        <li><strong>Trap from 2025–26 Q2(b) feedback:</strong> Never claim that two sub-series $\sum a_{n_k} \neq \sum a_{m_k}$ imply $\sum a_n$ diverges (refuted by $a_n = (1/2)^n$)! Instead, exhibit two subsequences of the <em>terms</em> $\{a_n\}$ with different limits (e.g., $a_{4k+1} = 1 \neq -1 = a_{4k+3}$), proving $a_n \not\to 0$, and cite the <strong>Null Test</strong>.</li>
      </ul>`,
      descZh: String.raw`<p>直击 <strong>2024–25 Q2(d)[2]</strong>（$\sum (-1)^n / n^{1/n}$）与 <strong>2025–26 Q2(b)[3]</strong>（$\sum \sin(n\pi/2)$）：</p>
      <ul>
        <li><strong>首步反射：</strong> 拿到任意判敛题先扫一眼通项极限 $\lim a_n$！牢记常考非零极限：$n^{1/n} \to 1$、$(1+1/n)^n \to e$，以及周期振荡项 $\sin(n\pi/2)$。</li>
        <li><strong>2025–26 Q2(b) 考官红线：</strong> 严禁写成“两个子级数之和不等故原级数发散”（反例 $a_n = (1/2)^n$）！正确做法是找通项数列 $\{a_n\}$ 本身的两个子列极限不同（或 $|a_n| \to 1 \neq 0$），推出 $a_n \not\to 0$，再引用<strong>项趋零判别法</strong>判发散。</li>
      </ul>`
    },
    {
      titleEn: "Pattern 3: Comparison, Limit Comparison & p-Harmonic Benchmarks + Absolute vs. Conditional Split",
      titleZh: "题型三：比较/极限比较判别法、p-调和基准与绝对/条件收敛分类",
      freq: "★★★★☆",
      descEn: String.raw`<p>Core workhorse across Notes Examples 32–33, 38–39 and all 3-way classification questions (<strong>2023–24 Q1f, 2024–25 Q2f, 2025–26 Q2d</strong>):</p>
      <ul>
        <li><strong>Picking the benchmark $b_k = 1/k^p$:</strong> For rational/radical terms $\frac{P(k)}{Q(k)}$, keep only leading powers of $k$ to determine $p = \deg Q - \deg P$. Verify $a_k > 0, b_k > 0$ and compute $\lim_{k\to\infty} a_k/b_k = l \in (0, \infty)$ (Theorem 24), then cite Example 38 ($p > 1$ converges, $p \le 1$ diverges).</li>
        <li><strong>Two-step absolute/conditional check:</strong> Always test $\sum |a_k|$ first (Theorem 27); if $\sum |a_k|$ diverges, do NOT conclude divergence—test the original signed series $\sum a_k$ before choosing between conditional convergence and divergence.</li>
      </ul>`,
      descZh: String.raw`<p>贯穿讲义例 32–33、例 38–39 与历年三分类大题（<strong>2023–24 Q1f、2024–25 Q2f、2025–26 Q2d</strong>）：</p>
      <ul>
        <li><strong>锁定比较基准 $b_k = 1/k^p$：</strong> 对有理/根式分式只抓分子分母最高次幂定出 $p$，验证 $a_k > 0,\ b_k > 0$ 并计算极限比值 $l \in (0, \infty)$（定理 24），最后引用例 38（$p > 1$ 收敛、$p \le 1$ 发散）。</li>
        <li><strong>绝对/条件两步分流：</strong> 先判 $\sum |a_k|$（定理 27）；若 $\sum |a_k|$ 发散切勿直接判原级数发散，必须再检验原变号级数以区分条件收敛与发散。</li>
      </ul>`
    },
    {
      titleEn: "Pattern 4: High-Discriminator Proofs — Cauchy Product & Abel Summation by Parts",
      titleZh: "题型四：压轴区分题 —— 柯西乘积定义反例与阿贝尔分部求和证明",
      freq: "★★★★☆",
      descEn: String.raw`<p>Used as the Grade-A discriminator at the end of Question 2 in both <strong>2024–25 Q2(g) [3]</strong> and <strong>2025–26 Q2(g) [5]</strong>:</p>
      <ul>
        <li><strong>Cauchy product (2024–25 Q2g):</strong> State Definition 23 verbatim ($\sum_{n=2}^\infty \sum_{k=1}^{n-1} a_k b_{n-k}$ for 1-indexed series). Check whether Theorem 30 (both abs. conv.) or Mertens (one abs. conv.) applies; if both are only conditionally convergent, test $|c_n| \not\to 0$ using valid bounds ($>\frac{n-1}{n} \ge \frac{1}{2}$ or AM–GM $\ge \frac{2(n-1)}{n} \ge 1$).</li>
        <li><strong>Summation by parts (2025–26 Q2g):</strong> Whenever a hypothesis pairs a weighted difference $\sum n(a_n - a_{n+1})$ with a sequence limit $\{n a_n\}$, or pairs bounded partial sums $U_n$ with a monotone null sequence $v_n$, immediately write the finite Abel identity $\sum_{n=1}^N u_n v_n = U_N v_{N+1} + \sum_{n=1}^N U_n(v_n - v_{n+1})$ and check every boundary index before passing $N \to \infty$.</li>
      </ul>`,
      descZh: String.raw`<p>连续两年作为 Q2 压轴区分题登场（<strong>2024–25 Q2(g)[3]</strong> 与 <strong>2025–26 Q2(g)[5]</strong>）：</p>
      <ul>
        <li><strong>柯西乘积题（2024–25 Q2g）：</strong> 先准确写出 1 起标定义 23（$\sum_{n=2}^\infty \sum_{k=1}^{n-1} a_k b_{n-k}$）。判断能否套定理 30 或 Mertens；若两者均仅条件收敛，考察 $|c_n|$ 的严格正下界（$>\frac{n-1}{n} \ge \frac{1}{2}$ 或 AM–GM $\ge \frac{2(n-1)}{n} \ge 1$）结合项趋零判别法证发散。</li>
        <li><strong>分部求和题（2025–26 Q2g）：</strong> 凡见加权差分级数 $\sum n(a_n - a_{n+1})$ 配 $\{n a_n\}$ 收敛，或有界部分和 $U_n$ 配单调趋零列 $v_n$，立即写有限阿贝尔恒等式 $\sum_{n=1}^N u_n v_n = U_N v_{N+1} + \sum_{n=1}^N U_n(v_n - v_{n+1})$，并精细对齐边界项指标再令 $N \to \infty$。</li>
      </ul>`
    }
  ],
  practiceQuestions: [
    {
      id: "sas-ch4-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Past Exam 2024–25 Q2(b) & 2025–26 Q2(a) + Adapted exercise (Sec. 3.1 Geometric Series)",
      sourceTagZh: "2024–25 Q2(b) 与 2025–26 Q2(a) 真题及改编例题（3.1 节等比级数与起始指标）",
      questionEn: String.raw`<p>Evaluate the exact value of each geometric series, explicitly stating its first term, common ratio $r$, and why $|r| < 1$:</p>
      <ol>
        <li>(2024–25 Q2(b) [3 marks]) $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2^{n-1}}$;</li>
        <li>(2025–26 Q2(a) [2 marks]) $\displaystyle \sum_{n=0}^{\infty} e^{-n}$;</li>
        <li>(Adapted exercise) $\displaystyle \sum_{n=2}^{\infty} \frac{3^n}{5^{n-1}}$.</li>
      </ol>`,
      questionZh: String.raw`<p>求以下三个等比级数的精确和，并显式写出首项、公比 $r$ 以及满足 $|r| < 1$ 的验证：</p>
      <ol>
        <li>（2024–25 Q2(b) [3 分]）$\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2^{n-1}}$；</li>
        <li>（2025–26 Q2(a) [2 分]）$\displaystyle \sum_{n=0}^{\infty} e^{-n}$；</li>
        <li>（改编例题）$\displaystyle \sum_{n=2}^{\infty} \frac{3^n}{5^{n-1}}$。</li>
      </ol>`,
      hintEn: String.raw`Write out the first two or three terms of each series to read off the exact first term $a_{\text{first}}$ and common ratio $r$, then apply $\frac{a_{\text{first}}}{1 - r}$ once $|r| < 1$ is confirmed.`,
      hintZh: String.raw`先逐项写出每个级数的前两三项，直接读出首项 $a_{\text{first}}$ 与公比 $r$；核验 $|r| < 1$ 后再套用公式 $\frac{a_{\text{first}}}{1 - r}$。`,
      answerShortEn: String.raw`(1) $\frac{2}{3}$; (2) $\frac{1}{1 - e^{-1}} = \frac{e}{e - 1}$; (3) $\frac{9}{2}$.`,
      answerShortZh: String.raw`(1) $\frac{2}{3}$；(2) $\frac{1}{1 - e^{-1}} = \frac{e}{e - 1}$；(3) $\frac{9}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Every geometric series $\sum_{n=m}^\infty c r^n$ with $|r| < 1$ sums to $\frac{\text{first term}}{1 - r}$; always inspect the lower index $m$ to avoid an off-by-one factor.</p>
      <ol>
        <li><strong>$\sum_{n=1}^\infty \frac{(-1)^{n-1}}{2^{n-1}} = \sum_{n=1}^\infty \left(-\frac{1}{2}\right)^{n-1}$:</strong> First term ($n = 1$) is $1$, common ratio is $r = -\frac{1}{2}$ with $|r| = \frac{1}{2} < 1$. By Example 35 (Notes p. 31),
        $$\sum_{n=1}^{\infty} \left(-\frac{1}{2}\right)^{n-1} = \frac{1}{1 - (-1/2)} = \frac{1}{3/2} = \frac{2}{3}.$$</li>
        <li><strong>$\sum_{n=0}^\infty e^{-n} = \sum_{n=0}^\infty \left(e^{-1}\right)^n$:</strong> First term ($n = 0$) is $e^0 = 1$, common ratio is $r = e^{-1} = \frac{1}{e}$. Since $e > 2$ (Theorem 15), $|r| = \frac{1}{e} < 1$. Hence
        $$\sum_{n=0}^{\infty} e^{-n} = \frac{1}{1 - e^{-1}} = \frac{e}{e - 1}.$$</li>
        <li><strong>$\sum_{n=2}^\infty \frac{3^n}{5^{n-1}}$:</strong> Substitute $n = 2$ to get the first term $\frac{3^2}{5^1} = \frac{9}{5}$, and observe each step multiplies by $r = \frac{3}{5}$ (since $\frac{3^n}{5^{n-1}} = \frac{9}{5}\left(\frac{3}{5}\right)^{n-2}$). Because $|r| = \frac{3}{5} < 1$,
        $$\sum_{n=2}^{\infty} \frac{3^n}{5^{n-1}} = \frac{9/5}{1 - 3/5} = \frac{9/5}{2/5} = \frac{9}{2}.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Never blindly plug into $\frac{1}{1 - r}$—always compute the $n = m$ term explicitly (especially when $m = 2$ or when numerator and denominator have mismatched exponents), verify $|r| < 1$, and check the sign of $1 - r$ when $r < 0$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 凡公比满足 $|r| < 1$ 的等比级数均遵循 $\frac{\text{首项}}{1 - r}$；务必由起始指标直接代出首项，防住因指标错位丢掉公因子。</p>
      <ol>
        <li><strong>$\sum_{n=1}^\infty \frac{(-1)^{n-1}}{2^{n-1}} = \sum_{n=1}^\infty \left(-\frac{1}{2}\right)^{n-1}$：</strong> $n = 1$ 时首项为 $1$，公比 $r = -\frac{1}{2}$，满足 $|r| = \frac{1}{2} < 1$。由例 35（p. 31）得
        $$\sum_{n=1}^{\infty} \left(-\frac{1}{2}\right)^{n-1} = \frac{1}{1 - (-1/2)} = \frac{1}{3/2} = \frac{2}{3}.$$</li>
        <li><strong>$\sum_{n=0}^\infty e^{-n} = \sum_{n=0}^\infty (e^{-1})^n$：</strong> $n = 0$ 时首项为 $e^0 = 1$，公比 $r = e^{-1} = \frac{1}{e}$。由 $e > 2$ 知 $|r| = \frac{1}{e} < 1$，故
        $$\sum_{n=0}^{\infty} e^{-n} = \frac{1}{1 - e^{-1}} = \frac{e}{e - 1}.$$</li>
        <li><strong>$\sum_{n=2}^\infty \frac{3^n}{5^{n-1}}$：</strong> 代入 $n = 2$ 得首项 $\frac{3^2}{5^1} = \frac{9}{5}$，且 $\frac{3^n}{5^{n-1}} = \frac{9}{5}\left(\frac{3}{5}\right)^{n-2}$，故公比 $r = \frac{3}{5}$ 且 $|r| < 1$，从而
        $$\sum_{n=2}^{\infty} \frac{3^n}{5^{n-1}} = \frac{9/5}{1 - 3/5} = \frac{9/5}{2/5} = \frac{9}{2}.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 遇到等比级数切勿死背 $\frac{1}{1-r}$，先代入起始指标算出首项、检查负公比 $1 - (-|r|) = 1 + |r|$ 的符号，并核验 $|r| < 1$。</p>`
    },
    {
      id: "sas-ch4-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Past Exam 2024–25 Q2(c) [4 marks] (Sec. 3.1 Telescoping Series from Definition)",
      sourceTagZh: "2024–25 期末真题 Q2(c) [4 分]（3.1 节按定义部分分式裂项求和）",
      questionEn: String.raw`<p>Decide <strong>from the definition (Definition 20)</strong> whether the series</p>
      $$\sum_{n=1}^{\infty} \frac{1}{(3n - 2)(3n + 1)}$$
      <p>converges, and if it is convergent, find its exact value.</p>`,
      questionZh: String.raw`<p>请<strong>直接从级数收敛定义（定义 20）出发</strong>，判断级数</p>
      $$\sum_{n=1}^{\infty} \frac{1}{(3n - 2)(3n + 1)}$$
      <p>是否收敛；若收敛，求出其精确值。</p>`,
      hintEn: String.raw`Decompose $\frac{1}{(3n - 2)(3n + 1)}$ via partial fractions into $\frac{A}{3n - 2} + \frac{B}{3n + 1}$, write the $N$th partial sum $s_N$ so consecutive fractions cancel, and then evaluate $\lim_{N\to\infty} s_N$.`,
      hintZh: String.raw`先将通项 $\frac{1}{(3n-2)(3n+1)}$ 做部分分式拆分 $\frac{A}{3n-2} + \frac{B}{3n+1}$，写出前 $N$ 项部分和 $s_N$ 进行相邻抵消，最后求 $\lim_{N\to\infty} s_N$。`,
      answerShortEn: String.raw`Converges; $s_N = \frac{1}{3}\left(1 - \frac{1}{3N + 1}\right) \to \frac{1}{3}$.`,
      answerShortZh: String.raw`收敛；部分和 $s_N = \frac{1}{3}\left(1 - \frac{1}{3N + 1}\right) \to \frac{1}{3}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $(3n + 1) - (3n - 2) = 3$, partial fractions turn each summand into $\frac{1}{3}$ times a difference of consecutive terms of the form $u_n - u_{n+1}$, collapsing $s_N$ to two terms.</p>
      <ol>
        <li><strong>Partial-fraction decomposition:</strong> For every $n \in \mathbb{N}$,
        $$\frac{1}{(3n - 2)(3n + 1)} = \frac{1}{3}\left(\frac{1}{3n - 2} - \frac{1}{3n + 1}\right).$$
        <em>(Check: $\frac{(3n + 1) - (3n - 2)}{3(3n - 2)(3n + 1)} = \frac{3}{3(3n - 2)(3n + 1)} = \frac{1}{(3n - 2)(3n + 1)}$.)</em></li>
        <li><strong>Exact $N$th partial sum $s_N$:</strong> Observe that replacing $n$ by $n + 1$ in $3n - 2$ gives $3(n + 1) - 2 = 3n + 1$. Thus the terms telescope cleanly:
        $$s_N = \sum_{n=1}^{N} \frac{1}{(3n - 2)(3n + 1)} = \frac{1}{3}\left[\left(1 - \frac{1}{4}\right) + \left(\frac{1}{4} - \frac{1}{7}\right) + \cdots + \left(\frac{1}{3N - 2} - \frac{1}{3N + 1}\right)\right] = \frac{1}{3}\left(1 - \frac{1}{3N + 1}\right).$$</li>
        <li><strong>Limit as $N \to \infty$ (Definition 20):</strong> Since $\lim_{N\to\infty} \frac{1}{3N + 1} = 0$, the sequence of partial sums $\{s_N\}$ converges to
        $$\lim_{N\to\infty} s_N = \frac{1}{3}(1 - 0) = \frac{1}{3}.$$
        By Definition 20, the series converges and its value is $\frac{1}{3}$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever a question specifies "from the definition", never invoke the Comparison Test alone—derive the explicit closed form of $s_N$ and compute $\lim_{N\to\infty} s_N$ directly.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 注意分母两因子之差 $(3n + 1) - (3n - 2) = 3$ 恰好与步长 $3$ 一致，部分分式拆项后形成相邻项相消 $u_n - u_{n+1}$，把 $s_N$ 坍缩为首尾两项。</p>
      <ol>
        <li><strong>部分分式拆分：</strong> 对任意 $n \in \mathbb{N}$，
        $$\frac{1}{(3n - 2)(3n + 1)} = \frac{1}{3}\left(\frac{1}{3n - 2} - \frac{1}{3n + 1}\right).$$
        <em>（验算通分：$\frac{(3n+1)-(3n-2)}{3(3n-2)(3n+1)} = \frac{1}{(3n-2)(3n+1)}$。）</em></li>
        <li><strong>写出前 $N$ 项部分和 $s_N$ 并裂项相消：</strong> 因 $3(n + 1) - 2 = 3n + 1$，相邻括弧首尾精确抵消：
        $$s_N = \sum_{n=1}^{N} \frac{1}{(3n - 2)(3n + 1)} = \frac{1}{3}\left[\left(1 - \frac{1}{4}\right) + \left(\frac{1}{4} - \frac{1}{7}\right) + \cdots + \left(\frac{1}{3N - 2} - \frac{1}{3N + 1}\right)\right] = \frac{1}{3}\left(1 - \frac{1}{3N + 1}\right).$$</li>
        <li><strong>按定义 20 取极限：</strong> 由 $\lim_{N\to\infty}\frac{1}{3N + 1} = 0$ 得
        $$\lim_{N\to\infty} s_N = \frac{1}{3}(1 - 0) = \frac{1}{3}.$$
        依据定义 20，该级数收敛，其值为 $\frac{1}{3}$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 凡题干要求“从定义出发”，不能仅用比较判别法定性判敛，必须化简部分和 $s_N$ 再直接求 $\lim_{N\to\infty} s_N$。</p>`
    },
    {
      id: "sas-ch4-q3",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Past Exam 2024–25 Q2(d) & 2025–26 Q2(b) Diagnostic (Sec. 3.1 Null Test & Sub-Series Fallacy)",
      sourceTagZh: "2024–25 Q2(d) 与 2025–26 Q2(b) 真题辨析（3.1 节项趋零判别法与子级数谬误）",
      questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong>, justifying your answer rigorously:</p>
      <ol>
        <li>(Based on 2024–25 Q2(d) [2 marks]) The series $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$ converges because its signs alternate and $n^{1/n}$ is decreasing for $n \ge 3$.</li>
        <li>(Based on 2025–26 Q2(b) Examiner Feedback) If a sequence $\{a_n\}$ admits two disjoint subsequences $\{a_{n_k}\}$ and $\{a_{m_k}\}$ such that $\sum_{k=1}^\infty a_{n_k} \neq \sum_{k=1}^\infty a_{m_k}$, then $\sum_{n=1}^\infty a_n$ diverges.</li>
      </ol>`,
      questionZh: String.raw`<p>判断以下两个命题的<strong>真假</strong>，并给出严格理由或反例：</p>
      <ol>
        <li>（源于 2024–25 Q2(d) [2 分]）级数 $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$ 收敛，因为其符号交替且 $n^{1/n}$ 在 $n \ge 3$ 时单调递减。</li>
        <li>（源于 2025–26 Q2(b) 官方考官反馈）若数列 $\{a_n\}$ 存在两个互不相交的子列 $\{a_{n_k}\}$ 与 $\{a_{m_k}\}$ 满足 $\sum_{k=1}^\infty a_{n_k} \neq \sum_{k=1}^\infty a_{m_k}$，则级数 $\sum_{n=1}^\infty a_n$ 必发散。</li>
      </ol>`,
      hintEn: String.raw`For (1), recall $\lim_{n\to\infty} n^{1/n}$ from Chapter 2 (Example 25) and apply the Null Test. For (2), test the examiner's favorite geometric sequence $a_n = (1/2)^n$ split into odd and even indices.`,
      hintZh: String.raw`第 (1) 题先回忆第 2 章例 25 的重要极限 $\lim_{n\to\infty} n^{1/n}$，再套用项趋零判别法；第 (2) 题用等比数列 $a_n = (1/2)^n$ 拆分奇偶下标试验即可。`,
      answerShortEn: String.raw`(1) False (diverges by Null Test since $|a_n| = n^{-1/n} \to 1 \neq 0$); (2) False (counterexample $a_n = (1/2)^n$).`,
      answerShortZh: String.raw`(1) 假（由 $n^{1/n} \to 1$ 知 $|a_n| \to 1 \neq 0$，项趋零判别法判发散）；(2) 假（反例 $a_n = (1/2)^n$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Both statements are <strong>False</strong>: (1) overlooks that the terms must tend to $0$ (not merely decrease), and (2) confuses subsequences of a sequence with sub-series of a series.</p>
      <ol>
        <li><strong>(1) False:</strong> By Chapter 2 Example 25, $\lim_{n\to\infty} n^{1/n} = 1$. Therefore, for $a_n = \frac{(-1)^n}{n^{1/n}}$,
        $$\lim_{n\to\infty} |a_n| = \lim_{n\to\infty} \frac{1}{n^{1/n}} = \frac{1}{1} = 1 \neq 0.$$
        Because $|a_n| \to 1 \neq 0$, we cannot have $a_n \to 0$ (in fact $a_{2k} \to +1$ while $a_{2k-1} \to -1$). By the <strong>Null Test</strong> (Sec. 3.1.1), $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$ <strong>diverges</strong>! <em>(Monotone decrease toward $1$ is useless—terms must decrease toward $0$.)</em></li>
        <li><strong>(2) False:</strong> Take the examiner's exact counterexample from the 2025–26 Q2(b) feedback: $a_n = \left(\frac{1}{2}\right)^n$ for $n \in \mathbb{N}$.
          <ul>
            <li>The full series converges: $\sum_{n=1}^\infty \left(\frac{1}{2}\right)^n = \frac{1/2}{1 - 1/2} = 1$.</li>
            <li>The odd-index sub-series ($n_k = 2k - 1$) sums to $\sum_{k=1}^\infty \left(\frac{1}{2}\right)^{2k-1} = \frac{1/2}{1 - 1/4} = \frac{2}{3}$.</li>
            <li>The even-index sub-series ($m_k = 2k$) sums to $\sum_{k=1}^\infty \left(\frac{1}{2}\right)^{2k} = \frac{1/4}{1 - 1/4} = \frac{1}{3}$.</li>
          </ul>
          Here $\sum a_{n_k} = \frac{2}{3} \neq \frac{1}{3} = \sum a_{m_k}$, yet $\sum_{n=1}^\infty a_n = 1$ converges! $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Two sub-series having unequal sums proves nothing about divergence (they sum different subsets of terms); to prove divergence via two subsequences, apply the subsequence test to the <em>general terms</em> $\{a_n\}$ (for the Null Test) or to the <em>partial sums</em> $\{s_n\}$ (for Definition 20).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 两题均为<strong>假</strong>：(1) 忽略了通项必须趋于 $0$（而非仅仅递减）；(2) 把“数列的两个子列极限不同”错误类比成了“级数的两个子级数之和不同”。</p>
      <ol>
        <li><strong>(1) 假：</strong> 由第 2 章例 25 知 $\lim_{n\to\infty} n^{1/n} = 1$。记 $a_n = \frac{(-1)^n}{n^{1/n}}$，则
        $$\lim_{n\to\infty} |a_n| = \lim_{n\to\infty} \frac{1}{n^{1/n}} = 1 \neq 0,$$
        故 $a_n \not\to 0$（偶子列趋于 $+1$，奇子列趋于 $-1$）。由<strong>项趋零判别法</strong>（第 3.1.1 节），级数 $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$ <strong>发散</strong>！</li>
        <li><strong>(2) 假：</strong> 取 2025–26 Q2(b) 考官反馈中的经典反例 $a_n = \left(\frac{1}{2}\right)^n$（$n \in \mathbb{N}$）：
          <ul>
            <li>原级数收敛：$\sum_{n=1}^\infty \left(\frac{1}{2}\right)^n = \frac{1/2}{1 - 1/2} = 1$；</li>
            <li>奇数项子级数（$n_k = 2k - 1$）：$\sum_{k=1}^\infty \left(\frac{1}{2}\right)^{2k-1} = \frac{1/2}{1 - 1/4} = \frac{2}{3}$；</li>
            <li>偶数项子级数（$m_k = 2k$）：$\sum_{k=1}^\infty \left(\frac{1}{2}\right)^{2k} = \frac{1/4}{1 - 1/4} = \frac{1}{3}$。</li>
          </ul>
          两个子级数之和 $\frac{2}{3} \neq \frac{1}{3}$，但原级数照样收敛于 $1$！ $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 找两个不同极限的子列来证发散时，子列必须取自<strong>通项数列 $\{a_n\}$</strong>（配合项趋零判别法）或<strong>部分和数列 $\{s_n\}$</strong>（配合定义 20），绝不能拿两个“子级数之和”比较。</p>`
    },
    {
      id: "sas-ch4-q4",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Adapted exercise (Sec. 3.1–3.5 Core Theorem Logic Check)",
      sourceTagZh: "改编例题（3.1–3.5 节核心定理逻辑方向辨析）",
      questionEn: String.raw`<p>Which ONE of the following four statements is <strong>ALWAYS true</strong> for arbitrary series of real numbers $\sum_{n=1}^\infty a_n$ and $\sum_{n=1}^\infty b_n$?</p>
      <ul>
        <li><strong>(A)</strong> If $\lim_{n\to\infty} a_n = 0$, then $\sum_{n=1}^\infty a_n$ converges.</li>
        <li><strong>(B)</strong> If the grouped series $\sum_{n=1}^\infty (a_{2n-1} + a_{2n})$ converges, then $\sum_{n=1}^\infty a_n$ converges.</li>
        <li><strong>(C)</strong> If $\sum_{n=1}^\infty |a_n|$ converges, then every rearrangement $\sum_{n=1}^\infty a_{\sigma(n)}$ converges absolutely to $\sum_{n=1}^\infty a_n$.</li>
        <li><strong>(D)</strong> If $\sum_{n=1}^\infty a_n$ and $\sum_{n=1}^\infty b_n$ both converge, then their Cauchy product $\sum_{n=2}^\infty \sum_{k=1}^{n-1} a_k b_{n-k}$ converges to $\left(\sum_{n=1}^\infty a_n\right)\left(\sum_{n=1}^\infty b_n\right)$.</li>
      </ul>`,
      questionZh: String.raw`<p>对任意实数项级数 $\sum_{n=1}^\infty a_n$ 与 $\sum_{n=1}^\infty b_n$，以下四个命题中<strong>唯一恒成立</strong>的是哪一项？</p>
      <ul>
        <li><strong>(A)</strong> 若 $\lim_{n\to\infty} a_n = 0$，则 $\sum_{n=1}^\infty a_n$ 收敛。</li>
        <li><strong>(B)</strong> 若分组级数 $\sum_{n=1}^\infty (a_{2n-1} + a_{2n})$ 收敛，则原级数 $\sum_{n=1}^\infty a_n$ 收敛。</li>
        <li><strong>(C)</strong> 若 $\sum_{n=1}^\infty |a_n|$ 收敛，则任意重排 $\sum_{n=1}^\infty a_{\sigma(n)}$ 均绝对收敛且等于 $\sum_{n=1}^\infty a_n$。</li>
        <li><strong>(D)</strong> 若 $\sum_{n=1}^\infty a_n$ 与 $\sum_{n=1}^\infty b_n$ 均收敛，则它们的柯西乘积 $\sum_{n=2}^\infty \sum_{k=1}^{n-1} a_k b_{n-k}$ 必收敛于 $\left(\sum_{n=1}^\infty a_n\right)\left(\sum_{n=1}^\infty b_n\right)$。</li>
      </ul>`,
      hintEn: String.raw`Match each option against the four landmark counterexamples/theorems of Chapter 4: Example 36 (harmonic), Grandi's series, Theorem 28 (Dirichlet), and Example 41 (Cauchy product).`,
      hintZh: String.raw`将四个选项逐一对照本章的四个标志性定理与反例：例 36（调和级数）、格兰迪级数、定理 28（狄利克雷重排定理）与例 41（柯西乘积反例）。`,
      answerShortEn: String.raw`(C) only — Dirichlet's Rearrangement Theorem (Theorem 28).`,
      answerShortZh: String.raw`仅 (C) 恒成立 —— 狄利克雷重排定理（定理 28）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Only <strong>(C)</strong> holds universally (Theorem 28); each of (A), (B), and (D) is refuted by a signature Chapter 4 counterexample.</p>
      <ol>
        <li><strong>(A) False:</strong> Counterexample $\sum_{n=1}^\infty \frac{1}{n}$ (Example 36): $\frac{1}{n} \to 0$, yet the harmonic series diverges to $\infty$.</li>
        <li><strong>(B) False:</strong> Counterexample $a_n = (-1)^{n-1}$ (Section 3.2): $a_{2n-1} + a_{2n} = 1 - 1 = 0$, so the grouped series converges to $0$, whereas $\sum_{n=1}^\infty (-1)^{n-1}$ diverges. (Removing brackets requires either $a_n \ge 0$ by Theorem 26(a) or $a_n \to 0$ with bounded block lengths.)</li>
        <li><strong>(C) True:</strong> This is the exact statement of <strong>Dirichlet's Theorem (Theorem 28, p. 34)</strong>—absolute convergence guarantees both absolute convergence and value invariance under every bijection $\sigma : \mathbb{N} \to \mathbb{N}$.</li>
        <li><strong>(D) False:</strong> Counterexample $a_n = b_n = \frac{(-1)^{n-1}}{\sqrt{n}}$ (Example 41, p. 37): both factor series converge conditionally, yet their Cauchy product diverges because $|c_n| \ge 1 \not\to 0$. (To guarantee convergence of the Cauchy product, at least one factor must converge <em>absolutely</em>—Mertens' Theorem.) $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Memorizing the "Big Four Counterexamples" ($\sum 1/n$, $\sum (-1)^{n-1}$, $\sum (-1)^{n-1}/n$, and $\sum (-1)^{n-1}/\sqrt{n}$) lets you test almost every true/false theorem claim in seconds.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 仅 <strong>(C)</strong> 恒成立（定理 28）；(A)、(B)、(D) 分别对应本章三大经典反例。</p>
      <ol>
        <li><strong>(A) 假：</strong> 反例为调和级数 $\sum_{n=1}^\infty \frac{1}{n}$（例 36），通项趋于 $0$ 但级数发散至 $\infty$。</li>
        <li><strong>(B) 假：</strong> 反例为 $a_n = (-1)^{n-1}$（第 3.2 节），两两分组和恒为 $0$ 故分组级数收敛于 $0$，但原级数发散。</li>
        <li><strong>(C) 真：</strong> 此即<strong>狄利克雷重排定理（定理 28，p. 34）</strong>的完整结论——绝对收敛保证了任意双射重排下均绝对收敛且和值不变。</li>
        <li><strong>(D) 假：</strong> 反例为 $a_n = b_n = \frac{(-1)^{n-1}}{\sqrt{n}}$（例 41，p. 37），两因子级数均条件收敛，但柯西乘积因 $|c_n| \ge 1 \not\to 0$ 而发散（需至少一方绝对收敛才能由 Mertens 定理保证柯西乘积收敛）。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 熟背本章“四大反例家族”（$\sum 1/n$、$\sum (-1)^{n-1}$、$\sum (-1)^{n-1}/n$、$\sum (-1)^{n-1}/\sqrt{n}$），可在考场秒杀绝大多数级数性质辨析题。</p>`
    },
    {
      id: "sas-ch4-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise (Notes Example 34, p. 31 — Multi-Shift Telescoping Series)",
      sourceTagZh: "改编例题（讲义例 34，p. 31 —— 跨步裂项相消级数按定义求和）",
      questionEn: String.raw`<p>Prove <strong>directly from the definition of partial sums (Definition 20)</strong> that the series</p>
      $$\sum_{k=1}^{\infty} \frac{6}{k(k + 3)}$$
      <p>converges, and compute its exact value.</p>`,
      questionZh: String.raw`<p>请<strong>直接从部分和极限定义（定义 20）出发</strong>，证明级数</p>
      $$\sum_{k=1}^{\infty} \frac{6}{k(k + 3)}$$
      <p>收敛，并求出其精确值。</p>`,
      hintEn: String.raw`Split $\frac{6}{k(k+3)} = 2\left(\frac{1}{k} - \frac{1}{k+3}\right)$. For $m > 3$, shift the index in the second sum by $j = k + 3$ and see which three terms survive at the start and which three survive at the end.`,
      hintZh: String.raw`先拆项为 $2\left(\frac{1}{k} - \frac{1}{k+3}\right)$，对 $m > 3$ 令后一和式指标平移 $j = k + 3$，观察首尾各剩下哪三项，再令 $m \to \infty$。`,
      answerShortEn: String.raw`Converges to $\frac{11}{3}$.`,
      answerShortZh: String.raw`收敛于 $\frac{11}{3}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> With denominator gap $n_0 = 3$, splitting $\frac{6}{k(k+3)} = 2\left(\frac{1}{k} - \frac{1}{k+3}\right)$ leaves exactly 3 surviving terms at the front ($k = 1, 2, 3$) and 3 vanishing terms at the tail ($j = m+1, m+2, m+3$).</p>
      <ol>
        <li><strong>Partial-fraction rewrite:</strong> For every $k \in \mathbb{N}$,
        $$\frac{6}{k(k + 3)} = 2 \cdot \frac{(k + 3) - k}{k(k + 3)} = 2\left(\frac{1}{k} - \frac{1}{k + 3}\right).$$</li>
        <li><strong>Exact $m$th partial sum for $m > 3$:</strong> Setting $j = k + 3$ in the second sum and cancelling $\sum_{j=4}^m \frac{1}{j}$ gives
        $$s_m = 2\left(\sum_{k=1}^{m} \frac{1}{k} - \sum_{j=4}^{m+3} \frac{1}{j}\right) = 2\left[\left(1 + \frac{1}{2} + \frac{1}{3}\right) - \left(\frac{1}{m + 1} + \frac{1}{m + 2} + \frac{1}{m + 3}\right)\right].$$</li>
        <li><strong>Passing to the limit as $m \to \infty$:</strong> Each of $\frac{1}{m+1}, \frac{1}{m+2}, \frac{1}{m+3}$ tends to $0$ as $m \to \infty$ (or directly $0 \le \frac{1}{m+1} + \frac{1}{m+2} + \frac{1}{m+3} \le \frac{3}{m} \to 0$ by Squeeze Theorem). Hence
        $$\lim_{m\to\infty} s_m = 2\left(1 + \frac{1}{2} + \frac{1}{3}\right) = 2 \cdot \frac{11}{6} = \frac{11}{3}.$$
        By Definition 20, $\sum_{k=1}^\infty \frac{6}{k(k+3)}$ converges to $\frac{11}{3}$ (matching Example 34: $\frac{a}{n_0}\sum_{k=1}^{n_0}\frac{1}{k} = \frac{6}{3}\cdot\frac{11}{6} = \frac{11}{3}$). $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> When a telescoping gap is $n_0 > 1$, assume $m > n_0$ so that the surviving front and tail blocks never overlap, write down all $n_0$ surviving terms explicitly, and cross-check with Example 34's general formula.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 分母两因子相差 $n_0 = 3$，拆项 $2\left(\frac{1}{k} - \frac{1}{k+3}\right)$ 后在 $m > 3$ 时头尾各精确留下 $3$ 项，中间段全部相消。</p>
      <ol>
        <li><strong>部分分式裂项：</strong> 对一切 $k \in \mathbb{N}$，
        $$\frac{6}{k(k + 3)} = 2 \cdot \frac{(k + 3) - k}{k(k + 3)} = 2\left(\frac{1}{k} - \frac{1}{k + 3}\right).$$</li>
        <li><strong>计算 $m > 3$ 时的前 $m$ 项部分和 $s_m$：</strong> 对后一和式作指标平移 $j = k + 3$ 并消去重叠段 $\sum_{j=4}^m \frac{1}{j}$：
        $$s_m = 2\left(\sum_{k=1}^{m} \frac{1}{k} - \sum_{j=4}^{m+3} \frac{1}{j}\right) = 2\left[\left(1 + \frac{1}{2} + \frac{1}{3}\right) - \left(\frac{1}{m + 1} + \frac{1}{m + 2} + \frac{1}{m + 3}\right)\right].$$</li>
        <li><strong>令 $m \to \infty$ 求极限：</strong> 尾部三项均趋于 $0$（亦可用例 34 的夹逼上界 $\frac{3}{m} \to 0$），故
        $$\lim_{m\to\infty} s_m = 2\left(1 + \frac{1}{2} + \frac{1}{3}\right) = 2 \cdot \frac{11}{6} = \frac{11}{3}.$$
        由定义 20 知该级数收敛于 $\frac{11}{3}$（与例 34 通式 $\frac{6}{3}\sum_{k=1}^3 \frac{1}{k} = \frac{11}{3}$ 完全吻合）。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 遇到跨度 $n_0 > 1$ 的裂项求和，务必先限定 $m > n_0$ 再展开消元，确保首尾留存的 $n_0$ 项不发生重叠遗漏。</p>`
    },
    {
      id: "sas-ch4-q6",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise (Sec. 3.1–3.2 Theorems 23–24 & Example 38 Benchmarks)",
      sourceTagZh: "改编例题（3.1–3.2 节比较/极限比较判别法与 p-调和基准综合训练）",
      questionEn: String.raw`<p>Determine with rigorous justification (using Theorems 23–24 and Example 38) whether each of the following positive-term series converges or diverges:</p>
      <ol>
        <li>$\displaystyle \sum_{k=1}^{\infty} \frac{2k^2 + 5}{k^4 + 3k^2 + 1}$;</li>
        <li>$\displaystyle \sum_{k=1}^{\infty} \frac{\sqrt{k} + 1}{k^{3/2} + 4}$;</li>
        <li>$\displaystyle \sum_{k=1}^{\infty} \sin\!\left(\frac{1}{k^2}\right)$.</li>
      </ol>`,
      questionZh: String.raw`<p>运用比较判别法（定理 23）或极限比较判别法（定理 24）及 $p$-调和级数（例 38），严格判定以下三个正项级数的敛散性：</p>
      <ol>
        <li>$\displaystyle \sum_{k=1}^{\infty} \frac{2k^2 + 5}{k^4 + 3k^2 + 1}$；</li>
        <li>$\displaystyle \sum_{k=1}^{\infty} \frac{\sqrt{k} + 1}{k^{3/2} + 4}$；</li>
        <li>$\displaystyle \sum_{k=1}^{\infty} \sin\!\left(\frac{1}{k^2}\right)$。</li>
      </ol>`,
      hintEn: String.raw`For each summand, extract the leading power $1/k^p$ from numerator and denominator (comparing dominant degrees), check positivity of all terms, and apply Theorem 24 against the corresponding $p$-harmonic series (or use the elementary bound $0 < \sin x < x$ for $x > 0$ in part 3).`,
      hintZh: String.raw`对比每个通项分子分母的主导幂次，抽出对应基准 $1/k^p$，确认各项为正后对相应的 $p$-调和级数套用极限比较判别法（定理 24；第 3 题亦可直接用 $0 < \sin x < x$ 配合定理 23）。`,
      answerShortEn: String.raw`(1) Converges (LCT with $1/k^2$, $l = 2$); (2) Diverges (LCT with $1/k$, $l = 1$); (3) Converges (Comparison / LCT with $1/k^2$, $l = 1$).`,
      answerShortZh: String.raw`(1) 收敛（与 $1/k^2$ 极限比较得 $l = 2$）；(2) 发散（与 $1/k$ 极限比较得 $l = 1$）；(3) 收敛（与 $1/k^2$ 比较或极限比较得 $l = 1$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Extract the leading power $1/k^p$ from each positive summand and match against the $p$-harmonic benchmark (Example 38: converges iff $p > 1$).</p>
      <ol>
        <li><strong>$\sum_{k=1}^\infty \frac{2k^2 + 5}{k^4 + 3k^2 + 1}$ — Converges:</strong> Set $a_k = \frac{2k^2 + 5}{k^4 + 3k^2 + 1} > 0$ and $b_k = \frac{1}{k^2} > 0$. Then
        $$\lim_{k\to\infty} \frac{a_k}{b_k} = \lim_{k\to\infty} \frac{2k^4 + 5k^2}{k^4 + 3k^2 + 1} = \lim_{k\to\infty} \frac{2 + 5/k^2}{1 + 3/k^2 + 1/k^4} = 2 \in (0, \infty).$$
        Since $\sum_{k=1}^\infty \frac{1}{k^2}$ converges (Example 38, $p = 2 > 1$), $\sum_{k=1}^\infty a_k$ converges by Theorem 24.</li>
        <li><strong>$\sum_{k=1}^\infty \frac{\sqrt{k} + 1}{k^{3/2} + 4}$ — Diverges:</strong> Set $a_k = \frac{\sqrt{k} + 1}{k^{3/2} + 4} > 0$ and $b_k = \frac{1}{k} > 0$. Then
        $$\lim_{k\to\infty} \frac{a_k}{b_k} = \lim_{k\to\infty} \frac{k^{3/2} + k}{k^{3/2} + 4} = \lim_{k\to\infty} \frac{1 + k^{-1/2}}{1 + 4 k^{-3/2}} = 1 \in (0, \infty).$$
        Since $\sum_{k=1}^\infty \frac{1}{k}$ diverges (Example 36), $\sum_{k=1}^\infty a_k$ diverges by Theorem 24.</li>
        <li><strong>$\sum_{k=1}^\infty \sin\!\left(\frac{1}{k^2}\right)$ — Converges:</strong> For every $k \in \mathbb{N}$, $0 < \frac{1}{k^2} \le 1 < \frac{\pi}{2}$, so $\sin\!\left(\frac{1}{k^2}\right) > 0$. Using the standard inequality $0 < \sin x < x$ for all $x > 0$ (or equivalently $\lim_{k\to\infty} \frac{\sin(1/k^2)}{1/k^2} = 1 \in (0, \infty)$ via Theorem 24), we have
        $$0 < \sin\!\left(\frac{1}{k^2}\right) < \frac{1}{k^2} \qquad (\forall k \in \mathbb{N}).$$
        Since $\sum_{k=1}^\infty \frac{1}{k^2}$ converges (Example 38, $p = 2 > 1$), $\sum_{k=1}^\infty \sin\!\left(\frac{1}{k^2}\right)$ converges by Theorem 23(a). $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Before writing a Limit Comparison proof, always check three items explicitly: (i) $a_k > 0$ and $b_k > 0$, (ii) $l = \lim a_k / b_k$ is finite and strictly positive ($0 < l < \infty$), and (iii) the convergence/divergence of $\sum b_k$ is justified by a cited result (Example 35, 36, or 38).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 识别正项通项的主导幂次 $1/k^p$，与 $p$-调和级数基准（例 38：$p > 1$ 收敛、$p \le 1$ 发散）做极限比较或直接放缩。</p>
      <ol>
        <li><strong>$\sum_{k=1}^\infty \frac{2k^2 + 5}{k^4 + 3k^2 + 1}$ —— 收敛：</strong> 令 $a_k = \frac{2k^2 + 5}{k^4 + 3k^2 + 1} > 0$，$b_k = \frac{1}{k^2} > 0$，则
        $$\lim_{k\to\infty}\frac{a_k}{b_k} = \lim_{k\to\infty}\frac{2 + 5/k^2}{1 + 3/k^2 + 1/k^4} = 2 \in (0, \infty).$$
        因 $\sum_{k=1}^\infty \frac{1}{k^2}$ 收敛（例 38，$p = 2 > 1$），由极限比较判别法（定理 24）知原级数收敛。</li>
        <li><strong>$\sum_{k=1}^\infty \frac{\sqrt{k} + 1}{k^{3/2} + 4}$ —— 发散：</strong> 令 $a_k = \frac{\sqrt{k} + 1}{k^{3/2} + 4} > 0$，$b_k = \frac{1}{k} > 0$，则
        $$\lim_{k\to\infty}\frac{a_k}{b_k} = \lim_{k\to\infty}\frac{1 + k^{-1/2}}{1 + 4 k^{-3/2}} = 1 \in (0, \infty).$$
        因调和级数 $\sum_{k=1}^\infty \frac{1}{k}$ 发散（例 36），由定理 24 知原级数发散。</li>
        <li><strong>$\sum_{k=1}^\infty \sin\!\left(\frac{1}{k^2}\right)$ —— 收敛：</strong> 对一切 $k \in \mathbb{N}$ 有 $0 < \frac{1}{k^2} \le 1 < \frac{\pi}{2}$，故 $\sin\!\left(\frac{1}{k^2}\right) > 0$。由基本不等式 $0 < \sin x < x$（$x > 0$；亦可用 $\lim_{k\to\infty}\frac{\sin(1/k^2)}{1/k^2} = 1$ 配定理 24），得
        $$0 < \sin\!\left(\frac{1}{k^2}\right) < \frac{1}{k^2} \qquad (\forall k \in \mathbb{N}).$$
        因 $\sum_{k=1}^\infty \frac{1}{k^2}$ 收敛（例 38，$p = 2 > 1$），由比较判别法（定理 23(a)）知原级数收敛。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 写极限比较判别法必须三要素齐全：① 验证 $a_k > 0,\ b_k > 0$；② 算出比值极限 $l \in (0, \infty)$；③ 引用已知基准级数（例 35、36、38）说明 $\sum b_k$ 敛散性。</p>`
    },
    {
      id: "sas-ch4-q7",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise (Sec. 3.1 Boundary Case l = 0 of Theorem 24)",
      sourceTagZh: "改编例题（3.1 节极限比较判别法边界情形 l = 0 的单向性与反例）",
      questionEn: String.raw`<p>Let $\{a_k\}$ and $\{b_k\}$ be sequences of strictly positive real numbers ($a_k > 0,\ b_k > 0$ for all $k \in \mathbb{N}$) satisfying $\lim_{k\to\infty} \frac{a_k}{b_k} = 0$.</p>
      <ol>
        <li>Prove that if $\sum_{k=1}^\infty b_k$ converges, then $\sum_{k=1}^\infty a_k$ converges (and hence, by contrapositive, if $\sum_{k=1}^\infty a_k$ diverges then $\sum_{k=1}^\infty b_k$ diverges).</li>
        <li>Give an explicit counterexample showing that the converse fails: $\lim_{k\to\infty}\frac{a_k}{b_k} = 0$ and $\sum_{k=1}^\infty a_k$ converges do <strong>not</strong> imply that $\sum_{k=1}^\infty b_k$ converges.</li>
      </ol>`,
      questionZh: String.raw`<p>设正实数列 $\{a_k\}$ 与 $\{b_k\}$（$\forall k \in \mathbb{N},\ a_k > 0,\ b_k > 0$）满足 $\lim_{k\to\infty}\frac{a_k}{b_k} = 0$。</p>
      <ol>
        <li>证明：若 $\sum_{k=1}^\infty b_k$ 收敛，则 $\sum_{k=1}^\infty a_k$ 收敛（逆否命题即：若 $\sum_{k=1}^\infty a_k$ 发散，则 $\sum_{k=1}^\infty b_k$ 发散）。</li>
        <li>举出显式反例说明其逆不成立：满足 $\lim_{k\to\infty}\frac{a_k}{b_k} = 0$ 且 $\sum_{k=1}^\infty a_k$ 收敛时，$\sum_{k=1}^\infty b_k$ 未必收敛。</li>
      </ol>`,
      hintEn: String.raw`For (1), take $\varepsilon = 1$ in the definition of $\lim a_k / b_k = 0$ to get $0 < a_k < b_k$ on a tail $k > N$, then combine Theorems 23 and 25. For (2), compare two $p$-harmonic series with different exponents.`,
      hintZh: String.raw`第 (1) 题在 $\lim a_k/b_k = 0$ 的定义中取 $\varepsilon = 1$，导出尾部（$k > N$）不等式 $0 < a_k < b_k$，再联用定理 23 与定理 25；第 (2) 题从两个不同指数的 $p$-调和级数里挑一对即可。`,
      answerShortEn: String.raw`(1) $\varepsilon = 1 \implies 0 < a_k < b_k$ for $k > N$, so Thm. 23 + Thm. 25 give convergence; (2) Counterexample $a_k = 1/k^2,\ b_k = 1/k$.`,
      answerShortZh: String.raw`(1) 取 $\varepsilon = 1$ 得 $k > N$ 时 $0 < a_k < b_k$，联用定理 23、25 即证；(2) 反例 $a_k = 1/k^2,\ b_k = 1/k$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> $\frac{a_k}{b_k} \to 0$ means $a_k$ is eventually <em>smaller</em> than $b_k$, which only controls $a_k$ from above by $b_k$—giving a one-way comparison, never a two-way equivalence.</p>
      <ol>
        <li><strong>Proof of the one-way implication:</strong> Apply Definition 13 to $\lim_{k\to\infty} \frac{a_k}{b_k} = 0$ with $\varepsilon = 1$. There exists $N \in \mathbb{N}$ such that for all $k > N$,
        $$0 < \frac{a_k}{b_k} < 1 \quad \Longrightarrow \quad 0 < a_k < b_k.$$
        Suppose $\sum_{k=1}^\infty b_k$ converges. By Tail Invariance (Theorem 25), $\sum_{k=N+1}^\infty b_k$ converges. By the Comparison Test (Theorem 23(a)), $\sum_{k=N+1}^\infty a_k$ converges. Applying Theorem 25 once more shows $\sum_{k=1}^\infty a_k$ converges. (The contrapositive—$\sum a_k$ diverges $\implies \sum b_k$ diverges—follows immediately.)</li>
        <li><strong>Counterexample to the converse:</strong> Take $a_k = \frac{1}{k^2} > 0$ and $b_k = \frac{1}{k} > 0$ for all $k \in \mathbb{N}$. Then
        $$\lim_{k\to\infty} \frac{a_k}{b_k} = \lim_{k\to\infty} \frac{1}{k} = 0,$$
        and $\sum_{k=1}^\infty a_k = \sum_{k=1}^\infty \frac{1}{k^2}$ converges (Example 38, $p = 2 > 1$), yet $\sum_{k=1}^\infty b_k = \sum_{k=1}^\infty \frac{1}{k}$ diverges (Example 36). $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Remember the exact scope of Limit Comparison: $l \in (0, \infty)$ is two-way ($\iff$); $l = 0$ says $a_k \ll b_k$ ($\sum b_k$ conv $\implies \sum a_k$ conv); $l = \infty$ says $a_k \gg b_k$ ($\sum b_k$ div $\implies \sum a_k$ div). For instance, $\lim \frac{\ln k / k^2}{1/k^{3/2}} = 0$ proves $\sum \frac{\ln k}{k^2}$ converges!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> $\frac{a_k}{b_k} \to 0$ 表示 $a_k$ 最终比 $b_k$ 更小，只提供从上方用 $b_k$ 控制 $a_k$ 的单向通道，而不能反向从 $a_k$ 控制 $b_k$。</p>
      <ol>
        <li><strong>单向证明：</strong> 对 $\lim_{k\to\infty}\frac{a_k}{b_k} = 0$ 在定义 13 中取 $\varepsilon = 1$，存在 $N \in \mathbb{N}$，使得对一切 $k > N$ 有
        $$0 < \frac{a_k}{b_k} < 1 \quad \Longrightarrow \quad 0 < a_k < b_k.$$
        设 $\sum_{k=1}^\infty b_k$ 收敛。由尾部不变性（定理 25）知 $\sum_{k=N+1}^\infty b_k$ 收敛；再由比较判别法（定理 23(a)）知 $\sum_{k=N+1}^\infty a_k$ 收敛；再次用定理 25 即得 $\sum_{k=1}^\infty a_k$ 收敛。（逆否命题即 $\sum a_k$ 发散 $\implies \sum b_k$ 发散。）</li>
        <li><strong>反例证伪逆命题：</strong> 取 $a_k = \frac{1}{k^2} > 0$ 与 $b_k = \frac{1}{k} > 0$，则 $\lim_{k\to\infty}\frac{a_k}{b_k} = \lim_{k\to\infty}\frac{1}{k} = 0$，且 $\sum \frac{1}{k^2}$ 收敛（例 38，$p = 2$），而调和级数 $\sum \frac{1}{k}$ 发散（例 36）。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 极限比较法三档口诀：$l \in (0, \infty)$ 同敛散；$l = 0$ 时大收推小收（如对比 $1/k^{3/2}$ 可速证 $\sum \frac{\ln k}{k^2}$ 收敛）；$l = \infty$ 时小散推大散。</p>`
    },
    {
      id: "sas-ch4-q8",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise (Sec. 3.2 Associative Law — Removing Parentheses Rigorously)",
      sourceTagZh: "改编例题（3.2 节级数结合律逆向条件 —— 何时可以合法去括号？）",
      questionEn: String.raw`<p>Let $\sum_{i=1}^\infty b_i$ be obtained by grouping $\sum_{k=1}^\infty a_k$ along strictly increasing indices $0 = n_0 < n_1 < n_2 < \cdots$, where $b_i = \sum_{k=n_{i-1}+1}^{n_i} a_k$. Suppose there exists a fixed integer $K \in \mathbb{N}$ such that every block has at most $K$ terms ($n_i - n_{i-1} \le K$ for all $i \ge 1$).</p>
      <ol>
        <li>Prove that if $\sum_{i=1}^\infty b_i = S \in \mathbb{R}$ converges <strong>and</strong> $\lim_{k\to\infty} a_k = 0$, then the ungrouped series $\sum_{k=1}^\infty a_k$ also converges to $S$.</li>
        <li>Explain via an explicit counterexample why the hypothesis $\lim_{k\to\infty} a_k = 0$ cannot be removed even when $K = 2$.</li>
      </ol>`,
      questionZh: String.raw`<p>设分组级数 $\sum_{i=1}^\infty b_i$ 由 $\sum_{k=1}^\infty a_k$ 按严格递增指标 $0 = n_0 < n_1 < n_2 < \cdots$ 加括号得到（$b_i = \sum_{k=n_{i-1}+1}^{n_i} a_k$），且存在常数 $K \in \mathbb{N}$ 使每组项数一致有界（$\forall i \ge 1,\ n_i - n_{i-1} \le K$）。</p>
      <ol>
        <li>证明：若分组级数 $\sum_{i=1}^\infty b_i = S \in \mathbb{R}$ 收敛，<strong>并且</strong> $\lim_{k\to\infty} a_k = 0$，则去括号后的原级数 $\sum_{k=1}^\infty a_k$ 也收敛于 $S$。</li>
        <li>用显式反例说明：即便每组只有 $K = 2$ 项，条件 $\lim_{k\to\infty} a_k = 0$ 也绝不能省略。</li>
      </ol>`,
      hintEn: String.raw`For any large $n$, locate the unique block $i$ with $n_{i-1} < n \le n_i$, write $s_n - S = (S_{i-1} - S) + \sum_{k=n_{i-1}+1}^n a_k$, and bound the second piece using the triangle inequality and the block-length bound $K$.`,
      hintZh: String.raw`对任意大下标 $n$，定位唯一满足 $n_{i-1} < n \le n_i$ 的分组下标 $i$，拆分 $s_n - S = (S_{i-1} - S) + \sum_{k=n_{i-1}+1}^n a_k$，对后一项用三角不等式和块长上界 $K$ 估计即可。`,
      answerShortEn: String.raw`(1) $|s_n - S| \le |S_{i-1} - S| + K \max_{k > n_{i-1}} |a_k| < \varepsilon$ for large $n$; (2) Counterexample $a_k = (-1)^{k-1}$ with $K = 2$.`,
      answerShortZh: String.raw`(1) 拆为 $|s_n - S| \le |S_{i-1} - S| + K \max_{k > n_{i-1}} |a_k| < \varepsilon$；(2) 反例 $a_k = (-1)^{k-1}$（$K = 2$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Any intermediate partial sum $s_n$ sits within at most $K$ terms of the preceding grouped partial sum $S_{i-1}$, so if $S_{i-1} \to S$ and individual terms shrink to $0$, the gap $s_n - S_{i-1}$ vanishes.</p>
      <ol>
        <li><strong>$\varepsilon$-$N$ proof that $s_n \to S$:</strong> Let $s_n := \sum_{k=1}^n a_k$ and $S_i := \sum_{j=1}^i b_j = s_{n_i}$ (with $S_0 := 0$). Fix $\varepsilon > 0$.
          <ul>
            <li>Since $\lim_{i\to\infty} S_i = S$, there exists $I_1 \in \mathbb{N}$ such that $|S_i - S| < \frac{\varepsilon}{2}$ for all $i \ge I_1$.</li>
            <li>Since $\lim_{k\to\infty} a_k = 0$ and $K \ge 1$, there exists $M \in \mathbb{N}$ such that $|a_k| < \frac{\varepsilon}{2K}$ for all $k > M$.</li>
            <li>Choose $I_2 \in \mathbb{N}$ with $I_2 \ge I_1$ and $n_{I_2} \ge M$ (possible since $n_i \ge i \to \infty$), and set $N := n_{I_2} + 1$.</li>
          </ul>
          Now let $n \ge N$. Since $n > n_{I_2}$ and $n_i \to \infty$, there exists a unique index $i \ge I_2 + 1$ such that $n_{i-1} < n \le n_i$. Notice $i - 1 \ge I_2 \ge I_1$ (so $|S_{i-1} - S| < \frac{\varepsilon}{2}$) and every $k \in \{n_{i-1}+1, \dots, n\}$ satisfies $k > n_{i-1} \ge n_{I_2} \ge M$ (so $|a_k| < \frac{\varepsilon}{2K}$). Moreover, there are $n - n_{i-1} \le n_i - n_{i-1} \le K$ terms between $S_{i-1}$ and $s_n$, so by the triangle inequality,
          $$|s_n - S| = \left|(S_{i-1} - S) + \sum_{k=n_{i-1}+1}^{n} a_k\right| \le |S_{i-1} - S| + \sum_{k=n_{i-1}+1}^{n} |a_k| < \frac{\varepsilon}{2} + K \cdot \frac{\varepsilon}{2K} = \varepsilon.$$
          Hence $\lim_{n\to\infty} s_n = S$, i.e., $\sum_{k=1}^\infty a_k = S$.</li>
        <li><strong>Counterexample when $a_k \to 0$ is dropped ($K = 2$):</strong> Take $a_k = (-1)^{k-1}$ and $n_i = 2i$, so every block has exact length $K = 2$. Then $b_i = a_{2i-1} + a_{2i} = 1 - 1 = 0$, so $\sum_{i=1}^\infty b_i = 0$ converges, yet $\sum_{k=1}^\infty (-1)^{k-1}$ diverges because $a_k \not\to 0$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> This result is the general template behind Example 40 ($K = 3$, $b_n \to 0$): bounded block sizes plus $a_k \to 0$ is the exact license to remove parentheses from a convergent grouped series.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 任意中间部分和 $s_n$ 与紧邻其前的分组部分和 $S_{i-1}$ 之间最多只隔 $K$ 项；只要块长一致有界且单个项 $a_k \to 0$，这最多 $K$ 项之和便一致趋于 $0$。</p>
      <ol>
        <li><strong>严格 $\varepsilon$–$N$ 证明 $s_n \to S$：</strong> 记 $s_n := \sum_{k=1}^n a_k$，$S_i := \sum_{j=1}^i b_j = s_{n_i}$（约定 $S_0 := 0$）。任给 $\varepsilon > 0$：
          <ul>
            <li>因 $S_i \to S$，存在 $I_1 \in \mathbb{N}$ 使对一切 $i \ge I_1$ 有 $|S_i - S| < \frac{\varepsilon}{2}$；</li>
            <li>因 $a_k \to 0$ 且 $K \ge 1$，存在 $M \in \mathbb{N}$ 使对一切 $k > M$ 有 $|a_k| < \frac{\varepsilon}{2K}$；</li>
            <li>由 $n_i \ge i \to \infty$，取 $I_2 \ge I_1$ 使 $n_{I_2} \ge M$，令 $N := n_{I_2} + 1$。</li>
          </ul>
          对任意 $n \ge N$，因 $n > n_{I_2}$，存在唯一指标 $i \ge I_2 + 1$ 使 $n_{i-1} < n \le n_i$。此时 $i - 1 \ge I_2 \ge I_1$（故 $|S_{i-1} - S| < \frac{\varepsilon}{2}$），且求和段 $k \in \{n_{i-1}+1, \dots, n\}$ 中每项均满足 $k > n_{i-1} \ge n_{I_2} \ge M$（故 $|a_k| < \frac{\varepsilon}{2K}$），项数 $n - n_{i-1} \le n_i - n_{i-1} \le K$。由三角不等式：
          $$|s_n - S| = \left|(S_{i-1} - S) + \sum_{k=n_{i-1}+1}^{n} a_k\right| \le |S_{i-1} - S| + \sum_{k=n_{i-1}+1}^{n} |a_k| < \frac{\varepsilon}{2} + K \cdot \frac{\varepsilon}{2K} = \varepsilon.$$
          故 $\lim_{n\to\infty} s_n = S$，即 $\sum_{k=1}^\infty a_k = S$。</li>
        <li><strong>省略 $a_k \to 0$ 的反例（$K = 2$）：</strong> 取 $a_k = (-1)^{k-1}$ 与 $n_i = 2i$（每组长度恒为 $K = 2$）。此时 $b_i = 1 - 1 = 0$，分组级数 $\sum b_i = 0$ 收敛，但原级数因 $a_k \not\to 0$ 而发散。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 本题提炼了例 40（$K = 3$ 且 $b_n \to 0$）背后的一般机制：对变号级数，“定长/有界长分组收敛 $+$ 通项趋零”是从分组收敛反推原级数收敛的黄金准则。</p>`
    },
    {
      id: "sas-ch4-q9",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise (Sec. 3.3 Positive/Negative Parts of Conditionally Convergent Series)",
      sourceTagZh: "改编例题（3.3 节条件收敛级数正部与负部双发散证明及实例核验）",
      questionEn: String.raw`<p>For a real sequence $\{a_n\}$, define $a_n^+ := \max\{0, a_n\}$ and $a_n^- := \max\{0, -a_n\}$ (Notes p. 33).</p>
      <ol>
        <li>Prove rigorously that if $\sum_{n=1}^\infty a_n$ is <strong>conditionally convergent</strong>, then <strong>both</strong> $\sum_{n=1}^\infty a_n^+ = \infty$ and $\sum_{n=1}^\infty a_n^- = \infty$.</li>
        <li>Verify both assertions explicitly for the alternating harmonic series $a_n = (-1)^{n-1}\frac{1}{n}$ (Example 39) using the Comparison Test (Theorem 23).</li>
      </ol>`,
      questionZh: String.raw`<p>对实数列 $\{a_n\}$，定义其正部 $a_n^+ := \max\{0, a_n\}$ 与负部 $a_n^- := \max\{0, -a_n\}$（讲义 p. 33）。</p>
      <ol>
        <li>严格证明：若 $\sum_{n=1}^\infty a_n$ <strong>条件收敛</strong>，则必同时有 $\sum_{n=1}^\infty a_n^+ = \infty$ 与 $\sum_{n=1}^\infty a_n^- = \infty$。</li>
        <li>对交错调和级数 $a_n = (-1)^{n-1}\frac{1}{n}$（例 39），用比较判别法（定理 23）显式验证上述两条结论。</li>
      </ol>`,
      hintEn: String.raw`For (1), express $a_n^+ = \frac{|a_n| + a_n}{2}$ and $a_n^- = \frac{|a_n| - a_n}{2}$ (or use $a_n = a_n^+ - a_n^-$ and $|a_n| = a_n^+ + a_n^-$ by contradiction). For (2), group/index the nonzero terms of $a_n^+$ and $a_n^-$ and compare with $\frac{1}{2}\sum \frac{1}{k}$.`,
      hintZh: String.raw`第 (1) 题可用恒等式 $a_n^+ = \frac{|a_n| + a_n}{2}$、$a_n^- = \frac{|a_n| - a_n}{2}$（或联立 $a_n = a_n^+ - a_n^-$ 与 $|a_n| = a_n^+ + a_n^-$ 反证）；第 (2) 题写出交错调和级数正负部的非零项并与 $\frac{1}{2}\sum\frac{1}{k}$ 比较。`,
      answerShortEn: String.raw`(1) $a_n^\pm = \frac{|a_n| \pm a_n}{2}$ forces $\sum a_n^\pm = \infty$ when $\sum a_n$ converges and $\sum |a_n| = \infty$; (2) $\sum a_n^+ = \sum \frac{1}{2k-1} \ge \sum \frac{1}{2k} = \infty$ and $\sum a_n^- = \sum \frac{1}{2k} = \infty$.`,
      answerShortZh: String.raw`(1) 由 $a_n^\pm = \frac{|a_n| \pm a_n}{2}$ 及 $\sum |a_n| = \infty$、$\sum a_n$ 收敛立得双发散；(2) $\sum a_n^+ = \sum \frac{1}{2k-1} \ge \sum \frac{1}{2k} = \infty$ 且 $\sum a_n^- = \sum \frac{1}{2k} = \infty$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Solving the linear system $a_n^+ + a_n^- = |a_n|$ and $a_n^+ - a_n^- = a_n$ yields $a_n^+ = \frac{|a_n| + a_n}{2}$ and $a_n^- = \frac{|a_n| - a_n}{2}$, making the divergence of both nonnegative series immediate.</p>
      <ol>
        <li><strong>General proof:</strong> Assume $\sum_{n=1}^\infty a_n = S \in \mathbb{R}$ converges while $\sum_{n=1}^\infty |a_n| = \infty$ diverges (Definition 22). Since $a_n^+ + a_n^- = |a_n|$ and $a_n^+ - a_n^- = a_n$, summing the partial sums up to $N$ gives
        $$\sum_{n=1}^{N} a_n^+ = \frac{1}{2}\left(\sum_{n=1}^{N} |a_n| + \sum_{n=1}^{N} a_n\right), \qquad \sum_{n=1}^{N} a_n^- = \frac{1}{2}\left(\sum_{n=1}^{N} |a_n| - \sum_{n=1}^{N} a_n\right).$$
        Because $\sum_{n=1}^N |a_n| \to \infty$ (nonnegative divergent series, Property 4, p. 29) and $\sum_{n=1}^N a_n \to S \in \mathbb{R}$ (bounded), adding or subtracting a convergent sequence to a sequence diverging to $\infty$ still diverges to $\infty$ (cf. 2024–25 Q1(h)). Multiplying by $\frac{1}{2} > 0$ yields
        $$\lim_{N\to\infty} \sum_{n=1}^{N} a_n^+ = \infty \qquad \text{and} \qquad \lim_{N\to\infty} \sum_{n=1}^{N} a_n^- = \infty.$$</li>
        <li><strong>Explicit verification for $a_n = (-1)^{n-1}\frac{1}{n}$:</strong>
          <ul>
            <li>For odd $n = 2k - 1$: $a_{2k-1}^+ = \frac{1}{2k - 1},\ a_{2k-1}^- = 0$. For even $n = 2k$: $a_{2k}^+ = 0,\ a_{2k}^- = \frac{1}{2k}$.</li>
            <li>For the negative part, the $2m$-th partial sum is $\sum_{n=1}^{2m} a_n^- = \sum_{k=1}^m \frac{1}{2k} = \frac{1}{2}\sum_{k=1}^m \frac{1}{k} \to \infty$ by Example 36 (harmonic series), so $\sum_{n=1}^\infty a_n^- = \infty$ (nonnegative partial sums, Theorem 26(a)).</li>
            <li>For the positive part, since $\frac{1}{2k - 1} > \frac{1}{2k} > 0$ for every $k \in \mathbb{N}$, we have $\sum_{n=1}^{2m} a_n^+ = \sum_{k=1}^m \frac{1}{2k - 1} > \sum_{k=1}^m \frac{1}{2k} \to \infty$, so $\sum_{n=1}^\infty a_n^+ = \infty$ by Comparison (Theorem 23(b)). $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> The closed formulas $a_n^+ = \frac{|a_n| + a_n}{2}$ and $a_n^- = \frac{|a_n| - a_n}{2}$ turn any question about positive/negative parts into one-line linear algebra on partial sums.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 联立 $a_n^+ + a_n^- = |a_n|$ 与 $a_n^+ - a_n^- = a_n$ 直接解出 $a_n^+ = \frac{|a_n| + a_n}{2}$、$a_n^- = \frac{|a_n| - a_n}{2}$，立刻将正负部部分和表为发散至 $\infty$ 与收敛有限之组合。</p>
      <ol>
        <li><strong>一般情形证明：</strong> 由条件收敛定义（定义 22），$\sum_{n=1}^\infty a_n = S \in \mathbb{R}$ 收敛，而正项级数 $\sum_{n=1}^\infty |a_n| = \infty$（第 3.1.1 节性质 4）。对前 $N$ 项求和得
        $$\sum_{n=1}^{N} a_n^+ = \frac{1}{2}\left(\sum_{n=1}^{N} |a_n| + \sum_{n=1}^{N} a_n\right), \qquad \sum_{n=1}^{N} a_n^- = \frac{1}{2}\left(\sum_{n=1}^{N} |a_n| - \sum_{n=1}^{N} a_n\right).$$
        发散至 $\infty$ 的数列加减收敛数列（如 2024–25 Q1(h)）仍发散至 $\infty$，再乘以 $\frac{1}{2} > 0$ 即得
        $$\sum_{n=1}^{\infty} a_n^+ = \infty \qquad \text{且} \qquad \sum_{n=1}^{\infty} a_n^- = \infty.$$</li>
        <li><strong>对交错调和级数 $a_n = (-1)^{n-1}\frac{1}{n}$ 显式核验：</strong>
          <ul>
            <li>奇数项 $n = 2k - 1$ 时 $a_{2k-1}^+ = \frac{1}{2k-1},\ a_{2k-1}^- = 0$；偶数项 $n = 2k$ 时 $a_{2k}^+ = 0,\ a_{2k}^- = \frac{1}{2k}$。</li>
            <li>负部前 $2m$ 项和为 $\sum_{n=1}^{2m} a_n^- = \frac{1}{2}\sum_{k=1}^m \frac{1}{k} \to \infty$（例 36），由非负单调性知 $\sum a_n^- = \infty$；</li>
            <li>正部满足 $\frac{1}{2k-1} > \frac{1}{2k} > 0$，故 $\sum_{n=1}^{2m} a_n^+ = \sum_{k=1}^m \frac{1}{2k-1} > \frac{1}{2}\sum_{k=1}^m \frac{1}{k} \to \infty$（比较判别法定理 23(b)），故 $\sum a_n^+ = \infty$。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 恒等式 $a_n^\pm = \frac{|a_n| \pm a_n}{2}$ 是分析正负部级数的万能公式，同时清晰解释了为何条件收敛级数的正负两池必然同时无穷大。</p>`
    },
    {
      id: "sas-ch4-q10",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise (Sec. 3.5 Definition 23 & Theorem 30 — Explicit 1-Indexed Cauchy Product)",
      sourceTagZh: "改编例题（3.5 节定义 23 与定理 30 —— 1 起标柯西乘积显式计算与验证）",
      questionEn: String.raw`<p>Consider the two 1-indexed geometric series $\sum_{n=1}^\infty a_n$ and $\sum_{n=1}^\infty b_n$, where $a_n = \left(\frac{1}{2}\right)^n$ and $b_n = \left(\frac{1}{3}\right)^n$ for all $n \in \mathbb{N}$.</p>
      <ol>
        <li>Compute a closed-form expression for the $n$th term $c_n = \sum_{k=1}^{n-1} a_k b_{n-k}$ ($n \ge 2$) of their Cauchy product (Definition 23), and list $c_2, c_3, c_4$ explicitly.</li>
        <li>Sum $\sum_{n=2}^\infty c_n$ directly and verify that it agrees with $\left(\sum_{n=1}^\infty a_n\right)\left(\sum_{n=1}^\infty b_n\right)$ as guaranteed by Cauchy's Theorem (Theorem 30).</li>
      </ol>`,
      questionZh: String.raw`<p>考虑两个从 $n = 1$ 起标的等比级数 $\sum_{n=1}^\infty a_n$ 与 $\sum_{n=1}^\infty b_n$，其中 $a_n = \left(\frac{1}{2}\right)^n$，$b_n = \left(\frac{1}{3}\right)^n$（$n \in \mathbb{N}$）。</p>
      <ol>
        <li>依据定义 23，求出其柯西乘积通项 $c_n = \sum_{k=1}^{n-1} a_k b_{n-k}$（$n \ge 2$）的闭式表达式，并显式列出 $c_2, c_3, c_4$。</li>
        <li>直接对 $\sum_{n=2}^\infty c_n$ 求和，验证结果与柯西定理（定理 30）预言的 $\left(\sum_{n=1}^\infty a_n\right)\left(\sum_{n=1}^\infty b_n\right)$ 一致。</li>
      </ol>`,
      hintEn: String.raw`Factor $3^{-n}$ out of $c_n = \sum_{k=1}^{n-1} 2^{-k} 3^{-(n-k)}$ to expose a finite geometric sum with ratio $\frac{3}{2}$, simplify using $\frac{r^m - 1}{r - 1}$, and then sum two geometric series starting at $n = 2$.`,
      hintZh: String.raw`在 $c_n = \sum_{k=1}^{n-1} 2^{-k} 3^{-(n-k)}$ 中提出 $3^{-n}$，化为公比为 $\frac{3}{2}$ 的有限等比和并化简；再对所得两项等比级数从 $n = 2$ 起求和。`,
      answerShortEn: String.raw`(1) $c_n = 2^{1-n} - 3^{1-n}$ ($n \ge 2$), with $c_2 = \frac{1}{6},\ c_3 = \frac{5}{36},\ c_4 = \frac{19}{216}$; (2) $\sum_{n=2}^\infty c_n = 1 - \frac{1}{2} = \frac{1}{2} = 1 \cdot \frac{1}{2}$.`,
      answerShortZh: String.raw`(1) $c_n = 2^{1-n} - 3^{1-n}$（$n \ge 2$），$c_2 = \frac{1}{6},\ c_3 = \frac{5}{36},\ c_4 = \frac{19}{216}$；(2) $\sum_{n=2}^\infty c_n = 1 - \frac{1}{2} = \frac{1}{2} = 1 \cdot \frac{1}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Factoring $3^{-n}$ turns the finite Cauchy convolution $c_n$ into a finite geometric sum with ratio $\frac{3}{2}$, collapsing cleanly to $2^{1-n} - 3^{1-n}$.</p>
      <ol>
        <li><strong>Closed form for $c_n$ ($n \ge 2$):</strong> By Definition 23,
        $$c_n = \sum_{k=1}^{n-1} \left(\frac{1}{2}\right)^k \left(\frac{1}{3}\right)^{n-k} = \frac{1}{3^n} \sum_{k=1}^{n-1} \left(\frac{3}{2}\right)^k = \frac{1}{3^n} \cdot \frac{3}{2} \cdot \frac{(3/2)^{n-1} - 1}{(3/2) - 1} = \frac{3}{3^n}\left(\frac{3^{n-1}}{2^{n-1}} - 1\right) = \frac{1}{2^{n-1}} - \frac{1}{3^{n-1}}.$$
        Checking the first three terms directly and via the closed form:
        <ul>
          <li>$c_2 = a_1 b_1 = \frac{1}{2}\cdot\frac{1}{3} = \frac{1}{6} = \frac{1}{2} - \frac{1}{3}$;</li>
          <li>$c_3 = a_1 b_2 + a_2 b_1 = \frac{1}{18} + \frac{1}{12} = \frac{5}{36} = \frac{1}{4} - \frac{1}{9}$;</li>
          <li>$c_4 = a_1 b_3 + a_2 b_2 + a_3 b_1 = \frac{1}{54} + \frac{1}{36} + \frac{1}{24} = \frac{19}{216} = \frac{1}{8} - \frac{1}{27}$.</li>
        </ul></li>
        <li><strong>Direct summation &amp; Theorem 30 verification:</strong>
          <ul>
            <li><em>Direct sum:</em> Shifting $m = n - 1 \ge 1$ and using linearity of convergent series (Sec. 3.1.1),
            $$\sum_{n=2}^{\infty} c_n = \sum_{m=1}^{\infty} \left(\frac{1}{2^m} - \frac{1}{3^m}\right) = \frac{1/2}{1 - 1/2} - \frac{1/3}{1 - 1/3} = 1 - \frac{1}{2} = \frac{1}{2}.$$</li>
            <li><em>Theorem 30 check:</em> Since $a_n > 0$ and $b_n > 0$, both $\sum_{n=1}^\infty (1/2)^n = 1$ and $\sum_{n=1}^\infty (1/3)^n = \frac{1}{2}$ converge <strong>absolutely</strong>. By Cauchy's Theorem (Theorem 30) and the Associative Law (Theorem 26(b)), their Cauchy product must converge absolutely to $1 \cdot \frac{1}{2} = \frac{1}{2}$, matching our direct calculation identically. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Practicing Definition 23 on concrete geometric series cements the 1-indexed summation bounds ($n \ge 2$, $1 \le k \le n - 1$) so you never blank on the Cauchy product formula under exam pressure (2024–25 Q2g).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 提出因子 $3^{-n}$ 将柯西卷积项 $c_n$ 化为公比 $\frac{3}{2}$ 的有限等比求和，立刻化简为两个等比通项之差 $2^{1-n} - 3^{1-n}$。</p>
      <ol>
        <li><strong>求 $c_n$（$n \ge 2$）闭式与前三项：</strong> 由定义 23，
        $$c_n = \sum_{k=1}^{n-1} \left(\frac{1}{2}\right)^k \left(\frac{1}{3}\right)^{n-k} = \frac{1}{3^n}\sum_{k=1}^{n-1} \left(\frac{3}{2}\right)^k = \frac{1}{3^n} \cdot \frac{3}{2} \cdot \frac{(3/2)^{n-1} - 1}{(3/2) - 1} = \frac{1}{2^{n-1}} - \frac{1}{3^{n-1}}.$$
        逐项核验前三项：
        <ul>
          <li>$c_2 = a_1 b_1 = \frac{1}{6} = \frac{1}{2} - \frac{1}{3}$；</li>
          <li>$c_3 = a_1 b_2 + a_2 b_1 = \frac{1}{18} + \frac{1}{12} = \frac{5}{36} = \frac{1}{4} - \frac{1}{9}$；</li>
          <li>$c_4 = a_1 b_3 + a_2 b_2 + a_3 b_1 = \frac{1}{54} + \frac{1}{36} + \frac{1}{24} = \frac{19}{216} = \frac{1}{8} - \frac{1}{27}$。</li>
        </ul></li>
        <li><strong>直接求和与定理 30 验证：</strong>
          <ul>
            <li><em>直接求和：</em> 令 $m = n - 1 \ge 1$，由收敛级数线性性质（第 3.1.1 节）得
            $$\sum_{n=2}^{\infty} c_n = \sum_{m=1}^{\infty} \left(\frac{1}{2^m} - \frac{1}{3^m}\right) = \frac{1/2}{1 - 1/2} - \frac{1/3}{1 - 1/3} = 1 - \frac{1}{2} = \frac{1}{2}.$$</li>
            <li><em>定理 30 核验：</em> 两级数均为正项收敛等比级数（故均<strong>绝对收敛</strong>），和分别为 $1$ 与 $\frac{1}{2}$。由柯西定理（定理 30）与结合律（定理 26(b)），其柯西乘积必绝对收敛于 $1 \cdot \frac{1}{2} = \frac{1}{2}$，完全吻合。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 亲手算一遍简单等比级数的 1 起标柯西乘积，能把 $n \ge 2,\ 1 \le k \le n - 1$ 的指标范围刻进肌肉记忆，避免重蹈 2024–25 Q2(g) 忘记定义的覆辙。</p>`
    },
    {
      id: "sas-ch4-q11",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise (Sec. 3.5 Mertens' Theorem vs. Cauchy's Theorem, Notes p. 36)",
      sourceTagZh: "改编例题（3.5 节 Mertens 定理与柯西定理适用边界对比，讲义 p. 36）",
      questionEn: String.raw`<p>Let $a_n = \frac{(-1)^{n-1}}{n}$ and $b_n = \frac{1}{2^n}$ for all $n \in \mathbb{N}$ (denoting the alternating harmonic sum by $A := \sum_{n=1}^\infty a_n = \ln 2$).</p>
      <ol>
        <li>Does <strong>Theorem 30 (Cauchy)</strong> apply to the Cauchy product of $\sum_{n=1}^\infty a_n$ and $\sum_{n=1}^\infty b_n$? Does <strong>Mertens' Theorem</strong> (Notes p. 36) apply? Explain clearly.</li>
        <li>Compute the first three terms $c_2, c_3, c_4$ of their 1-indexed Cauchy product $\sum_{n=2}^\infty c_n$, and determine its exact sum $\sum_{n=2}^\infty c_n$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $a_n = \frac{(-1)^{n-1}}{n}$ 与 $b_n = \frac{1}{2^n}$（$n \in \mathbb{N}$，记交错调和级数之和为 $A := \sum_{n=1}^\infty a_n = \ln 2$）。</p>
      <ol>
        <li><strong>柯西定理（定理 30）</strong>能否直接应用于 $\sum_{n=1}^\infty a_n$ 与 $\sum_{n=1}^\infty b_n$ 的柯西乘积？<strong>Mertens 定理</strong>（讲义 p. 36）能否应用？请说明理由。</li>
        <li>计算其 1 起标柯西乘积 $\sum_{n=2}^\infty c_n$ 的前三项 $c_2, c_3, c_4$，并给出精确总和 $\sum_{n=2}^\infty c_n$。</li>
      </ol>`,
      hintEn: String.raw`Classify each factor series as absolutely or conditionally convergent first, then match against the Cauchy / Mertens / Abel hierarchy table in Section 3.5; compute $c_2, c_3, c_4$ directly from $c_n = \sum_{k=1}^{n-1} a_k b_{n-k}$.`,
      hintZh: String.raw`先分别判定两个因子级数是绝对收敛还是条件收敛，再对照第 3.5 节定理谱系表；前三项直接代入 $c_n = \sum_{k=1}^{n-1} a_k b_{n-k}$ 计算即可。`,
      answerShortEn: String.raw`(1) Theorem 30 does NOT apply ($\sum a_n$ is only conditionally convergent); Mertens' Theorem DOES apply ($\sum b_n$ is absolutely convergent); (2) $c_2 = \frac{1}{2},\ c_3 = 0,\ c_4 = \frac{1}{6}$; exact sum $= A \cdot 1 = A = \ln 2$.`,
      answerShortZh: String.raw`(1) 定理 30 不适用（$\sum a_n$ 仅条件收敛）；Mertens 定理适用（$\sum b_n$ 绝对收敛）；(2) $c_2 = \frac{1}{2},\ c_3 = 0,\ c_4 = \frac{1}{6}$；精确和为 $A \cdot 1 = A = \ln 2$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Because one factor is conditionally convergent and the other is absolutely convergent, we sit in the exact sweet spot where Cauchy's Theorem (Theorem 30) is too demanding, yet Mertens' Theorem guarantees convergence to the product of the sums.</p>
      <ol>
        <li><strong>Checking Theorem 30 vs. Mertens' Theorem:</strong>
          <ul>
            <li>$\sum_{n=1}^\infty a_n = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}$ is <strong>conditionally convergent</strong> (Example 39): it converges to $A = \ln 2$, while $\sum |a_n| = \sum \frac{1}{n} = \infty$ diverges.</li>
            <li>$\sum_{n=1}^\infty b_n = \sum_{n=1}^\infty \left(\frac{1}{2}\right)^n$ is <strong>absolutely convergent</strong> (positive geometric series with $r = \frac{1}{2} < 1$, sum $\frac{1/2}{1 - 1/2} = 1$).</li>
            <li><strong>Theorem 30 (Cauchy) does NOT apply</strong> because it requires <em>both</em> factor series to converge absolutely.</li>
            <li><strong>Mertens' Theorem (Notes p. 36) DOES apply</strong> because both series converge and <em>at least one</em> ($\sum b_n$) converges absolutely! Hence the Cauchy product $\sum_{n=2}^\infty c_n$ converges to $\left(\sum_{n=1}^\infty a_n\right)\left(\sum_{n=1}^\infty b_n\right) = A \cdot 1 = A = \ln 2$.</li>
          </ul>
        </li>
        <li><strong>Computing $c_2, c_3, c_4$ via Definition 23 ($c_n = \sum_{k=1}^{n-1} a_k b_{n-k}$):</strong> Note $a_1 = 1,\ a_2 = -\frac{1}{2},\ a_3 = \frac{1}{3}$ and $b_1 = \frac{1}{2},\ b_2 = \frac{1}{4},\ b_3 = \frac{1}{8}$.
          <ul>
            <li>$c_2 = a_1 b_1 = 1 \cdot \frac{1}{2} = \frac{1}{2}$;</li>
            <li>$c_3 = a_1 b_2 + a_2 b_1 = 1 \cdot \frac{1}{4} + \left(-\frac{1}{2}\right)\cdot\frac{1}{2} = \frac{1}{4} - \frac{1}{4} = 0$;</li>
            <li>$c_4 = a_1 b_3 + a_2 b_2 + a_3 b_1 = 1 \cdot \frac{1}{8} + \left(-\frac{1}{2}\right)\cdot\frac{1}{4} + \frac{1}{3}\cdot\frac{1}{2} = \frac{1}{8} - \frac{1}{8} + \frac{1}{6} = \frac{1}{6}$.</li>
          </ul>
          And by Mertens' Theorem, $\sum_{n=2}^\infty c_n = A = \ln 2 \approx 0.693147$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Always check the precise hypothesis level: both absolute $\implies$ Cauchy (Thm. 30, guarantees absolute convergence of any enumeration); one absolute + one conditional $\implies$ Mertens (guarantees convergence of the diagonal Cauchy product); both conditional $\implies$ danger zone (Example 41 can diverge!).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 两个因子级数恰好处于“一条件、一绝对”的中间地带——超出了柯西定理（定理 30）的适用范围，却精准落入 Mertens 定理的庇护之下。</p>
      <ol>
        <li><strong>定理 30 与 Mertens 定理适用性辨析：</strong>
          <ul>
            <li>$\sum_{n=1}^\infty a_n = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}$ <strong>条件收敛</strong>于 $A = \ln 2$（例 39）；</li>
            <li>$\sum_{n=1}^\infty b_n = \sum_{n=1}^\infty \frac{1}{2^n}$ 为正项收敛等比级数，<strong>绝对收敛</strong>于 $\frac{1/2}{1 - 1/2} = 1$；</li>
            <li><strong>柯西定理（定理 30）不能直接套用</strong>，因其要求两个因子级数<strong>都</strong>绝对收敛；</li>
            <li><strong>Mertens 定理（讲义 p. 36）适用</strong>，因其只需两者皆收敛且<strong>至少一个</strong>绝对收敛！由此知柯西乘积 $\sum_{n=2}^\infty c_n$ 收敛于 $A \cdot 1 = A = \ln 2$。</li>
          </ul>
        </li>
        <li><strong>按定义 23 计算 $c_2, c_3, c_4$：</strong> 已知 $a_1 = 1,\ a_2 = -\frac{1}{2},\ a_3 = \frac{1}{3}$ 及 $b_1 = \frac{1}{2},\ b_2 = \frac{1}{4},\ b_3 = \frac{1}{8}$：
          <ul>
            <li>$c_2 = a_1 b_1 = 1 \cdot \frac{1}{2} = \frac{1}{2}$；</li>
            <li>$c_3 = a_1 b_2 + a_2 b_1 = \frac{1}{4} - \frac{1}{4} = 0$；</li>
            <li>$c_4 = a_1 b_3 + a_2 b_2 + a_3 b_1 = \frac{1}{8} - \frac{1}{8} + \frac{1}{6} = \frac{1}{6}$。</li>
          </ul>
          且由 Mertens 定理，精确和为 $\sum_{n=2}^\infty c_n = A = \ln 2 \approx 0.693147$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 判别柯西乘积务必分层检验：双绝对 $\to$ 柯西定理（任意双射次序均绝对收敛）；一绝对一条件 $\to$ Mertens 定理（柯西乘积收敛于积）；双条件 $\to$ 高危区（可能像例 41 一样发散）。</p>`
    },
    {
      id: "sas-ch4-q12",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted exercise (Sec. 3.4 Custom Rearrangement of Alternating Harmonic Series to 3A/2)",
      sourceTagZh: "改编例题（3.4 节交错调和级数“两正一负”重排收敛于 3A/2 的纯初等证明）",
      questionEn: String.raw`<p>Let $a_m = (-1)^{m-1}\frac{1}{m}$ ($m \in \mathbb{N}$) and denote the alternating harmonic sum by $A := \sum_{m=1}^\infty a_m$ (Example 37). Consider the rearrangement $\sum_{n=1}^\infty b_n$ obtained by taking <strong>two positive odd terms followed by one negative even term</strong> in each 3-term block:</p>
      $$1 + \frac{1}{3} - \frac{1}{2} + \frac{1}{5} + \frac{1}{7} - \frac{1}{4} + \frac{1}{9} + \frac{1}{11} - \frac{1}{6} + \cdots$$
      <ol>
        <li>Write down an explicit bijection $\tau : \mathbb{N} \to \mathbb{N}$ such that $b_n = a_{\tau(n)}$, and verify that $\tau$ is bijective.</li>
        <li>Let $t_m := \sum_{j=1}^m (-1)^{j-1}\frac{1}{j}$ and $H_m := \sum_{j=1}^m \frac{1}{j}$. Using the finite identity $H_{2m} - H_m = t_{2m}$, prove that the $3k$-th partial sum $s_{3k} := \sum_{n=1}^{3k} b_n$ satisfies $s_{3k} = t_{4k} + \frac{1}{2} t_{2k}$ for every $k \in \mathbb{N}$.</li>
        <li>Deduce rigorously (controlling $s_{3k+1}$ and $s_{3k+2}$ as well!) that $\sum_{n=1}^\infty b_n = \frac{3}{2} A$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $a_m = (-1)^{m-1}\frac{1}{m}$（$m \in \mathbb{N}$），记交错调和级数之和为 $A := \sum_{m=1}^\infty a_m$（例 37）。构造如下按每 3 项<strong>“两正（奇数分母）配一负（偶数分母）”</strong>的重排级数 $\sum_{n=1}^\infty b_n$：</p>
      $$1 + \frac{1}{3} - \frac{1}{2} + \frac{1}{5} + \frac{1}{7} - \frac{1}{4} + \frac{1}{9} + \frac{1}{11} - \frac{1}{6} + \cdots$$
      <ol>
        <li>写出显式映射 $\tau : \mathbb{N} \to \mathbb{N}$ 使 $b_n = a_{\tau(n)}$，并验证 $\tau$ 为双射。</li>
        <li>记 $t_m := \sum_{j=1}^m (-1)^{j-1}\frac{1}{j}$ 与调和数 $H_m := \sum_{j=1}^m \frac{1}{j}$。利用有限恒等式 $H_{2m} - H_m = t_{2m}$，证明对一切 $k \in \mathbb{N}$，重排部分和满足 $s_{3k} := \sum_{n=1}^{3k} b_n = t_{4k} + \frac{1}{2} t_{2k}$。</li>
        <li>严格推导（务必同时控制 $s_{3k+1}$ 与 $s_{3k+2}$！）该重排级数收敛于 $\frac{3}{2} A$。</li>
      </ol>`,
      hintEn: String.raw`For (1), partition the domain $\mathbb{N}$ by remainders modulo $3$ so each 3-term block produces two consecutive odd integers followed by one even integer, and partition the codomain by parity and remainders modulo $4$ to construct $\tau^{-1}$. For (2), rewrite the sum of the first $2k$ odd reciprocals as $H_{4k}$ minus the corresponding even reciprocals, then regroup into two differences of the form $H_{2m} - H_m$.`,
      hintZh: String.raw`第 (1) 题按模 $3$ 余数划分定义域 $\mathbb{N}$，使每 3 项依次输出两个连续奇数与一个偶数，并按奇偶及模 $4$ 余数划分陪域构造逆映射 $\tau^{-1}$；第 (2) 题将前 $2k$ 个奇数倒数和改写为 $H_{4k}$ 减去相应偶数倒数和，再配凑出两个 $H_{2m} - H_m$ 形式的差。`,
      answerShortEn: String.raw`$\tau(3k-2)=4k-3,\ \tau(3k-1)=4k-1,\ \tau(3k)=2k$; $s_{3k} = t_{4k} + \frac{1}{2}t_{2k} \to \frac{3}{2}A$; controlling $s_{3k+1}, s_{3k+2}$ gives $\sum_{n=1}^\infty b_n = \frac{3}{2}A$.`,
      answerShortZh: String.raw`$\tau(3k-2)=4k-3,\ \tau(3k-1)=4k-1,\ \tau(3k)=2k$；$s_{3k} = t_{4k} + \frac{1}{2}t_{2k} \to \frac{3}{2}A$；控制 $s_{3k+1}, s_{3k+2}$ 后得 $\sum_{n=1}^\infty b_n = \frac{3}{2}A$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Writing $s_{3k}$ purely in terms of finite harmonic numbers $H_m$ and the elementary identity $H_{2m} - H_m = t_{2m}$ yields $s_{3k} = t_{4k} + \frac{1}{2}t_{2k}$ without ever needing logarithms or Euler's constant!</p>
      <ol>
        <li><strong>Explicit bijection $\tau : \mathbb{N} \to \mathbb{N}$:</strong> For each $k \in \mathbb{N}$, define
        $$\tau(3k - 2) := 4k - 3, \qquad \tau(3k - 1) := 4k - 1, \qquad \tau(3k) := 2k.$$
        The three residue classes modulo $3$ partition $\mathbb{N}$ and map bijectively onto the three pairwise disjoint classes $\{m \equiv 1 \pmod 4\}$, $\{m \equiv 3 \pmod 4\}$, and $\{m \text{ even}\}$, which partition $\mathbb{N}$. Explicitly, its two-sided inverse $\tau^{-1} : \mathbb{N} \to \mathbb{N}$ is $\tau^{-1}(4k - 3) = 3k - 2$, $\tau^{-1}(4k - 1) = 3k - 1$, and $\tau^{-1}(2k) = 3k$. Also $a_{4k-3} = \frac{1}{4k-3}$, $a_{4k-1} = \frac{1}{4k-1}$, and $a_{2k} = -\frac{1}{2k}$, matching the given rearrangement.</li>
        <li><strong>Exact finite identity for $s_{3k}$:</strong> First verify $H_{2m} - H_m = t_{2m}$ for every $m \in \mathbb{N}$:
        $$H_{2m} - H_m = \sum_{j=1}^{2m}\frac{1}{j} - 2\sum_{r=1}^{m}\frac{1}{2r} = \sum_{r=1}^{m}\frac{1}{2r - 1} - \sum_{r=1}^{m}\frac{1}{2r} = \sum_{j=1}^{2m}(-1)^{j-1}\frac{1}{j} = t_{2m}.$$
        Now in $s_{3k}$, the first $3k$ terms consist of the first $2k$ positive odd reciprocals ($1, \frac{1}{3}, \dots, \frac{1}{4k-1}$) minus the first $k$ even reciprocals ($\frac{1}{2}, \frac{1}{4}, \dots, \frac{1}{2k}$). Since the odd reciprocals up to $4k - 1$ equal all reciprocals up to $4k$ minus the even ones up to $4k$:
        $$s_{3k} = \sum_{j=1}^{2k}\frac{1}{2j - 1} - \sum_{j=1}^{k}\frac{1}{2j} = \left(H_{4k} - \frac{1}{2} H_{2k}\right) - \frac{1}{2} H_k = (H_{4k} - H_{2k}) + \frac{1}{2}(H_{2k} - H_k) = t_{4k} + \frac{1}{2} t_{2k}.$$</li>
        <li><strong>Limit of the full sequence $\{s_n\}$:</strong> Since $t_m \to A$, both subsequences $\{t_{4k}\}$ and $\{t_{2k}\}$ converge to $A$, so $\lim_{k\to\infty} s_{3k} = A + \frac{1}{2}A = \frac{3}{2}A$. To prove $\lim_{n\to\infty} s_n = \frac{3}{2}A$, observe that
        $$s_{3k+1} = s_{3k} + \frac{1}{4k + 1} \longrightarrow \frac{3}{2}A + 0 = \frac{3}{2}A, \qquad s_{3k+2} = s_{3k+1} + \frac{1}{4k + 3} \longrightarrow \frac{3}{2}A + 0 = \frac{3}{2}A$$
        (equivalently, since block length is $K = 3$ and $b_n \to 0$, Question 8 applies directly!). Because all three residue classes $s_{3k}, s_{3k+1}, s_{3k+2}$ converge to $\frac{3}{2}A$, $\lim_{n\to\infty} s_n = \frac{3}{2}A$ (numerically $\frac{3}{2}\ln 2 \approx 1.039721$). $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Combining the finite harmonic identity $H_{2m} - H_m = t_{2m}$ with the residue-class control $s_{3k}, s_{3k+1}, s_{3k+2}$ lets you prove exact rearrangement values of the alternating harmonic series using only elementary Chapter 4 tools.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 借助完全初等的有限调和数恒等式 $H_{2m} - H_m = t_{2m}$，把 $s_{3k}$ 精准拆成 $t_{4k} + \frac{1}{2}t_{2k}$，无需借助任何对数渐近公式即可严格算出 $\frac{3}{2}A$。</p>
      <ol>
        <li><strong>构造显式双射 $\tau : \mathbb{N} \to \mathbb{N}$：</strong> 对每个 $k \in \mathbb{N}$，定义
        $$\tau(3k - 2) := 4k - 3, \qquad \tau(3k - 1) := 4k - 1, \qquad \tau(3k) := 2k.$$
        定义域按模 $3$ 余数无交划分，陪域按模 $4$ 余 $1$、模 $4$ 余 $3$ 与偶数无交划分，显式双边逆映射为 $\tau^{-1}(4k - 3) = 3k - 2$、$\tau^{-1}(4k - 1) = 3k - 1$、$\tau^{-1}(2k) = 3k$，故 $\tau$ 为双射；且 $a_{\tau(n)}$ 精确给出题目重排。</li>
        <li><strong>证明有限恒等式 $s_{3k} = t_{4k} + \frac{1}{2} t_{2k}$：</strong> 先验证 $H_{2m} - H_m = t_{2m}$：
        $$H_{2m} - H_m = \sum_{j=1}^{2m}\frac{1}{j} - 2\sum_{r=1}^{m}\frac{1}{2r} = \sum_{r=1}^{m}\frac{1}{2r - 1} - \sum_{r=1}^{m}\frac{1}{2r} = t_{2m}.$$
        前 $3k$ 项重排之和包含前 $2k$ 个奇数倒数减去前 $k$ 个偶数倒数。用 $H_{4k} - \frac{1}{2}H_{2k}$ 表示前 $2k$ 个奇数倒数之和：
        $$s_{3k} = \sum_{j=1}^{2k}\frac{1}{2j - 1} - \sum_{j=1}^{k}\frac{1}{2j} = \left(H_{4k} - \frac{1}{2} H_{2k}\right) - \frac{1}{2} H_k = (H_{4k} - H_{2k}) + \frac{1}{2}(H_{2k} - H_k) = t_{4k} + \frac{1}{2} t_{2k}.$$</li>
        <li><strong>证明全体部分和 $s_n \to \frac{3}{2} A$：</strong> 因 $t_m \to A$，子列 $t_{4k} \to A$ 且 $t_{2k} \to A$，故 $s_{3k} \to A + \frac{1}{2}A = \frac{3}{2}A$。进一步考察其余两类余数指标：
        $$s_{3k+1} = s_{3k} + \frac{1}{4k + 1} \longrightarrow \frac{3}{2}A, \qquad s_{3k+2} = s_{3k+1} + \frac{1}{4k + 3} \longrightarrow \frac{3}{2}A$$
        （亦可因块长 $K = 3$ 且 $b_n \to 0$ 直接调用第 8 题结论）。三类覆盖全体正整数的子列均收敛于 $\frac{3}{2}A$，故 $\sum_{n=1}^\infty b_n = \frac{3}{2}A$（数值为 $\frac{3}{2}\ln 2 \approx 1.039721$）。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 遇到交错调和级数按固定比例（$p$ 正配 $q$ 负）重排的证明题，核心武器永远是“$H_{2m} - H_m = t_{2m}$ 恒等变形 + 控制块内所有余数部分和”。</p>`
    },
    {
      id: "sas-ch4-q13",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted exercise (Sec. 3.1 & 3.3 Nonnegative Series Inequalities & Sign Counterexample)",
      sourceTagZh: "改编例题（3.1 与 3.3 节正项收敛级数的平方与根式推论及变号反例）",
      questionEn: String.raw`<p>Suppose $a_n \ge 0$ for all $n \in \mathbb{N}$ and $\sum_{n=1}^\infty a_n$ converges.</p>
      <ol>
        <li>Prove that $\sum_{n=1}^\infty a_n^2$ converges. Then give an explicit counterexample showing that this conclusion can <strong>fail</strong> if the nonnegativity hypothesis $a_n \ge 0$ is removed (even when $\sum_{n=1}^\infty a_n$ still converges!).</li>
        <li>Prove that $\sum_{n=1}^\infty \frac{\sqrt{a_n}}{n}$ converges.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $a_n \ge 0$（$\forall n \in \mathbb{N}$），且正项级数 $\sum_{n=1}^\infty a_n$ 收敛。</p>
      <ol>
        <li>证明 $\sum_{n=1}^\infty a_n^2$ 收敛；并构造显式反例说明：若去掉非负前提 $a_n \ge 0$（即便 $\sum_{n=1}^\infty a_n$ 依然收敛），$\sum_{n=1}^\infty a_n^2$ 也可能发散！</li>
        <li>证明 $\sum_{n=1}^\infty \frac{\sqrt{a_n}}{n}$ 收敛。</li>
      </ol>`,
      hintEn: String.raw`For (1), use the Null Test ($a_n \to 0$) to find $N$ such that $0 \le a_n \le 1$ for all $n \ge N$, then compare $a_n^2 \le a_n$; for the counterexample, recall Example 41's series. For (2), apply the AM–GM inequality $\sqrt{xy} \le \frac{x + y}{2}$ to $x = a_n$ and $y = \frac{1}{n^2}$.`,
      hintZh: String.raw`第 (1) 题先由项趋零判别法得 $n \ge N$ 时 $0 \le a_n \le 1$，从而 $a_n^2 \le a_n$；反例可回想例 41 的条件收敛级数。第 (2) 题对 $x = a_n$ 与 $y = \frac{1}{n^2}$ 使用均值不等式 $\sqrt{xy} \le \frac{x + y}{2}$。`,
      answerShortEn: String.raw`(1) $a_n \to 0 \implies 0 \le a_n^2 \le a_n$ for $n \ge N$, so Thm. 23 &amp; 25 apply; counterexample without $a_n \ge 0$: $a_n = (-1)^{n-1}/\sqrt{n}$; (2) $0 \le \frac{\sqrt{a_n}}{n} \le \frac{1}{2}(a_n + 1/n^2)$, converges by Thm. 23 &amp; Ex. 38.`,
      answerShortZh: String.raw`(1) $a_n \to 0 \implies n \ge N$ 时 $0 \le a_n^2 \le a_n$，由定理 23、25 收敛；去掉非负性的反例为 $a_n = (-1)^{n-1}/\sqrt{n}$；(2) $0 \le \frac{\sqrt{a_n}}{n} \le \frac{1}{2}(a_n + 1/n^2)$，由定理 23 与例 38 收敛。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine the Null Test with Tail Invariance (Theorem 25) to compare $a_n^2 \le a_n$ on a tail, and use AM–GM to decouple $\frac{\sqrt{a_n}}{n}$ into a linear combination of $\sum a_n$ and $\sum \frac{1}{n^2}$.</p>
      <ol>
        <li><strong>Part 1 — Proof of $\sum a_n^2$ convergent &amp; sign counterexample:</strong>
          <ul>
            <li><em>Proof when $a_n \ge 0$:</em> Since $\sum_{n=1}^\infty a_n$ converges, the Null Test (Sec. 3.1.1) gives $\lim_{n\to\infty} a_n = 0$. Taking $\varepsilon = 1$ in Definition 13 yields $N \in \mathbb{N}$ such that $0 \le a_n < 1$ for all $n \ge N$. Multiplying by $a_n \ge 0$ gives
            $$0 \le a_n^2 \le a_n \qquad (\forall n \ge N).$$
            By Tail Invariance (Theorem 25), $\sum_{n=N}^\infty a_n$ converges; by the Comparison Test (Theorem 23(a)), $\sum_{n=N}^\infty a_n^2$ converges; applying Theorem 25 again proves $\sum_{n=1}^\infty a_n^2$ converges.</li>
            <li><em>Counterexample when $a_n \ge 0$ is omitted:</em> Take $a_n = \frac{(-1)^{n-1}}{\sqrt{n}}$ (Example 41 / 2024–25 Q2f). The alternating series $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{\sqrt{n}}$ converges conditionally (proof identical to Example 37, since $1/\sqrt{n}$ decreases strictly to $0$), yet
            $$\sum_{n=1}^{\infty} a_n^2 = \sum_{n=1}^{\infty} \frac{1}{n} = \infty$$
            diverges (Example 36)! <em>(Notice that if $\sum a_n$ converges <strong>absolutely</strong>, then applying the nonnegative proof to $|a_n|$ still gives convergence of $\sum a_n^2$.)</em></li>
          </ul>
        </li>
        <li><strong>Part 2 — Proof of $\sum \frac{\sqrt{a_n}}{n}$ convergent via AM–GM:</strong> Since $a_n \ge 0$ and $\frac{1}{n^2} > 0$, expanding $\left(\sqrt{a_n} - \frac{1}{n}\right)^2 \ge 0$ gives the AM–GM inequality
        $$0 \le \frac{\sqrt{a_n}}{n} \le \frac{1}{2}\left(a_n + \frac{1}{n^2}\right) \qquad (\forall n \in \mathbb{N}).$$
        By hypothesis $\sum_{n=1}^\infty a_n$ converges, and $\sum_{n=1}^\infty \frac{1}{n^2}$ converges (Example 38, $p = 2 > 1$). By linearity (Sec. 3.1.1), $\sum_{n=1}^\infty \frac{1}{2}\left(a_n + \frac{1}{n^2}\right)$ converges. Therefore, by the Comparison Test (Theorem 23(a)), $\sum_{n=1}^\infty \frac{\sqrt{a_n}}{n}$ converges. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Three recurring analysis reflexes in one problem: (i) convergent $\implies$ eventually $|a_n| < 1$ via Null Test + Tail Invariance; (ii) conditional series $\sum (-1)^{n-1}/\sqrt{n}$ breaks square convergence; (iii) AM–GM $uv \le \frac{1}{2}(u^2 + v^2)$ splits mixed products into known convergent sums.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (1) 问借项趋零判别法在尾部得到 $0 \le a_n < 1$ 从而 $a_n^2 \le a_n$；第 (2) 问用完全平方不等式（AM–GM）将混合项 $\frac{\sqrt{a_n}}{n}$ 拆解为已知收敛的 $a_n$ 与 $\frac{1}{n^2}$ 之和。</p>
      <ol>
        <li><strong>第 1 问 —— 证明 $\sum a_n^2$ 收敛及变号反例：</strong>
          <ul>
            <li><em>非负情形证明：</em> 因 $\sum_{n=1}^\infty a_n$ 收敛，由项趋零判别法（第 3.1.1 节）知 $a_n \to 0$。取 $\varepsilon = 1$，存在 $N \in \mathbb{N}$ 使对一切 $n \ge N$ 有 $0 \le a_n < 1$。两边同乘 $a_n \ge 0$ 得
            $$0 \le a_n^2 \le a_n \qquad (\forall n \ge N).$$
            由尾部不变性（定理 25）知 $\sum_{n=N}^\infty a_n$ 收敛；由比较判别法（定理 23(a)）知 $\sum_{n=N}^\infty a_n^2$ 收敛；再由定理 25 得 $\sum_{n=1}^\infty a_n^2$ 收敛。</li>
            <li><em>去掉非负前提的反例：</em> 取 $a_n = \frac{(-1)^{n-1}}{\sqrt{n}}$（例 41 / 2024–25 Q2f）。该级数条件收敛（同例 37 奇偶子列法可证），但平方后的级数为调和级数 $\sum_{n=1}^\infty a_n^2 = \sum_{n=1}^\infty \frac{1}{n} = \infty$（例 36），发散！<em>（注：若改为 $\sum a_n$ <strong>绝对收敛</strong>，对 $|a_n|$ 重复上述证明仍可推出 $\sum a_n^2$ 收敛。）</em></li>
          </ul>
        </li>
        <li><strong>第 2 问 —— 用均值不等式证明 $\sum \frac{\sqrt{a_n}}{n}$ 收敛：</strong> 由完全平方非负 $\left(\sqrt{a_n} - \frac{1}{n}\right)^2 \ge 0$，展开移项得对一切 $n \in \mathbb{N}$：
        $$0 \le \frac{\sqrt{a_n}}{n} \le \frac{1}{2}\left(a_n + \frac{1}{n^2}\right).$$
        由已知 $\sum a_n$ 收敛且 $\sum \frac{1}{n^2}$ 收敛（例 38，$p = 2 > 1$），线性法则给出右端级数收敛。再由比较判别法（定理 23(a)）即证 $\sum_{n=1}^\infty \frac{\sqrt{a_n}}{n}$ 收敛。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 牢记三大分析工具联动：① 收敛 $\implies$ 尾部 $|a_n| < 1$；② 遇到“收敛级数平方是否收敛”第一时间用 $\sum (-1)^{n-1}/\sqrt{n}$ 检验变号陷阱；③ 遇到根式乘积优先用 $uv \le \frac{1}{2}(u^2 + v^2)$ 脱钩。</p>`
    },
    {
      id: "sas-ch4-q14",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted exercise (Sec. 3.5 Abel Summation by Parts — Dirichlet's Test & 2025–26 Q2b/g Synthesis)",
      sourceTagZh: "改编例题（3.5 节阿贝尔分部求和进阶 —— 狄利克雷判别法与 2025–26 Q2b/g 综合）",
      questionEn: String.raw`<p>Use <strong>Abel Summation by Parts</strong> (Section 3.5) together with Theorems 23 and 27 to prove <strong>Dirichlet's Convergence Test</strong>, and apply it to a damped version of 2025–26 Q2(b):</p>
      <ol>
        <li>Let $\{u_n\}$ and $\{v_n\}$ be real sequences such that: (i) the partial sums $U_n := \sum_{k=1}^n u_k$ are <strong>bounded</strong> (there exists $M > 0$ with $|U_n| \le M$ for all $n \in \mathbb{N}$), and (ii) $\{v_n\}$ is <strong>non-increasing</strong> ($v_1 \ge v_2 \ge \cdots$) with $\lim_{n\to\infty} v_n = 0$. Prove that $\sum_{n=1}^\infty u_n v_n$ converges.</li>
        <li>Recall from 2025–26 Q2(b) that $\sum_{n=1}^\infty \sin\!\left(\frac{n\pi}{2}\right)$ diverges. Apply Part 1 to prove that the damped series
        $$\sum_{n=1}^{\infty} \frac{\sin(n\pi/2)}{n}$$
        <strong>converges</strong> (and check whether it converges absolutely or conditionally).</li>
      </ol>`,
      questionZh: String.raw`<p>结合第 3.5 节<strong>阿贝尔分部求和法</strong>与定理 23、定理 27，证明级数收敛的<strong>狄利克雷判别法（Dirichlet's Test）</strong>，并将其应用于 2025–26 Q2(b) 的阻尼变式：</p>
      <ol>
        <li>设实数列 $\{u_n\}$ 与 $\{v_n\}$ 满足：(i) 部分和 $U_n := \sum_{k=1}^n u_k$ <strong>一致有界</strong>（存在 $M > 0$ 使 $\forall n \in \mathbb{N},\ |U_n| \le M$）；(ii) $\{v_n\}$ <strong>单调非增</strong>（$v_1 \ge v_2 \ge \cdots$）且 $\lim_{n\to\infty} v_n = 0$。证明级数 $\sum_{n=1}^\infty u_n v_n$ 收敛。</li>
        <li>对比 2025–26 Q2(b) 中发散的 $\sum_{n=1}^\infty \sin\!\left(\frac{n\pi}{2}\right)$，用第 1 问证明加权阻尼级数
        $$\sum_{n=1}^{\infty} \frac{\sin(n\pi/2)}{n}$$
        <strong>收敛</strong>，并判定其为绝对收敛还是条件收敛。</li>
      </ol>`,
      hintEn: String.raw`For (1), write $\sum_{n=1}^N u_n v_n = U_N v_{N+1} + \sum_{n=1}^N U_n (v_n - v_{n+1})$. Show $U_N v_{N+1} \to 0$ (bounded times null), and prove $\sum U_n(v_n - v_{n+1})$ converges <em>absolutely</em> via $|U_n(v_n - v_{n+1})| \le M(v_n - v_{n+1})$, which telescopes! For (2), list the partial sums $U_n$ of $\sin(n\pi/2)$ and check $\sum |a_n|$ against $\sum \frac{1}{2k-1}$.`,
      hintZh: String.raw`第 (1) 题写出分部求和式 $\sum_{n=1}^N u_n v_n = U_N v_{N+1} + \sum_{n=1}^N U_n(v_n - v_{n+1})$：边界项为有界列乘无穷小趋于 $0$，求和项用 $|U_n(v_n - v_{n+1})| \le M(v_n - v_{n+1})$ 裂项证绝对收敛！第 (2) 题列出 $\sin(n\pi/2)$ 的部分和周期即可见 $|U_n| \le 1$，再查绝对值级数。`,
      answerShortEn: String.raw`(1) Abel summation gives $U_N v_{N+1} \to 0$ and $\sum |U_n(v_n - v_{n+1})| \le M v_1 < \infty$ (Thm. 23 &amp; 27); (2) Conditionally convergent ($U_n \in \{0, 1\} \implies |U_n| \le 1$, while $\sum |\sin(n\pi/2)|/n = \sum \frac{1}{2k-1} = \infty$).`,
      answerShortZh: String.raw`(1) 分部求和得 $U_N v_{N+1} \to 0$ 且 $\sum |U_n(v_n - v_{n+1})| \le M v_1 < \infty$（定理 23、27）；(2) 条件收敛（$U_n \in \{0, 1\}$ 有界，而绝对值级数 $\sum \frac{1}{2k-1}$ 发散）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Abel Summation by Parts converts a conditionally oscillatory product $\sum u_n v_n$ into a vanishing boundary term $U_N v_{N+1}$ plus an <strong>absolutely convergent</strong> telescoping-bounded series $\sum U_n(v_n - v_{n+1})$!</p>
      <ol>
        <li><strong>Part 1 — Proof of Dirichlet's Test:</strong> By Abel Summation by Parts (Section 3.5), for every $N \in \mathbb{N}$,
        $$\sum_{n=1}^{N} u_n v_n = U_N v_{N+1} + \sum_{n=1}^{N} U_n (v_n - v_{n+1}).$$
          <ul>
            <li><em>Boundary term $U_N v_{N+1} \to 0$:</em> Since $|U_N| \le M$, we have $0 \le |U_N v_{N+1}| \le M |v_{N+1}| \to 0$ as $N \to \infty$ (because $v_n \to 0$). By the Squeeze Theorem (Theorem 13), $\lim_{N\to\infty} U_N v_{N+1} = 0$.</li>
            <li><em>Absolute convergence of $\sum_{n=1}^\infty U_n (v_n - v_{n+1})$:</em> Because $\{v_n\}$ is non-increasing, $v_n - v_{n+1} \ge 0$ for every $n \in \mathbb{N}$. Hence
            $$0 \le |U_n (v_n - v_{n+1})| \le M (v_n - v_{n+1}) \qquad (\forall n \in \mathbb{N}).$$
            The telescoping series $\sum_{n=1}^\infty M(v_n - v_{n+1})$ has partial sum $M(v_1 - v_{N+1}) \to M(v_1 - 0) = M v_1 \in \mathbb{R}$, so it converges! By the Comparison Test (Theorem 23(a)), $\sum_{n=1}^\infty |U_n (v_n - v_{n+1})|$ converges; by Theorem 27, $\sum_{n=1}^\infty U_n (v_n - v_{n+1})$ converges to some $L \in \mathbb{R}$.</li>
            <li><em>Conclusion:</em> Passing $N \to \infty$ in the summation-by-parts identity gives $\lim_{N\to\infty} \sum_{n=1}^N u_n v_n = 0 + L = L \in \mathbb{R}$, so $\sum_{n=1}^\infty u_n v_n$ converges (Definition 20).</li>
          </ul>
        </li>
        <li><strong>Part 2 — Application to $\sum_{n=1}^\infty \frac{\sin(n\pi/2)}{n}$:</strong>
          <ul>
            <li><em>Convergence via Part 1:</em> Set $u_n = \sin\!\left(\frac{n\pi}{2}\right)$ and $v_n = \frac{1}{n}$. The sequence $\{u_n\}$ repeats with period $4$: $1, 0, -1, 0, 1, 0, -1, 0, \dots$, so its partial sums $\{U_n\}$ repeat $1, 1, 0, 0, 1, 1, 0, 0, \dots \in \{0, 1\}$. Thus $|U_n| \le 1 =: M$ for all $n \in \mathbb{N}$. Moreover, $v_n = \frac{1}{n}$ is strictly decreasing (hence non-increasing) with $\lim_{n\to\infty} \frac{1}{n} = 0$. By Part 1, $\sum_{n=1}^\infty \frac{\sin(n\pi/2)}{n}$ <strong>converges</strong> (in fact it equals $1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots = \frac{\pi}{4}$).</li>
            <li><em>Conditional vs. absolute convergence:</em> Take absolute values: $|\sin(n\pi/2)|$ equals $1$ for odd $n = 2k - 1$ and $0$ for even $n = 2k$. Thus
            $$\sum_{n=1}^{2m} \frac{|\sin(n\pi/2)|}{n} = \sum_{k=1}^{m} \frac{1}{2k - 1} > \frac{1}{2}\sum_{k=1}^{m} \frac{1}{k} \longrightarrow \infty \qquad (m \to \infty)$$
            by Example 36 (harmonic series). Hence $\sum_{n=1}^\infty \left|\frac{\sin(n\pi/2)}{n}\right|$ diverges, proving that $\sum_{n=1}^\infty \frac{\sin(n\pi/2)}{n}$ is <strong>conditionally convergent</strong> (Definition 22). $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Notice how Dirichlet's Test unifies alternating series ($u_n = (-1)^{n-1}$ has $U_n \in \{0, 1\}$!) and trigonometric series under a single 5-line Abel summation-by-parts proof—mastering this technique equips you for both 2025–26 Q2(g) and unseen proof problems.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 阿贝尔分部求和将振荡乘积级数 $\sum u_n v_n$ 转化为“趋零边界项 $U_N v_{N+1}$”加上一个被裂项正项级数控制的<strong>绝对收敛级数</strong> $\sum U_n(v_n - v_{n+1})$。</p>
      <ol>
        <li><strong>第 1 问 —— 证明狄利克雷判别法：</strong> 对任意 $N \in \mathbb{N}$，应用阿贝尔分部求和恒等式（第 3.5 节）：
        $$\sum_{n=1}^{N} u_n v_n = U_N v_{N+1} + \sum_{n=1}^{N} U_n (v_n - v_{n+1}).$$
          <ul>
            <li><em>边界项 $U_N v_{N+1} \to 0$：</em> 由 $|U_N| \le M$ 得 $0 \le |U_N v_{N+1}| \le M |v_{N+1}| \to 0$（因 $v_n \to 0$），由夹逼定理（定理 13）知 $\lim_{N\to\infty} U_N v_{N+1} = 0$。</li>
            <li><em>证明 $\sum_{n=1}^\infty U_n(v_n - v_{n+1})$ 绝对收敛：</em> 因 $\{v_n\}$ 非增，对一切 $n \in \mathbb{N}$ 有 $v_n - v_{n+1} \ge 0$，于是
            $$0 \le |U_n (v_n - v_{n+1})| \le M (v_n - v_{n+1}) \qquad (\forall n \in \mathbb{N}).$$
            右端裂项级数 $\sum_{n=1}^\infty M(v_n - v_{n+1})$ 的前 $N$ 项部分和为 $M(v_1 - v_{N+1}) \to M v_1 \in \mathbb{R}$，故收敛。由比较判别法（定理 23(a)）知 $\sum |U_n(v_n - v_{n+1})|$ 收敛；再由定理 27 知 $\sum U_n(v_n - v_{n+1})$ 收敛于某有限实数 $L$。</li>
            <li><em>汇总结论：</em> 令 $N \to \infty$，得 $\lim_{N\to\infty} \sum_{n=1}^N u_n v_n = 0 + L = L \in \mathbb{R}$，依定义 20 即证 $\sum_{n=1}^\infty u_n v_n$ 收敛。</li>
          </ul>
        </li>
        <li><strong>第 2 问 —— 应用于 $\sum_{n=1}^\infty \frac{\sin(n\pi/2)}{n}$：</strong>
          <ul>
            <li><em>用第 1 问证收敛：</em> 令 $u_n = \sin\!\left(\frac{n\pi}{2}\right)$，$v_n = \frac{1}{n}$。数列 $\{u_n\}$ 以 $4$ 为周期循环取值 $1, 0, -1, 0, \dots$，其部分和 $\{U_n\}$ 循环取值 $1, 1, 0, 0, \dots \in \{0, 1\}$，故对一切 $n$ 有 $|U_n| \le 1 =: M$。又 $v_n = \frac{1}{n}$ 严格递减且趋于 $0$，由第 1 问立知 $\sum_{n=1}^\infty \frac{\sin(n\pi/2)}{n}$ <strong>收敛</strong>（展开即莱布尼茨级数 $1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots = \frac{\pi}{4}$）。</li>
            <li><em>判定条件收敛：</em> 取绝对值后，偶数项为 $0$，奇数项 $n = 2k - 1$ 对应 $\frac{1}{2k - 1}$，故
            $$\sum_{n=1}^{2m} \frac{|\sin(n\pi/2)|}{n} = \sum_{k=1}^{m} \frac{1}{2k - 1} > \frac{1}{2}\sum_{k=1}^{m} \frac{1}{k} \longrightarrow \infty \qquad (m \to \infty)$$
            （例 36）。故绝对值级数发散，原级数为<strong>条件收敛</strong>（定义 22）。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 狄利克雷判别法把第 5 章莱布尼茨交错判别法（取 $u_n = (-1)^{n-1}$，$U_n \in \{0, 1\}$）与三角阻尼级数统一在同一套阿贝尔分部求和框架下，是实分析极具威力的通用证明引擎。</p>`
    }
  ]
};

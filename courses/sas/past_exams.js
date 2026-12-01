/* Course: sas | past_exams.js — registered via CourseHub.data("sas").pastExams */
CourseHub.data("sas").pastExams = {
  overview: {
    en: String.raw`<p><strong>J1SAS Complete Past Examination &amp; Official Examiner Feedback Archive (2023–2026 · 90 Minutes · No Calculator · No Formula Sheet).</strong> This archive reproduces all 3 official Mathematics Programmes final examinations (50 marks per year = 150 marks total) verbatim by sub-part, complete with exact mark allocations, verified bilingual exam-grade solutions citing J1SAS lecture note theorems, and verbatim <strong>Official Examiner Generic Feedback</strong> mapped to each sub-part.</p><p><strong>Exam Structure &amp; Chapter Alignment:</strong> Each paper consists of 2 compulsory equal-weight questions (25 + 25 = 50 marks). In 2023–24, sequences (36 marks) and series (14 marks) appeared across Sections A and B; from 2024–25 onward, Question 1 exclusively tests Sequences (25 marks, Ch 1–3) and Question 2 exclusively tests Series &amp; Power Series (25 marks, Ch 4–6). Every sub-part below is tagged with its corresponding CourseHub chapter.</p>`,
    zh: String.raw`<p><strong>J1SAS 历年期末真题原卷与官方考官评卷反馈全集（2023–2026 · 90 分钟 · 禁用计算器 · 无公式表）。</strong>本档案完整收录全部 3 届数学专业期末真题原卷（每卷 50 分，共 150 分），按小题逐一原貌转录题干与精确分值，配备经 Python 复算核验的中英双语满分推导（严格对照 J1SAS 讲义定理编号），并逐题嵌入<strong>官方考官评卷反馈（Official Examiner Feedback）</strong>。</p><p><strong>试卷结构与章节对应：</strong>每份试卷均含两道必答等权大题（25 + 25 = 50 分）。2023–24 学年数列（36 分）与级数（14 分）交叉分布于 Section A/B；2024–25 学年起结构定型为 Question 1 专考数列（25 分，对应 Ch 1–3）、Question 2 专考级数与幂级数（25 分，对应 Ch 4–6）。每道小题均已标注对应章节，便于按章攻克高频失分点。</p>`
  },

  papers: [
    /* =========================================================================
     * PAPER 1: 2025-26 (13 sub-parts: Q1(a)-(f) [25], Q2(a)-(g) [25] = 50 marks)
     * ========================================================================= */
    {
      year: "2025-26",
      titleShort: "Exam + Feedback",
      titleEn: "2025–2026 J1SAS Final Examination & Official Examiner Feedback (J1SAS_Math v4.pdf · 90 Min · No Calculator · 50 Marks)",
      titleZh: "2025–2026 学年 J1SAS 期末真题原卷与官方评卷反馈 (J1SAS_Math v4.pdf · 90 分钟 · 禁用计算器 · 满分 50 分)",
      summaryEn: "2 compulsory questions (25 + 25 = 50 marks): Q1 Sequences — convergence definition [3], rational limit [3], e-type limit [4], limsup/liminf of n*pi*cos(n*pi) [3], Stolz limit (1/sqrt(n))*sum(1/sqrt(k)) [5], 3-step MCT inequality recursion (1-a_n)a_{n+1}>1/4 [7]; Q2 Series — geometric sum e^{-n} [2], null test sin(n*pi/2) [3], Cauchy condensation/integral test 1/(n ln n) [3], conditional convergence (-1)^n/ln(n+1) [4], root test 6^n/n^n [4], power series x^n/sqrt(n) [4], summation-by-parts proof [5]. Includes verbatim 2025–26 Examiner Feedback.",
      summaryZh: "两道必答大题（25 + 25 = 50 分）：Q1 数列——收敛定义 [3]、有理式极限 [3]、自然常数 e 型极限 [4]、n*pi*cos(n*pi) 的上下极限 [3]、Stolz 定理求 (1/sqrt(n))*sum(1/sqrt(k)) [5]、单调收敛三步不等式证明 (1-a_n)a_{n+1}>1/4 [7]；Q2 级数——几何级数 e^{-n} 求和 [2]、项趋零判别 sin(n*pi/2) [3]、柯西凝聚/积分判别 1/(n ln n) [3]、条件收敛 (-1)^n/ln(n+1) [4]、根值判别 6^n/n^n [4]、幂级数 x^n/sqrt(n) 收敛区间 [4]、分部求和收尾证明 [5]。含 2025–26 官方考官逐题评卷反馈。",
      questions: [
        {
          qNum: "Q1(a)",
          topicEn: "[Ch 2 · Convergence Definition] Definition of a Convergent Real Sequence",
          topicZh: "[Ch 2 · 收敛定义] 实数列收敛的 ε-N 定义",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>1. (a)</strong> State the definition of a sequence of real numbers $\{a_n\}$ converging to a real number $a$. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 陈述实数列 $\{a_n\}$ 收敛于实数 $a$ 的定义。<code>[3]</code></p>`,
          solutionEn: String.raw`<p>By <strong>Definition 13</strong> (Lecture Notes, p. 15), a sequence of real numbers $\{a_n\}$ converges to a real number $a$ (written $\lim_{n\to\infty} a_n = a$ or $a_n \to a$ as $n \to \infty$) if:</p>
<p>For every $\varepsilon > 0$, there exists a positive integer $N \in \mathbb{N}$ such that</p>
$$|a_n - a| < \varepsilon \quad \text{for all } n \ge N.$$
<p>In quantifier notation: $\forall \varepsilon > 0,\; \exists N \in \mathbb{N}$ such that $\forall n \ge N,\; |a_n - a| < \varepsilon$. Note that $N$ is allowed to depend on $\varepsilon$, and the quantifier order $\forall \varepsilon > 0\; \exists N \in \mathbb{N}$ must not be reversed.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q1(a))</div>
  <p><em>"Students answered this part reasonably well albeit there were, as usual, many incorrect responses. It is worth providing a reminder that core definitions from any course are expected to be known by students sitting the exam."</em></p>
</div>`,
          solutionZh: String.raw`<p>由讲义<strong>定义 13</strong>（Lecture Notes 第 15 页），实数列 $\{a_n\}$ 收敛于实数 $a$（记作 $\lim_{n\to\infty} a_n = a$ 或当 $n\to\infty$ 时 $a_n \to a$），是指：</p>
<p>对任意给定的 $\varepsilon > 0$，存在正整数 $N \in \mathbb{N}$，使得对所有 $n \ge N$，都有</p>
$$|a_n - a| < \varepsilon.$$
<p>写作量词形式即：$\forall \varepsilon > 0,\; \exists N \in \mathbb{N}$，使得 $\forall n \ge N,\; |a_n - a| < \varepsilon$。务必保持量词顺序“先任给 $\varepsilon > 0$，再找依赖于 $\varepsilon$ 的 $N$”，切勿颠倒为“存在某个 $N$ 对一切 $\varepsilon$ 成立”。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q1(a))</div>
  <p><em>“考生在本小题整体表现尚可，但与往年一样仍有不少错误作答。值得再次提醒：参加考试的学生应当熟记课程的核心定义。”</em></p>
</div>`
        },
        {
          qNum: "Q1(b)",
          topicEn: "[Ch 2 · Algebra of Limits] Limit of a Rational Sequence",
          topicZh: "[Ch 2 · 极限运算法则] 有理分式数列极限",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>1. (b)</strong> Find the limit of $\{a_n\}$, where</p>
$$a_n = \frac{n + 3}{n^2 + 5n + 6}$$
<p>for all $n \in \{1, 2, 3, \dots\}$. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>1. (b)</strong> 求数列 $\{a_n\}$ 的极限，其中对一切 $n \in \{1, 2, 3, \dots\}$，</p>
$$a_n = \frac{n + 3}{n^2 + 5n + 6}.$$
<p><code>[3]</code></p>`,
          solutionEn: String.raw`<p>We determine $\lim_{n\to\infty} a_n$ using the Algebra of Limits (<strong>Theorem 12</strong>, p. 18).</p>
<ol>
  <li><strong>Method 1 (Divide by highest power $n^2$):</strong> For every $n \ge 1$, divide numerator and denominator by $n^2$:
    $$a_n = \frac{\frac{1}{n} + \frac{3}{n^2}}{1 + \frac{5}{n} + \frac{6}{n^2}}.$$
    Since $\lim_{n\to\infty} \frac{1}{n} = 0$ (Example 16) and $\lim_{n\to\infty} \frac{1}{n^2} = 0$, the numerator converges to $0 + 3 \cdot 0 = 0$ and the denominator converges to $1 + 5 \cdot 0 + 6 \cdot 0 = 1 \neq 0$. By Theorem 12(a)–(c),
    $$\lim_{n\to\infty} a_n = \frac{0}{1} = 0.$$
  </li>
  <li><strong>Method 2 (Factorisation shortcut):</strong> Since $n^2 + 5n + 6 = (n + 2)(n + 3)$ and $n + 3 \neq 0$ for all $n \ge 1$, we simplify directly to $a_n = \frac{1}{n+2}$. Because $0 < \frac{1}{n+2} < \frac{1}{n}$ and $\frac{1}{n} \to 0$, the Sandwich Theorem (Theorem 13) yields $\lim_{n\to\infty} a_n = 0$.</li>
</ol>
<p><strong>Answer:</strong> $\lim_{n\to\infty} a_n = 0$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q1(b))</div>
  <p><em>"Students generally answered this part correctly."</em></p>
</div>`,
          solutionZh: String.raw`<p>利用极限四则运算法则（<strong>定理 12</strong>，讲义第 18 页）计算 $\lim_{n\to\infty} a_n$。</p>
<ol>
  <li><strong>方法一（分子分母同除以最高次幂 $n^2$）：</strong>对所有 $n \ge 1$，将分子分母同除以 $n^2$，得
    $$a_n = \frac{\frac{1}{n} + \frac{3}{n^2}}{1 + \frac{5}{n} + \frac{6}{n^2}}.$$
    由 $\lim_{n\to\infty} \frac{1}{n} = 0$（例 16）及 $\lim_{n\to\infty} \frac{1}{n^2} = 0$，分子趋于 $0 + 3 \times 0 = 0$，分母趋于 $1 + 5 \times 0 + 6 \times 0 = 1 \neq 0$。由定理 12（加、乘、商法则）立得
    $$\lim_{n\to\infty} a_n = \frac{0}{1} = 0.$$
  </li>
  <li><strong>方法二（因式分解化简）：</strong>注意到 $n^2 + 5n + 6 = (n + 2)(n + 3)$ 且对 $n \ge 1$ 有 $n + 3 \neq 0$，约分后即 $a_n = \frac{1}{n+2}$。由 $0 < \frac{1}{n+2} < \frac{1}{n} \to 0$ 及夹逼定理（定理 13），同样得到 $\lim_{n\to\infty} a_n = 0$。</li>
</ol>
<p><strong>结论：</strong>$\lim_{n\to\infty} a_n = 0$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q1(b))</div>
  <p><em>“考生普遍正确解答了本小题。”</em></p>
</div>`
        },
        {
          qNum: "Q1(c)",
          topicEn: "[Ch 3 · Natural Exponent e] Limit via (1 + 1/n)^n -> e",
          topicZh: "[Ch 3 · 自然常数 e] 利用 (1 + 1/n)^n -> e 求幂指极限",
          marks: "4 marks",
          questionEn: String.raw`<p><strong>1. (c)</strong> Find the limit of $\{a_n\}$, where</p>
$$a_n = \left(\frac{n - 2}{n - 1}\right)^{2n + 1}$$
<p>for all $n \in \{3, 4, 5, \dots\}$. <code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>1. (c)</strong> 求数列 $\{a_n\}$ 的极限，其中对一切 $n \in \{3, 4, 5, \dots\}$，</p>
$$a_n = \left(\frac{n - 2}{n - 1}\right)^{2n + 1}.$$
<p><code>[4]</code></p>`,
          solutionEn: String.raw`<p>We reduce $a_n$ directly to the standard limit $\lim_{m\to\infty} \left(1 + \frac{1}{m}\right)^m = e$ (<strong>Definition 18 / Theorem 15</strong>, p. 22) without needing continuity of $\ln$ or $e^x$.</p>
<ol>
  <li><strong>Index substitution:</strong> Set $m = n - 2$. As $n$ runs over $\{3, 4, 5, \dots\}$, $m$ runs over $\mathbb{N} = \{1, 2, 3, \dots\}$, with $n = m + 2$ and $2n + 1 = 2m + 5$.</li>
  <li><strong>Rewrite in reciprocal standard form:</strong> Observe that
    $$\frac{n - 2}{n - 1} = \frac{m}{m + 1} = \frac{1}{\frac{m + 1}{m}} = \frac{1}{1 + \frac{1}{m}}.$$
    Therefore,
    $$a_n = \left(\frac{m}{m + 1}\right)^{2m + 5} = \frac{1}{\left(1 + \frac{1}{m}\right)^{2m + 5}} = \frac{1}{\left[\left(1 + \frac{1}{m}\right)^m\right]^2 \cdot \left(1 + \frac{1}{m}\right)^5}.$$
  </li>
  <li><strong>Apply Algebra of Limits (Theorem 12):</strong> As $m \to \infty$, we have $\left(1 + \frac{1}{m}\right)^m \to e$ (Definition 18) and $\left(1 + \frac{1}{m}\right)^5 \to 1^5 = 1$. Since $e^2 \cdot 1 = e^2 \neq 0$,
    $$\lim_{n\to\infty} a_n = \frac{1}{e^2 \cdot 1} = e^{-2}.$$
  </li>
</ol>
<p><strong>Answer:</strong> $\lim_{n\to\infty} a_n = e^{-2} = \frac{1}{e^2}$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q1(c))</div>
  <p><em>"Students typically answered this part correctly if they recalled the identity for e as a limit of (1+1/n)^n, and otherwise, they typically did not."</em></p>
</div>`,
          solutionZh: String.raw`<p>直接将 $a_n$ 化归为标准极限 $\lim_{m\to\infty} \left(1 + \frac{1}{m}\right)^m = e$（<strong>定义 18 / 定理 15</strong>，第 22 页），无需借用对数或指数函数的连续性。</p>
<ol>
  <li><strong>下标换元：</strong>令 $m = n - 2$。当 $n \in \{3, 4, 5, \dots\}$ 时，$m \in \mathbb{N} = \{1, 2, 3, \dots\}$，且 $n = m + 2$、$2n + 1 = 2m + 5$。</li>
  <li><strong>取倒数化为标准 $1 + \frac{1}{m}$ 形式：</strong>注意到
    $$\frac{n - 2}{n - 1} = \frac{m}{m + 1} = \frac{1}{1 + \frac{1}{m}},$$
    从而
    $$a_n = \left(\frac{m}{m + 1}\right)^{2m + 5} = \frac{1}{\left(1 + \frac{1}{m}\right)^{2m + 5}} = \frac{1}{\left[\left(1 + \frac{1}{m}\right)^m\right]^2 \cdot \left(1 + \frac{1}{m}\right)^5}.$$
  </li>
  <li><strong>应用极限运算法则（定理 12）：</strong>当 $m \to \infty$ 时，$\left(1 + \frac{1}{m}\right)^m \to e$（定义 18）且 $\left(1 + \frac{1}{m}\right)^5 \to 1^5 = 1$。因为分母极限 $e^2 \neq 0$，故
    $$\lim_{n\to\infty} a_n = \frac{1}{e^2 \cdot 1} = e^{-2}.$$
  </li>
</ol>
<p><strong>结论：</strong>$\lim_{n\to\infty} a_n = e^{-2} = \frac{1}{e^2}$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q1(c))</div>
  <p><em>“记得自然常数 $e$ 作为 $(1+1/n)^n$ 极限这一恒等式的考生通常能正确作答，反之则普遍失分。”</em></p>
</div>`
        },
        {
          qNum: "Q1(d)",
          topicEn: "[Ch 3 · Upper & Lower Limits] Computing limsup and liminf of an Oscillating Unbounded Sequence",
          topicZh: "[Ch 3 · 上极限与下极限] 无界振荡数列的上极限与下极限",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>1. (d)</strong> Find the upper limit and lower limit of $\{a_n\}$, where</p>
$$a_n = n\pi \cos(n\pi)$$
<p>for all $n \in \{1, 2, 3, \dots\}$. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>1. (d)</strong> 求数列 $\{a_n\}$ 的上极限与下极限，其中对一切 $n \in \{1, 2, 3, \dots\}$，</p>
$$a_n = n\pi \cos(n\pi).$$
<p><code>[3]</code></p>`,
          solutionEn: String.raw`<p>Since $\cos(n\pi) = (-1)^n$ for every integer $n \ge 1$, the sequence simplifies to</p>
$$a_n = (-1)^n n\pi.$$
<ol>
  <li><strong>Upper limit ($\limsup_{n\to\infty} a_n$):</strong> Consider the even subsequence $a_{2k} = 2k\pi$ ($k \in \mathbb{N}$). As $k \to \infty$, $a_{2k} \to +\infty$, so $\{a_n\}$ is unbounded above (and has a subsequence diverging to $+\infty$). By Section 2.12 / <strong>Theorem 21</strong> (Notes, p. 26), the largest subsequential limit in $[-\infty, \infty]$ is
    $$\limsup_{n\to\infty} a_n = +\infty.$$
  </li>
  <li><strong>Lower limit ($\liminf_{n\to\infty} a_n$):</strong> Consider the odd subsequence $a_{2k-1} = -(2k-1)\pi$ ($k \in \mathbb{N}$). As $k \to \infty$, $a_{2k-1} \to -\infty$, so $\{a_n\}$ is unbounded below (and has a subsequence diverging to $-\infty$). By Section 2.12 / <strong>Theorem 21</strong> (p. 26), the smallest subsequential limit in $[-\infty, \infty]$ is
    $$\liminf_{n\to\infty} a_n = -\infty.$$
  </li>
</ol>
<p><strong>Answer:</strong> $\limsup_{n\to\infty} a_n = +\infty$ and $\liminf_{n\to\infty} a_n = -\infty$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q1(d))</div>
  <p><em>"Students typically answered this part correctly. Responses that referred to limsup and liminf rarely received less than full marks."</em></p>
</div>`,
          solutionZh: String.raw`<p>因为对任意正整数 $n$ 均有 $\cos(n\pi) = (-1)^n$，故数列化简为</p>
$$a_n = (-1)^n n\pi.$$
<ol>
  <li><strong>求上极限（$\limsup_{n\to\infty} a_n$）：</strong>考察偶数项子列 $a_{2k} = 2k\pi$（$k \in \mathbb{N}$）。当 $k \to \infty$ 时，$a_{2k} \to +\infty$，说明 $\{a_n\}$ 无上界（且存在发散到 $+\infty$ 的子列）。由讲义第 2.12 节与<strong>定理 21</strong>（第 26 页），在广义实数 $[-\infty, \infty]$ 中最大子列极限为
    $$\limsup_{n\to\infty} a_n = +\infty.$$
  </li>
  <li><strong>求下极限（$\liminf_{n\to\infty} a_n$）：</strong>考察奇数项子列 $a_{2k-1} = -(2k-1)\pi$（$k \in \mathbb{N}$）。当 $k \to \infty$ 时，$a_{2k-1} \to -\infty$，说明 $\{a_n\}$ 无下界（且存在发散到 $-\infty$ 的子列）。由讲义第 2.12 节与<strong>定理 21</strong>（第 26 页），最小子列极限为
    $$\liminf_{n\to\infty} a_n = -\infty.$$
  </li>
</ol>
<p><strong>结论：</strong>上极限 $\limsup_{n\to\infty} a_n = +\infty$，下极限 $\liminf_{n\to\infty} a_n = -\infty$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q1(d))</div>
  <p><em>“考生通常能正确回答本小题。作答中明确写出 $\limsup$ 与 $\liminf$ 的答卷几乎都获得了满分。”</em></p>
</div>`
        },
        {
          qNum: "Q1(e)",
          topicEn: "[Ch 3 · Stolz Theorem & Squeeze] Evaluating (1/sqrt(n)) * sum(1/sqrt(k))",
          topicZh: "[Ch 3 · Stolz 定理与夹逼] 求和型数列 (1/sqrt(n)) * sum(1/sqrt(k)) 的极限",
          marks: "5 marks",
          questionEn: String.raw`<p><strong>1. (e)</strong> Find the limit of $\{a_n\}$, where</p>
$$a_n = \frac{1}{\sqrt{n}} \sum_{k=1}^{n} \frac{1}{\sqrt{k}}$$
<p>for all $n \in \{1, 2, 3, \dots\}$. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>1. (e)</strong> 求数列 $\{a_n\}$ 的极限，其中对一切 $n \in \{1, 2, 3, \dots\}$，</p>
$$a_n = \frac{1}{\sqrt{n}} \sum_{k=1}^{n} \frac{1}{\sqrt{k}}.$$
<p><code>[5]</code></p>`,
          solutionEn: String.raw`<p>We present the standard <strong>Stolz Theorem</strong> proof (Method 1) and an elementary algebraic/integral squeeze alternative (Method 2).</p>
<ol>
  <li><strong>Method 1 (Stolz Theorem — Theorem 16, p. 23):</strong> Define $x_n := \sum_{k=1}^{n} \frac{1}{\sqrt{k}}$ and $y_n := \sqrt{n}$, so $a_n = \frac{x_n}{y_n}$. First verify the hypotheses of Theorem 16: $\{y_n\} = \{\sqrt{n}\}$ is strictly increasing ($\sqrt{n+1} > \sqrt{n}$ by Lemma 2) and diverges to $\infty$. Compute the difference quotient by multiplying numerator and denominator by the conjugate $\sqrt{n+1} + \sqrt{n}$:
    $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\frac{1}{\sqrt{n+1}}}{\sqrt{n+1} - \sqrt{n}} = \frac{\sqrt{n+1} + \sqrt{n}}{\sqrt{n+1}} = 1 + \sqrt{\frac{n}{n+1}}.$$
    Since $\left|\sqrt{\frac{n}{n+1}} - 1\right| = \frac{1}{\sqrt{n+1}(\sqrt{n} + \sqrt{n+1})} < \frac{1}{n} \to 0$, we have $\lim_{n\to\infty} \sqrt{\frac{n}{n+1}} = 1$, so
    $$\lim_{n\to\infty} \frac{x_{n+1} - x_n}{y_{n+1} - y_n} = 1 + 1 = 2.$$
    By the <strong>Stolz Theorem (Theorem 16)</strong>, $\lim_{n\to\infty} a_n = \lim_{n\to\infty} \frac{x_n}{y_n} = 2$.
  </li>
  <li><strong>Method 2 (Telescoping / Integral Squeeze):</strong> For every $k \ge 1$, multiplying $\sqrt{k+1} + \sqrt{k} > 2\sqrt{k}$ by $\sqrt{k+1} - \sqrt{k}$ (equivalently $\int_k^{k+1} t^{-1/2}\,dt \le k^{-1/2}$) gives the left inequality, while multiplying $2\sqrt{k} > \sqrt{k} + \sqrt{k-1}$ by $\sqrt{k} - \sqrt{k-1}$ (equivalently $k^{-1/2} \le \int_{k-1}^k t^{-1/2}\,dt$) gives the right inequality:
    $$2\bigl(\sqrt{k+1} - \sqrt{k}\bigr) < \frac{1}{\sqrt{k}} < 2\bigl(\sqrt{k} - \sqrt{k-1}\bigr).$$
    Summing from $k = 1$ to $n$ telescopes to $2\sqrt{n+1} - 2 < \sum_{k=1}^{n} \frac{1}{\sqrt{k}} < 2\sqrt{n}$. Dividing by $\sqrt{n}$ yields
    $$2\sqrt{1 + \frac{1}{n}} - \frac{2}{\sqrt{n}} < a_n < 2.$$
    As $n \to \infty$, the lower bound tends to $2 \cdot 1 - 0 = 2$, so by the Sandwich Theorem (Theorem 13), $\lim_{n\to\infty} a_n = 2$.</li>
</ol>
<p><strong>Answer:</strong> $\lim_{n\to\infty} a_n = 2$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q1(e))</div>
  <p><em>"Students who recognised that Stolz’ Theorem, or, the integral test could be used to evaluate the limit of this series typically answered this part well."</em> <br/><span>(Note: The feedback writes "series" verbatim while referring to the sequence $a_n = \frac{1}{\sqrt{n}}\sum_{k=1}^n \frac{1}{\sqrt{k}}$.)</span></p>
</div>`,
          solutionZh: String.raw`<p>下面给出讲义标准的<strong>施托尔茨定理（Stolz 定理）</strong>解法，并附上等价的积分/裂项夹逼法。</p>
<ol>
  <li><strong>方法一（Stolz 定理——定理 16，第 23 页）：</strong>令 $x_n := \sum_{k=1}^{n} \frac{1}{\sqrt{k}}$，$y_n := \sqrt{n}$，则 $a_n = \frac{x_n}{y_n}$。先验证定理前提：$\{y_n\} = \{\sqrt{n}\}$ 严格递增（引理 2）且发散到 $+\infty$。对差分商分子分母同乘共轭式 $\sqrt{n+1} + \sqrt{n}$：
    $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\frac{1}{\sqrt{n+1}}}{\sqrt{n+1} - \sqrt{n}} = \frac{\sqrt{n+1} + \sqrt{n}}{\sqrt{n+1}} = 1 + \sqrt{\frac{n}{n+1}}.$$
    由 $\left|\sqrt{\frac{n}{n+1}} - 1\right| = \frac{1}{\sqrt{n+1}(\sqrt{n}+\sqrt{n+1})} < \frac{1}{n} \to 0$ 可知 $\lim_{n\to\infty} \sqrt{\frac{n}{n+1}} = 1$，故
    $$\lim_{n\to\infty} \frac{x_{n+1} - x_n}{y_{n+1} - y_n} = 1 + 1 = 2.$$
    由 <strong>Stolz 定理（定理 16）</strong>，得 $\lim_{n\to\infty} a_n = 2$。
  </li>
  <li><strong>方法二（积分估计 / 裂项夹逼）：</strong>对任意 $k \ge 1$，将 $\sqrt{k+1}+\sqrt{k} > 2\sqrt{k}$ 两边同乘 $\sqrt{k+1}-\sqrt{k}$（等价于与 $\int_k^{k+1} t^{-1/2}\,dt$ 比较）得左端不等式，将 $2\sqrt{k} > \sqrt{k}+\sqrt{k-1}$ 两边同乘 $\sqrt{k}-\sqrt{k-1}$（等价于与 $\int_{k-1}^k t^{-1/2}\,dt$ 比较）得右端不等式：
    $$2\bigl(\sqrt{k+1} - \sqrt{k}\bigr) < \frac{1}{\sqrt{k}} < 2\bigl(\sqrt{k} - \sqrt{k-1}\bigr).$$
    从 $k = 1$ 求和至 $n$ 并裂项相消，得 $2\sqrt{n+1} - 2 < \sum_{k=1}^{n} \frac{1}{\sqrt{k}} < 2\sqrt{n}$。两边同除以 $\sqrt{n}$：
    $$2\sqrt{1 + \frac{1}{n}} - \frac{2}{\sqrt{n}} < a_n < 2.$$
    当 $n \to \infty$ 时下界趋于 $2$，由夹逼定理（定理 13）即得 $\lim_{n\to\infty} a_n = 2$。</li>
</ol>
<p><strong>结论：</strong>$\lim_{n\to\infty} a_n = 2$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q1(e))</div>
  <p><em>“能识别出可以使用 Stolz 定理或积分判别法来计算该级数极限的考生，通常在本小题表现很好。”</em>（注：原文反馈误将此数列写作“series”，此处按原文直译。）</p>
</div>`
        },
        {
          qNum: "Q1(f)",
          topicEn: "[Ch 3 · Monotone Convergence Theorem] Proving Monotonicity, Convergence & Limit from an Inequality",
          topicZh: "[Ch 3 · 单调收敛定理] 递推不等式三步证明（单调性、收敛性与极限值）",
          marks: "7 marks",
          questionEn: String.raw`<p><strong>1. (f)</strong> Let $\{a_n\}$ be a sequence such that $0 < a_n < 1$ and $(1 - a_n)a_{n+1} > 1/4$ for all $n \in \{1, 2, 3, \dots\}$. Show that $\{a_n\}$ is a non-decreasing sequence, $\{a_n\}$ converges, and find $\lim_{n\to\infty} a_n$. <code>[7]</code></p>`,
          questionZh: String.raw`<p><strong>1. (f)</strong> 设数列 $\{a_n\}$ 对一切 $n \in \{1, 2, 3, \dots\}$ 满足 $0 < a_n < 1$ 及 $(1 - a_n)a_{n+1} > 1/4$。证明 $\{a_n\}$ 是非减数列、$\{a_n\}$ 收敛，并求 $\lim_{n\to\infty} a_n$。<code>[7]</code></p>`,
          solutionEn: String.raw`<p>This problem has <strong>three mandatory steps</strong>; omitting any one loses marks.</p>
<ol>
  <li><strong>Step 1 — Show $\{a_n\}$ is non-decreasing:</strong> Since $0 < a_n < 1$, we have $1 - a_n > 0$ for all $n \ge 1$. For any real number $a_n$,
    $$\left(a_n - \frac{1}{2}\right)^2 \ge 0 \iff a_n^2 - a_n + \frac{1}{4} \ge 0 \iff a_n(1 - a_n) \le \frac{1}{4}.$$
    Combining this with the given strict inequality $(1 - a_n)a_{n+1} > \frac{1}{4}$ gives
    $$(1 - a_n)a_{n+1} > \frac{1}{4} \ge (1 - a_n)a_n \implies (1 - a_n)(a_{n+1} - a_n) > 0.$$
    Because $1 - a_n > 0$, dividing both sides by $1 - a_n$ yields $a_{n+1} > a_n$ for all $n \in \mathbb{N}$. Hence $\{a_n\}$ is strictly increasing, and in particular <strong>non-decreasing</strong> (Definition 17).
    <em>(Alternative by contradiction: if $a_{n+1} \le a_n$ for some $n$, then multiplying by $1 - a_n > 0$ gives $(1 - a_n)a_{n+1} \le (1 - a_n)a_n \le \frac{1}{4}$, contradicting $(1 - a_n)a_{n+1} > \frac{1}{4}$.)</em>
  </li>
  <li><strong>Step 2 — Show $\{a_n\}$ converges:</strong> By Step 1, $\{a_n\}$ is non-decreasing; by hypothesis, $0 < a_n < 1$ for all $n \ge 1$, so $\{a_n\}$ is bounded (above by $1$ and below by $0$). By the <strong>Monotone Convergence Theorem (Theorem 14, p. 21)</strong>, $\{a_n\}$ converges to some finite real number $A := \lim_{n\to\infty} a_n \in \mathbb{R}$.</li>
  <li><strong>Step 3 — Find $\lim_{n\to\infty} a_n$:</strong> Since $\lim_{n\to\infty} a_{n+1} = \lim_{n\to\infty} a_n = A$, taking $n \to \infty$ in $(1 - a_n)a_{n+1} > \frac{1}{4}$ using Algebra of Limits (Theorem 12) and Order Preservation (<strong>Corollary 3</strong>, p. 19; note that strict $>$ becomes non-strict $\ge$ in the limit) gives
    $$(1 - A)A \ge \frac{1}{4} \iff A^2 - A + \frac{1}{4} \le 0 \iff \left(A - \frac{1}{2}\right)^2 \le 0.$$
    Since $(A - \frac{1}{2})^2 \ge 0$ for every real $A$, we must have $(A - \frac{1}{2})^2 = 0$, and therefore $A = \frac{1}{2}$.
  </li>
</ol>
<p><strong>Answer:</strong> $\{a_n\}$ is strictly increasing (hence non-decreasing), converges, and $\lim_{n\to\infty} a_n = \frac{1}{2}$. <em>(Concrete sanity check: $a_n = \frac{1}{2} - \frac{1}{3n+1}$ satisfies all hypotheses.)</em></p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q1(f))</div>
  <p><em>"This part essentially had 3 aspects to it, specifically: the sequence being non-decreasing, the existence of the limit, and the value of the limit. Unfortunately many students only answered 1-2 of these within their responses. For non-decreasing aspect, this was established well by students by directly considering a_{n+1} - a_n and the inequality given, or, by contradiction. To establish the existence of the limit, the monotone convergence theorem was the simplest result which could be used. To find the limit the inequality could be used upon substituting the limit value A for the sequence values a_n and a_{n+1}."</em></p>
</div>`,
          solutionZh: String.raw`<p>本题包含<strong>三个独立得分要点</strong>，必须完整写出，缺一不可。</p>
<ol>
  <li><strong>第一步——证明 $\{a_n\}$ 非减：</strong>由 $0 < a_n < 1$ 知对一切 $n \ge 1$ 均有 $1 - a_n > 0$。对任意实数 $a_n$，配方得
    $$\left(a_n - \frac{1}{2}\right)^2 \ge 0 \iff a_n(1 - a_n) \le \frac{1}{4}.$$
    结合题设 $(1 - a_n)a_{n+1} > \frac{1}{4}$，立得
    $$(1 - a_n)a_{n+1} > \frac{1}{4} \ge (1 - a_n)a_n \implies (1 - a_n)(a_{n+1} - a_n) > 0.$$
    因为 $1 - a_n > 0$，两边同除以 $1 - a_n$ 得 $a_{n+1} > a_n$（$\forall n \in \mathbb{N}$）。因此 $\{a_n\}$ 严格递增，从而必然是<strong>非减数列</strong>（定义 17）。
    <em>（反证法亦可：若存在 $n$ 使 $a_{n+1} \le a_n$，因 $1 - a_n > 0$ 故 $(1 - a_n)a_{n+1} \le (1 - a_n)a_n \le \frac{1}{4}$，与题设矛盾。）</em>
  </li>
  <li><strong>第二步——证明 $\{a_n\}$ 收敛：</strong>由第一步 $\{a_n\}$ 非减，又题设 $0 < a_n < 1$ 说明 $\{a_n\}$ 有上界 $1$（且有下界 $0$）。由<strong>单调收敛定理（定理 14，第 21 页）</strong>，$\{a_n\}$ 收敛于某个有限实数 $A := \lim_{n\to\infty} a_n \in \mathbb{R}$。</li>
  <li><strong>第三步——求极限值 $\lim_{n\to\infty} a_n$：</strong>因为 $\lim_{n\to\infty} a_{n+1} = \lim_{n\to\infty} a_n = A$，对不等式 $(1 - a_n)a_{n+1} > \frac{1}{4}$ 两边取 $n \to \infty$，由极限运算法则（定理 12）与保序性（<strong>推论 3</strong>，第 19 页，注意取极限后严格大于变成大于等于），得到
    $$(1 - A)A \ge \frac{1}{4} \iff A^2 - A + \frac{1}{4} \le 0 \iff \left(A - \frac{1}{2}\right)^2 \le 0.$$
    由于实数的平方非负，必有 $(A - \frac{1}{2})^2 = 0$，解得 $A = \frac{1}{2}$。
  </li>
</ol>
<p><strong>结论：</strong>$\{a_n\}$ 严格递增（故非减）、收敛，且 $\lim_{n\to\infty} a_n = \frac{1}{2}$。<em>（具体实例验证：$a_n = \frac{1}{2} - \frac{1}{3n+1}$ 满足全部题设条件。）</em></p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q1(f))</div>
  <p><em>“本题实质包含三个部分：数列非减、极限存在、以及求出极限值。遗憾的是，许多考生只完成了其中 1–2 个部分。证明非减时，直接结合 $a_{n+1}-a_n$ 与所给不等式，或用反证法，考生都写得不错；证明极限存在最简明的方法是使用单调收敛定理；求极限值时，只需将极限 $A$ 代入不等式中的 $a_n$ 与 $a_{n+1}$ 即可。”</em></p>
</div>`
        },
        {
          qNum: "Q2(a)",
          topicEn: "[Ch 4 · Geometric Series] Exact Sum of a Geometric Series",
          topicZh: "[Ch 4 · 几何级数] 几何级数精确求和",
          marks: "2 marks",
          questionEn: String.raw`<p><strong>2. (a)</strong> Find the value of the series</p>
$$\sum_{n=0}^{\infty} e^{-n}.$$
<p><code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>2. (a)</strong> 求级数</p>
$$\sum_{n=0}^{\infty} e^{-n}$$
<p>的和（值）。<code>[2]</code></p>`,
          solutionEn: String.raw`<p>Rewrite the series as a geometric series starting at $n = 0$:</p>
$$\sum_{n=0}^{\infty} e^{-n} = \sum_{n=0}^{\infty} \left(\frac{1}{e}\right)^n.$$
<p>The first term (at $n = 0$) is $1$, and the common ratio is $r = e^{-1} = \frac{1}{e}$. Since $e \ge 2$ (Theorem 15, p. 22), we have $|r| = \frac{1}{e} < 1$. By the geometric series formula (<strong>Example 35</strong>, p. 31), $\sum_{n=0}^{\infty} r^n = \frac{1}{1 - r}$ for $|r| < 1$, giving</p>
$$\sum_{n=0}^{\infty} e^{-n} = \frac{1}{1 - e^{-1}} = \frac{e}{e - 1}.$$
<p><strong>Answer:</strong> $\frac{1}{1 - e^{-1}} = \frac{e}{e - 1}$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q2(a))</div>
  <p><em>"It is very surprising that quite a few students failed to remember the formula for geometric series; either completely had no idea or remembered it inaccurately. sum_i=0^\infty a^i=1/(1-a) if |a|<1."</em></p>
</div>`,
          solutionZh: String.raw`<p>将级数改写为从 $n = 0$ 开始的标准几何级数：</p>
$$\sum_{n=0}^{\infty} e^{-n} = \sum_{n=0}^{\infty} \left(\frac{1}{e}\right)^n.$$
<p>其首项（$n = 0$）为 $1$，公比为 $r = e^{-1} = \frac{1}{e}$。由定理 15（第 22 页）知 $e \ge 2$，故 $|r| = \frac{1}{e} < 1$。根据几何级数求和公式（<strong>例 35</strong>，第 31 页）：当 $|r| < 1$ 时 $\sum_{n=0}^{\infty} r^n = \frac{1}{1 - r}$，立得</p>
$$\sum_{n=0}^{\infty} e^{-n} = \frac{1}{1 - e^{-1}} = \frac{e}{e - 1}.$$
<p><strong>结论：</strong>$\frac{1}{1 - e^{-1}} = \frac{e}{e - 1}$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q2(a))</div>
  <p><em>“令人非常惊讶的是，相当一部分考生竟然忘记了几何级数求和公式——要么完全毫无头绪，要么记错公式（当 $|a|<1$ 时 $\sum_{i=0}^\infty a^i = \frac{1}{1-a}$）。”</em></p>
</div>`
        },
        {
          qNum: "Q2(b)",
          topicEn: "[Ch 4 · Null Test] Divergence via General Term Not Tending to Zero",
          topicZh: "[Ch 4 · 项趋零判别法] 用一般项不趋零判定级数发散",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>2. (b)</strong> Decide whether the series</p>
$$\sum_{n=1}^{\infty} \sin\left(\frac{n\pi}{2}\right)$$
<p>converges. Justify your answer. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>2. (b)</strong> 判断级数</p>
$$\sum_{n=1}^{\infty} \sin\left(\frac{n\pi}{2}\right)$$
<p>是否收敛，并给出理由。<code>[3]</code></p>`,
          solutionEn: String.raw`<p>The series <strong>diverges</strong>, established via the <strong>Null Test</strong> (Section 3.1.1, p. 29).</p>
<ol>
  <li>Let $a_n := \sin\left(\frac{n\pi}{2}\right)$ for $n \in \mathbb{N}$. Inspect two subsequences of the general term $\{a_n\}$:
    <ul>
      <li>For $n = 4k + 1$ ($k \in \mathbb{N}$): $a_{4k+1} = \sin\left(2k\pi + \frac{\pi}{2}\right) = 1$, so $\lim_{k\to\infty} a_{4k+1} = 1 \neq 0$.</li>
      <li>For $n = 2k$ ($k \in \mathbb{N}$): $a_{2k} = \sin(k\pi) = 0$, so $\lim_{k\to\infty} a_{2k} = 0$.</li>
    </ul>
  </li>
  <li>By Theorem 17 (every subsequence of a convergent sequence shares the same limit), $\{a_n\}$ does not converge to $0$ (in fact, $\lim_{n\to\infty} a_n$ does not exist).</li>
  <li>By the <strong>Null Test</strong> (contrapositive of "$\sum_{n=1}^{\infty} a_n$ converges $\implies a_n \to 0$"), the series $\sum_{n=1}^{\infty} \sin\left(\frac{n\pi}{2}\right)$ <strong>diverges</strong>.</li>
</ol>
<p><strong>Beware the sub-series sum fallacy:</strong> Do <em>not</em> argue that two sub-series have unequal sums! For the convergent series $\sum_{n=1}^\infty \left(\frac{1}{2}\right)^n = 1$, the odd sub-series sums to $\frac{2}{3}$ while the even sub-series sums to $\frac{1}{3} \neq \frac{2}{3}$. What must agree for a convergent sequence is the limit of <em>subsequences of terms</em> (or <em>subsequences of partial sums</em> $s_{n_k}$), never sums of disjoint sub-series.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q2(b))</div>
  <p><em>"This part can be answered using the null test. Some students got the right conclusion but with the incorrect reasoning. They argued like the following: for a sequence (a_n), consider two subsequences (a_{n_k)} and (a_{m_k}). If sum_k a_{n_k} is not equal to sum_{k} a_{m_k}, then sum_n a_n does not converge. This is definitely wrong: consider the a_n=(1/2)^n for example."</em></p>
</div>`,
          solutionZh: String.raw`<p>该级数<strong>发散</strong>，直接使用<strong>项趋零判别法（发散判别法）</strong>（第 3.1.1 节，第 29 页）即可证明。</p>
<ol>
  <li>记一般项 $a_n := \sin\left(\frac{n\pi}{2}\right)$（$n \in \mathbb{N}$），考察其两个子列：
    <ul>
      <li>取 $n = 4k + 1$（$k \in \mathbb{N}$）：$a_{4k+1} = \sin\left(2k\pi + \frac{\pi}{2}\right) = 1 \to 1 \neq 0$；</li>
      <li>取 $n = 2k$（$k \in \mathbb{N}$）：$a_{2k} = \sin(k\pi) = 0 \to 0$。</li>
    </ul>
  </li>
  <li>由定理 17（收敛数列的一切子列具有相同极限），$\{a_n\}$ 不趋于 $0$（事实上 $\lim_{n\to\infty} a_n$ 不存在）。</li>
  <li>由<strong>项趋零判别法</strong>（若 $\sum_{n=1}^\infty a_n$ 收敛则必有 $a_n \to 0$ 的逆否命题），级数 $\sum_{n=1}^{\infty} \sin\left(\frac{n\pi}{2}\right)$ <strong>发散</strong>。</li>
</ol>
<p><strong>严防“子级数和不等”谬误：</strong>切勿写成“取两个子列 $a_{n_k}, a_{m_k}$，因为 $\sum a_{n_k} \neq \sum a_{m_k}$ 所以原级数发散”！反例：对收敛级数 $\sum_{n=1}^\infty (\frac{1}{2})^n = 1$，奇数项子级数之和为 $\frac{2}{3}$，偶数项子级数之和为 $\frac{1}{3}$，二者并不相等！必须相等的是<strong>部分和数列的子列极限</strong>（或用于项趋零判别的一般项子列极限），而不是把级数拆成两个子级数求和去比较。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q2(b))</div>
  <p><em>“本小题可用项趋零判别法解决。部分考生结论正确但论证完全错误，他们声称：对数列 $(a_n)$ 取两个子列 $(a_{n_k})$ 和 $(a_{m_k})$，若 $\sum_k a_{n_k} \neq \sum_k a_{m_k}$ 则 $\sum_n a_n$ 不收敛。这是完全错误的，反例见 $a_n = (1/2)^n$。”</em></p>
</div>`
        },
        {
          qNum: "Q2(c)",
          topicEn: "[Ch 5 · Cauchy Condensation & Integral Test] Divergence of sum 1/(n ln n)",
          topicZh: "[Ch 5 · 柯西凝聚判别法与积分判别法] 判定级数 sum 1/(n ln n) 发散",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>2. (c)</strong> Decide whether the series</p>
$$\sum_{n=2}^{\infty} \frac{1}{n \ln n}$$
<p>converges. Justify your answer. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>2. (c)</strong> 判断级数</p>
$$\sum_{n=2}^{\infty} \frac{1}{n \ln n}$$
<p>是否收敛，并给出理由。<code>[3]</code></p>`,
          solutionEn: String.raw`<p>The series <strong>diverges</strong> (this is the $p = 1$ boundary case of <strong>Example 45</strong>, p. 40). Both the Cauchy Condensation Test and the Integral Test give full marks:</p>
<ol>
  <li><strong>Method 1 — Cauchy Condensation Test (Theorem 36, p. 39):</strong> Let $a_n := \frac{1}{n \ln n}$ for $n \ge 2$ (and shift or fix $a_1$ by tail invariance, Theorem 25; equivalently apply Theorem 36 directly to $n \ge 2$). Since $n$ and $\ln n$ are both positive and strictly increasing on $\{2, 3, \dots\}$, $\{a_n\}_{n\ge 2}$ is a strictly decreasing sequence of positive terms. By <strong>Theorem 36</strong>, $\sum_{n=2}^{\infty} a_n$ converges if and only if the condensed series $\sum_{k=1}^{\infty} 2^k a_{2^k}$ converges. Compute:
    $$\sum_{k=1}^{\infty} 2^k a_{2^k} = \sum_{k=1}^{\infty} 2^k \cdot \frac{1}{2^k \ln(2^k)} = \sum_{k=1}^{\infty} \frac{1}{k \ln 2} = \frac{1}{\ln 2} \sum_{k=1}^{\infty} \frac{1}{k}.$$
    Because the harmonic series $\sum_{k=1}^{\infty} \frac{1}{k}$ diverges (Example 36) and $\frac{1}{\ln 2} > 0$, the condensed series diverges, and hence $\sum_{n=2}^{\infty} \frac{1}{n \ln n}$ <strong>diverges</strong>.
  </li>
  <li><strong>Method 2 — Integral Test:</strong> The function $f(x) = \frac{1}{x \ln x}$ is positive, continuous, and strictly decreasing on $[2, \infty)$. Since
    $$\int_{2}^{M} \frac{1}{x \ln x}\,dx = \Bigl[\ln(\ln x)\Bigr]_{2}^{M} = \ln(\ln M) - \ln(\ln 2) \to +\infty \quad \text{as } M \to \infty,$$
    the improper integral diverges, and therefore $\sum_{n=2}^{\infty} \frac{1}{n \ln n}$ <strong>diverges</strong>.
  </li>
</ol>
<p><strong>Answer:</strong> The series <strong>diverges</strong>.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q2(c))</div>
  <p><em>"Quite a few students got this part wrong. One could solve it either using the integral test or using a test of Cauchy."</em></p>
</div>`,
          solutionZh: String.raw`<p>该级数<strong>发散</strong>（正是讲义<strong>例 45</strong> 第 40 页中 $p = 1$ 的临界情形）。以下两种标准方法均可获满分：</p>
<ol>
  <li><strong>方法一——柯西凝聚判别法（柯西定理，定理 36，第 39 页）：</strong>对 $n \ge 2$ 记 $a_n := \frac{1}{n \ln n}$。因为 $n$ 与 $\ln n$ 在 $\{2, 3, \dots\}$ 上均严格递增且为正，所以 $\{a_n\}_{n\ge 2}$ 是正项非增（严格递减）数列。由<strong>定理 36</strong>（结合尾项不变性定理 25），$\sum_{n=2}^{\infty} a_n$ 与凝聚级数 $\sum_{k=1}^{\infty} 2^k a_{2^k}$ 同敛散。计算得
    $$\sum_{k=1}^{\infty} 2^k a_{2^k} = \sum_{k=1}^{\infty} 2^k \cdot \frac{1}{2^k \ln(2^k)} = \sum_{k=1}^{\infty} \frac{1}{k \ln 2} = \frac{1}{\ln 2} \sum_{k=1}^{\infty} \frac{1}{k}.$$
    由于调和级数 $\sum_{k=1}^{\infty} \frac{1}{k}$ 发散（例 36）且 $\frac{1}{\ln 2} > 0$，凝聚级数发散，从而原级数 $\sum_{n=2}^{\infty} \frac{1}{n \ln n}$ <strong>发散</strong>。
  </li>
  <li><strong>方法二——积分判别法：</strong>函数 $f(x) = \frac{1}{x \ln x}$ 在 $[2, \infty)$ 上连续、正值且严格递减，而
    $$\int_{2}^{M} \frac{1}{x \ln x}\,dx = \Bigl[\ln(\ln x)\Bigr]_{2}^{M} = \ln(\ln M) - \ln(\ln 2) \to +\infty \quad (M \to \infty),$$
    反常积分发散，故原级数<strong>发散</strong>。
  </li>
</ol>
<p><strong>结论：</strong>该级数<strong>发散</strong>。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q2(c))</div>
  <p><em>“相当一部分考生做错了本小题。本题既可以用积分判别法解决，也可以用柯西判别法解决。”</em>（注：此处“柯西判别法”指柯西凝聚判别法，即讲义定理 36。）</p>
</div>`
        },
        {
          qNum: "Q2(d)",
          topicEn: "[Ch 5 · Leibniz Test & Comparison] Absolute vs. Conditional Convergence of (-1)^n / ln(n+1)",
          topicZh: "[Ch 5 · 莱布尼茨判别法与比较判别法] 判定 (-1)^n / ln(n+1) 的条件收敛性",
          marks: "4 marks",
          questionEn: String.raw`<p><strong>2. (d)</strong> Decide whether the series</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^n}{\ln(n + 1)}$$
<p>diverges, or conditionally converges, or else absolutely converges. Justify your answer. <code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>2. (d)</strong> 判断级数</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^n}{\ln(n + 1)}$$
<p>是发散、条件收敛还是绝对收敛，并给出理由。<code>[4]</code></p>`,
          solutionEn: String.raw`<p>The series <strong>conditionally converges</strong>. We must check both convergence of the original series and divergence of the series of absolute values (<strong>Definition 22</strong>, p. 34).</p>
<ol>
  <li><strong>Convergence of the original series (Leibniz Test — Theorem 35, p. 38):</strong> Write
    $$\sum_{n=1}^{\infty} \frac{(-1)^n}{\ln(n + 1)} = -\sum_{n=1}^{\infty} (-1)^{n-1} b_n, \quad b_n := \frac{1}{\ln(n + 1)}.$$
    For every $n \ge 1$, $\ln(n + 1) > 0$ is strictly increasing and $\ln(n + 1) \to \infty$ as $n \to \infty$. Therefore $\{b_n\}$ is strictly decreasing (hence non-increasing) and $\lim_{n\to\infty} b_n = 0$ (as in Example 17). By the <strong>Leibniz Alternating Series Test (Theorem 35)</strong>, $\sum_{n=1}^{\infty} (-1)^{n-1} b_n$ converges, and hence so does $\sum_{n=1}^{\infty} \frac{(-1)^n}{\ln(n + 1)}$.
  </li>
  <li><strong>Divergence of the absolute-value series (Comparison Test — Theorem 23, p. 30):</strong> Examine
    $$\sum_{n=1}^{\infty} \left|\frac{(-1)^n}{\ln(n + 1)}\right| = \sum_{n=1}^{\infty} \frac{1}{\ln(n + 1)}.$$
    Since $e > 2$ (Theorem 15), for every $n \ge 1$ we have $e^{n+1} > 2^{n+1} > n + 1$ (by Bernoulli inequality: $2^{n+1} = (1+1)^{n+1} \ge 1 + (n+1) > n+1$), and taking $\ln$ gives $0 < \ln(n + 1) < n + 1$. Taking reciprocals yields
    $$\frac{1}{\ln(n + 1)} > \frac{1}{n + 1} > 0 \quad \text{for all } n \ge 1.$$
    Since $\sum_{n=1}^{\infty} \frac{1}{n + 1}$ diverges (tail of the harmonic series, Example 36 &amp; Theorem 25), the <strong>Comparison Test (Theorem 23(b))</strong> implies that $\sum_{n=1}^{\infty} \frac{1}{\ln(n + 1)}$ diverges.
  </li>
</ol>
<p><strong>Answer:</strong> The series <strong>conditionally converges</strong>.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q2(d))</div>
  <p><em>"This one is answered well in general."</em></p>
</div>`,
          solutionZh: String.raw`<p>该级数<strong>条件收敛</strong>。依<strong>定义 22</strong>（第 34 页），需分别证明原级数收敛且绝对值级数发散。</p>
<ol>
  <li><strong>证明原级数收敛（莱布尼茨交错级数判别法——定理 35，第 38 页）：</strong>写出
    $$\sum_{n=1}^{\infty} \frac{(-1)^n}{\ln(n + 1)} = -\sum_{n=1}^{\infty} (-1)^{n-1} b_n, \quad b_n := \frac{1}{\ln(n + 1)}.$$
    对一切 $n \ge 1$，$\ln(n + 1) > 0$ 严格递增且趋于 $+\infty$，故 $\{b_n\}$ 严格递减（从而非增）且 $\lim_{n\to\infty} b_n = 0$（类比例 17）。由<strong>莱布尼茨判别法（定理 35）</strong>，原级数收敛。
  </li>
  <li><strong>证明绝对值级数发散（比较判别法——定理 23，第 30 页）：</strong>考察绝对值级数
    $$\sum_{n=1}^{\infty} \left|\frac{(-1)^n}{\ln(n + 1)}\right| = \sum_{n=1}^{\infty} \frac{1}{\ln(n + 1)}.$$
    由 $e > 2$（定理 15）及伯努利不等式得 $e^{n+1} > 2^{n+1} = (1+1)^{n+1} \ge n + 2 > n + 1$，取自然对数得 $0 < \ln(n + 1) < n + 1$，从而对所有 $n \ge 1$ 有
    $$\frac{1}{\ln(n + 1)} > \frac{1}{n + 1} > 0.$$
    因为 $\sum_{n=1}^{\infty} \frac{1}{n + 1}$ 是调和级数的尾项而发散（例 36 与定理 25），由<strong>比较判别法（定理 23(b)）</strong>知 $\sum_{n=1}^{\infty} \frac{1}{\ln(n + 1)}$ 发散。
  </li>
</ol>
<p><strong>结论：</strong>原级数<strong>条件收敛</strong>。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q2(d))</div>
  <p><em>“本小题整体回答得很好。”</em></p>
</div>`
        },
        {
          qNum: "Q2(e)",
          topicEn: "[Ch 5 · Root Test] Convergence of sum 6^n / n^n",
          topicZh: "[Ch 5 · 根值判别法] 用根值判别法判定 sum 6^n / n^n 收敛",
          marks: "4 marks",
          questionEn: String.raw`<p><strong>2. (e)</strong> Decide whether the series</p>
$$\sum_{n=1}^{\infty} \frac{6^n}{n^n}$$
<p>converges. Justify your answer. <code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>2. (e)</strong> 判断级数</p>
$$\sum_{n=1}^{\infty} \frac{6^n}{n^n}$$
<p>是否收敛，并给出理由。<code>[4]</code></p>`,
          solutionEn: String.raw`<p>The series <strong>converges</strong>. Because both numerator and denominator are $n$th powers, the <strong>Root Test (Theorem 34, p. 38)</strong> is immediate.</p>
<ol>
  <li>Let $a_n := \frac{6^n}{n^n} > 0$ for all $n \ge 1$.</li>
  <li>Compute the $n$th root of $a_n$:
    $$\sqrt[n]{a_n} = \left(\frac{6^n}{n^n}\right)^{1/n} = \frac{6}{n}.$$
  </li>
  <li>Take the limit as $n \to \infty$:
    $$\lim_{n\to\infty} \sqrt[n]{a_n} = \lim_{n\to\infty} \frac{6}{n} = 0 < 1.$$
  </li>
  <li>By the <strong>Root Test (Theorem 34(a))</strong>, $\sum_{n=1}^{\infty} \frac{6^n}{n^n}$ <strong>converges</strong>. <em>(Direct comparison also works: for all $n \ge 12$, $\frac{6}{n} \le \frac{1}{2}$, so $0 < \frac{6^n}{n^n} \le \frac{1}{2^n}$, which converges by Comparison Test with the geometric series $\sum 2^{-n}$.)</em></li>
</ol>
<p><strong>Answer:</strong> The series <strong>converges</strong>.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q2(e))</div>
  <p><em>"This part is answered well in general; the root test is very convenient here."</em></p>
</div>`,
          solutionZh: String.raw`<p>该级数<strong>收敛</strong>。由于分子分母均为 $n$ 次幂，使用<strong>根值判别法（定理 34，第 38 页）</strong>最为简便。</p>
<ol>
  <li>令 $a_n := \frac{6^n}{n^n} > 0$（$\forall n \ge 1$）。</li>
  <li>计算一般项的 $n$ 次方根：
    $$\sqrt[n]{a_n} = \left(\frac{6^n}{n^n}\right)^{1/n} = \frac{6}{n}.$$
  </li>
  <li>取极限得
    $$\lim_{n\to\infty} \sqrt[n]{a_n} = \lim_{n\to\infty} \frac{6}{n} = 0 < 1.$$
  </li>
  <li>由<strong>根值判别法（定理 34(a)）</strong>，级数 $\sum_{n=1}^{\infty} \frac{6^n}{n^n}$ <strong>收敛</strong>。<em>（直接比较判别法同样可行：当 $n \ge 12$ 时 $0 < \frac{6^n}{n^n} \le \frac{1}{2^n}$，与收敛几何级数比较即得。）</em></li>
</ol>
<p><strong>结论：</strong>该级数<strong>收敛</strong>。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q2(e))</div>
  <p><em>“本小题整体回答得很好；这里使用根值判别法非常便捷。”</em></p>
</div>`
        },
        {
          qNum: "Q2(f)",
          topicEn: "[Ch 6 · Power Series] Radius & Convergence Interval of sum x^n / sqrt(n)",
          topicZh: "[Ch 6 · 幂级数] 求 sum x^n / sqrt(n) 的收敛半径与收敛区间",
          marks: "4 marks",
          questionEn: String.raw`<p><strong>2. (f)</strong> Find the radius of convergence and the convergence interval of the power series</p>
$$\sum_{n=1}^{\infty} \frac{x^n}{\sqrt{n}}.$$
<p><code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>2. (f)</strong> 求幂级数</p>
$$\sum_{n=1}^{\infty} \frac{x^n}{\sqrt{n}}$$
<p>的收敛半径与收敛区间。<code>[4]</code></p>`,
          solutionEn: String.raw`<p>Let $a_n := \frac{1}{\sqrt{n}} > 0$ for $n \ge 1$ (with $a_0 = 0$).</p>
<ol>
  <li><strong>Radius of convergence $R$:</strong> Using the Ratio Test for power series (<strong>Theorem 40</strong>, p. 43, on $n \ge 1$),
    $$\rho = \lim_{n\to\infty} \frac{|a_{n+1}|}{|a_n|} = \lim_{n\to\infty} \sqrt{\frac{n}{n+1}} = \lim_{n\to\infty} \sqrt{\frac{1}{1 + 1/n}} = 1.$$
    <em>(Equivalently, by the Root Test, Theorem 39: $|a_n|^{1/n} = (n^{1/n})^{-1/2} \to 1^{-1/2} = 1$ using Example 25.)</em> Hence $R = \frac{1}{\rho} = 1$. By Theorem 37 and Remark 5, the series converges absolutely on $(-1, 1)$ and diverges for $|x| > 1$.
  </li>
  <li><strong>Endpoint $x = 1$:</strong> The series becomes $\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}} = \sum_{n=1}^{\infty} \frac{1}{n^{1/2}}$, a $p$-harmonic series with $p = \frac{1}{2} \le 1$, which <strong>diverges</strong> (Example 38, p. 32).</li>
  <li><strong>Endpoint $x = -1$:</strong> The series becomes $\sum_{n=1}^{\infty} \frac{(-1)^n}{\sqrt{n}} = -\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$. Since $\frac{1}{\sqrt{n}} > 0$ is strictly decreasing and tends to $0$, this series <strong>converges</strong> (conditionally) by the Leibniz Alternating Series Test (Theorem 35 / Example 44).</li>
</ol>
<p><strong>Answer:</strong> Radius of convergence $R = 1$; convergence interval $S = [-1, 1)$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q2(f))</div>
  <p><em>"This part is answered very well in general."</em></p>
</div>`,
          solutionZh: String.raw`<p>记系数 $a_n := \frac{1}{\sqrt{n}} > 0$（$n \ge 1$，且 $a_0 = 0$）。</p>
<ol>
  <li><strong>求收敛半径 $R$：</strong>对 $n \ge 1$ 应用幂级数比值公式（<strong>定理 40</strong>，第 43 页）：
    $$\rho = \lim_{n\to\infty} \frac{|a_{n+1}|}{|a_n|} = \lim_{n\to\infty} \sqrt{\frac{n}{n+1}} = 1.$$
    <em>（或用根值公式定理 39：$|a_n|^{1/n} = (n^{1/n})^{-1/2} \to 1$，用到例 25。）</em>因此收敛半径 $R = \frac{1}{\rho} = 1$。由定理 37 与注 5，级数在 $(-1, 1)$ 内绝对收敛，在 $|x| > 1$ 时发散。
  </li>
  <li><strong>检验右端点 $x = 1$：</strong>级数化为 $\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}} = \sum_{n=1}^{\infty} \frac{1}{n^{1/2}}$，这是 $p = \frac{1}{2} \le 1$ 的 $p$-调和级数，故<strong>发散</strong>（例 38，第 32 页）。</li>
  <li><strong>检验左端点 $x = -1$：</strong>级数化为 $\sum_{n=1}^{\infty} \frac{(-1)^n}{\sqrt{n}} = -\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$。因为 $\frac{1}{\sqrt{n}} > 0$ 严格递减且趋于 $0$，由莱布尼茨交错级数判别法（定理 35 / 例 44）知其（条件）<strong>收敛</strong>。</li>
</ol>
<p><strong>结论：</strong>收敛半径 $R = 1$，收敛区间（收敛域）$S = [-1, 1)$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q2(f))</div>
  <p><em>“本小题整体回答得非常好。”</em></p>
</div>`
        },
        {
          qNum: "Q2(g)",
          topicEn: "[Ch 4 · Summation by Parts] Proving Convergence of sum a_n from n*a_n and sum n(a_n - a_{n+1})",
          topicZh: "[Ch 4 · 分部求和] 利用部分和恒等式证明级数 sum a_n 收敛",
          marks: "5 marks",
          questionEn: String.raw`<p><strong>2. (g)</strong> Consider a sequence $\{a_n\}$. Suppose that the sequence $\{n a_n\}$ converges, and the series $\sum_{n=1}^{\infty} n(a_n - a_{n+1})$ converges. Show that the series $\sum_{n=1}^{\infty} a_n$ converges. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>2. (g)</strong> 设 $\{a_n\}$ 为一数列。假设数列 $\{n a_n\}$ 收敛，且级数 $\sum_{n=1}^{\infty} n(a_n - a_{n+1})$ 收敛。证明级数 $\sum_{n=1}^{\infty} a_n$ 收敛。<code>[5]</code></p>`,
          solutionEn: String.raw`<p>By <strong>Definition 20</strong> (p. 29), we need to prove that the partial sum sequence $S_N := \sum_{n=1}^{N} a_n$ converges as $N \to \infty$. Let $T_N := \sum_{n=1}^{N} n(a_n - a_{n+1})$.</p>
<ol>
  <li><strong>Summation-by-parts identity:</strong> For every $N \in \mathbb{N}$, split $T_N$ and shift the index $m = n + 1$ in the second sum:
    $$\begin{aligned}
    T_N &= \sum_{n=1}^{N} n a_n - \sum_{n=1}^{N} n a_{n+1} = \sum_{n=1}^{N} n a_n - \sum_{m=2}^{N+1} (m - 1) a_m \\
        &= a_1 + \sum_{n=2}^{N} \bigl(n - (n - 1)\bigr) a_n - N a_{N+1} \\
        &= \sum_{n=1}^{N} a_n - N a_{N+1} = S_N - N a_{N+1}.
    \end{aligned}$$
    Rearranging yields
    $$S_N = T_N + N a_{N+1} \quad \text{for all } N \in \mathbb{N}.$$
  </li>
  <li><strong>Convergence of both terms on the right-hand side:</strong>
    <ul>
      <li>Since $\sum_{n=1}^{\infty} n(a_n - a_{n+1})$ converges, by Definition 20 its partial sum sequence $\{T_N\}$ converges to some finite real number $T \in \mathbb{R}$.</li>
      <li>Since $\{n a_n\}$ converges to some finite $L \in \mathbb{R}$, its shifted subsequence $\{(N + 1)a_{N+1}\}$ also converges to $L$ (Theorem 17). Meanwhile $\lim_{N\to\infty} \frac{N}{N+1} = \lim_{N\to\infty} \frac{1}{1 + 1/N} = 1$. By Algebra of Limits (Theorem 12(b)),
        $$\lim_{N\to\infty} N a_{N+1} = \lim_{N\to\infty} \left(\frac{N}{N+1} \cdot (N+1)a_{N+1}\right) = 1 \cdot L = L.$$
      </li>
    </ul>
  </li>
  <li><strong>Conclusion:</strong> Applying Algebra of Limits (Theorem 12(a)) to $S_N = T_N + N a_{N+1}$, we obtain
    $$\lim_{N\to\infty} S_N = \lim_{N\to\infty} T_N + \lim_{N\to\infty} N a_{N+1} = T + L \in \mathbb{R}.$$
    Hence $\sum_{n=1}^{\infty} a_n$ converges by Definition 20. $\blacksquare$
    <em>(Bonus remark: once $\sum_{n=1}^\infty a_n$ is known to converge, $L$ must in fact be $0$ — otherwise $a_n \sim L/n$ would make $\sum a_n$ diverge — so $\sum_{n=1}^\infty a_n = T$, though proving $L = 0$ is not needed to establish convergence.)</em>
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2025–26 Examiner Feedback (Q2(g))</div>
  <p><em>"This part was not answered very well in general; a few students got the key step right though; sometimes they did not write everything accurately. The key observation is that sum_n=1^Nn(a_n-a_{n+1})= \sum_{n=1}^N a_n-Na_{N+1} . In any case, this part when designed, was supposed to be slightly challenging."</em></p>
</div>`,
          solutionZh: String.raw`<p>依<strong>定义 20</strong>（第 29 页），只需证明部分和数列 $S_N := \sum_{n=1}^{N} a_n$ 当 $N \to \infty$ 时收敛。记 $T_N := \sum_{n=1}^{N} n(a_n - a_{n+1})$。</p>
<ol>
  <li><strong>关键分部求和恒等式：</strong>对每个 $N \in \mathbb{N}$，将 $T_N$ 拆开并在后一项作下标平移 $m = n + 1$：
    $$\begin{aligned}
    T_N &= \sum_{n=1}^{N} n a_n - \sum_{n=1}^{N} n a_{n+1} = \sum_{n=1}^{N} n a_n - \sum_{m=2}^{N+1} (m - 1) a_m \\
        &= a_1 + \sum_{n=2}^{N} \bigl(n - (n - 1)\bigr) a_n - N a_{N+1} \\
        &= \sum_{n=1}^{N} a_n - N a_{N+1} = S_N - N a_{N+1}.
    \end{aligned}$$
    移项即得
    $$S_N = T_N + N a_{N+1} \quad (\forall N \in \mathbb{N}).$$
  </li>
  <li><strong>分别验证右侧两项的收敛性：</strong>
    <ul>
      <li>因为级数 $\sum_{n=1}^{\infty} n(a_n - a_{n+1})$ 收敛，由定义 20 知其部分和数列 $\{T_N\}$ 收敛于某个有限实数 $T \in \mathbb{R}$。</li>
      <li>因为数列 $\{n a_n\}$ 收敛于某个有限实数 $L \in \mathbb{R}$，其平移子列 $\{(N + 1)a_{N+1}\}$ 也收敛于 $L$（定理 17）。又 $\lim_{N\to\infty} \frac{N}{N+1} = 1$，由极限乘法法则（定理 12(b)）得
        $$\lim_{N\to\infty} N a_{N+1} = \lim_{N\to\infty} \left(\frac{N}{N+1} \cdot (N+1)a_{N+1}\right) = 1 \cdot L = L.$$
      </li>
    </ul>
  </li>
  <li><strong>得出结论：</strong>对 $S_N = T_N + N a_{N+1}$ 应用极限加法法则（定理 12(a)），得
    $$\lim_{N\to\infty} S_N = T + L \in \mathbb{R}.$$
    由定义 20，级数 $\sum_{n=1}^{\infty} a_n$ 收敛。$\blacksquare$
    <em>（拓展注记：由此反推实际上必有 $L = 0$，否则 $a_n \sim L/n$ 会导致 $\sum a_n$ 发散；但证明收敛本身无需先证 $L = 0$。）</em>
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2025–26 官方考官评卷反馈 (Q2(g))</div>
  <p><em>“本小题整体作答不理想；仅有少数考生找到了关键一步，有时书写仍不够严密。核心观察在于恒等式 $\sum_{n=1}^N n(a_n - a_{n+1}) = \sum_{n=1}^N a_n - N a_{N+1}$。无论如何，本题在命题时就定位为略具挑战性的压轴小题。”</em></p>
</div>`
        }
      ]
    },

    /* =========================================================================
     * PAPER 2: 2024-25 (16 sub-parts: Q1(a)-(h) [25], Q2(a)-(h) [25] = 50 marks)
     * ========================================================================= */
    {
      year: "2024-25",
      titleShort: "Exam + Feedback",
      titleEn: "2024–2025 J1SAS Final Examination & Official Examiner Feedback (J1SAS_Math(1).pdf · 90 Min · No Calculator · 50 Marks)",
      titleZh: "2024–2025 学年 J1SAS 期末真题原卷与官方评卷反馈 (J1SAS_Math(1).pdf · 90 分钟 · 禁用计算器 · 满分 50 分)",
      summaryEn: "2 compulsory questions (25 + 25 = 50 marks): Q1 Sequences — convergence definition [2], |a_n|->|a| via reverse triangle inequality [3], 1000n/(n^2+1) [3], sin(n)/2^n [3], Bolzano-Cauchy criterion on sum(sin(i)/2^i) [3], recursive MCT a_{n+1}=sqrt(2+a_n) [6], n/(n!)^{1/n} via Lemma 5 [2], a_n->inf + b_n->L [3]; Q2 Series — series convergence definition [2], geometric sum (-1)^{n-1}/2^{n-1} [3], telescoping 1/((3n-2)(3n+1)) [4], null test (-1)^n/n^{1/n} [2], ratio test 1000^n/n! [2], conditional convergence (-1)^{n-1}/sqrt(n) [3], diverging Cauchy product [3], Cauchy-Hadamard limsup power series ((3+(-1)^n)^n/n)x^n [6]. Includes verbatim 2024–25 Examiner Feedback.",
      summaryZh: "两道必答大题（25 + 25 = 50 分）：Q1 数列——收敛定义 [2]、反三角不等式证 |a_n|->|a| [3]、1000n/(n^2+1) [3]、sin(n)/2^n 夹逼 [3]、柯西收敛准则证 sum(sin(i)/2^i) [3]、递归单调收敛 a_{n+1}=sqrt(2+a_n) [6]、引理 5 求 n/(n!)^{1/n} [2]、发散到无穷加收敛数列 [3]；Q2 级数——级数收敛定义 [2]、几何级数 (-1)^{n-1}/2^{n-1} 求值 [3]、裂项 1/((3n-2)(3n+1)) [4]、项趋零 (-1)^n/n^{1/n} [2]、比值判别 1000^n/n! [2]、条件收敛 (-1)^{n-1}/sqrt(n) [3]、柯西乘积发散反例 [3]、柯西–阿达马 limsup 幂级数 ((3+(-1)^n)^n/n)x^n 与双端点检验 [6]。含 2024–25 官方评卷反馈。",
      questions: [
        {
          qNum: "Q1(a)",
          topicEn: "[Ch 2 · Convergence Definition] Definition of a Convergent Real Sequence",
          topicZh: "[Ch 2 · 收敛定义] 实数列收敛的 ε-N 定义",
          marks: "2 marks",
          questionEn: String.raw`<p><strong>1. (a)</strong> State the definition of a sequence of real numbers $\{a_n\}$ converging to a real number $a$. <code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 陈述实数列 $\{a_n\}$ 收敛于实数 $a$ 的定义。<code>[2]</code></p>`,
          solutionEn: String.raw`<p>By <strong>Definition 13</strong> (Lecture Notes, p. 15), a sequence of real numbers $\{a_n\}$ converges to a real number $a$ if:</p>
<p>For every $\varepsilon > 0$, there exists $N \in \mathbb{N}$ such that $|a_n - a| < \varepsilon$ for all $n \ge N$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q1 Overview — mentioning Q1(a))</div>
  <p><em>"Question 1 was generally answered very well, in particular, the calculations and justifications required for requested limits (in parts 1(c), 1(d) and 1(f)). Students would benefit from increased familiarity with core definitions from the course (which were required to be recalled to effectively answer 1(a), 1(e) and 1(h)). Moreover, students who referred to theorems / rules (e.g. the algebra of limits, or the sandwich rule) to justify their limit calculations typically performed better overall."</em></p>
</div>`,
          solutionZh: String.raw`<p>由讲义<strong>定义 13</strong>（第 15 页），实数列 $\{a_n\}$ 收敛于实数 $a$，是指：</p>
<p>对任意 $\varepsilon > 0$，存在 $N \in \mathbb{N}$，使得对一切 $n \ge N$，都有 $|a_n - a| < \varepsilon$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈（Q1 总评——点名 Q1(a)）</div>
  <p><em>“第 1 大题整体作答非常好，尤其是 1(c)、1(d) 和 1(f) 中求极限的计算与论证。考生若能更熟练地掌握课程的核心定义（这是有效回答 1(a)、1(e) 和 1(h) 所必须回忆运用的），将会大有裨益。此外，在极限计算中引用定理或法则（如极限运算法则或夹逼定理）来说明理由的考生通常整体表现更好。”</em></p>
</div>`
        },
        {
          qNum: "Q1(b)",
          topicEn: "[Ch 1 & Ch 2 · Reverse Triangle Inequality & ε-N Proof] Proving |a_n| -> |a| from Definition",
          topicZh: "[Ch 1 & Ch 2 · 反三角不等式与 ε-N 证明] 从定义证明 |a_n| -> |a|",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>1. (b)</strong> Prove from the definition of convergent sequences that if a sequence of real numbers $\{a_n\}$ converges to a real number $a$, then $\{|a_n|\}$ converges to $|a|$. (Hint: firstly, prove $||x| - |y|| \le |x - y|$ for any two real numbers $x, y$.) <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>1. (b)</strong> 从收敛数列的定义出发证明：若实数列 $\{a_n\}$ 收敛于实数 $a$，则 $\{|a_n|\}$ 收敛于 $|a|$。（提示：先对任意两个实数 $x, y$ 证明 $||x| - |y|| \le |x - y|$。）<code>[3]</code></p>`,
          solutionEn: String.raw`<p>Key idea: first establish the reverse triangle inequality $\bigl||x| - |y|\bigr| \le |x - y|$ from the ordinary triangle inequality, then reuse the exact same $N$ from Definition 13 for $\{a_n\}$.</p>
<ol>
  <li><strong>Step 1 — Prove the Reverse Triangle Inequality:</strong> For any $x, y \in \mathbb{R}$, applying the triangle inequality $|u + v| \le |u| + |v|$ gives
    $$|x| = |(x - y) + y| \le |x - y| + |y| \implies |x| - |y| \le |x - y|.$$
    Interchanging $x$ and $y$ gives
    $$|y| = |(y - x) + x| \le |y - x| + |x| = |x - y| + |x| \implies -(|x| - |y|) = |y| - |x| \le |x - y|.$$
    Combining both inequalities yields $\bigl||x| - |y|\bigr| \le |x - y|$ for all $x, y \in \mathbb{R}$.
  </li>
  <li><strong>Step 2 — $\varepsilon$-$N$ proof that $|a_n| \to |a|$:</strong> Let any $\varepsilon > 0$ be given. Since $\{a_n\}$ converges to $a$, by Definition 13 there exists $N \in \mathbb{N}$ such that $|a_n - a| < \varepsilon$ for all $n \ge N$. By Step 1 with $x = a_n$ and $y = a$, for all $n \ge N$ we have
    $$\bigl||a_n| - |a|\bigr| \le |a_n - a| < \varepsilon.$$
    Therefore, by Definition 13, $\{|a_n|\}$ converges to $|a|$. $\blacksquare$
  </li>
</ol>
<p><em>(Remark: The converse fails in general — take $a_n = (-1)^n$, where $|a_n| = 1 \to 1$ yet $\{a_n\}$ diverges — except in the special case $a = 0$.)</em></p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback Note (Q1(b))</div>
  <p>No separate sub-part comment was printed for Q1(b) in <code>Generic feedback J1SAS 202425.pdf</code> (which gave one overall paragraph for Question 1; see Q1(a) above).</p>
</div>`,
          solutionZh: String.raw`<p>破题关键：先由三角不等式导出反三角不等式 $\bigl||x| - |y|\bigr| \le |x - y|$，再直接沿用 $\{a_n\}$ 收敛定义中的同一个 $N$。</p>
<ol>
  <li><strong>第一步——证明反三角不等式：</strong>对任意 $x, y \in \mathbb{R}$，由三角不等式 $|u + v| \le |u| + |v|$ 得
    $$|x| = |(x - y) + y| \le |x - y| + |y| \implies |x| - |y| \le |x - y|.$$
    互换 $x$ 与 $y$ 同理可得
    $$|y| = |(y - x) + x| \le |y - x| + |x| = |x - y| + |x| \implies -(|x| - |y|) = |y| - |x| \le |x - y|.$$
    综合两式即得 $\bigl||x| - |y|\bigr| \le |x - y|$ 对所有 $x, y \in \mathbb{R}$ 成立。
  </li>
  <li><strong>第二步——用 $\varepsilon$-$N$ 定义证明 $|a_n| \to |a|$：</strong>任给 $\varepsilon > 0$。因 $\{a_n\}$ 收敛于 $a$，由定义 13 存在 $N \in \mathbb{N}$，使得对一切 $n \ge N$ 均有 $|a_n - a| < \varepsilon$。将第一步应用于 $x = a_n, y = a$，则对一切 $n \ge N$ 有
    $$\bigl||a_n| - |a|\bigr| \le |a_n - a| < \varepsilon.$$
    由定义 13，数列 $\{|a_n|\}$ 收敛于 $|a|$。$\blacksquare$
  </li>
</ol>
<p><em>（注记：逆命题一般不成立，例如 $a_n = (-1)^n$ 满足 $|a_n| = 1 \to 1$ 但 $\{a_n\}$ 发散；仅当 $a = 0$ 时二者等价。）</em></p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈说明 (Q1(b))</div>
  <p>官方文件 <code>Generic feedback J1SAS 202425.pdf</code> 对第 1 大题仅给出一段总评，未单独列出 Q1(b) 的分项评语（总评原文见 Q1(a)）。</p>
</div>`
        },
        {
          qNum: "Q1(c)",
          topicEn: "[Ch 2 · Algebra of Limits] Limit of 1000n / (n^2 + 1)",
          topicZh: "[Ch 2 · 极限运算法则] 有理数列 1000n / (n^2 + 1) 的极限",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>1. (c)</strong> Find the limit of $\{a_n\}$, where</p>
$$a_n = \frac{1000n}{n^2 + 1}$$
<p>for all $n \in \{1, 2, \dots\}$. Justify your answer. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>1. (c)</strong> 求数列 $\{a_n\}$ 的极限，其中对一切 $n \in \{1, 2, \dots\}$，</p>
$$a_n = \frac{1000n}{n^2 + 1},$$
<p>并给出理由。<code>[3]</code></p>`,
          solutionEn: String.raw`<p>Key idea: the denominator grows quadratically ($n^2$) while the numerator is linear ($1000n$), so dividing through by $n^2$ reduces the limit to $0$ via the Algebra of Limits (Theorem 12).</p>
<ol>
  <li><strong>Method 1 (Algebra of Limits — Theorem 12, p. 18):</strong> Divide numerator and denominator by $n^2$:
    $$a_n = \frac{1000/n}{1 + 1/n^2}.$$
    Since $\lim_{n\to\infty} \frac{1}{n} = 0$ (Example 16) and $\lim_{n\to\infty} \frac{1}{n^2} = 0$, the numerator converges to $1000 \cdot 0 = 0$ and the denominator converges to $1 + 0 = 1 \neq 0$. By Theorem 12(a)–(c),
    $$\lim_{n\to\infty} a_n = \frac{0}{1} = 0.$$
  </li>
  <li><strong>Method 2 (Sandwich Theorem — Theorem 13, p. 19):</strong> For every $n \ge 1$, $n^2 + 1 > n^2 > 0$, so
    $$0 < \frac{1000n}{n^2 + 1} < \frac{1000n}{n^2} = \frac{1000}{n}.$$
    Since $\lim_{n\to\infty} 0 = 0$ and $\lim_{n\to\infty} \frac{1000}{n} = 0$, the Sandwich Theorem gives $\lim_{n\to\infty} a_n = 0$.</li>
</ol>
<p><strong>Answer:</strong> $\lim_{n\to\infty} a_n = 0$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q1 Overview — mentioning Q1(c))</div>
  <p><em>"Question 1 was generally answered very well, in particular, the calculations and justifications required for requested limits (in parts 1(c), 1(d) and 1(f))... Moreover, students who referred to theorems / rules (e.g. the algebra of limits, or the sandwich rule) to justify their limit calculations typically performed better overall."</em></p>
</div>`,
          solutionZh: String.raw`<p>破题关键：分母是二次增长（$n^2$）而分子仅是一次增长（$1000n$），分子分母同除以 $n^2$ 即可用极限运算法则（定理 12）或夹逼定理求得极限为 $0$。</p>
<ol>
  <li><strong>方法一（极限运算法则——定理 12，第 18 页）：</strong>分子分母同除以 $n^2$ 得
    $$a_n = \frac{1000/n}{1 + 1/n^2}.$$
    由于 $\lim_{n\to\infty} \frac{1}{n} = 0$（例 16）且 $\lim_{n\to\infty} \frac{1}{n^2} = 0$，分子趋于 $0$，分母趋于 $1 \neq 0$。由定理 12(a)–(c) 立得
    $$\lim_{n\to\infty} a_n = \frac{0}{1} = 0.$$
  </li>
  <li><strong>方法二（夹逼定理——定理 13，第 19 页）：</strong>对所有 $n \ge 1$ 有 $n^2 + 1 > n^2 > 0$，于是
    $$0 < \frac{1000n}{n^2 + 1} < \frac{1000n}{n^2} = \frac{1000}{n}.$$
    两侧极限均为 $0$，由夹逼定理即得 $\lim_{n\to\infty} a_n = 0$。</li>
</ol>
<p><strong>结论：</strong>$\lim_{n\to\infty} a_n = 0$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈（Q1 总评——点名 Q1(c)）</div>
  <p><em>“第 1 大题整体作答非常好，尤其是 1(c)、1(d) 和 1(f) 中求极限的计算与论证……此外，在极限计算中引用定理或法则（如极限运算法则或夹逼定理）来说明理由的考生通常整体表现更好。”</em></p>
</div>`
        },
        {
          qNum: "Q1(d)",
          topicEn: "[Ch 2 · Sandwich Theorem] Limit of sin(n) / 2^n",
          topicZh: "[Ch 2 · 夹逼定理] 用夹逼定理求 sin(n) / 2^n 的极限",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>1. (d)</strong> Find the limit of $\{a_n\}$, where</p>
$$a_n = \frac{\sin n}{2^n}$$
<p>for all $n \in \{1, 2, \dots\}$. Justify your answer. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>1. (d)</strong> 求数列 $\{a_n\}$ 的极限，其中对一切 $n \in \{1, 2, \dots\}$，</p>
$$a_n = \frac{\sin n}{2^n},$$
<p>并给出理由。<code>[3]</code></p>`,
          solutionEn: String.raw`<p>Key idea: trap the bounded oscillating numerator $\sin n \in [-1, 1]$ between $\pm 1$ and apply the Sandwich Theorem (Theorem 13) with the null sequence $2^{-n} \to 0$.</p>
<ol>
  <li><strong>Bound the oscillating numerator:</strong> Since $-1 \le \sin n \le 1$ and $2^n > 0$ for all $n \in \mathbb{N}$,
    $$-\frac{1}{2^n} \le \frac{\sin n}{2^n} \le \frac{1}{2^n}.$$
  </li>
  <li><strong>Limits of the outer sequences:</strong> Since $\left|\frac{1}{2}\right| < 1$, we have $\lim_{n\to\infty} \frac{1}{2^n} = 0$ (Example 26(ii), p. 20; or via $2^n = (1+1)^n \ge 1 + n > n \implies 0 < \frac{1}{2^n} < \frac{1}{n} \to 0$). By Theorem 12(b), $\lim_{n\to\infty} \left(-\frac{1}{2^n}\right) = 0$.</li>
  <li><strong>Apply the Sandwich Theorem (Theorem 13, p. 19):</strong> Because both bounding sequences converge to $0$, $\{a_n\}$ converges and $\lim_{n\to\infty} \frac{\sin n}{2^n} = 0$.</li>
</ol>
<p><strong>Answer:</strong> $\lim_{n\to\infty} a_n = 0$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q1 Overview — mentioning Q1(d))</div>
  <p><em>"Question 1 was generally answered very well, in particular, the calculations and justifications required for requested limits (in parts 1(c), 1(d) and 1(f))... Moreover, students who referred to theorems / rules (e.g. the algebra of limits, or the sandwich rule) to justify their limit calculations typically performed better overall."</em></p>
</div>`,
          solutionZh: String.raw`<p>破题关键：分子 $\sin n$ 在 $[-1, 1]$ 内有界振荡而分母 $2^n$ 指数增长，用 $\pm \frac{1}{2^n}$ 夹逼即可由定理 13 得极限为 $0$。</p>
<ol>
  <li><strong>放缩振荡分子：</strong>对所有 $n \in \mathbb{N}$ 有 $-1 \le \sin n \le 1$ 且 $2^n > 0$，于是
    $$-\frac{1}{2^n} \le \frac{\sin n}{2^n} \le \frac{1}{2^n}.$$
  </li>
  <li><strong>求两侧数列极限：</strong>因 $|\frac{1}{2}| < 1$，故 $\lim_{n\to\infty} \frac{1}{2^n} = 0$（例 26(ii)，第 20 页；亦可由 $2^n > n$ 得 $0 < \frac{1}{2^n} < \frac{1}{n} \to 0$），从而 $\lim_{n\to\infty} \left(-\frac{1}{2^n}\right) = 0$（定理 12(b)）。</li>
  <li><strong>应用夹逼定理（定理 13，第 19 页）：</strong>左右两数列极限均为 $0$，故 $\{a_n\}$ 收敛且 $\lim_{n\to\infty} \frac{\sin n}{2^n} = 0$。</li>
</ol>
<p><strong>结论：</strong>$\lim_{n\to\infty} a_n = 0$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈（Q1 总评——点名 Q1(d)）</div>
  <p><em>“第 1 大题整体作答非常好，尤其是 1(c)、1(d) 和 1(f) 中求极限的计算与论证……此外，在极限计算中引用定理或法则（如极限运算法则或夹逼定理）来说明理由的考生通常整体表现更好。”</em></p>
</div>`
        },
        {
          qNum: "Q1(e)",
          topicEn: "[Ch 3 · Bolzano-Cauchy Criterion] Proving Convergence of sum_{i=1}^n sin(i)/2^i via Cauchy Criterion",
          topicZh: "[Ch 3 · 柯西收敛准则] 用柯西收敛准则证明部分和数列收敛",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>1. (e)</strong> Show by using the Bolzano-Cauchy convergence criterion that the sequence $\{a_n\}$ converges, where</p>
$$a_n = \sum_{i=1}^{n} \frac{\sin i}{2^i}$$
<p>for all $n \in \{1, 2, \dots\}$. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>1. (e)</strong> 用波尔查诺–柯西收敛准则（Bolzano-Cauchy convergence criterion）证明数列 $\{a_n\}$ 收敛，其中对一切 $n \in \{1, 2, \dots\}$，</p>
$$a_n = \sum_{i=1}^{n} \frac{\sin i}{2^i}.$$
<p><code>[3]</code></p>`,
          solutionEn: String.raw`<p>By the <strong>Bolzano–Cauchy Convergence Criterion (Theorem 20, p. 25)</strong>, $\{a_n\}$ converges if and only if for every $\varepsilon > 0$, there exists $N \in \mathbb{N}$ such that $|a_m - a_n| < \varepsilon$ for all $m, n \ge N$.</p>
<ol>
  <li><strong>Bound $|a_m - a_n|$:</strong> Fix any $\varepsilon > 0$. If $m = n$, then $|a_m - a_n| = 0 < \varepsilon$. Without loss of generality assume $m > n \ge 1$. Using the triangle inequality, $|\sin i| \le 1$, and the finite geometric sum formula:
    $$\begin{aligned}
    |a_m - a_n| &= \left|\sum_{i=n+1}^{m} \frac{\sin i}{2^i}\right| \le \sum_{i=n+1}^{m} \frac{|\sin i|}{2^i} \le \sum_{i=n+1}^{m} \frac{1}{2^i} \\
                &= \frac{1}{2^{n+1}} \cdot \frac{1 - (1/2)^{m-n}}{1 - 1/2} = \frac{1}{2^n}\left(1 - \frac{1}{2^{m-n}}\right) < \frac{1}{2^n}.
    \end{aligned}$$
  </li>
  <li><strong>Choose $N$:</strong> Since $\lim_{n\to\infty} \frac{1}{2^n} = 0$ (or explicitly since $2^n > n$, choose $N := \left[\frac{1}{\varepsilon}\right] + 1 \in \mathbb{N}$ so $\frac{1}{2^N} < \frac{1}{N} < \varepsilon$), for all $m, n \ge N$ (with $m > n$ by symmetry):
    $$|a_m - a_n| < \frac{1}{2^n} \le \frac{1}{2^N} < \varepsilon.$$
  </li>
  <li><strong>Conclusion:</strong> $\{a_n\}$ is a Cauchy sequence, and hence converges by Theorem 20. $\blacksquare$</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q1 Overview — mentioning Q1(e))</div>
  <p><em>"Students would benefit from increased familiarity with core definitions from the course (which were required to be recalled to effectively answer 1(a), 1(e) and 1(h))."</em></p>
</div>`,
          solutionZh: String.raw`<p>由<strong>波尔查诺–柯西收敛准则（定理 20，第 25 页）</strong>，$\{a_n\}$ 收敛当且仅当对任意 $\varepsilon > 0$，存在 $N \in \mathbb{N}$，使得对一切 $m, n \ge N$ 均有 $|a_m - a_n| < \varepsilon$。</p>
<ol>
  <li><strong>估计 $|a_m - a_n|$：</strong>任给 $\varepsilon > 0$。当 $m = n$ 时 $|a_m - a_n| = 0 < \varepsilon$ 显然成立；由对称性不妨设 $m > n \ge 1$。利用三角不等式、$|\sin i| \le 1$ 及有限几何级数求和公式：
    $$\begin{aligned}
    |a_m - a_n| &= \left|\sum_{i=n+1}^{m} \frac{\sin i}{2^i}\right| \le \sum_{i=n+1}^{m} \frac{|\sin i|}{2^i} \le \sum_{i=n+1}^{m} \frac{1}{2^i} \\
                &= \frac{1}{2^{n+1}} \cdot \frac{1 - (1/2)^{m-n}}{1 - 1/2} = \frac{1}{2^n}\left(1 - \frac{1}{2^{m-n}}\right) < \frac{1}{2^n}.
    \end{aligned}$$
  </li>
  <li><strong>选取 $N$：</strong>由于 $\lim_{n\to\infty} \frac{1}{2^n} = 0$（具体可由 $2^n > n$ 取 $N := \left[\frac{1}{\varepsilon}\right] + 1 \in \mathbb{N}$，于是 $\frac{1}{2^N} < \frac{1}{N} < \varepsilon$），对任意 $m, n \ge N$（不妨设 $m > n$）都有
    $$|a_m - a_n| < \frac{1}{2^n} \le \frac{1}{2^N} < \varepsilon.$$
  </li>
  <li><strong>结论：</strong>$\{a_n\}$ 是柯西列，由定理 20 可知 $\{a_n\}$ 收敛。$\blacksquare$</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈（Q1 总评——点名 Q1(e)）</div>
  <p><em>“考生若能更熟练地掌握课程的核心定义（这是有效回答 1(a)、1(e) 和 1(h) 所必须回忆运用的），将会大有裨益。”</em></p>
</div>`
        },
        {
          qNum: "Q1(f)",
          topicEn: "[Ch 3 · Monotone Convergence Theorem] Recursive Sequence a_{n+1} = sqrt(2 + a_n)",
          topicZh: "[Ch 3 · 单调收敛定理] 递推数列 a_{n+1} = sqrt(2 + a_n) 的收敛性与极限",
          marks: "6 marks",
          questionEn: String.raw`<p><strong>1. (f)</strong> Consider the sequence $\{a_n\}$ of nonnegative numbers satisfying $a_1 = \sqrt{2}$ and $a_{n+1} = \sqrt{2 + a_n}$ for all $n \in \{1, 2, \dots\}$. Decide whether it is convergent. If it is, find its limit. <code>[6]</code></p>`,
          questionZh: String.raw`<p><strong>1. (f)</strong> 考虑非负数数列 $\{a_n\}$，满足 $a_1 = \sqrt{2}$ 且对一切 $n \in \{1, 2, \dots\}$ 有 $a_{n+1} = \sqrt{2 + a_n}$。判断该数列是否收敛；若收敛，求其极限。<code>[6]</code></p>`,
          solutionEn: String.raw`<p>The sequence is <strong>convergent</strong>, with limit $2$. We follow the standard 3-step Monotone Convergence template:</p>
<ol>
  <li><strong>Step 1 — Bounded above by $2$ (by induction):</strong>
    <ul>
      <li><em>Base case ($n = 1$):</em> $0 < a_1 = \sqrt{2} < \sqrt{4} = 2$.</li>
      <li><em>Inductive step:</em> Assume $0 < a_k < 2$ for some $k \ge 1$. Then $2 < 2 + a_k < 4$, so by Lemma 2 (monotonicity of square root, p. 14), $0 < a_{k+1} = \sqrt{2 + a_k} < \sqrt{4} = 2$.</li>
    </ul>
    By mathematical induction, $0 < a_n < 2$ for all $n \in \mathbb{N}$.
  </li>
  <li><strong>Step 2 — Strictly increasing:</strong> Since $0 < a_n < 2$ for all $n \ge 1$, compute
    $$a_{n+1}^2 - a_n^2 = (2 + a_n) - a_n^2 = (2 - a_n)(1 + a_n) > 0.$$
    Because $a_{n+1} > 0$ and $a_n > 0$, it follows that $a_{n+1} > a_n$ for all $n \in \mathbb{N}$ (equivalently by induction: $a_2 = \sqrt{2+\sqrt{2}} > \sqrt{2} = a_1$, and $a_{k+1} > a_k \implies a_{k+2} = \sqrt{2+a_{k+1}} > \sqrt{2+a_k} = a_{k+1}$).</li>
  <li><strong>Step 3 — Existence and value of the limit:</strong> Since $\{a_n\}$ is increasing and bounded above by $2$, by the <strong>Monotone Convergence Theorem (Theorem 14, p. 21)</strong>, $\{a_n\}$ converges to some $L \in \mathbb{R}$. Since $a_n \ge \sqrt{2} > 0$ for all $n$, Corollary 3 gives $L \ge \sqrt{2} > 0$. Squaring the recurrence gives $a_{n+1}^2 = 2 + a_n$; taking $n \to \infty$ via Algebra of Limits (Theorem 12) yields
    $$L^2 = 2 + L \iff L^2 - L - 2 = (L - 2)(L + 1) = 0 \implies L = 2 \text{ or } L = -1.$$
    Since $L > 0$, we reject $L = -1$ and conclude $L = 2$.
  </li>
</ol>
<p><strong>Answer:</strong> Convergent, with $\lim_{n\to\infty} a_n = 2$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q1 Overview — mentioning Q1(f))</div>
  <p><em>"Question 1 was generally answered very well, in particular, the calculations and justifications required for requested limits (in parts 1(c), 1(d) and 1(f))."</em></p>
</div>`,
          solutionZh: String.raw`<p>该数列<strong>收敛</strong>，极限为 $2$。按单调收敛三步法严格求解：</p>
<ol>
  <li><strong>第一步——用数学归纳法证有上界 $2$：</strong>
    <ul>
      <li><em>基础步（$n = 1$）：</em>$0 < a_1 = \sqrt{2} < \sqrt{4} = 2$。</li>
      <li><em>归纳步：</em>设 $0 < a_k < 2$，则 $2 < 2 + a_k < 4$，由引理 2（开方保序，第 14 页）得 $0 < a_{k+1} = \sqrt{2 + a_k} < 2$。</li>
    </ul>
    由归纳法，对一切 $n \in \mathbb{N}$ 均有 $0 < a_n < 2$。
  </li>
  <li><strong>第二步——证明严格递增：</strong>利用 $0 < a_n < 2$，作平方差
    $$a_{n+1}^2 - a_n^2 = (2 + a_n) - a_n^2 = (2 - a_n)(1 + a_n) > 0.$$
    因 $a_{n+1}, a_n > 0$，故 $a_{n+1} > a_n$ 对一切 $n \in \mathbb{N}$ 成立（亦可用归纳法直接从 $a_2 = \sqrt{2+\sqrt{2}} > \sqrt{2} = a_1$ 递推）。</li>
  <li><strong>第三步——用单调收敛定理证存在性并求极限：</strong>由于 $\{a_n\}$ 递增且有上界 $2$，由<strong>单调收敛定理（定理 14，第 21 页）</strong>知 $\lim_{n\to\infty} a_n = L \in \mathbb{R}$ 存在。又 $a_n \ge \sqrt{2} > 0$，由推论 3 知 $L \ge \sqrt{2} > 0$。对递推式平方得 $a_{n+1}^2 = 2 + a_n$，令 $n \to \infty$ 并用定理 12 得
    $$L^2 = 2 + L \iff (L - 2)(L + 1) = 0 \implies L = 2 \text{ 或 } L = -1.$$
    舍去负根 $L = -1$，得 $L = 2$。
  </li>
</ol>
<p><strong>结论：</strong>数列收敛，且 $\lim_{n\to\infty} a_n = 2$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈（Q1 总评——点名 Q1(f)）</div>
  <p><em>“第 1 大题整体作答非常好，尤其是 1(c)、1(d) 和 1(f) 中求极限的计算与论证。”</em></p>
</div>`
        },
        {
          qNum: "Q1(g)",
          topicEn: "[Ch 3 · Root-Ratio Lemma (Lemma 5)] Evaluating n / (n!)^{1/n} -> e",
          topicZh: "[Ch 3 · 根值–比值引理（引理 5）] 求极限 n / (n!)^{1/n} = e",
          marks: "2 marks",
          questionEn: String.raw`<p><strong>1. (g)</strong> Find the limit of $\{a_n\}$, where</p>
$$a_n = \frac{n}{(n!)^{1/n}}.$$
<p>for all $n \in \{1, 2, \dots\}$. Justify your answer. <code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>1. (g)</strong> 求数列 $\{a_n\}$ 的极限，其中对一切 $n \in \{1, 2, \dots\}$，</p>
$$a_n = \frac{n}{(n!)^{1/n}},$$
<p>并给出理由。<code>[2]</code></p>`,
          solutionEn: String.raw`<p>Use <strong>Lemma 5</strong> (Lecture Notes, p. 27) connecting $c_n^{1/n}$ to the ratio $\frac{c_{n+1}}{c_n}$ — clean, exact, and completely Stirling-free.</p>
<ol>
  <li>Rewrite $a_n = c_n^{1/n}$ where $c_n := \frac{n^n}{n!} > 0$ for all $n \in \mathbb{N}$.</li>
  <li>Compute the ratio $\frac{c_{n+1}}{c_n}$:
    $$\frac{c_{n+1}}{c_n} = \frac{(n + 1)^{n+1}/(n + 1)!}{n^n/n!} = \frac{(n + 1)^{n+1}}{(n + 1) n^n} = \left(\frac{n + 1}{n}\right)^n = \left(1 + \frac{1}{n}\right)^n.$$
    By Definition 18 / Theorem 15 (p. 22), $\lim_{n\to\infty} \frac{c_{n+1}}{c_n} = e$.
  </li>
  <li>Apply <strong>Lemma 5</strong> (p. 27) and Theorem 22:
    $$e = \liminf_{n\to\infty} \frac{c_{n+1}}{c_n} \le \liminf_{n\to\infty} c_n^{1/n} \le \limsup_{n\to\infty} c_n^{1/n} \le \limsup_{n\to\infty} \frac{c_{n+1}}{c_n} = e.$$
    Hence $\liminf_{n\to\infty} a_n = \limsup_{n\to\infty} a_n = e$, so $\lim_{n\to\infty} a_n = e$.
  </li>
</ol>
<p><strong>Answer:</strong> $\lim_{n\to\infty} \frac{n}{(n!)^{1/n}} = e$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback Note (Q1(g))</div>
  <p>No separate sub-part comment was printed for Q1(g) in <code>Generic feedback J1SAS 202425.pdf</code> (which gave one overall paragraph for Question 1; see Q1(a) above).</p>
</div>`,
          solutionZh: String.raw`<p>直接运用讲义<strong>引理 5</strong>（第 27 页）将 $n$ 次方根极限转化为相邻项比值极限，无需斯特林公式。</p>
<ol>
  <li>令 $c_n := \frac{n^n}{n!} > 0$（$n \in \mathbb{N}$），则 $a_n = c_n^{1/n}$。</li>
  <li>计算比值 $\frac{c_{n+1}}{c_n}$：
    $$\frac{c_{n+1}}{c_n} = \frac{(n + 1)^{n+1}/(n + 1)!}{n^n/n!} = \frac{(n + 1)^{n+1}}{(n + 1) n^n} = \left(1 + \frac{1}{n}\right)^n.$$
    由定义 18 与定理 15（第 22 页），$\lim_{n\to\infty} \frac{c_{n+1}}{c_n} = e$。
  </li>
  <li>由<strong>引理 5</strong>（第 27 页）及定理 22：
    $$e = \liminf_{n\to\infty} \frac{c_{n+1}}{c_n} \le \liminf_{n\to\infty} c_n^{1/n} \le \limsup_{n\to\infty} c_n^{1/n} \le \limsup_{n\to\infty} \frac{c_{n+1}}{c_n} = e.$$
    故 $\liminf_{n\to\infty} a_n = \limsup_{n\to\infty} a_n = e$，从而 $\lim_{n\to\infty} a_n = e$。
  </li>
</ol>
<p><strong>结论：</strong>$\lim_{n\to\infty} \frac{n}{(n!)^{1/n}} = e$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈说明 (Q1(g))</div>
  <p>官方文件 <code>Generic feedback J1SAS 202425.pdf</code> 对第 1 大题仅给出一段总评，未单独列出 Q1(g) 的分项评语（总评原文见 Q1(a)）。</p>
</div>`
        },
        {
          qNum: "Q1(h)",
          topicEn: "[Ch 2 · Divergence to ∞ & Boundedness] Proving a_n + b_n -> ∞",
          topicZh: "[Ch 2 · 发散到无穷与有界性] 证明发散到 ∞ 与收敛数列之和仍发散到 ∞",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>1. (h)</strong> Show that if a sequence $\{a_n\}$ diverges to $\infty$, and a sequence $\{b_n\}$ converges, then the sequence $\{a_n + b_n\}$ diverges to $\infty$. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>1. (h)</strong> 证明：若数列 $\{a_n\}$ 发散到 $\infty$ 且数列 $\{b_n\}$ 收敛，则数列 $\{a_n + b_n\}$ 发散到 $\infty$。<code>[3]</code></p>`,
          solutionEn: String.raw`<p>Key idea: bound the convergent sequence $\{b_n\}$ below via Theorem 11 ($b_n \ge -K$), then shift the divergence threshold $M \mapsto M + K$ in Definition 14.</p>
<ol>
  <li><strong>Bound $\{b_n\}$ below:</strong> Since $\{b_n\}$ converges, by <strong>Theorem 11</strong> (every convergent sequence is bounded, p. 17), there exists $K > 0$ such that $|b_n| \le K$ for all $n \in \mathbb{N}$. In particular, $b_n \ge -K$ for all $n \in \mathbb{N}$.</li>
  <li><strong>Apply Definition 14 (Divergence to $\infty$, p. 16):</strong> Let any $M > 0$ be given. Since $\{a_n\}$ diverges to $\infty$ and $M + K > 0$, there exists $N \in \mathbb{N}$ such that
    $$a_n > M + K \quad \text{for all } n \ge N.$$
  </li>
  <li><strong>Combine inequalities:</strong> For every $n \ge N$,
    $$a_n + b_n > (M + K) + (-K) = M.$$
    By Definition 14, $\{a_n + b_n\}$ diverges to $\infty$. $\blacksquare$
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q1 Overview — mentioning Q1(h))</div>
  <p><em>"Students would benefit from increased familiarity with core definitions from the course (which were required to be recalled to effectively answer 1(a), 1(e) and 1(h))."</em></p>
</div>`,
          solutionZh: String.raw`<p>破题关键：先由定理 11 给收敛数列 $\{b_n\}$ 找到统一下界 $-K$，再将发散定义中的门槛由 $M$ 抬高为 $M + K$。</p>
<ol>
  <li><strong>利用收敛数列的有界性：</strong>因为 $\{b_n\}$ 收敛，由<strong>定理 11</strong>（收敛数列必有界，第 17 页），存在常数 $K > 0$ 使得对一切 $n \in \mathbb{N}$ 均有 $|b_n| \le K$，特别地 $b_n \ge -K$。</li>
  <li><strong>运用发散到 $\infty$ 的定义（定义 14，第 16 页）：</strong>任给 $M > 0$。由于 $M + K > 0$ 且 $\{a_n\}$ 发散到 $\infty$，存在 $N \in \mathbb{N}$ 使得对一切 $n \ge N$ 均有
    $$a_n > M + K.$$
  </li>
  <li><strong>合并放缩：</strong>对一切 $n \ge N$，有
    $$a_n + b_n > (M + K) - K = M.$$
    由定义 14，数列 $\{a_n + b_n\}$ 发散到 $\infty$。$\blacksquare$
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈（Q1 总评——点名 Q1(h)）</div>
  <p><em>“考生若能更熟练地掌握课程的核心定义（这是有效回答 1(a)、1(e) 和 1(h) 所必须回忆运用的），将会大有裨益。”</em></p>
</div>`
        },
        {
          qNum: "Q2(a)",
          topicEn: "[Ch 4 · Series Definition] Definition of a Convergent Series",
          topicZh: "[Ch 4 · 级数定义] 无穷级数收敛的定义",
          marks: "2 marks",
          questionEn: String.raw`<p><strong>2. (a)</strong> State the definition of a series $\sum_{n=1}^{\infty} a_n$ being convergent. <code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>2. (a)</strong> 陈述级数 $\sum_{n=1}^{\infty} a_n$ 收敛的定义。<code>[2]</code></p>`,
          solutionEn: String.raw`<p>By <strong>Definition 20</strong> (Lecture Notes, p. 29), let</p>
$$s_N := \sum_{n=1}^{N} a_n \quad (N \in \mathbb{N})$$
<p>be the $N$th <strong>partial sum</strong> of the series $\sum_{n=1}^{\infty} a_n$. The series $\sum_{n=1}^{\infty} a_n$ is <strong>convergent</strong> if and only if the sequence of partial sums $\{s_N\}$ converges to some finite real number $s \in \mathbb{R}$ as $N \to \infty$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q2(a))</div>
  <p><em>"Surprisingly, still quite a few students did not answer this part correctly: convergence of a series means the convergence of the sequence of partial sums."</em></p>
</div>`,
          solutionZh: String.raw`<p>由讲义<strong>定义 20</strong>（第 29 页），令</p>
$$s_N := \sum_{n=1}^{N} a_n \quad (N \in \mathbb{N})$$
<p>表示级数 $\sum_{n=1}^{\infty} a_n$ 的第 $N$ 个<strong>部分和</strong>。级数 $\sum_{n=1}^{\infty} a_n$ <strong>收敛</strong>，当且仅当其部分和数列 $\{s_N\}$ 在 $N \to \infty$ 时收敛于某个有限实数 $s \in \mathbb{R}$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈 (Q2(a))</div>
  <p><em>“令人意外的是，仍有相当一部分考生未能正确答出本题：级数收敛就是指其部分和数列收敛。”</em></p>
</div>`
        },
        {
          qNum: "Q2(b)",
          topicEn: "[Ch 4 · Geometric Series] Exact Value of an Alternating Geometric Series",
          topicZh: "[Ch 4 · 几何级数] 交错几何级数精确求值",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>2. (b)</strong> Find the value of the series</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2^{n-1}}.$$
<p><code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>2. (b)</strong> 求级数</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2^{n-1}}$$
<p>的值。<code>[3]</code></p>`,
          solutionEn: String.raw`<p>Rewrite the series in standard geometric form (<strong>Example 35</strong>, p. 31):</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2^{n-1}} = \sum_{n=1}^{\infty} \left(-\frac{1}{2}\right)^{n-1}.$$
<p>This is a geometric series with first term $1$ (at $n = 1$) and common ratio $r = -\frac{1}{2}$. Since $|r| = \frac{1}{2} < 1$, its $N$th partial sum is $s_N = \frac{1 - (-1/2)^N}{1 - (-1/2)} \to \frac{1}{3/2} = \frac{2}{3}$ as $N \to \infty$, so</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2^{n-1}} = \frac{1}{1 - (-1/2)} = \frac{2}{3}.$$
<p><strong>Answer:</strong> $\frac{2}{3}$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q2(b))</div>
  <p><em>"This part was answered well enough, once after one recognizes that he is dealing with a geometric series. Some students made efforts to prove the convergence of this series. But the question asked for the value of the series."</em></p>
</div>`,
          solutionZh: String.raw`<p>将级数改写为标准几何级数（<strong>例 35</strong>，第 31 页）：</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2^{n-1}} = \sum_{n=1}^{\infty} \left(-\frac{1}{2}\right)^{n-1}.$$
<p>首项为 $1$（$n = 1$），公比 $r = -\frac{1}{2}$ 满足 $|r| = \frac{1}{2} < 1$。其第 $N$ 部分和为 $s_N = \frac{1 - (-1/2)^N}{1 - (-1/2)} \to \frac{2}{3}$，因此该级数的值为</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2^{n-1}} = \frac{1}{1 - (-1/2)} = \frac{2}{3}.$$
<p><strong>结论：</strong>$\frac{2}{3}$。（审题提醒：题目问的是级数的<strong>值</strong>，不要只证收敛却忘记算出具体和！）</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈 (Q2(b))</div>
  <p><em>“只要识别出这是几何级数，考生通常答得不错。但部分考生只顾着证明级数收敛，却忽略了题目要求的是级数的值。”</em></p>
</div>`
        },
        {
          qNum: "Q2(c)",
          topicEn: "[Ch 4 · Partial Sums & Telescoping Series] Partial Fractions from the Definition",
          topicZh: "[Ch 4 · 部分和与裂项级数] 从定义用部分分式求裂项级数",
          marks: "4 marks",
          questionEn: String.raw`<p><strong>2. (c)</strong> Decide from the definition whether the series</p>
$$\sum_{n=1}^{\infty} \frac{1}{(3n - 2)(3n + 1)}$$
<p>converges, and if it is convergent, find its value. <code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>2. (c)</strong> 从定义出发判断级数</p>
$$\sum_{n=1}^{\infty} \frac{1}{(3n - 2)(3n + 1)}$$
<p>是否收敛；若收敛，求其值。<code>[4]</code></p>`,
          solutionEn: String.raw`<p>Because the question specifies <em>"from the definition"</em>, we must explicitly compute the $N$th partial sum $s_N$ and take its limit (<strong>Definition 20</strong> &amp; <strong>Example 34</strong>, pp. 29, 31).</p>
<ol>
  <li><strong>Partial fraction decomposition:</strong> Observe that $(3n + 1) - (3n - 2) = 3$, so for all $n \ge 1$:
    $$\frac{1}{(3n - 2)(3n + 1)} = \frac{1}{3}\left(\frac{1}{3n - 2} - \frac{1}{3n + 1}\right).$$
  </li>
  <li><strong>Evaluate the $N$th partial sum $s_N$ (telescoping):</strong> Notice that $3(n + 1) - 2 = 3n + 1$, so consecutive terms cancel:
    $$\begin{aligned}
    s_N &= \sum_{n=1}^{N} \frac{1}{3}\left(\frac{1}{3n - 2} - \frac{1}{3n + 1}\right) \\
        &= \frac{1}{3}\left[\left(1 - \frac{1}{4}\right) + \left(\frac{1}{4} - \frac{1}{7}\right) + \cdots + \left(\frac{1}{3N - 2} - \frac{1}{3N + 1}\right)\right] \\
        &= \frac{1}{3}\left(1 - \frac{1}{3N + 1}\right).
    \end{aligned}$$
  </li>
  <li><strong>Take $N \to \infty$:</strong> Since $\lim_{N\to\infty} \frac{1}{3N + 1} = 0$, Algebra of Limits (Theorem 12) gives
    $$\lim_{N\to\infty} s_N = \frac{1}{3}(1 - 0) = \frac{1}{3} \in \mathbb{R}.$$
    By Definition 20, the series <strong>converges</strong> and its value is $\frac{1}{3}$.
  </li>
</ol>
<p><strong>Answer:</strong> Convergent, with value $\frac{1}{3}$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q2(c))</div>
  <p><em>"This part was answered well in general; after rearranging the summand using partial fraction expansion."</em></p>
</div>`,
          solutionZh: String.raw`<p>题干要求<strong>“从定义出发”</strong>，因此必须显式写出第 $N$ 部分和 $s_N$ 并求极限（<strong>定义 20</strong> 与<strong>例 34</strong>，第 29、31 页）。</p>
<ol>
  <li><strong>部分分式裂项：</strong>注意到 $(3n + 1) - (3n - 2) = 3$，对所有 $n \ge 1$ 有
    $$\frac{1}{(3n - 2)(3n + 1)} = \frac{1}{3}\left(\frac{1}{3n - 2} - \frac{1}{3n + 1}\right).$$
  </li>
  <li><strong>计算第 $N$ 部分和 $s_N$（裂项相消）：</strong>因 $3(n + 1) - 2 = 3n + 1$，相邻项逐一抵消：
    $$\begin{aligned}
    s_N &= \sum_{n=1}^{N} \frac{1}{3}\left(\frac{1}{3n - 2} - \frac{1}{3n + 1}\right) \\
        &= \frac{1}{3}\left[\left(1 - \frac{1}{4}\right) + \left(\frac{1}{4} - \frac{1}{7}\right) + \cdots + \left(\frac{1}{3N - 2} - \frac{1}{3N + 1}\right)\right] \\
        &= \frac{1}{3}\left(1 - \frac{1}{3N + 1}\right).
    \end{aligned}$$
  </li>
  <li><strong>取极限 $N \to \infty$：</strong>由 $\lim_{N\to\infty} \frac{1}{3N + 1} = 0$ 及定理 12 得
    $$\lim_{N\to\infty} s_N = \frac{1}{3}(1 - 0) = \frac{1}{3} \in \mathbb{R}.$$
    由定义 20，该级数<strong>收敛</strong>，其值为 $\frac{1}{3}$。
  </li>
</ol>
<p><strong>结论：</strong>级数收敛，值为 $\frac{1}{3}$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈 (Q2(c))</div>
  <p><em>“利用部分分式展开重组通项后，本小题整体回答得很好。”</em></p>
</div>`
        },
        {
          qNum: "Q2(d)",
          topicEn: "[Ch 4 & Ch 2 · Null Test] Divergence of sum (-1)^n / n^{1/n}",
          topicZh: "[Ch 4 & Ch 2 · 项趋零判别法] 利用 n^{1/n} -> 1 判定 (-1)^n / n^{1/n} 发散",
          marks: "2 marks",
          questionEn: String.raw`<p><strong>2. (d)</strong> Decide with justification whether the series</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{1/n}}$$
<p>converges. <code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>2. (d)</strong> 判断级数</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{1/n}}$$
<p>是否收敛，并给出理由。<code>[2]</code></p>`,
          solutionEn: String.raw`<p>The series <strong>diverges</strong> by the <strong>Null Test</strong> (Section 3.1.1, p. 29).</p>
<ol>
  <li>Let $a_n := \frac{(-1)^n}{n^{1/n}}$. By <strong>Example 25</strong> (Lecture Notes, p. 20), $\lim_{n\to\infty} n^{1/n} = 1$.</li>
  <li>Consequently, $|a_n| = \frac{1}{n^{1/n}} \to \frac{1}{1} = 1 \neq 0$ (explicitly, $a_{2k} \to +1$ and $a_{2k-1} \to -1$), so $a_n \not\to 0$ as $n \to \infty$.</li>
  <li>By the <strong>Null Test</strong>, $\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{1/n}}$ <strong>diverges</strong>.</li>
</ol>
<p><strong>Answer:</strong> The series <strong>diverges</strong>.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q2(d))</div>
  <p><em>"One can apply the null test to deduce the divergence of the series, if he remembers that n^(1/n) converges to 1. Unfortunately, this fact, discussed in the lecture, seems to be forgotten by some students."</em></p>
</div>`,
          solutionZh: String.raw`<p>由<strong>项趋零判别法</strong>（第 3.1.1 节，第 29 页），该级数<strong>发散</strong>。</p>
<ol>
  <li>记通项 $a_n := \frac{(-1)^n}{n^{1/n}}$。由讲义<strong>例 25</strong>（第 20 页），$\lim_{n\to\infty} n^{1/n} = 1$。</li>
  <li>因此 $|a_n| = \frac{1}{n^{1/n}} \to 1 \neq 0$（具体地，$a_{2k} \to 1$，$a_{2k-1} \to -1$），故当 $n \to \infty$ 时 $a_n \not\to 0$。</li>
  <li>由<strong>项趋零判别法</strong>，级数 $\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{1/n}}$ <strong>发散</strong>。</li>
</ol>
<p><strong>结论：</strong>该级数<strong>发散</strong>。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈 (Q2(d))</div>
  <p><em>“只要记得课堂上讲过的结论 $n^{1/n} \to 1$，就可以用项趋零判别法直接推出级数发散。遗憾的是，部分考生似乎忘记了这一结论。”</em></p>
</div>`
        },
        {
          qNum: "Q2(e)",
          topicEn: "[Ch 5 · Ratio Test] Rigorous Convergence of sum 1000^n / n!",
          topicZh: "[Ch 5 · 比值判别法] 用比值判别法严密证明 sum 1000^n / n! 收敛",
          marks: "2 marks",
          questionEn: String.raw`<p><strong>2. (e)</strong> Decide with justification whether the series</p>
$$\sum_{n=1}^{\infty} \frac{1000^n}{n!}$$
<p>converges. <code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>2. (e)</strong> 判断级数</p>
$$\sum_{n=1}^{\infty} \frac{1000^n}{n!}$$
<p>是否收敛，并给出理由。<code>[2]</code></p>`,
          solutionEn: String.raw`<p>The series <strong>converges</strong>, proved rigorously by the <strong>Ratio Test (Theorem 32, p. 37)</strong>.</p>
<ol>
  <li>Set $a_n := \frac{1000^n}{n!} > 0$ for all $n \in \mathbb{N}$.</li>
  <li>Compute the consecutive ratio:
    $$\frac{a_{n+1}}{a_n} = \frac{1000^{n+1}/(n+1)!}{1000^n/n!} = \frac{1000}{n + 1}.$$
  </li>
  <li>Take the limit as $n \to \infty$:
    $$\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = \lim_{n\to\infty} \frac{1000}{n + 1} = 0 < 1.$$
  </li>
  <li>By the <strong>Ratio Test (Theorem 32(a))</strong>, $\sum_{n=1}^{\infty} \frac{1000^n}{n!}$ <strong>converges</strong>. <em>(Its exact value is $e^{1000} - 1$.)</em></li>
</ol>
<p><strong>Exam rigor warning:</strong> Never write only "$n!$ grows much faster than $1000^n$" — that is informal hand-waving and earns no marks without a formal convergence test!</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q2(e))</div>
  <p><em>"This one is answered well, and one can apply standard tests for convergence to deduce the answer. However, some students lost marks by just referring to that n! grows much faster than 1000^n. This statement is too loose for getting marks here."</em></p>
</div>`,
          solutionZh: String.raw`<p>该级数<strong>收敛</strong>，必须用<strong>比值判别法（定理 32，第 37 页）</strong>严密论证。</p>
<ol>
  <li>令 $a_n := \frac{1000^n}{n!} > 0$（$\forall n \in \mathbb{N}$）。</li>
  <li>计算相邻项之比：
    $$\frac{a_{n+1}}{a_n} = \frac{1000^{n+1}/(n+1)!}{1000^n/n!} = \frac{1000}{n + 1}.$$
  </li>
  <li>取极限得
    $$\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = \lim_{n\to\infty} \frac{1000}{n + 1} = 0 < 1.$$
  </li>
  <li>由<strong>比值判别法（定理 32(a)）</strong>，级数 $\sum_{n=1}^{\infty} \frac{1000^n}{n!}$ <strong>收敛</strong>。<em>（顺带一提，其精确和为 $e^{1000} - 1$。）</em></li>
</ol>
<p><strong>严谨性提醒：</strong>切勿只写“$n!$ 比 $1000^n$ 增长快得多”！这种口头断言无法在评分标准中得分，必须写出比值判别法或比较判别法。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈 (Q2(e))</div>
  <p><em>“本小题整体回答得不错，可用标准敛散性判别法得出结论。然而部分考生仅仅声称 '$n!$ 比 $1000^n$ 增长快得多' 而失分——这种表述过于松散，在这里无法得分。”</em></p>
</div>`
        },
        {
          qNum: "Q2(f)",
          topicEn: "[Ch 5 · Leibniz Test & p-Series] Conditional Convergence of sum (-1)^{n-1} / sqrt(n)",
          topicZh: "[Ch 5 · 莱布尼茨判别法与 p-级数] 判定 sum (-1)^{n-1} / sqrt(n) 条件收敛",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>2. (f)</strong> Decide with justification whether the series</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$$
<p>is conditionally convergent. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>2. (f)</strong> 判断级数</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$$
<p>是否条件收敛，并给出理由。<code>[3]</code></p>`,
          solutionEn: String.raw`<p><strong>Yes, the series is conditionally convergent</strong> (<strong>Definition 22</strong>, p. 34 &amp; <strong>Example 44</strong>, p. 39).</p>
<ol>
  <li><strong>The original series converges:</strong> Set $b_n := \frac{1}{\sqrt{n}}$. Clearly $b_n > 0$, $\{b_n\}$ is strictly decreasing (hence non-increasing, since $\sqrt{n+1} > \sqrt{n}$), and $\lim_{n\to\infty} \frac{1}{\sqrt{n}} = 0$ (Example 26(i) with $s = \frac{1}{2} > 0$). By the <strong>Leibniz Alternating Series Test (Theorem 35, p. 38)</strong>, $\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$ converges.</li>
  <li><strong>The series of absolute values diverges:</strong> We have
    $$\sum_{n=1}^{\infty} \left|\frac{(-1)^{n-1}}{\sqrt{n}}\right| = \sum_{n=1}^{\infty} \frac{1}{n^{1/2}}.$$
    This is a $p$-harmonic series with $p = \frac{1}{2} \le 1$, which diverges (Example 38, p. 32; or directly $\frac{1}{\sqrt{n}} \ge \frac{1}{n}$ compared with the harmonic series by Theorem 23(b)).</li>
</ol>
<p><strong>Answer:</strong> Yes, $\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$ is <strong>conditionally convergent</strong>.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q2(f))</div>
  <p><em>"This part is answered very well in general."</em></p>
</div>`,
          solutionZh: String.raw`<p><strong>是的，该级数条件收敛</strong>（<strong>定义 22</strong> 第 34 页、<strong>例 44</strong> 第 39 页）。</p>
<ol>
  <li><strong>原级数收敛：</strong>令 $b_n := \frac{1}{\sqrt{n}} > 0$。显然 $\{b_n\}$ 严格递减（非增）且 $\lim_{n\to\infty} b_n = 0$（例 26(i)，$s = \frac{1}{2} > 0$）。由<strong>莱布尼茨交错级数判别法（定理 35，第 38 页）</strong>，$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$ 收敛。</li>
  <li><strong>绝对值级数发散：</strong>考察
    $$\sum_{n=1}^{\infty} \left|\frac{(-1)^{n-1}}{\sqrt{n}}\right| = \sum_{n=1}^{\infty} \frac{1}{n^{1/2}}.$$
    这是 $p = \frac{1}{2} \le 1$ 的 $p$-调和级数，故发散（例 38，第 32 页；也可由 $\frac{1}{\sqrt{n}} \ge \frac{1}{n}$ 与调和级数比较，由定理 23(b) 得证）。</li>
</ol>
<p><strong>结论：</strong>该级数是<strong>条件收敛</strong>的。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈 (Q2(f))</div>
  <p><em>“本小题整体回答得非常好。”</em></p>
</div>`
        },
        {
          qNum: "Q2(g)",
          topicEn: "[Ch 4 · Cauchy Product] Divergence of the Cauchy Product of Two Conditionally Convergent Series",
          topicZh: "[Ch 4 · 柯西乘积] 条件收敛级数自乘的柯西乘积发散",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>2. (g)</strong> Decide with justification whether the Cauchy product of the series</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$$
<p>and</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$$
<p>is convergent. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>2. (g)</strong> 判断级数</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$$
<p>与</p>
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n}}$$
<p>的柯西乘积（Cauchy product）是否收敛，并给出理由。<code>[3]</code></p>`,
          solutionEn: String.raw`<p>The Cauchy product <strong>diverges</strong> (this is the classical counterexample in <strong>Example 41</strong>, p. 37, showing that absolute convergence in Theorem 30 cannot simply be dropped).</p>
<ol>
  <li><strong>Write the Cauchy product using Definition 23 (p. 37):</strong> For $a_n = b_n = \frac{(-1)^{n-1}}{\sqrt{n}}$ ($n \ge 1$), the Cauchy product is $\sum_{n=2}^{\infty} c_n$, where for each $n \ge 2$:
    $$c_n := \sum_{k=1}^{n-1} a_k b_{n-k} = \sum_{k=1}^{n-1} \frac{(-1)^{k-1}}{\sqrt{k}} \cdot \frac{(-1)^{n-k-1}}{\sqrt{n-k}} = (-1)^{n-2} \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n-k)}}.$$
    Crucially, every term inside the sum over $k$ has the <em>same</em> sign $(-1)^{n-2}$, so there is no cancellation!
  </li>
  <li><strong>Bound $|c_n|$ away from $0$:</strong>
    <ul>
      <li><em>Tight AM–GM bound:</em> For every $1 \le k \le n - 1$, $\sqrt{k(n-k)} \le \frac{k + (n-k)}{2} = \frac{n}{2}$, hence
        $$|c_n| = \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n-k)}} \ge \sum_{k=1}^{n-1} \frac{2}{n} = \frac{2(n-1)}{n} \ge 1 \quad \text{for all } n \ge 2.$$
      </li>
      <li><em>Elementary bound (note on Lecture Notes p. 37):</em> Since $k < n$ and $n - k < n$, we have $\sqrt{k(n-k)} < n$, so $|c_n| > \sum_{k=1}^{n-1} \frac{1}{n} = \frac{n-1}{n} \ge \frac{1}{2}$ for all $n \ge 2$. <em>(Lecture Notes p. 37 accidentally wrote "$= 1$" instead of "$= \frac{n-1}{n}$" for this sum of $n-1$ terms; either $\frac{n-1}{n} \ge \frac{1}{2}$ or the AM–GM bound $\frac{2(n-1)}{n} \ge 1$ is completely rigorous.)</em></li>
    </ul>
  </li>
  <li><strong>Apply the Null Test (Section 3.1.1, p. 29):</strong> Because $|c_n| \ge 1$ for all $n \ge 2$, $c_n \not\to 0$ as $n \to \infty$. Therefore the Cauchy product $\sum_{n=2}^{\infty} c_n$ <strong>diverges</strong>.</li>
</ol>
<p><strong>Answer:</strong> The Cauchy product <strong>diverges</strong>.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q2(g))</div>
  <p><em>"This part turned out to be challenging, because most students forgot the definition of Cauchy product of the two series."</em></p>
</div>`,
          solutionZh: String.raw`<p>该柯西乘积<strong>发散</strong>（正是讲义<strong>例 41</strong> 第 37 页的经典反例，说明定理 30 中的绝对收敛条件不可随意去掉）。</p>
<ol>
  <li><strong>按定义 23（第 37 页）写出柯西乘积：</strong>记 $a_n = b_n = \frac{(-1)^{n-1}}{\sqrt{n}}$（$n \ge 1$），则柯西乘积为 $\sum_{n=2}^{\infty} c_n$，其中对每个 $n \ge 2$，
    $$c_n := \sum_{k=1}^{n-1} a_k b_{n-k} = \sum_{k=1}^{n-1} \frac{(-1)^{k-1}}{\sqrt{k}} \cdot \frac{(-1)^{n-k-1}}{\sqrt{n-k}} = (-1)^{n-2} \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n-k)}}.$$
    关键点在于：内层对 $k$ 的求和各项同号（均带符号 $(-1)^{n-2}$），完全没有正负抵消。
  </li>
  <li><strong>给出 $|c_n|$ 的严格正下界：</strong>
    <ul>
      <li><em>均值不等式（AM–GM）下界：</em>对任意 $1 \le k \le n - 1$ 有 $\sqrt{k(n-k)} \le \frac{k + (n-k)}{2} = \frac{n}{2}$，从而
        $$|c_n| = \sum_{k=1}^{n-1} \frac{1}{\sqrt{k(n-k)}} \ge \sum_{k=1}^{n-1} \frac{2}{n} = \frac{2(n-1)}{n} \ge 1 \quad (\forall n \ge 2).$$
      </li>
      <li><em>初等放缩下界（兼勘误讲义第 37 页）：</em>由 $k < n$ 且 $n - k < n$ 得 $\sqrt{k(n-k)} < n$，故 $|c_n| > \sum_{k=1}^{n-1} \frac{1}{n} = \frac{n-1}{n} \ge \frac{1}{2}$（$\forall n \ge 2$）。<em>（注：讲义第 37 页印刷版误将这 $n-1$ 个 $\frac{1}{n}$ 之和写成了 $1$，实际应为 $\frac{n-1}{n} \ge \frac{1}{2}$；使用该式或 AM–GM 界 $\ge 1$ 均完全严密。）</em></li>
    </ul>
  </li>
  <li><strong>应用项趋零判别法（第 3.1.1 节，第 29 页）：</strong>因 $|c_n| \ge 1$ 对一切 $n \ge 2$ 成立，故 $c_n \not\to 0$，从而该柯西乘积<strong>发散</strong>。</li>
</ol>
<p><strong>结论：</strong>该柯西乘积<strong>发散</strong>。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈 (Q2(g))</div>
  <p><em>“本小题实际颇具难度，因为大多数考生忘记了两个级数的柯西乘积的定义。”</em></p>
</div>`
        },
        {
          qNum: "Q2(h)",
          topicEn: "[Ch 6 · Cauchy-Hadamard Theorem] Oscillating Power Series & Dual Endpoint Divergence Trap",
          topicZh: "[Ch 6 · 柯西–阿达马定理] 振荡系数幂级数（limsup 求半径与双端点发散陷阱）",
          marks: "6 marks",
          questionEn: String.raw`<p><strong>2. (h)</strong> Find the radius of convergence and convergence interval of the power series</p>
$$\sum_{n=1}^{\infty} \frac{(3 + (-1)^n)^n}{n} x^n.$$
<p><code>[6]</code></p>`,
          questionZh: String.raw`<p><strong>2. (h)</strong> 求幂级数</p>
$$\sum_{n=1}^{\infty} \frac{(3 + (-1)^n)^n}{n} x^n$$
<p>的收敛半径与收敛区间。<code>[6]</code></p>`,
          solutionEn: String.raw`<p>This is a classic <strong>Cauchy–Hadamard</strong> question where $\lim_{n\to\infty} |a_n|^{1/n}$ does <em>not</em> exist and <strong>both</strong> endpoints diverge.</p>
<ol>
  <li><strong>Step 1 — Radius of convergence via Cauchy–Hadamard (Theorem 38, pp. 42–43):</strong> Let $a_n := \frac{(3 + (-1)^n)^n}{n}$ for $n \ge 1$. Compute $|a_n|^{1/n} = \frac{3 + (-1)^n}{n^{1/n}}$ on even and odd indices separately (using $\lim_{n\to\infty} n^{1/n} = 1$, Example 25):
    <ul>
      <li>For even $n = 2k$: $|a_{2k}|^{1/(2k)} = \frac{3 + 1}{(2k)^{1/(2k)}} = \frac{4}{(2k)^{1/(2k)}} \to 4$ as $k \to \infty$.</li>
      <li>For odd $n = 2k - 1$: $|a_{2k-1}|^{1/(2k-1)} = \frac{3 - 1}{(2k-1)^{1/(2k-1)}} = \frac{2}{(2k-1)^{1/(2k-1)}} \to 2$ as $k \to \infty$.</li>
    </ul>
    Since the even and odd subsequences partition $\mathbb{N}$ and converge to $4$ and $2$ respectively, $\lim_{n\to\infty} |a_n|^{1/n}$ does <em>not</em> exist, and the only subsequential limits of $\{|a_n|^{1/n}\}$ are $2$ and $4$. Therefore,
    $$\rho = \limsup_{n\to\infty} |a_n|^{1/n} = \max\{2, 4\} = 4 \implies R = \frac{1}{\rho} = \frac{1}{4}.$$
    By Theorem 37 &amp; Remark 5, the power series converges absolutely on $\left(-\frac{1}{4}, \frac{1}{4}\right)$ and diverges for $|x| > \frac{1}{4}$.
  </li>
  <li><strong>Step 2 — Endpoint $x = \frac{1}{4}$:</strong> Substituting $x = \frac{1}{4}$ gives $u_n := \frac{(3 + (-1)^n)^n}{n \cdot 4^n} > 0$, with $u_{2k} = \frac{1}{2k}$ (even) and $u_{2k-1} = \frac{1}{(2k-1)2^{2k-1}} > 0$ (odd). Because every term is positive, the $(2N)$th partial sum satisfies
    $$s_{2N} = \sum_{n=1}^{2N} u_n \ge \sum_{k=1}^{N} u_{2k} = \frac{1}{2} \sum_{k=1}^{N} \frac{1}{k} \to +\infty \quad (N \to \infty).$$
    Hence the series <strong>diverges</strong> at $x = \frac{1}{4}$.
  </li>
  <li><strong>Step 3 — Endpoint $x = -\frac{1}{4}$ (Critical Exam Trap!):</strong> Substituting $x = -\frac{1}{4}$ gives $v_n := \frac{(3 + (-1)^n)^n}{n} \left(-\frac{1}{4}\right)^n$:
    <ul>
      <li>Even terms ($n = 2k$): $v_{2k} = \frac{4^{2k}}{2k} \left(-\frac{1}{4}\right)^{2k} = +\frac{1}{2k}$ (all positive!).</li>
      <li>Odd terms ($n = 2k - 1$): $v_{2k-1} = \frac{2^{2k-1}}{2k-1} \left(-\frac{1}{4}\right)^{2k-1} = -\frac{1}{(2k-1)2^{2k-1}}$.</li>
    </ul>
    <em>Warning:</em> The terms are NOT monotonically decreasing in magnitude, so the Leibniz Test does NOT apply — in fact, the odd terms are exponentially tiny and cannot cancel the diverging harmonic even terms! Explicitly, for every $N \in \mathbb{N}$:
    $$s_{2N} = \sum_{k=1}^{N} \frac{1}{2k} - \sum_{k=1}^{N} \frac{1}{(2k-1)2^{2k-1}}.$$
    Since $0 < \sum_{k=1}^{N} \frac{1}{(2k-1)2^{2k-1}} \le \sum_{k=1}^{N} \frac{1}{2^{2k-1}} < \sum_{k=1}^{\infty} \frac{1}{2}\left(\frac{1}{4}\right)^{k-1} = \frac{1/2}{1 - 1/4} = \frac{2}{3}$, we obtain
    $$s_{2N} > \frac{1}{2}\sum_{k=1}^{N} \frac{1}{k} - \frac{2}{3} \to +\infty \quad \text{as } N \to \infty.$$
    <em>(Equivalently: write $v_n = \alpha_n - \beta_n$ where $\alpha_{2k}=\frac{1}{2k}, \alpha_{2k-1}=0$ and $\beta_{2k}=0, \beta_{2k-1}=\frac{1}{(2k-1)2^{2k-1}}$. Since $\sum \beta_n$ converges while $\sum \alpha_n$ diverges, $\sum v_n$ must diverge by linearity of convergent series.)</em> Thus the series <strong>diverges</strong> at $x = -\frac{1}{4}$ as well!
  </li>
</ol>
<p><strong>Answer:</strong> Radius of convergence $R = \frac{1}{4}$; convergence interval $S = \left(-\frac{1}{4}, \frac{1}{4}\right)$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2024–25 Examiner Feedback (Q2(h))</div>
  <p><em>"This part was not done well in general. One can use Cauchy Hadamard formula, involving calculation of an upper limit. Note that the limit of the nth root of the nth term here does not exist. Many students did not notice this. For those who realized this, many did not present their answers well."</em></p>
</div>`,
          solutionZh: String.raw`<p>本题是典型的<strong>柯西–阿达马定理</strong>压轴题：系数 $n$ 次方根的普通极限<strong>不存在</strong>，必须求上极限，且<strong>两个端点均发散</strong>！</p>
<ol>
  <li><strong>第一步——用柯西–阿达马定理求收敛半径（定理 38，第 42–43 页）：</strong>记 $a_n := \frac{(3 + (-1)^n)^n}{n}$（$n \ge 1$），则 $|a_n|^{1/n} = \frac{3 + (-1)^n}{n^{1/n}}$。结合 $\lim_{n\to\infty} n^{1/n} = 1$（例 25），分奇偶讨论：
    <ul>
      <li>偶数项 $n = 2k$：$|a_{2k}|^{1/(2k)} = \frac{4}{(2k)^{1/(2k)}} \to 4$；</li>
      <li>奇数项 $n = 2k - 1$：$|a_{2k-1}|^{1/(2k-1)} = \frac{2}{(2k-1)^{1/(2k-1)}} \to 2$。</li>
    </ul>
    由于奇偶子列划分了整个 $\mathbb{N}$ 且极限不同，$\lim_{n\to\infty} |a_n|^{1/n}$ 不存在，全部子列极限集合为 $\{2, 4\}$。因此
    $$\rho = \limsup_{n\to\infty} |a_n|^{1/n} = 4 \implies R = \frac{1}{\rho} = \frac{1}{4}.$$
    由定理 37 与注 5，级数在 $\left(-\frac{1}{4}, \frac{1}{4}\right)$ 内绝对收敛，在 $|x| > \frac{1}{4}$ 时发散。
  </li>
  <li><strong>第二步——检验右端点 $x = \frac{1}{4}$：</strong>代入得正项级数 $u_n = \frac{(3+(-1)^n)^n}{n\cdot 4^n} > 0$，其中偶数项 $u_{2k} = \frac{1}{2k}$、奇数项 $u_{2k-1} = \frac{1}{(2k-1)2^{2k-1}} > 0$。故第 $2N$ 部分和满足
    $$s_{2N} = \sum_{n=1}^{2N} u_n \ge \sum_{k=1}^{N} u_{2k} = \frac{1}{2}\sum_{k=1}^{N} \frac{1}{k} \to +\infty \quad (N \to \infty).$$
    因此 $x = \frac{1}{4}$ 处<strong>发散</strong>。
  </li>
  <li><strong>第三步——检验左端点 $x = -\frac{1}{4}$（极易踩坑！）：</strong>代入得通项 $v_n = \frac{(3+(-1)^n)^n}{n}\left(-\frac{1}{4}\right)^n$：
    <ul>
      <li>偶数项（$n = 2k$）：$v_{2k} = +\frac{1}{2k}$（恒正！）；</li>
      <li>奇数项（$n = 2k - 1$）：$v_{2k-1} = -\frac{1}{(2k-1)2^{2k-1}}$。</li>
    </ul>
    <em>警惕误区：</em>虽然符号交替，但通项绝对值<strong>不单调递减</strong>，莱布尼茨判别法失效——负项呈指数衰减，根本挡不住正项（调和级数一半）发散！严格证明：对任意 $N \in \mathbb{N}$，
    $$s_{2N} = \sum_{k=1}^{N} \frac{1}{2k} - \sum_{k=1}^{N} \frac{1}{(2k-1)2^{2k-1}}.$$
    其中负项部分和有统一上界：
    $$0 < \sum_{k=1}^{N} \frac{1}{(2k-1)2^{2k-1}} \le \sum_{k=1}^{N} \frac{1}{2^{2k-1}} < \sum_{k=1}^{\infty} \frac{1}{2}\left(\frac{1}{4}\right)^{k-1} = \frac{2}{3},$$
    因此
    $$s_{2N} > \frac{1}{2}\sum_{k=1}^{N} \frac{1}{k} - \frac{2}{3} \to +\infty \quad (N \to \infty).$$
    <em>（等价证法：将 $v_n$ 拆成发散级数 $\sum \alpha_n$（偶项 $\frac{1}{2k}$、奇项 $0$）减去收敛级数 $\sum \beta_n$（偶项 $0$、奇项 $\frac{1}{(2k-1)2^{2k-1}}$），由收敛级数的线性性立知 $\sum v_n$ 发散。）</em>故 $x = -\frac{1}{4}$ 处同样<strong>发散</strong>！
  </li>
</ol>
<p><strong>结论：</strong>收敛半径 $R = \frac{1}{4}$，收敛区间 $S = \left(-\frac{1}{4}, \frac{1}{4}\right)$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2024–25 官方考官评卷反馈 (Q2(h))</div>
  <p><em>“本小题整体作答不理想。应当使用涉及上极限计算的柯西–阿达马公式。注意这里第 $n$ 项开 $n$ 次方的普通极限并不存在，许多考生未能注意到这一点；即便意识到了这一点，不少人也没能把过程清晰规范地写出来。”</em></p>
</div>`
        }
      ]
    },

    /* =========================================================================
     * PAPER 3: 2023-24 (12 sub-parts: Q1(a)-(f) [25], Q2(a)-(f) [25] = 50 marks)
     * ========================================================================= */
    {
      year: "2023-24",
      titleShort: "Exam + Feedback",
      titleEn: "2023–2024 J1SAS Final Examination & Official Examiner Feedback (J1SAS_Math.pdf · 90 Min · No Calculator · 50 Marks)",
      titleZh: "2023–2024 学年 J1SAS 期末真题原卷与官方评卷反馈 (J1SAS_Math.pdf · 90 分钟 · 禁用计算器 · 满分 50 分)",
      summaryEn: "2 compulsory sections (25 + 25 = 50 marks; 36 marks Sequences, 14 marks Series): Section A Q1 — convergence definition [2], ε-N proof cos(n)/n^2 -> 0 [2], limits (1-2n^2)/(3n^2+1) & (1+1/n^2)^n [6], divergence of sin(n*pi/2) via subsequences [5], divergence to ∞ from b_n/a_n -> c [4], classification of 3 series (n/3^n, n!/5^n, (-1)^n/n!) [6]; Section B Q2 — ratio-limit claim a>=0 [5], e^{a_n}->e^a without continuity [3], Stolz limit (1/ln n)*H_n [4], power series sum (2^n/(n+1))x^n [8], consecutive-difference Cauchy fallacy [3], direct proof of MCT from supremum [2]. Includes verbatim 2023–24 Examiner Feedback.",
      summaryZh: "两道必答大题（Section A/B 各 25 分，共 50 分；数列 36 分、级数 14 分）：Section A Q1——收敛定义 [2]、ε-N 证 cos(n)/n^2->0 [2]、两道极限 (1-2n^2)/(3n^2+1) 与 (1+1/n^2)^n [6]、子列法证 sin(n*pi/2) 极限不存在 [5]、由 b_n/a_n->c 证 b_n->∞ [4]、三级数绝对/条件收敛与发散判别 [6]；Section B Q2——a>=0 比值极限正误辨析 [5]、不假定连续性证 e^{a_n}->e^a [3]、Stolz 求 (1/ln n)*H_n [4]、幂级数 sum (2^n/(n+1))x^n 收敛域 [8]、相邻项差趋零非柯西列反例 [3]、从确界原理直接证明单调收敛定理 [2]。含 2023–24 官方逐题评卷反馈。",
      questions: [
        {
          qNum: "Q1(a)",
          topicEn: "[Ch 2 · Convergence Definition] Definition of a Convergent Real Sequence",
          topicZh: "[Ch 2 · 收敛定义] 实数列收敛的 ε-N 定义与量词顺序",
          marks: "2 marks",
          questionEn: String.raw`<p><strong>1. (a)</strong> State the definition of a sequence $(a_n)$ of real numbers converging to a real number $a$ as $n \to \infty$. <code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>1. (a)</strong> 陈述实数列 $(a_n)$ 当 $n \to \infty$ 时收敛于实数 $a$ 的定义。<code>[2]</code></p>`,
          solutionEn: String.raw`<p>By <strong>Definition 13</strong> (Lecture Notes, p. 15), a sequence $(a_n)$ of real numbers converges to a real number $a$ as $n \to \infty$ if:</p>
<p>For every $\varepsilon > 0$, there exists an integer $N \in \mathbb{N}$ such that $|a_n - a| < \varepsilon$ for all $n \ge N$.</p>
<p><strong>Critical quantifier check:</strong> Always write "for every $\varepsilon > 0$, there exists $N \in \mathbb{N}$..." (so $N$ may depend on $\varepsilon$). Writing "there exists $N$ such that for all $\varepsilon > 0$..." forces $a_n = a$ for all $n \ge N$ (eventually constant sequences only!), which is wrong.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q1(a))</div>
  <p><em>"Is well done in general. It is a book work type of question about the definition of a convergent sequence. The definition says for each given epsilon, one can find some N satisfying the requirement. Some students wrote that for some N the requirement holds for all epsilon, by mistake."</em></p>
</div>`,
          solutionZh: String.raw`<p>由讲义<strong>定义 13</strong>（第 15 页），实数列 $(a_n)$ 当 $n \to \infty$ 时收敛于实数 $a$，是指：</p>
<p>对任意给定的 $\varepsilon > 0$，存在正整数 $N \in \mathbb{N}$，使得对一切 $n \ge N$，都有 $|a_n - a| < \varepsilon$。</p>
<p><strong>量词顺序警示：</strong>必须是“$\forall \varepsilon > 0,\; \exists N \in \mathbb{N}$”（$N$ 依赖于 $\varepsilon$）。若误写成“$\exists N,\; \forall \varepsilon > 0$”，则等价于 $a_n = a$（$\forall n \ge N$），仅涵盖最终常数列，彻底改变了定义含义。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q1(a))</div>
  <p><em>“整体作答良好，这是一道考察收敛数列定义的基础课本题。定义指出对每个给定的 $\varepsilon$ 可以找到满足要求的 $N$；部分考生误写成了存在某个 $N$ 对一切 $\varepsilon$ 都满足要求。”</em></p>
</div>`
        },
        {
          qNum: "Q1(b)",
          topicEn: "[Ch 2 · ε-N Proof] Proving cos(n) / n^2 -> 0 from Definition",
          topicZh: "[Ch 2 · ε-N 证明] 从定义直接证明 cos(n) / n^2 -> 0",
          marks: "2 marks",
          questionEn: String.raw`<p><strong>1. (b)</strong> Using the definition, show that the sequence $\left(\frac{\cos(n)}{n^2}\right)$ converges to $0$ as $n \to \infty$. <code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>1. (b)</strong> 利用定义证明：数列 $\left(\frac{\cos(n)}{n^2}\right)$ 当 $n \to \infty$ 时收敛于 $0$。<code>[2]</code></p>`,
          solutionEn: String.raw`<p>Key idea: replace the bounded cosine factor using $|\cos(n)| \le 1$ so that $\left|\frac{\cos(n)}{n^2} - 0\right| \le \frac{1}{n^2}$, then choose an explicit threshold $N(\varepsilon)$ directly in Definition 13.</p>
<ol>
  <li>Let any $\varepsilon > 0$ be given.</li>
  <li>For every $n \in \mathbb{N}$, since $|\cos(n)| \le 1$,
    $$\left|\frac{\cos(n)}{n^2} - 0\right| = \frac{|\cos(n)|}{n^2} \le \frac{1}{n^2}.$$
  </li>
  <li>Choose $N := \left[\frac{1}{\sqrt{\varepsilon}}\right] + 1 \in \mathbb{N}$ (or even simpler, since $\frac{1}{n^2} \le \frac{1}{n}$, choose $N := \left[\frac{1}{\varepsilon}\right] + 1 \in \mathbb{N}$).</li>
  <li>Then for all $n \ge N$, we have $n > \frac{1}{\sqrt{\varepsilon}}$, hence $n^2 > \frac{1}{\varepsilon}$, and therefore
    $$\left|\frac{\cos(n)}{n^2} - 0\right| \le \frac{1}{n^2} < \varepsilon.$$
    By Definition 13, $\lim_{n\to\infty} \frac{\cos(n)}{n^2} = 0$. $\blacksquare$
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q1(b))</div>
  <p><em>"Is about simple application of the definition of convergent sequences. It Is very well done."</em></p>
</div>`,
          solutionZh: String.raw`<p>破题关键：利用 $|\cos(n)| \le 1$ 将误差放缩为 $\frac{1}{n^2}$，再在定义 13 中直接显式构造阈值 $N(\varepsilon)$。</p>
<ol>
  <li>任给 $\varepsilon > 0$。</li>
  <li>对一切 $n \in \mathbb{N}$，由于 $|\cos(n)| \le 1$，有
    $$\left|\frac{\cos(n)}{n^2} - 0\right| = \frac{|\cos(n)|}{n^2} \le \frac{1}{n^2}.$$
  </li>
  <li>取正整数 $N := \left[\frac{1}{\sqrt{\varepsilon}}\right] + 1 \in \mathbb{N}$（也可进一步利用 $\frac{1}{n^2} \le \frac{1}{n}$ 简取 $N := \left[\frac{1}{\varepsilon}\right] + 1$）。</li>
  <li>于是对一切 $n \ge N$，有 $n > \frac{1}{\sqrt{\varepsilon}}$，即 $n^2 > \frac{1}{\varepsilon}$，从而
    $$\left|\frac{\cos(n)}{n^2} - 0\right| \le \frac{1}{n^2} < \varepsilon.$$
    由定义 13，数列 $\left(\frac{\cos(n)}{n^2}\right)$ 当 $n \to \infty$ 时收敛于 $0$。$\blacksquare$
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q1(b))</div>
  <p><em>“考察收敛数列定义的简单直接应用，考生完成得非常好。”</em></p>
</div>`
        },
        {
          qNum: "Q1(c)",
          topicEn: "[Ch 2 & Ch 3 · Limit Operations & Squeeze] Limits of (1 - 2n^2)/(3n^2 + 1) and (1 + 1/n^2)^n",
          topicZh: "[Ch 2 & Ch 3 · 极限运算与夹逼] 计算 (1 - 2n^2)/(3n^2 + 1) 与 (1 + 1/n^2)^n 的极限",
          marks: "6 marks",
          questionEn: String.raw`<p><strong>1. (c)</strong> Compute the limit of the following sequences as $n \to \infty$:</p>
<p>&emsp; <strong>(i)</strong> $\left(\frac{1 - 2n^2}{3n^2 + 1}\right)$;</p>
<p>&emsp; <strong>(ii)</strong> $\left(\left(1 + \frac{1}{n^2}\right)^n\right)$.</p>
<p>Justify your answers. <code>[6]</code></p>`,
          questionZh: String.raw`<p><strong>1. (c)</strong> 计算下列数列当 $n \to \infty$ 时的极限，并给出理由：<code>[6]</code></p>
<p>&emsp; <strong>(i)</strong> $\left(\frac{1 - 2n^2}{3n^2 + 1}\right)$；</p>
<p>&emsp; <strong>(ii)</strong> $\left(\left(1 + \frac{1}{n^2}\right)^n\right)$。</p>`,
          solutionEn: String.raw`<p><em>(Sub-part mark split between (i) and (ii) was not printed on the paper; total 6 marks.)</em></p>
<ol>
  <li><strong>Part (i):</strong> Divide numerator and denominator by $n^2$ ($n \ge 1$):
    $$\frac{1 - 2n^2}{3n^2 + 1} = \frac{\frac{1}{n^2} - 2}{3 + \frac{1}{n^2}}.$$
    Since $\lim_{n\to\infty} \frac{1}{n^2} = 0$, the numerator converges to $-2$ and the denominator converges to $3 \neq 0$. By Algebra of Limits (<strong>Theorem 12</strong>, p. 18),
    $$\lim_{n\to\infty} \frac{1 - 2n^2}{3n^2 + 1} = -\frac{2}{3}.$$
  </li>
  <li><strong>Part (ii):</strong> Let $b_n := \left(1 + \frac{1}{n^2}\right)^n$. Notice $b_n > 1$ for every $n \ge 1$. We bound $b_n$ above by either of two completely rigorous J1SAS methods:
    <ul>
      <li><em>Method A (via Theorem 15's $e$-bound &amp; Squeeze):</em> Write $b_n = \left[\left(1 + \frac{1}{n^2}\right)^{n^2}\right]^{1/n}$. By Theorem 15 (p. 22), $\left(1 + \frac{1}{m}\right)^m < e \le 4$ for every $m \in \mathbb{N}$ (taking $m = n^2$). Applying Lemma 2 (monotonicity of $n$th root, p. 14) gives
        $$1 < \left(1 + \frac{1}{n^2}\right)^n \le 4^{1/n} \quad (\forall n \ge 1).$$
        Since $\lim_{n\to\infty} 4^{1/n} = 1$ (post-Example 25, p. 20), the <strong>Sandwich Theorem (Theorem 13)</strong> yields $\lim_{n\to\infty} b_n = 1$.
      </li>
      <li><em>Method B (Elementary Binomial Squeeze, without $e$):</em> For every $n \ge 2$, using $\binom{n}{k} \le n^k$ (in fact $\binom{n}{k} \le \frac{n^k}{k!} \le n^k$):
        $$1 < \left(1 + \frac{1}{n^2}\right)^n = 1 + \sum_{k=1}^{n} \binom{n}{k}\frac{1}{n^{2k}} \le 1 + \sum_{k=1}^{n} \frac{n^k}{n^{2k}} = 1 + \sum_{k=1}^{n} \frac{1}{n^k} < 1 + \frac{1/n}{1 - 1/n} = 1 + \frac{1}{n - 1}.$$
        Since $\lim_{n\to\infty}\left(1 + \frac{1}{n-1}\right) = 1$, the Sandwich Theorem gives $\lim_{n\to\infty} b_n = 1$.
      </li>
    </ul>
  </li>
</ol>
<p><strong>Answers:</strong> (i) $-\frac{2}{3}$; &emsp; (ii) $1$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q1(c))</div>
  <p><em>"Is about the operations of limits. It is well done in general, though some students had problems with part (ii)."</em></p>
</div>`,
          solutionZh: String.raw`<p><em>（原卷未单独标明 (i) 与 (ii) 的分值拆分，合计 6 分。）</em></p>
<ol>
  <li><strong>第 (i) 小题：</strong>分子分母同除以 $n^2$：
    $$\frac{1 - 2n^2}{3n^2 + 1} = \frac{\frac{1}{n^2} - 2}{3 + \frac{1}{n^2}}.$$
    因 $\lim_{n\to\infty} \frac{1}{n^2} = 0$，分子趋于 $-2$，分母趋于 $3 \neq 0$，由极限运算法则（<strong>定理 12</strong>，第 18 页）得
    $$\lim_{n\to\infty} \frac{1 - 2n^2}{3n^2 + 1} = -\frac{2}{3}.$$
  </li>
  <li><strong>第 (ii) 小题：</strong>记 $b_n := \left(1 + \frac{1}{n^2}\right)^n$，显然对所有 $n \ge 1$ 有 $b_n > 1$。以下两种严格放缩法均可夹逼求得极限 $1$：
    <ul>
      <li><em>方法 A（借助定理 15 的 $e$ 上界与夹逼定理）：</em>改写为 $b_n = \left[\left(1 + \frac{1}{n^2}\right)^{n^2}\right]^{1/n}$。由定理 15（第 22 页），对一切 $m \in \mathbb{N}$ 有 $\left(1 + \frac{1}{m}\right)^m < e \le 4$（取 $m = n^2$），再由引理 2（开 $n$ 次方保序，第 14 页）得
        $$1 < \left(1 + \frac{1}{n^2}\right)^n \le 4^{1/n} \quad (\forall n \ge 1).$$
        因为 $\lim_{n\to\infty} 4^{1/n} = 1$（例 25 注，第 20 页），由<strong>夹逼定理（定理 13）</strong>得 $\lim_{n\to\infty} b_n = 1$。
      </li>
      <li><em>方法 B（初等二项式展开夹逼，不依赖 $e$）：</em>对一切 $n \ge 2$，由 $\binom{n}{k} \le n^k$ 得
        $$1 < \left(1 + \frac{1}{n^2}\right)^n = 1 + \sum_{k=1}^{n} \binom{n}{k}\frac{1}{n^{2k}} \le 1 + \sum_{k=1}^{n} \frac{1}{n^k} < 1 + \frac{1/n}{1 - 1/n} = 1 + \frac{1}{n - 1}.$$
        上界趋于 $1$，由夹逼定理立得 $\lim_{n\to\infty} b_n = 1$。
      </li>
    </ul>
  </li>
</ol>
<p><strong>结论：</strong>(i) $-\frac{2}{3}$；&emsp; (ii) $1$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q1(c))</div>
  <p><em>“考察极限的运算法则，整体完成得不错，但部分考生在第 (ii) 小题上遇到了困难。”</em></p>
</div>`
        },
        {
          qNum: "Q1(d)",
          topicEn: "[Ch 3 · Subsequences] Proving Non-Existence of lim sin(n*pi/2)",
          topicZh: "[Ch 3 · 子列判定发散] 用两个不同极限的子列证明 sin(n*pi/2) 极限不存在",
          marks: "5 marks",
          questionEn: String.raw`<p><strong>1. (d)</strong> Does the limit of the sequence $\left(\sin\left(\frac{n\pi}{2}\right)\right)$ as $n \to \infty$ exist? If it exists, justify why and compute the limit. If it does not exist, justify why it does not exist. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>1. (d)</strong> 数列 $\left(\sin\left(\frac{n\pi}{2}\right)\right)$ 当 $n \to \infty$ 时的极限是否存在？若存在，证明并求出该极限；若不存在，证明其不存在。<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>No, the limit does not exist.</strong></p>
<ol>
  <li>Let $a_n := \sin\left(\frac{n\pi}{2}\right)$ for $n \in \mathbb{N}$. Extract two subsequences (<strong>Definition 19</strong>, p. 24):
    <ul>
      <li>Taking $n_k = 2k$ ($k \in \mathbb{N}$): $a_{2k} = \sin(k\pi) = 0$ for all $k$, so $\lim_{k\to\infty} a_{2k} = 0$.</li>
      <li>Taking $m_k = 4k + 1$ ($k \in \mathbb{N}$): $a_{4k+1} = \sin\left(2k\pi + \frac{\pi}{2}\right) = 1$ for all $k$, so $\lim_{k\to\infty} a_{4k+1} = 1$.</li>
    </ul>
  </li>
  <li>By <strong>Theorem 17</strong> (p. 24), if $(a_n)$ converged to some finite limit $l \in \mathbb{R}$, then every subsequence would converge to $l$, forcing $0 = l = 1$, a contradiction. (Nor can $(a_n)$ diverge to $\pm\infty$, since $|a_n| \le 1$ is bounded.)</li>
  <li>Therefore $\lim_{n\to\infty} \sin\left(\frac{n\pi}{2}\right)$ <strong>does not exist</strong>. $\blacksquare$</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q1(d))</div>
  <p><em>"Is about the relationship between the convergence/divergence of a sequence and its subsequences. It is very well done, based on showing the sequence has two convergent subsequences with different limits."</em></p>
</div>`,
          solutionZh: String.raw`<p><strong>极限不存在。</strong></p>
<ol>
  <li>记 $a_n := \sin\left(\frac{n\pi}{2}\right)$（$n \in \mathbb{N}$），选取两个子列（<strong>定义 19</strong>，第 24 页）：
    <ul>
      <li>取 $n_k = 2k$（$k \in \mathbb{N}$）：$a_{2k} = \sin(k\pi) = 0$，故 $\lim_{k\to\infty} a_{2k} = 0$；</li>
      <li>取 $m_k = 4k + 1$（$k \in \mathbb{N}$）：$a_{4k+1} = \sin\left(2k\pi + \frac{\pi}{2}\right) = 1$，故 $\lim_{k\to\infty} a_{4k+1} = 1$。</li>
    </ul>
  </li>
  <li>由<strong>定理 17</strong>（第 24 页），若 $(a_n)$ 收敛于某个有限极限 $l$，则其一切子列均须收敛于 $l$，从而导致 $0 = l = 1$，矛盾！（同时因 $|a_n| \le 1$ 有界，它也不可能发散到 $\pm\infty$。）</li>
  <li>因此 $\lim_{n\to\infty} \sin\left(\frac{n\pi}{2}\right)$ <strong>不存在</strong>。$\blacksquare$</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q1(d))</div>
  <p><em>“考察数列敛散性与子列之间的关系。考生表现非常好，普遍通过找出两个收敛于不同极限的子列完成了证明。”</em></p>
</div>`
        },
        {
          qNum: "Q1(e)",
          topicEn: "[Ch 2 · Divergence to ∞] Rigorous Definition Proof from b_n / a_n -> c > 0",
          topicZh: "[Ch 2 · 发散到无穷] 由比值极限 b_n / a_n -> c > 0 从定义证明 b_n -> ∞",
          marks: "4 marks",
          questionEn: String.raw`<p><strong>1. (e)</strong> Let $(a_n)$ and $(b_n)$ be sequences of real numbers satisfying</p>
<ul>
  <li>$a_n > 0, \forall n \in \mathbb{N}$,</li>
  <li>$(a_n)$ diverges to $\infty$ as $n \to \infty$, and</li>
  <li>$\lim_{n\to\infty} \frac{b_n}{a_n} = c$, for some real number $c \in (0, \infty)$.</li>
</ul>
<p>Using the definition, show that $(b_n)$ diverges to $\infty$ as $n \to \infty$. <code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>1. (e)</strong> 设实数列 $(a_n)$ 与 $(b_n)$ 满足：</p>
<ul>
  <li>对所有 $n \in \mathbb{N}$ 有 $a_n > 0$；</li>
  <li>当 $n \to \infty$ 时 $(a_n)$ 发散到 $\infty$；且</li>
  <li>$\lim_{n\to\infty} \frac{b_n}{a_n} = c$，其中 $c \in (0, \infty)$ 为某正实数。</li>
</ul>
<p>利用定义证明：当 $n \to \infty$ 时 $(b_n)$ 发散到 $\infty$。<code>[4]</code></p>`,
          solutionEn: String.raw`<p>We verify <strong>Definition 14</strong> (p. 16): for every $M > 0$, we must construct $N \in \mathbb{N}$ such that $b_n > M$ for all $n \ge N$.</p>
<ol>
  <li><strong>Step 1 — Bound $b_n / a_n$ away from $0$:</strong> Since $\lim_{n\to\infty} \frac{b_n}{a_n} = c > 0$, apply Definition 13 with $\varepsilon := \frac{c}{2} > 0$: there exists $N_1 \in \mathbb{N}$ such that for all $n \ge N_1$,
    $$\left|\frac{b_n}{a_n} - c\right| < \frac{c}{2} \implies \frac{b_n}{a_n} > c - \frac{c}{2} = \frac{c}{2}.$$
    Because $a_n > 0$ for every $n \in \mathbb{N}$, multiplying both sides by $a_n$ preserves the inequality:
    $$b_n > \frac{c}{2} a_n \quad \text{for all } n \ge N_1.$$
  </li>
  <li><strong>Step 2 — Use divergence of $(a_n)$ to $\infty$:</strong> Let any $M > 0$ be given. Since $\frac{2M}{c} > 0$ and $(a_n)$ diverges to $\infty$, by Definition 14 there exists $N_2 \in \mathbb{N}$ such that
    $$a_n > \frac{2M}{c} \quad \text{for all } n \ge N_2.$$
  </li>
  <li><strong>Step 3 — Combine thresholds via $N := \max\{N_1, N_2\}$:</strong> For every $n \ge N$, both $n \ge N_1$ and $n \ge N_2$ hold simultaneously, so
    $$b_n > \frac{c}{2} a_n > \frac{c}{2} \cdot \frac{2M}{c} = M.$$
    Hence $(b_n)$ diverges to $\infty$ as $n \to \infty$ by Definition 14. $\blacksquare$
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q1(e))</div>
  <p><em>"is about the definition of divergence to infinity of a sequence. Many students failed to compose a rigorous proof, despite proceeding in the right direction."</em></p>
</div>`,
          solutionZh: String.raw`<p>依<strong>定义 14</strong>（第 16 页），对任给的 $M > 0$，需要严格构造正整数 $N \in \mathbb{N}$ 使得对一切 $n \ge N$ 均有 $b_n > M$。</p>
<ol>
  <li><strong>第一步——将比值 $b_n / a_n$ 界离 $0$：</strong>因 $\lim_{n\to\infty} \frac{b_n}{a_n} = c > 0$，在定义 13 中取 $\varepsilon := \frac{c}{2} > 0$，存在 $N_1 \in \mathbb{N}$ 使得对一切 $n \ge N_1$ 有
    $$\left|\frac{b_n}{a_n} - c\right| < \frac{c}{2} \implies \frac{b_n}{a_n} > \frac{c}{2}.$$
    由于对一切 $n \in \mathbb{N}$ 有 $a_n > 0$，两边同乘 $a_n$ 保持不等号方向不变，得到
    $$b_n > \frac{c}{2} a_n \quad (\forall n \ge N_1).$$
  </li>
  <li><strong>第二步——运用 $(a_n)$ 发散到 $\infty$：</strong>任给 $M > 0$。因为 $\frac{2M}{c} > 0$ 且 $(a_n)$ 发散到 $\infty$，由定义 14 存在 $N_2 \in \mathbb{N}$，使得对一切 $n \ge N_2$ 有
    $$a_n > \frac{2M}{c}.$$
  </li>
  <li><strong>第三步——取公共下标 $N := \max\{N_1, N_2\}$：</strong>对任意 $n \ge N$，同时满足 $n \ge N_1$ 与 $n \ge N_2$，因此
    $$b_n > \frac{c}{2} a_n > \frac{c}{2} \cdot \frac{2M}{c} = M.$$
    由定义 14，当 $n \to \infty$ 时 $(b_n)$ 发散到 $\infty$。$\blacksquare$
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q1(e))</div>
  <p><em>“考察数列发散到无穷的定义。许多考生虽然思路方向正确，但未能写出严谨的证明过程。”</em></p>
</div>`
        },
        {
          qNum: "Q1(f)",
          topicEn: "[Ch 5 · Series Tests] Absolute, Conditional Convergence or Divergence of Three Series",
          topicZh: "[Ch 5 · 级数敛散性判别法] 三道级数的绝对收敛、条件收敛与发散分类",
          marks: "6 marks",
          questionEn: String.raw`<p><strong>1. (f)</strong> For each of the following series, decide whether it absolutely converges, conditionally converges, or diverges:</p>
<p>&emsp; <strong>(i)</strong> $\sum_{n=1}^{\infty} \frac{n}{3^n}$; &emsp; <strong>(ii)</strong> $\sum_{n=1}^{\infty} \frac{n!}{5^n}$; &emsp; <strong>(iii)</strong> $\sum_{n=1}^{\infty} (-1)^n \frac{1}{n!}$.</p>
<p>Justify your answers. <code>[6]</code></p>`,
          questionZh: String.raw`<p><strong>1. (f)</strong> 判断下列三个级数各自是绝对收敛、条件收敛还是发散，并给出理由：<code>[6]</code></p>
<p>&emsp; <strong>(i)</strong> $\sum_{n=1}^{\infty} \frac{n}{3^n}$；&emsp; <strong>(ii)</strong> $\sum_{n=1}^{\infty} \frac{n!}{5^n}$；&emsp; <strong>(iii)</strong> $\sum_{n=1}^{\infty} (-1)^n \frac{1}{n!}$。</p>`,
          solutionEn: String.raw`<p><em>(Sub-part mark split across (i)–(iii) was not printed on the paper; total 6 marks.)</em></p>
<ol>
  <li><strong>(i) $\sum_{n=1}^{\infty} \frac{n}{3^n}$ — Absolutely converges:</strong> Let $u_n := \frac{n}{3^n} > 0$. By the <strong>Ratio Test (Theorem 32, p. 37)</strong>,
    $$\lim_{n\to\infty} \frac{u_{n+1}}{u_n} = \lim_{n\to\infty} \frac{(n+1)/3^{n+1}}{n/3^n} = \lim_{n\to\infty} \frac{n+1}{3n} = \frac{1}{3} < 1.$$
    <em>(Equivalently by the Root Test, Theorem 34: $u_n^{1/n} = \frac{n^{1/n}}{3} \to \frac{1}{3} < 1$.)</em> Since $u_n > 0$ for all $n$, $\sum |u_n| = \sum u_n$ converges, so the series <strong>absolutely converges</strong>. <em>(Exact sum: $\frac{3}{4}$.)</em>
  </li>
  <li><strong>(ii) $\sum_{n=1}^{\infty} \frac{n!}{5^n}$ — Diverges:</strong> Let $v_n := \frac{n!}{5^n} > 0$. By the <strong>Ratio Test (Theorem 32(b))</strong>,
    $$\lim_{n\to\infty} \frac{v_{n+1}}{v_n} = \lim_{n\to\infty} \frac{(n+1)!/5^{n+1}}{n!/5^n} = \lim_{n\to\infty} \frac{n+1}{5} = \infty > 1.$$
    Therefore $\sum_{n=1}^{\infty} \frac{n!}{5^n}$ <strong>diverges</strong>. <em>(Also by the Null Test, since $v_n \to \infty \neq 0$.)</em>
  </li>
  <li><strong>(iii) $\sum_{n=1}^{\infty} (-1)^n \frac{1}{n!}$ — Absolutely converges:</strong> Consider the series of absolute values $\sum_{n=1}^{\infty} w_n$ where $w_n := \left|(-1)^n \frac{1}{n!}\right| = \frac{1}{n!} > 0$. By the <strong>Ratio Test (Theorem 32(a))</strong>,
    $$\lim_{n\to\infty} \frac{w_{n+1}}{w_n} = \lim_{n\to\infty} \frac{1/(n+1)!}{1/n!} = \lim_{n\to\infty} \frac{1}{n+1} = 0 < 1.$$
    Thus $\sum_{n=1}^{\infty} \frac{1}{n!}$ converges, so by Definition 21 the original series <strong>absolutely converges</strong>. <em>(Exact sum: $e^{-1} - 1$.)</em>
  </li>
</ol>
<p><strong>Answers:</strong> (i) Absolutely converges; &emsp; (ii) Diverges; &emsp; (iii) Absolutely converges.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q1(f))</div>
  <p><em>"Is about convergence (absolute or conditional) and divergence of series. Is in general well done, though quite a few students seem to forget how to apply the basic tests for checking convergence or divergence of series."</em></p>
</div>`,
          solutionZh: String.raw`<p><em>（原卷未单独标明 (i)–(iii) 的分值拆分，合计 6 分。）</em></p>
<ol>
  <li><strong>(i) $\sum_{n=1}^{\infty} \frac{n}{3^n}$ —— 绝对收敛：</strong>记 $u_n := \frac{n}{3^n} > 0$。由<strong>比值判别法（定理 32，第 37 页）</strong>，
    $$\lim_{n\to\infty} \frac{u_{n+1}}{u_n} = \lim_{n\to\infty} \frac{n+1}{3n} = \frac{1}{3} < 1.$$
    <em>（亦可用根值判别法定理 34：$u_n^{1/n} = \frac{n^{1/n}}{3} \to \frac{1}{3} < 1$。）</em>因 $u_n > 0$，收敛即意味着<strong>绝对收敛</strong>。<em>（精确和为 $\frac{3}{4}$。）</em>
  </li>
  <li><strong>(ii) $\sum_{n=1}^{\infty} \frac{n!}{5^n}$ —— 发散：</strong>记 $v_n := \frac{n!}{5^n} > 0$。由<strong>比值判别法（定理 32(b)）</strong>，
    $$\lim_{n\to\infty} \frac{v_{n+1}}{v_n} = \lim_{n\to\infty} \frac{n+1}{5} = \infty > 1,$$
    故该级数<strong>发散</strong>。<em>（亦可由 $v_n \to \infty$ 直接用项趋零判别法。）</em>
  </li>
  <li><strong>(iii) $\sum_{n=1}^{\infty} (-1)^n \frac{1}{n!}$ —— 绝对收敛：</strong>考察绝对值级数 $\sum_{n=1}^{\infty} w_n$，其中 $w_n := \frac{1}{n!} > 0$。由<strong>比值判别法（定理 32(a)）</strong>，
    $$\lim_{n\to\infty} \frac{w_{n+1}}{w_n} = \lim_{n\to\infty} \frac{1}{n+1} = 0 < 1,$$
    故 $\sum_{n=1}^{\infty} \frac{1}{n!}$ 收敛。依定义 21，原级数<strong>绝对收敛</strong>。<em>（精确和为 $e^{-1} - 1$。）</em>
  </li>
</ol>
<p><strong>结论：</strong>(i) 绝对收敛；&emsp; (ii) 发散；&emsp; (iii) 绝对收敛。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q1(f))</div>
  <p><em>“考察级数的绝对收敛、条件收敛与发散判别。整体作答不错，但仍有不少考生似乎忘记了如何正确应用基本判别法来检验级数敛散性。”</em></p>
</div>`
        },
        {
          qNum: "Q2(a)",
          topicEn: "[Ch 2 · Quotient Rule Trap] Proof or Counterexample for lim a_{n+1}/a_n = 1 when a >= 0",
          topicZh: "[Ch 2 · 商法则边界陷阱] a >= 0 时比值极限为 1 的真伪辨析与反例",
          marks: "5 marks",
          questionEn: String.raw`<p><strong>2. (a)</strong> One student claims the following: if $\lim_{n\to\infty} a_n = a$ for some constant $a \in [0, \infty)$, where $(a_n)$ is a sequence of positive real numbers, then $\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = 1$.</p>
<p>Give a proof or a counterexample for this claim. <code>[5]</code></p>`,
          questionZh: String.raw`<p><strong>2. (a)</strong> 某位同学声称：若正实数列 $(a_n)$ 满足 $\lim_{n\to\infty} a_n = a$（其中常数为 $a \in [0, \infty)$），则必有 $\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = 1$。</p>
<p>请给出该命题的证明或一个反例。<code>[5]</code></p>`,
          solutionEn: String.raw`<p><strong>The claim is FALSE</strong> because the hypothesis allows $a = 0$, where the Quotient Rule (<strong>Theorem 12(c)</strong>, p. 18) fails.</p>
<ol>
  <li><strong>Disproof by Counterexample (Case $a = 0$):</strong> Take the sequence $a_n := \frac{1}{2^n}$ for $n \in \mathbb{N}$.
    <ul>
      <li>Every term satisfies $a_n = \frac{1}{2^n} > 0$ (sequence of positive real numbers).</li>
      <li>$\lim_{n\to\infty} a_n = 0 \in [0, \infty)$ (Example 26(ii)).</li>
      <li>However, for every $n \in \mathbb{N}$,
        $$\frac{a_{n+1}}{a_n} = \frac{1/2^{n+1}}{1/2^n} = \frac{1}{2} \implies \lim_{n\to\infty} \frac{a_{n+1}}{a_n} = \frac{1}{2} \neq 1.$$
      </li>
    </ul>
    Hence the student's claim is <strong>false</strong>. <em>(Other valid counterexamples: $a_n = \frac{1}{n!}$ gives ratio $\frac{1}{n+1} \to 0 \neq 1$; or alternating $a_{2k}=2^{-2k}, a_{2k-1}=3^{-(2k-1)}$ gives ratios whose limit does not even exist.)</em>
  </li>
  <li><strong>Why the case $a > 0$ differs (Case distinction):</strong> If $a \in (0, \infty)$ is strictly positive, then since $(a_{n+1})$ is a subsequence of $(a_n)$, $\lim_{n\to\infty} a_{n+1} = \lim_{n\to\infty} a_n = a \neq 0$, and $a_n > 0 \neq 0$ for all $n$. By the <strong>Quotient Rule (Theorem 12(c))</strong>, $\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = \frac{a}{a} = 1$ <em>does</em> hold for $a > 0$. It is strictly the inclusion of $a = 0$ in $[0, \infty)$ that invalidates the universal claim!</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q2(a))</div>
  <p><em>"is about that &#96;&#96;the limit of the ratio is equal to the ratio of the limits'' holds when the limit in the denominator is not zero. So two cases should be distinguished: a=0 or a is not zero. Some students failed to recognize this. However, this question was better attempted than expected."</em></p>
</div>`,
          solutionZh: String.raw`<p><strong>该命题为假（FALSE）</strong>，原因在于条件 $a \in [0, \infty)$ 包含 $a = 0$，此时商法则（<strong>定理 12(c)</strong>，第 18 页）要求“分母极限非零”的前提不再满足。</p>
<ol>
  <li><strong>举反例推翻（$a = 0$ 情形）：</strong>取 $a_n := \frac{1}{2^n}$（$n \in \mathbb{N}$）。
    <ul>
      <li>对所有 $n$ 有 $a_n > 0$（正实数列）；</li>
      <li>$\lim_{n\to\infty} a_n = 0 \in [0, \infty)$（例 26(ii)）；</li>
      <li>但对一切 $n \in \mathbb{N}$，
        $$\frac{a_{n+1}}{a_n} = \frac{1/2^{n+1}}{1/2^n} = \frac{1}{2} \implies \lim_{n\to\infty} \frac{a_{n+1}}{a_n} = \frac{1}{2} \neq 1.$$
      </li>
    </ul>
    因此该同学的论断<strong>不成立</strong>。<em>（其他有效反例：$a_n = \frac{1}{n!}$ 使比值趋于 $0 \neq 1$。）</em>
  </li>
  <li><strong>区分 $a > 0$ 与 $a = 0$ 两类情形：</strong>若 $a \in (0, \infty)$ 严格大于 $0$，则由子列极限性质 $\lim_{n\to\infty} a_{n+1} = \lim_{n\to\infty} a_n = a \neq 0$，由<strong>商法则（定理 12(c)）</strong>确有 $\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = \frac{a}{a} = 1$。命题之所以错误，正是因为 $a = 0$ 被包含在区间 $[0, \infty)$ 内。</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q2(a))</div>
  <p><em>“本题考察‘商的极限等于极限之商’仅在分母极限非零时成立，因此需要区分 $a = 0$ 与 $a \neq 0$ 两种情形。部分考生未能识别出这一点，不过总体作答情况比预期更好。”</em></p>
</div>`
        },
        {
          qNum: "Q2(b)",
          topicEn: "[Ch 2 & Ch 3 · Sequential Continuity of e^x] Proving e^{a_n} -> e^a Without Assuming Continuity",
          topicZh: "[Ch 2 & Ch 3 · 指数函数序列连续性] 不假定连续性证明 e^{a_n} -> e^a",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>2. (b)</strong> Without assuming the continuity of the function $e^x$ for $x \in (-\infty, \infty)$, prove the following: if a sequence $(a_n)$ of real numbers converges to a real number $a$ as $n \to \infty$, then the sequence $(e^{a_n})$ converges to $e^a$ as $n \to \infty$. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>2. (b)</strong> 在不假定函数 $e^x$ 在 $(-\infty, \infty)$ 上连续的前提下证明：若实数列 $(a_n)$ 当 $n \to \infty$ 时收敛于实数 $a$，则数列 $(e^{a_n})$ 当 $n \to \infty$ 时收敛于 $e^a$。<code>[3]</code></p>`,
          solutionEn: String.raw`<p>We prove the result completely non-circularly in two steps, using only the monotonicity of $e^x$, the law $e^{x+y} = e^x e^y$, the bound $e \le 4$ (Theorem 15, p. 22), and the Bernoulli inequality (p. 22).</p>
<ol>
  <li><strong>Step 1 — Prove the special case $x_n \to 0 \implies e^{x_n} \to 1$:</strong>
    First establish an explicit elementary bracket on $e^{\pm 1/m}$ for every $m \in \mathbb{N}$: by the Bernoulli inequality and Theorem 15 ($e \le 4$),
    $$\left(1 + \frac{3}{m}\right)^m \ge 1 + m \cdot \frac{3}{m} = 4 \ge e > 1.$$
    Taking positive $m$th roots (Lemma 2, p. 14) yields $1 < e^{1/m} \le 1 + \frac{3}{m}$. Taking reciprocals (Theorem 5(e)) gives
    $$1 > e^{-1/m} \ge \frac{1}{1 + 3/m} = 1 - \frac{3}{m + 3} > 1 - \frac{3}{m}.$$
    Now suppose $(x_n)$ converges to $0$, and let any $\varepsilon > 0$ be given. By the Archimedean Property (Theorem 6), fix an integer $m \in \mathbb{N}$ with $m > \frac{3}{\varepsilon}$ (so $\frac{3}{m} < \varepsilon$). Since $x_n \to 0$, for the positive tolerance $\delta := \frac{1}{m} > 0$, there exists $N \in \mathbb{N}$ such that $-\frac{1}{m} < x_n < \frac{1}{m}$ for all $n \ge N$. Because $x \mapsto e^x$ is strictly increasing, for every $n \ge N$:
    $$1 - \varepsilon < 1 - \frac{3}{m} < e^{-1/m} < e^{x_n} < e^{1/m} \le 1 + \frac{3}{m} < 1 + \varepsilon \implies |e^{x_n} - 1| < \varepsilon.$$
    Thus $\lim_{n\to\infty} e^{x_n} = 1$.
    <em>(Alternatively, one may deduce $e^{1/m} \to 1$ from post-Example 25 $b^{1/m} \to 1$ for $b = e > 0$, and $e^{-1/m} = 1/e^{1/m} \to 1$ by Theorem 12(c), then pick $m$ with $1 - \varepsilon < e^{-1/m} < e^{1/m} < 1 + \varepsilon$.)</em>
  </li>
  <li><strong>Step 2 — Pass to the general case $a_n \to a$:</strong> Set $x_n := a_n - a$. Then $\lim_{n\to\infty} x_n = 0$ by Theorem 12(b), so Step 1 yields $\lim_{n\to\infty} e^{x_n} = 1$. Writing $e^{a_n} = e^a \cdot e^{a_n - a} = e^a \cdot e^{x_n}$ and multiplying by the constant $e^a$ (Theorem 12(b)), we obtain
    $$\lim_{n\to\infty} e^{a_n} = e^a \cdot \lim_{n\to\infty} e^{x_n} = e^a \cdot 1 = e^a. \quad \blacksquare$$
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q2(b))</div>
  <p><em>"This part was not well done. One can show firstly that exp(x_n)->1 if x_n->0. Then pass to the more general case."</em></p>
</div>`,
          solutionZh: String.raw`<p>下面分两步给出完全不循环论证的初等证明，仅用到 $e^x$ 的单调性、指数运算法则 $e^{x+y} = e^x e^y$、上界 $e \le 4$（定理 15，第 22 页）以及伯努利不等式（第 22 页）。</p>
<ol>
  <li><strong>第一步——先证特殊情形 $x_n \to 0 \implies e^{x_n} \to 1$：</strong>
    对任意 $m \in \mathbb{N}$，由伯努利不等式及 $e \le 4$ 得
    $$\left(1 + \frac{3}{m}\right)^m \ge 1 + m \cdot \frac{3}{m} = 4 \ge e > 1.$$
    两边开正 $m$ 次方（引理 2，第 14 页）得 $1 < e^{1/m} \le 1 + \frac{3}{m}$；取倒数（定理 5(e)）得
    $$1 > e^{-1/m} \ge \frac{1}{1 + 3/m} = 1 - \frac{3}{m + 3} > 1 - \frac{3}{m}.$$
    现设 $x_n \to 0$，任给 $\varepsilon > 0$。由阿基米德性质（定理 6）取定正整数 $m > \frac{3}{\varepsilon}$（使 $\frac{3}{m} < \varepsilon$）。因 $x_n \to 0$，对正数 $\frac{1}{m} > 0$ 存在 $N \in \mathbb{N}$，使得对一切 $n \ge N$ 均有 $-\frac{1}{m} < x_n < \frac{1}{m}$。由 $e^x$ 的单调递增性，对一切 $n \ge N$ 有
    $$1 - \varepsilon < 1 - \frac{3}{m} < e^{-1/m} < e^{x_n} < e^{1/m} \le 1 + \frac{3}{m} < 1 + \varepsilon \implies |e^{x_n} - 1| < \varepsilon.$$
    因此 $\lim_{n\to\infty} e^{x_n} = 1$。
    <em>（也可直接引用例 25 后注记 $b^{1/m} \to 1$（取 $b = e$）及商法则得 $e^{\pm 1/m} \to 1$，再取 $m$ 使 $1 - \varepsilon < e^{-1/m} < e^{1/m} < 1 + \varepsilon$。）</em>
  </li>
  <li><strong>第二步——推广到一般情形 $a_n \to a$：</strong>令 $x_n := a_n - a$，则 $x_n \to 0$，由第一步知 $e^{x_n} \to 1$。利用 $e^{a_n} = e^a \cdot e^{a_n - a} = e^a \cdot e^{x_n}$ 及常数倍极限法则（定理 12(b)）立得
    $$\lim_{n\to\infty} e^{a_n} = e^a \cdot \lim_{n\to\infty} e^{x_n} = e^a \cdot 1 = e^a. \quad \blacksquare$$
  </li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q2(b))</div>
  <p><em>“本小题整体答得不好。可以先证明当 $x_n \to 0$ 时 $\exp(x_n) \to 1$，再过渡到一般情形。”</em></p>
</div>`
        },
        {
          qNum: "Q2(c)",
          topicEn: "[Ch 3 · Stolz Theorem & Lemma 4] Harmonic Sum Asymptotic (1/ln n) * sum(1/k) -> 1",
          topicZh: "[Ch 3 · Stolz 定理与引理 4] 调和和渐近极限 (1/ln n) * sum(1/k) = 1",
          marks: "4 marks",
          questionEn: String.raw`<p><strong>2. (c)</strong> Compute the limit of the following sequence:</p>
$$\left(\frac{1}{\ln n} \sum_{k=1}^{n} \frac{1}{k}\right)_{n \ge 2}.$$
<p><code>[4]</code></p>`,
          questionZh: String.raw`<p><strong>2. (c)</strong> 计算下列数列的极限：</p>
$$\left(\frac{1}{\ln n} \sum_{k=1}^{n} \frac{1}{k}\right)_{n \ge 2}.$$
<p><code>[4]</code></p>`,
          solutionEn: String.raw`<p>We apply the <strong>Stolz Theorem (Theorem 16, p. 23)</strong> together with the logarithmic inequality <strong>Lemma 4 (p. 22)</strong>.</p>
<ol>
  <li><strong>Set up Stolz Theorem:</strong> For $n \ge 2$, define $x_n := \sum_{k=1}^{n} \frac{1}{k}$ and $y_n := \ln n$. Check the hypotheses of Theorem 16: $\{y_n\} = \{\ln n\}_{n\ge 2}$ is strictly increasing and diverges to $\infty$ as $n \to \infty$.</li>
  <li><strong>Form the difference quotient:</strong>
    $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\frac{1}{n+1}}{\ln(n+1) - \ln n} = \frac{\frac{1}{n+1}}{\ln\left(1 + \frac{1}{n}\right)}.$$
  </li>
  <li><strong>Evaluate the limit via Lemma 4 and the Sandwich Theorem:</strong> By <strong>Lemma 4</strong> (p. 22), for every $n \in \mathbb{N}$,
    $$\frac{1}{n+1} < \ln\left(1 + \frac{1}{n}\right) < \frac{1}{n}.$$
    Taking reciprocals and multiplying by $\frac{1}{n+1} > 0$ gives
    $$\frac{n}{n+1} < \frac{\frac{1}{n+1}}{\ln\left(1 + \frac{1}{n}\right)} < 1.$$
    Since $\lim_{n\to\infty} \frac{n}{n+1} = 1$, the <strong>Sandwich Theorem (Theorem 13)</strong> yields $\lim_{n\to\infty} \frac{x_{n+1} - x_n}{y_{n+1} - y_n} = 1$.
  </li>
  <li><strong>Conclude by Theorem 16 (Stolz Theorem):</strong>
    $$\lim_{n\to\infty} \frac{1}{\ln n} \sum_{k=1}^{n} \frac{1}{k} = \lim_{n\to\infty} \frac{x_n}{y_n} = 1.$$
  </li>
</ol>
<p><strong>Answer:</strong> $1$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q2(c))</div>
  <p><em>"This part is about the Stolz theorem. Some students did not recognize this or forgot this theorem."</em></p>
</div>`,
          solutionZh: String.raw`<p>联合使用<strong>施托尔茨定理（Stolz 定理，定理 16，第 23 页）</strong>与对数不等式<strong>引理 4（第 22 页）</strong>求解。</p>
<ol>
  <li><strong>构造 Stolz 定理的分式：</strong>对 $n \ge 2$，令 $x_n := \sum_{k=1}^{n} \frac{1}{k}$，$y_n := \ln n$。检验前提：$\{y_n\} = \{\ln n\}_{n\ge 2}$ 严格递增且当 $n \to \infty$ 时发散到 $+\infty$。</li>
  <li><strong>计算差分商：</strong>
    $$\frac{x_{n+1} - x_n}{y_{n+1} - y_n} = \frac{\frac{1}{n+1}}{\ln(n+1) - \ln n} = \frac{\frac{1}{n+1}}{\ln\left(1 + \frac{1}{n}\right)}.$$
  </li>
  <li><strong>用引理 4 与夹逼定理求差分商极限：</strong>由<strong>引理 4</strong>（第 22 页），对一切 $n \in \mathbb{N}$ 有
    $$\frac{1}{n+1} < \ln\left(1 + \frac{1}{n}\right) < \frac{1}{n}.$$
    取倒数再同乘 $\frac{1}{n+1} > 0$，得
    $$\frac{n}{n+1} < \frac{\frac{1}{n+1}}{\ln\left(1 + \frac{1}{n}\right)} < 1.$$
    因 $\lim_{n\to\infty} \frac{n}{n+1} = 1$，由<strong>夹逼定理（定理 13）</strong>得 $\lim_{n\to\infty} \frac{x_{n+1} - x_n}{y_{n+1} - y_n} = 1$。
  </li>
  <li><strong>应用 Stolz 定理（定理 16）得出结论：</strong>
    $$\lim_{n\to\infty} \frac{1}{\ln n} \sum_{k=1}^{n} \frac{1}{k} = \lim_{n\to\infty} \frac{x_n}{y_n} = 1.$$
  </li>
</ol>
<p><strong>结论：</strong>极限为 $1$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q2(c))</div>
  <p><em>“本小题考察 Stolz 定理。部分考生未能识别出适用该定理，或已经忘记了该定理。”</em></p>
</div>`
        },
        {
          qNum: "Q2(d)",
          topicEn: "[Ch 6 · Power Series] Convergence Set of sum_{n=0}^∞ (2^n / (n+1)) x^n",
          topicZh: "[Ch 6 · 幂级数] 求幂级数 sum_{n=0}^∞ (2^n / (n+1)) x^n 的收敛域",
          marks: "8 marks",
          questionEn: String.raw`<p><strong>2. (d)</strong> Find the set of values of $x$ for which the following series is convergent:</p>
$$\sum_{n=0}^{\infty} \frac{2^n}{n + 1} x^n.$$
<p><code>[8]</code></p>`,
          questionZh: String.raw`<p><strong>2. (d)</strong> 求使下列级数收敛的全部 $x$ 值的集合：</p>
$$\sum_{n=0}^{\infty} \frac{2^n}{n + 1} x^n.$$
<p><code>[8]</code></p>`,
          solutionEn: String.raw`<p>Let $a_n := \frac{2^n}{n + 1} > 0$ for all $n \ge 0$.</p>
<ol>
  <li><strong>Step 1 — Radius of convergence $R$:</strong> Using the Ratio Test for power series (<strong>Theorem 40</strong>, p. 43),
    $$\rho = \lim_{n\to\infty} \frac{|a_{n+1}|}{|a_n|} = \lim_{n\to\infty} \frac{2^{n+1}/(n + 2)}{2^n/(n + 1)} = \lim_{n\to\infty} 2 \cdot \frac{n + 1}{n + 2} = 2.$$
    <em>(Equivalently, by the Root Test, Theorem 39: $|a_n|^{1/n} = \frac{2}{(n+1)^{1/n}} \to 2$.)</em> Thus the radius of convergence is
    $$R = \frac{1}{\rho} = \frac{1}{2}.$$
    By Theorem 37 and Remark 5 (p. 42), the series converges (absolutely) for $|x| < \frac{1}{2}$, i.e., $x \in \left(-\frac{1}{2}, \frac{1}{2}\right)$, and diverges for $|x| > \frac{1}{2}$.
  </li>
  <li><strong>Step 2 — Right boundary point $x = \frac{1}{2}$:</strong> Substituting $x = \frac{1}{2}$ gives
    $$\sum_{n=0}^{\infty} \frac{2^n}{n + 1}\left(\frac{1}{2}\right)^n = \sum_{n=0}^{\infty} \frac{1}{n + 1} = \sum_{m=1}^{\infty} \frac{1}{m},$$
    which is the harmonic series and <strong>diverges</strong> (Example 36, p. 31).
  </li>
  <li><strong>Step 3 — Left boundary point $x = -\frac{1}{2}$:</strong> Substituting $x = -\frac{1}{2}$ gives
    $$\sum_{n=0}^{\infty} \frac{2^n}{n + 1}\left(-\frac{1}{2}\right)^n = \sum_{n=0}^{\infty} \frac{(-1)^n}{n + 1} = \sum_{m=1}^{\infty} \frac{(-1)^{m-1}}{m},$$
    which is the alternating harmonic series. Since $\frac{1}{m} > 0$ is strictly decreasing and tends to $0$, it <strong>converges</strong> (conditionally, to $\ln 2$) by the Leibniz Alternating Series Test (Theorem 35 / Example 37).
  </li>
</ol>
<p><strong>Answer:</strong> The set of values of $x$ for which the series converges is $S = \left[-\frac{1}{2}, \frac{1}{2}\right)$.</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q2(d))</div>
  <p><em>"This part is about power series. Firstly, one should work out the radius of convergence using standard test, and then check the boundary points. A few students had problems with computing the radius of convergence. Otherwise, this part was well done."</em></p>
</div>`,
          solutionZh: String.raw`<p>记系数 $a_n := \frac{2^n}{n + 1} > 0$（$n \ge 0$）。</p>
<ol>
  <li><strong>第一步——求收敛半径 $R$：</strong>由幂级数比值公式（<strong>定理 40</strong>，第 43 页），
    $$\rho = \lim_{n\to\infty} \frac{|a_{n+1}|}{|a_n|} = \lim_{n\to\infty} \frac{2^{n+1}/(n + 2)}{2^n/(n + 1)} = \lim_{n\to\infty} 2 \cdot \frac{n + 1}{n + 2} = 2.$$
    <em>（亦可用根值公式定理 39：$|a_n|^{1/n} = \frac{2}{(n+1)^{1/n}} \to 2$。）</em>因此收敛半径为
    $$R = \frac{1}{\rho} = \frac{1}{2}.$$
    由定理 37 与注 5（第 42 页），级数在 $\left(-\frac{1}{2}, \frac{1}{2}\right)$ 上绝对收敛，在 $|x| > \frac{1}{2}$ 处发散。
  </li>
  <li><strong>第二步——检验右端点 $x = \frac{1}{2}$：</strong>代入得
    $$\sum_{n=0}^{\infty} \frac{2^n}{n + 1}\left(\frac{1}{2}\right)^n = \sum_{n=0}^{\infty} \frac{1}{n + 1} = \sum_{m=1}^{\infty} \frac{1}{m},$$
    这是调和级数，故<strong>发散</strong>（例 36，第 31 页）。
  </li>
  <li><strong>第三步——检验左端点 $x = -\frac{1}{2}$：</strong>代入得
    $$\sum_{n=0}^{\infty} \frac{2^n}{n + 1}\left(-\frac{1}{2}\right)^n = \sum_{n=0}^{\infty} \frac{(-1)^n}{n + 1} = \sum_{m=1}^{\infty} \frac{(-1)^{m-1}}{m},$$
    这是交错调和级数，因 $\frac{1}{m}$ 递减趋于 $0$，由莱布尼茨交错级数判别法（定理 35 / 例 37）知其<strong>收敛</strong>（条件收敛，和为 $\ln 2$）。
  </li>
</ol>
<p><strong>结论：</strong>使级数收敛的 $x$ 的集合（收敛域）为 $S = \left[-\frac{1}{2}, \frac{1}{2}\right)$。</p>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q2(d))</div>
  <p><em>“本小题考察幂级数。应先用标准判别法求出收敛半径，再逐一检验两个边界点。少数考生在计算收敛半径时出了错，除此之外本题完成得很好。”</em></p>
</div>`
        },
        {
          qNum: "Q2(e)",
          topicEn: "[Ch 3 · Cauchy Sequences] Disproving |a_{n+1} - a_n| -> 0 Implies Cauchy",
          topicZh: "[Ch 3 · 柯西列] 反驳“相邻项之差趋零即为柯西列”的常见误区",
          marks: "3 marks",
          questionEn: String.raw`<p><strong>2. (e)</strong> One student claims that a sequence $(a_n)$ of real numbers is a Cauchy sequence if for each $\varepsilon > 0$, there is some integer $N \ge 1$ such that $|a_{n+1} - a_n| < \varepsilon$ for all $n \ge N$.</p>
<p>Give a proof or a counterexample for this claim. <code>[3]</code></p>`,
          questionZh: String.raw`<p><strong>2. (e)</strong> 某位同学声称：若实数列 $(a_n)$ 满足对任意 $\varepsilon > 0$ 存在整数 $N \ge 1$ 使得对一切 $n \ge N$ 均有 $|a_{n+1} - a_n| < \varepsilon$，则 $(a_n)$ 是柯西列。</p>
<p>请给出该命题的证明或一个反例。<code>[3]</code></p>`,
          solutionEn: String.raw`<p><strong>The claim is FALSE.</strong> A Cauchy sequence requires $|a_m - a_n| < \varepsilon$ for <em>all</em> $m, n \ge N$ simultaneously (<strong>Theorem 20</strong>, p. 25), not merely consecutive indices $m = n + 1$.</p>
<ol>
  <li><strong>Counterexample 1 (Harmonic partial sums):</strong> Define $a_n := \sum_{k=1}^{n} \frac{1}{k}$ for $n \in \mathbb{N}$.
    <ul>
      <li><em>Satisfies the student's condition:</em> $|a_{n+1} - a_n| = \frac{1}{n + 1} \to 0$, so for any $\varepsilon > 0$, choosing $N := \left[\frac{1}{\varepsilon}\right] + 1$ guarantees $|a_{n+1} - a_n| < \varepsilon$ for all $n \ge N$.</li>
      <li><em>Not a Cauchy sequence:</em> For every $n \in \mathbb{N}$,
        $$|a_{2n} - a_n| = \sum_{k=n+1}^{2n} \frac{1}{k} \ge \sum_{k=n+1}^{2n} \frac{1}{2n} = n \cdot \frac{1}{2n} = \frac{1}{2}.$$
        Thus for $\varepsilon = \frac{1}{2}$ no $N$ can make $|a_m - a_n| < \frac{1}{2}$ for all $m, n \ge N$ (equivalently, $(a_n)$ is unbounded by Example 20, hence divergent, hence not Cauchy by Theorem 20).</li>
    </ul>
  </li>
  <li><strong>Counterexample 2 (Square root sequence):</strong> Take $a_n := \sqrt{n}$. Then $|a_{n+1} - a_n| = \sqrt{n+1} - \sqrt{n} = \frac{1}{\sqrt{n+1} + \sqrt{n}} < \frac{1}{2\sqrt{n}} \to 0$, yet $(\sqrt{n})$ diverges to $\infty$ (unbounded), so it is not Cauchy.</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q2(e))</div>
  <p><em>"This question was well done, about the definition of a Cauchy sequence."</em></p>
</div>`,
          solutionZh: String.raw`<p><strong>该命题为假（FALSE）。</strong>柯西列（<strong>定理 20</strong>，第 25 页）要求对<strong>任意</strong> $m, n \ge N$ 均有 $|a_m - a_n| < \varepsilon$，仅仅控制相邻项（$m = n + 1$）远远不够。</p>
<ol>
  <li><strong>反例一（调和级数部分和）：</strong>令 $a_n := \sum_{k=1}^{n} \frac{1}{k}$（$n \in \mathbb{N}$）。
    <ul>
      <li><em>满足题中条件：</em>$|a_{n+1} - a_n| = \frac{1}{n + 1} \to 0$，故对任给 $\varepsilon > 0$，取 $N := \left[\frac{1}{\varepsilon}\right] + 1$ 即有对一切 $n \ge N$ 满足 $|a_{n+1} - a_n| < \varepsilon$。</li>
      <li><em>不是柯西列：</em>对任意 $n \in \mathbb{N}$，
        $$|a_{2n} - a_n| = \sum_{k=n+1}^{2n} \frac{1}{k} \ge \sum_{k=n+1}^{2n} \frac{1}{2n} = \frac{1}{2},$$
        故取 $\varepsilon = \frac{1}{2}$ 时不存在满足柯西条件的 $N$（亦可直接指出由例 20 知 $(a_n)$ 无界发散，故由定理 20 不是柯西列）。</li>
    </ul>
  </li>
  <li><strong>反例二（平方根数列）：</strong>取 $a_n := \sqrt{n}$，有 $|a_{n+1} - a_n| = \frac{1}{\sqrt{n+1}+\sqrt{n}} < \frac{1}{2\sqrt{n}} \to 0$，但 $\sqrt{n} \to \infty$ 无界，故不是柯西列。</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q2(e))</div>
  <p><em>“本小题考察柯西列的定义，考生整体完成得很好。”</em></p>
</div>`
        },
        {
          qNum: "Q2(f)",
          topicEn: "[Ch 1 & Ch 3 · Monotone Convergence Theorem Proof] Direct Proof from Completeness Axiom",
          topicZh: "[Ch 1 & Ch 3 · 单调收敛定理证明] 由确界原理直接证明单调有界数列收敛",
          marks: "2 marks",
          questionEn: String.raw`<p><strong>2. (f)</strong> Prove that, if a sequence $(a_n)$ of real numbers is increasing and is bounded above, then $(a_n)$ converges to some real number $a$ as $n \to \infty$. <code>[2]</code></p>`,
          questionZh: String.raw`<p><strong>2. (f)</strong> 证明：若实数列 $(a_n)$ 递增且有上界，则当 $n \to \infty$ 时 $(a_n)$ 收敛于某个实数 $a$。<code>[2]</code></p>`,
          solutionEn: String.raw`<p>This asks to <strong>prove</strong> the Monotone Convergence Theorem (<strong>Theorem 14</strong>, p. 21) directly from the <strong>Least Upper Bound Property of $\mathbb{R}$ (Definition 12)</strong> — citing MCT itself earns zero marks.</p>
<ol>
  <li>Consider the range set $E := \{a_n : n \in \mathbb{N}\} \subseteq \mathbb{R}$. Since $a_1 \in E$, $E$ is nonempty; by hypothesis, $E$ is bounded above.</li>
  <li>By the <strong>Least Upper Bound Property (Completeness Axiom)</strong> of $\mathbb{R}$ (Definition 12, p. 11), $a := \sup E \in \mathbb{R}$ exists.</li>
  <li>We prove $\lim_{n\to\infty} a_n = a$. Let any $\varepsilon > 0$ be given. Since $a - \varepsilon < a = \sup E$, by Definition 6 (p. 7) the number $a - \varepsilon$ is <em>not</em> an upper bound of $E$. Hence there exists an index $N \in \mathbb{N}$ such that
    $$a_N > a - \varepsilon.$$
  </li>
  <li>Because $(a_n)$ is increasing and $a = \sup E$ is an upper bound of $E$, for every $n \ge N$ we have
    $$a - \varepsilon < a_N \le a_n \le a < a + \varepsilon \implies |a_n - a| < \varepsilon.$$
  </li>
  <li>Therefore, by Definition 13, $(a_n)$ converges to $a = \sup\{a_n : n \in \mathbb{N}\}$ as $n \to \infty$. $\blacksquare$</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">Official 2023–24 Examiner Feedback (Q2(f))</div>
  <p><em>"Many students referred to the monotone convergence theorem, but this is exactly what was required to be proved. The proof of that result was needed to gain marks."</em></p>
</div>`,
          solutionZh: String.raw`<p>本题要求直接从实数的<strong>确界原理（完备性公理，定义 12）</strong>出发<strong>证明</strong>单调收敛定理（<strong>定理 14</strong>，第 21 页）；若仅回答“由单调收敛定理即得”属于循环论证，无法得分。</p>
<ol>
  <li>考察值域集合 $E := \{a_n : n \in \mathbb{N}\} \subseteq \mathbb{R}$。因 $a_1 \in E$ 故 $E$ 非空，又由题设 $E$ 有上界。</li>
  <li>由实数域 $\mathbb{R}$ 的<strong>确界原理（上确界性质，定义 12，第 11 页）</strong>，$a := \sup E \in \mathbb{R}$ 存在。</li>
  <li>下面验证 $\lim_{n\to\infty} a_n = a$。任给 $\varepsilon > 0$。由于 $a - \varepsilon < a = \sup E$，根据上确界定义（定义 6，第 7 页），$a - \varepsilon$ <em>不是</em> $E$ 的上界，因此存在正整数 $N \in \mathbb{N}$ 使得
    $$a_N > a - \varepsilon.$$
  </li>
  <li>结合 $(a_n)$ 递增以及 $a = \sup E$ 是 $E$ 的上界，对一切 $n \ge N$ 均有
    $$a - \varepsilon < a_N \le a_n \le a < a + \varepsilon \implies |a_n - a| < \varepsilon.$$
  </li>
  <li>由定义 13，当 $n \to \infty$ 时 $(a_n)$ 收敛于 $a = \sup\{a_n : n \in \mathbb{N}\}$。$\blacksquare$</li>
</ol>
<div class="concept-note-box" style="border-left-color: var(--accent-amber); background: var(--bg-intuition);">
  <div class="hint-box-title">2023–24 官方考官评卷反馈 (Q2(f))</div>
  <p><em>“许多考生直接引用了单调收敛定理，但这恰恰就是本题要求证明的结论。必须写出该定理本身的证明才能得分。”</em></p>
</div>`
        }
      ]
    }
  ]
};

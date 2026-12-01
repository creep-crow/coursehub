/* Course: sas | ch5_series_tests.js — Chapter 5: Infinite Series II — Convergence Tests & Strategy (Notes Sec. 3.6.1–3.6.4 + Integral Test Companion) */
CourseHub.data("sas").ch5 = {
  id: "ch5",
  number: "Chapter 5 · Notes 3.6",
  titleEn: "Infinite Series II — Convergence Tests & Strategy",
  titleZh: "第 5 章：级数敛散性判别法精讲与综合策略",
  subtitleEn: "d'Alembert & Ratio tests, Cauchy & Root tests (and why Root strictly dominates Ratio via Lemma 5), Leibniz Alternating Series Test (with corrected proof and non-monotone counterexamples), Cauchy Condensation Test & logarithmic scales, plus the exam-accepted Integral Test companion and 3-way classification strategy.",
  subtitleZh: "达朗贝尔与比值判别法、柯西与根值判别法（及由引理 5 得出的根值强于比值）、莱布尼茨交错级数判别法（修正讲义原稿笔误并附非单调反例）、柯西凝聚判别法与对数尺度级数，以及考试认可的积分判别法对照与绝对/条件收敛/发散三分类实战流程。",
  examWeight: "必考主阵地 · 2023–26 三年真题共占 27/150 分（每年稳定考查 3–4 道判别题）",
  keyTakeaways: [
    {
      en: "Ratio Test (Theorems 31–32) excels on factorials and products, while Root Test (Theorems 33–34) excels on $n$th powers and strictly dominates Ratio Test via Lemma 5 ($\\liminf \\frac{a_{n+1}}{a_n} \\le \\liminf a_n^{1/n} \\le \\limsup a_n^{1/n} \\le \\limsup \\frac{a_{n+1}}{a_n}$). In both tests, $l < 1$ implies absolute convergence, $l > 1$ implies divergence (never conditional convergence), and $l = 1$ is inconclusive.",
      zh: "比值判别法（定理 31–32）擅长处理阶乘与连乘积，根值判别法（定理 33–34）擅长处理 $n$ 次幂；由引理 5（$\\liminf \\frac{a_{n+1}}{a_n} \\le \\liminf a_n^{1/n} \\le \\limsup a_n^{1/n} \\le \\limsup \\frac{a_{n+1}}{a_n}$），根值判别法严格强于比值判别法。两者在 $l < 1$ 时判绝对收敛、$l > 1$ 时判发散（绝非条件收敛）、$l = 1$ 时均失效。"
    },
    {
      en: "Leibniz's Alternating Series Test (Theorem 35) proves convergence of $\\sum (-1)^{k-1} a_k$ only when $\\{a_k\\}$ is BOTH nonincreasing AND converges to $0$ (which automatically forces $a_k \\ge 0$). Its proof brackets the sum between nondecreasing $\\{s_{2n}\\}$ and nonincreasing $\\{s_{2n-1}\\}$ with $s_{2n} - s_{2n-1} = -a_{2n} \\to 0$ (correcting two printed typos on Notes p. 39).",
      zh: "莱布尼茨交错级数判别法（定理 35）要求 $\\{a_k\\}$ 同时满足非增且 $a_k \\to 0$（由此自动推出 $a_k \\ge 0$），缺一不可。其严格证明利用非减子列 $\\{s_{2n}\\}$ 与非增子列 $\\{s_{2n-1}\\}$ 夹逼且 $s_{2n} - s_{2n-1} = -a_{2n} \\to 0$（修正了讲义第 39 页的两处印刷笔误）。"
    },
    {
      en: "Cauchy Condensation Test (Theorem 36) states that for a nonincreasing nonnegative sequence $\\{a_k\\}$, $\\sum a_k$ converges iff $\\sum 2^k a_{2^k}$ converges. It reduces logarithmic series $\\sum_{k=2}^\\infty \\frac{1}{k(\\ln k)^p}$ directly to $p$-harmonic series ($p > 1$ converges, $p \\le 1$ diverges), matching the exam-accepted Integral Test companion cited in the 2025–26 Q2(c) feedback.",
      zh: "柯西凝聚判别法（定理 36）指出：对非增非负数列 $\\{a_k\\}$，$\\sum a_k$ 与 $\\sum 2^k a_{2^k}$ 同敛散。它能直接将对数尺度级数 $\\sum_{k=2}^\\infty \\frac{1}{k(\\ln k)^p}$ 化归为 $p$-调和级数（$p > 1$ 收敛，$p \\le 1$ 发散），与 2025–26 真题 Q2(c) 考官反馈认可的积分判别法互为补充。"
    },
    {
      en: "For any 3-way exam classification (absolutely convergent / conditionally convergent / divergent), always run the Null Test first (do not forget $n^{1/n} \\to 1$ as warned in 2024–25 Q2(d)), next test $\\sum |a_k|$ for absolute convergence, and only if $\\sum |a_k|$ diverges test $\\sum a_k$ itself via Leibniz.",
      zh: "面对“绝对收敛 / 条件收敛 / 发散”三分类真题，固定按三步走：先做项趋零判别法（牢记 $n^{1/n} \\to 1$，避开 2024–25 Q2(d) 失分陷阱）；再判 $\\sum |a_k|$ 是否绝对收敛；仅当 $\\sum |a_k|$ 发散时，再检验原级数是否满足莱布尼茨条件以判条件收敛。"
    },
    {
      en: "Examiner rigor rule: informal growth assertions like '$n!$ grows much faster than $1000^n$' earn zero marks (2024–25 Q2(e)), and unequal sub-series sums never prove divergence (2025–26 Q2(b), counterexample $a_n = (1/2)^n$). Always verify test hypotheses explicitly (positivity, monotonicity, nonnegativity) and state the exact theorem applied.",
      zh: "考场得分底线：诸如“$n!$ 比 $1000^n$ 增长快得多”的口头断言过于松散不给分（2024–25 Q2(e)）；用两个子级数之和不相等来证发散属于逻辑谬误（2025–26 Q2(b)，反例 $a_n = (1/2)^n$）。动笔必写明所用判别法名称并逐条核验前提（正项、非负、非增等）。"
    }
  ],
  sections: [
    {
      id: "3.6.1",
      titleEn: "3.6.1 d'Alembert Test & Ratio Test (Notes p. 37)",
      titleZh: "3.6.1 达朗贝尔判别法与比值判别法（讲义 p. 37）",
      intuition: {
        en: String.raw`<p>How can we test a positive series $\sum_{n=1}^\infty a_n$ containing factorials like $\frac{(k!)^2}{(2k)!}$ or mixed exponentials like $\frac{1000^n}{n!}$ without guessing a comparison series from scratch? Look at the local decay factor between consecutive terms, $\frac{a_{n+1}}{a_n}$: in a geometric series $\sum r^n$, this ratio is literally the constant $r$, which decides convergence via $|r| < 1$ versus $|r| \ge 1$.</p>
        <p>The d'Alembert and Ratio tests turn that geometric benchmark into a universal machine. If from some index $N$ onward every step shrinks the term by at least a fixed factor $l < 1$, then the tail of $\sum a_n$ sits underneath a convergent geometric series $a_N \sum l^k$. Conversely, if the consecutive ratio stays $\ge 1$ eventually, the terms stop shrinking toward zero and the series must diverge.</p>`,
        zh: String.raw`<p>面对含有阶乘或指数的复杂正项级数（例如 $\sum \frac{(k!)^2}{(2k)!}$ 或 $\sum \frac{1000^n}{n!}$），直接硬找一个可比较的已知级数往往很费力。不妨换个视角，观察相邻两项的“局部缩放倍率” $\frac{a_{n+1}}{a_n}$：对于等比级数 $\sum r^n$，这个比值恒等于公比 $r$，而 $r < 1$ 还是 $r \ge 1$ 直接决定了等比级数的生死。</p>
        <p>达朗贝尔判别法（d'Alembert test）与比值判别法（ratio test）正是把等比级数改造成了自动标尺。只要从某一项 $N$ 起，每往后走一步项值至少按某个固定公比 $l < 1$ 衰减，级数尾巴就被压在收敛等比级数 $a_N \sum l^k$ 下面；反之，若比值从某处起恒 $\ge 1$，项值不再缩小甚至递增，通项连趋于 $0$ 都做不到，级数必然发散。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 31 (d'Alembert Test) & Theorem 32 (Ratio Test)",
          labelZh: "定理 31（达朗贝尔判别法）与定理 32（比值判别法）",
          contentEn: String.raw`<p><strong>Theorem 31 (d'Alembert, Notes p. 37):</strong> Consider $\sum_{n=1}^\infty a_n$ with <strong>$a_n > 0$ for all $n \ge 1$</strong>.</p>
          <ul>
            <li><strong>(a)</strong> If there exist $N \ge 1$ and a constant $l \in (0, 1)$ such that $\frac{a_{n+1}}{a_n} \le l$ for all $n \ge N$, then $\sum_{n=1}^\infty a_n$ converges.</li>
            <li><strong>(b)</strong> If there exists $N \ge 1$ such that $\frac{a_{n+1}}{a_n} \ge 1$ for all $n \ge N$, then $\sum_{n=1}^\infty a_n$ diverges.</li>
          </ul>
          <p><strong>Theorem 32 (Ratio Test, Notes p. 37):</strong> Suppose $a_k > 0$ for all $k \ge 1$ and the limit exists in $[0, \infty]$:
          $$\lim_{k\to\infty} \frac{a_{k+1}}{a_k} = l \qquad (\text{here } l \text{ is allowed to be } \infty).$$
          </p>
          <ul>
            <li><strong>(a)</strong> If $l < 1$, then $\sum_{k=1}^\infty a_k$ converges.</li>
            <li><strong>(b)</strong> If $l > 1$, then $\sum_{k=1}^\infty a_k$ diverges.</li>
            <li><strong>Boundary $l = 1$:</strong> The test is <strong>inconclusive</strong> — the series may converge or diverge.</li>
          </ul>
          <p><strong>Absolute-Value Extension for General Series $\sum a_k$ ($a_k \neq 0$):</strong> Applying Theorem 32 to $\sum |a_k|$ with $\lim_{k\to\infty}\left|\frac{a_{k+1}}{a_k}\right| = l$ gives: if $l < 1$, then $\sum a_k$ <em>converges absolutely</em> (hence converges by Theorem 27); if $l > 1$, then $|a_{k+1}| \ge |a_k|$ eventually so $|a_k| \ge |a_N| > 0$, hence $a_k \not\to 0$ and $\sum a_k$ <em>diverges</em> by the Null Test (never conditionally convergent!).</p>`,
          contentZh: String.raw`<p><strong>定理 31（达朗贝尔判别法 / d'Alembert test，讲义 p. 37）：</strong> 设级数 $\sum_{n=1}^\infty a_n$ 满足对一切 $n \ge 1$ 有 <strong>$a_n > 0$</strong>。</p>
          <ul>
            <li><strong>(a)</strong> 若存在 $N \ge 1$ 及常数 $l \in (0, 1)$，使得对所有 $n \ge N$ 都有 $\frac{a_{n+1}}{a_n} \le l$，则 $\sum_{n=1}^\infty a_n$ 收敛。</li>
            <li><strong>(b)</strong> 若存在 $N \ge 1$，使得对所有 $n \ge N$ 都有 $\frac{a_{n+1}}{a_n} \ge 1$，则 $\sum_{n=1}^\infty a_n$ 发散。</li>
          </ul>
          <p><strong>定理 32（比值判别法 / Ratio test，讲义 p. 37）：</strong> 设 $\sum_{k=1}^\infty a_k$ 各项严格为正（$a_k > 0$），且极限（允许为 $\infty$）存在：
          $$\lim_{k\to\infty} \frac{a_{k+1}}{a_k} = l \in [0, \infty].$$
          </p>
          <ul>
            <li><strong>(a)</strong> 若 $l < 1$，则级数收敛。</li>
            <li><strong>(b)</strong> 若 $l > 1$，则级数发散。</li>
            <li><strong>临界情形 $l = 1$：</strong> 判别法<strong>失效（inconclusive）</strong>，级数可能收敛也可能发散。</li>
          </ul>
          <p><strong>推广至一般项级数 $\sum a_k$（$a_k \neq 0$）：</strong> 对 $\sum |a_k|$ 考察 $l = \lim_{k\to\infty}\left|\frac{a_{k+1}}{a_k}\right|$。若 $l < 1$，则 $\sum a_k$ <em>绝对收敛</em>（由定理 27 必收敛）；若 $l > 1$，则充分大后 $|a_{k+1}| \ge |a_k| \ge \dots \ge |a_N| > 0$，通项 $a_k \not\to 0$，由项趋零判别法知原级数直接<em>发散</em>（绝不可能是条件收敛！）。</p>`,
          noteEn: String.raw`<strong>Why we need it, what it excludes, and the classic trap:</strong> We need Theorems 31–32 whenever $a_k$ contains factorials ($k!$), binomial coefficients, or $c^k$ so that adjacent ratios cancel cleanly. Notice what Theorem 31(a) <em>excludes</em>: requiring only $\frac{a_{n+1}}{a_n} < 1$ for every $n$ is NOT enough—you need a <strong>uniform gap</strong> $\frac{a_{n+1}}{a_n} \le l < 1$ bounded away from $1$! For example, the harmonic series $a_n = \frac{1}{n}$ satisfies $\frac{a_{n+1}}{a_n} = \frac{n}{n+1} < 1$ for every $n \ge 1$, yet $\sup_{n\ge N}\frac{n}{n+1} = 1$, so no $l < 1$ exists and $\sum \frac{1}{n}$ diverges. Also watch strict positivity: if any terms vanish ($a_k = 0$), the ratio $\frac{a_{k+1}}{a_k}$ is undefined unless zeros are dropped first.`,
          noteZh: String.raw`<strong>为什么需要、它排除了什么、最易错在哪里：</strong> 当通项含阶乘 $k!$、组合数或 $c^k$ 时，相邻项做商能大片约分，比值法最为趁手。要看清定理 31(a) <strong>排除了什么</strong>：仅仅逐项满足 $\frac{a_{n+1}}{a_n} < 1$ 是不够的，必须存在与 $1$ 保持固定安全距离的<strong>一致上界</strong> $l \in (0, 1)$！例如调和级数 $a_n = \frac{1}{n}$ 对每个 $n$ 都有 $\frac{a_{n+1}}{a_n} = \frac{n}{n+1} < 1$，但比值无限贴近 $1$，找不到固定 $l < 1$，级数依然发散。此外，比值法要求 $a_k > 0$（一般级数要求 $a_k \neq 0$），若通项有零项须先剔除或改用根值法。`,
          proofEn: String.raw`<p><strong>Proof of Theorem 31 (d'Alembert) and Theorem 32 (Ratio Test):</strong></p>
          <ol>
            <li><strong>Theorem 31(a) (Geometric domination):</strong> Suppose $N \ge 1$ and $l \in (0, 1)$ satisfy $\frac{a_{n+1}}{a_n} \le l$ for all $n \ge N$. By induction on $k \ge 0$, we obtain the tail bound
            $$0 < a_{N+k} \le l^k a_N \qquad (\forall k \ge 0),$$
            since the base case $k = 0$ is $a_N \le a_N$ and the inductive step multiplies $a_{N+k} \le l^k a_N$ by $\frac{a_{N+k+1}}{a_{N+k}} \le l$. Because $l \in (0, 1)$, the geometric series $\sum_{k=0}^\infty a_N l^k$ converges (Example 35). By the Comparison Test (Theorem 23), $\sum_{k=0}^\infty a_{N+k}$ converges, so by tail invariance (Theorem 25), $\sum_{n=1}^\infty a_n$ converges.</li>
            <li><strong>Theorem 31(b) (Constant lower bound):</strong> If $\frac{a_{n+1}}{a_n} \ge 1$ for all $n \ge N$, then $a_{n+1} \ge a_n$ for all $n \ge N$, and by induction $a_{N+k} \ge a_N > 0$ for all $k \ge 0$. Since $\sum_{k=0}^\infty a_N$ diverges (its $m$th partial sum is $m a_N \to \infty$; equivalently $a_n \not\to 0$ fails the Null Test), the Comparison Test (Theorem 23) and Theorem 25 imply that $\sum_{n=1}^\infty a_n$ diverges.</li>
            <li><strong>Theorem 32(a) ($l < 1$):</strong> Because $a_k > 0$, we have $l \ge 0$. Set $\alpha := \frac{l + 1}{2}$, which satisfies $l < \alpha < 1$ and $\alpha \in (0, 1)$ (even when $l = 0$). Applying Definition 13 with $\varepsilon = \alpha - l = \frac{1 - l}{2} > 0$, there exists $N \ge 1$ such that for all $k \ge N$,
            $$\frac{a_{k+1}}{a_k} < l + \varepsilon = \alpha \in (0, 1).$$
            By Theorem 31(a), $\sum_{k=1}^\infty a_k$ converges.</li>
            <li><strong>Theorem 32(b) ($l > 1$):</strong> Consider the two subcases $1 < l < \infty$ and $l = \infty$:
              <ul>
                <li>If $1 < l < \infty$, set $\varepsilon = \frac{l - 1}{2} > 0$. By Definition 13, there exists $N \ge 1$ such that $\frac{a_{k+1}}{a_k} > l - \varepsilon = \frac{l + 1}{2} > 1$ for all $k \ge N$.</li>
                <li>If $l = \infty$, by Definition 14 with $M = 1$, there exists $N \ge 1$ such that $\frac{a_{k+1}}{a_k} > 1$ for all $k \ge N$.</li>
              </ul>
              In both subcases, $\frac{a_{k+1}}{a_k} \ge 1$ for all $k \ge N$, so Theorem 31(b) yields divergence of $\sum_{k=1}^\infty a_k$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 31（达朗贝尔判别法）与定理 32（比值判别法）完整证明：</strong></p>
          <ol>
            <li><strong>证定理 31(a)（等比级数控制尾部）：</strong> 设对一切 $n \ge N$ 有 $\frac{a_{n+1}}{a_n} \le l \in (0, 1)$。对 $k \ge 0$ 施数学归纳法可得尾部上界：
            $$0 < a_{N+k} \le l^k a_N \qquad (\forall k \ge 0)$$
            （$k = 0$ 时显然成立；由 $a_{N+k} \le l^k a_N$ 乘以 $\frac{a_{N+k+1}}{a_{N+k}} \le l$ 即得 $k+1$ 情形）。因 $0 < l < 1$，等比级数 $\sum_{k=0}^\infty a_N l^k$ 收敛（例 35）；由比较判别法（定理 23）知尾级数 $\sum_{k=0}^\infty a_{N+k}$ 收敛，再由去前有限项不改敛散性（定理 25）知 $\sum_{n=1}^\infty a_n$ 收敛。</li>
            <li><strong>证定理 31(b)（正下界破坏趋零）：</strong> 若对一切 $n \ge N$ 有 $\frac{a_{n+1}}{a_n} \ge 1$，则 $a_{n+1} \ge a_n$，归纳得 $a_{N+k} \ge a_N > 0$（$\forall k \ge 0$）。因常数正项级数 $\sum_{k=0}^\infty a_N$ 发散（亦可直接由项趋零判别法：$a_n \not\to 0$），由比较判别法（定理 23）与定理 25 知 $\sum_{n=1}^\infty a_n$ 发散。</li>
            <li><strong>证定理 32(a)（$l < 1$ 归约至定理 31(a)）：</strong> 由 $a_k > 0$ 知 $l \ge 0$。取中点 $\alpha := \frac{l + 1}{2}$，则 $l < \alpha < 1$ 且 $\alpha \in (0, 1)$（即使 $l = 0$ 也有 $\alpha = \frac{1}{2} \in (0,1)$）。对 $\varepsilon = \alpha - l = \frac{1 - l}{2} > 0$ 应用数列极限定义（定义 13），存在 $N \ge 1$ 使一切 $k \ge N$ 满足
            $$\frac{a_{k+1}}{a_k} < l + \varepsilon = \alpha \in (0, 1).$$
            由定理 31(a) 立即得 $\sum_{k=1}^\infty a_k$ 收敛。</li>
            <li><strong>证定理 32(b)（$l > 1$ 分有限与 $\infty$ 两种情形）：</strong>
              <ul>
                <li>若 $1 < l < \infty$，取 $\varepsilon = \frac{l - 1}{2} > 0$，由定义 13 存在 $N \ge 1$ 使 $k \ge N$ 时 $\frac{a_{k+1}}{a_k} > l - \varepsilon = \frac{l + 1}{2} > 1$；</li>
                <li>若 $l = \infty$，由发散至无穷的定义（定义 14）取 $M = 1$，存在 $N \ge 1$ 使 $k \ge N$ 时 $\frac{a_{k+1}}{a_k} > 1$。</li>
              </ul>
              两种情形下皆有 $k \ge N$ 时 $\frac{a_{k+1}}{a_k} \ge 1$，由定理 31(b) 即得 $\sum_{k=1}^\infty a_k$ 发散。 $\square$</li>
          </ol>`
        },
        {
          type: "example",
          labelEn: "Example 42 & Ratio-Test Pitfalls: Factorials, l = 1 Inconclusiveness & Loose Growth Claims",
          labelZh: "例 42 与比值法考场避坑：阶乘约分、l = 1 失效及禁止口头比大小",
          contentEn: String.raw`<p><strong>Example 42 (Notes p. 37):</strong> Show that $\sum_{k=1}^\infty \frac{(k!)^2}{(2k)!}$ converges.</p>
          <p>Let $a_k = \frac{(k!)^2}{(2k)!} > 0$. We compute the ratio of consecutive terms and cancel all factorials via $(k+1)! = (k+1)k!$ and $(2k+2)! = (2k+2)(2k+1)(2k)!$:</p>
          $$\frac{a_{k+1}}{a_k} = \frac{\big((k+1)!\big)^2}{(2k+2)!}\cdot\frac{(2k)!}{(k!)^2} = \frac{(k+1)^2}{(2k+2)(2k+1)} = \frac{k + 1}{2(2k + 1)} = \frac{1 + \frac{1}{k}}{4 + \frac{2}{k}} \xrightarrow{k\to\infty} \frac{1}{4} < 1.$$
          <p>Hence, by the Ratio Test (Theorem 32(a)), $\sum_{k=1}^\infty \frac{(k!)^2}{(2k)!}$ converges. <em>(Notice the algebra trap: replacing $k$ by $k+1$ in $(2k)!$ produces $(2(k+1))! = (2k+2)!$, NOT $(2k+1)!$!)</em></p>
          <p><strong>Examiner Feedback Pitfall — Common Error $\to$ Why Wrong $\to$ Correct Method (2024–25 Q2(e)):</strong></p>
          <ul>
            <li><strong>Problem:</strong> Decide with justification whether $\sum_{n=1}^\infty \frac{1000^n}{n!}$ converges.</li>
            <li><strong>Common Error:</strong> Writing only <em>"$n!$ grows much faster than $1000^n$, so the series converges"</em>.</li>
            <li><strong>Why It Gets 0 Marks:</strong> The 2024–25 Examiner Feedback states explicitly: <em>"some students lost marks by just referring to that $n!$ grows much faster than $1000^n$. This statement is too loose for getting marks here."</em> Showing $a_n \to 0$ (even rigorously via Example 26(v)) only checks the necessary condition, NEVER convergence of a series!</li>
            <li><strong>Correct Write-up:</strong> Let $a_n = \frac{1000^n}{n!} > 0$. Compute the consecutive ratio:
            $$\frac{a_{n+1}}{a_n} = \frac{1000^{n+1}}{(n+1)!}\cdot\frac{n!}{1000^n} = \frac{1000}{n + 1} \xrightarrow{n\to\infty} 0 < 1.$$
            By the Ratio Test (Theorem 32(a)), $\sum_{n=1}^\infty \frac{1000^n}{n!}$ converges.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>例 42（讲义 p. 37）：</strong> 证明级数 $\sum_{k=1}^\infty \frac{(k!)^2}{(2k)!}$ 收敛。</p>
          <p>令 $a_k = \frac{(k!)^2}{(2k)!} > 0$。利用 $(k+1)! = (k+1)k!$ 与 $(2k+2)! = (2k+2)(2k+1)(2k)!$ 化简相邻项之比：</p>
          $$\frac{a_{k+1}}{a_k} = \frac{\big((k+1)!\big)^2}{(2k+2)!}\cdot\frac{(2k)!}{(k!)^2} = \frac{(k+1)^2}{(2k+2)(2k+1)} = \frac{k + 1}{2(2k + 1)} = \frac{1 + \frac{1}{k}}{4 + \frac{2}{k}} \xrightarrow{k\to\infty} \frac{1}{4} < 1.$$
          <p>由比值判别法（定理 32(a)），该级数收敛。<em>（注意下标替换陷阱：将 $(2k)!$ 中的 $k$ 换成 $k+1$ 得到的是 $(2(k+1))! = (2k+2)!$，而非 $(2k+1)!$！）</em></p>
          <p><strong>考官反馈典型错题诊断 —— 常见错误 $\to$ 为什么错 $\to$ 正确写法（2024–25 Q2(e)）：</strong></p>
          <ul>
            <li><strong>真题原题：</strong> 判断级数 $\sum_{n=1}^\infty \frac{1000^n}{n!}$ 是否收敛并证明。</li>
            <li><strong>常见错误写法：</strong> 只写“因为 $n!$ 比 $1000^n$ 增长快得多，所以级数收敛”。</li>
            <li><strong>为什么错（考官原话扣分点）：</strong> 2024–25 考官反馈明确指出 <em>“This statement is too loose for getting marks here.”</em> 一方面口头比快慢缺乏量化证明，另一方面即便严格证出 $\frac{1000^n}{n!} \to 0$（例 26(v)），那也只是级数收敛的必要条件，绝不能推出级数收敛！</li>
            <li><strong>满分规范写法：</strong> 设 $a_n = \frac{1000^n}{n!} > 0$，计算相邻项比值：
            $$\frac{a_{n+1}}{a_n} = \frac{1000^{n+1}}{(n+1)!}\cdot\frac{n!}{1000^n} = \frac{1000}{n + 1} \xrightarrow{n\to\infty} 0 < 1.$$
            由比值判别法（定理 32(a)），$\sum_{n=1}^\infty \frac{1000^n}{n!}$ 收敛。</li>
          </ul>`,
          noteEn: String.raw`<strong>Why $l = 1$ always fails on rational/algebraic terms:</strong> Whenever $a_k$ is a rational function of $k$ (such as $\frac{1}{k}$, $\frac{1}{k^2}$, or $\frac{k+3}{k^3+1}$), $\frac{a_{k+1}}{a_k} \to 1$ automatically—so do not waste exam time running the Ratio Test on polynomials or $p$-series; use Comparison / Limit Comparison (Theorems 23–24) directly. See Lecture Exercise <code>sas-ch5-ex1</code> for the explicit verification on $\sum \frac{1}{k^2}$ and $\sum \frac{1}{k}$.`,
          noteZh: String.raw`<strong>为什么有理式与 $p$-级数绝不要用比值法：</strong> 只要 $a_k$ 是关于 $k$ 的有理分式或幂次（如 $\frac{1}{k}, \frac{1}{k^2}, \frac{k+3}{k^3+1}$），其相邻比值极限必为 $1$，比值法必然失效。遇到此类级数应直奔比较判别法或极限比较判别法（定理 23–24）。关于 $l = 1$ 在 $\sum \frac{1}{k^2}$ 与 $\sum \frac{1}{k}$ 上的完整检验见讲义留白题 <code>sas-ch5-ex1</code>。`
        }
      ]
    },
    {
      id: "3.6.2",
      titleEn: "3.6.2 Cauchy Test & Root Test (Notes p. 38)",
      titleZh: "3.6.2 柯西根值判别法与根值判别法（讲义 p. 38）",
      intuition: {
        en: String.raw`<p>Instead of measuring the step-by-step ratio $\frac{a_{n+1}}{a_n}$, we can measure the <strong>geometric mean decay per step</strong> by taking the $n$th root $(a_n)^{1/n}$. For a geometric series $a_n = r^n$ ($r \ge 0$), taking the $n$th root recovers $r$ instantaneously, and for an expression like $\frac{6^n}{n^n}$ (2025–26 Q2(e)) or $\left(\frac{n}{n+1}\right)^{n^2}$, the $n$th root strips away the outer exponent $n$ in one stroke.</p>
        <p>Even better, the Root Test is strictly more powerful than the Ratio Test. Because $(a_n)^{1/n}$ averages out the individual step ratios $\frac{a_2}{a_1}, \frac{a_3}{a_2}, \dots, \frac{a_n}{a_{n-1}}$, it stays calm even when consecutive terms wobble wildly between huge and tiny ratios—a fact made mathematically precise by Lemma 5 from Chapter 3.</p>`,
        zh: String.raw`<p>除了考察相邻两步的瞬时倍率 $\frac{a_{n+1}}{a_n}$，还可以对通项开 $n$ 次方根 $(a_n)^{1/n}$，衡量前 $n$ 步的<strong>几何平均衰减率</strong>。对等比级数 $a_n = r^n$（$r \ge 0$），开 $n$ 次方直接还原公比 $r$；而对 $\sum \frac{6^n}{n^n}$（2025–26 Q2(e)）或 $\sum \left(\frac{n}{n+1}\right)^{n^2}$ 这类带 $n$ 次幂结构的通项，开 $n$ 次方一步就能卸掉最外层指数。</p>
        <p>更深刻的是，根值判别法比比值判别法严格更强。因为 $(a_n)^{1/n}$ 相当于把各步比值 $\frac{a_2}{a_1}, \dots, \frac{a_n}{a_{n-1}}$ 做了几何平均，即便相邻项比值剧烈震荡导致比值法失效，开方后的序列仍可能稳稳收敛——这背后的理论保证正是第 3 章讲义第 27 页的引理 5。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 33 (Cauchy Test) & Theorem 34 (Root Test)",
          labelZh: "定理 33（柯西根值判别法）与定理 34（根值判别法）",
          contentEn: String.raw`<p><strong>Theorem 33 (Cauchy, Notes p. 38):</strong> Consider $\sum_{n=1}^\infty a_n$ with <strong>$a_n \ge 0$ for all $n \ge 1$</strong> (zeros are permitted!).</p>
          <ul>
            <li><strong>(a)</strong> If there exist $N \ge 1$ and $l < 1$ (so $l \in [0, 1)$) such that $(a_n)^{1/n} \le l$ for all $n \ge N$, then $\sum_{n=1}^\infty a_n$ converges.</li>
            <li><strong>(b)</strong> If there exists $N \ge 1$ such that $(a_n)^{1/n} \ge 1$ for all $n \ge N$, then $\sum_{n=1}^\infty a_n$ diverges.</li>
          </ul>
          <p><strong>Theorem 34 (Root Test, Notes p. 38):</strong> Suppose $a_k \ge 0$ for all $k \ge 1$ and the limit exists in $[0, \infty]$:
          $$\lim_{k\to\infty} \sqrt[k]{a_k} = l \qquad (\text{here } l \text{ may be } \infty, \text{ but cannot be negative}).$$
          </p>
          <ul>
            <li><strong>(a)</strong> If $l < 1$, then $\sum_{k=1}^\infty a_k$ converges.</li>
            <li><strong>(b)</strong> If $l > 1$, then $\sum_{k=1}^\infty a_k$ diverges.</li>
            <li><strong>Boundary $l = 1$:</strong> The Root Test is <strong>inconclusive</strong>.</li>
          </ul>
          <p><strong>General Series &amp; $\limsup$ Extension (Preview of Chapter 6):</strong> For any real series $\sum a_k$, set $\rho := \limsup_{k\to\infty} |a_k|^{1/k} \in [0, \infty]$. If $\rho < 1$, Theorem 33(a) applies to $|a_k|$ (since $|a_k|^{1/k} \le \frac{\rho+1}{2} < 1$ eventually) so $\sum a_k$ converges <em>absolutely</em>; if $\rho > 1$, then $|a_k|^{1/k} > 1$ for infinitely many $k$, so $|a_k| > 1$ infinitely often and $\sum a_k$ <em>diverges</em> by the Null Test. This $\limsup$ formulation is the direct engine behind the Cauchy–Hadamard Theorem (Theorem 38) in Chapter 6.</p>`,
          contentZh: String.raw`<p><strong>定理 33（柯西根值判别法 / Cauchy test，讲义 p. 38）：</strong> 设级数 $\sum_{n=1}^\infty a_n$ 满足对一切 $n \ge 1$ 有 <strong>$a_n \ge 0$</strong>（允许部分项为 $0$！）。</p>
          <ul>
            <li><strong>(a)</strong> 若存在 $N \ge 1$ 与常数 $l < 1$（必有 $l \in [0, 1)$），使得对一切 $n \ge N$ 有 $(a_n)^{1/n} \le l$，则 $\sum_{n=1}^\infty a_n$ 收敛。</li>
            <li><strong>(b)</strong> 若存在 $N \ge 1$，使得对一切 $n \ge N$ 有 $(a_n)^{1/n} \ge 1$，则 $\sum_{n=1}^\infty a_n$ 发散。</li>
          </ul>
          <p><strong>定理 34（根值判别法 / Root test，讲义 p. 38）：</strong> 设对一切 $k \ge 1$ 有 $a_k \ge 0$，且极限（允许为 $\infty$，必非负）存在：
          $$\lim_{k\to\infty} \sqrt[k]{a_k} = l \in [0, \infty].$$
          </p>
          <ul>
            <li><strong>(a)</strong> 若 $l < 1$，则级数收敛。</li>
            <li><strong>(b)</strong> 若 $l > 1$，则级数发散。</li>
            <li><strong>临界情形 $l = 1$：</strong> 根值判别法<strong>失效（inconclusive）</strong>。</li>
          </ul>
          <p><strong>一般级数与上极限推广（衔接第 6 章）：</strong> 对任意实级数 $\sum a_k$，记 $\rho := \limsup_{k\to\infty} |a_k|^{1/k} \in [0, \infty]$。若 $\rho < 1$，则充分大后 $|a_k|^{1/k} \le \frac{\rho+1}{2} < 1$，由定理 33(a) 知原级数<em>绝对收敛</em>；若 $\rho > 1$，则有无穷多个 $k$ 满足 $|a_k|^{1/k} > 1$ 即 $|a_k| > 1$，通项不趋于 $0$，原级数<em>发散</em>。这一 $\limsup$ 形式正是第 6 章柯西–阿达马定理（定理 38）的底层引擎。</p>`,
          noteEn: String.raw`<strong>Why we need Theorem 33 alongside Theorem 34:</strong> Notice Theorem 33 does NOT require $\lim (a_n)^{1/n}$ to exist! For example, let $b_n = (1/2)^n$ for odd $n$ and $b_n = (1/3)^n$ for even $n$. Then $(b_n)^{1/n}$ oscillates between $\frac{1}{2}$ and $\frac{1}{3}$, so $\lim (b_n)^{1/n}$ does not exist and Theorem 34 cannot be cited verbatim—yet $(b_n)^{1/n} \le \frac{1}{2} < 1$ for all $n \ge 1$, so Theorem 33(a) immediately proves convergence (in fact $\sum b_n = \frac{19}{24}$). Also note the milder hypothesis $a_n \ge 0$: zero terms do not break $(a_n)^{1/n}$, unlike Ratio Test.`,
          noteZh: String.raw`<strong>为什么既要学定理 33 又要学定理 34：</strong> 定理 33 并不要求极限 $\lim (a_n)^{1/n}$ 存在！例如取奇数项 $b_n = (1/2)^n$、偶数项 $b_n = (1/3)^n$，则 $(b_n)^{1/n}$ 在 $\frac{1}{2}$ 与 $\frac{1}{3}$ 间震荡，极限不存在导致定理 34 无法直接套用；但对一切 $n$ 均有 $(b_n)^{1/n} \le \frac{1}{2} < 1$，定理 33(a) 一步即可判收敛（精确和为 $\frac{19}{24}$）。另外，根值法仅要求 $a_n \ge 0$，允许通项出现零项（例如稀疏幂级数），这也是比值法做不到的。`,
          proofEn: String.raw`<p><strong>Proof of Theorem 33 (Cauchy) and Theorem 34 (Root Test):</strong></p>
          <ol>
            <li><strong>Theorem 33(a) (Geometric majorant):</strong> Since $a_n \ge 0$ and $(a_n)^{1/n} \le l < 1$ for all $n \ge N$, we have $l \in [0, 1)$ and raising both sides to the $n$th power gives
            $$0 \le a_n \le l^n \qquad (\forall n \ge N).$$
            Because $0 \le l < 1$, the geometric series $\sum_{n=N}^\infty l^n$ converges (Example 35). By the Comparison Test (Theorem 23), $\sum_{n=N}^\infty a_n$ converges, and by Theorem 25, $\sum_{n=1}^\infty a_n$ converges.</li>
            <li><strong>Theorem 33(b) (Unit lower bound):</strong> If $(a_n)^{1/n} \ge 1$ for all $n \ge N$, raising to the $n$th power yields $a_n \ge 1$ for all $n \ge N$. Because $\sum_{n=N}^\infty 1$ diverges (or directly by the Null Test since $a_n \not\to 0$), Theorem 23 and Theorem 25 show that $\sum_{n=1}^\infty a_n$ diverges.</li>
            <li><strong>Theorem 34(a) ($l < 1$):</strong> Since $a_k \ge 0$, we have $0 \le l < 1$. Put $\varepsilon = \frac{1 - l}{2} > 0$ so that $l + \varepsilon = \frac{l + 1}{2} \in (0, 1)$. By Definition 13, there exists $N \ge 1$ such that $(a_n)^{1/n} < \frac{l + 1}{2} < 1$ for all $n \ge N$. Applying Theorem 33(a) with upper bound $\frac{l + 1}{2}$ gives convergence of $\sum_{k=1}^\infty a_k$.</li>
            <li><strong>Theorem 34(b) ($l > 1$):</strong>
              <ul>
                <li>If $1 < l < \infty$, set $\varepsilon = \frac{l - 1}{2} > 0$; by Definition 13, there exists $N \ge 1$ such that $(a_n)^{1/n} > l - \varepsilon = \frac{l + 1}{2} > 1$ for all $n \ge N$.</li>
                <li>If $l = \infty$, by Definition 14 with $M = 1$, there exists $N \ge 1$ such that $(a_n)^{1/n} > 1$ for all $n \ge N$.</li>
              </ul>
              In either case, $(a_n)^{1/n} \ge 1$ for all $n \ge N$, so Theorem 33(b) implies divergence of $\sum_{k=1}^\infty a_k$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 33（柯西根值判别法）与定理 34（根值判别法）完整证明：</strong></p>
          <ol>
            <li><strong>证定理 33(a)（等比级数控制）：</strong> 由 $a_n \ge 0$ 且 $(a_n)^{1/n} \le l < 1$（$\forall n \ge N$）知 $l \in [0, 1)$，两边取 $n$ 次方得
            $$0 \le a_n \le l^n \qquad (\forall n \ge N).$$
            因 $0 \le l < 1$，等比级数 $\sum_{n=N}^\infty l^n$ 收敛（例 35）；由比较判别法（定理 23）与去前有限项定理（定理 25）知 $\sum_{n=1}^\infty a_n$ 收敛。</li>
            <li><strong>证定理 33(b)（通项不趋零）：</strong> 对一切 $n \ge N$ 由 $(a_n)^{1/n} \ge 1$ 两边取 $n$ 次方得 $a_n \ge 1$。因 $\sum_{n=N}^\infty 1$ 发散（亦违背项趋零判别法），由定理 23 与定理 25 知 $\sum_{n=1}^\infty a_n$ 发散。</li>
            <li><strong>证定理 34(a)（$l < 1$）：</strong> 由 $a_k \ge 0$ 知 $0 \le l < 1$。取 $\varepsilon = \frac{1 - l}{2} > 0$，则 $l + \varepsilon = \frac{l + 1}{2} < 1$。由定义 13 存在 $N \ge 1$ 使一切 $n \ge N$ 满足 $(a_n)^{1/n} < \frac{l + 1}{2} < 1$，再调用定理 33(a) 即证级数收敛。</li>
            <li><strong>证定理 34(b)（$l > 1$）：</strong>
              <ul>
                <li>若 $1 < l < \infty$，取 $\varepsilon = \frac{l - 1}{2} > 0$，由定义 13 存在 $N \ge 1$ 使一切 $n \ge N$ 满足 $(a_n)^{1/n} > l - \varepsilon = \frac{l + 1}{2} > 1$；</li>
                <li>若 $l = \infty$，由定义 14 取 $M = 1$，存在 $N \ge 1$ 使一切 $n \ge N$ 满足 $(a_n)^{1/n} > 1$。</li>
              </ul>
              两类情形皆满足 $n \ge N$ 时 $(a_n)^{1/n} \ge 1$，由定理 33(b) 即证级数发散。 $\square$</li>
          </ol>`
        },
        {
          type: "example",
          labelEn: "Example 43 & Root vs. Ratio Strength Comparison (Lemma 5)",
          labelZh: "例 43、2025–26 真题应用与根值法严格强于比值法（引理 5）",
          contentEn: String.raw`<p><strong>Example 43 (Notes p. 38):</strong> Let $r > 0$. Decide for what values of $r$ the series $\sum_{k=1}^\infty k r^k$ converges.</p>
          <p>Since $a_k = k r^k > 0$, we compute the $k$th root using the standard limit $\lim_{k\to\infty}\sqrt[k]{k} = 1$ (Example 25, Notes p. 20):</p>
          $$\lim_{k\to\infty} (k r^k)^{1/k} = \lim_{k\to\infty} \sqrt[k]{k} \cdot r = 1 \cdot r = r.$$
          <p>By the Root Test (Theorem 34), the series converges for $0 < r < 1$ and diverges for $r > 1$. At the boundary $r = 1$, the Root Test is inconclusive, so we check directly: $\sum_{k=1}^\infty k \cdot 1^k = \sum_{k=1}^\infty k$ diverges (by the Null Test, since $k \to \infty \neq 0$). <em>(For all $r \in \mathbb{R}$, see Lecture Exercise <code>sas-ch5-ex3</code>.)</em></p>
          <p><strong>Past Exam Application (2025–26 Q2(e), 4 marks):</strong> Decide whether $\sum_{n=1}^\infty \frac{6^n}{n^n}$ converges. Taking the $n$th root of $a_n = \frac{6^n}{n^n} > 0$ gives</p>
          $$\lim_{n\to\infty} (a_n)^{1/n} = \lim_{n\to\infty} \left(\frac{6^n}{n^n}\right)^{1/n} = \lim_{n\to\infty} \frac{6}{n} = 0 < 1,$$
          <p>so $\sum_{n=1}^\infty \frac{6^n}{n^n}$ converges by Theorem 34(a). The 2025–26 Examiner Feedback explicitly noted: <em>"the root test is very convenient here."</em></p>
          <p><strong>Why Root Test Strictly Dominates Ratio Test (via Lemma 5, Notes p. 27):</strong> For any strictly positive sequence $\{a_n\}$, Lemma 5 gives</p>
          $$\liminf_{n\to\infty} \frac{a_{n+1}}{a_n} \le \liminf_{n\to\infty} (a_n)^{1/n} \le \limsup_{n\to\infty} (a_n)^{1/n} \le \limsup_{n\to\infty} \frac{a_{n+1}}{a_n}.$$
          <p>Therefore, whenever $\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = l$ exists in $[0, \infty]$, both outer limits equal $l$, forcing $\lim_{n\to\infty}(a_n)^{1/n} = l$ as well (Theorem 22). Thus <strong>every series decided by the Ratio Test is also decided with the exact same limit $l$ by the Root Test</strong>. Conversely, consider the positive series</p>
          $$\sum_{n=1}^\infty a_n, \qquad a_n := \frac{2^{(-1)^n}}{3^n}.$$
          <ul>
            <li><strong>Ratio Test fails completely:</strong> $\frac{a_{n+1}}{a_n} = \frac{2^{-(-1)^n}}{3\cdot 2^{(-1)^n}} = \frac{4}{3} > 1$ when $n$ is odd, and $\frac{1}{12} < 1$ when $n$ is even. Neither Theorem 31 nor Theorem 32 applies!</li>
            <li><strong>Root Test succeeds immediately:</strong> $(a_n)^{1/n} = \frac{2^{(-1)^n/n}}{3}$. Since $2^{-1/n} \le 2^{(-1)^n/n} \le 2^{1/n}$ and $2^{\pm 1/n} \to 1$ (post-Ex. 25), the Squeeze Theorem gives $\lim_{n\to\infty} (a_n)^{1/n} = \frac{1}{3} < 1$, proving convergence by Theorem 34(a) (exact sum $\frac{7}{16}$).</li>
          </ul>`,
          contentZh: String.raw`<p><strong>例 43（讲义 p. 38）：</strong> 设 $r > 0$，讨论级数 $\sum_{k=1}^\infty k r^k$ 在哪些 $r$ 值下收敛。</p>
          <p>记 $a_k = k r^k > 0$，利用第 2 章重要极限 $\lim_{k\to\infty}\sqrt[k]{k} = 1$（例 25，讲义 p. 20）计算 $k$ 次方根极限：</p>
          $$\lim_{k\to\infty} (k r^k)^{1/k} = \lim_{k\to\infty} \sqrt[k]{k} \cdot r = 1 \cdot r = r.$$
          <p>由根值判别法（定理 34），级数在 $0 < r < 1$ 时收敛、在 $r > 1$ 时发散。临界点 $r = 1$ 处根值法失效，须单独代入检验：$\sum_{k=1}^\infty k \cdot 1^k = \sum_{k=1}^\infty k$ 因通项 $k \to \infty \neq 0$ 由项趋零判别法判发散。<em>（全实数 $r \in \mathbb{R}$ 的完整讨论见讲义留白题 <code>sas-ch5-ex3</code>。）</em></p>
          <p><strong>真题实战（2025–26 Q2(e)，4 分）：</strong> 判断级数 $\sum_{n=1}^\infty \frac{6^n}{n^n}$ 是否收敛。对正项 $a_n = \frac{6^n}{n^n}$ 开 $n$ 次方根得</p>
          $$\lim_{n\to\infty} (a_n)^{1/n} = \lim_{n\to\infty} \left(\frac{6^n}{n^n}\right)^{1/n} = \lim_{n\to\infty} \frac{6}{n} = 0 < 1,$$
          <p>由定理 34(a) 立得级数收敛。2025–26 考官反馈特意称赞道：<em>“the root test is very convenient here.”</em></p>
          <p><strong>为什么根值判别法严格强于比值判别法（引理 5，讲义 p. 27）：</strong> 对任意正数列 $\{a_n\}$，引理 5 给出不等式链</p>
          $$\liminf_{n\to\infty} \frac{a_{n+1}}{a_n} \le \liminf_{n\to\infty} (a_n)^{1/n} \le \limsup_{n\to\infty} (a_n)^{1/n} \le \limsup_{n\to\infty} \frac{a_{n+1}}{a_n}.$$
          <p>因此只要比值极限 $\lim_{n\to\infty} \frac{a_{n+1}}{a_n} = l \in [0, \infty]$ 存在，两端夹死中间，由定理 22 必有 $\lim_{n\to\infty}(a_n)^{1/n} = l$。也就是说<strong>凡比值法能判定的级数，根值法必能以相同极限值 $l$ 判定</strong>。反之不成立，考察正项级数</p>
          $$\sum_{n=1}^\infty a_n, \qquad a_n := \frac{2^{(-1)^n}}{3^n}.$$
          <ul>
            <li><strong>比值法与达朗贝尔法双双失效：</strong> $\frac{a_{n+1}}{a_n}$ 在奇数 $n$ 时恒为 $\frac{4}{3} > 1$，在偶数 $n$ 时恒为 $\frac{1}{12} < 1$，既无极限也无法被单一 $l < 1$ 或 $\ge 1$ 界定；</li>
            <li><strong>根值法一步判敛：</strong> $(a_n)^{1/n} = \frac{2^{(-1)^n/n}}{3}$ 被夹在 $\frac{2^{-1/n}}{3}$ 与 $\frac{2^{1/n}}{3}$ 之间，由 $2^{\pm 1/n} \to 1$ 与夹逼定理得 $\lim_{n\to\infty}(a_n)^{1/n} = \frac{1}{3} < 1$，由定理 34(a) 判收敛（精确和为 $\frac{7}{16}$）。</li>
          </ul>`,
          noteEn: String.raw`<strong>Common Root-Test Mistake $\to$ Fix:</strong> Students sometimes apply the Root Test to $\sum \left(1 - \frac{1}{n}\right)^n$, get $\lim \left(1 - \frac{1}{n}\right) = 1$, and stall because the test is inconclusive—forgetting to run the Null Test first! Here the general term itself satisfies $\left(1 - \frac{1}{n}\right)^n \to e^{-1} \neq 0$, so the series diverges immediately by the Null Test. Also remember: when $a_n$ contains $n!$, the Ratio Test is algebraically much cleaner than $(n!)^{1/n}$ (unless you invoke Lemma 5 as in 2024–25 Q1(g)).`,
          noteZh: String.raw`<strong>根值法常见误区与纠正：</strong> 不少同学见到 $\sum \left(1 - \frac{1}{n}\right)^n$ 带 $n$ 次幂就习惯性直接开 $n$ 次方，算出 $\lim(1 - \frac{1}{n}) = 1$ 后陷入“失效卡壳”——却忘了先看项趋零判别法！实际上通项本身满足 $\left(1 - \frac{1}{n}\right)^n \to e^{-1} \neq 0$，一步即可判发散。另外，虽然理论上根值法强于比值法，但遇到阶乘 $n!$ 时比值法算术更简捷，无需硬算 $(n!)^{1/n}$（除非像 2024–25 Q1(g) 那样借助引理 5 转化）。`
        }
      ]
    },
    {
      id: "3.6.3",
      titleEn: "3.6.3 Leibniz Alternating Series Test (Notes pp. 38–39)",
      titleZh: "3.6.3 莱布尼茨交错级数判别法（讲义 pp. 38–39）",
      intuition: {
        en: String.raw`<p>Ratio and Root tests work on absolute values $|a_k|$, so they can only detect absolute convergence or divergence—they are completely blind to series like $\sum_{k=1}^\infty \frac{(-1)^{k-1}}{k}$ or $\sum_{k=1}^\infty \frac{(-1)^{k-1}}{\sqrt{k}}$ that survive solely through sign cancellation.</p>
        <p>Picture walking along the number line taking alternating steps forward ($+a_1$), backward ($-a_2$), forward ($+a_3$), backward ($-a_4$), where every step is no longer than the previous one ($a_1 \ge a_2 \ge a_3 \ge \cdots$) and the step sizes shrink to $0$. Because each reversal never overshoots where you started the previous step, your even-numbered landing spots $s_2, s_4, s_6, \dots$ creep monotonically upward while your odd-numbered turning points $s_1, s_3, s_5, \dots$ creep monotonically downward, closing like a vice around a single limit $L$.</p>`,
        zh: String.raw`<p>比值法与根值法都作用在绝对值 $|a_k|$ 上，因此它们只能判出绝对收敛或发散，对像 $\sum_{k=1}^\infty \frac{(-1)^{k-1}}{k}$ 或 $\sum_{k=1}^\infty \frac{(-1)^{k-1}}{\sqrt{k}}$ 这类完全依赖正负抵消才能活下来的条件收敛级数无能为力。</p>
        <p>想象自己在数轴上来回迈步：先向右走 $a_1$，再向左退 $a_2$，再向右走 $a_3$，再向左退 $a_4$……只要每一步都不比上一步长（$a_1 \ge a_2 \ge a_3 \ge \cdots$）且步长逐渐缩向 $0$，每一次回撤都不会越过前一次的出发点。于是偶数次停脚点 $s_2, s_4, s_6, \dots$ 单调向右逼近，奇数次折返点 $s_1, s_3, s_5, \dots$ 单调向左逼近，左右两堵墙之间越来越窄，最终严丝合缝地夹出一个唯一极限 $L$。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 35 (Leibniz Alternating Series Test) & Remainder Bound",
          labelZh: "定理 35（莱布尼茨交错级数判别法）与余项误差估计",
          contentEn: String.raw`<p><strong>Theorem 35 (Leibniz, Notes pp. 38–39):</strong> The alternating series
          $$\sum_{k=1}^\infty (-1)^{k-1} a_k = a_1 - a_2 + a_3 - a_4 + \cdots$$
          converges if the sequence $\{a_k\}$ satisfies BOTH conditions:</p>
          <ol>
            <li>$\{a_k\}$ is <strong>nonincreasing</strong> ($a_k \ge a_{k+1}$ for all $k \ge 1$; equivalently eventually nonincreasing from some $N$ onward, by Theorem 25), and</li>
            <li>$\lim_{k\to\infty} a_k = 0$.</li>
          </ol>
          <p><em>Automatic Nonnegativity:</em> Together, (1) and (2) automatically force $a_k \ge 0$ for all $k \ge 1$ (if some $a_{k_0} < 0$, then $a_k \le a_{k_0} < 0$ for all $k \ge k_0$, contradicting $a_k \to 0$). The same theorem applies to $\sum_{k=1}^\infty (-1)^k a_k = -\sum_{k=1}^\infty (-1)^{k-1} a_k$.</p>
          <p><strong>Alternating Series Remainder Estimate:</strong> If $L = \sum_{k=1}^\infty (-1)^{k-1} a_k$ and $s_n = \sum_{k=1}^n (-1)^{k-1} a_k$, then $s_{2m} \le L \le s_{2m-1}$ for every $m \ge 1$, and consequently the truncation error is bounded by the first neglected term:</p>
          $$|L - s_n| \le a_{n+1} \qquad (\forall n \ge 1).$$`,
          contentZh: String.raw`<p><strong>定理 35（莱布尼茨交错级数判别法 / Leibniz test，讲义 pp. 38–39）：</strong> 若数列 $\{a_k\}$ 同时满足以下两条：</p>
          <ol>
            <li>$\{a_k\}$ <strong>非增</strong>（即对一切 $k \ge 1$ 有 $a_k \ge a_{k+1}$；由定理 25，从某项 $N$ 起最终非增亦足够），且</li>
            <li>$\lim_{k\to\infty} a_k = 0$，</li>
          </ol>
          <p>则交错级数 $\sum_{k=1}^\infty (-1)^{k-1} a_k = a_1 - a_2 + a_3 - a_4 + \cdots$ 收敛。</p>
          <p><em>自动蕴含非负性：</em> 条件 (1) 与 (2) 联立自动保证 $a_k \ge 0$（若存在某项 $a_{k_0} < 0$，则 $k \ge k_0$ 时恒有 $a_k \le a_{k_0} < 0$，与 $a_k \to 0$ 矛盾）。对于负号起头的 $\sum_{k=1}^\infty (-1)^k a_k = -\sum_{k=1}^\infty (-1)^{k-1} a_k$，结论完全相同。</p>
          <p><strong>交错级数余项界（截断误差估计）：</strong> 记级数和为 $L$、部分和为 $s_n$，则对一切 $m \ge 1$ 有 $s_{2m} \le L \le s_{2m-1}$，从而用前 $n$ 项近似总和的误差绝不超过被舍去的第一项大小：</p>
          $$|L - s_n| \le a_{n+1} \qquad (\forall n \ge 1).$$`,
          noteEn: String.raw`<strong>PDF Errata Alert (Notes p. 39, Proof of Theorem 35):</strong> The printed lecture notes contain two typos in the proof of Theorem 35: it prints <em>"$\{s_{2n-1}\}$ is nondecreasing"</em> (it must be <strong>nonincreasing</strong>) and <em>"$s_{2n} - s_{2n-1} = a_{2n}$"</em> (missing the minus sign; it must be <strong>$-a_{2n}$</strong>). Both are corrected in the rigorous proof below. Also remember what Leibniz <em>excludes</em>: Theorem 35 ONLY proves convergence (never absolute convergence by itself), and dropping monotonicity destroys the theorem completely!`,
          noteZh: String.raw`<strong>讲义原稿勘误提示（讲义 p. 39，定理 35 证明）：</strong> 印刷版 PDF 第 39 页存在两处笔误：其一将 $\{s_{2n-1}\}$ 误印为 <em>nondecreasing</em>（正确应为<strong>非增 nonincreasing</strong>）；其二将 $s_{2n} - s_{2n-1}$ 误印为 $a_{2n}$（漏掉负号，正确应为 <strong>$-a_{2n}$</strong>）。下方证明已作严谨修正。另请注意定理 35 的局限：它只能说明级数“收敛”，绝不能直接推出“绝对收敛”，且若缺少非增条件结论即告失效。`,
          proofEn: String.raw`<p><strong>Corrected Rigorous Proof of Theorem 35 (Leibniz, Notes pp. 38–39):</strong></p>
          <ol>
            <li><strong>Automatic nonnegativity:</strong> For any $k \ge 1$, monotonicity gives $a_k \ge a_m$ for all $m \ge k$. Taking $m \to \infty$ (Order Preservation, Corollary 3) gives $a_k \ge \lim_{m\to\infty} a_m = 0$.</li>
            <li><strong>Monotonicity of the even and odd partial-sum subsequences:</strong> Let $s_n = \sum_{k=1}^n (-1)^{k-1} a_k$. Using $a_k \ge a_{k+1}$:
              <ul>
                <li>Even partial sums: $s_{2n+2} - s_{2n} = a_{2n+1} - a_{2n+2} \ge 0$, so $\{s_{2n}\}$ is <strong>nondecreasing</strong>.</li>
                <li>Odd partial sums: $s_{2n+1} - s_{2n-1} = -a_{2n} + a_{2n+1} = -(a_{2n} - a_{2n+1}) \le 0$, so $\{s_{2n-1}\}$ is <strong>nonincreasing</strong> <em>(correcting the PDF p. 39 typo "nondecreasing")</em>.</li>
              </ul>
            </li>
            <li><strong>Bracketing and boundedness:</strong> Since $s_{2n} = s_{2n-1} - a_{2n}$ and $a_{2n} \ge 0$, we have $s_{2n} \le s_{2n-1}$. Combining this with monotonicity yields
            $$a_1 - a_2 = s_2 \le s_{2n} \le s_{2n-1} \le s_1 = a_1 \qquad (\forall n \ge 1).$$
            Thus $\{s_{2n}\}$ is nondecreasing and bounded above by $a_1$, while $\{s_{2n-1}\}$ is nonincreasing and bounded below by $a_1 - a_2$.</li>
            <li><strong>Applying the Monotone Convergence Theorem (Theorem 14):</strong> Both finite limits $L_e := \lim_{n\to\infty} s_{2n}$ and $L_o := \lim_{n\to\infty} s_{2n-1}$ exist in $\mathbb{R}$.</li>
            <li><strong>Showing $L_e = L_o$ and concluding $\lim_{n\to\infty} s_n = L$:</strong> Observe that
            $$s_{2n} - s_{2n-1} = -a_{2n} \xrightarrow{n\to\infty} 0$$
            <em>(correcting the PDF p. 39 typo "$s_{2n} - s_{2n-1} = a_{2n}$")</em>. Hence $L_e - L_o = 0$, so $L_e = L_o =: L$. For any $\varepsilon > 0$, choose $N_1, N_2 \in \mathbb{N}$ such that $|s_{2k} - L| < \varepsilon$ for $k \ge N_1$ and $|s_{2k-1} - L| < \varepsilon$ for $k \ge N_2$; then for every $m \ge \max\{2N_1, 2N_2 - 1\}$, we have $|s_m - L| < \varepsilon$ (checking even and odd $m$ separately). Thus $\lim_{m\to\infty} s_m = L$, proving convergence. Moreover, $s_{2n} \le L \le s_{2n+1}$ gives $0 \le L - s_{2n} \le s_{2n+1} - s_{2n} = a_{2n+1}$, and $s_{2n} \le L \le s_{2n-1}$ gives $0 \le s_{2n-1} - L \le s_{2n-1} - s_{2n} = a_{2n}$, establishing $|L - s_n| \le a_{n+1}$ for all $n \ge 1$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 35（莱布尼茨判别法，讲义 pp. 38–39）勘误后完整证明：</strong></p>
          <ol>
            <li><strong>推出 $a_k \ge 0$：</strong> 对固定 $k \ge 1$，由非增性知对一切 $m \ge k$ 有 $a_k \ge a_m$；令 $m \to \infty$，由保号/保序性（推论 3）得 $a_k \ge \lim_{m\to\infty} a_m = 0$。</li>
            <li><strong>奇偶部分和子列的单调性：</strong> 记 $s_n = \sum_{k=1}^n (-1)^{k-1} a_k$。由 $a_k \ge a_{k+1}$ 得：
              <ul>
                <li>偶子列：$s_{2n+2} - s_{2n} = a_{2n+1} - a_{2n+2} \ge 0$，故 $\{s_{2n}\}$ <strong>非减</strong>；</li>
                <li>奇子列：$s_{2n+1} - s_{2n-1} = -a_{2n} + a_{2n+1} = -(a_{2n} - a_{2n+1}) \le 0$，故 $\{s_{2n-1}\}$ <strong>非增</strong><em>（修正讲义 p. 39 误印的 nondecreasing）</em>。</li>
              </ul>
            </li>
            <li><strong>双侧夹界与有界性：</strong> 因 $s_{2n} = s_{2n-1} - a_{2n}$ 且 $a_{2n} \ge 0$，故 $s_{2n} \le s_{2n-1}$。结合单调性得
            $$a_1 - a_2 = s_2 \le s_{2n} \le s_{2n-1} \le s_1 = a_1 \qquad (\forall n \ge 1).$$
            从而 $\{s_{2n}\}$ 非减且有上界 $a_1$，$\{s_{2n-1}\}$ 非增且有下界 $a_1 - a_2$。</li>
            <li><strong>应用单调收敛定理（定理 14）：</strong> 有限极限 $L_e := \lim_{n\to\infty} s_{2n}$ 与 $L_o := \lim_{n\to\infty} s_{2n-1}$ 均在 $\mathbb{R}$ 中存在。</li>
            <li><strong>奇偶极限重合与全列收敛：</strong> 计算两子列之差得
            $$s_{2n} - s_{2n-1} = -a_{2n} \xrightarrow{n\to\infty} 0$$
            <em>（修正讲义 p. 39 漏写负号的 $s_{2n} - s_{2n-1} = a_{2n}$）</em>，于是 $L_e - L_o = 0$，即 $L_e = L_o =: L$。任取 $\varepsilon > 0$，分别取 $N_1, N_2 \in \mathbb{N}$ 使 $k \ge N_1$ 时 $|s_{2k}-L|<\varepsilon$ 且 $k \ge N_2$ 时 $|s_{2k-1}-L|<\varepsilon$；令 $N = \max\{2N_1, 2N_2 - 1\}$，则一切 $m \ge N$ 无论奇偶皆满足 $|s_m - L| < \varepsilon$，故 $\lim_{m\to\infty} s_m = L$。进一步由 $s_{2n} \le L \le s_{2n+1}$ 得 $0 \le L - s_{2n} \le a_{2n+1}$，由 $s_{2n} \le L \le s_{2n-1}$ 得 $0 \le s_{2n-1} - L \le a_{2n}$，合并即得余项界 $|L - s_n| \le a_{n+1}$。 $\square$</li>
          </ol>`
        },
        {
          type: "example",
          labelEn: "Example 44 (Alternating p-Harmonic Series) & Failure When Monotonicity Breaks",
          labelZh: "例 44（交错 p-调和级数全分类）、非单调反例与真题避坑",
          contentEn: String.raw`<p><strong>Example 44 (Alternating $p$-Harmonic Series, Notes p. 39):</strong> Consider $\sum_{k=1}^\infty (-1)^{k-1}\frac{1}{k^p}$ for $p \in \mathbb{R}$.</p>
          <ul>
            <li><strong>$p > 1$ (Absolutely convergent):</strong> $\sum_{k=1}^\infty \left|(-1)^{k-1}\frac{1}{k^p}\right| = \sum_{k=1}^\infty \frac{1}{k^p}$ converges (Example 38).</li>
            <li><strong>$0 < p \le 1$ (Conditionally convergent):</strong> Here $a_k = \frac{1}{k^p}$ is strictly decreasing ($k^p < (k+1)^p$) and $\lim_{k\to\infty} \frac{1}{k^p} = 0$ (Example 26(i)), so the series converges by Theorem 35. Yet $\sum_{k=1}^\infty \frac{1}{k^p}$ diverges for $0 < p \le 1$ (Example 38), so convergence is <strong>conditional</strong>. <em>(2024–25 Q2(f) directly tests the case $p = \frac{1}{2}$: $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{\sqrt{n}}$.)</em></li>
            <li><strong>$p \le 0$ (Divergent):</strong> Since $\frac{1}{k^p} = k^{-p} \ge 1$ for all $k \ge 1$, the general term does not tend to $0$, so the series diverges by the Null Test.</li>
          </ul>
          <p><strong>Counterexample When Monotonicity Fails (Even Though $a_k > 0$ and $a_k \to 0$):</strong> Define $a_{2k-1} = \frac{1}{k}$ and $a_{2k} = \frac{1}{k^2}$ ($k \ge 1$), so the alternating series is</p>
          $$1 - 1 + \frac{1}{2} - \frac{1}{4} + \frac{1}{3} - \frac{1}{9} + \frac{1}{4} - \frac{1}{16} + \cdots.$$
          <p>Clearly $a_n > 0$ and $a_n \to 0$, yet $\{a_n\}$ is NOT nonincreasing (e.g., $a_4 = \frac{1}{4} < \frac{1}{3} = a_5$). Pairing consecutive terms yields $s_{2N} = \sum_{k=1}^N \frac{1}{k} - \sum_{k=1}^N \frac{1}{k^2} \to +\infty$ (divergent harmonic minus convergent $p=2$ series), so the series <strong>diverges</strong>! <em>(Full proof in Lecture Exercise <code>sas-ch5-ex5</code>.)</em></p>
          <p><strong>Examiner Feedback Pitfall — Common Error $\to$ Why Wrong $\to$ Correct Method (2024–25 Q2(d)):</strong></p>
          <ul>
            <li><strong>Problem:</strong> Decide whether $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$ converges.</li>
            <li><strong>Common Error:</strong> Seeing $(-1)^n$ over a root of $n$ and hastily claiming it converges by the Leibniz Test.</li>
            <li><strong>Why Wrong (Examiner Feedback):</strong> By Example 25, $\lim_{n\to\infty} n^{1/n} = 1$, NOT $\infty$! Therefore $|a_n| = \frac{1}{n^{1/n}} \to 1 \neq 0$, violating the Null Test (and Leibniz condition (2)). The 2024–25 feedback lamented: <em>"Unfortunately, this fact [$n^{1/n}\to 1$], discussed in the lecture, seems to be forgotten by some students."</em></li>
            <li><strong>Correct Write-up:</strong> Since $\lim_{n\to\infty} n^{1/n} = 1$, we have $\lim_{n\to\infty} \left|\frac{(-1)^n}{n^{1/n}}\right| = 1 \neq 0$, so $\frac{(-1)^n}{n^{1/n}} \not\to 0$. By the Null Test, the series <strong>diverges</strong>.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>例 44（交错 $p$-调和级数全分类，讲义 p. 39）：</strong> 考察 $\sum_{k=1}^\infty (-1)^{k-1}\frac{1}{k^p}$（$p \in \mathbb{R}$）。</p>
          <ul>
            <li><strong>$p > 1$（绝对收敛）：</strong> 绝对值级数 $\sum_{k=1}^\infty \frac{1}{k^p}$ 收敛（例 38）。</li>
            <li><strong>$0 < p \le 1$（条件收敛）：</strong> $a_k = \frac{1}{k^p}$ 严格递减且 $\lim_{k\to\infty}\frac{1}{k^p} = 0$（例 26(i)），由定理 35 知原级数收敛；而 $\sum_{k=1}^\infty \frac{1}{k^p}$ 发散（例 38），故为<strong>条件收敛</strong>。<em>（2024–25 Q2(f) 直接考查了 $p = \frac{1}{2}$ 的情形 $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{\sqrt{n}}$。）</em></li>
            <li><strong>$p \le 0$（发散）：</strong> 对所有 $k \ge 1$ 有 $\frac{1}{k^p} = k^{-p} \ge 1$，通项不趋于 $0$，由项趋零判别法直接判发散。</li>
          </ul>
          <p><strong>缺少单调性时的反例（尽管 $a_k > 0$ 且 $a_k \to 0$）：</strong> 定义奇数项 $a_{2k-1} = \frac{1}{k}$、偶数项 $a_{2k} = \frac{1}{k^2}$（$k \ge 1$），得到交错级数</p>
          $$1 - 1 + \frac{1}{2} - \frac{1}{4} + \frac{1}{3} - \frac{1}{9} + \frac{1}{4} - \frac{1}{16} + \cdots.$$
          <p>显然 $a_n > 0$ 且 $a_n \to 0$，但 $\{a_n\}$ 不单调（如 $a_4 = \frac{1}{4} < \frac{1}{3} = a_5$）。两两配对得偶部分和 $s_{2N} = \sum_{k=1}^N \frac{1}{k} - \sum_{k=1}^N \frac{1}{k^2} \to +\infty$（发散调和级数减去收敛级数），原级数<strong>发散</strong>！<em>（详见讲义留白题 <code>sas-ch5-ex5</code>。）</em></p>
          <p><strong>考官反馈典型错题诊断 —— 常见错误 $\to$ 为什么错 $\to$ 正确写法（2024–25 Q2(d)）：</strong></p>
          <ul>
            <li><strong>真题原题：</strong> 判断级数 $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$ 是否收敛。</li>
            <li><strong>常见错误写法：</strong> 看到 $(-1)^n$ 除以含 $n$ 的分母，想当然套用莱布尼茨判别法判收敛。</li>
            <li><strong>为什么错（考官原话）：</strong> 由例 25，$\lim_{n\to\infty} n^{1/n} = 1$ 而非 $\infty$！因此通项绝对值 $\frac{1}{n^{1/n}} \to 1 \neq 0$，连最基本的项趋零判别法都过不了。考官在 2024–25 反馈中特意提醒学生不要忘记课堂讲过的 $n^{1/n} \to 1$。</li>
            <li><strong>正确写法：</strong> 由 $\lim_{n\to\infty} n^{1/n} = 1$ 得 $\lim_{n\to\infty}\left|\frac{(-1)^n}{n^{1/n}}\right| = 1 \neq 0$，故通项不趋于 $0$，由项趋零判别法知该级数<strong>发散</strong>。</li>
          </ul>`,
          noteEn: String.raw`<strong>Proving monotonicity cleanly without calculators or derivatives:</strong> In J1SAS, you can verify $a_k \ge a_{k+1}$ either algebraically (showing $a_k - a_{k+1} \ge 0$ or $\frac{a_{k+1}}{a_k} \le 1$, e.g. for $\frac{n}{n^2+1}$: $\frac{n}{n^2+1} - \frac{n+1}{(n+1)^2+1} = \frac{n^2+n-1}{(n^2+1)((n+1)^2+1)} > 0$) or via strict monotonicity of elementary functions like $x \mapsto \ln(x+1)$ (2025–26 Q2(d)). Never skip stating why $\{a_k\}$ is nonincreasing!`,
          noteZh: String.raw`<strong>如何利落证明 $\{a_k\}$ 非增（无需计算器）：</strong> 在 J1SAS 考试中，验证 $a_k \ge a_{k+1}$ 有两种简洁路径：一是直接作差或作商（例如对 $\frac{n}{n^2+1}$，直接通分得 $a_n - a_{n+1} = \frac{n^2+n-1}{(n^2+1)((n+1)^2+1)} > 0$）；二是利用初等函数单调性（如 $\ln(n+1)$ 严格递增，故 $\frac{1}{\ln(n+1)}$ 严格递减，见 2025–26 Q2(d)）。切勿漏写单调性检验步骤！`
        }
      ]
    },
    {
      id: "3.6.4",
      titleEn: "3.6.4 Cauchy Condensation Test & Logarithmic Scales (Notes pp. 39–40)",
      titleZh: "3.6.4 柯西凝聚判别法与对数尺度级数（讲义 pp. 39–40）",
      intuition: {
        en: String.raw`<p>Both the Ratio Test and Root Test return the inconclusive value $l = 1$ on slowly decaying series such as $\sum_{n=2}^\infty \frac{1}{n \ln n}$ (2025–26 Q2(c)) or $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$. To break the $l = 1$ deadlock without leaving real analysis, we borrow the same dyadic-block trick that proved the $p$-harmonic test in Chapter 4 (Example 38).</p>
        <p>When $\{a_k\}$ is nonincreasing and nonnegative, the $2^k$ terms inside the dyadic block $a_{2^k} + a_{2^k+1} + \cdots + a_{2^{k+1}-1}$ are all at most $a_{2^k}$ and all at least $a_{2^{k+1}}$. Compressing each exponentially wide block into a single weighted sample $2^k a_{2^k}$ preserves convergence exactly—and turns every $\ln(2^k) = k \ln 2$ into a plain power of $k$!</p>`,
        zh: String.raw`<p>对于衰减缓慢的级数——如 2025–26 真题 Q2(c) 的 $\sum_{n=2}^\infty \frac{1}{n\ln n}$ 或更一般的 $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$——比值法与根值法都会算出失效的 $l = 1$。如何在纯数列级数框架下打破 $l = 1$ 僵局？答案正是第 4 章例 38 证明 $p$-调和级数时用过的“按 $2$ 的幂次分组”思想。</p>
        <p>只要 $\{a_k\}$ 非负且非增，第 $k$ 个倍增区间里那 $2^k$ 项 $a_{2^k} + \cdots + a_{2^{k+1}-1}$ 全部夹在 $a_{2^k}$ 与 $a_{2^{k+1}}$ 之间。因此我们只需每隔 $2^k$ 步抽样一次并乘以区间长度 $2^k$，原级数便与“凝聚级数” $\sum 2^k a_{2^k}$ 同敛散——更妙的是，原本棘手的对数 $\ln(2^k) = k\ln 2$ 在抽样后瞬间变成了 $k$ 的多项式！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 36 (Cauchy Condensation Test)",
          labelZh: "定理 36（柯西凝聚判别法 / 柯西定理）",
          contentEn: String.raw`<p><strong>Theorem 36 (Cauchy, Notes p. 39):</strong> Consider $\sum_{k=1}^\infty a_k$. Suppose $\{a_k\}$ is a <strong>nonincreasing sequence of nonnegative numbers</strong> ($a_1 \ge a_2 \ge \cdots \ge 0$). Then</p>
          $$\sum_{k=1}^\infty a_k \text{ converges} \iff \sum_{k=1}^\infty 2^k a_{2^k} \text{ converges}.$$
          <p><em>Index-shift note:</em> By Theorem 25, starting at $k = 0$ ($\sum_{k=0}^\infty 2^k a_{2^k}$) or at any $k = K$ ($\sum_{k=K}^\infty 2^k a_{2^k}$) does not alter convergence. Likewise, if $\{a_k\}$ is only defined and nonincreasing for $k \ge k_0$ (e.g. $k_0 = 2$ in Example 45), setting $a_1 = \cdots = a_{k_0-1} := a_{k_0}$ produces a valid nonincreasing sequence on $\mathbb{N}$ with identical tail convergence.</p>`,
          contentZh: String.raw`<p><strong>定理 36（柯西凝聚判别法 / 柯西定理，讲义 p. 39）：</strong> 考察级数 $\sum_{k=1}^\infty a_k$。若 $\{a_k\}$ 为<strong>非负且非增的数列</strong>（$a_1 \ge a_2 \ge \cdots \ge 0$），则</p>
          $$\sum_{k=1}^\infty a_k \text{ 收敛} \iff \sum_{k=1}^\infty 2^k a_{2^k} \text{ 收敛}.$$
          <p><em>起始下标说明：</em> 由去前有限项不改敛散性（定理 25），凝聚级数从 $k = 0$、$k = 1$ 或任意 $k = K$ 开始敛散性完全一致。类似地，若原级数仅自 $k \ge k_0$ 起有定义且非增（如例 45 自 $k = 2$ 起），可令前 $k_0 - 1$ 项均等于 $a_{k_0}$ 而不改变原级数尾部敛散性。</p>`,
          noteEn: String.raw`<strong>Why monotonicity is indispensable (both directions fail without it!):</strong>
          <ul>
            <li><em>Condensed converges $\not\Rightarrow$ original converges:</em> Let $a_k = 0$ if $k = 2^m$ ($m \ge 1$) and $a_k = \frac{1}{k}$ otherwise. Then $\sum_{m=1}^\infty 2^m a_{2^m} = 0$ converges, yet $\sum a_k = \sum_{k=1}^\infty \frac{1}{k} - \sum_{m=1}^\infty \frac{1}{2^m}$ diverges!</li>
            <li><em>Original converges $\not\Rightarrow$ condensed converges:</em> Let $b_k = \frac{1}{k}$ if $k = 2^m$ ($m \ge 1$) and $b_k = 0$ otherwise. Then $\sum b_k = \sum_{m=1}^\infty \frac{1}{2^m} = 1$ converges, yet $\sum_{m=1}^\infty 2^m b_{2^m} = \sum_{m=1}^\infty 1 = \infty$ diverges!</li>
          </ul>
          Always explicitly verify $a_k \ge 0$ and $a_k \ge a_{k+1}$ before citing Theorem 36.`,
          noteZh: String.raw`<strong>为什么“非增”前提缺一不可（双向均存在反例）：</strong>
          <ul>
            <li><em>凝聚收敛 $\not\Rightarrow$ 原级数收敛：</em> 令 $k = 2^m$ 时 $a_k = 0$、其余 $a_k = \frac{1}{k}$。则 $\sum 2^m a_{2^m} = 0$ 收敛，但原级数为调和级数减去收敛等比级数 $\sum \frac{1}{2^m}$，仍然发散！</li>
            <li><em>原级数收敛 $\not\Rightarrow$ 凝聚收敛：</em> 令 $k = 2^m$ 时 $b_k = \frac{1}{k}$、其余 $b_k = 0$。则 $\sum b_k = \sum \frac{1}{2^m} = 1$ 收敛，但凝聚级数 $\sum 2^m b_{2^m} = \sum 1 = \infty$ 发散！</li>
          </ul>
          因此在考场上调用定理 36 前，务必明确写清非负性与非增性。`,
          proofEn: String.raw`<p><strong>Proof of Theorem 36 (Two-Way Dyadic Bracketing, Notes p. 39):</strong></p>
          <p>Since $a_k \ge 0$ and $2^k a_{2^k} \ge 0$, both partial-sum sequences $\left\{\sum_{k=1}^n a_k\right\}$ and $\left\{\sum_{k=1}^m 2^k a_{2^k}\right\}$ are nondecreasing. By the Monotone Convergence Theorem (Theorem 14), each series converges iff its partial sums are bounded above.</p>
          <ol>
            <li><strong>"If" direction ($\sum 2^k a_{2^k}$ converges $\implies \sum a_k$ converges):</strong> Suppose $C := \sum_{k=1}^\infty 2^k a_{2^k} < \infty$. For any $n \in \mathbb{N}$, pick $m \in \mathbb{N}$ such that $n < 2^m$ (so $n \le 2^{m+1} - 1$). Grouping into dyadic blocks and bounding each term by the leftmost term of its block (since $\{a_k\}$ is nonincreasing) gives
            $$\sum_{k=1}^n a_k \le \sum_{k=1}^{2^{m+1}-1} a_k = a_1 + (a_2 + a_3) + (a_4 + a_5 + a_6 + a_7) + \cdots + (a_{2^m} + \cdots + a_{2^{m+1}-1})$$
            $$\le a_1 + 2a_2 + 4a_4 + \cdots + 2^m a_{2^m} = a_1 + \sum_{k=1}^m 2^k a_{2^k} \le a_1 + C.$$
            Hence the nondecreasing sequence $\left\{\sum_{k=1}^n a_k\right\}$ is bounded above by $a_1 + C$, so $\sum_{k=1}^\infty a_k$ converges by Theorem 14.</li>
            <li><strong>"Only if" direction ($\sum a_k$ converges $\implies \sum 2^k a_{2^k}$ converges):</strong> Suppose $S := \sum_{k=1}^\infty a_k < \infty$. For any $m \in \mathbb{N}$, pick $n \in \mathbb{N}$ with $n > 2^m$. Grouping up to $2^m$ and bounding each block from below by its rightmost term (since $\{a_k\}$ is nonincreasing) gives
            $$\sum_{k=1}^n a_k \ge \sum_{k=1}^{2^m} a_k = a_1 + a_2 + (a_3 + a_4) + (a_5 + \cdots + a_8) + \cdots + (a_{2^{m-1}+1} + \cdots + a_{2^m})$$
            $$\ge a_1 + a_2 + 2a_4 + 4a_8 + \cdots + 2^{m-1} a_{2^m} = a_1 + \frac{1}{2}\sum_{k=1}^m 2^k a_{2^k}.$$
            Rearranging yields $\sum_{k=1}^m 2^k a_{2^k} \le 2\sum_{k=1}^n a_k - 2a_1 \le 2S$ for all $m \in \mathbb{N}$. Thus the nondecreasing sequence $\left\{\sum_{k=1}^m 2^k a_{2^k}\right\}$ is bounded above by $2S$, so $\sum_{k=1}^\infty 2^k a_{2^k}$ converges by Theorem 14. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 36（倍增块夹逼双向证明，讲义 p. 39）：</strong></p>
          <p>由 $a_k \ge 0$ 知两列部分和 $\left\{\sum_{k=1}^n a_k\right\}$ 与 $\left\{\sum_{k=1}^m 2^k a_{2^k}\right\}$ 均非减。依单调收敛定理（定理 14），正项级数收敛当且仅当其部分和有上界。</p>
          <ol>
            <li><strong>充分性（$\sum 2^k a_{2^k}$ 收敛 $\implies \sum a_k$ 收敛）：</strong> 设 $C := \sum_{k=1}^\infty 2^k a_{2^k} < \infty$。对任意 $n \in \mathbb{N}$，取 $m \in \mathbb{N}$ 使 $n < 2^m$（从而 $n \le 2^{m+1} - 1$）。将和式按 $2$ 的幂次分组，利用 $\{a_k\}$ 非增把每组各项放大至该组首项：
            $$\sum_{k=1}^n a_k \le \sum_{k=1}^{2^{m+1}-1} a_k = a_1 + (a_2 + a_3) + (a_4 + \cdots + a_7) + \cdots + (a_{2^m} + \cdots + a_{2^{m+1}-1})$$
            $$\le a_1 + 2a_2 + 4a_4 + \cdots + 2^m a_{2^m} = a_1 + \sum_{k=1}^m 2^k a_{2^k} \le a_1 + C.$$
            因此非减部分和 $\left\{\sum_{k=1}^n a_k\right\}$ 有上界 $a_1 + C$，由定理 14 知 $\sum_{k=1}^\infty a_k$ 收敛。</li>
            <li><strong>必要性（$\sum a_k$ 收敛 $\implies \sum 2^k a_{2^k}$ 收敛）：</strong> 设 $S := \sum_{k=1}^\infty a_k < \infty$。对任意 $m \in \mathbb{N}$，取 $n \in \mathbb{N}$ 使 $n > 2^m$。截取前 $2^m$ 项并分组，利用 $\{a_k\}$ 非增把每组各项缩小至该组末项：
            $$\sum_{k=1}^n a_k \ge \sum_{k=1}^{2^m} a_k = a_1 + a_2 + (a_3 + a_4) + (a_5 + \cdots + a_8) + \cdots + (a_{2^{m-1}+1} + \cdots + a_{2^m})$$
            $$\ge a_1 + a_2 + 2a_4 + 4a_8 + \cdots + 2^{m-1} a_{2^m} = a_1 + \frac{1}{2}\sum_{k=1}^m 2^k a_{2^k}.$$
            移项得对一切 $m \in \mathbb{N}$ 均有 $\sum_{k=1}^m 2^k a_{2^k} \le 2\sum_{k=1}^n a_k - 2a_1 \le 2S$。故非减部分和 $\left\{\sum_{k=1}^m 2^k a_{2^k}\right\}$ 有上界 $2S$，由定理 14 知 $\sum_{k=1}^\infty 2^k a_{2^k}$ 收敛。 $\square$</li>
          </ol>`
        },
        {
          type: "example",
          labelEn: "Example 45 & Iterated Logarithmic Bertrand Series",
          labelZh: "例 45（对数 p-级数全分类）、2025–26 真题与二重对数级数",
          contentEn: String.raw`<p><strong>Example 45 (Notes p. 40):</strong> Determine for which $p \in \mathbb{R}$ the series $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ converges.</p>
          <ol>
            <li><strong>Case $p \le 0$:</strong> Since $\ln 2 \approx 0.693 < 1 < 1.099 \approx \ln 3$, we have $\ln k > 1$ for all <strong>$k \ge 3$</strong> (NOT $k = 2$!). Because $p \le 0$, $(\ln k)^p \le 1$ for all $k \ge 3$, hence
            $$\frac{1}{k(\ln k)^p} \ge \frac{1}{k} \qquad (\forall k \ge 3).$$
            Since the harmonic series $\sum_{k=3}^\infty \frac{1}{k}$ diverges (Example 36 &amp; Theorem 25), the Comparison Test (Theorem 23(b)) shows that $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ <strong>diverges</strong> for all $p \le 0$.</li>
            <li><strong>Case $p > 0$:</strong> For $k \ge 2$, both $k$ and $(\ln k)^p$ are positive and strictly increasing, so $a_k = \frac{1}{k(\ln k)^p}$ is positive and strictly decreasing. Computing the condensed terms for $k \ge 1$ gives
            $$2^k a_{2^k} = 2^k \cdot \frac{1}{2^k \big(\ln(2^k)\big)^p} = \frac{1}{(k\ln 2)^p} = \frac{1}{(\ln 2)^p}\cdot\frac{1}{k^p}.$$
            By Cauchy's Condensation Test (Theorem 36) and Example 38 ($p$-harmonic series), $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ converges iff $\sum_{k=1}^\infty \frac{1}{k^p}$ converges, i.e., iff <strong>$p > 1$</strong>.</li>
          </ol>
          <p><strong>Summary:</strong> $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ converges for $p > 1$ and diverges for $p \le 1$. Setting $p = 1$ immediately solves <strong>2025–26 Q2(c)</strong> ($\sum_{n=2}^\infty \frac{1}{n\ln n}$ diverges via condensed series $\frac{1}{\ln 2}\sum \frac{1}{k}$). Repeating Theorem 36 once more classifies the iterated logarithmic scale $\sum_{k=3}^\infty \frac{1}{k\ln k(\ln\ln k)^p}$ ($p > 1$ converges, $p \le 1$ diverges; full proof in Practice Question <code>sas-ch5-q13</code>).</p>
          <p><strong>Common Error $\to$ Why Wrong $\to$ Correct Method (2025–26 Q2(c)):</strong></p>
          <ul>
            <li><strong>Common Error:</strong> Guessing that $\sum \frac{1}{n\ln n}$ converges because $\frac{1}{n\ln n} < \frac{1}{n}$, OR forgetting the factor $2^k$ and testing $\sum a_{2^k} = \sum \frac{1}{2^k \cdot k\ln 2}$ (which wrongly converges!).</li>
            <li><strong>Why Wrong:</strong> Being smaller than a divergent series $\sum \frac{1}{n}$ proves NOTHING under Theorem 23; and dropping the block-length weight $2^k$ destroys Theorem 36!</li>
            <li><strong>Correct Method:</strong> Always multiply by $2^k$ in $2^k a_{2^k} = 2^k \cdot \frac{1}{2^k \ln(2^k)} = \frac{1}{k\ln 2}$, which cleanly cancels $2^k$ and exposes the divergent harmonic series $\frac{1}{\ln 2}\sum \frac{1}{k}$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>例 45（讲义 p. 40）：</strong> 讨论对任意实参数 $p \in \mathbb{R}$，级数 $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ 的敛散性。</p>
          <ol>
            <li><strong>情形一 $p \le 0$：</strong> 注意 $\ln 2 \approx 0.693 < 1 < 1.099 \approx \ln 3$，因此从 <strong>$k \ge 3$</strong> 起才有 $\ln k > 1$（$k = 2$ 时不成立！）。在 $p \le 0$ 下，对一切 $k \ge 3$ 有 $(\ln k)^p \le 1$，从而
            $$\frac{1}{k(\ln k)^p} \ge \frac{1}{k} \qquad (\forall k \ge 3).$$
            因调和级数 $\sum_{k=3}^\infty \frac{1}{k}$ 发散（例 36 与定理 25），由比较判别法（定理 23(b)）知原级数在 $p \le 0$ 时<strong>发散</strong>。</li>
            <li><strong>情形二 $p > 0$：</strong> 当 $k \ge 2$ 时，$k$ 与 $(\ln k)^p$ 均严格递增且为正，故 $a_k = \frac{1}{k(\ln k)^p}$ 为正且严格递减。计算凝聚项（$k \ge 1$）：
            $$2^k a_{2^k} = 2^k \cdot \frac{1}{2^k \big(\ln(2^k)\big)^p} = \frac{1}{(k\ln 2)^p} = \frac{1}{(\ln 2)^p}\cdot\frac{1}{k^p}.$$
            由柯西凝聚判别法（定理 36）与 $p$-调和级数结论（例 38），原级数收敛当且仅当 $\sum_{k=1}^\infty \frac{1}{k^p}$ 收敛，即 <strong>$p > 1$</strong>。</li>
          </ol>
          <p><strong>总结论：</strong> $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ 在 $p > 1$ 时收敛、在 $p \le 1$ 时发散。取 $p = 1$ 即直解 <strong>2025–26 真题 Q2(c)</strong>（$\sum_{n=2}^\infty \frac{1}{n\ln n}$ 经凝聚化为 $\frac{1}{\ln 2}\sum \frac{1}{k}$ 而发散）。再施一次凝聚即可分类二重对数级数 $\sum_{k=3}^\infty \frac{1}{k\ln k(\ln\ln k)^p}$（$p > 1$ 收敛、$p \le 1$ 发散，详证见综合题 <code>sas-ch5-q13</code>）。</p>
          <p><strong>常见错误 $\to$ 为什么错 $\to$ 正确写法（2025–26 Q2(c)）：</strong></p>
          <ul>
            <li><strong>常见错误：</strong> 因为 $\frac{1}{n\ln n} < \frac{1}{n}$ 就误判收敛；或在凝聚时漏乘权重 $2^k$，错算 $\sum a_{2^k} = \sum \frac{1}{2^k \cdot k\ln 2}$ 而误判收敛。</li>
            <li><strong>为什么错：</strong> 小于一个发散级数推不出任何结论（比较方向反了）；漏乘区间长度 $2^k$ 则彻底破坏定理 36。</li>
            <li><strong>正确写法：</strong> 写出完整凝聚项 $2^k a_{2^k} = 2^k \cdot \frac{1}{2^k \ln(2^k)} = \frac{1}{k\ln 2}$，消去 $2^k$ 后直接归约到发散的调和级数。</li>
          </ul>`,
          noteEn: String.raw`<strong>Why Example 45 starts the $p \le 0$ comparison at $k = 3$ instead of $k = 2$:</strong> At $p = -1$ and $k = 2$, $\frac{1}{2(\ln 2)^{-1}} = \frac{\ln 2}{2} \approx 0.347 < 0.5 = \frac{1}{2}$, so the inequality $\frac{1}{k(\ln k)^p} \ge \frac{1}{k}$ actually FAILS at $k = 2$! Starting at $k = 3$ (where $\ln 3 > \ln e = 1$) makes the comparison rigorous, and Theorem 25 handles the single dropped term $k = 2$.`,
          noteZh: String.raw`<strong>细节洞察 —— 为什么 $p \le 0$ 的比较必须从 $k = 3$ 开始：</strong> 取 $p = -1, k = 2$，有 $\frac{1}{2(\ln 2)^{-1}} = \frac{\ln 2}{2} \approx 0.347 < \frac{1}{2}$，所以不等式 $\frac{1}{k(\ln k)^p} \ge \frac{1}{k}$ 在 $k = 2$ 处并不成立！唯有从 $k = 3$ 起（因 $\ln 3 > \ln e = 1$）不等式才处处成立，再由定理 25 补回 $k = 2$ 单项。`
        }
      ]
    },
    {
      id: "3.6.5",
      titleEn: "3.6.5 Integral Test Companion & Master Convergence Strategy",
      titleZh: "3.6.5 积分判别法对照与级数敛散性综合决策策略",
      intuition: {
        en: String.raw`<p>In real exams, the hard part is rarely applying a single named test—it is recognizing <em>which</em> test to pick within 15 seconds and avoiding subtle logic traps. Moreover, the official 2025–26 Examiner Feedback for Q2(c) explicitly states that $\sum_{n=2}^\infty \frac{1}{n\ln n}$ may be solved <em>"either using the integral test or using a test of Cauchy."</em></p>
        <p>Think of the Integral Test as the continuous twin of Cauchy Condensation: instead of grouping discrete bars into dyadic blocks, we trap a staircase of unit-width rectangles of heights $f(N), f(N+1), \dots$ immediately above and below the smooth curve $y = f(x)$. Pairing this companion with a structured 6-step decision flowchart turns every convergence question into a calm, systematic checklist.</p>`,
        zh: String.raw`<p>考场上真正的难点往往不是记住某一条判别法，而是在十几秒内选对最省力的工具，并避开高频逻辑陷阱。同时，2025–26 年 Q2(c) 的官方考官反馈明确写明：判断 $\sum_{n=2}^\infty \frac{1}{n\ln n}$ 的敛散性，“既可以使用积分判别法（integral test），也可以使用柯西判别法（a test of Cauchy）”。</p>
        <p>可以把积分判别法视作柯西凝聚判别法的连续双胞胎：把离散的级数项看成宽度为 $1$ 的阶梯矩形面积，当 $f(x)$ 连续、非负且非增时，左端点矩形列与右端点矩形列恰好把曲线 $y = f(x)$ 下的面积严密夹在中间。将这一考试认可的补充工具与六步综合决策表整合起来，任何判敛题都能按部就班稳妥拿下。</p>`
      },
      concepts: [
        {
          type: "remark",
          labelEn: "Integral Test (Exam-Accepted Companion Remark)",
          labelZh: "注记：积分判别法（2025–26 考官反馈认可的补充判别法）",
          contentEn: String.raw`<p><strong>Provenance &amp; Scope Note:</strong> The Integral Test is <em>not</em> formally numbered in the J1SAS Lecture Notes (where Theorem 36 plays the primary role), yet the official <strong>2025–26 Examiner Feedback (Q2(c))</strong> explicitly accepts it as an alternative to Cauchy's Condensation Test.</p>
          <p><strong>Statement (Integral Test):</strong> Let $N \in \mathbb{N}$ and let $f : [N, \infty) \to [0, \infty)$ be a <strong>continuous, nonnegative, and nonincreasing</strong> function. Then the series $\sum_{k=N}^\infty f(k)$ and the improper integral $\int_N^\infty f(x)\,dx := \lim_{M\to\infty} \int_N^M f(x)\,dx$ converge or diverge together:</p>
          $$\sum_{k=N}^\infty f(k) \text{ converges} \iff \int_N^\infty f(x)\,dx < \infty.$$
          <p><strong>Side-by-Side Comparison on 2025–26 Q2(c) ($\sum_{n=2}^\infty \frac{1}{n\ln n}$):</strong></p>
          <table class="step-table">
            <thead>
              <tr><th>Method</th><th>Hypotheses Verified</th><th>Key Calculation</th><th>Verdict</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Cauchy Condensation (Thm. 36)</strong></td><td>$a_n = \frac{1}{n\ln n} > 0$, strictly decreasing for $n \ge 2$</td><td>$2^k a_{2^k} = \frac{1}{k\ln 2}$; harmonic series diverges</td><td>Diverges</td></tr>
              <tr><td><strong>Integral Test (Companion)</strong></td><td>$f(x) = \frac{1}{x\ln x}$ continuous, positive, decreasing on $[2, \infty)$</td><td>$\int_2^M \frac{dx}{x\ln x} = [\ln(\ln x)]_2^M = \ln(\ln M) - \ln(\ln 2) \to \infty$</td><td>Diverges</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p><strong>来源与考试口径说明：</strong> 积分判别法在本课程 J1SAS 讲义中<em>并未正式编号</em>（讲义主推定理 36 柯西凝聚判别法），但在 <strong>2025–26 年 Q2(c) 官方考官反馈</strong>中被明确列为与柯西凝聚判别法并列的得分解法。</p>
          <p><strong>积分判别法（Integral Test）表述：</strong> 设 $N \in \mathbb{N}$，函数 $f : [N, \infty) \to [0, \infty)$ 在 $[N, \infty)$ 上<strong>连续、非负且非增</strong>，则正项级数 $\sum_{k=N}^\infty f(k)$ 与反常积分 $\int_N^\infty f(x)\,dx := \lim_{M\to\infty} \int_N^M f(x)\,dx$ 同敛散：</p>
          $$\sum_{k=N}^\infty f(k) \text{ 收敛} \iff \int_N^\infty f(x)\,dx < \infty.$$
          <p><strong>在 2025–26 真题 Q2(c)（$\sum_{n=2}^\infty \frac{1}{n\ln n}$）上的双解法对照：</strong></p>
          <table class="step-table">
            <thead>
              <tr><th>方法</th><th>必须交代的前提</th><th>核心计算</th><th>结论</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>柯西凝聚判别法（定理 36）</strong></td><td>$a_n = \frac{1}{n\ln n} > 0$ 且自 $n \ge 2$ 起严格递减</td><td>$2^k a_{2^k} = \frac{1}{k\ln 2}$，归约为发散调和级数</td><td>发散</td></tr>
              <tr><td><strong>积分判别法（补充认可）</strong></td><td>$f(x) = \frac{1}{x\ln x}$ 在 $[2, \infty)$ 上连续、正值、递减</td><td>$\int_2^M \frac{dx}{x\ln x} = [\ln(\ln x)]_2^M = \ln(\ln M) - \ln(\ln 2) \to \infty$</td><td>发散</td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<strong>Why monotonicity cannot be omitted in the Integral Test:</strong> Consider the continuous nonnegative function $f(x) = \sin^2(\pi x)$ on $[1, \infty)$. At every integer $k \in \mathbb{N}$, $f(k) = \sin^2(k\pi) = 0$, so $\sum_{k=1}^\infty f(k) = 0$ trivially converges; yet $\int_1^M \sin^2(\pi x)\,dx = \frac{M - 1}{2} - \frac{\sin(2\pi M)}{4\pi} \to \infty$ (as $M \to \infty$) diverges! Also remember: when a series converges via the Integral Test, the value of the integral $\int_N^\infty f(x)\,dx$ is NOT equal to the sum $\sum_{k=N}^\infty f(k)$—it only gives the bracket $\int_N^\infty f(x)\,dx \le \sum_{k=N}^\infty f(k) \le f(N) + \int_N^\infty f(x)\,dx$.`,
          noteZh: String.raw`<strong>为什么积分判别法同样不能省去“非增”条件：</strong> 取连续非负函数 $f(x) = \sin^2(\pi x)$（$x \ge 1$），在所有整数点上 $f(k) = 0$，故级数 $\sum_{k=1}^\infty f(k) = 0$ 收敛；但反常积分 $\int_1^M \sin^2(\pi x)\,dx = \frac{M - 1}{2} - \frac{\sin(2\pi M)}{4\pi} \to \infty$（$M \to \infty$）发散！此外切记：即使两者都收敛，积分值 $\int_N^\infty f(x)\,dx$ 也不等于级数和，仅提供双侧估计 $\int_N^\infty f(x)\,dx \le \sum_{k=N}^\infty f(k) \le f(N) + \int_N^\infty f(x)\,dx$。`,
          proofEn: String.raw`<p><strong>Area-Bracketing Proof of the Integral Test:</strong></p>
          <ol>
            <li><strong>Unit-interval monotonicity bounds:</strong> For every integer $k \ge N$ and every $x \in [k, k+1]$, because $f$ is nonincreasing we have $f(k+1) \le f(x) \le f(k)$. Integrating over $[k, k+1]$ yields
            $$f(k+1) \le \int_k^{k+1} f(x)\,dx \le f(k).$$</li>
            <li><strong>Summing from $k = N$ to $n$:</strong> Adding the inequalities over $k = N, N+1, \dots, n$ telescopes the integrals into a single interval $[N, n+1]$:
            $$\sum_{k=N+1}^{n+1} f(k) \le \int_N^{n+1} f(x)\,dx \le \sum_{k=N}^{n} f(k).$$
            Equivalently, putting $S_n := \sum_{k=N}^n f(k)$ and $I_n := \int_N^n f(x)\,dx$, we obtain for all $n \ge N$:
            $$I_{n+1} \le S_n \le f(N) + I_n.$$</li>
            <li><strong>Equivalence via MCT (Theorem 14):</strong> Since $f \ge 0$, both $S_n$ and $M \mapsto \int_N^M f(x)\,dx$ are nondecreasing. If $\int_N^\infty f(x)\,dx = I < \infty$, then $S_n \le f(N) + I$ is bounded above, so $\sum_{k=N}^\infty f(k)$ converges. Conversely, if $\sum_{k=N}^\infty f(k) = S < \infty$, then for any $M \ge N$, choosing $n = [M]$ gives $\int_N^M f(x)\,dx \le \int_N^{n+1} f(x)\,dx \le S_n \le S$, so $\lim_{M\to\infty}\int_N^M f(x)\,dx$ exists and is finite. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>积分判别法的矩形面积夹逼证明：</strong></p>
          <ol>
            <li><strong>单位区间上的积分夹逼：</strong> 对任意整数 $k \ge N$ 与 $x \in [k, k+1]$，由 $f$ 非增得 $f(k+1) \le f(x) \le f(k)$，在 $[k, k+1]$ 上积分得
            $$f(k+1) \le \int_k^{k+1} f(x)\,dx \le f(k).$$</li>
            <li><strong>从 $k = N$ 累加至 $n$：</strong> 将上述不等式对 $k = N, \dots, n$ 求和，中间积分无缝拼接为 $\int_N^{n+1} f(x)\,dx$：
            $$\sum_{k=N+1}^{n+1} f(k) \le \int_N^{n+1} f(x)\,dx \le \sum_{k=N}^{n} f(k).$$
            记 $S_n := \sum_{k=N}^n f(k)$、$I_n := \int_N^n f(x)\,dx$，即得对一切 $n \ge N$ 成立的双侧不等式 $I_{n+1} \le S_n \le f(N) + I_n$。</li>
            <li><strong>由单调有界性推出等价：</strong> 因 $f \ge 0$，$S_n$ 与 $M \mapsto \int_N^M f(x)\,dx$ 均非减。若反常积分有限（值为 $I$），则 $S_n \le f(N) + I$ 有上界，由定理 14 知级数收敛；反之若级数收敛（和为 $S$），对任意 $M \ge N$ 取 $n = [M]$ 得 $\int_N^M f(x)\,dx \le I_{n+1} \le S_n \le S$，故反常积分收敛。 $\square$</li>
          </ol>`
        },
        {
          type: "method",
          labelEn: "Master 6-Step Convergence & Absolute/Conditional Classification Flowchart",
          labelZh: "级数敛散性与绝对/条件三分类六步综合决策表",
          contentEn: String.raw`<p>When an exam asks you to decide whether $\sum a_n$ converges—or to classify it as <strong>absolutely convergent, conditionally convergent, or divergent</strong>—execute these six steps in order:</p>
          <table class="step-table">
            <thead>
              <tr><th>Step</th><th>Visual Cue / Structure of $a_n$</th><th>Test to Run First</th><th>Decisive Outcome</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1. Null Test</strong></td><td>Any series (especially $\sin(n\pi/2)$, $n^{1/n}$, $(1-1/n)^n$, rational $\deg P \ge \deg Q$)</td><td>Check $\lim_{n\to\infty} a_n$ (or $|a_n|$)</td><td>If $a_n \not\to 0$ (or limit DNE) $\implies$ <strong>Diverges</strong> immediately!</td></tr>
              <tr><td><strong>2. Direct Form</strong></td><td>$c r^n$ or partial-fraction telescoping $\frac{1}{(an+b)(an+c)}$</td><td>Geometric (Ex. 35) or Telescoping (Ex. 34)</td><td>Gives BOTH convergence and <strong>exact value</strong>!</td></tr>
              <tr><td><strong>3. Take $|a_n|$</strong></td><td>Sign-changing or positive terms</td><td>Test $\sum |a_n|$ using Steps 4–5</td><td>If $\sum |a_n|$ converges $\implies$ <strong>Absolutely convergent</strong> (STOP).</td></tr>
              <tr><td><strong>4. Exponential / Factorial</strong></td><td>$n!$, $(2n)!$, $c^n$, products $\to$ <strong>Ratio</strong>;<br>$n$th powers like $\frac{6^n}{n^n}$, $(\cdot)^{n^2}$ $\to$ <strong>Root</strong></td><td>Ratio Test (Thm. 32) or Root Test (Thm. 34 / Thm. 33)</td><td>$l < 1 \implies$ <strong>Absolutely convergent</strong>;<br>$l > 1 \implies$ <strong>Diverges</strong> (STOP);<br>$l = 1 \implies$ go to Step 5.</td></tr>
              <tr><td><strong>5. Algebraic / Logarithmic</strong></td><td>Rational/radical powers of $n$ $\to$ <strong>Comparison / Limit Comparison</strong> with $\sum \frac{1}{n^p}$;<br>Logs $\frac{1}{n(\ln n)^p}$ $\to$ <strong>Cauchy Condensation / Integral Test</strong></td><td>Thm. 23–24, Ex. 38, Thm. 36, or Integral Test</td><td>Decides $\sum |a_n|$ cleanly. If positive series diverges $\implies$ <strong>Diverges</strong> (STOP). If sign-changing and $\sum |a_n|$ diverges $\implies$ go to Step 6.</td></tr>
              <tr><td><strong>6. Sign Cancellation</strong></td><td>Alternating $(-1)^n b_n$ or $(-1)^{n-1} b_n$ where $\sum b_n$ already diverged</td><td>Leibniz Test (Thm. 35): verify BOTH $b_n \ge b_{n+1}$ AND $b_n \to 0$</td><td>Both hold $\implies$ <strong>Conditionally convergent</strong>.<br>Monotonicity fails $\implies$ split/rationalize (see <code>sas-ch5-q14</code>)!</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p>面对考场上的级数判敛题，尤其是要求在<strong>绝对收敛 / 条件收敛 / 发散</strong>三者中做出严格定性的题目，按以下六步顺序推进最为高效稳妥：</p>
          <table class="step-table">
            <thead>
              <tr><th>步骤</th><th>通项 $a_n$ 特征信号</th><th>首选判别工具</th><th>判定结果与下一步</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>第 1 步：项趋零</strong></td><td>一切级数（尤其警惕 $\sin(n\pi/2)$、$n^{1/n}$、$(1-1/n)^n$、同阶分式）</td><td>检验 $\lim_{n\to\infty} a_n$（或 $|a_n|$）是否为 $0$</td><td>若 $a_n \not\to 0$ 或极限不存在 $\implies$ 直接判<strong>发散</strong>（结束）！</td></tr>
              <tr><td><strong>第 2 步：认标准型</strong></td><td>$c r^n$ 等比型，或可裂项分式 $\frac{1}{(an+b)(an+c)}$</td><td>等比级数（例 35）或裂项部分和（例 34）</td><td>同时得出敛散性与<strong>精确和</strong>！</td></tr>
              <tr><td><strong>第 3 步：加绝对值</strong></td><td>含 $(-1)^n$、$\sin n$ 等变号项或正项</td><td>先对 $\sum |a_n|$ 执行第 4–5 步</td><td>若 $\sum |a_n|$ 收敛 $\implies$ <strong>绝对收敛</strong>（结束）。</td></tr>
              <tr><td><strong>第 4 步：比值/根值</strong></td><td>含阶乘 $n!$、$(2n)!$、连乘积 $\to$ <strong>比值法</strong>；<br>含 $n$ 次幂如 $\frac{6^n}{n^n}$、$(\cdot)^{n^2}$ $\to$ <strong>根值法</strong></td><td>比值判别法（定理 32）或根值判别法（定理 34 / 33）</td><td>$l < 1 \implies$ <strong>绝对收敛</strong>；<br>$l > 1 \implies$ <strong>发散</strong>（结束，绝非条件收敛）；<br>$l = 1 \implies$ 转第 5 步。</td></tr>
              <tr><td><strong>第 5 步：比较/凝聚</strong></td><td>有理式或根式幂次 $\to$ 与 $\sum \frac{1}{n^p}$ 做<strong>比较/极限比较</strong>；<br>含 $\ln n$ $\to$ <strong>柯西凝聚 / 积分判别法</strong></td><td>定理 23–24、例 38、定理 36 或积分判别法</td><td>定出 $\sum |a_n|$ 敛散性：若原级数正项且发散 $\implies$ <strong>发散</strong>（结束）；若变号且 $\sum |a_n|$ 发散 $\implies$ 转第 6 步。</td></tr>
              <tr><td><strong>第 6 步：交错抵消</strong></td><td>$\sum |a_n|$ 已判发散的交错级数 $\sum (-1)^n b_n$</td><td>莱布尼茨判别法（定理 35）：逐条核验 $b_n \ge b_{n+1}$ 与 $b_n \to 0$</td><td>两条均成立 $\implies$ <strong>条件收敛</strong>；<br>若不单调 $\implies$ 尝试有理化拆分（见 <code>sas-ch5-q14</code>）。</td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<strong>Important wording discipline for positive series in 3-way questions:</strong> When a question asks whether a <em>positive</em> series like $\sum_{n=1}^\infty \frac{n}{3^n}$ (2023–24 Q1(f)(i)) is absolutely convergent, conditionally convergent, or divergent, explicitly state <strong>"absolutely convergent"</strong> (since $a_n = |a_n| > 0$, convergence and absolute convergence coincide)—writing only "convergent" leaves the 3-way classification incomplete.`,
          noteZh: String.raw`<strong>三分类题的答题措辞规范：</strong> 当题目要求回答“绝对收敛、条件收敛还是发散”时，哪怕待判级数是纯正项级数（如 2023–24 Q1(f)(i) 的 $\sum \frac{n}{3^n}$），结论句也务必明确写出<strong>“绝对收敛（absolutely convergent）”</strong>（因为 $a_n > 0$ 时 $|a_n| = a_n$），不要只写笼统的“收敛”。`
        },
        {
          type: "warning",
          labelEn: "Five High-Frequency Exam Traps from 2023–26 Examiner Feedback",
          labelZh: "警示：2023–26 三年官方考官反馈揭示的五大高频失分陷阱",
          contentEn: String.raw`<p>Every trap below is extracted directly from J1SAS official examiner feedback (2023–24, 2024–25, 2025–26):</p>
          <table class="step-table">
            <thead>
              <tr><th>Examiner Trap &amp; Paper</th><th>Common Student Error</th><th>Why It Fails</th><th>Correct Rigorous Argument</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1. Loose Growth Claims</strong><br>(2024–25 Q2(e))</td><td>Writing "$n!$ grows much faster than $1000^n$, so $\sum \frac{1000^n}{n!}$ converges."</td><td>Informal comparison earns 0 marks; even $a_n \to 0$ does not prove series convergence.</td><td>Compute $\frac{a_{n+1}}{a_n} = \frac{1000}{n+1} \to 0 < 1$ and cite Ratio Test (Thm. 32).</td></tr>
              <tr><td><strong>2. Forgetting $n^{1/n}\to 1$</strong><br>(2024–25 Q2(d))</td><td>Applying Leibniz to $\sum \frac{(-1)^n}{n^{1/n}}$ assuming $n^{1/n}\to\infty$.</td><td>Actually $n^{1/n}\to 1$ (Ex. 25), so $|a_n|\to 1 \neq 0$.</td><td>Cite $n^{1/n}\to 1 \implies a_n \not\to 0$, so diverges by Null Test.</td></tr>
              <tr><td><strong>3. Sub-Series Fallacy</strong><br>(2025–26 Q2(b))</td><td>Arguing $\sum a_n$ diverges because two sub-series $\sum a_{n_k} \neq \sum a_{m_k}$.</td><td><strong>False!</strong> Counterexample from feedback: $a_n = (1/2)^n$ has odd sub-series $\frac{2}{3} \neq \frac{1}{3}$ (even sub-series), yet $\sum (1/2)^n = 1$ converges!</td><td>For $\sum \sin(n\pi/2)$, show the <em>terms</em> $\sin(n\pi/2) \not\to 0$ (using subsequences $n=4k+1 \mapsto 1$, $n=2k \mapsto 0$) and apply the Null Test.</td></tr>
              <tr><td><strong>4. Misreading $l > 1$ or $l = 1$</strong><br>(2023–24 Q1(f))</td><td>Claiming $\lim\left|\frac{a_{n+1}}{a_n}\right| > 1$ only disproves absolute convergence, or claiming $l = 1$ means divergence.</td><td>$l > 1$ forces $|a_n| \ge |a_N| > 0$, so $a_n \not\to 0$ (diverges outright!); $l = 1$ proves nothing ($\sum 1/k^2$ vs $\sum 1/k$).</td><td>State divergence immediately when $l > 1$; switch to Comparison / Condensation / Leibniz when $l = 1$.</td></tr>
              <tr><td><strong>5. Skipping Hypotheses</strong><br>(Notes Sec. 3.6.3–3.6.4)</td><td>Citing Leibniz or Cauchy Condensation without checking monotonicity or nonnegativity.</td><td>Without monotonicity, BOTH Theorem 35 and Theorem 36 fail (see counterexamples in Sec. 3.6.3–3.6.4).</td><td>Verify $a_k \ge 0$ and $a_k \ge a_{k+1}$ explicitly (algebraic difference, ratio $\le 1$, or monotonic elementary function).</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p>以下五大失分陷阱均直接提炼自 2023–24、2024–25、2025–26 三年 J1SAS 官方考官反馈：</p>
          <table class="step-table">
            <thead>
              <tr><th>陷阱与出处真题</th><th>常见错误写法</th><th>失分原因剖析</th><th>正确严谨写法</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1. 口头比阶不给分</strong><br>（2024–25 Q2(e)）</td><td>只写“$n!$ 比 $1000^n$ 增长快得多，故 $\sum \frac{1000^n}{n!}$ 收敛”。</td><td>表述过于松散考官不给分；且通项趋零绝不等于级数收敛。</td><td>严格算比值 $\frac{a_{n+1}}{a_n} = \frac{1000}{n+1} \to 0 < 1$ 并引用定理 32。</td></tr>
              <tr><td><strong>2. 忘掉 $n^{1/n}\to 1$</strong><br>（2024–25 Q2(d)）</td><td>误以为 $n^{1/n}\to\infty$，对 $\sum \frac{(-1)^n}{n^{1/n}}$ 误套莱布尼茨判收敛。</td><td>实为 $n^{1/n}\to 1$（例 25），导致 $|a_n|\to 1 \neq 0$。</td><td>先由 $n^{1/n}\to 1$ 推出通项不趋零，再用项趋零判别法判发散。</td></tr>
              <tr><td><strong>3. 子级数不等谬误</strong><br>（2025–26 Q2(b)）</td><td>认为取两个子级数 $\sum a_{n_k} \neq \sum a_{m_k}$ 就能证 $\sum a_n$ 发散。</td><td><strong>逻辑错误！</strong>考官举反例 $a_n = (1/2)^n$：奇数项之和 $\frac{2}{3} \neq$ 偶数项之和 $\frac{1}{3}$，但原级数收敛于 $1$！</td><td>对 $\sum \sin(n\pi/2)$ 应证<strong>通项数列</strong>的子列有不同极限（$n=4k+1$ 为 $1$，$n=2k$ 为 $0$），故通项不趋零，由项趋零判别法判发散。</td></tr>
              <tr><td><strong>4. 误读 $l > 1$ 与 $l = 1$</strong><br>（2023–24 Q1(f)）</td><td>以为 $\lim\left|\frac{a_{n+1}}{a_n}\right| > 1$ 还要查条件收敛，或以为 $l = 1$ 必发散。</td><td>$l > 1$ 导致 $|a_n| \ge |a_N| > 0$，通项不趋零直接发散；$l = 1$ 对 $\sum \frac{1}{k^2}$ 与 $\sum \frac{1}{k}$ 一敛一散。</td><td>$l > 1$ 直接下发散结论；$l = 1$ 立刻切换比较、凝聚或莱布尼茨法。</td></tr>
              <tr><td><strong>5. 漏检单调性前提</strong><br>（讲义 3.6.3–3.6.4）</td><td>套用莱布尼茨或柯西凝聚时不验证非增、非负。</td><td>一旦不单调，定理 35 与定理 36 均有反例彻底失效。</td><td>用通分作差、比值 $\le 1$ 或初等函数单调性明确写出非增证明。</td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<strong>Distinguish "subsequence of partial sums" from "sub-series of terms":</strong> If two subsequences of the <em>partial sums</em> $\{s_{n_k}\}$ and $\{s_{m_k}\}$ have different limits, then $\{s_n\}$ diverges and hence $\sum a_n$ diverges (Theorem 17). The 2025–26 Q2(b) fallacy confused partial sums with sums of disjoint subsets of terms ($\sum a_{n_k}$ vs $\sum a_{m_k}$)!`,
          noteZh: String.raw`<strong>区分“部分和的子列”与“项的子级数”：</strong> 如果<strong>部分和数列</strong> $\{s_n\}$ 的两个子列 $\{s_{n_k}\}$ 与 $\{s_{m_k}\}$ 收敛到不同极限，则 $\{s_n\}$ 发散从而原级数发散（定理 17）。2025–26 Q2(b) 考官批注的谬误，正是把“部分和子列”错当成了“把级数挑出一部分项重新求和（子级数）”！`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "sas-ch5-ex1",
      sourceEn: "Lecture Notes Post-Theorem 32 Check (Notes p. 37) — Ratio Test l = 1 Inconclusive Verification",
      sourceZh: "讲义定理 32 留白检验（讲义 p. 37）—— 比值判别法 l = 1 失效验证",
      questionEn: String.raw`<p>Following Theorem 32 (Ratio Test, Notes p. 37), verify explicitly that both $\sum_{k=1}^\infty \frac{1}{k^2}$ and $\sum_{k=1}^\infty \frac{1}{k}$ have ratio limit $l = 1$, yet one converges and the other diverges. Explain also why $\sum_{k=1}^\infty \frac{1}{k}$ does not contradict Theorem 31(a) (d'Alembert Test) even though $\frac{a_{k+1}}{a_k} < 1$ for every $k \ge 1$.</p>`,
      questionZh: String.raw`<p>按讲义第 37 页定理 32（比值判别法）后的检验要求，显式验证 $\sum_{k=1}^\infty \frac{1}{k^2}$ 与 $\sum_{k=1}^\infty \frac{1}{k}$ 的相邻项比值极限均为 $l = 1$，但前者收敛而后者发散。进一步说明：为什么 $\sum_{k=1}^\infty \frac{1}{k}$ 对一切 $k \ge 1$ 都满足 $\frac{a_{k+1}}{a_k} < 1$，却并不与定理 31(a)（达朗贝尔判别法）矛盾？</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Compute $\lim_{k\to\infty} \frac{a_{k+1}}{a_k}$ directly for both $p$-series and contrast the uniform-bound requirement $\frac{a_{k+1}}{a_k} \le l < 1$ of Theorem 31(a) against mere pointwise strict inequality $< 1$.</p>
      <ol>
        <li><strong>Convergent series $\sum_{k=1}^\infty \frac{1}{k^2}$:</strong> Set $a_k = \frac{1}{k^2} > 0$. Computing the ratio of consecutive terms gives
        $$\frac{a_{k+1}}{a_k} = \frac{k^2}{(k+1)^2} = \frac{1}{\left(1 + \frac{1}{k}\right)^2} \xrightarrow{k\to\infty} \frac{1}{1^2} = 1.$$
        Yet $\sum_{k=1}^\infty \frac{1}{k^2}$ <strong>converges</strong> (Example 38, $p = 2 > 1$).</li>
        <li><strong>Divergent series $\sum_{k=1}^\infty \frac{1}{k}$:</strong> Set $b_k = \frac{1}{k} > 0$. Computing the ratio gives
        $$\frac{b_{k+1}}{b_k} = \frac{k}{k+1} = \frac{1}{1 + \frac{1}{k}} \xrightarrow{k\to\infty} 1.$$
        Yet the harmonic series $\sum_{k=1}^\infty \frac{1}{k}$ <strong>diverges</strong> (Example 36). Therefore $l = 1$ in Theorem 32 is genuinely inconclusive.</li>
        <li><strong>Why no contradiction with Theorem 31(a):</strong> Although $\frac{b_{k+1}}{b_k} = \frac{k}{k+1} < 1$ for every $k \in \mathbb{N}$, Theorem 31(a) requires a <strong>fixed constant $l \in (0, 1)$</strong> and $N \ge 1$ such that $\frac{b_{k+1}}{b_k} \le l$ for all $k \ge N$. For any candidate $l < 1$, choosing $k > \frac{l}{1 - l}$ gives $\frac{k}{k+1} > l$, so no such $l < 1$ exists. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 直接算出两个 $p$-级数的相邻项比值极限均为 $1$，并区分“逐项小于 $1$”与定理 31(a) 所要求的“存在一致常数上界 $l < 1$”。</p>
      <ol>
        <li><strong>收敛例 $\sum_{k=1}^\infty \frac{1}{k^2}$：</strong> 记 $a_k = \frac{1}{k^2} > 0$，计算相邻项比值得
        $$\frac{a_{k+1}}{a_k} = \frac{k^2}{(k+1)^2} = \frac{1}{\left(1 + \frac{1}{k}\right)^2} \xrightarrow{k\to\infty} 1,$$
        而由例 38（$p = 2 > 1$）知 $\sum_{k=1}^\infty \frac{1}{k^2}$ <strong>收敛</strong>。</li>
        <li><strong>发散例 $\sum_{k=1}^\infty \frac{1}{k}$：</strong> 记 $b_k = \frac{1}{k} > 0$，计算比值得
        $$\frac{b_{k+1}}{b_k} = \frac{k}{k+1} = \frac{1}{1 + \frac{1}{k}} \xrightarrow{k\to\infty} 1,$$
        而由例 36 知调和级数 $\sum_{k=1}^\infty \frac{1}{k}$ <strong>发散</strong>。由此证实定理 32 在 $l = 1$ 时无法判定敛散性。</li>
        <li><strong>为何不与定理 31(a) 矛盾：</strong> 虽然对每个 $k \ge 1$ 都有 $\frac{b_{k+1}}{b_k} = \frac{k}{k+1} < 1$，但定理 31(a) 要求存在与 $k$ 无关的<strong>固定常数 $l \in (0, 1)$</strong> 及 $N \ge 1$ 使 $k \ge N$ 时恒有 $\frac{b_{k+1}}{b_k} \le l$。对任何给定 $l < 1$，只要取 $k > \frac{l}{1 - l}$ 就有 $\frac{k}{k+1} > l$，因此这样的常数 $l$ 不存在。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`In real analysis, a pointwise strict inequality $x_k < 1$ never replaces a uniform gap $x_k \le l < 1$. Whenever a series decays only polynomially ($1/k^p$), $\frac{a_{k+1}}{a_k} \to 1$ automatically and you must switch to comparison tests.`,
      keyPointZh: String.raw`分析中“逐项 $< 1$”与“存在固定上界 $l < 1$”有本质差别。任何按多项式阶衰减的级数（如 $1/k^p$）比值极限都必为 $1$，应直接改用比较或极限比较判别法。`
    },
    {
      id: "sas-ch5-ex2",
      sourceEn: "Lecture Notes Post-Theorem 34 Check (Notes p. 38) — Root Test l = 1 Inconclusive Verification",
      sourceZh: "讲义定理 34 留白检验（讲义 p. 38）—— 根值判别法 l = 1 失效验证",
      questionEn: String.raw`<p>Following Theorem 34 (Root Test, Notes p. 38), verify rigorously using $\lim_{k\to\infty} \sqrt[k]{k} = 1$ (Example 25) that both $\sum_{k=1}^\infty \frac{1}{k^2}$ and $\sum_{k=1}^\infty \frac{1}{k}$ yield root limit $l = 1$, confirming that the Root Test is inconclusive when $l = 1$.</p>`,
      questionZh: String.raw`<p>按讲义第 38 页定理 34（根值判别法）后的检验要求，利用 $\lim_{k\to\infty} \sqrt[k]{k} = 1$（例 25）严格验证 $\sum_{k=1}^\infty \frac{1}{k^2}$ 与 $\sum_{k=1}^\infty \frac{1}{k}$ 的 $k$ 次方根极限均为 $l = 1$，从而确认根值判别法在 $l = 1$ 时失效。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Rewrite $(1/k^p)^{1/k} = (1/\sqrt[k]{k})^p$ and apply the Algebra of Limits (Theorem 12) together with Example 25 ($\sqrt[k]{k} \to 1$).</p>
      <ol>
        <li><strong>Harmonic series $\sum_{k=1}^\infty \frac{1}{k}$:</strong> Here $b_k = \frac{1}{k} > 0$, so
        $$\sqrt[k]{b_k} = \left(\frac{1}{k}\right)^{1/k} = \frac{1}{\sqrt[k]{k}}.$$
        Since $\lim_{k\to\infty} \sqrt[k]{k} = 1 \neq 0$ (Example 25, Notes p. 20), the Quotient Rule for sequence limits (Theorem 12(c)) gives $\lim_{k\to\infty} \sqrt[k]{b_k} = \frac{1}{1} = 1$. Yet $\sum_{k=1}^\infty \frac{1}{k}$ <strong>diverges</strong> (Example 36).</li>
        <li><strong>$p = 2$ series $\sum_{k=1}^\infty \frac{1}{k^2}$:</strong> Here $a_k = \frac{1}{k^2} > 0$, so
        $$\sqrt[k]{a_k} = \left(\frac{1}{k^2}\right)^{1/k} = \left(\frac{1}{\sqrt[k]{k}}\right)^2.$$
        By the Product Rule for limits (Theorem 12(b)) and step 1, $\lim_{k\to\infty} \sqrt[k]{a_k} = 1^2 = 1$. Yet $\sum_{k=1}^\infty \frac{1}{k^2}$ <strong>converges</strong> (Example 38).</li>
        <li><strong>Conclusion:</strong> Because a convergent series and a divergent series share the exact same root limit $l = 1$, Theorem 34 yields no conclusion when $l = 1$ (indeed, $(1/k^p)^{1/k} \to 1$ for every $p \in \mathbb{R}$). $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 将 $(1/k^p)^{1/k}$ 改写为 $(1/\sqrt[k]{k})^p$，结合例 25（$\sqrt[k]{k} \to 1$）与数列极限运算法则（定理 12）求极限。</p>
      <ol>
        <li><strong>调和级数 $\sum_{k=1}^\infty \frac{1}{k}$：</strong> 记 $b_k = \frac{1}{k} > 0$，则 $\sqrt[k]{b_k} = \frac{1}{\sqrt[k]{k}}$。由例 25（讲义 p. 20）知 $\lim_{k\to\infty}\sqrt[k]{k} = 1 \neq 0$，由极限商法则（定理 12(c)）得 $\lim_{k\to\infty}\sqrt[k]{b_k} = 1$，但该级数<strong>发散</strong>（例 36）。</li>
        <li><strong>平方倒数级数 $\sum_{k=1}^\infty \frac{1}{k^2}$：</strong> 记 $a_k = \frac{1}{k^2} > 0$，则 $\sqrt[k]{a_k} = \left(\frac{1}{\sqrt[k]{k}}\right)^2$。由极限乘法法则（定理 12(b)）与第 1 步得 $\lim_{k\to\infty}\sqrt[k]{a_k} = 1^2 = 1$，但该级数<strong>收敛</strong>（例 38）。</li>
        <li><strong>结论：</strong> 收敛级数与发散级数都可以有 $l = 1$，故根值判别法在 $l = 1$ 时确实失效（实际上对任意 $p \in \mathbb{R}$ 都有 $(1/k^p)^{1/k} \to 1$）。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`The standard limit $\sqrt[k]{k} \to 1$ makes every polynomial factor $k^\alpha$ invisible under the Root Test—useful both for spotting when Root Test succeeds (e.g. $\sum k r^k$) and when it will return $l = 1$.`,
      keyPointZh: String.raw`在根值判别法下，因为 $\sqrt[k]{k} \to 1$，任何多项式因子 $k^\alpha$ 开 $k$ 次方后都归于 $1$——这一性质既能简化 $\sum k r^k$ 的求极限，也能帮你一眼预判纯多项式/对数级数必得 $l = 1$。`
    },
    {
      id: "sas-ch5-ex3",
      sourceEn: "Lecture Notes Example 43 Extended (Notes p. 38) — Complete r ∈ R Analysis of ∑ k r^k",
      sourceZh: "讲义例 43 完整拓展（讲义 p. 38）—— 级数 ∑ k r^k 对全体实数 r ∈ R 的敛散性分类",
      questionEn: String.raw`<p>Example 43 (Notes p. 38) studies $\sum_{k=1}^\infty k r^k$ for $r > 0$. Extend the analysis to <strong>all real numbers $r \in \mathbb{R}$</strong>: determine for which values of $r$ the series converges absolutely, converges conditionally, or diverges.</p>`,
      questionZh: String.raw`<p>讲义第 38 页例 43 仅讨论了 $r > 0$ 时级数 $\sum_{k=1}^\infty k r^k$ 的敛散性。请将讨论推广至<strong>全体实数 $r \in \mathbb{R}$</strong>，完整判定该级数在哪些 $r$ 值下绝对收敛、条件收敛或发散。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Apply the Root Test (Theorem 34) to the absolute-value series $\sum_{k=1}^\infty |k r^k| = \sum_{k=1}^\infty k |r|^k$, then test the boundary cases $|r| = 1$ directly via the Null Test.</p>
      <ol>
        <li><strong>Case $r = 0$:</strong> Every term is $k \cdot 0^k = 0$, so $\sum_{k=1}^\infty |k r^k| = 0$ and the series <strong>converges absolutely</strong> (with sum $0$).</li>
        <li><strong>Applying the Root Test to $|a_k| = k |r|^k$ for $r \neq 0$:</strong> Since $|a_k| = k |r|^k > 0$, we compute the $k$th root using $\lim_{k\to\infty} \sqrt[k]{k} = 1$ (Example 25):
        $$\lim_{k\to\infty} (|a_k|)^{1/k} = \lim_{k\to\infty} \sqrt[k]{k} \cdot |r| = |r|.$$
        <ul>
          <li>If <strong>$0 < |r| < 1$</strong> (i.e., $r \in (-1, 0) \cup (0, 1)$): the root limit is $|r| < 1$, so by Theorem 34(a) $\sum_{k=1}^\infty |k r^k|$ converges; hence $\sum_{k=1}^\infty k r^k$ <strong>converges absolutely</strong> (in fact, Chapter 6 termwise differentiation gives the exact sum $\frac{r}{(1-r)^2}$, e.g. $2$ at $r = \frac{1}{2}$ and $-\frac{2}{9}$ at $r = -\frac{1}{2}$).</li>
          <li>If <strong>$|r| > 1$</strong>: the root limit is $|r| > 1$, so eventually $|a_k|^{1/k} \ge 1$ and hence $|a_k| \ge 1$; thus $a_k \not\to 0$ and $\sum_{k=1}^\infty k r^k$ <strong>diverges</strong> by the Null Test.</li>
        </ul>
        </li>
        <li><strong>Boundary cases $r = 1$ and $r = -1$:</strong> Here $|r| = 1$, so the Root Test is inconclusive. Checking the general term directly: for both $r = 1$ ($a_k = k$) and $r = -1$ ($a_k = (-1)^k k$), we have $|a_k| = k \to \infty \neq 0$, so $a_k \not\to 0$. By the Null Test, $\sum_{k=1}^\infty k r^k$ <strong>diverges</strong> at both $r = 1$ and $r = -1$.</li>
        <li><strong>Complete classification:</strong> Absolutely convergent for $|r| < 1$ (i.e., $r \in (-1, 1)$); divergent for $|r| \ge 1$; <strong>never</strong> conditionally convergent for any $r \in \mathbb{R}$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先对绝对值级数 $\sum_{k=1}^\infty k|r|^k$ 使用根值判别法（定理 34）确定 $|r| < 1$ 与 $|r| > 1$ 的主区间，再对临界点 $|r| = 1$ 用项趋零判别法逐一收口。</p>
      <ol>
        <li><strong>特殊点 $r = 0$：</strong> 各项恒为 $0$，$\sum |a_k| = 0$，级数<strong>绝对收敛</strong>（和为 $0$）。</li>
        <li><strong>对 $r \neq 0$ 考察 $|a_k| = k|r|^k > 0$ 的根值极限：</strong> 利用例 25（$\lim_{k\to\infty}\sqrt[k]{k} = 1$）得
        $$\lim_{k\to\infty} (|a_k|)^{1/k} = \lim_{k\to\infty} \sqrt[k]{k}\cdot |r| = |r|.$$
        <ul>
          <li>当 <strong>$0 < |r| < 1$</strong> 时，极限 $|r| < 1$，由定理 34(a) 知 $\sum_{k=1}^\infty k|r|^k$ 收敛，从而原级数<strong>绝对收敛</strong>（第 6 章幂级数逐项求导可进一步给出精确和 $\frac{r}{(1-r)^2}$，如 $r = \frac{1}{2}$ 时为 $2$，$r = -\frac{1}{2}$ 时为 $-\frac{2}{9}$）；</li>
          <li>当 <strong>$|r| > 1$</strong> 时，极限 $|r| > 1$，充分大后 $|a_k| \ge 1$，通项不趋于 $0$，由项趋零判别法知原级数<strong>发散</strong>。</li>
        </ul>
        </li>
        <li><strong>临界点 $r = 1$ 与 $r = -1$：</strong> 此时 $|r| = 1$ 根值法失效。直接检查通项：无论 $r = 1$（$a_k = k$）还是 $r = -1$（$a_k = (-1)^k k$），均有 $|a_k| = k \to \infty \neq 0$，故 $a_k \not\to 0$，由项趋零判别法知两点处均<strong>发散</strong>。</li>
        <li><strong>全实数域总结论：</strong> 当 $r \in (-1, 1)$ 时绝对收敛；当 $|r| \ge 1$ 时发散；不存在使级数条件收敛的 $r$ 值。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`This exercise is already a power series in disguise ($\sum_{k=1}^\infty k r^k$ has radius $R = 1$ and convergence interval $S = (-1, 1)$). Always handle $r = 0$ separately when using Ratio Test (to avoid $0/0$) and check both endpoints $r = \pm R$ individually!`,
      keyPointZh: String.raw`本题本质上已是第 6 章的幂级数（收敛半径 $R = 1$，收敛域 $S = (-1, 1)$）。含参级数判敛务必单独说明 $r = 0$ 并逐一检验全部边界点 $r = \pm 1$。`
    },
    {
      id: "sas-ch5-ex4",
      sourceEn: "Lecture Notes Example 45 (Notes p. 40) & 2025–26 Q2(c) Companion — Cauchy Condensation vs. Integral Test",
      sourceZh: "讲义例 45（讲义 p. 40）与 2025–26 Q2(c) 双法精解 —— 柯西凝聚法与积分判别法对照",
      questionEn: String.raw`<p>Classify the convergence of the logarithmic series</p>
      $$\sum_{k=2}^\infty \frac{1}{k(\ln k)^p} \qquad (p \in \mathbb{R})$$
      <p>using <strong>two independent methods</strong> for $p > 0$: (a) the Cauchy Condensation Test (Theorem 36) and (b) the exam-accepted Integral Test companion, carefully handling the case $p \le 0$ as well as the boundary $p = 1$.</p>`,
      questionZh: String.raw`<p>对任意实数 $p \in \mathbb{R}$，完整判定对数尺度级数</p>
      $$\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$$
      <p>的敛散性。要求先处理 $p \le 0$，再对 $p > 0$ 分别用 <strong>(a) 柯西凝聚判别法（定理 36）</strong> 与 <strong>(b) 积分判别法</strong> 两种独立方法完成证明，并仔细说明 $p = 1$ 临界情形。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Separate $p \le 0$ (where $\frac{1}{k(\ln k)^p} \ge \frac{1}{k}$ for $k \ge 3$) from $p > 0$ (where the terms strictly decrease, allowing both Cauchy Condensation and the Integral Test with substitution $u = \ln x$).</p>
      <ol>
        <li><strong>Case $p \le 0$ (Comparison with harmonic series for $k \ge 3$):</strong> Because $3 > e \approx 2.718$, we have $\ln k > 1$ for every $k \ge 3$ (whereas $\ln 2 < 1$). Since $p \le 0$, $(\ln k)^p \le 1$ for all $k \ge 3$, so
        $$\frac{1}{k(\ln k)^p} \ge \frac{1}{k} > 0 \qquad (\forall k \ge 3).$$
        Because $\sum_{k=3}^\infty \frac{1}{k}$ diverges (Example 36 &amp; Theorem 25), Theorem 23(b) implies $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ <strong>diverges</strong> for all $p \le 0$.</li>
        <li><strong>Case $p > 0$ via Method (a) — Cauchy Condensation Test (Theorem 36):</strong> For $k \ge 2$, $k$ and $(\ln k)^p$ are strictly increasing and positive, so $a_k := \frac{1}{k(\ln k)^p}$ is positive and strictly decreasing. Extending $a_1 := a_2$ (which preserves monotonicity and tail convergence by Theorem 25), the condensed series is
        $$\sum_{k=1}^\infty 2^k a_{2^k} = \sum_{k=1}^\infty 2^k \cdot \frac{1}{2^k \big(\ln(2^k)\big)^p} = \frac{1}{(\ln 2)^p}\sum_{k=1}^\infty \frac{1}{k^p}.$$
        By Theorem 36 and Example 38 ($p$-harmonic series), this converges iff <strong>$p > 1$</strong> and diverges for $0 < p \le 1$.</li>
        <li><strong>Case $p > 0$ via Method (b) — Integral Test Companion:</strong> Define $f(x) = \frac{1}{x(\ln x)^p}$ on $[2, \infty)$. Since $x > 0$ and $\ln x \ge \ln 2 > 0$ are continuous and strictly increasing, $f$ is continuous, positive, and strictly decreasing on $[2, \infty)$. Substituting $u = \ln x$, $du = \frac{dx}{x}$ yields for any $M > 2$:
        <ul>
          <li>If $p = 1$: $\int_2^M \frac{dx}{x\ln x} = \int_{\ln 2}^{\ln M} \frac{du}{u} = \ln(\ln M) - \ln(\ln 2) \xrightarrow{M\to\infty} \infty$ (diverges).</li>
          <li>If $p > 0, p \neq 1$: $\int_2^M \frac{dx}{x(\ln x)^p} = \int_{\ln 2}^{\ln M} u^{-p}\,du = \left[\frac{u^{1-p}}{1-p}\right]_{\ln 2}^{\ln M} = \frac{(\ln M)^{1-p} - (\ln 2)^{1-p}}{1 - p}$. As $M \to \infty$, $(\ln M)^{1-p} \to 0$ when $p > 1$ (giving the finite limit $\frac{(\ln 2)^{1-p}}{p-1}$) and $(\ln M)^{1-p} \to \infty$ when $0 < p < 1$ (diverges).</li>
        </ul>
        By the Integral Test, the series converges for $p > 1$ and diverges for $0 < p \le 1$.</li>
        <li><strong>Unified conclusion:</strong> $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ converges iff $p > 1$, and diverges for all $p \le 1$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 按 $p \le 0$ 与 $p > 0$ 分段：$p \le 0$ 时在 $k \ge 3$ 上与调和级数比较；$p > 0$ 时项严格递减，既可用柯西凝聚法将 $\ln(2^k)$ 化为 $k\ln 2$，也可用积分判别法配换元 $u = \ln x$ 直接积分。</p>
      <ol>
        <li><strong>情形一 $p \le 0$（从 $k \ge 3$ 起与调和级数比较）：</strong> 因 $3 > e$，对一切 $k \ge 3$ 有 $\ln k > 1$（注意 $k = 2$ 时 $\ln 2 < 1$）。故当 $p \le 0$ 时对一切 $k \ge 3$ 有 $(\ln k)^p \le 1$，即
        $$\frac{1}{k(\ln k)^p} \ge \frac{1}{k} > 0 \qquad (\forall k \ge 3).$$
        因 $\sum_{k=3}^\infty \frac{1}{k}$ 发散（例 36、定理 25），由比较判别法（定理 23(b)）知原级数在 $p \le 0$ 时<strong>发散</strong>。</li>
        <li><strong>情形二 $p > 0$，方法 (a) —— 柯西凝聚判别法（定理 36）：</strong> 当 $k \ge 2$ 时，$k$ 与 $(\ln k)^p$ 均正且严格递增，故 $a_k := \frac{1}{k(\ln k)^p}$ 正且严格递减。补充定义 $a_1 := a_2$ 不改变单调性与尾部敛散性（定理 25），计算凝聚级数：
        $$\sum_{k=1}^\infty 2^k a_{2^k} = \sum_{k=1}^\infty 2^k \cdot \frac{1}{2^k \big(\ln(2^k)\big)^p} = \frac{1}{(\ln 2)^p}\sum_{k=1}^\infty \frac{1}{k^p}.$$
        由定理 36 与例 38（$p$-调和级数），该级数在 <strong>$p > 1$</strong> 时收敛、在 $0 < p \le 1$ 时发散。</li>
        <li><strong>情形二 $p > 0$，方法 (b) —— 积分判别法：</strong> 令 $f(x) = \frac{1}{x(\ln x)^p}$（$x \ge 2$），显然 $f$ 在 $[2, \infty)$ 上连续、正值且严格递减。作换元 $u = \ln x,\ du = \frac{dx}{x}$ 计算定积分（$M > 2$）：
        <ul>
          <li>当 $p = 1$ 时：$\int_2^M \frac{dx}{x\ln x} = \int_{\ln 2}^{\ln M} \frac{du}{u} = \ln(\ln M) - \ln(\ln 2) \xrightarrow{M\to\infty} \infty$（发散）；</li>
          <li>当 $p > 0$ 且 $p \neq 1$ 时：$\int_2^M \frac{dx}{x(\ln x)^p} = \int_{\ln 2}^{\ln M} u^{-p}\,du = \frac{(\ln M)^{1-p} - (\ln 2)^{1-p}}{1 - p}$。当 $p > 1$ 时 $(\ln M)^{1-p} \to 0$，积分收敛于有限值 $\frac{(\ln 2)^{1-p}}{p-1}$；当 $0 < p < 1$ 时 $(\ln M)^{1-p} \to \infty$，积分发散。</li>
        </ul>
        由积分判别法，同样得出 $p > 1$ 收敛、$0 < p \le 1$ 发散。</li>
        <li><strong>综合结论：</strong> $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ 当且仅当 $p > 1$ 时收敛，对一切 $p \le 1$ 发散。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Both methods give identical thresholds and both are accepted in J1SAS exams (per 2025–26 Q2(c) feedback). Notice how Cauchy Condensation avoids calculus altogether, while Integral Test also yields tight numeric bounds such as $\ln(\ln N) - \ln(\ln 2) \le \sum_{k=2}^N \frac{1}{k\ln k}$.`,
      keyPointZh: String.raw`两种方法结论完全一致且均获 J1SAS 考官认可（2025–26 Q2(c) 反馈）：柯西凝聚法纯靠代数与 $p$-级数即可收工，积分判别法则顺带给出部分和的精确增长估计（例如 $\sum_{k=2}^N \frac{1}{k\ln k} \sim \ln\ln N$）。`
    },
    {
      id: "sas-ch5-ex5",
      sourceEn: "Adapted Exercise (Notes Sec. 3.6.3) — Counterexample to Leibniz Test When Monotonicity Fails",
      sourceZh: "改编例题（讲义 3.6.3 节）—— 非单调条件下莱布尼茨判别法失效反例",
      questionEn: String.raw`<p>Construct an explicit sequence $\{a_n\}$ of strictly positive real numbers satisfying $\lim_{n\to\infty} a_n = 0$ such that the alternating series $\sum_{n=1}^\infty (-1)^{n-1} a_n$ <strong>diverges</strong>. Prove rigorously that your counterexample satisfies $a_n > 0$ and $a_n \to 0$, violates monotonicity, and has divergent partial sums.</p>`,
      questionZh: String.raw`<p>构造一个严格正数列 $\{a_n\}$，满足 $\lim_{n\to\infty} a_n = 0$，但交错级数 $\sum_{n=1}^\infty (-1)^{n-1} a_n$ <strong>发散</strong>。请严格证明你构造的反例满足 $a_n > 0$ 与 $a_n \to 0$、违背非增条件，并证明其部分和数列发散。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Make the positive (odd-indexed) terms decay like the divergent harmonic series $\frac{1}{k}$, while the negative (even-indexed) terms decay faster like the convergent series $\frac{1}{k^2}$, breaking monotonicity and preventing cancellation from saving the sum.</p>
      <ol>
        <li><strong>Explicit construction:</strong> For each $k \in \mathbb{N}$, define
        $$a_{2k-1} := \frac{1}{k}, \qquad a_{2k} := \frac{1}{k^2}.$$
        Then the alternating series is
        $$\sum_{n=1}^\infty (-1)^{n-1} a_n = \frac{1}{1} - \frac{1}{1^2} + \frac{1}{2} - \frac{1}{2^2} + \frac{1}{3} - \frac{1}{3^2} + \cdots.$$</li>
        <li><strong>Checking $a_n > 0$ and $a_n \to 0$:</strong> Clearly $a_n > 0$ for all $n \ge 1$. Moreover, both subsequences converge to $0$: $\lim_{k\to\infty} a_{2k-1} = \lim_{k\to\infty} \frac{1}{k} = 0$ and $\lim_{k\to\infty} a_{2k} = \lim_{k\to\infty} \frac{1}{k^2} = 0$. Given any $\varepsilon > 0$, choosing $K > \frac{1}{\varepsilon}$ gives $a_{2k-1} < \varepsilon$ and $a_{2k} = \frac{1}{k^2} \le \frac{1}{k} < \varepsilon$ for all $k \ge K$, so $a_n < \varepsilon$ for all $n \ge 2K - 1$; hence $\lim_{n\to\infty} a_n = 0$.</li>
        <li><strong>Why monotonicity fails:</strong> Compare $a_4 = \frac{1}{2^2} = \frac{1}{4}$ with $a_5 = \frac{1}{3}$: we have $a_4 < a_5$ (in fact $a_{2k} = \frac{1}{k^2} < \frac{1}{k+1} = a_{2k+1}$ for every $k \ge 2$ since $k^2 > k + 1$). Thus $\{a_n\}$ is NOT eventually nonincreasing.</li>
        <li><strong>Proving divergence of partial sums:</strong> For any $N \in \mathbb{N}$, examine the even partial sum $s_{2N}$:
        $$s_{2N} = \sum_{k=1}^N (a_{2k-1} - a_{2k}) = \sum_{k=1}^N \frac{1}{k} - \sum_{k=1}^N \frac{1}{k^2}.$$
        Since $\sum_{k=1}^\infty \frac{1}{k^2}$ converges to a finite value $C < \infty$ (Example 38; in fact $C = \frac{\pi^2}{6} < 2$), we have $\sum_{k=1}^N \frac{1}{k^2} \le C$ for all $N$, so
        $$s_{2N} \ge \sum_{k=1}^N \frac{1}{k} - C \xrightarrow{N\to\infty} +\infty$$
        because the harmonic partial sums $\sum_{k=1}^N \frac{1}{k} \to +\infty$ (Example 20 &amp; Example 36). Since the subsequence $\{s_{2N}\}$ diverges to $+\infty$, the full partial-sum sequence $\{s_n\}$ cannot converge (Theorem 17), so $\sum_{n=1}^\infty (-1)^{n-1} a_n$ <strong>diverges</strong>. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 让带正号的奇数项按发散的调和级数 $\frac{1}{k}$ 衰减、带负号的偶数项按收敛的 $\frac{1}{k^2}$ 衰减，从而在保持 $a_n \to 0$ 的同时破坏非增性，让正项总和彻底压垮负项抵消。</p>
      <ol>
        <li><strong>显式构造：</strong> 对每个 $k \in \mathbb{N}$，定义
        $$a_{2k-1} := \frac{1}{k}, \qquad a_{2k} := \frac{1}{k^2}.$$
        对应的交错级数为
        $$\sum_{n=1}^\infty (-1)^{n-1} a_n = 1 - 1 + \frac{1}{2} - \frac{1}{4} + \frac{1}{3} - \frac{1}{9} + \cdots.$$</li>
        <li><strong>验证 $a_n > 0$ 与 $a_n \to 0$：</strong> 显然每项严格为正。任给 $\varepsilon > 0$，取正整数 $K > \frac{1}{\varepsilon}$，则对一切 $k \ge K$ 均有 $a_{2k-1} = \frac{1}{k} < \varepsilon$ 与 $a_{2k} = \frac{1}{k^2} \le \frac{1}{k} < \varepsilon$，从而对一切 $n \ge 2K - 1$ 有 $0 < a_n < \varepsilon$，故 $\lim_{n\to\infty} a_n = 0$。</li>
        <li><strong>验证非增性失效：</strong> 计算第 4、5 项得 $a_4 = \frac{1}{4} < \frac{1}{3} = a_5$（更一般地，对一切 $k \ge 2$ 有 $k^2 > k + 1$，即 $a_{2k} = \frac{1}{k^2} < \frac{1}{k+1} = a_{2k+1}$），故 $\{a_n\}$ 并非最终非增。</li>
        <li><strong>证明部分和发散：</strong> 考察前 $2N$ 项部分和：
        $$s_{2N} = \sum_{k=1}^N (a_{2k-1} - a_{2k}) = \sum_{k=1}^N \frac{1}{k} - \sum_{k=1}^N \frac{1}{k^2}.$$
        由例 38 知 $\sum_{k=1}^\infty \frac{1}{k^2} =: C < \infty$，故 $\sum_{k=1}^N \frac{1}{k^2} \le C$，于是
        $$s_{2N} \ge \sum_{k=1}^N \frac{1}{k} - C \xrightarrow{N\to\infty} +\infty$$
        （由例 20 与例 36，调和级数部分和发散至 $+\infty$）。因偶子列 $\{s_{2N}\}$ 发散至 $+\infty$，由定理 17 知部分和 $\{s_n\}$ 发散，故原级数<strong>发散</strong>。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Keep this clean two-tier counterexample ($1/k$ on odd positions, $1/k^2$ on even positions) memorized for True/False and proof exams—it is the fastest rigorous refutation of "alternating + $a_n\to 0$ implies convergence."`,
      keyPointZh: String.raw`牢记这个“奇项 $\frac{1}{k}$、偶项 $\frac{1}{k^2}$”的极简反例：它是反驳“只要交错且通项趋于 $0$ 就收敛”的最快标准武器，直接检验你是否真正理解定理 35 的单调性前提。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Absolute vs. Conditional Convergence vs. Divergence (3-Way Classification)",
      titleZh: "题型一：绝对收敛 / 条件收敛 / 发散三分类标准问法",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2023–24 Q1(f) [6 marks]</strong>, <strong>2024–25 Q2(f) [3 marks]</strong>, and <strong>2025–26 Q2(d) [4 marks]</strong> ($\sum (-1)^n/\ln(n+1)$, $\sum (-1)^{n-1}/\sqrt{n}$, $\sum (-1)^n/n!$). Always execute two distinct steps for a conditional-convergence answer: (1) prove $\sum |a_n|$ diverges (comparison or $p$-series) to rule out absolute convergence, and (2) verify BOTH Leibniz hypotheses ($b_n$ nonincreasing and $b_n \to 0$) to prove convergence of $\sum a_n$. For a positive convergent series like $\sum n/3^n$, explicitly write "absolutely convergent."`,
      descZh: String.raw`连续三年高频考查：<strong>2023–24 Q1(f) [6 分]</strong>、<strong>2024–25 Q2(f) [3 分]</strong>、<strong>2025–26 Q2(d) [4 分]</strong>。凡判定为条件收敛，必须写齐两条独立论证：① 证 $\sum |a_n|$ 发散（排除绝对收敛）；② 逐条核验 $b_n$ 非增且 $b_n \to 0$，由莱布尼茨判别法证原级数收敛。若是正项收敛级数（如 $\sum n/3^n$），务必明确答出“绝对收敛”。`
    },
    {
      titleEn: "Pattern 2: Factorials, Exponentials & nth Powers via Ratio/Root Tests (Zero Hand-Waving)",
      titleZh: "题型二：阶乘、指数与 n 次幂级数 —— 比值法与根值法规范书写",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2023–24 Q1(f)(i)–(iii)</strong> ($\frac{n}{3^n}, \frac{n!}{5^n}, \frac{(-1)^n}{n!}$), <strong>2024–25 Q2(e) [2 marks]</strong> ($\frac{1000^n}{n!}$), and <strong>2025–26 Q2(e) [4 marks]</strong> ($\frac{6^n}{n^n}$). Match the tool to the algebra: Ratio Test for factorials ($n!$) and mixed polynomial-exponentials; Root Test for $n$th powers ($\frac{6^n}{n^n}$ or $(\cdot)^{n^2}$). Remember the 2024–25 Q2(e) examiner warning: loose verbal claims like "$n!$ grows much faster than $1000^n$" earn zero marks—compute the exact ratio or root limit and compare explicitly against $1$.`,
      descZh: String.raw`覆盖 <strong>2023–24 Q1(f)(i)–(iii)</strong>、<strong>2024–25 Q2(e) [2 分]</strong>（$\frac{1000^n}{n!}$）与 <strong>2025–26 Q2(e) [4 分]</strong>（$\frac{6^n}{n^n}$）。按结构选法：阶乘与幂指混合首选比值法，$n$ 次幂首选根值法。牢记 2024–25 Q2(e) 考官警告：只说“阶乘比指数增长快”不给分，必须写出完整的比值或根值极限并与 $1$ 比较。`
    },
    {
      titleEn: "Pattern 3: Logarithmic Series via Cauchy Condensation Test or Integral Test",
      titleZh: "题型三：对数尺度级数 —— 柯西凝聚判别法与积分判别法双通道",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>2025–26 Q2(c) [3 marks]</strong> ($\sum_{n=2}^\infty \frac{1}{n\ln n}$) and Notes Example 45 ($\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$). Examiner feedback noted that "quite a few students got this part wrong" and explicitly endorsed either Cauchy Condensation (Theorem 36) or the Integral Test. State positivity and monotonicity first, then keep the $2^k$ weight intact when forming $2^k a_{2^k} = \frac{1}{k\ln 2}$ (or evaluate $\int_2^M \frac{dx}{x\ln x} = \ln(\ln M) - \ln(\ln 2) \to \infty$).`,
      descZh: String.raw`对应 <strong>2025–26 Q2(c) [3 分]</strong>（$\sum_{n=2}^\infty \frac{1}{n\ln n}$）及讲义例 45。考官指出本题失分率较高，并明确认可柯西凝聚判别法（定理 36）或积分判别法任选其一。作答时务必先交代正值与递减性，凝聚时切勿漏乘权重 $2^k$，积分时须将上限写成 $M \to \infty$ 的反常积分极限。`
    },
    {
      titleEn: "Pattern 4: Null Test Traps & Logical Fallacies (n^(1/n) → 1 & Sub-Series Fallacy)",
      titleZh: "题型四：项趋零陷阱与逻辑谬误排雷（n^(1/n) → 1 与子级数谬误）",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>2024–25 Q2(d) [2 marks]</strong> ($\sum \frac{(-1)^n}{n^{1/n}}$) and <strong>2025–26 Q2(b) [3 marks]</strong> ($\sum \sin(\frac{n\pi}{2})$). Before launching a heavy test, spend 5 seconds checking whether $a_n \to 0$. Watch out for disguised non-null terms like $n^{-1/n} \to 1$, $(1-1/n)^n \to e^{-1}$, or oscillating $\sin(\frac{n\pi}{2})$, and NEVER claim divergence by comparing sums of two sub-series (refuted by $a_n = (1/2)^n$ in the 2025–26 Q2(b) feedback).`,
      descZh: String.raw`对应 <strong>2024–25 Q2(d) [2 分]</strong>（$\sum \frac{(-1)^n}{n^{1/n}}$）与 <strong>2025–26 Q2(b) [3 分]</strong>（$\sum \sin(\frac{n\pi}{2})$）。动笔前先花 5 秒核查通项是否趋于 $0$，警惕 $n^{-1/n} \to 1$、$(1-1/n)^n \to e^{-1}$ 与周期震荡项；同时杜绝“两个子级数之和不等故原级数发散”的错误推理（2025–26 Q2(b) 考官已用 $a_n = (1/2)^n$ 明确批驳）。`
    }
  ],
  practiceQuestions: [
    {
      id: "sas-ch5-q1",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Past Exam · 2023–24 Q1(f)(i)–(ii) (Ratio Test & 3-Way Classification)",
    sourceTagZh: "历年真题 · 2023–24 Q1(f)(i)–(ii)（比值判别法与三分类规范）",
    questionEn: String.raw`<p>For each of the following series, decide whether it converges absolutely, converges conditionally, or diverges. Justify your answers.</p>
    <ol>
      <li>$\sum_{n=1}^\infty \dfrac{n}{3^n}$;</li>
      <li>$\sum_{n=1}^\infty \dfrac{n!}{5^n}$.</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列两个级数各自是绝对收敛、条件收敛还是发散，并给出严格证明：</p>
    <ol>
      <li>$\sum_{n=1}^\infty \dfrac{n}{3^n}$；</li>
      <li>$\sum_{n=1}^\infty \dfrac{n!}{5^n}$。</li>
    </ol>`,
    hintEn: String.raw`Both series have strictly positive terms, so conditional convergence is impossible. Compute $\lim_{n\to\infty}\frac{a_{n+1}}{a_n}$ and apply the Ratio Test (Theorem 32).`,
    hintZh: String.raw`两个级数各项均严格为正，不可能条件收敛。分别计算相邻项比值极限 $\lim_{n\to\infty}\frac{a_{n+1}}{a_n}$ 并套用比值判别法（定理 32）。`,
    answerShortEn: String.raw`(1) Absolutely convergent (ratio limit $\frac{1}{3} < 1$); (2) Divergent (ratio limit $\infty > 1$).`,
    answerShortZh: String.raw`(1) 绝对收敛（比值极限 $\frac{1}{3} < 1$）；(2) 发散（比值极限 $\infty > 1$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because both series consist of strictly positive terms ($a_n = |a_n| > 0$), convergence is identical to absolute convergence, and consecutive ratios simplify immediately.</p>
    <ol>
      <li><strong>Series (1) $\sum_{n=1}^\infty \frac{n}{3^n}$:</strong> Let $a_n = \frac{n}{3^n} > 0$. Computing the ratio of consecutive terms gives
      $$\frac{a_{n+1}}{a_n} = \frac{n + 1}{3^{n+1}} \cdot \frac{3^n}{n} = \frac{1}{3}\left(1 + \frac{1}{n}\right) \xrightarrow{n\to\infty} \frac{1}{3} < 1.$$
      By the Ratio Test (Theorem 32(a)), $\sum_{n=1}^\infty \frac{n}{3^n}$ converges; since $a_n > 0$ for all $n \ge 1$, it <strong>converges absolutely</strong>. <em>(Note: by Example 43 with $r = \frac{1}{3}$, its exact sum is $\frac{1/3}{(1-1/3)^2} = \frac{3}{4}$.)</em></li>
      <li><strong>Series (2) $\sum_{n=1}^\infty \frac{n!}{5^n}$:</strong> Let $b_n = \frac{n!}{5^n} > 0$. Computing the consecutive ratio yields
      $$\frac{b_{n+1}}{b_n} = \frac{(n + 1)!}{5^{n+1}} \cdot \frac{5^n}{n!} = \frac{n + 1}{5} \xrightarrow{n\to\infty} \infty > 1.$$
      By the Ratio Test (Theorem 32(b)), $\sum_{n=1}^\infty \frac{n!}{5^n}$ <strong>diverges</strong>.</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever a positive series mixes polynomials, exponentials $c^n$, or factorials $n!$, the Ratio Test resolves it in two lines—and in a 3-way classification question, always write "absolutely convergent" explicitly for convergent positive series.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 两题通项均严格为正（$|a_n| = a_n > 0$），故收敛即绝对收敛，且相邻项作商能立刻消去指数与阶乘。</p>
    <ol>
      <li><strong>级数 (1) $\sum_{n=1}^\infty \frac{n}{3^n}$：</strong> 记 $a_n = \frac{n}{3^n} > 0$，计算相邻项比值：
      $$\frac{a_{n+1}}{a_n} = \frac{n + 1}{3^{n+1}} \cdot \frac{3^n}{n} = \frac{1}{3}\left(1 + \frac{1}{n}\right) \xrightarrow{n\to\infty} \frac{1}{3} < 1.$$
      由比值判别法（定理 32(a)）知级数收敛；又因各项严格为正，故原级数<strong>绝对收敛</strong>。<em>（补充：取例 43 中 $r = \frac{1}{3}$ 可知其精确和为 $\frac{3}{4}$。）</em></li>
      <li><strong>级数 (2) $\sum_{n=1}^\infty \frac{n!}{5^n}$：</strong> 记 $b_n = \frac{n!}{5^n} > 0$，计算相邻项比值：
      $$\frac{b_{n+1}}{b_n} = \frac{(n + 1)!}{5^{n+1}} \cdot \frac{5^n}{n!} = \frac{n + 1}{5} \xrightarrow{n\to\infty} \infty > 1.$$
      由比值判别法（定理 32(b)）知原级数<strong>发散</strong>。</li>
    </ol>
    <p><strong>方法总结：</strong> 遇到含 $c^n$ 与 $n!$ 的正项级数，比值判别法最为高效；在三分类题中，正项收敛级数务必明写“绝对收敛”。</p>`
  },
  {
    id: "sas-ch5-q2",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Past Exam · 2025–26 Q2(e) [4 marks] (Root Test on nth Powers)",
    sourceTagZh: "历年真题 · 2025–26 Q2(e) [4 分]（n 次幂级数的根值判别法）",
    questionEn: String.raw`<p>Decide whether the series</p>
    $$\sum_{n=1}^\infty \frac{6^n}{n^n}$$
    <p>converges. Justify your answer.</p>`,
    questionZh: String.raw`<p>判断级数</p>
    $$\sum_{n=1}^\infty \frac{6^n}{n^n}$$
    <p>是否收敛，并严格说明理由。</p>`,
    hintEn: String.raw`Both numerator and denominator carry the exponent $n$. Rewrite the general term as $\left(\frac{6}{n}\right)^n$ and apply the Root Test (Theorem 34).`,
    hintZh: String.raw`分子与分母均带 $n$ 次幂，可将通项整体写成 $\left(\frac{6}{n}\right)^n$ 后使用根值判别法（定理 34）。`,
    answerShortEn: String.raw`Converges (Root Test gives $\lim_{n\to\infty} \sqrt[n]{a_n} = \lim_{n\to\infty} \frac{6}{n} = 0 < 1$).`,
    answerShortZh: String.raw`收敛（根值判别法得 $\lim_{n\to\infty} \sqrt[n]{a_n} = \lim_{n\to\infty} \frac{6}{n} = 0 < 1$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because the general term is an exact $n$th power, taking the $n$th root strips the exponent immediately and drives the limit to $0$.</p>
    <ol>
      <li><strong>Verify nonnegativity:</strong> Set $a_n := \frac{6^n}{n^n} = \left(\frac{6}{n}\right)^n$. Clearly $a_n > 0$ for all $n \ge 1$.</li>
      <li><strong>Apply the Root Test (Theorem 34):</strong> Taking the $n$th root gives
      $$\lim_{n\to\infty} \sqrt[n]{a_n} = \lim_{n\to\infty} \left(\left(\frac{6}{n}\right)^n\right)^{1/n} = \lim_{n\to\infty} \frac{6}{n} = 0.$$</li>
      <li><strong>Conclude:</strong> Since $l = 0 < 1$, Theorem 34(a) implies that $\sum_{n=1}^\infty \frac{6^n}{n^n}$ <strong>converges</strong>. <em>(Alternative: Comparison Test also works easily—for $n \ge 12$, $\frac{6}{n} \le \frac{1}{2}$, so $0 < \frac{6^n}{n^n} \le \left(\frac{1}{2}\right)^n$; or Ratio Test gives $\frac{a_{n+1}}{a_n} = \frac{6}{n+1}\left(1 + \frac{1}{n}\right)^{-n} \to 0 \cdot e^{-1} = 0 < 1$.)</em></li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever $a_n$ has the form $(f(n))^n$, choose the Root Test first—as the 2025–26 Examiner Feedback highlighted, it eliminates the exponent in one step with zero messy algebra.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 通项整体是 $n$ 次幂结构，开 $n$ 次方根一步即可卸掉指数，极限直接归零。</p>
    <ol>
      <li><strong>核验非负性：</strong> 令 $a_n := \frac{6^n}{n^n} = \left(\frac{6}{n}\right)^n > 0$（$\forall n \ge 1$）。</li>
      <li><strong>应用根值判别法（定理 34）：</strong> 对通项开 $n$ 次方求极限：
      $$\lim_{n\to\infty} \sqrt[n]{a_n} = \lim_{n\to\infty} \frac{6}{n} = 0.$$</li>
      <li><strong>得出结论：</strong> 因 $l = 0 < 1$，由定理 34(a) 知 $\sum_{n=1}^\infty \frac{6^n}{n^n}$ <strong>收敛</strong>。<em>（另解：当 $n \ge 12$ 时 $\frac{6}{n} \le \frac{1}{2}$，故 $0 < \frac{6^n}{n^n} \le (\frac{1}{2})^n$，比较判别法同样成立；比值法亦可算出 $\frac{a_{n+1}}{a_n} = \frac{6}{n+1}(1+\frac{1}{n})^{-n} \to 0$。）</em></li>
    </ol>
    <p><strong>方法总结：</strong> 凡形如 $(f(n))^n$ 的正项级数，根值判别法最直接干脆，这与 2025–26 官方考官反馈的建议完全一致。</p>`
  },
  {
    id: "sas-ch5-q3",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Past Exam · 2024–25 Q2(d) [2 marks] (Null Test Trap with n^(1/n) → 1)",
    sourceTagZh: "历年真题 · 2024–25 Q2(d) [2 分]（项趋零陷阱：切勿忘掉 n^(1/n) → 1）",
    questionEn: String.raw`<p>Decide with justification whether the series</p>
    $$\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$$
    <p>converges.</p>`,
    questionZh: String.raw`<p>判断级数</p>
    $$\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$$
    <p>是否收敛，并给出理由。</p>`,
    hintEn: String.raw`Do NOT rush into the Leibniz Test! Check the limit of $|a_n| = \frac{1}{n^{1/n}}$ as $n \to \infty$ using Example 25 first.`,
    hintZh: String.raw`不要一见 $(-1)^n$ 就套莱布尼茨判别法！先结合例 25 检查通项绝对值 $|a_n| = \frac{1}{n^{1/n}}$ 当 $n \to \infty$ 时的极限。`,
    answerShortEn: String.raw`Diverges (by the Null Test, since $\lim_{n\to\infty} n^{1/n} = 1$ implies $|a_n| \to 1 \neq 0$, so $a_n \not\to 0$).`,
    answerShortZh: String.raw`发散（由项趋零判别法：因 $\lim_{n\to\infty} n^{1/n} = 1$，故 $|a_n| \to 1 \neq 0$，通项不趋于 $0$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Recall the lecture benchmark $\lim_{n\to\infty} n^{1/n} = 1$ (Example 25, Notes p. 20): the general term oscillates near $\pm 1$ rather than decaying to $0$, so the Null Test decides divergence immediately.</p>
    <ol>
      <li><strong>Evaluate the limit of $|a_n|$:</strong> Let $a_n = \frac{(-1)^n}{n^{1/n}}$. By Example 25, $\lim_{n\to\infty} n^{1/n} = 1 \neq 0$, so the Quotient Rule (Theorem 12(c)) yields
      $$\lim_{n\to\infty} |a_n| = \lim_{n\to\infty} \frac{1}{n^{1/n}} = \frac{1}{1} = 1.$$</li>
      <li><strong>Show $a_n \not\to 0$:</strong> If $a_n \to 0$, then $|a_n| \to 0$ (since $||a_n| - 0| = |a_n|$), contradicting $\lim_{n\to\infty} |a_n| = 1$ by uniqueness of limits (Theorem 10). <em>(Explicitly, $a_{2k} \to +1$ and $a_{2k-1} \to -1$.)</em></li>
      <li><strong>Apply the Null Test (Sec. 3.1.1):</strong> Since $\lim_{n\to\infty} a_n \neq 0$, the series $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$ <strong>diverges</strong>.</li>
    </ol>
    <p><strong>Method Summary:</strong> Always verify $a_n \to 0$ before testing alternating series. As the 2024–25 Examiner Feedback cautioned, forgetting $n^{1/n} \to 1$ turns a 2-mark gift into a fatal Leibniz misuse.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 调用第 2 章核心极限 $\lim_{n\to\infty} n^{1/n} = 1$（例 25，讲义 p. 20），通项在 $\pm 1$ 附近来回跳动而不趋于 $0$，项趋零判别法一步判发散。</p>
    <ol>
      <li><strong>求通项绝对值的极限：</strong> 记 $a_n = \frac{(-1)^n}{n^{1/n}}$。由例 25 知 $\lim_{n\to\infty} n^{1/n} = 1 \neq 0$，由极限商法则（定理 12(c)）得
      $$\lim_{n\to\infty} |a_n| = \lim_{n\to\infty} \frac{1}{n^{1/n}} = 1.$$</li>
      <li><strong>推出 $a_n \not\to 0$：</strong> 若 $a_n \to 0$ 则必有 $|a_n| \to 0$，与极限唯一性（定理 10）矛盾（事实上偶子列 $a_{2k} \to 1$、奇子列 $a_{2k-1} \to -1$）。</li>
      <li><strong>应用项趋零判别法（3.1.1 节）：</strong> 通项不趋于 $0$，故 $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/n}}$ <strong>发散</strong>。</li>
    </ol>
    <p><strong>方法总结：</strong> 遇到交错级数务必先查通项是否趋零；正如 2024–25 考官反馈所警示，记住 $n^{1/n} \to 1$ 是避免误用莱布尼茨法的关键。</p>`
  },
  {
    id: "sas-ch5-q4",
    type: "tf",
    difficulty: "easy",
    sourceTagEn: "Adapted Exercise · Sec. 3.6.1 & 3.6.3 Conceptual Hypothesis Audit",
    sourceTagZh: "改编例题 · 3.6.1 与 3.6.3 节判别法前提辨析（判断题）",
    questionEn: String.raw`<p>Determine whether each of the following three statements is <strong>True</strong> or <strong>False</strong>, and justify your answer with a proof or counterexample:</p>
    <ol>
      <li>If $a_n > 0$ and $\dfrac{a_{n+1}}{a_n} < 1$ for all $n \in \mathbb{N}$, then $\sum_{n=1}^\infty a_n$ converges.</li>
      <li>If $a_n \neq 0$ for all $n \in \mathbb{N}$ and $\lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right| = 2$, then $\sum_{n=1}^\infty a_n$ might still converge conditionally.</li>
      <li>If $\{a_n\}$ is nonincreasing and $a_n \to 0$, then $\sum_{n=1}^\infty (-1)^{n-1} a_n$ must converge absolutely.</li>
    </ol>`,
    questionZh: String.raw`<p>判断以下三个命题的真假（True / False），并给出证明或明确反例：</p>
    <ol>
      <li>若对一切 $n \in \mathbb{N}$ 均有 $a_n > 0$ 且 $\dfrac{a_{n+1}}{a_n} < 1$，则 $\sum_{n=1}^\infty a_n$ 必收敛。</li>
      <li>若对一切 $n \in \mathbb{N}$ 有 $a_n \neq 0$ 且 $\lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right| = 2$，则 $\sum_{n=1}^\infty a_n$ 仍有可能条件收敛。</li>
      <li>若 $\{a_n\}$ 非增且 $a_n \to 0$，则交错级数 $\sum_{n=1}^\infty (-1)^{n-1} a_n$ 必绝对收敛。</li>
    </ol>`,
    hintEn: String.raw`Compare each statement against the exact hypotheses of Theorems 31, 32, and 35—and test boundary examples such as $p$-series and alternating $p$-series.`,
    hintZh: String.raw`将三条说法逐一对照定理 31、32 与 35 的精确前提条件，并用 $p$-级数与交错 $p$-级数等典型边界例子检验。`,
    answerShortEn: String.raw`(1) False (counterexample $\sum \frac{1}{n}$); (2) False ($|a_n| \not\to 0$, so diverges); (3) False (counterexample $\sum \frac{(-1)^{n-1}}{n}$).`,
    answerShortZh: String.raw`(1) 假（反例 $\sum \frac{1}{n}$）；(2) 假（必有 $|a_n| \not\to 0$，故直接发散）；(3) 假（反例 $\sum \frac{(-1)^{n-1}}{n}$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> All three statements are <strong>False</strong>—each represents a classic misconception about uniform bounds in d'Alembert's Test, divergence under Ratio $> 1$, and conditional convergence under Leibniz's Test.</p>
    <ol>
      <li><strong>(1) False:</strong> Take the harmonic series $a_n = \frac{1}{n} > 0$. For every $n \in \mathbb{N}$, $\frac{a_{n+1}}{a_n} = \frac{n}{n+1} < 1$, yet $\sum_{n=1}^\infty \frac{1}{n}$ diverges (Example 36). Theorem 31(a) requires a <em>uniform</em> bound $\frac{a_{n+1}}{a_n} \le l < 1$ bounded away from $1$.</li>
      <li><strong>(2) False:</strong> Since $\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right| = 2 > 1$, by Definition 13 (with $\varepsilon = 1$) there exists $N \ge 1$ such that $\left|\frac{a_{n+1}}{a_n}\right| > 1$ for all $n \ge N$. Hence $|a_n| \ge |a_N| > 0$ for all $n \ge N$, so $a_n \not\to 0$ and $\sum_{n=1}^\infty a_n$ <strong>diverges</strong> by the Null Test—conditional convergence is impossible.</li>
      <li><strong>(3) False:</strong> Take $a_n = \frac{1}{n}$, which is strictly decreasing and converges to $0$. By Theorem 35, $\sum_{n=1}^\infty (-1)^{n-1}\frac{1}{n}$ converges, yet $\sum_{n=1}^\infty |(-1)^{n-1}\frac{1}{n}| = \sum_{n=1}^\infty \frac{1}{n}$ diverges (Example 36), so it is only <em>conditionally</em> convergent (Example 39), not absolutely convergent.</li>
    </ol>
    <p><strong>Method Summary:</strong> Remember three crisp distinctions: pointwise $< 1 \neq$ uniform $\le l < 1$; Ratio/Root limit $> 1 \implies$ outright divergence; Leibniz Test $\implies$ convergence (not necessarily absolute).</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 三个命题全部为<strong>假（False）</strong>，分别对应达朗贝尔一致界、比值大于 $1$ 直接发散以及莱布尼茨仅判收敛的三大常见误区。</p>
    <ol>
      <li><strong>(1) 假：</strong> 取调和级数 $a_n = \frac{1}{n} > 0$，对一切 $n \ge 1$ 有 $\frac{a_{n+1}}{a_n} = \frac{n}{n+1} < 1$，但 $\sum_{n=1}^\infty \frac{1}{n}$ 发散（例 36）。定理 31(a) 需要的是存在固定常数 $l \in (0, 1)$ 的<strong>一致上界</strong>。</li>
      <li><strong>(2) 假：</strong> 由 $\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right| = 2 > 1$，取 $\varepsilon = 1$ 知存在 $N \ge 1$ 使 $n \ge N$ 时 $|a_{n+1}| > |a_n|$，从而 $|a_n| \ge |a_N| > 0$，通项 $a_n \not\to 0$。由项趋零判别法原级数直接<strong>发散</strong>，绝不可能条件收敛。</li>
      <li><strong>(3) 假：</strong> 取 $a_n = \frac{1}{n}$（严格递减趋于 $0$），由定理 35 知交错调和级数 $\sum_{n=1}^\infty (-1)^{n-1}\frac{1}{n}$ 收敛，但其绝对值级数 $\sum_{n=1}^\infty \frac{1}{n}$ 发散（例 36），故仅为条件收敛（例 39）而非绝对收敛。</li>
    </ol>
    <p><strong>方法总结：</strong> 牢记三条边界红线：逐项 $< 1$ 不等于一致 $\le l < 1$；比值/根值 $> 1$ 直接判发散；莱布尼茨法本身不给绝对收敛。</p>`
  },
  {
    id: "sas-ch5-q5",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam · 2024–25 Q2(e) [2 marks] & 2023–24 Q1(f)(iii) (Rigorous Ratio Test)",
    sourceTagZh: "历年真题 · 2024–25 Q2(e) [2 分] 与 2023–24 Q1(f)(iii)（严谨比值判别法）",
    questionEn: String.raw`<p>Classify each series as absolutely convergent, conditionally convergent, or divergent, giving a <strong>fully rigorous proof</strong> (informal growth comparisons will not earn marks):</p>
    <ol>
      <li>$\sum_{n=1}^\infty \dfrac{1000^n}{n!}$;</li>
      <li>$\sum_{n=1}^\infty (-1)^n \dfrac{1}{n!}$.</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列两个级数各自是绝对收敛、条件收敛还是发散，并给出<strong>完全严谨的证明</strong>（口头比较增长快慢不得分）：</p>
    <ol>
      <li>$\sum_{n=1}^\infty \dfrac{1000^n}{n!}$；</li>
      <li>$\sum_{n=1}^\infty (-1)^n \dfrac{1}{n!}$。</li>
    </ol>`,
    hintEn: String.raw`Take absolute values $|a_n|$ and apply the Ratio Test (Theorem 32) directly—do not write loose statements like "$n!$ grows faster than $1000^n$".`,
    hintZh: String.raw`先取绝对值 $|a_n|$ 再直接应用比值判别法（定理 32），切忌用“$n!$ 增长远快于 $1000^n$”代替证明。`,
    answerShortEn: String.raw`Both series are absolutely convergent (both Ratio Test limits equal $0 < 1$).`,
    answerShortZh: String.raw`两个级数均绝对收敛（比值极限均为 $0 < 1$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Cancel factorials explicitly via $(n+1)! = (n+1)n!$ inside the Ratio Test applied to $\sum |a_n|$, giving ratio limit $0 < 1$ in both parts.</p>
    <ol>
      <li><strong>Series (1) $\sum_{n=1}^\infty \frac{1000^n}{n!}$ (2024–25 Q2(e)):</strong> Set $a_n = \frac{1000^n}{n!} > 0$ (so $|a_n| = a_n$). Computing the consecutive ratio yields
      $$\frac{|a_{n+1}|}{|a_n|} = \frac{1000^{n+1}}{(n + 1)!}\cdot\frac{n!}{1000^n} = \frac{1000}{n + 1} \xrightarrow{n\to\infty} 0 < 1.$$
      By the Ratio Test (Theorem 32(a)), $\sum_{n=1}^\infty \frac{1000^n}{n!}$ converges, and since $a_n > 0$ it <strong>converges absolutely</strong>. <em>(Its exact sum is $e^{1000} - 1$.)</em></li>
      <li><strong>Series (2) $\sum_{n=1}^\infty (-1)^n \frac{1}{n!}$ (2023–24 Q1(f)(iii)):</strong> Set $b_n = (-1)^n \frac{1}{n!}$, so $|b_n| = \frac{1}{n!} > 0$. Computing the ratio for $\sum |b_n|$ gives
      $$\frac{|b_{n+1}|}{|b_n|} = \frac{1}{(n + 1)!}\cdot\frac{n!}{1} = \frac{1}{n + 1} \xrightarrow{n\to\infty} 0 < 1.$$
      By the Ratio Test (Theorem 32(a)), $\sum_{n=1}^\infty |b_n|$ converges, so $\sum_{n=1}^\infty (-1)^n \frac{1}{n!}$ <strong>converges absolutely</strong> (hence converges by Theorem 27; exact sum $e^{-1} - 1 \approx -0.6321$).</li>
    </ol>
    <p><strong>Method Summary:</strong> Never settle for intuitive growth statements (2024–25 Q2(e) feedback explicitly penalizes them) and never stop at Leibniz for (2) when $\sum |b_n|$ already converges—test absolute convergence first!</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 对绝对值级数 $\sum |a_n|$ 施以比值判别法，借助 $(n+1)! = (n+1)n!$ 精确约分，两题比值极限均为 $0 < 1$。</p>
    <ol>
      <li><strong>级数 (1) $\sum_{n=1}^\infty \frac{1000^n}{n!}$（2024–25 Q2(e)）：</strong> 记 $a_n = \frac{1000^n}{n!} > 0$，计算相邻项比值：
      $$\frac{|a_{n+1}|}{|a_n|} = \frac{1000^{n+1}}{(n + 1)!}\cdot\frac{n!}{1000^n} = \frac{1000}{n + 1} \xrightarrow{n\to\infty} 0 < 1.$$
      由比值判别法（定理 32(a)）知级数收敛；因各项为正，故原级数<strong>绝对收敛</strong>（精确和为 $e^{1000} - 1$）。</li>
      <li><strong>级数 (2) $\sum_{n=1}^\infty (-1)^n \frac{1}{n!}$（2023–24 Q1(f)(iii)）：</strong> 记 $b_n = (-1)^n \frac{1}{n!}$，取绝对值 $|b_n| = \frac{1}{n!} > 0$ 并算比值：
      $$\frac{|b_{n+1}|}{|b_n|} = \frac{n!}{(n + 1)!} = \frac{1}{n + 1} \xrightarrow{n\to\infty} 0 < 1.$$
      由定理 32(a) 知 $\sum |b_n|$ 收敛，故原级数<strong>绝对收敛</strong>（由定理 27 必收敛，精确和为 $e^{-1} - 1 \approx -0.6321$）。</li>
    </ol>
    <p><strong>方法总结：</strong> 牢记 2024–25 Q2(e) 考官评语：用严格比值计算取代“阶乘增长更快”的松散说法；对第 (2) 题也不要只套莱布尼茨就收手，务必先检验绝对收敛。</p>`
  },
  {
    id: "sas-ch5-q6",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam · 2025–26 Q2(d) [4 marks] (3-Way Classification with Logarithms)",
    sourceTagZh: "历年真题 · 2025–26 Q2(d) [4 分]（对数交错级数的三分类判定）",
    questionEn: String.raw`<p>Decide whether the series</p>
    $$\sum_{n=1}^\infty \frac{(-1)^n}{\ln(n + 1)}$$
    <p>diverges, or conditionally converges, or else absolutely converges. Justify your answer.</p>`,
    questionZh: String.raw`<p>判断级数</p>
    $$\sum_{n=1}^\infty \frac{(-1)^n}{\ln(n + 1)}$$
    <p>是发散、条件收敛还是绝对收敛，并给出严格证明。</p>`,
    hintEn: String.raw`First test $\sum_{n=1}^\infty \frac{1}{\ln(n+1)}$ by comparing $\ln(n+1)$ with $n$ (use $e^n \ge 1 + n$ for $n \ge 1$). Then test the original alternating series via Theorem 35 (Leibniz).`,
    hintZh: String.raw`先检验绝对值级数 $\sum_{n=1}^\infty \frac{1}{\ln(n+1)}$（利用 $n \ge 1$ 时 $e^n \ge 1 + n \implies \ln(n+1) \le n$ 与调和级数比较），再用定理 35（莱布尼茨判别法）判定原级数。`,
    answerShortEn: String.raw`Conditionally convergent ($\sum \frac{1}{\ln(n+1)}$ diverges by comparison with $\sum \frac{1}{n}$, while $\sum \frac{(-1)^n}{\ln(n+1)}$ converges by Leibniz Test).`,
    answerShortZh: String.raw`条件收敛（$\sum \frac{1}{\ln(n+1)}$ 与调和级数比较发散，原级数由莱布尼茨判别法收敛）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $\ln(n+1)$ grows much slower than $n$, $\frac{1}{\ln(n+1)} \ge \frac{1}{n}$ forces the absolute series to diverge, while monotone decay $\frac{1}{\ln(n+1)} \downarrow 0$ grants conditional convergence via Leibniz.</p>
    <ol>
      <li><strong>Step 1 — Disprove absolute convergence:</strong> Consider the absolute-value series $\sum_{n=1}^\infty |a_n| = \sum_{n=1}^\infty \frac{1}{\ln(n + 1)}$. Since $e > 2$ (Theorem 15), Bernoulli's inequality (Notes p. 22) gives $e^n \ge 2^n = (1 + 1)^n \ge 1 + n$ for all $n \ge 1$. Taking the strictly increasing natural logarithm $\ln$ yields
      $$0 < \ln(n + 1) \le n \implies \frac{1}{\ln(n + 1)} \ge \frac{1}{n} > 0 \qquad (\forall n \ge 1).$$
      <em>(Alternatively, by Example 28 with $\alpha = 1$, $\frac{\ln(n+1)}{n+1} \to 0$, so eventually $\ln(n+1) < n+1$ and $\frac{1}{\ln(n+1)} > \frac{1}{n+1}$.)</em> Since the harmonic series $\sum_{n=1}^\infty \frac{1}{n}$ diverges (Example 36), the Comparison Test (Theorem 23(b)) shows that $\sum_{n=1}^\infty \frac{1}{\ln(n+1)}$ <strong>diverges</strong>. Thus the series is NOT absolutely convergent.</li>
      <li><strong>Step 2 — Prove convergence via Leibniz Test (Theorem 35):</strong> Write $\sum_{n=1}^\infty \frac{(-1)^n}{\ln(n+1)} = -\sum_{n=1}^\infty (-1)^{n-1} b_n$ with $b_n := \frac{1}{\ln(n + 1)}$.
        <ul>
          <li><em>Nonincreasing:</em> For every $n \ge 1$, $1 < n + 1 < n + 2 \implies 0 < \ln(n + 1) < \ln(n + 2) \implies b_n > b_{n+1} > 0$.</li>
          <li><em>Null limit:</em> Since $\ln(n + 1) \to \infty$ as $n \to \infty$, $\lim_{n\to\infty} b_n = \lim_{n\to\infty} \frac{1}{\ln(n + 1)} = 0$.</li>
        </ul>
        By Theorem 35 (Leibniz) and linearity (multiplying by $-1$), $\sum_{n=1}^\infty \frac{(-1)^n}{\ln(n+1)}$ <strong>converges</strong>.</li>
      <li><strong>Conclusion:</strong> Since the series converges while its series of absolute values diverges (Definition 22), $\sum_{n=1}^\infty \frac{(-1)^n}{\ln(n+1)}$ <strong>converges conditionally</strong>. $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> To establish conditional convergence cleanly, always prove BOTH halves explicitly: comparison/limit-comparison divergence of $\sum |a_n|$ (using a justified elementary inequality like $e^n \ge 1 + n$), followed by both Leibniz conditions.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 对数函数增长慢于线性函数，由 $e^n \ge 1 + n$ 得 $\frac{1}{\ln(n+1)} \ge \frac{1}{n}$ 证出绝对值级数发散，再凭 $\frac{1}{\ln(n+1)}$ 严格递减趋零由莱布尼茨法证出原级数收敛。</p>
    <ol>
      <li><strong>第一步 —— 证明不绝对收敛：</strong> 考察绝对值级数 $\sum_{n=1}^\infty \frac{1}{\ln(n + 1)}$。由 $e > 2$（定理 15）及伯努利不等式（讲义 p. 22），对一切 $n \ge 1$ 有 $e^n \ge 2^n = (1 + 1)^n \ge 1 + n$。两边取严格递增的自然对数得
      $$0 < \ln(n + 1) \le n \implies \frac{1}{\ln(n + 1)} \ge \frac{1}{n} > 0 \qquad (\forall n \ge 1).$$
      <em>（亦可由例 28 得 $\frac{\ln(n+1)}{n+1} \to 0$，故充分大后 $\ln(n+1) < n+1$。）</em> 因调和级数 $\sum_{n=1}^\infty \frac{1}{n}$ 发散（例 36），由比较判别法（定理 23(b)）知 $\sum_{n=1}^\infty \frac{1}{\ln(n + 1)}$ <strong>发散</strong>，故原级数不绝对收敛。</li>
      <li><strong>第二步 —— 用莱布尼茨判别法（定理 35）证收敛：</strong> 记 $b_n := \frac{1}{\ln(n + 1)}$，原级数为 $-\sum_{n=1}^\infty (-1)^{n-1} b_n$。
        <ul>
          <li><em>非增性：</em> 对一切 $n \ge 1$，$1 < n + 1 < n + 2 \implies 0 < \ln(n + 1) < \ln(n + 2) \implies b_n > b_{n+1} > 0$；</li>
          <li><em>趋零性：</em> 当 $n \to \infty$ 时 $\ln(n + 1) \to \infty$，故 $\lim_{n\to\infty} b_n = 0$。</li>
        </ul>
        由定理 35 及级数数乘性质（乘 $-1$），原级数<strong>收敛</strong>。</li>
      <li><strong>综合结论：</strong> 按定义 22，原级数收敛而绝对值级数发散，因此 $\sum_{n=1}^\infty \frac{(-1)^n}{\ln(n + 1)}$ <strong>条件收敛</strong>。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 证明条件收敛必须两步齐全：先借不等式（如 $\ln(n+1) \le n$）证 $\sum |a_n|$ 发散，再逐条核验莱布尼茨的单调与趋零条件。</p>`
  },
  {
    id: "sas-ch5-q7",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam · 2025–26 Q2(c) [3 marks] (Cauchy Condensation / Integral Test)",
    sourceTagZh: "历年真题 · 2025–26 Q2(c) [3 分]（柯西凝聚法 / 积分判别法）",
    questionEn: String.raw`<p>Decide whether the series</p>
    $$\sum_{n=2}^\infty \frac{1}{n \ln n}$$
    <p>converges. Justify your answer.</p>`,
    questionZh: String.raw`<p>判断级数</p>
    $$\sum_{n=2}^\infty \frac{1}{n \ln n}$$
    <p>是否收敛，并给出严格理由。</p>`,
    hintEn: String.raw`Ratio and Root tests both give $l = 1$ here. Use the Cauchy Condensation Test (Theorem 36) to evaluate $2^k a_{2^k}$, or use the exam-accepted Integral Test on $f(x) = \frac{1}{x\ln x}$.`,
    hintZh: String.raw`比值法与根值法在此均得 $l = 1$ 失效。请使用柯西凝聚判别法（定理 36）计算 $2^k a_{2^k}$，或使用考试认可的积分判别法计算 $\int_2^\infty \frac{dx}{x\ln x}$。`,
    answerShortEn: String.raw`Diverges (Cauchy Condensation gives $\frac{1}{\ln 2}\sum \frac{1}{k}$; Integral Test gives $\ln(\ln M) - \ln(\ln 2) \to \infty$).`,
    answerShortZh: String.raw`发散（柯西凝聚化为 $\frac{1}{\ln 2}\sum \frac{1}{k}$ 发散；积分判别法得 $\ln(\ln M) - \ln(\ln 2) \to \infty$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $a_n = \frac{1}{n\ln n}$ is positive and strictly decreasing for $n \ge 2$, Cauchy Condensation (Theorem 36) collapses $\ln(2^k) = k\ln 2$ directly into the divergent harmonic series.</p>
    <ol>
      <li><strong>Method 1 — Cauchy Condensation Test (Theorem 36, Notes p. 39):</strong> Set $a_n := \frac{1}{n\ln n}$ for $n \ge 2$ (and set $a_1 := a_2 = \frac{1}{2\ln 2}$ so $\{a_n\}_{n\ge 1}$ is nonincreasing and nonnegative without affecting convergence by Theorem 25). Since $n$ and $\ln n$ are positive and strictly increasing for $n \ge 2$, $\{a_n\}$ is nonincreasing and nonnegative. Computing the condensed series for $k \ge 1$:
      $$\sum_{k=1}^\infty 2^k a_{2^k} = \sum_{k=1}^\infty 2^k \cdot \frac{1}{2^k \ln(2^k)} = \sum_{k=1}^\infty \frac{1}{k \ln 2} = \frac{1}{\ln 2}\sum_{k=1}^\infty \frac{1}{k}.$$
      Since the harmonic series $\sum_{k=1}^\infty \frac{1}{k}$ diverges (Example 36) and $\frac{1}{\ln 2} > 0$, the condensed series diverges. By Theorem 36, $\sum_{n=2}^\infty \frac{1}{n\ln n}$ <strong>diverges</strong>.</li>
      <li><strong>Method 2 — Exam-Accepted Integral Test Companion (per 2025–26 Q2(c) Feedback):</strong> Let $f(x) = \frac{1}{x\ln x}$ on $[2, \infty)$. Clearly $f$ is continuous, positive, and strictly decreasing on $[2, \infty)$. Substituting $u = \ln x$ gives
      $$\int_2^M \frac{dx}{x\ln x} = \int_{\ln 2}^{\ln M} \frac{du}{u} = \ln(\ln M) - \ln(\ln 2) \xrightarrow{M\to\infty} \infty.$$
      Since $\int_2^\infty \frac{dx}{x\ln x}$ diverges, the Integral Test confirms that $\sum_{n=2}^\infty \frac{1}{n\ln n}$ <strong>diverges</strong>. $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever $\frac{1}{n}$ is paired with powers of $\ln n$, remember $l = 1$ breaks Ratio/Root—go straight to Cauchy Condensation (Theorem 36) or the Integral Test, and always verify positivity and monotonicity first.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 通项 $a_n = \frac{1}{n\ln n}$ 自 $n \ge 2$ 起正且严格递减，施用柯西凝聚判别法（定理 36）立即将 $\ln(2^k) = k\ln 2$ 化为发散的调和级数。</p>
    <ol>
      <li><strong>解法一 —— 柯西凝聚判别法（定理 36，讲义 p. 39）：</strong> 对 $n \ge 2$ 令 $a_n := \frac{1}{n\ln n}$（并补充 $a_1 := a_2 = \frac{1}{2\ln 2}$，由定理 25 不影响敛散性）。因 $n$ 与 $\ln n$ 在 $n \ge 2$ 上均正且严格递增，故 $\{a_n\}$ 非负非增。计算凝聚级数（$k \ge 1$）：
      $$\sum_{k=1}^\infty 2^k a_{2^k} = \sum_{k=1}^\infty 2^k \cdot \frac{1}{2^k \ln(2^k)} = \frac{1}{\ln 2}\sum_{k=1}^\infty \frac{1}{k}.$$
      因调和级数 $\sum_{k=1}^\infty \frac{1}{k}$ 发散（例 36）且 $\frac{1}{\ln 2} > 0$，凝聚级数发散。由定理 36 知 $\sum_{n=2}^\infty \frac{1}{n\ln n}$ <strong>发散</strong>。</li>
      <li><strong>解法二 —— 积分判别法（2025–26 Q2(c) 考官反馈明确认可）：</strong> 设 $f(x) = \frac{1}{x\ln x}$（$x \ge 2$），其在 $[2, \infty)$ 上连续、正值且严格递减。换元 $u = \ln x$ 得
      $$\int_2^M \frac{dx}{x\ln x} = \int_{\ln 2}^{\ln M} \frac{du}{u} = \ln(\ln M) - \ln(\ln 2) \xrightarrow{M\to\infty} \infty.$$
      反常积分发散，由积分判别法同样得 $\sum_{n=2}^\infty \frac{1}{n\ln n}$ <strong>发散</strong>。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 遇到 $\frac{1}{n(\ln n)^p}$ 型级数直接调用柯西凝聚法（勿漏权重 $2^k$）或积分判别法，切勿浪费时间算比值或根值极限。</p>`
  },
  {
    id: "sas-ch5-q8",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Exercise · Sec. 3.6.2 Root Test with e-Limit vs. Null Test Trap",
    sourceTagZh: "改编例题 · 3.6.2 节根值判别法（含 e 极限）与项趋零陷阱对比",
    questionEn: String.raw`<p>Decide with rigorous justification whether each of the following two series converges:</p>
    <ol>
      <li>$\sum_{n=1}^\infty \left(1 + \dfrac{1}{n}\right)^{-n^2}$;</li>
      <li>$\sum_{n=1}^\infty \left(1 - \dfrac{1}{n}\right)^n$.</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列两个级数是否收敛，并给出严格证明：</p>
    <ol>
      <li>$\sum_{n=1}^\infty \left(1 + \dfrac{1}{n}\right)^{-n^2}$；</li>
      <li>$\sum_{n=1}^\infty \left(1 - \dfrac{1}{n}\right)^n$。</li>
    </ol>`,
    hintEn: String.raw`For (1), take the $n$th root and recall Definition 18 ($\lim (1 + 1/n)^n = e$). For (2), check what happens to the general term itself BEFORE attempting the Root Test!`,
    hintZh: String.raw`第 (1) 题开 $n$ 次方根后结合定义 18（$\lim(1+1/n)^n = e$）；第 (2) 题在套根值法之前，先直接求通项本身的极限！`,
    answerShortEn: String.raw`(1) Converges (Root Test gives $e^{-1} < 1$); (2) Diverges (Null Test: $a_n \to e^{-1} \neq 0$, whereas Root Test gives $l = 1$ inconclusive).`,
    answerShortZh: String.raw`(1) 收敛（根值判别法得 $e^{-1} < 1$）；(2) 发散（项趋零判别法：$a_n \to e^{-1} \neq 0$，而根值法得 $l = 1$ 失效）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Watch the exponent carefully: an $n^2$ exponent turns into an $n$th power under the Root Test (yielding $e^{-1} < 1$), whereas an $n$ exponent already makes the general term itself converge to $e^{-1} \neq 0$.</p>
    <ol>
      <li><strong>Series (1) $\sum_{n=1}^\infty \left(1 + \frac{1}{n}\right)^{-n^2}$:</strong> Set $a_n := \left(1 + \frac{1}{n}\right)^{-n^2} > 0$. Applying the Root Test (Theorem 34):
      $$\sqrt[n]{a_n} = \left(\left(1 + \frac{1}{n}\right)^{-n^2}\right)^{1/n} = \frac{1}{\left(1 + \frac{1}{n}\right)^n}.$$
      By Definition 18 (Notes p. 22), $\lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^n = e > 2 > 1$, so by Theorem 12(c)
      $$\lim_{n\to\infty} \sqrt[n]{a_n} = \frac{1}{e} < 1.$$
      By the Root Test (Theorem 34(a)), $\sum_{n=1}^\infty \left(1 + \frac{1}{n}\right)^{-n^2}$ <strong>converges</strong>.</li>
      <li><strong>Series (2) $\sum_{n=1}^\infty \left(1 - \frac{1}{n}\right)^n$:</strong> Notice that applying the Root Test blindly gives $\sqrt[n]{b_n} = 1 - \frac{1}{n} \to 1$ (inconclusive!). Instead, evaluate the general term $b_n$ directly for $n \ge 2$:
      $$b_n = \left(\frac{n - 1}{n}\right)^n = \frac{1}{\left(\frac{n}{n - 1}\right)^n} = \frac{1}{\left(1 + \frac{1}{n - 1}\right)^{n - 1}\left(1 + \frac{1}{n - 1}\right)} \xrightarrow{n\to\infty} \frac{1}{e \cdot 1} = \frac{1}{e} \neq 0.$$
      Since $\lim_{n\to\infty} b_n = e^{-1} \neq 0$, the Null Test immediately shows that $\sum_{n=1}^\infty \left(1 - \frac{1}{n}\right)^n$ <strong>diverges</strong>.</li>
    </ol>
    <p><strong>Method Summary:</strong> This pair illustrates Step 1 of the Master Flowchart: ALWAYS check the Null Test before running Root/Ratio, especially on $e$-type exponential expressions where the $n$th root can mask a nonzero term limit.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 细辨指数阶数：$n^2$ 次幂开 $n$ 次方后留下 $e^{-1} < 1$（根值法判敛）；而 $n$ 次幂本身就已经趋于 $e^{-1} \neq 0$（项趋零判别法直接判散，盲目开方反而陷入 $l = 1$）。</p>
    <ol>
      <li><strong>级数 (1) $\sum_{n=1}^\infty \left(1 + \frac{1}{n}\right)^{-n^2}$：</strong> 记 $a_n := \left(1 + \frac{1}{n}\right)^{-n^2} > 0$，开 $n$ 次方根得
      $$\sqrt[n]{a_n} = \frac{1}{\left(1 + \frac{1}{n}\right)^n} \xrightarrow{n\to\infty} \frac{1}{e} < 1$$
      （由定义 18 知 $\lim(1 + \frac{1}{n})^n = e > 2$，再由极限商法则定理 12(c)）。由根值判别法（定理 34(a)）知原级数<strong>收敛</strong>。</li>
      <li><strong>级数 (2) $\sum_{n=1}^\infty \left(1 - \frac{1}{n}\right)^n$：</strong> 若直接用根值法会得到 $\sqrt[n]{b_n} = 1 - \frac{1}{n} \to 1$（失效！）。先检查通项极限（$n \ge 2$）：
      $$b_n = \left(\frac{n - 1}{n}\right)^n = \frac{1}{\left(1 + \frac{1}{n - 1}\right)^{n - 1}\left(1 + \frac{1}{n - 1}\right)} \xrightarrow{n\to\infty} \frac{1}{e \cdot 1} = \frac{1}{e} \neq 0.$$
      由项趋零判别法立得 $\sum_{n=1}^\infty \left(1 - \frac{1}{n}\right)^n$ <strong>发散</strong>。</li>
    </ol>
    <p><strong>方法总结：</strong> 牢记综合决策表第 1 步——凡见 $e$ 型幂指级数，先看通项自身是否趋零，再决定是否开 $n$ 次方根。</p>`
  },
  {
    id: "sas-ch5-q9",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam · 2024–25 Q2(f) [3 marks] & Adapted Exercise (Conditional Convergence & Algebraic Monotonicity)",
    sourceTagZh: "历年真题 · 2024–25 Q2(f) [3 分] 与改编例题（条件收敛与代数法证单调性）",
    questionEn: String.raw`<p>Classify each of the following alternating series as absolutely convergent, conditionally convergent, or divergent, proving monotonicity rigorously without relying on a calculator:</p>
    <ol>
      <li>$\sum_{n=1}^\infty \dfrac{(-1)^{n-1}}{\sqrt{n}}$ (2024–25 Q2(f));</li>
      <li>$\sum_{n=1}^\infty (-1)^n \dfrac{n}{n^2 + 1}$ (Adapted exercise).</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列两个交错级数各自是绝对收敛、条件收敛还是发散，并严格证明通项绝对值的单调性：</p>
    <ol>
      <li>$\sum_{n=1}^\infty \dfrac{(-1)^{n-1}}{\sqrt{n}}$（2024–25 Q2(f)）；</li>
      <li>$\sum_{n=1}^\infty (-1)^n \dfrac{n}{n^2 + 1}$（改编例题）。</li>
    </ol>`,
    hintEn: String.raw`For (1), cite the $p$-harmonic series ($p = 1/2$) and Leibniz Test. For (2), use Limit Comparison (Theorem 24) with $\sum \frac{1}{n}$ for $\sum |a_n|$, and compute $b_n - b_{n+1}$ directly over a common denominator to prove monotonicity.`,
    hintZh: String.raw`第 (1) 题结合 $p = \frac{1}{2}$ 的 $p$-调和级数与莱布尼茨法；第 (2) 题先与 $\sum \frac{1}{n}$ 做极限比较判 $\sum |a_n|$ 发散，再直接通分计算 $b_n - b_{n+1}$ 证明非增性。`,
    answerShortEn: String.raw`Both (1) and (2) are conditionally convergent.`,
    answerShortZh: String.raw`(1) 与 (2) 均为条件收敛。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Both series behave like divergent $p$-series ($p = 1/2$ and $p = 1$) in absolute value, yet satisfy both Leibniz conditions cleanly—for (2), direct algebraic subtraction proves monotonicity for all $n \ge 1$ without calculus.</p>
    <ol>
      <li><strong>Series (1) $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{\sqrt{n}}$ (2024–25 Q2(f)):</strong>
        <ul>
          <li><em>Absolute series diverges:</em> $\sum_{n=1}^\infty \left|\frac{(-1)^{n-1}}{\sqrt{n}}\right| = \sum_{n=1}^\infty \frac{1}{n^{1/2}}$ is a $p$-harmonic series with $p = \frac{1}{2} \le 1$, so it diverges (Example 38).</li>
          <li><em>Original series converges:</em> Set $a_n = \frac{1}{\sqrt{n}}$. Since $0 < n < n + 1 \implies \sqrt{n} < \sqrt{n+1}$, $\{a_n\}$ is strictly decreasing, and $\lim_{n\to\infty} \frac{1}{\sqrt{n}} = 0$ (Example 26(i)). By Theorem 35 (Leibniz), the series converges.</li>
          <li><em>Verdict:</em> <strong>Conditionally convergent</strong> (Definition 22).</li>
        </ul>
      </li>
      <li><strong>Series (2) $\sum_{n=1}^\infty (-1)^n \frac{n}{n^2 + 1}$:</strong> Let $b_n := \frac{n}{n^2 + 1} > 0$.
        <ul>
          <li><em>Absolute series diverges:</em> Compare $b_n$ with $c_n = \frac{1}{n} > 0$:
          $$\lim_{n\to\infty} \frac{b_n}{c_n} = \lim_{n\to\infty} \frac{n^2}{n^2 + 1} = \lim_{n\to\infty} \frac{1}{1 + \frac{1}{n^2}} = 1 \in (0, \infty).$$
          Since $\sum_{n=1}^\infty \frac{1}{n}$ diverges (Example 36), the Limit Comparison Test (Theorem 24) shows that $\sum_{n=1}^\infty b_n$ <strong>diverges</strong>.</li>
          <li><em>Original series converges via Leibniz (Theorem 35):</em> First, $b_n = \frac{1}{n + \frac{1}{n}} \to 0$ as $n \to \infty$. Second, verify monotonicity algebraically for all $n \ge 1$:
          $$b_n - b_{n+1} = \frac{n}{n^2 + 1} - \frac{n + 1}{(n + 1)^2 + 1} = \frac{n(n^2 + 2n + 2) - (n + 1)(n^2 + 1)}{(n^2 + 1)\big((n + 1)^2 + 1\big)} = \frac{n^2 + n - 1}{(n^2 + 1)\big((n + 1)^2 + 1\big)} > 0,$$
          since $n^2 + n - 1 \ge 1 + 1 - 1 = 1 > 0$ for all $n \ge 1$. Hence $\{b_n\}$ is strictly decreasing and $b_n \to 0$, so by Theorem 35 (and multiplying by $-1$) the series converges.</li>
          <li><em>Verdict:</em> <strong>Conditionally convergent</strong>. $\square$</li>
        </ul>
      </li>
    </ol>
    <p><strong>Method Summary:</strong> On rational alternating terms like $\frac{n}{n^2+1}$, checking $b_n - b_{n+1} > 0$ algebraically is quick, exact, and completely self-contained within J1SAS (no derivative theorems needed).</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 两题绝对值级数分别对应发散的 $p = \frac{1}{2}$ 与 $p = 1$ 调和尺度，而原级数均满足莱布尼茨条件；第 (2) 题直接通分作差即可纯代数证出单调递减。</p>
    <ol>
      <li><strong>级数 (1) $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{\sqrt{n}}$（2024–25 Q2(f)）：</strong>
        <ul>
          <li><em>绝对值级数发散：</em> $\sum_{n=1}^\infty \frac{1}{n^{1/2}}$ 是 $p = \frac{1}{2} \le 1$ 的 $p$-调和级数，由例 38 知其发散；</li>
          <li><em>原级数收敛：</em> $a_n = \frac{1}{\sqrt{n}}$ 严格递减且 $\lim_{n\to\infty}\frac{1}{\sqrt{n}} = 0$（例 26(i)），由莱布尼茨判别法（定理 35）知原级数收敛；</li>
          <li><em>结论：</em> <strong>条件收敛</strong>（定义 22）。</li>
        </ul>
      </li>
      <li><strong>级数 (2) $\sum_{n=1}^\infty (-1)^n \frac{n}{n^2 + 1}$：</strong> 记 $b_n := \frac{n}{n^2 + 1} > 0$。
        <ul>
          <li><em>绝对值级数发散：</em> 与调和级数 $c_n = \frac{1}{n}$ 作极限比较：
          $$\lim_{n\to\infty} \frac{b_n}{c_n} = \lim_{n\to\infty} \frac{n^2}{n^2 + 1} = 1 \in (0, \infty).$$
          由极限比较判别法（定理 24）及例 36 知 $\sum_{n=1}^\infty b_n$ <strong>发散</strong>；</li>
          <li><em>原级数收敛（定理 35）：</em> 显然 $b_n = \frac{1}{n + 1/n} \to 0$。对任意 $n \ge 1$ 直接通分作差验单调性：
          $$b_n - b_{n+1} = \frac{n(n^2 + 2n + 2) - (n + 1)(n^2 + 1)}{(n^2 + 1)\big((n + 1)^2 + 1\big)} = \frac{n^2 + n - 1}{(n^2 + 1)\big((n + 1)^2 + 1\big)} > 0$$
          （因 $n \ge 1$ 时 $n^2 + n - 1 \ge 1 > 0$）。故 $\{b_n\}$ 严格递减且趋于 $0$，由定理 35 知原级数收敛；</li>
          <li><em>结论：</em> <strong>条件收敛</strong>。 $\square$</li>
        </ul>
      </li>
    </ol>
    <p><strong>方法总结：</strong> 证明有理分式通项的单调性，直接计算 $b_n - b_{n+1}$ 既稳妥又无需调用微积分求导定理，完全贴合 J1SAS 体系。</p>`
  },
  {
    id: "sas-ch5-q10",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Exercise · Sec. 3.6.1 Ratio Test & Boundary Check via (1+1/n)^n < e",
    sourceTagZh: "改编例题 · 3.6.1 节含参级数比值法与 (1+1/n)^n < e 临界边界判定",
    questionEn: String.raw`<p>Determine all real numbers $x \in \mathbb{R}$ for which the series</p>
    $$\sum_{n=1}^\infty \frac{n!\, x^n}{n^n}$$
    <p>converges (distinguishing absolute convergence, conditional convergence, and divergence, including the boundary values of $|x|$).</p>`,
    questionZh: String.raw`<p>求使级数</p>
    $$\sum_{n=1}^\infty \frac{n!\, x^n}{n^n}$$
    <p>收敛的全部实数 $x \in \mathbb{R}$（完整区分绝对收敛、条件收敛与发散，必须严格处理临界点 $|x|$）。</p>`,
    hintEn: String.raw`For $x \neq 0$, simplify $\left|\frac{a_{n+1}}{a_n}\right|$ until $\left(1 + \frac{1}{n}\right)^n$ appears in the denominator. At the boundary value where the ratio limit equals $1$, recall Theorem 15 (Notes p. 22) on the monotonicity of $\left(1 + \frac{1}{n}\right)^n$ relative to its limit $e$.`,
    hintZh: String.raw`当 $x \neq 0$ 时化简比值 $\left|\frac{a_{n+1}}{a_n}\right|$，使其分母出现 $\left(1 + \frac{1}{n}\right)^n$。到比值极限等于 $1$ 的临界点处时，回想定理 15（讲义 p. 22）中数列 $\left(1 + \frac{1}{n}\right)^n$ 相对其极限 $e$ 的单调方向。`,
    answerShortEn: String.raw`Absolutely convergent for $|x| < e$; divergent for $|x| \ge e$ (including both $x = e$ and $x = -e$, where $|a_n| \ge e$ increases strictly).`,
    answerShortZh: String.raw`当 $|x| < e$ 时绝对收敛；当 $|x| \ge e$ 时发散（包括 $x = \pm e$，此时 $|a_n|$ 严格递增且 $\ge e$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> The Ratio Test yields $\frac{|x|}{e}$, pinpointing the threshold $|x| = e$; at the boundary $|x| = e$, the strict inequality $\left(1 + \frac{1}{n}\right)^n < e$ from Theorem 15 directly triggers d'Alembert's divergence criterion (Theorem 31(b)) without Stirling's formula.</p>
    <ol>
      <li><strong>Case $x = 0$:</strong> Every term vanishes, so the series <strong>converges absolutely</strong> (sum $0$).</li>
      <li><strong>Ratio Test for $x \neq 0$:</strong> Set $a_n := \frac{n!\, x^n}{n^n}$, so $|a_n| = \frac{n!\, |x|^n}{n^n} > 0$. Computing the consecutive ratio gives
      $$\frac{|a_{n+1}|}{|a_n|} = \frac{(n + 1)!\, |x|^{n+1}}{(n + 1)^{n+1}} \cdot \frac{n^n}{n!\, |x|^n} = \frac{(n + 1)|x| \cdot n^n}{(n + 1)(n + 1)^n} = \frac{|x|}{\left(\frac{n + 1}{n}\right)^n} = \frac{|x|}{\left(1 + \frac{1}{n}\right)^n}.$$
      By Definition 18, $\lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^n = e$, so
      $$\lim_{n\to\infty} \frac{|a_{n+1}|}{|a_n|} = \frac{|x|}{e}.$$
      <ul>
        <li>If <strong>$0 < |x| < e$</strong>: the ratio limit is $\frac{|x|}{e} < 1$, so by Theorem 32(a) $\sum |a_n|$ converges, i.e., $\sum a_n$ <strong>converges absolutely</strong>.</li>
        <li>If <strong>$|x| > e$</strong>: the ratio limit is $\frac{|x|}{e} > 1$, so $|a_n| \ge |a_N| > 0$ eventually; hence $a_n \not\to 0$ and $\sum a_n$ <strong>diverges</strong>.</li>
      </ul>
      </li>
      <li><strong>Boundary cases $x = e$ and $x = -e$ ($|x| = e$):</strong> By Theorem 15 (Notes p. 22), the sequence $x_n = \left(1 + \frac{1}{n}\right)^n$ is <em>strictly increasing</em> and converges to $e$, which implies $\left(1 + \frac{1}{n}\right)^n < e$ for every $n \in \mathbb{N}$. Substituting $|x| = e$ into our exact ratio identity gives
      $$\frac{|a_{n+1}|}{|a_n|} = \frac{e}{\left(1 + \frac{1}{n}\right)^n} > 1 \qquad (\forall n \ge 1).$$
      Therefore $|a_n|$ is strictly increasing, so $|a_n| \ge |a_1| = e > 0$ for all $n \ge 1$. Consequently $a_n \not\to 0$, and by the Null Test (equivalently Theorem 31(b) on $|a_n|$) the series <strong>diverges</strong> at BOTH $x = e$ and $x = -e$.</li>
      <li><strong>Conclusion:</strong> Absolutely convergent for $x \in (-e, e)$; divergent for $|x| \ge e$; never conditionally convergent. $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> When $\lim\left|\frac{a_{n+1}}{a_n}\right| = 1$ at a boundary point, check the <em>direction</em> of approach: if $\left|\frac{a_{n+1}}{a_n}\right| \ge 1$ for all $n \ge N$, Theorem 31(b) / the Null Test settles divergence immediately even though Theorem 32 was inconclusive!</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 比值判别法算出临界阈值 $|x| = e$；而在 $|x| = e$ 处，调用第 3 章定理 15 的严格不等式 $\left(1 + \frac{1}{n}\right)^n < e$，无需斯特林公式即可直接判定 $|a_n|$ 严格递增从而发散。</p>
    <ol>
      <li><strong>$x = 0$：</strong> 各项皆为 $0$，级数<strong>绝对收敛</strong>（和为 $0$）。</li>
      <li><strong>$x \neq 0$ 时算绝对值比值：</strong> 记 $|a_n| = \frac{n!\, |x|^n}{n^n} > 0$，化简相邻项比值得
      $$\frac{|a_{n+1}|}{|a_n|} = \frac{(n + 1)!\, |x|^{n+1}}{(n + 1)^{n+1}} \cdot \frac{n^n}{n!\, |x|^n} = \frac{|x|}{\left(1 + \frac{1}{n}\right)^n} \xrightarrow{n\to\infty} \frac{|x|}{e}$$
      （由定义 18 知 $\lim(1 + \frac{1}{n})^n = e$）。
      <ul>
        <li>若 <strong>$0 < |x| < e$</strong>：比值极限 $\frac{|x|}{e} < 1$，由定理 32(a) 知原级数<strong>绝对收敛</strong>；</li>
        <li>若 <strong>$|x| > e$</strong>：比值极限 $\frac{|x|}{e} > 1$，充分大后 $|a_n| \ge |a_N| > 0$，通项不趋零，原级数<strong>发散</strong>。</li>
      </ul>
      </li>
      <li><strong>临界边界 $x = e$ 与 $x = -e$（$|x| = e$）：</strong> 由定理 15（讲义 p. 22），数列 $\left(1 + \frac{1}{n}\right)^n$ 严格递增并收敛于 $e$，故对一切 $n \ge 1$ 恒有 $\left(1 + \frac{1}{n}\right)^n < e$。代入 $|x| = e$ 得
      $$\frac{|a_{n+1}|}{|a_n|} = \frac{e}{\left(1 + \frac{1}{n}\right)^n} > 1 \qquad (\forall n \ge 1).$$
      由此 $\{|a_n|\}$ 严格递增，故 $|a_n| \ge |a_1| = e > 0$ 对一切 $n \ge 1$ 成立，通项 $a_n \not\to 0$。由项趋零判别法（或定理 31(b)），级数在 $x = e$ 与 $x = -e$ 两处均<strong>发散</strong>。</li>
      <li><strong>最终结论：</strong> $x \in (-e, e)$ 时绝对收敛；$|x| \ge e$ 时发散；不存在条件收敛点。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 当定理 32 在边界给出 $l = 1$ 失效时，别忘了回头看比值是从上方还是下方逼近 $1$——只要最终满足 $\left|\frac{a_{n+1}}{a_n}\right| \ge 1$，定理 31(b) 就能一锤定音！</p>`
  },
  {
    id: "sas-ch5-q11",
    type: "mcq",
    difficulty: "medium",
    sourceTagEn: "Adapted Exercise · Ch 5 Comprehensive Test-Selection & Hypothesis Audit (MCQ)",
    sourceTagZh: "改编例题 · 第 5 章判别法前提与 Lemma 5 综合辨析（单选题）",
    questionEn: String.raw`<p>Which <strong>ONE</strong> of the following statements holds for <em>every</em> real sequence $\{a_n\}_{n=1}^\infty$ satisfying its stated hypotheses?</p>
    <ul>
      <li><strong>(A)</strong> If $a_n > 0$ for all $n$ and $\lim_{n\to\infty} \dfrac{a_{n+1}}{a_n} = 1$, then $\sum_{n=1}^\infty a_n$ diverges.</li>
      <li><strong>(B)</strong> If $a_n \ge 0$ for all $n$ and $\sum_{n=1}^\infty 2^n a_{2^n}$ converges, then $\sum_{n=1}^\infty a_n$ converges.</li>
      <li><strong>(C)</strong> If $a_n > 0$ for all $n$ and $\lim_{n\to\infty} \dfrac{a_{n+1}}{a_n} = l \in [0, \infty]$, then $\lim_{n\to\infty} (a_n)^{1/n}$ exists and equals $l$.</li>
      <li><strong>(D)</strong> If $a_n > 0$ for all $n$ and $\lim_{n\to\infty} a_n = 0$, then $\sum_{n=1}^\infty (-1)^{n-1} a_n$ converges.</li>
    </ul>`,
    questionZh: String.raw`<p>以下四个关于级数判别法的命题中，哪<strong>唯一一项</strong>对一切满足其前提的实数列 $\{a_n\}_{n=1}^\infty$ 恒成立？</p>
    <ul>
      <li><strong>(A)</strong> 若对一切 $n$ 有 $a_n > 0$ 且 $\lim_{n\to\infty}\dfrac{a_{n+1}}{a_n} = 1$，则 $\sum_{n=1}^\infty a_n$ 发散。</li>
      <li><strong>(B)</strong> 若对一切 $n$ 有 $a_n \ge 0$ 且 $\sum_{n=1}^\infty 2^n a_{2^n}$ 收敛，则 $\sum_{n=1}^\infty a_n$ 收敛。</li>
      <li><strong>(C)</strong> 若对一切 $n$ 有 $a_n > 0$ 且 $\lim_{n\to\infty}\dfrac{a_{n+1}}{a_n} = l \in [0, \infty]$，则 $\lim_{n\to\infty} (a_n)^{1/n}$ 必存在且等于 $l$。</li>
      <li><strong>(D)</strong> 若对一切 $n$ 有 $a_n > 0$ 且 $\lim_{n\to\infty} a_n = 0$，则 $\sum_{n=1}^\infty (-1)^{n-1} a_n$ 收敛。</li>
    </ul>`,
    hintEn: String.raw`Check which hypotheses are quietly omitted in (B) and (D), check $l = 1$ in (A), and recall Lemma 5 (Notes p. 27) for (C).`,
    hintZh: String.raw`逐一检查 (B) 与 (D) 是否悄悄漏掉了关键前提（单调性），检查 (A) 中 $l = 1$ 的反例，并对照讲义第 27 页引理 5 核验 (C)。`,
    answerShortEn: String.raw`(C) is TRUE (by Lemma 5 & Theorem 22); (A), (B), (D) are all FALSE.`,
    answerShortZh: String.raw`选 (C)（由引理 5 与定理 22 保证）；(A)、(B)、(D) 均为假命题。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Options (B) and (D) deliberately strip away the monotonicity hypothesis required by Theorems 36 and 35, option (A) misreads $l = 1$, and only option (C) is guaranteed by Lemma 5 (Notes p. 27).</p>
    <ol>
      <li><strong>(A) is FALSE:</strong> For $a_n = \frac{1}{n^2} > 0$, $\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = 1$, yet $\sum_{n=1}^\infty \frac{1}{n^2}$ converges (Example 38).</li>
      <li><strong>(B) is FALSE (missing monotonicity in Theorem 36):</strong> Define $a_n = 0$ whenever $n = 2^m$ ($m \ge 1$) and $a_n = \frac{1}{n}$ for all other $n$. Then $a_n \ge 0$ and $\sum_{m=1}^\infty 2^m a_{2^m} = 0$ converges, yet $\sum_{n=1}^\infty a_n = \sum_{n=1}^\infty \frac{1}{n} - \sum_{m=1}^\infty \frac{1}{2^m} = \infty$ diverges!</li>
      <li><strong>(C) is TRUE:</strong> Since $a_n > 0$ for all $n$, Lemma 5 (Notes p. 27) states
      $$\liminf_{n\to\infty} \frac{a_{n+1}}{a_n} \le \liminf_{n\to\infty} (a_n)^{1/n} \le \limsup_{n\to\infty} (a_n)^{1/n} \le \limsup_{n\to\infty} \frac{a_{n+1}}{a_n}.$$
      Because $\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = l \in [0, \infty]$ exists, Theorem 22 gives $\liminf \frac{a_{n+1}}{a_n} = \limsup \frac{a_{n+1}}{a_n} = l$. Hence $\liminf (a_n)^{1/n} = \limsup (a_n)^{1/n} = l$, and Theorem 22 again yields $\lim_{n\to\infty} (a_n)^{1/n} = l$.</li>
      <li><strong>(D) is FALSE (missing monotonicity in Theorem 35):</strong> Taking $a_{2k-1} = \frac{1}{k}$ and $a_{2k} = \frac{1}{k^2}$ gives $a_n > 0$ and $a_n \to 0$, yet $s_{2N} = \sum_{k=1}^N \frac{1}{k} - \sum_{k=1}^N \frac{1}{k^2} \to +\infty$ diverges (Lecture Exercise <code>sas-ch5-ex5</code>).</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever you evaluate a theorem statement in an exam, run a quick mental checklist of its exact hypotheses—especially monotonicity for Leibniz (Thm. 35), Cauchy Condensation (Thm. 36), and the Integral Test.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 选项 (B) 与 (D) 刻意抽走了定理 36 与定理 35 赖以成立的“非增”前提，选项 (A) 违背 $l = 1$ 失效结论，唯有选项 (C) 由讲义第 27 页引理 5 与定理 22 严格保证。</p>
    <ol>
      <li><strong>(A) 错：</strong> 取 $a_n = \frac{1}{n^2} > 0$，比值极限为 $1$，但 $\sum \frac{1}{n^2}$ 收敛（例 38）。</li>
      <li><strong>(B) 错（缺少定理 36 的非增前提）：</strong> 令 $n = 2^m$（$m \ge 1$）时 $a_n = 0$，其余 $a_n = \frac{1}{n}$。则 $a_n \ge 0$ 且 $\sum 2^m a_{2^m} = 0$ 收敛，但原级数等于发散调和级数减去收敛等比级数 $\sum \frac{1}{2^m}$，仍发散！</li>
      <li><strong>(C) 正确：</strong> 对正数列 $\{a_n\}$，由引理 5（讲义 p. 27）有
      $$\liminf_{n\to\infty}\frac{a_{n+1}}{a_n} \le \liminf_{n\to\infty} (a_n)^{1/n} \le \limsup_{n\to\infty} (a_n)^{1/n} \le \limsup_{n\to\infty}\frac{a_{n+1}}{a_n}.$$
      已知 $\lim \frac{a_{n+1}}{a_n} = l \in [0, \infty]$，由定理 22 得最左与最右均为 $l$，从而 $\liminf (a_n)^{1/n} = \limsup (a_n)^{1/n} = l$，再由定理 22 即得 $\lim (a_n)^{1/n} = l$。</li>
      <li><strong>(D) 错（缺少定理 35 的非增前提）：</strong> 反例 $a_{2k-1} = \frac{1}{k},\ a_{2k} = \frac{1}{k^2}$ 满足 $a_n > 0$ 且 $a_n \to 0$，但 $s_{2N} = \sum_{k=1}^N \frac{1}{k} - \sum_{k=1}^N \frac{1}{k^2} \to +\infty$ 发散（见 <code>sas-ch5-ex5</code>）。</li>
    </ol>
    <p><strong>方法总结：</strong> 审阅任何判别法命题，第一反应是核对隐藏前提（非增、非负、严格正项），其次用熟记的反例库逐项排雷。</p>`
  },
  {
    id: "sas-ch5-q12",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Adapted Exercise · Sec. 3.6.2 Root Test Strictly Stronger Than Ratio Test",
    sourceTagZh: "改编例题 · 3.6.2 节根值法严格强于比值法的完整证明与精确求和",
    questionEn: String.raw`<p>Consider the positive series $\sum_{n=1}^\infty a_n$ defined by</p>
    $$a_n := \frac{2^{(-1)^n}}{3^n} \qquad (n \in \mathbb{N}).$$
    <ol>
      <li>Compute $\liminf_{n\to\infty}\dfrac{a_{n+1}}{a_n}$ and $\limsup_{n\to\infty}\dfrac{a_{n+1}}{a_n}$, and explain rigorously why neither Theorem 31 (d'Alembert) nor Theorem 32 (Ratio Test) can decide convergence.</li>
      <li>Prove using Theorem 34 (Root Test) and the Squeeze Theorem that $\sum_{n=1}^\infty a_n$ converges.</li>
      <li>Compute the exact value of $\sum_{n=1}^\infty a_n$, justifying why splitting into odd and even indices is valid.</li>
    </ol>`,
    questionZh: String.raw`<p>考察正项级数 $\sum_{n=1}^\infty a_n$，其中通项定义为</p>
    $$a_n := \frac{2^{(-1)^n}}{3^n} \qquad (n \in \mathbb{N}).$$
    <ol>
      <li>计算 $\liminf_{n\to\infty}\dfrac{a_{n+1}}{a_n}$ 与 $\limsup_{n\to\infty}\dfrac{a_{n+1}}{a_n}$，并严格说明为什么定理 31（达朗贝尔判别法）与定理 32（比值判别法）均无法判定该级数敛散性；</li>
      <li>利用定理 34（根值判别法）与夹逼定理证明 $\sum_{n=1}^\infty a_n$ 收敛；</li>
      <li>求 $\sum_{n=1}^\infty a_n$ 的精确值，并说明为何可以拆分为奇数项与偶数项分别求和。</li>
    </ol>`,
    hintEn: String.raw`Evaluate $\frac{a_{n+1}}{a_n}$ separately for odd $n$ and even $n$. For part (2), bound $2^{(-1)^n/n}$ between $2^{-1/n}$ and $2^{1/n}$ and use $a^{1/n}\to 1$. For part (3), use the partial sum $s_{2N}$ (or Dirichlet's rearrangement theorem / linearity of convergent series) to sum two geometric series.`,
    hintZh: String.raw`第 (1) 问分 $n$ 奇偶分别算 $\frac{a_{n+1}}{a_n}$；第 (2) 问将 $2^{(-1)^n/n}$ 夹在 $2^{-1/n}$ 与 $2^{1/n}$ 之间再用 $a^{1/n} \to 1$；第 (3) 问写出偶部分和 $s_{2N}$ 将原和拆为两个等比级数之和。`,
    answerShortEn: String.raw`(1) $\liminf = \frac{1}{12} < 1 < \frac{4}{3} = \limsup$ (neither Thm 31 nor Thm 32 applies); (2) Root limit $= \frac{1}{3} < 1 \implies$ converges; (3) Exact sum $= \frac{7}{16}$.`,
    answerShortZh: String.raw`(1) $\liminf = \frac{1}{12} < 1 < \frac{4}{3} = \limsup$（定理 31、32 均失效）；(2) 根值极限 $= \frac{1}{3} < 1$ 收敛；(3) 精确和为 $\frac{7}{16}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Alternating the numerator between $2^{-1}$ and $2^{+1}$ makes consecutive ratios jump back and forth across $1$ ($\frac{4}{3}$ and $\frac{1}{12}$), paralyzing d'Alembert/Ratio, whereas taking the $n$th root crushes $2^{(-1)^n/n} \to 1$ and reveals the geometric decay rate $\frac{1}{3}$.</p>
    <ol>
      <li><strong>Part 1 — Failure of d'Alembert and Ratio tests:</strong> Notice $(-1)^{n+1} = -(-1)^n$, so
      $$\frac{a_{n+1}}{a_n} = \frac{2^{-(-1)^n}}{3^{n+1}} \cdot \frac{3^n}{2^{(-1)^n}} = \frac{2^{-2(-1)^n}}{3} = \begin{cases} \dfrac{2^2}{3} = \dfrac{4}{3}, & n \text{ odd}, \\[8pt] \dfrac{2^{-2}}{3} = \dfrac{1}{12}, & n \text{ even}. \end{cases}$$
      The ratio sequence takes only the two values $\frac{4}{3}$ (infinitely often) and $\frac{1}{12}$ (infinitely often), so
      $$\liminf_{n\to\infty} \frac{a_{n+1}}{a_n} = \frac{1}{12}, \qquad \limsup_{n\to\infty} \frac{a_{n+1}}{a_n} = \frac{4}{3}.$$
      Because $\liminf \neq \limsup$, $\lim_{n\to\infty} \frac{a_{n+1}}{a_n}$ does not exist (Theorem 22), so Theorem 32 cannot apply. Moreover, for EVERY $N \ge 1$, there exist odd $n \ge N$ with $\frac{a_{n+1}}{a_n} = \frac{4}{3} > 1$ (ruling out Theorem 31(a)) and even $n \ge N$ with $\frac{a_{n+1}}{a_n} = \frac{1}{12} < 1$ (ruling out Theorem 31(b)).</li>
      <li><strong>Part 2 — Convergence via Root Test (Theorem 34):</strong> Since $a_n > 0$, taking the $n$th root yields
      $$(a_n)^{1/n} = \frac{2^{(-1)^n/n}}{3}.$$
      For every $n \in \mathbb{N}$, $-1 \le (-1)^n \le 1$ gives
      $$\frac{1}{3}\cdot \frac{1}{2^{1/n}} \le (a_n)^{1/n} \le \frac{1}{3}\cdot 2^{1/n}.$$
      Since $\lim_{n\to\infty} 2^{1/n} = 1$ (post-Example 25, Notes p. 20), both outer bounds converge to $\frac{1}{3}$. By the Squeeze Theorem (Theorem 13), $\lim_{n\to\infty} (a_n)^{1/n} = \frac{1}{3} < 1$, so $\sum_{n=1}^\infty a_n$ <strong>converges</strong> by Theorem 34(a).</li>
      <li><strong>Part 3 — Exact value $\frac{7}{16}$:</strong> Because $\sum_{n=1}^\infty a_n$ converges to a finite sum $S$, its even partial-sum subsequence $\{s_{2N}\}$ also converges to $S$ (Theorem 17). Grouping the finite sum $s_{2N}$ into its $N$ odd terms and $N$ even terms (finite commutativity!) gives
      $$s_{2N} = \sum_{k=1}^N a_{2k-1} + \sum_{k=1}^N a_{2k} = \sum_{k=1}^N \frac{1}{2\cdot 3^{2k-1}} + \sum_{k=1}^N \frac{2}{3^{2k}} = \frac{1}{6}\sum_{k=0}^{N-1}\left(\frac{1}{9}\right)^k + \frac{2}{9}\sum_{k=0}^{N-1}\left(\frac{1}{9}\right)^k.$$
      Letting $N \to \infty$ and applying the geometric series formula (Example 35, $|r| = \frac{1}{9} < 1$) yields
      $$S = \lim_{N\to\infty} s_{2N} = \frac{\frac{1}{6}}{1 - \frac{1}{9}} + \frac{\frac{2}{9}}{1 - \frac{1}{9}} = \frac{1/6}{8/9} + \frac{2/9}{8/9} = \frac{3}{16} + \frac{1}{4} = \frac{7}{16}. \quad \square$$</li>
    </ol>
    <p><strong>Method Summary:</strong> This example is the canonical proof that Root Test strictly dominates Ratio Test: $n$th roots smooth out bounded multiplicative oscillations ($c^{(-1)^n/n} \to 1$), whereas ratios amplify them into jumps across $1$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 分子在 $2^{-1}$ 与 $2^{+1}$ 间交替跳动，导致相邻比值在 $\frac{4}{3}$ 与 $\frac{1}{12}$ 间跨过 $1$ 剧烈震荡、瘫痪达朗贝尔与比值法；而开 $n$ 次方根后 $2^{(-1)^n/n} \to 1$，立刻显露真实的衰减率 $\frac{1}{3}$。</p>
    <ol>
      <li><strong>第 (1) 问 —— 达朗贝尔与比值法双双失效：</strong> 由 $(-1)^{n+1} = -(-1)^n$ 得
      $$\frac{a_{n+1}}{a_n} = \frac{2^{-(-1)^n}}{3^{n+1}}\cdot\frac{3^n}{2^{(-1)^n}} = \frac{2^{-2(-1)^n}}{3} = \begin{cases} \dfrac{4}{3}, & n \text{ 为奇数}, \\[8pt] \dfrac{1}{12}, & n \text{ 为偶数}. \end{cases}$$
      两值各出现无穷多次，故 $\liminf_{n\to\infty}\frac{a_{n+1}}{a_n} = \frac{1}{12}$ 且 $\limsup_{n\to\infty}\frac{a_{n+1}}{a_n} = \frac{4}{3}$。因上下极限不等，比值极限不存在（定理 22），定理 32 不适用；又对任何 $N \ge 1$，尾部既含大于 $1$ 的 $\frac{4}{3}$（排斥定理 31(a)）又含小于 $1$ 的 $\frac{1}{12}$（排斥定理 31(b)），故定理 31 同样不适用。</li>
      <li><strong>第 (2) 问 —— 根值法与夹逼定理判敛：</strong> 由 $a_n > 0$ 且 $-1 \le (-1)^n \le 1$ 得
      $$\frac{1}{3}\cdot\frac{1}{2^{1/n}} \le (a_n)^{1/n} = \frac{2^{(-1)^n/n}}{3} \le \frac{1}{3}\cdot 2^{1/n}.$$
      因 $\lim_{n\to\infty} 2^{1/n} = 1$（讲义 p. 20），左右两端均趋于 $\frac{1}{3}$；由夹逼定理（定理 13）得 $\lim_{n\to\infty}(a_n)^{1/n} = \frac{1}{3} < 1$，故由定理 34(a) 知原级数<strong>收敛</strong>。</li>
      <li><strong>第 (3) 问 —— 精确求和 $\frac{7}{16}$：</strong> 既已证级数收敛于有限和 $S$，其偶部分和子列 $\{s_{2N}\}$ 必收敛于同一极限 $S$（定理 17）。对有限和 $s_{2N}$ 按奇偶项重排（有限加法交换律）得
      $$s_{2N} = \sum_{k=1}^N a_{2k-1} + \sum_{k=1}^N a_{2k} = \sum_{k=1}^N \frac{1}{2\cdot 3^{2k-1}} + \sum_{k=1}^N \frac{2}{3^{2k}} = \frac{1}{6}\sum_{k=0}^{N-1}\left(\frac{1}{9}\right)^k + \frac{2}{9}\sum_{k=0}^{N-1}\left(\frac{1}{9}\right)^k.$$
      令 $N \to \infty$ 并用等比级数求和公式（例 35）得
      $$S = \frac{1/6}{1 - 1/9} + \frac{2/9}{1 - 1/9} = \frac{3}{16} + \frac{1}{4} = \frac{7}{16}. \quad \square$$</li>
    </ol>
    <p><strong>方法总结：</strong> 根值法能把有界乘性震荡 $c^{(-1)^n}$ 开方抹平为 $1$，而比值法会把震荡放大为 $c^{\pm 2}$；求奇偶分段收敛级数的精确和时，借偶部分和 $s_{2N}$ 拆分既严谨又简便。</p>`
  },
  {
    id: "sas-ch5-q13",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Adapted Exercise · Sec. 3.6.4 Iterated Logarithmic Series via Cauchy Condensation",
    sourceTagZh: "改编例题 · 3.6.4 节二重对数级数的柯西凝聚与极限比较证明",
    questionEn: String.raw`<p>Determine all real values of $p \in \mathbb{R}$ for which the iterated logarithmic series</p>
    $$\sum_{n=3}^\infty \frac{1}{n \ln n \, (\ln\ln n)^p}$$
    <p>converges. Give a complete, rigorous proof covering both $p \le 0$ and $p > 0$ (stating exact starting indices for every inequality).</p>`,
    questionZh: String.raw`<p>求使二重对数级数</p>
    $$\sum_{n=3}^\infty \frac{1}{n \ln n \, (\ln\ln n)^p}$$
    <p>收敛的全部实数 $p \in \mathbb{R}$。要求完整严谨地处理 $p \le 0$ 与 $p > 0$ 两类情形，并标明每个不等式成立的精确起始下标。</p>`,
    hintEn: String.raw`First check why $n \ge 3$ ensures $\ln\ln n > 0$, and pick an integer $N_0 > e^e$ verifiable without a calculator (using $e < 3 \implies e^e < 3^3 = 27$) so that $\ln\ln n > 1$ for $n \ge N_0$ when $p \le 0$. For $p > 0$, apply Cauchy Condensation (Theorem 36) once, then use Limit Comparison (Theorem 24) against Example 45.`,
    hintZh: String.raw`先确认 $n \ge 3$ 保证 $\ln\ln n > 0$，并在不使用计算器的前提下选取满足 $N_0 > e^e$ 的整数（如由 $e < 3 \implies e^e < 3^3 = 27$）使 $n \ge N_0$ 时 $\ln\ln n > 1$（处理 $p \le 0$）。对 $p > 0$ 施用一次柯西凝聚（定理 36），再与例 45 做极限比较（定理 24）。`,
    answerShortEn: String.raw`Converges if and only if $p > 1$ (diverges for all $p \le 1$).`,
    answerShortZh: String.raw`当且仅当 $p > 1$ 时收敛（对一切 $p \le 1$ 发散）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Applying Cauchy Condensation (Theorem 36) peels off one layer of logarithm ($\ln(2^k) = k\ln 2$), turning the iterated logarithmic series into a series limit-comparable to Example 45 ($\sum \frac{1}{k(\ln k)^p}$).</p>
    <ol>
      <li><strong>Well-definedness for $n \ge 3$:</strong> Since $3 > e$, we have $\ln n \ge \ln 3 > 1$ and hence $\ln(\ln n) > 0$ for all $n \ge 3$. Thus every term $a_n := \frac{1}{n\ln n\,(\ln\ln n)^p}$ is strictly positive for $n \ge 3$.</li>
      <li><strong>Case $p \le 0$ (Comparison with $\sum \frac{1}{n\ln n}$ for $n \ge 27$):</strong> Since $e < 3$, pure integer arithmetic gives $e^e < 3^3 = 27$ without a calculator <em>(the sharpest integer threshold is $n \ge 16$ since $e^e \approx 15.154$, while $n \ge 27$ is completely verifiable by hand)</em>. Thus for every $n \ge 27$, we have $\ln n > e$ and therefore $\ln(\ln n) > 1$. Since $p \le 0$, $(\ln\ln n)^p \le 1$ for all $n \ge 27$, giving
      $$a_n = \frac{1}{n\ln n\,(\ln\ln n)^p} \ge \frac{1}{n\ln n} > 0 \qquad (\forall n \ge 27).$$
      Because $\sum_{n=27}^\infty \frac{1}{n\ln n}$ diverges (Example 45 with $p = 1$ and Theorem 25), the Comparison Test (Theorem 23(b)) proves that $\sum_{n=3}^\infty a_n$ <strong>diverges</strong> for all $p \le 0$.</li>
      <li><strong>Case $p > 0$ (Cauchy Condensation + Limit Comparison with Example 45):</strong> For $n \ge 3$, the factors $n$, $\ln n$, and $(\ln\ln n)^p$ are all positive and strictly increasing, so $a_n$ is strictly decreasing and positive (setting $a_1 = a_2 := a_3$ extends it to a nonincreasing nonnegative sequence on $\mathbb{N}$ without changing convergence by Theorem 25). Notice $2^k \ge 4 > 3$ for all $k \ge 2$, so by Theorem 36 (and Theorem 25) $\sum_{n=3}^\infty a_n$ converges iff the condensed tail converges:
      $$\sum_{k=2}^\infty 2^k a_{2^k} = \sum_{k=2}^\infty 2^k \cdot \frac{1}{2^k \cdot (k\ln 2) \cdot \big(\ln(k\ln 2)\big)^p} = \frac{1}{\ln 2} \sum_{k=2}^\infty \frac{1}{k \big(\ln(k\ln 2)\big)^p}.$$
      Note that for $k \ge 2$, $k\ln 2 \ge 2\ln 2 = \ln 4 > 1$, so $\ln(k\ln 2) > 0$. Compare $c_k := \frac{1}{k(\ln(k\ln 2))^p}$ against $b_k := \frac{1}{k(\ln k)^p}$ using the Limit Comparison Test (Theorem 24):
      $$\frac{c_k}{b_k} = \left(\frac{\ln k}{\ln(k\ln 2)}\right)^p = \left(\frac{\ln k}{\ln k + \ln\ln 2}\right)^p = \left(\frac{1}{1 + \frac{\ln\ln 2}{\ln k}}\right)^p \xrightarrow{k\to\infty} 1^p = 1 \in (0, \infty).$$
      By Theorem 24, $\sum_{k=2}^\infty c_k$ converges iff $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ converges, which by Example 45 (Notes p. 40) holds iff <strong>$p > 1$</strong>.</li>
      <li><strong>Conclusion:</strong> Combining both cases, $\sum_{n=3}^\infty \frac{1}{n\ln n\,(\ln\ln n)^p}$ converges iff $p > 1$ and diverges for all $p \le 1$. $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> Each application of Cauchy Condensation strips off one layer of $\ln$ (shifting $n\ln n (\ln\ln n)^p \mapsto k(\ln k)^p \mapsto m^p$). Always justify the replacement of $\ln(k\ln 2)$ by $\ln k$ explicitly via Limit Comparison (Theorem 24) rather than dropping the constant $\ln 2$ informally!</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 柯西凝聚判别法（定理 36）每用一次就能剥掉一层对数（$\ln(2^k) = k\ln 2$），将二重对数级数化归为与例 45（$\sum \frac{1}{k(\ln k)^p}$）等价的级数，再借极限比较判别法（定理 24）严密收尾。</p>
    <ol>
      <li><strong>$n \ge 3$ 的良定性：</strong> 因 $3 > e$，对一切 $n \ge 3$ 有 $\ln n \ge \ln 3 > 1$，从而 $\ln\ln n > 0$，通项 $a_n := \frac{1}{n\ln n\,(\ln\ln n)^p}$ 严格为正。</li>
      <li><strong>情形一 $p \le 0$（从 $n \ge 27$ 起与 $\sum \frac{1}{n\ln n}$ 比较）：</strong> 由 $e < 3$ 无需计算器即得 $e^e < 3^3 = 27$<em>（最紧整数阈值为 $n \ge 16$，因 $e^e \approx 15.154$，但考场无计算器时取 $n \ge 27$ 可纯手算严谨证明）</em>，故对一切 $n \ge 27$ 有 $\ln n > e$，从而 $\ln\ln n > 1$。在 $p \le 0$ 下有 $(\ln\ln n)^p \le 1$，即
      $$a_n = \frac{1}{n\ln n\,(\ln\ln n)^p} \ge \frac{1}{n\ln n} > 0 \qquad (\forall n \ge 27).$$
      因 $\sum_{n=27}^\infty \frac{1}{n\ln n}$ 发散（例 45 取 $p = 1$ 与定理 25），由比较判别法（定理 23(b)）知原级数在 $p \le 0$ 时<strong>发散</strong>。</li>
      <li><strong>情形二 $p > 0$（柯西凝聚 + 极限比较归约至例 45）：</strong> 当 $n \ge 3$ 时，$n$、$\ln n$ 与 $(\ln\ln n)^p$ 均正且严格递增，故 $a_n$ 正且严格递减（补定义 $a_1 = a_2 := a_3$ 保持非负非增且不改敛散性）。注意到 $k \ge 2$ 时 $2^k \ge 4 > 3$ 且 $k\ln 2 \ge \ln 4 > 1$（从而 $\ln(k\ln 2) > 0$），由定理 36 与定理 25 知原级数与如下凝聚级数同敛散：
      $$\sum_{k=2}^\infty 2^k a_{2^k} = \frac{1}{\ln 2}\sum_{k=2}^\infty \frac{1}{k\big(\ln(k\ln 2)\big)^p}.$$
      将 $c_k := \frac{1}{k(\ln(k\ln 2))^p}$ 与 $b_k := \frac{1}{k(\ln k)^p}$ 作极限比较（定理 24）：
      $$\frac{c_k}{b_k} = \left(\frac{\ln k}{\ln k + \ln\ln 2}\right)^p = \left(\frac{1}{1 + \frac{\ln\ln 2}{\ln k}}\right)^p \xrightarrow{k\to\infty} 1 \in (0, \infty).$$
      由定理 24 与例 45（讲义 p. 40），凝聚级数与 $\sum_{k=2}^\infty \frac{1}{k(\ln k)^p}$ 同敛散，即当且仅当 <strong>$p > 1$</strong> 时收敛。</li>
      <li><strong>总结论：</strong> $\sum_{n=3}^\infty \frac{1}{n\ln n\,(\ln\ln n)^p}$ 当且仅当 $p > 1$ 时收敛，对一切 $p \le 1$ 发散。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 柯西凝聚每施一次降一层对数；处理 $\ln(k\ln 2)$ 里的常数偏移 $\ln\ln 2$ 时，务必用极限比较判别法（定理 24）严格消去，不可随手扔掉常数。</p>`
  },
  {
    id: "sas-ch5-q14",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Adapted Exercise · Sec. 3.6.3 Non-Monotone Alternating Perturbation (Rationalization Split)",
    sourceTagZh: "改编例题 · 3.6.3 节非单调交错扰动级数（有理化拆分法破局）",
    questionEn: String.raw`<p>Decide with rigorous proof whether the series</p>
    $$\sum_{n=2}^\infty \frac{(-1)^n}{\sqrt{n} + (-1)^n}$$
    <p>converges or diverges. (Explain explicitly why Theorem 35 (Leibniz) cannot be applied directly to the given form!)</p>`,
    questionZh: String.raw`<p>判断级数</p>
    $$\sum_{n=2}^\infty \frac{(-1)^n}{\sqrt{n} + (-1)^n}$$
    <p>是收敛还是发散，并给出完整严谨证明。（请明确说明为什么不能直接对原式套用莱布尼茨判别法定理 35！）</p>`,
    hintEn: String.raw`Compare consecutive magnitudes $a_n = \frac{1}{\sqrt{n} + (-1)^n}$ (e.g. $n = 2, 3$) to check whether monotonicity holds. Then multiply numerator and denominator by the conjugate $\sqrt{n} - (-1)^n$ to split the general term into an alternating piece and a single-sign piece, and determine the convergence of each separately.`,
    hintZh: String.raw`先比较相邻两项绝对值 $a_n = \frac{1}{\sqrt{n}+(-1)^n}$（如 $n = 2, 3$）以检验单调性是否成立；再对分子分母同乘共轭式 $\sqrt{n} - (-1)^n$，将通项拆分为一个交错项与一个同号项，分别判定各自敛散性。`,
    answerShortEn: String.raw`Diverges (monotone hypothesis fails since $a_2 < a_3$; rationalizing splits into $\sum \frac{(-1)^n\sqrt{n}}{n-1}$ [convergent by Leibniz] minus $\sum \frac{1}{n-1}$ [divergent harmonic]).`,
    answerShortZh: String.raw`发散（通项不单调，如 $a_2 < a_3$，莱布尼茨法不直接适用；有理化拆为收敛交错级数 $\sum \frac{(-1)^n\sqrt{n}}{n-1}$ 减去发散调和级数 $\sum \frac{1}{n-1}$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> The perturbation $(-1)^n$ in the denominator breaks monotonicity of $|u_n|$ and introduces a hidden negative drift of order $-\frac{1}{n}$, which rationalization exposes immediately.</p>
    <ol>
      <li><strong>Why Leibniz Test (Theorem 35) does NOT apply directly:</strong> For $n \ge 2$, $\sqrt{n} \ge \sqrt{2} > 1$, so $a_n := \frac{1}{\sqrt{n} + (-1)^n} > 0$ and the series is alternating with $a_n \to 0$. However, $\{a_n\}$ is <strong>not</strong> eventually nonincreasing: for every $k \ge 1$,
      $$a_{2k} = \frac{1}{\sqrt{2k} + 1} < \frac{1}{\sqrt{2k+1} - 1} = a_{2k+1}$$
      because $\sqrt{2k+1} - \sqrt{2k} = \frac{1}{\sqrt{2k+1}+\sqrt{2k}} < 1 < 2 \implies \sqrt{2k+1} - 1 < \sqrt{2k} + 1$ (e.g., $a_2 = \frac{1}{\sqrt{2}+1} \approx 0.414 < 1.366 \approx \frac{1}{\sqrt{3}-1} = a_3$). Hence Theorem 35 cannot be invoked directly.</li>
      <li><strong>Algebraic rationalization split:</strong> For every $n \ge 2$, multiply numerator and denominator by the conjugate $\sqrt{n} - (-1)^n$ (using $((-1)^n)^2 = 1$):
      $$u_n := \frac{(-1)^n}{\sqrt{n} + (-1)^n} = \frac{(-1)^n\big(\sqrt{n} - (-1)^n\big)}{(\sqrt{n})^2 - ((-1)^n)^2} = \frac{(-1)^n \sqrt{n}}{n - 1} - \frac{1}{n - 1}.$$</li>
      <li><strong>Proving $\sum_{n=2}^\infty \frac{(-1)^n \sqrt{n}}{n - 1}$ converges via Leibniz (Theorem 35):</strong> Set $b_n := \frac{\sqrt{n}}{n - 1} > 0$ for $n \ge 2$.
        <ul>
          <li><em>Null limit:</em> $b_n = \frac{1}{\sqrt{n} - \frac{1}{\sqrt{n}}} \to 0$ as $n \to \infty$.</li>
          <li><em>Strict decrease for all $n \ge 2$:</em> Since $b_n > 0$, $b_{n+1} < b_n \iff \frac{b_{n+1}^2}{b_n^2} < 1$. Compute the exact ratio of squares:
          $$\frac{b_{n+1}^2}{b_n^2} = \frac{n + 1}{n^2}\cdot\frac{(n - 1)^2}{n} = \frac{(n + 1)(n^2 - 2n + 1)}{n^3} = \frac{n^3 - n^2 - n + 1}{n^3} = 1 - \frac{n^2 + n - 1}{n^3} < 1,$$
          because $n^2 + n - 1 > 0$ for all $n \ge 2$. Hence $b_{n+1} < b_n$ for all $n \ge 2$.</li>
        </ul>
        By Theorem 35 (Leibniz), $\sum_{n=2}^\infty (-1)^n b_n$ <strong>converges</strong>.</li>
      <li><strong>Concluding divergence by linearity (Sec. 3.1.1):</strong> Suppose for contradiction that $\sum_{n=2}^\infty u_n$ converged. Since $\sum_{n=2}^\infty (-1)^n b_n$ also converges, linearity of convergent series (Sec. 3.1.1) would imply that their difference
      $$\sum_{n=2}^\infty \big((-1)^n b_n - u_n\big) = \sum_{n=2}^\infty \frac{1}{n - 1} = \sum_{m=1}^\infty \frac{1}{m}$$
      converges—contradicting the divergence of the harmonic series (Example 36)! Therefore $\sum_{n=2}^\infty \frac{(-1)^n}{\sqrt{n} + (-1)^n}$ <strong>diverges</strong> (in fact its partial sums tend to $-\infty$). $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever an alternating term hides a sign-dependent perturbation inside the denominator, check monotonicity first; if it fails, rationalize or expand algebraically to peel off the non-oscillating drift term and apply "convergent minus divergent = divergent."</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 分母中混入的 $(-1)^n$ 既破坏了通项绝对值的单调性，又在暗中制造了 $-\frac{1}{n}$ 量级的系统性负漂移；对分母共轭有理化即可将这一发散主部原形毕露地剥离出来。</p>
    <ol>
      <li><strong>为何不能直接套用莱布尼茨判别法（定理 35）：</strong> 对 $n \ge 2$ 有 $\sqrt{n} > 1$，故 $a_n := \frac{1}{\sqrt{n} + (-1)^n} > 0$ 且 $a_n \to 0$。但 $\{a_n\}$ <strong>不满足非增条件</strong>：对一切 $k \ge 1$，因 $\sqrt{2k+1} - \sqrt{2k} = \frac{1}{\sqrt{2k+1}+\sqrt{2k}} < 1 < 2$，必有 $\sqrt{2k+1} - 1 < \sqrt{2k} + 1$，从而
      $$a_{2k} = \frac{1}{\sqrt{2k} + 1} < \frac{1}{\sqrt{2k+1} - 1} = a_{2k+1}$$
      （例如 $a_2 = \frac{1}{\sqrt{2}+1} \approx 0.414 < 1.366 \approx \frac{1}{\sqrt{3}-1} = a_3$），故定理 35 不直接适用。</li>
      <li><strong>共轭有理化拆分通项：</strong> 对一切 $n \ge 2$，分子分母同乘 $\sqrt{n} - (-1)^n$（注意 $((-1)^n)^2 = 1$）：
      $$u_n := \frac{(-1)^n}{\sqrt{n} + (-1)^n} = \frac{(-1)^n\big(\sqrt{n} - (-1)^n\big)}{n - 1} = \frac{(-1)^n \sqrt{n}}{n - 1} - \frac{1}{n - 1}.$$</li>
      <li><strong>用莱布尼茨法证前半部分 $\sum_{n=2}^\infty \frac{(-1)^n \sqrt{n}}{n - 1}$ 收敛：</strong> 记 $b_n := \frac{\sqrt{n}}{n - 1} > 0$（$n \ge 2$）。
        <ul>
          <li><em>趋零性：</em> $b_n = \frac{1}{\sqrt{n} - 1/\sqrt{n}} \to 0$；</li>
          <li><em>严格递减性（$n \ge 2$）：</em> 因 $b_n > 0$，$b_{n+1} < b_n \iff \frac{b_{n+1}^2}{b_n^2} < 1$。直接作商计算：
          $$\frac{b_{n+1}^2}{b_n^2} = \frac{(n + 1)(n - 1)^2}{n^3} = \frac{n^3 - n^2 - n + 1}{n^3} = 1 - \frac{n^2 + n - 1}{n^3} < 1$$
          （因 $n \ge 2$ 时 $n^2 + n - 1 > 0$），故 $\{b_n\}_{n\ge 2}$ 严格递减。</li>
        </ul>
        由定理 35（莱布尼茨判别法），$\sum_{n=2}^\infty (-1)^n b_n$ <strong>收敛</strong>。</li>
      <li><strong>由线性性质反证原级数发散：</strong> 反设 $\sum_{n=2}^\infty u_n$ 收敛。因为 $\sum_{n=2}^\infty (-1)^n b_n$ 也收敛，由收敛级数线性性质（3.1.1 节）推得二者之差
      $$\sum_{n=2}^\infty \big((-1)^n b_n - u_n\big) = \sum_{n=2}^\infty \frac{1}{n - 1} = \sum_{m=1}^\infty \frac{1}{m}$$
      也收敛，与调和级数发散（例 36）矛盾！故原级数<strong>发散</strong>（部分和趋于 $-\infty$）。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 凡交错级数分母中出现与 $(-1)^n$ 耦合的扰动项，先检单调性是否破坏；一旦破坏，立即有理化或代数拆分出隐藏的同号漂移项，借“收敛减发散必发散”一举攻克。</p>`
  }
  ]
};

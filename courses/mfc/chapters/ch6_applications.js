/* Course: mfc | ch6_applications.js — Week 2 Lecture L11 (Sections 6.1–6.4) */
CourseHub.data("mfc").ch6 = {
  id: "ch6",
  number: "Chapter 6 · Week 2 (L11)",
  titleEn: "Analysing Functions Using Derivatives & Method Selection",
  titleZh: "第 6 章：利用导数分析函数性态与微积分方法总决策",
  subtitleEn: "Monotonicity via sign of f', local vs. global extrema, stationary vs. critical points, Fermat's Theorem, First & Second Derivative Tests (and inconclusive f'' = 0), convexity/concavity, closed-interval optimisation, and Week 2 method selection.",
  subtitleZh: "一阶导数符号与单调性判别、局部极值与全局最值、驻点与临界点辨析、费马引理证明与反例、一阶/二阶导数极值判别法（及 f''=0 失效机制）、凹凸性与拐点、闭区间最值三类候选点筛查及求导/极限方法选择总图谱。",
  examWeight: "压轴综合应用核心 · Official Week 2 Seminar 2 综合实战与误区总复盘",
  keyTakeaways: [
    {
      en: "Derivative-Sign Criterion (Thm. 6.1, on an INTERVAL $I$): $f' > 0$ on $I^\\circ \\implies$ strictly increasing on $I$; $f' < 0$ on $I^\\circ \\implies$ strictly decreasing on $I$ (and separately by Antiderivative Uniqueness in Ch 9 Sec. 9.2 / Ch 10 Sec. 10.1, $f' = 0$ on an open interval $\\implies$ constant). Never merge disconnected intervals ($1/x$ decreases on $(-\\infty,0)$ and $(0,\\infty)$ separately, NOT on $\\mathbb{R}\\setminus\\{0\\}$!).",
      zh: "单调性导数判别法（定理 6.1，仅在单个连通区间 $I$ 上成立！）：内部 $f' > 0 \\implies$ 在 $I$ 上严格递增；内部 $f' < 0 \\implies$ 在 $I$ 上严格递减（另由第 9 章 9.2 节/第 10 章 10.1 节原函数唯一性原理，开区间上 $f' = 0 \\implies$ 恒为常数）。切勿跨越间断点合并单调区间（如 $1/x$ 在 $(-\\infty,0)$ 与 $(0,\\infty)$ 各自递减，但绝不在并集上递减！）。"
    },
    {
      en: "Fermat's Theorem (Thm. 6.5): Interior + differentiable + local extremum $\\implies f'(a) = 0$ (stationary). Converse is FALSE ($x^3$ at $0$)! Critical points ALSO include interior points where $f'(a)$ DNE ($|x|$ at $0$), and global extrema on $[a,b]$ ALSO require checking endpoints $a, b$!",
      zh: "费马定理（定理 6.5）：开区间内点 + 可导 + 局部极值 $\\implies$ 驻点 $f'(a) = 0$。逆命题绝不成立（$x^3$ 在 $0$ 处无极值）！临界点还包含不可导内点（如 $|x|$ 在 $0$ 处），闭区间 $[a,b]$ 全局最值还必须把两端点 $a, b$ 列入候选表逐一比大小！"
    },
    {
      en: "Extrema Classification: First-Derivative Test (Thm. 6.7) checks sign change of $f'$ ($+\\to -$ local max, $-\\to +$ local min, no change $\\implies$ neither) and ALWAYS decides isolated critical points. Second-Derivative Test (Thm. 6.9: $f'(a)=0, f''(a)<0$ max, $f''(a)>0$ min) is INCONCLUSIVE when $f''(a) = 0$ ($x^4, -x^4, x^3$)!",
      zh: "两类极值判别法：一阶导符号变号法（定理 6.7：左正右负极大、左负右正极小、不变号非极值）对孤立临界点普遍适用；二阶导判别法（定理 6.9：$f'(a)=0$ 时 $f''(a)<0$ 极大、$f''(a)>0$ 极小）一旦遇到 $f''(a) = 0$ 则无法判定（熟记 $x^4, -x^4, x^3$ 典型三反例），必须回到一阶导符号表。"
    },
    {
      en: "Convexity & Inflection: $f'' > 0$ on $I^\\circ \\implies$ convex (curves upward $\\cup$); $f'' < 0 \\implies$ concave (curves downward $\\cap$). Warning: $f''(a) = 0$ alone does NOT guarantee an inflection point ($x^4$ has $f''(0) = 0$ yet $f''(x) = 12x^2 \\ge 0$ everywhere, so $x^4$ is convex on all of $\\mathbb{R}$!).",
      zh: "凹凸性与拐点：$f'' > 0$ 为凸函数（Convex，向上弯 $\\cup$），$f'' < 0$ 为凹函数（Concave，向下弯 $\\cap$）。警惕：$f''(a) = 0$ 并不保证是拐点——必须检查 $f''$ 在 $a$ 两侧是否真正变号（如 $x^4$ 在 $0$ 处 $f''(0)=0$，但 $12x^2 \\ge 0$ 不变号，全实轴均为凸函数！）。"
    }
  ],
  sections: [
    {
      id: "6.1",
      titleEn: "6.1–6.2 Monotonicity, Stationary vs. Critical Points, Fermat's Theorem & Derivative Tests (L11)",
      titleZh: "6.1–6.2 导数符号与单调性、驻点 vs 临界点、费马引理及一阶/二阶极值判别法 (L11)",
      intuition: {
        en: String.raw`<p><strong>Why Fermat's Theorem Needs BOTH "Interior" and "Differentiable":</strong> At a smooth peak inside an open interval, climbing up from the left gives secant slopes $\ge 0$, while descending to the right gives secant slopes $\le 0$; if both approach a single tangent slope $f'(a)$, squeeze forces $f'(a) = 0$! Break "interior" (an endpoint on $[0, 1]$ like $f(x) = x$ at $x = 1$), and you only have one side; break "differentiable" ($f(x) = |x|$ at $x = 0$), and left slope $-1$ never meets right slope $+1$!</p>`,
        zh: String.raw`<p><strong>为什么费马定理缺一不可地要求“内点 + 可导”？</strong> 在开区间内部的光滑山峰 $a$ 处，从左侧上坡割线斜率 $\ge 0$，往右侧下坡割线斜率 $\le 0$；既然左右割线收敛于同一个导数 $f'(a)$，夹在 $\ge 0$ 与 $\le 0$ 之间只能迫使 $f'(a) = 0$！若在闭区间端点（如 $[0,1]$ 上的 $f(x)=x$ 在 $x=1$ 取最大值），只有单侧邻域；若在不可导尖点（如 $|x|$ 在 $0$ 取最小值），左斜率 $-1$ 与右斜率 $+1$ 根本不相等！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Rolle's Theorem, Mean Value Theorem, Theorem 6.1 & Definitions 6.2–6.4 (Monotonicity, Extrema & Critical Points)",
          labelZh: "罗尔定理、拉格朗日中值定理、定理 6.1 与定义 6.2–6.4（导数符号单调性定理、局部/全局极值与驻点/临界点）",
          contentEn: String.raw`<p><strong>Theorem 6.1 (Derivative-Sign Criterion for Monotonicity, p. 72 — 2026–27 Core Syllabus):</strong> Let $I \subseteq \mathbb{R}$ be an <strong>interval</strong>, and suppose $f$ is continuous on $I$ and differentiable at every interior point of $I$ ($I^\circ$):</p>
          <ul>
            <li>If $f'(x) > 0$ at every interior point $x \in I^\circ$, then $f$ is <strong>strictly increasing</strong> on $I$.</li>
            <li>If $f'(x) < 0$ at every interior point $x \in I^\circ$, then $f$ is <strong>strictly decreasing</strong> on $I$.</li>
          </ul>
          <p><em>(Antiderivative Uniqueness / Zero-Derivative Principle — Ch 9 Sec. 9.2, p. 100 &amp; Ch 10 Sec. 10.1, p. 108: stated separately without proof in the 2026–27 notes, if $H'(x) = 0$ on an open interval $I$, then $H$ is <strong>constant</strong> on $I$, so any two antiderivatives on $I$ differ by a constant.)</em></p>
          <p><strong>[Legacy 2018–26 J1RAC/J1RA Past-Exam Enrichment — Omitted from the 2026–27 J1MFC Syllabus (Notes pp. 72, 83, 100)] Rolle's Theorem &amp; Mean Value Theorem (MVT):</strong> Let $a < b$ and suppose $f : [a, b] \to \mathbb{R}$ is <strong>continuous on the closed interval $[a, b]$</strong> and <strong>differentiable on the open interval $(a, b)$</strong>:</p>
          <ul>
            <li><strong>Rolle's Theorem:</strong> If $f(a) = f(b)$, then there exists $\xi \in (a, b)$ such that $f'(\xi) = 0$.</li>
            <li><strong>Mean Value Theorem (MVT):</strong> There exists $\xi \in (a, b)$ such that $f'(\xi) = \dfrac{f(b) - f(a)}{b - a}$, i.e. $f(b) - f(a) = f'(\xi)(b - a)$. <em>(Scope Note: 2026–27 J1MFC Notes pp. 72, 83 &amp; 100 explicitly state that Rolle's Theorem and MVT are outside the 2026–27 course; we retain them here as clearly badged enrichment for reading 2018–26 J1RAC/J1RA past papers.)</em></li>
          </ul>
          <p><strong>Definitions 6.2–6.4 (Extrema, Stationary &amp; Critical Points, pp. 72–73):</strong></p>
          <ul>
            <li><strong>Global vs. Local Extrema (Def. 6.2):</strong> $a \in D$ is a <em>global maximum</em> (resp. <em>minimum</em>) if $f(x) \le f(a)$ (resp. $f(x) \ge f(a)$) for all $x \in D$; it is a <em>local maximum</em> (resp. <em>minimum</em>) if there exists $\delta > 0$ such that the inequality holds for all $x \in D \cap (a - \delta, a + \delta)$.</li>
            <li><strong>Stationary Point (Def. 6.3):</strong> A point $a \in D$ where $f$ is differentiable and <strong>$f'(a) = 0$</strong> (horizontal tangent).</li>
            <li><strong>Critical Point (Def. 6.4):</strong> A point $a \in D$ where <strong>either $f'(a) = 0$ OR $f'(a)$ does not exist</strong>. Every stationary point is critical, <em>not</em> vice versa (e.g. $0$ is a critical point of $|x|$, not a stationary point!).</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 6.1（一阶导数符号判别单调性，p. 72 —— 2026–27 现行考纲核心）：</strong> 设 $I \subseteq \mathbb{R}$ 为一个<strong>区间</strong>，$f$ 在 $I$ 上连续且在内部 $I^\circ$ 的每一点处可导：</p>
          <ul>
            <li>若在 $I^\circ$ 上每一点均有 $f'(x) > 0$，则 $f$ 在整个区间 $I$ 上<strong>严格递增</strong>；</li>
            <li>若在 $I^\circ$ 上每一点均有 $f'(x) < 0$，则 $f$ 在整个区间 $I$ 上<strong>严格递减</strong>。</li>
          </ul>
          <p><em>（零导数常值 / 原函数唯一性原理 —— 讲义第 9 章 9.2 节 p. 100 与第 10 章 10.1 节 p. 108 单独不证自明给出：若在开区间 $I$ 上恒有 $H'(x) = 0$，则 $H$ 在 $I$ 上<strong>恒为常数</strong>，即同一开区间上的任意两个原函数至多相差一个常数。）</em></p>
          <p><strong>［2018–26 旧考纲 J1RAC/J1RA 历年真题拓展 —— 现行 2026–27 J1MFC 考纲已明确删去（见讲义 pp. 72, 83, 100）］罗尔定理与拉格朗日中值定理（Rolle's Theorem &amp; MVT）：</strong> 设 $a < b$，函数 $f : [a, b] \to \mathbb{R}$ 在<strong>闭区间 $[a, b]$ 上连续</strong>、在<strong>开区间 $(a, b)$ 上可导</strong>：</p>
          <ul>
            <li><strong>罗尔定理（Rolle's Theorem）：</strong> 若端点值相等 $f(a) = f(b)$，则至少存在一点 $\xi \in (a, b)$ 使得 $f'(\xi) = 0$。</li>
            <li><strong>拉格朗日中值定理（Mean Value Theorem, MVT）：</strong> 至少存在一点 $\xi \in (a, b)$ 使得 $f'(\xi) = \dfrac{f(b) - f(a)}{b - a}$，即 $f(b) - f(a) = f'(\xi)(b - a)$。<em>（考纲边界说明：2026–27 完整版讲义 pp. 72, 83, 100 三次明确声明罗尔定理与 MVT 不属于现行课程范围，定理 6.1 直接不证自明使用；此处加注旧考纲标签保留，专供研读 2018–26 历年真题使用。）</em></li>
          </ul>
          <p><strong>定义 6.2–6.4（全局最值 vs 局部极值、驻点 vs 临界点，pp. 72–73）：</strong></p>
          <ul>
            <li><strong>全局最值与局部极值（定义 6.2）：</strong> 若对一切 $x \in D$ 有 $f(x) \le f(a)$（或 $\ge f(a)$），称 $a$ 为全局最大（小）值点；若存在 $\delta > 0$ 使对一切 $x \in D \cap (a-\delta, a+\delta)$ 成立，则称为<strong>局部极大（小）值点</strong>。</li>
            <li><strong>驻点 Stationary Point（定义 6.3）：</strong> 可导且满足 <strong>$f'(a) = 0$</strong> 的点 $a$（具有水平切线）。</li>
            <li><strong>临界点 Critical Point（定义 6.4）：</strong> 满足 <strong>$f'(a) = 0$ 或 $f'(a)$ 不存在</strong>的定义域点 $a$。切记：驻点 $\subsetneq$ 临界点（例如 $f(x) = |x|$ 在 $x = 0$ 处不可导，故 $0$ 是临界点且是极小值点，但<strong>不是</strong>驻点）。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>[Legacy 2018–26 J1RAC/J1RA Enrichment — Omitted from 2026–27 J1MFC Syllabus] Classical Proof Chain: Rolle's Theorem $\implies$ Mean Value Theorem $\implies$ Theorem 6.1 &amp; Zero-Derivative Uniqueness:</strong></p>
          <ol>
            <li><strong>Proof of Rolle's Theorem:</strong> Since $f$ is continuous on the closed bounded interval $[a, b]$, the Extreme Value Theorem (Theorem 3.26) guarantees points $c, d \in [a, b]$ where $f$ attains its global minimum $m = f(c)$ and global maximum $M = f(d)$ on $[a, b]$. If $m = M$, then $f$ is constant on $[a, b]$, so $f'(\xi) = 0$ for every $\xi \in (a, b)$. Otherwise $m < M$, and since $f(a) = f(b)$, at least one of $m$ or $M$ differs from $f(a) = f(b)$, so the corresponding extremiser $\xi$ cannot be $a$ or $b$ and must lie in the open interval $(a, b)$. By Fermat's Theorem (Theorem 6.5), $f'(\xi) = 0$.</li>
            <li><strong>Deriving the Mean Value Theorem from Rolle's Theorem:</strong> Define the chord-difference auxiliary function $h : [a, b] \to \mathbb{R}$ by
            $$h(x) := f(x) - f(a) - \frac{f(b) - f(a)}{b - a}(x - a).$$
            Then $h$ is continuous on $[a, b]$, differentiable on $(a, b)$ with $h'(x) = f'(x) - \frac{f(b)-f(a)}{b-a}$, and satisfies $h(a) = 0 = h(b)$. By Rolle's Theorem, there exists $\xi \in (a, b)$ with $h'(\xi) = 0$, i.e. $f'(\xi) = \frac{f(b) - f(a)}{b - a}$.</li>
            <li><strong>Deriving Theorem 6.1 (and Zero-Derivative Uniqueness) from MVT:</strong> Take any $x_1, x_2 \in I$ with $x_1 < x_2$. Because $I$ is an interval, $[x_1, x_2] \subseteq I$ and $(x_1, x_2) \subseteq I^\circ$. Applying MVT to $f$ on $[x_1, x_2]$ gives $c \in (x_1, x_2)$ such that $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$. Since $x_2 - x_1 > 0$: $f' > 0$ on $I^\circ \implies f(x_2) > f(x_1)$ (strictly increasing, Thm. 6.1(1)); $f' < 0$ on $I^\circ \implies f(x_2) < f(x_1)$ (strictly decreasing, Thm. 6.1(2)); and $f' = 0$ on $I^\circ \implies f(x_2) = f(x_1)$ (constant on $I$, justifying Ch 9–10 antiderivative uniqueness). $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>［2018–26 旧考纲 J1RAC/J1RA 拓展 —— 现行 2026–27 考纲免证］经典三步证明链：罗尔定理 $\implies$ 拉格朗日中值定理 $\implies$ 定理 6.1 与零导数常值原理：</strong></p>
          <ol>
            <li><strong>证明罗尔定理：</strong> 因 $f$ 在有界闭区间 $[a, b]$ 上连续，由闭区间最值定理（定理 3.26）知 $f$ 在 $[a, b]$ 上必取到最小值 $m = f(c)$ 与最大值 $M = f(d)$。若 $m = M$，则 $f$ 在 $[a, b]$ 上为常值函数，对任意 $\xi \in (a, b)$ 均有 $f'(\xi) = 0$；若 $m < M$，因 $f(a) = f(b)$，$m$ 与 $M$ 中至少有一个不等于端点值 $f(a)$，从而对应的最值点 $\xi$ 必落在开区间 $(a, b)$ 内部。由费马定理（定理 6.5）立得 $f'(\xi) = 0$。</li>
            <li><strong>由罗尔定理推证拉格朗日中值定理（MVT）：</strong> 构造原函数减去两端点割线方程的辅助函数：
            $$h(x) := f(x) - f(a) - \frac{f(b) - f(a)}{b - a}(x - a).$$
            易验证 $h$ 在 $[a, b]$ 上连续、在 $(a, b)$ 上可导，且 $h'(x) = f'(x) - \frac{f(b)-f(a)}{b-a}$，两端点满足 $h(a) = 0 = h(b)$。对 $h$ 应用罗尔定理，存在 $\xi \in (a, b)$ 使 $h'(\xi) = 0$，即 $f'(\xi) = \frac{f(b) - f(a)}{b - a}$。</li>
            <li><strong>由 MVT 推证定理 6.1（及第 9–10 章原函数唯一性原理）：</strong> 在区间 $I$ 上任取 $x_1 < x_2$。由于 $I$ 是单个连通区间，必有 $[x_1, x_2] \subseteq I$ 且 $(x_1, x_2) \subseteq I^\circ$。在 $[x_1, x_2]$ 上应用 MVT 得存在 $c \in (x_1, x_2)$ 使 $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$。因 $x_2 - x_1 > 0$，故 $f'(c) > 0 \implies f(x_1) < f(x_2)$（定理 6.1(1) 严格递增），$f'(c) < 0 \implies f(x_1) > f(x_2)$（定理 6.1(2) 严格递减），而 $f'(c) = 0 \implies f(x_1) = f(x_2)$（常值，对应第 9–10 章原函数唯一性）。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Theorems 6.5, 6.7, 6.9 & Examples 6.6, 6.8, 6.10 (Fermat, 1st & 2nd Derivative Tests)",
          labelZh: "定理 6.5、6.7、6.9 与例 6.6、6.8、6.10（费马定理、一阶变号判别法与二阶导判别法）",
          contentEn: String.raw`<p><strong>Theorem 6.5 (Fermat's Stationary-Point Theorem):</strong> If $f$ has a local maximum or local minimum at an <em>interior</em> point $a$ of its domain and is <em>differentiable</em> at $a$, then $f'(a) = 0$. <em>(Converse fails — Example 6.6: $f(x) = x^3$ satisfies $f'(0) = 0$ yet has NO extremum at $0$!)</em></p>
          <ul>
            <li><strong>Theorem 6.7 (First-Derivative Classification):</strong> Let $a$ be an interior point of $\operatorname{dom}(f)$ such that $f$ is continuous at $a$ and differentiable on $(a - \delta, a) \cup (a, a + \delta)$:
              <ul>
                <li>$f' > 0$ on $(a - \delta, a)$ and $f' < 0$ on $(a, a + \delta)$ ($+ \to -$) $\implies$ <strong>local maximum</strong> at $a$.</li>
                <li>$f' < 0$ on $(a - \delta, a)$ and $f' > 0$ on $(a, a + \delta)$ ($- \to +$) $\implies$ <strong>local minimum</strong> at $a$.</li>
                <li>Same strict sign on both sides ($+ \to +$ or $- \to -$) $\implies$ <strong>no local extremum</strong> at $a$. <em>(Ex. 6.8: $f(x) = x^3 - 3x$, $f'(x) = 3(x+1)(x-1)$ gives local max $f(-1) = 2$ and local min $f(1) = -2$.)</em></li>
              </ul>
            </li>
            <li><strong>Theorem 6.9 (Second-Derivative Classification) &amp; Example 6.10:</strong> Suppose $f'(a) = 0$ at an interior point $a$ where $f''$ exists (and is continuous near $a$):
              <ul>
                <li>$f''(a) < 0 \implies$ local maximum at $a$; &emsp; $f''(a) > 0 \implies$ local minimum at $a$.</li>
                <li><strong>$f''(a) = 0 \implies$ INCONCLUSIVE!</strong> Keep ready the three canonical examples at $a = 0$: $x^4$ (local min), $-x^4$ (local max), and $x^3$ (neither) all have $f'(0) = f''(0) = 0$! Fall back to the sign table of $f'(x)$. <em>(Ex. 6.10: for $x^4 - 4x^2$, $f'(x) = 4x(x^2-2)$ gives stationary points $0, \pm\sqrt{2}$, and $f''(x) = 12x^2 - 8$ gives $f''(0) = -8 < 0$ [local max $0$] and $f''(\pm\sqrt{2}) = 16 > 0$ [local/global min $-4$].)</em></li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 6.5（费马定理 Fermat's Stationary-Point Theorem）：</strong> 若函数 $f$ 在定义域<strong>内点</strong> $a$ 处取得局部极大值或局部极小值，且在 $a$ 处<strong>可导</strong>，则必有 $f'(a) = 0$。（<strong>例 6.6 逆命题反例：</strong> $f(x) = x^3$ 满足 $f'(0) = 0$，但两侧 $f'(x) = 3x^2 > 0$ 不变号，$0$ 并非极值点。）</p>
          <ul>
            <li><strong>定理 6.7（一阶导数变号判别法）：</strong> 设内点 $a$ 处 $f$ 连续，且在去心邻域 $(a-\delta, a)\cup(a, a+\delta)$ 内可导（不要求在 $a$ 本身可导，可直接判别 $|x|$）：
              <ul>
                <li>左正右负（$+ \to -$）$\implies$ <strong>局部极大值</strong>； &emsp; 左负右正（$- \to +$）$\implies$ <strong>局部极小值</strong>；</li>
                <li>两侧严格同号（$+ \to +$ 或 $- \to -$）$\implies$ <strong>无局部极值</strong>。（例 6.8：$x^3 - 3x$ 的导数 $3(x+1)(x-1)$ 在 $-1$ 左正右负取极大值 $2$，在 $1$ 左负右正取极小值 $-2$。）</li>
              </ul>
            </li>
            <li><strong>定理 6.9（二阶导数判别法）与例 6.10：</strong> 设内点驻点 $f'(a) = 0$ 且 $f''$ 在包含 $a$ 的区间上存在并连续：
              <ul>
                <li>$f''(a) < 0 \implies$ 局部极大值； &emsp; $f''(a) > 0 \implies$ 局部极小值；</li>
                <li><strong>当 $f''(a) = 0$ 时无法给出结论（Inconclusive）：</strong> 牢记 $a = 0$ 处的标准三反例：$x^4$（极小值）、$-x^4$（极大值）、$x^3$（无极值）均满足 $f'(0) = f''(0) = 0$；遇此情形必须改列一阶导符号表。（例 6.10：$x^4 - 4x^2$ 驻点 $0, \pm\sqrt{2}$，由 $f''(x) = 12x^2 - 8$ 得 $f''(0) = -8 < 0$ 局部极大值 $0$，$f''(\pm\sqrt{2}) = 16 > 0$ 极小值 $-4$。）</li>
              </ul>
            </li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proofs of Theorems 6.5 (Fermat), 6.7 (First-Derivative Test) &amp; 6.9 (Second-Derivative Test):</strong></p>
          <ol>
            <li><strong>Proof of Theorem 6.5 (Fermat's Theorem):</strong> Suppose $f$ has a local maximum at the interior point $a$ (the local minimum case is analogous with reversed inequalities). Choose $\delta > 0$ such that $(a - \delta, a + \delta) \subseteq D$ and $f(a + h) - f(a) \le 0$ for all $|h| < \delta$. For $0 < h < \delta$, dividing by $h > 0$ gives $\frac{f(a+h)-f(a)}{h} \le 0 \implies f'(a) = \lim_{h\to 0^+}\frac{f(a+h)-f(a)}{h} \le 0$. For $-\delta < h < 0$, dividing by $h < 0$ reverses the inequality: $\frac{f(a+h)-f(a)}{h} \ge 0 \implies f'(a) = \lim_{h\to 0^-}\frac{f(a+h)-f(a)}{h} \ge 0$. Hence $0 \le f'(a) \le 0$, so $f'(a) = 0$.</li>
            <li><strong>Proof of Theorem 6.7 (First-Derivative Classification):</strong> Suppose $f' > 0$ on $(a - \delta, a)$ and $f' < 0$ on $(a, a + \delta)$. Since $f$ is continuous at $a$, applying Theorem 6.1 on $(a - \delta, a]$ shows $f(x) < f(a)$ for all $x \in (a - \delta, a)$, and applying Theorem 6.1 on $[a, a + \delta)$ shows $f(x) < f(a)$ for all $x \in (a, a + \delta)$. Thus $f(x) \le f(a)$ for all $|x - a| < \delta$, giving a local maximum at $a$. Reversing signs gives a local minimum; if $f' > 0$ on both sides, then $f(x) < f(a) < f(y)$ for $x < a < y$, so $a$ is not a local extremum.</li>
            <li><strong>Proof of Theorem 6.9 (Second-Derivative Classification):</strong> Suppose $f'(a) = 0$ and $f''(a) > 0$. By Definition 4.2 applied to $f'$,
            $$f''(a) = \lim_{x\to a}\frac{f'(x) - f'(a)}{x - a} = \lim_{x\to a}\frac{f'(x)}{x - a} > 0.$$
            Hence there exists $\delta > 0$ such that $\frac{f'(x)}{x - a} > 0$ whenever $0 < |x - a| < \delta$: for $x \in (a - \delta, a)$ we have $x - a < 0 \implies f'(x) < 0$, and for $x \in (a, a + \delta)$ we have $x - a > 0 \implies f'(x) > 0$. By Theorem 6.7, $f$ has a local minimum at $a$ (and similarly a local maximum when $f''(a) < 0$). $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 6.5（费马定理）、定理 6.7（一阶导判别法）与定理 6.9（二阶导判别法）分步证明：</strong></p>
          <ol>
            <li><strong>定理 6.5（费马定理）证明：</strong> 不妨设 $f$ 在内点 $a$ 处取得局部极大值（极小值情形不等号反向完全同理）。取 $\delta > 0$ 使 $(a-\delta, a+\delta) \subseteq D$ 且对一切 $|h| < \delta$ 有 $f(a+h) - f(a) \le 0$。当 $0 < h < \delta$ 时，除以正数 $h > 0$ 保号得 $\frac{f(a+h)-f(a)}{h} \le 0$，令 $h \to 0^+$ 得 $f'(a) \le 0$；当 $-\delta < h < 0$ 时，除以负数 $h < 0$ 不等号反向得 $\frac{f(a+h)-f(a)}{h} \ge 0$，令 $h \to 0^-$ 得 $f'(a) \ge 0$。故 $0 \le f'(a) \le 0$，即 $f'(a) = 0$。</li>
            <li><strong>定理 6.7（一阶导数变号判别法）证明：</strong> 设在 $(a-\delta, a)$ 上 $f' > 0$、在 $(a, a+\delta)$ 上 $f' < 0$。结合 $f$ 在 $a$ 处连续，分别在半开区间 $(a-\delta, a]$ 与 $[a, a+\delta)$ 上应用定理 6.1，知对 $x \in (a-\delta, a)$ 有 $f(x) < f(a)$，对 $x \in (a, a+\delta)$ 亦有 $f(x) < f(a)$，故对一切 $|x - a| < \delta$ 恒有 $f(x) \le f(a)$，$a$ 为局部极大值点（左负右正同理为极小值点；若两侧同正，则左小右大，在任意邻域内均无极值）。</li>
            <li><strong>定理 6.9（二阶导数判别法）证明：</strong> 设 $f'(a) = 0$ 且 $f''(a) > 0$。由二阶导数定义：
            $$f''(a) = \lim_{x\to a}\frac{f'(x) - f'(a)}{x - a} = \lim_{x\to a}\frac{f'(x)}{x - a} > 0.$$
            由函数极限局部保号性，存在 $\delta > 0$ 使当 $0 < |x - a| < \delta$ 时恒有 $\frac{f'(x)}{x - a} > 0$：从而当 $x \in (a-\delta, a)$ 时 $x - a < 0 \implies f'(x) < 0$，当 $x \in (a, a+\delta)$ 时 $x - a > 0 \implies f'(x) > 0$。化归定理 6.7 知 $f$ 在 $a$ 处取得局部极小值（$f''(a) < 0$ 时同理取得局部极大值）。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "6.3",
      titleEn: "6.3–6.4 Convexity/Concavity, Closed-Interval Global Extrema & Method Selection (L11)",
      titleZh: "6.3–6.4 凹凸性与函数全貌作图、闭区间全局最值与微积分方法总决策 (L11)",
      intuition: {
        en: String.raw`<p><strong>Convexity Means the Tangent Slope $f'(x)$ Is Increasing:</strong> When $f''(x) > 0$, $(f')' > 0$, so the tangent slope steadily turns anticlockwise—making the graph curve upward like a cup ($\cup$, <strong>convex</strong>). When $f''(x) < 0$, the graph curves downward like a cap ($\cap$, <strong>concave</strong>).</p>
        <p><strong>Method Selection Mindset (Section 6.4):</strong> Before computing any derivative or limit, pause 5 seconds to classify the structure—choosing the right weapon turns a 10-line mess into a 2-line calculation!</p>`,
        zh: String.raw`<p><strong>凹凸性的本质是切线斜率 $f'(x)$ 的单调旋转：</strong> 在英文数学惯例中，<strong>Convex（下凸/向上弯 $\cup$）</strong>对应 $f'' > 0$（切线斜率 $f'$ 严格递增）；<strong>Concave（上凸/向下弯 $\cap$）</strong>对应 $f'' < 0$（切线斜率 $f'$ 严格递减）。双语审题务必认准英文单词 <em>convex / concave</em> 的导数定义，切勿与国内部分中学教材的中文凹凸叫法搞混！</p>
        <p><strong>6.4 节“五秒结构诊断”思维：</strong> 下笔前先花 5 秒识别函数或极限的骨架结构，选对方法能把十行繁算简化为两步清晰推导。</p>`
      },
      concepts: [
        {
          type: "method",
          labelEn: "Section 6.3 & Examples 6.11–6.13 (Convexity, Curve Analysis & Closed-Interval Candidates)",
          labelZh: "6.3 节与例 6.11–6.13（凹凸性判别、完整作图清单与闭区间全局最值三类候选点）",
          contentEn: String.raw`<ul>
            <li><strong>Convexity &amp; Inflection Points (Sec. 6.3, p. 75):</strong> On an open interval $I$ (or on an interval $I$ where $f$ is continuous), $f''(x) > 0$ on $I^\circ \implies f$ is <strong>convex</strong> on $I$; $f''(x) < 0$ on $I^\circ \implies f$ is <strong>concave</strong> on $I$. <em>(In legacy past-exam curve sketching such as 2018–19 Q8, an inflection / inflexion point occurs where $f$ is continuous and switches between convex and concave, i.e. $f''$ changes sign!)</em>
              <ul>
                <li><strong>Example 6.11 (Sec. 6.2, p. 75 — Why $f''(a) = 0$ Is Inconclusive, Plus the $x^4$ Non-Inflection Trap):</strong> Example 6.11 contrasts $f(x) = x^4$ (local and global minimum at $0$) against $g(x) = x^3$ (no extremum at $0$), both with $f'(0) = f''(0) = 0$, proving Theorem 6.9 is inconclusive when $f''(a) = 0$. Moreover, for $f(x) = x^4$, $f''(x) = 12x^2 > 0$ on both $(-\infty, 0)$ and $(0, \infty)$ ($f'(x) = 4x^3$ is strictly increasing on $\mathbb{R}$), so $x^4$ is <strong>convex on $\mathbb{R}$</strong> with <strong>no</strong> point of inflexion!</li>
                <li><strong>Example 6.12 ($f(x) = x^3 - 3x$ Full Profile, pp. 75–76):</strong> Odd function, roots $0, \pm\sqrt{3}$; $f'(x) = 3(x^2-1)$ gives local max $(-1, 2)$ and local min $(1, -2)$; $f''(x) = 6x$ is $< 0$ on $(-\infty, 0)$ (concave) and $> 0$ on $(0, \infty)$ (convex), changing sign across $(0, 0)$; $f(x) \to \pm\infty$ as $x \to \pm\infty$.</li>
              </ul>
            </li>
            <li><strong>Closed-Interval Global Extrema Recipe (Example 6.13, p. 76):</strong> For continuous $f : [a, b] \to \mathbb{R}$ (guaranteed by EVT, Theorem 3.26):
              <ol>
                <li>Find all interior stationary points $c \in (a, b)$ with $f'(c) = 0$.</li>
                <li>Find all interior non-differentiable critical points $c \in (a, b)$ where $f'(c)$ DNE.</li>
                <li>Evaluate $f$ at every candidate above <strong>AND at both endpoints $a$ and $b$</strong>; largest value $=$ global max, smallest value $=$ global min!</li>
              </ol>
              <em>Example 6.13 ($f(x) = x^3 - 3x$ on $[-2, 3]$):</em> Candidates $\{-2, -1, 1, 3\}$ give $f(-2) = -2,\ f(-1) = 2,\ f(1) = -2,\ f(3) = 18 \implies$ global max $18$ (at $x = 3$) and global min $-2$ (attained at <em>both</em> $x = -2$ and $x = 1$!).</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>凹凸性与拐点判别（6.3 节，p. 75）：</strong> 在开区间 $I$ 上（或在 $f$ 连续的区间 $I$ 上），若在内部 $I^\circ$ 恒有 $f''(x) > 0 \implies f$ 在 $I$ 上为<strong>凸函数（Convex，向上弯 $\cup$）</strong>；若恒有 $f''(x) < 0 \implies$ 为<strong>凹函数（Concave，向下弯 $\cap$）</strong>。<em>（在 2018–19 Q8 等历年真题语境中，连续函数凹凸性发生切换——即 $f''$ 真正变号——的点称为拐点 Point of inflexion。）</em>
              <ul>
                <li><strong>例 6.11（6.2 节 p. 75 —— 为何 $f''(a) = 0$ 判极值无结论，兼论 $x^4$ 非拐点陷阱）：</strong> 讲义例 6.11 对比 $f(x) = x^4$（在 $0$ 处取局部暨全局最小值）与 $g(x) = x^3$（在 $0$ 处无极值），二者均满足一阶、二阶导在 $0$ 处为零，直观说明定理 6.9 在 $f''(a) = 0$ 时无法给出结论；同时在历年真题拐点判别中，$x^4$ 的二阶导 $f''(x) = 12x^2 \ge 0$ 在 $0$ 两侧同正不变号（$f'(x) = 4x^3$ 全实轴严格递增），故 $x^4$ 在整个 $\mathbb{R}$ 上为凸函数，$(0,0)$ <strong>不是拐点</strong>！</li>
                <li><strong>例 6.12（$x^3 - 3x$ 全要素分析，pp. 75–76）：</strong> 奇函数，零点 $0, \pm\sqrt{3}$；极大值 $(-1,2)$、极小值 $(1,-2)$；在 $(-\infty,0)$ 上 $f''(x) = 6x < 0$（凹），在 $(0,\infty)$ 上 $f''(x) > 0$（凸），跨过 $(0,0)$ 变号切换凹凸性；两端趋于 $\pm\infty$。</li>
              </ul>
            </li>
            <li><strong>闭区间 $[a, b]$ 连续函数全局最值标准三步筛查表（例 6.13）：</strong> 由最值定理 3.26 知最大最小值必存在，候选点仅限三类：
              <ol>
                <li>开区间 $(a, b)$ 内的全部<strong>驻点</strong>（$f'(c) = 0$）；</li>
                <li>开区间 $(a, b)$ 内的全部<strong>不可导临界点</strong>（$f'(c)$ 不存在）；</li>
                <li>闭区间的<strong>两个端点 $a$ 与 $b$</strong>！把上述候选点的函数值列一张表比大小，最大即全局最大值，最小即全局最小值（无需再判二阶导！）。</li>
              </ol>
              <em>例 6.13 实战（$[-2, 3]$ 上的 $x^3 - 3x$）：</em> 候选点 $\{-2, -1, 1, 3\}$ 代值依次为 $-2,\ 2,\ -2,\ 18$ $\implies$ 全局最大值为 $18$（于右端点 $x = 3$ 取得），全局最小值为 $-2$（于左端点 $x = -2$ 与内驻点 $x = 1$ <strong>同时取得</strong>！）。</li>
          </ul>`
        },
        {
          type: "method",
          labelEn: "Section 6.4 & Examples 6.15–6.19 (Strategic Method Selection Playbook)",
          labelZh: "6.4 节与例 6.15–6.19（Week 2 求导与极限方法选择总决策树）",
          contentEn: String.raw`<ul>
            <li><strong>First Principles vs. Rules (Ex. 6.16):</strong> Use Definition 4.2 <em>only</em> when explicitly instructed ("from first principles") or at piecewise/singular points ($|x|$, $x^2\sin(1/x)$ at $0$); everywhere else use differentiation rules!</li>
            <li><strong>Explicit vs. Logarithmic vs. Implicit vs. Parametric (Ex. 6.15 &amp; 6.19):</strong>
              <ul>
                <li>Explicit quotient like $f(x) = \frac{xe^{x^2}}{1 + x^2}$ (Ex. 6.15, domain $\mathbb{R}$): Quotient Rule with Product + Chain inside numerator gives $\frac{e^{x^2}\big((1 + 2x^2)(1 + x^2) - 2x^2\big)}{(1 + x^2)^2} = \frac{e^{x^2}(2x^4 + x^2 + 1)}{(1 + x^2)^2}$.</li>
                <li>Variable base &amp; exponent $u(x)^{v(x)}$ or heavy products/roots: <strong>Logarithmic differentiation</strong>.</li>
                <li>Unsolved relation $F(x, y) = c$: <strong>Implicit differentiation</strong>; $(x(t), y(t))$: <strong>Parametric formula</strong> $\frac{dy/dt}{dx/dt}$ ($x'(t) \neq 0$, e.g. Ex. 6.19 $x = t^2, y = e^t \implies \frac{dy}{dx} = \frac{e^t}{2t}$ for $t \neq 0$, vertical tangent $x = 0$ at $t = 0$).</li>
              </ul>
            </li>
            <li><strong>Limits &amp; Stationary-Point Decisions (Ex. 6.17–6.18):</strong> Check direct substitution first! For $0/0$ like $\lim_{x\to 0}\frac{\sin(3x)}{x} = 3\lim_{x\to 0}\frac{\sin(3x)}{3x} = 3$ (Ex. 6.18), scaling Proposition 4.10 is cleaner and avoids circularity traps; reserve L'Hôpital for genuine transcendental $0/0$ or $\infty/\infty$ after checking all 4 hypotheses! When $f'(a) = 0$ (Ex. 6.17), never stop—classify via sign table of $f'$ (or $f''(a) \neq 0$).</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>何时用导数定义 vs 求导法则（例 6.16）：</strong> 仅当题干明确要求 <em>“from first principles”</em> 或在分段拼接点/奇点（如 $0$ 处的 $|x|, x^2\sin(1/x)$）时才动用差商极限定义；其余光滑初等函数一律用法则。</li>
            <li><strong>显式法则 vs 对数 vs 隐函数 vs 参数方程（例 6.15 &amp; 6.19）：</strong>
              <ul>
                <li>常规复合商式如例 6.15 的 $\frac{xe^{x^2}}{1+x^2}$（定义域 $\mathbb{R}$）：最外层商法则内嵌乘积 + 链式法则，化简得 $\frac{e^{x^2}(2x^4 + x^2 + 1)}{(1 + x^2)^2}$；</li>
                <li>变底变指数 $u(x)^{v(x)}$ 或三项以上根式乘除：优先选<strong>对数求导法</strong>；</li>
                <li>二元方程 $F(x, y) = c$ 选<strong>隐函数求导</strong>；质点轨迹 $(x(t), y(t))$ 选<strong>参数求导</strong>（例 6.19：$x = t^2, y = e^t \implies t \neq 0$ 时 $\frac{dy}{dx} = \frac{e^t}{2t}$，$t = 0$ 处 $x'(0)=0, y'(0)=1 \neq 0$ 对应铅直切线 $x = 0$）。</li>
              </ul>
            </li>
            <li><strong>极限与驻点后续动作（例 6.17–6.18）：</strong> 求极限永远先试直接代值；对例 6.18 的 $\lim_{x\to 0}\frac{\sin(3x)}{x}$，引用命题 4.10 凑配 $3\cdot\frac{\sin(3x)}{3x} \to 3$ 比洛必达更直接且避免循环论证风险；算出 $f'(a) = 0$（例 6.17）只完成了第一步，必须紧接着用 $f'$ 符号表或 $f''(a) \neq 0$ 定性。</li>
          </ul>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-6-14",
      sourceEn: "Lecture Notes Exercise 6.14 (Parts 1–5 — Complete Monotonicity & Extrema Profile of x³ − 3x² − 9x + 5, pp. 76–77 / PDF pp. 82–83; Seminar 2)",
      sourceZh: "讲义习题 6.14（第 1–5 题 —— 三次函数 x³ − 3x² − 9x + 5 的驻点、单调表、一阶/二阶极值验证与渐近性态，pp. 76–77 / PDF pp. 82–83）",
      questionEn: String.raw`<p>Analyse the cubic polynomial $f(x) = x^3 - 3x^2 - 9x + 5$ on $\mathbb{R}$:</p>
      <ol>
        <li>Find all stationary points of $f$.</li>
        <li>Construct a sign table for $f'(x)$ and state the intervals on which $f$ is strictly increasing or strictly decreasing.</li>
        <li>Classify each stationary point using the First-Derivative Test (Theorem 6.7) and find the local extreme values.</li>
        <li>Verify your classification using the Second-Derivative Test (Theorem 6.9), and also identify the intervals of convexity/concavity and any inflection point.</li>
        <li>Find the $y$-intercept and determine the end behaviour of $f(x)$ as $x \to -\infty$ and $x \to +\infty$.</li>
      </ol>`,
      questionZh: String.raw`<p>在全实轴 $\mathbb{R}$ 上全面分析三次多项式函数 $f(x) = x^3 - 3x^2 - 9x + 5$：</p>
      <ol>
        <li>求出 $f$ 的全部驻点。</li>
        <li>列出 $f'(x)$ 的符号表，指出 $f$ 的严格递增区间与严格递减区间。</li>
        <li>用一阶导数判别法（定理 6.7）对每个驻点定性，并算出对应的局部极大值与局部极小值。</li>
        <li>用二阶导数判别法（定理 6.9）独立复核极值类型，并顺带指出函数的凹凸区间与拐点。</li>
        <li>写出 $y$ 轴截距，并确定当 $x \to -\infty$ 与 $x \to +\infty$ 时 $f(x)$ 的无穷远渐近行为。</li>
      </ol>`,
      solutionEn: String.raw`<ol>
        <li><strong>Stationary points:</strong> $f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x - 3)(x + 1)$. Solving $f'(x) = 0$ gives stationary points <strong>$x = -1$</strong> and <strong>$x = 3$</strong>.</li>
        <li><strong>Sign table &amp; monotonicity:</strong>
          <ul>
            <li>On $(-\infty, -1)$: $x - 3 < 0$ and $x + 1 < 0 \implies f'(x) > 0$, so $f$ is <strong>strictly increasing</strong> on $(-\infty, -1]$;</li>
            <li>On $(-1, 3)$: $x - 3 < 0$ and $x + 1 > 0 \implies f'(x) < 0$, so $f$ is <strong>strictly decreasing</strong> on $[-1, 3]$;</li>
            <li>On $(3, \infty)$: $x - 3 > 0$ and $x + 1 > 0 \implies f'(x) > 0$, so $f$ is <strong>strictly increasing</strong> on $[3, \infty)$.</li>
          </ul>
        </li>
        <li><strong>First-Derivative classification:</strong>
          <ul>
            <li>At $x = -1$, $f'$ changes sign $+ \to -$: <strong>local maximum</strong> with value $f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + 5 = -1 - 3 + 9 + 5 = \mathbf{10}$.</li>
            <li>At $x = 3$, $f'$ changes sign $- \to +$: <strong>local minimum</strong> with value $f(3) = 27 - 27 - 27 + 5 = \mathbf{-22}$.</li>
          </ul>
        </li>
        <li><strong>Second-Derivative check &amp; convexity:</strong> $f''(x) = 6x - 6 = 6(x - 1)$.
          <ul>
            <li>$f''(-1) = -12 < 0 \implies$ local maximum at $x = -1$ (confirmed); &emsp; $f''(3) = +12 > 0 \implies$ local minimum at $x = 3$ (confirmed).</li>
            <li>Since $f''(x) < 0$ on $(-\infty, 1)$ and $f''(x) > 0$ on $(1, \infty)$, $f$ is <strong>concave</strong> on $(-\infty, 1]$, <strong>convex</strong> on $[1, \infty)$, with inflection point at $(1, f(1)) = (1, -6)$.</li>
          </ul>
        </li>
        <li><strong>Intercept &amp; end behaviour:</strong> $y$-intercept is $(0, f(0)) = (0, 5)$. Factoring $f(x) = x^3\left(1 - \frac{3}{x} - \frac{9}{x^2} + \frac{5}{x^3}\right)$ shows $\lim_{x\to -\infty} f(x) = -\infty$ and $\lim_{x\to +\infty} f(x) = +\infty$ (so $f$ has NO global max or global min on $\mathbb{R}$!).</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>求驻点：</strong> $f'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)$。令 $f'(x) = 0$ 得两个驻点 <strong>$x = -1$</strong> 与 <strong>$x = 3$</strong>。</li>
        <li><strong>一阶导符号与单调区间（定理 6.1）：</strong>
          <ul>
            <li>在 $(-\infty, -1)$ 上：$f'(x) > 0 \implies f$ 在 $(-\infty, -1]$ 上<strong>严格递增</strong>；</li>
            <li>在 $(-1, 3)$ 上：$f'(x) < 0 \implies f$ 在 $[-1, 3]$ 上<strong>严格递减</strong>；</li>
            <li>在 $(3, \infty)$ 上：$f'(x) > 0 \implies f$ 在 $[3, \infty)$ 上<strong>严格递增</strong>。</li>
          </ul>
        </li>
        <li><strong>一阶导变号定性（定理 6.7）：</strong>
          <ul>
            <li>在 $x = -1$ 处 $f'$ 左正右负（$+ \to -$），取<strong>局部极大值</strong> $f(-1) = -1 - 3 + 9 + 5 = \mathbf{10}$；</li>
            <li>在 $x = 3$ 处 $f'$ 左负右正（$- \to +$），取<strong>局部极小值</strong> $f(3) = 27 - 27 - 27 + 5 = \mathbf{-22}$。</li>
          </ul>
        </li>
        <li><strong>二阶导复核与凹凸性：</strong> $f''(x) = 6x - 6 = 6(x - 1)$。代入得 $f''(-1) = -12 < 0$（局部极大一致），$f''(3) = 12 > 0$（局部极小一致）。此外，$x < 1$ 时 $f''(x) < 0$（凹区间 $(-\infty, 1]$），$x > 1$ 时 $f''(x) > 0$（凸区间 $[1, \infty)$），拐点为 $(1, -6)$。</li>
        <li><strong>截距与无穷远性态：</strong> $y$ 轴截距为 $(0, 5)$；由最高次项 $x^3$ 主导知 $\lim_{x\to -\infty} f(x) = -\infty$，$\lim_{x\to +\infty} f(x) = +\infty$（因此在无界全集 $\mathbb{R}$ 上既无全局最大值也无全局最小值）。</li>
      </ol>`,
      keyPointEn: String.raw`A factored sign table of $f'(x)$ yields both strict monotonicity intervals (Theorem 6.1) and local-extremum classifications (Theorem 6.7) at once, while checking $\lim_{x\to\pm\infty} f(x)$ distinguishes local extrema from global extrema on $\mathbb{R}$.`,
      keyPointZh: String.raw`将 $f'(x)$ 因式分解列出符号表可同步给出严格单调区间（定理 6.1）与局部极值类型（定理 6.7），再结合 $\lim_{x\to\pm\infty} f(x)$ 即可判断局部极值是否为全实轴上的全局最值。`
    },
    {
      id: "mfc-lec-6-20a",
      sourceEn: "Lecture Notes Exercise 6.20 (Parts 1–4 — Week 2 Mixed Synthesis: First Principles, Product/Chain, Inverse & Implicit, pp. 78–79 / PDF pp. 84–85)",
      sourceZh: "讲义综合习题 6.20（第 1–4 题 —— Week 2 方法综合巩固：第一性原理、乘积链式、反函数与隐函数切线，pp. 78–79 / PDF pp. 84–85）",
      questionEn: String.raw`<ol>
        <li>Differentiate $f(x) = x^3$ at $x = a$ <strong>from first principles</strong>.</li>
        <li>State the natural domain of $g(x) = e^{-x}\log(1 + x^2)$ and compute $g'(x)$.</li>
        <li>Given the bijection $f : \mathbb{R} \to \mathbb{R},\ f(x) = x^3 + x$, explain why $f^{-1}$ is continuous on $\mathbb{R}$ and find $(f^{-1})'(2)$ without finding a formula for $f^{-1}$.</li>
        <li>For the curve $x^2 + xy + y^2 = 7$, find $\dfrac{dy}{dx}$ and the equation of the tangent line at the point $(1, 2)$.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li><strong>从第一性原理（差商极限定义）</strong>出发求 $f(x) = x^3$ 在 $x = a$ 处的导数。</li>
        <li>写出 $g(x) = e^{-x}\log(1 + x^2)$ 的自然定义域并求 $g'(x)$。</li>
        <li>已知双射 $f : \mathbb{R} \to \mathbb{R},\ f(x) = x^3 + x$，说明为何 $f^{-1}$ 在 $\mathbb{R}$ 上连续，并在不求 $f^{-1}$ 解析式的前提下求 $(f^{-1})'(2)$。</li>
        <li>对隐式曲线 $x^2 + xy + y^2 = 7$，求 $\dfrac{dy}{dx}$ 并求点 $(1, 2)$ 处的切线方程。</li>
      </ol>`,
      solutionEn: String.raw`<ol>
        <li><strong>First principles for $f(x) = x^3$ at $a$:</strong> For $h \neq 0$, expand $(a + h)^3 = a^3 + 3a^2h + 3ah^2 + h^3$:
        $$\frac{f(a + h) - f(a)}{h} = \frac{(a^3 + 3a^2h + 3ah^2 + h^3) - a^3}{h} = 3a^2 + 3ah + h^2 \xrightarrow{h\to 0} 3a^2.$$</li>
        <li><strong>$g(x) = e^{-x}\log(1 + x^2)$:</strong> Since $1 + x^2 \ge 1 > 0$ for all $x \in \mathbb{R}$, the natural domain is <strong>$\mathbb{R}$</strong>. By the Product &amp; Chain Rules,
        $$g'(x) = -e^{-x}\log(1 + x^2) + e^{-x}\cdot\frac{2x}{1 + x^2} = e^{-x}\left(\frac{2x}{1 + x^2} - \log(1 + x^2)\right).$$</li>
        <li><strong>Inverse of $f(x) = x^3 + x$ at $b = 2$:</strong> $f$ is continuous on the interval $\mathbb{R}$ and strictly increasing ($f'(x) = 3x^2 + 1 \ge 1 > 0$), so by Theorem 3.27 its inverse $f^{-1} : \mathbb{R} \to \mathbb{R}$ is continuous! Solving $a^3 + a = 2$ by inspection gives $a = 1$ (unique by strict monotonicity). Since $f'(1) = 3(1)^2 + 1 = 4 \neq 0$, Theorem 5.1 gives $(f^{-1})'(2) = \frac{1}{f'(1)} = \mathbf{\frac{1}{4}}$.</li>
        <li><strong>Implicit tangent to $x^2 + xy + y^2 = 7$ at $(1, 2)$:</strong> Verify $1^2 + 1(2) + 2^2 = 7$. Differentiating with respect to $x$:
        $$2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{2x + y}{x + 2y} \quad (x + 2y \neq 0).$$
        At $(1, 2)$, $\frac{dy}{dx} = -\frac{2(1) + 2}{1 + 2(2)} = -\frac{4}{5}$, so the tangent line is $y - 2 = -\frac{4}{5}(x - 1)$, i.e., $4x + 5y = 14$.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>第一性原理求 $(x^3)'(a)$：</strong> 对 $h \neq 0$ 展开立方得 $\frac{(a+h)^3 - a^3}{h} = \frac{3a^2h + 3ah^2 + h^3}{h} = 3a^2 + 3ah + h^2 \xrightarrow{h\to 0} 3a^2$。</li>
        <li><strong>自然定义域与乘积链式求导：</strong> 因 $1 + x^2 \ge 1 > 0$ 对一切实数成立，故自然定义域为 <strong>$\mathbb{R}$</strong>；由乘积法则嵌套链式法则得 $g'(x) = e^{-x}\left(\frac{2x}{1 + x^2} - \log(1 + x^2)\right)$。</li>
        <li><strong>无解析式反函数连续性与 $(f^{-1})'(2)$：</strong> $f(x) = x^3 + x$ 在区间 $\mathbb{R}$ 上连续且严格递增（$f'(x) = 3x^2 + 1 \ge 1 > 0$），故由第 3 章定理 3.27 知 $f^{-1}$ 在 $\mathbb{R}$ 上连续。观察解原像 $f(a) = a^3 + a = 2 \implies a = 1$；因 $f'(1) = 4 \neq 0$，由定理 5.1 得 $(f^{-1})'(2) = \frac{1}{4}$。</li>
        <li><strong>隐函数切线（先验点 $1 + 2 + 4 = 7$ 成立）：</strong> 两边对 $x$ 求导得 $2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{2x + y}{x + 2y}$。代入 $(1, 2)$ 得斜率 $-\frac{4}{5}$，切线方程为 $y - 2 = -\frac{4}{5}(x - 1)$（即 $4x + 5y = 14$）。</li>
      </ol>`,
      keyPointEn: String.raw`Match each question to its exact prescribed or structural method: Definition 4.2 when "from first principles" is specified, Product + Chain Rules for explicit composites, Theorem 3.27 + Theorem 5.1 at the preimage $a = 1$ for $(f^{-1})'(2)$, and implicit differentiation for $F(x, y) = 7$.`,
      keyPointZh: String.raw`按题型精准选法：注明“第一性原理”时写差商极限定义 4.2，显式复合乘积用乘积+链式法则，无解析式反函数联用定理 3.27 与定理 5.1（先找原像 $a=1$），隐式方程用隐函数求导并先行验点。`
    },
    {
      id: "mfc-lec-6-20b",
      sourceEn: "Lecture Notes Exercise 6.20 (Parts 5–8 — Parametric Tangent, Quartic Extrema, L'Hôpital & False-Claim Refutations, pp. 78–79 / PDF pp. 84–85; Seminar 2)",
      sourceZh: "讲义综合习题 6.20（第 5–8 题 —— 参数切线、四次函数驻点分类、洛必达核验与三大高频伪命题反驳，pp. 78–79 / PDF pp. 84–85）",
      questionEn: String.raw`<ol start="5">
        <li>For the parameterised curve $x(t) = 1 + t^2,\ y(t) = t - t^3$, find $\dfrac{dy}{dx}$ where the quotient formula applies, and find the tangent line at $t = 1$.</li>
        <li>Find and classify all stationary points of $h(x) = x^4 - 2x^2$.</li>
        <li>Evaluate $\displaystyle\lim_{x\to\infty} \frac{x}{e^x}$, explicitly checking the hypotheses of L'Hôpital's Rule.</li>
        <li>Explain clearly (with counterexamples) why each of the following claims is <strong>false</strong>:
          <br>(a) Every continuous function is differentiable;
          <br>(b) If $f'(a) = 0$, then $f$ has a local extremum at $a$;
          <br>(c) L'Hôpital's Rule allows us to write the function identity $\dfrac{f(x)}{g(x)} = \dfrac{f'(x)}{g'(x)}$.</li>
      </ol>`,
      questionZh: String.raw`<ol start="5">
        <li>对参数曲线 $x(t) = 1 + t^2,\ y(t) = t - t^3$，求斜率商公式适用处的 $\dfrac{dy}{dx}$，并求 $t = 1$ 处的切线方程。</li>
        <li>求出四次函数 $h(x) = x^4 - 2x^2$ 的全部驻点并逐一定性。</li>
        <li>显式核查洛必达法则的各项前提条件，计算 $\displaystyle\lim_{x\to\infty} \frac{x}{e^x}$。</li>
        <li>结合具体反例清晰反驳下列三个常见<strong>伪命题</strong>：
          <br>(a) 凡连续函数必可导；
          <br>(b) 若 $f'(a) = 0$，则 $f$ 在 $a$ 处必取得局部极值；
          <br>(c) 洛必达法则允许我们直接写出函数等式 $\dfrac{f(x)}{g(x)} = \dfrac{f'(x)}{g'(x)}$。</li>
      </ol>`,
      solutionEn: String.raw`<ol start="5">
        <li><strong>Parametric curve $x = 1 + t^2,\ y = t - t^3$:</strong> $\frac{dx}{dt} = 2t$ and $\frac{dy}{dt} = 1 - 3t^2$, so the quotient formula applies wherever $\frac{dx}{dt} = 2t \neq 0$ (i.e. $t \neq 0$), giving $\frac{dy}{dx} = \frac{1 - 3t^2}{2t}$. At $t = 1$, the point is $(2, 0)$ and slope is $\frac{1 - 3}{2} = -1$, giving tangent line $y - 0 = -(x - 2)$, i.e., $y = 2 - x$.</li>
        <li><strong>Stationary points of $h(x) = x^4 - 2x^2$:</strong> $h'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1) = 0 \implies x \in \{-1, 0, 1\}$. Here $h''(x) = 12x^2 - 4$:
          <ul>
            <li>$h''(0) = -4 < 0 \implies$ <strong>local maximum</strong> at $x = 0$ with $h(0) = 0$;</li>
            <li>$h''(\pm 1) = 8 > 0 \implies$ <strong>local minima</strong> (in fact global minima, since $h(x) = (x^2 - 1)^2 - 1 \ge -1$!) at $x = -1$ and $x = 1$ with $h(\pm 1) = -1$.</li>
          </ul>
        </li>
        <li><strong>$\lim_{x\to\infty}\frac{x}{e^x}$ with full hypothesis check (Theorem 5.6, p. 61):</strong> (i) As $x \to \infty$, $x \to +\infty$ and $e^x \to +\infty$, so it is of form $\infty/\infty$; (ii) $f(x) = x$ and $g(x) = e^x$ are differentiable on $(0, \infty)$; (iii) $g'(x) = e^x > 0 \neq 0$ for all $x \in (0, \infty)$; (iv) $\lim_{x\to\infty}\frac{f'(x)}{g'(x)} = \lim_{x\to\infty}\frac{1}{e^x} = 0$ exists. Therefore by Theorem 5.6, $\lim_{x\to\infty}\frac{x}{e^x} = 0$.</li>
        <li><strong>Refuting the three false claims:</strong>
          <ul>
            <li><strong>(a) False:</strong> $f(x) = |x|$ is continuous at $0$, yet its left and right difference-quotient limits at $0$ are $-1 \neq +1$, so $f'(0)$ does not exist (Example 4.8).</li>
            <li><strong>(b) False:</strong> $f(x) = x^3$ satisfies $f'(0) = 0$, yet $x^3 < 0$ for $x < 0$ and $x^3 > 0$ for $x > 0$, so $0$ is strictly increasing through the origin with no local extremum (Example 6.6).</li>
            <li><strong>(c) False:</strong> Theorem 5.6 equates <em>limits</em> ($\lim \frac{f}{g} = \lim \frac{f'}{g'}$ under indeterminate hypotheses), NEVER the functions themselves! For instance, with $f(x) = \sin x$ and $g(x) = x$ ($x \neq 0$), $\frac{\sin x}{x} \neq \frac{\cos x}{1} = \cos x$ (e.g. at $x = \frac{\pi}{2}$, $\frac{2}{\pi} \neq 0$!), even though both converge to $1$ as $x \to 0$.</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<ol start="5">
        <li><strong>参数切线：</strong> $\frac{dx}{dt} = 2t,\ \frac{dy}{dt} = 1 - 3t^2$，故当 $\frac{dx}{dt} = 2t \neq 0$（即 $t \neq 0$）时斜率商公式适用，$\frac{dy}{dx} = \frac{1 - 3t^2}{2t}$。在 $t = 1$ 处点为 $(2, 0)$，斜率为 $\frac{1 - 3}{2} = -1$，切线方程为 $y = -(x - 2)$（即 $x + y = 2$）。</li>
        <li><strong>双阱四次函数 $h(x) = x^4 - 2x^2$：</strong> $h'(x) = 4x(x - 1)(x + 1) = 0$ 得驻点 $x = -1, 0, 1$；二阶导 $h''(x) = 12x^2 - 4$：
          <ul>
            <li>$h''(0) = -4 < 0 \implies x = 0$ 为<strong>局部极大值点</strong>，$h(0) = 0$；</li>
            <li>$h''(\pm 1) = 8 > 0 \implies x = \pm 1$ 均为<strong>局部极小值点</strong>（配方 $h(x) = (x^2-1)^2 - 1 \ge -1$ 知亦为全局最小值点），$h(\pm 1) = -1$。</li>
          </ul>
        </li>
        <li><strong>四要素核验 $\lim_{x\to\infty}\frac{x}{e^x}$（定理 5.6，p. 61）：</strong> ① $x \to +\infty,\ e^x \to +\infty$ 确属 $\infty/\infty$ 型；② 二者在 $(0,\infty)$ 上均可导；③ 在 $(0,\infty)$ 上分母导数 $g'(x) = (e^x)' = e^x > 0 \neq 0$ 恒成立；④ 导数商极限 $\lim_{x\to\infty}\frac{1}{e^x} = 0$ 存在。故由定理 5.6 得原极限 $= 0$。</li>
        <li><strong>三大伪命题反驳：</strong>
          <ul>
            <li><strong>(a) 假：</strong> $f(x) = |x|$ 在 $x = 0$ 处连续，但左导数 $-1 \neq$ 右导数 $+1$，不可导（例 4.8）。</li>
            <li><strong>(b) 假：</strong> $f(x) = x^3$ 在 $x = 0$ 处有 $f'(0) = 0$，但两侧严格递增（$x<0$ 负、$x>0$ 正），无任何局部极值（例 6.6）。</li>
            <li><strong>(c) 假：</strong> 洛必达法则只在满足未定式条件时给出<strong>极限相等</strong> $\lim \frac{f}{g} = \lim \frac{f'}{g'}$，绝不是函数相等。反例：取 $f(x) = \sin x,\ g(x) = x$，在 $x = \frac{\pi}{2}$ 处 $\frac{\sin(\pi/2)}{\pi/2} = \frac{2}{\pi} \neq 0 = \frac{\cos(\pi/2)}{1}$，漏写 $\lim$ 号直接出错。</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Never confuse necessary conditions with sufficient ones ($|x|$ refutes continuous $\implies$ differentiable; $x^3$ refutes $f'(a)=0 \implies$ extremum), and always retain the $\lim$ operator when writing L'Hôpital's Rule.`,
      keyPointZh: String.raw`切勿把必要条件当充要条件（$|x|$ 证伪“连续必可导”，$x^3$ 证伪“驻点必极值”），书写洛必达法则时等号两侧必须保留 $\lim$ 极限记号。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Full Sign-Table, Extrema & Convexity Curve Study",
      titleZh: "题型一：导数符号表、局部极值分类与凹凸拐点全流程作图分析",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>Exercise 6.14, Exercise 6.20(6) &amp; Week 2 Seminar 2</strong>: factor $f'(x)$ completely, draw a sign table over the subintervals to read off strict monotonicity AND First-Derivative classifications, check $f''(x)$ for convexity/inflection (remembering $f''(a)=0$ needs a sign change for inflection and is inconclusive for extrema!), and state intercepts &amp; $\pm\infty$ end behaviour.`,
      descZh: String.raw`<strong>习题 6.14、6.20(6) 与 Week 2 Seminar 2</strong> 标准大题模板：将 $f'(x)$ 彻底因式分解，列符号表一表读出单调区间与一阶变号极值，再用 $f''(x)$ 分析凹凸区间与拐点（牢记 $f''(a)=0$ 判极值无结论、判拐点必查变号），最后补齐截距与 $\pm\infty$ 趋势。`
    },
    {
      titleEn: "Pattern 2: Closed-Interval [a, b] Global Optimisation (3-Part Candidate Table)",
      titleZh: "题型二：有界闭区间 [a, b] 全局最大最小值（三类候选点对比表）",
      freq: "★★★★★",
      descEn: String.raw`Highlighted in <strong>Example 6.13</strong>: invoke EVT (Theorem 3.26) first, then evaluate $f$ at (1) interior stationary points $f'(c)=0$, (2) interior non-differentiable points, and (3) BOTH endpoints $a$ and $b$. Never forget the endpoints or critical corners!`,
      descZh: String.raw`<strong>例 6.13</strong> 核心考点：先引最值定理 3.26 说明最值必存在，再把 ① 开区间内驻点、② 开区间内不可导点、③ 闭区间两端点 $a, b$ 全部列入同一张函数值表直接比大小，严防漏掉端点或尖角点。`
    },
    {
      titleEn: "Pattern 3: Method Selection & Conceptual Counterexamples Across Ch 4–6",
      titleZh: "题型三：第 4–6 章跨章求导/极限方法选择与概念反例问答",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>Section 6.4, Exercise 6.20(8) &amp; Week 2 Seminar 2</strong>: keep ready instant counterexamples ($|x|$ at $0$, $x^3$ at $0$, $x^4 / -x^4 / x^3$ for $f''(0)=0$, $1/x$ on $\mathbb{R}\setminus\{0\}$) and always state <em>why</em> your chosen differentiation or limit method is valid.`,
      descZh: String.raw`<strong>6.4 节、习题 6.20(8) 与 Seminar 2</strong> 综合思辨：熟练掌握四大经典反例（$0$ 处的 $|x|$、$x^3$、$f''(0)=0$ 的 $\pm x^4/x^3$，以及不连通域上的 $1/x$），并在综合计算题开头一句话点明所选法则的合法依据。`
    },
    {
      titleEn: "Pattern 4: 2018–2026 Past Exam & Examiner Feedback Warnings — Rolle → MVT, Disconnected Domains, False Inflections & Boundary Traps",
      titleZh: "题型四：2018–2026 历年真题考法与考官 Feedback 警示 —— 罗尔推 MVT、不连通定义域、二阶导伪拐点与半无界最值陷阱",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>Error Diagnosis 1 (2018–19 Q7(a), 2020–21 Q1(d–e) [Legacy Rolle/MVT Enrichment], 2024–25 Q1(d)(ii) &amp; 2025–26 Q1(d)(ii–iii)):</strong>
          <ul>
            <li><em>Common Student Error:</em> Omitting "continuous on closed $[a, b]$ and differentiable on open $(a, b)$" in legacy Rolle/MVT questions, or applying Rolle's Theorem / Theorem 6.1 across a disconnected domain like $[0, 1] \cup [2, 3]$ or $[0, 4] \cup [6, 10]$, or giving only a formula when the exam asks to plot a graph.</li>
            <li><em>Why It Loses Marks (Examiner Feedback):</em> 2020–21 Feedback penalised incomplete hypotheses, while 2024–25 and 2025–26 awarded 0 marks for formula-only answers without a plotted graph on disconnected domains.</li>
            <li><em>Correct Approach:</em> On connected $[0, \pi]$ with continuous $f' \ge 1$ (2025–26 Q1(d)(ii)), use FTC Part II (Thm. 9.3) + Integral Order Bound (Eq. 8.1) in the 2026–27 syllabus (or MVT in legacy papers); on disconnected unions of intervals, build piecewise linear examples and plot their graphs!</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 2 (2018–19 Q8):</strong>
          <ul>
            <li><em>Common Student Error:</em> Declaring every root of $f''(x) = 0$ (such as $x = 0$ for $f(x) = 3x^8 - 4x^6$) to be a point of inflexion.</li>
            <li><em>Why It Loses Marks:</em> Even-multiplicity factors like $24x^4 \ge 0$ in $f''(x) = 24x^4(7x^2 - 5)$ do not change sign across $x = 0$; $f''(x) \le 0$ on both sides of $0$, so $x = 0$ is a local maximum and NOT an inflexion point.</li>
            <li><em>Correct Approach:</em> Always test whether $f''(x)$ actually changes sign across each root before claiming an inflexion point, and use the sign table of $f'(x)$ whenever $f''(a) = 0$.</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 3 (2025–26 Q2(d)):</strong>
          <ul>
            <li><em>Common Student Error:</em> Concluding on a half-bounded interval $[-5, +\infty)$ that a unique interior local minimum $g(2) = -3$ is automatically the global minimum.</li>
            <li><em>Why It Loses Marks:</em> When $g$ increases from $x = -5$ to a local maximum at $x = 0$ before falling to $x = 2$, the left boundary value $g(-5) = -22249$ can lie far below $g(2) = -3$.</li>
            <li><em>Correct Approach:</em> On any interval with boundary endpoints or unbounded tails, compare interior local minima against all boundary values AND the limit at $\pm\infty$.</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>考官错解诊断一（2018–19 Q7(a)、2020–21 Q1(d–e)［旧考纲罗尔/MVT］、2024–25 Q1(d)(ii) &amp; 2025–26 Q1(d)(ii–iii)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 在旧考纲罗尔/MVT 证明题中漏写“闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导”，或在不连通并集 $[0,1]\cup[2,3]$、$[0,4]\cup[6,10]$ 上误用单调性定理，或在要求画图作答时只写解析式不画图像。</li>
            <li><em>为什么错（考官扣分点）：</em> 2020–21 考官对漏写前提者扣分；2024–25 与 2025–26 考官明确指出，在要求画图举反例的题中仅写公式 $x \mapsto f(x)$ 不画图者直接计 $0$ 分。</li>
            <li><em>正确写法：</em> 对连通区间 $[0,\pi]$ 上满足 $f'$ 连续且 $f' \ge 1$ 的不可能证明（2025–26 Q1(d)(ii)），现行 2026–27 考纲直接用微积分基本定理 FTC II（定理 9.3）配合积分保序界（式 8.1）（旧考纲亦可用 MVT）；遇不连通定义域则分段构造折线段并画出清晰图像。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断二（2018–19 Q8）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 解出 $f''(x) = 0$ 的根后不查变号，直接把 $f(x) = 3x^8 - 4x^6$ 在 $x = 0$ 处判定为拐点。</li>
            <li><em>为什么错（考官扣分点）：</em> $f''(x) = 24x^4(7x^2 - 5)$ 含偶次因子 $x^4 \ge 0$，在 $x = 0$ 两侧同为负号不变号，故 $x = 0$ 是局部极大值点而非拐点。</li>
            <li><em>正确写法：</em> 判拐点必须检验 $f''(x)$ 在根的两侧是否真正变号；遇 $f''(a) = 0$ 判极值必须回到一阶导 $f'(x)$ 符号表。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断三（2025–26 Q2(d)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 在半无界区间 $[-5, +\infty)$ 上算出唯一局部极小值 $g(2) = -3$ 后，直接断言其为全局最小值而漏查左端点 $x = -5$。</li>
            <li><em>为什么错（考官扣分点）：</em> 函数在 $[-5, 0]$ 上严格递增，左边界值 $g(-5) = -22249$ 远小于内部局部极小值 $g(2) = -3$。</li>
            <li><em>正确写法：</em> 求带边界或无界区间上的全局最值时，必须将内部局部极值、全部有限边界点函数值（如 $g(-5)$）以及无穷远极限趋势一并对比。</li>
          </ul>
        </li>
      </ul>`
    }
  ],
  practiceQuestions: []
};


CourseHub.data("mfc").ch6.practiceQuestions = [
  {
    id: "mfc-ch6-q1",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 6.2–6.3 Quartic with Degenerate Stationary Point f''(0) = 0",
    sourceTagZh: "强化改编题 · 6.2–6.3 节含退化驻点 f''(0)=0 的四次函数 x⁴ − 4x³ 全性态分析",
    questionEn: String.raw`<p>Perform a complete derivative analysis of $f(x) = x^4 - 4x^3$ on $\mathbb{R}$:</p>
    <ol>
      <li>Find all stationary points, construct the sign table of $f'(x)$, and classify each stationary point (explaining why Theorem 6.9 is inconclusive at one of them!).</li>
      <li>Find all intervals of convexity and concavity, and locate all inflection points.</li>
    </ol>`,
    questionZh: String.raw`<p>在 $\mathbb{R}$ 上对四次函数 $f(x) = x^4 - 4x^3$ 做完整导数性态分析：</p>
    <ol>
      <li>求出全部驻点，列 $f'(x)$ 符号表确定单调区间与局部/全局极值，并指出哪个驻点令二阶导判别法（定理 6.9）失效。</li>
      <li>求出函数的凸区间、凹区间与全部拐点坐标。</li>
    </ol>`,
    hintEn: String.raw`Factor the highest common power of $x$ out of $f'(x)$ and $f''(x)$ separately, paying careful attention to whether an even-power factor changes sign across $x = 0$.`,
    hintZh: String.raw`分别将 $f'(x)$ 与 $f''(x)$ 提取最高次公因式 $x^k$，特别注意偶次幂因子在跨过零点时不会改变符号，再据此列符号表判定极值与拐点。`,
    answerShortEn: String.raw`(1) Stationary $0$ (neither; $f''(0)=0$) & $3$ (local/global min $-27$); decreasing on $(-\infty,3]$, increasing on $[3,\infty)$. (2) Convex on $(-\infty,0]$ & $[2,\infty)$, concave on $[0,2]$, inflections $(0,0)$ & $(2,-16)$.`,
    answerShortZh: String.raw`(1) 驻点 $0$（非极值，$f''(0)=0$ 失效）与 $3$（局部暨全局最小值 $-27$）；$(-\infty,3]$ 严格递减，$[3,\infty)$ 严格递增。(2) $(-\infty,0]$ 与 $[2,\infty)$ 凸，$[0,2]$ 凹，拐点 $(0,0)$ 与 $(2,-16)$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Factor $f'(x)$ and $f''(x)$ completely and track sign changes across each root—especially at $x = 0$, where $f'(x)$ has a repeated even factor $x^2 \ge 0$ while $f''(x)$ has a simple odd factor $x$.</p>
    <ol>
      <li><strong>Stationary points, monotonicity &amp; extrema:</strong> $f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3) = 0 \implies x = 0$ and $x = 3$.
        <ul>
          <li>On $(-\infty, 0)$ and on $(0, 3)$: $4x^2 > 0$ and $x - 3 < 0 \implies f'(x) < 0$. By Theorem 6.1 and continuity at $0$, $f$ is strictly decreasing on $(-\infty, 0]$ and $[0, 3]$, hence <strong>strictly decreasing on $(-\infty, 3]$</strong>.</li>
          <li>On $(3, \infty)$: $f'(x) > 0 \implies f$ is <strong>strictly increasing on $[3, \infty)$</strong>.</li>
          <li><em>Classification (Theorems 6.7 &amp; 6.9):</em> At $x = 0$, $f'$ stays $- \to -$ (no sign change), so $x = 0$ is <strong>not</strong> a local extremum (note $f''(0) = 0$, so Theorem 6.9 is inconclusive here). At $x = 3$, $f'$ changes $- \to +$ (and $f''(3) = 36 > 0$), giving a <strong>local and global minimum</strong> $f(3) = 81 - 108 = -27$.</li>
        </ul>
      </li>
      <li><strong>Convexity &amp; inflection points:</strong> $f''(x) = 12x^2 - 24x = 12x(x - 2)$:
        <ul>
          <li>$f''(x) > 0$ on $(-\infty, 0)$ and $(2, \infty) \implies$ <strong>convex</strong> on $(-\infty, 0]$ and $[2, \infty)$;</li>
          <li>$f''(x) < 0$ on $(0, 2) \implies$ <strong>concave</strong> on $[0, 2]$;</li>
          <li>$f''$ changes sign across $x = 0$ and $x = 2$, yielding two <strong>inflection points</strong>: $(0, 0)$ and $(2, -16)$.</li>
        </ul>
      </li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever $f''(a) = 0$ at a stationary point $a$, Theorem 6.9 gives no conclusion; always use the First-Derivative Test (Theorem 6.7) for extrema and check actual sign changes of $f''$ for inflection points.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 彻底因式分解 $f'(x)$ 与 $f''(x)$，重点区分 $x = 0$ 处一阶导的偶次因子 $x^2 \ge 0$（不变号）与二阶导的一次因子 $x$（变号）。</p>
    <ol>
      <li><strong>驻点、单调性与极值分类：</strong> $f'(x) = 4x^2(x - 3) = 0 \implies$ 驻点为 $x = 0$ 与 $x = 3$。
        <ul>
          <li>在 $(-\infty, 0)$ 与 $(0, 3)$ 上均有 $f'(x) < 0$：由定理 6.1 及 $0$ 处连续性，$f$ 在 $(-\infty, 0]$ 与 $[0, 3]$ 上各自严格递减，衔接后在整个 <strong>$(-\infty, 3]$ 上严格递减</strong>；</li>
          <li>在 $(3, \infty)$ 上 $f'(x) > 0 \implies f$ 在 <strong>$[3, \infty)$ 上严格递增</strong>；</li>
          <li><em>极值定性（定理 6.7 &amp; 6.9）：</em> 在 $x = 0$ 两侧 $f'$ 同为负号（$- \to -$ 不变号），故 $0$ <strong>不是极值点</strong>（此时 $f''(0) = 0$，定理 6.9 无法给出结论，须由一阶导符号表判定极值）；在 $x = 3$ 处左负右正（且 $f''(3) = 36 > 0$），取得<strong>局部极小值暨全局最小值</strong> $f(3) = 81 - 108 = -27$。</li>
        </ul>
      </li>
      <li><strong>凹凸性与拐点：</strong> $f''(x) = 12x(x - 2)$：
        <ul>
          <li>在 $(-\infty, 0)$ 与 $(2, \infty)$ 上 $f''(x) > 0 \implies$ <strong>凸区间（Convex）</strong>为 $(-\infty, 0]$ 与 $[2, \infty)$；</li>
          <li>在 $(0, 2)$ 上 $f''(x) < 0 \implies$ <strong>凹区间（Concave）</strong>为 $[0, 2]$；</li>
          <li>$f''$ 在 $x = 0$ 与 $x = 2$ 两侧均发生变号，故<strong>拐点</strong>为 $(0, 0)$ 与 $(2, -16)$。</li>
        </ul>
      </li>
    </ol>
    <p><strong>方法总结：</strong> 多项式导数含重因式 $(x - a)^k$ 时，奇次幂跨过 $a$ 变号而偶次幂跨过 $a$ 不变号；若 $f'(c) > 0$ 仅在孤立点处为零，相邻同向单调闭区间可直接合并。</p>`
  },
  {
    id: "mfc-ch6-q2",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Ex. 6.13 Closed-Interval Global Extrema (Smooth & Corner Cases)",
    sourceTagZh: "强化改编题 · 例 6.13 闭区间全局最值（光滑三次函数 vs 含尖角临界点分段函数）",
    questionEn: String.raw`<p>Find the global maximum and global minimum values (and all points where they are attained) on the given closed intervals:</p>
    <p>(a) $f(x) = 2x^3 - 3x^2 - 12x + 7$ on $[-2, 3]$; &emsp;&emsp; (b) $g(x) = |x - 1| + \frac{1}{2}x^2 - 2x$ on $[-1, 3]$.</p>`,
    questionZh: String.raw`<p>分别求下列连续函数在给定有界闭区间上的全局最大值与全局最小值（及取最值的精确点）：</p>
    <p>(a) $f(x) = 2x^3 - 3x^2 - 12x + 7$，$x \in [-2, 3]$； &emsp;&emsp; (b) $g(x) = |x - 1| + \frac{1}{2}x^2 - 2x$，$x \in [-1, 3]$。</p>`,
    hintEn: String.raw`Invoke EVT (Theorem 3.26) first, then compare function values across all three candidate types: (1) interior stationary points, (2) interior points where the derivative fails to exist (watch where absolute-value expressions change formula in (b)), and (3) both endpoints of the closed interval.`,
    hintZh: String.raw`先引用闭区间最值定理（定理 3.26），再汇总对比三类候选点的函数值：① 开区间内的驻点；② 开区间内的不可导临界点（第 (b) 问注意绝对值分段转折点）；③ 闭区间两端点。`,
    answerShortEn: String.raw`(a) Global max $14$ at $x = -1$, global min $-13$ at $x = 2$; (b) Global max $\frac{9}{2}$ at $x = -1$, global min $-\frac{3}{2}$ at $x = 1$.`,
    answerShortZh: String.raw`(a) 最大值 $14$（$x = -1$），最小值 $-13$（$x = 2$）；(b) 最大值 $\frac{9}{2}$（端点 $x = -1$），最小值 $-\frac{3}{2}$（尖角临界点 $x = 1$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> By the Extreme Value Theorem (Theorem 3.26), a continuous function on $[a, b]$ attains its global extrema among interior stationary points, interior non-differentiable critical points, and the two endpoints $a, b$.</p>
    <ol>
      <li><strong>Part (a) — Smooth cubic on $[-2, 3]$:</strong> $f$ is continuous on $[-2, 3]$ and differentiable everywhere, with $f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1) = 0 \implies x = -1, 2 \in (-2, 3)$. Evaluating the candidate set $\{-2, -1, 2, 3\}$ gives
      $$f(-2) = 3, \qquad f(-1) = \mathbf{14}, \qquad f(2) = \mathbf{-13}, \qquad f(3) = -2.$$
      Thus the <strong>global maximum is $14$</strong> (at $x = -1$) and the <strong>global minimum is $-13$</strong> (at $x = 2$).</li>
      <li><strong>Part (b) — Piecewise smooth function with a corner on $[-1, 3]$:</strong> $g$ is continuous on $[-1, 3]$. Splitting around $x = 1$:
        <ul>
          <li>On $(-1, 1)$: $g(x) = (1 - x) + \frac{1}{2}x^2 - 2x = \frac{1}{2}x^2 - 3x + 1 \implies g'(x) = x - 3 < 0$ (no stationary point in $(-1, 1)$).</li>
          <li>On $(1, 3)$: $g(x) = (x - 1) + \frac{1}{2}x^2 - 2x = \frac{1}{2}x^2 - x - 1 \implies g'(x) = x - 1 > 0$ (no stationary point in $(1, 3)$).</li>
          <li>At $x = 1$: left derivative $-2 \neq 0$ right derivative, so $g'(1)$ DNE—making $x = 1$ an interior <strong>critical point</strong> (Definition 6.4).</li>
        </ul>
      Evaluating $\{-1, 1, 3\}$ gives $g(-1) = \mathbf{\frac{9}{2}}$, $g(1) = \mathbf{-\frac{3}{2}}$, and $g(3) = \frac{1}{2}$. Hence the <strong>global maximum is $\frac{9}{2}$</strong> (at endpoint $x = -1$) and the <strong>global minimum is $-\frac{3}{2}$</strong> (at the non-differentiable corner $x = 1$).</li>
    </ol>
    <p><strong>Method Summary:</strong> Never search only for $f'(x) = 0$ on $[a, b]$: in (b), there are zero stationary points, and the global minimum occurs right at the non-differentiable corner while the global maximum occurs at an endpoint.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 由闭区间最值定理（定理 3.26），有界闭区间上连续函数的全局最大最小值必在“开区间驻点、不可导临界点、区间两端点”三类候选点中取得。</p>
    <ol>
      <li><strong>(a) 光滑三次函数在 $[-2, 3]$ 上的最值：</strong> $f'(x) = 6(x - 2)(x + 1) = 0$ 得内驻点 $x = -1, 2 \in (-2, 3)$，无不可导点。连同两端点列候选值表：
      $$f(-2) = 3, \qquad f(-1) = \mathbf{14}, \qquad f(2) = \mathbf{-13}, \qquad f(3) = -2.$$
      故<strong>全局最大值为 $14$</strong>（于 $x = -1$ 取得），<strong>全局最小值为 $-13$</strong>（于 $x = 2$ 取得）。</li>
      <li><strong>(b) 含绝对值折角函数在 $[-1, 3]$ 上的最值：</strong> 按绝对值零点 $x = 1$ 分段排查：
        <ul>
          <li>在 $(-1, 1)$ 内：$g(x) = \frac{1}{2}x^2 - 3x + 1 \implies g'(x) = x - 3 < 0$（无驻点）；</li>
          <li>在 $(1, 3)$ 内：$g(x) = \frac{1}{2}x^2 - x - 1 \implies g'(x) = x - 1 > 0$（无驻点）；</li>
          <li>在 $x = 1$ 处：左导数 $-2 \neq$ 右导数 $0$，$g'(1)$ 不存在，故 <strong>$x = 1$ 是开区间内的不可导临界点</strong>（定义 6.4）。</li>
        </ul>
      比较候选点集 $\{-1, 1, 3\}$：$g(-1) = \mathbf{\frac{9}{2}}$，$g(1) = \mathbf{-\frac{3}{2}}$，$g(3) = \frac{1}{2}$。故<strong>全局最大值为 $\frac{9}{2}$</strong>（左端点 $x = -1$），<strong>全局最小值为 $-\frac{3}{2}$</strong>（尖角临界点 $x = 1$）。</li>
    </ol>
    <p><strong>方法总结：</strong> 闭区间最值问题无需计算二阶导，只要把三类候选点全部找齐代值比较大小即可；若漏查不可导点（定义 6.4），第 (b) 问的最小值就会被完全遗漏。</p>`
  },
  {
    id: "mfc-ch6-q3",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 6.3 Exponential Curve Study x e^(−x)",
    sourceTagZh: "强化改编题 · 6.3 节超越函数 x e^(−x) 的极值、拐点与无穷远渐近线全分析",
    questionEn: String.raw`<p>Let $f : \mathbb{R} \to \mathbb{R}$ be given by $f(x) = x e^{-x}$.</p>
    <ol>
      <li>Find all intervals of monotonicity and classify all local/global extrema on $\mathbb{R}$.</li>
      <li>Find the intervals of convexity/concavity, any inflection point, and both limits $\lim_{x\to -\infty} f(x)$ and $\lim_{x\to +\infty} f(x)$.</li>
    </ol>`,
    questionZh: String.raw`<p>考察全实轴上的超越函数 $f : \mathbb{R} \to \mathbb{R},\ f(x) = x e^{-x}$：</p>
    <ol>
      <li>求 $f$ 的单调区间，并确定其在 $\mathbb{R}$ 上的全部局部极值与全局最值情况。</li>
      <li>求 $f$ 的凹凸区间与拐点坐标，并计算无穷远极限 $\lim_{x\to -\infty} f(x)$ 与 $\lim_{x\to +\infty} f(x)$。</li>
    </ol>`,
    hintEn: String.raw`After applying the Product and Chain Rules for $f'(x)$ and $f''(x)$, factor out the strictly positive exponential $e^{-x} > 0$ so the signs are governed by linear factors; for $x \to +\infty$, rewrite $f(x)$ as a quotient to apply L'Hôpital's Rule.`,
    hintZh: String.raw`用乘积与链式法则求出 $f'(x)$ 与 $f''(x)$ 后，提取恒正指数因子 $e^{-x} > 0$，利用剩余一次因式判断符号；求 $x \to +\infty$ 极限时改写为分式形式应用洛必达法则。`,
    answerShortEn: String.raw`(1) Increasing on $(-\infty,1]$, decreasing on $[1,\infty)$; local & global max $f(1) = 1/e$, no min. (2) Concave on $(-\infty,2]$, convex on $[2,\infty)$, inflection $(2, 2/e^2)$; $\lim_{-\infty} = -\infty$, $\lim_{+\infty} = 0$.`,
    answerShortZh: String.raw`(1) $(-\infty,1]$ 递增，$[1,\infty)$ 递减；局部暨全局最大值 $f(1)=1/e$，无最小值。(2) $(-\infty,2]$ 凹，$[2,\infty)$ 凸，拐点 $(2,2/e^2)$；左端趋 $-\infty$，右端趋 $0$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $e^{-x} > 0$ for every $x \in \mathbb{R}$, factoring out $e^{-x}$ reduces the sign analysis of both $f'(x)$ and $f''(x)$ to simple linear polynomials.</p>
    <ol>
      <li><strong>Monotonicity &amp; extrema:</strong> By the Product and Chain Rules, $f'(x) = 1\cdot e^{-x} - x e^{-x} = (1 - x)e^{-x}$. Since $e^{-x} > 0$ on $\mathbb{R}$:
        <ul>
          <li>$f'(x) > 0 \iff x < 1$ (strictly increasing on $(-\infty, 1]$ by Theorem 6.1) and $f'(x) < 0 \iff x > 1$ (strictly decreasing on $[1, \infty)$).</li>
          <li>By Theorem 6.7, $x = 1$ is the unique local extremum, and since $f(x) \le f(1)$ on both $(-\infty, 1]$ and $[1, \infty)$, $f(1) = \frac{1}{e}$ is the <strong>global maximum</strong> on $\mathbb{R}$.</li>
        </ul>
      </li>
      <li><strong>Convexity, inflection &amp; asymptotics:</strong> Differentiating again gives $f''(x) = -e^{-x} - (1 - x)e^{-x} = (x - 2)e^{-x}$:
        <ul>
          <li>$f''(x) < 0$ on $(-\infty, 2)$ (<strong>concave</strong> on $(-\infty, 2]$) and $f''(x) > 0$ on $(2, \infty)$ (<strong>convex</strong> on $[2, \infty)$), with unique <strong>inflection point $\left(2, \frac{2}{e^2}\right)$</strong>.</li>
          <li>As $x \to +\infty$, $\lim_{x\to\infty}\frac{x}{e^x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{1}{e^x} = 0$ by Theorem 5.6 (horizontal asymptote $y = 0$). As $x \to -\infty$, $x \to -\infty$ and $e^{-x} \to +\infty$, so $\lim_{x\to -\infty} x e^{-x} = -\infty$ (confirming $f$ has no global minimum).</li>
        </ul>
      </li>
    </ol>
    <p><strong>Method Summary:</strong> For products $P(x)e^{\alpha x}$, always factor out $e^{\alpha x} > 0$ immediately after each differentiation, and use L'Hôpital's Rule to compare polynomial growth against exponential decay at infinity.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 指数因子 $e^{-x} > 0$ 在全实轴恒正，每次求导后提取 $e^{-x}$ 即可将导数符号判定简化为一次多项式变号。</p>
    <ol>
      <li><strong>单调性与全局最大值：</strong> 乘积法则求导并提取公因式得 $f'(x) = (1 - x)e^{-x}$。因 $e^{-x} > 0$ 恒成立，符号完全由 $(1 - x)$ 决定：
        <ul>
          <li>$x < 1$ 时 $f'(x) > 0 \implies$ 由定理 6.1 知在 $(-\infty, 1]$ 上<strong>严格递增</strong>；$x > 1$ 时 $f'(x) < 0 \implies$ 在 $[1, \infty)$ 上<strong>严格递减</strong>。</li>
          <li>由定理 6.7，$x = 1$ 为唯一局部极大值点，且对一切 $x \in \mathbb{R}$ 均有 $f(x) \le f(1) = \frac{1}{e}$，故 $\frac{1}{e}$ 为全实轴上的<strong>全局最大值</strong>。</li>
        </ul>
      </li>
      <li><strong>凹凸性、拐点与渐近线：</strong> 二次求导得 $f''(x) = (x - 2)e^{-x}$：
        <ul>
          <li>在 $(-\infty, 2]$ 上<strong>凹（Concave）</strong>，在 $[2, \infty)$ 上<strong>凸（Convex）</strong>，唯一拐点为 $\left(2, \frac{2}{e^2}\right)$。</li>
          <li>当 $x \to +\infty$ 时，由定理 5.6 得 $\lim_{x\to\infty}\frac{x}{e^x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{1}{e^x} = 0$（正无穷水平渐近线 $y = 0$）；当 $x \to -\infty$ 时，$x \to -\infty$ 且 $e^{-x} \to +\infty$，故 $\lim_{x\to -\infty} x e^{-x} = -\infty$（无全局最小值）。</li>
        </ul>
      </li>
    </ol>
    <p><strong>方法总结：</strong> 分析多项式乘指数函数 $P(x)e^{\alpha x}$ 时，第一步永远是提净恒正因子 $e^{\alpha x}$；在无穷远处，正指数衰减主导一切多项式增长。</p>`
  },
  {
    id: "mfc-ch6-q4",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Thm. 6.1 Proving Functional Inequalities via Monotonicity",
    sourceTagZh: "强化改编题 · 定理 6.1 构造辅助差函数证明经典对数与指数不等式",
    questionEn: String.raw`<p>Using Theorem 6.1 (the Derivative-Sign Criterion for Monotonicity), prove that for every $x > 0$:</p>
    <p>(a) $\log(1 + x) < x$; &emsp;&emsp; (b) $e^x > 1 + x + \dfrac{x^2}{2}$.</p>`,
    questionZh: String.raw`<p>利用定理 6.1（导数符号单调性判别法）严格证明：对任意正实数 $x > 0$，恒有：</p>
    <p>(a) $\log(1 + x) < x$； &emsp;&emsp; (b) $e^x > 1 + x + \dfrac{x^2}{2}$。</p>`,
    hintEn: String.raw`Subtract one side from the other to define an auxiliary difference function on $[0, \infty)$ that vanishes at $x = 0$; in (b), if the sign of the first derivative is not immediately obvious, differentiate a second time and apply Theorem 6.1 twice in reverse.`,
    hintZh: String.raw`将不等式移项作差，在闭起点区间 $[0, \infty)$ 上构造在 $x = 0$ 处为零的辅助函数；第 (b) 问若一阶导符号不易直接看出，可继续求二阶导并由内向外连续两次应用定理 6.1。`,
    answerShortEn: String.raw`(a) $\varphi(x) = x - \log(1+x)$ has $\varphi(0)=0$ and $\varphi'(x) = \frac{x}{1+x} > 0$ on $(0,\infty)$; (b) $\psi(0)=\psi'(0)=0$ and $\psi''(x) = e^x - 1 > 0$ on $(0,\infty)$.`,
    answerShortZh: String.raw`(a) $\varphi(x) = x - \log(1+x)$ 满足 $\varphi(0)=0$ 且 $x>0$ 时 $\varphi'(x) = \frac{x}{1+x} > 0$；(b) $\psi(0)=\psi'(0)=0$ 且 $x>0$ 时 $\psi''(x) = e^x - 1 > 0$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Convert $A(x) > B(x)$ for $x > 0$ into $F(x) := A(x) - B(x) > F(0) = 0$ on $[0, \infty)$ by proving $F' > 0$ on $(0, \infty)$ via Theorem 6.1.</p>
    <ol>
      <li><strong>Part (a) — Proving $\log(1 + x) < x$ for $x > 0$:</strong> Define $\varphi : [0, \infty) \to \mathbb{R}$ by $\varphi(x) = x - \log(1 + x)$. Then $\varphi$ is continuous on $[0, \infty)$ and differentiable on $(0, \infty)$ with
      $$\varphi'(x) = 1 - \frac{1}{1 + x} = \frac{x}{1 + x} > 0 \qquad \text{for all } x > 0.$$
      By Theorem 6.1, $\varphi$ is strictly increasing on $[0, \infty)$. Hence for every $x > 0$, $\varphi(x) > \varphi(0) = 0 - \log 1 = 0$, i.e. $\log(1 + x) < x$.</li>
      <li><strong>Part (b) — Proving $e^x > 1 + x + \frac{x^2}{2}$ for $x > 0$:</strong> Define $\psi : [0, \infty) \to \mathbb{R}$ by $\psi(x) = e^x - 1 - x - \frac{x^2}{2}$. Note $\psi(0) = 0$, $\psi'(x) = e^x - 1 - x$ with $\psi'(0) = 0$, and $\psi''(x) = e^x - 1$. Since $\exp$ is strictly increasing and $e^0 = 1$, $\psi''(x) = e^x - 1 > 0$ for all $x > 0$. Applying Theorem 6.1 to $\psi'$ on $[0, \infty)$ gives $\psi'(x) > \psi'(0) = 0$ for all $x > 0$; applying Theorem 6.1 again to $\psi$ on $[0, \infty)$ gives $\psi(x) > \psi(0) = 0$ for all $x > 0$, i.e. $e^x > 1 + x + \frac{x^2}{2}$. $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> Include the left endpoint $0$ in $[0, \infty)$ (by continuity) when applying Theorem 6.1 so you can directly compare $F(x) > F(0)$ for every $x > 0$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 证明 $x > 0$ 上的函数不等式时，将两边移项构造满足 $F(0) = 0$ 的差函数 $F(x)$，利用定理 6.1 在 $[0, \infty)$ 上的严格单调性推出 $F(x) > F(0) = 0$。</p>
    <ol>
      <li><strong>(a) 证明 $\log(1 + x) < x\ (x > 0)$：</strong> 在 $[0, \infty)$ 上构造辅助函数 $\varphi(x) = x - \log(1 + x)$。$\varphi$ 在 $[0, \infty)$ 上连续，在 $(0, \infty)$ 上可导，且
      $$\varphi'(x) = 1 - \frac{1}{1 + x} = \frac{x}{1 + x} > 0 \qquad (\forall x > 0).$$
      由定理 6.1 知 $\varphi$ 在 $[0, \infty)$ 上严格递增，故对一切 $x > 0$ 有 $\varphi(x) > \varphi(0) = 0$，即 $\log(1 + x) < x$。</li>
      <li><strong>(b) 二阶递推证明 $e^x > 1 + x + \frac{x^2}{2}\ (x > 0)$：</strong> 在 $[0, \infty)$ 上令 $\psi(x) = e^x - 1 - x - \frac{x^2}{2}$，则 $\psi(0) = 0$，$\psi'(x) = e^x - 1 - x$（$\psi'(0) = 0$），且 $\psi''(x) = e^x - 1$。当 $x > 0$ 时 $e^x > e^0 = 1 \implies \psi''(x) > 0$。对 $\psi'$ 在 $[0, \infty)$ 上应用定理 6.1 得 $x > 0$ 时 $\psi'(x) > \psi'(0) = 0$；再对 $\psi$ 在 $[0, \infty)$ 上应用定理 6.1 得 $x > 0$ 时 $\psi(x) > \psi(0) = 0$，即 $e^x > 1 + x + \frac{x^2}{2}$。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 运用定理 6.1 证不等式时，务必指明辅助函数在含端点的半闭区间 $[0, \infty)$ 上连续，才能严谨写出 $x > 0 \implies F(x) > F(0)$。</p>`
  },
  {
    id: "mfc-ch6-q5",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Adapted Practice · IVT [Legacy Enrichment] + Thm. 6.1 Existence & Uniqueness of Roots",
    sourceTagZh: "强化改编题 · 介值定理［旧考纲拓展］（存在性）+ 定理 6.1 严格单调（唯一性）证明方程唯一实根",
    questionEn: String.raw`<p>Prove that the transcendental equation $e^x + 2x - 3 = 0$ has <strong>one and only one</strong> real root $c \in \mathbb{R}$, and show that $0 < c < 1$. <em>(You may invoke the Intermediate Value Theorem [Legacy J1RAC/J1RA Enrichment] for existence.)</em></p>`,
    questionZh: String.raw`<p>严格证明超越方程 $e^x + 2x - 3 = 0$ 在整个实数集 $\mathbb{R}$ 上<strong>有且仅有一个</strong>实根 $c$，且满足 $0 < c < 1$。<em>（存在性部分可调用连续函数介值定理 IVT［旧考纲 J1RAC/J1RA 拓展］。）</em></p>`,
    hintEn: String.raw`Split "one and only one root" into two separate arguments: (1) evaluate $f(x) = e^x + 2x - 3$ at the endpoints of $[0, 1]$ and invoke the Intermediate Value Theorem (IVT) for existence; (2) examine the sign of $f'(x)$ on $\mathbb{R}$ and invoke Theorem 6.1 for global uniqueness.`,
    hintZh: String.raw`证明“有且仅有一实根”标准分两步：① <strong>存在性</strong>：计算 $f(x) = e^x + 2x - 3$ 在区间 $[0, 1]$ 两端点的符号，引用介值定理（IVT）；② <strong>唯一性</strong>：考察 $f'(x)$ 在全实轴 $\mathbb{R}$ 上的符号，引用定理 6.1 证明严格单调性。`,
    answerShortEn: String.raw`Existence: $f(0) = -2 < 0 < e - 1 = f(1)$ + IVT gives $c \in (0,1)$; Uniqueness: $f'(x) = e^x + 2 > 0$ on $\mathbb{R}$ implies $f$ is strictly increasing.`,
    answerShortZh: String.raw`存在性：$f(0) = -2 < 0 < e - 1 = f(1)$ 由介值定理得 $c \in (0,1)$；唯一性：$f'(x)=e^x+2>0$ 在 $\mathbb{R}$ 上严格递增，至多一零点。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Pair the Intermediate Value Theorem [Legacy J1RAC/J1RA Enrichment, omitted from Sec. 3.9 of the 2026–27 notes] for existence of at least one zero with Theorem 6.1 for global uniqueness via strict monotonicity on $\mathbb{R}$.</p>
    <ol>
      <li><strong>Existence in $(0, 1)$ via IVT [Legacy Enrichment]:</strong> Define $f : \mathbb{R} \to \mathbb{R}$ by $f(x) = e^x + 2x - 3$, which is continuous and differentiable on $\mathbb{R}$ (Theorem 3.25). Here $f(0) = e^0 + 0 - 3 = -2 < 0$, and since $e > 2$, $f(1) = e + 2 - 3 = e - 1 > 1 > 0$. Because $f$ is continuous on $[0, 1]$ and $f(0) < 0 < f(1)$, the Intermediate Value Theorem (IVT) guarantees at least one $c \in (0, 1)$ such that $f(c) = 0$.</li>
      <li><strong>Global uniqueness on $\mathbb{R}$ via Theorem 6.1:</strong> For every $x \in \mathbb{R}$, $f'(x) = e^x + 2 > 2 > 0$. By Theorem 6.1, $f$ is strictly increasing on $\mathbb{R}$: whenever $x_1 < x_2$, we have $f(x_1) < f(x_2)$, so $f$ is injective and cannot vanish at two distinct points. Combining both steps, $e^x + 2x - 3 = 0$ has a unique real root $c \in (0, 1)$. $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> Every "prove there is a unique solution" problem splits into two parts: opposite endpoint signs + IVT gives $\ge 1$ root, while strict monotonicity via Theorem 6.1 gives $\le 1$ root.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 联用连续函数介值定理 IVT［旧考纲 J1RAC/J1RA 常见工具，现行讲义 3.9 节未单独列入］保“至少一根”与定理 6.1 导数恒正严格递增保“至多一根”。</p>
    <ol>
      <li><strong>在 $(0, 1)$ 内的存在性（介值定理 IVT［旧考纲拓展］）：</strong> 令辅助函数 $f : \mathbb{R} \to \mathbb{R},\ f(x) = e^x + 2x - 3$，由定理 3.25 知它在 $\mathbb{R}$ 上处处连续且可导。计算端点值 $f(0) = 1 - 3 = -2 < 0$，且因 $e > 2$ 有 $f(1) = e - 1 > 0$。由闭区间 $[0, 1]$ 上的连续函数介值定理（IVT），至少存在一点 $c \in (0, 1)$ 使 $f(c) = 0$。</li>
      <li><strong>在全实轴 $\mathbb{R}$ 上的唯一性（定理 6.1）：</strong> 对一切 $x \in \mathbb{R}$ 恒有 $f'(x) = e^x + 2 > 2 > 0$. 由定理 6.1 知 $f$ 在区间 $\mathbb{R}$ 上严格递增（若 $x_1 < x_2$ 必有 $f(x_1) < f(x_2)$），从而为单射，不可能有两个不同实根。综上，原方程在 $\mathbb{R}$ 上有且仅有一实根 $c \in (0, 1)$。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 证明超越方程根的存在唯一性模板固定为“IVT 保存在 + 定理 6.1 严格单调保唯一”。</p>`
  },
  {
    id: "mfc-ch6-q6",
    type: "mcq",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · Thm. 6.1 Interval Hypothesis Trap (1/x on ℝ \\ {0})",
    sourceTagZh: "强化改编题 · 定理 6.1 连通区间前提陷阱（1/x 在去心实轴上的单调性误判）",
    questionEn: String.raw`<p>For $f : \mathbb{R} \setminus \{0\} \to \mathbb{R}$ given by $f(x) = \frac{1}{x}$, we have $f'(x) = -\frac{1}{x^2} < 0$ for every $x$ in its domain. Which statement is <strong>correct</strong>?</p>
    <ul>
      <li><strong>(A)</strong> By Theorem 6.1, $f$ is strictly decreasing on its entire domain $\mathbb{R} \setminus \{0\}$.</li>
      <li><strong>(B)</strong> $f$ is strictly decreasing on $(-\infty, 0)$ and strictly decreasing on $(0, \infty)$ separately, NOT on $\mathbb{R} \setminus \{0\}$ because $\mathbb{R} \setminus \{0\}$ is not an interval (indeed $-1 < 1$ yet $f(-1) = -1 < 1 = f(1)$!).</li>
      <li><strong>(C)</strong> Theorem 6.1 fails because $f$ is not continuous on $\mathbb{R} \setminus \{0\}$.</li>
      <li><strong>(D)</strong> $f$ has a stationary point at $x = 0$.</li>
    </ul>`,
    questionZh: String.raw`<p>对倒数函数 $f : \mathbb{R} \setminus \{0\} \to \mathbb{R},\ f(x) = \frac{1}{x}$，在其定义域内每一点均有 $f'(x) = -\frac{1}{x^2} < 0$。以下哪项陈述<strong>完全正确</strong>？</p>
    <ul>
      <li><strong>(A)</strong> 由定理 6.1 知，$f$ 在整个定义域 $\mathbb{R} \setminus \{0\}$ 上严格递减。</li>
      <li><strong>(B)</strong> $f$ 在区间 $(-\infty, 0)$ 与区间 $(0, \infty)$ 上<strong>各自</strong>严格递减，但在并集 $\mathbb{R} \setminus \{0\}$ 上并非递减，因为 $\mathbb{R} \setminus \{0\}$ 不是连通区间（例如 $-1 < 1$ 却有 $f(-1) = -1 < 1 = f(1)$！）。</li>
      <li><strong>(C)</strong> 定理 6.1 不适用是因为 $f$ 在定义域 $\mathbb{R} \setminus \{0\}$ 上不连续。</li>
      <li><strong>(D)</strong> $x = 0$ 是 $f$ 的驻点。</li>
    </ul>`,
    hintEn: String.raw`Test a negative input and a positive input directly, and check the very first geometric hypothesis on the domain $I$ in Theorem 6.1.`,
    hintZh: String.raw`任取一负一正两个自变量比较函数值大小，并对照定理 6.1 第一句话对集合 $I$ 的连通区间要求。`,
    answerShortEn: String.raw`(B)`,
    answerShortZh: String.raw`(B)`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Theorem 6.1 requires the domain $I$ to be a single connected <strong>interval</strong> so that for any $x_1 < x_2$ in $I$, the entire closed segment $[x_1, x_2]$ lies inside $I$.</p>
    <ol>
      <li><strong>Checking the interval hypothesis:</strong> Because $0 \notin \mathbb{R} \setminus \{0\}$, the domain $(-\infty, 0) \cup (0, \infty)$ is disconnected; Theorem 6.1 applies to $(-\infty, 0)$ and to $(0, \infty)$ separately, NOT to their union.</li>
      <li><strong>Concrete comparison &amp; eliminating distractors:</strong> Taking $-1 < 1$ gives $f(-1) = -1 < 1 = f(1)$, refuting (A). Meanwhile $f$ IS continuous at every point of its restricted domain $\mathbb{R} \setminus \{0\}$ (Remark 3.33, refuting (C)), and $0 \notin \operatorname{dom}(f)$ cannot be a stationary point (refuting (D)). Thus <strong>(B)</strong> is correct.</li>
    </ol>
    <p><strong>Method Summary:</strong> Never join monotonicity intervals with $\cup$ across a discontinuity—write "strictly decreasing on $(-\infty, 0)$ and strictly decreasing on $(0, \infty)$".</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 定理 6.1 的中值定理证明要求任意两点间的闭区间 $[x_1, x_2]$ 完整包含于定义域内，因此定理仅对单个连通区间 $I$ 成立。</p>
    <ol>
      <li><strong>核验区间前提：</strong> $\mathbb{R} \setminus \{0\} = (-\infty, 0) \cup (0, \infty)$ 在原点断开，不是一个区间；定理 6.1 只能保证 $f$ 在 $(-\infty, 0)$ 与 $(0, \infty)$ 上分别严格递减。</li>
      <li><strong>排除干扰项：</strong> 直接代入 $-1 < 1$ 得 $f(-1) = -1 < 1 = f(1)$，排除 (A)；由注记 3.33 知 $f$ 在自身定义域 $\mathbb{R}\setminus\{0\}$ 上处处连续，排除 (C)；$0 \notin \operatorname{dom}(f)$ 故不可能是驻点，排除 (D)。正确选项为 <strong>(B)</strong>。</li>
    </ol>
    <p><strong>方法总结：</strong> 书写有理函数单调区间时，必须按间断点拆开逐段陈述，严禁用并集符号 $\cup$ 合并互不连通的单调区间。</p>`
  },
  {
    id: "mfc-ch6-q7",
    type: "mcq",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Thm. 6.9 & Ex. 6.11 When Both f'(a) = 0 and f''(a) = 0",
    sourceTagZh: "强化改编题 · 定理 6.9 与例 6.11 双零陷阱（当 f'(2) = 0 且 f''(2) = 0 时能推出什么？）",
    questionEn: String.raw`<p>Suppose $f : \mathbb{R} \to \mathbb{R}$ is twice differentiable everywhere and satisfies $f'(2) = 0$ and $f''(2) = 0$. Without any further information about $f$, what can we conclude at $x = 2$?</p>
    <ul>
      <li><strong>(A)</strong> $(2, f(2))$ MUST be an inflection point of $f$, and $f$ has neither a local max nor a local min at $2$.</li>
      <li><strong>(B)</strong> $f$ MUST have either a local maximum or a local minimum at $x = 2$.</li>
      <li><strong>(C)</strong> $x = 2$ is definitely a stationary point of $f$ with horizontal tangent $y = f(2)$, whereas $f$ could have a strict local minimum, a strict local maximum, or an inflection point with no extremum at $x = 2$.</li>
      <li><strong>(D)</strong> $f$ must be a constant function near $x = 2$.</li>
    </ul>`,
    questionZh: String.raw`<p>设二阶可导函数 $f : \mathbb{R} \to \mathbb{R}$ 满足 $f'(2) = 0$ 且 $f''(2) = 0$。在没有其他任何附加信息的前提下，关于点 $x = 2$ 我们唯一能确定的结论是什么？</p>
    <ul>
      <li><strong>(A)</strong> $(2, f(2))$ 必为曲线的拐点，且 $x = 2$ 处绝无极值。</li>
      <li><strong>(B)</strong> $x = 2$ 处必取得局部极大值或局部极小值之一。</li>
      <li><strong>(C)</strong> $x = 2$ 必为 $f$ 的驻点（切线水平 $y = f(2)$）；至于极值与拐点则均不确定——它既可能是严格极小值点、严格极大值点，也可能是无极值的拐点！</li>
      <li><strong>(D)</strong> $f$ 在 $x = 2$ 邻域内必为常值函数。</li>
    </ul>`,
    hintEn: String.raw`Recall Definition 6.3, Theorem 6.9(3), and Example 6.11: try shifting simple power functions of odd and even degree $\ge 3$ so that their derivatives vanish at $x = 2$.`,
    hintZh: String.raw`回顾定义 6.3、定理 6.9 第 3 条与例 6.11：思考将三次及四次简单幂函数平移至 $x = 2$ 时，它们在 $x = 2$ 处展现出的不同极值与凹凸性态。`,
    answerShortEn: String.raw`(C)`,
    answerShortZh: String.raw`(C)`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> While $f'(2) = 0$ makes $x = 2$ a stationary point by Definition 6.3, $f''(2) = 0$ leaves both the Second-Derivative Test (Theorem 6.9) and the inflection-point test completely inconclusive.</p>
    <ol>
      <li><strong>What IS guaranteed:</strong> By Definition 6.3, $f'(2) = 0$ means $x = 2$ is a stationary point with horizontal tangent $y = f(2)$.</li>
      <li><strong>Why extrema and inflection are undetermined:</strong> Consider the three shifted power functions $f_1(x) = (x - 2)^4$ (strict local min at $2$, cf. Example 6.11; and $f_1''(x) = 12(x - 2)^2 \ge 0$ stays non-negative without changing sign, so $f_1$ is convex everywhere with NO inflection point), $f_2(x) = -(x - 2)^4$ (strict local max at $2$, concave everywhere), and $f_3(x) = (x - 2)^3$ (inflection point at $(2, 0)$ with NO extremum, Example 6.11). All three satisfy $f_i'(2) = f_i''(2) = 0$, proving <strong>(C)</strong>.</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever $f'(a) = f''(a) = 0$, neither an extremum nor an inflection point is guaranteed; you must inspect the signs of $f'(x)$ and $f''(x)$ on $(a-\delta, a)$ and $(a, a+\delta)$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> $f'(2) = 0$ 按定义 6.3 确保 $x = 2$ 为水平切线驻点，但 $f''(2) = 0$ 既不能判定极值（定理 6.9 与例 6.11 失效），也不能保证二阶导变号形成拐点。</p>
    <ol>
      <li><strong>唯一确定结论：</strong> 由定义 6.3，$f'(2) = 0$ 直接说明 $x = 2$ 是 $f$ 的驻点，切线水平为 $y = f(2)$。</li>
      <li><strong>三类典型平移反例：</strong> 考察 $f_1(x) = (x - 2)^4$（严格极小值，见例 6.11；且 $f_1''(x) = 12(x-2)^2 \ge 0$ 两侧同号，全实轴凸，非拐点）、$f_2(x) = -(x - 2)^4$（严格极大值，非拐点）与 $f_3(x) = (x - 2)^3$（是拐点，无极值，见例 6.11）。三者在 $x = 2$ 处均满足 $f_i'(2) = f_i''(2) = 0$，故正确选项为 <strong>(C)</strong>。</li>
    </ol>
    <p><strong>方法总结：</strong> 遇到 $f'(a) = f''(a) = 0$ 的退化点时，判极值看 $f'$ 是否变号，判拐点看 $f''$ 是否变号，二者不可混用。</p>`
  },
  {
    id: "mfc-ch6-q8",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 6.2–6.3 Rational Function x + 4/x (Local Max < Local Min)",
    sourceTagZh: "强化改编题 · 6.2–6.3 节双曲有理函数 x + 4/x 性态分析（局部极大值小于局部极小值现象）",
    questionEn: String.raw`<p>Analyse $f : \mathbb{R} \setminus \{0\} \to \mathbb{R}$ defined by $f(x) = x + \dfrac{4}{x}$:</p>
    <ol>
      <li>Find all stationary points, construct the sign table of $f'(x)$ (including the asymptote $x = 0$!), and list all intervals of strict monotonicity.</li>
      <li>Find and classify all local extrema, and explain geometrically how the local maximum value can be <em>smaller</em> than the local minimum value!</li>
    </ol>`,
    questionZh: String.raw`<p>考察对勾有理函数 $f : \mathbb{R} \setminus \{0\} \to \mathbb{R},\ f(x) = x + \dfrac{4}{x}$：</p>
    <ol>
      <li>求出全部驻点，将无定义点 $x = 0$ 一并列入 $f'(x)$ 符号表，写出全部严格单调区间。</li>
      <li>求出并定性全部局部极值，从几何上解释为什么会出现“局部极大值反而严格小于局部极小值”的现象！</li>
    </ol>`,
    hintEn: String.raw`Combine $f'(x)$ over a common denominator and factor the numerator; remember to include the excluded point $x = 0$ alongside the stationary points as partition boundaries in your sign table.`,
    hintZh: String.raw`求导后通分并将分子因式分解；列符号表时务必把无定义奇点 $x = 0$ 与驻点一并作为分界点划分单调子区间。`,
    answerShortEn: String.raw`(1) Increasing on $(-\infty,-2]$ & $[2,\infty)$; decreasing on $[-2,0)$ & $(0,2]$. (2) Local max $f(-2) = -4$, local min $f(2) = 4$ (separated by vertical asymptote $x = 0$!).`,
    answerShortZh: String.raw`(1) $(-\infty,-2]$ 与 $[2,\infty)$ 严格递增；$[-2,0)$ 与 $(0,2]$ 严格递减。(2) 局部极大值 $f(-2)=-4$，局部极小值 $f(2)=4$（因两支被铅直渐近线 $x=0$ 隔在第三、第一象限）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Include both the stationary points and the vertical asymptote $x = 0$ in the sign table so Theorem 6.1 is applied only on connected subintervals of $\mathbb{R} \setminus \{0\}$.</p>
    <ol>
      <li><strong>Stationary points &amp; 4-interval sign table:</strong> For $x \neq 0$, $f'(x) = 1 - \frac{4}{x^2} = \frac{(x - 2)(x + 2)}{x^2}$, giving stationary points $x = -2$ and $x = 2$. Since $x^2 > 0$ for $x \neq 0$, splitting $\mathbb{R}\setminus\{0\}$ at $-2, 0, 2$ gives:
        <ul>
          <li>On $(-\infty, -2)$: $f'(x) > 0 \implies$ strictly increasing on $(-\infty, -2]$;</li>
          <li>On $(-2, 0)$: $f'(x) < 0 \implies$ strictly decreasing on $[-2, 0)$;</li>
          <li>On $(0, 2)$: $f'(x) < 0 \implies$ strictly decreasing on $(0, 2]$;</li>
          <li>On $(2, \infty)$: $f'(x) > 0 \implies$ strictly increasing on $[2, \infty)$.</li>
        </ul>
      </li>
      <li><strong>Local extrema &amp; geometric explanation:</strong> At $x = -2$, $f'$ changes $+ \to -$ (and $f''(-2) = \frac{8}{-8} = -1 < 0$), giving a <strong>local maximum $f(-2) = -4$</strong>. At $x = 2$, $f'$ changes $- \to +$ (and $f''(2) = 1 > 0$), giving a <strong>local minimum $f(2) = +4$</strong>. Because Definition 6.2 only compares nearby inputs and the vertical asymptote $x = 0$ ($\lim_{x\to 0^\pm} f(x) = \pm\infty$) separates the third-quadrant branch ($y \le -4$) from the first-quadrant branch ($y \ge 4$), having local max $-4 < +4$ local min is completely consistent.</li>
    </ol>
    <p><strong>Method Summary:</strong> In any curve study of a rational function, place all denominator zeros in the sign table alongside zeros of $f'(x)$, and keep open parentheses at excluded points like $[-2, 0)$ and $(0, 2]$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 列符号表时必须将分母无定义点 $x = 0$ 与驻点一并作为分界线，确保定理 6.1 仅在连通子区间上调用。</p>
    <ol>
      <li><strong>驻点与四区间符号表：</strong> 对 $x \neq 0$ 求导通分得 $f'(x) = \frac{(x - 2)(x + 2)}{x^2}$，驻点为 $x = -2$ 与 $x = 2$。用 $-2, 0, 2$ 将 $\mathbb{R}\setminus\{0\}$ 划分为四段：
        <ul>
          <li>在 $(-\infty, -2]$ 上<strong>严格递增</strong>；在 $[-2, 0)$ 上<strong>严格递减</strong>；</li>
          <li>在 $(0, 2]$ 上<strong>严格递减</strong>；在 $[2, \infty)$ 上<strong>严格递增</strong>（注意 $0$ 处必须写开括号）。</li>
        </ul>
      </li>
      <li><strong>局部极值与几何直观：</strong> 在 $x = -2$ 处左正右负（$f''(-2) = -1 < 0$），取<strong>局部极大值 $f(-2) = -4$</strong>；在 $x = 2$ 处左负右正（$f''(2) = 1 > 0$），取<strong>局部极小值 $f(2) = 4$</strong>。由于“局部极值”（定义 6.2）只与小邻域内函数值比较，而铅直渐近线 $x = 0$ 将曲线隔成了第三象限分支（$y \le -4$）与第一象限分支（$y \ge 4$），故局部极大值 $-4 < 4$ 局部极小值完全自然。</li>
    </ol>
    <p><strong>方法总结：</strong> 有理函数列导数符号表时，分界点集合等于“驻点 $\cup$ 不可导点 $\cup$ 定义域间断点”，间断点处区间端点一律用开括号。</p>`
  },
  {
    id: "mfc-ch6-q9",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Ch. 6 Conceptual True / False",
    sourceTagZh: "强化改编题 · 第 6 章极值、端点与孤立零导数概念正误辨析",
    questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong> (justify if True, give a concrete counterexample if False):</p>
    <ol>
      <li>If $f : [0, 2] \to \mathbb{R}$ is differentiable on $[0, 2]$ and attains its global maximum at $c \in [0, 2]$, then $f'(c) = 0$.</li>
      <li>If $f : \mathbb{R} \to \mathbb{R}$ is differentiable everywhere, $f'(x) > 0$ for all $x \neq 0$, and $f'(0) = 0$, then $f$ is strictly increasing on all of $\mathbb{R}$.</li>
      <li>Every inflection point $(a, f(a))$ of a twice-differentiable function $f : \mathbb{R} \to \mathbb{R}$ must also be a stationary point ($f'(a) = 0$).</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列三个命题的<strong>真假（True / False）</strong>（真则给出证明，假则构造具体反例）：</p>
    <ol>
      <li>若函数 $f : [0, 2] \to \mathbb{R}$ 可导且在点 $c \in [0, 2]$ 处取得全局最大值，则必有 $f'(c) = 0$。</li>
      <li>若可导函数 $f : \mathbb{R} \to \mathbb{R}$ 满足对一切 $x \neq 0$ 均有 $f'(x) > 0$，仅在单点 $x = 0$ 处 $f'(0) = 0$，则 $f$ 依然在整个 $\mathbb{R}$ 上严格递增。</li>
      <li>二阶可导函数 $f : \mathbb{R} \to \mathbb{R}$ 的任何拐点 $(a, f(a))$ 都必定同时是驻点（即满足 $f'(a) = 0$）。</li>
    </ol>`,
    hintEn: String.raw`(1) Check whether Fermat's Theorem (Theorem 6.5) applies at boundary endpoints of $[0, 2]$; (2) apply Theorem 6.1 on $(-\infty, 0]$ and $[0, \infty)$ separately and glue at $0$; (3) review the cubic curve in Example 6.12 to see whether an inflection tangent must be horizontal.`,
    hintZh: String.raw`(1) 检查费马定理（定理 6.5）是否适用于闭区间 $[0, 2]$ 的边界端点；(2) 在半闭区间 $(-\infty, 0]$ 与 $[0, \infty)$ 上分别应用定理 6.1 并利用 $0$ 处传递性衔接；(3) 回顾讲义例 6.12 的三次曲线，思考拐点处的切线是否必须水平。`,
    answerShortEn: String.raw`1: False ($f(x) = x$ on $[0,2]$ attains max at endpoint $c = 2$ with $f'(2) = 1 \neq 0$); 2: True; 3: False ($f(x) = x^3 - 3x$ has inflection at $(0,0)$ with $f'(0) = -3 \neq 0$).`,
    answerShortZh: String.raw`1：假（反例 $f(x)=x$ 在右端点 $c=2$ 取最大值，斜率为 $1 \neq 0$）；2：真；3：假（反例 $x^3 - 3x$ 在拐点 $(0,0)$ 处 $f'(0) = -3 \neq 0$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Check the interior-point requirement of Theorem 6.5 in (1), glue two half-closed intervals via Theorem 6.1 in (2), and separate second-derivative sign changes from first-derivative zeros in (3).</p>
    <ol>
      <li><strong>Statement 1 — False:</strong> Fermat's Theorem (Theorem 6.5) applies ONLY at <em>interior</em> points $c \in (0, 2)$. Counterexample: $f(x) = x$ on $[0, 2]$ attains its global maximum at the boundary endpoint $c = 2$, where $f'(2) = 1 \neq 0$.</li>
      <li><strong>Statement 2 — True:</strong> Since $f$ is continuous on $(-\infty, 0]$ with $f'(x) > 0$ on $(-\infty, 0)$, Theorem 6.1 implies $f$ is strictly increasing on $(-\infty, 0]$; similarly $f$ is strictly increasing on $[0, \infty)$. For any $x_1 < x_2$: if both are $\le 0$ or both $\ge 0$, $f(x_1) < f(x_2)$ directly; if $x_1 < 0 < x_2$, then $f(x_1) < f(0) < f(x_2)$ (canonical example: $f(x) = x^3$).</li>
      <li><strong>Statement 3 — False:</strong> Counterexample (Example 6.12): $f(x) = x^3 - 3x$ has $f''(x) = 6x$, which changes sign at $x = 0$, so $(0, 0)$ is an inflection point—yet $f'(0) = -3 \neq 0$ (non-horizontal inflection tangent $y = -3x$).</li>
    </ol>
    <p><strong>Method Summary:</strong> Isolated zeros of $f'$ do not break strict monotonicity when $f'$ has the same strict sign on both sides, and inflection points only require $f''$ to change sign, regardless of the value of $f'(a)$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 第 1 问紧扣费马定理“开区间内点”前提，第 2 问用定理 6.1 在两段半闭区间上分段衔接，第 3 问区分“二阶导变号（拐点）”与“一阶导为零（驻点）”。</p>
    <ol>
      <li><strong>命题 1 —— False（假）：</strong> 费马定理（定理 6.5）仅对<strong>开区间内点 $c \in (0, 2)$</strong> 成立。反例：$f(x) = x$ 在 $[0, 2]$ 上的全局最大值在右端点 $c = 2$ 处取得，但 $f'(2) = 1 \neq 0$。</li>
      <li><strong>命题 2 —— True（真）：</strong> 对半闭区间 $(-\infty, 0]$（内部 $f' > 0$）和 $[0, \infty)$（内部 $f' > 0$）分别应用定理 6.1，知 $f$ 在这两段上各自严格递增；若 $x_1 < 0 < x_2$，由传递性 $f(x_1) < f(0) < f(x_2)$ 知全实轴严格递增（典型代表即 $f(x) = x^3$）。</li>
      <li><strong>命题 3 —— False（假）：</strong> 拐点只要求凹凸性切换（$f''$ 变号），不要求切线水平。取讲义例 6.12 的 $f(x) = x^3 - 3x$：$(0, 0)$ 是标准拐点（$f''(x) = 6x$ 变号），但 $f'(0) = -3 \neq 0$，并非驻点。</li>
    </ol>
    <p><strong>方法总结：</strong> 孤立驻点两侧若导数严格同号，严格单调性可跨过该驻点无缝延续；拐点处切线可以是任意斜率（甚至铅直）。</p>`
  },
  {
    id: "mfc-ch6-q10",
    type: "calc",
    difficulty: "hard",
    sourceTagEn: "Past Exam · 2018–19 Q8 & 2025–26 Q2(d) False Inflection Points & Boundary Global Minimum Trap",
    sourceTagZh: "历年真题 · 2018–19 Q8 高次多项式伪拐点与 2025–26 Q2(d) 半无界区间全局最小值边界陷阱",
    questionEn: String.raw`<p><strong>(2018–19 J1RAC Final Exam Q8 [17 marks] &amp; 2025–26 J1RA Final Exam Q2(d))</strong></p>
    <ol>
      <li>A function $f : \mathbb{R} \to \mathbb{R}$ is defined by $f(x) = 3x^8 - 4x^6$.
        <br>(i) Define a stationary point, find all stationary points of $f$, determine the nature of each, and state the intervals where $f$ is strictly increasing and strictly decreasing.
        <br>(ii) Find all values of $x$ for which $f''(x) = 0$, establish which of these values give points of inflexion, and state the intervals where $f$ is concave up (convex) and concave down (concave).</li>
      <li>In <strong>2025–26 Q2(d)</strong>, a student analysed $g : [-5, +\infty) \to \mathbb{R},\ g(x) = 3x^5 - 15x^4 + 25x^3 - 15x^2 + 1$ with $g'(x) = 15x(x - 1)^2(x - 2)$ and $\frac{g''(x)}{30} = 2x^3 - 6x^2 + 5x - 1$, found $g''(0) = -30 < 0,\ g''(1) = 0,\ g''(2) = 30 > 0$, and concluded: <em>"Thus there is a unique local minimum at $x^* = 2$, which is the global minimum, with $\min g = g(2) = -3$."</em> Identify every flaw in this argument and find the true global minimum of $g$ on $[-5, +\infty)$.</li>
    </ol>`,
    questionZh: String.raw`<p><strong>（2018–19 Q8 [17 分] &amp; 2025–26 Q2(d) 期末真题深度合集）</strong></p>
    <ol>
      <li>设函数 $f : \mathbb{R} \to \mathbb{R}$ 定义为 $f(x) = 3x^8 - 4x^6$：
        <br>(i) 写出驻点（stationary point）的定义，求出 $f$ 的全部驻点并判定每个驻点的极值类型，指出 $f$ 的严格递增与严格递减区间；
        <br>(ii) 求出使 $f''(x) = 0$ 的全部 $x$ 值，判定其中哪些是真正的拐点（Points of inflexion），并指出 $f$ 的下凸（Concave up / Convex）与上凸（Concave down / Concave）区间。</li>
      <li>在 <strong>2025–26 Q2(d)</strong> 中，要求在半无界区间 $I = [-5, +\infty)$ 上求 $g(x) = 3x^5 - 15x^4 + 25x^3 - 15x^2 + 1$ 的全局最小值。某考生的答卷摘录为：由 $g'(x) = 15x(x-1)^2(x-2)$ 得驻点 $0, 1, 2$，算得 $g''(0) = -30 < 0,\ g''(1) = 0,\ g''(2) = 30 > 0$，遂断言：<em>“故 $x^* = 2$ 是唯一的局部极小值点，从而也是全局最小值点，$\min g = g(2) = -3$。”</em> 请指出该摘录中的全部逻辑漏洞，并求出 $g$ 在 $[-5, +\infty)$ 上的真正全局最小值与最小值点。</li>
    </ol>`,
    hintEn: String.raw`In 1, start with Definition 6.3, then factor out the highest common power of $x$ from both $f'(x)$ and $f''(x)$, comparing how odd-power and even-power factors behave across $x = 0$. In 2, inspect the sign of $g'(x)$ on $[-5, 0]$ and $[0, 2]$, and check whether all boundary candidates on $[-5, +\infty)$ were evaluated.`,
    hintZh: String.raw`第 1 题先按定义 6.3 写清驻点定义，再分别提取 $f'(x)$ 与 $f''(x)$ 中 $x$ 的最高次公因式，对比奇次幂因子与偶次幂因子跨过 $x = 0$ 时的变号差异；第 2 题检查 $g'(x)$ 在 $x = 1$ 两侧及 $[-5, 0]$ 上的符号，并核查半无界区间 $[-5, +\infty)$ 的边界端点是否已纳入比较。`,
    answerShortEn: String.raw`1: Stationary ($f$ diff. at $a$ and $f'(a)=0$): $x = \pm 1$ (local/global min $-1$), $x = 0$ (local max $0$); $f''(x)=0$ at $0, \pm\sqrt{5/7}$, ONLY $\pm\sqrt{5/7}$ are inflexion points! 2: True global min on $[-5,\infty)$ is at endpoint $x^* = -5$ with $g(-5) = -22249$.`,
    answerShortZh: String.raw`1：驻点（在 $a$ 可导且 $f'(a)=0$）为 $x = \pm 1$（局部暨全局最小 $-1$）、$x = 0$（局部极大 $0$）；$f''(x)=0$ 根为 $0, \pm\sqrt{5/7}$，仅 $\pm\sqrt{5/7}$ 是拐点；2：$[-5,\infty)$ 上真正全局最小值在左端点 $x^* = -5$ 处取得，$g(-5) = -22249$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Track parity of repeated root factors in $f'$ and $f''$ (odd powers flip sign, even powers do not), and remember that on a half-bounded interval $[-5, +\infty)$ a local minimum need not be the global minimum without checking the boundary $x = -5$.</p>
    <ol>
      <li><strong>Complete analysis of $f(x) = 3x^8 - 4x^6$ (2018–19 Q8 [17 marks]):</strong>
        <ul>
          <li><em>(i) Definition, stationary points &amp; monotonicity:</em> By Definition 6.3, $a \in \operatorname{dom}(f)$ is a <strong>stationary point</strong> of $f$ if $f$ is differentiable at $a$ and $f'(a) = 0$. Here $f'(x) = 24x^7 - 24x^5 = 24x^5(x - 1)(x + 1) = 0 \iff x \in \{-1, 0, 1\}$. On $(-\infty, -1)$, $f'(x) < 0$; on $(-1, 0)$, $f'(x) > 0$; on $(0, 1)$, $f'(x) < 0$; on $(1, +\infty)$, $f'(x) > 0$. By Theorem 6.1, $f$ is <strong>strictly decreasing</strong> on $(-\infty, -1]$ and $[0, 1]$, and <strong>strictly increasing</strong> on $[-1, 0]$ and $[1, +\infty)$. By the First Derivative Test (Theorem 6.7): $x = -1$ and $x = 1$ are <strong>local (and global) minima</strong> with $f(\pm 1) = -1$, while $x = 0$ is a <strong>local maximum</strong> with $f(0) = 0$ ($f''(0) = 0$, so Theorem 6.9 is inconclusive at $0$).</li>
          <li><em>(ii) Roots of $f''(x) = 0$, inflexion points &amp; concavity:</em> $f''(x) = 168x^6 - 120x^4 = 24x^4(7x^2 - 5) = 0 \iff x = 0$ or $x = \pm\sqrt{5/7}$. Since $24x^4 \ge 0$ everywhere, $f''(x) > 0$ on $(-\infty, -\sqrt{5/7})$ and $(\sqrt{5/7}, +\infty)$ (<strong>concave up / convex</strong> on $(-\infty, -\sqrt{5/7}]$ and $[\sqrt{5/7}, +\infty)$), while $f''(x) < 0$ on $(-\sqrt{5/7}, 0)$ and $(0, \sqrt{5/7})$ (<strong>concave down / concave</strong> on $[-\sqrt{5/7}, \sqrt{5/7}]$). Because $f''$ changes sign across $\pm\sqrt{5/7}$ but NOT across $0$, <strong>only $x = \pm\sqrt{5/7}$ give points of inflexion</strong> ($x = 0$ is not an inflexion point).</li>
        </ul>
      </li>
      <li><strong>Diagnosis of 2025–26 Q2(d) Excerpt &amp; true global minimum on $[-5, +\infty)$:</strong>
        <ul>
          <li><em>Flaw 1 (Inconclusive Second-Derivative Test at $x = 1$):</em> $g''(1) = 0$ gives no conclusion by Theorem 6.9; one must inspect $g'(x) = 15x(x-1)^2(x-2)$, where $(x-1)^2 \ge 0$ keeps $g'(x) \le 0$ across $x = 1$, showing $x = 1$ is a horizontal inflection point rather than an extremum.</li>
          <li><em>Flaw 2 (Missing boundary check at $x = -5$ and $+\infty$ tail):</em> Since $g'(x) > 0$ on $[-5, 0)$, $g'(x) \le 0$ on $[0, 2]$, and $g'(x) > 0$ on $(2, +\infty)$ with $\lim_{x\to +\infty} g(x) = +\infty$, the left endpoint $x = -5$ is also a candidate for the global minimum. Direct evaluation gives
          $$g(-5) = 3(-3125) - 15(625) + 25(-125) - 15(25) + 1 = \mathbf{-22249} < -3 = g(2),$$
          so the true <strong>global minimum on $[-5, +\infty)$ is $-22249$, attained uniquely at $x^* = -5$</strong>.</li>
        </ul>
      </li>
    </ol>
    <p><strong>Method Summary:</strong> Never equate $f''(x) = 0$ with an inflection point without checking sign change, and never equate a unique interior local minimum with the global minimum without checking boundary endpoints and infinite limits.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 区分导数重根因子的奇偶幂次（奇次幂跨零点变号、偶次幂不变号），并在半无界区间 $[-5, +\infty)$ 上将内部局部极小值与左边界值 $g(-5)$ 及 $+\infty$ 趋势完整比对。</p>
    <ol>
      <li><strong>$f(x) = 3x^8 - 4x^6$ 全性态分析（2018–19 Q8 [17 分]）：</strong>
        <ul>
          <li><em>(i) 驻点定义、定性与单调区间：</em> 按定义 6.3，若 $f$ 在点 $a \in \operatorname{dom}(f)$ 处可导且 $f'(a) = 0$，则称 $a$ 为 $f$ 的<strong>驻点（stationary point）</strong>。求导得 $f'(x) = 24x^7 - 24x^5 = 24x^5(x - 1)(x + 1) = 0 \iff x \in \{-1, 0, 1\}$。在 $(-\infty, -1)$ 上 $f' < 0$；在 $(-1, 0)$ 上 $f' > 0$；在 $(0, 1)$ 上 $f' < 0$；在 $(1, +\infty)$ 上 $f' > 0$。由定理 6.1 知 $f$ 在 $(-\infty, -1]$ 与 $[0, 1]$ 上<strong>严格递减</strong>，在 $[-1, 0]$ 与 $[1, +\infty)$ 上<strong>严格递增</strong>。由一阶导变号判别法（定理 6.7）：<strong>$x = \pm 1$ 为局部极小值点（兼全局最小值点，$f(\pm 1) = -1$）</strong>，<strong>$x = 0$ 为局部极大值点（$f(0) = 0$）</strong>（注意 $f''(0) = 0$，定理 6.9 在 $0$ 处无法给出结论）。</li>
          <li><em>(ii) $f''(x) = 0$ 的根、真假拐点辨析与凹凸区间：</em> $f''(x) = 168x^6 - 120x^4 = 24x^4(7x^2 - 5) = 0 \iff x = 0$ 或 $x = \pm\sqrt{5/7}$。因偶次因子 $24x^4 \ge 0$ 在 $x = 0$ 两侧同号，$f''(x)$ 在 $(-\sqrt{5/7}, 0)$ 与 $(0, \sqrt{5/7})$ 上同为负号（不变号），故<strong>仅有 $x = \pm\sqrt{5/7}$ 是拐点，$x = 0$ 不是拐点</strong>；在 $(-\infty, -\sqrt{5/7}]$ 与 $[\sqrt{5/7}, +\infty)$ 上<strong>下凸（Concave up / Convex）</strong>，在 $[-\sqrt{5/7}, \sqrt{5/7}]$ 上<strong>上凸（Concave down / Concave）</strong>。</li>
        </ul>
      </li>
      <li><strong>2025–26 Q2(d) 考生错解诊断与修正：</strong>
        <ul>
          <li><em>漏洞一（$g''(1) = 0$ 时定理 6.9 无结论）：</em> 算得 $g''(1) = 0$ 后未分析一阶导符号即跳过 $x = 1$；实际由 $g'(x) = 15x(x-1)^2(x-2)$ 知 $(x-1)^2 \ge 0$ 使 $g'$ 在 $x = 1$ 两侧同负不变号，故 $x = 1$ 为驻点拐点而非极值点。</li>
          <li><em>漏洞二（漏查左端点 $x = -5$ 与 $+\infty$ 趋势）：</em> 由 $g'(x)$ 符号知 $g$ 在 $[-5, 0]$ 上严格递增、在 $[0, 2]$ 上严格递减、在 $[2, +\infty)$ 上严格递增且 $\lim_{x\to +\infty} g(x) = +\infty$，故左端点 $x = -5$ 也是极小候选点。计算得
          $$g(-5) = 3(-5)^5 - 15(-5)^4 + 25(-5)^3 - 15(-5)^2 + 1 = \mathbf{-22249} < -3 = g(2),$$
          故 $[-5, +\infty)$ 上的<strong>真正全局最小值为 $-22249$，唯一全局最小值点为左端点 $x^* = -5$</strong>。</li>
        </ul>
      </li>
    </ol>
    <p><strong>方法总结：</strong> 解出 $f''(x) = 0$ 后必须列符号表验证二阶导真正变号才能判为拐点；求非开区间上的全局最值必须把有限端点值与无穷远极限一并纳入比较。</p>`
  },
  {
    id: "mfc-ch6-q11",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Past Exam · 2024–25 Q1(d)(ii) & 2025–26 Q1(d)(ii)–(iii) FTC II / Legacy MVT vs. Disconnected Domains",
    sourceTagZh: "历年真题 · 2024–25 Q1(d)(ii) 与 2025–26 Q1(d)(ii)–(iii) FTC II / 旧考纲 MVT 与不连通定义域作图判定",
    questionEn: String.raw`<p><strong>(2024–25 Q1(d)(ii) &amp; 2025–26 Q1(d)(ii)–(iii) Past Exam Questions)</strong> For each condition below, determine whether a function $f$ satisfying all stated properties exists. If it exists, give an explicit construction and <strong>plot its graph</strong> (as required on the original exam papers, where a formula without a plotted graph scored $0$ marks); if not, prove that it is impossible:</p>
    <ol>
      <li>$f : [0, \pi] \to [-1, 1]$ is differentiable, $f'$ is continuous, and $f'(x) \ge 1$ for all $x \in [0, \pi]$.</li>
      <li>Let $D = [0, 1] \cup [2, 3]$. $f : D \to [0, 2]$ is differentiable, $f(0) = 0$, $f(3) = 0$, and for all $x \in D$, $f'(x) \neq 0$.</li>
      <li>$f : [0, 4] \cup [6, 10] \to [0, 1]$ is differentiable, $f'(x) \ge 0$ for all $x$ in its domain, $f$ is <strong>not</strong> increasing, and $f$ is surjective.</li>
    </ol>`,
    questionZh: String.raw`<p><strong>（2024–25 Q1(d)(ii) 与 2025–26 Q1(d)(ii)–(iii) 期末真题精编）</strong> 对下列每一组条件，判断是否存在满足全部要求的函数 $f$。若存在，给出显式构造并<strong>画出其函数图像</strong>（真题原卷明确要求画图作答，考官 Feedback 指出仅写解析式未画图者计 $0$ 分）；若不存在，严格证明其不可能性：</p>
    <ol>
      <li>$f : [0, \pi] \to [-1, 1]$ 可导，$f'$ 连续，且对一切 $x \in [0, \pi]$ 均有 $f'(x) \ge 1$。</li>
      <li>设 $D = [0, 1] \cup [2, 3]$。$f : D \to [0, 2]$ 可导，$f(0) = 0$，$f(3) = 0$，且对一切 $x \in D$ 均有 $f'(x) \neq 0$。</li>
      <li>$f : [0, 4] \cup [6, 10] \to [0, 1]$ 可导，在其定义域上处处满足 $f'(x) \ge 0$，$f$ <strong>不是</strong>递增函数，且 $f$ 是满射。</li>
    </ol>`,
    hintEn: String.raw`Compare connected vs. disconnected domains: in (1), $[0, \pi]$ is a single closed interval and $f'$ is continuous, so apply FTC Part II (Theorem 9.3) + the Integral Order Bound (Eq. 8.1)—or Legacy MVT—to bound $f(\pi) - f(0)$ from below against the width of $[-1, 1]$; in (2) and (3), exploit the gap between the two disjoint intervals with piecewise linear segments and plot their graphs.`,
    hintZh: String.raw`对比定义域的连通性：第 (1) 问定义域 $[0, \pi]$ 是单个连通闭区间且题设给出 $f'$ 连续，可联用现行考纲 FTC II（定理 9.3）与积分保序界（式 8.1）——或旧考纲拉格朗日中值定理（MVT）——估计 $f(\pi) - f(0)$ 的下界并与 $[-1, 1]$ 的最大跨度对照；第 (2)(3) 问利用定义域断裂空隙分段设计线性函数并画出两段图像。`,
    answerShortEn: String.raw`(1) Impossible (by FTC Part II + Eq. (8.1) [or Legacy MVT], $f(\pi) - f(0) \ge \pi > 2$, contradicting $f([0,\pi]) \subseteq [-1, 1]$); (2) Exists (e.g. $f(x) = x$ on $[0,1]$ and $f(x) = 3 - x$ on $[2,3]$, with plotted graph); (3) Exists (e.g. $f(x) = x/4$ on $[0,4]$ and $f(x) = 0$ on $[6,10]$, with plotted graph).`,
    answerShortZh: String.raw`(1) 不可能（由 FTC II + 式 (8.1)［或旧考纲 MVT］得 $f(\pi)-f(0) \ge \pi > 2$，超出 $[-1,1]$ 最大跨度 $2$）；(2) 存在（如 $[0,1]$ 上取 $x$、$[2,3]$ 上取 $3-x$，配图像）；(3) 存在（如 $[0,4]$ 上取 $x/4$、$[6,10]$ 上取 $0$，配图像）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> On a connected interval $[0, \pi]$, FTC Part II + Integral Order Bound (2026–27 syllabus) or MVT (legacy syllabus) controls total net change $f(\pi) - f(0)$, whereas on disconnected unions $[0, 1] \cup [2, 3]$ and $[0, 4] \cup [6, 10]$, independent linear pieces can reset across the gap.</p>
    <ol>
      <li><strong>Part 1 — Impossible (2025–26 Q1(d)(ii)):</strong> Suppose such a function $f : [0, \pi] \to [-1, 1]$ exists. Since $f$ is differentiable on $[0, \pi]$, it is continuous on $[0, \pi]$ (Theorem 4.7) and differentiable on $(0, \pi)$.
        <ul>
          <li><em>Method 1 ([2026–27 In-Syllabus Proof: FTC Part II + Integral Order Bound]):</em> Because $f'$ is continuous on $[0, \pi]$ (hence Riemann integrable, Theorem 8.11), <strong>FTC Part II (Theorem 9.3, p. 100)</strong> and the <strong>Integral Order Bound (Theorem 8.13(2), Eq. (8.1), p. 95)</strong> give
          $$f(\pi) - f(0) = \int_0^\pi f'(x)\,dx \ge 1 \cdot (\pi - 0) = \pi > 2.$$</li>
          <li><em>Method 2 ([Legacy J1RA Enrichment: Mean Value Theorem]):</em> By MVT on $[0, \pi]$ (which does not even need continuity of $f'$), there exists $c \in (0, \pi)$ with $f(\pi) - f(0) = f'(c)(\pi - 0) \ge 1 \cdot \pi = \pi > 2$.</li>
        </ul>
        However, $f(0), f(\pi) \in [-1, 1]$ implies $f(\pi) - f(0) \le 1 - (-1) = 2 < \pi$, a contradiction. $\square$</li>
      <li><strong>Part 2 — Possible (2024–25 Q1(d)(ii)):</strong> Because $D = [0, 1] \cup [2, 3]$ is disconnected, differentiability with $f' \neq 0$ only constrains each component separately. Define $f : D \to [0, 2]$ by
      $$f(x) = \begin{cases} x, & x \in [0, 1], \\ 3 - x, & x \in [2, 3]. \end{cases}$$
      <em>Plotted Graph (mandatory on the exam — formula alone without a plotted graph scored $0$ marks):</em> A line segment rising from $(0, 0)$ to $(1, 1)$ on $[0, 1]$, and a line segment falling from $(2, 1)$ to $(3, 0)$ on $[2, 3]$, with $f(D) = [0, 1] \subseteq [0, 2]$, $f(0) = f(3) = 0$, and $f'(x) \in \{1, -1\} \neq 0$.
      <div style="text-align:center;margin:8px 0;">
        <svg viewBox="0 0 320 150" width="310" height="145" role="img" aria-label="Disconnected domain graph on [0,1] U [2,3]" style="max-width:100%;height:auto;background:rgba(127,127,127,0.05);border:1px solid rgba(127,127,127,0.22);border-radius:8px;">
          <rect x="120" y="20" width="75" height="105" fill="rgba(148,163,184,0.14)"/>
          <line x1="30" y1="125" x2="295" y2="125" stroke="#888" stroke-width="1.2"/>
          <line x1="45" y1="18" x2="45" y2="136" stroke="#888" stroke-width="1.2"/>
          <line x1="40" y1="80" x2="50" y2="80" stroke="#888" stroke-width="1"/>
          <line x1="40" y1="35" x2="50" y2="35" stroke="#888" stroke-width="1"/>
          <line x1="45" y1="125" x2="120" y2="80" stroke="#2563eb" stroke-width="2.4"/>
          <line x1="195" y1="80" x2="270" y2="125" stroke="#2563eb" stroke-width="2.4"/>
          <circle cx="45" cy="125" r="3.6" fill="#2563eb"/>
          <circle cx="120" cy="80" r="3.6" fill="#2563eb"/>
          <circle cx="195" cy="80" r="3.6" fill="#2563eb"/>
          <circle cx="270" cy="125" r="3.6" fill="#2563eb"/>
          <text x="41" y="140" font-size="10" fill="#666">0</text>
          <text x="117" y="140" font-size="10" fill="#666">1</text>
          <text x="192" y="140" font-size="10" fill="#666">2</text>
          <text x="267" y="140" font-size="10" fill="#666">3</text>
          <text x="28" y="84" font-size="10" fill="#666">1</text>
          <text x="28" y="39" font-size="10" fill="#666">2</text>
          <text x="138" y="74" font-size="9.5" fill="#64748b">gap (1, 2)</text>
        </svg>
      </div></li>
      <li><strong>Part 3 — Possible (2025–26 Q1(d)(iii)):</strong> On $[0, 4] \cup [6, 10]$, $f'(x) \ge 0$ only makes $f$ non-decreasing on each connected component separately. Define $f : [0, 4] \cup [6, 10] \to [0, 1]$ by
      $$f(x) = \begin{cases} \dfrac{x}{4}, & x \in [0, 4], \\ 0, & x \in [6, 10]. \end{cases}$$
      <em>Plotted Graph (mandatory on the exam):</em> A line segment rising from $(0, 0)$ to $(4, 1)$ on $[0, 4]$ (achieving surjectivity onto $[0, 1]$ with $f'(x) = \frac{1}{4} \ge 0$), and a flat segment $y = 0$ on $[6, 10]$ ($f'(x) = 0 \ge 0$). Since $4 < 6$ yet $f(4) = 1 > 0 = f(6)$, $f$ is not increasing on its whole domain.
      <div style="text-align:center;margin:8px 0;">
        <svg viewBox="0 0 320 150" width="310" height="145" role="img" aria-label="Disconnected domain graph on [0,4] U [6,10]" style="max-width:100%;height:auto;background:rgba(127,127,127,0.05);border:1px solid rgba(127,127,127,0.22);border-radius:8px;">
          <rect x="136" y="25" width="48" height="95" fill="rgba(148,163,184,0.14)"/>
          <line x1="26" y1="120" x2="300" y2="120" stroke="#888" stroke-width="1.2"/>
          <line x1="40" y1="20" x2="40" y2="134" stroke="#888" stroke-width="1.2"/>
          <line x1="35" y1="45" x2="45" y2="45" stroke="#888" stroke-width="1"/>
          <line x1="40" y1="120" x2="136" y2="45" stroke="#16a34a" stroke-width="2.4"/>
          <line x1="184" y1="120" x2="280" y2="120" stroke="#16a34a" stroke-width="2.4"/>
          <circle cx="40" cy="120" r="3.6" fill="#16a34a"/>
          <circle cx="136" cy="45" r="3.6" fill="#16a34a"/>
          <circle cx="184" cy="120" r="3.6" fill="#16a34a"/>
          <circle cx="280" cy="120" r="3.6" fill="#16a34a"/>
          <text x="36" y="136" font-size="10" fill="#666">0</text>
          <text x="133" y="136" font-size="10" fill="#666">4</text>
          <text x="181" y="136" font-size="10" fill="#666">6</text>
          <text x="273" y="136" font-size="10" fill="#666">10</text>
          <text x="24" y="49" font-size="10" fill="#666">1</text>
          <text x="141" y="78" font-size="9.5" fill="#64748b">gap (4, 6)</text>
        </svg>
      </div></li>
    </ol>
    <p><strong>Method Summary:</strong> Check first whether the domain is connected: on a connected interval $[a, b]$ with continuous $f'$, integrate $f'$ via FTC Part II (or apply Legacy MVT) to bound $f(b) - f(a)$; on a disconnected domain, build simple piecewise linear segments and always draw the graph!</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 在单个连通区间 $[0, \pi]$ 上，利用微积分基本定理 FTC II + 积分保序界（2026–27 现行考纲）或拉格朗日中值定理 MVT（旧考纲）锁死总增量下界；在不连通并集上，两段闭区间可独立赋值为简单线段并配图作答。</p>
    <ol>
      <li><strong>第 1 问 —— 不存在（Impossible，2025–26 Q1(d)(ii)）：</strong> 反设存在满足条件的函数 $f : [0, \pi] \to [-1, 1]$。因 $f$ 在 $[0, \pi]$ 上可导，故在闭区间 $[0, \pi]$ 上连续（定理 4.7）、在开区间 $(0, \pi)$ 上可导。
        <ul>
          <li><em>方法一（［2026–27 现行考纲证法：FTC Part II + 积分保序不等式］）：</em> 恰因题设给出了 $f'$ 在 $[0, \pi]$ 上连续（从而黎曼可积，定理 8.11），由<strong>微积分基本定理第二部分（定理 9.3，p. 100）</strong>与<strong>定积分保序上下界（定理 8.13(2) / 式 (8.1)，p. 95）</strong>直接得
          $$f(\pi) - f(0) = \int_0^\pi f'(x)\,dx \ge 1 \cdot (\pi - 0) = \pi > 2.$$</li>
          <li><em>方法二（［旧考纲 J1RA 证法：拉格朗日中值定理 MVT］）：</em> 在 $[0, \pi]$ 上应用 MVT（该法甚至无需使用 $f'$ 连续条件），存在 $c \in (0, \pi)$ 使得 $f(\pi) - f(0) = f'(c)(\pi - 0) \ge 1 \cdot \pi = \pi > 2$。</li>
        </ul>
        然而余定义域为 $[-1, 1]$，必有 $f(\pi) \le 1$ 且 $f(0) \ge -1$，从而 $f(\pi) - f(0) \le 1 - (-1) = 2 < \pi$，矛盾。 $\square$</li>
      <li><strong>第 2 问 —— 存在（Possible，2024–25 Q1(d)(ii)）：</strong> 定义域 $D = [0, 1] \cup [2, 3]$ 中间断开了 $(1, 2)$，导数非零仅分别约束两段连通分支。构造分段线性函数：
      $$f(x) = \begin{cases} x, & x \in [0, 1], \\ 3 - x, & x \in [2, 3]. \end{cases}$$
      <em>函数图像（考场必画 —— 考官明确指出只写公式不画图计 $0$ 分）：</em> 在 $[0, 1]$ 上为连接 $(0, 0)$ 到 $(1, 1)$ 的上升线段（斜率 $+1$），在 $[2, 3]$ 上为连接 $(2, 1)$ 到 $(3, 0)$ 的下降线段（斜率 $-1$），值域 $[0, 1] \subseteq [0, 2]$，$f(0) = f(3) = 0$，且在 $D$ 上处处有 $f'(x) \in \{1, -1\} \neq 0$。
      <div style="text-align:center;margin:8px 0;">
        <svg viewBox="0 0 320 150" width="310" height="145" role="img" aria-label="不连通定义域 [0,1] U [2,3] 上的分段线性函数图像" style="max-width:100%;height:auto;background:rgba(127,127,127,0.05);border:1px solid rgba(127,127,127,0.22);border-radius:8px;">
          <rect x="120" y="20" width="75" height="105" fill="rgba(148,163,184,0.14)"/>
          <line x1="30" y1="125" x2="295" y2="125" stroke="#888" stroke-width="1.2"/>
          <line x1="45" y1="18" x2="45" y2="136" stroke="#888" stroke-width="1.2"/>
          <line x1="40" y1="80" x2="50" y2="80" stroke="#888" stroke-width="1"/>
          <line x1="40" y1="35" x2="50" y2="35" stroke="#888" stroke-width="1"/>
          <line x1="45" y1="125" x2="120" y2="80" stroke="#2563eb" stroke-width="2.4"/>
          <line x1="195" y1="80" x2="270" y2="125" stroke="#2563eb" stroke-width="2.4"/>
          <circle cx="45" cy="125" r="3.6" fill="#2563eb"/>
          <circle cx="120" cy="80" r="3.6" fill="#2563eb"/>
          <circle cx="195" cy="80" r="3.6" fill="#2563eb"/>
          <circle cx="270" cy="125" r="3.6" fill="#2563eb"/>
          <text x="41" y="140" font-size="10" fill="#666">0</text>
          <text x="117" y="140" font-size="10" fill="#666">1</text>
          <text x="192" y="140" font-size="10" fill="#666">2</text>
          <text x="267" y="140" font-size="10" fill="#666">3</text>
          <text x="28" y="84" font-size="10" fill="#666">1</text>
          <text x="28" y="39" font-size="10" fill="#666">2</text>
          <text x="138" y="74" font-size="9.5" fill="#64748b">空隙 (1, 2)</text>
        </svg>
      </div></li>
      <li><strong>第 3 问 —— 存在（Possible，2025–26 Q1(d)(iii)）：</strong> 在不连通定义域 $[0, 4] \cup [6, 10]$ 上，$f'(x) \ge 0$ 仅要求在两段连通区间上各自非减。构造函数：
      $$f(x) = \begin{cases} \dfrac{x}{4}, & x \in [0, 4], \\ 0, & x \in [6, 10]. \end{cases}$$
      <em>函数图像（考场必画）：</em> 在 $[0, 4]$ 上为连接 $(0, 0)$ 到 $(4, 1)$ 的斜线段（铺满 $[0, 1]$ 保证满射，且 $f'(x) = \frac{1}{4} \ge 0$），在 $[6, 10]$ 上为水平线段 $y = 0$（$f'(x) = 0 \ge 0$）。因 $4 < 6$ 却有 $f(4) = 1 > 0 = f(6)$，故 $f$ 在全定义域上不是递增函数。
      <div style="text-align:center;margin:8px 0;">
        <svg viewBox="0 0 320 150" width="310" height="145" role="img" aria-label="不连通定义域 [0,4] U [6,10] 上的分段线性函数图像" style="max-width:100%;height:auto;background:rgba(127,127,127,0.05);border:1px solid rgba(127,127,127,0.22);border-radius:8px;">
          <rect x="136" y="25" width="48" height="95" fill="rgba(148,163,184,0.14)"/>
          <line x1="26" y1="120" x2="300" y2="120" stroke="#888" stroke-width="1.2"/>
          <line x1="40" y1="20" x2="40" y2="134" stroke="#888" stroke-width="1.2"/>
          <line x1="35" y1="45" x2="45" y2="45" stroke="#888" stroke-width="1"/>
          <line x1="40" y1="120" x2="136" y2="45" stroke="#16a34a" stroke-width="2.4"/>
          <line x1="184" y1="120" x2="280" y2="120" stroke="#16a34a" stroke-width="2.4"/>
          <circle cx="40" cy="120" r="3.6" fill="#16a34a"/>
          <circle cx="136" cy="45" r="3.6" fill="#16a34a"/>
          <circle cx="184" cy="120" r="3.6" fill="#16a34a"/>
          <circle cx="280" cy="120" r="3.6" fill="#16a34a"/>
          <text x="36" y="136" font-size="10" fill="#666">0</text>
          <text x="133" y="136" font-size="10" fill="#666">4</text>
          <text x="181" y="136" font-size="10" fill="#666">6</text>
          <text x="273" y="136" font-size="10" fill="#666">10</text>
          <text x="24" y="49" font-size="10" fill="#666">1</text>
          <text x="141" y="78" font-size="9.5" fill="#64748b">空隙 (4, 6)</text>
        </svg>
      </div></li>
    </ol>
    <p><strong>方法总结：</strong> 遇到函数存在性构造/反证题时，第一步先看定义域是否连通：连通区间 $[a, b]$ 上若给出 $f'$ 连续，直接用 FTC II + 积分保序界（或旧考纲 MVT）检验像集跨度；不连通并集则利用中间空隙分段构造折线段并务必画出图像。</p>`
  },
  {
    id: "mfc-ch6-q12",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Past Exam · 2018–19 Q7(a) [Legacy Rolle → MVT] & 2023–24 Q3(c) Coercive Stationary Point",
    sourceTagZh: "历年真题 · 2018–19 Q7(a)［旧考纲罗尔推 MVT］与 2023–24 Q3(c) 双端趋于无穷必有驻点",
    questionEn: String.raw`<p><strong>(2018–19 J1RAC Final Exam Q7(a) [4 marks, Legacy Enrichment] &amp; 2023–24 J1RA Final Exam Q3(c) [3 marks])</strong></p>
    <ol>
      <li><strong>[Legacy 2018–26 J1RAC/J1RA Enrichment]</strong> State <strong>Rolle's Theorem</strong> (including all hypotheses), and assuming Rolle's Theorem, derive the <strong>Mean Value Theorem</strong> for a function $f$ continuous on $[a, b]$ and differentiable on $(a, b)$.</li>
      <li>Prove that if $f : \mathbb{R} \to \mathbb{R}$ is continuously differentiable and satisfies
      $$\lim_{x\to +\infty} f(x) = +\infty \qquad \text{and} \qquad \lim_{x\to -\infty} f(x) = +\infty,$$
      then there exists $y \in \mathbb{R}$ such that $f'(y) = 0$.</li>
    </ol>`,
    questionZh: String.raw`<p><strong>（2018–19 Q7(a) [4 分，旧考纲拓展] &amp; 2023–24 Q3(c) [3 分] 期末证明真题）</strong></p>
    <ol>
      <li><strong>［2018–26 旧考纲 J1RAC/J1RA 拓展］</strong>完整叙述<strong>罗尔定理（Rolle's Theorem）</strong>（须写全所有前提条件），并在假定罗尔定理成立的前提下，推证<strong>拉格朗日中值定理（Mean Value Theorem）</strong>。</li>
      <li>证明：若函数 $f : \mathbb{R} \to \mathbb{R}$ 连续可导，且满足
      $$\lim_{x\to +\infty} f(x) = +\infty \qquad \text{以及} \qquad \lim_{x\to -\infty} f(x) = +\infty,$$
      则必存在 $y \in \mathbb{R}$ 使得 $f'(y) = 0$。</li>
    </ol>`,
    hintEn: String.raw`In (1), subtract the equation of the secant line through $(a, f(a))$ and $(b, f(b))$ from $f(x)$ to build an auxiliary function $h(x)$ whose values at $a$ and $b$ agree. In (2), use the infinite limits at $\pm\infty$ to trap $f(0)$ strictly below $f(\pm R)$ on a large closed interval $[-R, R]$, then combine EVT (Theorem 3.26) with Fermat's Theorem (Theorem 6.5).`,
    hintZh: String.raw`第 (1) 问用原函数 $f(x)$ 减去连接 $(a, f(a))$ 与 $(b, f(b))$ 的割线线性函数构造辅助函数 $h(x)$，使其在 $a, b$ 两端点处函数值相等；第 (2) 问利用 $\pm\infty$ 极限性质选取足够大的闭区间 $[-R, R]$ 使两端点函数值严格大于 $f(0)$，再联合应用最值定理（定理 3.26）与费马定理（定理 6.5）。`,
    answerShortEn: String.raw`(1) Apply Rolle's Theorem to $h(x) = f(x) - f(a) - \frac{f(b)-f(a)}{b-a}(x-a)$; (2) On $[-R, R]$ where $f(\pm R) > f(0)$, EVT gives a minimum at an interior point $y \in (-R, R)$, where Fermat gives $f'(y) = 0$.`,
    answerShortZh: String.raw`(1) 对辅助函数 $h(x) = f(x) - f(a) - \frac{f(b)-f(a)}{b-a}(x-a)$ 应用罗尔定理；(2) 取 $R > 0$ 使 $f(\pm R) > f(0)$，由最值定理知 $[-R, R]$ 上的最小值必取在内点 $y \in (-R, R)$，由费马定理得 $f'(y) = 0$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Tilt $f(x)$ by subtracting its secant line to reduce MVT to Rolle's Theorem in (1), and truncate $\mathbb{R}$ to a compact interval $[-R, R]$ where endpoints exceed $f(0)$ so the minimum is forced into the interior $(-R, R)$ in (2).</p>
    <ol>
      <li><strong>[Legacy J1RAC/J1RA Enrichment] Statement of Rolle's Theorem &amp; Derivation of MVT (2018–19 Q7(a) [4 marks]):</strong>
        <ul>
          <li><em>Rolle's Theorem:</em> Let $a < b$ and let $h : [a, b] \to \mathbb{R}$ be <em>continuous on the closed interval $[a, b]$</em> and <em>differentiable on the open interval $(a, b)$</em>. If $h(a) = h(b)$, then there exists $\xi \in (a, b)$ such that $h'(\xi) = 0$.</li>
          <li><em>Derivation of MVT:</em> Let $f : [a, b] \to \mathbb{R}$ be continuous on $[a, b]$ and differentiable on $(a, b)$, and define $h : [a, b] \to \mathbb{R}$ by
          $$h(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}(x - a).$$
          As a difference of $f$ and a linear polynomial, $h$ is continuous on $[a, b]$ and differentiable on $(a, b)$ with $h'(x) = f'(x) - \frac{f(b) - f(a)}{b - a}$. Moreover, $h(a) = 0$ and $h(b) = f(b) - f(a) - (f(b) - f(a)) = 0$, so $h(a) = h(b)$. By Rolle's Theorem, there exists $\xi \in (a, b)$ with $h'(\xi) = 0$, i.e. $f'(\xi) = \frac{f(b) - f(a)}{b - a}$. $\square$</li>
        </ul>
      </li>
      <li><strong>Existence of a stationary point $f'(y) = 0$ (2023–24 Q3(c) [3 marks]):</strong>
        <ul>
          <li><em>Method 1 ([2026–27 In-Syllabus Proof: EVT Theorem 3.26 + Fermat's Theorem 6.5] — works even without continuity of $f'$):</em> Since $\lim_{x\to \pm\infty} f(x) = +\infty$, taking $M = f(0) + 1 > f(0)$, Definition 3.35 yields $R > 0$ such that $f(x) > f(0) + 1$ whenever $|x| \ge R$. In particular, $0 \in (-R, R)$ and $f(-R) > f(0),\ f(R) > f(0)$. Since $f$ is continuous on $[-R, R]$, by the <strong>Extreme Value Theorem (Theorem 3.26)</strong> $f$ attains its minimum on $[-R, R]$ at some $y \in [-R, R]$. Because $f(y) \le f(0) < \min\{f(-R), f(R)\}$, $y \neq \pm R$, so $y \in (-R, R)$. By <strong>Fermat's Theorem (Theorem 6.5)</strong>, $f'(y) = 0$. $\square$</li>
          <li><em>Method 2 ([Legacy J1RA Proof: MVT + IVT on $f'$]):</em> Pick $x_1 < 0 < x_2$ with $f(x_1) > f(0)$ and $f(x_2) > f(0)$. By MVT on $[x_1, 0]$ and $[0, x_2]$, there exist $a \in (x_1, 0)$ with $f'(a) = \frac{f(0) - f(x_1)}{0 - x_1} < 0$ and $b \in (0, x_2)$ with $f'(b) = \frac{f(x_2) - f(0)}{x_2 - 0} > 0$. Since $f'$ is continuous on $[a, b]$, the Intermediate Value Theorem (IVT) yields $y \in (a, b)$ with $f'(y) = 0$. $\square$</li>
        </ul>
      </li>
    </ol>
    <p><strong>Method Summary:</strong> To find an interior stationary point on an unbounded domain $\mathbb{R}$ within the 2026–27 syllabus, use asymptotic growth to fence off a closed bounded interval $[-R, R]$ whose endpoint values beat an interior sample value $f(0)$, then invoke EVT (Theorem 3.26) + Fermat's Theorem (Theorem 6.5).</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (1) 问通过减去割线方程将一般斜弦拉平为水平弦从而化归罗尔定理；第 (2) 问利用无穷远极限截取有界闭区间 $[-R, R]$ 使端点值高于 $f(0)$，迫使闭区间最小值落入开区间内部。</p>
    <ol>
      <li><strong>［旧考纲 J1RAC/J1RA 拓展］罗尔定理叙述与拉格朗日中值定理（MVT）推导（2018–19 Q7(a) [4 分]）：</strong>
        <ul>
          <li><em>罗尔定理：</em> 设函数 $h : [a, b] \to \mathbb{R}$（$a < b$）满足：① 在<strong>闭区间 $[a, b]$ 上连续</strong>；② 在<strong>开区间 $(a, b)$ 上可导</strong>；③ 端点函数值相等 $h(a) = h(b)$。则至少存在一点 $\xi \in (a, b)$ 使得 $h'(\xi) = 0$。</li>
          <li><em>推导拉格朗日中值定理（MVT）：</em> 设 $f$ 在 $[a, b]$ 上连续、在 $(a, b)$ 上可导，构造减去割线方程的辅助函数：
          $$h(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}(x - a).$$
          则 $h$ 在 $[a, b]$ 上连续、在 $(a, b)$ 上可导，导数为 $h'(x) = f'(x) - \frac{f(b)-f(a)}{b-a}$，且端点满足 $h(a) = 0 = h(b)$。由罗尔定理知存在 $\xi \in (a, b)$ 使 $h'(\xi) = 0$，即 $f'(\xi) = \frac{f(b) - f(a)}{b - a}$。 $\square$</li>
        </ul>
      </li>
      <li><strong>证明双端趋于 $+\infty$ 的连续可导函数必有驻点（2023–24 Q3(c) [3 分]，现行考纲与旧考纲双证法）：</strong>
        <ul>
          <li><em>证法一（［2026–27 现行考纲证法：最值定理 EVT 定理 3.26 + 费马定理 6.5］，甚至无需用到 $f'$ 连续）：</em> 因 $\lim_{x\to\pm\infty} f(x) = +\infty$，对阈值 $M = f(0) + 1$，由定义 3.35 存在 $R > 0$ 使当 $|x| \ge R$ 时恒有 $f(x) > f(0) + 1$（特别地 $f(-R) > f(0)$ 且 $f(R) > f(0)$）。因 $f$ 在有界闭区间 $[-R, R]$ 上连续，由<strong>最值定理（定理 3.26）</strong>知 $f$ 在 $[-R, R]$ 上取到最小值 $f(y)$。由 $f(y) \le f(0) < \min\{f(-R), f(R)\}$ 知最小值点 $y \neq \pm R$，故 $y \in (-R, R)$ 为开区间内点，由<strong>费马定理（定理 6.5）</strong>得 $f'(y) = 0$。 $\square$</li>
          <li><em>证法二（［旧考纲 J1RA 证法：拉格朗日中值定理 MVT + 导函数介值定理 IVT］）：</em> 取 $x_1 < 0 < x_2$ 使 $f(x_1) > f(0)$ 且 $f(x_2) > f(0)$。在 $[x_1, 0]$ 与 $[0, x_2]$ 上分别应用 MVT，得存在 $a \in (x_1, 0)$ 使 $f'(a) = \frac{f(0)-f(x_1)}{0-x_1} < 0$，且存在 $b \in (0, x_2)$ 使 $f'(b) = \frac{f(x_2)-f(0)}{x_2-0} > 0$。因题设 $f'$ 连续，在 $[a, b]$ 上对 $f'$ 应用介值定理（IVT），即存在 $y \in (a, b)$ 使 $f'(y) = 0$。 $\square$</li>
        </ul>
      </li>
    </ol>
    <p><strong>方法总结：</strong> 在现行 2026–27 考纲下证明无界全实轴上驻点存在的核心手法是“截断紧化”——利用无穷远性态构造有界闭区间 $[-R, R]$ 排除端点取最值的可能，再联用定理 3.26（EVT）与定理 6.5（费马定理）。</p>`
  }
];

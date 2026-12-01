/* Course: mfc | ch10_antiderivatives.js — Week 4 (Sections 10.1–10.4, Lecture Notes pp. 108–119 / PDF pp. 114–125 & Week 4 Seminar 1 Slides 1–4 + Seminar 2 Slide 1) */
CourseHub.data("mfc").ch10 = {
  id: "ch10",
  number: "Chapter 10 · Week 4",
  titleEn: "Antiderivatives and Integration Methods",
  titleZh: "第 10 章：原函数、换元法、分部积分与有理函数部分分式",
  subtitleEn: "Indefinite integrals on connected intervals vs. disconnected domains, the eight elementary primitives, signed substitution without injectivity (Theorem 10.2), integration by parts & truncated improper limits (Theorem 10.8), polynomial long division, real partial fractions, and the ban on crossing poles (Theorem 10.22 & Example 10.23).",
  subtitleZh: "连通开区间上的原函数族与不连通域双常数警示、八大基本原函数与适用定义域、不要求单射的带号换元定理（定理 10.2）与同步变限、分部积分定理（定理 10.8）与反常积分先截断后取极限、有理函数多项式长除与实部分分式分解、以及严禁跨极点代值的红线（定理 10.22 与例 10.23）。",
  examWeight: "高频计算与概念必考 · Official Week 4 Seminar 1 (Slides 1–4) & Seminar 2 (Slide 1) 核心研讨 · 贯穿 2018–2026 八届真题的核心积分方法库",
  keyTakeaways: [
    {
      en: String.raw`On a single nonempty open interval $I$, any two antiderivatives of $f$ differ by one constant, written $\int f(x)\,dx = F(x) + C$ (Def. 10.1). On a disconnected domain such as $\mathbb{R} \setminus \{0\} = (-\infty, 0) \cup (0, \infty)$, primitives of $1/x$ take independent constants $C_+$ on $(0, \infty)$ and $C_-$ on $(-\infty, 0)$, and never permit crossing $x = 0$ in a definite integral.`,
      zh: String.raw`在单个非空连通开区间 $I$ 上，$f$ 的任意两个原函数仅相差一个常数，记为 $\int f(x)\,dx = F(x) + C$（定义 10.1）。但在 $\mathbb{R}\setminus\{0\} = (-\infty, 0) \cup (0, \infty)$ 等不连通定义域上，$1/x$ 在正负两支上的常数 $C_+, C_-$ 彼此独立，且任何原函数公式都绝不允许跨奇点做定积分端点相减。`
    },
    {
      en: String.raw`Substitution (Thm. 10.2): $\int_a^b f(x)\,dx = \int_\alpha^\beta f(t(y))t'(y)\,dy$ carries the signed factor $t'(y)$ (never $|t'(y)|$) and requires neither monotonicity nor injectivity of $t$ or $g$. In $\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$, always transform the integration bounds immediately when switching variables.`,
      zh: String.raw`换元积分定理（定理 10.2）：$\int_a^b f(x)\,dx = \int_\alpha^\beta f(t(y))t'(y)\,dy$ 乘的是带正负号的导数因子 $t'(y)$（绝非 $|t'(y)|$），且不要求 $t$ 或 $g$ 单调或单射。计算定积分 $\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$ 时，一旦换为新变量 $u$，上下限必须同步变为 $g(a)$ 与 $g(b)$。`
    },
    {
      en: String.raw`Integration by Parts (Thm. 10.8): $\int_a^b u(x)v'(x)\,dx = [u(x)v(x)]_a^b - \int_a^b u'(x)v(x)\,dx$ reverses the Product Rule. Differentiate polynomials (against $e^{\alpha x}, \sin, \cos$) or logarithms/inverse trig (using implicit factor $v' = 1$ or polynomial $v' = x^k$), apply parts twice to solve cyclically for $\int e^{ax}\cos bx\,dx$, and inside improper integrals always truncate to $[0, R]$ or $[\varepsilon, b]$ before taking boundary limits.`,
      zh: String.raw`分部积分定理（定理 10.8）：$\int_a^b u(x)v'(x)\,dx = [u(x)v(x)]_a^b - \int_a^b u'(x)v(x)\,dx$ 是乘积求导法则的逆运算。面对多项式乘指数/三角时对多项式求导降次，面对对数/反三角时优先对对数或反三角求导消去超越函数，面对 $e^{ax}\cos bx$ 用两次同向分部积分移项回代；反常积分中必须先在有限闭区间 $[0, R]$ 或 $[\varepsilon, b]$ 上分部积分，再用洛必达法则严格求边界极限。`
    },
    {
      en: String.raw`Rational Functions (Def. 10.17 & Fig. 10.1): Record the natural domain $\{Q \neq 0\}$ first; if $\deg P \ge \deg Q$ (an improper rational fraction — distinct from an improper integral!), perform polynomial long division before partial fractions; include all powers $1 \le k \le m$ for $(x - r)^m$ and $(x^2 + bx + c)^m$ ($b^2 - 4c < 0$), and complete the square to split $\frac{Bx + C}{x^2 + bx + c}$ into a logarithm plus an arctangent.`,
      zh: String.raw`有理函数积分七步法（定义 10.17 与图 10.1）：先写出原分母非零的自然定义域 $\{Q \neq 0\}$；若 $\deg P \ge \deg Q$（假分式 improper fraction，切勿与反常积分 improper integral 混淆！），必须先做多项式长除法化为整式加真分式；重因式 $(x-r)^m$ 与不可约二次因式 $(x^2+bx+c)^m$（$b^2-4c<0$）须写全 $1$ 至 $m$ 的每一阶幂，并通过配方拆出对数项与反正切项。`
    },
    {
      en: String.raw`2018–2026 Examiner Feedback Essentials: Never omit $+C$ in indefinite integrals; verify partial fractions by recombining numerators and check primitives by differentiating; and distinguish non-removable poles such as $\frac{1}{x-1}$ (divergent on $[0, 2]$, Ex. 10.23) from removable discontinuities such as $\frac{x^2 - 1}{x - 1}$ ($x \neq 1$, Exer. 10.25).`,
      zh: String.raw`2018–2026 考官反馈核心习惯：求不定积分切勿漏写任意常数 $+C$；部分分式求出系数后务必通分验算，原函数求出后养成求导验算习惯；严格区分不可去极点 $\frac{1}{x-1}$（在 $[0,2]$ 上发散，例 10.23）与可去间断点 $\frac{x^2-1}{x-1}$（$x \neq 1$，习题 10.25 连续延拓 $\widetilde{f}$）。`
    }
  ],
  sections: [
    {
      id: "10.1",
      titleEn: "10.1 Antiderivatives, Interval Uniqueness & Elementary Primitives",
      titleZh: "10.1 原函数、连通区间唯一性与基本原函数表",
      intuition: {
        en: String.raw`<p>Differentiation is a forward mechanical recipe: once you know the Product, Quotient, and Chain Rules from Chapter 4, you can differentiate almost any elementary expression line by line. Integration asks the reverse question: given a velocity profile $f(x)$, can we reconstruct a position function $F(x)$ satisfying $F'(x) = f(x)$? Even a tiny change in the integrand—such as passing from $2x e^{x^2}$ to $e^{x^2}$—turns a one-line primitive into a function with no elementary formula at all.</p>
        <p>Before reading the formal definition, test your intuition: if $F'(x) = 1/x$ at every nonzero real number $x \in \mathbb{R} \setminus \{0\}$, must $F(x)$ equal $\log|x| + C$ for a <strong>single</strong> constant $C$ across both negative and positive $x$? Picture two separate islands $(-\infty, 0)$ and $(0, \infty)$ split by an impassable canyon at $x = 0$: knowing the slope at every point on each island fixes the height profile up to a vertical shift on <em>that</em> island, leaving the two sea-level offsets $C_-$ and $C_+$ completely independent.</p>`,
        zh: String.raw`<p>求导是一套正向机械化流程：掌握第 4 章的乘积、商与链式法则后，几乎所有初等表达式都能按部就班算出导数。而求原函数（逆向求导）恰如已知瞬时速度 $f(x)$ 反推位移曲线 $F(x)$ 使 $F'(x) = f(x)$——被积函数哪怕只改动一个因子（如从 $2x e^{x^2}$ 变成 $e^{x^2}$），难度就会从口算一跃变成不存在初等原函数。</p>
        <p>动笔看定义前不妨先猜一猜：若函数 $F$ 在整个非零实数集 $\mathbb{R} \setminus \{0\}$ 上处处满足 $F'(x) = 1/x$，它一定能写成带<strong>同一个常数</strong> $C$ 的 $\log|x| + C$ 吗？不妨把 $(-\infty, 0)$ 与 $(0, \infty)$ 想象成被 $x = 0$ 深渊隔开的两座孤岛：已知每座岛上各点的坡度只能把该岛地形锁定到“相差一个整体海拔平移”，而左右两座孤岛的基准海拔 $C_-$ 与 $C_+$ 完全可以各自独立选取。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 10.1 & Equation (10.1) — Indefinite Integrals, Interval Uniqueness & Disconnected Domains (pp. 108–109)",
          labelZh: "定义 10.1 与式 (10.1) —— 开区间上的不定积分、连通区间唯一性与不连通域双常数警示（讲义 pp. 108–109）",
          contentEn: String.raw`<p>Let $I \subseteq \mathbb{R}$ be a nonempty open interval and let $f : I \to \mathbb{R}$. Recall from Chapter 9 (Definition 9.2) that an <strong>antiderivative</strong> (or <em>primitive</em>, 原函数) of $f$ on $I$ is a differentiable function $F : I \to \mathbb{R}$ satisfying $F'(x) = f(x)$ for all $x \in I$. In Definition 10.1 (Notes p. 108), when such an $F$ is known, the <strong>indefinite integral</strong> (不定积分) notation represents the entire family of primitives on $I$:</p>
          $$\int f(x)\,dx = F(x) + C, \qquad C \in \mathbb{R}.$$
          <ul>
            <li><strong>Uniqueness on a Connected Interval (Notes p. 108, stated without proof):</strong> Any two antiderivatives $F, G$ of the same function $f$ on a <em>single interval</em> $I$ differ by a single constant ($F(x) - G(x) = C$ for all $x \in I$, a consequence of the Mean Value Theorem applied to $(F - G)' = 0$ on $I$).</li>
            <li><strong>Counterexample on Disconnected Domains ($\mathbb{R} \setminus \{0\}$, Notes p. 108):</strong> When a domain splits into separate interval components such as $\mathbb{R} \setminus \{0\} = (-\infty, 0) \cup (0, \infty)$, the constants on different components are independent. Every antiderivative of $1/x$ on $\mathbb{R} \setminus \{0\}$ has the two-parameter form
            $$F(x) = \begin{cases} \log x + C_+, & x > 0, \\ \log(-x) + C_-, & x < 0, \end{cases} \qquad C_+, C_- \in \mathbb{R},$$
            with <em>no requirement</em> that $C_+ = C_-$. Thus $\int \frac{1}{x}\,dx = \log|x| + C$ in this course is always understood on <strong>one single interval</strong> inside the integrand's domain.</li>
            <li><strong>Newton–Leibniz Evaluation &amp; Orientation Conventions (Equation 10.1, pp. 108–109):</strong> If $f$ is continuous on $[a, b]$, and $F$ is continuous on $[a, b]$, differentiable on $(a, b)$, and satisfies $F' = f$ on $(a, b)$, then FTC Part II gives
            $$\int_a^b f(x)\,dx = F(b) - F(a) =: [F(x)]_a^b, \qquad \text{with } \int_b^a f(x)\,dx = -\int_a^b f(x)\,dx \text{ and } \int_a^a f(x)\,dx = 0. \tag{10.1}$$</li>
          </ul>`,
          contentZh: String.raw`<p>设 $I \subseteq \mathbb{R}$ 为非空开区间，$f : I \to \mathbb{R}$。回顾第 9 章（定义 9.2），若可导函数 $F : I \to \mathbb{R}$ 对一切 $x \in I$ 满足 $F'(x) = f(x)$，则称 $F$ 为 $f$ 在 $I$ 上的一个<strong>原函数（antiderivative / primitive）</strong>。按定义 10.1（讲义 p. 108），记号<strong>不定积分（indefinite integral）</strong>表示 $f$ 在开区间 $I$ 上的全体原函数族：</p>
          $$\int f(x)\,dx = F(x) + C, \qquad C \in \mathbb{R}.$$
          <ul>
            <li><strong>单个连通区间上的唯一性（讲义 p. 108，陈述不证）：</strong> 同一个函数在<strong>单个区间</strong> $I$ 上的任意两个原函数 $F, G$ 必相差同一个常数（即对一切 $x \in I$ 有 $F(x) - G(x) = C$；本质源于在连通区间 $I$ 上对 $(F - G)' = 0$ 应用拉格朗日中值定理）。</li>
            <li><strong>不连通定义域反例（$\mathbb{R} \setminus \{0\}$，讲义 p. 108）：</strong> 若定义域由多个互不相交的区间组成（如 $\mathbb{R} \setminus \{0\} = (-\infty, 0) \cup (0, \infty)$），不同连通分支上的常数彼此独立！$1/x$ 在 $\mathbb{R} \setminus \{0\}$ 上的最一般原函数含有<strong>两个独立常数</strong>：
            $$F(x) = \begin{cases} \log x + C_+, & x > 0, \\ \log(-x) + C_-, & x < 0, \end{cases} \qquad C_+, C_- \in \mathbb{R},$$
            完全不要求 $C_+ = C_-$。因此，讲义中简记 $\int \frac{1}{x}\,dx = \log|x| + C$ 时，始终默认是在定义域内的<em>某一个连通子区间</em>（$(0, \infty)$ 或 $(-\infty, 0)$）上运算。</li>
            <li><strong>牛顿–莱布尼茨公式与定向上下限约定（式 10.1，讲义 pp. 108–109）：</strong> 若 $f$ 在 $[a, b]$ 上连续，$F$ 在 $[a, b]$ 上连续、在 $(a, b)$ 上可导且满足 $F' = f$，则微积分基本定理第二部分（FTC Part II）给出：
            $$\int_a^b f(x)\,dx = F(b) - F(a) =: [F(x)]_a^b, \qquad \text{并约定 } \int_b^a f(x)\,dx = -\int_a^b f(x)\,dx,\quad \int_a^a f(x)\,dx = 0. \tag{10.1}$$</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Why Interval $I$ Matters &amp; Examiner Feedback Warning:</strong> Requiring $I$ to be a connected interval prevents jumps in the integration constant across gaps in the domain, and reminds you that Equation (10.1) fails whenever $[a, b]$ contains a singularity. In <strong>2021–22 Q3(b) &amp; 2024–25 Q3(a)–(d)</strong>, official Examiner Feedback repeatedly flagged that candidates lost marks on straightforward indefinite integrals simply by forgetting to write $+ C$ ($C \in \mathbb{R}$).</p>`,
          noteZh: String.raw`<p><strong>为什么必须限定连通区间 $I$ &amp; 考官扣分高频警示：</strong> 限定单个开区间 $I$ 一方面排除了跨定义域断点时常数跳变的歧义，另一方面提醒我们当 $[a, b]$ 内部含无定义奇点时绝不可套用式 (10.1)。在 <strong>2021–22 Q3(b) 与 2024–25 Q3(a)–(d)</strong> 官方考官 Feedback 中，阅卷人连续点名批评考生因漏写任意常数 $+ C$ 而白白丢分。</p>`
        },
        {
          type: "theorem",
          labelEn: "Elementary Primitives Table & Domain Guards (Lecture Notes p. 109)",
          labelZh: "八大基本原函数标准表与适用定义域守恒（讲义 p. 109）",
          contentEn: String.raw`<p>Reversing the standard derivatives from Chapters 4 and 5 produces the eight foundational indefinite integrals in Lecture Notes p. 109 ($C \in \mathbb{R}$ is an arbitrary constant, $p \in \mathbb{R}$ is a real exponent, and $\log$ denotes the natural logarithm):</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>Integrand $f(x)$</th>
                <th>Indefinite Integral $\int f(x)\,dx$</th>
                <th>Domain for the Formula (Single Interval Inside)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$x^p,\quad p \neq -1$</td>
                <td>$\dfrac{x^{p+1}}{p+1} + C$</td>
                <td>$x > 0$ for arbitrary real $p$ (all $x \in \mathbb{R}$ if $p \in \mathbb{N}$; $x \neq 0$ if $p \in \mathbb{Z},\ p \le -2$)</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{x}$</td>
                <td>$\log|x| + C$</td>
                <td>$x \neq 0$ (i.e. on $(0, \infty)$ or on $(-\infty, 0)$ separately)</td>
              </tr>
              <tr>
                <td>$e^x$</td>
                <td>$e^x + C$</td>
                <td>$x \in \mathbb{R}$</td>
              </tr>
              <tr>
                <td>$\cos x$</td>
                <td>$\sin x + C$</td>
                <td>$x \in \mathbb{R}$</td>
              </tr>
              <tr>
                <td>$\sin x$</td>
                <td>$-\cos x + C$</td>
                <td>$x \in \mathbb{R}$</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{1 + x^2}$</td>
                <td>$\arctan x + C$</td>
                <td>$x \in \mathbb{R}$</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{\sqrt{1 - x^2}}$</td>
                <td>$\arcsin x + C$</td>
                <td>$-1 < x < 1$</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{\cos^2 x}$ ($= \sec^2 x$)</td>
                <td>$\tan x + C$</td>
                <td>$\cos x \neq 0$ (any single open interval $\big(-\frac{\pi}{2}+k\pi,\, \frac{\pi}{2}+k\pi\big)$, $k \in \mathbb{Z}$)</td>
              </tr>
            </tbody>
          </table>
          <p><strong>Critical Remarks (Notes p. 109):</strong> Every integration technique in Chapters 10–11 ultimately reduces an unfamiliar integral to a linear combination of entries in this table. None of these formulas defines a value at a singularity (such as $x = 0$ for $\log|x|$ or $x = \pm\pi/2$ for $\tan x$), and none permits crossing a singularity in a definite integral without taking improper limits.</p>`,
          contentZh: String.raw`<p>将第 4–5 章的基本导数公式逆向改写，即得讲义 p. 109 的八大基本原函数标准表（其中 $C \in \mathbb{R}$ 为任意实常数，$p \in \mathbb{R}$ 为实指数，全课程以 $\log$ 表示自然对数）：</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>被积函数 $f(x)$</th>
                <th>不定积分 $\int f(x)\,dx$</th>
                <th>公式适用定义域（取其内单个开区间）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$x^p,\quad p \neq -1$</td>
                <td>$\dfrac{x^{p+1}}{p+1} + C$</td>
                <td>一般实指数 $p$ 取 $x > 0$（非负整数 $p \in \mathbb{N}$ 为 $\mathbb{R}$；负整数 $p \le -2$ 为 $x \neq 0$）</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{x}$</td>
                <td>$\log|x| + C$</td>
                <td>$x \neq 0$（分别在 $(0, \infty)$ 或 $(-\infty, 0)$ 上适用）</td>
              </tr>
              <tr>
                <td>$e^x$</td>
                <td>$e^x + C$</td>
                <td>$x \in \mathbb{R}$</td>
              </tr>
              <tr>
                <td>$\cos x$</td>
                <td>$\sin x + C$</td>
                <td>$x \in \mathbb{R}$</td>
              </tr>
              <tr>
                <td>$\sin x$</td>
                <td>$-\cos x + C$</td>
                <td>$x \in \mathbb{R}$</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{1 + x^2}$</td>
                <td>$\arctan x + C$</td>
                <td>$x \in \mathbb{R}$</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{\sqrt{1 - x^2}}$</td>
                <td>$\arcsin x + C$</td>
                <td>$-1 < x < 1$</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{\cos^2 x}$（即 $\sec^2 x$）</td>
                <td>$\tan x + C$</td>
                <td>$\cos x \neq 0$（任取单个开区间 $\big(-\frac{\pi}{2}+k\pi,\, \frac{\pi}{2}+k\pi\big),\ k \in \mathbb{Z}$）</td>
              </tr>
            </tbody>
          </table>
          <p><strong>适用范围关键说明（讲义 p. 109）：</strong> 第 10–11 章所有积分技巧的终极目标，都是将陌生积分化归为上表八项的线性组合。表中任何公式都不会消除原函数的奇点（例如 $\log|x|$ 在 $x = 0$ 处仍无定义），也绝不允许未经反常极限检验直接跨越奇点代值。</p>`,
          noteEn: String.raw`<p><strong>Sign &amp; Verification Check:</strong> Students frequently flip signs between differentiation and integration—writing $+\cos x$ for $\int \sin x\,dx$ or forgetting $(\arctan x)' = \frac{1}{1+x^2}$ (flagged in <strong>2018–19 Q6 Examiner Feedback</strong>). Differentiating your final answer takes five seconds and catches every sign or constant-factor mistake immediately.</p>`,
          noteZh: String.raw`<p><strong>正负号易混点与五秒求导验算法：</strong> 考场上最易混淆求导与积分的正负号（如把 $\int \sin x\,dx$ 误写为 $+\cos x + C$，或忘掉 $(\arctan x)' = \frac{1}{1+x^2}$，见 <strong>2018–19 Q6 考官 Feedback</strong>）。算出任何不定积分后，立刻顺手求一次导核对是否还原被积函数，能在五秒内拦截几乎所有符号与系数失误。</p>`,
          proofEn: String.raw`<p><strong>Verification of the Power Primitive ($p \neq -1$) &amp; Two-Sided Derivative of $\log|x|$ (Lecture Notes p. 109):</strong></p>
          <ol>
            <li><strong>Power rule for $p \neq -1$:</strong> When $p \neq -1$, the denominator $p + 1$ is nonzero. On $(0, \infty)$ for general real $p \in \mathbb{R}$ (and on $\mathbb{R}$ for $p \in \mathbb{N}$, or on $\mathbb{R} \setminus \{0\}$ for negative integers $p \le -2$), the differentiation power rule (Example 5.20 / Theorem 4.12) gives
            $$\frac{d}{dx}\left(\frac{x^{p+1}}{p + 1}\right) = \frac{(p + 1)x^p}{p + 1} = x^p.$$
            When $p = -1$, the expression $\frac{x^{p+1}}{p+1}$ fails because $p + 1 = 0$ causes division by zero; that missing exponent $x^{-1} = 1/x$ is filled precisely by $\log|x|$.</li>
            <li><strong>Positive branch ($x > 0$) of $\log|x|$:</strong> For $x \in (0, \infty)$, $|x| = x$, so $\log|x| = \log x$. By Example 5.3, $\frac{d}{dx}\log|x| = \frac{d}{dx}\log x = \frac{1}{x}$.</li>
            <li><strong>Negative branch ($x < 0$) of $\log|x|$ via the Chain Rule:</strong> For $x \in (-\infty, 0)$, we have $|x| = -x > 0$, so $\log|x| = \log(-x)$ is a composition of $\log u$ ($u > 0$) with $u(x) = -x$. Applying the Chain Rule (Theorem 4.21) yields
            $$\frac{d}{dx}\log|x| = \frac{d}{dx}\log(-x) = \frac{1}{-x}\cdot \frac{d}{dx}(-x) = \frac{-1}{-x} = \frac{1}{x}.$$
            Thus $\frac{d}{dx}\log|x| = \frac{1}{x}$ holds on $(0, \infty)$ and on $(-\infty, 0)$ separately, while $x = 0$ remains excluded from the domain. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>幂函数原函数公式（$p \neq -1$）与 $\log|x|$ 分侧链式法则求导验证（讲义 p. 109）：</strong></p>
          <ol>
            <li><strong>幂函数法则验证（$p \neq -1$）：</strong> 当 $p \neq -1$ 时，分母 $p + 1 \neq 0$。在相应可导域（一般实数 $p$ 取 $(0, \infty)$，非负整数 $p \in \mathbb{N}$ 取 $\mathbb{R}$，负整数 $p \le -2$ 取 $\mathbb{R}\setminus\{0\}$）上，由实幂求导法则（例 5.20 / 定理 4.12）得：
            $$\frac{d}{dx}\left(\frac{x^{p+1}}{p + 1}\right) = \frac{(p + 1)x^p}{p + 1} = x^p.$$
            而当 $p = -1$ 时分母 $p + 1 = 0$ 无意义，这一缺口恰好由对数原函数 $\log|x|$ 补齐。</li>
            <li><strong>正半轴分支（$x > 0$）：</strong> 当 $x \in (0, \infty)$ 时 $|x| = x$，故 $\log|x| = \log x$，由例 5.3 直接得 $\frac{d}{dx}\log|x| = \frac{1}{x}$。</li>
            <li><strong>负半轴分支（$x < 0$）链式法则验证：</strong> 当 $x \in (-\infty, 0)$ 时 $|x| = -x > 0$，此时 $\log|x| = \log(-x)$ 是外层 $\log u\ (u > 0)$ 与内层 $u(x) = -x$ 的复合函数。由链式法则（定理 4.21）得：
            $$\frac{d}{dx}\log|x| = \frac{d}{dx}\log(-x) = \frac{1}{-x}\cdot (-1) = \frac{1}{x}.$$
            可见绝对值符号只是将 $x > 0$ 与 $x < 0$ 两侧的原函数统一简记，绝不代表在 $x = 0$ 处赋予了对数定义。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "10.2",
      titleEn: "10.2 Substitution, Signed Differentials & Transforming Bounds",
      titleZh: "10.2 换元积分法、带号微分记账与定积分同步变限",
      intuition: {
        en: String.raw`<p>Compare two deceptively similar integrals: $\int 2x e^{x^2}\,dx$ and $\int e^{x^2}\,dx$. The first collapses in one step to $e^{x^2} + C$ because the factor $2x$ is the exact derivative of the inner function $g(x) = x^2$ left behind by the Chain Rule $\frac{d}{dx}F(g(x)) = F'(g(x))g'(x)$, whereas the second lacks that derivative footprint and has no elementary antiderivative (Chapter 12, Example 12.1).</p>
        <p>What happens to definite bounds when we change variables via $x = t(y)$? Think of $t(y)$ as re-marking the coordinates along an oriented road: if $y$ runs from $\alpha$ to $\beta$ while $x = t(y)$ runs backwards ($t'(y) < 0$), the negative sign of $t'(y)$ and the reversed endpoint order $a = t(\alpha) > t(\beta) = b$ cancel each other automatically—which is why Theorem 10.2 uses $t'(y)$ <em>with its sign</em>, never $|t'(y)|$. Before reading Theorem 10.2, ask yourself: does $u = x^2$ fail on $[-1, 1]$ just because $x^2$ is not one-to-one?</p>`,
        zh: String.raw`<p>对比两个外貌极像的不定积分：$\int 2x e^{x^2}\,dx$ 与 $\int e^{x^2}\,dx$。前者一步就能写出 $e^{x^2} + C$，因为乘在旁边的 $2x$ 恰好是链式法则 $\frac{d}{dx}F(g(x)) = F'(g(x))g'(x)$ 留下的“内层导数脚印”；而后者缺少这个导数因子，甚至根本没有初等原函数（第 12 章例 12.1）。</p>
        <p>在定积分中令 $x = t(y)$ 换元时，相当于换了一把重标刻度的有向标尺：即便新变量从 $\alpha$ 走到 $\beta$ 时旧坐标反向减小（$t'(y) < 0$），导数因子 $t'(y)$ 自带的负号也会与翻转后的上下限 $a = t(\alpha) > t(\beta) = b$ 自动抵消——这就是为什么一维换元定理乘的是<strong>带正负号的 $t'(y)$</strong>，绝不加绝对值！往下读之前先想一想：在 $[-1, 1]$ 上非单射的代换 $u = x^2$，还能合法代入换元定理吗？</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 10.2 & Equation (10.2) — Substitution Theorem, Composition Form & Differential Shorthand (p. 110)",
          labelZh: "定理 10.2 与式 (10.2) —— 换元积分定理、复合函数形式与微分记号本质（讲义 p. 110）",
          contentEn: String.raw`<p><strong>Theorem 10.2 (Substitution, Notes p. 110):</strong> Let $f$ be continuous on an open interval $J$. Let $\alpha, \beta \in \mathbb{R}$, and let $t$ be continuously differentiable ($C^1$) on an open interval containing $\alpha$ and $\beta$. Suppose $t(y) \in J$ for every $y$ between $\alpha$ and $\beta$, including the endpoints, and put $a = t(\alpha)$ and $b = t(\beta)$. Then</p>
          $$\int_a^b f(x)\,dx = \int_\alpha^\beta f\bigl(t(y)\bigr)t'(y)\,dy, \tag{10.2}$$
          <p>where both integrals follow the orientation convention $\int_v^u = -\int_u^v$ whenever the upper limit is smaller than the lower limit.</p>
          <ul>
            <li><strong>Composition Form ($u = g(x)$, Notes p. 110):</strong> Reading (10.2) from right to left (renaming $y \mapsto x$, $t \mapsto g$, $[\alpha, \beta] \mapsto [a, b]$), if $g$ is continuously differentiable on an open interval containing $[a, b]$ with $g([a, b]) \subseteq J$ and $f$ is continuous on $J$, then
            $$\int_a^b f\bigl(g(x)\bigr)g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du, \qquad \text{indefinite form: } \int f\bigl(g(x)\bigr)g'(x)\,dx = F\bigl(g(x)\bigr) + C \quad (F' = f).$$</li>
            <li><strong>Signed Factor &amp; Non-Injectivity (Notes pp. 110–112):</strong> First, the factor in $dx = t'(y)\,dy$ is <em>$t'(y)$ with its sign</em>, not $|t'(y)|$—decreasing substitutions flip the order of $a$ and $b$, and the oriented bounds absorb the minus sign automatically. Second, <strong>neither $t$ nor $g$ is required to be monotone or injective</strong>! An inverse branch $y = t^{-1}(x)$ is needed <em>only</em> when you start from $\int f(x)\,dx$, set $x = t(y)$ for an indefinite integral, and must express the final primitive back in terms of $x$ (as in $x = \sin t$ on $(-\pi/2, \pi/2)$ in Section 11.2).</li>
            <li><strong>Meaning of Differential Shorthand (Notes p. 110):</strong> Writing $u = g(x)$ and $du = g'(x)\,dx$ (or $dx = t'(y)\,dy$) is a disciplined <strong>bookkeeping shorthand</strong> for tracking the Chain Rule factor $g'(x)$ and the change of variable justified by Theorem 10.2—not a claim that $du$ and $dx$ are ordinary real numbers being multiplied or cancelled.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 10.2（换元积分定理，讲义 p. 110）：</strong> 设函数 $f$ 在开区间 $J$ 上连续，$\alpha, \beta \in \mathbb{R}$，且 $t$ 在包含 $\alpha, \beta$ 的某个开区间上连续可导（即 $t'$ 存在且连续）。若对介于 $\alpha$ 与 $\beta$ 之间的所有 $y$（含两端点）均有 $t(y) \in J$，记 $a = t(\alpha),\ b = t(\beta)$，则</p>
          $$\int_a^b f(x)\,dx = \int_\alpha^\beta f\bigl(t(y)\bigr)t'(y)\,dy, \tag{10.2}$$
          <p>其中当上限小于下限时，等式两端的积分均遵守定向积分约定 $\int_v^u = -\int_u^v$。</p>
          <ul>
            <li><strong>复合凑微分形式（$u = g(x)$，讲义 p. 110）：</strong> 将式 (10.2) 从右往左读（把 $y, t, [\alpha, \beta]$ 改记为 $x, g, [a, b]$），若 $g$ 在包含 $[a, b]$ 的开区间上连续可导且 $g([a, b]) \subseteq J$，$f$ 在 $J$ 上连续，则
            $$\int_a^b f\bigl(g(x)\bigr)g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du, \qquad \text{不定积分形式：}\int f\bigl(g(x)\bigr)g'(x)\,dx = F\bigl(g(x)\bigr) + C \quad (F' = f).$$</li>
            <li><strong>两大核心细节：带号导数与无需单射（讲义 pp. 110–112）：</strong> 第一，$dx = t'(y)\,dy$ 中乘的是<em>带本身正负号的 $t'(y)$</em>，绝不是绝对值 $|t'(y)|$（当 $t$ 递减时 $t' < 0$，同时上下限反向，两负号自动吻合）。第二，<strong>定理 10.2 完全不要求 $t$ 或 $g$ 单调或单射</strong>！只有在求不定积分 $\int f(x)\,dx$ 时主动令 $x = t(y)$、最后又必须从 $y$ 反解回 $x$ 时，才需要限制在单射开分支上取反函数 $y = t^{-1}(x)$（如第 11.2 节三角换元 $x = \sin t$）。</li>
            <li><strong>微分记号 $du = g'(x)\,dx$ 的严格地位（讲义 p. 110）：</strong> 讲义明确指出，$du = g'(x)\,dx$ 只是用于准确配平链式法则因子与变量替换的<strong>形式记账简写（bookkeeping shorthand）</strong>，其合法性完全由定理 10.2 担保，并非把无穷小当成普通实数做乘除约分。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Constants Can Be Adjusted; Variables Cannot!</strong> You can always multiply and divide by a nonzero <em>constant</em>—turning $\int x e^{x^2}\,dx$ into $\frac{1}{2}\int 2x e^{x^2}\,dx$—because constants pull through integrals by linearity (Theorem 8.13). You can <strong>never</strong> pull a variable factor outside $\int$: writing $\int e^{x^2}\,dx = \frac{1}{2x}\int 2x e^{x^2}\,dx$ is completely invalid!</p>
          <p><strong>Week 4 Seminar 1 Slide 1/4 Checklist (Ex. 10.6):</strong> Before calculating any direct substitution, identify (1) the <em>inner function</em> $u = g(x)$, (2) its <em>derivative factor</em> $g'(x)\,dx$, and (3) any <em>missing constant</em>. For an indefinite integral, always return the answer back to $x$ and verify it by differentiation.</p>`,
          noteZh: String.raw`<p><strong>常数因子可配平，变量因子绝不可外提！</strong> 缺少非零<strong>常数</strong>因子时（如 $\int x e^{x^2}\,dx = \frac{1}{2}\int 2x e^{x^2}\,dx$），可由积分线性性质（定理 8.13）乘除配平；但绝不允许把含自变量 $x$ 的因子提到积分号外（如写成 $\frac{1}{2x}\int 2x e^{x^2}\,dx$ 是彻头彻尾的错误）！</p>
          <p><strong>Week 4 Seminar 1 第 1 页三步自检（习题 10.6）：</strong> 动笔计算直接换元前，先依次辨认 ① <em>内层函数</em> $u = g(x)$、② 其<em>导数因子</em> $g'(x)\,dx$、③ 任何<em>缺失的常数倍数</em>；不定积分算完后务必回代为原变量 $x$，并通过求导反向验算。</p>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 10.2 via FTC Part I, Chain Rule &amp; FTC Part II (Lecture Notes p. 110):</strong></p>
          <ol>
            <li><strong>Constructing a primitive on $J$ (FTC Part I):</strong> Fix any reference point $x_0 \in J$ and define $F(x) := \int_{x_0}^x f(s)\,ds$ for all $x \in J$. Since $f$ is continuous on the open interval $J$, FTC Part I (Theorem 9.1) guarantees that $F$ is differentiable across $J$ with $F'(x) = f(x)$ for every $x \in J$.</li>
            <li><strong>Differentiating the composite function (Chain Rule):</strong> Let $K$ be the open interval containing $\alpha$ and $\beta$ on which $t$ is continuously differentiable, and let $I_{\alpha,\beta}$ be the closed interval with endpoints $\alpha$ and $\beta$. By hypothesis $t(I_{\alpha,\beta}) \subseteq J$; shrinking $K$ slightly around $I_{\alpha,\beta}$ if necessary (by continuity of $t$ and openness of $J$) ensures $t(y) \in J$ near $I_{\alpha,\beta}$. By the Chain Rule (Theorem 4.21), $H(y) := F(t(y))$ is differentiable on $I_{\alpha,\beta}$ with
            $$H'(y) = \frac{d}{dy}F\bigl(t(y)\bigr) = F'\bigl(t(y)\bigr)t'(y) = f\bigl(t(y)\bigr)t'(y).$$</li>
            <li><strong>Checking continuity &amp; applying Newton–Leibniz in $x$:</strong> Since $f$ is continuous on the closed interval between $a = t(\alpha)$ and $b = t(\beta)$ (which lies inside the interval $J$), Newton–Leibniz (Equation 10.1) together with the orientation convention gives $\int_a^b f(x)\,dx = F(b) - F(a)$ regardless of whether $a < b$, $a = b$, or $a > b$ (if $a > b$, $\int_a^b f = -\int_b^a f = -(F(a) - F(b)) = F(b) - F(a)$).</li>
            <li><strong>Applying Newton–Leibniz in $y$:</strong> Because $f$, $t$, and $t'$ are all continuous, the composite integrand $y \mapsto f(t(y))t'(y)$ is continuous on $I_{\alpha,\beta}$. Applying Newton–Leibniz (and the orientation convention when $\alpha \ge \beta$) to $H(y) = F(t(y))$ yields
            $$\int_\alpha^\beta f\bigl(t(y)\bigr)t'(y)\,dy = H(\beta) - H(\alpha) = F\bigl(t(\beta)\bigr) - F\bigl(t(\alpha)\bigr) = F(b) - F(a) = \int_a^b f(x)\,dx. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 10.2 完整证明（基于 FTC I、链式法则与牛顿–莱布尼茨公式，讲义 p. 110）：</strong></p>
          <ol>
            <li><strong>在 $J$ 上构造原函数（FTC 第一部分）：</strong> 在开区间 $J$ 内任取一点 $x_0 \in J$，对一切 $x \in J$ 定义变上限函数 $F(x) := \int_{x_0}^x f(s)\,ds$。因 $f$ 在 $J$ 上连续，由定理 9.1（FTC Part I）知 $F$ 在 $J$ 上处处可导，且满足 $F'(x) = f(x)$。</li>
            <li><strong>对复合函数求导（链式法则）：</strong> 记以 $\alpha, \beta$ 为端点的闭区间为 $I_{\alpha,\beta}$。由假设 $t(I_{\alpha,\beta}) \subseteq J$ 且 $t$ 在包含 $I_{\alpha,\beta}$ 的开区间上连续可导（利用 $t$ 的连续性与 $J$ 为开集，在 $I_{\alpha,\beta}$ 的小开邻域内仍有 $t(y) \in J$），对 $H(y) := F(t(y))$ 应用链式法则（定理 4.21），得：
            $$H'(y) = \frac{d}{dy}F\bigl(t(y)\bigr) = F'\bigl(t(y)\bigr)t'(y) = f\bigl(t(y)\bigr)t'(y).$$</li>
            <li><strong>对变量 $x$ 应用牛顿–莱布尼茨公式：</strong> 因 $a = t(\alpha)$ 与 $b = t(\beta)$ 均属于区间 $J$，以 $a, b$ 为端点的闭区间包含于 $J$，其上 $f$ 连续。无论 $a < b$、$a = b$ 还是 $a > b$（当 $a > b$ 时由定向约定 $\int_a^b f = -\int_b^a f = -(F(a)-F(b)) = F(b)-F(a)$），恒有 $\int_a^b f(x)\,dx = F(b) - F(a)$。</li>
            <li><strong>对变量 $y$ 应用牛顿–莱布尼茨公式收尾：</strong> 因 $f, t, t'$ 均连续，复合乘积 $y \mapsto f(t(y))t'(y)$ 在闭区间 $I_{\alpha,\beta}$ 上连续（这就是定理要求 $t$ <strong>连续可导</strong>的原因！）。对原函数 $H(y) = F(t(y))$ 应用式 (10.1)（含 $\alpha \ge \beta$ 时的定向约定），即得：
            $$\int_\alpha^\beta f\bigl(t(y)\bigr)t'(y)\,dy = H(\beta) - H(\alpha) = F\bigl(t(\beta)\bigr) - F\bigl(t(\alpha)\bigr) = F(b) - F(a) = \int_a^b f(x)\,dx. \quad \square$$</li>
          </ol>`
        },
        {
          type: "example",
          labelEn: "Examples 10.3–10.5, Non-Injective Substitution & Bound-Mismatch Diagnosis (pp. 111–112)",
          labelZh: "例 10.3–10.5 精讲、非单射合法换元算例与“换元忘换限”错解诊断（讲义 pp. 111–112）",
          contentEn: String.raw`<ul>
            <li><strong>Example 10.3 — Complete Derivative Factor (p. 111):</strong> In $\int 2x(x^2 + 1)^3\,dx$, set $u = x^2 + 1$ so $du = 2x\,dx$:
            $$\int 2x(x^2 + 1)^3\,dx = \int u^3\,du = \frac{u^4}{4} + C = \frac{(x^2 + 1)^4}{4} + C \qquad \left(\text{check: } \frac{4(x^2+1)^3(2x)}{4} = 2x(x^2+1)^3\right).$$</li>
            <li><strong>Example 10.4 — Constant Adjustment &amp; Trig Composition (p. 111):</strong>
              <ul>
                <li>For $\int x e^{x^2}\,dx$, set $u = x^2$, $du = 2x\,dx \implies x\,dx = \frac{1}{2}\,du$: $\int x e^{x^2}\,dx = \frac{1}{2}\int e^u\,du = \frac{1}{2}e^{x^2} + C$.</li>
                <li>For $\int \cos x\, e^{\sin x}\,dx$, set $u = \sin x$, $du = \cos x\,dx$: $\int \cos x\, e^{\sin x}\,dx = \int e^u\,du = e^{\sin x} + C$.</li>
              </ul>
            </li>
            <li><strong>Example 10.5 — Transforming Definite Bounds (p. 111):</strong> To evaluate $\int_0^1 \frac{2x}{1 + x^2}\,dx$, set $u = 1 + x^2$ ($du = 2x\,dx$) and transform the endpoints immediately: $x = 0 \implies u = 1$ and $x = 1 \implies u = 2$. Since $\frac{1}{u}$ is continuous on $[1, 2]$,
            $$\int_0^1 \frac{2x}{1 + x^2}\,dx = \int_1^2 \frac{1}{u}\,du = [\log u]_1^2 = \log 2 - \log 1 = \log 2 \qquad (\text{no back-substitution to } x \text{ needed!}).$$</li>
            <li><strong>Valid Non-Injective Substitution (Notes pp. 111–112):</strong> Take $g(x) = x^2$ and $f(u) = 1$ on $[-1, 1]$. Even though $g(x) = x^2$ is <em>not injective</em> on $[-1, 1]$ ($g(-1) = g(1) = 1$), $g \in C^1(\mathbb{R})$ and $f$ is continuous on $\mathbb{R}$, so Theorem 10.2 legally gives
            $$\int_{-1}^1 2x\,dx = \int_{g(-1)}^{g(1)} 1\,du = \int_1^1 1\,du = 0,$$
            matching $[x^2]_{-1}^1 = 1 - 1 = 0$. By contrast, trying to substitute $u = x^2$ into $\int_{-1}^1 1\,dx$ via "$dx = \frac{du}{2\sqrt{u}}$" is <strong>illegal</strong> because $x = -\sqrt{u}$ on $[-1, 0)$ (wrong branch!) and $\frac{1}{2\sqrt{u}}$ blows up at $u = 0$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>例 10.3 —— 完整导数因子直接凑微分（讲义 p. 111）：</strong> 求 $\int 2x(x^2 + 1)^3\,dx$ 时，令 $u = x^2 + 1$，则 $du = 2x\,dx$ 恰好配齐：
            $$\int 2x(x^2 + 1)^3\,dx = \int u^3\,du = \frac{u^4}{4} + C = \frac{(x^2 + 1)^4}{4} + C \qquad \left(\text{求导验算：}\frac{4(x^2+1)^3\cdot 2x}{4} = 2x(x^2+1)^3\right).$$</li>
            <li><strong>例 10.4 —— 常数因子配平与三角复合（讲义 p. 111）：</strong>
              <ul>
                <li>对 $\int x e^{x^2}\,dx$，令 $u = x^2,\ du = 2x\,dx \implies x\,dx = \frac{1}{2}\,du$，得 $\frac{1}{2}\int e^u\,du = \frac{1}{2}e^{x^2} + C$。</li>
                <li>对 $\int \cos x\, e^{\sin x}\,dx$，令 $u = \sin x,\ du = \cos x\,dx$，直接得 $\int e^u\,du = e^{\sin x} + C$。</li>
              </ul>
            </li>
            <li><strong>例 10.5 —— 定积分换元同步变限（讲义 p. 111）：</strong> 计算 $\int_0^1 \frac{2x}{1 + x^2}\,dx$ 时，令 $u = 1 + x^2\ (du = 2x\,dx)$，并<strong>同步换掉上下限</strong>：$x = 0 \mapsto u = 1$，$x = 1 \mapsto u = 2$。因 $\frac{1}{u}$ 在 $[1, 2]$ 上连续，直接关于 $u$ 算到底无需回代 $x$：
            $$\int_0^1 \frac{2x}{1 + x^2}\,dx = \int_1^2 \frac{1}{u}\,du = [\log u]_1^2 = \log 2 - \log 1 = \log 2.$$</li>
            <li><strong>非单射合法换元经典算例（讲义 pp. 111–112）：</strong> 在 $[-1, 1]$ 上取 $g(x) = x^2$ 与 $f(u) = 1$。尽管 $g(x) = x^2$ 在 $[-1, 1]$ 上<strong>不是单射</strong>（$g(-1) = g(1) = 1$），但 $g \in C^1(\mathbb{R})$ 且自带导数因子 $g'(x) = 2x$，故定理 10.2 完全适用：
            $$\int_{-1}^1 2x\,dx = \int_{g(-1)}^{g(1)} 1\,du = \int_1^1 1\,du = 0,$$
            与直接算 $[x^2]_{-1}^1 = 0$ 完全一致！反之，若对没有 $2x$ 因子的 $\int_{-1}^1 1\,dx$ 强行写 $u = x^2 \implies dx = \frac{du}{2\sqrt{u}}$，则既在 $[-1, 0)$ 上选错了反函数符号分支（应为 $x = -\sqrt{u}$），又在 $u = 0$ 处制造了奇点，必然算错！</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Common Error $\to$ Why It's Wrong $\to$ Correct Writing (Bound-Mismatch Trap):</strong> Writing $\int_0^1 \frac{2x}{1+x^2}\,dx = \int_0^1 \frac{1}{u}\,du$ mixes $u$-integrands with old $x$-bounds: the left-hand side equals $\log 2$, whereas $\int_0^1 \frac{1}{u}\,du$ is a divergent improper integral! Always change bounds the instant $du$ appears, or else compute the indefinite integral $\int \frac{2x}{1+x^2}\,dx = \log(1+x^2) + C$ on a separate line before evaluating $[\log(1+x^2)]_0^1$.</p>
          <p><strong>Week 4 Seminar 1 Slide 2/4 Workflow (Ex. 10.7):</strong> Begin definite substitution practice with <strong>Ex. 10.7(2)</strong> to diagnose this mixed-variable error first, then compute a correct definite example (Ex. 10.7(1) or (3)) by changing <em>both</em> bounds consistently whenever the integration variable changes (the Seminar 1 minimum substitution route pairs one direct substitution with one changed-bounds problem).</p>`,
          noteZh: String.raw`<p><strong>常见错误 $\to$ 为什么错 $\to$ 正确写法（“换元忘换限”大忌）：</strong> 把例 10.5 写成 $\int_0^1 \frac{2x}{1+x^2}\,dx = \int_0^1 \frac{1}{u}\,du$ 是定积分头号失分重灾区——左端等于有限值 $\log 2$，右端却因沿用了 $x$ 的旧下限 $0$ 而变成在 $u = 0$ 发散的瑕积分，等号当场崩塌！正确规范只有两种：① 推荐：写下 $du$ 的同一刻将上下限改为 $\int_1^2 \frac{1}{u}\,du$；② 另起一行单独先求不定积分 $\log(1+x^2)+C$，再代原限 $[\log(1+x^2)]_0^1$。</p>
          <p><strong>Week 4 Seminar 1 第 2 页研讨路径（习题 10.7）：</strong> 定积分换元练习应先从<strong>习题 10.7(2)</strong> 切入，诊断上述“新变量配旧上下限”的混变量错误，再完成一道正确算例（习题 10.7(1) 或 (3)），做到换变量即同步改写上下限两端（Seminar 1 换元保底路线为“一道直接换元 + 一道同步变限定积分”）。</p>`
        }
      ]
    },
    {
      id: "10.3",
      titleEn: "10.3 Integration by Parts & Truncated Improper Limits",
      titleZh: "10.3 分部积分法与反常积分截断边界极限",
      intuition: {
        en: String.raw`<p>Substitution reverses the Chain Rule, so it works only when an inner function sits beside its own derivative. What do we do with $\int x e^x\,dx$, $\int \log x\,dx$, or $\int e^x\cos x\,dx$, where two unrelated function families are multiplied together—or a single logarithm stands with no $1/x$ in sight? Integration by parts reverses the <strong>Product Rule</strong> $(uv)' = u'v + uv'$, trading a hard integral $\int u v'\,dx$ for a known boundary product $uv$ minus a partner integral $\int u' v\,dx$.</p>
        <p>Before reading Theorem 10.8, predict what happens if you tackle $\int x e^x\,dx$ by differentiating $u(x) = e^x$ and antidifferentiating $v'(x) = x$ into $v(x) = \frac{1}{2}x^2$. The identity you get is algebraically true, yet your new integral $\int \frac{1}{2}x^2 e^x\,dx$ has a <em>higher</em> power of $x$ than the one you started with—showing that success hinges on choosing $u$ so that $u'$ becomes simpler!</p>`,
        zh: String.raw`<p>换元法逆用了链式法则，前提是被积式中恰好藏着“内层函数的导数因子”。那遇到 $\int x e^x\,dx$、$\int \log x\,dx$ 或 $\int e^x\cos x\,dx$ 这类不同函数族相乘，甚至孤零零一个对数函数时该怎么办？分部积分法逆用了<strong>乘积求导法则</strong> $(uv)' = u'v + uv'$，把难算的 $\int u v'\,dx$ 置换为已积出的乘积项 $uv$ 减去搭档积分 $\int u' v\,dx$。</p>
        <p>往下读之前先预测一下：如果算 $\int x e^x\,dx$ 时反过来选 $u(x) = e^x$ 求导、选 $v'(x) = x$ 积分成 $v(x) = \frac{1}{2}x^2$，会发生什么？等式本身虽然没有算错，但新冒出来的积分 $\int \frac{1}{2}x^2 e^x\,dx$ 次数反而更高了——可见分部积分成败的关键在于：让求导后的 $u'$ 比原来的 $u$ <strong>真正变简单</strong>！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 10.8, Equation (10.3) & Factor-Selection Strategies — Examples 10.9–10.12 & Cyclic Parts (pp. 112–114)",
          labelZh: "定理 10.8、式 (10.3) 与四大选因子策略 —— 例 10.9–10.12 与循环回代法（讲义 pp. 112–114）",
          contentEn: String.raw`<p><strong>Theorem 10.8 (Integration by Parts, Notes p. 112):</strong> Let $u$ and $v$ be continuously differentiable ($C^1$) on an open interval containing $[a, b]$. Then</p>
          $$\int_a^b u(x)v'(x)\,dx = \bigl[u(x)v(x)\bigr]_a^b - \int_a^b u'(x)v(x)\,dx, \qquad \bigl[u(x)v(x)\bigr]_a^b := u(b)v(b) - u(a)v(a). \tag{10.3}$$
          <p>In indefinite form (Notes p. 113), $\int u(x)v'(x)\,dx = u(x)v(x) - \int u'(x)v(x)\,dx$ (shorthand $\int u\,dv = uv - \int v\,du$), where $v$ is <em>one chosen antiderivative</em> of $v'$ (no intermediate constant needed on $v$), and a <strong>single arbitrary constant $+ C$</strong> is written at the end.</p>
          <ul>
            <li><strong>Strategy 1 — Polynomial Degree Reduction (Examples 10.9, 10.11 &amp; 10.12, pp. 113–114):</strong> Against $e^{\alpha x}$, $\sin(\beta x)$, or $\cos(\beta x)$, set $u = \text{polynomial}$ so differentiation lowers its degree until it vanishes:
              <ul>
                <li><em>Ex. 10.9:</em> $\int x e^x\,dx$ with $u = x,\ v' = e^x \implies u' = 1,\ v = e^x$ gives $x e^x - \int e^x\,dx = (x - 1)e^x + C$ (whereas $u = e^x,\ v' = x$ yields $\frac{1}{2}x^2 e^x - \frac{1}{2}\int x^2 e^x\,dx$, worsening the degree).</li>
                <li><em>Ex. 10.12:</em> Definite evaluation $\int_0^1 x e^x\,dx = [x e^x]_0^1 - \int_0^1 e^x\,dx = e - [e^x]_0^1 = e - (e - 1) = 1$.</li>
                <li><em>Ex. 10.11:</em> Repeated parts on $\int x^2\cos x\,dx$: first $u = x^2,\ v = \sin x$ gives $x^2\sin x - 2\int x\sin x\,dx$; second $u = x,\ v = -\cos x$ gives $\int x\sin x\,dx = -x\cos x + \sin x + C$; combining yields $x^2\sin x + 2x\cos x - 2\sin x + C$.</li>
              </ul>
            </li>
            <li><strong>Strategy 2 — Implicit Factor $v'(x) = 1$ for $\log x, \arcsin x, \arctan x$ (Example 10.10, p. 113):</strong> On $x > 0$, write $\log x = (\log x)\cdot 1$ with $u = \log x,\ v' = 1 \implies u' = 1/x,\ v = x$:
            $$\int \log x\,dx = x\log x - \int x\cdot\frac{1}{x}\,dx = x\log x - \int 1\,dx = x\log x - x + C.$$
            (More generally, for $\int x^k \log x\,dx$ with $k \neq -1$, still set $u = \log x$ and $v' = x^k$ so $u' = 1/x$ eliminates the logarithm!)</li>
            <li><strong>Strategy 3 — Cyclic Return for $e^{ax}\cos bx$ and $e^{ax}\sin bx$ ($a^2 + b^2 \neq 0$, 2018–19 Q12(a)(i)):</strong> Apply parts <em>twice</em> keeping the same type of factor for $u$ in both steps until the original integral $I$ reappears on the right-hand side with a negative sign, then solve linearly for $I$:
            $$\int e^{ax}\cos bx\,dx = \frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C.$$</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 10.8（分部积分定理，讲义 p. 112）：</strong> 设函数 $u, v$ 在包含闭区间 $[a, b]$ 的某个开区间上连续可导（$C^1$），则</p>
          $$\int_a^b u(x)v'(x)\,dx = \bigl[u(x)v(x)\bigr]_a^b - \int_a^b u'(x)v(x)\,dx, \qquad \bigl[u(x)v(x)\bigr]_a^b := u(b)v(b) - u(a)v(a). \tag{10.3}$$
          <p>不定积分形式（讲义 p. 113）写作 $\int u(x)v'(x)\,dx = u(x)v(x) - \int u'(x)v(x)\,dx$（简记 $\int u\,dv = uv - \int v\,du$），其中 $v$ 只需取 $v'$ 的<strong>某一个特定原函数</strong>（无需中途加常数），只在最终结果末尾保留<strong>单个任意常数 $+ C$</strong>。</p>
          <ul>
            <li><strong>策略一 —— 多项式求导降次（例 10.9、10.11、10.12，讲义 pp. 113–114）：</strong> 多项式乘 $e^{\alpha x}, \sin(\beta x), \cos(\beta x)$ 时，永远选 $u = \text{多项式}$ 求导降次：
              <ul>
                <li><em>例 10.9：</em> $\int x e^x\,dx$ 取 $u = x,\ v' = e^x \implies u' = 1,\ v = e^x$，得 $x e^x - \int e^x\,dx = (x - 1)e^x + C$（若反选 $u = e^x,\ v' = x$ 则变成 $\frac{1}{2}x^2 e^x - \frac{1}{2}\int x^2 e^x\,dx$，次数升至二次，越积越繁）。</li>
                <li><em>例 10.12：</em> 定积分边界项计算 $\int_0^1 x e^x\,dx = [x e^x]_0^1 - \int_0^1 e^x\,dx = e - (e - 1) = 1$。</li>
                <li><em>例 10.11：</em> 两次分部算 $\int x^2\cos x\,dx$：第一次取 $u = x^2,\ v = \sin x$ 得 $x^2\sin x - 2\int x\sin x\,dx$；第二次对 $\int x\sin x\,dx$ 取 $u = x,\ v = -\cos x$ 得 $-x\cos x + \sin x + C$；合并得 $x^2\sin x + 2x\cos x - 2\sin x + C$。</li>
              </ul>
            </li>
            <li><strong>策略二 —— 显化隐含因子 $v'(x) = 1$ 消去对数/反三角（例 10.10，讲义 p. 113）：</strong> 对 $x > 0$，把 $\log x$ 看作 $(\log x)\cdot 1$，取 $u = \log x,\ v' = 1 \implies u' = 1/x,\ v = x$，一举把超越对数化为代数常数：
            $$\int \log x\,dx = x\log x - \int x\cdot\frac{1}{x}\,dx = x\log x - x + C.$$
            （同理适用于 $\int \arcsin x\,dx$ 与 $\int \arctan x\,dx$；对 $\int x^k\log x\,dx\ (k\neq -1)$ 也同样取 $u = \log x,\ v' = x^k$ 消去对数！）</li>
            <li><strong>策略三 —— 指数乘三角循环回代法（$a^2 + b^2 \neq 0$，2018–19 Q12(a)(i) 真题）：</strong> 对 $\int e^{ax}\cos bx\,dx$ 连续两次沿<strong>同一方向</strong>分部积分（两次都对指数求导，或两次都对三角求导），待原积分 $I$ 以负系数重现右端后移项解一次方程：
            $$\int e^{ax}\cos bx\,dx = \frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C.$$</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Priority Rule for Choosing $u$ &amp; Cyclic Trap:</strong> A reliable priority order for $u(x)$ is <em>Logarithm / Inverse Trig $\succ$ Polynomial $\succ$ Exponential / Trig</em>. When repeating integration by parts (as in $\int x^2\cos x\,dx$ or $\int e^{ax}\cos bx\,dx$), <strong>never swap roles</strong> on the second step—switching from differentiating $e^{ax}$ to antidifferentiating $e^{ax}$ simply undoes Step 1 and yields the tautology $I = I$!</p>
          <p><strong>Week 4 Seminar 1 Slides 3–4/4 Workflow (Ex. 10.14 &amp; Ex. 10.15):</strong> In every parts calculation, explicitly record all four pieces $u, u', v', v$, explain <em>why</em> the remaining integral $\int u'v\,dx$ is simpler than the original (comparing alternative choices as in Ex. 10.15(1)), show <em>both</em> endpoint substitutions in definite problems (Ex. 10.14(2)–(3)), and verify indefinite or repeated-parts results (Ex. 10.15(2)) by differentiation.</p>`,
          noteZh: String.raw`<p><strong>选 $u$ 优先级口诀与循环回代防坑：</strong> 选择求导因子 $u(x)$ 的实战顺序为“<em>反对幂指三</em>”（反三角/对数 $\succ$ 多项式幂 $\succ$ 指数/三角）。在多次或循环分部积分中，第二步<strong>切忌中途调换求导与积分角色</strong>——否则第二步会把第一步原封不动退回去，得出 $I = I$ 的无效恒等式！</p>
          <p><strong>Week 4 Seminar 1 第 3–4 页书写规范（习题 10.14 与 10.15）：</strong> 每次分部积分均须明确写齐 $u, u', v', v$ 四要素，口头或书面说明<em>为何</em>剩余积分 $\int u'v\,dx$ 比原积分更简单（如习题 10.15(1) 对比选法优劣）；定积分题（习题 10.14(2)–(3)）须完整展示上下两个端点的代值过程，不定积分与多次分部结果（习题 10.15(2)）须求导验算。</p>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 10.8 (Notes p. 112) &amp; Cyclic Derivation of $\int e^{ax}\cos bx\,dx$ ($a^2 + b^2 \neq 0$):</strong></p>
          <ol>
            <li><strong>Proof of Theorem 10.8 via Product Rule &amp; FTC Part II:</strong> Since $u$ and $v$ are continuously differentiable on an open interval containing $[a, b]$, the product $uv$ is differentiable with $(uv)'(x) = u'(x)v(x) + u(x)v'(x)$ by the Product Rule (Theorem 4.15). Because $u, v, u', v'$ are all continuous on $[a, b]$, both $u'v$ and $uv'$ are continuous (hence Riemann integrable) on $[a, b]$. Applying Newton–Leibniz (Equation 10.1) to $(uv)'$ and linearity of the integral (Theorem 8.13) gives
            $$\bigl[u(x)v(x)\bigr]_a^b = \int_a^b \bigl(u(x)v(x)\bigr)'\,dx = \int_a^b u'(x)v(x)\,dx + \int_a^b u(x)v'(x)\,dx.$$
            Subtracting $\int_a^b u'(x)v(x)\,dx$ from both sides yields Equation (10.3).</li>
            <li><strong>Boundary cases of $\int e^{ax}\cos bx\,dx$ ($a^2 + b^2 \neq 0$):</strong> If $b = 0$ (so $a \neq 0$), the integrand is $e^{ax}$, whose primitive is $\frac{1}{a}e^{ax} + C = \frac{e^{ax}(a\cos 0 + 0)}{a^2 + 0} + C$. If $a = 0$ (so $b \neq 0$), the integrand is $\cos bx$, whose primitive is $\frac{1}{b}\sin bx + C = \frac{e^0(0 + b\sin bx)}{0 + b^2} + C$.</li>
            <li><strong>General cyclic case ($a \neq 0$ and $b \neq 0$):</strong> Work on any closed interval $[0, x]$ (or via antiderivatives). First apply parts with $u_1(t) = \cos bt$ ($u_1' = -b\sin bt$) and $v_1'(t) = e^{at}$ ($v_1 = \frac{1}{a}e^{at}$):
            $$\int_0^x e^{at}\cos bt\,dt = \left[\frac{1}{a}e^{at}\cos bt\right]_0^x + \frac{b}{a}\int_0^x e^{at}\sin bt\,dt.$$
            Second, apply parts to $\int_0^x e^{at}\sin bt\,dt$ with $u_2(t) = \sin bt$ ($u_2' = b\cos bt$) and $v_2'(t) = e^{at}$ ($v_2 = \frac{1}{a}e^{at}$):
            $$\int_0^x e^{at}\sin bt\,dt = \left[\frac{1}{a}e^{at}\sin bt\right]_0^x - \frac{b}{a}\int_0^x e^{at}\cos bt\,dt.$$
            Substituting the second identity into the first and multiplying both sides by $a^2 > 0$ gives
            $$(a^2 + b^2)\int_0^x e^{at}\cos bt\,dt = \bigl[e^{at}(a\cos bt + b\sin bt)\bigr]_0^x.$$
            Dividing by $a^2 + b^2 > 0$ and absorbing the lower-endpoint constant into $C \in \mathbb{R}$ establishes the indefinite formula for all $a^2 + b^2 \neq 0$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 10.8 证明（讲义 p. 112）与循环分部积分 $\int e^{ax}\cos bx\,dx\ (a^2 + b^2 \neq 0)$ 完整推导：</strong></p>
          <ol>
            <li><strong>定理 10.8 乘积法则推导：</strong> 因 $u, v$ 在包含 $[a, b]$ 的开区间上连续可导，由乘积求导法则（定理 4.15）知 $(uv)' = u'v + uv'$。又因 $u, v, u', v'$ 在 $[a, b]$ 上均连续，故 $u'v$ 与 $uv'$ 在 $[a, b]$ 上均连续可积。对 $(uv)'$ 应用牛顿–莱布尼茨公式（式 10.1）与积分线性性质（定理 8.13）：
            $$\bigl[u(x)v(x)\bigr]_a^b = \int_a^b \bigl(u(x)v(x)\bigr)'\,dx = \int_a^b u'(x)v(x)\,dx + \int_a^b u(x)v'(x)\,dx.$$
            将 $\int_a^b u'(x)v(x)\,dx$ 移至等号左端即得式 (10.3)。</li>
            <li><strong>边界退化情形核验（$a = 0$ 或 $b = 0$）：</strong> 因题设仅要求 $a^2 + b^2 \neq 0$，必须检验其中一个参数为零的情形（避免分母除以零！）：若 $b = 0$（此时 $a \neq 0$），$\int e^{ax}\,dx = \frac{1}{a}e^{ax} + C$；若 $a = 0$（此时 $b \neq 0$），$\int \cos bx\,dx = \frac{1}{b}\sin bx + C$，二者均与目标通式完全吻合。</li>
            <li><strong>一般循环回代情形（$a \neq 0$ 且 $b \neq 0$）：</strong> 在闭区间 $[0, x]$ 上第一次分部取 $u_1(t) = \cos bt,\ v_1'(t) = e^{at}$（即 $u_1' = -b\sin bt,\ v_1 = \frac{1}{a}e^{at}$）：
            $$\int_0^x e^{at}\cos bt\,dt = \left[\frac{1}{a}e^{at}\cos bt\right]_0^x + \frac{b}{a}\int_0^x e^{at}\sin bt\,dt.$$
            第二次继续沿同一方向取 $u_2(t) = \sin bt,\ v_2'(t) = e^{at}$（即 $u_2' = b\cos bt,\ v_2 = \frac{1}{a}e^{at}$）：
            $$\int_0^x e^{at}\sin bt\,dt = \left[\frac{1}{a}e^{at}\sin bt\right]_0^x - \frac{b}{a}\int_0^x e^{at}\cos bt\,dt.$$
            将第二式代入第一式并两边同乘 $a^2 > 0$，移项合并同类积分得 $(a^2 + b^2)\int_0^x e^{at}\cos bt\,dt = \bigl[e^{at}(a\cos bt + b\sin bt)\bigr]_0^x$；同除以 $a^2 + b^2 > 0$ 并将常数项并入 $C \in \mathbb{R}$，即证毕。 $\square$</li>
          </ol>`
        },
        {
          type: "warning",
          labelEn: "Example 10.13 — Integration by Parts Inside Improper Integrals: Truncate First, Limit Second! (p. 114)",
          labelZh: "例 10.13 核心警示 —— 反常积分中的分部积分：必须先截断闭区间，再用洛必达求边界极限！（讲义 p. 114）",
          contentEn: String.raw`<p>Theorem 10.8 applies on a <strong>closed bounded interval $[a, b]$</strong> where $u, v \in C^1$. When an integral is improper—either over $[a, \infty)$ or at an endpoint singularity such as $x = 0$ for $\log x$—you must <em>never</em> plug $\infty$ or $0$ directly into $[uv]$ as if $\infty \cdot e^{-\infty}$ or $0 \cdot \log 0$ were ordinary numbers. Always follow the two-stage protocol from <strong>Example 10.13 (Notes p. 114)</strong>:</p>
          <ol>
            <li><strong>Stage 1 — Truncate to a Proper Closed Interval:</strong> To evaluate $\int_0^\infty x e^{-x}\,dx$, fix a finite $R > 0$ and apply Theorem 10.8 on $[0, R]$ with $u(x) = x,\ v'(x) = e^{-x}$ ($u'(x) = 1,\ v(x) = -e^{-x}$):
            $$\int_0^R x e^{-x}\,dx = \bigl[-x e^{-x}\bigr]_0^R + \int_0^R e^{-x}\,dx = -R e^{-R} + \bigl[-e^{-x}\bigr]_0^R = 1 - (R + 1)e^{-R}.$$</li>
            <li><strong>Stage 2 — Prove the Boundary Limit Rigorously (L'Hôpital's Rule):</strong> As $R \to \infty$, $e^{-R} \to 0$, while $R e^{-R} = \frac{R}{e^R}$ is an $\infty/\infty$ indeterminate form. By L'Hôpital's Rule (Theorem 5.6),
            $$\lim_{R\to\infty} R e^{-R} = \lim_{R\to\infty} \frac{R}{e^R} \stackrel{\infty/\infty}{=} \lim_{R\to\infty} \frac{1}{e^R} = 0, \qquad \text{hence } \int_0^\infty x e^{-x}\,dx := \lim_{R\to\infty} \int_0^R x e^{-x}\,dx = 1 - 0 = 1.$$</li>
          </ol>
          <p><strong>Examiner Feedback Spotlight (2018–19 Q6(b)(ii)):</strong> Asked to evaluate $\int_0^2 \log x\,dx$ (printed as <code>ln x</code> on the original paper), most candidates lost marks because they failed to notice $\log x$ is unbounded near $0$ (not Riemann integrable on $[0, 2]$!). You must start with $\lim_{\delta \to 0^+} \int_\delta^2 \log x\,dx = \lim_{\delta \to 0^+} [x\log x - x]_\delta^2$ and invoke $\lim_{\delta \to 0^+} \delta\log\delta = 0$ (Example 5.14).</p>`,
          contentZh: String.raw`<p>定理 10.8 的前提是 $u, v$ 在<strong>有限闭区间 $[a, b]$</strong> 上连续可导。遇到无穷区间 $[a, \infty)$ 或端点无界奇点（如 $x = 0$ 处的 $\log x$）时，切勿写出 $[-\infty e^{-\infty}] = 0$ 或 $[0\cdot\log 0] = 0$ 这类无意义的未定式代值！必须严格执行<strong>讲义例 10.13（p. 114）</strong>的两阶段规范：</p>
          <ol>
            <li><strong>第一步 —— 在有限截断闭区间上用分部积分：</strong> 求 $\int_0^\infty x e^{-x}\,dx$ 时，先固定有限实数 $R > 0$，在正常闭区间 $[0, R]$ 上取 $u(x) = x,\ v'(x) = e^{-x}$（$u' = 1,\ v = -e^{-x}$）应用定理 10.8：
            $$\int_0^R x e^{-x}\,dx = \bigl[-x e^{-x}\bigr]_0^R + \int_0^R e^{-x}\,dx = -R e^{-R} + \bigl[-e^{-x}\bigr]_0^R = 1 - (R + 1)e^{-R}.$$</li>
            <li><strong>第二步 —— 用洛必达法则严格证明边界极限：</strong> 当 $R \to \infty$ 时，$e^{-R} \to 0$，而边界乘积项 $R e^{-R} = \frac{R}{e^R}$ 属 $\infty/\infty$ 型未定式，由洛必达法则（定理 5.6）得：
            $$\lim_{R\to\infty} R e^{-R} = \lim_{R\to\infty} \frac{R}{e^R} \stackrel{\infty/\infty}{=} \lim_{R\to\infty} \frac{1}{e^R} = 0, \qquad \text{从而 } \int_0^\infty x e^{-x}\,dx := \lim_{R\to\infty} \int_0^R x e^{-x}\,dx = 1 - 0 = 1.$$</li>
          </ol>
          <p><strong>考官 Feedback 实录警示（2018–19 Q6(b)(ii)）：</strong> 真题要求计算 $\int_0^2 \log x\,dx$（原卷记作 <code>ln x</code>），考官反馈指出绝大多数考生没意识到 $\log x$ 在 $x \to 0^+$ 无界（在 $[0, 2]$ 上根本不是正常黎曼积分！），直接当普通定积分代 $0$ 而扣分。正确写法必须先写 $\lim_{\delta \to 0^+} \int_\delta^2 \log x\,dx$，再证 $\lim_{\delta \to 0^+} \delta\log\delta = 0$（例 5.14）。</p>`,
          noteEn: String.raw`<p><strong>Why Truncation Prevents $\infty - \infty$ Paradoxes:</strong> Consider the convergent integral $\int_1^\infty \frac{1}{x^2}\,dx = 1$, rewritten as $\int_1^\infty x \cdot x^{-3}\,dx$ with $u(x) = x$ ($u'(x) = 1$) and shifted primitive $v(x) = 1 - \frac{1}{2x^2}$ for $v'(x) = x^{-3}$. As $R \to \infty$, both $\bigl[u(x)v(x)\bigr]_1^R = \left[x - \frac{1}{2x}\right]_1^R = R - \frac{1}{2R} - \frac{1}{2} \to +\infty$ and $\int_1^R u'(x)v(x)\,dx = \left[x + \frac{1}{2x}\right]_1^R = R + \frac{1}{2R} - \frac{3}{2} \to +\infty$ diverge individually, so splitting prematurely at $\infty$ produces undefined $\infty - \infty$! On $[1, R]$, however, they combine cleanly before taking the limit: $\left(R - \frac{1}{2R} - \frac{1}{2}\right) - \left(R + \frac{1}{2R} - \frac{3}{2}\right) = 1 - \frac{1}{R} \to 1$.</p>
          <p><strong>Week 4 Seminar 1 Slide 4/4 Reserve Guidance (Ex. 10.16(1)):</strong> Tackle the improper-parts reserve problem <strong>Ex. 10.16(1)</strong> ($\int_0^\infty x e^{-x}\,dx$) <em>only after</em> basic substitution and integration by parts are secure—always begin on a finite interval ($[0, R]$) and take the limit ($R \to \infty$) afterwards.</p>`,
          noteZh: String.raw`<p><strong>为什么先截断为 $[1, R]$ 能彻底杜绝 $\infty - \infty$ 悖论？</strong> 考察收敛反常积分 $\int_1^\infty \frac{1}{x^2}\,dx = 1$：将其改写为 $\int_1^\infty x \cdot x^{-3}\,dx$，取 $u(x) = x\ (u'(x) = 1)$，并对 $v'(x) = x^{-3}$ 选平移原函数 $v(x) = 1 - \frac{1}{2x^2}$。当 $R \to \infty$ 时，边界项 $\bigl[u(x)v(x)\bigr]_1^R = \left[x - \frac{1}{2x}\right]_1^R = R - \frac{1}{2R} - \frac{1}{2} \to +\infty$ 与新积分 $\int_1^R u'(x)v(x)\,dx = \left[x + \frac{1}{2x}\right]_1^R = R + \frac{1}{2R} - \frac{3}{2} \to +\infty$ 各自发散，若直接在 $\infty$ 处拆开就会陷入无意义的 $\infty - \infty$！反之，先在有限闭区间 $[1, R]$ 上合并为 $\left(R - \frac{1}{2R} - \frac{1}{2}\right) - \left(R + \frac{1}{2R} - \frac{3}{2}\right) = 1 - \frac{1}{R}$，再令 $R \to \infty$ 便精确收敛于 $1$。</p>
          <p><strong>Week 4 Seminar 1 第 4 页备用题指引（习题 10.16(1)）：</strong> 务必在基本换元与分部积分方法扎实掌握之后，再启用反常分部备用题<strong>习题 10.16(1)</strong>（$\int_0^\infty x e^{-x}\,dx$）；作答时始终先在有限闭区间 $[0, R]$ 上完成分部积分，最后再取极限 $R \to \infty$。</p>`
        }
      ]
    },
    {
      id: "10.4",
      titleEn: "10.4 Rational Functions, Polynomial Division & Partial Fractions",
      titleZh: "10.4 有理函数、多项式长除与部分分式分解",
      intuition: {
        en: String.raw`<p>Whereas $e^{-x^2}$ has no elementary primitive, <strong>every</strong> real rational function $\frac{P(x)}{Q(x)}$ can be integrated analytically in elementary terms on any open interval avoiding zeros of $Q$! The algebraic secret mirrors arithmetic: just as $\frac{5}{6} = \frac{1}{2} + \frac{1}{3}$ decomposes a composite denominator into prime-power fractions, partial-fraction decomposition breaks $\frac{P(x)}{Q(x)}$ into a polynomial plus simple blocks $\frac{A}{(x - r)^k}$ and $\frac{Bx + C}{(x^2 + bx + c)^k}$.</p>
        <p>Before diving into the formulas, test yourself on two traps: first, why does $\frac{x^2 + 1}{x + 1} = \frac{A}{x + 1}$ fail immediately for every constant $A \in \mathbb{R}$? Second, since $\frac{d}{dx}\log|x - 1| = \frac{1}{x - 1}$ for all $x \neq 1$, does that allow us to evaluate $\int_0^2 \frac{1}{x - 1}\,dx = [\log|x - 1|]_0^2 = \log 1 - \log 1 = 0$?</p>`,
        zh: String.raw`<p>与没有初等原函数的 $e^{-x^2}$ 不同，<strong>任何</strong>实系数有理函数 $\frac{P(x)}{Q(x)}$ 在避开分母零点的每个开区间上，都一定能用初等函数精确积出！它的代数思想就像算术中把 $\frac{5}{6}$ 拆成 $\frac{1}{2} + \frac{1}{3}$：通过多项式长除与部分分式分解，任何有理分式都能拆解为整式加上 $\frac{A}{(x - r)^k}$ 与 $\frac{Bx + C}{(x^2 + bx + c)^k}$ 这两类基本积木。</p>
        <p>阅读正文前先检验两个关键盲点：第一，为什么对 $\frac{x^2 + 1}{x + 1}$ 直接设 $\frac{A}{x + 1}$ 无论取什么常数 $A$ 都注定无解？第二，既然对一切 $x \neq 1$ 都有 $(\log|x - 1|)' = \frac{1}{x - 1}$，能不能直接算出 $\int_0^2 \frac{1}{x - 1}\,dx = [\log|x - 1|]_0^2 = \log 1 - \log 1 = 0$？</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 10.17, Figure 10.1 & Partial-Fraction Templates — Examples 10.18–10.21 (pp. 115–118)",
          labelZh: "定义 10.17、图 10.1 七步标准流程与部分分式模板 —— 例 10.18–10.21 精讲（讲义 pp. 115–118）",
          contentEn: String.raw`<p><strong>Definition 10.17 (Rational Function &amp; Proper Fraction, Notes p. 115):</strong> Let $P$ and $Q$ be real polynomials with $Q$ not the zero polynomial. The <em>rational function</em> (有理函数) $P/Q$ has natural domain $\{x \in \mathbb{R} : Q(x) \neq 0\}$; for $P \neq 0$, the fraction $P/Q$ is <strong>proper</strong> (真分式) if $\deg P < \deg Q$, and <em>improper</em> (假分式) if $\deg P \ge \deg Q$.</p>
          <p><em>Terminology Warning (Notes p. 116):</em> An <strong>improper rational fraction</strong> ($\deg P \ge \deg Q$, an algebraic degree comparison) is completely different from an <strong>improper integral</strong> (Chapter 9.3, an unbounded interval or unbounded integrand)!</p>
          <p><strong>Figure 10.1 Seven-Step Workflow (Notes p. 115):</strong><br/>
          <code>1. Domain {Q ≠ 0}</code> $\longrightarrow$ <code>2. Divide (if deg P ≥ deg Q)</code> $\longrightarrow$ <code>3. Factor Q over ℝ</code> $\longrightarrow$ <code>4. Write template</code> $\longrightarrow$ <code>5. Find coefficients</code> $\longrightarrow$ <code>6. Integrate</code> $\longrightarrow$ <code>7. Check (recombine &amp; differentiate)</code>.</p>
          <ul>
            <li><strong>Step 2 — Polynomial Division (p. 116):</strong> Whenever $\deg P \ge \deg Q$, divide first: $\frac{P(x)}{Q(x)} = S(x) + \frac{R(x)}{Q(x)}$ with $R = 0$ or $\deg R < \deg Q$ (common factors may be cancelled first, keeping original denominator zeros excluded from the domain).</li>
            <li><strong>Steps 3–4 — Real Factorisation &amp; Templates (p. 116):</strong> Every nonconstant real polynomial $Q$ factors over $\mathbb{R}$ into linear factors $(x - r)$ and monic <strong>irreducible quadratics</strong> $x^2 + bx + c$ with discriminant $b^2 - 4c < 0$. Every proper fraction $R/Q$ decomposes as a sum of:
              <ul>
                <li>For each repeated linear factor $(x - r)^m$ ($m \in \mathbb{Z}_+$): $\dfrac{A_1}{x - r} + \dfrac{A_2}{(x - r)^2} + \cdots + \dfrac{A_m}{(x - r)^m}$ (include <em>every</em> power $1 \le k \le m$!).</li>
                <li>For each repeated irreducible quadratic $(x^2 + bx + c)^m$ ($b^2 - 4c < 0$): $\dfrac{B_1 x + C_1}{x^2 + bx + c} + \cdots + \dfrac{B_m x + C_m}{(x^2 + bx + c)^m}$ (linear numerator $B_k x + C_k$ for each power!).</li>
              </ul>
            </li>
            <li><strong>Steps 5–6 — Lecture Benchmarks (Examples 10.18–10.21, pp. 116–118):</strong>
              <ul>
                <li><em>Ex. 10.18 (Distinct linear):</em> $\frac{1}{(x+1)(x+2)} = \frac{1}{x+1} - \frac{1}{x+2} \implies \log|x + 1| - \log|x + 2| + C$ ($x \neq -1, -2$). (Substituting $x = -1, -2$ into the cleared polynomial identity $1 = A(x+2) + B(x+1)$ is valid because two polynomials equal for $x \neq -1, -2$ are equal on all of $\mathbb{R}$!)</li>
                <li><em>Ex. 10.19 (Repeated linear):</em> $\frac{x + 1}{(x - 1)^2} = \frac{1}{x - 1} + \frac{2}{(x - 1)^2} \implies \log|x - 1| - \frac{2}{x - 1} + C$ ($x \neq 1$; note $\int (x-1)^{-k}\,dx = \frac{(x-1)^{1-k}}{1-k} + C$ for $k \ge 2$ is a power, <em>not</em> a log!).</li>
                <li><em>Ex. 10.20 (Division before decomposition):</em> $\frac{x^2 + 1}{x + 1} = x - 1 + \frac{2}{x + 1} \implies \frac{x^2}{2} - x + 2\log|x + 1| + C$ ($x \neq -1$).</li>
                <li><em>Ex. 10.21 (Irreducible quadratic):</em> Since $x^2 + 2x + 2 = (x + 1)^2 + 1 > 0$ on $\mathbb{R}$, split $\frac{2x + 3}{x^2 + 2x + 2} = \frac{2x + 2}{x^2 + 2x + 2} + \frac{1}{(x + 1)^2 + 1}$ to get $\log(x^2 + 2x + 2) + \arctan(x + 1) + C$ (no $|\cdot|$ needed since $x^2 + 2x + 2 > 0$).</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<p><strong>定义 10.17（有理函数与真分式，讲义 p. 115）：</strong> 设 $P, Q$ 为实系数多项式且 $Q$ 不为零多项式。<em>有理函数（rational function）</em> $P/Q$ 的自然定义域为 $\{x \in \mathbb{R} : Q(x) \neq 0\}$；当 $P \neq 0$ 时，若 $\deg P < \deg Q$ 称为<strong>真分式（proper fraction）</strong>，若 $\deg P \ge \deg Q$ 称为<em>假分式（improper fraction）</em>。</p>
          <p><em>术语防混警示（讲义 p. 116）：</em> 英文同词异义——<strong>假分式（improper fraction）</strong>描述分子次数 $\ge$ 分母次数，与第 9.3 节的<strong>反常积分（improper integral）</strong>毫无关系！例如 $\int_0^1 \frac{x^2+1}{x+1}\,dx$ 被积式是假分式，积分却是闭区间连续函数的正常定积分。</p>
          <p><strong>图 10.1 有理函数积分七步标准流程（讲义 p. 115）：</strong><br/>
          <code>1. 定自然定义域 {Q ≠ 0}</code> $\longrightarrow$ <code>2. 假分式先长除 (deg P ≥ deg Q)</code> $\longrightarrow$ <code>3. 在 ℝ 上分解 Q</code> $\longrightarrow$ <code>4. 写出待定模板</code> $\longrightarrow$ <code>5. 解待定系数</code> $\longrightarrow$ <code>6. 逐项积分</code> $\longrightarrow$ <code>7. 通分与求导双验算</code>。</p>
          <ul>
            <li><strong>第 2 步 —— 多项式带余除法（p. 116）：</strong> 只要 $\deg P \ge \deg Q$，必须先做整式除法 $\frac{P(x)}{Q(x)} = S(x) + \frac{R(x)}{Q(x)}$（$R = 0$ 或 $\deg R < \deg Q$；若先约去公因式，原分母零点仍须从原函数定义域中剔除）。</li>
            <li><strong>第 3–4 步 —— 实数域因式分解与待定模板（p. 116）：</strong> 任何非常数实多项式 $Q$ 在 $\mathbb{R}$ 上必分解为一次因式 $(x - r)$ 与判别式 $b^2 - 4c < 0$ 的首一<strong>不可约二次因式</strong> $x^2 + bx + c$ 的乘积；真分式 $R/Q$ 的标准模板包含：
              <ul>
                <li>对 $m$ 重线性因式 $(x - r)^m$（$m \in \mathbb{Z}_+$）：$\dfrac{A_1}{x - r} + \dfrac{A_2}{(x - r)^2} + \cdots + \dfrac{A_m}{(x - r)^m}$（从 $1$ 次到 $m$ 次<em>一项都不能漏</em>！）。</li>
                <li>对 $m$ 重不可约二次因式 $(x^2 + bx + c)^m$（$b^2 - 4c < 0$）：$\dfrac{B_1 x + C_1}{x^2 + bx + c} + \cdots + \dfrac{B_m x + C_m}{(x^2 + bx + c)^m}$（分子必须设为<em>一次式</em> $B_k x + C_k$！）。</li>
              </ul>
            </li>
            <li><strong>第 5–6 步 —— 讲义四大典型样板（例 10.18–10.21，pp. 116–118）：</strong>
              <ul>
                <li><em>例 10.18（单重一次因式）：</em> $\frac{1}{(x+1)(x+2)} = \frac{1}{x+1} - \frac{1}{x+2} \implies \log|x + 1| - \log|x + 2| + C\ (x \neq -1, -2)$。（清分母后得多项式恒等式 $1 = A(x+2)+B(x+1)$，因两多项式在无穷多点相等则在全 $\mathbb{R}$ 恒等，故直接代入根 $x = -1, -2$ 求系数完全严格！）</li>
                <li><em>例 10.19（重一次因式）：</em> $\frac{x + 1}{(x - 1)^2} = \frac{1}{x - 1} + \frac{2}{(x - 1)^2} \implies \log|x - 1| - \frac{2}{x - 1} + C\ (x \neq 1)$（注意 $k \ge 2$ 时 $\int (x-r)^{-k}\,dx = \frac{(x-r)^{1-k}}{1-k} + C$ 是负幂函数而非对数！）。</li>
                <li><em>例 10.20（先整除再分解）：</em> $\frac{x^2 + 1}{x + 1} = x - 1 + \frac{2}{x + 1} \implies \frac{x^2}{2} - x + 2\log|x + 1| + C\ (x \neq -1)$。</li>
                <li><em>例 10.21（不可约二次配方拆分）：</em> 由 $x^2 + 2x + 2 = (x + 1)^2 + 1 > 0$，拆为 $\frac{2x + 2}{x^2 + 2x + 2} + \frac{1}{(x + 1)^2 + 1}$，积得 $\log(x^2 + 2x + 2) + \arctan(x + 1) + C$（真数恒正无需绝对值）。</li>
              </ul>
            </li>
          </ul>`,
          noteEn: String.raw`<p><strong>Three Quick Sanity Checks Before Integrating Partial Fractions:</strong> (1) Check $\deg P < \deg Q$ first—skipping division when $\deg P \ge \deg Q$ makes the partial-fraction template algebraically inconsistent! (2) Count unknowns: the total number of undetermined constants ($A_i, B_j, C_j$) must always equal $\deg Q$. (3) Recombine your partial fractions mentally at one test number (say $x = 0$) before integrating, as urged in <strong>2018–19 Q6 Examiner Feedback</strong>.</p>
          <p><strong>Week 4 Seminar 2 Slide 1/4 Workflow (Ex. 10.24):</strong> Progress from one <em>distinct-linear</em> case (Ex. 10.24(1)) to <em>polynomial division</em>, a <em>repeated linear factor</em>, or an <em>irreducible quadratic</em> (Ex. 10.24(2)–(4), using Part 5 for full template practice if needed). In every case, state the <em>original domain</em> $\{Q \neq 0\}$ first, verify the decomposition by <em>recombination</em>, and check the primitive by differentiation.</p>`,
          noteZh: String.raw`<p><strong>部分分式动笔积分前快速自检三步：</strong> ① 先比次数：若 $\deg P \ge \deg Q$ 忘做长除法，待定系数方程组必无解或漏掉整式项；② 数未知数个数：所有待定常数（$A_i, B_j, C_j$）的总数永远恰好等于分母次数 $\deg Q$；③ 代一个简单数字（如 $x = 0$）心算核对左右两边是否相等（<strong>2018–19 Q6 考官 Feedback</strong> 专门强调的防错习惯）。</p>
          <p><strong>Week 4 Seminar 2 第 1 页研讨路径（习题 10.24）：</strong> 从一道<em>互异一次因式</em>起步（习题 10.24(1)），再进阶至<em>多项式长除</em>、<em>重线性因式</em>或<em>不可约二次因式</em>（习题 10.24(2)–(4)，按需用第 5 问加练完整待定模板）；每题均须先写明<em>原始自然定义域</em> $\{Q \neq 0\}$，再通过<em>通分合并</em>验证分解式并求导验算原函数。</p>`,
          proofEn: String.raw`<p><strong>General Completing-the-Square Formula for First-Power Irreducible Quadratics (Lecture Notes p. 118):</strong></p>
          <p>Let $q(x) = x^2 + bx + c$ with $b, c \in \mathbb{R}$ and discriminant $b^2 - 4c < 0$, and consider $\int \frac{Bx + C}{x^2 + bx + c}\,dx$ on $\mathbb{R}$:</p>
          <ol>
            <li><strong>Completing the square &amp; strict positivity:</strong> Rewrite $q(x) = \left(x + \frac{b}{2}\right)^2 + \left(c - \frac{b^2}{4}\right)$. Since $b^2 - 4c < 0$, we have $c - \frac{b^2}{4} = \frac{4c - b^2}{4} > 0$. Setting $k := \sqrt{c - \frac{b^2}{4}} > 0$ gives $q(x) = \left(x + \frac{b}{2}\right)^2 + k^2 \ge k^2 > 0$ for every $x \in \mathbb{R}$.</li>
            <li><strong>Splitting the linear numerator using $q'(x) = 2x + b$:</strong> Express $Bx + C$ as a multiple of $q'(x) = 2x + b$ plus a constant remainder:
            $$Bx + C = \frac{B}{2}(2x + b) + \left(C - \frac{Bb}{2}\right).$$</li>
            <li><strong>Integrating the logarithmic derivative piece:</strong> Substituting $u = q(x) > 0$ ($du = (2x + b)\,dx$) yields
            $$\int \frac{B}{2}\cdot\frac{2x + b}{q(x)}\,dx = \frac{B}{2}\int \frac{1}{u}\,du = \frac{B}{2}\log\bigl(x^2 + bx + c\bigr) + C_1.$$</li>
            <li><strong>Integrating the arctangent piece via scaling $w = \frac{x + b/2}{k}$:</strong> Since $k > 0$, set $w = \frac{x + b/2}{k}$ so $x + \frac{b}{2} = kw$ and $dx = k\,dw$. Then
            $$\int \frac{1}{(x + b/2)^2 + k^2}\,dx = \int \frac{k\,dw}{k^2(w^2 + 1)} = \frac{1}{k}\int \frac{1}{w^2 + 1}\,dw = \frac{1}{k}\arctan\left(\frac{x + b/2}{k}\right) + C_0.$$
            Combining Steps 3 and 4 gives on all of $\mathbb{R}$:
            $$\int \frac{Bx + C}{x^2 + bx + c}\,dx = \frac{B}{2}\log(x^2 + bx + c) + \frac{C - Bb/2}{k}\arctan\left(\frac{x + b/2}{k}\right) + C_{\text{tot}}. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>一次不可约二次分式 $\int \frac{Bx + C}{x^2 + bx + c}\,dx\ (b^2 - 4c < 0)$ 一般配方法推导（讲义 p. 118）：</strong></p>
          <ol>
            <li><strong>分母配方与全实轴正定性：</strong> 将分母配方为 $q(x) = x^2 + bx + c = \left(x + \frac{b}{2}\right)^2 + \left(c - \frac{b^2}{4}\right)$。由判别式 $b^2 - 4c < 0$ 知 $c - \frac{b^2}{4} > 0$，记正实数 $k := \sqrt{c - \frac{b^2}{4}} > 0$，则对一切 $x \in \mathbb{R}$ 恒有 $q(x) = \left(x + \frac{b}{2}\right)^2 + k^2 \ge k^2 > 0$。</li>
            <li><strong>按分母导数 $q'(x) = 2x + b$ 拆分一次分子：</strong> 作恒等变形凑出分子中的导数项：
            $$Bx + C = \frac{B}{2}(2x + b) + \left(C - \frac{Bb}{2}\right).$$</li>
            <li><strong>积出对数项：</strong> 令 $u = q(x) > 0\ (du = (2x + b)\,dx)$，因真数恒正无需加绝对值，得
            $$\int \frac{B}{2}\cdot\frac{2x + b}{q(x)}\,dx = \frac{B}{2}\log(x^2 + bx + c) + C_1.$$</li>
            <li><strong>线性伸缩换元积出反正切项：</strong> 因 $k > 0$，令 $w = \frac{x + b/2}{k}$，则 $x + \frac{b}{2} = kw,\ dx = k\,dw$（切勿漏掉外侧系数 $\frac{1}{k}$！）：
            $$\int \frac{1}{(x + b/2)^2 + k^2}\,dx = \int \frac{k\,dw}{k^2(w^2 + 1)} = \frac{1}{k}\arctan\left(\frac{x + b/2}{k}\right) + C_0.$$
            合并两项即得全实轴 $\mathbb{R}$ 上的完整原函数通式：
            $$\int \frac{Bx + C}{x^2 + bx + c}\,dx = \frac{B}{2}\log(x^2 + bx + c) + \frac{C - Bb/2}{k}\arctan\left(\frac{x + b/2}{k}\right) + C_{\text{tot}}. \quad \square$$</li>
          </ol>`
        },
        {
          type: "warning",
          labelEn: "Theorem 10.22 & Example 10.23 — Rational Primitives Exist Componentwise, NEVER Across a Pole! (pp. 118–119)",
          labelZh: "定理 10.22 与例 10.23 —— 有理函数区间内必有初等原函数，但严禁跨极点代值！（讲义 pp. 118–119）",
          contentEn: String.raw`<p><strong>Theorem 10.22 (Elementary Antiderivatives of Rational Functions, Notes p. 118, stated without general proof):</strong> Every real rational function $P/Q$ has an elementary antiderivative on <strong>each open interval</strong> on which its original denominator $Q$ is nonzero. <em>(Repeated irreducible quadratic factors $(x^2 + bx + c)^m$ with $m \ge 2$ also possess elementary primitives via reduction formulas, though their general calculation is not developed in this course.)</em></p>
          <ul>
            <li><strong>What Theorem 10.22 Does NOT Say — Example 10.23 (Crossing a Pole Is Forbidden, pp. 118–119):</strong> Having a valid primitive formula $\log|x - 1| + C$ on $(-\infty, 1)$ and on $(1, \infty)$ does <em>not</em> permit writing $\int_0^2 \frac{1}{x - 1}\,dx = [\log|x - 1|]_0^2 = 0$! Because $x = 1 \in (0, 2)$ is an interior singularity where $\frac{1}{x - 1}$ is unbounded, Definition 9.17 requires splitting at $x = 1$ and checking <em>both</em> one-sided improper limits independently ($0 < \varepsilon < 1$):
            $$\int_0^{1-\varepsilon} \frac{1}{x - 1}\,dx = \bigl[\log|x - 1|\bigr]_0^{1-\varepsilon} = \log\varepsilon \xrightarrow{\varepsilon \to 0^+} -\infty, \qquad \int_{1+\varepsilon}^2 \frac{1}{x - 1}\,dx = \bigl[\log|x - 1|\bigr]_{1+\varepsilon}^2 = -\log\varepsilon \xrightarrow{\varepsilon \to 0^+} +\infty.$$
            Both pieces diverge, so $\int_0^2 \frac{1}{x - 1}\,dx$ <strong>diverges</strong>! Symmetric cancellation of $-\infty$ and $+\infty$ is strictly illegal.</li>
            <li><strong>True Pole vs. Removable Point (Preview of Exercise 10.25, p. 119):</strong> Contrast $\frac{1}{x - 1}$ (unbounded pole at $1$) with $f(x) = \frac{x^2 - 1}{x - 1}$ on its natural domain $\mathbb{R} \setminus \{1\}$. Simplifying $f(x) = x + 1$ ($x \neq 1$) does <em>not</em> define $f(1)$, yet $f$ stays bounded near $1$ and both one-sided improper integrals $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon} f = \frac{3}{2}$ and $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2 f = \frac{5}{2}$ converge, summing to $4$—the proper integral of the continuous extension $\widetilde{f}(x) = x + 1$ on $[0, 2]$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 10.22（有理函数初等原函数存在定理，讲义 p. 118，陈述不证）：</strong> 每个实系数有理函数 $P/Q$ 在使原分母 $Q(x) \neq 0$ 的<strong>每一个开区间</strong>上都存在初等原函数。<em>（注：高次重不可约二次因式 $(x^2+bx+c)^m\ (m \ge 2)$ 同样存在初等原函数，其一般递推求法超出本课程计算范围。）</em></p>
          <ul>
            <li><strong>定理 10.22 绝不意味着可跨极点代值 —— 例 10.23（讲义 pp. 118–119）：</strong> 尽管 $\log|x - 1|$ 在 $(-\infty, 1)$ 和 $(1, \infty)$ 两侧各自都是 $\frac{1}{x - 1}$ 的原函数，但<em>绝对不能</em>把 $\int_0^2 \frac{1}{x - 1}\,dx$ 算成 $[\log|x - 1|]_0^2 = \log 1 - \log 1 = 0$！因为 $x = 1 \in (0, 2)$ 是被积函数趋于无穷的内部极点，违背式 (10.1) 的闭区间连续性前提；按第 9 章定义 9.17 必须在 $x = 1$ 处拆成两段独立考察单侧极限（$0 < \varepsilon < 1$）：
            $$\int_0^{1-\varepsilon} \frac{1}{x - 1}\,dx = \bigl[\log|x - 1|\bigr]_0^{1-\varepsilon} = \log\varepsilon \xrightarrow{\varepsilon \to 0^+} -\infty, \qquad \int_{1+\varepsilon}^2 \frac{1}{x - 1}\,dx = \bigl[\log|x - 1|\bigr]_{1+\varepsilon}^2 = -\log\varepsilon \xrightarrow{\varepsilon \to 0^+} +\infty.$$
            左右两段均发散（严禁把 $-\infty$ 与 $+\infty$ 对称抵消！），故反常积分 $\int_0^2 \frac{1}{x - 1}\,dx$ <strong>发散</strong>。</li>
            <li><strong>不可去极点 vs 可去间断点对比（衔接习题 10.25，讲义 p. 119）：</strong> 将极点发散的 $\frac{1}{x - 1}$ 与自然定义域同为 $\mathbb{R} \setminus \{1\}$ 的 $f(x) = \frac{x^2 - 1}{x - 1}$ 对比：约分 $f(x) = x + 1\ (x \neq 1)$ 虽不赋予 $f(1)$ 定义，但 $f$ 在 $1$ 附近有界，两段单侧反常积分 $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon} f = \frac{3}{2}$ 与 $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2 f = \frac{5}{2}$ 均收敛，其和 $\frac{3}{2} + \frac{5}{2} = 4$ 恰好等于连续延拓 $\widetilde{f}(x) = x + 1$ 在 $[0, 2]$ 上的正常积分！</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Mandatory Pre-Flight Check on Definite Rational Integrals:</strong> Before substituting $[a, b]$ into <em>any</em> rational antiderivative, solve $Q(x) = 0$ and check whether any root lies in $[a, b]$! If a root lies in $[a, b]$, FTC Part II does not apply directly—you must switch immediately to Chapter 9 improper limits.</p>`,
          noteZh: String.raw`<p><strong>有理函数定积分动笔前必做安检：</strong> 在将上下限 $[a, b]$ 代入任何有理函数的原函数之前，<strong>第一步永远是先检查分母根 $Q(x) = 0$ 是否落在闭区间 $[a, b]$ 内</strong>！一旦闭区间含分母零点，牛顿–莱布尼茨公式立即停用，必须转入第 9 章反常积分单侧极限流程。</p>`,
          proofEn: String.raw`<p><strong>Detailed Proof of Example 10.23 &amp; Positivity Contradiction When Crossing an Even-Order Pole:</strong></p>
          <ol>
            <li><strong>Why FTC Part II fails on $[0, 2]$ for $\frac{1}{x - 1}$:</strong> Equation (10.1) requires $f$ and $F$ to be continuous on the entire closed interval $[0, 2]$. Neither $\frac{1}{x - 1}$ nor $\log|x - 1|$ is defined (let alone bounded or continuous) at $x = 1 \in [0, 2]$.</li>
            <li><strong>Evaluating the two truncated proper integrals (Definition 9.17):</strong> For any $\varepsilon \in (0, 1)$, $\frac{1}{x - 1}$ is continuous on $[0, 1 - \varepsilon]$, where $x - 1 < 0 \implies |x - 1| = 1 - x$. By Equation (10.1) on $[0, 1 - \varepsilon]$,
            $$\int_0^{1-\varepsilon} \frac{1}{x - 1}\,dx = \bigl[\log(1 - x)\bigr]_0^{1-\varepsilon} = \log\varepsilon - \log 1 = \log\varepsilon \to -\infty \quad (\varepsilon \to 0^+).$$
            Similarly, on $[1 + \varepsilon, 2]$, $x - 1 > 0 \implies |x - 1| = x - 1$, giving
            $$\int_{1+\varepsilon}^2 \frac{1}{x - 1}\,dx = \bigl[\log(x - 1)\bigr]_{1+\varepsilon}^2 = \log 1 - \log\varepsilon = -\log\varepsilon \to +\infty \quad (\varepsilon \to 0^+).$$
            Since Definition 9.17 requires <em>both</em> $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon}$ and $\lim_{\eta\to 0^+}\int_{1+\eta}^2$ to exist as finite real numbers independently, $\int_0^2 \frac{1}{x - 1}\,dx$ diverges.</li>
            <li><strong>Absurdity exposed by an even-order pole:</strong> Consider the strictly positive rational function $g(x) = \frac{1}{(x - 1)^2} > 0$ on $[0, 3] \setminus \{1\}$, whose primitive on $(-\infty, 1)$ and $(1, \infty)$ is $G(x) = -\frac{1}{x - 1}$. Blindly computing $G(3) - G(0) = -\frac{1}{2} - 1 = -\frac{3}{2} < 0$ assigns a <strong>strictly negative value</strong> to the integral of a positive function! In reality, $\int_0^{1-\varepsilon} \frac{1}{(x-1)^2}\,dx = \frac{1}{\varepsilon} - 1 \to +\infty$ and $\int_{1+\varepsilon}^3 \frac{1}{(x-1)^2}\,dx = \frac{1}{\varepsilon} - \frac{1}{2} \to +\infty$, confirming divergence to $+\infty$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 10.23 发散性严格证明及偶次极点“正函数积出负数”荒谬性剖析：</strong></p>
          <ol>
            <li><strong>牛顿–莱布尼茨前提失效诊断：</strong> 式 (10.1) 要求被积函数与原函数在整个闭区间 $[0, 2]$ 上连续，而 $\frac{1}{x - 1}$ 与 $\log|x - 1|$ 在内部点 $x = 1$ 处均无定义且无界，根本不满足定理前提。</li>
            <li><strong>两段截断正常积分与独立极限计算（定义 9.17）：</strong> 对任意 $\varepsilon \in (0, 1)$，在 $[0, 1 - \varepsilon]$ 上 $x - 1 < 0 \implies |x - 1| = 1 - x$，被积函数连续，套用式 (10.1) 得
            $$\int_0^{1-\varepsilon} \frac{1}{x - 1}\,dx = \bigl[\log(1 - x)\bigr]_0^{1-\varepsilon} = \log\varepsilon - \log 1 = \log\varepsilon \xrightarrow{\varepsilon \to 0^+} -\infty.$$
            在 $[1 + \varepsilon, 2]$ 上 $x - 1 > 0 \implies |x - 1| = x - 1$，同理得
            $$\int_{1+\varepsilon}^2 \frac{1}{x - 1}\,dx = \bigl[\log(x - 1)\bigr]_{1+\varepsilon}^2 = \log 1 - \log\varepsilon = -\log\varepsilon \xrightarrow{\varepsilon \to 0^+} +\infty.$$
            按定义 9.17，内部奇点反常积分收敛要求左右两个单侧极限<strong>各自独立收敛为有限实数</strong>；此处两段均发散，故原积分发散。</li>
            <li><strong>偶次极点直观证伪（正函数竟算出负积分！）：</strong> 考察在 $x \neq 1$ 处恒严格为正的 $g(x) = \frac{1}{(x - 1)^2} > 0$，其区间内原函数为 $G(x) = -\frac{1}{x - 1}$。若盲目跨极点算 $G(3) - G(0) = -\frac{1}{2} - 1 = -\frac{3}{2} < 0$，竟给处处为正的函数算出了<strong>负面积</strong>，直接违背积分保序性（定理 8.13）！事实上 $\int_0^{1-\varepsilon} \frac{dx}{(x-1)^2} = \frac{1}{\varepsilon} - 1 \to +\infty$，$\int_{1+\varepsilon}^3 \frac{dx}{(x-1)^2} = \frac{1}{\varepsilon} - \frac{1}{2} \to +\infty$，两段均发散到 $+\infty$。 $\square$</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-10-6",
      sourceEn: "Lecture Notes Exercise 10.6 (Recognising substitutions, p. 112 / PDF p. 118 — Parts 1–4 · Week 4 Seminar 1 Slide 1/4: Parts 1–2 Start, Part 3 Reserve)",
      sourceZh: "讲义习题 10.6（识别复合结构与凑微分导数因子，p. 112 / PDF p. 118 —— 第 1–4 问全解 · Week 4 Seminar 1 第 1 页：第 1–2 问起步、第 3 问备用）",
      questionEn: String.raw`<ol>
        <li>Find $\int 3x^2(1 + x^3)^4\,dx$, identifying the inner function and its derivative. Check the answer by differentiation.</li>
        <li>Find $\int x e^{x^2}\,dx$ and explain the factor $1/2$.</li>
        <li>Find $\int \cos x\, e^{\sin x}\,dx$ and $\int \sin^3 x \cos x\,dx$. For each, identify the derivative factor.</li>
        <li>Find $\int e^x / (e^x + 2)\,dx$. Explain why the logarithm obtained is defined for every real $x$.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>求 $\int 3x^2(1 + x^3)^4\,dx$，指明内层函数及其导数，并通过求导验算结果。</li>
        <li>求 $\int x e^{x^2}\,dx$，并解释系数 $1/2$ 的来源。</li>
        <li>求 $\int \cos x\, e^{\sin x}\,dx$ 与 $\int \sin^3 x \cos x\,dx$，分别指明其中的导数因子。</li>
        <li>求 $\int e^x / (e^x + 2)\,dx$，并说明所得对数表达式为何对全体实数 $x \in \mathbb{R}$ 均有定义。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 1 Slide 1/4 Guidance):</strong> Before calculating, identify (1) the inner function $u = g(x)$, (2) its derivative factor $g'(x)\,dx$, and (3) any missing constant; return every indefinite answer to $x$ and check it by differentiation (Parts 1–2 are the Seminar 1 Start tasks; Part 3 is the Reserve task).</p>
      <ol>
        <li><strong>Inner function $u = 1 + x^3$ on $\mathbb{R}$:</strong> Its derivative is $u' = 3x^2$, giving the exact differential $du = 3x^2\,dx$:
        $$\int 3x^2(1 + x^3)^4\,dx = \int u^4\,du = \frac{u^5}{5} + C = \frac{(1 + x^3)^5}{5} + C.$$
        <em>Differentiation check:</em> $\frac{d}{dx}\left(\frac{(1+x^3)^5}{5} + C\right) = \frac{5(1+x^3)^4\cdot 3x^2}{5} = 3x^2(1 + x^3)^4$.</li>
        <li><strong>Inner function $u = x^2$ on $\mathbb{R}$:</strong> Since $du = 2x\,dx$, the integrand has $x\,dx = \frac{1}{2}\,du$. The factor $\frac{1}{2}$ compensates for the missing factor $2$ that appears when differentiating $(e^{x^2})' = 2x e^{x^2}$:
        $$\int x e^{x^2}\,dx = \frac{1}{2}\int e^u\,du = \frac{1}{2}e^{x^2} + C.$$</li>
        <li><strong>Two compositions with $u = \sin x$:</strong> In both integrals, the derivative factor is $\cos x\,dx = du$ (since $(\sin x)' = \cos x$):
        $$\int \cos x\, e^{\sin x}\,dx = \int e^u\,du = e^{\sin x} + C, \qquad \int \sin^3 x \cos x\,dx = \int u^3\,du = \frac{\sin^4 x}{4} + C.$$</li>
        <li><strong>Inner function $u = e^x + 2$ on $\mathbb{R}$:</strong> Here $du = e^x\,dx$. Because $e^x > 0$ for every $x \in \mathbb{R}$, we have $e^x + 2 > 2 > 0$ for all $x \in \mathbb{R}$. Hence the argument of the logarithm is strictly positive everywhere on $\mathbb{R}$ (no absolute value bars needed):
        $$\int \frac{e^x}{e^x + 2}\,dx = \int \frac{1}{u}\,du = \log(e^x + 2) + C.$$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 1 第 1 页指引）：</strong> 动笔计算前先辨认 ① 内层函数 $u = g(x)$、② 导数因子 $g'(x)\,dx$、③ 缺失的常数倍；不定积分算完务必回代为 $x$ 并用链式法则求导验算（第 1–2 问为 Seminar 1 起步题，第 3 问为备用题）。</p>
      <ol>
        <li><strong>内层函数 $u = 1 + x^3$（定义域 $\mathbb{R}$）：</strong> 导数为 $u' = 3x^2$，即 $du = 3x^2\,dx$ 完整配齐：
        $$\int 3x^2(1 + x^3)^4\,dx = \int u^4\,du = \frac{u^5}{5} + C = \frac{(1 + x^3)^5}{5} + C.$$
        <em>求导验算：</em> $\frac{d}{dx}\left(\frac{(1+x^3)^5}{5} + C\right) = \frac{5(1+x^3)^4\cdot 3x^2}{5} = 3x^2(1 + x^3)^4$。</li>
        <li><strong>内层函数 $u = x^2$（定义域 $\mathbb{R}$）：</strong> 由 $du = 2x\,dx$ 得 $x\,dx = \frac{1}{2}\,du$。因为 $(e^{x^2})' = 2x e^{x^2}$ 会多出一个系数 $2$，故必须乘以 $\frac{1}{2}$ 予以抵消配平：
        $$\int x e^{x^2}\,dx = \frac{1}{2}\int e^u\,du = \frac{1}{2}e^{x^2} + C.$$</li>
        <li><strong>两个以 $u = \sin x$ 为内层的积分：</strong> 两题的导数因子均为 $\cos x\,dx = du$（外层分别为 $e^u$ 与 $u^3$）：
        $$\int \cos x\, e^{\sin x}\,dx = \int e^u\,du = e^{\sin x} + C, \qquad \int \sin^3 x \cos x\,dx = \int u^3\,du = \frac{\sin^4 x}{4} + C.$$</li>
        <li><strong>内层函数 $u = e^x + 2$（定义域 $\mathbb{R}$）：</strong> 导数因子 $du = e^x\,dx$。由于对任意实数 $x \in \mathbb{R}$ 恒有 $e^x > 0$，故 $e^x + 2 > 2 > 0$ 在全实轴恒正，对数真数处处大于零（无需加绝对值）：
        $$\int \frac{e^x}{e^x + 2}\,dx = \int \frac{1}{u}\,du = \log(e^x + 2) + C.$$</li>
      </ol>`,
      keyPointEn: String.raw`Week 4 Seminar 1 Slide 1/4 habit: always return indefinite substitutions to $x$ and differentiate to check. Whenever $\frac{g'(x)}{g(x)}$ appears, $\int \frac{g'(x)}{g(x)}\,dx = \log|g(x)| + C$; if $g(x) > 0$ for all $x$ in the domain (like $e^x + 2$ or $1 + x^2$), drop the absolute value bars and state positivity explicitly.`,
      keyPointZh: String.raw`Week 4 Seminar 1 第 1 页规范：不定积分换元后务必回代 $x$ 并求导验算。凡形如 $\int \frac{g'(x)}{g(x)}\,dx$ 均可直接凑成 $\log|g(x)| + C$；若能说明 $g(x) > 0$ 恒成立（如 $e^x + 2$ 或 $1 + x^2$），可省去绝对值符号并简述正性理由。`
    },
    {
      id: "mfc-lec-10-7",
      sourceEn: "Lecture Notes Exercise 10.7 (Substitution and bounds, p. 112 / PDF p. 118 — Parts 1–4 · Week 4 Seminar 1 Slide 2/4: Parts 1–3, begin with Part 2 diagnosis)",
      sourceZh: "讲义习题 10.7（定积分换元与上下限同步变换、非单射合法性剖析，p. 112 / PDF p. 118 —— 第 1–4 问全解 · Week 4 Seminar 1 第 2 页：第 1–3 问，从第 2 问错解诊断切入）",
      questionEn: String.raw`<ol>
        <li>Evaluate $\int_0^1 2x/(1 + x^2)\,dx$ with transformed bounds.</li>
        <li>A proposed solution writes $\int_0^1 2x/(1 + x^2)\,dx = \int_0^1 1/u\,du$ after $u = 1 + x^2$. Identify the error and correct it.</li>
        <li>Evaluate $\int_0^1 x e^{x^2}\,dx$, showing both the transformed bounds and the constant factor.</li>
        <li>Apply Theorem 10.2 to $u = x^2$ in $\int_{-1}^1 2x\,dx$. Explain why non-injectivity does not invalidate the calculation.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>通过同步变换积分上下限计算 $\int_0^1 2x/(1 + x^2)\,dx$。</li>
        <li>某解答在令 $u = 1 + x^2$ 后写出 $\int_0^1 2x/(1 + x^2)\,dx = \int_0^1 1/u\,du$。指出其中的错误并改正。</li>
        <li>计算 $\int_0^1 x e^{x^2}\,dx$，清晰展示变换后的上下限与常数因子。</li>
        <li>将定理 10.2 应用于 $\int_{-1}^1 2x\,dx$ 中的换元 $u = x^2$，并解释为何非单射性不会使该计算失效。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 1 Slide 2/4 Guidance):</strong> Begin with Part 2 to diagnose the mixed-variable error, then compute a correct definite example (Parts 1 &amp; 3) by transforming both bounds $a \mapsto g(a)$ and $b \mapsto g(b)$ consistently under Theorem 10.2 (which does not require $g$ to be injective).</p>
      <ol>
        <li><strong>Transformed bounds for $u = 1 + x^2$:</strong> Here $du = 2x\,dx$, $u(0) = 1 + 0^2 = 1$, and $u(1) = 1 + 1^2 = 2$. Since $1/u$ is continuous on $[1, 2]$,
        $$\int_0^1 \frac{2x}{1 + x^2}\,dx = \int_1^2 \frac{1}{u}\,du = [\log u]_1^2 = \log 2 - \log 1 = \log 2.$$</li>
        <li><strong>Diagnosing the bound-mismatch error:</strong> The proposed equality replaces the integrand and differential in terms of $u$ while <em>retaining the old $x$-limits $0$ and $1$</em> instead of transforming them to $u(0) = 1$ and $u(1) = 2$ (worse still, $\int_0^1 \frac{1}{u}\,du$ is a divergent improper integral at $u = 0$!). Replacing the bounds by $1$ and $2$ corrects it to $\int_1^2 \frac{1}{u}\,du = \log 2$.</li>
        <li><strong>Evaluating $\int_0^1 x e^{x^2}\,dx$:</strong> Set $u = x^2$, so $du = 2x\,dx \implies x\,dx = \frac{1}{2}\,du$, with $u(0) = 0$ and $u(1) = 1$:
        $$\int_0^1 x e^{x^2}\,dx = \frac{1}{2}\int_0^1 e^u\,du = \frac{1}{2}\bigl[e^u\bigr]_0^1 = \frac{e - 1}{2}.$$</li>
        <li><strong>Applying Theorem 10.2 to $u = x^2$ on $[-1, 1]$:</strong> Take $g(x) = x^2 \in C^1(\mathbb{R})$ and $f(u) = 1$ (continuous on $\mathbb{R}$). Since $g(-1) = 1$ and $g(1) = 1$, Theorem 10.2 gives
        $$\int_{-1}^1 2x\,dx = \int_{g(-1)}^{g(1)} 1\,du = \int_1^1 1\,du = 0.$$
        Non-injectivity of $g(x) = x^2$ on $[-1, 1]$ does <em>not</em> invalidate this step because Theorem 10.2 relies solely on FTC Part I, the Chain Rule $\frac{d}{dx}F(g(x)) = f(g(x))g'(x)$, and FTC Part II—it never inverts $g$.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 1 第 2 页指引）：</strong> 先从第 2 问切入诊断“新变量配旧上下限”的混变量错误，再按定理 10.2 完成正确定积分算例（第 1、3 问），做到换变量即同步变换上下限 $a \mapsto g(a),\ b \mapsto g(b)$（且定理证明全程无需 $g$ 可逆）。</p>
      <ol>
        <li><strong>同步换限求 $\int_0^1 \frac{2x}{1+x^2}\,dx$：</strong> 令 $u = 1 + x^2$，则 $du = 2x\,dx$；当 $x = 0$ 时 $u = 1$，当 $x = 1$ 时 $u = 2$。因 $1/u$ 在 $[1, 2]$ 上连续：
        $$\int_0^1 \frac{2x}{1 + x^2}\,dx = \int_1^2 \frac{1}{u}\,du = [\log u]_1^2 = \log 2 - 0 = \log 2.$$</li>
        <li><strong>错解诊断与修正：</strong> 错误在于将被积函数与微分换为 $u$ 的同时，<strong>遗漏了上下限变换</strong>，把 $u$ 的积分限仍错写为 $x$ 的旧限 $[0, 1]$（甚至在 $u = 0$ 处凭空造出了发散奇点！）。正确写法是将上下限同步改为 $u(0) = 1,\ u(1) = 2$，得 $\int_1^2 \frac{1}{u}\,du = \log 2$。</li>
        <li><strong>求 $\int_0^1 x e^{x^2}\,dx$：</strong> 令 $u = x^2$，则 $du = 2x\,dx \implies x\,dx = \frac{1}{2}\,du$，上下限映射为 $x = 0 \mapsto u = 0$，$x = 1 \mapsto u = 1$（此处新旧上下限数值碰巧相同，但仍须写出换限验证步骤！）：
        $$\int_0^1 x e^{x^2}\,dx = \frac{1}{2}\int_0^1 e^u\,du = \frac{1}{2}\bigl[e^u\bigr]_0^1 = \frac{e - 1}{2}.$$</li>
        <li><strong>非单射换元 $u = x^2$ 的合法性：</strong> 取 $g(x) = x^2 \in C^1(\mathbb{R})$ 及连续函数 $f(u) = 1$。由 $g(-1) = 1,\ g(1) = 1$ 及定理 10.2 得 $\int_{-1}^1 2x\,dx = \int_1^1 1\,du = 0$。非单射之所以完全合法，是因为定理 10.2 的证明只用到变上限求导（FTC I）、正向链式法则 $\frac{d}{dx}F(g(x)) = f(g(x))g'(x)$ 与牛顿–莱布尼茨公式（FTC II），从头到尾不需要求反函数 $g^{-1}$。</li>
      </ol>`,
      keyPointEn: String.raw`Seminar 1 Slide 2/4 rule: change both bounds consistently whenever the integration variable changes—even when $u(0) = 0$ and $u(1) = 1$ happen to match the numerical $x$-bounds (as in Part 3 with $u = x^2$), explicitly write "$x = 0 \implies u = 0$, $x = 1 \implies u = 1$" so the marker sees you transformed bounds deliberately.`,
      keyPointZh: String.raw`Seminar 1 第 2 页核心口诀：积分变量一换，上下限两端必须同步改写——即便像第 3 问 $u = x^2$ 在 $[0, 1]$ 上新旧上下限数值碰巧一致，卷面上也务必写出“$x = 0 \mapsto u = 0,\ x = 1 \mapsto u = 1$”，向阅卷人证明你执行了换限而非忘换限！`
    },
    {
      id: "mfc-lec-10-14",
      sourceEn: "Lecture Notes Exercise 10.14 (Integration by parts, p. 115 / PDF p. 121 — Parts 1–4 · Week 4 Seminar 1 Slide 3/4: Parts 1–3 core, Part 4 further practice)",
      sourceZh: "讲义习题 10.14（分部积分基本计算、定积分边界代值与三角常数缩放，p. 115 / PDF p. 121 —— 第 1–4 问全解 · Week 4 Seminar 1 第 3 页：第 1–3 问核心、第 4 问拓展练习）",
      questionEn: String.raw`<ol>
        <li>Find $\int x e^x\,dx$, recording $u$, $u'$, $v'$ and $v$, and check your answer.</li>
        <li>Evaluate $\int_1^e \log x\,dx$ by parts, with an explicit endpoint calculation.</li>
        <li>Evaluate $\int_0^1 x e^x\,dx$ directly with the definite parts formula.</li>
        <li>Find $\int x\sin(5x)\,dx$, accounting for the constant in the trigonometric primitive.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>求 $\int x e^x\,dx$，明确列出 $u, u', v', v$，并通过求导验算答案。</li>
        <li>用分部积分法计算 $\int_1^e \log x\,dx$，写出完整的端点代值过程。</li>
        <li>直接使用定积分分部积分公式计算 $\int_0^1 x e^x\,dx$。</li>
        <li>求 $\int x\sin(5x)\,dx$，注意处理三角原函数中的常数缩放因子。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 1 Slide 3/4 Guidance):</strong> For each calculation, record all four pieces $(u, u', v', v)$ explicitly, explain why the remaining integral $\int u'v\,dx$ is simpler than the original, and show both endpoint substitutions explicitly in definite problems (Parts 1–3 are core; Part 4 is further practice).</p>
      <ol>
        <li><strong>Indefinite $\int x e^x\,dx$:</strong> Set $u(x) = x$, $u'(x) = 1$, $v'(x) = e^x$, and $v(x) = e^x$ (remaining integral $\int 1\cdot e^x\,dx$ drops the factor $x$ to a table primitive):
        $$\int x e^x\,dx = x e^x - \int 1\cdot e^x\,dx = (x - 1)e^x + C.$$
        <em>Check:</em> $\frac{d}{dx}\bigl((x - 1)e^x + C\bigr) = 1\cdot e^x + (x - 1)e^x = x e^x$.</li>
        <li><strong>Definite $\int_1^e \log x\,dx$:</strong> On $[1, e] \subset (0, \infty)$, set $u(x) = \log x$ ($u'(x) = 1/x$) and $v'(x) = 1$ ($v(x) = x$), eliminating $\log x$ via $x\cdot\frac{1}{x} = 1$. By Theorem 10.8,
        $$\int_1^e \log x\,dx = \bigl[x\log x\bigr]_1^e - \int_1^e x\cdot\frac{1}{x}\,dx = \bigl(e\log e - 1\log 1\bigr) - \bigl[x\bigr]_1^e = (e\cdot 1 - 0) - (e - 1) = 1.$$</li>
        <li><strong>Definite $\int_0^1 x e^x\,dx$:</strong> With $u(x) = x$ ($u' = 1$) and $v'(x) = e^x$ ($v = e^x$), the remaining integral reduces to $\int_0^1 e^x\,dx$, and Equation (10.3) gives
        $$\int_0^1 x e^x\,dx = \bigl[x e^x\bigr]_0^1 - \int_0^1 e^x\,dx = \bigl(1\cdot e^1 - 0\cdot e^0\bigr) - \bigl(e^1 - e^0\bigr) = e - (e - 1) = 1.$$</li>
        <li><strong>Indefinite $\int x\sin(5x)\,dx$:</strong> Set $u(x) = x$ ($u'(x) = 1$) and $v'(x) = \sin(5x)$, so $v(x) = -\frac{1}{5}\cos(5x)$ (remaining integral drops $x$ to a pure cosine):
        $$\int x\sin(5x)\,dx = -\frac{x}{5}\cos(5x) - \int 1\cdot\left(-\frac{1}{5}\cos(5x)\right)\,dx = -\frac{x}{5}\cos(5x) + \frac{1}{5}\int \cos(5x)\,dx = -\frac{x}{5}\cos(5x) + \frac{1}{25}\sin(5x) + C.$$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 1 第 3 页指引）：</strong> 每次计算均须先整齐写出 $(u, u', v', v)$ 四要素，说明为何剩余积分 $\int u'v\,dx$ 比原积分更简单，并在定积分题中完整展示上下两个端点的代值（第 1–3 问为核心研讨，第 4 问为拓展练习）。</p>
      <ol>
        <li><strong>求 $\int x e^x\,dx$：</strong> 记 $u(x) = x,\ u'(x) = 1,\ v'(x) = e^x,\ v(x) = e^x$（剩余积分 $\int e^x\,dx$ 消去多项式 $x$，一步查表即可）：
        $$\int x e^x\,dx = x e^x - \int 1\cdot e^x\,dx = (x - 1)e^x + C.$$
        <em>求导验算：</em> $\frac{d}{dx}\bigl((x - 1)e^x + C\bigr) = e^x + (x - 1)e^x = x e^x$。</li>
        <li><strong>求 $\int_1^e \log x\,dx$：</strong> 在 $[1, e] \subset (0, \infty)$ 上取 $u(x) = \log x\ (u' = 1/x)$ 与隐含因子 $v'(x) = 1\ (v = x)$（乘积 $x\cdot\frac{1}{x}=1$ 彻底消去对数），由定理 10.8 得：
        $$\int_1^e \log x\,dx = \bigl[x\log x\bigr]_1^e - \int_1^e x\cdot\frac{1}{x}\,dx = \bigl(e\log e - 1\log 1\bigr) - \bigl[x\bigr]_1^e = (e - 0) - (e - 1) = 1.$$</li>
        <li><strong>求 $\int_0^1 x e^x\,dx$：</strong> 取 $u(x) = x\ (u' = 1)$，$v'(x) = e^x\ (v = e^x)$，剩余积分降阶为 $\int_0^1 e^x\,dx$，直接套用式 (10.3)：
        $$\int_0^1 x e^x\,dx = \bigl[x e^x\bigr]_0^1 - \int_0^1 e^x\,dx = (1\cdot e - 0) - (e - 1) = 1.$$</li>
        <li><strong>求 $\int x\sin(5x)\,dx$：</strong> 取 $u(x) = x\ (u' = 1)$，$v'(x) = \sin(5x)$，则其原函数为 $v(x) = -\frac{1}{5}\cos(5x)$（剩余积分消去 $x$ 化为纯余弦）：
        $$\int x\sin(5x)\,dx = -\frac{x}{5}\cos(5x) - \int \left(-\frac{1}{5}\cos(5x)\right)\,dx = -\frac{x}{5}\cos(5x) + \frac{1}{5}\int \cos(5x)\,dx = -\frac{x}{5}\cos(5x) + \frac{1}{25}\sin(5x) + C.$$</li>
      </ol>`,
      keyPointEn: String.raw`Seminar 1 Slide 3/4 checklist: record $u, u', v', v$, explain why $\int u'v\,dx$ is simpler, and show both endpoint substitutions in definite parts. In $\int x\sin(kx)\,dx$ ($k \neq 0$), antidifferentiating twice divides by $k$ twice: the $x\cos(kx)$ term carries $1/k$ while the $\sin(kx)$ term carries $1/k^2$.`,
      keyPointZh: String.raw`Seminar 1 第 3 页核对清单：写齐 $u, u', v', v$、说明 $\int u'v\,dx$ 为何简化，定积分完整写出上下两端点代值。此外，在 $\int x\sin(kx)\,dx\ (k \neq 0)$ 中，三角因子先后积分了两次，故第一项乘 $\frac{1}{k}$、第二项必乘 $\frac{1}{k^2}$（切勿漏除第二个 $k$！）。`
    },
    {
      id: "mfc-lec-10-15",
      sourceEn: "Lecture Notes Exercise 10.15 (Comparing choices and repeating parts, p. 115 / PDF p. 121 — Parts 1–3 · Week 4 Seminar 1 Slide 4/4: Parts 1–2)",
      sourceZh: "讲义习题 10.15（选因子优劣对比、二次分部积分与多项式降次终止机制，p. 115 / PDF p. 121 —— 第 1–3 问全解 · Week 4 Seminar 1 第 4 页：第 1–2 问）",
      questionEn: String.raw`<ol>
        <li>For $\int x e^x\,dx$, compare $u = x$, $v' = e^x$ with $u = e^x$, $v' = x$. Explain which remaining integral is simpler and why.</li>
        <li>Outline and then complete two applications of parts for $\int x^2 \cos x\,dx$. Check the final answer by differentiation.</li>
        <li>Explain why repeated differentiation of a polynomial can terminate a parts calculation with an exponential or a sine/cosine factor.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>对 $\int x e^x\,dx$，对比 $u = x, v' = e^x$ 与 $u = e^x, v' = x$ 两种选法，说明哪一种所得剩余积分更简单及其原因。</li>
        <li>先简述思路，再完整执行两次分部积分求出 $\int x^2 \cos x\,dx$，并通过求导验算最终结果。</li>
        <li>解释当多项式与指数函数或正余弦函数相乘时，为何对多项式反复求导能使分部积分有限步终止。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 1 Slide 4/4 Guidance):</strong> Compare factor choices before calculating (Part 1) to verify that passing from $uv'$ to $u'v$ lowers algebraic complexity, then outline and execute two-stage repeated parts with a final differentiation check (Part 2; as Slide 4 notes, unfinished repeated-parts arithmetic makes ideal independent practice).</p>
      <ol>
        <li><strong>Comparing the two factor choices on $\int x e^x\,dx$:</strong>
          <ul>
            <li><em>Choice A ($u = x,\ v' = e^x \implies u' = 1,\ v = e^x$):</em> Gives $x e^x - \int e^x\,dx$. Differentiating $x$ lowers the polynomial degree from $1$ to $0$, leaving an elementary table integral $\int e^x\,dx = e^x + C$.</li>
            <li><em>Choice B ($u = e^x,\ v' = x \implies u' = e^x,\ v = \frac{1}{2}x^2$):</em> Gives $\frac{1}{2}x^2 e^x - \frac{1}{2}\int x^2 e^x\,dx$. Although algebraically valid, antidifferentiating $x$ raises the polynomial degree from $1$ to $2$ while $(e^x)' = e^x$ stays unchanged, making the remaining integral strictly harder!</li>
          </ul>
        </li>
        <li><strong>Two-step calculation of $\int x^2\cos x\,dx$:</strong> <em>Outline:</em> Differentiate the quadratic factor twice ($x^2 \to 2x \to 2$) while antidifferentiating the trigonometric factor ($\cos x \to \sin x \to -\cos x$).<br/>
        <em>Step 1 ($u_1 = x^2,\ v_1' = \cos x \implies u_1' = 2x,\ v_1 = \sin x$):</em>
        $$\int x^2\cos x\,dx = x^2\sin x - 2\int x\sin x\,dx.$$
        <em>Step 2 ($u_2 = x,\ v_2' = \sin x \implies u_2' = 1,\ v_2 = -\cos x$):</em>
        $$\int x\sin x\,dx = -x\cos x - \int (-\cos x)\,dx = -x\cos x + \sin x.$$
        <em>Combine:</em> $\int x^2\cos x\,dx = x^2\sin x - 2(-x\cos x + \sin x) + C = (x^2 - 2)\sin x + 2x\cos x + C$.<br/>
        <em>Differentiation check:</em> $\frac{d}{dx}\bigl[(x^2 - 2)\sin x + 2x\cos x + C\bigr] = 2x\sin x + (x^2 - 2)\cos x + 2\cos x - 2x\sin x = x^2\cos x$.</li>
        <li><strong>Why polynomial differentiation terminates:</strong> Every polynomial $P(x)$ of degree $m \in \mathbb{N}$ satisfies $\deg P' = m - 1$ (for $m \ge 1$), so after $m$ differentiations $P^{(m)}(x)$ is a constant and $P^{(m+1)}(x) \equiv 0$. Meanwhile, $e^{\alpha x}$, $\sin(\beta x)$, and $\cos(\beta x)$ can be antidifferentiated $m$ times while remaining pure exponentials or sines/cosines ($\alpha, \beta \neq 0$). After $m$ applications of parts, the remaining integral is a constant multiple of $\int e^{\alpha x}\,dx$, $\int \sin(\beta x)\,dx$, or $\int \cos(\beta x)\,dx$, terminating the process.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 1 第 4 页指引）：</strong> 动笔前先对比因子选法（第 1 问），确认 $u \to u'$ 真正降低代数复杂度；再先搭框架后完成两次分部并求导验算（第 2 问；第 4 页提示未及当堂算完的多次分部算术可留作课后独立练习）。</p>
      <ol>
        <li><strong>两种选法对比：</strong>
          <ul>
            <li><em>选法 A（$u = x,\ v' = e^x \implies u' = 1,\ v = e^x$）：</em> 得 $x e^x - \int e^x\,dx$。多项式因子求导后次数从 $1$ 降为 $0$，剩余积分直接化为基本原函数表中的 $\int e^x\,dx$，更简单。</li>
            <li><em>选法 B（$u = e^x,\ v' = x \implies u' = e^x,\ v = \frac{1}{2}x^2$）：</em> 得 $\frac{1}{2}x^2 e^x - \frac{1}{2}\int x^2 e^x\,dx$。等式虽无逻辑错误，但把多项式拿去积分使次数升为 $2$ 次，而 $e^x$ 求导不变，剩余积分比原题更难！</li>
          </ul>
        </li>
        <li><strong>两次分部积分求 $\int x^2\cos x\,dx$：</strong> <em>思路：</em> 连续两次将多项式选作 $u$ 求导降次（$x^2 \to 2x \to 2$），将三角因子选作 $v'$ 积分（$\cos x \to \sin x \to -\cos x$）。<br/>
        <em>第一次（$u_1 = x^2,\ v_1' = \cos x \implies u_1' = 2x,\ v_1 = \sin x$）：</em> $\int x^2\cos x\,dx = x^2\sin x - 2\int x\sin x\,dx$。<br/>
        <em>第二次（$u_2 = x,\ v_2' = \sin x \implies u_2' = 1,\ v_2 = -\cos x$）：</em> $\int x\sin x\,dx = -x\cos x + \int \cos x\,dx = -x\cos x + \sin x$。<br/>
        <em>合并（注意括号外 $-2$ 分配律变号！）：</em> $\int x^2\cos x\,dx = (x^2 - 2)\sin x + 2x\cos x + C$。<br/>
        <em>求导验算：</em> $\bigl[(x^2 - 2)\sin x + 2x\cos x + C\bigr]' = 2x\sin x + (x^2 - 2)\cos x + 2\cos x - 2x\sin x = x^2\cos x$。</li>
        <li><strong>有限步终止机制：</strong> 任意 $m$ 次多项式 $P(x)$（$m \in \mathbb{N}$）每求导一次次数减 $1$，求导 $m$ 次后化为常数（第 $m+1$ 阶导数恒为 $0$）；而 $e^{\alpha x}$ 或 $\sin(\beta x), \cos(\beta x)$（$\alpha, \beta \neq 0$）无论积分多少次仍保持同族的指数或正余弦形式。因此连续执行 $m$ 次分部积分后，剩余被积式中的多项式因子必退化为常数，一步即可查表积出。</li>
      </ol>`,
      keyPointEn: String.raw`Seminar 1 Slide 4/4 tip: keep the factor-selection direction consistent across repeated parts, wrap the second parts result in brackets $-2\bigl(-x\cos x + \sin x\bigr)$ to protect signs, and always verify the combined primitive by differentiation!`,
      keyPointZh: String.raw`Seminar 1 第 4 页要点：多次分部务必保持同一降次方向，嵌套代入第二次结果时给内层整体加括号 $-2\bigl(-x\cos x + \sin x\bigr)$ 防止漏乘或变号，收笔必用求导验算！`
    },
    {
      id: "mfc-lec-10-16",
      sourceEn: "Lecture Notes Exercise 10.16 (Techniques inside improper limits, p. 115 / PDF p. 121 — Parts 1–3 · Week 4 Seminar 1 Slide 4/4 Reserve: Part 1 only)",
      sourceZh: "讲义习题 10.16（反常积分中的分部与换元：先截断闭区间再证边界极限，p. 115 / PDF p. 121 —— 第 1–3 问全解 · Week 4 Seminar 1 第 4 页备用：仅第 1 问）",
      questionEn: String.raw`<p>In each part, begin with proper truncated integrals and justify every limiting boundary term.</p>
      <ol>
        <li>Evaluate $\int_0^\infty x e^{-x}\,dx$.</li>
        <li>Determine whether $\int_0^1 x\log x\,dx$ converges, and find its value if it does. You may use L'Hôpital's Rule to examine $\varepsilon^2 \log \varepsilon$ as $\varepsilon \to 0^+$.</li>
        <li>Evaluate $\int_0^\infty 2x e^{-x^2}\,dx$ by substitution on $[0, R]$ and a limit.</li>
      </ol>`,
      questionZh: String.raw`<p>以下各问均须先写出截断闭区间上的正常定积分，再严格论证每一个边界项的极限。</p>
      <ol>
        <li>计算 $\int_0^\infty x e^{-x}\,dx$。</li>
        <li>判断反常积分 $\int_0^1 x\log x\,dx$ 是否收敛；若收敛，求出其值（可使用洛必达法则考察 $\varepsilon \to 0^+$ 时 $\varepsilon^2\log\varepsilon$ 的极限）。</li>
        <li>通过在 $[0, R]$ 上换元再取极限，计算 $\int_0^\infty 2x e^{-x^2}\,dx$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 1 Slide 4/4 Reserve Guidance):</strong> Attempt Part 1 (the official Seminar 1 improper-parts reserve) only after basic substitution and parts are secure. Apply Theorem 10.8 or Theorem 10.2 strictly on a finite truncated interval ($[0, R]$ or $[\varepsilon, 1]$) first, and take the improper limit afterwards using L'Hôpital's Rule for every boundary term.</p>
      <ol>
        <li><strong>Evaluating $\int_0^\infty x e^{-x}\,dx$:</strong> Fix $R > 0$. On $[0, R]$, apply Theorem 10.8 with $u(x) = x$ ($u' = 1$) and $v'(x) = e^{-x}$ ($v = -e^{-x}$):
        $$\int_0^R x e^{-x}\,dx = \bigl[-x e^{-x}\bigr]_0^R + \int_0^R e^{-x}\,dx = -R e^{-R} + \bigl[-e^{-x}\bigr]_0^R = 1 - R e^{-R} - e^{-R}.$$
        As $R \to \infty$, $\lim_{R\to\infty} e^{-R} = 0$, and for $\frac{R}{e^R}$ ($\infty/\infty$ form, $(e^R)' = e^R \neq 0$), L'Hôpital's Rule (Theorem 5.6) gives $\lim_{R\to\infty}\frac{R}{e^R} = \lim_{R\to\infty}\frac{1}{e^R} = 0$. Therefore $\int_0^\infty x e^{-x}\,dx := \lim_{R\to\infty}\int_0^R x e^{-x}\,dx = 1 - 0 - 0 = 1$.</li>
        <li><strong>Convergence &amp; value of $\int_0^1 x\log x\,dx$:</strong> The integrand is continuous on $(0, 1]$ with a singularity at $x = 0$. Fix $\varepsilon \in (0, 1)$ and apply Theorem 10.8 on $[\varepsilon, 1]$ with $u(x) = \log x$ ($u' = 1/x$) and $v'(x) = x$ ($v = x^2/2$):
        $$\int_\varepsilon^1 x\log x\,dx = \left[\frac{x^2}{2}\log x\right]_\varepsilon^1 - \int_\varepsilon^1 \frac{x^2}{2}\cdot\frac{1}{x}\,dx = \left(0 - \frac{\varepsilon^2}{2}\log\varepsilon\right) - \left[\frac{x^2}{4}\right]_\varepsilon^1 = -\frac{1}{4} + \frac{\varepsilon^2}{4} - \frac{\varepsilon^2\log\varepsilon}{2}.$$
        As $\varepsilon \to 0^+$, $\frac{\varepsilon^2}{4} \to 0$. Rewrite $\varepsilon^2\log\varepsilon = \frac{\log\varepsilon}{\varepsilon^{-2}}$ ($-\infty/\infty$ form, $(\varepsilon^{-2})' = -2\varepsilon^{-3} \neq 0$ for $\varepsilon > 0$); by L'Hôpital's Rule,
        $$\lim_{\varepsilon\to 0^+} \varepsilon^2\log\varepsilon = \lim_{\varepsilon\to 0^+} \frac{\log\varepsilon}{\varepsilon^{-2}} \stackrel{\infty/\infty}{=} \lim_{\varepsilon\to 0^+} \frac{1/\varepsilon}{-2\varepsilon^{-3}} = \lim_{\varepsilon\to 0^+} \left(-\frac{\varepsilon^2}{2}\right) = 0.$$
        Hence $\int_0^1 x\log x\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x\log x\,dx = -\frac{1}{4}$, so the improper integral <strong>converges to $-\frac{1}{4}$</strong>.</li>
        <li><strong>Evaluating $\int_0^\infty 2x e^{-x^2}\,dx$:</strong> Fix $R > 0$. On $[0, R]$, apply Theorem 10.2 with $u = x^2$ ($du = 2x\,dx$, mapping $x = 0 \mapsto u = 0$ and $x = R \mapsto u = R^2$):
        $$\int_0^R 2x e^{-x^2}\,dx = \int_0^{R^2} e^{-u}\,du = \bigl[-e^{-u}\bigr]_0^{R^2} = 1 - e^{-R^2}.$$
        As $R \to \infty$, $R^2 \to +\infty \implies e^{-R^2} \to 0$, so $\int_0^\infty 2x e^{-x^2}\,dx := \lim_{R\to\infty}\int_0^R 2x e^{-x^2}\,dx = \lim_{R\to\infty}(1 - e^{-R^2}) = 1$.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 1 第 4 页备用指引）：</strong> 仅在扎实掌握基本换元与分部积分后再演练第 1 问（Seminar 1 官方备用题）。定理 10.8 与定理 10.2 只能先在连续性成立的有限闭区间 $[0, R]$ 或 $[\varepsilon, 1]$ 上调用，算出含参数表达式后再取极限，并用洛必达法则严格证明每个边界项。</p>
      <ol>
        <li><strong>计算 $\int_0^\infty x e^{-x}\,dx$：</strong> 固定 $R > 0$，在闭区间 $[0, R]$ 上取 $u(x) = x\ (u' = 1),\ v'(x) = e^{-x}\ (v = -e^{-x})$ 用分部积分：
        $$\int_0^R x e^{-x}\,dx = \bigl[-x e^{-x}\bigr]_0^R + \int_0^R e^{-x}\,dx = -R e^{-R} + (1 - e^{-R}) = 1 - R e^{-R} - e^{-R}.$$
        当 $R \to \infty$ 时，$e^{-R} \to 0$；对 $\infty/\infty$ 型极限 $\frac{R}{e^R}$ 应用洛必达法则（定理 5.6）得 $\lim_{R\to\infty}\frac{R}{e^R} = \lim_{R\to\infty}\frac{1}{e^R} = 0$。因此 $\int_0^\infty x e^{-x}\,dx := \lim_{R\to\infty}\int_0^R x e^{-x}\,dx = 1 - 0 - 0 = 1$，原反常积分收敛于 $1$。</li>
        <li><strong>判定并计算 $\int_0^1 x\log x\,dx$：</strong> 被积函数在 $(0, 1]$ 上连续，在左端点 $x = 0$ 有奇点。固定 $\varepsilon \in (0, 1)$，在 $[\varepsilon, 1]$ 上取 $u(x) = \log x\ (u' = 1/x),\ v'(x) = x\ (v = x^2/2)$ 分部积分：
        $$\int_\varepsilon^1 x\log x\,dx = \left[\frac{x^2}{2}\log x\right]_\varepsilon^1 - \int_\varepsilon^1 \frac{x}{2}\,dx = -\frac{\varepsilon^2\log\varepsilon}{2} - \left(\frac{1}{4} - \frac{\varepsilon^2}{4}\right) = -\frac{1}{4} + \frac{\varepsilon^2}{4} - \frac{\varepsilon^2\log\varepsilon}{2}.$$
        当 $\varepsilon \to 0^+$ 时 $\frac{\varepsilon^2}{4} \to 0$；将 $0\cdot(-\infty)$ 型边界项改写为 $\frac{\log\varepsilon}{\varepsilon^{-2}}$（属 $-\infty/\infty$ 型），由洛必达法则得
        $$\lim_{\varepsilon\to 0^+} \varepsilon^2\log\varepsilon = \lim_{\varepsilon\to 0^+} \frac{\log\varepsilon}{\varepsilon^{-2}} \stackrel{\infty/\infty}{=} \lim_{\varepsilon\to 0^+} \frac{1/\varepsilon}{-2\varepsilon^{-3}} = \lim_{\varepsilon\to 0^+} \left(-\frac{\varepsilon^2}{2}\right) = 0.$$
        因此 $\int_0^1 x\log x\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x\log x\,dx = -\frac{1}{4}$，<strong>收敛且积分值为 $-\frac{1}{4}$</strong>。</li>
        <li><strong>计算 $\int_0^\infty 2x e^{-x^2}\,dx$：</strong> 固定 $R > 0$，在 $[0, R]$ 上应用定理 10.2 令 $u = x^2\ (du = 2x\,dx)$，上下限同步变为 $u(0) = 0,\ u(R) = R^2$：
        $$\int_0^R 2x e^{-x^2}\,dx = \int_0^{R^2} e^{-u}\,du = \bigl[-e^{-u}\bigr]_0^{R^2} = 1 - e^{-R^2}.$$
        令 $R \to \infty$，由 $R^2 \to +\infty$ 知 $e^{-R^2} \to 0$，故 $\int_0^\infty 2x e^{-x^2}\,dx := \lim_{R\to\infty}\int_0^R 2x e^{-x^2}\,dx = \lim_{R\to\infty}(1 - e^{-R^2}) = 1$。</li>
      </ol>`,
      keyPointEn: String.raw`Seminar 1 Slide 4/4 discipline: always begin on a finite interval ($[0, R]$ or $[\varepsilon, 1]$) and take the limit afterwards—never plug $\infty$ or $0$ straight into $[uv]$. Notice also that $\int_0^1 x\log x\,dx = -\frac{1}{4} < 0$ makes complete geometric sense: on $(0, 1)$, $x > 0$ and $\log x < 0$, so $x\log x < 0$ everywhere!`,
      keyPointZh: String.raw`Seminar 1 第 4 页铁律：始终先在有限闭区间（$[0, R]$ 或 $[\varepsilon, 1]$）上做分部/换元，最后再取极限，绝不把 $\infty$ 或 $0$ 直接代入 $[uv]$。此外，算完 $\int_0^1 x\log x\,dx = -\frac{1}{4} < 0$ 后可用符号直觉快速检验：在 $(0, 1)$ 上 $x > 0$ 而 $\log x < 0$，被积函数恒负，积分值必为负数！`
    },
    {
      id: "mfc-lec-10-24",
      sourceEn: "Lecture Notes Exercise 10.24 (Partial fractions and rational primitives, p. 119 / PDF p. 125 — Parts 1–5 · Week 4 Seminar 2 Slide 1/4: Parts 1–4 core, Part 5 template practice)",
      sourceZh: "讲义习题 10.24（有理函数自然定义域、长除、部分分式模板与通分/求导双验算，p. 119 / PDF p. 125 —— 第 1–5 问全解 · Week 4 Seminar 2 第 1 页：第 1–4 问核心、第 5 问模板选练）",
      questionEn: String.raw`<p>In each part, state the domain, perform division if necessary, verify the decomposition by recombination, and check the primitive by differentiation.</p>
      <ol>
        <li>Find $\int 1/((x + 1)(x + 2))\,dx$ by determining both coefficients.</li>
        <li>Find $\int (x + 1)/(x - 1)^2\,dx$, using a template with both powers of $x - 1$.</li>
        <li>Find $\int (x^2 + 1)/(x + 4)\,dx$ by polynomial division.</li>
        <li>Find $\int (2x + 3)/(x^2 + 2x + 2)\,dx$, separating a derivative factor from an arctangent term.</li>
        <li>Write the full template for $(x^2 + 1)/((x - 1)^2(x^2 + 4)^2)$ without calculating coefficients or primitives. Explain why every power and a linear numerator for each quadratic term are required in the template.</li>
      </ol>`,
      questionZh: String.raw`<p>以下各问均须指明定义域，必要时先做多项式除法，通过通分合并验证分解式，并通过求导验证原函数。</p>
      <ol>
        <li>确定两个待定系数以求 $\int 1/((x + 1)(x + 2))\,dx$。</li>
        <li>使用包含 $x - 1$ 全部幂次的模板求 $\int (x + 1)/(x - 1)^2\,dx$。</li>
        <li>利用多项式长除法求 $\int (x^2 + 1)/(x + 4)\,dx$。</li>
        <li>分离分母导数项与反正切项以求 $\int (2x + 3)/(x^2 + 2x + 2)\,dx$。</li>
        <li>仅写出 $(x^2 + 1)/((x - 1)^2(x^2 + 4)^2)$ 的完整部分分式模板（无需计算系数或原函数），并解释为何每个重因式的各阶幂以及二次因式分子的一次式均不可或缺。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 2 Slide 1/4 Guidance):</strong> Progress from one distinct-linear case (Part 1) to a repeated linear factor, polynomial division, or an irreducible quadratic (Parts 2–4; Part 5 provides full template practice if needed). Execute Figure 10.1 end-to-end—always stating the original domain first, verifying every algebraic decomposition by recombination over the common denominator, and checking each primitive by differentiation.</p>
      <ol>
        <li><strong>$\int \frac{1}{(x+1)(x+2)}\,dx$:</strong> <em>Domain:</em> $\mathbb{R} \setminus \{-2, -1\}$ (proper: $\deg 0 < \deg 2$).<br/>
        <em>Decomposition:</em> Set $\frac{1}{(x+1)(x+2)} = \frac{A}{x+1} + \frac{B}{x+2} \implies 1 = A(x+2) + B(x+1)$. Setting $x = -1$ gives $A = 1$; setting $x = -2$ gives $-B = 1 \implies B = -1$.<br/>
        <em>Recombination check:</em> $\frac{1}{x+1} - \frac{1}{x+2} = \frac{(x+2) - (x+1)}{(x+1)(x+2)} = \frac{1}{(x+1)(x+2)}$.<br/>
        <em>Primitive (on any single interval in $\mathbb{R}\setminus\{-2,-1\}$):</em> $F(x) = \log|x + 1| - \log|x + 2| + C$.<br/>
        <em>Differentiation check:</em> $F'(x) = \frac{1}{x+1} - \frac{1}{x+2} = \frac{1}{(x+1)(x+2)}$.</li>
        <li><strong>$\int \frac{x+1}{(x-1)^2}\,dx$:</strong> <em>Domain:</em> $\mathbb{R} \setminus \{1\}$ (proper: $\deg 1 < \deg 2$).<br/>
        <em>Decomposition:</em> Set $\frac{x+1}{(x-1)^2} = \frac{A_1}{x-1} + \frac{A_2}{(x-1)^2} \implies x + 1 = A_1(x - 1) + A_2$. Setting $x = 1$ gives $A_2 = 2$; comparing coefficients of $x$ gives $A_1 = 1$.<br/>
        <em>Recombination check:</em> $\frac{1}{x-1} + \frac{2}{(x-1)^2} = \frac{(x-1) + 2}{(x-1)^2} = \frac{x+1}{(x-1)^2}$.<br/>
        <em>Primitive (on $(-\infty, 1)$ or $(1, \infty)$):</em> $F(x) = \log|x - 1| - \frac{2}{x - 1} + C$.<br/>
        <em>Differentiation check:</em> $F'(x) = \frac{1}{x-1} - 2\bigl(-(x-1)^{-2}\bigr) = \frac{1}{x-1} + \frac{2}{(x-1)^2} = \frac{x+1}{(x-1)^2}$.</li>
        <li><strong>$\int \frac{x^2+1}{x+4}\,dx$:</strong> <em>Domain:</em> $\mathbb{R} \setminus \{-4\}$ (improper fraction: $\deg 2 \ge \deg 1$, so divide first!).<br/>
        <em>Division:</em> $x^2 + 1 = (x^2 - 16) + 17 = (x + 4)(x - 4) + 17$, giving $\frac{x^2 + 1}{x + 4} = x - 4 + \frac{17}{x + 4}$.<br/>
        <em>Recombination check:</em> $(x - 4) + \frac{17}{x + 4} = \frac{(x - 4)(x + 4) + 17}{x + 4} = \frac{x^2 - 16 + 17}{x + 4} = \frac{x^2 + 1}{x + 4}$.<br/>
        <em>Primitive (on $(-\infty, -4)$ or $(-4, \infty)$):</em> $F(x) = \frac{x^2}{2} - 4x + 17\log|x + 4| + C$.<br/>
        <em>Differentiation check:</em> $F'(x) = x - 4 + \frac{17}{x + 4} = \frac{x^2 + 1}{x + 4}$.</li>
        <li><strong>$\int \frac{2x+3}{x^2+2x+2}\,dx$:</strong> <em>Domain:</em> Since $x^2 + 2x + 2 = (x + 1)^2 + 1 \ge 1 > 0$, the domain is all of $\mathbb{R}$ (proper: $\deg 1 < \deg 2$).<br/>
        <em>Decomposition:</em> Using $(x^2 + 2x + 2)' = 2x + 2$, split $\frac{2x + 3}{x^2 + 2x + 2} = \frac{2x + 2}{x^2 + 2x + 2} + \frac{1}{(x + 1)^2 + 1}$.<br/>
        <em>Recombination check:</em> $\frac{(2x + 2) + 1}{x^2 + 2x + 2} = \frac{2x + 3}{x^2 + 2x + 2}$.<br/>
        <em>Primitive on $\mathbb{R}$:</em> $F(x) = \log(x^2 + 2x + 2) + \arctan(x + 1) + C$.<br/>
        <em>Differentiation check:</em> $F'(x) = \frac{2x + 2}{x^2 + 2x + 2} + \frac{1}{1 + (x + 1)^2}\cdot 1 = \frac{2x + 3}{x^2 + 2x + 2}$.</li>
        <li><strong>Full template for $\frac{x^2+1}{(x-1)^2(x^2+4)^2}$:</strong> <em>Domain:</em> $\mathbb{R} \setminus \{1\}$ (since $x^2 + 4 \ge 4 > 0$ has discriminant $0 - 16 < 0$, irreducible over $\mathbb{R}$; proper since $\deg 2 < \deg 6$).<br/>
        <em>Template:</em>
        $$\frac{x^2 + 1}{(x - 1)^2(x^2 + 4)^2} = \frac{A_1}{x - 1} + \frac{A_2}{(x - 1)^2} + \frac{B_1 x + C_1}{x^2 + 4} + \frac{B_2 x + C_2}{(x^2 + 4)^2}.$$
        <em>Why every power and linear numerators are required:</em> Clearing the degree-$6$ denominator produces an arbitrary numerator space of polynomials of degree $\le 5$, which has dimension $6$ (coefficients of $1, x, x^2, x^3, x^4, x^5$). Including every intermediate power ($k = 1, 2$) is necessary because lower-power fractions such as $\frac{1}{x - 1} = \frac{x - 1}{(x - 1)^2}$ cannot be written as $\frac{A_2}{(x - 1)^2}$ with constant $A_2$; and each quadratic factor $x^2 + 4$ of degree $2$ requires a general remainder of degree $< 2$, i.e. a linear numerator $B_k x + C_k$, supplying all $2 + 2 + 2 = 6$ degrees of freedom.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 2 第 1 页指引）：</strong> 先从互异一次因式（第 1 问）起步，再进阶至重线性因式、多项式长除或不可约二次因式（第 2–4 问；按需用第 5 问加练完整模板）。严格按图 10.1 七步闭环作答：先明示原始自然定义域，每步分解必做通分合并验算，原函数必做求导验算。</p>
      <ol>
        <li><strong>求 $\int \frac{1}{(x+1)(x+2)}\,dx$：</strong> <em>定义域：</em> $\mathbb{R} \setminus \{-2, -1\}$（真分式 $\deg 0 < \deg 2$，无需整除）。<br/>
        <em>求系数：</em> 设 $\frac{1}{(x+1)(x+2)} = \frac{A}{x+1} + \frac{B}{x+2} \implies 1 = A(x+2) + B(x+1)$。令 $x = -1$ 得 $A = 1$；令 $x = -2$ 得 $-B = 1 \implies B = -1$。<br/>
        <em>通分验算：</em> $\frac{1}{x+1} - \frac{1}{x+2} = \frac{(x+2)-(x+1)}{(x+1)(x+2)} = \frac{1}{(x+1)(x+2)}$。<br/>
        <em>原函数（在避开 $-2, -1$ 的任一开区间上）：</em> $F(x) = \log|x + 1| - \log|x + 2| + C$。<br/>
        <em>求导验算：</em> $F'(x) = \frac{1}{x+1} - \frac{1}{x+2} = \frac{1}{(x+1)(x+2)}$。</li>
        <li><strong>求 $\int \frac{x+1}{(x-1)^2}\,dx$：</strong> <em>定义域：</em> $\mathbb{R} \setminus \{1\}$（真分式 $\deg 1 < \deg 2$）。<br/>
        <em>求系数：</em> 设 $\frac{x+1}{(x-1)^2} = \frac{A_1}{x-1} + \frac{A_2}{(x-1)^2} \implies x + 1 = A_1(x - 1) + A_2$。令 $x = 1$ 得 $A_2 = 2$；比较一次项系数得 $A_1 = 1$。<br/>
        <em>通分验算：</em> $\frac{1}{x-1} + \frac{2}{(x-1)^2} = \frac{(x-1)+2}{(x-1)^2} = \frac{x+1}{(x-1)^2}$。<br/>
        <em>原函数（在 $(-\infty, 1)$ 或 $(1, \infty)$ 上）：</em> $F(x) = \log|x - 1| - \frac{2}{x - 1} + C$。<br/>
        <em>求导验算：</em> $F'(x) = \frac{1}{x-1} - 2\bigl(-(x-1)^{-2}\bigr) = \frac{x+1}{(x-1)^2}$。</li>
        <li><strong>求 $\int \frac{x^2+1}{x+4}\,dx$：</strong> <em>定义域：</em> $\mathbb{R} \setminus \{-4\}$（假分式 $\deg 2 \ge \deg 1$，必须先做多项式除法！）。<br/>
        <em>多项式除法：</em> 由 $x^2 + 1 = (x^2 - 16) + 17 = (x + 4)(x - 4) + 17$，得 $\frac{x^2 + 1}{x + 4} = x - 4 + \frac{17}{x + 4}$。<br/>
        <em>通分验算：</em> $(x - 4) + \frac{17}{x + 4} = \frac{(x - 4)(x + 4) + 17}{x + 4} = \frac{x^2 + 1}{x + 4}$。<br/>
        <em>原函数（在 $(-\infty, -4)$ 或 $(-4, \infty)$ 上）：</em> $F(x) = \frac{x^2}{2} - 4x + 17\log|x + 4| + C$。<br/>
        <em>求导验算：</em> $F'(x) = x - 4 + \frac{17}{x + 4} = \frac{x^2 + 1}{x + 4}$。</li>
        <li><strong>求 $\int \frac{2x+3}{x^2+2x+2}\,dx$：</strong> <em>定义域：</em> 因 $x^2 + 2x + 2 = (x + 1)^2 + 1 \ge 1 > 0$，定义域为全实轴 $\mathbb{R}$（真分式 $\deg 1 < \deg 2$）。<br/>
        <em>配方拆项：</em> 利用分母导数 $2x + 2$，拆为 $\frac{2x + 3}{x^2 + 2x + 2} = \frac{2x + 2}{x^2 + 2x + 2} + \frac{1}{(x + 1)^2 + 1}$。<br/>
        <em>通分验算：</em> $\frac{(2x + 2) + 1}{x^2 + 2x + 2} = \frac{2x + 3}{x^2 + 2x + 2}$。<br/>
        <em>原函数（在 $\mathbb{R}$ 上）：</em> $F(x) = \log(x^2 + 2x + 2) + \arctan(x + 1) + C$。<br/>
        <em>求导验算：</em> $F'(x) = \frac{2x + 2}{x^2 + 2x + 2} + \frac{1}{1 + (x + 1)^2} = \frac{2x + 3}{x^2 + 2x + 2}$。</li>
        <li><strong>写出 $\frac{x^2+1}{(x-1)^2(x^2+4)^2}$ 的完整模板：</strong> <em>定义域：</em> $\mathbb{R} \setminus \{1\}$（因 $x^2 + 4 \ge 4 > 0$ 判别式 $-16 < 0$ 在 $\mathbb{R}$ 上不可约，且 $\deg 2 < \deg 6$ 为真分式）。<br/>
        <em>完整模板：</em>
        $$\frac{x^2 + 1}{(x - 1)^2(x^2 + 4)^2} = \frac{A_1}{x - 1} + \frac{A_2}{(x - 1)^2} + \frac{B_1 x + C_1}{x^2 + 4} + \frac{B_2 x + C_2}{(x^2 + 4)^2}.$$
        <em>原因解析：</em> 分母为 $6$ 次多项式，一般真分式分子是次数 $\le 5$ 的多项式（含 $6$ 个独立系数）。若漏掉一阶幂项（如 $\frac{A_1}{x-1}$ 或 $\frac{B_1 x + C_1}{x^2+4}$），通分后像 $\frac{1}{x-1} = \frac{x-1}{(x-1)^2}$ 这样含非常数分子的分式就无法由纯常数 $\frac{A_2}{(x-1)^2}$ 表出；同时二次因式 $x^2 + 4$ 带余除法的余式最高为 $1$ 次（而非 $0$ 次常数），故每项分子必须设为一次式 $B_k x + C_k$，总计提供 $2 + 2 + 2 = 6$ 个自由度才能唯一匹配任意次数 $< 6$ 的分子。</li>
      </ol>`,
      keyPointEn: String.raw`Seminar 2 Slide 1/4 discipline: state the original domain $\{Q \neq 0\}$ first and verify every decomposition by recombination before integrating. Shortcut in Part 3: writing $x^2 + 1 = (x^2 - 16) + 17 = (x + 4)(x - 4) + 17$ performs polynomial division by $x + 4$ in one line via difference of squares!`,
      keyPointZh: String.raw`Seminar 2 第 1 页规范：每题先声明原自然定义域 $\{Q \neq 0\}$，并在积分前通过通分合并核验分解式。第 3 问整式除法的简便技巧：利用平方差 $x^2 + 1 = (x^2 - 16) + 17 = (x + 4)(x - 4) + 17$，一行即可完成除以 $x + 4$ 的商式与余数拆分！`
    },
    {
      id: "mfc-lec-10-25",
      sourceEn: "Lecture Notes Exercise 10.25 (Domains, poles and removable points, p. 119 / PDF p. 125 — Parts 1–4)",
      sourceZh: "讲义习题 10.25（自然定义域、不可去极点发散与可去间断点连续延拓对比，p. 119 / PDF p. 125 —— 第 1–4 问全解）",
      questionEn: String.raw`<ol>
        <li>Explain why $\log|x - 1|$ being a primitive on either side of $1$ does not give a convergent integral of $1/(x - 1)$ over $[0, 2]$. Calculate the two limits.</li>
        <li>Let $f(x) = (x^2 - 1)/(x - 1)$ on its original domain $\mathbb{R} \setminus \{1\}$. Simplify the rule and find primitives on $(-\infty, 1)$ and $(1, \infty)$. Using the discussion of natural domains in Chapter 1, explain why simplification does not define $f(1)$.</li>
        <li>Define a separate extension $\widetilde{f} : \mathbb{R} \to \mathbb{R}$ by $\widetilde{f}(x) = f(x)$ for $x \neq 1$ and $\widetilde{f}(1) = 2$. Prove continuity of the extension and evaluate its proper integral over $[0, 2]$. Compare this with the two one-sided improper integrals of the original $f$.</li>
        <li>Give one rational example with a convergent integral on a closed interval and one with a divergent improper integral. Explain what Theorem 10.22 says about each.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>解释为何 $\log|x - 1|$ 在 $1$ 两侧各自作为原函数，并不能保证 $1/(x - 1)$ 在 $[0, 2]$ 上的积分收敛，并计算两个单侧极限。</li>
        <li>设 $f(x) = (x^2 - 1)/(x - 1)$ 定义在其自然定义域 $\mathbb{R} \setminus \{1\}$ 上。化简该对应法则，求出其在 $(-\infty, 1)$ 与 $(1, \infty)$ 上的原函数；并结合第 1 章关于自然定义域的讨论，说明为何代数约分并未定义 $f(1)$。</li>
        <li>另行定义延拓函数 $\widetilde{f} : \mathbb{R} \to \mathbb{R}$：当 $x \neq 1$ 时 $\widetilde{f}(x) = f(x)$，且 $\widetilde{f}(1) = 2$。证明 $\widetilde{f}$ 的连续性，计算其在 $[0, 2]$ 上的正常定积分，并与原函数 $f$ 的两个单侧反常积分进行对比。</li>
        <li>各举一个有理函数例子：一个在闭区间上积分收敛，另一个作为反常积分发散；分别说明定理 10.22 对它们给出了什么结论。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Contrast an unbounded pole ($1/(x-1)$ at $1$, where improper pieces diverge) with a bounded removable discontinuity ($(x^2-1)/(x-1)$ at $1$, where improper pieces converge to the integral of the continuous extension).</p>
      <ol>
        <li><strong>Pole at $x = 1$ for $1/(x - 1)$ on $[0, 2]$:</strong> Newton–Leibniz (Equation 10.1) requires continuity across all of $[0, 2]$, which fails at $x = 1$ where $1/(x - 1)$ is undefined and unbounded. By Definition 9.17, $\int_0^2 \frac{1}{x-1}\,dx$ converges if and only if <em>both</em> one-sided improper integrals on $[0, 1)$ and $(1, 2]$ converge independently. For $\varepsilon \in (0, 1)$:
        $$\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon} \frac{1}{x - 1}\,dx = \lim_{\varepsilon\to 0^+}\bigl[\log|x - 1|\bigr]_0^{1-\varepsilon} = \lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty,$$
        $$\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2 \frac{1}{x - 1}\,dx = \lim_{\varepsilon\to 0^+}\bigl[\log|x - 1|\bigr]_{1+\varepsilon}^2 = \lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty.$$
        Since both limits fail to exist finitely, $\int_0^2 \frac{1}{x-1}\,dx$ diverges.</li>
        <li><strong>Rule, componentwise primitives &amp; natural domain of $f(x) = \frac{x^2-1}{x-1}$:</strong> For $x \neq 1$, $\frac{x^2 - 1}{x - 1} = \frac{(x-1)(x+1)}{x-1} = x + 1$. Its primitives are $F_-(x) = \frac{x^2}{2} + x + C_-$ on $(-\infty, 1)$ and $F_+(x) = \frac{x^2}{2} + x + C_+$ on $(1, \infty)$ ($C_-, C_+ \in \mathbb{R}$ independent). As established in Chapter 1, the natural domain of a formula is the set of real inputs where the <em>given expression</em> can be evaluated ($x - 1 \neq 0$), and a function includes its domain as part of its identity; cancelling $(x - 1)/(x - 1) = 1$ holds only when $x \neq 1$ and never assigns a value at $x = 1$.</li>
        <li><strong>Continuous extension $\widetilde{f}$ vs. improper pieces of $f$:</strong> For $x \neq 1$, $\widetilde{f}(x) = x + 1$, and at $x = 1$, $\widetilde{f}(1) = 2 = 1 + 1$; hence $\widetilde{f}(x) = x + 1$ for <em>every</em> $x \in \mathbb{R}$. As a polynomial (with $\lim_{x\to 1}\widetilde{f}(x) = \lim_{x\to 1}(x + 1) = 2 = \widetilde{f}(1)$), $\widetilde{f}$ is continuous on $\mathbb{R}$, and its proper integral on $[0, 2]$ is
        $$\int_0^2 \widetilde{f}(x)\,dx = \int_0^2 (x + 1)\,dx = \left[\frac{x^2}{2} + x\right]_0^2 = 2 + 2 = 4.$$
        For the original $f$ on $[0, 1)$ and $(1, 2]$ ($0 < \varepsilon < 1$):
        $$\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon} f(x)\,dx = \lim_{\varepsilon\to 0^+}\left[\frac{x^2}{2} + x\right]_0^{1-\varepsilon} = \frac{1}{2} + 1 = \frac{3}{2}, \qquad \lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2 f(x)\,dx = \lim_{\varepsilon\to 0^+}\left[\frac{x^2}{2} + x\right]_{1+\varepsilon}^2 = 4 - \frac{3}{2} = \frac{5}{2}.$$
        Both one-sided improper integrals converge finitely, and their sum $\frac{3}{2} + \frac{5}{2} = 4$ equals $\int_0^2 \widetilde{f}(x)\,dx$ (matching Proposition 8.14 on single-point modification!).</li>
        <li><strong>Two rational examples &amp; scope of Theorem 10.22:</strong>
          <ul>
            <li><em>Convergent proper example:</em> $g(x) = \frac{1}{1 + x^2}$ on $[0, 1]$. Here $Q(x) = 1 + x^2 \neq 0$ on $\mathbb{R}$, so Theorem 10.22 guarantees an elementary primitive ($\arctan x + C$) on an open interval containing $[0, 1]$, and FTC Part II yields $\int_0^1 \frac{1}{1+x^2}\,dx = [\arctan x]_0^1 = \frac{\pi}{4}$.</li>
            <li><em>Divergent improper example:</em> $h(x) = \frac{1}{x - 1}$ on $[0, 2]$ (or $\frac{1}{x}$ on $(0, 1]$). Theorem 10.22 still guarantees elementary primitives $\log|x - 1| + C$ on each zero-free open interval $(-\infty, 1)$ and $(1, \infty)$ separately, <strong>but</strong> says nothing about convergence across the denominator zero $x = 1$, where $\int_0^2 \frac{1}{x-1}\,dx$ diverges.</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 深入区分“无界不可去极点”（如 $1/(x-1)$ 在 $1$ 处发散）与“有界可去间断点”（如 $(x^2-1)/(x-1)$ 在 $1$ 处无定义，但两段单侧反常积分收敛且和等于连续延拓 $\widetilde{f}$ 的正常积分）。</p>
      <ol>
        <li><strong>$\frac{1}{x-1}$ 在 $[0, 2]$ 上发散的原因与单侧极限：</strong> 牛顿–莱布尼茨公式（式 10.1）要求函数在闭区间 $[0, 2]$ 处处连续，而 $\frac{1}{x-1}$ 在内部点 $x = 1$ 无定义且无界。按定义 9.17，必须拆为 $[0, 1)$ 与 $(1, 2]$ 两段各自独立求极限（$0 < \varepsilon < 1$）：
        $$\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon} \frac{1}{x - 1}\,dx = \lim_{\varepsilon\to 0^+}\bigl[\log|x - 1|\bigr]_0^{1-\varepsilon} = \lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty,$$
        $$\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2 \frac{1}{x - 1}\,dx = \lim_{\varepsilon\to 0^+}\bigl[\log|x - 1|\bigr]_{1+\varepsilon}^2 = \lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty.$$
        两个单侧极限均不收敛于有限实数，故原积分发散。</li>
        <li><strong>$f(x) = \frac{x^2-1}{x-1}$ 的化简、分段原函数与自然定义域：</strong> 当 $x \neq 1$ 时，$f(x) = \frac{(x-1)(x+1)}{x-1} = x + 1$。它在 $(-\infty, 1)$ 上的原函数为 $F_-(x) = \frac{x^2}{2} + x + C_-$，在 $(1, \infty)$ 上的原函数为 $F_+(x) = \frac{x^2}{2} + x + C_+$（$C_-, C_+ \in \mathbb{R}$ 彼此独立）。按第 1 章自然定义域约定，函数的定义域由<strong>原始书写分式</strong>有意义的条件 $x - 1 \neq 0$ 决定，定义域是函数自身不可分割的一部分；约分操作 $\frac{x-1}{x-1} = 1$ 仅在 $x \neq 1$ 时合法，绝不会自动给 $f(1)$ 赋值。</li>
        <li><strong>连续延拓 $\widetilde{f}$ 与单侧反常积分对比：</strong> 因 $x \neq 1$ 时 $\widetilde{f}(x) = x + 1$，而在 $x = 1$ 处 $\widetilde{f}(1) = 2 = 1 + 1$，故对一切 $x \in \mathbb{R}$ 恒有 $\widetilde{f}(x) = x + 1$。作为一次多项式（且 $\lim_{x\to 1}\widetilde{f}(x) = 2 = \widetilde{f}(1)$），$\widetilde{f}$ 在 $\mathbb{R}$ 上处处连续，其在 $[0, 2]$ 上的正常黎曼积分为：
        $$\int_0^2 \widetilde{f}(x)\,dx = \int_0^2 (x + 1)\,dx = \left[\frac{x^2}{2} + x\right]_0^2 = 4.$$
        而原函数 $f$ 在 $1$ 两侧的单侧反常积分为：
        $$\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon} f(x)\,dx = \lim_{\varepsilon\to 0^+}\left[\frac{x^2}{2} + x\right]_0^{1-\varepsilon} = \frac{3}{2}, \qquad \lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2 f(x)\,dx = \lim_{\varepsilon\to 0^+}\left[\frac{x^2}{2} + x\right]_{1+\varepsilon}^2 = 4 - \frac{3}{2} = \frac{5}{2}.$$
        两段均有限收敛，且相加 $\frac{3}{2} + \frac{5}{2} = 4$ 恰好等于延拓函数 $\widetilde{f}$ 的正常积分（完美呼应第 8 章命题 8.14 单点取值不影响积分值！）。</li>
        <li><strong>收敛与发散有理实例及定理 10.22 的边界：</strong>
          <ul>
            <li><em>闭区间收敛实例：</em> $g(x) = \frac{1}{1 + x^2}$ 在 $[0, 1]$ 上分母恒非零，定理 10.22 保证其在包含 $[0, 1]$ 的开区间 $\mathbb{R}$ 上有初等原函数 $\arctan x + C$，结合 FTC II 得 $\int_0^1 \frac{1}{1+x^2}\,dx = \frac{\pi}{4}$。</li>
            <li><em>反常发散实例：</em> $h(x) = \frac{1}{x - 1}$ 在 $[0, 2]$ 上（或 $\frac{1}{x}$ 在 $(0, 1]$ 上）。定理 10.22 依然保证它在避开分母零点的开区间 $(-\infty, 1)$ 与 $(1, \infty)$ 内各自有初等原函数 $\log|x - 1| + C$，但<strong>定理 10.22 对跨越分母零点时的积分收敛性不做任何保证</strong>，此处 $\int_0^2 \frac{1}{x-1}\,dx$ 发散。</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Whether a denominator zero $Q(c) = 0$ destroys integrability depends on boundedness near $c$: a removable zero like $\frac{x^2-1}{x-1}$ stays bounded and converges, whereas a true pole like $\frac{1}{x-1}$ blows up and diverges!`,
      keyPointZh: String.raw`分母零点 $Q(c) = 0$ 是否导致积分发散取决于 $c$ 附近的有界性：可约去公因式的有界可去间断（如 $\frac{x^2-1}{x-1}$）单侧极限有限收敛，而约不掉的真极点（如 $\frac{1}{x-1}$）无界发散！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Recognising Composite Derivative Factors & Synchronous Bound Transformation",
      titleZh: "题型一：识别复合内层导数因子与定积分换元同步变限",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2025–26 Q3(b), 2024–25 Q3(c) &amp; 2023–24 Q2(c)</strong> (aligned with <strong>Week 4 Seminar 1 Slides 1–2/4</strong>, Ex. 10.6 &amp; Ex. 10.7): before calculating, identify the inner function $u = g(x)$, its derivative factor $g'(x)\,dx$, and any missing constant—such as $u = x^3 + 1$ in $\int_{-1}^1 3x^2\sqrt{x^3+1}\,dx$, $u = \log x$ in $\int \frac{\log x}{x}\,dx$, or $u = x^2$ in $\int \frac{x}{1+x^4}\,dx = \frac{1}{2}\arctan(x^2) + C$. Return indefinite answers back to $x$ and differentiate to check; in definite integrals, guard against the Ex. 10.7(2) mixed-variable error by converting <em>both</em> bounds $[a, b] \mapsto [g(a), g(b)]$ consistently the moment $du$ is written and evaluating directly in $u$.`,
      descZh: String.raw`<strong>2025–26 Q3(b)、2024–25 Q3(c) 与 2023–24 Q2(c)</strong> 必考题型（对齐 <strong>Week 4 Seminar 1 第 1–2 页</strong>，习题 10.6 与 10.7）：动笔计算前先依次辨认内层函数 $u = g(x)$、导数因子 $g'(x)\,dx$ 与缺失常数倍——如 $\int_{-1}^1 3x^2\sqrt{x^3+1}\,dx$ 取 $u = x^3 + 1$、$\int \frac{\log x}{x}\,dx$ 取 $u = \log x$、$\int \frac{x}{1+x^4}\,dx$ 取 $u = x^2$ 化归为 $\frac{1}{2}\arctan(x^2) + C$。不定积分务必回代为 $x$ 并求导验算；定积分严防习题 10.7(2) 的“换元忘换限”混变量错误，写下 $du$ 的瞬间同步改写上下限两端 $[g(a), g(b)]$，直接关于 $u$ 代值无需回代 $x$。`
    },
    {
      titleEn: "Pattern 2: Integration by Parts — Implicit Factor 1, Repeated Parts, Cyclic Return & Substitution-First Hybrids",
      titleZh: "题型二：分部积分全谱系 —— 隐含因子 1、二次降幂、循环回代与先换元后分部",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2023–24 Q2(d), 2022–23 Q3(b), 2021–22 Q3(b)(ii), 2019–20 Q12(a)(i) &amp; 2018–19 Q6 / Q12(a)(i)</strong> (aligned with <strong>Week 4 Seminar 1 Slides 3–4/4</strong>, Ex. 10.14–10.16): always record $u, u', v', v$ explicitly, verify why $\int u'v\,dx$ is simpler (comparing factor choices as in Ex. 10.15(1)), and show both endpoint substitutions in definite problems. Use $v' = 1$ on lonely $\log x$ or $\arcsin x$; apply parts twice on $t(\log t)^2$ or $x^2\cos x$ (differentiating the final answer to check); apply parts twice in the same direction to solve cyclically for $\int e^{ax}\cos bx\,dx$; on hybrids like $\int 2x^3 e^{-x^2}\,dx$, substitute $u = x^2$ ($du = 2x\,dx$) <em>first</em> before applying parts; and inside improper integrals (Ex. 10.16(1) Reserve), always start on a finite interval before taking the limit.`,
      descZh: String.raw`<strong>2023–24 Q2(d)、2022–23 Q3(b)、2021–22 Q3(b)(ii)、2019–20 Q12(a)(i) 与 2018–19 Q6 / Q12(a)(i)</strong> 高频主线（对齐 <strong>Week 4 Seminar 1 第 3–4 页</strong>，习题 10.14–10.16）：每题先写齐 $u, u', v', v$ 并确认剩余积分 $\int u'v\,dx$ 真正简化（如习题 10.15(1) 选法对比），定积分完整展示上下两端点代值。单独的 $\log x, \arcsin x$ 乘隐含因子 $v' = 1$；$t(\log t)^2$ 或 $x^2\cos x$ 连续两次分部并求导验算；$e^{ax}\cos bx$ 两次同向分部移项回代；遇到 $\int 2x^3 e^{-x^2}\,dx$ 则<strong>先换元</strong> $u = x^2\ (du = 2x\,dx)$ 降维成 $\int u e^{-u}\,du$ 再分部积分；反常积分（习题 10.16(1) 备用题）始终先在有限闭区间上分部再取边界极限。`
    },
    {
      titleEn: "Pattern 3: Rational Functions Seven-Step Pipeline — Long Division, Repeated Linear & Irreducible Quadratics",
      titleZh: "题型三：有理函数积分七步法 —— 假分式长除、重线性因式与不可约二次配方",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2024–25 Q3(b,d), 2023–24 Q2(b), 2019–20 Q6(a) &amp; 2018–19 Q6(a)(i) / Q12(a)(ii)</strong> (aligned with <strong>Week 4 Seminar 2 Slide 1/4</strong>, Ex. 10.24): state the original natural domain $\{Q \neq 0\}$ first, compare degrees ($\deg P \ge \deg Q \implies$ polynomial division before partial fractions!), progress systematically across distinct-linear, repeated-linear ($\frac{A_1}{x-r} + \cdots + \frac{A_m}{(x-r)^m}$), and irreducible quadratic factors ($x^2 + bx + c = (x + b/2)^2 + k^2$, splitting into $\frac{B}{2}\log(x^2+bx+c)$ plus $\frac{1}{k}\arctan\frac{x+b/2}{k}$), verify every decomposition by recombination over the common denominator, and check the primitive by differentiation.`,
      descZh: String.raw`<strong>2024–25 Q3(b,d)、2023–24 Q2(b)、2019–20 Q6(a) 与 2018–19 Q6(a)(i) / Q12(a)(ii)</strong> 核心考法（对齐 <strong>Week 4 Seminar 2 第 1 页</strong>，习题 10.24）：先声明原始自然定义域 $\{Q \neq 0\}$ 并比较分子分母次数（$\deg P \ge \deg Q$ 先做多项式除法！），依次攻克互异一次因式、重一次因式 $(x-r)^m$（从 $1$ 次到 $m$ 次逐阶写全）与不可约二次因式（配方为 $(x+b/2)^2 + k^2$ 后拆成对数导数项与带 $\frac{1}{k}$ 系数的 $\arctan$ 项），每步分解必做通分合并验算，原函数必做求导验算。`
    },
    {
      titleEn: "Pattern 4: 2018–2026 Examiner Feedback Diagnostics — Omitting +C, Missing Truncation Limits, Pole Crossing & Log-Ratio Algebra",
      titleZh: "题型四：2018–2026 考官 Feedback 四大失分重灾区诊断",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>Error Diagnosis 1 (2024–25 Q3(a)–(d) &amp; 2021–22 Q3(b)):</strong>
          <ul>
            <li><em>Common Student Error:</em> Writing correct primitives such as $\frac{1}{2}(\log x)^2$ or $x\sin x + \cos x$ without $+ C$.</li>
            <li><em>Why It Loses Marks (Examiner Feedback):</em> An indefinite integral denotes the full one-parameter family on an interval (Def. 10.1); omitting $+ C$ was penalised on every single part (a)–(d) in 2024–25.</li>
            <li><em>Correct Approach:</em> Append $+ C$ ($C \in \mathbb{R}$) to every indefinite integral as your final check.</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 2 (2018–19 Q6(b)(ii) &amp; Lecture Notes Ex. 10.13 / Ex. 10.23):</strong>
          <ul>
            <li><em>Common Student Error:</em> Evaluating $\int_0^2 \log x\,dx = [x\log x - x]_0^2$ directly at $x = 0$, or subtracting $[\log|x-1|]_0^2 = 0$ across the pole $x = 1$.</li>
            <li><em>Why It Loses Marks (Examiner Feedback):</em> $\log x$ is unbounded near $0$ (not Riemann integrable on $[0, 2]$), and $\frac{1}{x-1}$ diverges on both sides of $x = 1$.</li>
            <li><em>Correct Approach:</em> Check $[a, b]$ for singularities first! Truncate to $\lim_{\delta\to 0^+}\int_\delta^2 \log x\,dx$ and justify $\lim_{\delta\to 0^+}\delta\log\delta = 0$ by L'Hôpital's Rule; split interior poles into two independent limits.</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 3 (2024–25 Q3(d) &amp; 2022–23 Q3(b)):</strong>
          <ul>
            <li><em>Common Student Error:</em> Losing minus signs when differentiating $\log\frac{1+x}{1-x}$ or forgetting polynomial division on $\int \frac{x^2}{1-x^2}\,dx$ and $\int_0^1 \frac{x^2}{1+x}\,dx$.</li>
            <li><em>Why It Loses Marks (Examiner Feedback &amp; Pitfall Analysis):</em> Official 2024–25 Q3(d) Feedback noted that most students realised parts could be used (writing the log ratio as a difference of two logarithms if needed), yet arithmetic mistakes were made in carrying the calculation out (and a few lost marks for omitting $+ C$); similarly, 2022–23 Q3(b) Feedback expressed surprise that many students could not compute $\int_0^1 x\log(1+x)\,dx$ correctly. The main algebraic traps behind those errors are sign flips in $(-\log(1-x))' = +\frac{1}{1-x}$ and $\int\frac{dx}{1-x} = -\log|1-x|$, plus skipping polynomial division on improper rational remainders.</li>
            <li><em>Correct Approach:</em> Split $\log\frac{1+x}{1-x} = \log(1+x) - \log(1-x)$ before differentiating to get $\frac{2}{1-x^2}$, divide improper fractions $\frac{x^2}{1-x^2} = -1 + \frac{1}{1-x^2}$ cleanly (or choose the clever shifted primitive $v(x) = \frac{x^2 - 1}{2}$!), and differentiate your final answer to verify.</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>考官错解诊断一（2024–25 Q3(a)–(d) &amp; 2021–22 Q3(b)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 算出正确原函数如 $\frac{1}{2}(\log x)^2$ 或 $x\sin x + \cos x$ 后漏写 $+ C$。</li>
            <li><em>为什么错（考官扣分点）：</em> 不定积分代表区间上的全体原函数族（定义 10.1）；2024–25 考官 Feedback 在 (a)(b)(c)(d) 四问连续点名漏写常数项扣分。</li>
            <li><em>正确写法：</em> 凡是不带上下限的不定积分，收笔必检 $+ C\ (C \in \mathbb{R})$。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断二（2018–19 Q6(b)(ii) &amp; 讲义例 10.13 / 例 10.23）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 把 $\int_0^2 \log x\,dx$ 当普通定积分直接代 $x = 0$，或跨极点写 $\int_0^2 \frac{1}{x-1}\,dx = [\log|x-1|]_0^2 = 0$。</li>
            <li><em>为什么错（考官扣分点）：</em> $\log x$ 在 $x \to 0^+$ 无界，在 $[0, 2]$ 上根本不可黎曼积分；而 $\frac{1}{x-1}$ 在 $x = 1$ 两侧均发散。</li>
            <li><em>正确写法：</em> 定积分先查 $[a, b]$ 是否有无界奇点！对 $\int_0^2 \log x\,dx$ 必须先写 $\lim_{\delta\to 0^+}\int_\delta^2 \log x\,dx$ 并证明 $\lim_{\delta\to 0^+}\delta\log\delta = 0$；对内部奇点必须拆成两段独立验敛散。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断三（2024–25 Q3(d) &amp; 2022–23 Q3(b)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 对 $\log\frac{1+x}{1-x}$ 直接套复合求导弄错负号，或分部后面对假分式 $\int \frac{x^2}{1-x^2}\,dx$、$\int_0^1 \frac{x^2}{1+x}\,dx$ 忘做整式除法导致算术崩盘。</li>
            <li><em>为什么错（考官 Feedback 与易错点拆解）：</em> 2024–25 Q3(d)（8 分大题）考官 Feedback 指出多数考生意识到可用分部积分（必要时将对数分式拆为两个对数之差），但在具体运算中频犯算术错误（另有少数人因漏写 $+ C$ 失分）；2022–23 Q3(b) 考官 Feedback 亦指出出乎意料地有许多学生未能算对 $\int_0^1 x\log(1+x)\,dx$。引发上述算术失误的核心代数陷阱正是 $(-\log(1-x))' = +\frac{1}{1-x}$ 与 $\int\frac{dx}{1-x} = -\log|1-x|$ 的两次负号翻转，以及对假分式漏做整式除法。</li>
            <li><em>正确写法：</em> 先用对数性质拆为 $\log(1+x) - \log(1-x)$ 再求导得 $\frac{2}{1-x^2}$，对同次假分式做加一减一拆分 $\frac{x^2}{1-x^2} = -1 + \frac{1}{1-x^2}$（或巧选平移原函数 $v(x) = \frac{x^2 - 1}{2}$ 直接约分！），最后求导验算。</li>
          </ul>
        </li>
      </ul>`
    }
  ],
  practiceQuestions: [
    {
      id: "mfc-ch10-q1",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Conceptual Check · Def. 10.1 & Notes p. 108 Antiderivatives on Disconnected Domains",
      sourceTagZh: "概念辨析题 · 定义 10.1 与讲义 p. 108 不连通定义域上的原函数差常数判别",
      questionEn: String.raw`<p><strong>True or False</strong> (prove the statement if true, or provide an explicit counterexample if false):</p>
      <p>Let $D = \mathbb{R} \setminus \{0\}$ and suppose $F, G : D \to \mathbb{R}$ are differentiable functions satisfying $F'(x) = G'(x) = \dfrac{1}{x}$ for every $x \in D$. Then there exists a single real constant $C \in \mathbb{R}$ such that $F(x) - G(x) = C$ for all $x \in D$.</p>`,
      questionZh: String.raw`<p><strong>判断正误</strong>（若正确请给出证明，若错误请构造显式反例）：</p>
      <p>设 $D = \mathbb{R} \setminus \{0\}$，且可导函数 $F, G : D \to \mathbb{R}$ 对一切 $x \in D$ 满足 $F'(x) = G'(x) = \dfrac{1}{x}$。则必存在同一个实常数 $C \in \mathbb{R}$，使得对一切 $x \in D$ 均有 $F(x) - G(x) = C$。</p>`,
      hintEn: String.raw`Check the domain connectivity hypothesis in the antiderivative uniqueness statement on Lecture Notes p. 108: is $D = \mathbb{R} \setminus \{0\}$ a single connected interval?`,
      hintZh: String.raw`核查讲义 p. 108“原函数相差常数”唯一性结论对定义域连通性的前提要求：$D = \mathbb{R} \setminus \{0\}$ 是否为单个连通区间？`,
      answerShortEn: String.raw`False — $D = (-\infty, 0) \cup (0, \infty)$ is disconnected; e.g. $G(x) = \log|x|$ and $F(x) = \log x + 1$ ($x > 0$), $\log(-x) - 2$ ($x < 0$) satisfy $F' = G' = 1/x$ on $D$, yet $F - G$ is $1$ for $x > 0$ and $-2$ for $x < 0$.`,
      answerShortZh: String.raw`错误（False）—— $D = (-\infty, 0) \cup (0, \infty)$ 不连通；取 $G(x) = \log|x|$，而 $F(x)$ 在 $x > 0$ 取 $\log x + 1$、在 $x < 0$ 取 $\log(-x) - 2$，则 $D$ 上处处有 $F' = G' = 1/x$，但 $F(x) - G(x)$ 在正负半轴分别为 $1$ 和 $-2$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Two antiderivatives of the same function are guaranteed to differ by a single constant <em>only</em> on a single connected interval; on a disconnected union of intervals, each component carries its own independent constant.</p>
      <ol>
        <li><strong>Verdict:</strong> The statement is <strong>False</strong>.</li>
        <li><strong>Explicit Counterexample:</strong> Define $G : \mathbb{R} \setminus \{0\} \to \mathbb{R}$ by $G(x) = \log|x|$, and define $F : \mathbb{R} \setminus \{0\} \to \mathbb{R}$ piecewise by
        $$F(x) = \begin{cases} \log x + 1, & x > 0, \\ \log(-x) - 2, & x < 0. \end{cases}$$</li>
        <li><strong>Verification on every $x \in \mathbb{R} \setminus \{0\}$:</strong> On the open interval $(0, \infty)$, $F'(x) = \frac{1}{x} + 0 = \frac{1}{x} = G'(x)$. On the open interval $(-\infty, 0)$, the Chain Rule gives $F'(x) = \frac{-1}{-x} - 0 = \frac{1}{x} = G'(x)$. (Differentiability at $0$ is not required because $0 \notin D$.)</li>
        <li><strong>Failure of a single constant:</strong> For $x = 1 > 0$, $F(1) - G(1) = 1 - 0 = 1$, whereas for $x = -1 < 0$, $F(-1) - G(-1) = -2 - 0 = -2 \neq 1$. Thus no single $C \in \mathbb{R}$ satisfies $F(x) - G(x) = C$ across all of $D$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever $H'(x) = 0$ on an open set $D \subseteq \mathbb{R}$, $H$ is <em>locally constant</em> (constant on each connected interval component of $D$), which forces $H$ to be globally constant if and only if $D$ is a single interval.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> “导数相等则相差同一常数”仅在<strong>单个连通区间</strong>上成立；在不连通定义域上，每个连通开区间分支各自拥有独立的积分常数（讲义 p. 108）。</p>
      <ol>
        <li><strong>结论：</strong> 该命题<strong>错误（False）</strong>。</li>
        <li><strong>构造显式反例：</strong> 在 $D = \mathbb{R} \setminus \{0\}$ 上令 $G(x) = \log|x|$，并分段定义
        $$F(x) = \begin{cases} \log x + 1, & x > 0, \\ \log(-x) - 2, & x < 0. \end{cases}$$</li>
        <li><strong>逐支核验可导性与导数：</strong> 在开区间 $(0, \infty)$ 上，$F'(x) = \frac{1}{x} = G'(x)$；在开区间 $(-\infty, 0)$ 上，由链式法则得 $F'(x) = \frac{-1}{-x} = \frac{1}{x} = G'(x)$（注意 $0 \notin D$，无需考察 $x = 0$）。</li>
        <li><strong>证伪单一常数：</strong> 取 $x = 1 \in D$ 得 $F(1) - G(1) = 1$，取 $x = -1 \in D$ 得 $F(-1) - G(-1) = -2 \neq 1$，故不存在单一实常数 $C$ 使 $F(x) - G(x) = C$ 在全 $D$ 上成立。</li>
      </ol>
      <p><strong>方法总结：</strong> 导数恒为零仅保证函数在定义域的<strong>每个连通区间分支内局部常值</strong>；遇到 $\frac{1}{x}, \tan x, \frac{1}{x^2-1}$ 等含间断点的函数时，切记不同区间分支上的原函数常数彼此独立。</p>`
    },
    {
      id: "mfc-ch10-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2025–26 Exam · Question 3(a) [4 marks] & Question 3(b) [5 marks]",
      sourceTagZh: "2025–26 真题 · 第 3(a) 题 [4 分] 与第 3(b) 题 [5 分]（多项式积分与定积分换元）",
      questionEn: String.raw`<p>Evaluate the following definite integrals from the 2025–26 examination paper:</p>
      <p>(a) $\displaystyle\int_0^4 \left(3x - \frac{x^3}{4}\right)\,dx$ <code>[4 marks]</code> &emsp;&emsp; (b) $\displaystyle\int_{-1}^1 3x^2\sqrt{x^3 + 1}\,dx$ <code>[5 marks]</code></p>`,
      questionZh: String.raw`<p>计算 2025–26 学年期末真题中的下列定积分：</p>
      <p>(a) $\displaystyle\int_0^4 \left(3x - \frac{x^3}{4}\right)\,dx$ <code>[4 分]</code> &emsp;&emsp; (b) $\displaystyle\int_{-1}^1 3x^2\sqrt{x^3 + 1}\,dx$ <code>[5 分]</code></p>`,
      hintEn: String.raw`In (a), apply linearity and the power primitive directly, checking the endpoint arithmetic carefully. In (b), look for an inner function whose derivative appears outside the square root and transform the integration bounds $[-1, 1]$ synchronously.`,
      hintZh: String.raw`(a) 直接用积分线性性质与幂函数原函数公式，仔细核对端点代值算术；(b) 观察根号内外是否存在“内层函数与导数因子”配对，并在换元时同步变换积分上下限 $[-1, 1]$。`,
      answerShortEn: String.raw`(a) $8$; (b) $\frac{4\sqrt{2}}{3}$.`,
      answerShortZh: String.raw`(a) $8$；(b) $\frac{4\sqrt{2}}{3}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Apply Newton–Leibniz directly to the polynomial in (a), and use Theorem 10.2 with $u = x^3 + 1$ and transformed bounds $[0, 2]$ in (b).</p>
      <ol>
        <li><strong>Part (a) — Polynomial definite integral:</strong> Since $3x - \frac{x^3}{4}$ is continuous on $[0, 4]$ with antiderivative $F(x) = \frac{3}{2}x^2 - \frac{x^4}{16}$, Equation (10.1) gives
        $$\int_0^4 \left(3x - \frac{x^3}{4}\right)\,dx = \left[\frac{3}{2}x^2 - \frac{x^4}{16}\right]_0^4 = \left(\frac{3}{2}\cdot 16 - \frac{256}{16}\right) - 0 = 24 - 16 = 8.$$</li>
        <li><strong>Part (b) — Definite substitution:</strong> Set $u = g(x) = x^3 + 1$, which is continuously differentiable on $\mathbb{R}$ with $du = 3x^2\,dx$. Transform the endpoints: $x = -1 \implies u = (-1)^3 + 1 = 0$, and $x = 1 \implies u = 1^3 + 1 = 2$. Since $u \mapsto u^{1/2}$ is continuous on $[0, 2]$ and $U(u) = \frac{2}{3}u^{3/2}$ is continuous on $[0, 2]$ and differentiable on $(0, 2)$ with $U'(u) = u^{1/2}$, Theorem 10.2 and Equation (10.1) give
        $$\int_{-1}^1 3x^2\sqrt{x^3 + 1}\,dx = \int_0^2 u^{1/2}\,du = \left[\frac{2}{3}u^{3/2}\right]_0^2 = \frac{2}{3}\cdot 2\sqrt{2} - 0 = \frac{4\sqrt{2}}{3}.$$</li>
      </ol>
      <p><strong>Method Summary (2025–26 Examiner Feedback):</strong> Double-check endpoint arithmetic in polynomial integrals ($256/16 = 16$), and in $\int_a^b f(g(x))g'(x)\,dx$ note that $f(u) = \sqrt{u}$ only needs continuity up to the boundary $u = 0$ for FTC Part II to hold on $[0, 2]$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> (a) 直接查幂函数原函数表套牛顿–莱布尼茨公式；(b) 识别复合导数因子 $du = 3x^2\,dx$，将 $x \in [-1, 1]$ 同步映射为 $u \in [0, 2]$。</p>
      <ol>
        <li><strong>(a) 多项式定积分：</strong> 被积函数在 $[0, 4]$ 上连续，取原函数 $F(x) = \frac{3}{2}x^2 - \frac{x^4}{16}$，由式 (10.1) 得：
        $$\int_0^4 \left(3x - \frac{x^3}{4}\right)\,dx = \left[\frac{3}{2}x^2 - \frac{x^4}{16}\right]_0^4 = \left(\frac{3}{2}\times 16 - \frac{256}{16}\right) - 0 = 24 - 16 = 8.$$</li>
        <li><strong>(b) 换元同步变限：</strong> 令 $u = x^3 + 1$，则 $du = 3x^2\,dx$；变换上下限：$x = -1 \mapsto u = 0$，$x = 1 \mapsto u = 2$。因 $\sqrt{u} = u^{1/2}$ 在闭区间 $[0, 2]$ 上连续，其原函数 $\frac{2}{3}u^{3/2}$ 在 $[0, 2]$ 连续且在 $(0, 2)$ 内导数为 $u^{1/2}$，由定理 10.2 与式 (10.1) 得：
        $$\int_{-1}^1 3x^2\sqrt{x^3 + 1}\,dx = \int_0^2 u^{1/2}\,du = \left[\frac{2}{3}u^{3/2}\right]_0^2 = \frac{2}{3}\cdot 2\sqrt{2} - 0 = \frac{4\sqrt{2}}{3}.$$</li>
      </ol>
      <p><strong>方法总结（结合 2025–26 考官 Feedback）：</strong> 多项式代值务必慢算一步防算术失误（如 $4^4/16 = 16$）；换元后即使新下限 $u = 0$ 落在幂函数边界上，只要 $\sqrt{u}$ 与 $\frac{2}{3}u^{3/2}$ 在 $[0, 2]$ 连续，即完全满足牛顿–莱布尼茨公式前提。</p>`
    },
    {
      id: "mfc-ch10-q3",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2024–25 Exam · Question 3(a) [3], 3(b) [4] & 3(c) [4] (cf. 2019–20 Q6(a))",
      sourceTagZh: "2024–25 真题 · 第 3(a)[3 分]、3(b)[4 分]、3(c)[4 分]（并关联 2019–20 Q6(a)）",
      questionEn: String.raw`<p>Compute the following indefinite integrals from the 2024–25 examination paper <em>(note: the original paper writes <code>ln x</code> for the natural logarithm $\log x$)</em>:</p>
      <p>(a) $\displaystyle\int \frac{(e^x - 1)(e^{2x} + 1)}{e^x}\,dx$ <code>[3]</code> &emsp; (b) $\displaystyle\int \frac{1}{x^2 - 4}\,dx$ <code>[4]</code> &emsp; (c) $\displaystyle\int \frac{\log x}{x}\,dx$ <code>[4]</code></p>`,
      questionZh: String.raw`<p>计算 2024–25 学年期末真题中的下列不定积分<em>（注：真题原卷将自然对数记作 <code>ln x</code>，此处按讲义统一记作 $\log x$）</em>：</p>
      <p>(a) $\displaystyle\int \frac{(e^x - 1)(e^{2x} + 1)}{e^x}\,dx$ <code>[3 分]</code> &emsp; (b) $\displaystyle\int \frac{1}{x^2 - 4}\,dx$ <code>[4 分]</code> &emsp; (c) $\displaystyle\int \frac{\log x}{x}\,dx$ <code>[4 分]</code></p>`,
      hintEn: String.raw`In (a), expand the numerator and divide term-by-term by the monomial denominator. In (b), factor the quadratic denominator into linear factors for partial fractions. In (c), look for an inner function paired with its derivative factor, and remember the integration constant in all three.`,
      hintZh: String.raw`(a) 先展开分子再逐项除以单项式分母；(b) 将二次分母因式分解为一次因式作部分分式拆分；(c) 观察被积式中的复合函数与导数因子配对作换元，且三问收尾切勿漏写任意常数。`,
      answerShortEn: String.raw`(a) $\frac{1}{2}e^{2x} - e^x + x + e^{-x} + C$; (b) $\frac{1}{4}\log|x - 2| - \frac{1}{4}\log|x + 2| + C$ ($x \neq \pm 2$); (c) $\frac{1}{2}(\log x)^2 + C$ ($x > 0$).`,
      answerShortZh: String.raw`(a) $\frac{1}{2}e^{2x} - e^x + x + e^{-x} + C$；(b) $\frac{1}{4}\log|x - 2| - \frac{1}{4}\log|x + 2| + C$（$x \neq \pm 2$）；(c) $\frac{1}{2}(\log x)^2 + C$（$x > 0$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Simplify algebraically before integrating in (a), decompose distinct linear factors in (b), and substitute $u = \log x$ in (c)—attaching $+ C$ on every single interval.</p>
      <ol>
        <li><strong>Part (a) on $\mathbb{R}$:</strong> Expand the numerator and divide by $e^x > 0$:
        $$\frac{(e^x - 1)(e^{2x} + 1)}{e^x} = \frac{e^{3x} - e^{2x} + e^x - 1}{e^x} = e^{2x} - e^x + 1 - e^{-x}.$$
        Integrating term-by-term gives $\frac{1}{2}e^{2x} - e^x + x + e^{-x} + C$ (note $\int (-e^{-x})\,dx = +e^{-x} + C$).</li>
        <li><strong>Part (b) on any single interval in $\mathbb{R} \setminus \{-2, 2\}$:</strong> Factor $x^2 - 4 = (x - 2)(x + 2)$ and set $\frac{1}{(x-2)(x+2)} = \frac{A}{x-2} + \frac{B}{x+2}$, so $1 = A(x + 2) + B(x - 2)$. Setting $x = 2$ gives $4A = 1 \implies A = \frac{1}{4}$; setting $x = -2$ gives $-4B = 1 \implies B = -\frac{1}{4}$:
        $$\int \frac{1}{x^2 - 4}\,dx = \frac{1}{4}\int \left(\frac{1}{x - 2} - \frac{1}{x + 2}\right)\,dx = \frac{1}{4}\log|x - 2| - \frac{1}{4}\log|x + 2| + C = \frac{1}{4}\log\left|\frac{x - 2}{x + 2}\right| + C.$$
        <em>(Note: Multiplying by $4$ immediately solves 2019–20 Section A Q6(a) [4 marks]: $\int \frac{4}{x^2 - 4}\,dx = \log|x - 2| - \log|x + 2| + C$; similarly 2018–19 Q6(a)(i) [2 marks] $\int \frac{4}{x^2-2x-3}\,dx = \int\left(\frac{1}{x-3}-\frac{1}{x+1}\right)dx = \log|x - 3| - \log|x + 1| + C$.)</em></li>
        <li><strong>Part (c) on $(0, \infty)$:</strong> Set $u = \log x$, so $du = \frac{1}{x}\,dx$:
        $$\int \frac{\log x}{x}\,dx = \int u\,du = \frac{1}{2}u^2 + C = \frac{1}{2}(\log x)^2 + C.$$</li>
      </ol>
      <p><strong>Method Summary (2024–25 Examiner Feedback):</strong> Algebraic expansion beats Quotient/Parts whenever a denominator is a single monomial ($e^x$ or $x^k$), and forgetting $+ C$ was the main avoidable slip flagged by the examiner across (a)–(c) (where a few students lost marks solely for omitting the constant term).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 单项式分母直接展开逐项相除，平方差分母拆成两个一次分式，对数除 $x$ 直接凑 $d(\log x)$，且每问末尾必写 $+ C$。</p>
      <ol>
        <li><strong>(a) 展开相除法（定义域 $\mathbb{R}$）：</strong> 展开分子并逐项除以 $e^x$：
        $$\frac{(e^x - 1)(e^{2x} + 1)}{e^x} = \frac{e^{3x} - e^{2x} + e^x - 1}{e^x} = e^{2x} - e^x + 1 - e^{-x}.$$
        逐项积分得 $\frac{1}{2}e^{2x} - e^x + x + e^{-x} + C$（注意 $-e^{-x}$ 积分负负得正为 $+e^{-x}$！）。</li>
        <li><strong>(b) 部分分式法（避开 $\pm 2$ 的任一开区间）：</strong> 分解 $x^2 - 4 = (x - 2)(x + 2)$，设 $\frac{1}{(x-2)(x+2)} = \frac{A}{x-2} + \frac{B}{x+2} \implies 1 = A(x + 2) + B(x - 2)$。代入 $x = 2$ 得 $A = \frac{1}{4}$，代入 $x = -2$ 得 $B = -\frac{1}{4}$：
        $$\int \frac{1}{x^2 - 4}\,dx = \frac{1}{4}\log|x - 2| - \frac{1}{4}\log|x + 2| + C = \frac{1}{4}\log\left|\frac{x - 2}{x + 2}\right| + C.$$
        <em>（串联真题：两边乘 $4$ 即为 2019–20 Q6(a) [4 分] $\int \frac{4}{x^2-4}\,dx = \log\left|\frac{x-2}{x+2}\right| + C$；同理 2018–19 Q6(a)(i) [2 分] $\int \frac{4}{x^2-2x-3}\,dx = \int\left(\frac{1}{x-3}-\frac{1}{x+1}\right)dx = \log\left|\frac{x-3}{x+1}\right| + C$。）</em></li>
        <li><strong>(c) 凑对数微分法（定义域 $x > 0$）：</strong> 令 $u = \log x$，则 $du = \frac{1}{x}\,dx$：
        $$\int \frac{\log x}{x}\,dx = \int u\,du = \frac{1}{2}(\log x)^2 + C.$$</li>
      </ol>
      <p><strong>方法总结（2024–25 考官 Feedback）：</strong> 分母仅为单个 $e^x$ 或单项式 $x^k$ 时，直接展开分子相除远快于复杂法则；考官反馈在 (a)–(c) 连续提醒少数考生因漏写常数项 $+ C$ 而无谓失分。</p>`
    },
    {
      id: "mfc-ch10-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2023–24 Exam · Question 2(b) [3 marks] & Question 2(c) [3 marks]",
      sourceTagZh: "2023–24 真题 · 第 2(b) 题 [3 分] 与第 2(c) 题 [3 分]（单项式分母拆分与隐蔽反正切换元）",
      questionEn: String.raw`<p>Compute the following indefinite integrals from the 2023–24 examination paper:</p>
      <p>(a) $\displaystyle\int \frac{(x + 1)(x^2 - 3)}{3x^2}\,dx$ (on an interval not containing $0$) <code>[3 marks]</code> &emsp;&emsp; (b) $\displaystyle\int \frac{x}{1 + x^4}\,dx$ <code>[3 marks]</code></p>`,
      questionZh: String.raw`<p>计算 2023–24 学年期末真题中的下列不定积分：</p>
      <p>(a) $\displaystyle\int \frac{(x + 1)(x^2 - 3)}{3x^2}\,dx$（在不含 $0$ 的开区间上） <code>[3 分]</code> &emsp;&emsp; (b) $\displaystyle\int \frac{x}{1 + x^4}\,dx$ <code>[3 分]</code></p>`,
      hintEn: String.raw`In (a), expand the numerator and divide term-by-term by the monomial denominator rather than setting up undetermined coefficients. In (b), look for a one-step substitution that turns the denominator into $1 + u^2$ instead of factoring the quartic over $\mathbb{R}$.`,
      hintZh: String.raw`(a) 分母为单项式，无需设待定系数，展开分子逐项相除即可；(b) 无需在 $\mathbb{R}$ 上硬分解四次分母，先寻找一步换元将其化归为 $1 + u^2$ 型基本原函数。`,
      answerShortEn: String.raw`(a) $\frac{x^2}{6} + \frac{x}{3} - \log|x| + \frac{1}{x} + C$ ($x \neq 0$); (b) $\frac{1}{2}\arctan(x^2) + C$.`,
      answerShortZh: String.raw`(a) $\frac{x^2}{6} + \frac{x}{3} - \log|x| + \frac{1}{x} + C$（$x \neq 0$）；(b) $\frac{1}{2}\arctan(x^2) + C$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Divide term-by-term over a monomial denominator in (a), and spot the composite arctangent pattern $\frac{u'}{1 + u^2}$ with $u = x^2$ in (b) before ever attempting partial fractions!</p>
      <ol>
        <li><strong>Part (a) on $(0, \infty)$ or $(-\infty, 0)$:</strong> Expand $(x + 1)(x^2 - 3) = x^3 + x^2 - 3x - 3$ and divide each term by $3x^2$:
        $$\frac{(x + 1)(x^2 - 3)}{3x^2} = \frac{1}{3}x + \frac{1}{3} - \frac{1}{x} - x^{-2}.$$
        Integrating term-by-term (remembering $\int (-x^{-2})\,dx = -\frac{x^{-1}}{-1} = +\frac{1}{x}$) yields
        $$\int \frac{(x + 1)(x^2 - 3)}{3x^2}\,dx = \frac{x^2}{6} + \frac{x}{3} - \log|x| + \frac{1}{x} + C.$$</li>
        <li><strong>Part (b) on $\mathbb{R}$:</strong> Rewrite $\frac{x}{1 + x^4} = \frac{x}{1 + (x^2)^2}$ and set $u = x^2$, so $du = 2x\,dx \implies x\,dx = \frac{1}{2}\,du$:
        $$\int \frac{x}{1 + x^4}\,dx = \frac{1}{2}\int \frac{1}{1 + u^2}\,du = \frac{1}{2}\arctan u + C = \frac{1}{2}\arctan(x^2) + C.$$
        <em>Check:</em> $\frac{d}{dx}\left(\frac{1}{2}\arctan(x^2) + C\right) = \frac{1}{2}\cdot\frac{2x}{1 + x^4} = \frac{x}{1 + x^4}$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Even when an integrand is a rational function, check for a one-step substitution first (previewing Chapter 12's strategy hierarchy): $u = x^2$ turns $\frac{x}{1 + x^4}$ into a two-line calculation instead of a degree-4 quadratic factorisation $1 + x^4 = (x^2 - \sqrt{2}x + 1)(x^2 + \sqrt{2}x + 1)$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 虽同属有理函数，但 (a) 单项式分母直接展开除即可，(b) 先观察一步换元 $u = x^2$ 即可化为标准反正切，免去繁琐的四次因式分解！</p>
      <ol>
        <li><strong>(a) 逐项相除法（在不含 $0$ 的单个区间上）：</strong> 展开分子 $(x + 1)(x^2 - 3) = x^3 + x^2 - 3x - 3$ 后除以 $3x^2$：
        $$\frac{(x + 1)(x^2 - 3)}{3x^2} = \frac{1}{3}x + \frac{1}{3} - \frac{1}{x} - x^{-2}.$$
        逐项积分（注意 $-x^{-2}$ 积分为 $+\frac{1}{x}$）得：
        $$\int \frac{(x + 1)(x^2 - 3)}{3x^2}\,dx = \frac{x^2}{6} + \frac{x}{3} - \log|x| + \frac{1}{x} + C.$$</li>
        <li><strong>(b) 凑反正切复合换元（定义域 $\mathbb{R}$）：</strong> 将分母看作 $1 + (x^2)^2$，令 $u = x^2$，则 $du = 2x\,dx \implies x\,dx = \frac{1}{2}\,du$：
        $$\int \frac{x}{1 + x^4}\,dx = \frac{1}{2}\int \frac{1}{1 + u^2}\,du = \frac{1}{2}\arctan(x^2) + C.$$
        <em>求导验算：</em> $\frac{1}{2}\cdot\frac{2x}{1 + (x^2)^2} = \frac{x}{1 + x^4}$。</li>
      </ol>
      <p><strong>方法总结：</strong> 面对有理分式切勿上来就盲目套高次部分分式——养成“<strong>先看能否一步换元</strong>”的习惯（第 12 章积分五步决策树首条铁律），可瞬间绕开 $1 + x^4 = (x^2-\sqrt{2}x+1)(x^2+\sqrt{2}x+1)$ 的大量运算。</p>`
    },
    {
      id: "mfc-ch10-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2023–24 Exam · Question 2(d) [6 marks]",
      sourceTagZh: "2023–24 真题 · 第 2(d) 题 [6 分]（含参数 c > 1 的对数平方二次分部积分）",
      questionEn: String.raw`<p>Compute the following definite integral from the 2023–24 examination paper for $c > 1$ <em>(the original paper writes <code>ln t</code> for $\log t$)</em>:</p>
      $$\int_1^c t(\log t)^2\,dt \qquad \texttt{[6 marks]}$$`,
      questionZh: String.raw`<p>设实数 $c > 1$，计算 2023–24 学年期末真题中的定积分<em>（原卷写作 <code>ln t</code>，即本课程中的 $\log t$）</em>：</p>
      $$\int_1^c t(\log t)^2\,dt \qquad \texttt{[6 分]}$$`,
      hintEn: String.raw`Follow the factor-selection priority in Section 10.3 by differentiating the logarithmic power and antidifferentiating the polynomial factor, then observe the power reduction and apply integration by parts a second time.`,
      hintZh: String.raw`按 10.3 节选因子优先级，将对数幂选作求导因子 $u$、一次幂选作积分因子 $v'$，观察对数幂次的降阶规律并再次使用分部积分。`,
      answerShortEn: String.raw`$\frac{1}{2}c^2(\log c)^2 - \frac{1}{2}c^2\log c + \frac{1}{4}(c^2 - 1)$.`,
      answerShortZh: String.raw`$\frac{1}{2}c^2(\log c)^2 - \frac{1}{2}c^2\log c + \frac{1}{4}(c^2 - 1)$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Differentiate the logarithmic power twice ($(\log t)^2 \to \frac{2\log t}{t} \to \frac{1}{t}$) against $v'(t) = t$ ($v(t) = \frac{1}{2}t^2$) so the $1/t$ factor cancels a power of $t$ at both stages.</p>
      <ol>
        <li><strong>First integration by parts on $[1, c] \subset (0, \infty)$:</strong> Set $u_1(t) = (\log t)^2$ ($u_1'(t) = 2(\log t)\cdot\frac{1}{t}$) and $v_1'(t) = t$ ($v_1(t) = \frac{1}{2}t^2$). Since $\log 1 = 0$, Theorem 10.8 gives
        $$\int_1^c t(\log t)^2\,dt = \left[\frac{1}{2}t^2(\log t)^2\right]_1^c - \int_1^c \frac{1}{2}t^2\cdot\frac{2\log t}{t}\,dt = \frac{1}{2}c^2(\log c)^2 - \int_1^c t\log t\,dt.$$</li>
        <li><strong>Second integration by parts on $\int_1^c t\log t\,dt$:</strong> Set $u_2(t) = \log t$ ($u_2'(t) = \frac{1}{t}$) and $v_2'(t) = t$ ($v_2(t) = \frac{1}{2}t^2$):
        $$\int_1^c t\log t\,dt = \left[\frac{1}{2}t^2\log t\right]_1^c - \int_1^c \frac{1}{2}t^2\cdot\frac{1}{t}\,dt = \frac{1}{2}c^2\log c - \left[\frac{1}{4}t^2\right]_1^c = \frac{1}{2}c^2\log c - \frac{1}{4}(c^2 - 1).$$</li>
        <li><strong>Combine carefully (distributing the minus sign!):</strong>
        $$\int_1^c t(\log t)^2\,dt = \frac{1}{2}c^2(\log c)^2 - \left(\frac{1}{2}c^2\log c - \frac{1}{4}(c^2 - 1)\right) = \frac{1}{2}c^2(\log c)^2 - \frac{1}{2}c^2\log c + \frac{1}{4}(c^2 - 1).$$
        <em>FTC Part I Check (differentiating w.r.t. $c$):</em> $c(\log c)^2 + c\log c - c\log c - \frac{1}{2}c + \frac{1}{2}c = c(\log c)^2$ (and value at $c = 1$ is $0$).</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever an integral depends on a variable upper limit $c$, differentiating your final formula with respect to $c$ (FTC Part I) and checking $c = 1$ gives an instant, 100% foolproof verification!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 连续两次将对数项选为 $u$ 求导、幂函数 $t$ 选为 $v'$ 积成 $\frac{1}{2}t^2$，每次产生的 $\frac{1}{t}$ 都会与 $\frac{1}{2}t^2$ 约成一次单项式。</p>
      <ol>
        <li><strong>第一次分部积分（在 $[1, c] \subset (0, \infty)$ 上）：</strong> 令 $u_1(t) = (\log t)^2\ \bigl(u_1'(t) = \frac{2\log t}{t}\bigr)$，$v_1'(t) = t\ \bigl(v_1(t) = \frac{1}{2}t^2\bigr)$。利用 $\log 1 = 0$ 及定理 10.8：
        $$\int_1^c t(\log t)^2\,dt = \left[\frac{1}{2}t^2(\log t)^2\right]_1^c - \int_1^c \frac{1}{2}t^2\cdot\frac{2\log t}{t}\,dt = \frac{1}{2}c^2(\log c)^2 - \int_1^c t\log t\,dt.$$</li>
        <li><strong>第二次分部积分求 $\int_1^c t\log t\,dt$：</strong> 令 $u_2(t) = \log t\ \bigl(u_2'(t) = \frac{1}{t}\bigr)$，$v_2'(t) = t\ \bigl(v_2(t) = \frac{1}{2}t^2\bigr)$：
        $$\int_1^c t\log t\,dt = \left[\frac{1}{2}t^2\log t\right]_1^c - \int_1^c \frac{1}{2}t\,dt = \frac{1}{2}c^2\log c - \frac{1}{4}(c^2 - 1).$$</li>
        <li><strong>代入合并（注意负负得正！）：</strong>
        $$\int_1^c t(\log t)^2\,dt = \frac{1}{2}c^2(\log c)^2 - \frac{1}{2}c^2\log c + \frac{1}{4}(c^2 - 1).$$
        <em>变上限求导检验（对 $c$ 求导）：</em> $c(\log c)^2 + c\log c - c\log c - \frac{1}{2}c + \frac{1}{2}c = c(\log c)^2$，且代入 $c = 1$ 得 $0$，完全正确！</li>
      </ol>
      <p><strong>方法总结：</strong> 凡遇到上限含字母参数 $c$ 的定积分真题，算完后用 FTC Part I 对 $c$ 求导并代下限 $c = 1$ 检验是否为 $0$，可确保 6 分稳拿一分不丢。</p>`
    },
    {
      id: "mfc-ch10-q6",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2018–19 Exam · Sec. A Q6(b)(i) [2 marks] & Parametric Log-Power Improper Integral",
      sourceTagZh: "2018–19 真题 · Section A 第 6(b)(i)[2 分] 与含参对数幂反常积分收敛阈值对比",
      questionEn: String.raw`<p>Evaluate the proper integral in (i), and determine the exact convergence threshold and value in (ii):</p>
      <ol>
        <li><code>[2018–19 Exam, 2 marks]</code> Evaluate $\displaystyle\int_0^{1/2} \arcsin x\,dx$.</li>
        <li>For $p \in \mathbb{R}$, determine all values of $p$ for which the improper integral $\displaystyle\int_2^\infty \frac{1}{x(\log x)^p}\,dx$ converges, and find its exact value when it converges <em>(begin with substitution on $[2, R]$ for $R > 2$)</em>.</li>
      </ol>`,
      questionZh: String.raw`<p>计算 (i) 中的常义定积分，并在 (ii) 中严格判定含参反常积分的收敛阈值与收敛值：</p>
      <ol>
        <li><code>[2018–19 真题, 2 分]</code> 计算定积分 $\displaystyle\int_0^{1/2} \arcsin x\,dx$。</li>
        <li>对实参数 $p \in \mathbb{R}$，确定反常积分 $\displaystyle\int_2^\infty \frac{1}{x(\log x)^p}\,dx$ 收敛的充要条件，并在收敛时求出其精确值<em>（须先在有限闭区间 $[2, R]\ (R > 2)$ 上换元再取极限）</em>。</li>
      </ol>`,
      hintEn: String.raw`In (i), verify $[0, 1/2] \subset (-1, 1)$ has no singularity, apply integration by parts with implicit factor $1$, and use substitution on the remaining radical integral. In (ii), apply substitution on the finite truncated interval $[2, R]$ ($R > 2$) first, then analyse the limit as $R \to \infty$ by splitting into the cases $p > 1$, $p = 1$, and $p < 1$.`,
      hintZh: String.raw`(i) 先确认闭区间 $[0, 1/2] \subset (-1, 1)$ 无奇点，用隐含因子 $1$ 分部积分后再对剩余根式积分换元；(ii) 先在有限截断闭区间 $[2, R]\ (R > 2)$ 上通过换元化简定积分，再分 $p > 1$、$p = 1$、$p < 1$ 三种情形讨论 $R \to \infty$ 时的极限。`,
      answerShortEn: String.raw`(i) $\frac{\pi}{12} + \frac{\sqrt{3}}{2} - 1$; (ii) Converges if and only if $p > 1$, with value $\frac{(\log 2)^{1-p}}{p - 1}$.`,
      answerShortZh: String.raw`(i) $\frac{\pi}{12} + \frac{\sqrt{3}}{2} - 1$；(ii) 收敛当且仅当 $p > 1$，收敛时值为 $\frac{(\log 2)^{1-p}}{p - 1}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Pair implicit-factor parts ($v' = 1$) with a radical substitution on $[0, 1/2]$ in (i), and use substitution $u = \log x$ on $[2, R]$ in (ii) to map the logarithmic tail onto Chapter 9's three-case power benchmark.</p>
      <ol>
        <li><strong>Part (i) — Proper integral on $[0, 1/2] \subset (-1, 1)$:</strong> Since $\arcsin x \in C^1\bigl((-1, 1)\bigr)$, apply Theorem 10.8 on $[0, 1/2]$ with $u(x) = \arcsin x$ ($u'(x) = \frac{1}{\sqrt{1 - x^2}}$) and $v'(x) = 1$ ($v(x) = x$), recalling $\arcsin(1/2) = \frac{\pi}{6}$ and $\arcsin 0 = 0$:
        $$\int_0^{1/2} \arcsin x\,dx = \bigl[x\arcsin x\bigr]_0^{1/2} - \int_0^{1/2} \frac{x}{\sqrt{1 - x^2}}\,dx = \frac{\pi}{12} - \int_0^{1/2} \frac{x}{\sqrt{1 - x^2}}\,dx.$$
        Substitute $w = 1 - x^2$ ($dw = -2x\,dx \implies x\,dx = -\frac{1}{2}\,dw$, mapping $x = 0 \mapsto w = 1$ and $x = \frac{1}{2} \mapsto w = \frac{3}{4}$):
        $$-\int_0^{1/2} \frac{x}{\sqrt{1 - x^2}}\,dx = \frac{1}{2}\int_1^{3/4} w^{-1/2}\,dw = \bigl[w^{1/2}\bigr]_1^{3/4} = \frac{\sqrt{3}}{2} - 1.$$
        Adding gives $\int_0^{1/2} \arcsin x\,dx = \frac{\pi}{12} + \frac{\sqrt{3}}{2} - 1$.</li>
        <li><strong>Part (ii) — Truncated substitution &amp; three-case threshold on $[2, \infty)$:</strong> For every $x \ge 2$, $\log x \ge \log 2 > 0$, so $\frac{1}{x(\log x)^p}$ is continuous on $[2, R]$ for any $R > 2$. Setting $u = \log x \in C^1\bigl((0, \infty)\bigr)$ ($du = \frac{1}{x}\,dx$, mapping $x = 2 \mapsto u = \log 2$ and $x = R \mapsto u = \log R$), Definition 9.10 and Theorem 10.2 yield
        $$\int_2^\infty \frac{1}{x(\log x)^p}\,dx := \lim_{R\to\infty}\int_2^R \frac{1}{x(\log x)^p}\,dx = \lim_{R\to\infty}\int_{\log 2}^{\log R} u^{-p}\,du.$$
        Since $\lim_{R\to\infty}\log R = +\infty$, examine the three cases for $p \in \mathbb{R}$:
          <ul>
            <li><em>Case 1 ($p > 1$):</em> Here $1 - p < 0$, so $\int_{\log 2}^{\log R} u^{-p}\,du = \left[\frac{u^{1-p}}{1 - p}\right]_{\log 2}^{\log R} = \frac{(\log 2)^{1-p} - (\log R)^{1-p}}{p - 1} \to \frac{(\log 2)^{1-p}}{p - 1}$ as $R \to \infty$ (converges).</li>
            <li><em>Case 2 ($p = 1$):</em> $\int_{\log 2}^{\log R} u^{-1}\,du = \bigl[\log u\bigr]_{\log 2}^{\log R} = \log(\log R) - \log(\log 2) \to +\infty$ as $R \to \infty$ (diverges).</li>
            <li><em>Case 3 ($p < 1$):</em> Here $1 - p > 0$, so $\frac{(\log R)^{1-p} - (\log 2)^{1-p}}{1 - p} \to +\infty$ as $R \to \infty$ (diverges).</li>
          </ul>
        Hence $\int_2^\infty \frac{1}{x(\log x)^p}\,dx$ converges <strong>if and only if $p > 1$</strong>, with value $\frac{(\log 2)^{1-p}}{p - 1}$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Check endpoints before integrating—$[0, 1/2] \subset (-1, 1)$ is proper here (whereas 2018–19 Q6(b)(ii) $\int_0^2 \log x\,dx = 2\log 2 - 2$ in Chapter 9 <code>mfc-ch9-q7</code> has a singularity at $0$!), and substituting $u = \log x$ on $[2, R]$ shows even $\frac{1}{x\log x}$ ($p = 1$) still diverges via $\log(\log R) \to +\infty$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> (i) 闭区间 $[0, 1/2] \subset (-1, 1)$ 无奇点，用隐含因子 $v' = 1$ 分部后再作根式换元；(ii) 在 $[2, R]$ 上令 $u = \log x$ 换元，将对数幂尾部精确化归为第 9 章的三情形幂指数判据。</p>
      <ol>
        <li><strong>(i) 正常定积分 $\int_0^{1/2}\arcsin x\,dx$：</strong> 在 $[0, 1/2] \subset (-1, 1)$ 上取 $u(x) = \arcsin x\ \bigl(u' = \frac{1}{\sqrt{1-x^2}}\bigr),\ v'(x) = 1\ (v = x)$，由 $\arcsin(1/2) = \frac{\pi}{6}$ 得：
        $$\int_0^{1/2} \arcsin x\,dx = \bigl[x\arcsin x\bigr]_0^{1/2} - \int_0^{1/2} \frac{x}{\sqrt{1 - x^2}}\,dx = \frac{\pi}{12} - \int_0^{1/2} \frac{x}{\sqrt{1 - x^2}}\,dx.$$
        对剩余积分令 $w = 1 - x^2\ (x\,dx = -\frac{1}{2}\,dw,\ w(0)=1,\ w(1/2)=3/4)$：
        $$-\int_0^{1/2} \frac{x}{\sqrt{1 - x^2}}\,dx = \frac{1}{2}\int_1^{3/4} w^{-1/2}\,dw = \bigl[\sqrt{w}\bigr]_1^{3/4} = \frac{\sqrt{3}}{2} - 1,$$
        合并得 $\frac{\pi}{12} + \frac{\sqrt{3}}{2} - 1$。</li>
        <li><strong>(ii) 截断换元与三情形收敛阈值判定：</strong> 对一切 $x \ge 2$ 有 $\log x \ge \log 2 > 0$，故对任意 $R > 2$ 被积函数在 $[2, R]$ 上连续。在 $[2, R]$ 上令 $u = \log x\ (du = \frac{1}{x}\,dx,\ u(2) = \log 2,\ u(R) = \log R)$，由定义 9.10 与定理 10.2 得：
        $$\int_2^\infty \frac{1}{x(\log x)^p}\,dx := \lim_{R\to\infty}\int_2^R \frac{1}{x(\log x)^p}\,dx = \lim_{R\to\infty}\int_{\log 2}^{\log R} u^{-p}\,du.$$
        因 $\lim_{R\to\infty}\log R = +\infty$，按 $p \in \mathbb{R}$ 分三种情形讨论：
          <ul>
            <li><em>情形一（$p > 1$）：</em> 此时 $1 - p < 0$，$\int_{\log 2}^{\log R} u^{-p}\,du = \left[\frac{u^{1-p}}{1 - p}\right]_{\log 2}^{\log R} = \frac{(\log 2)^{1-p} - (\log R)^{1-p}}{p - 1} \to \frac{(\log 2)^{1-p}}{p - 1}\ (R \to \infty)$，收敛。</li>
            <li><em>情形二（$p = 1$）：</em> $\int_{\log 2}^{\log R} u^{-1}\,du = \bigl[\log u\bigr]_{\log 2}^{\log R} = \log(\log R) - \log(\log 2) \to +\infty\ (R \to \infty)$，发散。</li>
            <li><em>情形三（$p < 1$）：</em> 此时 $1 - p > 0$，$\frac{(\log R)^{1-p} - (\log 2)^{1-p}}{1 - p} \to +\infty\ (R \to \infty)$，发散。</li>
          </ul>
        综上，该反常积分<strong>收敛当且仅当 $p > 1$</strong>，收敛时积分值为 $\frac{(\log 2)^{1-p}}{p - 1}$。</li>
      </ol>
      <p><strong>方法总结：</strong> 动笔前先排查奇点（$[0, 1/2] \subset (-1, 1)$ 为正常积分，而同卷伴随题 2018–19 Q6(b)(ii) $\int_0^2 \log x\,dx = 2\log 2 - 2$ 见第 9 章 <code>mfc-ch9-q7</code> 零点瑕积分）；在 $[2, R]$ 上作换元 $u = \log x$ 更揭示了即使比 $\frac{1}{x}$ 多除一个 $\log x$（$p = 1$），积分仍以 $\log(\log R) \to +\infty$ 缓慢发散，唯有 $p > 1$ 才收敛。</p>`
    },
    {
      id: "mfc-ch10-q7",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2019–20 Exam · Section D Q12(a)(i) [4] & 2022–23 Exam · Q3(b) [4]",
      sourceTagZh: "2019–20 真题 · Q12(a)(i)[4 分] 与 2022–23 真题 · Q3(b)[4 分]（先换元后分部 & 对数分部接长除）",
      questionEn: String.raw`<p>Evaluate the following two past-examination integrals <em>(the 2022–23 paper writes <code>ln(1 + x)</code> for $\log(1 + x)$)</em>:</p>
      <p>(a) $\displaystyle\int 2x^3 e^{-x^2}\,dx$ <code>[2019–20, 4 marks]</code> &emsp;&emsp; (b) $\displaystyle\int_0^1 x\log(1 + x)\,dx$ <code>[2022–23, 4 marks]</code></p>`,
      questionZh: String.raw`<p>计算下列两道历年真题积分<em>（2022–23 原卷将 $\log(1 + x)$ 记作 <code>ln(1 + x)</code>）</em>：</p>
      <p>(a) $\displaystyle\int 2x^3 e^{-x^2}\,dx$ <code>[2019–20 真题, 4 分]</code> &emsp;&emsp; (b) $\displaystyle\int_0^1 x\log(1 + x)\,dx$ <code>[2022–23 真题, 4 分]</code></p>`,
      hintEn: String.raw`In (a), look for a derivative factor of the exponent $-x^2$ to simplify the integral by substitution before applying integration by parts. In (b), differentiate the logarithmic factor in integration by parts, then compare numerator and denominator degrees in the remaining rational integral.`,
      hintZh: String.raw`(a) 先寻找指数内层函数 $-x^2$ 的导数因子作换元降次，再实施分部积分；(b) 先将对数项选为求导因子作分部积分，再比较剩余有理分式的分子与分母次数以决定后续步骤。`,
      answerShortEn: String.raw`(a) $-(x^2 + 1)e^{-x^2} + C$; (b) $\frac{1}{4}$.`,
      answerShortZh: String.raw`(a) $-(x^2 + 1)e^{-x^2} + C$；(b) $\frac{1}{4}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine techniques in sequence—substitute $u = x^2$ before parts in (a), and follow parts with polynomial division (or a clever constant choice in $v$) in (b).</p>
      <ol>
        <li><strong>Part (a) — Substitution followed by parts:</strong> Write $2x^3 e^{-x^2}\,dx = x^2 e^{-x^2}(2x\,dx)$ and substitute $u = x^2$ ($du = 2x\,dx$) to obtain $\int u e^{-u}\,du$. Now apply integration by parts with $U = u$ ($U' = 1$) and $V' = e^{-u}$ ($V = -e^{-u}$):
        $$\int 2x^3 e^{-x^2}\,dx = \int u e^{-u}\,du = -u e^{-u} + \int e^{-u}\,du = -(u + 1)e^{-u} + C = -(x^2 + 1)e^{-x^2} + C.$$
        <em>Check:</em> $\frac{d}{dx}\bigl[-(x^2 + 1)e^{-x^2} + C\bigr] = -2x e^{-x^2} - (x^2 + 1)(-2x e^{-x^2}) = 2x^3 e^{-x^2}$.</li>
        <li><strong>Part (b) — Parts + division on $[0, 1]$:</strong> On $[0, 1]$, $1 + x \ge 1 > 0$. Apply Theorem 10.8 with $u(x) = \log(1 + x)$ ($u'(x) = \frac{1}{1 + x}$) and $v'(x) = x$ ($v(x) = \frac{x^2}{2}$):
        $$\int_0^1 x\log(1 + x)\,dx = \left[\frac{x^2}{2}\log(1 + x)\right]_0^1 - \frac{1}{2}\int_0^1 \frac{x^2}{1 + x}\,dx = \frac{1}{2}\log 2 - \frac{1}{2}\int_0^1 \frac{x^2}{1 + x}\,dx.$$
        Divide the improper fraction via $x^2 = (x^2 - 1) + 1 = (x + 1)(x - 1) + 1$:
        $$\int_0^1 \frac{x^2}{1 + x}\,dx = \int_0^1 \left(x - 1 + \frac{1}{1 + x}\right)\,dx = \left[\frac{x^2}{2} - x + \log(1 + x)\right]_0^1 = \frac{1}{2} - 1 + \log 2 = \log 2 - \frac{1}{2}.$$
        Substituting back cancels $\frac{1}{2}\log 2$ cleanly: $\frac{1}{2}\log 2 - \frac{1}{2}\left(\log 2 - \frac{1}{2}\right) = \frac{1}{4}$.<br/>
        <em>Fast alternative:</em> Choosing $v(x) = \frac{x^2 - 1}{2}$ (another valid antiderivative of $x$!) gives $\left[\frac{x^2 - 1}{2}\log(1 + x)\right]_0^1 - \int_0^1 \frac{x^2 - 1}{2(1 + x)}\,dx = 0 - \frac{1}{2}\int_0^1 (x - 1)\,dx = -\frac{1}{2}\left(-\frac{1}{2}\right) = \frac{1}{4}$!</li>
      </ol>
      <p><strong>Method Summary (2022–23 Examiner Feedback):</strong> Examiner Feedback noted surprise that many students botched $\int_0^1 x\log(1+x)\,dx$: whenever parts produces $\int \frac{x^2}{x + a}\,dx$, remember $\deg 2 \ge \deg 1$ requires polynomial division (or choosing $v(x) = \frac{x^2 - a^2}{2}$)!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 多技巧串联——(a) 拆出 $2x\,dx$ 先换元 $u = x^2$ 降阶再分部；(b) 分部积分后用平方差做整式除法（或巧取平移原函数 $v = \frac{x^2 - 1}{2}$ 直接约分！）。</p>
      <ol>
        <li><strong>(a) 先换元后分部：</strong> 将 $2x^3 e^{-x^2}\,dx$ 拆写为 $x^2 e^{-x^2}(2x\,dx)$，令 $u = x^2\ (du = 2x\,dx)$ 化为 $\int u e^{-u}\,du$；再取 $U = u\ (U' = 1),\ V' = e^{-u}\ (V = -e^{-u})$ 分部积分：
        $$\int 2x^3 e^{-x^2}\,dx = \int u e^{-u}\,du = -u e^{-u} + \int e^{-u}\,du = -(u + 1)e^{-u} + C = -(x^2 + 1)e^{-x^2} + C.$$
        <em>求导验算：</em> $\bigl[-(x^2 + 1)e^{-x^2}\bigr]' = -2x e^{-x^2} + 2x(x^2 + 1)e^{-x^2} = 2x^3 e^{-x^2}$。</li>
        <li><strong>(b) 定积分分部接假分式长除：</strong> 在 $[0, 1]$ 上取 $u(x) = \log(1 + x)\ \bigl(u' = \frac{1}{1+x}\bigr),\ v'(x) = x\ \bigl(v = \frac{x^2}{2}\bigr)$：
        $$\int_0^1 x\log(1 + x)\,dx = \left[\frac{x^2}{2}\log(1 + x)\right]_0^1 - \frac{1}{2}\int_0^1 \frac{x^2}{1 + x}\,dx = \frac{1}{2}\log 2 - \frac{1}{2}\int_0^1 \frac{x^2}{1 + x}\,dx.$$
        利用 $x^2 = (x^2 - 1) + 1 = (x + 1)(x - 1) + 1$ 做整式除法：
        $$\int_0^1 \frac{x^2}{1 + x}\,dx = \int_0^1 \left(x - 1 + \frac{1}{1 + x}\right)\,dx = \left[\frac{x^2}{2} - x + \log(1 + x)\right]_0^1 = \log 2 - \frac{1}{2}.$$
        代回得 $\frac{1}{2}\log 2 - \frac{1}{2}\left(\log 2 - \frac{1}{2}\right) = \frac{1}{4}$。<br/>
        <em>进阶简洁解法：</em> 选 $x$ 的平移原函数 $v(x) = \frac{x^2 - 1}{2}$，则边界项在 $0$ 和 $1$ 处全为 $0$，且 $v u' = \frac{x - 1}{2}$，一行得 $0 - \frac{1}{2}\int_0^1 (x - 1)\,dx = \frac{1}{4}$！</li>
      </ol>
      <p><strong>方法总结（2022–23 考官 Feedback）：</strong> 考官反馈对本题错误率偏高表示意外——分部积分一旦产生 $\int \frac{x^2}{1 + x}\,dx$，切记它是分子次数更高的<strong>假分式</strong>，必须先做整式除法！</p>`
    },
    {
      id: "mfc-ch10-q8",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2018–19 Exam · Section B (Part 3) Question 12(a)(ii) [4 marks]",
      sourceTagZh: "2018–19 真题 · Section B 第 12(a)(ii) 题 [4 分]（含重线性因式的部分分式积分）",
      questionEn: String.raw`<p>State the natural domain, determine the partial-fraction decomposition (verifying by recombination), and compute the indefinite integral from the 2018–19 examination paper:</p>
      $$\int \frac{x^2 + 1}{(x + 1)^2(x + 2)}\,dx \qquad \texttt{[4 marks]}$$`,
      questionZh: String.raw`<p>指明自然定义域，求出部分分式分解（并通分核验），进而计算 2018–19 学年期末真题中的不定积分：</p>
      $$\int \frac{x^2 + 1}{(x + 1)^2(x + 2)}\,dx \qquad \texttt{[4 分]}$$`,
      hintEn: String.raw`Compare numerator and denominator degrees first, then write the Section 10.4 partial-fraction template including every power up to multiplicity $2$ for the repeated linear factor; clear the denominator and combine root substitution with coefficient comparison.`,
      hintZh: String.raw`先比较分子与分母次数确认真分式，再按 10.4 节重线性因式规则写出包含各阶幂次的完整待定模板；清分母后结合代根法与同次幂系数比较法求解。`,
      answerShortEn: String.raw`$-\frac{4}{x + 1} + \frac{2}{(x + 1)^2} + \frac{5}{x + 2}$; $-4\log|x + 1| - \frac{2}{x + 1} + 5\log|x + 2| + C$ (on any interval in $\mathbb{R} \setminus \{-2, -1\}$).`,
      answerShortZh: String.raw`$-\frac{4}{x + 1} + \frac{2}{(x + 1)^2} + \frac{5}{x + 2}$；$-4\log|x + 1| - \frac{2}{x + 1} + 5\log|x + 2| + C$（在 $\mathbb{R} \setminus \{-2, -1\}$ 内的任一开区间上）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Include both powers $(x + 1)^{-1}$ and $(x + 1)^{-2}$ in the partial-fraction template, extract two coefficients by root substitution, and get the third by leading-coefficient comparison.</p>
      <ol>
        <li><strong>Domain &amp; template:</strong> Natural domain is $\mathbb{R} \setminus \{-2, -1\}$, and $\deg(x^2 + 1) = 2 < 3 = \deg Q$ (proper fraction). Set
        $$\frac{x^2 + 1}{(x + 1)^2(x + 2)} = \frac{A_1}{x + 1} + \frac{A_2}{(x + 1)^2} + \frac{B}{x + 2}.$$
        Clearing the denominator yields the polynomial identity on $\mathbb{R}$:
        $$x^2 + 1 = A_1(x + 1)(x + 2) + A_2(x + 2) + B(x + 1)^2.$$</li>
        <li><strong>Solving for $(A_1, A_2, B)$:</strong>
          <ul>
            <li>Set $x = -1$: $(-1)^2 + 1 = 0 + A_2(1) + 0 \implies A_2 = 2$.</li>
            <li>Set $x = -2$: $(-2)^2 + 1 = 0 + 0 + B(-1)^2 \implies B = 5$.</li>
            <li>Compare coefficients of $x^2$: $1 = A_1 + B \implies A_1 = 1 - 5 = -4$.</li>
          </ul>
        </li>
        <li><strong>Recombination check:</strong> $-4(x^2 + 3x + 2) + 2(x + 2) + 5(x^2 + 2x + 1) = (-4 + 5)x^2 + (-12 + 2 + 10)x + (-8 + 4 + 5) = x^2 + 1$.</li>
        <li><strong>Term-by-term integration (on any single interval in $\mathbb{R} \setminus \{-2, -1\}$):</strong> Remembering $\int \frac{2}{(x+1)^2}\,dx = -\frac{2}{x+1} + C$, we obtain
        $$\int \frac{x^2 + 1}{(x + 1)^2(x + 2)}\,dx = -4\log|x + 1| - \frac{2}{x + 1} + 5\log|x + 2| + C.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Hybridizing root substitution ($x = -1, -2$) with leading-term comparison ($x^2$-coefficient) avoids solving $3 \times 3$ simultaneous equations and cuts arithmetic errors to near zero.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 对二重根 $(x + 1)^2$ 写全一阶与二阶两项，结合“代根法 + 最高次系数对比法”十秒锁定三个系数，并注意 $(x+1)^{-2}$ 积分是负一次幂而非对数。</p>
      <ol>
        <li><strong>自然定义域与待定模板：</strong> 定义域为 $\mathbb{R} \setminus \{-2, -1\}$，且 $\deg 2 < \deg 3$ 为真分式。设
        $$\frac{x^2 + 1}{(x + 1)^2(x + 2)} = \frac{A_1}{x + 1} + \frac{A_2}{(x + 1)^2} + \frac{B}{x + 2},$$
        两边同乘分母得全 $\mathbb{R}$ 上的多项式恒等式：
        $$x^2 + 1 = A_1(x + 1)(x + 2) + A_2(x + 2) + B(x + 1)^2.$$</li>
        <li><strong>混合法求系数：</strong>
          <ul>
            <li>令 $x = -1$：$2 = A_2(1) \implies A_2 = 2$；</li>
            <li>令 $x = -2$：$5 = B(-1)^2 \implies B = 5$；</li>
            <li>比较 $x^2$ 项系数：$1 = A_1 + B \implies A_1 = 1 - 5 = -4$。</li>
          </ul>
        </li>
        <li><strong>通分验算：</strong> $-4(x^2 + 3x + 2) + 2(x + 2) + 5(x^2 + 2x + 1) = x^2 + (-12 + 2 + 10)x + (-8 + 4 + 5) = x^2 + 1$，完全吻合！</li>
        <li><strong>逐项积分（在避开 $-2, -1$ 的单个开区间上）：</strong> 注意 $\int \frac{2}{(x+1)^2}\,dx = -\frac{2}{x+1}$，得
        $$\int \frac{x^2 + 1}{(x + 1)^2(x + 2)}\,dx = -4\log|x + 1| - \frac{2}{x + 1} + 5\log|x + 2| + C.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 遇到重根部分分式时，先代重根与单根求出 $A_2, B$，再直接比最高次幂系数（或代 $x = 0$）求剩余系数，比暴力展开解三元线性方程组快三倍且不易算错。</p>`
    },
    {
      id: "mfc-ch10-q9",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice · Sec. 10.4 Improper Rational Division & Irreducible Quadratic (k = 2)",
      sourceTagZh: "改编强化题 · 10.4 节假分式长除与不可约二次配方（含非单位尺度 k = 2）",
      questionEn: String.raw`<p>Consider the rational function $f(x) = \dfrac{x^3 + 2x^2 + 3x + 3}{x^2 + 2x + 5}$.</p>
      <ol>
        <li>Verify that the denominator has no real roots, perform polynomial division, and find $\displaystyle\int f(x)\,dx$ on $\mathbb{R}$.</li>
        <li>Hence evaluate $\displaystyle\int_{-1}^1 \frac{x^3 + 2x^2 + 3x + 3}{x^2 + 2x + 5}\,dx$ exactly.</li>
      </ol>`,
      questionZh: String.raw`<p>考察有理函数 $f(x) = \dfrac{x^3 + 2x^2 + 3x + 3}{x^2 + 2x + 5}$：</p>
      <ol>
        <li>验证分母无实根，执行多项式长除法，并在 $\mathbb{R}$ 上求出不定积分 $\displaystyle\int f(x)\,dx$。</li>
        <li>由此精确计算定积分 $\displaystyle\int_{-1}^1 \frac{x^3 + 2x^2 + 3x + 3}{x^2 + 2x + 5}\,dx$。</li>
      </ol>`,
      hintEn: String.raw`Check the polynomial degrees first to decide whether long division is needed; then complete the square in the quadratic denominator and split the linear remainder into a multiple of the denominator's derivative plus a constant term, minding the scaling parameter $k$.`,
      hintZh: String.raw`先比较多项式次数判断是否需要先做长除法；再对二次分母配方，将余式拆分为分母导数的倍数项与常数项之和，求反正切项时注意尺度参数 $k$ 的影响。`,
      answerShortEn: String.raw`(1) $f(x) = x + \frac{-2x + 3}{x^2 + 2x + 5}$; $\frac{x^2}{2} - \log(x^2 + 2x + 5) + \frac{5}{2}\arctan\!\left(\frac{x + 1}{2}\right) + C$; (2) $\frac{5\pi}{8} - \log 2$.`,
      answerShortZh: String.raw`(1) $f(x) = x + \frac{-2x + 3}{x^2 + 2x + 5}$；$\frac{x^2}{2} - \log(x^2 + 2x + 5) + \frac{5}{2}\arctan\!\left(\frac{x + 1}{2}\right) + C$；(2) $\frac{5\pi}{8} - \log 2$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Apply Figure 10.1 end-to-end: check $b^2 - 4c < 0$, divide the degree-3 numerator by the degree-2 denominator, and split the linear remainder into a $q'/q$ logarithm and a scaled arctangent ($k = 2$).</p>
      <ol>
        <li><strong>Domain, division &amp; primitive:</strong> Completing the square gives $q(x) = x^2 + 2x + 5 = (x + 1)^2 + 4 \ge 4 > 0$ (discriminant $2^2 - 4(5) = -16 < 0$), so $f$ is continuous on all of $\mathbb{R}$. Dividing $P$ by $q$:
        $$x^3 + 2x^2 + 3x + 3 = x(x^2 + 2x + 5) + (-2x + 3) \implies f(x) = x + \frac{-2x + 3}{x^2 + 2x + 5}.$$
        Using $q'(x) = 2x + 2$, rewrite $-2x + 3 = -(2x + 2) + 5$:
        $$f(x) = x - \frac{2x + 2}{x^2 + 2x + 5} + \frac{5}{(x + 1)^2 + 2^2}.$$
        Integrating on $\mathbb{R}$ (with $k = 2$ in $\int \frac{dx}{(x+1)^2 + 2^2} = \frac{1}{2}\arctan\frac{x+1}{2} + C_0$) yields
        $$\int f(x)\,dx = \frac{x^2}{2} - \log(x^2 + 2x + 5) + \frac{5}{2}\arctan\!\left(\frac{x + 1}{2}\right) + C.$$</li>
        <li><strong>Definite evaluation on $[-1, 1]$:</strong> Since $f$ is continuous on $[-1, 1]$, Equation (10.1) gives
        $$\int_{-1}^1 f(x)\,dx = \left[\frac{x^2}{2} - \log(x^2 + 2x + 5) + \frac{5}{2}\arctan\!\left(\frac{x + 1}{2}\right)\right]_{-1}^1$$
        $$= \left(\frac{1}{2} - \log 8 + \frac{5}{2}\arctan 1\right) - \left(\frac{1}{2} - \log 4 + \frac{5}{2}\arctan 0\right) = -\log\frac{8}{4} + \frac{5}{2}\cdot\frac{\pi}{4} = \frac{5\pi}{8} - \log 2.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> When $q(x) = (x + b/2)^2 + k^2$ has $k \neq 1$, substituting $w = \frac{x + b/2}{k}$ produces an outer factor $\frac{1}{k}$ in front of $\arctan w$—never forget to divide by $k$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 完整演练图 10.1 七步流程——先做假分式除法分离一次商式 $x$，再配方 $(x + 1)^2 + 2^2$ 拆出对数项与尺度 $k = 2$ 的反正切项。</p>
      <ol>
        <li><strong>定义域、多项式除法与原函数：</strong> 配方得 $q(x) = x^2 + 2x + 5 = (x + 1)^2 + 4 \ge 4 > 0$（判别式 $-16 < 0$ 无实根），自然定义域为 $\mathbb{R}$。执行长除法：
        $$x^3 + 2x^2 + 3x + 3 = x(x^2 + 2x + 5) + (-2x + 3) \implies f(x) = x + \frac{-2x + 3}{x^2 + 2x + 5}.$$
        利用 $q'(x) = 2x + 2$ 拆分子 $-2x + 3 = -(2x + 2) + 5$：
        $$f(x) = x - \frac{2x + 2}{x^2 + 2x + 5} + \frac{5}{(x + 1)^2 + 2^2}.$$
        逐项积分（注意 $k = 2$ 时 $\int \frac{dx}{(x+1)^2+2^2} = \frac{1}{2}\arctan\frac{x+1}{2} + C_0$）：
        $$\int f(x)\,dx = \frac{x^2}{2} - \log(x^2 + 2x + 5) + \frac{5}{2}\arctan\!\left(\frac{x + 1}{2}\right) + C.$$</li>
        <li><strong>计算 $[-1, 1]$ 上的定积分：</strong> 因 $f$ 在 $[-1, 1]$ 连续，代入上下限（$\arctan 1 = \frac{\pi}{4},\ \arctan 0 = 0,\ \log 8 - \log 4 = \log 2$）：
        $$\int_{-1}^1 f(x)\,dx = \left(\frac{1}{2} - \log 8 + \frac{5\pi}{8}\right) - \left(\frac{1}{2} - \log 4 + 0\right) = \frac{5\pi}{8} - \log 2.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 讲义例 10.21 中碰巧 $k = 1$；实战遇到 $(x + b/2)^2 + k^2\ (k \neq 1)$ 时，务必牢记公式中的外侧系数 $\frac{1}{k}\arctan\left(\frac{x + b/2}{k}\right)$。</p>`
    },
    {
      id: "mfc-ch10-q10",
      type: "calc",
      difficulty: "hard",
      sourceTagEn: "2024–25 Exam · Question 3(d) [8 marks] (High-Weight Discriminator)",
      sourceTagZh: "2024–25 真题 · 第 3(d) 题 [8 分压轴小问]（对数分式分部积分与假分式拆解）",
      questionEn: String.raw`<p>State the natural domain of the integrand and compute the indefinite integral from the 2024–25 examination paper <em>(the original paper writes <code>ln</code> for $\log$)</em>:</p>
      $$\int x\log\frac{1 + x}{1 - x}\,dx \qquad \texttt{[8 marks]}$$`,
      questionZh: String.raw`<p>指明被积函数的自然定义域，并计算 2024–25 学年期末真题中的高分值不定积分<em>（原卷写作 <code>ln</code>，即本课程中的 $\log$）</em>：</p>
      $$\int x\log\frac{1 + x}{1 - x}\,dx \qquad \texttt{[8 分]}$$`,
      hintEn: String.raw`Determine the open interval where the logarithmic argument is strictly positive first; use logarithm laws to simplify before differentiating in integration by parts, then handle the resulting rational integral via the improper-fraction workflow.`,
      hintZh: String.raw`先由对数真数严格大于零确定连通开区间定义域；利用对数运算法则化简后再执行分部积分，并按假分式标准流程处理剩余的有理函数积分。`,
      answerShortEn: String.raw`Domain $(-1, 1)$; $\frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} + x + C$.`,
      answerShortZh: String.raw`自然定义域 $(-1, 1)$；$\frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} + x + C$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Restrict to $(-1, 1)$ where $1 + x > 0$ and $1 - x > 0$, split the log-ratio before differentiating in parts, and decompose the resulting rational integral cleanly.</p>
      <ol>
        <li><strong>Natural domain:</strong> We need $1 - x \neq 0$ and $\frac{1 + x}{1 - x} > 0 \iff (1 + x)(1 - x) > 0 \iff 1 - x^2 > 0 \iff -1 < x < 1$, which is a single connected open interval $I = (-1, 1)$.</li>
        <li><strong>Differentiating $u(x)$ cleanly:</strong> On $(-1, 1)$, both $1 + x > 0$ and $1 - x > 0$, so
        $$u(x) = \log\frac{1 + x}{1 - x} = \log(1 + x) - \log(1 - x) \implies u'(x) = \frac{1}{1 + x} - \frac{-1}{1 - x} = \frac{(1 - x) + (1 + x)}{1 - x^2} = \frac{2}{1 - x^2}.$$</li>
        <li><strong>Method 1 — Standard choice $v'(x) = x \implies v(x) = \frac{x^2}{2}$ + rational division:</strong>
        $$\int x\log\frac{1 + x}{1 - x}\,dx = \frac{x^2}{2}\log\frac{1 + x}{1 - x} - \int \frac{x^2}{2}\cdot\frac{2}{1 - x^2}\,dx = \frac{x^2}{2}\log\frac{1 + x}{1 - x} - \int \frac{x^2}{1 - x^2}\,dx.$$
        Since $\deg(x^2) = \deg(1 - x^2) = 2$ (improper rational fraction!), divide first and use partial fractions on $(-1, 1)$:
        $$\frac{x^2}{1 - x^2} = \frac{-(1 - x^2) + 1}{1 - x^2} = -1 + \frac{1}{1 - x^2} = -1 + \frac{1}{2}\left(\frac{1}{1 + x} + \frac{1}{1 - x}\right).$$
        Integrating on $(-1, 1)$ (watching $\int \frac{dx}{1 - x} = -\log(1 - x)$!) gives
        $$\int \frac{x^2}{1 - x^2}\,dx = -x + \frac{1}{2}\log(1 + x) - \frac{1}{2}\log(1 - x) = -x + \frac{1}{2}\log\frac{1 + x}{1 - x}.$$
        Subtracting yields the final answer:
        $$\int x\log\frac{1 + x}{1 - x}\,dx = \frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} + x + C.$$</li>
        <li><strong>Method 2 — Shifted antiderivative $v(x) = \frac{x^2 - 1}{2}$ (2-line shortcut!):</strong> Since $\left(\frac{x^2 - 1}{2}\right)' = x$, choosing $v(x) = \frac{x^2 - 1}{2}$ cancels $1 - x^2$ on the spot:
        $$\int x\log\frac{1 + x}{1 - x}\,dx = \frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} - \int \frac{x^2 - 1}{2}\cdot\frac{2}{1 - x^2}\,dx = \frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} - \int (-1)\,dx = \frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} + x + C.$$
        <em>Check:</em> Differentiating gives $x\log\frac{1+x}{1-x} + \frac{x^2 - 1}{2}\cdot\frac{2}{1 - x^2} + 1 = x\log\frac{1+x}{1-x} - 1 + 1 = x\log\frac{1+x}{1-x}$.</li>
      </ol>
      <p><strong>Method Summary (2024–25 Examiner Feedback &amp; Sign Pitfalls):</strong> Official 2024–25 Q3(d) feedback noted that most students saw integration by parts applied, yet lost marks to arithmetic mistakes in carrying the calculation out (and a few forgot $+ C$). Watch the three main sign traps behind those slips: $(- \log(1 - x))' = +\frac{1}{1 - x}$, $\int \frac{dx}{1 - x} = -\log|1 - x|$, and appending $+ C$—differentiating your final answer catches every single one!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先定连通开区间 $(-1, 1)$，拆对数求导得 $u'(x) = \frac{2}{1 - x^2}$，再通过整式除法（或巧选平移原函数 $v = \frac{x^2 - 1}{2}$）消去分母 $1 - x^2$。</p>
      <ol>
        <li><strong>自然定义域：</strong> 由 $1 - x \neq 0$ 且真数 $\frac{1 + x}{1 - x} > 0 \iff 1 - x^2 > 0$，得定义域为单个连通开区间 $I = (-1, 1)$。</li>
        <li><strong>利用对数性质稳求 $u'(x)$：</strong> 在 $(-1, 1)$ 上 $1 + x > 0$ 且 $1 - x > 0$，先拆后导最防错：
        $$u(x) = \log\frac{1 + x}{1 - x} = \log(1 + x) - \log(1 - x) \implies u'(x) = \frac{1}{1 + x} - \frac{-1}{1 - x} = \frac{2}{1 - x^2}.$$</li>
        <li><strong>解法一 —— 标准选法 $v(x) = \frac{x^2}{2}$ + 假分式拆解：</strong>
        $$\int x\log\frac{1 + x}{1 - x}\,dx = \frac{x^2}{2}\log\frac{1 + x}{1 - x} - \int \frac{x^2}{1 - x^2}\,dx.$$
        因 $\deg(x^2) = \deg(1 - x^2) = 2$ 属假分式，先做整式除法并部分分式拆解：
        $$\frac{x^2}{1 - x^2} = -1 + \frac{1}{1 - x^2} = -1 + \frac{1}{2}\left(\frac{1}{1 + x} + \frac{1}{1 - x}\right).$$
        积分（特别警惕 $\int \frac{dx}{1 - x} = -\log(1 - x)$ 自带负号！）得 $-x + \frac{1}{2}\log\frac{1 + x}{1 - x}$，代回相减即得：
        $$\int x\log\frac{1 + x}{1 - x}\,dx = \frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} + x + C.$$</li>
        <li><strong>解法二 —— 巧取平移原函数 $v(x) = \frac{x^2 - 1}{2}$（两行直达！）：</strong> 注意到 $\left(\frac{x^2 - 1}{2}\right)' = x$，令 $v(x) = \frac{x^2 - 1}{2}$ 可与 $u'(x) = \frac{2}{1 - x^2}$ 当场约分：
        $$\int x\log\frac{1 + x}{1 - x}\,dx = \frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} - \int \frac{x^2 - 1}{2}\cdot\frac{2}{1 - x^2}\,dx = \frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} - \int (-1)\,dx = \frac{x^2 - 1}{2}\log\frac{1 + x}{1 - x} + x + C.$$
        <em>求导验算：</em> $x\log\frac{1+x}{1-x} + \frac{x^2-1}{2}\cdot\frac{2}{1-x^2} + 1 = x\log\frac{1+x}{1-x} - 1 + 1 = x\log\frac{1+x}{1-x}$。</li>
      </ol>
      <p><strong>方法总结（2024–25 考官 Feedback 与符号防错）：</strong> 本题高达 8 分；2024–25 考官反馈指出多数考生看出了分部积分，却在化简计算中因算术失误丢分（另有少数人漏写常数项 $+ C$）。实战务必盯紧引发算术错误的三处陷阱：$(-\log(1-x))' = +\frac{1}{1-x}$、$\int \frac{dx}{1-x} = -\log(1-x)$ 两次负号翻转以及末尾 $+ C$——养成收笔求导验算的习惯即可稳锁全部分数！</p>`
    },
    {
      id: "mfc-ch10-q11",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2018–19 Exam · Section B Q12(a)(i) [4 marks] + Truncated Improper Extension",
      sourceTagZh: "2018–19 真题 · Section B 第 12(a)(i) 题 [4 分] 及阻尼振荡反常积分严格推广",
      questionEn: String.raw`<ol>
        <li><code>[2018–19 Exam, 4 marks]</code> Compute the indefinite integral $\displaystyle\int e^{ax}\cos bx\,dx$, where $a, b \in \mathbb{R}$ and $a^2 + b^2 \neq 0$ (be careful to ensure your argument covers $a = 0$ or $b = 0$ as well as $ab \neq 0$).</li>
        <li>Hence, for every real $s > 0$ and $b \in \mathbb{R}$, prove rigorously using truncated intervals $[0, R]$ and the Squeeze Theorem that
        $$\int_0^\infty e^{-sx}\cos(bx)\,dx = \frac{s}{s^2 + b^2}.$$</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li><code>[2018–19 真题, 4 分]</code> 设 $a, b \in \mathbb{R}$ 且满足 $a^2 + b^2 \neq 0$，求不定积分 $\displaystyle\int e^{ax}\cos bx\,dx$（注意推导须完整覆盖 $a = 0$ 或 $b = 0$ 的边界情形以及 $ab \neq 0$ 的一般情形）。</li>
        <li>由此，对任意实数 $s > 0$ 与 $b \in \mathbb{R}$，严格利用有限截断区间 $[0, R]$ 与夹逼定理证明反常积分公式：
        $$\int_0^\infty e^{-sx}\cos(bx)\,dx = \frac{s}{s^2 + b^2}.$$</li>
      </ol>`,
      hintEn: String.raw`In (1), handle the degenerate cases $a = 0$ and $b = 0$ separately before dividing by parameters in two same-direction applications of integration by parts. In (2), evaluate on $[0, R]$ using Part (1) with $a = -s < 0$, then bound the oscillating boundary term via $|\sin bR| \le 1$, $|\cos bR| \le 1$, the triangle inequality, and the Squeeze Theorem.`,
      hintZh: String.raw`第 (1) 问在执行两次同向分部积分并除以参数之前，先单独讨论 $a = 0$ 与 $b = 0$ 的退化情形以防除以零；第 (2) 问取 $a = -s < 0$ 在闭区间 $[0, R]$ 上代入第 (1) 问原函数，再利用 $|\sin bR| \le 1$、$|\cos bR| \le 1$ 与三角不等式放大振荡边界项并调用夹逼定理。`,
      answerShortEn: String.raw`(1) $\frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C$; (2) Truncating to $[0, R]$ gives $\frac{s + e^{-sR}(b\sin bR - s\cos bR)}{s^2 + b^2} \to \frac{s}{s^2 + b^2}$ as $R \to \infty$.`,
      answerShortZh: String.raw`(1) $\frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C$；(2) 在 $[0, R]$ 上积得 $\frac{s + e^{-sR}(b\sin bR - s\cos bR)}{s^2 + b^2}$，由夹逼定理令 $R \to \infty$ 收敛于 $\frac{s}{s^2 + b^2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Guard against hidden division by zero when $a = 0$ or $b = 0$ under $a^2 + b^2 \neq 0$, solve the cyclic parts equation for $ab \neq 0$, and bound the oscillating factor $|\pm s\cos bR + b\sin bR| \le s + |b|$ on $[0, R]$ via Squeeze.</p>
      <ol>
        <li><strong>Part (1) — Indefinite cyclic integral ($a^2 + b^2 \neq 0$):</strong>
          <ul>
            <li><em>Boundary cases:</em> If $a = 0$, then $b \neq 0$ and $\int \cos bx\,dx = \frac{1}{b}\sin bx + C$. If $b = 0$, then $a \neq 0$ and $\int e^{ax}\,dx = \frac{1}{a}e^{ax} + C$. Both match $\frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C$.</li>
            <li><em>General case ($a \neq 0$ and $b \neq 0$):</em> Let $I(x) = \int_0^x e^{at}\cos bt\,dt$. Applying Theorem 10.8 twice on $[0, x]$ with exponential antidifferentiation ($v' = e^{at} \implies v = \frac{1}{a}e^{at}$):
            $$I(x) = \left[\frac{1}{a}e^{at}\cos bt\right]_0^x + \frac{b}{a}\int_0^x e^{at}\sin bt\,dt = \frac{e^{ax}\cos bx - 1}{a} + \frac{b}{a}\left(\left[\frac{1}{a}e^{at}\sin bt\right]_0^x - \frac{b}{a}I(x)\right).$$
            Multiplying by $a^2 > 0$ and collecting $I(x)$ gives $(a^2 + b^2)I(x) = e^{ax}(a\cos bx + b\sin bx) - a$. Dividing by $a^2 + b^2 > 0$ shows $F(x) = \frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2}$ satisfies $F'(x) = e^{ax}\cos bx$ on $\mathbb{R}$, hence
            $$\int e^{ax}\cos bx\,dx = \frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C.$$</li>
          </ul>
        </li>
        <li><strong>Part (2) — Truncated improper integral for $s > 0$:</strong> Set $a = -s < 0$ (so $a^2 + b^2 = s^2 + b^2 \ge s^2 > 0$). For any finite $R > 0$, $e^{-sx}\cos(bx)$ is continuous on $[0, R]$, so Equation (10.1) with the primitive from Part (1) gives
        $$\int_0^R e^{-sx}\cos(bx)\,dx = \left[\frac{e^{-sx}(-s\cos bx + b\sin bx)}{s^2 + b^2}\right]_0^R = \frac{e^{-sR}(b\sin bR - s\cos bR)}{s^2 + b^2} - \frac{1\cdot(-s + 0)}{s^2 + b^2}.$$
        Using $|\sin bR| \le 1$, $|\cos bR| \le 1$, and the triangle inequality, for all $R > 0$:
        $$0 \le \bigl|e^{-sR}(b\sin bR - s\cos bR)\bigr| \le (|b| + s)e^{-sR}.$$
        Since $s > 0$, $\lim_{R\to\infty}(|b| + s)e^{-sR} = 0$. By the Squeeze Theorem, $\lim_{R\to\infty} e^{-sR}(b\sin bR - s\cos bR) = 0$ (note L'Hôpital's Rule would <em>not</em> work here because $\sin bR$ and $\cos bR$ oscillate!). Hence
        $$\int_0^\infty e^{-sx}\cos(bx)\,dx := \lim_{R\to\infty}\int_0^R e^{-sx}\cos(bx)\,dx = 0 + \frac{s}{s^2 + b^2} = \frac{s}{s^2 + b^2}. \quad \square$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Always check parameter edge cases ($a = 0$ or $b = 0$) before dividing by parameters, and use the Squeeze Theorem—never L'Hôpital—when a decaying exponential $e^{-sR}$ multiplies bounded oscillating factors $\sin bR, \cos bR$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在 $a^2 + b^2 \neq 0$ 条件下先单独检验 $a = 0$ 与 $b = 0$ 避免除以零漏洞；第 (2) 问在 $[0, R]$ 上代值后，针对振荡边界项必须用<strong>夹逼定理</strong>而非洛必达法则求极限！</p>
      <ol>
        <li><strong>第 (1) 问 —— 循环分部积分（$a^2 + b^2 \neq 0$）：</strong>
          <ul>
            <li><em>退化情形核验：</em> 若 $a = 0$（则 $b \neq 0$），$\int \cos bx\,dx = \frac{1}{b}\sin bx + C$；若 $b = 0$（则 $a \neq 0$），$\int e^{ax}\,dx = \frac{1}{a}e^{ax} + C$，均符合通式 $\frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C$。</li>
            <li><em>一般情形（$a \neq 0$ 且 $b \neq 0$）：</em> 记 $I(x) = \int_0^x e^{at}\cos bt\,dt$，在 $[0, x]$ 上连续两次对 $e^{at}$ 积分、对三角因子求导（定理 10.8）：
            $$I(x) = \left[\frac{1}{a}e^{at}\cos bt\right]_0^x + \frac{b}{a}\int_0^x e^{at}\sin bt\,dt = \frac{e^{ax}\cos bx - 1}{a} + \frac{b}{a}\left(\frac{e^{ax}\sin bx}{a} - \frac{b}{a}I(x)\right).$$
            两边同乘 $a^2 > 0$ 并移项得 $(a^2 + b^2)I(x) = e^{ax}(a\cos bx + b\sin bx) - a$。同除以 $a^2 + b^2 > 0$ 并归并常数，即得 $\int e^{ax}\cos bx\,dx = \frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C$。</li>
          </ul>
        </li>
        <li><strong>第 (2) 问 —— 截断反常积分与夹逼定理（$s > 0$）：</strong> 取 $a = -s < 0$，则 $s^2 + b^2 \ge s^2 > 0$。对任意有限 $R > 0$，在闭区间 $[0, R]$ 上套用第 (1) 问原函数与式 (10.1)：
        $$\int_0^R e^{-sx}\cos(bx)\,dx = \left[\frac{e^{-sx}(-s\cos bx + b\sin bx)}{s^2 + b^2}\right]_0^R = \frac{s}{s^2 + b^2} + \frac{e^{-sR}(b\sin bR - s\cos bR)}{s^2 + b^2}.$$
        利用三角不等式及 $|\sin bR| \le 1,\ |\cos bR| \le 1$，对一切 $R > 0$ 有
        $$0 \le \bigl|e^{-sR}(b\sin bR - s\cos bR)\bigr| \le (|b| + s)e^{-sR}.$$
        因 $s > 0$，$\lim_{R\to\infty}(|b| + s)e^{-sR} = 0$，由夹逼定理得分子第二项极限为 $0$（注意此处分子振荡，不能用洛必达法则！）。故 $\int_0^\infty e^{-sx}\cos(bx)\,dx := \lim_{R\to\infty}\int_0^R e^{-sx}\cos(bx)\,dx = 0 + \frac{s}{s^2 + b^2} = \frac{s}{s^2 + b^2}$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 含参证明题但凡需要除以参数 $a$，第一步必先单独验证 $a = 0$；面对“衰减指数 $\times$ 有界三角振荡”的边界极限，三角不等式配夹逼定理是唯一无懈可击的标准证法。</p>`
    },
    {
      id: "mfc-ch10-q12",
      type: "mcq",
      difficulty: "hard",
      sourceTagEn: "Comprehensive Synthesis · Sec. 10.1–10.4 Hypotheses, Poles & Removable Points",
      sourceTagZh: "全章综合辨析题 · 10.1–10.4 节换元单射性、跨极点禁令、可去间断与原函数存在性",
      questionEn: String.raw`<p>Examine the following four mathematical claims concerning integration methods and hypotheses:</p>
      <ul>
        <li><strong>(I)</strong> Applying Theorem 10.2 with $u = x^2$ ($du = 2x\,dx$) to $\displaystyle\int_{-1}^1 2x\cos(x^2)\,dx$ legally yields $\displaystyle\int_1^1 \cos u\,du = 0$, even though $x \mapsto x^2$ is not injective on $[-1, 1]$.</li>
        <li><strong>(II)</strong> Because $\frac{d}{dx}\left(-\frac{1}{x - 1}\right) = \frac{1}{(x - 1)^2}$ for all $x \neq 1$, Newton–Leibniz gives $\displaystyle\int_0^2 \frac{1}{(x - 1)^2}\,dx = \left[-\frac{1}{x - 1}\right]_0^2 = -1 - 1 = -2$.</li>
        <li><strong>(III)</strong> Let $f(x) = \frac{x^2 - 1}{x - 1}$ on $\mathbb{R} \setminus \{1\}$. Although $1 \notin \operatorname{dom}(f)$, both one-sided improper integrals $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon} f(x)\,dx$ and $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2 f(x)\,dx$ converge and sum to $4$.</li>
        <li><strong>(IV)</strong> Every continuous function $h : [0, 1] \to \mathbb{R}$ possesses an antiderivative on $(0, 1)$ that can be written as an elementary formula.</li>
      </ul>
      <p>Which of the four claims are <strong>TRUE</strong>?</p>
      <ul>
        <li><strong>(A)</strong> Only (I), (II), and (III)</li>
        <li><strong>(B)</strong> Only (I) and (III)</li>
        <li><strong>(C)</strong> Only (III) and (IV)</li>
        <li><strong>(D)</strong> Only (I), (III), and (IV)</li>
      </ul>`,
      questionZh: String.raw`<p>审视以下四条关于积分方法与定理前提的数学断言：</p>
      <ul>
        <li><strong>(I)</strong> 对 $\displaystyle\int_{-1}^1 2x\cos(x^2)\,dx$ 应用定理 10.2 令 $u = x^2\ (du = 2x\,dx)$，尽管 $x \mapsto x^2$ 在 $[-1, 1]$ 上非单射，仍可完全合法地得出 $\displaystyle\int_1^1 \cos u\,du = 0$。</li>
        <li><strong>(II)</strong> 因为对一切 $x \neq 1$ 均有 $\frac{d}{dx}\left(-\frac{1}{x - 1}\right) = \frac{1}{(x - 1)^2}$，由牛顿–莱布尼茨公式可得 $\displaystyle\int_0^2 \frac{1}{(x - 1)^2}\,dx = \left[-\frac{1}{x - 1}\right]_0^2 = -1 - 1 = -2$。</li>
        <li><strong>(III)</strong> 设 $f(x) = \frac{x^2 - 1}{x - 1}$ 定义在 $\mathbb{R} \setminus \{1\}$ 上。尽管 $1 \notin \operatorname{dom}(f)$，两个单侧反常积分 $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon} f(x)\,dx$ 与 $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2 f(x)\,dx$ 均收敛，且二者之和等于 $4$。</li>
        <li><strong>(IV)</strong> 闭区间 $[0, 1]$ 上的每一个连续函数 $h : [0, 1] \to \mathbb{R}$ 在 $(0, 1)$ 上都存在可用初等函数表出的原函数。</li>
      </ul>
      <p>以上四条断言中，<strong>全部正确</strong>的组合是哪一项？</p>
      <ul>
        <li><strong>(A)</strong> 仅 (I)、(II)、(III)</li>
        <li><strong>(B)</strong> 仅 (I) 与 (III)</li>
        <li><strong>(C)</strong> 仅 (III) 与 (IV)</li>
        <li><strong>(D)</strong> 仅 (I)、(III)、(IV)</li>
      </ul>`,
      hintEn: String.raw`Check each claim against the exact hypotheses of Theorem 10.2 (substitution), Equation (10.1) (closed-interval continuity in FTC Part II), Definition 9.17 (one-sided improper limits around an interior point), and the scope difference between Theorem 9.1 (existence of an antiderivative) and Theorem 10.22 (elementary primitives of rational functions).`,
      hintZh: String.raw`逐条核对定理 10.2（换元定理的前提条件）、式 (10.1)（牛顿–莱布尼茨公式的闭区间连续前提）、定义 9.17（内点两侧单侧反常积分极限），以及定理 9.1（原函数存在性）与定理 10.22（有理函数初等原函数存在性）的适用范围差异。`,
      answerShortEn: String.raw`(B) Only (I) and (III).`,
      answerShortZh: String.raw`(B) 仅 (I) 与 (III)。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Separate valid theorem applications ((I) and (III)) from illegal pole-crossing ((II)) and the false conflation of FTC Part I with elementary integrability ((IV)).</p>
      <ol>
        <li><strong>Claim (I) is TRUE:</strong> $g(x) = x^2 \in C^1(\mathbb{R})$ and $f(u) = \cos u$ is continuous on $\mathbb{R}$. Theorem 10.2 requires no injectivity of $g$, so $\int_{-1}^1 \cos(x^2)\cdot 2x\,dx = \int_{g(-1)}^{g(1)} \cos u\,du = \int_1^1 \cos u\,du = 0$ (also matching $[\sin(x^2)]_{-1}^1 = \sin 1 - \sin 1 = 0$).</li>
        <li><strong>Claim (II) is FALSE:</strong> $\frac{1}{(x-1)^2} > 0$ has a non-removable pole at $x = 1 \in (0, 2)$ where continuity fails; Equation (10.1) cannot cross $x = 1$, and both improper pieces $\int_0^{1-\varepsilon}\frac{dx}{(x-1)^2} = \frac{1}{\varepsilon} - 1 \to +\infty$ and $\int_{1+\varepsilon}^2\frac{dx}{(x-1)^2} = \frac{1}{\varepsilon} - 1 \to +\infty$ diverge (getting $-2 < 0$ from a positive integrand is absurd!).</li>
        <li><strong>Claim (III) is TRUE:</strong> As proved in Exercise 10.25(3), for $x \neq 1$, $f(x) = x + 1$, giving $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon}(x + 1)\,dx = \frac{3}{2}$ and $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2(x + 1)\,dx = \frac{5}{2}$, which both converge finitely and sum to $\frac{3}{2} + \frac{5}{2} = 4$.</li>
        <li><strong>Claim (IV) is FALSE:</strong> Continuity on $[0, 1]$ guarantees that an antiderivative $F(x) = \int_0^x h(t)\,dt$ <em>exists</em> on $(0, 1)$ by FTC Part I (Theorem 9.1), and Theorem 10.22 guarantees elementary primitives for <em>rational</em> functions, NOT all continuous functions—for example, $h(x) = e^{-x^2}$ is continuous on $[0, 1]$ yet has no elementary antiderivative (Chapter 12, Example 12.1). Hence <strong>(B)</strong> is correct.</li>
      </ol>
      <p><strong>Method Summary:</strong> Mastering Chapter 10 means knowing both <em>how</em> to compute primitives and <em>when</em> theorems apply: Theorem 10.2 needs $C^1$ and continuity (not injectivity), FTC Part II forbids interior poles, and Theorem 10.22 is special to rational functions.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 精准把握四大边界——换元无需单射（I 真）、跨极点严禁代值（II 假）、有界可去间断单侧积分收敛（III 真）、连续必有原函数但未必有初等原函数（IV 假）。</p>
      <ol>
        <li><strong>(I) 正确：</strong> 取 $g(x) = x^2 \in C^1(\mathbb{R})$ 及连续外层 $\cos u$，定理 10.2 不要求 $g$ 单射，直接得 $\int_{-1}^1 2x\cos(x^2)\,dx = \int_1^1 \cos u\,du = 0$（与 $[\sin(x^2)]_{-1}^1 = 0$ 一致）。</li>
        <li><strong>(II) 错误：</strong> $\frac{1}{(x-1)^2} > 0$ 在内部点 $x = 1$ 无界发散，违反式 (10.1) 连续性前提；两段单侧积分均为 $\frac{1}{\varepsilon} - 1 \to +\infty$ 发散（正函数算出 $-2$ 一眼假！）。</li>
        <li><strong>(III) 正确：</strong> 由讲义习题 10.25(3)，$x \neq 1$ 时 $f(x) = x + 1$，左段极限为 $\frac{3}{2}$，右段极限为 $\frac{5}{2}$，均收敛且相加等于 $4$。</li>
        <li><strong>(IV) 错误：</strong> 连续性由 FTC Part I 保证在 $(0, 1)$ 上<em>存在</em>原函数 $\int_0^x h(t)\,dt$，但定理 10.22 仅保证<em>有理函数</em>必有初等原函数；例如连续函数 $h(x) = e^{-x^2}$ 在 $(0, 1)$ 上就没有初等原函数（第 12 章例 12.1）。故选 <strong>(B)</strong>。</li>
      </ol>
      <p><strong>方法总结：</strong> 第 10 章既考“算得准”也考“判得准”——牢记定理 10.2 不要求单射、式 (10.1) 严禁跨极点、定理 10.22 专属于有理函数（完美衔接第 12 章）。</p>`
    }
  ]
};

/* Course: mfc | ch9_ftc_improper.js — Week 3 (Sections 9.1–9.3, Lecture Notes pp. 98–107 / PDF pp. 104–113 & Week 3 Seminar 2) */
CourseHub.data("mfc").ch9 = {
  id: "ch9",
  number: "Chapter 9 · Week 3",
  titleEn: "The Fundamental Theorem of Calculus and Improper Integrals",
  titleZh: "第 9 章：微积分基本定理（FTC）与反常积分",
  subtitleEn: "Accumulation functions and Lipschitz continuity, FTC Part I and variable-limit Chain Rule differentiation, antiderivatives and the Newton–Leibniz formula (FTC Part II), jump-corner vs single-point-spike counterexamples, and improper integrals as limits with dual power thresholds.",
  subtitleZh: "变上限累积函数及其 Lipschitz 连续性、微积分基本定理第一部分（FTC I）与复合变限链式法则、原函数与牛顿–莱布尼茨公式（FTC II）、跳跃尖点与单点脉冲双反例，以及反常积分极限定义与无穷远/零点双幂阈值。",
  examWeight: "核心必考枢纽章（微积分互逆桥梁、变限积分求导与反常积分收敛判别）· Week 3 Seminar 2 核心重点",
  keyTakeaways: [
    {
      en: String.raw`For any Riemann integrable $f \in \mathcal{R}([a, b])$, the accumulation function $F(x) = \int_a^x f(t)\,dt$ is Lipschitz continuous on $[a, b]$ ($|F(x + h) - F(x)| \le M|h|$). If $f$ is continuous on $[a, b]$, FTC Part I (Theorem 9.1) upgrades $F$ to be differentiable on $(a, b)$ with $F'(x) = f(x)$, and the Chain Rule gives $\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = f(\beta(x))\beta'(x) - f(\alpha(x))\alpha'(x)$.`,
      zh: String.raw`对任意黎曼可积函数 $f \in \mathcal{R}([a, b])$，变上限累积函数 $F(x) = \int_a^x f(t)\,dt$ 在 $[a, b]$ 上满足 Lipschitz 连续性（$|F(x + h) - F(x)| \le M|h|$）。若进一步假设 $f$ 在 $[a, b]$ 上连续，则 FTC 第一部分（定理 9.1）保证 $F$ 在开区间 $(a, b)$ 上可导且 $F'(x) = f(x)$，配合链式法则得 $\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = f(\beta(x))\beta'(x) - f(\alpha(x))\alpha'(x)$。`
    },
    {
      en: String.raw`FTC Part II / Newton–Leibniz Formula (Theorem 9.3): if $f$ is continuous on $[a, b]$ and $G$ is continuous on $[a, b]$, differentiable on $(a, b)$ with $G'(x) = f(x)$, then $\int_a^b f(x)\,dx = [G(x)]_a^b = G(b) - G(a)$. Always distinguish the indefinite integral $\int f(x)\,dx = G(x) + C$ (a family of functions) from the definite integral $\int_a^b f(x)\,dx$ (a real number).`,
      zh: String.raw`FTC 第二部分 / 牛顿–莱布尼茨公式（定理 9.3）：若 $f$ 在 $[a, b]$ 上连续，$G$ 在 $[a, b]$ 上连续、在 $(a, b)$ 上可导且满足 $G'(x) = f(x)$，则 $\int_a^b f(x)\,dx = [G(x)]_a^b = G(b) - G(a)$。务必严格区分不定积分 $\int f(x)\,dx = G(x) + C$（原函数族）与定积分 $\int_a^b f(x)\,dx$（确定的实数）。`
    },
    {
      en: String.raw`Continuity in FTC is not optional (Examples 9.6 & 9.7): a jump discontinuity $f(x) = \operatorname{sgn}(x)$ produces $F(x) = |x|$, which has a corner and is not differentiable at $0$; a single-point spike ($f(0) = 100$, $f(x) = 1$ for $x \neq 0$) leaves $F(x) = x$ differentiable everywhere, yet $F'(0) = 1 \neq 100 = f(0)$!`,
      zh: String.raw`FTC 的连续性前提不可删去（例 9.6 与例 9.7）：跳跃间断函数 $f(x) = \operatorname{sgn}(x)$ 的累积函数 $F(x) = |x|$ 在 $0$ 处折出尖角而不可导；可去单点脉冲（$f(0) = 100$，$x \neq 0$ 时 $f(x) = 1$）的累积函数 $F(x) = x$ 在 $0$ 处仍然可导，但导数值 $F'(0) = 1 \neq 100 = f(0)$！`
    },
    {
      en: String.raw`Improper integrals on unbounded intervals or at singularities are defined strictly as limits of proper Riemann integrals (e.g. $\int_a^\infty f(x)\,dx := \lim_{R\to\infty}\int_a^R f(x)\,dx$ and $\int_a^b f(x)\,dx := \lim_{\varepsilon\to 0^+}\int_{a+\varepsilon}^b f(x)\,dx$). Doubly infinite integrals $\int_{-\infty}^\infty f$ and interior singularities $c \in (a, b)$ converge only when both sides converge independently—symmetric Cauchy principal value cancellation is invalid.`,
      zh: String.raw`无穷区间反常积分与无界瑕积分均严格定义为截断常义黎曼积分的极限（如 $\int_a^\infty f(x)\,dx := \lim_{R\to\infty}\int_a^R f(x)\,dx$ 与 $\int_a^b f(x)\,dx := \lim_{\varepsilon\to 0^+}\int_{a+\varepsilon}^b f(x)\,dx$）。全实轴 $\int_{-\infty}^\infty f$ 与内部奇点 $c \in (a, b)$ 必须拆为两段各自独立收敛，严禁用对称极限（柯西主值）抵消发散项。`
    },
    {
      en: String.raw`Dual Power-Threshold Reversal (Equations 9.4 & 9.6): $\int_1^\infty x^{-p}\,dx$ converges if and only if $p > 1$ (value $\frac{1}{p - 1}$, needing fast decay at infinity), whereas $\int_0^1 x^{-p}\,dx$ converges if and only if $p < 1$ (value $\frac{1}{1 - p}$, needing a mild blow-up near zero); the borderline case $p = 1$ ($\frac{1}{x} \mapsto \log x$) diverges at both ends.`,
      zh: String.raw`幂函数反常积分的双阈值反转定律（式 9.4 与式 9.6）：无穷远尾部 $\int_1^\infty x^{-p}\,dx$ 收敛当且仅当 $p > 1$（值为 $\frac{1}{p - 1}$，需衰减够快），而零点奇性 $\int_0^1 x^{-p}\,dx$ 收敛当且仅当 $p < 1$（值为 $\frac{1}{1 - p}$，需爆炸够缓）；分界指数 $p = 1$（对数型 $\frac{1}{x}$）在两端均发散。`
    }
  ],
  sections: [
    {
      id: "9.1",
      titleEn: "9.1 Accumulation Functions and the Fundamental Theorem of Calculus, Part I",
      titleZh: "9.1 变上限累积函数与微积分基本定理第一部分",
      intuition: {
        en: String.raw`<p>Imagine sliding a vertical curtain rightward from a fixed left wall $a$ to a moving position $x$ underneath a curve $y = f(t)$ (Lecture Notes Figure 9.1, p. 99). For each position $x \in [a, b]$, the signed area swept out so far defines a new function $F(x) = \int_a^x f(t)\,dt$, called the <strong>accumulation function</strong> (变上限累积函数). When you nudge the curtain slightly from $x$ to $x + h$, the newly added strip $\int_x^{x+h} f(t)\,dt$ has width $h$ and height close to $f(x)$, so its area divided by $h$ should approach $f(x)$.</p>
        <p><strong>Predict before reading further:</strong> What minimum assumption on $f$ already makes $F(x)$ continuous without jumps, and what extra assumption is needed so that the average strip height $\frac{F(x+h)-F(x)}{h}$ converges to $f(x)$? As we will see right below, mere Riemann integrability of $f$ forces $F$ to be Lipschitz continuous, whereas continuity of $f$ at $x$ unlocks exact differentiability $F'(x) = f(x)$ and connects Chapter 8's Darboux sums back to Chapter 4's derivatives.</p>`,
        zh: String.raw`<p>想象在曲线 $y = f(t)$ 下方，将一道竖直挡板从固定左端点 $a$ 平滑推向可变位置 $x$（讲义第 99 页图 9.1）。对每个位置 $x \in [a, b]$，挡板扫过的有向面积就定义了一个关于右端点的新函数 $F(x) = \int_a^x f(t)\,dt$，称为<strong>变上限累积函数（accumulation function）</strong>。当挡板再微移一小段至 $x + h$ 时，新增窄条面积 $\int_x^{x+h} f(t)\,dt$ 的宽度为 $h$、高度近似为 $f(x)$，因此窄条面积除以宽度 $h$ 理应逼近瞬时高度 $f(x)$。</p>
        <p><strong>先预测再往下读：</strong> 仅假设 $f$ 黎曼可积时，$F(x)$ 会出现跳跃间断吗？要让平均高度 $\frac{F(x+h)-F(x)}{h}$ 精确收敛到 $f(x)$，又必须补充什么条件？下文将揭示：单凭 $f$ 可积（有界）就足以保证 $F$ 满足 Lipschitz 连续性，而补充 $f$ 的连续性则能进一步推出 $F'(x) = f(x)$，正式架起第 8 章黎曼积分与第 4 章导数之间的桥梁。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Accumulation Function (Eq. 9.1), Lipschitz Continuity, Theorem 9.1 (FTC Part I, pp. 98–99) & Variable-Bounds Chain Rule",
          labelZh: "累积函数（式 9.1）、Lipschitz 连续性、定理 9.1（微积分基本定理第一部分，第 98–99 页）与复合变限链式法则",
          contentEn: String.raw`<p>For $f \in \mathcal{R}([a, b])$ and $x \in [a, b]$, Lecture Notes Section 9.1 (p. 98, Eq. 9.1) defines the accumulated integral from base point $a$ to moving upper limit $x$ by</p>
          $$F(x) = \int_a^x f(t)\,dt, \tag{9.1}$$
          <p>where $t$ is a dummy integration variable and $x$ is the genuine input variable of $F$ (with $F(a) = \int_a^a f(t)\,dt = 0$ by Eq. 8.3).</p>
          <ul>
            <li><strong>Lipschitz Continuity for Every Integrable $f$ (cf. 2019–20 Q11(b)(i)):</strong> Every $f \in \mathcal{R}([a, b])$ is bounded by Definition 8.4, say $|f(t)| \le M$ on $[a, b]$. By interval additivity and the oriented absolute bound Eq. (8.4) (pp. 95–96), every $x, x + h \in [a, b]$ satisfies $|F(x + h) - F(x)| = \left|\int_x^{x+h} f(t)\,dt\right| \le M|h|$, which forces $F$ to be continuous on $[a, b]$ even when $f$ has discontinuities!</li>
            <li><strong>Theorem 9.1 (Fundamental Theorem of Calculus, Part I — Notes pp. 98–99):</strong> Let $f : [a, b] \to \mathbb{R}$ be continuous, and define $F(x) = \int_a^x f(t)\,dt$. Then $F$ is differentiable at every $x \in (a, b)$ and $F'(x) = f(x)$. For instance (p. 99), since $t \mapsto t^2$ is continuous, $\frac{d}{dx}\int_0^x t^2\,dt = x^2$ immediately without evaluating the integral first; the same local proof shows $F'(c) = f(c)$ at any interior point $c \in (a, b)$ where $f \in \mathcal{R}([a, b])$ is continuous.</li>
            <li><strong>Extension — Variable Upper and Lower Bounds via Chain Rule (cf. 2018–19 Q11(b)):</strong> Let $f$ be continuous on an open interval $I$, and let $\alpha, \beta : J \to I$ be differentiable on $J$. Differentiating the composite accumulation difference with respect to $x \in J$ gives:</li>
          </ul>
          $$\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = f\bigl(\beta(x)\bigr)\beta'(x) - f\bigl(\alpha(x)\bigr)\alpha'(x).$$
          <p>This identity shows that each moving limit contributes the integrand evaluated at that limit multiplied by the limit's own derivative, with a minus sign for the lower limit.</p>`,
          contentZh: String.raw`<p>设 $f \in \mathcal{R}([a, b])$，对任意 $x \in [a, b]$，讲义 9.1 节（第 98 页式 9.1）定义从基点 $a$ 到变动上限 $x$ 的累积积分为</p>
          $$F(x) = \int_a^x f(t)\,dt, \tag{9.1}$$
          <p>其中 $t$ 是积分哑变量，$x$ 才是函数 $F$ 的自变量（由第 95 页定向约定式 8.3 知 $F(a) = \int_a^a f(t)\,dt = 0$）。</p>
          <ul>
            <li><strong>任意可积函数的 Lipschitz 连续性（对标 2019–20 真题 Q11(b)(i)）：</strong> 由定义 8.4 知任意 $f \in \mathcal{R}([a, b])$ 必有界，设在 $[a, b]$ 上 $|f(t)| \le M$。结合区间可加性与绝对值积分估计式 (8.4)（第 95–96 页），对任意 $x, x + h \in [a, b]$ 恒有 $|F(x + h) - F(x)| = \left|\int_x^{x+h} f(t)\,dt\right| \le M|h|$，这意味着即便 $f$ 有间断点，累积函数 $F$ 在 $[a, b]$ 上也必然连续！</li>
            <li><strong>定理 9.1（微积分基本定理第一部分 FTC Part I —— 讲义第 98–99 页）：</strong> 设 $f : [a, b] \to \mathbb{R}$ 连续，定义 $F(x) = \int_a^x f(t)\,dt$，则 $F$ 在开区间 $(a, b)$ 内每一点可导且满足 $F'(x) = f(x)$。例如（第 99 页），由 $t \mapsto t^2$ 连续，无需先算积分即可直接写出 $\frac{d}{dx}\int_0^x t^2\,dt = x^2$；同一局部证明也表明，只要 $f \in \mathcal{R}([a, b])$ 在某内点 $c \in (a, b)$ 处连续，就有 $F'(c) = f(c)$。</li>
            <li><strong>链式法则推广 —— 复合变上下限求导公式（对标 2018–19 真题 Q11(b)）：</strong> 设 $f$ 在开区间 $I$ 上连续，$\alpha, \beta : J \to I$ 在区间 $J$ 上可导，则对 $x \in J$ 求导可得：</li>
          </ul>
          $$\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = f\bigl(\beta(x)\bigr)\beta'(x) - f\bigl(\alpha(x)\bigr)\alpha'(x).$$
          <p>上述公式表明：上下限各自的贡献等于将限函数代入被积函数后再乘以限函数自身的导数，且下限项前必须带负号。</p>`,
          noteEn: String.raw`<p><strong>Why It Is Needed &amp; Common Pitfalls:</strong> Theorem 9.1 guarantees that <em>every</em> continuous function possesses an antiderivative—even functions like $e^{-t^2}$ or $e^{t^2}$ whose antiderivatives cannot be written in elementary closed form (previewing Section 12.1 and 2023–24 Q3(b)). Avoid three classic mistakes: (1) never reuse $x$ as the dummy variable inside $\int_a^x f(x)\,dx$; (2) never forget the inner derivative $\beta'(x)$ when the upper limit is a composite expression like $x^2$; and (3) never omit the minus sign when differentiating a variable <em>lower</em> limit $\int_{\alpha(x)}^C f(t)\,dt = -\int_C^{\alpha(x)} f(t)\,dt$. <em>(Page-citation note: Lecture Notes printed pp. 98–107 correspond to PDF viewer pages 104–113 via $\text{PDF page} = \text{Printed page} + 6$.)</em></p>`,
          noteZh: String.raw`<p><strong>理论价值与三大高频易错点：</strong> 定理 9.1 从理论上保证了<em>任何</em>连续函数都存在原函数——哪怕像 $e^{-t^2}$ 或 $e^{t^2}$ 这样无法写出初等原函数解析式的函数也不例外（直接铺垫 12.1 节与 2023–24 真题 Q3(b)）。动笔时严防三类失误：① 切勿混用自变量与哑变量写成 $\int_a^x f(x)\,dx$；② 当上限是复合函数（如 $x^2$）时切勿漏乘内层导数 $\beta'(x)$；③ 变量位于积分<em>下限</em> $\int_{\alpha(x)}^C f(t)\,dt$ 时切勿漏掉翻转上下限产生的负号。<em>（页码对照提示：本章讲义印刷页码第 98–107 页对应完整版 PDF 阅读器第 104–113 页，即 $\text{PDF 页码} = \text{印刷页码} + 6$。）</em></p>`,
          proofEn: String.raw`<p><strong>1. Proof of Lipschitz Continuity of $F$ for Any $f \in \mathcal{R}([a, b])$ (2019–20 Q11(b)(i)):</strong></p>
          <ol>
            <li><strong>Boundedness of integrable functions (Definition 8.4):</strong> Since $f \in \mathcal{R}([a, b])$, $f$ is bounded on $[a, b]$, so there exists $M > 0$ such that $|f(t)| \le M$ for all $t \in [a, b]$.</li>
            <li><strong>Apply oriented additivity and Eq. (8.4):</strong> For any $x \in [a, b]$ and any $h \in \mathbb{R}$ with $x + h \in [a, b]$, interval additivity (Theorem 8.13(4)) combined with orientation convention Eq. (8.3) gives $F(x + h) - F(x) = \int_x^{x+h} f(t)\,dt$, and Eq. (8.4) yields $|F(x + h) - F(x)| = \left|\int_x^{x+h} f(t)\,dt\right| \le M|h|$. Given $\varepsilon > 0$, choosing $\delta = \varepsilon / M > 0$ gives $|F(x + h) - F(x)| < \varepsilon$ whenever $|h| < \delta$ and $x + h \in [a, b]$, proving continuity of $F$ on $[a, b]$.</li>
          </ol>
          <p><strong>2. Proof of Theorem 9.1 (FTC Part I — Lecture Notes p. 99):</strong></p>
          <ol>
            <li><strong>Ensure $x + h \in [a, b]$ for an interior point:</strong> Fix $x \in (a, b)$ and set $r := \min\{x - a, b - x\} > 0$. Whenever $0 < |h| < r$, we have $x + h \in (a, b) \subseteq [a, b]$.</li>
            <li><strong>Rewrite difference quotient minus $f(x)$ as a single integral:</strong> Since $t \mapsto f(x)$ is constant with respect to $t$, Example 8.6 and orientation Eq. (8.3) give $\int_x^{x+h} f(x)\,dt = f(x)h$ for both $h > 0$ and $h < 0$. By linearity and interval additivity (Theorem 8.13), comparing the difference quotient with $f(x)$ gives
            $$\frac{F(x + h) - F(x)}{h} - f(x) = \frac{1}{h}\int_x^{x+h} f(t)\,dt - \frac{1}{h}\int_x^{x+h} f(x)\,dt = \frac{1}{h}\int_x^{x+h} \bigl(f(t) - f(x)\bigr)\,dt.$$
            This identity reduces the derivative error to the average deviation of $f(t)$ from $f(x)$ between $x$ and $x + h$.</li>
            <li><strong>Control the integrand via continuity at $x$ (Definition 3.17):</strong> Let $\varepsilon > 0$. Because $f$ is continuous at $x$, there exists $\delta_0 > 0$ such that every $t \in [a, b]$ with $|t - x| < \delta_0$ satisfies $|f(t) - f(x)| < \frac{\varepsilon}{2}$.</li>
            <li><strong>Bound the integral via Eq. (8.4):</strong> Set $\delta := \min\{r, \delta_0\} > 0$. Whenever $0 < |h| < \delta$, every $t$ between $x$ and $x + h$ satisfies $|t - x| \le |h| < \delta_0$, so $|f(t) - f(x)| \le \frac{\varepsilon}{2}$ throughout the interval between $x$ and $x + h$. Applying the absolute integral bound Eq. (8.4) (valid for both $h > 0$ and $h < 0$) yields
            $$\left|\frac{F(x + h) - F(x)}{h} - f(x)\right| = \frac{1}{|h|}\left|\int_x^{x+h} \bigl(f(t) - f(x)\bigr)\,dt\right| \le \frac{1}{|h|}\cdot \frac{\varepsilon}{2}|h| = \frac{\varepsilon}{2} < \varepsilon.$$
            By Definition 3.2, $\lim_{h\to 0}\frac{F(x+h)-F(x)}{h} = f(x)$, i.e. $F'(x) = f(x)$ <em>(Lecture Notes p. 99 writes $\le \varepsilon$ directly via the equivalent rescaling of $\varepsilon$)</em>.</li>
          </ol>
          <p><strong>3. Derivation of the Variable-Bounds Chain Rule Formula:</strong></p>
          <ol>
            <li><strong>Split at a fixed reference point:</strong> Fix any $c \in I$ and define $H(u) := \int_c^u f(t)\,dt$ for $u \in I$. For any $u \in I$, pick a closed subinterval $[a_0, b_0] \subset I$ with $a_0 < \min\{c, u\}$ and $b_0 > \max\{c, u\}$; oriented additivity writes $H(v) = \int_{a_0}^v f(t)\,dt - \int_{a_0}^c f(t)\,dt$ on $(a_0, b_0)$ (with the second integral constant), so Theorem 9.1 gives $H'(u) = f(u)$ for every $u \in I$.</li>
            <li><strong>Apply orientation and Chain Rule (Theorem 4.21):</strong> By oriented additivity (Eq. 8.2–8.3), $\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = \int_c^{\beta(x)} f(t)\,dt - \int_c^{\alpha(x)} f(t)\,dt = H(\beta(x)) - H(\alpha(x))$. Differentiating with respect to $x \in J$ via linearity and the Chain Rule gives $(H \circ \beta)'(x) - (H \circ \alpha)'(x) = H'(\beta(x))\beta'(x) - H'(\alpha(x))\alpha'(x) = f(\beta(x))\beta'(x) - f(\alpha(x))\alpha'(x)$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>1. 可积函数累积函数 $F$ 的 Lipschitz 连续性证明（2019–20 真题 Q11(b)(i)）：</strong></p>
          <ol>
            <li><strong>利用可积函数的有界性（定义 8.4）：</strong> 因 $f \in \mathcal{R}([a, b])$，故 $f$ 在 $[a, b]$ 上有界，存在常数 $M > 0$ 使对一切 $t \in [a, b]$ 有 $|f(t)| \le M$。</li>
            <li><strong>应用定向可加性与估计式 (8.4)：</strong> 对任意满足 $x, x + h \in [a, b]$ 的点，由区间可加性（定理 8.13(4)）与定向约定式 (8.3) 有 $F(x + h) - F(x) = \int_x^{x+h} f(t)\,dt$，再由绝对值积分界 (8.4) 得 $|F(x + h) - F(x)| \le M|h|$。任给 $\varepsilon > 0$，取 $\delta = \varepsilon / M > 0$，当 $|h| < \delta$（且 $x+h \in [a,b]$）时即有 $|F(x + h) - F(x)| < \varepsilon$，故 $F$ 在 $[a, b]$ 上连续。</li>
          </ol>
          <p><strong>2. 定理 9.1（微积分基本定理第一部分）完整 $\varepsilon$–$\delta$ 证明（讲义第 99 页）：</strong></p>
          <ol>
            <li><strong>固定内点并确保 $x + h$ 落在区间内：</strong> 任取开区间内点 $x \in (a, b)$，记到两端点的最小距离为 $r := \min\{x - a, b - x\} > 0$。只要 $0 < |h| < r$，必有 $x + h \in (a, b) \subseteq [a, b]$。</li>
            <li><strong>将差商与 $f(x)$ 之差合并为单一积分：</strong> 对哑变量 $t$ 而言，$f(x)$ 是常数，故由例 8.6 与定向约定式 (8.3)，无论 $h > 0$ 还是 $h < 0$ 均有 $\int_x^{x+h} f(x)\,dt = f(x)h$。结合积分线性性与可加性（定理 8.13），差商误差可精确改写为
            $$\frac{F(x + h) - F(x)}{h} - f(x) = \frac{1}{h}\int_x^{x+h} f(t)\,dt - \frac{1}{h}\int_x^{x+h} f(x)\,dt = \frac{1}{h}\int_x^{x+h} \bigl(f(t) - f(x)\bigr)\,dt.$$
            由此可见，只需控制 $x$ 与 $x + h$ 之间 $f(t)$ 偏离 $f(x)$ 的幅度。</li>
            <li><strong>利用 $f$ 在点 $x$ 处的连续性锁住被积误差（定义 3.17）：</strong> 任给 $\varepsilon > 0$，因 $f$ 在 $x$ 处连续，存在 $\delta_0 > 0$，使对一切满足 $|t - x| < \delta_0$ 的 $t \in [a, b]$ 均有 $|f(t) - f(x)| < \frac{\varepsilon}{2}$。</li>
            <li><strong>套用绝对值积分界 (8.4) 收尾：</strong> 取 $\delta := \min\{r, \delta_0\} > 0$。当 $0 < |h| < \delta$ 时，介于 $x$ 与 $x + h$ 之间的任意点 $t$ 都满足 $|t - x| \le |h| < \delta_0$，从而 $|f(t) - f(x)| \le \frac{\varepsilon}{2}$。对正负 $h$ 统一调用式 (8.4) 可得
            $$\left|\frac{F(x + h) - F(x)}{h} - f(x)\right| = \frac{1}{|h|}\left|\int_x^{x+h} \bigl(f(t) - f(x)\bigr)\,dt\right| \le \frac{1}{|h|}\cdot \frac{\varepsilon}{2}|h| = \frac{\varepsilon}{2} < \varepsilon.$$
            直接满足函数极限定义 3.2 的严格小于号要求，故 $\lim_{h\to 0}\frac{F(x+h)-F(x)}{h} = f(x)$，即 $F'(x) = f(x)$<em>（讲义第 99 页省去折半系数简写为 $\le \varepsilon$，由 $\varepsilon$ 的任意性二者等价）</em>。</li>
          </ol>
          <p><strong>3. 复合变上下限积分求导公式推导：</strong></p>
          <ol>
            <li><strong>任选定基点拆分为两个单变上限函数：</strong> 在开区间 $I$ 内固定一点 $c \in I$，对 $u \in I$ 定义 $H(u) := \int_c^u f(t)\,dt$。对任意 $u \in I$，任取满足 $a_0 < \min\{c, u\}$ 与 $b_0 > \max\{c, u\}$ 的闭子区间 $[a_0, b_0] \subset I$；由定向可加性在 $(a_0, b_0)$ 上有 $H(v) = \int_{a_0}^v f(t)\,dt - \int_{a_0}^c f(t)\,dt$（后一项为常数），应用定理 9.1 知对一切 $u \in I$ 有 $H'(u) = f(u)$。</li>
            <li><strong>调用定向可加性与链式法则（定理 4.21）：</strong> 由式 (8.2)–(8.3) 得 $\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = \int_c^{\beta(x)} f(t)\,dt - \int_c^{\alpha(x)} f(t)\,dt = H(\beta(x)) - H(\alpha(x))$。两边对 $x \in J$ 应用求导线性性与链式法则，即得 $H'(\beta(x))\beta'(x) - H'(\alpha(x))\alpha'(x) = f(\beta(x))\beta'(x) - f(\alpha(x))\alpha'(x)$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "9.2",
      titleEn: "9.2 Antiderivatives, Newton–Leibniz Formula, and Hypothesis Counterexamples",
      titleZh: "9.2 原函数、牛顿–莱布尼茨公式与前提失效反例",
      intuition: {
        en: String.raw`<p>Evaluating $\int_0^1 x\,dx = \frac{1}{2}$ from Darboux sums in Chapter 8 already took uniform partitions, summation identities, and the Squeeze Theorem; doing the same for $\int_0^2 (3x^2 - 2x + 4)\,dx$ or $\int_0^{\pi/2}\cos x\,dx$ from scratch would be gruelling. Part II of the Fundamental Theorem turns integration on its head: if you can spot <em>any</em> function $G$ whose derivative is $f$, then the entire accumulated integral collapses to a two-point subtraction $G(b) - G(a)$.</p>
        <p><strong>Predict before reading further:</strong> Slogan versions of calculus often claim that "integration and differentiation always undo each other." If $f$ is integrable on $[-1, 1]$ but has a discontinuity at $0$, must $F(x) = \int_0^x f(t)\,dt$ fail to be differentiable at $0$? Surprisingly, the answer depends on the <em>type</em> of discontinuity: a jump breaks differentiability by creating a sharp corner, whereas a single-point spike leaves $F$ perfectly smooth at $0$—but with the wrong derivative!</p>`,
        zh: String.raw`<p>在第 8 章中，仅按达布上下和定义算出 $\int_0^1 x\,dx = \frac{1}{2}$ 就动用了等距分割、求和公式与夹逼定理；若对 $\int_0^2 (3x^2 - 2x + 4)\,dx$ 或 $\int_0^{\pi/2}\cos x\,dx$ 继续硬算上下和，计算量将极其繁重。微积分基本定理第二部分彻底扭转了局面：只要能逆向找到<em>任意一个</em>导数等于 $f$ 的函数 $G$，整段定积分就瞬间化简为两端点之差 $G(b) - G(a)$。</p>
        <p><strong>先预测再往下读：</strong> 初学微积分时常听到一句口号：“求导与积分永远互为逆运算。”如果 $f$ 在 $[-1, 1]$ 上黎曼可积但在 $0$ 处不连续，它的累积函数 $F(x) = \int_0^x f(t)\,dt$ 在 $0$ 处一定不可导吗？答案出人意料地取决于间断点的类型：跳跃间断会在 $0$ 处折出尖角导致不可导，而单点可去脉冲却会让 $F$ 在 $0$ 处依然光滑可导——只是导数值不再等于 $f(0)$！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Definition 9.2 (Antiderivative), Indefinite vs Definite Integrals & Theorem 9.3 (FTC Part II / Newton–Leibniz Formula, pp. 100–101)",
          labelZh: "定义 9.2（开区间原函数）、不定积分与定积分辨析及定理 9.3（微积分基本定理第二部分 / 牛顿–莱布尼茨公式，第 100–101 页）",
          contentEn: String.raw`<p>Lecture Notes Section 9.2 (p. 100) formalises reversing differentiation on an open interval before connecting it to definite integrals:</p>
          <ul>
            <li><strong>Definition 9.2 (Antiderivative / Primitive — Notes p. 100):</strong> Let $I$ be an open interval and $f : I \to \mathbb{R}$. A function $G : I \to \mathbb{R}$ is an <strong>antiderivative</strong> (or <em>primitive</em>, 原函数) of $f$ on $I$ if $G$ is differentiable on $I$ and $G'(x) = f(x)$ for every $x \in I$.</li>
            <li><strong>Indefinite Integral vs Definite Integral (Notes p. 100):</strong> The notation $\int f(x)\,dx = G(x) + C$ is called an <strong>indefinite integral</strong> (不定积分) and denotes the entire family of antiderivatives on an interval; it must never be confused with the Riemann <em>definite integral</em> $\int_a^b f(x)\,dx$, which is a single real number determined by the interval $[a, b]$.</li>
            <li><strong>Theorem 9.3 (Fundamental Theorem of Calculus, Part II / Newton–Leibniz Formula — Notes p. 100, Eq. 9.2):</strong> Let $f : [a, b] \to \mathbb{R}$ be continuous. Suppose that $G$ is continuous on $[a, b]$, differentiable on $(a, b)$, and satisfies $G'(x) = f(x)$ for every $x \in (a, b)$. Then evaluating the definite integral reduces to endpoint subtraction:</li>
          </ul>
          $$\int_a^b f(x)\,dx = \bigl[G(x)\bigr]_a^b := G(b) - G(a). \tag{9.2}$$
          <p><em>Proof status in 2026–27 Lecture Notes (p. 100):</em> Theorem 9.3 is <strong>stated without complete proof</strong> in the notes because proving that two antiderivatives $G$ and $F(x) = \int_a^x f(t)\,dt$ on an interval differ by a constant relies on Mean Value Theorem machinery omitted from this course (see the collapsible proof sketch below for how FTC Part I and that constant-difference lemma fit together).</p>
          <ul>
            <li><strong>Worked Benchmarks (Examples 9.4 &amp; 9.5, pp. 100–101):</strong> With $G(x) = x^3 - x^2 + 4x$, continuity of $3x^2 - 2x + 4$ on $[0, 2]$ gives $\int_0^2 (3x^2 - 2x + 4)\,dx = [x^3 - x^2 + 4x]_0^2 = (8 - 4 + 8) - 0 = 12$. Likewise, $\int_0^1 e^x\,dx = [e^x]_0^1 = e - 1$ and $\int_0^{\pi/2}\cos x\,dx = [\sin x]_0^{\pi/2} = 1 - 0 = 1$.</li>
          </ul>`,
          contentZh: String.raw`<p>讲义 9.2 节（第 100 页）先在开区间上严格定义求导逆运算，再将其与闭区间定积分求值衔接起来：</p>
          <ul>
            <li><strong>定义 9.2（原函数 Antiderivative / Primitive —— 讲义第 100 页）：</strong> 设 $I$ 为开区间，$f : I \to \mathbb{R}$。若函数 $G : I \to \mathbb{R}$ 在开区间 $I$ 上可导，且对一切 $x \in I$ 满足 $G'(x) = f(x)$，则称 $G$ 为 $f$ 在 $I$ 上的一个<strong>原函数</strong>。</li>
            <li><strong>不定积分与定积分的严格区分（讲义第 100 页）：</strong> 记号 $\int f(x)\,dx = G(x) + C$ 称为<strong>不定积分（indefinite integral）</strong>，表示区间上全体原函数构成的函数族；绝不可将其与黎曼<em>定积分</em> $\int_a^b f(x)\,dx$（由区间 $[a, b]$ 唯一确定的实数）混为一谈。</li>
            <li><strong>定理 9.3（微积分基本定理第二部分 FTC Part II / 牛顿–莱布尼茨公式 —— 讲义第 100 页式 9.2）：</strong> 设 $f : [a, b] \to \mathbb{R}$ 连续；若 $G$ 在闭区间 $[a, b]$ 上连续，在开区间 $(a, b)$ 上可导，且对一切 $x \in (a, b)$ 满足 $G'(x) = f(x)$，则定积分可由原函数在两端点的差精确算出：</li>
          </ul>
          $$\int_a^b f(x)\,dx = \bigl[G(x)\bigr]_a^b := G(b) - G(a). \tag{9.2}$$
          <p><em>2026–27 讲义证明定位说明（第 100 页）：</em> 本定理在讲义正文中<strong>陈述不证（stated without complete proof）</strong>——因为利用 FTC 第一部分构造出累积原函数 $F(x) = \int_a^x f(t)\,dt$ 后，要证明任意原函数 $G$ 与 $F$ 在同一区间上仅相差常数，标准证法需调用超出本课程考纲的拉格朗日中值定理（下方折叠框提供“拓展证明导览”供追根溯源）。</p>
          <ul>
            <li><strong>讲义基础算例（例 9.4 与例 9.5，第 100–101 页）：</strong> 取 $G(x) = x^3 - x^2 + 4x$，由被积多项式在 $[0, 2]$ 上连续得 $\int_0^2 (3x^2 - 2x + 4)\,dx = [x^3 - x^2 + 4x]_0^2 = (8 - 4 + 8) - 0 = 12$；同理有 $\int_0^1 e^x\,dx = [e^x]_0^1 = e - 1$，以及 $\int_0^{\pi/2}\cos x\,dx = [\sin x]_0^{\pi/2} = 1 - 0 = 1$。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Why Endpoint Hypotheses Are Crafted This Way:</strong> Theorem 9.3 requires $G$ to be differentiable only on the open interval $(a, b)$ and continuous on the closed interval $[a, b]$ because Definition 9.2 defines antiderivatives and two-sided differentiability on open intervals—for example, $f(x) = \sqrt{x}$ is defined and continuous on all of $[0, 1]$, and $G(x) = \frac{2}{3}x^{3/2}$ (natural domain $[0, \infty)$, lacking a two-sided derivative at $0$) is continuous on $[0, 1]$ and differentiable on $(0, 1)$ with $G'(x) = \sqrt{x}$, satisfying every hypothesis of Theorem 9.3 ($\int_0^1 \sqrt{x}\,dx = [G(x)]_0^1 = \frac{2}{3}$). By contrast, for $G(x) = \arcsin x$ on $[-1, 1]$, although $G$ is continuous on $[-1, 1]$ and differentiable on $(-1, 1)$, its derivative $f(x) = \frac{1}{\sqrt{1 - x^2}}$ is undefined and unbounded at the endpoints $\pm 1$, violating Theorem 9.3's closed-interval continuity hypothesis on $f$ (so it must instead be treated via one-sided improper limits as in Section 9.3 / Example 11.6); likewise, never apply $[G(x)]_a^b$ across an interior singularity (such as $[-x^{-1}]_{-1}^1 = -2 < 0$ for $\int_{-1}^1 x^{-2}\,dx$).</p>`,
          noteZh: String.raw`<p><strong>端点条件精妙之处与跨奇点红线：</strong> 定理 9.3 之所以只要求 $G$ 在开区间 $(a, b)$ 内可导、在闭区间 $[a, b]$ 上连续，是因为定义 9.2 将原函数与双侧可导性定义在开区间上——例如 $f(x) = \sqrt{x}$ 在闭区间 $[0, 1]$ 上处处有定义且连续，其原函数 $G(x) = \frac{2}{3}x^{3/2}$（自然定义域 $[0, \infty)$，在左端点 $0$ 处无双侧导数）在 $[0, 1]$ 上连续、在 $(0, 1)$ 内可导且满足 $G'(x) = \sqrt{x}$，满足定理 9.3 的全部前提（$\int_0^1 \sqrt{x}\,dx = [G(x)]_0^1 = \frac{2}{3}$）。反之，对 $[-1, 1]$ 上的 $G(x) = \arcsin x$，尽管 $G$ 在 $[-1, 1]$ 连续、在 $(-1, 1)$ 可导，但导函数 $f(x) = \frac{1}{\sqrt{1 - x^2}}$ 在端点 $\pm 1$ 处无定义且无界，不满足定理 9.3 要求 $f$ 在闭区间连续的前提（须按 9.3 节及第 11 章例 11.6 取单侧反常积分极限处理）；同理更严禁跨越内部奇点直接代 $[G(x)]_a^b$（如对正函数 $\int_{-1}^1 x^{-2}\,dx$ 盲目套用 $[-x^{-1}]_{-1}^1 = -2 < 0$）。</p>`,
          proofEn: String.raw`<p><strong>Proof Sketch Beyond Notes — Connecting FTC Part I to FTC Part II (cf. Lecture Notes p. 100):</strong> <em>(Labelled as background guidance: Step 3 invokes the zero-derivative corollary of the Mean Value Theorem, which is omitted from the 2026–27 syllabus.)</em></p>
          <ol>
            <li><strong>Construct the canonical antiderivative via FTC Part I:</strong> Since $f$ is continuous on $[a, b]$, Theorem 8.8 ensures $f \in \mathcal{R}([a, b])$. Define $F(x) := \int_a^x f(t)\,dt$ for $x \in [a, b]$. By Section 9.1, $F$ is continuous on $[a, b]$ (via $|F(x+h)-F(x)| \le M|h|$) and differentiable on $(a, b)$ with $F'(x) = f(x)$ (Theorem 9.1).</li>
            <li><strong>Form the difference function $H(x) := G(x) - F(x)$:</strong> Because both $G$ and $F$ are continuous on $[a, b]$ and differentiable on $(a, b)$, their difference $H = G - F$ is continuous on $[a, b]$ and differentiable on $(a, b)$, with $H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0$ for every $x \in (a, b)$.</li>
            <li><strong>Constant-difference step (via Mean Value Theorem, beyond course scope):</strong> For any $x \in (a, b]$, applying the Mean Value Theorem to $H$ on $[a, x]$ gives some $\xi \in (a, x)$ such that $H(x) - H(a) = H'(\xi)(x - a) = 0$, hence $H(x) = H(a)$ for every $x \in [a, b]$.</li>
            <li><strong>Evaluate at $x = a$ and $x = b$:</strong> At $x = a$, $F(a) = \int_a^a f(t)\,dt = 0$, so $H(a) = G(a) - 0 = G(a)$. Evaluating $G(x) - F(x) = G(a)$ at $x = b$ yields $\int_a^b f(t)\,dt = F(b) = G(b) - G(a)$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>拓展证明导览 —— 从 FTC 第一部分推导牛顿–莱布尼茨公式（对应讲义第 100 页说明）：</strong> <em>（注：本导览供理解定理内在逻辑使用，其中第三步调用了超出本课程考纲的拉格朗日中值定理零导数推论。）</em></p>
          <ol>
            <li><strong>利用 FTC 第一部分构造标准原函数：</strong> 因 $f$ 在 $[a, b]$ 上连续，由定理 8.8 知 $f \in \mathcal{R}([a, b])$。定义 $F(x) := \int_a^x f(t)\,dt\ (x \in [a, b])$，由 9.1 节结论知 $F$ 在闭区间 $[a, b]$ 上连续，且在开区间 $(a, b)$ 内可导并满足 $F'(x) = f(x)$（定理 9.1）。</li>
            <li><strong>作差构造辅助函数 $H(x) := G(x) - F(x)$：</strong> 由于 $G$ 与 $F$ 均在 $[a, b]$ 上连续、在 $(a, b)$ 内可导，故差函数 $H = G - F$ 在 $[a, b]$ 上连续、在 $(a, b)$ 内可导，且对一切 $x \in (a, b)$ 有 $H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0$。</li>
            <li><strong>导数恒零推出常值函数（调用中值定理，考纲外工具）：</strong> 对任意 $x \in (a, b]$，在闭区间 $[a, x]$ 上对 $H$ 应用拉格朗日中值定理，存在 $\xi \in (a, x)$ 使 $H(x) - H(a) = H'(\xi)(x - a) = 0$，故对一切 $x \in [a, b]$ 恒有 $H(x) = H(a)$。</li>
            <li><strong>代入两端点 $x = a$ 与 $x = b$ 收尾：</strong> 由 $F(a) = \int_a^a f(t)\,dt = 0$ 知 $H(a) = G(a) - 0 = G(a)$；再令 $x = b$，由 $G(b) - F(b) = G(a)$ 立得 $\int_a^b f(t)\,dt = F(b) = G(b) - G(a)$。 $\square$</li>
          </ol>`
        },
        {
          type: "warning",
          labelEn: "Examples 9.6 & 9.7 Dual Counterexamples — Jump Corner vs Single-Point Spike (pp. 101–102 · Wk3 Sem 2 Slide 2)",
          labelZh: "例 9.6 与例 9.7 双反例精析 —— 跳跃间断尖角不可导 vs 单点脉冲可导但导数失配（第 101–102 页 · Seminar 2 第 2 页）",
          contentEn: String.raw`<p>What goes wrong in $F'(x) = f(x)$ when $f$ is Riemann integrable but discontinuous at $x = 0$? Lecture Notes Examples 9.6 and 9.7 (pp. 101–102, Figures 9.2–9.3) expose <strong>two distinct failure modes</strong> that every student must keep apart:</p>
          <ul>
            <li><strong>Example 9.6 — Jump Discontinuity Produces a Corner (Notes p. 101):</strong> Define the sign function $f(x) = \operatorname{sgn}(x)$ ($-1$ for $x < 0$, $0$ at $x = 0$, $1$ for $x > 0$). It is Riemann integrable on every $[a, b]$ (step function with two jumps), and its accumulation function from $0$ is $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$. Here $F$ is continuous everywhere and $F'(x) = \operatorname{sgn}(x)$ for $x \neq 0$, but at $x = 0$ the graph has a sharp V-corner ($F'_-(0) = -1 \neq +1 = F'_+(0)$), so <em>$F$ is not differentiable at $0$</em>.</li>
            <li><strong>Example 9.7 — Single-Point Spike Leaves $F$ Differentiable with the Wrong Value (Notes p. 102):</strong> Let $f(0) = 100$ and $f(x) = 1$ for $x \neq 0$ (Eq. 8.5, p. 97). By Proposition 8.14 (changing one value does not change a Riemann integral), $F(x) = \int_0^x f(t)\,dt = \int_0^x 1\,dt = x$ for <em>every</em> $x \in \mathbb{R}$! Consequently, <strong>$F$ IS differentiable at $0$</strong>, yet $F'(0) = 1 \neq 100 = f(0)$!</li>
          </ul>
          <table class="course-table">
            <thead>
              <tr>
                <th>Integrand $f$ near $x = 0$</th>
                <th>$f \in \mathcal{R}([-1, 1])$?</th>
                <th>$F(x) = \int_0^x f(t)\,dt$</th>
                <th>$F$ differentiable at $0$?</th>
                <th>$F'(0) = f(0)$?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Continuous $f$ (Theorem 9.1)</td>
                <td>Yes (Thm. 8.8)</td>
                <td>Smooth accumulation</td>
                <td>Yes</td>
                <td>Yes ($F'(0) = f(0)$)</td>
              </tr>
              <tr>
                <td>Jump $f(x) = \operatorname{sgn}(x)$ (Ex. 9.6)</td>
                <td>Yes (step function)</td>
                <td>$F(x) = |x|$ (corner)</td>
                <td><strong>No</strong> ($-1 \neq +1$)</td>
                <td>No ($F'(0)$ undefined)</td>
              </tr>
              <tr>
                <td>Spike $f(0)=100,\ f(x)=1\ (x\neq 0)$ (Ex. 9.7)</td>
                <td>Yes (Prop. 8.14)</td>
                <td>$F(x) = x$ (line!)</td>
                <td><strong>Yes</strong> ($F'(0) = 1$)</td>
                <td><strong>No</strong> ($1 \neq 100$)</td>
              </tr>
              <tr>
                <td>Dirichlet $1_{\mathbb{Q}}(x)$ (Prop. 8.11)</td>
                <td><strong>No</strong> ($U - L = 2$)</td>
                <td>Undefined</td>
                <td>N/A</td>
                <td>N/A</td>
              </tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p>当被积函数 $f$ 黎曼可积但在 $x = 0$ 处不连续时，结论 $F'(0) = f(0)$ 会以怎样的方式失效？讲义例 9.6 与例 9.7（第 101–102 页，图 9.2–9.3）展示了<strong>截然不同的两种失效机制</strong>，是 Week 3 Seminar 2 第 2 页重点辨析对象：</p>
          <ul>
            <li><strong>例 9.6 —— 跳跃间断折出尖角导致不可导（讲义第 101 页）：</strong> 考察符号函数 $f(x) = \operatorname{sgn}(x)$（$x < 0$ 时取 $-1$，$x = 0$ 时取 $0$，$x > 0$ 时取 $1$）。它在任意闭区间上黎曼可积，从 $0$ 出发的累积函数为 $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$。虽然 $F$ 处处连续且在 $x \neq 0$ 处满足 $F'(x) = \operatorname{sgn}(x)$，但在 $x = 0$ 处图像出现尖角（左导数 $-1 \neq +1$ 右导数），故<em>$F$ 在 $0$ 处不可导</em>。</li>
            <li><strong>例 9.7 —— 可去单点脉冲下 $F$ 依然可导但导数值失配（讲义第 102 页）：</strong> 设 $f(0) = 100$，当 $x \neq 0$ 时 $f(x) = 1$（即第 97 页式 8.5）。由命题 8.14（改变单点取值不改变积分值），对<em>一切</em> $x \in \mathbb{R}$ 恒有 $F(x) = \int_0^x f(t)\,dt = \int_0^x 1\,dt = x$！因此 <strong>$F$ 在 $0$ 处完全可导</strong>，只是导数值 $F'(0) = 1 \neq 100 = f(0)$！</li>
          </ul>
          <table class="course-table">
            <thead>
              <tr>
                <th>$x = 0$ 附近的被积函数 $f$</th>
                <th>在 $[-1, 1]$ 上可积？</th>
                <th>累积函数 $F(x) = \int_0^x f(t)\,dt$</th>
                <th>$F$ 在 $0$ 处可导？</th>
                <th>是否满足 $F'(0) = f(0)$？</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>连续函数 $f$（定理 9.1）</td>
                <td>是（定理 8.8）</td>
                <td>光滑累积曲线</td>
                <td>是</td>
                <td>是（$F'(0) = f(0)$）</td>
              </tr>
              <tr>
                <td>跳跃间断 $\operatorname{sgn}(x)$（例 9.6）</td>
                <td>是（阶梯函数）</td>
                <td>$F(x) = |x|$（V 字尖角）</td>
                <td><strong>否</strong>（$-1 \neq +1$）</td>
                <td>否（$F'(0)$ 不存在）</td>
              </tr>
              <tr>
                <td>单点脉冲 $f(0)=100,\ f(x)=1$（例 9.7）</td>
                <td>是（命题 8.14）</td>
                <td>$F(x) = x$（光滑直线！）</td>
                <td><strong>是</strong>（$F'(0) = 1$）</td>
                <td><strong>否</strong>（$1 \neq 100$）</td>
              </tr>
              <tr>
                <td>狄利克雷函数 $1_{\mathbb{Q}}(x)$（命题 8.11）</td>
                <td><strong>否</strong>（$U - L = 2$）</td>
                <td>无定义</td>
                <td>不适用</td>
                <td>不适用</td>
              </tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<p><strong>Refuting the False Converse (Exercise 9.9(4) &amp; Seminar 2 Slide 2):</strong> Students frequently misread Theorem 9.1 ("$f$ continuous at $c \implies F$ differentiable at $c$ with $F'(c)=f(c)$") as claiming "$f$ discontinuous at $c \implies F$ is NOT differentiable at $c$." Example 9.7 refutes that myth instantly: integration completely ignores single-point spikes, so $F$ stays differentiable with $F'(c) = \lim_{t\to c} f(t)$ whenever the removable limit exists, disagreeing only with the isolated value $f(c)$!</p>`,
          noteZh: String.raw`<p><strong>击碎伪逆否命题误区（对应习题 9.9(4) 与 Seminar 2 第 2 页）：</strong> 许多同学把定理 9.1（“$f$ 在 $c$ 连续 $\implies F$ 在 $c$ 可导且 $F'(c)=f(c)$”）误记成“只要 $f$ 在 $c$ 不连续，$F$ 在 $c$ 就必不可导”。例 9.7 一举推翻了这一臆测：积分对孤立单点脉冲完全“视而不见”，只要可去极限 $\lim_{t\to c} f(t)$ 存在，$F$ 在 $c$ 处依然光滑可导且 $F'(c) = \lim_{t\to c} f(t)$，仅仅是不等于孤立点函数值 $f(c)$！</p>`,
          proofEn: String.raw`<p><strong>Piecewise Verification of Examples 9.6 and 9.7:</strong></p>
          <ol>
            <li><strong>Example 9.6 ($F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$):</strong> At $x = 0$, Eq. (8.3) gives $F(0) = 0 = |0|$. For $x > 0$, $\operatorname{sgn}(t)$ agrees with the constant $1$ on $[0, x]$ except at $t = 0$, so Proposition 8.14 and Example 8.6 give $F(x) = \int_0^x 1\,dt = x = |x|$. For $x < 0$, orientation Eq. (8.3) gives $F(x) = -\int_x^0 \operatorname{sgn}(t)\,dt$; on $[x, 0]$, $\operatorname{sgn}(t)$ agrees with $-1$ except at $t = 0$, so Proposition 8.14 gives $F(x) = -\int_x^0 (-1)\,dt = -((-1)(0 - x)) = -x = |x|$. At $0$, $\lim_{h\to 0^+}\frac{|h|-0}{h} = 1$ whereas $\lim_{h\to 0^-}\frac{|h|-0}{h} = -1$, so $F'(0)$ does not exist.</li>
            <li><strong>Example 9.7 ($F(x) = \int_0^x f(t)\,dt = x$):</strong> At $x = 0$, $F(0) = 0$. For $x > 0$ (respectively $x < 0$ via $-\int_x^0$), $f$ differs from the constant function $1$ only at the single endpoint $t = 0$. By Proposition 8.14 and Example 8.6, $F(x) = x$ for every $x \in \mathbb{R}$. Hence $F'(0) = \lim_{h\to 0}\frac{h - 0}{h} = 1 \neq 100 = f(0)$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 9.6 与例 9.7 的分段严谨推证：</strong></p>
          <ol>
            <li><strong>例 9.6（验证 $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$）：</strong> 当 $x = 0$ 时由式 (8.3) 得 $F(0) = 0 = |0|$。当 $x > 0$ 时，$\operatorname{sgn}(t)$ 在 $[0, x]$ 上仅在单点 $t = 0$ 处异于常数 $1$，由命题 8.14 与例 8.6 得 $F(x) = \int_0^x 1\,dt = x = |x|$。当 $x < 0$ 时，由定向约定式 (8.3) 得 $F(x) = -\int_x^0 \operatorname{sgn}(t)\,dt$；在 $[x, 0]$ 上被积函数仅在 $t = 0$ 处异于常数 $-1$，再由命题 8.14 得 $F(x) = -\int_x^0 (-1)\,dt = -((-1)(0 - x)) = -x = |x|$。在原点处右差商极限为 $1$、左差商极限为 $-1$，故 $F'(0)$ 不存在。</li>
            <li><strong>例 9.7（验证 $F(x) = \int_0^x f(t)\,dt = x$）：</strong> 当 $x = 0$ 时 $F(0) = 0$；对任意 $x > 0$（及 $x < 0$ 时经 $-\int_x^0$ 转换），$f$ 与常值函数 $1$ 仅在单点 $t = 0$ 处不同，由命题 8.14 与例 8.6 知对一切 $x \in \mathbb{R}$ 恒有 $F(x) = x$。从而 $F'(0) = 1 \neq 100 = f(0)$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "9.3",
      titleEn: "9.3 Improper Integrals as Limits and the Dual Power Thresholds",
      titleZh: "9.3 反常积分的极限定义与双幂阈值",
      intuition: {
        en: String.raw`<p>Chapter 8 built the Riemann integral under two rigid walls: a <strong>closed bounded interval $[a, b]$</strong> and a <strong>bounded function $f$</strong>. The moment an interval stretches to infinity (as in $\int_0^\infty e^{-x}\,dx$) or a curve shoots up toward a vertical asymptote (as in $\int_0^1 x^{-1/2}\,dx$), Darboux sums immediately break down—either $\Delta x_i$ cannot cover an infinite ray with finitely many points, or $\sup f = +\infty$ on the subinterval touching the blow-up.</p>
        <p><strong>Predict before reading further:</strong> Consider the family $x^{-p}$ for $p \in \mathbb{R}$. Does making $p$ larger (say $p = 2$ vs $p = 1/2$) help an integral converge, or make it diverge? Try sketching $x^{-2}$ and $x^{-1/2}$ on $(0, 1]$ and $[1, \infty)$: a steep power $p = 2$ hugs the axis tightly as $x \to \infty$ (convergent tail) yet explodes violently near $x = 0^+$ (divergent spike), whereas $p = 1/2$ does the exact opposite!</p>`,
        zh: String.raw`<p>第 8 章的常义黎曼积分建立在两道刚性围墙之上：<strong>有界闭区间 $[a, b]$</strong> 与<strong>有界被积函数 $f$</strong>。一旦积分区间延伸至无穷远（如 $\int_0^\infty e^{-x}\,dx$），或者函数在某端点附近冲向铅直渐近线（如 $\int_0^1 x^{-1/2}\,dx$），达布上下和定义立刻失效——有限个分点无法覆盖无穷射线，而含无界奇点的子区间上确界 $M_i = +\infty$ 根本不是有限实数。</p>
        <p><strong>先预测再往下读：</strong> 考察幂函数族 $x^{-p}\ (p \in \mathbb{R})$。增大指数 $p$（例如对比 $p = 2$ 与 $p = 1/2$）究竟有利于反常积分收敛，还是会导致发散？不妨在草稿纸上同时画出 $(0, 1]$ 与 $[1, \infty)$ 两段图像：$p = 2$ 在 $x \to \infty$ 时紧贴横轴迅速衰减（无穷尾收敛），却在 $x \to 0^+$ 时剧烈爆炸（零点发散）；而 $p = 1/2$ 的表现则恰好完全反转！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 9.10 & 9.13 — Improper Integrals on Unbounded Intervals & Over the Real Line (pp. 103–105)",
          labelZh: "定义 9.10 与定义 9.13 —— 无穷区间反常积分与全实轴独立拆分定义（第 103–105 页）",
          contentEn: String.raw`<p>Instead of substituting $\infty$ as if it were a number, Lecture Notes Section 9.3 (pp. 103–105, Figure 9.4) first computes a proper Riemann integral on a finite truncation and then takes a Chapter 3 limit:</p>
          <ul>
            <li><strong>Definition 9.10 (Upper/Lower Unbounded Interval — Notes pp. 103–104, Eq. 9.3):</strong> Suppose $f \in \mathcal{R}([a, R])$ for every $R > a$. We define the <strong>improper integral</strong> (反常积分) on $[a, \infty)$ by
            $$\int_a^\infty f(x)\,dx := \lim_{R\to\infty} \int_a^R f(x)\,dx, \tag{9.3}$$
            provided this limit exists as a finite real number, in which case the improper integral <strong>converges</strong> (收敛); otherwise (infinite limit or no limit) it <strong>diverges</strong> (发散). Analogously, if $f \in \mathcal{R}([R, b])$ for every $R < b$, then $\int_{-\infty}^b f(x)\,dx := \lim_{R\to -\infty}\int_R^b f(x)\,dx$.</li>
            <li><strong>Example 9.11 (Exponential Decay — Notes p. 104):</strong> For $R > 0$, $\int_0^R e^{-x}\,dx = [-e^{-x}]_0^R = 1 - e^{-R} \to 1$ as $R \to \infty$, so $\int_0^\infty e^{-x}\,dx = 1$ (converges).</li>
            <li><strong>Definition 9.13 (Improper Integral Over $(-\infty, \infty)$ — Notes pp. 104–105):</strong> Suppose $f$ is Riemann integrable on every closed bounded interval, and pick any split point $c \in \mathbb{R}$. Then $\int_{-\infty}^\infty f(x)\,dx$ <strong>converges if and only if BOTH</strong> $\int_{-\infty}^c f(x)\,dx$ <strong>and</strong> $\int_c^\infty f(x)\,dx$ converge independently, in which case
            $$\int_{-\infty}^\infty f(x)\,dx := \int_{-\infty}^c f(x)\,dx + \int_c^\infty f(x)\,dx.$$
            If <em>either</em> half diverges, $\int_{-\infty}^\infty f(x)\,dx$ diverges (and by interval additivity $\int_c^{c'} f$, neither convergence nor the value depends on the choice of $c$).</li>
            <li><strong>Example 9.14 (Splitting at Zero — Notes p. 105):</strong> Splitting $\int_{-\infty}^\infty e^{-|x|}\,dx$ at $c = 0$: the right half is $\int_0^\infty e^{-x}\,dx = 1$, and for $R < 0$ the left truncation is $\int_R^0 e^x\,dx = [e^x]_R^0 = 1 - e^R \to 1$ as $R \to -\infty$. Both halves converge, so $\int_{-\infty}^\infty e^{-|x|}\,dx = 1 + 1 = 2$.</li>
          </ul>`,
          contentZh: String.raw`<p>讲义 9.3 节（第 103–105 页，图 9.4）绝不把 $\infty$ 当作实数直接代入原函数，而是坚持“先在有界截断区间上算常义黎曼积分，再按第 3 章取极限”的两步定义：</p>
          <ul>
            <li><strong>定义 9.10（半无穷区间反常积分 —— 讲义第 103–104 页式 9.3）：</strong> 设对一切 $R > a$ 有 $f \in \mathcal{R}([a, R])$，定义 $[a, \infty)$ 上的<strong>反常积分（improper integral）</strong>为
            $$\int_a^\infty f(x)\,dx := \lim_{R\to\infty} \int_a^R f(x)\,dx, \tag{9.3}$$
            当且仅当右端极限作为有限实数存在时称该反常积分<strong>收敛（converges）</strong>，否则（极限为 $\pm\infty$ 或振荡不存在）统称<strong>发散（diverges）</strong>。同理，若对一切 $R < b$ 有 $f \in \mathcal{R}([R, b])$，定义 $\int_{-\infty}^b f(x)\,dx := \lim_{R\to -\infty}\int_R^b f(x)\,dx$。</li>
            <li><strong>例 9.11（指数衰减收敛算例 —— 讲义第 104 页）：</strong> 对任意 $R > 0$，$\int_0^R e^{-x}\,dx = [-e^{-x}]_0^R = 1 - e^{-R} \to 1\ (R \to \infty)$，故 $\int_0^\infty e^{-x}\,dx = 1$（收敛）。</li>
            <li><strong>定义 9.13（全实轴 $(-\infty, \infty)$ 反常积分 —— 讲义第 104–105 页）：</strong> 设 $f$ 在任意有界闭区间上黎曼可积，任取分界点 $c \in \mathbb{R}$。称 $\int_{-\infty}^\infty f(x)\,dx$ 收敛，<strong>当且仅当左半支 $\int_{-\infty}^c f(x)\,dx$ 与右半支 $\int_c^\infty f(x)\,dx$ 各自独立收敛</strong>，此时定义为
            $$\int_{-\infty}^\infty f(x)\,dx := \int_{-\infty}^c f(x)\,dx + \int_c^\infty f(x)\,dx.$$
            只要左、右任意一支发散，全实轴积分即判定发散（由区间可加性易知，收敛性与积分值均与分界点 $c$ 的选取无关）。</li>
            <li><strong>例 9.14（在原点拆分全实轴积分 —— 讲义第 105 页）：</strong> 对 $\int_{-\infty}^\infty e^{-|x|}\,dx$ 取 $c = 0$ 拆分：右半支 $\int_0^\infty e^{-x}\,dx = 1$；左半支对 $R < 0$ 有 $\int_R^0 e^x\,dx = [e^x]_R^0 = 1 - e^R \to 1\ (R \to -\infty)$。两支均收敛，故总值为 $1 + 1 = 2$。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Why Split $(-\infty, \infty)$ into Two Independent Limits:</strong> In $\int_{-\infty}^c f$ and $\int_c^\infty f$, the two truncation endpoints $R_1 \to -\infty$ and $R_2 \to +\infty$ move <em>independently</em>. Forcing $R_1 = -R$ and $R_2 = R$ at identical speed defines the Cauchy principal value (outside syllabus), which falsely makes $\lim_{R\to\infty}\int_{-R}^R x\,dx = 0$ even though $\int_0^R x\,dx = R^2/2 \to +\infty$ diverges (Notes p. 105).</p>`,
          noteZh: String.raw`<p><strong>为什么全实轴必须拆成两个独立极限：</strong> 在定义 9.13 中，左右两端截断点 $R_1 \to -\infty$ 与 $R_2 \to +\infty$ 是<em>彼此独立</em>趋于无穷的。若强令两端等速扩张取 $\lim_{R\to\infty}\int_{-R}^R f(x)\,dx$，得到的只是考纲外的“柯西主值”——例如对 $f(x) = x$，虽有 $\int_{-R}^R x\,dx = 0$，但右半支 $\int_0^R x\,dx = R^2/2 \to +\infty$ 发散，故 $\int_{-\infty}^\infty x\,dx$ 严格发散（讲义第 105 页）！</p>`
        },
        {
          type: "proposition",
          labelEn: "Example 9.12 & Equation (9.4) — Infinite-Tail Power Threshold p > 1 (p. 104 · Wk3 Sem 2 Slide 3)",
          labelZh: "例 9.12 与判据式 (9.4) —— 无穷远幂函数反常积分收敛充要阈值 p > 1（第 104 页 · Seminar 2 第 3 页）",
          contentEn: String.raw`<p>How fast must $x^{-p}$ ($p \in \mathbb{R}$) decay as $x \to \infty$ so that the accumulated tail area stays finite? Lecture Notes Example 9.12 (p. 104, Eq. 9.4) establishes the fundamental benchmark on $[1, \infty)$:</p>
          $$\int_1^\infty x^{-p}\,dx \text{ converges } \iff p > 1, \qquad \text{and for } p > 1,\quad \int_1^\infty x^{-p}\,dx = \frac{1}{p - 1}. \tag{9.4}$$
          <p>Notice that at the borderline exponent $p = 1$, although $\frac{1}{x} \to 0$ as $x \to \infty$, its antiderivative $\log x$ still grows without bound ($\log R \to +\infty$), so vanishing at infinity ($\lim_{x\to\infty} f(x) = 0$) is <strong>NOT sufficient</strong> for $\int_1^\infty f(x)\,dx$ to converge!</p>`,
          contentZh: String.raw`<p>当 $x \to \infty$ 时，幂函数 $x^{-p}\ (p \in \mathbb{R})$ 至少要衰减多快，才能让无穷长尾部的总面积有限？讲义例 9.12（第 104 页式 9.4）给出了无穷区间反常积分的核心标尺：</p>
          $$\int_1^\infty x^{-p}\,dx \text{ 收敛 } \iff p > 1, \qquad \text{且当 } p > 1 \text{ 时，}\quad \int_1^\infty x^{-p}\,dx = \frac{1}{p - 1}. \tag{9.4}$$
          <p>特别注意临界指数 $p = 1$：尽管当 $x \to \infty$ 时被积函数 $\frac{1}{x} \to 0$，但其原函数 $\log x$ 仍无界增长（$\log R \to +\infty$），这直接证明了“被积函数在无穷远处趋于 $0$”<strong>绝不是</strong>无穷反常积分收敛的充分条件！</p>`,
          noteEn: String.raw`<p><strong>Why $p = 1$ Must Be Separated in Every Proof:</strong> The power antiderivative formula $\int x^{-p}\,dx = \frac{x^{1-p}}{1-p} + C$ divides by $1 - p$, which is illegal when $p = 1$. Always split a general-$p$ proof into three cases: $p > 1$, $p = 1$ ($\log x$), and $p < 1$.</p>`,
          noteZh: String.raw`<p><strong>为什么证明中必须单独分出 $p = 1$：</strong> 幂函数原函数公式 $\frac{x^{1-p}}{1-p}$ 的分母含 $1 - p$，在 $p = 1$ 时分母为零失效（此时原函数跳变为对数 $\log x$）。凡涉及含参指数 $p \in \mathbb{R}$ 的反常积分推导，务必按 $p > 1$、$p = 1$、$p < 1$ 三种情形分别讨论。</p>`,
          proofEn: String.raw`<p><strong>Complete Three-Case Proof of Equation (9.4) (Lecture Notes Example 9.12, p. 104):</strong></p>
          <ol>
            <li><strong>Set up the defining limit on $[1, R]$:</strong> Fix $p \in \mathbb{R}$. For every $R > 1$, $x \mapsto x^{-p}$ is continuous on $[1, R]$, hence Riemann integrable (Theorem 8.8). By Definition 9.10, $\int_1^\infty x^{-p}\,dx := \lim_{R\to\infty}\int_1^R x^{-p}\,dx$.</li>
            <li><strong>Case 1 ($p > 1$):</strong> Since $p \neq 1$, FTC Part II (Theorem 9.3) gives $\int_1^R x^{-p}\,dx = \left[\frac{x^{1-p}}{1 - p}\right]_1^R = \frac{R^{1-p} - 1}{1 - p}$. Because $1 - p < 0$ (i.e. $p - 1 > 0$), $\lim_{R\to\infty} R^{1-p} = \lim_{R\to\infty}\frac{1}{R^{p-1}} = 0$ (Section 3.11). Hence $\lim_{R\to\infty}\int_1^R x^{-p}\,dx = \frac{0 - 1}{1 - p} = \frac{1}{p - 1} \in \mathbb{R}$ (converges).</li>
            <li><strong>Case 2 ($p = 1$):</strong> By FTC Part II with $(\log x)' = \frac{1}{x}$ on $(0, \infty)$, $\int_1^R \frac{1}{x}\,dx = [\log x]_1^R = \log R - 0 = \log R$. Since $\lim_{R\to\infty}\log R = +\infty$, the improper integral diverges.</li>
            <li><strong>Case 3 ($p < 1$):</strong> Again $p \neq 1$, so $\int_1^R x^{-p}\,dx = \frac{R^{1-p} - 1}{1 - p}$, where now $1 - p > 0$. As $R \to \infty$, $R^{1-p} \to +\infty$ and $\frac{1}{1-p} > 0$, so $\frac{R^{1-p} - 1}{1 - p} \to +\infty$, and the improper integral diverges. Combining all three cases proves convergence $\iff p > 1$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>判据式 (9.4) 的三情形完整证明（讲义例 9.12，第 104 页）：</strong></p>
          <ol>
            <li><strong>写出截断定积分与定义极限：</strong> 固定 $p \in \mathbb{R}$。对任意 $R > 1$，$x \mapsto x^{-p}$ 在闭区间 $[1, R]$ 上连续从而可积（定理 8.8）。按定义 9.10，$\int_1^\infty x^{-p}\,dx := \lim_{R\to\infty}\int_1^R x^{-p}\,dx$。</li>
            <li><strong>情形一（$p > 1$）：</strong> 因 $p \neq 1$，由 FTC 第二部分（定理 9.3）得 $\int_1^R x^{-p}\,dx = \left[\frac{x^{1-p}}{1 - p}\right]_1^R = \frac{R^{1-p} - 1}{1 - p}$。此时指数 $1 - p < 0$（即 $p - 1 > 0$），故由 3.11 节基本渐近极限知 $\lim_{R\to\infty} R^{1-p} = \lim_{R\to\infty}\frac{1}{R^{p-1}} = 0$，从而极限存在且等于 $\frac{0 - 1}{1 - p} = \frac{1}{p - 1}$（收敛）。</li>
            <li><strong>情形二（$p = 1$）：</strong> 在 $(0, \infty)$ 上 $(\log x)' = \frac{1}{x}$，由定理 9.3 得 $\int_1^R \frac{1}{x}\,dx = [\log x]_1^R = \log R$。因 $\lim_{R\to\infty}\log R = +\infty$，故反常积分发散。</li>
            <li><strong>情形三（$p < 1$）：</strong> 此时 $1 - p > 0$，仍有 $\int_1^R x^{-p}\,dx = \frac{R^{1-p} - 1}{1 - p}$。当 $R \to \infty$ 时 $R^{1-p} \to +\infty$，除以正数 $1 - p$ 后趋于 $+\infty$，故反常积分发散。综上三情形，收敛当且仅当 $p > 1$。 $\square$</li>
          </ol>`
        },
        {
          type: "definition",
          labelEn: "Definitions 9.15 & 9.17, Example 9.16 & Equation (9.6) — Endpoint/Interior Singularities & Zero Power Threshold p < 1 (pp. 105–106)",
          labelZh: "定义 9.15、定义 9.17、例 9.16 与判据式 (9.6) —— 端点/内部无界瑕积分与零点幂奇点阈值 p < 1（第 105–106 页）",
          contentEn: String.raw`<p>When $f$ becomes unbounded near an endpoint or an interior point of a finite interval $[a, b]$ (so $f \notin \mathcal{R}([a, b])$ because Definition 8.4 requires boundedness), Section 9.3 (pp. 105–106, Figure 9.5) excises a tiny $\varepsilon$-buffer around the singularity and lets $\varepsilon \to 0^+$:</p>
          <ul>
            <li><strong>Definition 9.15 (Endpoint Improper Integral — Notes p. 105, Eq. 9.5):</strong> If $f \in \mathcal{R}([a + \varepsilon, b])$ for every sufficiently small $\varepsilon > 0$, define
            $$\int_a^b f(x)\,dx := \lim_{\varepsilon \to 0^+} \int_{a+\varepsilon}^b f(x)\,dx \tag{9.5}$$
            whenever this one-sided limit (also written $\varepsilon \downarrow 0$) exists as a finite real number. Analogously, for a singularity at the upper endpoint $b$, $\int_a^b f(x)\,dx := \lim_{\varepsilon \to 0^+}\int_a^{b-\varepsilon} f(x)\,dx$.</li>
            <li><strong>Example 9.16 &amp; Zero-Singularity Power Threshold (Notes pp. 105–106, Eq. 9.6):</strong> On $(0, 1]$, the convergence condition reverses Equation (9.4):
            $$\int_0^1 x^{-p}\,dx \text{ converges } \iff p < 1, \qquad \text{and for } p < 1,\quad \int_0^1 x^{-p}\,dx = \frac{1}{1 - p}. \tag{9.6}$$
            For instance, at $p = 1/2$ (Figure 9.5), $\int_\varepsilon^1 x^{-1/2}\,dx = [2\sqrt{x}]_\varepsilon^1 = 2(1 - \sqrt{\varepsilon}) \to 2$ as $\varepsilon \to 0^+$.</li>
            <li><strong>Definition 9.17 (Interior Singularity — Notes p. 106):</strong> If $f$ has a singularity at an interior point $c \in (a, b)$, define
            $$\int_a^b f(x)\,dx := \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$$
            <strong>only when BOTH one-sided endpoint improper integrals converge separately</strong> (i.e. $\lim_{\varepsilon_1 \to 0^+}\int_a^{c-\varepsilon_1} f$ and $\lim_{\varepsilon_2 \to 0^+}\int_{c+\varepsilon_2}^b f$ both exist and are finite). If either side diverges, $\int_a^b f(x)\,dx$ diverges.</li>
          </ul>
          <table class="course-table">
            <thead>
              <tr>
                <th>Benchmark Integral</th>
                <th>Defining Limit</th>
                <th>$p < 1$</th>
                <th>$p = 1$ ($\frac{1}{x}$)</th>
                <th>$p > 1$</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$\int_1^\infty x^{-p}\,dx$ (Eq. 9.4)</td>
                <td>$\lim_{R\to\infty}\int_1^R x^{-p}\,dx$</td>
                <td>Diverges ($+\infty$)</td>
                <td>Diverges ($\log R \to +\infty$)</td>
                <td><strong>Converges</strong> to $\frac{1}{p - 1}$</td>
              </tr>
              <tr>
                <td>$\int_0^1 x^{-p}\,dx$ (Eq. 9.6)</td>
                <td>$\lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-p}\,dx$</td>
                <td><strong>Converges</strong> to $\frac{1}{1 - p}$</td>
                <td>Diverges ($-\log\varepsilon \to +\infty$)</td>
                <td>Diverges ($+\infty$)</td>
              </tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p>当函数 $f$ 在有界区间 $[a, b]$ 的某端点或内点附近无界时（因违反定义 8.4 的有界性前提，故 $f \notin \mathcal{R}([a, b])$），讲义 9.3 节（第 105–106 页，图 9.5）先用微小正数 $\varepsilon > 0$ 挖去奇点邻域，再令 $\varepsilon \to 0^+$ 从区间内部单侧逼近：</p>
          <ul>
            <li><strong>定义 9.15（端点无界反常积分 / 瑕积分 —— 讲义第 105 页式 9.5）：</strong> 若对一切充分小的 $\varepsilon > 0$ 有 $f \in \mathcal{R}([a + \varepsilon, b])$，当右极限（亦记作 $\varepsilon \downarrow 0$）作为有限实数存在时，定义左端点反常积分为
            $$\int_a^b f(x)\,dx := \lim_{\varepsilon \to 0^+} \int_{a+\varepsilon}^b f(x)\,dx. \tag{9.5}$$
            对右端点 $b$ 处的奇点，对称地定义为 $\int_a^b f(x)\,dx := \lim_{\varepsilon \to 0^+}\int_a^{b-\varepsilon} f(x)\,dx$。</li>
            <li><strong>例 9.16 与零点幂奇点收敛充要阈值（讲义第 105–106 页式 9.6）：</strong> 在 $(0, 1]$ 上，幂函数收敛方向与无穷远式 (9.4) 完全反转：
            $$\int_0^1 x^{-p}\,dx \text{ 收敛 } \iff p < 1, \qquad \text{且当 } p < 1 \text{ 时，}\quad \int_0^1 x^{-p}\,dx = \frac{1}{1 - p}. \tag{9.6}$$
            例如当 $p = 1/2$ 时（图 9.5），$\int_\varepsilon^1 x^{-1/2}\,dx = [2\sqrt{x}]_\varepsilon^1 = 2(1 - \sqrt{\varepsilon}) \to 2\ (\varepsilon \to 0^+)$。</li>
            <li><strong>定义 9.17（内部奇点反常积分 —— 讲义第 106 页）：</strong> 若 $f$ 在开区间内点 $c \in (a, b)$ 处有奇点，则<strong>仅当左、右两个单侧端点反常积分 $\int_a^c f(x)\,dx$ 与 $\int_c^b f(x)\,dx$ 各自独立收敛时</strong>，才定义
            $$\int_a^b f(x)\,dx := \int_a^c f(x)\,dx + \int_c^b f(x)\,dx.$$
            若任一侧发散，则整个积分 $\int_a^b f(x)\,dx$ 判定发散。</li>
          </ul>
          <table class="course-table">
            <thead>
              <tr>
                <th>基准幂反常积分</th>
                <th>极限定义式</th>
                <th>$p < 1$</th>
                <th>$p = 1$（即 $\frac{1}{x}$）</th>
                <th>$p > 1$</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$\int_1^\infty x^{-p}\,dx$（式 9.4）</td>
                <td>$\lim_{R\to\infty}\int_1^R x^{-p}\,dx$</td>
                <td>发散（$+\infty$）</td>
                <td>发散（$\log R \to +\infty$）</td>
                <td><strong>收敛</strong>于 $\frac{1}{p - 1}$</td>
              </tr>
              <tr>
                <td>$\int_0^1 x^{-p}\,dx$（式 9.6）</td>
                <td>$\lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-p}\,dx$</td>
                <td><strong>收敛</strong>于 $\frac{1}{1 - p}$</td>
                <td>发散（$-\log\varepsilon \to +\infty$）</td>
                <td>发散（$+\infty$）</td>
              </tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<p><strong>Spotting Hidden Endpoint &amp; Interior Singularities (2018–19 Q6(b)(ii) Feedback):</strong> Unlike $\int_1^\infty$, where the symbol $\infty$ visibly flags an improper integral, endpoint/interior singularities look just like ordinary definite integrals! In 2018–19 Q6(b)(ii), Official Examiner Feedback noted that <em>"Most didn't realise that <code>ln x</code>"</em> (i.e. $\log x$) <em>"is not Riemann integrable on $[0, 1]$ due to its unboundedness"</em>—you MUST start with $\lim_{\varepsilon\to 0^+}\int_\varepsilon^2 \log x\,dx$! Note also that for $p \le 0$ (e.g. $p = 0$ or $p = -2$), $x^{-p} = x^{|p|}$ is bounded on $[0, 1]$, where Eq. (9.6) seamlessly agrees with the proper integral $\frac{1}{1 - p}$.</p>`,
          noteZh: String.raw`<p><strong>警惕“隐身”的奇点（2018–19 真题 Q6(b)(ii) 考官反馈点名）：</strong> 与一眼就能看见 $\infty$ 符号的无穷积分不同，无界瑕积分外表与普通定积分毫无二致！在 2018–19 考官 Feedback 中，阅卷人专门指出大多数考生没意识到 $\log x$ 在 $x \to 0^+$ 时无界、在闭区间上并非黎曼可积，必须先写 $\lim_{\varepsilon\to 0^+}\int_\varepsilon^2 \log x\,dx$。此外注意：当 $p \le 0$ 时，$x^{-p} = x^{|p|}$ 在 $[0, 1]$ 上有界（常义可积），式 (9.6) 给出的 $\frac{1}{1 - p}$ 与常义积分结果自然吻合。</p>`,
          proofEn: String.raw`<p><strong>Complete Three-Case Proof of Equation (9.6) (Lecture Notes Example 9.16, pp. 105–106):</strong></p>
          <ol>
            <li><strong>Set up the right-hand truncation on $[\varepsilon, 1]$:</strong> Fix $p \in \mathbb{R}$. For every $\varepsilon \in (0, 1)$, $x \mapsto x^{-p}$ is continuous on the closed subinterval $[\varepsilon, 1]$ (since $0 \notin [\varepsilon, 1]$), hence Riemann integrable (Theorem 8.8). By Definition 9.15, $\int_0^1 x^{-p}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-p}\,dx$.</li>
            <li><strong>Case 1 ($p < 1$):</strong> Since $p \neq 1$, FTC Part II (Theorem 9.3) gives $\int_\varepsilon^1 x^{-p}\,dx = \left[\frac{x^{1-p}}{1 - p}\right]_\varepsilon^1 = \frac{1 - \varepsilon^{1-p}}{1 - p}$. Because $1 - p > 0$, we have $\lim_{\varepsilon\to 0^+} \varepsilon^{1-p} = 0$, so $\lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-p}\,dx = \frac{1 - 0}{1 - p} = \frac{1}{1 - p} \in \mathbb{R}$ (converges).</li>
            <li><strong>Case 2 ($p = 1$):</strong> On $[\varepsilon, 1] \subset (0, \infty)$, FTC Part II gives $\int_\varepsilon^1 \frac{1}{x}\,dx = [\log x]_\varepsilon^1 = \log 1 - \log\varepsilon = -\log\varepsilon$. Since $\lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty$ (Section 3.11), $-\log\varepsilon \to +\infty$, so the improper integral diverges.</li>
            <li><strong>Case 3 ($p > 1$):</strong> Again $p \neq 1$, so $\int_\varepsilon^1 x^{-p}\,dx = \frac{1 - \varepsilon^{1-p}}{1 - p} = \frac{\varepsilon^{-(p-1)} - 1}{p - 1}$ with $p - 1 > 0$. As $\varepsilon \to 0^+$, $\varepsilon^{-(p-1)} = \frac{1}{\varepsilon^{p-1}} \to +\infty$, hence $\frac{\varepsilon^{-(p-1)} - 1}{p - 1} \to +\infty$, and the improper integral diverges. Combining all three cases proves convergence $\iff p < 1$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>判据式 (9.6) 的三情形完整证明（讲义例 9.16，第 105–106 页）：</strong></p>
          <ol>
            <li><strong>写出 $[\varepsilon, 1]$ 上的截断积分与右极限定义：</strong> 固定 $p \in \mathbb{R}$。对任意 $\varepsilon \in (0, 1)$，因 $0 \notin [\varepsilon, 1]$，函数 $x \mapsto x^{-p}$ 在闭区间 $[\varepsilon, 1]$ 上连续从而可积（定理 8.8）。由定义 9.15，$\int_0^1 x^{-p}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-p}\,dx$。</li>
            <li><strong>情形一（$p < 1$）：</strong> 因 $p \neq 1$，由定理 9.3 得 $\int_\varepsilon^1 x^{-p}\,dx = \left[\frac{x^{1-p}}{1 - p}\right]_\varepsilon^1 = \frac{1 - \varepsilon^{1-p}}{1 - p}$。此时指数 $1 - p > 0$，当 $\varepsilon \to 0^+$ 时 $\varepsilon^{1-p} \to 0$，故极限存在且等于 $\frac{1 - 0}{1 - p} = \frac{1}{1 - p}$（收敛）。</li>
            <li><strong>情形二（$p = 1$）：</strong> 在 $[\varepsilon, 1] \subset (0, \infty)$ 上由定理 9.3 得 $\int_\varepsilon^1 \frac{1}{x}\,dx = [\log x]_\varepsilon^1 = 0 - \log\varepsilon = -\log\varepsilon$。因 $\lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty$（3.11 节），故 $-\log\varepsilon \to +\infty$，反常积分发散。</li>
            <li><strong>情形三（$p > 1$）：</strong> 此时 $p - 1 > 0$，变形得 $\int_\varepsilon^1 x^{-p}\,dx = \frac{1 - \varepsilon^{1-p}}{1 - p} = \frac{\varepsilon^{-(p-1)} - 1}{p - 1}$。当 $\varepsilon \to 0^+$ 时 $\varepsilon^{-(p-1)} = \frac{1}{\varepsilon^{p-1}} \to +\infty$，除以正数 $p - 1$ 后趋于 $+\infty$，故反常积分发散。综上三情形，收敛当且仅当 $p < 1$。 $\square$</li>
          </ol>`
        },
        {
          type: "warning",
          labelEn: "Three Red-Line Prohibitions in Improper Integrals (Notes pp. 103–107 & 2019–20 Q11(a) Examiner Feedback)",
          labelZh: "反常积分三大红线禁忌（讲义第 103–107 页 & 2019–20 真题 Q11(a) 考官点名警告）",
          contentEn: String.raw`<p>Both the Lecture Notes (pp. 103–107, Exercise 9.18(6, 9)) and Official Examiner Feedback penalise three recurring errors in improper-integral questions:</p>
          <ol>
            <li><strong>Prohibition 1 — Writing $[-e^{-x}]_0^\infty$ Without a Limit:</strong><ul>
              <li><em>Common Error:</em> Writing $\int_0^\infty e^{-x}\,dx = [-e^{-x}]_0^\infty = -e^{-\infty} - (-e^0) = 1$.</li>
              <li><em>Why It Is Wrong (Notes p. 103 &amp; Exercise 9.18(6)):</em> The bracket notation $[G(x)]_a^b = G(b) - G(a)$ requires $b$ to belong to the real domain of $G$, whereas $\infty \notin \mathbb{R}$!</li>
              <li><em>Correct Form:</em> Always write the defining limit first: $\int_0^\infty e^{-x}\,dx := \lim_{R\to\infty}\int_0^R e^{-x}\,dx = \lim_{R\to\infty}[-e^{-x}]_0^R = \lim_{R\to\infty}(1 - e^{-R}) = 1$.</li>
            </ul></li>
            <li><strong>Prohibition 2 — Cancelling Divergent Halves via Symmetric Cauchy Principal Value:</strong><ul>
              <li><em>Common Error:</em> Claiming $\int_{-\infty}^\infty x^3\,dx = 0$ because $\int_{-R}^R x^3\,dx = 0$, or claiming $\int_{-1}^1 \frac{1}{x}\,dx = 0$ by odd symmetry.</li>
              <li><em>Why It Is Wrong (Defs. 9.13 &amp; 9.17):</em> Both halves must converge <em>independently</em>. Here $\int_0^R x^3\,dx = \frac{R^4}{4} \to +\infty$ as $R \to \infty$, and $\int_\varepsilon^1 \frac{1}{x}\,dx = -\log\varepsilon \to +\infty$ as $\varepsilon \to 0^+$, so both improper integrals <strong>diverge</strong>!</li>
              <li><em>Correct Form:</em> Split at $c = 0$; as soon as one side ($\int_0^\infty x^3\,dx$ or $\int_0^1 \frac{1}{x}\,dx$) is shown to diverge, conclude immediately that the full integral diverges.</li>
            </ul></li>
            <li><strong>Prohibition 3 — Leaving $x = 0$ Undefined When Constructing an Unbounded Function on $[0, 1]$ (2019–20 Q11(a) Official Feedback):</strong><ul>
              <li><em>Common Error:</em> When asked for <em>"an unbounded function on $[0, 1]$ with convergent improper integral"</em>, writing simply $f(x) = \frac{1}{\sqrt{x}}$.</li>
              <li><em>Why It Loses Marks (Examiner Feedback verbatim):</em> <em>"Please note that the counterexample should have definition at $0$ as well. So $f(x) = \frac{1}{\sqrt{x}}$ is not correct as it has no definition at $x = 0$."</em> A function "on $[0, 1]$" must have domain $[0, 1]$, not $(0, 1]$!</li>
              <li><em>Correct Form:</em> Define $f : [0, 1] \to \mathbb{R}$ piecewise by setting $f(x) = x^{-1/2}$ for $x \in (0, 1]$ and $f(0) = 0$ (any real value at $0$ works). Then $f$ is defined on all of $[0, 1]$, unbounded as $x \to 0^+$, and $\int_0^1 f(x)\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-1/2}\,dx = 2$.</li>
            </ul></li>
          </ol>`,
          contentZh: String.raw`<p>讲义正文（第 103–107 页、习题 9.18 第 6、9 问）与历年官方考官 Feedback 反复强调反常积分答题中的三大扣分红线：</p>
          <ol>
            <li><strong>禁忌一 —— 不写 $\lim$ 直接把 $\infty$ 代入方括号写 $[-e^{-x}]_0^\infty$：</strong><ul>
              <li><em>常见错误写法：</em> 直接写 $\int_0^\infty e^{-x}\,dx = [-e^{-x}]_0^\infty = -e^{-\infty} + e^0 = 1$。</li>
              <li><em>为什么错（讲义第 103 页 &amp; 习题 9.18(6)）：</em> 牛顿–莱布尼茨记号 $[G(x)]_a^b = G(b) - G(a)$ 要求上下限属于 $G$ 的实数定义域，而 $\infty \notin \mathbb{R}$ 根本不是实数！</li>
              <li><em>正确规范写法：</em> 第一步永远先写定义极限 $\int_0^\infty e^{-x}\,dx := \lim_{R\to\infty}\int_0^R e^{-x}\,dx = \lim_{R\to\infty}[-e^{-x}]_0^R = \lim_{R\to\infty}(1 - e^{-R}) = 1$。</li>
            </ul></li>
            <li><strong>禁忌二 —— 对 $\int_{-\infty}^\infty x^3\,dx$ 或 $\int_{-1}^1 \frac{1}{x}\,dx$ 滥用奇函数对称抵消（柯西主值陷阱）：</strong><ul>
              <li><em>常见错误写法：</em> 由奇对称性 $\int_{-R}^R x^3\,dx = 0$ 断言 $\int_{-\infty}^\infty x^3\,dx = 0$，或断言 $\int_{-1}^1 \frac{1}{x}\,dx = 0$。</li>
              <li><em>为什么错（定义 9.13 &amp; 定义 9.17）：</em> 全实轴与内部奇点反常积分要求左右两支<em>各自独立收敛</em>（第 11 章命题 11.13 的奇函数积分归零性质仅对常义可积或已收敛的反常积分成立！）。因 $\int_0^R x^3\,dx = \frac{R^4}{4} \to +\infty$ 且 $\int_\varepsilon^1 \frac{1}{x}\,dx = -\log\varepsilon \to +\infty$，两者均<strong>严格发散</strong>！</li>
              <li><em>正确规范写法：</em> 先在 $c = 0$ 处拆分，证明右半支 $\int_0^\infty x^3\,dx$（或 $\int_0^1 \frac{1}{x}\,dx$）发散，即可直接判定原反常积分发散。</li>
            </ul></li>
            <li><strong>禁忌三 —— 构造闭区间 $[0, 1]$ 上无界函数时漏补单点定义 $f(0) = 0$（2019–20 真题 Q11(a) 考官点名警告）：</strong><ul>
              <li><em>常见错误写法：</em> 当题目要求举出“定义在 $[0, 1]$ 上且反常积分收敛的无界函数”时，只写一行 $f(x) = \frac{1}{\sqrt{x}}$。</li>
              <li><em>为什么扣分（考官 Feedback 原话）：</em> 考官明确批注 <em>"$f(x) = \frac{1}{\sqrt{x}}$ is not correct as it has no definition at $x = 0$"</em>——“on $[0, 1]$”意味着定义域必须完整覆盖闭区间 $[0, 1]$，而 $1/\sqrt{x}$ 的定义域仅为半开区间 $(0, 1]$！</li>
              <li><em>正确规范写法：</em> 用分段函数显式补齐原点取值：当 $x \in (0, 1]$ 时令 $f(x) = x^{-1/2}$，当 $x = 0$ 时令 $f(0) = 0$（赋任意实数均可）。此时 $f : [0, 1] \to \mathbb{R}$ 处处有定义、在 $0^+$ 附近无界，且 $\int_0^1 f(x)\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-1/2}\,dx = 2$ 收敛。</li>
            </ul></li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-9-8",
      sourceEn: "Lecture Notes Exercise 9.8 (The Fundamental Theorem of Calculus, p. 102 / PDF p. 108 · Week 3 Seminar 2 Slides 2 & 4)",
      sourceZh: "讲义习题 9.8（微积分基本定理全 6 问，第 102 页 / PDF p. 108 · Week 3 Seminar 2 第 2、4 页）",
      questionEn: String.raw`<ol>
        <li>Use FTC Part I to differentiate $F(x) = \displaystyle\int_1^x (1 + t^4)\,dt$. State the hypothesis that permits the conclusion.</li>
        <li>Use FTC Part II to evaluate $\displaystyle\int_{-1}^2 (2x + 3)\,dx$.</li>
        <li>Find an antiderivative and evaluate $\displaystyle\int_0^\pi (2\sin x + 3\cos x)\,dx$.</li>
        <li>Explain which part of the Fundamental Theorem is being used in each of the first three parts.</li>
        <li>For $f(x) = \operatorname{sgn}(x)$, verify the calculation $\displaystyle\int_0^x f(t)\,dt = |x|$ separately for $x > 0$ and $x < 0$.</li>
        <li>Let $g(0) = -5$ and $g(x) = x^2$ for $x \neq 0$. Find $G(x) = \displaystyle\int_0^x g(t)\,dt$ and compare $G'(0)$ with $g(0)$.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>利用微积分基本定理第一部分（FTC Part I）对 $F(x) = \displaystyle\int_1^x (1 + t^4)\,dt$ 求导，并指明保证结论成立的前提条件。</li>
        <li>利用微积分基本定理第二部分（FTC Part II）计算 $\displaystyle\int_{-1}^2 (2x + 3)\,dx$。</li>
        <li>找出一个原函数并计算 $\displaystyle\int_0^\pi (2\sin x + 3\cos x)\,dx$。</li>
        <li>说明前 3 小问各自使用了微积分基本定理的哪一部分。</li>
        <li>对符号函数 $f(x) = \operatorname{sgn}(x)$，分别按 $x > 0$ 与 $x < 0$ 两种情形验证 $\displaystyle\int_0^x f(t)\,dt = |x|$。</li>
        <li>设 $g(0) = -5$，当 $x \neq 0$ 时 $g(x) = x^2$。求累积函数 $G(x) = \displaystyle\int_0^x g(t)\,dt$，并比较 $G'(0)$ 与 $g(0)$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Distinguish differentiating a variable-limit integral via FTC Part I (Theorem 9.1) from evaluating a fixed-interval integral via FTC Part II (Theorem 9.3), and handle discontinuous integrands piecewise via Proposition 8.14 and orientation Eq. (8.3).</p>
      <ol>
        <li><strong>Differentiating $F(x)$ via FTC Part I:</strong> The integrand $f(t) = 1 + t^4$ is a polynomial and is therefore <strong>continuous on $\mathbb{R}$</strong> (hence continuous on every closed bounded interval $[a, b]$). For any $x \in \mathbb{R}$, pick $a < \min\{1, x\}$ and $b > \max\{1, x\}$ so that $x \in (a, b)$; by oriented additivity, $F(x) = \int_a^x (1 + t^4)\,dt - \int_a^1 (1 + t^4)\,dt$, where the second term is constant. Applying Theorem 9.1 on $[a, b]$ gives $F'(x) = 1 + x^4$ for all $x \in \mathbb{R}$.</li>
        <li><strong>Evaluating $\int_{-1}^2 (2x + 3)\,dx$:</strong> Here $f(x) = 2x + 3$ is continuous on $[-1, 2]$, and $G(x) = x^2 + 3x$ is continuous on $[-1, 2]$ and differentiable on $(-1, 2)$ with $G'(x) = 2x + 3$. By Theorem 9.3 (FTC Part II),
        $$\int_{-1}^2 (2x + 3)\,dx = \bigl[x^2 + 3x\bigr]_{-1}^2 = (4 + 6) - (1 - 3) = 10 - (-2) = 12.$$</li>
        <li><strong>Evaluating $\int_0^\pi (2\sin x + 3\cos x)\,dx$:</strong> The integrand is continuous on $[0, \pi]$, and $G(x) = -2\cos x + 3\sin x$ satisfies $G'(x) = 2\sin x + 3\cos x$ on $\mathbb{R}$. By Theorem 9.3,
        $$\int_0^\pi (2\sin x + 3\cos x)\,dx = \bigl[-2\cos x + 3\sin x\bigr]_0^\pi = \bigl(-2(-1) + 0\bigr) - \bigl(-2(1) + 0\bigr) = 2 - (-2) = 4.$$</li>
        <li><strong>Which part of FTC applies where:</strong> Part 1 differentiates an accumulation function with respect to its moving upper limit $x$ without computing an antiderivative first, so it uses <strong>FTC Part I (Theorem 9.1)</strong>. Parts 2 and 3 evaluate definite integrals over fixed intervals by finding an antiderivative $G$ and forming $G(b) - G(a)$, so both use <strong>FTC Part II (Theorem 9.3, Newton–Leibniz formula)</strong>.</li>
        <li><strong>Piecewise verification for $\operatorname{sgn}(x)$:</strong><ul>
          <li><em>For $x > 0$:</em> On $[0, x]$, $\operatorname{sgn}(t) = 1$ for $t \in (0, x]$ and $\operatorname{sgn}(0) = 0$. Since it differs from the constant function $1$ only at $t = 0$, Proposition 8.14 and Example 8.6 give $\int_0^x \operatorname{sgn}(t)\,dt = \int_0^x 1\,dt = x = |x|$.</li>
          <li><em>For $x < 0$:</em> By orientation convention Eq. (8.3), $\int_0^x \operatorname{sgn}(t)\,dt = -\int_x^0 \operatorname{sgn}(t)\,dt$. On $[x, 0]$, $\operatorname{sgn}(t) = -1$ for $t \in [x, 0)$ and $\operatorname{sgn}(0) = 0$; by Proposition 8.14 and Example 8.6, $-\int_x^0 (-1)\,dt = -\bigl((-1)(0 - x)\bigr) = -x = |x|$ (and at $x = 0$, $\int_0^0 f(t)\,dt = 0 = |0|$).</li>
        </ul></li>
        <li><strong>Single-point modification of $t^2$:</strong> On any closed bounded interval, $g(t)$ differs from the continuous function $h(t) = t^2$ only at the single point $t = 0$. By Proposition 8.14 and FTC Part II applied to $h(t) = t^2$ (antiderivative $t^3/3$), for every $x \ge 0$ we get $G(x) = \int_0^x t^2\,dt = \frac{x^3}{3}$, and for $x < 0$ orientation gives $G(x) = -\int_x^0 g(t)\,dt = -\int_x^0 t^2\,dt = -\left(0 - \frac{x^3}{3}\right) = \frac{x^3}{3}$. Thus $G(x) = \frac{x^3}{3}$ for all $x \in \mathbb{R}$, so $G$ is differentiable at $0$ with
        $$G'(0) = \left.\bigl(x^2\bigr)\right|_{x=0} = 0 \neq -5 = g(0).$$
        Just as in Example 9.7, $G'(0)$ matches $\lim_{t\to 0} g(t) = 0$ rather than the isolated value $g(0) = -5$.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 明确区分对变上限积分直接求导（FTC 第一部分，定理 9.1）与借原函数端点作差求定积分（FTC 第二部分，定理 9.3），对含间断点的被积函数结合单点修改不变性（命题 8.14）与定向约定式 (8.3) 分段处理。</p>
      <ol>
        <li><strong>用 FTC 第一部分求 $F'(x)$：</strong> 被积函数 $f(t) = 1 + t^4$ 为多项式，故在 <strong>$\mathbb{R}$ 上处处连续</strong>（从而在任意有界闭区间 $[a, b]$ 上连续）。对任意 $x \in \mathbb{R}$，任取 $a < \min\{1, x\}$ 与 $b > \max\{1, x\}$ 使 $x \in (a, b)$；由定向可加性知 $F(x) = \int_a^x (1 + t^4)\,dt - \int_a^1 (1 + t^4)\,dt$（后一项为常数），在 $[a, b]$ 上应用定理 9.1 立得对一切 $x \in \mathbb{R}$ 有 $F'(x) = 1 + x^4$。</li>
        <li><strong>用 FTC 第二部分计算 $\int_{-1}^2 (2x + 3)\,dx$：</strong> 因 $2x + 3$ 在 $[-1, 2]$ 上连续，取原函数 $G(x) = x^2 + 3x$（在 $[-1, 2]$ 连续、$(-1, 2)$ 可导且 $G'(x) = 2x + 3$），由定理 9.3 得
        $$\int_{-1}^2 (2x + 3)\,dx = \bigl[x^2 + 3x\bigr]_{-1}^2 = (4 + 6) - (1 - 3) = 12.$$</li>
        <li><strong>求原函数并计算 $\int_0^\pi (2\sin x + 3\cos x)\,dx$：</strong> 被积函数在 $[0, \pi]$ 上连续，取原函数 $G(x) = -2\cos x + 3\sin x$（注意 $(\cos x)' = -\sin x$ 的正负号！），由定理 9.3 得
        $$\int_0^\pi (2\sin x + 3\cos x)\,dx = \bigl[-2\cos x + 3\sin x\bigr]_0^\pi = (2 + 0) - (-2 + 0) = 4.$$</li>
        <li><strong>前三问调用的定理分支区分：</strong> 第 1 问对变动上限 $x$ 的累积积分直接求导而无需先算原函数，调用的是<strong>FTC 第一部分（定理 9.1）</strong>；第 2、3 问在固定区间上借原函数两端点之差求定积分数值，调用的均是<strong>FTC 第二部分（定理 9.3，牛顿–莱布尼茨公式）</strong>。</li>
        <li><strong>分段验证 $\int_0^x \operatorname{sgn}(t)\,dt = |x|$：</strong><ul>
          <li><em>当 $x > 0$ 时：</em> 在 $[0, x]$ 上，$\operatorname{sgn}(t)$ 仅在单点 $t = 0$ 处异于常值函数 $1$，由命题 8.14 与例 8.6 得 $\int_0^x \operatorname{sgn}(t)\,dt = \int_0^x 1\,dt = x = |x|$。</li>
          <li><em>当 $x < 0$ 时：</em> 由定向约定式 (8.3) 先翻转上下限得 $\int_0^x \operatorname{sgn}(t)\,dt = -\int_x^0 \operatorname{sgn}(t)\,dt$。在 $[x, 0]$ 上被积函数仅在 $t = 0$ 处异于常值函数 $-1$，由命题 8.14 得 $-\int_x^0 (-1)\,dt = -\bigl((-1)(0 - x)\bigr) = -x = |x|$（且 $x = 0$ 时积分值为 $0 = |0|$）。</li>
        </ul></li>
        <li><strong>单点修改二次函数的累积效果：</strong> 在任意闭区间上，$g(t)$ 与连续函数 $t^2$ 仅在单点 $t = 0$ 处取值不同。由命题 8.14 及对 $t^2$ 应用定理 9.3，当 $x \ge 0$ 时 $G(x) = \int_0^x t^2\,dt = \frac{x^3}{3}$；当 $x < 0$ 时由定向约定 $G(x) = -\int_x^0 g(t)\,dt = -\int_x^0 t^2\,dt = \frac{x^3}{3}$。故对一切 $x \in \mathbb{R}$ 恒有 $G(x) = \frac{x^3}{3}$，从而 $G$ 在 $0$ 处可导且
        $$G'(0) = 0 \neq -5 = g(0).$$
        与例 9.7 完全一致：可去间断不破坏累积函数的可导性，但 $G'(0)$ 反映的是邻域极限 $\lim_{t\to 0} g(t) = 0$，而非孤立点赋值 $g(0) = -5$。</li>
      </ol>`,
      keyPointEn: String.raw`Seminar 2 Slide 2 diagnostic rule: ask first whether you are differentiating a moving-endpoint integral (FTC Part I, check continuity of $f$) or evaluating a fixed-endpoint integral via an antiderivative (FTC Part II, check continuity of $f$ and $G' = f$); for $x < a$ in $\int_a^x f$, flip limits via $-\int_x^a f$ before applying $[x, a]$ bounds.`,
      keyPointZh: String.raw`Seminar 2 第 2 页破题口诀：先分辨是对变限积分求导（套 FTC I，核验被积函数连续）还是算定积分数值（套 FTC II，核验连续并找原函数）；分段讨论 $x < a$ 时的 $\int_a^x f$ 务必先用定向公式化为 $-\int_x^a f$。`
    },
    {
      id: "mfc-lec-9-9",
      sourceEn: "Lecture Notes Exercise 9.9 (Diagnosing FTC hypotheses, p. 103 / PDF p. 109 · Week 3 Seminar 2 Slide 2)",
      sourceZh: "讲义习题 9.9（微积分基本定理前提与推论真伪诊断全 4 问，第 103 页 / PDF p. 109 · Week 3 Seminar 2 第 2 页）",
      questionEn: String.raw`<p>Decide whether each argument is valid. If it is invalid, identify the missing hypothesis or incorrect conclusion. Use the examples in Section 9.2 (and Chapter 8) to support your answers.</p>
      <ol>
        <li>Since every bounded function is Riemann integrable, $1_{\mathbb{Q}}$ has an accumulation function to which Part I applies.</li>
        <li>If $f$ is continuous on $[a, b]$, then $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ for $x \in (a, b)$.</li>
        <li>Changing $f(a)$ alone must change $\displaystyle\int_a^b f(x)\,dx$, because the integrand has changed.</li>
        <li>If an integrable function is discontinuous at $c$, then its accumulation function can never be differentiable at $c$.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列每条论证是否正确；若不正确，指出缺失的前提条件或错误的结论，并引用 9.2 节（及第 8 章）的具体例子加以佐证。</p>
      <ol>
        <li>因为每个有界函数都黎曼可积，所以狄利克雷函数 $1_{\mathbb{Q}}$ 具有累积函数，且可对其应用微积分基本定理第一部分。</li>
        <li>若 $f$ 在 $[a, b]$ 上连续，则对 $x \in (a, b)$ 有 $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$。</li>
        <li>单独改变左端点函数值 $f(a)$ 必定改变定积分 $\displaystyle\int_a^b f(x)\,dx$ 的值，因为被积函数已经改变了。</li>
        <li>若一个黎曼可积函数在点 $c$ 处不连续，则它的累积函数在点 $c$ 处绝不可能可导。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Test each claim against the exact direction of implication among boundedness, Riemann integrability, continuity of $f$, and differentiability of the accumulation function $F$.</p>
      <ol>
        <li><strong>Invalid (fails at both premise and FTC hypothesis):</strong> Boundedness does <em>not</em> imply Riemann integrability! The Dirichlet function $1_{\mathbb{Q}}$ satisfies $0 \le 1_{\mathbb{Q}}(x) \le 1$, yet by Proposition 8.11 (p. 94) it is <strong>not Riemann integrable</strong> on any $[a, x]$ with $x > a$ ($U - L = x - a > 0$), so the accumulation function $\int_a^x 1_{\mathbb{Q}}(t)\,dt$ is not even defined. Moreover, $1_{\mathbb{Q}}$ is discontinuous everywhere, violating Theorem 9.1's continuity hypothesis.</li>
        <li><strong>Valid:</strong> This is the exact statement of <strong>Theorem 9.1 (FTC Part I, pp. 98–99)</strong>. Continuity of $f$ on $[a, b]$ guarantees both that $f \in \mathcal{R}([a, x])$ for every $x \in [a, b]$ (Theorem 8.8, so $F(x) = \int_a^x f(t)\,dt$ is well defined) and that $F$ is differentiable on the open interval $(a, b)$ with $F'(x) = f(x)$.</li>
        <li><strong>Invalid (incorrect conclusion):</strong> Assuming $f \in \mathcal{R}([a, b])$ and $f(a)$ is changed to another finite real number, <strong>Proposition 8.14 (p. 96)</strong> proves that changing a single point value preserves Riemann integrability and leaves $\int_a^b f(x)\,dx$ <strong>completely unchanged</strong>. Supporting example: in Example 8.15 / Example 9.7, modifying the constant function $1$ on $[0, b]$ ($b > 0$) by setting $f(0) = 100$ still gives $\int_0^b f(x)\,dx = b = \int_0^b 1\,dx$.</li>
        <li><strong>Invalid (incorrect converse/contrapositive claim):</strong> Continuity at $c$ is sufficient for $F'(c) = f(c)$, <em>not</em> necessary for differentiability of $F$ at $c$! While a jump discontinuity can destroy differentiability (Example 9.6: $f = \operatorname{sgn}$ is discontinuous at $0$ and $F(x) = |x|$ is not differentiable at $0$), <strong>Example 9.7 (p. 102)</strong> ($f(0) = 100$, $f(x) = 1$ for $x \neq 0$) is integrable and discontinuous at $c = 0$, yet its accumulation function $F(x) = \int_0^x f(t)\,dt = x$ <strong>is differentiable at $0$</strong> with $F'(0) = 1$ (only the equality $F'(0) = f(0)$ fails, since $1 \neq 100$).</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 逐条核验“有界性、黎曼可积性、被积函数连续性与累积函数可导性”之间的单向推出关系，并用第 8–9 章标准反例检验逆命题或伪逆否命题。</p>
      <ol>
        <li><strong>不正确（前提与定理条件双重错误）：</strong> “有界”<em>推不出</em>“黎曼可积”！狄利克雷函数 $1_{\mathbb{Q}}$ 虽有界（取值 $0$ 或 $1$），但由命题 8.11（第 94 页）知它在任何非退化闭区间 $[a, x]\ (x > a)$ 上<strong>均不可积</strong>（上下和之差恒为 $x - a > 0$），因此累积函数 $\int_a^x 1_{\mathbb{Q}}(t)\,dt$ 根本无定义；此外 $1_{\mathbb{Q}}$ 处处不连续，也不满足定理 9.1 的连续前提。</li>
        <li><strong>正确：</strong> 这正是<strong>定理 9.1（微积分基本定理第一部分，第 98–99 页）</strong>的标准陈述。$f$ 在 $[a, b]$ 上连续既由定理 8.8 保证了累积函数良定义，又保证了它在开区间 $(a, b)$ 内每一点可导且导数为 $f(x)$。</li>
        <li><strong>不正确（结论错误）：</strong> 对可积函数 $f \in \mathcal{R}([a, b])$，将单点值 $f(a)$ 改为任意有限实数后，由<strong>命题 8.14（第 96 页）</strong>知新函数依然黎曼可积，且定积分 $\int_a^b f(x)\,dx$ 的数值<strong>丝毫不变</strong>。佐证算例：例 8.15 与例 9.7 中将常值函数 $1$ 在左端点 $0$ 处改为 $f(0) = 100$，在 $[0, b]\ (b > 0)$ 上的积分仍为 $b$。</li>
        <li><strong>不正确（把充分条件误当成可导的必要条件）：</strong> 虽然跳跃间断点确实会导致累积函数不可导（如例 9.6 中 $\operatorname{sgn}(x)$ 在 $0$ 处跳跃，$F(x) = |x|$ 在 $0$ 处不可导），但<strong>例 9.7（第 102 页）</strong>给出了直接反例：$f(0) = 100$、$x \neq 0$ 时 $f(x) = 1$ 在 $c = 0$ 处不连续，然而其累积函数 $F(x) = \int_0^x f(t)\,dt = x$ <strong>在 $0$ 处完全可导</strong>（$F'(0) = 1$），失效的仅仅是等式 $F'(0) = f(0)$（因 $1 \neq 100$）！</li>
      </ol>`,
      keyPointEn: String.raw`Keep the three logical arrows straight: Continuous $\implies$ Integrable (not $\Longleftarrow$: $\operatorname{sgn}$); Bounded $\Longleftarrow$ Integrable (not $\implies$: $1_{\mathbb{Q}}$); $f$ continuous at $c \implies F'(c) = f(c)$ (not "$f$ discontinuous $\implies F$ non-differentiable": Example 9.7!).`,
      keyPointZh: String.raw`牢记三条单向逻辑链：连续 $\implies$ 可积（反之不真：$\operatorname{sgn}$）；可积 $\implies$ 有界（反之不真：$1_{\mathbb{Q}}$）；$f$ 在 $c$ 连续 $\implies F'(c)=f(c)$（但 $f$ 不连续未必导致 $F$ 不可导：例 9.7 单点脉冲反例！）。`
    },
    {
      id: "mfc-lec-9-18",
      sourceEn: "Lecture Notes Exercise 9.18 (Improper integrals, pp. 106–107 / PDF pp. 112–113 · Week 3 Seminar 2 Slide 3)",
      sourceZh: "讲义习题 9.18（反常积分全 9 问 —— 先写定义极限再求值，第 106–107 页 / PDF pp. 112–113 · Week 3 Seminar 2 第 3 页）",
      questionEn: String.raw`<p><em>Instruction (verbatim from Lecture Notes p. 106):</em> In every part, write the defining limit before evaluating the integral.</p>
      <ol>
        <li>Determine whether $\displaystyle\int_1^\infty \frac{1}{x^3}\,dx$ converges, and find its value if it does.</li>
        <li>Determine whether $\displaystyle\int_1^\infty x^{-1/2}\,dx$ converges.</li>
        <li>Evaluate $\displaystyle\int_0^1 x^{-1/2}\,dx$.</li>
        <li>Determine whether $\displaystyle\int_0^1 \frac{1}{x^2}\,dx$ converges.</li>
        <li>Evaluate $\displaystyle\int_0^\infty e^{-2x}\,dx$.</li>
        <li>Explain why writing $[-e^{-x}]_0^\infty$ without a limit is not a definition.</li>
        <li>Evaluate $\displaystyle\int_{-\infty}^0 e^{3x}\,dx$.</li>
        <li>Using $\arctan R \to \pi/2$ as $R \to \infty$ and $\arctan R \to -\pi/2$ as $R \to -\infty$, show that $\displaystyle\int_{-\infty}^\infty \frac{1}{1 + x^2}\,dx$ converges and equals $\pi$.</li>
        <li>Explain why $\displaystyle\int_{-\infty}^\infty x^3\,dx$ diverges, although $\displaystyle\int_{-R}^R x^3\,dx = 0$ for every $R > 0$.</li>
      </ol>`,
      questionZh: String.raw`<p><em>讲义第 106 页答题指令：</em>在每一问中，必须先写出反常积分的定义极限，再计算截断积分。</p>
      <ol>
        <li>判断 $\displaystyle\int_1^\infty \frac{1}{x^3}\,dx$ 是否收敛；若收敛，求出其值。</li>
        <li>判断 $\displaystyle\int_1^\infty x^{-1/2}\,dx$ 是否收敛。</li>
        <li>计算 $\displaystyle\int_0^1 x^{-1/2}\,dx$。</li>
        <li>判断 $\displaystyle\int_0^1 \frac{1}{x^2}\,dx$ 是否收敛。</li>
        <li>计算 $\displaystyle\int_0^\infty e^{-2x}\,dx$。</li>
        <li>解释为什么不写极限而直接写 $[-e^{-x}]_0^\infty$ 不能作为定义。</li>
        <li>计算 $\displaystyle\int_{-\infty}^0 e^{3x}\,dx$。</li>
        <li>利用 $R \to \infty$ 时 $\arctan R \to \pi/2$ 及 $R \to -\infty$ 时 $\arctan R \to -\pi/2$，证明 $\displaystyle\int_{-\infty}^\infty \frac{1}{1 + x^2}\,dx$ 收敛且等于 $\pi$。</li>
        <li>解释为什么尽管对一切 $R > 0$ 都有 $\displaystyle\int_{-R}^R x^3\,dx = 0$，反常积分 $\displaystyle\int_{-\infty}^\infty x^3\,dx$ 却发散。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Replace every infinite bound or endpoint singularity by a finite closed truncation ($[a, R]$, $[R, b]$, or $[\varepsilon, 1]$), evaluate the proper integral by FTC Part II, and take independent Chapter 3 limits.</p>
      <ol>
        <li><strong>$\int_1^\infty \frac{1}{x^3}\,dx$:</strong> By Definition 9.10,
        $$\int_1^\infty \frac{1}{x^3}\,dx := \lim_{R\to\infty}\int_1^R x^{-3}\,dx = \lim_{R\to\infty}\left[-\frac{1}{2x^2}\right]_1^R = \lim_{R\to\infty}\left(\frac{1}{2} - \frac{1}{2R^2}\right) = \frac{1}{2}.$$
        Since the limit is finite, the integral <strong>converges to $\frac{1}{2}$</strong> (matching Eq. 9.4 with $p = 3 > 1$).</li>
        <li><strong>$\int_1^\infty x^{-1/2}\,dx$:</strong> By Definition 9.10,
        $$\int_1^\infty x^{-1/2}\,dx := \lim_{R\to\infty}\int_1^R x^{-1/2}\,dx = \lim_{R\to\infty}\bigl[2\sqrt{x}\bigr]_1^R = \lim_{R\to\infty}\bigl(2\sqrt{R} - 2\bigr) = +\infty.$$
        Since the limit is not finite, the integral <strong>diverges</strong> (matching Eq. 9.4 with $p = \frac{1}{2} < 1$).</li>
        <li><strong>$\int_0^1 x^{-1/2}\,dx$:</strong> The integrand is unbounded as $x \to 0^+$. By Definition 9.15,
        $$\int_0^1 x^{-1/2}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-1/2}\,dx = \lim_{\varepsilon\to 0^+}\bigl[2\sqrt{x}\bigr]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\bigl(2 - 2\sqrt{\varepsilon}\bigr) = 2.$$
        Hence the integral <strong>converges and equals $2$</strong> (matching Eq. 9.6 with $p = \frac{1}{2} < 1$).</li>
        <li><strong>$\int_0^1 \frac{1}{x^2}\,dx$:</strong> The integrand is unbounded as $x \to 0^+$. By Definition 9.15,
        $$\int_0^1 \frac{1}{x^2}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-2}\,dx = \lim_{\varepsilon\to 0^+}\left[-\frac{1}{x}\right]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\left(\frac{1}{\varepsilon} - 1\right) = +\infty.$$
        Hence the integral <strong>diverges</strong> (matching Eq. 9.6 with $p = 2 > 1$).</li>
        <li><strong>$\int_0^\infty e^{-2x}\,dx$:</strong> By Definition 9.10,
        $$\int_0^\infty e^{-2x}\,dx := \lim_{R\to\infty}\int_0^R e^{-2x}\,dx = \lim_{R\to\infty}\left[-\frac{1}{2}e^{-2x}\right]_0^R = \lim_{R\to\infty}\frac{1 - e^{-2R}}{2} = \frac{1}{2}.$$</li>
        <li><strong>Why $[-e^{-x}]_0^\infty$ without a limit is not a definition:</strong> In FTC Part II, $[G(x)]_a^b = G(b) - G(a)$ denotes evaluation of $G$ at two real inputs $a, b \in \mathbb{R}$. Because $\infty$ is <em>not</em> a real number, $-e^{-\infty}$ is undefined as function evaluation; only the limit $\lim_{R\to\infty}\int_0^R e^{-x}\,dx = \lim_{R\to\infty}[-e^{-x}]_0^R$ defines what the symbol $\int_0^\infty e^{-x}\,dx$ means.</li>
        <li><strong>$\int_{-\infty}^0 e^{3x}\,dx$:</strong> By the lower-infinite counterpart of Definition 9.10 (p. 104),
        $$\int_{-\infty}^0 e^{3x}\,dx := \lim_{R\to -\infty}\int_R^0 e^{3x}\,dx = \lim_{R\to -\infty}\left[\frac{1}{3}e^{3x}\right]_R^0 = \lim_{R\to -\infty}\frac{1 - e^{3R}}{3} = \frac{1 - 0}{3} = \frac{1}{3}.$$</li>
        <li><strong>$\int_{-\infty}^\infty \frac{1}{1+x^2}\,dx = \pi$:</strong> By Definition 9.13, split at $c = 0$ and examine each half separately using $(\arctan x)' = \frac{1}{1+x^2}$:
        $$\int_0^\infty \frac{1}{1 + x^2}\,dx := \lim_{R\to\infty}\int_0^R \frac{1}{1 + x^2}\,dx = \lim_{R\to\infty}\bigl[\arctan x\bigr]_0^R = \lim_{R\to\infty}\arctan R = \frac{\pi}{2},$$
        $$\int_{-\infty}^0 \frac{1}{1 + x^2}\,dx := \lim_{R\to -\infty}\int_R^0 \frac{1}{1 + x^2}\,dx = \lim_{R\to -\infty}\bigl[\arctan x\bigr]_R^0 = \lim_{R\to -\infty}\bigl(0 - \arctan R\bigr) = -\left(-\frac{\pi}{2}\right) = \frac{\pi}{2}.$$
        Because <strong>both</strong> improper integrals converge to finite real numbers, Definition 9.13 shows $\int_{-\infty}^\infty \frac{1}{1+x^2}\,dx$ converges and equals $\frac{\pi}{2} + \frac{\pi}{2} = \pi$.</li>
        <li><strong>Why $\int_{-\infty}^\infty x^3\,dx$ diverges:</strong> By Definition 9.13, convergence over $(-\infty, \infty)$ requires <em>both</em> $\int_{-\infty}^0 x^3\,dx$ and $\int_0^\infty x^3\,dx$ to converge independently. Checking the right half via Definition 9.10 gives
        $$\int_0^\infty x^3\,dx := \lim_{R\to\infty}\int_0^R x^3\,dx = \lim_{R\to\infty}\left[\frac{x^4}{4}\right]_0^R = \lim_{R\to\infty}\frac{R^4}{4} = +\infty$$
        (and similarly $\int_{-\infty}^0 x^3\,dx := \lim_{R\to -\infty}\int_R^0 x^3\,dx = \lim_{R\to -\infty}\left(-\frac{R^4}{4}\right) = -\infty$). Since neither half converges, $\int_{-\infty}^\infty x^3\,dx$ <strong>diverges</strong>; $\lim_{R\to\infty}\int_{-R}^R x^3\,dx = 0$ is only a symmetric Cauchy principal value, which is not valid under Definition 9.13.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 将所有无穷积分限与无界奇点统一先截断到有限闭区间（$[a, R]$、$[R, b]$ 或 $[\varepsilon, 1]$）上用 FTC 第二部分求值，再严格取独立极限判敛散。</p>
      <ol>
        <li><strong>$\int_1^\infty \frac{1}{x^3}\,dx$：</strong> 按定义 9.10 先写定义极限：
        $$\int_1^\infty \frac{1}{x^3}\,dx := \lim_{R\to\infty}\int_1^R x^{-3}\,dx = \lim_{R\to\infty}\left[-\frac{1}{2x^2}\right]_1^R = \lim_{R\to\infty}\left(\frac{1}{2} - \frac{1}{2R^2}\right) = \frac{1}{2}.$$
        极限为有限实数，故该反常积分<strong>收敛，值为 $\frac{1}{2}$</strong>（对应式 9.4 中 $p = 3 > 1$）。</li>
        <li><strong>$\int_1^\infty x^{-1/2}\,dx$：</strong> 按定义 9.10，
        $$\int_1^\infty x^{-1/2}\,dx := \lim_{R\to\infty}\int_1^R x^{-1/2}\,dx = \lim_{R\to\infty}\bigl[2\sqrt{x}\bigr]_1^R = \lim_{R\to\infty}\bigl(2\sqrt{R} - 2\bigr) = +\infty.$$
        极限非有限实数，故<strong>发散</strong>（对应式 9.4 中 $p = \frac{1}{2} < 1$）。</li>
        <li><strong>$\int_0^1 x^{-1/2}\,dx$：</strong> 被积函数在左端点 $0^+$ 处无界，按定义 9.15 写右极限：
        $$\int_0^1 x^{-1/2}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-1/2}\,dx = \lim_{\varepsilon\to 0^+}\bigl[2\sqrt{x}\bigr]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\bigl(2 - 2\sqrt{\varepsilon}\bigr) = 2.$$
        故<strong>收敛，值为 $2$</strong>（对应式 9.6 中 $p = \frac{1}{2} < 1$）。</li>
        <li><strong>$\int_0^1 \frac{1}{x^2}\,dx$：</strong> 按定义 9.15，
        $$\int_0^1 \frac{1}{x^2}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-2}\,dx = \lim_{\varepsilon\to 0^+}\left[-\frac{1}{x}\right]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\left(\frac{1}{\varepsilon} - 1\right) = +\infty,$$
        故<strong>发散</strong>（对应式 9.6 中 $p = 2 > 1$）。</li>
        <li><strong>$\int_0^\infty e^{-2x}\,dx$：</strong> 按定义 9.10，
        $$\int_0^\infty e^{-2x}\,dx := \lim_{R\to\infty}\int_0^R e^{-2x}\,dx = \lim_{R\to\infty}\left[-\frac{1}{2}e^{-2x}\right]_0^R = \lim_{R\to\infty}\frac{1 - e^{-2R}}{2} = \frac{1}{2}.$$</li>
        <li><strong>为何不写极限直接写 $[-e^{-x}]_0^\infty$ 不是定义：</strong> 方括号记号 $[G(x)]_a^b = G(b) - G(a)$ 的含义是将两个实数 $a, b \in \mathbb{R}$ 代入原函数 $G$。由于 $\infty$ 并非实数，$-e^{-\infty}$ 作为函数代值毫无意义；唯有通过定义 9.10 写出 $\lim_{R\to\infty}\int_0^R e^{-x}\,dx = \lim_{R\to\infty}[-e^{-x}]_0^R$，才能严格赋予无穷上限积分数学含义。</li>
        <li><strong>$\int_{-\infty}^0 e^{3x}\,dx$：</strong> 按负无穷下限定义（第 104 页），
        $$\int_{-\infty}^0 e^{3x}\,dx := \lim_{R\to -\infty}\int_R^0 e^{3x}\,dx = \lim_{R\to -\infty}\left[\frac{1}{3}e^{3x}\right]_R^0 = \lim_{R\to -\infty}\frac{1 - e^{3R}}{3} = \frac{1}{3}.$$</li>
        <li><strong>$\int_{-\infty}^\infty \frac{1}{1+x^2}\,dx = \pi$：</strong> 按定义 9.13 在 $c = 0$ 处拆成两个独立反常积分，利用 $(\arctan x)' = \frac{1}{1+x^2}$ 分别求极限：
        $$\int_0^\infty \frac{1}{1 + x^2}\,dx := \lim_{R\to\infty}\int_0^R \frac{1}{1 + x^2}\,dx = \lim_{R\to\infty}\bigl[\arctan x\bigr]_0^R = \lim_{R\to\infty}\arctan R = \frac{\pi}{2},$$
        $$\int_{-\infty}^0 \frac{1}{1 + x^2}\,dx := \lim_{R\to -\infty}\int_R^0 \frac{1}{1 + x^2}\,dx = \lim_{R\to -\infty}\bigl[\arctan x\bigr]_R^0 = \lim_{R\to -\infty}(-\arctan R) = \frac{\pi}{2}.$$
        因左右两支<strong>各自独立收敛</strong>于有限实数 $\frac{\pi}{2}$，故全实轴反常积分收敛且等于 $\frac{\pi}{2} + \frac{\pi}{2} = \pi$。</li>
        <li><strong>为何 $\int_{-\infty}^\infty x^3\,dx$ 发散：</strong> 定义 9.13 要求 $\int_{-\infty}^0 x^3\,dx$ 与 $\int_0^\infty x^3\,dx$ 必须分别独立收敛。检验右半支：
        $$\int_0^\infty x^3\,dx := \lim_{R\to\infty}\int_0^R x^3\,dx = \lim_{R\to\infty}\left[\frac{x^4}{4}\right]_0^R = \lim_{R\to\infty}\frac{R^4}{4} = +\infty$$
        （左半支同理趋于 $-\infty$）。由于右半支（及左半支）发散，原反常积分必<strong>发散</strong>；对称积分 $\lim_{R\to\infty}\int_{-R}^R x^3\,dx = 0$ 只是锁定两端同步扩张的柯西主值，不能替代独立极限定义。</li>
      </ol>`,
      keyPointEn: String.raw`Seminar 2 Slide 3 three-step protocol: (1) write the defining limit ($R \to \pm\infty$ or $\varepsilon \to 0^+$, splitting $\int_{-\infty}^\infty$ at $0$ with distinct limits); (2) evaluate the proper integral on the closed finite interval by FTC Part II; (3) take the limit and check finiteness.`,
      keyPointZh: String.raw`Seminar 2 第 3 页三步书写规范：① 先写 $:=\lim$ 定义式（全实轴必在 $0$ 处拆成两道独立极限）；② 在有限闭截断区间上用牛顿–莱布尼茨算出关于 $R$ 或 $\varepsilon$ 的表达式；③ 求极限并依是否有限判定敛散。`
    },
    {
      id: "mfc-lec-9-19",
      sourceEn: "Lecture Notes Exercise 9.19 (Consolidation of Chapters 7–9, p. 107 / PDF p. 113 · Week 3 Seminar 2 Slide 4)",
      sourceZh: "讲义习题 9.19（Week 3 第 7–9 章综合贯通复盘全 8 问，第 107 页 / PDF p. 113 · Week 3 Seminar 2 第 4 页）",
      questionEn: String.raw`<ol>
        <li>Construct a Taylor polynomial about $a \neq 0$ and verify its matching derivative data.</li>
        <li>Use a Lagrange remainder to give an explicit numerical error bound, stating the interval on which the derivative is bounded.</li>
        <li>Explain from Definition 7.16 what an error statement $r(h) = O(h^4)$ does and does not assert.</li>
        <li>Calculate lower and upper Darboux sums for a simple monotone function, and use their gap to discuss integrability.</li>
        <li>Compare the single-point modification result with the failure of integrability for $1_{\mathbb{Q}}$.</li>
        <li>State both parts of the Fundamental Theorem of Calculus, including their hypotheses, and give one application of each.</li>
        <li>Use Examples 9.6 and 9.7 to explain why integration and differentiation are inverse operations only under appropriate hypotheses.</li>
        <li>Compare the convergence conditions for $\displaystyle\int_1^\infty x^{-p}\,dx$ and $\displaystyle\int_0^1 x^{-p}\,dx$.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>构造一个在非零中心 $a \neq 0$ 处的泰勒多项式，并直接验证它在展开点处匹配各阶导数数据。</li>
        <li>利用拉格朗日余项给出一个显式数值误差上界，并明确写出控制高阶导数上界所用的区间。</li>
        <li>从定义 7.16 出发，说明局部误差表述 $r(h) = O(h^4)\ (h \to 0)$ 断言了什么、没有断言什么。</li>
        <li>对一个简单的单调函数计算达布下和与达布上和，并利用上下和之差讨论其黎曼可积性。</li>
        <li>对比“改变单点取值不改变积分”与“狄利克雷函数 $1_{\mathbb{Q}}$ 不可积”的本质差异。</li>
        <li>完整陈述微积分基本定理的两个部分（包含全部前提条件），并各举一个具体应用。</li>
        <li>结合例 9.6 与例 9.7，解释为什么积分与求导仅在适当前提条件下才互为逆运算。</li>
        <li>对比幂函数反常积分 $\displaystyle\int_1^\infty x^{-p}\,dx$ 与 $\displaystyle\int_0^1 x^{-p}\,dx$ 的收敛充要条件。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Connect Week 3's three pillars—Taylor approximation with explicit remainder intervals (Ch 7), Darboux upper/lower sum gaps (Ch 8), and FTC / improper-limit hypotheses (Ch 9)—by tracking the exact domain and continuity assumptions at every step.</p>
      <ol>
        <li><strong>Worked Model for $a \neq 0$ (Degree-2 Taylor Polynomial of $f(x) = \frac{1}{x}$ about $a = 2$):</strong> On $(0, \infty)$, $f(x) = x^{-1}$, $f'(x) = -x^{-2}$, $f''(x) = 2x^{-3}$, so $f(2) = \frac{1}{2}$, $f'(2) = -\frac{1}{4}$, and $f''(2) = \frac{1}{4}$. By Definition 7.1,
        $$T_2[x^{-1}; 2](x) = \frac{1}{2} - \frac{1}{4}(x - 2) + \frac{1/4}{2!}(x - 2)^2 = \frac{1}{2} - \frac{1}{4}(x - 2) + \frac{1}{8}(x - 2)^2.$$
        <em>Direct derivative-matching check at $x = 2$:</em> $T_2(2) = \frac{1}{2} = f(2)$; $T_2'(x) = -\frac{1}{4} + \frac{1}{4}(x - 2) \implies T_2'(2) = -\frac{1}{4} = f'(2)$; $T_2''(x) = \frac{1}{4} \implies T_2''(2) = \frac{1}{4} = f''(2)$.</li>
        <li><strong>Worked Numerical Lagrange Error Bound (Approximating $\frac{1}{2.1}$ via $T_2$ from Part 1):</strong> At $x = 2.1$, $T_2(2.1) = 0.5 - 0.025 + 0.00125 = 0.47625$. Here $f^{(3)}(y) = -6y^{-4}$, which is continuous on $(0, \infty)$. On the <strong>closed interval $[2, 2.1]$</strong> between $a = 2$ and $x = 2.1$, every $y \in [2, 2.1]$ satisfies $|f^{(3)}(y)| = \frac{6}{y^4} \le \frac{6}{2^4} = \frac{3}{8} =: M$. By Corollary 7.10 (Eq. 7.5),
        $$\left|\frac{1}{2.1} - 0.47625\right| = \bigl|R_2[x^{-1}; 2](2.1)\bigr| \le \frac{3/8}{3!}|2.1 - 2|^3 = \frac{1}{16}\times 10^{-3} = 6.25 \times 10^{-5}.$$
        <em>(Indeed, the exact error is $\left|\frac{10}{21} - \frac{381}{800}\right| = \frac{1}{16800} \approx 5.95 \times 10^{-5} \le 6.25 \times 10^{-5}$.)</em></li>
        <li><strong>What $r(h) = O(h^4)$ as $h \to 0$ Does and Does Not Assert (Definition 7.16, p. 85):</strong><ul>
          <li><em>Does assert:</em> There exist constants $C > 0$ and $\delta > 0$ such that $|r(h)| \le C|h|^4$ for every $h$ satisfying $0 < |h| < \delta$.</li>
          <li><em>Does NOT assert:</em> It does not mean $r(h) = h^4$ or $C = 1$; it does not hold globally for large $|h|$; it says nothing about $r(0)$; and it does <strong>not</strong> require $\lim_{h\to 0}\frac{r(h)}{h^4}$ to exist (for example, $r(h) = h^4\sin(1/h)$ is $O(h^4)$ with $C = 1$, yet $r(h)/h^4 = \sin(1/h)$ has no limit as $h \to 0$).</li>
        </ul></li>
        <li><strong>Worked Darboux-Sum Model ($f(x) = 3x$ on $[0, 2]$):</strong> Take the uniform partition $P_n = \left\{0, \frac{2}{n}, \frac{4}{n}, \dots, 2\right\}$ ($n \in \mathbb{Z}_+$, $\Delta x_i = \frac{2}{n}$). Since $f(x) = 3x$ is strictly increasing, on $\left[\frac{2(i-1)}{n}, \frac{2i}{n}\right]$ we have $m_i = \frac{6(i-1)}{n}$ and $M_i = \frac{6i}{n}$. Summing gives
        $$L(f, P_n) = \sum_{i=1}^n \frac{6(i - 1)}{n}\cdot\frac{2}{n} = \frac{12}{n^2}\cdot\frac{(n - 1)n}{2} = 6 - \frac{6}{n}, \qquad U(f, P_n) = \sum_{i=1}^n \frac{6i}{n}\cdot\frac{2}{n} = \frac{12}{n^2}\cdot\frac{n(n + 1)}{2} = 6 + \frac{6}{n}.$$
        Their gap is $U(f, P_n) - L(f, P_n) = \frac{12}{n}$. Given any $\varepsilon > 0$, choosing $n \in \mathbb{Z}_+$ with $n > \frac{12}{\varepsilon}$ gives $U(f, P_n) - L(f, P_n) < \varepsilon$, proving $f \in \mathcal{R}([0, 2])$ by the Darboux criterion (Theorem 8.5); squeezing $6 - \frac{6}{n} \le \int_0^2 3x\,dx \le 6 + \frac{6}{n}$ yields $\int_0^2 3x\,dx = 6$.</li>
        <li><strong>Single-Point Modification vs Dirichlet $1_{\mathbb{Q}}$:</strong> Modifying an integrable function at one point (or finitely many points, Proposition 8.14) affects only subintervals touching those points, whose total width $\ell$ can be made arbitrarily small ($\ell < \frac{\varepsilon}{2K}$), driving their contribution to $U - L$ below $\varepsilon$. By contrast, $1_{\mathbb{Q}}$ differs from $0$ on the <em>infinite dense set</em> $\mathbb{Q} \cap [a, b]$: every non-degenerate subinterval $[x_{i-1}, x_i]$ of every partition contains both rationals and irrationals, locking $m_i = 0$, $M_i = 1$, and $U(1_{\mathbb{Q}}, P) - L(1_{\mathbb{Q}}, P) = b - a > 0$ (Proposition 8.11).</li>
        <li><strong>Both Parts of FTC &amp; Sample Applications:</strong><ul>
          <li><em>Part I (Theorem 9.1):</em> If $f : [a, b] \to \mathbb{R}$ is continuous and $F(x) = \int_a^x f(t)\,dt$, then $F$ is differentiable on $(a, b)$ and $F'(x) = f(x)$. Application: $\frac{d}{dx}\int_0^x \cos(t^2)\,dt = \cos(x^2)$ on $\mathbb{R}$.</li>
          <li><em>Part II (Theorem 9.3):</em> If $f : [a, b] \to \mathbb{R}$ is continuous and $G$ is continuous on $[a, b]$, differentiable on $(a, b)$ with $G'(x) = f(x)$ on $(a, b)$, then $\int_a^b f(x)\,dx = G(b) - G(a)$. Application: $\int_0^1 e^x\,dx = [e^x]_0^1 = e - 1$.</li>
        </ul></li>
        <li><strong>Why Inverse Relationship Needs Hypotheses (Examples 9.6 &amp; 9.7):</strong> Dropping continuity of $f$ breaks $\frac{d}{dx}\int_0^x f(t)\,dt = f(x)$ in two ways: in Example 9.6, the jump in $f = \operatorname{sgn}$ at $0$ creates a corner in $F(x) = |x|$, so $F'(0)$ does not exist at all; in Example 9.7 ($f(0) = 100$, $f(x) = 1$ for $x \neq 0$), $F(x) = x$ is differentiable everywhere, yet $F'(0) = 1 \neq 100 = f(0)$ fails to recover the point value of $f$.</li>
        <li><strong>Comparing the Two Power Thresholds:</strong> By Eq. (9.4), $\int_1^\infty x^{-p}\,dx$ converges $\iff p > 1$ (value $\frac{1}{p - 1}$), requiring fast decay as $x \to \infty$ ($R^{1-p} \to 0$). By Eq. (9.6), $\int_0^1 x^{-p}\,dx$ converges $\iff p < 1$ (value $\frac{1}{1 - p}$), requiring a sufficiently mild singularity as $x \to 0^+$ ($\varepsilon^{1-p} \to 0$). At $p = 1$ ($\frac{1}{x} \mapsto \log x$), both integrals diverge logarithmically, and the two convergence regimes $(1, \infty)$ and $(-\infty, 1)$ are disjoint.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 贯通 Week 3 三大支柱——带显式误差区间的泰勒逼近（第 7 章）、达布上下和差值判据（第 8 章）以及 FTC 与反常积分极限前提（第 9 章），每一步紧扣有界性、连续性与单侧独立极限条件。</p>
      <ol>
        <li><strong>非零中心泰勒展开样板（取 $f(x) = \frac{1}{x}$ 在 $a = 2$ 处的二阶泰勒多项式）：</strong> 在 $(0, \infty)$ 上 $f(x) = x^{-1},\ f'(x) = -x^{-2},\ f''(x) = 2x^{-3}$，代入 $a = 2$ 得 $f(2) = \frac{1}{2},\ f'(2) = -\frac{1}{4},\ f''(2) = \frac{1}{4}$。由定义 7.1（按 $(x - 2)$ 的幂展开！）：
        $$T_2[x^{-1}; 2](x) = \frac{1}{2} - \frac{1}{4}(x - 2) + \frac{1}{8}(x - 2)^2.$$
        <em>直接求导核验匹配性：</em> $T_2(2) = \frac{1}{2} = f(2)$；$T_2'(x) = -\frac{1}{4} + \frac{1}{4}(x - 2) \implies T_2'(2) = -\frac{1}{4} = f'(2)$；$T_2''(x) = \frac{1}{4} \implies T_2''(2) = \frac{1}{4} = f''(2)$，三阶以内导数数据完全吻合。</li>
        <li><strong>拉格朗日余项显式误差界样板（用第 1 问的 $T_2$ 近似 $\frac{1}{2.1}$）：</strong> 代入 $x = 2.1$ 得 $T_2(2.1) = 0.5 - 0.025 + 0.00125 = 0.47625$。因三阶导数 $f^{(3)}(y) = -6y^{-4}$，在 $a = 2$ 与 $x = 2.1$ 之间的<strong>闭区间 $[2, 2.1]$</strong> 上，对一切 $y \in [2, 2.1]$ 有 $|f^{(3)}(y)| = \frac{6}{y^4} \le \frac{6}{2^4} = \frac{3}{8} =: M$。由推论 7.10（式 7.5）得保证误差上界：
        $$\left|\frac{1}{2.1} - 0.47625\right| = \bigl|R_2[x^{-1}; 2](2.1)\bigr| \le \frac{3/8}{3!}|2.1 - 2|^3 = \frac{1}{16}\times 10^{-3} = 6.25 \times 10^{-5}$$
        <em>（实际精确误差为 $\frac{1}{16800} \approx 5.95 \times 10^{-5}$，严格落在上界之内）。</em></li>
        <li><strong>$r(h) = O(h^4)\ (h \to 0)$ 断言与未断言的内容（定义 7.16，第 85 页）：</strong><ul>
          <li><em>断言的内容：</em> 存在常数 $C > 0$ 与邻域半径 $\delta > 0$，使对一切满足 $0 < |h| < \delta$ 的 $h$ 均有 $|r(h)| \le C|h|^4$。</li>
          <li><em>未断言的内容：</em> 不代表 $r(h)$ 等于 $h^4$ 或常数 $C = 1$；不对远离 $0$ 的大 $|h|$ 成立；不对 $h = 0$ 处取值作规定；更<strong>不要求商 $\frac{r(h)}{h^4}$ 在 $h \to 0$ 时存在极限</strong>（例如 $r(h) = h^4\sin(1/h)$ 满足 $|r(h)| \le |h|^4$，故属 $O(h^4)$，但 $r(h)/h^4 = \sin(1/h)$ 振荡无极限）。</li>
        </ul></li>
        <li><strong>单调函数达布上下和样板（取 $f(x) = 3x$ 在 $[0, 2]$ 上）：</strong> 取 $n$ 等分分割 $P_n = \left\{0, \frac{2}{n}, \frac{4}{n}, \dots, 2\right\}\ (n \in \mathbb{Z}_+,\ \Delta x_i = \frac{2}{n})$。因 $f$ 严格递增，在第 $i$ 个闭子区间上 $m_i = \frac{6(i-1)}{n},\ M_i = \frac{6i}{n}$，求和得
        $$L(f, P_n) = \sum_{i=1}^n \frac{6(i - 1)}{n}\cdot\frac{2}{n} = 6 - \frac{6}{n}, \qquad U(f, P_n) = \sum_{i=1}^n \frac{6i}{n}\cdot\frac{2}{n} = 6 + \frac{6}{n}.$$
        上下和之差为 $U(f, P_n) - L(f, P_n) = \frac{12}{n}$。任给 $\varepsilon > 0$，取正整数 $n > \frac{12}{\varepsilon}$ 即有 $U(f, P_n) - L(f, P_n) < \varepsilon$，由达布判据（定理 8.5）证得 $f \in \mathcal{R}([0, 2])$，再由夹逼定理得 $\int_0^2 3x\,dx = 6$。</li>
        <li><strong>单点修改 vs 狄利克雷函数 $1_{\mathbb{Q}}$：</strong> 改变单点（或有限个点，命题 8.14）时，可用总长度 $\ell < \frac{\varepsilon}{2K}$ 的极窄子区间将异值点隔离起来，使其对 $U - L$ 的影响小于 $\varepsilon$。反之，$1_{\mathbb{Q}}$ 与常值 $0$ 在<em>稠密的无穷有理数集</em> $\mathbb{Q} \cap [a, b]$ 上不同：无论分割多细，每个非退化子区间都同时含有理数与无理数，导致 $m_i = 0,\ M_i = 1$ 且 $U(1_{\mathbb{Q}}, P) - L(1_{\mathbb{Q}}, P) = b - a > 0$ 恒定不缩（命题 8.11），故不可积。</li>
        <li><strong>微积分基本定理两部分陈述与应用：</strong><ul>
          <li><em>第一部分（定理 9.1）：</em> 设 $f : [a, b] \to \mathbb{R}$ 连续，$F(x) = \int_a^x f(t)\,dt$，则 $F$ 在 $(a, b)$ 上可导且 $F'(x) = f(x)$。应用：$\frac{d}{dx}\int_0^x \cos(t^2)\,dt = \cos(x^2)$。</li>
          <li><em>第二部分（定理 9.3）：</em> 设 $f : [a, b] \to \mathbb{R}$ 连续，$G$ 在 $[a, b]$ 上连续、在 $(a, b)$ 上可导且 $G'(x) = f(x)$，则 $\int_a^b f(x)\,dx = G(b) - G(a)$。应用：$\int_0^1 e^x\,dx = [e^x]_0^1 = e - 1$。</li>
        </ul></li>
        <li><strong>为何微积分互逆依赖连续性前提（例 9.6 与例 9.7）：</strong> 删去 $f$ 的连续性后，先积分再求导 $\frac{d}{dx}\int_0^x f(t)\,dt = f(x)$ 会出现两类失效：例 9.6 中跳跃间断 $f = \operatorname{sgn}$ 积出尖角函数 $F(x) = |x|$，在 $0$ 处根本不可导；例 9.7 中单点脉冲（$f(0)=100,\ x\neq 0$ 时 $f(x)=1$）积出光滑直线 $F(x) = x$，在 $0$ 处虽可导但 $F'(0) = 1 \neq 100 = f(0)$，无法还原被积函数单点值。</li>
        <li><strong>双幂阈值收敛条件对比：</strong> 无穷区间 $\int_1^\infty x^{-p}\,dx$ 收敛 $\iff p > 1$（值为 $\frac{1}{p - 1}$，要求无穷远处衰减够快使 $R^{1-p} \to 0$）；零点奇性 $\int_0^1 x^{-p}\,dx$ 收敛 $\iff p < 1$（值为 $\frac{1}{1 - p}$，要求零点附近增长够缓使 $\varepsilon^{1-p} \to 0$）。临界点 $p = 1$（$\frac{1}{x}$）对应对数原函数 $\log x$，在无穷远与零点两侧均发散，两收敛区间 $(1, \infty)$ 与 $(-\infty, 1)$ 互不相交。</li>
      </ol>`,
      keyPointEn: String.raw`Week 3 ties together local polynomial approximation (Ch 7), global rectangular accumulation (Ch 8), and their exact bridge via FTC and improper limits (Ch 9)—every major theorem hinges on explicit hypotheses (boundedness, continuity, or independent one-sided limits).`,
      keyPointZh: String.raw`Week 3 将局部多项式逼近（第 7 章）、全局矩形分割累积（第 8 章）以及连接两者的 FTC 与反常积分极限（第 9 章）融为一体——每条核心公式能否生效，全看有界性、连续性与单侧独立极限这三道前提防线。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Differentiating Variable-Limit Integrals & Recovering f(x) from Integral Identities",
      titleZh: "题型一：变限积分求导与由积分恒等式反求 f(x)",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2025–26 Q3(f) [2 marks]</strong> ($\int_0^x f(t)\,dt = x\cos(x\pi) \implies f(x) = \cos(x\pi) - \pi x\sin(x\pi)$), <strong>2018–19 Q11(b) [4 marks]</strong> ($\frac{d}{dx}\int_{x^2+2x}^{2018}\cos t\,dt$), and <strong>2023–24 Q3(b)(iii) [from Q3(b), 7 marks total]</strong> ($\int_1^x e^{s^2}\,ds$ Taylor expansion at $1$). Check continuity of the integrand first, flip variable lower limits via $-\int_C^{\alpha(x)}$, multiply by inner derivatives $\alpha'(x), \beta'(x)$, and use the Product Rule carefully when differentiating the right-hand side (2025–26 Examiner Feedback noted arithmetic/Product-Rule slips here).`,
      descZh: String.raw`高频见于 <strong>2025–26 Q3(f) [2 分]</strong>（由 $\int_0^x f(t)\,dt = x\cos(x\pi)$ 两边对 $x$ 求导求 $f(4)$）、<strong>2018–19 Q11(b) [4 分]</strong>（变下限 $\frac{d}{dx}\int_{x^2+2x}^{2018}\cos t\,dt$）及 <strong>2023–24 Q3(b)(iii) [选自总分 7 分的 Q3(b)]</strong>（对 $\int_1^x e^{s^2}\,ds$ 在 $x=1$ 处作泰勒展开）。作答前先核验被积函数连续性，遇变下限先加负号翻转，遇复合限必乘内层导数，对等式右端求导时谨防漏用乘积法则（2025–26 考官反馈专门提醒）。`
    },
    {
      titleEn: "Pattern 2: 0/0 Limits Involving Accumulation Integrals — L'Hôpital's Rule + FTC Part I",
      titleZh: "题型二：含变上限积分的 0/0 型极限 —— 洛必达法则与 FTC I 联用",
      freq: "★★★★★",
      descEn: String.raw`Tested back-to-back in <strong>2023–24 Q2(f) [3 marks]</strong> ($\lim_{x\to 0}\frac{1}{x^2}\int_0^x \frac{t^3}{\sqrt{1+t^3}}\,dt$) and <strong>2024–25 Q3(e) [3 marks]</strong> ($\lim_{x\to 0}\frac{1}{x}\int_0^x \cos(t^2)\,dt$). Official 2023–24 Examiner Marking Comments warned that many candidates froze because the integrand had no simple antiderivative: instead, verify $\int_0^0 f(t)\,dt = 0$ gives a $0/0$ form, apply L'Hôpital's Rule (Theorem 5.6), and differentiate the numerator directly via FTC Part I (Theorem 9.1)!`,
      descZh: String.raw`连续两届考出：<strong>2023–24 Q2(f) [3 分]</strong>（$\lim_{x\to 0}\frac{1}{x^2}\int_0^x \frac{t^3}{\sqrt{1+t^3}}\,dt$）与 <strong>2024–25 Q3(e) [3 分]</strong>（$\lim_{x\to 0}\frac{1}{x}\int_0^x \cos(t^2)\,dt$）。2023–24 考官评语指出，不少考生试图强积分子无初等原函数的式子而卡壳：正确破题法是先由 $\int_0^0 = 0$ 验证属 $0/0$ 型，再联合调用洛必达法则（定理 5.6）与 FTC 第一部分（定理 9.1）一步消去积分号！`
    },
    {
      titleEn: "Pattern 3: Piecewise Integrands & Geometric Enclosed Area via FTC Part II",
      titleZh: "题型三：分段连续定积分与平面围成面积计算",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>2024–25 Q3(f) [3 marks]</strong> (piecewise $x^2$ on $[0, 1]$ and $2 - x$ on $(1, 2]$) and <strong>2025–26 Q3(e) [5 marks]</strong> (area enclosed by $y = 2$, $x = \pi$, and $y = 1 + \cos x$). For piecewise functions, split at breakpoints via Theorem 8.13(4) and adjust single boundary values via Proposition 8.14; for geometric area between curves $y_{\text{top}} \ge y_{\text{bot}}$ on $[a, b]$, solve $y_{\text{top}}(x) = y_{\text{bot}}(x)$ to locate intersections and evaluate $\int_a^b (y_{\text{top}} - y_{\text{bot}})\,dx$ (2025–26 Examiner Feedback noted some students only sketched the region without computing the integral!).`,
      descZh: String.raw`见于 <strong>2024–25 Q3(f) [3 分]</strong>（分段函数在 $[0, 2]$ 上的积分）与 <strong>2025–26 Q3(e) [5 分]</strong>（求 $y = 2$、$x = \pi$ 与 $y = 1 + \cos x$ 围成的封闭图形面积）。分段积分按分界点利用区间可加性（定理 8.13(4)）与单点修改不变性（命题 8.14）拆算；几何面积题须先联立交点定出积分左右界 $[a, b]$，再算 $\int_a^b (y_{\text{上}} - y_{\text{下}})\,dx$（2025–26 考官反馈提醒切勿只画草图不列积分求值）。`
    },
    {
      titleEn: "Pattern 4: Improper Integral Limit Protocol, Hidden Singularities & FTC Theory Proofs",
      titleZh: "题型四：反常积分极限书写规范、隐蔽奇点识别与 FTC 理论证明",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>2018–19 Q6(b)(ii) [2 marks] Feedback:</strong> Most candidates missed that $\log x$ (printed as <code>ln x</code> on the legacy paper) is unbounded near $0^+$ and therefore not Riemann integrable—always write $\lim_{\varepsilon\to 0^+}\int_\varepsilon^2 \log x\,dx$ before integrating!</li>
        <li><strong>2019–20 Q11(a) [2 marks] Feedback:</strong> An example "on $[0, 1]$" must be defined at $x = 0$; write $f(x) = x^{-1/2}$ for $x \in (0, 1]$ and $f(0) = 0$, never bare $1/\sqrt{x}$.</li>
        <li><strong>2019–20 Q11(b) [9 marks]:</strong> Master the three-part theory chain: $|F(x+h)-F(x)| \le M|h|$ proves continuity of $F$ for all $f \in \mathcal{R}([a,b])$; $\varepsilon$–$\delta$ + Eq. (8.4) proves $F'(c) = f(c)$ at continuity points; and $f = \operatorname{sgn}$ (Ex. 9.6) vs spike $f(0)=100$ (Ex. 9.7) supply the canonical discontinuity counterexamples.</li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>2018–19 Q6(b)(ii) [2 分] 考官反馈：</strong> 多数考生忽略了 $\log x$（旧卷记作 <code>ln x</code>）在 $0^+$ 处无界，必须先写出定义极限 $\lim_{\varepsilon\to 0^+}\int_\varepsilon^2 \log x\,dx$ 再用原函数计算。</li>
        <li><strong>2019–20 Q11(a) [2 分] 考官反馈：</strong> 构造闭区间 $[0, 1]$ 上的无界可收敛反常积分函数时，必须显式补齐单点定义 $f(0) = 0$（$x \in (0, 1]$ 取 $x^{-1/2}$），单写 $1/\sqrt{x}$ 因在 $0$ 处无定义而扣分。</li>
        <li><strong>2019–20 Q11(b) [9 分] 压轴证明链：</strong> 熟练掌握 $|F(x+h)-F(x)| \le M|h|$ 证累积函数连续性、$\varepsilon$–$\delta$ 配合式 (8.4) 证连续点可导，以及例 9.6（$\operatorname{sgn}$ 尖角）与例 9.7（单点脉冲）两类标准反例。</li>
      </ul>`
    }
  ],
  practiceQuestions: [
    {
      id: "mfc-ch9-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Past Exam 2025–26 · Q3(f) [2 marks] · FTC Part I Integral Equation",
      sourceTagZh: "历年真题 2025–26 · Q3(f) [2 分] · 用 FTC I 由变上限积分方程求单点函数值",
      questionEn: String.raw`<p>Suppose $f$ is a continuous function defined on $(-\infty, \infty)$ satisfying</p>
      $$\int_0^x f(t)\,dt = x\cos(x\pi)$$
      <p>for all $x > 0$. Find $f(4)$.</p>`,
      questionZh: String.raw`<p>设 $f$ 是定义在 $(-\infty, \infty)$ 上的连续函数，且对一切 $x > 0$ 满足</p>
      $$\int_0^x f(t)\,dt = x\cos(x\pi).$$
      <p>求 $f(4)$ 的值。</p>`,
      hintEn: String.raw`Because $f$ is continuous, differentiate both sides of the identity with respect to $x > 0$ using FTC Part I on the left and the Product + Chain Rules on the right.`,
      hintZh: String.raw`利用 $f$ 的连续性，在 $x > 0$ 上对等式两边同时关于 $x$ 求导：左端调用 FTC 第一部分（定理 9.1），右端调用乘积法则与链式法则。`,
      answerShortEn: String.raw`$f(x) = \cos(x\pi) - \pi x\sin(x\pi)$ for $x > 0$, hence $f(4) = 1$.`,
      answerShortZh: String.raw`当 $x > 0$ 时 $f(x) = \cos(x\pi) - \pi x\sin(x\pi)$，故 $f(4) = 1$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Differentiate both sides with respect to $x > 0$ via Theorem 9.1 (FTC Part I) to recover $f(x)$ directly without guessing an integral.</p>
      <ol>
        <li><strong>Apply FTC Part I to the left-hand side:</strong> Fix any $b > 4$. Since $f$ is continuous on $[0, b]$, Theorem 9.1 implies that $F(x) = \int_0^x f(t)\,dt$ is differentiable on $(0, b)$ with $F'(x) = f(x)$.</li>
        <li><strong>Differentiate the right-hand side via Product &amp; Chain Rules:</strong> For $x \in (0, b)$, differentiating $x\cos(x\pi)$ gives
        $$f(x) = \frac{d}{dx}\bigl(x\cos(x\pi)\bigr) = 1\cdot\cos(x\pi) + x\bigl(-\pi\sin(x\pi)\bigr) = \cos(x\pi) - \pi x\sin(x\pi).$$</li>
        <li><strong>Evaluate at $x = 4$:</strong> Substituting $x = 4$ yields $f(4) = \cos(4\pi) - 4\pi\sin(4\pi) = 1 - 0 = 1$.</li>
      </ol>
      <p><strong>Examiner Feedback Tip (2025–26):</strong> Recognising FTC Part I immediately unlocks the problem, after which care with the Product Rule and the chain factor $\pi$ avoids arithmetic loss.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 无需猜测被积函数形式，直接利用定理 9.1（FTC 第一部分）在 $x > 0$ 上对恒等式两边关于 $x$ 求导即可还原 $f(x)$。</p>
      <ol>
        <li><strong>左端应用 FTC 第一部分：</strong> 任取 $b > 4$。因 $f$ 在 $[0, b]$ 上连续，由定理 9.1 知累积函数 $F(x) = \int_0^x f(t)\,dt$ 在开区间 $(0, b)$ 上可导且 $F'(x) = f(x)$。</li>
        <li><strong>右端应用乘积法则与链式法则：</strong> 对 $x \in (0, b)$ 求导得
        $$f(x) = \frac{d}{dx}\bigl(x\cos(x\pi)\bigr) = \cos(x\pi) - \pi x\sin(x\pi).$$</li>
        <li><strong>代入 $x = 4$ 求值：</strong> 因 $\cos(4\pi) = 1,\ \sin(4\pi) = 0$，得 $f(4) = 1 - 4\pi \cdot 0 = 1$。</li>
      </ol>
      <p><strong>考官反馈提示（2025–26）：</strong> 一旦识别出使用微积分基本定理第一部分求导即可迅速破题，求导时务必用准乘积法则并乘上内层系数 $\pi$。</p>`
    },
    {
      id: "mfc-ch9-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Past Exam 2024–25 · Q3(f) [3 marks] · Piecewise Integral & Additivity",
      sourceTagZh: "历年真题 2024–25 · Q3(f) [3 分] · 分段连续定积分与区间可加性",
      questionEn: String.raw`<p>Compute $\displaystyle\int_0^2 f(x)\,dx$, where</p>
      $$f(x) = \begin{cases} x^2, & 0 \le x \le 1; \\ 2 - x, & 1 < x \le 2. \end{cases}$$`,
      questionZh: String.raw`<p>计算定积分 $\displaystyle\int_0^2 f(x)\,dx$，其中分段函数定义为</p>
      $$f(x) = \begin{cases} x^2, & 0 \le x \le 1; \\ 2 - x, & 1 < x \le 2. \end{cases}$$`,
      hintEn: String.raw`Split $[0, 2]$ at the breakpoint $x = 1$ using interval additivity (Theorem 8.13(4)), then evaluate each subinterval by FTC Part II.`,
      hintZh: String.raw`利用区间可加性（定理 8.13(4)）在分界点 $x = 1$ 处将积分拆分为 $[0, 1]$ 与 $[1, 2]$ 两段，再分别套用牛顿–莱布尼茨公式（定理 9.3）。`,
      answerShortEn: String.raw`$\frac{5}{6}$.`,
      answerShortZh: String.raw`$\frac{5}{6}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Split the integration interval at the formula-change point $x = 1$ via Theorem 8.13(4) and apply FTC Part II on each piece.</p>
      <ol>
        <li><strong>Check integrability &amp; split at $x = 1$:</strong> Notice at $x = 1$, $1^2 = 1 = 2 - 1$, so $f$ is actually continuous on all of $[0, 2]$ (and even if $f(1)$ differed from $2 - 1$, Proposition 8.14 would allow replacing $f|_{[1,2]}$ at $x = 1$ by $2 - x$). By Theorem 8.13(4),
        $$\int_0^2 f(x)\,dx = \int_0^1 f(x)\,dx + \int_1^2 f(x)\,dx = \int_0^1 x^2\,dx + \int_1^2 (2 - x)\,dx.$$</li>
        <li><strong>Evaluate each piece via FTC Part II (Theorem 9.3):</strong>
        $$\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3}, \qquad \int_1^2 (2 - x)\,dx = \left[2x - \frac{x^2}{2}\right]_1^2 = (4 - 2) - \left(2 - \frac{1}{2}\right) = \frac{1}{2}.$$</li>
        <li><strong>Add the two contributions:</strong> $\int_0^2 f(x)\,dx = \frac{1}{3} + \frac{1}{2} = \frac{5}{6}$.</li>
      </ol>
      <p><strong>Method Summary:</strong> For any piecewise-defined integrand on $[a, b]$, split the integral at every breakpoint via interval additivity (Theorem 8.13(4)), adjust isolated endpoint values if needed via Proposition 8.14, and apply FTC Part II separately on each closed subinterval.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在分段点 $x = 1$ 处调用区间可加性（定理 8.13(4)），将定积分拆成两段初等连续函数积分分别计算。</p>
      <ol>
        <li><strong>分段可积性与拆分：</strong> 注意在 $x = 1$ 处左式 $1^2 = 1$ 与右式极限 $2 - 1 = 1$ 相等，故 $f$ 在 $[0, 2]$ 上连续（即便在 $x = 1$ 处有跳跃，在 $[1, 2]$ 上也可由单点修改命题 8.14 等价替换为 $2 - x$）。由定理 8.13(4) 得
        $$\int_0^2 f(x)\,dx = \int_0^1 x^2\,dx + \int_1^2 (2 - x)\,dx.$$</li>
        <li><strong>对两段分别套用牛顿–莱布尼茨公式（定理 9.3）：</strong>
        $$\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3}, \qquad \int_1^2 (2 - x)\,dx = \left[2x - \frac{x^2}{2}\right]_1^2 = 2 - \frac{3}{2} = \frac{1}{2}.$$</li>
        <li><strong>求和得结果：</strong> $\int_0^2 f(x)\,dx = \frac{1}{3} + \frac{1}{2} = \frac{5}{6}$。</li>
      </ol>
      <p><strong>方法总结：</strong> 计算分段函数的定积分时，一律在分段点处用区间可加性（定理 8.13(4)）拆开（若分界点单点跳跃可由命题 8.14 修正边界值），再在各闭子区间上分别应用牛顿–莱布尼茨公式。</p>`
    },
    {
      id: "mfc-ch9-q3",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Adapted Diagnostic · Week 3 Seminar 2 FTC & Power-Threshold Checks",
      sourceTagZh: "概念辨析改编题 · Week 3 Seminar 2 双幂阈值、单点脉冲与对称主值诊断",
      questionEn: String.raw`<p>Determine whether each of the following three statements is <strong>True</strong> or <strong>False</strong>, giving a brief mathematical justification:</p>
      <ol>
        <li>The improper integral $\displaystyle\int_1^\infty x^{-3/2}\,dx$ converges, whereas $\displaystyle\int_0^1 x^{-3/2}\,dx$ diverges.</li>
        <li>Let $f(0) = 5$ and $f(x) = \cos x$ for $x \neq 0$. Because $f$ is discontinuous at $0$, the accumulation function $F(x) = \displaystyle\int_0^x f(t)\,dt$ is not differentiable at $0$.</li>
        <li>Because $g(x) = \dfrac{x}{1 + x^2}$ is an odd continuous function on $\mathbb{R}$, the improper integral $\displaystyle\int_{-\infty}^\infty \frac{x}{1 + x^2}\,dx$ converges to $0$.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列三个命题的<strong>真（True）</strong>或<strong>假（False）</strong>，并给出简要严格理由：</p>
      <ol>
        <li>反常积分 $\displaystyle\int_1^\infty x^{-3/2}\,dx$ 收敛，而反常积分 $\displaystyle\int_0^1 x^{-3/2}\,dx$ 发散。</li>
        <li>设 $f(0) = 5$，当 $x \neq 0$ 时 $f(x) = \cos x$。由于 $f$ 在 $0$ 处不连续，其累积函数 $F(x) = \displaystyle\int_0^x f(t)\,dt$ 在 $0$ 处不可导。</li>
        <li>因为 $g(x) = \dfrac{x}{1 + x^2}$ 是 $\mathbb{R}$ 上的连续奇函数，所以反常积分 $\displaystyle\int_{-\infty}^\infty \frac{x}{1 + x^2}\,dx$ 收敛且等于 $0$。</li>
      </ol>`,
      hintEn: String.raw`For (1), compare the power exponent against the two benchmark thresholds in Section 9.3; for (2), recall from Chapter 8 how modifying a function at a single point affects its Riemann integral; for (3), review Definition 9.13's requirement for convergence over $(-\infty, \infty)$.`,
      hintZh: String.raw`第 (1) 问将幂指数与 9.3 节的两条收敛阈值逐一对照；第 (2) 问回顾第 8 章改变单点函数值对黎曼定积分的影响；第 (3) 问核查定义 9.13 对全实轴反常积分收敛的独立拆分条件。`,
      answerShortEn: String.raw`(1) True (converges to $2$ at $\infty$, diverges at $0^+$); (2) False ($F(x) = \sin x$ is differentiable at $0$ with $F'(0) = 1 \neq 5$); (3) False ($\int_0^\infty \frac{x}{1+x^2}\,dx = +\infty$, so it diverges).`,
      answerShortZh: String.raw`(1) 真（无穷尾收敛于 $2$，零点发散）；(2) 假（$F(x) = \sin x$ 在 $0$ 处可导，只是 $F'(0) = 1 \neq 5$）；(3) 假（右半支 $\int_0^\infty \frac{x}{1+x^2}\,dx = +\infty$ 发散，故全实轴发散）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Apply the exact thresholds (9.4)/(9.6), Proposition 8.14 for single-point spikes, and Definition 9.13's independent half-line convergence requirement.</p>
      <ol>
        <li><strong>Statement 1 is True:</strong> Here $p = \frac{3}{2} > 1$. By Eq. (9.4), $\int_1^\infty x^{-3/2}\,dx := \lim_{R\to\infty}[-2x^{-1/2}]_1^R = \lim_{R\to\infty}(2 - 2R^{-1/2}) = 2$ (converges). By Eq. (9.6), since $p = \frac{3}{2} \not< 1$, $\int_0^1 x^{-3/2}\,dx := \lim_{\varepsilon\to 0^+}[-2x^{-1/2}]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}(2\varepsilon^{-1/2} - 2) = +\infty$ (diverges).</li>
        <li><strong>Statement 2 is False:</strong> Since $f(t)$ agrees with $\cos t$ for every $t \neq 0$, Proposition 8.14 and FTC Part II give $F(x) = \int_0^x \cos t\,dt = \sin x$ for <em>all</em> $x \in \mathbb{R}$. Thus $F$ <strong>is differentiable at $0$</strong> with $F'(0) = \cos 0 = 1$ (only $F'(0) = f(0)$ fails, as $1 \neq 5$, mirroring Example 9.7).</li>
        <li><strong>Statement 3 is False:</strong> By Definition 9.13, $\int_{-\infty}^\infty \frac{x}{1+x^2}\,dx$ converges only if $\int_0^\infty \frac{x}{1+x^2}\,dx$ and $\int_{-\infty}^0 \frac{x}{1+x^2}\,dx$ both converge. Since $\frac{d}{dx}\bigl(\frac{1}{2}\log(1 + x^2)\bigr) = \frac{x}{1 + x^2}$, we have
        $$\int_0^\infty \frac{x}{1 + x^2}\,dx := \lim_{R\to\infty}\int_0^R \frac{x}{1 + x^2}\,dx = \lim_{R\to\infty}\frac{1}{2}\log(1 + R^2) = +\infty.$$
        Because the right half diverges, $\int_{-\infty}^\infty \frac{x}{1+x^2}\,dx$ <strong>diverges</strong> despite odd symmetry!</li>
      </ol>
      <p><strong>Method Summary:</strong> Three classic traps in one check: power thresholds reverse between $\infty$ ($p > 1$) and $0^+$ ($p < 1$); removable spikes leave $F$ differentiable with $F'(c) = \lim_{t\to c} f(t) \neq f(c)$; and odd symmetry never rescues a doubly infinite integral whose half-line pieces diverge.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 分别核验双幂阈值方向、单点修改不变性以及全实轴反常积分的半支独立收敛条件。</p>
      <ol>
        <li><strong>命题 1 为真（True）：</strong> 此处指数 $p = \frac{3}{2} > 1$。由式 (9.4)，$\int_1^\infty x^{-3/2}\,dx := \lim_{R\to\infty}[-2x^{-1/2}]_1^R = 2$ 收敛；由式 (9.6)，因 $p = \frac{3}{2} \ge 1$，$\int_0^1 x^{-3/2}\,dx := \lim_{\varepsilon\to 0^+}(2\varepsilon^{-1/2} - 2) = +\infty$ 发散。</li>
        <li><strong>命题 2 为假（False）：</strong> 因 $f(t)$ 与连续函数 $\cos t$ 仅在单点 $t = 0$ 不同，由命题 8.14 知对一切 $x \in \mathbb{R}$ 恒有 $F(x) = \int_0^x \cos t\,dt = \sin x$。故 $F$ <strong>在 $0$ 处完全可导</strong>且 $F'(0) = \cos 0 = 1$（仅 $F'(0) \neq f(0) = 5$，与例 9.7 同构）。</li>
        <li><strong>命题 3 为假（False）：</strong> 按定义 9.13，必须先检验右半支是否独立收敛。由 $\left(\frac{1}{2}\log(1 + x^2)\right)' = \frac{x}{1 + x^2}$ 得
        $$\int_0^\infty \frac{x}{1 + x^2}\,dx := \lim_{R\to\infty}\int_0^R \frac{x}{1 + x^2}\,dx = \lim_{R\to\infty}\frac{1}{2}\log(1 + R^2) = +\infty.$$
        右半支发散，故即使被积函数为奇函数，全实轴反常积分依然<strong>发散</strong>！</li>
      </ol>
      <p><strong>方法总结：</strong> 本题浓缩三大高频辨析：幂反常积分在 $\infty$（$p > 1$）与 $0^+$（$p < 1$）阈值相反；单点可去间断不破坏累积函数的可导性（仅使 $F'(c) \neq f(c)$）；当半支发散时，奇函数对称性绝不能使全实轴反常积分收敛。</p>`
    },
    {
      id: "mfc-ch9-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Past Exam 2018–19 · Sec. B Q11(b) [4 marks] & Two-Sided Bounds Extension",
      sourceTagZh: "历年真题 2018–19 · Section B Q11(b) [4 分] 及双侧复合变限求导拓展",
      questionEn: String.raw`<p>Calculate the following derivatives with respect to $x \in \mathbb{R}$, stating why FTC Part I and the Chain Rule apply:</p>
      <p>(a) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{x^2 + 2x}^{2018} \cos t\,\mathrm{d}t$ <em>(2018–19 Q11(b), 4 marks)</em> &emsp;&emsp; (b) $\dfrac{d}{dx}\displaystyle\int_{\sin x}^{e^{2x}} \sqrt{1 + t^4}\,dt$</p>`,
      questionZh: String.raw`<p>对 $x \in \mathbb{R}$ 求下列变限积分的导数，并说明应用 FTC 第一部分与链式法则的依据：</p>
      <p>(a) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{x^2 + 2x}^{2018} \cos t\,\mathrm{d}t$<em>（2018–19 真题 Q11(b)，4 分）</em> &emsp;&emsp; (b) $\dfrac{d}{dx}\displaystyle\int_{\sin x}^{e^{2x}} \sqrt{1 + t^4}\,dt$</p>`,
      hintEn: String.raw`In (a), reverse the limits of integration first using orientation convention $\int_u^C = -\int_C^u$, then apply the Chain Rule with inner function $u(x) = x^2 + 2x$; in (b), split at $0$ and differentiate both moving limits.`,
      hintZh: String.raw`(a) 变动量在下限，先用定向约定 $\int_u^C = -\int_C^u$ 翻转到上限，再对内层函数 $u(x) = x^2 + 2x$ 用链式法则；(b) 拆分为两个变上限积分之差，两端均需乘上各自限函数的导数。`,
      answerShortEn: String.raw`(a) $-2(x + 1)\cos(x^2 + 2x)$; (b) $2e^{2x}\sqrt{1 + e^{8x}} - (\cos x)\sqrt{1 + \sin^4 x}$.`,
      answerShortZh: String.raw`(a) $-2(x + 1)\cos(x^2 + 2x)$；(b) $2e^{2x}\sqrt{1 + e^{8x}} - (\cos x)\sqrt{1 + \sin^4 x}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine orientation Eq. (8.3), FTC Part I (Theorem 9.1), and the Chain Rule (Theorem 4.21): $\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = f(\beta(x))\beta'(x) - f(\alpha(x))\alpha'(x)$.</p>
      <ol>
        <li><strong>Part (a) — Variable lower limit (2018–19 Q11(b)):</strong> Define $H(u) := \int_{2018}^u \cos t\,dt$ for $u \in \mathbb{R}$. Since $t \mapsto \cos t$ is continuous on $\mathbb{R}$, Theorem 9.1 gives $H'(u) = \cos u$ for all $u \in \mathbb{R}$. By orientation Eq. (8.3), $\int_{x^2+2x}^{2018}\cos t\,dt = -\int_{2018}^{x^2+2x}\cos t\,dt = -H(x^2 + 2x)$. Since $u(x) = x^2 + 2x$ is differentiable on $\mathbb{R}$ with $u'(x) = 2x + 2$, the Chain Rule yields
        $$\frac{\mathrm{d}}{\mathrm{d}x}\int_{x^2 + 2x}^{2018}\cos t\,\mathrm{d}t = -H'(x^2 + 2x)\cdot (2x + 2) = -2(x + 1)\cos(x^2 + 2x).$$</li>
        <li><strong>Part (b) — Both limits variable:</strong> Since $f(t) = \sqrt{1 + t^4}$ is continuous on $\mathbb{R}$ and both $\alpha(x) = \sin x$ and $\beta(x) = e^{2x}$ are differentiable on $\mathbb{R}$ with $\alpha'(x) = \cos x$ and $\beta'(x) = 2e^{2x}$, splitting at $0$ and applying Theorem 9.1 + Chain Rule gives
        $$\frac{d}{dx}\int_{\sin x}^{e^{2x}}\sqrt{1 + t^4}\,dt = \sqrt{1 + \bigl(e^{2x}\bigr)^4}\cdot 2e^{2x} - \sqrt{1 + \sin^4 x}\cdot \cos x = 2e^{2x}\sqrt{1 + e^{8x}} - (\cos x)\sqrt{1 + \sin^4 x}.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Memorise the general Leibniz-type Chain Rule $\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = f(\beta(x))\beta'(x) - f(\alpha(x))\alpha'(x)$ for continuous $f$: upper limit positive, lower limit negative, each multiplied by its own derivative.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 联用定向翻转式 (8.3)、定理 9.1（FTC I）与链式法则（定理 4.21）：$\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = f(\beta(x))\beta'(x) - f(\alpha(x))\alpha'(x)$。</p>
      <ol>
        <li><strong>(a) 变下限积分求导（2018–19 Q11(b)）：</strong> 令 $H(u) := \int_{2018}^u \cos t\,dt$，因 $\cos t$ 在 $\mathbb{R}$ 上处处连续，由定理 9.1 知对一切 $u \in \mathbb{R}$ 有 $H'(u) = \cos u$。由定向约定式 (8.3) 得原积分 $= -H(x^2 + 2x)$；结合 $(x^2 + 2x)' = 2x + 2$ 与链式法则得
        $$\frac{\mathrm{d}}{\mathrm{d}x}\int_{x^2 + 2x}^{2018}\cos t\,\mathrm{d}t = -\cos(x^2 + 2x)\cdot(2x + 2) = -2(x + 1)\cos(x^2 + 2x).$$</li>
        <li><strong>(b) 双侧复合变限求导：</strong> 被积函数 $f(t) = \sqrt{1 + t^4}$ 在 $\mathbb{R}$ 上连续，上限 $\beta(x) = e^{2x}$（$\beta'(x) = 2e^{2x}$）与下限 $\alpha(x) = \sin x$（$\alpha'(x) = \cos x$）在 $\mathbb{R}$ 上均可导，代入双侧变限公式得
        $$\frac{d}{dx}\int_{\sin x}^{e^{2x}}\sqrt{1 + t^4}\,dt = 2e^{2x}\sqrt{1 + e^{8x}} - (\cos x)\sqrt{1 + \sin^4 x}.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 熟记连续被积函数的复合变上下限求导通式 $\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)\,dt = f(\beta(x))\beta'(x) - f(\alpha(x))\alpha'(x)$——上限代值取正、下限代值取负，且各自必乘限函数自身的导数。</p>`
    },
    {
      id: "mfc-ch9-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Past Exam 2025–26 · Q3(e) [5 marks] · Area Enclosed by Curves",
      sourceTagZh: "历年真题 2025–26 · Q3(e) [5 分] · 定积分求平面曲线围成的面积",
      questionEn: String.raw`<p>Find the area enclosed by $y = 2$, $x = \pi$, and $y = 1 + \cos x$.</p>`,
      questionZh: String.raw`<p>求由直线 $y = 2$、直线 $x = \pi$ 与曲线 $y = 1 + \cos x$ 所围成的封闭图形的面积。</p>`,
      hintEn: String.raw`Solve $1 + \cos x = 2$ to find where the curve meets the horizontal line $y = 2$ next to $x = \pi$, verify which curve lies on top, and integrate $(y_{\text{top}} - y_{\text{bottom}})$ via FTC Part II.`,
      hintZh: String.raw`先解方程 $1 + \cos x = 2$ 找出曲线与水平线 $y = 2$ 距 $x = \pi$ 最近的公共顶点，判断上下位置关系后用牛顿–莱布尼茨公式计算 $\int (y_{\text{上}} - y_{\text{下}})\,dx$。`,
      answerShortEn: String.raw`$\pi$.`,
      answerShortZh: String.raw`$\pi$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Locate the intersection of $y = 1 + \cos x$ with $y = 2$ to determine the horizontal span, check $2 \ge 1 + \cos x$, and integrate the vertical height difference.</p>
      <ol>
        <li><strong>Find intersections &amp; identify the bounded region:</strong> Setting $1 + \cos x = 2$ gives $\cos x = 1$, whose solutions adjacent to $x = \pi$ are $x = 0$ (and symmetrically $x = 2\pi$). Since $\cos x \le 1$ everywhere, the horizontal line $y = 2$ always lies on or above $y = 1 + \cos x$, with strict inequality $1 + \cos x < 2$ on $(0, \pi]$ (at $x = \pi$, $y = 1 + \cos\pi = 0$). Thus $y = 2$ (top), $y = 1 + \cos x$ (bottom, meeting $y = 2$ at $(0, 2)$), and the vertical segment $x = \pi$ from $(\pi, 0)$ to $(\pi, 2)$ enclose a curvilinear region over $[0, \pi]$ <em>(note: the mirror region on $[\pi, 2\pi]$ meeting $y = 2$ at $(2\pi, 2)$ is congruent and has the exact same area)</em>.</li>
        <li><strong>Set up and evaluate the definite integral via FTC Part II:</strong> Because $2 - (1 + \cos x) = 1 - \cos x \ge 0$ is continuous on $[0, \pi]$ with antiderivative $G(x) = x - \sin x$, Theorem 9.3 yields
        $$\text{Area} = \int_0^\pi \bigl(2 - (1 + \cos x)\bigr)\,dx = \int_0^\pi (1 - \cos x)\,dx = \bigl[x - \sin x\bigr]_0^\pi = (\pi - 0) - (0 - 0) = \pi.$$</li>
      </ol>
      <p><strong>Examiner Feedback Warning (2025–26):</strong> Official feedback noted that a few candidates only sketched the figure without setting up and evaluating the definite integral—a sketch aids finding $[0, \pi]$, but full marks require computing $\int_0^\pi (1 - \cos x)\,dx = \pi$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先联立 $y = 1 + \cos x$ 与 $y = 2$ 找出封闭区域的交点端点，确认上边界高于下边界后，对竖直高度差积分。</p>
      <ol>
        <li><strong>求交点并刻画围成区域：</strong> 解 $1 + \cos x = 2 \iff \cos x = 1$，得与铅直线 $x = \pi$ 相邻的交点为 $x = 0$（右侧对称交点为 $x = 2\pi$）。因对一切 $x$ 恒有 $1 + \cos x \le 2$，且在 $(0, \pi]$ 上严格有 $1 + \cos x < 2$（在 $x = \pi$ 处 $y = 0$），故上边界 $y = 2$、下边界 $y = 1 + \cos x$（于 $(0, 2)$ 相切交汇）与右边界铅直线段 $x = \pi$ 在区间 $[0, \pi]$ 上围成一块有界曲边图形<em>（注：右侧 $[\pi, 2\pi]$ 上与 $(2\pi, 2)$ 围成的对称图形与之全等，面积亦完全相同）</em>。</li>
        <li><strong>列定积分并用牛顿–莱布尼茨公式求值：</strong> 高度差 $2 - (1 + \cos x) = 1 - \cos x \ge 0$ 在 $[0, \pi]$ 上连续，取原函数 $G(x) = x - \sin x$，由定理 9.3 得
        $$\text{Area} = \int_0^\pi \bigl(2 - (1 + \cos x)\bigr)\,dx = \int_0^\pi (1 - \cos x)\,dx = \bigl[x - \sin x\bigr]_0^\pi = \pi - 0 = \pi.$$</li>
      </ol>
      <p><strong>考官反馈警示（2025–26）：</strong> 官方 Feedback 指出少数考生只画出了几何图形却未动笔计算面积——草图仅用于确定积分区间 $[0, \pi]$，必须完整写出积分并算出 $\pi$。</p>`
    },
    {
      id: "mfc-ch9-q6",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Past Exams 2024–25 Q3(e) [3 marks] & 2023–24 Q2(f) [3 marks] · L'Hôpital + FTC I",
      sourceTagZh: "历年真题 2024–25 Q3(e) [3 分] & 2023–24 Q2(f) [3 分] · 变上限积分配合洛必达求极限",
      questionEn: String.raw`<p>Evaluate the following two past-exam limits without attempting to find elementary antiderivatives of the integrands:</p>
      <p>(a) $\displaystyle\lim_{x\to 0} \frac{\int_0^x \cos(t^2)\,dt}{x}$ <em>(2024–25 Q3(e), 3 marks)</em> &emsp;&emsp; (b) $\displaystyle\lim_{x\to 0} \frac{1}{x^2}\int_0^x \frac{t^3}{\sqrt{1 + t^3}}\,\mathrm{d}t$ <em>(2023–24 Q2(f), 3 marks)</em></p>`,
      questionZh: String.raw`<p>无需寻找被积函数的初等原函数，求下列两道历年真题极限：</p>
      <p>(a) $\displaystyle\lim_{x\to 0} \frac{\int_0^x \cos(t^2)\,dt}{x}$<em>（2024–25 Q3(e)，3 分）</em> &emsp;&emsp; (b) $\displaystyle\lim_{x\to 0} \frac{1}{x^2}\int_0^x \frac{t^3}{\sqrt{1 + t^3}}\,\mathrm{d}t$<em>（2023–24 Q2(f)，3 分）</em></p>`,
      hintEn: String.raw`Verify that each quotient has indeterminate form $0/0$ as $x \to 0$ (using continuity of the accumulation function at $0$), then apply L'Hôpital's Rule (Theorem 5.6) and differentiate the integral numerator via FTC Part I (Theorem 9.1).`,
      hintZh: String.raw`先由累积函数在 $0$ 处连续（且 $\int_0^0 = 0$）验证两式均属 $0/0$ 型未定式，再结合洛必达法则（定理 5.6）与微积分基本定理第一部分（定理 9.1）对分子直接求导。`,
      answerShortEn: String.raw`(a) $1$; (b) $0$.`,
      answerShortZh: String.raw`(a) $1$；(b) $0$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Neither $\cos(t^2)$ nor $\frac{t^3}{\sqrt{1+t^3}}$ needs to be integrated explicitly—verify the $0/0$ form and differentiate the accumulation numerator via FTC Part I inside L'Hôpital's Rule.</p>
      <ol>
        <li><strong>Part (a) — 2024–25 Q3(e):</strong> Let $F(x) = \int_0^x \cos(t^2)\,dt$. Since $t \mapsto \cos(t^2)$ is continuous on $\mathbb{R}$, Theorem 9.1 gives $F'(x) = \cos(x^2)$ everywhere, and $F(0) = 0$.<ul>
          <li><em>Method 1 (Direct derivative definition):</em> $\lim_{x\to 0}\frac{F(x) - F(0)}{x - 0} = F'(0) = \cos(0) = 1$.</li>
          <li><em>Method 2 (L'Hôpital + FTC Part I):</em> Since $\lim_{x\to 0} F(x) = F(0) = 0$ and $\lim_{x\to 0} x = 0$ ($0/0$ form, $(x)' = 1 \neq 0$), Theorem 5.6 gives $\lim_{x\to 0}\frac{F(x)}{x} = \lim_{x\to 0}\frac{\cos(x^2)}{1} = 1$.</li>
        </ul></li>
        <li><strong>Part (b) — 2023–24 Q2(f):</strong> On $(-1, \infty)$ (say for $|x| < \frac{1}{2}$), $g(t) = \frac{t^3}{\sqrt{1 + t^3}}$ is continuous because $1 + t^3 > \frac{7}{8} > 0$. Define $G(x) = \int_0^x \frac{t^3}{\sqrt{1+t^3}}\,dt$ on $(-\frac{1}{2}, \frac{1}{2})$; by Theorem 9.1, $G$ is differentiable (hence continuous) with $G(0) = 0$ and $G'(x) = \frac{x^3}{\sqrt{1+x^3}}$. Thus $\frac{G(x)}{x^2}$ has form $0/0$ as $x \to 0$, and for $0 < |x| < \frac{1}{2}$ we have $x^2 \neq 0$ and $(x^2)' = 2x \neq 0$. Applying L'Hôpital's Rule (Theorem 5.6) once and cancelling $x \neq 0$ gives
        $$\lim_{x\to 0}\frac{G(x)}{x^2} \stackrel{0/0}{=} \lim_{x\to 0}\frac{\dfrac{x^3}{\sqrt{1 + x^3}}}{2x} = \lim_{x\to 0}\frac{x^2}{2\sqrt{1 + x^3}} = \frac{0}{2\sqrt{1}} = 0.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever a $0/0$ limit contains $\int_a^{\beta(x)} g(t)\,dt$ with a continuous integrand $g$, resist trying to antidifferentiate $g$: verify the $0/0$ hypotheses and let L'Hôpital's Rule + FTC Part I strip the integral sign in one step.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 切勿硬求分子的无初等原函数积分——先核验 $0/0$ 型未定式，再联用洛必达法则（定理 5.6）与 FTC 第一部分（定理 9.1）一步求导去积分号。</p>
      <ol>
        <li><strong>(a) 2024–25 Q3(e)：</strong> 记 $F(x) = \int_0^x \cos(t^2)\,dt$。因 $\cos(t^2)$ 在 $\mathbb{R}$ 上连续，由定理 9.1 知 $F'(x) = \cos(x^2)$ 且 $F(0) = 0$。既可直接按导数定义得 $\lim_{x\to 0}\frac{F(x)-F(0)}{x-0} = F'(0) = \cos 0 = 1$；也可核验 $0/0$ 型后应用洛必达法则得 $\lim_{x\to 0}\frac{\cos(x^2)}{1} = 1$。</li>
        <li><strong>(b) 2023–24 Q2(f)：</strong> 当 $|x| < \frac{1}{2}$ 时，$1 + t^3 > \frac{7}{8} > 0$，故被积函数 $\frac{t^3}{\sqrt{1+t^3}}$ 在 $[-\frac{1}{2}, \frac{1}{2}]$ 上连续。令 $G(x) = \int_0^x \frac{t^3}{\sqrt{1+t^3}}\,dt$，由定理 9.1 知 $G$ 可导从而连续，$G(0) = 0$ 且 $G'(x) = \frac{x^3}{\sqrt{1+x^3}}$。因此当 $x \to 0$ 时 $\frac{G(x)}{x^2}$ 属 $0/0$ 型，且去心邻域内 $x^2 \neq 0,\ (x^2)' = 2x \neq 0$。应用一次定理 5.6 并在 $x \neq 0$ 下约去 $x$：
        $$\lim_{x\to 0}\frac{G(x)}{x^2} \stackrel{0/0}{=} \lim_{x\to 0}\frac{\dfrac{x^3}{\sqrt{1 + x^3}}}{2x} = \lim_{x\to 0}\frac{x^2}{2\sqrt{1 + x^3}} = \frac{0}{2} = 0.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 遇到分子含变限积分 $\int_a^{\beta(x)} g(t)\,dt$ 的 $0/0$ 型极限时，切忌硬求无初等原函数的积分——先核验 $g$ 的连续性与 $0/0$ 条件，再联用洛必达法则与 FTC 第一部分一步消去积分号。</p>`
    },
    {
      id: "mfc-ch9-q7",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Past Exam 2018–19 · Sec. A Q6(b)(ii) [2 marks] + Guided Extension · Hidden Endpoint Singularity",
      sourceTagZh: "历年真题改编 2018–19 · Section A Q6(b)(ii) [2 分] · 零点对数无界瑕积分与考官警示",
      questionEn: String.raw`<p>Consider the integral $\displaystyle\int_0^2 \log x\,dx$ <em>(based on 2018–19 Paper A, Sec. A Q6(b)(ii), where the natural logarithm was printed as <code>ln x</code>)</em>.</p>
      <ol>
        <li>Explain why $\log x$ is not Riemann integrable in the Chapter 8 sense on $[0, 2]$.</li>
        <li>Verify by differentiation on $(0, \infty)$ that $G(x) = x\log x - x$ is an antiderivative of $\log x$, and evaluate $\displaystyle\int_0^2 \log x\,dx$ strictly from Definition 9.15.</li>
      </ol>`,
      questionZh: String.raw`<p>考察积分 $\displaystyle\int_0^2 \log x\,dx$<em>（改编自 2018–19 真题 Paper A · Section A Q6(b)(ii)，原卷将本课程讲义中的自然对数 $\log x$ 印作 <code>ln x</code>）</em>。</p>
      <ol>
        <li>解释为什么该积分不是闭区间 $[0, 2]$ 上第 8 章意义下的常义黎曼积分。</li>
        <li>在 $(0, \infty)$ 上直接求导验证 $G(x) = x\log x - x$ 是 $\log x$ 的一个原函数，并严格按定义 9.15 计算反常积分 $\displaystyle\int_0^2 \log x\,dx$。</li>
      </ol>`,
      hintEn: String.raw`For (1), check the hypotheses required by Definition 8.4 for a proper Riemann integral on $[0, 2]$; for (2), write out the right-hand defining limit from Definition 9.15 on $[\varepsilon, 2]$ and handle the $0 \cdot (-\infty)$ boundary limit via L'Hôpital's Rule.`,
      hintZh: String.raw`第 (1) 问核查定义 8.4 对闭区间 $[0, 2]$ 上常义黎曼可积函数的前提要求；第 (2) 问按定义 9.15 写出 $[\varepsilon, 2]$ 上的右极限定义式，并用洛必达法则处理 $0 \cdot (-\infty)$ 型边界极限。`,
      answerShortEn: String.raw`Unbounded as $x \to 0^+$; converges to $2\log 2 - 2$.`,
      answerShortZh: String.raw`在 $x \to 0^+$ 时无界；反常积分收敛，值为 $2\log 2 - 2$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Treat $x = 0$ as an endpoint singularity via Definition 9.15 ($\varepsilon \to 0^+$), evaluate on $[\varepsilon, 2]$ using $G(x) = x\log x - x$, and apply the $0 \cdot (-\infty)$ limit $\lim_{\varepsilon\to 0^+}\varepsilon\log\varepsilon = 0$.</p>
      <ol>
        <li><strong>Why it is improper:</strong> First, $\log x$ is undefined at $x = 0$; second, even if assigned an arbitrary real value at $0$, $\lim_{x\to 0^+}\log x = -\infty$, so the function is <strong>unbounded</strong> on $[0, 2]$ and fails Definition 8.4 of Riemann integrability.</li>
        <li><strong>Antiderivative check &amp; defining limit:</strong> For $x > 0$, the Product Rule gives $G'(x) = 1\cdot\log x + x\cdot\frac{1}{x} - 1 = \log x$ <em>(in Section 10.3 Example 10.10, we derive $G(x)$ systematically via integration by parts)</em>. For every $\varepsilon \in (0, 2)$, $\log x$ is continuous on $[\varepsilon, 2]$, so Definition 9.15 and FTC Part II yield
        $$\int_0^2 \log x\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^2 \log x\,dx = \lim_{\varepsilon\to 0^+}\bigl[x\log x - x\bigr]_\varepsilon^2 = (2\log 2 - 2) - \lim_{\varepsilon\to 0^+}(\varepsilon\log\varepsilon - \varepsilon).$$</li>
        <li><strong>Evaluate the boundary limit (Example 5.14):</strong> By L'Hôpital's Rule on $-\infty/\infty$, $\lim_{\varepsilon\to 0^+}\varepsilon\log\varepsilon = \lim_{\varepsilon\to 0^+}\frac{\log\varepsilon}{1/\varepsilon} = \lim_{\varepsilon\to 0^+}\frac{1/\varepsilon}{-1/\varepsilon^2} = \lim_{\varepsilon\to 0^+}(-\varepsilon) = 0$. Hence $\int_0^2 \log x\,dx = 2\log 2 - 2$.</li>
      </ol>
      <p><strong>Examiner Feedback Highlight (2018–19):</strong> Official feedback stressed that most candidates failed to notice $\log x$ (printed as <code>ln x</code>) is unbounded near $0$ and omitted the mandatory defining limit $\lim_{\varepsilon\to 0^+}\int_\varepsilon^2 \log x\,dx$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 识别左端点 $x = 0$ 为无界奇点，按定义 9.15 先写右极限 $\varepsilon \to 0^+$，在 $[\varepsilon, 2]$ 上用原函数 $x\log x - x$ 求值后再用洛必达法则处理 $\varepsilon\log\varepsilon$。</p>
      <ol>
        <li><strong>非黎曼可积原因：</strong> $\log x$ 在 $x = 0$ 处无定义，且即使在 $0$ 处补充赋值，因 $\lim_{x\to 0^+}\log x = -\infty$，函数在 $[0, 2]$ 上<strong>无界</strong>，不满足定义 8.4 的有界前提。</li>
        <li><strong>验证原函数并写出定义极限：</strong> 在 $(0, \infty)$ 上由乘积法则得 $(x\log x - x)' = \log x + x\cdot\frac{1}{x} - 1 = \log x$<em>（第 10 章例 10.10 将用分部积分法从头推导出该原函数）</em>。对任意 $\varepsilon \in (0, 2)$，$\log x$ 在 $[\varepsilon, 2]$ 上连续，由定义 9.15 与定理 9.3 得
        $$\int_0^2 \log x\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^2 \log x\,dx = \lim_{\varepsilon\to 0^+}\bigl[x\log x - x\bigr]_\varepsilon^2 = (2\log 2 - 2) - \lim_{\varepsilon\to 0^+}(\varepsilon\log\varepsilon - \varepsilon).$$</li>
        <li><strong>求边界极限（第 5 章例 5.14）：</strong> 由 $\lim_{\varepsilon\to 0^+}\varepsilon\log\varepsilon = \lim_{\varepsilon\to 0^+}\frac{\log\varepsilon}{1/\varepsilon} = \lim_{\varepsilon\to 0^+}(-\varepsilon) = 0$，得原反常积分收敛且等于 $2\log 2 - 2$。</li>
      </ol>
      <p><strong>考官反馈重点（2018–19）：</strong> 阅卷反馈专门指出多数考生未察觉对数在 $0^+$ 处的无界性，漏写了定义极限 $\lim_{\varepsilon\to 0^+}\int_\varepsilon^2$ 而失分。</p>`
    },
    {
      id: "mfc-ch9-q8",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice · Def. 9.17 Interior Singularities & False-Antiderivative Trap",
      sourceTagZh: "强化改编题 · 定义 9.17 内部奇点独立拆分与跨极点错代原函数反例",
      questionEn: String.raw`<p>Both integrals below have an interior singularity at $c = 0$. Using Definition 9.17, decide whether each improper integral converges (finding its exact value if it does), and explain what goes wrong if a student writes $\int_{-1}^1 x^{-2}\,dx = [-x^{-1}]_{-1}^1 = -2$:</p>
      <p>(a) $\displaystyle\int_{-1}^2 x^{-2/3}\,dx$ <em>(where $x^{-2/3} := (x^{1/3})^{-2}$ for $x \neq 0$)</em> &emsp;&emsp; (b) $\displaystyle\int_{-1}^1 \frac{1}{x^2}\,dx$</p>`,
      questionZh: String.raw`<p>下列两个积分均在区间内点 $c = 0$ 处含无界奇点。严格按定义 9.17 判断各自的敛散性（若收敛求出精确值），并剖析错写 $\int_{-1}^1 x^{-2}\,dx = [-x^{-1}]_{-1}^1 = -2$ 的根本错误：</p>
      <p>(a) $\displaystyle\int_{-1}^2 x^{-2/3}\,dx$<em>（其中 $x \neq 0$ 时 $x^{-2/3} := (x^{1/3})^{-2}$）</em> &emsp;&emsp; (b) $\displaystyle\int_{-1}^1 \frac{1}{x^2}\,dx$</p>`,
      hintEn: String.raw`Split each integral at $c = 0$ into two separate one-sided endpoint improper integrals ($\varepsilon_1 \to 0^+$ from the left and $\varepsilon_2 \to 0^+$ from the right); check whether BOTH sides converge independently.`,
      hintZh: String.raw`按定义 9.17 在内部奇点 $c = 0$ 处拆分为左、右两个独立的单侧端点反常积分（分别令 $\varepsilon_1 \to 0^+$ 与 $\varepsilon_2 \to 0^+$），仅当两侧同时收敛时原积分才收敛。`,
      answerShortEn: String.raw`(a) Converges to $3\bigl(1 + 2^{1/3}\bigr)$; (b) Diverges (FTC II is invalid across the pole $x = 0$).`,
      answerShortZh: String.raw`(a) 收敛于 $3\bigl(1 + 2^{1/3}\bigr)$；(b) 发散（不能跨越内部极点 $x = 0$ 套用牛顿–莱布尼茨公式）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Never evaluate $[G(x)]_a^b$ across an interior singularity $c \in (a, b)$—split at $c = 0$ via Definition 9.17 and test both one-sided limits separately.</p>
      <ol>
        <li><strong>Part (a) — Convergent interior singularity ($p = \frac{2}{3} < 1$):</strong> On $(0, \infty)$, $\frac{d}{dx}\bigl(3x^{1/3}\bigr) = x^{-2/3}$; on $(-\infty, 0)$, writing the real cube root as $x^{1/3} = -(-x)^{1/3}$ and applying the Chain Rule likewise gives $\frac{d}{dx}\bigl(3x^{1/3}\bigr) = 3\bigl(-\frac{1}{3}(-x)^{-2/3}(-1)\bigr) = (-x)^{-2/3} = x^{-2/3}$. Splitting at $c = 0$ via Definition 9.17:
        $$\int_{-1}^0 x^{-2/3}\,dx := \lim_{\varepsilon_1\to 0^+}\int_{-1}^{-\varepsilon_1} x^{-2/3}\,dx = \lim_{\varepsilon_1\to 0^+}\bigl[3x^{1/3}\bigr]_{-1}^{-\varepsilon_1} = \lim_{\varepsilon_1\to 0^+}\bigl(-3\varepsilon_1^{1/3} - (-3)\bigr) = 3,$$
        $$\int_0^2 x^{-2/3}\,dx := \lim_{\varepsilon_2\to 0^+}\int_{\varepsilon_2}^2 x^{-2/3}\,dx = \lim_{\varepsilon_2\to 0^+}\bigl[3x^{1/3}\bigr]_{\varepsilon_2}^2 = \lim_{\varepsilon_2\to 0^+}\bigl(3\cdot 2^{1/3} - 3\varepsilon_2^{1/3}\bigr) = 3\cdot 2^{1/3}.$$
        Since <strong>both</strong> one-sided integrals converge to finite numbers, $\int_{-1}^2 x^{-2/3}\,dx = 3 + 3\cdot 2^{1/3} = 3\bigl(1 + 2^{1/3}\bigr)$.</li>
        <li><strong>Part (b) — Divergent interior singularity &amp; diagnosis of $-2 < 0$:</strong> Splitting at $c = 0$ via Definition 9.17 and testing the right half gives
        $$\int_0^1 \frac{1}{x^2}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-2}\,dx = \lim_{\varepsilon\to 0^+}\left[-\frac{1}{x}\right]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\left(\frac{1}{\varepsilon} - 1\right) = +\infty$$
        (and the left half also diverges to $+\infty$). Hence $\int_{-1}^1 x^{-2}\,dx$ <strong>diverges</strong>. Writing $[-x^{-1}]_{-1}^1 = -2$ illegally applies Theorem 9.3 (FTC Part II) across $x = 0$, where both $f(x) = x^{-2}$ and $G(x) = -x^{-1}$ fail to be continuous or defined—producing a negative number $-2$ for a strictly positive integrand $x^{-2} > 0$!</li>
      </ol>
      <p><strong>Method Summary:</strong> Before applying $[G(x)]_a^b$ on any interval $[a, b]$, always scan the interior $(a, b)$ for points where $f$ blows up: interior singularities must be split at $c$ under Definition 9.17 and converge on both sides independently.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 严禁跨越内部无定义奇点直接代原函数上下限——必须按定义 9.17 在 $c = 0$ 处拆成左、右两段独立取极限。</p>
      <ol>
        <li><strong>(a) 内部奇点两侧均收敛（$p = \frac{2}{3} < 1$）：</strong> 在 $(0, \infty)$ 上 $(3x^{1/3})' = x^{-2/3}$；在负半轴 $(-\infty, 0)$ 上由实立方根 $x^{1/3} = -(-x)^{1/3}$ 及链式法则同样有 $(3x^{1/3})' = 3\bigl(-\frac{1}{3}(-x)^{-2/3}(-1)\bigr) = (-x)^{-2/3} = x^{-2/3}$。按定义 9.17 在 $c = 0$ 处拆分：
        $$\int_{-1}^0 x^{-2/3}\,dx := \lim_{\varepsilon_1\to 0^+}\int_{-1}^{-\varepsilon_1} x^{-2/3}\,dx = \lim_{\varepsilon_1\to 0^+}\bigl[3x^{1/3}\bigr]_{-1}^{-\varepsilon_1} = \lim_{\varepsilon_1\to 0^+}\bigl(-3\varepsilon_1^{1/3} + 3\bigr) = 3,$$
        $$\int_0^2 x^{-2/3}\,dx := \lim_{\varepsilon_2\to 0^+}\int_{\varepsilon_2}^2 x^{-2/3}\,dx = \lim_{\varepsilon_2\to 0^+}\bigl[3x^{1/3}\bigr]_{\varepsilon_2}^2 = 3\cdot 2^{1/3}.$$
        因左、右两侧各自独立收敛，故原反常积分收敛且等于 $3 + 3\cdot 2^{1/3} = 3\bigl(1 + 2^{1/3}\bigr)$。</li>
        <li><strong>(b) 内部奇点发散与“正函数积出 $-2$”错因剖析：</strong> 按定义 9.17 先查右半支：
        $$\int_0^1 \frac{1}{x^2}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-2}\,dx = \lim_{\varepsilon\to 0^+}\left[-\frac{1}{x}\right]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\left(\frac{1}{\varepsilon} - 1\right) = +\infty$$
        （左半支同样趋于 $+\infty$），故 $\int_{-1}^1 x^{-2}\,dx$ <strong>严格发散</strong>。错误写法 $[-x^{-1}]_{-1}^1 = -2$ 违背了定理 9.3 要求 $f$ 与 $G$ 在整个闭区间 $[-1, 1]$ 上连续（且 $G$ 在 $(-1, 1)$ 内处处可导）的核心前提——在极点 $x = 0$ 处二者均无定义，强行跨极点相减才闹出了“严格正函数积出负数 $-2$”的荒谬矛盾！</li>
      </ol>
      <p><strong>方法总结：</strong> 套用牛顿–莱布尼茨公式 $[G(x)]_a^b$ 前，第一步必先排查开区间 $(a, b)$ 内是否存在无界奇点——一旦存在内点奇点 $c$，必须按定义 9.17 拆成左右两个独立单侧极限分别判敛散。</p>`
    },
    {
      id: "mfc-ch9-q9",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Past Exam 2019–20 · Sec. D Q11(a) [2 marks] + Proof Extension · Closed-Interval Domain Trap",
      sourceTagZh: "历年真题改编 2019–20 · Section D Q11(a) [2 分] · 构造闭区间 [0,1] 无界可收敛瑕积分函数",
      questionEn: String.raw`<p>Give an explicit example of an unbounded function $f$ defined on the <strong>entire closed interval $[0, 1]$</strong> whose improper integral $\displaystyle\int_0^1 f(x)\,dx$ converges. Prove that your $f$ is unbounded on $[0, 1]$, evaluate $\displaystyle\int_0^1 f(x)\,dx$ from Definition 9.15, and state why writing $f(x) = \frac{1}{\sqrt{x}}$ alone is marked wrong.</p>`,
      questionZh: String.raw`<p>构造一个定义在<strong>整个闭区间 $[0, 1]$</strong> 上的无界函数 $f$，使其反常积分 $\displaystyle\int_0^1 f(x)\,dx$ 收敛。证明你所给的 $f$ 在 $[0, 1]$ 上无界，从定义 9.15 出发算出 $\displaystyle\int_0^1 f(x)\,dx$ 的值，并说明为何只写 $f(x) = \frac{1}{\sqrt{x}}$ 会被判错。</p>`,
      hintEn: String.raw`Consult Equation (9.6) to select a suitable power exponent near $0^+$, and carefully check whether the natural domain of your formula covers every point of the closed interval specified in the question.`,
      hintZh: String.raw`参照判据式 (9.6) 在右邻域选取合适的幂指数，并仔细核查所写表达式的自然定义域是否完整覆盖题干要求的整个闭区间。`,
      answerShortEn: String.raw`Set $f(x) = x^{-1/2}$ for $x \in (0, 1]$ and $f(0) = 0$; unbounded since $f(1/n^2) = n \to \infty$, $\int_0^1 f(x)\,dx = 2$, and bare $1/\sqrt{x}$ is undefined at $0$ (domain $(0, 1] \neq [0, 1]$).`,
      answerShortZh: String.raw`当 $x \in (0, 1]$ 时取 $f(x) = x^{-1/2}$ 且补定义 $f(0) = 0$；由 $f(1/n^2) = n \to \infty$ 知无界，$\int_0^1 f(x)\,dx = 2$；单写 $1/\sqrt{x}$ 在 $0$ 处无定义（定义域仅为 $(0, 1] \neq [0, 1]$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine $x^{-1/2}$ ($p = \frac{1}{2} < 1$) on $(0, 1]$ with an explicit point definition $f(0) = 0$ to satisfy both the domain requirement $[0, 1]$ and convergence at $0^+$.</p>
      <ol>
        <li><strong>Explicit construction on $[0, 1]$:</strong> Define $f : [0, 1] \to \mathbb{R}$ by
        $$f(x) = \begin{cases} \dfrac{1}{\sqrt{x}}, & x \in (0, 1], \\[6pt] 0, & x = 0. \end{cases}$$</li>
        <li><strong>Proof of unboundedness on $[0, 1]$:</strong> Given any $M > 0$, choose $n \in \mathbb{Z}_+$ with $n > M$ (Archimedean property). Then $x_n := \frac{1}{n^2} \in (0, 1] \subseteq [0, 1]$ satisfies $f(x_n) = \frac{1}{\sqrt{1/n^2}} = n > M$, so $f$ has no upper bound on $[0, 1]$.</li>
        <li><strong>Convergence of the improper integral (Definition 9.15):</strong> For every $\varepsilon \in (0, 1)$, $f(x) = x^{-1/2}$ is continuous (hence Riemann integrable) on $[\varepsilon, 1]$, and
        $$\int_0^1 f(x)\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-1/2}\,dx = \lim_{\varepsilon\to 0^+}\bigl[2\sqrt{x}\bigr]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\bigl(2 - 2\sqrt{\varepsilon}\bigr) = 2.$$</li>
        <li><strong>Why bare $f(x) = \frac{1}{\sqrt{x}}$ loses marks (2019–20 Official Feedback):</strong> The formula $\frac{1}{\sqrt{x}}$ is undefined at $x = 0$, so its natural domain is $(0, 1]$ rather than the requested closed interval $[0, 1]$.</li>
      </ol>
      <p><strong>Method Summary:</strong> In constructive exam questions asking for a function "on $[a, b]$", always verify two things separately: (1) your formula assigns a real value at <em>every</em> point of $[a, b]$ (use piecewise definition at singularities!), and (2) the required improper limit converges.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在 $(0, 1]$ 上选取 $p = \frac{1}{2} < 1$ 的幂函数 $x^{-1/2}$，并在左端点显式补齐 $f(0) = 0$，兼顾闭区间定义域与零点瑕积分收敛。</p>
      <ol>
        <li><strong>分段显式构造：</strong> 定义函数 $f : [0, 1] \to \mathbb{R}$ 为
        $$f(x) = \begin{cases} \dfrac{1}{\sqrt{x}}, & x \in (0, 1], \\[6pt] 0, & x = 0. \end{cases}$$</li>
        <li><strong>证明在 $[0, 1]$ 上无界：</strong> 对任意实数 $M > 0$，由阿基米德性质取正整数 $n > M$，则点 $x_n := \frac{1}{n^2} \in (0, 1] \subseteq [0, 1]$ 满足 $f(x_n) = n > M$，故 $f$ 在 $[0, 1]$ 上无界。</li>
        <li><strong>按定义 9.15 求反常积分：</strong> 对任意 $\varepsilon \in (0, 1)$，$f$ 在 $[\varepsilon, 1]$ 上等于连续函数 $x^{-1/2}$，从而黎曼可积，且
        $$\int_0^1 f(x)\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-1/2}\,dx = \lim_{\varepsilon\to 0^+}\bigl[2\sqrt{x}\bigr]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\bigl(2 - 2\sqrt{\varepsilon}\bigr) = 2.$$</li>
        <li><strong>单写 $f(x) = \frac{1}{\sqrt{x}}$ 扣分原因（2019–20 考官 Feedback）：</strong> 分母含 $\sqrt{x}$ 在 $x = 0$ 处无意义，其定义域仅为半开区间 $(0, 1]$，不满足题干“function on $[0, 1]$”的定义域要求。</li>
      </ol>
      <p><strong>方法总结：</strong> 凡考场要求构造“定义在闭区间 $[a, b]$ 上”的函数，务必同时核查两点：① 在 $[a, b]$ 的每一点（含奇点处分段补赋值）均有实数定义；② 按定义 9.15 算出的单侧极限有限收敛。</p>`
    },
    {
      id: "mfc-ch9-q10",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Past Exam 2019–20 · Sec. D Q11(b)(i)–(iii) [9 marks] · Full FTC Part I Theory Chain",
      sourceTagZh: "历年真题 2019–20 · Section D Q11(b)(i)–(iii) [9 分] · 累积函数连续性、单点可导证明与不可导构造",
      questionEn: String.raw`<p>Let $f : [a, b] \to \mathbb{R}$ be a Riemann integrable function, where $a < b$. Define $F(x) := \displaystyle\int_a^x f(t)\,dt$ for $x \in [a, b]$.</p>
      <ol>
        <li><strong>[3 marks]</strong> Prove that $F$ is a continuous function on $(a, b)$ <em>(meaning $F$ is continuous at every point in $(a, b)$)</em>.</li>
        <li><strong>[4 marks]</strong> Prove that if $f$ is continuous at $c \in [a, b]$, then $F$ is differentiable at $c$ and $F'(c) = f(c)$ <em>(interpreting $F'(c)$ as the appropriate one-sided derivative when $c = a$ or $c = b$)</em>.</li>
        <li><strong>[2 marks]</strong> Give an explicit Riemann integrable function $f : [a, b] \to \mathbb{R}$ such that $F$ is not a differentiable function on $(a, b)$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $f : [a, b] \to \mathbb{R}\ (a < b)$ 为黎曼可积函数，定义 $F(x) := \displaystyle\int_a^x f(t)\,dt\ (x \in [a, b])$。</p>
      <ol>
        <li><strong>[3 分]</strong> 证明 $F$ 在开区间 $(a, b)$ 上连续<em>（即在 $(a, b)$ 内每一点连续）</em>。</li>
        <li><strong>[4 分]</strong> 证明：若 $f$ 在点 $c \in [a, b]$ 处连续，则 $F$ 在点 $c$ 处可导且 $F'(c) = f(c)$<em>（当 $c = a$ 或 $c = b$ 时理解为对应的区间单侧导数）</em>。</li>
        <li><strong>[2 分]</strong> 构造一个显式的黎曼可积函数 $f : [a, b] \to \mathbb{R}$，使得 $F$ 在 $(a, b)$ 上并非处处可导。</li>
      </ol>`,
      hintEn: String.raw`In (1), combine Definition 8.4's boundedness property with the absolute integral bound Eq. (8.4) to control $F(x + \Delta x) - F(x)$; in (2), rewrite the difference quotient minus $f(c)$ as a single integral over $[c, c + h]$; in (3), consider how to place a jump discontinuity inside the open interval $(a, b)$.`,
      hintZh: String.raw`第 (1) 问结合定义 8.4 的有界性与绝对值积分界 (8.4) 控制增量 $F(x + \Delta x) - F(x)$；第 (2) 问将差商与 $f(c)$ 之差通分合并到同一积分号下；第 (3) 问思考如何在开区间 $(a, b)$ 内部构造跳跃间断点。`,
      answerShortEn: String.raw`(1) $|F(x+h)-F(x)| \le M|h| \to 0$; (2) $\left|\frac{F(c+h)-F(c)}{h} - f(c)\right| \le \frac{\varepsilon}{2} < \varepsilon$ via Eq. (8.4); (3) $f(x) = \operatorname{sgn}\!\bigl(x - \frac{a+b}{2}\bigr)$ breaks differentiability at $\frac{a+b}{2}$.`,
      answerShortZh: String.raw`(1) $|F(x+h)-F(x)| \le M|h| \to 0$；(2) 由式 (8.4) 得 $\left|\frac{F(c+h)-F(c)}{h} - f(c)\right| \le \frac{\varepsilon}{2} < \varepsilon$；(3) 取 $f(x) = \operatorname{sgn}\!\bigl(x - \frac{a+b}{2}\bigr)$ 在中点处不可导。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Boundedness of $f$ gives Lipschitz continuity of $F$ everywhere (Part 1), continuity of $f$ at $c$ upgrades the oscillation on $[c, c+h]$ to $O(\varepsilon)$ for differentiability (Part 2), and a jump at the midpoint creates a corner inside $(a, b)$ (Part 3).</p>
      <ol>
        <li><strong>Proof of (1) — Continuity on $(a, b)$ (matching 2019–20 Examiner Feedback):</strong> Since $f \in \mathcal{R}([a, b])$, Definition 8.4 implies $f$ is bounded on $[a, b]$: there exists $M > 0$ such that $|f(t)| \le M$ for all $t \in [a, b]$. Fix $x \in (a, b)$ and let $r := \min\{x - a, b - x\} > 0$. For any $\Delta x \in \mathbb{R}$ with $|\Delta x| < r$, we have $x + \Delta x \in [a, b]$, and oriented additivity plus Eq. (8.4) yield
        $$|F(x + \Delta x) - F(x)| = \left|\int_x^{x+\Delta x} f(t)\,dt\right| \le M|\Delta x|.$$
        Given $\varepsilon > 0$, set $\delta := \min\left\{r, \frac{\varepsilon}{M}\right\} > 0$; then $|\Delta x| < \delta \implies |F(x + \Delta x) - F(x)| < M\cdot\frac{\varepsilon}{M} = \varepsilon$, proving $F$ is continuous at $x$.</li>
        <li><strong>Proof of (2) — Differentiability at a continuity point $c$:</strong> Let $\varepsilon > 0$. Since $f$ is continuous at $c \in [a, b]$, there exists $\delta_0 > 0$ such that every $t \in [a, b]$ with $|t - c| < \delta_0$ satisfies $|f(t) - f(c)| < \frac{\varepsilon}{2}$. For any nonzero $h$ such that $c + h \in [a, b]$ and $0 < |h| < \delta_0$ (for $c \in (a, b)$, restrict $0 < |h| < \min\{c - a, b - c, \delta_0\}$; for $c = a$, take $0 < h < \min\{b - a, \delta_0\}$; for $c = b$, take $-\min\{b - a, \delta_0\} < h < 0$), every $t$ between $c$ and $c + h$ satisfies $|t - c| \le |h| < \delta_0$, hence $|f(t) - f(c)| \le \frac{\varepsilon}{2}$. Using $\int_c^{c+h} f(c)\,dt = f(c)h$ and Eq. (8.4),
        $$\left|\frac{F(c + h) - F(c)}{h} - f(c)\right| = \frac{1}{|h|}\left|\int_c^{c+h}\bigl(f(t) - f(c)\bigr)\,dt\right| \le \frac{1}{|h|}\cdot\frac{\varepsilon}{2}|h| = \frac{\varepsilon}{2} < \varepsilon.$$
        By Definition 3.2, $F'(c) = f(c)$ (two-sided on $(a, b)$, right/left derivative at $a$ or $b$).</li>
        <li><strong>Construction for (3) — Shifted sign function on $[a, b]$:</strong> Let $m := \frac{a + b}{2} \in (a, b)$ and define $f : [a, b] \to \mathbb{R}$ by $f(x) = \operatorname{sgn}(x - m)$ ($-1$ on $[a, m)$, $0$ at $m$, $+1$ on $(m, b]$). As a step function, $f \in \mathcal{R}([a, b])$. For $x \in [a, m]$, $F(x) = \int_a^x (-1)\,dt = -(x - a)$; for $x \in (m, b]$, $F(x) = \int_a^m (-1)\,dt + \int_m^x 1\,dt = -(m - a) + (x - m)$. Hence at $m \in (a, b)$, $F'_-(m) = -1 \neq +1 = F'_+(m)$, so $F$ is not differentiable at $m \in (a, b)$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Keep the regularity hierarchy of $F(x) = \int_a^x f(t)\,dt$ crystal clear: $f \in \mathcal{R}([a, b])$ (boundedness) $\implies F$ is Lipschitz continuous on $[a, b]$; $f$ continuous at $c \implies F'(c) = f(c)$; a jump discontinuity in $(a, b)$ produces a non-differentiable corner.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 可积函数的有界性直接给出 $F$ 的 Lipschitz 连续性（第 1 问）；单点连续性把 $[c, c+h]$ 上的偏差压到 $\frac{\varepsilon}{2}$ 以严格证明可导（第 2 问）；将例 9.6 平移至区间中点即可构造内点不可导反例（第 3 问）。</p>
      <ol>
        <li><strong>(1) 证明 $F$ 在 $(a, b)$ 上连续（严格对齐 2019–20 考官标准答案）：</strong> 因 $f \in \mathcal{R}([a, b])$，由定义 8.4 知存在常数 $M > 0$ 使对一切 $t \in [a, b]$ 有 $|f(t)| \le M$。任取 $x \in (a, b)$，令 $r := \min\{x - a, b - x\} > 0$。当 $|\Delta x| < r$ 时 $x + \Delta x \in [a, b]$，由定向可加性与绝对值估计式 (8.4) 得
        $$|F(x + \Delta x) - F(x)| = \left|\int_x^{x+\Delta x} f(t)\,dt\right| \le M|\Delta x|.$$
        任给 $\varepsilon > 0$，取 $\delta := \min\left\{r, \frac{\varepsilon}{M}\right\} > 0$，当 $|\Delta x| < \delta$ 时 $|F(x + \Delta x) - F(x)| < \varepsilon$，故 $F$ 在 $x$ 处连续。</li>
        <li><strong>(2) 证明在连续点 $c$ 处可导且 $F'(c) = f(c)$：</strong> 任给 $\varepsilon > 0$。由 $f$ 在 $c \in [a, b]$ 处连续，存在 $\delta_0 > 0$ 使满足 $|t - c| < \delta_0$ 的 $t \in [a, b]$ 均有 $|f(t) - f(c)| < \frac{\varepsilon}{2}$。对满足 $c + h \in [a, b]$ 且 $0 < |h| < \delta_0$ 的步长 $h$（当 $c \in (a, b)$ 时取双侧 $0 < |h| < \min\{c - a, b - c, \delta_0\}$；当 $c = a$ 或 $c = b$ 时分别取右步长 $h > 0$ 或左步长 $h < 0$），介于 $c$ 与 $c + h$ 之间的任意点 $t$ 都满足 $|t - c| \le |h| < \delta_0$，故 $|f(t) - f(c)| \le \frac{\varepsilon}{2}$。结合 $\int_c^{c+h} f(c)\,dt = f(c)h$ 与式 (8.4) 得
        $$\left|\frac{F(c + h) - F(c)}{h} - f(c)\right| = \frac{1}{|h|}\left|\int_c^{c+h}\bigl(f(t) - f(c)\bigr)\,dt\right| \le \frac{1}{|h|}\cdot\frac{\varepsilon}{2}|h| = \frac{\varepsilon}{2} < \varepsilon,$$
        由定义 3.2 知 $F'(c) = f(c)$（内点为双侧导数，端点为对应单侧导数）。</li>
        <li><strong>(3) 构造 $[a, b]$ 上使 $F$ 在 $(a, b)$ 内不可导的可积函数：</strong> 取区间中点 $m := \frac{a + b}{2} \in (a, b)$，定义平移符号函数 $f(x) = \operatorname{sgn}(x - m)$（$x \in [a, m)$ 取 $-1$，$x = m$ 取 $0$，$x \in (m, b]$ 取 $1$）。作为两段常值阶梯函数，$f \in \mathcal{R}([a, b])$。当 $x \in [a, m]$ 时 $F(x) = -(x - a)$；当 $x \in (m, b]$ 时 $F(x) = -(m - a) + (x - m)$。故在内点 $m$ 处左导数 $F'_-(m) = -1 \neq +1 = F'_+(m)$，$F$ 在 $m \in (a, b)$ 处不可导。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 理清累积函数 $F(x) = \int_a^x f(t)\,dt$ 的三层正则性阶梯：$f$ 黎曼可积（有界）$\implies F$ 在 $[a, b]$ 上 Lipschitz 连续；$f$ 在点 $c$ 连续 $\implies F'(c) = f(c)$；开区间内的跳跃间断则会折出不可导尖角。</p>`
    },
    {
      id: "mfc-ch9-q11",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted Synthesis · Eqs. (9.4) & (9.6) Universal Divergence of x⁻ᵖ on (0, ∞)",
      sourceTagZh: "拔高证明题 · 式 (9.4) 与式 (9.6) 综合 —— 证明 ∫₀^∞ x⁻ᵖ dx 对一切实数 p 恒发散",
      questionEn: String.raw`<p>For $p \in \mathbb{R}$, consider the doubly improper integral over $(0, \infty)$ defined by splitting at $c = 1$:</p>
      $$\int_0^\infty x^{-p}\,dx := \int_0^1 x^{-p}\,dx + \int_1^\infty x^{-p}\,dx$$
      <p><em>(which converges if and only if both $\lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-p}\,dx$ and $\lim_{R\to\infty}\int_1^R x^{-p}\,dx$ exist as finite real numbers)</em>.</p>
      <ol>
        <li>Prove that $\displaystyle\int_0^\infty x^{-p}\,dx$ <strong>diverges for EVERY real number $p \in \mathbb{R}$</strong>.</li>
        <li>Explain why $\displaystyle\int_0^\infty \frac{1}{1 + x^2}\,dx$ avoids both divergence mechanisms and compute its exact value.</li>
      </ol>`,
      questionZh: String.raw`<p>对任意实数 $p \in \mathbb{R}$，考察在 $(0, \infty)$ 上同时涉及零点与无穷远的反常积分（在分界点 $c = 1$ 处拆分）：</p>
      $$\int_0^\infty x^{-p}\,dx := \int_0^1 x^{-p}\,dx + \int_1^\infty x^{-p}\,dx$$
      <p><em>（规定当且仅当 $\lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-p}\,dx$ 与 $\lim_{R\to\infty}\int_1^R x^{-p}\,dx$ 均作为有限实数存在时才称其收敛）</em>。</p>
      <ol>
        <li>严格证明：对<strong>一切实数 $p \in \mathbb{R}$</strong>，反常积分 $\displaystyle\int_0^\infty x^{-p}\,dx$ 恒<strong>发散</strong>！</li>
        <li>解释为什么 $\displaystyle\int_0^\infty \frac{1}{1 + x^2}\,dx$ 能同时避开零点与无穷远两端的发散陷阱，并求出其精确值。</li>
      </ol>`,
      hintEn: String.raw`Compare the set of exponents $p$ for which $\int_0^1 x^{-p}\,dx$ converges (Eq. 9.6) with the set of exponents $p$ for which $\int_1^\infty x^{-p}\,dx$ converges (Eq. 9.4); in (2), examine how $\frac{1}{1+x^2}$ behaves near $x = 0$ versus as $x \to \infty$.`,
      hintZh: String.raw`对比使 $\int_0^1 x^{-p}\,dx$ 收敛的指数集合（式 9.6）与使 $\int_1^\infty x^{-p}\,dx$ 收敛的指数集合（式 9.4）是否有交集；第 (2) 问分别观察 $\frac{1}{1+x^2}$ 在 $x = 0$ 附近的有界性与 $x \to \infty$ 时的衰减阶。`,
      answerShortEn: String.raw`(1) Convergence requires both $p < 1$ on $(0, 1]$ and $p > 1$ on $[1, \infty)$, which is impossible; (2) bounded at $0$ and $\sim x^{-2}$ ($p = 2 > 1$) at $\infty$, converging to $\frac{\pi}{2}$.`,
      answerShortZh: String.raw`(1) 收敛需同时满足 $p < 1$ 与 $p > 1$，交集为空故恒发散；(2) 在 $0$ 处连续有界、在 $\infty$ 处按 $x^{-2}\ (p=2>1)$ 衰减，收敛于 $\frac{\pi}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> No single power $x^{-p}$ has a scale break—its exponent near $0^+$ and near $+\infty$ is the same $p$, forcing it into the empty intersection $(-\infty, 1) \cap (1, \infty) = \emptyset$.</p>
      <ol>
        <li><strong>Exhaustive three-case proof of divergence for all $p \in \mathbb{R}$:</strong> By definition, $\int_0^\infty x^{-p}\,dx$ converges if and only if <em>both</em> $I_1 := \int_0^1 x^{-p}\,dx$ and $I_2 := \int_1^\infty x^{-p}\,dx$ converge.<ul>
          <li><em>If $p < 1$:</em> Although $I_1$ converges to $\frac{1}{1 - p}$ by Equation (9.6), Equation (9.4) shows $I_2 = \lim_{R\to\infty}\frac{R^{1-p} - 1}{1 - p} = +\infty$ diverges.</li>
          <li><em>If $p = 1$:</em> Both halves diverge: $I_1 = \lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty$ and $I_2 = \lim_{R\to\infty}\log R = +\infty$.</li>
          <li><em>If $p > 1$:</em> Although $I_2$ converges to $\frac{1}{p - 1}$ by Equation (9.4), Equation (9.6) shows $I_1 = \lim_{\varepsilon\to 0^+}\frac{\varepsilon^{-(p-1)} - 1}{p - 1} = +\infty$ diverges.</li>
        </ul>
        In every case $p \in \mathbb{R}$, at least one of $I_1, I_2$ fails to converge, so $\int_0^\infty x^{-p}\,dx$ <strong>always diverges</strong>. $\square$</li>
        <li><strong>Why $\int_0^\infty \frac{1}{1+x^2}\,dx$ converges:</strong> Adding $1$ in the denominator decouples the two regimes! Near $x = 0$, $\frac{1}{1 + x^2}$ is continuous and bounded by $1$ on $[0, 1]$ (behaving like $x^0$, i.e. $p = 0 < 1$, with no singularity at $0$ at all!), whereas as $x \to \infty$ it decays like $x^{-2}$ ($p = 2 > 1$). By Definition 9.10,
        $$\int_0^\infty \frac{1}{1 + x^2}\,dx := \lim_{R\to\infty}\int_0^R \frac{1}{1 + x^2}\,dx = \lim_{R\to\infty}\bigl[\arctan x\bigr]_0^R = \lim_{R\to\infty}\arctan R = \frac{\pi}{2}.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Convergent integrals over $(0, \infty)$ require <em>two different</em> asymptotic behaviours—mild growth ($p < 1$, or boundedness) near $0^+$ and rapid decay ($p > 1$) as $x \to \infty$—which no pure power $x^{-p}$ can satisfy simultaneously.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 单一幂函数 $x^{-p}$ 在全正半轴上指数固定不变，而零点收敛条件 $(-\infty, 1)$ 与无穷远收敛条件 $(1, \infty)$ 交集为空集 $\emptyset$。</p>
      <ol>
        <li><strong>分三种情形穷举证明对一切 $p \in \mathbb{R}$ 发散：</strong> 按拆分定义，原积分收敛当且仅当左段 $I_1 := \int_0^1 x^{-p}\,dx$ 与右段 $I_2 := \int_1^\infty x^{-p}\,dx$ 同时收敛：<ul>
          <li><em>当 $p < 1$ 时：</em> 虽由式 (9.6) 知 $I_1 = \frac{1}{1-p}$ 收敛，但由式 (9.4) 知右段 $I_2 = \lim_{R\to\infty}\frac{R^{1-p}-1}{1-p} = +\infty$ 发散；</li>
          <li><em>当 $p = 1$ 时：</em> 左右两段同时发散（$I_1 = \lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty$，$I_2 = \lim_{R\to\infty}\log R = +\infty$）；</li>
          <li><em>当 $p > 1$ 时：</em> 虽由式 (9.4) 知 $I_2 = \frac{1}{p-1}$ 收敛，但由式 (9.6) 知左段 $I_1 = \lim_{\varepsilon\to 0^+}\frac{\varepsilon^{-(p-1)}-1}{p-1} = +\infty$ 发散。</li>
        </ul>
        三种情形覆盖全体实数 $\mathbb{R}$，总有至少一段发散，故 $\int_0^\infty x^{-p}\,dx$ <strong>恒发散</strong>。 $\square$</li>
        <li><strong>为何 $\int_0^\infty \frac{1}{1+x^2}\,dx$ 收敛：</strong> 分母中的常数项 $+1$ 成功将两端尺度解耦！在 $x = 0$ 附近，$\frac{1}{1+x^2}$ 在 $[0, 1]$ 上连续有界（相当于 $p = 0 < 1$，根本没有零点奇点）；而在 $x \to \infty$ 时按 $x^{-2}$（对应 $p = 2 > 1$）快速衰减。直接按定义 9.10 求极限得
        $$\int_0^\infty \frac{1}{1 + x^2}\,dx := \lim_{R\to\infty}\int_0^R \frac{1}{1 + x^2}\,dx = \lim_{R\to\infty}\bigl[\arctan x\bigr]_0^R = \frac{\pi}{2}.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 全正半轴 $(0, \infty)$ 上的积分若要收敛，必须在 $0^+$ 附近增长够缓（$p < 1$ 或有界）且在 $+\infty$ 处衰减够快（$p > 1$）；单一纯幂函数 $x^{-p}$ 两端同阶，因而对一切实数 $p$ 必然发散。</p>`
    },
    {
      id: "mfc-ch9-q12",
      type: "calc",
      difficulty: "hard",
      sourceTagEn: "Past Exam 2023–24 · Q3(b)(iii) [from Q3(b), 7 marks total] & Second-Order Variable-Limit Extension",
      sourceTagZh: "历年真题 2023–24 · Q3(b)(iii) [选自总分 7 分的 Q3(b)] 与二阶复合变上限极限综合",
      questionEn: String.raw`<p>For all $x \in \mathbb{R}$, define the non-elementary accumulation function $f(x) = \displaystyle\int_1^x e^{s^2}\,ds$.</p>
      <ol>
        <li><em>(2023–24 Q3(b)(iii))</em> Compute $f(1), f'(1), f''(1)$, construct the degree-2 Taylor polynomial $T_2[f; 1](x)$ centered at $x_0 = 1$, and state the Lagrange remainder $R_2[f; 1](x)$ (explaining where the intermediate point lies).</li>
        <li><em>(Adapted extension)</em> Evaluate $\displaystyle\lim_{x\to 1} \frac{\int_1^{x^2} e^{s^2}\,ds - 2e(x - 1)}{(x - 1)^2}$.</li>
      </ol>`,
      questionZh: String.raw`<p>对一切 $x \in \mathbb{R}$，定义无初等原函数的变上限累积函数 $f(x) = \displaystyle\int_1^x e^{s^2}\,ds$。</p>
      <ol>
        <li><em>（2023–24 真题 Q3(b)(iii)）</em> 计算 $f(1), f'(1), f''(1)$，写出 $f$ 在中心 $x_0 = 1$ 处的二阶泰勒多项式 $T_2[f; 1](x)$，并给出拉格朗日余项 $R_2[f; 1](x)$（须指明介点的位置范围）。</li>
        <li><em>（综合拓展）</em> 求极限 $\displaystyle\lim_{x\to 1} \frac{\int_1^{x^2} e^{s^2}\,ds - 2e(x - 1)}{(x - 1)^2}$。</li>
      </ol>`,
      hintEn: String.raw`In (1), use the equal-limits convention Eq. (8.3) at the centre, apply FTC Part I (Theorem 9.1) to find $f'(x)$, and differentiate further for higher derivatives; in (2), check the indeterminate form as $x \to 1$ and combine L'Hôpital's Rule with the variable-bounds Chain Rule (or Taylor substitution from Part 1).`,
      hintZh: String.raw`第 (1) 问由等上下限约定式 (8.3) 求展开中心初值，调用定理 9.1 求出一阶导数后再逐阶求高阶导数；第 (2) 问判别 $x \to 1$ 时的未定式类型，联用洛必达法则与复合变上限求导公式（或利用第 (1) 问的泰勒展开代换）。`,
      answerShortEn: String.raw`(1) $f(1) = 0,\ f'(1) = e,\ f''(1) = 2e$; $T_2[f; 1](x) = e(x - 1) + e(x - 1)^2$, $R_2[f; 1](x) = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}(x - 1)^3$ ($\xi$ strictly between $1$ and $x$); (2) $5e$.`,
      answerShortZh: String.raw`(1) $f(1) = 0,\ f'(1) = e,\ f''(1) = 2e$；$T_2[f; 1](x) = e(x - 1) + e(x - 1)^2$，$R_2[f; 1](x) = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}(x - 1)^3$（$\xi$ 严格介于 $1$ 与 $x$ 之间）；(2) $5e$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> FTC Part I gives every derivative of $f(x) = \int_1^x e^{s^2}\,ds$ in closed form even though $f$ itself has no elementary formula, unlocking both Taylor's Theorem (Ch 7) and higher-order L'Hôpital limits (Ch 5).</p>
      <ol>
        <li><strong>Part (1) — Taylor polynomial &amp; Lagrange remainder about $x_0 = 1$ (2023–24 Q3(b)(iii)):</strong> Since $s \mapsto e^{s^2}$ is continuous on $\mathbb{R}$, Theorem 9.1 gives $f'(x) = e^{x^2}$ for all $x \in \mathbb{R}$, while Eq. (8.3) gives $f(1) = \int_1^1 e^{s^2}\,ds = 0$. Differentiating via the Chain and Product Rules yields $f''(x) = 2xe^{x^2}$ and $f^{(3)}(x) = 2e^{x^2} + 4x^2 e^{x^2} = (2 + 4x^2)e^{x^2}$. Evaluating at $x_0 = 1$:
        $$f(1) = 0, \qquad f'(1) = e, \qquad f''(1) = 2e.$$
        By Definition 7.1 and Theorem 7.9, the degree-2 Taylor polynomial about $1$ is
        $$T_2[f; 1](x) = 0 + e(x - 1) + \frac{2e}{2!}(x - 1)^2 = e(x - 1) + e(x - 1)^2,$$
        and for $x \neq 1$ there exists an intermediate point $\xi$ <strong>strictly between $1$ and $x$</strong> (per 2023–24 Examiner Feedback, stating where $\xi$ lies is essential!) such that
        $$R_2[f; 1](x) = \frac{f^{(3)}(\xi)}{3!}(x - 1)^3 = \frac{(2 + 4\xi^2)e^{\xi^2}}{6}(x - 1)^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}(x - 1)^3$$
        (and $R_2[f; 1](1) = 0$ at $x = 1$).</li>
        <li><strong>Part (2) — Second-order composite variable-bound limit:</strong> Let $N(x) := \int_1^{x^2} e^{s^2}\,ds - 2e(x - 1)$ and $D(x) := (x - 1)^2$. At $x = 1$, $N(1) = 0 - 0 = 0$ and $D(1) = 0$ ($0/0$ form). By the variable-bounds Chain Rule, $N'(x) = e^{(x^2)^2}\cdot 2x - 2e = 2xe^{x^4} - 2e$, and $D'(x) = 2(x - 1) \neq 0$ for $x \neq 1$. Notice $N'(1) = 2e - 2e = 0$ and $D'(1) = 0$, so $\frac{N'(x)}{D'(x)}$ is <em>still</em> $0/0$ as $x \to 1$! Differentiating a second time gives $N''(x) = 2e^{x^4} + 2x\cdot 4x^3 e^{x^4} = (2 + 8x^4)e^{x^4}$ and $D''(x) = 2 \neq 0$. Since $\lim_{x\to 1}\frac{N''(x)}{D''(x)} = \frac{(2 + 8)e}{2} = 5e$, two applications of L'Hôpital's Rule (Theorem 5.6) yield
        $$\lim_{x\to 1}\frac{\int_1^{x^2} e^{s^2}\,ds - 2e(x - 1)}{(x - 1)^2} = \lim_{x\to 1}\frac{2xe^{x^4} - 2e}{2(x - 1)} = \lim_{x\to 1}\frac{(2 + 8x^4)e^{x^4}}{2} = 5e.$$
        <em>(Cross-check via Part 1: writing $x^2 - 1 = 2(x - 1) + (x - 1)^2$ in $f(x^2) = e(x^2 - 1) + e(x^2 - 1)^2 + O((x^2 - 1)^3)$ gives $f(x^2) = 2e(x - 1) + 5e(x - 1)^2 + O((x - 1)^3)$, confirming $5e$ instantly!)</em></li>
      </ol>
      <p><strong>Method Summary:</strong> When Taylor polynomials or higher-order limits involve $f(x) = \int_{x_0}^x g(s)\,ds$, FTC Part I turns differentiation into algebraic evaluation $f'(x) = g(x)$—remembering to state explicitly that the Lagrange intermediate point $\xi$ lies strictly between $x_0$ and $x$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 尽管 $e^{s^2}$ 没有初等原函数，但 FTC 第一部分可直接给出 $f$ 的一阶及任意高阶初等导数，从而打通第 7 章泰勒展开与第 5 章高阶洛必达极限。</p>
      <ol>
        <li><strong>(1) 在 $x_0 = 1$ 处的二阶泰勒多项式与拉格朗日余项（2023–24 真题 Q3(b)(iii)）：</strong> 由式 (8.3) 得 $f(1) = \int_1^1 e^{s^2}\,ds = 0$；因 $e^{s^2}$ 在 $\mathbb{R}$ 上连续，由定理 9.1 知 $f'(x) = e^{x^2}$，继续求导得 $f''(x) = 2xe^{x^2}$ 与 $f^{(3)}(x) = (2 + 4x^2)e^{x^2}$。在展开中心 $x_0 = 1$ 处取值：
        $$f(1) = 0, \qquad f'(1) = e, \qquad f''(1) = 2e.$$
        由定义 7.1 与定理 7.9 得二阶泰勒多项式为
        $$T_2[f; 1](x) = e(x - 1) + \frac{2e}{2!}(x - 1)^2 = e(x - 1) + e(x - 1)^2;$$
        对 $x \neq 1$，存在<strong>严格介于 $1$ 与 $x$ 之间</strong>的介点 $\xi$（2023–24 考官评语专门强调漏写 $\xi$ 取值范围会扣分！），使得拉格朗日余项为
        $$R_2[f; 1](x) = \frac{f^{(3)}(\xi)}{3!}(x - 1)^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}(x - 1)^3$$
        （当 $x = 1$ 时 $R_2[f; 1](1) = 0$）。</li>
        <li><strong>(2) 二阶复合变上限极限计算：</strong> 记分子 $N(x) := \int_1^{x^2} e^{s^2}\,ds - 2e(x - 1)$，分母 $D(x) := (x - 1)^2$。在 $x = 1$ 处 $N(1) = D(1) = 0$（$0/0$ 型）。由复合变上限求导公式得 $N'(x) = 2xe^{x^4} - 2e$，$D'(x) = 2(x - 1)$（$x \neq 1$ 时非零）。核验发现 $N'(1) = 2e - 2e = 0,\ D'(1) = 0$，仍属 $0/0$ 型！第二次求导得 $N''(x) = (2 + 8x^4)e^{x^4},\ D''(x) = 2 \neq 0$。因 $\lim_{x\to 1}\frac{N''(x)}{D''(x)} = \frac{10e}{2} = 5e$，连续两次应用洛必达法则（定理 5.6）得
        $$\lim_{x\to 1}\frac{\int_1^{x^2} e^{s^2}\,ds - 2e(x - 1)}{(x - 1)^2} = \lim_{x\to 1}\frac{2xe^{x^4} - 2e}{2(x - 1)} = \lim_{x\to 1}\frac{(2 + 8x^4)e^{x^4}}{2} = 5e.$$
        <em>（泰勒验算：将 $x^2 - 1 = 2(x - 1) + (x - 1)^2$ 代入第 1 问展开式 $f(x^2) = e(x^2 - 1) + e(x^2 - 1)^2 + O((x^2 - 1)^3)$，整理得 $2e(x - 1) + 5e(x - 1)^2 + O((x - 1)^3)$，与洛必达结果完全吻合！）</em></li>
      </ol>
      <p><strong>方法总结：</strong> 对无初等原函数的累积函数 $f(x) = \int_{x_0}^x g(s)\,ds$ 作泰勒展开或求高阶极限时，FTC 第一部分将求导直接转化为初等函数 $f'(x) = g(x)$ 的微分运算；写拉格朗日余项时切记指明介点 $\xi$ 严格介于 $x_0$ 与 $x$ 之间。</p>`
    }
  ]
};

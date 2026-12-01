/* Course: mfc | ch11_trig_hyperbolic.js — Week 4 (Sections 11.1–11.4, Lecture Notes pp. 120–128 / PDF pp. 126–134 & Week 4 Seminar 2 Slides 2–3) */
CourseHub.data("mfc").ch11 = {
  id: "ch11",
  number: "Chapter 11 · Week 4",
  titleEn: "Trigonometric and Hyperbolic Integrals",
  titleZh: "第 11 章：三角积分、三角换元分支、双曲函数与奇偶对称性",
  subtitleEn: "Power-reduction & odd-power derivative factors (Eq. 11.1), secant & tangent primitives, trigonometric substitution x = sin t on the principal open branch (-π/2, π/2), hyperbolic functions & the global logarithmic primitive log(x + √(1+x²)) (Def. 11.9 & Eq. 11.3), and definite integral symmetry for Riemann-integrable even/odd functions via Darboux reflection (Prop. 11.13).",
  subtitleZh: "三角恒等式降幂公式 (11.1) 与奇偶次幂拆分策略、正割与正切积分、三角换元 x = sin t 的开分支 (-π/2, π/2) 符号机制与端点瑕积分、双曲函数定义性质与全实轴对数原函数 log(x + √(1+x²))（定义 11.9 与式 11.3）、以及仅假设黎曼可积的达布反射积分对称性定理（命题 11.13）与误用警示。",
  examWeight: "高频计算与证明核心 · Official Week 4 Seminar 2 (Slides 2–3) 研讨重点 · 覆盖三角幂次、换元分支、双曲对数原函数与 Wallis 递推公式",
  keyTakeaways: [
    {
      en: String.raw`For $\int \sin^m x \cos^n x\,dx$ ($m, n \in \mathbb{N}$): if at least one exponent is odd, peel off one factor for $du$ and convert the remaining even power via $\sin^2 x + \cos^2 x = 1$; if both $m, n$ are even, linearise squares repeatedly via Equation (11.1): $\sin^2 x = \frac{1 - \cos(2x)}{2}$ and $\cos^2 x = \frac{1 + \cos(2x)}{2}$.`,
      zh: String.raw`面对正余弦乘幂积分 $\int \sin^m x \cos^n x\,dx$（$m, n \in \mathbb{N}$）：只要有一方为奇次幂，就拆出一个一次因子凑成 $du$，其余偶次幂用 $\sin^2 x + \cos^2 x = 1$ 转化；若 $m, n$ 同为偶次幂，则反复套用二倍角降幂公式 (11.1)：$\sin^2 x = \frac{1 - \cos(2x)}{2}$，$\cos^2 x = \frac{1 + \cos(2x)}{2}$。`
    },
    {
      en: String.raw`Where $\cos x \neq 0$, $\sec x := \frac{1}{\cos x}$ is the algebraic reciprocal of $\cos x$ (never confuse it with the inverse function $\arccos x$!), satisfying $1 + \tan^2 x = \sec^2 x$, $\int \tan x\,dx = -\log|\cos x| + C$, $\int \tan^2 x\,dx = \tan x - x + C$, and $\int \sec x\,dx = \log|\sec x + \tan x| + C$ on each zero-free open interval.`,
      zh: String.raw`在 $\cos x \neq 0$ 处，$\sec x := \frac{1}{\cos x}$ 是余弦的代数倒数（切勿与反余弦函数 $\arccos x$ 混淆！），满足 $1 + \tan^2 x = \sec^2 x$；在避开 $\cos x = 0$ 的任一连通开区间上，有 $\int \tan x\,dx = -\log|\cos x| + C$、$\int \tan^2 x\,dx = \tan x - x + C$ 以及 $\int \sec x\,dx = \log|\sec x + \tan x| + C$。`
    },
    {
      en: String.raw`Because $\sqrt{1 - \sin^2 t} = \sqrt{\cos^2 t} = |\cos t| \ge 0$, substituting $x = \sin t$ for $-1 < x < 1$ requires restricting $t$ to the open branch $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, where $\cos t > 0$, $\sin t$ is strictly increasing, and $t = \arcsin x$; extending $\int_0^b \frac{1}{\sqrt{1 - x^2}}\,dx$ to $x = 1$ requires the left-hand improper limit $b \to 1^-$.`,
      zh: String.raw`由于算术平方根满足 $\sqrt{1 - \sin^2 t} = \sqrt{\cos^2 t} = |\cos t| \ge 0$，对 $-1 < x < 1$ 作三角换元 $x = \sin t$ 时必须将 $t$ 限定在主值开分支 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上——此处 $\cos t > 0$、$\sin t$ 严格递增且反函数恰为 $t = \arcsin x$；而 $\int_0^1 \frac{1}{\sqrt{1 - x^2}}\,dx$ 在 $x = 1$ 无界，必须取左极限 $b \to 1^-$ 处理。`
    },
    {
      en: String.raw`Hyperbolic functions $\sinh x = \frac{e^x - e^{-x}}{2}$, $\cosh x = \frac{e^x + e^{-x}}{2} \ge 1$, and $\tanh x = \frac{\sinh x}{\cosh x} \in (-1, 1)$ are non-periodic and satisfy $\cosh^2 x - \sinh^2 x = 1$ (Eq. 11.2). Setting $x = \sinh t$ and using $e^t = \sinh t + \cosh t$ yields $\int \frac{1}{\sqrt{1 + x^2}}\,dx = \log\bigl(x + \sqrt{1 + x^2}\bigr) + C$ on all of $\mathbb{R}$ (Eq. 11.3, written directly as a logarithm without inverse-hyperbolic symbols).`,
      zh: String.raw`双曲函数 $\sinh x = \frac{e^x - e^{-x}}{2}$、$\cosh x = \frac{e^x + e^{-x}}{2} \ge 1$ 与 $\tanh x = \frac{\sinh x}{\cosh x} \in (-1, 1)$ 均非周期，且满足基本恒等式 $\cosh^2 x - \sinh^2 x = 1$（式 11.2）。利用 $x = \sinh t$ 与 $e^t = \sinh t + \cosh t$ 可在全实轴 $\mathbb{R}$ 上直接导出 $\int \frac{1}{\sqrt{1 + x^2}}\,dx = \log\bigl(x + \sqrt{1 + x^2}\bigr) + C$（式 11.3，按讲义约定直接写对数式，不引入反双曲函数记号）。`
    },
    {
      en: String.raw`Integral Symmetry (Prop. 11.13): If $f \in \mathcal{R}([-a, a])$ ($a > 0$, assuming only Riemann integrability via Darboux reflection), then $\int_{-a}^a f = 2\int_0^a f$ when $f$ is even and $\int_{-a}^a f = 0$ when $f$ is odd. Parity NEVER rescues divergent improper integrals such as $\int_{-1}^1 \frac{1}{x}\,dx$ or $\int_{-\infty}^\infty x\,dx$, and never doubles an integral on an asymmetric interval like $[-1, 2]$.`,
      zh: String.raw`定积分对称性（命题 11.13）：只需假设黎曼可积 $f \in \mathcal{R}([-a, a])$（$a > 0$，无需连续，直接由反射分割达布上下和相等证明），偶函数即有 $\int_{-a}^a f = 2\int_0^a f$，奇函数即有 $\int_{-a}^a f = 0$。切记：奇偶性绝不能让发散反常积分（如 $\int_{-1}^1 \frac{1}{x}\,dx$ 或 $\int_{-\infty}^\infty x\,dx$）变成 $0$，也绝不能在非对称区间（如 $[-1, 2]$）上套用两倍公式。`
    }
  ],
  sections: [
    {
      id: "11.1",
      titleEn: "11.1 Trigonometric Identities, Power Reduction & Secant/Tangent Integrals",
      titleZh: "11.1 三角恒等式、奇偶次幂拆分与正割/正切积分",
      intuition: {
        en: String.raw`<p>Compare two trigonometric integrals side by side: $\int \sin^3 x \cos^2 x\,dx$ and $\int \sin^2 x\,dx$. At first glance the quadratic integral looks simpler, yet trying $u = \sin x$ stalls immediately because there is no $\cos x$ factor to supply $du = \cos x\,dx$. In the cubic integral, by contrast, the odd exponent $3 = 2 + 1$ lets us peel off one spare $\sin x\,dx = -d(\cos x)$ as a derivative factor while converting the remaining even power $\sin^2 x = 1 - \cos^2 x$ cleanly into a polynomial in $u = \cos x$.</p>
        <p>When only even powers remain—as in $\int \sin^2 x\,dx$ or $\int \cos^4 x\,dx$—no spare derivative factor exists, so we trade degree for frequency using double-angle <strong>power-reduction formulae</strong> to turn squares into first-power cosines $\cos(2x)$. Before reading on, test your instinct on $\int \tan x\,dx$: why would writing $-\log(\cos x) + C$ without absolute value bars fail on the interval $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$?</p>`,
        zh: String.raw`<p>不妨并排对比两个三角积分：$\int \sin^3 x \cos^2 x\,dx$ 与 $\int \sin^2 x\,dx$。表面上看二次方更简单，但若直接令 $u = \sin x$ 就会立刻卡壳——被积式里缺少配凑 $du = \cos x\,dx$ 所需的余弦因子。反观三次方的例子，奇数指数 $3 = 2 + 1$ 恰好允许我们拆出一个落单的 $\sin x\,dx = -d(\cos x)$ 充当导数因子，再把剩下的偶次幂 $\sin^2 x = 1 - \cos^2 x$ 全部改写成关于 $u = \cos x$ 的多项式。</p>
        <p>而当正余弦的幂次全为偶数时（如 $\int \sin^2 x\,dx$ 或 $\int \cos^4 x\,dx$），既然拆不出导数因子，我们就改用二倍角<strong>降幂公式（power-reduction formulae）</strong>，以“角频率翻倍”换取“幂次减半”，把平方项化为一次余弦 $\cos(2x)$。往下读之前先想一想：求 $\int \tan x\,dx$ 时，如果漏掉绝对值只写 $-\log(\cos x) + C$，在区间 $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 上会发生什么问题？</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Equation (11.1), Parity Strategy for sin^m x cos^n x, Examples 11.1–11.2 & Wallis Reduction (pp. 120–121)",
          labelZh: "降幂公式 (11.1)、正余弦乘幂奇偶拆分策略、例 11.1–11.2 与 Wallis 递推公式（讲义 pp. 120–121）",
          contentEn: String.raw`<p>Combining the <em>Pythagorean identity</em> (勾股恒等式) $\sin^2 x + \cos^2 x = 1$ with the <em>double-angle identity</em> (二倍角公式) $\cos(2x) = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1$ yields the two <strong>power-reduction formulae</strong> (降幂公式, Lecture Notes p. 120, Equation 11.1):</p>
          $$\sin^2 x = \frac{1 - \cos(2x)}{2}, \qquad \cos^2 x = \frac{1 + \cos(2x)}{2}. \tag{11.1}$$
          <p>For any product of nonnegative integer powers $\int \sin^m x \cos^n x\,dx$ ($m, n \in \mathbb{N}$, recalling $0 \in \mathbb{N}$), choose the method according to the parity of $m$ and $n$:</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>Exponent Case ($m, n \in \mathbb{N}$)</th>
                <th>Algebraic Rewrite</th>
                <th>Substitution / Method</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$m = 2k + 1$ is <strong>odd</strong></td>
                <td>$(1 - \cos^2 x)^k \cos^n x \cdot \sin x$</td>
                <td>Set $u = \cos x$, $du = -\sin x\,dx$ (watch the minus sign!)</td>
              </tr>
              <tr>
                <td>$n = 2k + 1$ is <strong>odd</strong></td>
                <td>$\sin^m x (1 - \sin^2 x)^k \cdot \cos x$</td>
                <td>Set $u = \sin x$, $du = \cos x\,dx$ (if both $m, n$ are odd, peel from the smaller odd power)</td>
              </tr>
              <tr>
                <td>Both $m, n$ are <strong>even</strong></td>
                <td>Replace $\sin^2 x, \cos^2 x$ via (11.1)</td>
                <td>Expand and apply (11.1) again to any remaining $\cos^2(2x)$, etc.</td>
              </tr>
            </tbody>
          </table>
          <ul>
            <li><strong>Example 11.1 — Separating an Odd Power (Notes pp. 120–121):</strong> In $\int \sin^3 x \cos^2 x\,dx$, write $\sin^3 x \cos^2 x = (1 - \cos^2 x)\cos^2 x \sin x$ and set $u = \cos x$ with $du = -\sin x\,dx$:
            $$\int \sin^3 x \cos^2 x\,dx = -\int (1 - u^2)u^2\,du = \int (u^4 - u^2)\,du = \frac{u^5}{5} - \frac{u^3}{3} + C = \frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C.$$</li>
            <li><strong>Example 11.2 — Reducing an Even Power (Notes p. 121):</strong> Applying (11.1) on $[0, \pi/2]$ gives
            $$\int_0^{\pi/2} \sin^2 x\,dx = \frac{1}{2}\int_0^{\pi/2} \bigl(1 - \cos(2x)\bigr)\,dx = \left[\frac{x}{2} - \frac{\sin(2x)}{4}\right]_0^{\pi/2} = \left(\frac{\pi}{4} - 0\right) - 0 = \frac{\pi}{4}.$$</li>
            <li><strong>High-Degree Alternative — Wallis Reduction Formula (2021–22 Exam Q6b):</strong> When $n \ge 2$ is large (or symbolic), integration by parts on $I_n = \int_0^\pi \sin^n x\,dx$ produces the recurrence $I_n = \frac{n - 1}{n}I_{n-2}$ without expanding high-degree polynomials (derived step-by-step in the collapsible proof below).</li>
          </ul>`,
          contentZh: String.raw`<p>联立<em>勾股恒等式（Pythagorean identity）</em> $\sin^2 x + \cos^2 x = 1$ 与<em>二倍角公式（double-angle identity）</em> $\cos(2x) = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1$，消去平方项即得讲义 p. 120 的核心<strong>降幂公式（power-reduction formulae，式 11.1）</strong>：</p>
          $$\sin^2 x = \frac{1 - \cos(2x)}{2}, \qquad \cos^2 x = \frac{1 + \cos(2x)}{2}. \tag{11.1}$$
          <p>求解非负整数次幂乘积积分 $\int \sin^m x \cos^n x\,dx$（$m, n \in \mathbb{N}$，注意 $0 \in \mathbb{N}$）时，按指数奇偶性遵循以下三类标准策略：</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>指数奇偶情形（$m, n \in \mathbb{N}$）</th>
                <th>代数变形方式</th>
                <th>换元或化归策略</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$\sin x$ 为<strong>奇次幂</strong>（$m = 2k + 1$）</td>
                <td>$(1 - \cos^2 x)^k \cos^n x \cdot \sin x$</td>
                <td>令 $u = \cos x$，$du = -\sin x\,dx$（切勿漏掉微分负号！）</td>
              </tr>
              <tr>
                <td>$\cos x$ 为<strong>奇次幂</strong>（$n = 2k + 1$）</td>
                <td>$\sin^m x (1 - \sin^2 x)^k \cdot \cos x$</td>
                <td>令 $u = \sin x$，$du = \cos x\,dx$（若 $m, n$ 同为奇数，优先拆指数较小者以减少展开项）</td>
              </tr>
              <tr>
                <td>$m, n$ <strong>全为偶次幂</strong></td>
                <td>用式 (11.1) 替换 $\sin^2 x, \cos^2 x$</td>
                <td>展开后若仍含 $\cos^2(2x)$ 等偶次项，将 $x$ 换为 $2x$ 再次套用式 (11.1)</td>
              </tr>
            </tbody>
          </table>
          <ul>
            <li><strong>例 11.1 —— 分离奇次幂凑微分（讲义 pp. 120–121）：</strong> 求 $\int \sin^3 x \cos^2 x\,dx$ 时，拆为 $(1 - \cos^2 x)\cos^2 x \sin x$，令 $u = \cos x,\ du = -\sin x\,dx$：
            $$\int \sin^3 x \cos^2 x\,dx = -\int (1 - u^2)u^2\,du = \int (u^4 - u^2)\,du = \frac{u^5}{5} - \frac{u^3}{3} + C = \frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C.$$</li>
            <li><strong>例 11.2 —— 偶次幂降幂积分（讲义 p. 121）：</strong> 在 $[0, \pi/2]$ 上直接应用式 (11.1)：
            $$\int_0^{\pi/2} \sin^2 x\,dx = \frac{1}{2}\int_0^{\pi/2} \bigl(1 - \cos(2x)\bigr)\,dx = \left[\frac{x}{2} - \frac{\sin(2x)}{4}\right]_0^{\pi/2} = \left(\frac{\pi}{4} - 0\right) - 0 = \frac{\pi}{4}.$$</li>
            <li><strong>一般高次幂工具 —— Wallis 积分分部递推公式（2021–22 真题 Q6b 母题）：</strong> 当幂次 $n \ge 2$ 较大或为一般正整数参数时，对 $I_n = \int_0^\pi \sin^n x\,dx$ 用分部积分可导出递推式 $I_n = \frac{n - 1}{n}I_{n-2}$，每次精准降两阶（完整推导见下方折叠证明）。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Two Frequent Slip-Ups:</strong> First, in $u = \cos x$, absorb the minus sign from $du = -\sin x\,dx$ into $-(1 - u^2) = u^2 - 1$ immediately so you do not drop it halfway through. Second, when integrating $\frac{1}{2}\cos(2x)$, dividing by the inner frequency $2$ produces $\frac{1}{4}\sin(2x)$ (and for $\frac{1}{2}\cos(4x)$, $\frac{1}{8}\sin(4x)$)—always differentiate back to check the denominator!</p>
          <p><strong>Official Week 4 Seminar 2 (Slide 2/4 — "Choose an identity or branch"):</strong> Explain the first move (odd-power derivative factor vs. power reduction Eq. 11.1 vs. tangent–secant identity) <em>before</em> calculating on Exercise 11.5 (Parts 1–3 core), and consolidate with <em>Further trigonometric practice</em> Parts 6–7 (double power reduction for $\int \cos^4 x\,dx$ and the derivative-factor derivation of $\int \sec x\,dx$).</p>`,
          noteZh: String.raw`<p><strong>两大高频算术易错点：</strong> 第一，令 $u = \cos x$ 时务必第一时间把 $du = -\sin x\,dx$ 的负号乘进括号化为 $u^2 - 1$，防止中途抄丢负号；第二，对降幂后的 $\frac{1}{2}\cos(2x)$ 积分时，内层系数 $2$ 会再除一次，结果是 $\frac{1}{4}\sin(2x)$（而 $\frac{1}{2}\cos(4x)$ 积出 $\frac{1}{8}\sin(4x)$），收笔前求导核对分母最稳妥！</p>
          <p><strong>官方 Week 4 Seminar 2（第 2/4 页 —— “Choose an identity or branch”）：</strong> 在演练习题 11.5（第 1–3 问核心题）时，务必在动笔计算<em>之前</em>先讲清第一步思路（拆奇次凑微分、套降幂公式 (11.1) 或识别正切–正割导数因子）；随后可用“进阶三角练习（Further trigonometric practice）”第 6–7 问（两次降幂算 $\int \cos^4 x\,dx$ 与乘辅助因子推 $\int \sec x\,dx$）加以巩固。</p>`,
          proofEn: String.raw`<p><strong>Derivation of Equation (11.1) &amp; Proof of the Wallis Reduction Formula $I_n = \frac{n-1}{n}I_{n-2}$ ($n \ge 2$):</strong></p>
          <ol>
            <li><strong>Proving Equation (11.1):</strong> From $\cos(2x) = \cos^2 x - \sin^2 x$ and $\cos^2 x + \sin^2 x = 1$, substituting $\cos^2 x = 1 - \sin^2 x$ gives $\cos(2x) = 1 - 2\sin^2 x \implies \sin^2 x = \frac{1 - \cos(2x)}{2}$. Substituting $\sin^2 x = 1 - \cos^2 x$ instead gives $\cos(2x) = 2\cos^2 x - 1 \implies \cos^2 x = \frac{1 + \cos(2x)}{2}$.</li>
            <li><strong>Setting up Integration by Parts for $I_n = \int_0^\pi \sin^n x\,dx$ ($n \ge 2$):</strong> Fix an integer $n \ge 2$. Split $\sin^n x = \sin^{n-1} x \cdot \sin x$ on $[0, \pi]$, and choose $u(x) = \sin^{n-1} x$ and $v'(x) = \sin x$. Because $n \ge 2 \implies n - 1 \ge 1$, $u$ is continuously differentiable on $\mathbb{R}$ with $u'(x) = (n - 1)\sin^{n-2} x \cos x$ (where $\sin^0 x := 1$ when $n = 2$), and $v(x) = -\cos x$.</li>
            <li><strong>Vanishing of the boundary term (checking the $n = 2$ boundary case!):</strong> By Theorem 10.8 (Integration by Parts),
            $$I_n = \bigl[-\sin^{n-1} x \cos x\bigr]_0^\pi - \int_0^\pi (n - 1)\sin^{n-2} x \cos x \cdot (-\cos x)\,dx.$$
            Since $n - 1 \ge 1$, both $\sin^{n-1} \pi = 0^{n-1} = 0$ and $\sin^{n-1} 0 = 0^{n-1} = 0$ vanish! <em>(Notice why $n \ge 2$ is essential: at $n = 1$, $n - 1 = 0$ gives $[-\cos x]_0^\pi = 2 \neq 0$ and $I_{-1}$ diverges!)</em></li>
            <li><strong>Pythagorean rewrite &amp; solving for $I_n$:</strong> Replace $\cos^2 x = 1 - \sin^2 x$ in the remaining integral and apply linearity:
            $$I_n = (n - 1)\int_0^\pi \sin^{n-2} x (1 - \sin^2 x)\,dx = (n - 1)\int_0^\pi \sin^{n-2} x\,dx - (n - 1)\int_0^\pi \sin^n x\,dx = (n - 1)I_{n-2} - (n - 1)I_n.$$
            Adding $(n - 1)I_n$ to both sides yields $\bigl(1 + (n - 1)\bigr)I_n = n I_n = (n - 1)I_{n-2}$. Since $n \ge 2 > 0$, dividing by $n$ gives $I_n = \frac{n - 1}{n}I_{n-2}$ (and the exact same argument holds on $[0, \pi/2]$ because $\cos(\pi/2) = 0$ and $\sin^{n-1} 0 = 0$). $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>降幂公式 (11.1) 与 Wallis 积分分部递推公式 $I_n = \frac{n-1}{n}I_{n-2}$（$n \ge 2$）四步严格证明：</strong></p>
          <ol>
            <li><strong>推导降幂公式 (11.1)：</strong> 由 $\cos(2x) = \cos^2 x - \sin^2 x$ 与 $\sin^2 x + \cos^2 x = 1$，代入 $\cos^2 x = 1 - \sin^2 x$ 得 $\cos(2x) = 1 - 2\sin^2 x \implies \sin^2 x = \frac{1 - \cos(2x)}{2}$；改代 $\sin^2 x = 1 - \cos^2 x$ 得 $\cos(2x) = 2\cos^2 x - 1 \implies \cos^2 x = \frac{1 + \cos(2x)}{2}$。</li>
            <li><strong>构造分部积分因子（固定整数 $n \ge 2$）：</strong> 对 $I_n = \int_0^\pi \sin^n x\,dx$，在 $[0, \pi]$ 上将被积函数拆为 $\sin^{n-1} x \cdot \sin x$，令 $u(x) = \sin^{n-1} x$，$v'(x) = \sin x$。因 $n \ge 2 \implies n - 1 \ge 1$，$u$ 在 $\mathbb{R}$ 上连续可导且 $u'(x) = (n - 1)\sin^{n-2} x \cos x$（当 $n = 2$ 时 $\sin^0 x := 1$），同时取原函数 $v(x) = -\cos x$。</li>
            <li><strong>核验边界项为零（含临界情形 $n = 2$ 检验）：</strong> 由定理 10.8（分部积分定理）得：
            $$I_n = \bigl[-\sin^{n-1} x \cos x\bigr]_0^\pi - \int_0^\pi (n - 1)\sin^{n-2} x \cos x \cdot (-\cos x)\,dx.$$
            因为指数 $n - 1 \ge 1$，故上下限处均有 $\sin^{n-1}\pi = 0$ 与 $\sin^{n-1} 0 = 0$，边界项精确为零！<em>（这也揭示了为何前提必须是 $n \ge 2$：若 $n = 1$，则 $n - 1 = 0$ 使边界项变为 $[-\cos x]_0^\pi = 2 \neq 0$，且 $I_{-1}$ 发散！）</em></li>
            <li><strong>勾股回代并移项解出 $I_n$：</strong> 将剩余积分中的 $\cos^2 x$ 改写为 $1 - \sin^2 x$，利用积分线性性质拆项：
            $$I_n = (n - 1)\int_0^\pi \sin^{n-2} x (1 - \sin^2 x)\,dx = (n - 1)I_{n-2} - (n - 1)I_n.$$
            将 $-(n - 1)I_n$ 移至左端合并同类项得 $n I_n = (n - 1)I_{n-2}$；因 $n \ge 2 > 0$，两边除以 $n$ 即证得 $I_n = \frac{n - 1}{n}I_{n-2}$（注：由于 $\cos(\pi/2) = 0$，同一递推式对半区间 $\int_0^{\pi/2}\sin^n x\,dx$ 同样成立）。 $\square$</li>
          </ol>`
        },
        {
          type: "example",
          labelEn: "Secant vs. Arccosine, Examples 11.3–11.4 (∫ tan x dx = -log|cos x| + C) & ∫ sec x dx (pp. 121–122)",
          labelZh: "正割与反余弦辨析、例 11.3–11.4（∫ tan x dx 为何必加绝对值）与 ∫ sec x dx（讲义 pp. 121–122）",
          contentEn: String.raw`<p>On the open set $\{x \in \mathbb{R} : \cos x \neq 0\} = \bigcup_{k\in\mathbb{Z}}\bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$, define the <strong>secant function</strong> (正割函数) as the algebraic reciprocal $\sec x := \frac{1}{\cos x}$. Lecture Notes p. 121 explicitly warns: <strong>never confuse the reciprocal $\sec x = (\cos x)^{-1}$ with the inverse function $\arccos x$</strong> (whose domain is $[-1, 1]$ and range is $[0, \pi]$)! Dividing $\cos^2 x + \sin^2 x = 1$ by $\cos^2 x \neq 0$ gives the tangent–secant identity and derivative pair:</p>
          $$1 + \tan^2 x = \frac{1}{\cos^2 x} = \sec^2 x, \qquad (\tan x)' = \sec^2 x, \qquad (\sec x)' = \sec x \tan x.$$
          <ul>
            <li><strong>Example 11.3 — Tangent Derivative Factor (Notes p. 121):</strong> On any single open interval avoiding zeros of $\cos x$, set $u = \tan x$ so $du = \sec^2 x\,dx$:
            $$\int \tan x \sec^2 x\,dx = \int u\,du = \frac{\tan^2 x}{2} + C \qquad \left(\text{equivalently } \frac{\sec^2 x}{2} + \widetilde{C}\text{ since }\sec^2 x - \tan^2 x = 1\right).$$
            Likewise, rewriting $\tan^2 x = \sec^2 x - 1$ immediately yields $\int \tan^2 x\,dx = \tan x - x + C$ (<strong>2025–26 Exam Q3(c)</strong>).</li>
            <li><strong>Example 11.4 — Primitive of $\tan x$ &amp; Why $|\cos x|$ Needs Modulus Bars (Notes pp. 121–122):</strong> On any single open interval where $\cos x \neq 0$, write $\tan x = \frac{\sin x}{\cos x}$ and set $u = \cos x$, $du = -\sin x\,dx$:
            $$\int \tan x\,dx = -\int \frac{1}{u}\,du = -\log|\cos x| + C = \log|\sec x| + C.$$
            <em>Why is the absolute value indispensable?</em> On $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ we have $\cos x > 0$, so $|\cos x| = \cos x$; <strong>however</strong>, $\tan x$ is equally smooth on $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$, where $\cos x < 0$! Without modulus bars, $\log(\cos x)$ is undefined on $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$, whereas $|\cos x| = -\cos x > 0$ keeps $-\log|\cos x| = -\log(-\cos x)$ well-defined with derivative $-\frac{\sin x}{-\cos x}\cdot(-1) = \tan x$.</li>
            <li><strong>Primitive of $\sec x$ &amp; Singularity Warning (Exercise 11.5(7), p. 122):</strong> Multiplying $\sec x$ by $\frac{\sec x + \tan x}{\sec x + \tan x}$ produces $\int \sec x\,dx = \log|\sec x + \tan x| + C$ on each interval $\bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$. Never evaluate $[-\log|\cos x|]_0^\pi = 0 - 0 = 0$ across the vertical asymptote $x = \frac{\pi}{2}$: $\lim_{b\to (\pi/2)^-}\int_0^b \tan x\,dx = +\infty$, so $\int_0^{\pi/2}\tan x\,dx$ diverges!</li>
          </ul>`,
          contentZh: String.raw`<p>在余弦非零的开集 $\{x \in \mathbb{R} : \cos x \neq 0\} = \bigcup_{k\in\mathbb{Z}}\bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$ 上，定义<strong>正割函数（secant function）</strong>为余弦的代数倒数 $\sec x := \frac{1}{\cos x}$。讲义 p. 121 特别提醒：<strong>切勿将代数倒数 $\sec x = (\cos x)^{-1}$ 与反余弦函数 $\arccos x$（定义域 $[-1, 1]$、值域 $[0, \pi]$）混为一谈</strong>！将 $\cos^2 x + \sin^2 x = 1$ 两边同除以 $\cos^2 x \neq 0$，即得正切–正割恒等式与导数配对：</p>
          $$1 + \tan^2 x = \frac{1}{\cos^2 x} = \sec^2 x, \qquad (\tan x)' = \sec^2 x, \qquad (\sec x)' = \sec x \tan x.$$
          <ul>
            <li><strong>例 11.3 —— 识别正切导数因子（讲义 p. 121）：</strong> 在避开 $\cos x = 0$ 的任一单个开区间上，令 $u = \tan x$，则 $du = \sec^2 x\,dx$：
            $$\int \tan x \sec^2 x\,dx = \int u\,du = \frac{\tan^2 x}{2} + C \qquad \left(\text{由 }\sec^2 x - \tan^2 x = 1\text{ 知亦等价于 }\frac{\sec^2 x}{2} + \widetilde{C}\right).$$
            同理，遇到<strong>2025–26 真题 Q3(c)</strong> 的 $\int \tan^2 x\,dx$，只需改写为 $\int (\sec^2 x - 1)\,dx = \tan x - x + C$ 即可一步积出。</li>
            <li><strong>例 11.4 —— 正切积分与绝对值的必要性（讲义 pp. 121–122）：</strong> 在满足 $\cos x \neq 0$ 的单个开区间上，写 $\tan x = \frac{\sin x}{\cos x}$ 并令 $u = \cos x,\ du = -\sin x\,dx$：
            $$\int \tan x\,dx = -\int \frac{1}{u}\,du = -\log|\cos x| + C = \log|\sec x| + C.$$
            <em>为什么 $|\cos x|$ 的绝对值符号绝不能省？</em> 在主分支 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上固然有 $\cos x > 0$；但 $\tan x$ 在相邻开区间 $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 上同样处处连续可微，而那里 <strong>$\cos x < 0$</strong>！若漏掉绝对值，实数域上 $\log(\cos x)$ 当场无意义；加上绝对值后 $|\cos x| = -\cos x > 0$，链式法则给出 $\bigl(-\log(-\cos x)\bigr)' = -\frac{\sin x}{-\cos x} = \tan x$。</li>
            <li><strong>正割原函数与跨渐近线禁令（习题 11.5(7)，讲义 p. 122）：</strong> 分子分母同乘 $(\sec x + \tan x)$ 可得 $\int \sec x\,dx = \log|\sec x + \tan x| + C$（在任一单支 $\bigl(-\frac{\pi}{2}+k\pi,\, \frac{\pi}{2}+k\pi\bigr)$ 上成立）。同时严禁跨奇点 $x = \frac{\pi}{2}$ 写出 $\int_0^\pi \tan x\,dx = [-\log|\cos x|]_0^\pi = 0$——左半段截断极限 $\lim_{b\to (\pi/2)^-}\int_0^b \tan x\,dx = +\infty$，故 $\int_0^{\pi/2}\tan x\,dx$ 本身就发散！</li>
          </ul>`,
          noteEn: String.raw`<p><strong>2025–26 Q3(c) Examiner Feedback Insight:</strong> Official feedback pointed out that $\int \tan^2 x\,dx$ becomes immediate once you rewrite $\tan^2 x = \frac{\sin^2 x}{\cos^2 x} = \frac{1 - \cos^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} - 1 = \sec^2 x - 1$ and recall $(\tan x)' = \sec^2 x$. Whenever different substitutions produce $\frac{1}{2}\tan^2 x + C_1$ versus $\frac{1}{2}\sec^2 x + C_2$, remember they differ by the constant $\frac{1}{2}$ on each connected interval!</p>`,
          noteZh: String.raw`<p><strong>2025–26 Q3(c) 考官 Feedback 点拨：</strong> 考官反馈指出，只要把 $\tan^2 x = \frac{\sin^2 x}{\cos^2 x}$ 写成 $\frac{1}{\cos^2 x} - 1 = \sec^2 x - 1$ 并想起 $(\tan x)' = \sec^2 x$，$\int \tan^2 x\,dx$ 便迎刃而解。此外，若不同换元法算出 $\frac{1}{2}\tan^2 x + C_1$ 与 $\frac{1}{2}\sec^2 x + C_2$，不必怀疑算错——在每个连通开区间上两者仅相差常数 $\frac{1}{2}$！</p>`,
          proofEn: String.raw`<p><strong>Derivation of $(\sec x)' = \sec x \tan x$ &amp; $\int \sec x\,dx = \log|\sec x + \tan x| + C$ (with Non-Vanishing Domain Check):</strong></p>
          <ol>
            <li><strong>Derivative of $\sec x$ where $\cos x \neq 0$:</strong> Writing $\sec x = (\cos x)^{-1}$ and applying the Chain Rule (Theorem 4.21) gives
            $$(\sec x)' = -(\cos x)^{-2}\cdot (-\sin x) = \frac{\sin x}{\cos^2 x} = \frac{1}{\cos x}\cdot\frac{\sin x}{\cos x} = \sec x \tan x.$$</li>
            <li><strong>Proving $\sec x + \tan x \neq 0$ whenever $\cos x \neq 0$:</strong> Before dividing by $\sec x + \tan x$ or taking its logarithm, we must verify it never vanishes on $\{x \in \mathbb{R} : \cos x \neq 0\}$. Write
            $$\sec x + \tan x = \frac{1 + \sin x}{\cos x}.$$
            If $1 + \sin x = 0$, then $\sin x = -1$, which forces $\cos^2 x = 1 - \sin^2 x = 0 \implies \cos x = 0$, already excluded! Better still, $1 + \sin x > 0$ everywhere on $\{\cos x \neq 0\}$, so $\sec x + \tan x$ has the exact same strict sign as $\cos x$ ($> 0$ on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ and $< 0$ on $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$, which is why $|\sec x + \tan x|$ is required on negative-cosine branches!).</li>
            <li><strong>Multiplying by the conjugate-like factor &amp; substituting:</strong> Fix any single open interval $I = \bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$ ($k \in \mathbb{Z}$). On $I$, $\sec x + \tan x \neq 0$, so
            $$\int \sec x\,dx = \int \sec x \cdot \frac{\sec x + \tan x}{\sec x + \tan x}\,dx = \int \frac{\sec^2 x + \sec x \tan x}{\sec x + \tan x}\,dx.$$
            Set $u = \sec x + \tan x$. Since $u'(x) = \sec x \tan x + \sec^2 x$ matches the numerator identically, substituting $du = (\sec^2 x + \sec x \tan x)\,dx$ yields
            $$\int \sec x\,dx = \int \frac{1}{u}\,du = \log|u| + C = \log|\sec x + \tan x| + C. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>$(\sec x)' = \sec x \tan x$ 与 $\int \sec x\,dx = \log|\sec x + \tan x| + C$ 的完整推导（含分母非零性核验）：</strong></p>
          <ol>
            <li><strong>求 $(\sec x)'$（$\cos x \neq 0$）：</strong> 将 $\sec x$ 写为 $(\cos x)^{-1}$，由链式法则（定理 4.21）得：
            $$(\sec x)' = -(\cos x)^{-2}\cdot (-\sin x) = \frac{\sin x}{\cos^2 x} = \frac{1}{\cos x}\cdot\frac{\sin x}{\cos x} = \sec x \tan x.$$</li>
            <li><strong>严格验证当 $\cos x \neq 0$ 时必有 $\sec x + \tan x \neq 0$：</strong> 在同乘同除 $\sec x + \tan x$ 及取对数前，必须排除它为零的可能。通分得：
            $$\sec x + \tan x = \frac{1 + \sin x}{\cos x}.$$
            若分子 $1 + \sin x = 0$，则 $\sin x = -1 \implies \cos^2 x = 1 - \sin^2 x = 0 \implies \cos x = 0$，早已被定义域排除！故在 $\cos x \neq 0$ 处恒有 $1 + \sin x > 0$，从而 $\sec x + \tan x$ 与 $\cos x$ 严格同号：在 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上恒正，而在 $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 上恒负（故通式必须加绝对值 $|\sec x + \tan x|$）。</li>
            <li><strong>乘辅助因子凑微分求原函数：</strong> 任取单个开区间 $I = \bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$（$k \in \mathbb{Z}$），其上 $\sec x + \tan x \neq 0$，变形得：
            $$\int \sec x\,dx = \int \sec x \cdot \frac{\sec x + \tan x}{\sec x + \tan x}\,dx = \int \frac{\sec^2 x + \sec x \tan x}{\sec x + \tan x}\,dx.$$
            令 $u = \sec x + \tan x$，求导得 $u'(x) = \sec x \tan x + \sec^2 x$ 恰与分子完全一致！代入 $du = (\sec^2 x + \sec x \tan x)\,dx$ 即得：
            $$\int \sec x\,dx = \int \frac{1}{u}\,du = \log|u| + C = \log|\sec x + \tan x| + C. \quad \square$$</li>
          </ol>`
        }
      ]
    },
    {
      id: "11.2",
      titleEn: "11.2 Trigonometric Substitution and the Choice of Branch",
      titleZh: "11.2 三角换元 x = sin t 与开分支 (-π/2, π/2) 的选择",
      intuition: {
        en: String.raw`<p>Integrands containing $\sqrt{1 - x^2}$ resist ordinary polynomial algebra because square roots do not split across subtraction. Geometrically, however, $x^2 + y^2 = 1$ is the unit circle: setting $x = \sin t$ turns $1 - x^2$ into $1 - \sin^2 t = \cos^2 t$, collapsing a binomial under a radical into a single squared cosine.</p>
        <p>Here lies the subtle algebraic trap that gives Section 11.2 its name: for a real number $A$, $\sqrt{A^2}$ is <strong>not</strong> $A$—it is $|A|$! Thus $\sqrt{1 - \sin^2 t} = \sqrt{\cos^2 t} = |\cos t|$. Before reading further, predict what goes wrong if you let $t$ lie in $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ and carelessly replace $\sqrt{\cos^2 t}$ by $\cos t$: since $\cos t < 0$ in the second and third quadrants while $\sqrt{1 - x^2} > 0$, you have equated a positive radical to a negative number and flipped the sign of your entire integral!</p>`,
        zh: String.raw`<p>根号下含有平方差 $\sqrt{1 - x^2}$ 时，多项式代数往往束手无策，因为根号无法对减法直接拆项。但从单位圆 $x^2 + y^2 = 1$ 的几何视角看，只要令 $x = \sin t$，根号内的 $1 - x^2$ 就会顺势化为 $1 - \sin^2 t = \cos^2 t$，一举消去根号障碍。</p>
        <p>然而，这里藏着整节最核心的符号陷阱：对任意实数 $A$，算术平方根 $\sqrt{A^2}$ <strong>并不恒等于</strong> $A$，而是等于绝对值 $|A|$！因此 $\sqrt{1 - \sin^2 t} = \sqrt{\cos^2 t} = |\cos t|$。往下读之前先想一想：如果误把 $t$ 选在第二、三象限 $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 却仍脱口写出 $\sqrt{\cos^2 t} = \cos t$，会发生什么灾难？在那里 $\cos t < 0$，原本恒正的根式被硬生生换成了负数，整个积分的正负号当场反转！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Branch Rule for x = sin t — Why t ∈ (-π/2, π/2) Is Mandatory & Wrong-Branch Counterexample (p. 122)",
          labelZh: "三角换元 x = sin t 的开分支准则 —— 为什么必须锁定 (-π/2, π/2) 与错误分支符号反例（讲义 p. 122）",
          contentEn: String.raw`<p>Because the principal square root $\sqrt{u}$ is nonnegative by definition, substituting $x = \sin t$ into $\sqrt{1 - x^2}$ yields</p>
          $$\sqrt{1 - x^2} = \sqrt{1 - \sin^2 t} = \sqrt{\cos^2 t} = |\cos t|.$$
          <p>To eliminate the modulus bars cleanly and invert back to $x$ for $-1 < x < 1$, Lecture Notes p. 122 fixes the <strong>open principal branch</strong> (主值开分支) $-\frac{\pi}{2} < t < \frac{\pi}{2}$, which secures three properties simultaneously:</p>
          <ol>
            <li><strong>Strict positivity of cosine:</strong> On $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, $\cos t > 0$ everywhere, so $|\cos t| = +\cos t$ (hence $\sqrt{1 - x^2} = \cos t > 0$ and $dx = \cos t\,dt$ never vanishes).</li>
            <li><strong>Strict monotonicity &amp; bijectivity:</strong> Since $(\sin t)' = \cos t > 0$, $\sin : \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr) \to (-1, 1)$ is a strictly increasing bijection covering every $x \in (-1, 1)$ exactly once.</li>
            <li><strong>Direct inverse formula:</strong> By definition of the principal arcsine (Chapter 5, Section 5.1), $-\frac{\pi}{2} < t < \frac{\pi}{2}$ and $\sin t = x$ hold if and only if $t = \arcsin x$, with $\cos t = +\sqrt{1 - x^2}$.</li>
          </ol>
          <ul>
            <li><strong>Counterexample on the Negative-Cosine Branch $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$:</strong> On $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$, $\sin t$ also maps bijectively onto $(-1, 1)$, <em>but</em> $\cos t < 0$ and the inverse relation is $t = \pi - \arcsin x$. Consequently, $\sqrt{1 - x^2} = |\cos t| = -\cos t$ while $dx = \cos t\,dt$:
            $$\int \frac{1}{\sqrt{1 - x^2}}\,dx = \int \frac{\cos t\,dt}{-\cos t} = -\int 1\,dt = -t + C = -(\pi - \arcsin x) + C = \arcsin x + \widetilde{C}.$$
            If you forget $|\cos t| = -\cos t$ and write $\frac{\cos t}{\cos t} = +1$ on $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$, you obtain $+t + C = \pi - \arcsin x + C$, whose derivative is $-\frac{1}{\sqrt{1-x^2}}$—<strong>wrong by a minus sign</strong>!</li>
            <li><strong>General Radius Scaling ($a > 0$):</strong> For $\sqrt{a^2 - x^2}$ on $-a < x < a$, set $x = a\sin t$ with $t \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$; then $dx = a\cos t\,dt$, $\sqrt{a^2 - x^2} = a|\cos t| = a\cos t$, and $t = \arcsin\bigl(\frac{x}{a}\bigr)$.</li>
          </ul>`,
          contentZh: String.raw`<p>由于实数算术平方根 $\sqrt{u}$ 按定义非负，将 $x = \sin t$ 代入 $\sqrt{1 - x^2}$ 得到的是绝对值：</p>
          $$\sqrt{1 - x^2} = \sqrt{1 - \sin^2 t} = \sqrt{\cos^2 t} = |\cos t|.$$
          <p>为了在 $-1 < x < 1$ 上合法脱去绝对值并唯一反解回 $x$，讲义 p. 122 规定选取<strong>主值开分支（principal open branch）</strong> $-\frac{\pi}{2} < t < \frac{\pi}{2}$，一次性锁定三大性质：</p>
          <ol>
            <li><strong>余弦严格为正：</strong> 在开区间 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上处处有 $\cos t > 0$，故 $|\cos t| = +\cos t$，从而 $\sqrt{1 - x^2} = \cos t > 0$ 且微分因子 $dx = \cos t\,dt$ 恒非零；</li>
            <li><strong>严格递增双射：</strong> 因 $(\sin t)' = \cos t > 0$，$\sin : \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr) \to (-1, 1)$ 是严格递增满双射，不重不漏覆盖开区间 $(-1, 1)$；</li>
            <li><strong>反函数恰为主值反正弦：</strong> 对照第 5.1 节 $\arcsin$ 的值域定义，当 $t \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 时，$\sin t = x \iff t = \arcsin x$，且回代时恒有 $\cos t = +\sqrt{1 - x^2}$。</li>
          </ol>
          <ul>
            <li><strong>误选负余弦分支 $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 的符号反例：</strong> 在 $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 上，$\sin t$ 同样能单射覆盖 $(-1, 1)$，但此时 <em>$\cos t < 0$</em> 且反函数变为 $t = \pi - \arcsin x$！因此必须写 $\sqrt{1 - x^2} = |\cos t| = -\cos t$，配合 $dx = \cos t\,dt$ 才有：
            $$\int \frac{1}{\sqrt{1 - x^2}}\,dx = \int \frac{\cos t\,dt}{-\cos t} = -\int 1\,dt = -t + C = -(\pi - \arcsin x) + C = \arcsin x + \widetilde{C}.$$
            一旦在 $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 上漏掉绝对值误写为 $\sqrt{\cos^2 t} = \cos t$，就会算出 $+t + C = \pi - \arcsin x + C$，求导得 $-\frac{1}{\sqrt{1-x^2}}$，<strong>正负号彻底算反</strong>！</li>
            <li><strong>一般半径推广（常数 $a > 0$）：</strong> 遇到 $\sqrt{a^2 - x^2}$（$-a < x < a$），令 $x = a\sin t$，$t \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$，则 $dx = a\cos t\,dt$，$\sqrt{a^2 - x^2} = a|\cos t| = a\cos t$，反解为 $t = \arcsin\bigl(\frac{x}{a}\bigr)$。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Definite vs. Indefinite Trig Substitution:</strong> On a proper definite integral such as $\int_0^{1/2}\frac{1}{\sqrt{1-x^2}}\,dx$, Theorem 10.2 with $x = \sin t$ for $t \in \bigl[0, \frac{\pi}{6}\bigr] \subset \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ evaluates $\int_0^{\pi/6} 1\,dt = \frac{\pi}{6}$ directly in $t$ without back-substituting $x$. In an indefinite integral, stating "$t \in (-\pi/2, \pi/2)$ so $\cos t > 0$ and $t = \arcsin x$" explicitly earns full method marks.</p>
          <p><strong>Official Week 4 Seminar 2 (Slide 2/4 — Reserve Guidance):</strong> Exercise 11.8 (Part 1 or 3, branch-controlled substitution) is designated as a <em>Reserve</em> task—attempt a branch problem only once the Lecture 22 (L22) sign discussion ($\sqrt{1 - \sin^2 t} = \sqrt{\cos^2 t} = |\cos t| = \cos t > 0$ on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$) is completely secure.</p>`,
          noteZh: String.raw`<p><strong>定积分与不定积分换元对比：</strong> 计算正常定积分如 $\int_0^{1/2}\frac{1}{\sqrt{1-x^2}}\,dx$ 时，在 $\bigl[0, \frac{\pi}{6}\bigr] \subset \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上令 $x = \sin t$，按定理 10.2 直接算 $\int_0^{\pi/6} 1\,dt = \frac{\pi}{6}$ 即可收工，无需回代 $x$；求不定积分时，卷面务必写明“取 $t \in (-\pi/2, \pi/2)$，故 $\cos t > 0$ 且 $t = \arcsin x$”以拿稳全部步骤分。</p>
          <p><strong>官方 Week 4 Seminar 2（第 2/4 页 —— Reserve 备选指引）：</strong> 习题 11.8（第 1 或第 3 问，分支受控换元）被列为 <em>Reserve</em> 备选任务——课堂指引强调，务必先彻底稳固第 22 讲（L22）的符号讨论（在 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上 $\sqrt{1 - \sin^2 t} = \sqrt{\cos^2 t} = |\cos t| = \cos t > 0$），再动手演练分支换元题。</p>`
        },
        {
          type: "example",
          labelEn: "Examples 11.6 & 11.7 — Recovering arcsin x, Improper Limit b → 1⁻ & Area Primitive ∫ √(1-x²) dx (pp. 122–123)",
          labelZh: "例 11.6 与例 11.7 —— 导出 arcsin x、端点 x = 1 左极限瑕积分与圆面积原函数（讲义 pp. 122–123）",
          contentEn: String.raw`<ul>
            <li><strong>Example 11.6 — Recovering the Arcsine Primitive &amp; Endpoint Improper Limit (Notes pp. 122–123):</strong>
              <ol>
                <li><em>Indefinite integral on $(-1, 1)$:</em> Set $x = \sin t$ with $-\frac{\pi}{2} < t < \frac{\pi}{2}$. Since $\cos t > 0$, we have $dx = \cos t\,dt$ and $\sqrt{1 - x^2} = \cos t$, so
                $$\int \frac{1}{\sqrt{1 - x^2}}\,dx = \int \frac{\cos t}{\cos t}\,dt = \int 1\,dt = t + C = \arcsin x + C.$$</li>
                <li><em>Extending to the singular endpoint $x = 1$:</em> At $x = 1$, $\frac{1}{\sqrt{1 - x^2}}$ is undefined and unbounded as $x \to 1^-$ (so it is <strong>not</strong> a proper Riemann integral on $[0, 1]$, and at $t = \frac{\pi}{2}$ the cancellation $\frac{\cos t}{\cos t}$ becomes $\frac{0}{0}$!). Using the improper integral definition from Chapter 9 (Definition 9.15) and continuity of $\arcsin$ on $[0, 1]$:
                $$\int_0^1 \frac{1}{\sqrt{1 - x^2}}\,dx := \lim_{b \to 1^-} \int_0^b \frac{1}{\sqrt{1 - x^2}}\,dx = \lim_{b \to 1^-} \bigl[\arcsin x\bigr]_0^b = \lim_{b \to 1^-} \arcsin b = \arcsin 1 = \frac{\pi}{2}.$$</li>
              </ol>
            </li>
            <li><strong>Example 11.7 — Combining Trig Substitution with Power Reduction (Notes p. 123):</strong> On $(-1, 1)$, set $x = \sin t$ with $-\frac{\pi}{2} < t < \frac{\pi}{2}$ ($dx = \cos t\,dt$, $\sqrt{1 - x^2} = \cos t$) and apply Equation (11.1):
            $$\int \sqrt{1 - x^2}\,dx = \int \cos^2 t\,dt = \frac{1}{2}\int \bigl(1 + \cos(2t)\bigr)\,dt = \frac{t}{2} + \frac{\sin(2t)}{4} + C.$$
            To return cleanly to $x$, rewrite $\sin(2t) = 2\sin t \cos t = 2x\sqrt{1 - x^2}$ (using $\sin t = x$ and $\cos t = +\sqrt{1 - x^2}$ on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$):
            $$\int \sqrt{1 - x^2}\,dx = \frac{1}{2}\arcsin x + \frac{1}{2}x\sqrt{1 - x^2} + C \qquad (-1 < x < 1).$$</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>例 11.6 —— 导出反正弦原函数与端点 $x = 1$ 无界瑕积分（讲义 pp. 122–123）：</strong>
              <ol>
                <li><em>开区间 $(-1, 1)$ 上的不定积分：</em> 令 $x = \sin t$，限定 $-\frac{\pi}{2} < t < \frac{\pi}{2}$。由 $\cos t > 0$ 得 $dx = \cos t\,dt$ 及 $\sqrt{1 - x^2} = \cos t$，约去非零因子 $\cos t$ 得：
                $$\int \frac{1}{\sqrt{1 - x^2}}\,dx = \int \frac{\cos t}{\cos t}\,dt = \int 1\,dt = t + C = \arcsin x + C.$$</li>
                <li><em>向奇点端点 $x = 1$ 推进的反常极限：</em> 在右端点 $x = 1$ 处，分母为零且当 $x \to 1^-$ 时 $\frac{1}{\sqrt{1 - x^2}} \to +\infty$ 无界（故它在 $[0, 1]$ 上<strong>不是</strong>正常黎曼积分，且在 $t = \frac{\pi}{2}$ 处 $\frac{\cos t}{\cos t}$ 会变成非法的 $\frac{0}{0}$！）。按第 9 章端点反常积分定义（定义 9.15），对 $0 < b < 1$ 先在闭区间 $[0, b]$ 上积分，再利用 $\arcsin x$ 在 $[0, 1]$ 上的左连续性取极限：
                $$\int_0^1 \frac{1}{\sqrt{1 - x^2}}\,dx := \lim_{b \to 1^-} \int_0^b \frac{1}{\sqrt{1 - x^2}}\,dx = \lim_{b \to 1^-} \bigl[\arcsin x\bigr]_0^b = \lim_{b \to 1^-} \arcsin b = \arcsin 1 = \frac{\pi}{2}.$$</li>
              </ol>
            </li>
            <li><strong>例 11.7 —— 三角换元串联降幂公式求 $\int \sqrt{1 - x^2}\,dx$（讲义 p. 123）：</strong> 在 $(-1, 1)$ 上令 $x = \sin t\ \bigl(-\frac{\pi}{2} < t < \frac{\pi}{2}\bigr)$，化为 $\cos^2 t$ 后接力调用式 (11.1)：
            $$\int \sqrt{1 - x^2}\,dx = \int \cos^2 t\,dt = \frac{1}{2}\int \bigl(1 + \cos(2t)\bigr)\,dt = \frac{t}{2} + \frac{\sin(2t)}{4} + C.$$
            回代 $x$ 时切勿留下笨重的 $\sin(2\arcsin x)$！利用二倍角恒等式 $\sin(2t) = 2\sin t \cos t$ 及开分支上的 $\sin t = x,\ \cos t = +\sqrt{1 - x^2}$，化为简洁代数–反三角标准型：
            $$\int \sqrt{1 - x^2}\,dx = \frac{1}{2}\arcsin x + \frac{1}{2}x\sqrt{1 - x^2} + C \qquad (-1 < x < 1).$$</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Proper $\sqrt{1 - x^2}$ vs. Improper $1/\sqrt{1 - x^2}$ at $x = \pm 1$:</strong> Contrast the two integrals on $[0, 1]$! In $\int_0^1 \frac{1}{\sqrt{1 - x^2}}\,dx = \frac{\pi}{2}$, the integrand blows up at $x = 1$, so $\lim_{b \to 1^-}$ is mandatory. In $\int_0^1 \sqrt{1 - x^2}\,dx = \frac{\pi}{4}$ (the area of a quarter unit disc!), $\sqrt{1 - x^2}$ and its primitive $F(x) = \frac{1}{2}\arcsin x + \frac{1}{2}x\sqrt{1 - x^2}$ are both continuous on the closed interval $[0, 1]$ while $F' = \sqrt{1 - x^2}$ holds on $(0, 1)$—satisfying Newton–Leibniz (Equation 10.1) directly without an improper limit!</p>`,
          noteZh: String.raw`<p><strong>端点 $x = \pm 1$ 处“正常积分 vs 反常积分”精妙对比：</strong> 在 $[0, 1]$ 上，$\frac{1}{\sqrt{1-x^2}}$ 在 $x = 1$ 无界，<strong>必须</strong>写反常极限 $\lim_{b\to 1^-}$；而 $\sqrt{1 - x^2}$ 在闭区间 $[0, 1]$ 上连续有界，其原函数 $F(x) = \frac{1}{2}\arcsin x + \frac{1}{2}x\sqrt{1 - x^2}$ 在闭区间 $[0, 1]$ 连续、在开区间 $(0, 1)$ 内满足 $F'(x) = \sqrt{1 - x^2}$，完全契合牛顿–莱布尼茨公式（式 10.1）全部前提，可直接算出四分之一单位圆面积 $[F(x)]_0^1 = \frac{\pi}{4}$！</p>`,
          proofEn: String.raw`<p><strong>Differentiation Check of $F(x) = \frac{1}{2}\arcsin x + \frac{1}{2}x\sqrt{1 - x^2}$ on $(-1, 1)$ (Lecture Notes p. 123):</strong></p>
          <ol>
            <li><strong>Differentiating the arcsine term:</strong> On the open interval $(-1, 1)$, Chapter 5 (Section 5.1) gives
            $$\frac{d}{dx}\left(\frac{1}{2}\arcsin x\right) = \frac{1}{2\sqrt{1 - x^2}}.$$</li>
            <li><strong>Differentiating the algebraic radical term (Product &amp; Chain Rules):</strong> Write $\frac{1}{2}x(1 - x^2)^{1/2}$ on $(-1, 1)$ (where $1 - x^2 > 0$). By the Product Rule and Chain Rule:
            $$\frac{d}{dx}\left(\frac{1}{2}x(1 - x^2)^{1/2}\right) = \frac{1}{2}(1 - x^2)^{1/2} + \frac{1}{2}x \cdot \frac{1}{2}(1 - x^2)^{-1/2}(-2x) = \frac{\sqrt{1 - x^2}}{2} - \frac{x^2}{2\sqrt{1 - x^2}}.$$</li>
            <li><strong>Combining over the common denominator $2\sqrt{1 - x^2}$:</strong> Adding the two derivatives for $x \in (-1, 1)$ yields
            $$F'(x) = \frac{1}{2\sqrt{1 - x^2}} + \frac{1 - x^2}{2\sqrt{1 - x^2}} - \frac{x^2}{2\sqrt{1 - x^2}} = \frac{2 - 2x^2}{2\sqrt{1 - x^2}} = \frac{1 - x^2}{\sqrt{1 - x^2}} = \sqrt{1 - x^2}. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>原函数 $F(x) = \frac{1}{2}\arcsin x + \frac{1}{2}x\sqrt{1 - x^2}$ 在 $(-1, 1)$ 上的乘积与链式法则求导验算（讲义 p. 123）：</strong></p>
          <ol>
            <li><strong>求反正弦项导数：</strong> 在开区间 $(-1, 1)$ 上，由第 5.1 节反三角导数公式得：
            $$\frac{d}{dx}\left(\frac{1}{2}\arcsin x\right) = \frac{1}{2\sqrt{1 - x^2}}.$$</li>
            <li><strong>求代数根式乘积项导数（乘积法则 + 链式法则）：</strong> 在 $(-1, 1)$ 上 $1 - x^2 > 0$，对 $\frac{1}{2}x(1 - x^2)^{1/2}$ 求导得：
            $$\frac{d}{dx}\left(\frac{1}{2}x(1 - x^2)^{1/2}\right) = \frac{1}{2}\sqrt{1 - x^2} + \frac{1}{2}x \cdot \frac{-2x}{2\sqrt{1 - x^2}} = \frac{1 - x^2}{2\sqrt{1 - x^2}} - \frac{x^2}{2\sqrt{1 - x^2}}.$$</li>
            <li><strong>以 $2\sqrt{1 - x^2}$ 为公分母通分合并：</strong> 将两项导数相加化简：
            $$F'(x) = \frac{1 + (1 - x^2) - x^2}{2\sqrt{1 - x^2}} = \frac{2(1 - x^2)}{2\sqrt{1 - x^2}} = \sqrt{1 - x^2} \qquad (-1 < x < 1). \quad \square$$</li>
          </ol>`
        }
      ]
    },
    {
      id: "11.3",
      titleEn: "11.3 Hyperbolic Functions and a Logarithmic Primitive",
      titleZh: "11.3 双曲函数定义、性质与对数原函数 log(x + √(1+x²))",
      intuition: {
        en: String.raw`<p>Why introduce a new family of functions when $e^x$ and $e^{-x}$ are already available? Compare the two radicals $\sqrt{1 - x^2}$ and $\sqrt{1 + x^2}$: the minus sign in $\sqrt{1 - x^2}$ mirrors the unit circle $u^2 + v^2 = 1$, whereas the plus sign in $\sqrt{1 + x^2}$ mirrors the <strong>unit hyperbola</strong> $u^2 - v^2 = 1$. Trying $x = \tan t$ on $\int \frac{1}{\sqrt{1+x^2}}\,dx$ lands on $\int \sec t\,dt$, but setting $x = \sinh t$ turns $1 + \sinh^2 t$ into $\cosh^2 t$ with $\cosh t \ge 1 > 0$ across all of $\mathbb{R}$—eliminating branch restrictions and singularities in one stroke!</p>
        <p>Even better, because $\sinh t$ and $\cosh t$ are built directly from $e^t$ and $e^{-t}$, adding them gives $\sinh t + \cosh t = e^t$, so solving back for $t$ produces a plain natural logarithm $\log\bigl(x + \sqrt{1 + x^2}\bigr)$ without needing any new class of inverse functions. Before reading on, test a crucial domain question: when $x = -100$ is large and negative, could $x + \sqrt{1 + x^2}$ become zero or negative and break the logarithm?</p>`,
        zh: String.raw`<p>既然手里已有指数函数 $e^x$ 与 $e^{-x}$，为什么还要专门定义双曲函数？不妨对比根式 $\sqrt{1 - x^2}$ 与 $\sqrt{1 + x^2}$：前者的减号对应单位圆 $u^2 + v^2 = 1$（由 $x = \sin t$ 化简），而后者的加号恰对应<strong>单位双曲线</strong> $u^2 - v^2 = 1$。对 $\int \frac{1}{\sqrt{1+x^2}}\,dx$ 若走三角换元 $x = \tan t$ 会绕进复杂的 $\int \sec t\,dt$；一旦改令 $x = \sinh t$，$1 + \sinh^2 t = \cosh^2 t$ 且全实轴恒有 $\cosh t \ge 1 > 0$，无需截取分支便能把被积式瞬间约成常数 $1$！</p>
        <p>更妙的是，由于 $\sinh t, \cosh t$ 本身就由 $e^t, e^{-t}$ 线性表出，两式相加即得 $\sinh t + \cosh t = e^t$，从而无需引入任何新型反函数记号，直接取自然对数就能把 $t$ 还原为 $\log\bigl(x + \sqrt{1 + x^2}\bigr)$。往下读之前先做个直觉预测：当自变量取负实数（例如 $x = -100$）时，真数 $x + \sqrt{1 + x^2}$ 会不会变成负数或零导致对数无意义？</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 11.9, Equation (11.2), Figure 11.1 Properties & Basic Hyperbolic Calculus (pp. 124–125)",
          labelZh: "定义 11.9、基本恒等式 (11.2)、图 11.1 单调渐近性质与双曲导数/原函数公式（讲义 pp. 124–125）",
          contentEn: String.raw`<p><strong>Definition 11.9 (Hyperbolic Functions, Notes p. 124):</strong> For every real number $x \in \mathbb{R}$, define the <em>hyperbolic sine</em> (双曲正弦), <em>hyperbolic cosine</em> (双曲余弦), and <em>hyperbolic tangent</em> (双曲正切) by</p>
          $$\sinh x := \frac{e^x - e^{-x}}{2}, \qquad \cosh x := \frac{e^x + e^{-x}}{2}, \qquad \tanh x := \frac{\sinh x}{\cosh x} = \frac{e^x - e^{-x}}{e^x + e^{-x}} = \frac{e^{2x} - 1}{e^{2x} + 1}.$$
          <p>Because $e^x > 0$ and $e^{-x} > 0$ for all $x \in \mathbb{R}$, $\cosh x > 0$ everywhere on $\mathbb{R}$ (so $\tanh x$ has domain $\mathbb{R}$ with no vertical asymptotes!), and expanding squares yields the fundamental identity (Equation 11.2, p. 124):</p>
          $$\cosh^2 x - \sinh^2 x = 1 \qquad \bigl(\text{equivalently } 1 + \sinh^2 x = \cosh^2 x \text{ and } \cosh x + \sinh x = e^x\bigr). \tag{11.2}$$
          <p><strong>Analytic &amp; Geometric Profile (Figure 11.1, Notes p. 125):</strong> Unlike circular trigonometric functions, <strong>none of $\sinh x, \cosh x, \tanh x$ is periodic</strong> on $\mathbb{R}$:</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>Function</th>
                <th>Value at $0$ &amp; Parity</th>
                <th>Monotonicity on $\mathbb{R}$</th>
                <th>Range &amp; Asymptotic Behaviour</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$\sinh x$</td>
                <td>$\sinh 0 = 0$, <strong>odd</strong></td>
                <td>Strictly increasing on $\mathbb{R}$ ($(\sinh x)' = \cosh x > 0$)</td>
                <td>Range $(-\infty, \infty)$; $\lim_{x\to\pm\infty}\sinh x = \pm\infty$</td>
              </tr>
              <tr>
                <td>$\cosh x$</td>
                <td>$\cosh 0 = 1$, <strong>even</strong></td>
                <td>Strictly decreasing on $(-\infty, 0]$; strictly increasing on $[0, \infty)$</td>
                <td>Range $[1, \infty)$ ($\cosh x \ge 1$); $\lim_{x\to\pm\infty}\cosh x = +\infty$</td>
              </tr>
              <tr>
                <td>$\tanh x$</td>
                <td>$\tanh 0 = 0$, <strong>odd</strong></td>
                <td>Strictly increasing on $\mathbb{R}$ ($(\tanh x)' = \frac{1}{\cosh^2 x} > 0$)</td>
                <td>Bounded range $(-1, 1)$; horizontal asymptotes $\lim_{x\to\pm\infty}\tanh x = \pm 1$</td>
              </tr>
            </tbody>
          </table>
          <p><strong>Derivatives &amp; Indefinite Integrals on $\mathbb{R}$ (Notes pp. 124–125):</strong></p>
          $$(\sinh x)' = \cosh x, \quad (\cosh x)' = \sinh x, \quad (\tanh x)' = \frac{1}{\cosh^2 x};$$
          $$\int \cosh x\,dx = \sinh x + C, \quad \int \sinh x\,dx = \cosh x + C, \quad \int \frac{1}{\cosh^2 x}\,dx = \tanh x + C.$$`,
          contentZh: String.raw`<p><strong>定义 11.9（双曲函数，讲义 p. 124）：</strong> 对任意实数 $x \in \mathbb{R}$，用自然指数定义<em>双曲正弦（hyperbolic sine）</em>、<em>双曲余弦（hyperbolic cosine）</em>与<em>双曲正切（hyperbolic tangent）</em>：</p>
          $$\sinh x := \frac{e^x - e^{-x}}{2}, \qquad \cosh x := \frac{e^x + e^{-x}}{2}, \qquad \tanh x := \frac{\sinh x}{\cosh x} = \frac{e^x - e^{-x}}{e^x + e^{-x}} = \frac{e^{2x} - 1}{e^{2x} + 1}.$$
          <p>因全实轴上 $e^x > 0,\ e^{-x} > 0$，故处处有 $\cosh x > 0$（因此 $\tanh x$ 在整个 $\mathbb{R}$ 上有定义，绝无铅直渐近线！），且平方相减立得双曲基本恒等式（式 11.2，讲义 p. 124）：</p>
          $$\cosh^2 x - \sinh^2 x = 1 \qquad \bigl(\text{等价变形：}1 + \sinh^2 x = \cosh^2 x\text{，且 }\cosh x + \sinh x = e^x\bigr). \tag{11.2}$$
          <p><strong>图像与分析性质总览（讲义图 11.1，p. 125）：</strong> 与圆三角函数截然不同，<strong>$\sinh x, \cosh x, \tanh x$ 在 $\mathbb{R}$ 上均不是周期函数</strong>：</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>函数</th>
                <th>零点取值与奇偶性</th>
                <th>单调区间</th>
                <th>值域与无穷远渐近行为</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$\sinh x$</td>
                <td>$\sinh 0 = 0$，<strong>奇函数</strong></td>
                <td>在 $\mathbb{R}$ 上严格递增（导数 $\cosh x > 0$）</td>
                <td>值域 $(-\infty, \infty)$；$\lim_{x\to\pm\infty}\sinh x = \pm\infty$</td>
              </tr>
              <tr>
                <td>$\cosh x$</td>
                <td>$\cosh 0 = 1$，<strong>偶函数</strong></td>
                <td>在 $(-\infty, 0]$ 严格递减，在 $[0, \infty)$ 严格递增</td>
                <td>值域 $[1, \infty)$（恒有 $\cosh x \ge 1$）；$\lim_{x\to\pm\infty}\cosh x = +\infty$</td>
              </tr>
              <tr>
                <td>$\tanh x$</td>
                <td>$\tanh 0 = 0$，<strong>奇函数</strong></td>
                <td>在 $\mathbb{R}$ 上严格递增（导数 $\frac{1}{\cosh^2 x} > 0$）</td>
                <td>严格有界 $-1 < \tanh x < 1$；水平渐近线 $\lim_{x\to\pm\infty}\tanh x = \pm 1$</td>
              </tr>
            </tbody>
          </table>
          <p><strong>全实轴 $\mathbb{R}$ 上的三组导数与基本原函数公式（讲义 pp. 124–125）：</strong></p>
          $$(\sinh x)' = \cosh x, \quad (\cosh x)' = \sinh x, \quad (\tanh x)' = \frac{1}{\cosh^2 x};$$
          $$\int \cosh x\,dx = \sinh x + C, \quad \int \sinh x\,dx = \cosh x + C, \quad \int \frac{1}{\cosh^2 x}\,dx = \tanh x + C.$$`,
          noteEn: String.raw`<p><strong>Sign Contrast Against Circular Trig:</strong> Watch the two sign flips when passing from circular to hyperbolic functions! First, $\cosh^2 x - \sinh^2 x = 1$ has a <em>minus</em> sign (and $\cosh^2 x + \sinh^2 x = \cosh(2x) \implies \cosh^2 x = \frac{\cosh(2x)+1}{2}$). Second, $(\cosh x)' = +\sinh x$ has <em>no</em> minus sign, so both $\int \cosh x\,dx = \sinh x + C$ and $\int \sinh x\,dx = \cosh x + C$ carry positive signs!</p>`,
          noteZh: String.raw`<p><strong>与圆三角函数的两处正负号差异警示：</strong> 第一，双曲平方恒等式是相减 $\cosh^2 x - \sinh^2 x = 1$（而相加得二倍角 $\cosh^2 x + \sinh^2 x = \cosh(2x)$，即双曲降幂 $\cosh^2 x = \frac{\cosh(2x)+1}{2}$）；第二，$(\cosh x)' = +\sinh x$ <strong>不带负号</strong>，因此 $\int \sinh x\,dx = +\cosh x + C$ 与 $\int \cosh x\,dx = +\sinh x + C$ 全是正号！</p>`,
          proofEn: String.raw`<p><strong>Proofs of Equation (11.2), $\cosh x \ge 1$, the Three Hyperbolic Derivatives &amp; Bounds on $\tanh x$ (Notes pp. 124–125):</strong></p>
          <ol>
            <li><strong>Positivity $\cosh x \ge 1 > 0$ &amp; Identity (11.2):</strong> Since $e^x > 0$ and $e^{-x} > 0$, we have $\cosh x > 0$, and completing the square gives
            $$\cosh x - 1 = \frac{e^x - 2 + e^{-x}}{2} = \frac{\bigl(e^{x/2} - e^{-x/2}\bigr)^2}{2} \ge 0,$$
            so $\cosh x \ge 1$ with equality if and only if $e^{x/2} = e^{-x/2} \iff x = 0$. Expanding squares via $e^x e^{-x} = e^0 = 1$ gives
            $$\cosh^2 x - \sinh^2 x = \frac{(e^x + e^{-x})^2 - (e^x - e^{-x})^2}{4} = \frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4} = \frac{4}{4} = 1.$$</li>
            <li><strong>Derivatives via Chain &amp; Quotient Rules:</strong> By the Chain Rule, $(e^{-x})' = e^{-x}(-1) = -e^{-x}$. Linearity gives
            $$(\sinh x)' = \frac{e^x - (-e^{-x})}{2} = \frac{e^x + e^{-x}}{2} = \cosh x, \qquad (\cosh x)' = \frac{e^x + (-e^{-x})}{2} = \frac{e^x - e^{-x}}{2} = \sinh x.$$
            Since $\cosh x > 0$ on $\mathbb{R}$, applying the Quotient Rule and Equation (11.2) to $\tanh x = \frac{\sinh x}{\cosh x}$ gives
            $$(\tanh x)' = \frac{(\sinh x)'\cosh x - \sinh x(\cosh x)'}{\cosh^2 x} = \frac{\cosh^2 x - \sinh^2 x}{\cosh^2 x} = \frac{1}{\cosh^2 x},$$
            and reversing these three derivatives immediately yields the three indefinite integral formulas on $\mathbb{R}$.</li>
            <li><strong>Strict bounds $-1 < \tanh x < 1$ &amp; horizontal asymptotes:</strong> Multiply numerator and denominator of $\tanh x$ by $e^x > 0$ to write $\tanh x = \frac{e^{2x} - 1}{e^{2x} + 1} = 1 - \frac{2}{e^{2x} + 1} = -1 + \frac{2e^{2x}}{e^{2x} + 1}$. Because $e^{2x} > 0$, both $\frac{2}{e^{2x}+1} > 0$ and $\frac{2e^{2x}}{e^{2x}+1} > 0$, proving $-1 < \tanh x < 1$ for all $x \in \mathbb{R}$. As $x \to +\infty$, $e^{-2x} \to 0 \implies \tanh x = \frac{1 - e^{-2x}}{1 + e^{-2x}} \to 1$; as $x \to -\infty$, $e^{2x} \to 0 \implies \tanh x = \frac{e^{2x} - 1}{e^{2x} + 1} \to -1$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>恒等式 (11.2)、$\cosh x \ge 1$、三个双曲导数公式与 $\tanh x$ 有界渐近性的严格证明（讲义 pp. 124–125）：</strong></p>
          <ol>
            <li><strong>证明 $\cosh x \ge 1 > 0$ 与恒等式 (11.2)：</strong> 对任意 $x \in \mathbb{R}$，由 $e^x > 0,\ e^{-x} > 0$ 立知 $\cosh x > 0$，且配方得：
            $$\cosh x - 1 = \frac{e^x - 2 + e^{-x}}{2} = \frac{\bigl(e^{x/2} - e^{-x/2}\bigr)^2}{2} \ge 0,$$
            故 $\cosh x \ge 1$（当且仅当 $x = 0$ 时取等号）。利用 $e^x e^{-x} = 1$ 展开平方差：
            $$\cosh^2 x - \sinh^2 x = \frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4} = \frac{4}{4} = 1.$$</li>
            <li><strong>链式法则与商法则推导三组导数及原函数：</strong> 对 $e^{-x}$ 应用链式法则得 $(e^{-x})' = -e^{-x}$，由求导线性性质得：
            $$(\sinh x)' = \frac{e^x - (-e^{-x})}{2} = \cosh x, \qquad (\cosh x)' = \frac{e^x + (-e^{-x})}{2} = \sinh x.$$
            因分母 $\cosh x > 0$ 恒非零，对 $\tanh x = \frac{\sinh x}{\cosh x}$ 应用商法则并代入式 (11.2)：
            $$(\tanh x)' = \frac{\cosh x \cdot \cosh x - \sinh x \cdot \sinh x}{\cosh^2 x} = \frac{\cosh^2 x - \sinh^2 x}{\cosh^2 x} = \frac{1}{\cosh^2 x},$$
            将以上三式逆向改写即得全实轴 $\mathbb{R}$ 上的三个基本双曲原函数公式。</li>
            <li><strong>证明 $-1 < \tanh x < 1$ 与水平渐近线：</strong> 分子分母同乘 $e^x > 0$ 得 $\tanh x = \frac{e^{2x} - 1}{e^{2x} + 1} = 1 - \frac{2}{e^{2x} + 1} = -1 + \frac{2e^{2x}}{e^{2x} + 1}$。因 $e^{2x} > 0$，立知 $-1 < \tanh x < 1$ 对一切 $x \in \mathbb{R}$ 严格成立；当 $x \to +\infty$ 时，$\tanh x = \frac{1 - e^{-2x}}{1 + e^{-2x}} \to 1$；当 $x \to -\infty$ 时，$\tanh x = \frac{e^{2x} - 1}{e^{2x} + 1} \to -1$。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Example 11.10 & Equation (11.3) — Hyperbolic Substitution & Global Primitive log(x + √(1+x²)) (pp. 125–126)",
          labelZh: "例 11.10 与式 (11.3) —— 双曲换元 x = sinh t 与全实轴对数原函数 log(x + √(1+x²))（讲义 pp. 125–126）",
          contentEn: String.raw`<p><strong>Example 11.10 &amp; Equation (11.3) (Notes pp. 125–126):</strong> To find $\int \frac{1}{\sqrt{1 + x^2}}\,dx$ on $\mathbb{R}$, set $x = \sinh t$ ($t \in \mathbb{R}$). Since $\sinh : \mathbb{R} \to \mathbb{R}$ is a strictly increasing $C^1$ bijection onto $\mathbb{R}$, $1 + \sinh^2 t = \cosh^2 t$, and $\cosh t > 0$ for <em>every</em> real $t$, no branch restriction is needed:</p>
          $$dx = \cosh t\,dt, \qquad \sqrt{1 + x^2} = \sqrt{\cosh^2 t} = |\cosh t| = \cosh t, \qquad \int \frac{1}{\sqrt{1 + x^2}}\,dx = \int \frac{\cosh t}{\cosh t}\,dt = t + C.$$
          <p>To express $t$ directly in terms of $x$, add the exponential definitions of $\sinh t = x$ and $\cosh t = \sqrt{1 + x^2}$:</p>
          $$\sinh t + \cosh t = \frac{e^t - e^{-t}}{2} + \frac{e^t + e^{-t}}{2} = e^t \implies e^t = x + \sqrt{1 + x^2} \implies t = \log\bigl(x + \sqrt{1 + x^2}\bigr).$$
          <p>Because $\sqrt{1 + x^2} > \sqrt{x^2} = |x|$ for every $x \in \mathbb{R}$, we have $x + \sqrt{1 + x^2} > 0$ for negative as well as positive $x$. Hence, on all of $\mathbb{R}$:</p>
          $$\int \frac{1}{\sqrt{1 + x^2}}\,dx = \log\bigl(x + \sqrt{1 + x^2}\bigr) + C. \tag{11.3}$$
          <ul>
            <li><strong>Mandatory Lecture Notes Convention (p. 125):</strong> The J1MFC lecture notes explicitly state that $e^t = \sinh t + \cosh t$ supplies the inverse relation directly <strong>without introducing a separate theory or notation of inverse hyperbolic functions</strong>. In all coursework and exam solutions for this module, always write the primitive in explicit logarithmic form $\log\bigl(x + \sqrt{1 + x^2}\bigr) + C$!</li>
            <li><strong>General Scale $a > 0$:</strong> Setting $x = a\sinh t$ ($t \in \mathbb{R}$) gives $e^t = \frac{x + \sqrt{a^2 + x^2}}{a}$, so $\int \frac{1}{\sqrt{a^2 + x^2}}\,dx = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) - \log a + C_0 = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$ for all $x \in \mathbb{R}$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>例 11.10 与式 (11.3)（讲义 pp. 125–126）：</strong> 求全实轴 $\mathbb{R}$ 上的不定积分 $\int \frac{1}{\sqrt{1 + x^2}}\,dx$ 时，令 $x = \sinh t$（$t \in \mathbb{R}$）。由于 $\sinh : \mathbb{R} \to \mathbb{R}$ 本身就是全实轴上的严格递增连续可微满双射，且 $1 + \sinh^2 t = \cosh^2 t$、全实轴恒有 $\cosh t > 0$，全程<strong>无需任何分支限制</strong>：</p>
          $$dx = \cosh t\,dt, \qquad \sqrt{1 + x^2} = \sqrt{\cosh^2 t} = |\cosh t| = \cosh t, \qquad \int \frac{1}{\sqrt{1 + x^2}}\,dx = \int \frac{\cosh t}{\cosh t}\,dt = t + C.$$
          <p>为将参数 $t$ 反解回 $x$，将 $\sinh t = x$ 与 $\cosh t = \sqrt{1 + x^2}$ 的指数定义直接相加：</p>
          $$\sinh t + \cosh t = \frac{e^t - e^{-t}}{2} + \frac{e^t + e^{-t}}{2} = e^t \implies e^t = x + \sqrt{1 + x^2} \implies t = \log\bigl(x + \sqrt{1 + x^2}\bigr).$$
          <p>因对一切实数 $x \in \mathbb{R}$ 恒有 $\sqrt{1 + x^2} > \sqrt{x^2} = |x|$，无论 $x$ 为正、为零还是为负，真数 $x + \sqrt{1 + x^2} > 0$ 恒严格为正！由此得到在全实轴 $\mathbb{R}$ 上处处成立的对数原函数公式：</p>
          $$\int \frac{1}{\sqrt{1 + x^2}}\,dx = \log\bigl(x + \sqrt{1 + x^2}\bigr) + C. \tag{11.3}$$
          <ul>
            <li><strong>本课程讲义重要记号约定（讲义 p. 125）：</strong> 讲义明确指出，借助恒等式 $e^t = \sinh t + \cosh t$ 已能直接给出初等对数反解式，故<strong>全书不引入独立的反双曲函数理论与记号</strong>。在本课程作业与考试中，凡遇到此类积分，答案一律统一写作显式自然对数 $\log\bigl(x + \sqrt{1 + x^2}\bigr) + C$！</li>
            <li><strong>一般常数 $a > 0$ 的推广：</strong> 令 $x = a\sinh t$（$t \in \mathbb{R}$），由 $e^t = \frac{x + \sqrt{a^2 + x^2}}{a}$ 取对数并将常数项 $-\log a$ 并入任意常数 $C$，即得全实轴公式 $\int \frac{1}{\sqrt{a^2 + x^2}}\,dx = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Three Quadratic Denominators — Keep Them Distinct!</strong> Memorise the structural trio side by side: (1) $\int \frac{1}{1 + x^2}\,dx = \arctan x + C$ (rational, $\mathbb{R}$); (2) $\int \frac{1}{\sqrt{1 - x^2}}\,dx = \arcsin x + C$ (minus under root, $(-1, 1)$); (3) $\int \frac{1}{\sqrt{1 + x^2}}\,dx = \log\bigl(x + \sqrt{1 + x^2}\bigr) + C$ (plus under root, $\mathbb{R}$, no absolute value bars needed because $x + \sqrt{1+x^2} > 0$ everywhere!).</p>
          <p><strong>Official Week 4 Seminar 2 (Slide 3/4 — "Use hyperbolic structure and symmetry"):</strong> Pair one hyperbolic task from Exercise 11.11 (Parts 1, 3–4: proving $\cosh^2 x - \sinh^2 x = 1$ and $\cosh x > 0$, basic hyperbolic primitives and $\int_0^1 \cosh x\,dx$, or deriving $\int \frac{1}{\sqrt{1+x^2}}\,dx = \log\bigl(x + \sqrt{1+x^2}\bigr) + C$ with positivity justified for $x < 0$ too) with one parity or domain diagnosis from Exercise 11.15 (Parts 1–4).</p>`,
          noteZh: String.raw`<p><strong>三大二次分母原函数对比记忆：</strong> 切勿把三兄弟串台：① 无根号 $\int \frac{1}{1 + x^2}\,dx = \arctan x + C$（全实轴 $\mathbb{R}$）；② 根号内减号 $\int \frac{1}{\sqrt{1 - x^2}}\,dx = \arcsin x + C$（开区间 $(-1, 1)$）；③ 根号内加号 $\int \frac{1}{\sqrt{1 + x^2}}\,dx = \log\bigl(x + \sqrt{1 + x^2}\bigr) + C$（全实轴 $\mathbb{R}$，且因真数恒正无需加绝对值！）。</p>
          <p><strong>官方 Week 4 Seminar 2（第 3/4 页 —— “Use hyperbolic structure and symmetry”）：</strong> 课堂研讨要求将 1 道双曲任务（习题 11.11 第 1、3–4 问：指数定义证 $\cosh^2 x - \sinh^2 x = 1$ 与 $\cosh x > 0$、基本双曲原函数与 $\int_0^1 \cosh x\,dx$，或用 $x = \sinh t$ 导出 $\log\bigl(x + \sqrt{1+x^2}\bigr) + C$ 并证负 $x$ 时真数恒正）与 1 道奇偶或定义域诊断题（习题 11.15 第 1–4 问）配对完成。</p>`,
          proofEn: String.raw`<p><strong>Proof of Positivity of $x + \sqrt{1 + x^2}$ for All $x \in \mathbb{R}$, Exact Bijection Inversion &amp; Chain-Rule Verification (Notes pp. 125–126):</strong></p>
          <ol>
            <li><strong>Order proof of positivity (including $x < 0$):</strong> Fix any $x \in \mathbb{R}$ and put $s := \sqrt{1 + x^2} \ge 1$. Since $1 + x^2 > x^2 \ge 0$ and the square root function is strictly increasing on $[0, \infty)$, we have $s = \sqrt{1 + x^2} > \sqrt{x^2} = |x|$. When $x \ge 0$, $x + s \ge 1 > 0$ immediately; when $x < 0$, $|x| = -x$, so $s > -x \implies x + s > 0$.</li>
            <li><strong>Conjugate algebraic proof &amp; exact inverse of $\sinh$ (Notes p. 125):</strong> Notice the difference-of-squares identity
            $$(s + x)(s - x) = s^2 - x^2 = (1 + x^2) - x^2 = 1.$$
            Thus $x + s = \frac{1}{s - x}$: even when $x < 0$ is very negative (e.g. $x = -100$), $s - x = \sqrt{1 + x^2} + |x| > 0$ is large and positive, so $x + s = \frac{1}{\sqrt{1+x^2} - x} > 0$ stays strictly positive! Moreover, for any $x \in \mathbb{R}$, setting $t := \log(x + s)$ gives $e^t = x + s$ and $e^{-t} = \frac{1}{x + s} = s - x$, whence
            $$\sinh t = \frac{e^t - e^{-t}}{2} = \frac{(x + s) - (s - x)}{2} = x, \qquad \cosh t = \frac{e^t + e^{-t}}{2} = \frac{(x + s) + (s - x)}{2} = s = \sqrt{1 + x^2},$$
            confirming algebraically that $t = \log(x + \sqrt{1 + x^2})$ is the unique real preimage of $x$ under $\sinh$.</li>
            <li><strong>Direct Chain-Rule differentiation check of Equation (11.3) on $\mathbb{R}$:</strong> Since $s(x) = (1 + x^2)^{1/2}$ is differentiable on $\mathbb{R}$ with $s'(x) = \frac{1}{2}(1 + x^2)^{-1/2}(2x) = \frac{x}{s}$ and $x + s(x) > 0$ everywhere, the Chain Rule yields
            $$\frac{d}{dx}\log\bigl(x + \sqrt{1 + x^2}\bigr) = \frac{1 + s'(x)}{x + s(x)} = \frac{1 + \dfrac{x}{s}}{x + s} = \frac{\dfrac{s + x}{s}}{x + s} = \frac{1}{s} = \frac{1}{\sqrt{1 + x^2}}. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>真数 $x + \sqrt{1 + x^2}$ 全实轴严格正性的双重证明、双曲反解验证与链式法则求导验算（讲义 pp. 125–126）：</strong></p>
          <ol>
            <li><strong>不等式法证明真数恒正（重点核验 $x < 0$）：</strong> 任取 $x \in \mathbb{R}$，记 $s := \sqrt{1 + x^2} \ge 1$。由 $1 + x^2 > x^2 \ge 0$ 及算术平方根在 $[0, \infty)$ 上的严格递增性，得 $s = \sqrt{1 + x^2} > \sqrt{x^2} = |x|$。当 $x \ge 0$ 时显然 $x + s \ge 1 > 0$；当 $x < 0$ 时 $|x| = -x$，故 $s > -x \implies x + s > 0$！</li>
            <li><strong>共轭平方差代数证法与双射反解验证（讲义 p. 125）：</strong> 考察乘积恒等式
            $$(s + x)(s - x) = s^2 - x^2 = (1 + x^2) - x^2 = 1.$$
            由此立得 $x + s = \frac{1}{s - x}$：即便 $x < 0$ 绝对值极大（如 $x = -100$），分母 $s - x = \sqrt{1 + x^2} + |x| > 0$ 也是正实数，故其倒数 $x + \sqrt{1 + x^2} > 0$ 依然严格为正！进而对任意 $x \in \mathbb{R}$ 令 $t := \log(x + s)$，则 $e^t = x + s$ 且 $e^{-t} = \frac{1}{x + s} = s - x$，代回定义即得：
            $$\sinh t = \frac{(x + s) - (s - x)}{2} = x, \qquad \cosh t = \frac{(x + s) + (s - x)}{2} = s = \sqrt{1 + x^2},$$
            从纯代数角度严格证毕 $t = \log\bigl(x + \sqrt{1 + x^2}\bigr)$ 恰为 $x = \sinh t$ 在 $\mathbb{R}$ 上的唯一实数解。</li>
            <li><strong>式 (11.3) 的链式法则直接求导验算：</strong> 记 $s(x) = (1 + x^2)^{1/2}$，在 $\mathbb{R}$ 上求导得 $s'(x) = \frac{2x}{2\sqrt{1+x^2}} = \frac{x}{s}$。因 $x + s > 0$ 处处成立，由链式法则得：
            $$\frac{d}{dx}\log\bigl(x + \sqrt{1 + x^2}\bigr) = \frac{1 + s'}{x + s} = \frac{1 + \dfrac{x}{s}}{x + s} = \frac{\dfrac{s + x}{s}}{x + s} = \frac{1}{s} = \frac{1}{\sqrt{1 + x^2}}. \quad \square$$</li>
          </ol>`
        }
      ]
    },
    {
      id: "11.4",
      titleEn: "11.4 Symmetric Domains, Parity and Integral Symmetry",
      titleZh: "11.4 对称定义域、奇偶函数与定积分对称性",
      intuition: {
        en: String.raw`<p>Picture a definite integral over a balanced interval $[-a, a]$ centred at zero. For an <strong>odd</strong> function ($f(-x) = -f(x)$), rotating the right-hand region on $[0, a]$ by $180^\circ$ around the origin produces the exact opposite signed area on $[-a, 0]$, so the two halves cancel to zero; for an <strong>even</strong> function ($f(-x) = f(x)$), reflecting across the vertical axis duplicates $[0, a]$ onto $[-a, 0]$, doubling the half-interval integral.</p>
        <p>Two sharp analytical questions immediately arise. First, Theorem 10.2 ($x = -u$) requires $f$ to be <em>continuous</em>, yet what if $f$ has jumps (like $\operatorname{sgn}(x)$) and is merely Riemann integrable on $[-a, a]$? Second, if someone claims $\int_{-1}^1 \frac{1}{x}\,dx = 0$ because $\frac{1}{x}$ is odd, where exactly does that argument collapse?</p>`,
        zh: String.raw`<p>在以原点为中心的对称区间 $[-a, a]$ 上考察有向面积：<strong>奇函数</strong>（$f(-x) = -f(x)$）的图像关于原点呈 $180^\circ$ 中心对称，右半段 $[0, a]$ 上的正负面积与左半段 $[-a, 0]$ 正好一正一负精确抵消为 $0$；<strong>偶函数</strong>（$f(-x) = f(x)$）的图像关于纵轴镜面对称，左右两半面积完全相等，总积分恰为右半段的两倍。</p>
        <p>把几何直觉升华为严格分析时，有两个灵魂追问值得先思考：第一，第 10 章换元定理 10.2（令 $x = -u$）要求 $f$ <strong>连续</strong>，如果 $f$ 带有跳跃间断点（如符号函数 $\operatorname{sgn}(x)$）、仅仅在 $[-a, a]$ 上黎曼可积，对称性还成立吗？第二，若有人声称“因为 $\frac{1}{x}$ 是奇函数，所以 $\int_{-1}^1 \frac{1}{x}\,dx = 0$”，这一推理究竟错在了哪一步？</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Definition 11.12 (Symmetric Domains & Parity) & Proposition 11.13 (Integral Symmetry via Darboux Sums, pp. 126–127)",
          labelZh: "定义 11.12（对称域与奇偶函数）与命题 11.13（仅假设黎曼可积的达布反射积分对称性，讲义 pp. 126–127）",
          contentEn: String.raw`<p><strong>Definition 11.12 (Symmetric Domains and Parity, Notes p. 126):</strong> A subset $D \subseteq \mathbb{R}$ is <strong>symmetric about zero</strong> (关于原点对称的定义域) if $x \in D \implies -x \in D$ (e.g. $\mathbb{R}$, $[-a, a]$, $\mathbb{R} \setminus \{0\}$, whereas $[-1, 2]$ is <em>not</em> symmetric). A function $f : D \to \mathbb{R}$ on a symmetric domain $D$ is:</p>
          <ul>
            <li><strong>even</strong> (偶函数) if $f(-x) = f(x)$ for every $x \in D$;</li>
            <li><strong>odd</strong> (奇函数) if $f(-x) = -f(x)$ for every $x \in D$.</li>
          </ul>
          <p><strong>Key Structural Facts &amp; Lecture Notes Classifications (pp. 126–127):</strong></p>
          <ul>
            <li><em>Value of an odd function at $0$:</em> If $0 \in D$ and $f$ is odd, then $f(0) = f(-0) = -f(0) \implies 2f(0) = 0 \implies f(0) = 0$. (If $0 \notin D$, as for $1/x$ on $\mathbb{R} \setminus \{0\}$, $f$ can still be odd without being defined at $0$.)</li>
            <li><em>Unique function that is both even and odd:</em> If $f(-x) = f(x)$ and $f(-x) = -f(x)$ for all $x \in D$, then $2f(x) = 0 \implies f(x) = 0$ for all $x \in D$; thus the zero function $0$ is the <strong>unique</strong> function on $D$ that is both even and odd.</li>
            <li><strong>Standard benchmarks:</strong> <em>Even:</em> $x^2, -x^2, \cos x, \cosh x, |x|$. <em>Odd:</em> $x, x^3, \sin x, \sinh x, \tanh x, \operatorname{sgn}(x)$. <em>Neither:</em> $e^x, x^3 + x^2$. <em>Product rules:</em> $\text{even}\times\text{even} = \text{even}$, $\text{odd}\times\text{odd} = \text{even}$, $\text{even}\times\text{odd} = \text{odd}$.</li>
          </ul>
          <p><strong>Proposition 11.13 (Symmetry of Definite Integrals, Notes p. 127):</strong> Let $a > 0$ and let $f \in \mathcal{R}([-a, a])$ be <strong>Riemann integrable</strong> on $[-a, a]$ (continuity is <em>not</em> required!). Then:</p>
          $$\text{if } f \text{ is even: }\int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx; \qquad \text{if } f \text{ is odd: }\int_{-a}^a f(x)\,dx = 0.$$`,
          contentZh: String.raw`<p><strong>定义 11.12（对称定义域与奇偶性，讲义 p. 126）：</strong> 若集合 $D \subseteq \mathbb{R}$ 满足 $x \in D \implies -x \in D$，则称 $D$ <strong>关于原点对称（symmetric about zero）</strong>（如 $\mathbb{R}$、$[-a, a]$、$\mathbb{R}\setminus\{0\}$；而 $[-1, 2]$ 不对称）。设 $f : D \to \mathbb{R}$ 定义在对称域 $D$ 上：</p>
          <ul>
            <li>若对一切 $x \in D$ 有 $f(-x) = f(x)$，称 $f$ 为<strong>偶函数（even function）</strong>；</li>
            <li>若对一切 $x \in D$ 有 $f(-x) = -f(x)$，称 $f$ 为<strong>奇函数（odd function）</strong>。</li>
          </ul>
          <p><strong>奇偶核心推论与讲义标准分类表（讲义 pp. 126–127）：</strong></p>
          <ul>
            <li><em>奇函数在原点取值：</em> 若 $0 \in D$ 且 $f$ 为奇函数，则 $f(0) = f(-0) = -f(0) \implies 2f(0) = 0 \implies f(0) = 0$（注意前提 $0 \in D$：如 $1/x$ 在 $\mathbb{R}\setminus\{0\}$ 上是奇函数，但在 $0$ 处无定义）。</li>
            <li><em>唯一既奇又偶的函数：</em> 若对一切 $x \in D$ 同时有 $f(-x) = f(x)$ 与 $f(-x) = -f(x)$，相加得 $2f(x) = 0 \implies f(x) = 0$，故恒零函数 $0$ 是对称域 $D$ 上<strong>唯一</strong>既奇又偶的函数。</li>
            <li><strong>常见函数归类：</strong> <em>偶函数：</em> $x^2, -x^2, \cos x, \cosh x, |x|$；<em>奇函数：</em> $x, x^3, \sin x, \sinh x, \tanh x, \operatorname{sgn}(x)$；<em>非奇非偶：</em> $e^x, x^3 + x^2$。<em>乘积口诀：</em> 偶$\times$偶$=$偶，奇$\times$奇$=$偶，偶$\times$奇$=$奇。</li>
          </ul>
          <p><strong>命题 11.13（定积分对称性，讲义 p. 127）：</strong> 设 $a > 0$，且函数 $f$ 在闭区间 $[-a, a]$ 上<strong>黎曼可积</strong> $f \in \mathcal{R}([-a, a])$（注意：<em>仅需黎曼可积，不要求连续！</em>）。则：</p>
          $$\text{若 } f \text{ 为偶函数：}\int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx; \qquad \text{若 } f \text{ 为奇函数：}\int_{-a}^a f(x)\,dx = 0.$$`,
          noteEn: String.raw`<p><strong>Why Prove Proposition 11.13 via Darboux Sums Instead of Theorem 10.2?</strong> Substitution Theorem 10.2 ($x = -u$) assumes $f$ is <em>continuous</em>! Proving reflection directly via Darboux partitions $P \leftrightarrow P^*$ establishes Proposition 11.13 under the weaker, optimal hypothesis $f \in \mathcal{R}([-a, a])$, covering discontinuous integrable functions such as $\int_{-1}^1 \operatorname{sgn}(x)\,dx = 0$.</p>`,
          noteZh: String.raw`<p><strong>为什么讲义不用换元定理 10.2、而要用反射分割达布和来证命题 11.13？</strong> 因为定理 10.2（令 $x = -u$）要求被积函数 $f$ <strong>连续</strong>！直接用反射分割 $P \leftrightarrow P^*$ 的达布上下和相等作证，能把前提放宽到最自然的 $f \in \mathcal{R}([-a, a])$，从而对跳跃间断的奇函数（如 $\int_{-1}^1 \operatorname{sgn}(x)\,dx = 0$）依然严丝合缝适用。</p>`,
          proofEn: String.raw`<p><strong>Complete Proof of Proposition 11.13 via Reflected Partitions &amp; Darboux Sums (Lecture Notes p. 127):</strong></p>
          <ol>
            <li><strong>Splitting $[-a, a]$ &amp; defining the reflected function:</strong> Since $f \in \mathcal{R}([-a, a])$, Theorem 8.13 (subinterval inheritance and additivity) ensures $f$ is bounded and Riemann integrable on both $[-a, 0]$ and $[0, a]$, with $\int_{-a}^a f(x)\,dx = \int_{-a}^0 f(x)\,dx + \int_0^a f(x)\,dx$. Define $h : [0, a] \to \mathbb{R}$ by $h(u) := f(-u)$ for $u \in [0, a]$ (which is bounded since $f$ is bounded).</li>
            <li><strong>Bijection between partitions $P$ of $[0, a]$ and $P^*$ of $[-a, 0]$:</strong> Given any partition $P = \{0 = u_0 < u_1 < \dots < u_n = a\}$ of $[0, a]$ ($n \in \mathbb{Z}_+$), reversing signs reverses inequalities, so
            $$P^* := \{-a = -u_n < -u_{n-1} < \dots < -u_1 < -u_0 = 0\}$$
            is a valid partition of $[-a, 0]$. Moreover, $P \mapsto P^*$ is a bijection between all partitions of $[0, a]$ and all partitions of $[-a, 0]$.</li>
            <li><strong>Matching Darboux sums $L(h, P) = L(f, P^*)$ and $U(h, P) = U(f, P^*)$:</strong> For each $i \in \{1, \dots, n\}$, the subinterval $[u_{i-1}, u_i]$ of $P$ corresponds to $[-u_i, -u_{i-1}]$ of $P^*$, which has the exact same length $(-u_{i-1}) - (-u_i) = u_i - u_{i-1} = \Delta u_i$. As $u$ runs over $[u_{i-1}, u_i]$, $x = -u$ runs over $[-u_i, -u_{i-1}]$, so $\{h(u) : u \in [u_{i-1}, u_i]\} = \{f(x) : x \in [-u_i, -u_{i-1}]\}$. Hence their infima and suprema match term-by-term, giving
            $$L(h, P) = \sum_{i=1}^n \Bigl(\inf_{[u_{i-1}, u_i]} h\Bigr)\Delta u_i = \sum_{i=1}^n \Bigl(\inf_{[-u_i, -u_{i-1}]} f\Bigr)\Delta u_i = L(f, P^*), \qquad U(h, P) = U(f, P^*).$$</li>
            <li><strong>Integrability of $h$ &amp; parity conclusions:</strong> Taking the supremum of $L(h, P)$ and infimum of $U(h, P)$ over all partitions $P$ of $[0, a]$ (and using the bijection $P \leftrightarrow P^*$ plus $f \in \mathcal{R}([-a, 0])$) yields
            $$\underline{\int_0^a} h = \sup_P L(h, P) = \sup_{P^*} L(f, P^*) = \int_{-a}^0 f(x)\,dx = \inf_{P^*} U(f, P^*) = \inf_P U(h, P) = \overline{\int_0^a} h.$$
            Thus $h \in \mathcal{R}([0, a])$ and $\int_{-a}^0 f(x)\,dx = \int_0^a f(-u)\,du$. Substituting this into $\int_{-a}^a f = \int_{-a}^0 f + \int_0^a f$ gives $\int_{-a}^a f(x)\,dx = \int_0^a f(-x)\,dx + \int_0^a f(x)\,dx$, which equals $2\int_0^a f(x)\,dx$ if $f(-x) = f(x)$ (even) and $0$ if $f(-x) = -f(x)$ (odd). <em>(Remark: When $f$ happens to be continuous, Theorem 10.2 with $x = -u$, $dx = -du$ gives $\int_{-a}^0 f(x)\,dx = \int_a^0 f(-u)(-du) = \int_0^a f(-u)\,du$ immediately.)</em> $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 11.13 完整证明 —— 反射分割双射与达布上下和相等法（讲义 p. 127）：</strong></p>
          <ol>
            <li><strong>拆分对称区间并构造反射函数：</strong> 因 $f \in \mathcal{R}([-a, a])$，由定理 8.13（子区间可积性与可加性）知 $f$ 有界，且在 $[-a, 0]$ 与 $[0, a]$ 上均黎曼可积，$\int_{-a}^a f(x)\,dx = \int_{-a}^0 f(x)\,dx + \int_0^a f(x)\,dx$。在 $[0, a]$ 上定义反射函数 $h(u) := f(-u)$（有界）。</li>
            <li><strong>建立 $[0, a]$ 分割 $P$ 与 $[-a, 0]$ 分割 $P^*$ 之间的双射：</strong> 任取 $[0, a]$ 的一个分割 $P = \{0 = u_0 < u_1 < \dots < u_n = a\}$（$n \in \mathbb{Z}_+$），取相反数翻转不等号后，
            $$P^* := \{-a = -u_n < -u_{n-1} < \dots < -u_1 < -u_0 = 0\}$$
            恰构成 $[-a, 0]$ 的一个分割，且映射 $P \mapsto P^*$ 是 $[0, a]$ 全体分割与 $[-a, 0]$ 全体分割之间的一一对应（双射）。</li>
            <li><strong>证明达布上下和逐项相等 $L(h, P) = L(f, P^*),\ U(h, P) = U(f, P^*)$：</strong> 对每个 $1 \le i \le n$，$P$ 的子区间 $[u_{i-1}, u_i]$ 对应 $P^*$ 的子区间 $[-u_i, -u_{i-1}]$，两者长度完全相等：$(-u_{i-1}) - (-u_i) = u_i - u_{i-1} = \Delta u_i$；且当 $u$ 遍历 $[u_{i-1}, u_i]$ 时，$x = -u$ 恰好遍历 $[-u_i, -u_{i-1}]$，故值集完全相同 $\{h(u) : u \in [u_{i-1}, u_i]\} = \{f(x) : x \in [-u_i, -u_{i-1}]\}$，从而下确界 $\inf$ 与上确界 $\sup$ 逐项相等：
            $$L(h, P) = \sum_{i=1}^n \Bigl(\inf_{[u_{i-1}, u_i]} h\Bigr)\Delta u_i = \sum_{i=1}^n \Bigl(\inf_{[-u_i, -u_{i-1}]} f\Bigr)\Delta u_i = L(f, P^*), \qquad U(h, P) = U(f, P^*).$$</li>
            <li><strong>导出反射积分恒等式并按奇偶收尾：</strong> 对 $[0, a]$ 的一切分割 $P$ 分别取上确界与下确界（利用双射 $P \leftrightarrow P^*$ 及 $f \in \mathcal{R}([-a, 0])$），得：
            $$\underline{\int_0^a} h = \sup_P L(h, P) = \sup_{P^*} L(f, P^*) = \int_{-a}^0 f(x)\,dx = \inf_{P^*} U(f, P^*) = \inf_P U(h, P) = \overline{\int_0^a} h.$$
            故 $h \in \mathcal{R}([0, a])$ 且 $\int_{-a}^0 f(x)\,dx = \int_0^a f(-u)\,du$。代回区间可加性得 $\int_{-a}^a f(x)\,dx = \int_0^a f(-x)\,dx + \int_0^a f(x)\,dx$：当 $f$ 为偶函数（$f(-x)=f(x)$）时等于 $2\int_0^a f(x)\,dx$；当 $f$ 为奇函数（$f(-x)=-f(x)$）时等于 $0$。<em>（注：若额外假设 $f$ 连续，则令 $x = -u,\ dx = -du$ 套定理 10.2 亦可一行得出 $\int_{-a}^0 f(x)\,dx = \int_a^0 f(-u)(-du) = \int_0^a f(-u)\,du$。）</em> $\square$</li>
          </ol>`
        },
        {
          type: "warning",
          labelEn: "Example 11.14 (Splitting Mixed Parity) & Two Fatal Symmetry Traps — Divergent Improper Integrals & Asymmetric Bounds (p. 128)",
          labelZh: "例 11.14（奇偶拆项法）与两大对称误用红线 —— 发散反常积分与非对称区间（讲义 p. 128）",
          contentEn: String.raw`<ul>
            <li><strong>Example 11.14 — Splitting an Odd and an Even Part (Notes p. 128):</strong> Although $x^3 + x^2$ is <em>neither</em> even nor odd on $[-2, 2]$, linearity (Theorem 8.13) splits it into a continuous odd term $x^3$ and a continuous even term $x^2$, so Proposition 11.13 applies to each piece:
            $$\int_{-2}^2 (x^3 + x^2)\,dx = \int_{-2}^2 x^3\,dx + \int_{-2}^2 x^2\,dx = 0 + 2\int_0^2 x^2\,dx = 2\left[\frac{x^3}{3}\right]_0^2 = \frac{16}{3}.$$
            More generally, <em>every</em> function $f$ on $[-a, a]$ splits into its even part $f_{\text{even}}(x) = \frac{f(x) + f(-x)}{2}$ plus its odd part $f_{\text{odd}}(x) = \frac{f(x) - f(-x)}{2}$, reducing $\int_{-a}^a f(x)\,dx = 2\int_0^a f_{\text{even}}(x)\,dx$ whenever $f \in \mathcal{R}([-a, a])$.</li>
            <li><strong>Trap 1 — Oddness NEVER Makes a Divergent Improper Integral Zero (Notes p. 128):</strong>
              <ul>
                <li><em>Interior singularity $\int_{-1}^1 \frac{1}{x}\,dx$:</em> Even though $\frac{1}{x}$ is odd on $\mathbb{R} \setminus \{0\}$, it is undefined and unbounded at $0 \in [-1, 1]$, violating $f \in \mathcal{R}([-1, 1])$! By Chapter 9 (Definition 9.17), both half-intervals must converge independently, yet $\lim_{\varepsilon\to 0^+}\int_{-1}^{-\varepsilon}\frac{1}{x}\,dx = \lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty$ and $\lim_{\varepsilon\to 0^+}\int_\varepsilon^1\frac{1}{x}\,dx = \lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty$. Thus $\int_{-1}^1 \frac{1}{x}\,dx$ <strong>diverges</strong>—it is <em>never</em> $0$!</li>
                <li><em>Unbounded domain $\int_{-\infty}^\infty x\,dx$:</em> Even though every symmetric truncation $\int_{-R}^R x\,dx = 0$ vanishes ($R > 0$), Definition 9.13 requires $\int_{-\infty}^0 x\,dx$ and $\int_0^\infty x\,dx$ to converge separately; since $\lim_{R\to\infty}\int_0^R x\,dx = \lim_{R\to\infty}\frac{R^2}{2} = +\infty$, $\int_{-\infty}^\infty x\,dx$ <strong>diverges</strong>! (Oddness gives $0$ on $(-\infty, \infty)$ <em>only after</em> you prove $\int_0^\infty f(x)\,dx$ converges finitely, as for $x e^{-x^2}$.)</li>
              </ul>
            </li>
            <li><strong>Trap 2 — Evenness NEVER Doubles an Integral Over Asymmetric Bounds:</strong> Proposition 11.13 requires symmetric limits $[-a, a]$. On $[-1, 2]$ with the continuous even function $f(x) = x^2$, $\int_{-1}^2 x^2\,dx = \bigl[\frac{x^3}{3}\bigr]_{-1}^2 = \frac{8 - (-1)}{3} = 3$, whereas $2\int_0^2 x^2\,dx = \frac{16}{3} \neq 3$!</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>例 11.14 —— 线性拆离奇部与偶部（讲义 p. 128）：</strong> 尽管 $x^3 + x^2$ 整体既非奇函数也非偶函数，但在对称区间 $[-2, 2]$ 上用线性性质（定理 8.13）拆成奇函数 $x^3$ 与偶函数 $x^2$ 后，对两项分别调用命题 11.13 立得：
            $$\int_{-2}^2 (x^3 + x^2)\,dx = \int_{-2}^2 x^3\,dx + \int_{-2}^2 x^2\,dx = 0 + 2\int_0^2 x^2\,dx = 2\left[\frac{x^3}{3}\right]_0^2 = \frac{16}{3}.$$
            更一般地，$[-a, a]$ 上任意可积函数均可唯一分解为偶部 $f_{\text{even}}(x) = \frac{f(x)+f(-x)}{2}$ 与奇部 $f_{\text{odd}}(x) = \frac{f(x)-f(-x)}{2}$ 之和，奇部积分恒归零，故 $\int_{-a}^a f(x)\,dx = 2\int_0^a \frac{f(x)+f(-x)}{2}\,dx$！</li>
            <li><strong>红线一 —— 奇偶性绝不能把发散反常积分“抵消”成 $0$（讲义 p. 128）：</strong>
              <ul>
                <li><em>跨内部奇点 $\int_{-1}^1 \frac{1}{x}\,dx$：</em> 尽管 $\frac{1}{x}$ 在 $\mathbb{R}\setminus\{0\}$ 上是奇函数，但它在 $x = 0$ 无定义且无界，根本不满足命题 11.13 的可积前提 $f \in \mathcal{R}([-1, 1])$！按第 9 章定义 9.17，左右两段必须各自独立收敛，然而 $\lim_{\varepsilon\to 0^+}\int_{-1}^{-\varepsilon}\frac{1}{x}\,dx = \lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty$，$\lim_{\varepsilon\to 0^+}\int_\varepsilon^1\frac{1}{x}\,dx = \lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty$，故 $\int_{-1}^1 \frac{1}{x}\,dx$ <strong>发散</strong>，绝不等于 $0$！</li>
                <li><em>无穷区间 $\int_{-\infty}^\infty x\,dx$：</em> 尽管对每个有限 $R > 0$ 都有对称截断 $\int_{-R}^R x\,dx = 0$，但按定义 9.13 必须 $\int_{-\infty}^0 x\,dx$ 与 $\int_0^\infty x\,dx$ 分别收敛；因 $\lim_{R\to\infty}\int_0^R x\,dx = +\infty$，故 $\int_{-\infty}^\infty x\,dx$ <strong>发散</strong>！（只有先证出半轴反常积分 $\int_0^\infty f$ 收敛，如 $x e^{-x^2}$，奇函数全轴积分才等于 $0$。）</li>
              </ul>
            </li>
            <li><strong>红线二 —— 非对称区间严禁套用偶函数两倍公式：</strong> 命题 11.13 要求积分限形如 $[-a, a]$。若上下限不对称（如 $[-1, 2]$），哪怕对连续偶函数 $f(x) = x^2$，也有 $\int_{-1}^2 x^2\,dx = \bigl[\frac{x^3}{3}\bigr]_{-1}^2 = 3 \neq \frac{16}{3} = 2\int_0^2 x^2\,dx$！</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Common Error $\to$ Why It's Wrong $\to$ Correct Writing (Pre-Symmetry Two-Point Check):</strong> Writing "$\int_{-1}^1 \frac{\tan x}{x^2}\,dx = 0$ by oddness" fails because $\frac{\tan x}{x^2} \sim \frac{1}{x}$ blows up at $x = 0$. Before writing $= 0$ or $= 2\int_0^a$ by Proposition 11.13, always state two checks in one sentence: (1) the interval $[-a, a]$ is symmetric about $0$, and (2) $f$ is continuous (or bounded and Riemann integrable) on $[-a, a]$.</p>
          <p><strong>Official Week 4 Seminar 2 (Slide 3/4 — Protecting the $1/x$ Warning):</strong> Exercise 11.15 (Parts 1–4) pairs with Exercise 11.11 (Parts 1, 3–4) so every student works through one hyperbolic task and one parity or domain diagnosis. Seminar 2 explicitly warns: <em>protect the $1/x$ divergence warning whenever symmetry is applied mechanically</em>—never cancel an odd integrand across an interior pole to $0$.</p>`,
          noteZh: String.raw`<p><strong>常见错误 $\to$ 为什么错 $\to$ 正确写法（用奇偶性前必写两句核验）：</strong> 考场上直接写“由奇函数知 $\int_{-1}^1 \frac{\tan x}{x^2}\,dx = 0$”会全扣，因为在 $x = 0$ 处 $\frac{\tan x}{x^2} \sim \frac{1}{x}$ 无界发散！正确答题规范：每次调用命题 11.13 前，先用一句话写明 ① 积分区间 $[-a, a]$ 关于原点对称；② 被积函数在闭区间 $[-a, a]$ 上连续（或有界黎曼可积），无奇点。</p>
          <p><strong>官方 Week 4 Seminar 2（第 3/4 页 —— 死守 $1/x$ 发散警示）：</strong> 习题 11.15（第 1–4 问）与习题 11.11（第 1、3–4 问）配对研讨，确保兼顾一道双曲任务与一道奇偶或定义域诊断。研讨单特别叮嘱：<em>只要出现机械套用对称性的倾向，就必须坚决守住 $1/x$ 发散红线</em>——切勿把跨内部奇点的奇函数积分错写成 $0$。</p>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-11-5",
      sourceEn: "Lecture Notes Exercise 11.5 (Trigonometric powers and products, p. 122 / PDF p. 128 — Parts 1–7 · Week 4 Seminar 2 Slide 2/4: Parts 1–3 Core & Parts 6–7 Further Practice)",
      sourceZh: "讲义习题 11.5（三角函数幂次与乘积积分、双重降幂与正割原函数推导，第 122 页 / PDF p. 128 —— 第 1–7 问全解 · Week 4 Seminar 2 第 2/4 页：第 1–3 问核心 + 第 6–7 问进阶练习）",
      questionEn: String.raw`<p>Explain your choice of substitution or identity before each calculation.</p>
      <ol>
        <li>Find $\int \sin^3 x \cos^2 x\,dx$, including the sign of the differential.</li>
        <li>Evaluate $\int_0^{\pi/2} \sin^2 x\,dx$ and $\int_0^{\pi/2} \cos^2 x\,dx$ by power reduction.</li>
        <li>Find $\int \tan x \sec^2 x\,dx$ and $\int \tan^3 x \sec^2 x\,dx$, stating the intervals on which the formulae apply.</li>
        <li>Find $\int \sin^2(2x)\,dx$. Derive the needed power reduction by replacing $x$ with $2x$ in (11.1).</li>
        <li>Use the supplied identity $\sin(2x)\cos x = (\sin(3x) + \sin x)/2$ to find $\int \sin(2x)\cos x\,dx$.</li>
        <li>Find $\int \cos^4 x\,dx$ by applying (11.1) twice: first to $\cos^2 x$, and then to the resulting $\cos^2(2x)$.</li>
        <li>Show that $(\sec x)' = \sec x \tan x$ where $\cos x \neq 0$. Then find $\int \sec x\,dx$ by multiplying the integrand by $(\sec x + \tan x)/(\sec x + \tan x)$ and identifying a derivative factor. State an interval on which your formula applies.</li>
      </ol>`,
      questionZh: String.raw`<p>每次计算前请先说明所选换元或三角恒等式的理由。</p>
      <ol>
        <li>求 $\int \sin^3 x \cos^2 x\,dx$，明确写出微分的正负号。</li>
        <li>利用降幂公式计算 $\int_0^{\pi/2} \sin^2 x\,dx$ 与 $\int_0^{\pi/2} \cos^2 x\,dx$。</li>
        <li>求 $\int \tan x \sec^2 x\,dx$ 与 $\int \tan^3 x \sec^2 x\,dx$，并指明公式适用的开区间。</li>
        <li>将式 (11.1) 中的 $x$ 替换为 $2x$ 导出所需降幂公式，进而求 $\int \sin^2(2x)\,dx$。</li>
        <li>利用题目给出的积化和差恒等式 $\sin(2x)\cos x = (\sin(3x) + \sin x)/2$ 求 $\int \sin(2x)\cos x\,dx$。</li>
        <li>连续两次应用式 (11.1)（先对 $\cos^2 x$，再对展开后出现的 $\cos^2(2x)$）求 $\int \cos^4 x\,dx$。</li>
        <li>证明当 $\cos x \neq 0$ 时 $(\sec x)' = \sec x \tan x$；再将被积函数乘以 $(\sec x + \tan x)/(\sec x + \tan x)$ 并识别导数因子以求 $\int \sec x\,dx$，最后指明公式适用的一个区间。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 2 Slide 2/4 — "Choose an identity or branch"):</strong> Explain the first move before calculating—peeling off one odd factor for $du$ (Part 1), linearising even powers via Equation (11.1) (Part 2; applied twice in Further Practice Part 6), or spotting $(\tan x)' = \sec^2 x$ (Part 3) and $(\sec x + \tan x)' = \sec x\tan x + \sec^2 x$ (Further Practice Part 7).</p>
      <ol>
        <li><strong>Odd sine power ($u = \cos x$):</strong> Because $\sin x$ has odd degree $3$, peel off one $\sin x$ factor, rewrite $\sin^2 x = 1 - \cos^2 x$, and set $u = \cos x$ so $du = -\sin x\,dx$ (carrying the minus sign!):
        $$\int \sin^3 x \cos^2 x\,dx = \int (1 - \cos^2 x)\cos^2 x \sin x\,dx = -\int (1 - u^2)u^2\,du = \int (u^4 - u^2)\,du = \frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C.$$</li>
        <li><strong>Even squares via Equation (11.1):</strong> Since both integrands are even powers without derivative factors, apply $\sin^2 x = \frac{1 - \cos(2x)}{2}$ and $\cos^2 x = \frac{1 + \cos(2x)}{2}$ on $[0, \pi/2]$:
        $$\int_0^{\pi/2} \sin^2 x\,dx = \frac{1}{2}\int_0^{\pi/2} \bigl(1 - \cos(2x)\bigr)\,dx = \left[\frac{x}{2} - \frac{\sin(2x)}{4}\right]_0^{\pi/2} = \frac{\pi}{4} - 0 = \frac{\pi}{4},$$
        $$\int_0^{\pi/2} \cos^2 x\,dx = \frac{1}{2}\int_0^{\pi/2} \bigl(1 + \cos(2x)\bigr)\,dx = \left[\frac{x}{2} + \frac{\sin(2x)}{4}\right]_0^{\pi/2} = \frac{\pi}{4} + 0 = \frac{\pi}{4}.$$</li>
        <li><strong>Tangent powers with $\sec^2 x\,dx$:</strong> Because $(\tan x)' = \sec^2 x$, set $u = \tan x$ ($du = \sec^2 x\,dx$). Both integrands are defined where $\cos x \neq 0$, so on any single open interval $\bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$ ($k \in \mathbb{Z}$):
        $$\int \tan x \sec^2 x\,dx = \int u\,du = \frac{\tan^2 x}{2} + C, \qquad \int \tan^3 x \sec^2 x\,dx = \int u^3\,du = \frac{\tan^4 x}{4} + C.$$</li>
        <li><strong>Scaled power reduction for $\sin^2(2x)$:</strong> Replacing $x$ by $2x$ in $\sin^2 x = \frac{1 - \cos(2x)}{2}$ gives $\sin^2(2x) = \frac{1 - \cos(4x)}{2}$, converting the square into a linear cosine of frequency $4$ on $\mathbb{R}$:
        $$\int \sin^2(2x)\,dx = \frac{1}{2}\int \bigl(1 - \cos(4x)\bigr)\,dx = \frac{x}{2} - \frac{\sin(4x)}{8} + C.$$</li>
        <li><strong>Product-to-sum linearisation:</strong> Replacing the product $\sin(2x)\cos x$ by the sum $\frac{1}{2}\bigl(\sin(3x) + \sin x\bigr)$ allows term-by-term integration on $\mathbb{R}$:
        $$\int \sin(2x)\cos x\,dx = \frac{1}{2}\int \bigl(\sin(3x) + \sin x\bigr)\,dx = \frac{1}{2}\left(-\frac{\cos(3x)}{3} - \cos x\right) + C = -\frac{\cos(3x)}{6} - \frac{\cos x}{2} + C.$$
        <em>(Note: Writing $\sin(2x) = 2\sin x\cos x$ gives $2\int \sin x\cos^2 x\,dx = -\frac{2}{3}\cos^3 x + \widetilde{C}$, which differs from $-\frac{\cos(3x)}{6} - \frac{\cos x}{2}$ by $0$ since $\cos(3x) = 4\cos^3 x - 3\cos x$!)</em></li>
        <li><strong>Double power reduction for $\cos^4 x$:</strong> First apply (11.1) to $\cos^2 x$:
        $$\cos^4 x = (\cos^2 x)^2 = \left(\frac{1 + \cos(2x)}{2}\right)^2 = \frac{1}{4}\bigl(1 + 2\cos(2x) + \cos^2(2x)\bigr).$$
        Next apply (11.1) with $x \mapsto 2x$, namely $\cos^2(2x) = \frac{1 + \cos(4x)}{2}$:
        $$\cos^4 x = \frac{1}{4}\left(1 + 2\cos(2x) + \frac{1 + \cos(4x)}{2}\right) = \frac{3}{8} + \frac{1}{2}\cos(2x) + \frac{1}{8}\cos(4x).$$
        Integrating on $\mathbb{R}$ gives $\int \cos^4 x\,dx = \frac{3x}{8} + \frac{\sin(2x)}{4} + \frac{\sin(4x)}{32} + C$.</li>
        <li><strong>Derivative &amp; primitive of $\sec x$:</strong> Where $\cos x \neq 0$, the Chain Rule on $\sec x = (\cos x)^{-1}$ gives $(\sec x)' = -(\cos x)^{-2}(-\sin x) = \frac{\sin x}{\cos^2 x} = \sec x \tan x$. On the open interval $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ (or any single interval $\bigl(-\frac{\pi}{2}+k\pi,\, \frac{\pi}{2}+k\pi\bigr)$), $\sec x + \tan x = \frac{1 + \sin x}{\cos x} \neq 0$ (since $1 + \sin x = 0 \implies \cos x = 0$). Multiplying top and bottom by $\sec x + \tan x$ reveals $u = \sec x + \tan x$ with $du = (\sec x \tan x + \sec^2 x)\,dx$:
        $$\int \sec x\,dx = \int \frac{\sec^2 x + \sec x \tan x}{\sec x + \tan x}\,dx = \int \frac{1}{u}\,du = \log|\sec x + \tan x| + C$$
        (on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, $\sec x + \tan x > 0$, so this also simplifies to $\log(\sec x + \tan x) + C$).</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 2 第 2/4 页 “Choose an identity or branch”）：</strong> 动笔计算前先讲清第一步思路——奇次幂拆一次因子凑微分（第 1 问），纯偶次幂套式 (11.1) 降幂（第 2 问；进阶练习第 6 问连续降幂两次），含正切正割则紧盯导数配对 $(\tan x)' = \sec^2 x$（第 3 问）与 $(\sec x + \tan x)' = \sec x\tan x + \sec^2 x$（进阶练习第 7 问）。</p>
      <ol>
        <li><strong>分离正弦奇次幂（令 $u = \cos x$）：</strong> 因 $\sin x$ 为 $3$ 次奇幂，拆出一个 $\sin x$ 并将 $\sin^2 x = 1 - \cos^2 x$ 代入，令 $u = \cos x$，注意微分带负号 $du = -\sin x\,dx$：
        $$\int \sin^3 x \cos^2 x\,dx = \int (1 - \cos^2 x)\cos^2 x \sin x\,dx = -\int (1 - u^2)u^2\,du = \int (u^4 - u^2)\,du = \frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C.$$</li>
        <li><strong>偶次平方降幂计算：</strong> 两题均为纯偶次幂，在 $[0, \pi/2]$ 上分别套用 $\sin^2 x = \frac{1 - \cos(2x)}{2}$ 与 $\cos^2 x = \frac{1 + \cos(2x)}{2}$：
        $$\int_0^{\pi/2} \sin^2 x\,dx = \frac{1}{2}\int_0^{\pi/2} \bigl(1 - \cos(2x)\bigr)\,dx = \left[\frac{x}{2} - \frac{\sin(2x)}{4}\right]_0^{\pi/2} = \frac{\pi}{4},$$
        $$\int_0^{\pi/2} \cos^2 x\,dx = \frac{1}{2}\int_0^{\pi/2} \bigl(1 + \cos(2x)\bigr)\,dx = \left[\frac{x}{2} + \frac{\sin(2x)}{4}\right]_0^{\pi/2} = \frac{\pi}{4}.$$</li>
        <li><strong>含 $\sec^2 x$ 导数因子的正切幂积分：</strong> 因 $(\tan x)' = \sec^2 x$，令 $u = \tan x\ (du = \sec^2 x\,dx)$。两公式在避开 $\cos x = 0$ 的任一单个开区间 $\bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$（$k \in \mathbb{Z}$）上适用：
        $$\int \tan x \sec^2 x\,dx = \int u\,du = \frac{\tan^2 x}{2} + C, \qquad \int \tan^3 x \sec^2 x\,dx = \int u^3\,du = \frac{\tan^4 x}{4} + C.$$</li>
        <li><strong>倍角代换降幂求 $\int \sin^2(2x)\,dx$：</strong> 将式 (11.1) $\sin^2 x = \frac{1 - \cos(2x)}{2}$ 中的 $x$ 换为 $2x$，得 $\sin^2(2x) = \frac{1 - \cos(4x)}{2}$，从而在 $\mathbb{R}$ 上积出：
        $$\int \sin^2(2x)\,dx = \frac{1}{2}\int \bigl(1 - \cos(4x)\bigr)\,dx = \frac{x}{2} - \frac{\sin(4x)}{8} + C.$$</li>
        <li><strong>积化和差逐项积分：</strong> 利用给定恒等式将乘积化为一次正弦之和，在 $\mathbb{R}$ 上直接积分：
        $$\int \sin(2x)\cos x\,dx = \frac{1}{2}\int \bigl(\sin(3x) + \sin x\bigr)\,dx = -\frac{\cos(3x)}{6} - \frac{\cos x}{2} + C.$$
        <em>（注：若改用 $\sin(2x) = 2\sin x\cos x$ 凑微分可得 $-\frac{2}{3}\cos^3 x + C$，由三倍角公式 $\cos(3x) = 4\cos^3 x - 3\cos x$ 知两式恒等！）</em></li>
        <li><strong>两次套用式 (11.1) 求 $\int \cos^4 x\,dx$：</strong> 第一次对 $\cos^2 x$ 降幂：
        $$\cos^4 x = (\cos^2 x)^2 = \left(\frac{1 + \cos(2x)}{2}\right)^2 = \frac{1}{4}\bigl(1 + 2\cos(2x) + \cos^2(2x)\bigr).$$
        第二次对 $\cos^2(2x)$ 套用 $\cos^2(2x) = \frac{1 + \cos(4x)}{2}$：
        $$\cos^4 x = \frac{1}{4}\left(1 + 2\cos(2x) + \frac{1 + \cos(4x)}{2}\right) = \frac{3}{8} + \frac{1}{2}\cos(2x) + \frac{1}{8}\cos(4x).$$
        在 $\mathbb{R}$ 上逐项积分得 $\int \cos^4 x\,dx = \frac{3x}{8} + \frac{\sin(2x)}{4} + \frac{\sin(4x)}{32} + C$。</li>
        <li><strong>推导 $(\sec x)'$ 与 $\int \sec x\,dx$：</strong> 当 $\cos x \neq 0$ 时，由链式法则 $\bigl((\cos x)^{-1}\bigr)' = -(\cos x)^{-2}(-\sin x) = \frac{\sin x}{\cos^2 x} = \sec x \tan x$。在开区间 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$（或任一单支 $\bigl(-\frac{\pi}{2}+k\pi,\, \frac{\pi}{2}+k\pi\bigr)$）上，$\sec x + \tan x = \frac{1 + \sin x}{\cos x} \neq 0$；同乘同除 $\sec x + \tan x$ 并令 $u = \sec x + \tan x$，分子恰为 $du = (\sec x \tan x + \sec^2 x)\,dx$：
        $$\int \sec x\,dx = \int \frac{\sec^2 x + \sec x \tan x}{\sec x + \tan x}\,dx = \int \frac{1}{u}\,du = \log|\sec x + \tan x| + C$$
        （在主开区间 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上因 $\sec x + \tan x > 0$，亦可去绝对值写为 $\log(\sec x + \tan x) + C$）。</li>
      </ol>`,
      keyPointEn: String.raw`Week 4 Seminar 2 Slide 2/4 checkpoint: explain the first move before calculating (Parts 1–3 core; Parts 6–7 further trigonometric practice), and use the Part 2 sanity check $\int_0^{\pi/2}\sin^2 x\,dx + \int_0^{\pi/2}\cos^2 x\,dx = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2} = \int_0^{\pi/2} 1\,dx$!`,
      keyPointZh: String.raw`Week 4 Seminar 2 第 2/4 页核查要点：动笔前先解释第一步思路（第 1–3 问为核心，第 6–7 问为进阶三角练习）；第 2 问黄金验算法为两式相加 $\frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2} = \int_0^{\pi/2}(\sin^2 x + \cos^2 x)\,dx$！`
    },
    {
      id: "mfc-lec-11-8",
      sourceEn: "Lecture Notes Exercise 11.8 (Radicals and branches, p. 123 / PDF p. 129 — Parts 1–4 · Week 4 Seminar 2 Slide 2/4 Reserve: Part 1 or 3)",
      sourceZh: "讲义习题 11.8（根式三角换元、主值开分支正性机制与端点瑕极限，第 123 页 / PDF p. 129 —— 第 1–4 问全解 · Week 4 Seminar 2 第 2/4 页 Reserve 备选：第 1 或 3 问）",
      questionEn: String.raw`<ol>
        <li>Recover $\int 1/\sqrt{1 - x^2}\,dx$ using $x = \sin t$. State the branch and explain each use of positivity.</li>
        <li>Find $\int \sqrt{1 - x^2}\,dx$ by the same substitution and power reduction. Check your answer by differentiation.</li>
        <li>Evaluate $\int_0^{1/2} 1/\sqrt{1 - x^2}\,dx$ using transformed bounds.</li>
        <li>Explain why $\sqrt{\cos^2 t} = \cos t$ fails on a branch where cosine is negative. Explain separately why the endpoint $x = 1$ requires an improper limit for the reciprocal radical.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>使用换元 $x = \sin t$ 重新导出 $\int 1/\sqrt{1 - x^2}\,dx$，指明所选分支并解释每一处对余弦正性的使用。</li>
        <li>利用同一换元结合降幂公式求 $\int \sqrt{1 - x^2}\,dx$，并通过求导验算结果。</li>
        <li>通过同步变换积分上下限计算 $\int_0^{1/2} 1/\sqrt{1 - x^2}\,dx$。</li>
        <li>解释在余弦为负的分支上为何 $\sqrt{\cos^2 t} = \cos t$ 不成立；并单独解释对于倒数根式而言为何端点 $x = 1$ 必须取反常极限。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 2 Slide 2/4 Reserve — L22 Sign Discussion First):</strong> Attempt branch-controlled substitution (Part 1 or Part 3) only once the L22 sign check $\sqrt{\cos^2 t} = |\cos t| = \cos t > 0$ on the open branch $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ is secure—this positivity removes $|\cdot|$, validates $\frac{\cos t}{\cos t} = 1$, and guarantees $t = \arcsin x$.</p>
      <ol>
        <li><strong>Recovering $\int \frac{1}{\sqrt{1 - x^2}}\,dx$ on $(-1, 1)$:</strong> Set $x = \sin t$ on the open branch $-\frac{\pi}{2} < t < \frac{\pi}{2}$, where $dx = \cos t\,dt$. Positivity $\cos t > 0$ on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ enters at <em>three</em> distinct steps:
          <ul>
            <li><em>Removing absolute values:</em> $\sqrt{1 - x^2} = \sqrt{\cos^2 t} = |\cos t| = +\cos t$ holds because $\cos t > 0$.</li>
            <li><em>Cancelling without dividing by zero:</em> Since $\cos t > 0 \implies \cos t \neq 0$, $\frac{\cos t}{\cos t} = 1$ everywhere on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, giving $\int 1\,dt = t + C$.</li>
            <li><em>Inverting $x = \sin t$:</em> Because $(\sin t)' = \cos t > 0$, $\sin$ is strictly increasing on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ with inverse $t = \arcsin x$, yielding $\arcsin x + C$.</li>
          </ul>
        </li>
        <li><strong>Finding &amp; checking $\int \sqrt{1 - x^2}\,dx$ on $(-1, 1)$:</strong> With $x = \sin t$, $t \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, $dx = \cos t\,dt$, and $\sqrt{1 - x^2} = \cos t$:
        $$\int \sqrt{1 - x^2}\,dx = \int \cos^2 t\,dt = \frac{1}{2}\int \bigl(1 + \cos(2t)\bigr)\,dt = \frac{t}{2} + \frac{\sin(2t)}{4} + C.$$
        Using $\sin(2t) = 2\sin t \cos t$, $\sin t = x$, $\cos t = +\sqrt{1 - x^2}$, and $t = \arcsin x$ gives $F(x) = \frac{1}{2}\arcsin x + \frac{1}{2}x\sqrt{1 - x^2} + C$.<br/>
        <em>Differentiation check on $(-1, 1)$:</em> $F'(x) = \frac{1}{2\sqrt{1 - x^2}} + \frac{1}{2}\sqrt{1 - x^2} + \frac{1}{2}x\cdot\frac{-2x}{2\sqrt{1 - x^2}} = \frac{1 + (1 - x^2) - x^2}{2\sqrt{1 - x^2}} = \frac{2(1 - x^2)}{2\sqrt{1 - x^2}} = \sqrt{1 - x^2}$.</li>
        <li><strong>Evaluating $\int_0^{1/2} \frac{1}{\sqrt{1 - x^2}}\,dx$ via transformed bounds:</strong> On $[0, 1/2] \subset (-1, 1)$ the integrand is continuous. Apply Theorem 10.2 with $x = \sin t$ for $t \in \bigl[0, \frac{\pi}{6}\bigr] \subset \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, since $\sin 0 = 0$ and $\sin\frac{\pi}{6} = \frac{1}{2}$:
        $$\int_0^{1/2} \frac{1}{\sqrt{1 - x^2}}\,dx = \int_0^{\pi/6} \frac{\cos t}{\cos t}\,dt = \int_0^{\pi/6} 1\,dt = \bigl[t\bigr]_0^{\pi/6} = \frac{\pi}{6}.$$</li>
        <li><strong>Why negative-cosine branches fail &amp; why $x = 1$ is improper:</strong>
          <ul>
            <li><em>Failure of $\sqrt{\cos^2 t} = \cos t$ when $\cos t < 0$:</em> By definition, $\sqrt{u} \ge 0$ for every $u \ge 0$, so $\sqrt{\cos^2 t} = |\cos t|$ for all $t \in \mathbb{R}$. On a branch where $\cos t < 0$ (such as $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$), $|\cos t| = -\cos t > 0 \neq \cos t$; writing $\sqrt{\cos^2 t} = \cos t$ equates a positive quantity to a negative one and flips the sign of the integral.</li>
            <li><em>Improper limit at $x = 1$:</em> In $\frac{1}{\sqrt{1 - x^2}}$, the denominator vanishes at $x = 1$ and $\lim_{x \to 1^-}\frac{1}{\sqrt{1 - x^2}} = +\infty$. Because Riemann integrability (Chapter 8) requires boundedness on $[0, 1]$ (and at $t = \frac{\pi}{2}$, $\frac{\cos t}{\cos t}$ is undefined $\frac{0}{0}$), the integral over $[0, 1]$ must be defined via the improper limit $\lim_{b \to 1^-}\int_0^b \frac{1}{\sqrt{1 - x^2}}\,dx = \lim_{b \to 1^-}\arcsin b = \frac{\pi}{2}$.</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 2 第 2/4 页 Reserve 备选 —— 先稳固 L22 符号讨论）：</strong> 务必先吃透 L22 在主值开分支 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上的符号机理 $\sqrt{\cos^2 t} = |\cos t| = \cos t > 0$，再演练第 1 或第 3 问——该正性条件同时支撑脱绝对值、非零约分与严格单调反解 $t = \arcsin x$。</p>
      <ol>
        <li><strong>导出 $\int \frac{1}{\sqrt{1 - x^2}}\,dx$（$-1 < x < 1$）与三处正性作用：</strong> 选开分支 $-\frac{\pi}{2} < t < \frac{\pi}{2}$ 令 $x = \sin t$，$dx = \cos t\,dt$。正性条件 $\cos t > 0$ 依次支撑了以下三步：
          <ul>
            <li><em>脱绝对值号：</em> 由 $\cos t > 0$ 得 $\sqrt{1 - x^2} = \sqrt{\cos^2 t} = |\cos t| = +\cos t$；</li>
            <li><em>非零约分：</em> 由 $\cos t > 0 \implies \cos t \neq 0$，合法约分 $\frac{\cos t}{\cos t} = 1$ 得 $\int 1\,dt = t + C$；</li>
            <li><em>唯一反解：</em> 由 $(\sin t)' = \cos t > 0$ 知 $\sin$ 在 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上严格递增，反函数恰为 $t = \arcsin x$，故得 $\arcsin x + C$。</li>
          </ul>
        </li>
        <li><strong>求 $\int \sqrt{1 - x^2}\,dx$ 并求导验算：</strong> 在 $(-1, 1)$ 上取 $x = \sin t\ \bigl(t \in (-\frac{\pi}{2}, \frac{\pi}{2})\bigr)$，结合式 (11.1) 得：
        $$\int \sqrt{1 - x^2}\,dx = \int \cos^2 t\,dt = \frac{1}{2}\int \bigl(1 + \cos(2t)\bigr)\,dt = \frac{t}{2} + \frac{\sin(2t)}{4} + C.$$
        代入 $\sin(2t) = 2\sin t \cos t = 2x\sqrt{1 - x^2}$ 与 $t = \arcsin x$，得 $F(x) = \frac{1}{2}\arcsin x + \frac{1}{2}x\sqrt{1 - x^2} + C$。<br/>
        <em>求导验算：</em> 在 $(-1, 1)$ 上，$F'(x) = \frac{1}{2\sqrt{1 - x^2}} + \frac{1}{2}\sqrt{1 - x^2} - \frac{x^2}{2\sqrt{1 - x^2}} = \frac{2 - 2x^2}{2\sqrt{1 - x^2}} = \sqrt{1 - x^2}$。</li>
        <li><strong>变换上下限求 $\int_0^{1/2} \frac{1}{\sqrt{1 - x^2}}\,dx$：</strong> 被积函数在 $[0, 1/2] \subset (-1, 1)$ 上连续。在 $\bigl[0, \frac{\pi}{6}\bigr] \subset \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上令 $x = \sin t$（因 $\sin 0 = 0,\ \sin\frac{\pi}{6} = \frac{1}{2}$），由定理 10.2 直接得：
        $$\int_0^{1/2} \frac{1}{\sqrt{1 - x^2}}\,dx = \int_0^{\pi/6} \frac{\cos t}{\cos t}\,dt = \int_0^{\pi/6} 1\,dt = \frac{\pi}{6}.$$</li>
        <li><strong>负余弦分支失效原因与端点 $x = 1$ 反常极限必要性：</strong>
          <ul>
            <li><em>为何 $\cos t < 0$ 时 $\sqrt{\cos^2 t} = \cos t$ 失效：</em> 算术平方根恒非负，故对一切实数 $t$ 有 $\sqrt{\cos^2 t} = |\cos t|$；在余弦为负的分支（如 $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$）上，$|\cos t| = -\cos t > 0 \neq \cos t$，误写为 $\cos t$ 会导致等式左正右负、积分变号。</li>
            <li><em>为何端点 $x = 1$ 必须取反常极限：</em> 在 $x = 1$ 处倒数根式 $\frac{1}{\sqrt{1 - x^2}}$ 分母为零无定义，且 $x \to 1^-$ 时趋于 $+\infty$ 无界，违反第 8 章正常黎曼积分的有界前提（同时在 $t = \frac{\pi}{2}$ 处 $\frac{\cos t}{\cos t}$ 为无意义的 $\frac{0}{0}$），故必须按第 9 章定义写为左极限 $\lim_{b \to 1^-}\int_0^b \frac{1}{\sqrt{1 - x^2}}\,dx = \frac{\pi}{2}$。</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Week 4 Seminar 2 Slide 2/4 Reserve rule: secure the L22 sign check $\sqrt{\cos^2 t} = |\cos t| = \cos t$ on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ before tackling Part 1 or Part 3, and contrast proper Part 3 ($\int_0^{1/2} \frac{dx}{\sqrt{1-x^2}} = \frac{\pi}{6}$, $\frac{1}{2} < 1$) with improper Example 11.6 ($\int_0^1 \frac{dx}{\sqrt{1-x^2}} = \frac{\pi}{2}$ via $b \to 1^-$).`,
      keyPointZh: String.raw`Week 4 Seminar 2 第 2/4 页 Reserve 备选铁律：先稳固 L22 在 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上 $\sqrt{\cos^2 t} = |\cos t| = \cos t$ 的符号讨论再演练第 1 或第 3 问，并对比正常定积分第 3 问（上限 $\frac{1}{2} < 1$）与端点瑕积分例 11.6（上限 $1$ 必取 $b \to 1^-$）！`
    },
    {
      id: "mfc-lec-11-11",
      sourceEn: "Lecture Notes Exercise 11.11 (Hyperbolic definitions and integrals, p. 126 / PDF p. 132 — Parts 1–5 · Week 4 Seminar 2 Slide 3/4: Parts 1, 3–4)",
      sourceZh: "讲义习题 11.11（双曲函数指数定义推导、导数与原函数、双曲换元与全实轴对数真数正性证明，第 126 页 / PDF p. 132 —— 第 1–5 问全解 · Week 4 Seminar 2 第 3/4 页：第 1、3–4 问）",
      questionEn: String.raw`<ol>
        <li>Use the exponential definitions to prove $\cosh^2 x - \sinh^2 x = 1$ and $\cosh x > 0$.</li>
        <li>Derive the three derivative formulae for $\sinh$, $\cosh$ and $\tanh$, identifying the chain and quotient rules where used.</li>
        <li>Find primitives of $\cosh x$, $\sinh x$ and $1/\cosh^2 x$; evaluate $\int_0^1 \cosh x\,dx$.</li>
        <li>Find $\int 1/\sqrt{1 + x^2}\,dx$ using $x = \sinh t$, and justify the positivity of the logarithm's argument for negative as well as positive $x$.</li>
        <li>Evaluate $\int_0^1 1/\sqrt{1 + x^2}\,dx$, checking continuity before using the primitive.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>利用指数定义证明 $\cosh^2 x - \sinh^2 x = 1$ 与 $\cosh x > 0$。</li>
        <li>推导 $\sinh, \cosh, \tanh$ 的三个导数公式，并明确指出何处使用了链式法则与商法则。</li>
        <li>写出 $\cosh x, \sinh x, 1/\cosh^2 x$ 的原函数，并计算 $\int_0^1 \cosh x\,dx$。</li>
        <li>利用换元 $x = \sinh t$ 求 $\int 1/\sqrt{1 + x^2}\,dx$，并严格论证当 $x$ 取负数及正数时对数真数均为正。</li>
        <li>先核验连续性，再利用原函数计算定积分 $\int_0^1 1/\sqrt{1 + x^2}\,dx$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 2 Slide 3/4 — "Use hyperbolic structure and symmetry"):</strong> Pair one hyperbolic task here (Parts 1, 3–4) with one parity/domain diagnosis from Exercise 11.15; everything flows from $e^x > 0$, $(e^{-x})' = -e^{-x}$, $\cosh^2 x - \sinh^2 x = 1$, and $\sinh t + \cosh t = e^t$ (yielding $\log\bigl(x + \sqrt{1+x^2}\bigr) + C$ directly with no inverse-hyperbolic symbol).</p>
      <ol>
        <li><strong>Proving $\cosh x > 0$ and $\cosh^2 x - \sinh^2 x = 1$:</strong> For every $x \in \mathbb{R}$, $e^x > 0$ and $e^{-x} > 0$, so their average $\cosh x = \frac{e^x + e^{-x}}{2} > 0$. Using $e^x e^{-x} = 1$:
        $$\cosh^2 x - \sinh^2 x = \frac{(e^x + e^{-x})^2}{4} - \frac{(e^x - e^{-x})^2}{4} = \frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4} = \frac{4}{4} = 1.$$</li>
        <li><strong>Deriving $(\sinh x)'$, $(\cosh x)'$, and $(\tanh x)'$:</strong> By the <em>Chain Rule</em> applied to $u(x) = -x$, $(e^{-x})' = e^{-x}(-1) = -e^{-x}$. By linearity of differentiation:
        $$(\sinh x)' = \frac{1}{2}\bigl(e^x - (-e^{-x})\bigr) = \cosh x, \qquad (\cosh x)' = \frac{1}{2}\bigl(e^x + (-e^{-x})\bigr) = \sinh x.$$
        Since $\cosh x > 0$ on $\mathbb{R}$, applying the <em>Quotient Rule</em> to $\tanh x = \frac{\sinh x}{\cosh x}$ and using Part 1 yields
        $$(\tanh x)' = \frac{(\sinh x)'\cosh x - \sinh x(\cosh x)'}{\cosh^2 x} = \frac{\cosh^2 x - \sinh^2 x}{\cosh^2 x} = \frac{1}{\cosh^2 x}.$$</li>
        <li><strong>Primitives &amp; definite evaluation:</strong> Reversing Part 2 on $\mathbb{R}$ gives $\int \cosh x\,dx = \sinh x + C$, $\int \sinh x\,dx = \cosh x + C$, and $\int \frac{1}{\cosh^2 x}\,dx = \tanh x + C$. Since $\cosh x$ is continuous on $[0, 1]$, Equation (10.1) gives
        $$\int_0^1 \cosh x\,dx = \bigl[\sinh x\bigr]_0^1 = \sinh 1 - \sinh 0 = \sinh 1 = \frac{e - e^{-1}}{2}.$$</li>
        <li><strong>Hyperbolic substitution &amp; positivity for all $x \in \mathbb{R}$:</strong> Set $x = \sinh t$ ($t \in \mathbb{R}$), so $dx = \cosh t\,dt$ and $\sqrt{1 + x^2} = \sqrt{1 + \sinh^2 t} = \sqrt{\cosh^2 t} = \cosh t$ (since $\cosh t > 0$). Thus $\int \frac{1}{\sqrt{1 + x^2}}\,dx = \int \frac{\cosh t}{\cosh t}\,dt = t + C$. Since $\sinh t + \cosh t = e^t$, we have $e^t = x + \sqrt{1 + x^2}$, giving $\log\bigl(x + \sqrt{1 + x^2}\bigr) + C$.<br/>
        <em>Positivity for all $x \in \mathbb{R}$:</em> For $x \ge 0$, $x + \sqrt{1 + x^2} \ge 0 + 1 = 1 > 0$. For $x < 0$, since $1 + x^2 > x^2 > 0$, taking square roots gives $\sqrt{1 + x^2} > \sqrt{x^2} = |x| = -x$, whence $x + \sqrt{1 + x^2} > 0$ (equivalently, $(\sqrt{1+x^2} + x)(\sqrt{1+x^2} - x) = 1 \implies x + \sqrt{1+x^2} = \frac{1}{\sqrt{1+x^2} - x} > 0$).</li>
        <li><strong>Definite integral $\int_0^1 \frac{1}{\sqrt{1 + x^2}}\,dx$:</strong> Because $1 + x^2 \ge 1 > 0$ on $[0, 1]$, the integrand $\frac{1}{\sqrt{1 + x^2}}$ is continuous across $[0, 1]$ (proper integral!), and $F(x) = \log\bigl(x + \sqrt{1 + x^2}\bigr)$ satisfies $F'(x) = \frac{1}{\sqrt{1 + x^2}}$ on $\mathbb{R}$. By Newton–Leibniz (Equation 10.1):
        $$\int_0^1 \frac{1}{\sqrt{1 + x^2}}\,dx = \Bigl[\log\bigl(x + \sqrt{1 + x^2}\bigr)\Bigr]_0^1 = \log(1 + \sqrt{2}) - \log(0 + 1) = \log(1 + \sqrt{2}).$$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 2 第 3/4 页 “Use hyperbolic structure and symmetry”）：</strong> 从本题第 1、3–4 问任选一道双曲任务并与习题 11.15 配对训练；全题均由 $e^x > 0$、$(e^{-x})' = -e^{-x}$、$\cosh^2 x - \sinh^2 x = 1$ 与和式 $e^t = \sinh t + \cosh t$ 步步推进（直接写对数式 $\log\bigl(x + \sqrt{1+x^2}\bigr) + C$，不引入反双曲函数记号）。</p>
      <ol>
        <li><strong>证明 $\cosh x > 0$ 与 $\cosh^2 x - \sinh^2 x = 1$：</strong> 对一切 $x \in \mathbb{R}$，由 $e^x > 0,\ e^{-x} > 0$ 知 $\cosh x = \frac{e^x + e^{-x}}{2} > 0$；结合 $e^x e^{-x} = 1$ 展开得：
        $$\cosh^2 x - \sinh^2 x = \frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4} = \frac{4}{4} = 1.$$</li>
        <li><strong>推导三组导数公式（标明链式法则与商法则）：</strong> 对 $e^{-x}$ 应用<em>链式法则</em>得 $(e^{-x})' = e^{-x}(-1) = -e^{-x}$，故：
        $$(\sinh x)' = \frac{e^x - (-e^{-x})}{2} = \cosh x, \qquad (\cosh x)' = \frac{e^x + (-e^{-x})}{2} = \sinh x.$$
        因 $\cosh x > 0$ 恒非零，对 $\tanh x = \frac{\sinh x}{\cosh x}$ 应用<em>商法则</em>并代入第 1 问结论：
        $$(\tanh x)' = \frac{(\sinh x)'\cosh x - \sinh x(\cosh x)'}{\cosh^2 x} = \frac{\cosh^2 x - \sinh^2 x}{\cosh^2 x} = \frac{1}{\cosh^2 x}.$$</li>
        <li><strong>求基本原函数与 $\int_0^1 \cosh x\,dx$：</strong> 逆用第 2 问在 $\mathbb{R}$ 上得 $\int \cosh x\,dx = \sinh x + C$、$\int \sinh x\,dx = \cosh x + C$、$\int \frac{1}{\cosh^2 x}\,dx = \tanh x + C$。因 $\cosh x$ 在 $[0, 1]$ 连续，由式 (10.1) 得：
        $$\int_0^1 \cosh x\,dx = \bigl[\sinh x\bigr]_0^1 = \sinh 1 - 0 = \sinh 1 = \frac{e - e^{-1}}{2}.$$</li>
        <li><strong>双曲换元与正负实数真数正性证明：</strong> 令 $x = \sinh t\ (t \in \mathbb{R})$，由 $\cosh t > 0$ 得 $dx = \cosh t\,dt$ 与 $\sqrt{1 + x^2} = \sqrt{\cosh^2 t} = \cosh t$，故 $\int \frac{1}{\sqrt{1 + x^2}}\,dx = \int 1\,dt = t + C$。由 $\sinh t + \cosh t = e^t$ 知 $e^t = x + \sqrt{1 + x^2}$，取对数得 $\log\bigl(x + \sqrt{1 + x^2}\bigr) + C$。<br/>
        <em>正负 $x$ 真数正性论证：</em> 当 $x \ge 0$ 时，$x + \sqrt{1 + x^2} \ge 1 > 0$；当 $x < 0$ 时，由 $1 + x^2 > x^2 > 0$ 开方得 $\sqrt{1 + x^2} > \sqrt{x^2} = |x| = -x$，移项即得 $x + \sqrt{1 + x^2} > 0$（亦可由共轭恒等式 $(\sqrt{1+x^2}+x)(\sqrt{1+x^2}-x) = 1 \implies x + \sqrt{1+x^2} = \frac{1}{\sqrt{1+x^2}-x} > 0$ 一步得证）。</li>
        <li><strong>核验连续性求 $\int_0^1 \frac{1}{\sqrt{1 + x^2}}\,dx$：</strong> 因在 $[0, 1]$ 上 $1 + x^2 \ge 1 > 0$，被积函数 $\frac{1}{\sqrt{1 + x^2}}$ 在闭区间 $[0, 1]$ 上处处连续（属于正常黎曼积分，无需取反常极限！），且 $F(x) = \log\bigl(x + \sqrt{1 + x^2}\bigr)$ 在 $\mathbb{R}$ 上可导满足 $F' = f$。由式 (10.1) 得：
        $$\int_0^1 \frac{1}{\sqrt{1 + x^2}}\,dx = \Bigl[\log\bigl(x + \sqrt{1 + x^2}\bigr)\Bigr]_0^1 = \log(1 + \sqrt{2}) - \log 1 = \log(1 + \sqrt{2}).$$</li>
      </ol>`,
      keyPointEn: String.raw`Week 4 Seminar 2 Slide 3/4 focus (Parts 1, 3–4): justify $x + \sqrt{1+x^2} > 0$ for negative $x$ as well as positive $x$ in Part 4, and note in Part 5 that $\frac{1}{\sqrt{1+x^2}}$ is continuous on all of $\mathbb{R}$ (so $[0, 1]$ is completely proper!), unlike $\frac{1}{\sqrt{1-x^2}}$ which blows up at $x = 1$.`,
      keyPointZh: String.raw`Week 4 Seminar 2 第 3/4 页聚焦（第 1、3–4 问）：第 4 问务必证明负 $x$ 时对数真数 $x + \sqrt{1+x^2} > 0$；第 5 问与例 11.6 形成鲜明对照——$\frac{1}{\sqrt{1+x^2}}$ 分母恒 $\ge 1$，在 $[0, 1]$ 上完全连续，直接代牛顿–莱布尼茨公式得 $\log(1 + \sqrt{2})$！`
    },
    {
      id: "mfc-lec-11-15",
      sourceEn: "Lecture Notes Exercise 11.15 (Parity, symmetry and hypotheses, p. 128 / PDF p. 134 — Parts 1–5 · Week 4 Seminar 2 Slide 3/4: Parts 1–4)",
      sourceZh: "讲义习题 11.15（奇偶分类严格证明、对称简化、奇点发散错解诊断与非对称区间反例，第 128 页 / PDF p. 134 —— 第 1–5 问全解 · Week 4 Seminar 2 第 3/4 页：第 1–4 问）",
      questionEn: String.raw`<ol>
        <li>On $\mathbb{R}$, classify $x^2$, $x^3$, $\cos x$, $\sin x$, $\cosh x$, $\sinh x$, $e^x$ and $x^3 + x^2$ as even, odd or neither. Justify each classification from the definition.</li>
        <li>Simplify and evaluate $\int_{-2}^2 (x^3 + x^2)\,dx$ using parity.</li>
        <li>Simplify $\int_{-1}^1 \cosh x\,dx$ by symmetry and evaluate it.</li>
        <li>Diagnose the claim: “Since $1/x$ is odd, its integral from $-1$ to $1$ is zero.” Identify the failed hypothesis and calculate the two one-sided limits.</li>
        <li>Explain why evenness by itself does not permit $\int_{-1}^2 f(x)\,dx = 2\int_0^2 f(x)\,dx$. Give a continuous even counterexample.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>在 $\mathbb{R}$ 上将 $x^2, x^3, \cos x, \sin x, \cosh x, \sinh x, e^x, x^3 + x^2$ 分别归类为偶函数、奇函数或非奇非偶，并从定义出发逐一证明。</li>
        <li>利用奇偶性化简并计算 $\int_{-2}^2 (x^3 + x^2)\,dx$。</li>
        <li>利用对称性化简并计算 $\int_{-1}^1 \cosh x\,dx$。</li>
        <li>诊断断言：“因为 $1/x$ 是奇函数，所以它从 $-1$ 到 $1$ 的积分为零。”指出被违背的定理前提，并计算两个单侧极限。</li>
        <li>解释为何单凭偶函数性质不能推出 $\int_{-1}^2 f(x)\,dx = 2\int_0^2 f(x)\,dx$，并给出一个连续偶函数反例。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 2 Slide 3/4 — Protect the $1/x$ Warning):</strong> Test $f(-x)$ on $\mathbb{R}$ (using a single numerical input $x_0$ to disprove parity for "neither"), and whenever symmetry is applied mechanically, protect Part 4's $1/x$ divergence warning by verifying both Riemann integrability on $[-a, a]$ and symmetric bounds before invoking Proposition 11.13.</p>
      <ol>
        <li><strong>Classifications on the symmetric domain $\mathbb{R}$ (Definition 11.12):</strong>
          <ul>
            <li>$f(x) = x^2$: $f(-x) = (-x)^2 = x^2 = f(x)$ for all $x \in \mathbb{R} \implies$ <strong>even</strong>.</li>
            <li>$f(x) = x^3$: $f(-x) = (-x)^3 = -x^3 = -f(x)$ for all $x \in \mathbb{R} \implies$ <strong>odd</strong>.</li>
            <li>$f(x) = \cos x$: $\cos(-x) = \cos x$ for all $x \in \mathbb{R} \implies$ <strong>even</strong>.</li>
            <li>$f(x) = \sin x$: $\sin(-x) = -\sin x$ for all $x \in \mathbb{R} \implies$ <strong>odd</strong>.</li>
            <li>$f(x) = \cosh x$: $\cosh(-x) = \frac{e^{-x} + e^x}{2} = \frac{e^x + e^{-x}}{2} = \cosh x$ for all $x \in \mathbb{R} \implies$ <strong>even</strong>.</li>
            <li>$f(x) = \sinh x$: $\sinh(-x) = \frac{e^{-x} - e^x}{2} = -\frac{e^x - e^{-x}}{2} = -\sinh x$ for all $x \in \mathbb{R} \implies$ <strong>odd</strong>.</li>
            <li>$g(x) = e^x$: At $x = 1$, $g(-1) = e^{-1}$, whereas $g(1) = e \neq e^{-1}$ (not even) and $-g(1) = -e < 0 < e^{-1}$ (not odd) $\implies$ <strong>neither</strong>.</li>
            <li>$h(x) = x^3 + x^2$: At $x = 1$, $h(-1) = -1 + 1 = 0$, whereas $h(1) = 2 \neq 0$ (not even) and $-h(1) = -2 \neq 0$ (not odd) $\implies$ <strong>neither</strong>.</li>
          </ul>
        </li>
        <li><strong>Evaluating $\int_{-2}^2 (x^3 + x^2)\,dx$:</strong> Both $x^3$ and $x^2$ are continuous (hence Riemann integrable) on $[-2, 2]$. By linearity and Proposition 11.13 ($x^3$ odd, $x^2$ even):
        $$\int_{-2}^2 (x^3 + x^2)\,dx = \int_{-2}^2 x^3\,dx + \int_{-2}^2 x^2\,dx = 0 + 2\int_0^2 x^2\,dx = 2\left[\frac{x^3}{3}\right]_0^2 = \frac{16}{3}.$$</li>
        <li><strong>Evaluating $\int_{-1}^1 \cosh x\,dx$:</strong> Since $\cosh x$ is continuous (hence integrable) and even on $[-1, 1]$, Proposition 11.13 gives
        $$\int_{-1}^1 \cosh x\,dx = 2\int_0^1 \cosh x\,dx = 2\bigl[\sinh x\bigr]_0^1 = 2(\sinh 1 - 0) = 2\sinh 1 = e - e^{-1}.$$</li>
        <li><strong>Diagnosing the bogus claim on $\int_{-1}^1 \frac{1}{x}\,dx$:</strong> Proposition 11.13 requires $f$ to be <em>Riemann integrable</em> (hence defined and bounded) on $[-1, 1]$, which fails because $\frac{1}{x}$ is undefined at $x = 0$ and unbounded near $0$. Viewed as an interior improper integral (Definition 9.17), for $\varepsilon \in (0, 1)$:
        $$\lim_{\varepsilon\to 0^+}\int_{-1}^{-\varepsilon} \frac{1}{x}\,dx = \lim_{\varepsilon\to 0^+}\bigl[\log|x|\bigr]_{-1}^{-\varepsilon} = \lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty,$$
        $$\lim_{\varepsilon\to 0^+}\int_\varepsilon^1 \frac{1}{x}\,dx = \lim_{\varepsilon\to 0^+}\bigl[\log|x|\bigr]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty.$$
        Because the two one-sided limits do not exist finitely, $\int_{-1}^1 \frac{1}{x}\,dx$ <strong>diverges</strong> (and is not zero).</li>
        <li><strong>Why asymmetric bounds $[-1, 2]$ invalidate doubling &amp; counterexample:</strong> Proposition 11.13 relies on $[-a, 0]$ being the exact mirror image of $[0, a]$; on $[-1, 2]$, reflecting $[-1, 0]$ covers only $[0, 1]$, leaving $[1, 2]$ counted once rather than twice ($\int_{-1}^2 f = 2\int_0^1 f + \int_1^2 f$). <em>Counterexample:</em> Take the continuous even function $f(x) = 1$ (or $f(x) = x^2$) on $\mathbb{R}$: for $f(x) = 1$, $\int_{-1}^2 1\,dx = 3 \neq 4 = 2\int_0^2 1\,dx$ (and for $f(x) = x^2$, $\int_{-1}^2 x^2\,dx = 3 \neq \frac{16}{3} = 2\int_0^2 x^2\,dx$).</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 2 第 3/4 页 —— 死守 $1/x$ 发散警示）：</strong> 证“偶/奇”必须对任意 $x \in \mathbb{R}$ 验证恒等式，证“非奇非偶”只需代入一个具体实数（如 $x = 1$）证伪；严防机械套用对称性，调用命题 11.13 前必用第 4 问的 $1/x$ 反例自警，先查可积性与区间对称性。</p>
      <ol>
        <li><strong>全实轴 $\mathbb{R}$ 上的奇偶归类与定义证明：</strong>
          <ul>
            <li>$f(x) = x^2$：对一切 $x \in \mathbb{R}$ 有 $(-x)^2 = x^2$ $\implies$ <strong>偶函数</strong>。</li>
            <li>$f(x) = x^3$：对一切 $x \in \mathbb{R}$ 有 $(-x)^3 = -x^3$ $\implies$ <strong>奇函数</strong>。</li>
            <li>$f(x) = \cos x$：对一切 $x \in \mathbb{R}$ 有 $\cos(-x) = \cos x$ $\implies$ <strong>偶函数</strong>。</li>
            <li>$f(x) = \sin x$：对一切 $x \in \mathbb{R}$ 有 $\sin(-x) = -\sin x$ $\implies$ <strong>奇函数</strong>。</li>
            <li>$f(x) = \cosh x$：对一切 $x \in \mathbb{R}$ 有 $\cosh(-x) = \frac{e^{-x}+e^x}{2} = \cosh x$ $\implies$ <strong>偶函数</strong>。</li>
            <li>$f(x) = \sinh x$：对一切 $x \in \mathbb{R}$ 有 $\sinh(-x) = \frac{e^{-x}-e^x}{2} = -\sinh x$ $\implies$ <strong>奇函数</strong>。</li>
            <li>$g(x) = e^x$：取 $x = 1$，$g(-1) = e^{-1}$ 既不等于 $g(1) = e$（非偶），也不等于 $-g(1) = -e$（非奇） $\implies$ <strong>非奇非偶</strong>。</li>
            <li>$h(x) = x^3 + x^2$：取 $x = 1$，$h(-1) = 0$ 既不等于 $h(1) = 2$（非偶），也不等于 $-h(1) = -2$（非奇） $\implies$ <strong>非奇非偶</strong>。</li>
          </ul>
        </li>
        <li><strong>奇偶拆项求 $\int_{-2}^2 (x^3 + x^2)\,dx$：</strong> $x^3, x^2$ 在 $[-2, 2]$ 上均连续（故黎曼可积），由线性性质与命题 11.13 得：
        $$\int_{-2}^2 (x^3 + x^2)\,dx = \int_{-2}^2 x^3\,dx + \int_{-2}^2 x^2\,dx = 0 + 2\int_0^2 x^2\,dx = 2\left[\frac{x^3}{3}\right]_0^2 = \frac{16}{3}.$$</li>
        <li><strong>对称性求 $\int_{-1}^1 \cosh x\,dx$：</strong> $\cosh x$ 在 $[-1, 1]$ 上连续且为偶函数，由命题 11.13 得：
        $$\int_{-1}^1 \cosh x\,dx = 2\int_0^1 \cosh x\,dx = 2\bigl[\sinh x\bigr]_0^1 = 2\sinh 1 = e - e^{-1}.$$</li>
        <li><strong>错解诊断（$\int_{-1}^1 \frac{1}{x}\,dx$）：</strong> 被违背的前提是命题 11.13 要求 $f$ 在 $[-1, 1]$ 上<em>黎曼可积</em>（有定义且有界），而 $\frac{1}{x}$ 在内部点 $x = 0$ 无定义且无界！按第 9 章定义 9.17 考察两个单侧极限（$0 < \varepsilon < 1$）：
        $$\lim_{\varepsilon\to 0^+}\int_{-1}^{-\varepsilon} \frac{1}{x}\,dx = \lim_{\varepsilon\to 0^+}\bigl[\log|x|\bigr]_{-1}^{-\varepsilon} = \lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty,$$
        $$\lim_{\varepsilon\to 0^+}\int_\varepsilon^1 \frac{1}{x}\,dx = \lim_{\varepsilon\to 0^+}\bigl[\log|x|\bigr]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty.$$
        两段单侧反常积分均发散，故原积分<strong>发散</strong>，绝不等于零。</li>
        <li><strong>非对称区间失效原因与连续偶函数反例：</strong> 命题 11.13 要求积分区间关于原点对称（形如 $[-a, a]$）；在 $[-1, 2]$ 上，左半段 $[-1, 0]$ 反射后仅与 $[0, 1]$ 重合，多出的 $[1, 2]$ 段只出现一次（实有 $\int_{-1}^2 f = 2\int_0^1 f + \int_1^2 f$）。<em>显式反例：</em> 取连续偶函数 $f(x) = 1$（或 $f(x) = x^2$）：对 $f(x) = 1$，$\int_{-1}^2 1\,dx = 3 \neq 4 = 2\int_0^2 1\,dx$（对 $f(x) = x^2$，$\int_{-1}^2 x^2\,dx = 3 \neq \frac{16}{3} = 2\int_0^2 x^2\,dx$）。</li>
      </ol>`,
      keyPointEn: String.raw`Week 4 Seminar 2 Slide 3/4 paired check (Parts 1–4): maintain quantifier discipline in Part 1 (universal proof for ALL $x \in D$ to show even/odd vs. ONE explicit input $x_0$ for "neither"), and ALWAYS protect Part 4's $1/x$ warning—oddness never turns the divergent improper integral $\int_{-1}^1 \frac{1}{x}\,dx$ into $0$!`,
      keyPointZh: String.raw`Week 4 Seminar 2 第 3/4 页配对核查（第 1–4 问）：第 1 问严守量词铁律（证偶/奇需对 $\forall x \in D$ 作代数恒等变形，证非奇非偶只需代入一个具体数 $x_0$ 同时证伪），并坚决守住第 4 问的 $1/x$ 警示——奇偶性绝不会让发散反常积分 $\int_{-1}^1 \frac{1}{x}\,dx$ 变成 $0$！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Tangent–Secant Identity Rewrites & Integration-by-Parts Hybrids",
      titleZh: "题型一：正切–正割恒等变形与分部积分复合题型",
      freq: "★★★★★",
      descEn: String.raw`Tested directly in <strong>2025–26 Q3(c) [4], 2025–26 Q3(d) [5], 2019–20 Q12(a)(ii) [4] &amp; Week 4 Seminar 2 Slide 2/4 (Ex. 11.5 Parts 1–3 &amp; Further Practice Parts 6–7)</strong>: following Slide 2's checkpoint—<em>explain the first move before calculating</em>—whenever $\tan^2 x$ or $\tan^3 x$ appears without an accompanying $\sec^2 x$ factor, replace $\tan^2 x = \sec^2 x - 1$! This reduces $\int \tan^2 x\,dx = \tan x - x + C$, splits $\int \tan^3 x\,dx = \int \tan x(\sec^2 x - 1)\,dx = \frac{1}{2}\tan^2 x + \log|\cos x| + C$, and turns $\int_0^{\pi/3} x\tan^2 x\,dx$ into $\int_0^{\pi/3} x\sec^2 x\,dx - \int_0^{\pi/3} x\,dx$ where parts ($u = x$, $v' = \sec^2 x \implies v = \tan x$) finishes cleanly (and pair with Further Practice Part 7's derivative-factor derivation of $\int \sec x\,dx = \log|\sec x + \tan x| + C$ on zero-free intervals).`,
      descZh: String.raw`<strong>2025–26 Q3(c)[4 分]、2025–26 Q3(d)[5 分]、2019–20 Q12(a)(ii)[4 分] 与 Week 4 Seminar 2 第 2/4 页（习题 11.5 第 1–3 问及进阶练习第 6–7 问）</strong>连续考查：落实第 2 页“<em>动笔计算前先讲清第一步思路</em>”要求——凡遇到单独的 $\tan^2 x$ 或 $\tan^3 x$（旁边没有现成的 $\sec^2 x$ 因子），第一步永远是用 $\tan^2 x = \sec^2 x - 1$ 破局！由此 $\int \tan^2 x\,dx = \tan x - x + C$，$\int \tan^3 x\,dx = \int \tan x(\sec^2 x - 1)\,dx = \frac{1}{2}\tan^2 x + \log|\cos x| + C$；而 2025–26 Q3(d) 的 $\int_0^{\pi/3} x\tan^2 x\,dx$ 先拆为 $\int_0^{\pi/3} x\sec^2 x\,dx - \int_0^{\pi/3} x\,dx$ 再对前项分部积分（$u = x,\ v = \tan x$）最不易错（并配合进阶练习第 7 问在避开 $\cos x = 0$ 的开区间上导出 $\int \sec x\,dx = \log|\sec x + \tan x| + C$）。`
    },
    {
      titleEn: "Pattern 2: Trigonometric Reduction Formulae & Wallis Integrals",
      titleZh: "题型二：三角高次幂分部递推公式与 Wallis 定积分压轴题",
      freq: "★★★★★",
      descEn: String.raw`Tested as a 10-mark structured proof in <strong>2021–22 Q6(b)(i)–(iii)</strong> and anchored by <strong>Week 4 Seminar 2 Slide 2/4 (Ex. 11.5 Parts 1–2 &amp; Further Practice Part 6)</strong>: explain the first move before computing—peel one odd factor for $du$ (Part 1), apply double power reduction Eq. (11.1) for low even powers like $\int \cos^4 x\,dx$ (Further Practice Part 6), or use Wallis reduction for symbolic $n \ge 2$. For $I_n = \int_0^\pi \sin^n x\,dx$ ($n \ge 2$), peel off $\sin^{n-1} x \cdot \sin x$, integrate by parts with $u = \sin^{n-1} x$ and $v' = \sin x$, cite $n - 1 \ge 1$ to show $[-\sin^{n-1}x\cos x]_0^\pi = 0$, rewrite $\cos^2 x = 1 - \sin^2 x$ to recover $I_{n-2} - I_n$, solve $n I_n = (n-1)I_{n-2}$, and iterate by steps of $2$ down to $I_0 = \pi$ ($I_{2n}$) and $I_1 = 2$ ($I_{2n-1}$).`,
      descZh: String.raw`<strong>2021–22 Q6(b)(i)–(iii) [10 分压轴大题]</strong>标准三连问，并与 <strong>Week 4 Seminar 2 第 2/4 页（习题 11.5 第 1–2 问及进阶练习第 6 问）</strong>衔接：动笔前先判定最优首步——奇次幂拆因子凑微分（第 1 问）、低阶偶次幂如 $\int \cos^4 x\,dx$ 连续套式 (11.1) 降幂（进阶练习第 6 问）、一般高阶或符号参数 $n \ge 2$ 则走 Wallis 递推。对 $I_n = \int_0^\pi \sin^n x\,dx$（$n \ge 2$），拆写为 $\sin^{n-1} x \cdot \sin x$，取 $u = \sin^{n-1} x,\ v' = \sin x$ 分部积分，指明因 $n - 1 \ge 1$ 故边界项 $[-\sin^{n-1}x\cos x]_0^\pi = 0$，再用 $\cos^2 x = 1 - \sin^2 x$ 回代移项解出 $I_n = \frac{n-1}{n}I_{n-2}$，最后按奇偶分流每次降 $2$ 阶归结到 $I_0 = \pi$（偶下标 $I_{2n}$）与 $I_1 = 2$（奇下标 $I_{2n-1}$）。`
    },
    {
      titleEn: "Pattern 3: Radical Substitutions, Branch Positivity & Logarithmic Hyperbolic Primitives",
      titleZh: "题型三：两类根式换元对比 —— 圆三角开分支正性与双曲对数原函数",
      freq: "★★★★☆",
      descEn: String.raw`Directly aligned with <strong>Week 4 Seminar 2 Slides 2–3 (Reserve Ex. 11.8 Parts 1 or 3; Core Ex. 11.11 Parts 1, 3–4 &amp; Ex. 11.15 Parts 1–4)</strong>: for $\sqrt{a^2 - x^2}$ ($a > 0$, $|x| < a$), set $x = a\sin t$ on the principal open branch $t \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ only after confirming the L22 sign check $\sqrt{\cos^2 t} = |\cos t| = \cos t > 0 \implies \sqrt{a^2 - x^2} = a\cos t$ and $t = \arcsin(x/a)$. For $\sqrt{a^2 + x^2}$ ($x \in \mathbb{R}$), set $x = a\sinh t$ ($t \in \mathbb{R}$, $\cosh t > 0$) and use $e^t = \sinh t + \cosh t$ to write $\int \frac{1}{\sqrt{a^2+x^2}}\,dx = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$ directly as an elementary logarithm (justifying positivity for $x < 0$ too per Section 11.3), and per Slide 3 pair hyperbolic calculations with parity/domain checks while strictly protecting the $1/x$ divergence warning.`,
      descZh: String.raw`精准对接 <strong>Week 4 Seminar 2 第 2–3 页（Reserve 习题 11.8 第 1 或 3 问；核心习题 11.11 第 1、3–4 问与习题 11.15 第 1–4 问）</strong>：面对根号下二次二项式（常数 $a > 0$），含减号 $\sqrt{a^2 - x^2}$（$|x| < a$）先落实 L22 符号核验 $\sqrt{\cos^2 t} = |\cos t| = \cos t > 0$，再在主值开分支 $t \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上令 $x = a\sin t$ 得 $t = \arcsin(x/a)$；含加号 $\sqrt{a^2 + x^2}$（$x \in \mathbb{R}$）令 $x = a\sinh t$（全实轴 $\cosh t > 0$），严格遵循讲义 11.3 节约定由 $e^t = \sinh t + \cosh t$ 写出对数式 $\log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$（并能证明负 $x$ 时真数恒正，不使用反双曲函数记号）；同时按第 3 页要求将双曲计算与奇偶/定义域诊断配对，死守 $1/x$ 发散警示。`
    },
    {
      titleEn: "Pattern 4: Examiner Feedback & High-Frequency Pitfall Diagnostics — Sign Flips, Missing +C, Improper Endpoints & Parity Misuse",
      titleZh: "题型四：历年考官 Feedback 与高频错解诊断 —— 符号反转、漏写 +C、端点无界与奇偶滥用",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>Error Diagnosis 1 (2025–26 Q3(c,d), 2019–20 Q12(a)(ii) &amp; 2021–22 / 2024–25 Q3):</strong>
          <ul>
            <li><em>Common Student Error:</em> Missing the identity $\tan^2 x = \sec^2 x - 1$, writing $\int \tan x\,dx = +\log|\cos x| + C$ (losing the minus sign from $d(\cos x) = -\sin x\,dx$), or forgetting $+C$ in $\int \tan^2 x\,dx = \tan x - x + C$.</li>
            <li><em>Examiner Feedback &amp; Pitfall Analysis:</em> Official 2025–26 Q3(c,d) feedback pointed out that $\int \tan^2 x\,dx$ is immediate once you write $\tan^2 x = \frac{\sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} - 1$ and recall $(\tan x)' = \sec^2 x$, followed by integration by parts in (d) (cf. 2019–20 Q12(a)(ii) feedback on parts/substitution); omitting $+C$ was explicitly penalised in 2021–22 and 2024–25 feedback, while a calculation sign flip in $\int \tan x\,dx$ reverses the logarithmic term in both $\int \tan^3 x\,dx$ and $\int_0^{\pi/3} x\tan^2 x\,dx$.</li>
            <li><em>Correct Approach:</em> Rewrite $\tan^2 x = \sec^2 x - 1$, memorise $\int \tan x\,dx = -\log|\cos x| + C$, differentiate every primitive back to verify signs, and always append $+C$ to indefinite integrals.</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 2 (Lecture Notes Sections 11.2 &amp; 11.4):</strong>
          <ul>
            <li><em>Common Student Error:</em> Writing $\sqrt{\cos^2 t} = \cos t$ without restricting $t$ to $(-\pi/2, \pi/2)$, treating $\int_0^1 \frac{1}{\sqrt{1-x^2}}\,dx$ as proper at $x = 1$, or claiming $\int_{-1}^1 \frac{1}{x}\,dx = 0$ by oddness.</li>
            <li><em>Why It Loses Marks:</em> $\sqrt{\cos^2 t} = |\cos t|$ is $-\cos t$ where $\cos t < 0$; $1/\sqrt{1-x^2}$ is unbounded at $x = 1$; and Proposition 11.13 fails when $f \notin \mathcal{R}([-a, a])$.</li>
            <li><em>Correct Approach:</em> State the branch $t \in (-\pi/2, \pi/2)$ explicitly, take $\lim_{b\to 1^-}$ at vertical asymptotes, and verify bounded Riemann integrability on $[-a, a]$ before invoking symmetry.</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>高频错解诊断一（2025–26 Q3(c,d)、2019–20 Q12(a)(ii) 及 2021–22 / 2024–25 Q3）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 未想到恒等式 $\tan^2 x = \sec^2 x - 1$，把 $\int \tan x\,dx$ 误算成 $+\log|\cos x| + C$（漏掉 $d(\cos x) = -\sin x\,dx$ 的负号），或在 $\int \tan^2 x\,dx = \tan x - x + C$ 末尾漏写 $+ C$。</li>
            <li><em>考官 Feedback 与易错点拆解：</em> 2025–26 Q3(c,d) 考官 Feedback 指出写出 $\tan^2 x = \frac{\sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} - 1$ 并记起 $(\tan x)' = \sec^2 x$ 即可轻松做出 (c)，(d) 则在此基础上用分部积分（2019–20 Q12(a)(ii) 反馈亦提示结合换元/分部）；2021–22 与 2024–25 反馈均点名漏写 $+C$ 扣分，而一旦在计算中搞反 $\int \tan x\,dx$ 的负号，更会导致 $\int \tan^3 x\,dx$ 与 $\int_0^{\pi/3} x\tan^2 x\,dx$ 中的对数项符号连锁出错。</li>
            <li><em>正确写法：</em> 先化 $\tan^2 x = \sec^2 x - 1$，熟记 $\int \tan x\,dx = -\log|\cos x| + C$，算出原函数后求导验正负，不定积分收笔必带 $+C$。</li>
          </ul>
        </li>
        <li><strong>高频错解诊断二（讲义 11.2 节与 11.4 节核心红线）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 不声明分支就写 $\sqrt{\cos^2 t} = \cos t$，对 $\int_0^1 \frac{1}{\sqrt{1-x^2}}\,dx$ 不写极限直接代 $1$，或声称奇函数 $\int_{-1}^1 \frac{1}{x}\,dx = 0$。</li>
            <li><em>为什么错：</em> 余弦为负时 $\sqrt{\cos^2 t} = |\cos t| = -\cos t$；$x = 1$ 是倒数根式的无界奇点；而奇偶对称命题 11.13 在 $f \notin \mathcal{R}([-a, a])$ 时完全失效。</li>
            <li><em>正确写法：</em> 三角换元必写 $t \in (-\pi/2, \pi/2)$，无界端点必写 $\lim_{b\to 1^-}$，用奇偶性前必先确认 $[-a, a]$ 对称且被积函数有界可积。</li>
          </ul>
        </li>
      </ul>`
    }
  ],
  practiceQuestions: [
    {
      id: "mfc-ch11-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2025–26 Exam · Question 3(c) [4 marks]",
      sourceTagZh: "2025–26 真题 · 第 3(c) 题 [4 分]（正切平方不定积分与适用区间）",
      questionEn: String.raw`<p>Compute the indefinite integral from the 2025–26 examination paper, stating the open intervals on which your formula holds and verifying your answer by differentiation:</p>
      $$\int \tan^2 x\,dx \qquad \text{[4 marks]}$$`,
      questionZh: String.raw`<p>计算 2025–26 学年期末真题中的不定积分，指明公式适用的连通开区间，并通过求导验算答案：</p>
      $$\int \tan^2 x\,dx \qquad \text{[4 分]}$$`,
      hintEn: String.raw`First identify the connected open intervals on which $\cos x \neq 0$. Rather than using double-angle reduction, use the Pythagorean identity relating $\tan^2 x$ and $\sec^2 x$ together with $(\tan x)' = \sec^2 x$, and remember the constant of integration.`,
      hintZh: String.raw`先确定满足 $\cos x \neq 0$ 的各个连通开区间；切勿套倍角降幂，改用联系 $\tan^2 x$ 与 $\sec^2 x$ 的勾股恒等式并结合 $(\tan x)' = \sec^2 x$ 求解，收笔勿漏积分常数。`,
      answerShortEn: String.raw`$\tan x - x + C$ (on any single open interval $\bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$, $k \in \mathbb{Z}$).`,
      answerShortZh: String.raw`$\tan x - x + C$（在任一单个开区间 $\bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr),\ k \in \mathbb{Z}$ 上成立）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Convert $\tan^2 x$ into $\sec^2 x - 1$ via the Pythagorean identity so that $\sec^2 x = (\tan x)'$ integrates immediately.</p>
      <ol>
        <li><strong>Domain &amp; identity rewrite:</strong> The integrand $\tan^2 x = \frac{\sin^2 x}{\cos^2 x}$ is defined wherever $\cos x \neq 0$, i.e. on each open interval $I_k = \bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$ ($k \in \mathbb{Z}$). On $I_k$,
        $$\tan^2 x = \frac{1 - \cos^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} - 1 = \sec^2 x - 1.$$</li>
        <li><strong>Term-by-term antidifferentiation on $I_k$:</strong> Using $\int \sec^2 x\,dx = \tan x + C$ (Elementary Primitives Table, p. 109) and $\int 1\,dx = x + C$:
        $$\int \tan^2 x\,dx = \int (\sec^2 x - 1)\,dx = \tan x - x + C, \qquad C \in \mathbb{R}.$$</li>
        <li><strong>Differentiation check:</strong> On $I_k$, $\frac{d}{dx}(\tan x - x + C) = \sec^2 x - 1 = (1 + \tan^2 x) - 1 = \tan^2 x$.</li>
      </ol>
      <p><strong>Method Summary (2025–26 Examiner Feedback):</strong> Power reduction $\sin^2 x = \frac{1-\cos(2x)}{2}$ is for $\sin^2 x$ and $\cos^2 x$, whereas $\tan^2 x$ always uses $\tan^2 x = \sec^2 x - 1$! This result also serves directly as the building block $v(x) = \tan x - x$ for Question 3(d).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 利用正切–正割勾股恒等式将 $\tan^2 x$ 改写为 $\sec^2 x - 1$，直接逆用 $(\tan x)' = \sec^2 x$ 积出。</p>
      <ol>
        <li><strong>确定适用开区间与恒等变形：</strong> 被积函数在 $\cos x \neq 0$ 处有定义，任取单个连通开区间 $I_k = \bigl(-\frac{\pi}{2} + k\pi,\, \frac{\pi}{2} + k\pi\bigr)$（$k \in \mathbb{Z}$），其上恒有：
        $$\tan^2 x = \frac{\sin^2 x}{\cos^2 x} = \frac{1 - \cos^2 x}{\cos^2 x} = \sec^2 x - 1.$$</li>
        <li><strong>逐项求原函数：</strong> 查基本原函数表（讲义 p. 109）$\int \sec^2 x\,dx = \tan x + C$，得：
        $$\int \tan^2 x\,dx = \int (\sec^2 x - 1)\,dx = \tan x - x + C, \qquad C \in \mathbb{R}.$$</li>
        <li><strong>求导验算：</strong> 在 $I_k$ 上，$\frac{d}{dx}(\tan x - x + C) = \sec^2 x - 1 = \tan^2 x$。</li>
      </ol>
      <p><strong>方法总结（2025–26 考官 Feedback）：</strong> 看到 $\sin^2 x, \cos^2 x$ 想二倍角降幂 (11.1)，看到 $\tan^2 x$ 则条件反射想 $\sec^2 x - 1$！且本题结论恰是同卷紧接着第 3(d) 题分部积分的核心铺垫。</p>`
    },
    {
      id: "mfc-ch11-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted Exercise · Section 11.1 Odd-Power Substitution vs. Even-Power Reduction",
      sourceTagZh: "改编基础题 · 11.1 节奇次幂凑微分与倍角偶次降幂对比训练",
      questionEn: String.raw`<p>Evaluate the following two trigonometric integrals by selecting the appropriate strategy from Section 11.1:</p>
      <p>(a) $\displaystyle\int \sin^2 x \cos^3 x\,dx$ &emsp;&emsp;&emsp; (b) $\displaystyle\int_0^{\pi/4} \sin^2(2x)\,dx$</p>`,
      questionZh: String.raw`<p>选用 11.1 节中恰当的三角积分策略计算下列两题：</p>
      <p>(a) $\displaystyle\int \sin^2 x \cos^3 x\,dx$ &emsp;&emsp;&emsp; (b) $\displaystyle\int_0^{\pi/4} \sin^2(2x)\,dx$</p>`,
      hintEn: String.raw`Match each integrand to Section 11.1's parity rules: in (a), one trigonometric factor carries an odd power so peel off a single factor to form $du$ and express the remaining even power via $\sin^2 x + \cos^2 x = 1$; in (b), apply the power-reduction identity (Equation 11.1) with angle $\theta = 2x$.`,
      hintZh: String.raw`对照 11.1 节的幂次判别规则：(a) 中余弦为奇次幂，可拆出一个一次因子凑微分 $du$，并用 $\sin^2 x + \cos^2 x = 1$ 改写其余偶次幂；(b) 中纯偶次平方可将角 $\theta = 2x$ 代入降幂公式 (11.1) 求解。`,
      answerShortEn: String.raw`(a) $\frac{\sin^3 x}{3} - \frac{\sin^5 x}{5} + C$; (b) $\frac{\pi}{8}$.`,
      answerShortZh: String.raw`(a) $\frac{\sin^3 x}{3} - \frac{\sin^5 x}{5} + C$；(b) $\frac{\pi}{8}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Separate one $\cos x$ factor for $u = \sin x$ in the odd-power product (a), and apply double-angle power reduction $\sin^2(2x) = \frac{1 - \cos(4x)}{2}$ in the pure even power (b).</p>
      <ol>
        <li><strong>Part (a) — Odd power of cosine on $\mathbb{R}$:</strong> Write $\cos^3 x = (1 - \sin^2 x)\cos x$ and set $u = \sin x$, so $du = \cos x\,dx$ (positive sign!):
        $$\int \sin^2 x \cos^3 x\,dx = \int \sin^2 x(1 - \sin^2 x)\cos x\,dx = \int (u^2 - u^4)\,du = \frac{u^3}{3} - \frac{u^5}{5} + C = \frac{\sin^3 x}{3} - \frac{\sin^5 x}{5} + C.$$
        <em>Check:</em> $\cos x \cdot \sin^2 x - \cos x \cdot \sin^4 x = \sin^2 x(1 - \sin^2 x)\cos x = \sin^2 x \cos^3 x$.</li>
        <li><strong>Part (b) — Even power on $[0, \pi/4]$:</strong> Substituting $\theta = 2x$ into Equation (11.1) gives $\sin^2(2x) = \frac{1 - \cos(4x)}{2}$, which is continuous on $[0, \pi/4]$:
        $$\int_0^{\pi/4} \sin^2(2x)\,dx = \frac{1}{2}\int_0^{\pi/4} \bigl(1 - \cos(4x)\bigr)\,dx = \left[\frac{x}{2} - \frac{\sin(4x)}{8}\right]_0^{\pi/4} = \left(\frac{\pi}{8} - \frac{\sin\pi}{8}\right) - 0 = \frac{\pi}{8}.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Notice the sign symmetry between Example 11.1 ($u = \cos x \implies du = -\sin x\,dx$, flipping $(1-u^2)$ to $u^2-1$) and Part (a) ($u = \sin x \implies du = +\cos x\,dx$, keeping $1-u^2$ unchanged).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> (a) 奇次余弦拆出一个 $\cos x$ 凑 $d(\sin x)$（无需变号！）；(b) 纯偶次平方用倍角降幂化为四倍角一次余弦 $\cos(4x)$。</p>
      <ol>
        <li><strong>(a) 分离奇次余弦因子（定义域 $\mathbb{R}$）：</strong> 改写 $\cos^3 x = (1 - \sin^2 x)\cos x$，令 $u = \sin x$，则 $du = +\cos x\,dx$：
        $$\int \sin^2 x \cos^3 x\,dx = \int \sin^2 x(1 - \sin^2 x)\cos x\,dx = \int (u^2 - u^4)\,du = \frac{\sin^3 x}{3} - \frac{\sin^5 x}{5} + C.$$
        <em>求导验算：</em> $\sin^2 x\cos x - \sin^4 x\cos x = \sin^2 x(1 - \sin^2 x)\cos x = \sin^2 x\cos^3 x$。</li>
        <li><strong>(b) 二倍角降幂求定积分：</strong> 在式 (11.1) 中以 $2x$ 替换 $x$ 得 $\sin^2(2x) = \frac{1 - \cos(4x)}{2}$，在 $[0, \pi/4]$ 上连续：
        $$\int_0^{\pi/4} \sin^2(2x)\,dx = \frac{1}{2}\int_0^{\pi/4} \bigl(1 - \cos(4x)\bigr)\,dx = \left[\frac{x}{2} - \frac{\sin(4x)}{8}\right]_0^{\pi/4} = \left(\frac{\pi}{8} - 0\right) - 0 = \frac{\pi}{8}.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 将本题 (a) 与例 11.1 对照记忆：$u = \sin x$ 时 $du = +\cos x\,dx$ 保持 $u^2 - u^4$ 正号，而 $u = \cos x$ 时 $du = -\sin x\,dx$ 会使括号反转成 $u^4 - u^2$。</p>`
    },
    {
      id: "mfc-ch11-q3",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Conceptual Check · Prop. 11.13 Discontinuous Integrable Odd Functions vs. Interior Poles",
      sourceTagZh: "概念辨析题 · 命题 11.13 跳跃间断奇函数可积抵消 vs 内部奇点无界发散判别",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>, giving a rigorous justification in each case:</p>
      <p>(a) Define $g : [-1, 1] \to \mathbb{R}$ by $g(x) = \operatorname{sgn}(x)\cos x$ (where $\operatorname{sgn}(0) = 0$ and $\operatorname{sgn}(x) = x/|x|$ for $x \neq 0$). Although $g$ has a jump discontinuity at $x = 0$, $g$ is Riemann integrable on $[-1, 1]$ and $\int_{-1}^1 g(x)\,dx = 0$.</p>
      <p>(b) Since $h(x) = \dfrac{1}{x^3}$ satisfies $h(-x) = -h(x)$ for every $x \in \mathbb{R} \setminus \{0\}$, the improper integral $\int_{-1}^1 \dfrac{1}{x^3}\,dx$ converges and equals $0$.</p>`,
      questionZh: String.raw`<p>判断下列两个命题的<strong>正误（True / False）</strong>，并分别给出严格理由：</p>
      <p>(a) 在 $[-1, 1]$ 上定义 $g(x) = \operatorname{sgn}(x)\cos x$（其中 $\operatorname{sgn}(0) = 0$，$x \neq 0$ 时 $\operatorname{sgn}(x) = x/|x|$）。尽管 $g$ 在 $x = 0$ 处有跳跃间断点，但 $g$ 在 $[-1, 1]$ 上黎曼可积且 $\int_{-1}^1 g(x)\,dx = 0$。</p>
      <p>(b) 因为 $h(x) = \dfrac{1}{x^3}$ 对一切 $x \in \mathbb{R} \setminus \{0\}$ 满足 $h(-x) = -h(x)$，所以反常积分 $\int_{-1}^1 \dfrac{1}{x^3}\,dx$ 收敛且等于 $0$。</p>`,
      hintEn: String.raw`Check the exact hypothesis of Proposition 11.13 ($f \in \mathcal{R}([-a, a])$, without requiring continuity) for (a), and check Definition 9.17 (independent convergence of the two one-sided improper integrals split at $x = 0$) for (b).`,
      hintZh: String.raw`(a) 核查命题 11.13 的精确前提（仅要求 $f \in \mathcal{R}([-a, a])$，不要求连续）；(b) 对照第 9 章定义 9.17，在内部奇点 $x = 0$ 处拆分为两个单侧反常积分检验其是否各自独立收敛。`,
      answerShortEn: String.raw`(a) True ($g \in \mathcal{R}([-1, 1])$ and $g$ is odd, so Prop. 11.13 gives $0$); (b) False (both one-sided improper integrals diverge to $-\infty$ and $+\infty$).`,
      answerShortZh: String.raw`(a) 正确 True（$g \in \mathcal{R}([-1, 1])$ 且为奇函数，由命题 11.13 得 $0$）；(b) 错误 False（两侧单侧反常积分分别发散至 $-\infty$ 与 $+\infty$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Proposition 11.13 requires Riemann integrability (not continuity!), which holds across a bounded jump in (a) but fails completely at an unbounded pole in (b).</p>
      <ol>
        <li><strong>Part (a) is True:</strong> On $[-1, 0)$, $g(x) = -\cos x$ extends continuously to $[-1, 0]$, so $g \in \mathcal{R}([-1, 0])$ by single-point modification (Proposition 8.14); likewise on $(0, 1]$, $g(x) = \cos x$ agrees except at $0$ with $\cos x \in \mathcal{R}([0, 1])$, so $g \in \mathcal{R}([-1, 1])$ by additivity (Theorem 8.13). Moreover, for all $x \in [-1, 1]$,
        $$g(-x) = \operatorname{sgn}(-x)\cos(-x) = \bigl(-\operatorname{sgn}(x)\bigr)\cos x = -g(x),$$
        so $g$ is odd on $[-1, 1]$. Since Proposition 11.13 requires <em>only</em> $g \in \mathcal{R}([-1, 1])$, $\int_{-1}^1 g(x)\,dx = 0$ (verified directly: $[-\sin x]_{-1}^0 + [\sin x]_0^1 = (-\sin 0 + \sin(-1)) + (\sin 1 - \sin 0) = 0$).</li>
        <li><strong>Part (b) is False:</strong> $h(x) = x^{-3}$ is undefined and unbounded at $x = 0 \in [-1, 1]$, so Proposition 11.13 does not apply. By Definition 9.17, $\int_{-1}^1 x^{-3}\,dx$ converges if and only if both one-sided limits converge independently. For $\varepsilon \in (0, 1)$:
        $$\lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-3}\,dx = \lim_{\varepsilon\to 0^+}\left[-\frac{1}{2x^2}\right]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\left(\frac{1}{2\varepsilon^2} - \frac{1}{2}\right) = +\infty, \qquad \lim_{\varepsilon\to 0^+}\int_{-1}^{-\varepsilon} x^{-3}\,dx = \lim_{\varepsilon\to 0^+}\left[-\frac{1}{2x^2}\right]_{-1}^{-\varepsilon} = \lim_{\varepsilon\to 0^+}\left(\frac{1}{2} - \frac{1}{2\varepsilon^2}\right) = -\infty.$$
        Since both pieces diverge, $\int_{-1}^1 \frac{1}{x^3}\,dx$ <strong>diverges</strong>.</li>
      </ol>
      <p><strong>Method Summary:</strong> Jump discontinuities preserve boundedness and Riemann integrability (so oddness still cancels to $0$), whereas unbounded poles violate integrability and require independent improper limits.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 命题 11.13 的分水岭是“有界黎曼可积”而非“连续”——(a) 的跳跃间断有界可积故对称抵消成立，(b) 的三阶极点无界且单侧极限发散。</p>
      <ol>
        <li><strong>(a) 正确（True）：</strong> 在 $[-1, 0]$ 上 $g$ 仅在单点 $0$ 处与连续函数 $-\cos x$ 不同，由单点修改不改变可积性（命题 8.14）知 $g \in \mathcal{R}([-1, 0])$；同理 $g \in \mathcal{R}([0, 1])$，由区间可加性（定理 8.13）知 $g \in \mathcal{R}([-1, 1])$。又对一切 $x \in [-1, 1]$ 有 $g(-x) = \operatorname{sgn}(-x)\cos(-x) = -\operatorname{sgn}(x)\cos x = -g(x)$，即 $g$ 为奇函数。因命题 11.13 仅需黎曼可积，立得 $\int_{-1}^1 g(x)\,dx = 0$（直接分段积分验算亦得 $[-\sin x]_{-1}^0 + [\sin x]_0^1 = (-\sin 0 + \sin(-1)) + (\sin 1 - \sin 0) = 0$）。</li>
        <li><strong>(b) 错误（False）：</strong> $h(x) = x^{-3}$ 在内部点 $x = 0$ 无定义且无界，不满足命题 11.13 前提。按定义 9.17 拆为两段独立考察（$0 < \varepsilon < 1$）：
        $$\lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-3}\,dx = \lim_{\varepsilon\to 0^+}\left[-\frac{1}{2x^2}\right]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}\left(\frac{1}{2\varepsilon^2} - \frac{1}{2}\right) = +\infty, \qquad \lim_{\varepsilon\to 0^+}\int_{-1}^{-\varepsilon} x^{-3}\,dx = \lim_{\varepsilon\to 0^+}\left[-\frac{1}{2x^2}\right]_{-1}^{-\varepsilon} = \lim_{\varepsilon\to 0^+}\left(\frac{1}{2} - \frac{1}{2\varepsilon^2}\right) = -\infty.$$
        两段均发散，故 $\int_{-1}^1 \frac{1}{x^3}\,dx$ <strong>发散</strong>，绝不等于 $0$。</li>
      </ol>
      <p><strong>方法总结：</strong> 有限个有界跳跃点不影响达布反射对称性（命题 11.13 照常生效）；无界极点则破坏黎曼可积性，绝不可用奇偶抵消绕过反常极限。</p>`
    },
    {
      id: "mfc-ch11-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2019–20 Exam · Section D Question 12(a)(ii) [4 marks]",
      sourceTagZh: "2019–20 真题 · Section D 第 12(a)(ii) 题 [4 分]（正切三次幂积分双解对比与常数等价性）",
      questionEn: String.raw`<p>Compute the indefinite integral from the 2019–20 examination paper:</p>
      $$\int (\tan x)^3\,dx, \qquad \text{where } \tan x = \frac{\sin x}{\cos x} \quad \text{[4 marks]}$$
      <p>Present both (i) the tangent–secant identity method and (ii) the cosine substitution $u = \cos x$, and verify algebraically that both answers define the exact same family of primitives on every open interval where $\cos x \neq 0$.</p>`,
      questionZh: String.raw`<p>计算 2019–20 学年期末真题中的不定积分：</p>
      $$\int (\tan x)^3\,dx, \qquad \text{其中 } \tan x = \frac{\sin x}{\cos x} \quad \text{[4 分]}$$
      <p>请同时给出 (i) 正切–正割恒等变形法与 (ii) 余弦换元法 $u = \cos x$，并从代数上验证两种形式在每个满足 $\cos x \neq 0$ 的连通开区间上表示同一个原函数族。</p>`,
      hintEn: String.raw`For (i), split off $\tan^2 x$ and apply the tangent–secant Pythagorean identity together with Example 11.4 (watching the sign of $\int \tan x\,dx$). For (ii), separate one $\sin x\,dx$ factor in the numerator for $u = \cos x$, then compare the two primitives via $1 + \tan^2 x = \sec^2 x$.`,
      hintZh: String.raw`法 (i) 拆出 $\tan^2 x$ 套用正切–正割勾股恒等式并结合例 11.4（留意 $\int \tan x\,dx$ 的负号）；法 (ii) 在分子拆出一个 $\sin x\,dx$ 因子配合换元 $u = \cos x$，最后利用 $1 + \tan^2 x = \sec^2 x$ 验证两族原函数仅差常数。`,
      answerShortEn: String.raw`$\frac{1}{2}\tan^2 x + \log|\cos x| + C$ (equivalently $\frac{1}{2\cos^2 x} + \log|\cos x| + \widetilde{C}$, on any single open interval where $\cos x \neq 0$).`,
      answerShortZh: String.raw`$\frac{1}{2}\tan^2 x + \log|\cos x| + C$（等价于 $\frac{1}{2\cos^2 x} + \log|\cos x| + \widetilde{C}$，在满足 $\cos x \neq 0$ 的任一单个开区间上成立）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Either split $\tan^2 x = \sec^2 x - 1$ to pair $\tan x\sec^2 x$ with $-\tan x$, or follow the exam paper's hint $\tan x = \frac{\sin x}{\cos x}$ and peel off the odd sine factor $\sin x\,dx = -d(\cos x)$.</p>
      <ol>
        <li><strong>Method (i) — Tangent–secant split on any single interval where $\cos x \neq 0$:</strong> Using $\tan^2 x = \sec^2 x - 1$, Example 11.3, and Example 11.4 ($\int \tan x\,dx = -\log|\cos x| + C$):
        $$\int \tan^3 x\,dx = \int \tan x(\sec^2 x - 1)\,dx = \int \tan x\sec^2 x\,dx - \int \tan x\,dx = \frac{1}{2}\tan^2 x - \bigl(-\log|\cos x|\bigr) + C_1 = \frac{1}{2}\tan^2 x + \log|\cos x| + C_1.$$</li>
        <li><strong>Method (ii) — Cosine substitution $u = \cos x$ ($du = -\sin x\,dx$):</strong> Write $\tan^3 x = \frac{\sin^3 x}{\cos^3 x} = \frac{(1 - \cos^2 x)\sin x}{\cos^3 x}$:
        $$\int \tan^3 x\,dx = -\int \frac{1 - u^2}{u^3}\,du = \int \left(-u^{-3} + \frac{1}{u}\right)\,du = \frac{1}{2u^2} + \log|u| + C_2 = \frac{1}{2\cos^2 x} + \log|\cos x| + C_2.$$</li>
        <li><strong>Equivalence &amp; differentiation check:</strong> Because $\frac{1}{2\cos^2 x} = \frac{1}{2}\sec^2 x = \frac{1}{2}(1 + \tan^2 x) = \frac{1}{2}\tan^2 x + \frac{1}{2}$, setting $C_1 = C_2 + \frac{1}{2}$ matches the two families identically on every interval $\bigl(-\frac{\pi}{2}+k\pi,\, \frac{\pi}{2}+k\pi\bigr)$. Differentiating $\frac{1}{2}\tan^2 x + \log|\cos x|$ gives $\tan x\sec^2 x - \tan x = \tan x(\sec^2 x - 1) = \tan^3 x$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Notice that the exam paper explicitly printed "where $\tan x = \frac{\sin x}{\cos x}$" to remind candidates that odd powers of $\tan x$ are also odd-sine rational expressions in $u = \cos x$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 既可用 $\tan^2 x = \sec^2 x - 1$ 拆成例 11.3 与例 11.4 之差，也可顺着原卷提示 $\tan x = \frac{\sin x}{\cos x}$ 拆出奇次正弦因子令 $u = \cos x$ 换元。</p>
      <ol>
        <li><strong>解法 (i) —— 正切–正割拆项法（在 $\cos x \neq 0$ 的单个开区间上）：</strong> 代入 $\tan^2 x = \sec^2 x - 1$，结合例 11.3 与例 11.4（注意减去 $-\log|\cos x|$ 负负得正！）：
        $$\int \tan^3 x\,dx = \int \tan x(\sec^2 x - 1)\,dx = \int \tan x\sec^2 x\,dx - \int \tan x\,dx = \frac{1}{2}\tan^2 x + \log|\cos x| + C_1.$$</li>
        <li><strong>解法 (ii) —— 奇次正弦凑余弦微分法：</strong> 改写 $\tan^3 x = \frac{(1 - \cos^2 x)\sin x}{\cos^3 x}$，令 $u = \cos x,\ du = -\sin x\,dx$：
        $$\int \tan^3 x\,dx = -\int \frac{1 - u^2}{u^3}\,du = \int \left(-u^{-3} + \frac{1}{u}\right)\,du = \frac{1}{2u^2} + \log|u| + C_2 = \frac{1}{2\cos^2 x} + \log|\cos x| + C_2.$$</li>
        <li><strong>两解等价性与求导验算：</strong> 由 $\frac{1}{2\cos^2 x} = \frac{1}{2}\sec^2 x = \frac{1}{2}\tan^2 x + \frac{1}{2}$，只需令 $C_1 = C_2 + \frac{1}{2}$，两式在每个单支开区间上表示完全相同的原函数族。求导验算：$\bigl(\frac{1}{2}\tan^2 x + \log|\cos x|\bigr)' = \tan x\sec^2 x - \tan x = \tan^3 x$。</li>
      </ol>
      <p><strong>方法总结：</strong> 2019–20 原卷特意印出“where $\tan x = \frac{\sin x}{\cos x}$”，正是暗示所有奇次幂 $\tan^{2k+1} x = \frac{(1-\cos^2 x)^k\sin x}{\cos^{2k+1}x}$ 都能通过 $u = \cos x$ 一步化为幂函数与 $1/u$ 的积分！</p>`
    },
    {
      id: "mfc-ch11-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2025–26 Exam · Question 3(d) [5 marks]",
      sourceTagZh: "2025–26 真题 · 第 3(d) 题 [5 分]（三角恒等变形串联定积分分部积分）",
      questionEn: String.raw`<p>Compute the following definite integral from the 2025–26 examination paper:</p>
      $$\int_0^{\pi/3} x\tan^2 x\,dx.$$
      <p>Recall that $\cos(\pi/3) = 1/2$ and $\tan(\pi/3) = \sqrt{3}$. <code>[5 marks]</code></p>`,
      questionZh: String.raw`<p>计算 2025–26 学年期末真题中的定积分：</p>
      $$\int_0^{\pi/3} x\tan^2 x\,dx.$$
      <p>提示：$\cos(\pi/3) = 1/2$，$\tan(\pi/3) = \sqrt{3}$。 <code>[5 分]</code></p>`,
      hintEn: String.raw`Verify continuity on $[0, \pi/3]$ first. Rewrite $\tan^2 x$ via the tangent–secant Pythagorean identity so the integral splits into a simple polynomial term and an $x\sec^2 x$ term suited to Integration by Parts (Theorem 10.8), paying close attention to minus signs.`,
      hintZh: String.raw`先核验被积函数在 $[0, \pi/3]$ 上的连续性；再用正切–正割勾股恒等式改写 $\tan^2 x$，将原积分拆为一次幂项与适合套用分部积分（定理 10.8）的 $x\sec^2 x$ 项，代值时仔细核对多重负号。`,
      answerShortEn: String.raw`$\dfrac{\pi\sqrt{3}}{3} - \dfrac{\pi^2}{18} - \log 2$.`,
      answerShortZh: String.raw`$\dfrac{\pi\sqrt{3}}{3} - \dfrac{\pi^2}{18} - \log 2$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Split $x\tan^2 x = x\sec^2 x - x$ before integrating by parts so that you only integrate $\tan x$ once and avoid double-negation errors on the quadratic $x^2$ term.</p>
      <ol>
        <li><strong>Continuity &amp; algebraic split:</strong> On $[0, \pi/3] \subset (-\pi/2, \pi/2)$, $\cos x \ge \cos(\pi/3) = \frac{1}{2} > 0$, so $x\tan^2 x$ is continuous (proper Riemann integral). Using $\tan^2 x = \sec^2 x - 1$:
        $$\int_0^{\pi/3} x\tan^2 x\,dx = \int_0^{\pi/3} x\sec^2 x\,dx - \int_0^{\pi/3} x\,dx = \int_0^{\pi/3} x\sec^2 x\,dx - \left[\frac{x^2}{2}\right]_0^{\pi/3} = \int_0^{\pi/3} x\sec^2 x\,dx - \frac{\pi^2}{18}.$$</li>
        <li><strong>Integration by parts on $\int_0^{\pi/3} x\sec^2 x\,dx$:</strong> Apply Theorem 10.8 with $u(x) = x$ ($u'(x) = 1$) and $v'(x) = \sec^2 x$ ($v(x) = \tan x$), then use Example 11.4 ($\int \tan x\,dx = -\log\cos x + C$ since $\cos x > 0$ on $[0, \pi/3]$):
        $$\int_0^{\pi/3} x\sec^2 x\,dx = \bigl[x\tan x\bigr]_0^{\pi/3} - \int_0^{\pi/3} \tan x\,dx = \left(\frac{\pi}{3}\sqrt{3} - 0\right) - \bigl[-\log(\cos x)\bigr]_0^{\pi/3}$$
        $$= \frac{\pi\sqrt{3}}{3} + \Bigl(\log\cos\frac{\pi}{3} - \log\cos 0\Bigr) = \frac{\pi\sqrt{3}}{3} + \log\frac{1}{2} - 0 = \frac{\pi\sqrt{3}}{3} - \log 2.$$</li>
        <li><strong>Combine &amp; sign sanity check:</strong> Subtracting $\frac{\pi^2}{18}$ gives
        $$\int_0^{\pi/3} x\tan^2 x\,dx = \frac{\pi\sqrt{3}}{3} - \frac{\pi^2}{18} - \log 2 \qquad (\approx 1.81380 - 0.54831 - 0.69315 = 0.57234 > 0, \text{ consistent with } x\tan^2 x \ge 0!).$$
        <em>(Alternative check using Q1 directly with $u = x,\ v = \tan x - x$: $\bigl[x(\tan x - x)\bigr]_0^{\pi/3} - \int_0^{\pi/3}(\tan x - x)\,dx = \bigl(\frac{\pi\sqrt{3}}{3} - \frac{\pi^2}{9}\bigr) - \bigl(\log 2 - \frac{\pi^2}{18}\bigr) = \frac{\pi\sqrt{3}}{3} - \frac{\pi^2}{18} - \log 2$.)</em></li>
      </ol>
      <p><strong>Method Summary (2025–26 Examiner Feedback):</strong> Notice why the exam paper supplied $\cos(\pi/3) = 1/2$ as well as $\tan(\pi/3) = \sqrt{3}$: $\tan(\pi/3)$ enters the boundary term $x\tan x$, while $\cos(\pi/3) = 1/2$ enters $-\log(\cos x)$ to produce $\log 2$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先用 $\tan^2 x = \sec^2 x - 1$ 将原积分拆成 $\int_0^{\pi/3} x\sec^2 x\,dx - \int_0^{\pi/3} x\,dx$，再对第一项分部积分，可有效规避多重括号负号算错！</p>
      <ol>
        <li><strong>连续性核验与拆项：</strong> 在 $[0, \pi/3] \subset (-\pi/2, \pi/2)$ 上 $\cos x \ge \frac{1}{2} > 0$，被积函数连续。代入 $\tan^2 x = \sec^2 x - 1$：
        $$\int_0^{\pi/3} x\tan^2 x\,dx = \int_0^{\pi/3} x\sec^2 x\,dx - \left[\frac{x^2}{2}\right]_0^{\pi/3} = \int_0^{\pi/3} x\sec^2 x\,dx - \frac{\pi^2}{18}.$$</li>
        <li><strong>对 $\int_0^{\pi/3} x\sec^2 x\,dx$ 分部积分：</strong> 取 $u(x) = x\ (u' = 1)$，$v'(x) = \sec^2 x\ (v = \tan x)$，并调用例 11.4（在 $[0, \pi/3]$ 上 $\cos x > 0$，故 $\int \tan x\,dx = -\log\cos x + C$）：
        $$\int_0^{\pi/3} x\sec^2 x\,dx = \bigl[x\tan x\bigr]_0^{\pi/3} - \int_0^{\pi/3} \tan x\,dx = \frac{\pi\sqrt{3}}{3} - \bigl[-\log(\cos x)\bigr]_0^{\pi/3}$$
        $$= \frac{\pi\sqrt{3}}{3} + \Bigl(\log\frac{1}{2} - \log 1\Bigr) = \frac{\pi\sqrt{3}}{3} - \log 2.$$</li>
        <li><strong>合并结论与数值正负检验：</strong>
        $$\int_0^{\pi/3} x\tan^2 x\,dx = \frac{\pi\sqrt{3}}{3} - \frac{\pi^2}{18} - \log 2 \qquad (\approx 1.81380 - 0.54831 - 0.69315 = 0.57234 > 0,\text{ 与 }x\tan^2 x \ge 0\text{ 吻合！}).$$
        <em>（若直接套第 1 题结果取 $u = x,\ v = \tan x - x$，则为 $\bigl(\frac{\pi\sqrt{3}}{3} - \frac{\pi^2}{9}\bigr) - \bigl(\log 2 - \frac{\pi^2}{18}\bigr) = \frac{\pi\sqrt{3}}{3} - \frac{\pi^2}{18} - \log 2$，结果完全一致。）</em></li>
      </ol>
      <p><strong>方法总结（2025–26 考官 Feedback）：</strong> 考卷题干同时给出 $\tan(\pi/3) = \sqrt{3}$ 与 $\cos(\pi/3) = 1/2$ 其实是绝佳的“自检路标”——如果你的答案里没出现 $\log 2$，说明你漏掉了 $\int \tan x\,dx = -\log|\cos x|$！</p>`
    },
    {
      id: "mfc-ch11-q6",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "Diagnostic MCQ · Section 11.2 & Exer. 11.8(4) Wrong-Branch Sign Reversal",
      sourceTagZh: "错解诊断选择题 · 11.2 节与习题 11.8(4) 负余弦分支 (π/2, 3π/2) 符号反转剖析",
      questionEn: String.raw`<p>To evaluate $J = \displaystyle\int_{-1/2}^{1/2} \sqrt{1 - x^2}\,dx$, a student substitutes $x = \sin t$ using the branch $t \in \bigl[\frac{5\pi}{6}, \frac{7\pi}{6}\bigr] \subset \bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ (noting $\sin\frac{7\pi}{6} = -\frac{1}{2}$ and $\sin\frac{5\pi}{6} = \frac{1}{2}$) and writes:</p>
      $$J \stackrel{(?)}{=} \int_{7\pi/6}^{5\pi/6} (\cos t)(\cos t)\,dt = \int_{7\pi/6}^{5\pi/6} \cos^2 t\,dt = -\left(\frac{\pi}{6} + \frac{\sqrt{3}}{4}\right).$$
      <p>Which statement <strong>best</strong> diagnoses the student's calculation and gives the true value of $J$?</p>
      <ul>
        <li><strong>(A)</strong> Theorem 10.2 requires $dx = |\cos t|\,dt$ rather than $\cos t\,dt$; fixing $dx = -\cos t\,dt$ gives $J = \frac{\pi}{6} + \frac{\sqrt{3}}{4}$.</li>
        <li><strong>(B)</strong> Definite substitution forbids reversed bounds $\frac{7\pi}{6} > \frac{5\pi}{6}$; flipping the limits while keeping the integrand $\cos^2 t$ is the required rule.</li>
        <li><strong>(C)</strong> Both $dx = \cos t\,dt$ and the oriented bounds $\frac{7\pi}{6} \to \frac{5\pi}{6}$ are valid in Theorem 10.2, <em>but</em> on $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ we have $\cos t < 0$, so $\sqrt{1 - \sin^2 t} = |\cos t| = -\cos t$, yielding $\int_{7\pi/6}^{5\pi/6} (-\cos^2 t)\,dt = \frac{\pi}{6} + \frac{\sqrt{3}}{4}$.</li>
        <li><strong>(D)</strong> Theorem 10.2 cannot be applied to $x = \sin t$ outside $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ under any circumstances; the true value is $J = \frac{\pi}{3} + \frac{\sqrt{3}}{2}$.</li>
      </ul>`,
      questionZh: String.raw`<p>为计算正常定积分 $J = \displaystyle\int_{-1/2}^{1/2} \sqrt{1 - x^2}\,dx$，某同学选用分支 $t \in \bigl[\frac{5\pi}{6}, \frac{7\pi}{6}\bigr] \subset \bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 令 $x = \sin t$（注意到 $\sin\frac{7\pi}{6} = -\frac{1}{2}$，$\sin\frac{5\pi}{6} = \frac{1}{2}$），并写出：</p>
      $$J \stackrel{(?)}{=} \int_{7\pi/6}^{5\pi/6} (\cos t)(\cos t)\,dt = \int_{7\pi/6}^{5\pi/6} \cos^2 t\,dt = -\left(\frac{\pi}{6} + \frac{\sqrt{3}}{4}\right).$$
      <p>下列哪一项<strong>最准确</strong>地指出了上述推导中的唯一数学错误并给出了 $J$ 的正确值？</p>
      <ul>
        <li><strong>(A)</strong> 定理 10.2 要求微分取绝对值 $dx = |\cos t|\,dt$ 而非 $\cos t\,dt$；改为 $dx = -\cos t\,dt$ 后得 $J = \frac{\pi}{6} + \frac{\sqrt{3}}{4}$。</li>
        <li><strong>(B)</strong> 定积分换元不允许下限大于上限（$\frac{7\pi}{6} > \frac{5\pi}{6}$）；必须强行将上下限对调并保持被积函数 $\cos^2 t$ 不变。</li>
        <li><strong>(C)</strong> 在定理 10.2 中带号微分 $dx = \cos t\,dt$ 与反向定向上下限 $\frac{7\pi}{6} \to \frac{5\pi}{6}$ 完全合法，<strong>唯一错误</strong>在于 $\bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 上 $\cos t < 0$，故 $\sqrt{1 - \sin^2 t} = |\cos t| = -\cos t$，正确积分为 $\int_{7\pi/6}^{5\pi/6} (-\cos^2 t)\,dt = \frac{\pi}{6} + \frac{\sqrt{3}}{4}$。</li>
        <li><strong>(D)</strong> 定理 10.2 在主分支 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 之外绝对不可用，且正确值为 $J = \frac{\pi}{3} + \frac{\sqrt{3}}{2}$。</li>
      </ul>`,
      hintEn: String.raw`Examine the two separate sources of $\cos t$ in the transformed integral: compare how Change of Variables (Theorem 10.2) handles the differential $dx$ and oriented bounds with how $\sqrt{1 - \sin^2 t}$ simplifies when $\cos t < 0$.`,
      hintZh: String.raw`分别审视换元后两个 $\cos t$ 因子的来源：对照定积分换元定理（定理 10.2）对微分 $dx$ 与上下限方向的规定，以及当 $\cos t < 0$ 时算术平方根 $\sqrt{1 - \sin^2 t}$ 的化简规则。`,
      answerShortEn: String.raw`(C) — $\sqrt{1 - \sin^2 t} = |\cos t| = -\cos t$ on $(\pi/2, 3\pi/2)$ while $dx = \cos t\,dt$ keeps its sign; $J = \frac{\pi}{6} + \frac{\sqrt{3}}{4}$.`,
      answerShortZh: String.raw`(C) —— 在 $(\pi/2, 3\pi/2)$ 上 $\sqrt{1 - \sin^2 t} = |\cos t| = -\cos t$，而 $dx = \cos t\,dt$ 保持原符号；正确值 $J = \frac{\pi}{6} + \frac{\sqrt{3}}{4}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Separate the Chain-Rule differential factor $dx = \cos t\,dt$ (which carries NO absolute value in Theorem 10.2) from the radical $\sqrt{1 - \sin^2 t} = |\cos t|$ (which ALWAYS carries an absolute value).</p>
      <ol>
        <li><strong>Checking Theorem 10.2 on $\bigl[\frac{5\pi}{6}, \frac{7\pi}{6}\bigr]$:</strong> Let $\alpha = \frac{7\pi}{6}$ and $\beta = \frac{5\pi}{6}$, so $\sin\alpha = -\frac{1}{2}$ and $\sin\beta = \frac{1}{2}$. By Theorem 10.2 (Equation 10.2), $\int_{-1/2}^{1/2} \sqrt{1 - x^2}\,dx = \int_{7\pi/6}^{5\pi/6} \sqrt{1 - \sin^2 t}\cdot \cos t\,dt$ with signed $t'(t) = \cos t$ and oriented bounds $\frac{7\pi/6} \to \frac{5\pi}{6}$ (ruling out A, B, and D).</li>
        <li><strong>Pinpointing the radical sign error:</strong> On $\bigl[\frac{5\pi}{6}, \frac{7\pi}{6}\bigr] \subset \bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$, $\cos t \le -\frac{\sqrt{3}}{2} < 0$, so $\sqrt{1 - \sin^2 t} = \sqrt{\cos^2 t} = |\cos t| = -\cos t$. Multiplying by $dx = \cos t\,dt$ gives $(-\cos t)(\cos t)\,dt = -\cos^2 t\,dt$:
        $$J = \int_{7\pi/6}^{5\pi/6} (-\cos^2 t)\,dt = \int_{5\pi/6}^{7\pi/6} \cos^2 t\,dt = \left[\frac{t}{2} + \frac{\sin(2t)}{4}\right]_{5\pi/6}^{7\pi/6} = \frac{\pi}{6} + \frac{\frac{\sqrt{3}}{2} - \left(-\frac{\sqrt{3}}{2}\right)}{4} = \frac{\pi}{6} + \frac{\sqrt{3}}{4}.$$</li>
        <li><strong>Cross-check on the standard branch $\bigl[-\frac{\pi}{6}, \frac{\pi}{6}\bigr]$ (plus even symmetry!):</strong> Since $\sqrt{1 - x^2}$ is even, $J = 2\int_0^{1/2}\sqrt{1 - x^2}\,dx = 2\int_0^{\pi/6}\cos^2 t\,dt = 2\left(\frac{\pi}{12} + \frac{\sqrt{3}}{8}\right) = \frac{\pi}{6} + \frac{\sqrt{3}}{4} > 0$, confirming <strong>(C)</strong>.</li>
      </ol>
      <p><strong>Method Summary:</strong> Choosing the principal branch $t \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ is recommended precisely so that $\cos t > 0$ prevents this sign trap from ever arising!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 严格区分“定理 10.2 的带号导数因子 $dx = \cos t\,dt$（绝不加绝对值）”与“算术平方根 $\sqrt{1 - \sin^2 t} = |\cos t|$（必带绝对值）”！</p>
      <ol>
        <li><strong>检验定理 10.2 的合法性（排除 A, B, D）：</strong> 取 $\alpha = \frac{7\pi}{6},\ \beta = \frac{5\pi}{6}$，则 $\sin\alpha = -\frac{1}{2},\ \sin\beta = \frac{1}{2}$。按定理 10.2，一维换元乘的是带本身正负号的 $\cos t\,dt$，且允许上小下大的定向上下限 $\frac{7\pi}{6} \to \frac{5\pi}{6}$，故 A、B、D 对错因的诊断均不成立。</li>
        <li><strong>锁定根式开方符号错误：</strong> 在 $\bigl[\frac{5\pi}{6}, \frac{7\pi}{6}\bigr] \subset \bigl(\frac{\pi}{2}, \frac{3\pi}{2}\bigr)$ 上 $\cos t < 0$，故 $\sqrt{1 - \sin^2 t} = |\cos t| = -\cos t$！与 $dx = \cos t\,dt$ 相乘应得 $-\cos^2 t\,dt$，结合定向约定消去负号：
        $$J = \int_{7\pi/6}^{5\pi/6} (-\cos^2 t)\,dt = \int_{5\pi/6}^{7\pi/6} \cos^2 t\,dt = \left[\frac{t}{2} + \frac{\sin(2t)}{4}\right]_{5\pi/6}^{7\pi/6} = \frac{\pi}{6} + \frac{\frac{\sqrt{3}}{2} - \left(-\frac{\sqrt{3}}{2}\right)}{4} = \frac{\pi}{6} + \frac{\sqrt{3}}{4}.$$</li>
        <li><strong>主值分支与偶对称双验算：</strong> 由偶函数性质及主分支 $t \in [0, \pi/6]$，$J = 2\int_0^{\pi/6}\cos^2 t\,dt = 2\left(\frac{\pi}{12} + \frac{\sqrt{3}}{8}\right) = \frac{\pi}{6} + \frac{\sqrt{3}}{4} > 0$（正函数在 $[-1/2, 1/2]$ 上的积分必为正数，一眼即可发现原错解负号荒谬！），故选 <strong>(C)</strong>。</li>
      </ol>
      <p><strong>方法总结：</strong> 这道诊断题透彻解释了讲义为何将 $t \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 定为标准分支——从源头保证 $\cos t > 0$，一劳永逸免除 $|\cos t|$ 变号烦恼。</p>`
    },
    {
      id: "mfc-ch11-q7",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · General Radius a > 0 Circle vs. Hyperbola Substitutions",
      sourceTagZh: "改编进阶题 · 一般常数半径 a > 0 的三角换元与双曲对数原函数推导",
      questionEn: String.raw`<p>Let $a > 0$ be a fixed positive constant.</p>
      <p>(a) Using the substitution $x = a\sin t$ on an explicitly stated open branch, find $\displaystyle\int \sqrt{a^2 - x^2}\,dx$ for $-a < x < a$, and deduce the exact value of $\displaystyle\int_{-a}^a \sqrt{a^2 - x^2}\,dx$.</p>
      <p>(b) Using the hyperbolic substitution $x = a\sinh t$ ($t \in \mathbb{R}$), prove that on all of $\mathbb{R}$,</p>
      $$\int \frac{1}{\sqrt{a^2 + x^2}}\,dx = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C,$$
      <p>explaining how the factor $1/a$ disappears into the constant of integration and why $x + \sqrt{a^2 + x^2} > 0$ for every $x \in \mathbb{R}$.</p>`,
      questionZh: String.raw`<p>设 $a > 0$ 为固定正实常数。</p>
      <p>(a) 明确声明所取开分支，用换元 $x = a\sin t$ 求开区间 $-a < x < a$ 上的不定积分 $\displaystyle\int \sqrt{a^2 - x^2}\,dx$，并由此求出定积分 $\displaystyle\int_{-a}^a \sqrt{a^2 - x^2}\,dx$。</p>
      <p>(b) 利用双曲换元 $x = a\sinh t$（$t \in \mathbb{R}$），证明在全实轴 $\mathbb{R}$ 上恒有</p>
      $$\int \frac{1}{\sqrt{a^2 + x^2}}\,dx = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C,$$
      <p>说明对数内的分母 $a$ 是如何并入任意常数 $C$ 的，并论证对一切 $x \in \mathbb{R}$ 真数 $x + \sqrt{a^2 + x^2} > 0$。</p>`,
      hintEn: String.raw`In (a), recall the principal open branch from Section 11.2 on which $\cos t > 0$ and $\sin t$ is invertible. In (b), use $\sinh t + \cosh t = e^t$ to solve for $t$ in terms of $x$ and $a$, apply the logarithm quotient rule, and compare $\sqrt{a^2 + x^2}$ with $|x|$ to verify positivity.`,
      hintZh: String.raw`(a) 回忆 11.2 节中保证 $\cos t > 0$ 且正弦函数可逆的主值开区间；(b) 利用 $\sinh t + \cosh t = e^t$ 用 $x$ 与 $a$ 表出 $t$，对商式应用对数运算法则，并通过比较 $\sqrt{a^2 + x^2}$ 与 $|x|$ 的大小论证真数恒正。`,
      answerShortEn: String.raw`(a) $\frac{a^2}{2}\arcsin\left(\frac{x}{a}\right) + \frac{1}{2}x\sqrt{a^2 - x^2} + C$, definite value $\frac{1}{2}\pi a^2$; (b) $\log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$ ($C = C_0 - \log a$).`,
      answerShortZh: String.raw`(a) $\frac{a^2}{2}\arcsin\left(\frac{x}{a}\right) + \frac{1}{2}x\sqrt{a^2 - x^2} + C$，定积分值为 $\frac{1}{2}\pi a^2$；(b) $\log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$（其中 $C = C_0 - \log a$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Scale the unit-radius substitutions by $a > 0$: $x = a\sin t$ on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ clears $\sqrt{a^2 - x^2}$, while $x = a\sinh t$ on $\mathbb{R}$ clears $\sqrt{a^2 + x^2}$ with $\log(U/a) = \log U - \log a$.</p>
      <ol>
        <li><strong>Part (a) — Circle substitution &amp; semicircle area:</strong> For $-a < x < a$, set $x = a\sin t$ on the open branch $-\frac{\pi}{2} < t < \frac{\pi}{2}$. Since $a > 0$ and $\cos t > 0$, we have $dx = a\cos t\,dt$, $\sqrt{a^2 - x^2} = a|\cos t| = a\cos t$, $\sin t = \frac{x}{a}$, $\cos t = \frac{\sqrt{a^2 - x^2}}{a}$, and $t = \arcsin\bigl(\frac{x}{a}\bigr)$. Applying Equation (11.1):
        $$\int \sqrt{a^2 - x^2}\,dx = a^2\int \cos^2 t\,dt = \frac{a^2}{2}\int \bigl(1 + \cos(2t)\bigr)\,dt = \frac{a^2}{2}t + \frac{a^2}{4}\cdot 2\sin t\cos t + C = \frac{a^2}{2}\arcsin\left(\frac{x}{a}\right) + \frac{1}{2}x\sqrt{a^2 - x^2} + C.$$
        Since $F(x) = \frac{a^2}{2}\arcsin\bigl(\frac{x}{a}\bigr) + \frac{1}{2}x\sqrt{a^2 - x^2}$ is continuous on $[-a, a]$ and $F'(x) = \sqrt{a^2 - x^2}$ on $(-a, a)$, Newton–Leibniz (or Proposition 11.13) gives $\int_{-a}^a \sqrt{a^2 - x^2}\,dx = F(a) - F(-a) = \frac{a^2}{2}\cdot\frac{\pi}{2} - \left(-\frac{a^2}{2}\cdot\frac{\pi}{2}\right) = \frac{1}{2}\pi a^2$ (the exact area of a semicircle of radius $a$!).</li>
        <li><strong>Part (b) — Scaled hyperbolic substitution &amp; positivity:</strong> Set $x = a\sinh t$ ($t \in \mathbb{R}$). Since $a > 0$ and $\cosh t > 0$, $dx = a\cosh t\,dt$ and $\sqrt{a^2 + x^2} = a\sqrt{1 + \sinh^2 t} = a\cosh t$, so
        $$\int \frac{1}{\sqrt{a^2 + x^2}}\,dx = \int \frac{a\cosh t}{a\cosh t}\,dt = t + C_0, \qquad C_0 \in \mathbb{R}.$$
        Adding $\sinh t = \frac{x}{a}$ and $\cosh t = \frac{\sqrt{a^2 + x^2}}{a}$ gives $e^t = \frac{x + \sqrt{a^2 + x^2}}{a}$. Because $a^2 + x^2 > x^2 \ge 0$ for all $x \in \mathbb{R}$ (since $a > 0$), $\sqrt{a^2 + x^2} > \sqrt{x^2} = |x| \ge -x$, so $x + \sqrt{a^2 + x^2} > 0$ for every $x \in \mathbb{R}$! Taking logarithms gives
        $$t + C_0 = \log\left(\frac{x + \sqrt{a^2 + x^2}}{a}\right) + C_0 = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + (C_0 - \log a) = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Two quick sanity checks prevent constant-scaling errors: (i) <em>dimensional check</em>—inside $\arcsin(x/a)$ the ratio $x/a$ is dimensionless, whereas in $\log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$ the scale term $-\log a$ shifts into $C$ (and cancels out in any definite integral $[F(x)]_{x_1}^{x_2}$); (ii) <em>coefficient contrast</em>—unlike $\int \frac{1}{a^2 + x^2}\,dx = \frac{1}{a}\arctan\frac{x}{a} + C$ (which carries a prefactor $\frac{1}{a}$), $\int \frac{1}{\sqrt{a^2 + x^2}}\,dx = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$ has <em>no</em> $\frac{1}{a}$ prefactor!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 用正数 $a > 0$ 对单位半径换元作尺度放缩：$x = a\sin t$ 需卡住开分支 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$，而 $x = a\sinh t$ 在 $\mathbb{R}$ 上利用对数法则将 $-\log a$ 并入常数 $C$。</p>
      <ol>
        <li><strong>(a) 一般圆半径换元与半圆面积验证：</strong> 对 $-a < x < a$，取主值开分支 $t \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 令 $x = a\sin t$。因 $a > 0,\ \cos t > 0$，得 $dx = a\cos t\,dt$，$\sqrt{a^2 - x^2} = a|\cos t| = a\cos t$，且 $\sin t = \frac{x}{a},\ \cos t = \frac{\sqrt{a^2 - x^2}}{a},\ t = \arcsin\bigl(\frac{x}{a}\bigr)$。调用降幂公式 (11.1)：
        $$\int \sqrt{a^2 - x^2}\,dx = a^2\int \cos^2 t\,dt = \frac{a^2}{2}t + \frac{a^2}{4}\cdot 2\sin t\cos t + C = \frac{a^2}{2}\arcsin\left(\frac{x}{a}\right) + \frac{1}{2}x\sqrt{a^2 - x^2} + C.$$
        因原函数 $F(x)$ 在闭区间 $[-a, a]$ 连续且在 $(-a, a)$ 可导，由式 (10.1)（或偶函数对称性）得 $\int_{-a}^a \sqrt{a^2 - x^2}\,dx = F(a) - F(-a) = \frac{1}{2}\pi a^2$，恰为半径 $a$ 的半圆面积！</li>
        <li><strong>(b) 一般双曲换元、常数吸收与真数正性：</strong> 在 $\mathbb{R}$ 上令 $x = a\sinh t$。因 $a > 0,\ \cosh t > 0$，有 $dx = a\cosh t\,dt$ 与 $\sqrt{a^2 + x^2} = a\cosh t$，约分得 $\int \frac{1}{\sqrt{a^2 + x^2}}\,dx = t + C_0$。由 $e^t = \sinh t + \cosh t = \frac{x + \sqrt{a^2 + x^2}}{a}$：因为 $a > 0 \implies a^2 + x^2 > x^2 \ge 0$，开方得 $\sqrt{a^2 + x^2} > |x| \ge -x$，故对一切 $x \in \mathbb{R}$ 均有 $x + \sqrt{a^2 + x^2} > 0$！取对数并令 $C = C_0 - \log a$：
        $$t + C_0 = \log\left(\frac{x + \sqrt{a^2 + x^2}}{a}\right) + C_0 = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) - \log a + C_0 = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 两条速检准则可彻底杜绝含参常数 $a$ 的配平失误：(i) <em>量纲核验</em>——$\arcsin(x/a)$ 内部比值 $x/a$ 无量纲，而 $\log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$ 中尺度项 $-\log a$ 并入了常数 $C$（在定积分 $[F(x)]_{x_1}^{x_2}$ 相减时自动抵消）；(ii) <em>系数对比</em>——切勿将有系数 $\frac{1}{a}$ 的 $\int \frac{1}{a^2 + x^2}\,dx = \frac{1}{a}\arctan\frac{x}{a} + C$ 与前面<em>没有</em> $\frac{1}{a}$ 系数的 $\int \frac{1}{\sqrt{a^2 + x^2}}\,dx = \log\bigl(x + \sqrt{a^2 + x^2}\bigr) + C$ 混淆！</p>`
    },
    {
      id: "mfc-ch11-q8",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Section 11.3 Hyperbolic Power Reduction & ∫ √(1+x²) dx",
      sourceTagZh: "改编进阶题 · 11.3 节双曲降幂公式推导与根式积分 ∫ √(1+x²) dx",
      questionEn: String.raw`<p>(a) Using Definition 11.9, prove the hyperbolic identities $\cosh(2t) = 2\cosh^2 t - 1$ and $\sinh(2t) = 2\sinh t \cosh t$, deduce the hyperbolic power-reduction formula $\cosh^2 t = \dfrac{\cosh(2t) + 1}{2}$, and compute $\displaystyle\int \cosh^2 x\,dx$.</p>
      <p>(b) Combine $x = \sinh t$ ($t \in \mathbb{R}$) with part (a) to find $\displaystyle\int \sqrt{1 + x^2}\,dx$ on $\mathbb{R}$ (writing the result in explicit logarithmic form per Lecture Notes Section 11.3), check your primitive by differentiation, and evaluate $\displaystyle\int_0^1 \sqrt{1 + x^2}\,dx$.</p>`,
      questionZh: String.raw`<p>(a) 从定义 11.9 的指数表达式出发，证明双曲二倍角恒等式 $\cosh(2t) = 2\cosh^2 t - 1$ 与 $\sinh(2t) = 2\sinh t \cosh t$，由此推出双曲降幂公式 $\cosh^2 t = \dfrac{\cosh(2t) + 1}{2}$ 并计算 $\displaystyle\int \cosh^2 x\,dx$。</p>
      <p>(b) 结合换元 $x = \sinh t$（$t \in \mathbb{R}$）与 (a) 的结论求全实轴上的不定积分 $\displaystyle\int \sqrt{1 + x^2}\,dx$（按讲义 11.3 节约定写成显式对数形式），求导验算该原函数，并计算 $\displaystyle\int_0^1 \sqrt{1 + x^2}\,dx$。</p>`,
      hintEn: String.raw`In (a), substitute the exponential formulas of Definition 11.9 directly into the squares and products and use $e^t e^{-t} = 1$. In (b), check how $dx$ and $\sqrt{1 + x^2}$ simplify under $x = \sinh t$ to connect with part (a), then return to $x$ via the $\sinh(2t)$ identity and Example 11.10's logarithmic inverse.`,
      hintZh: String.raw`(a) 将定义 11.9 的指数表达式代入平方与乘积展开，并利用 $e^t e^{-t} = 1$ 化简；(b) 核验 $x = \sinh t$ 下 $dx$ 与 $\sqrt{1 + x^2}$ 化简后如何衔接第 (a) 问的积分，再利用 $\sinh(2t)$ 恒等式与例 11.10 的对数反解式还原为 $x$。`,
      answerShortEn: String.raw`(a) $\frac{\sinh(2x)}{4} + \frac{x}{2} + C$; (b) $\frac{1}{2}x\sqrt{1 + x^2} + \frac{1}{2}\log\bigl(x + \sqrt{1 + x^2}\bigr) + C$, definite value $\frac{\sqrt{2}}{2} + \frac{1}{2}\log(1 + \sqrt{2})$.`,
      answerShortZh: String.raw`(a) $\frac{\sinh(2x)}{4} + \frac{x}{2} + C$；(b) $\frac{1}{2}x\sqrt{1 + x^2} + \frac{1}{2}\log\bigl(x + \sqrt{1 + x^2}\bigr) + C$，定积分值为 $\frac{\sqrt{2}}{2} + \frac{1}{2}\log(1 + \sqrt{2})$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Parallel Example 11.7 in the hyperbolic world—linearise $\cosh^2 t$ via $\frac{\cosh(2t) + 1}{2}$, then convert $\frac{1}{4}\sinh(2t) = \frac{1}{2}\sinh t\cosh t$ and $t = \log\bigl(x + \sqrt{1+x^2}\bigr)$ back to $x$.</p>
      <ol>
        <li><strong>Part (a) — Double-angle identities &amp; $\int \cosh^2 x\,dx$:</strong> From Definition 11.9 and $e^t e^{-t} = 1$:
        $$2\cosh^2 t - 1 = 2\cdot\frac{e^{2t} + 2 + e^{-2t}}{4} - 1 = \frac{e^{2t} + e^{-2t}}{2} = \cosh(2t) \implies \cosh^2 t = \frac{\cosh(2t) + 1}{2};$$
        $$2\sinh t \cosh t = 2\cdot\frac{e^t - e^{-t}}{2}\cdot\frac{e^t + e^{-t}}{2} = \frac{e^{2t} - e^{-2t}}{2} = \sinh(2t).$$
        Integrating on $\mathbb{R}$ gives $\int \cosh^2 x\,dx = \frac{1}{2}\int \bigl(\cosh(2x) + 1\bigr)\,dx = \frac{\sinh(2x)}{4} + \frac{x}{2} + C = \frac{1}{2}\sinh x\cosh x + \frac{x}{2} + C$.</li>
        <li><strong>Part (b) — Hyperbolic substitution for $\int \sqrt{1 + x^2}\,dx$:</strong> Set $x = \sinh t$ ($t \in \mathbb{R}$), so $dx = \cosh t\,dt$ and $\sqrt{1 + x^2} = \cosh t > 0$. Using Part (a) together with $\sinh t = x$, $\cosh t = \sqrt{1 + x^2}$, and $t = \log\bigl(x + \sqrt{1 + x^2}\bigr)$:
        $$\int \sqrt{1 + x^2}\,dx = \int \cosh^2 t\,dt = \frac{1}{2}\sinh t\cosh t + \frac{t}{2} + C = \frac{1}{2}x\sqrt{1 + x^2} + \frac{1}{2}\log\bigl(x + \sqrt{1 + x^2}\bigr) + C.$$</li>
        <li><strong>Differentiation check &amp; definite evaluation on $[0, 1]$:</strong> Using Equation (11.3) for the logarithm's derivative:
        $$\frac{d}{dx}\left[\frac{1}{2}x\sqrt{1 + x^2} + \frac{1}{2}\log\bigl(x + \sqrt{1 + x^2}\bigr)\right] = \frac{\sqrt{1 + x^2}}{2} + \frac{x^2}{2\sqrt{1 + x^2}} + \frac{1}{2\sqrt{1 + x^2}} = \frac{(1 + x^2) + x^2 + 1}{2\sqrt{1 + x^2}} = \sqrt{1 + x^2}.$$
        Since $\sqrt{1 + x^2}$ is continuous on $[0, 1]$, Newton–Leibniz gives $\int_0^1 \sqrt{1 + x^2}\,dx = \left(\frac{\sqrt{2}}{2} + \frac{1}{2}\log(1 + \sqrt{2})\right) - (0 + 0) = \frac{\sqrt{2}}{2} + \frac{1}{2}\log(1 + \sqrt{2})$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Compare $\int \sqrt{1 - x^2}\,dx = \frac{1}{2}x\sqrt{1 - x^2} + \frac{1}{2}\arcsin x + C$ (Example 11.7) with $\int \sqrt{1 + x^2}\,dx = \frac{1}{2}x\sqrt{1 + x^2} + \frac{1}{2}\log\bigl(x + \sqrt{1 + x^2}\bigr) + C$: the algebraic $\frac{1}{2}x\sqrt{1 \pm x^2}$ structure is identical!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 完美对标例 11.7 的双曲镜像版——用 $\cosh^2 t = \frac{\cosh(2t) + 1}{2}$ 降幂积分，再用 $\frac{1}{4}\sinh(2t) = \frac{1}{2}\sinh t\cosh t$ 与 $t = \log\bigl(x + \sqrt{1+x^2}\bigr)$ 还原 $x$。</p>
      <ol>
        <li><strong>(a) 证明双曲二倍角/降幂恒等式并求 $\int \cosh^2 x\,dx$：</strong> 由定义 11.9 展开：
        $$2\cosh^2 t - 1 = \frac{e^{2t} + 2 + e^{-2t}}{2} - 1 = \frac{e^{2t} + e^{-2t}}{2} = \cosh(2t) \implies \cosh^2 t = \frac{\cosh(2t) + 1}{2};$$
        $$2\sinh t\cosh t = 2\cdot\frac{e^t - e^{-t}}{2}\cdot\frac{e^t + e^{-t}}{2} = \frac{e^{2t} - e^{-2t}}{2} = \sinh(2t).$$
        在 $\mathbb{R}$ 上积分得 $\int \cosh^2 x\,dx = \frac{1}{2}\int\bigl(\cosh(2x) + 1\bigr)\,dx = \frac{\sinh(2x)}{4} + \frac{x}{2} + C = \frac{1}{2}\sinh x\cosh x + \frac{x}{2} + C$。</li>
        <li><strong>(b) 双曲换元求 $\int \sqrt{1 + x^2}\,dx$：</strong> 令 $x = \sinh t\ (t \in \mathbb{R})$，则 $dx = \cosh t\,dt$，$\sqrt{1 + x^2} = \cosh t$。结合 (a) 及 $t = \log\bigl(x + \sqrt{1 + x^2}\bigr)$：
        $$\int \sqrt{1 + x^2}\,dx = \int \cosh^2 t\,dt = \frac{1}{2}\sinh t\cosh t + \frac{t}{2} + C = \frac{1}{2}x\sqrt{1 + x^2} + \frac{1}{2}\log\bigl(x + \sqrt{1 + x^2}\bigr) + C.$$</li>
        <li><strong>求导验算与定积分计算：</strong> 结合式 (11.3) 求导：
        $$\frac{d}{dx}\left[\frac{1}{2}x\sqrt{1 + x^2} + \frac{1}{2}\log\bigl(x + \sqrt{1 + x^2}\bigr)\right] = \frac{1 + x^2}{2\sqrt{1 + x^2}} + \frac{x^2}{2\sqrt{1 + x^2}} + \frac{1}{2\sqrt{1 + x^2}} = \frac{2(1 + x^2)}{2\sqrt{1 + x^2}} = \sqrt{1 + x^2}.$$
        因 $\sqrt{1 + x^2}$ 在 $[0, 1]$ 连续，代入式 (10.1) 得 $\int_0^1 \sqrt{1 + x^2}\,dx = \frac{\sqrt{2}}{2} + \frac{1}{2}\log(1 + \sqrt{2})$。</li>
      </ol>
      <p><strong>方法总结：</strong> 将本题与例 11.7 并排对看：$\int \sqrt{1 \mp x^2}\,dx$ 的前半部分同为 $\frac{1}{2}x\sqrt{1 \mp x^2}$，后半部分则恰为 $\frac{1}{2}\int\frac{1}{\sqrt{1 \mp x^2}}\,dx$！</p>`
    },
    {
      id: "mfc-ch11-q9",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Sections 11.1, 11.3 & 11.4 Symmetric-Interval Parity Decomposition",
      sourceTagZh: "改编综合题 · 11.1/11.3/11.4 节对称区间非初等奇项消去与偶项折半积分",
      questionEn: String.raw`<p>Evaluate the definite integral</p>
      $$\int_{-1}^1 \left(\frac{x^5\cosh x + \tanh(x^3)}{1 + x^4} + \frac{1}{\sqrt{1 + x^2}} + \cos^2\left(\frac{\pi x}{2}\right)\right)dx,$$
      <p>justifying every application of Proposition 11.13 by verifying domain symmetry, continuity (Riemann integrability), and parity.</p>`,
      questionZh: String.raw`<p>计算定积分：</p>
      $$\int_{-1}^1 \left(\frac{x^5\cosh x + \tanh(x^3)}{1 + x^4} + \frac{1}{\sqrt{1 + x^2}} + \cos^2\left(\frac{\pi x}{2}\right)\right)dx,$$
      <p>在每一步使用命题 11.13 时，明确说明区间对称性、被积函数连续性（可积性）以及各项的奇偶性证明。</p>`,
      hintEn: String.raw`Do not try to find an elementary antiderivative of the first fraction! First verify that all denominators are strictly positive so every summand is continuous on $[-1, 1]$, then test $x \mapsto -x$ on each of the three terms separately.`,
      hintZh: String.raw`切勿试图硬求第一项分式的初等原函数！先核验 $[-1, 1]$ 上各分母严格为正从而三项处处连续，再对三项分别代入 $-x$ 逐一检验奇偶性。`,
      answerShortEn: String.raw`$1 + 2\log(1 + \sqrt{2})$.`,
      answerShortZh: String.raw`$1 + 2\log(1 + \sqrt{2})$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Check continuity across the symmetric interval $[-1, 1]$ first, cancel the intractable odd term to $0$ via Proposition 11.13, and fold the two even terms onto $[0, 1]$.</p>
      <ol>
        <li><strong>Continuity &amp; Riemann integrability on $[-1, 1]$:</strong> On the symmetric interval $[-1, 1]$, $1 + x^4 \ge 1 > 0$, $\sqrt{1 + x^2} \ge 1 > 0$, and $\cosh, \tanh, \cos$ are continuous everywhere on $\mathbb{R}$. Hence all three summands—denote them $g_1(x)$, $g_2(x)$, and $g_3(x)$—are continuous (and therefore Riemann integrable by Theorem 8.8) on $[-1, 1]$.</li>
        <li><strong>Odd-term cancellation on $g_1(x) = \frac{x^5\cosh x + \tanh(x^3)}{1 + x^4}$:</strong> Since $\cosh(-x) = \cosh x$ and $\tanh(-u) = -\tanh u$, for every $x \in [-1, 1]$:
        $$g_1(-x) = \frac{(-x)^5\cosh(-x) + \tanh\bigl((-x)^3\bigr)}{1 + (-x)^4} = \frac{-x^5\cosh x - \tanh(x^3)}{1 + x^4} = -g_1(x).$$
        Thus $g_1$ is odd on $[-1, 1]$, so Proposition 11.13 gives $\int_{-1}^1 g_1(x)\,dx = 0$.</li>
        <li><strong>Even folding on $g_2(x) = \frac{1}{\sqrt{1 + x^2}}$ and $g_3(x) = \cos^2\bigl(\frac{\pi x}{2}\bigr)$:</strong> Both satisfy $g_2(-x) = g_2(x)$ and $g_3(-x) = \bigl(\cos(-\frac{\pi x}{2})\bigr)^2 = g_3(x)$ on $[-1, 1]$. By Proposition 11.13, Equation (11.3), and Equation (11.1):
        $$\int_{-1}^1 \frac{1}{\sqrt{1 + x^2}}\,dx = 2\int_0^1 \frac{1}{\sqrt{1 + x^2}}\,dx = 2\Bigl[\log\bigl(x + \sqrt{1 + x^2}\bigr)\Bigr]_0^1 = 2\log(1 + \sqrt{2}),$$
        $$\int_{-1}^1 \cos^2\left(\frac{\pi x}{2}\right)dx = 2\int_0^1 \frac{1 + \cos(\pi x)}{2}\,dx = \left[x + \frac{\sin(\pi x)}{\pi}\right]_0^1 = (1 + 0) - (0 + 0) = 1.$$
        Summing the three pieces by linearity yields $0 + 2\log(1 + \sqrt{2}) + 1 = 1 + 2\log(1 + \sqrt{2})$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever an exam definite integral over $[-a, a]$ contains a terrifying-looking term (like $x^5\cosh x/(1+x^4)$ or $\sin x \cdot \log(1 + x^2)$), test parity <em>immediately</em>—it is almost always an odd decoy designed to vanish by Proposition 11.13!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 见到对称区间 $[-1, 1]$ 上的复杂被积式，先验连续无奇点，再用命题 11.13 一刀切掉无法求初等原函数的奇函数项，将偶函数项折半到 $[0, 1]$ 计算。</p>
      <ol>
        <li><strong>核验对称区间上的连续性（可积性）：</strong> 区间 $[-1, 1]$ 关于原点对称，且其上 $1 + x^4 \ge 1 > 0$、$\sqrt{1 + x^2} \ge 1 > 0$，加之 $\cosh, \tanh, \cos$ 在 $\mathbb{R}$ 上连续，故三项被积函数 $g_1, g_2, g_3$ 在闭区间 $[-1, 1]$ 上均连续（由定理 8.8 知黎曼可积）。</li>
        <li><strong>奇函数项归零：</strong> 记 $g_1(x) = \frac{x^5\cosh x + \tanh(x^3)}{1 + x^4}$。利用 $\cosh(-x) = \cosh x$ 与 $\tanh(-u) = -\tanh u$，对任意 $x \in [-1, 1]$ 有：
        $$g_1(-x) = \frac{(-x)^5\cosh(-x) + \tanh(-x^3)}{1 + (-x)^4} = -\frac{x^5\cosh x + \tanh(x^3)}{1 + x^4} = -g_1(x).$$
        故 $g_1$ 为奇函数，由命题 11.13 立得 $\int_{-1}^1 g_1(x)\,dx = 0$。</li>
        <li><strong>偶函数项折半求值：</strong> $g_2(x) = \frac{1}{\sqrt{1 + x^2}}$ 与 $g_3(x) = \cos^2\bigl(\frac{\pi x}{2}\bigr)$ 均满足 $g_i(-x) = g_i(x)$，为偶函数。结合命题 11.13、式 (11.3) 与降幂公式 (11.1)：
        $$\int_{-1}^1 \frac{1}{\sqrt{1 + x^2}}\,dx = 2\int_0^1 \frac{1}{\sqrt{1 + x^2}}\,dx = 2\Bigl[\log\bigl(x + \sqrt{1 + x^2}\bigr)\Bigr]_0^1 = 2\log(1 + \sqrt{2}),$$
        $$\int_{-1}^1 \cos^2\left(\frac{\pi x}{2}\right)dx = 2\int_0^1 \frac{1 + \cos(\pi x)}{2}\,dx = \left[x + \frac{\sin(\pi x)}{\pi}\right]_0^1 = 1.$$
        由线性性质相加得最终结果 $1 + 2\log(1 + \sqrt{2})$。</li>
      </ol>
      <p><strong>方法总结：</strong> 考场上凡在对称区间 $[-a, a]$ 见到外貌吓人、根本积不出初等原函数的项，第一时间代 $-x$ 查奇偶——这正是命题人考察 Figure 12.1“动笔算原函数前先看对称结构”的经典设题手法！</p>`
    },
    {
      id: "mfc-ch11-q10",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2021–22 Exam · Question 6(b)(i)–(iii) [10 marks: 2 + 4 + 4]",
      sourceTagZh: "2021–22 压轴真题 · 第 6(b)(i)–(iii) 题 [10 分：2+4+4]（Wallis 积分递推公式与奇偶闭式通项）",
      questionEn: String.raw`<p>Let</p>
      $$\mathrm{I}_n = \int_0^\pi \sin^n(x)\,dx$$
      <p>for $n \in \mathbb{N}$ <em>(note: the original 2021–22 paper printed $n \in \mathbb{Z}_+$ in the preamble alongside part (i) asking for $\mathrm{I}_0$ and $\mathrm{I}_1$, where $\sin^0(x) := 1$)</em>.</p>
      <ul>
        <li><strong>(i)</strong> Find $\mathrm{I}_0$ and $\mathrm{I}_1$. <code>[2 marks]</code></li>
        <li><strong>(ii)</strong> Prove that $\mathrm{I}_n = \dfrac{n - 1}{n}\mathrm{I}_{n-2}$ for $n \ge 2$. <code>[4 marks]</code></li>
        <li><strong>(iii)</strong> Find formulae for $\mathrm{I}_{2n}$ and $\mathrm{I}_{2n-1}$, $n \ge 1$. <code>[4 marks]</code></li>
      </ul>`,
      questionZh: String.raw`<p>对 $n \in \mathbb{N}$ 定义 Wallis 定积分<em>（注：2021–22 原卷题干引语印为 $n \in \mathbb{Z}_+$，同时在第 (i) 问求 $\mathrm{I}_0$ 与 $\mathrm{I}_1$，其中约定 $\sin^0(x) := 1$）</em>：</p>
      $$\mathrm{I}_n = \int_0^\pi \sin^n(x)\,dx.$$
      <ul>
        <li><strong>(i)</strong> 求 $\mathrm{I}_0$ 与 $\mathrm{I}_1$。 <code>[2 分]</code></li>
        <li><strong>(ii)</strong> 证明对一切整数 $n \ge 2$，有 $\mathrm{I}_n = \dfrac{n - 1}{n}\mathrm{I}_{n-2}$。 <code>[4 分]</code></li>
        <li><strong>(iii)</strong> 求当 $n \ge 1$（$n \in \mathbb{Z}_+$）时偶下标 $\mathrm{I}_{2n}$ 与奇下标 $\mathrm{I}_{2n-1}$ 的闭式通项公式。 <code>[4 分]</code></li>
      </ul>`,
      hintEn: String.raw`In (i), evaluate the integrals of $1$ and $\sin x$ over $[0, \pi]$ directly. In (ii), factor out one $\sin x$ from $\sin^n x$ to integrate by parts, check why the boundary term vanishes when $n \ge 2$, and rewrite $\cos^2 x$ in terms of $\sin^2 x$. In (iii), iterate the step-$2$ recurrence down to $\mathrm{I}_0$ or $\mathrm{I}_1$ and rewrite the even/odd factor products in terms of standard factorials via $2\cdot 4\cdots(2m) = 2^m m!$ (verifying by induction).`,
      hintZh: String.raw`(i) 直接计算 $1$ 与 $\sin x$ 在 $[0, \pi]$ 上的定积分；(ii) 从 $\sin^n x$ 中拆出一个 $\sin x$ 因子做分部积分，说明为何 $n \ge 2$ 时边界项为零，并将 $\cos^2 x$ 化回 $\sin^2 x$ 移项求解；(iii) 沿跨两阶递推逐次降到 $\mathrm{I}_0$ 或 $\mathrm{I}_1$，再利用 $2\cdot 4\cdots(2m) = 2^m m!$ 将奇偶连乘积化为标准阶乘闭式（建议附数学归纳法验证）。`,
      answerShortEn: String.raw`(i) $\mathrm{I}_0 = \pi$, $\mathrm{I}_1 = 2$; (ii) parts on $\sin^{n-1}x\cdot\sin x$; (iii) $\mathrm{I}_{2n} = \frac{1\cdot 3\cdots(2n-1)}{2\cdot 4\cdots(2n)}\pi = \frac{(2n)!}{2^{2n}(n!)^2}\pi$ and $\mathrm{I}_{2n-1} = 2\cdot\frac{2\cdot 4\cdots(2n-2)}{3\cdot 5\cdots(2n-1)} = \frac{2^{2n-1}((n-1)!)^2}{(2n-1)!}$ ($n \ge 1$, empty product $= 1$ at $n = 1$).`,
      answerShortZh: String.raw`(i) $\mathrm{I}_0 = \pi,\ \mathrm{I}_1 = 2$；(ii) 拆 $\sin^{n-1}x\cdot\sin x$ 分部回代；(iii) $\mathrm{I}_{2n} = \frac{1\cdot 3\cdots(2n-1)}{2\cdot 4\cdots(2n)}\pi = \frac{(2n)!}{2^{2n}(n!)^2}\pi$，$\mathrm{I}_{2n-1} = 2\cdot\frac{2\cdot 4\cdots(2n-2)}{3\cdot 5\cdots(2n-1)} = \frac{2^{2n-1}((n-1)!)^2}{(2n-1)!}$（$n \ge 1$，$n = 1$ 时空积为 $1$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Establish the two parity base values $\mathrm{I}_0, \mathrm{I}_1$, derive the step-$2$ recurrence via Integration by Parts and $\cos^2 x = 1 - \sin^2 x$, and cascade down the even and odd chains by induction.</p>
      <ol>
        <li><strong>Part (i) — Base values [2 marks]:</strong>
        $$\mathrm{I}_0 = \int_0^\pi 1\,dx = \bigl[x\bigr]_0^\pi = \pi, \qquad \mathrm{I}_1 = \int_0^\pi \sin x\,dx = \bigl[-\cos x\bigr]_0^\pi = (-\cos\pi) - (-\cos 0) = 1 - (-1) = 2.$$</li>
        <li><strong>Part (ii) — Reduction formula for $n \ge 2$ [4 marks]:</strong> Fix an integer $n \ge 2$. On $[0, \pi]$, write $\sin^n x = \sin^{n-1} x \cdot \sin x$ and apply Theorem 10.8 with $u(x) = \sin^{n-1} x$ ($u'(x) = (n - 1)\sin^{n-2} x \cos x$, continuous since $n - 1 \ge 1$) and $v'(x) = \sin x$ ($v(x) = -\cos x$):
        $$\mathrm{I}_n = \bigl[-\sin^{n-1} x \cos x\bigr]_0^\pi + (n - 1)\int_0^\pi \sin^{n-2} x \cos^2 x\,dx.$$
        Because $n - 1 \ge 1$, $\sin^{n-1}\pi = 0$ and $\sin^{n-1} 0 = 0$, so the boundary term equals $0$. Substituting $\cos^2 x = 1 - \sin^2 x$ yields
        $$\mathrm{I}_n = (n - 1)\int_0^\pi \bigl(\sin^{n-2} x - \sin^n x\bigr)\,dx = (n - 1)\mathrm{I}_{n-2} - (n - 1)\mathrm{I}_n.$$
        Rearranging gives $n\mathrm{I}_n = (n - 1)\mathrm{I}_{n-2}$, and dividing by $n \ge 2 > 0$ proves $\mathrm{I}_n = \frac{n - 1}{n}\mathrm{I}_{n-2}$.</li>
        <li><strong>Part (iii) — Closed-form formulae for $\mathrm{I}_{2n}$ and $\mathrm{I}_{2n-1}$ ($n \ge 1$) [4 marks]:</strong>
          <ul>
            <li><em>Even indices $\mathrm{I}_{2n}$:</em> Iterating Part (ii) $n$ times down to $\mathrm{I}_0 = \pi$ and multiplying top and bottom by the even factor product $2\cdot 4\cdots (2n) = 2^n n!$ gives
            $$\mathrm{I}_{2n} = \frac{2n - 1}{2n}\cdot\frac{2n - 3}{2n - 2}\cdots\frac{3}{4}\cdot\frac{1}{2}\mathrm{I}_0 = \frac{1\cdot 3\cdots(2n - 1)}{2\cdot 4\cdots(2n)}\pi = \frac{(2n)!}{\bigl(2^n n!\bigr)^2}\pi = \frac{(2n)!}{2^{2n}(n!)^2}\pi.$$
            <em>Induction check:</em> At $n = 1$, $\frac{2!}{4(1!)^2}\pi = \frac{\pi}{2} = \frac{1}{2}\mathrm{I}_0 = \mathrm{I}_2$; if true for $n$, then $\mathrm{I}_{2(n+1)} = \frac{2n+1}{2n+2}\mathrm{I}_{2n} = \frac{(2n+1)(2n+2)}{(2n+2)^2}\frac{(2n)!}{2^{2n}(n!)^2}\pi = \frac{(2n+2)!}{2^{2(n+1)}((n+1)!)^2}\pi$.</li>
            <li><em>Odd indices $\mathrm{I}_{2n-1}$:</em> Iterating Part (ii) $n - 1$ times down to $\mathrm{I}_1 = 2$ (with the empty product $= 1$ when $n = 1$, where $0! = 1$):
            $$\mathrm{I}_{2n-1} = \frac{2n - 2}{2n - 1}\cdot\frac{2n - 4}{2n - 3}\cdots\frac{2}{3}\mathrm{I}_1 = 2\cdot\frac{2\cdot 4\cdots(2n - 2)}{3\cdot 5\cdots(2n - 1)} = 2\cdot\frac{2^{n-1}(n - 1)!}{\dfrac{(2n - 1)!}{2^{n-1}(n - 1)!}} = \frac{2^{2n-1}\bigl((n - 1)!\bigr)^2}{(2n - 1)!}.$$
            <em>Induction check:</em> At $n = 1$, $\frac{2^1(0!)^2}{1!} = 2 = \mathrm{I}_1$; if true for $n$, then $\mathrm{I}_{2(n+1)-1} = \mathrm{I}_{2n+1} = \frac{2n}{2n+1}\mathrm{I}_{2n-1} = \frac{(2n)^2}{2n(2n+1)}\frac{2^{2n-1}((n-1)!)^2}{(2n-1)!} = \frac{2^{2(n+1)-1}(n!)^2}{(2n+1)!}$. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Always test $n = 1$ and $n = 2$ against your closed-form factorial expressions ($\mathrm{I}_2 = \frac{\pi}{2}$, $\mathrm{I}_3 = \frac{4}{3}$, $\mathrm{I}_4 = \frac{3\pi}{8}$) to catch off-by-one index errors between $2n - 1$ and $2n + 1$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先算出奇偶两支的起点 $\mathrm{I}_0 = \pi,\ \mathrm{I}_1 = 2$，用分部积分结合勾股恒等式证出跨两阶递推，最后分奇偶连乘并用 $2\cdot 4\cdots(2m) = 2^m m!$ 化为阶乘闭式（附归纳验证）。</p>
      <ol>
        <li><strong>(i) 计算初值 $\mathrm{I}_0$ 与 $\mathrm{I}_1$ [2 分]：</strong>
        $$\mathrm{I}_0 = \int_0^\pi 1\,dx = \pi, \qquad \mathrm{I}_1 = \int_0^\pi \sin x\,dx = \bigl[-\cos x\bigr]_0^\pi = 1 - (-1) = 2.$$</li>
        <li><strong>(ii) 证明递推式 $\mathrm{I}_n = \frac{n-1}{n}\mathrm{I}_{n-2}$（$n \ge 2$）[4 分]：</strong> 任取整数 $n \ge 2$，将 $\sin^n x$ 拆为 $\sin^{n-1}x\cdot\sin x$，在 $[0, \pi]$ 上取 $u(x) = \sin^{n-1}x\ \bigl(u' = (n-1)\sin^{n-2}x\cos x\bigr)$ 与 $v'(x) = \sin x\ (v = -\cos x)$ 套用定理 10.8：
        $$\mathrm{I}_n = \bigl[-\sin^{n-1}x\cos x\bigr]_0^\pi + (n - 1)\int_0^\pi \sin^{n-2}x\cos^2 x\,dx.$$
        因 $n \ge 2 \implies n - 1 \ge 1$，故 $\sin^{n-1}\pi = \sin^{n-1}0 = 0$，边界项为零。代入 $\cos^2 x = 1 - \sin^2 x$ 拆项：
        $$\mathrm{I}_n = (n - 1)\int_0^\pi \bigl(\sin^{n-2}x - \sin^n x\bigr)\,dx = (n - 1)\mathrm{I}_{n-2} - (n - 1)\mathrm{I}_n.$$
        移项合并得 $n\mathrm{I}_n = (n - 1)\mathrm{I}_{n-2}$，除以 $n > 0$ 即证得 $\mathrm{I}_n = \frac{n - 1}{n}\mathrm{I}_{n-2}$。</li>
        <li><strong>(iii) 求 $\mathrm{I}_{2n}$ 与 $\mathrm{I}_{2n-1}$（$n \ge 1$）的通项公式 [4 分]：</strong>
          <ul>
            <li><em>偶下标 $\mathrm{I}_{2n}$：</em> 连续套用 (ii) 共 $n$ 次降到 $\mathrm{I}_0 = \pi$，再分子分母同乘偶因子连乘积 $2\cdot 4\cdots(2n) = 2^n n!$：
            $$\mathrm{I}_{2n} = \frac{2n - 1}{2n}\cdot\frac{2n - 3}{2n - 2}\cdots\frac{3}{4}\cdot\frac{1}{2}\mathrm{I}_0 = \frac{1\cdot 3\cdots(2n - 1)}{2\cdot 4\cdots(2n)}\pi = \frac{(2n)!}{\bigl(2^n n!\bigr)^2}\pi = \frac{(2n)!}{2^{2n}(n!)^2}\pi.$$
            <em>归纳核验：</em> $n = 1$ 时为 $\frac{2!}{4(1!)^2}\pi = \frac{\pi}{2} = \frac{1}{2}\mathrm{I}_0 = \mathrm{I}_2$；由 $\mathrm{I}_{2(n+1)} = \frac{2n+1}{2n+2}\mathrm{I}_{2n} = \frac{(2n+2)!}{2^{2(n+1)}((n+1)!)^2}\pi$ 知对一切 $n \ge 1$ 成立。</li>
            <li><em>奇下标 $\mathrm{I}_{2n-1}$：</em> 连续套用 (ii) 共 $n - 1$ 次降到 $\mathrm{I}_1 = 2$（$n = 1$ 时空积为 $1$，$0! = 1$）：
            $$\mathrm{I}_{2n-1} = \frac{2n - 2}{2n - 1}\cdot\frac{2n - 4}{2n - 3}\cdots\frac{2}{3}\mathrm{I}_1 = 2\cdot\frac{2\cdot 4\cdots(2n - 2)}{3\cdot 5\cdots(2n - 1)} = 2\cdot\frac{2^{n-1}(n - 1)!}{\dfrac{(2n - 1)!}{2^{n-1}(n - 1)!}} = \frac{2^{2n-1}\bigl((n - 1)!\bigr)^2}{(2n - 1)!}.$$
            <em>归纳核验：</em> $n = 1$ 时为 $\frac{2^1(0!)^2}{1!} = 2 = \mathrm{I}_1$；由 $\mathrm{I}_{2(n+1)-1} = \frac{2n}{2n+1}\mathrm{I}_{2n-1} = \frac{4n^2}{2n(2n+1)}\frac{2^{2n-1}((n-1)!)^2}{(2n-1)!} = \frac{2^{2n+1}(n!)^2}{(2n+1)!}$ 知对一切 $n \ge 1$ 成立。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 写出阶乘通项后务必代入 $n = 1, 2$ 快速验算（$\mathrm{I}_1 = 2,\ \mathrm{I}_2 = \frac{\pi}{2},\ \mathrm{I}_3 = \frac{4}{3}$），能瞬间发现把 $2n - 1$ 与 $2n + 1$ 下标错位的失误！</p>`
    },
    {
      id: "mfc-ch11-q11",
      type: "calc",
      difficulty: "hard",
      sourceTagEn: "Adapted Synthesis · Cyclic Parts for ∫ sec³ x dx & Bridge to Hyperbolic Radical",
      sourceTagZh: "改编拔高题 · 正割三次方 ∫ sec³ x dx 循环分部积分与双曲根式积分贯通",
      questionEn: String.raw`<p>(a) On the open interval $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, derive the indefinite integral $\displaystyle\int \sec^3 x\,dx$ by splitting $\sec^3 x = \sec x \cdot \sec^2 x$, applying integration by parts, rewriting $\tan^2 x = \sec^2 x - 1$, and solving cyclically (you may use $\int \sec x\,dx = \log|\sec x + \tan x| + C$ from Exercise 11.5(7)).</p>
      <p>(b) Show that the tangent substitution $u = \tan x$ ($x \in \bigl[0, \frac{\pi}{4}\bigr]$) transforms $\displaystyle\int_0^1 \sqrt{1 + u^2}\,du$ into $\displaystyle\int_0^{\pi/4} \sec^3 x\,dx$. Evaluate it using part (a) and confirm that it agrees with the hyperbolic derivation in Question 8(b).</p>`,
      questionZh: String.raw`<p>(a) 在主值开区间 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上，将 $\sec^3 x$ 拆为 $\sec x \cdot \sec^2 x$ 作分部积分，结合 $\tan^2 x = \sec^2 x - 1$ 循环移项导出不定积分 $\displaystyle\int \sec^3 x\,dx$（可直接引用习题 11.5(7) 的结论 $\int \sec x\,dx = \log|\sec x + \tan x| + C$）。</p>
      <p>(b) 证明在 $\bigl[0, \frac{\pi}{4}\bigr]$ 上作正切换元 $u = \tan x$ 可将 $\displaystyle\int_0^1 \sqrt{1 + u^2}\,du$ 化为 $\displaystyle\int_0^{\pi/4} \sec^3 x\,dx$，用 (a) 的结果算出其精确值，并验证它与第 8(b) 题的双曲换元结果完全一致。</p>`,
      hintEn: String.raw`In (a), between the two factors in $\sec x \cdot \sec^2 x$, choose the one with an immediate elementary antiderivative as $V'(x)$ and the other as $U(x)$. In (b), check the sign of $\cos x$ on $[0, \pi/4]$ before simplifying $\sqrt{1 + \tan^2 x}$ and transform both $du$ and the integration bounds.`,
      hintZh: String.raw`(a) 在 $\sec x \cdot \sec^2 x$ 的两个因子中，选取原函数可直接查表的一方作为 $V'(x)$、另一方作为 $U(x)$；(b) 先核验 $[0, \pi/4]$ 上 $\cos x$ 的正负号再化简 $\sqrt{1 + \tan^2 x}$，并同步变换微分 $du$ 与积分上下限。`,
      answerShortEn: String.raw`(a) $\frac{1}{2}\sec x\tan x + \frac{1}{2}\log|\sec x + \tan x| + C$; (b) $\frac{\sqrt{2}}{2} + \frac{1}{2}\log(1 + \sqrt{2})$.`,
      answerShortZh: String.raw`(a) $\frac{1}{2}\sec x\tan x + \frac{1}{2}\log|\sec x + \tan x| + C$；(b) $\frac{\sqrt{2}}{2} + \frac{1}{2}\log(1 + \sqrt{2})$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Integrate $\sec x \cdot \sec^2 x$ by parts once to regenerate $-\int \sec^3 x\,dx$ via $\tan^2 x = \sec^2 x - 1$, demonstrating why $u = \sinh t$ in Section 11.3 bypasses cyclic secant integration.</p>
      <ol>
        <li><strong>Part (a) — Cyclic parts for $K = \int \sec^3 x\,dx$ on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$:</strong> Choose $U(x) = \sec x$ ($U'(x) = \sec x\tan x$) and $V'(x) = \sec^2 x$ ($V(x) = \tan x$). Integration by parts gives
        $$K = \sec x\tan x - \int \sec x\tan^2 x\,dx = \sec x\tan x - \int \sec x(\sec^2 x - 1)\,dx = \sec x\tan x - K + \int \sec x\,dx.$$
        Adding $K$ to both sides and substituting Exercise 11.5(7) yields $2K = \sec x\tan x + \log|\sec x + \tan x| + C_0$, so dividing by $2$ gives
        $$\int \sec^3 x\,dx = \frac{1}{2}\sec x\tan x + \frac{1}{2}\log|\sec x + \tan x| + C$$
        (and since $\sec x + \tan x = \frac{1 + \sin x}{\cos x} > 0$ on $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, the modulus bars may also be omitted on this interval).</li>
        <li><strong>Part (b) — Transforming $\int_0^1 \sqrt{1 + u^2}\,du$ via $u = \tan x$:</strong> Set $u = \tan x$ for $x \in \bigl[0, \frac{\pi}{4}\bigr] \subset \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, so $\tan 0 = 0$, $\tan\frac{\pi}{4} = 1$, and $du = \sec^2 x\,dx$. Because $\cos x > 0$ on $\bigl[0, \frac{\pi}{4}\bigr]$, $\sec x > 0$ and $\sqrt{1 + \tan^2 x} = \sqrt{\sec^2 x} = |\sec x| = \sec x$. Theorem 10.2 and Part (a) yield
        $$\int_0^1 \sqrt{1 + u^2}\,du = \int_0^{\pi/4} \sec x \cdot \sec^2 x\,dx = \int_0^{\pi/4} \sec^3 x\,dx = \left[\frac{1}{2}\sec x\tan x + \frac{1}{2}\log(\sec x + \tan x)\right]_0^{\pi/4}.$$
        Using $\sec\frac{\pi}{4} = \sqrt{2}$, $\tan\frac{\pi}{4} = 1$, $\sec 0 = 1$, and $\tan 0 = 0$:
        $$\int_0^1 \sqrt{1 + u^2}\,du = \left(\frac{1}{2}\sqrt{2}\cdot 1 + \frac{1}{2}\log(\sqrt{2} + 1)\right) - \left(0 + \frac{1}{2}\log 1\right) = \frac{\sqrt{2}}{2} + \frac{1}{2}\log(1 + \sqrt{2}),$$
        matching Question 8(b) identically!</li>
      </ol>
      <p><strong>Method Summary:</strong> On the principal open interval $x \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$, $\cos x > 0$ yields the one-way implication $u = \tan x \implies \sec x = \sqrt{1 + \tan^2 x} = \sqrt{1 + u^2}$, under which part (a)'s primitive substitutes back to $\frac{1}{2}u\sqrt{1 + u^2} + \frac{1}{2}\log\bigl(u + \sqrt{1 + u^2}\bigr) + C$—matching $u = \sinh t$, though $u = \sinh t$ avoids both cyclic integration by parts and the open-branch restriction!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 对 $\sec x\cdot\sec^2 x$ 做一次分部积分并用 $\tan^2 x = \sec^2 x - 1$ 循环回代解出 $2K$，同时直观展现 11.3 节双曲换元 $u = \sinh t$ 为何比正切换元更轻巧。</p>
      <ol>
        <li><strong>(a) 循环分部积分求 $K = \int \sec^3 x\,dx$：</strong> 在 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上令 $U(x) = \sec x\ (U' = \sec x\tan x)$，$V'(x) = \sec^2 x\ (V = \tan x)$：
        $$K = \sec x\tan x - \int \sec x\tan^2 x\,dx = \sec x\tan x - \int \sec x(\sec^2 x - 1)\,dx = \sec x\tan x - K + \int \sec x\,dx.$$
        移项合并 $2K$ 并代入习题 11.5(7) 结论，两边同除以 $2$ 得：
        $$\int \sec^3 x\,dx = \frac{1}{2}\sec x\tan x + \frac{1}{2}\log|\sec x + \tan x| + C$$
        （在主开区间 $\bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上 $\sec x + \tan x > 0$，绝对值亦可省去）。</li>
        <li><strong>(b) 正切换元化归与双法结果印证：</strong> 在 $\bigl[0, \frac{\pi}{4}\bigr] \subset \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上令 $u = \tan x$（$\tan 0 = 0,\ \tan\frac{\pi}{4} = 1,\ du = \sec^2 x\,dx$）。因该区间上 $\sec x > 0$，故 $\sqrt{1 + \tan^2 x} = |\sec x| = \sec x$。由定理 10.2 与 (a) 得：
        $$\int_0^1 \sqrt{1 + u^2}\,du = \int_0^{\pi/4} \sec^3 x\,dx = \left[\frac{1}{2}\sec x\tan x + \frac{1}{2}\log(\sec x + \tan x)\right]_0^{\pi/4} = \frac{\sqrt{2}}{2} + \frac{1}{2}\log(1 + \sqrt{2}),$$
        与第 8(b) 题用双曲降幂算出的精确值分毫不差！</li>
      </ol>
      <p><strong>方法总结：</strong> 在主值开区间 $x \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)$ 上，由 $\cos x > 0$ 单向推出 $u = \tan x \implies \sec x = \sqrt{1 + \tan^2 x} = \sqrt{1 + u^2}$；将此对应代回 (a) 的原函数恰好得到 $\frac{1}{2}u\sqrt{1+u^2} + \frac{1}{2}\log\bigl(u + \sqrt{1+u^2}\bigr) + C$，与双曲换元 $u = \sinh t$ 殊途同归，但 $u = \sinh t$ 同时省去了循环分部积分与开分支限制！</p>`
    },
    {
      id: "mfc-ch11-q12",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted Proof · Section 11.4 Darboux Reflection for Accumulation Parity & Exponential Symmetry Trick",
      sourceTagZh: "改编证明题 · 11.4 节累积函数奇偶遗传（仅假设黎曼可积）与指数分母偶部提取法",
      questionEn: String.raw`<p>Let $a > 0$ and suppose $f \in \mathcal{R}([-a, a])$ is Riemann integrable on $[-a, a]$ (not assumed continuous). Define the accumulation function $F : [-a, a] \to \mathbb{R}$ by $F(x) := \int_0^x f(t)\,dt$ (using the orientation convention $\int_0^x = -\int_x^0$ when $x < 0$).</p>
      <p>(a) Using the Darboux reflection identity $\int_{-y}^0 f(t)\,dt = \int_0^y f(-u)\,du$ ($0 < y \le a$) established in the proof of Proposition 11.13, prove that if $f$ is <em>odd</em> on $[-a, a]$, then $F$ is <strong>even</strong> on $[-a, a]$; and if $f$ is <em>even</em> on $[-a, a]$, then $F$ is <strong>odd</strong> on $[-a, a]$. Verify the odd-$f$ case explicitly for $f(x) = \operatorname{sgn}(x)$ on $[-1, 1]$.</p>
      <p>(b) Let $g : [-a, a] \to \mathbb{R}$ be any continuous <strong>even</strong> function. By decomposing $h(x) := \dfrac{g(x)}{1 + e^x}$ into its even part $\frac{h(x) + h(-x)}{2}$ and odd part $\frac{h(x) - h(-x)}{2}$, prove that $\displaystyle\int_{-a}^a \frac{g(x)}{1 + e^x}\,dx = \int_0^a g(x)\,dx$, and hence evaluate $\displaystyle\int_{-\pi/2}^{\pi/2} \frac{\cos x}{1 + e^x}\,dx$.</p>`,
      questionZh: String.raw`<p>设 $a > 0$，且函数 $f \in \mathcal{R}([-a, a])$ 在闭区间 $[-a, a]$ 上黎曼可积（不假设连续）。定义累积函数 $F : [-a, a] \to \mathbb{R}$ 为 $F(x) := \int_0^x f(t)\,dt$（当 $x < 0$ 时按定向约定 $\int_0^x = -\int_x^0$）。</p>
      <p>(a) 利用命题 11.13 达布和证明中建立的反射积分等式 $\int_{-y}^0 f(t)\,dt = \int_0^y f(-u)\,du$（$0 < y \le a$），证明：若 $f$ 在 $[-a, a]$ 上为<em>奇函数</em>，则 $F$ 在 $[-a, a]$ 上为<strong>偶函数</strong>；若 $f$ 为<em>偶函数</em>，则 $F$ 为<strong>奇函数</strong>。并在 $[-1, 1]$ 上对间断奇函数 $f(x) = \operatorname{sgn}(x)$ 作显式检验。</p>
      <p>(b) 设 $g : [-a, a] \to \mathbb{R}$ 为任意连续<strong>偶函数</strong>。将 $h(x) := \dfrac{g(x)}{1 + e^x}$ 分解为偶部 $\frac{h(x) + h(-x)}{2}$ 与奇部 $\frac{h(x) - h(-x)}{2}$ 之和，证明 $\displaystyle\int_{-a}^a \frac{g(x)}{1 + e^x}\,dx = \int_0^a g(x)\,dx$，并由此求出 $\displaystyle\int_{-\pi/2}^{\pi/2} \frac{\cos x}{1 + e^x}\,dx$。</p>`,
      hintEn: String.raw`In (a), avoid differentiating $F$ (since $f$ need not be continuous); instead, treat $x = 0$, $x > 0$, and $x < 0$ using the orientation convention and the reflection identity on $[-y, 0]$. In (b), combine $h(x) + h(-x)$ over a common denominator using $g(-x) = g(x)$ and $e^{-x} = 1/e^x$, then apply Proposition 11.13.`,
      hintZh: String.raw`(a) 切勿对 $F$ 求导（因 $f$ 未必连续），应结合定向积分约定与 $[-y, 0]$ 上的反射等式分别讨论 $x = 0$、$x > 0$ 与 $x < 0$；(b) 利用 $g(-x) = g(x)$ 与 $e^{-x} = 1/e^x$ 通分化简 $h(x) + h(-x)$，再调用命题 11.13。`,
      answerShortEn: String.raw`(a) $F(-x) = -\int_0^x f(-u)\,du = \pm F(x)$ (for $\operatorname{sgn}$, $F(x) = |x|$ is even); (b) $h_{\text{even}}(x) = \frac{1}{2}g(x) \implies \int_{-\pi/2}^{\pi/2} \frac{\cos x}{1 + e^x}\,dx = 1$.`,
      answerShortZh: String.raw`(a) $F(-x) = -\int_0^x f(-u)\,du = \pm F(x)$（对 $\operatorname{sgn}$，$F(x) = |x|$ 为偶函数）；(b) 偶部 $h_{\text{even}}(x) = \frac{1}{2}g(x) \implies \int_{-\pi/2}^{\pi/2} \frac{\cos x}{1 + e^x}\,dx = 1$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Avoid differentiation (since discontinuous $f \in \mathcal{R}([-a, a])$ need not make $F$ differentiable everywhere!) by using Darboux reflection directly in (a), and exploit $\frac{1}{1+e^x} + \frac{1}{1+e^{-x}} = 1$ to extract the even part in (b).</p>
      <ol>
        <li><strong>Part (a) — Parity of $F(x) = \int_0^x f(t)\,dt$ for $f \in \mathcal{R}([-a, a])$:</strong>
          <ul>
            <li>At $x = 0$, $F(-0) = F(0) = \int_0^0 f(t)\,dt = 0 = -F(0)$, satisfying both conditions.</li>
            <li>Fix $y \in (0, a]$. Since $f \in \mathcal{R}([-a, a]) \implies f \in \mathcal{R}([-y, y])$ (Theorem 8.13), the Darboux reflection step in Proposition 11.13 gives $\int_{-y}^0 f(t)\,dt = \int_0^y f(-u)\,du$. By the orientation convention:
            $$F(-y) = \int_0^{-y} f(t)\,dt = -\int_{-y}^0 f(t)\,dt = -\int_0^y f(-u)\,du.$$
            If $f$ is <em>odd</em> ($f(-u) = -f(u)$), then $F(-y) = -\int_0^y \bigl(-f(u)\bigr)\,du = \int_0^y f(u)\,du = F(y)$; and for $x \in [-a, 0)$, putting $y = -x \in (0, a]$ gives $F(-x) = F(y) = F(-y) = F(x)$, so $F$ is <strong>even</strong> on $[-a, a]$.<br/>
            If $f$ is <em>even</em> ($f(-u) = f(u)$), then $F(-y) = -\int_0^y f(u)\,du = -F(y)$; and for $x \in [-a, 0)$, putting $y = -x \in (0, a]$ gives $F(-x) = F(y) = -F(-y) = -F(x)$, so $F$ is <strong>odd</strong> on $[-a, a]$.</li>
            <li><em>Check on $\operatorname{sgn}$:</em> $f(x) = \operatorname{sgn}(x)$ is odd and integrable on $[-1, 1]$ (discontinuous at $0$), and $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$ (Chapter 9, Example 9.6; Chapter 12.3), which is indeed even on $[-1, 1]$ (and not differentiable at $0$, showing why a derivative-based proof $(F(-x))' = -F'(-x)$ would fail at $0$!).</li>
          </ul>
        </li>
        <li><strong>Part (b) — Even/odd decomposition of $h(x) = \frac{g(x)}{1 + e^x}$:</strong> Since $1 + e^x > 1 > 0$ and $g$ is continuous on $[-a, a]$, both $h(x)$ and $h(-x)$ are continuous on $[-a, a]$. Using $g(-x) = g(x)$ and multiplying the second fraction by $\frac{e^x}{e^x}$:
        $$h(x) + h(-x) = \frac{g(x)}{1 + e^x} + \frac{g(-x)}{1 + e^{-x}} = g(x)\left(\frac{1}{1 + e^x} + \frac{e^x}{e^x + 1}\right) = g(x)\cdot\frac{1 + e^x}{1 + e^x} = g(x).$$
        Hence $h_{\text{even}}(x) := \frac{h(x) + h(-x)}{2} = \frac{1}{2}g(x)$ (continuous and even) and $h_{\text{odd}}(x) := \frac{h(x) - h(-x)}{2}$ (continuous and odd) satisfy $h = h_{\text{even}} + h_{\text{odd}}$. By linearity and Proposition 11.13:
        $$\int_{-a}^a \frac{g(x)}{1 + e^x}\,dx = \int_{-a}^a h_{\text{even}}(x)\,dx + \int_{-a}^a h_{\text{odd}}(x)\,dx = 2\int_0^a \frac{1}{2}g(x)\,dx + 0 = \int_0^a g(x)\,dx.$$
        Taking $a = \frac{\pi}{2}$ and the continuous even function $g(x) = \cos x$ gives
        $$\int_{-\pi/2}^{\pi/2} \frac{\cos x}{1 + e^x}\,dx = \int_0^{\pi/2} \cos x\,dx = \bigl[\sin x\bigr]_0^{\pi/2} = 1 - 0 = 1. \quad \square$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Even when an integrand $h(x)$ on $[-a, a]$ is <em>neither</em> even nor odd (such as $\frac{\cos x}{1 + e^x}$, which has no elementary primitive!), extracting its even part $h_{\text{even}}(x) = \frac{h(x) + h(-x)}{2}$ collapses $\int_{-a}^a h(x)\,dx = \int_0^a \bigl(h(x) + h(-x)\bigr)\,dx$ in seconds!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> (a) 因 $f$ 仅假设黎曼可积（累积函数 $F$ 在间断点未必可导！），严禁对 $F(-x)$ 求导证明，而应直接调用达布反射恒等式；(b) 利用指数恒等式 $\frac{1}{1+e^x} + \frac{1}{1+e^{-x}} = 1$ 提取非奇非偶函数的偶部。</p>
      <ol>
        <li><strong>(a) 累积函数奇偶性互换严格证明（覆盖正半轴、零点与负半轴）：</strong>
          <ul>
            <li>当 $x = 0$ 时，$F(-0) = F(0) = 0 = -F(0)$，自动满足奇偶等式。</li>
            <li>任取 $y \in (0, a]$。由子区间可积遗传性（定理 8.13）知 $f \in \mathcal{R}([-y, y])$，调用命题 11.13 证明中的达布反射等式 $\int_{-y}^0 f(t)\,dt = \int_0^y f(-u)\,du$ 及定向积分约定，得：
            $$F(-y) = \int_0^{-y} f(t)\,dt = -\int_{-y}^0 f(t)\,dt = -\int_0^y f(-u)\,du.$$
            若 $f$ 为<em>奇函数</em>（$f(-u) = -f(u)$），则 $F(-y) = \int_0^y f(u)\,du = F(y)$；再对任意负实数 $x \in [-a, 0)$ 令 $y = -x \in (0, a]$，有 $F(-x) = F(y) = F(-y) = F(x)$，故 $F$ 在 $[-a, a]$ 上为<strong>偶函数</strong>。<br/>
            若 $f$ 为<em>偶函数</em>（$f(-u) = f(u)$），则 $F(-y) = -\int_0^y f(u)\,du = -F(y)$；对 $x \in [-a, 0)$ 令 $y = -x > 0$，有 $F(-x) = F(y) = -F(-y) = -F(x)$，故 $F$ 在 $[-a, a]$ 上为<strong>奇函数</strong>。</li>
            <li><em>间断奇函数 $\operatorname{sgn}$ 检验：</em> 在 $[-1, 1]$ 上 $f(x) = \operatorname{sgn}(x)$ 为有界可积奇函数，其累积函数 $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$（第 9 章例 9.6）确为偶函数——且 $|x|$ 在 $x = 0$ 不可导，直观说明本题为何不能靠求导证奇偶！</li>
          </ul>
        </li>
        <li><strong>(b) 奇偶分解求 $\int_{-a}^a \frac{g(x)}{1 + e^x}\,dx$：</strong> 因 $1 + e^x > 1 > 0$ 且 $g$ 连续，故 $h(x)$ 与 $h(-x)$ 在 $[-a, a]$ 上均连续。利用 $g(-x) = g(x)$ 并将第二项分子分母同乘 $e^x$：
        $$h(x) + h(-x) = \frac{g(x)}{1 + e^x} + \frac{g(-x)}{1 + e^{-x}} = g(x)\left(\frac{1}{1 + e^x} + \frac{e^x}{e^x + 1}\right) = g(x).$$
        因此偶部 $h_{\text{even}}(x) := \frac{h(x) + h(-x)}{2} = \frac{1}{2}g(x)$ 为连续偶函数，奇部 $h_{\text{odd}}(x) := \frac{h(x) - h(-x)}{2}$ 为连续奇函数，且 $h = h_{\text{even}} + h_{\text{odd}}$。由线性性质与命题 11.13：
        $$\int_{-a}^a \frac{g(x)}{1 + e^x}\,dx = 2\int_0^a \frac{1}{2}g(x)\,dx + 0 = \int_0^a g(x)\,dx.$$
        取 $a = \frac{\pi}{2}$ 与连续偶函数 $g(x) = \cos x$，立得 $\int_{-\pi/2}^{\pi/2} \frac{\cos x}{1 + e^x}\,dx = \int_0^{\pi/2} \cos x\,dx = \bigl[\sin x\bigr]_0^{\pi/2} = 1$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 即使被积函数 $h(x)$ 整体非奇非偶（如根本没有初等原函数的 $\frac{\cos x}{1 + e^x}$），在对称区间 $[-a, a]$ 上拆出偶部 $\int_{-a}^a h(x)\,dx = \int_0^a \bigl(h(x) + h(-x)\bigr)\,dx$ 依然能化繁为简算出精确值！</p>`
    }
  ]
};

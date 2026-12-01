/* Course: mfc | ch14_curve_integrals.js — Week 4 (Part V · Chapter 14 · Non-Examinable Enrichment) */
CourseHub.data("mfc").ch14 = {
  id: "ch14",
  number: "Chapter 14 · Week 4 (Part V · Non-Examinable)",
  titleEn: "Integrals along Parameterised Curves (Optional / Non-Examinable)",
  titleZh: "第 14 章：参数曲线上的标量线积分（选学不考 · 多元积分前瞻）",
  subtitleEn: "[NON-EXAMINABLE ENRICHMENT] Continuously differentiable (C¹) plane curves γ(t) = (x(t), y(t)), Pythagorean arc-length element ds = √(x'(t)² + y'(t)²) dt, scalar line integrals ∫_C f ds (Definition 14.1), reparameterisation and direction invariance, arc length, multiplicity traps, and worked Examples 14.2–14.4.",
  subtitleZh: "【讲义明确标注：Non-examinable 选学不考】平面连续可导（C¹）参数曲线 γ(t) = (x(t), y(t))、勾股弧长微元 ds = √(x'(t)² + y'(t)²) dt、标量线积分 ∫_C f ds（定义 14.1）、重参数化与行进方向无关性、曲线弧长公式、重复描迹倍数陷阱及讲义例 14.2–14.4 精讲。",
  examWeight: "选学不考 · Non-Examinable（讲义 p. 140 / PDF 第 146 页明确声明不纳入期末考核，供后续多元微积分与物理线积分衔接拓展）",
  keyTakeaways: [
    {
      en: String.raw`[Non-Examinable Notice] Lecture Notes Part V, Chapter 14 (pp. 140–142 / PDF pp. 146–148) carries the boxed statement "Non-examinable material. This short introduction is included for familiarity and will not be examined." It covers ONLY scalar arc-length curve integrals $\int_C f\,ds$ (not vector-field line integrals) and reduces every curve integral to a single-variable Riemann integral.`,
      zh: String.raw`【选学不考声明】讲义第 V 部分第 14 章（pp. 140–142 / PDF 第 146–148 页）开篇加框注明 Non-examinable（选学不考，不纳入期末考核）。本章仅定义标量弧长线积分 $\int_C f\,ds$（不含向量场做功线积分），旨在展示如何把弯曲路径上的积分还原为一元黎曼定积分。`
    },
    {
      en: String.raw`$C^1$ Regularity & Definition 14.1: Strengthening Section 5.5's mere differentiability, $\gamma(t) = (x(t), y(t))$ requires $x, y$ to be continuously differentiable ($C^1$) on $[a, b]$ so the speed $\sqrt{x'(t)^2 + y'(t)^2}$ is continuous; with arc-length element $ds = \sqrt{x'(t)^2 + y'(t)^2}\,dt$, Definition 14.1 sets $\int_C f\,ds := \int_a^b f(x(t), y(t))\sqrt{x'(t)^2 + y'(t)^2}\,dt$.`,
      zh: String.raw`$C^1$ 光滑前提与定义 14.1：相比第 5.5 节求切线仅要求可导，本章加强为 $x(t), y(t)$ 在 $[a, b]$ 上连续可导（$C^1$），以保证速率 $\sqrt{x'(t)^2 + y'(t)^2}$ 连续可积；由勾股弧长微元 $ds = \sqrt{x'(t)^2 + y'(t)^2}\,dt$，定义 14.1 给出 $\int_C f\,ds := \int_a^b f(x(t), y(t))\sqrt{x'(t)^2 + y'(t)^2}\,dt$。`
    },
    {
      en: String.raw`Reparameterisation & Direction Invariance + Arc Length: Whenever $\gamma$ traces $C$ once with nonvanishing velocity $(x'(t), y'(t)) \neq (0, 0)$, $\int_C f\,ds$ is independent of the chosen $C^1$ parameterisation AND independent of the direction of travel; setting $f \equiv 1$ gives the geometric arc length $\operatorname{Length}(C) = \int_C 1\,ds = \int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt$.`,
      zh: String.raw`重参数化与方向无关性及弧长公式：只要 $C^1$ 参数化将曲线 $C$ 恰好单次描迹一遍且速度向量 $(x'(t), y'(t)) \neq (0, 0)$ 处处非零，则 $\int_C f\,ds$ 与参数选取及行进方向均无关；特别地取常数 $f \equiv 1$ 即定义曲线弧长 $\operatorname{Length}(C) = \int_C 1\,ds = \int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt$。`
    },
    {
      en: String.raw`Multiplicity / Retracing Trap: Because the speed factor $\sqrt{x'(t)^2 + y'(t)^2} \ge 0$ never turns negative, retracing a curve accumulates repeated passes instead of cancelling them—for instance, $\gamma(t) = (\cos t, \sin t)$ on $[0, 4\pi]$ wraps around the unit circle twice and yields $4\pi$, double the true circumference $2\pi$!`,
      zh: String.raw`重复描迹倍数陷阱：由于速率模长 $\sqrt{x'(t)^2 + y'(t)^2} \ge 0$ 恒非负，重复走过的弧段会被正号累加而非抵消——例如讲义指出的 $\gamma(t) = (\cos t, \sin t)$ 在 $[0, 4\pi]$ 上绕单位圆两周，算得积分值为 $4\pi$（即单周真值 $2\pi$ 的两倍）！`
    }
  ],
  sections: [
    {
      id: "14.1",
      titleEn: "14.1 C¹ Parameterised Plane Curves, Arc-Length Element ds & Definition 14.1 (Part V · Non-Examinable)",
      titleZh: "14.1 平面 C¹ 参数曲线、勾股弧长微元 ds 与标量线积分定义（Part V · 选学不考）",
      intuition: {
        en: String.raw`<p><strong>Non-Examinable Status:</strong> Chapter 14 (Notes pp. 140–142 / PDF pp. 146–148) is optional enrichment material at the end of Part V and will <em>not</em> be tested on the J1MFC exam.</p>
        <p><strong>Weighing a Curved Thin Wire in the Plane:</strong> Imagine a thin metal wire bent along a plane curve $C$, whose linear mass density at point $(x, y)$ is $f(x, y)$ (mass per unit length). As a parameter $t$ advances across a tiny step $[t, t + \Delta t]$ along $\gamma(t) = (x(t), y(t))$, the horizontal displacement is $\Delta x \approx x'(t)\,\Delta t$ and the vertical displacement is $\Delta y \approx y'(t)\,\Delta t$. By Pythagoras' theorem, the tiny piece of wire has length $\Delta s \approx \sqrt{(\Delta x)^2 + (\Delta y)^2} \approx \sqrt{x'(t)^2 + y'(t)^2}\,\Delta t$, so its small mass is $f(x(t), y(t))\,\Delta s$. Summing over $[a, b]$ converts the total mass of the curved wire into an ordinary single-variable integral in $t$!</p>`,
        zh: String.raw`<p><strong>考纲免考声明：</strong> 本章（讲义 pp. 140–142 / PDF 第 146–148 页）位于第 V 部分末尾，讲义标题下方加框声明为 <em>Non-examinable material</em>（选学不考），仅作后续多元微积分与物理线积分的衔接导读。</p>
        <p><strong>弯曲细金属丝称重的物理直觉：</strong> 设想平面上一根沿曲线 $C$ 弯曲的细丝，在点 $(x, y)$ 处的线密度（单位长度质量）为 $f(x, y)$。用参数曲线 $\gamma(t) = (x(t), y(t))$ 追踪细丝：在微小参数增量 $[t, t + \Delta t]$ 内，水平位移约为 $\Delta x \approx x'(t)\,\Delta t$，竖直位移约为 $\Delta y \approx y'(t)\,\Delta t$。由勾股定理，这一小段弯丝的实际长度并非 $\Delta t$ 或 $\Delta x$，而是斜边长 $\Delta s \approx \sqrt{(\Delta x)^2 + (\Delta y)^2} \approx \sqrt{x'(t)^2 + y'(t)^2}\,\Delta t$！用局部线密度 $f(x(t), y(t))$ 乘以微弧长 $\Delta s$ 再在 $[a, b]$ 上累加取极限，弯曲路径上的总质量就化归为我们熟悉的一元定积分。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "C¹ Parameterisation Hypothesis & Definition 14.1 (Scalar Line Integral along a Curve)",
          labelZh: "C¹ 连续可导参数化前提与定义 14.1（平面曲线上的标量弧长线积分）",
          contentEn: String.raw`<p><strong>Strengthening Section 5.5 to $C^1$ Regularity:</strong> Suppose a plane curve $C$ is parameterised by</p>
          $$\gamma(t) = (x(t), y(t)), \qquad a \le t \le b.$$
          <p>In Section 5.5 (Definition 5.24), finding the tangent slope $\frac{dy}{dx} = \frac{y'(t)}{x'(t)}$ at a point only required $x$ and $y$ to be differentiable. Here (Notes p. 140 / PDF p. 146) we strengthen the assumption: $x$ and $y$ are required to be <strong>continuously differentiable ($C^1$)</strong> on $[a, b]$, meaning $x'(t)$ and $y'(t)$ exist and are continuous throughout $[a, b]$. Over a small step $[t, t + \Delta t]$, Pythagoras' theorem motivates the heuristic arc-length element</p>
          $$\Delta s \approx \sqrt{x'(t)^2 + y'(t)^2}\,\Delta t, \qquad \text{written symbolically as } ds = \sqrt{x'(t)^2 + y'(t)^2}\,dt.$$
          <p><strong>Definition 14.1 (Scalar line integral):</strong> Let $C$ be parameterised by a $C^1$ map $\gamma(t) = (x(t), y(t))$ ($a \le t \le b$), and let $f$ be a real-valued function defined at the points of $C$ such that the composite $t \mapsto f(x(t), y(t))$ is continuous on $[a, b]$. The <em>line integral</em> (or <em>scalar curve integral</em>) of $f$ along $C$ is</p>
          $$\int_C f\,ds := \int_a^b f(x(t), y(t))\sqrt{x'(t)^2 + y'(t)^2}\,dt.$$
          <p>Because the integrand on the right-hand side is continuous on $[a, b]$, Definition 14.1 defines $\int_C f\,ds$ as an ordinary proper Riemann integral (Theorem 8.8).</p>`,
          contentZh: String.raw`<p><strong>从第 5.5 节“可导”加强为“连续可导（$C^1$）”：</strong> 设平面曲线 $C$ 由参数方程</p>
          $$\gamma(t) = (x(t), y(t)), \qquad a \le t \le b$$
          <p>给出。在第 5.5 节（定义 5.24）研究单点切线斜率 $\frac{dy}{dx} = \frac{y'(t)}{x'(t)}$ 时，只需假设 $x, y$ 可导；而在本章（讲义 p. 140 / PDF 第 146 页）要对速率做定积分，故将前提加强为 $x$ 与 $y$ 在闭区间 $[a, b]$ 上<strong>连续可导（$C^1$）</strong>——即导函数 $x'(t), y'(t)$ 在 $[a, b]$ 上处处存在且连续。在微区间 $[t, t + \Delta t]$ 上由勾股定理可得弧长近似关系</p>
          $$\Delta s \approx \sqrt{x'(t)^2 + y'(t)^2}\,\Delta t, \qquad \text{记号上写作弧长微元 } ds = \sqrt{x'(t)^2 + y'(t)^2}\,dt.$$
          <p><strong>定义 14.1（标量线积分）：</strong> 设曲线 $C$ 由上述 $C^1$ 映射 $\gamma(t) = (x(t), y(t))\ (a \le t \le b)$ 参数化，$f$ 为定义在 $C$ 各点上的实值函数，且复合函数 $t \mapsto f(x(t), y(t))$ 在 $[a, b]$ 上连续。则 $f$ 沿曲线 $C$ 的<em>线积分</em>（标量弧长线积分）定义为</p>
          $$\int_C f\,ds := \int_a^b f(x(t), y(t))\sqrt{x'(t)^2 + y'(t)^2}\,dt.$$
          <p>右端被积函数在有界闭区间 $[a, b]$ 上连续，故由第 8 章定理 8.8 知该常义黎曼积分必然存在。</p>`,
          noteEn: String.raw`<p><strong>Scope Boundary — Scalar vs Vector Line Integrals:</strong> Chapter 14 defines <em>only</em> the scalar arc-length integral $\int_C f\,ds$, where $f$ is a scalar-valued function and $ds$ carries the nonnegative Euclidean speed $\sqrt{x'(t)^2 + y'(t)^2}$. Vector-field line integrals ($\int_C \mathbf{F}\cdot d\mathbf{r}$ or $\int_C P\,dx + Q\,dy$, which measure mechanical work and reverse sign with orientation) are NOT part of J1MFC and appear later in multivariable calculus.</p>`,
          noteZh: String.raw`<p><strong>范围界定 —— 仅限标量弧长线积分：</strong> 本章只定义对弧长的<em>标量线积分</em> $\int_C f\,ds$（被积量 $f$ 为标量函数，$ds$ 含非负速率模长 $\sqrt{x'(t)^2 + y'(t)^2}$），<strong>不涉及</strong>向量场做功或通量线积分（如 $\int_C \mathbf{F}\cdot d\mathbf{r}$ 或 $\int_C P\,dx + Q\,dy$，后者在反向时会变号，留待高年级多元微积分学习）。</p>`,
          proofEn: String.raw`<p><strong>Why $C^1$ Regularity Guarantees Riemann Integrability &amp; Chord-Sum Intuition:</strong></p>
          <ol>
            <li><strong>Continuity of the integrand on $[a, b]$:</strong> Because $x'$ and $y'$ are continuous on $[a, b]$, the sum of squares $h(t) := x'(t)^2 + y'(t)^2 \ge 0$ is continuous on $[a, b]$ by algebra of continuous functions (Chapter 3). Since the square-root function $r \mapsto \sqrt{r}$ is continuous on $[0, \infty)$, the composite speed function $v(t) := \sqrt{x'(t)^2 + y'(t)^2}$ is continuous on $[a, b]$. Multiplying $v(t)$ by the continuous function $t \mapsto f(x(t), y(t))$ yields a continuous integrand on $[a, b]$, which is Riemann integrable by Theorem 8.8. <em>(Contrast Exercise 4.32: $x(t) = t^2\sin(1/t)$ with $x(0)=0$ is differentiable everywhere on $[0, 1]$, yet $x'(t)$ is discontinuous at $0$—showing why mere differentiability does not automatically make $v(t)$ continuous!)</em></li>
            <li><strong>Polygonal chord heuristic:</strong> Partition $[a, b]$ via $a = t_0 < t_1 < \dots < t_n = b$ with $\Delta t_i = t_i - t_{i-1} > 0$. Approximating the arc from $\gamma(t_{i-1})$ to $\gamma(t_i)$ by its straight chord gives Euclidean chord length
            $$\sqrt{\bigl(x(t_i) - x(t_{i-1})\bigr)^2 + \bigl(y(t_i) - y(t_{i-1})\bigr)^2} \approx \sqrt{\bigl(x'(t_{i-1})\,\Delta t_i\bigr)^2 + \bigl(y'(t_{i-1})\,\Delta t_i\bigr)^2} = \sqrt{x'(t_{i-1})^2 + y'(t_{i-1})^2}\,\Delta t_i,$$
            because $\Delta t_i > 0 \implies \sqrt{(\Delta t_i)^2} = \Delta t_i$. Weighting each chord by $f(x(t_{i-1}), y(t_{i-1}))$ produces a Riemann sum for $\int_a^b f(x(t), y(t))\sqrt{x'(t)^2 + y'(t)^2}\,dt$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>为何需要 $C^1$ 连续可导前提及折线弦长逼近直觉：</strong></p>
          <ol>
            <li><strong>保证被积函数在 $[a, b]$ 上连续可积：</strong> 由 $x', y'$ 在 $[a, b]$ 上连续及连续函数的四则运算（第 3 章），非负函数 $h(t) := x'(t)^2 + y'(t)^2 \ge 0$ 在 $[a, b]$ 上连续；再与 $[0, \infty)$ 上连续的开方函数 $r \mapsto \sqrt{r}$ 复合，可知瞬时速率 $v(t) := \sqrt{x'(t)^2 + y'(t)^2}$ 在 $[a, b]$ 上连续。将其与连续函数 $t \mapsto f(x(t), y(t))$ 相乘，所得被积函数在闭区间 $[a, b]$ 上连续，按定理 8.8 必黎曼可积。<em>（对比第 4 章习题 4.32：$x(t)=t^2\sin(1/t)\ (x(0)=0)$ 在 $[0, 1]$ 处处可导，但导函数在 $0$ 处剧烈振荡不连续——这正说明仅有“可导”不足以保证速率函数连续！）</em></li>
            <li><strong>内接折线弦长近似：</strong> 取 $[a, b]$ 的分割 $a = t_0 < t_1 < \dots < t_n = b$（$\Delta t_i = t_i - t_{i-1} > 0$），连接相邻两点 $\gamma(t_{i-1})$ 与 $\gamma(t_i)$ 的直线弦长为
            $$\sqrt{\bigl(x(t_i) - x(t_{i-1})\bigr)^2 + \bigl(y(t_i) - y(t_{i-1})\bigr)^2} \approx \sqrt{\bigl(x'(t_{i-1})\,\Delta t_i\bigr)^2 + \bigl(y'(t_{i-1})\,\Delta t_i\bigr)^2} = \sqrt{x'(t_{i-1})^2 + y'(t_{i-1})^2}\,\Delta t_i,$$
            其中用到 $\Delta t_i > 0 \implies \sqrt{(\Delta t_i)^2} = \Delta t_i$。乘上采样点密度 $f(x(t_{i-1}), y(t_{i-1}))$ 并求和，便得到定义 14.1 右端定积分的黎曼和形式。 $\square$</li>
          </ol>`
        },
        {
          type: "remark",
          labelEn: "Function-Graph Special Case y = g(x) & Guard Against Dropping the Speed Factor",
          labelZh: "显函数图像特例 y = g(x) 的弧长微元公式与漏乘速率因子警示",
          contentEn: String.raw`<p><strong>Graph of a $C^1$ Function $y = g(x)$ ($a \le x \le b$):</strong> Every ordinary function graph is automatically a parameterised curve under the natural choice $x(t) = t,\ y(t) = g(t)$ for $t \in [a, b]$. Then $x'(t) = 1$ and $y'(t) = g'(t)$, so the arc-length element simplifies to</p>
          $$ds = \sqrt{1^2 + g'(t)^2}\,dt = \sqrt{1 + g'(t)^2}\,dt, \qquad \int_C f\,ds = \int_a^b f(t, g(t))\sqrt{1 + g'(t)^2}\,dt.$$
          <p>Notice the geometric contrast with Chapter 8: $\int_a^b g(x)\,dx$ measures the <em>signed area</em> between the graph and the $x$-axis, whereas $\int_C 1\,ds = \int_a^b \sqrt{1 + g'(x)^2}\,dx$ measures the <em>arc length of the curve itself</em>. On a horizontal segment $y = c$, $g'(x) = 0$ gives $ds = dx$ and length $b - a$; on a slanted line $y = mx$, $g'(x) = m$ stretches every horizontal step $dx$ by the constant factor $\sqrt{1 + m^2} > 1$.</p>`,
          contentZh: String.raw`<p><strong>一元显函数图像 $y = g(x)\ (a \le x \le b)$ 特例：</strong> 任一 $C^1$ 函数图像都可取自然参数化 $x(t) = t,\ y(t) = g(t)\ (t \in [a, b])$。此时 $x'(t) = 1,\ y'(t) = g'(t)$，弧长微元与标量线积分直接化简为</p>
          $$ds = \sqrt{1^2 + g'(t)^2}\,dt = \sqrt{1 + g'(t)^2}\,dt, \qquad \int_C f\,ds = \int_a^b f(t, g(t))\sqrt{1 + g'(t)^2}\,dt.$$
          <p>请对比第 8 章定积分的几何意义：$\int_a^b g(x)\,dx$ 度量曲线下方的<em>有向面积</em>，而 $\int_C 1\,ds = \int_a^b \sqrt{1 + g'(x)^2}\,dx$ 度量曲线本身的<em>几何长度</em>。当 $y = c$ 水平时 $g'(x) = 0 \implies ds = dx$，长度恰为 $b - a$；当斜直线 $y = mx$ 倾斜时，$ds = \sqrt{1 + m^2}\,dx$ 自动为每段水平投影乘上斜边放大系数 $\sqrt{1 + m^2}$。</p>`,
          noteEn: String.raw`<p><strong>Most Common Calculation Error:</strong> Never substitute $(x(t), y(t))$ into $f$ and write $\int_a^b f(x(t), y(t))\,dt$ without multiplying by $\sqrt{x'(t)^2 + y'(t)^2}$! Without the speed factor, running through the same curve twice as fast would cut the integral in half, violating geometric invariance.</p>`,
          noteZh: String.raw`<p><strong>头号计算易错点：</strong> 切忌只把 $(x(t), y(t))$ 代入 $f(x, y)$ 算 $\int_a^b f(x(t), y(t))\,dt$ 而<strong>漏乘速率因子</strong> $\sqrt{x'(t)^2 + y'(t)^2}$！一旦漏乘该因子，把参数行进速度翻倍就会使积分值莫名减半，丧失几何意义。</p>`
        }
      ]
    },
    {
      id: "14.2",
      titleEn: "14.2 Reparameterisation & Direction Invariance, Arc Length & Worked Examples 14.2–14.4 (Part V · Non-Examinable)",
      titleZh: "14.2 重参数化与方向无关性、曲线弧长、重复描迹陷阱及讲义三例精讲（Part V · 选学不考）",
      intuition: {
        en: String.raw`<p><strong>Why Weighing Backwards Does Not Make Mass Negative:</strong> If a curved wire weighs $3\text{ kg}$, measuring it from tip $A$ to tip $B$ or backwards from $B$ to $A$ must still give $+3\text{ kg}$! In 1D calculus, swapping bounds flips the sign ($\int_b^a g(t)\,dt = -\int_a^b g(t)\,dt$). Why doesn't reversing a curve negate $\int_C f\,ds$? Because reversing parameter time introduces a $(-1)$ derivative inside $\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2}$, where squaring turns $(-1)^2$ into $+1$—producing $|-1| = +1$ rather than $-1$, which cancels the reversed limits! On the other hand, walking around a circular wire <em>twice</em> weighs every atom twice, doubling the integral.</p>`,
        zh: String.raw`<p><strong>为什么倒着量金属丝不会算出“负质量”？</strong> 一根重 $3\text{ kg}$ 的弯铁丝，无论从左端量到右端还是从右端倒着量回左端，总质量都必须是 $+3\text{ kg}$！在一元定积分中交换上下限会变号（$\int_b^a g(t)\,dt = -\int_a^b g(t)\,dt$），为何标量线积分反向却不变号？奥秘就在根号 $\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2}$ 里：反向求导产生的负号在平方后变成 $(-1)^2 = +1$，开方出来的是绝对值 $|-1| = +1$ 而非 $-1$，恰好抵消了积分上下限翻转产生的负号！反过来，正是因为速率模长永远非负，如果你沿着圆环绕行<strong>两圈</strong>，每一小段都被正号累加两次，积分结果自然翻倍。</p>`
      },
      concepts: [
        {
          type: "proposition",
          labelEn: "Reparameterisation & Direction Invariance, Arc Length & Multiplicity Warning (Notes p. 140)",
          labelZh: "单次非零速重参数化与方向无关性、曲线弧长公式及重复描迹陷阱（讲义 p. 140）",
          contentEn: String.raw`<p><strong>Reparameterisation &amp; Traversal-Direction Invariance (stated without proof in Notes p. 140 / PDF p. 146):</strong> Suppose $\gamma(t) = (x(t), y(t))$ ($a \le t \le b$) is a $C^1$ parameterisation that traces the curve $C$ <em>exactly once</em> and whose velocity vector $(x'(t), y'(t)) \neq (0, 0)$ <em>never vanishes</em> on $[a, b]$. Then every other $C^1$ parameterisation of $C$ with these two properties—<strong>in either direction of traversal</strong>—gives the exact same value of $\int_C f\,ds$.</p>
          <p><strong>Arc Length of a Curve ($f \equiv 1$):</strong> For any single-pass, nonvanishing-velocity $C^1$ parameterisation of $C$, setting the constant integrand $f(x, y) = 1$ defines the geometric <em>length</em> of $C$:</p>
          $$\operatorname{Length}(C) := \int_C 1\,ds = \int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt.$$
          <p><strong>Multiplicity / Retracing Trap (Notes p. 140):</strong> If a parameterisation retraces part or all of $C$, Definition 14.1 adds each traversal positively and can yield a strictly larger value. For example, $\gamma(t) = (\cos t, \sin t)$ on $0 \le t \le 4\pi$ has unit speed $\sqrt{(-\sin t)^2 + (\cos t)^2} = 1$, so</p>
          $$\int_0^{4\pi} \sqrt{(-\sin t)^2 + (\cos t)^2}\,dt = \int_0^{4\pi} 1\,dt = 4\pi \neq 2\pi,$$
          <p>because $t \in [0, 4\pi]$ wraps around the unit circle <em>twice</em>, doubling its true circumference $2\pi$.</p>`,
          contentZh: String.raw`<p><strong>重参数化不变性与方向无关性（讲义 p. 140 / PDF 第 146 页陈述不证）：</strong> 若 $C^1$ 参数化 $\gamma(t) = (x(t), y(t))\ (a \le t \le b)$ 将曲线 $C$ <em>恰好单次描迹一遍</em>，且速度向量 $(x'(t), y'(t)) \neq (0, 0)$ 在 $[a, b]$ 上<em>处处非零</em>，则 $C$ 的任何其他满足这两条性质的 $C^1$ 参数化——<strong>无论正向还是反向行进</strong>——代入定义 14.1 所算出的 $\int_C f\,ds$ 数值完全相同。</p>
          <p><strong>曲线弧长公式（取 $f \equiv 1$）：</strong> 对满足上述单次非零速条件的 $C^1$ 参数化，取常值被积函数 $f(x, y) = 1$ 即定义出曲线 $C$ 的几何<em>弧长</em>：</p>
          $$\operatorname{Length}(C) := \int_C 1\,ds = \int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt.$$
          <p><strong>重复描迹倍数陷阱（讲义 p. 140）：</strong> 若参数化重复描迹了曲线，积分会把每次经过的贡献叠加起来而给出偏大的结果。讲义给出典型警示：取 $\gamma(t) = (\cos t, \sin t)$，但参数区间取 $0 \le t \le 4\pi$，虽仍有单位速率 $\sqrt{(-\sin t)^2 + (\cos t)^2} = 1$，却算出</p>
          $$\int_0^{4\pi} \sqrt{(-\sin t)^2 + (\cos t)^2}\,dt = \int_0^{4\pi} 1\,dt = 4\pi \neq 2\pi,$$
          <p>原因正在于 $[0, 4\pi]$ 绕单位圆走了整整两周，算得两圈总路程 $4\pi$ 而非单位圆周长 $2\pi$！</p>`,
          noteEn: String.raw`<p><strong>Contrast with Chapter 10 Oriented Substitution:</strong> In 1D substitution $\int_a^b g(t)\,dt = \int_\alpha^\beta g(\varphi(u))\varphi'(u)\,du$ (Theorem 10.2), the derivative factor $\varphi'(u)$ keeps its sign; inside $\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2}$, however, the Chain Rule produces $\sqrt{\varphi'(u)^2} = |\varphi'(u)| \ge 0$!</p>`,
          noteZh: String.raw`<p><strong>对比第 10 章定积分换元定理 10.2：</strong> 一元换元公式 $\int_a^b g(t)\,dt = \int_\alpha^\beta g(\varphi(u))\varphi'(u)\,du$ 中导数因子 $\varphi'(u)$ <strong>保留正负号</strong>；而在弧长微元 $\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2}$ 中，链式法则提出来的是带绝对值的 $\sqrt{\varphi'(u)^2} = |\varphi'(u)| \ge 0$！</p>`,
          proofEn: String.raw`<p><strong>Proof of Reversed-Traversal &amp; Smooth Reparameterisation Invariance via Theorem 10.2 (Enrichment Derivation):</strong></p>
          <p><em>1. Canonical order-reversing parameterisation $\widetilde{\gamma}(u) = \gamma(a + b - u)$:</em> Given $\gamma(t) = (x(t), y(t))$ on $[a, b]$, define $\widetilde{\gamma}(u) = (\widetilde{x}(u), \widetilde{y}(u)) := \bigl(x(a + b - u),\ y(a + b - u)\bigr)$ for $u \in [a, b]$. As $u$ increases from $a$ to $b$, $t(u) := a + b - u$ decreases from $t(a) = b$ to $t(b) = a$, tracing $C$ once in the exact opposite direction. By the Chain Rule, $\widetilde{x}'(u) = -x'(a + b - u)$ and $\widetilde{y}'(u) = -y'(a + b - u)$, so the minus signs disappear inside the square root:</p>
          $$\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2} = \sqrt{\bigl(-x'(a + b - u)\bigr)^2 + \bigl(-y'(a + b - u)\bigr)^2} = \sqrt{x'(a + b - u)^2 + y'(a + b - u)^2} \ge 0.$$
          <p>Write $g(t) := f(x(t), y(t))\sqrt{x'(t)^2 + y'(t)^2}$, which is continuous on $[a, b]$. Applying <strong>Theorem 10.2 (Substitution, Section 10.2)</strong> with $t(u) = a + b - u$, $t'(u) = -1$, $t(a) = b$, and $t(b) = a$ yields</p>
          $$\begin{aligned}
          \int_a^b f(\widetilde{x}(u), \widetilde{y}(u))\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2}\,du
          &= \int_a^b g(a + b - u)\,du = -\int_a^b g(t(u))\cdot(-1)\,du \\
          &\stackrel{\text{Thm 10.2}}{=} -\int_{t(a)}^{t(b)} g(t)\,dt = -\int_b^a g(t)\,dt = \int_a^b g(t)\,dt = \int_C f\,ds,
          \end{aligned}$$
          <p>where $-\int_b^a g(t)\,dt = \int_a^b g(t)\,dt$ uses the oriented definite-integral convention (Section 8.2, Equation 8.3 &amp; Section 10.1): the positive speed norm refuses to flip sign, cancelling the flipped endpoints!</p>
          <p><em>2. General monotonic $C^1$ reparameterisation $\widetilde{\gamma}(u) = \gamma(\varphi(u))$ on $[\alpha, \beta]$:</em> Let $\varphi : [\alpha, \beta] \to [a, b]$ be a monotonic $C^1$ bijection (if $\widetilde{\gamma}'(u) = \varphi'(u)\gamma'(\varphi(u)) \neq (0, 0)$ everywhere, then additionally $\varphi'(u) \neq 0$ on $[\alpha, \beta]$). By the Chain Rule, $\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2} = |\varphi'(u)|\sqrt{x'(\varphi(u))^2 + y'(\varphi(u))^2}$. When $\varphi$ is increasing ($\varphi'(u) \ge 0$, $\varphi(\alpha) = a$, $\varphi(\beta) = b$), $|\varphi'(u)| = \varphi'(u)$ yields $\int_\alpha^\beta g(\varphi(u))\varphi'(u)\,du = \int_a^b g(t)\,dt$ directly by Theorem 10.2; when $\varphi$ is decreasing ($\varphi'(u) \le 0$, $\varphi(\alpha) = b$, $\varphi(\beta) = a$), $|\varphi'(u)| = -\varphi'(u)$ yields $-\int_\alpha^\beta g(\varphi(u))\varphi'(u)\,du = -\int_b^a g(t)\,dt = \int_a^b g(t)\,dt$. $\square$</p>`,
          proofZh: String.raw`<p><strong>用第 10 章换元定理 10.2 证明反向遍历与一般重参数化不变性（拓展推导）：</strong></p>
          <p><em>1. 标准反向参数化 $\widetilde{\gamma}(u) = \gamma(a + b - u)$ 的逐项抵消机制：</em> 设 $\gamma(t) = (x(t), y(t))$ 定义在 $[a, b]$ 上，令 $\widetilde{\gamma}(u) = (\widetilde{x}(u), \widetilde{y}(u)) := \bigl(x(a + b - u),\ y(a + b - u)\bigr)\ (u \in [a, b])$。当 $u$ 从 $a$ 增至 $b$ 时，$t(u) := a + b - u$ 从 $t(a) = b$ 减至 $t(b) = a$，恰好从终点倒退回起点描迹同一条曲线 $C$。由链式法则，$\widetilde{x}'(u) = -x'(a + b - u),\ \widetilde{y}'(u) = -y'(a + b - u)$，代入速率模长后负号被平方彻底抹平：</p>
          $$\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2} = \sqrt{\bigl(-x'(a + b - u)\bigr)^2 + \bigl(-y'(a + b - u)\bigr)^2} = \sqrt{x'(a + b - u)^2 + y'(a + b - u)^2} \ge 0.$$
          <p>记连续函数 $g(t) := f(x(t), y(t))\sqrt{x'(t)^2 + y'(t)^2}$。对 $t(u) = a + b - u$（满足 $t'(u) = -1,\ t(a) = b,\ t(b) = a$）套用<strong>第 10.2 节换元定理 10.2</strong>，立得：</p>
          $$\begin{aligned}
          \int_a^b f(\widetilde{x}(u), \widetilde{y}(u))\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2}\,du
          &= \int_a^b g(a + b - u)\,du = -\int_a^b g(t(u))\cdot(-1)\,du \\
          &\stackrel{\text{定理 10.2}}{=} -\int_{t(a)}^{t(b)} g(t)\,dt = -\int_b^a g(t)\,dt = \int_a^b g(t)\,dt = \int_C f\,ds,
          \end{aligned}$$
          <p>最后一步用到第 8.2 节式 (8.3)（及第 10.1 节）有向上下限约定 $-\int_b^a g(t)\,dt = \int_a^b g(t)\,dt$——速率模长保持正号，与上下限翻转的负号精准抵消！</p>
          <p><em>2. 一般单调 $C^1$ 重参数化 $\widetilde{\gamma}(u) = \gamma(\varphi(u))\ (u \in [\alpha, \beta])$：</em> 设 $\varphi : [\alpha, \beta] \to [a, b]$ 为单调 $C^1$ 双射（若同时要求新参数化速度处处非零 $\widetilde{\gamma}'(u) = \varphi'(u)\gamma'(\varphi(u)) \neq (0, 0)$，则更有 $\varphi'(u) \neq 0$）。由链式法则，$\sqrt{\widetilde{x}'(u)^2 + \widetilde{y}'(u)^2} = |\varphi'(u)|\sqrt{x'(\varphi(u))^2 + y'(\varphi(u))^2}$。当 $\varphi$ 递增（$\varphi'(u) \ge 0$，且端点 $\varphi(\alpha) = a,\ \varphi(\beta) = b$）时，$|\varphi'(u)| = \varphi'(u)$，由定理 10.2 直接得 $\int_\alpha^\beta g(\varphi(u))\varphi'(u)\,du = \int_a^b g(t)\,dt$；当 $\varphi$ 递减（$\varphi'(u) \le 0$，且端点 $\varphi(\alpha) = b,\ \varphi(\beta) = a$）时，$|\varphi'(u)| = -\varphi'(u)$，由定理 10.2 得 $-\int_\alpha^\beta g(\varphi(u))\varphi'(u)\,du = -\int_b^a g(t)\,dt = \int_a^b g(t)\,dt$。 $\square$</p>`
        },
        {
          type: "example",
          labelEn: "Worked Examples 14.2–14.4 & Figure 14.1 (Segment, Quarter Circle & Parabolic Arc)",
          labelZh: "讲义例 14.2–14.4 与图 14.1 全解（直线段、四分之一圆与抛物线弧换元）",
          contentEn: String.raw`<p><strong>Figure 14.1 &amp; Lecture Notes Examples 14.2–14.4 (pp. 141–142 / PDF pp. 147–148):</strong> The notes illustrate Definition 14.1 on three fundamental plane curves:</p>
          <ul>
            <li><strong>Example 14.2 (A straight segment, p. 141):</strong> Let $C$ be the line segment from $(0, 0)$ to $(1, 2)$ parameterised by $x(t) = t,\ y(t) = 2t$ ($0 \le t \le 1$), and let $f(x, y) = x + y$. Then $x'(t) = 1$, $y'(t) = 2$, the speed is constant $\sqrt{x'(t)^2 + y'(t)^2} = \sqrt{1 + 4} = \sqrt{5}$, and $f(x(t), y(t)) = t + 2t = 3t$:
              $$\int_C (x + y)\,ds = \int_0^1 3\sqrt{5}\,t\,dt = 3\sqrt{5}\left[\frac{t^2}{2}\right]_0^1 = \frac{3\sqrt{5}}{2}.$$
              With $f = 1$, the length is $\operatorname{Length}(C) = \int_0^1 \sqrt{5}\,dt = \sqrt{5}$, matching Pythagoras' theorem $\sqrt{(1-0)^2 + (2-0)^2} = \sqrt{5}$.</li>
            <li><strong>Example 14.3 (A quarter circle, p. 141):</strong> Let $C$ be the first-quadrant quarter unit circle from $(1, 0)$ to $(0, 1)$ parameterised by $x(t) = \cos t,\ y(t) = \sin t$ ($0 \le t \le \frac{\pi}{2}$), and let $f(x, y) = x$. Since $x'(t) = -\sin t$ and $y'(t) = \cos t$, we have $\sqrt{(-\sin t)^2 + (\cos t)^2} = 1$:
              $$\int_C x\,ds = \int_0^{\pi/2} \cos t\,dt = [\sin t]_0^{\pi/2} = 1.$$
              With $f = 1$, the length of the quarter unit circle is $\operatorname{Length}(C) = \int_0^{\pi/2} 1\,dt = \frac{\pi}{2}$.</li>
            <li><strong>Example 14.4 (A substitution along a parabola, pp. 141–142):</strong> Let $C$ be the parabolic arc $y = x^2$ from $(0, 0)$ to $(1, 1)$ parameterised by $x(t) = t,\ y(t) = t^2$ ($0 \le t \le 1$), and let $f(x, y) = x$. Here $x'(t) = 1$, $y'(t) = 2t$, so $\sqrt{x'(t)^2 + y'(t)^2} = \sqrt{1 + 4t^2}$. Substituting $u = 1 + 4t^2$ (Theorem 10.2) gives $du = 8t\,dt$ with transformed bounds $t = 0 \mapsto u = 1$ and $t = 1 \mapsto u = 5$:
              $$\int_C x\,ds = \int_0^1 t\sqrt{1 + 4t^2}\,dt = \frac{1}{8}\int_1^5 u^{1/2}\,du = \frac{1}{8}\left[\frac{2u^{3/2}}{3}\right]_1^5 = \frac{5\sqrt{5} - 1}{12}.$$</li>
          </ul>`,
          contentZh: String.raw`<p><strong>讲义图 14.1 与例 14.2–14.4 完整精讲（pp. 141–142 / PDF 第 147–148 页）：</strong> 讲义在三种典型平面几何曲线上完整演示了定义 14.1 的降维计算：</p>
          <ul>
            <li><strong>例 14.2（斜直线段，p. 141）：</strong> 设 $C$ 为从 $(0, 0)$ 到 $(1, 2)$ 的直线段，取参数化 $x(t) = t,\ y(t) = 2t\ (0 \le t \le 1)$，被积函数 $f(x, y) = x + y$。求导得 $x'(t) = 1,\ y'(t) = 2$，常速率因子为 $\sqrt{1 + 4} = \sqrt{5}$，且 $f(x(t), y(t)) = 3t$：
              $$\int_C (x + y)\,ds = \int_0^1 3\sqrt{5}\,t\,dt = 3\sqrt{5}\left[\frac{t^2}{2}\right]_0^1 = \frac{3\sqrt{5}}{2}.$$
              若改取 $f = 1$，算得弧长 $\operatorname{Length}(C) = \int_0^1 \sqrt{5}\,dt = \sqrt{5}$，与直角三角形斜边长 $\sqrt{1^2 + 2^2} = \sqrt{5}$ 完全一致。</li>
            <li><strong>例 14.3（第一象限四分之一单位圆，p. 141）：</strong> 设 $C$ 由 $x(t) = \cos t,\ y(t) = \sin t\ (0 \le t \le \frac{\pi}{2})$ 参数化（从 $(1, 0)$ 逆时针至 $(0, 1)$），取 $f(x, y) = x$。由 $\sqrt{(-\sin t)^2 + (\cos t)^2} = 1$ 得 $ds = dt$：
              $$\int_C x\,ds = \int_0^{\pi/2} \cos t\,dt = [\sin t]_0^{\pi/2} = 1.$$
              取 $f = 1$ 得四分之一圆弧长为 $\operatorname{Length}(C) = \int_0^{\pi/2} 1\,dt = \frac{\pi}{2}$。</li>
            <li><strong>例 14.4（抛物线弧上的换元积分，pp. 141–142）：</strong> 设 $C$ 为抛物线 $y = x^2$ 从 $(0, 0)$ 到 $(1, 1)$ 的弧段，取 $x(t) = t,\ y(t) = t^2\ (0 \le t \le 1)$，求 $\int_C x\,ds$。此时 $\sqrt{x'(t)^2 + y'(t)^2} = \sqrt{1 + 4t^2}$，令 $u = 1 + 4t^2$（$du = 8t\,dt$，端点同步变为 $t = 0 \mapsto u = 1$，$t = 1 \mapsto u = 5$）：
              $$\int_C x\,ds = \int_0^1 t\sqrt{1 + 4t^2}\,dt = \frac{1}{8}\int_1^5 u^{1/2}\,du = \frac{1}{8}\left[\frac{2u^{3/2}}{3}\right]_1^5 = \frac{5\sqrt{5} - 1}{12}.$$</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Why Example 14.4 Integrated $x$ Instead of $1$ (Bridge to Section 11.3):</strong> In $\int_0^1 t\sqrt{1 + 4t^2}\,dt$, the outer factor $x(t) = t$ supplied the derivative factor $du = 8t\,dt$! By contrast, the pure parabolic arc length $\operatorname{Length}(C) = \int_0^1 \sqrt{1 + 4t^2}\,dt$ lacks an outside $t$: either substitute $2t = \sinh s$ to obtain $\frac{1}{2}\int \cosh^2 s\,ds$ and apply the logarithmic inverse formula $s = \log\bigl(2t + \sqrt{1 + 4t^2}\bigr)$ from Example 11.10, or integrate by parts directly and invoke Section 11.3, Equation (11.3), yielding $\frac{\sqrt{5}}{2} + \frac{1}{4}\log(2 + \sqrt{5})$.</p>`,
          noteZh: String.raw`<p><strong>思考：为何例 14.4 求 $\int_C x\,ds$ 易而求纯弧长难？（联动第 11.3 节）：</strong> 在 $\int_0^1 t\sqrt{1 + 4t^2}\,dt$ 中，外层的 $x(t) = t$ 恰好为内层 $u = 1 + 4t^2$ 提供了凑微分因子 $du = 8t\,dt$！若改求抛物线纯弧长 $\operatorname{Length}(C) = \int_0^1 \sqrt{1 + 4t^2}\,dt$，根号外没有 $t$：既可作双曲换元 $2t = \sinh s$ 化为 $\frac{1}{2}\int \cosh^2 s\,ds$ 并结合例 11.10 的对数反解式 $s = \log\bigl(2t + \sqrt{1 + 4t^2}\bigr)$，也可直接分部积分并调用第 11.3 节式 (11.3)，算得 $\frac{\sqrt{5}}{2} + \frac{1}{4}\log(2 + \sqrt{5})$。</p>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-14-1",
      sourceEn: "Chapter 14 Companion Exercise (Non-Examinable) 1 — Reparameterisation, Reversed Traversal & Out-and-Back Retracing (cf. Examples 14.2–14.3)",
      sourceZh: "第 14 章讲义例 14.2–14.4 配套拓展训练（选学不考）1 —— 变速、反向参数化不变性与往返描迹陷阱（对照例 14.2–14.3）",
      questionEn: String.raw`<p><em>(Note: Lecture Notes Chapter 14 is non-examinable and ends after Example 14.4 with 0 formal exercises; these two companion exercises directly test Definition 14.1, invariance, and Examples 14.2–14.4.)</em></p>
      <ol>
        <li>Let $C$ be the straight segment between $(0, 0)$ and $(1, 2)$ and let $f(x, y) = x + y$ as in Example 14.2. Compute Definition 14.1 explicitly under:
          (a) the double-speed parameterisation $\gamma_1(u) = (2u, 4u)$ for $0 \le u \le \frac{1}{2}$;
          (b) the reversed parameterisation $\gamma_2(s) = (1 - s, 2 - 2s)$ for $0 \le s \le 1$ from $(1, 2)$ back to $(0, 0)$, verifying that both give $\frac{3\sqrt{5}}{2}$.</li>
        <li>On the quarter circle of Example 14.3 with $f(x, y) = x$, define $\sigma(t) = \bigl(\cos(\frac{\pi}{2}\sin t),\ \sin(\frac{\pi}{2}\sin t)\bigr)$ for $0 \le t \le \pi$. Evaluate $\int_0^\pi x(t)\sqrt{x'(t)^2 + y'(t)^2}\,dt$, and explain which two hypotheses of the invariance remark on p. 140 fail for $\sigma$.</li>
      </ol>`,
      questionZh: String.raw`<p><em>（注：讲义第 14 章为选学不考章节，正文至例 14.4 结束未另设习题；以下两道配套拓展训练紧扣定义 14.1、不变性条件与例 14.2–14.4。）</em></p>
      <ol>
        <li>取例 14.2 中连接 $(0, 0)$ 与 $(1, 2)$ 的线段 $C$ 及函数 $f(x, y) = x + y$，直接按定义 14.1 计算下列两种参数化下的线积分并核对结果是否仍为 $\frac{3\sqrt{5}}{2}$：
          (a) 二倍速同向参数化 $\gamma_1(u) = (2u, 4u)\ (0 \le u \le \frac{1}{2})$；
          (b) 从 $(1, 2)$ 倒退回 $(0, 0)$ 的反向参数化 $\gamma_2(s) = (1 - s, 2 - 2s)\ (0 \le s \le 1)$。</li>
        <li>在例 14.3 的第一象限四分之一圆上取 $f(x, y) = x$，考察光滑曲线 $\sigma(t) = \bigl(\cos(\frac{\pi}{2}\sin t),\ \sin(\frac{\pi}{2}\sin t)\bigr)\ (0 \le t \le \pi)$。计算 $\int_0^\pi x(t)\sqrt{x'(t)^2 + y'(t)^2}\,dt$，并指出讲义 p. 140 不变性结论的哪两个前提在 $\sigma$ 上失效。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Apply Definition 14.1 directly to verify how the speed factor $\sqrt{x'^2 + y'^2}$ compensates for rescaled or reversed single-pass parameters in Part 1, whereas in Part 2 a zero-velocity turnaround forces an absolute value $|\cos t|$ that adds outbound and return traversals positively.</p>
      <ol>
        <li><strong>Direct verification on the straight segment:</strong>
          <ul>
            <li><em>(a) Double speed $\gamma_1(u) = (2u, 4u)$ on $[0, \frac{1}{2}]$:</em> Here $x_1'(u) = 2$ and $y_1'(u) = 4$, so the speed doubles to $\sqrt{2^2 + 4^2} = \sqrt{20} = 2\sqrt{5}$, while $f(\gamma_1(u)) = 2u + 4u = 6u$:
              $$\int_0^{1/2} (6u)\cdot(2\sqrt{5})\,du = 12\sqrt{5}\left[\frac{u^2}{2}\right]_0^{1/2} = 6\sqrt{5}\cdot\frac{1}{4} = \frac{3\sqrt{5}}{2}.$$</li>
            <li><em>(b) Reversed traversal $\gamma_2(s) = (1 - s, 2 - 2s)$ on $[0, 1]$:</em> Here $x_2'(s) = -1$ and $y_2'(s) = -2$, so $\sqrt{(-1)^2 + (-2)^2} = \sqrt{5} > 0$, while $f(\gamma_2(s)) = (1 - s) + (2 - 2s) = 3(1 - s)$:
              $$\int_0^1 3(1 - s)\sqrt{5}\,ds = 3\sqrt{5}\left[s - \frac{s^2}{2}\right]_0^1 = 3\sqrt{5}\left(1 - \frac{1}{2}\right) = \frac{3\sqrt{5}}{2}.$$</li>
          </ul>
        </li>
        <li><strong>Out-and-back retracing on the quarter circle:</strong> Put $\theta(t) := \frac{\pi}{2}\sin t$. By the Chain Rule, $\sigma'(t) = \bigl(-\sin\theta(t)\cdot\frac{\pi}{2}\cos t,\ \cos\theta(t)\cdot\frac{\pi}{2}\cos t\bigr)$, hence
          $$\sqrt{x'(t)^2 + y'(t)^2} = \sqrt{\frac{\pi^2}{4}\cos^2 t\,\bigl(\sin^2\theta(t) + \cos^2\theta(t)\bigr)} = \frac{\pi}{2}|\cos t|.$$
          Because $\cos t \ge 0$ on $[0, \frac{\pi}{2}]$ and $\cos t \le 0$ on $[\frac{\pi}{2}, \pi]$, we split at $t = \frac{\pi}{2}$ (using Theorem 10.2 with $u = \frac{\pi}{2}\sin t$, $du = \frac{\pi}{2}\cos t\,dt$):
          $$\begin{aligned}
          \int_0^\pi \cos\theta(t)\cdot\frac{\pi}{2}|\cos t|\,dt
          &= \int_0^{\pi/2} \cos\theta(t)\cdot\frac{\pi}{2}\cos t\,dt + \int_{\pi/2}^\pi \cos\theta(t)\cdot\left(-\frac{\pi}{2}\cos t\right)\,dt \\
          &= \int_0^{\pi/2} \cos u\,du - \int_{\pi/2}^0 \cos u\,du = 1 + 1 = 2.
          \end{aligned}$$
          <em>Failed hypotheses:</em> At $t = \frac{\pi}{2}$, the velocity $\sigma'(\frac{\pi}{2}) = (0, 0)$ vanishes, allowing $\sigma$ to reverse direction smoothly and trace the quarter circle <em>twice</em> (from $(1, 0)$ to $(0, 1)$ on $[0, \frac{\pi}{2}]$, then back to $(1, 0)$ on $[\frac{\pi}{2}, \pi]$), doubling Example 14.3's answer from $1$ to $2$! <em>(Dropping $|\cos t|$ would falsely give $\int_0^\pi \cos(\frac{\pi}{2}\sin t)\frac{\pi}{2}\cos t\,dt = 0$.)</em></li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 直接代入定义 14.1：第 1 问验证单次描迹下速率模长 $\sqrt{x'^2 + y'^2}$ 如何自动补偿二倍速缩放与反向负号；第 2 问抓住零速掉头点带来的绝对值 $|\cos t|$，分段拆开检验去程与返程的正向累加效应。</p>
      <ol>
        <li><strong>直线段上变速与反向参数化的显式核验：</strong>
          <ul>
            <li><em>(a) 二倍速参数化 $\gamma_1(u) = (2u, 4u)\ (u \in [0, \frac{1}{2}])$：</em> 求导得 $x_1'(u) = 2,\ y_1'(u) = 4$，速率翻倍为 $\sqrt{4 + 16} = 2\sqrt{5}$，同时 $f(\gamma_1(u)) = 6u$，积分区间缩短一半：
              $$\int_0^{1/2} (6u)\cdot(2\sqrt{5})\,du = 12\sqrt{5}\left[\frac{u^2}{2}\right]_0^{1/2} = 6\sqrt{5}\times\frac{1}{4} = \frac{3\sqrt{5}}{2}.$$</li>
            <li><em>(b) 反向参数化 $\gamma_2(s) = (1 - s, 2 - 2s)\ (s \in [0, 1])$：</em> 求导得 $x_2'(s) = -1,\ y_2'(s) = -2$，速率模长仍为正数 $\sqrt{(-1)^2 + (-2)^2} = \sqrt{5}$，而 $f(\gamma_2(s)) = 3(1 - s)$：
              $$\int_0^1 3(1 - s)\sqrt{5}\,ds = 3\sqrt{5}\left[s - \frac{s^2}{2}\right]_0^1 = 3\sqrt{5}\times\frac{1}{2} = \frac{3\sqrt{5}}{2}.$$</li>
          </ul>
        </li>
        <li><strong>四分之一圆上的光滑往返描迹：</strong> 记 $\theta(t) := \frac{\pi}{2}\sin t$。链式法则得 $\sigma'(t) = \bigl(-\sin\theta(t)\cdot\frac{\pi}{2}\cos t,\ \cos\theta(t)\cdot\frac{\pi}{2}\cos t\bigr)$，故速率模长必须带绝对值：
          $$\sqrt{x'(t)^2 + y'(t)^2} = \sqrt{\frac{\pi^2}{4}\cos^2 t} = \frac{\pi}{2}|\cos t|.$$
          因 $\cos t$ 在 $[0, \frac{\pi}{2}]$ 上非负、在 $[\frac{\pi}{2}, \pi]$ 上非正，在折返点 $t = \frac{\pi}{2}$ 处拆开积分并令 $u = \frac{\pi}{2}\sin t$（$du = \frac{\pi}{2}\cos t\,dt$）：
          $$\begin{aligned}
          \int_0^\pi \cos\theta(t)\cdot\frac{\pi}{2}|\cos t|\,dt
          &= \int_0^{\pi/2} \cos\theta(t)\cdot\frac{\pi}{2}\cos t\,dt + \int_{\pi/2}^\pi \cos\theta(t)\cdot\left(-\frac{\pi}{2}\cos t\right)\,dt \\
          &= \int_0^{\pi/2} \cos u\,du - \int_{\pi/2}^0 \cos u\,du = 1 + 1 = 2.
          \end{aligned}$$
          <em>失效前提诊断：</em> 在 $t = \frac{\pi}{2}$ 处速度向量 $\sigma'(\frac{\pi}{2}) = (0, 0)$ 归零（违反“速度处处非零”），使质点在 $(0, 1)$ 处光滑刹停并原路折返，将四分之一圆往返描迹了<strong>两遍</strong>（违反“单次描迹”），故积分值由例 14.3 的 $1$ 翻倍为 $2$！（若漏掉绝对值把 $|\cos t|$ 误写为 $\cos t$，则会错算成 $0$。）</li>
      </ol>`,
      keyPointEn: String.raw`Always simplify $\sqrt{g(t)^2} = |g(t)|$ inside the speed norm: a vanishing velocity point allows smooth turnaround retracing, which adds positive contributions from both passes!`,
      keyPointZh: String.raw`化简速率根式时牢记 $\sqrt{g(t)^2} = |g(t)|$：速度归零点允许曲线光滑掉头折返，去程与返程在非负弧长微元下会同号叠加！`
    },
    {
      id: "mfc-lec-14-2",
      sourceEn: "Chapter 14 Companion Exercise (Non-Examinable) 2 — Semicircular Wire Centroid & Parabolic Moment ∫_C xy ds (cf. Examples 14.3–14.4)",
      sourceZh: "第 14 章讲义例 14.2–14.4 配套拓展训练（选学不考）2 —— 半圆细丝几何质心与抛物线弧高次换元积分 ∫_C xy ds（对照例 14.3–14.4）",
      questionEn: String.raw`<ol>
        <li>Let $C_R$ be the upper semicircle of radius $R > 0$ parameterised by $\gamma(t) = (R\cos t, R\sin t)$ for $0 \le t \le \pi$. Compute $\operatorname{Length}(C_R)$, $\int_{C_R} x\,ds$, and $\int_{C_R} y\,ds$, and deduce the centroid $(\bar{x}, \bar{y}) := \frac{1}{\operatorname{Length}(C_R)}\bigl(\int_{C_R} x\,ds,\ \int_{C_R} y\,ds\bigr)$ of a uniform semicircular wire.</li>
        <li>Along the parabolic arc $C : y = x^2$ from $(0, 0)$ to $(1, 1)$ of Example 14.4 ($\gamma(t) = (t, t^2)$, $0 \le t \le 1$), evaluate $\int_C xy\,ds$ using the substitution $u = 1 + 4t^2$.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>设上半圆弧 $C_R$（半径 $R > 0$）由 $\gamma(t) = (R\cos t, R\sin t)\ (0 \le t \le \pi)$ 参数化。求弧长 $\operatorname{Length}(C_R)$ 以及线积分 $\int_{C_R} x\,ds$、$\int_{C_R} y\,ds$，并由此写出均匀半圆细丝的几何质心坐标 $(\bar{x}, \bar{y}) := \frac{1}{\operatorname{Length}(C_R)}\bigl(\int_{C_R} x\,ds,\ \int_{C_R} y\,ds\bigr)$。</li>
        <li>在例 14.4 的抛物线弧 $C : y = x^2$（从 $(0, 0)$ 到 $(1, 1)$，$\gamma(t) = (t, t^2),\ 0 \le t \le 1$）上，利用换元 $u = 1 + 4t^2$ 计算 $\int_C xy\,ds$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> On the semicircle $C_R$, constant speed $\sqrt{x'^2 + y'^2} = R$ reduces all three curve integrals to elementary trigonometric integrals; on the parabola, peel one $t\,dt$ from $t^3\sqrt{1 + 4t^2}\,dt$ to match $du = 8t\,dt$ and express the remaining $t^2$ in terms of $u = 1 + 4t^2$.</p>
      <ol>
        <li><strong>Upper semicircle $C_R$ ($R > 0$):</strong> Differentiating $\gamma(t) = (R\cos t, R\sin t)$ gives $x'(t) = -R\sin t$, $y'(t) = R\cos t$, and constant speed $\sqrt{R^2(\sin^2 t + \cos^2 t)} = R$ (since $R > 0$). Hence:
          $$\operatorname{Length}(C_R) = \int_0^\pi R\,dt = \pi R, \qquad \int_{C_R} x\,ds = \int_0^\pi (R\cos t)R\,dt = R^2[\sin t]_0^\pi = 0,$$
          $$\int_{C_R} y\,ds = \int_0^\pi (R\sin t)R\,dt = R^2[-\cos t]_0^\pi = R^2(1 - (-1)) = 2R^2.$$
          Dividing by $\operatorname{Length}(C_R) = \pi R$ gives the semicircular wire centroid $(\bar{x}, \bar{y}) = \left(0,\ \dfrac{2R}{\pi}\right)$.</li>
        <li><strong>Parabolic arc moment $\int_C xy\,ds$:</strong> On $\gamma(t) = (t, t^2)$ ($0 \le t \le 1$), we have $x(t)y(t) = t^3$ and $ds = \sqrt{1 + 4t^2}\,dt$, so $\int_C xy\,ds = \int_0^1 t^3\sqrt{1 + 4t^2}\,dt$. Set $u = 1 + 4t^2$: then $du = 8t\,dt \implies t\,dt = \frac{1}{8}\,du$, the remaining factor is $t^2 = \frac{u - 1}{4}$, and $t \in [0, 1]$ maps to $u \in [1, 5]$. By Theorem 10.2:
          $$\begin{aligned}
          \int_C xy\,ds &= \int_0^1 t^2\sqrt{1 + 4t^2}\,(t\,dt) = \frac{1}{32}\int_1^5 (u - 1)u^{1/2}\,du = \frac{1}{32}\int_1^5 \bigl(u^{3/2} - u^{1/2}\bigr)\,du \\
          &= \frac{1}{32}\left[\frac{2}{5}u^{5/2} - \frac{2}{3}u^{3/2}\right]_1^5 = \frac{1}{32}\left(\left(10\sqrt{5} - \frac{10\sqrt{5}}{3}\right) - \left(\frac{2}{5} - \frac{2}{3}\right)\right) \\
          &= \frac{1}{32}\left(\frac{20\sqrt{5}}{3} + \frac{4}{15}\right) = \frac{100\sqrt{5} + 4}{480} = \frac{25\sqrt{5} + 1}{120}.
          \end{aligned}$$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第 1 问利用圆弧常速率 $\sqrt{x'^2 + y'^2} = R$ 将弧长与一阶矩化为基础三角定积分；第 2 问从 $t^3\sqrt{1 + 4t^2}\,dt$ 中拆出一个 $t\,dt$ 凑 $du = 8t\,dt$，并将剩余偶次项 $t^2$ 反解为 $\frac{u - 1}{4}$。</p>
      <ol>
        <li><strong>半径 $R > 0$ 的上半圆弧 $C_R$：</strong> 求导得 $x'(t) = -R\sin t,\ y'(t) = R\cos t$，因 $R > 0$，常速率因子为 $\sqrt{R^2(\sin^2 t + \cos^2 t)} = R$。逐项积分得：
          $$\operatorname{Length}(C_R) = \int_0^\pi R\,dt = \pi R, \qquad \int_{C_R} x\,ds = \int_0^\pi R^2\cos t\,dt = R^2[\sin t]_0^\pi = 0,$$
          $$\int_{C_R} y\,ds = \int_0^\pi R^2\sin t\,dt = R^2[-\cos t]_0^\pi = 2R^2.$$
          除以总长 $\pi R$，即得均匀半圆细丝的质心坐标为 $(\bar{x}, \bar{y}) = \left(0,\ \dfrac{2R}{\pi}\right)$（左右对称故 $\bar{x} = 0$，高度约为 $0.6366R$）。</li>
        <li><strong>抛物线弧上求 $\int_C xy\,ds$：</strong> 在 $\gamma(t) = (t, t^2)\ (0 \le t \le 1)$ 上有 $x(t)y(t) = t^3$ 与 $ds = \sqrt{1 + 4t^2}\,dt$。令 $u = 1 + 4t^2$，则 $t\,dt = \frac{1}{8}\,du$，多出的偶次因子可反解为 $t^2 = \frac{u - 1}{4}$，积分限由 $t \in [0, 1]$ 变为 $u \in [1, 5]$：
          $$\begin{aligned}
          \int_C xy\,ds &= \int_0^1 t^2\sqrt{1 + 4t^2}\,(t\,dt) = \frac{1}{32}\int_1^5 (u - 1)u^{1/2}\,du = \frac{1}{32}\left[\frac{2}{5}u^{5/2} - \frac{2}{3}u^{3/2}\right]_1^5 \\
          &= \frac{1}{32}\left(\left(10\sqrt{5} - \frac{10\sqrt{5}}{3}\right) - \left(\frac{2}{5} - \frac{2}{3}\right)\right) = \frac{1}{32}\left(\frac{20\sqrt{5}}{3} + \frac{4}{15}\right) = \frac{25\sqrt{5} + 1}{120}.
          \end{aligned}$$</li>
      </ol>`,
      keyPointEn: String.raw`For integrals of the form $\int_0^a t^{2k+1}\sqrt{1 + c t^2}\,dt$, peel off one $t\,dt$ for $u = 1 + c t^2$ and rewrite the remaining $t^{2k}$ as $\left(\frac{u - 1}{c}\right)^k$!`,
      keyPointZh: String.raw`遇到形如 $\int_0^a t^{2k+1}\sqrt{1 + c t^2}\,dt$ 的曲线积分，分离出一个 $t\,dt$ 凑 $u = 1 + c t^2$，再将其余偶次幂 $t^{2k}$ 改写为 $\left(\frac{u - 1}{c}\right)^k$ 即可化为有理指数幂积分！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Optional Enrichment Focus 1: Four-Step Workflow for Scalar Curve Integrals ∫_C f ds (Non-Examinable)",
      titleZh: "选学核心要点一：标量弧长线积分 ∫_C f ds 四步标准降维流程（选学不考 · Non-Examinable）",
      freq: "选学不考 · Non-Examinable",
      descEn: String.raw`<strong>Non-Examinable Enrichment (Part V, pp. 140–142):</strong> Every scalar line integral reduces to Chapters 10–11 1D integration in four steps: (1) write a single-pass $C^1$ parameterisation $\gamma(t) = (x(t), y(t))$ on $[a, b]$; (2) differentiate to form the speed $\sqrt{x'(t)^2 + y'(t)^2}$, keeping absolute values when simplifying $\sqrt{g(t)^2} = |g(t)|$; (3) substitute $(x(t), y(t))$ into $f$ and multiply by the speed factor; (4) evaluate the proper 1D integral over $[a, b]$.`,
      descZh: String.raw`<strong>选学不考拓展（第 V 部分 pp. 140–142）：</strong> 计算任何标量线积分 $\int_C f\,ds$ 均遵循四步降维规程：① 写出单次描迹的 $C^1$ 参数化 $\gamma(t) = (x(t), y(t))\ (t \in [a, b])$；② 求导并化简速率模长 $\sqrt{x'(t)^2 + y'(t)^2}$（开方务必注意 $\sqrt{g(t)^2} = |g(t)| \ge 0$）；③ 将 $(x(t), y(t))$ 代入 $f$ 并乘上速率模长；④ 用第 10–11 章换元或三角/双曲恒等式算出 $[a, b]$ 上的一元定积分。`
    },
    {
      titleEn: "Optional Enrichment Focus 2: Direction Invariance vs Multiplicity & Vector-Calculus Bridge (Non-Examinable)",
      titleZh: "选学核心要点二：反向遍历不变性、重复描迹倍数陷阱与高年级向量线积分衔接（选学不考 · Non-Examinable）",
      freq: "选学不考 · Non-Examinable",
      descEn: String.raw`<strong>Non-Examinable Multivariable Preview:</strong> Keep three distinctions sharp for future courses: (a) reversing direction on a single-pass curve leaves $\int_C f\,ds$ <em>unchanged</em> because $ds$ carries $|\varphi'(u)| \ge 0$; (b) retracing $C$ $k$ times multiplies $\int_C f\,ds$ by $k$ (e.g. $4\pi$ on $[0, 4\pi]$ for the unit circle); (c) in second-year vector calculus, work integrals $\int_C \mathbf{F}\cdot d\mathbf{r}$ omit the norm and use $\mathbf{F}(\gamma(t))\cdot\gamma'(t)$, which <em>does</em> flip sign when orientation reverses.`,
      descZh: String.raw`<strong>选学不考前瞻辨析：</strong> 为衔接后续多元微积分，务必厘清三组对比：(a) 单次描迹下<strong>反向行进不改变</strong>标量线积分 $\int_C f\,ds$ 的符号与数值（因 $|\varphi'(u)| \ge 0$）；(b) 绕曲线重复走 $k$ 遍会使积分结果放大为 $k$ 倍（如 $[0, 4\pi]$ 绕单位圆两周得 $4\pi$）；(c) 高年级学习的第二型（向量场做功）线积分 $\int_C \mathbf{F}\cdot d\mathbf{r}$ 用内积 $\mathbf{F}(\gamma(t))\cdot\gamma'(t)$ 替代速率模长，届时反向行进<em>会</em>改变正负号。`
    }
  ],
  practiceQuestions: [
    {
      id: "mfc-ch14-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "[Non-Examinable Optional] Def. 14.1 & Ex. 14.2 Scalar Line Integral & Arc Length on a Straight Segment",
      sourceTagZh: "【选学不考自测】定义 14.1 与例 14.2 斜直线段上的弧长与标量线积分计算",
      questionEn: String.raw`<p><em>[Optional / Non-Examinable]</em> Let $C$ be the straight line segment from $(1, -1)$ to $(4, 3)$, parameterised by $\gamma(t) = (1 + 3t,\ -1 + 4t)$ for $0 \le t \le 1$. Find the arc length $\operatorname{Length}(C)$ and evaluate the scalar line integral $\int_C (2x - y)\,ds$.</p>`,
      questionZh: String.raw`<p><em>【选学不考自测】</em> 设 $C$ 为从点 $(1, -1)$ 到 $(4, 3)$ 的直线段，参数化为 $\gamma(t) = (1 + 3t,\ -1 + 4t)\ (0 \le t \le 1)$。求线段长度 $\operatorname{Length}(C)$ 并计算标量线积分 $\int_C (2x - y)\,ds$。</p>`,
      hintEn: String.raw`Compute the constant speed $\sqrt{x'(t)^2 + y'(t)^2}$ from the derivatives of $1 + 3t$ and $-1 + 4t$, express $2x(t) - y(t)$ in terms of $t$, and integrate over $[0, 1]$ via Definition 14.1.`,
      hintZh: String.raw`先对 $1 + 3t$ 与 $-1 + 4t$ 求导算出常速率因子 $\sqrt{x'(t)^2 + y'(t)^2}$，再把 $2x(t) - y(t)$ 整理成关于 $t$ 的一次多项式，按定义 14.1 在 $[0, 1]$ 上积分。`,
      answerShortEn: String.raw`$\operatorname{Length}(C) = 5$, $\int_C (2x - y)\,ds = 20$.`,
      answerShortZh: String.raw`$\operatorname{Length}(C) = 5$，$\int_C (2x - y)\,ds = 20$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> On any affine straight-line parameterisation $\gamma(t) = (x_0 + at, y_0 + bt)$, the speed $\sqrt{a^2 + b^2}$ is constant and pulls straight outside the 1D integral.</p>
      <p>Since $x'(t) = 3$ and $y'(t) = 4$, the speed along $\gamma$ is constant: $\sqrt{x'(t)^2 + y'(t)^2} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$. Setting $f = 1$ gives $\operatorname{Length}(C) = \int_0^1 5\,dt = 5$. Along $\gamma(t)$, we have $2x(t) - y(t) = 2(1 + 3t) - (-1 + 4t) = 3 + 2t$, so Definition 14.1 yields</p>
      $$\int_C (2x - y)\,ds = \int_0^1 (3 + 2t)\cdot 5\,dt = 5\bigl[3t + t^2\bigr]_0^1 = 5(3 + 1) = 20.$$
      <p><strong>Method Summary:</strong> Along a straight segment $\gamma(t) = (x_0 + at, y_0 + bt)$ ($0 \le t \le 1$), always compute the constant Euclidean length factor $\sqrt{a^2 + b^2}$ first—never omit it when reducing $\int_C f\,ds$ to $\int_0^1 f(\gamma(t))\sqrt{a^2 + b^2}\,dt$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 直线段线性参数化 $\gamma(t) = (x_0 + at, y_0 + bt)$ 的导数为常数，常速率因子 $\sqrt{a^2 + b^2}$ 可直接提到积分号外。</p>
      <p>对参数求导得 $x'(t) = 3,\ y'(t) = 4$，故常速率因子为 $\sqrt{x'(t)^2 + y'(t)^2} = \sqrt{3^2 + 4^2} = 5$。取 $f = 1$ 立得线段长度 $\operatorname{Length}(C) = \int_0^1 5\,dt = 5$。将参数式代入被积函数得 $2x(t) - y(t) = 2(1 + 3t) - (-1 + 4t) = 3 + 2t$，由定义 14.1 得</p>
      $$\int_C (2x - y)\,ds = \int_0^1 (3 + 2t)\cdot 5\,dt = 5\bigl[3t + t^2\bigr]_0^1 = 5\times 4 = 20.$$
      <p><strong>方法总结：</strong> 计算直线段 $\gamma(t) = (x_0 + at, y_0 + bt)\ (0 \le t \le 1)$ 上的标量线积分时，先算出常速率斜边因子 $\sqrt{a^2 + b^2}$，再乘以代入参数后的被积函数求定积分，切勿漏乘速率模长。</p>`
    },
    {
      id: "mfc-ch14-q2",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "[Non-Examinable Optional] Reversed Traversal Invariance & Multi-Lap Circle Trap (Notes p. 140)",
      sourceTagZh: "【选学不考自测】反向参数化不变性与绕圆多周描迹陷阱辨析（讲义 p. 140）",
      questionEn: String.raw`<p><em>[Optional / Non-Examinable]</em> Let $\alpha(t) = (\sin t, \cos t)$ for $0 \le t \le \frac{\pi}{2}$ (which traces the first-quadrant quarter unit circle clockwise from $(0, 1)$ to $(1, 0)$) and define $I_{\text{rev}} := \int_0^{\pi/2} \alpha_1(t)\sqrt{\alpha_1'(t)^2 + \alpha_2'(t)^2}\,dt$. Separately, let $\beta(t) = (\cos t, \sin t)$ for $0 \le t \le 6\pi$ and define $L_{\text{3laps}} := \int_0^{6\pi} \sqrt{\beta_1'(t)^2 + \beta_2'(t)^2}\,dt$. What is the pair $(I_{\text{rev}},\ L_{\text{3laps}})$?</p>
      <ul>
        <li><strong>(A)</strong> $(-1,\ 2\pi)$</li>
        <li><strong>(B)</strong> $(1,\ 2\pi)$</li>
        <li><strong>(C)</strong> $(1,\ 6\pi)$</li>
        <li><strong>(D)</strong> $(-1,\ 6\pi)$</li>
      </ul>`,
      questionZh: String.raw`<p><em>【选学不考自测】</em> 设 $\alpha(t) = (\sin t, \cos t)\ (0 \le t \le \frac{\pi}{2})$（从 $(0, 1)$ 顺时针走回 $(1, 0)$ 单次描迹第一象限四分之一圆），记 $I_{\text{rev}} := \int_0^{\pi/2} \alpha_1(t)\sqrt{\alpha_1'(t)^2 + \alpha_2'(t)^2}\,dt$；另设 $\beta(t) = (\cos t, \sin t)\ (0 \le t \le 6\pi)$，记 $L_{\text{3laps}} := \int_0^{6\pi} \sqrt{\beta_1'(t)^2 + \beta_2'(t)^2}\,dt$。则有序对 $(I_{\text{rev}},\ L_{\text{3laps}})$ 等于：</p>
      <ul>
        <li><strong>(A)</strong> $(-1,\ 2\pi)$</li>
        <li><strong>(B)</strong> $(1,\ 2\pi)$</li>
        <li><strong>(C)</strong> $(1,\ 6\pi)$</li>
        <li><strong>(D)</strong> $(-1,\ 6\pi)$</li>
      </ul>`,
      hintEn: String.raw`Check how reversing traversal affects a single-pass scalar line integral (compare Example 14.3), and count how many full revolutions $t \in [0, 6\pi]$ makes around the unit circle!`,
      hintZh: String.raw`对照例 14.3 检查单次描迹反向时标量线积分是否变号，再数清参数区间 $[0, 6\pi]$ 绕单位圆周转了几整圈！`,
      answerShortEn: String.raw`(C)`,
      answerShortZh: String.raw`(C)`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Distinguish single-pass direction reversal (which preserves $\int_C f\,ds$ because speed is nonnegative) from multi-lap traversal (which accumulates each revolution positively).</p>
      <p><strong>Correct choice: (C).</strong> For $\alpha(t) = (\sin t, \cos t)$ on $[0, \frac{\pi}{2}]$, we have $\alpha'(t) = (\cos t, -\sin t)$, unit speed $\sqrt{\cos^2 t + (-\sin t)^2} = 1$, and $I_{\text{rev}} = \int_0^{\pi/2} \sin t \cdot 1\,dt = [-\cos t]_0^{\pi/2} = 1$—matching Example 14.3 by direction invariance (reversing a scalar line integral does NOT introduce a minus sign!). Meanwhile, $\beta(t) = (\cos t, \sin t)$ has unit speed $1$ over $[0, 6\pi]$ and wraps around the unit circle three full times, giving $L_{\text{3laps}} = \int_0^{6\pi} 1\,dt = 6\pi$.</p>
      <p><strong>Method Summary:</strong> Reversing orientation on a single-pass $C^1$ curve never flips the sign of a scalar line integral $\int_C f\,ds$, whereas extending the parameter interval to $k$ full revolutions multiplies the integral by $k$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 区分“单次描迹反向遍历”（因速率非负而保持积分不变）与“多圈重复描迹”（因速率非负而按圈数正号累加）。</p>
      <p><strong>正确选项：(C)。</strong> 对顺时针参数化 $\alpha(t) = (\sin t, \cos t)\ (t \in [0, \frac{\pi}{2}])$，求导得 $\alpha'(t) = (\cos t, -\sin t)$，速率模长 $\sqrt{\cos^2 t + (-\sin t)^2} = 1$，故 $I_{\text{rev}} = \int_0^{\pi/2} \sin t\,dt = [-\cos t]_0^{\pi/2} = 1$——与例 14.3 逆时针结果完全相同，印证单次描迹下反向不会变号！而 $\beta(t) = (\cos t, \sin t)$ 在 $[0, 6\pi]$ 上以速率 $1$ 绕单位圆整整三周，故积分累加三圈路程得 $L_{\text{3laps}} = \int_0^{6\pi} 1\,dt = 6\pi$。</p>
      <p><strong>方法总结：</strong> 标量弧长线积分 $\int_C f\,ds$ 在单次描迹反向时绝不变号，但若参数区间绕闭合曲线重复行进 $k$ 周，积分值会累加为单周真值的 $k$ 倍。</p>`
    },
    {
      id: "mfc-ch14-q3",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "[Non-Examinable Optional] Def. 14.1 & Sec. 11.3 Catenary Arc Length & Scalar Line Integral (y = cosh x)",
      sourceTagZh: "【选学不考自测】定义 14.1 联动 11.3 节悬链线 y = cosh x 的弧长与标量线积分",
      questionEn: String.raw`<p><em>[Optional / Non-Examinable]</em> Let $C$ be the catenary arc $y = \cosh x$ for $0 \le x \le 1$, parameterised by $\gamma(t) = (t, \cosh t)$ ($0 \le t \le 1$). Using $\cosh^2 t - \sinh^2 t = 1$ (Section 11.3), find:</p>
      <ol>
        <li>the arc length $\operatorname{Length}(C) = \int_C 1\,ds$;</li>
        <li>the scalar line integral $\int_C y\,ds$.</li>
      </ol>
      <p><em>(Give your answers in hyperbolic form and in terms of $e$.)</em></p>`,
      questionZh: String.raw`<p><em>【选学不考自测】</em> 设悬链线弧 $C : y = \cosh x\ (0 \le x \le 1)$ 由 $\gamma(t) = (t, \cosh t)\ (0 \le t \le 1)$ 参数化。结合第 11.3 节恒等式 $\cosh^2 t - \sinh^2 t = 1$，求：</p>
      <ol>
        <li>悬链线弧长 $\operatorname{Length}(C) = \int_C 1\,ds$；</li>
        <li>标量线积分 $\int_C y\,ds$（结果同时写出双曲函数形式与自然指数 $e$ 的表达式）。</li>
      </ol>`,
      hintEn: String.raw`Form $x'(t)^2 + y'(t)^2 = 1 + ((\cosh t)')^2$ and simplify it with Equation (11.2), check the sign before removing the square root, and use the exponential definition of hyperbolic functions (Definition 11.9) to integrate the resulting hyperbolic expression in Part 2.`,
      hintZh: String.raw`写出 $x'(t)^2 + y'(t)^2 = 1 + ((\cosh t)')^2$ 并结合第 11.3 节恒等式 (11.2) 化简，开方前先核验被开方量的正负号；第 2 问可利用双曲函数的指数定义（定义 11.9）展开后逐项积分。`,
      answerShortEn: String.raw`1: $\operatorname{Length}(C) = \sinh 1 = \frac{e - e^{-1}}{2}$; 2: $\int_C y\,ds = \frac{1}{2} + \frac{\sinh 2}{4} = \frac{1}{2} + \frac{e^2 - e^{-2}}{8}$.`,
      answerShortZh: String.raw`1：$\operatorname{Length}(C) = \sinh 1 = \frac{e - e^{-1}}{2}$；2：$\int_C y\,ds = \frac{1}{2} + \frac{\sinh 2}{4} = \frac{1}{2} + \frac{e^2 - e^{-2}}{8}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Use the hyperbolic Pythagorean identity $1 + \sinh^2 t = \cosh^2 t$ (Equation 11.2) and strict positivity $\cosh t > 0$ to eliminate the radical in $ds$, then expand $\cosh^2 t$ in exponentials for Part 2.</p>
      <ol>
        <li><strong>Speed &amp; arc length:</strong> Here $x'(t) = 1$ and $y'(t) = \sinh t$, so $x'(t)^2 + y'(t)^2 = 1 + \sinh^2 t = \cosh^2 t$ by Equation (11.2). Because $\cosh t > 0$ for every $t \in \mathbb{R}$, we have $\sqrt{\cosh^2 t} = \cosh t$, hence
          $$\operatorname{Length}(C) = \int_0^1 \cosh t\,dt = [\sinh t]_0^1 = \sinh 1 - 0 = \sinh 1 = \frac{e - e^{-1}}{2}.$$</li>
        <li><strong>Evaluating $\int_C y\,ds$:</strong> Substituting $y(t) = \cosh t$ and $ds = \cosh t\,dt$ gives $\int_C y\,ds = \int_0^1 \cosh^2 t\,dt$. Expanding via Definition 11.9 ($\cosh t = \frac{e^t + e^{-t}}{2}$) yields $\cosh^2 t = \frac{e^{2t} + 2 + e^{-2t}}{4} = \frac{1 + \cosh(2t)}{2}$, so
          $$\int_C y\,ds = \int_0^1 \frac{e^{2t} + 2 + e^{-2t}}{4}\,dt = \left[\frac{t}{2} + \frac{e^{2t} - e^{-2t}}{8}\right]_0^1 = \frac{1}{2} + \frac{e^2 - e^{-2}}{8} = \frac{1}{2} + \frac{\sinh 2}{4}.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Catenary curves $y = \cosh x$ are classic arc-length benchmarks because $1 + (y')^2 = 1 + \sinh^2 x = \cosh^2 x$ is a perfect square, turning irrational arc-length radicals into elementary hyperbolic integrals.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 利用双曲恒等式 $1 + \sinh^2 t = \cosh^2 t$（式 11.2）及 $\cosh t > 0$ 完全脱去弧长根号，第 2 问再借助双曲余弦的指数定义展开平方求原函数。</p>
      <ol>
        <li><strong>速率化简与弧长计算：</strong> 由 $x'(t) = 1,\ y'(t) = \sinh t$ 及恒等式 (11.2) 得 $x'(t)^2 + y'(t)^2 = 1 + \sinh^2 t = \cosh^2 t$。因对一切 $t \in \mathbb{R}$ 恒有 $\cosh t > 0$，故 $\sqrt{\cosh^2 t} = \cosh t$，从而
          $$\operatorname{Length}(C) = \int_0^1 \cosh t\,dt = [\sinh t]_0^1 = \sinh 1 = \frac{e - e^{-1}}{2}.$$</li>
        <li><strong>计算 $\int_C y\,ds$：</strong> 代入 $y(t) = \cosh t$ 与 $ds = \cosh t\,dt$ 得 $\int_C y\,ds = \int_0^1 \cosh^2 t\,dt$。由定义 11.9 展开平方得 $\cosh^2 t = \left(\frac{e^t + e^{-t}}{2}\right)^2 = \frac{e^{2t} + 2 + e^{-2t}}{4} = \frac{1 + \cosh(2t)}{2}$，逐项积分即得
          $$\int_C y\,ds = \int_0^1 \frac{e^{2t} + 2 + e^{-2t}}{4}\,dt = \left[\frac{t}{2} + \frac{e^{2t} - e^{-2t}}{8}\right]_0^1 = \frac{1}{2} + \frac{e^2 - e^{-2}}{8} = \frac{1}{2} + \frac{\sinh 2}{4}.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 悬链线 $y = \cosh x$ 是弧长与线积分的经典模型——其导数满足 $1 + (y')^2 = 1 + \sinh^2 x = \cosh^2 x$，恰好配成完全平方脱去根号，偶次双曲幂再化归自然指数即可积分。</p>`
    },
    {
      id: "mfc-ch14-q4",
      type: "tf",
      difficulty: "medium",
      sourceTagEn: "[Non-Examinable Optional] Def. 14.1 Conceptual Diagnostics — Sign, Graph Bound & Endpoint-Stationary Parameterisation",
      sourceTagZh: "【选学不考自测】定义 14.1 概念辨析 —— 线积分符号、显函数下界与端点零速参数化",
      questionEn: String.raw`<p><em>[Optional / Non-Examinable]</em> Determine whether each statement is <strong>True</strong> or <strong>False</strong>, justifying your answer with a proof or counterexample:</p>
      <ol>
        <li>Because $\sqrt{x'(t)^2 + y'(t)^2} \ge 0$, the scalar line integral $\int_C f\,ds$ is nonnegative ($\ge 0$) for every continuous function $f$ on $C$.</li>
        <li>If $C$ is the graph $y = g(x)$ of a $C^1$ function on $[a, b]$ ($a < b$) and $f(x, y) > 0$ everywhere on $C$, then $\int_C f\,ds \ge \int_a^b f(x, g(x))\,dx$.</li>
        <li>For $\widetilde{\gamma}(t) = (t^3, t^6)$ on $[0, 1]$, the velocity $\widetilde{\gamma}'(0) = (0, 0)$ vanishes at $t = 0$, yet $\int_0^1 \widetilde{x}(t)\sqrt{\widetilde{x}'(t)^2 + \widetilde{y}'(t)^2}\,dt$ still equals $\frac{5\sqrt{5} - 1}{12}$ (the value in Example 14.4).</li>
      </ol>`,
      questionZh: String.raw`<p><em>【选学不考自测】</em> 判断下列三个命题的<strong>真假（True / False）</strong>，并给出证明或显式反例：</p>
      <ol>
        <li>由于弧长微元中的速率因子 $\sqrt{x'(t)^2 + y'(t)^2} \ge 0$，故对曲线 $C$ 上任意连续函数 $f$，恒有 $\int_C f\,ds \ge 0$。</li>
        <li>设 $C$ 为闭区间 $[a, b]\ (a < b)$ 上 $C^1$ 函数 $y = g(x)$ 的图像，若在 $C$ 上处处有 $f(x, y) > 0$，则必有 $\int_C f\,ds \ge \int_a^b f(x, g(x))\,dx$。</li>
        <li>对 $\widetilde{\gamma}(t) = (t^3, t^6)\ (0 \le t \le 1)$，虽然起点处速度 $\widetilde{\gamma}'(0) = (0, 0)$ 归零，但代入定义 14.1 算出的 $\int_0^1 \widetilde{x}(t)\sqrt{\widetilde{x}'(t)^2 + \widetilde{y}'(t)^2}\,dt$ 仍等于例 14.4 的结果 $\frac{5\sqrt{5} - 1}{12}$。</li>
      </ol>`,
      hintEn: String.raw`For (1), check which factor in Definition 14.1 is guaranteed nonnegative and whether $f(x, y)$ itself has a restricted sign. For (2), write out the graph formula for $y = g(x)$ and compare the two integrands pointwise on $[a, b]$. For (3), set up Definition 14.1 explicitly for $\widetilde{\gamma}(t) = (t^3, t^6)$ on $[0, 1]$ and test whether a substitution relates it to Example 14.4.`,
      hintZh: String.raw`第 (1) 问区分定义 14.1 中哪个因子恒非负、被积函数 $f(x, y)$ 本身是否受符号限制；第 (2) 问写出显函数图像 $y = g(x)$ 的线积分表达式并在 $[a, b]$ 上逐点比较两个被积函数；第 (3) 问将 $\widetilde{\gamma}(t) = (t^3, t^6)$ 直接代入定义 14.1，检验能否通过换元与例 14.4 建立联系。`,
      answerShortEn: String.raw`1: False; 2: True; 3: True.`,
      answerShortZh: String.raw`1：假（False）；2：真（True）；3：真（True）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Separate the sign of the integrand $f$ from the nonnegative weight $ds$ in (1), bound the graph stretching factor $\sqrt{1 + g'(x)^2} \ge 1$ in (2), and factor out the nonnegative derivative $3t^2 \ge 0$ on $[0, 1]$ before substituting $w = t^3$ in (3).</p>
      <ol>
        <li><strong>False:</strong> Only the arc-length weight $\sqrt{x'(t)^2 + y'(t)^2}$ is nonnegative; $f(x, y)$ itself may be negative (e.g. negative charge density). Taking $\gamma(t) = (t, 0)$ on $[0, 1]$ and $f(x, y) = -1$ gives $\int_C (-1)\,ds = \int_0^1 (-1)\cdot 1\,dt = -1 < 0$.</li>
        <li><strong>True:</strong> Parameterising $C$ by $(x, g(x))$ on $[a, b]$ gives $\int_C f\,ds = \int_a^b f(x, g(x))\sqrt{1 + g'(x)^2}\,dx$. Since $g'(x)^2 \ge 0 \implies \sqrt{1 + g'(x)^2} \ge 1$ and $f(x, g(x)) > 0$, pointwise multiplication preserves the inequality: $f(x, g(x))\sqrt{1 + g'(x)^2} \ge f(x, g(x))$ on $[a, b]$. Monotonicity of the Riemann integral (Theorem 8.13) yields $\int_C f\,ds \ge \int_a^b f(x, g(x))\,dx$.</li>
        <li><strong>True:</strong> For $t \in [0, 1]$, we have $t^2 \ge 0$, so $\sqrt{(3t^2)^2 + (6t^5)^2} = \sqrt{9t^4(1 + 4t^6)} = 3t^2\sqrt{1 + 4t^6}$. Substituting $w = t^3$ ($dw = 3t^2\,dt$, $t \in [0, 1] \mapsto w \in [0, 1]$) via Theorem 10.2 gives
          $$\int_0^1 t^3\cdot 3t^2\sqrt{1 + 4t^6}\,dt = \int_0^1 w\sqrt{1 + 4w^2}\,dw = \frac{5\sqrt{5} - 1}{12},$$
          matching Example 14.4! Because $t \mapsto t^3$ is strictly increasing on $[0, 1]$ without retracing, pausing momentarily at $t = 0$ does not alter the integral.</li>
      </ol>
      <p><strong>Method Summary:</strong> In Definition 14.1, $\sqrt{x'^2 + y'^2} \ge 0$ acts as a nonnegative geometric weight (so the sign of $\int_C f\,ds$ still depends on $f$), $\sqrt{1 + g'^2} \ge 1$ reflects arc length exceeding horizontal projection, and an isolated zero-speed point without retracing still preserves the integral via Theorem 10.2.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第 1 问区分非负弧长权重 $ds$ 与可正可负的被积函数 $f$；第 2 问利用斜边放大因子 $\sqrt{1 + g'(x)^2} \ge 1$ 与定积分保序性；第 3 问在 $[0, 1]$ 上提出非负公因式 $3t^2 \ge 0$ 并由换元 $w = t^3$ 归约至例 14.4。</p>
      <ol>
        <li><strong>False（假）：</strong> 恒非负的只是弧长权重 $\sqrt{x'(t)^2 + y'(t)^2}$，被积函数 $f(x, y)$ 完全可以取负值（例如负电荷线密度）。反例：在单位水平线段 $\gamma(t) = (t, 0)\ (0 \le t \le 1)$ 上取 $f(x, y) = -1$，则 $\int_C (-1)\,ds = \int_0^1 (-1)\cdot 1\,dt = -1 < 0$。</li>
        <li><strong>True（真）：</strong> 取显函数参数化 $(x, g(x))\ (x \in [a, b])$，有 $\int_C f\,ds = \int_a^b f(x, g(x))\sqrt{1 + g'(x)^2}\,dx$。由 $g'(x)^2 \ge 0$ 知 $\sqrt{1 + g'(x)^2} \ge 1$，结合 $f(x, g(x)) > 0$ 得在 $[a, b]$ 上处处有 $f(x, g(x))\sqrt{1 + g'(x)^2} \ge f(x, g(x))$，按第 8 章定理 8.13（定积分保序性）即得所证不等式。</li>
        <li><strong>True（真）：</strong> 当 $t \in [0, 1]$ 时 $t^2 \ge 0$，故 $\sqrt{(3t^2)^2 + (6t^5)^2} = \sqrt{9t^4(1 + 4t^6)} = 3t^2\sqrt{1 + 4t^6}$。由定理 10.2 作换元 $w = t^3$（$dw = 3t^2\,dt$，端点 $0 \mapsto 0,\ 1 \mapsto 1$），立得
          $$\int_0^1 t^3\cdot 3t^2\sqrt{1 + 4t^6}\,dt = \int_0^1 w\sqrt{1 + 4w^2}\,dw = \frac{5\sqrt{5} - 1}{12},$$
          与例 14.4 分毫不差！因 $t \mapsto t^3$ 在 $[0, 1]$ 上仍严格递增且只描迹曲线一次，仅在端点 $t = 0$ 瞬时速度为零并不会引起折返重描。</li>
      </ol>
      <p><strong>方法总结：</strong> 辨析标量线积分概念题时紧抓三点：非负的是弧长微元权重而非 $f$ 本身；显函数弧长微元恒不小于水平微元 $dx$；单调不折返的参数化即使在孤立点瞬时速率为零，按换元定理 10.2 仍不改变积分值。</p>`
    },
    {
      id: "mfc-ch14-q5",
      type: "calc",
      difficulty: "hard",
      sourceTagEn: "[Non-Examinable Optional] Cycloid Arch Length, Scalar Integral ∫_C y ds & Two-Arch Radical Sign Trap",
      sourceTagZh: "【选学不考拔高】旋轮线（摆线）单拱弧长、标量积分 ∫_C y ds 与双拱开方符号陷阱",
      questionEn: String.raw`<p><em>[Optional / Non-Examinable Enrichment]</em> Fix $a > 0$. As a circle of radius $a$ rolls without slipping along the $x$-axis, a point on its rim traces the <strong>cycloid</strong> $\gamma(t) = \bigl(a(t - \sin t),\ a(1 - \cos t)\bigr)$.</p>
      <ol>
        <li>For one arch $C$ ($0 \le t \le 2\pi$), prove that $x'(t)^2 + y'(t)^2 = 4a^2\sin^2\!\left(\frac{t}{2}\right)$, justify why $\sqrt{x'(t)^2 + y'(t)^2} = 2a\sin\!\left(\frac{t}{2}\right)$ holds on $[0, 2\pi]$, and establish Christopher Wren's theorem $\operatorname{Length}(C) = 8a$.</li>
        <li>Evaluate the scalar line integral $\int_C y\,ds$ over the single arch $0 \le t \le 2\pi$.</li>
        <li>Diagnose the error in claiming that the length of <em>two</em> arches ($0 \le t \le 4\pi$) equals $\int_0^{4\pi} 2a\sin\!\left(\frac{t}{2}\right)\,dt = 0$, and find the true length over $[0, 4\pi]$.</li>
      </ol>`,
      questionZh: String.raw`<p><em>【选学不考拔高拓展】</em> 设常数 $a > 0$。半径为 $a$ 的圆沿 $x$ 轴无滑动滚动时，圆周上一定点描出的轨迹称为<strong>旋轮线（摆线）</strong>：$\gamma(t) = \bigl(a(t - \sin t),\ a(1 - \cos t)\bigr)$。</p>
      <ol>
        <li>考察第一拱 $C\ (0 \le t \le 2\pi)$：证明 $x'(t)^2 + y'(t)^2 = 4a^2\sin^2\!\left(\frac{t}{2}\right)$，说明为何在 $[0, 2\pi]$ 上可直接开方写作 $\sqrt{x'(t)^2 + y'(t)^2} = 2a\sin\!\left(\frac{t}{2}\right)$，并证明雷恩（Wren）定理 $\operatorname{Length}(C) = 8a$。</li>
        <li>计算单拱摆线 $C\ (0 \le t \le 2\pi)$ 上的标量线积分 $\int_C y\,ds$。</li>
        <li>有人直接写 $\int_0^{4\pi} 2a\sin\!\left(\frac{t}{2}\right)\,dt = 0$ 来求<strong>两拱</strong>（$0 \le t \le 4\pi$）的总弧长，请指出其错误根源并给出 $[0, 4\pi]$ 上的真实弧长。</li>
      </ol>`,
      hintEn: String.raw`Use Equation (11.1) in half-angle form $1 - \cos t = 2\sin^2\!\left(\frac{t}{2}\right)$; for Part 2, rewrite $y(t)$ with the same half-angle identity and separate one $\sin\!\left(\frac{t}{2}\right)$ factor as in Section 11.1; for Part 3, check the sign of $\sin\!\left(\frac{t}{2}\right)$ when $2\pi < t < 4\pi$!`,
      hintZh: String.raw`结合第 11.1 节半角降幂式 $1 - \cos t = 2\sin^2\!\left(\frac{t}{2}\right)$ 化简速率与 $y(t)$；第 2 问按 11.1 节奇次正弦策略分离一个 $\sin\!\left(\frac{t}{2}\right)$ 凑微分；第 3 问检查 $2\pi < t < 4\pi$ 时 $\sin\!\left(\frac{t}{2}\right)$ 的正负号！`,
      answerShortEn: String.raw`1: $\operatorname{Length}(C) = 8a$; 2: $\int_C y\,ds = \frac{32a^2}{3}$; 3: $\sqrt{\sin^2(t/2)} = |\sin(t/2)|$ is negative without $|\cdot|$ on $(2\pi, 4\pi)$, and the true two-arch length is $16a$.`,
      answerShortZh: String.raw`1：$\operatorname{Length}(C) = 8a$；2：$\int_C y\,ds = \frac{32a^2}{3}$；3：漏掉了绝对值 $\sqrt{\sin^2(t/2)} = |\sin(t/2)|$（在 $(2\pi, 4\pi)$ 上 $\sin(t/2) < 0$），两拱真实总弧长为 $16a$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Condense $x'(t)^2 + y'(t)^2 = 2a^2(1 - \cos t)$ via the half-angle identity $1 - \cos t = 2\sin^2(t/2)$, track the sign of $\sin(t/2)$ carefully when taking $\sqrt{\sin^2(t/2)} = |\sin(t/2)|$, and split odd powers of $\sin(t/2)$ by substituting $u = \cos(t/2)$.</p>
      <ol>
        <li><strong>Single-arch speed &amp; Wren's $8a$ arc-length formula:</strong> Differentiating gives $x'(t) = a(1 - \cos t)$ and $y'(t) = a\sin t$, so
          $$x'(t)^2 + y'(t)^2 = a^2\bigl(1 - 2\cos t + \cos^2 t + \sin^2 t\bigr) = 2a^2(1 - \cos t) = 4a^2\sin^2\!\left(\frac{t}{2}\right),$$
          using $1 - \cos t = 2\sin^2\!\left(\frac{t}{2}\right)$ (Equation 11.1 with $\frac{t}{2}$). Since $a > 0$ and $0 \le t \le 2\pi \implies 0 \le \frac{t}{2} \le \pi$, we have $\sin\!\left(\frac{t}{2}\right) \ge 0$ across $[0, 2\pi]$, hence $\sqrt{4a^2\sin^2(t/2)} = 2a\left|\sin\!\left(\frac{t}{2}\right)\right| = 2a\sin\!\left(\frac{t}{2}\right)$. Integrating gives
          $$\operatorname{Length}(C) = \int_0^{2\pi} 2a\sin\!\left(\frac{t}{2}\right)\,dt = 2a\left[-2\cos\!\left(\frac{t}{2}\right)\right]_0^{2\pi} = -4a(\cos\pi - \cos 0) = -4a(-1 - 1) = 8a.$$</li>
        <li><strong>Scalar integral $\int_C y\,ds$:</strong> On $[0, 2\pi]$, $y(t) = a(1 - \cos t) = 2a\sin^2\!\left(\frac{t}{2}\right)$, so
          $$\int_C y\,ds = \int_0^{2\pi} 2a\sin^2\!\left(\frac{t}{2}\right)\cdot 2a\sin\!\left(\frac{t}{2}\right)\,dt = 4a^2\int_0^{2\pi} \bigl(1 - \cos^2(t/2)\bigr)\sin\!\left(\frac{t}{2}\right)\,dt.$$
          Substitute $u = \cos\!\left(\frac{t}{2}\right)$, $du = -\frac{1}{2}\sin\!\left(\frac{t}{2}\right)\,dt$ ($t = 0 \mapsto u = 1$, $t = 2\pi \mapsto u = -1$):
          $$\int_C y\,ds = 4a^2\int_1^{-1} (1 - u^2)(-2\,du) = 8a^2\int_{-1}^1 (1 - u^2)\,du = 16a^2\left[u - \frac{u^3}{3}\right]_0^1 = \frac{32a^2}{3}.$$</li>
        <li><strong>Two-arch sign trap on $[0, 4\pi]$:</strong> For $t \in (2\pi, 4\pi)$, we have $\frac{t}{2} \in (\pi, 2\pi)$, where $\sin\!\left(\frac{t}{2}\right) < 0$! Because $\sqrt{u^2} = |u|$, the true speed on $[0, 4\pi]$ is $2a\left|\sin\!\left(\frac{t}{2}\right)\right|$, NOT $2a\sin\!\left(\frac{t}{2}\right)$ (dropping $|\cdot|$ makes the second arch subtract $-8a$ from $+8a$ to give $0$). Splitting at the cusp $t = 2\pi$ yields
          $$\int_0^{4\pi} 2a\left|\sin\!\left(\frac{t}{2}\right)\right|\,dt = \int_0^{2\pi} 2a\sin\!\left(\frac{t}{2}\right)\,dt + \int_{2\pi}^{4\pi} \left(-2a\sin\!\left(\frac{t}{2}\right)\right)\,dt = 8a + 8a = 16a.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever simplifying $\sqrt{g(t)^2}$ in an arc-length or curve integral, write $|g(t)|$ first and check the sign of $g(t)$ across the entire parameter interval, splitting the integral at any root where $g(t)$ changes sign.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 用半角公式 $1 - \cos t = 2\sin^2(t/2)$ 将速率平方化为完全平方，开方时严格遵守 $\sqrt{\sin^2(t/2)} = |\sin(t/2)|$ 核查区间符号，并对奇次幂 $\sin^3(t/2)$ 作换元 $u = \cos(t/2)$。</p>
      <ol>
        <li><strong>单拱速率化简与 $8a$ 弧长证明：</strong> 求导得 $x'(t) = a(1 - \cos t),\ y'(t) = a\sin t$，结合半角降幂式 $1 - \cos t = 2\sin^2\!\left(\frac{t}{2}\right)$（式 11.1）有：
          $$x'(t)^2 + y'(t)^2 = a^2\bigl(1 - 2\cos t + \cos^2 t + \sin^2 t\bigr) = 2a^2(1 - \cos t) = 4a^2\sin^2\!\left(\frac{t}{2}\right).$$
          因 $a > 0$，且当 $0 \le t \le 2\pi$ 时 $0 \le \frac{t}{2} \le \pi \implies \sin\!\left(\frac{t}{2}\right) \ge 0$，故开方无需变号：$\sqrt{4a^2\sin^2(t/2)} = 2a\left|\sin\!\left(\frac{t}{2}\right)\right| = 2a\sin\!\left(\frac{t}{2}\right)$。积分立得单拱弧长
          $$\operatorname{Length}(C) = \int_0^{2\pi} 2a\sin\!\left(\frac{t}{2}\right)\,dt = 2a\left[-2\cos\!\left(\frac{t}{2}\right)\right]_0^{2\pi} = -4a(-1 - 1) = 8a.$$</li>
        <li><strong>计算单拱上的 $\int_C y\,ds$：</strong> 在 $[0, 2\pi]$ 上 $y(t) = a(1 - \cos t) = 2a\sin^2\!\left(\frac{t}{2}\right)$，代入定义 14.1 并按第 11.1 节奇次幂策略拆分：
          $$\int_C y\,ds = 4a^2\int_0^{2\pi} \sin^3\!\left(\frac{t}{2}\right)\,dt = 4a^2\int_0^{2\pi} \bigl(1 - \cos^2(t/2)\bigr)\sin\!\left(\frac{t}{2}\right)\,dt.$$
          令 $u = \cos\!\left(\frac{t}{2}\right)$（$du = -\frac{1}{2}\sin\!\left(\frac{t}{2}\right)\,dt$，端点 $t = 0 \mapsto u = 1$，$t = 2\pi \mapsto u = -1$），并利用偶函数对称性（命题 11.13）：
          $$\int_C y\,ds = 4a^2\int_1^{-1} (1 - u^2)(-2\,du) = 8a^2\int_{-1}^1 (1 - u^2)\,du = 16a^2\left[u - \frac{u^3}{3}\right]_0^1 = \frac{32a^2}{3}.$$</li>
        <li><strong>两拱区间 $[0, 4\pi]$ 上的根号绝对值陷阱诊断：</strong> 当 $t \in (2\pi, 4\pi)$ 时，$\frac{t}{2} \in (\pi, 2\pi)$，此时 $\sin\!\left(\frac{t}{2}\right) < 0$！算术平方根恒满足 $\sqrt{u^2} = |u| \ge 0$，故真实速率模长必须写作 $2a\left|\sin\!\left(\frac{t}{2}\right)\right|$（漏写绝对值会把第二拱的弧长错算成 $-8a$，与第一拱 $+8a$ 相消得荒谬的 $0$）。在尖点 $t = 2\pi$ 处分段去绝对值即得两拱真实总长：
          $$\int_0^{4\pi} 2a\left|\sin\!\left(\frac{t}{2}\right)\right|\,dt = \int_0^{2\pi} 2a\sin\!\left(\frac{t}{2}\right)\,dt + \int_{2\pi}^{4\pi} \left(-2a\sin\!\left(\frac{t}{2}\right)\right)\,dt = 8a + 8a = 16a.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 凡在弧长或标量线积分中遇到完全平方开方 $\sqrt{g(t)^2}$，务必先写成绝对值 $|g(t)|$ 并检查 $g(t)$ 在整个参数区间上是否变号；一旦跨过变号零点（如摆线尖点 $t = 2\pi$），必须分段去绝对值再积分。</p>`
    }
  ]
};

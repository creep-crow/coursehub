/* Course: mfc | ch4_derivatives.js — Week 2 Lectures L7–L8 (Sections 4.1–4.5) */
CourseHub.data("mfc").ch4 = {
  id: "ch4",
  number: "Chapter 4 · Week 2 (L7–L8)",
  titleEn: "The Derivative and Differentiation Rules",
  titleZh: "第 4 章：导数定义与求导法则",
  subtitleEn: "Difference quotients & tangent lines from first principles, differentiability implies continuity (vs. corners like |x|), fundamental trigonometric & exponential limits, linearity, product & quotient rules, the Chain Rule, outermost-operation order, and domain preservation.",
  subtitleZh: "差商与导数第一性原理定义、切线方程、可导必连续（及尖点反例 |x|）、三角与指数基本极限推导、线性/乘积/商求导法则、复合函数链式法则、最外层运算优先决策与定义域守恒。",
  examWeight: "微积分计算基石 · Official Week 2 Seminar 1 全部讨论与错题诊断核心",
  keyTakeaways: [
    {
      en: "The derivative $f'(a) = \\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h} = \\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a}$ is the limit of secant slopes; the tangent line at $(a, f(a))$ is $y - f(a) = f'(a)(x - a)$.",
      zh: "导数 $f'(a) = \\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h} = \\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a}$ 是割线斜率的去心极限；曲线在 $(a, f(a))$ 处的切线方程为 $y - f(a) = f'(a)(x - a)$。"
    },
    {
      en: "Differentiability at $a$ implies continuity at $a$ (Thm. 4.7), so any discontinuous function cannot be differentiable. The converse is FALSE: $f(x) = |x|$ is continuous at $0$ yet not differentiable at $0$ (left slope $-1 \\neq$ right slope $+1$).",
      zh: "可导必连续（定理 4.7），故不连续必不可导！但逆命题绝不成立：$f(x) = |x|$ 在 $x = 0$ 处连续，却因左差商极限 $-1 \\neq$ 右差商极限 $+1$（尖角点）而不可导。"
    },
    {
      en: "Never write $(fg)' = f'g'$ or $(f/g)' = f'/g'$! Always identify the OUTERMOST operation first: Product $(fg)' = f'g + fg'$, Quotient $(f/g)' = \\frac{f'g - fg'}{g^2}$, Chain $(f\\circ g)'(x) = f'(g(x))g'(x)$.",
      zh: "严禁写出 $(fg)' = f'g'$ 或 $(f/g)' = f'/g'$！混合求导第一步永远是锁定“最外层运算”：乘积法则 $f'g + fg'$、商法则 $\\frac{f'g - fg'}{g^2}$、链式法则由外向内逐层剥洋葱并乘以内层导数 $g'(x)$。"
    },
    {
      en: "Algebraic simplification before differentiating (e.g. $\\frac{x^2-1}{x-1} = x+1$ for $x \\neq 1$) is smart and valid, ONLY if you preserve the original punctured domain $x \\neq 1$ in $f'(x)$ (Example 4.27).",
      zh: "求导前先做代数化简（如 $x \\neq 1$ 时 $\\frac{x^2-1}{x-1} = x + 1$）能大幅省力，但导函数必须严格保留原函数的去心定义域限制 $x \\neq 1$，化简绝不自动扩大定义域（例 4.27）。"
    }
  ],
  sections: [
    {
      id: "4.1",
      titleEn: "4.1–4.2 First-Principles Derivatives, Tangent Lines & Differentiability ⟹ Continuity (L7)",
      titleZh: "4.1–4.2 差商与第一性原理求导、切线方程及“可导必连续”定理 (L7)",
      intuition: {
        en: String.raw`<p><strong>Zooming In Until Curves Look Straight:</strong> Between $a$ and $a + h$ ($h \neq 0$), the secant line has slope $\frac{f(a+h) - f(a)}{h}$ (average rate of change). Letting $h \to 0$ slides the second point into $(a, f(a))$: if a single finite limiting slope $f'(a)$ emerges from <em>both</em> $h \to 0^-$ and $h \to 0^+$, the graph is locally linear at $a$!</p>
        <p><strong>Why Corners Break Differentiability:</strong> Zooming in 1,000,000$\times$ on $f(x) = |x|$ at $0$ never flattens the V-shape into a single line—the left branch always has slope $-1$ and the right branch always has slope $+1$!</p>`,
        zh: String.raw`<p><strong>几何显微镜下的“以直代曲”：</strong> 连接 $(a, f(a))$ 与 $(a+h, f(a+h))$（$h \neq 0$）的割线斜率为平均变化率 $\frac{f(a+h) - f(a)}{h}$。令 $h \to 0$ 相当于无限放大点 $(a, f(a))$ 附近的图像：只有当左割线（$h \to 0^-$）与右割线（$h \to 0^+$）旋转收敛到<strong>同一条非铅直直线</strong>时，导数 $f'(a)$ 才存在！</p>
        <p><strong>为什么连续的 $|x|$ 在原点不可导？</strong> 不管把 $|x|$ 的原点放大一万倍还是一亿倍，它永远是一个左边斜率 $-1$、右边斜率 $+1$ 的锐利“V 字折角”，永远变不成一条直线！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 4.1–4.2, Examples 4.3–4.5 & Proposition 4.6 (Difference Quotient, Derivative & Positive-Integer Power Rule)",
          labelZh: "定义 4.1–4.2、例 4.3–4.5 与命题 4.6（差商、导数第一性原理、切线方程与正整数幂法则）",
          contentEn: String.raw`<p>Let $f : D \to \mathbb{R}$ and let $a \in D$ be an <strong>accumulation point</strong> of $D$ (when $a$ is an interior point of $D$, $(a - \delta, a + \delta) \subseteq D$ yields a two-sided limit; at an interval endpoint, it restricts to a one-sided limit).</p>
          <ul>
            <li><strong>Difference Quotient (Def. 4.1):</strong> For $h \neq 0$ with $a + h \in D$, the average rate of change is $\frac{f(a + h) - f(a)}{h}$.</li>
            <li><strong>Derivative at $a$ (Def. 4.2):</strong> $f$ is <strong>differentiable at $a$</strong> if the finite limit exists:
            $$f'(a) := \lim_{h\to 0} \frac{f(a + h) - f(a)}{h} = \lim_{x\to a} \frac{f(x) - f(a)}{x - a} \qquad \left(\text{also written } \frac{df}{dx}(a) \text{ or } \left.\frac{dy}{dx}\right|_{x=a}\right).$$</li>
            <li><strong>Tangent Line at $(a, f(a))$:</strong> $y - f(a) = f'(a)(x - a)$, i.e. $y = f(a) + f'(a)(x - a)$.</li>
            <li><strong>First-Principles Benchmarks:</strong>
              <ul>
                <li>Linear $f(x) = mx + c$ (Ex. 4.3): $\frac{m(a+h)+c - (ma+c)}{h} = m \to m$.</li>
                <li>Quadratic $f(x) = x^2$ (Ex. 4.4): $\frac{(a+h)^2 - a^2}{h} = \frac{2ah + h^2}{h} = 2a + h \to 2a$ (for $h \neq 0$).</li>
                <li>Reciprocal $f(x) = \frac{1}{x},\ a \neq 0$ (Ex. 4.5): $\frac{\frac{1}{a+h} - \frac{1}{a}}{h} = \frac{a - (a+h)}{h a(a+h)} = -\frac{1}{a(a+h)} \to -\frac{1}{a^2}$.</li>
                <li>Positive-Integer Power Rule for $n \in \mathbb{Z}_+$ (Prop. 4.6; alongside constant $(c)' = 0$): for $n \in \mathbb{Z}_+$, the Binomial Theorem gives $\frac{(x+h)^n - x^n}{h} = n x^{n-1} + h\sum_{k=2}^{n}\binom{n}{k}x^{n-k}h^{k-2} \to n x^{n-1}$ (for $n = 1$ the sum is empty and the quotient is $\frac{h}{h} = 1 = 1\cdot x^0$; cf. Exercise 4.30(1)).</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<p>设 $f : D \to \mathbb{R}$，且 $a \in D$ 是定义域 $D$ 的一个<strong>聚点（accumulation point）</strong>（当 $a$ 为 $D$ 的内点时，开邻域 $(a - \delta, a + \delta) \subseteq D$ 给出双侧极限；当 $a$ 为区间端点时，自然化为单侧导数极限）：</p>
          <ul>
            <li><strong>差商 / 平均变化率（定义 4.1）：</strong> 对 $h \neq 0$，割线斜率为 $\frac{f(a + h) - f(a)}{h}$。</li>
            <li><strong>导数定义（定义 4.2，第一性原理 First Principles）：</strong> 若以下有限极限存在，称 $f$ 在 $a$ 处<strong>可导（differentiable）</strong>：
            $$f'(a) := \lim_{h\to 0} \frac{f(a + h) - f(a)}{h} = \lim_{x\to a} \frac{f(x) - f(a)}{x - a} \qquad \left(\text{莱布尼茨记号 } \frac{df}{dx}(a),\ \left.\frac{dy}{dx}\right|_{x=a}\right).$$</li>
            <li><strong>切线方程：</strong> 曲线 $y = f(x)$ 在点 $(a, f(a))$ 处的切线为 $y - f(a) = f'(a)(x - a)$。</li>
            <li><strong>四大第一性原理推导样板（Week 2 Seminar 1 典型示例）：</strong>
              <ul>
                <li>一次函数 $mx + c$（例 4.3）：差商恒等于 $m \to m$。</li>
                <li>平方函数 $x^2$（例 4.4）：在 $h \neq 0$ 下 $\frac{(a+h)^2 - a^2}{h} = \frac{2ah + h^2}{h} = 2a + h \to 2a$。</li>
                <li>倒数函数 $\frac{1}{x}\ (a \neq 0)$（例 4.5）：通分是关键！$\frac{\frac{1}{a+h} - \frac{1}{a}}{h} = \frac{-h}{h a(a+h)} = -\frac{1}{a(a+h)} \to -\frac{1}{a^2}$。</li>
                <li>正整数幂法则 $(x^n)' = n x^{n-1}\ (n \in \mathbb{Z}_+)$（命题 4.6；并列常值函数 $(c)' = 0$）：利用二项式定理展开 $(x+h)^n - x^n$，约去 $h$ 后含 $h$ 的高次余项全部趋于 $0$，仅剩首项 $n x^{n-1}$（$n = 1$ 时余项为空和，差商恒为 $1 = 1\cdot x^0$；另见习题 4.30(1)）。</li>
              </ul>
            </li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Proposition 4.6 (Positive-Integer Power Rule via Binomial Theorem):</strong></p>
          <ol>
            <li><strong>Binomial expansion for $n \in \mathbb{Z}_+$ (alongside constant $(c)' = 0$):</strong> <em>(Separately, for a constant function $f(x) = c$, $\frac{f(x+h)-f(x)}{h} = \frac{c-c}{h} = 0 \to 0$.)</em> For $n \in \mathbb{Z}_+$ and $h \neq 0$, expanding $(x + h)^n$ by the Binomial Theorem gives
            $$(x + h)^n - x^n = \left(x^n + nx^{n-1}h + \binom{n}{2}x^{n-2}h^2 + \cdots + h^n\right) - x^n = nx^{n-1}h + \sum_{k=2}^{n}\binom{n}{k}x^{n-k}h^k.$$</li>
            <li><strong>Cancelling $h \neq 0$ in the difference quotient:</strong> Dividing both sides by $h \neq 0$ yields
            $$\frac{(x + h)^n - x^n}{h} = nx^{n-1} + h\sum_{k=2}^{n}\binom{n}{k}x^{n-k}h^{k-2}.$$</li>
            <li><strong>Taking the limit as $h \to 0$:</strong> Since the finite sum is a polynomial in $h$, the algebra of limits (Theorem 3.11) implies that every term multiplied by $h$ vanishes as $h \to 0$, leaving $(x^n)' = \lim_{h\to 0}\frac{(x+h)^n - x^n}{h} = nx^{n-1}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 4.6（正整数幂求导法则）二项式定理证明：</strong></p>
          <ol>
            <li><strong>正整数 $n \in \mathbb{Z}_+$ 的二项式展开（并列常值说明 $(c)' = 0$）：</strong> <em>（另注：常值函数 $f(x) = c$ 的差商 $\frac{c - c}{h} = 0 \to 0$，故 $(c)' = 0$。）</em>对正整数 $n \in \mathbb{Z}_+$ 及 $h \neq 0$，由二项式定理展开 $(x + h)^n$ 并消去首项 $x^n$：
            $$(x + h)^n - x^n = nx^{n-1}h + \binom{n}{2}x^{n-2}h^2 + \cdots + h^n = nx^{n-1}h + \sum_{k=2}^{n}\binom{n}{k}x^{n-k}h^k.$$</li>
            <li><strong>在 $h \neq 0$ 下约去分母 $h$：</strong> 两边同除以 $h \neq 0$，将差商拆分为主部与含因子 $h$ 的余项：
            $$\frac{(x + h)^n - x^n}{h} = nx^{n-1} + h\sum_{k=2}^{n}\binom{n}{k}x^{n-k}h^{k-2}.$$</li>
            <li><strong>应用极限四则运算法则令 $h \to 0$：</strong> 因有限和关于 $h$ 为多项式，当 $h \to 0$ 时乘有因子 $h$ 的余项趋于 $0$，由函数极限四则运算法则（定理 3.11）得 $(x^n)' = nx^{n-1}$。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Theorem 4.7 & Example 4.8 (Differentiability Implies Continuity & The |x| Corner Counterexample)",
          labelZh: "定理 4.7 与例 4.8（可导必连续定理、逆否判别与绝对值 |x| 尖点反例）",
          contentEn: String.raw`<ul>
            <li><strong>Theorem 4.7:</strong> If $f : D \to \mathbb{R}$ is differentiable at an <em>interior</em> point $a \in D$, then $f$ is continuous at $a$ <em>(and the same difference-quotient proof shows continuity relative to $D$ at any accumulation point $a \in D$, including interval endpoints)</em>.</li>
            <li><strong>Contrapositive Test:</strong> If $f$ is <em>not</em> continuous at $a$, then $f$ cannot be differentiable at $a$ (never waste time computing derivative rules across a jump discontinuity!).</li>
            <li><strong>Example 4.8 (Converse Fails — Seminar 1 Error Diagnosis #1):</strong> $f(x) = |x|$ is continuous at $0$ ($\lim_{x\to 0}|x| = 0 = |0|$), yet its difference quotient at $0$ satisfies
            $$\lim_{h\to 0^-} \frac{|0 + h| - |0|}{h} = \lim_{h\to 0^-} \frac{-h}{h} = -1, \qquad \lim_{h\to 0^+} \frac{|0 + h| - |0|}{h} = \lim_{h\to 0^+} \frac{h}{h} = 1.$$
            Since $-1 \neq 1$, $f'(0)$ does <strong>not</strong> exist!</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定理 4.7（可导必连续）：</strong> 若函数 $f : D \to \mathbb{R}$ 在<strong>内点</strong> $a \in D$ 处可导，则 $f$ 必在点 $a$ 处连续<em>（同一差商分解证明对 $D$ 的任意聚点——包括区间端点处的相对连续性——同样成立）</em>。</li>
            <li><strong>逆否命题实战用法：</strong> 若 $f$ 在 $a$ 处<strong>不连续</strong>，则 $f$ 在 $a$ 处<strong>一定不可导</strong>（分段函数先查连续性，若跳变直接判不可导）。</li>
            <li><strong>例 4.8（逆命题不成立经典反例 · Seminar 1 错题诊断第 1 题）：</strong> $f(x) = |x|$ 在 $x = 0$ 处连续，但考察 $0$ 处的差商：
            $$\lim_{h\to 0^-} \frac{|h| - 0}{h} = \lim_{h\to 0^-} \frac{-h}{h} = -1 \neq 1 = \lim_{h\to 0^+} \frac{h}{h} = \lim_{h\to 0^+} \frac{|h| - 0}{h}.$$
            左右导数不相等，双侧极限不存在，故 $|x|$ 在 $0$ 处不可导。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Three-Step Proof of Theorem 4.7:</strong></p>
          <ol>
            <li><strong>Difference-quotient factorization:</strong> Assume $f'(a) = \lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ exists in $\mathbb{R}$. For $x \in D \setminus \{a\}$ near $a$, write the algebraic identity
            $$f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a).$$</li>
            <li><strong>Applying the Product Law for limits:</strong> Since $\lim_{x\to a}\frac{f(x)-f(a)}{x-a} = f'(a) \in \mathbb{R}$ and $\lim_{x\to a}(x - a) = 0$, the Product Law for function limits (Theorem 3.11) gives $\lim_{x\to a}\big(f(x) - f(a)\big) = f'(a) \cdot 0 = 0$.</li>
            <li><strong>Concluding continuity at $a$:</strong> Adding $f(a)$ gives $\lim_{x\to a} f(x) = f(a)$; by Proposition 3.18, $f$ is continuous at $a$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 4.7 三步标准证明：</strong></p>
          <ol>
            <li><strong>差商恒等变形：</strong> 设有限导数 $f'(a) = \lim_{x\to a}\frac{f(x)-f(a)}{x-a} \in \mathbb{R}$ 存在。当 $x \in D \setminus \{a\}$ 时作恒等变形：
            $$f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a).$$</li>
            <li><strong>应用函数极限乘法法则：</strong> 因右侧两因子在 $x \to a$ 时分别收敛于有限实数 $f'(a)$ 与 $0$，由函数极限乘法法则（定理 3.11）得 $\lim_{x\to a}\big(f(x) - f(a)\big) = f'(a) \cdot 0 = 0$。</li>
            <li><strong>得出连续结论：</strong> 移项即得 $\lim_{x\to a} f(x) = f(a)$，由命题 3.18 知 $f$ 在点 $a$ 处连续。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "4.3",
      titleEn: "4.3–4.4 Fundamental Limits, Elementary Derivatives & Product / Quotient Rules (L7–L8)",
      titleZh: "4.3–4.4 三大基本极限几何推导、初等导数表与线性/乘积/商法则 (L7–L8)",
      intuition: {
        en: String.raw`<p><strong>Where Do $(e^x)' = e^x$ and $(\sin x)' = \cos x$ Actually Come From?</strong> Differentiating $e^x$ and $\sin x$ from first principles boils down to three foundational limits at $h = 0$: $\frac{e^h - 1}{h} \to 1$, $\frac{\sin h}{h} \to 1$, and $\frac{\cos h - 1}{h} \to 0$. Proposition 4.10 (Figure 4.3, p. 49) proves $\frac{\sin h}{h} \to 1$ geometrically by trapping the unit-circle sector of area $\frac{1}{2}h$ between the inscribed isosceles triangle $\triangle OAP$ of area $\frac{1}{2}\sin h$ and the circumscribed right triangle of area $\frac{1}{2}\tan h$—which is why Chapter 5 strictly forbids using L'Hôpital's Rule on $\frac{\sin h}{h}$ (circular reasoning!)!</p>`,
        zh: String.raw`<p><strong>追本溯源：为什么第 5 章严禁对 $\lim_{h\to 0}\frac{\sin h}{h}$ 用洛必达法则？</strong> 因为用第一性原理求 $(e^x)'$ 和 $(\sin x)'$ 时，全部压力都落在三个基石极限上：$\frac{e^h - 1}{h} \to 1$、$\frac{\sin h}{h} \to 1$ 与 $\frac{\cos h - 1}{h} \to 0$！命题 4.10（图 4.3，p. 49）利用单位圆内“内接等腰三角形 $\triangle OAP$ 面积 $\frac{1}{2}\sin h \le$ 扇形面积 $\frac{1}{2}h \le$ 外切直角三角形面积 $\frac{1}{2}\tan h$”结合夹逼定理证出了 $\frac{\sin h}{h} \to 1$，才推导出 $(\sin x)' = \cos x$——理解这条逻辑因果链是微积分素养的分水岭！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Examples 4.9, 4.11, Proposition 4.10 & Theorem 4.12 (Fundamental Limits & Standard Derivatives)",
          labelZh: "例 4.9、4.11、命题 4.10 与定理 4.12（基本指数/三角极限与初等函数导数标准表）",
          contentEn: String.raw`<p><strong>Three Foundational Limits as $h \to 0$:</strong></p>
          $$\lim_{h\to 0} \frac{e^h - 1}{h} = 1, \qquad \lim_{h\to 0} \frac{\sin h}{h} = 1, \qquad \lim_{h\to 0} \frac{\cos h - 1}{h} = 0.$$
          <p><strong>Standard Elementary Derivatives &amp; Domains (Theorem 4.12, p. 51):</strong></p>
          <ul>
            <li>$(c)' = 0$ on $\mathbb{R}$; $(x^n)' = n x^{n-1}$ on $\mathbb{R}$ ($n \in \mathbb{Z}_+$) and on $\mathbb{R} \setminus \{0\}$ ($n \in \mathbb{Z},\ n < 0$, Ex. 4.18); $(x^r)' = r x^{r-1}$ on $(0, \infty)$ for any constant $r \in \mathbb{R}$ (derived via $x^r = e^{r\log x}$ in Ex. 4.30(3) &amp; Ex. 5.20).</li>
            <li>$(e^x)' = e^x$ on $\mathbb{R}$ (since $\frac{e^{x+h}-e^x}{h} = e^x \frac{e^h - 1}{h} \to e^x \cdot 1$); $(\log x)' = \frac{1}{x}$ on $(0, \infty)$.</li>
            <li>$(\sin x)' = \cos x$ and $(\cos x)' = -\sin x$ on $\mathbb{R}$; $(\tan x)' = \frac{1}{\cos^2 x} = \sec^2 x$ on $\{x \in \mathbb{R} : \cos x \neq 0\}$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>三大基石极限（$h \to 0$，弧度制 radians 下成立！）：</strong></p>
          $$\lim_{h\to 0} \frac{e^h - 1}{h} = 1, \qquad \lim_{h\to 0} \frac{\sin h}{h} = 1, \qquad \lim_{h\to 0} \frac{\cos h - 1}{h} = 0.$$
          <p><strong>基本初等函数导数与自然定义域总表（定理 4.12，p. 51）：</strong></p>
          <ul>
            <li>常值 $(c)' = 0$（$\mathbb{R}$）；整数幂 $(x^n)' = n x^{n-1}$（$n \in \mathbb{Z}_+$ 时定义域为 $\mathbb{R}$；负整数幂 $n < 0$ 时定义域为 $\mathbb{R}\setminus\{0\}$，例 4.18）；一般实指数幂 $(x^r)' = r x^{r-1}$（任意常数 $r \in \mathbb{R}$，定义域 $(0, \infty)$，由 $x^r = e^{r\log x}$ 于习题 4.30(3) 与例 5.20 导出）。</li>
            <li>自然指数 $(e^x)' = e^x$（$\mathbb{R}$，因 $\frac{e^{x+h}-e^x}{h} = e^x\frac{e^h-1}{h} \to e^x$）；自然对数 $(\log x)' = \frac{1}{x}$（定义域 $(0, \infty)$）。</li>
            <li>正余弦 $(\sin x)' = \cos x,\ (\cos x)' = -\sin x$（$\mathbb{R}$）；正切 $(\tan x)' = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} = \sec^2 x$（定义域 $\cos x \neq 0$）。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Unit-Circle Proof of Proposition 4.10 (Figure 4.3, pp. 49–50) &amp; $(\sin x)' = \cos x$:</strong></p>
          <ol>
            <li><strong>Sector comparison ($0 < h < \frac{\pi}{2}$):</strong> With $O = (0,0),\ A = (1,0),\ P = (\cos h, \sin h)$ on the unit circle, comparing the areas of the inscribed isosceles triangle $\triangle OAP$, the circular sector of radian angle $h$, and the circumscribed right triangle at $A$ gives $\frac{\sin h}{2} \le \frac{h}{2} \le \frac{\tan h}{2} = \frac{\sin h}{2\cos h}$. Multiplying by $\frac{2}{\sin h} > 0$ gives $1 \le \frac{h}{\sin h} \le \frac{1}{\cos h}$, and taking reciprocals yields $\cos h \le \frac{\sin h}{h} \le 1$. Since $\frac{\sin(-h)}{-h} = \frac{\sin h}{h}$ and $\cos(-h) = \cos h$ are even, $\cos h \le \frac{\sin h}{h} \le 1$ holds for all $0 < |h| < \frac{\pi}{2}$. As $h \to 0$, $\cos h \to \cos 0 = 1$, so the Squeeze Theorem gives $\lim_{h\to 0}\frac{\sin h}{h} = 1$.</li>
            <li><strong>Cosine limit:</strong> Multiply by $\cos h + 1$: $\frac{\cos h - 1}{h} = \frac{\cos^2 h - 1}{h(\cos h + 1)} = -\frac{\sin h}{h}\cdot\frac{\sin h}{\cos h + 1} \to -1 \cdot \frac{0}{2} = 0$.</li>
            <li><strong>Derivative of $\sin x$ (Ex. 4.11):</strong> $\frac{\sin(x+h) - \sin x}{h} = \sin x\cdot\frac{\cos h - 1}{h} + \cos x\cdot\frac{\sin h}{h} \to (\sin x)(0) + (\cos x)(1) = \cos x$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 4.10（图 4.3，pp. 49–50）单位圆扇形夹逼证明与 $(\sin x)'$ 推导：</strong></p>
          <ol>
            <li><strong>几何面积夹逼（$0 < h < \frac{\pi}{2}$）：</strong> 在单位圆上取 $O = (0,0),\ A = (1,0),\ P = (\cos h, \sin h)$，圆心角为 $h$（弧度！）的内接等腰三角形 $\triangle OAP$（底 $OA = 1$、高 $\sin h$）、扇形 $OAP$ 与 $A$ 处外切直角三角形的面积满足 $\frac{\sin h}{2} \le \frac{h}{2} \le \frac{\tan h}{2} = \frac{\sin h}{2\cos h}$。同乘 $\frac{2}{\sin h} > 0$ 得 $1 \le \frac{h}{\sin h} \le \frac{1}{\cos h}$，取倒数即得 $\cos h \le \frac{\sin h}{h} \le 1$。因 $\frac{\sin h}{h}$ 与 $\cos h$ 均为偶函数，该双侧不等式对一切 $0 < |h| < \frac{\pi}{2}$ 均成立！令 $h \to 0$，由 $\cos h \to 1$ 及夹逼定理得 $\lim_{h\to 0}\frac{\sin h}{h} = 1$。</li>
            <li><strong>推 $\frac{\cos h - 1}{h} \to 0$：</strong> 分子分母同乘 $\cos h + 1$：$\frac{\cos h - 1}{h} = \frac{-\sin^2 h}{h(\cos h + 1)} = -\frac{\sin h}{h}\cdot\frac{\sin h}{\cos h + 1} \to -1 \cdot \frac{0}{2} = 0$。</li>
            <li><strong>推 $(\sin x)' = \cos x$（例 4.11）：</strong> 用和角公式展开 $\frac{\sin(x+h)-\sin x}{h} = \sin x\frac{\cos h - 1}{h} + \cos x\frac{\sin h}{h} \to \cos x$。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Theorems 4.13, 4.15 & 4.17 (Linearity, Product Rule & Quotient Rule)",
          labelZh: "定理 4.13、4.15 与 4.17（求导线性性质、乘积法则与商法则）",
          contentEn: String.raw`<p>Suppose $f$ and $g$ are differentiable at $a$, and $\alpha, \beta \in \mathbb{R}$:</p>
          <ol>
            <li><strong>Linearity (Thm. 4.13):</strong> $(\alpha f + \beta g)'(a) = \alpha f'(a) + \beta g'(a)$.</li>
            <li><strong>Product Rule (Thm. 4.15):</strong> $(fg)'(a) = f'(a)g(a) + f(a)g'(a)$. (E.g. Ex. 4.16: $(x^2 e^x)' = 2x e^x + x^2 e^x = x(2 + x)e^x$.)</li>
            <li><strong>Quotient Rule (Thm. 4.17):</strong> If <strong>$g(a) \neq 0$</strong>, then $\left(\frac{f}{g}\right)'(a) = \frac{f'(a)g(a) - f(a)g'(a)}{[g(a)]^2}$. (Watch the minus sign and numerator order: derivative of top times bottom MINUS top times derivative of bottom!)</li>
          </ol>`,
          contentZh: String.raw`<p>设函数 $f, g$ 在点 $a$ 处均可导，$\alpha, \beta \in \mathbb{R}$ 为常数：</p>
          <ol>
            <li><strong>线性法则（定理 4.13）：</strong> $(\alpha f + \beta g)'(a) = \alpha f'(a) + \beta g'(a)$。</li>
            <li><strong>乘积法则（定理 4.15）：</strong> $(fg)'(a) = f'(a)g(a) + f(a)g'(a)$（口诀：“前导后不导 $+$ 前不导后导”，例 4.16：$(x^2 e^x)' = 2x e^x + x^2 e^x = (x^2 + 2x)e^x$）。</li>
            <li><strong>商法则（定理 4.17）：</strong> 当 <strong>$g(a) \neq 0$</strong> 时，$\left(\frac{f}{g}\right)'(a) = \frac{f'(a)g(a) - f(a)g'(a)}{[g(a)]^2}$（口诀：“<strong>上导下不导 $-$ 上不导下导，再除以分母平方</strong>”，分子减号顺序绝不能颠倒！例如例 4.20：$\left(\frac{x^2+1}{x-1}\right)' = \frac{2x(x-1) - (x^2+1)(1)}{(x-1)^2} = \frac{x^2 - 2x - 1}{(x-1)^2},\ x \neq 1$）。</li>
          </ol>`,
          proofEn: String.raw`<p><strong>Proof of the Product Rule (Theorem 4.15 — Notice Where Theorem 4.7 Is Used):</strong></p>
          <ol>
            <li><strong>Subtracting and adding the bridge term $f(a + h)g(a)$:</strong> For $h \neq 0$, rewrite the difference quotient of $fg$ at $a$ as
            $$\frac{f(a+h)g(a+h) - f(a)g(a)}{h} = f(a+h)\cdot\frac{g(a+h) - g(a)}{h} + g(a)\cdot\frac{f(a+h) - f(a)}{h}.$$</li>
            <li><strong>Invoking continuity of $f$ at $a$ (Theorem 4.7):</strong> Because $f$ is differentiable at $a$, Theorem 4.7 guarantees that $f$ is continuous at $a$, so $\lim_{h\to 0} f(a+h) = f(a)$.</li>
            <li><strong>Applying limit laws:</strong> Since $\frac{g(a+h)-g(a)}{h} \to g'(a)$ and $\frac{f(a+h)-f(a)}{h} \to f'(a)$ as $h \to 0$, the Sum and Product Laws for limits (Theorem 3.11) yield $(fg)'(a) = f(a)g'(a) + f'(a)g(a)$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 4.15（乘积法则）插项三步证明：</strong></p>
          <ol>
            <li><strong>分子插项拆分：</strong> 对 $h \neq 0$，在分子中减去并加上混合桥梁项 $f(a+h)g(a)$：
            $$\frac{f(a+h)g(a+h) - f(a)g(a)}{h} = f(a+h)\cdot\frac{g(a+h) - g(a)}{h} + g(a)\cdot\frac{f(a+h) - f(a)}{h}.$$</li>
            <li><strong>调用定理 4.7（可导必连续）：</strong> 因为 $f$ 在点 $a$ 处可导，由定理 4.7 知 $f$ 在 $a$ 处连续，从而 $\lim_{h\to 0} f(a+h) = f(a)$。</li>
            <li><strong>应用极限运算法则收尾：</strong> 结合 $\lim_{h\to 0}\frac{g(a+h)-g(a)}{h} = g'(a)$ 与 $\lim_{h\to 0}\frac{f(a+h)-f(a)}{h} = f'(a)$，由函数极限四则运算法则（定理 3.11）得 $(fg)'(a) = f(a)g'(a) + f'(a)g(a)$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "4.5",
      titleEn: "4.5 The Chain Rule, Outermost-Operation Checklist & Domain Preservation (L8)",
      titleZh: "4.5 复合函数链式法则、最外层运算决策表与定义域守恒 (L8)",
      intuition: {
        en: String.raw`<p><strong>Peeling an Onion Outside-In (Examples 4.24–4.26):</strong> How do you differentiate $\sin(e^{x^2})$ vs. $x^2 \cos(3x)$ vs. $\frac{\sin(x^2)}{1+x}$ without getting lost? Ask ONE question first: <em>"If I plugged in a number $x$ on a calculator, what is the VERY LAST button I would press?"</em></p>
        <ul>
          <li>In $\sin(e^{x^2})$: last operation is $\sin(\cdot)$ $\implies$ <strong>Chain Rule</strong> outside-in: $\cos(e^{x^2}) \cdot e^{x^2} \cdot 2x$.</li>
          <li>In $x^2 \cos(3x)$: last operation is $\times$ $\implies$ <strong>Product Rule first</strong>, then Chain Rule on $\cos(3x)$!</li>
          <li>In $\frac{\sin(x^2)}{1+x}$: last operation is $\div$ $\implies$ <strong>Quotient Rule first</strong>, then Chain Rule on $\sin(x^2)$!</li>
        </ul>`,
        zh: String.raw`<p><strong>复合混合求导“最后一颗按键”核心判别法（例 4.24–4.26）：</strong> 面对复杂表达式如何准确选对第一条法则？只需在脑海里把一个数 $x$ 代进去算值，问自己：<strong>“最后一步按下的运算键是什么？”</strong></p>
        <ul>
          <li>对 $\sin(e^{x^2})$：最后一步算正弦 $\implies$ 最外层是三层复合，用<strong>链式法则</strong>由外向内逐层求导：$\cos(e^{x^2}) \cdot e^{x^2} \cdot 2x$；</li>
          <li>对 $x^2 \cos(3x)$：最后一步把 $x^2$ 和 $\cos(3x)$ 相乘 $\implies$ 最外层是乘积，<strong>先用乘积法则</strong>，求第二项导数时再套链式法则；</li>
          <li>对 $\frac{\sin(x^2)}{1+x}$：最后一步做除法 $\implies$ 最外层是分式，<strong>先用商法则搭大框架</strong>，求分子导数时再套链式法则！</li>
        </ul>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 4.21, Examples 4.22–4.27 & Remark 4.28 (Chain Rule, Domain Guard & Common Pitfalls)",
          labelZh: "定理 4.21、例 4.22–4.27 与注记 4.28（链式法则、约分定义域守恒与三大常见误区）",
          contentEn: String.raw`<p><strong>Theorem 4.21 (Chain Rule):</strong> If $g$ is differentiable at $a$ and $f$ is differentiable at $g(a)$, then $f \circ g$ is differentiable at $a$ and</p>
          $$(f \circ g)'(a) = f'\big(g(a)\big) \cdot g'(a) \qquad \left(\text{Leibniz form with } u = g(x),\ y = f(u):\ \frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}\right).$$
          <ul>
            <li><strong>Key Benchmarks (Examples 4.22–4.24):</strong> $\big((1+x^2)^5\big)' = 5(1+x^2)^4 \cdot 2x = 10x(1+x^2)^4$; $\big(e^{x^2}\big)' = 2x e^{x^2}$; $\big(\log(1+x^2)\big)' = \frac{2x}{1+x^2}$; $\big(\sin(e^{x^2})\big)' = 2x e^{x^2}\cos(e^{x^2})$.</li>
            <li><strong>Domain Preservation Under Simplification (Examples 4.19 &amp; 4.27):</strong> For $f(x) = \frac{x^3 + 2x}{x}$ ($x \neq 0$), simplifying to $x^2 + 2$ gives $f'(x) = 2x$ <strong>for $x \neq 0$</strong>. For $f(x) = \frac{x^2 - 1}{x - 1}$ ($x \neq 1$), simplifying to $x + 1$ gives $f'(x) = 1$ <strong>for $x \neq 1$</strong> ($f'(1)$ does NOT exist because $1 \notin \operatorname{dom}(f)$!).</li>
            <li><strong>Remark 4.28 &amp; Seminar 1 Error Diagnoses:</strong> NEVER write $(fg)' = f'g'$ (test $x \cdot x$: $(x^2)' = 2x \neq 1 \cdot 1$!), NEVER write $(f/g)' = f'/g'$, and NEVER evaluate the outer derivative at $x$ instead of $g(x)$ or drop the inner factor $g'(x)$!</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 4.21（链式法则 Chain Rule）：</strong> 若内层 $g$ 在 $a$ 处可导，外层 $f$ 在内层输出点 $g(a)$ 处可导，则复合函数 $f \circ g$ 在 $a$ 处可导，且</p>
          $$(f \circ g)'(a) = f'\big(g(a)\big) \cdot g'(a) \qquad \left(\text{记 } u = g(x),\ y = f(u)\text{，即 } \frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}\right).$$
          <ul>
            <li><strong>高频复合样板（例 4.22–4.24）：</strong> $\big((1+x^2)^5\big)' = 5(1+x^2)^4 \cdot 2x = 10x(1+x^2)^4$；$\big(e^{x^2}\big)' = 2x e^{x^2}$；$\big(\log(1+x^2)\big)' = \frac{2x}{1+x^2}$；三层嵌套 $\big(\sin(e^{x^2})\big)' = \cos(e^{x^2})\cdot e^{x^2}\cdot 2x$。</li>
            <li><strong>化简与定义域守恒（例 4.19 &amp; 例 4.27）：</strong> 对 $f(x) = \frac{x^3+2x}{x}\ (x\neq 0)$，先约分为 $x^2 + 2$ 再求导得 $f'(x) = 2x\ (\mathbf{x \neq 0})$；对 $f(x) = \frac{x^2-1}{x-1}\ (x\neq 1)$，约分求导得 $f'(x) = 1\ (\mathbf{x \neq 1})$——漏写 $x \neq 1$ 会扣除定义域分。</li>
            <li><strong>注记 4.28 与 Week 2 Seminar 1 三大常见误区：</strong> ① 严禁臆造 $(fg)' = f'g'$（用 $x\cdot x = x^2$ 直接证伪：$2x \neq 1$）；② 严禁臆造 $(f/g)' = f'/g'$；③ 链式法则外层导数自变量必须保持为 $g(x)$，且不可漏乘内层导数 $g'(x)$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of the Chain Rule (Theorem 4.21):</strong></p>
          <ol>
            <li><strong>Linear approximation of the outer function $f$ at $b = g(a)$:</strong> Define an auxiliary error function $E$ near $b = g(a)$ by $E(y) := \frac{f(y) - f(b)}{y - b} - f'(b)$ for $y \neq b$, and $E(b) := 0$. Since $f$ is differentiable at $b$, $\lim_{y\to b} E(y) = 0 = E(b)$, so $E$ is continuous at $b$, and for <em>all</em> $y$ near $b$ (even when $y = b$) we have the exact identity
            $$f(y) - f(b) = \big[f'(b) + E(y)\big](y - b).$$</li>
            <li><strong>Substituting $y = g(x)$ and dividing by $x - a \neq 0$:</strong> Setting $y = g(x)$ and $b = g(a)$, for $x \neq a$ near $a$ we obtain
            $$\frac{f(g(x)) - f(g(a))}{x - a} = \big[f'(g(a)) + E(g(x))\big]\cdot \frac{g(x) - g(a)}{x - a}.$$</li>
            <li><strong>Taking the limit as $x \to a$:</strong> Since $g$ is differentiable at $a$, it is continuous at $a$ (Theorem 4.7), and since $E$ is continuous at $g(a)$, Theorem 3.24 gives $\lim_{x\to a} E(g(x)) = E(g(a)) = 0$. Meanwhile $\lim_{x\to a}\frac{g(x)-g(a)}{x-a} = g'(a)$, so the Product Law (Theorem 3.11) yields $(f \circ g)'(a) = \big(f'(g(a)) + 0\big)\cdot g'(a) = f'(g(a))g'(a)$ <em>(cf. Exercise 4.31 for why naive division by $g(x) - g(a)$ fails on oscillating inner functions and for the equivalent continuous-quotient formulation $Q(y)$)</em>. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 4.21（链式法则）严格三步证明：</strong></p>
          <ol>
            <li><strong>外层函数在 $b = g(a)$ 处的一阶线性近似分解：</strong> 定义余项函数 $E(y)$：当 $y \neq b$ 时令 $E(y) := \frac{f(y) - f(b)}{y - b} - f'(b)$，并补充定义 $E(b) := 0$。因 $f$ 在 $b$ 处可导，故 $\lim_{y\to b} E(y) = 0 = E(b)$（即 $E$ 在 $b$ 处连续），且无论 $y$ 是否等于 $b$，恒有精确等式：
            $$f(y) - f(b) = \big[f'(b) + E(y)\big](y - b).$$</li>
            <li><strong>代入内层 $y = g(x)$ 并构造复合差商：</strong> 将 $y = g(x)$ 与 $b = g(a)$ 代入上式，对 $x \neq a$ 两边同除以 $x - a$（即使 $g(x) - g(a)$ 在 $a$ 附近无穷多次为零，也完全不会产生除以零的问题）：
            $$\frac{f(g(x)) - f(g(a))}{x - a} = \big[f'(g(a)) + E(g(x))\big]\cdot \frac{g(x) - g(a)}{x - a}.$$</li>
            <li><strong>令 $x \to a$ 取极限：</strong> 由定理 4.7 知 $g$ 在 $a$ 处连续，结合 $E$ 在 $g(a)$ 处连续，由复合连续定理（定理 3.24）得 $\lim_{x\to a} E(g(x)) = E(g(a)) = 0$。再由极限乘法法则（定理 3.11）得 $(f\circ g)'(a) = f'(g(a))\cdot g'(a)$<em>（关于朴素乘除 $g(x)-g(a)$ 为何在无穷振荡内层函数上失效，以及连续辅助商 $Q(y)$ 的等价证法，详见讲义习题 4.31）</em>。 $\square$</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-4-29a",
      sourceEn: "Lecture Notes Exercise 4.29 (Parts 1–7 — Standard Table, Negative Powers & Linearity, pp. 55–56 / PDF pp. 61–62; Week 2 Seminar 1 Core)",
      sourceZh: "讲义习题 4.29（第 1–7 题 —— 基本导数表、负指数与线性组合，pp. 55–56 / PDF pp. 61–62；含 Seminar 1 核心题 1–5）",
      questionEn: String.raw`<p>Identify the differentiation rule(s) and domain, then differentiate $f_1$ through $f_7$ from Exercise 4.29:</p>
      <p>1. $f_1(x) = x^7$ &emsp; 2. $f_2(x) = x^{-3}$ &emsp; 3. $f_3(x) = e^x$ &emsp; 4. $f_4(x) = \log x$ &emsp; 5. $f_5(x) = \sin x$ &emsp; 6. $f_6(x) = \tan x$ &emsp; 7. $f_7(x) = 4x^5 - 3x^{-2} + 7$.</p>`,
      questionZh: String.raw`<p>指明所使用的求导法则与定义域，求讲义习题 4.29 第 1–7 题的导函数：</p>
      <p>1. $f_1(x) = x^7$ &emsp; 2. $f_2(x) = x^{-3}$ &emsp; 3. $f_3(x) = e^x$ &emsp; 4. $f_4(x) = \log x$ &emsp; 5. $f_5(x) = \sin x$ &emsp; 6. $f_6(x) = \tan x$ &emsp; 7. $f_7(x) = 4x^5 - 3x^{-2} + 7$。</p>`,
      solutionEn: String.raw`<ol>
        <li><strong>$f_1(x) = x^7$</strong> (Power rule, domain $\mathbb{R}$): $f_1'(x) = 7x^6$.</li>
        <li><strong>$f_2(x) = x^{-3}$</strong> (Negative integer power rule, Ex. 4.18, domain $\mathbb{R} \setminus \{0\}$): $f_2'(x) = -3x^{-4} = -\frac{3}{x^4}$ ($x \neq 0$).</li>
        <li><strong>$f_3(x) = e^x$</strong> (Exponential derivative, domain $\mathbb{R}$): $f_3'(x) = e^x$.</li>
        <li><strong>$f_4(x) = \log x$</strong> (Natural logarithm derivative, domain $(0, \infty)$): $f_4'(x) = \frac{1}{x}$ ($x > 0$).</li>
        <li><strong>$f_5(x) = \sin x$</strong> (Sine derivative, domain $\mathbb{R}$): $f_5'(x) = \cos x$.</li>
        <li><strong>$f_6(x) = \tan x = \frac{\sin x}{\cos x}$</strong> (Quotient rule / standard table, domain $\{x \in \mathbb{R} : \cos x \neq 0\}$): $f_6'(x) = \frac{\cos^2 x - (-\sin^2 x)}{\cos^2 x} = \frac{1}{\cos^2 x} = \sec^2 x$.</li>
        <li><strong>$f_7(x) = 4x^5 - 3x^{-2} + 7$</strong> (Linearity first, then power &amp; constant rules, domain $\mathbb{R} \setminus \{0\}$): $f_7'(x) = 4(5x^4) - 3(-2x^{-3}) + 0 = 20x^4 + 6x^{-3} = 20x^4 + \frac{6}{x^3}$ ($x \neq 0$).</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>$f_1(x) = x^7$</strong>（正整数幂法则，定义域 $\mathbb{R}$）：$f_1'(x) = 7x^6$。</li>
        <li><strong>$f_2(x) = x^{-3}$</strong>（负整数幂法则，例 4.18，定义域 $x \neq 0$）：$f_2'(x) = -3x^{-4} = -\frac{3}{x^4}\ (x \neq 0)$。</li>
        <li><strong>$f_3(x) = e^x$</strong>（自然指数导数，定义域 $\mathbb{R}$）：$f_3'(x) = e^x$。</li>
        <li><strong>$f_4(x) = \log x$</strong>（本课程自然对数导数，定义域 $x > 0$）：$f_4'(x) = \frac{1}{x}\ (x > 0)$。</li>
        <li><strong>$f_5(x) = \sin x$</strong>（正弦导数，定义域 $\mathbb{R}$）：$f_5'(x) = \cos x$。</li>
        <li><strong>$f_6(x) = \tan x = \frac{\sin x}{\cos x}$</strong>（商法则推导，定义域 $\cos x \neq 0$）：$f_6'(x) = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} = \sec^2 x$。</li>
        <li><strong>$f_7(x) = 4x^5 - 3x^{-2} + 7$</strong>（最外层线性法则 $\to$ 幂函数与常值法则，定义域 $x \neq 0$）：$f_7'(x) = 20x^4 - 3(-2x^{-3}) + 0 = 20x^4 + \frac{6}{x^3}\ (x \neq 0)$（注意负负得正 $+6x^{-3}$！）。</li>
      </ol>`,
      keyPointEn: String.raw`Watch the sign in $f_7$: $-3 \cdot (x^{-2})' = -3(-2x^{-3}) = +6x^{-3}$, and note $x = 0$ is excluded from $\operatorname{dom}(f_7)$ because of $x^{-2}$!`,
      keyPointZh: String.raw`$f_7$ 两个高频易错点：① $-3(-2x^{-3}) = +6x^{-3}$ 负负得正；② 因含 $x^{-2}$，必须注明 $x \neq 0$。`
    },
    {
      id: "mfc-lec-4-29b",
      sourceEn: "Lecture Notes Exercise 4.29 (Parts 8–15 — Single Product, Quotient, or Chain Rule, pp. 55–56 / PDF pp. 61–62)",
      sourceZh: "讲义习题 4.29（第 8–15 题 —— 单步乘积法则、商法则与两层链式法则全解，pp. 55–56 / PDF pp. 61–62）",
      questionEn: String.raw`<p>State which rule applies first and differentiate $f_8$ through $f_{15}$ from Exercise 4.29:</p>
      <p>8. $f_8(x) = x^2 e^x$ &emsp; 9. $f_9(x) = \frac{x^2 + 1}{x - 1}$ &emsp; 10. $f_{10}(x) = (3x + 1)^5$ &emsp; 11. $f_{11}(x) = e^{-2x}$<br/>
      12. $f_{12}(x) = \log(1 + x^2)$ &emsp; 13. $f_{13}(x) = (x^2 + 1)\sin x$ &emsp; 14. $f_{14}(x) = \frac{e^x}{1 + x^2}$ &emsp; 15. $f_{15}(x) = \sin(x^2)$.</p>`,
      questionZh: String.raw`<p>先判断最外层求导法则，再求讲义习题 4.29 第 8–15 题的导数：</p>
      <p>8. $f_8(x) = x^2 e^x$ &emsp; 9. $f_9(x) = \frac{x^2 + 1}{x - 1}$ &emsp; 10. $f_{10}(x) = (3x + 1)^5$ &emsp; 11. $f_{11}(x) = e^{-2x}$<br/>
      12. $f_{12}(x) = \log(1 + x^2)$ &emsp; 13. $f_{13}(x) = (x^2 + 1)\sin x$ &emsp; 14. $f_{14}(x) = \frac{e^x}{1 + x^2}$ &emsp; 15. $f_{15}(x) = \sin(x^2)$。</p>`,
      solutionEn: String.raw`<ol start="8">
        <li><strong>$f_8(x) = x^2 e^x$</strong> (Product rule, $\mathbb{R}$): $f_8'(x) = 2x e^x + x^2 e^x = x(x + 2)e^x$.</li>
        <li><strong>$f_9(x) = \frac{x^2 + 1}{x - 1}$</strong> (Quotient rule, $x \neq 1$): $f_9'(x) = \frac{2x(x - 1) - (x^2 + 1)(1)}{(x - 1)^2} = \frac{x^2 - 2x - 1}{(x - 1)^2}$.</li>
        <li><strong>$f_{10}(x) = (3x + 1)^5$</strong> (Chain rule: outer $u^5$, inner $3x + 1$, $\mathbb{R}$): $f_{10}'(x) = 5(3x + 1)^4 \cdot 3 = 15(3x + 1)^4$.</li>
        <li><strong>$f_{11}(x) = e^{-2x}$</strong> (Chain rule: outer $e^u$, inner $-2x$, $\mathbb{R}$): $f_{11}'(x) = e^{-2x} \cdot (-2) = -2e^{-2x}$.</li>
        <li><strong>$f_{12}(x) = \log(1 + x^2)$</strong> (Chain rule: outer $\log u$, inner $1 + x^2 > 0$ on $\mathbb{R}$): $f_{12}'(x) = \frac{1}{1 + x^2} \cdot 2x = \frac{2x}{1 + x^2}$.</li>
        <li><strong>$f_{13}(x) = (x^2 + 1)\sin x$</strong> (Product rule, $\mathbb{R}$): $f_{13}'(x) = 2x \sin x + (x^2 + 1)\cos x$.</li>
        <li><strong>$f_{14}(x) = \frac{e^x}{1 + x^2}$</strong> (Quotient rule, $\mathbb{R}$ since $1 + x^2 \ge 1 > 0$): $f_{14}'(x) = \frac{e^x(1 + x^2) - e^x(2x)}{(1 + x^2)^2} = \frac{e^x(x^2 - 2x + 1)}{(1 + x^2)^2} = \frac{(x - 1)^2 e^x}{(1 + x^2)^2}$.</li>
        <li><strong>$f_{15}(x) = \sin(x^2)$</strong> (Chain rule: outer $\sin u$, inner $x^2$, $\mathbb{R}$): $f_{15}'(x) = \cos(x^2) \cdot 2x = 2x \cos(x^2)$.</li>
      </ol>`,
      solutionZh: String.raw`<ol start="8">
        <li><strong>$f_8(x) = x^2 e^x$</strong>（乘积法则，$\mathbb{R}$）：$f_8'(x) = 2x e^x + x^2 e^x = x(x + 2)e^x$。</li>
        <li><strong>$f_9(x) = \frac{x^2 + 1}{x - 1}$</strong>（商法则，$x \neq 1$）：$f_9'(x) = \frac{2x(x - 1) - (x^2 + 1)(1)}{(x - 1)^2} = \frac{x^2 - 2x - 1}{(x - 1)^2}$。</li>
        <li><strong>$f_{10}(x) = (3x + 1)^5$</strong>（链式法则：外层 $u^5$，内层 $3x+1$）：$f_{10}'(x) = 5(3x + 1)^4 \cdot 3 = 15(3x + 1)^4$。</li>
        <li><strong>$f_{11}(x) = e^{-2x}$</strong>（链式法则：外层 $e^u$，内层 $-2x$）：$f_{11}'(x) = -2e^{-2x}$。</li>
        <li><strong>$f_{12}(x) = \log(1 + x^2)$</strong>（链式法则：因 $1+x^2 > 0$ 恒成立，定义域为 $\mathbb{R}$）：$f_{12}'(x) = \frac{2x}{1 + x^2}$。</li>
        <li><strong>$f_{13}(x) = (x^2 + 1)\sin x$</strong>（乘积法则，$\mathbb{R}$）：$f_{13}'(x) = 2x \sin x + (x^2 + 1)\cos x$。</li>
        <li><strong>$f_{14}(x) = \frac{e^x}{1 + x^2}$</strong>（商法则，$\mathbb{R}$）：$f_{14}'(x) = \frac{e^x(1 + x^2) - e^x(2x)}{(1 + x^2)^2} = \frac{(x - 1)^2 e^x}{(1 + x^2)^2}$。</li>
        <li><strong>$f_{15}(x) = \sin(x^2)$</strong>（链式法则：注意与 $(\sin x)^2$ 区分）：$f_{15}'(x) = 2x \cos(x^2)$。</li>
      </ol>`,
      keyPointEn: String.raw`Notice the bonus payoff of factoring $f_{14}'(x) = \frac{(x - 1)^2 e^x}{(1 + x^2)^2} \ge 0$: you can see immediately that $f_{14}$ is non-decreasing on $\mathbb{R}$ with a horizontal inflection at $x = 1$!`,
      keyPointZh: String.raw`求完 $f_{14}'(x)$ 提公因式 $e^x$ 化为 $\frac{(x-1)^2 e^x}{(1+x^2)^2} \ge 0$ 是良好的代数习惯，便于第 6 章直接判别导数符号。`
    },
    {
      id: "mfc-lec-4-29c",
      sourceEn: "Lecture Notes Exercise 4.29 (Parts 16–20 — Multi-Layer Mixed Product, Quotient & Nested Chain Rules, pp. 55–56 / PDF pp. 61–62)",
      sourceZh: "讲义习题 4.29（第 16–20 题 —— 多层混合乘积、商与三至四层链式法则压轴精解，pp. 55–56 / PDF pp. 61–62）",
      questionEn: String.raw`<p>Identify the exact rule-application order (outermost to innermost) and differentiate $f_{16}$ through $f_{20}$ from Exercise 4.29:</p>
      <p>16. $f_{16}(x) = (1 + x^2)^4 e^{-x}$ &emsp; 17. $f_{17}(x) = \frac{\log x}{x^2}$ &emsp; 18. $f_{18}(x) = \cos(\sin(2x))$<br/>
      19. $f_{19}(x) = x^2 e^{\sin(3x)}$ &emsp; 20. $f_{20}(x) = \dfrac{\log(1 + \sin^2(x^2))}{1 + x^3}$.</p>`,
      questionZh: String.raw`<p>明确写出从外到内的法则调用顺序与定义域，并求讲义习题 4.29 第 16–20 题的导函数：</p>
      <p>16. $f_{16}(x) = (1 + x^2)^4 e^{-x}$ &emsp; 17. $f_{17}(x) = \frac{\log x}{x^2}$ &emsp; 18. $f_{18}(x) = \cos(\sin(2x))$<br/>
      19. $f_{19}(x) = x^2 e^{\sin(3x)}$ &emsp; 20. $f_{20}(x) = \dfrac{\log(1 + \sin^2(x^2))}{1 + x^3}$。</p>`,
      solutionEn: String.raw`<ol start="16">
        <li><strong>$f_{16}(x) = (1 + x^2)^4 e^{-x}$ (Domain $\mathbb{R}$ — Product Rule first, then Chain Rule on both factors):</strong>
        $$f_{16}'(x) = \big[4(1 + x^2)^3(2x)\big]e^{-x} + (1 + x^2)^4(-e^{-x}) = (1 + x^2)^3(8x - 1 - x^2)e^{-x}.$$</li>
        <li><strong>$f_{17}(x) = \frac{\log x}{x^2}$ (Domain $(0, \infty)$ — Quotient Rule):</strong>
        $$f_{17}'(x) = \frac{\frac{1}{x} \cdot x^2 - (\log x)(2x)}{x^4} = \frac{x - 2x\log x}{x^4} = \frac{1 - 2\log x}{x^3} \quad (x > 0).$$</li>
        <li><strong>$f_{18}(x) = \cos(\sin(2x))$ (Domain $\mathbb{R}$ — Three-layer Chain Rule: $\cos \to \sin \to 2x$):</strong>
        $$f_{18}'(x) = -\sin\big(\sin(2x)\big) \cdot \cos(2x) \cdot 2 = -2\cos(2x)\sin\big(\sin(2x)\big).$$</li>
        <li><strong>$f_{19}(x) = x^2 e^{\sin(3x)}$ (Domain $\mathbb{R}$ — Product Rule first, then three-layer Chain Rule $e^u \to \sin v \to 3x$):</strong>
        $$f_{19}'(x) = 2x e^{\sin(3x)} + x^2\big(e^{\sin(3x)} \cdot \cos(3x) \cdot 3\big) = x\big(2 + 3x\cos(3x)\big)e^{\sin(3x)}.$$</li>
        <li><strong>$f_{20}(x) = \frac{\log(1 + \sin^2(x^2))}{1 + x^3}$ (Domain $\mathbb{R} \setminus \{-1\}$ since $1 + x^3 = 0 \iff x = -1$ and $1 + \sin^2(x^2) \ge 1 > 0$):</strong>
          <ul>
            <li><em>Order:</em> Quotient Rule first; for the numerator $N(x) = \log(1 + [\sin(x^2)]^2)$, apply four-layer Chain Rule ($\log u \to 1 + v^2 \to \sin w \to x^2$):
            $$N'(x) = \frac{1}{1 + \sin^2(x^2)} \cdot 2\sin(x^2) \cdot \cos(x^2) \cdot 2x = \frac{4x\sin(x^2)\cos(x^2)}{1 + \sin^2(x^2)}.$$</li>
            <li><em>Assemble Quotient Rule ($x \neq -1$):</em>
            $$f_{20}'(x) = \frac{\dfrac{4x\sin(x^2)\cos(x^2)}{1 + \sin^2(x^2)}(1 + x^3) - 3x^2 \log\big(1 + \sin^2(x^2)\big)}{(1 + x^3)^2}.$$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<ol start="16">
        <li><strong>$f_{16}(x) = (1 + x^2)^4 e^{-x}$（定义域 $\mathbb{R}$ —— 最外层乘积法则 $\to$ 两侧各自套链式法则）：</strong>
        $$f_{16}'(x) = \big[4(1 + x^2)^3 \cdot 2x\big]e^{-x} + (1 + x^2)^4\big(-e^{-x}\big) = (1 + x^2)^3(-x^2 + 8x - 1)e^{-x}.$$</li>
        <li><strong>$f_{17}(x) = \frac{\log x}{x^2}$（定义域 $(0, \infty)$ —— 商法则）：</strong>
        $$f_{17}'(x) = \frac{\frac{1}{x}\cdot x^2 - (\log x)(2x)}{x^4} = \frac{1 - 2\log x}{x^3} \quad (x > 0).$$</li>
        <li><strong>$f_{18}(x) = \cos(\sin(2x))$（定义域 $\mathbb{R}$ —— 三层链式法则：$\cos \to \sin \to 2x$）：</strong>
        $$f_{18}'(x) = -\sin\big(\sin(2x)\big) \cdot \cos(2x) \cdot 2 = -2\cos(2x)\sin\big(\sin(2x)\big).$$</li>
        <li><strong>$f_{19}(x) = x^2 e^{\sin(3x)}$（定义域 $\mathbb{R}$ —— 最外层乘积法则 $\to$ 第二因子三层链式法则 $e^u \to \sin v \to 3x$）：</strong>
        $$f_{19}'(x) = 2x e^{\sin(3x)} + x^2\big(e^{\sin(3x)}\cos(3x)\cdot 3\big) = x\big(2 + 3x\cos(3x)\big)e^{\sin(3x)}.$$</li>
        <li><strong>$f_{20}(x) = \frac{\log(1 + \sin^2(x^2))}{1 + x^3}$（定义域 $\mathbb{R}\setminus\{-1\}$，因 $1+\sin^2(x^2) \ge 1 > 0$ 而 $1+x^3=0 \iff x=-1$）：</strong>
          <ul>
            <li><strong>法则顺序：</strong> 最外层为<strong>商法则</strong>；单独先算分子 $N(x) = \log\big(1 + [\sin(x^2)]^2\big)$ 的四层链式求导（$\log u \to 1 + v^2 \to \sin w \to x^2$）：
            $$N'(x) = \frac{1}{1 + \sin^2(x^2)} \cdot 2\sin(x^2) \cdot \cos(x^2) \cdot 2x = \frac{4x\sin(x^2)\cos(x^2)}{1 + \sin^2(x^2)}.$$</li>
            <li><strong>代回商法则总装（$x \neq -1$）：</strong>
            $$f_{20}'(x) = \frac{\dfrac{4x\sin(x^2)\cos(x^2)}{1 + \sin^2(x^2)}(1 + x^3) - 3x^2 \log\big(1 + \sin^2(x^2)\big)}{(1 + x^3)^2}.$$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`In $f_{20}$, rewriting $\sin^2(x^2)$ explicitly as $\big[\sin(x^2)\big]^2$ prevents confusing the squaring layer $v^2$ with the inner argument $x^2$!`,
      keyPointZh: String.raw`处理 $f_{20}$ 这类多层复合题的防错技巧：① 先把 $\sin^2(x^2)$ 显式改写为 $\big[\sin(x^2)\big]^2$ 看清四层复合结构；② 像例 6.15 那样把分子导数 $N'(x)$ 拎出来单独算清再代回商法则。`
    },
    {
      id: "mfc-lec-4-30",
      sourceEn: "Lecture Notes Exercise 4.30 (Deriving the Power Rules, p. 56 / PDF p. 62)",
      sourceZh: "讲义习题 4.30（三步推导幂函数求导法则：正整数幂、负整数幂与一般实数幂，p. 56 / PDF p. 62）",
      questionEn: String.raw`<p>In parts 1 and 2, begin with the definition of the derivative. Do not use the product, quotient or chain rule, or assume the general power rule.</p>
      <ol>
        <li>Let $n$ be a positive integer. Prove that the derivative of $x^n$ at any $a \in \mathbb{R}$ is $na^{n-1}$. You may use the Binomial Theorem or the factorisation of $b^n - a^n$.</li>
        <li>Let $n$ be a positive integer. Prove that the derivative of $x^{-n}$ at any $a \neq 0$ is $-na^{-n-1}$. <em>Hint:</em> combine the fractions in $(a + h)^{-n} - a^{-n}$, then use the difference quotient for the positive integer power.</li>
        <li>Let $r \in \mathbb{R} \setminus \{0\}$ be fixed. Prove that the derivative of $x^r$ at any $a > 0$ is $ra^{r-1}$. <em>Hint:</em> write $x^r = \exp(r \log x)$. Apply the chain rule using the known derivatives of $\exp$ and $\log$.</li>
      </ol>`,
      questionZh: String.raw`<p>在第 1 问和第 2 问中，请从导数的定义出发进行证明，不得使用乘积法则、商法则或链式法则，也不得预设一般幂函数求导公式。</p>
      <ol>
        <li>设 $n$ 为正整数。证明 $x^n$ 在任意 $a \in \mathbb{R}$ 处的导数为 $na^{n-1}$（可使用二项式定理或 $b^n - a^n$ 的因式分解公式）。</li>
        <li>设 $n$ 为正整数。证明 $x^{-n}$ 在任意 $a \neq 0$ 处的导数为 $-na^{-n-1}$。<em>提示：</em>先对 $(a + h)^{-n} - a^{-n}$ 通分合并分式，再利用正整数次幂的差商结果。</li>
        <li>设常数 $r \in \mathbb{R} \setminus \{0\}$。证明 $x^r$ 在任意 $a > 0$ 处的导数为 $ra^{r-1}$。<em>提示：</em>将 $x^r$ 改写为 $\exp(r \log x)$，利用已知的 $\exp$ 与 $\log$ 导数公式及链式法则证明。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Build the power rule in three logical stages—algebraic cancellation of $h$ for $n \in \mathbb{Z}_+$, common-denominator reduction to Part 1 for $-n$, and exponential-logarithmic rewriting $\exp(r\log x)$ with the Chain Rule for general $r \in \mathbb{R}\setminus\{0\}$.</p>
      <ol>
        <li><strong>Part 1 — Positive integer power $f(x) = x^n$ ($n \in \mathbb{Z}_+$, $a \in \mathbb{R}$):</strong>
          <ul>
            <li><em>Boundary case $n = 1$:</em> For all $h \neq 0$, $\frac{(a+h)^1 - a^1}{h} = \frac{h}{h} = 1 = 1 \cdot a^{0}$ (using the standard convention $a^0 = 1$ for all $a \in \mathbb{R}$, including $a = 0$).</li>
            <li><em>General $n \in \mathbb{Z}_+$ via factorisation (or Binomial Theorem):</em> Using $b^n - a^n = (b - a)\sum_{k=0}^{n-1} b^{n-1-k} a^k$ with $b = a + h$ ($h \neq 0$), the factor $b - a = h$ cancels cleanly:
            $$\frac{(a + h)^n - a^n}{h} = \sum_{k=0}^{n-1} (a + h)^{n-1-k} a^k.$$
            <em>(Equivalently, by the Binomial Theorem for $n \ge 2$, $\frac{(a+h)^n - a^n}{h} = n a^{n-1} + h \sum_{j=2}^n \binom{n}{j} a^{n-j} h^{j-2}$.)</em></li>
            <li><em>Limit as $h \to 0$:</em> The right-hand side is a polynomial in $h$. By Proposition 3.12 (direct substitution for polynomials), letting $h \to 0$ sends each of the $n$ summands to $a^{n-1-k}a^k = a^{n-1}$, so
            $$f'(a) = \lim_{h\to 0}\frac{(a + h)^n - a^n}{h} = \sum_{k=0}^{n-1} a^{n-1} = n a^{n-1}.$$</li>
          </ul>
        </li>
        <li><strong>Part 2 — Negative integer power $g(x) = x^{-n}$ ($n \in \mathbb{Z}_+$, $a \neq 0$):</strong>
          <ul>
            <li><em>Punctured neighbourhood where $a + h \neq 0$:</em> Since $a \neq 0$, $|a| > 0$. For all $h$ satisfying $0 < |h| < |a|$, the reverse triangle inequality gives $|a + h| \ge |a| - |h| > 0$, so $a + h \neq 0$ and $(a + h)^{-n}$ is well-defined.</li>
            <li><em>Common-denominator reduction to Part 1:</em> For $0 < |h| < |a|$, combine the fractions without using differentiation rules:
            $$\frac{(a + h)^{-n} - a^{-n}}{h} = \frac{\dfrac{1}{(a + h)^n} - \dfrac{1}{a^n}}{h} = \frac{a^n - (a + h)^n}{h (a + h)^n a^n} = -\frac{(a + h)^n - a^n}{h} \cdot \frac{1}{(a + h)^n a^n}.$$</li>
            <li><em>Applying limit laws (Theorem 3.11 &amp; Proposition 3.12):</em> As $h \to 0$, Part 1 gives $\frac{(a+h)^n - a^n}{h} \to n a^{n-1}$, while polynomial continuity gives $(a + h)^n a^n \to a^n \cdot a^n = a^{2n} \neq 0$ (since $a \neq 0$). By the Quotient and Product Laws for function limits (Theorem 3.11),
            $$g'(a) = -n a^{n-1} \cdot \frac{1}{a^{2n}} = -n a^{-n-1}.$$</li>
          </ul>
        </li>
        <li><strong>Part 3 — General real power $p(x) = x^r$ ($r \in \mathbb{R}\setminus\{0\}$, $a > 0$):</strong>
          <ul>
            <li><em>Exponential-logarithmic representation:</em> On the open interval $(0, \infty)$, $x^r = \exp(r \log x) = (v \circ u)(x)$, where $u : (0, \infty) \to \mathbb{R}$ is $u(x) = r \log x$ and $v : \mathbb{R} \to \mathbb{R}$ is $v(y) = \exp(y)$.</li>
            <li><em>Differentiability of inner and outer maps:</em> Since $(\log x)' = \frac{1}{x}$ on $(0, \infty)$ and $r$ is constant, Linearity (Theorem 4.13) shows $u$ is differentiable at $a > 0$ with $u'(a) = \frac{r}{a}$. Moreover, $v(y) = \exp(y)$ is differentiable everywhere on $\mathbb{R}$ with $v'(y) = \exp(y)$ (Theorem 4.12).</li>
            <li><em>Applying the Chain Rule (Theorem 4.21):</em> At any $a > 0$,
            $$p'(a) = v'\big(u(a)\big) \cdot u'(a) = \exp(r \log a) \cdot \frac{r}{a} = a^r \cdot r a^{-1} = r a^{r-1}. \quad \square$$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 按讲义逻辑分三阶递进建立幂求导公式——正整数幂靠代数因式分解（或二项展开）消去零因子 $h$；负整数幂靠通分转化为正整数幂差商与极限商法则；一般非零实数幂在 $x > 0$ 上用恒等式 $x^r = \exp(r\log x)$ 配合链式法则一步贯通。</p>
      <ol>
        <li><strong>第 1 问 —— 正整数幂 $f(x) = x^n$（$n \in \mathbb{Z}_+$，任意 $a \in \mathbb{R}$）：</strong>
          <ul>
            <li><em>边界情形 $n = 1$ 核验：</em> 对一切 $h \neq 0$，$\frac{(a+h)^1 - a^1}{h} = \frac{h}{h} = 1 = 1\cdot a^0$（按零次幂标准约定，对包含 $a = 0$ 在内的一切实数 $a^0 = 1$）。</li>
            <li><em>一般正整数 $n \in \mathbb{Z}_+$ 的代数消元：</em> 对 $h \neq 0$，令 $b = a + h$ 代入因式分解恒等式 $b^n - a^n = (b - a)\sum_{k=0}^{n-1} b^{n-1-k} a^k$，约去非零因子 $b - a = h$ 得：
            $$\frac{(a + h)^n - a^n}{h} = \sum_{k=0}^{n-1} (a + h)^{n-1-k} a^k.$$
            <em>（等价写法：对 $n \ge 2$ 用二项式定理展开，得 $\frac{(a+h)^n - a^n}{h} = na^{n-1} + h\sum_{j=2}^n \binom{n}{j}a^{n-j}h^{j-2}$。）</em></li>
            <li><em>令 $h \to 0$ 取极限（命题 3.12）：</em> 上式右端是关于 $h$ 的多项式。当 $h \to 0$ 时，求和号中共 $n$ 项每一项都趋于 $a^{n-1-k}a^k = a^{n-1}$，故
            $$f'(a) = \lim_{h\to 0}\frac{(a + h)^n - a^n}{h} = \sum_{k=0}^{n-1} a^{n-1} = n a^{n-1}.$$</li>
          </ul>
        </li>
        <li><strong>第 2 问 —— 负整数幂 $g(x) = x^{-n}$（$n \in \mathbb{Z}_+$，任意 $a \neq 0$）：</strong>
          <ul>
            <li><em>确定使 $a + h \neq 0$ 的去心邻域：</em> 因 $a \neq 0$，故 $|a| > 0$。当 $0 < |h| < |a|$ 时，由反向三角不等式 $|a + h| \ge |a| - |h| > 0$ 知 $a + h \neq 0$，$(a+h)^{-n}$ 良定义。</li>
            <li><em>通分拆出正整数幂差商（不使用任何求导法则）：</em> 在 $0 < |h| < |a|$ 上通分变形：
            $$\frac{(a + h)^{-n} - a^{-n}}{h} = \frac{\dfrac{1}{(a + h)^n} - \dfrac{1}{a^n}}{h} = \frac{a^n - (a + h)^n}{h (a + h)^n a^n} = -\frac{(a + h)^n - a^n}{h} \cdot \frac{1}{(a + h)^n a^n}.$$</li>
            <li><em>调用函数极限四则法则（定理 3.11 与命题 3.12）：</em> 当 $h \to 0$ 时，由第 1 问知第一因子趋于 $na^{n-1}$；由多项式连续性知分母 $(a+h)^n a^n \to a^n \cdot a^n = a^{2n} \neq 0$（因 $a \neq 0$）。故由极限商法则与乘法法则得：
            $$g'(a) = -n a^{n-1} \cdot \frac{1}{a^{2n}} = -n a^{-n-1}.$$</li>
          </ul>
        </li>
        <li><strong>第 3 问 —— 一般非零实数幂 $p(x) = x^r$（$r \in \mathbb{R}\setminus\{0\}$，任意 $a > 0$）：</strong>
          <ul>
            <li><em>指对恒等改写：</em> 在开区间 $(0, \infty)$ 上，按实数幂定义有 $x^r = \exp(r \log x) = (v \circ u)(x)$，其中内层 $u(x) = r\log x$（定义域 $(0, \infty)$），外层 $v(y) = \exp(y)$（定义域 $\mathbb{R}$）。</li>
            <li><em>核验内外层可导性：</em> 由 $(\log x)' = \frac{1}{x}$ 及求导线性性（定理 4.13），$u$ 在 $a > 0$ 处可导且 $u'(a) = \frac{r}{a}$；外层 $v(y) = \exp(y)$ 在 $\mathbb{R}$ 上处处可导且 $v'(y) = \exp(y)$（定理 4.12）。</li>
            <li><em>应用链式法则（定理 4.21）：</em> 在任意 $a > 0$ 处，
            $$p'(a) = v'\big(u(a)\big) \cdot u'(a) = \exp(r \log a) \cdot \frac{r}{a} = a^r \cdot r a^{-1} = r a^{r-1}. \quad \square$$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`In Part 2, explicitly restricting to $0 < |h| < |a|$ guarantees $a + h \neq 0$ before clearing denominators; notice also why Part 3 restricts to $a > 0$ (irrational powers $x^r = \exp(r\log x)$ are defined via $\log x$, whereas integer powers in Parts 1–2 work on $\mathbb{R}$ or $\mathbb{R}\setminus\{0\}$).`,
      keyPointZh: String.raw`第 2 问先限定 $0 < |h| < |a|$ 以保证分母 $a + h \neq 0$ 是满分严谨细节；同时对比三问定义域：整数幂适用于 $\mathbb{R}$ 或 $\mathbb{R}\setminus\{0\}$，而一般无理数幂 $x^r = \exp(r\log x)$ 依赖 $\log x$，故第 3 问自然限定在 $a > 0$ 上。`
    },
    {
      id: "mfc-lec-4-31",
      sourceEn: "Lecture Notes Exercise 4.31 (Proving the Chain Rule, p. 56 / PDF p. 62)",
      sourceZh: "讲义习题 4.31（修复朴素差商除零漏洞：用连续辅助商函数 Q(y) 严格证明链式法则，p. 56 / PDF p. 62）",
      questionEn: String.raw`<p>Let $u : I \to J$ and $v : J \to \mathbb{R}$, where $I$ and $J$ are open intervals. Suppose that $u$ is differentiable at $a \in I$ and that $v$ is differentiable at $b := u(a)$. We want to prove the chain rule</p>
      $$(v \circ u)'(a) = v'(u(a))u'(a).$$
      <p>A proposed proof uses the following decomposition:</p>
      $$\frac{v(u(a + h)) - v(u(a))}{h} = \frac{v(u(a + h)) - v(u(a))}{u(a + h) - u(a)} \frac{u(a + h) - u(a)}{h}.$$
      <ol>
        <li>Explain why the right-hand side need not be defined when $h \neq 0$.</li>
        <li>Define $Q : J \to \mathbb{R}$ by
        $$Q(y) = \begin{cases} \dfrac{v(y) - v(b)}{y - b}, & y \neq b, \\[6pt] v'(b), & y = b. \end{cases}$$
        Use $Q$ to replace the first factor on the right-hand side and complete the proof.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $u : I \to J$ 且 $v : J \to \mathbb{R}$，其中 $I$ 与 $J$ 为开区间。假设 $u$ 在点 $a \in I$ 处可导，$v$ 在点 $b := u(a)$ 处可导。我们要证明链式法则：</p>
      $$(v \circ u)'(a) = v'(u(a))u'(a).$$
      <p>一种朴素的证明思路试图使用如下差商分解：</p>
      $$\frac{v(u(a + h)) - v(u(a))}{h} = \frac{v(u(a + h)) - v(u(a))}{u(a + h) - u(a)} \frac{u(a + h) - u(a)}{h}.$$
      <ol>
        <li>解释为什么当 $h \neq 0$ 时，上式右端未必有定义。</li>
        <li>定义辅助函数 $Q : J \to \mathbb{R}$ 为
        $$Q(y) = \begin{cases} \dfrac{v(y) - v(b)}{y - b}, & y \neq b, \\[6pt] v'(b), & y = b. \end{cases}$$
        用 $Q$ 替换上式右端的第一个因子，并完成链式法则的严格证明。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Filling the removable singularity of the difference quotient $\frac{v(y)-v(b)}{y-b}$ at $y = b$ with the value $v'(b)$ creates a function $Q(y)$ continuous at $b$ that satisfies $v(y) - v(b) = Q(y)(y - b)$ for <em>every</em> $y \in J$—eliminating division by zero completely.</p>
      <ol>
        <li><strong>Part 1 — Why the naive right-hand side can fail for $h \neq 0$:</strong>
          <ul>
            <li>Even when $h \neq 0$, we can still have $u(a + h) = u(a)$, which makes the denominator $u(a + h) - u(a) = 0$ in the first factor $\frac{v(u(a+h)) - v(u(a))}{u(a+h) - u(a)}$ (division by zero!).</li>
            <li>Worse still, one <strong>cannot</strong> always avoid this by shrinking $|h| < \delta$:
              <ul>
                <li><em>Constant inner function:</em> If $u(x) = c$ is constant on $I$, then $u(a + h) - u(a) = 0$ for <em>every</em> $h$.</li>
                <li><em>Oscillating differentiable inner function:</em> Define $u(x) = x^2 \sin(1/x)$ for $x \neq 0$ and $u(0) = 0$ (which is differentiable at $a = 0$ with $u'(0) = 0$ by Exercise 4.32). Every punctured neighbourhood $(-\delta, \delta) \setminus \{0\}$ contains infinitely many points $h_k = \frac{1}{k\pi}$ ($k \in \mathbb{Z}\setminus\{0\}$) where $u(h_k) = 0 = u(0)$!</li>
              </ul>
            </li>
          </ul>
        </li>
        <li><strong>Part 2 — Rigorous proof of the Chain Rule using $Q$:</strong>
          <ol>
            <li><strong>Step 1 (Universal algebraic identity on $J$):</strong> We check that $v(y) - v(b) = Q(y)(y - b)$ holds for <em>all</em> $y \in J$:
              <ul>
                <li>If $y \neq b$, then $Q(y)(y - b) = \frac{v(y) - v(b)}{y - b}(y - b) = v(y) - v(b)$.</li>
                <li>If $y = b$, both sides equal $0$, since $v(b) - v(b) = 0$ and $Q(b)(b - b) = v'(b) \cdot 0 = 0$.</li>
              </ul>
            </li>
            <li><strong>Step 2 (Exact difference-quotient decomposition for all $h \neq 0$):</strong> Since $I$ is open and $a \in I$, for all sufficiently small $h \neq 0$ we have $a + h \in I$ and hence $y := u(a + h) \in J$. Substituting $y = u(a + h)$ and $b = u(a)$ into Step 1 and dividing by $h \neq 0$ yields
            $$\frac{v(u(a + h)) - v(u(a))}{h} = Q\big(u(a + h)\big) \cdot \frac{u(a + h) - u(a)}{h},$$
            valid for <em>every</em> $h \neq 0$ with $a + h \in I$ (whether $u(a + h) = u(a)$ or not!).</li>
            <li><strong>Step 3 (Continuity of $Q$ at $b$ and of $u$ at $a$):</strong> Because $v$ is differentiable at $b \in J$, Definition 4.2 gives $\lim_{y\to b} Q(y) = \lim_{y\to b}\frac{v(y) - v(b)}{y - b} = v'(b) = Q(b)$, so $Q$ is continuous at $b$ (Proposition 3.18). Because $u$ is differentiable at $a$, Theorem 4.7 implies $u$ is continuous at $a$, i.e., $\lim_{h\to 0} u(a + h) = u(a) = b$. By continuity of compositions / passing limits through a continuous function (Theorem 3.24 / Proposition 3.39),
            $$\lim_{h\to 0} Q\big(u(a + h)\big) = Q(b) = v'(b) = v'(u(a)).$$</li>
            <li><strong>Step 4 (Passing to the limit as $h \to 0$):</strong> Since $\lim_{h\to 0}\frac{u(a + h) - u(a)}{h} = u'(a)$ also exists in $\mathbb{R}$, the Product Law for function limits (Theorem 3.11) gives
            $$(v \circ u)'(a) = \lim_{h\to 0}\frac{v(u(a + h)) - v(u(a))}{h} = \left(\lim_{h\to 0} Q(u(a + h))\right)\left(\lim_{h\to 0}\frac{u(a + h) - u(a)}{h}\right) = v'(u(a))u'(a). \quad \square$$</li>
          </ol>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 把外层差商 $\frac{v(y)-v(b)}{y-b}$ 在 $y = b$ 处的可去奇点补定义为导数值 $v'(b)$，得到在 $b$ 处连续的分段函数 $Q(y)$，使乘积恒等式 $v(y) - v(b) = Q(y)(y - b)$ 对<strong>一切</strong> $y \in J$ 无条件成立，从根本上绕开除零障碍。</p>
      <ol>
        <li><strong>第 1 问 —— 为何朴素分解在 $h \neq 0$ 时未必有意义：</strong>
          <ul>
            <li>即便 $h \neq 0$，内层函数仍可能出现 $u(a + h) = u(a)$，导致右端第一因子的分母 $u(a + h) - u(a) = 0$（除以零无定义）。</li>
            <li>更关键的是，这一缺陷<strong>无法靠“把 $|h| < \delta$ 取充分小”来修补</strong>：
              <ul>
                <li><em>常值内层反例：</em> 若 $u(x) \equiv c$ 为常值函数，则对一切 $h$ 恒有 $u(a + h) - u(a) = 0$；</li>
                <li><em>无穷振荡可导内层反例：</em> 取 $u(x) = x^2\sin(1/x)\ (x\neq 0),\ u(0)=0$（见习题 4.32，它在 $a = 0$ 处可导且 $u'(0) = 0$）。在 $0$ 的<strong>任何</strong>去心邻域 $(-\delta, \delta)\setminus\{0\}$ 内，都存在无穷多个零点 $h_k = \frac{1}{k\pi}\ (k \in \mathbb{Z}\setminus\{0\})$ 使得 $u(h_k) - u(0) = 0$！</li>
              </ul>
            </li>
          </ul>
        </li>
        <li><strong>第 2 问 —— 利用辅助商函数 $Q(y)$ 完成链式法则严谨证明：</strong>
          <ol>
            <li><strong>第一步（验证全区间恒等式 $v(y) - v(b) = Q(y)(y - b)$）：</strong> 对任意 $y \in J$ 分两种情形检验：
              <ul>
                <li>当 $y \neq b$ 时，$Q(y)(y - b) = \frac{v(y) - v(b)}{y - b}\cdot(y - b) = v(y) - v(b)$；</li>
                <li>当 $y = b$ 时，左端为 $v(b) - v(b) = 0$，右端为 $Q(b)(b - b) = v'(b)\cdot 0 = 0$，等式同样精确成立！</li>
              </ul>
            </li>
            <li><strong>第二步（代入 $y = u(a + h)$ 化复合差商）：</strong> 因 $I$ 为开区间且 $a \in I$，对充分小的 $h \neq 0$ 有 $a + h \in I$ 且 $y := u(a + h) \in J$。将 $y = u(a + h),\ b = u(a)$ 代入第一步恒等式并同除以 $h \neq 0$，得对一切满足 $a + h \in I$ 的 $h \neq 0$ 恒成立的等式：
            $$\frac{v(u(a + h)) - v(u(a))}{h} = Q\big(u(a + h)\big) \cdot \frac{u(a + h) - u(a)}{h}$$
            （无论 $u(a + h)$ 是否等于 $u(a)$，全程绝无除以零！）。</li>
            <li><strong>第三步（证明 $Q$ 在 $b$ 处连续并穿入极限）：</strong> 因 $v$ 在开区间内点 $b \in J$ 可导，由导数定义 4.2 知 $\lim_{y\to b} Q(y) = \lim_{y\to b}\frac{v(y)-v(b)}{y-b} = v'(b) = Q(b)$，故由命题 3.18 知 $Q$ 在点 $b$ 处连续。又因 $u$ 在 $a$ 处可导，由定理 4.7（可导必连续）知 $\lim_{h\to 0} u(a + h) = u(a) = b$。再由连续函数穿极限原理（命题 3.39 / 定理 3.24）得：
            $$\lim_{h\to 0} Q\big(u(a + h)\big) = Q(b) = v'(b) = v'(u(a)).$$</li>
            <li><strong>第四步（应用极限乘法法则收尾）：</strong> 结合 $\lim_{h\to 0}\frac{u(a+h)-u(a)}{h} = u'(a)$，对第二步恒等式两边令 $h \to 0$ 并调用函数极限乘法法则（定理 3.11），立得
            $$(v \circ u)'(a) = v'(u(a))u'(a). \quad \square$$</li>
          </ol>
        </li>
      </ol>`,
      keyPointEn: String.raw`Compare $Q(y)$ here with $E(y) = Q(y) - v'(b)$ in the Section 4.5 proof box: both encode Carathéodory's idea—turn division by $y - b$ into multiplication by a function continuous at $b$, then invoke Theorem 4.7 ($u$ differentiable $\implies u$ continuous)!`,
      keyPointZh: String.raw`本题的连续差商函数 $Q(y)$ 与 4.5 节定理证明框中的余项函数 $E(y) = Q(y) - v'(b)$ 本质完全相通：核心都是把有除零风险的商改写为“在 $b$ 点连续的函数乘 $(y - b)$”，再靠定理 4.7（$u$ 可导必连续）严丝合缝走完极限乘法法则。`
    },
    {
      id: "mfc-lec-4-32",
      sourceEn: "Lecture Notes Exercise 4.32 (An Oscillating Derivative, p. 57 / PDF p. 63)",
      sourceZh: "讲义习题 4.32（振荡导函数经典反例：处处可导但导函数在 0 处不连续，p. 57 / PDF p. 63）",
      questionEn: String.raw`<p>Define $f : \mathbb{R} \to \mathbb{R}$ by</p>
      $$f(x) = \begin{cases} x^2 \sin(1/x), & x \neq 0, \\ 0, & x = 0. \end{cases}$$
      <ol>
        <li>Use the definition of the derivative and the Squeeze Theorem to prove that $f$ is differentiable at $0$, and find $f'(0)$.</li>
        <li>Calculate $f'(x)$ for $x \neq 0$.</li>
        <li>Is $f'$ continuous at $0$? Justify your answer.</li>
      </ol>`,
      questionZh: String.raw`<p>定义函数 $f : \mathbb{R} \to \mathbb{R}$ 为</p>
      $$f(x) = \begin{cases} x^2 \sin(1/x), & x \neq 0, \\ 0, & x = 0. \end{cases}$$
      <ol>
        <li>利用导数的定义与夹逼定理证明 $f$ 在 $0$ 处可导，并求出 $f'(0)$。</li>
        <li>计算当 $x \neq 0$ 时的导数 $f'(x)$。</li>
        <li>导函数 $f'$ 在 $0$ 处连续吗？请严格说明理由。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> At $x = 0$, the quadratic envelope $x^2$ crushes the difference quotient to $h\sin(1/h) \to 0$; for $x \neq 0$, differentiating $1/x$ produces an extra $1/x^2$ factor that cancels $x^2$ and leaves $-\cos(1/x)$ oscillating wildly near $0$.</p>
      <ol>
        <li><strong>Part 1 — Differentiability at $0$ via Definition 4.2 &amp; Squeeze:</strong>
          <ul>
            <li>For any $h \neq 0$, form the difference quotient at $a = 0$:
            $$\frac{f(0 + h) - f(0)}{h} = \frac{h^2 \sin(1/h) - 0}{h} = h \sin\!\left(\frac{1}{h}\right).$$</li>
            <li>Since $|\sin(1/h)| \le 1$ for all $h \neq 0$, multiplying by $|h| > 0$ gives $\left|h \sin(1/h)\right| = |h|\left|\sin(1/h)\right| \le |h|$, i.e.,
            $$-|h| \le h \sin\!\left(\frac{1}{h}\right) \le |h| \qquad (\forall h \neq 0).$$
            <em>(Caution: Never write $-h \le h\sin(1/h) \le h$, which is false when $h < 0$!)</em></li>
            <li>Because $\lim_{h\to 0}(-|h|) = 0$ and $\lim_{h\to 0}|h| = 0$, the Squeeze Theorem for function limits yields $\lim_{h\to 0} h\sin(1/h) = 0$. Hence $f$ is differentiable at $0$ and $f'(0) = 0$.</li>
          </ul>
        </li>
        <li><strong>Part 2 — Derivative $f'(x)$ for $x \neq 0$:</strong>
          <p>On the open set $\mathbb{R} \setminus \{0\}$, $f(x) = x^2 \sin(x^{-1})$ is a product of differentiable functions. Applying the Product Rule (Theorem 4.15) and then the Chain Rule (Theorem 4.21) with $(x^{-1})' = -x^{-2}$ gives, for every $x \neq 0$,</p>
          $$f'(x) = 2x \sin\!\left(\frac{1}{x}\right) + x^2 \cdot \cos\!\left(\frac{1}{x}\right) \cdot \left(-\frac{1}{x^2}\right) = 2x \sin\!\left(\frac{1}{x}\right) - \cos\!\left(\frac{1}{x}\right).$$
        </li>
        <li><strong>Part 3 — Discontinuity of $f'$ at $0$:</strong>
          <ul>
            <li><strong>Answer:</strong> $f'$ is <strong>not</strong> continuous at $0$.</li>
            <li><strong>Sequential proof (Theorem 3.21):</strong> Define the sequence $x_n = \frac{1}{2\pi n}$ for $n \in \mathbb{Z}_+$. Then $x_n \neq 0$ for every $n \in \mathbb{Z}_+$ and $\lim_{n\to\infty} x_n = 0$. Substituting $x_n$ into the Part 2 formula gives
            $$f'(x_n) = \frac{2}{2\pi n}\sin(2\pi n) - \cos(2\pi n) = 0 - 1 = -1 \qquad (\forall n \in \mathbb{Z}_+),$$
            so $\lim_{n\to\infty} f'(x_n) = -1 \neq 0 = f'(0)$ <em>(and along $y_n = \frac{1}{(2n+1)\pi} \to 0$, $f'(y_n) = +1$, so $\lim_{x\to 0} f'(x)$ does not exist at all)</em>.</li>
            <li>By the Sequential Characterisation of Continuity (Theorem 3.21), $f'$ is discontinuous at $0$. This is the canonical counterexample showing that <strong>differentiability everywhere on $\mathbb{R}$ does NOT imply continuity of $f'$</strong> (i.e. differentiable $\not\implies C^1$). $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在 $x = 0$ 处严格回归差商定义，靠二次包络降阶后的 $h\sin(1/h)$ 绝对值夹逼得 $f'(0) = 0$；而在 $x \neq 0$ 处对 $1/x$ 求导会多吐出一个 $-1/x^2$ 恰好抵消 $x^2$，留下无阻尼振荡项 $-\cos(1/x)$ 破坏导函数在 $0$ 处的连续性。</p>
      <ol>
        <li><strong>第 1 问 —— 用导数定义与夹逼定理证 $f'(0) = 0$：</strong>
          <ul>
            <li>对任意 $h \neq 0$，写出 $f$ 在 $0$ 处的差商并约去一个 $h$：
            $$\frac{f(0 + h) - f(0)}{h} = \frac{h^2 \sin(1/h) - 0}{h} = h \sin\!\left(\frac{1}{h}\right).$$</li>
            <li>因对一切 $h \neq 0$ 恒有 $|\sin(1/h)| \le 1$，两边同乘 $|h| > 0$ 得 $|h\sin(1/h)| \le |h|$，即双侧不等式：
            $$-|h| \le h \sin\!\left(\frac{1}{h}\right) \le |h| \qquad (\forall h \neq 0).$$
            <em>（易错警示：必须加绝对值 $|h|$！若漏掉绝对值写成 $-h \le h\sin(1/h) \le h$，在 $h < 0$ 时不等号方向相反！）</em></li>
            <li>因 $\lim_{h\to 0}(-|h|) = 0 = \lim_{h\to 0}|h|$，由函数极限夹逼定理得 $\lim_{h\to 0} h\sin(1/h) = 0$。故 $f$ 在 $0$ 处可导，且 $f'(0) = 0$。</li>
          </ul>
        </li>
        <li><strong>第 2 问 —— 求 $x \neq 0$ 时的导数 $f'(x)$：</strong>
          <p>在开集 $\mathbb{R} \setminus \{0\}$ 上，$f(x) = x^2 \sin(x^{-1})$。先用乘积法则（定理 4.15），再对 $\sin(x^{-1})$ 用链式法则（定理 4.21）及 $(x^{-1})' = -x^{-2}$，得对一切 $x \neq 0$：</p>
          $$f'(x) = 2x \sin\!\left(\frac{1}{x}\right) + x^2 \cdot \cos\!\left(\frac{1}{x}\right) \cdot \left(-\frac{1}{x^2}\right) = 2x \sin\!\left(\frac{1}{x}\right) - \cos\!\left(\frac{1}{x}\right).$$
        </li>
        <li><strong>第 3 问 —— 判断并证明 $f'$ 在 $0$ 处不连续：</strong>
          <ul>
            <li><strong>结论：</strong> 导函数 $f'$ 在 $0$ 处<strong>不连续</strong>。</li>
            <li><strong>由序列连续性定理 3.21 证明：</strong> 对 $n \in \mathbb{Z}_+$ 取点列 $x_n = \frac{1}{2\pi n} \neq 0$，则当 $n \to \infty$ 时 $x_n \to 0$。代入第 2 问导数表达式得：
            $$f'(x_n) = \frac{2}{2\pi n}\sin(2\pi n) - \cos(2\pi n) = 0 - 1 = -1 \qquad (\forall n \in \mathbb{Z}_+),$$
            从而 $\lim_{n\to\infty} f'(x_n) = -1 \neq 0 = f'(0)$<em>（若另取 $y_n = \frac{1}{(2n+1)\pi} \to 0$，更有 $f'(y_n) = +1$，说明 $\lim_{x\to 0} f'(x)$ 根本不存在）</em>。</li>
            <li>由序列判别定理（定理 3.21），$f'$ 在 $0$ 处不连续。这揭示了实分析中的重要分野：<strong>在 $\mathbb{R}$ 上处处可导 $\not\implies$ 导函数连续（即处处可导函数未必属于 $C^1(\mathbb{R})$）</strong>！ $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Never try to find $f'(0)$ by taking $\lim_{x\to 0} f'(x)$! Here $\lim_{x\to 0} f'(x)$ fails to exist because $-\cos(1/x)$ oscillates between $-1$ and $+1$, yet $f'(0) = 0$ exists cleanly from Definition 4.2.`,
      keyPointZh: String.raw`切忌企图通过求导函数的极限 $\lim_{x\to 0} f'(x)$ 来反推 $f'(0)$！本题中 $\lim_{x\to 0} f'(x)$ 因 $-\cos(1/x)$ 剧烈振荡而根本不存在，但按导数定义 4.2 直接算差商极限，$f'(0) = 0$ 依然稳稳存在。`
    },
    {
      id: "mfc-lec-4-33",
      sourceEn: "Lecture Notes Exercise 4.33 (Differentiating an Absolute Value, p. 57 / PDF p. 63)",
      sourceZh: "讲义习题 4.33（零点处绝对值复合函数 |f(x)| 可导的充要条件与链式法则逻辑方向辨析，p. 57 / PDF p. 63）",
      questionEn: String.raw`<p>Suppose that $f$ is defined on an open interval containing $a$, is differentiable at $a$, and satisfies $f(a) = 0$.</p>
      <ol>
        <li>Prove that the function $x \mapsto |f(x)|$ is differentiable at $a$ if and only if $f'(a) = 0$. Find its derivative at $a$ when it exists. <em>Hint:</em> Try to express the difference quotient in terms of $|f(x)|/|x - a|$.</li>
        <li>Apply your result to $x \mapsto |x|$ and $x \mapsto |x^2|$ at $0$.</li>
        <li>Explain why $x \mapsto |x^2|$ is differentiable at $0$ even though the outer function $y \mapsto |y|$ is not differentiable at $0$. Does this contradict the chain rule?</li>
      </ol>`,
      questionZh: String.raw`<p>设函数 $f$ 在包含 $a$ 的某个开区间上有定义，在点 $a$ 处可导，且满足 $f(a) = 0$。</p>
      <ol>
        <li>证明：函数 $x \mapsto |f(x)|$ 在点 $a$ 处可导<strong>当且仅当</strong> $f'(a) = 0$；并在其可导时求出它在 $a$ 处的导数值。<em>提示：</em>尝试用 $|f(x)| / |x - a|$ 来表示差商。</li>
        <li>将第 1 问的结论应用于 $x \mapsto |x|$ 与 $x \mapsto |x^2|$ 在 $0$ 处的可导性判定。</li>
        <li>解释为什么尽管外层函数 $y \mapsto |y|$ 在 $0$ 处不可导，复合函数 $x \mapsto |x^2|$ 在 $0$ 处却依然可导。这是否与链式法则相矛盾？</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $f(a) = 0$, the difference quotient of $g(x) := |f(x)|$ splits into $\operatorname{sgn}(x - a)\left|\frac{f(x)-f(a)}{x-a}\right|$, whose right and left limits are $+|f'(a)|$ and $-|f'(a)|$; equating them forces $f'(a) = 0$.</p>
      <ol>
        <li><strong>Part 1 — Necessary and sufficient condition $f'(a) = 0$:</strong>
          <ul>
            <li><em>Difference quotient in terms of $|f(x)|/|x - a|$:</em> Let $g(x) = |f(x)|$ on the open interval $I \ni a$. Since $f(a) = 0$, we have $g(a) = |0| = 0$. For $x \in I \setminus \{a\}$, $|x - a|$ equals $+(x - a)$ when $x > a$ and $-(x - a)$ when $x < a$, so
            $$\frac{g(x) - g(a)}{x - a} = \frac{|f(x)|}{x - a} = \operatorname{sgn}(x - a)\frac{|f(x) - f(a)|}{|x - a|} = \begin{cases} +\left|\dfrac{f(x) - f(a)}{x - a}\right|, & x > a, \\[10pt] -\left|\dfrac{f(x) - f(a)}{x - a}\right|, & x < a. \end{cases}$$</li>
            <li><em>Evaluating the one-sided limits:</em> Since $\lim_{x\to a}\frac{f(x) - f(a)}{x - a} = f'(a)$ exists in $\mathbb{R}$ and $t \mapsto |t|$ is continuous on $\mathbb{R}$, passing the limit through $|\cdot|$ (Proposition 3.39) gives $\lim_{x\to a}\frac{|f(x)|}{|x - a|} = |f'(a)|$. Hence both one-sided limits exist:
            $$\lim_{x\to a^+}\frac{g(x) - g(a)}{x - a} = +|f'(a)|, \qquad \lim_{x\to a^-}\frac{g(x) - g(a)}{x - a} = -|f'(a)|.$$</li>
            <li><em>Two-way equivalence ($\iff$) &amp; derivative value:</em> By Theorem 3.7, the two-sided limit $g'(a) = \lim_{x\to a}\frac{g(x)-g(a)}{x-a}$ exists if and only if the left- and right-hand limits are equal:
            $$g \text{ is differentiable at } a \iff +|f'(a)| = -|f'(a)| \iff 2|f'(a)| = 0 \iff |f'(a)| = 0 \iff f'(a) = 0.$$
            Moreover, whenever $f'(a) = 0$, both one-sided limits equal $+|0| = -|0| = 0$, so $g'(a) = 0$.</li>
          </ul>
        </li>
        <li><strong>Part 2 — Applications at $a = 0$:</strong>
          <ul>
            <li><em>For $x \mapsto |x|$:</em> Take $f(x) = x$. Then $f$ is differentiable at $0$ with $f(0) = 0$ and $f'(0) = 1 \neq 0$. By Part 1, $x \mapsto |x|$ is <strong>not</strong> differentiable at $0$ (its right and left derivatives are $+1$ and $-1$, matching Example 4.8).</li>
            <li><em>For $x \mapsto |x^2|$:</em> Take $f(x) = x^2$. Then $f$ is differentiable at $0$ with $f(0) = 0$ and $f'(0) = \left.2x\right|_{x=0} = 0$. By Part 1, $x \mapsto |x^2|$ <strong>is</strong> differentiable at $0$, and its derivative at $0$ is $0$ (which matches $|x^2| = x^2$, whose derivative is $2x\big|_{x=0} = 0$).</li>
          </ul>
        </li>
        <li><strong>Part 3 — Why no contradiction with the Chain Rule arises:</strong>
          <ul>
            <li><em>Why $|x^2|$ is differentiable at $0$:</em> Because the inner map $u(x) = x^2$ is tangent to the horizontal axis at $0$ ($u'(0) = 0$)—and in fact $x^2 \ge 0$ never enters the negative half-line—it flattens the V-shaped corner of $v(y) = |y|$ at $y = 0$ to first order (even for a sign-changing flat inner function like $f(x) = x^3$, Part 1 shows $|x^3|$ is differentiable at $0$ with derivative $0$!).</li>
            <li><em>No contradiction with Theorem 4.21:</em> The Chain Rule (Theorem 4.21) is a <strong>one-way sufficient condition</strong> ("<strong>If</strong> $u$ is differentiable at $a$ <strong>and</strong> $v$ is differentiable at $u(a)$, <strong>then</strong> $v \circ u$ is differentiable at $a$"), <strong>not</strong> a necessary ("if and only if") condition! When the hypothesis "$v$ is differentiable at $u(0) = 0$" fails, Theorem 4.21 simply makes no assertion; concluding that $v \circ u$ must be non-differentiable would be the logical fallacy of denying the antecedent ($P \implies Q$ does not entail $\neg P \implies \neg Q$). $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 利用 $f(a) = 0$ 将 $g(x) := |f(x)|$ 在 $a$ 处的差商拆解为符号因子 $\operatorname{sgn}(x - a)$ 与差商绝对值 $\left|\frac{f(x)-f(a)}{x-a}\right|$ 的乘积，左右极限分别为 $+|f'(a)|$ 与 $-|f'(a)|$，两者相等当且仅当 $f'(a) = 0$。</p>
      <ol>
        <li><strong>第 1 问 —— 充要条件证明与导数值计算：</strong>
          <ul>
            <li><em>用 $|f(x)| / |x - a|$ 表出差商：</em> 记 $g(x) = |f(x)|$。由 $f(a) = 0$ 知 $g(a) = 0$。当 $x > a$ 时 $x - a = +|x - a|$；当 $x < a$ 时 $x - a = -|x - a|$。故对开区间内任意 $x \neq a$，有
            $$\frac{g(x) - g(a)}{x - a} = \frac{|f(x)|}{x - a} = \operatorname{sgn}(x - a)\frac{|f(x) - f(a)|}{|x - a|} = \begin{cases} +\left|\dfrac{f(x) - f(a)}{x - a}\right|, & x > a, \\[10pt] -\left|\dfrac{f(x) - f(a)}{x - a}\right|, & x < a. \end{cases}$$</li>
            <li><em>计算左右单侧差商极限：</em> 因 $f$ 在 $a$ 处可导，有 $\lim_{x\to a}\frac{f(x)-f(a)}{x-a} = f'(a) \in \mathbb{R}$；结合绝对值函数 $t \mapsto |t|$ 的连续性（命题 3.39），得 $\lim_{x\to a}\frac{|f(x)|}{|x - a|} = |f'(a)|$。于是右差商极限与左差商极限均存在：
            $$\lim_{x\to a^+}\frac{g(x) - g(a)}{x - a} = +|f'(a)|, \qquad \lim_{x\to a^-}\frac{g(x) - g(a)}{x - a} = -|f'(a)|.$$</li>
            <li><em>双向充要推导（$\iff$）与导数值：</em> 由双侧极限与单侧极限等价定理（定理 3.7），双侧差商极限 $g'(a)$ 存在当且仅当左、右极限相等：
            $$g \text{ 在 } a \text{ 处可导} \iff +|f'(a)| = -|f'(a)| \iff 2|f'(a)| = 0 \iff |f'(a)| = 0 \iff f'(a) = 0.$$
            并且当 $f'(a) = 0$ 时，左、右差商极限同为 $+|0| = -|0| = 0$，故此时导数值为 $g'(a) = 0$。</li>
          </ul>
        </li>
        <li><strong>第 2 问 —— 应用于 $|x|$ 与 $|x^2|$ 在 $0$ 处的判定：</strong>
          <ul>
            <li><em>对 $x \mapsto |x|$：</em> 取 $f(x) = x$，它在 $0$ 处可导且满足 $f(0) = 0$，但 $f'(0) = 1 \neq 0$。由第 1 问充要条件立知 $|x|$ 在 $0$ 处<strong>不可导</strong>（与例 4.8 左右导数 $\pm 1$ 不相等完全吻合）。</li>
            <li><em>对 $x \mapsto |x^2|$：</em> 取 $f(x) = x^2$，它在 $0$ 处可导且满足 $f(0) = 0$ 及 $f'(0) = \left.2x\right|_{x=0} = 0$。由第 1 问充要条件立知 $|x^2|$ 在 $0$ 处<strong>可导</strong>，且导数为 $0$（亦与全实轴上 $|x^2| = x^2$ 直接求导得 $2(0) = 0$ 一致）。</li>
          </ul>
        </li>
        <li><strong>第 3 问 —— 为何外层不可导却不违背链式法则：</strong>
          <ul>
            <li><em>几何与一阶平化机制：</em> 内层函数 $u(x) = x^2$ 在 $0$ 处具有水平切线（$u'(0) = 0$，且 $x^2 \ge 0$ 甚至从未跨入负半轴），一阶变化率为零的“平化效应”彻底抹平了外层 $v(y) = |y|$ 在原点处的折角尖点（即便内层像 $f(x) = x^3$ 那样穿过零点变号，因 $f'(0) = 0$，由第 1 问知 $|x^3|$ 在 $0$ 处依然可导且导数为 $0$！）。</li>
            <li><em>为何与链式法则毫无矛盾：</em> 链式法则（定理 4.21）是一条<strong>单向充分条件</strong>（“<strong>若</strong>内层在 $a$ 可导<strong>且</strong>外层在 $u(a)$ 可导，<strong>则</strong>复合函数在 $a$ 可导”），<strong>绝非充要条件</strong>！当外层在 $u(0) = 0$ 处不可导时，仅说明定理 4.21 的前提不满足、不能直接套该定理，但绝不意味着复合函数一定不可导（把 $P \implies Q$ 当成 $\neg P \implies \neg Q$ 是典型的“否定前件”逻辑谬误）。 $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`What if $f(a) \neq 0$? By continuity (Theorem 4.7), $f(x)$ keeps a strict sign near $a$, so $|f(x)|$ equals $+f(x)$ or $-f(x)$ on an open neighbourhood of $a$ and is automatically differentiable! Only at a zero $f(a) = 0$ can $|\cdot|$ create a corner, and Part 1 proves that corner disappears if and only if $f'(a) = 0$.`,
      keyPointZh: String.raw`完整拼图总结：若 $f(a) \neq 0$，由连续保号性知 $a$ 附近 $|f(x)|$ 局部恒等于 $+f(x)$ 或 $-f(x)$，自动可导；唯有在零点 $f(a) = 0$ 处绝对值才可能折出尖点，而本题精准证明：该尖点被抹平当且仅当 $f'(a) = 0$！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Differentiate from First Principles (Definition 4.2 Only!)",
      titleZh: "题型一：按第一性原理（差商极限定义 4.2）求导——严禁偷套求导公式",
      freq: "★★★★☆",
      descEn: String.raw`Highlighted in <strong>Week 2 Seminar 1, Example 6.16 &amp; Exercise 6.20(1)</strong>: when a question specifies <em>"from first principles"</em> or <em>"directly from the definition"</em>, writing $(x^3)' = 3x^2$ by the power rule earns 0 method marks! Set up $\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}$, simplify algebraically (expanding powers, finding common denominators for $\frac{1}{x}$, or multiplying by conjugates for $\sqrt{x}$) to cancel $h$ for $h \neq 0$, then evaluate the limit.`,
      descZh: String.raw`<strong>Week 2 Seminar 1、例 6.16 与习题 6.20(1)</strong> 反复强调：凡题干出现 <em>“from first principles”</em>，直接背求导公式计 $0$ 方法分！必须完整写出差商极限 $\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}$，在 $h \neq 0$ 下通过二项展开、通分（分式类）或分子有理化（根式类）消去分母 $h$，最后代入 $h \to 0$ 求得极限（写完可用公式暗中验算答案）。`
    },
    {
      titleEn: "Pattern 2: Piecewise Differentiability & Continuity-First Screening",
      titleZh: "题型二：分段函数在拼接点处的可导性判定（先查连续、再查左右差商）",
      freq: "★★★★★",
      descEn: String.raw`At a boundary point $a$ between two formulas, NEVER just differentiate the left and right formulas and plug in $a$! First check continuity at $a$ (if discontinuous, Theorem 4.7 immediately says not differentiable); if continuous, evaluate $\lim_{h\to 0^-}\frac{f(a+h)-f(a)}{h}$ and $\lim_{h\to 0^+}\frac{f(a+h)-f(a)}{h}$ directly from Definition 4.2.`,
      descZh: String.raw`分段函数在分界点 $a$ 处求导严禁盲目对两段公式求导代值！标准两步法：① 先查在 $a$ 处是否连续（不连续则由定理 4.7 逆否命题直接判定不可导）；② 若连续，严格用定义算左差商极限 $\lim_{h\to 0^-}\frac{f(a+h)-f(a)}{h}$ 与右差商极限 $\lim_{h\to 0^+}\frac{f(a+h)-f(a)}{h}$ 看是否有限且相等。`
    },
    {
      titleEn: "Pattern 3: Outermost-Operation Identification & Error Diagnosis",
      titleZh: "题型三：复杂初等函数最外层法则识别与典型错解诊断",
      freq: "★★★★★",
      descEn: String.raw`Tested throughout <strong>Exercise 4.29 &amp; Week 2 Seminar 1</strong>: state the outermost operation before computing, keep brackets around inner arguments like $\sin\big(\sin(2x)\big)$, check whether each inner layer adds a domain restriction, and watch for the three classic student errors: $(fg)'=f'g'$, $(f/g)'=f'/g'$, and missing inner Chain-Rule factors.`,
      descZh: String.raw`<strong>习题 4.29 与 Week 2 Seminar 1</strong> 核心基本功：先指明最外层运算再动笔，保留三角/指数复合括号，同步检查定义域限制，并能准确揪出 $(fg)'=f'g'$、$(f/g)'=f'/g'$ 及漏乘内层导数的典型错解。`
    },
    {
      titleEn: "Pattern 4: 2018–2026 Past Exam & Examiner Feedback Warnings — Differentiability Proofs vs. Formula Domains",
      titleZh: "题型四：2018–2026 历年真题考法与考官 Feedback 警示 —— 可导性证明规范与差商结构识别",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>Error Diagnosis 1 (2024–25 Q1(b)(i) &amp; 2025–26 Q1(c)):</strong>
          <ul>
            <li><em>Common Student Error:</em> Computing the formal expression for $f'(x)$ first and then concluding $f$ is differentiable wherever the formula makes sense and non-differentiable wherever a denominator like $\sqrt{x}$ vanishes.</li>
            <li><em>Why It Loses Marks (Examiner Feedback):</em> Markers called this <em>"very incorrect / very wrong"</em> because differentiation rules are one-way sufficient conditions that <em>assume</em> differentiability of the constituent pieces—for instance, $(\sqrt{x})^4 = x^2$ IS differentiable at $0$ even though $\sqrt{x}$ is not! Candidates also lost marks when they forgot to state explicitly that the non-differentiable set of $\log(1 + x^2 e^{3x})$ is $\emptyset$.</li>
            <li><em>Correct Approach:</em> Justify differentiability <strong>before</strong> differentiating on the open set where the Chain/Product Rules apply (e.g. on $(0, \infty)$ for $(1 + \alpha\sqrt{x})^3$, or on all of $\mathbb{R}$ since $1 + x^2 e^{3x} \ge 1 > 0$), and test any singular boundary point such as $x = 0$ for $(1 + \alpha\sqrt{x})^3$ directly from Definition 4.2 via the difference quotient!</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 2 (2018–19 Q2(b) &amp; 2023–24 Q1(d)):</strong>
          <ul>
            <li><em>Common Student Error:</em> Including boundary points like $x = 1$ in the domain of differentiability of $(1 - x^{-1/2})^{1/2}$ or $\arcsin x$ on $(0, 1]$.</li>
            <li><em>Why It Loses Marks:</em> At $u = 0$ for $u^{1/2}$ and at $x = \pm 1$ for $\arcsin x$, the tangent becomes vertical ($\text{slope} \to \pm\infty$), so the derivative does not exist there even though the function is continuous.</li>
            <li><em>Correct Approach:</em> Separate the continuity domain (closed endpoint $x = 1$ included) from the differentiability domain (open interval excluding $x = 1$), and recognise disguised difference quotients like $\lim_{t\to x}\frac{\sec t - \sec x}{t - x} = (\sec x)'$ (<strong>2019–20 Q8(b)</strong>) and $\lim_{x\to 4}\frac{f(x) - f(4)}{\sqrt{x} - 2} = 4f'(4)$ (<strong>2019–20 Q7(a)</strong>).</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>考官错解诊断一（2024–25 Q1(b)(i) &amp; 2025–26 Q1(c)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 先直接套求导公式算出 $f'(x)$ 的表达式，再看公式分母（如 $\sqrt{x}$）在哪里为零，据此反推原函数在哪里可导、在哪里不可导。</li>
            <li><em>为什么错（考官扣分点）：</em> 考官直接批注 <em>“This reasoning is very incorrect / very wrong!”</em>——求导法则只是单向充分条件（例如 $(\sqrt{x})^4 = x^2$ 在 $0$ 处内层不可导但复合后依然可导！），绝不能凭公式分母为零就断言不可导；同时在无奇点题中大量考生漏答“不可导点集为空集 $\emptyset$”。</li>
            <li><em>正确写法：</em> <strong>先用链式/四则定理在开集上论证可导性，再求导</strong>（如 $(1+\alpha\sqrt{x})^3$ 在 $(0,\infty)$ 上可导，$1+x^2 e^{3x} \ge 1 > 0$ 故在 $\mathbb{R}$ 上处处可导且不可导点集为 $\emptyset$）；对边界奇点（如 $(1+\alpha\sqrt{x})^3$ 在 $x = 0$ 处）必须回到差商定义 4.2 严格检验极限是否发散！</li>
          </ul>
        </li>
        <li><strong>考官错解诊断二（2018–19 Q2(b) &amp; 2023–24 Q1(d)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 将闭端点 $x = 1$ 一并算进 $(1 - x^{-1/2})^{1/2}$ 或 $(0, 1]$ 上 $\arcsin x$ 的可导域。</li>
            <li><em>为什么错（考官扣分点）：</em> $u^{1/2}$ 在 $u = 0$ 处、$\arcsin x$ 在 $x = \pm 1$ 处虽然连续，但差商斜率趋于 $\infty$（铅直切线），在端点处不可导。</li>
            <li><em>正确写法：</em> 严格区分连续域（含闭端点 $x = 1$）与可导域（挖去端点 $x = 1$ 的开区间），按步标注所用求导法则，并熟练识别差商极限变形 $\lim_{t\to x}\frac{\sec t - \sec x}{t-x} = (\sec x)'$（2019–20 Q8(b)）与 $\lim_{x\to 4}\frac{f(x)-5}{\sqrt{x}-2} = 4f'(4)$（2019–20 Q7(a)）。</li>
          </ul>
        </li>
      </ul>`
    }
  ],
  practiceQuestions: []
};


CourseHub.data("mfc").ch4.practiceQuestions = [
  {
    id: "mfc-ch4-q1",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 4.1 First-Principles Radical Derivative",
    sourceTagZh: "强化改编题 · 4.1 节根式函数按第一性原理（共轭有理化）求导",
    questionEn: String.raw`<p>Let $f : (-3, \infty) \to \mathbb{R}$ be given by $f(x) = \sqrt{x + 3}$. Prove <strong>directly from first principles (Definition 4.2)</strong> that for every $a > -3$,</p>
    $$f'(a) = \frac{1}{2\sqrt{a + 3}},$$
    <p>and find the equation of the tangent line to $y = f(x)$ at $a = 1$.</p>`,
    questionZh: String.raw`<p>设 $f : (-3, \infty) \to \mathbb{R}$ 定义为 $f(x) = \sqrt{x + 3}$。请<strong>严格从第一性原理（差商极限定义 4.2，不得直接套用幂函数/链式法则）</strong>出发证明：对任意 $a > -3$，</p>
    $$f'(a) = \frac{1}{2\sqrt{a + 3}},$$
    <p>并写出曲线 $y = f(x)$ 在 $a = 1$ 处的切线方程。</p>`,
    hintEn: String.raw`Restrict $|h| < a + 3$ so $a + h + 3 > 0$, then rationalise the numerator of the difference quotient by multiplying top and bottom by its conjugate radical to cancel $h$.`,
    hintZh: String.raw`先限制 $0 < |h| < a + 3$ 保证根号下为正，再对差商分子有理化（上下同乘共轭根式）以消去分母 $h$。`,
    answerShortEn: String.raw`$f'(a) = \frac{1}{2\sqrt{a+3}}$; at $a = 1$, $f(1) = 2$, $f'(1) = \frac{1}{4}$, tangent $y = \frac{1}{4}x + \frac{7}{4}$.`,
    answerShortZh: String.raw`$f'(a) = \frac{1}{2\sqrt{a+3}}$；在 $a = 1$ 处 $f(1) = 2,\ f'(1) = \frac{1}{4}$，切线为 $y = \frac{1}{4}x + \frac{7}{4}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Rationalise the numerator of the difference quotient $\frac{\sqrt{a+h+3}-\sqrt{a+3}}{h}$ using the conjugate $\sqrt{a+h+3}+\sqrt{a+3}$ so the factor $h$ cancels cleanly before taking $h \to 0$.</p>
    <ol>
      <li><strong>Rationalising the difference quotient:</strong> Fix $a > -3$, so $a + 3 > 0$. For $0 < |h| < a + 3$, we have $a + h + 3 > 0$ and $\sqrt{a + h + 3} + \sqrt{a + 3} > 0$. Multiplying numerator and denominator by the conjugate gives
      $$\frac{f(a + h) - f(a)}{h} = \frac{\sqrt{a + h + 3} - \sqrt{a + 3}}{h} \cdot \frac{\sqrt{a + h + 3} + \sqrt{a + 3}}{\sqrt{a + h + 3} + \sqrt{a + 3}} = \frac{(a + h + 3) - (a + 3)}{h\big(\sqrt{a + h + 3} + \sqrt{a + 3}\big)} = \frac{1}{\sqrt{a + h + 3} + \sqrt{a + 3}}.$$</li>
      <li><strong>Evaluating the limit as $h \to 0$:</strong> By continuity of $h \mapsto \sqrt{a + h + 3}$ at $h = 0$ and the Quotient Law ($\sqrt{a + 3} + \sqrt{a + 3} = 2\sqrt{a + 3} > 0$),
      $$f'(a) = \lim_{h\to 0} \frac{1}{\sqrt{a + h + 3} + \sqrt{a + 3}} = \frac{1}{2\sqrt{a + 3}}.$$</li>
      <li><strong>Tangent line at $a = 1$:</strong> Here $f(1) = \sqrt{4} = 2$ and $f'(1) = \frac{1}{2\sqrt{4}} = \frac{1}{4}$, so the tangent line formula (Section 4.1, following Definition 4.2) gives $y - 2 = \frac{1}{4}(x - 1)$, i.e., $y = \frac{1}{4}x + \frac{7}{4}$. $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> For square-root derivatives from first principles, always state the neighbourhood restriction $0 < |h| < a - x_0$ first, rationalise the numerator via $(u-v)(u+v) = u^2 - v^2$, cancel $h \neq 0$, and then invoke continuity and the Quotient Law.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 根式函数按定义求导的核心是对差商分子做共轭有理化，利用平方差公式消去常数项与分母 $h$。</p>
    <ol>
      <li><strong>差商有理化变形：</strong> 固定 $a > -3$，则 $a + 3 > 0$。当 $0 < |h| < a + 3$ 时，$a + h + 3 > 0$，上下同乘共轭因式 $\sqrt{a + h + 3} + \sqrt{a + 3} > 0$ 消去分母 $h$：
      $$\frac{f(a + h) - f(a)}{h} = \frac{(a + h + 3) - (a + 3)}{h\big(\sqrt{a + h + 3} + \sqrt{a + 3}\big)} = \frac{1}{\sqrt{a + h + 3} + \sqrt{a + 3}}.$$</li>
      <li><strong>令 $h \to 0$ 求导数极限：</strong> 由平方根函数在 $h = 0$ 处的连续性及极限商法则（分母极限 $2\sqrt{a + 3} > 0$），得：
      $$f'(a) = \lim_{h\to 0} \frac{1}{\sqrt{a + h + 3} + \sqrt{a + 3}} = \frac{1}{2\sqrt{a + 3}}.$$</li>
      <li><strong>求 $a = 1$ 处的切线方程：</strong> $f(1) = \sqrt{4} = 2$，斜率 $f'(1) = \frac{1}{4}$，由 4.1 节切线方程公式（定义 4.2 后）得切线方程 $y - 2 = \frac{1}{4}(x - 1)$，即 $y = \frac{1}{4}x + \frac{7}{4}$。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 凡根式函数按第一性原理求导，标准三步为：① 限制 $|h|$ 保证根号内为正；② 分子共轭有理化并在 $h \neq 0$ 下约去 $h$；③ 代入 $h \to 0$ 并由点斜式写出切线方程。</p>`
  },
  {
    id: "mfc-ch4-q2",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Ex. 4.5 First-Principles Rational Derivative",
    sourceTagZh: "强化改编题 · 例 4.5 分式函数按第一性原理（通分消 h）求导",
    questionEn: String.raw`<p>Let $g : \mathbb{R} \setminus \{-1\} \to \mathbb{R}$ be defined by $g(x) = \frac{2}{x + 1}$. Compute $g'(a)$ for every $a \neq -1$ <strong>directly from first principles (Definition 4.2)</strong>, and find the tangent line at $a = 1$.</p>`,
    questionZh: String.raw`<p>设 $g : \mathbb{R} \setminus \{-1\} \to \mathbb{R}$ 定义为 $g(x) = \frac{2}{x + 1}$。请对任意 $a \neq -1$ <strong>直接按差商极限定义 4.2</strong> 推导 $g'(a)$，并求曲线在 $a = 1$ 处的切线方程。</p>`,
    hintEn: String.raw`Restrict $0 < |h| < |a + 1|$ so that $a + h + 1 \neq 0$, then combine the two fractions in the numerator $g(a+h) - g(a)$ over a common denominator to cancel $h$.`,
    hintZh: String.raw`取 $0 < |h| < |a + 1|$ 确保 $a + h + 1 \neq 0$，对差商分子 $g(a+h) - g(a)$ 通分合并分式以约去分母 $h$。`,
    answerShortEn: String.raw`$g'(a) = -\frac{2}{(a + 1)^2}$ for $a \neq -1$; tangent at $a = 1$ is $y = -\frac{1}{2}x + \frac{3}{2}$.`,
    answerShortZh: String.raw`$g'(a) = -\frac{2}{(a + 1)^2}$（$a \neq -1$）；$a = 1$ 处切线为 $y = -\frac{1}{2}x + \frac{3}{2}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine the two fractions in $g(a+h) - g(a)$ over the common denominator $(a+h+1)(a+1)$ so that the numerator simplifies to a multiple of $h$.</p>
    <ol>
      <li><strong>Common-denominator simplification:</strong> Fix $a \in \mathbb{R} \setminus \{-1\}$, so $|a + 1| > 0$. For $0 < |h| < |a + 1|$, we have $a + h + 1 \neq 0$. Forming the difference quotient gives
      $$\frac{g(a + h) - g(a)}{h} = \frac{1}{h}\left(\frac{2}{a + h + 1} - \frac{2}{a + 1}\right) = \frac{2(a + 1) - 2(a + h + 1)}{h(a + h + 1)(a + 1)} = \frac{-2h}{h(a + h + 1)(a + 1)} = -\frac{2}{(a + h + 1)(a + 1)}.$$</li>
      <li><strong>Taking the limit as $h \to 0$:</strong> Since $(a + 1)^2 \neq 0$, the Quotient Law gives $g'(a) = \lim_{h\to 0}\left(-\frac{2}{(a+h+1)(a+1)}\right) = -\frac{2}{(a + 1)^2}$.</li>
      <li><strong>Tangent line at $a = 1$:</strong> Here $g(1) = \frac{2}{2} = 1$ and $g'(1) = -\frac{2}{2^2} = -\frac{1}{2}$, so the tangent line is $y - 1 = -\frac{1}{2}(x - 1)$, i.e., $y = -\frac{1}{2}x + \frac{3}{2}$. $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> When differentiating a rational function from first principles (as in Example 4.5), keep $h$ small enough to avoid denominator zeros, place $g(a+h)-g(a)$ over a single common denominator, cancel $h \neq 0$, and pass to the limit.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 参照例 4.5，将差商分子中的两个分式通分合并，使分子自然涌现因子 $h$ 从而与分母约分。</p>
    <ol>
      <li><strong>差商通分化简：</strong> 任取 $a \neq -1$，则 $|a + 1| > 0$。当 $0 < |h| < |a + 1|$ 时必有 $a + h + 1 \neq 0$，通分化简差商得：
      $$\frac{g(a + h) - g(a)}{h} = \frac{2(a + 1) - 2(a + h + 1)}{h(a + h + 1)(a + 1)} = \frac{-2h}{h(a + h + 1)(a + 1)} = -\frac{2}{(a + h + 1)(a + 1)}.$$</li>
      <li><strong>令 $h \to 0$ 求极限：</strong> 因 $(a + 1)^2 \neq 0$，令 $h \to 0$ 由极限商法则得 $g'(a) = -\frac{2}{(a + 1)^2}$。</li>
      <li><strong>求 $a = 1$ 处的切线：</strong> $g(1) = 1$，$g'(1) = -\frac{2}{4} = -\frac{1}{2}$，故切线方程为 $y - 1 = -\frac{1}{2}(x - 1)$，即 $y = -\frac{1}{2}x + \frac{3}{2}$。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 分式函数按第一性原理求导的核心操作是“差商分子通分 $\to$ 消去常数项提 $h$ $\to$ 约去分母 $h$ 后代入 $h=0$”。</p>`
  },
  {
    id: "mfc-ch4-q3",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Thm. 4.7 Piecewise Differentiability Glueing",
    sourceTagZh: "强化改编题 · 定理 4.7 分段函数在衔接点处的可导双条件联立",
    questionEn: String.raw`<p>Find all pairs $(a, b) \in \mathbb{R}^2$ such that the piecewise function $f : \mathbb{R} \to \mathbb{R}$ defined by</p>
    $$f(x) = \begin{cases} ax^2 + 3x - 1, & x \le 1, \\ bx + 2, & x > 1 \end{cases}$$
    <p>is differentiable at $x = 1$ (and hence on all of $\mathbb{R}$).</p>`,
    questionZh: String.raw`<p>求全部实数对 $(a, b) \in \mathbb{R}^2$，使得分段函数 $f : \mathbb{R} \to \mathbb{R}$</p>
    $$f(x) = \begin{cases} ax^2 + 3x - 1, & x \le 1, \\ bx + 2, & x > 1 \end{cases}$$
    <p>在拼接点 $x = 1$ 处可导（从而在整个 $\mathbb{R}$ 上处处可导）。</p>`,
    hintEn: String.raw`Step 1: Use Theorem 4.7 (differentiability implies continuity) at $x = 1$ to obtain a first relation between $a$ and $b$. Step 2: Substitute that relation into the left and right difference quotients at $x = 1$ and equate their limits.`,
    hintZh: String.raw`第一步：利用定理 4.7（可导必连续）令 $x = 1$ 处左右极限相等，得到 $a, b$ 的第一个方程；第二步：按定义 4.2 计算 $x = 1$ 处的左、右差商极限并令二者相等。`,
    answerShortEn: String.raw`$a = -3,\ b = -3$.`,
    answerShortZh: String.raw`$a = -3,\ b = -3$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Differentiability at the boundary point $x = 1$ requires both value matching (continuity, Theorem 4.7) and slope matching (equal one-sided difference-quotient limits, Definition 4.2 &amp; Theorem 3.7).</p>
    <ol>
      <li><strong>Continuity at $x = 1$ (necessary by Theorem 4.7):</strong> Here $f(1) = \lim_{x\to 1^-} f(x) = a + 3 - 1 = a + 2$, whereas $\lim_{x\to 1^+} f(x) = b + 2$. Continuity at $1$ requires $a + 2 = b + 2 \iff b = a$.</li>
      <li><strong>Left and right difference quotients at $x = 1$ (with $b = a$):</strong>
        <ul>
          <li>For $h < 0$: $\frac{f(1 + h) - f(1)}{h} = \frac{a(1 + h)^2 + 3(1 + h) - 1 - (a + 2)}{h} = \frac{(2a + 3)h + ah^2}{h} = 2a + 3 + ah \xrightarrow{h\to 0^-} 2a + 3$.</li>
          <li>For $h > 0$: $\frac{f(1 + h) - f(1)}{h} = \frac{a(1 + h) + 2 - (a + 2)}{h} = \frac{ah}{h} = a \xrightarrow{h\to 0^+} a$.</li>
        </ul>
      </li>
      <li><strong>Matching the one-sided limits:</strong> By Theorem 3.7 (Two-sided limit criterion), $\lim_{h\to 0}\frac{f(1+h)-f(1)}{h}$ exists iff $2a + 3 = a \iff a = -3$, giving $b = -3$ (and $f'(1) = -3$).</li>
    </ol>
    <p><strong>Method Summary:</strong> For piecewise differentiability at $x = x_0$, always enforce continuity $\lim_{x\to x_0^-} f(x) = f(x_0) = \lim_{x\to x_0^+} f(x)$ first; only after the values match does the right-hand difference quotient have a finite limit.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 分段函数在拼接点 $x = 1$ 处可导必须同时满足“函数值衔接（定理 4.7 可导必连续）”与“左右差商极限相等（定义 4.2 与定理 3.7）”。</p>
    <ol>
      <li><strong>先由可导必连续（定理 4.7）锁定值衔接：</strong> 在 $x = 1$ 处，$f(1) = \lim_{x\to 1^-} f(x) = a + 2$，右极限 $\lim_{x\to 1^+} f(x) = b + 2$。连续要求 $a + 2 = b + 2 \iff b = a$。</li>
      <li><strong>将 $b = a$ 代入左、右差商极限（定义 4.2）：</strong>
        <ul>
          <li>左差商（$h < 0$）：$\frac{f(1+h)-f(1)}{h} = \frac{a(1+h)^2 + 3(1+h) - 1 - (a+2)}{h} = 2a + 3 + ah \xrightarrow{h\to 0^-} 2a + 3$；</li>
          <li>右差商（$h > 0$）：$\frac{f(1+h)-f(1)}{h} = \frac{a(1+h) + 2 - (a+2)}{h} = \frac{ah}{h} = a \xrightarrow{h\to 0^+} a$。</li>
        </ul>
      </li>
      <li><strong>双侧极限判别求解：</strong> 由定理 3.7（双侧极限判别准则），令左右差商极限相等得 $2a + 3 = a \implies a = -3$，故唯一解为 $(a, b) = (-3, -3)$（此时 $f(1) = -1,\ f'(1) = -3$）。</li>
    </ol>
    <p><strong>方法总结：</strong> 分段函数定参题切勿跳过连续性直接令两边导数相等——唯有先由连续性消去常数跳变，差商分子中的常数项才能抵消。</p>`
  },
  {
    id: "mfc-ch4-q4",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Adapted Practice · Sec. 4.2 Oscillatory Differentiability at 0",
    sourceTagZh: "强化改编题 · 4.2 节振荡阻尼函数 x sin(1/x) vs x² sin(1/x) 在 0 处可导性对比",
    questionEn: String.raw`<p>Define $h_1, h_2 : \mathbb{R} \to \mathbb{R}$ by $h_1(0) = h_2(0) = 0$ and, for $x \neq 0$,</p>
    $$h_1(x) = x\sin\!\left(\frac{1}{x}\right), \qquad\qquad h_2(x) = x^2\sin\!\left(\frac{1}{x}\right).$$
    <ol>
      <li>Prove directly from Definition 4.2 that $h_1$ is <strong>not</strong> differentiable at $0$ (even though $h_1$ is continuous at $0$!).</li>
      <li>Prove directly from Definition 4.2 that $h_2$ <strong>is</strong> differentiable at $0$, and find $h_2'(0)$.</li>
    </ol>`,
    questionZh: String.raw`<p>在 $\mathbb{R}$ 上定义两个振荡阻尼函数：令 $h_1(0) = h_2(0) = 0$，且当 $x \neq 0$ 时</p>
    $$h_1(x) = x\sin\!\left(\frac{1}{x}\right), \qquad\qquad h_2(x) = x^2\sin\!\left(\frac{1}{x}\right).$$
    <ol>
      <li>直接根据导数定义 4.2 证明：$h_1$ 在 $x = 0$ 处<strong>不可导</strong>（尽管第 3 章已证 $h_1$ 在 $0$ 处连续！）。</li>
      <li>直接根据导数定义 4.2 证明：$h_2$ 在 $x = 0$ 处<strong>可导</strong>，并求出 $h_2'(0)$ 的精确值。</li>
    </ol>`,
    hintEn: String.raw`Write out the difference quotients $\frac{h_i(h)-h_i(0)}{h}$ for $h \neq 0$ and cancel one factor of $h$: in (1) use two sequences approaching $0$ (Theorem 3.21) to show the limit fails to exist; in (2) use $|\sin(1/h)| \le 1$ and the Squeeze Theorem.`,
    hintZh: String.raw`写出 $x = 0$ 处的差商 $\frac{h_i(h)-h_i(0)}{h}$（$h \neq 0$）并约去一个因子 $h$：第 (1) 问选两列趋于 $0$ 的点列（定理 3.21）证伪差商极限；第 (2) 问利用有界性 $|\sin(1/h)| \le 1$ 与夹逼定理求极限。`,
    answerShortEn: String.raw`(1) Difference quotient is $\sin(1/h)$, which has no limit as $h \to 0$; (2) $h_2'(0) = 0$ since $|h\sin(1/h)| \le |h| \to 0$.`,
    answerShortZh: String.raw`(1) 差商为 $\sin(1/h)$，在 $h \to 0$ 时极限不存在；(2) $h_2'(0) = 0$（由 $|h\sin(1/h)| \le |h| \to 0$ 证得）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Dividing by $h$ in the difference quotient removes one power of $h$: for $h_1$, the damping factor $h$ disappears completely, leaving pure oscillation; for $h_2$, one factor of $h$ remains to damp the oscillation to $0$.</p>
    <ol>
      <li><strong>Non-differentiability of $h_1$ at $0$:</strong> For $h \neq 0$, the difference quotient at $0$ simplifies to
      $$\frac{h_1(0 + h) - h_1(0)}{h} = \frac{h\sin(1/h) - 0}{h} = \sin\!\left(\frac{1}{h}\right).$$
      Taking $u_n = \frac{1}{\frac{\pi}{2} + 2n\pi} \to 0$ gives $\sin(1/u_n) = 1 \to 1$, whereas $v_n = \frac{1}{(n+1)\pi} \to 0$ gives $\sin(1/v_n) = 0 \to 0 \neq 1$. By Theorem 3.21, $\lim_{h\to 0}\frac{h_1(h)-h_1(0)}{h}$ does not exist, so $h_1$ is not differentiable at $0$.</li>
      <li><strong>Differentiability of $h_2$ at $0$:</strong> For $h \neq 0$, the difference quotient at $0$ is
      $$\frac{h_2(0 + h) - h_2(0)}{h} = \frac{h^2\sin(1/h) - 0}{h} = h\sin\!\left(\frac{1}{h}\right).$$
      Given $\varepsilon > 0$, choose $\delta = \varepsilon > 0$. Whenever $0 < |h| < \delta$, $|\sin(1/h)| \le 1$ implies $\left|h\sin(1/h) - 0\right| \le |h| < \varepsilon$. Thus $h_2'(0) = \lim_{h\to 0} h\sin(1/h) = 0$. $\square$</li>
    </ol>
    <p><strong>Method Summary:</strong> At oscillatory singular points like $x = 0$ for $x^m\sin(1/x)$, always use Definition 4.2 directly: $m = 1$ is continuous but not differentiable, while $m \ge 2$ is differentiable at $0$ with derivative $0$ (see Exercise 4.32 for why $h_2'$ is nevertheless discontinuous at $0$).</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 构造 $x = 0$ 处的差商等于除以一次幂 $h$：$h_1(h)$ 被约掉一次幂后不再有阻尼因子，而 $h_2(h)$ 约掉一个 $h$ 后仍保留一次阻尼因子 $h$。</p>
    <ol>
      <li><strong>证明 $h_1$ 在 $0$ 处不可导：</strong> 对任意 $h \neq 0$，写出 $0$ 处的差商：
      $$\frac{h_1(h) - h_1(0)}{h} = \frac{h\sin(1/h) - 0}{h} = \sin\!\left(\frac{1}{h}\right).$$
      取两列趋于 $0$ 的非零点列 $u_n = \frac{1}{\pi/2 + 2n\pi} \to 0$ 与 $v_n = \frac{1}{(n+1)\pi} \to 0$，对应的差商序列分别为常值 $1 \to 1$ 与常值 $0 \to 0 \neq 1$。由定理 3.21 知差商极限不存在，$h_1$ 在 $0$ 处不可导。</li>
      <li><strong>证明 $h_2$ 在 $0$ 处可导且 $h_2'(0) = 0$：</strong> 对任意 $h \neq 0$，$h_2$ 在 $0$ 处的差商保留了一个阻尼因子 $h$：
      $$\frac{h_2(h) - h_2(0)}{h} = \frac{h^2\sin(1/h) - 0}{h} = h\sin\!\left(\frac{1}{h}\right).$$
      任给 $\varepsilon > 0$，取 $\delta = \varepsilon$；当 $0 < |h| < \delta$ 时，由 $|\sin(1/h)| \le 1$ 得 $|h\sin(1/h) - 0| \le |h| < \varepsilon$，故差商极限存在且 $h_2'(0) = 0$。 $\square$</li>
    </ol>
    <p><strong>方法总结：</strong> 考察 $x^m\sin(1/x)$ 在原点处的性态时必须直接回到差商定义：$m = 1$ 在原点连续但不可导，$m = 2$ 在原点可导且导数为 $0$（但导函数 $h_2'$ 在 $0$ 处并不连续，详见讲义习题 4.32）。</p>`
  },
  {
    id: "mfc-ch4-q5",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · Prop. 4.10 & Ex. 4.9 (Eq. (4.2)) Fundamental Trig/Exp Limits",
    sourceTagZh: "强化改编题 · 命题 4.10 与例 4.9（式 (4.2)）三大基本极限变形计算（禁用洛必达）",
    questionEn: String.raw`<p>Evaluate the following limits using Proposition 4.10, Example 4.9 (Eq. (4.2)), and algebraic manipulation (do <strong>not</strong> use L'Hôpital's Rule, which would be circular here per Remark 5.7!):</p>
    <p>(a) $\displaystyle\lim_{h\to 0} \frac{\sin(5h)}{3h}$ &emsp;&emsp; (b) $\displaystyle\lim_{h\to 0} \frac{e^{4h} - 1}{\sin(2h)}$ &emsp;&emsp; (c) $\displaystyle\lim_{h\to 0} \frac{1 - \cos h}{h^2}$</p>`,
    questionZh: String.raw`<p>仅利用第 4 章基本极限（命题 4.10 与例 4.9 式 (4.2)：$\lim_{u\to 0}\frac{\sin u}{u} = 1$、$\lim_{u\to 0}\frac{e^u - 1}{u} = 1$）与代数恒等变形计算下列极限（<strong>严禁</strong>使用洛必达法则，详见第 5 章注记 5.7 循环论证禁令！）：</p>
    <p>(a) $\displaystyle\lim_{h\to 0} \frac{\sin(5h)}{3h}$ &emsp;&emsp; (b) $\displaystyle\lim_{h\to 0} \frac{e^{4h} - 1}{\sin(2h)}$ &emsp;&emsp; (c) $\displaystyle\lim_{h\to 0} \frac{1 - \cos h}{h^2}$</p>`,
    hintEn: String.raw`Match each inner argument in the denominator! For (c), multiply top and bottom by $1 + \cos h$ and use the Pythagorean identity $1 - \cos^2 h = \sin^2 h$.`,
    hintZh: String.raw`(a)(b) 凑配同角分母以匹配基本极限结构；(c) 分子分母同乘 $1 + \cos h$，利用三角恒等式 $1 - \cos^2 h = \sin^2 h$ 化归为正弦基本极限。`,
    answerShortEn: String.raw`(a) $\frac{5}{3}$; (b) $2$; (c) $\frac{1}{2}$.`,
    answerShortZh: String.raw`(a) $\frac{5}{3}$；(b) $2$；(c) $\frac{1}{2}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Rescale the denominators to match the exact inner arguments of $\frac{\sin u}{u} \to 1$ (Proposition 4.10) and $\frac{e^u - 1}{u} \to 1$ (Example 4.9, Eq. (4.2)), and convert $1 - \cos h$ into $\sin^2 h$ via $1 + \cos h$.</p>
    <ol>
      <li><strong>Part (a):</strong> For $h \neq 0$, write $\frac{\sin(5h)}{3h} = \frac{5}{3} \cdot \frac{\sin(5h)}{5h}$. Setting $u = 5h$ ($u \to 0$ with $u \neq 0$), Proposition 4.10 gives $\frac{5}{3} \cdot 1 = \frac{5}{3}$.</li>
      <li><strong>Part (b):</strong> For $0 < |h| < \frac{\pi}{2}$ (so $\sin(2h) \neq 0$), rewrite
      $$\frac{e^{4h} - 1}{\sin(2h)} = \frac{4 \cdot \frac{e^{4h} - 1}{4h}}{2 \cdot \frac{\sin(2h)}{2h}} \xrightarrow[h\to 0]{\text{Ex. 4.9 (Eq. (4.2)) and Prop. 4.10}} \frac{4 \cdot 1}{2 \cdot 1} = 2.$$</li>
      <li><strong>Part (c):</strong> For $0 < |h| < \frac{\pi}{2}$, $\cos h > 0$, so $1 + \cos h > 0$. Multiplying numerator and denominator by $1 + \cos h$ yields
      $$\frac{1 - \cos h}{h^2} = \frac{1 - \cos^2 h}{h^2(1 + \cos h)} = \left(\frac{\sin h}{h}\right)^2 \cdot \frac{1}{1 + \cos h} \xrightarrow[h\to 0]{\text{Prop. 4.10}} 1^2 \cdot \frac{1}{1 + 1} = \frac{1}{2}.$$</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever L'Hôpital's Rule is forbidden on trigonometric or exponential limits at $0$, isolate blocks of the form $\frac{\sin(\alpha h)}{\alpha h} \to 1$, $\frac{e^{\beta h}-1}{\beta h} \to 1$, and $\frac{1-\cos h}{h^2} \to \frac{1}{2}$, then apply the Product and Quotient Laws.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 通过乘除常数凑配同角分母，将各因子化归为标准基本极限 $\frac{\sin u}{u} \to 1$（命题 4.10）与 $\frac{e^u - 1}{u} \to 1$（例 4.9，式 (4.2)）。</p>
    <ol>
      <li><strong>求 (a)：</strong> 当 $h \neq 0$ 时凑配分母 $5h$：$\frac{\sin(5h)}{3h} = \frac{5}{3}\cdot\frac{\sin(5h)}{5h}$。令 $u = 5h \to 0\ (u \neq 0)$，由命题 4.10 得极限为 $\frac{5}{3} \times 1 = \frac{5}{3}$。</li>
      <li><strong>求 (b)：</strong> 当 $0 < |h| < \frac{\pi}{2}$ 时 $\sin(2h) \neq 0$，上下同时除以 $h$ 并凑配各自变量：
      $$\frac{e^{4h} - 1}{\sin(2h)} = \frac{4 \cdot \frac{e^{4h} - 1}{4h}}{2 \cdot \frac{\sin(2h)}{2h}} \xrightarrow[h\to 0]{\text{例 4.9（式 (4.2)）与命题 4.10}} \frac{4 \times 1}{2 \times 1} = 2.$$</li>
      <li><strong>求 (c)：</strong> 当 $0 < |h| < \frac{\pi}{2}$ 时 $1 + \cos h > 0$，上下同乘 $1 + \cos h$ 化为正弦基本极限：
      $$\frac{1 - \cos h}{h^2} = \frac{1 - \cos^2 h}{h^2(1 + \cos h)} = \left(\frac{\sin h}{h}\right)^2 \cdot \frac{1}{1 + \cos h} \xrightarrow[h\to 0]{\text{命题 4.10}} 1^2 \times \frac{1}{1 + 1} = \frac{1}{2}.$$</li>
    </ol>
    <p><strong>方法总结：</strong> 熟记三大基本极限模块的代数变形（凑同角分母与 $1 - \cos h = \frac{\sin^2 h}{1+\cos h}$），可在不依赖洛必达法则的情况下直接解决初等三角与指数极限。</p>`
  },
  {
    id: "mfc-ch4-q6",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 4.5 Rules + Domain Discipline",
    sourceTagZh: "强化改编题 · 4.5 节最外层运算识别、三层链式法则与自然定义域标定",
    questionEn: String.raw`<p>For each function below, state its natural domain, identify the outermost differentiation rule, and compute its derivative:</p>
    <p>(a) $f(x) = e^{-2x}\cos(3x)$ &emsp;&emsp; (b) $g(x) = \dfrac{\log(2x - 1)}{x^2 + 1}$ &emsp;&emsp; (c) $k(x) = \sqrt{1 + \sin^2 x}$</p>`,
    questionZh: String.raw`<p>对下列每个初等函数，先明确写出其最大自然定义域并指明最外层求导法则，再求出导函数：</p>
    <p>(a) $f(x) = e^{-2x}\cos(3x)$ &emsp;&emsp; (b) $g(x) = \dfrac{\log(2x - 1)}{x^2 + 1}$ &emsp;&emsp; (c) $k(x) = \sqrt{1 + \sin^2 x}$</p>`,
    hintEn: String.raw`First check where logarithms have strictly positive arguments, where denominators are non-zero, and where square roots are positive; then determine the very last arithmetic or composition operation performed when evaluating the expression at $x$.`,
    hintZh: String.raw`先检查对数真数是否严格大于零、分母是否非零、偶次根号下是否恒正以确定自然定义域；再按“代入 $x$ 计算时的最后一步运算”锁定最外层求导法则。`,
    answerShortEn: String.raw`(a) $\mathbb{R}$, $-e^{-2x}(2\cos(3x)+3\sin(3x))$; (b) $(1/2,\infty)$, $\frac{2(x^2+1)-2x(2x-1)\log(2x-1)}{(2x-1)(x^2+1)^2}$; (c) $\mathbb{R}$, $\frac{\sin x\cos x}{\sqrt{1+\sin^2 x}}$.`,
    answerShortZh: String.raw`(a) $\mathbb{R}$，$-e^{-2x}(2\cos(3x)+3\sin(3x))$；(b) $(1/2,\infty)$，$\frac{2(x^2+1)-2x(2x-1)\log(2x-1)}{(2x-1)(x^2+1)^2}$；(c) $\mathbb{R}$，$\frac{\sin x\cos x}{\sqrt{1+\sin^2 x}}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Inspect inner domain restrictions ($\log u \implies u > 0$, $\sqrt{u} \implies u > 0$ for differentiability) first, then apply the rule corresponding to the outermost operation before using the Chain Rule on inner layers.</p>
    <ol>
      <li><strong>Part (a) — Domain $\mathbb{R}$, Outermost = Product Rule (+ Chain Rule):</strong>
      $$f'(x) = \big(e^{-2x}\big)'\cos(3x) + e^{-2x}\big(\cos(3x)\big)' = -2e^{-2x}\cos(3x) - 3e^{-2x}\sin(3x) = -e^{-2x}\big(2\cos(3x) + 3\sin(3x)\big).$$</li>
      <li><strong>Part (b) — Domain $(1/2, \infty)$ (from $2x - 1 > 0$; $x^2 + 1 \ge 1 > 0$), Outermost = Quotient Rule (+ Chain Rule $(\log(2x-1))' = \frac{2}{2x-1}$):</strong>
      $$g'(x) = \frac{\frac{2}{2x - 1}(x^2 + 1) - 2x\log(2x - 1)}{(x^2 + 1)^2} = \frac{2(x^2 + 1) - 2x(2x - 1)\log(2x - 1)}{(2x - 1)(x^2 + 1)^2}, \qquad x > \frac{1}{2}.$$</li>
      <li><strong>Part (c) — Domain $\mathbb{R}$ (since $1 + \sin^2 x \ge 1 > 0$ for all $x \in \mathbb{R}$), Outermost = Square-Root Chain Rule (+ inner $(\sin^2 x)' = 2\sin x\cos x$):</strong>
      $$k'(x) = \frac{1}{2\sqrt{1 + \sin^2 x}} \cdot \big(1 + \sin^2 x\big)' = \frac{2\sin x\cos x}{2\sqrt{1 + \sin^2 x}} = \frac{\sin x\cos x}{\sqrt{1 + \sin^2 x}}.$$</li>
    </ol>
    <p><strong>Method Summary:</strong> Always pair every derivative calculation with its domain of validity, and peel composite functions strictly from the outermost operation inward.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 先排查对数真数、分母与根号被开方数的正负性标定自然定义域，再按“最后一步运算”选定最外层法则并向内递推链式法则。</p>
    <ol>
      <li><strong>(a) 自然定义域 $\mathbb{R}$，最外层：乘积法则（内嵌链式法则）：</strong>
      $$f'(x) = -2e^{-2x}\cos(3x) + e^{-2x}\big(-3\sin(3x)\big) = -e^{-2x}\big(2\cos(3x) + 3\sin(3x)\big).$$</li>
      <li><strong>(b) 自然定义域 $\left(\frac{1}{2}, \infty\right)$（由真数 $2x - 1 > 0$ 决定，分母 $x^2 + 1 > 0$ 恒成立），最外层：商法则（分子含链式法则 $\frac{2}{2x-1}$）：</strong>
      $$g'(x) = \frac{\frac{2}{2x - 1}(x^2 + 1) - 2x\log(2x - 1)}{(x^2 + 1)^2} = \frac{2(x^2 + 1) - 2x(2x - 1)\log(2x - 1)}{(2x - 1)(x^2 + 1)^2}, \qquad x > \frac{1}{2}.$$</li>
      <li><strong>(c) 自然定义域 $\mathbb{R}$（因 $1 + \sin^2 x \ge 1 > 0$ 在全实轴恒正），三层链式法则 $\sqrt{u} \leftarrow 1 + v^2 \leftarrow \sin x$：</strong>
      $$k'(x) = \frac{1}{2\sqrt{1 + \sin^2 x}} \cdot (2\sin x \cdot \cos x) = \frac{\sin x\cos x}{\sqrt{1 + \sin^2 x}}.$$</li>
    </ol>
    <p><strong>方法总结：</strong> 复杂初等函数求导的标准动作是“先定自然定义域 $\to$ 识别最外层运算搭主干 $\to$ 逐层调用链式法则并化简”。</p>`
  },
  {
    id: "mfc-ch4-q7",
    type: "mcq",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · Ex. 4.19 & Week 2 Seminar 1 Domain Error Diagnosis",
    sourceTagZh: "强化改编题 · 例 4.19 与 Week 2 Seminar 1 约分扩大定义域错解诊断",
    questionEn: String.raw`<p>A student writes the following solution for differentiating $f(x) = \dfrac{x^3 + 2x}{x}$:</p>
    <blockquote>"Simplifying gives $f(x) = x^2 + 2$, so $f'(x) = 2x$ for all $x \in \mathbb{R}$; in particular $f'(0) = 0$."</blockquote>
    <p>Which diagnosis is completely accurate?</p>
    <ul>
      <li><strong>(A)</strong> The student's solution is completely correct because $x^3 + 2x = x(x^2 + 2)$ is an algebraic identity on $\mathbb{R}$.</li>
      <li><strong>(B)</strong> Algebraic cancellation is illegal before differentiating; one MUST use the Quotient Rule, which gives a different formula even for $x \neq 0$.</li>
      <li><strong>(C)</strong> Simplifying $f(x) = x^2 + 2$ is valid ONLY on the original domain $x \neq 0$, giving $f'(x) = 2x$ for $x \neq 0$, while $0 \notin \operatorname{dom}(f)$ so $f'(0)$ is undefined.</li>
      <li><strong>(D)</strong> By setting $h \to 0$ in the difference quotient, $f'(0) = 2$ instead of $0$.</li>
    </ul>`,
    questionZh: String.raw`<p>某同学在求函数 $f(x) = \dfrac{x^3 + 2x}{x}$ 的导数时写道：</p>
    <blockquote>“约分得 $f(x) = x^2 + 2$，故对一切 $x \in \mathbb{R}$ 均有 $f'(x) = 2x$，特别地 $f'(0) = 0$。”</blockquote>
    <p>以下哪项诊断完全准确？</p>
    <ul>
      <li><strong>(A)</strong> 该同学解答完全正确，因为 $x^3 + 2x = x(x^2 + 2)$ 在 $\mathbb{R}$ 上恒成立。</li>
      <li><strong>(B)</strong> 求导前严禁做代数约分，必须硬套商法则，且商法则在 $x \neq 0$ 处会给出不同的导数结果。</li>
      <li><strong>(C)</strong> 化简 $f(x) = x^2 + 2$ 在原定义域 $x \neq 0$ 上完全合法且高效，可得 $f'(x) = 2x\ (x \neq 0)$；但 $0 \notin \operatorname{dom}(f)$，故 $f'(0)$ 根本不存在（无定义）！</li>
      <li><strong>(D)</strong> 用差商极限可算出 $f'(0) = 2$ 而非 $0$。</li>
    </ul>`,
    hintEn: String.raw`Compare Example 4.19: check the natural domain of the original fraction before cancelling $x$, and ask whether Definition 4.2 can be applied at a point outside $\operatorname{dom}(f)$.`,
    hintZh: String.raw`对照讲义例 4.19：先检查约分前原分式的自然定义域，再思考不在原函数定义域内的点能否定义导数。`,
    answerShortEn: String.raw`(C)`,
    answerShortZh: String.raw`(C)`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Algebraic cancellation before differentiating is valid on the open domain where the original function is defined, but it can never add excluded points to the domain of $f$ or $f'$.</p>
    <ol>
      <li><strong>Original domain check:</strong> As emphasised in Example 4.19 and Week 2 Seminar 1, the natural domain of $f(x) = \frac{x^3 + 2x}{x}$ is $D = \mathbb{R} \setminus \{0\}$.</li>
      <li><strong>Validity of simplification on $D$:</strong> On the open set $D = \mathbb{R} \setminus \{0\}$, $f(x) = x^2 + 2$ holds identically, so differentiating on $D$ legitimately gives $f'(x) = 2x$ for all $x \neq 0$ (matching the Quotient Rule $\frac{(3x^2+2)x - (x^3+2x)}{x^2} = 2x$ for $x \neq 0$).</li>
      <li><strong>Exclusion of $x = 0$:</strong> Since $0 \notin D$, $f(0)$ is undefined, so the difference quotient at $0$ cannot be formed and $f'(0)$ does not exist. Hence <strong>(C)</strong> is correct.</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever you simplify a rational expression before differentiating, record the original domain restriction ($x \neq x_0$) first and carry it over to the final derivative formula.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 求导前先做代数约分在原定义域内部完全合法，但约分绝不会自动扩大原函数及导函数的定义域。</p>
    <ol>
      <li><strong>确定原函数自然定义域：</strong> 正如讲义例 4.19 与 Week 2 Seminar 1 所强调，原函数 $f(x) = \frac{x^3 + 2x}{x}$ 的自然定义域是 $D = \mathbb{R} \setminus \{0\}$。</li>
      <li><strong>开集 $D$ 上的合法化简：</strong> 在开集 $D$ 上恒有 $f(x) = x^2 + 2$，因此先约分再求导在 $x \neq 0$ 上完全合法且结果与商法则一致（$f'(x) = 2x,\ x \neq 0$）。</li>
      <li><strong>排除定义域外点 $x = 0$：</strong> 因 $0 \notin D$，$f(0)$ 无定义，差商 $\frac{f(0+h)-f(0)}{h}$ 无从谈起，$f'(0)$ 自然不存在。故正确选项为 <strong>(C)</strong>。</li>
    </ol>
    <p><strong>方法总结：</strong> 凡求导前先做约分或对数恒等变形，第一步必须先写下原函数的自然定义域限制，并在最终导数表达式旁显式保留该限制条件。</p>`
  },
  {
    id: "mfc-ch4-q8",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Thm. 4.17 & 4.21 Abstract Table Differentiation",
    sourceTagZh: "强化改编题 · 定理 4.17 与 4.21 抽象函数数值表求乘积、商与复合导数",
    questionEn: String.raw`<p>Suppose $f, g : \mathbb{R} \to \mathbb{R}$ are differentiable functions satisfying</p>
    $$f(1) = 2, \quad f'(1) = -3, \quad g(1) = 1, \quad g'(1) = 4, \quad f(2) = 5, \quad f'(2) = 6.$$
    <p>Compute the exact values of: (a) $(fg)'(1)$;&emsp;(b) $(f/g)'(1)$;&emsp;(c) $(f \circ f)'(1)$.</p>`,
    questionZh: String.raw`<p>设 $f, g : \mathbb{R} \to \mathbb{R}$ 为可导函数，且已知单点数值表：</p>
    $$f(1) = 2, \quad f'(1) = -3, \quad g(1) = 1, \quad g'(1) = 4, \quad f(2) = 5, \quad f'(2) = 6.$$
    <p>求下列导数在 $x = 1$ 处的精确值：(a) $(fg)'(1)$；&emsp;(b) $(f/g)'(1)$；&emsp;(c) $(f \circ f)'(1)$。</p>`,
    hintEn: String.raw`Apply the Product Rule (Theorem 4.15), Quotient Rule (Theorem 4.17), and Chain Rule (Theorem 4.21); in (c), pay close attention to which point the outer derivative $f'$ is evaluated at.`,
    hintZh: String.raw`分别套用乘积法则（定理 4.15）、商法则（定理 4.17）与链式法则（定理 4.21）；第 (c) 问特别注意外层导数 $f'$ 应当在哪个自变量点处取值。`,
    answerShortEn: String.raw`(a) $5$; (b) $-11$; (c) $-18$.`,
    answerShortZh: String.raw`(a) $5$；(b) $-11$；(c) $-18$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Write out the symbolic formula for the Product, Quotient, and Chain Rules at $x = 1$ before substituting numerical values from the table, taking care to evaluate the outer derivative in $(f \circ f)'(1)$ at the inner output $f(1)$.</p>
    <ol>
      <li><strong>Part (a) — Product Rule (Theorem 4.15):</strong> $(fg)'(1) = f'(1)g(1) + f(1)g'(1) = (-3)(1) + (2)(4) = -3 + 8 = 5$.</li>
      <li><strong>Part (b) — Quotient Rule (Theorem 4.17, $g(1) = 1 \neq 0$):</strong> $(f/g)'(1) = \frac{f'(1)g(1) - f(1)g'(1)}{g(1)^2} = \frac{(-3)(1) - (2)(4)}{1^2} = -11$.</li>
      <li><strong>Part (c) — Chain Rule (Theorem 4.21):</strong> $(f \circ f)'(1) = f'\big(f(1)\big)\cdot f'(1) = f'(2)\cdot (-3) = 6 \cdot (-3) = -18$.</li>
    </ol>
    <p><strong>Method Summary:</strong> In abstract table problems, distractions like $f(2) = 5$ are included to test whether you distinguish the inner value $f(1) = 2$ (where the outer derivative $f'$ is evaluated) from $[f'(1)]^2$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 先完整写出乘积法则、商法则与链式法则在 $x = 1$ 处的符号公式再查表代值，特别注意复合求导中外层导数需在内层函数值 $f(1)$ 处取值。</p>
    <ol>
      <li><strong>(a) 乘积法则（定理 4.15）：</strong> $(fg)'(1) = f'(1)g(1) + f(1)g'(1) = (-3)\times 1 + 2\times 4 = 5$。</li>
      <li><strong>(b) 商法则（定理 4.17，$g(1) = 1 \neq 0$）：</strong> $(f/g)'(1) = \frac{f'(1)g(1) - f(1)g'(1)}{[g(1)]^2} = \frac{(-3)\times 1 - 2\times 4}{1^2} = -11$。</li>
      <li><strong>(c) 链式法则（定理 4.21）：</strong> $(f \circ f)'(1) = f'\big(f(1)\big)\cdot f'(1) = f'(2)\cdot (-3) = 6 \times (-3) = -18$。</li>
    </ol>
    <p><strong>方法总结：</strong> 抽象函数数值表求导题常设置冗余干扰项（如本题的 $f(2) = 5$），只要严格按定理 4.21 写出 $f'(g(1))\cdot g'(1)$ 即可避免误算为 $f'(1)\cdot g'(1)$。</p>`
  },
  {
    id: "mfc-ch4-q9",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Ch. 4 Conceptual True / False",
    sourceTagZh: "强化改编题 · 第 4 章可导性概念正误辨析与反例构造",
    questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong> (prove if True, give a concrete counterexample if False):</p>
    <ol>
      <li>If $f : \mathbb{R} \to \mathbb{R}$ is not continuous at $a \in \mathbb{R}$, then $f$ cannot be differentiable at $a$.</li>
      <li>If neither $f : \mathbb{R} \to \mathbb{R}$ nor $g : \mathbb{R} \to \mathbb{R}$ is differentiable at $0$, then $f + g$ cannot be differentiable at $0$.</li>
      <li>If $f : \mathbb{R} \to \mathbb{R}$ is differentiable at $0$, then $|f|$ is also differentiable at $0$.</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列三个命题的<strong>真假（True / False）</strong>（真则给出证明，假则举出具体反例）：</p>
    <ol>
      <li>若函数 $f : \mathbb{R} \to \mathbb{R}$ 在点 $a$ 处不连续，则 $f$ 在点 $a$ 处一定不可导。</li>
      <li>若 $f : \mathbb{R} \to \mathbb{R}$ 与 $g : \mathbb{R} \to \mathbb{R}$ 在 $x = 0$ 处均不可导，则它们的和 $f + g$ 在 $x = 0$ 处也一定不可导。</li>
      <li>若 $f : \mathbb{R} \to \mathbb{R}$ 在 $x = 0$ 处可导，则 $|f|$ 在 $x = 0$ 处也一定可导。</li>
    </ol>`,
    hintEn: String.raw`For (1), recall the contrapositive of Theorem 4.7; for (2) and (3), consider how functions with a corner at the origin (Example 4.8) behave under addition or when taking the absolute value of a smooth line passing through the origin.`,
    hintZh: String.raw`第 (1) 问回顾定理 4.7 的逆否命题；第 (2)(3) 问围绕例 4.8 中在原点处带折角尖点的函数思考：两个不可导函数相加能否抵消尖点？光滑直线过零点后再取绝对值会产生什么现象？`,
    answerShortEn: String.raw`1: True (contrapositive of Theorem 4.7); 2: False ($f(x)=|x|,\ g(x)=-|x|$); 3: False ($f(x)=x \implies |f|(x)=|x|$).`,
    answerShortZh: String.raw`1：真（定理 4.7 逆否命题）；2：假（反例 $|x|$ 与 $-|x|$）；3：假（反例 $f(x)=x \implies |f|(x)=|x|$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Use the contrapositive of Theorem 4.7 for statement 1, and use the canonical corner function $|x|$ from Example 4.8 to construct counterexamples for statements 2 and 3.</p>
    <ol>
      <li><strong>Statement 1 — True:</strong> By Theorem 4.7, if $f$ is differentiable at $a$, then $f$ is continuous at $a$. Taking the contrapositive, if $f$ is not continuous at $a$, then $f$ is not differentiable at $a$.</li>
      <li><strong>Statement 2 — False:</strong> Take $f(x) = |x|$ and $g(x) = -|x|$. Neither is differentiable at $0$ (Example 4.8), yet $(f + g)(x) = 0$ for all $x \in \mathbb{R}$, which is differentiable at $0$ with $(f+g)'(0) = 0$.</li>
      <li><strong>Statement 3 — False:</strong> Take $f(x) = x$, which is differentiable at $0$ ($f'(0) = 1$). However, $|f|(x) = |x|$ is NOT differentiable at $0$ (Example 4.8). <em>(Note: when $f(a) = 0$ and $f$ is differentiable at $a$, $|f|$ is differentiable at $a$ if and only if $f'(a) = 0$—proved as an iff criterion in Exercise 4.33.)</em></li>
    </ol>
    <p><strong>Method Summary:</strong> Linearity of differentiation (Theorem 4.13) is a one-way implication (differentiable $\implies$ sum is differentiable); non-differentiable corners can cancel in a sum, and applying $|\cdot|$ folds any transversal zero crossing into a non-differentiable corner.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 第 1 问直接调用定理 4.7 的逆否命题；第 2、3 问利用例 4.8 的标准折角函数 $|x|$ 构造抵消反例与绝对值翻折反例。</p>
    <ol>
      <li><strong>命题 1 —— True（真）：</strong> 这是定理 4.7（“可导必连续”）的标准<strong>逆否命题</strong>，与原定理逻辑等价（分段函数在拼接点不连续时可由此直接判定不可导）。</li>
      <li><strong>命题 2 —— False（假）：</strong> 取 $f(x) = |x|$，$g(x) = -|x|$。由例 4.8 知二者在 $0$ 处均不可导，但 $(f + g)(x) \equiv 0$ 是常值函数，在 $0$ 处可导且导数为 $0$。</li>
      <li><strong>命题 3 —— False（假）：</strong> 取最简单的可导函数 $f(x) = x$（$f'(0) = 1$），然而 $|f|(x) = |x|$ 在 $x = 0$ 处产生折角尖点不可导（例 4.8）。<em>（注：当 $f(a) = 0$ 且 $f$ 在 $a$ 处可导时，$|f|$ 在 $a$ 处可导当且仅当 $f'(a) = 0$，完整充要条件证明见讲义习题 4.33。）</em></li>
    </ol>
    <p><strong>方法总结：</strong> 辨析可导性真假命题时，紧扣“可导必连续（逆否：不连续必不可导）”与原点尖点模型 $|x|$ 即可迅速判定。</p>`
  },
  {
    id: "mfc-ch4-q10",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam · 2024–25 Q1(b)(i) & 2025–26 Q1(c) Differentiability Justification + Examiner Feedback",
    sourceTagZh: "历年真题 · 2024–25 Q1(b)(i) 与 2025–26 Q1(c) 可导域严格论证与端点差商检验（含考官 Feedback 扣分警示）",
    questionEn: String.raw`<p><strong>(2024–25 Q1(b)(i) &amp; 2025–26 Q1(c) Past Exam Questions)</strong> Determine at which points of their domains the following functions are differentiable and not differentiable, and where they are differentiable, compute their derivatives:</p>
    <ol>
      <li>Given $\alpha > 0$ and $I = [0, +\infty)$, $f : I \to \mathbb{R},\ x \mapsto \big(1 + \alpha\sqrt{x}\big)^3$.</li>
      <li>$g : \mathbb{R} \to \mathbb{R},\ x \mapsto \log\!\big(1 + x^2 e^{3x}\big)$.</li>
    </ol>
    <p>Also explain why the common student reasoning <em>"compute the derivative formula first, then conclude $f$ is non-differentiable wherever the formula is undefined"</em> was heavily penalised in the 2024–25 and 2025–26 Official Examiner Feedback.</p>`,
    questionZh: String.raw`<p><strong>（2024–25 Q1(b)(i) 与 2025–26 Q1(c) 期末真题联考）</strong> 确定下列函数在其定义域的哪些点上可导、哪些点上不可导，并在可导点处求出导函数：</p>
    <ol>
      <li>给定 $\alpha > 0$ 及 $I = [0, +\infty)$，$f : I \to \mathbb{R},\ x \mapsto \big(1 + \alpha\sqrt{x}\big)^3$。</li>
      <li>$g : \mathbb{R} \to \mathbb{R},\ x \mapsto \log\!\big(1 + x^2 e^{3x}\big)$。</li>
    </ol>
    <p>并结合 2024–25 与 2025–26 官方考官 Feedback，说明为什么<em>“先套公式算出导数表达式，再以公式无意义来断言该点不可导（或倒推可导域）”</em>会被判定为严重逻辑错误。</p>`,
    hintEn: String.raw`In (1), use the Chain and Power Rules to establish differentiability on $(0, +\infty)$ first, then test the boundary endpoint $x = 0$ directly from Definition 4.2 via the right-hand difference quotient $\frac{f(h)-f(0)}{h}$ as $h \to 0^+$. In (2), check the range of $1 + x^2 e^{3x}$ relative to $(0, +\infty)$ before differentiating.`,
    hintZh: String.raw`第 (1) 问先由幂法则与链式法则论证开区间 $(0, +\infty)$ 上的可导性，再对闭端点 $x = 0$ 直接按导数定义 4.2 考察右差商 $\frac{f(h)-f(0)}{h}\ (h \to 0^+)$；第 (2) 问先验证真数 $1 + x^2 e^{3x}$ 的取值范围落在 $(0, +\infty)$ 内再求导。`,
    answerShortEn: String.raw`(1) Differentiable on $(0, +\infty)$, not differentiable at $\{0\}$, $f'(x) = \frac{3\alpha(1+\alpha\sqrt{x})^2}{2\sqrt{x}}$ ($x > 0$); (2) Differentiable on all of $\mathbb{R}$ (non-differentiable at $\emptyset$), $g'(x) = \frac{x(2+3x)e^{3x}}{1+x^2 e^{3x}}$.`,
    answerShortZh: String.raw`(1) 在 $(0, +\infty)$ 上可导，不可导点集为 $\{0\}$，$f'(x) = \frac{3\alpha(1+\alpha\sqrt{x})^2}{2\sqrt{x}}\ (x > 0)$；(2) 在整个 $\mathbb{R}$ 上处处可导（不可导点集为 $\emptyset$），$g'(x) = \frac{x(2+3x)e^{3x}}{1+x^2 e^{3x}}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Establish differentiability <em>before</em> differentiating where the Chain Rule applies, and whenever an inner function fails to be differentiable at a boundary point (such as $\sqrt{x}$ at $x = 0$), test differentiability at that point directly from Definition 4.2.</p>
    <ol>
      <li><strong>Function $f(x) = (1 + \alpha\sqrt{x})^3$ on $I = [0, +\infty)$ ($\alpha > 0$, 2024–25 Q1(b)(i)):</strong>
        <ul>
          <li><em>Differentiability on $(0, +\infty)$ via rules FIRST:</em> On the open interval $(0, +\infty)$, $x \mapsto \sqrt{x} = x^{1/2}$ is differentiable, so by Linearity ($u(x) = 1 + \alpha\sqrt{x}$, Theorem 4.13), the integer Power Rule ($y \mapsto y^3$), and the Chain Rule (Theorem 4.21), $f$ is <strong>differentiable at every $x \in (0, +\infty)$</strong> with
          $$f'(x) = 3\big(1 + \alpha\sqrt{x}\big)^2 \cdot \frac{\alpha}{2\sqrt{x}} = \frac{3\alpha\big(1 + \alpha\sqrt{x}\big)^2}{2\sqrt{x}}, \qquad x > 0.$$</li>
          <li><em>Testing the endpoint $x = 0$ directly from Definition 4.2:</em> At $x = 0$, $\sqrt{x}$ is not differentiable, so the Chain Rule does not apply (and cannot by itself prove non-differentiability!). Forming the right-hand difference quotient for $h > 0$ gives
          $$\frac{f(h) - f(0)}{h} = \frac{(1 + \alpha\sqrt{h})^3 - 1}{h} = \frac{3\alpha\sqrt{h} + 3\alpha^2 h + \alpha^3 h^{3/2}}{h} = \frac{3\alpha}{\sqrt{h}} + 3\alpha^2 + \alpha^3\sqrt{h} \xrightarrow{h\to 0^+} +\infty$$
          since $\alpha > 0$. Because no finite limit exists, $f$ is <strong>not differentiable at $x = 0$</strong> (the set of non-differentiable points in $I$ is <strong>$\{0\}$</strong>).</li>
        </ul>
      </li>
      <li><strong>Function $g(x) = \log(1 + x^2 e^{3x})$ on $\mathbb{R}$ (2025–26 Q1(c)):</strong>
        <ul>
          <li><em>Differentiability justification FIRST:</em> By the Product and Chain Rules, $v(x) = 1 + x^2 e^{3x}$ is differentiable on $\mathbb{R}$. Since $x^2 \ge 0$ and $e^{3x} > 0$, we have $v(x) = 1 + x^2 e^{3x} \ge 1 > 0$ for all $x \in \mathbb{R}$. Since $\log y$ is differentiable on $(0, +\infty)$, the Chain Rule implies $g$ is <strong>differentiable at every point of $\mathbb{R}$</strong> and <strong>has no points of non-differentiability ($\emptyset$)</strong>.</li>
          <li><em>Derivative computation:</em> For all $x \in \mathbb{R}$,
          $$g'(x) = \frac{(1 + x^2 e^{3x})'}{1 + x^2 e^{3x}} = \frac{2x e^{3x} + 3x^2 e^{3x}}{1 + x^2 e^{3x}} = \frac{x(2 + 3x)e^{3x}}{1 + x^2 e^{3x}}.$$</li>
        </ul>
      </li>
      <li><strong>Examiner Feedback Explanation (2024–25 &amp; 2025–26):</strong> Differentiation rules are strictly <em>one-way sufficient conditions</em>: computing $\frac{3\alpha(1+\alpha\sqrt{x})^2}{2\sqrt{x}}$ assumes $x > 0$ from the outset, so pointing to $\frac{1}{\sqrt{0}}$ being undefined does NOT logically prove $f'(0)$ fails to exist (compare $(\sqrt{x})^4 = x^2$ on $[0, \infty)$, where $\sqrt{x}$ is non-differentiable at $0$ yet the composite IS differentiable at $0$!). Conversely, in (2), candidates must justify differentiability before differentiating and explicitly state that the non-differentiable set is $\emptyset$.</li>
    </ol>
    <p><strong>Method Summary:</strong> Always (i) justify differentiability on the open regular set via Theorem 4.21 before computing derivatives, (ii) test singular or boundary points directly via Definition 4.2, and (iii) state both the differentiable set and the non-differentiable set ($\{0\}$ in Part 1, $\emptyset$ in Part 2).</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 严格遵循考官评分准则——在光滑开集上“先证可导、后算导数”，而在内层函数不可导的边界点（如 $x = 0$ 处的 $\sqrt{x}$）必须直接回到导数定义 4.2 检验差商极限。</p>
    <ol>
      <li><strong>分析 $f(x) = (1 + \alpha\sqrt{x})^3\ (x \in [0, +\infty),\ \alpha > 0\text{，2024–25 Q1(b)(i)})$：</strong>
        <ul>
          <li><em>第一步（开区间 $(0, +\infty)$ 上先证可导再求导）：</em> 在 $(0, +\infty)$ 上 $x \mapsto \sqrt{x}$ 处处可导，故由线性法则（$u(x) = 1 + \alpha\sqrt{x}$，定理 4.13）、正整数幂法则（$y \mapsto y^3$）与链式法则（定理 4.21），$f$ <strong>在 $(0, +\infty)$ 的每一点处均可导</strong>，且导数为：
          $$f'(x) = 3\big(1 + \alpha\sqrt{x}\big)^2 \cdot \frac{\alpha}{2\sqrt{x}} = \frac{3\alpha\big(1 + \alpha\sqrt{x}\big)^2}{2\sqrt{x}}, \qquad x > 0.$$</li>
          <li><em>第二步（端点 $x = 0$ 处按定义 4.2 检验右差商）：</em> 在 $x = 0$ 处内层 $\sqrt{x}$ 不可导，链式法则前提不满足（注意：法则不适用本身并不能证明复合函数不可导！）。对 $h > 0$ 直接展开 $0$ 处的右差商：
          $$\frac{f(h) - f(0)}{h} = \frac{(1 + \alpha\sqrt{h})^3 - 1}{h} = \frac{3\alpha\sqrt{h} + 3\alpha^2 h + \alpha^3 h^{3/2}}{h} = \frac{3\alpha}{\sqrt{h}} + 3\alpha^2 + \alpha^3\sqrt{h} \xrightarrow{h\to 0^+} +\infty$$
          （因 $\alpha > 0$）。右差商发散至 $+\infty$，有限极限不存在，故 $f$ <strong>在 $x = 0$ 处不可导</strong>（不可导点集为 <strong>$\{0\}$</strong>）。</li>
        </ul>
      </li>
      <li><strong>分析 $g(x) = \log(1 + x^2 e^{3x})\ (x \in \mathbb{R}\text{，2025–26 Q1(c)})$：</strong>
        <ul>
          <li><em>第一步（先论证可导性）：</em> 由乘积与链式法则，内层函数 $v(x) = 1 + x^2 e^{3x}$ 在 $\mathbb{R}$ 上处处可导，且因 $x^2 \ge 0, e^{3x} > 0$ 恒有 $v(x) \ge 1 > 0$。外层自然对数 $\log y$ 在 $(0, +\infty)$ 上可导，故复合函数 $g$ <strong>在 $\mathbb{R}$ 上处处可导，无不可导点（不可导点集为 $\emptyset$）</strong>。</li>
          <li><em>第二步（计算导数）：</em> 由链式法则与乘积法则，对一切 $x \in \mathbb{R}$：
          $$g'(x) = \frac{(x^2 e^{3x})'}{1 + x^2 e^{3x}} = \frac{2x e^{3x} + 3x^2 e^{3x}}{1 + x^2 e^{3x}} = \frac{x(2 + 3x)e^{3x}}{1 + x^2 e^{3x}}.$$</li>
        </ul>
      </li>
      <li><strong>2024–25 &amp; 2025–26 考官 Feedback 逻辑剖析：</strong> 求导法则只是单向充分条件——写出 $\frac{3\alpha(1+\alpha\sqrt{x})^2}{2\sqrt{x}}$ 时已预设了 $x > 0$，仅凭公式中 $\frac{1}{\sqrt{0}}$ 无定义来断言 $f'(0)$ 不存在被考官批为 <em>“very incorrect”</em>（反例：$(\sqrt{x})^4 = x^2$ 在 $x = 0$ 处内层不可导，但复合函数依然可导！）；而在第 (2) 问中，必须先论证可导性再算导数，并显式答出“不可导点集为 $\emptyset$”。</li>
    </ol>
    <p><strong>方法总结：</strong> 凡真题要求确定可导点与不可导点，标准动作是：光滑开集先引用链式/四则定理证可导再算公式，边界奇点用差商定义 4.2 实测极限，最后完整写出可导点集与不可导点集（如 $\{0\}$ 或 $\emptyset$）。</p>`
  },
  {
    id: "mfc-ch4-q11",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam · 2019–20 Q7(a) & Q8(b) Difference-Quotient Recognition & Higher Derivative",
    sourceTagZh: "历年真题 · 2019–20 Q7(a) 与 Q8(b) 差商极限结构识别与二阶导数求值",
    questionEn: String.raw`<p><strong>(2019–20 J1RAC Final Exam Q7(a) [5 marks] &amp; Q8(b) [8 marks])</strong></p>
    <ol>
      <li>For a continuous, differentiable function $f$ with $f(4) = 5$ and $f'(4) = 3$, determine
      $$\lim_{x\to 4} \frac{f(x) - 5}{\sqrt{x} - 2}.$$</li>
      <li>If $g(x) = \displaystyle\lim_{t\to x} \frac{\sec t - \sec x}{t - x}$, find the exact value of $g'\!\left(\frac{\pi}{4}\right)$.</li>
    </ol>`,
    questionZh: String.raw`<p><strong>（2019–20 学年 J1RAC 期末真题 Q7(a) [5 分] &amp; Q8(b) [8 分]）</strong></p>
    <ol>
      <li>设函数 $f$ 连续且可导，满足 $f(4) = 5$ 且 $f'(4) = 3$，求极限：
      $$\lim_{x\to 4} \frac{f(x) - 5}{\sqrt{x} - 2}.$$</li>
      <li>设函数 $g(x)$ 由极限 $g(x) = \displaystyle\lim_{t\to x} \frac{\sec t - \sec x}{t - x}$ 定义，求 $g'\!\left(\frac{\pi}{4}\right)$ 的精确值。</li>
    </ol>`,
    hintEn: String.raw`In (1), replace $5$ by $f(4)$ and rationalise the denominator $\sqrt{x} - 2$ so that the standard difference quotient at $x = 4$ appears. In (2), recognise $\lim_{t\to x}\frac{\sec t - \sec x}{t - x}$ via Definition 4.2 before differentiating a second time.`,
    hintZh: String.raw`第 (1) 问把分子中的 $5$ 还原为 $f(4)$，并对分母 $\sqrt{x} - 2$ 共轭有理化凑出 $x = 4$ 处的标准差商；第 (2) 问先由导数定义 4.2 识别出 $g(x)$ 代表哪个初等函数的导数，再对其求导并代入 $\frac{\pi}{4}$。`,
    answerShortEn: String.raw`(1) $12$; (2) $g(x) = \sec x\tan x$, $g'(\pi/4) = 3\sqrt{2}$.`,
    answerShortZh: String.raw`(1) $12$；(2) $g(x) = \sec x\tan x$，$g'(\pi/4) = 3\sqrt{2}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Both problems test structural recognition of Definition 4.2: reshape (1) into $\frac{f(x)-f(4)}{x-4}(\sqrt{x}+2)$, and identify $g(x)$ in (2) as $(\sec x)'$ so $g'(\pi/4) = (\sec x)''|_{x=\pi/4}$.</p>
    <ol>
      <li><strong>Evaluating $\lim_{x\to 4}\frac{f(x)-5}{\sqrt{x}-2}$ [5 marks]:</strong> Since $f(4) = 5$, for $x > 0$ with $x \neq 4$ we multiply numerator and denominator by $\sqrt{x} + 2 > 0$:
      $$\frac{f(x) - 5}{\sqrt{x} - 2} = \frac{f(x) - f(4)}{(\sqrt{x} - 2)(\sqrt{x} + 2)}\big(\sqrt{x} + 2\big) = \frac{f(x) - f(4)}{x - 4}\cdot\big(\sqrt{x} + 2\big).$$
      Since $f$ is differentiable at $4$, $\lim_{x\to 4}\frac{f(x)-f(4)}{x-4} = f'(4) = 3$, and by continuity $\lim_{x\to 4}(\sqrt{x} + 2) = 4$. By the Product Law of limits (Theorem 3.11),
      $$\lim_{x\to 4}\frac{f(x) - 5}{\sqrt{x} - 2} = f'(4)\cdot 4 = 3 \times 4 = \mathbf{12}.$$</li>
      <li><strong>Finding $g'(\pi/4)$ [8 marks]:</strong> By Definition 4.2 (with $h = t - x \to 0$),
      $$g(x) = \lim_{t\to x}\frac{\sec t - \sec x}{t - x} = (\sec x)' = \left(\frac{1}{\cos x}\right)' = \frac{\sin x}{\cos^2 x} = \sec x \tan x.$$
      Differentiating $g(x) = \sec x \tan x$ a second time via the Product Rule (knowing $(\sec x)' = \sec x\tan x$ and $(\tan x)' = \sec^2 x$) gives
      $$g'(x) = (\sec x\tan x)\tan x + \sec x(\sec^2 x) = \sec x\tan^2 x + \sec^3 x.$$
      At $x = \frac{\pi}{4}$, we have $\cos(\pi/4) = \frac{1}{\sqrt{2}} \implies \sec(\pi/4) = \sqrt{2}$ and $\tan(\pi/4) = 1$, hence
      $$g'\!\left(\frac{\pi}{4}\right) = \sqrt{2}(1)^2 + (\sqrt{2})^3 = \sqrt{2} + 2\sqrt{2} = \mathbf{3\sqrt{2}}.$$</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever a limit involves $f(x) - f(a)$ divided by an algebraic expression that vanishes at $a$, factor or rationalise to isolate the standard difference quotient $\frac{f(x)-f(a)}{x-a} \to f'(a)$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 两题均考查对导数定义 4.2 差商结构的逆向识别：第 (1) 问通过共轭有理化凑出 $\frac{f(x)-f(4)}{x-4}$；第 (2) 问先认出极限即 $(\sec x)'$，从而将问题转化为求 $\sec x$ 在 $\frac{\pi}{4}$ 处的二阶导数。</p>
    <ol>
      <li><strong>求 $\lim_{x\to 4}\frac{f(x)-5}{\sqrt{x}-2}$ [5 分]：</strong> 注意到 $f(4) = 5$，对 $x > 0,\ x \neq 4$，分子分母同乘共轭根式 $\sqrt{x} + 2$ 凑配 $x = 4$ 处的标准差商：
      $$\frac{f(x) - 5}{\sqrt{x} - 2} = \frac{f(x) - f(4)}{x - 4}\cdot\big(\sqrt{x} + 2\big).$$
      由 $f$ 在 $x = 4$ 处可导知 $\lim_{x\to 4}\frac{f(x)-f(4)}{x-4} = f'(4) = 3$，且 $\lim_{x\to 4}(\sqrt{x} + 2) = 4$。由极限乘积法则（定理 3.11）得原极限 $= 3 \times 4 = \mathbf{12}$。</li>
      <li><strong>求 $g'(\pi/4)$ [8 分]：</strong> 令 $h = t - x \to 0$，由导数定义 4.2 知 $g(x)$ 正是正割函数 $\sec x = \frac{1}{\cos x}$ 的一阶导函数：
      $$g(x) = (\sec x)' = \frac{\sin x}{\cos^2 x} = \sec x \tan x.$$
      再对 $g(x) = \sec x \tan x$ 应用乘积法则求导（其中 $(\sec x)' = \sec x\tan x$，$(\tan x)' = \sec^2 x$）：
      $$g'(x) = (\sec x\tan x)\tan x + \sec x(\sec^2 x) = \sec x\tan^2 x + \sec^3 x.$$
      代入 $x = \frac{\pi}{4}$，利用 $\sec\frac{\pi}{4} = \sqrt{2}$ 与 $\tan\frac{\pi}{4} = 1$，得 $g'\!\left(\frac{\pi}{4}\right) = \sqrt{2}\times 1^2 + (\sqrt{2})^3 = \sqrt{2} + 2\sqrt{2} = \mathbf{3\sqrt{2}}$。</li>
    </ol>
    <p><strong>方法总结：</strong> 遇到含抽象可导函数 $f(x) - f(a)$ 的极限，优先将其改写为标准差商 $\frac{f(x)-f(a)}{x-a}$ 与代数因子的乘积；遇到形如 $\lim_{t\to x}\frac{\phi(t)-\phi(x)}{t-x}$ 的函数定义，立即还原为 $\phi'(x)$。</p>`
  },
  {
    id: "mfc-ch4-q12",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam · 2018–19 Q2(b) & 2023–24 Q1(d) Step-by-Step Rule Labelling & Endpoint Non-Differentiability",
    sourceTagZh: "历年真题 · 2018–19 Q2(b) 分步标注求导法则与 2023–24 Q1(d) 闭端点不可导排查",
    questionEn: String.raw`<p><strong>(2018–19 Q2(b) [4 marks] &amp; 2023–24 Q1(d) [6 marks])</strong></p>
    <ol>
      <li>Differentiate $f(x) = \big(1 - x^{-1/2}\big)^{1/2}$ where defined, explicitly stating its natural domain and domain of differentiability and indicating at each step which differentiation rule you are using.</li>
      <li>Let $h : (0, 1] \to \mathbb{R}$ be given by $h(x) = \dfrac{\cos x}{x^3} + \log(1 + 3x) + \arcsin x$ for $x \in (0, 1]$. State the values of $x \in (0, 1]$ at which $h$ is continuous, the values of $x \in (0, 1]$ at which $h'$ exists, compute $h'(x)$, and briefly justify your answer.</li>
    </ol>`,
    questionZh: String.raw`<p><strong>（2018–19 Q2(b) [4 分] &amp; 2023–24 Q1(d) [6 分] 真题合集）</strong></p>
    <ol>
      <li>在有定义且可导处对函数 $f(x) = \big(1 - x^{-1/2}\big)^{1/2}$ 求导，明确指出其自然定义域与可导域，并在每一步注明所使用的求导法则。</li>
      <li>设 $h : (0, 1] \to \mathbb{R}$ 定义为 $h(x) = \dfrac{\cos x}{x^3} + \log(1 + 3x) + \arcsin x\ (x \in (0, 1])$。指出 $h$ 在 $(0, 1]$ 上连续的 $x$ 范围、$h'$ 存在的 $x$ 范围，求出 $h'(x)$，并简要说明理由。</li>
    </ol>`,
    hintEn: String.raw`Check continuity and differentiability of each summand or layer separately, paying special attention to boundary endpoints where a fractional power or inverse-trigonometric argument hits the edge of its domain.`,
    hintZh: String.raw`逐项、逐层分别核查连续域与可导域，特别留意使分数次幂或反三角函数的自变量触及定义域边界的端点。`,
    answerShortEn: String.raw`(1) Domain $[1,\infty)$, differentiable on $(1,\infty)$, $f'(x) = \frac{1}{4x^{3/2}\sqrt{1 - x^{-1/2}}}$; (2) Continuous on $(0, 1]$, differentiable on $(0, 1)$, $h'(x) = -\frac{x\sin x + 3\cos x}{x^4} + \frac{3}{1+3x} + \frac{1}{\sqrt{1-x^2}}$.`,
    answerShortZh: String.raw`(1) 定义域 $[1,\infty)$，可导域 $(1,\infty)$，$f'(x) = \frac{1}{4x^{3/2}\sqrt{1 - x^{-1/2}}}$；(2) 在 $(0, 1]$ 连续，在 $(0, 1)$ 可导，$h'(x) = -\frac{x\sin x + 3\cos x}{x^4} + \frac{3}{1+3x} + \frac{1}{\sqrt{1-x^2}}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Distinguish the closed domain of continuity from the open domain of differentiability whenever a function contains $u^{1/2}$ at $u = 0$ or $\arcsin x$ at $x = 1$, and explicitly label the Chain, Power, Quotient, and Linearity Rules at each step.</p>
    <ol>
      <li><strong>Differentiating $f(x) = (1 - x^{-1/2})^{1/2}$ (2018–19 Q2(b)):</strong>
        <ul>
          <li><em>Domain &amp; differentiability:</em> $x^{-1/2}$ requires $x > 0$, and the outer square root requires $1 - x^{-1/2} \ge 0 \iff x^{1/2} \ge 1 \iff x \ge 1$ (natural domain $[1, \infty)$). At $x = 1$, $u(x) = 1 - x^{-1/2} = 0$ where $u^{1/2}$ has a vertical tangent, so $f$ is differentiable on the open interval <strong>$(1, \infty)$</strong>.</li>
          <li><em>Step 1 (Chain Rule + Power Rule on outer $u^{1/2}$):</em> Write $f(x) = u(x)^{1/2}$ with $u(x) = 1 - x^{-1/2}$. By the Chain Rule (Theorem 4.21) and Power Rule $\frac{d}{du}(u^{1/2}) = \frac{1}{2}u^{-1/2}$,
          $$f'(x) = \frac{1}{2}\big(1 - x^{-1/2}\big)^{-1/2} \cdot \frac{d}{dx}\big(1 - x^{-1/2}\big).$$</li>
          <li><em>Step 2 (Linearity + Power Rule on inner $1 - x^{-1/2}$):</em> Since $(1)' = 0$ and $\frac{d}{dx}(x^{-1/2}) = -\frac{1}{2}x^{-3/2}$, linearity (Theorem 4.13) gives $\frac{d}{dx}(1 - x^{-1/2}) = 0 - \left(-\frac{1}{2}x^{-3/2}\right) = \frac{1}{2}x^{-3/2}$. Multiplying together yields
          $$f'(x) = \frac{1}{4} x^{-3/2}\big(1 - x^{-1/2}\big)^{-1/2} = \frac{1}{4 x^{3/2}\sqrt{1 - x^{-1/2}}}, \qquad x > 1.$$</li>
        </ul>
      </li>
      <li><strong>Continuity and differentiability of $h(x)$ on $(0, 1]$ (2023–24 Q1(d)):</strong>
        <ul>
          <li><em>Continuity on $(0, 1]$:</em> On $(0, 1]$, $\cos x$ and $x^3 \neq 0$ are continuous, $1 + 3x > 1 > 0$, and $\arcsin x$ is continuous on $[-1, 1] \supseteq (0, 1]$. By the continuity of elementary functions and the algebra/composition rules for continuous functions (Theorems 3.23–3.25), $h$ is <strong>continuous at every $x \in (0, 1]$</strong>.</li>
          <li><em>Differentiability on $(0, 1)$ (excluding $x = 1$):</em> Both $\frac{\cos x}{x^3}$ and $\log(1 + 3x)$ are differentiable on all of $(0, 1]$, whereas $\arcsin x$ is differentiable only on $(-1, 1)$ (its derivative $\frac{1}{\sqrt{1 - x^2}} \to +\infty$ as $x \to 1^-$). Hence $h'(x)$ exists <strong>for all $x \in (0, 1)$</strong> (and does NOT exist at $x = 1$), with
          $$h'(x) = \frac{(-\sin x)x^3 - 3x^2\cos x}{x^6} + \frac{3}{1 + 3x} + \frac{1}{\sqrt{1 - x^2}} = -\frac{x\sin x + 3\cos x}{x^4} + \frac{3}{1 + 3x} + \frac{1}{\sqrt{1 - x^2}}.$$</li>
        </ul>
      </li>
    </ol>
    <p><strong>Method Summary:</strong> Functions involving $\sqrt{u(x)}$ or $\arcsin(u(x))$ are continuous up to the boundary where $u(x) = 0$ or $u(x) = \pm 1$, but lose differentiability at those boundary points because the derivative denominator vanishes.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 遇到含偶次根式 $\sqrt{u}$ 或反余弦/反正弦 $\arcsin u$ 的复合函数时，必须把“连续域（含使 $u=0$ 或 $u=\pm 1$ 的边界点）”与“可导域（挖去铅直切线边界点）”严格区分开来。</p>
    <ol>
      <li><strong>分步标注求 $f(x) = (1 - x^{-1/2})^{1/2}$ 的导数（2018–19 Q2(b)）：</strong>
        <ul>
          <li><em>定义域与可导域：</em> $x^{-1/2}$ 要求 $x > 0$，外层开方要求 $1 - x^{-1/2} \ge 0 \iff x \ge 1$（自然定义域 $[1, \infty)$）；在边界 $x = 1$ 处内层为 $0$，开方函数不可导，故可导域为开区间 <strong>$(1, \infty)$</strong>。</li>
          <li><em>第一步（外层链式法则定理 4.21 + 幂函数法则）：</em> 令 $u(x) = 1 - x^{-1/2}$，对 $u^{1/2}$ 应用链式法则与幂法则 $(u^{1/2})' = \frac{1}{2}u^{-1/2}$：
          $$f'(x) = \frac{1}{2}\big(1 - x^{-1/2}\big)^{-1/2} \cdot \frac{d}{dx}\big(1 - x^{-1/2}\big).$$</li>
          <li><em>第二步（内层求导线性法则定理 4.13 + 幂函数法则）：</em> 由常函数导数为 $0$、线性法则及 $(x^{-1/2})' = -\frac{1}{2}x^{-3/2}$ 得内层导数为 $0 - \left(-\frac{1}{2}x^{-3/2}\right) = \frac{1}{2}x^{-3/2}$，合并得：
          $$f'(x) = \frac{1}{4} x^{-3/2}\big(1 - x^{-1/2}\big)^{-1/2} = \frac{1}{4 x^{3/2}\sqrt{1 - x^{-1/2}}}, \qquad x > 1.$$</li>
        </ul>
      </li>
      <li><strong>分析 $h(x) = \frac{\cos x}{x^3} + \log(1 + 3x) + \arcsin x$ 在 $(0, 1]$ 上的连续性与可导性（2023–24 Q1(d)）：</strong>
        <ul>
          <li><em>连续范围 $(0, 1]$：</em> 在 $(0, 1]$ 上，$x^3 \neq 0$、$1 + 3x > 1 > 0$ 且 $(0, 1] \subseteq [-1, 1]$，故由初等函数连续性及四则/复合连续定理（定理 3.23–3.25），三项在 $(0, 1]$ 上处处连续，从而 <strong>$h$ 在整个 $(0, 1]$ 上连续</strong>。</li>
          <li><em>可导范围 $(0, 1)$（右端点 $x = 1$ 不可导）：</em> 前两项在 $(0, 1]$ 上均可导，但第三项 $\arcsin x$ 在右端点 $x = 1$ 处切线铅直（当 $x \to 1^-$ 时 $\frac{1}{\sqrt{1-x^2}} \to +\infty$），不可导。因此 <strong>$h'(x)$ 仅在开区间 $(0, 1)$ 上存在</strong>，由商法则与链式法则得：
          $$h'(x) = -\frac{x\sin x + 3\cos x}{x^4} + \frac{3}{1 + 3x} + \frac{1}{\sqrt{1 - x^2}}, \qquad x \in (0, 1).$$</li>
        </ul>
      </li>
    </ol>
    <p><strong>方法总结：</strong> 闭区间端点若使 $\sqrt{u}$ 的被开方数为 $0$ 或使 $\arcsin u, \arccos u$ 的自变量为 $\pm 1$，则函数在该端点处连续但不可导，求导域必须写成开区间。</p>`
  }
];

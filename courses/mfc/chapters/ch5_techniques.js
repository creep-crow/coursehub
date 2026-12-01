/* Course: mfc | ch5_techniques.js — Week 2 Lectures L9–L10 (Sections 5.1–5.5) */
CourseHub.data("mfc").ch5 = {
  id: "ch5",
  number: "Chapter 5 · Week 2 (L9–L10)",
  titleEn: "Further Differentiation Techniques",
  titleZh: "第 5 章：进阶求导技术与洛必达法则",
  subtitleEn: "Derivatives of inverse functions & inverse trigonometric functions, indeterminate forms & L'Hôpital's Rule (with hypothesis & circularity checks), implicit differentiation, logarithmic differentiation, and parameterised curves.",
  subtitleZh: "反函数求导定理与反三角函数导数推导、未定式与洛必达法则（四大前提核查与防循环论证禁令）、隐函数求导法、对数求导法（变底变指数与多因子连乘除）、参数曲线切线与铅直切线分析。",
  examWeight: "进阶计算与避坑核心 · Official Week 2 Seminar 2 核心重点",
  keyTakeaways: [
    {
      en: "Inverse Derivative Formula (Thm. 5.1): $(f^{-1})'(b) = \\frac{1}{f'(a)}$ where $b = f(a)$ and $f'(a) \\neq 0$ — evaluate $f'$ at the PREIMAGE $a = f^{-1}(b)$, never at $b$! This yields $(\\log x)' = \\frac{1}{x}$, $(\\arcsin x)' = \\frac{1}{\\sqrt{1-x^2}}$, $(\\arccos x)' = -\\frac{1}{\\sqrt{1-x^2}}$, and $(\\arctan x)' = \\frac{1}{1+x^2}$.",
      zh: "反函数求导定理（定理 5.1）：$(f^{-1})'(b) = \\frac{1}{f'(a)}$，其中 $b = f(a)$ 且 $f'(a) \\neq 0$ —— 分母的 $f'$ 必须在原像点 $a = f^{-1}(b)$ 处取值，绝不能直接代 $b$！由此统一推出 $\\log x$ 与三大反三角函数导数公式。"
    },
    {
      en: "L'Hôpital's Rule (Thm. 5.6, p. 61) applies ONLY after verifying $0/0$ or $\\infty/\\infty$ form, differentiability with $g'(x) \\neq 0$ near $a$, and existence of $\\lim \\frac{f'(x)}{g'(x)}$ (differentiate top and bottom SEPARATELY, never by Quotient Rule!). Never use it on $\\lim_{h\\to 0}\\frac{\\sin h}{h}$, $\\frac{\\cos h - 1}{h}$, or $\\frac{e^h - 1}{h}$ (circular reasoning, Remark 5.7)!",
      zh: "洛必达法则（定理 5.6，p. 61）动笔前必查四要素：确属 $0/0$ 或 $\\infty/\\infty$ 未定式、去心邻域可导且 $g'(x) \\neq 0$、且导数之比的极限存在（上下分别求导，绝不是商法则！）。严禁对 $\\frac{\\sin h}{h}, \\frac{\\cos h - 1}{h}, \\frac{e^h - 1}{h}$ 用洛必达（循环论证，注记 5.7）！"
    },
    {
      en: "Implicit & Logarithmic Differentiation: In $F(x, y) = 0$, treat $y = y(x)$ via Chain Rule ($\\frac{d}{dx}(y^n) = ny^{n-1}\\frac{dy}{dx}$). For variable base AND variable exponent $y = u(x)^{v(x)}$ ($u > 0$), neither the power rule nor $b^x \\log b$ applies alone—write $y = e^{v(x)\\log u(x)}$ or differentiate $\\log y = v(x)\\log u(x)$!",
      zh: "隐函数与对数求导法：方程 $F(x, y) = 0$ 中视 $y = y(x)$，对 $y$ 求导必乘 $\\frac{dy}{dx}$。遇到底数与指数同含 $x$ 的幂指函数 $u(x)^{v(x)}$（$u > 0$），幂法则与指数法则单独用全错，必须化为 $e^{v(x)\\log u(x)}$ 或两边取自然对数！"
    },
    {
      en: "Parameterised Curves $(x(t), y(t))$: Tangent slope is $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$ whenever $\\frac{dx}{dt} \\neq 0$. When $\\frac{dx}{dt} = 0$ and $\\frac{dy}{dt} \\neq 0$, do NOT divide by zero — check for a VERTICAL tangent $x = x(t_0)$!",
      zh: "参数曲线 $(x(t), y(t))$：当 $\\frac{dx}{dt} \\neq 0$ 时切线斜率为 $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$；若在 $t_0$ 处 $\\frac{dx}{dt} = 0$ 且 $\\frac{dy}{dt} \\neq 0$，严禁除以零，此时对应铅直切线 $x = x(t_0)$！"
    }
  ],
  sections: [
    {
      id: "5.1",
      titleEn: "5.1 Derivatives of Inverse Functions & Inverse Trigonometric Formulas (L9)",
      titleZh: "5.1 反函数求导定理与对数/反三角导数公式推导 (L9)",
      intuition: {
        en: String.raw`<p><strong>Geometric Reflection Across $y = x$:</strong> Reflecting the graph of a bijection $y = f(x)$ across the line $y = x$ swaps $(a, b)$ with $(b, a)$ and swaps $\Delta x$ with $\Delta y$, turning a tangent of slope $m = \frac{\Delta y}{\Delta x} \neq 0$ at $(a, b)$ into a tangent of reciprocal slope $\frac{1}{m} = \frac{\Delta x}{\Delta y}$ at $(b, a)$! And if the original tangent is horizontal ($f'(a) = 0$, as for $x^3$ at $a = 0$), the reflected tangent becomes <strong>vertical</strong>, so $(f^{-1})'(b)$ cannot exist!</p>`,
        zh: String.raw`<p><strong>关于 $y = x$ 镜面反射的几何直觉：</strong> 双射函数 $y = f(x)$ 与反函数 $x = f^{-1}(y)$ 的图像关于直线 $y = x$ 对称：点 $(a, b)$ 变为 $(b, a)$，横纵增量 $\Delta x, \Delta y$ 互换，因此斜率为 $m = \frac{\Delta y}{\Delta x} \neq 0$ 的切线反射后斜率恰好变为倒数 $\frac{1}{m}$！反之，若原函数在 $a$ 处有水平切线（$f'(a) = 0$，如 $x^3$ 在原点），反射后变成<strong>铅直切线</strong>，故 $f^{-1}(y) = y^{1/3}$ 在 $0$ 处必然不可导！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 5.1 & Examples 5.2–5.3 (Inverse Function Derivative Theorem & (log x)' = 1/x)",
          labelZh: "定理 5.1 与例 5.2–5.3（反函数求导定理及其严格证明、自然对数导数推导）",
          contentEn: String.raw`<p><strong>Theorem 5.1 (Derivative of an Inverse Function, p. 58):</strong> Let $I, J \subseteq \mathbb{R}$ be intervals and let $f : I \to J$ be a bijection such that $f^{-1} : J \to I$ is continuous at $b = f(a)$ <em>(for instance, Theorem 3.27 guarantees continuity of $f^{-1}$ on $J = f(I)$ whenever $f$ is continuous and strictly monotone on $I$)</em>. If $f$ is differentiable at $a \in I$ and <strong>$f'(a) \neq 0$</strong>, then $f^{-1} : J \to I$ is differentiable at $b = f(a)$ and</p>
          $$(f^{-1})'(b) = \frac{1}{f'\big(f^{-1}(b)\big)} = \frac{1}{f'(a)}.$$
          <ul>
            <li><strong>Example 5.2 ($f(x) = x^3$):</strong> At $b = 8$, the preimage is $a = f^{-1}(8) = 2$ (NOT $8$!). Since $f'(x) = 3x^2$, $(f^{-1})'(8) = \frac{1}{f'(2)} = \frac{1}{12}$. At $b = 0$, $a = 0$ has $f'(0) = 0$, so Theorem 5.1 does not apply—indeed $\frac{h^{1/3} - 0}{h} = h^{-2/3} \to +\infty$, so $x^{1/3}$ is not differentiable at $0$.</li>
            <li><strong>Example 5.3 ($(\log x)' = 1/x$ on $(0, \infty)$):</strong> Take $f(y) = e^y : \mathbb{R} \to (0, \infty)$, so $f^{-1}(x) = \log x$. For $x = e^a > 0$, $f'(a) = e^a = x \neq 0$, giving $(\log x)' = \frac{1}{e^a} = \frac{1}{x}$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 5.1（反函数求导定理，p. 58）：</strong> 设 $I, J \subseteq \mathbb{R}$ 为区间，$f : I \to J$ 为双射且反函数 $f^{-1} : J \to I$ 在像点 $b = f(a)$ 处连续<em>（例如当 $f$ 在区间 $I$ 上连续且严格单调时，定理 3.27 自动保证 $f^{-1}$ 在 $J = f(I)$ 上连续）</em>。若 $f$ 在点 $a \in I$ 处可导且 <strong>$f'(a) \neq 0$</strong>，则 $f^{-1}$ 在 $b = f(a)$ 处可导，且</p>
          $$(f^{-1})'(b) = \frac{1}{f'\big(f^{-1}(b)\big)} = \frac{1}{f'(a)}.$$
          <ul>
            <li><strong>例 5.2（$f(x) = x^3$）：</strong> 求 $(f^{-1})'(8)$ 时，<strong>第一步先解原像</strong> $f(a) = 8 \implies a = 2$（切勿把 $8$ 直接代进 $f'(x) = 3x^2$），故 $(f^{-1})'(8) = \frac{1}{f'(2)} = \frac{1}{12}$。而在 $b = 0$ 处因 $f'(0) = 0$，定理失效，$x^{1/3}$ 在 $0$ 处差商 $h^{-2/3} \to +\infty$ 不可导。</li>
            <li><strong>例 5.3（自然对数求导）：</strong> 对 $f(y) = e^y$，反函数为 $\log x\ (x > 0)$。设 $x = e^a$，由 $f'(a) = e^a = x \neq 0$ 立得 $(\log x)' = \frac{1}{e^a} = \frac{1}{x}$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 5.1 &amp; Example 5.3 ($(\log x)' = 1/x$):</strong></p>
          <ol>
            <li><strong>Variable substitution &amp; injectivity:</strong> Fix $a \in I$ and set $b = f(a)$. For $x \in J \setminus \{b\}$, let $y = f^{-1}(x) \in I$, so $x = f(y)$. Since $f$ is a bijection (hence injective), $x \neq b \implies y \neq a$.</li>
            <li><strong>Continuity of the inverse (Theorem 3.27):</strong> Since $f^{-1}$ is continuous at $b$, as $x \to b$ we have $y = f^{-1}(x) \to f^{-1}(b) = a$ with $y \neq a$.</li>
            <li><strong>Reciprocal difference quotient &amp; Quotient Law:</strong> Because $f$ is differentiable at $a$ and $f'(a) \neq 0$, the Quotient Law for limits (Theorem 3.11) yields
            $$(f^{-1})'(b) = \lim_{x\to b}\frac{f^{-1}(x) - f^{-1}(b)}{x - b} = \lim_{y\to a}\frac{y - a}{f(y) - f(a)} = \lim_{y\to a}\frac{1}{\dfrac{f(y) - f(a)}{y - a}} = \frac{1}{f'(a)}.$$</li>
            <li><strong>Corollary (Example 5.3 — Derivative of $\log x$):</strong> Apply Theorem 5.1 to the bijection $\exp : \mathbb{R} \to (0, \infty)$. For $x = e^a \in (0, \infty)$ (where $a = \log x$), $(\exp)'(a) = e^a = x \neq 0$, so $(\log x)' = \frac{1}{e^a} = \frac{1}{x}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 5.1（反函数求导定理）与例 5.3（自然对数导数）四步证明：</strong></p>
          <ol>
            <li><strong>变量代换与单射非零性：</strong> 固定 $a \in I$，记 $b = f(a)$。对任意 $x \in J \setminus \{b\}$，令 $y = f^{-1}(x) \iff x = f(y)$。因 $f$ 为双射（单射），故 $x \neq b \implies y \neq a$。</li>
            <li><strong>调用反函数连续性（定理 3.27）：</strong> 因 $f^{-1}$ 在点 $b$ 处连续，当 $x \to b$ 时必有 $y = f^{-1}(x) \to f^{-1}(b) = a$（且保持 $y \neq a$）。</li>
            <li><strong>差商倒数变形与商法则收尾：</strong> 利用 $f'(a) \neq 0$，由函数极限商法则（定理 3.11）得：
            $$(f^{-1})'(b) = \lim_{x\to b}\frac{f^{-1}(x) - f^{-1}(b)}{x - b} = \lim_{y\to a}\frac{1}{\dfrac{f(y) - f(a)}{y - a}} = \frac{1}{f'(a)}.$$</li>
            <li><strong>推论（例 5.3 自然对数求导）：</strong> 对严格递增双射 $\exp : \mathbb{R} \to (0, \infty)$，任取 $x = e^a > 0$（即 $a = \log x$），由 $(e^y)'|_{y=a} = e^a = x \neq 0$ 立得 $(\log x)' = \frac{1}{e^a} = \frac{1}{x}$。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Inverse Trigonometric Derivatives, Example 5.4 & Remark 5.5",
          labelZh: "三大反三角函数导数推导、例 5.4 复合定义域收缩与注记 5.5",
          contentEn: String.raw`<p>Applying Theorem 5.1 to the restricted bijections $\sin : [-\pi/2, \pi/2] \to [-1, 1]$, $\cos : [0, \pi] \to [-1, 1]$, and $\tan : (-\pi/2, \pi/2) \to \mathbb{R}$:</p>
          <ul>
            <li><strong>Arcsine on $(-1, 1)$:</strong> $(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}$ for $|x| < 1$ (not differentiable at $x = \pm 1$, where $\cos(\pm\pi/2) = 0$!).</li>
            <li><strong>Arccosine on $(-1, 1)$:</strong> $(\arccos x)' = -\frac{1}{\sqrt{1 - x^2}}$ for $|x| < 1$ (not differentiable at $x = \pm 1$, where $\sin 0 = \sin\pi = 0$).</li>
            <li><strong>Arctangent on $\mathbb{R}$:</strong> $(\arctan x)' = \frac{1}{1 + x^2}$ for all $x \in \mathbb{R}$.</li>
            <li><strong>Example 5.4 &amp; Remark 5.5 (Common Inverse-Function Errors, p. 61):</strong> For $g(x) = \arcsin(2x)$, $g$ is defined on $[-1/2, 1/2]$ and differentiable on $(-1/2, 1/2)$ with $g'(x) = \frac{1}{\sqrt{1 - (2x)^2}}\cdot 2 = \frac{2}{\sqrt{1 - 4x^2}}$. Remark 5.5 warns against four classic errors: (1) writing $\frac{1}{f'(x)}$ instead of $\frac{1}{f'(f^{-1}(x))}$; (2) forgetting to check $f'(a) \neq 0$; (3) dropping inverse-trig domain restrictions or the Chain-Rule factor $u'(x)$; and (4) confusing the inverse function $f^{-1}(x)$ with the reciprocal $\frac{1}{f(x)}$. <em>(Moreover, as shown in Exercise 6.20(3) for $f(x) = x^3 + x$, Theorem 5.1 evaluates $(f^{-1})'(b) = \frac{1}{f'(a)}$ even when $f^{-1}$ has no closed-form formula!)</em></li>
          </ul>`,
          contentZh: String.raw`<p>对主值区间上的严格单调双射 $\sin|_{[-\pi/2,\pi/2]}$、$\cos|_{[0,\pi]}$ 与 $\tan|_{(-\pi/2,\pi/2)}$ 应用定理 5.1：</p>
          <ul>
            <li><strong>$\arcsin x$ 在开区间 $(-1, 1)$ 上：</strong> $(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}\ (|x| < 1)$（端点 $x = \pm 1$ 处 $\cos(\pm\pi/2) = 0$，切线铅直不可导）。</li>
            <li><strong>$\arccos x$ 在开区间 $(-1, 1)$ 上：</strong> $(\arccos x)' = -\frac{1}{\sqrt{1 - x^2}}\ (|x| < 1)$（端点 $x = \pm 1$ 处同样不可导）。</li>
            <li><strong>$\arctan x$ 在全实轴 $\mathbb{R}$ 上：</strong> $(\arctan x)' = \frac{1}{1 + x^2}\ (x \in \mathbb{R})$。</li>
            <li><strong>例 5.4 与注记 5.5（反函数求导四大高频错误，p. 61）：</strong> 对 $g(x) = \arcsin(2x)$，定义域收缩为 $[-1/2, 1/2]$，可导开区间为 $(-1/2, 1/2)$，链式法则得 $g'(x) = \frac{2}{\sqrt{1 - 4x^2}}$。注记 5.5 归纳了四类典型失分点：① 误把 $\frac{1}{f'(f^{-1}(x))}$ 写成 $\frac{1}{f'(x)}$；② 漏查非零条件 $f'(a) \neq 0$；③ 忽略反三角定义域收缩或漏乘内层导数 $u'(x)$；④ 将反函数 $f^{-1}(x)$ 与代数倒数 $\frac{1}{f(x)}$ 混为一谈。<em>（此外，如习题 6.20(3) 中 $f(x) = x^3 + x$ 所示，即便 $f^{-1}$ 无初等解析式，只要找出原像 $a$ 即可由 $\frac{1}{f'(a)}$ 求得单点导数。）</em></li>
          </ul>`,
          proofEn: String.raw`<p><strong>Derivation of the Three Inverse Trigonometric Derivatives via Theorem 5.1:</strong></p>
          <ol>
            <li><strong>Derivative of $\arcsin x$ on $(-1, 1)$:</strong> For $x \in (-1, 1)$, let $y = \arcsin x \in (-\pi/2, \pi/2)$ so $\sin y = x$. On the open interval $(-\pi/2, \pi/2)$, $(\sin y)' = \cos y > 0$, so Theorem 5.1 applies and $\cos y = +\sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$. Hence $(\arcsin x)' = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - x^2}}$ (at $x = \pm 1$, $y = \pm\pi/2$ gives $\cos y = 0$, so $\arcsin x$ is not differentiable at $\pm 1$).</li>
            <li><strong>Derivative of $\arccos x$ on $(-1, 1)$:</strong> For $x \in (-1, 1)$, let $y = \arccos x \in (0, \pi)$ so $\cos y = x$. On $(0, \pi)$, $\sin y > 0$, so $\sin y = +\sqrt{1 - \cos^2 y} = \sqrt{1 - x^2}$ and $(\cos y)' = -\sin y \neq 0$. By Theorem 5.1, $(\arccos x)' = \frac{1}{-\sin y} = -\frac{1}{\sqrt{1 - x^2}}$.</li>
            <li><strong>Derivative of $\arctan x$ on $\mathbb{R}$:</strong> For $x \in \mathbb{R}$, let $y = \arctan x \in (-\pi/2, \pi/2)$ so $\tan y = x$. Since $(\tan y)' = \sec^2 y = 1 + \tan^2 y = 1 + x^2 \ge 1 > 0$ everywhere on $(-\pi/2, \pi/2)$, Theorem 5.1 gives $(\arctan x)' = \frac{1}{\sec^2 y} = \frac{1}{1 + x^2}$ for all $x \in \mathbb{R}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>三大反三角函数导数公式分步推导（定理 5.1）：</strong></p>
          <ol>
            <li><strong>推导 $(\arcsin x)' = \frac{1}{\sqrt{1-x^2}}\ (x \in (-1, 1))$：</strong> 对 $x \in (-1, 1)$，设 $y = \arcsin x \in (-\pi/2, \pi/2)$，则 $\sin y = x$。在开区间 $(-\pi/2, \pi/2)$ 上余弦严格为正，故 $(\sin y)' = \cos y = +\sqrt{1 - \sin^2 y} = \sqrt{1 - x^2} > 0$。由定理 5.1 得 $(\arcsin x)' = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - x^2}}$（而在端点 $x = \pm 1$ 处 $y = \pm\pi/2$，$\cos y = 0$，分母为零不可导）。</li>
            <li><strong>推导 $(\arccos x)' = -\frac{1}{\sqrt{1-x^2}}\ (x \in (-1, 1))$：</strong> 对 $x \in (-1, 1)$，设 $y = \arccos x \in (0, \pi)$，则 $\cos y = x$。在开区间 $(0, \pi)$ 上正弦严格为正 $\sin y = +\sqrt{1 - \cos^2 y} = \sqrt{1 - x^2} > 0$，且 $(\cos y)' = -\sin y \neq 0$。由定理 5.1 得 $(\arccos x)' = -\frac{1}{\sin y} = -\frac{1}{\sqrt{1 - x^2}}$。</li>
            <li><strong>推导 $(\arctan x)' = \frac{1}{1+x^2}\ (x \in \mathbb{R})$：</strong> 对任意 $x \in \mathbb{R}$，设 $y = \arctan x \in (-\pi/2, \pi/2)$，则 $\tan y = x$。因 $(\tan y)' = \sec^2 y = 1 + \tan^2 y = 1 + x^2 \ge 1 > 0$ 恒非零，由定理 5.1 得 $(\arctan x)' = \frac{1}{1 + x^2}$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "5.2",
      titleEn: "5.2 Indeterminate Forms & L'Hôpital's Rule — Checks, Circularity & Reductions (L9)",
      titleZh: "5.2 未定式与洛必达法则 —— 四大前提核查、循环论证禁令与指数化归 (L9)",
      intuition: {
        en: String.raw`<p><strong>Why $0/0$ Compares Rates of Change:</strong> If $f(a) = g(a) = 0$, then near $a$, $f(x) \approx f'(a)(x - a)$ and $g(x) \approx g'(a)(x - a)$, so the ratio $\frac{f(x)}{g(x)}$ behaves like the ratio of velocities $\frac{f'(x)}{g'(x)}$—<em>not</em> the Quotient Rule! Conversely, if $f(x)/g(x)$ is NOT $0/0$ or $\infty/\infty$, replacing $f/g$ by $f'/g'$ destroys the limit completely!</p>`,
        zh: String.raw`<p><strong>为什么未定式看导数之比？</strong> 当 $f(a) = g(a) = 0$ 时，在 $a$ 附近谁跑得更快决定了商的归宿：$f(x) \approx f'(a)(x-a)$，$g(x) \approx g'(a)(x-a)$，因此函数值之比渐近于<strong>变化率（导数）之比 $\frac{f'(x)}{g'(x)}$</strong>！反之，若分子分母根本不是同趋于 $0$ 或同趋于 $\infty$，硬套 $\frac{f'}{g'}$ 就会得出错误的结果。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 5.6 & Remark 5.7 (L'Hôpital's Rule, 4 Mandatory Checks & Circularity Ban)",
          labelZh: "定理 5.6 与注记 5.7（洛必达法则、动笔前四项核查清单与防循环论证禁令）",
          contentEn: String.raw`<p><strong>Theorem 5.6 (L'Hôpital's Rule, p. 61):</strong> Suppose $f$ and $g$ are differentiable on a punctured open interval around $a$ (or for $x \to a^\pm$ or $x \to \pm\infty$) with <strong>$g'(x) \neq 0$</strong> there, and suppose $\lim \frac{f(x)}{g(x)}$ has the indeterminate form <strong>$\frac{0}{0}$</strong> ($\lim f = \lim g = 0$) or <strong>$\frac{\infty}{\infty}$</strong> ($\lim |f| = \lim |g| = \infty$). If $\lim \frac{f'(x)}{g'(x)} = L$ (finite or $\pm\infty$), then</p>
          $$\lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)} = L.$$
          <ul>
            <li><strong>Four Mandatory Checks:</strong> (1) Verify $0/0$ or $\infty/\infty$ form first! (2) Check $f, g$ are differentiable near $a$. (3) Check $g'(x) \neq 0$ near $a$ <em>(note: Notes p. 61 requires only $g'(x) \neq 0$; in classical analysis [Legacy Enrichment], $g'(x) \neq 0$ on a punctured neighbourhood together with $\lim g = 0$ via Rolle's Theorem—or with $\lim |g| = \infty$ directly—already excludes $g(x) = 0$ near $a$)</em>. (4) Confirm $\lim \frac{f'}{g'}$ actually exists (or is $\pm\infty$) before writing "$=$"! And remember: $\frac{f(x)}{g(x)}$ is <strong>NOT</strong> equal to $\frac{f'(x)}{g'(x)}$ as functions—only their limits match!</li>
            <li><strong>Remark 5.7 (Circular Reasoning Prohibition):</strong> Do <strong>NOT</strong> use L'Hôpital's Rule to "prove" $\lim_{h\to 0}\frac{\sin h}{h} = 1$, $\lim_{h\to 0}\frac{\cos h - 1}{h} = 0$, or $\lim_{h\to 0}\frac{e^h - 1}{h} = 1$! Why? Because differentiating $\sin h$, $\cos h$, and $e^h$ in Chapter 4 already relied on those exact difference-quotient limits!</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 5.6（洛必达法则 L'Hôpital's Rule，p. 61）：</strong> 设在 $a$ 的去心开邻域（或单侧 $x \to a^\pm$，或无穷远 $x \to \pm\infty$）上 $f, g$ 可导且 <strong>$g'(x) \neq 0$</strong>，且原极限属于 <strong>$\frac{0}{0}$ 型</strong>或 <strong>$\frac{\infty}{\infty}$ 型</strong>未定式。若导数之比的极限 $\lim \frac{f'(x)}{g'(x)} = L$（有限实数或 $\pm\infty$）存在，则</p>
          $$\lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)} = L.$$
          <ul>
            <li><strong>动笔前必做四项检查：</strong> ① 先代值验明确为 $0/0$ 或 $\infty/\infty$；② 核实去心邻域可导；③ 核实去心邻域上 $g'(x) \neq 0$<em>（注：2026–27 讲义 p. 61 仅要求核验 $g'(x) \neq 0$；从经典分析背景看［旧版考纲拓展］，去心邻域内 $g'(x) \neq 0$ 配合 $\lim g = 0$ 由罗尔定理——或配合 $|g| \to \infty$——已自动排除靠近 $a$ 处 $g(x) = 0$ 的情形）</em>；④ 确认新极限 $\lim \frac{f'}{g'}$ 确实存在后再写等号。同时切记两点：右端是<strong>分子分母各自求导再相除</strong>（绝非商法则），且<strong>严禁漏写 $\lim$ 号</strong>写成函数恒等式 $\frac{f(x)}{g(x)} = \frac{f'(x)}{g'(x)}$。</li>
            <li><strong>注记 5.7（循环论证红牌禁令）：</strong> 在要求证明第 4 章三大基本极限 $\lim_{h\to 0}\frac{\sin h}{h} = 1$、$\lim_{h\to 0}\frac{\cos h - 1}{h} = 0$ 或 $\lim_{h\to 0}\frac{e^h - 1}{h} = 1$ 时，<strong>严禁使用洛必达法则</strong>——因为 $(\sin x)' = \cos x$、$(\cos x)' = -\sin x$ 与 $(e^x)' = e^x$ 正是靠这三条极限证出来的，用结论证前提属于典型的循环论证（Circular Reasoning）。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of L'Hôpital's Rule for the $0/0$ Case:</strong> <em>(Scope Note: 2026–27 J1MFC Notes p. 61 states Theorem 5.6 without proof; Step 1 uses only Definition 4.2, while Step 2 uses Rolle's / Cauchy's Mean Value Theorem [Legacy 2018–26 J1RAC/J1RA Past-Exam Enrichment — Omitted from the 2026–27 J1MFC Syllabus].)</em></p>
          <ol>
            <li><strong>In-syllabus special case ($f, g$ differentiable at $a$ with $f(a) = g(a) = 0$ and $g'(a) \neq 0$):</strong> Dividing numerator and denominator by $x - a \neq 0$ and applying the Quotient Law (Theorem 3.11) gives immediately
            $$\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{\dfrac{f(x) - f(a)}{x - a}}{\dfrac{g(x) - g(a)}{x - a}} = \frac{f'(a)}{g'(a)}.$$</li>
            <li><strong>[Legacy J1RAC/J1RA Enrichment] General $0/0$ case on a punctured neighbourhood via Cauchy's Mean Value Theorem:</strong> Extend $f$ and $g$ continuously to $a$ by setting $f(a) := 0$ and $g(a) := 0$. For each $x \neq a$ near $a$, Rolle's Theorem guarantees $g(x) \neq 0$ (otherwise $g'$ would vanish between $a$ and $x$, contradicting $g' \neq 0$). Applying Rolle's Theorem to $\varphi(t) = \big(f(x) - f(a)\big)g(t) - \big(g(x) - g(a)\big)f(t)$ between $a$ and $x$ yields $\xi_x$ strictly between $a$ and $x$ with $\varphi'(\xi_x) = 0$. Since $g'(\xi_x) \neq 0$,
            $$\frac{f(x)}{g(x)} = \frac{f(x) - f(a)}{g(x) - g(a)} = \frac{f'(\xi_x)}{g'(\xi_x)}.$$
            Because $0 < |\xi_x - a| < |x - a|$, Squeeze gives $\xi_x \to a$ ($\xi_x \neq a$) as $x \to a$, so $\lim_{t\to a}\frac{f'(t)}{g'(t)} = L \implies \lim_{x\to a}\frac{f(x)}{g(x)} = L$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 5.6（$0/0$ 型洛必达法则）证明：</strong> <em>（考纲说明：2026–27 J1MFC 讲义 p. 61 对定理 5.6 不作证明要求；第 1 步仅用导数定义 4.2，第 2 步基于罗尔定理/柯西中值定理，属［2018–26 旧考纲 J1RAC/J1RA 拓展内容，现行 2026–27 考纲已删去］。）</em></p>
          <ol>
            <li><strong>现行考纲内一点可导特例（设 $f, g$ 在点 $a$ 可导，$f(a) = g(a) = 0$ 且 $g'(a) \neq 0$）：</strong> 对 $x \neq a$，将分子分母同除以 $x - a$ 还原为标准差商，由极限商法则（定理 3.11）一步即得：
            $$\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{\dfrac{f(x) - f(a)}{x - a}}{\dfrac{g(x) - g(a)}{x - a}} = \frac{f'(a)}{g'(a)}.$$</li>
            <li><strong>［旧考纲 J1RAC/J1RA 拓展］去心邻域一般 $0/0$ 情形（基于柯西中值定理 Cauchy MVT）：</strong> 补充定义 $f(a) := 0,\ g(a) := 0$ 使 $f, g$ 在 $a$ 处连续。对 $a$ 附近任意 $x \neq a$，由罗尔定理及去心邻域内 $g' \neq 0$ 知必有 $g(x) \neq 0$；进而在以 $a, x$ 为端点的闭区间上对辅助函数 $\varphi(t) = f(x)g(t) - g(x)f(t)$ 应用罗尔定理，存在严格介于 $a$ 与 $x$ 之间的点 $\xi_x$ 使 $\varphi'(\xi_x) = 0$。因 $g'(\xi_x) \neq 0$，整理得：
            $$\frac{f(x)}{g(x)} = \frac{f(x) - f(a)}{g(x) - g(a)} = \frac{f'(\xi_x)}{g'(\xi_x)}.$$
            由去心估计 $0 < |\xi_x - a| < |x - a|$ 及夹逼定理，当 $x \to a$ 时 $\xi_x \to a$（且 $\xi_x \neq a$），从而当 $\lim_{t\to a}\frac{f'(t)}{g'(t)} = L$ 存在时必有 $\lim_{x\to a}\frac{f(x)}{g(x)} = L$。 $\square$</li>
          </ol>`
        },
        {
          type: "warning",
          labelEn: "Examples 5.8–5.15 (Repeated L'Hôpital, Non-Indeterminate Traps, 0·∞ & Power Forms)",
          labelZh: "例 5.8–5.15 全景实战（多次洛必达、非未定式假动作陷阱、0·∞ 与幂指未定式化归）",
          contentEn: String.raw`<ul>
            <li><strong>Direct &amp; Repeated Applications (Ex. 5.8–5.10, p. 62):</strong> On $0 < |x| < \frac{\pi}{2}$ where $(\sin x)' = \cos x \neq 0$, $\lim_{x\to 0}\frac{e^{2x}-1}{\sin x} \stackrel{0/0}{=} \lim_{x\to 0}\frac{2e^{2x}}{\cos x} = 2$; on $(0, \infty)$, $\lim_{x\to\infty}\frac{\log x}{x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{1/x}{1} = 0$; with $(e^x)' = e^x \neq 0$, $\lim_{x\to\infty}\frac{x^2}{e^x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{2x}{e^x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{2}{e^x} = 0$ (re-check $\infty/\infty$ and $g'(x) \neq 0$ before <em>every</em> step!).</li>
            <li><strong>When L'Hôpital Stalls or Algebra Wins (Ex. 5.11–5.12):</strong> On $\lim_{x\to\infty}\frac{e^x}{e^x} = 1$, L'Hôpital loops forever without simplifying—cancel $e^x$ directly! On $\lim_{x\to 1}\frac{x^2 - 1}{x - 1} = \lim_{x\to 1}(x + 1) = 2$, factoring is cleaner and reveals why the limit exists.</li>
            <li><strong>Non-Indeterminate Traps (Ex. 5.13 &amp; Seminar 2):</strong> $\lim_{x\to 1}\frac{2x - 1}{x} = \frac{1}{1} = 1$ by direct substitution (blindly taking $\frac{2}{1} = 2$ is <strong>wrong</strong>!). Even deadlier: $\lim_{x\to 0^+}\frac{\log x}{x}$ has $\log x \to -\infty$ and $x \to 0^+$ ($\frac{1}{x} \to +\infty$), so it is $(-\infty)\cdot(+\infty) = -\infty$, <strong>NOT</strong> indeterminate! Blindly applying L'Hôpital gives $\lim_{x\to 0^+}\frac{1/x}{1} = +\infty$, completely wrong!</li>
            <li><strong>$0 \cdot \infty$ and Power Forms $0^0, \infty^0, 1^\infty$ (Ex. 5.14–5.15, p. 64):</strong>
              <ul>
                <li>For $0 \cdot \infty$: move the simpler algebraic factor into the denominator! In Ex. 5.14, on $(0, \infty)$ where $(1/x)' = -1/x^2 \neq 0$, $\lim_{x\to 0^+} x\log x = \lim_{x\to 0^+} \frac{\log x}{1/x} \stackrel{-\infty/\infty}{=} \lim_{x\to 0^+} \frac{1/x}{-1/x^2} = \lim_{x\to 0^+} (-x) = 0$.</li>
                <li>For $u(x)^{v(x)}$ ($u > 0$): rewrite as $\exp\big(v(x)\log u(x)\big)$, find $L = \lim v(x)\log u(x)$, then invoke continuity of $\exp$ (Prop. 3.39) to get $e^L$! In Ex. 5.15 ($\infty^0$), $\lim_{x\to\infty} x^{1/x} = \exp\!\left(\lim_{x\to\infty}\frac{\log x}{x}\right) = e^0 = 1$.</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>单次与多次洛必达（例 5.8–5.10，p. 62）：</strong> 在 $0 < |x| < \frac{\pi}{2}$ 上 $(\sin x)' = \cos x \neq 0$，故 $\lim_{x\to 0}\frac{e^{2x}-1}{\sin x} \stackrel{0/0}{=} \lim_{x\to 0}\frac{2e^{2x}}{\cos x} = 2$；对数远慢于幂 $\lim_{x\to\infty}\frac{\log x}{x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{1/x}{1} = 0$；分母导数 $(e^x)' = e^x \neq 0$，幂远慢于指数 $\lim_{x\to\infty}\frac{x^2}{e^x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{2x}{e^x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{2}{e^x} = 0$（注意：<strong>每一次</strong>继续用洛必达前都必须重新核验未定式类型及 $g'(x) \neq 0$！）。</li>
            <li><strong>原地踏步与代数优先（例 5.11–5.12）：</strong> $\lim_{x\to\infty}\frac{e^x}{e^x}$ 用洛必达永远原地打转，直接约分即得 $1$；$\lim_{x\to 1}\frac{x^2-1}{x-1}$ 直接因式分解得 $2$ 比套法则更直观稳健。</li>
            <li><strong>非未定式典型陷阱（例 5.13 与 Seminar 2 易错点）：</strong> $\lim_{x\to 1}\frac{2x-1}{x}$ 直接代值得 $\frac{1}{1} = 1$（盲目上下求导会错算成 $\frac{2}{1} = 2$）。更隐蔽的陷阱是 $\lim_{x\to 0^+}\frac{\log x}{x}$：分子 $\log x \to -\infty$，分母 $x \to 0^+$（即 $\frac{1}{x} \to +\infty$），实为 $(-\infty)\times(+\infty) = -\infty$ <strong>确定型</strong>，绝非未定式；乱套洛必达会算出 $\lim \frac{1/x}{1} = +\infty$，正负号完全相反。</li>
            <li><strong>$0\cdot\infty$ 型与幂指未定式 $0^0, \infty^0, 1^\infty$ 标准化归（例 5.14–5.15，p. 64）：</strong>
              <ul>
                <li>$0\cdot\infty$ 型：<strong>优先把幂函数倒到分母</strong>（千万别把 $\log x$ 倒下去！）。例 5.14：在 $(0, \infty)$ 上 $(1/x)' = -1/x^2 \neq 0$，故 $\lim_{x\to 0^+} x\log x = \lim_{x\to 0^+}\frac{\log x}{1/x} \stackrel{\infty/\infty}{=} \lim_{x\to 0^+}\frac{1/x}{-1/x^2} = \lim_{x\to 0^+}(-x) = 0$。</li>
                <li>幂指未定式 $u(x)^{v(x)}$（$u > 0$）：统一改写为 $e^{v(x)\log u(x)}$，先求指数极限 $L = \lim v(x)\log u(x)$，再由 $\exp$ 的连续性（命题 3.39）穿入极限得 $e^L$！例 5.15：$\lim_{x\to\infty} x^{1/x} = \exp\!\left(\lim_{x\to\infty}\frac{\log x}{x}\right) = e^0 = 1$。</li>
              </ul>
            </li>
          </ul>`
        }
      ]
    },
    {
      id: "5.3",
      titleEn: "5.3–5.4 Implicit Differentiation & Logarithmic Differentiation (L10)",
      titleZh: "5.3–5.4 隐函数求导法与对数求导法 (L10)",
      intuition: {
        en: String.raw`<p><strong>Implicit Curves Without Solving for $y$:</strong> Curves like the circle $x^2 + y^2 = r^2$ or Folium of Descartes $x^3 + y^3 = 6xy$ fail the vertical-line test globally, yet locally near most points they behave like a smooth graph $y = y(x)$! Differentiating both sides with respect to $x$ via the Chain Rule extracts $\frac{dy}{dx}$ linearly without ever solving a quadratic or cubic equation.</p>
        <p><strong>Logarithmic Differentiation Turns Products &amp; Variable Exponents into Sums:</strong> Taking $\log|y|$ converts $A \cdot B / C$ into $\log|A| + \log|B| - \log|C|$ and pulls variable exponents $v(x)$ down in front of $\log u(x)$!</p>`,
        zh: String.raw`<p><strong>无需硬解方程的隐函数求导：</strong> 圆 $x^2 + y^2 = r^2$ 或笛卡尔叶形线 $x^3 + y^3 = 6xy$ 整体不是单值函数，甚至难以解出 $y = f(x)$；但在绝大多数点附近，曲线局部就是一条光滑函数图像 $y = y(x)$！方程两边直接对 $x$ 求导，凡遇到 $y$ 就按链式法则补乘 $\frac{dy}{dx}$，关于 $\frac{dy}{dx}$ 永远只是一次线性方程！</p>
        <p><strong>对数求导法的降维思路：</strong> 自然对数把乘除转化为加减、把变指数拉下来转化为乘积，系统解决“变底变指数 $u(x)^{v(x)}$”与“多因子根式分式连乘除”两类复杂求导问题。</p>`
      },
      concepts: [
        {
          type: "method",
          labelEn: "Section 5.3 & Examples 5.17–5.18, Remark 5.19 (Implicit Differentiation Workflow)",
          labelZh: "5.3 节与例 5.17–5.18、注记 5.19（隐函数求导三步标准流程与曲线点核验）",
          contentEn: String.raw`<p><strong>Implicit Differentiation Workflow:</strong> Given $F(x, y) = c$ and a point $(x_0, y_0)$:</p>
          <ol>
            <li><strong>Verify $(x_0, y_0)$ actually satisfies the curve equation</strong> (Remark 5.19 — plugging a point NOT on the curve into $\frac{dy}{dx}$ gives meaningless numbers!).</li>
            <li>Differentiate both sides with respect to $x$, treating $y = y(x)$ via Chain &amp; Product Rules: e.g. $\frac{d}{dx}(y^n) = ny^{n-1}\frac{dy}{dx}$ and $\frac{d}{dx}(xy) = y + x\frac{dy}{dx}$.</li>
            <li>Collect all terms containing $\frac{dy}{dx}$ on one side and solve for $\frac{dy}{dx}$ (valid where the coefficient of $\frac{dy}{dx}$ is non-zero).</li>
          </ol>
          <ul>
            <li><strong>Example 5.17 (Circle $x^2 + y^2 = r^2$):</strong> $2x + 2y\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{x}{y}$ for $y \neq 0$ (perpendicular to radius slope $y/x$!). At $(r, 0)$ and $(-r, 0)$ where $y = 0$, the circle has vertical tangents $x = \pm r$.</li>
            <li><strong>Example 5.18 (Folium $x^3 + y^3 = 6xy$ at $(3, 3)$):</strong> First verify $3^3 + 3^3 = 54 = 6(3)(3)$. Differentiating gives $3x^2 + 3y^2\frac{dy}{dx} = 6y + 6x\frac{dy}{dx} \implies (y^2 - 2x)\frac{dy}{dx} = 2y - x^2 \implies \frac{dy}{dx} = \frac{2y - x^2}{y^2 - 2x}$ ($y^2 \neq 2x$). At $(3, 3)$, $\frac{dy}{dx} = \frac{6 - 9}{9 - 6} = -1$, so the tangent line is $y - 3 = -(x - 3)$, i.e. $x + y = 6$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>隐函数求导三步标准规范：</strong></p>
          <ol>
            <li><strong>先核验点 $(x_0, y_0)$ 确实在曲线上</strong>（注记 5.19 警示：若点根本不满足原方程，代进导数公式算出的数字毫无几何意义）；</li>
            <li>方程两边同时对 $x$ 求导，牢记 $y = y(x)$：遇到 $y^n$ 求导得 $ny^{n-1}\frac{dy}{dx}$，遇到乘积项 $xy$ 必须用乘积法则得 $y + x\frac{dy}{dx}$（切勿漏掉前一项）；</li>
            <li>移项合并含 $\frac{dy}{dx}$ 的项，在系数非零条件下解出 $\frac{dy}{dx}$（求某点切线时可直接把 $(x_0, y_0)$ 数值代入求导后的方程再解 $\frac{dy}{dx}$）。</li>
          </ol>
          <ul>
            <li><strong>例 5.17（圆 $x^2 + y^2 = r^2$）：</strong> $2x + 2y\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{x}{y}\ (y \neq 0)$；当 $y = 0$ 时对应左右端点 $(\pm r, 0)$ 处的铅直切线 $x = \pm r$。</li>
            <li><strong>例 5.18（笛卡尔叶形线 $x^3 + y^3 = 6xy$ 在 $(3, 3)$ 处）：</strong> 先验点 $27 + 27 = 54 = 6\times 9$ 成立。求导得 $3x^2 + 3y^2\frac{dy}{dx} = 6y + 6x\frac{dy}{dx} \implies \frac{dy}{dx} = \frac{2y - x^2}{y^2 - 2x}\ (y^2 \neq 2x)$。代入 $(3, 3)$ 得斜率 $\frac{6-9}{9-6} = -1$，切线为 $y - 3 = -(x - 3)$（即 $x + y = 6$）。</li>
          </ul>`
        },
        {
          type: "theorem",
          labelEn: "Section 5.4 & Examples 5.20–5.22 (General Exponentials, Real Powers & Logarithmic Differentiation)",
          labelZh: "5.4 节与例 5.20–5.22（一般指数导数、实指数幂法则与对数求导法）",
          contentEn: String.raw`<ul>
            <li><strong>General Base Exponential ($b > 0$):</strong> Writing $b^x = e^{x\log b}$, the Chain Rule gives $\frac{d}{dx}(b^x) = b^x \log b$. Similarly, for $b > 0, b \neq 1$, $\log_b x = \frac{\log x}{\log b}$ gives $\frac{d}{dx}(\log_b x) = \frac{1}{x\log b}$ ($x > 0$).</li>
            <li><strong>Example 5.20 (Real Power Rule on $(0, \infty)$):</strong> For ANY real $r \in \mathbb{R}$ and $x > 0$, $x^r = e^{r\log x}$, so $\frac{d}{dx}(x^r) = e^{r\log x}\cdot \frac{r}{x} = x^r \cdot \frac{r}{x} = rx^{r-1}$.</li>
            <li><strong>Example 5.21 (Variable Base &amp; Variable Exponent $y = x^x$, $x > 0$):</strong> Take $\log y = x\log x$. Implicit/chain differentiation gives $\frac{y'}{y} = 1\cdot\log x + x\cdot\frac{1}{x} = \log x + 1$, hence $(x^x)' = x^x(\log x + 1)$! (Equivalently, $\big(e^{x\log x}\big)' = e^{x\log x}(\log x + 1)$.)</li>
            <li><strong>Example 5.22 (Multi-Factor Product/Quotient, pp. 67–68):</strong> For $y = \frac{x^2\sqrt{x + 1}}{(2x + 1)^3}$ (natural domain $[-1, \infty) \setminus \{-\frac{1}{2}\}$), the lecture notes restrict to $x > 0$ (where $y > 0$), giving $\log y = 2\log x + \frac{1}{2}\log(x + 1) - 3\log(2x + 1)$. Extending to the open domain of differentiability $(-1, \infty) \setminus \{-\frac{1}{2}\}$ via $\frac{d}{dx}\log|y| = \frac{y'}{y}$, for $x \in (-1, \infty) \setminus \{-\frac{1}{2}, 0\}$ (where $y \neq 0$) we get
            $$y' = \frac{x^2\sqrt{x + 1}}{(2x + 1)^3}\left(\frac{2}{x} + \frac{1}{2(x + 1)} - \frac{6}{2x + 1}\right) = \frac{x(4 + x - 2x^2)}{2\sqrt{x + 1}(2x + 1)^4},$$
            while at $x = 0$ the squared factor $x^2$ ensures $y$ is still differentiable with $y'(0) = 0$ (matching the combined rational form at $x = 0$; by contrast, at the boundary point $x = -1 \in \operatorname{dom}(y)$, $\sqrt{x + 1}$ has a vertical tangent so $y$ is not right-differentiable at $-1$, and $x = -\frac{1}{2} \notin \operatorname{dom}(y)$).</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>一般底数指数与对数求导（$b > 0$）：</strong> 由 $b^x = e^{x\log b}$ 及链式法则得 $(b^x)' = b^x \log b$；由换底公式 $\log_b x = \frac{\log x}{\log b}\ (b \neq 1)$ 得 $(\log_b x)' = \frac{1}{x\log b}\ (x > 0)$。</li>
            <li><strong>例 5.20（任意实指数幂法则）：</strong> 对任意 $r \in \mathbb{R}$ 及 $x > 0$，利用 $x^r = e^{r\log x}$ 求导得 $(x^r)' = e^{r\log x}\cdot \frac{r}{x} = rx^{r-1}$（将第 4 章的整数幂法则推广到全体实指数如 $x^{\sqrt{2}}, x^\pi$）。</li>
            <li><strong>例 5.21（幂指函数标杆 $y = x^x,\ x > 0$）：</strong> 两边取对数 $\log y = x\log x$，对 $x$ 求导得 $\frac{y'}{y} = \log x + x\cdot\frac{1}{x} = \log x + 1$，两边乘回 $y$ 得 $(x^x)' = x^x(\log x + 1)$（恰好等于“视指数为常数求导”与“视底数为常数求导”两项之和）。</li>
            <li><strong>例 5.22（多因子连乘除开方求导与定义域/可导域区分，pp. 67–68）：</strong> 讲义例 5.22 原题在 $x > 0$ 上讨论（此时 $y = \frac{x^2\sqrt{x + 1}}{(2x + 1)^3} > 0$ 恒正，直接取 $\log y$）。原函数的自然定义域为 $[-1, \infty) \setminus \{-\frac{1}{2}\}$（$y(-1) = 0$ 有定义，$x = -\frac{1}{2}$ 无定义），而可导开集为 $(-1, \infty) \setminus \{-\frac{1}{2}\}$：对 $x \in (-1, \infty) \setminus \{-\frac{1}{2}, 0\}$（使 $y \neq 0$）取绝对值对数 $\log|y| = 2\log|x| + \frac{1}{2}\log(x + 1) - 3\log|2x + 1|$ 并通分化简得
            $$y' = \frac{x^2\sqrt{x + 1}}{(2x + 1)^3}\left(\frac{2}{x} + \frac{1}{2(x + 1)} - \frac{6}{2x + 1}\right) = \frac{x(4 + x - 2x^2)}{2\sqrt{x + 1}(2x + 1)^4};$$
            在零点 $x = 0$ 处因含平方因子 $x^2$，按差商定义或商法则知 $y$ 同样可导且 $y'(0) = 0$（与通分后的公式在 $x = 0$ 处一致）；而在闭左端点 $x = -1$ 处因 $\sqrt{x + 1}$ 切线铅直（右差商 $\to -\infty$），$y$ 在 $x = -1$ 处不可导。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of General Exponential, Real Power Rule (Example 5.20) &amp; Logarithmic Derivative Identity:</strong></p>
          <ol>
            <li><strong>General exponential rule ($b > 0$):</strong> By definition $b^x := e^{x\log b}$ for $x \in \mathbb{R}$. Applying the Chain Rule (Theorem 4.21) with outer function $e^u$ and inner linear function $u(x) = (\log b)x$ gives $\frac{d}{dx}(b^x) = e^{x\log b}\cdot \log b = b^x \log b$.</li>
            <li><strong>Real Power Rule on $(0, \infty)$ (Example 5.20, completing Theorem 4.12):</strong> Fix $r \in \mathbb{R}$. For $x > 0$, write $x^r = e^{r\log x}$. Since $u(x) = r\log x$ is differentiable on $(0, \infty)$ with $u'(x) = \frac{r}{x}$ (Example 5.3), the Chain Rule yields
            $$\frac{d}{dx}(x^r) = e^{r\log x} \cdot \frac{r}{x} = x^r \cdot r x^{-1} = r x^{r - 1}.$$</li>
            <li><strong>Logarithmic derivative of $|y(x)|$ where $y(x) \neq 0$:</strong> Suppose $y$ is differentiable at $x$ and $y(x) \neq 0$. By continuity (Theorem 4.7), $y$ keeps a strict sign near $x$: if $y > 0$ near $x$, then $\log|y| = \log y$ and Chain Rule gives $(\log|y|)' = \frac{y'}{y}$; if $y < 0$ near $x$, then $\log|y| = \log(-y)$ and Chain Rule gives $(\log(-y))' = \frac{1}{-y}\cdot(-y') = \frac{y'}{y}$. In both cases, $\frac{d}{dx}\log|y(x)| = \frac{y'(x)}{y(x)}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>一般指数导数、实幂法则（例 5.20）与绝对值对数导数恒等式三步证明：</strong></p>
          <ol>
            <li><strong>一般底数指数函数求导（$b > 0$）：</strong> 对任意 $x \in \mathbb{R}$，由定义 $b^x := e^{x\log b}$ 结合链式法则（定理 4.21）得 $(b^x)' = e^{x\log b}\cdot (x\log b)' = b^x \log b$。</li>
            <li><strong>任意实指数幂求导法则（例 5.20，补全定理 4.12）：</strong> 固定任意 $r \in \mathbb{R}$。当 $x > 0$ 时，恒有 $x^r = e^{r\log x}$。因内层 $u(x) = r\log x$ 在 $(0, \infty)$ 上可导且 $u'(x) = \frac{r}{x}$（例 5.3），由链式法则得：
            $$\frac{d}{dx}(x^r) = e^{r\log x}\cdot \frac{r}{x} = x^r \cdot \frac{r}{x} = r x^{r - 1}.$$</li>
            <li><strong>绝对值对数求导恒等式 $\frac{d}{dx}\log|y(x)| = \frac{y'(x)}{y(x)}\ (y(x) \neq 0)$：</strong> 设 $y$ 在 $x$ 处可导且 $y(x) \neq 0$，由连续保号性知在 $x$ 的小邻域内 $y$ 保持严格同号：若 $y > 0$，则 $\log|y| = \log y$，链式法则得 $\frac{y'}{y}$；若 $y < 0$，则 $\log|y| = \log(-y)$，链式法则得 $\frac{1}{-y}\cdot(-y') = \frac{y'}{y}$。故只要 $y(x) \neq 0$，恒有 $(\log|y|)' = \frac{y'}{y}$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "5.5",
      titleEn: "5.5 Parameterised Curves, Direction of Travel & Vertical Tangents (L10)",
      titleZh: "5.5 参数曲线、运动方向与切线/铅直切线斜率 (L10)",
      intuition: {
        en: String.raw`<p><strong>A Moving Particle in the Plane:</strong> Instead of forcing $y$ to be a single-valued function of $x$, a parameterised curve $(x(t), y(t))$ tracks a particle's position at time $t$, recording <em>both</em> the geometric trace and the <strong>direction of travel</strong> as $t$ increases! The horizontal velocity is $\frac{dx}{dt}$ and the vertical velocity is $\frac{dy}{dt}$, so whenever $\frac{dx}{dt} \neq 0$, the instantaneous slope of the path is $\frac{dy/dt}{dx/dt}$.</p>`,
        zh: String.raw`<p><strong>平面质点运动视角：</strong> 参数曲线 $(x(t), y(t))$ 把曲线看作质点随时间参数 $t$ 增大而划出的轨迹——不仅能轻松描绘圆、自交环线等非单值曲线，还自带<strong>运动方向箭头</strong>！水平速度为 $\frac{dx}{dt}$，竖直速度为 $\frac{dy}{dt}$：只要水平速度 $\frac{dx}{dt} \neq 0$，轨迹瞬时切线斜率就是竖直速度与水平速度之比 $\frac{dy/dt}{dx/dt}$！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Definition 5.24 & Examples 5.25–5.27 (Parametric Tangent Formula & Unit Circle)",
          labelZh: "定义 5.24 与例 5.25–5.27（参数求导公式、消参对比与单位圆铅直切线）",
          contentEn: String.raw`<p><strong>Definition 5.24 &amp; Parametric Slope Formula:</strong> Let $x, y : I \to \mathbb{R}$ be differentiable on an interval $I$. At any parameter $t_0 \in I$ where <strong>$x'(t_0) = \frac{dx}{dt}(t_0) \neq 0$</strong>, the tangent slope to the curve $(x(t), y(t))$ is</p>
          $$\frac{dy}{dx}\bigg|_{t = t_0} = \frac{dy/dt}{dx/dt}\bigg|_{t = t_0} = \frac{y'(t_0)}{x'(t_0)}, \qquad \text{tangent line: } y - y(t_0) = \frac{y'(t_0)}{x'(t_0)}\big(x - x(t_0)\big).$$
          <ul>
            <li><strong>Horizontal vs. Vertical Tangents:</strong>
              <ul>
                <li>If $y'(t_0) = 0$ and $x'(t_0) \neq 0$: <strong>horizontal tangent</strong> $y = y(t_0)$ (slope $0$).</li>
                <li>If $x'(t_0) = 0$ and $y'(t_0) \neq 0$: $\frac{dy}{dx}$ is undefined and the curve has a <strong>vertical tangent</strong> $x = x(t_0)$! (If $x'(t_0) = y'(t_0) = 0$, the particle momentarily stops—inspect $\lim_{t\to t_0}\frac{y'(t)}{x'(t)}$ separately!)</li>
              </ul>
            </li>
            <li><strong>Examples 5.25–5.26 ($x = t + 1,\ y = t^2 - 1$):</strong> $\frac{dx}{dt} = 1$, $\frac{dy}{dt} = 2t$, so $\frac{dy}{dx} = 2t$. At $t = 2$, the point is $(3, 3)$ and slope is $4$, giving tangent $y - 3 = 4(x - 3)$ (matching elimination $y = (x - 1)^2 - 1 \implies y' = 2(x - 1) = 4$ at $x = 3$).</li>
            <li><strong>Example 5.27 (Unit Circle $x = \cos t,\ y = \sin t$, $t \in [0, 2\pi]$):</strong> Travels anticlockwise starting at $(1, 0)$. Here $\frac{dx}{dt} = -\sin t$ and $\frac{dy}{dt} = \cos t$, so $\frac{dy}{dx} = -\frac{\cos t}{\sin t}$ for $\sin t \neq 0$. At $t = \frac{\pi}{4}$, point $\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$, slope $-1$, tangent $x + y = \sqrt{2}$. At $t = 0$ (and $t = \pi$), $\frac{dx}{dt} = 0$ while $\frac{dy}{dt} = \pm 1 \neq 0$, giving vertical tangents $x = 1$ (and $x = -1$).</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定义 5.24 与参数求导公式：</strong> 设区间 $I$ 上 $x(t), y(t)$ 可导。在满足 <strong>$x'(t_0) = \frac{dx}{dt}(t_0) \neq 0$</strong> 的参数 $t_0$ 处，曲线切线斜率与切线方程为：</p>
          $$\frac{dy}{dx}\bigg|_{t = t_0} = \frac{dy/dt}{dx/dt}\bigg|_{t = t_0} = \frac{y'(t_0)}{x'(t_0)}, \qquad y - y(t_0) = \frac{y'(t_0)}{x'(t_0)}\big(x - x(t_0)\big).$$
          <ul>
            <li><strong>水平切线 vs 铅直切线判别表：</strong>
              <ul>
                <li>若 $y'(t_0) = 0$ 且 $x'(t_0) \neq 0$：斜率为 $0$，对应<strong>水平切线</strong> $y = y(t_0)$；</li>
                <li>若 $x'(t_0) = 0$ 且 $y'(t_0) \neq 0$：不能代商公式，对应<strong>铅直切线</strong> $x = x(t_0)$！（若 $x'(t_0) = y'(t_0) = 0$ 同时为零，则需进一步求极限 $\lim_{t\to t_0}\frac{y'(t)}{x'(t)}$ 单独分析，如尖点！）</li>
              </ul>
            </li>
            <li><strong>例 5.25–5.26（抛物线 $x = t + 1,\ y = t^2 - 1$）：</strong> $\frac{dy}{dx} = \frac{2t}{1} = 2t$；在 $t = 2$ 处点为 $(3, 3)$、斜率为 $4$，切线为 $y - 3 = 4(x - 3)$（与消参 $y = (x-1)^2 - 1$ 结果完全一致）。</li>
            <li><strong>例 5.27（逆时针单位圆 $x = \cos t,\ y = \sin t$）：</strong> 当 $\sin t \neq 0$ 时 $\frac{dy}{dx} = -\frac{\cos t}{\sin t}$；在 $t = \frac{\pi}{4}$ 处点为 $\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$，斜率 $-1$，切线 $x + y = \sqrt{2}$；在 $t = 0$（点 $(1,0)$）处 $\frac{dx}{dt} = 0,\ \frac{dy}{dt} = 1 \neq 0$，对应铅直切线 $x = 1$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Two Derivations of the Parametric Tangent Slope Formula ($\left.\frac{dy}{dx}\right|_{t=t_0} = \frac{y'(t_0)}{x'(t_0)}$ for $x'(t_0) \neq 0$):</strong></p>
          <ol>
            <li><strong>Secant difference-quotient derivation:</strong> Since $x'(t_0) = \lim_{t\to t_0}\frac{x(t)-x(t_0)}{t-t_0} \neq 0$, there exists $\delta > 0$ such that $x(t) \neq x(t_0)$ for all $t \in I$ with $0 < |t - t_0| < \delta$. Dividing numerator and denominator of the secant slope by $t - t_0 \neq 0$ and applying the Quotient Law (Theorem 3.11) gives
            $$\lim_{t\to t_0}\frac{y(t) - y(t_0)}{x(t) - x(t_0)} = \lim_{t\to t_0}\frac{\dfrac{y(t) - y(t_0)}{t - t_0}}{\dfrac{x(t) - x(t_0)}{t - t_0}} = \frac{y'(t_0)}{x'(t_0)}.$$</li>
            <li><strong>Chain-Rule derivation (when $y = Y(x)$ locally):</strong> Suppose $x$ is strictly monotone on a subinterval around $t_0$ so that the curve is locally the graph $y = Y(x)$, i.e. $y(t) = Y(x(t))$. If $Y$ is differentiable at $x_0 = x(t_0)$ (or by Theorem 5.1 applied to $x^{-1}$), the Chain Rule (Theorem 4.21) gives $y'(t_0) = Y'(x_0)\cdot x'(t_0)$; dividing by $x'(t_0) \neq 0$ yields $\left.\frac{dy}{dx}\right|_{t=t_0} = Y'(x_0) = \frac{y'(t_0)}{x'(t_0)}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>参数曲线切线斜率公式 $\left.\frac{dy}{dx}\right|_{t=t_0} = \frac{y'(t_0)}{x'(t_0)}\ (x'(t_0) \neq 0)$ 两种推导：</strong></p>
          <ol>
            <li><strong>割线差商同除 $\Delta t$ 法：</strong> 因 $x'(t_0) = \lim_{t\to t_0}\frac{x(t)-x(t_0)}{t-t_0} \neq 0$，由极限保号性知存在 $\delta > 0$，当 $0 < |t - t_0| < \delta$ 时必有 $x(t) \neq x(t_0)$。将平面割线斜率分子分母同除以 $t - t_0 \neq 0$，由函数极限商法则（定理 3.11）得：
            $$\lim_{t\to t_0}\frac{y(t) - y(t_0)}{x(t) - x(t_0)} = \lim_{t\to t_0}\frac{\dfrac{y(t) - y(t_0)}{t - t_0}}{\dfrac{x(t) - x(t_0)}{t - t_0}} = \frac{y'(t_0)}{x'(t_0)}.$$</li>
            <li><strong>局部消参与链式法则法：</strong> 当曲线在 $t_0$ 附近局部可表为光滑函数 $y = Y(x)$（即 $y(t) = Y(x(t))$，或对局部严格单调的 $x(t)$ 应用反函数求导定理 5.1）时，由链式法则（定理 4.21）得 $\frac{dy}{dt}(t_0) = Y'(x(t_0))\cdot \frac{dx}{dt}(t_0)$；两边同除以 $x'(t_0) \neq 0$ 即得 $\left.\frac{dy}{dx}\right|_{t=t_0} = \frac{y'(t_0)}{x'(t_0)}$。 $\square$</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-5-16a",
      sourceEn: "Lecture Notes Exercise 5.16 (Parts 1–6 — Circularity Warning, 0/0 & ∞/∞ L'Hôpital Limits, pp. 64–65 / PDF pp. 70–71; Week 2 Seminar 2)",
      sourceZh: "讲义习题 5.16（第 1–6 题 —— 基本极限防循环论证及 0/0、∞/∞ 型洛必达训练，pp. 64–65 / PDF pp. 70–71；Seminar 2 必做）",
      questionEn: String.raw`<p>Evaluate the following limits from Exercise 5.16, carefully checking hypotheses and noting where L'Hôpital's Rule would be circular:</p>
      <p>1. $\displaystyle\lim_{x\to 0} \frac{\sin x}{x}$ &emsp; 2. $\displaystyle\lim_{x\to 0} \frac{\log(1 + x)}{x}$ &emsp; 3. $\displaystyle\lim_{x\to 0} \frac{1 - \cos x}{x^2}$ &emsp; 4. $\displaystyle\lim_{x\to 0} \frac{e^x - 1 - x}{x^2}$ &emsp; 5. $\displaystyle\lim_{x\to\infty} \frac{\log x}{x^2}$ &emsp; 6. $\displaystyle\lim_{x\to\infty} \frac{x^3}{e^x}$.</p>`,
      questionZh: String.raw`<p>求解讲义习题 5.16 第 1–6 题，严格核查未定式类型与前提条件（并在第 1 题说明注记 5.7 的循环论证警示）：</p>
      <p>1. $\displaystyle\lim_{x\to 0} \frac{\sin x}{x}$ &emsp; 2. $\displaystyle\lim_{x\to 0} \frac{\log(1 + x)}{x}$ &emsp; 3. $\displaystyle\lim_{x\to 0} \frac{1 - \cos x}{x^2}$ &emsp; 4. $\displaystyle\lim_{x\to 0} \frac{e^x - 1 - x}{x^2}$ &emsp; 5. $\displaystyle\lim_{x\to\infty} \frac{\log x}{x^2}$ &emsp; 6. $\displaystyle\lim_{x\to\infty} \frac{x^3}{e^x}$。</p>`,
      solutionEn: String.raw`<ol>
        <li><strong>$\lim_{x\to 0}\frac{\sin x}{x} = 1$:</strong> By Remark 5.7, do <strong>not</strong> justify this fundamental limit by L'Hôpital's Rule (since $(\sin x)' = \cos x$ was proved using $\lim_{h\to 0}\frac{\sin h}{h} = 1$ in Proposition 4.10!). Instead cite Proposition 4.10 (unit-circle sector-area squeeze $\cos x \le \frac{\sin x}{x} \le 1$ on $0 < |x| < \frac{\pi}{2}$).</li>
        <li><strong>$\lim_{x\to 0}\frac{\log(1 + x)}{x} = 1$:</strong> Form $0/0$ ($\log 1 = 0$); on $(-1, \infty)\setminus\{0\}$ both functions are differentiable with $(x)' = 1 \neq 0$. Either recognise this directly as $(\log t)'|_{t=1} = \frac{1}{1} = 1$, or apply L'Hôpital: $\lim_{x\to 0}\frac{1/(1+x)}{1} = 1$.</li>
        <li><strong>$\lim_{x\to 0}\frac{1 - \cos x}{x^2} = \frac{1}{2}$:</strong> Form $0/0$, $(x^2)' = 2x \neq 0$ for $x \neq 0$. L'Hôpital once gives $\lim_{x\to 0}\frac{\sin x}{2x} = \frac{1}{2}\cdot 1 = \frac{1}{2}$ (using Prop. 4.10, or a second L'Hôpital step $\lim_{x\to 0}\frac{\cos x}{2} = \frac{1}{2}$ once $\sin' = \cos$ is already established).</li>
        <li><strong>$\lim_{x\to 0}\frac{e^x - 1 - x}{x^2} = \frac{1}{2}$:</strong> Form $0/0$, $(x^2)' = 2x \neq 0$ for $x \neq 0$. First L'Hôpital gives $\lim_{x\to 0}\frac{e^x - 1}{2x}$, which is <em>still</em> $0/0$ with $(2x)' = 2 \neq 0$; second L'Hôpital gives $\lim_{x\to 0}\frac{e^x}{2} = \frac{1}{2}$.</li>
        <li><strong>$\lim_{x\to\infty}\frac{\log x}{x^2} = 0$:</strong> Form $\infty/\infty$, $(x^2)' = 2x \neq 0$ for $x > 0$. L'Hôpital gives $\lim_{x\to\infty}\frac{1/x}{2x} = \lim_{x\to\infty}\frac{1}{2x^2} = 0$.</li>
        <li><strong>$\lim_{x\to\infty}\frac{x^3}{e^x} = 0$:</strong> Form $\infty/\infty$, $(e^x)' = e^x \neq 0$. Applying L'Hôpital three times (checking $\infty/\infty$ each time):
        $$\lim_{x\to\infty}\frac{x^3}{e^x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{3x^2}{e^x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{6x}{e^x} \stackrel{\infty/\infty}{=} \lim_{x\to\infty}\frac{6}{e^x} = 0.$$</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>$\lim_{x\to 0}\frac{\sin x}{x} = 1$：</strong> 按<strong>注记 5.7</strong>，若作为基本极限推导题，<strong>绝不可用洛必达法则</strong>（因 $(\sin x)' = \cos x$ 正是由该极限推出的），应直接引用命题 4.10（单位圆扇形面积不等式在 $0 < |x| < \frac{\pi}{2}$ 上给出 $\cos x \le \frac{\sin x}{x} \le 1$，夹逼即得 $1$）。</li>
        <li><strong>$\lim_{x\to 0}\frac{\log(1 + x)}{x} = 1$：</strong> 属 $0/0$ 型，既可直接识别为 $t \mapsto \log t$ 在 $t = 1$ 处的导数定义 $(\log t)'|_{t=1} = 1$，也可用洛必达法则（分母导数 $(x)' = 1 \neq 0$）：$\lim_{x\to 0}\frac{1/(1+x)}{1} = 1$。</li>
        <li><strong>$\lim_{x\to 0}\frac{1 - \cos x}{x^2} = \frac{1}{2}$：</strong> 属 $0/0$ 型，$x \neq 0$ 时 $(x^2)' = 2x \neq 0$。用一次洛必达化为 $\lim_{x\to 0}\frac{\sin x}{2x} = \frac{1}{2}\lim_{x\to 0}\frac{\sin x}{x} = \frac{1}{2}$（由命题 4.10，或再洛一次 $\lim_{x\to 0}\frac{\cos x}{2} = \frac{1}{2}$）。</li>
        <li><strong>$\lim_{x\to 0}\frac{e^x - 1 - x}{x^2} = \frac{1}{2}$：</strong> 属 $0/0$ 型，第一次洛必达得 $\lim_{x\to 0}\frac{e^x - 1}{2x}$；核验仍属 $0/0$ 型且 $(2x)' = 2 \neq 0$，第二次洛必达得 $\lim_{x\to 0}\frac{e^x}{2} = \frac{1}{2}$。</li>
        <li><strong>$\lim_{x\to\infty}\frac{\log x}{x^2} = 0$：</strong> 属 $\infty/\infty$ 型，$x > 0$ 时 $(x^2)' = 2x \neq 0$，洛必达一步得 $\lim_{x\to\infty}\frac{1/x}{2x} = \lim_{x\to\infty}\frac{1}{2x^2} = 0$。</li>
        <li><strong>$\lim_{x\to\infty}\frac{x^3}{e^x} = 0$：</strong> 连续三次核验 $\infty/\infty$ 型并对 $(e^x)' = e^x \neq 0$ 用洛必达：$\lim_{x\to\infty}\frac{x^3}{e^x} = \lim_{x\to\infty}\frac{3x^2}{e^x} = \lim_{x\to\infty}\frac{6x}{e^x} = \lim_{x\to\infty}\frac{6}{e^x} = 0$。</li>
      </ol>`,
      keyPointEn: String.raw`Always verify the $0/0$ or $\infty/\infty$ form and $g'(x) \neq 0$ on a punctured neighbourhood before every L'Hôpital step, and never apply L'Hôpital's Rule to prove the foundational trigonometric limit $\lim_{x\to 0}\frac{\sin x}{x} = 1$ (Proposition 4.10, Remark 5.7).`,
      keyPointZh: String.raw`每次使用洛必达法则前都必须重新核验 $0/0$ 或 $\infty/\infty$ 未定式及去心邻域内 $g'(x)\neq 0$，且对基石极限 $\lim_{x\to 0}\frac{\sin x}{x} = 1$ 须引用命题 4.10 而不能循环调用洛必达法则（注记 5.7）。`
    },
    {
      id: "mfc-lec-5-16b",
      sourceEn: "Lecture Notes Exercise 5.16 (Parts 7–11 — Limit Algebra, Continuity vs. L'Hôpital & 0·∞, 0⁰, 1^∞ Forms, pp. 64–65 / PDF pp. 70–71)",
      sourceZh: "讲义习题 5.16（第 7–11 题 —— 代数约分、连续代值判别及 0·∞ / 0⁰ / 1^∞ 型极限，pp. 64–65 / PDF pp. 70–71；Seminar 2 重点）",
      questionEn: String.raw`<p>Evaluate Parts 7–11 of Exercise 5.16 by first recording the form obtained by direct substitution, then choosing limit algebra, continuity, or L'Hôpital's Rule as appropriate:</p>
      <p>7. $\displaystyle\lim_{x\to 2} \frac{x^2 - 4}{x - 2}$ &emsp; 8. $\displaystyle\lim_{x\to 2} \frac{x + 1}{x - 1}$ &emsp; 9. $\displaystyle\lim_{x\to 0^+} x^2 \log x$ &emsp; 10. $\displaystyle\lim_{x\to 0^+} x^x$ &emsp; 11. $\displaystyle\lim_{x\to\infty} \left(1 + \frac{1}{x}\right)^x$.</p>`,
      questionZh: String.raw`<p>求解讲义习题 5.16 第 7–11 题（每题先代值检验极限型态，再择优采用代数约分、连续性代值、指对变形或洛必达法则）：</p>
      <p>7. $\displaystyle\lim_{x\to 2} \frac{x^2 - 4}{x - 2}$ &emsp; 8. $\displaystyle\lim_{x\to 2} \frac{x + 1}{x - 1}$ &emsp; 9. $\displaystyle\lim_{x\to 0^+} x^2 \log x$ &emsp; 10. $\displaystyle\lim_{x\to 0^+} x^x$ &emsp; 11. $\displaystyle\lim_{x\to\infty} \left(1 + \frac{1}{x}\right)^x$。</p>`,
      solutionEn: String.raw`<ol start="7">
        <li><strong>$\lim_{x\to 2}\frac{x^2 - 4}{x - 2} = 4$:</strong> Form $0/0$. Direct algebraic factoring is simplest: for $x \neq 2$, $\frac{(x-2)(x+2)}{x-2} = x + 2 \to 4$ (L'Hôpital $\lim_{x\to 2}\frac{2x}{1} = 4$ also agrees).</li>
        <li><strong>$\lim_{x\to 2}\frac{x + 1}{x - 1} = 3$ (TRAP — NOT indeterminate!):</strong> At $x = 2$, numerator $\to 3$ and denominator $\to 1 \neq 0$, so by continuity (Theorem 3.25) direct substitution gives $\frac{2 + 1}{2 - 1} = 3$! (Blindly applying L'Hôpital would falsely give $\frac{1}{1} = 1$!)</li>
        <li><strong>$\lim_{x\to 0^+} x^2 \log x = 0$ ($0 \cdot (-\infty)$ form):</strong> Move $x^2$ into the denominator as $x^{-2}$:
        $$\lim_{x\to 0^+} x^2 \log x = \lim_{x\to 0^+} \frac{\log x}{x^{-2}} \stackrel{-\infty/\infty}{=} \lim_{x\to 0^+} \frac{1/x}{-2x^{-3}} = \lim_{x\to 0^+} \left(-\frac{x^2}{2}\right) = 0.$$</li>
        <li><strong>$\lim_{x\to 0^+} x^x = 1$ ($0^0$ form):</strong> Write $x^x = e^{x\log x}$ for $x > 0$. By Example 5.14, $\lim_{x\to 0^+} x\log x = \lim_{x\to 0^+}\frac{\log x}{1/x} = \lim_{x\to 0^+}(-x) = 0$. Since $\exp$ is continuous at $0$ (Prop. 3.39), $\lim_{x\to 0^+} x^x = e^0 = 1$.</li>
        <li><strong>$\lim_{x\to\infty}\left(1 + \frac{1}{x}\right)^x = e$ ($1^\infty$ form):</strong> For $x > 0$, write $\left(1 + \frac{1}{x}\right)^x = \exp\!\big(x\log(1 + 1/x)\big)$. Rewrite the exponent in $0/0$ form (or substitute $h = 1/x \to 0^+$):
        $$\lim_{x\to\infty} x\log\!\left(1 + \frac{1}{x}\right) = \lim_{x\to\infty} \frac{\log(1 + 1/x)}{1/x} = \lim_{h\to 0^+} \frac{\log(1 + h)}{h} = 1.$$
        By continuity of $\exp$ at $1$, $\lim_{x\to\infty}\left(1 + \frac{1}{x}\right)^x = e^1 = e$.</li>
      </ol>`,
      solutionZh: String.raw`<ol start="7">
        <li><strong>$\lim_{x\to 2}\frac{x^2 - 4}{x - 2} = 4$：</strong> 虽属 $0/0$ 型，但直接因式分解最省力：当 $x \neq 2$ 时 $\frac{(x-2)(x+2)}{x-2} = x + 2 \to 4$（与洛必达 $\lim_{x\to 2}\frac{2x}{1} = 4$ 一致）。</li>
        <li><strong>$\lim_{x\to 2}\frac{x + 1}{x - 1} = 3$（经典陷阱 —— 绝非未定式！）：</strong> 代入 $x = 2$ 得分子 $\to 3$、分母 $\to 1 \neq 0$，由有理函数在 $x = 2$ 处连续直接代值得 $\frac{3}{1} = 3$（若不查前提硬套洛必达，会错误地算出 $\frac{1}{1} = 1$）。</li>
        <li><strong>$\lim_{x\to 0^+} x^2 \log x = 0$（$0\cdot\infty$ 型）：</strong> 将幂因子倒至分母化为 $\infty/\infty$ 型：
        $$\lim_{x\to 0^+} x^2 \log x = \lim_{x\to 0^+} \frac{\log x}{x^{-2}} \stackrel{-\infty/\infty}{=} \lim_{x\to 0^+} \frac{1/x}{-2x^{-3}} = \lim_{x\to 0^+} \left(-\frac{x^2}{2}\right) = 0.$$</li>
        <li><strong>$\lim_{x\to 0^+} x^x = 1$（$0^0$ 型）：</strong> 对 $x > 0$ 恒等改写为 $x^x = e^{x\log x}$。由例 5.14 知指数极限 $\lim_{x\to 0^+} x\log x = \lim_{x\to 0^+}\frac{\log x}{1/x} = \lim_{x\to 0^+}(-x) = 0$；再由 $\exp$ 在 $0$ 处连续（命题 3.39）得原极限 $= e^0 = 1$。</li>
        <li><strong>$\lim_{x\to\infty}\left(1 + \frac{1}{x}\right)^x = e$（$1^\infty$ 型）：</strong> 改写为 $\exp\!\big(x\log(1 + 1/x)\big)$。对指数部分令 $h = 1/x \to 0^+$（或直接对 $\frac{\log(1+1/x)}{1/x}$ 用洛必达）：
        $$\lim_{x\to\infty} \frac{\log(1 + 1/x)}{1/x} = \lim_{h\to 0^+} \frac{\log(1 + h)}{h} = 1 \implies \lim_{x\to\infty}\left(1 + \frac{1}{x}\right)^x = e^1 = e.$$</li>
      </ol>`,
      keyPointEn: String.raw`Test direct substitution first (Part 8 is $3/1$, not indeterminate!), move powers into the denominator for $0\cdot\infty$ forms, and convert $u(x)^{v(x)}$ via $\exp(v(x)\log u(x))$ plus continuity of $\exp$ (Proposition 3.39).`,
      keyPointZh: String.raw`求极限第一步永远是代值试探（如第 8 题直接代值得 $3/1$，并非未定式）；$0\cdot\infty$ 型优先将幂函数倒至分母，幂指未定式统一化为 $\exp(v(x)\log u(x))$ 并引用 $\exp$ 的连续性（命题 3.39）。`
    },
    {
      id: "mfc-lec-5-23",
      sourceEn: "Lecture Notes Exercise 5.23 (Parts 1–5 — General Bases, Logarithmic Differentiation & x^x Pitfalls, p. 68 / PDF p. 74)",
      sourceZh: "讲义习题 5.23（第 1–5 题 —— 一般底指对数、两种方法求 x^√x、对数求导法与 x^x 错法剖析，p. 68 / PDF p. 74）",
      questionEn: String.raw`<ol>
        <li>Differentiate $2^x$, $10^{3x}$, and $\log_2 x$.</li>
        <li>Differentiate $f(x) = x^{\sqrt{x}}$ ($x > 0$) in two ways: (a) logarithmic differentiation, and (b) rewriting $x^{\sqrt{x}} = e^{\sqrt{x}\log x}$.</li>
        <li>Use logarithmic differentiation to find $y'$ for $y = \dfrac{(x^2 + 1)^3\sqrt{x}}{(x + 4)^2}$, $x > 0$.</li>
        <li>Differentiate $g(x) = (\sin x)^x$ on $(0, \pi)$, and explain why the interval $0 < x < \pi$ is needed.</li>
        <li>Explain clearly why neither $x \cdot x^{x - 1}$ nor $x^x \log x$ is the derivative of $x^x$.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>分别求 $2^x$、$10^{3x}$ 与 $\log_2 x$ 的导函数。</li>
        <li>在 $x > 0$ 上用两种不同方法求 $f(x) = x^{\sqrt{x}}$ 的导数：(a) 两边取对数求导法；(b) 改写为指数形式 $e^{\sqrt{x}\log x}$ 用链式法则。</li>
        <li>用对数求导法求 $y = \dfrac{(x^2 + 1)^3\sqrt{x}}{(x + 4)^2}\ (x > 0)$ 的导数 $y'$。</li>
        <li>在区间 $0 < x < \pi$ 上求 $g(x) = (\sin x)^x$ 的导数，并解释为什么必须附加条件 $0 < x < \pi$。</li>
        <li>清晰解释：为什么把 $(x^x)'$ 写成 $x \cdot x^{x-1}$ 或写成 $x^x \log x$ 都是彻底错误的？</li>
      </ol>`,
      solutionEn: String.raw`<ol>
        <li><strong>General bases:</strong> $(2^x)' = 2^x \log 2$ ($x \in \mathbb{R}$); $\big(10^{3x}\big)' = \big(e^{3x\log 10}\big)' = 3(\log 10)\,10^{3x}$ ($x \in \mathbb{R}$); $(\log_2 x)' = \left(\frac{\log x}{\log 2}\right)' = \frac{1}{x\log 2}$ ($x > 0$).</li>
        <li><strong>Two derivations for $f(x) = x^{\sqrt{x}}$ ($x > 0$):</strong>
          <ul>
            <li><em>(a) Logarithmic differentiation:</em> $\log f(x) = \sqrt{x}\log x = x^{1/2}\log x$. Differentiating gives $\frac{f'(x)}{f(x)} = \frac{1}{2\sqrt{x}}\log x + \sqrt{x}\cdot\frac{1}{x} = \frac{\log x + 2}{2\sqrt{x}}$, so $f'(x) = x^{\sqrt{x}}\frac{\log x + 2}{2\sqrt{x}} = x^{\sqrt{x} - \frac{1}{2}}\left(1 + \frac{1}{2}\log x\right)$.</li>
            <li><em>(b) Exponential rewrite:</em> $f(x) = e^{\sqrt{x}\log x}$, so by the Chain &amp; Product Rules, $f'(x) = e^{\sqrt{x}\log x}\cdot\left(\frac{1}{2\sqrt{x}}\log x + \frac{\sqrt{x}}{x}\right) = x^{\sqrt{x}}\frac{\log x + 2}{2\sqrt{x}}$, matching (a)!</li>
          </ul>
        </li>
        <li><strong>Logarithmic differentiation for $y = \frac{(x^2 + 1)^3\sqrt{x}}{(x + 4)^2}$ ($x > 0$):</strong> Here $y > 0$ on $(0, \infty)$, and
        $$\log y = 3\log(x^2 + 1) + \frac{1}{2}\log x - 2\log(x + 4) \implies \frac{y'}{y} = \frac{6x}{x^2 + 1} + \frac{1}{2x} - \frac{2}{x + 4},$$
        hence $y' = \dfrac{(x^2 + 1)^3\sqrt{x}}{(x + 4)^2}\left(\dfrac{6x}{x^2 + 1} + \dfrac{1}{2x} - \dfrac{2}{x + 4}\right)$ for $x > 0$.</li>
        <li><strong>$g(x) = (\sin x)^x$ on $(0, \pi)$:</strong> A real variable exponent $a^x := e^{x\log a}$ requires a <strong>strictly positive base $a > 0$</strong> so that $\log a$ is defined; on $(0, \pi)$, $\sin x > 0$ holds everywhere (whereas at $x = 0, \pi$ we get $\sin x = 0$, and on $(\pi, 2\pi)$ $\sin x < 0$ so arbitrary real powers $(\sin x)^x$ are undefined in $\mathbb{R}$!). On $(0, \pi)$, $\log g(x) = x\log(\sin x)$, so
        $$\frac{g'(x)}{g(x)} = 1\cdot\log(\sin x) + x\cdot\frac{\cos x}{\sin x} \implies g'(x) = (\sin x)^x\left(\log(\sin x) + \frac{x\cos x}{\sin x}\right).$$</li>
        <li><strong>Why both naive rules fail on $x^x$:</strong>
          <ul>
            <li>The power rule $(x^r)' = rx^{r-1}$ assumes the exponent $r$ is a <strong>constant</strong> independent of $x$, so applying it to variable-exponent $x^x$ to get $x\cdot x^{x-1} = x^x$ ignores the variation of the exponent!</li>
            <li>The exponential rule $(b^x)' = b^x \log b$ assumes the base $b > 0$ is a <strong>constant</strong> independent of $x$, so applying it to variable-base $x^x$ to get $x^x\log x$ ignores the variation of the base!</li>
            <li>True derivative $(x^x)' = x^x(\log x + 1) = x^x\log x + x\cdot x^{x-1}$ combines <em>both</em> effects via the Product Rule on $x\log x$.</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>一般底指对数求导：</strong> $(2^x)' = 2^x\log 2\ (x \in \mathbb{R})$；$\big(10^{3x}\big)' = 3(\log 10)\,10^{3x}\ (x \in \mathbb{R})$；$(\log_2 x)' = \left(\frac{\log x}{\log 2}\right)' = \frac{1}{x\log 2}\ (x > 0)$。</li>
        <li><strong>一题两解 $f(x) = x^{\sqrt{x}}\ (x > 0)$：</strong>
          <ul>
            <li><em>(a) 对数求导法：</em> $\log f(x) = \sqrt{x}\log x \implies \frac{f'(x)}{f(x)} = \frac{\log x}{2\sqrt{x}} + \frac{\sqrt{x}}{x} = \frac{\log x + 2}{2\sqrt{x}} \implies f'(x) = x^{\sqrt{x}}\frac{\log x + 2}{2\sqrt{x}} = x^{\sqrt{x} - \frac{1}{2}}\left(1 + \frac{1}{2}\log x\right)$。</li>
            <li><em>(b) 指数恒等改写法：</em> $f(x) = e^{\sqrt{x}\log x}$，直接套链式 + 乘积法则得 $f'(x) = e^{\sqrt{x}\log x}\left(\frac{\log x}{2\sqrt{x}} + \frac{1}{\sqrt{x}}\right) = x^{\sqrt{x}}\frac{\log x + 2}{2\sqrt{x}}$，结果完全一致！</li>
          </ul>
        </li>
        <li><strong>多因子对数求导（$x > 0$ 时 $y > 0$）：</strong>
        $$\log y = 3\log(x^2 + 1) + \frac{1}{2}\log x - 2\log(x + 4) \implies y' = \frac{(x^2 + 1)^3\sqrt{x}}{(x + 4)^2}\left(\frac{6x}{x^2 + 1} + \frac{1}{2x} - \frac{2}{x + 4}\right).$$</li>
        <li><strong>$g(x) = (\sin x)^x$ 与区间 $(0, \pi)$ 的必要性：</strong> 实变指数幂 $a^x := e^{x\log a}$ 要求<strong>底数严格为正 $a > 0$</strong> 才能取自然对数；在 $0 < x < \pi$ 上恰好恒有 $\sin x > 0$（而在端点 $0, \pi$ 处 $\sin x = 0$，在 $(\pi, 2\pi)$ 上底数为负会导致无理数次幂在实数域内无定义！）。在 $(0, \pi)$ 上由 $\log g(x) = x\log(\sin x)$ 求导得：
        $$g'(x) = (\sin x)^x\left(\log(\sin x) + \frac{x\cos x}{\sin x}\right).$$</li>
        <li><strong>剖析 $x^x$ 两大常见错法：</strong> 幂法则 $(x^r)' = rx^{r-1}$ 的前提是<strong>指数 $r$ 为常数</strong>（写成 $x\cdot x^{x-1} = x^x$ 漏掉了指数随 $x$ 变化的贡献）；指数法则 $(b^x)' = b^x\log b$ 的前提是<strong>底数 $b$ 为常数</strong>（写成 $x^x\log x$ 漏掉了底数随 $x$ 变化的贡献）。正确导数 $x^x(\log x + 1) = x^x\log x + x\cdot x^{x-1}$ 恰为两项贡献之和！</li>
      </ol>`,
      keyPointEn: String.raw`Whenever BOTH the base $u(x) > 0$ and the exponent $v(x)$ depend on $x$, rewrite $u(x)^{v(x)} = e^{v(x)\log u(x)}$ or differentiate $\log y = v(x)\log u(x)$, checking first that $u(x) > 0$.`,
      keyPointZh: String.raw`凡底数 $u(x) > 0$ 与指数 $v(x)$ 同时含自变量 $x$，必须先确认底数严格为正，再通过取自然对数或改写为 $e^{v(x)\log u(x)}$ 求导，切勿单独套用常指数幂法则或常底指数法则。`
    },
    {
      id: "mfc-lec-5-28",
      sourceEn: "Lecture Notes Exercise 5.28 (Parts 1–6 — Parametric Curve x = t² + 1, y = t³ − 3t, Tangents & Loop Sketch, p. 71 / PDF p. 77; Seminar 2)",
      sourceZh: "讲义习题 5.28（第 1–6 题 —— 参数曲线 x = t² + 1, y = t³ − 3t 的轨迹方向、切线与自交闭环作图，p. 71 / PDF p. 77）",
      questionEn: String.raw`<p>Consider the parameterised curve $x(t) = t^2 + 1,\ y(t) = t^3 - 3t$ for $t \in \mathbb{R}$:</p>
      <ol>
        <li>Find the points on the curve at $t = -1, 0, 1$, and describe the direction of travel through them as $t$ increases.</li>
        <li>Compute $\dfrac{dx}{dt}$ and $\dfrac{dy}{dt}$.</li>
        <li>Find $\dfrac{dy}{dx}$ in terms of $t$ wherever $\dfrac{dx}{dt} \neq 0$.</li>
        <li>Find the equation of the tangent line at $t = 1$.</li>
        <li>Explain why $t = 0$ requires separate care, and determine the geometric tangent at $t = 0$.</li>
        <li>Sketch the curve for $-2 \le t \le 2$, marking the points from part 1 (and any self-intersection) and the direction of travel.</li>
      </ol>`,
      questionZh: String.raw`<p>考察参数曲线 $x(t) = t^2 + 1,\ y(t) = t^3 - 3t\ (t \in \mathbb{R})$：</p>
      <ol>
        <li>求出 $t = -1, 0, 1$ 对应的曲线坐标点，并说明当 $t$ 增大时质点依次经过它们的运动方向。</li>
        <li>计算 $\dfrac{dx}{dt}$ 与 $\dfrac{dy}{dt}$。</li>
        <li>在 $\dfrac{dx}{dt} \neq 0$ 的条件下用 $t$ 表示切线斜率 $\dfrac{dy}{dx}$。</li>
        <li>求曲线在 $t = 1$ 处的切线方程。</li>
        <li>解释为什么参数 $t = 0$ 处不能直接套斜率公式，并指出 $t = 0$ 处的几何切线。</li>
        <li>画出 $-2 \le t \le 2$ 上的曲线图像，标出第 1 问中的三个关键点（及自交点与起止点）以及运动方向箭头。</li>
      </ol>`,
      solutionEn: String.raw`<ol>
        <li><strong>Sample points &amp; travel order:</strong>
          <ul>
            <li>$t = -1 \implies (x(-1), y(-1)) = (2, 2)$;</li>
            <li>$t = 0 \implies (x(0), y(0)) = (1, 0)$;</li>
            <li>$t = 1 \implies (x(1), y(1)) = (2, -2)$.</li>
          </ul>
          As $t$ increases from $-1$ through $0$ to $1$, the particle moves left and downward from $(2, 2)$ to the leftmost vertex $(1, 0)$, then turns right and continues downward to $(2, -2)$.</li>
        <li><strong>Derivatives with respect to $t$:</strong> $\dfrac{dx}{dt} = 2t$ and $\dfrac{dy}{dt} = 3t^2 - 3 = 3(t - 1)(t + 1)$.</li>
        <li><strong>Parametric slope ($t \neq 0$):</strong> Since $\frac{dx}{dt} = 2t \neq 0 \iff t \neq 0$, we have $\dfrac{dy}{dx} = \dfrac{3t^2 - 3}{2t}$ for all $t \neq 0$.</li>
        <li><strong>Tangent at $t = 1$:</strong> The point is $(2, -2)$ and $\left.\frac{dy}{dx}\right|_{t=1} = \frac{3(1) - 3}{2(1)} = 0$ (since $y'(1) = 0$ and $x'(1) = 2 \neq 0$), giving the <strong>horizontal tangent line $y = -2$</strong>.</li>
        <li><strong>Why $t = 0$ needs separate care:</strong> At $t = 0$, $\frac{dx}{dt}(0) = 0$, so dividing by $\frac{dx}{dt}$ would divide by zero! Because $\frac{dy}{dt}(0) = -3 \neq 0$ while $x(t) = t^2 + 1 \ge 1$ reaches its minimum $x(0) = 1$, $\left|\frac{dy}{dx}\right| = \left|\frac{3t^2 - 3}{2t}\right| \to +\infty$ as $t \to 0$, so the curve has the <strong>vertical tangent line $x = 1$</strong> at $(1, 0)$.</li>
        <li><strong>Curve sketch &amp; global behaviour on $-2 \le t \le 2$:</strong> Notice $x(-t) = x(t)$ and $y(-t) = -y(t)$, so the trace is symmetric across the $x$-axis:
          <ul>
            <li>Starts at $t = -2$ at $(5, -2)$, moves left and up through $(4, 0)$ ($t = -\sqrt{3}$) to local high point $(2, 2)$ at $t = -1$ (horizontal tangent $y = 2$).</li>
            <li>Rounds the leftmost nose $(1, 0)$ downward at $t = 0$ (vertical tangent $x = 1$) to local low point $(2, -2)$ at $t = 1$ (horizontal tangent $y = -2$).</li>
            <li>Rises rightward on $(1, 2]$, <strong>self-intersecting at $(4, 0)$ when $t = +\sqrt{3}$</strong> (slopes $\mp\sqrt{3}$) and finishing at $(5, 2)$ when $t = 2$.</li>
          </ul>
          <div style="text-align:center;margin:10px 0;">
            <svg viewBox="0 0 360 220" width="350" height="214" role="img" aria-label="Parametric curve x = t^2 + 1, y = t^3 - 3t for -2 ≤ t ≤ 2" style="max-width:100%;height:auto;background:rgba(127,127,127,0.05);border:1px solid rgba(127,127,127,0.22);border-radius:8px;">
              <line x1="20" y1="110" x2="340" y2="110" stroke="#888" stroke-width="1.2"/>
              <line x1="36" y1="16" x2="36" y2="204" stroke="#888" stroke-width="1.2"/>
              <line x1="90" y1="22" x2="90" y2="198" stroke="#d97706" stroke-width="1" stroke-dasharray="4,3"/>
              <text x="332" y="124" font-size="11" fill="#666">x</text>
              <text x="42" y="24" font-size="11" fill="#666">y</text>
              <polyline fill="none" stroke="#2563eb" stroke-width="2.3" points="306,178 255.4,113.7 211.5,71.8 174.4,48.9 144,42 120.4,47.8 103.5,63.3 93.4,85 90,110 93.4,135 103.5,156.8 120.4,172.2 144,178 174.4,171.1 211.5,148.3 255.4,106.3 306,42"/>
              <polygon points="206,67 217,71 212,78" fill="#2563eb"/>
              <polygon points="90,114 86,103 94,103" fill="#2563eb"/>
              <polygon points="217,145 206,149 211,155" fill="#2563eb"/>
              <circle cx="306" cy="178" r="3.5" fill="#64748b"/>
              <circle cx="144" cy="42" r="4" fill="#dc2626"/>
              <circle cx="90" cy="110" r="4" fill="#dc2626"/>
              <circle cx="144" cy="178" r="4" fill="#dc2626"/>
              <circle cx="252" cy="110" r="3.8" fill="#7c3aed"/>
              <circle cx="306" cy="42" r="3.5" fill="#64748b"/>
              <text x="115" y="33" font-size="10.5" fill="#dc2626">t = −1: (2, 2)</text>
              <text x="44" y="104" font-size="10.5" fill="#dc2626">t = 0: (1, 0)</text>
              <text x="115" y="196" font-size="10.5" fill="#dc2626">t = 1: (2, −2)</text>
              <text x="256" y="125" font-size="10" fill="#7c3aed">(4, 0)</text>
              <text x="275" y="194" font-size="10" fill="#64748b">t = −2: (5, −2)</text>
              <text x="275" y="34" font-size="10" fill="#64748b">t = 2: (5, 2)</text>
            </svg>
          </div>
        </li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>三点坐标与行进方向：</strong> $t = -1$ 对应 $(2, 2)$，$t = 0$ 对应 $(1, 0)$，$t = 1$ 对应 $(2, -2)$。随 $t$ 从 $-1$ 增至 $1$，质点先向左下方滑至最左顶点 $(1, 0)$，再向右下方运动至 $(2, -2)$。</li>
        <li><strong>对参数求导：</strong> $\dfrac{dx}{dt} = 2t$，$\dfrac{dy}{dt} = 3t^2 - 3 = 3(t - 1)(t + 1)$。</li>
        <li><strong>切线斜率表达式：</strong> 当 $\frac{dx}{dt} = 2t \neq 0$（即 $t \neq 0$）时，$\dfrac{dy}{dx} = \dfrac{3t^2 - 3}{2t}$。</li>
        <li><strong>$t = 1$ 处的切线：</strong> 切点为 $(2, -2)$，斜率 $\left.\frac{dy}{dx}\right|_{t=1} = \frac{0}{2} = 0$，故切线为<strong>水平直线 $y = -2$</strong>。</li>
        <li><strong>$t = 0$ 处的特殊性分析：</strong> 在 $t = 0$ 处水平速度 $\frac{dx}{dt}(0) = 0$，分母为零不能套斜率商公式！但因竖直速度 $\frac{dy}{dt}(0) = -3 \neq 0$（质点正向下穿过 $(1,0)$，且横坐标 $x(t) = t^2 + 1 \ge 1$ 在此折返），当 $t \to 0$ 时 $\left|\frac{dy}{dx}\right| \to +\infty$，曲线在 $(1, 0)$ 处具有<strong>铅直切线 $x = 1$</strong>！</li>
        <li><strong>$-2 \le t \le 2$ 上的完整轨迹与自交闭环作图：</strong> 由 $x(-t) = x(t),\ y(-t) = -y(t)$ 知图像关于 $x$ 轴严格对称：
          <ul>
            <li>从 $t = -2$ 的起点 $(5, -2)$ 出发向左上方行进，在 $t = -\sqrt{3}$ 处穿过 $(4, 0)$，于 $t = -1$ 到达最高转折点 $(2, 2)$（水平切线 $y = 2$）；</li>
            <li>向左下方绕过 $t = 0$ 的最左端顶点 $(1, 0)$（铅直切线 $x = 1$），再向右下方降至 $t = 1$ 的最低转折点 $(2, -2)$（水平切线 $y = -2$）；</li>
            <li>在 $(1, 2]$ 上向右上方攀升，于 <strong>$t = +\sqrt{3}$ 时在 $(4, 0)$ 处自交</strong>（两支斜率分别为 $\mp\sqrt{3}$），最终于 $t = 2$ 抵达 $(5, 2)$。</li>
          </ul>
          <div style="text-align:center;margin:10px 0;">
            <svg viewBox="0 0 360 220" width="350" height="214" role="img" aria-label="参数曲线 x = t^2 + 1, y = t^3 - 3t (-2 ≤ t ≤ 2)" style="max-width:100%;height:auto;background:rgba(127,127,127,0.05);border:1px solid rgba(127,127,127,0.22);border-radius:8px;">
              <line x1="20" y1="110" x2="340" y2="110" stroke="#888" stroke-width="1.2"/>
              <line x1="36" y1="16" x2="36" y2="204" stroke="#888" stroke-width="1.2"/>
              <line x1="90" y1="22" x2="90" y2="198" stroke="#d97706" stroke-width="1" stroke-dasharray="4,3"/>
              <text x="332" y="124" font-size="11" fill="#666">x</text>
              <text x="42" y="24" font-size="11" fill="#666">y</text>
              <polyline fill="none" stroke="#2563eb" stroke-width="2.3" points="306,178 255.4,113.7 211.5,71.8 174.4,48.9 144,42 120.4,47.8 103.5,63.3 93.4,85 90,110 93.4,135 103.5,156.8 120.4,172.2 144,178 174.4,171.1 211.5,148.3 255.4,106.3 306,42"/>
              <polygon points="206,67 217,71 212,78" fill="#2563eb"/>
              <polygon points="90,114 86,103 94,103" fill="#2563eb"/>
              <polygon points="217,145 206,149 211,155" fill="#2563eb"/>
              <circle cx="306" cy="178" r="3.5" fill="#64748b"/>
              <circle cx="144" cy="42" r="4" fill="#dc2626"/>
              <circle cx="90" cy="110" r="4" fill="#dc2626"/>
              <circle cx="144" cy="178" r="4" fill="#dc2626"/>
              <circle cx="252" cy="110" r="3.8" fill="#7c3aed"/>
              <circle cx="306" cy="42" r="3.5" fill="#64748b"/>
              <text x="115" y="33" font-size="10.5" fill="#dc2626">t = −1: (2, 2)</text>
              <text x="44" y="104" font-size="10.5" fill="#dc2626">t = 0: (1, 0)</text>
              <text x="115" y="196" font-size="10.5" fill="#dc2626">t = 1: (2, −2)</text>
              <text x="256" y="125" font-size="10" fill="#7c3aed">(4, 0)</text>
              <text x="275" y="194" font-size="10" fill="#64748b">t = −2: (5, −2)</text>
              <text x="275" y="34" font-size="10" fill="#64748b">t = 2: (5, 2)</text>
            </svg>
          </div>
        </li>
      </ol>`,
      keyPointEn: String.raw`For a parameterised curve $(x(t), y(t))$, $\frac{dy}{dx} = \frac{y'(t)}{x'(t)}$ requires $x'(t) \neq 0$; points where $x'(t_0) = 0$ and $y'(t_0) \neq 0$ give vertical tangents $x = x(t_0)$, and self-intersections are found by solving $(x(t_1), y(t_1)) = (x(t_2), y(t_2))$ for $t_1 \neq t_2$.`,
      keyPointZh: String.raw`参数曲线套用 $\frac{dy}{dx} = \frac{y'(t)}{x'(t)}$ 的前提是 $x'(t) \neq 0$；遇到 $x'(t_0) = 0$ 且 $y'(t_0) \neq 0$ 时对应铅直切线 $x = x(t_0)$，排查自交点则需解不同参数 $t_1 \neq t_2$ 给出同一平面坐标 $(x, y)$。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Inverse Function Derivative at a Point Without Solving for f⁻¹(y)",
      titleZh: "题型一：不解反函数表达式直接求单点导数 (f⁻¹)'(b)",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>Example 5.2 &amp; Exercise 6.20(3)</strong> (with error warnings in <strong>Remark 5.5</strong>): given $b$, NEVER plug $b$ into $1/f'(x)$! Step 1: Solve $f(a) = b$ by inspection (unique since $f$ is strictly monotone). Step 2: Check $f'(a) \neq 0$. Step 3: Conclude $(f^{-1})'(b) = 1/f'(a)$ by Theorem 5.1.`,
      descZh: String.raw`<strong>例 5.2 与习题 6.20(3)</strong> 标准步骤（失分警示见<strong>注记 5.5</strong>）：求 $(f^{-1})'(b)$ 绝不能把 $b$ 直接代进 $1/f'(x)$。按三步作答：① 观察解出唯一原像 $f(a) = b$；② 核验 $f'(a) \neq 0$；③ 引用定理 5.1 写出 $(f^{-1})'(b) = \frac{1}{f'(a)}$。`
    },
    {
      titleEn: "Pattern 2: L'Hôpital Hypothesis Audit, Non-Indeterminate Traps & Power Reductions",
      titleZh: "题型二：洛必达法则四步核验、非未定式识破与幂指极限化归",
      freq: "★★★★★",
      descEn: String.raw`Highlighted in <strong>Exercise 5.16, Exercise 6.20(7–8) &amp; Week 2 Seminar 2</strong>: always state the form ($0/0$ or $\infty/\infty$) and $g'(x) \neq 0$ near $a$ before applying L'Hôpital; catch non-indeterminate limits like $\lim_{x\to 2}\frac{x+1}{x-1} = 3$ and $\lim_{x\to 0^+}\frac{\log x}{x} = -\infty$; convert $u(x)^{v(x)}$ via $\exp\big(v(x)\log u(x)\big)$.`,
      descZh: String.raw`<strong>习题 5.16、习题 6.20(7–8) 与 Week 2 Seminar 2</strong> 核心重点：用洛必达前必写明未定式类型及去心邻域内 $g'(x) \neq 0$；准确识别 $\lim_{x\to 2}\frac{x+1}{x-1}=3$ 与 $\lim_{x\to 0^+}\frac{\log x}{x}=-\infty$ 等非未定式陷阱；遇到 $0^0, \infty^0, 1^\infty$ 统一用 $e^{v\log u}$ 化归。`
    },
    {
      titleEn: "Pattern 3: Implicit, Logarithmic & Parametric Tangents (Including Vertical Tangents)",
      titleZh: "题型三：隐函数、对数求导法与参数曲线切线（含铅直切线排查）",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>Exercises 5.23, 5.28 &amp; 6.20(4–5)</strong>: use implicit differentiation on $F(x,y)=c$ (remembering $(xy)' = y + x\frac{dy}{dx}$), logarithmic differentiation on $u(x)^{v(x)}$ and multi-factor quotients, and $\frac{dy/dt}{dx/dt}$ on parametric curves while handling $\frac{dx}{dt}=0$ separately.`,
      descZh: String.raw`<strong>习题 5.23、5.28 与 6.20(4–5)</strong> 三大进阶技术：代数方程 $F(x,y)=c$ 用隐函数求导（谨防 $(xy)'$ 漏项），变底变指数与连乘除开方用对数求导法，参数曲线用 $\frac{dy/dt}{dx/dt}$ 并在 $\frac{dx}{dt}=0$ 时单独排查铅直切线。`
    },
    {
      titleEn: "Pattern 4: 2018–2026 Past Exam & Examiner Feedback Warnings — Inverse Function f'(a) ≠ 0, L'Hôpital Citations & Implicit Tangents",
      titleZh: "题型四：2018–2026 历年真题考法与考官 Feedback 警示 —— 反函数可导前提 f'(a)≠0、洛必达点名核验与隐函数切线",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>Error Diagnosis 1 (2023–24 Q3(d)(ii) &amp; 2018–19 Q2(a)):</strong>
          <ul>
            <li><em>Common Student Error:</em> Claiming that every continuously differentiable bijection $f : [0, 1] \to [0, 1]$ with $f'(x) \ge 0$ has an everywhere-differentiable inverse $f^{-1}$.</li>
            <li><em>Why It Loses Marks (Examiner Feedback):</em> Weak inequality $f'(x) \ge 0$ allows isolated points with $f'(x_0) = 0$ (e.g. $f(x) = x^3$ at $x_0 = 0$), where the reflected tangent of $f^{-1}(y) = y^{1/3}$ is vertical and $(f^{-1})'(f(x_0))$ fails to exist.</li>
            <li><em>Correct Approach:</em> Always enforce the strict non-vanishing condition <strong>$f'(a) \neq 0$</strong> in Theorem 5.1 before writing $(f^{-1})'(b) = 1/f'(a)$.</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 2 (2022–23 Q2(d), 2023–24 Q1(f) &amp; 2025–26 Q1(b)):</strong>
          <ul>
            <li><em>Common Student Error:</em> Differentiating numerator and denominator without naming L'Hôpital's Rule or checking the $0/0$ / $\infty/\infty$ hypothesis, or blindly differentiating $\frac{\cos x - 1}{x^2\sin x}$ three times in a row.</li>
            <li><em>Why It Loses Marks:</em> Official Examiner Feedback noted that candidates who omitted the theorem name and $0/0$ verification were capped at $2/3$ of the marks.</li>
            <li><em>Correct Approach:</em> Explicitly cite L'Hôpital's Rule (Theorem 5.6) and verify the indeterminate form and $g'(x) \neq 0$ at every step; on products like $\frac{\cos x - 1}{x^2\sin x}$ as $x \to 0^+$, split off the standard factor $\frac{\cos x - 1}{x^2} \to -\frac{1}{2}$ and multiply by $\frac{1}{\sin x} \to +\infty$ to conclude $-\infty$.</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 3 (2019–20 Q2(b) &amp; 2023–24 Q1(e)):</strong>
          <ul>
            <li><em>Common Student Error:</em> Solving $y^2 + 2(x+1)^2 = 9$ explicitly as $y = \sqrt{9 - 2(x+1)^2}$ without $\pm$ before differentiating.</li>
            <li><em>Why It Loses Marks:</em> Dropping $\pm$ misses the lower branch AND violates the explicit instruction to use implicit differentiation.</li>
            <li><em>Correct Approach:</em> Differentiate $y^2 + 2(x+1)^2 = 9$ implicitly with respect to $x$ to get $2yy' + 4(x+1) = 0$, verify the point $(-3, 1)$ on the curve, and substitute directly.</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>考官错解诊断一（2023–24 Q3(d)(ii) &amp; 2018–19 Q2(a)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 误以为满足 $f'(x) \ge 0$ 的连续可导双射 $f : [0, 1] \to [0, 1]$ 其反函数 $f^{-1}$ 必处处可导。</li>
            <li><em>为什么错（考官扣分点）：</em> 弱不等号 $f'(x) \ge 0$ 允许单点导数为零 $f'(x_0) = 0$（如 $f(x) = x^3$ 在 $0$ 处），此时反函数 $f^{-1}(y) = y^{1/3}$ 具有铅直切线而不可导。</li>
            <li><em>正确写法：</em> 应用定理 5.1 前必须严格核验非零导数条件 <strong>$f'(a) \neq 0$</strong>。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断二（2022–23 Q2(d)、2023–24 Q1(f)、2025–26 Q1(b)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 求导算极限时不点名洛必达法则、不说明 $0/0$ 型理由，或对含乘积分母的 $\frac{\cos x - 1}{x^2\sin x}$ 盲目硬求三次导。</li>
            <li><em>为什么错（考官扣分点）：</em> 考官 Feedback 明确指出，使用洛必达法则未点名定理并说明 $0/0$ 合法理由者最多只能得 $2/3$ 分。</li>
            <li><em>正确写法：</em> 每一步均显式点名定理 5.6 并验证未定式类型及 $g'(x) \neq 0$；遇 $\lim_{x\to 0^+}\frac{\cos x - 1}{x^2\sin x}$ 先拆出有限极限因子 $\frac{\cos x - 1}{x^2} \to -\frac{1}{2}$，再结合 $\frac{1}{\sin x} \to +\infty$ 得 $-\infty$。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断三（2019–20 Q2(b) &amp; 2023–24 Q1(e)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 对 $y^2 + 2(x+1)^2 = 9$ 强行开方写 $y = \sqrt{9 - 2(x+1)^2}$ 漏掉 $\pm$ 号后再求导。</li>
            <li><em>为什么错（考官扣分点）：</em> 既漏掉下半支正负号，又违反了题干“use implicit differentiation”的指定方法要求。</li>
            <li><em>正确写法：</em> 直接对等式两边关于 $x$ 隐函数求导得 $2yy' + 4(x+1) = 0$，核验点 $(-3, 1)$ 在曲线上后代值求切线。</li>
          </ul>
        </li>
      </ul>`
    }
  ],
  practiceQuestions: []
};


CourseHub.data("mfc").ch5.practiceQuestions = [
  {
    id: "mfc-ch5-q1",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Thm. 5.1 & Ex. 6.20(3) Inverse Derivative Without Closed Form",
    sourceTagZh: "强化改编题 · 定理 5.1 与习题 6.20(3) 无解析式五次双射的反函数单点导数",
    questionEn: String.raw`<p>Let $f : \mathbb{R} \to \mathbb{R}$ be given by $f(x) = x^5 + 2x + 1$.</p>
    <ol>
      <li>Show that $f$ is a strictly increasing bijection from $\mathbb{R}$ onto $\mathbb{R}$ with a continuous inverse $f^{-1} : \mathbb{R} \to \mathbb{R}$.</li>
      <li>Compute $(f^{-1})'(4)$ and $(f^{-1})'(1)$ exactly.</li>
    </ol>`,
    questionZh: String.raw`<p>设函数 $f : \mathbb{R} \to \mathbb{R}$ 定义为 $f(x) = x^5 + 2x + 1$（其反函数无法用初等根式写出）。</p>
    <ol>
      <li>证明 $f$ 是 $\mathbb{R} \to \mathbb{R}$ 的严格递增连续双射，且反函数 $f^{-1} : \mathbb{R} \to \mathbb{R}$ 处处连续。</li>
      <li>精确计算 $(f^{-1})'(4)$ 与 $(f^{-1})'(1)$。</li>
    </ol>`,
    hintEn: String.raw`Differentiate $f(x)$ to check strict monotonicity, and combine Theorem 3.27 ($f(\mathbb{R})$ is an interval) with $\lim_{x\to\pm\infty} f(x) = \pm\infty$ for surjectivity; in (2), first solve $f(a) = b$ by inspection to find the preimage $a$ before applying Theorem 5.1.`,
    hintZh: String.raw`先求 $f'(x)$ 判断严格单调性，再联用定理 3.27（像集 $f(\mathbb{R})$ 为区间）与 $\lim_{x\to\pm\infty} f(x) = \pm\infty$ 证明满射；第 (2) 问切勿把像点 $b$ 直接代进 $f'$（注记 5.5），须先观察解出满足 $f(a) = b$ 的原像 $a$ 再套用定理 5.1。`,
    answerShortEn: String.raw`(1) Strictly increasing + Thm. 3.27 ($J = f(\mathbb{R})$ is an interval) + $\lim_{x\to\pm\infty} f(x) = \pm\infty \implies J = \mathbb{R}$; (2) $(f^{-1})'(4) = \frac{1}{7}$, $(f^{-1})'(1) = \frac{1}{2}$.`,
    answerShortZh: String.raw`(1) 严格递增 + 定理 3.27（$J = f(\mathbb{R})$ 为区间）+ 两端趋于 $\pm\infty \implies J = \mathbb{R}$；(2) $(f^{-1})'(4) = \frac{1}{7}$，$(f^{-1})'(1) = \frac{1}{2}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine strict monotonicity ($f' > 0$), Theorem 3.27 ($f(\mathbb{R})$ is an interval with continuous inverse), and infinite end behaviour ($\lim_{x\to\pm\infty} f = \pm\infty$) to establish a global continuous bijection, then evaluate $1/f'(a)$ at the preimage $a = f^{-1}(b)$.</p>
    <ol>
      <li><strong>Bijection &amp; continuous inverse (via Theorem 3.27):</strong> $f$ is a polynomial, hence differentiable and continuous on the interval $\mathbb{R}$, with $f'(x) = 5x^4 + 2 \ge 2 > 0$ (or directly: $x_1 < x_2 \implies x_1^5 < x_2^5$ and $2x_1 < 2x_2 \implies f(x_1) < f(x_2)$), so $f$ is strictly increasing. By Theorem 3.27 (Notes p. 38), the image $J = f(\mathbb{R})$ is an <strong>interval</strong> and $f^{-1} : J \to \mathbb{R}$ is continuous. Since $\lim_{x\to -\infty} f(x) = -\infty$ and $\lim_{x\to +\infty} f(x) = +\infty$ (Definition 3.36), the interval $J$ is unbounded both below and above, hence $J = \mathbb{R}$. Thus $f : \mathbb{R} \to \mathbb{R}$ is a bijection with continuous inverse.</li>
      <li><strong>Point derivative at $b = 4$ (Theorem 5.1):</strong> By inspection $f(1) = 1 + 2 + 1 = 4$, so $a = f^{-1}(4) = 1$. Since $f'(1) = 5(1)^4 + 2 = 7 \neq 0$, Theorem 5.1 gives $(f^{-1})'(4) = \frac{1}{f'(1)} = \frac{1}{7}$.</li>
      <li><strong>Point derivative at $b = 1$ (Theorem 5.1):</strong> By inspection $f(0) = 1$, so $a = f^{-1}(1) = 0$. Since $f'(0) = 5(0)^4 + 2 = 2 \neq 0$, Theorem 5.1 gives $(f^{-1})'(1) = \frac{1}{f'(0)} = \frac{1}{2}$.</li>
    </ol>
    <p><strong>Method Summary:</strong> When $f^{-1}$ has no closed-form formula (as in Exercise 6.20(3); see also Remark 5.5 error #1), always solve $f(a) = b$ by inspection first, verify $f'(a) \neq 0$, and compute $(f^{-1})'(b) = 1/f'(a)$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 利用 $f'(x)$ 恒正结合定理 3.27（像集为区间且反函数连续）与两端极限 $\pm\infty$ 直接推出满射 $f(\mathbb{R}) = \mathbb{R}$，再观察解出原像 $a = f^{-1}(b)$ 代入定理 5.1。</p>
    <ol>
      <li><strong>严格单调双射与反函数连续性（定理 3.27）：</strong> $f$ 为多项式，在区间 $\mathbb{R}$ 上连续可导且 $f'(x) = 5x^4 + 2 \ge 2 > 0$（或直接由 $x_1 < x_2 \implies x_1^5 < x_2^5$ 且 $2x_1 < 2x_2 \implies f(x_1) < f(x_2)$），故 $f$ 严格递增。由第 3 章定理 3.27（p. 38）知像集 $J = f(\mathbb{R})$ 必为一个<strong>区间</strong>且反函数 $f^{-1} : J \to \mathbb{R}$ 连续；又因 $\lim_{x\to -\infty} f(x) = -\infty$ 且 $\lim_{x\to +\infty} f(x) = +\infty$（定义 3.36），区间 $J$ 既无上界也无下界，故必有 $J = \mathbb{R}$，即 $f : \mathbb{R} \to \mathbb{R}$ 为双射且 $f^{-1}$ 在 $\mathbb{R}$ 上连续。</li>
      <li><strong>求 $(f^{-1})'(4)$（定理 5.1）：</strong> 先观察原像 $f(1) = 1 + 2 + 1 = 4 \implies a = 1$；因 $f'(1) = 5 + 2 = 7 \neq 0$，得 $(f^{-1})'(4) = \frac{1}{f'(1)} = \frac{1}{7}$。</li>
      <li><strong>求 $(f^{-1})'(1)$（定理 5.1）：</strong> 观察原像 $f(0) = 1 \implies a = 0$；因 $f'(0) = 2 \neq 0$，得 $(f^{-1})'(1) = \frac{1}{f'(0)} = \frac{1}{2}$。</li>
    </ol>
    <p><strong>方法总结：</strong> 处理无法显式反解的双射函数时（参见习题 6.20(3) 及注记 5.5 第 1 条警示），切记“先找原像 $a$、再查 $f'(a) \neq 0$、最后取倒数 $1/f'(a)$”。</p>`
  },
  {
    id: "mfc-ch5-q2",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · Sec. 5.1 Inverse Trigonometric Chain & Product Derivatives",
    sourceTagZh: "强化改编题 · 5.1 节反三角函数复合与乘积求导对消",
    questionEn: String.raw`<p>State the domain of differentiability and compute the simplified derivative of each function:</p>
    <p>(a) $f(x) = \arctan(3x^2)$ &emsp;&emsp; (b) $g(x) = x\arcsin x + \sqrt{1 - x^2}$</p>`,
    questionZh: String.raw`<p>指出下列各函数的可导区间，并求出化简后的导函数：</p>
    <p>(a) $f(x) = \arctan(3x^2)$ &emsp;&emsp; (b) $g(x) = x\arcsin x + \sqrt{1 - x^2}$</p>`,
    hintEn: String.raw`Compare the differentiability domains of $\arctan u$, $\arcsin x$, and $\sqrt{1 - x^2}$ (paying special attention to boundary endpoints where square-root denominators vanish), then apply the Chain and Product Rules and simplify.`,
    hintZh: String.raw`分别核查 $\arctan u$、$\arcsin x$ 与 $\sqrt{1 - x^2}$ 的可导范围（重点排查使根式分母为零的闭端点），再用链式法则与乘积法则求导并化简合并同类分式。`,
    answerShortEn: String.raw`(a) Domain $\mathbb{R}$, $f'(x) = \frac{6x}{1 + 9x^4}$; (b) Differentiable on $(-1, 1)$, $g'(x) = \arcsin x$.`,
    answerShortZh: String.raw`(a) 可导域 $\mathbb{R}$，$f'(x) = \frac{6x}{1 + 9x^4}$；(b) 可导域 $(-1, 1)$，$g'(x) = \arcsin x$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Separate $\arctan$ (differentiable on all of $\mathbb{R}$) from $\arcsin x$ and $\sqrt{1-x^2}$ (defined on $[-1, 1]$ but differentiable only on the open interval $(-1, 1)$).</p>
    <ol>
      <li><strong>Part (a) — Differentiable on $\mathbb{R}$:</strong> Since $u(x) = 3x^2$ is differentiable on $\mathbb{R}$ and $\arctan u$ is differentiable on $\mathbb{R}$, the Chain Rule gives
      $$f'(x) = \frac{1}{1 + (3x^2)^2} \cdot 6x = \frac{6x}{1 + 9x^4}.$$</li>
      <li><strong>Part (b) — Defined on $[-1, 1]$, differentiable on $(-1, 1)$:</strong> At $x = \pm 1$, both $\arcsin x$ and $\sqrt{1 - x^2}$ have vertical tangents, while for $|x| < 1$ the Product and Chain Rules give
      $$g'(x) = 1\cdot\arcsin x + x\cdot\frac{1}{\sqrt{1 - x^2}} + \frac{-2x}{2\sqrt{1 - x^2}} = \arcsin x + \frac{x - x}{\sqrt{1 - x^2}} = \arcsin x.$$</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever $\arcsin u(x)$, $\arccos u(x)$, or $\sqrt{1 - u(x)^2}$ appears, exclude the boundary points $|u(x)| = 1$ from the domain of differentiability.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 区分在全实轴处处可导的 $\arctan u$ 与仅在开区间 $(-1, 1)$ 内可导的 $\arcsin x, \sqrt{1 - x^2}$。</p>
    <ol>
      <li><strong>(a) 在 $\mathbb{R}$ 上处处可导：</strong> 内层 $3x^2$ 与外层 $\arctan u$ 在 $\mathbb{R}$ 上均可导，由链式法则与 $(\arctan u)' = \frac{1}{1+u^2}$ 得 $f'(x) = \frac{1}{1 + (3x^2)^2}\cdot 6x = \frac{6x}{1 + 9x^4}$。</li>
      <li><strong>(b) 定义域 $[-1, 1]$，可导开区间 $(-1, 1)$：</strong> 端点 $x = \pm 1$ 处根式分母为零不可导；当 $|x| < 1$ 时，对前项用乘积法则、后项用链式法则：
      $$g'(x) = \arcsin x + \frac{x}{\sqrt{1 - x^2}} + \frac{-2x}{2\sqrt{1 - x^2}} = \arcsin x.$$</li>
    </ol>
    <p><strong>方法总结：</strong> 反余弦、反正弦与偶次根式在边界 $|u| = 1$ 处连续但不可导，写可导区间时务必去掉闭端点。</p>`
  },
  {
    id: "mfc-ch5-q3",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Thm. 5.6 Multi-Step L'Hôpital 0/0 Limits",
    sourceTagZh: "强化改编题 · 定理 5.6 二阶 0/0 型洛必达法则与代数联用",
    questionEn: String.raw`<p>Evaluate the following $0/0$ limits carefully, verifying L'Hôpital's hypotheses at each stage:</p>
    <p>(a) $\displaystyle\lim_{x\to 0} \frac{e^{3x} - 1 - 3x}{\sin^2 x}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to 1} \frac{\log x - (x - 1)}{(x - 1)^2}$</p>`,
    questionZh: String.raw`<p>细致计算下列两个二阶 $0/0$ 型极限（每一步使用洛必达法则前均需核验未定式条件）：</p>
    <p>(a) $\displaystyle\lim_{x\to 0} \frac{e^{3x} - 1 - 3x}{\sin^2 x}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to 1} \frac{\log x - (x - 1)}{(x - 1)^2}$</p>`,
    hintEn: String.raw`Combine algebraic simplification with L'Hôpital's Rule: in (a), consider replacing $\sin^2 x$ via Proposition 4.10 (or using the double-angle identity after one step); in (b), simplify the resulting complex fraction algebraically after the first L'Hôpital step.`,
    hintZh: String.raw`将代数化简与洛必达法则结合：(a) 可先利用命题 4.10 分离三角基本极限因子以简化分母（或求导后用倍角公式）；(b) 第一次使用洛必达法则后先做通分约分，可避免第二次繁琐求导。`,
    answerShortEn: String.raw`(a) $\frac{9}{2}$; (b) $-\frac{1}{2}$.`,
    answerShortZh: String.raw`(a) $\frac{9}{2}$；(b) $-\frac{1}{2}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Simplify trigonometric factors via Proposition 4.10 before differentiating in (a), and clear complex fractions algebraically right after the first L'Hôpital step in (b).</p>
    <ol>
      <li><strong>Part (a):</strong> For $0 < |x| < \pi$, rewrite $\frac{e^{3x} - 1 - 3x}{\sin^2 x} = \frac{e^{3x} - 1 - 3x}{x^2} \cdot \left(\frac{x}{\sin x}\right)^2$. By Proposition 4.10, $\left(\frac{x}{\sin x}\right)^2 \to 1^2 = 1$. For the first factor ($0/0$ form, $(x^2)' = 2x \neq 0$ for $x \neq 0$), applying L'Hôpital's Rule (Theorem 5.6) twice gives
      $$\lim_{x\to 0}\frac{e^{3x} - 1 - 3x}{x^2} \stackrel{0/0}{=} \lim_{x\to 0}\frac{3e^{3x} - 3}{2x} \stackrel{0/0}{=} \lim_{x\to 0}\frac{9e^{3x}}{2} = \frac{9}{2}.$$
      By the Product Law (Theorem 3.11), the original limit is $\frac{9}{2}\cdot 1 = \frac{9}{2}$. <em>(Direct L'Hôpital via $(\sin^2 x)' = \sin(2x)$ and $(\sin 2x)' = 2\cos(2x)$ also gives $\frac{9}{2}$.)</em></li>
      <li><strong>Part (b):</strong> At $x = 1$, both $\log x - (x - 1)$ and $(x - 1)^2$ vanish ($0/0$ form), and for $x > 0,\ x \neq 1$, $\big((x - 1)^2\big)' = 2(x - 1) \neq 0$. Applying L'Hôpital's Rule once and simplifying algebraically for $x \neq 1$ gives
      $$\lim_{x\to 1}\frac{\log x - (x - 1)}{(x - 1)^2} \stackrel{0/0}{=} \lim_{x\to 1}\frac{\frac{1}{x} - 1}{2(x - 1)} = \lim_{x\to 1}\frac{1 - x}{2x(x - 1)} = \lim_{x\to 1}\left(-\frac{1}{2x}\right) = -\frac{1}{2}.$$</li>
    </ol>
    <p><strong>Method Summary:</strong> L'Hôpital's Rule works best in tandem with algebra: peel off known nonzero limit factors first, and simplify rational fractions between consecutive L'Hôpital steps.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 洛必达法则与代数恒等变形联用——第 (a) 问先由命题 4.10 剥离三角平方因子，第 (b) 问在第一次求导后立即通分约分。</p>
    <ol>
      <li><strong>求 (a)：</strong> 在 $0 < |x| < \pi$ 上拆解为 $\frac{e^{3x}-1-3x}{\sin^2 x} = \frac{e^{3x}-1-3x}{x^2}\cdot\left(\frac{x}{\sin x}\right)^2$。后一因子由命题 4.10 收敛于 $1^2 = 1$；前一因子连续两次满足 $0/0$ 型洛必达条件（定理 5.6）：
      $$\lim_{x\to 0}\frac{e^{3x} - 1 - 3x}{x^2} \stackrel{0/0}{=} \lim_{x\to 0}\frac{3e^{3x} - 3}{2x} \stackrel{0/0}{=} \lim_{x\to 0}\frac{9e^{3x}}{2} = \frac{9}{2},$$
      由极限乘积法则得原极限 $= \frac{9}{2}$（若直接对分母求导 $(\sin^2 x)' = \sin 2x \to 2\cos 2x$，同样得 $\frac{9}{2}$）。</li>
      <li><strong>求 (b)：</strong> 在 $x = 1$ 处属 $0/0$ 型，且 $x \in (0,\infty)\setminus\{1\}$ 时分母导数 $2(x - 1) \neq 0$。应用一次定理 5.6 后立即通分约去 $(x - 1)$：
      $$\lim_{x\to 1}\frac{\log x - (x - 1)}{(x - 1)^2} \stackrel{0/0}{=} \lim_{x\to 1}\frac{\frac{1}{x} - 1}{2(x - 1)} = \lim_{x\to 1}\frac{-(x - 1)}{2x(x - 1)} = \lim_{x\to 1}\left(-\frac{1}{2x}\right) = -\frac{1}{2}.$$</li>
    </ol>
    <p><strong>方法总结：</strong> 多次洛必达运算中，养成“先拆已知极限因子、每次求导后先通分化简再决定是否二次洛必达”的习惯可大幅降低计算失误率。</p>`
  },
  {
    id: "mfc-ch5-q4",
    type: "calc",
    difficulty: "hard",
    sourceTagEn: "Adapted Practice · Sec. 5.2 1^∞ Exponential & ∞ − ∞ Common-Denominator Reductions",
    sourceTagZh: "强化改编题 · 5.2 节 1^∞ 幂指型与 ∞ − ∞ 通分型高阶未定式",
    questionEn: String.raw`<p>Reduce each indeterminate expression to a quotient form and find its exact limit:</p>
    <p>(a) $\displaystyle\lim_{x\to 0^+} (1 + 3x)^{2/x}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to 1^+} \left(\frac{1}{\log x} - \frac{1}{x - 1}\right)$</p>`,
    questionZh: String.raw`<p>将下列非标准未定式化归为商式，求出精确极限：</p>
    <p>(a) $\displaystyle\lim_{x\to 0^+} (1 + 3x)^{2/x}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to 1^+} \left(\frac{1}{\log x} - \frac{1}{x - 1}\right)$</p>`,
    hintEn: String.raw`Classify each indeterminate form first: for the $1^\infty$ form in (a), rewrite $u(x)^{v(x)}$ using $\exp$ and $\log$ and apply Proposition 3.39; for the $\infty - \infty$ form in (b), place the two fractions over a single common denominator to obtain a $0/0$ quotient.`,
    hintZh: String.raw`先判定未定式类型：(a) 属 $1^\infty$ 型，用 $\exp$ 与 $\log$ 恒等改写后对指数求极限并引用命题 3.39；(b) 属 $\infty - \infty$ 型，先通分合并为单个 $0/0$ 型分式再应用洛必达法则。`,
    answerShortEn: String.raw`(a) $e^6$; (b) $\frac{1}{2}$.`,
    answerShortZh: String.raw`(a) $e^6$；(b) $\frac{1}{2}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Convert $1^\infty$ into $e^{0/0}$ via $\exp(v\log u)$ in (a), and merge $\infty - \infty$ over a common denominator into a $0/0$ fraction in (b).</p>
    <ol>
      <li><strong>Part (a) — $1^\infty$ exponential reduction:</strong> For $x > 0$, $(1 + 3x)^{2/x} = \exp\!\left(\frac{2\log(1 + 3x)}{x}\right)$. The exponent has form $0/0$ as $x \to 0^+$ with $(x)' = 1 \neq 0$, so by L'Hôpital's Rule (Theorem 5.6),
      $$\lim_{x\to 0^+}\frac{2\log(1 + 3x)}{x} \stackrel{0/0}{=} \lim_{x\to 0^+}\frac{\frac{6}{1 + 3x}}{1} = 6.$$
      By continuity of $\exp$ at $6$ (Proposition 3.39), $\lim_{x\to 0^+}(1 + 3x)^{2/x} = e^6$.</li>
      <li><strong>Part (b) — $\infty - \infty$ common-denominator reduction:</strong> For $x > 1$, combine over the common denominator $(x - 1)\log x > 0$ to get $\frac{x - 1 - \log x}{(x - 1)\log x}$ ($0/0$ form as $x \to 1^+$). Since $\big((x-1)\log x\big)' = \log x + \frac{x-1}{x} > 0$ for $x > 1$, a first L'Hôpital step followed by multiplying top and bottom by $x$ gives
      $$\lim_{x\to 1^+}\frac{1 - \frac{1}{x}}{\log x + \frac{x - 1}{x}} = \lim_{x\to 1^+}\frac{x - 1}{x\log x + x - 1}.$$
      This is still $0/0$ as $x \to 1^+$, and $(x\log x + x - 1)' = \log x + 2 > 0$ near $1$; a second L'Hôpital step yields $\lim_{x\to 1^+}\frac{1}{\log x + 2} = \frac{1}{2}$.</li>
    </ol>
    <p><strong>Method Summary:</strong> Non-quotient indeterminate forms must be algebraically reshaped into $0/0$ or $\infty/\infty$ first: use $\exp(v\log u)$ for $0^0, \infty^0, 1^\infty$, and common denominators for $\infty - \infty$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 非商型未定式必须先变形为 $0/0$ 或 $\infty/\infty$ 商式：(a) 用指数对数恒等式化归指数，(b) 通过通分把差式转化为分式。</p>
    <ol>
      <li><strong>(a) $1^\infty$ 型指数化归：</strong> 对 $x > 0$ 改写为 $\exp\!\left(\frac{2\log(1 + 3x)}{x}\right)$。指数部分在 $x \to 0^+$ 时属 $0/0$ 型，由洛必达法则（定理 5.6）得
      $$\lim_{x\to 0^+}\frac{2\log(1 + 3x)}{x} \stackrel{0/0}{=} \lim_{x\to 0^+}\frac{6}{1 + 3x} = 6.$$
      再由 $\exp$ 在 $6$ 处的连续性（命题 3.39）得原极限 $= e^6$。</li>
      <li><strong>(b) $\infty - \infty$ 型通分化归：</strong> 对 $x > 1$ 通分为单商式 $\frac{x - 1 - \log x}{(x - 1)\log x}$，在 $x \to 1^+$ 时属 $0/0$ 型，且分母导数 $\log x + \frac{x-1}{x} > 0$。第一次应用定理 5.6 并上下同乘 $x$ 清去分母得
      $$\lim_{x\to 1^+}\frac{1 - \frac{1}{x}}{\log x + \frac{x - 1}{x}} = \lim_{x\to 1^+}\frac{x - 1}{x\log x + x - 1}.$$
      核验仍属 $0/0$ 型且分母导数 $\log x + 2 \to 2 \neq 0$，第二次应用洛必达法则立得 $\lim_{x\to 1^+}\frac{1}{\log x + 2} = \frac{1}{2}$。</li>
    </ol>
    <p><strong>方法总结：</strong> 遇到 $1^\infty, 0^0, \infty^0$ 一律先写 $\exp(v\log u)$，遇到 $\infty - \infty$ 分式之差一律先通分，每一步求导后先清理繁分式再判断是否继续使用洛必达法则。</p>`
  },
  {
    id: "mfc-ch5-q5",
    type: "mcq",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Thm. 5.6 Hypothesis 4 — When f'/g' Oscillates",
    sourceTagZh: "强化改编题 · 定理 5.6 第四前提辨析 —— 导数之比极限不存在时洛必达失效",
    questionEn: String.raw`<p>Consider $\displaystyle L = \lim_{x\to\infty} \frac{x + \sin x}{x}$ (which is an $\infty/\infty$ indeterminate form). A student differentiates numerator and denominator to obtain $\lim_{x\to\infty}\frac{1 + \cos x}{1}$, sees that $\cos x$ oscillates without a limit, and concludes that $L$ does not exist. What is the truth?</p>
    <ul>
      <li><strong>(A)</strong> The student is right: by L'Hôpital's Rule, $\lim \frac{f}{g}$ exists if and only if $\lim \frac{f'}{g'}$ exists.</li>
      <li><strong>(B)</strong> Applying L'Hôpital a second time gives $\lim_{x\to\infty}\frac{-\sin x}{0} = \infty$, so $L = +\infty$.</li>
      <li><strong>(C)</strong> Theorem 5.6 is a one-way implication ("IF $\lim \frac{f'}{g'}$ exists, THEN $\lim \frac{f}{g}$ equals it"); when $\lim \frac{f'}{g'}$ fails to exist, L'Hôpital says nothing, and splitting $\frac{x + \sin x}{x} = 1 + \frac{\sin x}{x}$ with Squeeze gives $L = 1$.</li>
      <li><strong>(D)</strong> L'Hôpital fails here only because $g'(x) = 1$ vanishes infinitely often.</li>
    </ul>`,
    questionZh: String.raw`<p>考察 $\infty/\infty$ 型未定式极限 $\displaystyle L = \lim_{x\to\infty} \frac{x + \sin x}{x}$。某同学对分子分母分别求导得 $\lim_{x\to\infty}\frac{1 + \cos x}{1}$，发现它振荡无极限，遂断言“原极限 $L$ 不存在”。真相是什么？</p>
    <ul>
      <li><strong>(A)</strong> 该同学完全正确：洛必达法则是充要条件，$\lim \frac{f}{g}$ 存在当且仅当 $\lim \frac{f'}{g'}$ 存在。</li>
      <li><strong>(B)</strong> 再求一次导可得 $L = +\infty$。</li>
      <li><strong>(C)</strong> 定理 5.6 只是单向充分条件（“<strong>若</strong> $\lim \frac{f'}{g'}$ 存在，则原极限等于它”）；当 $\lim \frac{f'}{g'}$ 不存在时洛必达法则<strong>不给出任何结论</strong>，而直接拆项 $1 + \frac{\sin x}{x}$ 由夹逼定理立得 $L = 1$！</li>
      <li><strong>(D)</strong> 此处失效仅仅因为分母导数 $g'(x) = 1$ 无穷多次等于零。</li>
    </ul>`,
    hintEn: String.raw`Check the logical direction of Theorem 5.6 ("IF $\lim \frac{f'}{g'}$ exists, THEN..."), and try evaluating the original fraction directly by dividing each term in the numerator by $x$.`,
    hintZh: String.raw`细读定理 5.6 的逻辑方向（单向充分条件而非充要条件），再尝试将原分式分子逐项除以 $x$ 并结合有界函数性质直接求极限。`,
    answerShortEn: String.raw`(C)`,
    answerShortZh: String.raw`(C)`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> L'Hôpital's Rule (Theorem 5.6) is strictly a one-way sufficient condition; failure of $\lim \frac{f'}{g'}$ to exist never implies failure of $\lim \frac{f}{g}$ to exist.</p>
    <ol>
      <li><strong>Logical diagnosis:</strong> Theorem 5.6 states that <em>if</em> $\lim \frac{f'(x)}{g'(x)} = L$ exists, then $\lim \frac{f(x)}{g(x)} = L$. Here $\lim_{x\to\infty}(1 + \cos x)$ oscillates and does not exist, so Theorem 5.6 simply does not apply.</li>
      <li><strong>Direct algebraic &amp; Squeeze evaluation:</strong> For $x > 0$, $\frac{x + \sin x}{x} = 1 + \frac{\sin x}{x}$. Since $-\frac{1}{x} \le \frac{\sin x}{x} \le \frac{1}{x}$ and $\lim_{x\to\infty}\left(\pm\frac{1}{x}\right) = 0$, the Squeeze Theorem gives $\lim_{x\to\infty}\frac{\sin x}{x} = 0$, hence $L = 1 + 0 = 1$. Therefore <strong>(C)</strong> is correct.</li>
    </ol>
    <p><strong>Method Summary:</strong> Whenever differentiating produces an oscillating trig numerator like $\cos x$ as $x \to \infty$, abandon L'Hôpital's Rule and divide by the dominant power of $x$ instead.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 洛必达法则（定理 5.6）只是单向充分条件——当导数之比的极限不存在时，定理不给出任何结论，不能反推原极限不存在。</p>
    <ol>
      <li><strong>逻辑诊断：</strong> 定理 5.6 要求“若 $\lim \frac{f'}{g'}$ 存在，则原极限等于它”。此处 $\lim_{x\to\infty}(1+\cos x)$ 振荡不存在，仅说明洛必达法则在此失效。</li>
      <li><strong>拆项与夹逼求解：</strong> 对 $x > 0$ 直接拆项得 $\frac{x + \sin x}{x} = 1 + \frac{\sin x}{x}$；由 $|\sin x| \le 1$ 知 $-\frac{1}{x} \le \frac{\sin x}{x} \le \frac{1}{x}$，结合 $\pm\frac{1}{x} \to 0$ 与夹逼定理得 $\lim_{x\to\infty}\frac{\sin x}{x} = 0$，故 $L = 1$，正确选项为 <strong>(C)</strong>。</li>
    </ol>
    <p><strong>方法总结：</strong> 凡 $x \to \infty$ 时含有界振荡项 $\sin x, \cos x$ 与幂函数之和的分式，切勿盲目套用洛必达法则，直接同除最高次幂配合夹逼定理最为简捷。</p>`
  },
  {
    id: "mfc-ch5-q6",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 5.3 Implicit Curve Horizontal & Vertical Tangents",
    sourceTagZh: "强化改编题 · 5.3 节椭圆曲线隐函数求导及水平/铅直切线全定位",
    questionEn: String.raw`<p>Consider the tilted ellipse defined implicitly by $x^2 - xy + y^2 = 3$.</p>
    <ol>
      <li>Verify that $(1, 2)$ lies on the curve, find $\dfrac{dy}{dx}$ in terms of $x$ and $y$, and write the tangent line at $(1, 2)$.</li>
      <li>Find <strong>all</strong> points on the curve where the tangent line is vertical, and state the equations of those vertical tangents.</li>
    </ol>`,
    questionZh: String.raw`<p>考察由隐式方程 $x^2 - xy + y^2 = 3$ 定义的斜椭圆曲线：</p>
    <ol>
      <li>验证点 $(1, 2)$ 在该曲线上，求出用 $x, y$ 表示的 $\dfrac{dy}{dx}$，并写出 $(1, 2)$ 处的切线方程。</li>
      <li>求出曲线上具有<strong>铅直切线</strong>的全部坐标点及对应的铅直切线方程。</li>
    </ol>`,
    hintEn: String.raw`Apply the Product Rule carefully to the cross term $-xy$ when differentiating with respect to $x$; for (2), recall that a vertical tangent occurs where the denominator of $\frac{dy}{dx}$ vanishes while its numerator is non-zero, and substitute that linear relation back into the original ellipse equation.`,
    hintZh: String.raw`对交叉项 $-xy$ 关于 $x$ 求导时务必使用乘积法则；第 (2) 问利用“$\frac{dy}{dx}$ 分母为零且分子非零”给出 $x, y$ 的线性关系，再代回原椭圆方程联立求解坐标。`,
    answerShortEn: String.raw`(1) $\frac{dy}{dx} = \frac{y - 2x}{2y - x}$ ($x \neq 2y$), tangent at $(1,2)$ is $y = 2$; (2) $(2, 1)$ ($x = 2$) and $(-2, -1)$ ($x = -2$).`,
    answerShortZh: String.raw`(1) $\frac{dy}{dx} = \frac{y - 2x}{2y - x}$（$x \neq 2y$），$(1,2)$ 处切线 $y = 2$；(2) $(2, 1)$（切线 $x = 2$）与 $(-2, -1)$（切线 $x = -2$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Differentiate $x^2 - xy + y^2 = 3$ implicitly with respect to $x$ to express $\frac{dy}{dx}$ as a rational function of $(x, y)$, then solve simultaneously with the curve equation where the denominator of $\frac{dy}{dx}$ vanishes.</p>
    <ol>
      <li><strong>Point verification, $\frac{dy}{dx}$, and tangent at $(1, 2)$:</strong> At $(1, 2)$, $1^2 - 1(2) + 2^2 = 1 - 2 + 4 = 3$ (Remark 5.19). Differentiating $x^2 - xy + y^2 = 3$ with respect to $x$ via the Product and Chain Rules gives
      $$2x - \left(y + x\frac{dy}{dx}\right) + 2y\frac{dy}{dx} = 0 \implies (2y - x)\frac{dy}{dx} = y - 2x \implies \frac{dy}{dx} = \frac{y - 2x}{2y - x} \quad (2y \neq x).$$
      At $(1, 2)$, $\frac{dy}{dx} = \frac{2 - 2}{4 - 1} = 0$, so the tangent line is horizontal: $y = 2$.</li>
      <li><strong>Locating all vertical tangents:</strong> Set the denominator of $\frac{dy}{dx}$ to zero: $2y - x = 0 \iff x = 2y$. Substituting $x = 2y$ into $x^2 - xy + y^2 = 3$ yields
      $$(2y)^2 - (2y)y + y^2 = 3 \implies 3y^2 = 3 \implies y = \pm 1.$$
      For $y = 1$, $x = 2$ (numerator $y - 2x = -3 \neq 0$); for $y = -1$, $x = -2$ (numerator $y - 2x = 3 \neq 0$). Thus the vertical tangents occur at <strong>$(2, 1)$</strong> (line $x = 2$) and <strong>$(-2, -1)$</strong> (line $x = -2$).</li>
    </ol>
    <p><strong>Method Summary:</strong> On an implicit curve $F(x, y) = c$, horizontal tangents solve $\{\text{numerator of } y' = 0,\ F = c\}$ and vertical tangents solve $\{\text{denominator of } y' = 0,\ F = c\}$ (with the other part non-zero).</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 对隐式方程两边关于 $x$ 求导解出 $\frac{dy}{dx}$ 的分式表达式，令分母为零并与原曲线方程联立即可精确找出全部铅直切点。</p>
    <ol>
      <li><strong>验点、求导与 $(1, 2)$ 处切线：</strong> 代入核验 $1^2 - 1\times 2 + 2^2 = 3$ 成立（注记 5.19）。方程两边对 $x$ 求导（对 $xy$ 用乘积法则）：
      $$2x - y - x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0 \implies (2y - x)\frac{dy}{dx} = y - 2x \implies \frac{dy}{dx} = \frac{y - 2x}{2y - x} \quad (x \neq 2y).$$
      在 $(1, 2)$ 处斜率为 $\frac{2 - 2}{4 - 1} = 0$，故切线为水平直线 $y = 2$。</li>
      <li><strong>定位全部铅直切线：</strong> 令 $\frac{dy}{dx}$ 的系数 $2y - x = 0$（即 $x = 2y$），代回原曲线方程联立求解：
      $$(2y)^2 - (2y)y + y^2 = 3 \implies 3y^2 = 3 \implies y = \pm 1.$$
      对应两点 $(2, 1)$ 与 $(-2, -1)$，且两处分子 $y - 2x = \mp 3 \neq 0$，故铅直切线恰有两条：在 <strong>$(2, 1)$</strong> 处为 $x = 2$，在 <strong>$(-2, -1)$</strong> 处为 $x = -2$。</li>
    </ol>
    <p><strong>方法总结：</strong> 隐式曲线求水平/铅直切点时，切记算出的关系式必须代回原曲线方程 $F(x, y) = c$ 联立，并核验分子与分母不同时为零。</p>`
  },
  {
    id: "mfc-ch5-q7",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 5.4 Logarithmic Differentiation Mastery",
    sourceTagZh: "强化改编题 · 5.4 节变底变指数与含绝对值多因子对数求导法",
    questionEn: String.raw`<p>Use logarithmic differentiation to find the derivatives of:</p>
    <p>(a) $f(x) = (1 + x^2)^{\arctan x}$ on $\mathbb{R}$; &emsp;&emsp; (b) $g(x) = \dfrac{e^{2x}(x - 1)^4}{\sqrt{x^2 + 3}}$ for $x \neq 1$ (and check whether $g'(1)$ also exists!).</p>`,
    questionZh: String.raw`<p>使用对数求导法求下列函数的导数：</p>
    <p>(a) $\mathbb{R}$ 上的幂指函数 $f(x) = (1 + x^2)^{\arctan x}$； &emsp;&emsp; (b) $g(x) = \dfrac{e^{2x}(x - 1)^4}{\sqrt{x^2 + 3}}$（先对 $x \neq 1$ 取 $\log|g(x)|$，并额外检验 $x = 1$ 处 $g'(1)$ 是否存在！）。</p>`,
    hintEn: String.raw`In (a), check that the base is strictly positive across $\mathbb{R}$ before applying $\log f(x)$ and the Product Rule. In (b), use $\log|g(x)|$ for $x \neq 1$, and at $x = 1$ (where $g(1) = 0$ prevents taking $\log$) inspect the difference quotient $\frac{g(1+h)-g(1)}{h}$ directly from Definition 4.2.`,
    hintZh: String.raw`(a) 先验证底数在全实轴严格大于零，再对 $\log f(x)$ 应用乘积与链式法则；(b) 对 $x \neq 1$ 取 $\log|g(x)|$ 求导，而在 $x = 1$ 处因 $g(1) = 0$ 不能取对数，请直接按导数定义 4.2 考察差商 $\frac{g(1+h)-g(1)}{h}$ 的极限是否存在。`,
    answerShortEn: String.raw`(a) $(1+x^2)^{\arctan x - 1}\big(\log(1+x^2) + 2x\arctan x\big)$; (b) $\frac{e^{2x}(x-1)^3}{\sqrt{x^2+3}}\left(2(x-1) + 4 - \frac{x(x-1)}{x^2+3}\right)$, with $g'(1) = 0$.`,
    answerShortZh: String.raw`(a) $(1+x^2)^{\arctan x - 1}\big(\log(1+x^2) + 2x\arctan x\big)$；(b) $\frac{e^{2x}(x-1)^3}{\sqrt{x^2+3}}\left(2(x-1) + 4 - \frac{x(x-1)}{x^2+3}\right)$（其中 $g'(1) = 0$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Take natural logarithms to turn variable exponents and multi-factor quotients into sums, then test any isolated zero $g(x_0) = 0$ separately via Definition 4.2.</p>
    <ol>
      <li><strong>Part (a) — Variable base and exponent on $\mathbb{R}$:</strong> Since $1 + x^2 \ge 1 > 0$ for all $x \in \mathbb{R}$, $f(x) > 0$ everywhere and $\log f(x) = (\arctan x)\log(1 + x^2)$. Differentiating by the Product and Chain Rules gives
      $$\frac{f'(x)}{f(x)} = \frac{1}{1 + x^2}\log(1 + x^2) + (\arctan x)\cdot\frac{2x}{1 + x^2} = \frac{\log(1 + x^2) + 2x\arctan x}{1 + x^2},$$
      hence $f'(x) = (1 + x^2)^{\arctan x - 1}\big(\log(1 + x^2) + 2x\arctan x\big)$ for all $x \in \mathbb{R}$.</li>
      <li><strong>Part (b) — Logarithmic derivative for $x \neq 1$:</strong> For $x \neq 1$, $g(x) \neq 0$, and $\log|g(x)| = 2x + 4\log|x - 1| - \frac{1}{2}\log(x^2 + 3)$ yields
      $$g'(x) = \frac{e^{2x}(x - 1)^4}{\sqrt{x^2 + 3}}\left(2 + \frac{4}{x - 1} - \frac{x}{x^2 + 3}\right) = \frac{e^{2x}(x - 1)^3}{\sqrt{x^2 + 3}}\left(2(x - 1) + 4 - \frac{x(x - 1)}{x^2 + 3}\right).$$</li>
      <li><strong>Separate check at $x = 1$:</strong> Here $g(1) = 0$, and for $h \neq 0$ Definition 4.2 gives $\frac{g(1 + h) - 0}{h} = \frac{e^{2+2h} h^3}{\sqrt{(1+h)^2 + 3}} \to 0$ as $h \to 0$, so $g'(1) = 0$ exists as well (matching the factored formula at $x = 1$).</li>
    </ol>
    <p><strong>Method Summary:</strong> Logarithmic differentiation requires $y(x) \neq 0$ in the intermediate step $\log|y|$, but zeros of multiplicity $\ge 2$ remain differentiable when checked directly by Definition 4.2 or the Product Rule.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 利用自然对数将幂指结构与多因子乘除转化为线性加减，并对使原函数为零从而不能取对数的孤立点回到差商定义单独检验。</p>
    <ol>
      <li><strong>(a) 全实轴幂指函数求导：</strong> 因 $1 + x^2 \ge 1 > 0$ 对一切 $x \in \mathbb{R}$ 恒成立，两边取自然对数得 $\log f(x) = (\arctan x)\log(1 + x^2)$，应用乘积与链式法则求导得
      $$\frac{f'(x)}{f(x)} = \frac{\log(1 + x^2)}{1 + x^2} + \frac{2x\arctan x}{1 + x^2} \implies f'(x) = (1 + x^2)^{\arctan x - 1}\big(\log(1 + x^2) + 2x\arctan x\big).$$</li>
      <li><strong>(b) 在 $x \neq 1$ 上取绝对值对数求导：</strong> 当 $x \neq 1$ 时 $g(x) \neq 0$，由 $\log|g(x)| = 2x + 4\log|x - 1| - \frac{1}{2}\log(x^2 + 3)$ 求导并提取 $(x-1)^3$ 得
      $$g'(x) = \frac{e^{2x}(x - 1)^4}{\sqrt{x^2 + 3}}\left(2 + \frac{4}{x - 1} - \frac{x}{x^2 + 3}\right) = \frac{e^{2x}(x - 1)^3}{\sqrt{x^2 + 3}}\left(2(x - 1) + 4 - \frac{x(x - 1)}{x^2 + 3}\right).$$</li>
      <li><strong>单独检验零点 $x = 1$：</strong> 因 $g(1) = 0$ 不能取对数，直接按定义 4.2 考察差商 $\frac{g(1+h)-0}{h} = \frac{e^{2+2h} h^3}{\sqrt{(1+h)^2+3}} \to 0\ (h\to 0)$，故 $g'(1) = 0$ 同样存在，且与乘开 $(x-1)$ 后的通式在 $x = 1$ 处一致。</li>
    </ol>
    <p><strong>方法总结：</strong> 对数求导法的中间步骤要求 $g(x) \neq 0$；若原函数含二阶及以上零因子 $(x - x_0)^k\ (k \ge 2)$，补充检验差商极限即可完整覆盖全定义域。</p>`
  },
  {
    id: "mfc-ch5-q8",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 5.5 Parametric Horizontal/Vertical Tangents",
    sourceTagZh: "强化改编题 · 5.5 节参数曲线斜率、水平/铅直切线定位与切线方程",
    questionEn: String.raw`<p>A curve is parameterised by $x(t) = t^2 - 2t,\ y(t) = t^3 - 3t^2$ for $t \in \mathbb{R}$.</p>
    <ol>
      <li>Find $\dfrac{dy}{dx}$ in terms of $t$ wherever $\dfrac{dx}{dt} \neq 0$, and find the tangent line at $t = -1$.</li>
      <li>Find all values of $t$ (and their corresponding $(x, y)$ points) at which the curve has a <strong>horizontal tangent</strong> or a <strong>vertical tangent</strong>.</li>
    </ol>`,
    questionZh: String.raw`<p>设平面参数曲线由 $x(t) = t^2 - 2t,\ y(t) = t^3 - 3t^2\ (t \in \mathbb{R})$ 给出：</p>
    <ol>
      <li>在 $\dfrac{dx}{dt} \neq 0$ 处用 $t$ 表示 $\dfrac{dy}{dx}$，并写出 $t = -1$ 处的切线方程。</li>
      <li>求出曲线具有<strong>水平切线</strong>或<strong>铅直切线</strong>的全部参数值 $t$ 及其对应的 $(x, y)$ 坐标点与切线方程。</li>
    </ol>`,
    hintEn: String.raw`Compute and factor $\frac{dx}{dt}$ and $\frac{dy}{dt}$ separately, then verify that their zero sets are disjoint: horizontal tangents satisfy $y'(t) = 0$ with $x'(t) \neq 0$, while vertical tangents satisfy $x'(t) = 0$ with $y'(t) \neq 0$.`,
    hintZh: String.raw`分别求出并因式分解 $\frac{dx}{dt}$ 与 $\frac{dy}{dt}$，检验二者的零点是否互不重合：满足 $y'(t) = 0$ 且 $x'(t) \neq 0$ 的参数对应水平切线，满足 $x'(t) = 0$ 且 $y'(t) \neq 0$ 的参数对应铅直切线。`,
    answerShortEn: String.raw`(1) $\frac{dy}{dx} = \frac{3t(t-2)}{2(t-1)}$ ($t \neq 1$), at $t=-1$: $y + 4 = -\frac{9}{4}(x - 3)$; (2) Horizontal at $t=0$ ($(0,0)$, $y=0$) & $t=2$ ($(0,-4)$, $y=-4$); vertical at $t=1$ ($(-1,-2)$, $x=-1$).`,
    answerShortZh: String.raw`(1) $\frac{dy}{dx} = \frac{3t(t-2)}{2(t-1)}$（$t \neq 1$），$t=-1$ 处切线 $y + 4 = -\frac{9}{4}(x - 3)$；(2) 水平：$t=0\,(0,0)$ 处 $y=0$，$t=2\,(0,-4)$ 处 $y=-4$；铅直：$t=1\,(-1,-2)$ 处 $x=-1$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Factor both velocity components $x'(t)$ and $y'(t)$ first so the domain of $\frac{dy}{dx} = \frac{y'(t)}{x'(t)}$ and all horizontal/vertical tangents can be read off cleanly.</p>
    <ol>
      <li><strong>Parametric slope &amp; tangent at $t = -1$:</strong> Differentiating with respect to $t$ gives $\frac{dx}{dt} = 2t - 2 = 2(t - 1)$ and $\frac{dy}{dt} = 3t^2 - 6t = 3t(t - 2)$. Hence for $t \neq 1$,
      $$\frac{dy}{dx} = \frac{3t(t - 2)}{2(t - 1)}.$$
      At $t = -1$, $(x(-1), y(-1)) = (1 + 2,\ -1 - 3) = (3, -4)$ and $\left.\frac{dy}{dx}\right|_{t=-1} = \frac{3(-1)(-3)}{2(-2)} = -\frac{9}{4}$, giving the tangent line $y + 4 = -\frac{9}{4}(x - 3)$.</li>
      <li><strong>Horizontal tangents ($y'(t) = 0,\ x'(t) \neq 0$):</strong> Solving $3t(t - 2) = 0$ gives $t = 0$ and $t = 2$, at both of which $x'(t) = \mp 2 \neq 0$. At $t = 0$: point $(0, 0)$, tangent $y = 0$; at $t = 2$: point $(0, -4)$, tangent $y = -4$.</li>
      <li><strong>Vertical tangent ($x'(t) = 0,\ y'(t) \neq 0$):</strong> Solving $2(t - 1) = 0$ gives $t = 1$, where $y'(1) = -3 \neq 0$ and $(x(1), y(1)) = (-1, -2)$, giving the vertical tangent $x = -1$.</li>
    </ol>
    <p><strong>Method Summary:</strong> Always check that $x'(t_0)$ and $y'(t_0)$ do not vanish simultaneously before classifying $y'(t_0) = 0$ as horizontal or $x'(t_0) = 0$ as vertical.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 先分别因式分解水平速度 $x'(t)$ 与竖直速度 $y'(t)$，在确认二者无公共零点后，直接分离斜率公式适用域、水平切线与铅直切线。</p>
    <ol>
      <li><strong>斜率表达式与 $t = -1$ 处切线：</strong> 求导得 $\frac{dx}{dt} = 2(t - 1)$，$\frac{dy}{dt} = 3t(t - 2)$。当 $t \neq 1$ 时 $\frac{dy}{dx} = \frac{3t(t - 2)}{2(t - 1)}$。在 $t = -1$ 处，坐标为 $(3, -4)$，斜率为 $\frac{3(-1)(-3)}{2(-2)} = -\frac{9}{4}$，切线方程为 $y + 4 = -\frac{9}{4}(x - 3)$。</li>
      <li><strong>水平切线定位（$y'(t) = 0$ 且 $x'(t) \neq 0$）：</strong> 由 $3t(t - 2) = 0$ 解得 $t = 0$（此时 $x'(0) = -2 \neq 0$，点 $(0, 0)$，水平切线 $y = 0$）与 $t = 2$（此时 $x'(2) = 2 \neq 0$，点 $(0, -4)$，水平切线 $y = -4$）。</li>
      <li><strong>铅直切线定位（$x'(t) = 0$ 且 $y'(t) \neq 0$）：</strong> 由 $2(t - 1) = 0$ 解得 $t = 1$（此时 $y'(1) = -3 \neq 0$，点 $(-1, -2)$，铅直切线 $x = -1$）。</li>
    </ol>
    <p><strong>方法总结：</strong> 参数曲线切线分类口诀：“$y'=0, x'\neq 0$ 看水平 $y = y(t_0)$；$x'=0, y'\neq 0$ 看铅直 $x = x(t_0)$；双零奇点回极限”。</p>`
  },
  {
    id: "mfc-ch5-q9",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Ch. 5 Conceptual True / False & Seminar 2 Pitfalls",
    sourceTagZh: "强化改编题 · 第 5 章核心概念与 Seminar 2 经典错解正误辨析",
    questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong> (justify if True, give a concrete counterexample or fix if False):</p>
    <ol>
      <li>If $f : \mathbb{R} \to \mathbb{R}$ is a differentiable bijection, then $f^{-1} : \mathbb{R} \to \mathbb{R}$ is differentiable at every point $b \in \mathbb{R}$.</li>
      <li>By L'Hôpital's Rule, $\displaystyle\lim_{x\to 0^+} \frac{\log x}{x} = \lim_{x\to 0^+} \frac{1/x}{1} = +\infty$.</li>
      <li>For all $x > 0$, $\dfrac{d}{dx}\big(x^e\big) = e x^{e - 1}$, whereas $\dfrac{d}{dx}\big(e^x\big) = e^x$.</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列三个命题的<strong>真假（True / False）</strong>（真则说明依据，假则给出反例或指出具体病因）：</p>
    <ol>
      <li>若双射函数 $f : \mathbb{R} \to \mathbb{R}$ 在 $\mathbb{R}$ 上处处可导，则其反函数 $f^{-1} : \mathbb{R} \to \mathbb{R}$ 在每个 $b \in \mathbb{R}$ 处也一定可导。</li>
      <li>由洛必达法则可得 $\displaystyle\lim_{x\to 0^+} \frac{\log x}{x} = \lim_{x\to 0^+} \frac{1/x}{1} = +\infty$。</li>
      <li>对任意 $x > 0$，恒有 $\dfrac{d}{dx}\big(x^e\big) = e x^{e - 1}$，而 $\dfrac{d}{dx}\big(e^x\big) = e^x$。</li>
    </ol>`,
    hintEn: String.raw`(1) Check every hypothesis of Theorem 5.1—can a smooth bijection have a horizontal tangent at an isolated point? (2) Check the limits of numerator and denominator separately as $x \to 0^+$ before differentiating! (3) Distinguish a constant real exponent (Example 5.20) from a constant base.`,
    hintZh: String.raw`(1) 对照定理 5.1 的全部前提：光滑双射能否在孤立点处出现水平切线？(2) 先分别检查 $x \to 0^+$ 时分子与分母的极限，判断它是否真的属于未定式；(3) 区分无理数常指数幂函数（例 5.20）与常底指数函数。`,
    answerShortEn: String.raw`1: False ($f(x)=x^3$ has $f'(0)=0$, so $f^{-1}(y)=y^{1/3}$ is not differentiable at $0$); 2: False (not indeterminate; true limit is $-\infty$); 3: True.`,
    answerShortZh: String.raw`1：假（反例 $f(x)=x^3$ 在 $0$ 处反函数 $y^{1/3}$ 不可导）；2：假（非未定式，真实极限为 $-\infty$）；3：真。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Audit the exact hypotheses of Theorem 5.1 ($f'(a) \neq 0$), Theorem 5.6 ($0/0$ or $\infty/\infty$ form), and Example 5.20 (constant exponent vs. constant base).</p>
    <ol>
      <li><strong>Statement 1 — False:</strong> Theorem 5.1 requires <strong>$f'(a) \neq 0$</strong>. Counterexample (Example 5.2): $f(x) = x^3$ is a differentiable bijection $\mathbb{R} \to \mathbb{R}$, yet $f'(0) = 0$ and $f^{-1}(y) = y^{1/3}$ is not differentiable at $b = 0$ ($\frac{h^{1/3}}{h} = h^{-2/3} \to +\infty$).</li>
      <li><strong>Statement 2 — False:</strong> As $x \to 0^+$, $\log x \to -\infty$ while $x \to 0^+$ (so $\frac{1}{x} \to +\infty$), giving $\frac{\log x}{x} = (\log x)\cdot\frac{1}{x} \to -\infty$. It has form $(-\infty)/0^+$, <strong>not</strong> $0/0$ or $\infty/\infty$, so L'Hôpital's Rule is inapplicable.</li>
      <li><strong>Statement 3 — True:</strong> In $x^e$, the exponent $r = e \in \mathbb{R}$ is constant and the base $x > 0$ varies, so the Real Power Rule (Example 5.20) gives $(x^e)' = e x^{e - 1}$. In $e^x$, the base $e$ is constant and the exponent $x$ varies, giving $(e^x)' = e^x$.</li>
    </ol>
    <p><strong>Method Summary:</strong> Most Chapter 5 conceptual traps come from dropping a single hypothesis: $f'(a) \neq 0$ for inverses, $0/0$ or $\infty/\infty$ for L'Hôpital, and constant exponent vs. constant base for powers and exponentials.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 逐条核对定理 5.1 的非零导数条件 $f'(a) \neq 0$、定理 5.6 的未定式前提，以及例 5.20 常指数幂函数与指数函数的本质区别。</p>
    <ol>
      <li><strong>命题 1 —— False（假）：</strong> 漏掉了定理 5.1 的关键条件 <strong>$f'(a) \neq 0$</strong>。标准反例（例 5.2）：$f(x) = x^3$ 在 $\mathbb{R}$ 上处处可导且为双射，但因 $f'(0) = 0$，其反函数 $f^{-1}(y) = y^{1/3}$ 在 $b = 0$ 处有铅直切线，不可导。</li>
      <li><strong>命题 2 —— False（假）：</strong> 当 $x \to 0^+$ 时，$\log x \to -\infty$ 而分母 $x \to 0^+$（相当于乘 $+\infty$），属于确定型 $(-\infty)/0^+ = -\infty$，<strong>并非 $0/0$ 或 $\infty/\infty$ 未定式</strong>，不能使用洛必达法则。</li>
      <li><strong>命题 3 —— True（真）：</strong> $x^e$ 是指数为无理常数 $r = e$ 的幂函数，由例 5.20 实指数幂法则得 $(x^e)' = e x^{e - 1}$；而 $e^x$ 是底数为常数 $e$ 的指数函数，导数为 $e^x$。</li>
    </ol>
    <p><strong>方法总结：</strong> 第 5 章概念辨析题集中围绕三大前提设问：反函数求导看 $f'(a) \neq 0$，洛必达看是否确属 $0/0$ 或 $\infty/\infty$，幂指求导看哪一端是常数。</p>`
  },
  {
    id: "mfc-ch5-q10",
    type: "tf",
    difficulty: "hard",
    sourceTagEn: "Past Exam · 2023–24 Q3(d)(ii) & 2018–19 Q2(a) Inverse Function Differentiability Proof & Counterexample",
    sourceTagZh: "历年真题 · 2023–24 Q3(d)(ii) 反函数可导性正误辨析与 2018–19 Q2(a) 反函数求导法则证明",
    questionEn: String.raw`<p><strong>(2023–24 J1RA Final Exam Q3(d)(ii) &amp; 2018–19 J1RAC Final Exam Q2(a))</strong></p>
    <ol>
      <li>Determine whether the following statement from the 2023–24 examination is <strong>True</strong> or <strong>False</strong>, and justify your answer:
      <blockquote>"For any continuously differentiable bijective function $f : [0, 1] \to [0, 1]$ with $f'(x) \ge 0$ for all $x \in [0, 1]$, the inverse function $f^{-1} : [0, 1] \to [0, 1]$ is differentiable and $\frac{d}{dy}f^{-1}(y) \ge 0$ for all $y \in [0, 1]$."</blockquote></li>
      <li>State the exact hypothesis on $f'(x)$ that makes $f^{-1}$ differentiable everywhere, and prove the Inverse Function Rule $\frac{d}{dy}f^{-1}(y) = \frac{1}{f'(x)}$ where $y = f(x)$ (assuming $f^{-1}$ is continuous, Theorem 3.27).</li>
    </ol>`,
    questionZh: String.raw`<p><strong>（2023–24 Q3(d)(ii) 与 2018–19 Q2(a) 期末真题联考）</strong></p>
    <ol>
      <li>判断 2023–24 期末真题中的下列命题为<strong>真（True）</strong>还是<strong>假（False）</strong>，并给出严格理由：
      <blockquote>“对任意满足 $f'(x) \ge 0\ (\forall x \in [0, 1])$ 的连续可导双射函数 $f : [0, 1] \to [0, 1]$，其反函数 $f^{-1} : [0, 1] \to [0, 1]$ 在 $[0, 1]$ 上必处处可导且满足 $\frac{d}{dy}f^{-1}(y) \ge 0\ (\forall y \in [0, 1])$。”</blockquote></li>
      <li>指出使 $f^{-1}$ 在每一点均可导所需的精确附加条件，并在已知反函数连续（定理 3.27）的前提下证明反函数求导公式 $\frac{d}{dy}f^{-1}(y) = \frac{1}{f'(x)}$（其中 $y = f(x)$）。</li>
    </ol>`,
    hintEn: String.raw`In (1), pay close attention to the weak inequality $f'(x) \ge 0$ versus strict inequality $f'(x) > 0$: can a strictly increasing polynomial bijection from $[0, 1]$ onto $[0, 1]$ have $f'(x_0) = 0$ at some point? For (2), substitute $x = f^{-1}(y)$ into the difference quotient of $f^{-1}$ and use Theorem 3.27.`,
    hintZh: String.raw`第 (1) 问留意题设给出的是弱不等号 $f'(x) \ge 0$ 而非严格大于零：思考能否构造一个 $[0, 1] \to [0, 1]$ 的严格递增多项式双射使其在某点处导数为 $0$；第 (2) 问对反函数差商作变量代换 $x = f^{-1}(y)$ 并结合定理 3.27 与商法则收尾。`,
    answerShortEn: String.raw`(1) False: counterexample $f(x) = x^3$ on $[0, 1]$ has $f'(0) = 0$, so $f^{-1}(y) = y^{1/3}$ is not differentiable at $y = 0$; (2) Requires strict inequality $f'(x) > 0$ (i.e. $f'(x) \neq 0$).`,
    answerShortZh: String.raw`(1) 假（False）：反例 $f(x) = x^3$ 在 $[0, 1]$ 上为连续可导双射且 $f'(x) = 3x^2 \ge 0$，但 $f'(0) = 0$ 导致 $f^{-1}(y) = y^{1/3}$ 在 $y = 0$ 处不可导；(2) 须要求 $f'(x) \neq 0$（即 $f'(x) > 0$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Weak inequality $f'(x) \ge 0$ permits isolated horizontal tangents $f'(x_0) = 0$, which reflect across $y = x$ into vertical tangents where $f^{-1}$ is not differentiable.</p>
    <ol>
      <li><strong>Refuting Statement 1 [2023–24 Q3(d)(ii)] — False:</strong>
        <ul>
          <li><em>Counterexample 1 (endpoint $x = 0$):</em> Define $f : [0, 1] \to [0, 1]$ by $f(x) = x^3$. Then $f$ is a continuously differentiable bijection onto $[0, 1]$ with $f'(x) = 3x^2 \ge 0$ for all $x \in [0, 1]$, yet $f^{-1}(y) = y^{1/3}$ is <strong>not differentiable at $y = 0$</strong> since $\lim_{y\to 0^+}\frac{y^{1/3} - 0}{y} = \lim_{y\to 0^+} y^{-2/3} = +\infty$.</li>
          <li><em>Counterexample 2 (interior point $x = 1/2$):</em> Define $f(x) = \frac{1}{2} + 4\left(x - \frac{1}{2}\right)^3$ on $[0, 1]$. Then $f(0) = 0,\ f(1) = 1$, $f$ is a $C^1$ bijection with $f'(x) = 12\left(x - \frac{1}{2}\right)^2 \ge 0$, yet $f'(1/2) = 0$, so $f^{-1}(y) = \frac{1}{2} + \left(\frac{y - 1/2}{4}\right)^{1/3}$ fails to be differentiable at the interior point $y = \frac{1}{2}$.</li>
        </ul>
      </li>
      <li><strong>Exact condition &amp; Proof of the Inverse Function Rule [2018–19 Q2(a)]:</strong> We require <strong>$f'(x) \neq 0$</strong> (here $f'(x) > 0$ for all $x \in [0, 1]$). Fix $y_0 = f(x_0)$ with $f'(x_0) \neq 0$. For $y \neq y_0$, set $x = f^{-1}(y)$. Since $f^{-1}$ is injective, $y \neq y_0 \implies x \neq x_0$; since $f^{-1}$ is continuous at $y_0$ (Theorem 3.27), $y \to y_0 \implies x \to x_0$. By the Quotient Law (Theorem 3.11),
      $$\frac{f^{-1}(y) - f^{-1}(y_0)}{y - y_0} = \frac{x - x_0}{f(x) - f(x_0)} = \frac{1}{\dfrac{f(x) - f(x_0)}{x - x_0}} \xrightarrow[y\to y_0\,(x\to x_0)]{f'(x_0)\neq 0} \frac{1}{f'(x_0)}. \quad \square$$</li>
    </ol>
    <p><strong>Method Summary:</strong> A smooth strictly monotone bijection can still have $f'(x_0) = 0$ at isolated points; $f^{-1}$ is differentiable at $y_0 = f(x_0)$ if and only if $f'(x_0) \neq 0$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 弱不等号 $f'(x) \ge 0$ 允许出现孤立水平切线点 $f'(x_0) = 0$，经 $y = x$ 对称反射后即成为反函数切线铅直的不可导点。</p>
    <ol>
      <li><strong>判定第 1 问为假（False）[2023–24 Q3(d)(ii)]：</strong>
        <ul>
          <li><em>反例一（端点 $x = 0$）：</em> 取 $f : [0, 1] \to [0, 1],\ f(x) = x^3$。显然 $f$ 是连续可导双射且满足 $f'(x) = 3x^2 \ge 0$；但由于 $f'(0) = 0$，反函数 $f^{-1}(y) = y^{1/3}$ 在 $y = 0$ 处的右差商 $\frac{y^{1/3}-0}{y} = y^{-2/3} \to +\infty$，在 $y = 0$ 处不可导。</li>
          <li><em>反例二（内点 $x = 1/2$）：</em> 取 $f(x) = \frac{1}{2} + 4\left(x - \frac{1}{2}\right)^3$，它是 $[0, 1] \to [0, 1]$ 的连续可导双射且 $f'(x) = 12(x - 1/2)^2 \ge 0$，但在内点 $x = 1/2$ 处 $f'(1/2) = 0$，导致 $f^{-1}$ 在内点 $y = 1/2$ 处不可导。</li>
        </ul>
      </li>
      <li><strong>精确附加条件与反函数求导公式证明 [2018–19 Q2(a)]：</strong> 须将 $f'(x) \ge 0$ 加强为严格非零条件 <strong>$f'(x) > 0$（即 $f'(x) \neq 0$）</strong>。固定 $y_0 = f(x_0)$ 且设 $f'(x_0) \neq 0$。对 $y \neq y_0$，记 $x = f^{-1}(y)$。由单射性知 $y \neq y_0 \implies x \neq x_0$；由定理 3.27（反函数连续性）知 $y \to y_0 \implies x \to x_0$。改写差商并由极限商法则（定理 3.11，因 $f'(x_0) \neq 0$）得
      $$\frac{f^{-1}(y) - f^{-1}(y_0)}{y - y_0} = \frac{x - x_0}{f(x) - f(x_0)} = \frac{1}{\dfrac{f(x) - f(x_0)}{x - x_0}} \xrightarrow{y\to y_0\,(x\to x_0)} \frac{1}{f'(x_0)}. \quad \square$$</li>
    </ol>
    <p><strong>方法总结：</strong> 证明反函数求导定理的三要素缺一不可：① 双射单射性保证 $x \neq x_0$；② 定理 3.27 保证 $y \to y_0$ 时 $x \to x_0$；③ $f'(x_0) \neq 0$ 保证商法则合法。</p>`
  },
  {
    id: "mfc-ch5-q11",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam · 2022–23 Q2(d), 2023–24 Q1(f) & 2025–26 Q1(b) L'Hôpital & Product-Factor Limits",
    sourceTagZh: "历年真题 · 2022–23 Q2(d)、2023–24 Q1(f) 与 2025–26 Q1(b) 洛必达核验与无穷极限拆因子",
    questionEn: String.raw`<p><strong>(2022–23 Q2(d) [5 marks], 2023–24 Q1(f) [3 marks] &amp; 2025–26 Q1(b) [4 marks])</strong> Determine whether each limit below exists and find its value, explicitly stating the theorems and hypothesis checks required by the examiners:</p>
    <p>(a) $\displaystyle\lim_{x\to 0} \frac{1 - e^{5x^2}}{2x^2 + x^3}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to 0} \frac{x^2}{1 - \cos(2x)}$ &emsp;&emsp; (c) $\displaystyle\lim_{x\to 0^+} \frac{\cos x - 1}{x^2 \sin x}$</p>`,
    questionZh: String.raw`<p><strong>（2022–23 Q2(d) [5 分]、2023–24 Q1(f) [3 分] 与 2025–26 Q1(b) [4 分] 真题三连）</strong> 判断下列极限是否存在并求出其值（按历年考官 Feedback 要求，必须明确写出所引用的定理名称及洛必达前提核验）：</p>
    <p>(a) $\displaystyle\lim_{x\to 0} \frac{1 - e^{5x^2}}{2x^2 + x^3}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to 0} \frac{x^2}{1 - \cos(2x)}$ &emsp;&emsp; (c) $\displaystyle\lim_{x\to 0^+} \frac{\cos x - 1}{x^2 \sin x}$</p>`,
    hintEn: String.raw`In (a) and (b), explicitly state the $0/0$ indeterminate form and verify $g'(x) \neq 0$ on a punctured neighbourhood before each L'Hôpital step. In (c), split the fraction into the product of a standard $0/0$ factor involving $\cos x - 1$ over $x^2$ and the factor $\frac{1}{\sin x}$, then examine the sign and trend of each factor as $x \to 0^+$.`,
    hintZh: String.raw`(a)(b) 每次使用洛必达法则前均需显式指明 $0/0$ 型及去心邻域内分母导数非零；(c) 将分式拆分为含 $\cos x - 1$ 与 $x^2$ 的标准 $0/0$ 型因子与 $\frac{1}{\sin x}$ 的乘积，分别考察两因子在 $x \to 0^+$ 时的极限符号与发散趋势。`,
    answerShortEn: String.raw`(a) $-\frac{5}{2}$; (b) $\frac{1}{2}$; (c) $-\infty$ (diverges to $-\infty$).`,
    answerShortZh: String.raw`(a) $-\frac{5}{2}$；(b) $\frac{1}{2}$；(c) $-\infty$（定方向发散至负无穷）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> State L'Hôpital's Rule (Theorem 5.6) and verify the $0/0$ form and non-zero denominator derivative at every step to secure full method marks, and factor higher-order denominators before differentiating in (c).</p>
    <ol>
      <li><strong>Part (a) — 2022–23 Q2(d) [5 marks]:</strong>
        <ul>
          <li><em>Method 1 (L'Hôpital's Rule, Theorem 5.6):</em> Both $f(x) = 1 - e^{5x^2}$ and $g(x) = 2x^2 + x^3$ are differentiable on $\mathbb{R}$ with $\lim_{x\to 0} f(x) = 0 = \lim_{x\to 0} g(x)$ ($0/0$ form), and $g'(x) = 4x + 3x^2 \neq 0$ on $0 < |x| < 1$. Applying L'Hôpital once gives $\frac{-10x e^{5x^2}}{4x + 3x^2}$; cancelling $x \neq 0$ (or applying L'Hôpital a second time since it is still $0/0$ with $g''(0) = 4 \neq 0$) yields
          $$\lim_{x\to 0}\frac{-10 e^{5x^2}}{4 + 3x} = \frac{-10(1)}{4 + 0} = \mathbf{-\frac{5}{2}}.$$</li>
          <li><em>Method 2 (the fundamental exponential limit (Example 4.9, Eq. (4.2)) + Algebra of Limits):</em> For $x \neq 0$, rewrite as $-5 \cdot \frac{e^{5x^2} - 1}{5x^2} \cdot \frac{1}{2 + x} \to -5 \cdot 1 \cdot \frac{1}{2} = -\frac{5}{2}$.</li>
        </ul>
      </li>
      <li><strong>Part (b) — 2023–24 Q1(f) [3 marks]:</strong> Let $f(x) = x^2$ and $g(x) = 1 - \cos(2x)$, both differentiable on $\mathbb{R}$. As $x \to 0$, $f(x) \to 0$ and $g(x) \to 0$ ($0/0$ form), with $g'(x) = 2\sin(2x) \neq 0$ on $0 < |x| < \frac{\pi}{2}$. Applying L'Hôpital's Rule once gives $\lim_{x\to 0}\frac{2x}{2\sin(2x)} = \lim_{x\to 0}\frac{x}{\sin(2x)}$, which is still of form $0/0$ with $(\sin 2x)' = 2\cos(2x) \neq 0$ near $0$. Applying L'Hôpital's Rule a second time gives $\lim_{x\to 0}\frac{1}{2\cos(2x)} = \mathbf{\frac{1}{2}}$.</li>
      <li><strong>Part (c) — 2025–26 Q1(b) [4 marks]:</strong> For $x \in (0, \pi)$, factor the expression as
      $$\frac{\cos x - 1}{x^2 \sin x} = \frac{\cos x - 1}{x^2} \cdot \frac{1}{\sin x}.$$
      By L'Hôpital's Rule twice on the first factor ($0/0$ form), $\lim_{x\to 0^+}\frac{\cos x - 1}{x^2} = \lim_{x\to 0^+}\frac{-\sin x}{2x} = \lim_{x\to 0^+}\frac{-\cos x}{2} = -\frac{1}{2} < 0$. Meanwhile, as $x \to 0^+$, $\sin x > 0$ and $\sin x \to 0^+$, so $\lim_{x\to 0^+}\frac{1}{\sin x} = +\infty$. Multiplying a negative finite limit ($-\frac{1}{2} < 0$) by $+\infty$ gives $\lim_{x\to 0^+} \frac{\cos x - 1}{x^2 \sin x} = \mathbf{-\infty}$.</li>
    </ol>
    <p><strong>Method Summary:</strong> On final exams, always write "by L'Hôpital's Rule ($0/0$ form, $g'(x) \neq 0$ near $a$)" explicitly; when the denominator has higher vanishing order than the numerator, isolate a finite non-zero ratio first to determine the exact infinite sign.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 严格按考官评分细则点名洛必达法则（定理 5.6）并写清 $0/0$ 型及分母导数非零核验；第 (c) 问先拆出二阶有限非零极限因子再定无穷正负号。</p>
    <ol>
      <li><strong>(a) 2022–23 Q2(d) [5 分]：</strong>
        <ul>
          <li><em>方法一（点名引用洛必达法则 定理 5.6）：</em> 分子 $1 - e^{5x^2}$ 与分母 $2x^2 + x^3$ 在 $\mathbb{R}$ 上可导，在 $x \to 0$ 时均趋于 $0$（属 $0/0$ 型未定式），且在去心邻域 $0 < |x| < 1$ 内分母导数 $g'(x) = 4x + 3x^2 \neq 0$。第一次求导得 $\frac{-10x e^{5x^2}}{4x + 3x^2}$，在 $x \neq 0$ 上约去公因子 $x$（或再次验证 $0/0$ 型做第二次洛必达），得 $\lim_{x\to 0}\frac{-10 e^{5x^2}}{4 + 3x} = \mathbf{-\frac{5}{2}}$。</li>
          <li><em>方法二（基本指数极限（例 4.9，式 (4.2)）+ 极限四则运算）：</em> 在 $x \neq 0$ 时变形为 $-5 \cdot \frac{e^{5x^2}-1}{5x^2} \cdot \frac{1}{2+x} \to -5 \times 1 \times \frac{1}{2} = -\frac{5}{2}$。</li>
        </ul>
      </li>
      <li><strong>(b) 2023–24 Q1(f) [3 分]：</strong> 当 $x \to 0$ 时分子 $x^2 \to 0$、分母 $1 - \cos(2x) \to 0$（属 $0/0$ 型），且在 $0 < |x| < \frac{\pi}{2}$ 上分母导数 $2\sin(2x) \neq 0$。第一次应用洛必达法则化为 $\lim_{x\to 0}\frac{2x}{2\sin(2x)} = \lim_{x\to 0}\frac{x}{\sin(2x)}$；再次核验仍属 $0/0$ 型且 $(\sin 2x)' = 2\cos(2x) \to 2 \neq 0$，第二次应用洛必达法则得 $\lim_{x\to 0}\frac{1}{2\cos(2x)} = \mathbf{\frac{1}{2}}$。</li>
      <li><strong>(c) 2025–26 Q1(b) [4 分]：</strong> 对 $x \in (0, \pi)$ 将分式拆分为两个因子的乘积：
      $$\frac{\cos x - 1}{x^2 \sin x} = \frac{\cos x - 1}{x^2} \cdot \frac{1}{\sin x}.$$
      对第一因子应用两次 $0/0$ 型洛必达法则（或半角恒等式）得 $\lim_{x\to 0^+}\frac{\cos x - 1}{x^2} = -\frac{1}{2} < 0$；对第二因子，当 $x \to 0^+$ 时 $\sin x > 0$ 且 $\sin x \to 0^+$，故 $\lim_{x\to 0^+}\frac{1}{\sin x} = +\infty$。由负有限极限与 $+\infty$ 的乘积极限关系，得原极限 $= \mathbf{-\infty}$。</li>
    </ol>
    <p><strong>方法总结：</strong> 卷面使用洛必达法则务必写全“定理名称 + 未定式类型 + 分母导数非零”；当分母阶数高于分子时，拆出同阶有限非零因子是避免三次硬算乘积导数的稳妥做法。</p>`
  },
  {
    id: "mfc-ch5-q12",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam · 2019–20 Q2(b) & 2023–24 Q1(e) Implicit Differentiation & Tangent Lines",
    sourceTagZh: "历年真题 · 2019–20 Q2(b) 与 2023–24 Q1(e) 隐函数求导与切线方程真题双练",
    questionEn: String.raw`<p><strong>(2023–24 Q1(e) [3 marks] &amp; 2019–20 Q2(b) [3 marks])</strong></p>
    <ol>
      <li>For the curve given by $y^2 + 2(x + 1)^2 = 9$ for $x, y \in \mathbb{R}$, use implicit differentiation to find an expression for $y'$. Hence find an expression for the tangent line to the curve at $(-3, 1)$.</li>
      <li>By differentiating implicitly, find an expression for $\dfrac{dy}{dx}$ for $(x - 1)^2 + y^2 = 1$. Hence find the equation of the tangent line at $\left(1 + \frac{\sqrt{3}}{2},\ \frac{1}{2}\right)$.</li>
    </ol>`,
    questionZh: String.raw`<p><strong>（2023–24 Q1(e) [3 分] &amp; 2019–20 Q2(b) [3 分] 隐函数求导真题双练）</strong></p>
    <ol>
      <li>对方程 $y^2 + 2(x + 1)^2 = 9\ (x, y \in \mathbb{R})$ 所确定的曲线，使用隐函数求导法求 $y'$ 的表达式，并据此求出曲线在点 $(-3, 1)$ 处的切线方程。</li>
      <li>对圆 $(x - 1)^2 + y^2 = 1$ 使用隐函数求导法求 $\dfrac{dy}{dx}$ 的表达式，并求出点 $\left(1 + \frac{\sqrt{3}}{2},\ \frac{1}{2}\right)$ 处的切线方程。</li>
    </ol>`,
    hintEn: String.raw`Differentiate both sides with respect to $x$ directly using $\frac{d}{dx}(y^2) = 2y y'$! Do NOT solve for $y = \sqrt{\dots}$ (2023–24 Examiner Feedback noted students lost marks by forgetting $\pm$ and violating the instruction to use implicit differentiation).`,
    hintZh: String.raw`直接对等式两边关于 $x$ 求导，牢记 $(y^2)' = 2y y'$！千万不要先开方解 $y$（2023–24 考官 Feedback 指出强行开方不仅漏掉 $\pm$ 号，还因未使用题目指定的隐函数求导法被扣过程分）。`,
    answerShortEn: String.raw`(1) $y' = -\frac{2(x+1)}{y}$ ($y \neq 0$), tangent at $(-3,1)$ is $y = 4x + 13$; (2) $\frac{dy}{dx} = -\frac{x-1}{y}$ ($y \neq 0$), tangent is $y = -\sqrt{3}x + \sqrt{3} + 2$.`,
    answerShortZh: String.raw`(1) $y' = -\frac{2(x+1)}{y}$（$y \neq 0$），$(-3,1)$ 处切线为 $y = 4x + 13$；(2) $\frac{dy}{dx} = -\frac{x-1}{y}$（$y \neq 0$），切线为 $y = -\sqrt{3}x + \sqrt{3} + 2$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Differentiate both sides with respect to $x$ treating $y = y(x)$ via $\frac{d}{dx}(y^2) = 2y y'$, verify each given point satisfies the curve equation, and apply the point-slope formula.</p>
    <ol>
      <li><strong>Curve $y^2 + 2(x + 1)^2 = 9$ at $(-3, 1)$ (2023–24 Q1(e)):</strong>
        <ul>
          <li><em>Implicit differentiation:</em> Applying the Chain Rule to $y^2$ and $(x + 1)^2$ gives $2y y' + 4(x + 1) = 0 \implies y' = -\frac{2(x + 1)}{y}$ for $y \neq 0$.</li>
          <li><em>Tangent line at $(-3, 1)$:</em> Verify $1^2 + 2(-2)^2 = 1 + 8 = 9$. Evaluating $y'$ at $(-3, 1)$ gives $\left.y'\right|_{(-3, 1)} = -\frac{2(-3 + 1)}{1} = 4$, so the tangent line is $y - 1 = 4(x + 3)$, i.e. $\mathbf{y = 4x + 13}$.</li>
        </ul>
      </li>
      <li><strong>Curve $(x - 1)^2 + y^2 = 1$ at $\left(1 + \frac{\sqrt{3}}{2},\ \frac{1}{2}\right)$ (2019–20 Q2(b)):</strong>
        <ul>
          <li><em>Implicit differentiation:</em> Differentiating both sides with respect to $x$ gives $2(x - 1) + 2y\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{x - 1}{y}$ for $y \neq 0$.</li>
          <li><em>Tangent line:</em> Verify $\left(\frac{\sqrt{3}}{2}\right)^2 + \left(\frac{1}{2}\right)^2 = \frac{3}{4} + \frac{1}{4} = 1$. At $\left(1 + \frac{\sqrt{3}}{2},\ \frac{1}{2}\right)$, $\left.\frac{dy}{dx}\right| = -\frac{\sqrt{3}/2}{1/2} = -\sqrt{3}$, giving $y - \frac{1}{2} = -\sqrt{3}\left(x - 1 - \frac{\sqrt{3}}{2}\right)$, i.e. $\mathbf{y = -\sqrt{3}x + \sqrt{3} + 2}$.</li>
        </ul>
      </li>
    </ol>
    <p><strong>Method Summary:</strong> When a question specifies implicit differentiation, never isolate $y$ by taking square roots; differentiate directly with respect to $x$, note the restriction $y \neq 0$, and substitute $(x_0, y_0)$.</p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 遵循隐函数求导三步规范：两边直接对 $x$ 求导（视 $y = y(x)$，故 $(y^2)' = 2y y'$）、核验切点满足原方程、代入点斜式写出切线。</p>
    <ol>
      <li><strong>椭圆 $y^2 + 2(x + 1)^2 = 9$ 在 $(-3, 1)$ 处的切线（2023–24 Q1(e)）：</strong>
        <ul>
          <li><em>隐函数求导：</em> 等式两边对 $x$ 求导得 $2y y' + 4(x + 1) = 0 \implies y' = -\frac{2(x + 1)}{y}\ (y \neq 0)$。</li>
          <li><em>切线方程：</em> 先验点 $1^2 + 2(-3+1)^2 = 9$ 成立。将 $(-3, 1)$ 代入得 $\left.y'\right|_{(-3,1)} = -\frac{2(-2)}{1} = 4$，故切线方程为 $y - 1 = 4(x + 3)$，即 <strong>$y = 4x + 13$</strong>。</li>
        </ul>
      </li>
      <li><strong>圆 $(x - 1)^2 + y^2 = 1$ 在 $\left(1 + \frac{\sqrt{3}}{2},\ \frac{1}{2}\right)$ 处的切线（2019–20 Q2(b)）：</strong>
        <ul>
          <li><em>隐函数求导：</em> 两边对 $x$ 求导得 $2(x - 1) + 2y\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{x - 1}{y}\ (y \neq 0)$。</li>
          <li><em>切线方程：</em> 验点 $\frac{3}{4} + \frac{1}{4} = 1$ 成立。代入 $x - 1 = \frac{\sqrt{3}}{2},\ y = \frac{1}{2}$ 得斜率 $k = -\frac{\sqrt{3}/2}{1/2} = -\sqrt{3}$，故切线方程为 $y - \frac{1}{2} = -\sqrt{3}\left(x - 1 - \frac{\sqrt{3}}{2}\right)$，即 <strong>$y = -\sqrt{3}x + \sqrt{3} + 2$</strong>。</li>
        </ul>
      </li>
    </ol>
    <p><strong>方法总结：</strong> 凡题干指定使用隐函数求导法，切勿先开方解 $y$；直接求导既避免漏掉 $\pm$ 分支，也严格契合阅卷步骤要求。</p>`
  }
];

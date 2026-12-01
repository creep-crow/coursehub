/* Course: mfc | ch3_limits_continuity.js — Week 1 Lectures L5–L6 (Sections 3.1–3.11) */
CourseHub.data("mfc").ch3 = {
  id: "ch3",
  number: "Chapter 3 · Week 1 (L5–L6)",
  titleEn: "Function Limits and Continuity",
  titleZh: "第 3 章：函数极限与连续性",
  subtitleEn: "Accumulation points, punctured ε–δ limits, one-sided limits, algebra of function limits & removable 0/0 obstructions, ε–δ and sequential continuity, elementary & composite continuity, Extreme Value & Inverse Continuity Theorems, discontinuities, and limits involving ±∞.",
  subtitleZh: "聚点与去心 ε–δ 极限定义、单侧极限充要条件、函数极限运算法则与 0/0 型消去、ε–δ 与序列连续性判别、复合与初等函数连续性、闭区间最值定理与反函数连续定理、间断点分类，以及无穷远与无穷大极限。",
  examWeight: "承上启下枢纽章（直接支撑导数差商极限与闭区间全局最值）· Week 1 Seminar 2 压轴重点",
  keyTakeaways: [
    {
      en: "The punctured limit $\\lim_{x\\to a} f(x) = L$ tests $x \\in D$ with $0 < |x - a| < \\delta$ ($a$ must be an accumulation point of $D$) and completely ignores $f(a)$! At accumulation points, two-sided limit $= L \\iff \\lim_{x\\to a^-} f(x) = \\lim_{x\\to a^+} f(x) = L$.",
      zh: "去心函数极限 $\\lim_{x\\to a} f(x) = L$ 仅检验 $x \\in D$ 且 $0 < |x - a| < \\delta$（前提：$a$ 为 $D$ 的聚点），与 $f(a)$ 的值甚至是否有定义毫无关系！两侧均为聚点时，双侧极限存在 $\\iff$ 左右极限存在且相等。"
    },
    {
      en: "For nonlinear $\\varepsilon$–$\\delta$ proofs (like $x^2 \\to 4$ as $x \\to 2$), restrict $|x - a| < 1$ first (or $< d/2$ away from a pole) to bound the extra factor by a constant $C$, then choose $\\delta = \\min\\{1, \\varepsilon/C\\}$.",
      zh: "非线性 $\\varepsilon$–$\\delta$ 两步锁界法（如 $x\\to 2$ 时 $x^2\\to 4$）：先预加限制 $|x - a| < 1$（分式则远离零点一半距离）把变动因子 $|x+2|$ 锁成常数上界 $5$，再取 $\\delta = \\min\\{1, \\varepsilon/5\\}$。"
    },
    {
      en: "Continuity at $a \\in D$ (Def. 3.17) drops $0 <$: at an accumulation point, $f$ is continuous at $a \\iff \\lim_{x\\to a} f(x) = f(a)$. By the Sequential Criterion (Thm. 3.21), exhibiting one sequence $x_n \\to a$ in $D$ where $f(x_n) \\not\\to f(a)$ directly disproves continuity!",
      zh: "点 $a \\in D$ 处连续（定义 3.17）去掉了 $0 <$：在聚点处等价于三要素齐全 $\\lim_{x\\to a} f(x) = f(a)$。由序列判别法（定理 3.21），只需构造一列 $x_n \\to a$ 使 $f(x_n) \\not\\to f(a)$ 即可高效证伪连续性！"
    },
    {
      en: "Continuous functions on a closed bounded interval $[a, b]$ attain both a global maximum and a global minimum (Extreme Value Theorem, Thm. 3.26)—both closedness and boundedness are indispensable.",
      zh: "有界闭区间 $[a, b]$ 上的连续函数必取得全局最大值与全局最小值（最值定理 3.26）——“闭”与“有界”以及“连续”三个条件缺一不可。"
    }
  ],
  sections: [
    {
      id: "3.1",
      titleEn: "3.1–3.3 Accumulation Points, Punctured ε–δ Limits & One-Sided Limits (L5)",
      titleZh: "3.1–3.3 聚点、去心 ε–δ 极限定义与左右单侧极限 (L5)",
      intuition: {
        en: String.raw`<p><strong>Why "Punctured" ($0 < |x - a| < \delta$) Is the Soul of Calculus:</strong> Look ahead to Chapter 4: the derivative $f'(a) = \lim_{h\to 0} \frac{f(a+h) - f(a)}{h}$ evaluates a difference quotient that is <em>never defined at $h = 0$</em>! Because Definition 3.2 strictly enforces $0 < |x - a|$ ($x \neq a$), $\lim_{x\to a} f(x)$ asks what $f(x)$ approaches <em>near</em> $a$, completely ignoring what happens <em>at</em> $x = a$.</p>
        <p><strong>Why Require an Accumulation Point?</strong> If $D$ had no points near $a$ other than $a$ itself, then "$0 < |x - a| < \delta$ with $x \in D$" would be empty for small $\delta$, making every real number $L$ vacuously a "limit" and destroying uniqueness!</p>`,
        zh: String.raw`<p><strong>为什么必须规定“去心”（$0 < |x - a| < \delta$）？</strong> 看看第 4 章导数的定义 $f'(a) = \lim_{h\to 0} \frac{f(a+h)-f(a)}{h}$ 就全明白了——差商在 $h = 0$ 处分母为零、永远无定义！去心条件 $x \neq a$ 让极限只考察逼近 $a$ 途中的趋势，彻底把“邻域趋势”与“中心点取值 $f(a)$”解耦。</p>
        <p><strong>为什么要先要求 $a$ 是定义域 $D$ 的聚点（Accumulation Point）？</strong> 若 $a$ 周围某半径内根本没有 $D$ 的其他点，那么 $0 < |x-a| < \delta$ 就会空真成立，导致任意实数 $L$ 都能当极限，唯一性瞬间崩塌！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 3.1–3.2, Examples 3.3–3.4 & Theorem 3.5 (Accumulation Point, ε–δ Limit & Uniqueness)",
          labelZh: "定义 3.1–3.2、例 3.3–3.4 与定理 3.5（聚点、去心 ε–δ 极限、二次函数放缩与唯一性）",
          contentEn: String.raw`<p>Let $D \subseteq \mathbb{R}$, $f : D \to \mathbb{R}$, and $a \in \mathbb{R}$.</p>
          <ul>
            <li><strong>Accumulation Point (Def. 3.1):</strong> $a$ is an <em>accumulation point</em> of $D$ if $\forall \delta > 0,\ \exists x \in D \text{ with } 0 < |x - a| < \delta$ (note $a$ itself need not belong to $D$, e.g. $1$ is an accumulation point of $\mathbb{R} \setminus \{1\}$ and $0$ is an accumulation point of $(0,1)$).</li>
            <li><strong>Punctured Finite Limit (Def. 3.2):</strong> Assuming $a$ is an accumulation point of $D$, $\lim_{x\to a} f(x) = L$ ($L \in \mathbb{R}$) means:
            $$\forall \varepsilon > 0\ \exists \delta > 0\ \forall x \in D : \big(0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon\big).$$</li>
            <li><strong>Linear Proof (Ex. 3.3):</strong> For $\lim_{x\to 2}(3x + 1) = 7$, $|(3x+1) - 7| = 3|x - 2|$; given $\varepsilon > 0$, choose $\delta = \varepsilon / 3 > 0$.</li>
            <li><strong>Theorem 3.5 (Uniqueness):</strong> If $\lim_{x\to a} f(x) = L$ and $\lim_{x\to a} f(x) = M$, then $L = M$ (set $\varepsilon = |L - M|/3$, pick $x \in D$ with $0 < |x - a| < \min\{\delta_1, \delta_2\}$ using Def. 3.1!).</li>
          </ul>`,
          contentZh: String.raw`<p>设 $D \subseteq \mathbb{R}$，$f : D \to \mathbb{R}$，$a \in \mathbb{R}$：</p>
          <ul>
            <li><strong>聚点（定义 3.1）：</strong> 若对任意 $\delta > 0$，均存在 $x \in D$ 满足 $0 < |x - a| < \delta$，称 $a$ 为 $D$ 的<strong>聚点</strong>（注意 $a$ 本身不必属于 $D$，如 $1$ 是去心实轴 $\mathbb{R}\setminus\{1\}$ 的聚点，$0$ 是 $(0,1)$ 的聚点）。</li>
            <li><strong>函数有限极限（定义 3.2）：</strong> 设 $a$ 为 $D$ 的聚点，称 $\lim_{x\to a} f(x) = L\ (L \in \mathbb{R})$，如果：
            $$\forall \varepsilon > 0\ \exists \delta > 0\ \forall x \in D : \big(0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon\big).$$</li>
            <li><strong>一次函数直接证明（例 3.3）：</strong> 证 $\lim_{x\to 2}(3x+1) = 7$。因 $|(3x+1)-7| = 3|x-2|$，任给 $\varepsilon > 0$，直接取 $\delta = \varepsilon / 3 > 0$ 即可。</li>
            <li><strong>定理 3.5（唯一性）：</strong> 函数在一点的极限若存在必唯一（反证设 $L \neq M$，取 $\varepsilon = |L-M|/3$，利用聚点定义在 $0 < |x-a| < \min\{\delta_1, \delta_2\}$ 内取出一个 $x \in D$ 套三角不等式即得矛盾）。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>1. Worked Proof — Example 3.4 (Proving $\lim_{x\to 2} x^2 = 4$ via $\delta = \min\{1, \varepsilon/5\}$):</strong></p>
          <ol>
            <li><strong>Step 1 (Factor &amp; bound the varying factor — by Triangle Inequality, Prop. 1.17):</strong> Write $|x^2 - 4| = |x - 2||x + 2|$. Since $\delta$ may NOT depend on $x$ ($\delta = \varepsilon/|x+2|$ is invalid), enforce $|x - 2| < 1$ first so that $|x + 2| = |(x - 2) + 4| \le |x - 2| + 4 < 1 + 4 = 5$.</li>
            <li><strong>Step 2 (Choose $\delta$ &amp; verify Definition 3.2):</strong> Let $\varepsilon > 0$ and define $\delta := \min\left\{1,\ \frac{\varepsilon}{5}\right\} > 0$. Whenever $0 < |x - 2| < \delta$, both $|x - 2| < 1$ (so $|x + 2| < 5$) and $|x - 2| < \frac{\varepsilon}{5}$ hold; hence $|x^2 - 4| = |x - 2||x + 2| < \frac{\varepsilon}{5} \cdot 5 = \varepsilon$.</li>
          </ol>
          <p><strong>2. Proof of Theorem 3.5 (Uniqueness of Function Limits):</strong></p>
          <ol>
            <li><strong>Step 1 (Separate distinct limits — by Definition 3.2):</strong> Suppose $L \neq M$ and set $\varepsilon := \frac{|L - M|}{3} > 0$. Choose $\delta_1 > 0$ so $0 < |x - a| < \delta_1\ (x \in D) \implies |f(x) - L| < \varepsilon$, and $\delta_2 > 0$ so $0 < |x - a| < \delta_2\ (x \in D) \implies |f(x) - M| < \varepsilon$.</li>
            <li><strong>Step 2 (Sample a nearby domain point — by Definition 3.1 &amp; Corollary 1.18):</strong> Since $a$ is an accumulation point of $D$ and $\delta := \min\{\delta_1, \delta_2\} > 0$, there exists $x_0 \in D$ with $0 < |x_0 - a| < \delta$. By the distance triangle inequality,
            $$|L - M| \le |L - f(x_0)| + |f(x_0) - M| < \varepsilon + \varepsilon = \frac{2}{3}|L - M|,$$
            contradicting $|L - M| > 0$. Thus $L = M$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>1. 两步锁界标准证明 —— 讲义例 3.4（用 $\delta = \min\{1, \varepsilon/5\}$ 证 $\lim_{x\to 2} x^2 = 4$）：</strong></p>
          <ol>
            <li><strong>第一步（因式分解并锁住变动因子 —— 依据三角不等式命题 1.17）：</strong> 分解 $|x^2 - 4| = |x - 2||x + 2|$。注意 $\delta$ 只能依赖 $a$ 和 $\varepsilon$，绝不能含自变量 $x$（令 $\delta = \varepsilon/|x+2|$ 属于典型错误）。先预加限制 $|x - 2| < 1$，则 $|x + 2| = |(x - 2) + 4| \le |x - 2| + 4 < 5$。</li>
            <li><strong>第二步（取 $\delta = \min$ 并完成验证 —— 依据定义 3.2）：</strong> 任给 $\varepsilon > 0$，取 $\delta := \min\left\{1,\ \frac{\varepsilon}{5}\right\} > 0$。对任意满足 $0 < |x - 2| < \delta$ 的 $x \in \mathbb{R}$，同时有 $|x - 2| < 1$（故 $|x + 2| < 5$）及 $|x - 2| < \frac{\varepsilon}{5}$，相乘得 $|x^2 - 4| = |x - 2||x + 2| < \frac{\varepsilon}{5} \times 5 = \varepsilon$。</li>
          </ol>
          <p><strong>2. 定理 3.5（函数极限唯一性）证明：</strong></p>
          <ol>
            <li><strong>第一步（取定隔离半径 —— 依据定义 3.2）：</strong> 反证设 $L \neq M$，令 $\varepsilon := \frac{|L - M|}{3} > 0$。由 $\lim_{x\to a} f(x) = L$ 与 $M$ 分别存在 $\delta_1, \delta_2 > 0$，使去心邻域内对应误差均小于 $\varepsilon$。</li>
            <li><strong>第二步（由聚点取点并插项导出矛盾 —— 依据定义 3.1 与推论 1.18）：</strong> 因 $a$ 是 $D$ 的聚点且 $\delta := \min\{\delta_1, \delta_2\} > 0$，必存在 $x_0 \in D$ 满足 $0 < |x_0 - a| < \delta$。于是
            $$|L - M| \le |L - f(x_0)| + |f(x_0) - M| < \frac{2}{3}|L - M|,$$
            与 $|L - M| > 0$ 矛盾！故 $L = M$。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Definition 3.6, Theorem 3.7 & Example 3.8 (One-Sided Limits & Two-Sided Equivalence)",
          labelZh: "定义 3.6、定理 3.7 与例 3.8（左极限、右极限与双侧极限存在充要条件）",
          contentEn: String.raw`<p><strong>One-Sided Limits (Def. 3.6):</strong></p>
          <ul>
            <li><strong>Left-hand limit</strong> ($a$ an accumulation point of $D \cap (-\infty, a)$): $\lim_{x\to a^-} f(x) = L \iff \forall \varepsilon > 0\ \exists \delta > 0\ \forall x \in D : (a - \delta < x < a \implies |f(x) - L| < \varepsilon)$.</li>
            <li><strong>Right-hand limit</strong> ($a$ an accumulation point of $D \cap (a, \infty)$): $\lim_{x\to a^+} f(x) = L \iff \forall \varepsilon > 0\ \exists \delta > 0\ \forall x \in D : (a < x < a + \delta \implies |f(x) - L| < \varepsilon)$.</li>
          </ul>
          <p><strong>Theorem 3.7:</strong> If $a$ is an accumulation point of both $D \cap (-\infty, a)$ and $D \cap (a, \infty)$, then $\lim_{x\to a} f(x) = L$ <strong>if and only if</strong> $\lim_{x\to a^-} f(x) = L$ and $\lim_{x\to a^+} f(x) = L$.</p>
          <p><strong>Example 3.8 ($f(x) = |x|/x$ on $\mathbb{R} \setminus \{0\}$):</strong> For $x < 0$, $f(x) = -x/x = -1 \implies \lim_{x\to 0^-} f(x) = -1$; for $x > 0$, $f(x) = x/x = 1 \implies \lim_{x\to 0^+} f(x) = 1$. Since $-1 \neq 1$, $\lim_{x\to 0} \frac{|x|}{x}$ does not exist!</p>`,
          contentZh: String.raw`<p><strong>单侧极限定义（定义 3.6）：</strong></p>
          <ul>
            <li><strong>左极限 $\lim_{x\to a^-} f(x) = L$</strong>（$a$ 为 $D \cap (-\infty, a)$ 的聚点）：将 $0 < |x - a| < \delta$ 替换为 $a - \delta < x < a$（等价于 $0 < a - x < \delta$）。</li>
            <li><strong>右极限 $\lim_{x\to a^+} f(x) = L$</strong>（$a$ 为 $D \cap (a, \infty)$ 的聚点）：替换为 $a < x < a + \delta$（等价于 $0 < x - a < \delta$）。</li>
          </ul>
          <p><strong>定理 3.7（双侧极限存在充要条件）：</strong> 当 $a$ 同时为左右两侧的聚点时，$\lim_{x\to a} f(x) = L \iff \lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = L$。</p>
          <p><strong>例 3.8（符号函数 $\frac{|x|}{x}$ 在 $0$ 处）：</strong> 当 $x < 0$ 时恒等于 $-1$，故左极限为 $-1$；当 $x > 0$ 时恒等于 $1$，故右极限为 $1$。因 $-1 \neq 1$，由定理 3.7 知双侧极限 $\lim_{x\to 0}\frac{|x|}{x}$ 不存在！</p>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 3.7 (Two-Sided Limit Criterion):</strong></p>
          <ol>
            <li><strong>Step 1 (Forward direction $\implies$ — by restricting Definition 3.2):</strong> Suppose $\lim_{x\to a} f(x) = L$. Given $\varepsilon > 0$, choose $\delta > 0$ from Definition 3.2. Every $x \in D$ with $a - \delta < x < a$ (or $a < x < a + \delta$) satisfies $0 < |x - a| < \delta$, hence $|f(x) - L| < \varepsilon$. Thus both one-sided limits equal $L$.</li>
            <li><strong>Step 2 (Converse $\Longleftarrow$ — by setting $\delta = \min\{\delta_-, \delta_+\}$):</strong> Suppose $\lim_{x\to a^-} f(x) = L$ and $\lim_{x\to a^+} f(x) = L$. Given $\varepsilon > 0$, Definition 3.6 supplies $\delta_- > 0$ for the left-hand limit and $\delta_+ > 0$ for the right-hand limit. Set $\delta := \min\{\delta_-, \delta_+\} > 0$. For any $x \in D$ with $0 < |x - a| < \delta$, either $a - \delta_- \le a - \delta < x < a$ or $a < x < a + \delta \le a + \delta_+$; in either case $|f(x) - L| < \varepsilon$, proving $\lim_{x\to a} f(x) = L$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 3.7（双侧极限充要条件）证明：</strong></p>
          <ol>
            <li><strong>第一步（必要性 $\implies$ —— 依据定义 3.2 缩小范围）：</strong> 设 $\lim_{x\to a} f(x) = L$。任给 $\varepsilon > 0$，取定义 3.2 给出的 $\delta > 0$。凡满足 $a - \delta < x < a$（或 $a < x < a + \delta$）的 $x \in D$ 必满足 $0 < |x - a| < \delta$，故 $|f(x) - L| < \varepsilon$，即左右极限均等于 $L$。</li>
            <li><strong>第二步（充分性 $\Longleftarrow$ —— 取公共半径 $\delta = \min\{\delta_-, \delta_+\}$）：</strong> 设左右极限均等于 $L$。任给 $\varepsilon > 0$，由定义 3.6 分别存在 $\delta_- > 0$ 与 $\delta_+ > 0$ 控制左、右两侧误差。令 $\delta := \min\{\delta_-, \delta_+\} > 0$。对任意满足 $0 < |x - a| < \delta$ 的 $x \in D$，必有 $a - \delta_- \le a - \delta < x < a$ 或 $a < x < a + \delta \le a + \delta_+$，两种情形下均有 $|f(x) - L| < \varepsilon$，故 $\lim_{x\to a} f(x) = L$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "3.4",
      titleEn: "3.4–3.5 Limit Algebra, Polynomial/Rational Substitution & Removable 0/0 (L5)",
      titleZh: "3.4–3.5 函数极限四则运算、多项式/有理代值与 0/0 型因式消去 (L5)",
      intuition: {
        en: String.raw`<p><strong>Why Is Cancelling $(x - 1)$ in $\lim_{x\to 1}\frac{x^2 - 1}{x - 1}$ 100% Legal?</strong> In Chapter 1 (Example 1.34), we saw $\frac{x^2-1}{x-1}$ and $x + 1$ are <em>not</em> the same function because $x = 1$ is missing from the domain of the fraction. Yet inside $\lim_{x\to 1}$, Definition 3.2 explicitly restricts to $0 < |x - 1| < \delta$, i.e. <strong>$x \neq 1$</strong>! On that punctured set, $\frac{x^2 - 1}{x - 1} = x + 1$ is an exact identity, so their limits at $1$ MUST agree (Remark 3.15): $\lim_{x\to 1}\frac{x^2-1}{x-1} = \lim_{x\to 1}(x+1) = 2$!</p>`,
        zh: String.raw`<p><strong>衔接第 1 章与第 3 章的核心逻辑：为什么极限号里面可以放心约掉 $(x - 1)$？</strong> 第 1 章例 1.34 警告过 $\frac{x^2-1}{x-1}$ 与 $x + 1$ 定义域不同，不是同一个函数；但在极限 $\lim_{x\to 1}$ 中，定义 3.2 天生限定 $0 < |x - 1| < \delta$（即<strong>严格保证 $x \neq 1$</strong>）！在 $x \neq 1$ 的去心邻域上，$\frac{x^2-1}{x-1} \equiv x + 1$ 逐点恒等，因此根据<strong>注记 3.15（局部去心相等则极限必相等）</strong>，直接化为 $\lim_{x\to 1}(x+1) = 2$ 百分之百严谨合法！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Proposition 3.10, Theorem 3.11, Function Squeeze, Proposition 3.12 & Remark 3.15 (Toolkit & 0/0 Cancellation)",
          labelZh: "命题 3.10、定理 3.11、函数夹逼定理、命题 3.12 与注记 3.15（局部有界性、极限法则与直接代值边界）",
          contentEn: String.raw`<ul>
            <li><strong>Local Boundedness (Prop. 3.10):</strong> If $\lim_{x\to a} f(x) = L$, then $\exists \delta_0 > 0, B > 0$ such that $|f(x)| \le B$ whenever $x \in D$ and $0 < |x - a| < \delta_0$ (unlike sequences, a function limit only bounds $f$ <em>locally</em> near $a$, e.g. $1/x$ near $a = 1$ is locally bounded though unbounded on $(0, \infty)$!).</li>
            <li><strong>Algebra of Function Limits (Thm. 3.11):</strong> On common domain $D$, if $\lim_{x\to a} f(x) = L$ and $\lim_{x\to a} g(x) = M$, then $(f \pm g) \to L \pm M$, $(cf) \to cL$, $(fg) \to LM$, and if $M \neq 0$, then $g(x) \neq 0$ near $a$ and $(f/g) \to L/M$.</li>
            <li><strong>Squeeze Theorem for Function Limits (Analogue of Thm. 2.18; 2021–22 Q2(c)):</strong> If $g(x) \le f(x) \le h(x)$ whenever $x \in D$ and $0 < |x - a| < r$, and $\lim_{x\to a} g(x) = \lim_{x\to a} h(x) = L$, then $\lim_{x\to a} f(x) = L$.</li>
            <li><strong>Direct Substitution (Prop. 3.12):</strong> For any polynomial $p$, $\lim_{x\to a} p(x) = p(a)$; for any rational function $p(x)/q(x)$ with <strong>$q(a) \neq 0$</strong>, $\lim_{x\to a}\frac{p(x)}{q(x)} = \frac{p(a)}{q(a)}$.</li>
            <li><strong>Punctured Equality Principle (Remark 3.15 &amp; Ex. 3.14):</strong> If $f(x) = g(x)$ for all $x$ with $0 < |x - a| < r$, then $\lim_{x\to a} f(x) = \lim_{x\to a} g(x)$ (whenever either exists). When $p(a) = q(a) = 0$ ($0/0$ obstruction), factor and cancel $(x - a)$ on $x \neq a$ first!</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>局部有界性（命题 3.10）：</strong> 若 $\lim_{x\to a} f(x) = L$，则存在去心邻域 $0 < |x - a| < \delta_0$ 使得 $|f(x)| \le B$（注意只是<strong>局部有界</strong>而非全局有界，例如 $1/x$ 在 $a=1$ 处有极限 $1$，在 $(1/2, 3/2)$ 上有界，但在 $(0, \infty)$ 全局无界！）。</li>
            <li><strong>函数极限四则法则（定理 3.11）：</strong> 若 $\lim_{x\to a} f(x) = L,\ \lim_{x\to a} g(x) = M$，则和差、数乘、乘积极限等于极限的和差、数乘、乘积；当分母极限 <strong>$M \neq 0$</strong> 时，去心邻域内 $g(x) \neq 0$ 且 $\lim_{x\to a}\frac{f(x)}{g(x)} = \frac{L}{M}$。</li>
            <li><strong>函数极限夹逼定理（定理 2.18 的函数版；2021–22 真题 Q2(c)）：</strong> 若在去心邻域 $0 < |x - a| < r$（$x \in D$）内有 $g(x) \le f(x) \le h(x)$，且 $\lim_{x\to a} g(x) = \lim_{x\to a} h(x) = L$，则 $\lim_{x\to a} f(x) = L$。</li>
            <li><strong>多项式与有理函数直接代值（命题 3.12）：</strong> 多项式恒有 $\lim_{x\to a} p(x) = p(a)$；有理分式当且仅当 <strong>$q(a) \neq 0$</strong> 时可直接代入得 $\frac{p(a)}{q(a)}$。</li>
            <li><strong>去心局部相等原理（注记 3.15 与例 3.14）：</strong> 若在某个去心邻域 $0 < |x - a| < r$ 内 $f(x) = g(x)$，则两者在 $a$ 处同极限。遇到 $q(a) = 0$ 且 $p(a) = 0$ 的 $0/0$ 型代数障碍，先在 $x \neq a$ 下分解因式（或共轭有理化）消去零因子 $(x - a)$，再调用命题 3.12 代值！</li>
          </ul>`,
          proofEn: String.raw`<p><strong>1. Proof of Proposition 3.10 (Local Boundedness):</strong></p>
          <ol>
            <li><strong>Step 1 (Apply Definition 3.2 with $\varepsilon = 1$):</strong> Since $\lim_{x\to a} f(x) = L$, taking $\varepsilon = 1 > 0$ yields $\delta_0 > 0$ such that $|f(x) - L| < 1$ whenever $x \in D$ and $0 < |x - a| < \delta_0$.</li>
            <li><strong>Step 2 (Bound $|f(x)|$ — by Triangle Inequality, Prop. 1.17):</strong> For all such $x$, $|f(x)| = |(f(x) - L) + L| \le |f(x) - L| + |L| < 1 + |L| =: B$.</li>
          </ol>
          <p><strong>2. Proof of the Function-Limit Squeeze Theorem (2021–22 Q2(c) [6 marks]):</strong></p>
          <ol>
            <li><strong>Step 1 (Extract tolerances for outer functions — by Definition 3.2):</strong> Let $\varepsilon > 0$. Since $\lim_{x\to a} g(x) = L$ and $\lim_{x\to a} h(x) = L$, there exist $\delta_1 > 0$ and $\delta_2 > 0$ such that for $x \in D$, $0 < |x - a| < \delta_1 \implies L - \varepsilon < g(x) < L + \varepsilon$ and $0 < |x - a| < \delta_2 \implies L - \varepsilon < h(x) < L + \varepsilon$.</li>
            <li><strong>Step 2 (Take the minimum radius — 2021–22 Examiner Feedback highlight):</strong> Define $\delta := \min\{r, \delta_1, \delta_2\} > 0$ (<em>never $\max$! Taking $\min$ ensures ALL three conditions hold simultaneously</em>). Whenever $x \in D$ and $0 < |x - a| < \delta$, we have
            $$L - \varepsilon < g(x) \le f(x) \le h(x) < L + \varepsilon \implies |f(x) - L| < \varepsilon.$$
            Hence $\lim_{x\to a} f(x) = L$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>1. 命题 3.10（局部有界性）证明：</strong></p>
          <ol>
            <li><strong>第一步（在定义 3.2 中取固定 $\varepsilon = 1$）：</strong> 由 $\lim_{x\to a} f(x) = L$，存在 $\delta_0 > 0$，使满足 $0 < |x - a| < \delta_0$ 的一切 $x \in D$ 有 $|f(x) - L| < 1$。</li>
            <li><strong>第二步（用三角不等式封顶 —— 依据命题 1.17）：</strong> 对上述 $x$，有 $|f(x)| \le |f(x) - L| + |L| < 1 + |L| =: B$。</li>
          </ol>
          <p><strong>2. 函数极限夹逼定理证明（2021–22 真题 Q2(c), 6 分）：</strong></p>
          <ol>
            <li><strong>第一步（对左右两侧函数分别取邻域半径 —— 依据定义 3.2）：</strong> 任给 $\varepsilon > 0$。由 $\lim_{x\to a} g(x) = L$ 与 $\lim_{x\to a} h(x) = L$，分别存在 $\delta_1 > 0$ 与 $\delta_2 > 0$，使 $0 < |x - a| < \delta_1\ (x \in D) \implies L - \varepsilon < g(x) < L + \varepsilon$，且 $0 < |x - a| < \delta_2\ (x \in D) \implies L - \varepsilon < h(x) < L + \varepsilon$。</li>
            <li><strong>第二步（取最小半径交集 —— 2021–22 考官反馈易错点）：</strong> 令 $\delta := \min\{r, \delta_1, \delta_2\} > 0$（<em>切忌像数列 $N = \max$ 那样惯性错写成 $\max$！邻域半径必须取 $\min$ 才能使三条不等式同时生效</em>）。当 $x \in D$ 且 $0 < |x - a| < \delta$ 时，
            $$L - \varepsilon < g(x) \le f(x) \le h(x) < L + \varepsilon \implies |f(x) - L| < \varepsilon,$$
            故 $\lim_{x\to a} f(x) = L$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "3.6",
      titleEn: "3.6–3.10 Continuity, Sequential Criterion, EVT, Inverse Continuity & Discontinuities (L6)",
      titleZh: "3.6–3.10 连续性、序列判别法、初等/复合连续、最值与反函数定理及间断点 (L6)",
      intuition: {
        en: String.raw`<p><strong>Three Views of Continuity at $a \in D$ (L6 Slides 55–57):</strong></p>
        <ol>
          <li><strong>$\varepsilon$–$\delta$ View (Def. 3.17):</strong> Small input change $|x - a| < \delta$ guarantees small output change $|f(x) - f(a)| < \varepsilon$ (includes $x = a$ automatically since $|f(a)-f(a)| = 0 < \varepsilon$!).</li>
          <li><strong>Limit View at Accumulation Points (Prop. 3.18):</strong> Three checks must ALL pass: (i) $a \in D$, (ii) $\lim_{x\to a} f(x)$ exists, and (iii) $\lim_{x\to a} f(x) = f(a)$ ("you can swap $\lim$ and $f$").</li>
          <li><strong>Sequential View (Thm. 3.21):</strong> Every sequence $x_n \to a$ in $D$ produces $f(x_n) \to f(a)$—an efficient, direct tool to <em>disprove</em> continuity at a jump or oscillation!</li>
        </ol>`,
        zh: String.raw`<p><strong>理解连续性的“三位一体”视角（L6 第 55–57 页核心架构）：</strong></p>
        <ol>
          <li><strong>误差控制视角（定义 3.17 主定义）：</strong> 只要输入偏离 $|x - a| < \delta$（不再挖掉 $x = a$！），输出偏离就满足 $|f(x) - f(a)| < \varepsilon$。</li>
          <li><strong>聚点三要素视角（命题 3.18）：</strong> 在聚点 $a$ 处连续 $\iff$ ① $f(a)$ 有定义（$a \in D$）；② 双侧极限 $\lim_{x\to a} f(x)$ 存在；③ 极限值恰好等于函数值 $f(a)$！</li>
          <li><strong>序列桥梁视角（定理 3.21）：</strong> $D$ 中任意收敛列 $x_n \to a$ 都必须给出 $f(x_n) \to f(a)$——这也是<strong>证伪连续性</strong>的高效证伪工具（挑一列正负交替逼近 $a$ 的数列让 $f(x_n)$ 发散或异于 $f(a)$，即可简洁证毕）。</li>
        </ol>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 3.17, Proposition 3.18 & Theorem 3.21 (ε–δ Continuity & Sequential Characterisation)",
          labelZh: "定义 3.17、命题 3.18 与定理 3.21（连续性的 ε–δ 定义、聚点判别与海涅序列判别定理）",
          contentEn: String.raw`<p>Let $f : D \to \mathbb{R}$ and $a \in D$.</p>
          <ul>
            <li><strong>Continuity at $a \in D$ (Def. 3.17):</strong> $f$ is <strong>continuous at $a$</strong> if $\forall \varepsilon > 0\ \exists \delta > 0\ \forall x \in D : \big(|x - a| < \delta \implies |f(x) - f(a)| < \varepsilon\big)$. $f$ is <strong>continuous on $D$</strong> if it is continuous at every $a \in D$.</li>
            <li><strong>Accumulation-Point Equivalence (Prop. 3.18):</strong> If $a \in D$ is an accumulation point of $D$, then $f$ is continuous at $a \iff \lim_{x\to a} f(x) = f(a)$. <em>(Note: If $a \in D$ is an isolated point of $D$, Def. 3.17 is automatically satisfied!)</em></li>
            <li><strong>Sequential Characterisation (Theorem 3.21):</strong> $f : D \to \mathbb{R}$ is continuous at $a \in D \iff$ for every sequence $(x_n)$ in $D$ with $x_n \to a$, we have $f(x_n) \to f(a)$.</li>
          </ul>`,
          contentZh: String.raw`<p>设 $f : D \to \mathbb{R}$ 且 <strong>$a \in D$</strong>（不在定义域内的点不谈“在该点连续”）：</p>
          <ul>
            <li><strong>单点与区间连续（定义 3.17）：</strong> 若 $\forall \varepsilon > 0\ \exists \delta > 0\ \forall x \in D : \big(|x - a| < \delta \implies |f(x) - f(a)| < \varepsilon\big)$，称 $f$ 在 $a$ 处连续；在 $D$ 的每一点都连续则称 $f$ 在 $D$ 上连续。</li>
            <li><strong>聚点极限等价性（命题 3.18）：</strong> 当 $a \in D$ 是 $D$ 的聚点时，$f$ 在 $a$ 处连续 $\iff \lim_{x\to a} f(x) = f(a)$。（注：若 $a \in D$ 是孤立点，存在 $\delta$ 使 $D \cap (a-\delta, a+\delta) = \{a\}$，由定义 3.17 自动连续。）</li>
            <li><strong>序列判别定理（定理 3.21）：</strong> $f$ 在 $a \in D$ 处连续 $\iff$ 对 $D$ 中任意满足 $x_n \to a$ 的数列 $(x_n)$，均有 $f(x_n) \to f(a)$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Forward Direction of Theorem 3.21 (L6 Slide 58):</strong></p>
          <ol>
            <li><strong>Step 1 (Turn $\varepsilon$ into input radius $\delta$ — by Definition 3.17):</strong> Assume $f$ is continuous at $a \in D$, let $(x_n)$ be any sequence in $D$ with $x_n \to a$, and let $\varepsilon > 0$. By Definition 3.17, choose $\delta > 0$ such that $\forall x \in D,\ |x - a| < \delta \implies |f(x) - f(a)| < \varepsilon$.</li>
            <li><strong>Step 2 (Turn $\delta$ into index threshold $N$ — by Definition 2.2):</strong> Since $x_n \to a$ and $\delta > 0$, Definition 2.2 yields $N \in \mathbb{N}$ such that $|x_n - a| < \delta$ for all $n \ge N$.</li>
            <li><strong>Step 3 (Chain both implications):</strong> Because each $x_n \in D$, for every $n \ge N$ we have $|x_n - a| < \delta \implies |f(x_n) - f(a)| < \varepsilon$, proving $f(x_n) \to f(a)$. $\square$</li>
          </ol>
          <p><em>(The converse proof by contradiction is Guided Exercise 3.22 below!)</em></p>`,
          proofZh: String.raw`<p><strong>定理 3.21 正向证明（L6 Slide 58 串联 $\varepsilon$–$\delta$ 与 $\varepsilon$–$N$）：</strong></p>
          <ol>
            <li><strong>第一步（由函数连续把 $\varepsilon$ 转化为输入半径 $\delta$ —— 依据定义 3.17）：</strong> 设 $f$ 在 $a \in D$ 处连续，任取 $D$ 中数列 $x_n \to a$。对任意 $\varepsilon > 0$，存在 $\delta > 0$ 使 $x \in D$ 且 $|x - a| < \delta \implies |f(x) - f(a)| < \varepsilon$。</li>
            <li><strong>第二步（由数列收敛把 $\delta$ 转化为下标阈值 $N$ —— 依据定义 2.2）：</strong> 将正数 $\delta > 0$ 充当 $x_n \to a$ 的误差半径，存在 $N \in \mathbb{N}$ 使一切 $n \ge N$ 满足 $|x_n - a| < \delta$。</li>
            <li><strong>第三步（串联两步得证）：</strong> 因每个 $x_n \in D$，故当 $n \ge N$ 时恒有 $|f(x_n) - f(a)| < \varepsilon$，即 $f(x_n) \to f(a)$。 $\square$</li>
          </ol>
          <p><em>（反向证明即为 Seminar 2 核心导引题 Exercise 3.22，见本章“讲义习题”！）</em></p>`
        },
        {
          type: "theorem",
          labelEn: "Theorems 3.23–3.27 & Remarks 3.32–3.33 (Building Continuous Functions, EVT, Inverses & Discontinuities)",
          labelZh: "定理 3.23–3.27 与注记 3.32–3.33（连续函数运算、最值定理、反函数连续定理与间断点分类）",
          contentEn: String.raw`<ul>
            <li><strong>Algebra &amp; Composition (Thms. 3.23–3.24):</strong> If $f, g : D \to \mathbb{R}$ are continuous at $a \in D$, so are $f \pm g$, $cf$, $fg$, and $f/g$ (when $g(a) \neq 0$). If $f : D \to E$ is continuous at $a$ and $g : E \to \mathbb{R}$ is continuous at $f(a)$, then $g \circ f$ is continuous at $a$.</li>
            <li><strong>Elementary Families (Thm. 3.25):</strong> Polynomials, rational functions (away from denominator zeros), power and root functions (where defined), the absolute-value function $|x|$ ($||x|-|a|| \le |x-a|$, take $\delta = \varepsilon$), $\exp$, $\log$, $\sin, \cos, \tan$, and $\arcsin, \arccos, \arctan$ are continuous on their natural domains (e.g. Ex. 3.29: $\lim_{x\to 2}\log(1+x^2) = \log(1+2^2) = \log 5$).</li>
            <li><strong>Extreme Value Theorem (Thm. 3.26):</strong> If $f : [a, b] \to \mathbb{R}$ is continuous on a closed bounded interval $[a, b]$ ($a < b$, or $a \le b$), then $f$ is bounded and attains both a global maximum ($\exists d \in [a,b]$) and a global minimum ($\exists c \in [a,b]$).</li>
            <li><strong>Inverse Continuity (Thm. 3.27):</strong> If $I \subseteq \mathbb{R}$ is an interval and $f : I \to \mathbb{R}$ is continuous and strictly monotone, then $J = f(I)$ is an interval, $f : I \to J$ is a bijection, and $f^{-1} : J \to I$ is continuous and strictly monotone (justifying continuity of $\log, \arcsin, \arccos, \arctan$).</li>
            <li><strong>Discontinuities &amp; Restricted-Domain Continuity (Sec. 3.10 &amp; Remarks 3.32–3.33):</strong>
              <ul>
                <li><em>Removable</em> (Ex. 3.30): $\lim_{x\to a} f(x) = L \in \mathbb{R}$ exists, but $f(a) \neq L$ (redefining $f(a) := L$ repairs continuity).</li>
                <li><em>Jump</em> (Ex. 3.31): $\lim_{x\to a^-} f(x) \neq \lim_{x\to a^+} f(x)$ both exist and are finite (cannot be repaired by changing $f(a)$ alone!).</li>
                <li><em>Continuity on a Restricted Domain (Remark 3.33, Notes p. 40):</em> Continuity is always relative to the stated domain $D$. At an endpoint of a restricted domain—for example, $f : [0, \infty) \to \mathbb{R}$ at $0$—continuity is tested using only domain points $x \ge 0$ on the available side; likewise, $x \mapsto 1/x$ IS continuous on its natural domain $\mathbb{R} \setminus \{0\}$ ($0$ is an infinite discontinuity only if extended to $\mathbb{R}$).</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>四则与复合连续性（定理 3.23–3.24）：</strong> 连续函数的和差积商（分母非零）仍连续；复合函数 $g \circ f$ 连续性采用经典的 <strong>$\varepsilon$–$\eta$–$\delta$ 接力证明</strong>。</li>
            <li><strong>初等函数连续性（定理 3.25）：</strong> 多项式、有理分式（分母非零处）、幂与根式（有定义处）、绝对值函数 $|x|$（由反向三角不等式 $||x|-|a|| \le |x-a|$ 取 $\delta = \varepsilon$ 即证）、指对数及三角/反三角函数在其自然定义域上处处连续（例 3.29：因 $1+x^2 > 0$，$\log(1+x^2)$ 在 $\mathbb{R}$ 处处连续，故 $\lim_{x\to 2}\log(1+x^2) = \log 5$）。</li>
            <li><strong>闭区间最值定理（EVT，定理 3.26）：</strong> 有界闭区间 $[a, b]$ 上的连续函数 $f$ 必有界，且必在 $[a, b]$ 内存在点 $c, d \in [a, b]$ 取到全局最小值 $f(c)$ 与全局最大值 $f(d)$！<em>（两大反例：在开区间 $(0,1)$ 上 $f(x)=x$ 有界但取不到最值；在半开区间 $(0,1]$ 上 $f(x)=1/x$ 连续但无上界！）</em></li>
            <li><strong>反函数连续定理（定理 3.27）：</strong> 区间 $I$ 上连续且严格单调的函数 $f$，其像集 $J = f(I)$ 仍是区间，$f : I \to J$ 为双射，且反函数 $f^{-1} : J \to I$ 在 $J$ 上<strong>连续且严格单调</strong>（一次性奠定 $\sqrt[n]{x}, \log x, \arcsin x, \arccos x, \arctan x$ 的连续性）。</li>
            <li><strong>间断点分类与限制定义域连续性（3.10 节与注记 3.32–3.33）：</strong> ① <strong>可去间断点</strong>（例 3.30）：双侧有限极限 $L$ 存在但 $\neq f(a)$，重定义单点 $f(a) := L$ 即可修复；② <strong>跳跃间断点</strong>（例 3.31：阶跃函数 $j(x)=0\ (x<0),\ 1\ (x\ge 0)$）：左右极限均存在有限但不相等，仅改单点无法消除（例 3.31 序列证伪：取 $x_n = \frac{(-1)^n}{n+1} \to 0$，则 $j(x_{2k}) = 1$ 而 $j(x_{2k+1}) = 0$，$(j(x_n))$ 发散 $\not\to j(0)=1$！）；③ <strong>注记 3.33（限制定义域与端点连续性，讲义 p. 40）：</strong> 连续性永远相对于所声明的定义域 $D$ 检验！例如对 $f : [0, \infty) \to \mathbb{R}$，在端点 $0$ 处的连续性仅使用定义域内可用一侧的 $x \ge 0$ 检验；同理 $1/x$ 在其自身自然定义域 $\mathbb{R}\setminus\{0\}$ 上<strong>处处连续</strong>（只有人为补充 $f(0)=c$ 扩充到 $\mathbb{R}$ 上时，$x=0$ 才是无穷间断点）。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>1. Proof of Theorem 3.24 (Continuity of $g \circ f$ via $\varepsilon$–$\eta$–$\delta$):</strong></p>
          <ol>
            <li><strong>Step 1 (Outer continuity at $f(a)$ — by Definition 3.17):</strong> Let $\varepsilon > 0$. Since $g : E \to \mathbb{R}$ is continuous at $f(a) \in E$, there exists $\eta > 0$ such that $\forall y \in E,\ |y - f(a)| < \eta \implies |g(y) - g(f(a))| < \varepsilon$.</li>
            <li><strong>Step 2 (Inner continuity at $a$ — by Definition 3.17 with tolerance $\eta$):</strong> Since $f : D \to E$ is continuous at $a \in D$, there exists $\delta > 0$ such that $\forall x \in D,\ |x - a| < \delta \implies |f(x) - f(a)| < \eta$.</li>
            <li><strong>Step 3 (Compose the implications):</strong> For any $x \in D$ with $|x - a| < \delta$, setting $y = f(x) \in E$ gives $|f(x) - f(a)| < \eta \implies |g(f(x)) - g(f(a))| < \varepsilon$, so $g \circ f$ is continuous at $a$.</li>
          </ol>
          <p><strong>2. Proof of Theorem 3.26 (Extreme Value Theorem — [Legacy 2018–26 J1RAC Exam Enrichment: 2018–19 Q1(b)(ii) [4 marks]; Stated Without Proof in 2026–27 Notes p. 38 / PDF p. 44]):</strong></p>
          <ol>
            <li><strong>Step 1 (Existence of finite supremum — by Boundedness Lemma &amp; Completeness of $\mathbb{R}$):</strong> Let $f : [a, b] \to \mathbb{R}$ be continuous. Using the standard compactness/boundedness lemma that a continuous function on $[a, b]$ is bounded <em>(in 2018–19 Q1(b)(ii), supplied by assuming a uniformly continuous function on a bounded domain is bounded, while uniform continuity of $f : [a,b] \to \mathbb{R}$ was proved separately via Bolzano–Weierstrass in 2020–21 Q1(b) [8 marks])</em>, the non-empty image $f([a, b]) \subseteq \mathbb{R}$ is bounded above, so by the Least Upper Bound Property (Sec. 1.4) $M := \sup_{x\in[a,b]} f(x) \in \mathbb{R}$ exists.</li>
            <li><strong>Step 2 (Construct auxiliary reciprocal function — by contradiction &amp; Theorem 3.23):</strong> Suppose for contradiction that $f$ never attains $M$, so $M - f(x) > 0$ for every $x \in [a, b]$. By Theorem 3.23 (difference and quotient of continuous functions with non-zero denominator), $g(x) := \frac{1}{M - f(x)}$ is continuous on $[a, b]$, hence bounded above on $[a, b]$: there exists $K > 0$ such that $\frac{1}{M - f(x)} \le K$ for all $x \in [a, b]$.</li>
            <li><strong>Step 3 (Contradict least upper bound — by Definition 1.11):</strong> Rearranging $\frac{1}{M - f(x)} \le K$ (with $M - f(x) > 0$ and $K > 0$) gives $f(x) \le M - \frac{1}{K}$ for all $x \in [a, b]$. Thus $M - \frac{1}{K} < M$ is an upper bound for $f([a, b])$, contradicting $M = \sup f([a, b])$! Therefore $\exists d \in [a, b]$ with $f(d) = M$ (applying the same result to $-f$ gives $c \in [a, b]$ attaining $\inf f$). $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>1. 定理 3.24（复合函数连续性的 $\varepsilon$–$\eta$–$\delta$ 三步证明）：</strong></p>
          <ol>
            <li><strong>第一步（对外层 $g$ 在 $f(a)$ 处取中间容差 $\eta$ —— 依据定义 3.17）：</strong> 任给 $\varepsilon > 0$。因 $g : E \to \mathbb{R}$ 在 $f(a)$ 处连续，存在 $\eta > 0$ 使 $\forall y \in E,\ |y - f(a)| < \eta \implies |g(y) - g(f(a))| < \varepsilon$。</li>
            <li><strong>第二步（对内层 $f$ 在 $a$ 处取输入容差 $\delta$ —— 依据定义 3.17）：</strong> 以 $\eta > 0$ 为目标精度，因 $f : D \to E$ 在 $a$ 处连续，存在 $\delta > 0$ 使 $\forall x \in D,\ |x - a| < \delta \implies |f(x) - f(a)| < \eta$。</li>
            <li><strong>第三步（接力串联）：</strong> 对任意满足 $|x - a| < \delta$ 的 $x \in D$，令 $y = f(x) \in E$ 即得 $|g(f(x)) - g(f(a))| < \varepsilon$，故 $g \circ f$ 在 $a$ 处连续。</li>
          </ol>
          <p><strong>2. 定理 3.26（闭区间最值定理 EVT ——【2018–26 旧卷拓展证明：2018–19 真题 Q1(b)(ii) [4 分]；2026–27 现行讲义 p. 38 / PDF p. 44 仅陈述定理不要求证明】）：</strong></p>
          <ol>
            <li><strong>第一步（由有界性引理与实数完备性取上确界 —— 依据 1.4 节最小上界性质）：</strong> 设 $f : [a, b] \to \mathbb{R}$ 连续。利用有界闭区间上连续函数必有界的标准紧性引理<em>（在 2018–19 Q1(b)(ii) [4 分] 中，原卷直接给出提示“有界域上一致连续函数必有界”，而 $[a,b]$ 上连续必一致连续则见 2020–21 Q1(b) [8 分] 的列紧性证明）</em>，非空值域 $f([a,b])$ 有上界，故由实数完备性存在上确界 $M := \sup_{x\in[a,b]} f(x) \in \mathbb{R}$。</li>
            <li><strong>第二步（反证假设并构造倒数辅助函数 —— 依据定理 3.23）：</strong> 反证假设对一切 $x \in [a, b]$ 均有 $f(x) < M$，即分母 $M - f(x) > 0$ 处处非零。由连续函数四则运算法则（定理 3.23），辅助函数 $g(x) := \frac{1}{M - f(x)}$ 在闭区间 $[a, b]$ 上连续，从而在 $[a, b]$ 上必有正上界 $K > 0$，即对一切 $x \in [a, b]$ 有 $\frac{1}{M - f(x)} \le K$。</li>
            <li><strong>第三步（导出更小上界产生矛盾 —— 依据上确界定义 1.11）：</strong> 因 $M - f(x) > 0$ 且 $K > 0$，变形得对一切 $x \in [a, b]$ 恒有 $f(x) \le M - \frac{1}{K}$。这意味着严格小于 $M$ 的实数 $M - \frac{1}{K}$ 也是 $f([a,b])$ 的上界，与 $M$ 是<strong>最小上界</strong>矛盾！故必存在 $d \in [a, b]$ 使 $f(d) = M$（对 $-f$ 同理证得最小值点 $c \in [a,b]$）。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "3.11",
      titleEn: "3.11 Limits at Infinity, Infinite Limits & Passing Limits Through Continuous Functions (L5–L6)",
      titleZh: "3.11 无穷远极限、无穷大极限与连续函数穿极限原理 (L5–L6)",
      intuition: {
        en: String.raw`<p><strong>One Dictionary Covers All Four Limit Flavours:</strong></p>
        <ul>
          <li>Input approaches finite $a$ $\longleftrightarrow$ $0 < |x - a| < \delta$; Input $\to +\infty$ $\longleftrightarrow$ $x > R$ (for $-\infty$: $x < R$).</li>
          <li>Output approaches finite $L$ $\longleftrightarrow$ $|f(x) - L| < \varepsilon$; Output $\to +\infty$ $\longleftrightarrow$ $f(x) > M$ (for $-\infty$: $f(x) < M$).</li>
        </ul>
        <p>And whenever $\lim u(x) = L \in \mathbb{R}$ is finite and $g$ is continuous at $L$, Proposition 3.39 lets you pull $g$ outside: $\lim g(u(x)) = g\big(\lim u(x)\big) = g(L)$!</p>`,
        zh: String.raw`<p><strong>一张对照表统摄全部极限语言：</strong></p>
        <ul>
          <li><strong>自变量侧：</strong> $x \to a$ 用去心距离 $0 < |x - a| < \delta$；$x \to +\infty$ 用右半射线 $x > R$；$x \to -\infty$ 用左半射线 $x < R$（存在实数阈值 $R \in \mathbb{R}$）。</li>
          <li><strong>函数值侧：</strong> $\to L \in \mathbb{R}$ 用误差带 $|f(x) - L| < \varepsilon$；$\to +\infty$ 用高阈值 $f(x) > M$；$\to -\infty$ 用低阈值 $f(x) < M$。</li>
        </ul>
        <p>只要内层极限 $\lim u(x) = L \in \mathbb{R}$ 存在且有限，外层函数 $g$ 在点 $L$ 处连续，<strong>命题 3.39</strong> 就允许把极限符号直接穿进 $g$ 内部：$\lim g(u(x)) = g(\lim u(x)) = g(L)$（如 $\lim_{x\to\infty} e^{-1/x} = e^0 = 1$）！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 3.35–3.36, Standard Asymptotics & Proposition 3.39 (Limits Involving ±∞)",
          labelZh: "定义 3.35–3.36、基本初等渐近极限与命题 3.39（含 ±∞ 的极限与连续穿极限）",
          contentEn: String.raw`<ul>
            <li><strong>Limits at $\pm\infty$ (Def. 3.35, Notes pp. 40–41):</strong> On a domain unbounded above, $\lim_{x\to\infty} f(x) = L \iff \forall \varepsilon > 0\ \exists R \in \mathbb{R}\ \forall x \in D : (x > R \implies |f(x) - L| < \varepsilon)$; if $D$ is not bounded below, $\lim_{x\to -\infty} f(x) = L$ replaces $x > R$ with $x < R$. E.g. $\lim_{x\to\infty} \frac{1}{x} = 0$ via $R = 1/\varepsilon$.</li>
            <li><strong>Infinite Limits (Def. 3.36):</strong> $\lim_{x\to a} f(x) = +\infty \iff \forall M \in \mathbb{R}\ \exists \delta > 0\ \forall x \in D : (0 < |x - a| < \delta \implies f(x) > M)$ (similarly for $-\infty$ and one-sided limits). E.g. $\lim_{x\to 0} \frac{1}{x^2} = +\infty$ (pick $\delta = \frac{1}{\sqrt{\max\{1,M\}}}$), while $\lim_{x\to 0^+} \frac{1}{x} = +\infty$ and $\lim_{x\to 0^-} \frac{1}{x} = -\infty$.</li>
            <li><strong>Standard Elementary Limits (L6 Slide 61 &amp; Notes pp. 41–42):</strong>
              $$\lim_{x\to\infty} e^x = +\infty,\quad \lim_{x\to-\infty} e^x = 0,\quad \lim_{x\to\infty} \log x = +\infty,\quad \lim_{x\to 0^+} \log x = -\infty,\quad \lim_{x\to\infty} x^p = +\infty,\quad \lim_{x\to\infty} x^{-p} = 0\ (p > 0).$$</li>
            <li><strong>Limits Through a Continuous Function (Prop. 3.39):</strong> If $\lim_{\square} u(x) = L \in \mathbb{R}$ (where $\square$ is $x \to a$, $a^\pm$, or $\pm\infty$) and $g$ is continuous at $L$ (with $u(x) \in \operatorname{dom}(g)$), then $\lim_{\square} g(u(x)) = g(L)$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>无穷远处的有限极限（定义 3.35，讲义 pp. 40–41）：</strong> 当定义域无上界时，$\lim_{x\to\infty} f(x) = L \iff \forall \varepsilon > 0\ \exists R \in \mathbb{R}\ \forall x \in D : (x > R \implies |f(x) - L| < \varepsilon)$；当定义域无下界时，$\lim_{x\to-\infty} f(x) = L$ 只需将条件 $x > R$ 替换为 $x < R$。例如取 $R = 1/\varepsilon$ 立证 $\lim_{x\to\infty} \frac{1}{x} = 0$。</li>
            <li><strong>无穷大极限（定义 3.36）：</strong> $\lim_{x\to a} f(x) = +\infty \iff \forall M \in \mathbb{R}\ \exists \delta > 0\ \forall x \in D : (0 < |x - a| < \delta \implies f(x) > M)$。例如对 $\frac{1}{x^2}$ 取 $\delta = \frac{1}{\sqrt{\max\{1, M\}}}$ 得 $\lim_{x\to 0}\frac{1}{x^2} = +\infty$；而 $\frac{1}{x}$ 在 $0$ 处右极限为 $+\infty$、左极限为 $-\infty$，双侧不趋于同一符号无穷。</li>
            <li><strong>六大必记初等渐近极限（L6 Slide 61 &amp; Notes pp. 41–42）：</strong>
              $$\lim_{x\to\infty} e^x = +\infty,\quad \lim_{x\to-\infty} e^x = 0,\quad \lim_{x\to\infty} \log x = +\infty,\quad \lim_{x\to 0^+} \log x = -\infty,\quad \lim_{x\to\infty} x^p = +\infty,\quad \lim_{x\to\infty} x^{-p} = 0\ (p > 0).$$</li>
            <li><strong>连续函数穿极限原理（命题 3.39）：</strong> 若 $\lim u(x) = L \in \mathbb{R}$（无论 $x \to a, a^\pm$ 还是 $\pm\infty$），且外层函数 $g$ 在有限实数点 $L$ 处连续，则 $\lim g(u(x)) = g(L)$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Proposition 3.39 (Limits Through a Continuous Function, for $x \to \infty$):</strong></p>
          <ol>
            <li><strong>Step 1 (Outer continuity at $L \in E$ — by Definition 3.17):</strong> Let $\varepsilon > 0$. Since $g : E \to \mathbb{R}$ is continuous at $L$, choose $\eta > 0$ such that $\forall y \in E,\ |y - L| < \eta \implies |g(y) - g(L)| < \varepsilon$.</li>
            <li><strong>Step 2 (Inner limit as $x \to \infty$ — by Definition 3.35 with tolerance $\eta$):</strong> Since $\lim_{x\to\infty} u(x) = L$, choose $R \in \mathbb{R}$ such that $\forall x \in D,\ x > R \implies |u(x) - L| < \eta$.</li>
            <li><strong>Step 3 (Combine for $x > R$):</strong> Whenever $x \in D$ and $x > R$, setting $y = u(x) \in E$ yields $|g(u(x)) - g(L)| < \varepsilon$, so $\lim_{x\to\infty} g(u(x)) = g(L)$ (the cases $x \to -\infty$, $x \to a$, and $x \to a^\pm$ are identical, replacing $x > R$ by $x < R$, $0 < |x - a| < \delta$, or one-sided intervals). $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 3.39（连续函数穿极限原理，以 $x \to \infty$ 为例）证明：</strong></p>
          <ol>
            <li><strong>第一步（由外层 $g$ 在 $L$ 处连续取 $\eta > 0$ —— 依据定义 3.17）：</strong> 任给 $\varepsilon > 0$。因 $g : E \to \mathbb{R}$ 在 $L \in E$ 处连续，存在 $\eta > 0$ 使 $\forall y \in E,\ |y - L| < \eta \implies |g(y) - g(L)| < \varepsilon$。</li>
            <li><strong>第二步（由内层极限 $\lim_{x\to\infty} u(x) = L$ 取阈值 $R$ —— 依据定义 3.35）：</strong> 以 $\eta > 0$ 为精度，存在 $R \in \mathbb{R}$ 使 $\forall x \in D,\ x > R \implies |u(x) - L| < \eta$。</li>
            <li><strong>第三步（复合代入得证）：</strong> 对一切满足 $x > R$ 的 $x \in D$，因 $u(x) \in E$（注意即使 $u(x) = L$ 也有 $|L - L| = 0 < \eta$！），代入第一步立得 $|g(u(x)) - g(L)| < \varepsilon$，故 $\lim_{x\to\infty} g(u(x)) = g(L)$（$x \to -\infty, a, a^\pm$ 情形仅需将 $x > R$ 替换为 $x < R$、$0 < |x - a| < \delta$ 或单侧邻域，证明完全相同）。 $\square$</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-3-9",
      sourceEn: "Lecture Notes Exercise 3.9 (p. 31 / PDF p. 37; Week 1 Seminar 2 — Alongside it)",
      sourceZh: "讲义习题 3.9（p. 31 / PDF p. 37；Week 1 Seminar 2 并行辨析题 Alongside it：左右极限相等与单点函数值辨析）",
      questionEn: String.raw`<p>Decide whether the following statement is true: if $\lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = L$, then $f(a) = L$. Prove the statement or give a counterexample. State the additional condition that would make the conclusion valid.</p>`,
      questionZh: String.raw`<p>判断下列命题是否为真：若 $\lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = L$，则 $f(a) = L$。若为真请给出证明，若为假请举出反例，并指出补充什么条件即可使该结论成立。</p>`,
      solutionEn: String.raw`<p><strong>Decision: The statement is FALSE.</strong> By Definition 3.6 (and Theorem 3.7), $\lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = L$ is equivalent to the punctured two-sided limit $\lim_{x\to a} f(x) = L$, which only inspects inputs $x \neq a$ ($0 < |x - a| < \delta$). In fact, $f(a)$ need not equal $L$ and need not even be defined!</p>
      <p><strong>Concrete Counterexample:</strong> Define $f : \mathbb{R} \to \mathbb{R}$ by $f(x) = 0$ for $x \neq 0$ and $f(0) = 1$. Then $\lim_{x\to 0^-} f(x) = \lim_{x\to 0^+} f(x) = 0$, yet $f(0) = 1 \neq 0$.</p>
      <p><strong>Additional Condition Needed:</strong> Requiring $a \in D$ and that $f$ is <strong>continuous at $a$</strong> (Definition 3.17) makes Proposition 3.18 apply, giving $f(a) = \lim_{x\to a} f(x) = L$.</p>`,
      solutionZh: String.raw`<p><strong>判定结论：该命题为假（False）！</strong> 左右极限只考察 $a - \delta < x < a$ 与 $a < x < a + \delta$（合起来即去心邻域 $0 < |x - a| < \delta$），全程严格排除了 $x = a$ 本身！因此左右极限相等只能推出双侧去心极限 $\lim_{x\to a} f(x) = L$，甚至连 $a$ 是否属于定义域都无法保证。</p>
      <p><strong>具体反例：</strong> 定义 $f : \mathbb{R} \to \mathbb{R}$ 为 $x \neq 0$ 时 $f(x) = 0$，而 $f(0) = 1$。显然 $\lim_{x\to 0^-} f(x) = \lim_{x\to 0^+} f(x) = 0$，但 $f(0) = 1 \neq 0$。</p>
      <p><strong>需补充的条件：</strong> 补充“$a \in D$ 且 <strong>$f$ 在点 $a$ 处连续</strong>（定义 3.17）”，由命题 3.18 立得 $f(a) = \lim_{x\to a} f(x) = L$。</p>`,
      keyPointEn: String.raw`Remember L6 Slide 56's "Three Checks": Punctured limit $= L$ covers checks (1)–(2) only when combined with $a \in D$, and continuity supplies check (3): $f(a) = L$!`,
      keyPointZh: String.raw`一句话记住 L6 Slide 56：去心极限管“四周趋势”，函数值管“中心单点”，唯有<strong>连续性</strong>负责把两者缝合相等！`
    },
    {
      id: "mfc-lec-3-16",
      sourceEn: "Lecture Notes Exercise 3.16 (p. 34 / PDF p. 40; Week 1 Seminar 2 — Continue [Parts 1–3] & Reserve [Part 4])",
      sourceZh: "讲义习题 3.16（p. 34 / PDF p. 40；Week 1 Seminar 2 核心题 Continue [第 1–3 问] 与备选题 Reserve [第 4 问]）",
      questionEn: String.raw`<p>1. Prove directly from Definition 3.2 that $\lim_{x\to -1}(2x - 5) = -7$.<br/>
      2. Evaluate $\lim_{x\to 3}\frac{x^2 - 9}{x - 3}$, justifying why cancelling $x - 3$ is valid.<br/>
      3. Let $h(x) = 0$ for $x < 2$ and $h(x) = 1$ for $x > 2$. Find the two one-sided limits at $2$ and decide whether the two-sided limit exists.<br/>
      4. Prove directly from Definition 3.6 (one-sided $\varepsilon$–$\delta$) that $\lim_{x\to 2^-} \frac{1}{1 - x} = -1$.</p>`,
      questionZh: String.raw`<p>1. 直接从 $\varepsilon$–$\delta$ 定义（定义 3.2）证明 $\lim_{x\to -1}(2x - 5) = -7$。<br/>
      2. 求 $\lim_{x\to 3}\frac{x^2 - 9}{x - 3}$，并严格说明约去 $x - 3$ 的合法性。<br/>
      3. 设当 $x < 2$ 时 $h(x) = 0$，当 $x > 2$ 时 $h(x) = 1$。求 $h$ 在 $2$ 处的两个单侧极限，并判断双侧极限 $\lim_{x\to 2} h(x)$ 是否存在。<br/>
      4. 直接从单侧极限定义 3.6 出发，用 $\varepsilon$–$\delta$ 语言严格证明 $\lim_{x\to 2^-} \frac{1}{1 - x} = -1$。</p>`,
      solutionEn: String.raw`<p><strong>1.</strong> Let $\varepsilon > 0$ and set $\delta = \frac{\varepsilon}{2} > 0$. Whenever $0 < |x - (-1)| = |x + 1| < \delta$, we have $|(2x - 5) - (-7)| = |2x + 2| = 2|x + 1| < 2\delta = \varepsilon$. Thus $\lim_{x\to -1}(2x - 5) = -7$.</p>
      <p><strong>2.</strong> For every $x \neq 3$ (which holds on any punctured neighbourhood $0 < |x - 3| < \delta$), $x - 3 \neq 0$, so $\frac{x^2 - 9}{x - 3} = \frac{(x - 3)(x + 3)}{x - 3} = x + 3$. By Remark 3.15 and Proposition 3.12, $\lim_{x\to 3}\frac{x^2 - 9}{x - 3} = \lim_{x\to 3}(x + 3) = 3 + 3 = 6$.</p>
      <p><strong>3.</strong> On $(-\infty, 2)$, $h(x) = 0$, so $\lim_{x\to 2^-} h(x) = 0$. On $(2, \infty)$, $h(x) = 1$, so $\lim_{x\to 2^+} h(x) = 1$. Since $\lim_{x\to 2^-} h(x) = 0 \neq 1 = \lim_{x\to 2^+} h(x)$, Theorem 3.7 implies that the two-sided limit $\lim_{x\to 2} h(x)$ <strong>does not exist</strong>.<br/>
      <em>(Extended Comparison: If instead $\tilde{h}(x) = x^2$ for $x < 2$, $\tilde{h}(2) = 10$, and $\tilde{h}(x) = 6 - x$ for $x > 2$, then $\lim_{x\to 2^-} \tilde{h}(x) = 4 = \lim_{x\to 2^+} \tilde{h}(x)$, so $\lim_{x\to 2} \tilde{h}(x) = 4$ DOES exist despite $\tilde{h}(2) = 10 \neq 4$—yielding a removable discontinuity in Section 3.10 rather than a jump.)</em></p>
      <p><strong>4. One-sided $\varepsilon$–$\delta$ proof with pole guard:</strong> Notice $1 - x = 0$ at $x = 1$, which is at distance $1$ to the left of $2$! First simplify: $\left|\frac{1}{1 - x} - (-1)\right| = \left|\frac{2 - x}{1 - x}\right|$. If we restrict $2 - \delta < x < 2$ with $\delta \le \frac{1}{2}$, then $\frac{3}{2} < x < 2$, so $1 - x < -\frac{1}{2}$, hence $|1 - x| = x - 1 > \frac{1}{2}$ and $\frac{1}{|1 - x|} < 2$! Let $\varepsilon > 0$ and choose $\delta := \min\left\{\frac{1}{2},\ \frac{\varepsilon}{2}\right\} > 0$. Whenever $2 - \delta < x < 2$, we have $x \in \operatorname{dom}(f) = \mathbb{R}\setminus\{1\}$, $0 < 2 - x < \delta \le \frac{\varepsilon}{2}$, and $|1 - x| > \frac{1}{2}$, so</p>
      $$\left|\frac{1}{1 - x} - (-1)\right| = \frac{2 - x}{|1 - x|} < 2(2 - x) < 2 \cdot \frac{\varepsilon}{2} = \varepsilon. \quad \square$$`,
      solutionZh: String.raw`<p><strong>1.</strong> 任给 $\varepsilon > 0$，取 $\delta = \frac{\varepsilon}{2} > 0$。当 $0 < |x - (-1)| = |x + 1| < \delta$ 时，$|(2x - 5) - (-7)| = 2|x + 1| < 2\delta = \varepsilon$，证毕。</p>
      <p><strong>2.</strong> 在去心邻域 $0 < |x - 3| < \delta$ 上恒有 $x \neq 3$，分母 $x - 3 \neq 0$，故恒等式 $\frac{x^2 - 9}{x - 3} = x + 3$ 严格成立。由注记 3.15 与多项式代值命题 3.12，得原极限 $= \lim_{x\to 3}(x + 3) = 6$。</p>
      <p><strong>3.</strong> 当 $x < 2$ 时 $h(x) = 0$，故左极限 $\lim_{x\to 2^-} h(x) = 0$；当 $x > 2$ 时 $h(x) = 1$，故右极限 $\lim_{x\to 2^+} h(x) = 1$。因 $0 \neq 1$，由定理 3.7 知双侧极限 $\lim_{x\to 2} h(x)$ <strong>不存在</strong>。<br/>
      <em>（拓展对比：若将分段函数改为 $x < 2$ 时 $\tilde{h}(x) = x^2$、$\tilde{h}(2) = 10$、$x > 2$ 时 $\tilde{h}(x) = 6 - x$，则左右极限均为 $4$，由定理 3.7 知双侧极限 $\lim_{x\to 2} \tilde{h}(x) = 4$ 存在且不受单点值 $\tilde{h}(2)=10$ 影响，但在 3.6–3.10 节意义下属于可去间断点。）</em></p>
      <p><strong>4. 单侧 $\varepsilon$–$\delta$ 避开分母零点证明（Seminar 2 难点）：</strong> 注意分母在 $x = 1$ 处为零（距左逼近点 $2$ 的距离为 $1$）！先通分误差：$\left|\frac{1}{1-x} - (-1)\right| = \frac{|2 - x|}{|1 - x|}$。只要先限制 $\delta \le \frac{1}{2}$，由 $2 - \delta < x < 2$ 得 $\frac{3}{2} < x < 2$，此时 $x - 1 > \frac{1}{2} > 0$，不仅自动避开了零点 $x=1$，还得到分母正下界 $|1 - x| > \frac{1}{2} \implies \frac{1}{|1-x|} < 2$。<br/>
      <strong>正式书写：</strong> 任给 $\varepsilon > 0$，取 $\delta := \min\left\{\frac{1}{2},\ \frac{\varepsilon}{2}\right\} > 0$。对任意满足 $2 - \delta < x < 2$ 的 $x$，既有 $0 < 2 - x < \frac{\varepsilon}{2}$，又有 $|1 - x| = x - 1 > \frac{1}{2}$，故 $\left|\frac{1}{1-x} + 1\right| = \frac{2 - x}{|1 - x|} < 2(2 - x) < 2 \cdot \frac{\varepsilon}{2} = \varepsilon$。 $\square$</p>`,
      keyPointEn: String.raw`Part 4 illustrates the standard denominator-isolation rule for rational $\varepsilon$–$\delta$ proofs: restrict $\delta$ to half the distance from $a$ to the nearest root of the denominator!`,
      keyPointZh: String.raw`第 4 问展示了分式 $\varepsilon$–$\delta$ 证明的标准分母隔离法：先限制 $\delta$ 不超过目标点 $a$ 到分母零点距离的一半（本题 $|2-1|/2 = 1/2$），分母正下界即可严格建立。`
    },
    {
      id: "mfc-lec-3-20",
      sourceEn: "Lecture Notes Exercise 3.20 (p. 35 / PDF p. 41; Week 1 Seminar 2 — Choose a tolerance)",
      sourceZh: "讲义习题 3.20（p. 35 / PDF p. 41；Week 1 Seminar 2 核心题 Choose a tolerance：连续函数的局部保正性证明）",
      questionEn: String.raw`<p>Let $f : D \to \mathbb{R}$ be continuous at $a \in D$, and suppose that $f(a) > 0$. Use the epsilon–delta definition of continuity to prove that there exists $\delta > 0$ such that $f(x) > \frac{f(a)}{2}$ for every $x \in D$ satisfying $|x - a| < \delta$.</p>`,
      questionZh: String.raw`<p>设 $f : D \to \mathbb{R}$ 在点 $a \in D$ 处连续，且 $f(a) > 0$。利用连续性的 $\varepsilon$–$\delta$ 定义（定义 3.17）证明：存在 $\delta > 0$，使得对一切满足 $|x - a| < \delta$ 的 $x \in D$，均有 $f(x) > \frac{f(a)}{2}$。</p>`,
      solutionEn: String.raw`<p><strong>Proof:</strong> Since $f(a) > 0$, the number $\varepsilon := \frac{f(a)}{2}$ is strictly positive ($\varepsilon > 0$). Applying Definition 3.17 (continuity of $f$ at $a$) to this specific $\varepsilon = \frac{f(a)}{2}$, there exists $\delta > 0$ such that for every $x \in D$ with $|x - a| < \delta$,</p>
      $$|f(x) - f(a)| < \frac{f(a)}{2}.$$
      <p>Unpacking the absolute value gives $-\frac{f(a)}{2} < f(x) - f(a) < \frac{f(a)}{2}$. Adding $f(a)$ to the left inequality yields</p>
      $$f(x) > f(a) - \frac{f(a)}{2} = \frac{f(a)}{2} > 0 \qquad \forall x \in D \text{ with } |x - a| < \delta. \quad \square$$`,
      solutionZh: String.raw`<p><strong>规范证明：</strong> 因为已知 $f(a) > 0$，故可取具体正数 $\varepsilon := \frac{f(a)}{2} > 0$。由 $f$ 在 $a$ 处连续的定义（定义 3.17），存在 $\delta > 0$，使得对一切满足 $|x - a| < \delta$ 的 $x \in D$，都有</p>
      $$|f(x) - f(a)| < \frac{f(a)}{2} \iff -\frac{f(a)}{2} < f(x) - f(a) < \frac{f(a)}{2}.$$
      <p>将左半边不等式移项，立得 $f(x) > f(a) - \frac{f(a)}{2} = \frac{f(a)}{2} > 0$。 $\square$</p>`,
      keyPointEn: String.raw`Choosing $\varepsilon = f(a)/2$ (half the gap to zero) is one of the most reused moves in analysis—we already used the exact same idea ($\varepsilon = |b|/2$) when bounding denominators away from $0$!`,
      keyPointZh: String.raw`“取到零距离的一半 $\varepsilon = f(a)/2$”是分析学中的高频核心技巧——不仅证得局部大于零，还顺手给出了严格正下界 $f(a)/2$！`
    },
    {
      id: "mfc-lec-3-22",
      sourceEn: "Lecture Notes Exercise 3.22 (p. 36 / PDF p. 42; L6 Slide 57 & Week 1 Seminar 2 — Challenge)",
      sourceZh: "讲义习题 3.22（p. 36 / PDF p. 42；L6 Slide 57 与 Week 1 Seminar 2 挑战导引题 Challenge：序列连续 ⟹ ε–δ 连续的反证法四步曲）",
      questionEn: String.raw`<p>Assume that for every sequence $(x_n)_{n\in\mathbb{N}}$ in $D$ with $x_n \to a$, we have $f(x_n) \to f(a)$ (where $f : D \to \mathbb{R}$ and $a \in D$). Prove that $f$ is epsilon–delta continuous at $a$ by following these steps:</p>
      <ol>
        <li>Suppose, for a contradiction, that epsilon–delta continuity fails. Negate Definition 3.17 carefully to show that there is a fixed $\varepsilon_0 > 0$ such that, for every $\delta > 0$, there exists $x \in D$ satisfying $|x - a| < \delta$ and $|f(x) - f(a)| \ge \varepsilon_0$.</li>
        <li>Set $x_0 = a$. For each $n \in \mathbb{Z}_+$, apply this statement with $\delta = 1/n$ to choose $x_n \in D$ such that $|x_n - a| < \frac{1}{n}$ and $|f(x_n) - f(a)| \ge \varepsilon_0$.</li>
        <li>Use the Squeeze Theorem to show that $x_n \to a$, and use the fixed lower bound $\varepsilon_0$ to show that $f(x_n) \not\to f(a)$.</li>
        <li>Explain why this contradicts the assumed sequential property, and conclude that $f$ is epsilon–delta continuous at $a$.</li>
      </ol>`,
      questionZh: String.raw`<p>证明序列判别定理（定理 3.21）的逆方向：设 $f : D \to \mathbb{R}$，$a \in D$，已知对 $D$ 中每个满足 $x_n \to a$ 的数列 $(x_n)_{n\in\mathbb{N}}$ 均有 $f(x_n) \to f(a)$。按讲义四步导引证明 $f$ 在 $a$ 处满足 $\varepsilon$–$\delta$ 连续（定义 3.17）：</p>
      <ol>
        <li>反证假设 $\varepsilon$–$\delta$ 连续性不成立。严格否定定义 3.17，说明存在固定的 $\varepsilon_0 > 0$，使得对任意 $\delta > 0$，均存在 $x \in D$ 同时满足 $|x - a| < \delta$ 且 $|f(x) - f(a)| \ge \varepsilon_0$。</li>
        <li>令 $x_0 = a$。对每个 $n \in \mathbb{Z}_+$，对 $\delta = 1/n$ 应用上述否定式，选取 $x_n \in D$ 满足 $|x_n - a| < \frac{1}{n}$ 且 $|f(x_n) - f(a)| \ge \varepsilon_0$。</li>
        <li>利用夹逼定理证明 $x_n \to a$，并利用固定正下界 $\varepsilon_0$ 证明 $f(x_n) \not\to f(a)$。</li>
        <li>说明这为何与题设序列性质矛盾，从而得出 $f$ 在 $a$ 处 $\varepsilon$–$\delta$ 连续。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Step 1 (Negating Definition 3.17):</strong> Flipping every quantifier ($\forall \leftrightarrow \exists$) and negating the implication ($P \implies Q$ negates to $P \text{ and not } Q$), failure of $\varepsilon$–$\delta$ continuity at $a$ means:</p>
      $$\exists \varepsilon_0 > 0\ \forall \delta > 0\ \exists x \in D : \big(|x - a| < \delta \ \text{ and }\ |f(x) - f(a)| \ge \varepsilon_0\big).$$
      <p><strong>Step 2 (Constructing $(x_n)_{n\in\mathbb{N}}$ in $D$):</strong> Fix $\varepsilon_0 > 0$ from Step 1. Set $x_0 = a \in D$ (so the sequence is defined on all of $\mathbb{N} = \{0, 1, 2, \dots\}$!). For each $n \in \mathbb{Z}_+$, applying Step 1 with $\delta = \frac{1}{n} > 0$ yields $x_n \in D$ such that</p>
      $$|x_n - a| < \frac{1}{n} \qquad \text{and} \qquad |f(x_n) - f(a)| \ge \varepsilon_0.$$
      <p><strong>Step 3 (Showing $x_n \to a$ and $f(x_n) \not\to f(a)$):</strong> For all $n \ge 1$, $0 \le |x_n - a| < \frac{1}{n}$, i.e. $a - \frac{1}{n} < x_n < a + \frac{1}{n}$. Since $a \pm \frac{1}{n} \to a$, the Squeeze Theorem (Theorem 2.18) gives $x_n \to a$. On the other hand, if $f(x_n) \to f(a)$ held, applying Definition 2.2 with $\varepsilon = \varepsilon_0 > 0$ would yield $N \in \mathbb{N}$ such that $|f(x_n) - f(a)| < \varepsilon_0$ for all $n \ge N$; choosing $m = \max\{N, 1\} \in \mathbb{Z}_+$ contradicts $|f(x_m) - f(a)| \ge \varepsilon_0$. Thus $f(x_n) \not\to f(a)$.</p>
      <p><strong>Step 4 (Contradiction &amp; Conclusion):</strong> We have constructed a sequence $(x_n)_{n\in\mathbb{N}}$ in $D$ satisfying $x_n \to a$ for which $f(x_n) \not\to f(a)$, directly contradicting the assumed sequential property. Therefore the supposition in Step 1 is false, and $f$ is $\varepsilon$–$\delta$ continuous at $a$. $\square$</p>`,
      solutionZh: String.raw`<p><strong>第一步（精准翻转量词写否定）：</strong> 将定义 3.17 中的 $\forall$ 与 $\exists$ 逐一互换，并将蕴含式“$P \implies Q$”否定为“$P \text{ 且 } \neg Q$”，得到“$f$ 在 $a$ 处不满足 $\varepsilon$–$\delta$ 连续”的严格表述：</p>
      $$\exists \varepsilon_0 > 0\ \forall \delta > 0\ \exists x \in D : \big(|x - a| < \delta \ \text{ 且 }\ |f(x) - f(a)| \ge \varepsilon_0\big).$$
      <p><strong>第二步（令 $x_0 = a$ 并对 $\delta = 1/n$ 抽取全 $\mathbb{N}$ 上的序列）：</strong> 固定第一步给出的坏精度 $\varepsilon_0 > 0$。先令首项 $x_0 = a \in D$（补齐下标 $0$，使 $(x_n)_{n\in\mathbb{N}}$ 在整个 $\mathbb{N} = \{0, 1, 2, \dots\}$ 上良定义！）。再对每个正整数 $n \in \mathbb{Z}_+$ 取 $\delta = \frac{1}{n} > 0$，在 $D$ 中选出 $x_n \in D$ 同时满足：</p>
      $$|x_n - a| < \frac{1}{n} \qquad \text{且} \qquad |f(x_n) - f(a)| \ge \varepsilon_0.$$
      <p><strong>第三步（用夹逼定理证 $x_n \to a$，并用下界 $\varepsilon_0$ 证 $f(x_n) \not\to f(a)$）：</strong> 当 $n \ge 1$ 时，$a - \frac{1}{n} < x_n < a + \frac{1}{n}$；因两侧均收敛于 $a$，由夹逼定理（定理 2.18）得 $x_n \to a$。另一方面，若 $f(x_n) \to f(a)$，则对正数 $\varepsilon = \varepsilon_0 > 0$ 应用定义 2.2 知存在 $N \in \mathbb{N}$ 使一切 $n \ge N$ 满足 $|f(x_n) - f(a)| < \varepsilon_0$；取正整数 $m = \max\{N, 1\} \in \mathbb{Z}_+$ 即与第二步的 $|f(x_m) - f(a)| \ge \varepsilon_0$ 矛盾！故 $f(x_n) \not\to f(a)$。</p>
      <p><strong>第四步（导出矛盾并总结结论）：</strong> 上述构造给出了 $D$ 中满足 $x_n \to a$ 却使 $f(x_n) \not\to f(a)$ 的数列 $(x_n)_{n\in\mathbb{N}}$，与题设序列性质直接矛盾！故反证假设不成立，$f$ 在点 $a$ 处满足 $\varepsilon$–$\delta$ 连续。 $\square$</p>`,
      keyPointEn: String.raw`Both L6 Slide 57 and Week 1 Seminar 2 single out this exact 4-step argument ($\delta = 1/n$ after negating $\forall\varepsilon\,\exists\delta$) as a flagship proof of Week 1!`,
      keyPointZh: String.raw`L6 课件第 57 页与 Seminar 2 共同强调的 Week 1 核心必考证明！务必熟练掌握第一步量词翻转（$< \varepsilon$ 否定后变成 $\ge \varepsilon_0$！）与第二步 $\delta = 1/n$ 取点法。`
    },
    {
      id: "mfc-lec-3-28",
      sourceEn: "Lecture Notes Exercise 3.28 (p. 38 / PDF p. 44; Week 1 Seminar 2 — Independent practice)",
      sourceZh: "讲义习题 3.28（p. 38 / PDF p. 44；Week 1 Seminar 2 自主练习 Independent practice：逐点最大函数 max{f,g} 与最小函数 min{f,g} 的连续性）",
      questionEn: String.raw`<p>Let $f, g : D \to \mathbb{R}$ be continuous at $a \in D$. Verify the identities</p>
      $$\max\{f(x), g(x)\} = \frac{f(x) + g(x) + |f(x) - g(x)|}{2}, \qquad \min\{f(x), g(x)\} = \frac{f(x) + g(x) - |f(x) - g(x)|}{2},$$
      <p>and deduce that the functions $M(x) = \max\{f(x), g(x)\}$ and $m(x) = \min\{f(x), g(x)\}$ are continuous at $a$.</p>`,
      questionZh: String.raw`<p>设 $f, g : D \to \mathbb{R}$ 在点 $a \in D$ 处连续。验证恒等式</p>
      $$\max\{f(x), g(x)\} = \frac{f(x) + g(x) + |f(x) - g(x)|}{2}, \qquad \min\{f(x), g(x)\} = \frac{f(x) + g(x) - |f(x) - g(x)|}{2},$$
      <p>并由此证明 $M(x) = \max\{f(x), g(x)\}$ 与 $m(x) = \min\{f(x), g(x)\}$ 在点 $a$ 处连续。</p>`,
      solutionEn: String.raw`<p><strong>1. Algebraic verification for any $u, v \in \mathbb{R}$:</strong></p>
      <ul>
        <li>If $u \ge v$, then $|u - v| = u - v$, so $\frac{u + v + |u - v|}{2} = \frac{u + v + u - v}{2} = u = \max\{u,v\}$ and $\frac{u + v - |u - v|}{2} = \frac{2v}{2} = v = \min\{u,v\}$.</li>
        <li>If $u < v$, then $|u - v| = v - u$, so $\frac{u + v + |u - v|}{2} = \frac{2v}{2} = v = \max\{u,v\}$ and $\frac{u + v - |u - v|}{2} = \frac{2u}{2} = u = \min\{u,v\}$.</li>
      </ul>
      <p><strong>2. Continuity proof:</strong> First, the absolute value function $\phi(t) = |t|$ is continuous on $\mathbb{R}$ because $||t| - |t_0|| \le |t - t_0|$ (take $\delta = \varepsilon$). Since $f$ and $g$ are continuous at $a$, Theorem 3.23 (sum/difference) shows $f + g$ and $f - g$ are continuous at $a$. By Theorem 3.24 (composition with $\phi(t) = |t|$), $|f - g| = \phi \circ (f - g)$ is continuous at $a$. Applying Theorem 3.23 (sum/difference and scalar multiplication by $\frac{1}{2}$) shows both $M = \frac{1}{2}(f + g + |f - g|)$ and $m = \frac{1}{2}(f + g - |f - g|)$ are continuous at $a$. $\square$</p>`,
      solutionZh: String.raw`<p><strong>1. 分情况验证恒等式：</strong> 对任意实数 $u, v \in \mathbb{R}$：① 若 $u \ge v$，则 $|u - v| = u - v$，代入得 $\frac{u + v + (u - v)}{2} = u = \max\{u,v\}$ 且 $\frac{u + v - (u - v)}{2} = v = \min\{u,v\}$；② 若 $u < v$，则 $|u - v| = v - u$，代入得 $\frac{u + v + (v - u)}{2} = v = \max\{u,v\}$ 且 $\frac{u + v - (v - u)}{2} = u = \min\{u,v\}$。故两恒等式处处成立。</p>
      <p><strong>2. 连续性推导：</strong> 首先，绝对值函数 $\phi(t) = |t|$ 在 $\mathbb{R}$ 上处处连续（由反向三角不等式 $||t| - |t_0|| \le |t - t_0|$，取 $\delta = \varepsilon$ 即证）。已知 $f, g$ 在 $a$ 处连续，由定理 3.23 知 $f + g$ 与 $f - g$ 在 $a$ 处连续；再由定理 3.24（复合连续性），$|f - g| = \phi \circ (f - g)$ 在 $a$ 处连续；最后再次调用定理 3.23（加减与乘以常数 $\frac{1}{2}$），立得 $\max\{f,g\}$ 与 $\min\{f,g\}$ 在 $a$ 处连续！ $\square$</p>`,
      keyPointEn: String.raw`Note the contrast with Chapter 4: $\max\{f, g\}$ preserves <em>continuity</em> everywhere (e.g. $|x| = \max\{x, -x\}$ is continuous at $0$), whereas it typically creates sharp corners that break <em>differentiability</em>!`,
      keyPointZh: String.raw`与第 4 章对比升华：取最大/最小值完美保持<strong>连续性</strong>（如 $|x| = \max\{x, -x\}$ 在 $0$ 处连续），但往往会在两曲线交点处折出“尖角”，破坏<strong>可导性</strong>！`
    },
    {
      id: "mfc-lec-3-34",
      sourceEn: "Lecture Notes Exercise 3.34 (p. 40 / PDF p. 46; Week 1 Seminar 2 — Match the values [Parts 1–2] & Independent practice [Part 3])",
      sourceZh: "讲义习题 3.34（p. 40 / PDF p. 46；Week 1 Seminar 2 核心题 Match the values [第 1–2 问] 与自主练习 [第 3 问]：分段连续定参与序列证伪）",
      questionEn: String.raw`<p>For $c \in \mathbb{R}$, define $f : \mathbb{R} \to \mathbb{R}$ by</p>
      $$f(x) = \begin{cases} x + 1, & x < 1, \\ c, & x = 1, \\ 3 - x, & x > 1. \end{cases}$$
      <ol>
        <li>Compute the left- and right-hand limits at $1$.</li>
        <li>Determine the value of $c$ for which $f$ is continuous at $1$.</li>
        <li>For any other value of $c$, construct a sequence $x_n \to 1$ that demonstrates the failure of sequential continuity.</li>
      </ol>`,
      questionZh: String.raw`<p>对实参数 $c \in \mathbb{R}$，定义函数 $f : \mathbb{R} \to \mathbb{R}$ 为</p>
      $$f(x) = \begin{cases} x + 1, & x < 1, \\ c, & x = 1, \\ 3 - x, & x > 1. \end{cases}$$
      <ol>
        <li>计算 $f$ 在 $x = 1$ 处的左极限与右极限。</li>
        <li>确定使 $f$ 在 $x = 1$ 处连续的参数 $c$ 的值。</li>
        <li>当 $c$ 取其他任何实数值时，显式构造一个满足 $x_n \to 1$ 的数列 $(x_n)$，证明序列连续性不成立。</li>
      </ol>`,
      solutionEn: String.raw`<ol>
        <li><strong>Part 1 (Left- and right-hand limits at $1$ — by Proposition 3.12):</strong> On $(-\infty, 1)$ we have $f(x) = x + 1$, and on $(1, \infty)$ we have $f(x) = 3 - x$. Thus
        $$\lim_{x\to 1^-} f(x) = \lim_{x\to 1^-} (x + 1) = 2, \qquad \lim_{x\to 1^+} f(x) = \lim_{x\to 1^+} (3 - x) = 2.$$</li>
        <li><strong>Part 2 (Value of $c$ for continuity at $1$ — by Theorem 3.7 &amp; Proposition 3.18):</strong> Since both one-sided limits equal $2$, Theorem 3.7 gives $\lim_{x\to 1} f(x) = 2$. By Proposition 3.18, $f$ is continuous at $1 \iff f(1) = \lim_{x\to 1} f(x) \iff c = 2$.</li>
        <li><strong>Part 3 (Sequential disproof when $c \neq 2$ — by Theorem 2.9 &amp; Theorem 3.21):</strong> Suppose $c \neq 2$, and define $x_n = 1 + \frac{1}{n + 1}$ for $n \in \mathbb{N}$. Then $x_n > 1$ for every $n \in \mathbb{N}$ and $x_n \to 1$, while
        $$f(x_n) = 3 - \left(1 + \frac{1}{n + 1}\right) = 2 - \frac{1}{n + 1} \xrightarrow[n\to\infty]{} 2 \neq c = f(1).$$
        By uniqueness of sequence limits (Theorem 2.9), $f(x_n) \not\to f(1)$, so sequential continuity fails at $1$ (hence $f$ is discontinuous at $1$ by Theorem 3.21). $\square$</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>第 1 问（求 $x = 1$ 处的左右极限 —— 依据命题 3.12）：</strong> 在 $(-\infty, 1)$ 上 $f(x) = x + 1$，在 $(1, \infty)$ 上 $f(x) = 3 - x$，故
        $$\lim_{x\to 1^-} f(x) = \lim_{x\to 1^-}(x + 1) = 2, \qquad \lim_{x\to 1^+} f(x) = \lim_{x\to 1^+}(3 - x) = 2.$$</li>
        <li><strong>第 2 问（确定连续参数 $c$ —— 依据定理 3.7 与命题 3.18）：</strong> 因左右单侧极限相等，由定理 3.7 得双侧极限 $\lim_{x\to 1} f(x) = 2$。再由命题 3.18，$f$ 在 $1$ 处连续当且仅当 $c = f(1) = \lim_{x\to 1} f(x) = 2$。</li>
        <li><strong>第 3 问（当 $c \neq 2$ 时构造序列证伪 —— 依据定理 2.9 与定理 3.21）：</strong> 设 $c \neq 2$，在 $\mathbb{N}$ 上取 $x_n = 1 + \frac{1}{n+1}$（或取 $1 - \frac{1}{n+1}$）。对一切 $n \in \mathbb{N}$ 有 $x_n > 1$ 且 $x_n \to 1$，代入右支解析式得
        $$f(x_n) = 3 - \left(1 + \frac{1}{n+1}\right) = 2 - \frac{1}{n+1} \xrightarrow[n\to\infty]{} 2 \neq c = f(1).$$
        由数列极限唯一性（定理 2.9）知 $f(x_n) \not\to f(1)$，故序列连续性在 $x=1$ 处不成立（由定理 3.21 知 $f$ 在 $1$ 处不连续）。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Notice how clean $x_n = 1 + \frac{1}{n+1}$ is: staying strictly on one side ($x_n > 1$) evaluates $f(x_n)$ with a single formula! (At a jump discontinuity where $f(1)$ matches one side, pick $x_n$ approaching from the <em>other</em> side, or alternate $1 + \frac{(-1)^n}{n+1}$.)`,
      keyPointZh: String.raw`构造反例数列要点：若属于可去间断（$f(a) \neq L$），单侧逼近 $x_n = a + \frac{1}{n+1}$ 计算最简明；若属于跳跃间断且 $f(a)$ 恰好等于右极限，则从左半边取 $x_n = a - \frac{1}{n+1}$（或正负交替 $a + \frac{(-1)^n}{n+1}$）。`
    },
    {
      id: "mfc-lec-3-40",
      sourceEn: "Lecture Notes Exercise 3.40 (pp. 42–43 / PDF pp. 48–49; Week 1 Seminar 2 — Limits involving infinity [Parts 1–2, 6] + All 6 Parts)",
      sourceZh: "讲义习题 3.40（pp. 42–43 / PDF pp. 48–49；Week 1 Seminar 2 进阶练习 Limits involving infinity [第 1–2, 6 问] 及全 6 问精解）",
      questionEn: String.raw`<p>1. Prove from Definition 3.35 that $\lim_{x\to\infty} \frac{2x + 1}{x} = 2$.<br/>
      2. Prove from Definition 3.36 that $\lim_{x\to 1^+} \frac{1}{x - 1} = +\infty$, and state the corresponding left-hand limit.<br/>
      3. Suppose that $\lim_{x\to\infty} f(x) = +\infty$. Explain why $1/f(x)$ is defined for all sufficiently large $x$, and prove that $\lim_{x\to\infty} \frac{1}{f(x)} = 0$.<br/>
      4. Evaluate $\lim_{x\to\infty} \frac{2x^2 - x}{5x^2 + 3}$ using the limit laws, and state where $1/x \to 0$ is used.<br/>
      5. Use Proposition 3.39 to evaluate $\lim_{x\to\infty} \cos\!\left(\frac{\pi x}{x + 1}\right)$.<br/>
      6. Let $f(x) = x + 1$, $g(x) = x$, and $h(x) = x^2$. Each function tends to $+\infty$ as $x \to \infty$. Find the limits of $f(x) - g(x)$, $h(x) - g(x)$, $f(x)/g(x)$, and $h(x)/g(x)$ as $x \to \infty$, and explain why expressions such as $\infty - \infty$ and $\infty / \infty$ are called indeterminate.</p>`,
      questionZh: String.raw`<p>1. 根据定义 3.35 证明 $\lim_{x\to\infty} \frac{2x + 1}{x} = 2$。<br/>
      2. 根据定义 3.36 证明 $\lim_{x\to 1^+} \frac{1}{x - 1} = +\infty$，并指出对应的左极限 $\lim_{x\to 1^-} \frac{1}{x - 1}$。<br/>
      3. 设 $\lim_{x\to\infty} f(x) = +\infty$。解释为什么对所有充分大的 $x$，函数 $1/f(x)$ 均有定义，并严格证明 $\lim_{x\to\infty} \frac{1}{f(x)} = 0$。<br/>
      4. 利用极限运算法则求 $\lim_{x\to\infty} \frac{2x^2 - x}{5x^2 + 3}$，并说明在何处用到了 $1/x \to 0$。<br/>
      5. 利用命题 3.39 求极限 $\lim_{x\to\infty} \cos\!\left(\frac{\pi x}{x + 1}\right)$。<br/>
      6. 设 $f(x) = x + 1$，$g(x) = x$，$h(x) = x^2$（当 $x \to \infty$ 时三者均趋于 $+\infty$）。分别求 $x \to \infty$ 时 $f(x) - g(x)$、$h(x) - g(x)$、$f(x)/g(x)$ 与 $h(x)/g(x)$ 的极限，并解释为什么 $\infty - \infty$ 与 $\infty / \infty$ 被称为未定式（indeterminate）。</p>`,
      solutionEn: String.raw`<p><strong>1.</strong> Let $\varepsilon > 0$ and set $R := \frac{1}{\varepsilon} > 0$. For all $x > R$ (so $x > 0$), $\left|\frac{2x + 1}{x} - 2\right| = \left|\frac{1}{x}\right| = \frac{1}{x} < \frac{1}{R} = \varepsilon$. Hence $\lim_{x\to\infty}\frac{2x+1}{x} = 2$.</p>
      <p><strong>2.</strong> Let $M \in \mathbb{R}$, set $M' = \max\{1, M\} > 0$, and choose $\delta = \frac{1}{M'} > 0$. Whenever $1 < x < 1 + \delta$, we have $0 < x - 1 < \frac{1}{M'}$, so $\frac{1}{x - 1} > M' \ge M$; thus $\lim_{x\to 1^+}\frac{1}{x-1} = +\infty$. Similarly, for $1 - \delta < x < 1$ with $\delta = \frac{1}{\max\{1, -M\}}$, $x - 1 < 0$ gives $\frac{1}{x-1} < M$, so the corresponding left-hand limit is $\lim_{x\to 1^-}\frac{1}{x-1} = -\infty$.</p>
      <p><strong>3.</strong> First apply Definition 3.36 ($\lim_{x\to\infty} f(x) = +\infty$) with level $M = 0$: there exists $R_0 \in \mathbb{R}$ such that for all $x \in D$ with $x > R_0$, $f(x) > 0$, so $f(x) \neq 0$ and $\frac{1}{f(x)}$ is defined for all $x \in D$ with $x > R_0$. Next, let $\varepsilon > 0$ and apply Definition 3.36 with $M = \frac{1}{\varepsilon} > 0$ to obtain $R_1 \in \mathbb{R}$ such that $x \in D,\ x > R_1 \implies f(x) > \frac{1}{\varepsilon}$. Setting $R := \max\{R_0, R_1\}$, every $x \in D$ with $x > R$ satisfies $f(x) > \frac{1}{\varepsilon} > 0$, hence $\left|\frac{1}{f(x)} - 0\right| = \frac{1}{f(x)} < \varepsilon$, proving $\lim_{x\to\infty} \frac{1}{f(x)} = 0$ by Definition 3.35. <em>(Extended Comparison: At a finite accumulation point $a$, $\lim_{x\to a} f(x) = +\infty \implies \lim_{x\to a} \frac{1}{f(x)} = 0$ holds by the exact same argument, replacing $x > R$ with $0 < |x - a| < \delta$.)</em></p>
      <p><strong>4.</strong> For $x > 0$, divide top and bottom by $x^2$: $\frac{2x^2 - x}{5x^2 + 3} = \frac{2 - 1/x}{5 + 3/x^2}$. Using $\lim_{x\to\infty}\frac{1}{x} = 0$ (Ex. 3.37) together with the Product Law ($\frac{1}{x^2} = \frac{1}{x}\cdot\frac{1}{x} \to 0$), Sum/Scalar Laws ($2 - 1/x \to 2$, $5 + 3/x^2 \to 5$), and the Quotient Law (since denominator limit $5 \neq 0$), the limit equals $\frac{2}{5}$.</p>
      <p><strong>5.</strong> For $x > 0$, $u(x) = \frac{\pi x}{x + 1} = \frac{\pi}{1 + 1/x} \to \frac{\pi}{1 + 0} = \pi$ as $x \to \infty$. Because $\cos$ is <strong>continuous at $\pi$</strong> (Theorem 3.25), Proposition 3.39 yields $\lim_{x\to\infty}\cos\!\left(\frac{\pi x}{x + 1}\right) = \cos(\pi) = -1$.</p>
      <p><strong>6. Explicit combinations of $f(x) = x + 1$, $g(x) = x$, $h(x) = x^2$ as $x \to \infty$:</strong></p>
      <ul>
        <li>$f(x) - g(x) = (x + 1) - x = 1 \xrightarrow[x\to\infty]{} 1$ (finite constant);</li>
        <li>$h(x) - g(x) = x^2 - x = x(x - 1) \xrightarrow[x\to\infty]{} +\infty$ (since for $M \in \mathbb{R}$ and $x > \max\{2, M\}$, $x(x-1) > x > M$);</li>
        <li>$\dfrac{f(x)}{g(x)} = \dfrac{x + 1}{x} = 1 + \dfrac{1}{x} \xrightarrow[x\to\infty]{} 1$ (finite non-zero limit, for $x > 0$);</li>
        <li>$\dfrac{h(x)}{g(x)} = \dfrac{x^2}{x} = x \xrightarrow[x\to\infty]{} +\infty$ (for $x > 0$; whereas $\frac{g(x)}{h(x)} = \frac{1}{x} \to 0$ and $g(x) - h(x) \to -\infty$).</li>
      </ul>
      <p>Because knowing only that two functions tend to $+\infty$ does NOT determine whether their difference or quotient tends to a finite number, $+\infty$, or $-\infty$, symbolic shorthand like $\infty - \infty$ and $\infty / \infty$ is called <strong>indeterminate</strong>. $\square$</p>`,
      solutionZh: String.raw`<p><strong>1.</strong> 任给 $\varepsilon > 0$，取阈值 $R = \frac{1}{\varepsilon} > 0$。对一切 $x > R$（自然有 $x > 0$），$\left|\frac{2x+1}{x} - 2\right| = \frac{1}{x} < \frac{1}{R} = \varepsilon$，证毕。</p>
      <p><strong>2.</strong> 任给 $M \in \mathbb{R}$，令 $M' = \max\{1, M\} > 0$ 并取 $\delta = \frac{1}{M'} > 0$。当 $1 < x < 1 + \delta$ 时，$0 < x - 1 < \frac{1}{M'} \implies \frac{1}{x-1} > M' \ge M$，故 $\lim_{x\to 1^+}\frac{1}{x-1} = +\infty$。同理当 $x \to 1^-$ 时 $x - 1 < 0$，对应的左极限为 $\lim_{x\to 1^-}\frac{1}{x-1} = -\infty$。</p>
      <p><strong>3.</strong> 先在 $\lim_{x\to\infty} f(x) = +\infty$ 的定义 3.36 中取水平 $M = 0$：存在 $R_0 \in \mathbb{R}$ 使对一切满足 $x > R_0$ 的 $x \in D$ 有 $f(x) > 0 \implies f(x) \neq 0$，因此 $1/f(x)$ 对充分大的 $x$（$x > R_0$）均有定义。再任给 $\varepsilon > 0$，取 $M = \frac{1}{\varepsilon} > 0$，得 $R_1 \in \mathbb{R}$ 使 $x > R_1\ (x \in D) \implies f(x) > \frac{1}{\varepsilon}$。令 $R := \max\{R_0, R_1\}$，则当 $x \in D$ 且 $x > R$ 时恒有 $f(x) > \frac{1}{\varepsilon} > 0$，取正数倒数得 $\left|\frac{1}{f(x)} - 0\right| = \frac{1}{f(x)} < \varepsilon$，由定义 3.35 知 $\lim_{x\to\infty}\frac{1}{f(x)} = 0$。<em>（拓展对比：若改为有限聚点 $\lim_{x\to a} f(x) = +\infty$，只需将 $x > R$ 替换为去心邻域 $0 < |x - a| < \delta$，完全同理可证 $\lim_{x\to a}\frac{1}{f(x)} = 0$。）</em></p>
      <p><strong>4.</strong> 当 $x > 0$ 时上下同除以 $x^2$ 得 $\frac{2 - 1/x}{5 + 3/x^2}$。此处先用基本极限 $\lim_{x\to\infty}\frac{1}{x} = 0$（例 3.37）及乘法法则推出 $\frac{1}{x^2} \to 0$，再由数乘与加减法则得分子 $\to 2$、分母 $\to 5 \neq 0$，最后由商法则得极限为 $\frac{2}{5}$。</p>
      <p><strong>5.</strong> 先求内层：当 $x > 0$ 时 $\frac{\pi x}{x + 1} = \frac{\pi}{1 + 1/x} \to \pi$。因为外层函数 $\cos u$ <strong>在点 $u = \pi$ 处连续</strong>（定理 3.25），调用命题 3.39（连续穿极限原理）得原极限 $= \cos(\pi) = -1$。</p>
      <p><strong>6. 对 $f(x) = x + 1,\ g(x) = x,\ h(x) = x^2$ 逐项求 $x \to \infty$ 时的极限：</strong></p>
      <ul>
        <li>$f(x) - g(x) = (x + 1) - x = 1 \xrightarrow[x\to\infty]{} 1$（有限常数）；</li>
        <li>$h(x) - g(x) = x^2 - x = x(x - 1) \xrightarrow[x\to\infty]{} +\infty$（当 $x > \max\{2, M\}$ 时 $x(x-1) > x > M$）；</li>
        <li>$\dfrac{f(x)}{g(x)} = \dfrac{x + 1}{x} = 1 + \dfrac{1}{x} \xrightarrow[x\to\infty]{} 1$（$x > 0$，有限非零）；</li>
        <li>$\dfrac{h(x)}{g(x)} = \dfrac{x^2}{x} = x \xrightarrow[x\to\infty]{} +\infty$（$x > 0$；反之 $\frac{g(x)}{h(x)} = \frac{1}{x} \to 0$，$g(x) - h(x) \to -\infty$）。</li>
      </ul>
      <p>由此可见，仅凭两函数均趋于 $+\infty$ 无法唯一确定其差或商的极限行为（可为有限值、$+\infty$ 或 $-\infty$），故 $\infty - \infty$ 与 $\infty/\infty$ 称为<strong>未定式</strong>，绝不能对 $\infty$ 直接套用有限四则法则。 $\square$</p>`,
      keyPointEn: String.raw`In Part 5, explicitly stating "because $\cos$ is continuous at $\pi$ (Prop. 3.39)" is mandatory—swapping $\lim$ and $g$ fails whenever $g$ is discontinuous at $L$!`,
      keyPointZh: String.raw`第 5 问务必写出“因 $\cos$ 在 $\pi$ 处连续（命题 3.39）”——若外层函数 $g$ 在内层极限点 $L$ 处不连续，穿极限将直接出错！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Nonlinear ε–δ Proofs with Auxiliary Radius min{r0, ...}",
      titleZh: "题型一：两步锁界法 ε–δ 证明（二次多项式与含分母零点的分式）",
      freq: "★★★★★",
      descEn: String.raw`Tested via <strong>Example 3.4 &amp; Exercise 3.16(4)</strong>: never leave $x$ inside $\delta$! Factor $|f(x) - L| = |x - a| \cdot G(x)$, impose an initial cap $|x - a| < r_0$ ($r_0 = 1$ for polynomials; half the distance to the nearest pole for rationals) so $G(x) < C$, and set $\delta = \min\{r_0, \varepsilon/C\}$.`,
      descZh: String.raw`<strong>例 3.4 与习题 3.16(4)</strong> 标志性考法：$\delta$ 中一旦出现 $x$ 直接判错！标准动作是分解出 $|x - a| \cdot G(x)$，先人为卡定 $|x - a| < r_0$（多项式取 $r_0=1$，分式取到分母零点距离的一半）算出常数上界 $G(x) < C$，最后令 $\delta = \min\{r_0, \varepsilon/C\}$。`
    },
    {
      titleEn: "Pattern 2: Piecewise Glueing & Sequential Disproofs of Continuity",
      titleZh: "题型二：分段函数衔接点连续性定参与序列判别法证伪",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>Examples 3.30–3.31 &amp; Exercises 3.16(3), 3.22, 3.34</strong>: check $\lim_{x\to a^-} f(x)$, $\lim_{x\to a^+} f(x)$, and $f(a)$ separately. To prove discontinuity quickly and cleanly, exhibit a concrete sequence $x_n \to a$ in $D$ where $f(x_n)$ either diverges or converges to a number $\neq f(a)$ (Theorem 3.21).`,
      descZh: String.raw`<strong>例 3.30–3.31 与习题 3.16(3)、3.22、3.34</strong> 核心考法：分段点处必须分别求左极限、右极限与单点函数值 $f(a)$。证明不连续时，直接构造具体数列 $x_n \to a$ 使 $f(x_n)$ 发散（如跳变处正负交错列）或收敛到异于 $f(a)$ 的值，比硬写 $\varepsilon$–$\delta$ 否定简洁十倍！`
    },
    {
      titleEn: "Pattern 3: Hypotheses of EVT & Continuity Relative to Domain",
      titleZh: "题型三：闭区间最值定理（EVT）三大前提核查与定义域相对连续性",
      freq: "★★★★☆",
      descEn: String.raw`Highlighted in <strong>Theorem 3.26 &amp; Remark 3.33</strong>: EVT requires $f$ to be <em>continuous</em> on an interval that is both <em>closed</em> and <em>bounded</em> ($[a,b]$)—know concrete counterexamples when any one of the three hypotheses is dropped! Also remember $1/x$ and $\tan x$ ARE continuous on their natural domains.`,
      descZh: String.raw`<strong>定理 3.26 与注记 3.33</strong> 概念辨析重点：最值定理要求定义域<strong>有界</strong>、<strong>闭</strong>，且函数<strong>在全闭区间上连续</strong>——删去任一条件都要能随手举出反例（如 $(0,1)$ 上的 $x$、$[0,\infty)$ 上的 $\arctan x$、$[0,1]$ 上在 $0$ 处改定义为 $0$ 的 $1/x$）。同时牢记 $1/x$ 在 $\mathbb{R}\setminus\{0\}$ 上是连续函数！`
    },
    {
      titleEn: "Pattern 4 (2018–2026 Past Exams & Feedback): Absolute-Value Squeeze at 0, Rational/Irrational Continuity, IVT Fixed Points & Contraction Mappings",
      titleZh: "题型四（2018–2026 历年真题与考官 Feedback）：x→0 夹逼必加绝对值 |x|、有理/无理分段连续性、介值不动点与压缩映射",
      freq: "★★★★★",
      descEn: String.raw`Heavily tested across <strong>2020–21 Q1, 2021–22 Q2/Q5, 2023–24 Q1/Q3, 2024–25 Q1/Q2 &amp; 2025–26 Q1/Q2</strong>: (1) When squeezing $x\sin(1/x)$ or $x^n f_m(x)$ as $x \to 0$, you <strong>must write $-|x| \le x\sin(1/x) \le |x|$</strong> (2021–22 &amp; 2023–24 Examiner Feedback penalised writing $-x \le x\sin(1/x) \le x$, which is false for $x < 0$!). (2) For rational/irrational piecewise functions like $f(x) = x^2$ ($x \in \mathbb{Q}$), $x^3$ ($x \notin \mathbb{Q}$) (2021–22 Q5(a)), continuity holds precisely where the two branches agree ($x^2 = x^3 \iff x \in \{0, 1\}$), proved via Squeeze + density of $\mathbb{Q}$ and $\mathbb{R}\setminus\mathbb{Q}$. (3) <strong>[Legacy 2018–26 J1RAC Exam Enrichment — Omitted from 2026–27 J1MFC Notes p. 38] Intermediate Value Theorem (IVT):</strong> If $h : [a, b] \to \mathbb{R}$ is continuous and $y_0$ lies between $h(a)$ and $h(b)$, then $\exists c \in [a, b]$ with $h(c) = y_0$. In 2021–22 Q5(c) (where IVT was explicitly supplied as an assumption), apply IVT to $h(x) = f(x) - x$ with $h(0) \ge 0 \ge h(1)$—never confuse IVT with MVT or assume $f$ is surjective! <em>(In the 2026–27 syllabus, for strictly monotone continuous functions on an interval $I$, Theorem 3.27 directly guarantees $J = f(I)$ is an interval.)</em> (4) In 2024–25 Q2(c) ($K$-Lipschitz contraction $x_{n+1} = f(x_n)$) and 2025–26 Q2(a,c), always justify $\lim f(x_n) = f(\lim x_n)$ by continuity of $f$ and never split $\lim(A + B) = \lim A + \lim B$ when one limit does not exist! (5) <strong>Mathematical Language Check (2024–25 &amp; 2025–26 Generic Feedback):</strong> When stating $\varepsilon$–$\delta$ definitions (Def. 3.2 / 3.17), never insert "since" or "therefore", never write "for $\forall$" / "there $\exists$", and always write "such that <strong>if</strong> $0 < |x - a| < \delta$, <strong>then</strong> $|f(x) - L| < \varepsilon$" rather than joining the two inequalities with a bare comma.`,
      descZh: String.raw`<strong>2018–2026 八届真题与官方考官 Feedback 高频失分点与规范要点</strong>（见 2020–21 Q1、2021–22 Q2/Q5、2023–24 Q1/Q3、2024–25 Q1/Q2、2025–26 Q1/Q2）：① 在 $x \to 0$ 时对 $x\sin(1/x)$ 或 $x^n f_m(x)$ 用夹逼定理，<strong>必须带绝对值写 $-|x| \le x\sin(1/x) \le |x|$</strong>（2021–22 与 2023–24 考官连续批评漏写绝对值写成 $-x \le x\sin(1/x) \le x$，在 $x < 0$ 时全错！）；② 有理/无理分段函数（如 2021–22 Q5(a) 中有理取 $x^2$、无理取 $x^3$）仅在两支相等处（$x=0, 1$）连续，需结合有理数与无理数的稠密性双向论证；③ <strong>【2018–26 旧卷拓展知识 —— 2026–27 现行讲义 p. 38 已略去】介值定理（IVT）：</strong> 若 $h : [a,b] \to \mathbb{R}$ 连续且 $y_0$ 介于 $h(a)$ 与 $h(b)$ 之间，则存在 $c \in [a,b]$ 使 $h(c) = y_0$。在 2021–22 Q5(c)（原卷题干直接给出可免证引用 IVT）中，对 $h(x)=f(x)-x$ 结合 $h(0)\ge 0\ge h(1)$ 套用 IVT，严禁与中值定理 MVT 混淆或盲目假设 $f$ 满射！<em>（在 2026–27 现行考纲中，对区间 $I$ 上连续且严格单调的函数，可直接调用定理 3.27 知像集 $J = f(I)$ 仍是区间。）</em> ④ 对压缩映射递推 $x_{n+1}=f(x_n)$（2024–25 Q2(c)）取极限写 $\lim f(x_n) = f(l)$ 必须先写明“由 $K$-Lipschitz 知 $f$ 连续”，且绝不能将含振荡项的极限拆成 $\lim A + \lim B$（2025–26 Q2(a)）；⑤ <strong>考官数学语言规范（2024–25 &amp; 2025–26 Generic Feedback）：</strong> 默写 $\varepsilon$–$\delta$ 极限或连续性定义时严禁出现“since / therefore”，禁用“for $\forall$”、“there $\exists$”，且必须写明“such that <strong>if</strong> ..., <strong>then</strong> ...”（不得只用逗号连接两个不等式）。`
    }
  ],
  practiceQuestions: []
};

CourseHub.data("mfc").ch3.practiceQuestions = [
  {
    id: "mfc-ch3-q1",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Example 3.4 Nonlinear ε–δ Proof",
    sourceTagZh: "强化改编题 · 例 3.4 二次多项式 ε–δ 锁界证明训练",
    questionEn: String.raw`<p>Prove directly from the punctured $\varepsilon$–$\delta$ definition of a function limit (Definition 3.2) that</p>
    $$\lim_{x\to 3} (x^2 - 2x) = 3.$$`,
    questionZh: String.raw`<p>严格从函数极限的去心 $\varepsilon$–$\delta$ 定义（定义 3.2，不得直接引用多项式连续或极限四则法则）出发证明：</p>
    $$\lim_{x\to 3} (x^2 - 2x) = 3.$$`,
    hintEn: String.raw`Factor $|(x^2 - 2x) - 3|$ into $|x - 3|$ times a linear factor, impose an initial bound $|x - 3| < 1$ to upper-bound that linear factor via the triangle inequality, and choose $\delta$ as a minimum.`,
    hintZh: String.raw`先将 $|(x^2 - 2x) - 3|$ 因式分解为 $|x - 3|$ 与一个一次因式的乘积，再预加限制 $|x - 3| < 1$ 并用三角不等式求出该一次因式的常数上界，最后对 $\delta$ 取 $\min$。`,
    answerShortEn: String.raw`Choose $\delta = \min\{1, \varepsilon / 5\} > 0$.`,
    answerShortZh: String.raw`取 $\delta = \min\{1, \varepsilon / 5\} > 0$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Factor out $|x - 3|$ from the quadratic error, cap the remaining $x$-dependent factor $|x + 1|$ using an auxiliary restriction $|x - 3| < 1$, and combine both restrictions via $\delta = \min\{1, \varepsilon/5\}$.</p>
    <ol>
      <li><strong>Step 1 (Factor &amp; bound the varying factor — by Triangle Inequality, Prop. 1.17):</strong> Notice $(x^2 - 2x) - 3 = (x - 3)(x + 1)$. If $|x - 3| < 1$, then $|x + 1| = |(x - 3) + 4| \le |x - 3| + 4 < 1 + 4 = 5$.</li>
      <li><strong>Step 2 (Choose $\delta$ &amp; verify Definition 3.2):</strong> Let $\varepsilon > 0$ and define $\delta := \min\left\{1,\ \frac{\varepsilon}{5}\right\} > 0$. For every $x \in \mathbb{R}$ satisfying $0 < |x - 3| < \delta$, we have both $|x - 3| < 1$ (hence $|x + 1| < 5$) and $|x - 3| < \frac{\varepsilon}{5}$, giving
      $$|(x^2 - 2x) - 3| = |x - 3||x + 1| < \frac{\varepsilon}{5} \cdot 5 = \varepsilon.$$
      Therefore $\lim_{x\to 3}(x^2 - 2x) = 3$. $\square$</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> For any polynomial $\varepsilon$–$\delta$ proof at $x = a$, factor $|p(x) - p(a)| = |x - a| |q(x)|$, bound $|q(x)| < C$ on $|x - a| < 1$ by the triangle inequality, and set $\delta = \min\{1, \varepsilon/C\}$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 从二次误差中分解出零因子 $|x - 3|$，先预加 $|x - 3| < 1$ 用三角不等式把伴随因子 $|x + 1|$ 锁为常数上界，再取 $\delta = \min\{1, \varepsilon/5\}$。</p>
    <ol>
      <li><strong>第一步（因式分解并锁住变动因子 —— 依据命题 1.17）：</strong> 将误差分解为 $|(x^2 - 2x) - 3| = |x - 3||x + 1|$。若先限定 $|x - 3| < 1$，则由三角不等式得 $|x + 1| = |(x - 3) + 4| \le |x - 3| + 4 < 5$。</li>
      <li><strong>第二步（取 $\delta$ 并完成定义验证 —— 依据定义 3.2）：</strong> 任给 $\varepsilon > 0$，令 $\delta := \min\left\{1,\ \frac{\varepsilon}{5}\right\} > 0$。对任意满足 $0 < |x - 3| < \delta$ 的 $x \in \mathbb{R}$，同时有 $|x - 3| < 1$（从而 $|x + 1| < 5$）和 $|x - 3| < \frac{\varepsilon}{5}$，相乘得
      $$|(x^2 - 2x) - 3| = |x - 3||x + 1| < \frac{\varepsilon}{5} \times 5 = \varepsilon,$$
      故由定义 3.2 知 $\lim_{x\to 3}(x^2 - 2x) = 3$。 $\square$</li>
    </ol>
    <p><em><strong>方法总结：</strong> 多项式极限的 $\varepsilon$–$\delta$ 证明一律先提取因子 $|x - a|$，在 $|x - a| < 1$ 上用三角不等式求出其余因式的常数上界 $C$，再取 $\delta = \min\{1, \varepsilon/C\}$。</em></p>`
  },
  {
    id: "mfc-ch3-q2",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Adapted Practice · Ex. 3.16(4) Rational Two-Sided ε–δ Proof",
    sourceTagZh: "强化改编题 · 习题 3.16(4) 升级：分式双侧 ε–δ 远离极点证明",
    questionEn: String.raw`<p>Prove directly from Definition 3.2 that $\displaystyle\lim_{x\to 2} \frac{1}{x + 1} = \frac{1}{3}$ on $D = \mathbb{R} \setminus \{-1\}$.</p>`,
    questionZh: String.raw`<p>在定义域 $D = \mathbb{R} \setminus \{-1\}$ 上，直接从定义 3.2 出发用 $\varepsilon$–$\delta$ 语言严格证明 $\displaystyle\lim_{x\to 2} \frac{1}{x + 1} = \frac{1}{3}$。</p>`,
    hintEn: String.raw`Combine $\left|\frac{1}{x+1} - \frac{1}{3}\right|$ over a common denominator, impose an initial cap $|x - 2| < 1$ to stay safely away from the pole $x = -1$, and apply the Reverse Triangle Inequality (Corollary 1.19) to find a positive lower bound for $|x + 1|$.`,
    hintZh: String.raw`先将 $\left|\frac{1}{x+1} - \frac{1}{3}\right|$ 通分化简，再限制 $|x - 2| < 1$（远离极点 $x = -1$）并用反向三角不等式（推论 1.19）给分母 $|x + 1|$ 建立严格正下界。`,
    answerShortEn: String.raw`Choose $\delta = \min\{1, 6\varepsilon\} > 0$; for $|x-2|<1$, $|x+1| > 2$, so $\frac{|x-2|}{3|x+1|} < \frac{|x-2|}{6} < \varepsilon$.`,
    answerShortZh: String.raw`取 $\delta = \min\{1, 6\varepsilon\} > 0$；当 $|x-2|<1$ 时 $|x+1| > 2$，故误差 $< \frac{|x-2|}{6} < \varepsilon$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine the difference into a single fraction proportional to $|x - 2|$, and keep $|x - 2| < 1$ (well inside the distance $3$ to the pole $x = -1$) so the denominator $|x + 1|$ stays strictly bounded away from $0$.</p>
    <ol>
      <li><strong>Step 1 (Simplify the output error — by common denominator):</strong> For $x \in D = \mathbb{R} \setminus \{-1\}$, $\left|\frac{1}{x + 1} - \frac{1}{3}\right| = \frac{|3 - (x + 1)|}{3|x + 1|} = \frac{|x - 2|}{3|x + 1|}$.</li>
      <li><strong>Step 2 (Lower-bound the denominator on $|x - 2| < 1$ — by Reverse Triangle Inequality, Cor. 1.19):</strong> Whenever $|x - 2| < 1$,
      $$|x + 1| = |3 + (x - 2)| \ge 3 - |x - 2| > 3 - 1 = 2 > 0 \implies \frac{1}{3|x + 1|} < \frac{1}{6}.$$</li>
      <li><strong>Step 3 (Choose $\delta$ &amp; verify Definition 3.2):</strong> Given $\varepsilon > 0$, define $\delta := \min\{1,\ 6\varepsilon\} > 0$. For all $x \in D$ with $0 < |x - 2| < \delta$, both $|x + 1| > 2$ and $|x - 2| < 6\varepsilon$ hold, so $\left|\frac{1}{x+1} - \frac{1}{3}\right| = \frac{|x - 2|}{3|x + 1|} < \frac{6\varepsilon}{6} = \varepsilon$. $\square$</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> To bound a denominator $|q(x)|$ from below near $x = a$ where $q(a) \neq 0$, restrict $|x - a| < r_0$ so $|q(x) - q(a)| \le \frac{|q(a)|}{2}$ (or any constant $< |q(a)|$) via the Reverse Triangle Inequality.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 通分提取分子 $|x - 2|$，利用极点 $x = -1$ 到 $x = 2$ 的距离为 $3 > 1$，先限制 $|x - 2| < 1$ 并用反向三角不等式给分母 $|x + 1|$ 找正下界。</p>
    <ol>
      <li><strong>第一步（通分化简目标误差）：</strong> 对任意 $x \in D = \mathbb{R} \setminus \{-1\}$，$\left|\frac{1}{x + 1} - \frac{1}{3}\right| = \frac{|x - 2|}{3|x + 1|}$。</li>
      <li><strong>第二步（在 $|x - 2| < 1$ 上给分母建立正下界 —— 依据推论 1.19）：</strong> 当 $|x - 2| < 1$ 时，由反向三角不等式得
      $$|x + 1| = |3 + (x - 2)| \ge 3 - |x - 2| > 3 - 1 = 2 > 0 \implies \frac{1}{3|x + 1|} < \frac{1}{6}.$$</li>
      <li><strong>第三步（选定 $\delta$ 并验证定义 3.2）：</strong> 任给 $\varepsilon > 0$，取 $\delta := \min\{1,\ 6\varepsilon\} > 0$。则对一切满足 $0 < |x - 2| < \delta$ 的 $x \in D$，同时有 $|x + 1| > 2$ 及 $|x - 2| < 6\varepsilon$，从而 $\left|\frac{1}{x+1} - \frac{1}{3}\right| = \frac{|x - 2|}{3|x + 1|} < \frac{6\varepsilon}{6} = \varepsilon$。 $\square$</li>
    </ol>
    <p><em><strong>方法总结：</strong> 分式 $\varepsilon$–$\delta$ 证明的关键是用反向三角不等式 $|B + \Delta| \ge |B| - |\Delta|$ 把分母严格隔离在零点之外，将分母倒数放大为常数。</em></p>`
  },
  {
    id: "mfc-ch3-q3",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · Sec. 3.5 Removable Algebraic & Radical 0/0 Limits",
    sourceTagZh: "强化改编题 · 3.5 节因式分解与分子有理化消除 0/0 型障碍",
    questionEn: String.raw`<p>Evaluate the following function limits using algebraic simplification and limit laws (without using L'Hôpital's Rule):</p>
    <p>(a) $\displaystyle\lim_{x\to 2} \frac{x^3 - 8}{x^2 - 4}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to 0} \frac{\sqrt{4 + x} - 2}{x}$</p>`,
    questionZh: String.raw`<p>仅用代数变形、注记 3.15 与连续/极限运算法则（不使用洛必达法则）计算下列 $0/0$ 型极限：</p>
    <p>(a) $\displaystyle\lim_{x\to 2} \frac{x^3 - 8}{x^2 - 4}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to 0} \frac{\sqrt{4 + x} - 2}{x}$</p>`,
    hintEn: String.raw`In (a), factor both the difference of cubes in the numerator and the difference of squares in the denominator on $x \neq 2$. In (b), rationalise the numerator using its conjugate radical on $x \neq 0$.`,
    hintZh: String.raw`(a) 在去心条件 $x \neq 2$ 下分别用立方差与平方差公式分解分子分母；(b) 在 $x \neq 0$ 下分子分母同乘共轭根式有理化。`,
    answerShortEn: String.raw`(a) $3$; (b) $\frac{1}{4}$.`,
    answerShortZh: String.raw`(a) $3$；(b) $\frac{1}{4}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because punctured limits inspect only $x \neq a$ (Remark 3.15), cancel the vanishing factor $(x - 2)$ via polynomial factorisation in (a) and cancel $x$ via conjugate rationalisation in (b) before applying direct substitution.</p>
    <p><strong>(a)</strong> Both numerator and denominator vanish at $x = 2$. For $x \neq 2$ (and $x \neq -2$, e.g. $0 < |x - 2| < 1$),</p>
    $$\frac{x^3 - 8}{x^2 - 4} = \frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \frac{x^2 + 2x + 4}{x + 2}.$$
    <p>Since $2 + 2 = 4 \neq 0$, Remark 3.15 and Proposition 3.12 give $\lim_{x\to 2}\frac{x^3-8}{x^2-4} = \frac{2^2 + 2(2) + 4}{2 + 2} = \frac{12}{4} = 3$.</p>
    <p><strong>(b)</strong> For $x \in (-4, \infty) \setminus \{0\}$, $\sqrt{4 + x} + 2 > 0$. Multiplying numerator and denominator by $\sqrt{4 + x} + 2$ yields</p>
    $$\frac{\sqrt{4 + x} - 2}{x} = \frac{(4 + x) - 4}{x(\sqrt{4 + x} + 2)} = \frac{1}{\sqrt{4 + x} + 2}.$$
    <p>By continuity of $x \mapsto \sqrt{4 + x}$ at $x = 0$ (Theorems 3.24–3.25) and the Quotient Law ($\sqrt{4} + 2 = 4 \neq 0$), the limit is $\frac{1}{2 + 2} = \frac{1}{4}$.</p>
    <p><em><strong>Method Takeaway:</strong> Always cite punctured equality ($x \neq a$, Remark 3.15) when cancelling a zero factor $(x - a)$, then verify the remaining denominator is non-zero at $a$ before substituting.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 利用去心极限满足 $x \neq a$（注记 3.15），在 (a) 中因式分解约去 $(x - 2)$，在 (b) 中乘除共轭根式约去零因子 $x$，化为分母非零的分式后代值。</p>
    <p><strong>(a)</strong> 在去心邻域 $0 < |x - 2| < 1$ 内恒有 $x \neq \pm 2$，用立方差与平方差公式分解并约去零因子 $(x - 2)$：</p>
    $$\frac{x^3 - 8}{x^2 - 4} = \frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \frac{x^2 + 2x + 4}{x + 2} \xrightarrow[x\to 2]{\text{命题 3.12（分母 } 4\neq 0\text{）}} \frac{4 + 4 + 4}{4} = 3.$$
    <p><strong>(b)</strong> 在 $x \in (-4, \infty) \setminus \{0\}$ 上乘除共轭因式 $\sqrt{4 + x} + 2 > 0$，消去分子分母中的零因子 $x$：</p>
    $$\frac{\sqrt{4 + x} - 2}{x} = \frac{(4 + x) - 4}{x(\sqrt{4 + x} + 2)} = \frac{1}{\sqrt{4 + x} + 2} \xrightarrow[x\to 0]{\text{根式连续与商法则}} \frac{1}{\sqrt{4} + 2} = \frac{1}{4}.$$
    <p><em>（前瞻提示：第 (b) 问其实就是第 4 章中函数 $f(x) = \sqrt{x}$ 在 $a = 4$ 处的导数第一性原理差商！）</em></p>
    <p><em><strong>方法总结：</strong> 消去 $0/0$ 型零因子的两步规范：先指明在去心邻域 $x \neq a$ 上恒等约分（注记 3.15），再检验新分母在 $x = a$ 处极限非零后代入求值。</em></p>`
  },
  {
    id: "mfc-ch3-q4",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 3.3 & 3.10 Piecewise Parameter Tuning",
    sourceTagZh: "强化改编题 · 3.3 与 3.10 节分段函数双参数连续性拼接",
    questionEn: String.raw`<p>Find all real numbers $a, b \in \mathbb{R}$ such that the piecewise function $f : \mathbb{R} \to \mathbb{R}$ defined by</p>
    $$f(x) = \begin{cases} ax + 2b, & x \le -1, \\ x^2 + 3a - b, & -1 < x \le 2, \\ 3x - 5, & x > 2 \end{cases}$$
    <p>is continuous on all of $\mathbb{R}$.</p>`,
    questionZh: String.raw`<p>求全部实数对 $(a, b)$，使得分段函数 $f : \mathbb{R} \to \mathbb{R}$</p>
    $$f(x) = \begin{cases} ax + 2b, & x \le -1, \\ x^2 + 3a - b, & -1 < x \le 2, \\ 3x - 5, & x > 2 \end{cases}$$
    <p>在整个实数集 $\mathbb{R}$ 上处处连续。</p>`,
    hintEn: String.raw`Polynomials are automatically continuous on open pieces! Match left limit, right limit, and point value at both $x = -1$ and $x = 2$.`,
    hintZh: String.raw`各开区间内部均为多项式天然连续！只需在两个拼接端点 $x = -1$ 与 $x = 2$ 处分别令左极限 $=$ 右极限 $=$ 函数值，联立二元一次方程组！`,
    answerShortEn: String.raw`$a = -\frac{8}{5}$, $b = -\frac{9}{5}$.`,
    answerShortZh: String.raw`$a = -\frac{8}{5}$，$b = -\frac{9}{5}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because polynomials are continuous on each open subinterval (Theorem 3.25), continuity on $\mathbb{R}$ reduces to matching left-hand limits, right-hand limits, and point values at the two junction points $x = -1$ and $x = 2$.</p>
    <p>On $(-\infty, -1)$, $(-1, 2)$, and $(2, \infty)$, $f$ agrees with polynomials and is therefore continuous by Theorem 3.25. Thus $f$ is continuous on $\mathbb{R}$ iff it is continuous at $x = -1$ and $x = 2$:</p>
    <ul>
      <li><strong>At $x = 2$:</strong> $f(2) = \lim_{x\to 2^-} f(x) = 4 + 3a - b$, while $\lim_{x\to 2^+} f(x) = 3(2) - 5 = 1$. Continuity at $2$ gives $4 + 3a - b = 1 \iff b = 3a + 3$.</li>
      <li><strong>At $x = -1$:</strong> $f(-1) = \lim_{x\to -1^-} f(x) = -a + 2b$, while $\lim_{x\to -1^+} f(x) = (-1)^2 + 3a - b = 1 + 3a - b$. Continuity at $-1$ gives $-a + 2b = 1 + 3a - b \iff 3b - 4a = 1$.</li>
    </ul>
    <p>Substituting $b = 3a + 3$ into $3b - 4a = 1$ gives $3(3a + 3) - 4a = 1 \implies 5a + 9 = 1 \implies a = -\frac{8}{5}$, and hence $b = 3\left(-\frac{8}{5}\right) + 3 = -\frac{9}{5}$. Check: at $x = -1$, both sides equal $-2$; at $x = 2$, both sides equal $1$.</p>
    <p><em><strong>Method Takeaway:</strong> For piecewise elementary functions, state continuity on the open pieces first by Theorem 3.25, then enforce $\lim_{x\to x_k^-} f(x) = f(x_k) = \lim_{x\to x_k^+} f(x)$ at every boundary point $x_k$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 开区间内部均为多项式（由定理 3.25 自动连续），故全实轴连续充要于在两个分界点 $x = -1$ 与 $x = 2$ 处分别满足左极限 $=$ 右极限 $=$ 函数值。</p>
    <p>在开区间 $(-\infty, -1)$、$(-1, 2)$ 与 $(2, \infty)$ 内部，$f$ 均为多项式，由定理 3.25 自动连续。故当且仅当在分界点 $x = -1$ 与 $x = 2$ 处连续时全实轴连续：</p>
    <ul>
      <li><strong>在 $x = 2$ 处：</strong> $f(2) = \lim_{x\to 2^-} f(x) = 4 + 3a - b$，而 $\lim_{x\to 2^+} f(x) = 3(2) - 5 = 1$。令二者相等得 $4 + 3a - b = 1 \iff b = 3a + 3$。</li>
      <li><strong>在 $x = -1$ 处：</strong> $f(-1) = \lim_{x\to -1^-} f(x) = -a + 2b$，而 $\lim_{x\to -1^+} f(x) = (-1)^2 + 3a - b = 1 + 3a - b$。令二者相等得 $-a + 2b = 1 + 3a - b \iff 3b - 4a = 1$。</li>
    </ul>
    <p>将 $b = 3a + 3$ 代入 $3b - 4a = 1$：得 $3(3a + 3) - 4a = 1 \implies 5a + 9 = 1 \implies a = -\frac{8}{5}$，从而 $b = 3\left(-\frac{8}{5}\right) + 3 = -\frac{9}{5}$。代回检验：$x = -1$ 处左右均为 $-2$，$x = 2$ 处左右均为 $1$。</p>
    <p><em><strong>方法总结：</strong> 处理分段初等函数连续性时，务必先说明各开区间内部连续（定理 3.25），再逐个列写分界点的三合一等式并代回验算。</em></p>`
  },
  {
    id: "mfc-ch3-q5",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Thm. 3.21 Sequential Disproof vs. Squeeze Continuity",
    sourceTagZh: "强化改编题 · 定理 3.21 序列证伪 sin(1/x) vs 夹逼证明 x sin(1/x) 连续",
    questionEn: String.raw`<p>Consider the two functions defined on $\mathbb{R}$ by</p>
    $$g(x) = \begin{cases} \sin(1/x), & x \neq 0, \\ 0, & x = 0, \end{cases} \qquad\qquad h(x) = \begin{cases} x \sin(1/x), & x \neq 0, \\ 0, & x = 0. \end{cases}$$
    <ol>
      <li>Use the Sequential Characterisation of Continuity (Theorem 3.21) to prove that $g$ is <strong>not</strong> continuous at $0$ (in fact, $\lim_{x\to 0}\sin(1/x)$ does not exist for <em>any</em> choice of $g(0)$!).</li>
      <li>Prove directly from Definition 3.17 that $h$ <strong>is</strong> continuous at $0$.</li>
    </ol>`,
    questionZh: String.raw`<p>考察定义在 $\mathbb{R}$ 上的两个经典对比函数：</p>
    $$g(x) = \begin{cases} \sin(1/x), & x \neq 0, \\ 0, & x = 0, \end{cases} \qquad\qquad h(x) = \begin{cases} x \sin(1/x), & x \neq 0, \\ 0, & x = 0. \end{cases}$$
    <ol>
      <li>利用序列判别定理（定理 3.21）证明 $g$ 在 $x = 0$ 处<strong>不连续</strong>（且无论 $g(0)$ 改成什么实数都无法修复！）。</li>
      <li>直接根据连续性的 $\varepsilon$–$\delta$ 定义（定义 3.17）证明 $h$ 在 $x = 0$ 处<strong>连续</strong>。</li>
    </ol>`,
    hintEn: String.raw`In (1), choose sequences of positive inputs tending to $0$ such that $1/x_n$ lands on the peaks (or zeros) of $\sin$. In (2), use $|\sin(1/x)| \le 1$ to upper-bound $|h(x) - h(0)|$ by a simple linear expression in $|x|$, then choose $\delta$ accordingly.`,
    hintZh: String.raw`(1) 选取使倒数 $1/x_n$ 落在正弦波峰（及零点）处的正数点列趋于 $0$；(2) 利用 $|\sin(1/x)| \le 1$ 将误差 $|h(x) - h(0)|$ 放大为关于 $|x|$ 的简单一次式，再据此选取 $\delta$。`,
    answerShortEn: String.raw`(1) $x_n = \frac{1}{\pi/2 + 2n\pi} \to 0$ gives $g(x_n) = 1 \not\to 0 = g(0)$; (2) $|h(x) - 0| \le |x| < \varepsilon$ for $\delta = \varepsilon$.`,
    answerShortZh: String.raw`(1) 取 $x_n = \frac{1}{\pi/2 + 2n\pi} \to 0$ 得 $g(x_n) = 1 \not\to 0$；(2) 取 $\delta = \varepsilon$，由 $|h(x)| \le |x| < \varepsilon$ 即证连续。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Sample peaks and zeros of $\sin(1/x)$ near $0$ to break sequential continuity for $g$, whereas multiplying by the damping factor $x$ traps $|x\sin(1/x)| \le |x|$ for $h$.</p>
    <p><strong>1. Sequential disproof for $g$ at $0$:</strong> For $n \in \mathbb{N}$, define $x_n = \frac{1}{\frac{\pi}{2} + 2n\pi} \neq 0$. Since $\frac{\pi}{2} + 2n\pi \to +\infty$, Proposition 2.24 gives $x_n \to 0$. Yet for every $n \in \mathbb{N}$, $g(x_n) = \sin\left(\frac{\pi}{2} + 2n\pi\right) = 1 \to 1 \neq 0 = g(0)$. By Theorem 3.21, $g$ is not continuous at $0$. Moreover, for $y_n = \frac{1}{(n+1)\pi} \to 0$, $g(y_n) = \sin((n+1)\pi) = 0 \to 0 \neq 1$, so no redefinition of $g(0)$ can make $g$ continuous at $0$!</p>
    <p><strong>2. Direct $\varepsilon$–$\delta$ proof for $h$ at $0$:</strong> Let $\varepsilon > 0$ and choose $\delta := \varepsilon > 0$. Take any $x \in \mathbb{R}$ with $|x - 0| = |x| < \delta$. If $x = 0$, $|h(0) - h(0)| = 0 < \varepsilon$; if $x \neq 0$, since $|\sin(1/x)| \le 1$, we have $|h(x) - h(0)| = |x||\sin(1/x)| \le |x| < \delta = \varepsilon$. Hence $h$ is continuous at $0$. $\square$</p>
    <p><em><strong>Method Takeaway:</strong> Pure bounded oscillation $\sin(1/x)$ has an essential discontinuity at $0$, while multiplying by $|x|^p\ (p > 0)$ damps the amplitude to $0$ via $|x|^p |\sin(1/x)| \le |x|^p$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 对无阻尼振荡 $g(x) = \sin(1/x)$ 抽取波峰列与过零列证伪极限；对带阻尼因子 $x$ 的 $h(x) = x\sin(1/x)$ 则用 $|\sin(1/x)| \le 1$ 直接放缩振幅。</p>
    <p><strong>1. 用序列判别法证明 $g$ 在 $0$ 处不连续：</strong> 对 $n \in \mathbb{N}$ 取波峰点列 $x_n = \frac{1}{\frac{\pi}{2} + 2n\pi}$。因分母趋于 $+\infty$，由命题 2.24 知 $x_n \to 0$；然而 $g(x_n) = \sin\left(\frac{\pi}{2} + 2n\pi\right) = 1 \to 1 \neq 0 = g(0)$，由定理 3.21 知 $g$ 在 $0$ 处不连续。若另取过零点列 $y_n = \frac{1}{(n+1)\pi} \to 0$，又有 $g(y_n) = 0 \to 0 \neq 1$，故无论怎么修改 $g(0)$ 都无法修复该振荡间断点！</p>
    <p><strong>2. $\varepsilon$–$\delta$ 直接证 $h$ 在 $0$ 处连续：</strong> 任给 $\varepsilon > 0$，取 $\delta := \varepsilon > 0$。对任意满足 $|x - 0| < \delta$ 的 $x \in \mathbb{R}$：当 $x = 0$ 时 $|h(0) - 0| = 0 < \varepsilon$；当 $x \neq 0$ 时由 $|\sin(1/x)| \le 1$ 得 $|h(x) - h(0)| = |x||\sin(1/x)| \le |x| < \delta = \varepsilon$。故 $h$ 在 $0$ 处连续。 $\square$</p>
    <p><em><strong>方法总结：</strong> 证伪振荡间断优先找两条函数值趋于不同常数的点列；证明“无穷小 $\times$ 有界振荡”连续则直接对振荡项取绝对值上界 $1$（第 4 章还将对比 $x\sin(1/x)$ 与 $x^2\sin(1/x)$ 在 $0$ 处的可导性）。</em></p>`
  },
  {
    id: "mfc-ch3-q6",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Thm. 3.26 Extreme Value Theorem & Remark 3.33",
    sourceTagZh: "强化改编题 · 定理 3.26 最值定理前提辨析与注记 3.33 定义域连续性",
    questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong> (justify if True, give a concrete counterexample if False):</p>
    <ol>
      <li>Every continuous function $f : [0, \infty) \to \mathbb{R}$ on the closed interval $[0, \infty)$ attains a global maximum on $[0, \infty)$.</li>
      <li>The function $f : \mathbb{R} \setminus \{0\} \to \mathbb{R}$ given by $f(x) = \frac{1}{x}$ is continuous on its domain $\mathbb{R} \setminus \{0\}$.</li>
      <li>If $f : [0, 1] \to \mathbb{R}$ is bounded on $[0, 1]$, then $f$ attains a global maximum on $[0, 1]$.</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列三个命题的<strong>真假（True / False）</strong>（真则说明依据，假则构造具体反例）：</p>
    <ol>
      <li>闭区间 $[0, \infty)$ 上的任何连续函数 $f : [0, \infty) \to \mathbb{R}$ 必在 $[0, \infty)$ 上取到全局最大值。</li>
      <li>定义在去心实轴上的倒数函数 $f : \mathbb{R} \setminus \{0\} \to \mathbb{R},\ f(x) = \frac{1}{x}$ 在其定义域 $\mathbb{R} \setminus \{0\}$ 上是连续函数。</li>
      <li>若函数 $f : [0, 1] \to \mathbb{R}$ 在有界闭区间 $[0, 1]$ 上有界，则 $f$ 必在 $[0, 1]$ 上取到全局最大值。</li>
    </ol>`,
    hintEn: String.raw`(1) Check whether $[0, \infty)$ satisfies both interval hypotheses of Theorem 3.26 (closed AND bounded). (2) Review Remark 3.33 on continuity relative to the stated domain. (3) Test a bounded function on $[0, 1]$ that has a discontinuity at one endpoint.`,
    hintZh: String.raw`(1) 检查区间 $[0, \infty)$ 是否同时满足定理 3.26 的“闭”与“有界”两个条件；(2) 回顾注记 3.33 关于“在定义域 $D$ 上连续”的严格定义；(3) 试构造一个在 $[0, 1]$ 上有界但在右端点处间断的分段函数。`,
    answerShortEn: String.raw`1: False ($f(x) = \arctan x$ or $x$); 2: True (Remark 3.33); 3: False ($f(x) = x$ on $[0,1)$, $f(1) = 0$).`,
    answerShortZh: String.raw`1：假（反例 $\arctan x$ 或 $x$）；2：真（注记 3.33）；3：假（反例 $x<1$ 时取 $x$，$f(1)=0$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Check all three pillars of the Extreme Value Theorem (closed, bounded, continuous) for (1) and (3), and check membership $a \in D$ in Definition 3.17 for (2).</p>
    <ol>
      <li><strong>False:</strong> EVT (Theorem 3.26) requires the interval to be both closed <em>and bounded</em>! On $[0, \infty)$, $f(x) = \arctan x$ is continuous and even bounded ($\sup = \pi/2$), yet $\arctan x < \pi/2$ for all $x \ge 0$, so no global maximum is attained (or simply $f(x) = x$, which is unbounded above).</li>
      <li><strong>True:</strong> By Definition 3.17 and Remark 3.33, "continuous on $D$" means continuous at every $a \in D$. At every $a \in \mathbb{R} \setminus \{0\}$, the denominator $a \neq 0$, so $1/x$ is continuous at $a$ by Theorem 3.25! ($0 \notin D$, so continuity at $0$ is not part of continuity on $D$.)</li>
      <li><strong>False:</strong> Define $f : [0, 1] \to \mathbb{R}$ by $f(x) = x$ for $0 \le x < 1$ and $f(1) = 0$. Then $0 \le f(x) < 1$ on $[0, 1]$ (bounded, with $\sup f([0,1]) = 1$), yet $f(x) < 1$ everywhere, so $f$ has no global maximum because $f$ is discontinuous at $1$!</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> Dropping any one of "closed", "bounded", or "continuous" invalidates Theorem 3.26, and continuity on $D$ is always tested exclusively at points belonging to $D$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 紧扣闭区间最值定理（定理 3.26）的三大前提（有界、闭区间、连续）排查 (1)(3)，并依据定义 3.17 与注记 3.33 检验定义域归属。</p>
    <ol>
      <li><strong>False（假）：</strong> 定理 3.26 要求区间同时<strong>闭且有界</strong>！在无界区间 $[0, \infty)$ 上，即便是有界连续函数 $f(x) = \arctan x$（上确界为 $\pi/2$），因恒有 $\arctan x < \pi/2$，也永远取不到最大值（或直接取 $f(x)=x$）。</li>
      <li><strong>True（真）：</strong> 这是讲义<strong>注记 3.33</strong> 专门澄清的概念题！“在 $D$ 上连续”指在<strong>每一个 $a \in D$</strong> 处连续。由于 $0 \notin \mathbb{R}\setminus\{0\}$，而对一切 $a \neq 0$ 分母非零，由定理 3.25 知 $1/x$ 在每一点 $a \in \mathbb{R}\setminus\{0\}$ 均连续！</li>
      <li><strong>False（假）：</strong> 在 $[0, 1]$ 上构造分段函数：$0 \le x < 1$ 时 $f(x) = x$，且令 $f(1) = 0$。该函数在 $[0,1]$ 上有界（$0 \le f(x) < 1$，上确界为 $1$），但因在 $x = 1$ 处不连续，永远取不到最大值！</li>
    </ol>
    <p><em><strong>方法总结：</strong> 最值定理的三个前提（闭、有界、连续）缺一不可；判断“在定义域 $D$ 上连续”只检验 $a \in D$ 的点，不在 $D$ 内的点不构成间断。</em></p>`
  },
  {
    id: "mfc-ch3-q7",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 3.11 Asymptotics & Passing Limits Through Continuous g",
    sourceTagZh: "强化改编题 · 3.11 节正负无穷根式符号陷阱与连续穿极限计算",
    questionEn: String.raw`<p>Evaluate each limit carefully (watch signs when $x \to -\infty$!):</p>
    <p>(a) $\displaystyle\lim_{x\to -\infty} \frac{\sqrt{4x^2 + 3}}{2x - 5}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to \infty} \arctan\!\left(\frac{1 - 3x^2}{x^2 + 2}\right)$ &emsp;&emsp; (c) $\displaystyle\lim_{x\to 0^+} e^{-1/x}$</p>`,
    questionZh: String.raw`<p>细致计算下列无穷远或单侧极限（特别留心第 (a) 问 $x \to -\infty$ 时开根号的符号！）：</p>
    <p>(a) $\displaystyle\lim_{x\to -\infty} \frac{\sqrt{4x^2 + 3}}{2x - 5}$ &emsp;&emsp; (b) $\displaystyle\lim_{x\to \infty} \arctan\!\left(\frac{1 - 3x^2}{x^2 + 2}\right)$ &emsp;&emsp; (c) $\displaystyle\lim_{x\to 0^+} e^{-1/x}$</p>`,
    hintEn: String.raw`In (a), for $x < 0$, remember $\sqrt{x^2} = |x| = -x$, not $+x$. In (b), evaluate the inner rational limit by dividing top and bottom by $x^2$, then pass the limit through the continuous function $\arctan$ (Proposition 3.39). In (c), track the limiting behaviour of the exponent $u = -1/x$ as $x \to 0^+$.`,
    hintZh: String.raw`(a) 当 $x < 0$ 时注意 $\sqrt{x^2} = |x| = -x$（带负号）；(b) 先上下同除以 $x^2$ 求内层有理分式的极限，再利用 $\arctan$ 的连续性穿极限（命题 3.39）；(c) 分析当 $x \to 0^+$ 时指数 $u = -1/x$ 的变化趋势。`,
    answerShortEn: String.raw`(a) $-1$; (b) $-\arctan 3$ (i.e. $\arctan(-3)$); (c) $0$.`,
    answerShortZh: String.raw`(a) $-1$；(b) $\arctan(-3) = -\arctan 3$；(c) $0$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Extract $|x| = -x$ carefully for $x < 0$ in (a), apply Proposition 3.39 to the continuous outer function $\arctan$ in (b), and send the exponent $u = -1/x \to -\infty$ in (c).</p>
    <p><strong>(a) Sign trap at $-\infty$:</strong> For $x < 0$, $|x| = -x$, so $\sqrt{4x^2 + 3} = \sqrt{x^2(4 + 3/x^2)} = |x|\sqrt{4 + 3/x^2} = -x\sqrt{4 + 3/x^2}$. Dividing numerator and denominator by $x \neq 0$ gives</p>
    $$\frac{\sqrt{4x^2 + 3}}{2x - 5} = \frac{-x\sqrt{4 + 3/x^2}}{x(2 - 5/x)} = \frac{-\sqrt{4 + 3/x^2}}{2 - 5/x} \xrightarrow[x\to -\infty]{} \frac{-\sqrt{4 + 0}}{2 - 0} = \frac{-2}{2} = -1.$$
    <p><strong>(b)</strong> For $x > 0$, $\frac{1 - 3x^2}{x^2 + 2} = \frac{1/x^2 - 3}{1 + 2/x^2} \to -3$ as $x \to \infty$. Since $\arctan$ is continuous on all of $\mathbb{R}$ (Theorem 3.25), Proposition 3.39 yields $\lim_{x\to\infty}\arctan\!\left(\frac{1 - 3x^2}{x^2 + 2}\right) = \arctan(-3) = -\arctan 3$.</p>
    <p><strong>(c)</strong> Given $\varepsilon > 0$: if $\varepsilon \ge 1$, any $\delta > 0$ works since $0 < e^{-1/x} < 1 \le \varepsilon$ for all $x > 0$. If $0 < \varepsilon < 1$, then $\log\varepsilon < 0$, so $-\log\varepsilon = \log(1/\varepsilon) > 0$; choose $\delta = \frac{1}{\log(1/\varepsilon)} > 0$. Then $0 < x < \delta \implies \frac{1}{x} > \log(1/\varepsilon) \implies -\frac{1}{x} < \log\varepsilon \implies 0 < e^{-1/x} < \varepsilon$. (Equivalently, $-1/x \to -\infty$ as $x \to 0^+$ and $\lim_{u\to-\infty} e^u = 0$; note by contrast that from the left $\lim_{x\to 0^-} e^{-1/x} = +\infty$!) Hence $\lim_{x\to 0^+} e^{-1/x} = 0$.</p>
    <p><em><strong>Method Takeaway:</strong> Whenever $x \to -\infty$, factor $\sqrt{x^2 A(x)} = |x|\sqrt{A(x)} = -x\sqrt{A(x)}$ so you never drop a minus sign!</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (a) 问在 $x < 0$ 下严格按 $\sqrt{x^2} = |x| = -x$ 提取因子；第 (b) 问对内层有理极限套用命题 3.39 连续穿极限；第 (c) 问追踪单侧指数 $u = -1/x \to -\infty$。</p>
    <p><strong>(a) $x \to -\infty$ 开根号符号易错点：</strong> 当 $x < 0$ 时，$\sqrt{x^2} = |x| = -x$（绝不能直接提成 $+x$！），故 $\sqrt{4x^2 + 3} = -x\sqrt{4 + 3/x^2}$。分子分母同除以 $x$ 得：</p>
    $$\frac{\sqrt{4x^2 + 3}}{2x - 5} = \frac{-\sqrt{4 + 3/x^2}}{2 - 5/x} \xrightarrow[x\to -\infty]{} \frac{-\sqrt{4}}{2} = -1.$$
    <p><strong>(b)</strong> 先求内层有理分式极限：当 $x \to \infty$ 时 $\frac{1 - 3x^2}{x^2 + 2} = \frac{1/x^2 - 3}{1 + 2/x^2} \to -3$。由于 $\arctan$ 在 $\mathbb{R}$ 上处处连续（定理 3.25），由命题 3.39 得原极限 $= \arctan(-3) = -\arctan 3$。</p>
    <p><strong>(c)</strong> 任给 $\varepsilon > 0$：若 $\varepsilon \ge 1$，因对一切 $x > 0$ 恒有 $0 < e^{-1/x} < 1 \le \varepsilon$，任取 $\delta > 0$ 即可；若 $0 < \varepsilon < 1$，则 $\log(1/\varepsilon) = -\log\varepsilon > 0$，取 $\delta = \frac{1}{\log(1/\varepsilon)} > 0$，当 $0 < x < \delta$ 时有 $\frac{1}{x} > \log(1/\varepsilon) \implies -\frac{1}{x} < \log\varepsilon \implies 0 < e^{-1/x} < \varepsilon$。（等价地，当 $x \to 0^+$ 时指数 $u = -\frac{1}{x} \to -\infty$，结合标准极限 $\lim_{u\to-\infty} e^u = 0$ 立得右极限为 $0$；注意左极限 $\lim_{x\to 0^-} e^{-1/x} = +\infty$，左右行为截然相反！）故 $\lim_{x\to 0^+} e^{-1/x} = 0$。</p>
    <p><em><strong>方法总结：</strong> 凡遇到 $x \to -\infty$ 的偶次根式，第一步必写 $\sqrt{x^2} = |x| = -x$（或作换元 $t = -x \to +\infty$），彻底避免符号失误。</em></p>`
  },
  {
    id: "mfc-ch3-q8",
    type: "mcq",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 3.10 Classification of Discontinuities",
    sourceTagZh: "强化改编题 · 3.10 节可去间断、跳跃间断与无穷间断综合判别",
    questionEn: String.raw`<p>Extend $f(x) = \frac{x^2 - x}{|x - 1|}$ ($x \neq 1$) to $\mathbb{R}$ by setting $f(1) = 0$. What is the behaviour of $f$ at $x = 1$?</p>
    <ul>
      <li><strong>(A)</strong> $f$ is continuous at $x = 1$ because the numerator $x^2 - x$ vanishes at $x = 1$.</li>
      <li><strong>(B)</strong> $f$ has a removable discontinuity at $x = 1$ that can be repaired by redefining $f(1) = 1$.</li>
      <li><strong>(C)</strong> $f$ has a jump discontinuity at $x = 1$, with $\lim_{x\to 1^-} f(x) = -1$ and $\lim_{x\to 1^+} f(x) = 1$.</li>
      <li><strong>(D)</strong> $f$ has an infinite limit $\lim_{x\to 1} f(x) = +\infty$ because $|x - 1| \to 0$.</li>
    </ul>`,
    questionZh: String.raw`<p>在 $\mathbb{R}$ 上定义函数：当 $x \neq 1$ 时 $f(x) = \frac{x^2 - x}{|x - 1|}$，且补充定义 $f(1) = 0$。则 $f$ 在 $x = 1$ 处的真实性态为：</p>
    <ul>
      <li><strong>(A)</strong> 在 $x = 1$ 处连续，因为分子 $x^2 - x$ 在 $x = 1$ 处等于 $0$。</li>
      <li><strong>(B)</strong> 在 $x = 1$ 处是可去间断点，只需改定义 $f(1) = 1$ 即可修复连续性。</li>
      <li><strong>(C)</strong> 在 $x = 1$ 处是跳跃间断点，其中左极限 $\lim_{x\to 1^-} f(x) = -1$，右极限 $\lim_{x\to 1^+} f(x) = 1$。</li>
      <li><strong>(D)</strong> 因分母 $|x - 1| \to 0$，双侧极限为 $\lim_{x\to 1} f(x) = +\infty$。</li>
    </ul>`,
    hintEn: String.raw`Factor the numerator and split into the two one-sided regions $x > 1$ and $x < 1$ to remove the absolute value $|x - 1|$ before taking limits.`,
    hintZh: String.raw`将分子因式分解，并分 $x > 1$ 与 $x < 1$ 两侧去掉绝对值符号 $|x - 1|$，分别求左右单侧极限。`,
    answerShortEn: String.raw`(C)`,
    answerShortZh: String.raw`(C)`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Resolve $|x - 1|$ separately on $x > 1$ and $x < 1$ so the common factor $(x - 1)$ cancels with opposite signs on the two sides.</p>
    <p><strong>Correct choice: (C).</strong> Factor the numerator as $x^2 - x = x(x - 1)$:</p>
    <ul>
      <li>For $x > 1$, $|x - 1| = x - 1$, so $f(x) = \frac{x(x - 1)}{x - 1} = x \implies \lim_{x\to 1^+} f(x) = 1$.</li>
      <li>For $x < 1$, $|x - 1| = -(x - 1)$, so $f(x) = \frac{x(x - 1)}{-(x - 1)} = -x \implies \lim_{x\to 1^-} f(x) = -1$.</li>
    </ul>
    <p>Both one-sided limits are finite and unequal ($-1 \neq 1$), so $x = 1$ is a <strong>jump discontinuity</strong> that cannot be repaired by any choice of $f(1)$!</p>
    <p><em><strong>Method Takeaway:</strong> Expressions of the form $\frac{g(x)(x - a)}{|x - a|}$ with $g(a) \neq 0$ always have left limit $-g(a)$ and right limit $+g(a)$, producing a jump of size $2|g(a)|$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 按 $x > 1$ 与 $x < 1$ 分侧去掉绝对值 $|x - 1|$，约去 $(x - 1)$ 后比较左右单侧极限。</p>
    <p><strong>正确选项：(C)。</strong> 将分子因式分解为 $x(x - 1)$ 后分左右去绝对值：</p>
    <ul>
      <li>当 $x > 1$ 时，$|x - 1| = x - 1$，故 $f(x) = \frac{x(x-1)}{x-1} = x \implies \lim_{x\to 1^+} f(x) = 1$；</li>
      <li>当 $x < 1$ 时，$|x - 1| = -(x - 1)$，故 $f(x) = \frac{x(x-1)}{-(x-1)} = -x \implies \lim_{x\to 1^-} f(x) = -1$。</li>
    </ul>
    <p>左右单侧极限均有限但 $-1 \neq 1$，双侧极限不存在，属于标准的<strong>跳跃间断点</strong>，任何修改单点值 $f(1)$ 的企图都无法修复连续性！</p>
    <p><em><strong>方法总结：</strong> 凡含 $\frac{(x-a)}{|x-a|}$ 因子的分式，在 $x = a$ 两侧符号相反，若伴随因子极限 $g(a) \neq 0$ 则必形成跳跃间断点。</em></p>`
  },
  {
    id: "mfc-ch3-q9",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Adapted Practice · Thm. 3.24 ε–η–δ Composition Trap vs. Prop. 3.39",
    sourceTagZh: "强化改编题 · 复合函数极限反例（外层不连续时为何不能穿极限）",
    questionEn: String.raw`<p>Students often assume falsely that "if $\lim_{x\to a} u(x) = L$ and $\lim_{y\to L} g(y) = M$, then $\lim_{x\to a} g(u(x)) = M$ even when $g$ is NOT continuous at $L$".</p>
    <ol>
      <li>Disprove this false rule using $u(x) = 0$ on $\mathbb{R}$ and $g(y) = \begin{cases} 0, & y \neq 0, \\ 5, & y = 0 \end{cases}$ as $x \to 0$.</li>
      <li>State two distinct valid conditions (one from Proposition 3.39, and one punctured condition on $u(x)$) under which $\lim_{x\to a} g(u(x)) = M$ IS guaranteed.</li>
    </ol>`,
    questionZh: String.raw`<p>许多同学误以为：“只要 $\lim_{x\to a} u(x) = L$ 且 $\lim_{y\to L} g(y) = M$，即便外层函数 $g$ 在 $L$ 处不连续，也一定有 $\lim_{x\to a} g(u(x)) = M$。”</p>
    <ol>
      <li>利用常值内层函数 $u(x) = 0\ (x \in \mathbb{R})$ 与外层函数 $g(y) = \begin{cases} 0, & y \neq 0, \\ 5, & y = 0 \end{cases}$ 在 $x \to 0$ 处推翻上述错误猜想。</li>
      <li>给出两条不同的合法充分条件（一条来自命题 3.39，另一条对内层函数值 $u(x)$ 加去心限制），使得 $\lim_{x\to a} g(u(x))$ 确能安全计算。</li>
    </ol>`,
    hintEn: String.raw`Check what values $u(x)$ takes on a punctured neighbourhood $0 < |x - 0| < \delta$, and contrast that with what the punctured limit $\lim_{y\to L} g(y) = M$ ignores at $y = L$.`,
    hintZh: String.raw`检查在去心邻域 $0 < |x - 0| < \delta$ 内 $u(x)$ 的实际取值，并对比外层去心极限 $\lim_{y\to L} g(y) = M$ 排除了哪一个点。`,
    answerShortEn: String.raw`(1) $\lim u = 0$ and $\lim_{y\to 0} g(y) = 0$, yet $g(u(x)) = g(0) = 5 \to 5 \neq 0$; (2) Either $g$ is continuous at $L$ ($g(L)=M$), OR $u(x) \neq L$ on a punctured neighbourhood of $a$.`,
    answerShortZh: String.raw`(1) $\lim u = 0$ 且 $\lim_{y\to 0} g(y) = 0$，但 $g(u(x)) \equiv 5 \to 5 \neq 0$；(2) 外层 $g$ 在 $L$ 处连续（$g(L)=M$），或去心邻域内恒有 $u(x) \neq L$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Punctured inputs $x \neq a$ do NOT automatically produce punctured intermediate outputs $u(x) \neq L$; if $u(x) = L$ occurs near $a$, then $g(u(x))$ evaluates $g(L)$ rather than the punctured limit $M$.</p>
    <p><strong>1. Counterexample verification:</strong> Clearly $\lim_{x\to 0} u(x) = \lim_{x\to 0} 0 = 0 = L$, and since $g(y) = 0$ for all $y \neq 0$, the punctured limit is $\lim_{y\to 0} g(y) = 0 = M$. Yet for every $x \in \mathbb{R}$, $g(u(x)) = g(0) = 5$, so $\lim_{x\to 0} g(u(x)) = 5 \neq 0 = M$! Why? Because $\lim_{y\to L} g(y) = M$ only controls $0 < |y - L| < \eta$ ($y \neq L$), whereas $u(x)$ keeps hitting $y = L$!</p>
    <p><strong>2. Two valid sufficient conditions:</strong></p>
    <ul>
      <li><strong>Condition A (Proposition 3.39):</strong> $g$ is <strong>continuous at $L$</strong> (so $g(L) = M$; then $|y - L| < \eta \implies |g(y) - M| < \varepsilon$ holds even when $u(x) = L$!).</li>
      <li><strong>Condition B (Punctured range condition):</strong> $\lim_{y\to L} g(y) = M$ AND there exists $r > 0$ such that <strong>$u(x) \neq L$ whenever $0 < |x - a| < r$</strong> (so $0 < |u(x) - L| < \eta$ holds, never touching $y = L$). $\square$</li>
    </ul>
    <p><em><strong>Method Takeaway:</strong> Before substituting $y = u(x)$ inside a limit, verify either that the outer function $g$ is continuous at $L$ (Prop. 3.39) or that $u(x) \neq L$ on a punctured neighbourhood of $a$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 自变量去心 $x \neq a$ 并不能保证中间变量也去心 $u(x) \neq L$；一旦 $u(x)$ 取到 $L$，复合函数就会落入被外层去心极限忽略的单点异常值 $g(L)$。</p>
    <p><strong>1. 反例检验与病因剖析：</strong> 显然 $\lim_{x\to 0} u(x) = 0 = L$，且当 $y \neq 0$ 时 $g(y) = 0$，故去心极限 $\lim_{y\to 0} g(y) = 0 = M$。然而对一切 $x$，复合后恒有 $g(u(x)) = g(0) = 5$，故 $\lim_{x\to 0} g(u(x)) = 5 \neq 0$！病因在于：$\lim_{y\to L} g(y) = M$ 只管去心邻域 $0 < |y - L| < \eta$，而当 $0 < |x - a| < \delta$ 时内层 $u(x)$ 却可以等于 $L$，直接落到单点异值 $g(L)$ 上！</p>
    <p><strong>2. 两条严谨合法的充分条件：</strong></p>
    <ul>
      <li><strong>条件一（讲义命题 3.39）：</strong> 外层函数 $g$ <strong>在点 $L$ 处连续</strong>（即 $g(L) = M$，此时即便 $u(x) = L$ 也有 $|g(u(x)) - M| = 0 < \varepsilon$！）。</li>
      <li><strong>条件二（内层去心条件）：</strong> $\lim_{y\to L} g(y) = M$，且存在 $r > 0$ 使当 $0 < |x - a| < r$ 时<strong>恒有 $u(x) \neq L$</strong>（确保 $0 < |u(x) - L| < \eta$ 成立）。 $\square$</li>
    </ul>
    <p><em><strong>方法总结：</strong> 复合函数求极限（换元法）合法的两大支柱：要么外层函数在极限点连续（命题 3.39），要么内层函数在去心邻域上不取极限值 $L$。</em></p>`
  },
  {
    id: "mfc-ch3-q10",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Past Exam 2021–22 Q2(d) & 2023–24 Q3(a) · Squeeze Theorem with |x| & Sequential Non-Existence + Feedback",
    sourceTagZh: "2021–22 Q2(d) 与 2023–24 Q3(a) 期末真题 + 考官 Feedback · 含绝对值 |x| 夹逼证明与序列判别证伪",
    questionEn: String.raw`<p><strong>[2023–24 Q3(a), 8 marks &amp; 2021–22 Q2(d)]</strong> For each $m \in \mathbb{N}$, define $f_m : \mathbb{R} \to \mathbb{R}$ by</p>
    $$f_m(x) = \begin{cases} 0, & x \in \mathbb{Q}, \\ x^{-m}, & x \in \mathbb{R} \setminus \mathbb{Q}. \end{cases}$$
    <ol>
      <li>State the Squeeze Theorem for function limits as $x \to a$.</li>
      <li>Let $m, n \in \mathbb{N}$ with $n > m$. Using the Squeeze Theorem, prove that $\displaystyle\lim_{x\to 0} x^n f_m(x) = 0$. <em>(Pay special attention to the sign of $x$ for $x < 0$ vs. $x > 0$!)</em></li>
      <li>Explain why $\displaystyle\lim_{x\to 0} x^m f_m(x)$ does not exist, justifying your answer rigorously.</li>
    </ol>`,
    questionZh: String.raw`<p><strong>[2023–24 真题 Q3(a), 8 分 &amp; 2021–22 真题 Q2(d)]</strong> 对每个 $m \in \mathbb{N}$，定义函数 $f_m : \mathbb{R} \to \mathbb{R}$ 为：</p>
    $$f_m(x) = \begin{cases} 0, & x \in \mathbb{Q}, \\ x^{-m}, & x \in \mathbb{R} \setminus \mathbb{Q}. \end{cases}$$
    <ol>
      <li>准确叙述 $x \to a$ 时函数极限的夹逼定理（Squeeze Theorem）。</li>
      <li>设 $m, n \in \mathbb{N}$ 满足 $n > m$。利用夹逼定理证明 $\displaystyle\lim_{x\to 0} x^n f_m(x) = 0$（<em>注意 $x < 0$ 与 $x > 0$ 时不等式的符号！</em>）。</li>
      <li>严格证明极限 $\displaystyle\lim_{x\to 0} x^m f_m(x)$ 不存在。</li>
    </ol>`,
    hintEn: String.raw`(2) Bound $|x^n f_m(x)|$ uniformly on $\mathbb{R} \setminus \{0\}$ using absolute value bars (watch the sign when $x < 0$ and $n - m$ is odd!). (3) Approach $0$ separately along a non-zero rational sequence and a non-zero irrational sequence.`,
    hintZh: String.raw`(2) 在 $\mathbb{R} \setminus \{0\}$ 上先对 $|x^n f_m(x)|$ 加绝对值建立双侧不等式（切记当 $n-m$ 为奇数且 $x<0$ 时不加绝对值会变号）；(3) 分别沿一条非零有理数列与一条非零无理数列趋于 $0$ 考察函数值趋势。`,
    answerShortEn: String.raw`(1) $g(x) \le f(x) \le h(x)$ on punctured neighbourhood of $a$ with $\lim g = \lim h = L \implies \lim f = L$; (2) $-|x|^{n-m} \le x^n f_m(x) \le |x|^{n-m} \to 0$ ($n - m \ge 1$); (3) Along $q_k = 1/k \to 0$, $q_k^m f_m(q_k) = 0 \to 0$, whereas along $r_k = \sqrt{2}/k \to 0$, $r_k^m f_m(r_k) = 1 \to 1 \neq 0$.`,
    answerShortZh: String.raw`(1) 去心邻域内 $g(x) \le f(x) \le h(x)$ 且两侧同趋于 $L \implies \lim f = L$；(2) $-|x|^{n-m} \le x^n f_m(x) \le |x|^{n-m} \to 0$（$n - m \ge 1$）；(3) 沿有理列 $q_k = 1/k \to 0$ 函数值恒为 $0$，沿无理列 $r_k = \sqrt{2}/k \to 0$ 函数值恒为 $1 \neq 0$，故极限不存在。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Trap $x^n f_m(x)$ symmetrically between $-|x|^{n-m}$ and $+|x|^{n-m}$ when $n > m$, and sample rational vs. irrational sequences tending to $0$ when $n = m$.</p>
    <p><strong>1. Statement of the Squeeze Theorem (Function-Limit Analogue of Theorem 2.18):</strong> Let $f, g, h : D \to \mathbb{R}$ be defined on a punctured neighbourhood $D \setminus \{a\}$ of an accumulation point $a \in \mathbb{R}$. If $g(x) \le f(x) \le h(x)$ for all $x \in D \setminus \{a\}$, and $\lim_{x\to a} g(x) = \lim_{x\to a} h(x) = L \in \mathbb{R}$, then $\lim_{x\to a} f(x) = L$. <em>(2023–24 Examiner Feedback: do not forget to state the punctured domain where the inequality $g(x) \le f(x) \le h(x)$ holds!)</em></p>
    <p><strong>2. Squeeze Proof of $\lim_{x\to 0} x^n f_m(x) = 0$ for $n > m$:</strong> For any $x \in \mathbb{R} \setminus \{0\}$,</p>
    $$x^n f_m(x) = \begin{cases} 0, & x \in \mathbb{Q} \setminus \{0\}, \\ x^{n-m}, & x \in \mathbb{R} \setminus \mathbb{Q}. \end{cases}$$
    <p>In both cases, $|x^n f_m(x)| \le |x|^{n-m}$, which is equivalent to the two-sided inequality</p>
    $$-|x|^{n-m} \le x^n f_m(x) \le |x|^{n-m} \quad \forall x \in \mathbb{R} \setminus \{0\}.$$
    <p>Since $n, m \in \mathbb{N}$ with $n > m$, the exponent $n - m \ge 1$ is a positive integer, so $\lim_{x\to 0} |x|^{n-m} = 0$ and $\lim_{x\to 0} (-|x|^{n-m}) = 0$. By the Squeeze Theorem, $\lim_{x\to 0} x^n f_m(x) = 0$.<br>
    <em>(📋 2021–22 &amp; 2023–24 Examiner Feedback Warning: Writing $0 \le x^n f_m(x) \le x^{n-m}$ without absolute value bars loses marks because when $n - m$ is odd and $x < 0$, $x^{n-m} < 0$, making the inequality false!)</em></p>
    <p><strong>3. Non-existence of $\lim_{x\to 0} x^m f_m(x)$:</strong> For $x \neq 0$, $x^m f_m(x) = 0$ if $x \in \mathbb{Q}\setminus\{0\}$ and $x^m f_m(x) = x^m \cdot x^{-m} = 1$ if $x \in \mathbb{R}\setminus\mathbb{Q}$. Consider the two sequences in $\mathbb{R} \setminus \{0\}$:</p>
    $$q_k = \frac{1}{k} \in \mathbb{Q} \setminus \{0\} \quad \text{and} \quad r_k = \frac{\sqrt{2}}{k} \in \mathbb{R} \setminus \mathbb{Q} \qquad (k \in \mathbb{Z}_+).$$
    <p>Both sequences satisfy $\lim_{k\to\infty} q_k = 0$ and $\lim_{k\to\infty} r_k = 0$ with $q_k \neq 0, r_k \neq 0$, yet</p>
    $$\lim_{k\to\infty} q_k^m f_m(q_k) = \lim_{k\to\infty} 0 = 0 \neq 1 = \lim_{k\to\infty} 1 = \lim_{k\to\infty} r_k^m f_m(r_k).$$
    <p>By the sequential characterisation of limits (via Proposition 3.18 and Theorem 3.21), $\lim_{x\to 0} x^m f_m(x)$ does not exist. <em>(📋 2023–24 Examiner Feedback Note: Simply stating "$x^m f_m(x)$ is not continuous at $0$" does NOT earn full marks, because a function can be discontinuous at $0$ while still having a limit as $x \to 0$!)</em> $\square$</p>
    <p><em><strong>Method Takeaway:</strong> In two-sided limits as $x \to 0$, always wrap odd or general powers in absolute values ($-|x|^k \le \dots \le |x|^k$) so the Squeeze inequality holds for $x < 0$ as well as $x > 0$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 当 $n > m$ 时利用带绝对值的双侧不等式 $-|x|^{n-m} \le x^n f_m(x) \le |x|^{n-m}$ 夹逼；当 $n = m$ 时利用有理数点列与无理数点列给出不同的极限值证伪。</p>
    <p><strong>1. 函数极限夹逼定理（定理 2.18 的函数极限对应版本）：</strong> 设 $a \in \mathbb{R}$ 为 $D$ 的聚点，函数 $f, g, h$ 在去心邻域 $D \setminus \{a\}$ 上有定义。若对一切 $x \in D \setminus \{a\}$ 满足 $g(x) \le f(x) \le h(x)$，且 $\lim_{x\to a} g(x) = \lim_{x\to a} h(x) = L \in \mathbb{R}$，则 $\lim_{x\to a} f(x) = L$。（<em>📋 2023–24 考官反馈：叙述定理时切勿漏写不等式成立的去心定义域范围！</em>）</p>
    <p><strong>2. 当 $n > m$ 时用夹逼定理证 $\lim_{x\to 0} x^n f_m(x) = 0$：</strong> 对任意 $x \in \mathbb{R} \setminus \{0\}$，有：</p>
    $$x^n f_m(x) = \begin{cases} 0, & x \in \mathbb{Q} \setminus \{0\}, \\ x^{n-m}, & x \in \mathbb{R} \setminus \mathbb{Q}. \end{cases}$$
    <p>无论 $x$ 为有理数还是无理数，恒有 $|x^n f_m(x)| \le |x|^{n-m}$，展开即为对一切 $x \neq 0$ 成立的双侧不等式：</p>
    $$-|x|^{n-m} \le x^n f_m(x) \le |x|^{n-m}.$$
    <p>因 $n, m \in \mathbb{N}$ 且 $n > m$，指数 $n - m \ge 1$ 为正整数，故当 $x \to 0$ 时 $\pm |x|^{n-m} \to 0$。由夹逼定理立得 $\lim_{x\to 0} x^n f_m(x) = 0$。<br>
    <em>（📋 2021–22 &amp; 2023–24 考官连续两年重点扣分警示：许多考生直接写 $0 \le x^n f_m(x) \le x^{n-m}$ 或 $-x \le x\sin(1/x) \le x$ 而忘了加绝对值 $|x|$——当 $x < 0$ 且幂次为奇数时，$x^{n-m} < 0$，不等号方向完全错误！）</em></p>
    <p><strong>3. 用序列判别法证 $\lim_{x\to 0} x^m f_m(x)$ 不存在：</strong> 当 $x \neq 0$ 时，有理点处 $x^m f_m(x) = 0$，无理点处 $x^m f_m(x) = x^m \cdot x^{-m} = 1$。取两条趋于 $0$ 的非零点列（$k \in \mathbb{Z}_+$）：</p>
    $$q_k = \frac{1}{k} \in \mathbb{Q} \setminus \{0\} \to 0, \qquad r_k = \frac{\sqrt{2}}{k} \in \mathbb{R} \setminus \mathbb{Q} \to 0.$$
    <p>对应的函数值数列极限分别为 $\lim_{k\to\infty} q_k^m f_m(q_k) = 0$ 与 $\lim_{k\to\infty} r_k^m f_m(r_k) = 1 \neq 0$。由函数极限的序列判别法（结合命题 3.18 与定理 3.21），$\lim_{x\to 0} x^m f_m(x)$ 不存在。（<em>📋 2023–24 考官反馈提醒：只写“函数在 $0$ 处不连续”不能等同于“$x \to 0$ 的去心极限不存在”，必须证明去心极限本身不存在！</em>） $\square$</p>
    <p><em><strong>方法总结：</strong> 双侧极限 $x \to 0$ 的夹逼放缩务必加绝对值写成 $-|x|^k \le \dots \le |x|^k$，确保在负半轴 $x < 0$ 上不等式同样成立。</em></p>`
  },
  {
    id: "mfc-ch3-q11",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Past Exam 2021–22 Q5(a)–(c) · Rational/Irrational Continuity, Density of ℚ & [Legacy Enrichment] IVT Fixed-Point Theorem",
    sourceTagZh: "2021–22 Q5(a)–(c) 期末真题全题 · 有理/无理分段连续性、有理数稠密唯一性定理与【旧卷拓展】介值不动点定理",
    questionEn: String.raw`<p><strong>[2021–22 Question 5, 17 marks total + Examiner Feedback]</strong></p>
    <ol>
      <li><strong>(a) [6 marks]</strong> Let $f : \mathbb{R} \to \mathbb{R}$ be given by $f(x) = \begin{cases} x^2, & \text{if } x \in \mathbb{Q}, \\ x^3, & \text{if } x \notin \mathbb{Q}. \end{cases}$ State all values of $x \in \mathbb{R}$ for which $f$ is continuous at $x$, and prove rigorously why $f$ is continuous at those points and discontinuous at all other points.</li>
      <li><strong>(b) [5 marks]</strong> Let $f : \mathbb{R} \to \mathbb{R}$ and $g : \mathbb{R} \to \mathbb{R}$ be continuous functions. Assume that $f(x) = g(x)$ for all $x \in \mathbb{Q}$. Prove that $f(x) = g(x)$ for all $x \in \mathbb{R}$.</li>
      <li><strong>(c) [6 marks — Legacy J1RAC Enrichment: IVT Supplied]</strong> Let $f : [0, 1] \to [0, 1]$ be a continuous function. Prove that there exists $x \in [0, 1]$ such that $f(x) = x$, assuming without proof the Intermediate Value Theorem.</li>
    </ol>`,
    questionZh: String.raw`<p><strong>[2021–22 真题第 5 大题全题, 17 分 + 考官 Feedback]</strong></p>
    <ol>
      <li><strong>(a) [6 分]</strong> 设 $f : \mathbb{R} \to \mathbb{R}$ 定义为 $f(x) = \begin{cases} x^2, & x \in \mathbb{Q}, \\ x^3, & x \notin \mathbb{Q}. \end{cases}$ 指出使得 $f$ 在点 $x$ 处连续的全部实数 $x \in \mathbb{R}$，并严格证明 $f$ 在这些点处连续、在其余点处不连续。</li>
      <li><strong>(b) [5 分]</strong> 设 $f : \mathbb{R} \to \mathbb{R}$ 与 $g : \mathbb{R} \to \mathbb{R}$ 均为连续函数。假设对一切有理数 $x \in \mathbb{Q}$ 均有 $f(x) = g(x)$，证明：对一切实数 $x \in \mathbb{R}$ 均有 $f(x) = g(x)$。</li>
      <li><strong>(c) [6 分 —— 旧卷 J1RAC 拓展：原卷给定免证引用介值定理 IVT]</strong> 设 $f : [0, 1] \to [0, 1]$ 为连续函数。在无需证明介值定理（IVT）的前提下，证明：存在 $x \in [0, 1]$ 使得 $f(x) = x$。</li>
    </ol>`,
    hintEn: String.raw`(a) Equate the two branch formulas to find the candidate points of continuity; bound $|f(x) - f(a)|$ via Squeeze where they agree, and use rational/irrational sequences where they differ. (b) Approximate an arbitrary $x \in \mathbb{R}$ by a rational sequence using the density of $\mathbb{Q}$ and apply Theorem 3.21. (c) Construct a continuous auxiliary function whose zeros correspond to $f(x) = x$, and inspect its signs at the endpoints $0$ and $1$.`,
    hintZh: String.raw`(a) 令两支解析式相等找出候选连续点：相等处对 $|f(x) - f(a)|$ 用夹逼定理证连续，不等处取有理与无理逼近列证不连续；(b) 对任意实数 $x \in \mathbb{R}$，利用有理数稠密性取有理数列逼近并调用定理 3.21；(c) 构造一个零点恰好对应 $f(x) = x$ 的连续辅助函数，检验其在端点 $0$ 与 $1$ 处的符号。`,
    answerShortEn: String.raw`(a) Continuous at $x = 0$ and $x = 1$ only (where $x^2 = x^3$); (b) Pick $q_n \in \mathbb{Q}$ with $q_n \to x$; by sequential continuity $f(x) = \lim f(q_n) = \lim g(q_n) = g(x)$; (c) Set $h(x) = f(x) - x$ on $[0, 1]$; $h(0) = f(0) \ge 0$ and $h(1) = f(1) - 1 \le 0$, so IVT gives $c \in [0, 1]$ with $h(c) = 0$.`,
    answerShortZh: String.raw`(a) 仅在 $x = 0$ 与 $x = 1$ 处连续（恰为 $x^2 = x^3$ 的根）；(b) 对任意 $x \in \mathbb{R}$ 取有理数列 $q_n \to x$，由序列连续性得 $f(x) = \lim f(q_n) = \lim g(q_n) = g(x)$；(c) 令 $h(x) = f(x) - x$，由 $h(0) = f(0) \ge 0$ 且 $h(1) = f(1) - 1 \le 0$ 及介值定理即得 $h(c) = 0$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because both $\mathbb{Q}$ and $\mathbb{R} \setminus \mathbb{Q}$ are dense in $\mathbb{R}$, rational/irrational piecewise functions are continuous precisely where their continuous branches intersect, continuous functions are uniquely determined by their values on $\mathbb{Q}$, and fixed points $f(x) = x$ are zeros of $h(x) = f(x) - x$.</p>
    <p><strong>(a) Continuity of $f(x) = x^2\ (x \in \mathbb{Q}),\ x^3\ (x \notin \mathbb{Q})$ [6 marks]:</strong></p>
    <p><strong>Claim:</strong> $f$ is continuous at $a \in \mathbb{R}$ if and only if $a \in \{0, 1\}$ (the solutions to $a^2 = a^3$).</p>
    <ul>
      <li><strong>Proof of continuity at $a = 0$ and $a = 1$:</strong> Fix $a \in \{0, 1\}$, so $a^2 = a^3 = f(a)$. For every $x \in \mathbb{R}$, since $f(x)$ equals either $x^2$ or $x^3$, we have
      $$0 \le |f(x) - f(a)| \le |x^2 - a^2| + |x^3 - a^3|.$$
      Since the polynomials $x^2$ and $x^3$ are continuous at $a$, $\lim_{x\to a}\big(|x^2 - a^2| + |x^3 - a^3|\big) = 0 + 0 = 0$. By the Squeeze Theorem, $\lim_{x\to a} |f(x) - f(a)| = 0$, i.e. $\lim_{x\to a} f(x) = f(a)$, so $f$ is continuous at $a = 0$ and $a = 1$.</li>
      <li><strong>Proof of discontinuity at $a \notin \{0, 1\}$:</strong> For any $a \notin \{0, 1\}$, we have $a^2 \neq a^3$. By the density of $\mathbb{Q}$ and $\mathbb{R} \setminus \mathbb{Q}$ in $\mathbb{R}$, choose a rational sequence $q_n \in \mathbb{Q}$ with $q_n \to a$ (e.g. decimal truncations) and an irrational sequence $r_n \in \mathbb{R} \setminus \mathbb{Q}$ with $r_n \to a$. Then $\lim_{n\to\infty} f(q_n) = \lim_{n\to\infty} q_n^2 = a^2$ while $\lim_{n\to\infty} f(r_n) = \lim_{n\to\infty} r_n^3 = a^3 \neq a^2$. By the Sequential Characterisation of Continuity (Theorem 3.21), $f$ is not continuous at $a$.</li>
    </ul>
    <p><strong>(b) Agreement on $\mathbb{Q}$ Implies Agreement on $\mathbb{R}$ [5 marks]:</strong> Let $x \in \mathbb{R}$ be arbitrary. By the density of $\mathbb{Q}$ in $\mathbb{R}$ (choose $q_n \in \mathbb{Q} \cap (x - 1/n, x + 1/n)$), there exists a sequence $(q_n)$ of rational numbers such that $\lim_{n\to\infty} q_n = x$. Since $q_n \in \mathbb{Q}$, the hypothesis gives $f(q_n) = g(q_n)$ for every $n \in \mathbb{Z}_+$. Since $f$ and $g$ are continuous at $x$, the Sequential Characterisation of Continuity (Theorem 3.21) yields</p>
    $$f(x) = \lim_{n\to\infty} f(q_n) = \lim_{n\to\infty} g(q_n) = g(x).$$
    <p><em>(📋 2021–22 Examiner Feedback Note: Always approximate an arbitrary real/irrational $x$ by rational numbers $q_n \in \mathbb{Q}$ where $f(q_n) = g(q_n)$ is already known—some students tried the reverse, approximating rationals by irrationals, which does not use the hypothesis $f|_{\mathbb{Q}} = g|_{\mathbb{Q}}$!)</em></p>
    <p><strong>(c) Fixed Point on $[0, 1]$ via IVT [6 marks — Legacy 2018–26 J1RAC Exam Enrichment; Omitted from 2026–27 Notes p. 38]:</strong></p>
    <p><em>Statement of the Intermediate Value Theorem (supplied in 2021–22 Q5(c)):</em> If $h : [a, b] \to \mathbb{R}$ is continuous on $[a, b]$ and $y_0 \in \mathbb{R}$ lies between $h(a)$ and $h(b)$, then there exists $c \in [a, b]$ such that $h(c) = y_0$. <em>(Note: 2026–27 J1MFC Notes Sec. 3.9 p. 38 omits general IVT, retaining Theorem 3.26 EVT and Theorem 3.27 that $f(I)$ is an interval when $f$ is continuous and strictly monotone.)</em></p>
    <p>Define the auxiliary function $h : [0, 1] \to \mathbb{R}$ by $h(x) = f(x) - x$. Since $f$ and $x \mapsto x$ are continuous on $[0, 1]$, $h$ is continuous on the closed interval $[0, 1]$ (Theorem 3.23). Because the codomain of $f$ is $[0, 1]$, we have $0 \le f(x) \le 1$ for all $x \in [0, 1]$; in particular, at the endpoints,</p>
    $$h(0) = f(0) - 0 \ge 0 \quad \text{and} \quad h(1) = f(1) - 1 \le 0.$$
    <p>If $h(0) = 0$, then $x = 0$ satisfies $f(0) = 0$; if $h(1) = 0$, then $x = 1$ satisfies $f(1) = 1$. Otherwise $h(1) < 0 < h(0)$, so by the Intermediate Value Theorem (with $y_0 = 0$) there exists $c \in (0, 1) \subset [0, 1]$ such that $h(c) = 0$, i.e. $f(c) = c$. <em>(📋 2021–22 Examiner Feedback Warning: Do NOT confuse IVT with MVT, and do NOT assume $f : [0, 1] \to [0, 1]$ is automatically surjective!)</em> $\square$</p>
    <p><em><strong>Method Takeaway:</strong> Whenever a problem supplies IVT (legacy exam enrichment), turn $f(x) = g(x)$ on $[a, b]$ into a zero-finding problem for $h(x) = f(x) - g(x)$ and check the $= 0$ endpoint cases explicitly; within the 2026–27 J1MFC syllabus, use Theorem 3.27 whenever $h$ is strictly monotone!</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 利用 $\mathbb{Q}$ 与 $\mathbb{R}\setminus\mathbb{Q}$ 的双稠密性处理 (a)(b)；在 (c) 中将不动点方程 $f(x) = x$ 转化为辅助连续函数 $h(x) = f(x) - x$ 的零点问题并套用介值定理。</p>
    <p><strong>(a) 有理/无理分段函数的连续点集判定与证明 [6 分]：</strong></p>
    <p><strong>结论：</strong> $f$ 在 $a \in \mathbb{R}$ 处连续当且仅当 $a^2 = a^3$，即 $a = \mathbf{0}$ 或 $a = \mathbf{1}$。</p>
    <ul>
      <li><strong>证明在 $a \in \{0, 1\}$ 处连续：</strong> 当 $a \in \{0, 1\}$ 时，$a^2 = a^3 = f(a)$。对任意 $x \in \mathbb{R}$，由于 $f(x)$ 要么等于 $x^2$ 要么等于 $x^3$，恒有：
      $$0 \le |f(x) - f(a)| \le |x^2 - a^2| + |x^3 - a^3|.$$
      因多项式 $x^2$ 与 $x^3$ 在 $a$ 处连续，当 $x \to a$ 时右侧上界趋于 $0 + 0 = 0$。由夹逼定理得 $\lim_{x\to a}|f(x) - f(a)| = 0$，即 $\lim_{x\to a} f(x) = f(a)$，故 $f$ 在 $0$ 和 $1$ 处连续。</li>
      <li><strong>证明在 $a \notin \{0, 1\}$ 处不连续：</strong> 当 $a \notin \{0, 1\}$ 时，$a^2 \neq a^3$。由有理数与无理数在 $\mathbb{R}$ 中的稠密性，取有理数列 $q_n \in \mathbb{Q}$ 使 $q_n \to a$，并取无理数列 $r_n \in \mathbb{R}\setminus\mathbb{Q}$ 使 $r_n \to a$。则 $\lim_{n\to\infty} f(q_n) = \lim_{n\to\infty} q_n^2 = a^2$，而 $\lim_{n\to\infty} f(r_n) = \lim_{n\to\infty} r_n^3 = a^3 \neq a^2$。由连续性的序列判别法（定理 3.21），$f$ 在 $a \notin \{0, 1\}$ 处不连续。</li>
    </ul>
    <p><strong>(b) 连续函数在有理数集 $\mathbb{Q}$ 上相等则全实轴相等 [5 分]：</strong> 任取 $x \in \mathbb{R}$。由有理数集 $\mathbb{Q}$ 在 $\mathbb{R}$ 中的稠密性（对每个 $n \in \mathbb{Z}_+$ 在开区间 $(x - 1/n, x + 1/n)$ 中取有理数 $q_n \in \mathbb{Q}$），存在有理数列 $(q_n) \subset \mathbb{Q}$ 满足 $\lim_{n\to\infty} q_n = x$。因 $q_n \in \mathbb{Q}$，由题设恒有 $f(q_n) = g(q_n)$。又因 $f$ 与 $g$ 在点 $x$ 处连续，由连续性的序列判别法（定理 3.21）立得：</p>
    $$f(x) = \lim_{n\to\infty} f(q_n) = \lim_{n\to\infty} g(q_n) = g(x).$$
    <p><em>（📋 2021–22 考官反馈点拨：关键是用已知 $f=g$ 的有理数列去逼近任意实数/无理数！部分考生反过来写“用无理数逼近有理数”，完全用不上题设条件 $f|_{\mathbb{Q}} = g|_{\mathbb{Q}}$！）</em></p>
    <p><strong>(c) 闭区间 $[0, 1]$ 自映射的不动点存在性证明 [6 分 —— 2018–26 旧卷 J1RAC 拓展知识；2026–27 现行讲义 p. 38 已略去 IVT]：</strong></p>
    <p><em>介值定理（IVT，原卷题干给定免证引用）陈述：</em> 若 $h : [a, b] \to \mathbb{R}$ 在闭区间 $[a, b]$ 上连续，且 $y_0$ 介于 $h(a)$ 与 $h(b)$ 之间，则存在 $c \in [a, b]$ 使得 $h(c) = y_0$。<em>（注：2026–27 现行 J1MFC 讲义 3.9 节 p. 38 已删去一般介值定理，仅保留最值定理 3.26 与严格单调连续函数把区间映为区间的定理 3.27。）</em></p>
    <p>构造辅助函数 $h : [0, 1] \to \mathbb{R},\ h(x) = f(x) - x$。因 $f(x)$ 与 $x$ 均在闭区间 $[0, 1]$ 上连续，故 $h$ 在 $[0, 1]$ 上连续（定理 3.23）。又因 $f : [0, 1] \to [0, 1]$ 的取值落在 $[0, 1]$ 内，必有 $0 \le f(0) \le 1$ 且 $0 \le f(1) \le 1$，从而在两端点处：</p>
    $$h(0) = f(0) - 0 \ge 0, \qquad h(1) = f(1) - 1 \le 0.$$
    <p>若 $h(0) = 0$ 或 $h(1) = 0$，则 $x = 0$ 或 $x = 1$ 即为满足 $f(x) = x$ 的不动点；若 $h(0) > 0$ 且 $h(1) < 0$，则对目标值 $y_0 = 0$ 应用介值定理知必存在 $c \in (0, 1) \subset [0, 1]$ 使得 $h(c) = 0$，即 $f(c) = c$。<em>（📋 2021–22 考官反馈警示：切勿把介值定理 IVT 和中值定理 MVT 搞混，也不要默认 $f:[0,1]\to[0,1]$ 一定是满射——常值函数 $f(x)=1/2$ 虽非满射，但照样有不动点 $x=1/2$！）</em> $\square$</p>
    <p><em><strong>方法总结：</strong> 在给出介值定理（旧卷拓展）的题目中，令 $h(x) = f(x) - g(x)$ 并先单独讨论端点取零的情形再对异号情形用 IVT；在 2026–27 现行考纲内，当函数连续且严格单调时可直接调用定理 3.27（区间之像仍为区间）！</em></p>`
  },
  {
    id: "mfc-ch3-q12",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Past Exam 2024–25 Q2(c) & 2025–26 Q2(a),(c) · K-Lipschitz Contractions & Limit Excerpt Diagnostics",
    sourceTagZh: "2024–25 Q2(c) 与 2025–26 Q2(a),(c) 期末真题 · K-Lipschitz 压缩映射不动点与无穷极限错解诊断",
    questionEn: String.raw`<p>Solve the following two recent Real Analysis examination problems (2024–25 &amp; 2025–26):</p>
    <ol>
      <li><strong>[2025–26 Q2(a) &amp; Q2(c) Excerpt Diagnostics]</strong> Diagnose every error in the following two student excerpts and provide a fully rigorous version of each:<br>
      <em>Excerpt (a):</em> "$\lim_{x\to -\infty} \big(e^{-2x} + (e^x + 2)\sin x\big) = \lim_{x\to -\infty} e^{-2x} + \lim_{x\to -\infty} (e^x + 2)\sin x \ge +\infty - 3 = +\infty$."<br>
      <em>Excerpt (c):</em> "For $x_n = \frac{\pi}{2} + 2\pi n \to +\infty$ and $y_n = -\frac{\pi}{2} + 2\pi n \to +\infty$, $\lim \sin(x_n) = 1$ and $\lim \sin(y_n) = -1$, and so $\lim_{n\to+\infty} x_n \neq \lim_{n\to+\infty} y_n$. Thus $\sin$ has no limit at $+\infty$."</li>
      <li><strong>[2024–25 Q2(c)(i)–(ii), Contraction Mapping + Examiner Feedback]</strong> Let $f : \mathbb{R} \to \mathbb{R}$ be $K$-Lipschitz for some $0 \le K < 1$, i.e. $|f(y) - f(x)| \le K|y - x|$ for all $x, y \in \mathbb{R}$.<br>
      (i) Prove (without using derivatives or sequences!) that $f$ has at most one fixed point ($f(x) = x$).<br>
      (ii) Let $x_0 \in \mathbb{R}$ and $x_{n+1} = f(x_n)$ for $n \in \mathbb{N}$. Prove that $f$ is continuous on $\mathbb{R}$, and deduce that if $(x_n)$ converges to $l \in \mathbb{R}$, then $l$ is a fixed point of $f$.</li>
    </ol>`,
    questionZh: String.raw`<p>完成以下来自 2024–25 与 2025–26 最新两届期末真题的错解诊断与压缩映射不动点证明：</p>
    <ol>
      <li><strong>[2025–26 真题 Q2(a) &amp; Q2(c) 考官错题诊断]</strong> 找出下列两段学生答卷摘录中的全部逻辑与书写错误，并写出规范严谨证明：<br>
      <em>摘录 (a)：</em> “$\lim_{x\to -\infty} \big(e^{-2x} + (e^x + 2)\sin x\big) = \lim_{x\to -\infty} e^{-2x} + \lim_{x\to -\infty} (e^x + 2)\sin x \ge +\infty - 3 = +\infty$。”<br>
      <em>摘录 (c)：</em> “取 $x_n = \frac{\pi}{2} + 2\pi n \to +\infty$ 与 $y_n = -\frac{\pi}{2} + 2\pi n \to +\infty$，有 $\lim \sin(x_n) = 1$ 及 $\lim \sin(y_n) = -1$，故 $\lim_{n\to+\infty} x_n \neq \lim_{n\to+\infty} y_n$。由极限的序列刻画知 $\sin$ 在 $+\infty$ 处极限不存在。”</li>
      <li><strong>[2024–25 真题 Q2(c)(i)–(ii) + 考官 Feedback 警示]</strong> 设 $f : \mathbb{R} \to \mathbb{R}$ 对某个 $0 \le K < 1$ 满足 $K$-Lipschitz 条件，即对一切 $x, y \in \mathbb{R}$ 有 $|f(y) - f(x)| \le K|y - x|$。<br>
      (i) 证明（严禁使用导数 $f'$ 或后续递推数列 $x_n$！）：$f$ <strong>至多有一个</strong>不动点（即满足 $f(x) = x$ 的点）。<br>
      (ii) 任取 $x_0 \in \mathbb{R}$，定义 $x_{n+1} = f(x_n)\ (n \in \mathbb{N})$。先证明 $f$ 在 $\mathbb{R}$ 上连续，再由此证明：若数列 $(x_n)$ 收敛于 $l \in \mathbb{R}$，则 $l$ 必为 $f$ 的不动点。</li>
    </ol>`,
    hintEn: String.raw`(1a) Check whether each limit on the right-hand side exists and is finite before splitting a sum; bound the expression on $x \le 0$ BEFORE taking limits. (1c) Check carefully which two sequences are being compared in the second-to-last sentence. (2i) Suppose $x$ and $y$ are both fixed points and apply the $K$-Lipschitz inequality directly with $0 \le K < 1$.`,
    hintZh: String.raw`(1a) 检查拆开后的两个分极限是否有限存在，应在取极限之前先对 $x \le 0$ 上的函数本身建立下界不等式；(1c) 仔细核对倒数第二句不等号两边写的是自变量数列还是函数值数列；(2i) 设 $x, y$ 均为不动点，直接代入 $K$-Lipschitz 条件并利用 $0 \le K < 1$ 化简。`,
    answerShortEn: String.raw`(1a) Flaws: splits $\lim(A+B)$ when Neither limit is finite and $\lim(e^x+2)\sin x$ DNE, and writes $\lim \ge +\infty - 3$; fix by bounding $e^{-2x} + (e^x+2)\sin x \ge e^{-2x} - 3 \to +\infty$ for $x \le 0$. (1c) Flaw: wrote $\lim x_n \neq \lim y_n$ instead of $\lim \sin(x_n) \neq \lim \sin(y_n)$. (2) (i) $|x-y| = |f(x)-f(y)| \le K|x-y| \implies (1-K)|x-y| \le 0 \implies x=y$; (ii) $\delta = \varepsilon$ (or $\varepsilon/(K+1)$) gives continuity, so $l = \lim x_{n+1} = \lim f(x_n) = f(l)$.`,
    answerShortZh: String.raw`(1a) 错误：强拆不存在的极限 $\lim(e^x+2)\sin x$ 且把 $+\infty$ 当实数做不等式运算；应先在 $x \le 0$ 上放缩 $e^{-2x}+(e^x+2)\sin x \ge e^{-2x}-3 \to +\infty$；(1c) 错误：把 $\lim \sin(x_n) \neq \lim \sin(y_n)$ 错写成 $\lim x_n \neq \lim y_n$；(2) (i) $(1-K)|x-y| \le 0 \implies x=y$；(ii) 先证 $f$ 连续，再由 $l = \lim x_{n+1} = \lim f(x_n) = f(l)$ 得证。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Never apply finite limit laws to oscillating or infinite terms (bound the function pointwise first!), check sequence vs. output symbols carefully in sequential disproofs, and use $|f(y) - f(x)| \le K|y - x|$ directly for both uniqueness ($K < 1$) and continuity ($\delta = \varepsilon$).</p>
    <p><strong>1. Diagnosis &amp; Rigorous Fix for 2025–26 Q2(a) &amp; Q2(c):</strong></p>
    <ul>
      <li><strong>Excerpt (a) is NOT completely correct:</strong>
        <br><em>Flaw 1:</em> The student wrote $\lim(A + B) = \lim A + \lim B$, which is invalid because $\lim_{x\to -\infty} e^{-2x} = +\infty$ is not finite AND $\lim_{x\to -\infty} (e^x + 2)\sin x$ <strong>does not exist at all</strong> (since $e^x \to 0$ while $2\sin x$ oscillates between $-2$ and $2$)! Writing $\lim_{x\to -\infty} (e^x + 2)\sin x$ as part of an equation is meaningless.
        <br><em>Flaw 2:</em> Writing $\lim_{x\to -\infty}(\dots) \ge +\infty - 3 = +\infty$ assumes the limit on the left already exists before proving it, and treats $+\infty$ as a real number inside an inequality.
        <br><em>Rigorous Proof (directly from Definition 3.36):</em> For all $x \le 0$, we have $0 < e^x \le 1$ and $-1 \le \sin x \le 1$, so $(e^x + 2)\sin x \ge -(e^x + 2) \ge -3$, giving
        $$e^{-2x} + (e^x + 2)\sin x \ge e^{-2x} - 3 \qquad \forall x \le 0.$$
        Now let $M \in \mathbb{R}$ be arbitrary, set $K := \max\{1, M + 3\} > 0$, and define the threshold $R := \min\bigl\{0,\ -\frac{1}{2}\log K\bigr\} \le 0$. Whenever $x < R$, we have both $x \le 0$ and $-2x > \log K$, so strict increasingness of $\exp$ gives $e^{-2x} > K \ge M + 3$, hence $e^{-2x} + (e^x + 2)\sin x \ge e^{-2x} - 3 > M$. By Definition 3.36, $\lim_{x\to -\infty}\big(e^{-2x} + (e^x + 2)\sin x\big) = +\infty$.</li>
      <li><strong>Excerpt (c) is NOT completely correct:</strong>
        <br><em>Flaw:</em> Near the end, the student wrote "and so $\lim_{n\to+\infty} x_n \neq \lim_{n\to+\infty} y_n$". That statement is false and contradicts their own earlier line that $\lim_{n\to+\infty} x_n = +\infty$ and $\lim_{n\to+\infty} y_n = +\infty$!
        <br><em>Correction:</em> Replace "$\lim_{n\to+\infty} x_n \neq \lim_{n\to+\infty} y_n$" with "<strong>$\lim_{n\to+\infty} \sin(x_n) \neq \lim_{n\to+\infty} \sin(y_n)$</strong>". Because two sequences tending to $+\infty$ yield different limits under $\sin$, the sequential characterisation of limits implies $\lim_{x\to+\infty} \sin x$ does not exist.</li>
    </ul>
    <p><strong>2. $K$-Lipschitz Contraction Mapping Fixed-Point Proof (2024–25 Q2(c)):</strong></p>
    <ul>
      <li><strong>(i) At most one fixed point:</strong> Suppose $x, y \in \mathbb{R}$ are both fixed points of $f$, so $f(x) = x$ and $f(y) = y$. By the $K$-Lipschitz condition,
      $$|x - y| = |f(x) - f(y)| \le K|x - y| \implies (1 - K)|x - y| \le 0.$$
      Since $K < 1$, we have $1 - K > 0$, so dividing by $1 - K$ gives $|x - y| \le 0$. Since $|x - y| \ge 0$, we conclude $|x - y| = 0$, i.e. $x = y$.<br>
      <em>(📋 2024–25 Examiner Feedback Warnings: (1) Because the sequence $(x_n)$ is introduced AFTER part (i) on the exam paper, any attempt to use $(x_n)$ in part (i) automatically gets $0$ marks! (2) Do NOT assume $f$ is differentiable and write $|f'(c)| \le K$—a Lipschitz function need not be differentiable!)</em></li>
      <li><strong>(ii) Continuity of $f$ &amp; Limit $l$ is a Fixed Point:</strong> First we prove $f$ is continuous (in fact uniformly continuous) on $\mathbb{R}$: given $\varepsilon > 0$, set $\delta = \varepsilon > 0$. For any $x, y \in \mathbb{R}$ with $|y - x| < \delta$, since $0 \le K < 1$, we have $|f(y) - f(x)| \le K|y - x| \le |y - x| < \delta = \varepsilon$. Now suppose $\lim_{n\to\infty} x_n = l \in \mathbb{R}$. Because $f$ is continuous at $l$, the Sequential Characterisation of Continuity (Theorem 3.21) gives $\lim_{n\to\infty} f(x_n) = f(l)$ (<em>Examiner Feedback: omitting the justification that $f$ is continuous loses marks!</em>). On the other hand, $(x_{n+1})$ is a shifted subsequence of $(x_n)$, so $\lim_{n\to\infty} x_{n+1} = l$. Passing to the limit in $x_{n+1} = f(x_n)$ by uniqueness of limits yields $l = f(l)$, so $l$ is a fixed point of $f$. $\square$</li>
    </ul>
    <p><em><strong>Method Takeaway:</strong> Passing to the limit inside $x_{n+1} = f(x_n)$ to conclude $l = f(l)$ ALWAYS requires citing the continuity of $f$ at $l$ alongside Theorem 3.21.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 遇到含振荡项或无穷项的极限必须“先对函数逐点放缩、再取极限”，绝不可强拆极限号；对 $K$-Lipschitz 映射则直接用 $(1-K)|x-y| \le 0$ 证唯一性、用 $\delta = \varepsilon$ 证连续性。</p>
    <p><strong>1. 2025–26 真题 Q2(a) 与 Q2(c) 考生答卷摘录诊断与严谨修正：</strong></p>
    <ul>
      <li><strong>摘录 (a) 不完全正确（Not completely correct）：</strong>
        <br><em>病因一（非法拆开不存在的极限）：</em> 考生第一行写下了 $\lim(A + B) = \lim A + \lim B$，但极限加法法则仅在两个分极限都有限存在时才合法！此处 $\lim_{x\to -\infty} e^{-2x} = +\infty$ 发散，更重要的是 $\lim_{x\to -\infty}(e^x + 2)\sin x$ <strong>根本不存在</strong>（当 $x \to -\infty$ 时 $e^x \to 0$，但 $2\sin x$ 在 $[-2, 2]$ 之间持续震荡）！写出这个不存在的极限符号本身就是概念错误。
        <br><em>病因二（未证先用极限并把 $+\infty$ 当实数写不等式）：</em> 写出 $\lim(\dots) \ge +\infty - 3$ 既预设了左端极限存在，又违规对符号 $+\infty$ 进行了不等式加减。
        <br><em>规范证法（直接按定义 3.36 验证）：</em> 当 $x \le 0$ 时，$0 < e^x \le 1$ 且 $\sin x \ge -1$，故 $(e^x + 2)\sin x \ge -(e^x + 2) \ge -3$，即对一切 $x \le 0$ 有逐点下界：
        $$e^{-2x} + (e^x + 2)\sin x \ge e^{-2x} - 3.$$
        任给水平 $M \in \mathbb{R}$，令 $K := \max\{1, M + 3\} > 0$，并取实数阈值 $R := \min\bigl\{0,\ -\frac{1}{2}\log K\bigr\} \le 0$。则对任意满足 $x < R$ 的实数 $x$，同时有 $x \le 0$ 及 $-2x > \log K$，由指数函数严格递增得 $e^{-2x} > K \ge M + 3$，从而 $e^{-2x} + (e^x + 2)\sin x \ge e^{-2x} - 3 > M$。由定义 3.36 立得 $\lim_{x\to -\infty}\big(e^{-2x} + (e^x + 2)\sin x\big) = +\infty$。</li>
      <li><strong>摘录 (c) 不完全正确（Not completely correct）：</strong>
        <br><em>病因（关键笔误自相矛盾）：</em> 考生在倒数第二行写下了“and so $\lim_{n\to+\infty} x_n \neq \lim_{n\to+\infty} y_n$”！这既与前面自己写的 $\lim x_n = +\infty$、$\lim y_n = +\infty$ 自相矛盾，也写错了序列判别法的比较对象。
        <br><em>严谨修正：</em> 应将“$\lim_{n\to+\infty} x_n \neq \lim_{n\to+\infty} y_n$”改为“<strong>$\lim_{n\to+\infty} \sin(x_n) \neq \lim_{n\to+\infty} \sin(y_n)$</strong>”（因为 $1 \neq -1$）。两条同趋于 $+\infty$ 的点列代入 $\sin$ 后收敛于不同极限，由极限的序列刻画知 $\lim_{x\to+\infty} \sin x$ 不存在。</li>
    </ul>
    <p><strong>2. $K$-Lipschitz 压缩映射不动点唯一性与迭代极限证明（2024–25 真题 Q2(c)）：</strong></p>
    <ul>
      <li><strong>(i) 证明至多有一个不动点：</strong> 设 $x, y \in \mathbb{R}$ 均为 $f$ 的不动点，即 $f(x) = x$ 且 $f(y) = y$。代入 $K$-Lipschitz 不等式得：
      $$|x - y| = |f(x) - f(y)| \le K|x - y| \implies (1 - K)|x - y| \le 0.$$
      因 $K < 1$，有 $1 - K > 0$，两边同除以 $1 - K$ 得 $|x - y| \le 0$；结合非负性 $|x - y| \ge 0$ 知 $|x - y| = 0$，即 $x = y$。<br>
      <em>（📋 2024–25 考官 Feedback 两条重要警示：① 原卷中数列 $(x_n)$ 是在第 (i) 问<strong>之后</strong>才定义引入的，任何在第 (i) 问中动用数列 $x_n$ 的答卷直接判 $0$ 分！② 题干未假设 $f$ 可导，严禁动用拉格朗日中值定理写 $|f'(c)| \le K$！）</em></li>
      <li><strong>(ii) 证明 $f$ 连续且迭代极限 $l$ 必为不动点：</strong> 先证 $f$ 在 $\mathbb{R}$ 上连续（实为一致连续）：任给 $\varepsilon > 0$，取 $\delta = \varepsilon > 0$；当 $|y - x| < \delta$ 时，因 $0 \le K < 1$，有 $|f(y) - f(x)| \le K|y - x| \le |y - x| < \varepsilon$，故 $f$ 在 $\mathbb{R}$ 上处处连续。现设 $\lim_{n\to\infty} x_n = l \in \mathbb{R}$。<strong>因为 $f$ 在点 $l$ 处连续</strong>（<em>考官反馈：漏写这一句连续性理由直接扣分！</em>），由连续性的序列判别法（定理 3.21）得 $\lim_{n\to\infty} f(x_n) = f(l)$；同时平移子列满足 $\lim_{n\to\infty} x_{n+1} = l$。对 $x_{n+1} = f(x_n)$ 两边取极限并由极限唯一性得 $l = f(l)$，故 $l$ 是 $f$ 的不动点。 $\square$</li>
    </ul>
    <p><em><strong>方法总结：</strong> 对递推式 $x_{n+1} = f(x_n)$ 两边取极限得出 $l = f(l)$ 时，必须显式指明“$f$ 在 $l$ 处连续”并调用序列判别定理（定理 3.21）。</em></p>`
  }
];

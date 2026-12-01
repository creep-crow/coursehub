/* Course: mfc | ch7_taylor.js — Week 3 (Sections 7.1–7.3, Lecture Notes pp. 80–88 / PDF pp. 86–94 + Week 3 Seminar 1) */
CourseHub.data("mfc").ch7 = {
  id: "ch7",
  number: "Chapter 7 · Week 3",
  titleEn: "Taylor Approximation",
  titleZh: "第 7 章：泰勒逼近与局部误差控制",
  subtitleEn: "Higher derivatives and matching local derivative data, Taylor and Maclaurin polynomials, Lagrange remainder and guaranteed error bounds, local Big-O error notation, and Richardson extrapolation.",
  subtitleZh: "高阶导数与局部导数数据匹配、泰勒多项式与麦克劳林多项式、拉格朗日余项与显式保证误差界、局部误差的大 O 记号及 Richardson 外推法。",
  examWeight: "微分学收官核心必考 · Week 3 Seminar 1 全覆盖 · 2022–24 真题连续考查",
  keyTakeaways: [
    {
      en: String.raw`Matching derivatives of $f$ up to order $n \in \mathbb{N}$ at $a$ uniquely determines the degree-$n$ Taylor polynomial $T_n[f; a](x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k$ (Def. 7.1): always write powers of $(x - a)^k$ when $a \neq 0$, and remember $T_n$ is a finite polynomial, not an infinite series (Remark 7.2).`,
      zh: String.raw`在展开中心 $a$ 处匹配 $0$ 至 $n$ 阶导数唯一确定 $n$ 阶泰勒多项式 $T_n[f; a](x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k$（定义 7.1）：当 $a \neq 0$ 时必须使用 $(x - a)^k$ 的幂，且 $T_n$ 是有限多项式而非无穷级数（注记 7.2）。`
    },
    {
      en: String.raw`Taylor's Theorem with Lagrange remainder (Thm. 7.9) states that if $f$ has continuous derivatives up to order $n + 1$ on an open interval $J$ containing $a$ and $x$ ($a \neq x$), then $R_n[f; a](x) = f(x) - T_n[f; a](x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$ for some unknown point $\xi$ strictly between $a$ and $x$.`,
      zh: String.raw`带拉格朗日余项的泰勒定理（定理 7.9）指出：若 $f$ 在包含 $a, x$（$a \neq x$）的开区间 $J$ 上具有直至 $n + 1$ 阶连续导数，则存在严格位于 $a$ 与 $x$ 之间的未知介点 $\xi$，使得余项 $R_n[f; a](x) = f(x) - T_n[f; a](x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$。`
    },
    {
      en: String.raw`If $|f^{(n+1)}(y)| \le M$ for every $y$ between $a$ and $x$ (guaranteed to exist by the Extreme Value Theorem, Remark 7.12), Corollary 7.10 gives the explicit error bound $|R_n[f; a](x)| \le \frac{M}{(n + 1)!}|x - a|^{n+1}$; whenever $f^{(n+1)}(a) = 0$ (e.g. even/odd symmetry), viewing $T_n$ as $T_{n+1}$ upgrades the bound by one full order for free.`,
      zh: String.raw`若对介于 $a$ 与 $x$ 之间的所有 $y$ 均有 $|f^{(n+1)}(y)| \le M$（由第 3 章最值定理保证存在，注记 7.12），推论 7.10 给出显式误差上界 $|R_n[f; a](x)| \le \frac{M}{(n + 1)!}|x - a|^{n+1}$；当 $f^{(n+1)}(a) = 0$（如奇偶对称）时，$T_n = T_{n+1}$ 可免费将误差上界提升一阶。`
    },
    {
      en: String.raw`Big-$O$ near zero, $r(h) = O(h^p)$ as $h \to 0$ ($p > 0$, Def. 7.16), means $|r(h)| \le C|h|^p$ whenever $0 < |h| < \delta$ for some $C, \delta > 0$: it defines a class of functions satisfying an inequality bound and does NOT require $\lim_{h\to 0} r(h)/h^p$ to exist (as shown by $h^2\sin(1/h) = O(h^2)$).`,
      zh: String.raw`零点附近的大 $O$ 记号 $r(h) = O(h^p)\ (h \to 0,\ p > 0)$（定义 7.16）是指存在常数 $C, \delta > 0$，当 $0 < |h| < \delta$ 时恒有 $|r(h)| \le C|h|^p$：它刻画满足不等式上界的函数类，并不要求比值 $r(h)/h^p$ 的极限存在（典型反例 $h^2\sin(1/h) = O(h^2)$）。`
    },
    {
      en: String.raw`Richardson extrapolation cancels a leading $O(h^p)$ error term by combining step sizes $h$ and $h/2$: for the central difference $D(h) = \frac{f(x+h) - f(x-h)}{2h} = f'(x) + \frac{f^{(3)}(x)}{6}h^2 + O(h^4)$, forming $\frac{4D(h/2) - D(h)}{3}$ eliminates the $h^2$ term and achieves fourth-order accuracy $f'(x) + O(h^4)$ (Ex. 7.20).`,
      zh: String.raw`Richardson 外推通过线性组合步长 $h$ 与 $h/2$ 消去主误差项：对中心差商 $D(h) = \frac{f(x+h) - f(x-h)}{2h} = f'(x) + \frac{f^{(3)}(x)}{6}h^2 + O(h^4)$，构造 $\frac{4D(h/2) - D(h)}{3}$ 可精确抵消 $h^2$ 项而无需计算 $f^{(3)}(x)$，直接升至四阶精度 $f'(x) + O(h^4)$（习题 7.20）。`
    }
  ],
  sections: [
    {
      id: "7.1",
      titleEn: "7.1 Higher Derivatives and Matching Derivative Data",
      titleZh: "7.1 高阶导数与匹配局部导数数据的泰勒多项式",
      intuition: {
        en: String.raw`<p><strong>From Straight Tangent Lines to Curved Polynomial Mimics:</strong> In Chapter 4, the tangent line $L(x) = f(a) + f'(a)(x - a)$ approximated a curve near $a$ by matching two pieces of local data: its value $f(a)$ and its slope $f'(a)$. Yet a straight line has zero second derivative everywhere, so whenever $f''(a) \neq 0$ the curve bends away from its tangent immediately. To build a closer polynomial approximation using only addition and multiplication, we allow quadratic, cubic, and higher powers $(x - a)^k$ so that the polynomial matches not only the position and velocity of $f$ at $a$, but also its acceleration $f''(a)$ and higher rates of change.</p>
        <p><strong>Predict Before Reading:</strong> If we try $P_2(x) = c_0 + c_1(x - a) + c_2(x - a)^2$ and differentiate twice, why is the quadratic coefficient $c_2 = \frac{f''(a)}{2}$ rather than simply $f''(a)$? Tracing how the power rule pulls down factors $k, k - 1, \dots, 1$ explains why the factorial $k!$ inevitably appears in every Taylor coefficient.</p>`,
        zh: String.raw`<p><strong>从直线切线到弯曲的多项式替身：</strong> 在第 4 章中，切线 $L(x) = f(a) + f'(a)(x - a)$ 通过匹配点 $a$ 处的函数值 $f(a)$ 与一阶导数（斜率）$f'(a)$ 实现了局部线性逼近。但直线的二阶导数恒为零，一旦原曲线具有弯曲度 $f''(a) \neq 0$，图像便会迅速偏离切线。要想仅凭加减乘运算构造更贴合曲线的局部替身，自然的思路是引入 $(x - a)^2, (x - a)^3, \dots, (x - a)^n$，使多项式在点 $a$ 处不仅匹配位置与速度，还同步匹配加速度 $f''(a)$ 乃至更高阶的变化率。</p>
        <p><strong>先预测再往下读：</strong> 设二次多项式 $P_2(x) = c_0 + c_1(x - a) + c_2(x - a)^2$ 在点 $a$ 处的二阶导数等于 $f''(a)$，为什么系数 $c_2$ 等于 $\frac{f''(a)}{2}$ 而不是直接等于 $f''(a)$？追踪幂求导法则连续拉下指数因子 $k, k - 1, \dots, 1$ 的过程，就能看清分母阶乘 $k!$ 的必然来源。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Higher Derivatives, Coefficient Uniqueness & Definition 7.1 (Taylor Polynomial, Notes pp. 80–81)",
          labelZh: "高阶导数记号、系数唯一性与定义 7.1（泰勒多项式与麦克劳林多项式，讲义 pp. 80–81）",
          contentEn: String.raw`<p>If $f'$ is itself differentiable, its derivative is the <strong>second derivative</strong>（二阶导数）$f''$. Repeating this process yields higher derivatives（高阶导数）$f''(x), f^{(3)}(x), \dots, f^{(n)}(x)$, where parenthesised superscripts $f^{(k)}$ denote the $k$th derivative (never the algebraic power $[f(x)]^k$) and we set $f^{(0)} = f$ with $0 \in \mathbb{N}$ and $0! = 1$ (Notes p. 80).</p>
          <p>To match $f$ up to order $n$ at an <strong>expansion point / centre</strong>（展开中心）$a$, write a polynomial of degree at most $n$ in shifted powers $(x - a)^k$: differentiating $k$ times and evaluating at $x = a$ annihilates every term except $c_k(x - a)^k$, yielding $P_n^{(k)}(a) = k!\,c_k$ and uniquely forcing $c_k = \frac{f^{(k)}(a)}{k!}$.</p>
          <p><strong>Definition 7.1 (Taylor polynomial, Notes p. 81):</strong> Let $f$ have derivatives up to order $n \in \mathbb{N}$ at $a$. The <strong>degree-$n$ Taylor polynomial</strong>（$n$ 阶泰勒多项式）of $f$ about $a$ is</p>
          $$T_n[f; a](x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k. \tag{7.1}$$
          <p>This polynomial is the unique polynomial of degree at most $n$ satisfying the derivative-matching identities $\bigl(T_n[f; a]\bigr)^{(k)}(a) = f^{(k)}(a)$ for all $0 \le k \le n$. When $f$ and $a$ are clear from context we write $T_n(x)$; when $a = 0$, $T_n[f; 0](x)$ is also called a <strong>Maclaurin polynomial</strong>（麦克劳林多项式）.</p>`,
          contentZh: String.raw`<p>若导函数 $f'$ 本身可导，其导数称为 $f$ 的<strong>二阶导数（second derivative）</strong>，记作 $f''$。依次递推可得<strong>高阶导数（higher derivatives）</strong> $f''(x), f^{(3)}(x), \dots, f^{(n)}(x)$，其中带圆括号的上标 $f^{(k)}$ 专指第 $k$ 阶导数（切勿与函数值的 $k$ 次幂 $[f(x)]^k$ 混淆），并约定 $f^{(0)} = f$、$0 \in \mathbb{N}$ 及 $0! = 1$（讲义 p. 80）。</p>
          <p>为使次数不超过 $n$ 的多项式在<strong>展开中心（centre / expansion point）</strong>$a$ 处模仿 $f$，将其按平移幂 $(x - a)^k$ 整理：对其求 $k$ 阶导数再代入 $x = a$，除含 $(x - a)^k$ 的那一项外其余各项全部归零，从而给出 $P_n^{(k)}(a) = k!\,c_k$，唯一锁定系数 $c_k = \frac{f^{(k)}(a)}{k!}$。</p>
          <p><strong>定义 7.1（泰勒多项式，讲义 p. 81）：</strong> 设函数 $f$ 在点 $a$ 处具有直至 $n$ 阶导数（$n \in \mathbb{N}$），则 $f$ 在点 $a$ 处的 <strong>$n$ 阶泰勒多项式（degree-$n$ Taylor polynomial）</strong>定义为：</p>
          $$T_n[f; a](x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k. \tag{7.1}$$
          <p>由构造过程可知，$T_n[f; a]$ 是唯一满足局部导数匹配恒等式 $\bigl(T_n[f; a]\bigr)^{(k)}(a) = f^{(k)}(a)\ (0 \le k \le n)$ 且次数不超过 $n$ 的多项式。在上下文清晰时可简记为 $T_n(x)$；当 $a = 0$ 时，$T_n[f; 0](x)$ 亦称为<strong>麦克劳林多项式（Maclaurin polynomial）</strong>。</p>`,
          noteEn: String.raw`<strong>Why shifted powers $(x - a)^k$ are indispensable:</strong> Writing powers of $(x - a)$ decouples the equations so each $c_k$ depends <em>only</em> on $f^{(k)}(a)$; increasing $n$ to $n + 1$ simply appends one new term without altering earlier coefficients. Note also that "degree-$n$ Taylor polynomial" means algebraic degree <em>at most</em> $n$: if $f^{(n)}(a) = 0$ (e.g. $\sin^{(2)}(0) = 0$), then $T_2[\sin x; 0](x) = x$ has algebraic degree $1$, which is completely valid. <em>(Page-citation note: Lecture Notes printed pp. 80–88 correspond to PDF viewer pages 86–94 via $\text{PDF page} = \text{Printed page} + 6$.)</em>`,
          noteZh: String.raw`<strong>为什么必须按 $(x - a)^k$ 展开：</strong> 平移基底 $(x - a)^k$ 使各阶导数条件完全解耦，每个系数 $c_k$ 仅由 $f^{(k)}(a)$ 独立决定，把阶数从 $n$ 升到 $n + 1$ 只需在末尾追加一项而无需重算前 $n$ 项。此外需注意英文“degree-$n$ Taylor polynomial”指展开阶数为 $n$（代数次数<strong>至多</strong>为 $n$）：若最高阶导数 $f^{(n)}(a) = 0$（如 $\sin^{(2)}(0) = 0$），则 $T_2[\sin x; 0](x) = x$ 的实际代数次数小于 $n$，这完全符合定义。<em>（页码对照提示：本章讲义印刷页码 pp. 80–88 对应完整版 PDF 阅读器第 86–94 页，即 $\text{PDF 页码} = \text{印刷页码} + 6$。）</em>`,
          proofEn: String.raw`<p><strong>Proof of Coefficient Uniqueness and Derivative Matching (Notes pp. 80–81):</strong></p>
          <ol>
            <li><strong>Boundary case $n = 0$:</strong> A polynomial of degree at most $0$ is a constant $P_0(x) = c_0$. Requiring $P_0^{(0)}(a) = P_0(a) = f(a)$ uniquely forces $c_0 = f(a) = \frac{f^{(0)}(a)}{0!}$.</li>
            <li><strong>Derivatives of the shifted basis $(x - a)^j$ ($n \ge 1$):</strong> Fix $0 \le k \le n$ and differentiate each basis monomial $\phi_j(x) = (x - a)^j$ ($0 \le j \le n$) $k$ times by the Power and Chain Rules (Chapter 4):
              <ul>
                <li>If $j < k$: after $j$ differentiations $\phi_j^{(j)}(x) = j!$ is constant, so at least one further differentiation gives $\phi_j^{(k)}(x) = 0$ everywhere, hence $\phi_j^{(k)}(a) = 0$.</li>
                <li>If $j = k$: repeated differentiation pulls down $k(k - 1)\cdots 1 = k!$, giving $\phi_k^{(k)}(x) = k!$ and hence $\phi_k^{(k)}(a) = k!$.</li>
                <li>If $j > k$: $\phi_j^{(k)}(x) = j(j - 1)\cdots(j - k + 1)(x - a)^{j - k}$ retains a positive power $j - k \ge 1$ of $(x - a)$, which vanishes upon substituting $x = a$, giving $\phi_j^{(k)}(a) = 0$.</li>
              </ul>
            </li>
            <li><strong>Extracting $c_k$ uniquely:</strong> Let $P_n(x) = \sum_{j=0}^n c_j(x - a)^j$ be any polynomial of degree at most $n$ (every such polynomial can be written in powers of $x - a$ by expanding $x = a + (x - a)$). By linearity of differentiation (Theorem 4.13), evaluating the $k$th derivative at $x = a$ leaves only the $j = k$ term:
            $$P_n^{(k)}(a) = \sum_{j=0}^n c_j \phi_j^{(k)}(a) = c_k \cdot k!, \qquad 0 \le k \le n.$$
            Hence $P_n^{(k)}(a) = f^{(k)}(a)$ holds for all $0 \le k \le n$ if and only if $c_k = \frac{f^{(k)}(a)}{k!}$ for every $0 \le k \le n$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>泰勒多项式系数唯一性与导数匹配证明（讲义 pp. 80–81）：</strong></p>
          <ol>
            <li><strong>边界情形 $n = 0$：</strong> 次数不超过 $0$ 的多项式为常数 $P_0(x) = c_0$。匹配零阶导数条件 $P_0^{(0)}(a) = P_0(a) = f(a)$ 唯一确定 $c_0 = f(a) = \frac{f^{(0)}(a)}{0!}$。</li>
            <li><strong>平移幂基底 $\phi_j(x) = (x - a)^j$ 的 $k$ 阶导数计算（$n \ge 1$）：</strong> 固定 $0 \le k \le n$，对每个基函数 $\phi_j(x)$（$0 \le j \le n$）连续应用幂求导法则与链式法则求 $k$ 阶导数，分三种情形讨论：
              <ul>
                <li>当 $j < k$ 时：求导 $j$ 次后已化为常数 $\phi_j^{(j)}(x) = j!$，再求至少一次导数必恒为零，故 $\phi_j^{(k)}(a) = 0$；</li>
                <li>当 $j = k$ 时：连续 $k$ 次求导依次乘下因子 $k, k - 1, \dots, 1$，得常值函数 $\phi_k^{(k)}(x) = k!$，故 $\phi_k^{(k)}(a) = k!$；</li>
                <li>当 $j > k$ 时：$\phi_j^{(k)}(x) = j(j - 1)\cdots(j - k + 1)(x - a)^{j - k}$ 仍保留正整数次幂 $j - k \ge 1$，代入 $x = a$ 时因子 $(a - a)^{j - k} = 0$，故 $\phi_j^{(k)}(a) = 0$。</li>
              </ul>
            </li>
            <li><strong>由线性性质唯一锁定 $c_k$：</strong> 任一次数不超过 $n$ 的多项式均可改写为 $P_n(x) = \sum_{j=0}^n c_j(x - a)^j$（将 $x = a + (x - a)$ 二项展开即得）。由求导线性法则（定理 4.13），对 $P_n$ 求 $k$ 阶导数并代入 $x = a$ 后仅剩 $j = k$ 一项：
            $$P_n^{(k)}(a) = \sum_{j=0}^n c_j \phi_j^{(k)}(a) = k!\,c_k, \qquad 0 \le k \le n.$$
            因此，$P_n^{(k)}(a) = f^{(k)}(a)$ 对一切 $0 \le k \le n$ 成立当且仅当 $c_k = \frac{f^{(k)}(a)}{k!}\ (0 \le k \le n)$。 $\square$</li>
          </ol>`
        },
        {
          type: "example",
          labelEn: "Examples 7.3–7.6 — Standard Maclaurin & Nonzero-Centre Expansions (Notes pp. 81–82)",
          labelZh: "例 7.3–7.6 —— 标准麦克劳林展开、非零中心展开与数值近似（讲义 pp. 81–82）",
          contentEn: String.raw`<p>Applying Formula (7.1) systematically produces the benchmark expansions used throughout Week 3 and Week 4:</p>
          <ul>
            <li><strong>Example 7.3 — Exponential $f(x) = e^x$ at $a = 0$ (Notes p. 81 &amp; Fig. 7.1):</strong> Every derivative satisfies $f^{(k)}(x) = e^x$, so $f^{(k)}(0) = 1$ for all $k \in \mathbb{N}$, giving
            $$T_n[e^x; 0](x) = 1 + x + \frac{x^2}{2!} + \dots + \frac{x^n}{n!}, \qquad T_3[e^x; 0](x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}.$$
            Figure 7.1 plots $e^x$ against $T_1(x) = 1 + x$ and $T_2(x) = 1 + x + \frac{x^2}{2}$, illustrating that matching derivative data at $0$ makes the polynomials hug $e^x$ near $0$ without making them equal to $e^x$ nearby.</li>
            <li><strong>Example 7.4 — Sine and Cosine at $a = 0$ (Notes p. 81):</strong> Derivatives of $\sin x$ cycle through $\sin x, \cos x, -\sin x, -\cos x$ (values $0, 1, 0, -1$ at $0$), while $\cos x$ cycles through $1, 0, -1, 0$ at $0$. Substituting into (7.1) gives
            $$T_5[\sin x; 0](x) = x - \frac{x^3}{3!} + \frac{x^5}{5!}, \qquad T_6[\cos x; 0](x) = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!}.$$
            The absent even/odd powers were not dropped arbitrarily—their coefficients were calculated and found to equal $0$.</li>
            <li><strong>Example 7.5 — Expansion of $\log x$ about $a = 1 \neq 0$ (Notes p. 82):</strong> Here $f(1) = \log 1 = 0$, $f'(x) = \frac{1}{x} \implies f'(1) = 1$, $f''(x) = -\frac{1}{x^2} \implies f''(1) = -1$, and $f^{(3)}(x) = \frac{2}{x^3} \implies f^{(3)}(1) = 2$. Substituting into (7.1) with powers of $(x - 1)$ yields
            $$T_3[\log x; 1](x) = 0 + (x - 1) - \frac{(x - 1)^2}{2!} + \frac{2(x - 1)^3}{3!} = (x - 1) - \frac{(x - 1)^2}{2} + \frac{(x - 1)^3}{3}.$$</li>
            <li><strong>Example 7.6 — Algebraic Function $(1 + x)^{1/2}$ at $a = 0$ (Notes p. 82):</strong> On $(-1, \infty)$ (domain $[-1, \infty)$), $f(0) = 1$, $f'(x) = \frac{1}{2}(1 + x)^{-1/2} \implies f'(0) = \frac{1}{2}$, and $f''(x) = -\frac{1}{4}(1 + x)^{-3/2} \implies f''(0) = -\frac{1}{4}$. Dividing $f''(0)$ by $2!$ gives $c_2 = -\frac{1}{8}$, so $T_2[(1 + x)^{1/2}; 0](x) = 1 + \frac{x}{2} - \frac{x^2}{8}$. Setting $x = 0.04$ gives
            $$(1.04)^{1/2} \approx 1 + \frac{0.04}{2} - \frac{(0.04)^2}{8} = 1 + 0.02 - 0.0002 = 1.0198.$$
            Writing $\approx$ (rather than $=$) is mandatory because the approximation error has not yet been bounded.</li>
          </ul>`,
          contentZh: String.raw`<p>将公式 (7.1) 应用于基本初等函数，即可建立贯穿后续章节的四组核心基准展开式：</p>
          <ul>
            <li><strong>例 7.3 —— 指数函数 $f(x) = e^x$ 在 $a = 0$ 处（讲义 p. 81 及图 7.1）：</strong> 任意阶导数均为 $f^{(k)}(x) = e^x$，故对一切 $k \in \mathbb{N}$ 有 $f^{(k)}(0) = 1$，从而：
            $$T_n[e^x; 0](x) = 1 + x + \frac{x^2}{2!} + \dots + \frac{x^n}{n!}, \qquad T_3[e^x; 0](x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}.$$
            讲义图 7.1 对比了 $e^x$ 与 $T_1(x) = 1 + x$、$T_2(x) = 1 + x + \frac{x^2}{2}$ 的图像，强调在原点匹配导数仅使多项式在局部紧密贴合 $e^x$，并不意味着在 $0$ 附近恒等于 $e^x$。</li>
            <li><strong>例 7.4 —— 正弦与余弦在 $a = 0$ 处（讲义 p. 81）：</strong> $\sin x$ 的各阶导数按 $\sin x, \cos x, -\sin x, -\cos x$ 四步循环（在 $0$ 处取值为 $0, 1, 0, -1$），而 $\cos x$ 在 $0$ 处依次取 $1, 0, -1, 0$。代入 (7.1) 得：
            $$T_5[\sin x; 0](x) = x - \frac{x^3}{3!} + \frac{x^5}{5!}, \qquad T_6[\cos x; 0](x) = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!}.$$
            式中缺失的偶次项或奇次项并非随意略去，而是经求导计算后其系数严格为 $0$。</li>
            <li><strong>例 7.5 —— 自然对数 $\log x$ 在非零中心 $a = 1$ 处（讲义 p. 82）：</strong> 依次求导并代值：$f(1) = \log 1 = 0$，$f'(x) = \frac{1}{x} \implies f'(1) = 1$，$f''(x) = -\frac{1}{x^2} \implies f''(1) = -1$，$f^{(3)}(x) = \frac{2}{x^3} \implies f^{(3)}(1) = 2$。代入 (7.1) 并按 $(x - 1)$ 的幂整理：
            $$T_3[\log x; 1](x) = 0 + (x - 1) - \frac{(x - 1)^2}{2!} + \frac{2(x - 1)^3}{3!} = (x - 1) - \frac{(x - 1)^2}{2} + \frac{(x - 1)^3}{3}.$$</li>
            <li><strong>例 7.6 —— 代数根式 $(1 + x)^{1/2}$ 在 $a = 0$ 处及 $\sqrt{1.04}$ 近似（讲义 p. 82）：</strong> 定义域为 $[-1, \infty)$，在 $x > -1$ 上求导得 $f(0) = 1$，$f'(x) = \frac{1}{2}(1 + x)^{-1/2} \implies f'(0) = \frac{1}{2}$，$f''(x) = -\frac{1}{4}(1 + x)^{-3/2} \implies f''(0) = -\frac{1}{4}$。注意将 $f''(0)$ 再除以 $2!$ 得 $c_2 = -\frac{1}{8}$，故 $T_2[(1 + x)^{1/2}; 0](x) = 1 + \frac{x}{2} - \frac{x^2}{8}$。取 $x = 0.04$ 得数值近似：
            $$(1.04)^{1/2} \approx 1 + \frac{0.04}{2} - \frac{(0.04)^2}{8} = 1 + 0.02 - 0.0002 = 1.0198.$$
            此处必须使用约等号 $\approx$ 而不能写等号 $=$，因为在 7.2 节给出余项上界之前，二者之差的大小尚未受到控制。</li>
          </ul>`,
          noteEn: String.raw`<strong>Factorial cancellation check:</strong> Notice the contrast between $e^x$ (denominators $k!$) and $\log x$ about $a = 1$ (denominators $k$, NOT $k!$): because $(\log x)^{(k)}(1) = (-1)^{k-1}(k - 1)!$ for $k \ge 1$, dividing by $k!$ cancels $(k - 1)!$ to leave $\frac{(-1)^{k-1}}{k}$. Similarly, in Example 7.6 do not forget to divide $f''(0) = -\frac{1}{4}$ by $2! = 2$ to get $-\frac{1}{8}$.`,
          noteZh: String.raw`<strong>阶乘约分核查要点：</strong> 对比 $e^x$（分母为阶乘 $k!$）与 $\log x$ 在 $a = 1$ 处的展开（分母为整数 $k$ 而非 $k!$）：这是因为 $k \ge 1$ 时 $(\log x)^{(k)}(1) = (-1)^{k-1}(k - 1)!$，除以 $k!$ 后约去了 $(k - 1)!$，仅剩 $\frac{(-1)^{k-1}}{k}$。同理，在例 7.6 中算出 $f''(0) = -\frac{1}{4}$ 后务必再除以 $2! = 2$ 得到二次项系数 $-\frac{1}{8}$。`
        },
        {
          type: "warning",
          labelEn: "Remark 7.2 & Counterexample — Finite Polynomials vs. Infinite Series & Nonzero-Centre Diagnostics (Notes pp. 81–82)",
          labelZh: "注记 7.2 与边界反例 —— 有限多项式绝非无穷级数、非零中心常见错解诊断（讲义 pp. 81–82）",
          contentEn: String.raw`<p><strong>Remark 7.2 (Polynomial, not infinite series, Notes p. 81):</strong> The sum in (7.1) stops at $k = n$—it is always a <strong>finite polynomial</strong>. Nothing in Definition 7.1 asserts that $f(x)$ equals an infinite Taylor series, or that continuing the pattern to $\infty$ produces a series that converges, or that even a convergent infinite Taylor series equals $f(x)$.</p>
          <p><strong>Boundary Counterexample (Matching All Derivatives Still Fails Globally):</strong> Define the flat smooth function $g(x) = e^{-1/x^2}$ for $x \neq 0$ and $g(0) = 0$. Repeated application of L'Hôpital's Rule (Chapter 5, setting $u = 1/x \to \pm\infty$) shows $g^{(k)}(0) = 0$ for <em>every</em> $k \in \mathbb{N}$, so $T_n[g; 0](x) = 0$ identically for every $n \in \mathbb{N}$! Yet $g(x) > 0$ for every $x \neq 0$: matching infinitely many derivatives at $0$ still cannot identify $g(x)$ away from $0$ without remainder bounds.</p>
          <ul>
            <li><strong>Common Error → Why It Fails → Correct Form (Nonzero Centre $a \neq 0$, Week 3 Seminar 1 Slide 1):</strong>
              <ul>
                <li><em>Wrong write-up:</em> Computing $f(1) = 0, f'(1) = 1, f''(1) = -1, f^{(3)}(1) = 2$ for $f(x) = \log x$ at $a = 1$, and then writing "$T_3(x) = x - \frac{x^2}{2} + \frac{x^3}{3}$".</li>
                <li><em>Why it is wrong:</em> At $x = 1$, $x - \frac{x^2}{2} + \frac{x^3}{3} = \frac{5}{6} \neq 0 = \log 1$! Using $x^k$ instead of $(x - 1)^k$ destroys the vanishing property $(x - a)^j|_{x=a} = 0$, so even the zeroth-order value at $a = 1$ no longer matches.</li>
                <li><em>Correct write-up:</em> Follow Week 3 Seminar 1 Slide 1 verbatim—<em>"Identify the centre before differentiating. Evaluate the derivative data there, then use powers of $x - a$"</em>—giving $(x - 1) - \frac{(x - 1)^2}{2} + \frac{(x - 1)^3}{3}$, and immediately sanity-check $T_n(a) = f(a)$.</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<p><strong>注记 7.2（有限多项式而非无穷级数，讲义 p. 81）：</strong> 公式 (7.1) 的求和严格终止于 $k = n$，它始终是一个<strong>有限次多项式</strong>。定义 7.1 本身绝不意味着 $f(x)$ 等于某个无穷泰勒级数，也不保证把通项无限写下去所得的级数收敛，更不保证即便级数收敛其和就一定等于 $f(x)$（无穷级数与幂级数收敛域不属于本课程 2026–27 考纲范围）。</p>
          <p><strong>边界反例（原点各阶导数全匹配却在原点外处处不等）：</strong> 考察平顶光滑函数 $g(x) = e^{-1/x^2}\ (x \neq 0),\ g(0) = 0$。结合第 5 章洛必达法则（令 $u = 1/x \to \pm\infty$，指数衰减压倒一切幂次）可证对<strong>任意</strong> $k \in \mathbb{N}$ 均有 $g^{(k)}(0) = 0$，因此对一切阶数 $n$ 都有 $T_n[g; 0](x) \equiv 0$！然而对一切 $x \neq 0$ 恒有 $g(x) > 0$——这直观地说明，单凭一个点处的导数数据，若不借助 7.2 节的区间余项控制，无法保证多项式在邻域内逼近原函数。</p>
          <ul>
            <li><strong>常见错误 → 为什么错 → 正确写法（非零展开中心 $a \neq 0$，Week 3 Seminar 1 第 1 页重点）：</strong>
              <ul>
                <li><em>常见错误写法：</em> 求 $\log x$ 在 $a = 1$ 处的三阶泰勒多项式时，正确算出 $f(1) = 0, f'(1) = 1, f''(1) = -1, f^{(3)}(1) = 2$，最后却顺手写成“$T_3(x) = x - \frac{x^2}{2} + \frac{x^3}{3}$”。</li>
                <li><em>为什么错：</em> 将 $x = 1$ 代入错式得 $1 - \frac{1}{2} + \frac{1}{3} = \frac{5}{6} \neq 0 = \log 1$！把 $(x - 1)^k$ 错写成 $x^k$ 后，高次项在 $x = 1$ 处不再归零，连最基本的函数值匹配都被彻底破坏。</li>
                <li><em>正确写法：</em> 严格遵循 Week 3 Seminar 1 第 1 页操作规范——“求导前先锁定展开中心 $a$，将各阶导数在 $a$ 处代值，再乘上 $(x - a)^k$ 的幂”——写出 $(x - 1) - \frac{(x - 1)^2}{2} + \frac{(x - 1)^3}{3}$，并在交卷前口算核验 $T_n(a) = f(a)$。</li>
              </ul>
            </li>
          </ul>`,
          noteEn: String.raw`<strong>Never leave $x$ inside $f^{(k)}(a)$:</strong> Another frequent exam slip is writing "$\sum_{k=0}^n \frac{f^{(k)}(x)}{k!}(x - a)^k$" with variable $x$ inside the derivatives—that expression is not even a polynomial when $f(x) = \log x$ or $e^x$! Every coefficient $\frac{f^{(k)}(a)}{k!}$ must be a <strong>constant real number</strong> evaluated at the fixed point $a$.`,
          noteZh: String.raw`<strong>切勿把自变量 $x$ 留在导数系数里：</strong> 考场上另一高频笔误是写成“$\sum_{k=0}^n \frac{f^{(k)}(x)}{k!}(x - a)^k$”——当 $f(x) = \log x$ 或 $e^x$ 时，该式甚至根本不是多项式！展开式中的每一个系数 $\frac{f^{(k)}(a)}{k!}$ 都必须是代入定点 $a$ 后算出的<strong>常数实数</strong>。`
        }
      ]
    },
    {
      id: "7.2",
      titleEn: "7.2 Remainders and Explicit Error Bounds",
      titleZh: "7.2 泰勒余项与拉格朗日显式误差上界",
      intuition: {
        en: String.raw`<p><strong>Why Approximations Need Certified Error Bars:</strong> In Section 7.1 we computed $\sqrt{1.04} \approx 1.0198$, yet without knowing whether the error is $10^{-2}$ or $10^{-6}$ we cannot tell how many digits to trust. Because $T_n[f; a]$ matches $f$ through the $n$th derivative at $a$, their discrepancy $R_n[f; a](x) = f(x) - T_n[f; a](x)$ has vanishing derivatives of orders $0, 1, \dots, n$ at $a$, so the rate at which $f$ peels away from $T_n$ is governed by the very next derivative, $f^{(n+1)}$, across the interval between $a$ and $x$.</p>
        <p><strong>Predict Before Reading:</strong> Taylor's Theorem expresses the exact error using $f^{(n+1)}(\xi)$ at an <em>unknown</em> point $\xi$ strictly between $a$ and $x$. If nobody tells us the value of $\xi$, how can we still produce a 100% rigorous numerical upper bound on the error without circularly evaluating $f(x)$ itself?</p>`,
        zh: String.raw`<p><strong>没有误差上界的近似在数学与工程上是不完整的：</strong> 7.1 节算出了 $\sqrt{1.04} \approx 1.0198$，但若不知道误差究竟是 $10^{-2}$ 还是 $10^{-6}$，我们根本无法判断小数点后第几位开始失真。由于 $T_n[f; a]$ 在点 $a$ 处已经与 $f$ 匹配了 $0$ 至 $n$ 阶导数，两者的偏差 $R_n[f; a](x) = f(x) - T_n[f; a](x)$ 在点 $a$ 处的前 $n$ 阶导数全为零，因此曲线偏离泰勒多项式的快慢完全由连接 $a$ 与 $x$ 的区间上的第 $n + 1$ 阶导数 $f^{(n+1)}$ 决定。</p>
        <p><strong>先预测再往下读：</strong> 泰勒定理把精确余项表为某个严格介于 $a$ 与 $x$ 之间的<strong>未知点</strong> $\xi$ 处的导数值 $\frac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1}$。既然 $\xi$ 的具体位置未知，我们怎样在不循环计算 $f(x)$ 真值的前提下，给出百分之百可靠的数值误差上界？</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Definition 7.8 & Theorem 7.9 — Taylor Remainder & Lagrange Remainder Formula (Notes p. 83)",
          labelZh: "定义 7.8 与定理 7.9 —— 泰勒余项与带拉格朗日余项的泰勒定理（讲义 p. 83）",
          contentEn: String.raw`<p><strong>Definition 7.8 (Taylor remainder, Notes p. 83):</strong> The <strong>remainder</strong>（泰勒余项）after the degree-$n$ Taylor polynomial is</p>
          $$R_n[f; a](x) = f(x) - T_n[f; a](x), \qquad \text{equivalently } f(x) = T_n[f; a](x) + R_n[f; a](x). \tag{7.2}$$
          <p><strong>Theorem 7.9 (Taylor's Theorem with Lagrange remainder, Notes p. 83 &amp; Fig. 7.2):</strong> Let $n \in \mathbb{N}$, let $J$ be an open interval, and suppose that $f$ has continuous derivatives up to order $n + 1$ on $J$. If $a, x \in J$ and $a \neq x$, then there exists a point $\xi$ <strong>strictly between $a$ and $x$</strong> such that</p>
          $$f(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k + \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}, \qquad R_n[f; a](x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}. \tag{7.3–7.4}$$
          <p>When $x = a$, $R_n[f; a](a) = 0$ directly from Definition 7.8. Note the syllabus scope explicitly stated on Notes p. 83: <strong>Theorem 7.9 is stated without proof in the lecture notes</strong> because its standard proof relies on Rolle's Theorem and Mean Value Theorem machinery outside the scope of this course; however, its exact hypotheses and conclusion are core examinable material.</p>
          <p><strong>Counterexample When Smoothness Fails Across the Interval:</strong> Let $f(x) = |x|$ on $J = (-1, 1)$ and expand about $a = \frac{1}{2}$ with $n = 1$. Near $a = \frac{1}{2}$, $f(x) = x$, so $T_1\bigl[|x|; \frac{1}{2}\bigr](x) = \frac{1}{2} + 1\cdot\left(x - \frac{1}{2}\right) = x$. At $x = -\frac{1}{2}$, the remainder is $R_1\bigl(-\frac{1}{2}\bigr) = \left|-\frac{1}{2}\right| - \left(-\frac{1}{2}\right) = 1$, yet $f''(y) = 0$ at every point $y \neq 0$ where $f''$ exists! Theorem 7.9 fails because $f$ is not differentiable at the single interior corner $0 \in \left(-\frac{1}{2}, \frac{1}{2}\right)$.</p>`,
          contentZh: String.raw`<p><strong>定义 7.8（泰勒余项，讲义 p. 83）：</strong> $n$ 阶泰勒多项式之后的<strong>余项（remainder）</strong>定义为：</p>
          $$R_n[f; a](x) = f(x) - T_n[f; a](x), \qquad \text{等价于}\quad f(x) = T_n[f; a](x) + R_n[f; a](x). \tag{7.2}$$
          <p><strong>定理 7.9（带拉格朗日余项的泰勒定理，讲义 p. 83 及图 7.2）：</strong> 设 $n \in \mathbb{N}$，$J$ 为开区间，且 $f$ 在 $J$ 上具有直至 $n + 1$ 阶的连续导数。若 $a, x \in J$ 且 $a \neq x$，则存在一个<strong>严格位于 $a$ 与 $x$ 之间</strong>的点 $\xi$（即当 $a < x$ 时 $a < \xi < x$；当 $x < a$ 时 $x < \xi < a$），使得：</p>
          $$f(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k + \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}, \qquad R_n[f; a](x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}. \tag{7.3–7.4}$$
          <p>当 $x = a$ 时，由定义 7.8 直接得 $R_n[f; a](a) = 0$。<strong>讲义考纲定位说明（p. 83）：</strong> 讲义正文明确将定理 7.9 列为<strong>“陈述不证（stated without proof）”</strong>，因为其标准证明依赖罗尔定理与中值定理工具（不在本课程讲义正文范围内）；但定理的前提条件与余项公式本身是核心必考内容（下方折叠框提供拓展证明导览供追根溯源）。</p>
          <p><strong>删去区间光滑性前提的反例：</strong> 考察 $f(x) = |x|$ 在开区间 $J = (-1, 1)$ 上以 $a = \frac{1}{2}$ 为中心的一阶泰勒多项式。在 $\frac{1}{2}$ 附近 $f(x) = x$，故 $T_1\bigl[|x|; \frac{1}{2}\bigr](x) = \frac{1}{2} + \left(x - \frac{1}{2}\right) = x$。取 $x = -\frac{1}{2}$ 时真实余项为 $R_1\bigl(-\frac{1}{2}\bigr) = \frac{1}{2} - \left(-\frac{1}{2}\right) = 1 \neq 0$，但对区间内一切 $y \neq 0$ 均有 $f''(y) = 0$！定理失效的根源正是 $0 \in \left(-\frac{1}{2}, \frac{1}{2}\right)$ 处不可导——哪怕连接 $a$ 与 $x$ 的区间内仅有一个点破坏高阶可导性，拉格朗日余项公式便不再成立。</p>`,
          noteEn: String.raw`<strong>2023–24 Exam Q3(b)(ii) Feedback Alert:</strong> When asked to state the Lagrange remainder, writing $\frac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1}$ <em>without</em> specifying that $\xi$ lies strictly between $a$ and $x$ loses marks! Remember also that $\xi$ depends on $x$ (and on $a, n$), is generally <em>not</em> the midpoint $\frac{a+x}{2}$, and applies equally when $x < a$ (where $\xi \in (x, a)$).`,
          noteZh: String.raw`<strong>2023–24 真题 Q3(b)(ii) 考官反馈扣分警示：</strong> 考官评卷反馈明确指出，许多考生写对了分式 $\frac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1}$，却因<strong>漏写介点 $\xi$ 的取值范围说明（严格位于展开中心与求值点之间）</strong>而失分！同时切记 $\xi$ 随 $x$ 变化，通常并不是区间中点 $\frac{a + x}{2}$，且当 $x < a$ 时同样适用（此时 $x < \xi < a$）。`,
          proofEn: String.raw`<p><strong>Proof Sketch Beyond Notes (Auxiliary-Function Telescoping via Rolle's Theorem — Non-Examinable Enrichment):</strong></p>
          <ol>
            <li><strong>Fixing $x \neq a$ and defining the moving-centre remainder $g(t)$:</strong> Fix $a, x \in J$ with $a \neq x$, and for $t$ on the closed interval between $a$ and $x$ define
            $$g(t) = f(x) - \sum_{k=0}^n \frac{f^{(k)}(t)}{k!}(x - t)^k.$$
            Notice that $g(x) = f(x) - f(x) = 0$ and $g(a) = f(x) - T_n[f; a](x) = R_n[f; a](x)$.</li>
            <li><strong>Telescoping $g'(t)$ via the Product Rule:</strong> Differentiating $g(t)$ with respect to $t$ gives $g'(t) = -f'(t) - \sum_{k=1}^n \left[\frac{f^{(k+1)}(t)}{k!}(x - t)^k - \frac{f^{(k)}(t)}{(k - 1)!}(x - t)^{k - 1}\right]$. Every intermediate term cancels in a telescoping sum, leaving only the $k = n$ leading derivative:
            $$g'(t) = -\frac{f^{(n+1)}(t)}{n!}(x - t)^n.$$</li>
            <li><strong>Applying Rolle's Theorem to extract $\xi$:</strong> Define $\Phi(t) = g(t) - \left(\frac{x - t}{x - a}\right)^{n+1} g(a)$. Then $\Phi$ is continuous on the closed interval between $a$ and $x$, differentiable on the open interval between them, and satisfies $\Phi(a) = g(a) - g(a) = 0$ and $\Phi(x) = g(x) - 0 = 0$. By Rolle's Theorem, there exists $\xi$ strictly between $a$ and $x$ such that
            $$0 = \Phi'(\xi) = -\frac{f^{(n+1)}(\xi)}{n!}(x - \xi)^n + \frac{(n + 1)(x - \xi)^n}{(x - a)^{n+1}}g(a).$$
            Since $\xi \neq x$, dividing by $(x - \xi)^n \neq 0$ yields $R_n[f; a](x) = g(a) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>拓展证明导览 / Proof Sketch Beyond Notes（变中心裂项对消与罗尔定理构造法 —— 供理解定理来源，不作考纲要求）：</strong></p>
          <ol>
            <li><strong>固定求值点 $x \neq a$ 并构造变中心余项函数 $g(t)$：</strong> 固定 $a, x \in J\ (a \neq x)$，对位于 $a$ 与 $x$ 闭区间上的变量 $t$ 定义：
            $$g(t) = f(x) - \sum_{k=0}^n \frac{f^{(k)}(t)}{k!}(x - t)^k.$$
            直接检验端点值：$g(x) = f(x) - f(x) = 0$，且 $g(a) = f(x) - T_n[f; a](x) = R_n[f; a](x)$。</li>
            <li><strong>对 $t$ 求导实现裂项相消：</strong> 对求和式中每一项关于 $t$ 应用乘积法则，得 $g'(t) = -f'(t) - \sum_{k=1}^n \left[\frac{f^{(k+1)}(t)}{k!}(x - t)^k - \frac{f^{(k)}(t)}{(k - 1)!}(x - t)^{k - 1}\right]$。相邻项逐一正负抵消后，仅剩最高阶最后一项：
            $$g'(t) = -\frac{f^{(n+1)}(t)}{n!}(x - t)^n.$$</li>
            <li><strong>引入配平函数 $\Phi(t)$ 并调用罗尔定理：</strong> 令 $\Phi(t) = g(t) - \left(\frac{x - t}{x - a}\right)^{n+1} g(a)$，则 $\Phi$ 在连接 $a, x$ 的闭区间上连续、开区间内可导，且两端满足 $\Phi(a) = 0 = \Phi(x)$。由罗尔定理，存在严格介于 $a$ 与 $x$ 之间的点 $\xi$ 使 $\Phi'(\xi) = 0$，即：
            $$-\frac{f^{(n+1)}(\xi)}{n!}(x - \xi)^n + \frac{(n + 1)(x - \xi)^n}{(x - a)^{n+1}}g(a) = 0.$$
            因 $\xi$ 严格位于 $a, x$ 之间故 $x - \xi \neq 0$，同除以 $(x - \xi)^n$ 整理即得 $R_n[f; a](x) = g(a) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Corollary 7.10, Condition 7.11, Remark 7.12 & Examples 7.13–7.14 — Lagrange Error Bound & Parity Bonus (Notes pp. 83–84)",
          labelZh: "推论 7.10、条件 7.11、注记 7.12 与例 7.13–7.14 —— 拉格朗日误差上界、EVT 保证与对称升阶（讲义 pp. 83–84）",
          contentEn: String.raw`<p><strong>Corollary 7.10 (Lagrange error bound) &amp; Condition 7.11 (Local bounded derivatives, Notes pp. 83–84):</strong> Under the hypotheses of Theorem 7.9, suppose that there is a constant $M \ge 0$ satisfying</p>
          $$|f^{(n+1)}(y)| \le M \qquad \text{for every } y \text{ between } a \text{ and } x \quad \text{(Condition 7.11).}$$
          <p>Then the approximation error satisfies the explicit <strong>Lagrange error bound</strong>（拉格朗日误差上界）:</p>
          $$|R_n[f; a](x)| = \bigl|f(x) - T_n[f; a](x)\bigr| \le \frac{M}{(n + 1)!}|x - a|^{n+1}. \tag{7.5}$$
          <ul>
            <li><strong>Remark 7.12 — Why $M$ Always Exists (Notes p. 84):</strong> Under Theorem 7.9, $f^{(n+1)}$ is continuous on the closed bounded interval $[\min(a, x), \max(a, x)]$, so the <strong>Extreme Value Theorem (Theorem 3.26 in Chapter 3)</strong> guarantees that $|f^{(n+1)}|$ attains a finite maximum there. In practice we need not find the exact maximum if a simple, slightly larger explicit $M$ already gives the desired accuracy.</li>
            <li><strong>Example 7.13 — Approximating $e^{0.1}$ with Guaranteed Error (Notes p. 84):</strong> At $x = 0.1$, $T_3[e^x; 0](0.1) = 1 + 0.1 + \frac{0.1^2}{2} + \frac{0.1^3}{6} = \frac{6631}{6000} = 1.105166\ldots$. On $[0, 0.1]$, $f^{(4)}(y) = e^y \le e^{0.1} < e^1 = e$. Taking $M = e$ in (7.5) yields a non-circular guaranteed bound:
            $$\bigl|e^{0.1} - T_3(0.1)\bigr| \le \frac{e}{4!}(0.1)^4 < 1.14 \times 10^{-5} \qquad \left(\text{exact }\frac{e}{240000} \approx 1.133 \times 10^{-5}\right).$$</li>
            <li><strong>Example 7.14 — Approximating $\cos x$ &amp; the Parity Bonus (Notes p. 84):</strong> For $T_2[\cos x; 0](x) = 1 - \frac{x^2}{2}$ ($n = 2$), $|f^{(3)}(y)| = |\sin y| \le 1$ gives $\bigl|\cos x - \bigl(1 - \frac{x^2}{2}\bigr)\bigr| \le \frac{|x|^3}{3!}$. However, since $\cos^{(3)}(0) = \sin 0 = 0$, the cubic polynomial $T_3[\cos x; 0](x)$ is the <em>exact same polynomial</em> $1 - \frac{x^2}{2}$! Applying (7.5) with $n = 3$ and $|f^{(4)}(y)| = |\cos y| \le 1$ upgrades the bound for free to $\bigl|\cos x - \bigl(1 - \frac{x^2}{2}\bigr)\bigr| \le \frac{|x|^4}{4!}$, which is strictly sharper whenever $0 < |x| < 4$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>推论 7.10（拉格朗日误差上界）与条件 7.11（局部导数有界条件，讲义 pp. 83–84）：</strong> 在定理 7.9 的前提下，若存在常数 $M \ge 0$ 满足<strong>条件 7.11</strong>：</p>
          $$|f^{(n+1)}(y)| \le M \qquad \text{对介于 } a \text{ 与 } x \text{ 之间的每一个 } y \text{ 成立，}$$
          <p>则逼近误差满足显式的<strong>拉格朗日误差上界（Lagrange error bound）</strong>：</p>
          $$|R_n[f; a](x)| = \bigl|f(x) - T_n[f; a](x)\bigr| \le \frac{M}{(n + 1)!}|x - a|^{n+1}. \tag{7.5}$$
          <ul>
            <li><strong>注记 7.12 —— 与第 3 章最值定理的衔接（讲义 p. 84）：</strong> 在定理 7.9 的假设下，$f^{(n+1)}$ 在连接 $a$ 与 $x$ 的有界闭区间 $[\min(a, x), \max(a, x)]$ 上连续，故由第 3 章<strong>最值定理（Extreme Value Theorem，定理 3.26）</strong>知满足条件 7.11 的常数 $M$ 必然存在！实战中无需强求精确最大值，只需选取一个不含未知量且足够小的显式上界 $M$ 即可。</li>
            <li><strong>例 7.13 —— $e^{0.1}$ 的保证误差估计（讲义 p. 84）：</strong> 取 $T_3[e^x; 0](0.1) = 1 + 0.1 + \frac{0.1^2}{2} + \frac{0.1^3}{6} = \frac{6631}{6000} = 1.105166\ldots$。在闭区间 $[0, 0.1]$ 上 $f^{(4)}(y) = e^y$ 单调递增，为避免循环使用待估的 $e^{0.1}$，利用 $e^y \le e^{0.1} < e^1 = e$ 取 $M = e$，代入 (7.5) 得严格上界：
            $$\bigl|e^{0.1} - T_3(0.1)\bigr| \le \frac{e}{4!}(0.1)^4 < 1.14 \times 10^{-5} \qquad \left(\text{精确比值 }\frac{e}{240000} \approx 1.133 \times 10^{-5}\right).$$</li>
            <li><strong>例 7.14 —— 余弦逼近与偶对称免费升阶现象（讲义 p. 84）：</strong> 对 $T_2[\cos x; 0](x) = 1 - \frac{x^2}{2}$ 直接取 $n = 2$，由 $|f^{(3)}(y)| = |\sin y| \le 1$ 可得合法上界 $\bigl|\cos x - \bigl(1 - \frac{x^2}{2}\bigr)\bigr| \le \frac{|x|^3}{3!}$。但注意到偶对称性使 $\cos^{(3)}(0) = \sin 0 = 0$，故三阶多项式 $T_3[\cos x; 0](x)$ 与 $T_2(x)$ <strong>完全相同</strong>！将同一多项式视为 $T_3$（取 $n = 3$，$|f^{(4)}(y)| = |\cos y| \le 1$）即可免费升阶为更紧的误差界 $\bigl|\cos x - \bigl(1 - \frac{x^2}{2}\bigr)\bigr| \le \frac{|x|^4}{4!}$（当 $0 < |x| < 4$ 时严格更优）。</li>
          </ul>`,
          noteEn: String.raw`<strong>Endpoint monotonicity check when choosing $M$:</strong> Never blindly plug $y = x$ or $y = a$ into $|f^{(n+1)}(y)|$! Always write down the closed interval $[\min(a, x), \max(a, x)]$ first and check whether $|f^{(n+1)}(y)|$ increases or decreases on it: for $e^y$ on $[0, 0.2]$ the maximum is at the right endpoint $0.2$, whereas for $y^{-4}$ on $[0.9, 1]$ the maximum is at the <strong>left</strong> endpoint $0.9$!`,
          noteZh: String.raw`<strong>选取 $M$ 时的区间单调性铁律：</strong> 切忌不加判断地把 $y = a$ 或 $y = x$ 代入 $|f^{(n+1)}(y)|$！动笔第一步必须先写出连接 $a$ 与 $x$ 的闭区间 $[\min(a, x), \max(a, x)]$，再检查 $|f^{(n+1)}(y)|$ 在该区间上的增减性：例如 $e^y$ 在 $[0, 0.2]$ 上取右端点 $y = 0.2$，而反幂函数 $y^{-4}$ 在 $[0.9, 1]$ 上则在<strong>左端点 $y = 0.9$</strong> 处取最大值！`,
          proofEn: String.raw`<p><strong>Proof of Corollary 7.10 (Notes p. 84):</strong></p>
          <ol>
            <li><strong>Trivial case $x = a$:</strong> When $x = a$, Definition 7.8 gives $|R_n[f; a](a)| = 0$, and the right-hand side of (7.5) is $\frac{M}{(n+1)!}|a - a|^{n+1} = 0$, so (7.5) holds with equality.</li>
            <li><strong>Locating $\xi$ for $x \neq a$:</strong> When $x \neq a$, Theorem 7.9 provides $\xi$ strictly between $a$ and $x$ satisfying $R_n[f; a](x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$. Because $\xi$ lies between $a$ and $x$, Condition 7.11 applies at $y = \xi$ and gives $|f^{(n+1)}(\xi)| \le M$.</li>
            <li><strong>Taking absolute values:</strong> Since $(n + 1)! > 0$ and $|(x - a)^{n+1}| = |x - a|^{n+1} \ge 0$, taking absolute values and multiplying the inequality $|f^{(n+1)}(\xi)| \le M$ by $\frac{|x - a|^{n+1}}{(n + 1)!}$ yields
            $$|R_n[f; a](x)| = \left|\frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}\right| = \frac{|f^{(n+1)}(\xi)|}{(n + 1)!}|x - a|^{n+1} \le \frac{M}{(n + 1)!}|x - a|^{n+1}. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>推论 7.10 完整证明（讲义 p. 84）：</strong></p>
          <ol>
            <li><strong>平凡边界情形 $x = a$：</strong> 当 $x = a$ 时，由定义 7.8 知 $|R_n[f; a](a)| = 0$，而式 (7.5) 右端亦为 $\frac{M}{(n+1)!}|a - a|^{n+1} = 0$，不等式取等号成立。</li>
            <li><strong>当 $x \neq a$ 时调用定理 7.9 与条件 7.11：</strong> 由定理 7.9，存在严格介于 $a$ 与 $x$ 之间的点 $\xi$ 使式 (7.4) 成立。由于 $\xi$ 位于 $a$ 与 $x$ 之间，条件 7.11 在 $y = \xi$ 处生效，给出 $|f^{(n+1)}(\xi)| \le M$。</li>
            <li><strong>取绝对值放缩：</strong> 注意到 $(n + 1)! > 0$ 且 $|x - a|^{n+1} > 0$，对式 (7.4) 两边取绝对值并用 $M$ 放大分子：
            $$|R_n[f; a](x)| = \left|\frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}\right| = \frac{|f^{(n+1)}(\xi)|}{(n + 1)!}|x - a|^{n+1} \le \frac{M}{(n + 1)!}|x - a|^{n+1}. \quad \square$$</li>
          </ol>`
        }
      ]
    },
    {
      id: "7.3",
      titleEn: "7.3 Local Error via Big-O Notation and Richardson Extrapolation",
      titleZh: "7.3 局部误差的大 O 语言与 Richardson 外推",
      intuition: {
        en: String.raw`<p><strong>Focusing on How Errors Scale When Step Size Shrinks:</strong> When designing or comparing local approximations as a step size $h \to 0$, tracking exact constants like $\frac{e}{24}$ at every line obscures the key structural question: if we halve the step $h \mapsto h/2$, does the error drop by $\frac{1}{2}$ (first-order), $\frac{1}{4}$ (second-order), or $\frac{1}{16}$ (fourth-order)? Big-$O$ notation packages all local remainder terms bounded by a constant multiple of $|h|^p$ into a clean algebraic symbol $O(h^p)$.</p>
        <p><strong>Predict Before Reading:</strong> Suppose a numerical derivative formula satisfies $D(h) = f'(x) + K h^2 + O(h^4)$ where the leading error coefficient $K = \frac{f^{(3)}(x)}{6}$ is unknown. How can evaluating the <em>same</em> formula at $h$ and $h/2$ annihilate $K h^2$ completely without ever computing $f^{(3)}(x)$?</p>`,
        zh: String.raw`<p><strong>抓住步长缩小时误差衰减的“阶”：</strong> 在分析局部逼近或数值公式随步长 $h \to 0$ 的表现时，如果每一步代数变形都背着 $\frac{e}{24}$ 这类繁琐常数，反而会掩盖最核心的缩放规律：当步长减半 $h \mapsto h/2$ 时，误差究竟缩小为原来的 $\frac{1}{2}$（一阶）、$\frac{1}{4}$（二阶）还是 $\frac{1}{16}$（四阶）？大 $O$ 记号把局部受 $C|h|^p$ 控制的所有高阶尾项统一打包为 $O(h^p)$，使误差阶的代数运算一目了然。</p>
        <p><strong>先预测再往下读：</strong> 假设某个数值求导公式满足 $D(h) = f'(x) + K h^2 + O(h^4)$，其中主误差系数 $K = \frac{f^{(3)}(x)}{6}$ 是未知的。为什么只需把步长取为 $h$ 和 $h/2$ 各算一次，就能在不求三阶导数 $f^{(3)}(x)$ 的前提下把 $K h^2$ 彻底消成零？</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 7.16 & Example 7.17 — Big-O Notation Near Zero and Near a (Notes p. 85)",
          labelZh: "定义 7.16 与例 7.17 —— 零点与 a 点附近的大 O 记号及无极限反例（讲义 p. 85）",
          contentEn: String.raw`<p><strong>Definition 7.16 (Big-$O$ notation near zero and near $a$, Notes p. 85):</strong> Let $p > 0$. Writing</p>
          $$r(h) = O(h^p) \qquad \text{as } h \to 0 \tag{7.6}$$
          <p>means that there exist constants $C > 0$ and $\delta > 0$ such that</p>
          $$|r(h)| \le C|h|^p \qquad \text{whenever } 0 < |h| < \delta.$$
          <p>Near a general point $a$, $r(x) = O\bigl((x - a)^p\bigr)$ as $x \to a$ means $|r(x)| \le C|x - a|^p$ whenever $0 < |x - a| < \delta$. By the additive convention (Notes p. 86), writing $A(h) = B(h) + O(h^p)$ means $A(h) - B(h) = O(h^p)$, for instance $e^h = 1 + h + \frac{h^2}{2} + O(h^3)$ as $h \to 0$.</p>
          <ul>
            <li><strong>Example 7.17 — Reading Definition 7.16 (Notes p. 85):</strong> Let $r(h) = 3h^2 - h^3$. For $0 < |h| < 1$ ($\delta = 1$), $|h|^3 = |h|^2|h| < |h|^2$, so the triangle inequality gives
            $$|r(h)| = |3h^2 - h^3| \le 3|h|^2 + |h|^3 \le 3|h|^2 + |h|^2 = 4|h|^2.$$
            Hence $r(h) = O(h^2)$ as $h \to 0$, with one valid pair $C = 4$ and $\delta = 1$.</li>
            <li><strong>What Big-$O$ Does and Does NOT Assert (Notes p. 85):</strong> (1) $O(h^p)$ describes a <em>class</em> of functions satisfying an inequality bound, not a single function or number, and $C$ need not equal $1$; (2) the lecture notes define <strong>only Big-$O$</strong> (little-$o$ notation is never defined or used in J1MFC); (3) Definition 7.16 does <strong>not</strong> require $\frac{r(h)}{h^p}$ to have a limit as $h \to 0$! Indeed, $r(h) = h^2\sin(1/h)$ satisfies $|r(h)| \le 1\cdot|h|^2$ for all $h \neq 0$, so $r(h) = O(h^2)$ as $h \to 0$, yet $\frac{r(h)}{h^2} = \sin(1/h)$ oscillates between $-1$ and $1$ without a limit.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定义 7.16（零点与 $a$ 点附近的大 $O$ 记号，讲义 p. 85）：</strong> 设 $p > 0$。记号</p>
          $$r(h) = O(h^p) \qquad (h \to 0) \tag{7.6}$$
          <p>是指存在常数 $C > 0$ 与 $\delta > 0$，使得：</p>
          $$|r(h)| \le C|h|^p \qquad \text{对一切满足 } 0 < |h| < \delta \text{ 的 } h \text{ 成立。}$$
          <p>同理，在点 $a$ 附近记 $r(x) = O\bigl((x - a)^p\bigr)\ (x \to a)$，意指当 $0 < |x - a| < \delta$ 时 $|r(x)| \le C|x - a|^p$。按讲义 p. 86 的加法简写约定，$A(h) = B(h) + O(h^p)$ 严格定义为差值满足 $A(h) - B(h) = O(h^p)$，例如 $e^h = 1 + h + \frac{h^2}{2} + O(h^3)\ (h \to 0)$。</p>
          <ul>
            <li><strong>例 7.17 —— 直接按定义验证（讲义 p. 85）：</strong> 设 $r(h) = 3h^2 - h^3$。限制在去心邻域 $0 < |h| < 1$（取 $\delta = 1$），此时 $|h|^3 = |h|^2|h| < |h|^2$，由三角不等式得：
            $$|r(h)| = |3h^2 - h^3| \le 3|h|^2 + |h|^3 \le 3|h|^2 + |h|^2 = 4|h|^2.$$
            因此当 $h \to 0$ 时 $r(h) = O(h^2)$，其中一组可行常数为 $C = 4,\ \delta = 1$（常数选取不唯一，如取 $\delta = \frac{1}{2},\ C = \frac{7}{2}$ 同样合法）。</li>
            <li><strong>大 $O$ 记号三大核心辨析与反例（讲义 p. 85）：</strong> ① $O(h^p)$ 代表满足不等式上界的一类函数，并非某一个特定函数，等号是单向归属记号且 $C$ 不必为 $1$；② 本课程全书<strong>只定义并使用大 $O$ 记号</strong>，不定义也不使用小 $o$ 记号；③ 定义 7.16 <strong>绝不要求比值 $\frac{r(h)}{h^p}$ 的极限存在</strong>！典型反例：取 $r(h) = h^2\sin(1/h)\ (h \neq 0)$，则 $|r(h)| \le 1\cdot|h|^2$ 恒成立，故 $r(h) = O(h^2)\ (h \to 0)$，但 $\frac{r(h)}{h^2} = \sin(1/h)$ 在 $h \to 0$ 时剧烈振荡、极限不存在。</li>
          </ul>`,
          noteEn: String.raw`<strong>Do NOT confuse $h \to 0$ with $n \to \infty$!</strong> In algorithm analysis ($n \to \infty$), $n^2 \le n^4$ for $n \ge 1$. Near zero ($0 < |h| < 1$), the ordering <strong>reverses</strong>: $|h|^4 < |h|^3 < |h|^2 < |h| < 1$! Thus as $h \to 0$, higher powers are <em>smaller</em>, so $3h^2 - h^3$ is dominated by $3h^2$ and belongs to $O(h^2)$, NOT $O(h^3)$.`,
          noteZh: String.raw`<strong>严禁将 $h \to 0$ 与算法复杂度中的 $n \to \infty$ 搞反！</strong> 当 $n \to \infty$（$n \ge 1$）时高次幂更大（$n^2 \le n^4$）；但在零点附近 $0 < |h| < 1$ 时大小关系<strong>完全反转</strong>：$|h|^4 < |h|^3 < |h|^2 < |h| < 1$！因此在 $h \to 0$ 时幂次越高反而越小，$3h^2 - h^3$ 中起主导作用的是低次项 $3h^2$，整体属于 $O(h^2)$ 而绝不是 $O(h^3)$。`
        },
        {
          type: "proposition",
          labelEn: "Proposition 7.18 & Structural Big-O Rules — Linearity, Scaling, Division & Remainder Order (Notes pp. 85–87)",
          labelZh: "命题 7.18 与大 O 运算法则 —— 线性性、指数弱化、步长缩放、除 h 降阶与泰勒余项阶（讲义 pp. 85–87）",
          contentEn: String.raw`<p><strong>Proposition 7.18 (Elementary big-$O$ rules, Notes pp. 85–86):</strong> Let $p > 0$ and consider $h \to 0$:</p>
          <ol>
            <li><strong>Sum rule:</strong> If $r(h) = O(h^p)$ and $s(h) = O(h^p)$, then $r(h) + s(h) = O(h^p)$.</li>
            <li><strong>Scalar multiple:</strong> If $r(h) = O(h^p)$ and $c \in \mathbb{R}$ is a fixed constant, then $c\,r(h) = O(h^p)$.</li>
          </ol>
          <p><strong>Four Essential Companion Rules &amp; Order Comparison (Notes pp. 86–87 &amp; Fig. 7.3):</strong></p>
          <ul>
            <li><strong>Weakening the exponent:</strong> If $r(h) = O(h^p)$ as $h \to 0$ and $0 < q < p$, then $r(h) = O(h^q)$ as $h \to 0$ (hence $O(h^p) + O(h^q) = O(h^q)$).</li>
            <li><strong>Step-size scaling:</strong> If $r(h) = O(h^p)$ as $h \to 0$ and $c \neq 0$ is fixed, then $r(ch) = O(h^p)$ as $h \to 0$ (for example $r(-h) = O(h^p)$ and $r(h/2) = O(h^p)$).</li>
            <li><strong>Division by $h$:</strong> If $p > 1$ and $r(h) = O(h^p)$ as $h \to 0$, then $\frac{r(h)}{h} = O(h^{p-1})$ as $h \to 0$.</li>
            <li><strong>Big-$O$ form of Lagrange remainder (Eq. (7.7)):</strong> If $f$ satisfies Theorem 7.9 on an open interval containing $a$ (so $f^{(n+1)}$ is bounded near $a$), then
            $$R_n[f; a](x) = O\bigl((x - a)^{n+1}\bigr) \qquad \text{as } x \to a. \tag{7.7}$$</li>
            <li><strong>Comparing orders (Fig. 7.3):</strong> Since $\frac{|h|^4}{|h|^2} = |h|^2 \to 0$ as $h \to 0$, fourth-order errors shrink much more rapidly than second-order errors near $0$, though at any fixed finite $h$ the hidden constant $C$ still matters.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>命题 7.18（大 $O$ 基本线性运算法则，讲义 pp. 85–86）：</strong> 设 $p > 0$，考察极限过程 $h \to 0$：</p>
          <ol>
            <li><strong>加法法则：</strong> 若 $r(h) = O(h^p)$ 且 $s(h) = O(h^p)$，则 $r(h) + s(h) = O(h^p)$。</li>
            <li><strong>常数倍法则：</strong> 若 $r(h) = O(h^p)$ 且 $c \in \mathbb{R}$ 为固定实常数，则 $c\,r(h) = O(h^p)$。</li>
          </ol>
          <p><strong>四条配套结构性质与误差阶比较（讲义 pp. 86–87 及图 7.3）：</strong></p>
          <ul>
            <li><strong>指数弱化（高阶归入低阶）：</strong> 若当 $h \to 0$ 时 $r(h) = O(h^p)$ 且 $0 < q < p$，则亦有 $r(h) = O(h^q)$（因此不同阶相加时低阶吸收高阶：$O(h^p) + O(h^q) = O(h^q)$）。</li>
            <li><strong>步长缩放不变性：</strong> 若 $r(h) = O(h^p)$ 且固定常数 $c \neq 0$，则当 $h \to 0$ 时 $r(ch) = O(h^p)$（特别地，$c = -1$ 给出 $r(-h) = O(h^p)$，$c = \frac{1}{2}$ 给出 $r(h/2) = O(h^p)$）。</li>
            <li><strong>除以 $h$ 降阶法则：</strong> 若 $p > 1$ 且 $r(h) = O(h^p)$，则 $\frac{r(h)}{h} = O(h^{p-1})\ (h \to 0)$。</li>
            <li><strong>拉格朗日余项的大 $O$ 形式（式 (7.7)）：</strong> 若 $f$ 在包含 $a$ 的开区间上具有连续的 $(n + 1)$ 阶导数（使 $f^{(n+1)}$ 在 $a$ 附近有界），则：
            $$R_n[f; a](x) = O\bigl((x - a)^{n+1}\bigr) \qquad (x \to a). \tag{7.7}$$</li>
            <li><strong>局部误差阶的比较（图 7.3）：</strong> 由 $\frac{|h|^4}{|h|^2} = |h|^2 \to 0\ (h \to 0)$ 知，随着 $h \to 0$，四阶误差比二阶误差衰减快得多；但在任何固定的有限步长 $h$ 处，隐含常数 $C$ 的大小依然会影响实际误差。</li>
          </ul>`,
          noteEn: String.raw`<strong>Algebraic trap — $O(h^4) - O(h^4)$ is NOT $0$!</strong> When subtracting two expansions $A(h) = \dots + O(h^5)$ and $B(h) = \dots + O(h^5)$, the two $O(h^5)$ symbols stand for two <em>different</em> remainder functions $r_1(h)$ and $r_2(h)$! By Proposition 7.18(1)–(2), $r_1(h) - r_2(h) = r_1(h) + (-1)r_2(h) = O(h^5)$, never $0$. Also note in Proposition 7.18(2) that when $c = 0$, Definition 7.16 requires $C > 0$ strictly, so one chooses any positive number such as $C = 1$.`,
          noteZh: String.raw`<strong>运算铁律 —— 切勿把 $O(h^5) - O(h^5)$ 消成 $0$！</strong> 两式相减时，两个 $O(h^5)$ 分别代表<strong>不同的余项函数</strong> $r_1(h)$ 与 $r_2(h)$！由命题 7.18(1)–(2)，$r_1(h) - r_2(h) = r_1(h) + (-1)r_2(h) = O(h^5)$，绝不能当成同一个代数项相减得 $0$。此外在证明命题 7.18(2) 时需注意边界情形 $c = 0$：定义 7.16 要求常数严格为正 $C > 0$，此时不能取 $|c|C_1 = 0$，而应任取正数如 $C = 1$。`,
          proofEn: String.raw`<p><strong>Proofs of Proposition 7.18 and the Four Companion Rules (Notes pp. 85–86):</strong></p>
          <ol>
            <li><strong>Sum rule (Prop. 7.18(1)):</strong> Suppose $|r(h)| \le C_1|h|^p$ on $0 < |h| < \delta_1$ and $|s(h)| \le C_2|h|^p$ on $0 < |h| < \delta_2$ ($C_1, C_2, \delta_1, \delta_2 > 0$). Set $\delta = \min\{\delta_1, \delta_2\} > 0$ and $C = C_1 + C_2 > 0$. For $0 < |h| < \delta$, both bounds apply simultaneously, and the triangle inequality gives $|r(h) + s(h)| \le |r(h)| + |s(h)| \le (C_1 + C_2)|h|^p = C|h|^p$.</li>
            <li><strong>Scalar multiple (Prop. 7.18(2)):</strong> Suppose $|r(h)| \le C_1|h|^p$ on $0 < |h| < \delta_1$. If $c = 0$, $|0\cdot r(h)| = 0 \le 1\cdot|h|^p$ holds on $0 < |h| < \delta_1$ with $C = 1 > 0$. If $c \neq 0$, then $|c\,r(h)| = |c||r(h)| \le (|c|C_1)|h|^p$ holds on $0 < |h| < \delta_1$ with $C = |c|C_1 > 0$.</li>
            <li><strong>Exponent weakening ($0 < q < p$):</strong> Given $|r(h)| \le C|h|^p$ on $0 < |h| < \delta$, set $\delta' = \min\{\delta, 1\} > 0$. Whenever $0 < |h| < \delta'$, we have $|h| < 1$ and $p - q > 0$, so $|h|^p = |h|^q |h|^{p-q} < |h|^q$, giving $|r(h)| \le C|h|^q$.</li>
            <li><strong>Step-size scaling ($c \neq 0$) &amp; division by $h$ ($p > 1$):</strong> Given $|r(u)| \le C|u|^p$ for $0 < |u| < \delta$:
              <ul>
                <li>Set $\delta' = \frac{\delta}{|c|} > 0$ and $C' = C|c|^p > 0$. Whenever $0 < |h| < \delta'$, $u = ch$ satisfies $0 < |ch| < \delta$, so $|r(ch)| \le C|ch|^p = (C|c|^p)|h|^p = C'|h|^p$.</li>
                <li>If $p > 1$, then $p - 1 > 0$, and dividing $|r(h)| \le C|h|^p$ by $|h| > 0$ on $0 < |h| < \delta$ gives $\left|\frac{r(h)}{h}\right| \le C|h|^{p-1}$.</li>
              </ul>
            </li>
            <li><strong>Lagrange remainder order (Eq. (7.7)):</strong> Choose $\delta > 0$ so $[a - \delta, a + \delta] \subset J$. By the Extreme Value Theorem (Remark 7.12), $|f^{(n+1)}(y)| \le M$ on $[a - \delta, a + \delta]$ for some $M \ge 0$. Set $C = \max\left\{\frac{M}{(n+1)!},\, 1\right\} > 0$; then Corollary 7.10 gives $|R_n[f; a](x)| \le \frac{M}{(n+1)!}|x - a|^{n+1} \le C|x - a|^{n+1}$ whenever $0 < |x - a| < \delta$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 7.18 及四条结构性质的完整分步证明（讲义 pp. 85–86）：</strong></p>
          <ol>
            <li><strong>加法法则（命题 7.18(1)）：</strong> 设当 $0 < |h| < \delta_1$ 时 $|r(h)| \le C_1|h|^p$，当 $0 < |h| < \delta_2$ 时 $|s(h)| \le C_2|h|^p$（$C_1, C_2, \delta_1, \delta_2 > 0$）。取公共邻域半径 $\delta = \min\{\delta_1, \delta_2\} > 0$ 及 $C = C_1 + C_2 > 0$，则对一切 $0 < |h| < \delta$，由三角不等式得 $|r(h) + s(h)| \le |r(h)| + |s(h)| \le (C_1 + C_2)|h|^p = C|h|^p$。</li>
            <li><strong>常数倍法则（命题 7.18(2)）：</strong> 设当 $0 < |h| < \delta_1$ 时 $|r(h)| \le C_1|h|^p$。若 $c = 0$，取正数 $C = 1 > 0$，则 $|0\cdot r(h)| = 0 \le 1\cdot|h|^p$ 在 $0 < |h| < \delta_1$ 上成立；若 $c \neq 0$，取 $C = |c|C_1 > 0$，则 $|c\,r(h)| = |c||r(h)| \le C|h|^p$ 在 $0 < |h| < \delta_1$ 上成立。</li>
            <li><strong>指数弱化（$0 < q < p$）：</strong> 设 $|r(h)| \le C|h|^p$ 在 $0 < |h| < \delta$ 上成立，令 $\delta' = \min\{\delta, 1\} > 0$。当 $0 < |h| < \delta'$ 时有 $0 < |h| < 1$ 且 $p - q > 0$，故 $|h|^p = |h|^q|h|^{p-q} < |h|^q$，从而 $|r(h)| \le C|h|^q$。</li>
            <li><strong>步长缩放（$c \neq 0$）与除以 $h$ 降阶（$p > 1$）：</strong> 设当 $0 < |u| < \delta$ 时 $|r(u)| \le C|u|^p$：
              <ul>
                <li>令 $\delta' = \frac{\delta}{|c|} > 0$ 且 $C' = C|c|^p > 0$。当 $0 < |h| < \delta'$ 时，变量 $u = ch$ 满足 $0 < |ch| < \delta$，落入原邻域，故 $|r(ch)| \le C|ch|^p = (C|c|^p)|h|^p = C'|h|^p$。</li>
                <li>当 $p > 1$ 时指数 $p - 1 > 0$ 满足定义 7.16 的正指数要求；在 $0 < |h| < \delta$ 上将 $|r(h)| \le C|h|^p$ 两边同除以 $|h| > 0$ 立得 $\left|\frac{r(h)}{h}\right| \le C|h|^{p-1}$。</li>
              </ul>
            </li>
            <li><strong>拉格朗日余项阶（式 (7.7)）：</strong> 取 $\delta > 0$ 使闭区间 $[a - \delta, a + \delta] \subset J$。由最值定理（注记 7.12），存在 $M \ge 0$ 使 $[a - \delta, a + \delta]$ 上恒有 $|f^{(n+1)}(y)| \le M$。取 $C = \max\left\{\frac{M}{(n+1)!},\, 1\right\} > 0$，由推论 7.10 知当 $0 < |x - a| < \delta$ 时 $|R_n[f; a](x)| \le \frac{M}{(n+1)!}|x - a|^{n+1} \le C|x - a|^{n+1}$。 $\square$</li>
          </ol>`
        },
        {
          type: "method",
          labelEn: "Richardson Extrapolation — Cancelling Leading Error Terms (Notes pp. 87–88 & Week 3 Seminar 1 Slide 3)",
          labelZh: "Richardson 外推法 —— 线性组合双步长消去主误差项（讲义 pp. 87–88 & Week 3 Seminar 1 第 3 页）",
          contentEn: String.raw`<p><strong>Central Difference vs. Forward Difference (Notes p. 87):</strong> Expanding a $C^5$ function $f$ about $x$ to degree $4$ with remainder $O(h^5)$ shows that while the one-sided difference quotient $\frac{f(x+h)-f(x)}{h} = f'(x) + \frac{f''(x)}{2}h + O(h^2)$ is only first-order, the symmetric <strong>central-difference approximation</strong>（中心差商）cancels all even powers of $h$ in $f(x + h) - f(x - h)$ to reach second order:</p>
          $$D(h) := \frac{f(x + h) - f(x - h)}{2h} = f'(x) + \frac{f^{(3)}(x)}{6}h^2 + O(h^4) \qquad \text{as } h \to 0. \tag{7.8}$$
          <p><strong>Richardson Extrapolation Principle (Notes p. 88 &amp; Seminar 1 Slide 3):</strong> Halving $h$ to $h/2$ alone shrinks the leading error by $\frac{1}{4}$ without eliminating it: $D(h/2) = f'(x) + \frac{f^{(3)}(x)}{24}h^2 + O(h^4)$. Because we know the exact scaling ratio $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ of the $h^2$ term, multiplying $D(h/2)$ by $4$, subtracting $D(h)$, and dividing by $4 - 1 = 3$ cancels $\frac{f^{(3)}(x)}{6}h^2$ completely without ever evaluating $f^{(3)}(x)$:</p>
          $$\frac{4D(h/2) - D(h)}{3} = f'(x) + O(h^4) \qquad \text{as } h \to 0.$$
          <p>More generally, whenever an approximation satisfies $A(h) = L + K h^p + O(h^q)$ with $0 < p < q$ and unknown $K$, combining $A(h/2)$ and $A(h)$ via $\frac{2^p A(h/2) - A(h)}{2^p - 1} = L + O(h^q)$ eliminates the $O(h^p)$ leading error and boosts the order to $O(h^q)$.</p>`,
          contentZh: String.raw`<p><strong>从一阶单侧差商到二阶中心差商（讲义 p. 87）：</strong> 对 $x$ 附近具有 $5$ 阶连续导数的函数 $f$ 作 $4$ 阶泰勒展开（余项为 $O(h^5)$），单侧差商 $\frac{f(x+h)-f(x)}{h} = f'(x) + \frac{f''(x)}{2}h + O(h^2)$ 仅有一阶精度；而对称构造的<strong>中心差商（central-difference approximation）</strong>利用 $f(x + h) - f(x - h)$ 自动抵消所有偶次幂项，精度升至二阶：</p>
          $$D(h) := \frac{f(x + h) - f(x - h)}{2h} = f'(x) + \frac{f^{(3)}(x)}{6}h^2 + O(h^4) \qquad (h \to 0). \tag{7.8}$$
          <p><strong>Richardson 外推核心思想（讲义 p. 88 &amp; Seminar 1 第 3 页）：</strong> 单纯把步长减半为 $h/2$ 只能使主误差项缩小为原来的 $\frac{1}{4}$，即 $D(h/2) = f'(x) + \frac{f^{(3)}(x)}{24}h^2 + O(h^4)$，整体仍停留在二阶 $O(h^2)$。但正因为我们精确知道 $h^2$ 主误差项在步长减半时必按 $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ 缩放，将 $D(h/2)$ 乘以 $4$ 再减去 $D(h)$ 并除以权重和 $4 - 1 = 3$，即可在完全不计算 $f^{(3)}(x)$ 的情况下彻底消去 $h^2$ 项：</p>
          $$\frac{4D(h/2) - D(h)}{3} = f'(x) + O(h^4) \qquad (h \to 0).$$
          <p>推广到一般情形（Seminar 1 强调“这是推导方法而非死记公式”）：凡满足 $A(h) = L + K h^p + O(h^q)\ (0 < p < q)$ 的近似式，组合 $\frac{2^p A(h/2) - A(h)}{2^p - 1} = L + O(h^q)$ 均可一步消去 $O(h^p)$ 主误差项，将精度跃升至 $O(h^q)$。</p>`,
          noteEn: String.raw`<strong>Why Theorem 7.9 had to be applied to degree 4 ($f \in C^5$), not degree 3:</strong> Dividing $f(x + h) - f(x - h)$ by $2h$ lowers the remainder exponent by $1$! Had we stopped the Taylor expansion at degree $3$ with remainder $O(h^4)$, dividing by $2h$ would only give $D(h) = f'(x) + \frac{f^{(3)}(x)}{6}h^2 + O(h^3)$, masking the fact that the $h^3$ term in $D(h)$ also vanished when $\frac{f^{(4)}(x)}{24}h^4$ cancelled!`,
          noteZh: String.raw`<strong>为什么必须展开到 $4$ 阶（要求 $f \in C^5$）而不能停在 $3$ 阶：</strong> 因为计算 $D(h)$ 时要除以 $2h$，余项指数会降低 $1$ 阶！如果只展开到 $3$ 阶配余项 $O(h^4)$，除以 $2h$ 后只能写出 $O(h^3)$，从而漏掉了偶次项 $\frac{f^{(4)}(x)}{24}h^4$ 相减对消带来的免费红利，无法证出外推后高达 $O(h^4)$ 的四阶精度！`,
          proofEn: String.raw`<p><strong>Derivation of General Order-$p$ Richardson Extrapolation &amp; Numerical Benchmark:</strong></p>
          <ol>
            <li><strong>Step-size scaling at $h/2$:</strong> Suppose $A(h) = L + K h^p + e(h)$ where $e(h) = O(h^q)$ as $h \to 0$ with $0 < p < q$. Replacing $h$ by $h/2$ gives
            $$A(h/2) = L + K\left(\frac{h}{2}\right)^p + e(h/2) = L + \frac{K}{2^p}h^p + e(h/2).$$
            By the step-size scaling rule with fixed $c = \frac{1}{2} \neq 0$, $e(h/2) = O(h^q)$ as $h \to 0$.</li>
            <li><strong>Cancelling $K h^p$ while preserving $L$:</strong> Multiply the $A(h/2)$ expansion by $2^p$ and subtract the $A(h)$ expansion:
            $$2^p A(h/2) - A(h) = (2^p - 1)L + \bigl(K - K\bigr)h^p + \bigl(2^p e(h/2) - e(h)\bigr) = (2^p - 1)L + O(h^q)$$
            by Proposition 7.18(1)–(2). Since $p > 0 \implies 2^p - 1 > 0$, dividing by $2^p - 1$ gives $\frac{2^p A(h/2) - A(h)}{2^p - 1} = L + O(h^q)$ (setting $p = 2, q = 4$ recovers $\frac{4D(h/2) - D(h)}{3} = f'(x) + O(h^4)$).</li>
            <li><strong>Concrete numerical check ($f(x) = e^x$ at $x = 0$, $f'(0) = 1$, $h = 0.2$):</strong> Direct calculation gives $|D(0.2) - 1| \approx 6.68 \times 10^{-3}$ and $|D(0.1) - 1| \approx 1.67 \times 10^{-3}$ ($4\times$ smaller), whereas the Richardson combination $R = \frac{4D(0.1) - D(0.2)}{3}$ achieves $|R - 1| \approx 3.34 \times 10^{-6}$—roughly $500\times$ more accurate than $D(0.1)$, reusing only the four function evaluations already computed for $D(0.2)$ and $D(0.1)$ without any smaller step size or higher derivatives! $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>一般 $p$ 阶 Richardson 外推公式推导与数值算例验证：</strong></p>
          <ol>
            <li><strong>半步长代入与缩放法则：</strong> 设 $A(h) = L + K h^p + e(h)$，其中 $0 < p < q$ 且 $e(h) = O(h^q)\ (h \to 0)$。以 $h/2$ 替换 $h$ 得：
            $$A(h/2) = L + K\left(\frac{h}{2}\right)^p + e(h/2) = L + \frac{K}{2^p}h^p + e(h/2).$$
            对固定非零常数 $c = \frac{1}{2}$ 应用步长缩放性质，仍有 $e(h/2) = O(h^q)\ (h \to 0)$。</li>
            <li><strong>消去主误差项并保持目标值 $L$ 不变：</strong> 将上式乘以 $2^p$ 后减去 $A(h)$ 的展开式，利用命题 7.18 合并余项：
            $$2^p A(h/2) - A(h) = (2^p - 1)L + (K - K)h^p + \bigl(2^p e(h/2) - e(h)\bigr) = (2^p - 1)L + O(h^q).$$
            因 $p > 0 \implies 2^p - 1 > 0$，两边同除以 $2^p - 1$ 立得 $\frac{2^p A(h/2) - A(h)}{2^p - 1} = L + O(h^q)$（取 $p = 2, q = 4$ 即得中心差商外推式 $\frac{4D(h/2) - D(h)}{3} = f'(x) + O(h^4)$）。</li>
            <li><strong>具体数值验证（取 $f(x) = e^x$ 在 $x = 0$ 处求 $f'(0) = 1$，步长 $h = 0.2$）：</strong> 直接计算得 $|D(0.2) - 1| \approx 6.68 \times 10^{-3}$，步长减半后 $|D(0.1) - 1| \approx 1.67 \times 10^{-3}$（误差缩小约 $4$ 倍）；而将两者做 Richardson 组合 $R = \frac{4D(0.1) - D(0.2)}{3}$ 后，误差骤降至 $|R - 1| \approx 3.34 \times 10^{-6}$——仅复用计算 $D(0.2)$ 与 $D(0.1)$ 已有的 $4$ 个采样点（无需进一步缩减步长或求高阶导数），精度便比 $D(0.1)$ 提升了约 $500$ 倍！ $\square$</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-7-7",
      sourceEn: "Lecture Notes Exercise 7.7 (Constructing Taylor polynomials, p. 82 / PDF p. 88) · Week 3 Seminar 1 Slide 1/3",
      sourceZh: "讲义习题 7.7（构造泰勒多项式与导数匹配直接检验，p. 82 / PDF p. 88）· Week 3 Seminar 1 第 1/3 页",
      questionEn: String.raw`<p><em>Week 3 Seminar 1 Slide 1/3 ("Construct and check a Taylor polynomial" — Start: parts 1 &amp; 3; Check: part 5; Further practice: parts 2 &amp; 4): "Identify the centre before differentiating. Evaluate the derivative data there, then use powers of $x - a$."</em></p>
      <ol>
        <li>Find $T_4[e^x; 0](x)$.</li>
        <li>Find $T_7[\sin x; 0](x)$ and $T_4[\cos x; 0](x)$.</li>
        <li>Find the degree-3 Taylor polynomial of $f(x) = 1/x$ about $a = 1$.</li>
        <li>Find the degree-2 Taylor polynomial of $f(x) = e^x$ about $a = 1$.</li>
        <li>For one of your answers, verify directly that the polynomial and the function have matching derivatives at the expansion point through the required order.</li>
      </ol>`,
      questionZh: String.raw`<p><em>Week 3 Seminar 1 第 1/3 页（“Construct and check a Taylor polynomial”——起步题：第 1、3 问；自检：第 5 问；进阶巩固：第 2、4 问）课堂引导语：“求导前先锁定展开中心 $a$，将导数数据在该中心处代值，再使用 $(x - a)$ 的幂。”</em></p>
      <ol>
        <li>求 $T_4[e^x; 0](x)$。</li>
        <li>求 $T_7[\sin x; 0](x)$ 与 $T_4[\cos x; 0](x)$。</li>
        <li>求 $f(x) = 1/x$ 在展开中心 $a = 1$ 处的 $3$ 阶泰勒多项式。</li>
        <li>求 $f(x) = e^x$ 在展开中心 $a = 1$ 处的 $2$ 阶泰勒多项式。</li>
        <li>任选上述一个结果，直接求导检验该多项式与原函数在展开中心处直至所需阶数的各阶导数完全一致。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Fix the centre $a$ first, tabulate $f^{(k)}(a)$ for $0 \le k \le n$, divide each entry by $k!$, and multiply by $(x - a)^k$ via Definition 7.1.</p>
      <ol>
        <li><strong>$T_4[e^x; 0](x)$ ($a = 0, n = 4$):</strong> Since $(e^x)^{(k)} = e^x$, we have $f^{(k)}(0) = e^0 = 1$ for $k = 0, 1, 2, 3, 4$. Substituting into (7.1) gives
        $$T_4[e^x; 0](x) = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24}.$$</li>
        <li><strong>$T_7[\sin x; 0](x)$ and $T_4[\cos x; 0](x)$ ($a = 0$):</strong>
          <ul>
            <li>For $f(x) = \sin x$, derivatives cycle with period $4$ as $\sin x, \cos x, -\sin x, -\cos x$, so at $a = 0$ the values for $k = 0, 1, \dots, 7$ are $0, 1, 0, -1, 0, 1, 0, -1$. Hence
            $$T_7[\sin x; 0](x) = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} = x - \frac{x^3}{6} + \frac{x^5}{120} - \frac{x^7}{5040}.$$</li>
            <li>For $g(x) = \cos x$, derivatives at $a = 0$ for $k = 0, 1, 2, 3, 4$ are $1, 0, -1, 0, 1$. Hence
            $$T_4[\cos x; 0](x) = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} = 1 - \frac{x^2}{2} + \frac{x^4}{24}.$$</li>
          </ul>
        </li>
        <li><strong>$T_3[1/x; 1](x)$ ($a = 1, n = 3$):</strong> Write $f(x) = x^{-1}$ on $(0, \infty)$. Successive differentiation gives $f(1) = 1$, $f'(x) = -x^{-2} \implies f'(1) = -1$, $f''(x) = 2x^{-3} \implies f''(1) = 2$, and $f^{(3)}(x) = -6x^{-4} \implies f^{(3)}(1) = -6$. Substituting into (7.1) with powers of $(x - 1)$ cancels the factorials cleanly:
        $$T_3[1/x; 1](x) = 1 - (x - 1) + \frac{2}{2!}(x - 1)^2 - \frac{6}{3!}(x - 1)^3 = 1 - (x - 1) + (x - 1)^2 - (x - 1)^3.$$</li>
        <li><strong>$T_2[e^x; 1](x)$ ($a = 1, n = 2$):</strong> At the nonzero centre $a = 1$, $f(1) = f'(1) = f''(1) = e^1 = e$ (not $1$!), and the basis powers are $(x - 1)^k$:
        $$T_2[e^x; 1](x) = e + e(x - 1) + \frac{e}{2!}(x - 1)^2 = e\left(1 + (x - 1) + \frac{(x - 1)^2}{2}\right).$$</li>
        <li><strong>Direct derivative-matching check (illustrated on Part 3 at $a = 1$ through order $3$):</strong> Let $P(x) = 1 - (x - 1) + (x - 1)^2 - (x - 1)^3$. Differentiating $P$ term-by-term without expanding $(x - 1)^k$ gives:
          <ul>
            <li>Order $0$: $P(1) = 1 - 0 + 0 - 0 = 1 = f(1)$;</li>
            <li>Order $1$: $P'(x) = -1 + 2(x - 1) - 3(x - 1)^2 \implies P'(1) = -1 = f'(1)$;</li>
            <li>Order $2$: $P''(x) = 2 - 6(x - 1) \implies P''(1) = 2 = f''(1)$;</li>
            <li>Order $3$: $P^{(3)}(x) = -6 \implies P^{(3)}(1) = -6 = f^{(3)}(1)$.</li>
          </ul>
          All four derivative values at $a = 1$ agree identically with $f(x) = 1/x$. (Similarly, in Part 4, $Q(x) = e + e(x-1) + \frac{e}{2}(x-1)^2$ satisfies $Q(1) = Q'(1) = Q''(1) = e = (e^x)^{(k)}|_{x=1}$ for $k = 0, 1, 2$.)</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 动笔前先标出展开中心 $a$，依次算出常数 $f^{(k)}(a)\ (0 \le k \le n)$，再除以阶乘 $k!$ 并乘上平移幂 $(x - a)^k$。</p>
      <ol>
        <li><strong>求 $T_4[e^x; 0](x)$（$a = 0, n = 4$）：</strong> 由 $(e^x)^{(k)} = e^x$ 知对 $k = 0, 1, 2, 3, 4$ 均有 $f^{(k)}(0) = 1$，代入式 (7.1) 得：
        $$T_4[e^x; 0](x) = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24}.$$</li>
        <li><strong>求 $T_7[\sin x; 0](x)$ 与 $T_4[\cos x; 0](x)$（$a = 0$）：</strong>
          <ul>
            <li>对 $f(x) = \sin x$，导数以 $4$ 为周期按 $\sin x, \cos x, -\sin x, -\cos x$ 循环，在 $0$ 处 $k = 0, 1, \dots, 7$ 阶导数值依次为 $0, 1, 0, -1, 0, 1, 0, -1$，故：
            $$T_7[\sin x; 0](x) = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} = x - \frac{x^3}{6} + \frac{x^5}{120} - \frac{x^7}{5040}.$$</li>
            <li>对 $g(x) = \cos x$，在 $0$ 处 $k = 0, 1, 2, 3, 4$ 阶导数值依次为 $1, 0, -1, 0, 1$，故：
            $$T_4[\cos x; 0](x) = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} = 1 - \frac{x^2}{2} + \frac{x^4}{24}.$$</li>
          </ul>
        </li>
        <li><strong>求 $T_3[1/x; 1](x)$（非零中心 $a = 1, n = 3$）：</strong> 将 $f(x) = x^{-1}$ 在 $(0, \infty)$ 上逐次求导并代入 $a = 1$：$f(1) = 1$，$f'(x) = -x^{-2} \implies f'(1) = -1$，$f''(x) = 2x^{-3} \implies f''(1) = 2$，$f^{(3)}(x) = -6x^{-4} \implies f^{(3)}(1) = -6$。代入式 (7.1) 约去阶乘：
        $$T_3[1/x; 1](x) = 1 - (x - 1) + \frac{2}{2!}(x - 1)^2 - \frac{6}{3!}(x - 1)^3 = 1 - (x - 1) + (x - 1)^2 - (x - 1)^3.$$</li>
        <li><strong>求 $T_2[e^x; 1](x)$（非零中心 $a = 1, n = 2$）：</strong> 在 $a = 1$ 处有 $f(1) = f'(1) = f''(1) = e^1 = e$（切勿套习惯写成 $1$！），且基底为 $(x - 1)^k$：
        $$T_2[e^x; 1](x) = e + e(x - 1) + \frac{e}{2!}(x - 1)^2 = e\left(1 + (x - 1) + \frac{(x - 1)^2}{2}\right).$$</li>
        <li><strong>导数匹配直接核验（以第 3 问在 $a = 1$ 处检验 $0$ 至 $3$ 阶导数为例）：</strong> 记 $P(x) = 1 - (x - 1) + (x - 1)^2 - (x - 1)^3$，保持 $(x - 1)$ 形式不展开直接逐次求导：
          <ul>
            <li>$0$ 阶：$P(1) = 1 - 0 + 0 - 0 = 1 = f(1)$；</li>
            <li>$1$ 阶：$P'(x) = -1 + 2(x - 1) - 3(x - 1)^2 \implies P'(1) = -1 = f'(1)$；</li>
            <li>$2$ 阶：$P''(x) = 2 - 6(x - 1) \implies P''(1) = 2 = f''(1)$；</li>
            <li>$3$ 阶：$P^{(3)}(x) = -6 \implies P^{(3)}(1) = -6 = f^{(3)}(1)$。</li>
          </ul>
          在 $x = 1$ 处 $0$ 至 $3$ 阶导数与 $f(x) = 1/x$ 完全吻合（同理对第 4 问 $Q(x) = e + e(x-1) + \frac{e}{2}(x-1)^2$ 求导亦满足 $Q(1) = Q'(1) = Q''(1) = e$）。</li>
      </ol>`,
      keyPointEn: String.raw`Keep $(x - a)^k$ unexpanded! Leaving a Taylor polynomial in powers of $(x - a)$ makes both numerical evaluation near $a$ and direct derivative checking at $x = a$ effortless and error-free.`,
      keyPointZh: String.raw`非零中心泰勒多项式切勿强行把 $(x - a)^k$ 乘开合并为 $x^k$！保留 $(x - a)^k$ 形式既便于在 $x \approx a$ 处快速代值近似，又能一眼完成 $P^{(k)}(a) = f^{(k)}(a)$ 的考场逆向验算。`
    },
    {
      id: "mfc-lec-7-15",
      sourceEn: "Lecture Notes Exercise 7.15 (Taylor approximation and error, pp. 84–85 / PDF pp. 90–91) · Week 3 Seminar 1 Slide 2/3",
      sourceZh: "讲义习题 7.15（泰勒近似、定界闭区间与精确余项辨析，pp. 84–85 / PDF pp. 90–91）· Week 3 Seminar 1 第 2/3 页",
      questionEn: String.raw`<p><em>Week 3 Seminar 1 Slide 2/3 ("Approximate and control the error" — Assigned: parts 1 &amp; 4): "State the interval on which the derivative is bounded. Distinguish the exact remainder, a numerical upper bound, and an error order."</em></p>
      <ol>
        <li>Use $T_3[e^x; 0]$ to approximate $e^{0.2}$. Bound the error using $e^y \le e^{0.2}$ for $0 \le y \le 0.2$.</li>
        <li>Use a Taylor polynomial for $\sin x$ to approximate $\sin(0.1)$, and obtain an explicit Lagrange-remainder bound.</li>
        <li>Use the degree-2 Taylor polynomial of $x^{1/2}$ about $a = 1$ to approximate $(1.04)^{1/2}$. State an interval on which you bound the third derivative.</li>
        <li>Explain the difference between the exact remainder $R_n[f; a](x)$ and an upper bound for its absolute value.</li>
      </ol>`,
      questionZh: String.raw`<p><em>Week 3 Seminar 1 第 2/3 页（“Approximate and control the error”——课堂研讨：第 1、4 问）课堂引导语：“明确写出对导数取界的区间；严格区分精确余项、数值上界与误差阶。”</em></p>
      <ol>
        <li>用 $T_3[e^x; 0]$ 近似 $e^{0.2}$，并利用 $0 \le y \le 0.2$ 上 $e^y \le e^{0.2}$ 给出误差上界。</li>
        <li>选用 $\sin x$ 的一个泰勒多项式近似 $\sin(0.1)$，并给出显式的拉格朗日余项误差上界。</li>
        <li>用 $x^{1/2}$ 在 $a = 1$ 处的 $2$ 阶泰勒多项式近似 $(1.04)^{1/2}$，明确指出你对三阶导数取上界所使用的区间。</li>
        <li>解释精确余项 $R_n[f; a](x)$ 与其绝对值的上界之间的本质区别。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Identify the closed interval $[\min(a, x), \max(a, x)]$ containing all possible intermediate points $\xi$, bound $|f^{(n+1)}(y)| \le M$ across that entire interval using monotonicity or trig bounds, and apply Corollary 7.10.</p>
      <ol>
        <li><strong>Approximating $e^{0.2}$ via $T_3[e^x; 0]$:</strong> Evaluating $T_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$ at $x = 0.2 = \frac{1}{5}$ gives
        $$T_3(0.2) = 1 + 0.2 + \frac{(0.2)^2}{2} + \frac{(0.2)^3}{6} = 1 + 0.2 + 0.02 + \frac{0.008}{6} = \frac{458}{375} = 1.221333\ldots.$$
        On the closed interval $[0, 0.2]$ between $a = 0$ and $x = 0.2$, $f^{(4)}(y) = e^y > 0$ is increasing, so $|f^{(4)}(y)| = e^y \le e^{0.2}$. By Corollary 7.10 ($n = 3$),
        $$\bigl|e^{0.2} - T_3(0.2)\bigr| = |R_3[e^x; 0](0.2)| \le \frac{e^{0.2}}{4!}(0.2)^4 = \frac{0.0016}{24}e^{0.2} = \frac{e^{0.2}}{15000}.$$
        To express this as an explicit decimal bound without circularly knowing $e^{0.2}$, note either $e^{0.2} < e < 2.72 \implies \frac{e^{0.2}}{15000} < \frac{e}{15000} < 1.82 \times 10^{-4}$, or more sharply $e < 3 < \left(\frac{5}{4}\right)^5 = \frac{3125}{1024} \implies e^{0.2} < 1.25$, giving $|R_3(0.2)| < \frac{1.25}{15000} = \frac{1}{12000} \approx 8.34 \times 10^{-5}$.</li>
        <li><strong>Approximating $\sin(0.1)$ with an explicit Lagrange bound:</strong> Using the Maclaurin polynomial $T_3[\sin x; 0](x) = x - \frac{x^3}{6}$ at $x = 0.1$ gives
        $$\sin(0.1) \approx T_3(0.1) = 0.1 - \frac{(0.1)^3}{6} = 0.1 - \frac{0.001}{6} = \frac{599}{6000} = 0.0998333\ldots.$$
          <ul>
            <li><em>Direct $n = 3$ bound on $[0, 0.1]$:</em> Here $f^{(4)}(y) = \sin y$, satisfying $|f^{(4)}(y)| \le 1$ on $[0, 0.1]$ (taking $M = 1$), so $|R_3(0.1)| \le \frac{1}{4!}(0.1)^4 = \frac{1}{240000} \approx 4.17 \times 10^{-6}$ (or using $\sin y \le y \le 0.1$ on $[0, 0.1]$ with $M = 0.1$, $|R_3(0.1)| \le 4.17 \times 10^{-7}$).</li>
            <li><em>Even sharper odd-symmetry $n = 4$ bound on $[0, 0.1]$:</em> Because $\sin^{(4)}(0) = \sin 0 = 0$, the degree-4 polynomial $T_4[\sin x; 0](x)$ equals the <em>same</em> polynomial $x - \frac{x^3}{6}$! Applying Corollary 7.10 with $n = 4$ and $|f^{(5)}(y)| = |\cos y| \le 1$ on $[0, 0.1]$ yields
            $$\bigl|\sin(0.1) - \tfrac{599}{6000}\bigr| = |R_4[\sin x; 0](0.1)| \le \frac{1}{5!}(0.1)^5 = \frac{1}{12{,}000{,}000} \approx 8.34 \times 10^{-8}.$$
            <em>(Note: If one instead chooses $T_1[\sin x; 0](x) = T_2[\sin x; 0](x) = x$, then $\sin(0.1) \approx 0.1$ with $|R_2(0.1)| \le \frac{1}{3!}(0.1)^3 = \frac{1}{6000} \approx 1.67 \times 10^{-4}$.)</em></li>
          </ul>
        </li>
        <li><strong>Approximating $(1.04)^{1/2}$ about $a = 1$:</strong> Let $f(x) = x^{1/2}$ on $(0, \infty)$. Then $f(1) = 1$, $f'(x) = \frac{1}{2}x^{-1/2} \implies f'(1) = \frac{1}{2}$, $f''(x) = -\frac{1}{4}x^{-3/2} \implies f''(1) = -\frac{1}{4}$, and $f^{(3)}(x) = \frac{3}{8}x^{-5/2}$. Thus
        $$T_2[x^{1/2}; 1](x) = 1 + \frac{1}{2}(x - 1) - \frac{1}{8}(x - 1)^2, \qquad T_2(1.04) = 1 + \frac{0.04}{2} - \frac{(0.04)^2}{8} = 1.0198.$$
        <strong>Bounding interval:</strong> We bound $f^{(3)}$ on the closed interval <strong>$[1, 1.04]$</strong>. Because $y \mapsto y^{-5/2}$ is strictly decreasing on $[1, 1.04]$, we have $y^{-5/2} \le 1^{-5/2} = 1$ for every $y \in [1, 1.04]$, hence $|f^{(3)}(y)| = \frac{3}{8}y^{-5/2} \le \frac{3}{8} = M$. Corollary 7.10 ($n = 2$) gives
        $$\bigl|(1.04)^{1/2} - 1.0198\bigr| = |R_2[x^{1/2}; 1](1.04)| \le \frac{3/8}{3!}|1.04 - 1|^3 = \frac{1}{16}(0.04)^3 = 4 \times 10^{-6}.$$</li>
        <li><strong>Exact remainder vs. upper bound for $|R_n|$:</strong>
          <ul>
            <li>The <strong>exact remainder</strong> $R_n[f; a](x) = f(x) - T_n[f; a](x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1}$ is a single definite real number (at fixed $x$) that may be positive, negative, or zero; however, computing it exactly requires knowing either the exact value $f(x)$ or the unknown intermediate point $\xi$.</li>
            <li>An <strong>upper bound</strong> $B \ge 0$ satisfying $|R_n[f; a](x)| \le B$ (such as $\frac{M}{(n+1)!}|x - a|^{n+1}$) is non-negative, is <em>not</em> equal to $|R_n|$ in general, and is not unique (any larger number is also an upper bound), yet it can be computed explicitly without knowing $f(x)$ or $\xi$ and certifies the guaranteed enclosure $T_n(x) - B \le f(x) \le T_n(x) + B$.</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先明确写出包含所有可能介点 $\xi$ 的闭区间 $[\min(a, x), \max(a, x)]$，利用导函数单调性或有界性在该闭区间上定出显式上界 $M$，再代入推论 7.10。</p>
      <ol>
        <li><strong>用 $T_3[e^x; 0]$ 近似 $e^{0.2}$ 并定界：</strong> 将 $x = 0.2 = \frac{1}{5}$ 代入 $T_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$：
        $$T_3(0.2) = 1 + 0.2 + \frac{(0.2)^2}{2} + \frac{(0.2)^3}{6} = 1 + 0.2 + 0.02 + \frac{0.008}{6} = \frac{458}{375} = 1.221333\ldots.$$
        在闭区间 $[0, 0.2]$ 上，$f^{(4)}(y) = e^y > 0$ 单调递增，按题意取 $|f^{(4)}(y)| = e^y \le e^{0.2}$。由推论 7.10（$n = 3$）得：
        $$\bigl|e^{0.2} - T_3(0.2)\bigr| = |R_3[e^x; 0](0.2)| \le \frac{e^{0.2}}{4!}(0.2)^4 = \frac{0.0016}{24}e^{0.2} = \frac{e^{0.2}}{15000}.$$
        若进一步化为不依赖未知量 $e^{0.2}$ 的纯数值上界，可利用 $e^{0.2} < e < 2.72$ 得 $|R_3(0.2)| < \frac{e}{15000} < 1.82 \times 10^{-4}$；或利用更紧的初等估计 $e < 3 < \left(\frac{5}{4}\right)^5 = \frac{3125}{1024} \implies e^{0.2} < 1.25$，得 $|R_3(0.2)| < \frac{1.25}{15000} = \frac{1}{12000} \approx 8.34 \times 10^{-5}$。</li>
        <li><strong>近似 $\sin(0.1)$ 并求拉格朗日误差上界：</strong> 选用麦克劳林多项式 $T_3[\sin x; 0](x) = x - \frac{x^3}{6}$，在 $x = 0.1$ 处得：
        $$\sin(0.1) \approx T_3(0.1) = 0.1 - \frac{(0.1)^3}{6} = \frac{599}{6000} = 0.0998333\ldots.$$
          <ul>
            <li><em>按 $n = 3$ 在闭区间 $[0, 0.1]$ 上直接定界：</em> $f^{(4)}(y) = \sin y$，在 $[0, 0.1]$ 上取全局上界 $M = 1$ 得 $|R_3(0.1)| \le \frac{1}{4!}(0.1)^4 = \frac{1}{240000} \approx 4.17 \times 10^{-6}$（若用 $\sin y \le y \le 0.1$ 取 $M = 0.1$ 则得 $4.17 \times 10^{-7}$）。</li>
            <li><em>利用奇对称性 $T_3 = T_4$ 免费升阶定界（更优）：</em> 因 $\sin^{(4)}(0) = \sin 0 = 0$，四阶多项式 $T_4[\sin x; 0](x)$ 与 $T_3(x)$ 完全相同！在 $[0, 0.1]$ 上对 $n = 4$ 用 $|f^{(5)}(y)| = |\cos y| \le 1$，对同一个近似值 $\frac{599}{6000}$ 立得更紧保证界：
            $$\bigl|\sin(0.1) - \tfrac{599}{6000}\bigr| = |R_4[\sin x; 0](0.1)| \le \frac{1}{5!}(0.1)^5 = \frac{1}{12{,}000{,}000} \approx 8.34 \times 10^{-8}.$$
            <em>（注：若选用一阶多项式 $T_1 = T_2 = x$，则 $\sin(0.1) \approx 0.1$，误差界为 $|R_2(0.1)| \le \frac{(0.1)^3}{3!} = \frac{1}{6000} \approx 1.67 \times 10^{-4}$。）</em></li>
          </ul>
        </li>
        <li><strong>用 $x^{1/2}$ 在 $a = 1$ 处的 $2$ 阶泰勒多项式近似 $(1.04)^{1/2}$：</strong> 设 $f(x) = x^{1/2}\ (x > 0)$，计算得 $f(1) = 1$，$f'(x) = \frac{1}{2}x^{-1/2} \implies f'(1) = \frac{1}{2}$，$f''(x) = -\frac{1}{4}x^{-3/2} \implies f''(1) = -\frac{1}{4}$，三阶导数为 $f^{(3)}(x) = \frac{3}{8}x^{-5/2}$。于是：
        $$T_2[x^{1/2}; 1](x) = 1 + \frac{1}{2}(x - 1) - \frac{1}{8}(x - 1)^2, \qquad T_2(1.04) = 1 + 0.02 - 0.0002 = 1.0198.$$
        <strong>定界闭区间声明：</strong> 在连接 $a = 1$ 与 $x = 1.04$ 的闭区间 <strong>$[1, 1.04]$</strong> 上估计 $f^{(3)}$。因 $y \mapsto y^{-5/2}$ 在 $[1, 1.04]$ 上严格递减，故对一切 $y \in [1, 1.04]$ 恒有 $y^{-5/2} \le 1^{-5/2} = 1$，即 $|f^{(3)}(y)| \le \frac{3}{8} = M$。由推论 7.10（$n = 2$）得：
        $$\bigl|(1.04)^{1/2} - 1.0198\bigr| = |R_2[x^{1/2}; 1](1.04)| \le \frac{3/8}{3!}|1.04 - 1|^3 = \frac{1}{16}(0.04)^3 = 4 \times 10^{-6}.$$</li>
        <li><strong>精确余项 $R_n[f; a](x)$ 与 $|R_n|$ 的上界之间的本质区别：</strong>
          <ul>
            <li><strong>精确余项</strong> $R_n[f; a](x) = f(x) - T_n[f; a](x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1}$ 在固定 $x$ 处是一个<strong>唯一确定的带符号实数</strong>（可正、可负、可为零），但要想精确算出它就必须先知道 $f(x)$ 真值或未知介点 $\xi$ 的精确位置；</li>
            <li><strong>绝对值上界</strong> $B \ge 0$（满足 $|R_n[f; a](x)| \le B$，例如 $\frac{M}{(n+1)!}|x - a|^{n+1}$）恒为非负数、通常<strong>严格大于</strong>真实误差 $|R_n|$ 且不唯一（任何更大的数仍是合法上界），但它的核心价值在于<strong>无需知道 $f(x)$ 或 $\xi$ 即可显式算出</strong>，从而给出真值所在的严格闭区间保证 $T_n(x) - B \le f(x) \le T_n(x) + B$。</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Notice how Part 3 completes Example 7.6! Example 7.6 could only write $\sqrt{1.04} \approx 1.0198$, whereas bounding $|f^{(3)}(y)| \le \frac{3}{8}$ on $[1, 1.04]$ proves $1.019796 \le \sqrt{1.04} \le 1.019804$, certifying all four decimal places $1.0198$ rigorously.`,
      keyPointZh: String.raw`第 3 问恰与 7.1 节的例 7.6 形成完美闭环：例 7.6 只能写 $\sqrt{1.04} \approx 1.0198$，而在闭区间 $[1, 1.04]$ 上定出 $|f^{(3)}(y)| \le \frac{3}{8}$ 后，即严格证明了 $1.019796 \le \sqrt{1.04} \le 1.019804$，从数学上锁定前四位小数 $1.0198$ 完全可靠。`
    },
    {
      id: "mfc-lec-7-19",
      sourceEn: "Lecture Notes Exercise 7.19 (Interpreting error order, pp. 86–87 / PDF pp. 92–93) · Week 3 Seminar 1 Slide 2/3",
      sourceZh: "讲义习题 7.19（局部误差阶的大 O 定义证明、强弱对比与无极限反例，pp. 86–87 / PDF pp. 92–93）· Week 3 Seminar 1 第 2/3 页",
      questionEn: String.raw`<p><em>Week 3 Seminar 1 Slide 2/3 ("Approximate and control the error" — Assigned: part 1; full exercise covers parts 1–4):</em></p>
      <ol>
        <li>Prove directly from Definition 7.16 that $5h^3 + 2h^4 = O(h^3)$ as $h \to 0$.</li>
        <li>Suppose $r(h) = O(h^2)$ and $s(h) = O(h^4)$. Prove that $r(h) + s(h) = O(h^2)$.</li>
        <li>Explain why $O(h^4)$ gives a stronger local error order than $O(h^2)$ as $h \to 0$.</li>
        <li>Does $r(h) = O(h^2)$ imply that $r(h)/h^2$ has a limit? Give a reason for your answer.</li>
      </ol>`,
      questionZh: String.raw`<p><em>Week 3 Seminar 1 第 2/3 页（“Approximate and control the error”——课堂研讨第 1 问；以下完整解答全部 1–4 问）：</em></p>
      <ol>
        <li>直接从定义 7.16 出发证明：当 $h \to 0$ 时，$5h^3 + 2h^4 = O(h^3)$。</li>
        <li>设当 $h \to 0$ 时 $r(h) = O(h^2)$ 且 $s(h) = O(h^4)$，证明 $r(h) + s(h) = O(h^2)$。</li>
        <li>解释为什么当 $h \to 0$ 时，$O(h^4)$ 给出了比 $O(h^2)$ 更强的局部误差阶控制。</li>
        <li>$r(h) = O(h^2)\ (h \to 0)$ 是否意味着 $r(h)/h^2$ 在 $h \to 0$ 时必有极限？给出你的结论与理由。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> In direct Big-$O$ proofs near $h = 0$, restrict $|h| < 1$ so higher powers can be bounded above by lower powers ($|h|^4 < |h|^3 < |h|^2$), and intersect neighbourhoods by taking $\delta = \min\{\dots\}$. For Part 4, test bounded oscillation $\sin(1/h)$.</p>
      <ol>
        <li><strong>Direct proof from Definition 7.16 that $5h^3 + 2h^4 = O(h^3)$:</strong> Choose $\delta = 1 > 0$ and $C = 7 > 0$. Whenever $0 < |h| < 1$, we have $|h|^4 = |h|^3|h| < |h|^3$. By the triangle inequality,
        $$|5h^3 + 2h^4| \le 5|h|^3 + 2|h|^4 < 5|h|^3 + 2|h|^3 = 7|h|^3 = C|h|^3.$$
        Hence Definition 7.16 holds with $C = 7$ and $\delta = 1$, proving $5h^3 + 2h^4 = O(h^3)$ as $h \to 0$.</li>
        <li><strong>Proof that $O(h^2) + O(h^4) = O(h^2)$:</strong> By Definition 7.16, there exist $C_1, \delta_1 > 0$ such that $|r(h)| \le C_1|h|^2$ whenever $0 < |h| < \delta_1$, and $C_2, \delta_2 > 0$ such that $|s(h)| \le C_2|h|^4$ whenever $0 < |h| < \delta_2$. Set
        $$\delta = \min\{\delta_1, \delta_2, 1\} > 0 \qquad \text{and} \qquad C = C_1 + C_2 > 0.$$
        Whenever $0 < |h| < \delta$, all three inequalities $|h| < \delta_1$, $|h| < \delta_2$, and $|h| < 1$ hold simultaneously; in particular $|h|^4 = |h|^2|h|^2 < |h|^2$, so the triangle inequality gives
        $$|r(h) + s(h)| \le |r(h)| + |s(h)| \le C_1|h|^2 + C_2|h|^4 \le (C_1 + C_2)|h|^2 = C|h|^2.$$
        Therefore $r(h) + s(h) = O(h^2)$ as $h \to 0$. <em>(Alternatively, exponent weakening gives $s(h) = O(h^2)$, and Proposition 7.18(1) finishes immediately.)</em></li>
        <li><strong>Why $O(h^4)$ is locally stronger than $O(h^2)$ as $h \to 0$:</strong> For $h \neq 0$, the ratio of the reference powers satisfies $\lim_{h\to 0}\frac{|h|^4}{|h|^2} = \lim_{h\to 0}|h|^2 = 0$. Consequently, an $O(h^4)$ error bound decays much faster as $h \to 0$: halving the step size ($h \mapsto h/2$) shrinks $C|h|^4$ by a factor of $2^4 = 16$, compared with only $2^2 = 4$ for $C|h|^2$. Logically, $O(h^4)$ is also a strictly stronger condition: every $O(h^4)$ function is $O(h^2)$ (by exponent weakening), whereas $h^2 = O(h^2)$ is <em>not</em> $O(h^4)$ (since $h^2 \le C h^4 \implies 1 \le C h^2$, impossible as $h \to 0$).</li>
        <li><strong>Does $r(h) = O(h^2)$ imply $\lim_{h\to 0} r(h)/h^2$ exists? — NO!</strong>
          <ul>
            <li><em>Reason:</em> Definition 7.16 only requires the ratio $\left|\frac{r(h)}{h^2}\right| \le C$ to be <strong>bounded</strong> on $0 < |h| < \delta$, not convergent.</li>
            <li><em>Explicit counterexample:</em> Define $r(h) = h^2\sin\!\left(\frac{1}{h}\right)$ for $h \neq 0$ (and $r(0) = 0$). Since $\left|\sin(1/h)\right| \le 1$ for all $h \neq 0$, we have $|r(h)| = |h|^2\left|\sin(1/h)\right| \le 1\cdot|h|^2$ whenever $0 < |h| < 1$, so $r(h) = O(h^2)$ as $h \to 0$ with $C = 1, \delta = 1$. However, for $h \neq 0$,
            $$\frac{r(h)}{h^2} = \sin\!\left(\frac{1}{h}\right),$$
            which has <strong>no limit</strong> as $h \to 0$: along $h_k = \frac{1}{2k\pi + \pi/2} \to 0$ ($k \in \mathbb{Z}_+$) the ratio equals $1$, whereas along $\tilde{h}_k = \frac{1}{2k\pi - \pi/2} \to 0$ the ratio equals $-1$ (Sequential Criterion, Chapter 3).</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在零点附近从定义 7.16 直接证大 $O$ 命题时，核心技巧是附加限制 $|h| < 1$ 将高次幂放大为低次幂（$|h|^4 < |h|^3 < |h|^2$），并用 $\delta = \min\{\dots\}$ 取公共邻域；第 4 问则用有界振荡因子 $\sin(1/h)$ 构造标准反例。</p>
      <ol>
        <li><strong>从定义 7.16 直接证 $5h^3 + 2h^4 = O(h^3)$：</strong> 取常数 $\delta = 1 > 0$ 与 $C = 7 > 0$。对任意满足 $0 < |h| < 1$ 的 $h$，有 $|h|^4 = |h|^3|h| < |h|^3$，由三角不等式得：
        $$|5h^3 + 2h^4| \le 5|h|^3 + 2|h|^4 < 5|h|^3 + 2|h|^3 = 7|h|^3 = C|h|^3.$$
        满足定义 7.16 的全部要求，故当 $h \to 0$ 时 $5h^3 + 2h^4 = O(h^3)$。</li>
        <li><strong>证明 $r(h) = O(h^2),\ s(h) = O(h^4) \implies r(h) + s(h) = O(h^2)$：</strong> 由定义 7.16，存在 $C_1, \delta_1 > 0$ 使 $0 < |h| < \delta_1$ 时 $|r(h)| \le C_1|h|^2$；存在 $C_2, \delta_2 > 0$ 使 $0 < |h| < \delta_2$ 时 $|s(h)| \le C_2|h|^4$。令：
        $$\delta = \min\{\delta_1, \delta_2, 1\} > 0, \qquad C = C_1 + C_2 > 0.$$
        当 $0 < |h| < \delta$ 时，不仅 $|h| < \delta_1, \delta_2$ 同时成立，而且 $|h| < 1 \implies |h|^4 = |h|^2|h|^2 < |h|^2$，由三角不等式得：
        $$|r(h) + s(h)| \le |r(h)| + |s(h)| \le C_1|h|^2 + C_2|h|^4 \le (C_1 + C_2)|h|^2 = C|h|^2.$$
        故当 $h \to 0$ 时 $r(h) + s(h) = O(h^2)$。（注：若引用指数弱化性质先得 $s(h) = O(h^2)$，再调用命题 7.18(1) 亦可一步证毕。）</li>
        <li><strong>解释为何 $h \to 0$ 时 $O(h^4)$ 比 $O(h^2)$ 局部控制更强：</strong> 对 $h \neq 0$，两参考幂次之比满足 $\lim_{h\to 0}\frac{|h|^4}{|h|^2} = \lim_{h\to 0}|h|^2 = 0$。这意味着当 $h \to 0$ 时四阶误差上界的衰减速度远快于二阶：每当步长减半（$h \mapsto h/2$），$C|h|^4$ 缩小为原来的 $\frac{1}{16}$，而 $C|h|^2$ 仅缩小为 $\frac{1}{4}$。从集合包含关系看，$O(h^4)$ 函数必属于 $O(h^2)$，反之 $h^2 \in O(h^2)$ 却不属于 $O(h^4)$（若 $h^2 \le C h^4$ 则 $1 \le C h^2$，令 $h \to 0$ 矛盾），因此 $O(h^4)$ 是严格更强的局部误差阶。</li>
        <li><strong>$r(h) = O(h^2)$ 是否蕴含 $r(h)/h^2$ 有极限？—— 不蕴含！</strong>
          <ul>
            <li><em>本质原因：</em> 定义 7.16 只要求去心邻域 $0 < |h| < \delta$ 内比值的绝对值 $\left|\frac{r(h)}{h^2}\right| \le C$ <strong>有界</strong>，而第 2–3 章已知“有界”绝不蕴含“极限存在”。</li>
            <li><em>显式反例：</em> 定义 $r(h) = h^2\sin\!\left(\frac{1}{h}\right)\ (h \neq 0)$，$r(0) = 0$。对一切 $0 < |h| < 1$，由 $\left|\sin(1/h)\right| \le 1$ 立得 $|r(h)| = |h|^2\left|\sin(1/h)\right| \le 1\cdot|h|^2$，故按定义 7.16（取 $C = 1, \delta = 1$）有 $r(h) = O(h^2)\ (h \to 0)$。然而当 $h \neq 0$ 时：
            $$\frac{r(h)}{h^2} = \sin\!\left(\frac{1}{h}\right),$$
            取两列趋于 $0$ 的点列 $h_k = \frac{1}{2k\pi + \pi/2} \to 0$ 与 $\tilde{h}_k = \frac{1}{2k\pi - \pi/2} \to 0$（$k \in \mathbb{Z}_+$），对应函数值恒为 $+1$ 与 $-1$，由函数极限序列判据知 $\lim_{h\to 0}\frac{r(h)}{h^2}$ 不存在！</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Memorise the template $\delta = \min\{\delta_1, \delta_2, 1\}$ for Big-$O$ proofs near $0$, and keep the counterexample $r(h) = h^p\sin(1/h)$ ready whenever an exam statement confuses "$r(h) = O(h^p)$" with existence of $\lim_{h\to 0} r(h)/h^p$.`,
      keyPointZh: String.raw`零点附近大 $O$ 定义法证明的标准模板是取 $\delta = \min\{\delta_1, \delta_2, 1\}$；而每当考题试图把“$r(h) = O(h^p)$”偷换为“$\lim_{h\to 0} r(h)/h^p$ 存在”时，反例 $r(h) = h^p\sin(1/h)$ 均可直接证伪。`
    },
    {
      id: "mfc-lec-7-20",
      sourceEn: "Lecture Notes Exercise 7.20 (Richardson extrapolation, pp. 87–88 / PDF pp. 93–94) · Week 3 Seminar 1 Slide 3/3",
      sourceZh: "讲义习题 7.20（中心差商误差阶推导与 Richardson 外推五步全解，pp. 87–88 / PDF pp. 93–94）· Week 3 Seminar 1 第 3/3 页",
      questionEn: String.raw`<p><em>Week 3 Seminar 1 Slide 3/3 ("Cancel a leading error" — Assigned: parts 1–5): "Expand, subtract, and divide to identify the leading error. Scale the step, then combine the two approximations. Explain why cancelling the leading term improves the order. ... The combination is a derivation, not a memorisation target."</em></p>
      <p>Let $f$ have five continuous derivatives on an open interval containing $x$, and for sufficiently small nonzero $h$ define the central-difference approximation $D(h) = \dfrac{f(x + h) - f(x - h)}{2h}$.</p>
      <ol>
        <li>Apply Taylor's theorem about the point $x$ through degree $4$ to show that
        $$f(x + h) = f(x) + f'(x)h + \frac{f''(x)}{2}h^2 + \frac{f^{(3)}(x)}{6}h^3 + \frac{f^{(4)}(x)}{24}h^4 + O(h^5),$$
        $$f(x - h) = f(x) - f'(x)h + \frac{f''(x)}{2}h^2 - \frac{f^{(3)}(x)}{6}h^3 + \frac{f^{(4)}(x)}{24}h^4 + O(h^5).$$
        Explain why the boundedness of $f^{(5)}$ on a sufficiently small closed interval supplies the displayed error order.</li>
        <li>Subtract the two expansions one line at a time and divide by $2h$ to deduce
        $$D(h) = f'(x) + \frac{f^{(3)}(x)}{6}h^2 + O(h^4). \tag{7.8}$$</li>
        <li>Replace $h$ by $h/2$ in (7.8) and show that $D(h/2) = f'(x) + \dfrac{f^{(3)}(x)}{24}h^2 + O(h^4)$.</li>
        <li>Multiply this last equation by $4$, subtract (7.8), and verify that the terms containing $h^2$ cancel.</li>
        <li>Conclude that $\dfrac{4D(h/2) - D(h)}{3} = f'(x) + O(h^4)$. Explain in words how the combination has improved a second-order approximation to a fourth-order approximation.</li>
      </ol>`,
      questionZh: String.raw`<p><em>Week 3 Seminar 1 第 3/3 页（“Cancel a leading error”——压轴综合：第 1–5 问）课堂引导语：“展开、相减并相除以识别主误差项；缩放步长后组合两个近似式；用语言解释为何消去主项能提升误差阶……该组合重在推导过程，而非死记硬背目标。”</em></p>
      <p>设 $f$ 在包含点 $x$ 的开区间上具有 $5$ 阶连续导数，对充分小的非零步长 $h$ 定义中心差商 $D(h) = \dfrac{f(x + h) - f(x - h)}{2h}$：</p>
      <ol>
        <li>以点 $x$ 为展开中心对 $f$ 应用泰勒定理至 $4$ 阶，证明：
        $$f(x + h) = f(x) + f'(x)h + \frac{f''(x)}{2}h^2 + \frac{f^{(3)}(x)}{6}h^3 + \frac{f^{(4)}(x)}{24}h^4 + O(h^5),$$
        $$f(x - h) = f(x) - f'(x)h + \frac{f''(x)}{2}h^2 - \frac{f^{(3)}(x)}{6}h^3 + \frac{f^{(4)}(x)}{24}h^4 + O(h^5),$$
        并解释为什么 $f^{(5)}$ 在充分小闭区间上的有界性能给出上述 $O(h^5)$ 余项阶。</li>
        <li>将两式逐项相减并除以 $2h$，导出 $D(h) = f'(x) + \dfrac{f^{(3)}(x)}{6}h^2 + O(h^4)$（式 (7.8)）。</li>
        <li>在式 (7.8) 中将 $h$ 替换为 $h/2$，证明 $D(h/2) = f'(x) + \dfrac{f^{(3)}(x)}{24}h^2 + O(h^4)$。</li>
        <li>将第 3 问所得等式乘以 $4$ 再减去式 (7.8)，验证含 $h^2$ 的项精确相消。</li>
        <li>由此导出 $\dfrac{4D(h/2) - D(h)}{3} = f'(x) + O(h^4)$，并用文字阐明这一线性组合是如何将二阶近似提升为四阶近似的。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Hold $x$ fixed as the Taylor expansion centre while treating $\pm h$ as the displacement $(y - x)$, use EVT on $[x - \delta, x + \delta]$ to certify $O(h^5)$ remainders, and exploit the $1/4$ scaling of the $h^2$ term under $h \mapsto h/2$.</p>
      <ol>
        <li><strong>Degree-4 Taylor expansions &amp; EVT justification of $O(h^5)$:</strong> Let $J$ be the open interval containing $x$ on which $f, f', \dots, f^{(5)}$ are continuous, and choose $\delta > 0$ small enough that $[x - \delta, x + \delta] \subset J$. Because $f^{(5)}$ is continuous on the closed bounded interval $[x - \delta, x + \delta]$, the Extreme Value Theorem (Theorem 3.26, Remark 7.12) guarantees a constant $M \ge 0$ with $|f^{(5)}(y)| \le M$ for all $y \in [x - \delta, x + \delta]$. Applying Theorem 7.9 and Corollary 7.10 ($n = 4$, centre $a = x$) at the points $x + h$ and $x - h$ for $0 < |h| < \delta$ gives
        $$|R_4[f; x](x \pm h)| \le \frac{M}{5!}|(x \pm h) - x|^5 = \frac{M}{120}|h|^5 \le C|h|^5$$
        with $C = \max\{M/120, 1\} > 0$. By Definition 7.16, both $r_+(h) := R_4[f; x](x + h)$ and $r_-(h) := R_4[f; x](x - h)$ are $O(h^5)$ as $h \to 0$. Substituting $+h$ and $-h$ into $T_4[f; x](x \pm h)$ yields the two displayed expansions.</li>
        <li><strong>Subtracting and dividing by $2h$ to obtain (7.8):</strong> Subtracting the $f(x - h)$ expansion from the $f(x + h)$ expansion cancels the even-power terms $f(x)$, $\frac{f''(x)}{2}h^2$, and $\frac{f^{(4)}(x)}{24}h^4$, while doubling the odd-power terms:
        $$f(x + h) - f(x - h) = 2f'(x)h + \frac{f^{(3)}(x)}{3}h^3 + \bigl(r_+(h) - r_-(h)\bigr).$$
        By Proposition 7.18(1)–(2), $r_+(h) - r_-(h) = O(h^5)$. Dividing both sides by $2h$ ($h \neq 0$) and applying Proposition 7.18(2) ($c = \frac{1}{2}$) together with the division-by-$h$ rule ($p = 5 > 1 \implies \frac{O(h^5)}{h} = O(h^4)$) yields
        $$D(h) = \frac{f(x + h) - f(x - h)}{2h} = f'(x) + \frac{f^{(3)}(x)}{6}h^2 + O(h^4). \tag{7.8}$$</li>
        <li><strong>Scaling $h \mapsto h/2$:</strong> Write (7.8) explicitly as $D(h) = f'(x) + \frac{f^{(3)}(x)}{6}h^2 + e(h)$ where $e(h) = O(h^4)$ as $h \to 0$. Replacing $h$ by $h/2$ gives
        $$D(h/2) = f'(x) + \frac{f^{(3)}(x)}{6}\left(\frac{h}{2}\right)^2 + e(h/2) = f'(x) + \frac{f^{(3)}(x)}{24}h^2 + O(h^4),$$
        because $\left(\frac{h}{2}\right)^2 = \frac{h^2}{4}$ ($6 \times 4 = 24$) and $e(h/2) = O(h^4)$ as $h \to 0$ by the step-size scaling rule with fixed $c = \frac{1}{2} \neq 0$.</li>
        <li><strong>Cancelling the $h^2$ leading error:</strong> Multiplying the $D(h/2)$ equation by $4$ gives $4D(h/2) = 4f'(x) + \frac{f^{(3)}(x)}{6}h^2 + 4e(h/2)$. Subtracting (7.8) gives
        $$4D(h/2) - D(h) = (4 - 1)f'(x) + \left(\frac{f^{(3)}(x)}{6} - \frac{f^{(3)}(x)}{6}\right)h^2 + \bigl(4e(h/2) - e(h)\bigr) = 3f'(x) + O(h^4),$$
        where the $h^2$ terms cancel identically and $4e(h/2) - e(h) = O(h^4)$ by Proposition 7.18.</li>
        <li><strong>Dividing by $3$ &amp; conceptual explanation:</strong> Dividing both sides by $3$ (Proposition 7.18(2) with $c = \frac{1}{3}$) concludes
        $$\frac{4D(h/2) - D(h)}{3} = f'(x) + O(h^4).$$
        <em>Verbal explanation:</em> Merely halving the step size from $h$ to $h/2$ divides the leading $\frac{f^{(3)}(x)}{6}h^2$ error by $4$ but leaves it proportional to $h^2$ (still second-order). Because $D(h)$ has no $h^3$ error term (thanks to symmetry) and we know the exact factor $\frac{1}{4}$ by which the $h^2$ error shrinks when $h$ is halved, the weighted combination $\frac{4D(h/2) - D(h)}{3}$ subtracts away the entire $h^2$ error term without needing to know $f^{(3)}(x)$ while keeping the coefficients of $f'(x)$ summing to $\frac{4 - 1}{3} = 1$, leaving only the $O(h^4)$ remainder and jumping directly from second order to fourth order.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 将求导点 $x$ 固定为泰勒展开中心，把步长 $\pm h$ 视为增量 $(y - x)$，在闭区间 $[x - \delta, x + \delta]$ 上借最值定理给出 $O(h^5)$ 余项，再利用步长减半时主误差项按 $\frac{1}{4}$ 缩放的精确比例做线性消元。</p>
      <ol>
        <li><strong>四阶泰勒展开与 $f^{(5)}$ 有界性给出 $O(h^5)$ 的理由：</strong> 设开区间 $J$ 包含 $x$ 且 $f$ 在 $J$ 上具有直至 $5$ 阶连续导数，取充分小的 $\delta > 0$ 使闭区间 $[x - \delta, x + \delta] \subset J$。因 $f^{(5)}$ 在有界闭区间 $[x - \delta, x + \delta]$ 上连续，由最值定理（定理 3.26，注记 7.12）知存在常数 $M \ge 0$ 使该闭区间上恒有 $|f^{(5)}(y)| \le M$。对 $0 < |h| < \delta$，在中心 $a = x$ 处对求值点 $x + h$ 与 $x - h$ 应用定理 7.9 及推论 7.10（$n = 4$）：
        $$|R_4[f; x](x \pm h)| \le \frac{M}{5!}|(x \pm h) - x|^5 = \frac{M}{120}|h|^5 \le C|h|^5 \qquad \bigl(C = \max\{M/120, 1\} > 0\bigr).$$
        由定义 7.16 知 $r_+(h) := R_4[f; x](x + h) = O(h^5)$ 且 $r_-(h) := R_4[f; x](x - h) = O(h^5)\ (h \to 0)$，将 $\pm h$ 代入 $T_4[f; x](x \pm h)$ 即得题设两式。</li>
        <li><strong>逐项相减并除以 $2h$ 导出式 (7.8)：</strong> 两式相减时，偶次项 $f(x)$、$\frac{f''(x)}{2}h^2$ 与 $\frac{f^{(4)}(x)}{24}h^4$ 全部正负抵消，奇次项翻倍：
        $$f(x + h) - f(x - h) = 2f'(x)h + \frac{f^{(3)}(x)}{3}h^3 + \bigl(r_+(h) - r_-(h)\bigr).$$
        由命题 7.18(1)–(2)，$r_+(h) - r_-(h) = O(h^5)$。两边同除以 $2h\ (h \neq 0)$，结合常数倍法则（$c = \frac{1}{2}$）与除 $h$ 降阶法则（$p = 5 > 1 \implies \frac{O(h^5)}{h} = O(h^4)$），即得：
        $$D(h) = \frac{f(x + h) - f(x - h)}{2h} = f'(x) + \frac{f^{(3)}(x)}{6}h^2 + O(h^4). \tag{7.8}$$</li>
        <li><strong>以 $h/2$ 替换 $h$：</strong> 记式 (7.8) 中的余项为 $e(h) = O(h^4)$。将 $h$ 替换为 $h/2$ 得：
        $$D(h/2) = f'(x) + \frac{f^{(3)}(x)}{6}\left(\frac{h}{2}\right)^2 + e(h/2) = f'(x) + \frac{f^{(3)}(x)}{24}h^2 + O(h^4),$$
        其中 $\frac{1}{6}\cdot\frac{1}{4} = \frac{1}{24}$，且由步长缩放性质（取固定非零常数 $c = \frac{1}{2}$）知 $e(h/2) = O(h^4)\ (h \to 0)$。</li>
        <li><strong>乘 $4$ 相减消去 $h^2$ 主误差项：</strong> 将 $D(h/2)$ 展开式两边乘以 $4$ 得 $4D(h/2) = 4f'(x) + \frac{f^{(3)}(x)}{6}h^2 + 4e(h/2)$，减去式 (7.8) 得：
        $$4D(h/2) - D(h) = (4 - 1)f'(x) + \left(\frac{f^{(3)}(x)}{6} - \frac{f^{(3)}(x)}{6}\right)h^2 + \bigl(4e(h/2) - e(h)\bigr) = 3f'(x) + O(h^4),$$
        含 $h^2$ 的项精确相消为零，且由命题 7.18 知剩余高阶项 $4e(h/2) - e(h) = O(h^4)$。</li>
        <li><strong>同除以 $3$ 并阐述升阶机理：</strong> 两边同除以 $3$（命题 7.18(2)，$c = \frac{1}{3}$）即得：
        $$\frac{4D(h/2) - D(h)}{3} = f'(x) + O(h^4).$$
        <em>文字解释：</em> 仅将步长减半至 $h/2$ 只能使主误差项 $\frac{f^{(3)}(x)}{6}h^2$ 缩小为原来的 $\frac{1}{4}$，但该项依然存在，整体仍是二阶近似 $O(h^2)$。而中心差商因奇偶对称原本就没有 $h^3$ 误差项，当我们利用主误差项已知的 $\frac{1}{4}$ 缩放比作仿射线性组合 $\frac{4D(h/2) - D(h)}{3}$ 时，不仅保持目标量 $f'(x)$ 的系数和为 $\frac{4 - 1}{3} = 1$，而且在不求未知导数 $f^{(3)}(x)$ 的情况下把整个 $h^2$ 阶主误差彻底归零，从而直接跨过三阶跃升至四阶精度 $O(h^4)$。</li>
      </ol>`,
      keyPointEn: String.raw`Notice why Richardson extrapolation jumped TWO orders ($O(h^2) \to O(h^4)$) instead of one: symmetric central differencing had already eliminated all odd powers ($h^1, h^3, \dots$) from $D(h)$, so once the $h^2$ term was cancelled, the next surviving error term was $O(h^4)$!`,
      keyPointZh: String.raw`注意此处 Richardson 外推之所以能一次连跳两阶（从 $O(h^2)$ 直升 $O(h^4)$），是因为中心差商的偶次抵消对称性早已提前消灭了 $h^3$ 项，所以一旦消去 $h^2$ 主项，下一个非零误差项直接从 $O(h^4)$ 起步！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Nonzero-Centre Taylor Construction & Direct Derivative Matching",
      titleZh: "题型一：非零中心泰勒多项式构造与导数匹配逆向核验",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>Example 7.5, Exercise 7.7(3–5), 2022–23 Q5(a) &amp; 2023–24 Q3(b)</strong> (Week 3 Seminar 1 Slide 1):
      <ol>
        <li><strong>Fix the centre $a$:</strong> Write down the centre $a$ explicitly before differentiating.</li>
        <li><strong>Tabulate $f^{(k)}(a)$:</strong> Compute $f(a), f'(a), \dots, f^{(n)}(a)$ as <em>constant real numbers</em> (never leave variable $x$ inside $f^{(k)}$!).</li>
        <li><strong>Assemble in $(x - a)^k$:</strong> Divide each $f^{(k)}(a)$ by $k!$ and multiply by $(x - a)^k$ (never $x^k$ when $a \neq 0$!); verify $T_n(a) = f(a)$ before moving on.</li>
      </ol>`,
      descZh: String.raw`<strong>例 7.5、习题 7.7(3–5)、2022–23 Q5(a) 与 2023–24 Q3(b)</strong> 高频必考（Week 3 Seminar 1 第 1 页标准三步法）：
      <ol>
        <li><strong>定展开中心：</strong> 动笔求导前先标明展开中心 $a$（或位移变量 $t = x - x_0$）；</li>
        <li><strong>算常值导数：</strong> 依次算出 $f(a), f'(a), \dots, f^{(n)}(a)$ 的具体常数值（严禁把自变量 $x$ 留在系数里）；</li>
        <li><strong>配平移幂与阶乘：</strong> 将每个 $f^{(k)}(a)$ 除以 $k!$ 后乘上 $(x - a)^k$（$a \neq 0$ 时绝不能写成 $x^k$），最后口算核验 $T_n(a) = f(a)$。</li>
      </ol>`
    },
    {
      titleEn: "Pattern 2: Explicit Lagrange Error Bounds — Bounding Interval, Monotonicity & Parity Upgrade",
      titleZh: "题型二：拉格朗日显式误差上界 —— 定闭区间、单调选 M 与对称免费升阶",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>Examples 7.13–7.14, Exercise 7.15 &amp; Exercise 9.19(2)</strong> (Week 3 Seminar 1 Slide 2):
      <ol>
        <li><strong>State the bounding interval:</strong> Explicitly name the closed interval $I = [\min(a, x), \max(a, x)]$ between $a$ and $x$ (mandatory for full marks!).</li>
        <li><strong>Check parity / vanishing next term:</strong> If $f^{(n+1)}(a) = 0$, note that $T_n = T_{n+1}$ and apply Corollary 7.10 at order $n + 1$ for a sharper bound!</li>
        <li><strong>Bound $|f^{(n+1)}(y)| \le M$ non-circularly:</strong> Check monotonicity of $|f^{(n+1)}(y)|$ across $I$ (watch left vs. right endpoints when $x < a$ or when $y^{-k}$ decreases!) and avoid using the unknown $f(x)$ itself inside $M$.</li>
      </ol>`,
      descZh: String.raw`<strong>例 7.13–7.14、习题 7.15 与第 9 章综合题 9.19(2)</strong> 核心模板（Week 3 Seminar 1 第 2 页标准三步法）：
      <ol>
        <li><strong>声明定界闭区间：</strong> 显式写出介于 $a$ 与 $x$ 之间的有界闭区间 $I = [\min(a, x), \max(a, x)]$（漏写定界区间必扣步骤分）；</li>
        <li><strong>查下一阶是否免费归零：</strong> 若 $f^{(n+1)}(a) = 0$（如正余弦奇偶对称），立即声明 $T_n = T_{n+1}$，改用 $n + 1$ 阶推论 7.10 获得高一阶精度；</li>
        <li><strong>用单调性定非循环常数 $M$：</strong> 检查 $|f^{(n+1)}(y)|$ 在 $I$ 上的增减方向（尤其警惕 $x < a$ 或递减负幂次在左端点取最大），且 $M$ 中不能保留待估未知值。</li>
      </ol>`
    },
    {
      titleEn: "Pattern 3: Direct Big-O Proofs, Limit-Free Counterexamples & Richardson Extrapolation",
      titleZh: "题型三：大 O 定义直接证明、无极限振荡反例与 Richardson 外推推导",
      freq: "★★★☆☆",
      descEn: String.raw`Newly emphasised in the 2026–27 Lecture Notes (<strong>Proposition 7.18, Exercises 7.19–7.20 &amp; Exercise 9.19(3)</strong>; Week 3 Seminar 1 Slides 2–3):
      <ul>
        <li><strong>Direct Definition 7.16 proofs:</strong> Set $\delta = \min\{\delta_1, \dots, 1\} > 0$ so $|h| < 1$ converts higher powers $|h|^q$ ($q > p$) into $|h|^p$ via the triangle inequality; check $C > 0$ strictly even when a scalar multiplier is $0$.</li>
        <li><strong>Conceptual trap:</strong> $r(h) = O(h^p)$ does <em>not</em> imply $\lim_{h\to 0} r(h)/h^p$ exists—always cite $r(h) = h^p\sin(1/h)$.</li>
        <li><strong>Richardson extrapolation:</strong> Expand about fixed $x$ with remainder $O(h^{q+m})$ high enough to survive dividing by $h^m$, identify leading error $K h^p$, and form $\frac{2^p A(h/2) - A(h)}{2^p - 1}$.</li>
      </ul>`,
      descZh: String.raw`<strong>2026–27 新版讲义与 Week 3 Seminar 1 第 2–3 页重点新增题型</strong>（命题 7.18、习题 7.19–7.20 与综合题 9.19(3)）：
      <ul>
        <li><strong>定义 7.16 直接证明：</strong> 统一令 $\delta = \min\{\delta_1, \dots, 1\} > 0$，利用 $|h| < 1$ 将高次项放大为低次项 $|h|^p$ 并配合三角不等式；遇零常数倍时注意取严格正数 $C = 1 > 0$。</li>
        <li><strong>高频概念辨析：</strong> $r(h) = O(h^p)$ 绝不蕴含比值极限 $\lim_{h\to 0} r(h)/h^p$ 存在，标配反例为 $r(h) = h^p\sin(1/h)$。</li>
        <li><strong>Richardson 外推推导：</strong> 以固定点 $x$ 为中心展开到足够高的阶数（确保除以 $h^m$ 降阶后仍保留目标余项阶），提取主误差项 $K h^p$，再由 $\frac{2^p A(h/2) - A(h)}{2^p - 1}$ 消元。</li>
      </ul>`
    },
    {
      titleEn: "Pattern 4: 2022–2024 Past Exam Diagnostics & Official Examiner Feedback Deductions",
      titleZh: "题型四：2022–2024 历年真题考法与官方考官 Feedback 扣分诊断",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>Error Diagnosis 1 — Omitting Where $\xi$ Lies in the Remainder (2023–24 Q3(b)(ii) [7 marks]):</strong>
          <ul>
            <li><em>Common Student Error:</em> Writing $r_{n+1}(t) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}$ without explaining what $\xi$ is or where it is located.</li>
            <li><em>Why It Loses Marks (Official Examiner Feedback):</em> Examiner comments noted that students <em>"missed the explanation of where the function was evaluated."</em></li>
            <li><em>Correct Write-Up:</em> Always add: <em>"for some intermediate point $\xi$ lying strictly between $x_0$ and $x_0 + t$ (when $t \neq 0$)."</em></li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 2 — Differentiating Accumulation Functions in Taylor Problems (2023–24 Q3(b)(iii) [7 marks]):</strong>
          <ul>
            <li><em>Common Student Error:</em> Trying to find an elementary antiderivative of $\int_1^x e^{s^2}\,ds$ (impossible!) or forgetting that $f(1) = \int_1^1 e^{s^2}\,ds = 0$.</li>
            <li><em>Why It Loses Marks (Official Examiner Feedback):</em> <em>"Students struggled to differentiate the function, or, evaluate it at x=1, which meant many of the marks were missed here."</em></li>
            <li><em>Correct Write-Up:</em> Use $f(1) = 0$ immediately, differentiate $f(x) = \int_1^x e^{s^2}\,ds$ directly via FTC Part I (Theorem 9.1) to get $f'(x) = e^{x^2}$, then differentiate normally for $f''(x) = 2xe^{x^2}$ and $f^{(3)}(x) = (2 + 4x^2)e^{x^2}$.</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 3 — Computing Derivatives Without Assembling Taylor's Formula (2022–23 Q5(a) [5 marks]):</strong>
          <ul>
            <li><em>Common Student Error:</em> Differentiating $f(x) = \sin x - \frac{4}{2\pi\sqrt{2}}x^2$ correctly, then failing to substitute $a = \frac{\pi}{4}$ into $\sum_{k=0}^2 \frac{f^{(k)}(\pi/4)}{k!}(x - \frac{\pi}{4})^k$ or omitting the factor $\frac{1}{3!}(x - \frac{\pi}{4})^3$ in the remainder.</li>
            <li><em>Why It Loses Marks (Official Examiner Feedback):</em> <em>"many students differentiated the function correctly but did not successfully apply Taylor's Theorem to answer the question (which most marks were assigned). Students often also didn't include a correct remainder term."</em></li>
            <li><em>Correct Write-Up:</em> Explicitly assemble $T_2\bigl[f; \frac{\pi}{4}\bigr](x)$ in powers of $\left(x - \frac{\pi}{4}\right)$ and write $R_2\bigl[f; \frac{\pi}{4}\bigr](x) = -\frac{\cos\xi}{6}\left(x - \frac{\pi}{4}\right)^3$ with $\xi$ strictly between $\frac{\pi}{4}$ and $x$.</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>考官错解诊断一 —— 写拉格朗日余项时漏掉介点 $\xi$ 的位置说明（2023–24 Q3(b)(ii) [7 分]）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 只写出公式 $r_{n+1}(t) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}$，未解释符号 $\xi$ 的含义及所在区间。</li>
            <li><em>为什么扣分（考官 Feedback 原意）：</em> 考官评卷意见明确指出，许多学生“漏掉了函数求值点所在位置的说明（missed the explanation of where the function was evaluated）”。</li>
            <li><em>满分标准写法：</em> 写出余项分式后必须紧跟一句：“其中介点 $\xi$ 严格位于展开中心 $x_0$ 与求值点 $x_0 + t$ 之间（当 $t \neq 0$ 时）”。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断二 —— 变上限积分泰勒展开硬凑原函数或算错 $f(1)$（2023–24 Q3(b)(iii) [7 分]）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 试图先算出非初等积分 $\int_1^x e^{s^2}\,ds$ 的解析式而卡死，或忘记上下限相等时 $f(1) = \int_1^1 e^{s^2}\,ds = 0$。</li>
            <li><em>为什么扣分（考官 Feedback 原意）：</em> 考官指出“学生不知如何对该函数求导或无法在 $x = 1$ 处代值，导致大量失分”。</li>
            <li><em>满分标准写法：</em> 首项直接由定积分性质得 $f(1) = 0$；一阶导数调用微积分基本定理第一部分（第 9 章定理 9.1）立得 $f'(x) = e^{x^2}$，随后按常规链式与乘积法则算 $f''(x) = 2xe^{x^2}$ 与 $f^{(3)}(x) = (2 + 4x^2)e^{x^2}$。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断三 —— 只算导数却未组装泰勒多项式与合法余项（2022–23 Q5(a) [5 分]）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 算对了 $f', f'', f^{(3)}$ 的导函数表达式，却未代入 $a = \frac{\pi}{4}$ 组装成 $\left(x - \frac{\pi}{4}\right)^k$ 的多项式，或余项漏除 $3!$、漏写 $\left(x - \frac{\pi}{4}\right)^3$。</li>
            <li><em>为什么扣分（考官 Feedback 原意）：</em> 考官指出“大量分值分配在泰勒定理的应用组装与正确余项上，只列出导函数得不到主体分”。</li>
            <li><em>满分标准写法：</em> 明确写出关于 $\left(x - \frac{\pi}{4}\right)$ 的二阶泰勒多项式，并完整给出拉格朗日余项 $-\frac{\cos\xi}{6}\left(x - \frac{\pi}{4}\right)^3$（注明 $\xi$ 严格介于 $\frac{\pi}{4}$ 与 $x$ 之间）。</li>
          </ul>
        </li>
      </ul>`
    }
  ],
  practiceQuestions: [
    {
      id: "mfc-ch7-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted Practice · Sec. 7.1 Product-Rule Taylor Expansion at a = 1",
      sourceTagZh: "强化改编题 · 7.1 节乘积函数在非零中心 a = 1 处的泰勒展开",
      questionEn: String.raw`<p>Let $f(x) = x\log x$ for $x > 0$.</p>
      <ol>
        <li>Construct the degree-4 Taylor polynomial $T_4[f; 1](x)$ of $f$ about $a = 1$.</li>
        <li>Use the degree-3 truncation $T_3[f; 1](1.1)$ to compute an exact rational approximation to $1.1\log(1.1)$.</li>
      </ol>`,
      questionZh: String.raw`<p>设函数 $f(x) = x\log x\ (x > 0)$。</p>
      <ol>
        <li>求 $f$ 在非零展开中心 $a = 1$ 处的 $4$ 阶泰勒多项式 $T_4[f; 1](x)$。</li>
        <li>利用 $3$ 阶截断 $T_3[f; 1](1.1)$ 计算 $1.1\log(1.1)$ 的精确有理分数近似值。</li>
      </ol>`,
      hintEn: String.raw`Apply the Product Rule once to find $f'(x)$, notice how $f''(x)$ simplifies to a pure power of $x$, evaluate $f^{(k)}(1)$ for $k = 0, 1, 2, 3, 4$, and assemble in powers of $(x - 1)$.`,
      hintZh: String.raw`先用乘积法则求出一阶导数 $f'(x)$，观察二阶导数 $f''(x)$ 如何化简为纯幂函数；依次算出 $f^{(k)}(1)\ (0 \le k \le 4)$ 后除以 $k!$，按 $(x - 1)^k$ 组装。`,
      answerShortEn: String.raw`(1) $T_4[f; 1](x) = (x - 1) + \frac{1}{2}(x - 1)^2 - \frac{1}{6}(x - 1)^3 + \frac{1}{12}(x - 1)^4$; (2) $\frac{629}{6000} \approx 0.104833$.`,
      answerShortZh: String.raw`(1) $T_4[f; 1](x) = (x - 1) + \frac{1}{2}(x - 1)^2 - \frac{1}{6}(x - 1)^3 + \frac{1}{12}(x - 1)^4$；(2) $\frac{629}{6000} \approx 0.104833$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Differentiate $x\log x$ once by the Product Rule so all higher derivatives reduce to elementary negative powers of $x$, then evaluate at $a = 1$.</p>
      <ol>
        <li><strong>Tabulating derivatives at $a = 1$:</strong> On $(0, \infty)$, $f(1) = 1\cdot\log 1 = 0$. Differentiating successively gives:
          <ul>
            <li>$f'(x) = 1\cdot\log x + x\cdot\frac{1}{x} = \log x + 1 \implies f'(1) = 1$;</li>
            <li>$f''(x) = x^{-1} \implies f''(1) = 1$;</li>
            <li>$f^{(3)}(x) = -x^{-2} \implies f^{(3)}(1) = -1$;</li>
            <li>$f^{(4)}(x) = 2x^{-3} \implies f^{(4)}(1) = 2$.</li>
          </ul>
        </li>
        <li><strong>Assembling $T_4[f; 1](x)$ via Definition 7.1:</strong> Substituting into (7.1) with powers of $(x - 1)$ gives
        $$T_4[f; 1](x) = 0 + (x - 1) + \frac{1}{2!}(x - 1)^2 - \frac{1}{3!}(x - 1)^3 + \frac{2}{4!}(x - 1)^4 = (x - 1) + \frac{1}{2}(x - 1)^2 - \frac{1}{6}(x - 1)^3 + \frac{1}{12}(x - 1)^4.$$</li>
        <li><strong>Evaluating $T_3[f; 1](1.1)$:</strong> Setting $x = 1.1$ gives $x - 1 = \frac{1}{10}$, so
        $$T_3[f; 1](1.1) = \frac{1}{10} + \frac{1}{200} - \frac{1}{6000} = \frac{600 + 30 - 1}{6000} = \frac{629}{6000} = 0.1048333\ldots$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Always simplify $f'(x)$ algebraically before computing higher derivatives, and keep $(x - 1)^k$ unexpanded for rapid substitution at $x = 1 + \frac{1}{10}$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 对 $x\log x$ 用一次乘积法则并立即约分 $x\cdot\frac{1}{x} = 1$，使二阶及以上导数全部退化为简单的负整数次幂。</p>
      <ol>
        <li><strong>依次计算 $a = 1$ 处的各阶导数值：</strong> 在 $(0, \infty)$ 上有 $f(1) = 1\cdot\log 1 = 0$，逐阶求导得：
          <ul>
            <li>$f'(x) = \log x + x\cdot\frac{1}{x} = \log x + 1 \implies f'(1) = 1$；</li>
            <li>$f''(x) = x^{-1} \implies f''(1) = 1$；</li>
            <li>$f^{(3)}(x) = -x^{-2} \implies f^{(3)}(1) = -1$；</li>
            <li>$f^{(4)}(x) = 2x^{-3} \implies f^{(4)}(1) = 2$。</li>
          </ul>
        </li>
        <li><strong>按定义 7.1 组装 $T_4[f; 1](x)$：</strong> 除以对应阶乘并乘上 $(x - 1)^k$（注意 $\frac{2}{4!} = \frac{2}{24} = \frac{1}{12}$）：
        $$T_4[f; 1](x) = (x - 1) + \frac{1}{2}(x - 1)^2 - \frac{1}{6}(x - 1)^3 + \frac{1}{12}(x - 1)^4.$$</li>
        <li><strong>代入 $x = 1.1$ 求有理近似：</strong> 此时 $x - 1 = \frac{1}{10}$，前三项给出：
        $$T_3[f; 1](1.1) = \frac{1}{10} + \frac{1}{200} - \frac{1}{6000} = \frac{600 + 30 - 1}{6000} = \frac{629}{6000} = 0.1048333\ldots$$</li>
      </ol>
      <p><strong>方法总结：</strong> 每求一阶导数后先做最简化简再求下一阶导数，可彻底避免冗余的乘积法则计算。</p>`
    },
    {
      id: "mfc-ch7-q2",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Adapted Practice · Def. 7.1 Extracting Derivatives from Taylor Coefficients",
      sourceTagZh: "强化改编题 · 定义 7.1 由泰勒多项式反推高阶导数值",
      questionEn: String.raw`<p>Suppose $f$ has derivatives up to order $4$ at $a = -1$, and its degree-4 Taylor polynomial about $a = -1$ is</p>
      $$T_4[f; -1](x) = 5 - 3(x + 1) + \frac{7}{4}(x + 1)^3 - \frac{1}{6}(x + 1)^4.$$
      <p>What is the ordered pair $\bigl(f''(-1),\ f^{(3)}(-1)\bigr)$?</p>
      <ul>
        <li><strong>(A)</strong> $\left(0,\ \dfrac{7}{4}\right)$</li>
        <li><strong>(B)</strong> $\left(0,\ \dfrac{21}{2}\right)$</li>
        <li><strong>(C)</strong> $\left(\dfrac{7}{2},\ -4\right)$</li>
        <li><strong>(D)</strong> $\left(0,\ \dfrac{7}{24}\right)$</li>
      </ul>`,
      questionZh: String.raw`<p>设函数 $f$ 在点 $a = -1$ 处具有直至 $4$ 阶导数，且其在 $a = -1$ 处的 $4$ 阶泰勒多项式为：</p>
      $$T_4[f; -1](x) = 5 - 3(x + 1) + \frac{7}{4}(x + 1)^3 - \frac{1}{6}(x + 1)^4.$$
      <p>有序实数对 $\bigl(f''(-1),\ f^{(3)}(-1)\bigr)$ 等于哪一项？</p>
      <ul>
        <li><strong>(A)</strong> $\left(0,\ \dfrac{7}{4}\right)$</li>
        <li><strong>(B)</strong> $\left(0,\ \dfrac{21}{2}\right)$</li>
        <li><strong>(C)</strong> $\left(\dfrac{7}{2},\ -4\right)$</li>
        <li><strong>(D)</strong> $\left(0,\ \dfrac{7}{24}\right)$</li>
      </ul>`,
      hintEn: String.raw`Notice that $x + 1 = x - (-1)$ is already the shifted basis about $a = -1$. Match the coefficient $c_k$ of $(x + 1)^k$ (including any missing power!) with $\frac{f^{(k)}(-1)}{k!}$ and solve for $f^{(k)}(-1)$.`,
      hintZh: String.raw`注意到 $x + 1 = x - (-1)$ 已经是关于 $a = -1$ 的标准平移幂基底；将 $(x + 1)^k$ 的系数 $c_k$（特别留意缺失的幂次！）与 $\frac{f^{(k)}(-1)}{k!}$ 对照，解出 $f^{(k)}(-1)$。`,
      answerShortEn: String.raw`(B)`,
      answerShortZh: String.raw`(B)`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> By uniqueness of Taylor coefficients (Definition 7.1), the coefficient $c_k$ of $(x - (-1))^k = (x + 1)^k$ satisfies $f^{(k)}(-1) = k!\,c_k$.</p>
      <ol>
        <li><strong>Second derivative ($k = 2$):</strong> There is no $(x + 1)^2$ term in $T_4[f; -1](x)$, so $c_2 = 0$, giving $f''(-1) = 2!\cdot 0 = 0$ (ruling out (C), which shifted indices because $(x + 1)^2$ was absent).</li>
        <li><strong>Third derivative ($k = 3$):</strong> The coefficient of $(x + 1)^3$ is $c_3 = \frac{7}{4}$. Multiplying by $3! = 6$ gives
        $$f^{(3)}(-1) = 3!\cdot c_3 = 6 \times \frac{7}{4} = \frac{21}{2}.$$
        (Option (A) forgot $3!$, and Option (D) divided by $3!$ instead of multiplying.) Hence <strong>(B)</strong> is correct.</li>
      </ol>
      <p><strong>Method Summary:</strong> When reading derivatives off a Taylor polynomial $\sum c_k(x - a)^k$, always multiply $c_k$ by $k!$, and treat any absent power $(x - a)^k$ ($k \le n$) as $c_k = 0$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 由泰勒多项式系数唯一性（定义 7.1），$(x - (-1))^k = (x + 1)^k$ 前的系数 $c_k = \frac{f^{(k)}(-1)}{k!}$，反解导数值应<strong>乘以</strong> $k!$，即 $f^{(k)}(-1) = k!\,c_k$。</p>
      <ol>
        <li><strong>二阶导数（$k = 2$）：</strong> 展开式中不含 $(x + 1)^2$ 项，说明 $c_2 = 0$，故 $f''(-1) = 2!\times 0 = 0$（排除因漏看缺项而错位的 (C)）。</li>
        <li><strong>三阶导数（$k = 3$）：</strong> $(x + 1)^3$ 项系数为 $c_3 = \frac{7}{4}$，乘以 $3! = 6$ 得：
        $$f^{(3)}(-1) = 3!\cdot c_3 = 6 \times \frac{7}{4} = \frac{21}{2}.$$
        （选项 (A) 漏乘了 $3!$，选项 (D) 把乘 $3!$ 搞反成了除 $3!$。）因此正确选项为 <strong>(B)</strong>。</li>
      </ol>
      <p><strong>方法总结：</strong> 由正推系数用“除以 $k!$”，由系数反推高阶导数用“乘以 $k!$”，且任何缺失的 $(x - a)^k$（$k \le n$）一律对应 $f^{(k)}(a) = 0$。</p>`
    },
    {
      id: "mfc-ch7-q3",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Adapted Practice · Secs. 7.1 & 7.3 Conceptual True / False",
      sourceTagZh: "强化改编题 · 第 7 章多项式阶数、大 O 主导项与注记 7.2 正误辨析",
      questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong>, giving a brief proof or explicit counterexample:</p>
      <ol>
        <li>The degree-3 Maclaurin polynomial $T_3[\cos x; 0](x)$ equals $1 - \frac{x^2}{2}$, even though its algebraic degree as a polynomial is $2$.</li>
        <li>As $h \to 0$, $100h^3 + h^2 = O(h^3)$ because $100h^3$ has a much larger coefficient than $h^2$.</li>
        <li>If $f : \mathbb{R} \to \mathbb{R}$ has derivatives of all orders on $\mathbb{R}$, then for each $x \in \mathbb{R}$ there exists $n \in \mathbb{N}$ large enough that $f(x) = T_n[f; 0](x)$ holds with exact equality.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列三个命题的<strong>正误（True / False）</strong>，对正确命题简述理由，对错误命题给出证明或具体反例：</p>
      <ol>
        <li>余弦函数的 $3$ 阶麦克劳林多项式 $T_3[\cos x; 0](x)$ 等于 $1 - \frac{x^2}{2}$，尽管它作为多项式的实际代数次数为 $2$。</li>
        <li>当 $h \to 0$ 时，因为 $100h^3$ 的系数远大于 $h^2$ 的系数，所以 $100h^3 + h^2 = O(h^3)$。</li>
        <li>若 $f : \mathbb{R} \to \mathbb{R}$ 在全实轴上无穷次可导，则对每个 $x \in \mathbb{R}$，总存在足够大的整数 $n \in \mathbb{N}$ 使得精确等式 $f(x) = T_n[f; 0](x)$ 成立。</li>
      </ol>`,
      hintEn: String.raw`For (1), evaluate the $k = 3$ coefficient in Definition 7.1 at $a = 0$. For (2), write out the inequality $|100h^3 + h^2| \le C|h|^3$ from Definition 7.16, divide both sides by $h^2 > 0$, and examine the limiting behaviour as $h \to 0^+$. For (3), combine Theorem 7.9 with Remark 7.2 to test whether the remainder $R_n(1)$ for $f(x) = e^x$ can equal zero at any finite $n$.`,
      hintZh: String.raw`第 1 题直接按定义 7.1 计算 $a = 0$ 处的 $k = 3$ 阶导数系数；第 2 题写出定义 7.16 的不等式 $|100h^3 + h^2| \le C|h|^3$，两边同除以 $h^2 > 0$ 后考察 $h \to 0^+$ 时的极限行为；第 3 题结合定理 7.9 与注记 7.2，检验 $f(x) = e^x$ 在 $x = 1$ 处的余项 $R_n(1)$ 对有限 $n$ 是否可能为零。`,
      answerShortEn: String.raw`(1) True; (2) False (it is $O(h^2)$, not $O(h^3)$); (3) False.`,
      answerShortZh: String.raw`(1) 正确 True；(2) 错误 False（实为 $O(h^2)$，并非 $O(h^3)$）；(3) 错误 False。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Check Definition 7.1 when the highest derivative vanishes, test Definition 7.16 as $h \to 0^+$, and apply Theorem 7.9 / Remark 7.2 to test exact equality.</p>
      <ol>
        <li><strong>TRUE:</strong> By Definition 7.1, $T_3[\cos x; 0](x) = \sum_{k=0}^3 \frac{\cos^{(k)}(0)}{k!}x^k$. Since $\cos(0) = 1$, $\cos'(0) = 0$, $\cos''(0) = -1$, and $\cos^{(3)}(0) = \sin 0 = 0$, the $k = 3$ term is $0\cdot x^3$, leaving $1 - \frac{x^2}{2}$ (a polynomial of degree at most $3$).</li>
        <li><strong>FALSE:</strong> Suppose for contradiction that $|100h^3 + h^2| \le C|h|^3$ for all $0 < |h| < \delta$. Choosing $0 < h < \min\{\delta, \frac{1}{200}\}$ gives $100h^3 + h^2 > 0$, and dividing by $h^2 > 0$ yields $1 < 1 + 100h \le C h$. Letting $h \to 0^+$ forces $1 \le 0$, a contradiction! Near $0$, the <em>lowest</em> power $h^2$ dominates, so $100h^3 + h^2 = O(h^2)$.</li>
        <li><strong>FALSE (Remark 7.2):</strong> Take $f(x) = e^x$ at $x = 1$. For <em>every</em> $n \in \mathbb{N}$, Theorem 7.9 gives $e^1 - T_n[e^x; 0](1) = \frac{e^\xi}{(n + 1)!} > 0$ for some $\xi \in (0, 1)$, so $T_n[e^x; 0](1)$ never equals $e$ for any finite $n$! (Even more starkly, $g(x) = e^{-1/x^2}$ for $x \neq 0$, $g(0) = 0$ has $T_n[g; 0](x) = 0 \neq g(1)$ for every $n \in \mathbb{N}$.)</li>
      </ol>
      <p><strong>Method Summary:</strong> Near $h = 0$ the smallest exponent dictates the Big-$O$ order regardless of numerical coefficients, and finite Taylor polynomials almost never equal non-polynomial functions exactly away from $a$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 紧扣定义 7.1 的“次数至多为 $n$”含义、$h \to 0$ 时低次幂主导铁律以及注记 7.2 中有限多项式与原函数的严格区分。</p>
      <ol>
        <li><strong>正确（True）：</strong> 由定义 7.1，$T_3[\cos x; 0](x) = \sum_{k=0}^3 \frac{\cos^{(k)}(0)}{k!}x^k$。因 $\cos^{(3)}(0) = \sin 0 = 0$，三次项系数严格为零，故 $T_3[\cos x; 0](x) = 1 - \frac{x^2}{2}$，其代数次数为 $2 \le 3$。</li>
        <li><strong>错误（False）：</strong> 反证法——若存在 $C, \delta > 0$ 使 $0 < |h| < \delta$ 时 $|100h^3 + h^2| \le C|h|^3$，取正数 $0 < h < \delta$ 并两边同除以 $h^2 > 0$ 得 $1 < 1 + 100h \le C h$；令 $h \to 0^+$ 得 $1 \le 0$，矛盾！在 $h \to 0$ 时系数再大也挡不住高次幂更快归零，主导项为低次幂 $h^2$，故 $100h^3 + h^2 = O(h^2)$。</li>
        <li><strong>错误（False，注记 7.2）：</strong> 取无穷次可导函数 $f(x) = e^x$ 并在 $x = 1$ 处检验：对<strong>任意</strong>有限整数 $n \in \mathbb{N}$，定理 7.9 给出余项 $e - T_n[e^x; 0](1) = \frac{e^\xi}{(n + 1)!} > 0\ (\xi \in (0, 1))$，严格不为零，故任何有限阶 $T_n(1)$ 都不等于 $e$！（平顶光滑函数 $g(x) = e^{-1/x^2}\ (x \neq 0),\ g(0) = 0$ 甚至满足 $T_n[g; 0](1) = 0 \neq e^{-1}$ 对一切 $n$ 成立。）</li>
      </ol>
      <p><strong>方法总结：</strong> 零点附近大 $O$ 永远由最低次幂决定（与常系数大小无关）；切勿将“余项随 $n \to \infty$ 趋于零”误认为“在某个有限 $n$ 处余项等于零”。</p>`
    },
    {
      id: "mfc-ch7-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2022–23 Past Exam · Question 5(a) [5 marks]",
      sourceTagZh: "2022–23 历年真题 · Question 5(a) [5 分]",
      questionEn: String.raw`<p>Let $f : \mathbb{R} \to \mathbb{R}$ be given by $f(x) = \sin x - \dfrac{4}{2\pi\sqrt{2}}x^2$ for all $x \in \mathbb{R}$. Calculate the Taylor expansion of $f$ about $x = \dfrac{\pi}{4}$, accurate up to second order, and, state a valid remainder term $R_3(x)$. <code>[5 marks]</code></p>
      <p><em>(Notation note: On the 2022–23 exam paper, $R_3(x)$ denotes the cubic order-$3$ remainder term after the second-order Taylor polynomial, corresponding to $R_2\bigl[f; \frac{\pi}{4}\bigr](x)$ in Lecture Notes Definition 7.8.)</em></p>`,
      questionZh: String.raw`<p>设 $f : \mathbb{R} \to \mathbb{R}$ 对一切 $x \in \mathbb{R}$ 定义为 $f(x) = \sin x - \dfrac{4}{2\pi\sqrt{2}}x^2$。求 $f$ 在 $x = \dfrac{\pi}{4}$ 处精确到二阶项的泰勒展开式，并写出一个合法的余项 $R_3(x)$。<code>[5 分]</code></p>
      <p><em>（记号说明：2022–23 原卷将二阶泰勒多项式之后的三次余项记作 $R_3(x)$，即本课程讲义定义 7.8 中的 $R_2\bigl[f; \frac{\pi}{4}\bigr](x)$。）</em></p>`,
      hintEn: String.raw`Simplify the constant $\frac{4}{2\pi\sqrt{2}} = \frac{\sqrt{2}}{\pi}$ first! Then evaluate $f(\pi/4), f'(\pi/4), f''(\pi/4)$ carefully (notice a clean cancellation in $f'(\pi/4)$!), compute $f^{(3)}(x)$ for the Lagrange remainder, and remember to specify where $\xi$ lies.`,
      hintZh: String.raw`动笔前先将常数系数约分化简为 $\frac{4}{2\pi\sqrt{2}} = \frac{\sqrt{2}}{\pi}$！依次求 $f(\pi/4), f'(\pi/4), f''(\pi/4)$（留意一阶导数在 $\pi/4$ 处的精巧抵消），再求 $f^{(3)}(x)$ 写出拉格朗日余项并注明介点 $\xi$ 的位置。`,
      answerShortEn: String.raw`$T_2(x) = \frac{\sqrt{2}(8 - \pi)}{16} - \frac{\sqrt{2}(\pi + 4)}{4\pi}\left(x - \frac{\pi}{4}\right)^2$, with remainder $-\frac{\cos\xi}{6}\left(x - \frac{\pi}{4}\right)^3$ for some $\xi$ strictly between $\frac{\pi}{4}$ and $x$.`,
      answerShortZh: String.raw`$T_2(x) = \frac{\sqrt{2}(8 - \pi)}{16} - \frac{\sqrt{2}(\pi + 4)}{4\pi}\left(x - \frac{\pi}{4}\right)^2$，余项为 $-\frac{\cos\xi}{6}\left(x - \frac{\pi}{4}\right)^3$（其中 $\xi$ 严格介于 $\frac{\pi}{4}$ 与 $x$ 之间）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Simplify $\frac{4}{2\pi\sqrt{2}} = \frac{2}{\pi\sqrt{2}} = \frac{\sqrt{2}}{\pi}$ before differentiating so $f(x) = \sin x - \frac{\sqrt{2}}{\pi}x^2$, then apply Theorem 7.9 ($n = 2$) at centre $a = \frac{\pi}{4}$.</p>
      <ol>
        <li><strong>Derivatives up to order $3$ and values at $a = \frac{\pi}{4}$:</strong> Since $f$ is smooth ($C^\infty$) on $\mathbb{R}$ and $\sin(\frac{\pi}{4}) = \cos(\frac{\pi}{4}) = \frac{\sqrt{2}}{2}$:
          <ul>
            <li>$f\!\left(\frac{\pi}{4}\right) = \frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{\pi}\cdot\frac{\pi^2}{16} = \frac{\sqrt{2}}{2} - \frac{\pi\sqrt{2}}{16} = \frac{\sqrt{2}(8 - \pi)}{16}$;</li>
            <li>$f'(x) = \cos x - \frac{2\sqrt{2}}{\pi}x \implies f'\!\left(\frac{\pi}{4}\right) = \frac{\sqrt{2}}{2} - \frac{2\sqrt{2}}{\pi}\cdot\frac{\pi}{4} = \frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} = 0$ (stationary point!);</li>
            <li>$f''(x) = -\sin x - \frac{2\sqrt{2}}{\pi} \implies f''\!\left(\frac{\pi}{4}\right) = -\frac{\sqrt{2}}{2} - \frac{2\sqrt{2}}{\pi} = -\frac{\sqrt{2}(\pi + 4)}{2\pi}$;</li>
            <li>$f^{(3)}(x) = -\cos x$ (the quadratic term vanishes after three differentiations).</li>
          </ul>
        </li>
        <li><strong>Second-order Taylor polynomial about $a = \frac{\pi}{4}$:</strong> Dividing $f''(\pi/4)$ by $2! = 2$ gives
        $$T_2\bigl[f; \tfrac{\pi}{4}\bigr](x) = \left(\frac{\sqrt{2}}{2} - \frac{\pi\sqrt{2}}{16}\right) - \left(\frac{\sqrt{2}}{4} + \frac{\sqrt{2}}{\pi}\right)\left(x - \frac{\pi}{4}\right)^2 = \frac{\sqrt{2}(8 - \pi)}{16} - \frac{\sqrt{2}(\pi + 4)}{4\pi}\left(x - \frac{\pi}{4}\right)^2.$$</li>
        <li><strong>Lagrange remainder term (Theorem 7.9):</strong> For $x \neq \frac{\pi}{4}$, there exists $\xi$ strictly between $\frac{\pi}{4}$ and $x$ such that
        $$R_3(x) \equiv R_2\bigl[f; \tfrac{\pi}{4}\bigr](x) = \frac{f^{(3)}(\xi)}{3!}\left(x - \frac{\pi}{4}\right)^3 = -\frac{\cos\xi}{6}\left(x - \frac{\pi}{4}\right)^3$$
        (and $R_3(\frac{\pi}{4}) = 0$; in Big-$O$ form, since $|\cos\xi| \le 1$, $R_3(x) = O\bigl((x - \frac{\pi}{4})^3\bigr)$ as $x \to \frac{\pi}{4}$).</li>
      </ol>
      <p><strong>Examiner Feedback &amp; Method Summary:</strong> Official 2022–23 Examiner Feedback stressed that differentiating $f$ alone earns very few marks unless the derivatives are evaluated at $\frac{\pi}{4}$, divided by $k!$, assembled in powers of $\left(x - \frac{\pi}{4}\right)$, and paired with a valid Lagrange remainder.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先将系数约分为 $\frac{4}{2\pi\sqrt{2}} = \frac{\sqrt{2}}{\pi}$，即 $f(x) = \sin x - \frac{\sqrt{2}}{\pi}x^2$，再在中心 $a = \frac{\pi}{4}$ 处调用定理 7.9（$n = 2$）。</p>
      <ol>
        <li><strong>求 $0$ 至 $3$ 阶导数并在 $a = \frac{\pi}{4}$ 处代值：</strong> 利用 $\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$：
          <ul>
            <li>$f\!\left(\frac{\pi}{4}\right) = \frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{\pi}\cdot\frac{\pi^2}{16} = \frac{\sqrt{2}}{2} - \frac{\pi\sqrt{2}}{16} = \frac{\sqrt{2}(8 - \pi)}{16}$；</li>
            <li>$f'(x) = \cos x - \frac{2\sqrt{2}}{\pi}x \implies f'\!\left(\frac{\pi}{4}\right) = \frac{\sqrt{2}}{2} - \frac{2\sqrt{2}}{\pi}\cdot\frac{\pi}{4} = 0$（恰为驻点，一次项归零！）；</li>
            <li>$f''(x) = -\sin x - \frac{2\sqrt{2}}{\pi} \implies f''\!\left(\frac{\pi}{4}\right) = -\frac{\sqrt{2}}{2} - \frac{2\sqrt{2}}{\pi} = -\frac{\sqrt{2}(\pi + 4)}{2\pi}$；</li>
            <li>$f^{(3)}(x) = -\cos x$（二次项求三次导后归零）。</li>
          </ul>
        </li>
        <li><strong>组装二阶泰勒多项式：</strong> 注意将 $f''(\frac{\pi}{4})$ 除以 $2! = 2$，得：
        $$T_2\bigl[f; \tfrac{\pi}{4}\bigr](x) = \left(\frac{\sqrt{2}}{2} - \frac{\pi\sqrt{2}}{16}\right) - \left(\frac{\sqrt{2}}{4} + \frac{\sqrt{2}}{\pi}\right)\left(x - \frac{\pi}{4}\right)^2 = \frac{\sqrt{2}(8 - \pi)}{16} - \frac{\sqrt{2}(\pi + 4)}{4\pi}\left(x - \frac{\pi}{4}\right)^2.$$</li>
        <li><strong>写出拉格朗日余项（定理 7.9）：</strong> 对任意 $x \neq \frac{\pi}{4}$，存在严格介于 $\frac{\pi}{4}$ 与 $x$ 之间的实数 $\xi$，使得：
        $$R_3(x) \equiv R_2\bigl[f; \tfrac{\pi}{4}\bigr](x) = \frac{f^{(3)}(\xi)}{3!}\left(x - \frac{\pi}{4}\right)^3 = -\frac{\cos\xi}{6}\left(x - \frac{\pi}{4}\right)^3$$
        （当 $x = \frac{\pi}{4}$ 时余项为 $0$；因 $|\cos\xi| \le 1$，局部亦满足 $R_3(x) = O\bigl((x - \frac{\pi}{4})^3\bigr)$）。</li>
      </ol>
      <p><strong>考官 Feedback 警示与方法总结：</strong> 2022–23 考官评卷反馈指出，不少考生算对了导函数却不会代入定理组装成 $\left(x - \frac{\pi}{4}\right)^k$ 的展开式，或漏写正确余项而丢掉大头分数；此外注意本题由 $f'(\frac{\pi}{4}) = 0$ 且 $f''(\frac{\pi}{4}) < 0$ 还可一眼看出 $x = \frac{\pi}{4}$ 是严格局部极大值点，与第 6 章极值判别遥相呼应。</p>`
    },
    {
      id: "mfc-ch7-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice · Cor. 7.10 Negative-Step Error Bound Trap (x < a)",
      sourceTagZh: "强化改编题 · 推论 7.10 左偏求值 x < a 时的单调定界与错选端点陷阱",
      questionEn: String.raw`<p>Use the degree-3 Taylor polynomial $T_3[\log x; 1](x)$ from Example 7.5 to approximate $\log(0.9)$:</p>
      <ol>
        <li>Compute $T_3[\log x; 1](0.9)$ as an exact simplified fraction.</li>
        <li>State the closed interval on which you bound the fourth derivative, determine a valid constant $M$, and use Corollary 7.10 to obtain an explicit upper bound for $\bigl|\log(0.9) - T_3[\log x; 1](0.9)\bigr|$.</li>
        <li>Explain why plugging $y = 1$ into $|f^{(4)}(y)|$ to get "$M = 6$" produces an invalid bound.</li>
      </ol>`,
      questionZh: String.raw`<p>利用例 7.5 中的 $3$ 阶泰勒多项式 $T_3[\log x; 1](x)$ 近似计算 $\log(0.9)$：</p>
      <ol>
        <li>将近似值 $T_3[\log x; 1](0.9)$ 化为最简有理分数。</li>
        <li>明确写出估计四阶导数所用的闭区间，确定合法常数 $M$，并应用推论 7.10 给出 $\bigl|\log(0.9) - T_3[\log x; 1](0.9)\bigr|$ 的显式误差上界。</li>
        <li>解释为什么直接把中心 $y = 1$ 代入 $|f^{(4)}(y)|$ 取“$M = 6$”会得到一个彻底失效的假上界。</li>
      </ol>`,
      hintEn: String.raw`Here $x = 0.9 < 1 = a$, so the closed interval between $a$ and $x$ is $[0.9, 1]$. Check where $|f^{(4)}(y)| = \frac{6}{y^4}$ attains its maximum on $[0.9, 1]$!`,
      hintZh: String.raw`注意此处求值点 $x = 0.9 < 1 = a$，连接 $a$ 与 $x$ 的闭区间是 $[0.9, 1]$！仔细检查 $|f^{(4)}(y)| = \frac{6}{y^4}$ 在 $[0.9, 1]$ 上究竟在左端点还是右端点取得最大值。`,
      answerShortEn: String.raw`(1) $-\frac{79}{750} \approx -0.105333$; (2) Interval $[0.9, 1]$, $M = \frac{6}{0.9^4}$, error $\le \frac{1}{26244} \approx 3.81 \times 10^{-5}$; (3) $\frac{6}{y^4}$ decreases on $[0.9, 1]$, so $6$ is its minimum, not maximum!`,
      answerShortZh: String.raw`(1) $-\frac{79}{750} \approx -0.105333$；(2) 闭区间 $[0.9, 1]$，$M = \frac{6}{0.9^4}$，误差上界 $\frac{1}{26244} \approx 3.81 \times 10^{-5}$；(3) $\frac{6}{y^4}$ 在 $[0.9, 1]$ 上递减，$y = 1$ 处是最小值而非上界！`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $x = 0.9$ lies to the <em>left</em> of $a = 1$, intermediate points $\xi$ lie in $(0.9, 1)$, where the decreasing function $y^{-4}$ is maximised at the left endpoint $y = 0.9$.</p>
      <ol>
        <li><strong>Rational approximation $T_3(0.9)$:</strong> From Example 7.5, $T_3[\log x; 1](x) = (x - 1) - \frac{(x - 1)^2}{2} + \frac{(x - 1)^3}{3}$. Setting $x = 0.9$ ($x - 1 = -\frac{1}{10}$) gives
        $$T_3(0.9) = -\frac{1}{10} - \frac{1}{200} - \frac{1}{3000} = -\frac{300 + 15 + 1}{3000} = -\frac{316}{3000} = -\frac{79}{750} \approx -0.105333\ldots$$</li>
        <li><strong>Bounding interval &amp; Corollary 7.10:</strong> Differentiating $f^{(3)}(y) = 2y^{-3}$ gives $f^{(4)}(y) = -6y^{-4}$. On the closed interval <strong>$[0.9, 1]$</strong> between $x = 0.9$ and $a = 1$, $y \ge 0.9 > 0 \implies y^{-4} \le (0.9)^{-4}$, so
        $$|f^{(4)}(y)| = \frac{6}{y^4} \le \frac{6}{(0.9)^4} = \frac{6}{0.6561} = M \qquad \text{for all } y \in [0.9, 1].$$
        By Corollary 7.10 ($n = 3$),
        $$\bigl|\log(0.9) - (-\tfrac{79}{750})\bigr| \le \frac{6 / (0.9)^4}{4!}|0.9 - 1|^4 = \frac{1}{4 \times 0.6561}\times 10^{-4} = \frac{1}{26244} \approx 3.8104 \times 10^{-5} < 3.82 \times 10^{-5}.$$</li>
        <li><strong>Why "$M = 6$" is invalid:</strong> On $[0.9, 1]$, $\frac{6}{y^4}$ is strictly decreasing, so $\frac{6}{1^4} = 6$ is the <strong>minimum</strong> of $|f^{(4)}|$ on $[0.9, 1]$, violating Condition 7.11 for every $y \in [0.9, 1)$! In fact, plugging $M = 6$ into (7.5) gives $\frac{6}{24}\times 10^{-4} = 2.5 \times 10^{-5}$, which is strictly <em>smaller</em> than the actual error $\bigl|\log(0.9) + \frac{79}{750}\bigr| \approx 2.718 \times 10^{-5}$!</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever $x < a$, write the interval in increasing order $[x, a]$ first, and test monotonicity before picking which endpoint supplies $M$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 求值点 $x = 0.9$ 位于中心 $a = 1$ <strong>左侧</strong>，介点落在 $[0.9, 1]$ 内，递减函数 $6y^{-4}$ 在左端点 $y = 0.9$ 而非 $y = 1$ 处取最大值。</p>
      <ol>
        <li><strong>计算精确分数近似值 $T_3(0.9)$：</strong> 由例 7.5 知 $T_3[\log x; 1](x) = (x - 1) - \frac{(x - 1)^2}{2} + \frac{(x - 1)^3}{3}$。代入 $x - 1 = -\frac{1}{10}$（三项全为负号！）：
        $$T_3(0.9) = -\frac{1}{10} - \frac{1}{200} - \frac{1}{3000} = -\frac{300 + 15 + 1}{3000} = -\frac{316}{3000} = -\frac{79}{750} \approx -0.105333\ldots$$</li>
        <li><strong>闭区间声明与拉格朗日上界计算：</strong> 对 $f^{(3)}(y) = 2y^{-3}$ 求导得 $f^{(4)}(y) = -6y^{-4}$。在连接 $0.9$ 与 $1$ 的闭区间 <strong>$[0.9, 1]$</strong> 上，$y \mapsto \frac{6}{y^4}$ 严格递减，故对一切 $y \in [0.9, 1]$ 有：
        $$|f^{(4)}(y)| = \frac{6}{y^4} \le \frac{6}{(0.9)^4} = \frac{6}{0.6561} = M.$$
        代入推论 7.10（$n = 3$）得显式上界：
        $$\bigl|\log(0.9) - (-\tfrac{79}{750})\bigr| \le \frac{6 / (0.9)^4}{4!}|-0.1|^4 = \frac{1}{4 \times 0.6561}\times 10^{-4} = \frac{1}{26244} \approx 3.8104 \times 10^{-5} < 3.82 \times 10^{-5}.$$</li>
        <li><strong>剖析错取“$M = 6$”的危害：</strong> 在 $[0.9, 1]$ 上 $y = 1$ 处取得的是 $|f^{(4)}(y)|$ 的<strong>最小值</strong> $6$，对一切 $y \in [0.9, 1)$ 都有 $|f^{(4)}(y)| > 6$，直接违反条件 7.11！事实上，若错取 $M = 6$ 会算出假上界 $\frac{6}{24}\times 10^{-4} = 2.5 \times 10^{-5}$，它甚至<strong>小于真实误差</strong> $\bigl|\log(0.9) + \frac{79}{750}\bigr| \approx 2.718 \times 10^{-5}$，完全丧失误差保证效力！</li>
      </ol>
      <p><strong>方法总结：</strong> 对比习题 7.15(3)（在 $[1, 1.04]$ 上左端点为 $1$）与本题（在 $[0.9, 1]$ 上左端点为 $0.9$）可见：负幂次函数永远在正区间<strong>最靠近 $0$ 的左端点</strong>取最大值，绝不可死记“代 $y = a$”。</p>`
    },
    {
      id: "mfc-ch7-q6",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice · Cor. 7.10 & Ex. 7.14 Selecting Degree n for Target Tolerance",
      sourceTagZh: "强化改编题 · 推论 7.10 与例 7.14 按目标精度反求阶数 n 及偶对称红利",
      questionEn: String.raw`<p>We wish to approximate $\cos(0.5)$ using a Maclaurin polynomial $T_n[\cos x; 0](0.5)$ with a guaranteed error strictly less than $10^{-4}$.</p>
      <ol>
        <li>Using the global bound $\bigl|\cos^{(n+1)}(y)\bigr| \le 1$ ($M = 1$) in Corollary 7.10, find the smallest $n \in \mathbb{N}$ for which the Lagrange error bound guarantees $\bigl|\cos(0.5) - T_n[\cos x; 0](0.5)\bigr| < 10^{-4}$.</li>
        <li>Compute this approximation as an exact simplified fraction, and explain why the polynomial has only three nonzero terms even though $n = 4$ did not suffice in Part 1.</li>
      </ol>`,
      questionZh: String.raw`<p>希望用麦克劳林多项式 $T_n[\cos x; 0](0.5)$ 近似计算 $\cos(0.5)$，并保证绝对误差严格小于 $10^{-4}$。</p>
      <ol>
        <li>在推论 7.10 中使用全局界 $\bigl|\cos^{(n+1)}(y)\bigr| \le 1$（取 $M = 1$），求使拉格朗日误差上界满足 $\bigl|\cos(0.5) - T_n[\cos x; 0](0.5)\bigr| < 10^{-4}$ 的最小自然数 $n \in \mathbb{N}$。</li>
        <li>将该近似值计算为最简分数，并解释为什么第 1 问中 $n = 4$ 的误差界不够小，而最终实际需要计算的却仍然只有三个非零项。</li>
      </ol>`,
      hintEn: String.raw`Substitute $M = 1$ and $|x - 0| = \frac{1}{2}$ into Corollary 7.10 and test $n = 3, 4, 5, \dots$ until the bound drops strictly below $10^{-4}$; for Part 2, compare the coefficients of $T_n[\cos x; 0]$ and $T_{n-1}[\cos x; 0]$.`,
      hintZh: String.raw`将 $M = 1$ 与 $|x - 0| = \frac{1}{2}$ 代入推论 7.10，依次试算 $n = 3, 4, 5, \dots$ 直至误差上界严格小于 $10^{-4}$；第 2 问比较 $T_n[\cos x; 0]$ 与 $T_{n-1}[\cos x; 0]$ 的各项导数系数。`,
      answerShortEn: String.raw`(1) $n = 5$ (bound $\frac{1}{46080} \approx 2.17 \times 10^{-5} < 10^{-4}$); (2) $\frac{337}{384} \approx 0.877604$ ($T_5 = T_4$ since $\cos^{(5)}(0) = 0$).`,
      answerShortZh: String.raw`(1) 最小阶数 $n = 5$（上界 $\frac{1}{46080} \approx 2.17 \times 10^{-5} < 10^{-4}$）；(2) $\frac{337}{384} \approx 0.877604$（因 $\cos^{(5)}(0) = 0$ 故 $T_5 = T_4$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Solve $2^{n+1}(n + 1)! > 10000$ for the smallest integer $n$, then exploit the even symmetry of $\cos x$ ($\cos^{(5)}(0) = 0$) when evaluating $T_5(0.5)$.</p>
      <ol>
        <li><strong>Testing $n$ in Corollary 7.10:</strong> On $[0, 0.5]$, every derivative of $\cos y$ is $\pm\sin y$ or $\pm\cos y$, bounded in modulus by $M = 1$. Thus $|R_n[\cos x; 0](0.5)| \le \frac{(1/2)^{n+1}}{(n + 1)!} = \frac{1}{2^{n+1}(n + 1)!}$:
          <ul>
            <li>$n = 3$: $\frac{1}{2^4 \cdot 4!} = \frac{1}{16 \times 24} = \frac{1}{384} \approx 2.60 \times 10^{-3} > 10^{-4}$;</li>
            <li>$n = 4$: $\frac{1}{2^5 \cdot 5!} = \frac{1}{32 \times 120} = \frac{1}{3840} \approx 2.60 \times 10^{-4} > 10^{-4}$ (not yet $< 10^{-4}$!);</li>
            <li>$n = 5$: $\frac{1}{2^6 \cdot 6!} = \frac{1}{64 \times 720} = \frac{1}{46080} \approx 2.17 \times 10^{-5} < 10^{-4}$.</li>
          </ul>
        Hence the smallest $n$ whose $M = 1$ Lagrange bound certifies error $< 10^{-4}$ is <strong>$n = 5$</strong>.</li>
        <li><strong>Exact rational value &amp; parity explanation:</strong> Because $\cos^{(5)}(0) = -\sin 0 = 0$, we have $T_5[\cos x; 0](x) = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} + 0\cdot x^5 = T_4[\cos x; 0](x)$. At $x = \frac{1}{2}$:
        $$T_5[\cos x; 0](0.5) = 1 - \frac{(1/2)^2}{2} + \frac{(1/2)^4}{24} = 1 - \frac{1}{8} + \frac{1}{384} = \frac{384 - 48 + 1}{384} = \frac{337}{384} \approx 0.877604.$$
        Although $T_4$ and $T_5$ are the exact same three-term polynomial, applying Corollary 7.10 at $n = 4$ could not see that the $x^5$ coefficient was $0$, whereas stepping up to $n = 5$ incorporates that vanishing odd term into the $6!$ denominator!</li>
      </ol>
      <p><strong>Method Summary:</strong> For even functions ($\cos x$) or odd functions ($\sin x$) at $a = 0$, always pair each polynomial with the remainder of the next missing parity order ($R_{2m+1}$ for $T_{2m}[\cos x; 0]$, $R_{2m+2}$ for $T_{2m+1}[\sin x; 0]$).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 将精度不等式转化为分母整数不等式 $2^{n+1}(n + 1)! > 10000$ 逐个试算，再利用 $\cos^{(5)}(0) = 0$ 说明 $T_5$ 与 $T_4$ 重合。</p>
      <ol>
        <li><strong>在闭区间 $[0, 0.5]$ 上逐阶试算误差上界：</strong> 因 $\cos y$ 的任意阶导数均为 $\pm\sin y$ 或 $\pm\cos y$，取 $M = 1$ 得 $|R_n[\cos x; 0](0.5)| \le \frac{1}{2^{n+1}(n + 1)!}$：
          <ul>
            <li>$n = 3$ 时：$\frac{1}{2^4 \times 24} = \frac{1}{384} > 10^{-4}$；</li>
            <li>$n = 4$ 时：$\frac{1}{2^5 \times 120} = \frac{1}{3840} \approx 2.60 \times 10^{-4} > 10^{-4}$（仍未低于 $10^{-4}$！）；</li>
            <li>$n = 5$ 时：$\frac{1}{2^6 \times 720} = \frac{1}{46080} \approx 2.17 \times 10^{-5} < 10^{-4}$。</li>
          </ul>
        因此在 $M = 1$ 下能保证误差小于 $10^{-4}$ 的最小阶数为 <strong>$n = 5$</strong>。</li>
        <li><strong>最简分数计算与三项重合原理解释：</strong> 因奇次导数 $\cos^{(5)}(0) = -\sin 0 = 0$，故 $T_5[\cos x; 0](x) = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} = T_4[\cos x; 0](x)$，仅含三个非零项。代入 $x = \frac{1}{2}$：
        $$T_5[\cos x; 0](0.5) = 1 - \frac{1}{8} + \frac{1}{384} = \frac{384 - 48 + 1}{384} = \frac{337}{384} \approx 0.877604.$$
        虽然 $T_4$ 与 $T_5$ 是同一个三项多项式，但对 $n = 4$ 套用推论 7.10 时未利用“五次项系数为零”这一额外信息；升到 $n = 5$ 则不增加任何计算量而将分母从 $32 \times 5! = 3840$ 放大了 $12$ 倍至 $64 \times 6! = 46080$！</li>
      </ol>
      <p><strong>方法总结：</strong> 凡偶函数在 $0$ 处截断至偶次 $2m$，务必按 $n = 2m + 1$ 估计余项 $R_{2m+1}$；凡奇函数截断至奇次 $2m + 1$，务必按 $n = 2m + 2$ 估计余项 $R_{2m+2}$。</p>`
    },
    {
      id: "mfc-ch7-q7",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice · Def. 7.16 Big-O Product Rule & Quotient Counterexample",
      sourceTagZh: "强化改编题 · 定义 7.16 大 O 乘法法则证明与商法则伪命题反例",
      questionEn: String.raw`<p>Let $p > 0$ and $q > 0$, and consider local behaviour as $h \to 0$:</p>
      <ol>
        <li>Prove directly from Definition 7.16 that if $r(h) = O(h^p)$ and $s(h) = O(h^q)$, then $r(h)s(h) = O(h^{p+q})$.</li>
        <li>Suppose $r(h) = O(h^3)$, $s(h) = O(h^2)$, and $s(h) \neq 0$ for all $0 < |h| < 1$. Does it necessarily follow that $\dfrac{r(h)}{s(h)} = O(h)$ as $h \to 0$? Prove the claim or construct an explicit counterexample.</li>
      </ol>`,
      questionZh: String.raw`<p>设常数 $p > 0,\ q > 0$，考察 $h \to 0$ 时的局部误差行为：</p>
      <ol>
        <li>直接从定义 7.16 出发证明：若 $r(h) = O(h^p)$ 且 $s(h) = O(h^q)$，则乘积满足 $r(h)s(h) = O(h^{p+q})$。</li>
        <li>若 $r(h) = O(h^3)$、$s(h) = O(h^2)$，且在 $0 < |h| < 1$ 上恒有 $s(h) \neq 0$，能否推出当 $h \to 0$ 时必有 $\dfrac{r(h)}{s(h)} = O(h)$？若成立请证明，若不成立请构造一个显式反例。</li>
      </ol>`,
      hintEn: String.raw`For (1), multiply the defining inequalities on $0 < |h| < \min\{\delta_1, \delta_2\}$. For (2), remember $s(h) = O(h^2)$ is only an UPPER bound on $|s(h)|$—what happens if $s(h)$ is a much higher power of $h$ that still belongs to $O(h^2)$ by exponent weakening?`,
      hintZh: String.raw`第 1 问在公共邻域 $0 < |h| < \min\{\delta_1, \delta_2\}$ 上将两条绝对值不等式相乘；第 2 问注意 $s(h) = O(h^2)$ 只给出 $|s(h)|$ 的<strong>上界</strong>而非下界——若由指数弱化取一个衰减比 $h^3$ 更快的高次幂作分母 $s(h)$ 会发生什么？`,
      answerShortEn: String.raw`(1) Holds with $C = C_1 C_2, \delta = \min\{\delta_1, \delta_2\}$; (2) False — counterexample $r(h) = h^3, s(h) = h^4$ gives $r(h)/s(h) = 1/h \notin O(h)$.`,
      answerShortZh: String.raw`(1) 取 $C = C_1 C_2, \delta = \min\{\delta_1, \delta_2\}$ 得证；(2) 不成立 —— 反例 $r(h) = h^3, s(h) = h^4$ 给出 $r(h)/s(h) = 1/h \notin O(h)$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Non-negative inequalities can be multiplied safely, whereas dividing requires a <em>lower</em> bound on the denominator—which an upper-bound class $O(h^2)$ never provides!</p>
      <ol>
        <li><strong>Proof of the Big-$O$ product rule:</strong> By Definition 7.16, there exist $C_1, \delta_1 > 0$ such that $|r(h)| \le C_1|h|^p$ whenever $0 < |h| < \delta_1$, and $C_2, \delta_2 > 0$ such that $|s(h)| \le C_2|h|^q$ whenever $0 < |h| < \delta_2$. Set $\delta = \min\{\delta_1, \delta_2\} > 0$ and $C = C_1 C_2 > 0$ (note $p + q > 0$). For every $h$ with $0 < |h| < \delta$, multiplying the two non-negative inequalities gives
        $$|r(h)s(h)| = |r(h)|\,|s(h)| \le \bigl(C_1|h|^p\bigr)\bigl(C_2|h|^q\bigr) = (C_1 C_2)|h|^{p+q} = C|h|^{p+q}.$$
        Hence $r(h)s(h) = O(h^{p+q})$ as $h \to 0$. $\square$</li>
        <li><strong>Disproof of the quotient claim via explicit counterexample:</strong> The claim is <strong>False</strong>! Define $r(h) = h^3$ and $s(h) = h^4$.
          <ul>
            <li>Clearly $|r(h)| = 1\cdot|h|^3$ on $0 < |h| < 1$, so $r(h) = O(h^3)$.</li>
            <li>For $0 < |h| < 1$, $s(h) = h^4 > 0$ (hence $s(h) \neq 0$) and $|s(h)| = |h|^4 < 1\cdot|h|^2$, so $s(h) = O(h^2)$ as $h \to 0$ with $C_2 = 1, \delta_2 = 1$.</li>
            <li>Yet for $h \neq 0$, $\dfrac{r(h)}{s(h)} = \dfrac{h^3}{h^4} = \dfrac{1}{h}$, and $\left|\frac{1}{h}\right| \to +\infty$ as $h \to 0$, which cannot be bounded by $C|h|$ near $0$!</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> You may multiply any two Big-$O$ bounds ($O(h^p)O(h^q) = O(h^{p+q})$) and divide by an <em>exact</em> power $h^m$ ($\frac{O(h^p)}{h^m} = O(h^{p-m})$ for $p > m$), but you may <strong>never</strong> divide by a general $O(h^m)$ expression!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 两条同向非负上界不等式可以直接相乘，但做除法需要分母的<strong>正下界</strong>——而大 $O$ 只管上界不管下界，允许分母以任意高阶速度趋于零！</p>
      <ol>
        <li><strong>证明大 $O$ 乘法法则：</strong> 由定义 7.16，存在 $C_1, \delta_1 > 0$ 使 $0 < |h| < \delta_1$ 时 $|r(h)| \le C_1|h|^p$；存在 $C_2, \delta_2 > 0$ 使 $0 < |h| < \delta_2$ 时 $|s(h)| \le C_2|h|^q$。令 $\delta = \min\{\delta_1, \delta_2\} > 0$，$C = C_1 C_2 > 0$（且 $p + q > 0$）。对任意满足 $0 < |h| < \delta$ 的 $h$，将两非负不等式相乘得：
        $$|r(h)s(h)| = |r(h)|\,|s(h)| \le (C_1 C_2)|h|^{p+q} = C|h|^{p+q},$$
        故当 $h \to 0$ 时 $r(h)s(h) = O(h^{p+q})$。 $\square$</li>
        <li><strong>构造显式反例证伪商命题：</strong> 结论<strong>不成立</strong>！取 $r(h) = h^3$，$s(h) = h^4$：
          <ul>
            <li>显然 $|r(h)| = 1\cdot|h|^3$，故 $r(h) = O(h^3)$；</li>
            <li>在 $0 < |h| < 1$ 上 $s(h) = h^4 > 0$ 处处非零，且 $|s(h)| = |h|^4 < 1\cdot|h|^2$，由定义 7.16（或指数弱化）知 $s(h) = O(h^2)$；</li>
            <li>然而当 $h \neq 0$ 时 $\dfrac{r(h)}{s(h)} = \dfrac{h^3}{h^4} = \dfrac{1}{h}$，当 $h \to 0$ 时无界发散，绝不可能满足 $\left|\frac{1}{h}\right| \le C|h|$！</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 牢记大 $O$ 乘除边界：$O(h^p)\cdot O(h^q) = O(h^{p+q})$ 恒成立，除以<strong>精确幂次</strong> $h^m$（$p > m$）得 $O(h^{p-m})$ 亦成立，但<strong>严禁除以含 $O(h^m)$ 的分母</strong>！</p>`
    },
    {
      id: "mfc-ch7-q8",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice · Sec. 7.3 Evaluating Indeterminate Limits via Taylor + Big-O",
      sourceTagZh: "强化改编题 · 7.3 节用泰勒展开与大 O 求高阶未定式极限（防提前截断陷阱）",
      questionEn: String.raw`<p>Using Maclaurin expansions with Big-$O$ remainders as $h \to 0$, what is the local expansion of $\sin h - h\cos h$, and what is $\displaystyle\lim_{h\to 0} \frac{\sin h - h\cos h}{h^3}$?</p>
      <ul>
        <li><strong>(A)</strong> $\sin h - h\cos h = \dfrac{1}{3}h^3 + O(h^5)$, and the limit equals $\dfrac{1}{3}$.</li>
        <li><strong>(B)</strong> $\sin h - h\cos h = -\dfrac{2}{3}h^3 + O(h^5)$, and the limit equals $-\dfrac{2}{3}$.</li>
        <li><strong>(C)</strong> $\sin h - h\cos h = -\dfrac{1}{6}h^3 + O(h^4)$ (since $\cos h \to 1$), and the limit equals $-\dfrac{1}{6}$.</li>
        <li><strong>(D)</strong> $\sin h - h\cos h = O(h^5)$, and the limit equals $0$.</li>
      </ul>`,
      questionZh: String.raw`<p>利用带大 $O$ 余项的麦克劳林展开式（$h \to 0$），$\sin h - h\cos h$ 的局部主部与余项阶是什么？由此求得极限 $\displaystyle\lim_{h\to 0} \frac{\sin h - h\cos h}{h^3}$ 等于多少？</p>
      <ul>
        <li><strong>(A)</strong> $\sin h - h\cos h = \dfrac{1}{3}h^3 + O(h^5)$，极限为 $\dfrac{1}{3}$。</li>
        <li><strong>(B)</strong> $\sin h - h\cos h = -\dfrac{2}{3}h^3 + O(h^5)$，极限为 $-\dfrac{2}{3}$。</li>
        <li><strong>(C)</strong> 因 $\cos h \to 1$，故 $\sin h - h\cos h = -\dfrac{1}{6}h^3 + O(h^4)$，极限为 $-\dfrac{1}{6}$。</li>
        <li><strong>(D)</strong> $\sin h - h\cos h = O(h^5)$，极限为 $0$。</li>
      </ul>`,
      hintEn: String.raw`Because the denominator is $h^3$, expand both $\sin h$ and $h\cos h$ strictly beyond order $3$ (using even/odd parity to upgrade each Big-$O$ remainder by one order) before subtracting—do not replace $\cos h$ by its limit $1$ prematurely, and watch the signs when distributing $-h$.`,
      hintZh: String.raw`因分母为 $h^3$，相减前须将 $\sin h$ 与 $h\cos h$ 统一展开至高于 $h^3$ 的阶数（可利用奇偶对称将各自的大 $O$ 余项升一阶），切勿提前将 $\cos h$ 替换为极限 $1$，并留意分配 $-h$ 时的正负号。`,
      answerShortEn: String.raw`(A)`,
      answerShortZh: String.raw`(A)`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Match the expansion order in the numerator to the denominator power $h^3$, never replacing $\cos h$ prematurely by $1$ inside a difference where leading $h$ terms cancel!</p>
      <ol>
        <li><strong>Maclaurin expansions with parity-boosted Big-$O$ remainders:</strong> Since $\sin^{(4)}(0) = 0$ and $\cos^{(3)}(0) = 0$, Equation (7.7) gives
        $$\sin h = h - \frac{h^3}{6} + O(h^5), \qquad \cos h = 1 - \frac{h^2}{2} + O(h^4) \qquad \text{as } h \to 0.$$
        Multiplying the cosine expansion by $h$ gives $h\cos h = h - \frac{h^3}{2} + O(h^5)$.</li>
        <li><strong>Subtracting and dividing by $h^3$:</strong> By Proposition 7.18,
        $$\sin h - h\cos h = \left(h - \frac{h^3}{6} + O(h^5)\right) - \left(h - \frac{h^3}{2} + O(h^5)\right) = \left(-\frac{1}{6} + \frac{1}{2}\right)h^3 + O(h^5) = \frac{1}{3}h^3 + O(h^5).$$
        For $h \neq 0$, dividing by $h^3$ gives $\frac{\sin h - h\cos h}{h^3} = \frac{1}{3} + O(h^2)$. Since $|O(h^2)| \le C|h|^2 \to 0$, the Squeeze Theorem yields $\lim_{h\to 0}\frac{\sin h - h\cos h}{h^3} = \frac{1}{3}$, so <strong>(A)</strong> is correct.</li>
        <li><strong>Why (C) is a classic trap:</strong> Replacing $\cos h$ by $1 + O(h^2)$ gives $h\cos h = h + O(h^3)$, so $\sin h - h\cos h = -\frac{1}{6}h^3 + O(h^3)$—the coarse $O(h^3)$ error swallows the $+\frac{1}{2}h^3$ term!</li>
      </ol>
      <p><strong>Method Summary:</strong> Big-$O$ remainders act as an automatic precision alarm: if your remainder is $O(h^3)$ when dividing by $h^3$, you have not expanded enough terms!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 加减法发生首项抵消时，严禁提前把某一项中的 $\cos h$ 粗暴替换成极限 $1$，而必须将两项统一展开到超过分母阶数 $h^3$ 的同阶精度。</p>
      <ol>
        <li><strong>写出带奇偶升阶余项的麦克劳林展开：</strong> 由 $\sin^{(4)}(0) = 0$ 与 $\cos^{(3)}(0) = 0$ 及式 (7.7)，当 $h \to 0$ 时：
        $$\sin h = h - \frac{h^3}{6} + O(h^5), \qquad \cos h = 1 - \frac{h^2}{2} + O(h^4) \implies h\cos h = h - \frac{h^3}{2} + O(h^5).$$</li>
        <li><strong>逐项相减并除以 $h^3$ 求极限：</strong> 由命题 7.18 合并同类项（注意 $-\bigl(-\frac{1}{2}\bigr) = +\frac{1}{2}$）：
        $$\sin h - h\cos h = \left(-\frac{1}{6} + \frac{1}{2}\right)h^3 + O(h^5) = \frac{1}{3}h^3 + O(h^5).$$
        对 $h \neq 0$ 两边同除以 $h^3$ 得 $\frac{\sin h - h\cos h}{h^3} = \frac{1}{3} + O(h^2)$；因 $|O(h^2)| \le C|h|^2 \to 0$，由夹逼定理立得极限为 $\frac{1}{3}$，故选 <strong>(A)</strong>。</li>
        <li><strong>剖析经典错解 (C)：</strong> 若将 $\cos h$ 只取为 $1 + O(h^2)$，则 $h\cos h = h + O(h^3)$，相减后粗糙的 $O(h^3)$ 余项直接吞没了关键的 $+\frac{1}{2}h^3$ 主部！</li>
      </ol>
      <p><strong>方法总结：</strong> 相比连续三次对 $h\cos h$ 使用乘积法则做洛必达，带大 $O$ 余项的泰勒展开不仅两行出答案，而且大 $O$ 记号能自动检验展开阶数是否足够。</p>`
    },
    {
      id: "mfc-ch7-q9",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice · Thm. 7.9 Proving Sharp Logarithmic Inequalities via Remainder Sign",
      sourceTagZh: "强化改编题 · 定理 7.9 利用拉格朗日余项符号证明严格对数不等式",
      questionEn: String.raw`<ol>
        <li>Use Taylor's Theorem with Lagrange remainder (Theorem 7.9) to prove that for <strong>every</strong> real number $x > 0$,
        $$x - \frac{x^2}{2} < \log(1 + x) < x - \frac{x^2}{2} + \frac{x^3}{3}.$$</li>
        <li>Hence find an explicit rational closed interval $[A, B]$ of width strictly less than $3 \times 10^{-3}$ that is guaranteed to contain $\log(1.2)$.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>利用带拉格朗日余项的泰勒定理（定理 7.9）严格证明：对<strong>一切</strong>正实数 $x > 0$，恒有双侧严格不等式：
        $$x - \frac{x^2}{2} < \log(1 + x) < x - \frac{x^2}{2} + \frac{x^3}{3}.$$</li>
        <li>由此给出一个宽度严格小于 $3 \times 10^{-3}$ 且保证包含真值 $\log(1.2)$ 的显式有理分数闭区间 $[A, B]$。</li>
      </ol>`,
      hintEn: String.raw`Apply Theorem 7.9 to $f(t) = \log(1 + t)$ on $J = (-1, \infty)$ about $a = 0$ with $n = 2$, and bound the exact Lagrange remainder $R_2[f; 0](x)$ from both below and above using $0 < \xi < x$.`,
      hintZh: String.raw`在开区间 $J = (-1, \infty)$ 上对 $f(t) = \log(1 + t)$ 以 $a = 0$ 为中心取 $n = 2$ 应用定理 7.9，利用介点范围 $0 < \xi < x$ 对精确拉格朗日余项 $R_2[f; 0](x)$ 同时作下界与上界估计。`,
      answerShortEn: String.raw`(1) $R_2(x) = \frac{x^3}{3(1+\xi)^3} \in \bigl(0, \frac{x^3}{3}\bigr)$ for $\xi \in (0, x)$; (2) $\log(1.2) \in \left[\frac{9}{50},\ \frac{137}{750}\right]$ (width $\frac{1}{375} \approx 2.67 \times 10^{-3}$).`,
      answerShortZh: String.raw`(1) 由 $\xi \in (0, x)$ 知 $0 < R_2(x) = \frac{x^3}{3(1+\xi)^3} < \frac{x^3}{3}$；(2) $\log(1.2) \in \left[\frac{9}{50},\ \frac{137}{750}\right]$（宽度 $\frac{1}{375} \approx 2.67 \times 10^{-3}$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Instead of discarding the sign of $R_n$ via absolute values, inspect the exact sign and strict bounds of $f^{(3)}(\xi) = \frac{2}{(1 + \xi)^3}$ for $\xi \in (0, x)$ directly inside Theorem 7.9.</p>
      <ol>
        <li><strong>Taylor expansion of $f(t) = \log(1 + t)$ at $a = 0$:</strong> On the open interval $J = (-1, \infty)$, $f$ is infinitely differentiable with $f(0) = 0$, $f'(t) = (1 + t)^{-1} \implies f'(0) = 1$, $f''(t) = -(1 + t)^{-2} \implies f''(0) = -1$, and $f^{(3)}(t) = 2(1 + t)^{-3}$. Thus $T_2[f; 0](x) = x - \frac{x^2}{2}$.</li>
        <li><strong>Two-sided bound on $R_2[f; 0](x)$ for $x > 0$:</strong> Fix any $x > 0$. By Theorem 7.9 ($n = 2$), there exists $\xi$ strictly between $0$ and $x$ (so $0 < \xi < x$) such that
        $$\log(1 + x) - \left(x - \frac{x^2}{2}\right) = R_2[f; 0](x) = \frac{f^{(3)}(\xi)}{3!}x^3 = \frac{2}{6(1 + \xi)^3}x^3 = \frac{x^3}{3(1 + \xi)^3}.$$
        Because $\xi > 0$, we have $(1 + \xi)^3 > 1^3 = 1 > 0$, which implies $0 < \frac{1}{(1 + \xi)^3} < 1$. Multiplying through by $\frac{x^3}{3} > 0$ gives
        $$0 < \frac{x^3}{3(1 + \xi)^3} < \frac{x^3}{3} \implies x - \frac{x^2}{2} < \log(1 + x) < x - \frac{x^2}{2} + \frac{x^3}{3}. \quad \square$$
        <em>(Equivalently, the upper bound also follows from $n = 3$, since $R_3(x) = -\frac{x^4}{4(1+\xi_2)^4} < 0$ for $\xi_2 \in (0, x)$.)</em></li>
        <li><strong>Rational enclosure for $\log(1.2)$ ($x = 0.2 = \frac{1}{5}$):</strong> Setting $x = \frac{1}{5} > 0$ gives $A = \frac{1}{5} - \frac{1}{50} = \frac{9}{50} = 0.18$ and $B = \frac{9}{50} + \frac{1}{375} = \frac{135 + 2}{750} = \frac{137}{750} \approx 0.182667$, so $\log(1.2) \in \left[\frac{9}{50},\ \frac{137}{750}\right]$ with width $B - A = \frac{1}{375} \approx 2.67 \times 10^{-3} < 3 \times 10^{-3}$.</li>
      </ol>
      <p><strong>Method Summary:</strong> When $f^{(n+1)}(\xi)$ has a fixed sign on $(a, x)$, Theorem 7.9 immediately tells you whether $T_n(x)$ is a strict underestimate or a strict overestimate of $f(x)$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 不急于取绝对值放缩，而是直接保留定理 7.9 中精确余项 $R_2(x) = \frac{x^3}{3(1 + \xi)^3}$ 的正负号，利用严格介点性质 $\xi > 0 \implies 0 < (1 + \xi)^{-3} < 1$ 一石二鸟证出双侧严格不等式。</p>
      <ol>
        <li><strong>计算 $f(t) = \log(1 + t)$ 在 $a = 0$ 处的导数与 $T_2$：</strong> 在开区间 $J = (-1, \infty)$ 上 $f$ 各阶连续可导，$f(0) = 0$，$f'(t) = (1 + t)^{-1} \implies f'(0) = 1$，$f''(t) = -(1 + t)^{-2} \implies f''(0) = -1$，$f^{(3)}(t) = 2(1 + t)^{-3}$，故 $T_2[f; 0](x) = x - \frac{x^2}{2}$。</li>
        <li><strong>利用 $\xi \in (0, x)$ 夹逼余项 $R_2$：</strong> 任取 $x > 0$，由定理 7.9（$n = 2$），存在严格满足 $0 < \xi < x$ 的介点 $\xi$，使得：
        $$\log(1 + x) - \left(x - \frac{x^2}{2}\right) = R_2[f; 0](x) = \frac{2}{3!(1 + \xi)^3}x^3 = \frac{x^3}{3(1 + \xi)^3}.$$
        因 $\xi > 0$，必有 $(1 + \xi)^3 > 1^3 = 1 > 0$，从而 $0 < \frac{1}{(1 + \xi)^3} < 1$。同乘正数 $\frac{x^3}{3} > 0$ 立得 $0 < \log(1 + x) - \left(x - \frac{x^2}{2}\right) < \frac{x^3}{3}$，移项即证双侧严格不等式。 $\square$
        <em>（注：右端严格上界亦可对 $n = 3$ 用定理 7.9 一步得出，因四阶余项 $R_3(x) = -\frac{x^4}{4(1+\xi_2)^4} < 0$。）</em></li>
        <li><strong>导出 $\log(1.2)$ 的有理闭区间：</strong> 取 $x = \frac{1}{5} = 0.2 > 0$，得下端点 $A = \frac{1}{5} - \frac{1}{50} = \frac{9}{50} = 0.18$，上端点 $B = \frac{9}{50} + \frac{1}{375} = \frac{137}{750} \approx 0.182667$，故 $\log(1.2) \in \left[\frac{9}{50},\ \frac{137}{750}\right]$，区间宽度为 $B - A = \frac{1}{375} \approx 2.67 \times 10^{-3} < 3 \times 10^{-3}$。</li>
      </ol>
      <p><strong>方法总结：</strong> 当高阶导数 $f^{(n+1)}$ 在区间上恒正或恒负时，直接考察定理 7.9 的带号余项不仅能给出误差大小，还能精确判定泰勒多项式究竟是严格偏小还是严格偏大。</p>`
    },
    {
      id: "mfc-ch7-q10",
      type: "calc",
      difficulty: "hard",
      sourceTagEn: "2023–24 Past Exam · Question 3(b) [7 marks]",
      sourceTagZh: "2023–24 历年真题 · Question 3(b) [7 分]（变上限积分泰勒展开与拉格朗日余项）",
      questionEn: String.raw`<p>Let $f : \mathbb{R} \to \mathbb{R}$ have infinitely-many derivatives. For each $n \in \mathbb{N}$, the Taylor polynomial for $f$ centered at $x_0 \in \mathbb{R}$ is given by</p>
      $$f(x_0 + t) = \sum_{k=0}^n a_k t^k + r_{n+1}(t)t^{n+1} \quad \forall t \in \mathbb{R}. \tag{A}$$
      <ol style="list-style-type: lower-roman;">
        <li>State $a_k$ for $k = 0, 1, \ldots, n$.</li>
        <li>State $r_{n+1}(t)$ and briefly describe the terms in your answer.</li>
        <li>Using (A), calculate the Taylor polynomial of $f$ centered at $x_0 = 1$, accurate up to order $2$ terms for
        $$f(x) = \int_1^x e^{s^2}\,ds \quad \forall x \in \mathbb{R},$$
        and state a remainder term $r_3(t)t^3$. <code>[7 marks]</code></li>
      </ol>`,
      questionZh: String.raw`<p>设 $f : \mathbb{R} \to \mathbb{R}$ 无穷次可导。对每个 $n \in \mathbb{N}$，$f$ 以 $x_0 \in \mathbb{R}$ 为中心的泰勒展开写为：</p>
      $$f(x_0 + t) = \sum_{k=0}^n a_k t^k + r_{n+1}(t)t^{n+1} \quad \forall t \in \mathbb{R}. \tag{A}$$
      <ol style="list-style-type: lower-roman;">
        <li>写出系数 $a_k\ (k = 0, 1, \ldots, n)$ 的表达式。</li>
        <li>写出 $r_{n+1}(t)$ 的表达式，并简要说明你答案中各符号的含义（特别是求值点的位置）。</li>
        <li>利用式 (A)，对定义在 $\mathbb{R}$ 上的函数
        $$f(x) = \int_1^x e^{s^2}\,ds \quad \forall x \in \mathbb{R},$$
        求其在中心 $x_0 = 1$ 处精确到二阶项的泰勒多项式，并写出余项 $r_3(t)t^3$。<code>[7 分]</code></li>
      </ol>`,
      hintEn: String.raw`Match $x = x_0 + t \iff t = x - x_0$ with Theorem 7.9 (remembering to state where $\xi$ lies in (ii)!). In (iii), do NOT try to find an antiderivative of $e^{s^2}$: evaluate $f(1) = \int_1^1 e^{s^2}\,ds$ directly, and differentiate $f(x)$ via FTC Part I ($\frac{d}{dx}\int_1^x g(s)\,ds = g(x)$ for continuous $g$, Chapter 9 Theorem 9.1)!`,
      hintZh: String.raw`令 $x = x_0 + t$（即 $t = x - x_0$）与定理 7.9 对照，第 (ii) 问务必写明介点 $\xi$ 的所在位置！第 (iii) 问切勿试图硬求初等原函数：直接由定积分上下限相等求 $f(1)$，并用微积分基本定理第一部分（第 9 章定理 9.1：对连续函数 $g$，有 $\frac{d}{dx}\int_1^x g(s)\,ds = g(x)$）逐阶求导！`,
      answerShortEn: String.raw`(i) $a_k = \frac{f^{(k)}(x_0)}{k!}$; (ii) $r_{n+1}(t) = \frac{f^{(n+1)}(\xi)}{(n+1)!}$ with $\xi$ strictly between $x_0$ and $x_0 + t$ ($t \neq 0$); (iii) $e t + e t^2 = e(x-1) + e(x-1)^2$, $r_3(t)t^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}t^3$ ($\xi$ strictly between $1$ and $1 + t$ for $t \neq 0$).`,
      answerShortZh: String.raw`(i) $a_k = \frac{f^{(k)}(x_0)}{k!}$；(ii) $r_{n+1}(t) = \frac{f^{(n+1)}(\xi)}{(n+1)!}$（$t \neq 0$ 时 $\xi$ 严格介于 $x_0$ 与 $x_0 + t$ 之间）；(iii) $e t + e t^2 = e(x-1) + e(x-1)^2$，余项 $r_3(t)t^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}t^3$（$t \neq 0$ 时 $\xi$ 严格介于 $1$ 与 $1 + t$ 之间）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Identify $t = x - x_0$ in Theorem 7.9, specify the strict intermediate location of $\xi$ explicitly, and differentiate the non-elementary Gaussian integral via FTC Part I (Theorem 9.1).</p>
      <ol style="list-style-type: lower-roman;">
        <li><strong>Taylor coefficients:</strong> Setting $x = x_0 + t$ in Definition 7.1 gives
        $$a_k = \frac{f^{(k)}(x_0)}{k!} \qquad \text{for } k = 0, 1, \dots, n,$$
        where $f^{(0)}(x_0) = f(x_0)$ and $0! = 1$.</li>
        <li><strong>Lagrange remainder factor &amp; description:</strong> By Taylor's Theorem with Lagrange remainder (Theorem 7.9), for $t \neq 0$,
        $$r_{n+1}(t) = \frac{f^{(n+1)}(\xi)}{(n + 1)!},$$
        where $f^{(n+1)}$ denotes the $(n + 1)$th derivative of $f$, $(n + 1)!$ is $(n + 1)$ factorial, and <strong>$\xi$ is an intermediate real number lying strictly between $x_0$ and $x_0 + t$</strong> (equivalently $\xi = x_0 + \theta t$ for some $\theta \in (0, 1)$ depending on $t$; when $t = 0$, $r_{n+1}(0)t^{n+1} = 0$, and we may set $r_{n+1}(0) = \frac{f^{(n+1)}(x_0)}{(n+1)!}$).</li>
        <li><strong>Degree-2 polynomial &amp; $r_3(t)t^3$ at $x_0 = 1$:</strong> Here $x_0 = 1$ and $t = x - 1$:
          <ul>
            <li><em>Order $0$:</em> $f(1) = \int_1^1 e^{s^2}\,ds = 0 \implies a_0 = 0$.</li>
            <li><em>Order $1$:</em> Since $s \mapsto e^{s^2}$ is continuous on $\mathbb{R}$, FTC Part I (Chapter 9, Theorem 9.1) gives $f'(x) = e^{x^2}$ for all $x \in \mathbb{R}$, so $f'(1) = e^{1^2} = e \implies a_1 = \frac{e}{1!} = e$.</li>
            <li><em>Order $2$:</em> By the Chain Rule, $f''(x) = 2x e^{x^2}$, so $f''(1) = 2(1)e^1 = 2e \implies a_2 = \frac{2e}{2!} = e$.</li>
            <li><em>Order $3$ (for remainder):</em> By the Product and Chain Rules, $f^{(3)}(x) = 2e^{x^2} + 2x(2x e^{x^2}) = (2 + 4x^2)e^{x^2}$.</li>
          </ul>
          Therefore the degree-2 Taylor polynomial centered at $x_0 = 1$ is
          $$P_2(1 + t) = e\,t + e\,t^2 = e(x - 1) + e(x - 1)^2,$$
          and for $t \neq 0$ the remainder term is
          $$r_3(t)t^3 = \frac{f^{(3)}(\xi)}{3!}t^3 = \frac{(2 + 4\xi^2)e^{\xi^2}}{6}t^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}t^3 \qquad \left(= \frac{(1 + 2\xi^2)e^{\xi^2}}{3}(x - 1)^3\right)$$
          for some $\xi$ strictly between $1$ and $1 + t = x$ (and $0$ when $t = 0$).</li>
      </ol>
      <p><strong>Examiner Feedback Summary:</strong> Official 2023–24 Examiner Comments noted two major mark losses: in (ii) omitting where $\xi$ is evaluated, and in (iii) failing to evaluate $f(1) = 0$ or differentiate $\int_1^x e^{s^2}\,ds$ via FTC Part I (compare Chapter 12, Example 12.1).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 将位移记号 $t = x - x_0$ 与定理 7.9 对齐，在 (ii) 中完整说明介点 $\xi$ 的位置，并在 (iii) 中结合微积分基本定理第一部分（第 9 章定理 9.1）对非初等高斯变上限积分直接求导。</p>
      <ol style="list-style-type: lower-roman;">
        <li><strong>泰勒系数表达式：</strong> 在定义 7.1 中令 $x = x_0 + t$（即 $x - x_0 = t$），得：
        $$a_k = \frac{f^{(k)}(x_0)}{k!}, \qquad k = 0, 1, \dots, n$$
        （其中约定 $f^{(0)}(x_0) = f(x_0)$，$0! = 1$）。</li>
        <li><strong>余项因子 $r_{n+1}(t)$ 与各项说明：</strong> 由带拉格朗日余项的泰勒定理（定理 7.9），当 $t \neq 0$ 时：
        $$r_{n+1}(t) = \frac{f^{(n+1)}(\xi)}{(n + 1)!},$$
        其中 $f^{(n+1)}$ 表示 $f$ 的第 $n + 1$ 阶导数，$(n + 1)!$ 为阶乘，而 <strong>$\xi$ 是严格位于展开中心 $x_0$ 与求值点 $x_0 + t$ 之间的某个实数</strong>（等价地可写为 $\xi = x_0 + \theta t$，其中 $\theta \in (0, 1)$ 依赖于 $t$；当 $t = 0$ 时余项乘积 $r_{n+1}(0)t^{n+1} = 0$，可取 $r_{n+1}(0) = \frac{f^{(n+1)}(x_0)}{(n+1)!}$）。</li>
        <li><strong>在 $x_0 = 1$ 处求二阶泰勒多项式与三次余项（$t = x - 1$）：</strong>
          <ul>
            <li><em>$0$ 阶：</em> 上下限相等给出 $f(1) = \int_1^1 e^{s^2}\,ds = 0 \implies a_0 = 0$；</li>
            <li><em>$1$ 阶：</em> 因被积函数 $s \mapsto e^{s^2}$ 在 $\mathbb{R}$ 上连续，由微积分基本定理第一部分（第 9 章定理 9.1）立得 $f'(x) = e^{x^2}$，故 $f'(1) = e^{1^2} = e \implies a_1 = e$；</li>
            <li><em>$2$ 阶：</em> 由链式法则求导得 $f''(x) = 2x e^{x^2}$，故 $f''(1) = 2e \implies a_2 = \frac{2e}{2!} = e$；</li>
            <li><em>$3$ 阶（供余项使用）：</em> 由乘积与链式法则得 $f^{(3)}(x) = 2e^{x^2} + 4x^2 e^{x^2} = (2 + 4x^2)e^{x^2}$。</li>
          </ul>
          因此 $f$ 在 $x_0 = 1$ 处精确到二阶的泰勒多项式为：
          $$P_2(1 + t) = e\,t + e\,t^2 = e(x - 1) + e(x - 1)^2,$$
          当 $t \neq 0$ 时三次余项为：
          $$r_3(t)t^3 = \frac{f^{(3)}(\xi)}{3!}t^3 = \frac{(2 + 4\xi^2)e^{\xi^2}}{6}t^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}t^3 \qquad \left(\text{即 }\frac{(1 + 2\xi^2)e^{\xi^2}}{3}(x - 1)^3\right),$$
          其中 $\xi$ 严格位于 $1$ 与 $1 + t = x$ 之间（当 $t = 0$ 时该余项为 $0$）。</li>
      </ol>
      <p><strong>考官 Feedback 复盘：</strong> 2023–24 官方评卷反馈指出本题两大失分重灾区：一是第 (ii) 问漏写 $\xi$ 位于 $x_0$ 与 $x_0 + t$ 之间；二是第 (iii) 问被非初等积分 $\int_1^x e^{s^2}\,ds$ 吓住，忘了 $f(1) = 0$ 及 FTC Part I 直接求导——当原函数无法用初等函数写出时，泰勒多项式恰恰是局部计算该积分最锐利的工具！</p>`
    },
    {
      id: "mfc-ch7-q11",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted Practice · Sec. 7.3 Second-Order Central Difference & Richardson Extrapolation",
      sourceTagZh: "强化改编题 · 7.3 节二阶中心差商误差阶推导与五点四阶 Richardson 外推",
      questionEn: String.raw`<p>Let $f$ have six continuous derivatives on an open interval $J$ containing $x$, and for sufficiently small nonzero $h$ define the second-order central difference quotient</p>
      $$\Delta_2(h) := \frac{f(x + h) - 2f(x) + f(x - h)}{h^2}.$$
      <ol>
        <li>Apply Taylor's Theorem about $x$ through degree $5$ to prove that as $h \to 0$,
        $$\Delta_2(h) = f''(x) + \frac{f^{(4)}(x)}{12}h^2 + O(h^4).$$</li>
        <li>Apply Richardson extrapolation to $\Delta_2(h)$ and $\Delta_2(h/2)$ to construct a combination achieving $f''(x) + O(h^4)$, and write this combination explicitly as a single fraction involving values of $f$ at $x,\ x \pm \frac{h}{2},\ x \pm h$.</li>
      </ol>`,
      questionZh: String.raw`<p>设函数 $f$ 在包含点 $x$ 的开区间 $J$ 上具有直至 $6$ 阶连续导数，对充分小的非零步长 $h$ 定义二阶中心差商：</p>
      $$\Delta_2(h) := \frac{f(x + h) - 2f(x) + f(x - h)}{h^2}.$$
      <ol>
        <li>以点 $x$ 为中心对 $f$ 应用泰勒定理展开至 $5$ 阶，严格证明当 $h \to 0$ 时：
        $$\Delta_2(h) = f''(x) + \frac{f^{(4)}(x)}{12}h^2 + O(h^4).$$</li>
        <li>对 $\Delta_2(h)$ 与 $\Delta_2(h/2)$ 应用 Richardson 外推构造精度为 $f''(x) + O(h^4)$ 的高阶近似式，并将其显式整理为仅含 $f$ 在 $x,\ x \pm \frac{h}{2},\ x \pm h$ 五点函数值的单个分式。</li>
      </ol>`,
      hintEn: String.raw`In (1), add the degree-5 Taylor expansions of $f(x + h)$ and $f(x - h)$ (notice ALL odd powers $h, h^3, h^5$ cancel while even powers double!) and apply the division-by-$h$ rule twice to $\frac{O(h^6)}{h^2}$. In (2), note $\Delta_2(h/2)$ has denominator $(h/2)^2 = h^2/4$.`,
      hintZh: String.raw`第 1 问将 $f(x + h)$ 与 $f(x - h)$ 的 $5$ 阶泰勒展开（配 $O(h^6)$ 余项）<strong>相加</strong>再减 $2f(x)$，此时所有奇次项 $h, h^3, h^5$ 全部抵消，再对 $\frac{O(h^6)}{h^2}$ 连续两次应用除 $h$ 降阶法则；第 2 问化简时注意 $\Delta_2(h/2)$ 的分母为 $(h/2)^2 = \frac{h^2}{4}$！`,
      answerShortEn: String.raw`(1) Even-odd cancellation + $\frac{O(h^6)}{h^2} = O(h^4)$; (2) $\frac{4\Delta_2(h/2) - \Delta_2(h)}{3} = \frac{-f(x+h) + 16f(x+h/2) - 30f(x) + 16f(x-h/2) - f(x-h)}{3h^2} = f''(x) + O(h^4)$.`,
      answerShortZh: String.raw`(1) 奇次项对消且 $\frac{O(h^6)}{h^2} = O(h^4)$；(2) $\frac{4\Delta_2(h/2) - \Delta_2(h)}{3} = \frac{-f(x+h) + 16f(x+h/2) - 30f(x) + 16f(x-h/2) - f(x-h)}{3h^2} = f''(x) + O(h^4)$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Adding $f(x + h)$ and $f(x - h)$ cancels every odd power ($h, h^3, h^5$), leaving $O(h^6)$ before division by $h^2$ so the post-division remainder is $O(h^4)$.</p>
      <ol>
        <li><strong>Degree-5 Taylor expansions &amp; odd-power cancellation:</strong> Choose $\delta > 0$ with $[x - \delta, x + \delta] \subset J$. Since $f^{(6)}$ is continuous on $[x - \delta, x + \delta]$, EVT (Remark 7.12) and Corollary 7.10 ($n = 5$) imply $R_5[f; x](x \pm h) = O(h^6)$ as $h \to 0$:
        $$f(x \pm h) = f(x) \pm f'(x)h + \frac{f''(x)}{2}h^2 \pm \frac{f^{(3)}(x)}{6}h^3 + \frac{f^{(4)}(x)}{24}h^4 \pm \frac{f^{(5)}(x)}{120}h^5 + O(h^6).$$
        Adding the two expansions and subtracting $2f(x)$ cancels $2f(x)$ and all odd powers ($h, h^3, h^5$):
        $$f(x + h) - 2f(x) + f(x - h) = 2\cdot\frac{f''(x)}{2}h^2 + 2\cdot\frac{f^{(4)}(x)}{24}h^4 + O(h^6) = f''(x)h^2 + \frac{f^{(4)}(x)}{12}h^4 + O(h^6)$$
        by Proposition 7.18. Dividing by $h^2$ ($h \neq 0$) and applying the division-by-$h$ rule twice ($6 > 1 \implies O(h^5)$, $5 > 1 \implies O(h^4)$) yields
        $$\Delta_2(h) = f''(x) + \frac{f^{(4)}(x)}{12}h^2 + O(h^4). \quad \square$$</li>
        <li><strong>Richardson extrapolation &amp; explicit 5-point stencil:</strong> Replacing $h$ by $h/2$ and applying step-size scaling ($c = \frac{1}{2}$) gives
        $$\Delta_2(h/2) = f''(x) + \frac{f^{(4)}(x)}{12}\left(\frac{h}{2}\right)^2 + O(h^4) = f''(x) + \frac{f^{(4)}(x)}{48}h^2 + O(h^4).$$
        Multiplying by $4$, subtracting $\Delta_2(h)$, and dividing by $3$ cancels the $\frac{f^{(4)}(x)}{12}h^2$ term and gives $\frac{4\Delta_2(h/2) - \Delta_2(h)}{3} = f''(x) + O(h^4)$. Since $\Delta_2(h/2) = \frac{f(x + h/2) - 2f(x) + f(x - h/2)}{(h/2)^2} = \frac{4f(x + h/2) - 8f(x) + 4f(x - h/2)}{h^2}$, substituting into $\frac{4\Delta_2(h/2) - \Delta_2(h)}{3}$ yields
        $$\frac{4\Delta_2(h/2) - \Delta_2(h)}{3} = \frac{-f(x + h) + 16f(x + h/2) - 30f(x) + 16f(x - h/2) - f(x - h)}{3h^2} = f''(x) + O(h^4).$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Notice the duality with Exercise 7.20: $f(x + h) - f(x - h)$ isolates odd derivatives, whereas $f(x + h) + f(x - h)$ isolates even derivatives—and in both cases Richardson extrapolation uses the same weights $\frac{4A(h/2) - A(h)}{3}$ because the leading error is $O(h^2)$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 将 $f(x + h)$ 与 $f(x - h)$ <strong>相加</strong>可一次性抵消所有奇次幂（$h, h^3, h^5$），配合 $f \in C^6$ 提供的 $O(h^6)$ 余项，除以 $h^2$ 后恰好得到二阶主误差项加四阶余项 $O(h^4)$。</p>
      <ol>
        <li><strong>五阶泰勒展开与奇次项对消：</strong> 取 $\delta > 0$ 使 $[x - \delta, x + \delta] \subset J$。由 $f^{(6)}$ 的连续性、最值定理（注记 7.12）及推论 7.10（$n = 5$），当 $h \to 0$ 时 $R_5[f; x](x \pm h) = O(h^6)$：
        $$f(x \pm h) = f(x) \pm f'(x)h + \frac{f''(x)}{2}h^2 \pm \frac{f^{(3)}(x)}{6}h^3 + \frac{f^{(4)}(x)}{24}h^4 \pm \frac{f^{(5)}(x)}{120}h^5 + O(h^6).$$
        两式相加再减去 $2f(x)$，零阶项与全部奇次项正负抵消，偶次项翻倍（由命题 7.18 合并余项）：
        $$f(x + h) - 2f(x) + f(x - h) = f''(x)h^2 + \frac{f^{(4)}(x)}{12}h^4 + O(h^6).$$
        两边同除以 $h^2\ (h \neq 0)$，对余项连续两次调用除 $h$ 降阶法则（$O(h^6) \to O(h^5) \to O(h^4)$），即证：
        $$\Delta_2(h) = f''(x) + \frac{f^{(4)}(x)}{12}h^2 + O(h^4). \quad \square$$</li>
        <li><strong>Richardson 外推与五点显式分式化简：</strong> 将 $h$ 替换为 $h/2$ 并用步长缩放性质（$c = \frac{1}{2}$）得：
        $$\Delta_2(h/2) = f''(x) + \frac{f^{(4)}(x)}{12}\left(\frac{h}{2}\right)^2 + O(h^4) = f''(x) + \frac{f^{(4)}(x)}{48}h^2 + O(h^4).$$
        乘以 $4$ 减去 $\Delta_2(h)$ 再除以 $3$，含 $h^2$ 的主误差项完全抵消，得 $\frac{4\Delta_2(h/2) - \Delta_2(h)}{3} = f''(x) + O(h^4)$。注意到 $\Delta_2(h/2) = \frac{f(x + h/2) - 2f(x) + f(x - h/2)}{h^2 / 4} = \frac{4f(x + h/2) - 8f(x) + 4f(x - h/2)}{h^2}$，代入通分合并系数（$4 \times (-8) - (-2) = -30$）：
        $$\frac{4\Delta_2(h/2) - \Delta_2(h)}{3} = \frac{-f(x + h) + 16f(x + h/2) - 30f(x) + 16f(x - h/2) - f(x - h)}{3h^2} = f''(x) + O(h^4).$$</li>
      </ol>
      <p><strong>方法总结：</strong> 与习题 7.20 对偶记忆——“相减提奇阶导数 $f'$，相加提偶阶导数 $f''$”；只要主误差阶同为 $O(h^2)$，Richardson 外推组合权重就统一为 $\frac{4A(h/2) - A(h)}{3}$（口算验算分子系数和：$-1 + 16 - 30 + 16 - 1 = 0$，常值函数二阶导数为零无误！）。</p>`
    },
    {
      id: "mfc-ch7-q12",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted Challenge · Thm. 7.9 Lagrange Remainder & Irrationality of Euler's Number e",
      sourceTagZh: "拔高综合题 · 定理 7.9 有限阶泰勒余项夹逼与自然常数 e 的无理性证明",
      questionEn: String.raw`<p>Using Taylor's Theorem with Lagrange remainder (Theorem 7.9) applied to $f(x) = e^x$ about $a = 0$ at $x = 1$, together with the elementary inequality $1 < e < 3$:</p>
      <ol>
        <li>Prove that for every $n \in \mathbb{Z}_+$,
        $$0 < e - \sum_{k=0}^n \frac{1}{k!} < \frac{3}{(n + 1)!},$$
        and deduce via the Squeeze Theorem that $\displaystyle\lim_{n\to\infty} T_n[e^x; 0](1) = e$.</li>
        <li>Prove by contradiction that $e$ is irrational ($e \notin \mathbb{Q}$). <em>(Hint: Suppose $e = \frac{p}{q}$ with $p, q \in \mathbb{Z}_+$, choose an integer $n \ge \max\{q, 3\}$, and multiply the inequality in Part 1 by $n!$.)</em></li>
      </ol>`,
      questionZh: String.raw`<p>对指数函数 $f(x) = e^x$ 在中心 $a = 0$、求值点 $x = 1$ 处应用带拉格朗日余项的泰勒定理（定理 7.9），并利用已知初等估计 $1 < e < 3$：</p>
      <ol>
        <li>证明对每一个正整数 $n \in \mathbb{Z}_+$，恒有双侧严格不等式：
        $$0 < e - \sum_{k=0}^n \frac{1}{k!} < \frac{3}{(n + 1)!},$$
        并结合夹逼定理推出序列极限 $\displaystyle\lim_{n\to\infty} T_n[e^x; 0](1) = e$。</li>
        <li>用反证法证明自然常数 $e$ 是无理数（$e \notin \mathbb{Q}$）。<em>（提示：假设 $e = \frac{p}{q}$，其中 $p, q \in \mathbb{Z}_+$，选取整数 $n \ge \max\{q, 3\}$，将第 1 问的不等式两边同乘 $n!$ 观察整数性矛盾。）</em></li>
      </ol>`,
      hintEn: String.raw`In (1), express $e - \sum_{k=0}^n \frac{1}{k!}$ via Theorem 7.9 at $a = 0, x = 1$ and bound the $\xi$-dependent numerator using monotonicity of $e^y$ on $(0, 1)$; in (2), inspect which terms become integers after multiplying by $n!$ when $n \ge \max\{q, 3\}$.`,
      hintZh: String.raw`第 1 问在 $a = 0, x = 1$ 处用定理 7.9 表示差值 $e - \sum_{k=0}^n \frac{1}{k!}$，并利用 $e^y$ 在 $(0, 1)$ 上的单调性夹住含 $\xi$ 的分子；第 2 问分析当 $n \ge \max\{q, 3\}$ 时同乘 $n!$ 后哪些项化为整数、右端上界落在哪个开区间内。`,
      answerShortEn: String.raw`(1) $R_n(1) = \frac{e^\xi}{(n+1)!} \in \bigl(0, \frac{3}{(n+1)!}\bigr) \to 0$; (2) If $e = p/q$, setting $n = \max\{q, 3\}$ forces an integer $N = n!(e - T_n(1))$ into $(0, 1)$, contradiction!`,
      answerShortZh: String.raw`(1) $R_n(1) = \frac{e^\xi}{(n+1)!} \in \bigl(0, \frac{3}{(n+1)!}\bigr) \to 0$；(2) 若 $e = p/q$，取 $n = \max\{q, 3\}$ 导出整数 $N = n!(e - T_n(1)) \in (0, 1)$ 矛盾！`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Finite Taylor polynomials plus Theorem 7.9's strict intermediate inequality $0 < \xi < 1$ trap $n!\bigl(e - T_n(1)\bigr)$ strictly between $0$ and $1$, leaving no room for an integer—all without invoking infinite series!</p>
      <ol>
        <li><strong>Strict remainder enclosure &amp; Squeeze limit:</strong> Fix $n \in \mathbb{Z}_+$. Since $f(x) = e^x$ is smooth on $\mathbb{R}$ with $f^{(k)}(x) = e^x$, $T_n[e^x; 0](1) = \sum_{k=0}^n \frac{1}{k!}$. By Theorem 7.9 at $a = 0, x = 1$, there exists $\xi \in (0, 1)$ strictly between $0$ and $1$ such that
        $$e - \sum_{k=0}^n \frac{1}{k!} = R_n[e^x; 0](1) = \frac{e^\xi}{(n + 1)!}.$$
        Because $\exp$ is strictly increasing on $\mathbb{R}$ and $0 < \xi < 1$, we have $0 < 1 = e^0 < e^\xi < e^1 = e < 3$. Dividing by $(n + 1)! > 0$ gives
        $$0 < e - \sum_{k=0}^n \frac{1}{k!} < \frac{3}{(n + 1)!}.$$
        Since $0 < \frac{3}{(n + 1)!} \le \frac{3}{n + 1} \to 0$ as $n \to \infty$, the Squeeze Theorem (Chapter 2) gives $\lim_{n\to\infty}\bigl(e - T_n[e^x; 0](1)\bigr) = 0$, i.e. $\lim_{n\to\infty} T_n[e^x; 0](1) = e$.</li>
        <li><strong>Irrationality of $e$ by contradiction:</strong> Suppose $e \in \mathbb{Q}$. Since $e > 1 > 0$, we can write $e = \frac{p}{q}$ for some $p, q \in \mathbb{Z}_+$. Choose the fixed positive integer $n = \max\{q, 3\}$, and multiply the strict inequality from Part 1 by $n! > 0$:
        $$0 < n!\left(e - \sum_{k=0}^n \frac{1}{k!}\right) < \frac{3\,n!}{(n + 1)!} = \frac{3}{n + 1}.$$
        Examine the middle number $N := n!\,e - \sum_{k=0}^n \frac{n!}{k!}$:
          <ul>
            <li>Because $n \ge q \ge 1$, $q$ is one of the factors in $n! = 1 \cdot 2 \cdots q \cdots n$, so $n!\,e = \frac{n!}{q}p \in \mathbb{Z}$.</li>
            <li>For every $0 \le k \le n$, $\frac{n!}{k!} = (k + 1)(k + 2)\cdots n \in \mathbb{Z}$ (equals $1$ when $k = n$), so $\sum_{k=0}^n \frac{n!}{k!} \in \mathbb{Z}$.</li>
          </ul>
        Hence $N \in \mathbb{Z}$ is an <strong>integer</strong>! Yet since $n \ge 3$, we have $\frac{3}{n + 1} \le \frac{3}{4} < 1$, forcing $0 < N < 1$. No integer exists strictly between $0$ and $1$—a contradiction! Therefore $e \notin \mathbb{Q}$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> This classic proof links Chapter 1 (irrational numbers &amp; contradiction), Chapter 2 (Squeeze Theorem), and Chapter 7 (Theorem 7.9), demonstrating how powerful a single finite Taylor polynomial with an explicit Lagrange remainder can be.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 无需任何无穷级数知识，仅凭有限阶泰勒定理 7.9 中介点 $\xi \in (0, 1)$ 给出的双侧<strong>严格</strong>不等式，乘以 $n!$ 后即可把假设存在的整数死死夹在开区间 $(0, 1)$ 内导出矛盾！</p>
      <ol>
        <li><strong>余项双侧严格夹逼与极限推导：</strong> 固定任意 $n \in \mathbb{Z}_+$。对 $f(x) = e^x$ 在 $a = 0, x = 1$ 处应用定理 7.9，存在严格满足 $0 < \xi < 1$ 的介点 $\xi$，使得：
        $$e - \sum_{k=0}^n \frac{1}{k!} = R_n[e^x; 0](1) = \frac{e^\xi}{(n + 1)!}.$$
        由指数函数的严格递增性及 $0 < \xi < 1$，有 $0 < 1 = e^0 < e^\xi < e^1 = e < 3$；同除以 $(n + 1)! > 0$ 立得：
        $$0 < e - \sum_{k=0}^n \frac{1}{k!} < \frac{3}{(n + 1)!}.$$
        又因 $0 < \frac{3}{(n + 1)!} \le \frac{3}{n + 1} \to 0\ (n \to \infty)$，由第 2 章序列夹逼定理得 $\lim_{n\to\infty}\bigl(e - T_n[e^x; 0](1)\bigr) = 0$，即 $\lim_{n\to\infty} T_n[e^x; 0](1) = e$。</li>
        <li><strong>反证法证 $e \notin \mathbb{Q}$：</strong> 假设 $e \in \mathbb{Q}$。因 $e > 1 > 0$，可写为 $e = \frac{p}{q}$（其中 $p, q \in \mathbb{Z}_+$）。取固定正整数 $n = \max\{q, 3\}$，将第 1 问的严格不等式两边同乘 $n! > 0$：
        $$0 < n!\left(e - \sum_{k=0}^n \frac{1}{k!}\right) < \frac{3\,n!}{(n + 1)!} = \frac{3}{n + 1}.$$
        考察中间量 $N := n!\,e - \sum_{k=0}^n \frac{n!}{k!}$ 的整数性：
          <ul>
            <li>因 $n \ge q \ge 1$，正整数 $q$ 是阶乘 $n! = 1\cdot 2\cdots q\cdots n$ 的一个因子，故 $n!\,e = \frac{n!}{q}p \in \mathbb{Z}$；</li>
            <li>对每个 $0 \le k \le n$，约分后 $\frac{n!}{k!}$ 均为整数（当 $k < n$ 时为连乘积 $(k+1)\cdots n$，当 $k = n$ 时为 $1$），故有限和 $\sum_{k=0}^n \frac{n!}{k!} \in \mathbb{Z}$。</li>
          </ul>
        两整数之差 $N \in \mathbb{Z}$ 必为<strong>整数</strong>！然而由 $n \ge 3$ 知右端 $\frac{3}{n + 1} \le \frac{3}{4} < 1$，从而导出 $0 < N < 1$。开区间 $(0, 1)$ 内不存在任何整数，矛盾！故 $e$ 必为无理数。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 本题串联了第 1 章（有理数整除与反证法）、第 2 章（夹逼定理）与第 7 章（拉格朗日余项定理 7.9），充分展示了有限阶泰勒逼近配精确余项的深刻理论威力。</p>`
    }
  ]
};

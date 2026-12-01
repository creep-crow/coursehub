/* Course: mfc | ch12_integration_topics.js — Week 4 (Sections 12.1–12.3, Lecture Notes pp. 129–135 / PDF pp. 135–141 & Week 4 Seminar 2 Slide 4) */
CourseHub.data("mfc").ch12 = {
  id: "ch12",
  number: "Chapter 12 · Week 4",
  titleEn: "Other Topics in Integration",
  titleZh: "第 12 章：可积性与初等原函数辨析、积分策略组合与全书大贯通",
  subtitleEn: "Integrability vs. existence of antiderivatives vs. elementary closed-form expressions (Gaussian accumulation function G(x)), finite Riemann sums with telescoping and Darboux error bounds, the five-step method-selection workflow and multi-technique chaining, course-wide logical synthesis across Chapters 1–12, and the Integral Cesàro Mean & Riemann–Lebesgue Lemma.",
  subtitleZh: "黎曼可积性、原函数存在性与初等表达式的三维辨析（高斯累积函数 G(x)）、有限黎曼和逼近与伸缩/达布夹逼收敛定理、积分五步检查规程与多技术串联、全书第 1–12 章核心标尺纵横贯通，以及积分型 Cesàro 平均定理与黎曼–勒贝格引理。",
  examWeight: "综合收官重点 · Official Week 4 Seminar 2 (Slide 4) 收官研讨 · 黎曼和求数列极限、非初等变限积分与综合分析证明高频载体",
  keyTakeaways: [
    {
      en: String.raw`Keep three questions strictly separate (Sec. 12.1, p. 129): (1) Does $\int_a^b f(x)\,dx$ exist? (2) Does $f$ have an antiderivative $F' = f$? (3) Can $F$ be written as an elementary expression? Continuity on $[a, b]$ guarantees YES to (1) and (2) (by Thm. 8.8 and FTC Part I), NOT (3): $e^{-x^2}$ has no elementary primitive, yet $G(x) = \int_0^x e^{-t^2}\,dt$ is an exact differentiable antiderivative on $\mathbb{R}$.`,
      zh: String.raw`严格区分三个独立问题（12.1 节，讲义 p. 129）：(1) 定积分 $\int_a^b f(x)\,dx$ 是否存在？(2) 是否存在原函数 $F' = f$？(3) 原函数能否写成初等表达式？闭区间连续同时保证 (1) 与 (2) 成立（定理 8.8 与 FTC I），但绝不保证 (3)：高斯函数 $e^{-x^2}$ 无初等原函数，但 $G(x) = \int_0^x e^{-t^2}\,dt$ 是全实轴上精确可导的原函数。`
    },
    {
      en: String.raw`For a decreasing function like $f(x) = e^{-x^2}$ on $[0, 1]$, the right-endpoint Riemann sum $S_n = \frac{1}{n}\sum_{i=1}^n e^{-(i/n)^2}$ equals $L(f, P_n)$ with telescoping Darboux gap $U(f, P_n) - L(f, P_n) = \frac{1 - e^{-1}}{n} \to 0$ (Ex. 12.2). More generally, if $f \in C([a, b])$, then $\lim_{n\to\infty}\frac{b-a}{n}\sum_{k=1}^n f\!\left(a + k\frac{b-a}{n}\right) = \int_a^b f(x)\,dx$ (2018–19 Q11a, 2019–20 Q11c, 2024–25 Q4d).`,
      zh: String.raw`对 $[0, 1]$ 上的递减函数 $f(x) = e^{-x^2}$，右端点黎曼和 $S_n = \frac{1}{n}\sum_{i=1}^n e^{-(i/n)^2}$ 恰好等于下达布和 $L(f, P_n)$，且上下和之差首尾相消为 $\frac{1 - e^{-1}}{n} \to 0$（例 12.2）。推广到一般连续函数 $f \in C([a, b])$，恒有 $\lim_{n\to\infty}\frac{b-a}{n}\sum_{k=1}^n f\!\left(a + k\frac{b-a}{n}\right) = \int_a^b f(x)\,dx$（对应 2018–19 Q11a、2019–20 Q11c、2024–25 Q4d 真题）。`
    },
    {
      en: String.raw`Follow Figure 12.1's five-step routine before computing any unlabelled integral (Sec. 12.2, p. 131): state domain & problem type $\to$ check existence/convergence $\to$ simplify & inspect parity $\to$ choose/chain methods (e.g. substitution $u = 1 + x^2$ followed by parts in Ex. 12.4) $\to$ verify by differentiation before handling bounds or improper limits.`,
      zh: String.raw`面对未标明方法的综合积分题，严格执行图 12.1 五步检查规程（12.2 节，讲义 p. 131）：指明定义域与积分类型 $\to$ 核查存在性或反常收敛性 $\to$ 化简并审视奇偶对称性 $\to$ 选定并串联方法（如例 12.4 先换元 $u = 1 + x^2$ 再分部积分）$\to$ 先求导验算原函数，再代入新上下限或反常极限。`
    },
    {
      en: String.raw`Master the three-way benchmark contrast (Sec. 12.3, p. 134): $1_{\mathbb{Q}}$ on $[0, 1]$ is bounded yet NOT Riemann integrable; $e^{-x^2}$ on $[0, 1]$ is Riemann integrable with an exact FTC primitive $G(x)$ yet NO elementary formula; $\frac{1}{x - 1}$ on $[0, 2]$ has an elementary primitive $\log|x - 1|$ on each side of $1$ yet its improper integral across $x = 1$ DIVERGES.`,
      zh: String.raw`吃透全书三维基准对比（12.3 节，讲义 p. 134）：$[0, 1]$ 上的 $1_{\mathbb{Q}}$ 有界但不可黎曼积分；$[0, 1]$ 上的 $e^{-x^2}$ 可积且有精确原函数 $G(x)$ 但无初等解析式；$[0, 2]$ 上的 $\frac{1}{x - 1}$ 在 $1$ 两侧各自有初等原函数 $\log|x - 1|$，但跨越内部极点 $x = 1$ 的反常积分发散。`
    },
    {
      en: String.raw`Two flagship synthesis theorems link Chapters 3 and 8 on past exams: (1) Integral Cesàro Mean (2018–19 Q12b): if $f \in \mathcal{R}([0, b])$ for all $b > 0$ and $\lim_{x\to\infty} f(x) = a$, splitting $[0, x] = [0, A] \cup [A, x]$ proves $\lim_{x\to\infty}\frac{1}{x}\int_0^x f(t)\,dt = a$; (2) Riemann–Lebesgue Lemma (2019–20 Q12b): if $f \in \mathcal{R}([a, b])$, approximating $f$ via Darboux oscillations proves $\lim_{n\to\infty}\int_a^b f(x)\sin(nx)\,dx = 0$.`,
      zh: String.raw`掌握沟通第 3 章与第 8 章的两大历年压轴定理：(1) 积分型 Cesàro 平均定理（2018–19 Q12b）：若 $f$ 在任意 $[0, b]$ 上可积且 $\lim_{x\to\infty} f(x) = a$，按阈值拆分区间 $[0, A] \cup [A, x]$ 可证 $\lim_{x\to\infty}\frac{1}{x}\int_0^x f(t)\,dt = a$；(2) 黎曼–勒贝格引理（2019–20 Q12b）：若 $f \in \mathcal{R}([a, b])$，用达布振幅阶梯逼近可证 $\lim_{n\to\infty}\int_a^b f(x)\sin(nx)\,dx = 0$。`
    }
  ],
  sections: [
    {
      id: "12.1",
      titleEn: "12.1 Existence, Elementary Expressions & Finite Riemann Sums",
      titleZh: "12.1 积分存在性、初等原函数与有限黎曼和逼近",
      intuition: {
        en: String.raw`<p>Suppose you encounter $\int_0^1 e^{-x^2}\,dx$ right after finishing Chapters 10 and 11. Every algebraic trick stalls: there is no $2x$ factor outside $e^{-x^2}$ to drive a substitution $u = -x^2$, and integration by parts with $v'(x) = 1$ turns $\int e^{-x^2}\,dx$ into $x e^{-x^2} + 2\int x^2 e^{-x^2}\,dx$, making the power strictly worse. Before reading further, test your intuition: does our inability to write a closed-form formula in terms of polynomials, $\exp$, $\log$, and trig functions mean that the area under the smooth bell curve $y = e^{-x^2}$ on $[0, 1]$ fails to exist, or that $e^{-x^2}$ has no antiderivative?</p>
        <p>The answer to both worries is an emphatic <em>no</em>, and seeing why requires separating geometric existence from algebraic vocabulary. Just as $\sqrt{2}$ is a genuine real number even though it cannot be written in the restricted vocabulary of fractions $p/q$, the number $\int_0^1 e^{-x^2}\,dx$ and the smooth curve $G(x) = \int_0^x e^{-t^2}\,dt$ exist as exact mathematical objects—they simply lie outside the finite dictionary of <strong>elementary expressions</strong>, and we can approximate their values to any desired precision via Riemann sums.</p>`,
        zh: String.raw`<p>学完第 10–11 章的换元、分部与部分分式后，不妨试着挑战一个看似极简的定积分：$\int_0^1 e^{-x^2}\,dx$。你会发现所有熟练套路同时失灵：指数外缺少凑微分必需的 $2x$ 因子，而强行令 $v'(x) = 1$ 做分部积分只会得到 $x e^{-x^2} + 2\int x^2 e^{-x^2}\,dx$，次数越积越高。继续往下读之前先预测一下：写不出由多项式、指数、对数与三角函数拼成的原函数公式，是否意味着光滑钟形曲线 $y = e^{-x^2}$ 在 $[0, 1]$ 下方的面积不存在，或者它根本没有原函数？</p>
        <p>两个问题的答案都是坚决的“否”——破除迷思的关键在于把“数学对象的客观存在”与“初等词汇表的表达能力”彻底解耦。正如无理数 $\sqrt{2}$ 无法写成整数之比 $p/q$ 却依然是实轴上精确存在的点一样，定积分 $\int_0^1 e^{-x^2}\,dx$ 与累积函数 $G(x) = \int_0^x e^{-t^2}\,dt$ 都是精确存在的数学对象；它们只是超出了<strong>初等表达式（elementary expressions）</strong>这张有限词典的覆盖范围，而我们依然能借助有限黎曼和与达布误差界逼近其精确值。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Three Distinct Questions & Example 12.1 — The Gaussian Integral (Lecture Notes pp. 129–130)",
          labelZh: "定积分三问辨析与例 12.1 —— 高斯积分及精确累积原函数（讲义 pp. 129–130）",
          contentEn: String.raw`<p>Lecture Notes Section 12.1 (p. 129 / PDF p. 135) opens by untangling three questions that must never be conflated when facing an integral on an interval:</p>
          <ol>
            <li><strong>Existence of the definite integral:</strong> Does $\int_a^b f(x)\,dx$ exist as a real number (i.e. is $f \in \mathcal{R}([a, b])$ in Chapter 8, or does the defining improper limit converge in Chapter 9)?</li>
            <li><strong>Existence of an antiderivative:</strong> Does $f$ possess a differentiable primitive $F$ satisfying $F'(x) = f(x)$ on the relevant interval (Chapters 9–10)?</li>
            <li><strong>Elementary expressibility:</strong> Can such an antiderivative be written as an <strong>elementary expression</strong> (初等表达式)—informally, a finite combination and composition of algebraic, exponential, logarithmic, and trigonometric functions and their standard inverses on domains where defined? <em>(Hyperbolic functions add no new class because $\sinh, \cosh, \tanh$ are built directly from $e^x$ and $e^{-x}$.)</em></li>
          </ol>
          <p>For any continuous function $f$ on a closed bounded interval $[a, b]$, Theorem 8.8 answers Question (1) affirmatively and FTC Part I (Theorem 9.1) answers Question (2) affirmatively—yet neither says anything about Question (3). In <strong>Example 12.1 (Gaussian example, pp. 129–130)</strong>, the lecture notes state without proof the classical theorem that $x \mapsto e^{-x^2}$ has <em>no elementary antiderivative</em>; nevertheless, because $t \mapsto e^{-t^2}$ is continuous on $\mathbb{R}$, defining</p>
          $$G(x) := \int_0^x e^{-t^2}\,dt, \qquad x \in \mathbb{R}$$
          <p>(using the orientation convention $\int_0^x = -\int_x^0$ for $x < 0$) constructs an exact, everywhere-differentiable antiderivative satisfying $G'(x) = e^{-x^2}$ for all $x \in \mathbb{R}$, and $\int_0^1 e^{-x^2}\,dx = G(1)$ exists as a well-defined real number ($\approx 0.746824$).</p>`,
          contentZh: String.raw`<p>讲义第 12.1 节开篇（p. 129 / PDF p. 135）将积分问题拆解为三个层次分明、绝不可混为一谈的核心追问：</p>
          <ol>
            <li><strong>定积分是否存在：</strong> $\int_a^b f(x)\,dx$ 是否作为确定的实数存在（即正常情形下是否满足第 8 章 $f \in \mathcal{R}([a, b])$，或反常情形下第 9 章定义极限是否收敛）？</li>
            <li><strong>原函数是否存在：</strong> 在所考察的区间上，是否存在可导函数 $F$ 满足 $F'(x) = f(x)$（第 9–10 章）？</li>
            <li><strong>原函数能否写成初等形式：</strong> 该原函数能否表为<strong>初等表达式（elementary expression）</strong>——即在有定义的区域上，由代数函数、指数函数、对数函数、三角函数及其标准反函数经有限次四则运算与复合而成的式子？<em>（双曲函数 $\sinh, \cosh, \tanh$ 本身由 $e^x$ 与 $e^{-x}$ 构造，故不会扩充新的函数类。）</em></li>
          </ol>
          <p>只要函数 $f$ 在有界闭区间 $[a, b]$ 上连续，定理 8.8 就对问题 (1) 给出肯定回答，微积分基本定理第一部分（定理 9.1）也对问题 (2) 给出肯定回答——但连续性对问题 (3) 不做任何承诺。在<strong>例 12.1（高斯函数实例，讲义 pp. 129–130）</strong>中，讲义作为已知事实（不要求证明）指出 $x \mapsto e^{-x^2}$ <em>不存在初等原函数</em>；然而由于 $t \mapsto e^{-t^2}$ 在 $\mathbb{R}$ 上处处连续，令</p>
          $$G(x) := \int_0^x e^{-t^2}\,dt, \qquad x \in \mathbb{R}$$
          <p>（当 $x < 0$ 时采用定向约定 $\int_0^x = -\int_x^0$），就给出了全实轴 $\mathbb{R}$ 上精确可导的原函数，处处满足 $G'(x) = e^{-x^2}$，且定积分 $\int_0^1 e^{-x^2}\,dx = G(1)$ 作为确定实数精确存在（约为 $0.746824$）。</p>`,
          noteEn: String.raw`<p><strong>Why This Distinction Matters &amp; Classic Student Traps:</strong> Separating Questions (1)–(3) prevents two opposite errors: claiming $\int_0^1 e^{-x^2}\,dx$ "does not exist" merely because substitution fails, or inventing the bogus formula $\int e^{-x^2}\,dx = \frac{e^{-x^2}}{-2x} + C$ by treating $-2x$ like a constant—differentiating $\frac{e^{-x^2}}{-2x}$ on $x \neq 0$ via the Quotient Rule actually gives $e^{-x^2} + \frac{e^{-x^2}}{2x^2} \neq e^{-x^2}$! Also check dummy variables: $G'(x)$ equals $e^{-x^2}$ (in $x$), never $e^{-t^2}$.</p>
          <p><strong>Official Week 4 Seminar 2 (Slide 4/4 — Reserve Discussion, Ex. 12.3):</strong> Exercise 12.3 is designated as Slide 4's <em>Reserve discussion</em> on existence and elementary form—keep three properties strictly separate: existence of the definite integral ($\int_0^1 e^{-x^2}\,dx$ exists by continuity, unlike $1_{\mathbb{Q}}$), existence of an antiderivative ($G(x) = \int_0^x e^{-t^2}\,dt$ via FTC Part I), and availability of an elementary closed form.</p>`,
          noteZh: String.raw`<p><strong>为什么要做这三重区分 &amp; 两大高频错解警示：</strong> 厘清三问首先排除了“积不出初等式 $\implies$ 定积分不存在或原函数不存在”的误判；其次杜绝了把变量 $-2x$ 当常数硬凑出伪公式 $\int e^{-x^2}\,dx = \frac{e^{-x^2}}{-2x} + C$——在 $x \neq 0$ 上用商法则求导验算可得 $\left(\frac{e^{-x^2}}{-2x}\right)' = e^{-x^2} + \frac{e^{-x^2}}{2x^2} \neq e^{-x^2}$！此外写 $G'(x) = e^{-x^2}$ 时切勿把自变量 $x$ 误写成积分哑变量 $t$。</p>
          <p><strong>官方 Week 4 Seminar 2（第 4/4 页 —— Reserve 备选讨论，习题 12.3）：</strong> 习题 12.3 被列为第 4 页关于“存在性与初等形式”的 <em>Reserve discussion</em>——核心目标是将定积分存在性（$e^{-x^2}$ 连续故可积，对照 $1_{\mathbb{Q}}$ 不可积）、原函数存在性（FTC I 给出 $G(x) = \int_0^x e^{-t^2}\,dt$）与初等解析式可写性三者严格区分。</p>`,
          proofEn: String.raw`<p><strong>Verification that $G(x) = \int_0^x e^{-t^2}\,dt$ Satisfies $G'(x) = e^{-x^2}$ on All of $\mathbb{R}$ (with Variable-Bounds Extension):</strong></p>
          <ol>
            <li><strong>Enclosing any real point inside a finite open interval:</strong> Fix an arbitrary real number $x_0 \in \mathbb{R}$ (whether $x_0 > 0$, $x_0 = 0$, or $x_0 < 0$) and choose $R := |x_0| + 1 > 0$, so both $0$ and $x_0$ lie strictly inside the open interval $(-R, R) \subset [-R, R]$.</li>
            <li><strong>Rewriting $G(x)$ from base point $-R$ via oriented additivity:</strong> Because $f(t) = e^{-t^2}$ is continuous on $[-R, R]$, it is Riemann integrable on $[-R, R]$ (Theorem 8.8). For every $x \in (-R, R)$, interval additivity and the orientation conventions (Theorem 8.13 &amp; Eq. 8.3) give
            $$\int_{-R}^x e^{-t^2}\,dt = \int_{-R}^0 e^{-t^2}\,dt + \int_0^x e^{-t^2}\,dt \implies G(x) = \int_{-R}^x e^{-t^2}\,dt - \int_{-R}^0 e^{-t^2}\,dt.$$
            Notice that $\int_{-R}^0 e^{-t^2}\,dt$ is a fixed constant independent of $x$.</li>
            <li><strong>Applying FTC Part I at the interior point $x_0 \in (-R, R)$:</strong> Define $F_R(x) := \int_{-R}^x e^{-t^2}\,dt$ on $[-R, R]$. By FTC Part I (Theorem 9.1), $F_R$ is differentiable on $(-R, R)$ with $F_R'(x) = e^{-x^2}$. Since $G(x) = F_R(x) - \text{const}$ on $(-R, R)$ and $x_0 \in (-R, R)$, differentiating at $x_0$ gives $G'(x_0) = F_R'(x_0) - 0 = e^{-x_0^2}$. Because $x_0 \in \mathbb{R}$ was arbitrary, $G'(x) = e^{-x^2}$ holds for every $x \in \mathbb{R}$.</li>
            <li><strong>Chain-Rule corollary for variable bounds:</strong> For any differentiable functions $\alpha, \beta : I \to \mathbb{R}$, oriented additivity gives $\int_{\alpha(x)}^{\beta(x)} e^{-t^2}\,dt = G(\beta(x)) - G(\alpha(x))$. Differentiating via the Chain Rule (Theorem 4.21) yields
            $$\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} e^{-t^2}\,dt = G'\bigl(\beta(x)\bigr)\beta'(x) - G'\bigl(\alpha(x)\bigr)\alpha'(x) = e^{-\beta(x)^2}\beta'(x) - e^{-\alpha(x)^2}\alpha'(x). \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>严格验证 $G(x) = \int_0^x e^{-t^2}\,dt$ 在全实轴 $\mathbb{R}$ 上处处满足 $G'(x) = e^{-x^2}$（含负半轴、零点与复合变限推广）：</strong></p>
          <ol>
            <li><strong>用有限开区间包住任意待验点（兼顾 $x_0 < 0, x_0 = 0, x_0 > 0$）：</strong> 任取实数 $x_0 \in \mathbb{R}$，令 $R := |x_0| + 1 > 0$，则原点 $0$ 与待验点 $x_0$ 均严格落在开区间 $(-R, R) \subset [-R, R]$ 内部（巧妙避开单侧端点讨论！）。</li>
            <li><strong>利用定向可加性平移积分下限至 $-R$：</strong> 因 $f(t) = e^{-t^2}$ 在闭区间 $[-R, R]$ 上连续，故黎曼可积（定理 8.8）。对任意 $x \in (-R, R)$，无论 $x$ 与 $0$ 的大小顺序如何，由区间可加性与定向约定（定理 8.13 与式 8.3）恒有：
            $$\int_{-R}^x e^{-t^2}\,dt = \int_{-R}^0 e^{-t^2}\,dt + \int_0^x e^{-t^2}\,dt \implies G(x) = \int_{-R}^x e^{-t^2}\,dt - \int_{-R}^0 e^{-t^2}\,dt,$$
            其中第二项 $\int_{-R}^0 e^{-t^2}\,dt$ 是与 $x$ 无关的实常数。</li>
            <li><strong>在内点 $x_0 \in (-R, R)$ 调用 FTC 第一部分（定理 9.1）：</strong> 记 $F_R(x) := \int_{-R}^x e^{-t^2}\,dt$。由定理 9.1 知 $F_R$ 在开区间 $(-R, R)$ 内可导且 $F_R'(x) = e^{-x^2}$。在 $x_0 \in (-R, R)$ 处求导得 $G'(x_0) = F_R'(x_0) - 0 = e^{-x_0^2}$。由 $x_0 \in \mathbb{R}$ 的任意性，知对一切 $x \in \mathbb{R}$ 均有 $G'(x) = e^{-x^2}$。</li>
            <li><strong>复合变上下限链式法则推论：</strong> 若 $\alpha, \beta : I \to \mathbb{R}$ 可导，则 $\int_{\alpha(x)}^{\beta(x)} e^{-t^2}\,dt = G(\beta(x)) - G(\alpha(x))$；由链式法则（定理 4.21）直接求导得：
            $$\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} e^{-t^2}\,dt = G'\bigl(\beta(x)\bigr)\beta'(x) - G'\bigl(\alpha(x)\bigr)\alpha'(x) = e^{-\beta(x)^2}\beta'(x) - e^{-\alpha(x)^2}\alpha'(x). \quad \square$$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Example 12.2 & Riemann-Sum Convergence — Monotone Telescoping Bound & General Continuous Case (p. 130 & 2018–19 Q11a)",
          labelZh: "例 12.2 与黎曼和收敛定理 —— 单调伸缩误差界与一般连续函数达布夹逼（讲义 p. 130 及 2018–19 Q11a）",
          contentEn: String.raw`<p>When Newton–Leibniz cannot evaluate $\int_a^b f(x)\,dx$ via an elementary formula, how do we compute or bound the integral, and conversely how do integrals evaluate limits of discrete sums? Lecture Notes <strong>Example 12.2 (p. 130 / PDF p. 136)</strong> studies $f(x) = e^{-x^2}$ on $[0, 1]$ using the uniform partition $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\right\}$ ($n \in \mathbb{Z}_+$, width $\Delta x_i = \frac{1}{n}$) and the <strong>right-endpoint Riemann sum</strong> (右端点黎曼和):</p>
          $$S_n := \frac{1}{n}\sum_{i=1}^n e^{-(i/n)^2}.$$
          <ul>
            <li><strong>Monotone Identification &amp; Telescoping Gap (Ex. 12.2):</strong> Since $f'(x) = -2x e^{-x^2} < 0$ on $(0, 1]$, $f$ is strictly decreasing on $[0, 1]$. On each subinterval $\left[\frac{i-1}{n}, \frac{i}{n}\right]$, $m_i = f\!\left(\frac{i}{n}\right)$ and $M_i = f\!\left(\frac{i-1}{n}\right)$, so $S_n = L(f, P_n)$ while the left-endpoint sum equals $U(f, P_n)$, with telescoping difference
            $$U(f, P_n) - L(f, P_n) = \frac{1}{n}\sum_{i=1}^n \Bigl(e^{-((i-1)/n)^2} - e^{-(i/n)^2}\Bigr) = \frac{1 - e^{-1}}{n} \xrightarrow{n\to\infty} 0.$$
            Squeezing $L(f, P_n) \le \int_0^1 e^{-x^2}\,dx \le U(f, P_n)$ proves $\lim_{n\to\infty} S_n = \int_0^1 e^{-x^2}\,dx$ with explicit error guarantee $0 \le \int_0^1 e^{-x^2}\,dx - S_n \le \frac{1 - e^{-1}}{n}$. At $n = 4$,
            $$S_4 = \frac{1}{4}\Bigl(e^{-1/16} + e^{-1/4} + e^{-9/16} + e^{-1}\Bigr) \approx 0.6640$$
            (a coarse lower estimate of $\approx 0.7468$, since $\frac{1 - e^{-1}}{4} \approx 0.1580$; convergence alone never certifies $d$ decimal places without an error bound!).</li>
            <li><strong>General Riemann-Sum Convergence Theorem (Benchmark for 2018–19 Q11a, 2019–20 Q11c &amp; 2024–25 Q4d):</strong> Let $f : [a, b] \to \mathbb{R}$ ($a < b$) be continuous (or more generally $f \in \mathcal{R}([a, b])$), and let $P_n$ divide $[a, b]$ into $n \in \mathbb{Z}_+$ equal subintervals $[x_{k-1}, x_k]$ with $x_k = a + k\frac{b - a}{n}$. For <em>any</em> choice of sample points $x_k^* \in [x_{k-1}, x_k]$ (such as right endpoints $x_k^* = x_k$ or left endpoints $x_k^* = x_{k-1}$),
            $$\lim_{n \to \infty} \frac{b - a}{n}\sum_{k=1}^n f(x_k^*) = \int_a^b f(x)\,dx.$$</li>
          </ul>`,
          contentZh: String.raw`<p>当被积函数缺乏初等原函数时，如何严格逼近定积分并控制误差？反过来，又如何借定积分精确求离散和式的极限？讲义<strong>例 12.2（p. 130 / PDF p. 136）</strong>在 $[0, 1]$ 上取 $n \in \mathbb{Z}_+$ 等分分割 $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\right\}$（步长 $\Delta x_i = \frac{1}{n}$），考察 $f(x) = e^{-x^2}$ 的<strong>右端点黎曼和（right-endpoint Riemann sum）</strong>：</p>
          $$S_n := \frac{1}{n}\sum_{i=1}^n e^{-(i/n)^2}.$$
          <ul>
            <li><strong>单调性锁定上下和与伸缩误差界（例 12.2）：</strong> 因在 $(0, 1]$ 上 $f'(x) = -2x e^{-x^2} < 0$，$f$ 在 $[0, 1]$ 上严格递减。故在每个子区间 $\left[\frac{i-1}{n}, \frac{i}{n}\right]$ 上有 $m_i = f\!\left(\frac{i}{n}\right),\ M_i = f\!\left(\frac{i-1}{n}\right)$，从而右端点和 $S_n = L(f, P_n)$，左端点和等于 $U(f, P_n)$，两者之差逐项首尾相消：
            $$U(f, P_n) - L(f, P_n) = \frac{1}{n}\sum_{i=1}^n \Bigl(e^{-((i-1)/n)^2} - e^{-(i/n)^2}\Bigr) = \frac{1 - e^{-1}}{n} \xrightarrow{n\to\infty} 0.$$
            结合 $L(f, P_n) \le \int_0^1 e^{-x^2}\,dx \le U(f, P_n)$ 与夹逼定理，立证 $\lim_{n\to\infty} S_n = \int_0^1 e^{-x^2}\,dx$ 且截断误差满足 $0 \le \int_0^1 e^{-x^2}\,dx - S_n \le \frac{1 - e^{-1}}{n}$。取 $n = 4$ 得
            $$S_4 = \frac{1}{4}\Bigl(e^{-1/16} + e^{-1/4} + e^{-9/16} + e^{-1}\Bigr) \approx 0.6640$$
            （对比真实值 $\approx 0.7468$，此处最大可能误差 $\frac{1-e^{-1}}{4} \approx 0.1580$ 仍较粗糙；讲义特别强调，仅凭极限收敛本身并不能保证近似到指定小数位数，必须配合显式误差上界！）。</li>
            <li><strong>一般连续函数的黎曼和收敛定理（2018–19 Q11a、2019–20 Q11c 与 2024–25 Q4d 真题母定理）：</strong> 设 $f : [a, b] \to \mathbb{R}\ (a < b)$ 连续（或更一般地 $f \in \mathcal{R}([a, b])$），将 $[a, b]$ 做 $n \in \mathbb{Z}_+$ 等分得 $x_k = a + k\frac{b - a}{n}$。对每段内<em>任意选取</em>的取样点 $x_k^* \in [x_{k-1}, x_k]$（特别是右端点 $x_k$ 或左端点 $x_{k-1}$），恒有
            $$\lim_{n \to \infty} \frac{b - a}{n}\sum_{k=1}^n f(x_k^*) = \int_a^b f(x)\,dx.$$</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Counterexample When Integrability Is Dropped &amp; Examiner Feedback Warning:</strong> Never assume that convergence of $\frac{1}{n}\sum_{k=1}^n f(k/n)$ implies $f \in \mathcal{R}([0, 1])$! For Dirichlet's function $f = 1_{\mathbb{Q}}$ on $[0, 1]$, every rational grid point $k/n \in \mathbb{Q}$ gives $\frac{1}{n}\sum_{k=1}^n 1_{\mathbb{Q}}(k/n) = 1 \to 1$, whereas irrational sample points give $0 \to 0$ and $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$. Conversely, in <strong>2019–20 Q11(c) Examiner Feedback</strong>, markers stressed that before replacing $\lim_{n\to\infty} S_n$ by $\int_0^1 f(x)\,dx$, you <em>must explicitly state that $f$ is continuous (hence Riemann integrable) on $[0, 1]$</em>.</p>`,
          noteZh: String.raw`<p><strong>删去可积前提的反例 &amp; 考官 Feedback 采分点警示：</strong> 切勿倒果为因地认为“右端点和 $\frac{1}{n}\sum_{k=1}^n f(k/n)$ 收敛就能推出 $f$ 黎曼可积”！反例取 $[0, 1]$ 上的狄利克雷函数 $f = 1_{\mathbb{Q}}$：因分点 $\frac{k}{n} \in \mathbb{Q}$，恒有 $\frac{1}{n}\sum_{k=1}^n 1_{\mathbb{Q}}(k/n) = 1 \to 1$，但改取无理样点则恒为 $0$，且 $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$。正因如此，<strong>2019–20 真题 Q11(c) 考官 Feedback</strong> 明确要求：在写出 $\lim_{n\to\infty} S_n = \int_0^1 f(x)\,dx$ 前，卷面上<em>必须先写明“因 $f$ 在 $[0, 1]$ 上连续（故黎曼可积），极限存在且等于该积分”</em>。</p>`,
          proofEn: String.raw`<p><strong>1. Complete Proof of Example 12.2 ($S_n \to \int_0^1 e^{-x^2}\,dx$ with Telescoping Error Bound, Notes p. 130):</strong></p>
          <ol>
            <li><strong>Strict monotonicity on $[0, 1]$:</strong> Let $f(x) = e^{-x^2}$. On $(0, 1]$, $f'(x) = -2x e^{-x^2} < 0$, and $f$ is continuous at $0$ with $f(0) = 1 > e^{-x^2}$ for all $x > 0$; thus $f$ is strictly decreasing on $[0, 1]$ (if $0 \le u < v \le 1$, then $u^2 < v^2 \implies -u^2 > -v^2 \implies e^{-u^2} > e^{-v^2}$).</li>
            <li><strong>Matching Darboux sums on $P_n$:</strong> Fix $n \in \mathbb{Z}_+$ (including the boundary case $n = 1$, where $P_1 = \{0, 1\}$ gives $S_1 = e^{-1}$ and $U(f, P_1) = 1$). On each subinterval $I_i = \left[\frac{i-1}{n}, \frac{i}{n}\right]$ ($1 \le i \le n$), strict decrease yields $m_i = \inf_{I_i} f = f(i/n)$ and $M_i = \sup_{I_i} f = f((i-1)/n)$. Hence
            $$L(f, P_n) = \sum_{i=1}^n m_i\cdot\frac{1}{n} = \frac{1}{n}\sum_{i=1}^n e^{-(i/n)^2} = S_n, \qquad U(f, P_n) = \frac{1}{n}\sum_{i=1}^n e^{-((i-1)/n)^2}.$$</li>
            <li><strong>Telescoping the upper-minus-lower difference:</strong> Subtracting term-by-term cancels all interior values $e^{-(1/n)^2}, \dots, e^{-((n-1)/n)^2}$:
            $$U(f, P_n) - L(f, P_n) = \frac{1}{n}\Bigl[\bigl(e^0 - e^{-(1/n)^2}\bigr) + \bigl(e^{-(1/n)^2} - e^{-(2/n)^2}\bigr) + \dots + \bigl(e^{-((n-1)/n)^2} - e^{-1}\bigr)\Bigr] = \frac{1 - e^{-1}}{n}.$$</li>
            <li><strong>Squeeze conclusion:</strong> Since $f \in \mathcal{R}([0, 1])$ (Theorem 8.8), Definition 8.4 gives $S_n = L(f, P_n) \le \int_0^1 e^{-x^2}\,dx \le U(f, P_n) = S_n + \frac{1 - e^{-1}}{n}$, which rearranges to
            $$\int_0^1 e^{-x^2}\,dx - \frac{1 - e^{-1}}{n} \le S_n \le \int_0^1 e^{-x^2}\,dx.$$
            Because $\frac{1 - e^{-1}}{n} \to 0$ as $n \to \infty$, the Squeeze Theorem (Theorem 2.18) gives $\lim_{n\to\infty} S_n = \int_0^1 e^{-x^2}\,dx$.</li>
          </ol>
          <p><strong>2. Darboux-Refinement Proof for General Continuous $f$ on $[a, b]$ (Benchmark for 2018–19 Q11(a) [5 marks]):</strong></p>
          <ol>
            <li><strong>Integrability, boundedness &amp; choosing a reference partition $Q$ (Theorem 8.5):</strong> Since $f$ is continuous on $[a, b]$ ($a < b$), $f \in \mathcal{R}([a, b])$ by Theorem 8.8 and $f$ is bounded: choose $M > 0$ such that $|f(x)| \le M$ for all $x \in [a, b]$. Given any $\varepsilon > 0$, apply the Darboux Criterion (Theorem 8.5) with tolerance $\frac{\varepsilon}{2}$ to obtain a fixed partition $Q = \{y_0, y_1, \dots, y_m\}$ of $[a, b]$ ($m \in \mathbb{Z}_+$) satisfying $U(f, Q) - L(f, Q) < \frac{\varepsilon}{2}$.</li>
            <li><strong>Splitting uniform subintervals of $P_n$ via the common refinement $R_n = P_n \cup Q$:</strong> For any $n \in \mathbb{Z}_+$, let $P_n = \{x_0, \dots, x_n\}$ with $x_k = a + k\frac{b - a}{n}$. Partition $\{1, \dots, n\}$ into $G_n := \{k : (x_{k-1}, x_k) \cap Q = \emptyset\}$ (subintervals containing no point of $Q$ in their interior, which appear unchanged as subintervals of $R_n$) and $B_n := \{k : (x_{k-1}, x_k) \cap Q \neq \emptyset\}$. Because the open subintervals $(x_{k-1}, x_k)$ are pairwise disjoint and $Q$ has only $m - 1$ interior points $y_1, \dots, y_{m-1} \in (a, b)$, at most $m - 1$ subintervals can lie in $B_n$, i.e. $|B_n| \le m - 1 < m$.</li>
            <li><strong>Bounding $U(f, P_n) - L(f, P_n) < \varepsilon$:</strong> On $G_n$, non-negativity of oscillations on $R_n$ and refinement monotonicity ($Q \subseteq R_n$) yield $\sum_{k\in G_n}(M_k - m_k)\Delta x_k \le U(f, R_n) - L(f, R_n) \le U(f, Q) - L(f, Q) < \frac{\varepsilon}{2}$. On each $k \in B_n$, $|f| \le M$ implies $M_k - m_k \le 2M$, so $\sum_{k\in B_n}(M_k - m_k)\Delta x_k \le (m - 1)\cdot 2M\cdot\frac{b - a}{n} < \frac{2mM(b - a)}{n}$. Choose $N \in \mathbb{Z}_+$ with $N > \frac{4mM(b - a)}{\varepsilon}$; then every $n \ge N$ satisfies $U(f, P_n) - L(f, P_n) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$.</li>
            <li><strong>Sandwiching any Riemann sum $R_n^* = \frac{b-a}{n}\sum_{k=1}^n f(x_k^*)$:</strong> Since $x_k^* \in [x_{k-1}, x_k]$ implies $m_k \le f(x_k^*) \le M_k$, summing with $\Delta x_k = \frac{b-a}{n}$ shows that both $R_n^*$ and $\int_a^b f(x)\,dx$ belong to $[L(f, P_n), U(f, P_n)]$. Therefore, for all $n \ge N$,
            $$\left|\frac{b - a}{n}\sum_{k=1}^n f(x_k^*) - \int_a^b f(x)\,dx\right| \le U(f, P_n) - L(f, P_n) < \varepsilon,$$
            proving $\lim_{n\to\infty}\frac{b - a}{n}\sum_{k=1}^n f(x_k^*) = \int_a^b f(x)\,dx$ by Definition 2.2. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>1. 例 12.2 完整证明（单调递减伸缩相消与夹逼收敛，讲义 p. 130）：</strong></p>
          <ol>
            <li><strong>判定 $[0, 1]$ 上的严格递减性：</strong> 设 $f(x) = e^{-x^2}$。在 $(0, 1]$ 上 $f'(x) = -2x e^{-x^2} < 0$，结合 $0 \le u < v \le 1 \implies u^2 < v^2 \implies e^{-u^2} > e^{-v^2}$，知 $f$ 在闭区间 $[0, 1]$ 上严格递减。</li>
            <li><strong>对应等距分割 $P_n$ 的达布上下和：</strong> 固定任意 $n \in \mathbb{Z}_+$（含边界情形 $n = 1$：此时 $S_1 = e^{-1},\ U(f, P_1) = 1$，差式同样成立）。在每个子区间 $I_i = \left[\frac{i-1}{n}, \frac{i}{n}\right]$ 上，严格递减性给出 $m_i = f(i/n)$ 与 $M_i = f((i-1)/n)$，故
            $$L(f, P_n) = \frac{1}{n}\sum_{i=1}^n e^{-(i/n)^2} = S_n, \qquad U(f, P_n) = \frac{1}{n}\sum_{i=1}^n e^{-((i-1)/n)^2}.$$</li>
            <li><strong>伸缩求和消去全部分割内点：</strong> 两式相减后，中间项 $e^{-(1/n)^2}, \dots, e^{-((n-1)/n)^2}$ 逐对抵消：
            $$U(f, P_n) - L(f, P_n) = \frac{1}{n}\sum_{i=1}^n \Bigl(e^{-((i-1)/n)^2} - e^{-(i/n)^2}\Bigr) = \frac{e^0 - e^{-1}}{n} = \frac{1 - e^{-1}}{n}.$$</li>
            <li><strong>夹逼定理收尾：</strong> 因 $f$ 连续必可积（定理 8.8），由定义 8.4 恒有 $S_n = L(f, P_n) \le \int_0^1 e^{-x^2}\,dx \le U(f, P_n) = S_n + \frac{1 - e^{-1}}{n}$，移项得
            $$\int_0^1 e^{-x^2}\,dx - \frac{1 - e^{-1}}{n} \le S_n \le \int_0^1 e^{-x^2}\,dx.$$
            当 $n \to \infty$ 时 $\frac{1 - e^{-1}}{n} \to 0$，由数列夹逼定理（定理 2.18）立得 $\lim_{n\to\infty} S_n = \int_0^1 e^{-x^2}\,dx$。</li>
          </ol>
          <p><strong>2. 一般连续函数黎曼和收敛定理的纯达布加密证明（对标 2018–19 真题 Q11(a) [5 分]，无需超纲一致连续性）：</strong></p>
          <ol>
            <li><strong>由达布判据先取参考分割 $Q$（定理 8.5）：</strong> 因 $f$ 在 $[a, b]\ (a < b)$ 上连续，由定理 8.8 知 $f \in \mathcal{R}([a, b])$ 且有界：取常数 $M > 0$ 使 $[a, b]$ 上恒有 $|f(x)| \le M$。任给 $\varepsilon > 0$，对精度 $\frac{\varepsilon}{2}$ 调用定理 8.5，存在某个固定分割 $Q = \{y_0, y_1, \dots, y_m\}\ (m \in \mathbb{Z}_+)$ 使得 $U(f, Q) - L(f, Q) < \frac{\varepsilon}{2}$。</li>
            <li><strong>借助公共加密 $R_n = P_n \cup Q$ 拆分好/坏子区间：</strong> 对任意 $n \in \mathbb{Z}_+$，记 $n$ 等分分割为 $P_n = \{x_0, \dots, x_n\}$（$\Delta x_k = \frac{b-a}{n}$）。将下标集 $\{1, \dots, n\}$ 分为内部不含 $Q$ 分点的“好段” $G_n := \{k : (x_{k-1}, x_k) \cap Q = \emptyset\}$（它们原封不动就是加密分割 $R_n$ 的子区间）与内部落入 $Q$ 分点的“被切段” $B_n := \{k : (x_{k-1}, x_k) \cap Q \neq \emptyset\}$。由于各开区间 $(x_{k-1}, x_k)$ 互不相交，而 $Q$ 在 $(a, b)$ 内仅有 $m - 1$ 个内分点 $y_1, \dots, y_{m-1}$，故至多有 $m - 1$ 段属于 $B_n$，即 $|B_n| \le m - 1 < m$。</li>
            <li><strong>控制等距上下和之差 $U(f, P_n) - L(f, P_n) < \varepsilon$：</strong> 在 $G_n$ 上，由 $R_n$ 各段振幅非负及加密单调性（$Q \subseteq R_n$）得 $\sum_{k\in G_n}(M_k - m_k)\Delta x_k \le U(f, R_n) - L(f, R_n) \le U(f, Q) - L(f, Q) < \frac{\varepsilon}{2}$；在 $B_n$ 上，每段满足 $M_k - m_k \le 2M$，故 $\sum_{k\in B_n}(M_k - m_k)\Delta x_k \le (m - 1)\cdot 2M\cdot\frac{b - a}{n} < \frac{2mM(b - a)}{n}$。由阿基米德性质取 $N \in \mathbb{Z}_+$ 使 $N > \frac{4mM(b - a)}{\varepsilon}$，则当 $n \ge N$ 时恒有 $U(f, P_n) - L(f, P_n) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$。</li>
            <li><strong>同时夹住黎曼和与定积分：</strong> 因 $x_k^* \in [x_{k-1}, x_k]$ 蕴含 $m_k \le f(x_k^*) \le M_k$，乘以 $\frac{b-a}{n}$ 求和可知黎曼和 $R_n^* = \frac{b-a}{n}\sum_{k=1}^n f(x_k^*)$ 与积分值 $\int_a^b f(x)\,dx$ 同时落在闭区间 $[L(f, P_n), U(f, P_n)]$ 内！故对一切 $n \ge N$，两者距离不超过区间长度：
            $$\left|\frac{b - a}{n}\sum_{k=1}^n f(x_k^*) - \int_a^b f(x)\,dx\right| \le U(f, P_n) - L(f, P_n) < \varepsilon,$$
            由数列极限定义 2.2 即证 $\lim_{n\to\infty}\frac{b - a}{n}\sum_{k=1}^n f(x_k^*) = \int_a^b f(x)\,dx$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "12.2",
      titleEn: "12.2 Selecting and Combining Integration Techniques",
      titleZh: "12.2 积分方法选择与多技术串联",
      intuition: {
        en: String.raw`<p>In Chapters 10 and 11, every exercise sat under a section heading that gave away its method—when an integral appeared in Section 10.3, you already knew integration by parts would unlock it. On an exam paper, integrals arrive without labels, and plunging straight into algebraic manipulation before checking the domain can waste ten minutes on a divergent pole like $\int_0^2 \frac{1}{x - 1}\,dx$ or a non-elementary trap like $\int_0^1 e^{-x^2}\,dx$.</p>
        <p>Before reading Figure 12.1 below, compare $\int_0^1 \frac{x}{1 + x^2}\,dx$ with $\int_0^1 x\log(1 + x^2)\,dx$ and predict the plan for each: both share the inner expression $1 + x^2$ and an outside factor $x$, yet the first finishes after one substitution whereas the second chains substitution directly into integration by parts. Turning that structural diagnosis into a repeatable five-step habit is the goal of Section 12.2.</p>`,
        zh: String.raw`<p>在第 10–11 章的分节练习里，小节标题本身就提前剧透了解法——看到 10.3 节的题目自然想到分部积分，看到 10.4 节自然想到部分分式。然而走上考场后，所有积分题都摘掉了方法标签；若不先排查定义域与收敛性就埋头硬算，极易在跨极点发散的 $\int_0^2 \frac{1}{x - 1}\,dx$ 或无初等原函数的 $\int_0^1 e^{-x^2}\,dx$ 上徒劳消耗大量时间。</p>
        <p>往下读图 12.1 之前，不妨先对比 $\int_0^1 \frac{x}{1 + x^2}\,dx$ 与 $\int_0^1 x\log(1 + x^2)\,dx$ 并预测各自的作战路线：两者都含有内层 $1 + x^2$ 与外层因子 $x$，但前者换元一步即出，后者则需要将“换元法”与“分部积分法”接力串联。第 12.2 节正是把这种结构诊断固化为一套可复用的五步检查规程。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Figure 12.1 Five-Step Checking Routine & Strategy Menu Table (Lecture Notes p. 131)",
          labelZh: "图 12.1 积分五步检查规程与首步策略速查表（讲义 p. 131）",
          contentEn: String.raw`<p>Lecture Notes <strong>Figure 12.1 (p. 131 / PDF p. 137)</strong> establishes a mandatory <strong>five-step checking routine</strong> (五步检查规程) to run through before and after computing any integral:</p>
          <ol>
            <li><strong>State the domain and problem type:</strong> Record where the integrand is defined, and distinguish an indefinite primitive family $\int f(x)\,dx = F(x) + C$ on a single open interval from a proper definite integral on $[a, b]$ or an improper integral.</li>
            <li><strong>Check existence or convergence:</strong> Verify continuity (or Riemann integrability) across $[a, b]$; if an endpoint is infinite or the integrand is unbounded/undefined at an endpoint or interior point, replace the integral by its defining truncated limit(s) first.</li>
            <li><strong>Simplify; inspect symmetry and structure:</strong> Expand monomial quotients, divide improper rational fractions ($\deg P \ge \deg Q$), and on symmetric intervals $[-a, a]$ exploit even/odd parity (Proposition 11.13) <em>once integrability is confirmed</em>.</li>
            <li><strong>Choose and justify a useful method:</strong> Match structural cues in the integrand using the Strategy Menu below, chaining two methods sequentially when a single step only partially simplifies the integral.</li>
            <li><strong>Verify; then handle bounds or limits:</strong> Differentiate any candidate primitive to confirm $H'(x) = f(x)$, attach $+ C$ for indefinite integrals, or evaluate transformed definite bounds / improper limits carefully.</li>
          </ol>
          <p>To guide Step 4, Lecture Notes p. 131 summarises five canonical structural cues in its Strategy Menu table:</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>Integrand</th>
                <th>Useful First Step (Lecture Notes p. 131)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$2x e^{x^2}$</td>
                <td>Substitute $u = x^2$: the derivative factor $2x$ is present.</td>
              </tr>
              <tr>
                <td>$x\log x,\quad x > 0$</td>
                <td>Use parts: differentiating $\log x$ simplifies it to $1/x$.</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{(x + 1)(x + 2)}$</td>
                <td>Use partial fractions to obtain logarithmic terms.</td>
              </tr>
              <tr>
                <td>$\sin^2 x$</td>
                <td>Use power reduction $\frac{1 - \cos(2x)}{2}$ to reveal known primitives.</td>
              </tr>
              <tr>
                <td>$e^{-x^2}$ on $[0, 1]$</td>
                <td>Retain the exact integral $\int_0^1 e^{-x^2}\,dx$ or evaluate numerically.</td>
              </tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p>讲义<strong>图 12.1（p. 131 / PDF p. 137）</strong>给出了一套贯穿审题与验算全过程的<strong>积分五步检查规程（five-step checking routine）</strong>：</p>
          <ol>
            <li><strong>指明定义域与问题类型（State the domain and problem type）：</strong> 先写出被积函数的自然定义域，明确题目求的是单个开区间上的不定积分原函数族 $F(x) + C$、闭区间上的正常定积分，还是需要取极限的反常积分。</li>
            <li><strong>核查存在性或收敛性（Check existence or convergence）：</strong> 正常定积分先确认 $[a, b]$ 上的连续性（或黎曼可积性）；若区间无界或含端点/内部奇点，动笔变形前必须先改写为截断区间的定义极限。</li>
            <li><strong>代数化简；审视对称性与结构（Simplify; inspect symmetry and structure）：</strong> 能展开约分的先化简，假分式（$\deg P \ge \deg Q$）先做多项式长除；在<em>确认可积的前提下</em>，对对称区间 $[-a, a]$ 利用奇偶对称性（命题 11.13）消去奇函数项。</li>
            <li><strong>选定并说明有效方法（Choose and justify a useful method）：</strong> 对照下方策略速查表识别被积式的核心结构特征；当单一技巧只能降维一半时，果断将多种技巧串联使用。</li>
            <li><strong>求导验算；再处理上下限或极限（Verify; then handle bounds or limits）：</strong> 对求出的原函数先顺手求导核验 $H'(x) = f(x)$，不定积分补齐 $+ C$，定积分或反常积分再代入新上下限或计算边界极限。</li>
          </ol>
          <p>针对第 4 步“如何一眼选对起手式”，讲义 p. 131 给出了五类典型被积式的首步策略速查表：</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>被积函数</th>
                <th>有效首步策略（讲义 p. 131）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$2x e^{x^2}$</td>
                <td>换元令 $u = x^2$：内层导数因子 $2x$ 已完整出现。</td>
              </tr>
              <tr>
                <td>$x\log x,\quad x > 0$</td>
                <td>分部积分：对 $\log x$ 求导可将其化简为代数项 $1/x$。</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{(x + 1)(x + 2)}$</td>
                <td>部分分式分解：拆成一次分式之和以获得对数原函数。</td>
              </tr>
              <tr>
                <td>$\sin^2 x$</td>
                <td>三角降幂公式 $\frac{1 - \cos(2x)}{2}$：转化为可直接查表的余弦项。</td>
              </tr>
              <tr>
                <td>$[0, 1]$ 上的 $e^{-x^2}$</td>
                <td>无初等原函数：保留精确积分记号 $\int_0^1 e^{-x^2}\,dx$ 或做数值逼近。</td>
              </tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<p><strong>Why Steps 1–2 Cannot Be Skipped (Two Fatal Counterexamples):</strong> Reordering Figure 12.1 is the root cause of classic exam traps! Jumping straight to Step 3 (symmetry) on $\int_{-1}^1 \frac{1}{x}\,dx$ falsely gives $0$ for a divergent improper integral because $0 \notin \operatorname{dom}(1/x)$; jumping straight to Step 5 (endpoint subtraction) on $\int_0^2 \frac{1}{x - 1}\,dx$ falsely gives $[\log|x - 1|]_0^2 = 0$ across the divergent pole $x = 1$ (Example 10.23).</p>
          <p><strong>Official Week 4 Seminar 2 (Slide 4/4 — "Select and combine methods" &amp; Minimum Route):</strong> Classify first before calculating across Exercise 12.6 (Parts 1–6), then attempt one combined calculation from Exercise 12.7 (Part 1 or 2) and identify its domain or hypothesis check. Across the full Seminar 2 sheet, the official <em>minimum route</em> is: (1) one rational task (Slide 1, Ex. 10.24), (2) one later technique (Slides 2–3: trig/branch or hyperbolic/symmetry), and (3) one mixed selection problem (Slide 4, Ex. 12.6–12.7).</p>`,
          noteZh: String.raw`<p><strong>为什么前两步顺序绝对不能跳过（两大经典翻车反例）：</strong> 考场上绝大部分原理性失分，都源于跳过第 1–2 步直接套后面步骤！例如对 $\int_{-1}^1 \frac{1}{x}\,dx$ 跳过前两步直接套第 3 步“奇函数对称抵消”，会把发散的反常积分错算成 $0$；对 $\int_0^2 \frac{1}{x - 1}\,dx$ 跳过前两步直接套第 5 步代上下限，会跨过极点 $x = 1$ 错算出 $[\log|x - 1|]_0^2 = 0$（例 10.23）。</p>
          <p><strong>官方 Week 4 Seminar 2（第 4/4 页 —— “Select and combine methods” 与最低必做路线）：</strong> 先完成习题 12.6（第 1–6 问）的“先分类、后动笔”诊断，再从习题 12.7（第 1 或第 2 问）演练一道多方法组合计算并指明其定义域或前提核查。就整份 Seminar 2 研讨单而言，官方规定的<em>最低必做路线（minimum route）</em>为：① 1 道有理分式任务（第 1 页习题 10.24）；② 1 道后续技巧题（第 2–3 页三角/分支或双曲/对称）；③ 1 道混合选法综合题（第 4 页习题 12.6–12.7）。</p>`
        },
        {
          type: "example",
          labelEn: "Examples 12.4 & 12.5 — Chaining Substitution with Parts & Symmetry with Inverse Trig (pp. 131–132)",
          labelZh: "例 12.4 与例 12.5 —— 先换元后分部、先奇偶拆分后反正切的多技术串联（讲义 pp. 131–132）",
          contentEn: String.raw`<p>Many exam integrals yield only after combining two tools in sequence, where the first move simplifies the structure enough for the second move to finish the job:</p>
          <ul>
            <li><strong>Example 12.4 (Substitution followed by parts, Notes pp. 131–132 / PDF pp. 137–138):</strong> Evaluate $\int_0^1 x\log(1 + x^2)\,dx$. Since $1 + x^2 \ge 1 > 0$ for all $x \in \mathbb{R}$, the integrand is continuous on $[0, 1]$ and the proper integral exists. First substitute $u = 1 + x^2$ ($du = 2x\,dx \implies x\,dx = \frac{1}{2}\,du$), transforming bounds $x = 0 \mapsto u = 1$ and $x = 1 \mapsto u = 2$; then integrate $\log u = (\log u)\cdot 1$ by parts (Example 10.10, primitive $u\log u - u$):
            $$\int_0^1 x\log(1 + x^2)\,dx = \frac{1}{2}\int_1^2 \log u\,du = \frac{1}{2}\bigl[u\log u - u\bigr]_1^2 = \frac{1}{2}\bigl((2\log 2 - 2) - (\log 1 - 1)\bigr) = \log 2 - \frac{1}{2}.$$
            In terms of $x$, the corresponding primitive is $H(x) = \frac{1}{2}\bigl((1 + x^2)\log(1 + x^2) - (1 + x^2)\bigr)$ on $\mathbb{R}$.</li>
            <li><strong>Example 12.5 (Symmetry followed by an inverse-trigonometric primitive, Notes p. 132 / PDF p. 138):</strong> Evaluate $\int_{-1}^1 \left(x^3 + \frac{1}{1 + x^2}\right)dx$. Both $x^3$ and $\frac{1}{1 + x^2}$ are continuous on $[-1, 1]$, so linearity (Theorem 8.13) splits the integral into two proper integrals on $[-1, 1]$. Since $x^3$ is odd and $\frac{1}{1 + x^2}$ is even on $[-1, 1]$, Proposition 11.13 and the arctangent primitive (Eq. 10.1) give
            $$\int_{-1}^1 \left(x^3 + \frac{1}{1 + x^2}\right)dx = \int_{-1}^1 x^3\,dx + \int_{-1}^1 \frac{1}{1 + x^2}\,dx = 0 + 2\int_0^1 \frac{1}{1 + x^2}\,dx = 2\bigl[\arctan x\bigr]_0^1 = \frac{\pi}{2}.$$</li>
          </ul>`,
          contentZh: String.raw`<p>面对复合型积分题，往往需要按逻辑先后把两种方法接力串联——第一步先剥离外层障碍或冗余奇函数项，第二步再用基本方法收尾：</p>
          <ul>
            <li><strong>例 12.4（先换元再分部积分，讲义 pp. 131–132 / PDF pp. 137–138）：</strong> 计算 $\int_0^1 x\log(1 + x^2)\,dx$。因对一切 $x \in \mathbb{R}$ 有 $1 + x^2 \ge 1 > 0$，被积函数在 $[0, 1]$ 上连续，正常积分存在。第一步利用外层 $x$ 凑内层导数：令 $u = 1 + x^2$，则 $du = 2x\,dx\ \bigl(x\,dx = \frac{1}{2}\,du\bigr)$，上下限同步映射为 $x = 0 \mapsto u = 1,\ x = 1 \mapsto u = 2$；第二步对 $\log u = (\log u)\cdot 1$ 套分部积分（例 10.10 原函数 $u\log u - u$）：
            $$\int_0^1 x\log(1 + x^2)\,dx = \frac{1}{2}\int_1^2 \log u\,du = \frac{1}{2}\bigl[u\log u - u\bigr]_1^2 = \frac{1}{2}\bigl((2\log 2 - 2) - (\log 1 - 1)\bigr) = \log 2 - \frac{1}{2}.$$
            若写回原变量 $x$，对应的原函数为 $H(x) = \frac{1}{2}\bigl((1 + x^2)\log(1 + x^2) - (1 + x^2)\bigr)$（$x \in \mathbb{R}$）。</li>
            <li><strong>例 12.5（先奇偶对称拆分再套反正切原函数，讲义 p. 132 / PDF p. 138）：</strong> 计算 $\int_{-1}^1 \left(x^3 + \frac{1}{1 + x^2}\right)dx$。因 $x^3$ 与 $\frac{1}{1 + x^2}$ 在闭区间 $[-1, 1]$ 上均连续，由积分线性性质（定理 8.13）拆成两项。在对称区间 $[-1, 1]$ 上，$x^3$ 为奇函数、$\frac{1}{1 + x^2}$ 为偶函数，调用命题 11.13 与反正切原函数（式 10.1）立得：
            $$\int_{-1}^1 \left(x^3 + \frac{1}{1 + x^2}\right)dx = \int_{-1}^1 x^3\,dx + \int_{-1}^1 \frac{1}{1 + x^2}\,dx = 0 + 2\int_0^1 \frac{1}{1 + x^2}\,dx = 2\bigl[\arctan x\bigr]_0^1 = \frac{\pi}{2}.$$</li>
          </ul>`,
          noteEn: String.raw`<p><strong>What Differentiation Checks—and What It Misses ( cf. Exercise 12.7(4) ):</strong> Differentiating $H(x)$ confirms $H'(x) = f(x)$ on an open interval, catching sign or constant-factor slips in the primitive. However, a derivative check <em>alone</em> does NOT verify a definite integral's numerical value: you must still check (1) continuity across the entire closed interval $[a, b]$ (no interior poles), (2) correct bound transformation $[0, 1] \mapsto [1, 2]$, and (3) accurate endpoint arithmetic (note at $u = 1$ that $1\log 1 - 1 = -1 \neq 0$!).</p>
          <p><strong>Official Week 4 Seminar 2 (Slide 4/4 — Combined Calculation Checkpoint):</strong> Exercise 12.7 (Part 1: substitution + parts on $\int_0^1 x\log(1+x^2)\,dx$; Part 2: symmetry + $\arctan$ on $\int_{-1}^1 (x^3 + \frac{1}{1+x^2})\,dx$) implements Slide 4's rule: pair every combined calculation with an explicit domain or hypothesis check ($1 + x^2 \ge 1 > 0$ across $[0, 1]$ or $[-1, 1]$) and audit bounds or symmetry separately.</p>`,
          noteZh: String.raw`<p><strong>求导验算能查出什么、查不出什么（直通习题 12.7(4)）：</strong> 对 $H(x)$ 求导验证 $H'(x) = f(x)$ 能百分百拦截不定积分阶段的符号与常数倍错误；但<strong>单靠求导验算并不能保真定积分的最终数值</strong>！要确保定积分算对，还必须额外核查：① 被积函数在整个闭区间 $[a, b]$ 上是否连续无奇点；② 换元上下限是否同步变更为 $[1, 2]$；③ 下限代值算术是否准确（特别注意 $u = 1$ 代入 $u\log u - u$ 得 $0 - 1 = -1$，切勿随手当成 $0$ 扔掉！）。</p>
          <p><strong>官方 Week 4 Seminar 2（第 4/4 页 —— 组合计算核查点）：</strong> 习题 12.7（第 1 问先换元后分部算 $\int_0^1 x\log(1+x^2)\,dx$；第 2 问先奇偶拆分后反正切算 $\int_{-1}^1 (x^3 + \frac{1}{1+x^2})\,dx$）精准落实了第 4 页要求：每道组合计算题都必须附带显式的定义域或前提核查（如闭区间上 $1 + x^2 \ge 1 > 0$）以及换限或对称边界核验。</p>`,
          proofEn: String.raw`<p><strong>Differentiation Check of $H(x)$ &amp; Comparison with Direct Integration by Parts (Notes pp. 131–132):</strong></p>
          <ol>
            <li><strong>Direct verification of $H'(x) = x\log(1 + x^2)$ on $\mathbb{R}$:</strong> Let $H(x) = \frac{1}{2}\bigl((1 + x^2)\log(1 + x^2) - (1 + x^2)\bigr)$. Applying the Product Rule and Chain Rule ($\frac{d}{dx}\log(1 + x^2) = \frac{2x}{1 + x^2}$) gives
            $$H'(x) = \frac{1}{2}\left[2x\log(1 + x^2) + (1 + x^2)\cdot\frac{2x}{1 + x^2} - 2x\right] = \frac{1}{2}\bigl[2x\log(1 + x^2) + 2x - 2x\bigr] = x\log(1 + x^2).$$</li>
            <li><strong>Comparison — what happens if we integrate by parts first in $x$?</strong> Setting $U(x) = \log(1 + x^2)$ ($U'(x) = \frac{2x}{1 + x^2}$) and the standard choice $V'(x) = x \implies V(x) = \frac{x^2}{2}$ on $[0, 1]$ yields
            $$\int_0^1 x\log(1 + x^2)\,dx = \left[\frac{x^2}{2}\log(1 + x^2)\right]_0^1 - \int_0^1 \frac{x^3}{1 + x^2}\,dx = \frac{1}{2}\log 2 - \int_0^1 \left(x - \frac{x}{1 + x^2}\right)dx,$$
            which requires an extra algebraic division $\frac{x^3}{1+x^2} = x - \frac{x}{1+x^2}$ before giving $\frac{1}{2}\log 2 - \left[\frac{x^2}{2} - \frac{1}{2}\log(1+x^2)\right]_0^1 = \log 2 - \frac{1}{2}$.</li>
            <li><strong>Shifted-primitive shortcut:</strong> Notice that substituting $u = 1 + x^2$ <em>first</em> in Example 12.4 is equivalent to choosing the shifted antiderivative $\widetilde{V}(x) = \frac{x^2 + 1}{2}$ of $x$, which cancels $1 + x^2$ on the spot without polynomial division! The exact same principle powers <strong>2019–20 Q12(a)(i)</strong> ($\int 2x^3 e^{-x^2}\,dx$: substitute $u = x^2$ first to get $\int u e^{-u}\,du$). $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 12.4 原函数 $H(x)$ 的求导验算及与直接分部积分法的路线对比（讲义 pp. 131–132）：</strong></p>
          <ol>
            <li><strong>在 $\mathbb{R}$ 上对 $H(x)$ 求导验算：</strong> 设 $H(x) = \frac{1}{2}\bigl((1 + x^2)\log(1 + x^2) - (1 + x^2)\bigr)$。结合乘积法则与链式法则 $\frac{d}{dx}\log(1 + x^2) = \frac{2x}{1 + x^2}$，计算得：
            $$H'(x) = \frac{1}{2}\left[2x\log(1 + x^2) + (1 + x^2)\cdot\frac{2x}{1 + x^2} - 2x\right] = \frac{1}{2}\bigl[2x\log(1 + x^2) + 2x - 2x\bigr] = x\log(1 + x^2).$$</li>
            <li><strong>路线对比 —— 若不换元而直接对 $x$ 分部积分会怎样？</strong> 若取 $U(x) = \log(1 + x^2)\ \bigl(U' = \frac{2x}{1+x^2}\bigr)$ 与常规原函数 $V(x) = \frac{x^2}{2}$，在 $[0, 1]$ 上得：
            $$\int_0^1 x\log(1 + x^2)\,dx = \left[\frac{x^2}{2}\log(1 + x^2)\right]_0^1 - \int_0^1 \frac{x^3}{1 + x^2}\,dx = \frac{1}{2}\log 2 - \int_0^1 \left(x - \frac{x}{1 + x^2}\right)dx,$$
            中途会多出一个三次假分式 $\frac{x^3}{1+x^2}$，还需补做加一减一拆分 $\frac{x(x^2+1)-x}{1+x^2}$ 才能算出 $\log 2 - \frac{1}{2}$。</li>
            <li><strong>先换元降维的优越性：</strong> 例 12.4 先令 $u = 1 + x^2$ 换元（等价于直接分部时巧选平移原函数 $\widetilde{V}(x) = \frac{x^2 + 1}{2}$），一步消去了内层二次式，彻底省去了多项式除法！这一“先换元降维再分部”策略同样直击 <strong>2019–20 真题 Q12(a)(i)</strong>（$\int 2x^3 e^{-x^2}\,dx$ 先令 $u = x^2$ 化为 $\int u e^{-u}\,du$）。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "12.3",
      titleEn: "12.3 Course-Wide Synthesis: Limits, Derivatives, Taylor & Integrals",
      titleZh: "12.3 全书纵横贯通：极限、导数、泰勒与积分的逻辑网络",
      intuition: {
        en: String.raw`<p>Over twelve chapters, J1MFC has assembled one interconnected logical edifice: natural domains (Chapter 1) anchor sequence $\varepsilon$–$N$ limits (Chapter 2) and punctured $\varepsilon$–$\delta$ limits and continuity (Chapter 3), which in turn support derivatives and finite Taylor approximations with Lagrange remainders (Chapters 4–7), culminating in Darboux integrals, FTC, improper limits, and integration techniques (Chapters 8–12). Every failure mode in integration traces directly back to dropping an earlier hypothesis.</p>
        <p>Before reading the synthesis table below, test yourself on the course's signature three-way comparison: across $1_{\mathbb{Q}}(x)$ on $[0, 1]$, $e^{-x^2}$ on $[0, 1]$, and $\frac{1}{x - 1}$ on $[0, 2]$, which one fails Darboux integrability from the start, which one is integrable with an exact non-elementary primitive, and which one possesses an elementary primitive on either side of $1$ yet diverges across $[0, 2]$?</p>`,
        zh: String.raw`<p>纵览全书十二章，所有概念环环相扣构成一张严密的分析学逻辑网：第 1 章的自然定义域托起第 2 章的数列 $\varepsilon$–$N$ 极限与第 3 章的去心 $\varepsilon$–$\delta$ 极限和连续性，进而支撑起第 4–7 章的导数与带拉格朗日余项的有限阶泰勒逼近，最终汇聚于第 8–12 章的达布积分、微积分基本定理、反常积分与原函数技法。积分计算中的每一次翻车，追根溯源都对应着前序章节某条定理前提的失守。</p>
        <p>阅读下方总表前不妨先做一次自我检阅：把 $[0, 1]$ 上的 $1_{\mathbb{Q}}(x)$、$[0, 1]$ 上的 $e^{-x^2}$ 与 $[0, 2]$ 上的 $\frac{1}{x - 1}$ 并排放在一起——哪一个从达布上下和层面就不可积？哪一个正常可积且有精确原函数却无初等解析式？哪一个在奇点两侧都有初等原函数，跨奇点积分却依然发散？</p>`
      },
      concepts: [
        {
          type: "warning",
          labelEn: "Six Course-Wide Benchmarks & The Three-Way Integral Contrast Table (Lecture Notes pp. 133–134)",
          labelZh: "全书六大基准标尺梳理与三维核心对比表（讲义 pp. 133–134）",
          contentEn: String.raw`<p>Lecture Notes Section 12.3 (pp. 133–134 / PDF pp. 139–140) consolidates the entire module around <strong>six canonical benchmarks</strong> that test whether you track domains, quantifiers, and one-way implications accurately:</p>
          <ol>
            <li><strong>Domain of $\log|x|$ (Ch 1, 9, 10):</strong> Defined on $(-\infty, 0) \cup (0, \infty)$ (never at $0$); its derivative is $1/x$ on each open ray separately, and endpoint subtraction across $0$ is invalid.</li>
            <li><strong>$\varepsilon$–$N$ sequence proof for $a_n = 1/n$ ($n \in \mathbb{Z}_+$, Ch 2):</strong> Starting at $n \in \mathbb{Z}_+$ avoids $1/0$; given $\varepsilon > 0$ <em>first</em>, choose $N \in \mathbb{Z}_+$ with $N > 1/\varepsilon$ ($N$ may depend on $\varepsilon$, never $\varepsilon$ on $N$), so $n \ge N \implies |1/n - 0| = 1/n \le 1/N < \varepsilon$.</li>
            <li><strong>Punctured limit vs. value at a point (Ch 1, 3, 4):</strong> $\lim_{x\to 0}\frac{e^x - 1}{x} = (e^x)'|_{x=0} = 1$ even though $\frac{e^x - 1}{x}$ is undefined at $0$; assigning value $1$ at $0$ defines a <em>separate</em> continuous extension on $\mathbb{R}$.</li>
            <li><strong>Differentiability $\implies$ continuity, not conversely (Ch 3, 4):</strong> $|x|$ is continuous at $0$, yet its left and right difference quotients at $0$ are $-1$ and $+1$, so $|x|$ is not differentiable at $0$.</li>
            <li><strong>Accumulation of a discontinuous integrable function (Ch 8, 9):</strong> $\operatorname{sgn}(x)$ ($-1$ for $x < 0$, $0$ at $x = 0$, $+1$ for $x > 0$) is bounded and Riemann integrable on every $[-a, a]$, yet $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$ fails to be differentiable at the jump $x = 0$—showing why continuity of the integrand at $x$ is indispensable in FTC Part I.</li>
          </ol>
          <p>The sixth benchmark—the <strong>three-way integral contrast</strong> (Notes p. 134)—separates proper integrability, antiderivatives, elementary formulas, and improper convergence cleanly:</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>Function &amp; Interval</th>
                <th>Proper Riemann Integrable?</th>
                <th>Antiderivative Exists?</th>
                <th>Elementary Formula &amp; Integral Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$1_{\mathbb{Q}}(x)$ on $[0, 1]$</td>
                <td>No ($L = 0 \neq 1 = U$ for every partition $P$, Prop. 8.11)</td>
                <td>No on $(0, 1)$</td>
                <td>Bounded yet not in $\mathcal{R}([0, 1])$; $\int_0^1 1_{\mathbb{Q}}(x)\,dx$ does not exist.</td>
              </tr>
              <tr>
                <td>$e^{-x^2}$ on $[0, 1]$</td>
                <td>Yes (continuous on $[0, 1]$, Thm. 8.8)</td>
                <td>Yes on $\mathbb{R}$: $G(x) = \int_0^x e^{-t^2}\,dt$ (FTC I)</td>
                <td>No elementary primitive (Ex. 12.1); $\int_0^1 e^{-x^2}\,dx$ exists as an exact real number ($\approx 0.7468$).</td>
              </tr>
              <tr>
                <td>$\dfrac{1}{x - 1}$ on $[0, 2]$</td>
                <td>No (undefined &amp; unbounded at $x = 1 \in [0, 2]$)</td>
                <td>Yes on $(-\infty, 1)$ and $(1, \infty)$ separately</td>
                <td>Elementary primitive $\log|x - 1| + C_\pm$ on each side, proper on $[0, 1-\varepsilon]$ and $[1+\varepsilon, 2]$, <em>but</em> improper integral across $1$ diverges (Ex. 10.23).</td>
              </tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p>讲义第 12.3 节（pp. 133–134 / PDF pp. 139–140）提炼出贯穿全书的<strong>六大基准标尺</strong>，用以检验对定义域、量词次序与单向蕴含关系的掌握精度：</p>
          <ol>
            <li><strong>$\log|x|$ 的定义域边界（第 1, 9, 10 章）：</strong> 定义在 $(-\infty, 0) \cup (0, \infty)$ 上（在 $0$ 处无定义），在正负两开射线上导数分别为 $1/x$，绝不可跨越 $x = 0$ 做牛顿–莱布尼茨端点相减。</li>
            <li><strong>$a_n = 1/n\ (n \in \mathbb{Z}_+)$ 的 $\varepsilon$–$N$ 定义证明（第 2 章）：</strong> 下标取 $\mathbb{Z}_+$ 避开了 $1/0$；必须<em>先任给</em> $\varepsilon > 0$，<em>再据此选出</em>依赖 $\varepsilon$ 的 $N \in \mathbb{Z}_+\ (N > 1/\varepsilon)$，使得 $n \ge N \implies |1/n - 0| \le 1/N < \varepsilon$。</li>
            <li><strong>去心极限与单点赋值的分野（第 1, 3, 4 章）：</strong> 尽管 $\frac{e^x - 1}{x}$ 在 $x = 0$ 无定义，仍由导数定义得 $\lim_{x\to 0}\frac{e^x - 1}{x} = (e^x)'|_{x=0} = 1$；若在 $0$ 处补赋函数值 $1$，得到的是定义在 $\mathbb{R}$ 上的<em>另一个</em>连续延拓函数。</li>
            <li><strong>可导必连续，但连续未必可导（第 3, 4 章）：</strong> $|x|$ 在 $0$ 处连续，但左右差商分别为 $-1$ 与 $+1$，故在 $0$ 处不可导。</li>
            <li><strong>间断可积函数的变上限积分（第 8, 9 章）：</strong> 符号函数 $\operatorname{sgn}(x)$（$x < 0$ 取 $-1$，$x = 0$ 取 $0$，$x > 0$ 取 $1$）在任意 $[-a, a]$ 上有界可积，但其累积函数 $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$ 在跳跃点 $0$ 处不可导——直观印证了 FTC 第一部分为何必须要求被积函数在该点连续。</li>
          </ol>
          <p>第六大基准标尺——讲义 p. 134 的<strong>三维积分核心对比表</strong>——将正常可积性、原函数存在性、初等解析式与反常收敛性彻底理清：</p>
          <table class="course-table">
            <thead>
              <tr>
                <th>函数与考察区间</th>
                <th>是否正常黎曼可积？</th>
                <th>是否存在原函数？</th>
                <th>初等表达式与定积分/反常积分结局</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$[0, 1]$ 上的 $1_{\mathbb{Q}}(x)$</td>
                <td>否（任意分割恒有 $L = 0 \neq 1 = U$，命题 8.11）</td>
                <td>在 $(0, 1)$ 上不存在</td>
                <td>有界但不属于 $\mathcal{R}([0, 1])$；黎曼积分 $\int_0^1 1_{\mathbb{Q}}(x)\,dx$ 不存在。</td>
              </tr>
              <tr>
                <td>$[0, 1]$ 上的 $e^{-x^2}$</td>
                <td>是（闭区间连续必可积，定理 8.8）</td>
                <td>在 $\mathbb{R}$ 上存在：$G(x) = \int_0^x e^{-t^2}\,dt$（FTC I）</td>
                <td>无初等原函数（例 12.1）；$\int_0^1 e^{-x^2}\,dx$ 作为确定实数精确存在（$\approx 0.7468$）。</td>
              </tr>
              <tr>
                <td>$[0, 2]$ 上的 $\dfrac{1}{x - 1}$</td>
                <td>否（在内部点 $x = 1$ 无定义且无界）</td>
                <td>在 $(-\infty, 1)$ 与 $(1, \infty)$ 上各自存在</td>
                <td>两侧有初等原函数 $\log|x - 1| + C_\pm$，截断区间 $[0, 1-\varepsilon]$ 与 $[1+\varepsilon, 2]$ 上正常可积，<em>但</em>跨 $1$ 的反常积分发散（例 10.23）。</td>
              </tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<p><strong>The Irreversible Chain of Analysis:</strong> On a closed bounded interval $[a, b]$, memorise the strict one-way chain together with the counterexample that blocks every reverse arrow:</p>
          $$\text{Differentiable} \underset{\not\Leftarrow\ (|x|)}{\Longrightarrow} \text{Continuous} \underset{\not\Leftarrow\ (\operatorname{sgn} x)}{\Longrightarrow} \text{Riemann Integrable} \underset{\not\Leftarrow\ (1_{\mathbb{Q}})}{\Longrightarrow} \text{Bounded}.$$`,
          noteZh: String.raw`<p><strong>一张单向链条串起全书反例库：</strong> 在有界闭区间 $[a, b]$ 上，务必连同阻断逆命题的标准反例一起熟记以下严格单向蕴含链：</p>
          $$\text{可导} \underset{\not\Leftarrow\ (|x|)}{\Longrightarrow} \text{连续} \underset{\not\Leftarrow\ (\operatorname{sgn} x)}{\Longrightarrow} \text{黎曼可积} \underset{\not\Leftarrow\ (1_{\mathbb{Q}})}{\Longrightarrow} \text{有界}。$$`
        },
        {
          type: "example",
          labelEn: "Example 12.8 — Finite Taylor Approximation, Lagrange Error Bound & Accumulation Taylor Bridge (p. 134 & 2023–24 Q3b)",
          labelZh: "例 12.8 —— 有限阶泰勒多项式与拉格朗日误差界、及非初等累积函数的泰勒展开（讲义 p. 134 及 2023–24 Q3b）",
          contentEn: String.raw`<p>Alongside Riemann sums (Example 12.2), Chapter 7's Taylor polynomials provide J1MFC's second quantitative approximation engine—this time accompanied by high-order derivative error control. In <strong>Example 12.8 (Notes p. 134 / PDF p. 140)</strong>, for $f(x) = e^x$ (where $f^{(k)}(0) = 1$ for all $k \in \mathbb{N}$), the degree-three Maclaurin polynomial is</p>
          $$T_3(x) = T_3[f; 0](x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}.$$
          <p>By Taylor's Theorem with Lagrange remainder (Theorem 7.9), for any $0 < x \le 0.1$ there exists $\xi \in (0, x)$ such that $e^x = T_3(x) + R_3(x)$ with $R_3(x) = \frac{e^\xi x^4}{4!}$. Since $e^\xi < e$ on $(0, 0.1)$, setting $x = 0.1$ ($T_3(0.1) = \frac{6631}{6000} = 1.105166\dots$) certifies five-decimal accuracy:</p>
          $$\bigl|e^{0.1} - T_3(0.1)\bigr| \le \frac{e(0.1)^4}{4!} = \frac{e}{240000} < 1.14 \times 10^{-5}.$$
          <p><strong>Bridge to Non-Elementary Integrals (2023–24 Q3(b)):</strong> Combining FTC Part I with Taylor's Theorem lets us expand accumulation functions like $G(x) = \int_0^x e^{-t^2}\,dt$ or $f(x) = \int_1^x e^{s^2}\,ds$ around any centre $x_0$ without ever needing an elementary primitive—because $f(x_0) = 0$ and $f'(x) = e^{x^2}$ supply all higher derivatives $f^{(k)}(x_0)$ directly!</p>`,
          contentZh: String.raw`<p>除有限黎曼和（例 12.2）外，第 7 章的有限阶泰勒多项式提供了本课程第二台带严格误差认证的定量逼近引擎。在讲义<strong>例 12.8（p. 134 / PDF p. 140）</strong>中，对 $f(x) = e^x$（任意阶导数满足 $f^{(k)}(0) = 1$），其三阶麦克劳林多项式为：</p>
          $$T_3(x) = T_3[f; 0](x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}.$$
          <p>由带拉格朗日余项的泰勒定理（定理 7.9），对任意 $0 < x \le 0.1$，存在介点 $\xi \in (0, x)$ 使得 $e^x = T_3(x) + R_3(x)$，其中 $R_3(x) = \frac{e^\xi x^4}{4!}$。利用 $(0, 0.1)$ 上 $e^\xi < e$，代入 $x = 0.1$（$T_3(0.1) = \frac{6631}{6000} = 1.105166\dots$）立得小数点后近五位的严格误差保证：</p>
          $$\bigl|e^{0.1} - T_3(0.1)\bigr| \le \frac{e(0.1)^4}{4!} = \frac{e}{240000} < 1.14 \times 10^{-5}.$$
          <p><strong>与非初等变限积分的强强联合（对标 2023–24 真题 Q3(b)）：</strong> 将 FTC 第一部分与泰勒定理联手，即使 $G(x) = \int_0^x e^{-t^2}\,dt$ 或 $f(x) = \int_1^x e^{s^2}\,ds$ 没有初等原函数，也能由 $f(x_0) = 0$ 及 $f'(x) = e^{x^2}$ 逐阶求导算出全部泰勒系数与显式拉格朗日余项！</p>`,
          noteEn: String.raw`<p><strong>Approximation vs. Identity &amp; 2023–24 Examiner Feedback:</strong> Never write $e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$ without $+ R_3(x)$ (or $+ O(x^4)$ as $x \to 0$): $T_3(x)$ is a cubic polynomial, whereas $e^x$ is non-polynomial and grows faster than $x^3$ as $x \to \infty$. In <strong>2023–24 Q3(b) Examiner Feedback</strong>, markers flagged two major mark-losers: failing to state <em>where the remainder point $\xi$ lies</em> (strictly between $x_0$ and $x$), and failing to differentiate $\int_1^x e^{s^2}\,ds$ via FTC Part I before setting $x = 1$.</p>`,
          noteZh: String.raw`<p><strong>近似式与恒等式的界限 &amp; 2023–24 考官 Feedback 警示：</strong> 绝不可漏掉余项直接写 $e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$——右端只是三次多项式，而 $e^x$ 并非多项式，只在含余项 $R_3(x)$（或 $x \to 0$ 时 $+ O(x^4)$）时等号才精确成立。此外，<strong>2023–24 真题 Q3(b) 考官 Feedback</strong> 重点指出了两大失分重灾区：① 写出余项却漏掉说明<em>介点 $\xi$ 位于 $x_0$ 与 $x$ 之间</em>；② 面对 $\int_1^x e^{s^2}\,ds$ 不会用 FTC I 求导，或在代 $x = 1$ 时算错初值 $\int_1^1 e^{s^2}\,ds = 0$。</p>`,
          proofEn: String.raw`<p><strong>1. Step-by-Step Verification of Example 12.8 (Notes p. 134):</strong></p>
          <ol>
            <li><strong>Matching derivatives at $a = 0$:</strong> For $f(x) = e^x$, induction gives $f^{(k)}(x) = e^x$ and $f^{(k)}(0) = e^0 = 1$ for every $k \in \mathbb{N}$. By Definition 7.1, $T_3[f; 0](x) = \sum_{k=0}^3 \frac{1}{k!}x^k = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$, so $T_3(0.1) = 1 + 0.1 + 0.005 + \frac{0.001}{6} = \frac{6631}{6000} \approx 1.105167$.</li>
            <li><strong>Bounding the Lagrange remainder at $x = 0.1$:</strong> Since $f \in C^\infty(\mathbb{R})$, Theorem 7.9 gives $\xi \in (0, 0.1)$ with $R_3(0.1) = \frac{f^{(4)}(\xi)}{4!}(0.1)^4 = \frac{e^\xi}{24}\cdot 10^{-4}$. Because $\exp$ is strictly increasing on $\mathbb{R}$ and $0 < \xi < 0.1 < 1$, we have $0 < e^\xi < e^1 = e < 2.72$, hence
            $$\bigl|e^{0.1} - T_3(0.1)\bigr| = \frac{e^\xi}{24}\times 10^{-4} < \frac{2.72}{24}\times 10^{-4} = 1.1333\dots \times 10^{-5} < 1.14 \times 10^{-5}$$
            (even using the cruder rational bound $e < 3$ without decimals immediately certifies error $< \frac{3}{24}\times 10^{-4} = 1.25 \times 10^{-5}$).</li>
          </ol>
          <p><strong>2. Worked Benchmark — Taylor Expansion of $f(x) = \int_1^x e^{s^2}\,ds$ about $x_0 = 1$ (2023–24 Q3(b)(iii)):</strong></p>
          <ol>
            <li><strong>Derivatives at $x_0 = 1$ via FTC Part I &amp; Product/Chain Rules:</strong> First, $f(1) = \int_1^1 e^{s^2}\,ds = 0$. Since $s \mapsto e^{s^2}$ is continuous on $\mathbb{R}$, FTC Part I gives $f'(x) = e^{x^2}$ for all $x \in \mathbb{R}$, hence $f'(1) = e^1 = e$. Differentiating twice more gives $f''(x) = 2x e^{x^2}$ ($f''(1) = 2e$) and $f'''(x) = (2 + 4x^2)e^{x^2}$.</li>
            <li><strong>Degree-2 Taylor polynomial &amp; Lagrange remainder:</strong> Writing $x = 1 + t$ ($t = x - 1$), we obtain
            $$T_2[f; 1](1 + t) = f(1) + f'(1)t + \frac{f''(1)}{2!}t^2 = e t + e t^2 = e(x - 1) + e(x - 1)^2,$$
            and for $t \neq 0$, Taylor's Theorem (Theorem 7.9) guarantees some $\xi$ strictly between $1$ and $1 + t$ such that $f(1 + t) = e t + e t^2 + R_2[f; 1](1 + t)$ with
            $$R_2[f; 1](1 + t) = \frac{f'''(\xi)}{3!}t^3 = \frac{(2 + 4\xi^2)e^{\xi^2}}{6}t^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}(x - 1)^3$$
            (at $t = 0$, both sides equal $0$ trivially). $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>1. 例 12.8 分步推导与无计算器有理上界验证（讲义 p. 134）：</strong></p>
          <ol>
            <li><strong>在 $a = 0$ 处匹配各阶导数：</strong> 对 $f(x) = e^x$，任意 $k \in \mathbb{N}$ 均有 $f^{(k)}(x) = e^x$ 且 $f^{(k)}(0) = 1$。按定义 7.1 得 $T_3[f; 0](x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$，代入 $x = 0.1$ 得 $T_3(0.1) = \frac{6631}{6000} \approx 1.105167$。</li>
            <li><strong>估计 $x = 0.1$ 处的拉格朗日余项：</strong> 由定理 7.9，存在 $\xi \in (0, 0.1)$ 使 $R_3(0.1) = \frac{e^\xi}{4!}(0.1)^4 = \frac{e^\xi}{24}\times 10^{-4}$。因指数函数严格递增且 $0 < \xi < 0.1 < 1$，故 $0 < e^\xi < e < 2.72$，从而
            $$\bigl|e^{0.1} - T_3(0.1)\bigr| < \frac{2.72}{24}\times 10^{-4} = 1.1333\dots \times 10^{-5} < 1.14 \times 10^{-5}$$
            （考场上即便不记 $e$ 的小数，直接放大为 $e < 3$ 也能口算出严格上界 $\frac{3}{24}\times 10^{-4} = 1.25 \times 10^{-5}$）。</li>
          </ol>
          <p><strong>2. 变上限积分泰勒展开完整示范 —— $f(x) = \int_1^x e^{s^2}\,ds$ 在 $x_0 = 1$ 处的二阶展开（2023–24 真题 Q3(b)(iii)）：</strong></p>
          <ol>
            <li><strong>由 FTC I 与链式/乘积法则求 $x_0 = 1$ 处各阶导数：</strong> 首先 $f(1) = \int_1^1 e^{s^2}\,ds = 0$。因 $e^{s^2}$ 在 $\mathbb{R}$ 连续，由 FTC I 知在 $\mathbb{R}$ 上 $f'(x) = e^{x^2}$，故 $f'(1) = e$；继续求导得 $f''(x) = 2x e^{x^2}$（故 $f''(1) = 2e$）及三阶导数 $f'''(x) = (2 + 4x^2)e^{x^2}$。</li>
            <li><strong>组装二阶泰勒多项式与显式拉格朗日余项：</strong> 记 $t = x - 1$（即 $x = 1 + t$），代入系数公式得
            $$T_2[f; 1](1 + t) = 0 + e t + \frac{2e}{2!}t^2 = e t + e t^2 = e(x - 1) + e(x - 1)^2;$$
            当 $t \neq 0$ 时，由泰勒定理（定理 7.9）存在严格介于 $1$ 与 $1 + t$ 之间的实数 $\xi$，使得余项为
            $$R_2[f; 1](1 + t) = \frac{f'''(\xi)}{3!}t^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}t^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}(x - 1)^3$$
            （当 $t = 0$ 时余项为 $0$，等式平凡成立）。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Past-Exam Capstone Theorems — Integral Cesàro Mean (2018–19 Q12b) & Riemann–Lebesgue Lemma (2019–20 Q12b)",
          labelZh: "历年综合分析压轴定理 —— 积分型 Cesàro 平均定理（2018–19 Q12b）与黎曼–勒贝格引理（2019–20 Q12b）",
          contentEn: String.raw`<p>Two celebrated synthesis theorems appeared as the final proof challenges on past J1RAC/J1RA examination papers, each uniting Chapter 3/2 $\varepsilon$-limit arguments with Chapter 8's Riemann integral properties without assuming differentiability or continuity where none is given:</p>
          <ul>
            <li><strong>Theorem A — Integral Cesàro Mean (2018–19 Section B Part 3 · Question 12(b) [4 marks]):</strong> Let $f : [0, \infty) \to \mathbb{R}$ be Riemann integrable on $[0, b]$ for every $b > 0$, and suppose $\lim_{x \to \infty} f(x) = a \in \mathbb{R}$. Then the running integral average converges to the same limit:
            $$\lim_{x \to \infty} \frac{1}{x}\int_0^x f(t)\,dt = a.$$
            <em>(Mechanism: lock $|f(t) - a| < \varepsilon/2$ for $t \ge A$, and split $[0, x] = [0, A] \cup [A, x]$; dividing the fixed finite transient $\int_0^A (f(t) - a)\,dt$ by $x$ sends it to $0$ as $x \to \infty$. Note the converse is FALSE: $f(t) = \cos t$ has $\frac{1}{x}\int_0^x \cos t\,dt = \frac{\sin x}{x} \to 0$, whereas $\lim_{x\to\infty}\cos x$ does not exist!)</em></li>
            <li><strong>Theorem B — Riemann–Lebesgue Lemma for $\mathcal{R}([a, b])$ (2019–20 Section D · Question 12(b) [4 marks]):</strong> If $f$ is Riemann integrable on $[a, b] \subset \mathbb{R}$ ($a < b$), then high-frequency sinusoidal oscillation averages out to zero:
            $$\lim_{n \to \infty} \int_a^b f(x)\sin(nx)\,dx = 0 \qquad \left(\text{and identically } \lim_{n \to \infty} \int_a^b f(x)\cos(nx)\,dx = 0\right).$$
            <em>(Mechanism: use Theorem 8.5 to fix one partition $P$ whose oscillation sum $\sum_{k=1}^m \omega_k \Delta x_k < \varepsilon/2$ approximates $f$ by constant floors $m_k$, then bound each explicit step integral $\left|\int_{x_{k-1}}^{x_k} m_k\sin(nx)\,dx\right| \le \frac{2|m_k|}{n} \to 0$ as $n \to \infty$.)</em></li>
          </ul>`,
          contentZh: String.raw`<p>在历年 J1RAC 期末压轴证明题中，有两道将第 2–3 章 $\varepsilon$ 极限语言与第 8 章黎曼积分性质深度结合的经典压轴证明定理（均不在题设之外额外假设连续性或可导性）：</p>
          <ul>
            <li><strong>压轴定理一 —— 积分型 Cesàro 平均定理（2018–19 Section B Part 3 · 第 12(b) 题 [4 分]）：</strong> 设 $f : [0, \infty) \to \mathbb{R}$ 在每个有限闭区间 $[0, b]\ (b > 0)$ 上黎曼可积，且存在 $a \in \mathbb{R}$ 使得 $\lim_{x \to \infty} f(x) = a$。则 $f$ 在 $[0, x]$ 上的积分均值同样收敛于 $a$：
            $$\lim_{x \to \infty} \frac{1}{x}\int_0^x f(t)\,dt = a.$$
            <em>（核心机制：取阈值 $A$ 使 $t \ge A$ 时 $|f(t) - a| < \varepsilon/2$，将积分拆为 $[0, A]$ 与 $[A, x]$ 两段——前段是固定常数，除以 $x \to \infty$ 后趋于 $0$；后段均值离 $a$ 不超过 $\varepsilon/2$。注意逆命题不成立：取 $f(t) = \cos t$，有 $\frac{1}{x}\int_0^x \cos t\,dt = \frac{\sin x}{x} \to 0$，但 $\lim_{x\to\infty}\cos x$ 不存在！）</em></li>
            <li><strong>压轴定理二 —— 黎曼可积函数的黎曼–勒贝格引理（2019–20 Section D · 第 12(b) 题 [4 分]）：</strong> 设函数 $f$ 在闭区间 $[a, b]\ (a < b)$ 上黎曼可积，则高频正弦振荡与 $f$ 相乘后的定积分必趋于零：
            $$\lim_{n \to \infty} \int_a^b f(x)\sin(nx)\,dx = 0 \qquad \left(\text{同理亦有 } \lim_{n \to \infty} \int_a^b f(x)\cos(nx)\,dx = 0\right).$$
            <em>（核心机制：由达布判据定理 8.5 固定一个分割 $P$ 使振幅和 $\sum_{k=1}^m \omega_k \Delta x_k < \varepsilon/2$，用各段下确界常值阶梯 $m_k$ 逼近 $f(x)$，再对每段常值乘 $\sin(nx)$ 直接积出 $\left|\int_{x_{k-1}}^{x_k} m_k\sin(nx)\,dx\right| \le \frac{2|m_k|}{n} \to 0$。）</em></li>
          </ul>`,
          noteEn: String.raw`<p><strong>Examiner Feedback &amp; Mathematical Pitfall Warnings — Why Calculus Shortcuts Fail Here!</strong> Official Examiner Feedback noted that <em>2018–19 Q12(b)</em> was "very badly answered" (the essential trick being to pick $A$ with $|f(t) - a| < \varepsilon/2$ for $t > A$ and split $[0, x] = [0, A] \cup [A, x]$) and that most students who attempted <em>2019–20 Q12(b)</em> "did not answer it correctly" (the key being the Riemann integrability criterion for $f$). <strong>Mathematical Pitfall Warning:</strong> Never apply L'Hôpital's Rule to $\frac{\int_0^x f(t)\,dt}{x}$—$f$ is NOT assumed continuous so $\int_0^x f(t)\,dt$ need not be differentiable (recall $\operatorname{sgn}$), and when $a = 0$ (e.g. $f(t) = e^{-t}$) the numerator stays bounded instead of $\to \pm\infty$! Likewise, never integrate $\int_a^b f(x)\sin(nx)\,dx$ by parts with $u = f(x)$, because $f \in \mathcal{R}([a, b])$ need not be differentiable (or even continuous)!</p>`,
          noteZh: String.raw`<p><strong>考官 Feedback 实录与数学误区警示 —— 为什么这里严禁套洛必达法则与分部积分？</strong> 官方考官 Feedback 指出 <em>2018–19 Q12(b)</em> 答题情况“极差（very badly answered）”，破局关键在于先找阈值 $A$ 使 $t > A$ 时 $|f(t) - a| < \varepsilon/2$ 再拆分为 $[0, A] \cup [A, x]$；而 <em>2019–20 Q12(b)</em> 选做者大多未能答对，核心在于利用 $f$ 的黎曼可积性判据。<strong>数学误区警示：</strong> 切勿对 $\frac{\int_0^x f(t)\,dt}{x}$ 强套洛必达法则——① 题设只给 $f$ 可积而未给连续，分子 $\int_0^x f(t)\,dt$ 未必可导；② 当 $a = 0$ 时（如 $f(t) = e^{-t}$）分子收敛于 $1$，根本不是 $\infty/\infty$ 型！同理，题设仅知 $f \in \mathcal{R}([a, b])$ 而非 $C^1([a, b])$，$f'(x)$ 完全可能不存在，强套分部积分 $u = f(x)$ 当场失效，唯有达布阶梯逼近法通行无阻！</p>`,
          proofEn: String.raw`<p><strong>1. Rigorous $\varepsilon$–$R$ Proof of the Integral Cesàro Mean Theorem (2018–19 Q12(b) [4 marks]):</strong></p>
          <ol>
            <li><strong>Locking the tail $|f(t) - a| < \varepsilon/2$ (Definition 3.35):</strong> Let $\varepsilon > 0$. Since $\lim_{t\to\infty} f(t) = a$, applying Definition 3.35 with tolerance $\frac{\varepsilon}{2} > 0$ yields $R_0 \in \mathbb{R}$ such that $|f(t) - a| < \frac{\varepsilon}{2}$ for all $t > R_0$. Define $A := \max\{1, R_0 + 1\} > 0$; then $A > R_0$, so $|f(t) - a| < \frac{\varepsilon}{2}$ holds for <em>every</em> $t \ge A$.</li>
            <li><strong>Splitting $[0, x] = [0, A] \cup [A, x]$ via linearity &amp; additivity (Theorem 8.13):</strong> For any $x > A$, since $\frac{1}{x}\int_0^x a\,dt = a$ (Example 8.6) and $f - a \in \mathcal{R}([0, x])$, we decompose
            $$\frac{1}{x}\int_0^x f(t)\,dt - a = \frac{1}{x}\int_0^x \bigl(f(t) - a\bigr)\,dt = \frac{1}{x}\int_0^A \bigl(f(t) - a\bigr)\,dt + \frac{1}{x}\int_A^x \bigl(f(t) - a\bigr)\,dt.$$</li>
            <li><strong>Bounding the fixed head and the tail (Eq. 8.4):</strong> Set the non-negative constant $I_A := \left|\int_0^A \bigl(f(t) - a\bigr)\,dt\right| \ge 0$ (independent of $x$). On $[A, x]$, $|f(t) - a| \le \frac{\varepsilon}{2}$ everywhere, so Eq. (8.4) gives $\left|\int_A^x (f(t) - a)\,dt\right| \le \frac{\varepsilon}{2}(x - A)$, hence $\left|\frac{1}{x}\int_A^x (f(t) - a)\,dt\right| \le \frac{\varepsilon}{2}\cdot\frac{x - A}{x} < \frac{\varepsilon}{2}$ (since $A > 0 \implies \frac{x - A}{x} < 1$).</li>
            <li><strong>Choosing $R$ to make total error $< \varepsilon$:</strong> Define $R := \max\!\left\{A,\, \frac{2 I_A}{\varepsilon}\right\} > 0$. For every $x > R$, we have $x > A$ and $\frac{I_A}{x} < \frac{\varepsilon}{2}$ (which also holds trivially if $I_A = 0$). By the Triangle Inequality,
            $$\left|\frac{1}{x}\int_0^x f(t)\,dt - a\right| \le \frac{I_A}{x} + \frac{\varepsilon}{2}\cdot\frac{x - A}{x} < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,$$
            proving $\lim_{x\to\infty}\frac{1}{x}\int_0^x f(t)\,dt = a$ by Definition 3.35.</li>
          </ol>
          <p><strong>2. Rigorous $\varepsilon$–$N$ Darboux-Oscillation Proof of the Riemann–Lebesgue Lemma (2019–20 Q12(b) [4 marks]):</strong></p>
          <ol>
            <li><strong>Fixing a low-oscillation partition $P$ (Theorem 8.5):</strong> Let $\varepsilon > 0$. Since $f \in \mathcal{R}([a, b])$, $f$ is bounded: choose $M > 0$ with $|f(x)| \le M$ on $[a, b]$. By the Darboux Criterion (Theorem 8.5), there exists a partition $P = \{x_0, x_1, \dots, x_m\}$ of $[a, b]$ ($m \in \mathbb{Z}_+$) such that $\sum_{k=1}^m \omega_k \Delta x_k < \frac{\varepsilon}{2}$, where $m_k = \inf_{[x_{k-1}, x_k]} f$, $M_k = \sup_{[x_{k-1}, x_k]} f$, $\omega_k = M_k - m_k$, and $\Delta x_k = x_k - x_{k-1}$.</li>
            <li><strong>Subtracting and adding the lower-sum step values $m_k$:</strong> (Note that $x \mapsto f(x)\sin(nx)$ is Riemann integrable on $[a, b]$—as presupposed by the problem statement and verifiable via Darboux's Criterion from $|f(x)\sin(nx) - f(y)\sin(ny)| \le |f(x) - f(y)| + M|\sin(nx) - \sin(ny)|$.) For each $n \in \mathbb{Z}_+$, linearity and interval additivity across $P$ (Theorem 8.13) split the integral into an oscillation error plus $m$ elementary trigonometric integrals:
            $$\int_a^b f(x)\sin(nx)\,dx = \sum_{k=1}^m \int_{x_{k-1}}^{x_k} \bigl(f(x) - m_k\bigr)\sin(nx)\,dx + \sum_{k=1}^m m_k \int_{x_{k-1}}^{x_k} \sin(nx)\,dx.$$</li>
            <li><strong>Bounding the first sum uniformly in $n$:</strong> On $[x_{k-1}, x_k]$, $0 \le f(x) - m_k \le \omega_k$ and $|\sin(nx)| \le 1$, so $\bigl|(f(x) - m_k)\sin(nx)\bigr| \le \omega_k$. By Eq. (8.4) and the Triangle Inequality,
            $$\left|\sum_{k=1}^m \int_{x_{k-1}}^{x_k} \bigl(f(x) - m_k\bigr)\sin(nx)\,dx\right| \le \sum_{k=1}^m \omega_k \Delta x_k < \frac{\varepsilon}{2} \qquad \forall n \in \mathbb{Z}_+.$$</li>
            <li><strong>Bounding the oscillating step sum for $n \ge N$:</strong> By Newton–Leibniz (Theorem 9.3), $\int_{x_{k-1}}^{x_k} \sin(nx)\,dx = \left[-\frac{\cos(nx)}{n}\right]_{x_{k-1}}^{x_k} = \frac{\cos(nx_{k-1}) - \cos(nx_k)}{n}$, whose modulus is at most $\frac{2}{n}$. Since $|m_k| \le M$ for every $1 \le k \le m$, we have $\left|\sum_{k=1}^m m_k \int_{x_{k-1}}^{x_k} \sin(nx)\,dx\right| \le \sum_{k=1}^m M\cdot\frac{2}{n} = \frac{2mM}{n}$. Choose $N \in \mathbb{Z}_+$ with $N > \frac{4mM}{\varepsilon}$ ( keeping $P$ and $m$ fixed! ). For all $n \ge N$, $\frac{2mM}{n} \le \frac{2mM}{N} < \frac{\varepsilon}{2}$, so
            $$\left|\int_a^b f(x)\sin(nx)\,dx\right| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,$$
            completing the proof that $\lim_{n\to\infty}\int_a^b f(x)\sin(nx)\,dx = 0$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>1. 积分型 Cesàro 平均定理的严格 $\varepsilon$–$R$ 证明（2018–19 真题 Q12(b) [4 分]）：</strong></p>
          <ol>
            <li><strong>用极限定义锁住无穷远尾部（定义 3.35）：</strong> 任给 $\varepsilon > 0$。由 $\lim_{t\to\infty} f(t) = a$，对精度 $\frac{\varepsilon}{2} > 0$ 存在 $R_0 \in \mathbb{R}$ 使 $t > R_0 \implies |f(t) - a| < \frac{\varepsilon}{2}$。取固定正数 $A := \max\{1, R_0 + 1\} > 0$，则因 $A > R_0$，对<em>一切</em> $t \ge A$（含左端点 $t = A$）均有 $|f(t) - a| < \frac{\varepsilon}{2}$。</li>
            <li><strong>将 $a$ 并入积分并拆分为 $[0, A] \cup [A, x]$（定理 8.13）：</strong> 对任意 $x > A$，利用常值积分 $\frac{1}{x}\int_0^x a\,dt = a$（例 8.6）以及线性性与区间可加性，恒等变形为：
            $$\frac{1}{x}\int_0^x f(t)\,dt - a = \frac{1}{x}\int_0^x \bigl(f(t) - a\bigr)\,dt = \frac{1}{x}\int_0^A \bigl(f(t) - a\bigr)\,dt + \frac{1}{x}\int_A^x \bigl(f(t) - a\bigr)\,dt.$$</li>
            <li><strong>分别估计有限前段与无穷远尾段（估计式 8.4）：</strong> 记非负常数 $I_A := \left|\int_0^A \bigl(f(t) - a\bigr)\,dt\right| \ge 0$（仅依赖已固定的 $A$，与 $x$ 无关）。在闭区间 $[A, x]$ 上处处有 $|f(t) - a| \le \frac{\varepsilon}{2}$，调用式 (8.4) 得 $\left|\frac{1}{x}\int_A^x (f(t) - a)\,dt\right| \le \frac{\varepsilon}{2}\cdot\frac{x - A}{x} < \frac{\varepsilon}{2}$（因 $A > 0 \implies \frac{x - A}{x} < 1$）。</li>
            <li><strong>取定总阈值 $R$ 完成拼合：</strong> 令 $R := \max\!\left\{A,\, \frac{2 I_A}{\varepsilon}\right\} > 0$。对任意 $x > R$，同时满足 $x > A$ 且 $\frac{I_A}{x} < \frac{\varepsilon}{2}$（即便 $I_A = 0$，亦有 $0 < \frac{\varepsilon}{2}$ 严格成立）。由三角不等式得：
            $$\left|\frac{1}{x}\int_0^x f(t)\,dt - a\right| \le \frac{I_A}{x} + \frac{\varepsilon}{2}\cdot\frac{x - A}{x} < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,$$
            由无穷远函数极限定义 3.35 知 $\lim_{x\to\infty}\frac{1}{x}\int_0^x f(t)\,dt = a$。</li>
          </ol>
          <p><strong>2. 黎曼–勒贝格引理的严格 $\varepsilon$–$N$ 达布振幅证明（2019–20 真题 Q12(b) [4 分]）：</strong></p>
          <ol>
            <li><strong>先固定使振幅和小于 $\varepsilon/2$ 的分割 $P$（定理 8.5）：</strong> 任给 $\varepsilon > 0$。因 $f \in \mathcal{R}([a, b])$，故 $f$ 有界，取常数 $M > 0$ 使 $[a, b]$ 上 $|f(x)| \le M$。由达布判据（定理 8.5），存在某个<em>固定</em>分割 $P = \{x_0, x_1, \dots, x_m\}\ (m \in \mathbb{Z}_+)$ 使得 $\sum_{k=1}^m \omega_k \Delta x_k < \frac{\varepsilon}{2}$，其中 $m_k = \inf_{[x_{k-1},x_k]} f,\ M_k = \sup_{[x_{k-1},x_k]} f,\ \omega_k = M_k - m_k$。</li>
            <li><strong>引入阶梯下确界 $m_k$ 做加减拆分（定理 8.13）：</strong>（注：乘积函数 $x \mapsto f(x)\sin(nx)$ 在 $[a, b]$ 上的黎曼可积性已由题设预设，亦可由 $|f(x)\sin(nx) - f(y)\sin(ny)| \le |f(x) - f(y)| + M|\sin(nx) - \sin(ny)|$ 结合达布判据直接验证。）对任意 $n \in \mathbb{Z}_+$，沿分割 $P$ 拆分区间并加减 $m_k\sin(nx)$：
            $$\int_a^b f(x)\sin(nx)\,dx = \sum_{k=1}^m \int_{x_{k-1}}^{x_k} \bigl(f(x) - m_k\bigr)\sin(nx)\,dx + \sum_{k=1}^m m_k \int_{x_{k-1}}^{x_k} \sin(nx)\,dx.$$</li>
            <li><strong>对一切 $n$ 一致控制振幅逼近误差：</strong> 在 $[x_{k-1}, x_k]$ 上有 $0 \le f(x) - m_k \le \omega_k$ 且 $|\sin(nx)| \le 1$，故 $\bigl|(f(x) - m_k)\sin(nx)\bigr| \le \omega_k$。对每段应用式 (8.4) 并结合三角不等式，对任意 $n \in \mathbb{Z}_+$ 恒有：
            $$\left|\sum_{k=1}^m \int_{x_{k-1}}^{x_k} \bigl(f(x) - m_k\bigr)\sin(nx)\,dx\right| \le \sum_{k=1}^m \omega_k \Delta x_k < \frac{\varepsilon}{2}.$$</li>
            <li><strong>算出常值阶梯正弦积分并取定 $N$：</strong> 由牛顿–莱布尼茨公式，$\int_{x_{k-1}}^{x_k} \sin(nx)\,dx = \frac{\cos(nx_{k-1}) - \cos(nx_k)}{n}$，其绝对值不超过 $\frac{2}{n}$。结合 $|m_k| \le M$，第二项和式满足 $\left|\sum_{k=1}^m m_k \int_{x_{k-1}}^{x_k} \sin(nx)\,dx\right| \le \sum_{k=1}^m M\cdot\frac{2}{n} = \frac{2mM}{n}$。注意此时分割段数 $m$ 已随 $\varepsilon$ 固定不变，故可取正整数 $N > \frac{4mM}{\varepsilon}$；当 $n \ge N$ 时 $\frac{2mM}{n} < \frac{\varepsilon}{2}$，两项合并得
            $$\left|\int_a^b f(x)\sin(nx)\,dx\right| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,$$
            由定义 2.2 即证 $\lim_{n\to\infty}\int_a^b f(x)\sin(nx)\,dx = 0$。 $\square$</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-12-3",
      sourceEn: "Lecture Notes Exercise 12.3 (Existence and the form of an answer, p. 130 / PDF p. 136 — Parts 1–3 · Week 4 Seminar 2 Slide 4/4 Reserve Discussion)",
      sourceZh: "讲义习题 12.3（积分存在性与答案形式：高斯原函数、狄利克雷对比与八等分黎曼和，第 130 页 / PDF p. 136 —— 第 1–3 问全解 · Week 4 Seminar 2 第 4/4 页 Reserve 备选讨论）",
      questionEn: String.raw`<ol>
        <li>Assume the stated fact that $e^{-x^2}$ has no elementary antiderivative. Explain why its integral on $[0, 1]$ nevertheless exists, and construct an antiderivative using FTC Part I.</li>
        <li>Compare $e^{-x^2}$ on $[0, 1]$ with $1_{\mathbb{Q}}$ there, where $1_{\mathbb{Q}}(x)$ is $1$ for rational $x$ and $0$ otherwise. Which is Riemann integrable? Justify the second classification using Darboux sums.</li>
        <li>Write a Riemann sum using the right endpoints of eight equal intervals for $\int_0^1 e^{-x^2}\,dx$. Explain the distinction between that finite approximation and the limit of the sums.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>承认讲义给出的事实：$e^{-x^2}$ 没有初等原函数。解释为何它在 $[0, 1]$ 上的定积分依然存在，并利用微积分基本定理第一部分（FTC Part I）构造它的一个原函数。</li>
        <li>对比 $[0, 1]$ 上的 $e^{-x^2}$ 与 $1_{\mathbb{Q}}$（其中 $x$ 为有理数时 $1_{\mathbb{Q}}(x) = 1$，否则为 $0$）。哪一个是黎曼可积的？请用达布和严格证明第二个函数的分类结论。</li>
        <li>使用八等分区间的右端点写出逼近 $\int_0^1 e^{-x^2}\,dx$ 的黎曼和，并阐明这一有限近似值与黎曼和极限之间的本质区别。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 2 Slide 4/4 — Reserve Discussion):</strong> Strictly distinguish three separate concepts—existence of the definite integral (governed by continuity and Darboux sums), existence of an antiderivative ($G(x) = \int_0^x e^{-t^2}\,dt$ via FTC Part I), and whether that antiderivative admits an elementary closed form.</p>
      <ol>
        <li><strong>Existence &amp; FTC Part I antiderivative of $e^{-x^2}$:</strong> Because $x \mapsto -x^2$ and $u \mapsto e^u$ are continuous on $\mathbb{R}$, their composition $x \mapsto e^{-x^2}$ is continuous on $\mathbb{R}$ (Theorem 3.24), hence continuous on the closed bounded interval $[0, 1]$. By Theorem 8.8, every continuous function on $[0, 1]$ is Riemann integrable, so $\int_0^1 e^{-x^2}\,dx$ exists as an exact real number regardless of whether an elementary formula exists. Defining the accumulation function $G(x) := \int_0^x e^{-t^2}\,dt$ for $x \in \mathbb{R}$ (with orientation convention for $x < 0$), FTC Part I (Theorem 9.1) guarantees that $G$ is differentiable with $G'(x) = e^{-x^2}$ on $\mathbb{R}$ (and in particular on $(0, 1)$).</li>
        <li><strong>Comparison with $1_{\mathbb{Q}}$ via Darboux sums:</strong> On $[0, 1]$, $e^{-x^2}$ <em>is</em> Riemann integrable (by continuity), whereas $1_{\mathbb{Q}}$ is <em>not</em> Riemann integrable. Indeed, let $P = \{x_0, x_1, \dots, x_n\}$ be any partition of $[0, 1]$. Since each subinterval $[x_{i-1}, x_i]$ has positive width $\Delta x_i = x_i - x_{i-1} > 0$, density of $\mathbb{R}\setminus\mathbb{Q}$ and $\mathbb{Q}$ guarantees both an irrational point ($1_{\mathbb{Q}} = 0$) and a rational point ($1_{\mathbb{Q}} = 1$) in $[x_{i-1}, x_i]$; thus $m_i = \inf_{[x_{i-1}, x_i]} 1_{\mathbb{Q}} = 0$ and $M_i = \sup_{[x_{i-1}, x_i]} 1_{\mathbb{Q}} = 1$ for every $i$. Summing over $i = 1, \dots, n$ gives $L(1_{\mathbb{Q}}, P) = 0$ and $U(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 1\cdot\Delta x_i = 1$, so $\underline{\int_0^1} 1_{\mathbb{Q}} = 0 \neq 1 = \overline{\int_0^1} 1_{\mathbb{Q}}$ (violating Definition 8.4 and Theorem 8.5).</li>
        <li><strong>Eight-subinterval right-endpoint Riemann sum $S_8$ vs. its limit:</strong> Partitioning $[0, 1]$ into $8$ subintervals of width $\frac{1}{8}$ gives right endpoints $x_i = \frac{i}{8}$ ($i = 1, \dots, 8$) and the finite Riemann sum
        $$S_8 = \frac{1}{8}\sum_{i=1}^8 e^{-(i/8)^2} = \frac{1}{8}\Bigl(e^{-1/64} + e^{-4/64} + e^{-9/64} + e^{-16/64} + e^{-25/64} + e^{-36/64} + e^{-49/64} + e^{-1}\Bigr) \approx 0.7064.$$
        Here $S_8$ is a <em>finite numerical approximation</em> (specifically, the lower Darboux sum $L(f, P_8)$ that underestimates the integral with guaranteed error at most $\frac{1 - e^{-1}}{8} \approx 0.0790$), whereas the limit $\lim_{n\to\infty} S_n = \int_0^1 e^{-x^2}\,dx$ ($\approx 0.7468$) is the <em>exact value</em> of the definite integral itself.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 2 第 4/4 页 Reserve 备选讨论）：</strong> 把“定积分是否存在（由连续性与达布和决定）”、“原函数是否存在（由 FTC I 构造 $G(x) = \int_0^x e^{-t^2}\,dt$）”与“能否写成初等解析式”彻底区分开来。</p>
      <ol>
        <li><strong>$e^{-x^2}$ 定积分存在性与 FTC 原函数构造：</strong> 因 $x \mapsto -x^2$ 与 $u \mapsto e^u$ 在 $\mathbb{R}$ 上连续，复合函数 $x \mapsto e^{-x^2}$ 在 $\mathbb{R}$ 上连续（定理 3.24），从而在有界闭区间 $[0, 1]$ 上连续。由定理 8.8 知它在 $[0, 1]$ 上黎曼可积，故 $\int_0^1 e^{-x^2}\,dx$ 作为精确实数客观存在，与有无初等公式无关。对 $x \in \mathbb{R}$ 令 $G(x) := \int_0^x e^{-t^2}\,dt$（$x < 0$ 时用定向约定），由 FTC 第一部分（定理 9.1）知 $G$ 在 $\mathbb{R}$（特别在 $(0, 1)$）上可导且满足 $G'(x) = e^{-x^2}$。</li>
        <li><strong>与 $1_{\mathbb{Q}}$ 的可积性对比及达布和证明：</strong> 在 $[0, 1]$ 上，$e^{-x^2}$ <em>黎曼可积</em>，而 $1_{\mathbb{Q}}$ <em>不可黎曼积分</em>。任取 $[0, 1]$ 的分割 $P = \{x_0, x_1, \dots, x_n\}$，每个闭子区间 $[x_{i-1}, x_i]$ 长度 $\Delta x_i > 0$，由无理数与有理数的稠密性知其内必同时含无理数（函数值为 $0$）和有理数（函数值为 $1$），故每段恒有 $m_i = 0,\ M_i = 1$。求和得 $L(1_{\mathbb{Q}}, P) = 0$ 而 $U(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 1\cdot\Delta x_i = 1$，从而 $\underline{\int_0^1} 1_{\mathbb{Q}} = 0 \neq 1 = \overline{\int_0^1} 1_{\mathbb{Q}}$，故 $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$。</li>
        <li><strong>八等分右端点黎曼和 $S_8$ 及与极限的区别：</strong> 将 $[0, 1]$ 八等分（步长 $\frac{1}{8}$），右端点为 $x_i = \frac{i}{8}\ (1 \le i \le 8)$，对应的有限黎曼和为：
        $$S_8 = \frac{1}{8}\sum_{i=1}^8 e^{-(i/8)^2} = \frac{1}{8}\Bigl(e^{-1/64} + e^{-4/64} + e^{-9/64} + e^{-16/64} + e^{-25/64} + e^{-36/64} + e^{-49/64} + e^{-1}\Bigr) \approx 0.7064.$$
        本质区别在于：$S_8$ 只是一个<em>有限项数值近似</em>（因 $e^{-x^2}$ 在 $[0, 1]$ 递减，$S_8 = L(f, P_8)$ 是偏小的下估计，误差上界为 $\frac{1-e^{-1}}{8} \approx 0.0790$）；而极限 $\lim_{n\to\infty} S_n = \int_0^1 e^{-x^2}\,dx$（$\approx 0.7468$）则是定积分本身的<em>精确真值</em>。</li>
      </ol>`,
      keyPointEn: String.raw`Week 4 Seminar 2 Slide 4/4 Reserve takeaway: non-elementarity never implies non-existence! Passing from $n = 4$ ($S_4 \approx 0.6640$, gap $\approx 0.1580$) to $n = 8$ ($S_8 \approx 0.7064$, gap $\approx 0.0790$) halves the guaranteed Darboux error bound $\frac{1 - e^{-1}}{n}$, illustrating $O(1/n)$ convergence of monotone endpoint sums.`,
      keyPointZh: String.raw`Week 4 Seminar 2 第 4/4 页 Reserve 备选要点：“无初等原函数”绝不等于“积分或原函数不存在”！对比 $n = 4$（$S_4 \approx 0.6640$，误差界 $\approx 0.1580$）与 $n = 8$（$S_8 \approx 0.7064$，误差界 $\approx 0.0790$）：等分段数翻倍，单调端点和的达布误差保证界 $\frac{1-e^{-1}}{n}$ 精确减半，直观呈现 $O(1/n)$ 收敛阶。`
    },
    {
      id: "mfc-lec-12-6",
      sourceEn: "Lecture Notes Exercise 12.6 (Choosing a method before calculating, pp. 132–133 / PDF pp. 138–139 — Parts 1–6 · Week 4 Seminar 2 Slide 4/4 Core)",
      sourceZh: "讲义习题 12.6（动笔前先选方法与定定义域：六类典型积分首步诊断，第 132–133 页 / PDF pp. 138–139 —— 第 1–6 问全解 · Week 4 Seminar 2 第 4/4 页核心题）",
      questionEn: String.raw`<p>In each part, give one sentence explaining a useful first step and state the relevant domain. Then calculate a primitive where an elementary one is available.</p>
      <ol>
        <li>$2x e^{x^2}$.</li>
        <li>$x\log x$ on $x > 0$.</li>
        <li>$1/((x + 1)(x + 2))$.</li>
        <li>$\sin^2 x$.</li>
        <li>For $\int_0^1 e^{-x^2}\,dx$, assume the stated Gaussian non-elementarity fact from Example 12.1. Explain why retaining exact integral notation or giving a specified numerical approximation is appropriate.</li>
        <li>For $\int_0^2 1/(x - 1)\,dx$, identify the convergence question that must be addressed before proposing an endpoint answer.</li>
      </ol>`,
      questionZh: String.raw`<p>以下各问均请先用一句话说明有效的第一步策略并指明相应定义域；若存在初等原函数，请进一步求出原函数。</p>
      <ol>
        <li>$2x e^{x^2}$。</li>
        <li>$x > 0$ 上的 $x\log x$。</li>
        <li>$1/((x + 1)(x + 2))$。</li>
        <li>$\sin^2 x$。</li>
        <li>对 $\int_0^1 e^{-x^2}\,dx$，承认例 12.1 给出的高斯函数无初等原函数事实，解释为何保留精确积分记号或给出指定精度的数值近似是恰当作答方式。</li>
        <li>对 $\int_0^2 1/(x - 1)\,dx$，指出在给出任何端点相减答案之前必须先解决的收敛性问题。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 2 Slide 4/4 — Classify First Before Calculating):</strong> Execute Steps 1–4 of Figure 12.1 explicitly across Parts 1–6—record the natural domain, match each integrand's structural cue to its cleanest first move, and catch non-elementary (Part 5) or divergent-pole (Part 6) cases before touching any antiderivative.</p>
      <ol>
        <li><strong>$2x e^{x^2}$ (Domain $\mathbb{R}$):</strong> <em>First step:</em> Substitute $u = x^2$ because its exact derivative factor $du = 2x\,dx$ multiplies $e^{x^2}$.<br/>
        <em>Primitive:</em> $\int 2x e^{x^2}\,dx = \int e^u\,du = e^{x^2} + C$ on $\mathbb{R}$.</li>
        <li><strong>$x\log x$ (Domain $(0, \infty)$):</strong> <em>First step:</em> Integrate by parts with $u = \log x$ and $v' = x$, because differentiating $\log x$ replaces the logarithm by the algebraic factor $1/x$.<br/>
        <em>Primitive:</em> With $u' = \frac{1}{x}$ and $v = \frac{x^2}{2}$, $\int x\log x\,dx = \frac{x^2}{2}\log x - \int \frac{x^2}{2}\cdot\frac{1}{x}\,dx = \frac{x^2}{2}\log x - \frac{x^2}{4} + C$ on $(0, \infty)$.</li>
        <li><strong>$\frac{1}{(x + 1)(x + 2)}$ (Natural domain $\mathbb{R} \setminus \{-2, -1\}$; primitives on any single open interval $(-\infty, -2)$, $(-2, -1)$, or $(-1, \infty)$):</strong> <em>First step:</em> Decompose the proper rational fraction into partial fractions over its two distinct real linear factors.<br/>
        <em>Primitive:</em> Since $\frac{1}{(x+1)(x+2)} = \frac{1}{x+1} - \frac{1}{x+2}$, integrating on any single zero-free interval gives $\log|x + 1| - \log|x + 2| + C$.</li>
        <li><strong>$\sin^2 x$ (Domain $\mathbb{R}$):</strong> <em>First step:</em> Apply the power-reduction identity $\sin^2 x = \frac{1 - \cos(2x)}{2}$ (Eq. 11.1) to rewrite the even power in terms of $1$ and $\cos(2x)$.<br/>
        <em>Primitive:</em> $\int \sin^2 x\,dx = \frac{1}{2}\int \bigl(1 - \cos(2x)\bigr)\,dx = \frac{x}{2} - \frac{\sin(2x)}{4} + C$ on $\mathbb{R}$.</li>
        <li><strong>$\int_0^1 e^{-x^2}\,dx$ (Domain $[0, 1]$, proper integral):</strong> <em>First step &amp; explanation:</em> Check continuity on $[0, 1]$ to confirm the proper integral exists, and refrain from searching for an elementary primitive. Because $e^{-x^2}$ is continuous on $[0, 1]$, $\int_0^1 e^{-x^2}\,dx$ is a uniquely defined real number, yet by Example 12.1 Newton–Leibniz cannot rewrite it via any elementary formula $F(1) - F(0)$; thus leaving $\int_0^1 e^{-x^2}\,dx$ as an exact symbolic constant or reporting a specified numerical approximation (with error bound) are the two mathematically honest forms.</li>
        <li><strong>$\int_0^2 \frac{1}{x - 1}\,dx$ (Integrand domain $[0, 2] \setminus \{1\}$, interior singularity at $x = 1$):</strong> <em>First step &amp; convergence question:</em> Recognise that $x = 1 \in (0, 2)$ is an unbounded pole where continuity fails, so before touching $[\log|x - 1|]$ one must split at $x = 1$ and ask whether <em>both</em> one-sided improper limits $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon}\frac{1}{x-1}\,dx$ and $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2\frac{1}{x-1}\,dx$ converge finitely and independently (Definition 9.17). Since they equal $\lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty$ and $\lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty$, both diverge and no finite value exists.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 2 第 4/4 页 —— 先分类、再动笔）：</strong> 对第 1–6 问严格按图 12.1 前四步操作——先锁定自然定义域与积分类型，按结构特征匹配最简起手式，并在动笔求原函数前及时识别非初等积分（第 5 问）与跨极点发散反常积分（第 6 问）。</p>
      <ol>
        <li><strong>$2x e^{x^2}$（定义域 $\mathbb{R}$）：</strong> <em>首步策略：</em> 令 $u = x^2$ 换元，因为内层函数的导数因子 $du = 2x\,dx$ 已完整乘在指数旁。<br/>
        <em>原函数：</em> $\int 2x e^{x^2}\,dx = \int e^u\,du = e^{x^2} + C$（$x \in \mathbb{R}$）。</li>
        <li><strong>$x\log x$（定义域 $(0, \infty)$）：</strong> <em>首步策略：</em> 取 $u = \log x,\ v' = x$ 作分部积分，因为对 $\log x$ 求导可将其化为纯代数项 $1/x$。<br/>
        <em>原函数：</em> 由 $u' = \frac{1}{x},\ v = \frac{x^2}{2}$ 得 $\int x\log x\,dx = \frac{x^2}{2}\log x - \int \frac{x}{2}\,dx = \frac{x^2}{2}\log x - \frac{x^2}{4} + C$（$x > 0$）。</li>
        <li><strong>$\frac{1}{(x + 1)(x + 2)}$（自然定义域 $\mathbb{R}\setminus\{-2, -1\}$，原函数在 $(-\infty, -2)$、$(-2, -1)$ 或 $(-1, \infty)$ 任一单区间上成立）：</strong> <em>首步策略：</em> 对真分式按两个互异实一次因式作部分分式分解。<br/>
        <em>原函数：</em> 由 $\frac{1}{(x+1)(x+2)} = \frac{1}{x+1} - \frac{1}{x+2}$，在任一不含奇点的开区间上积出 $\log|x + 1| - \log|x + 2| + C$。</li>
        <li><strong>$\sin^2 x$（定义域 $\mathbb{R}$）：</strong> <em>首步策略：</em> 使用二倍角降幂公式 $\sin^2 x = \frac{1 - \cos(2x)}{2}$（式 11.1）消去偶次幂。<br/>
        <em>原函数：</em> $\int \sin^2 x\,dx = \frac{1}{2}\int \bigl(1 - \cos(2x)\bigr)\,dx = \frac{x}{2} - \frac{\sin(2x)}{4} + C$（$x \in \mathbb{R}$）。</li>
        <li><strong>$\int_0^1 e^{-x^2}\,dx$（区间 $[0, 1]$，正常黎曼积分）：</strong> <em>首步策略与说明：</em> 先由 $[0, 1]$ 上的连续性确认该正常积分存在，并停止寻找初等原函数。因 $e^{-x^2}$ 连续故 $\int_0^1 e^{-x^2}\,dx$ 是唯一确定的实数，但由例 12.1 知不存在初等函数 $F$ 能将其写成 $F(1) - F(0)$；因此保留精确积分记号 $\int_0^1 e^{-x^2}\,dx$ 或给出注明方案/误差的数值近似，才是最严谨的答案形式。</li>
        <li><strong>$\int_0^2 \frac{1}{x - 1}\,dx$（被积式定义域 $[0, 2]\setminus\{1\}$，含内部奇点 $x = 1$）：</strong> <em>首步策略与必查问题：</em> 识别出 $x = 1 \in (0, 2)$ 为无界极点（不满足 FTC II 连续前提），故代端点前必须先拆成两段，核查两个单侧反常积分极限 $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon}\frac{1}{x-1}\,dx$ 与 $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2\frac{1}{x-1}\,dx$ 是否<em>各自独立收敛为有限实数</em>（定义 9.17）。计算知两极限分别为 $-\infty$ 与 $+\infty$，故原积分发散，不存在任何有限值。</li>
      </ol>`,
      keyPointEn: String.raw`Week 4 Seminar 2 Slide 4/4 classify-first rule (Parts 1–6, mixed selection stage of the minimum route): contrast $2x e^{x^2}$ (substitute $u = x^2$) with $x^k \log x$ ($k \neq -1$, differentiate $\log x$ via parts), and flag non-elementary ($e^{-x^2}$) or singular ($1/(x - 1)$) integrals before calculating!`,
      keyPointZh: String.raw`Week 4 Seminar 2 第 4/4 页“先分类再算”铁律（第 1–6 问，最低必做路线之混合选法环节）：对照 $2x e^{x^2}$（换元 $u = x^2$）与 $x^k\log x\ (k \neq -1)$（对 $\log x$ 求导做分部积分），并在动笔前先筛查非初等型（$e^{-x^2}$）与内部奇点（$1/(x - 1)$）！`
    },
    {
      id: "mfc-lec-12-7",
      sourceEn: "Lecture Notes Exercise 12.7 (Combining methods, p. 133 / PDF p. 139 — Parts 1–4 · Week 4 Seminar 2 Slide 4/4 Core: Part 1 or 2)",
      sourceZh: "讲义习题 12.7（多技术串联实战、不可约二次换元对比与求导验算边界，第 133 页 / PDF p. 139 —— 第 1–4 问全解 · Week 4 Seminar 2 第 4/4 页核心题：第 1 或 2 问）",
      questionEn: String.raw`<ol>
        <li>Evaluate $\int_0^1 x\log(1 + x^2)\,dx$. Separate the bounds transformation, constant factor, parts calculation and endpoint evaluation.</li>
        <li>Evaluate $\int_{-1}^1 (x^3 + 1/(1 + x^2))\,dx$. State where continuity and symmetry are used.</li>
        <li>Evaluate $\int_0^1 x/(1 + x^2)\,dx$ by substitution. Explain why partial fractions over real linear factors would not be the most direct starting point.</li>
        <li>For each of the first two parts, explain what a derivative check verifies and what further checks are needed for the definite value.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>计算 $\int_0^1 x\log(1 + x^2)\,dx$，请将上下限变换、常数因子提取、分部积分过程与端点代值四步清晰分开书写。</li>
        <li>计算 $\int_{-1}^1 (x^3 + 1/(1 + x^2))\,dx$，指明解题过程中在何处使用了连续性与对称性。</li>
        <li>用换元法计算 $\int_0^1 x/(1 + x^2)\,dx$，并解释为何按实一次因式做部分分式分解并非最直接的切入点。</li>
        <li>针对前两问，解释对原函数做求导验算能验证什么，以及要确保定积分数值无误还需要补充哪些额外检查。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Week 4 Seminar 2 Slide 4/4 — Combined Calculation &amp; Domain/Hypothesis Check):</strong> Attempt Part 1 or Part 2 as a modular multi-step calculation and identify its domain/continuity hypothesis check ($1 + x^2 \ge 1 > 0$ on $[0, 1]$ or $[-1, 1]$) so bounds, constant factors, symmetry, and endpoint arithmetic can each be audited independently.</p>
      <ol>
        <li><strong>Four-stage evaluation of $\int_0^1 x\log(1 + x^2)\,dx$ (continuous on $[0, 1]$ since $1 + x^2 \ge 1$):</strong>
          <ul>
            <li><em>Bounds transformation:</em> Substitute $u = 1 + x^2$ on $[0, 1]$, mapping the lower bound $x = 0 \mapsto u = 1$ and the upper bound $x = 1 \mapsto u = 2$.</li>
            <li><em>Constant factor extraction:</em> Since $du = 2x\,dx$, we have $x\,dx = \frac{1}{2}\,du$, factoring out $\frac{1}{2}$ to obtain $\frac{1}{2}\int_1^2 \log u\,du$.</li>
            <li><em>Parts calculation on $[1, 2]$:</em> With $U(u) = \log u$ ($U' = 1/u$) and $V'(u) = 1$ ($V = u$), Theorem 10.8 gives $\int_1^2 \log u\,du = [u\log u]_1^2 - \int_1^2 1\,du = [u\log u - u]_1^2$.</li>
            <li><em>Endpoint evaluation:</em> $\frac{1}{2}\bigl((2\log 2 - 2) - (1\log 1 - 1)\bigr) = \frac{1}{2}(2\log 2 - 2 + 1) = \log 2 - \frac{1}{2}$.</li>
          </ul>
        </li>
        <li><strong>Evaluating $\int_{-1}^1 \left(x^3 + \frac{1}{1 + x^2}\right)dx$ with explicit hypothesis tracking:</strong>
          <ul>
            <li><em>Where continuity is used:</em> Both $x^3$ and $\frac{1}{1 + x^2}$ are continuous on $[-1, 1]$, which guarantees (i) both functions are Riemann integrable on $[-1, 1]$ (Theorem 8.8) so linearity splits the sum and Proposition 11.13 applies, and (ii) FTC Part II (Eq. 10.1) applies to $\frac{1}{1 + x^2}$ on $[0, 1]$.</li>
            <li><em>Where symmetry is used:</em> On the symmetric interval $[-1, 1]$, $x^3$ is odd ($(-x)^3 = -x^3$) so $\int_{-1}^1 x^3\,dx = 0$, while $\frac{1}{1 + x^2}$ is even so $\int_{-1}^1 \frac{1}{1+x^2}\,dx = 2\int_0^1 \frac{1}{1+x^2}\,dx$ (Proposition 11.13). Evaluating gives $0 + 2[\arctan x]_0^1 = 2\left(\frac{\pi}{4} - 0\right) = \frac{\pi}{2}$.</li>
          </ul>
        </li>
        <li><strong>Substitution on $\int_0^1 \frac{x}{1 + x^2}\,dx$ vs. real partial fractions:</strong> Setting $u = 1 + x^2$ ($du = 2x\,dx$, $x = 0 \mapsto u = 1$, $x = 1 \mapsto u = 2$) yields immediately
        $$\int_0^1 \frac{x}{1 + x^2}\,dx = \frac{1}{2}\int_1^2 \frac{1}{u}\,du = \frac{1}{2}\bigl[\log u\bigr]_1^2 = \frac{1}{2}\log 2.$$
        Partial fractions over <em>real linear factors</em> cannot even begin because $1 + x^2 > 0$ has discriminant $\Delta = 0^2 - 4 = -4 < 0$ and is already an irreducible single quadratic over $\mathbb{R}$ (with no real roots); meanwhile the numerator $x$ is already $\frac{1}{2}(1 + x^2)'$, making $u = 1 + x^2$ a direct one-step logarithmic substitution.</li>
        <li><strong>Scope vs. limits of a derivative check on Parts 1–2:</strong> Differentiating $H(x) = \frac{1}{2}\bigl((1+x^2)\log(1+x^2) - (1+x^2)\bigr)$ (or $u\log u - u$ in $u$) in Part 1 and $\frac{x^4}{4} + \arctan x$ (or $\arctan x$) in Part 2 verifies <em>only</em> that $H'(x) = f(x)$ on the open interval—confirming the algebraic antidifferentiation step. To certify the <em>definite numerical values</em> $\log 2 - \frac{1}{2}$ and $\frac{\pi}{2}$, one must additionally verify: (i) continuity of the integrand across the entire closed interval $[0, 1]$ or $[-1, 1]$ (no hidden interior singularities), (ii) correct transformed bounds $[1, 2]$ and constant factor $\frac{1}{2}$ in Part 1, (iii) symmetric interval $[-1, 1]$ and correct odd/even parity in Part 2, and (iv) accurate endpoint evaluations ($\log 1 = 0$, $\arctan 1 = \pi/4$, $\arctan 0 = 0$) and subtraction signs.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Week 4 Seminar 2 第 4/4 页 —— 组合计算与定义域/前提核查）：</strong> 演练第 1 或第 2 问时，将多步定积分拆解为清晰模块并显式指明其定义域/连续性前提核查（如闭区间上 $1 + x^2 \ge 1 > 0$），使换限、常数配平、对称前提与端点算术各自独立受控。</p>
      <ol>
        <li><strong>分四模块计算 $\int_0^1 x\log(1 + x^2)\,dx$（因 $1 + x^2 \ge 1$，在 $[0, 1]$ 上连续）：</strong>
          <ul>
            <li><em>上下限变换：</em> 在 $[0, 1]$ 上令 $u = 1 + x^2$，将下限 $x = 0 \mapsto u = 1$、上限 $x = 1 \mapsto u = 2$ 对应变换至区间 $[1, 2]$。</li>
            <li><em>常数因子提取：</em> 由 $du = 2x\,dx$ 得 $x\,dx = \frac{1}{2}\,du$，提出常数因子 $\frac{1}{2}$ 化为 $\frac{1}{2}\int_1^2 \log u\,du$。</li>
            <li><em>分部积分计算：</em> 在 $[1, 2]$ 上取 $U(u) = \log u\ (U' = 1/u)$ 与 $V'(u) = 1\ (V = u)$，由定理 10.8 得 $\int_1^2 \log u\,du = [u\log u]_1^2 - \int_1^2 1\,du = [u\log u - u]_1^2$。</li>
            <li><em>端点代值：</em> $\frac{1}{2}\bigl((2\log 2 - 2) - (1\log 1 - 1)\bigr) = \frac{1}{2}(2\log 2 - 1) = \log 2 - \frac{1}{2}$。</li>
          </ul>
        </li>
        <li><strong>计算 $\int_{-1}^1 \left(x^3 + \frac{1}{1 + x^2}\right)dx$ 并标明连续性与对称性作用位置：</strong>
          <ul>
            <li><em>连续性的两处作用：</em> $x^3$ 与 $\frac{1}{1 + x^2}$ 在 $[-1, 1]$ 上均连续，一方面保证两者在 $[-1, 1]$ 上黎曼可积（定理 8.8），使积分线性拆分与奇偶对称性命题 11.13 合法；另一方面保证在 $[0, 1]$ 上可对 $\frac{1}{1 + x^2}$ 套牛顿–莱布尼茨公式（式 10.1）。</li>
            <li><em>对称性的作用：</em> 区间 $[-1, 1]$ 关于原点对称，$x^3$ 为奇函数故 $\int_{-1}^1 x^3\,dx = 0$，$\frac{1}{1 + x^2}$ 为偶函数故 $\int_{-1}^1 \frac{1}{1+x^2}\,dx = 2\int_0^1 \frac{1}{1+x^2}\,dx$（命题 11.13）。代值得 $0 + 2[\arctan x]_0^1 = 2\left(\frac{\pi}{4} - 0\right) = \frac{\pi}{2}$。</li>
          </ul>
        </li>
        <li><strong>换元求 $\int_0^1 \frac{x}{1 + x^2}\,dx$ 及不拆实一次部分分式的原因：</strong> 令 $u = 1 + x^2\ (du = 2x\,dx,\ x = 0 \mapsto u = 1,\ x = 1 \mapsto u = 2)$，一步得：
        $$\int_0^1 \frac{x}{1 + x^2}\,dx = \frac{1}{2}\int_1^2 \frac{1}{u}\,du = \frac{1}{2}\bigl[\log u\bigr]_1^2 = \frac{1}{2}\log 2.$$
        之所以不按实一次因式做部分分式，是因为分母 $1 + x^2$ 判别式 $\Delta = -4 < 0$，在实数域 $\mathbb{R}$ 上已是不可约二次因式，根本不存在实一次因式分解（本身已是部分分式最简项）；且分子 $x$ 恰为分母导数 $2x$ 的一半，直接换元最简捷。</li>
        <li><strong>求导验算的作用范围与定积分所需额外检查：</strong> 在第 1 问对 $\frac{1}{2}\bigl((1+x^2)\log(1+x^2)-(1+x^2)\bigr)$（或 $u\log u - u$）求导、在第 2 问对 $\frac{x^4}{4} + \arctan x$（或 $\arctan x$）求导，仅能验证开区间内原函数关系 $H' = f$ 无误。要确保最终定积分数值正确，还必须额外核查：① 被积函数在全闭区间 $[0, 1]$ 或 $[-1, 1]$ 上连续无极点；② 第 1 问的新上下限 $[1, 2]$ 与系数 $\frac{1}{2}$ 变换正确；③ 第 2 问区间 $[-1, 1]$ 对称且奇偶判定无误；④ 上下限特殊值（$\log 1 = 0,\ \arctan 1 = \pi/4,\ \arctan 0 = 0$）及相减符号准确。</li>
      </ol>`,
      keyPointEn: String.raw`Week 4 Seminar 2 Slide 4/4 checkpoint (Part 1 or 2): pair every combined integral with its domain/continuity hypothesis check, and compare $\int_0^1 \frac{1}{1+x^2}\,dx = \frac{\pi}{4}$ (constant numerator $\to \arctan x$) with $\int_0^1 \frac{x}{1+x^2}\,dx = \frac{1}{2}\log 2$ (linear numerator $\to \frac{1}{2}\log(1+x^2)$)—the twin building blocks inside every irreducible quadratic partial fraction!`,
      keyPointZh: String.raw`Week 4 Seminar 2 第 4/4 页核查要点（第 1 或 2 问）：每道组合积分均须附带定义域/连续性前提检查；同时把 $\int_0^1 \frac{1}{1+x^2}\,dx = \frac{\pi}{4}$（常数分子出 $\arctan$）与 $\int_0^1 \frac{x}{1+x^2}\,dx = \frac{1}{2}\log 2$（一次分子凑分母导数出 $\log$）放在一起记忆——这正是第 10.4 节处理一切不可约二次因式的核心双翼！`
    },
    {
      id: "mfc-lec-12-9",
      sourceEn: "Lecture Notes Exercise 12.9 (Course consolidation, p. 135 / PDF p. 141 — Parts 1–9 Complete)",
      sourceZh: "讲义习题 12.9（全课程大贯通总复习：覆盖极限、连续、导数、泰勒、可积性、FTC 与反常积分，第 135 页 / PDF p. 141 —— 第 1–9 问全解）",
      questionEn: String.raw`<ol>
        <li>Prove from the epsilon-$N$ definition that $1/n \to 0$, with $n \in \mathbb{Z}_+$. Explain why the starting index and the order of quantifiers matter.</li>
        <li>Explain the distinction between $\lim_{x\to 0}(e^x - 1)/x$ and a value assigned to that quotient at zero. Use the derivative definition to find the limit.</li>
        <li>Check the primitives $(x - 1)e^x$ and $\log|x|$ by differentiation. State their domains and identify the differentiation rules used.</li>
        <li>Give a continuous function that is not differentiable at zero. Explain why this does not contradict the implication from differentiability to continuity.</li>
        <li>For $f(x) = e^x$, construct $T_3[f; 0](x)$ and state a Lagrange remainder bound at $x = 0.1$. Explain why a finite Taylor polynomial is an approximation rather than an identity for $f$.</li>
        <li>Compare $e^{-x^2}$ and $1_{\mathbb{Q}}$ on $[0, 1]$, and $1/(x - 1)$ across $1$ on $[0, 2]$. Distinguish proper integrability, existence of an elementary antiderivative, and convergence of an improper integral. Use the stated Gaussian fact from Example 12.1 where needed.</li>
        <li>State both parts of the Fundamental Theorem of Calculus with their continuity hypotheses. Use the sign function above to explain why an integrable accumulation function need not be differentiable at a jump.</li>
        <li>Compare $\int_0^1 x^{-1/2}\,dx$ with $\int_1^\infty x^{-1/2}\,dx$. Write the defining limits, then establish convergence or divergence.</li>
        <li>A proposed solution differentiates a primitive of $1/(x - 1)$ correctly and concludes that its integral over $[0, 2]$ exists. Explain the missing step and the actual outcome.</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>从 $\varepsilon$–$N$ 定义证明当 $n \in \mathbb{Z}_+$ 时 $1/n \to 0$，并解释为何起始下标与量词顺序至关重要。</li>
        <li>阐明极限 $\lim_{x\to 0}(e^x - 1)/x$ 与给该商式在 $0$ 处赋一个函数值之间的区别，并利用导数定义求出该极限。</li>
        <li>通过求导检验原函数 $(x - 1)e^x$ 与 $\log|x|$，指明各自的定义域并说明所用的求导法则。</li>
        <li>举出一个在 $0$ 处连续但不可导的函数，并解释为何这并不与“可导蕴含连续”相矛盾。</li>
        <li>对 $f(x) = e^x$，构造 $T_3[f; 0](x)$ 并给出在 $x = 0.1$ 处的拉格朗日余项误差上界；解释为何有限阶泰勒多项式只是 $f$ 的近似而非恒等式。</li>
        <li>对比 $[0, 1]$ 上的 $e^{-x^2}$ 与 $1_{\mathbb{Q}}$，以及 $[0, 2]$ 上跨越 $1$ 的 $1/(x - 1)$；区分正常可积性、初等原函数存在性与反常积分收敛性（需要处引用例 12.1 的高斯非初等性事实）。</li>
        <li>完整陈述微积分基本定理的两个部分及其连续性假设，并用上文的符号函数 $\operatorname{sgn}(x)$ 解释为何可积函数的累积函数在跳跃间断点处未必可导。</li>
        <li>对比 $\int_0^1 x^{-1/2}\,dx$ 与 $\int_1^\infty x^{-1/2}\,dx$：先写出各自的定义极限，再判定收敛或发散。</li>
        <li>某解答对 $1/(x - 1)$ 的一个原函数正确求导验证后，便断定其在 $[0, 2]$ 上的积分存在。请指出遗漏的关键步骤并给出真实结论。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Every part tests a foundational pillar from Chapters 1–12—paying strict attention to natural domains, quantifier order, punctured neighbourhoods, and continuity hypotheses.</p>
      <ol>
        <li><strong>$\varepsilon$–$N$ proof of $1/n \to 0$ ($n \in \mathbb{Z}_+$):</strong> Let $\varepsilon > 0$. By the Archimedean property, choose $N \in \mathbb{Z}_+$ such that $N > \frac{1}{\varepsilon}$. For every $n \in \mathbb{Z}_+$ with $n \ge N$, we have $\left|\frac{1}{n} - 0\right| = \frac{1}{n} \le \frac{1}{N} < \varepsilon$, proving $\frac{1}{n} \to 0$.<br/>
        <em>Why starting index &amp; quantifier order matter:</em> Restricting to $n \in \mathbb{Z}_+ = \{1, 2, \dots\}$ excludes $n = 0$, where $1/0$ is undefined; and writing $\forall \varepsilon > 0\ \exists N \in \mathbb{Z}_+$ allows $N$ to grow as $\varepsilon$ shrinks, whereas the reversed quantifier $\exists N\ \forall \varepsilon > 0 : 1/N < \varepsilon$ is false because no positive $1/N$ is smaller than $\varepsilon = \frac{1}{2N}$.</li>
        <li><strong>Punctured limit vs. value at $0$ for $\frac{e^x - 1}{x}$:</strong> The quotient $q(x) = \frac{e^x - 1}{x}$ has natural domain $\mathbb{R} \setminus \{0\}$ and has no value at $x = 0$; the punctured limit $\lim_{x\to 0} q(x)$ inspects only $0 < |x| < \delta$ ($x \neq 0$), whereas assigning value $1$ at $0$ defines a <em>new</em> continuous extension $\widetilde{q}$ on $\mathbb{R}$. Recognising the difference quotient of $g(x) = e^x$ at $x = 0$ ($g(0) = 1$, $g'(x) = e^x$):
        $$\lim_{x\to 0}\frac{e^x - 1}{x} = \lim_{x\to 0}\frac{e^{0+x} - e^0}{x} = (e^x)'\Big|_{x=0} = e^0 = 1.$$</li>
        <li><strong>Differentiation checks &amp; domains:</strong>
          <ul>
            <li>On domain $\mathbb{R}$, applying the <em>Product Rule</em> (and linearity/constant derivative) to $F_1(x) = (x - 1)e^x$ gives $F_1'(x) = (x - 1)'e^x + (x - 1)(e^x)' = 1\cdot e^x + (x - 1)e^x = x e^x$.</li>
            <li>On domain $\mathbb{R} \setminus \{0\} = (-\infty, 0) \cup (0, \infty)$, let $F_2(x) = \log|x|$. For $x > 0$, $F_2(x) = \log x$ gives $F_2'(x) = \frac{1}{x}$ by the standard logarithm derivative; for $x < 0$, $F_2(x) = \log(-x)$ gives $F_2'(x) = \frac{1}{-x}\cdot(-1) = \frac{1}{x}$ by the <em>Chain Rule</em>.</li>
          </ul>
        </li>
        <li><strong>Continuous yet non-differentiable at $0$:</strong> Take $f(x) = |x|$ on $\mathbb{R}$. It is continuous at $0$ since $||x| - 0| = |x| < \varepsilon$ for $|x| < \delta := \varepsilon$, yet $\lim_{h\to 0^+}\frac{|h|-0}{h} = 1 \neq -1 = \lim_{h\to 0^-}\frac{|h|-0}{h}$, so $f'(0)$ does not exist. This does <em>not</em> contradict "differentiable $\implies$ continuous" ($P \implies Q$) because an implication does not assert its converse ($Q \implies P$); only its contrapositive ($\neg Q \implies \neg P$, discontinuous $\implies$ non-differentiable) is equivalent.</li>
        <li><strong>$T_3[e^x; 0](x)$, bound at $0.1$ &amp; approximation vs. identity:</strong> Since $f^{(k)}(0) = e^0 = 1$, $T_3[f; 0](x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$. By Theorem 7.9, $\exists \xi \in (0, 0.1)$ with $e^{0.1} - T_3(0.1) = \frac{e^\xi (0.1)^4}{24}$; using $0 < e^\xi < e$ gives $|e^{0.1} - T_3(0.1)| \le \frac{e(0.1)^4}{24} < 1.14 \times 10^{-5}$. Here $T_3$ is a cubic polynomial matching $e^x$ up to third derivatives at $0$, NOT an identity on $\mathbb{R}$—the exact identity requires adding the nonzero remainder $R_3(x)$ (for instance, at $x = 0.1$, $e^{0.1} > T_3(0.1)$ since $\frac{e^\xi(0.1)^4}{24} > 0$).</li>
        <li><strong>Three-way comparison:</strong> (i) $1_{\mathbb{Q}}$ on $[0, 1]$ fails <em>proper Riemann integrability</em> ($L = 0 \neq 1 = U$ on every partition) and has no antiderivative on $(0, 1)$. (ii) $e^{-x^2}$ on $[0, 1]$ is continuous, hence <em>properly Riemann integrable</em> with exact antiderivative $G(x) = \int_0^x e^{-t^2}\,dt$, yet has <em>no elementary antiderivative</em> (Example 12.1). (iii) $\frac{1}{x - 1}$ has the <em>elementary antiderivative</em> $\log|x - 1| + C$ on $(-\infty, 1)$ and on $(1, \infty)$ separately, yet fails proper integrability on $[0, 2]$ (unbounded at $1$) and its <em>improper integral across $1$ diverges</em> ($\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon} = -\infty$, $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2 = +\infty$).</li>
        <li><strong>Both parts of FTC &amp; $\operatorname{sgn}(x)$ jump diagnosis:</strong>
          <ul>
            <li><em>FTC Part I (Thm. 9.1):</em> If $f : [a, b] \to \mathbb{R}$ is continuous on $[a, b]$, then $F(x) = \int_a^x f(t)\,dt$ is differentiable on $(a, b)$ with $F'(x) = f(x)$.</li>
            <li><em>FTC Part II (Thm. 9.3):</em> If $f : [a, b] \to \mathbb{R}$ is continuous on $[a, b]$, and $G$ is continuous on $[a, b]$, differentiable on $(a, b)$, and satisfies $G' = f$ on $(a, b)$, then $\int_a^b f(x)\,dx = G(b) - G(a)$.</li>
            <li><em>Jump failure for $\operatorname{sgn}(x)$:</em> On $[-1, 1]$, $\operatorname{sgn} \in \mathcal{R}([-1, 1])$, and for $x > 0$ we have $F(x) = \int_0^x 1\,dt = x$ while for $x < 0$ we have $F(x) = \int_0^x (-1)\,dt = -x$, so $F(x) = |x|$. At the jump $x = 0$ where $\operatorname{sgn}$ is discontinuous, the right slope $+1$ and left slope $-1$ of $F(x) = |x|$ disagree, so $F'(0)$ fails to exist!</li>
          </ul>
        </li>
        <li><strong>Dual $p = 1/2$ improper integrals:</strong>
          <ul>
            <li>Near $x = 0^+$ (singularity at $0$): $\int_0^1 x^{-1/2}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-1/2}\,dx = \lim_{\varepsilon\to 0^+}\bigl[2x^{1/2}\bigr]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}(2 - 2\sqrt{\varepsilon}) = 2$, so it <strong>converges to $2$</strong> ($p = \frac{1}{2} < 1$).</li>
            <li>Near $x = +\infty$ (unbounded interval): $\int_1^\infty x^{-1/2}\,dx := \lim_{R\to\infty}\int_1^R x^{-1/2}\,dx = \lim_{R\to\infty}\bigl[2x^{1/2}\bigr]_1^R = \lim_{R\to\infty}(2\sqrt{R} - 2) = +\infty$, so it <strong>diverges</strong> ($p = \frac{1}{2} \le 1$).</li>
          </ul>
        </li>
        <li><strong>Missing step on $\int_0^2 \frac{1}{x - 1}\,dx$:</strong> Differentiating $\log|x - 1|$ only checks $\frac{d}{dx}\log|x - 1| = \frac{1}{x - 1}$ on $(-\infty, 1)$ and $(1, \infty)$ separately; the proposed solution omitted checking whether the integrand (and primitive) is continuous across the entire closed interval $[0, 2]$! Because $x = 1 \in (0, 2)$ is an interior pole where $\frac{1}{x - 1}$ is undefined and unbounded, FTC Part II does not apply across $[0, 2]$, and splitting into $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon}\frac{dx}{x-1} = -\infty$ and $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2\frac{dx}{x-1} = +\infty$ shows that the integral <strong>diverges</strong>.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 九道小问精准串联第 1–12 章全部核心基石——解题时逐一紧盯自然定义域、量词先后顺序、去心邻域与连续性前提。</p>
      <ol>
        <li><strong>$1/n \to 0\ (n \in \mathbb{Z}_+)$ 的 $\varepsilon$–$N$ 证明与原因剖析：</strong> 任给 $\varepsilon > 0$，由阿基米德性质取正整数 $N \in \mathbb{Z}_+$ 使 $N > \frac{1}{\varepsilon}$；则对一切满足 $n \ge N$ 的 $n \in \mathbb{Z}_+$，有 $\left|\frac{1}{n} - 0\right| = \frac{1}{n} \le \frac{1}{N} < \varepsilon$，证毕。<br/>
        <em>起始下标与量词顺序的重要性：</em> 限定 $n \in \mathbb{Z}_+ = \{1, 2, \dots\}$ 排除了无意义的 $1/0$；量词顺序 $\forall\varepsilon > 0\ \exists N$ 允许阈值 $N$ 随 $\varepsilon$ 变小而增大，若颠倒成 $\exists N\ \forall\varepsilon > 0$，取 $\varepsilon = \frac{1}{2N}$ 即令 $\frac{1}{N} < \varepsilon$ 荒谬失效！</li>
        <li><strong>去心极限与单点赋值的区别及导数法求极限：</strong> 商式 $q(x) = \frac{e^x - 1}{x}$ 的自然定义域为 $\mathbb{R}\setminus\{0\}$，在 $x = 0$ 无定义；去心极限 $\lim_{x\to 0} q(x)$ 只考察 $0 < |x| < \delta\ (x \neq 0)$ 的逼近趋势，而在 $0$ 处赋值为 $1$ 则是构造定义在 $\mathbb{R}$ 上的<em>另一个</em>连续延拓函数 $\widetilde{q}$。对照 $g(x) = e^x$ 在 $x = 0$ 处的导数定义（$g(0) = 1,\ g'(x) = e^x$）：
        $$\lim_{x\to 0}\frac{e^x - 1}{x} = \lim_{x\to 0}\frac{e^{0+x} - e^0}{x} = (e^x)'\Big|_{x=0} = e^0 = 1.$$</li>
        <li><strong>原函数求导验算、定义域与法则指认：</strong>
          <ul>
            <li>在定义域 $\mathbb{R}$ 上，对 $F_1(x) = (x - 1)e^x$ 应用<strong>乘积求导法则</strong>（及线性法则），得 $F_1'(x) = 1\cdot e^x + (x - 1)e^x = x e^x$。</li>
            <li>在定义域 $\mathbb{R}\setminus\{0\} = (-\infty, 0) \cup (0, \infty)$ 上，设 $F_2(x) = \log|x|$：当 $x > 0$ 时 $F_2(x) = \log x$，由基本对数导数得 $F_2'(x) = \frac{1}{x}$；当 $x < 0$ 时 $F_2(x) = \log(-x)$，由<strong>链式法则</strong>得 $F_2'(x) = \frac{1}{-x}\cdot(-1) = \frac{1}{x}$。</li>
          </ul>
        </li>
        <li><strong>在 $0$ 处连续但不可导的反例与逻辑解释：</strong> 取 $\mathbb{R}$ 上的 $f(x) = |x|$。因 $||x| - 0| = |x| < \varepsilon\ (|x| < \delta := \varepsilon)$，故在 $0$ 处连续；但在 $0$ 处右差商为 $+1$、左差商为 $-1$，故不可导。这绝不违背“可导 $\implies$ 连续”（$P \implies Q$），因为单向蕴含并不保证逆命题（$Q \implies P$）成立，与之等价的只是逆否命题（不连续 $\implies$ 不可导）。</li>
        <li><strong>$e^x$ 的三阶麦克劳林多项式、误差界与近似本质：</strong> 由 $f^{(k)}(0) = 1$ 得 $T_3[f; 0](x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$。在 $x = 0.1$ 处，由定理 7.9 存在 $\xi \in (0, 0.1)$ 使 $|e^{0.1} - T_3(0.1)| = \frac{e^\xi(0.1)^4}{24} \le \frac{e(0.1)^4}{24} < 1.14 \times 10^{-5}$（因 $e^\xi < e$）。有限阶泰勒多项式 $T_3$ 只是一个在 $0$ 处与 $e^x$ 前三阶导数吻合的三次多项式，并非 $f$ 的恒等式——精确相等必须补上非零余项 $R_3(x)$。</li>
        <li><strong>三重标尺对比：</strong> ① $[0, 1]$ 上的 $1_{\mathbb{Q}}$ <em>不满足正常黎曼可积性</em>（任意分割 $L = 0 \neq 1 = U$），也无原函数；② $[0, 1]$ 上的 $e^{-x^2}$ 连续故<em>正常黎曼可积</em>，且有精确原函数 $G(x) = \int_0^x e^{-t^2}\,dt$，但<em>无初等原函数</em>（例 12.1）；③ $\frac{1}{x - 1}$ 在 $1$ 两侧开区间内各自有<em>初等原函数</em> $\log|x - 1| + C$，但在 $[0, 2]$ 上因 $x = 1$ 无界而不正常可积，且跨 $1$ 的<em>反常积分发散</em>（左右单侧极限分别为 $-\infty$ 与 $+\infty$）。</li>
        <li><strong>FTC 两部分陈述与 $\operatorname{sgn}(x)$ 跳跃点剖析：</strong>
          <ul>
            <li><em>FTC 第一部分（定理 9.1）：</em> 若 $f : [a, b] \to \mathbb{R}$ 在 $[a, b]$ 上连续，则 $F(x) = \int_a^x f(t)\,dt$ 在 $(a, b)$ 上可导且 $F'(x) = f(x)$。</li>
            <li><em>FTC 第二部分（定理 9.3）：</em> 若 $f : [a, b] \to \mathbb{R}$ 在 $[a, b]$ 上连续，且 $G$ 在 $[a, b]$ 上连续、在 $(a, b)$ 上可导并满足 $G' = f$，则 $\int_a^b f(x)\,dx = G(b) - G(a)$。</li>
            <li><em>跳跃间断导致不可导的机理：</em> $\operatorname{sgn}(x)$ 在 $[-1, 1]$ 上有界可积，其累积函数在 $x > 0$ 时为 $\int_0^x 1\,dt = x$、在 $x < 0$ 时为 $\int_0^x (-1)\,dt = -x$，即 $F(x) = |x|$。因 $\operatorname{sgn}$ 在 $x = 0$ 处发生跳跃（从 $-1$ 跳至 $+1$），累积面积增长率在 $0$ 两侧突变为 $-1$ 与 $+1$，折出尖角，故 $F'(0)$ 不存在！</li>
          </ul>
        </li>
        <li><strong>同一幂函数 $x^{-1/2}$ 在零点与无穷远处的敛散反转：</strong>
          <ul>
            <li>左端点零点奇点：$\int_0^1 x^{-1/2}\,dx := \lim_{\varepsilon\to 0^+}\int_\varepsilon^1 x^{-1/2}\,dx = \lim_{\varepsilon\to 0^+}\bigl[2x^{1/2}\bigr]_\varepsilon^1 = \lim_{\varepsilon\to 0^+}(2 - 2\sqrt{\varepsilon}) = 2$，<strong>收敛于 $2$</strong>（零点阈值 $p = \frac{1}{2} < 1$）。</li>
            <li>无穷远无界区间：$\int_1^\infty x^{-1/2}\,dx := \lim_{R\to\infty}\int_1^R x^{-1/2}\,dx = \lim_{R\to\infty}\bigl[2x^{1/2}\bigr]_1^R = \lim_{R\to\infty}(2\sqrt{R} - 2) = +\infty$，<strong>发散</strong>（无穷远阈值 $p = \frac{1}{2} \le 1$）。</li>
          </ul>
        </li>
        <li><strong>$\int_0^2 \frac{1}{x - 1}\,dx$ 错解漏步诊断：</strong> 对 $\log|x - 1|$ 求导仅验证了在 $(-\infty, 1)$ 与 $(1, \infty)$ 内部各自有 $(\log|x - 1|)' = \frac{1}{x - 1}$，却<em>遗漏了检查被积函数与原函数在闭区间 $[0, 2]$ 上是否处处连续无奇点</em>！事实上 $x = 1 \in (0, 2)$ 是无界内部极点，FTC II 根本不适用；按定义 9.17 拆成 $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon}\frac{dx}{x-1} = -\infty$ 与 $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2\frac{dx}{x-1} = +\infty$，两段均发散，故真实结论是<strong>该反常积分发散（不存在）</strong>。</li>
      </ol>`,
      keyPointEn: String.raw`Part 8 encapsulates Chapter 9's dual $p$-test symmetry: $x^{-1/2}$ decays too slowly at $+\infty$ ($\int_1^R x^{-1/2}\,dx \to +\infty$, so $\int_1^\infty x^{-1/2}\,dx$ diverges) precisely because it blows up gently enough near $0^+$ ($\int_0^1 x^{-1/2}\,dx = 2$)!`,
      keyPointZh: String.raw`第 8 问浓缩了第 9 章反常积分最精妙的“双 $p$-阈值镜像对称”：$x^{-1/2}$ 在 $0^+$ 附近奇性足够温和而收敛（$p = 1/2 < 1$），恰恰意味着它在 $+\infty$ 处衰减太慢而发散（$p = 1/2 \le 1$）！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Converting Discrete Sum Limits into Riemann Integrals",
      titleZh: "题型一：离散和式极限化归为定积分（提步长 1/n + 连续性声明 + 原函数求值）",
      freq: "★★★★★",
      descEn: String.raw`Tested repeatedly in <strong>2024–25 Q4(d), 2019–20 Q9(b)(iii–iv) &amp; Q11(c), and 2018–19 Q11(a,c)</strong>: factor out $\frac{1}{n}$ (e.g. pull $\frac{1}{n^2}$ out of a square root as $\frac{1}{n}$, or split $n^{p+1} = n\cdot n^p$) so the sum reads $\frac{1}{n}\sum_{k=1}^n f\!\left(\frac{k}{n}\right)$ or $\frac{1}{n}\sum_{k=1}^n f\!\left(\frac{k-1}{n}\right)$. State explicitly that $f$ is continuous on $[0, 1]$ (or $[a, b]$) before equating the limit to $\int_0^1 f(x)\,dx$.`,
      descZh: String.raw`<strong>2024–25 Q4(d)、2019–20 Q9(b)(iii–iv) 与 Q11(c)、2018–19 Q11(a,c)</strong> 高频必考题型：先通过恒等变形提出步长因子 $\frac{1}{n}$（如将根号内 $\frac{1}{n^2}$ 开方提为 $\frac{1}{n}$，或把 $n^{p+1}$ 拆成 $n\cdot n^p$），使通项写成关于 $\frac{k}{n}$ 或 $\frac{k-1}{n}$ 的函数；先明确写出“因 $f$ 在闭区间上连续，黎曼和极限存在”，再化为 $\int_0^1 f(x)\,dx$ 求值。`
    },
    {
      titleEn: "Pattern 2: Non-Elementary Accumulation Functions — FTC Part I, Limits & Taylor Polynomials",
      titleZh: "题型二：非初等变限积分 G(x) —— FTC 求导、0/0 型极限与泰勒展开结合",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>2023–24 Q3(b), 2024–25 Q3(e), 2023–24 Q2(f), 2018–19 Q11(b) &amp; Week 4 Seminar 2 Slide 4/4 (Reserve Discussion, Ex. 12.3)</strong>: whenever an integral like $\int_0^x e^{-t^2}\,dt$, $\int_1^x e^{s^2}\,ds$, or $\int_0^x \cos(t^2)\,dt$ appears inside a derivative, Taylor polynomial, or $0/0$ limit, never try to integrate the integrand in closed form—apply FTC Part I (+ Chain Rule for composite bounds) directly! Per Slide 4's Reserve discussion, always distinguish existence of the definite integral, existence of an FTC Part I antiderivative, and elementary form (retaining exact notation or a bounded Riemann sum such as $S_8$ when non-elementary).`,
      descZh: String.raw`<strong>2023–24 Q3(b)、2024–25 Q3(e)、2023–24 Q2(f)、2018–19 Q11(b) 与 Week 4 Seminar 2 第 4/4 页（Reserve 备选讨论，习题 12.3）</strong>经典考法：凡在求导、泰勒展开或 $0/0$ 型极限分子中遇到 $\int_0^x e^{-t^2}\,dt$、$\int_1^x e^{s^2}\,ds$、$\int_0^x \cos(t^2)\,dt$ 等无初等原函数的变限积分，绝不可去硬积被积函数——直接调用 FTC 第一部分（复合上下限配链式法则）一步破局！同时落实第 4 页备选讨论要点，严格区分定积分存在性、FTC I 原函数存在性与初等闭合形式（无初等式时保留精确积分记号或带误差界的黎曼和如 $S_8$）。`
    },
    {
      titleEn: "Pattern 3: Unlabelled Multi-Method Integrals & The Five-Step Pre-Check",
      titleZh: "题型三：无标签综合积分题 —— 五步预检、对称消奇与先换元后分部",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2025–26 Q3(d), 2024–25 Q3(d), 2019–20 Q12(a) &amp; Week 4 Seminar 2 Slide 4/4 (Ex. 12.6 Parts 1–6 &amp; Ex. 12.7 Parts 1–2)</strong>: follow Slide 4's <em>classify-first</em> checklist before calculating—scan $[a, b]$ for poles/unboundedness first, check domain and convergence, drop odd summands on $[-a, a]$ via Proposition 11.13, and on composite products like $\int 2x^3 e^{-x^2}\,dx$ or $\int_0^1 x\log(1 + x^2)\,dx$ substitute $u = x^2$ or $u = 1 + x^2$ <em>before</em> integrating by parts (paired with a domain/hypothesis check). Use Seminar 2's <strong>minimum route</strong> for rapid revision: one rational partial-fractions task (Ex. 10.24), one later technique (Ch. 11 trig/branch or hyperbolic/symmetry), and one mixed selection problem (Ex. 12.6–12.7).`,
      descZh: String.raw`<strong>2025–26 Q3(d)、2024–25 Q3(d)、2019–20 Q12(a) 与 Week 4 Seminar 2 第 4/4 页（习题 12.6 第 1–6 问、习题 12.7 第 1–2 问）</strong>核心考法：严格践行第 4 页“<em>先分类、后计算</em>”检查表——动笔前先扫视区间内有无奇点并核查定义域与收敛性；在对称区间 $[-a, a]$ 上先用命题 11.13 消去奇函数项；面对 $\int 2x^3 e^{-x^2}\,dx$ 或 $\int_0^1 x\log(1 + x^2)\,dx$ 等复合乘积，务必<strong>先做换元降次</strong>再接分部积分（并附定义域/连续性前提核验）。考前速刷可对照 Seminar 2 <strong>最低必做路线（minimum route）</strong>：1 道有理分式题（习题 10.24）+ 1 道第 11 章后续技巧题（三角/分支或双曲/对称）+ 1 道混合选法综合题（习题 12.6–12.7）。`
    },
    {
      titleEn: "Pattern 4: 2018–2026 Examiner Feedback & Proof Pitfall Diagnostics",
      titleZh: "题型四：2018–2026 官方考官 Feedback 与证明误区诊断",
      freq: "★★★★★",
      descEn: String.raw`<ul>
        <li><strong>Error Diagnosis 1 (2019–20 Q11(c) &amp; 2018–19 Q11):</strong>
          <ul>
            <li><em>Common Error:</em> Jumping directly from $\lim_{n\to\infty} S_n$ to $\int_0^1 \sqrt{1+x}\,dx$ without justifying why the limit of the Riemann sums exists.</li>
            <li><em>Why It Fails (Examiner Feedback):</em> Convergence of rational-grid sums fails for non-integrable functions like $1_{\mathbb{Q}}$; markers explicitly required citing continuity of $f(x) = \sqrt{1+x}$ on $[0, 1]$ first.</li>
            <li><em>Correct Write-up:</em> Factor out $\frac{1}{n}$, identify $f$, $P_n$, and sample points $x_k^* \in [x_{k-1}, x_k]$, state "$f$ is continuous on $[0, 1]$, hence Riemann integrable", and then evaluate $\int_0^1 f(x)\,dx$.</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 2 (2018–19 Q12(b) &amp; 2019–20 Q12(b)):</strong>
          <ul>
            <li><em>Common Error:</em> Missing the $\varepsilon$–$A$ tail split or Darboux partition argument, and instead attempting L'Hôpital's Rule on $\lim_{x\to\infty}\frac{\int_0^x f(t)\,dt}{x}$ or integration by parts on $\int_a^b f(x)\sin(nx)\,dx$ with $u = f(x)$.</li>
            <li><em>Examiner Feedback &amp; Mathematical Pitfall Warning:</em> Official feedback reported that 2018–19 Q12(b) was "very badly answered" (requiring a cut-off $A$ with $|f(t)-a| < \varepsilon/2$ for $t > A$) and 2019–20 Q12(b) was "not answered correctly" by most who chose it (requiring the integrability criterion for $f$). Mathematically, L'Hôpital and integration by parts fail because both questions assume only Riemann integrability—$f$ need not be continuous in 2018–19 Q12(b) (nor need $\int_0^x f \to \pm\infty$), and $f$ need not be differentiable in 2019–20 Q12(b)!</li>
            <li><em>Correct Write-up:</em> Split $[0, x] = [0, A] \cup [A, x]$ with $|f(t) - a| < \varepsilon/2$ for Cesàro averages; approximate $f$ on a fixed Darboux partition $P$ with $\sum \omega_k \Delta x_k < \varepsilon/2$ for Riemann–Lebesgue.</li>
          </ul>
        </li>
        <li><strong>Error Diagnosis 3 (2023–24 Q3(b) Feedback):</strong>
          <ul>
            <li><em>Common Error:</em> Failing to differentiate $f(x) = \int_1^x e^{s^2}\,ds$ at $x = 1$, or writing $R_2(1+t) = \frac{f'''(\xi)}{6}t^3$ without specifying where $\xi$ lies.</li>
            <li><em>Why It Fails (Examiner Feedback):</em> Without specifying that $\xi$ lies between $1$ and $1 + t$, the remainder statement is incomplete and loses accuracy marks.</li>
            <li><em>Correct Write-up:</em> Compute $f(1) = 0$ and $f'(x) = e^{x^2}$ via FTC Part I, and state explicitly "for some $\xi$ strictly between $1$ and $1 + t$ (when $t \neq 0$)".</li>
          </ul>
        </li>
      </ul>`,
      descZh: String.raw`<ul>
        <li><strong>考官错解诊断一（2019–20 Q11(c) &amp; 2018–19 Q11）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 看出黎曼和形式后直接写 $\lim_{n\to\infty} S_n = \int_0^1 \sqrt{1+x}\,dx$，漏写极限存在性依据。</li>
            <li><em>为什么错（考官扣分点）：</em> 对不可积函数（如 $1_{\mathbb{Q}}$）有理分点和虽收敛但定积分根本不存在；2019–20 考官 Feedback 点名要求必须先由 $f$ 在 $[0, 1]$ 上的连续性说明黎曼和极限存在。</li>
            <li><em>正确写法：</em> 提出 $\frac{1}{n}$ 指认 $f$、分割 $P_n$ 与样点 $x_k^*$，明确写上“因 $f$ 在 $[0, 1]$ 上连续，故黎曼可积且黎曼和收敛于 $\int_0^1 f(x)\,dx$”，再套 FTC II 求值。</li>
          </ul>
        </li>
        <li><strong>考官 Feedback 与证明误区诊断二（2018–19 Q12(b) &amp; 2019–20 Q12(b)）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 未能构造 $\varepsilon$–$A$ 尾段拆分或达布分割，转而对 $\lim_{x\to\infty}\frac{\int_0^x f(t)\,dt}{x}$ 强套洛必达法则，或对 $\int_a^b f(x)\sin(nx)\,dx$ 令 $u = f(x)$ 强套分部积分。</li>
            <li><em>考官 Feedback 与数学误区警示：</em> 官方反馈指出 2018–19 Q12(b) 答题情况“极差”（破题唯赖选 $A$ 使 $t > A$ 时 $|f(t)-a| < \varepsilon/2$ 并分段），2019–20 Q12(b) 选做者亦大多未答对（关键在于利用 $f$ 的可积性判据）。从数学原理看，两题都只假设 $f$ 黎曼可积——前者 $\int_0^x f$ 未必可导且未必趋于 $\pm\infty$，后者 $f'(x)$ 完全可能不存在，微积分捷径均不适用！</li>
            <li><em>正确写法：</em> 积分均值律一律按阈值 $A$ 拆分为 $[0, A] \cup [A, x]$；黎曼–勒贝格引理一律用定理 8.5 取固定分割 $P$ 作常值下确界 $m_k$ 阶梯逼近。</li>
          </ul>
        </li>
        <li><strong>考官错解诊断三（2023–24 Q3(b) Feedback）：</strong>
          <ul>
            <li><em>常见错误写法：</em> 不会对 $f(x) = \int_1^x e^{s^2}\,ds$ 求导代 $x = 1$，或写出拉格朗日余项 $\frac{f'''(\xi)}{6}t^3$ 却不交代 $\xi$ 的位置。</li>
            <li><em>为什么错（考官扣分点）：</em> 不指明介点 $\xi$ 所在的区间，余项表达式就没有数学约束力，考官明确指出此处普遍扣分。</li>
            <li><em>正确写法：</em> 先算 $f(1) = 0$ 并由 FTC I 写 $f'(x) = e^{x^2}$，末尾必注明“其中 $\xi$ 位于 $1$ 与 $1 + t$ 之间”。</li>
          </ul>
        </li>
      </ul>`
    }
  ],
  practiceQuestions: [
    {
      id: "mfc-ch12-q1",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Conceptual Diagnostics · Sec. 12.1 Gaussian Primitive vs. Rational-Grid Riemann Sums",
      sourceTagZh: "概念辨析题 · 12.1 节高斯原函数存在性与有理分点黎曼和收敛逆命题证伪",
      questionEn: String.raw`<p>Determine whether each of the following two statements is <strong>True or False</strong> (prove it if true, or give an explicit counterexample / disproof if false):</p>
      <p>(a) Because $f(x) = e^{-x^2}$ has no elementary antiderivative (Example 12.1), there exists no differentiable function $F : \mathbb{R} \to \mathbb{R}$ satisfying $F'(x) = e^{-x^2}$, and $\int_0^1 e^{-x^2}\,dx$ does not exist.</p>
      <p>(b) Let $g : [0, 1] \to \mathbb{R}$ be bounded. If the right-endpoint Riemann sums converge to a finite number $L \in \mathbb{R}$, i.e. $\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n g\!\left(\frac{k}{n}\right) = L$, then $g$ is Riemann integrable on $[0, 1]$ with $\int_0^1 g(x)\,dx = L$.</p>`,
      questionZh: String.raw`<p>判断下列两个命题的<strong>正误（True / False）</strong>（若正确请给出证明，若错误请给出显式反例或反驳）：</p>
      <p>(a) 因为 $f(x) = e^{-x^2}$ 不存在初等原函数（例 12.1），所以全实轴上不存在满足 $F'(x) = e^{-x^2}$ 的可导函数 $F : \mathbb{R} \to \mathbb{R}$，且定积分 $\int_0^1 e^{-x^2}\,dx$ 不存在。</p>
      <p>(b) 设 $g : [0, 1] \to \mathbb{R}$ 为有界函数。若其等分右端点黎曼和收敛于某个实数 $L \in \mathbb{R}$，即 $\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n g\!\left(\frac{k}{n}\right) = L$，则 $g$ 在 $[0, 1]$ 上黎曼可积且 $\int_0^1 g(x)\,dx = L$。</p>`,
      hintEn: String.raw`In (a), review Section 12.1 (p. 129) to distinguish existence of a Riemann integral and an FTC Part I antiderivative from existence of an elementary closed-form formula. In (b), notice every grid point $\frac{k}{n}$ is rational—do rational sample points constrain the values of $g$ at irrational points in $[0, 1]$?`,
      hintZh: String.raw`(a) 回顾讲义 12.1 节（p. 129），区分“定积分与 FTC I 原函数是否存在”与“能否写成初等解析式”；(b) 注意所有等分分点 $\frac{k}{n}$ 都是有理数——仅在有理样点上取样能否约束 $g$ 在 $[0, 1]$ 内无理点处的取值？`,
      answerShortEn: String.raw`(a) False — $e^{-x^2}$ is continuous, so $\int_0^1 e^{-x^2}\,dx$ exists and $G(x) = \int_0^x e^{-t^2}\,dt$ satisfies $G'(x) = e^{-x^2}$ on $\mathbb{R}$; (b) False — $g = 1_{\mathbb{Q}}$ satisfies $\frac{1}{n}\sum_{k=1}^n g(k/n) = 1 \to 1$, yet $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$.`,
      answerShortZh: String.raw`(a) 错误（False）—— $e^{-x^2}$ 连续，故 $\int_0^1 e^{-x^2}\,dx$ 存在且 $G(x) = \int_0^x e^{-t^2}\,dt$ 在 $\mathbb{R}$ 上满足 $G'(x) = e^{-x^2}$；(b) 错误（False）—— 取 $g = 1_{\mathbb{Q}}$，有 $\frac{1}{n}\sum_{k=1}^n g(k/n) = 1 \to 1$，但 $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Distinguish elementary closed-form formulas from FTC Part I primitives in (a), and exploit the rationality of $\frac{k}{n}$ via Dirichlet's indicator $1_{\mathbb{Q}}$ in (b).</p>
      <ol>
        <li><strong>Part (a) is FALSE:</strong> Since $x \mapsto e^{-x^2}$ is continuous on $\mathbb{R}$, it is continuous on $[0, 1]$, so $\int_0^1 e^{-x^2}\,dx$ exists as an exact real number by Theorem 8.8. Moreover, defining $G(x) := \int_0^x e^{-t^2}\,dt$ for $x \in \mathbb{R}$, FTC Part I (Theorem 9.1) proves that $G$ is differentiable at every $x \in \mathbb{R}$ with $G'(x) = e^{-x^2}$. Non-elementarity only means $G(x)$ cannot be written using finitely many algebraic, $\exp$, $\log$, and trigonometric operations.</li>
        <li><strong>Part (b) is FALSE:</strong> Let $g = 1_{\mathbb{Q}} : [0, 1] \to \mathbb{R}$ ($1$ on $\mathbb{Q}$, $0$ on $\mathbb{R}\setminus\mathbb{Q}$), which is bounded ($0 \le g(x) \le 1$). For every $n \in \mathbb{Z}_+$ and $1 \le k \le n$, the grid point $\frac{k}{n}$ is rational, so $g(k/n) = 1$ and
        $$\frac{1}{n}\sum_{k=1}^n g\!\left(\frac{k}{n}\right) = \frac{1}{n}\sum_{k=1}^n 1 = 1 \xrightarrow{n\to\infty} 1.$$
        However, by Proposition 8.11, every partition $P$ of $[0, 1]$ has $L(1_{\mathbb{Q}}, P) = 0$ and $U(1_{\mathbb{Q}}, P) = 1$, so $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Riemann integrability controls <em>all</em> sample points via $\inf/\sup$ Darboux sums; testing rational grid points $k/n$ alone misses irrational values completely unless $g \in \mathcal{R}([0, 1])$ is already known.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> (a) 区分“无初等解析式”与“无原函数”；(b) 抓住分点 $\frac{k}{n}$ 全是有理数的盲区，用狄利克雷函数 $1_{\mathbb{Q}}$ 一举证伪。</p>
      <ol>
        <li><strong>(a) 错误（False）：</strong> 因 $x \mapsto e^{-x^2}$ 在 $\mathbb{R}$ 上处处连续，由定理 8.8 知其在 $[0, 1]$ 上黎曼可积，$\int_0^1 e^{-x^2}\,dx$ 精确存在；进一步定义 $G(x) := \int_0^x e^{-t^2}\,dt\ (x \in \mathbb{R})$，由微积分基本定理第一部分（定理 9.1）知 $G$ 在 $\mathbb{R}$ 上处处可导且 $G'(x) = e^{-x^2}$。“无初等原函数”仅说明 $G(x)$ 无法由基本初等函数有限次复合四则表出。</li>
        <li><strong>(b) 错误（False）：</strong> 取有界函数 $g = 1_{\mathbb{Q}} : [0, 1] \to \mathbb{R}$。对任意 $n \in \mathbb{Z}_+$ 及 $1 \le k \le n$，因 $\frac{k}{n} \in \mathbb{Q}$，恒有 $g(k/n) = 1$，从而
        $$\frac{1}{n}\sum_{k=1}^n g\!\left(\frac{k}{n}\right) = \frac{1}{n}\sum_{k=1}^n 1 = 1 \xrightarrow{n\to\infty} 1.$$
        但由命题 8.11，对 $[0, 1]$ 的任意分割 $P$ 均有 $L(1_{\mathbb{Q}}, P) = 0 \neq 1 = U(1_{\mathbb{Q}}, P)$，故 $1_{\mathbb{Q}}$ 在 $[0, 1]$ 上不可黎曼积分。</li>
      </ol>
      <p><strong>方法总结：</strong> 黎曼可积要求在子区间全体实数点上用 $\inf/\sup$ 控制振幅；仅在有理网格点 $k/n$ 上取样对无理点完全“失明”，因此用黎曼和求极限前必须先验证 $g$ 可积（如连续或单调）。</p>`
    },
    {
      id: "mfc-ch12-q2",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Course Consolidation · Sec. 12.3 Three-Way Integral Contrast & FTC Part I Hypotheses",
      sourceTagZh: "综合辨析选择题 · 12.3 节三维可积/原函数对照表与变上限可导性核查",
      questionEn: String.raw`<p>Examine the following four statements from the Chapter 12 course consolidation (Lecture Notes pp. 133–135):</p>
      <ul>
        <li><strong>(I)</strong> On $[0, 1]$, $1_{\mathbb{Q}}(x)$ is bounded, yet $U(1_{\mathbb{Q}}, P) - L(1_{\mathbb{Q}}, P) = 1$ for every partition $P$ of $[0, 1]$, so $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$.</li>
        <li><strong>(II)</strong> On $[0, 1]$, $e^{-x^2}$ is properly Riemann integrable and possesses an exact antiderivative on $\mathbb{R}$, even though it has no elementary antiderivative.</li>
        <li><strong>(III)</strong> Because $\frac{d}{dx}\log|x - 1| = \frac{1}{x - 1}$ on $(-\infty, 1)$ and $(1, \infty)$, the integral $\int_0^2 \frac{1}{x - 1}\,dx$ converges to $[\log|x - 1|]_0^2 = 0$.</li>
        <li><strong>(IV)</strong> On $[-1, 1]$, $\operatorname{sgn}(x)$ is Riemann integrable, and its accumulation function $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$ is continuous on $[-1, 1]$ but not differentiable at $x = 0$.</li>
      </ul>
      <p>Which of the four statements are <strong>TRUE</strong>?</p>
      <ul>
        <li><strong>(A)</strong> Only (I) and (II)</li>
        <li><strong>(B)</strong> Only (I), (II), and (IV)</li>
        <li><strong>(C)</strong> Only (II), (III), and (IV)</li>
        <li><strong>(D)</strong> All of (I), (II), (III), and (IV)</li>
      </ul>`,
      questionZh: String.raw`<p>审视讲义第 12.3 节全书贯通部分（pp. 133–135）涉及的四条数学陈述：</p>
      <ul>
        <li><strong>(I)</strong> 在 $[0, 1]$ 上，$1_{\mathbb{Q}}(x)$ 有界，但对 $[0, 1]$ 的任意分割 $P$ 恒有 $U(1_{\mathbb{Q}}, P) - L(1_{\mathbb{Q}}, P) = 1$，故 $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$。</li>
        <li><strong>(II)</strong> 在 $[0, 1]$ 上，$e^{-x^2}$ 正常黎曼可积且在 $\mathbb{R}$ 上存在精确原函数，尽管它不存在初等原函数。</li>
        <li><strong>(III)</strong> 因为在 $(-\infty, 1)$ 与 $(1, \infty)$ 上均有 $\frac{d}{dx}\log|x - 1| = \frac{1}{x - 1}$，所以积分 $\int_0^2 \frac{1}{x - 1}\,dx$ 收敛且等于 $[\log|x - 1|]_0^2 = 0$。</li>
        <li><strong>(IV)</strong> 在 $[-1, 1]$ 上，$\operatorname{sgn}(x)$ 黎曼可积，其变上限累积函数 $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$ 在 $[-1, 1]$ 上连续，但在 $x = 0$ 处不可导。</li>
      </ul>
      <p>以上四条陈述中，<strong>全部正确</strong>的选项是哪一项？</p>
      <ul>
        <li><strong>(A)</strong> 仅 (I) 与 (II)</li>
        <li><strong>(B)</strong> 仅 (I)、(II) 与 (IV)</li>
        <li><strong>(C)</strong> 仅 (II)、(III) 与 (IV)</li>
        <li><strong>(D)</strong> (I)、(II)、(III)、(IV) 全部正确</li>
      </ul>`,
      hintEn: String.raw`Test each statement against the three-way benchmark table in Section 12.3 (p. 134): check Darboux upper/lower sums on $[0, 1]$, FTC Part I for continuous vs. jump-discontinuous integrands, and Definition 9.17 across interior singularities.`,
      hintZh: String.raw`对照 12.3 节的三维核心对比表（讲义 p. 134）逐条核验：分别检查 $[0, 1]$ 上的上下达布和、连续函数与跳跃间断函数的变上限积分性质，以及含内部奇点时定义 9.17 的收敛要求。`,
      answerShortEn: String.raw`(B) Only (I), (II), and (IV).`,
      answerShortZh: String.raw`(B) 仅 (I)、(II) 与 (IV)。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Audit each claim against Darboux's criterion (Prop. 8.11), FTC Part I (Ex. 12.1 &amp; $\operatorname{sgn}$), and the independent-limit definition for interior poles (Def. 9.17 / Ex. 10.23).</p>
      <ol>
        <li><strong>(I) is TRUE:</strong> On every subinterval of positive width in $[0, 1]$, $m_i = 0$ and $M_i = 1$, giving $L(1_{\mathbb{Q}}, P) = 0$ and $U(1_{\mathbb{Q}}, P) = 1$, so $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$.</li>
        <li><strong>(II) is TRUE:</strong> Continuity of $e^{-x^2}$ gives $e^{-x^2} \in \mathcal{R}([0, 1])$ and FTC Part I gives the exact primitive $G(x) = \int_0^x e^{-t^2}\,dt$ on $\mathbb{R}$, while Example 12.1 states no elementary primitive exists.</li>
        <li><strong>(III) is FALSE:</strong> $x = 1 \in (0, 2)$ is an interior pole where $\frac{1}{x - 1}$ is undefined and unbounded; splitting at $1$ gives $\lim_{\varepsilon\to 0^+}\int_0^{1-\varepsilon}\frac{dx}{x-1} = -\infty$ and $\lim_{\varepsilon\to 0^+}\int_{1+\varepsilon}^2\frac{dx}{x-1} = +\infty$, so $\int_0^2 \frac{1}{x-1}\,dx$ diverges (cancelling $-\infty + \infty$ via $[\log|x-1|]_0^2 = 0$ is illegal!).</li>
        <li><strong>(IV) is TRUE:</strong> Modifying the two-piece step function at $x = 0$ preserves integrability (Prop. 8.14), and $F(x) = \int_0^x \operatorname{sgn}(t)\,dt = |x|$ is Lipschitz continuous everywhere yet lacks a derivative at the corner $x = 0$. Thus <strong>(B)</strong> is correct.</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever an integrand blows up inside $[a, b]$, split at the singularity first; symmetric cancellation of $+\infty$ and $-\infty$ never defines convergence in J1MFC.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 依次对照命题 8.11、例 12.1、例 10.23（内部极点独立极限）与符号函数变上限反例即可精准排除错误项 (III)。</p>
      <ol>
        <li><strong>(I) 正确：</strong> $[0, 1]$ 的任何分割在每段上均有 $m_i = 0,\ M_i = 1$，故 $U - L = 1 - 0 = 1$，$1_{\mathbb{Q}}$ 不可黎曼积分。</li>
        <li><strong>(II) 正确：</strong> $e^{-x^2}$ 连续故在 $[0, 1]$ 正常可积，且 $G(x) = \int_0^x e^{-t^2}\,dt$ 是全实轴上的精确原函数（仅无初等解析式）。</li>
        <li><strong>(III) 错误：</strong> $x = 1 \in (0, 2)$ 是无界极点，违反牛顿–莱布尼茨公式连续前提；按定义拆成两段单侧极限分别为 $\lim_{\varepsilon\to 0^+}\log\varepsilon = -\infty$ 与 $\lim_{\varepsilon\to 0^+}(-\log\varepsilon) = +\infty$，反常积分发散（绝不可对发散项做主值相消！）。</li>
        <li><strong>(IV) 正确：</strong> $\operatorname{sgn}(x)$ 分段常值且有界可积，积出 $F(x) = |x|$ 在 $[-1, 1]$ 上连续，但在跳跃点 $0$ 处折出尖角而不可导。故选 <strong>(B)</strong>。</li>
      </ol>
      <p><strong>方法总结：</strong> 遇到含分母的函数定积分，第一眼永远先查分母零点是否落在闭区间 $[a, b]$ 上；只要一侧发散，整个反常积分即发散。</p>`
    },
    {
      id: "mfc-ch12-q3",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2024–25 Exam · Question 4(d) [4 marks]",
      sourceTagZh: "2024–25 真题 · 第 4(d) 题 [4 分]（识别右端点黎曼和求数列极限）",
      questionEn: String.raw`<p>Find the exact value of the limit:</p>
      $$\lim_{n \to \infty} \frac{1}{n}\sum_{i=1}^n \sqrt{1 + \frac{i}{n}}. \qquad \texttt{[4 marks]}$$`,
      questionZh: String.raw`<p>求下列数列极限的精确值：</p>
      $$\lim_{n \to \infty} \frac{1}{n}\sum_{i=1}^n \sqrt{1 + \frac{i}{n}}. \qquad \texttt{[4 分]}$$`,
      hintEn: String.raw`Notice the step factor $\frac{1}{n}$ is already factored out and the summand evaluates a continuous function $f(x)$ at the right endpoints $x_i = \frac{i}{n}$ of $[0, 1]$. State continuity of $f$ before integrating!`,
      hintZh: String.raw`观察到步长因子 $\frac{1}{n}$ 已经提出，求和通项正是某连续函数 $f(x)$ 在 $[0, 1]$ 的 $n$ 等分右端点 $x_i = \frac{i}{n}$ 处的取值；先写明连续性，再转化为定积分计算！`,
      answerShortEn: String.raw`$\dfrac{4\sqrt{2} - 2}{3}$.`,
      answerShortZh: String.raw`$\dfrac{4\sqrt{2} - 2}{3}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Recognise the expression as the right-endpoint Riemann sum of the continuous function $f(x) = \sqrt{1 + x}$ on $[0, 1]$, justify convergence via continuity, and evaluate by FTC Part II.</p>
      <ol>
        <li><strong>Riemann-sum identification:</strong> Define $f : [0, 1] \to \mathbb{R}$ by $f(x) = \sqrt{1 + x} = (1 + x)^{1/2}$. For each $n \in \mathbb{Z}_+$, let $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\right\}$ be the uniform partition of $[0, 1]$ with width $\Delta x_i = \frac{1}{n}$ and right endpoints $x_i = \frac{i}{n}$. Then $\frac{1}{n}\sum_{i=1}^n \sqrt{1 + \frac{i}{n}} = \sum_{i=1}^n f(x_i)\Delta x_i$.</li>
        <li><strong>Existence of the limit via continuity:</strong> Since $1 + x \ge 1 > 0$ on $[0, 1]$, $f(x) = \sqrt{1 + x}$ is continuous (and strictly increasing) on $[0, 1]$, hence Riemann integrable on $[0, 1]$ (Theorem 8.8). By the Riemann-sum convergence theorem (Section 12.1), the limit exists and equals $\int_0^1 \sqrt{1 + x}\,dx$.</li>
        <li><strong>Definite integral evaluation (FTC Part II):</strong> On $[0, 1]$, $F(x) = \frac{2}{3}(1 + x)^{3/2}$ is continuous and satisfies $F'(x) = (1 + x)^{1/2}$ on $(0, 1)$, so Equation (10.1) gives
        $$\lim_{n\to\infty} \frac{1}{n}\sum_{i=1}^n \sqrt{1 + \frac{i}{n}} = \int_0^1 (1 + x)^{1/2}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^1 = \frac{2}{3}\bigl(2^{3/2} - 1^{3/2}\bigr) = \frac{4\sqrt{2} - 2}{3}.$$</li>
      </ol>
      <p><strong>Method Summary (2024–25 Examiner Feedback):</strong> Alternatively, setting $u = 1 + x$ transforms $\frac{1}{n}\sum_{i=1}^n \sqrt{1 + \frac{i}{n}}$ directly into the right-endpoint Riemann sum for $\int_1^2 u^{1/2}\,du = \left[\frac{2}{3}u^{3/2}\right]_1^2 = \frac{4\sqrt{2} - 2}{3}$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 将和式识别为连续函数 $f(x) = \sqrt{1 + x}$ 在 $[0, 1]$ 上的 $n$ 等分右端点黎曼和，声明连续性保证极限存在后用牛顿–莱布尼茨公式求值。</p>
      <ol>
        <li><strong>指认黎曼和三要素：</strong> 在闭区间 $[0, 1]$ 上令 $f(x) = \sqrt{1 + x} = (1 + x)^{1/2}$，对 $n \in \mathbb{Z}_+$ 取 $n$ 等分分割 $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\right\}$（步长 $\Delta x_i = \frac{1}{n}$）及右端点 $x_i = \frac{i}{n}$，则原式 $= \sum_{i=1}^n f(x_i)\Delta x_i$。</li>
        <li><strong>由连续性确立极限存在：</strong> 因在 $[0, 1]$ 上 $1 + x \ge 1 > 0$，$f(x) = \sqrt{1 + x}$ 在 $[0, 1]$ 上连续（且严格递增），由定理 8.8 知黎曼可积；再由 12.1 节黎曼和收敛定理，极限存在且等于 $\int_0^1 \sqrt{1 + x}\,dx$。</li>
        <li><strong>牛顿–莱布尼茨公式求值：</strong> 取 $[0, 1]$ 上的原函数 $F(x) = \frac{2}{3}(1 + x)^{3/2}$（满足 $F'(x) = (1 + x)^{1/2}$），套用式 (10.1) 得：
        $$\lim_{n\to\infty} \frac{1}{n}\sum_{i=1}^n \sqrt{1 + \frac{i}{n}} = \int_0^1 (1 + x)^{1/2}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^1 = \frac{2}{3}(2\sqrt{2} - 1) = \frac{4\sqrt{2} - 2}{3}.$$</li>
      </ol>
      <p><strong>方法总结（2024–25 考官 Feedback）：</strong> 亦可直接将其看作 $g(u) = \sqrt{u}$ 在区间 $[1, 2]$ 上的 $n$ 等分右端点黎曼和（分点 $1 + \frac{i}{n}$），一步化为 $\int_1^2 u^{1/2}\,du = \frac{4\sqrt{2} - 2}{3}$。</p>`
    },
    {
      id: "mfc-ch12-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2018–19 Exam · Section B (Part 3) Question 11(c)(i)–(ii) [8 marks: 2+2+4]",
      sourceTagZh: "2018–19 真题 · Section B 第 11(c) 题 [8 分]（幂和极限 (1^p+...+n^p)/n^{p+1} 化归定积分）",
      questionEn: String.raw`<p>Let $\{S_n\}$ ($n \in \mathbb{Z}_+$) be the sequence defined by</p>
      $$S_n = \frac{1^p + 2^p + 3^p + \cdots + n^p}{n^{p+1}}, \qquad \text{where } p \in (0, \infty).$$
      <p>(i) Find <strong>(1)</strong> <code>[2 marks]</code> a function $f$, and <strong>(2)</strong> <code>[2 marks]</code> a partition $P_n$ over the interval $[0, 1]$ (specifying the sample points), such that the Riemann sum of $f$ with respect to $P_n$ equals $S_n$ for all $n \in \mathbb{Z}_+$.</p>
      <p>(ii) <code>[4 marks]</code> Justify convergence and find the limit $L = \lim_{n \to \infty} S_n$.</p>`,
      questionZh: String.raw`<p>设实参数 $p \in (0, \infty)$，对正整数 $n \in \mathbb{Z}_+$ 定义数列 $\{S_n\}$ 为：</p>
      $$S_n = \frac{1^p + 2^p + 3^p + \cdots + n^p}{n^{p+1}}.$$
      <p>(i) 找出 <strong>(1)</strong> <code>[2 分]</code> 一个函数 $f$，以及 <strong>(2)</strong> <code>[2 分]</code> 区间 $[0, 1]$ 上的一个分割 $P_n$（并指明取样点），使得对一切 $n \in \mathbb{Z}_+$，$f$ 关于分割 $P_n$ 的黎曼和恰好等于 $S_n$。</p>
      <p>(ii) <code>[4 分]</code> 论证极限存在性，并求出极限值 $L = \lim_{n \to \infty} S_n$。</p>`,
      hintEn: String.raw`Factor one power of $n$ out of $n^{p+1}$ to isolate the step width $\frac{1}{n}$, rewrite the remaining $k$-th summand as a function of $\frac{k}{n}$, and verify continuity on $[0, 1]$ before evaluating the integral.`,
      hintZh: String.raw`从分母 $n^{p+1}$ 中拆出一个一次因子 $n$ 作为步长 $\frac{1}{n}$，将其余部分改写为关于 $\frac{k}{n}$ 的函数；先核验该函数在闭区间 $[0, 1]$ 上的连续性，再转化为定积分求值。`,
      answerShortEn: String.raw`(i) $f(x) = x^p$ on $[0, 1]$, $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\right\}$ with right endpoints $x_k^* = \frac{k}{n}$; (ii) $L = \dfrac{1}{p + 1}$.`,
      answerShortZh: String.raw`(i) $[0, 1]$ 上取 $f(x) = x^p$，分割 $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\right\}$ 配右端点 $x_k^* = \frac{k}{n}$；(ii) $L = \dfrac{1}{p + 1}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Factor $n^{p+1} = n\cdot n^p$ to expose the uniform width $\frac{1}{n}$ and the $p$-th power of the right endpoints $\frac{k}{n}$ on $[0, 1]$.</p>
      <ol>
        <li><strong>Part (i) — Function, partition &amp; sample points:</strong> Rewrite $S_n$ for every $n \in \mathbb{Z}_+$ as
        $$S_n = \frac{1}{n}\sum_{k=1}^n \left(\frac{k}{n}\right)^p.$$
        Choose <em>(1)</em> $f : [0, 1] \to \mathbb{R}$ defined by $f(x) = x^p$ (with $f(0) = 0$ since $p > 0$), and <em>(2)</em> the uniform partition $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, \frac{n-1}{n}, 1\right\}$ of $[0, 1]$ ($\Delta x_k = \frac{1}{n}$) together with the right-endpoint sample points $x_k^* = \frac{k}{n} \in \left[\frac{k-1}{n}, \frac{k}{n}\right]$ ($k = 1, \dots, n$). Then $\sum_{k=1}^n f(x_k^*)\Delta x_k = S_n$.</li>
        <li><strong>Part (ii) — Convergence proof &amp; exact value:</strong> Since $p > 0$, $f(x) = x^p$ is continuous and strictly increasing on $[0, 1]$, hence $f \in \mathcal{R}([0, 1])$. (Indeed, $S_n = U(f, P_n)$ and $U(f, P_n) - L(f, P_n) = \frac{f(1) - f(0)}{n} = \frac{1}{n} \to 0$, so $S_n - \frac{1}{n} = L(f, P_n) \le \int_0^1 x^p\,dx \le S_n$ immediately squeezes $S_n \to \int_0^1 x^p\,dx$!) Since $p + 1 > 1 > 0$, $F(x) = \frac{x^{p+1}}{p + 1}$ is continuous on $[0, 1]$ and differentiable on $(0, 1)$ with $F'(x) = x^p$. By FTC Part II (Theorem 9.3),
        $$L = \lim_{n\to\infty} S_n = \int_0^1 x^p\,dx = \left[\frac{x^{p+1}}{p + 1}\right]_0^1 = \frac{1}{p + 1} - 0 = \frac{1}{p + 1}.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Whereas 2023–24 Q4(a)(i) proved $\frac{1}{n^{k+1}}\sum_{j=1}^n j^k \to \frac{1}{k+1}$ for integer $k \ge 1$ via Stolz's Theorem in order to compute $\int_0^a x^k\,dx$, here Chapter 9's FTC reverses the flow and evaluates the limit for <em>every real</em> $p > 0$ in three lines!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 将分母 $n^{p+1}$ 拆解为 $n \cdot n^p$，把 $\frac{1}{n}$ 留作等距步长，把 $n^p$ 并入分子化为右端点 $\left(\frac{k}{n}\right)^p$。</p>
      <ol>
        <li><strong>(i) 构造被积函数、分割与样点：</strong> 对任意 $n \in \mathbb{Z}_+$，将 $S_n$ 改写为：
        $$S_n = \frac{1}{n}\sum_{k=1}^n \left(\frac{k}{n}\right)^p.$$
        故取 <em>(1)</em> 定义在 $[0, 1]$ 上的函数 $f(x) = x^p$（因 $p > 0$，规定 $f(0) = 0$），以及 <em>(2)</em> $[0, 1]$ 的 $n$ 等分分割 $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\right\}$（步长 $\Delta x_k = \frac{1}{n}$），每段取右端点 $x_k^* = \frac{k}{n} \in \left[\frac{k-1}{n}, \frac{k}{n}\right]$，其黎曼和即为 $S_n$。</li>
        <li><strong>(ii) 极限存在性论证与积分求值：</strong> 因 $p > 0$，$f(x) = x^p$ 在闭区间 $[0, 1]$ 上连续且严格递增，故黎曼可积（甚至可直接由单调伸缩得 $S_n = U(f, P_n)$ 且 $U(f, P_n) - L(f, P_n) = \frac{f(1)-f(0)}{n} = \frac{1}{n} \to 0$，由夹逼定理立证 $S_n \to \int_0^1 x^p\,dx$！）。又因 $p + 1 > 1$，原函数 $F(x) = \frac{x^{p+1}}{p + 1}$ 在 $[0, 1]$ 上连续且在 $(0, 1)$ 内满足 $F'(x) = x^p$，套用牛顿–莱布尼茨公式（定理 9.3）得：
        $$L = \lim_{n\to\infty} S_n = \int_0^1 x^p\,dx = \left[\frac{x^{p+1}}{p + 1}\right]_0^1 = \frac{1}{p + 1}.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 对比第 8 章 2023–24 真题 Q4(a)（对正整数 $k$ 用 Stolz 定理先算该极限再按定义证积分），利用微积分基本定理反向回推，不仅免去了繁琐代数求和，还将结论一次性推广到了任意正实数 $p \in (0, \infty)$！</p>`
    },
    {
      id: "mfc-ch12-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2019–20 Exam · Section D Question 11(c)(i)–(ii) [6 marks: 4+2]",
      sourceTagZh: "2019–20 真题 · Section D 第 11(c) 题 [6 分]（根式和提公因子识别左端点黎曼和）",
      questionEn: String.raw`<p>Let $\{S_n\}$ ($n \in \mathbb{Z}_+$) be the sequence defined by</p>
      $$S_n = \sum_{k=1}^n \sqrt{\frac{1}{n^2} + \frac{k - 1}{n^3}} = \frac{1}{n} + \sqrt{\frac{1}{n^2} + \frac{1}{n^3}} + \sqrt{\frac{1}{n^2} + \frac{2}{n^3}} + \cdots + \sqrt{\frac{1}{n^2} + \frac{n - 1}{n^3}}.$$
      <p>(i) <code>[4 marks]</code> Find a function $f$ and a partition $P_n$ over the interval $[0, 1]$ (specifying the sample points) such that the corresponding Riemann sum equals $S_n$ for all $n \in \mathbb{Z}_+$.</p>
      <p>(ii) <code>[2 marks]</code> Justify why $\lim_{n \to \infty} S_n$ exists and compute its exact value.</p>`,
      questionZh: String.raw`<p>对正整数 $n \in \mathbb{Z}_+$，定义数列 $\{S_n\}$ 为：</p>
      $$S_n = \sum_{k=1}^n \sqrt{\frac{1}{n^2} + \frac{k - 1}{n^3}} = \frac{1}{n} + \sqrt{\frac{1}{n^2} + \frac{1}{n^3}} + \sqrt{\frac{1}{n^2} + \frac{2}{n^3}} + \cdots + \sqrt{\frac{1}{n^2} + \frac{n - 1}{n^3}}.$$
      <p>(i) <code>[4 分]</code> 找出区间 $[0, 1]$ 上的一个函数 $f$ 与分割 $P_n$（指明每段取样点），使得对一切 $n \in \mathbb{Z}_+$，相应的黎曼和恰好等于 $S_n$。</p>
      <p>(ii) <code>[2 分]</code> 严格说明极限 $\lim_{n \to \infty} S_n$ 为何存在，并求出其精确值。</p>`,
      hintEn: String.raw`Use $n \in \mathbb{Z}_+ \implies \sqrt{\frac{1}{n^2}} = \frac{1}{n}$ to factor $\frac{1}{n^2}$ out from inside the square root so a step factor $\frac{1}{n}$ appears outside, then match the remaining inner expression to a uniform partition of $[0, 1]$; in (ii), state continuity on $[0, 1]$ before integrating.`,
      hintZh: String.raw`利用 $n \in \mathbb{Z}_+ \implies \sqrt{\frac{1}{n^2}} = \frac{1}{n}$ 从根号内提取公因式 $\frac{1}{n^2}$ 使根号外出现步长因子 $\frac{1}{n}$，再将根号内剩余表达式与 $[0, 1]$ 的等距分割相匹配；(ii) 中先阐明函数在 $[0, 1]$ 上的连续性再求积分。`,
      answerShortEn: String.raw`(i) $f(x) = \sqrt{1 + x}$ on $[0, 1]$, $P_n = \left\{0, \frac{1}{n}, \dots, 1\right\}$ with left endpoints $x_k^* = \frac{k - 1}{n}$; (ii) $\dfrac{4\sqrt{2} - 2}{3}$.`,
      answerShortZh: String.raw`(i) $[0, 1]$ 上取 $f(x) = \sqrt{1 + x}$，等距分割 $P_n = \left\{0, \frac{1}{n}, \dots, 1\right\}$ 配左端点 $x_k^* = \frac{k - 1}{n}$；(ii) $\dfrac{4\sqrt{2} - 2}{3}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Pull $\frac{1}{n^2}$ out of the radical to reveal the step width $\frac{1}{n}$ multiplying $\sqrt{1 + \frac{k-1}{n}}$, the left-endpoint Riemann sum of $\sqrt{1 + x}$ on $[0, 1]$.</p>
      <ol>
        <li><strong>Part (i) — Factoring &amp; left-endpoint identification:</strong> Since $n \in \mathbb{Z}_+$ is positive, $\sqrt{\frac{1}{n^2}} = \frac{1}{n}$, so for each $k \in \{1, \dots, n\}$,
        $$\sqrt{\frac{1}{n^2} + \frac{k - 1}{n^3}} = \sqrt{\frac{1}{n^2}\left(1 + \frac{k - 1}{n}\right)} = \frac{1}{n}\sqrt{1 + \frac{k - 1}{n}}.$$
        Define $f : [0, 1] \to \mathbb{R}$ by $f(x) = \sqrt{1 + x}$, let $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\right\}$ be the uniform partition of $[0, 1]$ ($\Delta x_k = \frac{1}{n}$), and choose the <em>left-endpoint</em> sample points $x_k^* = x_{k-1} = \frac{k - 1}{n} \in \left[\frac{k-1}{n}, \frac{k}{n}\right]$. Then $\sum_{k=1}^n f(x_k^*)\Delta x_k = \frac{1}{n}\sum_{k=1}^n \sqrt{1 + \frac{k-1}{n}} = S_n$.</li>
        <li><strong>Part (ii) — Justifying existence &amp; evaluating the limit (2019–20 Examiner Feedback):</strong> Because $f(x) = \sqrt{1 + x}$ is continuous on $[0, 1]$, $f$ is Riemann integrable on $[0, 1]$ (Theorem 8.8), and the Riemann-sum convergence theorem guarantees $\lim_{n\to\infty} S_n$ exists and equals $\int_0^1 \sqrt{1 + x}\,dx$ (indeed, $f$ is increasing so $S_n = L(f, P_n)$ with $U(f, P_n) - L(f, P_n) = \frac{\sqrt{2} - 1}{n} \to 0$). By FTC Part II,
        $$\lim_{n\to\infty} S_n = \int_0^1 (1 + x)^{1/2}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^1 = \frac{4\sqrt{2} - 2}{3}.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Notice that <code>mfc-ch12-q3</code> (2024–25 Q4d, right endpoints $\frac{i}{n}$) and this problem (2019–20 Q11c, left endpoints $\frac{k-1}{n}$) are literally $U(f, P_n)$ and $L(f, P_n)$ for the exact same integral $\int_0^1 \sqrt{1+x}\,dx = \frac{4\sqrt{2}-2}{3}$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 从根号内提出公因子 $\frac{1}{n^2}$ 化出根号外的步长 $\frac{1}{n}$，即可识别出 $f(x) = \sqrt{1 + x}$ 在 $[0, 1]$ 上的左端点黎曼和。</p>
      <ol>
        <li><strong>(i) 根式变形与左端点黎曼和指认：</strong> 因 $n \in \mathbb{Z}_+ > 0$，有 $\sqrt{\frac{1}{n^2}} = \frac{1}{n}$，对每个 $1 \le k \le n$ 变形得：
        $$\sqrt{\frac{1}{n^2} + \frac{k - 1}{n^3}} = \sqrt{\frac{1}{n^2}\left(1 + \frac{k - 1}{n}\right)} = \frac{1}{n}\sqrt{1 + \frac{k - 1}{n}}.$$
        在 $[0, 1]$ 上取函数 $f(x) = \sqrt{1 + x}$、$n$ 等分分割 $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\right\}$（$\Delta x_k = \frac{1}{n}$），并在第 $k$ 段 $\left[\frac{k-1}{n}, \frac{k}{n}\right]$ 取<strong>左端点</strong>样点 $x_k^* = \frac{k - 1}{n}$，其黎曼和即为 $S_n$。</li>
        <li><strong>(ii) 极限存在性依据与积分计算（落实 2019–20 考官 Feedback）：</strong> 因 $f(x) = \sqrt{1 + x}$ 在闭区间 $[0, 1]$ 上连续，故黎曼可积（定理 8.8），从而左端点黎曼和序列 $\{S_n\}$ 的极限存在且等于 $\int_0^1 \sqrt{1 + x}\,dx$（亦可由 $f$ 递增知 $S_n = L(f, P_n)$ 且 $U - L = \frac{\sqrt{2} - 1}{n} \to 0$ 夹逼得证）。套用牛顿–莱布尼茨公式得：
        $$\lim_{n\to\infty} S_n = \int_0^1 (1 + x)^{1/2}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^1 = \frac{4\sqrt{2} - 2}{3}.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 把第 3 题（2024–25 Q4d 右端点 $\frac{i}{n}$）与本题（2019–20 Q11c 左端点 $\frac{k-1}{n}$）对照来看——它们恰好是同一个递增函数 $\sqrt{1 + x}$ 在 $[0, 1]$ 上的上达布和 $U(f, P_n)$ 与下达布和 $L(f, P_n)$，殊途同归收敛于 $\frac{4\sqrt{2} - 2}{3}$！</p>`
    },
    {
      id: "mfc-ch12-q6",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "2019–20 Exam · Section C Question 9(b)(iii)–(iv) [5 marks: 3+2]",
      sourceTagZh: "2019–20 真题 · Section C 第 9(b)(iii)–(iv) 题 [5 分]（调和级数部分和之差极限与平移尾项）",
      questionEn: String.raw`<p>A sequence $\{x_n\}$ is defined recursively by $x_1 = 1$ and $x_{n+1} = x_n + \dfrac{1}{n + 1}$ for $n = 1, 2, 3, \dots$.</p>
      <p>(a) <em>(Q9(b)(iii))</em> <code>[3 marks]</code> Prove that $\displaystyle\lim_{n \to \infty} (x_{3n} - x_{2n}) = \int_2^3 \frac{1}{x}\,dx$, and evaluate this integral.</p>
      <p>(b) <em>(Q9(b)(iv))</em> <code>[2 marks]</code> Deduce the value of $\displaystyle\lim_{n \to \infty} (x_{3n} - x_{2n+3})$.</p>`,
      questionZh: String.raw`<p>数列 $\{x_n\}$ 由递推关系 $x_1 = 1$ 及 $x_{n+1} = x_n + \dfrac{1}{n + 1}\ (n = 1, 2, 3, \dots)$ 定义。</p>
      <p>(a) <em>（原卷 Q9(b)(iii)）</em> <code>[3 分]</code> 证明等式 $\displaystyle\lim_{n \to \infty} (x_{3n} - x_{2n}) = \int_2^3 \frac{1}{x}\,dx$，并求出该积分的值。</p>
      <p>(b) <em>（原卷 Q9(b)(iv)）</em> <code>[2 分]</code> 由此求极限 $\displaystyle\lim_{n \to \infty} (x_{3n} - x_{2n+3})$。</p>`,
      hintEn: String.raw`In (a), unroll the recursion from $x_1, x_2, x_3$ to express $x_m$ as an explicit finite sum, then factor the step width $\frac{1}{n}$ out of the $n$ terms remaining in $x_{3n} - x_{2n}$ and compare with Darboux sums on $[2, 3]$. In (b), use the recursion to express the difference between $x_{2n+3}$ and $x_{2n}$.`,
      hintZh: String.raw`(a) 从 $x_1, x_2, x_3$ 出发展开递推式写出 $x_m$ 的求和表达式，再从 $x_{3n} - x_{2n}$ 剩余的 $n$ 项中提出步长因子 $\frac{1}{n}$，结合 $[2, 3]$ 上的达布和论证收敛；(b) 利用递推关系写出 $x_{2n+3}$ 与 $x_{2n}$ 之差。`,
      answerShortEn: String.raw`(a) $\displaystyle\int_2^3 \frac{1}{x}\,dx = \log\frac{3}{2}$; (b) $\log\dfrac{3}{2}$.`,
      answerShortZh: String.raw`(a) $\displaystyle\int_2^3 \frac{1}{x}\,dx = \log\frac{3}{2}$；(b) $\log\dfrac{3}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Unroll the recursion into the harmonic partial sums $x_m = \sum_{j=1}^m \frac{1}{j}$, trap $x_{3n} - x_{2n}$ via the monotone Darboux sums of $\frac{1}{x}$ on $[2, 3]$, and peel off three vanishing terms in (b).</p>
      <ol>
        <li><strong>Part (a) — Harmonic difference as a Darboux/Riemann sum on $[2, 3]$:</strong> By induction from $x_1 = 1$ and $x_{m+1} = x_m + \frac{1}{m+1}$, we have $x_m = \sum_{j=1}^m \frac{1}{j}$ for every $m \in \mathbb{Z}_+$. Hence, for every $n \in \mathbb{Z}_+$,
        $$x_{3n} - x_{2n} = \sum_{k=1}^n \frac{1}{2n + k} = \frac{1}{n}\sum_{k=1}^n \frac{1}{2 + k/n}.$$
        Let $f(x) = \frac{1}{x}$ on $[2, 3]$, and let $P_n = \left\{2, 2 + \frac{1}{n}, 2 + \frac{2}{n}, \dots, 3\right\}$ be the uniform partition of $[2, 3]$ ($\Delta x_k = \frac{1}{n}$). Since $f$ is continuous and strictly decreasing on $[2, 3]$, $x_{3n} - x_{2n} = L(f, P_n)$, while $U(f, P_n) = \frac{1}{n}\sum_{k=1}^n \frac{1}{2 + (k-1)/n}$ satisfies the telescoping bound
        $$U(f, P_n) - L(f, P_n) = \frac{1}{n}\bigl(f(2) - f(3)\bigr) = \frac{1}{n}\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{1}{6n} \xrightarrow{n\to\infty} 0.$$
        Because $L(f, P_n) \le \int_2^3 \frac{1}{x}\,dx \le U(f, P_n) = L(f, P_n) + \frac{1}{6n}$, the Squeeze Theorem proves
        $$\lim_{n\to\infty} (x_{3n} - x_{2n}) = \int_2^3 \frac{1}{x}\,dx = \bigl[\log x\bigr]_2^3 = \log 3 - \log 2 = \log\frac{3}{2}.$$</li>
        <li><strong>Part (b) — Peeling off three finite shift terms:</strong> Applying the recursion three times from $2n$ gives $x_{2n+3} = x_{2n} + \frac{1}{2n+1} + \frac{1}{2n+2} + \frac{1}{2n+3}$ for every $n \in \mathbb{Z}_+$. Subtracting from $x_{3n}$ yields the exact identity
        $$x_{3n} - x_{2n+3} = (x_{3n} - x_{2n}) - \left(\frac{1}{2n + 1} + \frac{1}{2n + 2} + \frac{1}{2n + 3}\right).$$
        Since $\lim_{n\to\infty}\frac{1}{2n + r} = 0$ for $r \in \{1, 2, 3\}$, the Algebra of Sequence Limits (Theorem 2.12) gives $\lim_{n\to\infty}(x_{3n} - x_{2n+3}) = \log\frac{3}{2} - (0 + 0 + 0) = \log\frac{3}{2}$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Even though $\{x_n\}$ diverges to $+\infty$, any proportional index window $x_{bn} - x_{an}$ ($0 < a < b$, $a, b \in \mathbb{Z}_+$) converges to $\int_a^b \frac{1}{x}\,dx = \log\frac{b}{a}$, and shifting an index by a fixed constant $c$ adds/subtracts $|c|$ terms of size $O(1/n) \to 0$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 由递推式还原调和级数部分和 $x_m = \sum_{j=1}^m \frac{1}{j}$，利用 $\frac{1}{x}$ 在 $[2, 3]$ 上严格递减的达布伸缩误差界证出 (a)，再剥离三个趋于零的尾项秒解 (b)。</p>
      <ol>
        <li><strong>(a) 化为 $[2, 3]$ 上的下达布和并夹逼收尾：</strong> 由 $x_1 = 1$ 与 $x_{m+1} = x_m + \frac{1}{m+1}$ 归纳知对一切 $m \in \mathbb{Z}_+$ 有 $x_m = \sum_{j=1}^m \frac{1}{j}$。故对任意 $n \in \mathbb{Z}_+$：
        $$x_{3n} - x_{2n} = \sum_{k=1}^n \frac{1}{2n + k} = \frac{1}{n}\sum_{k=1}^n \frac{1}{2 + k/n}.$$
        考察连续且严格递减函数 $f(x) = \frac{1}{x}$ 在 $[2, 3]$ 上的 $n$ 等分分割 $P_n = \left\{2, 2 + \frac{1}{n}, \dots, 3\right\}$（步长 $\frac{1}{n}$）。此时 $x_{3n} - x_{2n} = L(f, P_n)$，而左端点上和 $U(f, P_n)$ 与其差值首尾相消：
        $$U(f, P_n) - L(f, P_n) = \frac{1}{n}\bigl(f(2) - f(3)\bigr) = \frac{1}{n}\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{1}{6n} \xrightarrow{n\to\infty} 0.$$
        由 $L(f, P_n) \le \int_2^3 \frac{1}{x}\,dx \le L(f, P_n) + \frac{1}{6n}$ 及夹逼定理（定理 2.18），立得
        $$\lim_{n\to\infty}(x_{3n} - x_{2n}) = \int_2^3 \frac{1}{x}\,dx = \bigl[\log x\bigr]_2^3 = \log\frac{3}{2}.$$</li>
        <li><strong>(b) 剥离有限个平移尾项求极限：</strong> 由递推关系，对任意 $n \in \mathbb{Z}_+$ 恒有 $x_{2n+3} = x_{2n} + \frac{1}{2n+1} + \frac{1}{2n+2} + \frac{1}{2n+3}$，故恒等变形为：
        $$x_{3n} - x_{2n+3} = (x_{3n} - x_{2n}) - \left(\frac{1}{2n + 1} + \frac{1}{2n + 2} + \frac{1}{2n + 3}\right).$$
        当 $n \to \infty$ 时，括号内三个分式均趋于 $0$，结合 (a) 及数列极限加减法则（定理 2.12）得 $\lim_{n\to\infty}(x_{3n} - x_{2n+3}) = \log\frac{3}{2} - 0 = \log\frac{3}{2}$。</li>
      </ol>
      <p><strong>方法总结：</strong> 尽管调和部分和 $\{x_n\}$ 本身发散到 $+\infty$，但按固定正整数比例截取的窗口差 $x_{bn} - x_{an}\ (0 < a < b)$ 必收敛于 $\int_a^b \frac{1}{x}\,dx = \log\frac{b}{a}$；且下标做常数个平移只会增减有限个 $O(1/n)$ 无穷小项，绝不改变极限值！</p>`
    },
    {
      id: "mfc-ch12-q7",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2019–20 Exam · Section D Q12(a)(i) [4 marks] & Sec. 12.2 Multi-Technique Chaining",
      sourceTagZh: "2019–20 真题 · Section D 第 12(a)(i) 题 [4 分] 与多技术串联定积分综合",
      questionEn: String.raw`<p>Evaluate the following multi-technique integrals using the five-step routine of Section 12.2:</p>
      <p>(a) <em>(2019–20 Q12(a)(i) <code>[4 marks]</code> + definite bound)</em> Find the indefinite integral $\displaystyle\int 2x^3 e^{-x^2}\,dx$, verify your primitive by differentiation, and evaluate $\displaystyle\int_0^1 2x^3 e^{-x^2}\,dx$.</p>
      <p>(b) <em>(Adapted from Examples 12.4–12.5 &amp; Ch. 11)</em> Evaluate $\displaystyle\int_{-1}^1 \left(x^2\sinh x + \frac{x + 1}{1 + x^2}\right)dx$, stating explicitly where continuity, linearity, and parity are used.</p>`,
      questionZh: String.raw`<p>按第 12.2 节五步检查规程，串联多种积分技术计算下列两题：</p>
      <p>(a) <em>（2019–20 真题 Q12(a)(i) <code>[4 分]</code> 附定积分求值）</em> 求不定积分 $\displaystyle\int 2x^3 e^{-x^2}\,dx$，求导验算原函数，并计算 $\displaystyle\int_0^1 2x^3 e^{-x^2}\,dx$。</p>
      <p>(b) <em>（综合例 12.4–12.5 与第 11 章奇偶/双曲性质）</em> 计算定积分 $\displaystyle\int_{-1}^1 \left(x^2\sinh x + \frac{x + 1}{1 + x^2}\right)dx$，明确指出连续性、线性性质与奇偶对称性在何处发挥作用。</p>`,
      hintEn: String.raw`In (a), do not try to integrate $e^{-x^2}$ directly; peel off $2x\,dx$ to make a substitution for $x^2$ first, then apply integration by parts. In (b), split the rational term by numerator terms and check continuity and parity of each summand on $[-1, 1]$.`,
      hintZh: String.raw`(a) 切勿直接去积无初等原函数的 $e^{-x^2}$，应先拆出微分因子 $2x\,dx$ 对 $x^2$ 作换元降次，再接分部积分；(b) 将分式按分子拆成两项，逐项核验在对称区间 $[-1, 1]$ 上的连续性与奇偶性。`,
      answerShortEn: String.raw`(a) $-(x^2 + 1)e^{-x^2} + C$, definite integral $1 - \dfrac{2}{e}$; (b) $\dfrac{\pi}{2}$.`,
      answerShortZh: String.raw`(a) $-(x^2 + 1)e^{-x^2} + C$，定积分值为 $1 - \dfrac{2}{e}$；(b) $\dfrac{\pi}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Chain substitution $u = x^2$ into integration by parts in (a), and combine linearity with even/odd splitting on $[-1, 1]$ before applying $\arctan x$ in (b).</p>
      <ol>
        <li><strong>Part (a) — Substitution followed by parts on $\mathbb{R}$:</strong> Write $2x^3 e^{-x^2}\,dx = x^2 e^{-x^2}(2x\,dx)$ and set $u = x^2$, $du = 2x\,dx$. Applying integration by parts with $U(u) = u$ ($U' = 1$) and $V'(u) = e^{-u}$ ($V = -e^{-u}$) yields
        $$\int 2x^3 e^{-x^2}\,dx = \int u e^{-u}\,du = -u e^{-u} + \int e^{-u}\,du = -(u + 1)e^{-u} + C = -(x^2 + 1)e^{-x^2} + C.$$
        <em>Differentiation check:</em> $\frac{d}{dx}\bigl[-(x^2 + 1)e^{-x^2} + C\bigr] = -2x e^{-x^2} - (x^2 + 1)(-2x e^{-x^2}) = 2x^3 e^{-x^2}$. Since $2x^3 e^{-x^2}$ is continuous on $[0, 1]$, FTC Part II gives $\int_0^1 2x^3 e^{-x^2}\,dx = \bigl[-(x^2 + 1)e^{-x^2}\bigr]_0^1 = -2e^{-1} - (-1) = 1 - \frac{2}{e}$.</li>
        <li><strong>Part (b) — Continuity, linearity &amp; parity on $[-1, 1]$:</strong> Since $1 + x^2 \ge 1 > 0$, all three functions $g_1(x) = x^2\sinh x$, $g_2(x) = \frac{x}{1 + x^2}$, and $g_3(x) = \frac{1}{1 + x^2}$ are continuous on $[-1, 1]$, hence Riemann integrable on $[-1, 1]$ (Theorem 8.8). Linearity (Theorem 8.13) splits the integral into $\int_{-1}^1 g_1 + \int_{-1}^1 g_2 + \int_{-1}^1 g_3$. On $[-1, 1]$, $g_1(-x) = x^2(-\sinh x) = -g_1(x)$ (odd) and $g_2(-x) = -\frac{x}{1+x^2} = -g_2(x)$ (odd), while $g_3(-x) = g_3(x)$ (even). By Proposition 11.13 and FTC Part II,
        $$\int_{-1}^1 \left(x^2\sinh x + \frac{x + 1}{1 + x^2}\right)dx = 0 + 0 + 2\int_0^1 \frac{1}{1 + x^2}\,dx = 2\bigl[\arctan x\bigr]_0^1 = \frac{\pi}{2}.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever an odd power $x^{2m+1}$ multiplies $e^{\pm x^2}$ ($m \in \mathbb{N}$), substituting $u = x^2$ ($du = 2x\,dx$) reduces the integral to $\frac{1}{2}\int u^m e^{\pm u}\,du$, which always has an elementary primitive via $m$ integrations by parts—unlike even powers $x^{2m} e^{-x^2}$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> (a) 先令 $u = x^2$ 换元降次再做一次分部积分；(b) 先验连续性拆成三项，利用对称区间消去两个奇函数项，仅剩偶函数套 $\arctan x$。</p>
      <ol>
        <li><strong>(a) 先换元后分部（定义域 $\mathbb{R}$）：</strong> 改写 $2x^3 e^{-x^2}\,dx = x^2 e^{-x^2}(2x\,dx)$，令 $u = x^2,\ du = 2x\,dx$；再取 $U(u) = u\ (U' = 1),\ V'(u) = e^{-u}\ (V = -e^{-u})$ 分部积分：
        $$\int 2x^3 e^{-x^2}\,dx = \int u e^{-u}\,du = -u e^{-u} + \int e^{-u}\,du = -(u + 1)e^{-u} + C = -(x^2 + 1)e^{-x^2} + C.$$
        <em>求导验算：</em> $\bigl[-(x^2 + 1)e^{-x^2} + C\bigr]' = -2x e^{-x^2} + 2x(x^2 + 1)e^{-x^2} = 2x^3 e^{-x^2}$。因被积函数在 $[0, 1]$ 上连续，代入上下限得 $\bigl[-(x^2 + 1)e^{-x^2}\bigr]_0^1 = -2e^{-1} - (-1) = 1 - \frac{2}{e}$。</li>
        <li><strong>(b) 连续性、线性拆分与奇偶消去：</strong> 因 $1 + x^2 \ge 1 > 0$，三个分项 $g_1(x) = x^2\sinh x$、$g_2(x) = \frac{x}{1 + x^2}$ 与 $g_3(x) = \frac{1}{1 + x^2}$ 在 $[-1, 1]$ 上均连续，故黎曼可积（定理 8.8），由线性性质拆为三项积分之和。在对称区间 $[-1, 1]$ 上，$g_1(-x) = -g_1(x)$ 与 $g_2(-x) = -g_2(x)$ 均为奇函数，而 $g_3(-x) = g_3(x)$ 为偶函数。调用命题 11.13 与式 (10.1) 立得：
        $$\int_{-1}^1 \left(x^2\sinh x + \frac{x + 1}{1 + x^2}\right)dx = 0 + 0 + 2\int_0^1 \frac{1}{1 + x^2}\,dx = 2\bigl[\arctan x\bigr]_0^1 = \frac{\pi}{2}.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 重要规律——凡是<em>奇次幂</em> $x^{2m+1} e^{-x^2}\ (m \in \mathbb{N})$，令 $u = x^2$ 后必化为初等可积的 $\frac{1}{2}\int u^m e^{-u}\,du$（分部 $m$ 次即出）；而<em>偶次幂</em>（如 $e^{-x^2}, x^2 e^{-x^2}$）则落入非初等高斯积分家族！</p>`
    },
    {
      id: "mfc-ch12-q8",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Synthesis · Gaussian Function G(x) = ∫_0^x e^{-t^2} dt: Taylor, Limit & Error Bound",
      sourceTagZh: "综合改编题 · 高斯累积函数 G(x) 的麦克劳林多项式、0/0 极限与严格误差上下界",
      questionEn: String.raw`<p>Let $G(x) := \displaystyle\int_0^x e^{-t^2}\,dt$ for $x \in \mathbb{R}$ (Example 12.1).</p>
      <p>(a) Using FTC Part I, find the degree-$3$ Maclaurin polynomial $T_3[G; 0](x)$ (and also record $T_5[G; 0](x)$).</p>
      <p>(b) Evaluate the limit $\displaystyle\lim_{x \to 0} \frac{x - \int_0^x e^{-t^2}\,dt}{x^3}$.</p>
      <p>(c) Using Taylor's Theorem with Lagrange remainder on $\phi(u) = e^{-u}$ at $a = 0$, prove that $1 - u \le e^{-u} \le 1 - u + \frac{u^2}{2}$ for all $u \ge 0$, and deduce the certified error inequality</p>
      $$0 \le G\!\left(\frac{1}{2}\right) - \frac{11}{24} \le \frac{1}{320}.$$`,
      questionZh: String.raw`<p>对一切 $x \in \mathbb{R}$，定义高斯累积函数 $G(x) := \displaystyle\int_0^x e^{-t^2}\,dt$（讲义例 12.1）。</p>
      <p>(a) 利用微积分基本定理第一部分（FTC Part I），求 $G$ 在 $0$ 处的三阶麦克劳林多项式 $T_3[G; 0](x)$（并顺带写出五阶多项式 $T_5[G; 0](x)$）。</p>
      <p>(b) 求极限 $\displaystyle\lim_{x \to 0} \frac{x - \int_0^x e^{-t^2}\,dt}{x^3}$。</p>
      <p>(c) 对 $\phi(u) = e^{-u}$ 在 $a = 0$ 处应用带拉格朗日余项的泰勒定理，证明对一切 $u \ge 0$ 恒有 $1 - u \le e^{-u} \le 1 - u + \frac{u^2}{2}$，并由此推导出严格误差估计：</p>
      $$0 \le G\!\left(\frac{1}{2}\right) - \frac{11}{24} \le \frac{1}{320}.$$`,
      hintEn: String.raw`In (a), start from $G(0) = 0$ and apply FTC Part I to $G'(x)$ to evaluate the derivatives of $G$ at $0$. In (b), substitute $G(x) = T_3[G; 0](x) + O(x^4)$ as $x \to 0$ from part (a) (or apply L'Hôpital's Rule with FTC Part I). In (c), bound the Lagrange remainders of $\phi(u) = e^{-u}$ of degrees $1$ and $2$ for $u \ge 0$, set $u = t^2$, and apply order preservation (Theorem 8.13(2)) on $\left[0, \frac{1}{2}\right]$.`,
      hintZh: String.raw`(a) 从 $G(0) = 0$ 出发，结合 FTC 第一部分求出 $G'(x)$ 并逐次计算 $G$ 在 $0$ 处的各阶导数；(b) 代入第 (a) 问所得局部展开 $G(x) = T_3[G; 0](x) + O(x^4)\ (x \to 0)$ 约分（或配合 FTC I 使用洛必达法则）；(c) 对 $\phi(u) = e^{-u}\ (u \ge 0)$ 分别写出 $1$ 阶与 $2$ 阶拉格朗日余项定号，令 $u = t^2$ 后在 $\left[0, \frac{1}{2}\right]$ 上应用积分保序性（定理 8.13(2)）。`,
      answerShortEn: String.raw`(a) $T_3[G; 0](x) = x - \frac{x^3}{3}$ ($T_5[G; 0](x) = x - \frac{x^3}{3} + \frac{x^5}{10}$); (b) $\dfrac{1}{3}$; (c) Integrating $1 - t^2 \le e^{-t^2} \le 1 - t^2 + \frac{t^4}{2}$ on $[0, 1/2]$ yields $\frac{11}{24} \le G(1/2) \le \frac{11}{24} + \frac{1}{320}$.`,
      answerShortZh: String.raw`(a) $T_3[G; 0](x) = x - \frac{x^3}{3}$（$T_5[G; 0](x) = x - \frac{x^3}{3} + \frac{x^5}{10}$）；(b) $\dfrac{1}{3}$；(c) 在 $[0, 1/2]$ 上对 $1 - t^2 \le e^{-t^2} \le 1 - t^2 + \frac{t^4}{2}$ 保序积分即证。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine FTC Part I ($G'(x) = e^{-x^2}$), big-$O$ Taylor remainders (Chapter 7), and integral order preservation (Theorem 8.13(2)) to analyse $G(x)$ quantitatively without any elementary formula.</p>
      <ol>
        <li><strong>Part (a) — Maclaurin polynomials via FTC Part I:</strong> We have $G(0) = 0$ and $G'(x) = e^{-x^2} \implies G'(0) = 1$. Differentiating repeatedly gives $G''(x) = -2x e^{-x^2}$ ($G''(0) = 0$), $G^{(3)}(x) = (4x^2 - 2)e^{-x^2}$ ($G^{(3)}(0) = -2$), $G^{(4)}(x) = (12x - 8x^3)e^{-x^2}$ ($G^{(4)}(0) = 0$), and $G^{(5)}(0) = 12$. Hence
        $$T_3[G; 0](x) = x - \frac{2}{3!}x^3 = x - \frac{x^3}{3}, \qquad T_5[G; 0](x) = x - \frac{x^3}{3} + \frac{12}{5!}x^5 = x - \frac{x^3}{3} + \frac{x^5}{10}.$$</li>
        <li><strong>Part (b) — Evaluating $\lim_{x\to 0}\frac{x - G(x)}{x^3}$:</strong> Since $G \in C^\infty(\mathbb{R})$, Taylor's Theorem (Section 7.3) gives $G(x) = x - \frac{x^3}{3} + O(x^4)$ as $x \to 0$. Dividing by $x^3$ for $0 < |x| < 1$ yields $\frac{x - G(x)}{x^3} = \frac{1}{3} + O(x) \xrightarrow{x\to 0} \frac{1}{3}$. <em>(Check via L'Hôpital + FTC I: $\lim_{x\to 0}\frac{x - G(x)}{x^3} \stackrel{0/0}{=} \lim_{x\to 0}\frac{1 - e^{-x^2}}{3x^2} \stackrel{0/0}{=} \lim_{x\to 0}\frac{2x e^{-x^2}}{6x} = \lim_{x\to 0}\frac{e^{-x^2}}{3} = \frac{1}{3}$.)</em></li>
        <li><strong>Part (c) — Taylor sandwich &amp; certified integral bound:</strong> Let $\phi(u) = e^{-u}$, so $\phi(0) = 1, \phi'(0) = -1, \phi''(u) = e^{-u}, \phi^{(3)}(u) = -e^{-u}$. At $u = 0$, $1 - 0 = e^0 = 1$ holds. For any $u > 0$, Theorem 7.9 with $n = 1$ gives $\xi_1 \in (0, u)$ such that $e^{-u} = 1 - u + \frac{e^{-\xi_1}}{2}u^2 \ge 1 - u$ (since $e^{-\xi_1} > 0$); Theorem 7.9 with $n = 2$ gives $\xi_2 \in (0, u)$ such that $e^{-u} = 1 - u + \frac{u^2}{2} - \frac{e^{-\xi_2}}{6}u^3 \le 1 - u + \frac{u^2}{2}$ (since $e^{-\xi_2} > 0$ and $u > 0$). Substituting $u = t^2 \ge 0$ gives $1 - t^2 \le e^{-t^2} \le 1 - t^2 + \frac{t^4}{2}$ for all $t \in \left[0, \frac{1}{2}\right]$. Integrating over $\left[0, \frac{1}{2}\right]$ via Theorem 8.13(2):
        $$\frac{11}{24} = \left[t - \frac{t^3}{3}\right]_0^{1/2} \le G\!\left(\frac{1}{2}\right) \le \left[t - \frac{t^3}{3} + \frac{t^5}{10}\right]_0^{1/2} = \frac{11}{24} + \frac{1}{320},$$
        so $0 \le G\!\left(\frac{1}{2}\right) - \frac{11}{24} \le \frac{1}{320} = 0.003125$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Compare precision! Using just two polynomial terms $\frac{11}{24} \approx 0.45833$ bounds $G(1/2) \approx 0.46128$ within $0.00313$—an accuracy that would require at least $36$ subintervals of a monotone Riemann sum on $[0, 1/2]$ (since $\frac{1 - e^{-1/4}}{2n} \le \frac{1}{320} \iff n \ge 160(1 - e^{-1/4}) \approx 35.4$)!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 联立 FTC I（$G'(x) = e^{-x^2}$）、第 7 章大 $O$ 泰勒余项与第 8 章积分保序性（定理 8.13(2)），无需任何初等原函数即可完成展开、求极限与高精度定界。</p>
      <ol>
        <li><strong>(a) 由 FTC I 求麦克劳林多项式：</strong> 由 $G(0) = 0$ 与 $G'(x) = e^{-x^2}$ 得 $G'(0) = 1$；逐次求导得 $G''(x) = -2x e^{-x^2}\ (G''(0) = 0)$、$G^{(3)}(x) = (4x^2 - 2)e^{-x^2}\ (G^{(3)}(0) = -2)$、$G^{(4)}(x) = (12x - 8x^3)e^{-x^2}\ (G^{(4)}(0) = 0)$ 及 $G^{(5)}(0) = 12$。因此：
        $$T_3[G; 0](x) = x - \frac{x^3}{3}, \qquad T_5[G; 0](x) = x - \frac{x^3}{3} + \frac{x^5}{10}.$$</li>
        <li><strong>(b) 求 $0/0$ 型极限：</strong> 因 $G \in C^\infty(\mathbb{R})$，由 7.3 节局部大 $O$ 余项性质知当 $x \to 0$ 时 $G(x) = x - \frac{x^3}{3} + O(x^4)$；对 $0 < |x| < 1$ 同除以 $x^3$ 得 $\frac{x - G(x)}{x^3} = \frac{1}{3} + O(x) \xrightarrow{x\to 0} \frac{1}{3}$。<em>（亦可用洛必达法则配合 FTC I 验证：$\lim_{x\to 0}\frac{x - G(x)}{x^3} = \lim_{x\to 0}\frac{1 - e^{-x^2}}{3x^2} = \lim_{x\to 0}\frac{2x e^{-x^2}}{6x} = \frac{1}{3}$。）</em></li>
        <li><strong>(c) 泰勒双侧不等式与保序积分定界：</strong> 设 $\phi(u) = e^{-u}$，则 $\phi(0) = 1, \phi'(0) = -1, \phi''(u) = e^{-u}, \phi^{(3)}(u) = -e^{-u}$。当 $u = 0$ 时等号成立；当 $u > 0$ 时，对 $n = 1$ 用定理 7.9 得 $\exists \xi_1 \in (0, u)$ 使 $e^{-u} = 1 - u + \frac{e^{-\xi_1}}{2}u^2 \ge 1 - u$；对 $n = 2$ 用定理 7.9 得 $\exists \xi_2 \in (0, u)$ 使 $e^{-u} = 1 - u + \frac{u^2}{2} - \frac{e^{-\xi_2}}{6}u^3 \le 1 - u + \frac{u^2}{2}$。令 $u = t^2 \ge 0$，在 $\left[0, \frac{1}{2}\right]$ 上应用积分保序性（定理 8.13(2)）：
        $$\frac{11}{24} = \left[t - \frac{t^3}{3}\right]_0^{1/2} \le G\!\left(\frac{1}{2}\right) \le \left[t - \frac{t^3}{3} + \frac{t^5}{10}\right]_0^{1/2} = \frac{11}{24} + \frac{1}{320},$$
        同减 $\frac{11}{24}$ 即证 $0 \le G\!\left(\frac{1}{2}\right) - \frac{11}{24} \le \frac{1}{320}$。</li>
      </ol>
      <p><strong>方法总结：</strong> 体会两种数值逼近工具的威力差距——仅用两项有理数 $\frac{11}{24} \approx 0.45833$ 就把真值 $G(1/2) \approx 0.46128$ 的误差锁死在 $\frac{1}{320} \approx 0.00313$ 以内，而若用单调端点黎曼和达到同等误差界，在 $[0, 1/2]$ 上至少需切分 $36$ 段（由 $\frac{1 - e^{-1/4}}{2n} \le \frac{1}{320}$ 得 $n \ge 160(1 - e^{-1/4}) \approx 35.4$）！</p>`
    },
    {
      id: "mfc-ch12-q9",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2023–24 Exam · Question 3(b)(iii) [7 marks total] & Variable-Bounds FTC (cf. 2018–19 Q11b)",
      sourceTagZh: "2023–24 真题 · 第 3(b)(iii) 题 [全题 7 分] 与双变限积分求导综合",
      questionEn: String.raw`<p>(a) Let $H(x) := \displaystyle\int_x^{x^2} e^{-t^2}\,dt$ for $x \in \mathbb{R}$. Find $H'(x)$, justifying your steps via FTC Part I and the Chain Rule.</p>
      <p>(b) <em>(2023–24 Exam · Q3(b)(iii))</em> Let $f(x) := \displaystyle\int_1^x e^{s^2}\,ds$ for all $x \in \mathbb{R}$. Calculate the Taylor polynomial of $f$ centered at $x_0 = 1$ accurate up to order-$2$ terms (writing $x = 1 + t$), and state a valid Lagrange remainder term $R_2[f; 1](1 + t)$, briefly describing the terms in your answer.</p>`,
      questionZh: String.raw`<p>(a) 对 $x \in \mathbb{R}$ 定义双变限积分函数 $H(x) := \displaystyle\int_x^{x^2} e^{-t^2}\,dt$。求导函数 $H'(x)$，并用 FTC 第一部分与链式法则说明每一步依据。</p>
      <p>(b) <em>（2023–24 真题 Q3(b)(iii)）</em> 设对一切 $x \in \mathbb{R}$ 有 $f(x) := \displaystyle\int_1^x e^{s^2}\,ds$。求 $f$ 在中心 $x_0 = 1$ 处精确到二阶项的泰勒多项式（记 $x = 1 + t$），并写出合法的拉格朗日余项 $R_2[f; 1](1 + t)$，简要说明余项中各符号的含义。</p>`,
      hintEn: String.raw`In (a), split the integral at a constant base point using $G(u) = \int_0^u e^{-t^2}\,dt$ and differentiate via FTC Part I and the Chain Rule (watching both the inner derivative and the lower-limit minus sign). In (b), use the equal-bounds integral property and FTC Part I to compute $f(1), f'(1), f''(1)$, and $f'''(\xi)$ in turn, and state explicitly where the intermediate point $\xi$ lies!`,
      hintZh: String.raw`(a) 引入固定基点的变上限函数 $G(u) = \int_0^u e^{-t^2}\,dt$ 将 $H(x)$ 拆分，再结合 FTC 第一部分与链式法则求导（留意内层导数因子与下限负号）；(b) 结合定积分同限性质与 FTC 第一部分依次求出 $f(1), f'(1), f''(1)$ 及 $f'''(\xi)$，务必写明介点 $\xi$ 的位置！`,
      answerShortEn: String.raw`(a) $H'(x) = 2x e^{-x^4} - e^{-x^2}$; (b) $T_2[f; 1](1 + t) = e t + e t^2$, with $R_2[f; 1](1 + t) = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}t^3$ for some $\xi$ strictly between $1$ and $1 + t$ ($t \neq 0$).`,
      answerShortZh: String.raw`(a) $H'(x) = 2x e^{-x^4} - e^{-x^2}$；(b) $T_2[f; 1](1 + t) = e t + e t^2$，余项 $R_2[f; 1](1 + t) = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}t^3$（当 $t \neq 0$ 时 $\xi$ 严格位于 $1$ 与 $1 + t$ 之间）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Split variable-bounds integrals at a fixed base point to apply FTC Part I + Chain Rule in (a), and differentiate $f(x) = \int_1^x e^{s^2}\,ds$ three times to build both $T_2$ and the Lagrange remainder in (b).</p>
      <ol>
        <li><strong>Part (a) — Differentiating $H(x) = \int_x^{x^2} e^{-t^2}\,dt$:</strong> Define $G(u) = \int_0^u e^{-t^2}\,dt$ on $\mathbb{R}$. Since $t \mapsto e^{-t^2}$ is continuous on $\mathbb{R}$, FTC Part I gives $G'(u) = e^{-u^2}$ for all $u \in \mathbb{R}$. By oriented interval additivity (Eq. 8.2–8.3), $H(x) = \int_0^{x^2} e^{-t^2}\,dt - \int_0^x e^{-t^2}\,dt = G(x^2) - G(x)$. Applying linearity and the Chain Rule (Theorem 4.21) yields
        $$H'(x) = G'(x^2)\cdot(x^2)' - G'(x) = e^{-(x^2)^2}\cdot 2x - e^{-x^2} = 2x e^{-x^4} - e^{-x^2}.$$</li>
        <li><strong>Part (b) — Order-2 Taylor polynomial &amp; Lagrange remainder at $x_0 = 1$:</strong> First, $f(1) = \int_1^1 e^{s^2}\,ds = 0$. Since $s \mapsto e^{s^2}$ is continuous on $\mathbb{R}$, FTC Part I gives $f'(x) = e^{x^2}$, hence $f'(1) = e^1 = e$. By the Product and Chain Rules, $f''(x) = 2x e^{x^2}$ ($f''(1) = 2e$) and $f'''(x) = 2e^{x^2} + 4x^2 e^{x^2} = (2 + 4x^2)e^{x^2}$. Setting $x = 1 + t$ ($t = x - 1$), we obtain
        $$T_2[f; 1](1 + t) = f(1) + f'(1)t + \frac{f''(1)}{2!}t^2 = 0 + e t + \frac{2e}{2}t^2 = e t + e t^2 = e(x - 1) + e(x - 1)^2.$$
        By Taylor's Theorem (Theorem 7.9), $f(1 + t) = T_2[f; 1](1 + t) + R_2[f; 1](1 + t)$ where, for $t \neq 0$, there exists a real point $\xi$ strictly between $1$ and $1 + t$ (i.e. $\xi \in (1, 1 + t)$ when $t > 0$, and $\xi \in (1 + t, 1)$ when $t < 0$) such that
        $$R_2[f; 1](1 + t) = \frac{f'''(\xi)}{3!}t^3 = \frac{(2 + 4\xi^2)e^{\xi^2}}{6}t^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}t^3$$
        (where $t = x - 1$ is the displacement from $x_0 = 1$ and $f'''(\xi) = (2 + 4\xi^2)e^{\xi^2}$ is the third derivative of $f$ evaluated at $\xi$; when $t = 0$, $R_2[f; 1](1) = 0$).</li>
      </ol>
      <p><strong>Method Summary (2023–24 Examiner Feedback):</strong> Always check $f(x_0) = \int_{x_0}^{x_0} = 0$ first, substitute $x^2 \mapsto (x^2)^2 = x^4$ carefully inside $G'(x^2)$, and write out "where $\xi$ lies strictly between $1$ and $1 + t$" explicitly to secure full remainder marks.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> (a) 以固定基点 $0$ 拆分成两个单变上限函数套链式法则；(b) 由 FTC I 求出一至三阶导数，写出二阶泰勒多项式并完整交代拉格朗日余项介点 $\xi$ 的范围。</p>
      <ol>
        <li><strong>(a) 双变限积分求导：</strong> 记 $G(u) = \int_0^u e^{-t^2}\,dt\ (u \in \mathbb{R})$，由被积函数连续及 FTC I 知 $G'(u) = e^{-u^2}$。由定向区间可加性（式 8.2–8.3），$H(x) = \int_0^{x^2} e^{-t^2}\,dt - \int_0^x e^{-t^2}\,dt = G(x^2) - G(x)$。应用求导线性性与链式法则（定理 4.21）得：
        $$H'(x) = G'(x^2)\cdot(2x) - G'(x) = 2x e^{-x^4} - e^{-x^2}.$$</li>
        <li><strong>(b) 中心 $x_0 = 1$ 处的二阶泰勒展开与余项（2023–24 真题 Q3(b)(iii)）：</strong> 初值 $f(1) = \int_1^1 e^{s^2}\,ds = 0$；由 FTC I 得 $f'(x) = e^{x^2}$，故 $f'(1) = e$；继续用链式与乘积法则求导得 $f''(x) = 2x e^{x^2}$（故 $f''(1) = 2e$）及 $f'''(x) = (2 + 4x^2)e^{x^2}$。令 $x = 1 + t\ (t = x - 1)$，二阶泰勒多项式为：
        $$T_2[f; 1](1 + t) = f(1) + f'(1)t + \frac{f''(1)}{2!}t^2 = e t + e t^2 = e(x - 1) + e(x - 1)^2.$$
        由带拉格朗日余项的泰勒定理（定理 7.9），对任意 $t \neq 0$，存在严格介于 $1$ 与 $1 + t$ 之间的实数 $\xi$（即当 $t > 0$ 时 $\xi \in (1, 1 + t)$，当 $t < 0$ 时 $\xi \in (1 + t, 1)$），使得余项为
        $$R_2[f; 1](1 + t) = \frac{f'''(\xi)}{3!}t^3 = \frac{(1 + 2\xi^2)e^{\xi^2}}{3}t^3$$
        （其中 $t = x - 1$ 为展开增量，$f'''(\xi) = (2 + 4\xi^2)e^{\xi^2}$ 为 $f$ 在介点 $\xi$ 处的三阶导数值；当 $t = 0$ 时余项为 $0$）。</li>
      </ol>
      <p><strong>方法总结（落实 2023–24 考官 Feedback）：</strong> (a) 代入上限 $x^2$ 时指数为 $-(x^2)^2 = -x^4$ 且必乘 $(x^2)' = 2x$；(b) 务必显式写出“$\xi$ 位于 $1$ 与 $1 + t$ 之间”，补齐当年大量考生遗漏的余项说明采分点。</p>`
    },
    {
      id: "mfc-ch12-q10",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2018–19 Exam · Section B (Part 3) Question 11(a) [5 marks] & Arctangent Sum",
      sourceTagZh: "2018–19 真题 · Section B 第 11(a) 题 [5 分]（连续函数右端点黎曼和收敛定理证明与应用）",
      questionEn: String.raw`<p>(a) <em>(2018–19 Section B · Q11(a))</em> <code>[5 marks]</code> Assume that a function $f : [0, 1] \to \mathbb{R}$ is continuous on $[0, 1]$. Prove from Riemann/Darboux integration principles that</p>
      $$\lim_{n \to \infty} \frac{\sum_{k=1}^n f\!\left(\frac{k}{n}\right)}{n} = \int_0^1 f(x)\,dx.$$
      <p>(b) Deduce the exact value of $\displaystyle\lim_{n \to \infty} \sum_{k=1}^n \frac{n}{n^2 + k^2}$.</p>`,
      questionZh: String.raw`<p>(a) <em>（2018–19 真题 Q11(a)）</em> <code>[5 分]</code> 设函数 $f : [0, 1] \to \mathbb{R}$ 在闭区间 $[0, 1]$ 上连续。请从黎曼/达布积分基本原理出发，严格证明：</p>
      $$\lim_{n \to \infty} \frac{\sum_{k=1}^n f\!\left(\frac{k}{n}\right)}{n} = \int_0^1 f(x)\,dx.$$
      <p>(b) 由此求极限 $\displaystyle\lim_{n \to \infty} \sum_{k=1}^n \frac{n}{n^2 + k^2}$ 的精确值。</p>`,
      hintEn: String.raw`In (a), combine Theorem 8.8 and Darboux's Criterion (Theorem 8.5) to fix a partition $Q$ with $U(f, Q) - L(f, Q) < \varepsilon/2$, compare the uniform partition $P_n$ against $P_n \cup Q$ on the subintervals containing interior points of $Q$ to show $U(f, P_n) - L(f, P_n) < \varepsilon$ for large $n$, and note that both the Riemann sum and the integral lie in $[L(f, P_n), U(f, P_n)]$. In (b), factor out $\frac{1}{n}$ so the summand becomes a function of $\frac{k}{n}$.`,
      hintZh: String.raw`(a) 结合定理 8.8 与达布判据（定理 8.5）先固定分割 $Q$ 使 $U(f, Q) - L(f, Q) < \varepsilon/2$，比较等距分割 $P_n$ 与公共加密 $P_n \cup Q$（统计含 $Q$ 内分点的子区间个数）以证 $n$ 充分大时 $U(f, P_n) - L(f, P_n) < \varepsilon$，再利用黎曼和与定积分同属 $[L(f, P_n), U(f, P_n)]$ 得证；(b) 提出步长因子 $\frac{1}{n}$，将通项化为关于 $\frac{k}{n}$ 的函数。`,
      answerShortEn: String.raw`(a) Proved via Darboux Criterion + common refinement $P_n \cup Q$ bounding $\left|\frac{1}{n}\sum_{k=1}^n f(k/n) - \int_0^1 f\right| \le U(f, P_n) - L(f, P_n) < \varepsilon$; (b) $\dfrac{\pi}{4}$.`,
      answerShortZh: String.raw`(a) 由达布判据与公共加密 $P_n \cup Q$ 证得 $\left|\frac{1}{n}\sum_{k=1}^n f(k/n) - \int_0^1 f\right| \le U(f, P_n) - L(f, P_n) < \varepsilon$；(b) $\dfrac{\pi}{4}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Trap both the right-endpoint Riemann sum $R_n = \frac{1}{n}\sum_{k=1}^n f(k/n)$ and $\int_0^1 f(x)\,dx$ inside $[L(f, P_n), U(f, P_n)]$, and force $U(f, P_n) - L(f, P_n) < \varepsilon$ via a fixed Darboux reference partition $Q$.</p>
      <ol>
        <li><strong>Part (a), Step 1 — Reference partition $Q$ via Theorem 8.8 &amp; Theorem 8.5:</strong> Because $f$ is continuous on $[0, 1]$, Theorem 8.8 implies $f \in \mathcal{R}([0, 1])$ and $f$ is bounded: choose $M > 0$ such that $|f(x)| \le M$ for all $x \in [0, 1]$. Let $\varepsilon > 0$. By the Darboux Criterion (Theorem 8.5), choose a fixed partition $Q = \{y_0, y_1, \dots, y_m\}$ of $[0, 1]$ ($m \in \mathbb{Z}_+$) such that $U(f, Q) - L(f, Q) < \frac{\varepsilon}{2}$.</li>
        <li><strong>Part (a), Step 2 — Bounding $U(f, P_n) - L(f, P_n)$ via $R_n^{\text{ref}} = P_n \cup Q$:</strong> For $n \in \mathbb{Z}_+$, let $P_n = \{0, \frac{1}{n}, \dots, 1\}$ ($I_k = [\frac{k-1}{n}, \frac{k}{n}]$, $\Delta x_k = \frac{1}{n}$). Split $\{1, \dots, n\}$ into $G_n = \{k : (\frac{k-1}{n}, \frac{k}{n}) \cap Q = \emptyset\}$ (subintervals untouched in $P_n \cup Q$) and $B_n = \{k : (\frac{k-1}{n}, \frac{k}{n}) \cap Q \neq \emptyset\}$. Since $Q$ has $m - 1$ interior points in $(0, 1)$, $|B_n| \le m - 1 < m$. By refinement monotonicity on $G_n$ and $M_k - m_k \le 2M$ on $B_n$:
        $$U(f, P_n) - L(f, P_n) \le \bigl(U(f, P_n \cup Q) - L(f, P_n \cup Q)\bigr) + |B_n|\cdot\frac{2M}{n} < \frac{\varepsilon}{2} + \frac{2mM}{n}.$$
        Choose $N \in \mathbb{Z}_+$ with $N > \frac{4mM}{\varepsilon}$; then $U(f, P_n) - L(f, P_n) < \varepsilon$ for all $n \ge N$.</li>
        <li><strong>Part (a), Step 3 — Sandwich conclusion:</strong> Since $\frac{k}{n} \in [\frac{k-1}{n}, \frac{k}{n}]$, we have $m_k \le f(k/n) \le M_k$ for each $k$, so $L(f, P_n) \le \frac{1}{n}\sum_{k=1}^n f(k/n) \le U(f, P_n)$, while $L(f, P_n) \le \int_0^1 f(x)\,dx \le U(f, P_n)$ by Definition 8.4. Hence for all $n \ge N$, $\left|\frac{1}{n}\sum_{k=1}^n f(k/n) - \int_0^1 f(x)\,dx\right| \le U(f, P_n) - L(f, P_n) < \varepsilon$.</li>
        <li><strong>Part (b) — Application to $\sum_{k=1}^n \frac{n}{n^2 + k^2}$:</strong> Divide numerator and denominator by $n^2$:
        $$\sum_{k=1}^n \frac{n}{n^2 + k^2} = \frac{1}{n}\sum_{k=1}^n \frac{1}{1 + (k/n)^2}.$$
        Applying Part (a) to the continuous function $f(x) = \frac{1}{1 + x^2}$ on $[0, 1]$ gives $\lim_{n\to\infty}\sum_{k=1}^n \frac{n}{n^2 + k^2} = \int_0^1 \frac{1}{1 + x^2}\,dx = [\arctan x]_0^1 = \frac{\pi}{4}$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Watch powers of $n$ in rational sums: $\frac{n}{n^2 + k^2} = \frac{1}{n}\cdot\frac{1}{1 + (k/n)^2}$ has total degree $-1$ per term so $n$ terms converge to $\frac{\pi}{4}$, whereas $\sum_{k=1}^n \frac{1}{n^2 + k^2} = \frac{1}{n}\sum \frac{n}{n^2 + k^2} \to 0\cdot\frac{\pi}{4} = 0$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 利用右端点和与定积分同时落在 $[L(f, P_n), U(f, P_n)]$ 内，借助固定达布分割 $Q$ 与公共加密 $P_n \cup Q$ 证明等距上下和之差趋于零。</p>
      <ol>
        <li><strong>(a) 第一步 —— 由连续可积与达布判据取参考分割 $Q$：</strong> 因 $f$ 在 $[0, 1]$ 上连续，由定理 8.8 知 $f \in \mathcal{R}([0, 1])$ 且有界：取 $M > 0$ 使 $[0, 1]$ 上 $|f(x)| \le M$。任给 $\varepsilon > 0$，由定理 8.5 取固定分割 $Q = \{y_0, y_1, \dots, y_m\}\ (m \in \mathbb{Z}_+)$ 使 $U(f, Q) - L(f, Q) < \frac{\varepsilon}{2}$。</li>
        <li><strong>(a) 第二步 —— 对比 $P_n$ 与加密分割 $P_n \cup Q$：</strong> 记 $n$ 等分分割为 $P_n = \{0, \frac{1}{n}, \dots, 1\}$。将 $\{1, \dots, n\}$ 分为内部不含 $Q$ 分点的 $G_n$（原样属于 $P_n \cup Q$）与内部含 $Q$ 分点的 $B_n$。因 $Q$ 至多有 $m - 1$ 个内分点，故 $|B_n| \le m - 1 < m$。在 $G_n$ 上用加密单调性、在 $B_n$ 上用 $M_k - m_k \le 2M$，得：
        $$U(f, P_n) - L(f, P_n) \le \bigl(U(f, P_n \cup Q) - L(f, P_n \cup Q)\bigr) + |B_n|\cdot\frac{2M}{n} < \frac{\varepsilon}{2} + \frac{2mM}{n}.$$
        取正整数 $N > \frac{4mM}{\varepsilon}$，则当 $n \ge N$ 时恒有 $U(f, P_n) - L(f, P_n) < \varepsilon$。</li>
        <li><strong>(a) 第三步 —— 同区间夹逼收尾：</strong> 因右端点 $\frac{k}{n} \in [\frac{k-1}{n}, \frac{k}{n}]$，故 $m_k \le f(k/n) \le M_k$，求和知 $\frac{1}{n}\sum_{k=1}^n f(k/n)$ 与 $\int_0^1 f(x)\,dx$ 同时属于 $[L(f, P_n), U(f, P_n)]$。故当 $n \ge N$ 时，$\left|\frac{1}{n}\sum_{k=1}^n f(k/n) - \int_0^1 f(x)\,dx\right| \le U(f, P_n) - L(f, P_n) < \varepsilon$，证毕。</li>
        <li><strong>(b) 应用于 $\sum_{k=1}^n \frac{n}{n^2 + k^2}$：</strong> 分子分母同除以 $n^2$ 提步长：
        $$\sum_{k=1}^n \frac{n}{n^2 + k^2} = \frac{1}{n}\sum_{k=1}^n \frac{1}{1 + (k/n)^2}.$$
        对 $[0, 1]$ 上的连续函数 $f(x) = \frac{1}{1 + x^2}$ 应用 (a)，立得极限 $= \int_0^1 \frac{1}{1 + x^2}\,dx = [\arctan x]_0^1 = \frac{\pi}{4}$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 量纲速检技巧——$n$ 项和式要有有限非零极限，每项关于 $n$ 的主阶必为 $n^{-1}$（如本题 $\frac{n}{n^2+k^2}$）；若分子少一个 $n$ 变成 $\sum_{k=1}^n \frac{1}{n^2+k^2}$，提完 $\frac{1}{n}$ 后前面还剩一个 $\frac{1}{n} \to 0$，极限必为 $0$！</p>`
    },
    {
      id: "mfc-ch12-q11",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2018–19 Exam · Section B (Part 3) Question 12(b) [4 marks] — Integral Cesàro Mean",
      sourceTagZh: "2018–19 真题 · Section B 第 12(b) 题 [4 分]（积分型 Cesàro 平均定理证明与逆命题反例）",
      questionEn: String.raw`<p>Let $f$ be a function defined on $[0, \infty)$ satisfying:</p>
      <ul>
        <li><strong>(i)</strong> there is a number $a \in \mathbb{R}$ such that $\displaystyle\lim_{x \to \infty} f(x) = a$;</li>
        <li><strong>(ii)</strong> for any real number $b > 0$, the function $f$ is Riemann integrable on the interval $[0, b]$.</li>
      </ul>
      <p>(a) <code>[4 marks]</code> Prove from the $\varepsilon$–$R$ definition of a limit at infinity and the properties of the Riemann integral that</p>
      $$\lim_{x \to \infty} \frac{1}{x}\int_0^x f(t)\,dt = a.$$
      <p>(b) Give an explicit function $f : [0, \infty) \to \mathbb{R}$ satisfying (ii) for which $\lim_{x\to\infty}\frac{1}{x}\int_0^x f(t)\,dt$ exists finitely, yet $\lim_{x\to\infty} f(x)$ does not exist.</p>`,
      questionZh: String.raw`<p>设定义在 $[0, \infty)$ 上的函数 $f$ 满足以下两条性质：</p>
      <ul>
        <li><strong>(i)</strong> 存在实数 $a \in \mathbb{R}$，使得 $\displaystyle\lim_{x \to \infty} f(x) = a$；</li>
        <li><strong>(ii)</strong> 对任意实数 $b > 0$，函数 $f$ 在闭区间 $[0, b]$ 上黎曼可积。</li>
      </ul>
      <p>(a) <code>[4 分]</code> 请从无穷远处极限的 $\varepsilon$–$R$ 定义与黎曼积分基本性质出发，严格证明：</p>
      $$\lim_{x \to \infty} \frac{1}{x}\int_0^x f(t)\,dt = a.$$
      <p>(b) 构造一个满足性质 (ii) 的显式函数 $f : [0, \infty) \to \mathbb{R}$，使得均值极限 $\lim_{x\to\infty}\frac{1}{x}\int_0^x f(t)\,dt$ 有限存在，但 $\lim_{x\to\infty} f(x)$ 不存在。</p>`,
      hintEn: String.raw`In (a), do NOT use L'Hôpital's Rule ($f$ need not be continuous!). Given $\varepsilon > 0$, first fix $A > 0$ so $|f(t) - a| < \varepsilon/2$ for all $t \ge A$, split $\frac{1}{x}\int_0^x (f(t) - a)\,dt$ across $[0, A]$ and $[A, x]$ for $x > A$, and bound each piece by $\varepsilon/2$ for sufficiently large $x$. For (b), try a periodic oscillatory function whose integral over $[0, x]$ stays bounded!`,
      hintZh: String.raw`(a) 切忌套用洛必达法则（$f$ 未必连续）！任给 $\varepsilon > 0$，先取定常数 $A > 0$ 使 $t \ge A$ 时 $|f(t) - a| < \varepsilon/2$，对 $x > A$ 将 $\frac{1}{x}\int_0^x (f(t) - a)\,dt$ 拆为 $[0, A]$ 与 $[A, x]$ 两段，当 $x$ 充分大时使两段绝对值均小于 $\varepsilon/2$；(b) 考虑在 $[0, x]$ 上积分保持有界的周期振荡函数！`,
      answerShortEn: String.raw`(a) Split $[0, x] = [0, A] \cup [A, x]$ where $|f(t)-a| < \varepsilon/2$ on $[A, \infty)$, and take $R = \max\!\left\{A, \frac{2}{\varepsilon}\left|\int_0^A (f(t)-a)\,dt\right|\right\}$; (b) $f(t) = \cos t$ gives $\frac{1}{x}\int_0^x \cos t\,dt = \frac{\sin x}{x} \to 0$, while $\lim_{x\to\infty}\cos x$ DNE.`,
      answerShortZh: String.raw`(a) 选 $A > 0$ 使 $[A, \infty)$ 上 $|f(t)-a| < \varepsilon/2$，拆分为 $[0, A] \cup [A, x]$ 并取 $R = \max\!\left\{A, \frac{2}{\varepsilon}\left|\int_0^A (f(t)-a)\,dt\right|\right\}$；(b) 取 $f(t) = \cos t$，均值 $\frac{\sin x}{x} \to 0$ 但 $\lim_{x\to\infty}\cos x$ 不存在。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Freeze the bad initial behaviour inside a fixed compact interval $[0, A]$ where $1/x$ crushes it as $x \to \infty$, while $|f(t) - a| < \varepsilon/2$ controls the tail $[A, x]$.</p>
      <ol>
        <li><strong>Part (a), Step 1 — Choosing the cut-off point $A > 0$ (Definition 3.35):</strong> Let $\varepsilon > 0$. Since $\lim_{t\to\infty} f(t) = a$, there exists $R_0 \in \mathbb{R}$ such that $|f(t) - a| < \frac{\varepsilon}{2}$ whenever $t > R_0$. Set $A := \max\{1, R_0 + 1\} > 0$; then every $t \ge A$ satisfies $t > R_0$, hence $|f(t) - a| < \frac{\varepsilon}{2}$.</li>
        <li><strong>Part (a), Step 2 — Splitting at $A$ (Theorem 8.13):</strong> For any $x > A$, since $\int_0^x a\,dt = ax$ (Example 8.6) and $f - a \in \mathcal{R}([0, x])$ by hypothesis (ii) and linearity, interval additivity yields
        $$\frac{1}{x}\int_0^x f(t)\,dt - a = \frac{1}{x}\int_0^x \bigl(f(t) - a\bigr)\,dt = \frac{1}{x}\int_0^A \bigl(f(t) - a\bigr)\,dt + \frac{1}{x}\int_A^x \bigl(f(t) - a\bigr)\,dt.$$</li>
        <li><strong>Part (a), Step 3 — Choosing $R$ and bounding both pieces (Eq. 8.4):</strong> Let $I_A := \left|\int_0^A (f(t) - a)\,dt\right| \ge 0$ (a fixed constant independent of $x$). On $[A, x]$, $|f(t) - a| \le \frac{\varepsilon}{2}$, so Eq. (8.4) gives $\left|\frac{1}{x}\int_A^x (f(t) - a)\,dt\right| \le \frac{\varepsilon}{2}\cdot\frac{x - A}{x} < \frac{\varepsilon}{2}$ (since $A > 0 \implies x - A < x$). Define $R := \max\!\left\{A,\, \frac{2 I_A}{\varepsilon}\right\} > 0$. For every $x > R$, we have $x > A$ and $\frac{I_A}{x} < \frac{\varepsilon}{2}$, so the Triangle Inequality gives
        $$\left|\frac{1}{x}\int_0^x f(t)\,dt - a\right| \le \frac{I_A}{x} + \frac{\varepsilon}{2}\cdot\frac{x - A}{x} < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,$$
        proving $\lim_{x\to\infty}\frac{1}{x}\int_0^x f(t)\,dt = a$.</li>
        <li><strong>Part (b) — Counterexample to the converse:</strong> Define $f(t) = \cos t$ on $[0, \infty)$, which is continuous and hence integrable on every $[0, b]$. For $x > 0$, $\frac{1}{x}\int_0^x \cos t\,dt = \frac{\sin x}{x}$, and since $-\frac{1}{x} \le \frac{\sin x}{x} \le \frac{1}{x}$, the Squeeze Theorem gives $\lim_{x\to\infty}\frac{1}{x}\int_0^x \cos t\,dt = 0$. However, $\cos(2k\pi) = 1$ while $\cos((2k+1)\pi) = -1$ ($k \in \mathbb{N}$), so $\lim_{x\to\infty}\cos x$ does not exist.</li>
      </ol>
      <p><strong>Method Summary (2018–19 Examiner Feedback):</strong> This two-stage $\varepsilon/2 + \varepsilon/2$ argument ("fix $A$ from $\varepsilon$ first, then pick $R$ from both $A$ and $\varepsilon$") is the continuous twin of Cauchy–Cesàro sequence averaging $\frac{a_1 + \dots + a_n}{n} \to a$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 用两步拆半法（$\frac{\varepsilon}{2} + \frac{\varepsilon}{2}$）——先用极限定义选定分界点 $A$ 锁住无穷远尾部，再将有限历史 $[0, A]$ 交给分母 $x \to \infty$ 稀释归零。</p>
      <ol>
        <li><strong>(a) 第一步 —— 选定固定分界点 $A > 0$（定义 3.35）：</strong> 任给 $\varepsilon > 0$。由 $\lim_{t\to\infty} f(t) = a$，对精度 $\frac{\varepsilon}{2} > 0$ 存在 $R_0 \in \mathbb{R}$ 使 $t > R_0 \implies |f(t) - a| < \frac{\varepsilon}{2}$。令 $A := \max\{1, R_0 + 1\} > 0$，则对一切 $t \ge A$ 恒有 $|f(t) - a| < \frac{\varepsilon}{2}$。</li>
        <li><strong>(a) 第二步 —— 将常数 $a$ 并入积分并在 $A$ 处拆分（定理 8.13）：</strong> 对任意 $x > A$，利用 $\int_0^x a\,dt = ax$（例 8.6）及假设 (ii) 与积分线性可加性，得：
        $$\frac{1}{x}\int_0^x f(t)\,dt - a = \frac{1}{x}\int_0^x \bigl(f(t) - a\bigr)\,dt = \frac{1}{x}\int_0^A \bigl(f(t) - a\bigr)\,dt + \frac{1}{x}\int_A^x \bigl(f(t) - a\bigr)\,dt.$$</li>
        <li><strong>(a) 第三步 —— 取定总阈值 $R$ 完成放缩（估计式 8.4）：</strong> 记非负常数 $I_A := \left|\int_0^A (f(t) - a)\,dt\right| \ge 0$（与 $x$ 无关）。在 $[A, x]$ 上因 $|f(t) - a| \le \frac{\varepsilon}{2}$，由式 (8.4) 知第二项绝对值 $\le \frac{\varepsilon}{2}\cdot\frac{x - A}{x} < \frac{\varepsilon}{2}$。令 $R := \max\!\left\{A,\, \frac{2 I_A}{\varepsilon}\right\} > 0$，则当 $x > R$ 时既有 $x > A$ 又有 $\frac{I_A}{x} < \frac{\varepsilon}{2}$，由三角不等式得：
        $$\left|\frac{1}{x}\int_0^x f(t)\,dt - a\right| \le \frac{I_A}{x} + \frac{\varepsilon}{2}\cdot\frac{x - A}{x} < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,$$
        即证 $\lim_{x\to\infty}\frac{1}{x}\int_0^x f(t)\,dt = a$。</li>
        <li><strong>(b) 逆命题不成立的显式反例：</strong> 取 $[0, \infty)$ 上的连续函数 $f(t) = \cos t$（在任意 $[0, b]$ 上可积）。当 $x > 0$ 时 $\frac{1}{x}\int_0^x \cos t\,dt = \frac{\sin x}{x}$，由 $-\frac{1}{x} \le \frac{\sin x}{x} \le \frac{1}{x}$ 及夹逼定理知均值极限等于 $0$；但沿子列 $x_k = k\pi$ 函数值在 $\pm 1$ 间振荡，$\lim_{x\to\infty}\cos x$ 不存在。</li>
      </ol>
      <p><strong>方法总结（落实 2018–19 考官 Feedback）：</strong> 务必记住“先固定 $A$，再根据 $I_A$ 选更大的 $R$”这一两步量词逻辑——它与数列算术平均收敛律（Stolz / Cesàro 定理）完全同构！</p>`
    },
    {
      id: "mfc-ch12-q12",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2019–20 Exam · Section D Question 12(b) [4 marks] — Riemann–Lebesgue Lemma",
      sourceTagZh: "2019–20 真题 · Section D 第 12(b) 题 [4 分]（黎曼–勒贝格引理达布振幅证明）",
      questionEn: String.raw`<p>Assume the function $f$ is Riemann integrable on the interval $[a, b] \subset \mathbb{R}$ with $a < b$. Prove from the Darboux integrability criterion that</p>
      $$\lim_{n \to \infty} \int_a^b f(x)\sin(nx)\,dx = 0. \qquad \texttt{[4 marks]}$$`,
      questionZh: String.raw`<p>设函数 $f$ 在闭区间 $[a, b] \subset \mathbb{R}\ (a < b)$ 上黎曼可积。请利用达布可积判据严格证明：</p>
      $$\lim_{n \to \infty} \int_a^b f(x)\sin(nx)\,dx = 0. \qquad \texttt{[4 分]}$$`,
      hintEn: String.raw`Integration by parts is NOT allowed because $f$ is not assumed differentiable! Given $\varepsilon > 0$, use Theorem 8.5 to fix one partition $P = \{x_0, \dots, x_m\}$ with $\sum_{k=1}^m \omega_k \Delta x_k < \varepsilon/2$, write $f(x) = \bigl(f(x) - m_k\bigr) + m_k$ on each $[x_{k-1}, x_k]$, and integrate $m_k\sin(nx)$ explicitly.`,
      hintZh: String.raw`因 $f$ 未必可导，严禁用分部积分！任给 $\varepsilon > 0$，先由达布判据定理 8.5 固定一个分割 $P = \{x_0, \dots, x_m\}$ 使 $\sum_{k=1}^m \omega_k \Delta x_k < \varepsilon/2$，在每段 $[x_{k-1}, x_k]$ 上拆成 $\bigl(f(x) - m_k\bigr) + m_k$，并对常值项 $m_k\sin(nx)$ 直接积分放缩！`,
      answerShortEn: String.raw`Fix $P$ with $\sum_{k=1}^m \omega_k \Delta x_k < \varepsilon/2$, split $f = (f - m_k) + m_k$ on $[x_{k-1}, x_k]$, bound $\left|\int_{x_{k-1}}^{x_k} m_k\sin(nx)\,dx\right| \le \frac{2M}{n}$, and choose $N > \frac{4mM}{\varepsilon}$.`,
      answerShortZh: String.raw`先固定分割 $P$ 使 $\sum_{k=1}^m \omega_k \Delta x_k < \varepsilon/2$，在每段拆为 $(f - m_k) + m_k$，结合 $\left|\int_{x_{k-1}}^{x_k} m_k\sin(nx)\,dx\right| \le \frac{2M}{n}$ 取 $N > \frac{4mM}{\varepsilon}$ 即证。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Approximate the merely integrable function $f$ on a fixed partition $P$ by its lower Darboux step values $m_k$ within $\varepsilon/2$ in integral norm, then let rapid oscillation $\sin(nx)$ cancel each constant step as $O(1/n)$.</p>
      <ol>
        <li><strong>Fixing a partition $P$ via Darboux's Criterion (Theorem 8.5):</strong> Let $\varepsilon > 0$. Since $f \in \mathcal{R}([a, b])$, $f$ is bounded: choose $M > 0$ such that $|f(x)| \le M$ for all $x \in [a, b]$. By Theorem 8.5 applied with tolerance $\frac{\varepsilon}{2} > 0$, there exists a fixed partition $P = \{a = x_0, x_1, \dots, x_m = b\}$ ($m \in \mathbb{Z}_+$) such that
        $$U(f, P) - L(f, P) = \sum_{k=1}^m \omega_k \Delta x_k < \frac{\varepsilon}{2},$$
        where $m_k = \inf_{[x_{k-1}, x_k]} f$, $M_k = \sup_{[x_{k-1}, x_k]} f$, $\omega_k = M_k - m_k$, and $\Delta x_k = x_k - x_{k-1}$.</li>
        <li><strong>Decomposing across $P$ (Theorem 8.13):</strong> (Note that $x \mapsto f(x)\sin(nx) \in \mathcal{R}([a, b])$ is presupposed by the problem statement and follows from Darboux's Criterion via $|f(x)\sin(nx) - f(y)\sin(ny)| \le |f(x) - f(y)| + M|\sin(nx) - \sin(ny)|$.) For every $n \in \mathbb{Z}_+$, interval additivity and linearity yield
        $$\int_a^b f(x)\sin(nx)\,dx = \sum_{k=1}^m \int_{x_{k-1}}^{x_k} \bigl(f(x) - m_k\bigr)\sin(nx)\,dx + \sum_{k=1}^m m_k \int_{x_{k-1}}^{x_k} \sin(nx)\,dx.$$</li>
        <li><strong>Uniformly bounding the oscillation error for all $n \in \mathbb{Z}_+$:</strong> For every $x \in [x_{k-1}, x_k]$, $0 \le f(x) - m_k \le M_k - m_k = \omega_k$ and $|\sin(nx)| \le 1$, so $\bigl|(f(x) - m_k)\sin(nx)\bigr| \le \omega_k$. Applying Eq. (8.4) on each subinterval gives
        $$\left|\sum_{k=1}^m \int_{x_{k-1}}^{x_k} \bigl(f(x) - m_k\bigr)\sin(nx)\,dx\right| \le \sum_{k=1}^m \omega_k \Delta x_k < \frac{\varepsilon}{2}.$$</li>
        <li><strong>Bounding the $m$ step-sine integrals for $n \ge N$:</strong> By Newton–Leibniz (Theorem 9.3), $\int_{x_{k-1}}^{x_k} \sin(nx)\,dx = \left[-\frac{\cos(nx)}{n}\right]_{x_{k-1}}^{x_k} = \frac{\cos(nx_{k-1}) - \cos(nx_k)}{n}$, so $\left|\int_{x_{k-1}}^{x_k} \sin(nx)\,dx\right| \le \frac{2}{n}$. Because $|m_k| \le M$ for all $1 \le k \le m$,
        $$\left|\sum_{k=1}^m m_k \int_{x_{k-1}}^{x_k} \sin(nx)\,dx\right| \le \sum_{k=1}^m |m_k|\cdot\frac{2}{n} \le \frac{2mM}{n}.$$
        Since $m$ and $M$ depend only on $f$ and $\varepsilon$ (not on $n$), choose $N \in \mathbb{Z}_+$ with $N > \frac{4mM}{\varepsilon}$. Then for every $n \ge N$, $\frac{2mM}{n} < \frac{\varepsilon}{2}$, and the Triangle Inequality concludes $\left|\int_a^b f(x)\sin(nx)\,dx\right| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$. $\square$</li>
      </ol>
      <p><strong>Method Summary (2019–20 Examiner Feedback):</strong> Notice the quantifier discipline in Step 4—you MUST fix the partition $P$ (and its subinterval count $m$) from $\varepsilon$ <em>before</em> sending $n \to \infty$; otherwise $m$ could grow with $n$ and spoil $\frac{2mM}{n} \to 0$!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先按 $\varepsilon$ 固定一个达布分割 $P$，用各段下确界常值阶梯 $m_k$ 在积分意义下以 $<\varepsilon/2$ 的精度逼近 $f$，再利用高频正弦在有限个常值段上的积分以 $O(1/n)$ 抵消归零。</p>
      <ol>
        <li><strong>由达布判据固定低振幅分割 $P$（定理 8.5）：</strong> 任给 $\varepsilon > 0$。因 $f \in \mathcal{R}([a, b])$，故 $f$ 有界，取 $M > 0$ 使 $[a, b]$ 上 $|f(x)| \le M$。由定理 8.5，存在某个<em>固定</em>分割 $P = \{a = x_0, x_1, \dots, x_m = b\}\ (m \in \mathbb{Z}_+)$ 使得：
        $$U(f, P) - L(f, P) = \sum_{k=1}^m \omega_k \Delta x_k < \frac{\varepsilon}{2},$$
        其中 $m_k = \inf_{[x_{k-1},x_k]} f,\ M_k = \sup_{[x_{k-1},x_k]} f,\ \omega_k = M_k - m_k,\ \Delta x_k = x_k - x_{k-1}$。</li>
        <li><strong>沿分割 $P$ 加减阶梯值 $m_k$（定理 8.13）：</strong>（注：乘积函数 $x \mapsto f(x)\sin(nx)$ 在 $[a, b]$ 上的可积性已由题设预设，亦可由 $|f(x)\sin(nx) - f(y)\sin(ny)| \le |f(x) - f(y)| + M|\sin(nx) - \sin(ny)|$ 结合达布判据直接验证。）对任意 $n \in \mathbb{Z}_+$，由区间可加性与线性性质拆分为两项和式：
        $$\int_a^b f(x)\sin(nx)\,dx = \sum_{k=1}^m \int_{x_{k-1}}^{x_k} \bigl(f(x) - m_k\bigr)\sin(nx)\,dx + \sum_{k=1}^m m_k \int_{x_{k-1}}^{x_k} \sin(nx)\,dx.$$</li>
        <li><strong>对一切 $n \in \mathbb{Z}_+$ 一致控制振幅误差：</strong> 在 $[x_{k-1}, x_k]$ 上有 $0 \le f(x) - m_k \le \omega_k$ 且 $|\sin(nx)| \le 1$，故 $\bigl|(f(x) - m_k)\sin(nx)\bigr| \le \omega_k$。由估计式 (8.4) 与三角不等式得：
        $$\left|\sum_{k=1}^m \int_{x_{k-1}}^{x_k} \bigl(f(x) - m_k\bigr)\sin(nx)\,dx\right| \le \sum_{k=1}^m \omega_k \Delta x_k < \frac{\varepsilon}{2}.$$</li>
        <li><strong>计算有限个阶梯正弦积分并选定 $N$：</strong> 由牛顿–莱布尼茨公式，$\int_{x_{k-1}}^{x_k} \sin(nx)\,dx = \frac{\cos(nx_{k-1}) - \cos(nx_k)}{n}$，绝对值不超过 $\frac{2}{n}$。结合 $|m_k| \le M$ 得：
        $$\left|\sum_{k=1}^m m_k \int_{x_{k-1}}^{x_k} \sin(nx)\,dx\right| \le \sum_{k=1}^m |m_k|\cdot\frac{2}{n} \le \frac{2mM}{n}.$$
        因段数 $m$ 与界 $M$ 仅依赖 $f$ 和 $\varepsilon$（与 $n$ 无关），取正整数 $N > \frac{4mM}{\varepsilon}$；当 $n \ge N$ 时 $\frac{2mM}{n} < \frac{\varepsilon}{2}$，由三角不等式得 $\left|\int_a^b f(x)\sin(nx)\,dx\right| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$，证毕。 $\square$</li>
      </ol>
      <p><strong>方法总结（落实 2019–20 考官 Feedback）：</strong> 证明成败系于量词次序——必须<strong>先由 $\varepsilon$ 锁死分割 $P$（从而固定段数 $m$）</strong>，再令频率 $n \to \infty$ 使 $\frac{2mM}{n} < \frac{\varepsilon}{2}$；这正是实分析“先用好函数逼近坏函数，再对好函数取极限”的典范思想！</p>`
    }
  ]
};

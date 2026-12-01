/* Course: mfc | ch8_riemann.js — Week 3 (Sections 8.1–8.2, Lecture Notes pp. 90–97 / PDF pp. 96–103 & Week 3 Seminar 2) */
CourseHub.data("mfc").ch8 = {
  id: "ch8",
  number: "Chapter 8 · Week 3",
  titleEn: "Riemann Integration",
  titleZh: "第 8 章：分割、达布上下和与黎曼积分",
  subtitleEn: "Partitions of closed bounded intervals, subinterval infima and suprema, lower and upper Darboux sums, partition refinement, lower and upper integrals, the Darboux integrability criterion, Dirichlet's non-integrable indicator, elementary integral properties, single-point modifications, and past-exam counterexamples.",
  subtitleZh: "闭区间分割、闭子区间下确界与上确界、达布上下和与有向累积、分割加密单调性、上下积分、达布可积判据、狄利克雷不可积反例、积分基本性质、单点与有限点修改不变性及历年真题反例剖析。",
  examWeight: "定积分严格定义基石 · Official Week 3 Seminar 2 核心研讨章节",
  keyTakeaways: [
    {
      en: String.raw`For a bounded function $f : [a, b] \to \mathbb{R}$ and a partition $P = \{x_0, \dots, x_n\}$, subinterval bounds $m_i = \inf_{[x_{i-1},x_i]} f$ and $M_i = \sup_{[x_{i-1},x_i]} f$ MUST use $\inf/\sup$ rather than $\min/\max$, because bounded discontinuous functions need not attain extreme values on $[x_{i-1}, x_i]$.`,
      zh: String.raw`对有界函数 $f : [a, b] \to \mathbb{R}$ 与分割 $P = \{x_0, \dots, x_n\}$，子区间界 $m_i = \inf_{[x_{i-1},x_i]} f$ 与 $M_i = \sup_{[x_{i-1},x_i]} f$ 必须使用下确界 $\inf$ 与上确界 $\sup$（严禁误写为 $\min/\max$），因为不连续有界函数在闭子区间上未必能取到最值。`
    },
    {
      en: String.raw`Adding points to refine $P$ into $P^*$ never lowers the lower sum or raises the upper sum: $L(f, P) \le L(f, P^*) \le U(f, P^*) \le U(f, P)$. Consequently every lower sum is at most every upper sum, giving $\underline{\int_a^b} f = \sup_P L(f, P) \le \inf_P U(f, P) = \overline{\int_a^b} f$.`,
      zh: String.raw`向分割添点加密为 $P^*$ 时，下和单调不减、上和单调不增：$L(f, P) \le L(f, P^*) \le U(f, P^*) \le U(f, P)$；由此任意两个分割间恒有 $L(f, P_1) \le U(f, P_2)$，从而下积分恒不大于上积分：$\underline{\int_a^b} f = \sup_P L(f, P) \le \inf_P U(f, P) = \overline{\int_a^b} f$。`
    },
    {
      en: String.raw`By the Darboux Criterion (Theorem 8.5), bounded $f \in \mathcal{R}([a, b]) \iff \forall \varepsilon > 0\ \exists P : U(f, P) - L(f, P) < \varepsilon$. When asked to evaluate $\int_a^b f(x)\,dx$ from the definition, squeeze $L(f, P_n) \le \int_a^b f(x)\,dx \le U(f, P_n)$ as $n \to \infty$—never invoke antiderivatives!`,
      zh: String.raw`由达布判据（定理 8.5），有界函数 $f \in \mathcal{R}([a, b]) \iff \forall \varepsilon > 0\ \exists P : U(f, P) - L(f, P) < \varepsilon$。凡题目要求“由黎曼积分定义求值”，必须用 $L(f, P_n) \le \int_a^b f(x)\,dx \le U(f, P_n)$ 夹逼取极限，严禁偷用原函数公式。`
    },
    {
      en: String.raw`Both continuous functions (Theorem 8.8) and monotone functions (2021–22 Q6(a)) on $[a, b]$ are Riemann integrable, and changing finitely many point values leaves integrability and $\int_a^b f(x)\,dx$ unchanged (Proposition 8.14); however, modifying infinitely many rationals produces $1_{\mathbb{Q}} \notin \mathcal{R}([a, b])$ (Proposition 8.11).`,
      zh: String.raw`闭区间 $[a, b]$ 上的连续函数（定理 8.8）与单调函数（2021–22 真题 Q6(a)）均必黎曼可积，且改变有限个点的函数值不改变可积性与积分值（命题 8.14）；但稠密无穷多点跳变的狄利克雷函数 $1_{\mathbb{Q}}$ 在任何 $[a, b]\ (a < b)$ 上均不可积（命题 8.11）。`
    },
    {
      en: String.raw`Watch one-way implications: $f \in \mathcal{R}([a, b]) \implies |f| \in \mathcal{R}([a, b])$ with $\left|\int_u^v f(x)\,dx\right| \le M|v - u|$ when $|f| \le M$ (Eq. 8.4), whereas $|f| \in \mathcal{R}([a, b]) \nRightarrow f \in \mathcal{R}([a, b])$ (counterexample $f = 2\cdot 1_{\mathbb{Q}} - 1$, 2023–24 Q4(b)).`,
      zh: String.raw`牢记可积性的单向蕴含关系：$f \in \mathcal{R}([a, b]) \implies |f| \in \mathcal{R}([a, b])$，且当 $|f| \le M$ 时对任意端点顺序均有 $\left|\int_u^v f(x)\,dx\right| \le M|v - u|$（式 8.4）；反之 $|f|$ 可积推不出 $f$ 可积（标准反例 $f = 2\cdot 1_{\mathbb{Q}} - 1$，2023–24 真题 Q4(b)）。`
    }
  ],
  sections: [
    {
      id: "8.1a",
      titleEn: "8.1a Partitions, Darboux Sums & the Refinement Principle",
      titleZh: "8.1a 区间分割、达布上下和与分割加密单调性",
      intuition: {
        en: String.raw`<p>Differentiation extracts instantaneous rates of change; integration reverses the lens to measure cumulative change across an interval $[a, b]$. If the graph of $f$ is curved, no single rectangle gives the exact signed accumulation, so we slice $[a, b]$ into $n$ subintervals $[x_{i-1}, x_i]$ and trap $f$ on each slice between its tightest floor $m_i$ and tightest ceiling $M_i$. Summing the floor rectangles gives a guaranteed underestimate $L(f, P)$, while summing the ceiling rectangles gives a guaranteed overestimate $U(f, P)$.</p>
        <p>Before reading the formal definitions, predict what happens if you insert one extra cut point $z$ inside $[x_{k-1}, x_k]$. On each of the two narrower sub-slices, the function has less room to vary, so the local floor can only stay the same or rise, while the local ceiling can only stay the same or fall. That simple geometric fact—the <strong>refinement principle</strong>—drives the entire Darboux construction of the Riemann integral.</p>`,
        zh: String.raw`<p>微分考察函数在一点处的瞬时变化率，而积分（integration）则反过来度量函数在整个区间 $[a, b]$ 上的累积效应。当 $y = f(x)$ 的图像弯曲时，单个矩形无法精确给出曲边累积量；达布（Darboux）的核心想法是将 $[a, b]$ 切成 $n$ 个子区间 $[x_{i-1}, x_i]$，在每一小段上同时用“最保守的地板” $m_i$ 和“最乐观的天花板” $M_i$ 夹住函数。将所有地板矩形相加得到下估计 $L(f, P)$，将所有天花板矩形相加则得到上估计 $U(f, P)$。</p>
        <p>在阅读严格定义前不妨先预测一下：如果在某个子区间 $[x_{k-1}, x_k]$ 中间再多切一刀 $z$，上下估计会怎样变化？切窄之后函数在局部的变化幅度只会缩小或不变，因此新子段上的地板只会升高或持平，天花板只会降低或持平。这一直观的<strong>分割加密（refinement）</strong>单调性，正是整章黎曼积分理论的几何支点。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 8.1–8.2 — Partitions, Subinterval Bounds & Darboux Sums (Notes pp. 90–91 / PDF pp. 96–97)",
          labelZh: "定义 8.1–8.2 —— 区间分割、闭子区间确界与达布上下和（讲义 pp. 90–91 / PDF pp. 96–97）",
          contentEn: String.raw`<p>Let $a < b$. A <strong>partition</strong> (分割, Definition 8.1, p. 90) of $[a, b]$ is a finite set of points $P = \{x_0, x_1, \dots, x_n\}$ satisfying</p>
          $$a = x_0 < x_1 < \dots < x_n = b,$$
          <p>with subinterval widths $\Delta x_i = x_i - x_{i-1} > 0$ for $1 \le i \le n$ (subintervals need not have equal width, Figure 8.1). Given a <strong>bounded function</strong> $f : [a, b] \to \mathbb{R}$, the completeness of $\mathbb{R}$ (Section 1.4) ensures that on each closed subinterval $[x_{i-1}, x_i]$ the finite numbers</p>
          $$m_i = \inf_{x \in [x_{i-1}, x_i]} f(x) \qquad \text{and} \qquad M_i = \sup_{x \in [x_{i-1}, x_i]} f(x)$$
          <p>exist in $\mathbb{R}$. The <strong>lower Darboux sum</strong> (达布下和) and <strong>upper Darboux sum</strong> (达布上和, Definition 8.2, p. 91) of $f$ with respect to $P$ are</p>
          $$L(f, P) = \sum_{i=1}^n m_i \Delta x_i \qquad \text{and} \qquad U(f, P) = \sum_{i=1}^n M_i \Delta x_i.$$
          <ul>
            <li><strong>Basic ordering &amp; signed accumulation (p. 91, Fig. 8.2):</strong> Since $m_i \le M_i$ and $\Delta x_i > 0$ for each $i$, we always have $L(f, P) \le U(f, P)$. Where $f$ takes negative values, $m_i \Delta x_i < 0$, so Darboux sums measure <em>signed accumulation</em> (有向累积) rather than unsigned geometric area.</li>
            <li><strong>Refinement monotonicity (p. 91, Fig. 8.3):</strong> If $P^* \supseteq P$ is obtained by adding finitely many partition points to $P$, then $L(f, P) \le L(f, P^*) \le U(f, P^*) \le U(f, P)$. For instance, for $f(x) = x$ on $[0, 1]$, refining $P_2 = \{0, \frac{1}{2}, 1\}$ into $P_4 = \{0, \frac{1}{4}, \frac{1}{2}, \frac{3}{4}, 1\}$ raises $L(f, P)$ from $\frac{1}{4}$ to $\frac{3}{8}$.</li>
          </ul>`,
          contentZh: String.raw`<p>设 $a < b$。闭区间 $[a, b]$ 的一个<strong>分割（partition，定义 8.1，p. 90）</strong>是由有限个分点组成的集合 $P = \{x_0, x_1, \dots, x_n\}$，满足严格递增顺序</p>
          $$a = x_0 < x_1 < \dots < x_n = b,$$
          <p>并记第 $i$ 个子区间的长度为 $\Delta x_i = x_i - x_{i-1} > 0\ (1 \le i \le n)$（讲义图 8.1 强调各子区间长度不必相等）。对<strong>有界函数</strong> $f : [a, b] \to \mathbb{R}$，实数完备性（1.4 节）保证它在每个闭子区间 $[x_{i-1}, x_i]$ 上的下确界与上确界</p>
          $$m_i = \inf_{x \in [x_{i-1}, x_i]} f(x) \qquad \text{与} \qquad M_i = \sup_{x \in [x_{i-1}, x_i]} f(x)$$
          <p>均为有限实数。由此定义 $f$ 关于分割 $P$ 的<strong>达布下和（lower Darboux sum）</strong>与<strong>达布上和（upper Darboux sum，定义 8.2，p. 91）</strong>为</p>
          $$L(f, P) = \sum_{i=1}^n m_i \Delta x_i \qquad \text{与} \qquad U(f, P) = \sum_{i=1}^n M_i \Delta x_i.$$
          <ul>
            <li><strong>基本大小关系与有向累积（p. 91，图 8.2）：</strong> 因每段上 $m_i \le M_i$ 且 $\Delta x_i > 0$，恒有 $L(f, P) \le U(f, P)$。当 $f$ 取负值时对应项带负号，故达布和度量的是<em>有向累积（signed accumulation）</em>而非无符号几何面积。</li>
            <li><strong>分割加密原理（p. 91，图 8.3）：</strong> 向 $P$ 中添加有限个新分点得到更细的分割 $P^* \supseteq P$ 时，恒有 $L(f, P) \le L(f, P^*) \le U(f, P^*) \le U(f, P)$。例如 $f(x) = x$ 在 $[0, 1]$ 上从二等分 $P_2$ 加密到四等分 $P_4$ 时，下和从 $\frac{1}{4}$ 上升至 $\frac{3}{8}$。</li>
          </ul>`,
          noteEn: String.raw`<strong>Why both "bounded" and "$\inf/\sup$" are mandatory:</strong> (1) If $f$ were unbounded on $[x_{i-1}, x_i]$ (e.g. $f(x) = 1/x$ for $x \in (0, 1]$ and $f(0) = 0$), then $M_1 = +\infty$ and $U(f, P)$ is undefined in $\mathbb{R}$ (unbounded integrands wait until improper integrals in Section 9.3). (2) In <strong>2021–22 Q3 Examiner Feedback</strong>, markers penalised writing $\min/\max$ instead of $\inf/\sup$: if $f(x) = x$ for $0 < x < 1$ and $f(0) = f(1) = \frac{1}{2}$, then on $[0, 1]$ neither $\min f$ nor $\max f$ exists, yet $\inf_{[0,1]} f = 0$ and $\sup_{[0,1]} f = 1$ are completely well-defined! <em>(Notation note: Lecture Notes write $L(f, P)$, whereas some past exam papers write $L(P_n, f)$ with identical meaning.)</em>`,
          noteZh: String.raw`<strong>为什么“有界前提”与“$\inf/\sup$”缺一不可：</strong> ① 若 $f$ 无界（如 $x \in (0, 1]$ 时 $f(x) = 1/x$ 且 $f(0) = 0$），首段上无上界，达布上和在 $\mathbb{R}$ 中无意义（无界函数须留到 9.3 节用反常积分极限处理）。② <strong>2021–22 真题 Q3 考官 Feedback 专门扣分警告</strong>：默写定义时严禁把 $\inf/\sup$ 写成 $\min/\max$！例如令 $0 < x < 1$ 时 $f(x) = x$ 且 $f(0) = f(1) = \frac{1}{2}$，该函数在 $[0, 1]$ 上有界但不连续，既无最小值也无最大值，但 $\inf_{[0,1]} f = 0$ 与 $\sup_{[0,1]} f = 1$ 依然精确存在。<em>（记号提示：讲义统一记为 $L(f, P), U(f, P)$；部分早年真题原卷写作 $L(P_n, f), U(P_n, f)$，含义完全相同。）</em>`,
          proofEn: String.raw`<p><strong>Proof of Refinement Monotonicity &amp; Cross-Partition Inequality (Notes pp. 91–92):</strong></p>
          <ol>
            <li><strong>Single-point refinement (subset bound on $\inf$ and $\sup$):</strong> Let $P = \{x_0, \dots, x_n\}$ and insert one new point $z \in (x_{k-1}, x_k)$ to form $P' = P \cup \{z\}$. Only the $k$th subinterval splits into $[x_{k-1}, z]$ and $[z, x_k]$, whose lengths satisfy $(z - x_{k-1}) + (x_k - z) = \Delta x_k$. Since $[x_{k-1}, z] \subseteq [x_{k-1}, x_k]$ and $[z, x_k] \subseteq [x_{k-1}, x_k]$, every value of $f$ on either piece is also a value on $[x_{k-1}, x_k]$; hence $m_k \le m_k' := \inf_{[x_{k-1},z]} f$, $m_k \le m_k'' := \inf_{[z,x_k]} f$, and $M_k' := \sup_{[x_{k-1},z]} f \le M_k$, $M_k'' := \sup_{[z,x_k]} f \le M_k$.</li>
            <li><strong>Compare the $k$th contribution (positivity of lengths):</strong> Multiplying by $z - x_{k-1} > 0$ and $x_k - z > 0$ gives
            $$m_k \Delta x_k = m_k(z - x_{k-1}) + m_k(x_k - z) \le m_k'(z - x_{k-1}) + m_k''(x_k - z),$$
            and similarly $M_k'(z - x_{k-1}) + M_k''(x_k - z) \le M_k \Delta x_k$. All other $n - 1$ subintervals are unchanged, so $L(f, P) \le L(f, P')$ and $U(f, P') \le U(f, P)$.</li>
            <li><strong>Arbitrary finite refinement &amp; any two partitions $P_1, P_2$ (induction):</strong> If $P^* \supseteq P$ adds $m$ points, applying (1)–(2) one point at a time $m$ times gives $L(f, P) \le L(f, P^*) \le U(f, P^*) \le U(f, P)$. Finally, for <em>any</em> two partitions $P_1$ and $P_2$ of $[a, b]$, their union $P^* := P_1 \cup P_2$ is a finite common refinement of both, yielding
            $$L(f, P_1) \le L(f, P^*) \le U(f, P^*) \le U(f, P_2). \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>分割加密单调性与跨分割不等式严格证明（补全讲义 pp. 91–92 推导）：</strong></p>
          <ol>
            <li><strong>单点加密时的确界比较（依据子集确界单调性）：</strong> 设 $P = \{x_0, \dots, x_n\}$，在某段内部插入一个新分点 $z \in (x_{k-1}, x_k)$ 得 $P' = P \cup \{z\}$。其余子区间不变，唯独 $[x_{k-1}, x_k]$ 拆成 $[x_{k-1}, z]$ 与 $[z, x_k]$，且长度满足 $(z - x_{k-1}) + (x_k - z) = \Delta x_k$。因为缩小取值范围不会压低下确界、也不会抬高上确界，故 $m_k \le m_k' := \inf_{[x_{k-1},z]} f$，$m_k \le m_k'' := \inf_{[z,x_k]} f$，同时 $M_k' := \sup_{[x_{k-1},z]} f \le M_k$，$M_k'' := \sup_{[z,x_k]} f \le M_k$。</li>
            <li><strong>乘以正子段长度求和（依据不等式保号性）：</strong> 由 $z - x_{k-1} > 0$ 与 $x_k - z > 0$ 得
            $$m_k \Delta x_k = m_k(z - x_{k-1}) + m_k(x_k - z) \le m_k'(z - x_{k-1}) + m_k''(x_k - z),$$
            同理 $M_k'(z - x_{k-1}) + M_k''(x_k - z) \le M_k \Delta x_k$。两边加上其余不变的 $n - 1$ 项即得 $L(f, P) \le L(f, P')$ 与 $U(f, P') \le U(f, P)$。</li>
            <li><strong>推广至有限点加密与任意两分割比较（依据有限归纳与公共加密）：</strong> 对一般加密 $P^* \supseteq P$，逐个插入新增的有限个分点即证 $L(f, P) \le L(f, P^*) \le U(f, P^*) \le U(f, P)$。进而任给 $[a, b]$ 的两个分割 $P_1, P_2$，取并集 $P^* := P_1 \cup P_2$ 作为两者的公共加密，立得
            $$L(f, P_1) \le L(f, P^*) \le U(f, P^*) \le U(f, P_2). \quad \square$$</li>
          </ol>`
        }
      ]
    },
    {
      id: "8.1b",
      titleEn: "8.1b Lower & Upper Integrals, the Darboux Criterion & First Evaluations",
      titleZh: "8.1b 上下积分、黎曼可积与达布判据（附定义法求值标准模板）",
      intuition: {
        en: String.raw`<p>Every bounded function $f$ on $[a, b]$ generates a cloud of lower sums $\{L(f, P)\}$ from below and a cloud of upper sums $\{U(f, P)\}$ from above. Because every lower sum sits below every upper sum, taking the least upper bound of all lower sums gives the best global floor $\underline{\int_a^b} f$, taking the greatest lower bound of all upper sums gives the best global ceiling $\overline{\int_a^b} f$, and the floor never exceeds the ceiling.</p>
        <p>When those two numbers meet, $f$ has an unambiguous signed accumulation $\int_a^b f(x)\,dx$. Better still, Darboux's criterion (Theorem 8.5) tells us we never have to survey all uncountably many partitions: exhibiting just <em>one</em> sequence of partitions whose ceiling-minus-floor gap $U(f, P_n) - L(f, P_n)$ shrinks to $0$ both proves integrability and traps the exact integral value by squeezing.</p>`,
        zh: String.raw`<p>对任意有界函数 $f : [a, b] \to \mathbb{R}$，遍历所有分割会得到一族下和 $\{L(f, P)\}$ 与一族上和 $\{U(f, P)\}$。既然任意一个下和都不超过任意一个上和，所有下和的最小上界就给出了最紧的全局下估计 $\underline{\int_a^b} f$，所有上和的最大下界就给出了最紧的全局上估计 $\overline{\int_a^b} f$，且前者恒不超过后者。</p>
        <p>当这两个极端估计合二为一时，函数便拥有唯一确定的黎曼积分值 $\int_a^b f(x)\,dx$。更妙的是，达布判据（定理 8.5）免去了遍历不可数多个分割的麻烦：只要能构造出<em>一列</em>分割 $P_n$ 让上下和缝隙 $U(f, P_n) - L(f, P_n)$ 趋于 $0$，就能同时证出可积性并用夹逼定理锁死积分值。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 8.3–8.4 & Theorem 8.5 — Lower/Upper Integrals, Integrability & Darboux Criterion (Notes p. 92 / PDF p. 98)",
          labelZh: "定义 8.3–8.4 与定理 8.5 —— 下积分、上积分、黎曼可积与达布判据（讲义 p. 92 / PDF p. 98）",
          contentEn: String.raw`<p>For any bounded function $f : [a, b] \to \mathbb{R}$, the <strong>lower integral</strong> (下积分) and <strong>upper integral</strong> (上积分, Definition 8.3, p. 92) are defined over all partitions $P$ of $[a, b]$ by</p>
          $$\underline{\int_a^b} f = \sup_P L(f, P) \qquad \text{and} \qquad \overline{\int_a^b} f = \inf_P U(f, P).$$
          <p>Because every lower sum is at most every upper sum, $\underline{\int_a^b} f \le \overline{\int_a^b} f$ always holds. We say $f$ is <strong>Riemann integrable</strong> (黎曼可积, Definition 8.4, p. 92) on $[a, b]$, written $f \in \mathcal{R}([a, b])$, if $\sup_P L(f, P) = \inf_P U(f, P)$; their common value is the <strong>Riemann integral</strong></p>
          $$\int_a^b f(x)\,dx = \underline{\int_a^b} f = \overline{\int_a^b} f,$$
          <p>where $x$ is a dummy variable ($\int_a^b f(x)\,dx = \int_a^b f(t)\,dt$). The practical workhorse for testing integrability is <strong>Theorem 8.5 (Darboux Criterion, p. 92)</strong>: a bounded function $f : [a, b] \to \mathbb{R}$ is Riemann integrable if and only if</p>
          $$\forall \varepsilon > 0,\ \exists \text{ partition } P \text{ of } [a, b] \text{ such that } U(f, P) - L(f, P) < \varepsilon.$$
          <p><em>(Lecture Notes p. 92 use Theorem 8.5 without proving its equivalence to Definition 8.4; see the collapsible walkthrough below. Past exams also write $\omega_i := M_i - m_i \ge 0$ for the <strong>oscillation</strong> on $[x_{i-1}, x_i]$, so $U(f, P) - L(f, P) = \sum_{i=1}^n \omega_i \Delta x_i$.)</em></p>`,
          contentZh: String.raw`<p>对任意有界函数 $f : [a, b] \to \mathbb{R}$，在 $[a, b]$ 的全体分割 $P$ 上取确界，定义<strong>下积分（lower integral）</strong>与<strong>上积分（upper integral，定义 8.3，p. 92）</strong>（注意讲义记号不写 $dx$）：</p>
          $$\underline{\int_a^b} f = \sup_P L(f, P) \qquad \text{与} \qquad \overline{\int_a^b} f = \inf_P U(f, P).$$
          <p>因任意下和均不超过任意上和，恒有 $\underline{\int_a^b} f \le \overline{\int_a^b} f$。若两者相等，即 $\sup_P L(f, P) = \inf_P U(f, P)$，则称有界函数 $f$ 在 $[a, b]$ 上<strong>黎曼可积（Riemann integrable，定义 8.4，p. 92）</strong>，记作 $f \in \mathcal{R}([a, b])$，其公共值称为<strong>黎曼积分</strong>：</p>
          $$\int_a^b f(x)\,dx = \underline{\int_a^b} f = \overline{\int_a^b} f,$$
          <p>其中积分变量 $x$ 为哑变量（dummy variable），写成 $\int_a^b f(t)\,dt$ 完全等价。判定可积性的核心工具是<strong>定理 8.5（达布判据，p. 92）</strong>：有界函数 $f : [a, b] \to \mathbb{R}$ 黎曼可积，当且仅当</p>
          $$\forall \varepsilon > 0,\ \exists\ [a, b]\text{ 的分割 } P \text{ 使得 } U(f, P) - L(f, P) < \varepsilon.$$
          <p><em>（讲义 p. 92 直接使用定理 8.5 而略去其与定义 8.4 的等价证明，下方折叠框提供了完整补证；历年真题常记子区间<strong>振幅（oscillation）</strong>为 $\omega_i := M_i - m_i \ge 0$，于是 $U(f, P) - L(f, P) = \sum_{i=1}^n \omega_i \Delta x_i$。）</em></p>`,
          noteEn: String.raw`<strong>Quantifier asymmetry &amp; syllabus convention:</strong> Note that Chapter 8 never defines partition mesh $\|P\|$; always prove integrability via Theorem 8.5! To <em>prove</em> $f \in \mathcal{R}([a, b])$, given $\varepsilon > 0$ you only need <strong>one</strong> convenient partition $P$ (uniform, geometric, or isolating a spike) with $U(f, P) - L(f, P) < \varepsilon$. To <em>disprove</em> $f \in \mathcal{R}([a, b])$, you must exhibit a fixed $\varepsilon_0 > 0$ such that $U(f, P) - L(f, P) \ge \varepsilon_0$ for <strong>every</strong> partition $P$ (checking uniform partitions $P_n$ alone is not enough unless you use $\sup_P L \le U(f, P_n)$!).`,
          noteZh: String.raw`<strong>量词方向与讲义范围提醒：</strong> 本课程第 8 章不引入分割模长 $\|P\|$，证明可积一律使用达布判据（定理 8.5）。<em>证可积（$\exists P$）</em>时，任给 $\varepsilon > 0$ 只需自己挑<strong>一个</strong>最好算的分割（等距分割、等比分割或隔离小区间分割）令 $U(f, P) - L(f, P) < \varepsilon$；而<em>证不可积（$\forall P$）</em>时，则必须找到固定正数 $\varepsilon_0 > 0$，证明对<strong>任意</strong>分割 $P$ 都有 $U(f, P) - L(f, P) \ge \varepsilon_0$。`,
          proofEn: String.raw`<p><strong>Proof Walkthrough Beyond Notes — Equivalence of Definition 8.4 and Theorem 8.5:</strong></p>
          <ol>
            <li><strong>Universal inequality $\underline{\int_a^b} f \le \overline{\int_a^b} f$ (by Definition 1.11):</strong> Fix any partition $P_2$. Since $L(f, P_1) \le U(f, P_2)$ for all $P_1$, $U(f, P_2)$ is an upper bound for $\{L(f, P_1)\}$, so $\underline{\int_a^b} f = \sup_{P_1} L(f, P_1) \le U(f, P_2)$. Now $\underline{\int_a^b} f$ is a lower bound for $\{U(f, P_2)\}$, so $\underline{\int_a^b} f \le \inf_{P_2} U(f, P_2) = \overline{\int_a^b} f$.</li>
            <li><strong>Sufficiency ($\Longleftarrow$):</strong> Suppose $\forall \varepsilon > 0\ \exists P : U(f, P) - L(f, P) < \varepsilon$. Since $L(f, P) \le \underline{\int_a^b} f \le \overline{\int_a^b} f \le U(f, P)$, we have $0 \le \overline{\int_a^b} f - \underline{\int_a^b} f \le U(f, P) - L(f, P) < \varepsilon$ for every $\varepsilon > 0$, forcing $\underline{\int_a^b} f = \overline{\int_a^b} f$.</li>
            <li><strong>Necessity ($\implies$ — splitting $\varepsilon/2 + \varepsilon/2$ plus common refinement):</strong> Conversely, suppose $\underline{\int_a^b} f = \overline{\int_a^b} f =: I$, and let $\varepsilon > 0$. By the approximation property of $\sup$ and $\inf$, there exist partitions $P_1, P_2$ with $L(f, P_1) > I - \frac{\varepsilon}{2}$ and $U(f, P_2) < I + \frac{\varepsilon}{2}$. Let $P := P_1 \cup P_2$; by refinement monotonicity,
            $$U(f, P) - L(f, P) \le U(f, P_2) - L(f, P_1) < \left(I + \frac{\varepsilon}{2}\right) - \left(I - \frac{\varepsilon}{2}\right) = \varepsilon. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>拓展证明导览（讲义 p. 92 略证）—— 定义 8.4 与达布判据定理 8.5 的充要等价性：</strong></p>
          <ol>
            <li><strong>先证普遍不等式 $\underline{\int_a^b} f \le \overline{\int_a^b} f$（依据上下确界定义）：</strong> 先固定任意分割 $P_2$，因对一切 $P_1$ 均有 $L(f, P_1) \le U(f, P_2)$，故 $U(f, P_2)$ 是全体下和的上界，从而 $\underline{\int_a^b} f \le U(f, P_2)$；再让 $P_2$ 变动，知 $\underline{\int_a^b} f$ 是全体上和的下界，故 $\underline{\int_a^b} f \le \overline{\int_a^b} f$。</li>
            <li><strong>充分性（$\Longleftarrow$）：</strong> 设对任意 $\varepsilon > 0$ 存在分割 $P$ 使 $U(f, P) - L(f, P) < \varepsilon$。由夹逼关系 $L(f, P) \le \underline{\int_a^b} f \le \overline{\int_a^b} f \le U(f, P)$ 知 $0 \le \overline{\int_a^b} f - \underline{\int_a^b} f < \varepsilon$ 对任意正数 $\varepsilon$ 成立，故必有 $\underline{\int_a^b} f = \overline{\int_a^b} f$。</li>
            <li><strong>必要性（$\implies$ —— 拆半 $\varepsilon/2$ 并取公共加密）：</strong> 设 $\underline{\int_a^b} f = \overline{\int_a^b} f =: I$。任给 $\varepsilon > 0$，由上确界与下确界的逼近性质，存在分割 $P_1, P_2$ 使得 $L(f, P_1) > I - \frac{\varepsilon}{2}$ 且 $U(f, P_2) < I + \frac{\varepsilon}{2}$。取公共加密 $P := P_1 \cup P_2$，由加密单调性得
            $$U(f, P) - L(f, P) \le U(f, P_2) - L(f, P_1) < \left(I + \frac{\varepsilon}{2}\right) - \left(I - \frac{\varepsilon}{2}\right) = \varepsilon. \quad \square$$</li>
          </ol>`
        },
        {
          type: "example",
          labelEn: "Examples 8.6–8.7 & Theorem 8.8 — First-Principles Evaluations & Continuous Integrability (Notes pp. 92–93 / PDF pp. 98–99)",
          labelZh: "例 8.6–8.7 与定理 8.8 —— 定义法求定积分示范与闭区间连续函数可积定理（讲义 pp. 92–93 / PDF pp. 98–99）",
          contentEn: String.raw`<ul>
            <li><strong>Example 8.6 (Constant function, p. 92):</strong> For $f(x) = c$ on $[a, b]$, every subinterval has $m_i = M_i = c$, so for every partition $P$, $L(f, P) = U(f, P) = c(b - a)$. Hence $f \in \mathcal{R}([a, b])$ and
            $$\int_a^b c\,dx = c(b - a),$$
            which is negative whenever $c < 0$ (signed accumulation).</li>
            <li><strong>Example 8.7 ($f(x) = x$ on $[0, 1]$, p. 93):</strong> With uniform partitions $P_n = \{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\}$ ($n \in \mathbb{Z}_+$), we find $L(f, P_n) = \frac{n - 1}{2n}$ and $U(f, P_n) = \frac{n + 1}{2n}$. Since $U(f, P_n) - L(f, P_n) = \frac{1}{n} < \varepsilon$ for $n > 1/\varepsilon$, $f \in \mathcal{R}([0, 1])$ by Theorem 8.5, and squeezing $\frac{n-1}{2n} \le \int_0^1 x\,dx \le \frac{n+1}{2n}$ yields $\int_0^1 x\,dx = \frac{1}{2}$.</li>
            <li><strong>Theorem 8.8 (Continuous functions are integrable, p. 93):</strong> Every continuous function on a closed bounded interval $[a, b]$ is Riemann integrable ($C([a, b]) \subseteq \mathcal{R}([a, b])$). <em>Proof status:</em> Stated without proof in the Lecture Notes (uniformly bounding oscillations across all subintervals simultaneously requires compactness / uniform continuity, outside course scope). Crucially, continuity is <strong>sufficient, NOT necessary</strong> for Riemann integrability!</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>例 8.6（常值函数，p. 92）：</strong> 设 $[a, b]$ 上 $f(x) = c$，则每个子区间上 $m_i = M_i = c$，对任意分割 $P$ 恒有 $L(f, P) = U(f, P) = c(b - a)$，故 $f \in \mathcal{R}([a, b])$ 且
            $$\int_a^b c\,dx = c(b - a)$$
            （当 $c < 0$ 时积分值为负，再次体现有向累积）。</li>
            <li><strong>例 8.7（单位区间上的 $f(x) = x$，p. 93）：</strong> 对 $n \in \mathbb{Z}_+$ 取 $n$ 等分分割 $P_n = \{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\}$，算出 $L(f, P_n) = \frac{n - 1}{2n}$，$U(f, P_n) = \frac{n + 1}{2n}$。由差值 $\frac{1}{n} < \varepsilon\ (n > 1/\varepsilon)$ 及达布判据证得可积，再由夹逼定理得 $\int_0^1 x\,dx = \frac{1}{2}$。</li>
            <li><strong>定理 8.8（闭区间连续函数必可积，p. 93）：</strong> 有界闭区间 $[a, b]$ 上的任何连续函数均黎曼可积。<em>讲义定位：</em> 讲义<strong>陈述不证</strong>（因在全体子区间上一致控制振幅需用到超出考纲的紧性/一致连续性）。务必牢记：连续只是黎曼可积的<strong>充分条件而非必要条件</strong>（有跳跃间断点的有界函数仍可能可积）！</li>
          </ul>`,
          noteEn: String.raw`<strong>Three-step exam template for "Show from the definition that $\int_a^b f(x)\,dx = I$" (2018–19 Q5, 2022–23 Q3, 2023–24 Q4, 2024–25 Q4):</strong> (1) Choose a partition family $P_n$ ($n \in \mathbb{Z}_+$) and simplify $L(f, P_n)$ and $U(f, P_n)$ into closed forms without $\sum$; (2) Show $\lim_{n\to\infty} L(f, P_n) = I$ and $\lim_{n\to\infty} U(f, P_n) = I$ (which also gives $U(f, P_n) - L(f, P_n) \to 0$, proving $f \in \mathcal{R}([a, b])$ via Theorem 8.5); (3) Write $L(f, P_n) \le \underline{\int_a^b} f \le \overline{\int_a^b} f \le U(f, P_n)$ and invoke the Squeeze Theorem (Theorem 2.18) to conclude $\int_a^b f(x)\,dx = I$.`,
          noteZh: String.raw`<strong>“由黎曼积分定义证明 $\int_a^b f(x)\,dx = I$”满分三步模板（对应 18–19 Q5、22–23 Q3、23–24 Q4、24–25 Q4）：</strong> ① 选定分割族 $P_n\ (n \in \mathbb{Z}_+)$，将 $L(f, P_n)$ 与 $U(f, P_n)$ 求和化为不含 $\sum$ 的闭式；② 证 $\lim_{n\to\infty} L(f, P_n) = \lim_{n\to\infty} U(f, P_n) = I$（其差趋于 $0$ 已由达布判据保证可积）；③ 写出双侧不等式 $L(f, P_n) \le \underline{\int_a^b} f \le \overline{\int_a^b} f \le U(f, P_n)$，调用数列夹逼定理（定理 2.18）得出 $\int_a^b f(x)\,dx = I$。`,
          proofEn: String.raw`<p><strong>Complete Derivations of Examples 8.6 &amp; 8.7 (Notes pp. 92–93):</strong></p>
          <ol>
            <li><strong>Example 8.6 ($f(x) = c$ on $[a, b]$ — telescoping partition widths):</strong> For any partition $P = \{x_0, \dots, x_n\}$, on $[x_{i-1}, x_i]$ we have $m_i = M_i = c$. Summing over $i = 1, \dots, n$ telescopes:
            $$L(f, P) = U(f, P) = \sum_{i=1}^n c(x_i - x_{i-1}) = c\bigl((x_1 - x_0) + (x_2 - x_1) + \dots + (x_n - x_{n-1})\bigr) = c(x_n - x_0) = c(b - a).$$
            Thus $\underline{\int_a^b} f = \sup_P c(b - a) = c(b - a) = \inf_P c(b - a) = \overline{\int_a^b} f$, so $\int_a^b c\,dx = c(b - a)$.</li>
            <li><strong>Example 8.7 ($f(x) = x$ on $[0, 1]$ — closed-form Darboux sums):</strong> Fix $n \in \mathbb{Z}_+$ and let $P_n = \{0, \frac{1}{n}, \frac{2}{n}, \dots, 1\}$, so $x_i = \frac{i}{n}$ and $\Delta x_i = \frac{1}{n}$. Because $f(x) = x$ is strictly increasing on $[(i-1)/n, i/n]$, we have $m_i = \frac{i - 1}{n}$ and $M_i = \frac{i}{n}$. Using $\sum_{k=1}^m k = \frac{m(m+1)}{2}$ gives
            $$L(f, P_n) = \sum_{i=1}^n \frac{i - 1}{n}\cdot\frac{1}{n} = \frac{1}{n^2}\sum_{j=0}^{n-1} j = \frac{1}{n^2}\cdot\frac{(n - 1)n}{2} = \frac{n - 1}{2n},$$
            $$U(f, P_n) = \sum_{i=1}^n \frac{i}{n}\cdot\frac{1}{n} = \frac{1}{n^2}\sum_{i=1}^n i = \frac{1}{n^2}\cdot\frac{n(n + 1)}{2} = \frac{n + 1}{2n}.$$</li>
            <li><strong>Example 8.7 (integrability via Archimedean property &amp; Theorem 8.5):</strong> Subtracting yields $U(f, P_n) - L(f, P_n) = \frac{n + 1}{2n} - \frac{n - 1}{2n} = \frac{1}{n}$. Given $\varepsilon > 0$, by the Archimedean property choose $n \in \mathbb{Z}_+$ with $n > \frac{1}{\varepsilon}$; then $U(f, P_n) - L(f, P_n) = \frac{1}{n} < \varepsilon$, so $f \in \mathcal{R}([0, 1])$ by Theorem 8.5.</li>
            <li><strong>Example 8.7 (exact value via Squeeze Theorem 2.18):</strong> For every $n \in \mathbb{Z}_+$, Definition 8.4 gives
            $$\frac{1}{2} - \frac{1}{2n} = \frac{n - 1}{2n} = L(f, P_n) \le \int_0^1 x\,dx \le U(f, P_n) = \frac{n + 1}{2n} = \frac{1}{2} + \frac{1}{2n}.$$
            Since $\frac{1}{2} \pm \frac{1}{2n} \to \frac{1}{2}$ as $n \to \infty$, the Squeeze Theorem forces $\int_0^1 x\,dx = \frac{1}{2}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>讲义例 8.6 与例 8.7 完整推导（讲义 pp. 92–93）：</strong></p>
          <ol>
            <li><strong>例 8.6（常值函数 $f(x) = c$ —— 子区间长度伸缩相消）：</strong> 对任意分割 $P = \{x_0, \dots, x_n\}$，每段上 $m_i = M_i = c$，求和时首尾相消：
            $$L(f, P) = U(f, P) = \sum_{i=1}^n c(x_i - x_{i-1}) = c(x_n - x_0) = c(b - a).$$
            从而上下积分均等于 $c(b - a)$，即证 $\int_a^b c\,dx = c(b - a)$。</li>
            <li><strong>例 8.7（计算 $n$ 等分分割的上下和闭式）：</strong> 对任意 $n \in \mathbb{Z}_+$，取 $P_n = \{0, \frac{1}{n}, \dots, 1\}$，有 $x_i = \frac{i}{n},\ \Delta x_i = \frac{1}{n}$。因 $f(x) = x$ 严格递增，故在 $[\frac{i-1}{n}, \frac{i}{n}]$ 上 $m_i = \frac{i-1}{n},\ M_i = \frac{i}{n}$。代入等差求和公式得
            $$L(f, P_n) = \sum_{i=1}^n \frac{i - 1}{n}\cdot\frac{1}{n} = \frac{1}{n^2}\sum_{j=0}^{n-1} j = \frac{(n - 1)n}{2n^2} = \frac{n - 1}{2n},$$
            $$U(f, P_n) = \sum_{i=1}^n \frac{i}{n}\cdot\frac{1}{n} = \frac{1}{n^2}\sum_{i=1}^n i = \frac{n(n + 1)}{2n^2} = \frac{n + 1}{2n}.$$</li>
            <li><strong>例 8.7（由阿基米德性质与达布判据证可积）：</strong> 上下和之差为 $U(f, P_n) - L(f, P_n) = \frac{1}{n}$。任给 $\varepsilon > 0$，由阿基米德性质取正整数 $n > \frac{1}{\varepsilon}$，则 $U(f, P_n) - L(f, P_n) < \varepsilon$，由定理 8.5 知 $f \in \mathcal{R}([0, 1])$。</li>
            <li><strong>例 8.7（由夹逼定理确定积分值）：</strong> 对一切 $n \in \mathbb{Z}_+$，由积分定义有
            $$\frac{1}{2} - \frac{1}{2n} = L(f, P_n) \le \int_0^1 x\,dx \le U(f, P_n) = \frac{1}{2} + \frac{1}{2n}.$$
            令 $n \to \infty$，因两侧极限均为 $\frac{1}{2}$，由夹逼定理（定理 2.18）立得 $\int_0^1 x\,dx = \frac{1}{2}$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "8.2",
      titleEn: "8.2 Dirichlet's Counterexample, Integral Properties, Point Modifications & Exam Pitfalls",
      titleZh: "8.2 狄利克雷不可积反例、积分基本性质、有限点修改不变性与考官避坑指南",
      intuition: {
        en: String.raw`<p>Which discontinuities destroy Riemann integrability and which ones are harmless? Compare two bounded functions on $[0, 1]$: first, a function equal to $1$ everywhere except a tall spike $f(0) = 100$; second, Dirichlet's indicator $1_{\mathbb{Q}}(x)$, equal to $1$ on rationals and $0$ on irrationals. For the single spike, we can trap $x = 0$ inside a tiny subinterval $[0, \ell]$ of width $\ell \to 0$, squeezing the spike's rectangle area $99\ell$ down to zero.</p>
        <p>For $1_{\mathbb{Q}}$, however, both rationals and irrationals are dense in <em>every</em> interval of positive length. No matter how finely you slice $[a, b]$, every single subinterval still contains rationals (forcing ceiling $M_i = 1$) and irrationals (forcing floor $m_i = 0$), so the gap $U - L = b - a$ never budges!</p>`,
        zh: String.raw`<p>同样是不连续的有界函数，究竟什么样的间断点会摧毁黎曼可积性，什么样的间断点又毫无影响？不妨对比两个极端例子：一个是除单点脉冲 $f(0) = 100$ 外处处等于 $1$ 的函数，另一个是在有理数上取 $1$、无理数上取 $0$ 的狄利克雷函数 $1_{\mathbb{Q}}(x)$。对单点脉冲，我们只需用一个宽度为 $\ell$ 的极窄子区间把异常点单独“关”起来，令 $\ell \to 0$ 就能让脉冲贡献的误差矩形面积 $99\ell$ 彻底消失。</p>
        <p>然而对于 $1_{\mathbb{Q}}$，由于有理数与无理数在实轴上处处稠密，无论把 $[a, b]$ 切得多细，<em>每一个</em>正长度闭子区间里都同时挤满了有理数（迫使 $M_i = 1$）与无理数（迫使 $m_i = 0$），上下和之间的鸿沟 $b - a$ 寸步不让！</p>`
      },
      concepts: [
        {
          type: "proposition",
          labelEn: "Definition 8.10, Proposition 8.11 & Remark 8.12 — Non-Integrability of the Dirichlet Function (Notes pp. 94–95 / PDF pp. 100–101)",
          labelZh: "定义 8.10、命题 8.11 与注记 8.12 —— 狄利克雷函数不可积证明与勒贝格积分前瞻（讲义 pp. 94–95 / PDF pp. 100–101）",
          contentEn: String.raw`<p>The <strong>Dirichlet function</strong> (狄利克雷函数, Definition 8.10, p. 94) is the indicator function of the rational numbers:</p>
          $$1_{\mathbb{Q}}(x) = \begin{cases} 1, & x \in \mathbb{Q}, \\ 0, & x \notin \mathbb{Q}. \end{cases}$$
          <p><strong>Proposition 8.11 (p. 94):</strong> The function $1_{\mathbb{Q}}$ is <strong>not Riemann integrable</strong> on any interval $[a, b]$ with $a < b$ (specifically, $\underline{\int_a^b} 1_{\mathbb{Q}} = 0 < b - a = \overline{\int_a^b} 1_{\mathbb{Q}}$). Thus boundedness on $[a, b]$ does <em>not</em> imply Riemann integrability.</p>
          <p><strong>Remark 8.12 (Looking Ahead — Non-examinable material, p. 95):</strong> <em>[Non-examinable]</em> Later courses in measure theory introduce the <em>Lebesgue integral</em>, which groups domain points by output values rather than slicing $[a, b]$ into intervals. Because $\mathbb{Q}$ is countable and has Lebesgue measure zero, $1_{\mathbb{Q}}$ is Lebesgue integrable with integral $0$; within J1MFC, however, "integrable" always means <em>Riemann integrable</em>.</p>`,
          contentZh: String.raw`<p><strong>狄利克雷函数（Dirichlet function，定义 8.10，p. 94）</strong>定义为有理数集 $\mathbb{Q}$ 的示性函数：</p>
          $$1_{\mathbb{Q}}(x) = \begin{cases} 1, & x \in \mathbb{Q}, \\ 0, & x \notin \mathbb{Q}. \end{cases}$$
          <p><strong>命题 8.11（p. 94）：</strong> 对任意满足 $a < b$ 的闭区间 $[a, b]$，$1_{\mathbb{Q}}$ 在 $[a, b]$ 上<strong>不是黎曼可积的</strong>（具体而言，$\underline{\int_a^b} 1_{\mathbb{Q}} = 0 < b - a = \overline{\int_a^b} 1_{\mathbb{Q}}$）。这直接证明了“有界”绝不蕴含“黎曼可积”。</p>
          <p><strong>注记 8.12（后继课程前瞻 —— Non-examinable / 选学不考，p. 95）：</strong> <em>【选学不考】</em> 高年级实变函数与测度论中的<em>勒贝格积分（Lebesgue integral）</em>不再对自变量区间做有限矩形切分，而是按函数取值度量对应点集的“大小（测度）”。因有理数集可数、勒贝格测度为 $0$，$1_{\mathbb{Q}}$ 在勒贝格意义下可积且积分为 $0$；但在本课程 J1MFC 中，“可积”一律专指<em>黎曼可积</em>。</p>`,
          noteEn: String.raw`<strong>Past-exam construction recipe (2019–20 Q5(b) &amp; 2020–21 Q3a(2)):</strong> Need a function on $[a, b]$ satisfying $U(f, P) - L(f, P) = K > 0$ for every partition $P$? Scale the Dirichlet function to $f(x) = \frac{K}{b - a}\,1_{\mathbb{Q}}(x)$! On every subinterval $[x_{i-1}, x_i]$, $m_i = 0$ and $M_i = \frac{K}{b - a}$, giving $L(f, P) = 0$ and $U(f, P) = \frac{K}{b - a}(b - a) = K$.`,
          noteZh: String.raw`<strong>历年真题构造速解公式（2019–20 Q5(b) 与 2020–21 Q3a(2)）：</strong> 若题目要求在 $[a, b]$ 上构造满足“对一切分割 $P$ 恒有 $U(f, P) - L(f, P) = K > 0$”的函数，只需对狄利克雷函数做线性缩放，令 $f(x) = \frac{K}{b - a}\,1_{\mathbb{Q}}(x)$！此时每段上 $m_i = 0,\ M_i = \frac{K}{b - a}$，立得 $L(f, P) = 0,\ U(f, P) = K$。`,
          proofEn: String.raw`<p><strong>Proof of Proposition 8.11 (Notes p. 94):</strong></p>
          <ol>
            <li><strong>Evaluate $m_i$ and $M_i$ on an arbitrary partition (density of $\mathbb{Q}$ and $\mathbb{R} \setminus \mathbb{Q}$):</strong> Let $P = \{x_0, x_1, \dots, x_n\}$ be <em>any</em> partition of $[a, b]$ ($a < b$). Every subinterval $[x_{i-1}, x_i]$ has positive length $x_i - x_{i-1} > 0$, so by density it contains at least one irrational number (where $1_{\mathbb{Q}}$ takes value $0$) and at least one rational number (where $1_{\mathbb{Q}}$ takes value $1$). Since $0 \le 1_{\mathbb{Q}}(x) \le 1$ everywhere, $m_i = \inf_{[x_{i-1}, x_i]} 1_{\mathbb{Q}} = 0$ and $M_i = \sup_{[x_{i-1}, x_i]} 1_{\mathbb{Q}} = 1$ for every $1 \le i \le n$.</li>
            <li><strong>Compute $L(1_{\mathbb{Q}}, P)$ and $U(1_{\mathbb{Q}}, P)$ (telescoping widths):</strong> Summing over $i = 1, \dots, n$ yields
            $$L(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 0 \cdot \Delta x_i = 0 \qquad \text{and} \qquad U(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 1 \cdot \Delta x_i = b - a.$$</li>
            <li><strong>Violate the Darboux criterion (Theorem 8.5):</strong> For every partition $P$ of $[a, b]$, $U(1_{\mathbb{Q}}, P) - L(1_{\mathbb{Q}}, P) = b - a > 0$. Setting $\varepsilon := \frac{b - a}{2} > 0$, no partition can satisfy $U(1_{\mathbb{Q}}, P) - L(1_{\mathbb{Q}}, P) < \varepsilon$ (equivalently, $\underline{\int_a^b} 1_{\mathbb{Q}} = 0 \neq b - a = \overline{\int_a^b} 1_{\mathbb{Q}}$). Hence $1_{\mathbb{Q}} \notin \mathcal{R}([a, b])$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 8.11 严格证明（讲义 p. 94）：</strong></p>
          <ol>
            <li><strong>确定任意子区间上的上下确界（依据有理数与无理数的稠密性）：</strong> 任取 $[a, b]\ (a < b)$ 的一个分割 $P = \{x_0, x_1, \dots, x_n\}$。对每个 $1 \le i \le n$，因 $x_{i-1} < x_i$，非退化闭子区间 $[x_{i-1}, x_i]$ 内必同时含有无理数（函数值为 $0$）和有理数（函数值为 $1$）。又因 $1_{\mathbb{Q}}$ 只取 $0, 1$ 两值，故每段上恒有 $m_i = 0$ 且 $M_i = 1$。</li>
            <li><strong>计算达布上下和（依据定义 8.2）：</strong> 对 $i = 1, \dots, n$ 求和得
            $$L(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 0 \cdot \Delta x_i = 0, \qquad U(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 1 \cdot \Delta x_i = b - a.$$</li>
            <li><strong>违背达布判据导出不可积（依据定理 8.5）：</strong> 对一切分割 $P$ 恒有 $U(1_{\mathbb{Q}}, P) - L(1_{\mathbb{Q}}, P) = b - a > 0$。取固定正数 $\varepsilon := \frac{b - a}{2} > 0$，不存在任何分割能使该差值小于 $\varepsilon$（等价地，$\underline{\int_a^b} 1_{\mathbb{Q}} = 0 \neq b - a = \overline{\int_a^b} 1_{\mathbb{Q}}$），故 $1_{\mathbb{Q}} \notin \mathcal{R}([a, b])$。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Theorem 8.13, Orientation (8.3) & Modulus Bound (8.4) — Elementary Integral Properties (Notes pp. 95–96 / PDF pp. 101–102)",
          labelZh: "定理 8.13、定向约定 (8.3) 与绝对值估计式 (8.4) —— 黎曼积分基本性质（讲义 pp. 95–96 / PDF pp. 101–102）",
          contentEn: String.raw`<p><strong>Theorem 8.13 (Elementary properties of the Riemann integral, p. 95 — stated without proof):</strong> Let $f, g \in \mathcal{R}([a, b])$ and $\alpha, \beta \in \mathbb{R}$.</p>
          <ol>
            <li><strong>Linearity:</strong> $\alpha f + \beta g \in \mathcal{R}([a, b])$ and $\int_a^b \bigl(\alpha f(x) + \beta g(x)\bigr)\,dx = \alpha \int_a^b f(x)\,dx + \beta \int_a^b g(x)\,dx$.</li>
            <li><strong>Order &amp; comparison bounds:</strong> If $f(x) \le g(x)$ for all $x \in [a, b]$, then $\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$. In particular, if $m \le f(x) \le M$ on $[a, b]$, then
            $$m(b - a) \le \int_a^b f(x)\,dx \le M(b - a). \tag{8.1}$$</li>
            <li><strong>Subintervals (restriction &amp; pasting):</strong> If $a \le c < d \le b$, then $f \in \mathcal{R}([c, d])$. Conversely, if $a < c < b$ and a bounded function $h : [a, b] \to \mathbb{R}$ is Riemann integrable on both $[a, c]$ and $[c, b]$, then $h \in \mathcal{R}([a, b])$.</li>
            <li><strong>Interval additivity:</strong> If $a < c < b$, then
            $$\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx. \tag{8.2}$$</li>
          </ol>
          <p><strong>Orientation conventions &amp; absolute integral bound (pp. 95–96):</strong> Defining</p>
          $$\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx \qquad \text{and} \qquad \int_a^a f(x)\,dx = 0 \tag{8.3}$$
          <p>makes interval additivity $\int_u^w f = \int_u^v f + \int_v^w f$ hold for <em>any</em> ordering of $u, v, w$. Moreover, whenever $f$ is Riemann integrable between $u$ and $v$ and $|f(x)| \le M$ there,</p>
          $$\left|\int_u^v f(x)\,dx\right| \le M|v - u|. \tag{8.4}$$`,
          contentZh: String.raw`<p><strong>定理 8.13（黎曼积分的基本性质，p. 95 —— 讲义陈述不证）：</strong> 设 $f, g \in \mathcal{R}([a, b])$，$\alpha, \beta \in \mathbb{R}$。</p>
          <ol>
            <li><strong>线性性（Linearity）：</strong> $\alpha f + \beta g \in \mathcal{R}([a, b])$，且 $\int_a^b \bigl(\alpha f(x) + \beta g(x)\bigr)\,dx = \alpha \int_a^b f(x)\,dx + \beta \int_a^b g(x)\,dx$。</li>
            <li><strong>保序性与上下界估计（Order）：</strong> 若在 $[a, b]$ 上处处有 $f(x) \le g(x)$，则 $\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$。特别地，若在 $[a, b]$ 上有 $m \le f(x) \le M$，则
            $$m(b - a) \le \int_a^b f(x)\,dx \le M(b - a). \tag{8.1}$$</li>
            <li><strong>子区间遗传与拼接（Subintervals）：</strong> 若 $a \le c < d \le b$，则 $f \in \mathcal{R}([c, d])$；反之，若 $a < c < b$ 且有界函数 $h : [a, b] \to \mathbb{R}$ 在 $[a, c]$ 与 $[c, b]$ 上均可积，则 $h \in \mathcal{R}([a, b])$。</li>
            <li><strong>区间可加性（Interval additivity）：</strong> 若 $a < c < b$，则
            $$\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx. \tag{8.2}$$</li>
          </ol>
          <p><strong>上下限定向约定与绝对值估计式（pp. 95–96）：</strong> 引入定向约定</p>
          $$\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx \qquad \text{与} \qquad \int_a^a f(x)\,dx = 0 \tag{8.3}$$
          <p>后，无论三点 $u, v, w$ 大小顺序如何，区间可加性 $\int_u^w f = \int_u^v f + \int_v^w f$ 均恒成立。进一步，只要 $f$ 在以 $u, v$ 为端点的闭区间上黎曼可积且满足 $|f(x)| \le M$，就有</p>
          $$\left|\int_u^v f(x)\,dx\right| \le M|v - u|. \tag{8.4}$$`,
          noteEn: String.raw`<strong>Why the modulus $|v - u|$ in (8.4) is essential for Chapter 9:</strong> In proving FTC Part I ($F'(x) = f(x)$, Theorem 9.1) and continuity of $F(x) = \int_a^x f(t)\,dt$ (2019–20 Q11(b)(i)), we bound $\left|\int_x^{x+h} \cdots\,dt\right|$ as $h \to 0$ from <em>both</em> sides ($h > 0$ and $h < 0$). When $h < 0$, the upper limit $x + h$ is smaller than $x$, so $(x + h) - x = h < 0$ cannot bound a non-negative modulus—you MUST write $M|(x + h) - x| = M|h|$!`,
          noteZh: String.raw`<strong>为什么 (8.4) 右端必须加绝对值 $|v - u|$（直通第 9 章 FTC 证明）：</strong> 第 9 章证明微积分基本定理第一部分（定理 9.1）以及变上限积分连续性（2019–20 真题 Q11(b)(i)）时，需要同时处理 $h > 0$ 与 $h < 0$ 的双侧增量 $\int_x^{x+h}$。当 $h < 0$ 时上限小于下限，若漏写绝对值写成 $M h < 0$ 就会出现“正数 $\le$ 负数”的严重错误，只有写成 $M|(x+h)-x| = M|h|$ 才对正负双向增量同时生效！`,
          proofEn: String.raw`<p><strong>Derivation of Bounds (8.1) and (8.4) (Notes pp. 95–96):</strong></p>
          <ol>
            <li><strong>Derivation of (8.1) (Order + Constant Integral):</strong> Let $m \le f(x) \le M$ for all $x \in [a, b]$. Applying Theorem 8.13(2) to the integrable constant functions $x \mapsto m$ and $x \mapsto M$ (Example 8.6) gives $m(b - a) = \int_a^b m\,dx \le \int_a^b f(x)\,dx \le \int_a^b M\,dx = M(b - a)$.</li>
            <li><strong>Forward orientation of (8.4) ($u < v$):</strong> Since $|f(x)| \le M \iff -M \le f(x) \le M$ on $[u, v]$, applying (8.1) with $m = -M$ gives $-M(v - u) \le \int_u^v f(x)\,dx \le M(v - u)$. Since $v - u = |v - u| > 0$, this is $\left|\int_u^v f(x)\,dx\right| \le M|v - u|$.</li>
            <li><strong>Degenerate endpoints of (8.4) ($u = v$):</strong> By (8.3), $\left|\int_u^u f(x)\,dx\right| = |0| = 0 = M|u - u|$ (since $M \ge |f(u)| \ge 0$).</li>
            <li><strong>Reversed orientation of (8.4) ($v < u$):</strong> Applying (8.3) and the forward orientation (2) on $[v, u]$ yields
            $$\left|\int_u^v f(x)\,dx\right| = \left|-\int_v^u f(x)\,dx\right| = \left|\int_v^u f(x)\,dx\right| \le M(u - v) = M|v - u|. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>上下界估计式 (8.1) 与绝对值估计式 (8.4) 的完整分情形推导（讲义 pp. 95–96）：</strong></p>
          <ol>
            <li><strong>推导 (8.1)（保序性 + 常值函数积分）：</strong> 设在 $[a, b]$ 上有 $m \le f(x) \le M$。将常值函数 $m$ 与 $M$ 的积分公式（例 8.6）代入定理 8.13(2) 保序性，立得 $m(b - a) = \int_a^b m\,dx \le \int_a^b f(x)\,dx \le \int_a^b M\,dx = M(b - a)$。</li>
            <li><strong>推导 (8.4) 正向情形（$u < v$）：</strong> 在 $[u, v]$ 上 $|f(x)| \le M \iff -M \le f(x) \le M$，对区间 $[u, v]$ 套用 (8.1) 得 $-M(v - u) \le \int_u^v f(x)\,dx \le M(v - u)$，因 $v - u = |v - u| > 0$，即 $\left|\int_u^v f(x)\,dx\right| \le M|v - u|$。</li>
            <li><strong>退化端点情形（$u = v$）：</strong> 由定向约定 (8.3)，$\left|\int_u^u f(x)\,dx\right| = 0 = M|u - u|$。</li>
            <li><strong>反向端点情形（$v < u$）：</strong> 先用 (8.3) 颠倒上下限化归至闭区间 $[v, u]$，再套用正向情形：
            $$\left|\int_u^v f(x)\,dx\right| = \left|-\int_v^u f(x)\,dx\right| = \left|\int_v^u f(x)\,dx\right| \le M(u - v) = M|v - u|. \quad \square$$</li>
          </ol>`
        },
        {
          type: "proposition",
          labelEn: "Proposition 8.14 & Example 8.15 — Point Modifications & Step Functions (Notes pp. 96–97 / PDF pp. 102–103)",
          labelZh: "命题 8.14 与例 8.15 —— 改变单点/有限点取值不改变积分及阶梯函数可积性（讲义 pp. 96–97 / PDF pp. 102–103）",
          contentEn: String.raw`<p><strong>Proposition 8.14 (Changing one value does not change the integral, p. 96):</strong> Let $f \in \mathcal{R}([a, b])$, let $c \in [a, b]$, and let $g : [a, b] \to \mathbb{R}$ be a bounded function such that $g(x) = f(x)$ for every $x \neq c$. Then $g \in \mathcal{R}([a, b])$ and</p>
          $$\int_a^b g(x)\,dx = \int_a^b f(x)\,dx.$$
          <ul>
            <li><strong>Example 8.15 (Modified constant function, Eq. (8.5), p. 97, Fig. 8.4):</strong> On any $[a, b]$ containing $0$, the spike function
            $$f(x) = \begin{cases} 100, & x = 0, \\ 1, & x \neq 0 \end{cases} \tag{8.5}$$
            differs from the constant $1$ only at $x = 0$, so $f \in \mathcal{R}([a, b])$ and $\int_a^b f(x)\,dx = b - a$.</li>
            <li><strong>Finite modifications &amp; step functions (p. 97):</strong> Applying Proposition 8.14 finitely many times shows that altering <em>finitely many</em> point values never affects integrability or the integral. Combined with Theorem 8.13(3)–(4), any bounded piecewise-continuous function with finitely many jump discontinuities—such as a step function or $\operatorname{sgn}(x)$ on $[-1, 1]$ (split into $[-1, 0]$ and $[0, 1]$)—is Riemann integrable!</li>
          </ul>`,
          contentZh: String.raw`<p><strong>命题 8.14（修改单点函数值不改变可积性与积分值，p. 96）：</strong> 设 $f \in \mathcal{R}([a, b])$，$c \in [a, b]$，且有界函数 $g : [a, b] \to \mathbb{R}$ 对一切 $x \neq c$ 满足 $g(x) = f(x)$。则 $g \in \mathcal{R}([a, b])$，且</p>
          $$\int_a^b g(x)\,dx = \int_a^b f(x)\,dx.$$
          <ul>
            <li><strong>例 8.15（单点脉冲常值函数，式 (8.5)，p. 97，图 8.4）：</strong> 在包含 $0$ 的任意闭区间 $[a, b]$ 上，函数
            $$f(x) = \begin{cases} 100, & x = 0, \\ 1, & x \neq 0 \end{cases} \tag{8.5}$$
            仅在 $x = 0$ 一点处异于常值函数 $1$，故由命题 8.14 立知 $f \in \mathcal{R}([a, b])$ 且 $\int_a^b f(x)\,dx = b - a$（此例将在第 9 章例 9.7 中再次登场，展示累积函数可导但导数异于 $f(0)$！）。</li>
            <li><strong>有限点修改与阶梯函数推论（p. 97）：</strong> 将命题 8.14 归纳重复有限次可知，改变<em>有限个点</em>的函数值绝不改变黎曼可积性与积分值。结合定理 8.13(3)–(4) 子区间拼接性质，任何仅有有限个跳跃间断点的有界分段连续函数——包括阶梯函数以及 $[-1, 1]$ 上的符号函数 $\operatorname{sgn}(x)$（在 $0$ 处拆为 $[-1, 0]$ 与 $[0, 1]$ 两段，每段仅一端单点异于常值 $\mp 1$）——均必黎曼可积！</li>
          </ul>`,
          noteEn: String.raw`<strong>Finite vs. countably infinite modifications (Week 3 Seminar 2 Slide 4):</strong> Why can't we apply Proposition 8.14 repeatedly to change $0$ into $1_{\mathbb{Q}}$ and claim $1_{\mathbb{Q}}$ is integrable? Because induction only reaches <em>finitely many</em> modified points $m \in \mathbb{Z}_+$ (with $m = 0$ requiring no change), whereas $\mathbb{Q} \cap [a, b]$ is <em>infinite</em>! With a fixed $m \in \mathbb{Z}_+$ you can isolate each point in width $< \frac{\varepsilon}{2mK}$, whereas infinitely many dense points cannot be isolated inside subintervals of small total length.`,
          noteZh: String.raw`<strong>有限次归纳 vs 可数无穷多点失效（Week 3 Seminar 2 第 4 页核心追问）：</strong> 为什么不能把 $0$ 函数每次改一个有理数点，用命题 8.14 推出 $1_{\mathbb{Q}}$ 可积？因为数学归纳法只能覆盖任意<em>有限个</em>修改点 $m \in \mathbb{Z}_+$（$m = 0$ 时无需修改；对固定的正整数 $m \in \mathbb{Z}_+$，可给每个点分配长度 $< \frac{\varepsilon}{2mK}$ 的隔离小区间），而 $[a, b]$ 内的有理数有无穷多个且稠密分布，根本无法用有限个窄子区间全部隔离！`,
          proofEn: String.raw`<p><strong>Proof of Proposition 8.14 (Notes p. 96):</strong></p>
          <ol>
            <li><strong>Isolate the single-point difference $h := g - f$:</strong> Define $h(x) = g(x) - f(x)$ on $[a, b]$. Then $h(x) = 0$ for every $x \neq c$, and since $f, g$ are bounded, there exists $K \ge 0$ with $|h(x)| \le K$ on $[a, b]$ (in fact $K = |g(c) - f(c)|$). If $K = 0$, then $g = f$ everywhere and the claim is immediate.</li>
            <li><strong>Construct a thin isolating partition when $K > 0$ (Theorem 8.5):</strong> Assume $K > 0$ and let $\varepsilon > 0$. Choose a partition $P$ of $[a, b]$ that encloses $c$ in one subinterval (or in two adjacent subintervals if $c \in (a, b)$ is itself a partition point) of combined length $\ell < \frac{\varepsilon}{2K}$: explicitly, pick $\delta \in \left(0, \min\left\{\frac{\varepsilon}{4K},\ \frac{b-a}{2}\right\}\right)$ and set $P = \{a, a+\delta, b\}$ if $c = a$, $P = \{a, b-\delta, b\}$ if $c = b$, or $P = \{a, \max\{a, c-\delta\}, \min\{b, c+\delta\}, b\}$ (removing duplicates) if $c \in (a, b)$, so $\ell \le 2\delta < \frac{\varepsilon}{2K}$.</li>
            <li><strong>Bound $U(h, P) - L(h, P)$ and evaluate $\int_a^b h$:</strong> On every subinterval not containing $c$, $h \equiv 0$ so $m_i = M_i = 0$; on the subinterval(s) containing $c$, $-K \le h(x) \le K$ gives $-K \le m_i \le M_i \le K$. Therefore $-K\ell \le L(h, P) \le U(h, P) \le K\ell$, so
            $$U(h, P) - L(h, P) \le K\ell - (-K\ell) = 2K\ell < \varepsilon.$$
            By Theorem 8.5, $h \in \mathcal{R}([a, b])$. Moreover, $-K\ell \le L(h, P) \le \int_a^b h(x)\,dx \le U(h, P) \le K\ell$ holds for arbitrarily small $\ell > 0$, forcing $\int_a^b h(x)\,dx = 0$.</li>
            <li><strong>Recombine $g = f + h$ (Linearity Theorem 8.13(1)):</strong> Since $f, h \in \mathcal{R}([a, b])$, $g = f + h \in \mathcal{R}([a, b])$ and $\int_a^b g(x)\,dx = \int_a^b f(x)\,dx + \int_a^b h(x)\,dx = \int_a^b f(x)\,dx$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 8.14 严格证明（讲义 p. 96）：</strong></p>
          <ol>
            <li><strong>作差化归为单点非零函数 $h := g - f$：</strong> 令 $h(x) = g(x) - f(x)$，则对一切 $x \neq c$ 有 $h(x) = 0$；由有界性存在常数 $K = |g(c) - f(c)| \ge 0$ 使 $|h(x)| \le K$。若 $K = 0$，则 $g \equiv f$，结论显然成立。</li>
            <li><strong>当 $K > 0$ 时构造窄隔离分割（依据定理 8.5）：</strong> 设 $K > 0$，任给 $\varepsilon > 0$。构造 $[a, b]$ 的一个分割 $P$，使点 $c$ 被包含在一个子区间（若内点 $c$ 恰好选作分点，则为相邻两个子区间）之内，且包含 $c$ 的子区间总长度满足 $\ell < \frac{\varepsilon}{2K}$（例如取正数 $\delta < \min\left\{\frac{\varepsilon}{4K}, \frac{b-a}{2}\right\}$，当 $c=a$ 时取 $\{a, a+\delta, b\}$，当 $c=b$ 时取 $\{a, b-\delta, b\}$，当 $c \in (a,b)$ 时用 $\max\{a, c-\delta\}$ 与 $\min\{b, c+\delta\}$ 夹住 $c$，总宽 $\ell \le 2\delta < \frac{\varepsilon}{2K}$）。</li>
            <li><strong>估计上下和之差并求得 $\int_a^b h = 0$：</strong> 在不含 $c$ 的子区间上 $h \equiv 0$，故 $m_i = M_i = 0$；在含 $c$ 的子区间上由 $-K \le h(x) \le K$ 得 $-K \le m_i \le M_i \le K$。于是 $-K\ell \le L(h, P) \le U(h, P) \le K\ell$，从而
            $$U(h, P) - L(h, P) \le K\ell - (-K\ell) = 2K\ell < \varepsilon,$$
            由达布判据知 $h \in \mathcal{R}([a, b])$。又因对任意小的 $\ell > 0$ 均有 $-K\ell \le \int_a^b h(x)\,dx \le K\ell$，必有 $\int_a^b h(x)\,dx = 0$。</li>
            <li><strong>由线性性质还原 $g = f + h$（依据定理 8.13(1)）：</strong> 因 $f, h \in \mathcal{R}([a, b])$，由线性性知 $g = f + h \in \mathcal{R}([a, b])$ 且 $\int_a^b g(x)\,dx = \int_a^b f(x)\,dx + 0 = \int_a^b f(x)\,dx$。 $\square$</li>
          </ol>`
        },
        {
          type: "warning",
          labelEn: "Examiner Feedback Diagnostics — Three Classic Traps & Integrability Implications Map",
          labelZh: "考官 Feedback 错解诊断 —— 三大高频失分陷阱与可积性逻辑全图",
          contentEn: String.raw`<p>Official Examiner Feedback from 2018–2026 repeatedly flags three errors in Chapter 8 questions:</p>
          <ul>
            <li><strong>Trap (a) Writing $\max/\min$ instead of $\sup/\inf$ in Darboux sums (2021–22 Q3 Feedback):</strong>
              <br/><em>Common error:</em> Defining $M_i = \max_{x\in[x_{i-1},x_i]} f(x)$ and $m_i = \min_{x\in[x_{i-1},x_i]} f(x)$.
              <br/><em>Why it is wrong:</em> The Extreme Value Theorem (Theorem 3.26) requires continuity! A bounded discontinuous function on $[0, 1]$ such as $f(x) = x$ for $0 < x < 1$ with $f(0) = f(1) = \frac{1}{2}$ has no maximum or minimum on $[0, 1]$.
              <br/><em>Correct form:</em> Always write $m_i = \inf_{x\in[x_{i-1},x_i]} f(x)$ and $M_i = \sup_{x\in[x_{i-1},x_i]} f(x)$.</li>
            <li><strong>Trap (b) Using antiderivatives when asked to evaluate "from the definition" (2018–19 Q5, 2022–23 Q3, 2023–24 Q4, 2024–25 Q4 Feedback):</strong>
              <br/><em>Common error:</em> Writing $\int_1^2 x^4\,dx = \left[\frac{x^5}{5}\right]_1^2 = \frac{31}{5}$ when the question specifies <em>"Show from the definition of Riemann integrals"</em>.
              <br/><em>Why it earns zero method marks:</em> FTC Part II (Theorem 9.3) is a downstream theorem, not Definition 8.4.
              <br/><em>Correct form:</em> Evaluate $L(f, P_n)$ and $U(f, P_n)$ explicitly and squeeze $L(f, P_n) \le \int_a^b f(x)\,dx \le U(f, P_n)$ as $n \to \infty$.</li>
            <li><strong>Trap (c) Assuming $|f| \in \mathcal{R}([a, b]) \implies f \in \mathcal{R}([a, b])$ (2023–24 Q4(b)):</strong>
              <br/><em>Common error:</em> Claiming $|f|$ integrable forces $f$ integrable by analogy with $|a_n| \to 0 \implies a_n \to 0$.
              <br/><em>Why it is false (Counterexample):</em> Define $f(x) = 2\cdot 1_{\mathbb{Q}}(x) - 1$ ($+1$ on $\mathbb{Q}$, $-1$ on $\mathbb{R} \setminus \mathbb{Q}$). Then $|f(x)| = 1$ everywhere, so $|f| \in \mathcal{R}([a, b])$ with integral $b - a$, whereas on every subinterval $m_i(f) = -1$ and $M_i(f) = 1$, giving $U(f, P) - L(f, P) = 2(b - a) > 0 \implies f \notin \mathcal{R}([a, b])$!</li>
          </ul>
          <table class="course-table">
            <thead>
              <tr>
                <th>Implication on $[a, b]$ ($a < b$)</th>
                <th>Forward ($\implies$)</th>
                <th>Converse ($\Longleftarrow$) &amp; Standard Counterexample</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Continuous $\longrightarrow$ Riemann integrable</td>
                <td>True (Theorem 8.8)</td>
                <td>False: $\operatorname{sgn}(x)$ on $[-1, 1]$, or Example 8.15 spike</td>
              </tr>
              <tr>
                <td>Monotone $\longrightarrow$ Riemann integrable</td>
                <td>True (2021–22 Q6(a))</td>
                <td>False: $f(x) = \sin(2\pi x)$ on $[0, 1]$ (integrable, not monotone)</td>
              </tr>
              <tr>
                <td>Riemann integrable $\longrightarrow$ Bounded</td>
                <td>True (built into Def. 8.4)</td>
                <td>False: Dirichlet function $1_{\mathbb{Q}}(x)$ (Prop. 8.11)</td>
              </tr>
              <tr>
                <td>$f \in \mathcal{R}([a, b]) \longrightarrow |f| \in \mathcal{R}([a, b])$</td>
                <td>True ($\omega_i(|f|) \le \omega_i(f)$)</td>
                <td>False: $f(x) = 2\cdot 1_{\mathbb{Q}}(x) - 1$ (2023–24 Q4(b))</td>
              </tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p>汇总 2018–2026 八届官方考官评卷反馈，第 8 章最致命的三类扣分陷阱如下：</p>
          <ul>
            <li><strong>陷阱 (a) 在达布和定义中把 $\sup/\inf$ 误写为 $\max/\min$（2021–22 Q3 考官点名扣分）：</strong>
              <br/><em>常见错写：</em> 将 $M_i, m_i$ 写成子区间上的 $\max f$ 与 $\min f$。
              <br/><em>错误根源：</em> 闭区间最值定理（定理 3.26）以连续为前提！不连续的有界函数（如 $0 < x < 1$ 时 $f(x) = x$ 且 $f(0) = f(1) = \frac{1}{2}$）在 $[0, 1]$ 上根本取不到最大值与最小值。
              <br/><em>正确写法：</em> 严格写成下确界 $m_i = \inf_{x\in[x_{i-1},x_i]} f(x)$ 与上确界 $M_i = \sup_{x\in[x_{i-1},x_i]} f(x)$。</li>
            <li><strong>陷阱 (b) 题目要求“按定义求值”时偷用原函数公式（18–19 Q5、22–23 Q3、23–24 Q4、24–25 Q4 连续警告）：</strong>
              <br/><em>常见错写：</em> 面对 <em>“Show from the definition of Riemann integrals”</em> 直接写 $\int_1^2 x^4\,dx = [x^5/5]_1^2 = 31/5$。
              <br/><em>错误根源：</em> 牛顿–莱布尼茨公式是第 9 章的后续定理而非定义 8.4，考官明确指出按原函数作答无法获得定义法步骤分（甚至 0 分）。
              <br/><em>正确写法：</em> 算出 $L(f, P_n)$ 与 $U(f, P_n)$ 的闭式，用 $L(f, P_n) \le \int_a^b f(x)\,dx \le U(f, P_n)$ 取极限夹逼。</li>
            <li><strong>陷阱 (c) 误以为“$|f|$ 可积 $\implies f$ 可积”（2023–24 Q4(b) 经典辨析）：</strong>
              <br/><em>常见错觉：</em> 套用绝对值收敛的直觉，误以为 $|f| \in \mathcal{R}([a, b])$ 能反推 $f \in \mathcal{R}([a, b])$。
              <br/><em>标准反例：</em> 令 $f(x) = 2\cdot 1_{\mathbb{Q}}(x) - 1$（有理数取 $1$，无理数取 $-1$）。此时 $|f(x)| \equiv 1$ 为常值函数故必可积，但 $f$ 在任何子区间上均有 $m_i = -1,\ M_i = 1$，导致 $U(f, P) - L(f, P) = 2(b - a) > 0$，故 $f$ 不可积！</li>
          </ul>
          <table class="course-table">
            <thead>
              <tr>
                <th>闭区间 $[a, b]\ (a < b)$ 上的命题关系</th>
                <th>正向（$\implies$）</th>
                <th>逆向（$\Longleftarrow$）及标准反例</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>连续 $\longrightarrow$ 黎曼可积</td>
                <td>真（定理 8.8）</td>
                <td>假：$[-1, 1]$ 上的 $\operatorname{sgn}(x)$，或例 8.15 单点脉冲</td>
              </tr>
              <tr>
                <td>单调 $\longrightarrow$ 黎曼可积</td>
                <td>真（2021–22 真题 Q6(a)）</td>
                <td>假：$[0, 1]$ 上的 $\sin(2\pi x)$（连续可积但不单调）</td>
              </tr>
              <tr>
                <td>黎曼可积 $\longrightarrow$ 有界</td>
                <td>真（定义 8.4 内置前提）</td>
                <td>假：狄利克雷函数 $1_{\mathbb{Q}}(x)$（命题 8.11）</td>
              </tr>
              <tr>
                <td>$f \in \mathcal{R}([a, b]) \longrightarrow |f| \in \mathcal{R}([a, b])$</td>
                <td>真（因 $\omega_i(|f|) \le \omega_i(f)$）</td>
                <td>假：$f(x) = 2\cdot 1_{\mathbb{Q}}(x) - 1$（2023–24 真题 Q4(b)）</td>
              </tr>
            </tbody>
          </table>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-8-9",
      sourceEn: "Lecture Notes Exercise 8.9 (Darboux sums, p. 94 / PDF p. 100 · Week 3 Seminar 2 Slide 1/4)",
      sourceZh: "讲义习题 8.9（达布上下和与概念辨析，p. 94 / PDF p. 100 · Week 3 Seminar 2 第 1 页核心题）",
      questionEn: String.raw`<ol>
        <li>For $f(x) = x^2$ on $[0, 1]$ and the partition $P = \{0, 1/2, 1\}$, calculate $L(f, P)$ and $U(f, P)$.</li>
        <li>For $f(x) = 2 - x$ on $[0, 2]$, use a uniform partition with $n$ subintervals to calculate $U(f, P_n) - L(f, P_n)$. Use the Darboux criterion to prove integrability.</li>
        <li>Explain why adding partition points cannot decrease a lower sum or increase an upper sum.</li>
        <li>A student says that $\sup_P L(f, P)$ is the lower sum of the finest partition. Explain both errors in this statement. <em>(Hint: Think about why we are taking a supremum rather than a maximum.)</em></li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>对 $[0, 1]$ 上的函数 $f(x) = x^2$ 与分割 $P = \{0, 1/2, 1\}$，计算 $L(f, P)$ 与 $U(f, P)$。</li>
        <li>对 $[0, 2]$ 上的线性函数 $f(x) = 2 - x$，利用含 $n$ 个等长子区间的等距分割 $P_n$ 计算 $U(f, P_n) - L(f, P_n)$，并用达布判据证明其黎曼可积性。</li>
        <li>解释为什么向分割中添加分点不会使达布下和减小，也不会使达布上和增大。</li>
        <li>一名学生说：“$\sup_P L(f, P)$ 就是最细分割所对应的达布下和。”请指出并解释这句话中的<strong>两处错误</strong>。<em>（提示：想一想为什么定义里取的是上确界 $\sup$ 而不是最大值 $\max$。）</em></li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Seminar 2 Slide 1 Guidance):</strong> Identify the subinterval infimum, supremum, and width before summing—paying special attention to whether $f$ is increasing or decreasing—and separate finite partitions from supremum limits.</p>
      <ol>
        <li><strong>Concrete Darboux sums for $f(x) = x^2$ on $P = \{0, 1/2, 1\}$:</strong> Both subintervals $[0, 1/2]$ and $[1/2, 1]$ have width $\Delta x_1 = \Delta x_2 = \frac{1}{2}$, and $f(x) = x^2$ is strictly increasing on $[0, 1]$:
          <ul>
            <li>On $[0, 1/2]$: $m_1 = f(0) = 0$ and $M_1 = f(1/2) = \frac{1}{4}$.</li>
            <li>On $[1/2, 1]$: $m_2 = f(1/2) = \frac{1}{4}$ and $M_2 = f(1) = 1$.</li>
          </ul>
          Summing $m_i \Delta x_i$ and $M_i \Delta x_i$ gives
          $$L(f, P) = 0 \cdot \frac{1}{2} + \frac{1}{4}\cdot\frac{1}{2} = \frac{1}{8}, \qquad U(f, P) = \frac{1}{4}\cdot\frac{1}{2} + 1 \cdot \frac{1}{2} = \frac{5}{8}.$$</li>
        <li><strong>Uniform partition for $f(x) = 2 - x$ on $[0, 2]$:</strong>
          <ul>
            <li><em>Set up $P_n$ &amp; identify $m_i, M_i$ (decreasing monotonicity):</em> Fix $n \in \mathbb{Z}_+$ and let $P_n = \{x_0, x_1, \dots, x_n\}$ with $x_i = \frac{2i}{n}$ and $\Delta x_i = \frac{2}{n}$. Because $f(x) = 2 - x$ is strictly <em>decreasing</em> on $[0, 2]$, on $[x_{i-1}, x_i]$ the supremum occurs at the left endpoint and the infimum at the right endpoint:
            $$M_i = f(x_{i-1}) = 2 - \frac{2(i - 1)}{n}, \qquad m_i = f(x_i) = 2 - \frac{2i}{n}.$$</li>
            <li><em>Compute $U(f, P_n) - L(f, P_n)$:</em> On each subinterval $M_i - m_i = \left(2 - \frac{2i-2}{n}\right) - \left(2 - \frac{2i}{n}\right) = \frac{2}{n}$ (explicitly, $U(f, P_n) = 2 + \frac{2}{n}$ and $L(f, P_n) = 2 - \frac{2}{n}$). Summing over $i = 1, \dots, n$ yields
            $$U(f, P_n) - L(f, P_n) = \sum_{i=1}^n (M_i - m_i)\Delta x_i = \sum_{i=1}^n \frac{2}{n}\cdot\frac{2}{n} = n \cdot \frac{4}{n^2} = \frac{4}{n}.$$</li>
            <li><em>Verify Darboux Criterion (Theorem 8.5):</em> Since $0 \le f(x) \le 2$ on $[0, 2]$, $f$ is bounded. Let $\varepsilon > 0$. By the Archimedean property, choose $n \in \mathbb{Z}_+$ such that $n > \frac{4}{\varepsilon}$. Then $U(f, P_n) - L(f, P_n) = \frac{4}{n} < \varepsilon$, so $f \in \mathcal{R}([0, 2])$ by Theorem 8.5 (with $\int_0^2 (2 - x)\,dx = 2$ by squeezing $2 - \frac{2}{n} \le \int_0^2 f \le 2 + \frac{2}{n}$).</li>
          </ul>
        </li>
        <li><strong>Why refinement preserves monotonicity:</strong> Adding finitely many points can be done one point at a time. When a single point $z \in (x_{k-1}, x_k)$ splits $[x_{k-1}, x_k]$ into $[x_{k-1}, z]$ and $[z, x_k]$, restricting $f$ to subsets cannot decrease the infimum ($m_k \le m_k', m_k''$) or increase the supremum ($M_k', M_k'' \le M_k$). Since $(z - x_{k-1}) + (x_k - z) = \Delta x_k$ with positive lengths, $m_k \Delta x_k \le m_k'(z - x_{k-1}) + m_k''(x_k - z)$ and $M_k'(z - x_{k-1}) + M_k''(x_k - z) \le M_k \Delta x_k$, so $L(f, P)$ cannot decrease and $U(f, P)$ cannot increase.</li>
        <li><strong>Both errors in "$\sup_P L(f, P)$ is the lower sum of the finest partition":</strong>
          <ul>
            <li><strong>Error 1 — No "finest partition" exists:</strong> By Definition 8.1, every partition $P = \{x_0, \dots, x_n\}$ is a <em>finite</em> set. For any partition $P$, inserting the midpoint $z = \frac{x_0 + x_1}{2} \notin P$ produces a strictly finer partition $P \cup \{z\} \supsetneq P$. Hence the family of all partitions of $[a, b]$ has no finest element!</li>
            <li><strong>Error 2 — The supremum $\sup_P L(f, P)$ need not be attained as a maximum by any partition:</strong> For $f(x) = x$ on $[0, 1]$, we know $\sup_P L(f, P) = \frac{1}{2}$ (Example 8.7). Yet for <em>every</em> finite partition $P = \{x_0, \dots, x_n\}$ of $[0, 1]$, using $\sum_{i=1}^n (x_i^2 - x_{i-1}^2) = 1^2 - 0^2 = 1$ gives
            $$\frac{1}{2} - L(f, P) = \sum_{i=1}^n \frac{x_i^2 - x_{i-1}^2}{2} - \sum_{i=1}^n x_{i-1}(x_i - x_{i-1}) = \frac{1}{2}\sum_{i=1}^n (x_i - x_{i-1})^2 > 0.$$
            Thus $L(f, P) < \frac{1}{2}$ strictly for every partition $P$: no partition ever achieves $\max_P L(f, P)$! $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Seminar 2 第 1 页研讨指引）：</strong> 求和前先标清每段上的下确界、上确界与宽度（严格区分递增与递减函数端点位置），并从“有限集无最细元”与“上确界未必取到”两方面拆穿第 4 问的概念误区。</p>
      <ol>
        <li><strong>计算 $f(x) = x^2$ 在 $P = \{0, 1/2, 1\}$ 上的上下和：</strong> 两子区间 $[0, 1/2]$ 与 $[1/2, 1]$ 宽度均为 $\Delta x_1 = \Delta x_2 = \frac{1}{2}$，且 $f(x) = x^2$ 在 $[0, 1]$ 上严格递增：
          <ul>
            <li>在 $[0, 1/2]$ 上：$m_1 = f(0) = 0$，$M_1 = f(1/2) = \frac{1}{4}$；</li>
            <li>在 $[1/2, 1]$ 上：$m_2 = f(1/2) = \frac{1}{4}$，$M_2 = f(1) = 1$。</li>
          </ul>
          代入定义 8.2 得
          $$L(f, P) = 0 \cdot \frac{1}{2} + \frac{1}{4}\cdot\frac{1}{2} = \frac{1}{8}, \qquad U(f, P) = \frac{1}{4}\cdot\frac{1}{2} + 1 \cdot \frac{1}{2} = \frac{5}{8}.$$</li>
        <li><strong>等距分割证明 $f(x) = 2 - x$ 在 $[0, 2]$ 上可积：</strong>
          <ul>
            <li><em>构造 $n$ 等分分割并定位确界（注意严格递减！）：</em> 任取 $n \in \mathbb{Z}_+$，令 $P_n = \{x_0, x_1, \dots, x_n\}$，其中 $x_i = \frac{2i}{n}$，宽度 $\Delta x_i = \frac{2}{n}$。由于 $f(x) = 2 - x$ 在 $[0, 2]$ 上严格<em>递减</em>，在 $[x_{i-1}, x_i]$ 上左端点取上确界、右端点取下确界：
            $$M_i = f(x_{i-1}) = 2 - \frac{2(i - 1)}{n}, \qquad m_i = f(x_i) = 2 - \frac{2i}{n}.$$</li>
            <li><em>计算上下和之差：</em> 每段上振幅为 $M_i - m_i = \frac{2}{n}$（分别求和亦可得 $U(f, P_n) = 2 + \frac{2}{n},\ L(f, P_n) = 2 - \frac{2}{n}$），故
            $$U(f, P_n) - L(f, P_n) = \sum_{i=1}^n (M_i - m_i)\Delta x_i = \sum_{i=1}^n \frac{2}{n}\cdot\frac{2}{n} = \frac{4}{n}.$$</li>
            <li><em>调用达布判据证可积（定理 8.5）：</em> 因 $0 \le f(x) \le 2$，$f$ 在 $[0, 2]$ 上有界。任给 $\varepsilon > 0$，由阿基米德性质取正整数 $n \in \mathbb{Z}_+$ 使 $n > \frac{4}{\varepsilon}$，则 $U(f, P_n) - L(f, P_n) = \frac{4}{n} < \varepsilon$。由达布判据知 $f \in \mathcal{R}([0, 2])$（且由 $2 - \frac{2}{n} \le \int_0^2 f \le 2 + \frac{2}{n}$ 夹逼得积分值为 $2$）。</li>
          </ul>
        </li>
        <li><strong>为什么添加分点不会压低下和或抬高上和：</strong> 添有限个点可归纳分解为每次插入一个内点 $z \in (x_{k-1}, x_k)$。将 $[x_{k-1}, x_k]$ 拆成两段后，子集上的下确界不小于原区间下确界（$m_k \le m_k', m_k''$），上确界不大于原区间上确界（$M_k', M_k'' \le M_k$）。乘以正长度 $(z - x_{k-1}) + (x_k - z) = \Delta x_k$ 相加，立知第 $k$ 段下和贡献不减、上和贡献不增，其余各段不变。</li>
        <li><strong>剖析“$\sup_P L(f, P)$ 是最细分割的下和”中的双重错误：</strong>
          <ul>
            <li><strong>错误一 —— 所有分割中根本不存在“最细分割”：</strong> 由定义 8.1，任何分割 $P = \{x_0, \dots, x_n\}$ 都只是<em>有限点集</em>。对任意给定的分割 $P$，取中点 $z = \frac{x_0 + x_1}{2} \notin P$ 并入即可得到严格更细的分割 $P \cup \{z\} \supsetneq P$，故不存在最细分割。</li>
            <li><strong>错误二 —— 上确界 $\sup_P L(f, P)$ 未必能作为最大值 $\max_P L(f, P)$ 被某个分割取到：</strong> 以 $[0, 1]$ 上的 $f(x) = x$ 为例，虽有 $\sup_P L(f, P) = \frac{1}{2}$，但对<em>任意</em>有限分割 $P = \{x_0, \dots, x_n\}$，利用平方差伸缩和 $\sum_{i=1}^n (x_i^2 - x_{i-1}^2) = 1$ 可得
            $$\frac{1}{2} - L(f, P) = \sum_{i=1}^n \frac{x_i^2 - x_{i-1}^2}{2} - \sum_{i=1}^n x_{i-1}(x_i - x_{i-1}) = \frac{1}{2}\sum_{i=1}^n (x_i - x_{i-1})^2 > 0.$$
            可见对一切有限分割恒有严格不等式 $L(f, P) < \frac{1}{2}$，没有任何一个分割能真正取到 $\frac{1}{2}$！ $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Always check monotonicity direction first: for decreasing $f(x) = 2 - x$, $M_i = f(x_{i-1})$ and $m_i = f(x_i)$ swap places! And remember the algebraic gem $\frac{1}{2} - L(x, P) = \frac{1}{2}\sum (\Delta x_i)^2 > 0$ whenever explaining why $\underline{\int_a^b} f$ uses $\sup_P$ rather than $\max_P$.`,
      keyPointZh: String.raw`动笔前必查单调方向：递减函数 $f(x) = 2 - x$ 的上确界在左端点 $x_{i-1}$、下确界在右端点 $x_i$！同时记住恒等式 $\frac{1}{2} - L(x, P) = \frac{1}{2}\sum (\Delta x_i)^2 > 0$，它一句话证明了有限分割永远达不到下积分真值。`
    },
    {
      id: "mfc-lec-8-16",
      sourceEn: "Lecture Notes Exercise 8.16 (Integrability and elementary properties, p. 97 / PDF p. 103 · Week 3 Seminar 2 Slide 4/4)",
      sourceZh: "讲义习题 8.16（可积性判别与积分基本性质，p. 97 / PDF p. 103 · Week 3 Seminar 2 第 4 页综合题）",
      questionEn: String.raw`<ol>
        <li>Use Darboux sums to prove that $1_{\mathbb{Q}}$ is not Riemann integrable on $[0, 1]$.</li>
        <li>Let $f$ be $0$ on $[0, 1]$ except that $f(1/2) = 7$. Use a partition that isolates $1/2$ to prove directly that $f$ is integrable and find its integral.</li>
        <li>Suppose $f \in \mathcal{R}([a, b])$ and $m \le f(x) \le M$. Derive $m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$ (Eq. 8.1) from the order property and the integral of a constant.</li>
        <li>If $f \in \mathcal{R}([1, 1.02])$ and $|f(x)| \le 3$ there, find a guaranteed upper bound for $\left|\int_1^{1.02} f(x)\,dx\right|$.</li>
        <li>Explain why "discontinuous" does not imply "not Riemann integrable", and why "bounded" does not imply "Riemann integrable".</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>利用达布上下和证明狄利克雷函数 $1_{\mathbb{Q}}$ 在 $[0, 1]$ 上不是黎曼可积的。</li>
        <li>设函数 $f$ 在 $[0, 1]$ 上满足 $f(1/2) = 7$，而在其余一切点 $x \neq 1/2$ 处 $f(x) = 0$。构造一个将 $1/2$ 隔离出来的分割，直接证明 $f$ 黎曼可积并求其积分值。</li>
        <li>设 $f \in \mathcal{R}([a, b])$ 且在 $[a, b]$ 上满足 $m \le f(x) \le M$。由积分保序性与常值函数积分公式推导式 (8.1)：$m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$。</li>
        <li>若 $f \in \mathcal{R}([1, 1.02])$ 且在该区间上 $|f(x)| \le 3$，求 $\left|\int_1^{1.02} f(x)\,dx\right|$ 的一个保证成立的显式上界。</li>
        <li>结合实例解释：为什么“不连续”不能推出“不黎曼可积”，以及为什么“有界”不能推出“黎曼可积”。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea (Seminar 2 Slide 4 Guidance):</strong> Contrast dense discontinuities ($1_{\mathbb{Q}}$, where every subinterval has oscillation $1$) against an isolated discontinuity ($f(1/2)=7$, trapped in a tiny window of width $2\delta$), then apply comparison and modulus bounds.</p>
      <ol>
        <li><strong>Non-integrability of $1_{\mathbb{Q}}$ on $[0, 1]$:</strong> First, $0 \le 1_{\mathbb{Q}}(x) \le 1$, so $1_{\mathbb{Q}}$ is bounded. Let $P = \{x_0, x_1, \dots, x_n\}$ be <em>any</em> partition of $[0, 1]$. Every subinterval $[x_{i-1}, x_i]$ has positive length $x_i - x_{i-1} > 0$, so by the density of rationals and irrationals in $\mathbb{R}$, $[x_{i-1}, x_i]$ contains at least one irrational (value $0$) and at least one rational (value $1$). Hence $m_i = 0$ and $M_i = 1$ for every $1 \le i \le n$, giving
        $$L(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 0 \cdot \Delta x_i = 0 \qquad \text{and} \qquad U(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 1 \cdot \Delta x_i = 1 - 0 = 1.$$
        Thus $\underline{\int_0^1} 1_{\mathbb{Q}} = \sup_P L(1_{\mathbb{Q}}, P) = 0 \neq 1 = \inf_P U(1_{\mathbb{Q}}, P) = \overline{\int_0^1} 1_{\mathbb{Q}}$ (and $U - L = 1 \not< \frac{1}{2}$ violates Theorem 8.5 for $\varepsilon = \frac{1}{2}$), so $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$.</li>
        <li><strong>Direct isolating-partition proof for the spike at $1/2$:</strong>
          <ul>
            <li><em>Boundedness &amp; isolating partition:</em> Clearly $0 \le f(x) \le 7$ on $[0, 1]$. Given any $\varepsilon > 0$, choose $\delta \in \left(0,\ \min\left\{\frac{1}{4},\ \frac{\varepsilon}{20}\right\}\right)$, so $0 < \frac{1}{4} < \frac{1}{2} - \delta < \frac{1}{2} + \delta < \frac{3}{4} < 1$, and form the 4-point partition
            $$P_\delta = \left\{0,\ \frac{1}{2} - \delta,\ \frac{1}{2} + \delta,\ 1\right\}.$$</li>
            <li><em>Evaluate $L(f, P_\delta)$ and $U(f, P_\delta)$:</em> On $[0, \frac{1}{2}-\delta]$ and $[\frac{1}{2}+\delta, 1]$, $f \equiv 0$, so $m_1 = M_1 = m_3 = M_3 = 0$. On $[\frac{1}{2}-\delta, \frac{1}{2}+\delta]$ of width $\Delta x_2 = 2\delta$, $f$ takes both $0$ (e.g. at $\frac{1}{2} - \delta$) and $7$ (at $\frac{1}{2}$), so $m_2 = 0$ and $M_2 = 7$. Hence
            $$L(f, P_\delta) = 0 \qquad \text{and} \qquad U(f, P_\delta) = 0 + 7(2\delta) + 0 = 14\delta.$$</li>
            <li><em>Integrability &amp; integral value:</em> Since $U(f, P_\delta) - L(f, P_\delta) = 14\delta < 14 \cdot \frac{\varepsilon}{20} < \varepsilon$, Theorem 8.5 proves $f \in \mathcal{R}([0, 1])$. Moreover, for every $\delta \in (0, 1/4)$, $0 = L(f, P_\delta) \le \int_0^1 f(x)\,dx \le U(f, P_\delta) = 14\delta$; letting $\delta \to 0^+$ yields $\int_0^1 f(x)\,dx = 0$.</li>
          </ul>
        </li>
        <li><strong>Deriving (8.1):</strong> Let $g_1(x) = m$ and $g_2(x) = M$ be constant functions on $[a, b]$. By Example 8.6, $g_1, g_2 \in \mathcal{R}([a, b])$ with $\int_a^b m\,dx = m(b - a)$ and $\int_a^b M\,dx = M(b - a)$. Since $g_1(x) \le f(x) \le g_2(x)$ for every $x \in [a, b]$, applying the Order property (Theorem 8.13(2)) twice gives $m(b - a) = \int_a^b m\,dx \le \int_a^b f(x)\,dx \le \int_a^b M\,dx = M(b - a)$.</li>
        <li><strong>Explicit numerical upper bound on $[1, 1.02]$:</strong> Applying the absolute integral bound (8.4) (or (8.1) with $-3 \le f(x) \le 3$) on $[1, 1.02]$ with $M = 3$ and $b - a = 1.02 - 1 = 0.02 = \frac{1}{50}$ gives
        $$\left|\int_1^{1.02} f(x)\,dx\right| \le 3 \times (1.02 - 1) = 0.06 = \frac{3}{50}.$$</li>
        <li><strong>Two counterexample explanations:</strong>
          <ul>
            <li><strong>"Discontinuous $\nRightarrow$ not Riemann integrable":</strong> The spike function $f$ in (2) is discontinuous at $x = 1/2$ ($\lim_{x\to 1/2} f(x) = 0 \neq 7 = f(1/2)$), yet $f \in \mathcal{R}([0, 1])$ (likewise $\operatorname{sgn}(x)$ on $[-1, 1]$ has a jump discontinuity at $0$ yet is integrable). A finite number of discontinuities can be enclosed in subintervals of arbitrarily small total width.</li>
            <li><strong>"Bounded $\nRightarrow$ Riemann integrable":</strong> The Dirichlet function $1_{\mathbb{Q}}$ in (1) satisfies $0 \le 1_{\mathbb{Q}}(x) \le 1$ for all $x \in [0, 1]$ (hence bounded), yet $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$ because its discontinuities are dense across every subinterval, keeping $U(1_{\mathbb{Q}}, P) - L(1_{\mathbb{Q}}, P) = 1 > 0$ for all partitions. $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键（对齐 Seminar 2 第 4 页研讨指引）：</strong> 将“处处稠密跳变”（$1_{\mathbb{Q}}$ 每段振幅恒为 $1$）与“孤立单点跳变”（用宽 $2\delta$ 的窄窗将 $1/2$ 单独关起来使误差 $14\delta \to 0$）正面对比，再调用保序性与绝对值估计式。</p>
      <ol>
        <li><strong>证明 $1_{\mathbb{Q}}$ 在 $[0, 1]$ 上不可积：</strong> 首先 $0 \le 1_{\mathbb{Q}}(x) \le 1$，故 $1_{\mathbb{Q}}$ 有界。任取 $[0, 1]$ 的一个分割 $P = \{x_0, x_1, \dots, x_n\}$。因每个子区间 $[x_{i-1}, x_i]$ 长度 $x_i - x_{i-1} > 0$，由有理数与无理数在 $\mathbb{R}$ 中的稠密性，每段内均既含无理数（取值 $0$）又含有理数（取值 $1$），故对一切 $1 \le i \le n$ 有 $m_i = 0,\ M_i = 1$。求和得
        $$L(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 0 \cdot \Delta x_i = 0, \qquad U(1_{\mathbb{Q}}, P) = \sum_{i=1}^n 1 \cdot \Delta x_i = 1 - 0 = 1.$$
        于是 $\underline{\int_0^1} 1_{\mathbb{Q}} = 0 \neq 1 = \overline{\int_0^1} 1_{\mathbb{Q}}$（或取 $\varepsilon = \frac{1}{2}$，一切分割均满足 $U - L = 1 \ge \frac{1}{2}$，违背定理 8.5），故 $1_{\mathbb{Q}} \notin \mathcal{R}([0, 1])$。</li>
        <li><strong>用隔离分割直接证明单点脉冲 $f(1/2) = 7$ 可积并求值：</strong>
          <ul>
            <li><em>检验有界并构造四点隔离分割：</em> 在 $[0, 1]$ 上 $0 \le f(x) \le 7$，故有界。任给 $\varepsilon > 0$，取正数 $\delta \in \left(0,\ \min\left\{\frac{1}{4},\ \frac{\varepsilon}{20}\right\}\right)$，则 $0 < \frac{1}{2} - \delta < \frac{1}{2} + \delta < 1$ 严格递增，构造分割
            $$P_\delta = \left\{0,\ \frac{1}{2} - \delta,\ \frac{1}{2} + \delta,\ 1\right\}.$$</li>
            <li><em>逐段计算上下和：</em> 在左右两段 $[0, \frac{1}{2}-\delta]$ 与 $[\frac{1}{2}+\delta, 1]$ 上 $f \equiv 0$，故 $m_1 = M_1 = m_3 = M_3 = 0$；在中间隔离段 $[\frac{1}{2}-\delta, \frac{1}{2}+\delta]$（宽 $\Delta x_2 = 2\delta$）上，既含端点 $\frac{1}{2}-\delta$（取值 $0$）又含中点 $\frac{1}{2}$（取值 $7$），故 $m_2 = 0,\ M_2 = 7$。因此
            $$L(f, P_\delta) = 0, \qquad U(f, P_\delta) = 0 + 7(2\delta) + 0 = 14\delta.$$</li>
            <li><em>证可积并求积分值：</em> 因 $U(f, P_\delta) - L(f, P_\delta) = 14\delta < \frac{14}{20}\varepsilon < \varepsilon$，由达布判据知 $f \in \mathcal{R}([0, 1])$。又对任意 $\delta \in (0, 1/4)$ 有 $0 = L(f, P_\delta) \le \int_0^1 f(x)\,dx \le U(f, P_\delta) = 14\delta$，令 $\delta \to 0^+$ 即得 $\int_0^1 f(x)\,dx = 0$。</li>
          </ul>
        </li>
        <li><strong>推导上下界估计式 (8.1)：</strong> 在 $[a, b]$ 上令常值函数 $g_1(x) = m$ 与 $g_2(x) = M$。由例 8.6 知 $g_1, g_2 \in \mathcal{R}([a, b])$ 且积分分别为 $m(b - a)$ 与 $M(b - a)$。因在 $[a, b]$ 上处处有 $g_1(x) \le f(x) \le g_2(x)$，对左右两个不等号分别应用定理 8.13(2) 保序性，即得 $m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$。</li>
        <li><strong>区间 $[1, 1.02]$ 上的积分绝对值上界：</strong> 在 $[1, 1.02]$ 上由 $|f(x)| \le 3$ 及区间长度 $1.02 - 1 = 0.02 = \frac{1}{50}$，直接套用绝对值估计式 (8.4)（或对 $-3 \le f(x) \le 3$ 套用 (8.1)）得
        $$\left|\int_1^{1.02} f(x)\,dx\right| \le 3 \times (1.02 - 1) = 0.06 = \frac{3}{50}.$$</li>
        <li><strong>两组核心概念反例说明：</strong>
          <ul>
            <li><strong>为什么“不连续 $\nRightarrow$ 不可积”：</strong> 第 2 问的单点脉冲函数在 $x = 1/2$ 处不连续（$\lim_{x\to 1/2} f(x) = 0 \neq 7$），但它黎曼可积且积分为 $0$（同理 $[-1, 1]$ 上的跳跃函数 $\operatorname{sgn}(x)$ 亦黎曼可积），因为有限个间断点可被总长度任意小的子区间完全隔离。</li>
            <li><strong>为什么“有界 $\nRightarrow$ 可积”：</strong> 第 1 问的狄利克雷函数 $1_{\mathbb{Q}}$ 在 $[0, 1]$ 上满足 $0 \le 1_{\mathbb{Q}}(x) \le 1$ 显然有界，但由于有理数与无理数处处稠密，任何子区间上的振幅恒为 $1$，上下和之差恒等于 $1$，故不可积。 $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`When building an explicit isolating partition $P_\delta = \{0, c - \delta, c + \delta, 1\}$ around an interior point $c \in (0, 1)$, always enforce $\delta < \min\{c, 1 - c\}$ (here $\delta < \frac{1}{4} < \frac{1}{2}$) so the partition points stay strictly ordered inside $(0, 1)$ even when $\varepsilon$ is large!`,
      keyPointZh: String.raw`手工构造包围内点 $c \in (0, 1)$ 的隔离分割 $P_\delta = \{0, c - \delta, c + \delta, 1\}$ 时，务必加上几何边界限制 $\delta < \min\{c, 1 - c\}$（本题取 $\delta < \frac{1}{4}$），防止当 $\varepsilon$ 很大时 $c \pm \delta$ 越出区间端点 $[0, 1]$！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Concrete & Uniform-Partition Darboux Sum Calculations",
      titleZh: "题型一：具体小分割手算与等距分割 Pₙ 求和求极限",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2018–19 Q5(a), 2019–20 Q5(a), 2020–21 Q3a(1), 2021–22 Q3(a), and 2023–24 Q4(a)</strong>. Before plugging in subinterval endpoints, check monotonicity on $[x_{i-1}, x_i]$: if $f$ is increasing ($x, x^k$ on $[0, a]$, $e^{2x}$), $m_i = f(x_{i-1})$ and $M_i = f(x_i)$; if $f$ is decreasing ($2 - x$), they swap; if $f$ has an interior turning point (e.g. $x^2 - 1$ across $0$), evaluate at the interior extremum as well! On uniform partitions $P_n$, simplify power sums completely and squeeze $L(f, P_n) \le \int_a^b f(x)\,dx \le U(f, P_n)$.`,
      descZh: String.raw`高频出现在 <strong>18–19 Q5(a)、19–20 Q5(a)、20–21 Q3a(1)、21–22 Q3(a)、23–24 Q4(a)</strong>。动笔前务必先核查子区间上的单调性：递增函数（$[0, a]$ 上的 $x, x^k, e^{2x}$）左端点取 $m_i$、右端点取 $M_i$；递减函数（$2 - x$）左右互换；非单调函数（如跨过驻点 $0$ 的 $x^2 - 1$）必须一并比较内部驻点取值！对等距分割 $P_n$，须将求和化为闭式后再用 $L(f, P_n) \le \int_a^b f(x)\,dx \le U(f, P_n)$ 夹逼。`
    },
    {
      titleEn: "Pattern 2: Geometric Partitions Pₙ = {1, q, …, qⁿ} for Power Integrals from Definition",
      titleZh: "题型二：等比分割 Pₙ = {1, q, …, qⁿ} 按定义求幂函数定积分",
      freq: "★★★★★",
      descEn: String.raw`Featured in <strong>2022–23 Q3(a) [13 marks]</strong> and <strong>2024–25 Q4(e) [10 marks]</strong> for $f(x) = x^4$ on $[1, 2]$ with $q = 2^{1/n}$. On $[q^{i-1}, q^i]$, the width $\Delta x_i = q^{i-1}(q - 1)$ combines with $m_i = q^{4(i-1)}$ into a geometric progression $(q - 1)\sum_{i=1}^n (q^5)^{i-1} = \frac{(q - 1)(q^{5n} - 1)}{q^5 - 1}$. Using $q^{5n} = 2^5 = 32$ and factoring $q^5 - 1 = (q - 1)(1 + q + q^2 + q^3 + q^4)$ cancels $(q - 1)$ cleanly before taking $q = 2^{1/n} \to 1$!`,
      descZh: String.raw`<strong>2022–23 真题 Q3(a) [13 分]</strong> 与 <strong>2024–25 真题 Q4(e) [10 分]</strong> 两次重考的压轴母题（$f(x) = x^4,\ x \in [1, 2],\ q = 2^{1/n}$）。在等比子区间 $[q^{i-1}, q^i]$ 上，宽度 $\Delta x_i = q^{i-1}(q - 1)$ 与 $m_i = q^{4(i-1)}$ 相乘恰好构成公比为 $q^5$ 的有限等比级数；代入 $q^{5n} = 32$ 并利用因式分解 $q^5 - 1 = (q - 1)(1 + q + q^2 + q^3 + q^4)$ 约去零因子 $(q - 1)$，无需四次幂求和公式、也无需洛必达法则即可直接令 $q \to 1$ 得 $\frac{31}{5}$！`
    },
    {
      titleEn: "Pattern 3: Monotone Telescoping Proofs, Point Isolation & Oscillation Tail Bounds",
      titleZh: "题型三：单调函数伸缩求和证明、单点窄窗隔离与大振幅子区间总宽控制",
      freq: "★★★☆☆",
      descEn: String.raw`Covers three core theoretical proof templates: (1) <strong>2021–22 Q6(a) [7 marks]</strong>: for non-decreasing $f$ on uniform $P_n$, $\sum_{i=1}^n (f(x_i) - f(x_{i-1}))\frac{b-a}{n} = \frac{(b-a)(f(b)-f(a))}{n} < \varepsilon$; (2) <strong>Proposition 8.14 / Ex. 8.16(2)</strong>: enclose a modified point in total width $\ell < \frac{\varepsilon}{2K}$ so $U(h, P) - L(h, P) \le 2K\ell < \varepsilon$; (3) <strong>2022–23 Q6(b) [5 marks]</strong>: choose $P$ with $\sum_{i=1}^n \omega_i \Delta x_i < \varepsilon\delta$, then $\varepsilon \sum_{\omega_i > \varepsilon} \Delta x_i \le \sum_{i=1}^n \omega_i \Delta x_i < \varepsilon\delta \implies \sum_{\omega_i > \varepsilon} \Delta x_i < \delta$.`,
      descZh: String.raw`涵盖三大分析证明母题：① <strong>2021–22 真题 Q6(a) [7 分]</strong>：单调递增函数在等距分割下振幅和首尾相消为 $\frac{(b-a)(f(b)-f(a))}{n} < \varepsilon$；② <strong>命题 8.14 / 习题 8.16(2)</strong>：用总宽 $\ell < \frac{\varepsilon}{2K}$ 的窄子区间包住单点脉冲，使 $U - L \le 2K\ell < \varepsilon$；③ <strong>2022–23 真题 Q6(b) [5 分]</strong>：先对乘积精度 $\varepsilon\delta > 0$ 调用达布判据取分割 $P$，再保留 $\omega_i > \varepsilon$ 的非负子项得 $\varepsilon \sum_{\omega_i > \varepsilon} \Delta x_i < \varepsilon\delta$，同除以 $\varepsilon$ 一步导出。`
    },
    {
      titleEn: "Pattern 4: Scaled Dirichlet Counterexamples & Examiner Feedback Zero-Mark Red Lines",
      titleZh: "题型四：狄利克雷型反例构造与考官 Feedback 零分红线",
      freq: "★★★★☆",
      descEn: String.raw`Keep two Dirichlet constructions ready: (1) $f(x) = \frac{K}{b-a}\,1_{\mathbb{Q}}(x)$ gives $U(f, P) - L(f, P) = K$ on $[a, b]$ (<strong>2019–20 Q5(b)</strong> with $K = 1$; <strong>2020–21 Q3a(2)</strong> with $K = 2020$); (2) $f(x) = 2\cdot 1_{\mathbb{Q}}(x) - 1$ satisfies $|f| \equiv 1 \in \mathcal{R}([0, 1])$ while $f \notin \mathcal{R}([0, 1])$ (<strong>2023–24 Q4(b)</strong>). Never write $\max/\min$ in Definition 8.2 (<strong>2021–22 Q3 Feedback</strong>), and never substitute antiderivatives when asked to evaluate from Definition 8.4 (<strong>2018–19, 2022–23, 2023–24, 2024–25 Feedback</strong>).`,
      descZh: String.raw`熟记两大狄利克雷构造：① 缩放型 $f(x) = \frac{K}{b-a}\,1_{\mathbb{Q}}(x)$ 在 $[a, b]$ 上恒满足 $U(f, P) - L(f, P) = K$（直接解答 <strong>19–20 Q5(b)</strong> 的 $K=1$ 与 <strong>20–21 Q3a(2)</strong> 的 $K=2020$）；② 正负翻转型 $f(x) = 2\cdot 1_{\mathbb{Q}}(x) - 1$ 满足 $|f| \equiv 1$ 可积而 $f$ 不可积（<strong>23–24 Q4(b)</strong>）。同时严守两条考官红线：定义 8.2 必写 $\sup/\inf$ 而非 $\max/\min$；要求按定义求积分时严禁套原函数！`
    }
  ],
  practiceQuestions: [
    {
      id: "mfc-ch8-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "2021–22 Exam Q3(a) [8 marks] · Sec. 8.1 Darboux Definitions & e^{2x} Sums",
      sourceTagZh: "2021–22 真题 Q3(a) [8 分] · 8.1 节达布上下和定义默写与 e^{2x} 手算",
      questionEn: String.raw`<p>Consider the uniform partition $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, \frac{n-1}{n}, 1\right\}$ of $[0, 1]$ into $n$ equal subintervals with $n \in \mathbb{Z}_+$, and let $f : [0, 1] \to \mathbb{R}$ be a bounded function <em>(boundedness supplied so $\inf/\sup$ are finite in $\mathbb{R}$)</em>.</p>
      <ol>
        <li><strong>[4 marks]</strong> State the definitions of the lower Darboux sum $L(f, P_n)$ and the upper Darboux sum $U(f, P_n)$ <em>(written $L(P_n, f)$ and $U(P_n, f)$ on the original paper)</em>.</li>
        <li><strong>[4 marks]</strong> Given $f(x) = e^{2x}$, find $L(f, P_2)$ and $U(f, P_3)$ with full details of your computation.</li>
      </ol>`,
      questionZh: String.raw`<p>考察闭区间 $[0, 1]$ 的 $n$ 等分分割 $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, \frac{n-1}{n}, 1\right\}$（$n \in \mathbb{Z}_+$），设 $f : [0, 1] \to \mathbb{R}$ 为有界函数<em>（补充有界性前提以保证子区间上下确界有限）</em>。</p>
      <ol>
        <li><strong>[4 分]</strong> 准确叙述达布下和 $L(f, P_n)$ 与达布上和 $U(f, P_n)$ 的定义<em>（原卷记作 $L(P_n, f)$ 与 $U(P_n, f)$）</em>。</li>
        <li><strong>[4 分]</strong> 设 $f(x) = e^{2x}$，写出完整计算步骤求 $L(f, P_2)$ 与 $U(f, P_3)$。</li>
      </ol>`,
      hintEn: String.raw`In (1), define $m_i$ and $M_i$ on $[\frac{i-1}{n}, \frac{i}{n}]$ using $\inf$ and $\sup$ (never $\min$ and $\max$!). In (2), use the strict increasing monotonicity of $e^{2x}$ on $[0, 1]$ to locate $m_i$ and $M_i$ at subinterval endpoints.`,
      hintZh: String.raw`第 (1) 问必须用闭子区间 $[\frac{i-1}{n}, \frac{i}{n}]$ 上的 $\inf$ 与 $\sup$（切忌写成 $\min/\max$）！第 (2) 问先说明 $e^{2x}$ 在 $[0, 1]$ 上严格递增，再由左右端点取值求和。`,
      answerShortEn: String.raw`(1) $L(f, P_n) = \frac{1}{n}\sum_{i=1}^n m_i$, $U(f, P_n) = \frac{1}{n}\sum_{i=1}^n M_i$ with $m_i = \inf_{[(i-1)/n, i/n]} f$, $M_i = \sup_{[(i-1)/n, i/n]} f$; (2) $L(f, P_2) = \frac{1 + e}{2}$, $U(f, P_3) = \frac{e^{2/3} + e^{4/3} + e^2}{3}$.`,
      answerShortZh: String.raw`(1) $L(f, P_n) = \frac{1}{n}\sum_{i=1}^n m_i$，$U(f, P_n) = \frac{1}{n}\sum_{i=1}^n M_i$（其中 $m_i = \inf_{[(i-1)/n, i/n]} f,\ M_i = \sup_{[(i-1)/n, i/n]} f$）；(2) $L(f, P_2) = \frac{1 + e}{2}$，$U(f, P_3) = \frac{e^{2/3} + e^{4/3} + e^2}{3}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> State Definition 8.2 using $\inf$ and $\sup$ on each closed subinterval $[x_{i-1}, x_i]$, then exploit the strict increasing monotonicity of $x \mapsto e^{2x}$ to evaluate $m_i$ at left endpoints and $M_i$ at right endpoints.</p>
      <ol>
        <li><strong>Definitions (4 marks):</strong> Write $x_i = \frac{i}{n}$ ($0 \le i \le n$) so each subinterval $[x_{i-1}, x_i] = \left[\frac{i-1}{n}, \frac{i}{n}\right]$ has width $\Delta x_i = x_i - x_{i-1} = \frac{1}{n}$. Since $f$ is bounded on $[0, 1]$, define
        $$m_i = \inf_{x \in [x_{i-1}, x_i]} f(x), \qquad M_i = \sup_{x \in [x_{i-1}, x_i]} f(x) \qquad (1 \le i \le n).$$
        Then the lower and upper Darboux sums are
        $$L(f, P_n) = \sum_{i=1}^n m_i \Delta x_i = \frac{1}{n}\sum_{i=1}^n m_i, \qquad U(f, P_n) = \sum_{i=1}^n M_i \Delta x_i = \frac{1}{n}\sum_{i=1}^n M_i.$$</li>
        <li><strong>Evaluating $L(f, P_2)$ and $U(f, P_3)$ (4 marks):</strong> Since $f'(x) = 2e^{2x} > 0$, $f(x) = e^{2x}$ is strictly increasing on $[0, 1]$, so on $[x_{i-1}, x_i]$ we have $m_i = f(x_{i-1})$ and $M_i = f(x_i)$.
          <ul>
            <li>For $P_2 = \{0, \frac{1}{2}, 1\}$ ($\Delta x_i = \frac{1}{2}$): $m_1 = f(0) = e^0 = 1$ and $m_2 = f(1/2) = e^1 = e$, giving
            $$L(f, P_2) = \frac{1}{2}(1 + e).$$</li>
            <li>For $P_3 = \{0, \frac{1}{3}, \frac{2}{3}, 1\}$ ($\Delta x_i = \frac{1}{3}$): $M_1 = f(1/3) = e^{2/3}$, $M_2 = f(2/3) = e^{4/3}$, and $M_3 = f(1) = e^2$, giving
            $$U(f, P_3) = \frac{1}{3}\bigl(e^{2/3} + e^{4/3} + e^2\bigr).$$</li>
          </ul>
        </li>
      </ol>
      <p><em><strong>Examiner Feedback &amp; Takeaway:</strong> 2021–22 Official Feedback specifically noted: "Some students used max and min in the definition of Darboux sums ($M_i$ and $m_i$), which should be sup and inf." Always write $\inf/\sup$ in the general definition before specialising to $f(x_{i-1}), f(x_i)$ via monotonicity!</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (1) 问一般定义必须用闭子区间上的下确界 $\inf$ 与上确界 $\sup$ 表述；第 (2) 问先点明 $e^{2x}$ 严格递增，再把左端点代入 $m_i$、右端点代入 $M_i$。</p>
      <ol>
        <li><strong>严格定义（4 分）：</strong> 记分点 $x_i = \frac{i}{n}\ (0 \le i \le n)$，每段 $[x_{i-1}, x_i] = \left[\frac{i-1}{n}, \frac{i}{n}\right]$ 宽度为 $\Delta x_i = x_i - x_{i-1} = \frac{1}{n}$。因 $f$ 在 $[0, 1]$ 上有界，令
        $$m_i = \inf_{x \in [x_{i-1}, x_i]} f(x), \qquad M_i = \sup_{x \in [x_{i-1}, x_i]} f(x) \qquad (1 \le i \le n),$$
        则达布下和与达布上和定义为
        $$L(f, P_n) = \sum_{i=1}^n m_i \Delta x_i = \frac{1}{n}\sum_{i=1}^n m_i, \qquad U(f, P_n) = \sum_{i=1}^n M_i \Delta x_i = \frac{1}{n}\sum_{i=1}^n M_i.$$</li>
        <li><strong>计算具体上下和（4 分）：</strong> 因 $f'(x) = 2e^{2x} > 0$，$f(x) = e^{2x}$ 在 $[0, 1]$ 上严格递增，故在 $[x_{i-1}, x_i]$ 上有 $m_i = f(x_{i-1})$ 且 $M_i = f(x_i)$：
          <ul>
            <li>对二等分 $P_2 = \{0, \frac{1}{2}, 1\}$（步长 $\frac{1}{2}$）：$m_1 = f(0) = 1$，$m_2 = f(1/2) = e$，故
            $$L(f, P_2) = \frac{1}{2}(1 + e).$$</li>
            <li>对三等分 $P_3 = \{0, \frac{1}{3}, \frac{2}{3}, 1\}$（步长 $\frac{1}{3}$）：$M_1 = f(1/3) = e^{2/3}$，$M_2 = f(2/3) = e^{4/3}$，$M_3 = f(1) = e^2$，故
            $$U(f, P_3) = \frac{1}{3}\bigl(e^{2/3} + e^{4/3} + e^2\bigr).$$</li>
          </ul>
        </li>
      </ol>
      <p><em><strong>考官 Feedback 警示：</strong> 2021–22 官方评卷反馈专门点名：“部分学生在达布和定义中将 $M_i, m_i$ 写成了 $\max$ 和 $\min$，正确写法应为 $\sup$ 和 $\inf$。”切记一般定义写确界，算具体单调函数时再转化为端点函数值。</em></p>`
    },
    {
      id: "mfc-ch8-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted Practice · Sec. 8.1 Non-Monotone Parabola & Signed Accumulation",
      sourceTagZh: "强化改编题 · 8.1 节非单调二次函数内部驻点确界与有向累积",
      questionEn: String.raw`<p>Let $f(x) = x^2 - 1$ on $[-1, 2]$, and consider the partition $P = \left\{-1,\ \frac{1}{2},\ 2\right\}$.</p>
      <ol>
        <li>Find $m_1, M_1$ on $\left[-1, \frac{1}{2}\right]$ and $m_2, M_2$ on $\left[\frac{1}{2}, 2\right]$, explaining why $m_1 \neq \min\left\{f(-1), f\left(\frac{1}{2}\right)\right\}$.</li>
        <li>Calculate $L(f, P)$ and $U(f, P)$, and explain why $L(f, P) < 0$ is consistent with Definition 8.2.</li>
      </ol>`,
      questionZh: String.raw`<p>设函数 $f(x) = x^2 - 1$ 定义在闭区间 $[-1, 2]$ 上，取分割 $P = \left\{-1,\ \frac{1}{2},\ 2\right\}$。</p>
      <ol>
        <li>分别求出子区间 $\left[-1, \frac{1}{2}\right]$ 上的 $m_1, M_1$ 与 $\left[\frac{1}{2}, 2\right]$ 上的 $m_2, M_2$，并说明为什么 $m_1 \neq \min\left\{f(-1), f\left(\frac{1}{2}\right)\right\}$。</li>
        <li>计算 $L(f, P)$ 与 $U(f, P)$，并从几何上解释为什么出现负值 $L(f, P) < 0$ 完全符合定义 8.2。</li>
      </ol>`,
      hintEn: String.raw`Check whether the vertex $x = 0$ of $x^2 - 1$ lies inside the first subinterval $[-1, \frac{1}{2}]$ before comparing endpoint values!`,
      hintZh: String.raw`求第一段 $[-1, \frac{1}{2}]$ 的下确界时，先检查抛物线顶点（驻点 $x = 0$）是否落在该子区间内部！`,
      answerShortEn: String.raw`$m_1 = -1,\ M_1 = 0,\ m_2 = -\frac{3}{4},\ M_2 = 3$; $L(f, P) = -\frac{21}{8}$, $U(f, P) = \frac{9}{2}$.`,
      answerShortZh: String.raw`$m_1 = -1,\ M_1 = 0,\ m_2 = -\frac{3}{4},\ M_2 = 3$；$L(f, P) = -\frac{21}{8}$，$U(f, P) = \frac{9}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> On a subinterval where a continuous function is not monotone, check interior stationary points alongside both endpoints to determine $m_i$ and $M_i$.</p>
      <ol>
        <li><strong>Subinterval bounds:</strong> Both subintervals $[-1, \frac{1}{2}]$ and $[\frac{1}{2}, 2]$ have width $\Delta x_1 = \frac{1}{2} - (-1) = \frac{3}{2}$ and $\Delta x_2 = 2 - \frac{1}{2} = \frac{3}{2}$.
          <ul>
            <li>On $[-1, \frac{1}{2}]$: $f(x) = x^2 - 1$ decreases on $[-1, 0]$ and increases on $[0, \frac{1}{2}]$, attaining its minimum at the interior vertex $x = 0 \in [-1, \frac{1}{2}]$ where $f(0) = -1$, while $f(-1) = 0$ and $f(\frac{1}{2}) = -\frac{3}{4}$. Hence $m_1 = -1$ (strictly smaller than $\min\{0, -\frac{3}{4}\} = -\frac{3}{4}$!) and $M_1 = 0$.</li>
            <li>On $[\frac{1}{2}, 2]$: since $x \ge \frac{1}{2} > 0$, $f$ is strictly increasing, so $m_2 = f(\frac{1}{2}) = -\frac{3}{4}$ and $M_2 = f(2) = 3$.</li>
          </ul>
        </li>
        <li><strong>Darboux sums &amp; signed accumulation:</strong> Substituting into Definition 8.2 gives
        $$L(f, P) = (-1)\cdot\frac{3}{2} + \left(-\frac{3}{4}\right)\cdot\frac{3}{2} = -\frac{3}{2} - \frac{9}{8} = -\frac{21}{8}, \qquad U(f, P) = 0\cdot\frac{3}{2} + 3\cdot\frac{3}{2} = \frac{9}{2}.$$
        Because $f(x) < 0$ on $(-1, 1)$, both floor rectangles lie below the $x$-axis ($m_1, m_2 < 0$); Darboux sums measure <em>signed accumulation</em> rather than unsigned area, so $L(f, P) < 0$ is completely natural (indeed, the exact integral on $[-1, 2]$ is $0 \in [-\frac{21}{8}, \frac{9}{2}]$).</li>
      </ol>
      <p><em><strong>Method Takeaway:</strong> Never plug in $f(x_{i-1})$ and $f(x_i)$ blindly—always verify monotonicity on $[x_{i-1}, x_i]$ first!</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 当被积函数在某个闭子区间上不单调时，必须同时比较内部驻点与两个端点的函数值来确定真正的 $m_i$ 与 $M_i$。</p>
      <ol>
        <li><strong>逐段求上下确界：</strong> 两子区间长度均为 $\Delta x_1 = \frac{1}{2} - (-1) = \frac{3}{2}$ 与 $\Delta x_2 = 2 - \frac{1}{2} = \frac{3}{2}$。
          <ul>
            <li>在 $[-1, \frac{1}{2}]$ 上：$f(x) = x^2 - 1$ 在 $[-1, 0]$ 递减、在 $[0, \frac{1}{2}]$ 递增，内部驻点 $x = 0 \in [-1, \frac{1}{2}]$ 给出 $f(0) = -1$，而两端点值为 $f(-1) = 0,\ f(\frac{1}{2}) = -\frac{3}{4}$。故 $m_1 = -1$（若只看端点会错算成 $-\frac{3}{4}$！），$M_1 = 0$。</li>
            <li>在 $[\frac{1}{2}, 2]$ 上：因 $x > 0$，$f$ 严格递增，故 $m_2 = f(\frac{1}{2}) = -\frac{3}{4}$，$M_2 = f(2) = 3$。</li>
          </ul>
        </li>
        <li><strong>达布上下和与有向累积解释：</strong> 代入定义 8.2 得
        $$L(f, P) = (-1)\times\frac{3}{2} + \left(-\frac{3}{4}\right)\times\frac{3}{2} = -\frac{21}{8}, \qquad U(f, P) = 0\times\frac{3}{2} + 3\times\frac{3}{2} = \frac{9}{2}.$$
        由于 $f(x)$ 在 $(-1, 1)$ 上位于 $x$ 轴下方，两段地板高度 $m_1, m_2$ 均为负；达布和度量的是带正负号的<em>有向累积</em>而非几何面积，故 $L(f, P) < 0$ 完全合理（事实上精确积分恰为 $0 \in [-\frac{21}{8}, \frac{9}{2}]$）。</li>
      </ol>
      <p><em><strong>方法总结：</strong> 算具体分割达布和时，切忌不看单调性直接代端点，跨驻点的子区间必须把内部极值算进去！</em></p>`
    },
    {
      id: "mfc-ch8-q3",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Adapted Practice · Sec. 8.2 Point Modification, Bounds (8.1) & Orientation (8.3)",
      sourceTagZh: "强化改编题 · 8.2 节单点修改不变性、上下界估计与反转上下限综合辨析",
      questionEn: String.raw`<p>Suppose $f \in \mathcal{R}([1, 4])$ satisfies $-2 \le f(x) \le 5$ for all $x \in [1, 4]$. Define $g : [1, 4] \to \mathbb{R}$ by $g(x) = f(x)$ for $x \neq 2$ and $g(2) = 1000$. Which statement MUST be true?</p>
      <ul>
        <li><strong>(A)</strong> $g \in \mathcal{R}([1, 4])$ and $-15 \le \int_4^1 g(x)\,dx \le 6$.</li>
        <li><strong>(B)</strong> $g \in \mathcal{R}([1, 4])$ and $-6 \le \int_4^1 g(x)\,dx \le 15$.</li>
        <li><strong>(C)</strong> $g \in \mathcal{R}([1, 4])$, and the sharpest guaranteed upper bound on $\int_1^4 g(x)\,dx$ from the given information is $3000$ because $\sup_{[1,4]} g = 1000$.</li>
        <li><strong>(D)</strong> $g \notin \mathcal{R}([1, 4])$ because $g$ has a discontinuity of jump size at least $995$ at $x = 2$.</li>
      </ul>`,
      questionZh: String.raw`<p>设 $f \in \mathcal{R}([1, 4])$ 且对一切 $x \in [1, 4]$ 满足 $-2 \le f(x) \le 5$。定义 $g : [1, 4] \to \mathbb{R}$ 为：当 $x \neq 2$ 时 $g(x) = f(x)$，且 $g(2) = 1000$。下列哪一项必定成立？</p>
      <ul>
        <li><strong>(A)</strong> $g \in \mathcal{R}([1, 4])$，且 $-15 \le \int_4^1 g(x)\,dx \le 6$。</li>
        <li><strong>(B)</strong> $g \in \mathcal{R}([1, 4])$，且 $-6 \le \int_4^1 g(x)\,dx \le 15$。</li>
        <li><strong>(C)</strong> $g \in \mathcal{R}([1, 4])$，但由于 $\sup_{[1,4]} g = 1000$，由题设只能保证 $\int_1^4 g(x)\,dx \le 3000$。</li>
        <li><strong>(D)</strong> 因 $g$ 在 $x = 2$ 处产生了至少 $995$ 的单点跳变，故 $g \notin \mathcal{R}([1, 4])$。</li>
      </ul>`,
      hintEn: String.raw`Apply Proposition 8.14 first to replace $\int_1^4 g$ by $\int_1^4 f$, bound $\int_1^4 f$ using (8.1), and check the orientation of the limits in $\int_4^1 g(x)\,dx$!`,
      hintZh: String.raw`先用命题 8.14 将 $\int_1^4 g$ 还原为 $\int_1^4 f$ 并套用式 (8.1)，最后看清选项中积分上下限是 $\int_4^1$！`,
      answerShortEn: String.raw`(A)`,
      answerShortZh: String.raw`(A)`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine Proposition 8.14 ($\int_1^4 g = \int_1^4 f$) with comparison bound (8.1) on $f$, then apply the orientation sign flip (8.3) for $\int_4^1$.</p>
      <p><strong>Correct choice: (A).</strong></p>
      <ol>
        <li>Since $g$ is bounded on $[1, 4]$ ($-2 \le g(x) \le 1000$) and agrees with $f \in \mathcal{R}([1, 4])$ at every $x \neq 2$, Proposition 8.14 guarantees $g \in \mathcal{R}([1, 4])$ and $\int_1^4 g(x)\,dx = \int_1^4 f(x)\,dx$ (eliminating <strong>(D)</strong> and showing <strong>(C)</strong> overlooks Proposition 8.14).</li>
        <li>Applying (8.1) to $-2 \le f(x) \le 5$ on $[1, 4]$ (width $4 - 1 = 3$) gives $-2(3) \le \int_1^4 f(x)\,dx \le 5(3)$, i.e. $-6 \le \int_1^4 g(x)\,dx \le 15$.</li>
        <li>By orientation convention (8.3), $\int_4^1 g(x)\,dx = -\int_1^4 g(x)\,dx$; multiplying $-6 \le \int_1^4 g \le 15$ by $-1$ reverses the inequalities to $-15 \le \int_4^1 g(x)\,dx \le 6$ (confirming <strong>(A)</strong> and eliminating <strong>(B)</strong>).</li>
      </ol>
      <p><em><strong>Method Takeaway:</strong> Strip finite point spikes via Proposition 8.14 before applying (8.1)—that yields dramatically tighter bounds than bounding $\sup g$ directly—and always check whether the lower limit exceeds the upper limit!</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先用命题 8.14 抹去单点脉冲 $g(2) = 1000$ 的影响，再对原函数 $f$ 套用 (8.1)，最后对反转上下限 $\int_4^1$ 乘以 $-1$ 变号。</p>
      <p><strong>正确选项：(A)。</strong></p>
      <ol>
        <li>函数 $g$ 在 $[1, 4]$ 上有界且仅在单点 $x = 2$ 异于 $f \in \mathcal{R}([1, 4])$，由命题 8.14 知 $g \in \mathcal{R}([1, 4])$ 且 $\int_1^4 g(x)\,dx = \int_1^4 f(x)\,dx$（排除 <strong>(D)</strong>，且说明 <strong>(C)</strong> 忽略了单点修改不改变积分值）。</li>
        <li>对 $[1, 4]$（区间长度 $4 - 1 = 3$）上的 $-2 \le f(x) \le 5$ 套用式 (8.1)，得 $-6 \le \int_1^4 f(x)\,dx = \int_1^4 g(x)\,dx \le 15$。</li>
        <li>由定向约定 (8.3)，$\int_4^1 g(x)\,dx = -\int_1^4 g(x)\,dx$，不等式同乘 $-1$ 方向反转，得 $-15 \le \int_4^1 g(x)\,dx \le 6$（故 <strong>(A)</strong> 正确、<strong>(B)</strong> 未反转不等号错误）。</li>
      </ol>
      <p><em><strong>方法总结：</strong> 遇到带有限个孤立峰值点的函数做积分估计时，先用命题 8.14 删去峰值再套 (8.1) 能得到紧得多的界；同时务必看清上下限大小顺序！</em></p>`
    },
    {
      id: "mfc-ch8-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "2020–21 Exam Q3a.(1)–(3) [15 marks] · Sec. 8.1–8.2 Darboux Sums & Scaled Dirichlet",
      sourceTagZh: "2020–21 真题 Q3a.(1)–(3) [15 分] · 8.1–8.2 节达布和计算、缩放狄利克雷构造与上和极限",
      questionEn: String.raw`<p>Consider the uniform partition $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, \frac{n-1}{n}, 1\right\}$ of $[0, 1]$ into $n$ equal subintervals ($n \in \mathbb{Z}_+$).</p>
      <ol>
        <li><strong>[6 marks]</strong> For $f(x) = x^2$ on $[0, 1]$, find the lower Darboux sum $L(f, P_2)$ and the upper Darboux sum $U(f, P_3)$ <em>(written $L(P_2, f)$ and $U(P_3, f)$ on the paper)</em>.</li>
        <li><strong>[3 marks]</strong> Find a function $f$ defined on $[0, 1]$ such that $U(f, P_n) - L(f, P_n) = 2020$ for all $n \ge 1$.</li>
        <li><strong>[6 marks]</strong> For $f(x) = \sin(2\pi x)$ on $[0, 1]$, state a property of $f$ which implies that $\lim_{n\to\infty} U(f, P_n) = \lim_{n\to\infty} L(f, P_n)$, and find $\lim_{n\to\infty} U(f, P_n)$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $P_n = \left\{0, \frac{1}{n}, \frac{2}{n}, \dots, \frac{n-1}{n}, 1\right\}$ 为 $[0, 1]$ 的 $n$ 等分分割（$n \in \mathbb{Z}_+$）。</p>
      <ol>
        <li><strong>[6 分]</strong> 对 $[0, 1]$ 上的 $f(x) = x^2$，求达布下和 $L(f, P_2)$ 与达布上和 $U(f, P_3)$<em>（原卷记作 $L(P_2, f)$ 与 $U(P_3, f)$）</em>。</li>
        <li><strong>[3 分]</strong> 构造一个定义在 $[0, 1]$ 上的函数 $f$，使得对一切 $n \ge 1$ 恒有 $U(f, P_n) - L(f, P_n) = 2020$。</li>
        <li><strong>[6 分]</strong> 对 $[0, 1]$ 上的 $f(x) = \sin(2\pi x)$，指出 $f$ 的一条保证 $\lim_{n\to\infty} U(f, P_n) = \lim_{n\to\infty} L(f, P_n)$ 成立的性质，并求极限 $\lim_{n\to\infty} U(f, P_n)$。</li>
      </ol>`,
      hintEn: String.raw`In (1), check monotonicity of $x^2$ on $[0, 1]$ to locate subinterval bounds. In (2), recall the model function in Proposition 8.11 that maintains a constant positive oscillation on every subinterval, and consider how to adjust its amplitude. In (3), test which sufficient condition for integrability (Theorem 8.8 vs. monotonicity) $f(x) = \sin(2\pi x)$ satisfies on $[0, 1]$, and compare $f(1 - x)$ with $f(x)$ on symmetric subintervals.`,
      hintZh: String.raw`(1) 先判断 $x^2$ 在 $[0, 1]$ 上的单调性以定位各段确界；(2) 回顾命题 8.11 中在任意子区间上保持恒定正振幅的函数模型，思考如何调整其取值幅度；(3) 对照定理 8.8 与单调性条件检验 $\sin(2\pi x)$ 在 $[0, 1]$ 上满足哪一条可积充分条件，并比较对称子区间上 $f(1 - x)$ 与 $f(x)$ 的关系。`,
      answerShortEn: String.raw`(1) $L(f, P_2) = \frac{1}{8}$, $U(f, P_3) = \frac{14}{27}$; (2) $f(x) = 2020\cdot 1_{\mathbb{Q}}(x)$; (3) Continuity on $[0, 1]$; limit is $0$.`,
      answerShortZh: String.raw`(1) $L(f, P_2) = \frac{1}{8}$，$U(f, P_3) = \frac{14}{27}$；(2) $f(x) = 2020\cdot 1_{\mathbb{Q}}(x)$；(3) 在 $[0, 1]$ 上连续；极限为 $0$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Evaluate endpoint values for increasing $x^2$ in (1), scale $1_{\mathbb{Q}}$ by $2020$ so every subinterval has oscillation $2020$ in (2), and use continuity plus odd reflection about $x = \frac{1}{2}$ in (3).</p>
      <ol>
        <li><strong>Darboux sums for $f(x) = x^2$ on $[0, 1]$ (6 marks):</strong> Since $f(x) = x^2$ is strictly increasing on $[0, 1]$, $m_i = f(x_{i-1})$ and $M_i = f(x_i)$.
          <ul>
            <li>On $P_2 = \{0, \frac{1}{2}, 1\}$ ($\Delta x_i = \frac{1}{2}$): $L(f, P_2) = \frac{1}{2}\bigl(0^2 + (1/2)^2\bigr) = \frac{1}{2}\cdot\frac{1}{4} = \frac{1}{8}$.</li>
            <li>On $P_3 = \{0, \frac{1}{3}, \frac{2}{3}, 1\}$ ($\Delta x_i = \frac{1}{3}$): $U(f, P_3) = \frac{1}{3}\bigl((1/3)^2 + (2/3)^2 + 1^2\bigr) = \frac{1}{3}\left(\frac{1 + 4 + 9}{9}\right) = \frac{14}{27}$.</li>
          </ul>
        </li>
        <li><strong>Scaled Dirichlet function (3 marks):</strong> Define $f : [0, 1] \to \mathbb{R}$ by
        $$f(x) = 2020 \cdot 1_{\mathbb{Q}}(x) = \begin{cases} 2020, & x \in [0, 1] \cap \mathbb{Q}, \\ 0, & x \in [0, 1] \setminus \mathbb{Q}. \end{cases}$$
        For every $n \ge 1$ and every $1 \le i \le n$, $[\frac{i-1}{n}, \frac{i}{n}]$ has positive width $\frac{1}{n} > 0$, so density of rationals and irrationals gives $m_i = 0$ and $M_i = 2020$. Thus $L(f, P_n) = 0$ and $U(f, P_n) = \sum_{i=1}^n 2020 \cdot \frac{1}{n} = 2020$, giving $U(f, P_n) - L(f, P_n) = 2020$ for all $n \ge 1$.</li>
        <li><strong>Integrability property &amp; limit for $f(x) = \sin(2\pi x)$ on $[0, 1]$ (6 marks):</strong>
          <ul>
            <li><em>Property:</em> $f$ is <strong>continuous</strong> on the closed bounded interval $[0, 1]$, which guarantees Riemann integrability (Theorem 8.8) and earns full marks for the property—note that $\sin(2\pi x)$ is <em>not</em> monotone on $[0, 1]$! <em>(Elementary verification without invoking out-of-scope uniform continuity: since $|\sin u - \sin v| \le |u - v|$, each subinterval of $P_n$ has oscillation $\omega_i \le \frac{2\pi}{n}$—or by applying monotone telescoping separately on $[0, \frac{1}{4}], [\frac{1}{4}, \frac{3}{4}], [\frac{3}{4}, 1]$—yielding $0 \le U(f, P_n) - L(f, P_n) \le \frac{2\pi}{n} \to 0$, hence $\lim_{n\to\infty} U(f, P_n) = \lim_{n\to\infty} L(f, P_n) = \int_0^1 \sin(2\pi x)\,dx$.)</em></li>
            <li><em>Value of the limit (pure Chapter 8 symmetry proof):</em> For all $x \in [0, 1]$, $f(1 - x) = \sin(2\pi - 2\pi x) = -\sin(2\pi x) = -f(x)$. Under $u = 1 - x$, $[\frac{i-1}{n}, \frac{i}{n}]$ maps onto $[\frac{n-i}{n}, \frac{n-i+1}{n}]$, so $M_i = \sup_{[(i-1)/n, i/n]} f = -\inf_{[(n-i)/n, (n-i+1)/n]} f = -m_{n+1-i}$. Summing over $i = 1, \dots, n$ gives $U(f, P_n) = -L(f, P_n)$ for every $n \ge 1$! Calling the common limit $I$, taking $n \to \infty$ gives $I = -I \implies I = 0$ (which matches Chapter 9 FTC Part II: $\int_0^1 \sin(2\pi x)\,dx = \left[-\frac{\cos(2\pi x)}{2\pi}\right]_0^1 = 0$).</li>
          </ul>
        </li>
      </ol>
      <p><em><strong>Method Takeaway:</strong> Scaling $1_{\mathbb{Q}}$ by $K / (b - a)$ tunes $U(f, P) - L(f, P)$ to any prescribed positive constant $K$, while reflection $x \mapsto a + b - x$ turns anti-symmetry about the midpoint into $U(f, P_n) = -L(f, P_n)$.</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (1) 问由 $x^2$ 严格递增取端点求和；第 (2) 问将狄利克雷函数乘以 $2020$ 使每段振幅恒为 $2020$；第 (3) 问用连续性说明上下和同极限，并利用关于 $x = \frac{1}{2}$ 的奇对称反射直接锁死极限为 $0$。</p>
      <ol>
        <li><strong>$f(x) = x^2$ 的达布上下和（6 分）：</strong> 因 $x^2$ 在 $[0, 1]$ 上严格递增，$m_i = f(x_{i-1}),\ M_i = f(x_i)$：
          <ul>
            <li>在 $P_2 = \{0, \frac{1}{2}, 1\}$ 上：$L(f, P_2) = \frac{1}{2}\bigl(0^2 + (1/2)^2\bigr) = \frac{1}{8}$；</li>
            <li>在 $P_3 = \{0, \frac{1}{3}, \frac{2}{3}, 1\}$ 上：$U(f, P_3) = \frac{1}{3}\bigl((1/3)^2 + (2/3)^2 + 1^2\bigr) = \frac{1 + 4 + 9}{27} = \frac{14}{27}$。</li>
          </ul>
        </li>
        <li><strong>构造满足 $U - L = 2020$ 的函数（3 分）：</strong> 令 $f(x) = 2020 \cdot 1_{\mathbb{Q}}(x)$（在 $[0, 1] \cap \mathbb{Q}$ 上取 $2020$，在 $[0, 1] \setminus \mathbb{Q}$ 上取 $0$）。对任意 $n \ge 1$ 与每个子区间 $[\frac{i-1}{n}, \frac{i}{n}]$，由有理数与无理数稠密性知 $m_i = 0,\ M_i = 2020$，从而 $L(f, P_n) = 0$，$U(f, P_n) = \sum_{i=1}^n 2020 \cdot \frac{1}{n} = 2020$，故恒有 $U(f, P_n) - L(f, P_n) = 2020$。</li>
        <li><strong>$\sin(2\pi x)$ 的可积性质与极限（6 分）：</strong>
          <ul>
            <li><em>关键性质：</em> $f(x) = \sin(2\pi x)$ 在有界闭区间 $[0, 1]$ 上<strong>连续</strong>（定理 8.8 保证黎曼可积，原卷答出“连续”即获该问性质满分；注意 $\sin(2\pi x)$ 在 $[0, 1]$ 上并非单调函数！）。<em>（本课程初等验证视角：无需依赖超纲的一致连续性，直接由 $|\sin u - \sin v| \le |u - v|$ 得 $P_n$ 每段振幅 $\omega_i \le \frac{2\pi}{n}$——或在 $[0, \frac{1}{4}], [\frac{1}{4}, \frac{3}{4}], [\frac{3}{4}, 1]$ 三段单调区间上分别作单调伸缩估计——立得 $0 \le U(f, P_n) - L(f, P_n) \le \frac{2\pi}{n} \to 0$，从而初等证得 $\lim_{n\to\infty} U(f, P_n) = \lim_{n\to\infty} L(f, P_n) = \int_0^1 \sin(2\pi x)\,dx$。）</em></li>
            <li><em>求极限值：</em> 对任意 $x \in [0, 1]$ 有反射反对称性 $f(1 - x) = \sin(2\pi - 2\pi x) = -f(x)$。在对称映射 $u = 1 - x$ 下，第 $i$ 段 $[\frac{i-1}{n}, \frac{i}{n}]$ 映为第 $n+1-i$ 段 $[\frac{n-i}{n}, \frac{n-i+1}{n}]$，故 $M_i = -m_{n+1-i}$，求和立得对一切 $n \ge 1$ 恒有 $U(f, P_n) = -L(f, P_n)$！设公共极限为 $I$，令 $n \to \infty$ 得 $I = -I \implies I = 0$（亦可由第 9 章牛顿–莱布尼茨公式 $\left[-\frac{\cos(2\pi x)}{2\pi}\right]_0^1 = 0$ 印证）。</li>
          </ul>
        </li>
      </ol>
      <p><em><strong>方法总结：</strong> 2020–21 考官反馈指出不少考生对狄利克雷函数生疏；记住 $K \cdot 1_{\mathbb{Q}}(x)$ 是在 $[0, 1]$ 上定制任意正振幅差 $K$ 的标准模板。</em></p>`
    },
    {
      id: "mfc-ch8-q5",
      type: "tf",
      difficulty: "medium",
      sourceTagEn: "2023–24 Exam Q4(b) [3 marks] + Extension · Sec. 8.2 Modulus & Algebra Diagnostics",
      sourceTagZh: "2023–24 真题 Q4(b) [3 分] 及拓展 · 8.2 节绝对值与四则运算可积性正误辨析",
      questionEn: String.raw`<p>Let $f, g : [0, 1] \to \mathbb{R}$ be bounded functions. Determine whether each claim is <strong>True</strong> or <strong>False</strong> (prove rigorously if True; construct an explicit counterexample and verify via Darboux sums if False):</p>
      <ol>
        <li><em>(2023–24 Exam Q4(b) [3 marks])</em> If $|f|$ is Riemann integrable on $[0, 1]$, then $f$ is also Riemann integrable on $[0, 1]$.</li>
        <li>If $f$ is Riemann integrable on $[0, 1]$, then $|f|$ is Riemann integrable on $[0, 1]$ and $\left|\int_0^1 f(x)\,dx\right| \le \int_0^1 |f(x)|\,dx$.</li>
        <li>If neither $f$ nor $g$ is Riemann integrable on $[0, 1]$, then $f + g$ cannot be Riemann integrable on $[0, 1]$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $f, g : [0, 1] \to \mathbb{R}$ 为有界函数。判断下列三个断言的<strong>真假（True / False）</strong>（若为真请给出严格证明；若为假请构造显式反例并用达布上下和验证）：</p>
      <ol>
        <li><em>（2023–24 真题 Q4(b) [3 分]）</em> 若 $|f|$ 在 $[0, 1]$ 上黎曼可积，则 $f$ 在 $[0, 1]$ 上也必定黎曼可积。</li>
        <li>若 $f$ 在 $[0, 1]$ 上黎曼可积，则 $|f|$ 在 $[0, 1]$ 上也黎曼可积，且 $\left|\int_0^1 f(x)\,dx\right| \le \int_0^1 |f(x)|\,dx$。</li>
        <li>若 $f$ 与 $g$ 在 $[0, 1]$ 上均不黎曼可积，则和函数 $f + g$ 在 $[0, 1]$ 上也绝不可能黎曼可积。</li>
      </ol>`,
      hintEn: String.raw`In (1), test whether $|f|$ being constant forces $f$ itself to keep the same sign on rationals and irrationals. In (2), compare the oscillation $\omega_i(|f|)$ with $\omega_i(f)$ on the same subinterval $[x_{i-1}, x_i]$. In (3), test whether opposite jump oscillations in $f$ and $g$ can cancel out when added.`,
      hintZh: String.raw`(1) 检验 $|f|$ 为常值函数是否迫使 $f$ 在有理数与无理数上同号；(2) 比较 $|f|$ 与 $f$ 在同一子区间 $[x_{i-1}, x_i]$ 上的振幅 $\omega_i$；(3) 检验两个振荡方向相反的函数相加时跳变能否相互抵消。`,
      answerShortEn: String.raw`1: False ($f = 2\cdot 1_{\mathbb{Q}} - 1$); 2: True; 3: False ($f = 1_{\mathbb{Q}},\ g = 1 - 1_{\mathbb{Q}}$).`,
      answerShortZh: String.raw`1：假（反例 $f = 2\cdot 1_{\mathbb{Q}} - 1$）；2：真；3：假（反例 $f = 1_{\mathbb{Q}},\ g = 1 - 1_{\mathbb{Q}}$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Taking $|f|$ folds $+1$ and $-1$ onto the same value $1$ (destroying the converse in 1), whereas in the forward direction 2 the Reverse Triangle Inequality shrinks subinterval oscillations.</p>
      <ol>
        <li><strong>FALSE (2023–24 Q4(b)):</strong> Define $f : [0, 1] \to \mathbb{R}$ by
        $$f(x) = 2\cdot 1_{\mathbb{Q}}(x) - 1 = \begin{cases} 1, & x \in [0, 1] \cap \mathbb{Q}, \\ -1, & x \in [0, 1] \setminus \mathbb{Q}. \end{cases}$$
        Then $|f(x)| = 1$ for every $x \in [0, 1]$, so $|f| \in \mathcal{R}([0, 1])$ by Example 8.6. Yet for any partition $P$ of $[0, 1]$, density of $\mathbb{Q}$ and $\mathbb{R}\setminus\mathbb{Q}$ in each $[x_{i-1}, x_i]$ gives $m_i(f) = -1$ and $M_i(f) = 1$, so $L(f, P) = -1$, $U(f, P) = 1$, and $U(f, P) - L(f, P) = 2 \not< 1$. By Theorem 8.5, $f \notin \mathcal{R}([0, 1])$.</li>
        <li><strong>TRUE:</strong> Let $\varepsilon > 0$. Since $f \in \mathcal{R}([0, 1])$, Theorem 8.5 yields a partition $P$ with $U(f, P) - L(f, P) < \varepsilon$. For any $x, y \in [x_{i-1}, x_i]$, Corollary 1.19 gives $|f(x)| - |f(y)| \le \big||f(x)| - |f(y)|\big| \le |f(x) - f(y)| \le M_i(f) - m_i(f)$. Taking $\sup_x$ and $\inf_y$ over $[x_{i-1}, x_i]$ gives $M_i(|f|) - m_i(|f|) \le M_i(f) - m_i(f)$, hence
        $$U(|f|, P) - L(|f|, P) \le U(f, P) - L(f, P) < \varepsilon,$$
        so $|f| \in \mathcal{R}([0, 1])$ by Theorem 8.5. Applying Theorem 8.13(1)–(2) to $-|f(x)| \le f(x) \le |f(x)|$ gives $-\int_0^1 |f(x)|\,dx \le \int_0^1 f(x)\,dx \le \int_0^1 |f(x)|\,dx$, i.e. $\left|\int_0^1 f(x)\,dx\right| \le \int_0^1 |f(x)|\,dx$.</li>
        <li><strong>FALSE:</strong> Let $f = 1_{\mathbb{Q}}$ and $g = 1 - 1_{\mathbb{Q}}$ on $[0, 1]$. Neither $f$ nor $g$ is Riemann integrable ($U - L = 1$ for every partition), yet $(f + g)(x) = 1$ for all $x \in [0, 1]$, which is constant and hence Riemann integrable! $\square$</li>
      </ol>
      <p><em><strong>Method Takeaway:</strong> Like Theorem 2.12 for sequences, linearity $f, g \in \mathcal{R} \implies f + g \in \mathcal{R}$ and modulus $f \in \mathcal{R} \implies |f| \in \mathcal{R}$ are strictly one-way implications.</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 绝对值把 $\pm 1$ 折叠为同一个常数 $1$ 从而制造第 (1) 问反例；第 (2) 问用反向三角不等式压制子区间振幅；第 (3) 问利用正负抵消让两个不可积函数之和化为常数。</p>
      <ol>
        <li><strong>假（False，2023–24 真题 Q4(b)）：</strong> 在 $[0, 1]$ 上构造
        $$f(x) = 2\cdot 1_{\mathbb{Q}}(x) - 1 = \begin{cases} 1, & x \in [0, 1] \cap \mathbb{Q}, \\ -1, & x \in [0, 1] \setminus \mathbb{Q}. \end{cases}$$
        一方面 $|f(x)| \equiv 1$ 为常值函数，由例 8.6 知 $|f| \in \mathcal{R}([0, 1])$；另一方面，对 $[0, 1]$ 的任意分割 $P$，每段 $[x_{i-1}, x_i]$ 内均同时含有理数与无理数，故 $m_i(f) = -1,\ M_i(f) = 1$，从而 $L(f, P) = -1,\ U(f, P) = 1$，$U(f, P) - L(f, P) = 2$ 恒不小于 $1$，由达布判据知 $f \notin \mathcal{R}([0, 1])$。</li>
        <li><strong>真（True）：</strong> 任给 $\varepsilon > 0$，由 $f \in \mathcal{R}([0, 1])$ 及定理 8.5 取分割 $P$ 使 $U(f, P) - L(f, P) < \varepsilon$。对任意 $x, y \in [x_{i-1}, x_i]$，由反向三角不等式得 $|f(x)| - |f(y)| \le |f(x) - f(y)| \le M_i(f) - m_i(f)$，对 $x$ 取上确界、对 $y$ 取下确界即得 $M_i(|f|) - m_i(|f|) \le M_i(f) - m_i(f)$，求和得
        $$U(|f|, P) - L(|f|, P) \le U(f, P) - L(f, P) < \varepsilon,$$
        故 $|f| \in \mathcal{R}([0, 1])$。再对 $-|f(x)| \le f(x) \le |f(x)|$ 应用定理 8.13 线性性与保序性，立得 $-\int_0^1 |f| \le \int_0^1 f \le \int_0^1 |f|$，即 $\left|\int_0^1 f(x)\,dx\right| \le \int_0^1 |f(x)|\,dx$。</li>
        <li><strong>假（False）：</strong> 取 $f = 1_{\mathbb{Q}}$，$g = 1 - 1_{\mathbb{Q}}$。两者在 $[0, 1]$ 上均不可积（每段振幅均为 $1$），但 $(f + g)(x) \equiv 1 \in \mathcal{R}([0, 1])$（且乘积 $(fg)(x) \equiv 0$ 亦黎曼可积）！ $\square$</li>
      </ol>
      <p><em><strong>方法总结：</strong> 凡遇“运算结果可积能否反推原函数可积”的判断题，优先尝试 $2\cdot 1_{\mathbb{Q}} - 1$ 与 $1_{\mathbb{Q}} + (1 - 1_{\mathbb{Q}})$ 两大标准反例。</em></p>`
    },
    {
      id: "mfc-ch8-q6",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "2021–22 Exam Q6(a) [7 marks] · Sec. 8.1–8.2 Monotone Functions Are Integrable",
      sourceTagZh: "2021–22 真题 Q6(a) [7 分] · 8.1–8.2 节闭区间单调函数必黎曼可积的伸缩求和证明",
      questionEn: String.raw`<p>Let $f : [a, b] \to \mathbb{R}$ be a monotone function, where $a < b$ and $a, b \in \mathbb{R}$. Prove that $f$ is Riemann integrable on $[a, b]$. <code>[7 marks]</code></p>`,
      questionZh: String.raw`<p>设 $f : [a, b] \to \mathbb{R}$ 为单调函数，其中 $a, b \in \mathbb{R}$ 且 $a < b$。证明 $f$ 在 $[a, b]$ 上黎曼可积。<code>[7 分]</code></p>`,
      hintEn: String.raw`Verify boundedness from the endpoint values first, then test a uniform partition $P_n$ of equal subinterval width so the width factors out of $\sum_{i=1}^n (M_i - m_i)$; remember to address both non-decreasing and non-increasing cases.`,
      hintZh: String.raw`先由区间两端点取值验证 $f$ 有界，再取等长子区间的等距分割 $P_n$ 使公共步长可提到 $\sum_{i=1}^n (M_i - m_i)$ 号外化简；注意同时覆盖单调不减与单调不增两种情形。`,
      answerShortEn: String.raw`Bounded between $f(a)$ and $f(b)$; on uniform $P_n$, $U(f, P_n) - L(f, P_n) = \frac{b - a}{n}|f(b) - f(a)| < \varepsilon$ for large $n$.`,
      answerShortZh: String.raw`由端点值夹住知有界；在 $n$ 等分分割 $P_n$ 下 $U(f, P_n) - L(f, P_n) = \frac{b - a}{n}|f(b) - f(a)|$，由阿基米德性质与达布判据得证。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> On a uniform partition $P_n$ of equal width $\frac{b - a}{n}$, monotonicity places $m_i$ and $M_i$ at subinterval endpoints so that $\sum_{i=1}^n (M_i - m_i)$ telescopes cleanly to $|f(b) - f(a)|$—even if $f$ has infinitely many jump discontinuities!</p>
      <ol>
        <li><strong>Assume $f$ is non-decreasing &amp; verify boundedness:</strong> Suppose first that $x \le y \implies f(x) \le f(y)$ on $[a, b]$. Then for every $x \in [a, b]$, $f(a) \le f(x) \le f(b)$, so $f$ is bounded on $[a, b]$.</li>
        <li><strong>Construct uniform partition $P_n$ &amp; telescope the Darboux gap:</strong> For $n \in \mathbb{Z}_+$, let $P_n = \{x_0, x_1, \dots, x_n\}$ with $x_i = a + \frac{i(b - a)}{n}$ and $\Delta x_i = \frac{b - a}{n}$. Because $f$ is non-decreasing, on $[x_{i-1}, x_i]$ we have $f(x_{i-1}) \le f(x) \le f(x_i)$, hence $m_i = f(x_{i-1})$ and $M_i = f(x_i)$. Factoring out the constant width $\frac{b - a}{n}$ telescopes the sum:
        $$U(f, P_n) - L(f, P_n) = \sum_{i=1}^n \bigl(f(x_i) - f(x_{i-1})\bigr)\frac{b - a}{n} = \frac{b - a}{n}\bigl(f(x_n) - f(x_0)\bigr) = \frac{(b - a)\bigl(f(b) - f(a)\bigr)}{n}.$$</li>
        <li><strong>Apply Archimedean property &amp; Darboux Criterion (Theorem 8.5):</strong> Let $\varepsilon > 0$. If $f(b) = f(a)$, then $U(f, P_1) - L(f, P_1) = 0 < \varepsilon$. If $f(b) > f(a)$, by the Archimedean property choose $n \in \mathbb{Z}_+$ with $n > \frac{(b - a)(f(b) - f(a))}{\varepsilon}$; then $U(f, P_n) - L(f, P_n) < \varepsilon$. By Theorem 8.5, $f \in \mathcal{R}([a, b])$.</li>
        <li><strong>Non-increasing case:</strong> If $f$ is non-increasing on $[a, b]$, then $-f$ is non-decreasing on $[a, b]$, so $-f \in \mathcal{R}([a, b])$ by (1)–(3); by linearity (Theorem 8.13(1) with $\alpha = -1$), $f = -(-f) \in \mathcal{R}([a, b])$ (or directly $M_i = f(x_{i-1}),\ m_i = f(x_i)$ gives gap $\frac{(b-a)(f(a)-f(b))}{n} < \varepsilon$). $\square$</li>
      </ol>
      <p><em><strong>Examiner Feedback &amp; Takeaway:</strong> 2021–22 Official Feedback highlighted that the entire proof hinges on $M_i = f(x_i), m_i = f(x_{i-1}) \implies \sum_{i=1}^n (M_i - m_i) = f(x_n) - f(x_0)$—equal subinterval widths $\frac{b-a}{n}$ are crucial so the factor pulls outside the sum before telescoping!</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 取等距分割 $P_n$ 使公共宽度 $\frac{b-a}{n}$ 可以提到求和号外，再利用单调性令每段振幅 $M_i - m_i$ 首尾相消为端点函数值之差 $|f(b) - f(a)|$。</p>
      <ol>
        <li><strong>先证单调不减情形并核验有界性：</strong> 设 $f$ 在 $[a, b]$ 上单调不减（$x \le y \implies f(x) \le f(y)$）。则对一切 $x \in [a, b]$ 有 $f(a) \le f(x) \le f(b)$，故 $f$ 在 $[a, b]$ 上有界。</li>
        <li><strong>取 $n$ 等分分割做伸缩求和：</strong> 对任意 $n \in \mathbb{Z}_+$，令 $P_n = \{x_0, x_1, \dots, x_n\}$，其中 $x_i = a + \frac{i(b - a)}{n}$，每段长度均为 $\Delta x_i = \frac{b - a}{n}$。由单调不减性知在 $[x_{i-1}, x_i]$ 上有 $m_i = f(x_{i-1})$ 且 $M_i = f(x_i)$。提取公共步长后首尾相消：
        $$U(f, P_n) - L(f, P_n) = \frac{b - a}{n}\sum_{i=1}^n \bigl(f(x_i) - f(x_{i-1})\bigr) = \frac{(b - a)\bigl(f(b) - f(a)\bigr)}{n}.$$</li>
        <li><strong>调用阿基米德性质与达布判据（定理 8.5）：</strong> 任给 $\varepsilon > 0$。若 $f(b) = f(a)$，取 $n = 1$ 即有 $U(f, P_1) - L(f, P_1) = 0 < \varepsilon$；若 $f(b) > f(a)$，由阿基米德性质取 $n \in \mathbb{Z}_+$ 使 $n > \frac{(b - a)(f(b) - f(a))}{\varepsilon}$，则 $U(f, P_n) - L(f, P_n) < \varepsilon$。由定理 8.5 知 $f \in \mathcal{R}([a, b])$。</li>
        <li><strong>覆盖单调不增情形：</strong> 若 $f$ 在 $[a, b]$ 上单调不增，则 $-f$ 单调不减，由前 (1)–(3) 步知 $-f \in \mathcal{R}([a, b])$，再由线性性质定理 8.13(1) 得 $f = -(-f) \in \mathcal{R}([a, b])$。 $\square$</li>
      </ol>
      <p><em><strong>考官 Feedback 提炼：</strong> 2021–22 考官反馈指出本题虽为经典题但失分率偏高，关键就在于必须取<strong>等长子区间</strong>才能把 $\Delta x_i = \frac{b-a}{n}$ 提出去，使 $\sum_{i=1}^n (M_i - m_i) = f(x_n) - f(x_0)$ 完成伸缩相消！</em></p>`
    },
    {
      id: "mfc-ch8-q7",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice · Sec. 8.1 First-Principles Proof of ∫₀ᵃ x² dx = a³/3",
      sourceTagZh: "强化改编题 · 8.1 节用等距分割从定义严格证明 ∫₀ᵃ x² dx = a³/3",
      questionEn: String.raw`<p>Let $a > 0$ and define $f(x) = x^2$ on $[0, a]$. Using the uniform partition $P_n = \left\{0, \frac{a}{n}, \frac{2a}{n}, \dots, a\right\}$ ($n \in \mathbb{Z}_+$) and the standard sum $\sum_{i=1}^n i^2 = \frac{n(n + 1)(2n + 1)}{6}$:</p>
      <ol>
        <li>Find closed-form expressions (without $\sum$) for $L(f, P_n)$, $U(f, P_n)$, and $U(f, P_n) - L(f, P_n)$.</li>
        <li>Prove directly from the Darboux criterion (Theorem 8.5) and Definition 8.4 (without using antiderivatives) that $f \in \mathcal{R}([0, a])$ and $\int_0^a x^2\,dx = \frac{a^3}{3}$.</li>
      </ol>`,
      questionZh: String.raw`<p>设实数 $a > 0$，函数 $f(x) = x^2$ 定义在 $[0, a]$ 上。利用 $n$ 等分分割 $P_n = \left\{0, \frac{a}{n}, \frac{2a}{n}, \dots, a\right\}$（$n \in \mathbb{Z}_+$）及平方和公式 $\sum_{i=1}^n i^2 = \frac{n(n + 1)(2n + 1)}{6}$：</p>
      <ol>
        <li>求 $L(f, P_n)$、$U(f, P_n)$ 以及差值 $U(f, P_n) - L(f, P_n)$ 的闭式表达式（结果不得保留求和号 $\sum$）。</li>
        <li>直接由达布判据（定理 8.5）与积分定义 8.4（严禁引用原函数公式）证明 $f \in \mathcal{R}([0, a])$ 且 $\int_0^a x^2\,dx = \frac{a^3}{3}$。</li>
      </ol>`,
      hintEn: String.raw`Factor $\frac{a^3}{n^3}$ outside the sum! Notice $U(f, P_n) - L(f, P_n)$ telescopes directly without even expanding cubics, then divide numerator and denominator of $L(f, P_n)$ and $U(f, P_n)$ by $n^2$ to apply the Squeeze Theorem.`,
      hintZh: String.raw`先提出公因式 $\frac{a^3}{n^3}$；计算 $U - L$ 时直接利用首尾相消比硬通分快得多，最后上下同除以 $n^2$ 套用夹逼定理！`,
      answerShortEn: String.raw`$L(f, P_n) = \frac{a^3(n-1)(2n-1)}{6n^2}$, $U(f, P_n) = \frac{a^3(n+1)(2n+1)}{6n^2}$, $U - L = \frac{a^3}{n}$; $\int_0^a x^2\,dx = \frac{a^3}{3}$.`,
      answerShortZh: String.raw`$L(f, P_n) = \frac{a^3(n-1)(2n-1)}{6n^2}$，$U(f, P_n) = \frac{a^3(n+1)(2n+1)}{6n^2}$，$U - L = \frac{a^3}{n}$；积分值为 $\frac{a^3}{3}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Imitate Example 8.7 by evaluating the exact quadratic sums for $L(f, P_n)$ and $U(f, P_n)$, checking the Darboux gap $\frac{a^3}{n} < \varepsilon$, and squeezing $\int_0^a x^2\,dx$ between $L(f, P_n)$ and $U(f, P_n)$.</p>
      <ol>
        <li><strong>Closed-form Darboux sums:</strong> Since $a > 0$, $f(x) = x^2$ is bounded ($0 \le f(x) \le a^2$) and strictly increasing on $[0, a]$. On $[x_{i-1}, x_i] = \left[\frac{(i-1)a}{n}, \frac{ia}{n}\right]$ ($\Delta x_i = \frac{a}{n}$), we have $m_i = \frac{(i-1)^2 a^2}{n^2}$ and $M_i = \frac{i^2 a^2}{n^2}$. Applying $\sum_{k=1}^m k^2 = \frac{m(m+1)(2m+1)}{6}$ (valid for $m = n - 1 \ge 0$ as well) gives
        $$U(f, P_n) = \sum_{i=1}^n \frac{i^2 a^2}{n^2}\cdot\frac{a}{n} = \frac{a^3}{n^3}\sum_{i=1}^n i^2 = \frac{a^3 n(n + 1)(2n + 1)}{6n^3} = \frac{a^3(n + 1)(2n + 1)}{6n^2},$$
        $$L(f, P_n) = \frac{a^3}{n^3}\sum_{j=0}^{n-1} j^2 = \frac{a^3(n - 1)n(2n - 1)}{6n^3} = \frac{a^3(n - 1)(2n - 1)}{6n^2}.$$
        Telescoping (or subtracting directly) yields $U(f, P_n) - L(f, P_n) = \frac{a^3}{n^3}\sum_{i=1}^n \bigl(i^2 - (i-1)^2\bigr) = \frac{a^3}{n^3}\cdot n^2 = \frac{a^3}{n}$.</li>
        <li><strong>Integrability &amp; exact value from Definition 8.4:</strong> Given $\varepsilon > 0$, choose $n \in \mathbb{Z}_+$ with $n > \frac{a^3}{\varepsilon}$ by the Archimedean property; then $U(f, P_n) - L(f, P_n) = \frac{a^3}{n} < \varepsilon$, proving $f \in \mathcal{R}([0, a])$ by Theorem 8.5. Furthermore, for every $n \in \mathbb{Z}_+$,
        $$\frac{a^3}{6}\left(1 - \frac{1}{n}\right)\left(2 - \frac{1}{n}\right) = L(f, P_n) \le \int_0^a x^2\,dx \le U(f, P_n) = \frac{a^3}{6}\left(1 + \frac{1}{n}\right)\left(2 + \frac{1}{n}\right).$$
        By Theorem 2.12, both outer sequences converge to $\frac{a^3}{6}(1)(2) = \frac{a^3}{3}$ as $n \to \infty$, so the Squeeze Theorem (Theorem 2.18) gives $\int_0^a x^2\,dx = \frac{a^3}{3}$. $\square$</li>
      </ol>
      <p><em><strong>Method Takeaway:</strong> Rewriting $\frac{(n\pm 1)(2n\pm 1)}{6n^2} = \frac{1}{6}(1 \pm \frac{1}{n})(2 \pm \frac{1}{n})$ lets you apply the Algebra of Sequence Limits immediately without expanding polynomials!</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 仿照讲义例 8.7，利用平方和公式写出上下和闭式，先以差值 $\frac{a^3}{n} < \varepsilon$ 证可积，再用双侧夹逼求极限。</p>
      <ol>
        <li><strong>求达布上下和与差值的闭式：</strong> 因 $a > 0$，$f(x) = x^2$ 在 $[0, a]$ 上有界且严格递增。在第 $i$ 段 $\left[\frac{(i-1)a}{n}, \frac{ia}{n}\right]$（宽 $\frac{a}{n}$）上，$m_i = \frac{(i-1)^2 a^2}{n^2}$，$M_i = \frac{i^2 a^2}{n^2}$。代入平方和公式（对 $n=1$ 时下和等于 $0$ 亦成立）：
        $$U(f, P_n) = \frac{a^3}{n^3}\sum_{i=1}^n i^2 = \frac{a^3(n + 1)(2n + 1)}{6n^2}, \qquad L(f, P_n) = \frac{a^3}{n^3}\sum_{j=0}^{n-1} j^2 = \frac{a^3(n - 1)(2n - 1)}{6n^2}.$$
        上下和相减（或直接由伸缩和 $\sum_{i=1}^n (i^2 - (i-1)^2) = n^2$）得 $U(f, P_n) - L(f, P_n) = \frac{a^3}{n}$。</li>
        <li><strong>证可积并由定义夹逼求值：</strong> 任给 $\varepsilon > 0$，由阿基米德性质取正整数 $n > \frac{a^3}{\varepsilon}$，则 $U(f, P_n) - L(f, P_n) = \frac{a^3}{n} < \varepsilon$，由定理 8.5 知 $f \in \mathcal{R}([0, a])$。又对一切 $n \in \mathbb{Z}_+$ 有
        $$\frac{a^3}{6}\left(1 - \frac{1}{n}\right)\left(2 - \frac{1}{n}\right) = L(f, P_n) \le \int_0^a x^2\,dx \le U(f, P_n) = \frac{a^3}{6}\left(1 + \frac{1}{n}\right)\left(2 + \frac{1}{n}\right).$$
        当 $n \to \infty$ 时，由数列极限运算法则（定理 2.12）知左右两端均收敛于 $\frac{a^3}{6}\times 1\times 2 = \frac{a^3}{3}$，由夹逼定理得 $\int_0^a x^2\,dx = \frac{a^3}{3}$。 $\square$</li>
      </ol>
      <p><em><strong>方法总结：</strong> 将因式直接拆成 $\left(1 \pm \frac{1}{n}\right)\left(2 \pm \frac{1}{n}\right)$，既能一眼看出极限为 $\frac{2}{6} = \frac{1}{3}$，又完全符合第 2 章四则法则规范。</em></p>`
    },
    {
      id: "mfc-ch8-q8",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice (cf. 2024–25 Q3(f)) · Sec. 8.2 Piecewise Integrability & Point Spikes",
      sourceTagZh: "强化改编题（对标 2024–25 真题 Q3(f)）· 8.2 节分段跳跃与单点脉冲函数的可积性与求值",
      questionEn: String.raw`<p>Define $g : [-2, 3] \to \mathbb{R}$ by</p>
      $$g(x) = \begin{cases} -2, & -2 \le x < 0, \\ 50, & x = 0, \\ x, & 0 < x < 1, \\ -17, & x = 1, \\ 3, & 1 < x \le 3. \end{cases}$$
      <p>Using <strong>only Chapter 8 results</strong> (Theorem 8.13, Proposition 8.14, and Examples 8.6–8.7, without invoking antiderivatives), prove that $g \in \mathcal{R}([-2, 3])$ and compute $\int_{-2}^3 g(x)\,dx$.</p>`,
      questionZh: String.raw`<p>设函数 $g : [-2, 3] \to \mathbb{R}$ 分段定义为</p>
      $$g(x) = \begin{cases} -2, & -2 \le x < 0, \\ 50, & x = 0, \\ x, & 0 < x < 1, \\ -17, & x = 1, \\ 3, & 1 < x \le 3. \end{cases}$$
      <p>仅使用<strong>本章已证结论</strong>（定理 8.13、命题 8.14 及例 8.6–8.7，不引用原函数公式），证明 $g \in \mathcal{R}([-2, 3])$ 并求 $\int_{-2}^3 g(x)\,dx$。</p>`,
      hintEn: String.raw`Split $[-2, 3]$ at the transition points $x = 0$ and $x = 1$ into $[-2, 0]$, $[0, 1]$, and $[1, 3]$. On each closed piece, $g$ differs from a known integrable function ($-2$, $x$, or $3$) at only one or two endpoints!`,
      hintZh: String.raw`在分段点 $x = 0$ 与 $x = 1$ 处将区间拆成 $[-2, 0]$、$[0, 1]$、$[1, 3]$ 三段：在每一闭子段上，$g$ 与常值函数或 $x$ 至多相差端点处的 1–2 个单点值！`,
      answerShortEn: String.raw`$g \in \mathcal{R}([-2, 3])$ and $\int_{-2}^3 g(x)\,dx = -4 + \frac{1}{2} + 6 = \frac{5}{2}$.`,
      answerShortZh: String.raw`$g \in \mathcal{R}([-2, 3])$，且 $\int_{-2}^3 g(x)\,dx = -4 + \frac{1}{2} + 6 = \frac{5}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Cut $[-2, 3]$ at $0$ and $1$, repair the endpoint spikes on each closed subinterval via Proposition 8.14, and reassemble the pieces via Theorem 8.13(3)–(4).</p>
      <ol>
        <li><strong>Subinterval $[-2, 0]$:</strong> On $[-2, 0]$, $g$ is bounded and equals the constant function $f_1(x) = -2$ for every $x \neq 0$ (with $g(0) = 50$). By Example 8.6, $f_1 \in \mathcal{R}([-2, 0])$ with $\int_{-2}^0 (-2)\,dx = (-2)\bigl(0 - (-2)\bigr) = -4$. By Proposition 8.14, $g \in \mathcal{R}([-2, 0])$ and $\int_{-2}^0 g(x)\,dx = -4$.</li>
        <li><strong>Subinterval $[0, 1]$:</strong> On $[0, 1]$, $g$ is bounded and agrees with $f_2(x) = x$ except at the two endpoints $x = 0$ ($g(0) = 50$) and $x = 1$ ($g(1) = -17$). By Example 8.7, $f_2 \in \mathcal{R}([0, 1])$ with $\int_0^1 x\,dx = \frac{1}{2}$. Applying Proposition 8.14 twice (at $c = 0$ and then at $c = 1$) gives $g \in \mathcal{R}([0, 1])$ and $\int_0^1 g(x)\,dx = \frac{1}{2}$.</li>
        <li><strong>Subinterval $[1, 3]$:</strong> On $[1, 3]$, $g$ is bounded and equals $f_3(x) = 3$ for every $x \neq 1$ (with $g(1) = -17$). By Example 8.6 and Proposition 8.14, $g \in \mathcal{R}([1, 3])$ and $\int_1^3 g(x)\,dx = 3(3 - 1) = 6$.</li>
        <li><strong>Pasting &amp; additivity on $[-2, 3]$:</strong> Since $g$ is bounded on $[-2, 3]$, applying Theorem 8.13(3) &amp; (4) twice (first pasting $[-2, 0]$ with $[0, 1]$ to get $[-2, 1]$, then pasting $[-2, 1]$ with $[1, 3]$) proves $g \in \mathcal{R}([-2, 3])$ and
        $$\int_{-2}^3 g(x)\,dx = \int_{-2}^0 g(x)\,dx + \int_0^1 g(x)\,dx + \int_1^3 g(x)\,dx = -4 + \frac{1}{2} + 6 = \frac{5}{2}. \quad \square$$</li>
      </ol>
      <p><em><strong>Method Takeaway:</strong> Whenever a bounded function is piecewise defined on open/half-open pieces $(x_{k-1}, x_k)$, restrict to each closed piece $[x_{k-1}, x_k]$ and invoke Proposition 8.14 at the two endpoints!</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在分界点 $0$ 与 $1$ 处切开，在每个闭子区间上用命题 8.14 消除端点异值，最后由定理 8.13(3)–(4) 拼接求和。</p>
      <ol>
        <li><strong>闭子区间 $[-2, 0]$：</strong> 在 $[-2, 0]$ 上 $g$ 有界且仅在 $x = 0$ 一点异于常值函数 $f_1(x) = -2$。由例 8.6 与命题 8.14 知 $g \in \mathcal{R}([-2, 0])$，且 $\int_{-2}^0 g(x)\,dx = (-2)\times(0 - (-2)) = -4$。</li>
        <li><strong>闭子区间 $[0, 1]$：</strong> 在 $[0, 1]$ 上 $g$ 有界且仅在 $x = 0, 1$ 两点异于 $f_2(x) = x$。由例 8.7 知 $\int_0^1 x\,dx = \frac{1}{2}$；连续两次应用命题 8.14 得 $g \in \mathcal{R}([0, 1])$ 且 $\int_0^1 g(x)\,dx = \frac{1}{2}$。</li>
        <li><strong>闭子区间 $[1, 3]$：</strong> 在 $[1, 3]$ 上 $g$ 有界且仅在 $x = 1$ 处异于常值函数 $f_3(x) = 3$。由例 8.6 与命题 8.14 知 $g \in \mathcal{R}([1, 3])$ 且 $\int_1^3 g(x)\,dx = 3\times(3 - 1) = 6$。</li>
        <li><strong>子区间拼接与可加性：</strong> 因 $g$ 在 $[-2, 3]$ 上全局有界，连续两次调用定理 8.13(3)（先拼出 $[-2, 1]$，再拼出 $[-2, 3]$）与区间可加性 (8.2)，证得 $g \in \mathcal{R}([-2, 3])$ 且
        $$\int_{-2}^3 g(x)\,dx = \int_{-2}^0 g(x)\,dx + \int_0^1 g(x)\,dx + \int_1^3 g(x)\,dx = -4 + \frac{1}{2} + 6 = \frac{5}{2}. \quad \square$$</li>
      </ol>
      <p><em><strong>方法总结：</strong> 处理分段函数（如 2024–25 真题 Q3(f)）的严谨写法永远是“闭子区间单点修正（命题 8.14）+ 区间可加性拼接（定理 8.13）”。</em></p>`
    },
    {
      id: "mfc-ch8-q9",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Practice · Sec. 8.2 Variable-Height Dirichlet Function x · 1_ℚ(x)",
      sourceTagZh: "强化改编题 · 8.2 节变高度狄利克雷函数 x · 1_ℚ(x) 的精确上下积分计算",
      questionEn: String.raw`<p>Define $h : [0, 1] \to \mathbb{R}$ by</p>
      $$h(x) = x \cdot 1_{\mathbb{Q}}(x) = \begin{cases} x, & x \in [0, 1] \cap \mathbb{Q}, \\ 0, & x \in [0, 1] \setminus \mathbb{Q}. \end{cases}$$
      <ol>
        <li>For an arbitrary partition $P = \{x_0, x_1, \dots, x_n\}$ of $[0, 1]$, prove that $m_i(h) = 0$ and $M_i(h) = x_i$ for every $1 \le i \le n$ <em>(even when $x_i$ is irrational!)</em>.</li>
        <li>Find the exact lower integral $\underline{\int_0^1} h$ and upper integral $\overline{\int_0^1} h$, and state whether $h \in \mathcal{R}([0, 1])$.</li>
      </ol>`,
      questionZh: String.raw`<p>在 $[0, 1]$ 上定义函数</p>
      $$h(x) = x \cdot 1_{\mathbb{Q}}(x) = \begin{cases} x, & x \in [0, 1] \cap \mathbb{Q}, \\ 0, & x \in [0, 1] \setminus \mathbb{Q}. \end{cases}$$
      <ol>
        <li>对 $[0, 1]$ 的任意分割 $P = \{x_0, x_1, \dots, x_n\}$，证明对每个 $1 \le i \le n$ 均有 $m_i(h) = 0$ 且 $M_i(h) = x_i$<em>（注意：哪怕右端点 $x_i$ 是无理数！）</em>。</li>
        <li>求下积分 $\underline{\int_0^1} h$ 与上积分 $\overline{\int_0^1} h$ 的精确值，并判断 $h$ 在 $[0, 1]$ 上是否黎曼可积。</li>
      </ol>`,
      hintEn: String.raw`In (1), use $0 \le h(x) \le x \le x_i$ on $[x_{i-1}, x_i]$, then pick rationals in $(\max\{x_{i-1}, x_i - \eta\}, x_i]$ to show no number smaller than $x_i$ can be an upper bound! In (2), compare $U(h, P)$ with $U(g, P)$ for $g(x) = x$ (Example 8.7).`,
      hintZh: String.raw`(1) 先由 $0 \le h(x) \le x \le x_i$ 确认 $x_i$ 是上界，再在右端点左侧任意小邻域 $(\max\{x_{i-1}, x_i-\eta\}, x_i]$ 内取有理数说明任何小于 $x_i$ 的数都不是上界；(2) 注意 $U(h, P)$ 与例 8.7 中 $g(x) = x$ 的上和完全相同！`,
      answerShortEn: String.raw`$m_i(h) = 0,\ M_i(h) = x_i$; $\underline{\int_0^1} h = 0$, $\overline{\int_0^1} h = \frac{1}{2}$; not Riemann integrable.`,
      answerShortZh: String.raw`$m_i(h) = 0,\ M_i(h) = x_i$；$\underline{\int_0^1} h = 0$，$\overline{\int_0^1} h = \frac{1}{2}$，故不黎曼可积。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Density of irrationals pins every floor at $0$, while density of rationals arbitrarily close to $x_i$ pins every ceiling at $x_i$, making $U(h, P)$ identical to the upper Darboux sum of $g(x) = x$!</p>
      <ol>
        <li><strong>Proving $m_i(h) = 0$ and $M_i(h) = x_i$:</strong> Fix any $1 \le i \le n$, so $x_{i-1} < x_i$.
          <ul>
            <li><em>Infimum:</em> For all $x \in [x_{i-1}, x_i]$, $h(x) \ge 0$; since $[x_{i-1}, x_i]$ contains an irrational $r_i$ where $h(r_i) = 0$, we have $m_i(h) = 0$.</li>
            <li><em>Supremum:</em> For all $x \in [x_{i-1}, x_i]$, $h(x) \le x \le x_i$, so $x_i$ is an upper bound. For any $\eta > 0$, the open interval $(\max\{x_{i-1}, x_i - \eta\}, x_i)$ has positive length, so by density of $\mathbb{Q}$ it contains a rational $q_i$ with $h(q_i) = q_i > x_i - \eta$. Hence $x_i$ is the least upper bound: $M_i(h) = \sup_{[x_{i-1}, x_i]} h = x_i$! <em>(Notice that when $x_i \notin \mathbb{Q}$, $h(x_i) = 0$, so $\max_{[x_{i-1}, x_i]} h$ does not even exist—showing again why Definition 8.2 requires $\sup$!)</em></li>
          </ul>
        </li>
        <li><strong>Exact lower &amp; upper integrals:</strong> For every partition $P$ of $[0, 1]$, $L(h, P) = \sum_{i=1}^n 0 \cdot \Delta x_i = 0$, so $\underline{\int_0^1} h = \sup_P L(h, P) = 0$. Meanwhile, letting $g(x) = x$ on $[0, 1]$, we have $M_i(g) = x_i = M_i(h)$ on every subinterval, so $U(h, P) = \sum_{i=1}^n x_i \Delta x_i = U(g, P)$ for <em>every</em> partition $P$! Taking the infimum over all partitions and citing Example 8.7 gives
        $$\overline{\int_0^1} h = \inf_P U(h, P) = \inf_P U(g, P) = \overline{\int_0^1} g = \int_0^1 x\,dx = \frac{1}{2}.$$
        Since $\underline{\int_0^1} h = 0 \neq \frac{1}{2} = \overline{\int_0^1} h$, $h \notin \mathcal{R}([0, 1])$. $\square$</li>
      </ol>
      <p><em><strong>Method Takeaway:</strong> Matching $U(h, P) = U(g, P)$ (or $L(h, P) = L(g, P)$) for a known integrable envelope $g$ computes $\overline{\int} h$ (or $\underline{\int} h$) across ALL partitions in one stroke!</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 无理数稠密使每段下确界锁在 $0$；有理数可任意逼近右端点 $x_i$ 使每段上确界锁在 $x_i$，从而 $U(h, P)$ 与已知可积函数 $g(x) = x$ 的上和完全恒等！</p>
      <ol>
        <li><strong>证明 $m_i(h) = 0$ 与 $M_i(h) = x_i$：</strong> 任取第 $i$ 段 $[x_{i-1}, x_i]\ (x_{i-1} < x_i)$。
          <ul>
            <li><em>下确界：</em> 处处有 $h(x) \ge 0$，且段内必含无理数 $r_i$ 使 $h(r_i) = 0$，故 $m_i(h) = 0$。</li>
            <li><em>上确界：</em> 在 $[x_{i-1}, x_i]$ 上恒有 $h(x) \le x \le x_i$，故 $x_i$ 是上界；另一方面，对任意 $\eta > 0$，非空开区间 $(\max\{x_{i-1}, x_i - \eta\}, x_i)$ 内必含有理数 $q_i$，满足 $h(q_i) = q_i > x_i - \eta$，说明任何小于 $x_i$ 的数都不是上界，故 $M_i(h) = \sup_{[x_{i-1},x_i]} h = x_i$！<em>（注意：当 $x_i$ 为无理数时 $h(x_i) = 0$，该段上根本不存在最大值 $\max h$，再次印证定义 8.2 必须用 $\sup$！）</em></li>
          </ul>
        </li>
        <li><strong>求精确上下积分并判别可积性：</strong> 对任意分割 $P$ 恒有 $L(h, P) = 0$，故 $\underline{\int_0^1} h = \sup_P 0 = 0$。记 $g(x) = x$，则每段上 $M_i(h) = x_i = M_i(g)$，故对<em>一切</em>分割 $P$ 恒有 $U(h, P) = U(g, P)$！两边对全体分割取下确界并引用例 8.7：
        $$\overline{\int_0^1} h = \inf_P U(h, P) = \inf_P U(g, P) = \overline{\int_0^1} g = \int_0^1 x\,dx = \frac{1}{2}.$$
        因 $\underline{\int_0^1} h = 0 \neq \frac{1}{2} = \overline{\int_0^1} h$，故 $h \notin \mathcal{R}([0, 1])$（尽管 $h$ 在 $x = 0$ 一点处确实连续！）。 $\square$</li>
      </ol>
      <p><em><strong>方法总结：</strong> 当稠密跳变函数的每段上确界与某光滑包络函数 $g$ 一致时，直接利用恒等式 $U(h, P) = U(g, P)$ 对全体分割取 $\inf_P$，即可一步算出精确上积分！</em></p>`
    },
    {
      id: "mfc-ch8-q10",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2022–23 Exam Q3(a) [13 marks] & 2024–25 Exam Q4(e) [10 marks] · Geometric Partition for ∫₁² x⁴ dx",
      sourceTagZh: "2022–23 真题 Q3(a) [13 分] & 2024–25 真题 Q4(e) [10 分] · 等比分割定义法证 ∫₁² x⁴ dx = 31/5",
      questionEn: String.raw`<p>Consider the function $f(x) = x^4$ for $x \in [1, 2]$.</p>
      <ol>
        <li><strong>[1 mark]</strong> Explain why $f$ is Riemann integrable on $[1, 2]$.</li>
        <li><strong>[6 marks]</strong> For each integer $n \ge 1$, consider the geometric partition $P_n = \{1, q, q^2, \dots, q^n\}$ of $[1, 2]$, where $q = 2^{1/n}$. Compute, in closed form in terms of $q$, the lower Darboux sum $L(f, P_n)$ and upper Darboux sum $U(f, P_n)$. <em>(To get full marks, your final answer should not involve summations "$\sum$".)</em></li>
        <li><strong>[6 marks]</strong> Show <strong>from the definition of Riemann integrals</strong> (without using antiderivatives) that
        $$\int_1^2 x^4\,dx = \frac{31}{5}.$$</li>
      </ol>
      <p><em>(Exam structure note: Sub-question marks $[1 + 6 + 6 = 13\text{ marks}]$ follow 2022–23 Q3(a)(i)–(iii); 2024–25 Q4(e) [10 marks] omits Part 1 and asks Parts 2–3 directly as (i)–(ii).)</em></p>`,
      questionZh: String.raw`<p>考察定义在闭区间 $[1, 2]$ 上的函数 $f(x) = x^4$。</p>
      <ol>
        <li><strong>[1 分]</strong> 简述为什么 $f$ 在 $[1, 2]$ 上黎曼可积。</li>
        <li><strong>[6 分]</strong> 对每个正整数 $n \ge 1$，取 $[1, 2]$ 的等比分割 $P_n = \{1, q, q^2, \dots, q^n\}$，其中 $q = 2^{1/n}$。用 $q$ 表示并求出达布下和 $L(f, P_n)$ 与达布上和 $U(f, P_n)$ 的闭式结果。<em>（要获得满分，最终表达式不得含求和号“$\sum$”。）</em></li>
        <li><strong>[6 分]</strong> 严格<strong>根据黎曼积分的定义</strong>（不得引用原函数或牛顿–莱布尼茨公式）证明
        $$\int_1^2 x^4\,dx = \frac{31}{5}.$$</li>
      </ol>
      <p><em>（原卷设问与分值说明：各小问分值 $[1 + 6 + 6 = 13\text{ 分}]$ 对齐 2022–23 真题 Q3(a)(i)–(iii)；2024–25 真题 Q4(e) [10 分] 省略第 1 问，直接将第 2–3 问作为 (i)–(ii) 考查。）</em></p>`,
      hintEn: String.raw`On $[q^{i-1}, q^i]$, factor the width as $\Delta x_i = q^{i-1}(q - 1)$ so $\sum m_i \Delta x_i$ and $\sum M_i \Delta x_i$ become finite geometric series! Simplify the numerator using $q^n = 2$, factor the denominator to cancel $(q - 1)$, and apply the Squeeze Theorem as $q = 2^{1/n} \to 1$.`,
      hintZh: String.raw`在第 $i$ 段 $[q^{i-1}, q^i]$ 上将宽度提取为 $\Delta x_i = q^{i-1}(q - 1)$，使上下和化为有限等比数列求和！结合 $q^n = 2$ 化简分子，对分母因式分解约去公因子 $(q - 1)$，最后令 $q = 2^{1/n} \to 1$ 应用夹逼定理。`,
      answerShortEn: String.raw`(1) Continuous on $[1, 2]$ (Thm. 8.8); (2) $L(f, P_n) = \frac{31}{1 + q + q^2 + q^3 + q^4}$, $U(f, P_n) = \frac{31 q^4}{1 + q + q^2 + q^3 + q^4}$; (3) squeezing as $q \to 1$ gives $\frac{31}{5}$.`,
      answerShortZh: String.raw`(1) 在有界闭区间 $[1, 2]$ 上连续（定理 8.8）；(2) $L(f, P_n) = \frac{31}{1 + q + q^2 + q^3 + q^4}$，$U(f, P_n) = \frac{31 q^4}{1 + q + q^2 + q^3 + q^4}$；(3) 令 $q \to 1$ 夹逼得 $\frac{31}{5}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $[1, 2]$ stays away from $0$, choosing a <em>geometric</em> partition $x_i = q^i$ turns $\sum m_i \Delta x_i$ into a finite geometric series in $q^5$, completely avoiding fourth-power Faulhaber sums!</p>
      <ol>
        <li><strong>Why $f \in \mathcal{R}([1, 2])$ (1 mark):</strong> The polynomial $f(x) = x^4$ is continuous on the closed bounded interval $[1, 2]$, so $f \in \mathcal{R}([1, 2])$ by Theorem 8.8 (alternatively, $f$ is strictly increasing on $[1, 2]$; (3) also proves integrability directly from Definition 8.4).</li>
        <li><strong>Closed-form $L(f, P_n)$ and $U(f, P_n)$ in terms of $q$ (6 marks):</strong> Since $q = 2^{1/n} > 1$ and $q^n = 2$, $P_n$ satisfies $1 = q^0 < q^1 < \dots < q^n = 2$. On the $i$th subinterval $[q^{i-1}, q^i]$ ($1 \le i \le n$), the width is $\Delta x_i = q^i - q^{i-1} = q^{i-1}(q - 1)$, and since $x^4$ is strictly increasing on $[1, 2]$, $m_i = (q^{i-1})^4 = q^{4(i-1)}$ and $M_i = (q^i)^4 = q^{4i} = q^4 q^{4(i-1)}$. Since $q > 1 \implies q^5 \neq 1$ and $(q^5)^n = (q^n)^5 = 2^5 = 32$, summing the finite geometric series gives
        $$L(f, P_n) = \sum_{i=1}^n q^{4(i-1)} \cdot q^{i-1}(q - 1) = (q - 1)\sum_{i=1}^n \bigl(q^5\bigr)^{i-1} = (q - 1)\frac{(q^5)^n - 1}{q^5 - 1} = \frac{31(q - 1)}{q^5 - 1},$$
        $$U(f, P_n) = \sum_{i=1}^n q^{4i} \cdot q^{i-1}(q - 1) = q^4(q - 1)\sum_{i=1}^n \bigl(q^5\bigr)^{i-1} = \frac{31 q^4(q - 1)}{q^5 - 1}.$$
        Factoring $q^5 - 1 = (q - 1)(1 + q + q^2 + q^3 + q^4)$ and cancelling $q - 1 \neq 0$ yields the clean nonsingular forms
        $$L(f, P_n) = \frac{31}{1 + q + q^2 + q^3 + q^4}, \qquad U(f, P_n) = \frac{31 q^4}{1 + q + q^2 + q^3 + q^4}.$$</li>
        <li><strong>Evaluating $\int_1^2 x^4\,dx = \frac{31}{5}$ from Definition 8.4 (6 marks):</strong> First show $q = 2^{1/n} \to 1$ as $n \to \infty$: write $q = 1 + d_n$ with $d_n > 0$; by Bernoulli's inequality, $2 = (1 + d_n)^n \ge 1 + n d_n$, so $0 < d_n \le \frac{1}{n} \to 0$, hence $q = 1 + d_n \to 1$. By the Algebra of Sequence Limits (Theorem 2.12), $1 + q + q^2 + q^3 + q^4 \to 1 + 1 + 1 + 1 + 1 = 5 \neq 0$ and $31 q^4 \to 31$, so
        $$\lim_{n\to\infty} L(f, P_n) = \frac{31}{5} \qquad \text{and} \qquad \lim_{n\to\infty} U(f, P_n) = \frac{31}{5}.$$
        By Definitions 8.3–8.4, for every $n \ge 1$ we have $L(f, P_n) \le \underline{\int_1^2} f \le \overline{\int_1^2} f \le U(f, P_n)$. Applying the Squeeze Theorem (Theorem 2.18) as $n \to \infty$ forces $\underline{\int_1^2} f = \overline{\int_1^2} f = \frac{31}{5}$, so $\int_1^2 x^4\,dx = \frac{31}{5}$. $\square$</li>
      </ol>
      <p><em><strong>Examiner Feedback Warning (2022–23 Q3 &amp; 2024–25 Q4):</strong> Both years' feedback stressed that leaving $\sum$ unevaluated loses marks on (2), and evaluating $\left[x^5/5\right]_1^2$ by antiderivatives fails (3) because the prompt explicitly requires using the definition of the Riemann integral!</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在远离零点的正区间 $[1, 2]$ 上采用<em>等比分割</em> $x_i = q^i$，能使 $m_i \Delta x_i$ 化为公比 $q^5$ 的等比数列，完全避开繁琐的四次方幂和公式！</p>
      <ol>
        <li><strong>说明黎曼可积性（1 分）：</strong> 多项式 $f(x) = x^4$ 在有界闭区间 $[1, 2]$ 上连续，由定理 8.8 立知黎曼可积（答“在 $[1, 2]$ 上单调递增”在 22–23 评卷中同样获满分）。</li>
        <li><strong>求关于 $q$ 的上下和闭式（6 分）：</strong> 因 $q = 2^{1/n} > 1$ 且 $q^n = 2$，分点满足 $1 = q^0 < q^1 < \dots < q^n = 2$。在第 $i$ 段 $[q^{i-1}, q^i]$ 上，宽度 $\Delta x_i = q^i - q^{i-1} = q^{i-1}(q - 1)$；由 $x^4$ 严格递增得 $m_i = q^{4(i-1)}$，$M_i = q^{4i} = q^4 q^{4(i-1)}$。因 $q^5 > 1 \neq 1$ 且 $(q^5)^n = (q^n)^5 = 2^5 = 32$，由等比数列求和公式得
        $$L(f, P_n) = \sum_{i=1}^n q^{4(i-1)} q^{i-1}(q - 1) = (q - 1)\sum_{i=1}^n \bigl(q^5\bigr)^{i-1} = (q - 1)\frac{(q^5)^n - 1}{q^5 - 1} = \frac{31(q - 1)}{q^5 - 1},$$
        $$U(f, P_n) = q^4(q - 1)\sum_{i=1}^n \bigl(q^5\bigr)^{i-1} = \frac{31 q^4(q - 1)}{q^5 - 1}.$$
        利用 $q^5 - 1 = (q - 1)(1 + q + q^2 + q^3 + q^4)$ 约去非零因子 $(q - 1)$，进一步化简为无奇点形式：
        $$L(f, P_n) = \frac{31}{1 + q + q^2 + q^3 + q^4}, \qquad U(f, P_n) = \frac{31 q^4}{1 + q + q^2 + q^3 + q^4}.$$</li>
        <li><strong>由黎曼积分定义证明 $\int_1^2 x^4\,dx = \frac{31}{5}$（6 分）：</strong> 先证 $q = 2^{1/n} \to 1$：令 $d_n = q - 1 > 0$，由伯努利不等式 $2 = (1 + d_n)^n \ge 1 + n d_n$ 知 $0 < d_n \le \frac{1}{n} \to 0$，故 $q \to 1$。由数列极限四则法则（定理 2.12），分母 $1 + q + q^2 + q^3 + q^4 \to 5 \neq 0$，分子 $31 q^4 \to 31$，故
        $$\lim_{n\to\infty} L(f, P_n) = \frac{31}{5}, \qquad \lim_{n\to\infty} U(f, P_n) = \frac{31}{5}.$$
        由定义 8.3–8.4，对一切 $n \ge 1$ 恒有 $L(f, P_n) \le \underline{\int_1^2} f \le \overline{\int_1^2} f \le U(f, P_n)$。令 $n \to \infty$ 由夹逼定理得 $\underline{\int_1^2} f = \overline{\int_1^2} f = \frac{31}{5}$，即证 $\int_1^2 x^4\,dx = \frac{31}{5}$。 $\square$</li>
      </ol>
      <p><em><strong>考官 Feedback 双届重申（2022–23 Q3 &amp; 2024–25 Q4）：</strong> 两届评卷反馈均严厉指出：① 第 2 问未消去求和号 $\sum$ 只给部分分；② 第 3 问用原函数 $[x^5/5]_1^2$ 代替达布上下和定义求极限，无法获得定义证明分！</em></p>`
    },
    {
      id: "mfc-ch8-q11",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2023–24 Exam Q4(a) [14 marks] · Sec. 8.1 Uniform Partition Proof of ∫₀ᵃ xᵏ dx = aᵏ⁺¹/(k+1)",
      sourceTagZh: "2023–24 真题 Q4(a) [14 分] · 8.1 节幂和极限与等距分割定义法证 ∫₀ᵃ xᵏ dx = aᵏ⁺¹/(k+1)",
      questionEn: String.raw`<p>Consider the function $f(x) = x^k$ for $x \in [0, a]$, where $k \ge 1$ is an integer and $a > 0$ is a real number. <code>[14 marks]</code></p>
      <ol>
        <li>Show that $\displaystyle \frac{1}{n^{k+1}}\sum_{j=1}^n j^k \to \frac{1}{k + 1}$ as $n \to \infty$. <em>(Exam hint: You may find the Stolz Theorem useful; an elementary binomial telescoping proof is equally valid.)</em></li>
        <li>For each integer $n \ge 1$, let $P_n$ be the uniform partition dividing $[0, a]$ into $n$ subintervals of equal length. Write down the upper Darboux sum $U(f, P_n)$ and lower Darboux sum $L(f, P_n)$.</li>
        <li>Show <strong>from the definition</strong> that $f$ is Riemann integrable on $[0, a]$ and that $\int_0^a x^k\,dx = \frac{a^{k+1}}{k + 1}$.</li>
      </ol>`,
      questionZh: String.raw`<p>设整数 $k \ge 1$，实数 $a > 0$，考察定义在 $[0, a]$ 上的函数 $f(x) = x^k$。<code>[14 分]</code></p>
      <ol>
        <li>证明当 $n \to \infty$ 时，$\displaystyle \frac{1}{n^{k+1}}\sum_{j=1}^n j^k \to \frac{1}{k + 1}$。<em>（原卷提示：可使用 Stolz 定理；用二项式展开伸缩夹逼同样满分。）</em></li>
        <li>固定整数 $n \ge 1$，记 $P_n$ 为将 $[0, a]$ 等分为 $n$ 段的等距分割。写出 $f$ 对应于 $P_n$ 的达布上和 $U(f, P_n)$ 与达布下和 $L(f, P_n)$。</li>
        <li>严格<strong>从定义出发</strong>证明 $f$ 在 $[0, a]$ 上黎曼可积，且 $\int_0^a x^k\,dx = \frac{a^{k+1}}{k + 1}$。</li>
      </ol>`,
      hintEn: String.raw`In (1), either apply Stolz–Cesàro to $A_n = \sum_{j=1}^n j^k, B_n = n^{k+1}$ or telescope $(j + 1)^{k+1} - j^{k+1}$; in (2)–(3), notice how $L(f, P_n)$ and $U(f, P_n)$ differ only by their boundary index terms.`,
      hintZh: String.raw`第 (1) 问既可对 $A_n = \sum_{j=1}^n j^k,\ B_n = n^{k+1}$ 应用 Stolz 定理，也可利用二项式差 $(j + 1)^{k+1} - j^{k+1}$ 伸缩夹逼；第 (2)–(3) 问留意 $L(f, P_n)$ 与 $U(f, P_n)$ 的求和仅相差首尾边界指标项。`,
      answerShortEn: String.raw`$U(f, P_n) = \frac{a^{k+1}}{n^{k+1}}\sum_{j=1}^n j^k$, $L(f, P_n) = \frac{a^{k+1}}{n^{k+1}}\sum_{j=1}^{n-1} j^k = U(f, P_n) - \frac{a^{k+1}}{n}$; both converge to $\frac{a^{k+1}}{k+1}$.`,
      answerShortZh: String.raw`$U(f, P_n) = \frac{a^{k+1}}{n^{k+1}}\sum_{j=1}^n j^k$，$L(f, P_n) = \frac{a^{k+1}}{n^{k+1}}\sum_{j=1}^{n-1} j^k = U(f, P_n) - \frac{a^{k+1}}{n}$；由夹逼得积分为 $\frac{a^{k+1}}{k+1}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Establish the power-sum asymptotics $\frac{1}{n^{k+1}}\sum_{j=1}^n j^k \to \frac{1}{k+1}$ first (we give both Stolz's theorem and a pure Ch 1–2 binomial squeeze), then link $L(f, P_n)$ and $U(f, P_n)$ via $U(f, P_n) - L(f, P_n) = \frac{a^{k+1}}{n}$.</p>
      <ol>
        <li><strong>Proving $\frac{1}{n^{k+1}}\sum_{j=1}^n j^k \to \frac{1}{k+1}$:</strong>
          <ul>
            <li><em>Method A (Stolz–Cesàro Theorem, following exam hint):</em> Set $A_n = \sum_{j=1}^n j^k$ and $B_n = n^{k+1}$, which is strictly increasing with $B_n \to +\infty$. By the Binomial Theorem, $B_n - B_{n-1} = n^{k+1} - (n - 1)^{k+1} = (k + 1)n^k + \sum_{r=0}^{k-1} \binom{k+1}{r}(-1)^{k-r} n^r$. Dividing top and bottom by $n^k$ gives
            $$\frac{A_n - A_{n-1}}{B_n - B_{n-1}} = \frac{n^k}{(k + 1)n^k + \sum_{r=0}^{k-1} \binom{k+1}{r}(-1)^{k-r} n^r} = \frac{1}{(k + 1) + \sum_{r=0}^{k-1} \binom{k+1}{r}\frac{(-1)^{k-r}}{n^{k-r}}} \xrightarrow{n\to\infty} \frac{1}{k + 1},$$
            so by Stolz's Theorem, $\lim_{n\to\infty} \frac{A_n}{B_n} = \frac{1}{k + 1}$.</li>
            <li><em>Method B (Elementary Binomial Telescoping — self-contained in Ch 1–2):</em> For $1 \le j \le n$, $(j + 1)^{k+1} - j^{k+1} - (k + 1)j^k = \sum_{r=0}^{k-1}\binom{k+1}{r} j^r$ satisfies $0 \le \sum_{r=0}^{k-1}\binom{k+1}{r} j^r \le C_k n^{k-1}$ where $C_k = 2^{k+1} - k - 2$. Summing over $j = 1, \dots, n$ telescopes $\sum_{j=1}^n \bigl((j+1)^{k+1} - j^{k+1}\bigr) = (n + 1)^{k+1} - 1$, yielding
            $$0 \le (n + 1)^{k+1} - 1 - (k + 1)\sum_{j=1}^n j^k \le C_k n^k.$$
            Dividing by $(k + 1)n^{k+1}$ traps $\frac{1}{n^{k+1}}\sum_{j=1}^n j^k$ between $\frac{(1 + 1/n)^{k+1} - 1/n^{k+1}}{k + 1} - \frac{C_k}{(k + 1)n}$ and $\frac{(1 + 1/n)^{k+1} - 1/n^{k+1}}{k + 1}$; both bounds converge to $\frac{1}{k + 1}$ by Theorem 2.12, so Squeeze gives $\frac{1}{k + 1}$.</li>
          </ul>
        </li>
        <li><strong>Darboux sums on $P_n$:</strong> Here $P_n = \{0, \frac{a}{n}, \frac{2a}{n}, \dots, a\}$ has $\Delta x_j = \frac{a}{n}$. Since $k \ge 1$ and $a > 0$, $f(x) = x^k$ is bounded ($0 \le x^k \le a^k$) and strictly increasing on $[0, a]$, so $m_j = \left(\frac{(j-1)a}{n}\right)^k$ and $M_j = \left(\frac{ja}{n}\right)^k$. Therefore
        $$U(f, P_n) = \sum_{j=1}^n \left(\frac{ja}{n}\right)^k \frac{a}{n} = \frac{a^{k+1}}{n^{k+1}}\sum_{j=1}^n j^k, \qquad L(f, P_n) = \sum_{j=1}^n \left(\frac{(j-1)a}{n}\right)^k \frac{a}{n} = \frac{a^{k+1}}{n^{k+1}}\sum_{i=1}^{n-1} i^k = U(f, P_n) - \frac{a^{k+1}}{n}.$$</li>
        <li><strong>Integrability &amp; integral from definition:</strong> Since $U(f, P_n) - L(f, P_n) = \frac{a^{k+1}}{n}$, for any $\varepsilon > 0$ choosing $n \in \mathbb{Z}_+$ with $n > \frac{a^{k+1}}{\varepsilon}$ gives $U(f, P_n) - L(f, P_n) < \varepsilon$, proving $f \in \mathcal{R}([0, a])$ by Theorem 8.5. By (1) and Theorem 2.12, $U(f, P_n) \to \frac{a^{k+1}}{k + 1}$ and $L(f, P_n) = U(f, P_n) - \frac{a^{k+1}}{n} \to \frac{a^{k+1}}{k + 1} - 0 = \frac{a^{k+1}}{k + 1}$. Squeezing $L(f, P_n) \le \int_0^a x^k\,dx \le U(f, P_n)$ yields $\int_0^a x^k\,dx = \frac{a^{k+1}}{k + 1}$. $\square$</li>
      </ol>
      <p><em><strong>Examiner Feedback Note (2023–24 Q4(a)):</strong> Many students forgot Stolz's Theorem—Method B above requires nothing beyond the Binomial Theorem and Squeeze! Examiners also deducted marks in (3) when candidates used FTC instead of taking limits of $L(f, P_n)$ and $U(f, P_n)$.</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (1) 问同时掌握 Stolz 定理法与二项式差伸缩夹逼法（彻底摆脱遗忘定理的风险！）；第 (2)–(3) 问写出 $L(f, P_n) = U(f, P_n) - \frac{a^{k+1}}{n}$，一次性搞定可积判据与下和极限。</p>
      <ol>
        <li><strong>证明幂和渐近极限 $\frac{1}{n^{k+1}}\sum_{j=1}^n j^k \to \frac{1}{k+1}$：</strong>
          <ul>
            <li><em>证法 A（按原卷提示用 Stolz 定理）：</em> 令 $A_n = \sum_{j=1}^n j^k$，分母 $B_n = n^{k+1}$ 严格递增且趋于 $+\infty$。由二项式展开 $B_n - B_{n-1} = n^{k+1} - (n - 1)^{k+1} = (k + 1)n^k + \sum_{r=0}^{k-1} \binom{k+1}{r}(-1)^{k-r} n^r$，上下同除以 $n^k$ 得
            $$\frac{A_n - A_{n-1}}{B_n - B_{n-1}} = \frac{1}{(k + 1) + \sum_{r=0}^{k-1} \binom{k+1}{r}\frac{(-1)^{k-r}}{n^{k-r}}} \xrightarrow{n\to\infty} \frac{1}{k + 1},$$
            由 Stolz 定理立得 $\lim_{n\to\infty} \frac{A_n}{B_n} = \frac{1}{k + 1}$。</li>
            <li><em>证法 B（初等二项式伸缩夹逼 —— 仅用第 1–2 章工具）：</em> 对 $1 \le j \le n$，有 $0 \le (j + 1)^{k+1} - j^{k+1} - (k + 1)j^k = \sum_{r=0}^{k-1}\binom{k+1}{r} j^r \le C_k n^{k-1}$（其中常数 $C_k = 2^{k+1} - k - 2$）。对 $j = 1, \dots, n$ 求和首尾相消得
            $$0 \le (n + 1)^{k+1} - 1 - (k + 1)\sum_{j=1}^n j^k \le C_k n^k.$$
            同除以 $(k + 1)n^{k+1}$，左右两侧极限均为 $\frac{1}{k + 1}$，由夹逼定理即证！</li>
          </ul>
        </li>
        <li><strong>写出等距分割上下和：</strong> 分点 $x_j = \frac{ja}{n}$，步长 $\Delta x_j = \frac{a}{n}$。因 $x^k\ (k \ge 1)$ 在 $[0, a]\ (a > 0)$ 上有界且严格递增，$m_j = \left(\frac{(j-1)a}{n}\right)^k,\ M_j = \left(\frac{ja}{n}\right)^k$，故
        $$U(f, P_n) = \frac{a^{k+1}}{n^{k+1}}\sum_{j=1}^n j^k, \qquad L(f, P_n) = \frac{a^{k+1}}{n^{k+1}}\sum_{i=1}^{n-1} i^k = U(f, P_n) - \frac{a^{k+1}}{n}.$$</li>
        <li><strong>从定义证可积并求积分：</strong> 因 $U(f, P_n) - L(f, P_n) = \frac{a^{k+1}}{n}$，任给 $\varepsilon > 0$ 取正整数 $n > \frac{a^{k+1}}{\varepsilon}$ 即满足 $U(f, P_n) - L(f, P_n) < \varepsilon$，由定理 8.5 知 $f \in \mathcal{R}([0, a])$。再由第 1 问结论知 $U(f, P_n) \to \frac{a^{k+1}}{k + 1}$ 且 $L(f, P_n) = U(f, P_n) - \frac{a^{k+1}}{n} \to \frac{a^{k+1}}{k + 1}$，对 $L(f, P_n) \le \int_0^a x^k\,dx \le U(f, P_n)$ 应用夹逼定理得 $\int_0^a x^k\,dx = \frac{a^{k+1}}{k + 1}$。 $\square$</li>
      </ol>
      <p><em><strong>考官 Feedback 点评（2023–24 Q4(a)）：</strong> 许多考生因忘记 Stolz 定理在第 (1) 问卡壳，掌握上方证法 B 即可做到有备无患；第 (3) 问务必用第 (1) 问极限对上下和夹逼，严禁脱离定义直接写原函数！</em></p>`
    },
    {
      id: "mfc-ch8-q12",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "2022–23 Exam Q6(b) [5 marks] · Sec. 8.1 Darboux Criterion & Subinterval Oscillation Bound",
      sourceTagZh: "2022–23 真题 Q6(b) [5 分] · 8.1 节达布判据与大振幅子区间总长度控制",
      questionEn: String.raw`<p>Consider a bounded function $f$ defined on $[a, b]$, where $-\infty < a < b < \infty$. For each partition $P = \{a = x_0, x_1, \dots, x_n = b\}$ of $[a, b]$, let $\omega_i = M_i - m_i = \sup_{x,y \in [x_{i-1},x_i]} |f(x) - f(y)|$ denote the oscillation of $f$ over $[x_{i-1}, x_i]$ for each $i \in \{1, \dots, n\}$.</p>
      <p>Prove that if $f$ is Riemann integrable on $[a, b]$, then for any real numbers $\varepsilon > 0$ and $\delta > 0$, there exists a partition $P = \{a = x_0, x_1, \dots, x_n = b\}$ such that</p>
      $$\sum_{i \in \{1,\dots,n\}:\ \omega_i > \varepsilon} \Delta x_i < \delta,$$
      <p>where $\Delta x_i = x_i - x_{i-1}$ <em>(with convention that the sum over the empty set equals $0$)</em>. <code>[5 marks]</code></p>`,
      questionZh: String.raw`<p>设 $f$ 为定义在有界闭区间 $[a, b]\ (-\infty < a < b < \infty)$ 上的有界函数。对 $[a, b]$ 的任意分割 $P = \{a = x_0, x_1, \dots, x_n = b\}$，记 $\omega_i = M_i - m_i$ 为 $f$ 在第 $i$ 个子区间 $[x_{i-1}, x_i]$ 上的振幅（$i \in \{1, \dots, n\}$）。</p>
      <p>证明：若 $f$ 在 $[a, b]$ 上黎曼可积，则对任意正实数 $\varepsilon > 0$ 与 $\delta > 0$，必存在分割 $P = \{a = x_0, x_1, \dots, x_n = b\}$ 使得</p>
      $$\sum_{i \in \{1,\dots,n\}:\ \omega_i > \varepsilon} \Delta x_i < \delta,$$
      <p>其中 $\Delta x_i = x_i - x_{i-1}$<em>（约定指标集为空集时求和值为 $0$）</em>。<code>[5 分]</code></p>`,
      hintEn: String.raw`Write $U(f, P) - L(f, P)$ in terms of the non-negative subinterval oscillations $\omega_i$, split the index set according to whether $\omega_i > \varepsilon$, and choose a suitable tolerance built from $\varepsilon$ and $\delta$ in Theorem 8.5.`,
      hintZh: String.raw`先用非负子区间振幅 $\omega_i$ 写出 $U(f, P) - L(f, P)$，按 $\omega_i > \varepsilon$ 是否成立拆分求和指标集作下界放缩，并思考如何用 $\varepsilon$ 与 $\delta$ 组合出代入达布判据（定理 8.5）的正容差。`,
      answerShortEn: String.raw`Choose $P$ with $U(f, P) - L(f, P) = \sum_{i=1}^n \omega_i \Delta x_i < \varepsilon\delta$; then $\varepsilon \sum_{\omega_i > \varepsilon} \Delta x_i \le \sum_{i=1}^n \omega_i \Delta x_i < \varepsilon\delta \implies \sum_{\omega_i > \varepsilon} \Delta x_i < \delta$.`,
      answerShortZh: String.raw`由定理 8.5 取分割 $P$ 使 $\sum_{i=1}^n \omega_i \Delta x_i < \varepsilon\delta$；由非负性得 $\varepsilon \sum_{\omega_i > \varepsilon} \Delta x_i \le \sum_{i=1}^n \omega_i \Delta x_i < \varepsilon\delta$，同除以 $\varepsilon$ 即证。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Combine the two tolerances into a single product tolerance $\eta = \varepsilon\delta > 0$ in Theorem 8.5, then use a Markov/Chebyshev-style lower bound on the non-negative sum $\sum_{i=1}^n \omega_i \Delta x_i$.</p>
      <ol>
        <li><strong>Apply Darboux Criterion with $\eta = \varepsilon\delta$ (Theorem 8.5):</strong> Let $\varepsilon > 0$ and $\delta > 0$ be given, so $\eta := \varepsilon\delta > 0$. Since $f \in \mathcal{R}([a, b])$, Theorem 8.5 furnishes a partition $P = \{x_0, x_1, \dots, x_n\}$ of $[a, b]$ such that
        $$U(f, P) - L(f, P) = \sum_{i=1}^n (M_i - m_i)\Delta x_i = \sum_{i=1}^n \omega_i \Delta x_i < \varepsilon\delta.$$</li>
        <li><strong>Separate the index set $S := \{1 \le i \le n : \omega_i > \varepsilon\}$:</strong>
          <ul>
            <li><em>Case 1 ($S = \emptyset$):</em> By the given empty-sum convention, $\sum_{i \in S} \Delta x_i = 0 < \delta$ holds immediately.</li>
            <li><em>Case 2 ($S \neq \emptyset$):</em> Since $m_i \le M_i$ and $\Delta x_i > 0$, every term $\omega_i \Delta x_i \ge 0$ is non-negative. Dropping the indices $i \notin S$ and using $\omega_i > \varepsilon$ for every $i \in S$ yields
            $$\varepsilon \sum_{i \in S} \Delta x_i < \sum_{i \in S} \omega_i \Delta x_i \le \sum_{i=1}^n \omega_i \Delta x_i = U(f, P) - L(f, P) < \varepsilon\delta.$$
            Dividing both sides by $\varepsilon > 0$ gives $\sum_{i \in S} \Delta x_i < \delta$. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><em><strong>Method Takeaway:</strong> 2022–23 Examiner Feedback noted very few students solved Q6(b), yet the proof is only four lines once you recognise $U(f, P) - L(f, P) = \sum_{i=1}^n \omega_i \Delta x_i$ as a weighted sum of non-negative oscillations and feed $\varepsilon\delta$ into Theorem 8.5!</em></p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 把两个独立正参数 $\varepsilon, \delta$ 相乘合成单一容差 $\eta = \varepsilon\delta > 0$ 喂给达布判据，再利用非负和的“保留大项（Markov 放缩）”技巧一步到位。</p>
      <ol>
        <li><strong>以乘积精度 $\eta = \varepsilon\delta$ 调用达布判据（定理 8.5）：</strong> 任给 $\varepsilon > 0$ 与 $\delta > 0$，则 $\eta := \varepsilon\delta > 0$。因 $f \in \mathcal{R}([a, b])$，由定理 8.5 存在 $[a, b]$ 的分割 $P = \{x_0, x_1, \dots, x_n\}$ 使得
        $$U(f, P) - L(f, P) = \sum_{i=1}^n (M_i - m_i)\Delta x_i = \sum_{i=1}^n \omega_i \Delta x_i < \varepsilon\delta.$$</li>
        <li><strong>按指标集 $S := \{1 \le i \le n : \omega_i > \varepsilon\}$ 是否为空分类放缩：</strong>
          <ul>
            <li><em>情形一（$S = \emptyset$）：</em> 由空集求和约定，$\sum_{i \in S} \Delta x_i = 0 < \delta$ 显然成立。</li>
            <li><em>情形二（$S \neq \emptyset$）：</em> 对一切 $1 \le i \le n$，因 $\omega_i = M_i - m_i \ge 0$ 且 $\Delta x_i > 0$，求和中的每一项均非负。舍去 $i \notin S$ 的非负项，并在 $i \in S$ 上用 $\omega_i > \varepsilon$ 缩小得
            $$\varepsilon \sum_{i \in S} \Delta x_i < \sum_{i \in S} \omega_i \Delta x_i \le \sum_{i=1}^n \omega_i \Delta x_i = U(f, P) - L(f, P) < \varepsilon\delta.$$
            两边同除以正数 $\varepsilon > 0$，即得 $\sum_{i \in S} \Delta x_i < \delta$。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><em><strong>方法总结：</strong> 2022–23 考官反馈指出极少有学生做出此题，但其实它的几何含义非常透明——只要总误差面积 $\sum \omega_i \Delta x_i < \varepsilon\delta$，高度超过 $\varepsilon$ 的那些“坏矩形”底边总长就绝不可能达到 $\delta$！</em></p>`
    }
  ]
};

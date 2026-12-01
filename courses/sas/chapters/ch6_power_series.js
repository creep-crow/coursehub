/* Course: sas | ch6_power_series.js — Lecture Notes Ch 4 (Sec 4.1–4.7, pp. 41–48) */
CourseHub.data("sas").ch6 = {
  id: "ch6",
  number: "Chapter 6 · Notes Ch 4 (Sec 4.1–4.7)",
  titleEn: "Power Series, Cauchy–Hadamard & Taylor Series",
  titleZh: "第 6 章：幂级数、Cauchy–Hadamard 与泰勒展开",
  subtitleEn: "Set & radius of convergence (Lemma 6, Thm 37, Rem 5), boundary-point tests, Cauchy–Hadamard limsup formula & Root/Ratio corollaries (Thm 38–40), power series centered at c & termwise arithmetic (Ex 50), term-by-term differentiability (Def 24, Thm 41), Taylor & Maclaurin uniqueness (Def 25–26, Thm 42), six standard expansions (Sec 4.6), and J1SAS scope boundaries.",
  subtitleZh: "收敛域与收敛半径的存在唯一性（引理 6、定理 37、注 5）、端点逐一检验、Cauchy–Hadamard 上极限公式与根值/比值推论（定理 38–40）、以 c 为中心的幂级数与逐项加乘（例 50）、逐项可微性（定义 24、定理 41）、泰勒与麦克劳林系数唯一性（定义 25–26、定理 42）、六大常用展开式（4.6 节）及 J1SAS 范围界定。",
  examWeight: "每年必考大题（4–8/50 分 · 2023–24 Q2d [8] · 2024–25 Q2h [6] · 2025–26 Q2f [4]）",
  keyTakeaways: [
    {
      en: "Every power series $\\sum_{n=0}^{\\infty} a_n(x-c)^n$ has a unique radius of convergence $R \\in [0, \\infty]$ with $(c-R, c+R) \\subseteq S \\subseteq [c-R, c+R]$ (Thm 37, Rem 5): absolute convergence inside $(c-R, c+R)$, divergence outside $[c-R, c+R]$, and both boundary points $x = c \\pm R$ (when $0 < R < \\infty$) MUST be tested separately.",
      zh: "任意幂级数 $\\sum_{n=0}^{\\infty} a_n(x-c)^n$ 都存在唯一的收敛半径 $R \\in [0, \\infty]$，使 $(c-R, c+R) \\subseteq S \\subseteq [c-R, c+R]$（定理 37、注 5）：开区间 $(c-R, c+R)$ 内绝对收敛，闭区间外发散，而当 $0 < R < \\infty$ 时两个端点 $x = c \\pm R$ 必须分别代入检验。"
    },
    {
      en: "The Cauchy–Hadamard formula $R = 1/\\rho$ with $\\rho = \\limsup_{n\\to\\infty}|a_n|^{1/n}$ ($1/0 = \\infty$, $1/\\infty = 0$) ALWAYS applies (Thm 38). Root and Ratio formulas (Thm 39–40) are only convenient special cases when the ordinary limit exists; when $|a_n|^{1/n}$ oscillates (2024–25 Q2h) or infinitely many $a_n = 0$, $\\limsup$ is indispensable.",
      zh: "柯西–阿达马公式 $R = 1/\\rho$（其中 $\\rho = \\limsup_{n\\to\\infty}|a_n|^{1/n}$，约定 $1/0 = \\infty$、$1/\\infty = 0$）无条件适用（定理 38）。根值/比值公式（定理 39–40）只是普通极限存在时的快捷推论；一旦 $|a_n|^{1/n}$ 振荡（2024–25 Q2h）或存在无穷多个零系数，必须动用 $\\limsup$。"
    },
    {
      en: "Inside $|x-c| < \\min\\{R_1, R_2\\}$, power series centered at the same $c$ can be added termwise and multiplied via the 0-indexed Cauchy product $c_n = \\sum_{k=0}^n a_k b_{n-k}$ (Sec 4.3.1–4.3.2); cancellation can strictly enlarge the resulting radius (Ex 50: $R_1 = R_2 = 0$ yet sum has $R = \\infty$).",
      zh: "在 $|x-c| < \\min\\{R_1, R_2\\}$ 内，同中心 $c$ 的幂级数可逐项相加，并按零起始柯西乘积 $c_n = \\sum_{k=0}^n a_k b_{n-k}$ 逐项相乘（4.3.1–4.3.2 节）；但系数相消可能导致和/积级数的收敛半径严格大于 $\\min\\{R_1, R_2\\}$（例 50：$R_1 = R_2 = 0$ 而和级数 $R = \\infty$）。"
    },
    {
      en: "A power series $f(x) = \\sum_{n=0}^{\\infty} a_n(x-c)^n$ is infinitely differentiable on $(c-R, c+R)$ and $f'(x) = \\sum_{n=1}^{\\infty} n a_n(x-c)^{n-1}$ preserves the exact same radius $R$ (Thm 41, though endpoint convergence may shrink); hence any power series expansion on $(c-R, c+R)$ must have $a_n = f^{(n)}(c)/n!$ (Thm 42).",
      zh: "幂级数 $f(x) = \\sum_{n=0}^{\\infty} a_n(x-c)^n$ 在 $(c-R, c+R)$ 内无穷次可微，且逐项求导后的级数 $\\sum_{n=1}^{\\infty} n a_n(x-c)^{n-1}$ 保持完全相同的收敛半径 $R$（定理 41，但端点收敛性可能丧失）；由此推出若函数在 $(c-R, c+R)$ 上可表为幂级数，则系数必唯一满足 $a_n = f^{(n)}(c)/n!$（定理 42）。"
    },
    {
      en: "Master the 6 standard expansions ($e^x$, $\\sin x$, $\\cos x$, $(1+x)^\\alpha$, $(1\\mp x)^{-1}$, $\\ln(1+x)$) and build new Taylor/Maclaurin series by substitution, arithmetic, and center shifts $x = c + (x-c)$ (Ex 51–54). Proving $f(x)$ equals its Taylor series via remainder $r_m(x)\\to 0$ is explicitly beyond the scope of J1SAS (Notes p. 46).",
      zh: "熟记六大标准展开式（$e^x, \\sin x, \\cos x, (1+x)^\\alpha, (1\\mp x)^{-1}, \\ln(1+x)$），优先用变量代换、四则运算与中心平移 $x = c + (x-c)$ 构造展开式（例 51–54），无需硬算高阶导数。利用余项 $r_m(x)\\to 0$ 判定函数何时等于其泰勒级数在讲义第 46 页明确列为超出 J1SAS 课程范围。"
    }
  ],
  sections: [
    {
      id: "4.1",
      titleEn: "4.1 Power Series, Radius of Convergence & Boundary Behavior (Notes pp. 41–42)",
      titleZh: "4.1 幂级数、收敛半径与端点性态（讲义 pp. 41–42）",
      intuition: {
        en: String.raw`<p>Compare three familiar series that depend on a real variable $x$: the geometric series $\sum_{n=0}^{\infty} x^n$ converges on $(-1, 1)$, the exponential series $\sum_{n=0}^{\infty} \frac{x^n}{n!}$ converges on all of $\mathbb{R}$, and $\sum_{n=0}^{\infty} n! x^n$ converges only at $x = 0$. Notice that none of them converges on a scattered set like $\mathbb{Q}$ or $(-3, -1) \cup (1, 2)$.</p>
        <p>Why is the convergence set $S$ of a <strong>power series</strong> (幂级数) always a symmetric interval around $0$ (up to its two endpoints)? Because once $\sum a_n y^n$ converges at a single nonzero point $y$, its terms stay bounded ($|a_n y^n| \le M$), so shrinking to any $|x| < |y|$ injects an exponential damping factor $(|x|/|y|)^n$ that forces absolute convergence everywhere closer to the origin.</p>`,
        zh: String.raw`<p>先对比三个含实变量 $x$ 的经典级数：等比级数 $\sum_{n=0}^{\infty} x^n$ 在 $(-1, 1)$ 上收敛，指数级数 $\sum_{n=0}^{\infty} \frac{x^n}{n!}$ 在整个 $\mathbb{R}$ 上收敛，而 $\sum_{n=0}^{\infty} n! x^n$ 只在 $x = 0$ 一点收敛。它们的收敛点集绝不会是像有理数集 $\mathbb{Q}$ 或两段分离区间 $(-3, -1) \cup (1, 2)$ 那样支离破碎的集合。</p>
        <p>为什么<strong>幂级数（power series）</strong>的收敛集合 $S$ 必然是以原点为中心的对称区间（至多差两个端点）？核心机理在于指数压制：只要级数在某非零点 $y$ 处收敛，通项必有界（$|a_n y^n| \le M$）；于是对任意更靠近原点的 $|x| < |y|$，多出来的公比因子 $(|x|/|y|)^n$ 立刻按几何级数速率将通项压成绝对收敛。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Power Series, Set of Convergence S & Example 46 (Notes p. 41)",
          labelZh: "幂级数、收敛域 S 与例 46（讲义 p. 41）",
          contentEn: String.raw`<p>A <strong>power series</strong> (about $0$) is a series of the form</p>
          $$\sum_{n=0}^{\infty} a_n x^n = a_0 + a_1 x + a_2 x^2 + \cdots,$$
          <p>where $\{a_n\}_{n=0}^{\infty} \subset \mathbb{R}$ is a fixed sequence of real coefficients and $x \in \mathbb{R}$ is a real variable (with the standard convention $x^0 := 1$ even at $x = 0$, so the $n = 0$ term is always $a_0$).</p>
          <ul>
            <li><strong>Set of Convergence / Convergence Interval ($S$, Notes p. 41):</strong>
            $$S := \{x \in \mathbb{R} : \sum_{n=0}^{\infty} a_n x^n \text{ converges}\}.$$
            Note that $S \neq \emptyset$ for every power series, because at $x = 0$ the series reduces to $a_0 + 0 + 0 + \cdots = a_0$, so $0 \in S$ always holds.</li>
            <li><strong>Example 46 (Notes p. 41):</strong> For the geometric power series $\sum_{n=0}^{\infty} x^n$ (with $a_n = 1$ for all $n \ge 0$), the series converges if and only if $|x| < 1$ (Section 3.1, Example 35), so $S = (-1, 1)$.</li>
          </ul>`,
          contentZh: String.raw`<p>（以 $0$ 为中心的）<strong>幂级数（power series）</strong>是指形如</p>
          $$\sum_{n=0}^{\infty} a_n x^n = a_0 + a_1 x + a_2 x^2 + \cdots$$
          <p>的函数项级数，其中 $\{a_n\}_{n=0}^{\infty} \subset \mathbb{R}$ 为给定的实系数数列，$x \in \mathbb{R}$ 为实变量（按标准约定在 $x = 0$ 处也取 $x^0 := 1$，使 $n = 0$ 项恒为常数 $a_0$）。</p>
          <ul>
            <li><strong>收敛域 / 收敛区间（set of convergence / convergence interval $S$，讲义 p. 41）：</strong>
            $$S := \{x \in \mathbb{R} : \sum_{n=0}^{\infty} a_n x^n \text{ 收敛}\}.$$
            对任意幂级数恒有 $0 \in S$（代入 $x = 0$ 得 $a_0 + 0 + 0 + \cdots = a_0$），故 $S \neq \emptyset$ 永非空集。</li>
            <li><strong>例 46（讲义 p. 41）：</strong> 对几何幂级数 $\sum_{n=0}^{\infty} x^n$（所有 $a_n = 1$），由第 4 章例 35 知级数收敛当且仅当 $|x| < 1$，故 $S = (-1, 1)$。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Why 0-indexed &amp; common trap:</strong> Unlike general numeric series in Chapters 4–5 (which J1SAS indexes from $n = 1$), power series start at $n = 0$ so constant polynomials $a_0$ are included naturally. Always check the starting index: if a series is written $\sum_{n=1}^{\infty} a_n x^n$, it simply means $a_0 = 0$, and $0 \in S$ still holds.</p>`,
          noteZh: String.raw`<p><strong>为何从 $0$ 起始及常见误区：</strong> 与第 4–5 章一般常数项级数自 $n = 1$ 起不同，幂级数自 $n = 0$ 起始以便包含常数项 $a_0$。若题干写成 $\sum_{n=1}^{\infty} a_n x^n$，等价于约定 $a_0 = 0$，依然恒有 $0 \in S$；计算比值或展开系数时切勿把起始指标看错。</p>`
        },
        {
          type: "lemma",
          labelEn: "Lemma 6 & Theorem 37 (Absolute Convergence Disk & Radius of Convergence R, Notes pp. 41–42)",
          labelZh: "引理 6 与定理 37（绝对收敛盘与收敛半径 R 的存在唯一性，讲义 pp. 41–42）",
          contentEn: String.raw`<ul>
            <li><strong>Lemma 6 (Notes p. 41):</strong> Consider the power series $\sum_{n=0}^{\infty} a_n x^n$. If $\sum_{n=0}^{\infty} a_n y^n$ converges for some $y \neq 0$, then for every $x \in \mathbb{R}$ satisfying $|x| < |y|$, the series $\sum_{n=0}^{\infty} a_n x^n$ <strong>converges absolutely</strong>.</li>
            <li><strong>Theorem 37 (Existence &amp; Uniqueness of Radius of Convergence, Notes p. 42):</strong> Given any power series $\sum_{n=0}^{\infty} a_n x^n$, there exists a <strong>unique</strong> constant $R \in [0, \infty]$ such that for all $x \in \mathbb{R}$:
              <ol>
                <li>if $|x| < R$, then $\sum_{n=0}^{\infty} a_n x^n$ converges (in fact, <strong>converges absolutely</strong>);</li>
                <li>if $|x| > R$, then $\sum_{n=0}^{\infty} a_n x^n$ <strong>diverges</strong>.</li>
              </ol>
              We call $R$ the <strong>radius of convergence</strong> (收敛半径) of $\sum_{n=0}^{\infty} a_n x^n$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>引理 6（讲义 p. 41）：</strong> 考虑幂级数 $\sum_{n=0}^{\infty} a_n x^n$。若对某个 $y \neq 0$，级数 $\sum_{n=0}^{\infty} a_n y^n$ 收敛，则对一切满足 $|x| < |y|$ 的 $x \in \mathbb{R}$，级数 $\sum_{n=0}^{\infty} a_n x^n$ 必<strong>绝对收敛</strong>。</li>
            <li><strong>定理 37（收敛半径的存在唯一性，讲义 p. 42）：</strong> 对任意幂级数 $\sum_{n=0}^{\infty} a_n x^n$，必存在<strong>唯一</strong>常数 $R \in [0, \infty]$，使得对一切 $x \in \mathbb{R}$：
              <ol>
                <li>若 $|x| < R$，则 $\sum_{n=0}^{\infty} a_n x^n$ 收敛（事实上<strong>绝对收敛</strong>）；</li>
                <li>若 $|x| > R$，则 $\sum_{n=0}^{\infty} a_n x^n$ <strong>发散</strong>。</li>
              </ol>
              常数 $R$ 称为该幂级数的<strong>收敛半径（radius of convergence）</strong>。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Part I — Proof of Lemma 6 (Notes p. 41):</strong></p>
          <ol>
            <li><strong>Bound on terms at $y$:</strong> Since $\sum_{n=0}^{\infty} a_n y^n$ converges, the null test (Sec. 3.1.1) implies $a_n y^n \to 0$ as $n \to \infty$. Every convergent sequence is bounded (Theorem 11), so there exists $M > 0$ such that $|a_n y^n| \le M$ for all $n \ge 0$.</li>
            <li><strong>Geometric domination for $|x| < |y|$:</strong> Since $y \neq 0$, rewrite $|a_n x^n|$ using $r := \frac{|x|}{|y|} \in [0, 1)$:
            $$|a_n x^n| = |a_n y^n| \cdot \left(\frac{|x|}{|y|}\right)^n \le M r^n \qquad (\forall n \ge 0).$$</li>
            <li><strong>Comparison test:</strong> Because $0 \le r < 1$, the geometric series $\sum_{n=0}^{\infty} M r^n$ converges. By the Comparison Test (Theorem 23), $\sum_{n=0}^{\infty} |a_n x^n|$ converges, i.e., $\sum_{n=0}^{\infty} a_n x^n$ converges absolutely. $\square$</li>
          </ol>
          <p><strong>Part II — Proof of Theorem 37 (Existence &amp; Uniqueness, Notes pp. 41–42):</strong></p>
          <ol>
            <li><strong>Case 1 ($S = \{0\}$):</strong> If $\sum_{n=0}^{\infty} a_n x^n$ converges only at $x = 0$, set $R := 0$. Then $|x| > 0$ implies divergence, while $|x| < 0$ is vacuously true (no real $x$ satisfies $|x| < 0$).</li>
            <li><strong>Case 2 ($\exists y \neq 0$ in $S$):</strong> Define the nonempty set $E := \{|y| : y \neq 0,\ \sum_{n=0}^{\infty} a_n y^n \text{ converges}\} \subseteq (0, \infty)$.
              <ul>
                <li><em>Subcase 2(a) ($E$ is unbounded above):</em> Set $R := \infty$. For any $x \in \mathbb{R}$, unboundedness of $E$ gives some $|y| \in E$ with $|x| < |y|$. By Lemma 6, $\sum_{n=0}^{\infty} a_n x^n$ converges absolutely for all $x \in \mathbb{R}$ (and $|x| > \infty$ is vacuous).</li>
                <li><em>Subcase 2(b) ($E$ is bounded above):</em> By the Completeness Axiom of $\mathbb{R}$ (Def. 12), $R := \sup E$ exists in $(0, \infty)$ (strictly positive since $E$ contains some $|y| > 0$).
                  <ul>
                    <li>If $|x| < R = \sup E$, then $|x|$ is not an upper bound of $E$, so there exists $|y| \in E$ with $|x| < |y|$; Lemma 6 yields absolute convergence at $x$.</li>
                    <li>If $|x| > R = \sup E$, then $|x| \notin E$ (and $x \neq 0$), so by definition of $E$, $\sum_{n=0}^{\infty} a_n x^n$ diverges.</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li><strong>Uniqueness of $R$:</strong> Suppose $R_1, R_2 \in [0, \infty]$ both satisfy (1)–(2) and $R_1 < R_2$. Pick any real number $x$ with $R_1 < x < R_2$ (which exists by denseness / Archimedean property, even if $R_2 = \infty$). Then $|x| > R_1$ forces $\sum a_n x^n$ to diverge, whereas $|x| < R_2$ forces it to converge—a contradiction. Hence $R$ is unique. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>第一部分 —— 引理 6 的证明（讲义 p. 41）：</strong></p>
          <ol>
            <li><strong>利用收敛必趋零得到通项有界：</strong> 因 $\sum_{n=0}^{\infty} a_n y^n$ 收敛，由项趋零判别法（3.1.1 节）知 $a_n y^n \to 0$。收敛数列必有界（定理 11），故存在常数 $M > 0$，使对一切 $n \ge 0$ 有 $|a_n y^n| \le M$。</li>
            <li><strong>对 $|x| < |y|$ 构造等比控制项：</strong> 因 $y \neq 0$，令 $r := \frac{|x|}{|y|} \in [0, 1)$，于是对一切 $n \ge 0$：
            $$|a_n x^n| = |a_n y^n| \cdot \left(\frac{|x|}{|y|}\right)^n \le M r^n.$$</li>
            <li><strong>比较判别法收尾：</strong> 因 $0 \le r < 1$，等比级数 $\sum_{n=0}^{\infty} M r^n$ 收敛。由比较判别法（定理 23）知 $\sum_{n=0}^{\infty} |a_n x^n|$ 收敛，即 $\sum_{n=0}^{\infty} a_n x^n$ 绝对收敛。 $\square$</li>
          </ol>
          <p><strong>第二部分 —— 定理 37（存在性与唯一性，讲义 pp. 41–42）：</strong></p>
          <ol>
            <li><strong>情形 1（仅在 $x = 0$ 收敛）：</strong> 取 $R := 0$。则一切 $|x| > 0$ 处级数均发散，而满足 $|x| < 0$ 的实数不存在，条件 (1) 空真成立。</li>
            <li><strong>情形 2（存在非零收敛点 $y \neq 0$）：</strong> 构造非空正数集 $E := \{|y| : y \neq 0,\ \sum_{n=0}^{\infty} a_n y^n \text{ 收敛}\} \subseteq (0, \infty)$。
              <ul>
                <li><em>子情形 2(a)（$E$ 无上界）：</em> 取 $R := \infty$。对任意 $x \in \mathbb{R}$，由 $E$ 无上界知存在 $|y| \in E$ 满足 $|x| < |y|$，由引理 6 得级数在 $x$ 处绝对收敛（条件 (2) 空真）。</li>
                <li><em>子情形 2(b)（$E$ 有上界）：</em> 由实数完备性公理（定义 12），上确界 $R := \sup E$ 存在且属于 $(0, \infty)$（因 $E$ 含正数 $|y| > 0$）。
                  <ul>
                    <li>若 $|x| < R = \sup E$，则 $|x|$ 非 $E$ 的上界，故必存在 $|y| \in E$ 使 $|x| < |y|$，由引理 6 得级数在 $x$ 处绝对收敛；</li>
                    <li>若 $|x| > R = \sup E$，则 $|x| \notin E$ 且 $x \neq 0$，由 $E$ 的定义立知级数在 $x$ 处发散。</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li><strong>半径 $R$ 的唯一性：</strong> 若 $R_1, R_2 \in [0, \infty]$ 均满足 (1)–(2) 且 $R_1 < R_2$，取实数 $x$ 满足 $R_1 < x < R_2$（即便 $R_2 = \infty$ 也可取 $x = R_1 + 1$）。由 $|x| > R_1$ 级数发散，由 $|x| < R_2$ 级数又收敛，矛盾！故 $R$ 唯一。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>What Theorem 37 rules out &amp; frequent pitfall:</strong> Theorem 37 makes it impossible for $\sum a_n x^n$ to converge at $x = -3$ and diverge at $x = 2$ (since $|2| < |-3|$). Conversely, by contrapositive, diverging at $x = 2$ forces divergence for all $|x| > 2$. <em>Caution:</em> Lemma 6 strictly requires $|x| < |y|$—convergence at $y = -3$ says NOTHING about the mirror point $x = +3$!</p>`,
          noteZh: String.raw`<p><strong>定理 37 排除了什么及高频易错点：</strong> 定理 37 彻底排除了“收敛点集带空洞”的可能——例如幂级数 $\sum a_n x^n$ 绝不可能在 $x = -3$ 处收敛却在 $x = 2$ 处发散（因为 $|2| < |-3|$）；逆否命题则表明在 $x = 2$ 处发散就必在一切 $|x| > 2$ 处发散。<em>警惕：</em>引理 6 严格要求 $|x| < |y|$，在 $y = -3$ 处收敛绝不保证对称点 $x = +3$ 收敛！</p>`
        },
        {
          type: "remark",
          labelEn: "Remark 5 & Example 47 (Convergence Interval & All Four Endpoint Behaviors, Notes p. 42)",
          labelZh: "注 5 与例 47（收敛区间结构与四种端点组合总览，讲义 p. 42）",
          contentEn: String.raw`<p><strong>Remark 5 (Notes p. 42):</strong> By Theorem 37, the convergence set $S$ always satisfies</p>
          $$(-R, R) \subseteq S \subseteq [-R, R],$$
          <p>with <strong>absolute convergence</strong> on $(-R, R)$. In particular, $S$ is always an interval (interpreting $(-0, 0) = \emptyset$ with $S = \{0\}$ when $R = 0$, and $S = (-\infty, \infty) = \mathbb{R}$ when $R = \infty$), which justifies calling $S$ the <strong>convergence interval</strong>.</p>
          <p><strong>Example 47 (Everything Can Happen at the Boundary, Notes p. 42):</strong> Consider $\sum_{n=1}^{\infty} \frac{x^n}{n}$:</p>
          <ul>
            <li>For $|x| > 1$, the even subsequence satisfies $\frac{x^{2n}}{2n} = \frac{1}{2}\frac{(x^2)^n}{n} \to \infty$ (exponential growth beats polynomial growth, Example 26(iii)), so $x^n/n \not\to 0$ and the series diverges by the null test.</li>
            <li>For $0 < |x| < 1$, $\left|\frac{x^n}{n}\right| \le |x|^n$, so it converges absolutely by comparison with $\sum |x|^n$. Hence $R = 1$.</li>
            <li><em>Boundary $x = 1$:</em> $\sum_{n=1}^{\infty} \frac{1}{n}$ is the harmonic series, which <strong>diverges</strong>.</li>
            <li><em>Boundary $x = -1$:</em> $\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$ is the alternating harmonic series, which <strong>converges conditionally</strong> (Leibniz test, Thm. 35). Thus $S = [-1, 1)$.</li>
          </ul>
          <table class="step-table">
            <thead>
              <tr><th>Power Series (all with $R = 1$)</th><th>At $x = -1$</th><th>At $x = +1$</th><th>Convergence Interval $S$</th></tr>
            </thead>
            <tbody>
              <tr><td>$\sum_{n=0}^{\infty} x^n$ (Ex. 46)</td><td>Diverges (null test)</td><td>Diverges (null test)</td><td>$(-1, 1)$ (open)</td></tr>
              <tr><td>$\sum_{n=1}^{\infty} \frac{x^n}{n}$ (Ex. 47)</td><td>Conditionally converges</td><td>Diverges (harmonic)</td><td>$[-1, 1)$ (left-closed)</td></tr>
              <tr><td>$\sum_{n=1}^{\infty} \frac{(-1)^n x^n}{n}$</td><td>Diverges (harmonic)</td><td>Conditionally converges</td><td>$(-1, 1]$ (right-closed)</td></tr>
              <tr><td>$\sum_{n=1}^{\infty} \frac{x^n}{n^2}$</td><td>Absolutely converges</td><td>Absolutely converges</td><td>$[-1, 1]$ (closed)</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p><strong>注 5（收敛区间，讲义 p. 42）：</strong> 由定理 37 立得收敛域 $S$ 必被夹在两个区间之间：</p>
          $$(-R, R) \subseteq S \subseteq [-R, R],$$
          <p>且在开区间 $(-R, R)$ 内<strong>绝对收敛</strong>。特别地，$S$ 永远是一个区间（当 $R = 0$ 时退化为单点区间 $S = \{0\}$，当 $R = \infty$ 时为 $S = (-\infty, \infty) = \mathbb{R}$），这正是将其称为<strong>收敛区间（convergence interval）</strong>的由来。</p>
          <p><strong>例 47（边界处一切情形皆可能发生，讲义 p. 42）：</strong> 考察 $\sum_{n=1}^{\infty} \frac{x^n}{n}$：</p>
          <ul>
            <li>当 $|x| > 1$ 时，取偶数项子列 $\frac{x^{2n}}{2n} = \frac{1}{2}\frac{(x^2)^n}{n} \to \infty$（由例 26(iii) 指数增长压倒多项式），故 $x^n/n \not\to 0$，由项趋零判别法发散；</li>
            <li>当 $0 < |x| < 1$ 时，$\left|\frac{x^n}{n}\right| \le |x|^n$，与收敛等比级数比较知绝对收敛。综上 $R = 1$。</li>
            <li><em>右端点 $x = 1$：</em> 化为调和级数 $\sum_{n=1}^{\infty} \frac{1}{n}$，<strong>发散</strong>；</li>
            <li><em>左端点 $x = -1$：</em> 化为交错调和级数 $\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$，由莱布尼茨判别法（定理 35）<strong>条件收敛</strong>。因此 $S = [-1, 1)$。</li>
          </ul>
          <table class="step-table">
            <thead>
              <tr><th>幂级数（收敛半径均为 $R = 1$）</th><th>左端点 $x = -1$</th><th>右端点 $x = +1$</th><th>收敛区间 $S$</th></tr>
            </thead>
            <tbody>
              <tr><td>$\sum_{n=0}^{\infty} x^n$（例 46）</td><td>发散（项趋零法）</td><td>发散（项趋零法）</td><td>$(-1, 1)$（开区间）</td></tr>
              <tr><td>$\sum_{n=1}^{\infty} \frac{x^n}{n}$（例 47）</td><td>条件收敛</td><td>发散（调和级数）</td><td>$[-1, 1)$（左闭右开）</td></tr>
              <tr><td>$\sum_{n=1}^{\infty} \frac{(-1)^n x^n}{n}$</td><td>发散（调和级数）</td><td>条件收敛</td><td>$(-1, 1]$（左开右闭）</td></tr>
              <tr><td>$\sum_{n=1}^{\infty} \frac{x^n}{n^2}$</td><td>绝对收敛</td><td>绝对收敛</td><td>$[-1, 1]$（闭区间）</td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<p><strong>Common Error $\to$ Why It Loses Marks $\to$ Correct Workflow (2023–24 Q2d Feedback):</strong> Stopping after finding $R = 1/2$ and writing $S = (-1/2, 1/2)$ without testing $x = \pm 1/2$ automatically drops endpoint marks (often 3–4 of 8 marks). Whenever $0 < R < \infty$, ALWAYS substitute <strong>both</strong> $x = c - R$ and $x = c + R$ separately and apply Chapter 5 numeric series tests (null test, $p$-series, comparison, Leibniz) to each.</p>`,
          noteZh: String.raw`<p><strong>常见错误 $\to$ 扣分原因 $\to$ 正确流程（2023–24 Q2d 考官反馈）：</strong> 算出收敛半径 $R = 1/2$ 后直接写 $S = (-1/2, 1/2)$ 而跳过端点检验，会直接丢掉端点分（8 分大题中往往占 3–4 分）。只要 $0 < R < \infty$，必须把 $x = c - R$ 与 $x = c + R$ <strong>分别代入原级数</strong>，逐一调用第 5 章常数项级数判别法（项趋零、$p$-级数、比较法、莱布尼茨法）定论。</p>`
        }
      ]
    },
    {
      id: "4.2",
      titleEn: "4.2 Cauchy–Hadamard Theorem, Root & Ratio Formulas (Notes pp. 42–43)",
      titleZh: "4.2 柯西–阿达马定理、根值公式与比值公式（讲义 pp. 42–43）",
      intuition: {
        en: String.raw`<p>Theorem 37 tells us that a radius $R$ exists, but how do we compute $R$ directly from the coefficients $\{a_n\}$? Think of comparing $|a_n x^n|$ against a geometric series $q^n$: we need $|a_n|^{1/n} |x|$ to stay strictly below $1$ eventually, so $|x|$ must beat the largest asymptotic size of $|a_n|^{1/n}$.</p>
        <p>Now consider the 2024–25 Q2(h) series $\sum_{n=1}^{\infty} \frac{(3 + (-1)^n)^n}{n} x^n$: for even $n$, $|a_n|^{1/n} \to 4$, while for odd $n$, $|a_n|^{1/n} \to 2$. The ordinary limit does not exist at all, yet the faster-growing even terms ($4^n$) alone trigger divergence once $|x| > 1/4$. That is why the <strong>upper limit</strong> $\rho = \limsup_{n\to\infty} |a_n|^{1/n}$—never $\liminf$ and not merely $\lim$—gives the universal formula $R = 1/\rho$.</p>`,
        zh: String.raw`<p>定理 37 保证了收敛半径 $R$ 的存在性，但如何由系数 $\{a_n\}$ 直接算出 $R$？本质上是拿 $|a_n x^n|$ 与等比级数 $q^n$ 赛跑：要让级数收敛，必须使 $|a_n|^{1/n}|x|$ 最终被压在严格小于 $1$ 的常数下方，因此 $|x|$ 必须压过 $|a_n|^{1/n}$ 的最大渐近增速。</p>
        <p>看 2024–25 真题 Q2(h) 的级数 $\sum_{n=1}^{\infty} \frac{(3 + (-1)^n)^n}{n} x^n$：偶数项满足 $|a_n|^{1/n} \to 4$，奇数项满足 $|a_n|^{1/n} \to 2$，普通极限根本不存在！然而只要 $|x| > 1/4$，增长更快的偶数项（$4^n$）就足以把级数炸散。这正是为什么决定 $R = 1/\rho$ 的必然是<strong>上极限</strong> $\rho = \limsup_{n\to\infty}|a_n|^{1/n}$——而非下极限，也不仅限于普通极限。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 38 (Cauchy–Hadamard Theorem, Notes pp. 42–43)",
          labelZh: "定理 38（柯西–阿达马定理，讲义 pp. 42–43）",
          contentEn: String.raw`<p>Consider any power series $\sum_{n=0}^{\infty} a_n x^n$ with real coefficients $\{a_n\}$. Define</p>
          $$\rho := \limsup_{n\to\infty} |a_n|^{1/n} \in [0, \infty].$$
          <p>Then the radius of convergence $R$ of $\sum_{n=0}^{\infty} a_n x^n$ is given by</p>
          $$R = \frac{1}{\rho}, \qquad \text{with the conventions } \frac{1}{0} := \infty \text{ and } \frac{1}{\infty} := 0.$$`,
          contentZh: String.raw`<p>对任意实系数幂级数 $\sum_{n=0}^{\infty} a_n x^n$，令</p>
          $$\rho := \limsup_{n\to\infty} |a_n|^{1/n} \in [0, \infty].$$
          <p>则该幂级数的收敛半径 $R$ 精确等于</p>
          $$R = \frac{1}{\rho}, \qquad \text{并约定 } \frac{1}{0} := \infty,\ \frac{1}{\infty} := 0.$$`,
          proofEn: String.raw`<p><strong>Complete Three-Case Proof of Theorem 38 (Notes pp. 42–43, with Case 2 &amp; Case 3 details completed):</strong></p>
          <ol>
            <li><strong>Case 1 ($\rho = 0 \implies R = \infty$):</strong> Fix any $x \in \mathbb{R}$. Since $|a_n|^{1/n} \ge 0$ for all $n \ge 1$, we have
            $$0 \le \liminf_{n\to\infty} |a_n|^{1/n} \le \limsup_{n\to\infty} |a_n|^{1/n} = 0,$$
            so by Theorem 22, $\lim_{n\to\infty} |a_n|^{1/n} = 0$. Therefore $\lim_{n\to\infty} |a_n x^n|^{1/n} = |x| \cdot 0 = 0 < 1$. By the Root Test (Theorem 34), $\sum_{n=0}^{\infty} |a_n x^n|$ converges, so $\sum_{n=0}^{\infty} a_n x^n$ converges absolutely for every $x \in \mathbb{R}$. Hence $R = \infty = \frac{1}{0}$.</li>
            <li><strong>Case 2 ($\rho = \infty \implies R = 0$):</strong> Since $\limsup_{n\to\infty} |a_n|^{1/n} = \infty$, there exists a subsequence $\{|a_{n_i}|^{1/n_i}\}$ such that $\lim_{i\to\infty} |a_{n_i}|^{1/n_i} = \infty$. Fix any $x \neq 0$. Then there exists $K \in \mathbb{N}$ such that $|a_{n_i}|^{1/n_i} > \frac{1}{|x|}$ for all $i \ge K$, whence
            $$|a_{n_i} x^{n_i}| = \left(|a_{n_i}|^{1/n_i} |x|\right)^{n_i} > 1^{n_i} = 1 \qquad (\forall i \ge K).$$
            Thus $a_n x^n \not\to 0$ as $n \to \infty$, so by the <strong>null test</strong> (Sec. 3.1.1), $\sum_{n=0}^{\infty} a_n x^n$ <strong>diverges</strong> for every $x \neq 0$. Hence $R = 0 = \frac{1}{\infty}$. <em>(Note: Notes p. 43 writes "does not converge absolutely" here; in fact $|a_{n_i} x^{n_i}| > 1$ violates the null test and directly gives outright divergence, which is what $R = 0$ requires.)</em></li>
            <li><strong>Case 3 ($\rho \in (0, \infty) \implies R = \frac{1}{\rho}$):</strong>
              <ul>
                <li><em>Part 3(a) (Absolute convergence for $|x| < \frac{1}{\rho}$):</em> If $x = 0$, the series trivially converges absolutely. If $0 < |x| < \frac{1}{\rho}$, then $\frac{1}{|x|} > \rho$; setting $\epsilon := \frac{1}{2}\left(\frac{1}{|x|} - \rho\right) > 0$ gives $\rho + \epsilon = \frac{1}{2}\left(\rho + \frac{1}{|x|}\right) < \frac{1}{|x|}$, hence $|x| < \frac{1}{\rho + \epsilon}$ (this resolves the "(Why?)" step on Notes p. 43; see Lecture Exercise 1). Since $\rho = \lim_{n\to\infty}\sup_{k\ge n}|a_k|^{1/k}$, there exists $N \ge 1$ such that for all $n \ge N$,
                $$|a_n|^{1/n} \le \sup_{k\ge n} |a_k|^{1/k} < \rho + \frac{\epsilon}{2}.$$
                Multiplying by $|x| < \frac{1}{\rho + \epsilon}$ gives
                $$|a_n x^n|^{1/n} = |a_n|^{1/n} |x| < \frac{\rho + \epsilon/2}{\rho + \epsilon} =: q < 1 \qquad (\forall n \ge N).$$
                By the Cauchy Test (Theorem 33), $\sum_{n=0}^{\infty} |a_n x^n|$ converges, so $\sum_{n=0}^{\infty} a_n x^n$ converges absolutely for all $|x| < \frac{1}{\rho}$.</li>
                <li><em>Part 3(b) (Divergence for $|x| > \frac{1}{\rho}$):</em> Since $|x| > \frac{1}{\rho}$, we have $\frac{1}{|x|} < \rho$; setting $\epsilon := \frac{1}{2}\left(\rho - \frac{1}{|x|}\right) \in (0, \rho)$ ensures $\rho - \epsilon = \frac{1}{2}\left(\rho + \frac{1}{|x|}\right) > \frac{1}{|x|} > 0$, so $|x| > \frac{1}{\rho - \epsilon} > 0$. By the subsequential property of $\limsup$ (Sec. 2.12), there exists a subsequence $\{|a_{n_i}|^{1/n_i}\}$ converging to $\rho$, hence some $I \in \mathbb{N}$ such that $|a_{n_i}|^{1/n_i} > \rho - \epsilon$ for all $i \ge I$. Then
                $$|a_{n_i} x^{n_i}|^{1/n_i} = |a_{n_i}|^{1/n_i}|x| > (\rho - \epsilon)\cdot\frac{1}{\rho - \epsilon} = 1 \implies |a_{n_i} x^{n_i}| > 1 \qquad (\forall i \ge I).$$
                Hence $a_n x^n \not\to 0$, so $\sum_{n=0}^{\infty} a_n x^n$ diverges by the null test.</li>
              </ul>
              By uniqueness in Theorem 37, $R = \frac{1}{\rho}$. $\square$
            </li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 38 三情形完整严格证明（讲义 pp. 42–43，补全情形 2 与情形 3 细节）：</strong></p>
          <ol>
            <li><strong>情形 1（$\rho = 0 \implies R = \infty$）：</strong> 固定任意 $x \in \mathbb{R}$。因 $|a_n|^{1/n} \ge 0$，有
            $$0 \le \liminf_{n\to\infty} |a_n|^{1/n} \le \limsup_{n\to\infty} |a_n|^{1/n} = 0,$$
            由定理 22 知 $\lim_{n\to\infty}|a_n|^{1/n} = 0$，从而 $\lim_{n\to\infty}|a_n x^n|^{1/n} = |x|\cdot 0 = 0 < 1$。由根值判别法（定理 34）知 $\sum_{n=0}^{\infty}|a_n x^n|$ 收敛，即原级数对一切 $x \in \mathbb{R}$ 绝对收敛，故 $R = \infty = \frac{1}{0}$。</li>
            <li><strong>情形 2（$\rho = \infty \implies R = 0$）：</strong> 由上极限定义，存在子列 $\{|a_{n_i}|^{1/n_i}\}$ 满足 $\lim_{i\to\infty}|a_{n_i}|^{1/n_i} = \infty$。任取 $x \neq 0$，存在 $K \in \mathbb{N}$ 使对一切 $i \ge K$ 有 $|a_{n_i}|^{1/n_i} > \frac{1}{|x|}$，从而
            $$|a_{n_i} x^{n_i}| = \left(|a_{n_i}|^{1/n_i} |x|\right)^{n_i} > 1 \qquad (\forall i \ge K).$$
            故 $a_n x^n \not\to 0$，由<strong>项趋零判别法</strong>（3.1.1 节）知 $\sum_{n=0}^{\infty} a_n x^n$ 对一切 $x \neq 0$ <strong>发散</strong>，即 $R = 0 = \frac{1}{\infty}$。<em>（注：讲义 p. 43 此处写作“does not converge absolutely”，实际上 $|a_{n_i} x^{n_i}| > 1$ 直接违背项趋零条件，推出的是更强且证明 $R=0$ 所需的“直接发散”。）</em></li>
            <li><strong>情形 3（$\rho \in (0, \infty) \implies R = \frac{1}{\rho}$）：</strong>
              <ul>
                <li><em>第 3(a) 步（$|x| < \frac{1}{\rho}$ 时绝对收敛）：</em> 若 $x = 0$ 显然成立；若 $0 < |x| < \frac{1}{\rho}$，则 $\frac{1}{|x|} > \rho$，取 $\epsilon := \frac{1}{2}\left(\frac{1}{|x|} - \rho\right) > 0$，即得 $\rho + \epsilon < \frac{1}{|x|}$，亦即 $|x| < \frac{1}{\rho + \epsilon}$（补全讲义 p. 43 留白 “(Why?)”，详见讲义练习 1）。由 $\rho = \lim_{n\to\infty}\sup_{k\ge n}|a_k|^{1/k}$，存在 $N \ge 1$ 使对一切 $n \ge N$ 有
                $$|a_n|^{1/n} \le \sup_{k\ge n} |a_k|^{1/k} < \rho + \frac{\epsilon}{2}.$$
                两边同乘 $|x| < \frac{1}{\rho + \epsilon}$ 得
                $$|a_n x^n|^{1/n} = |a_n|^{1/n} |x| < \frac{\rho + \epsilon/2}{\rho + \epsilon} =: q < 1 \qquad (\forall n \ge N).$$
                由柯西根值判别法（定理 33）知 $\sum_{n=0}^{\infty}|a_n x^n|$ 收敛，即原级数在 $|x| < \frac{1}{\rho}$ 上绝对收敛。</li>
                <li><em>第 3(b) 步（$|x| > \frac{1}{\rho}$ 时发散）：</em> 因 $|x| > \frac{1}{\rho}$，有 $\frac{1}{|x|} < \rho$；取 $\epsilon := \frac{1}{2}\left(\rho - \frac{1}{|x|}\right) \in (0, \rho)$，则 $\rho - \epsilon > \frac{1}{|x|} > 0$，即 $|x| > \frac{1}{\rho - \epsilon} > 0$。由上极限的子列刻画（2.12 节），存在子列 $|a_{n_i}|^{1/n_i} \to \rho$，故存在 $I \in \mathbb{N}$ 使对一切 $i \ge I$ 有 $|a_{n_i}|^{1/n_i} > \rho - \epsilon$。于是
                $$|a_{n_i} x^{n_i}|^{1/n_i} = |a_{n_i}|^{1/n_i}|x| > (\rho - \epsilon)\cdot\frac{1}{\rho - \epsilon} = 1 \implies |a_{n_i} x^{n_i}| > 1 \qquad (\forall i \ge I),$$
                故 $a_n x^n \not\to 0$，由项趋零判别法发散。</li>
              </ul>
              结合定理 37 中收敛半径的唯一性，得 $R = \frac{1}{\rho}$。 $\square$
            </li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why Theorem 38 never fails:</strong> Because $|a_n|^{1/n} \ge 0$ for all $n \ge 1$, the upper limit $\rho = \limsup_{n\to\infty}|a_n|^{1/n}$ ALWAYS exists in $[0, \infty]$ (Theorem 21). Even if infinitely many coefficients $a_n$ are $0$ (so $|a_n|^{1/n} = 0$ on those indices), the upper limit simply picks up the dominant nonzero subsequence.</p>`,
          noteZh: String.raw`<p><strong>为何定理 38 永不失效：</strong> 因 $|a_n|^{1/n} \ge 0$，上极限 $\rho = \limsup_{n\to\infty}|a_n|^{1/n}$ 在扩充实数系 $[0, \infty]$ 内必然存在（定理 21）。哪怕级数有无穷多个系数 $a_n = 0$（对应 $|a_n|^{1/n} = 0$），上极限也会自动抓住增长最快的那支非零子列。</p>`
        },
        {
          type: "theorem",
          labelEn: "Theorems 39 & 40 and Examples 48–49 (Root & Ratio Formulas for Power Series, Notes p. 43)",
          labelZh: "定理 39–40 与例 48–49（幂级数根值公式与比值公式，讲义 p. 43）",
          contentEn: String.raw`<ul>
            <li><strong>Theorem 39 (Root Test for Power Series, Notes p. 43):</strong> Consider $\sum_{n=0}^{\infty} a_n x^n$. If the ordinary (or extended) limit $\lim_{n\to\infty} |a_n|^{1/n} = \rho \in [0, \infty]$ exists, then $R = \frac{1}{\rho}$.</li>
            <li><strong>Theorem 40 (Ratio Test for Power Series, Notes p. 43):</strong> Consider $\sum_{n=0}^{\infty} a_n x^n$ where $a_n \neq 0$ for all $n \ge 0$ (in fact, $a_n \neq 0$ for all sufficiently large $n \ge N_0$ suffices). If $\lim_{n\to\infty} \frac{|a_{n+1}|}{|a_n|} = \rho \in [0, \infty]$ exists, then $R = \frac{1}{\rho}$.</li>
            <li><strong>Example 48 (Notes p. 43):</strong> Find $R$ and $S$ for $\sum_{n=0}^{\infty} (-1)^n n^2 x^n$.
              <br/>For $n \ge 1$, $a_n = (-1)^n n^2 \neq 0$ and $\frac{|a_{n+1}|}{|a_n|} = \frac{(n+1)^2}{n^2} = \left(1 + \frac{1}{n}\right)^2 \to 1$, so by Theorem 40, $R = \frac{1}{1} = 1$. At $x = 1$, $\sum_{n=1}^{\infty} (-1)^n n^2$ diverges by the null test ($n^2 \not\to 0$); at $x = -1$, $\sum_{n=1}^{\infty} n^2$ also diverges by the null test. Hence $S = (-1, 1)$.</li>
            <li><strong>Example 49 (Notes p. 43):</strong> Find $R$ and $S$ for $\sum_{n=0}^{\infty} \frac{x^n}{n!}$.
              <br/>Here $a_n = \frac{1}{n!} \neq 0$ for all $n \ge 0$, and $\frac{|a_{n+1}|}{|a_n|} = \frac{n!}{(n+1)!} = \frac{1}{n+1} \to 0$. By Theorem 40, $R = \frac{1}{0} = \infty$, so $S = \mathbb{R}$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定理 39（幂级数根值公式，讲义 p. 43）：</strong> 对 $\sum_{n=0}^{\infty} a_n x^n$，若极限 $\lim_{n\to\infty}|a_n|^{1/n} = \rho \in [0, \infty]$ 存在，则 $R = \frac{1}{\rho}$。</li>
            <li><strong>定理 40（幂级数比值公式，讲义 p. 43）：</strong> 设 $\sum_{n=0}^{\infty} a_n x^n$ 满足对一切 $n \ge 0$ 有 $a_n \neq 0$（事实上仅需对充分大的 $n \ge N_0$ 有 $a_n \neq 0$ 即可）。若 $\lim_{n\to\infty}\frac{|a_{n+1}|}{|a_n|} = \rho \in [0, \infty]$ 存在，则 $R = \frac{1}{\rho}$。</li>
            <li><strong>例 48（讲义 p. 43）：</strong> 求 $\sum_{n=0}^{\infty} (-1)^n n^2 x^n$ 的 $R$ 与 $S$。
              <br/>对 $n \ge 1$，系数 $a_n = (-1)^n n^2 \neq 0$，比值 $\frac{|a_{n+1}|}{|a_n|} = \left(1 + \frac{1}{n}\right)^2 \to 1$，由定理 40 得 $R = 1$。代入 $x = 1$ 得 $\sum_{n=1}^{\infty}(-1)^n n^2$，代入 $x = -1$ 得 $\sum_{n=1}^{\infty} n^2$，两者通项均不趋于 $0$，由项趋零判别法均发散，故 $S = (-1, 1)$。</li>
            <li><strong>例 49（讲义 p. 43）：</strong> 求 $\sum_{n=0}^{\infty} \frac{x^n}{n!}$ 的 $R$ 与 $S$。
              <br/>这里 $a_n = \frac{1}{n!} > 0$，比值 $\frac{|a_{n+1}|}{|a_n|} = \frac{1}{n+1} \to 0$，由定理 40 得 $R = \frac{1}{0} = \infty$，故 $S = \mathbb{R}$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorems 39 &amp; 40 (via Theorem 38 &amp; Lemma 5):</strong></p>
          <ol>
            <li><strong>Theorem 39:</strong> If $\lim_{n\to\infty} |a_n|^{1/n} = \rho \in [0, \infty]$, then by Theorem 22 (Sec. 2.12), $\limsup_{n\to\infty} |a_n|^{1/n} = \lim_{n\to\infty} |a_n|^{1/n} = \rho$. Theorem 38 immediately yields $R = \frac{1}{\rho}$.</li>
            <li><strong>Theorem 40:</strong> Since adding or omitting finitely many initial terms (such as $a_0$) does not change the convergence of a series (Theorem 25) or $\limsup |a_n|^{1/n}$, assume without loss of generality $c_n := |a_n| > 0$ for all $n \ge 1$. By Lemma 5 (Sec. 2.12, p. 27),
            $$\liminf_{n\to\infty} \frac{c_{n+1}}{c_n} \le \liminf_{n\to\infty} c_n^{1/n} \le \limsup_{n\to\infty} c_n^{1/n} \le \limsup_{n\to\infty} \frac{c_{n+1}}{c_n}.$$
            Because $\lim_{n\to\infty} \frac{c_{n+1}}{c_n} = \rho \in [0, \infty]$ exists, both outer ends equal $\rho$, forcing $\lim_{n\to\infty} |a_n|^{1/n} = \rho$. Applying Theorem 39 (or Theorem 38 directly) gives $R = \frac{1}{\rho}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 39 与定理 40 证明（借助定理 38 与引理 5）：</strong></p>
          <ol>
            <li><strong>定理 39：</strong> 若 $\lim_{n\to\infty}|a_n|^{1/n} = \rho \in [0, \infty]$ 存在，由定理 22（2.12 节）知 $\limsup_{n\to\infty}|a_n|^{1/n} = \rho$，立即由定理 38 得 $R = \frac{1}{\rho}$。</li>
            <li><strong>定理 40：</strong> 去掉有限个首项（如 $a_0$）不改变级数敛散性（定理 25）也不改变 $\limsup |a_n|^{1/n}$，故不妨设 $c_n := |a_n| > 0$（$n \ge 1$）。由第 3 章引理 5（讲义 p. 27）：
            $$\liminf_{n\to\infty} \frac{c_{n+1}}{c_n} \le \liminf_{n\to\infty} c_n^{1/n} \le \limsup_{n\to\infty} c_n^{1/n} \le \limsup_{n\to\infty} \frac{c_{n+1}}{c_n}.$$
            因假设 $\lim_{n\to\infty}\frac{c_{n+1}}{c_n} = \rho \in [0, \infty]$ 存在，首尾两端皆等于 $\rho$，迫使 $\lim_{n\to\infty}|a_n|^{1/n} = \rho$，再由定理 39（或定理 38）得 $R = \frac{1}{\rho}$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>PDF Erratum Note (Notes p. 43, Example 48):</strong> Theorem 40 on p. 43 is literally stated under the assumption "$a_n \neq 0$ for all $n \ge 0$", yet Example 48 immediately applies it to $\sum_{n=0}^{\infty}(-1)^n n^2 x^n$ where $a_0 = 0$! Mathematically this is completely benign because discarding the zero $n = 0$ term leaves the series unchanged and Theorem 40 only needs $a_n \neq 0$ for all sufficiently large $n$ (here $n \ge 1$).</p>`,
          noteZh: String.raw`<p><strong>原版讲义勘误说明（讲义 p. 43，例 48）：</strong> 定理 40 原文字面假设“对一切 $n \ge 0$ 有 $a_n \neq 0$”，但紧接着的例 48 却将其用于 $\sum_{n=0}^{\infty}(-1)^n n^2 x^n$（此处 $a_0 = 0$）。实际上舍去 $n = 0$ 的零项不影响级数收敛性与半径，定理 40 只要求对充分大的 $n$（如 $n \ge 1$）有 $a_n \neq 0$ 即可，例 48 的结论完全正确。</p>`
        },
        {
          type: "warning",
          labelEn: "Examiner Feedback Pitfalls: Oscillating Coefficients & Lacunary (Missing-Power) Series (2024–25 Q2h)",
          labelZh: "考官反馈核心避坑：振荡系数上极限与缺项（零系数）幂级数（2024–25 Q2h）",
          contentEn: String.raw`<p><strong>Verbatim Examiner Feedback (2024–25 Q2h, $\sum_{n=1}^{\infty} \frac{(3 + (-1)^n)^n}{n} x^n$):</strong> <em>"This part was not done well in general. One can use Cauchy Hadamard formula, involving calculation of an upper limit. Note that the limit of the nth root of the nth term here does not exist. Many students did not notice this. For those who realized this, many did not present their answers well."</em></p>
          <ul>
            <li><strong>Pitfall 1 — Writing $\lim |a_n|^{1/n}$ when coefficients oscillate (2024–25 Q2h):</strong>
              <ul>
                <li><em>Common Error:</em> Writing "$\lim_{n\to\infty} |a_n|^{1/n} = \lim \frac{3+(-1)^n}{n^{1/n}} = 4$" or naively applying the Ratio Test (where $|a_{n+1}/a_n|$ flips between $\approx 2^n$ and $\approx 2^{-n}$!).</li>
                <li><em>Why It Is Wrong:</em> $|a_n|^{1/n}$ has TWO distinct subsequential limits: along even indices $n = 2k$, $|a_{2k}|^{1/(2k)} = \frac{4}{(2k)^{1/(2k)}} \to 4$; along odd indices $n = 2k-1$, $|a_{2k-1}|^{1/(2k-1)} = \frac{2}{(2k-1)^{1/(2k-1)}} \to 2$. Since $4 \neq 2$, $\lim_{n\to\infty} |a_n|^{1/n}$ <strong>does not exist</strong>.</li>
                <li><em>Correct Presentation:</em> Explicitly partition $\mathbb{N}$ into the even and odd subsequences, compute both limits using $n^{1/n} \to 1$, conclude $\rho = \limsup_{n\to\infty}|a_n|^{1/n} = \max\{4, 2\} = 4$, and obtain $R = \frac{1}{4}$ by Theorem 38. <strong>Second trap at $x = -\frac{1}{4}$:</strong> Do NOT assume $x = -\frac{1}{4}$ converges by Leibniz! At $x = -\frac{1}{4}$, the even terms are $+\frac{1}{2k}$ (divergent harmonic sum) while the odd terms are $-\frac{1}{(2k-1)2^{2k-1}}$ (absolutely convergent, dominated by $\sum 2^{-k}$), so partial sums diverge to $+\infty$! Both endpoints diverge, giving $S = (-\frac{1}{4}, \frac{1}{4})$.</li>
              </ul>
            </li>
            <li><strong>Pitfall 2 — Applying Theorem 40 blindly to lacunary (missing-power) series like $\sum_{k=0}^{\infty} 2^k x^{2k}$:</strong>
              <ul>
                <li><em>Common Error:</em> Treating $2^k$ as $a_n$ and writing $\frac{2^{k+1}}{2^k} = 2 \implies R = \frac{1}{2}$ (wrong! $R = \frac{1}{\sqrt{2}}$), OR dividing by $a_{2k+1} = 0$.</li>
                <li><em>Why It Is Wrong:</em> In $\sum_{n=0}^{\infty} a_n x^n$, the coefficient of $x^n$ is $a_{2k} = 2^k$ for even $n = 2k$ and $a_{2k+1} = 0$ for odd $n$. Dividing by $a_n = 0$ is illegal, and indexing by $k$ instead of $n$ forgets the exponent $2k$.</li>
                <li><em>Two Correct Methods:</em> (i) Use Cauchy–Hadamard directly on $n$: $|a_{2k}|^{1/(2k)} = (2^k)^{1/(2k)} = \sqrt{2}$ and $|a_{2k+1}|^{1/(2k+1)} = 0$, so $\rho = \max\{\sqrt{2}, 0\} = \sqrt{2}$ and $R = \frac{1}{\sqrt{2}}$; OR (ii) substitute $u = x^2$ to get $\sum_{k=0}^{\infty} 2^k u^k$, which converges for $|u| < \frac{1}{2} \iff |x| < \frac{1}{\sqrt{2}}$.</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<p><strong>官方考官反馈原文（2024–25 Q2h，$\sum_{n=1}^{\infty}\frac{(3+(-1)^n)^n}{n}x^n$）：</strong> <em>“This part was not done well in general. One can use Cauchy Hadamard formula, involving calculation of an upper limit. Note that the limit of the nth root of the nth term here does not exist. Many students did not notice this. For those who realized this, many did not present their answers well.”</em></p>
          <ul>
            <li><strong>陷阱一 —— 系数振荡时误写普通极限 $\lim |a_n|^{1/n}$（2024–25 Q2h）：</strong>
              <ul>
                <li><em>常见错误：</em> 直接写“$\lim_{n\to\infty}|a_n|^{1/n} = \lim \frac{3+(-1)^n}{n^{1/n}} = 4$”，或硬套比值公式（导致 $|a_{n+1}/a_n|$ 在 $2^n$ 与 $2^{-n}$ 量级之间剧烈跳动）。</li>
                <li><em>为什么错：</em> $|a_n|^{1/n}$ 有两个不同的子列极限——偶子列 $|a_{2k}|^{1/(2k)} = \frac{4}{(2k)^{1/(2k)}} \to 4$，奇子列 $|a_{2k-1}|^{1/(2k-1)} = \frac{2}{(2k-1)^{1/(2k-1)}} \to 2$，故普通极限根本<strong>不存在</strong>。</li>
                <li><em>规范写法：</em> 显式把 $\mathbb{N}$ 拆为偶子列与奇子列，借 $n^{1/n}\to 1$ 分别求极限，断言 $\rho = \limsup_{n\to\infty}|a_n|^{1/n} = \max\{4, 2\} = 4$，由定理 38 得 $R = \frac{1}{4}$。<strong>隐藏二连坑（$x = -\frac{1}{4}$）：</strong>切忌以为负号交错就能套莱布尼茨！代入 $x = -\frac{1}{4}$ 后，偶数项为 $+\frac{1}{2k}$（调和发散），而奇数项为 $-\frac{1}{(2k-1)2^{2k-1}}$（绝对收敛），部分和被正偶数项拖向 $+\infty$ 而发散！故两端点皆发散，$S = (-\frac{1}{4}, \frac{1}{4})$。</li>
              </ul>
            </li>
            <li><strong>陷阱二 —— 对缺项幂级数（如 $\sum_{k=0}^{\infty} 2^k x^{2k}$）盲套比值公式：</strong>
              <ul>
                <li><em>常见错误：</em> 把 $2^k$ 当成 $a_n$ 算 $\frac{2^{k+1}}{2^k} = 2 \implies R = \frac{1}{2}$（错！实为 $R = \frac{1}{\sqrt{2}}$），或在比值中除以零系数 $a_{2k+1} = 0$。</li>
                <li><em>为什么错：</em> 写成标准形式 $\sum_{n=0}^{\infty} a_n x^n$ 时，$a_{2k} = 2^k$、$a_{2k+1} = 0$；既不能除以 $0$，也不能忽略幂次是 $2k$ 而非 $k$。</li>
                <li><em>两种标准解法：</em> (i) 直接用定理 38 算 $|a_{2k}|^{1/(2k)} = \sqrt{2}$ 与 $|a_{2k+1}|^{1/(2k+1)} = 0$，得 $\rho = \sqrt{2},\ R = \frac{1}{\sqrt{2}}$；(ii) 令 $u = x^2$ 化为 $\sum 2^k u^k$，由 $|u| < \frac{1}{2}$ 反解得 $|x| < \frac{1}{\sqrt{2}}$。</li>
              </ul>
            </li>
          </ul>`
        }
      ]
    },
    {
      id: "4.3",
      titleEn: "4.3 Power Series Centered at c & Termwise Arithmetic (Notes p. 44)",
      titleZh: "4.3 以 c 为中心的幂级数与逐项加减乘运算（讲义 p. 44）",
      intuition: {
        en: String.raw`<p>Functions like $\ln x$ are not even defined at $x = 0$, and rational functions like $\frac{1}{3x+2}$ are often approximated near a chosen operating point such as $c = -2$. Replacing $x$ by $t = x - c$ shifts the entire convergence interval rigidly from $(-R, R)$ to $(c - R, c + R)$ with the exact same radius $R$.</p>
        <p>Inside the common open disk $|x - c| < \min\{R_1, R_2\}$, two power series centered at the same point $c$ converge <em>absolutely</em>—which is the magic ticket that allows adding them term by term AND multiplying them via the Cauchy product just like finite polynomials. The one surprise: destructive cancellation between coefficients can make the resulting sum or product converge on a strictly <em>larger</em> disk than $\min\{R_1, R_2\}$!</p>`,
        zh: String.raw`<p>像 $\ln x$ 这样的函数在 $x = 0$ 处根本没有定义，而工程与分析中也常需要在非零基点（如 $c = 1$ 或 $c = -2$）附近逼近函数。做平移代换 $t = x - c$ 后，整条收敛区间只是刚性平移为以 $c$ 为中心的 $(c - R, c + R)$，收敛半径 $R$ 丝毫不变。</p>
        <p>在公共开区间 $|x - c| < \min\{R_1, R_2\}$ 上，两个同中心幂级数都<strong>绝对收敛</strong>——这正好满足第 4 章柯西乘积定理（定理 30）的苛刻前提，让它们像有限多项式一样自由地逐项相加和逐项相乘。唯一需要提防的意外是：系数相消可能使和级数或积级数的真实收敛半径严格大于 $\min\{R_1, R_2\}$。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Power Series Centered at c & Radius of Convergence (Notes Sec 4.3, p. 44)",
          labelZh: "以 c 为中心的幂级数及其收敛半径（讲义 4.3 节，p. 44）",
          contentEn: String.raw`<p>Given a fixed center $c \in \mathbb{R}$ and real coefficients $\{a_n\}_{n=0}^{\infty}$, the series</p>
          $$\sum_{n=0}^{\infty} a_n (x - c)^n = a_0 + a_1(x - c) + a_2(x - c)^2 + a_3(x - c)^3 + \cdots$$
          <p>is called a <strong>power series about $c$</strong> (or <strong>centered at $c$</strong>). Setting $t := x - c$ reduces it to $\sum_{n=0}^{\infty} a_n t^n$ with radius of convergence $R = 1/\limsup_{n\to\infty}|a_n|^{1/n} \in [0, \infty]$. Therefore:</p>
          <ul>
            <li>if $|x - c| < R$ (i.e. $x \in (c - R, c + R)$), then $\sum_{n=0}^{\infty} a_n(x - c)^n$ <strong>converges absolutely</strong>;</li>
            <li>if $|x - c| > R$, then $\sum_{n=0}^{\infty} a_n(x - c)^n$ <strong>diverges</strong>;</li>
            <li>the convergence interval satisfies $(c - R, c + R) \subseteq S \subseteq [c - R, c + R]$, and when $0 < R < \infty$, the two endpoints $x = c - R$ and $x = c + R$ must be tested separately.</li>
          </ul>`,
          contentZh: String.raw`<p>给定实常数 $c \in \mathbb{R}$ 与实系数数列 $\{a_n\}_{n=0}^{\infty}$，称</p>
          $$\sum_{n=0}^{\infty} a_n (x - c)^n = a_0 + a_1(x - c) + a_2(x - c)^2 + a_3(x - c)^3 + \cdots$$
          <p>为<strong>以 $c$ 为中心的幂级数（power series about / centered at $c$）</strong>。作代换 $t := x - c$ 即归结为 $\sum_{n=0}^{\infty} a_n t^n$（半径 $R = 1/\limsup_{n\to\infty}|a_n|^{1/n} \in [0, \infty]$），于是：</p>
          <ul>
            <li>当 $|x - c| < R$（即 $x \in (c - R, c + R)$）时，级数<strong>绝对收敛</strong>；</li>
            <li>当 $|x - c| > R$ 时，级数<strong>发散</strong>；</li>
            <li>收敛区间满足 $(c - R, c + R) \subseteq S \subseteq [c - R, c + R]$，且当 $0 < R < \infty$ 时须分别检验 $x = c - R$ 与 $x = c + R$。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>Two common center-shift errors:</strong> (1) Computing $R = 2$ for $\sum a_n(x - 3)^n$ and writing $(-2, 2)$ instead of $(3 - 2, 3 + 2) = (1, 5)$. (2) Forgetting to factor out the leading coefficient in $(2x - 6)^n = 2^n(x - 3)^n$: the center is $c = 3$, and the factor $2^n$ halves the radius of convergence compared to $\sum a_n(x - 3)^n$!</p>`,
          noteZh: String.raw`<p><strong>中心平移两大易错点：</strong> (1) 算出 $\sum a_n(x-3)^n$ 的 $R = 2$ 后习惯性写成 $(-2, 2)$，忘了以 $c = 3$ 为中心平移为 $(1, 5)$；(2) 遇到 $(2x - 6)^n$ 未提取系数 $2^n$ 改写为 $2^n(x - 3)^n$，导致中心与半径双双算错。</p>`
        },
        {
          type: "theorem",
          labelEn: "Termwise Addition, Cauchy Product & Example 50 Radius Jump (Notes Sec 4.3.1–4.3.2, p. 44)",
          labelZh: "逐项加减、柯西乘积与例 50 半径跃升现象（讲义 4.3.1–4.3.2 节，p. 44）",
          contentEn: String.raw`<p>Suppose $\sum_{n=0}^{\infty} a_n(x - c)^n$ has radius $R_1 > 0$ and $\sum_{n=0}^{\infty} b_n(x - c)^n$ has radius $R_2 > 0$. Then for every $x$ satisfying $|x - c| < \min\{R_1, R_2\}$:</p>
          <ol>
            <li><strong>Term-by-Term Addition (Sec. 4.3.1, p. 44):</strong>
            $$\sum_{n=0}^{\infty} (a_n + b_n)(x - c)^n = \sum_{n=0}^{\infty} a_n(x - c)^n + \sum_{n=0}^{\infty} b_n(x - c)^n.$$</li>
            <li><strong>Term-by-Term Multiplication / 0-Indexed Cauchy Product (Sec. 4.3.2, p. 44):</strong>
            $$\left(\sum_{n=0}^{\infty} a_n(x - c)^n\right)\left(\sum_{n=0}^{\infty} b_n(x - c)^n\right) = \sum_{n=0}^{\infty} c_n(x - c)^n,$$
            where the $n$th product coefficient is $c_n := \sum_{k=0}^{n} a_k b_{n-k} = a_0 b_n + a_1 b_{n-1} + \cdots + a_{n-1} b_1 + a_n b_0$.</li>
          </ol>
          <p><strong>Radius Jump Counterexample (Example 50, p. 44):</strong> The actual radius $R$ of the sum (or product) can be <strong>strictly larger</strong> than $\min\{R_1, R_2\}$:</p>
          <ul>
            <li><em>Example 50 ($R_1 = R_2 = 0 \to R = \infty$):</em> Both $\sum_{n=0}^{\infty} n! x^n$ and $\sum_{n=0}^{\infty} (-n!) x^n$ have $R_1 = R_2 = 0$, yet their termwise sum $\sum_{n=0}^{\infty} 0\cdot x^n$ has $R = \infty$.</li>
            <li><em>Positive-radius example ($R_1 = R_2 = 1 \to R = 2$):</em> $\sum_{n=0}^{\infty}(1 + 2^{-n})x^n$ and $\sum_{n=0}^{\infty}(-1)x^n$ both have radius $1$, while their sum $\sum_{n=0}^{\infty} 2^{-n} x^n$ has radius $2 > \min\{1, 1\}$. (By contrast, if $R_1 \neq R_2$, the sum's radius ALWAYS equals $\min\{R_1, R_2\}$; see Practice Q11.)</li>
          </ul>`,
          contentZh: String.raw`<p>设 $\sum_{n=0}^{\infty} a_n(x - c)^n$ 与 $\sum_{n=0}^{\infty} b_n(x - c)^n$ 的收敛半径分别为 $R_1 > 0$ 与 $R_2 > 0$。则对一切满足 $|x - c| < \min\{R_1, R_2\}$ 的 $x$：</p>
          <ol>
            <li><strong>逐项加法（4.3.1 节，p. 44）：</strong>
            $$\sum_{n=0}^{\infty} (a_n + b_n)(x - c)^n = \sum_{n=0}^{\infty} a_n(x - c)^n + \sum_{n=0}^{\infty} b_n(x - c)^n.$$</li>
            <li><strong>逐项乘法 / 零起始柯西乘积（4.3.2 节，p. 44）：</strong>
            $$\left(\sum_{n=0}^{\infty} a_n(x - c)^n\right)\left(\sum_{n=0}^{\infty} b_n(x - c)^n\right) = \sum_{n=0}^{\infty} c_n(x - c)^n,$$
            其中 $c_n := \sum_{k=0}^{n} a_k b_{n-k} = a_0 b_n + a_1 b_{n-1} + \cdots + a_{n-1} b_1 + a_n b_0$。</li>
          </ol>
          <p><strong>半径严格增大的反例（例 50，p. 44）：</strong> 和级数（或积级数）的真实收敛半径 $R$ 可以<strong>严格大于</strong> $\min\{R_1, R_2\}$：</p>
          <ul>
            <li><em>例 50（$R_1 = R_2 = 0 \to R = \infty$）：</em> $\sum_{n=0}^{\infty} n! x^n$ 与 $\sum_{n=0}^{\infty} (-n!) x^n$ 的收敛半径均为 $0$，但它们的和 $\sum_{n=0}^{\infty} 0\cdot x^n$ 的收敛半径为 $\infty$；</li>
            <li><em>正半径示例（$R_1 = R_2 = 1 \to R = 2$）：</em> $\sum_{n=0}^{\infty}(1 + 2^{-n})x^n$ 与 $\sum_{n=0}^{\infty}(-1)x^n$ 半径皆为 $1$，而其和 $\sum_{n=0}^{\infty} 2^{-n}x^n$ 半径跃升至 $2 > \min\{1, 1\}$。（但若 $R_1 \neq R_2$，和级数半径必精确等于 $\min\{R_1, R_2\}$，见练习第 11 题。）</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Why Both Identities Hold on $|x - c| < \min\{R_1, R_2\}$:</strong></p>
          <ol>
            <li>Fix any $x$ with $|x - c| < \min\{R_1, R_2\}$. Then $|x - c| < R_1$ and $|x - c| < R_2$ simultaneously, so by Theorem 37 (translated to center $c$), BOTH numeric series $\sum_{n=0}^{\infty} u_n$ and $\sum_{n=0}^{\infty} v_n$ (where $u_n := a_n(x-c)^n$, $v_n := b_n(x-c)^n$) <strong>converge absolutely</strong>.</li>
            <li>Addition follows immediately from linearity of convergent series (Sec. 3.1): $\sum (u_n + v_n) = \sum u_n + \sum v_n$.</li>
            <li>Multiplication follows directly from Theorem 30 (Cauchy product of two <em>absolutely</em> convergent series, Sec. 3.5): the 0-indexed Cauchy product term is $\sum_{k=0}^{n} u_k v_{n-k} = \sum_{k=0}^{n} a_k(x-c)^k b_{n-k}(x-c)^{n-k} = c_n(x-c)^n$, and absolute convergence guarantees that $\sum_{n=0}^{\infty} c_n(x-c)^n$ converges absolutely to $\left(\sum u_n\right)\left(\sum v_n\right)$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>在 $|x - c| < \min\{R_1, R_2\}$ 上两式成立的严格依据：</strong></p>
          <ol>
            <li>任取满足 $|x - c| < \min\{R_1, R_2\}$ 的 $x$，则同时有 $|x - c| < R_1$ 与 $|x - c| < R_2$。令 $u_n := a_n(x-c)^n,\ v_n := b_n(x-c)^n$，由定理 37 知常数项级数 $\sum_{n=0}^{\infty} u_n$ 与 $\sum_{n=0}^{\infty} v_n$ 均<strong>绝对收敛</strong>。</li>
            <li>逐项加法直接由收敛级数的线性性质（第 4 章 3.1 节）给出。</li>
            <li>逐项乘法直接调用第 4 章定理 30（两个<strong>绝对收敛</strong>级数的柯西乘积收敛于两和之积）：其零起始柯西乘积通项为 $\sum_{k=0}^n u_k v_{n-k} = \left(\sum_{k=0}^n a_k b_{n-k}\right)(x-c)^n = c_n(x-c)^n$，绝不会出现例 41 中条件收敛级数乘积发散的病态！ $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>PDF Erratum Note (Notes p. 44, Sec. 4.3.2):</strong> The printed notes state the hypothesis for power series in $(x - c)^n$ on $|x - c| < \min\{R_1, R_2\}$, then accidentally print $x^n$ instead of $(x - c)^n$ in the displayed product equation. Above we display the mathematically consistent formula with $(x - c)^n$ throughout; note also that two power series with <em>different</em> centers $c_1 \neq c_2$ CANNOT be added or multiplied termwise before expanding both around a single common center.</p>`,
          noteZh: String.raw`<p><strong>原版讲义勘误说明（讲义 p. 44，4.3.2 节）：</strong> 讲义原文在条件中写的是以 $c$ 为中心的 $(x - c)^n$ 且 $|x - c| < \min\{R_1, R_2\}$，但在展示乘积公式时误印成了 $x^n$。上文已统一修正为 $(x - c)^n$。另请注意：中心不同（$c_1 \neq c_2$）的两个幂级数<strong>不能</strong>直接逐项加乘，必须先统一到同一中心。</p>`
        }
      ]
    },
    {
      id: "4.4",
      titleEn: "4.4 Term-by-Term Differentiability of Power Series (Notes pp. 44–45)",
      titleZh: "4.4 幂级数的逐项可微性（讲义 pp. 44–45）",
      intuition: {
        en: String.raw`<p>Differentiating a finite polynomial term by term is routine: $\frac{d}{dx}\sum_{n=0}^{N} a_n x^n = \sum_{n=1}^{N} n a_n x^{n-1}$. Does that rule automatically survive when $N = \infty$? For general function series the answer is <strong>no</strong>—an everywhere-convergent trigonometric series such as $\sum_{n=1}^{\infty} \frac{\sin(n^2 x)}{n^2}$ can fail to be differentiable even though each term is smooth!</p>
        <p>Power series are special precisely because inside their open convergence interval $(-R, R)$, exponential decay gives them polynomial-like smoothness: you can differentiate term by term infinitely many times without shrinking the open radius $R$ at all. The sole price to pay occurs at the boundary points $x = \pm R$, where convergence can be lost one derivative at a time.</p>`,
        zh: String.raw`<p>对有限多项式逐项求导轻而易举：$\frac{d}{dx}\sum_{n=0}^{N} a_n x^n = \sum_{n=1}^{N} n a_n x^{n-1}$。但当上界变为 $\infty$ 时，这一规则绝非理所当然——例如一般三角级数 $\sum_{n=1}^{\infty} \frac{\sin(n^2 x)}{n^2}$ 虽然处处收敛且每一项都光滑，却不能盲目逐项求导！</p>
        <p>幂级数的非凡之处在于：在开收敛区间 $(-R, R)$ 内部，幂级数拥有与多项式媲美的无穷次光滑性——不仅允许无限次逐项求导，而且收敛半径 $R$ 丝毫不变。唯一需要提防的是端点 $x = \pm R$：每逐项求导一次，端点处的收敛性就可能“缩水”丢失。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Heine Sequential Derivative & Definition 24 (Infinitely Differentiable Functions, Notes pp. 44–45)",
          labelZh: "海涅序列导数定义与定义 24（无穷次可微函数，讲义 pp. 44–45）",
          contentEn: String.raw`<p>Because J1SAS has formally developed limits of <em>sequences</em> (Chapters 2–3) rather than $\epsilon$-$\delta$ function limits, the lecture notes introduce differentiability via <strong>Heine's sequential definition</strong> (Notes pp. 44–45):</p>
          <ul>
            <li><strong>Differentiability at $x_0 \in I \subseteq \mathbb{R}$:</strong> A function $f : I \to \mathbb{R}$ is <strong>differentiable at $x_0$</strong> with derivative $f'(x_0) = \frac{df}{dx}(x_0) = f^{(1)}(x_0) = A \in \mathbb{R}$ if and only if
            $$\lim_{n\to\infty} \frac{f(x_0 + h_n) - f(x_0)}{h_n} = A$$
            for <strong>every</strong> sequence $\{h_n\}$ converging to $0$ with $h_n \neq 0$ and $x_0 + h_n \in I$.</li>
            <li><strong>Higher-Order Derivatives:</strong> $f^{(0)} := f$; if $f^{(n-1)}$ is differentiable on $I$, its derivative is the $n$th-order derivative $f^{(n)}$. Standard elementary derivatives (such as $(ax^n)' = anx^{n-1}$, $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$, $(e^x)' = e^x$, $(\ln(1+x))' = \frac{1}{1+x}$ for $x > -1$) and chain/product rules are assumed known.</li>
            <li><strong>Definition 24 (Infinitely Many Times Differentiable Function, Notes p. 45):</strong> If $f^{(n)}$ exists on $I$ for every $n \in \mathbb{N}$, then $f$ is called <strong>infinitely many times differentiable</strong> (无穷次可微 / $C^\infty$) on $I$.</li>
          </ul>`,
          contentZh: String.raw`<p>由于 J1SAS 前几章严格建立的是<strong>数列极限</strong>理论（而非函数的 $\epsilon$–$\delta$ 极限），讲义采用<strong>海涅（Heine）序列刻画</strong>来衔接导数概念（讲义 pp. 44–45）：</p>
          <ul>
            <li><strong>在 $x_0 \in I \subseteq \mathbb{R}$ 处可微：</strong> 函数 $f : I \to \mathbb{R}$ 在 $x_0$ 处可微且导数为 $f'(x_0) = \frac{df}{dx}(x_0) = f^{(1)}(x_0) = A \in \mathbb{R}$，当且仅当对<strong>任意</strong>满足 $h_n \to 0$、$h_n \neq 0$ 且 $x_0 + h_n \in I$ 的数列 $\{h_n\}$，均有
            $$\lim_{n\to\infty} \frac{f(x_0 + h_n) - f(x_0)}{h_n} = A.$$</li>
            <li><strong>高阶导数：</strong> 约定 $f^{(0)} := f$；若 $f^{(n-1)}$ 在 $I$ 上可微，其导数记为 $n$ 阶导数 $f^{(n)}$。课程假定已熟知基本初等函数导数（如 $(ax^n)' = anx^{n-1}$、$(\sin x)' = \cos x$、$(\cos x)' = -\sin x$、$(e^x)' = e^x$、$x > -1$ 时 $(\ln(1+x))' = \frac{1}{1+x}$）及乘积、链式求导法则。</li>
            <li><strong>定义 24（无穷次可微函数，讲义 p. 45）：</strong> 若对每个 $n \in \mathbb{N}$，$n$ 阶导数 $f^{(n)}$ 都在区间 $I$ 上存在，则称 $f$ 在 $I$ 上<strong>无穷次可微（infinitely many times differentiable）</strong>。</li>
          </ul>`,
          noteEn: String.raw`<p><strong>PDF Errata Note (Notes pp. 44–45, Sec. 4.4 — 3 printed typos corrected above):</strong> When cross-checking the printed PDF, note three minor typographical slips: (1) p. 44 prints $f'(x) = \lim_{h\to 0}\frac{f(x_0+h)-f(x)}{h}$ instead of $f'(x_0)$ and $f(x_0)$; (2) p. 45 prints "$h_n \in I$" in Heine's definition instead of "$x_0 + h_n \in I$"; and (3) p. 45 prints "$\cos' x = \sin x$" missing the minus sign (the true derivative is $-\sin x$).</p>`,
          noteZh: String.raw`<p><strong>原版讲义勘误说明（讲义 pp. 44–45，4.4 节三处印刷笔误已于上文修正）：</strong> 对照原始 PDF 时请留意三处笔误：(1) 第 44 页将 $f'(x_0)$ 与 $f(x_0)$ 误印为 $f'(x)$ 与 $f(x)$；(2) 第 45 页海涅定义中误印为 $h_n \in I$，实应为 $x_0 + h_n \in I$；(3) 第 45 页误印为 $\cos' x = \sin x$，漏掉负号，正确应为 $-\sin x$。</p>`
        },
        {
          type: "theorem",
          labelEn: "Theorem 41 (Term-by-Term Differentiability & Radius Preservation, Notes p. 45)",
          labelZh: "定理 41（幂级数逐项可微性与收敛半径不变性，讲义 p. 45）",
          contentEn: String.raw`<p><strong>Theorem 41 (Notes p. 45):</strong> Suppose $\sum_{n=0}^{\infty} a_n x^n$ is a power series with radius of convergence $R \in [0, \infty]$. Then:</p>
          <ol>
            <li>the formally differentiated power series $\sum_{n=1}^{\infty} n a_n x^{n-1}$ has the <strong>exact same radius of convergence $R$</strong>;</li>
            <li>if $R > 0$, the sum function $f : (-R, R) \to \mathbb{R}$ defined by $f(x) = \sum_{n=0}^{\infty} a_n x^n$ is <strong>infinitely many times differentiable</strong> on $(-R, R)$, and
            $$f'(x) = \sum_{n=1}^{\infty} n a_n x^{n-1} \qquad \text{for all } x \in (-R, R).$$</li>
          </ol>
          <p><em>(By translation $t = x - c$, the exact same statement holds for $f(x) = \sum_{n=0}^{\infty} a_n(x - c)^n$ on $(c - R, c + R)$ with $f'(x) = \sum_{n=1}^{\infty} n a_n(x - c)^{n-1}$.)</em></p>
          <p><strong>Boundary Shrinkage Warning &amp; Summation Application:</strong></p>
          <ul>
            <li><em>Counterexample (Radius stays $R = 1$, endpoints shrink!):</em> $f(x) = \sum_{n=1}^{\infty} \frac{x^n}{n^2}$ converges on $[-1, 1]$; its derivative $f'(x) = \sum_{n=1}^{\infty} \frac{x^{n-1}}{n}$ still has $R = 1$ but converges only on $[-1, 1)$ (loses $x = 1$); differentiating again gives $f''(x) = \sum_{n=2}^{\infty} \frac{(n-1)x^{n-2}}{n}$, which converges only on $(-1, 1)$ (loses BOTH endpoints!).</li>
            <li><em>Classic Summation Trick:</em> Differentiating $\frac{1}{1-x} = \sum_{n=0}^{\infty} x^n$ on $(-1, 1)$ gives $\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}$, so multiplying by $x$ yields $\sum_{n=1}^{\infty} n x^n = \frac{x}{(1-x)^2}$ for $|x| < 1$ (e.g. $x = \frac{1}{2} \implies \sum_{n=1}^{\infty} \frac{n}{2^n} = 2$).</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 41（讲义 p. 45）：</strong> 设幂级数 $\sum_{n=0}^{\infty} a_n x^n$ 的收敛半径为 $R \in [0, \infty]$。则：</p>
          <ol>
            <li>逐项求导所得的幂级数 $\sum_{n=1}^{\infty} n a_n x^{n-1}$ 具有<strong>完全相同的收敛半径 $R$</strong>；</li>
            <li>当 $R > 0$ 时，和函数 $f : (-R, R) \to \mathbb{R},\ f(x) = \sum_{n=0}^{\infty} a_n x^n$ 在 $(-R, R)$ 上<strong>无穷次可微</strong>，且对一切 $x \in (-R, R)$ 满足
            $$f'(x) = \sum_{n=1}^{\infty} n a_n x^{n-1}.$$</li>
          </ol>
          <p><em>（令 $t = x - c$ 平移可知，对以 $c$ 为中心的 $\sum_{n=0}^{\infty} a_n(x - c)^n$，同样在 $(c - R, c + R)$ 上无穷次可微且 $f'(x) = \sum_{n=1}^{\infty} n a_n(x - c)^{n-1}$。）</em></p>
          <p><strong>端点缩水反例与级数求和妙用：</strong></p>
          <ul>
            <li><em>边界警示（半径恒为 $1$，收敛区间却逐次缩小）：</em> $f(x) = \sum_{n=1}^{\infty}\frac{x^n}{n^2}$ 在 $[-1, 1]$ 收敛；$f'(x) = \sum_{n=1}^{\infty}\frac{x^{n-1}}{n}$ 仅在 $[-1, 1)$ 收敛（丢失 $x = 1$）；再求导 $f''(x) = \sum_{n=2}^{\infty}\frac{(n-1)x^{n-2}}{n}$ 仅在 $(-1, 1)$ 收敛（两端点全失）！故定理 41 <strong>只在开区间 $(-R, R)$ 上保证逐项求导</strong>。</li>
            <li><em>级数精确求和利器：</em> 对 $\frac{1}{1-x} = \sum_{n=0}^{\infty} x^n\ (|x| < 1)$ 逐项求导得 $\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}$，再同乘 $x$ 即得 $\sum_{n=1}^{\infty} n x^n = \frac{x}{(1-x)^2}\ (|x| < 1)$（例如令 $x = \frac{1}{2}$ 立刻算出 $\sum_{n=1}^{\infty} \frac{n}{2^n} = 2$）。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Part 1 (Radius Preservation via Cauchy–Hadamard &amp; $n^{1/n} \to 1$; Part 2 is stated without proof in Notes p. 45):</strong></p>
          <ol>
            <li>Rewrite the derived series with index $k = n - 1 \ge 0$ as $\sum_{k=0}^{\infty} b_k x^k$, where $b_k := (k + 1)a_{k+1}$. Let $\rho := \limsup_{n\to\infty} |a_n|^{1/n}$ and $\rho' := \limsup_{k\to\infty} |b_k|^{1/k}$.</li>
            <li>For every $k \ge 1$, write
            $$|b_k|^{1/k} = (k + 1)^{1/k} \cdot \left(|a_{k+1}|^{1/(k+1)}\right)^{\frac{k+1}{k}}.$$</li>
            <li>Recall from Chapter 2 (Example 25 and post-Example 25) that $(k + 1)^{1/(k+1)} \to 1$ and $a^{1/k} \to 1$ for every $a > 0$; in particular, $(k + 1)^{1/k} = (k+1)^{1/(k+1)} \cdot (k+1)^{1/(k(k+1))}$ satisfies $1 \le (k+1)^{1/k} \le \big((k+1)^{1/(k+1)}\big)^2 \to 1$, so $(k + 1)^{1/k} \to 1$.
              <ul>
                <li><em>If $\rho \in (0, \infty)$:</em> Fix any $\epsilon \in (0, \rho)$.
                  <br/>(a) <em>Upper bound ($\rho' \le \rho + \epsilon$):</em> Since $\limsup_{n\to\infty}|a_n|^{1/n} = \rho < \rho + \epsilon$, there exists $N \ge 1$ such that $|a_{k+1}|^{1/(k+1)} < \rho + \epsilon$ for all $k \ge N$. Thus for all $k \ge N$,
                  $$|b_k|^{1/k} < (k + 1)^{1/k}(\rho + \epsilon)^{(k+1)/k} = (k + 1)^{1/k}(\rho + \epsilon)(\rho + \epsilon)^{1/k} \longrightarrow 1 \cdot (\rho + \epsilon) \cdot 1 = \rho + \epsilon,$$
                  so $\rho' = \limsup_{k\to\infty}|b_k|^{1/k} \le \rho + \epsilon$.
                  <br/>(b) <em>Lower bound ($\rho' \ge \rho - \epsilon$):</em> By the subsequential characterization of $\limsup$, choose a subsequence $\{|a_{n_i}|^{1/n_i}\}$ converging to $\rho$ (with $n_i \ge 2$). Then for all sufficiently large $i$, $|a_{n_i}|^{1/n_i} > \rho - \epsilon > 0$, whence
                  $$|b_{n_i - 1}|^{1/(n_i - 1)} > n_i^{1/(n_i - 1)}(\rho - \epsilon)^{n_i/(n_i - 1)} = n_i^{1/(n_i - 1)}(\rho - \epsilon)(\rho - \epsilon)^{1/(n_i - 1)} \longrightarrow \rho - \epsilon,$$
                  so $\rho' \ge \rho - \epsilon$.
                  <br/>Since $\rho - \epsilon \le \rho' \le \rho + \epsilon$ holds for every $\epsilon \in (0, \rho)$, letting $\epsilon \to 0^+$ gives $\rho' = \rho$.</li>
                <li><em>If $\rho = 0$:</em> $|a_{k+1}|^{1/(k+1)} \to 0$ implies $|a_{k+1}|^{1/(k+1)} < 1$ eventually, so $|a_{k+1}|^{1/k} = \big(|a_{k+1}|^{1/(k+1)}\big)^{(k+1)/k} \le |a_{k+1}|^{1/(k+1)} \to 0$ and hence $|b_k|^{1/k} \to 0$, i.e. $\rho' = 0$.</li>
                <li><em>If $\rho = \infty$:</em> Along a subsequence $|a_{n_i}|^{1/n_i} \to \infty$ (eventually $> 1$), we have $n_i^{1/(n_i-1)} \ge 1$ and $|a_{n_i}|^{1/(n_i-1)} \ge |a_{n_i}|^{1/n_i} \to \infty$, so $\rho' = \infty$.</li>
              </ul>
            </li>
            <li>In all three cases $\rho' = \rho$, so by Theorem 38, $R_{\text{deriv}} = \frac{1}{\rho'} = \frac{1}{\rho} = R$. <em>(Part 2—justifying $\frac{d}{dx}\sum = \sum \frac{d}{dx}$ on $(-R, R)$—requires uniform convergence and is stated without proof in Notes p. 45; once $f'$ is known to be a power series with the same radius $R$, iterating Part 2 by induction immediately gives $C^\infty$ smoothness on $(-R, R)$.)</em> $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>第 1 部分证明（用 Cauchy–Hadamard 与 $n^{1/n}\to 1$ 证半径不变；第 2 部分在讲义 p. 45 略去证明）：</strong></p>
          <ol>
            <li>令指标 $k = n - 1 \ge 0$，将导级数改写为 $\sum_{k=0}^{\infty} b_k x^k$，其中 $b_k := (k+1)a_{k+1}$。设 $\rho := \limsup_{n\to\infty}|a_n|^{1/n}$，$\rho' := \limsup_{k\to\infty}|b_k|^{1/k}$。</li>
            <li>对任意 $k \ge 1$ 作恒等分解：
            $$|b_k|^{1/k} = (k + 1)^{1/k} \cdot \left(|a_{k+1}|^{1/(k+1)}\right)^{\frac{k+1}{k}}.$$</li>
            <li>由第 2 章例 25 及例 25 后习题知 $(k+1)^{1/(k+1)} \to 1$，且对任意 $a > 0$ 有 $a^{1/k} \to 1$；特别地 $1 \le (k+1)^{1/k} \le \big((k+1)^{1/(k+1)}\big)^2 \to 1$，故 $(k+1)^{1/k} \to 1$：
              <ul>
                <li><em>若 $\rho \in (0, \infty)$：</em> 任取 $\epsilon \in (0, \rho)$。
                  <br/>(a) <em>上界（$\rho' \le \rho + \epsilon$）：</em> 由 $\limsup_{n\to\infty}|a_n|^{1/n} = \rho < \rho + \epsilon$，存在 $N \ge 1$ 使对一切 $k \ge N$ 有 $|a_{k+1}|^{1/(k+1)} < \rho + \epsilon$，从而
                  $$|b_k|^{1/k} < (k+1)^{1/k}(\rho + \epsilon)^{(k+1)/k} = (k+1)^{1/k}(\rho + \epsilon)(\rho + \epsilon)^{1/k} \longrightarrow \rho + \epsilon,$$
                  故 $\rho' = \limsup_{k\to\infty}|b_k|^{1/k} \le \rho + \epsilon$。
                  <br/>(b) <em>下界（$\rho' \ge \rho - \epsilon$）：</em> 由上极限的子列刻画，取子列 $|a_{n_i}|^{1/n_i} \to \rho$（$n_i \ge 2$）。对充分大的 $i$ 有 $|a_{n_i}|^{1/n_i} > \rho - \epsilon > 0$，从而
                  $$|b_{n_i - 1}|^{1/(n_i - 1)} > n_i^{1/(n_i - 1)}(\rho - \epsilon)(\rho - \epsilon)^{1/(n_i - 1)} \longrightarrow \rho - \epsilon,$$
                  故 $\rho' \ge \rho - \epsilon$。
                  <br/>因对任意 $\epsilon \in (0, \rho)$ 皆有 $\rho - \epsilon \le \rho' \le \rho + \epsilon$，令 $\epsilon \to 0^+$ 得 $\rho' = \rho$；</li>
                <li><em>若 $\rho = 0$：</em> 因 $|a_{k+1}|^{1/(k+1)} \to 0$，充分大时该数小于 $1$，故 $|a_{k+1}|^{1/k} \le |a_{k+1}|^{1/(k+1)} \to 0$，得 $\rho' = 0$；</li>
                <li><em>若 $\rho = \infty$：</em> 沿子列 $|a_{n_i}|^{1/n_i} \to \infty$，充分大时该数大于 $1$，有 $|b_{n_i-1}|^{1/(n_i-1)} \ge |a_{n_i}|^{1/n_i} \to \infty$，故 $\rho' = \infty$。</li>
              </ul>
            </li>
            <li>三种情形均有 $\rho' = \rho$，由定理 38 立得导级数收敛半径 $R' = \frac{1}{\rho'} = \frac{1}{\rho} = R$。<em>（第 2 部分“和函数逐项求导等于导级数”需借助一致收敛理论，讲义 p. 45 直接给出不证；而一旦有 $f'(x) = \sum_{n=1}^{\infty} n a_n x^{n-1}$ 且半径仍为 $R$，对 $f', f'', \dots$ 反复归纳即得 $f$ 在 $(-R, R)$ 上无穷次可微。）</em> $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Why $R > 0$ matters in Part 2:</strong> When $R = 0$, the open interval $(-R, R) = \emptyset$, so differentiability on $(-R, R)$ is vacuous; nevertheless Part 1 still holds ($\sum n a_n x^{n-1}$ also has $R = 0$).</p>`,
          noteZh: String.raw`<p><strong>细节核查（$R = 0$ 情形）：</strong> 当 $R = 0$ 时，开区间 $(-R, R) = \emptyset$，在空集上谈可微性无实质意义；但第 1 部分依然成立——原级数半径为 $0$ 时，形式导级数半径同样为 $0$。</p>`
        }
      ]
    },
    {
      id: "4.5",
      titleEn: "4.5 Maclaurin & Taylor Series, Six Standard Expansions & Scope Boundary (Notes Sec 4.5–4.7, pp. 45–48)",
      titleZh: "4.5 麦克劳林与泰勒级数、六大标准展开式与课程范围界定（讲义 4.5–4.7 节，pp. 45–48）",
      intuition: {
        en: String.raw`<p>Suppose someone tells you that a smooth function $f(x)$ equals a power series $\sum_{n=0}^{\infty} a_n(x - c)^n$ on $(c - R, c + R)$ with $R > 0$. How can you read off a single hidden coefficient $a_m$ from infinitely many terms? Differentiating $m$ times (allowed by Theorem 41!) wipes out every term of degree $< m$ and turns $a_m(x-c)^m$ into the constant $m!\,a_m$; plugging in $x = c$ then wipes out every term of degree $> m$, leaving $a_m = f^{(m)}(c)/m!$.</p>
        <p>This gives us a remarkable shortcut—<strong>uniqueness (Theorem 42)</strong>: ANY legal algebraic derivation (substitution, addition, Cauchy product, differentiation) that writes $f(x)$ as a power series about $c$ automatically hands us its exact Taylor series, saving us from messy $n$th derivatives! At the same time, keep the converse warning sharp: being $C^\infty$ lets you <em>form</em> the Taylor series, but does NOT automatically guarantee the series converges back to $f(x)$.</p>`,
        zh: String.raw`<p>假设已知光滑函数 $f(x)$ 在开区间 $(c - R, c + R)\ (R > 0)$ 上等于某个幂级数 $\sum_{n=0}^{\infty} a_n(x - c)^n$，怎样从无穷多项里精准钓出第 $m$ 个系数 $a_m$？依据定理 41 逐项求导 $m$ 次：所有低于 $m$ 次的项全部求导归零，$a_m(x - c)^m$ 化为常数 $m!\,a_m$；再代入 $x = c$，所有高于 $m$ 次的项因含 $(c - c)^{n-m} = 0$ 全部消失，于是唯一的答案 $a_m = f^{(m)}(c)/m!$ 水落石出。</p>
        <p>这一<strong>系数唯一性（定理 42）</strong>带来了极大的计算红利：只要通过代换、加减、柯西乘积或求导把 $f(x)$ 合法展成 $(x - c)$ 的幂级数，它<strong>必然就是</strong> $f$ 的泰勒级数，完全不必去硬算 $f^{(n)}(c)$！但反过来务必清醒：无穷次可微只保证能“写出”泰勒级数，绝不保证级数一定收敛于 $f(x)$ 本身。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Definitions 25–26, Theorem 42 & J1SAS Scope Boundary (Taylor/Maclaurin Series & Uniqueness, Notes pp. 45–46)",
          labelZh: "定义 25–26、定理 42 与 J1SAS 范围界定（泰勒/麦克劳林级数与系数唯一性，讲义 pp. 45–46）",
          contentEn: String.raw`<ul>
            <li><strong>Definition 25 (Taylor Series, Notes p. 45):</strong> If $f^{(n)}(c)$ is defined for all $n \in \mathbb{N} \cup \{0\}$, the power series
            $$\sum_{n=0}^{\infty} \frac{f^{(n)}(c)}{n!}(x - c)^n = f(c) + \frac{f^{(1)}(c)}{1!}(x - c) + \frac{f^{(2)}(c)}{2!}(x - c)^2 + \frac{f^{(3)}(c)}{3!}(x - c)^3 + \cdots$$
            is called the <strong>Taylor series</strong> (泰勒级数) of $f$ about $c$.</li>
            <li><strong>Definition 26 (Maclaurin Series, Notes p. 46):</strong> The special case $c = 0$, namely $\sum_{n=0}^{\infty} \frac{f^{(n)}(0)}{n!} x^n$, is called the <strong>Maclaurin series</strong> (麦克劳林级数) of $f$.</li>
            <li><strong>Theorem 42 (Uniqueness of Power Series Expansion, Notes pp. 45–46):</strong> Let $c \in \mathbb{R}$ and $R \in (0, \infty]$. If $f(x) := \sum_{n=0}^{\infty} a_n(x - c)^n$ for all $x \in (c - R, c + R)$, then
            $$a_n = \frac{f^{(n)}(c)}{n!} \qquad \text{for all } n \in \mathbb{N} \cup \{0\}.$$
            Consequently, if $f$ admits a power series representation about $c$ on $(c - R, c + R)$, that power series <strong>must</strong> be its Taylor series about $c$.</li>
            <li><strong>CRITICAL J1SAS Scope Boundary (Notes p. 46):</strong> Being infinitely differentiable on an interval $I \ni c$ does <strong>not</strong> imply $f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(c)}{n!}(x - c)^n$ on $I$:
              <ul>
                <li><em>Failure 1 (Limited radius despite global $C^\infty$):</em> $f(x) = \frac{1}{1+x^2}$ is $C^\infty$ on all of $\mathbb{R}$, yet its Maclaurin series $\sum_{n=0}^{\infty} (-1)^n x^{2n}$ diverges for $|x| \ge 1$.</li>
                <li><em>Failure 2 (Converges everywhere, yet to the wrong function):</em> $g(x) = e^{-1/x^2}$ ($x \neq 0$), $g(0) = 0$ is $C^\infty$ on $\mathbb{R}$ with $g^{(n)}(0) = 0$ for all $n \ge 0$, so its Maclaurin series is identically $0$, equalling $g(x)$ ONLY at $x = 0$.</li>
                <li><em>Remainder Term &amp; Module Boundary:</em> Writing $f(x) = \sum_{n=0}^{m} \frac{f^{(n)}(c)}{n!}(x - c)^n + r_m(x)$ and investigating whether the remainder satisfies $\lim_{m\to\infty} r_m(x) = 0$ (so that $f(x)$ equals its Taylor series) is <strong>explicitly beyond the scope of J1SAS</strong> (Notes p. 46; deferred to a subsequent analysis module).</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定义 25（泰勒级数，讲义 p. 45）：</strong> 若 $f^{(n)}(c)$ 对一切 $n \in \mathbb{N} \cup \{0\}$ 均有定义，称幂级数
            $$\sum_{n=0}^{\infty} \frac{f^{(n)}(c)}{n!}(x - c)^n = f(c) + \frac{f^{(1)}(c)}{1!}(x - c) + \frac{f^{(2)}(c)}{2!}(x - c)^2 + \frac{f^{(3)}(c)}{3!}(x - c)^3 + \cdots$$
            为函数 $f$ 关于 $c$ 的<strong>泰勒级数（Taylor series）</strong>。</li>
            <li><strong>定义 26（麦克劳林级数，讲义 p. 46）：</strong> $c = 0$ 的特例 $\sum_{n=0}^{\infty} \frac{f^{(n)}(0)}{n!} x^n$ 称为 $f$ 的<strong>麦克劳林级数（Maclaurin series）</strong>。</li>
            <li><strong>定理 42（幂级数展开唯一性，讲义 pp. 45–46）：</strong> 固定 $c \in \mathbb{R}$ 与 $R \in (0, \infty]$。若在 $(c - R, c + R)$ 上有 $f(x) := \sum_{n=0}^{\infty} a_n(x - c)^n$，则对一切 $n \in \mathbb{N} \cup \{0\}$ 必有
            $$a_n = \frac{f^{(n)}(c)}{n!}.$$
            因此，若函数 $f$ 在 $(c - R, c + R)$ 上存在关于 $c$ 的幂级数展开，该展开式<strong>唯一地就是</strong> $f$ 关于 $c$ 的泰勒级数。</li>
            <li><strong>核心警示与 J1SAS 课程范围界定（讲义 p. 46）：</strong> 函数在区间 $I$ 上无穷次可微，绝不自动保证 $f(x) = \sum_{n=0}^{\infty}\frac{f^{(n)}(c)}{n!}(x - c)^n$ 在 $I$ 上成立：
              <ul>
                <li><em>反例一（处处光滑却半径受限）：</em> $f(x) = \frac{1}{1+x^2}$ 在整个 $\mathbb{R}$ 上 $C^\infty$，但其麦克劳林级数 $\sum_{n=0}^{\infty}(-1)^n x^{2n}$ 在 $|x| \ge 1$ 时发散；</li>
                <li><em>反例二（级数处处收敛却不等于原函数）：</em> 柯西平坦函数 $g(x) = e^{-1/x^2}\ (x\neq 0),\ g(0) = 0$ 在 $\mathbb{R}$ 上无穷次可微且 $g^{(n)}(0) = 0\ (\forall n \ge 0)$，其麦克劳林级数恒等于 $0$，仅在 $x = 0$ 一点等于 $g(x)$；</li>
                <li><em>余项与课程边界：</em> 将函数写作 $f(x) = \sum_{n=0}^{m}\frac{f^{(n)}(c)}{n!}(x - c)^n + r_m(x)$ 并通过验证余项 $\lim_{m\to\infty} r_m(x) = 0$ 来判定 $f(x)$ 何时等于其泰勒级数，在讲义第 46 页<strong>明确声明超出 J1SAS 课程范围</strong>（留待后续分析课程学习）。</li>
              </ul>
            </li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 42 (Notes pp. 45–46):</strong></p>
          <ol>
            <li><strong>Base case $m = 0$:</strong> Since $f^{(0)} = f$ and $0! = 1$, evaluating $f(x) = \sum_{n=0}^{\infty} a_n(x - c)^n$ at $x = c$ eliminates every term with $n \ge 1$, giving $f^{(0)}(c) = f(c) = a_0$, so $a_0 = \frac{f^{(0)}(c)}{0!}$.</li>
            <li><strong>Repeated differentiation via Theorem 41:</strong> Fix any $m \in \mathbb{N}$. Applying Theorem 41 (shifted to center $c$) inductively $m$ times on the open interval $(c - R, c + R)$ shows that $f^{(m)}(x)$ exists on $(c - R, c + R)$ and equals
            $$f^{(m)}(x) = \sum_{n=m}^{\infty} n(n - 1)\cdots(n - m + 1) a_n (x - c)^{n-m} = m!\, a_m + \sum_{n=m+1}^{\infty} n(n - 1)\cdots(n - m + 1) a_n (x - c)^{n-m}$$
            for every $x$ with $|x - c| < R$.</li>
            <li><strong>Evaluating at the center $x = c$:</strong> Since $c \in (c - R, c + R)$ (using $R > 0$) and $(c - c)^{n-m} = 0$ for every $n \ge m + 1$, every term in the tail sum vanishes at $x = c$, leaving $f^{(m)}(c) = m!\, a_m$, i.e., $a_m = \frac{f^{(m)}(c)}{m!}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 42 的证明（讲义 pp. 45–46）：</strong></p>
          <ol>
            <li><strong>起始情形 $m = 0$：</strong> 约定 $f^{(0)} = f,\ 0! = 1$。将 $x = c$ 代入 $f(x) = \sum_{n=0}^{\infty} a_n(x - c)^n$，所有 $n \ge 1$ 项均为 $0$，得 $f(c) = a_0 = \frac{f^{(0)}(c)}{0!}$。</li>
            <li><strong>反复调用定理 41 逐项求导 $m$ 次：</strong> 对任意 $m \in \mathbb{N}$，在开区间 $(c - R, c + R)$ 上连续应用 $m$ 次定理 41（平移至中心 $c$），得
            $$f^{(m)}(x) = \sum_{n=m}^{\infty} n(n - 1)\cdots(n - m + 1)a_n(x - c)^{n-m} = m!\, a_m + \sum_{n=m+1}^{\infty} n(n - 1)\cdots(n - m + 1)a_n(x - c)^{n-m}$$
            对一切满足 $|x - c| < R$ 的 $x$ 成立。</li>
            <li><strong>代入中心点 $x = c$：</strong> 因 $R > 0$，有 $c \in (c - R, c + R)$。将 $x = c$ 代入上式，所有 $n \ge m + 1$ 项均含正次幂 $(c - c)^{n-m} = 0$ 而全部消去，仅剩 $f^{(m)}(c) = m!\, a_m$，即 $a_m = \frac{f^{(m)}(c)}{m!}$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<p><strong>PDF Erratum Note (Notes p. 46, Remainder Index):</strong> On p. 46, the printed notes write $f(x) = \sum_{n=0}^{m}\frac{f^{(n)}(c)}{n!}(x - c)^n + r_n(x)$ and $\lim_{n\to\infty} r_n(x) = 0$—an index clash because $n$ is the dummy summation variable and $m$ is the truncation degree! Mathematically the remainder depends on the upper limit $m$, so it should be $r_m(x)$ with $\lim_{m\to\infty} r_m(x) = 0$ (corrected above).</p>`,
          noteZh: String.raw`<p><strong>原版讲义勘误说明（讲义 p. 46，余项下标错配）：</strong> 讲义第 46 页将部分和上界写为 $m$（求和哑标为 $n$），却把余项写作 $r_n(x)$ 与 $\lim_{n\to\infty} r_n(x) = 0$。由于 $n$ 是求和哑指标，余项只能依赖于截断阶数 $m$，应写作 $r_m(x)$ 与 $\lim_{m\to\infty} r_m(x) = 0$（上文已修正）。</p>`
        },
        {
          type: "method",
          labelEn: "Section 4.6–4.7 Master Table: Six Standard Expansions & Manipulation Playbook (Notes pp. 46–48)",
          labelZh: "4.6–4.7 节总表：六大标准展开式与幂级数构造四步法（讲义 pp. 46–48）",
          contentEn: String.raw`<p>Memorize the six benchmark expansions from <strong>Section 4.6 (Notes pp. 46–47, stated without proof)</strong> together with their exact intervals of validity (no formula sheet is provided in the J1SAS exam!):</p>
          <table class="step-table">
            <thead>
              <tr><th>#</th><th>Function $f(x)$</th><th>Maclaurin Expansion</th><th>Radius $R$</th><th>Exact Validity Interval</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>$e^x$</td><td>$1 + x + \frac{x^2}{2!} + \cdots = \sum_{n=0}^{\infty} \frac{x^n}{n!}$</td><td>$\infty$</td><td>$x \in \mathbb{R}$</td></tr>
              <tr><td>2</td><td>$\sin x$</td><td>$x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!}$</td><td>$\infty$</td><td>$x \in \mathbb{R}$</td></tr>
              <tr><td>3</td><td>$\cos x$</td><td>$1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!}$</td><td>$\infty$</td><td>$x \in \mathbb{R}$</td></tr>
              <tr><td>4</td><td>$(1+x)^\alpha$ ($\alpha \in \mathbb{R}$)</td><td>$1 + \alpha x + \frac{\alpha(\alpha-1)}{2!}x^2 + \cdots = \sum_{n=0}^{\infty} \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!} x^n$</td><td>$1$ <em>(or $\infty$ if $\alpha \in \mathbb{N}\cup\{0\}$)</em></td><td>$|x| < 1$ <em>(all $\mathbb{R}$ if $\alpha \in \mathbb{N}\cup\{0\}$)</em></td></tr>
              <tr><td>5</td><td>$\frac{1}{1-x}$ and $\frac{1}{1+x}$</td><td>$\sum_{n=0}^{\infty} x^n$ and $\sum_{n=0}^{\infty} (-1)^n x^n$ <em>(special case $\alpha = -1$)</em></td><td>$1$</td><td>$|x| < 1$</td></tr>
              <tr><td>6</td><td>$\ln(1+x)$</td><td>$x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \cdots = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{x^n}{n}$</td><td>$1$</td><td>$-1 < x \le 1$ <em>(note $x = 1$ included!)</em></td></tr>
            </tbody>
          </table>
          <p><strong>Four Algebraic Moves (Notes Sec. 4.7, Examples 51–54):</strong> Thanks to Theorem 42 (uniqueness), you rarely compute $f^{(n)}(c)$ directly—instead combine the 6 base formulas using:</p>
          <ol>
            <li><strong>Substitution (Ex. 51):</strong> Replace $x$ by $u(x)$ (e.g. $t = -3x$ in $e^t$, $t = 2x$ in $\cos t$) AND substitute $u(x)$ into the validity condition!</li>
            <li><strong>Termwise Addition / Subtraction (Ex. 52):</strong> Align matching powers of $x^n$ and combine coefficients on the intersection of validity intervals.</li>
            <li><strong>Truncated Multiplication / Cauchy Product (Ex. 53):</strong> To expand $f(x)g(x)$ up to $x^m$, truncate both factors at $x^m$ and collect all products $a_k b_{n-k} x^n$ with $0 \le n \le m$.</li>
            <li><strong>Center Shift $x = c + (x - c)$ (Ex. 54):</strong> Rewrite exponents as $e^x = e^c e^{x-c}$, and rewrite linear denominators as $ax + b = a(x-c) + (ac+b) = (ac+b)\left(1 - \frac{-a(x-c)}{ac+b}\right)$ before applying $\frac{1}{1-u} = \sum u^n$ for $|u| < 1$.</li>
          </ol>`,
          contentZh: String.raw`<p>期末考试不附公式表，务必熟记<strong>讲义 4.6 节（pp. 46–47，直接给出不证）</strong>的六大核心麦克劳林展开式及其精确有效区间：</p>
          <table class="step-table">
            <thead>
              <tr><th>编号</th><th>函数 $f(x)$</th><th>麦克劳林展开式</th><th>收敛半径 $R$</th><th>精确有效区间</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>$e^x$</td><td>$1 + x + \frac{x^2}{2!} + \cdots = \sum_{n=0}^{\infty} \frac{x^n}{n!}$</td><td>$\infty$</td><td>$x \in \mathbb{R}$</td></tr>
              <tr><td>2</td><td>$\sin x$</td><td>$x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!}$</td><td>$\infty$</td><td>$x \in \mathbb{R}$</td></tr>
              <tr><td>3</td><td>$\cos x$</td><td>$1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!}$</td><td>$\infty$</td><td>$x \in \mathbb{R}$</td></tr>
              <tr><td>4</td><td>$(1+x)^\alpha$（$\alpha \in \mathbb{R}$）</td><td>$1 + \alpha x + \frac{\alpha(\alpha-1)}{2!}x^2 + \cdots = \sum_{n=0}^{\infty} \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!} x^n$</td><td>$1$ <em>（$\alpha \in \mathbb{N}\cup\{0\}$ 时为 $\infty$）</em></td><td>$|x| < 1$ <em>（非负整数次多项式对 $\mathbb{R}$ 成立）</em></td></tr>
              <tr><td>5</td><td>$\frac{1}{1-x}$ 与 $\frac{1}{1+x}$</td><td>$\sum_{n=0}^{\infty} x^n$ 与 $\sum_{n=0}^{\infty} (-1)^n x^n$ <em>（$\alpha = -1$ 特例）</em></td><td>$1$</td><td>$|x| < 1$</td></tr>
              <tr><td>6</td><td>$\ln(1+x)$</td><td>$x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \cdots = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{x^n}{n}$</td><td>$1$</td><td>$-1 < x \le 1$ <em>（注意含右端点 $x = 1$！）</em></td></tr>
            </tbody>
          </table>
          <p><strong>四大实战构造手法（讲义 4.7 节，例 51–54）：</strong> 依托定理 42 的唯一性，极少需要硬算高阶导数，优先组合使用以下四步：</p>
          <ol>
            <li><strong>变量代换（例 51）：</strong> 将标准式中的 $x$ 换为 $u(x)$（如 $e^t$ 中令 $t = -3x$、$\cos t$ 中令 $t = 2x$），并同步将 $u(x)$ 代入有效区间不等式！</li>
            <li><strong>逐项加减（例 52）：</strong> 对齐同次幂 $x^n$ 合并同类项，有效区间至少覆盖两者的交集。</li>
            <li><strong>截断相乘 / 柯西乘积（例 53）：</strong> 若只要求展开到 $x^m$，两因子均截断至 $x^m$，再按次幂收集 $0 \le n \le m$ 的所有乘积项 $a_k b_{n-k} x^n$。</li>
            <li><strong>中心平移 $x = c + (x - c)$（例 54）：</strong> 指数写成 $e^x = e^c e^{x-c}$；一次分母写成 $ax + b = a(x-c) + (ac+b) = (ac+b)\left(1 - \frac{-a(x-c)}{ac+b}\right)$，再套用 $\frac{1}{1-u} = \sum u^n$（$|u| < 1$）。</li>
          </ol>`,
          noteEn: String.raw`<p><strong>Common Error $\to$ Why It Fails $\to$ Correct Check:</strong> Expanding $\frac{1}{3x+2}$ about $c = -2$ and writing "valid for $|x + 2| < 1$" forgets the rescaling inside $\frac{1}{1 - u}$! Here $u = \frac{3(x+2)}{4}$, so $|u| < 1 \iff |x + 2| < \frac{4}{3}$. Quick geometric sanity check: the nearest pole of $\frac{1}{3x+2}$ is $x = -\frac{2}{3}$, whose distance from $c = -2$ is $\left|-2 - \left(-\frac{2}{3}\right)\right| = \frac{4}{3} = R$!</p>`,
          noteZh: String.raw`<p><strong>常见错误 $\to$ 错因 $\to$ 快速验算：</strong> 把 $\frac{1}{3x+2}$ 在 $c = -2$ 处展开后随手写“$|x+2| < 1$”是典型失误！套用 $\frac{1}{1-u}$ 时必须把 $u = \frac{3(x+2)}{4}$ 代入 $|u| < 1$，得 $|x + 2| < \frac{4}{3}$。几何速检法：有理函数最近的极点 $x = -\frac{2}{3}$ 到展开中心 $c = -2$ 的距离恰好为 $\left|-2 - (-\frac{2}{3})\right| = \frac{4}{3} = R$！</p>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "sas-ch6-ex1",
      sourceEn: "Notes Sec. 4.2, Theorem 38 Proof Case 3 — The '(Why?)' Step (Notes p. 43)",
      sourceZh: "讲义 4.2 节留白：定理 38 情形 3 证明中的 “(Why?)” 步（讲义 p. 43）",
      questionEn: String.raw`<p>In Case 3 of the proof of the Cauchy–Hadamard Theorem (Theorem 38, Notes p. 43), we have $\rho := \limsup_{n\to\infty}|a_n|^{1/n} \in (0, \infty)$.</p>
      <ol>
        <li>Prove rigorously the step marked <em>"(Why?)"</em>: if $x \in \mathbb{R}$ satisfies $|x| < \frac{1}{\rho}$, then there exists $\epsilon > 0$ such that $|x| < \frac{1}{\rho + \epsilon}$.</li>
        <li>Prove the companion step in the second half of Case 3: if $x \in \mathbb{R}$ satisfies $|x| > \frac{1}{\rho}$, then there exists $\epsilon > 0$ such that $|x| > \frac{1}{\rho - \epsilon} > 0$, and explain why enforcing $\epsilon < \rho$ is essential.</li>
      </ol>`,
      questionZh: String.raw`<p>在柯西–阿达马定理（定理 38，讲义 p. 43）的情形 3 证明中，已知 $\rho := \limsup_{n\to\infty}|a_n|^{1/n} \in (0, \infty)$。</p>
      <ol>
        <li>严格证明讲义标注 <em>“(Why?)”</em> 的一步：若实数 $x$ 满足 $|x| < \frac{1}{\rho}$，则存在 $\epsilon > 0$ 使得 $|x| < \frac{1}{\rho + \epsilon}$。</li>
        <li>严格证明情形 3 后半段的对称步骤：若实数 $x$ 满足 $|x| > \frac{1}{\rho}$，则存在 $\epsilon > 0$ 使得 $|x| > \frac{1}{\rho - \epsilon} > 0$，并说明为何必须限制 $\epsilon < \rho$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Separate $x = 0$ from $x \neq 0$ so division by $|x|$ is legal, then choose $\epsilon$ explicitly as half the gap between $\rho$ and $\frac{1}{|x|}$.</p>
      <ol>
        <li><strong>Part 1 ($|x| < \frac{1}{\rho} \implies \exists \epsilon > 0,\ |x| < \frac{1}{\rho + \epsilon}$):</strong>
          <ul>
            <li><em>Subcase $x = 0$:</em> Take any $\epsilon > 0$, e.g. $\epsilon = 1$. Since $\rho > 0$, we have $\rho + 1 > 0$, so $|x| = 0 < \frac{1}{\rho + 1}$.</li>
            <li><em>Subcase $0 < |x| < \frac{1}{\rho}$:</em> Since both $|x| > 0$ and $\rho > 0$, taking reciprocals reverses the inequality to $\frac{1}{|x|} > \rho$, hence $\frac{1}{|x|} - \rho > 0$. Define
            $$\epsilon := \frac{1}{2}\left(\frac{1}{|x|} - \rho\right) > 0.$$
            Then $\rho + \epsilon = \frac{1}{2}\left(\rho + \frac{1}{|x|}\right) < \frac{1}{|x|}$ (and $\rho + \epsilon > \rho > 0$). Taking reciprocals again gives $|x| < \frac{1}{\rho + \epsilon}$.</li>
          </ul>
        </li>
        <li><strong>Part 2 ($|x| > \frac{1}{\rho} \implies \exists \epsilon > 0,\ |x| > \frac{1}{\rho - \epsilon} > 0$):</strong>
          <ul>
            <li>Since $|x| > \frac{1}{\rho} > 0$, taking reciprocals gives $0 < \frac{1}{|x|} < \rho$, so $\rho - \frac{1}{|x|} > 0$. Define
            $$\epsilon := \frac{1}{2}\left(\rho - \frac{1}{|x|}\right).$$</li>
            <li>Clearly $\epsilon > 0$, and moreover $\rho - \epsilon = \frac{1}{2}\left(\rho + \frac{1}{|x|}\right) > \frac{1}{|x|} > 0$, which simultaneously verifies $\epsilon < \rho$ and $\rho - \epsilon > 0$.</li>
            <li>Taking reciprocals of $0 < \frac{1}{|x|} < \rho - \epsilon$ yields $0 < \frac{1}{\rho - \epsilon} < |x|$.</li>
            <li><em>Why $\epsilon < \rho$ is essential:</em> If $\epsilon = \rho$, the fraction $\frac{1}{\rho - \epsilon}$ divides by $0$; if $\epsilon > \rho$, then $\rho - \epsilon < 0$, so $\frac{1}{\rho - \epsilon} < 0$, which breaks both the positivity claim $\frac{1}{\rho - \epsilon} > 0$ and the subsequent multiplication $|a_{n_i}|^{1/n_i}|x| > (\rho - \epsilon)\cdot\frac{1}{\rho - \epsilon} = 1$ (multiplying an inequality by a negative factor reverses the sign!). $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先将 $x = 0$ 与 $x \neq 0$ 分开以确保 $\frac{1}{|x|}$ 有意义，再显式取 $\epsilon$ 为 $\rho$ 与 $\frac{1}{|x|}$ 之间正间隙的一半。</p>
      <ol>
        <li><strong>第 1 问（$|x| < \frac{1}{\rho} \implies \exists \epsilon > 0,\ |x| < \frac{1}{\rho + \epsilon}$）：</strong>
          <ul>
            <li><em>情形 $x = 0$：</em> 任取 $\epsilon = 1 > 0$，因 $\rho > 0$，显然 $|x| = 0 < \frac{1}{\rho + 1}$。</li>
            <li><em>情形 $0 < |x| < \frac{1}{\rho}$：</em> 因 $|x| > 0$ 且 $\rho > 0$，两边取倒数得 $\frac{1}{|x|} > \rho$，故 $\frac{1}{|x|} - \rho > 0$。显式令
            $$\epsilon := \frac{1}{2}\left(\frac{1}{|x|} - \rho\right) > 0,$$
            则 $0 < \rho + \epsilon = \frac{1}{2}\left(\rho + \frac{1}{|x|}\right) < \frac{1}{|x|}$。再次取倒数即得 $|x| < \frac{1}{\rho + \epsilon}$。</li>
          </ul>
        </li>
        <li><strong>第 2 问（$|x| > \frac{1}{\rho} \implies \exists \epsilon > 0,\ |x| > \frac{1}{\rho - \epsilon} > 0$）：</strong>
          <ul>
            <li>由 $|x| > \frac{1}{\rho} > 0$ 取倒数得 $0 < \frac{1}{|x|} < \rho$。显式令
            $$\epsilon := \frac{1}{2}\left(\rho - \frac{1}{|x|}\right) > 0.$$</li>
            <li>计算得 $\rho - \epsilon = \frac{1}{2}\left(\rho + \frac{1}{|x|}\right) > \frac{1}{|x|} > 0$，自然保证 $\epsilon < \rho$ 且 $\rho - \epsilon > 0$。</li>
            <li>对 $0 < \frac{1}{|x|} < \rho - \epsilon$ 取倒数即得 $0 < \frac{1}{\rho - \epsilon} < |x|$。</li>
            <li><em>为何必须保证 $\epsilon < \rho$：</em> 若 $\epsilon = \rho$ 则分母为零无意义；若 $\epsilon > \rho$ 则 $\rho - \epsilon < 0$，既破坏正性 $\frac{1}{\rho - \epsilon} > 0$，又会使后续关键步骤“由 $|a_{n_i}|^{1/n_i} > \rho - \epsilon$ 与 $|x| > \frac{1}{\rho - \epsilon}$ 相乘得 $|a_{n_i}|^{1/n_i}|x| > 1$”彻底失效（同乘负数会反转不等号）。 $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Whenever a strict inequality $A < B$ between positive reals appears in an analysis proof, setting $\epsilon = \frac{1}{2}(B - A)$ creates a clean buffer room $(A + \epsilon < B)$ with zero hand-waving about continuity.`,
      keyPointZh: String.raw`分析证明中只要出现正实数的严格不等式 $A < B$，显式取缓冲量 $\epsilon = \frac{1}{2}(B - A)$ 即可严格插入中间值，无需依赖尚未证明的函数连续性。`
    },
    {
      id: "sas-ch6-ex2",
      sourceEn: "Notes Sec. 4.7, Examples 51 & 52 (Maclaurin Substitution & Subtraction, Notes p. 47)",
      sourceZh: "讲义 4.7 节例 51 与例 52（标准展开式代换与逐项相减，讲义 p. 47）",
      questionEn: String.raw`<p>Using the standard expansions in Section 4.6:</p>
      <ol>
        <li>Find the complete Maclaurin series (with general term and validity interval) of $e^{-3x}$ and $\cos(2x)$.</li>
        <li>Compute the Maclaurin series of $f(x) = e^{-3x} - \cos(2x)$ up to the $x^4$ term, and justify why this must be the Maclaurin series of $f$ without computing $f^{(n)}(0)$.</li>
      </ol>`,
      questionZh: String.raw`<p>利用 4.6 节的标准麦克劳林展开式：</p>
      <ol>
        <li>分别求出 $e^{-3x}$ 与 $\cos(2x)$ 的完整麦克劳林级数（写出通项与有效区间）。</li>
        <li>求 $f(x) = e^{-3x} - \cos(2x)$ 展开至 $x^4$ 项的麦克劳林级数，并说明为何无需计算 $f^{(n)}(0)$ 就能断言它必是 $f$ 的麦克劳林级数。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Substitute $t = -3x$ into $e^t$ and $t = 2x$ into $\cos t$, align powers up to $x^4$, and invoke Theorem 42 (uniqueness) to identify the resulting power series as the Maclaurin series.</p>
      <ol>
        <li><strong>Part 1 (Example 51):</strong>
          <ul>
            <li>From $e^t = \sum_{n=0}^{\infty} \frac{t^n}{n!}$ (valid for all $t \in \mathbb{R}$), substituting $t = -3x$ gives, for all $x \in \mathbb{R}$:
            $$e^{-3x} = \sum_{n=0}^{\infty} \frac{(-3)^n}{n!} x^n = 1 - 3x + \frac{9}{2}x^2 - \frac{9}{2}x^3 + \frac{27}{8}x^4 - \cdots.$$
            <em>(Check: $\frac{(-3)^3}{3!} = \frac{-27}{6} = -\frac{9}{2}$ and $\frac{(-3)^4}{4!} = \frac{81}{24} = \frac{27}{8}$.)</em></li>
            <li>From $\cos t = \sum_{n=0}^{\infty} (-1)^n \frac{t^{2n}}{(2n)!}$ (valid for all $t \in \mathbb{R}$), substituting $t = 2x$ gives, for all $x \in \mathbb{R}$:
            $$\cos(2x) = \sum_{n=0}^{\infty} (-1)^n \frac{2^{2n}}{(2n)!} x^{2n} = 1 - 2x^2 + \frac{2}{3}x^4 - \cdots.$$
            <em>(Check: $\frac{2^2}{2!} = \frac{4}{2} = 2$ and $\frac{2^4}{4!} = \frac{16}{24} = \frac{2}{3}$.)</em></li>
          </ul>
        </li>
        <li><strong>Part 2 (Example 52 &amp; Uniqueness):</strong> Since both power series have $R = \infty$, Section 4.3.1 permits term-by-term subtraction for all $x \in \mathbb{R}$:
          $$e^{-3x} - \cos(2x) = (1 - 1) + (-3)x + \left(\frac{9}{2} - (-2)\right)x^2 + \left(-\frac{9}{2}\right)x^3 + \left(\frac{81}{24} - \frac{16}{24}\right)x^4 + \cdots$$
          $$= -3x + \frac{13}{2}x^2 - \frac{9}{2}x^3 + \frac{65}{24}x^4 + \cdots.$$
          Because this power series equals $f(x)$ on $\mathbb{R} = (-\infty, \infty)$, <strong>Theorem 42</strong> guarantees that its coefficients are uniquely $a_n = \frac{f^{(n)}(0)}{n!}$, so it IS the Maclaurin series of $f$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 分别将 $t = -3x$ 代入 $e^t$、$t = 2x$ 代入 $\cos t$，逐项对齐相减至 $x^4$，再由定理 42（展开唯一性）确认所得级数即麦克劳林级数。</p>
      <ol>
        <li><strong>第 1 问（例 51）：</strong>
          <ul>
            <li>在 $e^t = \sum_{n=0}^{\infty}\frac{t^n}{n!}\ (t \in \mathbb{R})$ 中令 $t = -3x$，得对一切 $x \in \mathbb{R}$：
            $$e^{-3x} = \sum_{n=0}^{\infty} \frac{(-3)^n}{n!} x^n = 1 - 3x + \frac{9}{2}x^2 - \frac{9}{2}x^3 + \frac{27}{8}x^4 - \cdots.$$
            <em>（核对：$\frac{(-3)^3}{6} = -\frac{9}{2}$，$\frac{(-3)^4}{24} = \frac{81}{24} = \frac{27}{8}$。）</em></li>
            <li>在 $\cos t = \sum_{n=0}^{\infty}(-1)^n\frac{t^{2n}}{(2n)!}\ (t \in \mathbb{R})$ 中令 $t = 2x$，得对一切 $x \in \mathbb{R}$：
            $$\cos(2x) = \sum_{n=0}^{\infty} (-1)^n \frac{2^{2n}}{(2n)!} x^{2n} = 1 - 2x^2 + \frac{2}{3}x^4 - \cdots.$$
            <em>（核对：$\frac{2^2}{2!} = 2$，$\frac{2^4}{4!} = \frac{16}{24} = \frac{2}{3}$。）</em></li>
          </ul>
        </li>
        <li><strong>第 2 问（例 52 与唯一性依据）：</strong> 两级数收敛半径均为 $R = \infty$，由 4.3.1 节可在 $\mathbb{R}$ 上逐项相减：
          $$e^{-3x} - \cos(2x) = (1 - 1) - 3x + \left(\frac{9}{2} + 2\right)x^2 - \frac{9}{2}x^3 + \left(\frac{81}{24} - \frac{16}{24}\right)x^4 + \cdots$$
          $$= -3x + \frac{13}{2}x^2 - \frac{9}{2}x^3 + \frac{65}{24}x^4 + \cdots.$$
          因该幂级数在整个 $\mathbb{R}$ 上精确等于 $f(x)$，由<strong>定理 42</strong> 知其系数必唯一等于 $\frac{f^{(n)}(0)}{n!}$，从而就是 $f$ 的麦克劳林级数。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Keep the common denominator $24 = 4!$ visible until the final subtraction ($\frac{81}{24} - \frac{16}{24} = \frac{65}{24}$) to prevent sign/arithmetic mistakes under no-calculator exam conditions.`,
      keyPointZh: String.raw`在禁用计算器的考场上，先保留统一分母 $24 = 4!$ 再做减法（$\frac{81}{24} - \frac{16}{24} = \frac{65}{24}$），可大幅降低通分与符号失误率。`
    },
    {
      id: "sas-ch6-ex3",
      sourceEn: "Notes Sec. 4.7, Example 53 (Cauchy Product of e^{-3x} cos(2x) up to x^4, Notes p. 48)",
      sourceZh: "讲义 4.7 节例 53（e^{-3x} cos(2x) 展至 x^4 的柯西乘积，讲义 p. 48）",
      questionEn: String.raw`<p>Compute the Maclaurin series of $f(x) = e^{-3x}\cos(2x)$ as far as the term involving $x^4$ using the 0-indexed Cauchy product (Sec. 4.3.2), and verify each coefficient cleanly.</p>`,
      questionZh: String.raw`<p>利用零起始柯西乘积（4.3.2 节）将 $f(x) = e^{-3x}\cos(2x)$ 展开成麦克劳林级数直至 $x^4$ 项，并逐项核验系数。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Both $e^{-3x} = \sum_{n=0}^{\infty} a_n x^n$ and $\cos(2x) = \sum_{n=0}^{\infty} b_n x^n$ have radius $R = \infty$, so Section 4.3.2 validates $c_n = \sum_{k=0}^{n} a_k b_{n-k}$ for all $x \in \mathbb{R}$.</p>
      <ol>
        <li><strong>List coefficients up to degree 4:</strong>
          <ul>
            <li>$e^{-3x}$: $a_0 = 1,\ a_1 = -3,\ a_2 = \frac{9}{2},\ a_3 = -\frac{9}{2},\ a_4 = \frac{81}{24} = \frac{27}{8}$.</li>
            <li>$\cos(2x)$: $b_0 = 1,\ b_1 = 0,\ b_2 = -2,\ b_3 = 0,\ b_4 = \frac{16}{24} = \frac{2}{3}$.</li>
          </ul>
        </li>
        <li><strong>Compute $c_n = \sum_{k=0}^{n} a_k b_{n-k}$ degree by degree:</strong>
          <table class="step-table">
            <thead>
              <tr><th>Degree $n$</th><th>Nonzero pairs $a_k b_{n-k}$</th><th>Exact $c_n$</th></tr>
            </thead>
            <tbody>
              <tr><td>$0$</td><td>$a_0 b_0 = 1 \cdot 1$</td><td>$1$</td></tr>
              <tr><td>$1$</td><td>$a_1 b_0 = (-3)(1)$</td><td>$-3$</td></tr>
              <tr><td>$2$</td><td>$a_0 b_2 + a_2 b_0 = 1(-2) + \frac{9}{2}(1) = \frac{9 - 4}{2}$</td><td>$\frac{5}{2}$</td></tr>
              <tr><td>$3$</td><td>$a_1 b_2 + a_3 b_0 = (-3)(-2) + (-\frac{9}{2})(1) = 6 - \frac{9}{2}$</td><td>$\frac{3}{2}$</td></tr>
              <tr><td>$4$</td><td>$a_0 b_4 + a_2 b_2 + a_4 b_0 = \frac{16}{24} + \frac{9}{2}(-2) + \frac{81}{24} = \frac{16 - 216 + 81}{24}$</td><td>$-\frac{119}{24}$</td></tr>
            </tbody>
          </table>
        </li>
        <li><strong>Result &amp; cross-check:</strong> Hence, for all $x \in \mathbb{R}$,
          $$e^{-3x}\cos(2x) = 1 - 3x + \frac{5}{2}x^2 + \frac{3}{2}x^3 - \frac{119}{24}x^4 + \cdots.$$
          <em>(Bonus sanity check: since $e^{-3x}\cos(2x) = \operatorname{Re}\big(e^{(-3+2i)x}\big)$, $c_n = \frac{\operatorname{Re}((-3+2i)^n)}{n!}$; indeed $(-3+2i)^2 = 5 - 12i \implies c_2 = \frac{5}{2}$, $(-3+2i)^3 = 9 + 46i \implies c_3 = \frac{9}{6} = \frac{3}{2}$, and $(-3+2i)^4 = (5-12i)^2 = -119 - 120i \implies c_4 = -\frac{119}{24}$!)</em> $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 因子 $e^{-3x} = \sum_{n=0}^{\infty} a_n x^n$ 与 $\cos(2x) = \sum_{n=0}^{\infty} b_n x^n$ 半径皆为 $\infty$，由 4.3.2 节可在 $\mathbb{R}$ 上逐项作零起始柯西乘积 $c_n = \sum_{k=0}^{n} a_k b_{n-k}$。</p>
      <ol>
        <li><strong>列出两因子至 4 次的系数：</strong>
          <ul>
            <li>$e^{-3x}$：$a_0 = 1,\ a_1 = -3,\ a_2 = \frac{9}{2},\ a_3 = -\frac{9}{2},\ a_4 = \frac{81}{24} = \frac{27}{8}$；</li>
            <li>$\cos(2x)$：$b_0 = 1,\ b_1 = 0,\ b_2 = -2,\ b_3 = 0,\ b_4 = \frac{16}{24} = \frac{2}{3}$。</li>
          </ul>
        </li>
        <li><strong>按次幂逐阶收集乘积系数 $c_n = \sum_{k=0}^{n} a_k b_{n-k}$：</strong>
          <table class="step-table">
            <thead>
              <tr><th>次数 $n$</th><th>非零乘积配对 $a_k b_{n-k}$</th><th>精确系数 $c_n$</th></tr>
            </thead>
            <tbody>
              <tr><td>$0$</td><td>$a_0 b_0 = 1 \cdot 1$</td><td>$1$</td></tr>
              <tr><td>$1$</td><td>$a_1 b_0 = (-3)(1)$</td><td>$-3$</td></tr>
              <tr><td>$2$</td><td>$a_0 b_2 + a_2 b_0 = -2 + \frac{9}{2}$</td><td>$\frac{5}{2}$</td></tr>
              <tr><td>$3$</td><td>$a_1 b_2 + a_3 b_0 = (-3)(-2) - \frac{9}{2} = 6 - \frac{9}{2}$</td><td>$\frac{3}{2}$</td></tr>
              <tr><td>$4$</td><td>$a_0 b_4 + a_2 b_2 + a_4 b_0 = \frac{16}{24} - 9 + \frac{81}{24} = \frac{16 - 216 + 81}{24}$</td><td>$-\frac{119}{24}$</td></tr>
            </tbody>
          </table>
        </li>
        <li><strong>结论与复指数交叉验算：</strong>
          $$e^{-3x}\cos(2x) = 1 - 3x + \frac{5}{2}x^2 + \frac{3}{2}x^3 - \frac{119}{24}x^4 + \cdots.$$
          <em>（复数速验：$e^{-3x}\cos(2x) = \operatorname{Re}\big(e^{(-3+2i)x}\big)$，故 $c_n = \frac{\operatorname{Re}((-3+2i)^n)}{n!}$；算得 $(-3+2i)^2 = 5 - 12i \implies c_2 = \frac{5}{2}$，$(-3+2i)^3 = 9 + 46i \implies c_3 = \frac{3}{2}$，$(-3+2i)^4 = -119 - 120i \implies c_4 = -\frac{119}{24}$，全数吻合！）</em> $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Because $\cos(2x)$ has only even powers ($b_1 = b_3 = 0$), organizing the Cauchy product in a degree table prevents missed cross-terms such as $a_2 b_2 = \frac{9}{2}(-2) = -9$ inside $c_4$.`,
      keyPointZh: String.raw`因 $\cos(2x)$ 仅含偶次幂（$b_1 = b_3 = 0$），按次数列表配对计算柯西乘积可彻底避免漏掉诸如 $c_4$ 中的交叉项 $a_2 b_2 = \frac{9}{2}(-2) = -9$。`
    },
    {
      id: "sas-ch6-ex4",
      sourceEn: "Notes Sec. 4.7, Example 54 (Taylor Series About c = 1 and c = -2, Notes p. 48)",
      sourceZh: "讲义 4.7 节例 54（非零中心 c = 1 与 c = -2 处的泰勒展开，讲义 p. 48）",
      questionEn: String.raw`<p>Find the Taylor series (general term and exact interval of validity) for:</p>
      <ol>
        <li>$f(x) = e^x$ about $c = 1$;</li>
        <li>$g(x) = \frac{1}{3x + 2}$ about $c = -2$.</li>
      </ol>`,
      questionZh: String.raw`<p>求下列函数在指定中心 $c$ 处的泰勒级数（写出通项及精确有效区间）：</p>
      <ol>
        <li>$f(x) = e^x$ 关于 $c = 1$ 的泰勒级数；</li>
        <li>$g(x) = \frac{1}{3x + 2}$ 关于 $c = -2$ 的泰勒级数。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Write every occurrence of $x$ explicitly in terms of the shifted variable $t = x - c$, then apply the standard Maclaurin formulas of $e^t$ and $\frac{1}{1-u}$.</p>
      <ol>
        <li><strong>Part 1 — $e^x$ about $c = 1$:</strong> Set $t = x - 1$, so $x = 1 + t$. Factoring out $e^1 = e$:
          $$e^x = e^{1 + (x - 1)} = e \cdot e^{x-1} = e \sum_{n=0}^{\infty} \frac{(x - 1)^n}{n!} = \sum_{n=0}^{\infty} \frac{e}{n!}(x - 1)^n = e + e(x - 1) + \frac{e}{2}(x - 1)^2 + \cdots,$$
          valid for <strong>all $x \in \mathbb{R}$</strong> ($R = \infty$). By Theorem 42, this is the Taylor series of $e^x$ about $c = 1$.</li>
        <li><strong>Part 2 — $\frac{1}{3x + 2}$ about $c = -2$:</strong> Set $t = x - (-2) = x + 2$, so $x = t - 2$. Rewrite the denominator in powers of $t$ and factor out the constant term $-4$:
          $$3x + 2 = 3(x + 2) - 6 + 2 = 3(x + 2) - 4 = -4\left(1 - \frac{3(x + 2)}{4}\right).$$
          Now substitute $u = \frac{3(x + 2)}{4}$ into $\frac{1}{1 - u} = \sum_{n=0}^{\infty} u^n$ (valid iff $|u| < 1$):
          $$\frac{1}{3x + 2} = -\frac{1}{4}\cdot\frac{1}{1 - \frac{3(x+2)}{4}} = -\frac{1}{4}\sum_{n=0}^{\infty} \left(\frac{3(x + 2)}{4}\right)^n = -\sum_{n=0}^{\infty} \frac{3^n}{4^{n+1}}(x + 2)^n$$
          $$= -\frac{1}{4} - \frac{3}{16}(x + 2) - \frac{9}{64}(x + 2)^2 - \cdots.$$
          <strong>Validity interval:</strong> $|u| < 1 \iff \left|\frac{3(x + 2)}{4}\right| < 1 \iff |x + 2| < \frac{4}{3}$, i.e. $R = \frac{4}{3}$ and $x \in \left(-\frac{10}{3}, -\frac{2}{3}\right)$. At both endpoints $|u| = 1$, the general term has magnitude $\frac{1}{4} \not\to 0$, so the series diverges at both endpoints. <em>(Geometric sanity check: the pole is at $x = -\frac{2}{3}$, at distance $\left|-2 - (-\frac{2}{3})\right| = \frac{4}{3}$ from $c = -2$!)</em> $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 把表达式里全部的 $x$ 改写为平移变量 $t = x - c$，再分别套用 $e^t$ 与 $\frac{1}{1-u}$ 的标准展开式。</p>
      <ol>
        <li><strong>第 1 问 —— $e^x$ 关于 $c = 1$：</strong> 令 $t = x - 1$，将常数因子 $e$ 提到级数外：
          $$e^x = e^{1 + (x - 1)} = e \cdot e^{x-1} = e\sum_{n=0}^{\infty}\frac{(x - 1)^n}{n!} = \sum_{n=0}^{\infty}\frac{e}{n!}(x - 1)^n = e + e(x - 1) + \frac{e}{2}(x - 1)^2 + \cdots,$$
          对<strong>一切 $x \in \mathbb{R}$</strong> 均成立（$R = \infty$）。由定理 42 知其必为 $e^x$ 在 $c = 1$ 处的泰勒级数。</li>
        <li><strong>第 2 问 —— $\frac{1}{3x + 2}$ 关于 $c = -2$：</strong> 令 $t = x - (-2) = x + 2$，先将分母改写为关于 $t$ 的一次式并提取常数项 $-4$：
          $$3x + 2 = 3(x + 2) - 6 + 2 = 3(x + 2) - 4 = -4\left(1 - \frac{3(x + 2)}{4}\right).$$
          将 $u = \frac{3(x + 2)}{4}$ 代入 $\frac{1}{1 - u} = \sum_{n=0}^{\infty} u^n$（当且仅当 $|u| < 1$ 收敛）：
          $$\frac{1}{3x + 2} = -\frac{1}{4}\cdot\frac{1}{1 - \frac{3(x + 2)}{4}} = -\frac{1}{4}\sum_{n=0}^{\infty}\left(\frac{3(x + 2)}{4}\right)^n = -\sum_{n=0}^{\infty}\frac{3^n}{4^{n+1}}(x + 2)^n$$
          $$= -\frac{1}{4} - \frac{3}{16}(x + 2) - \frac{9}{64}(x + 2)^2 - \cdots.$$
          <strong>有效区间：</strong> $|u| < 1 \iff |x + 2| < \frac{4}{3}$，即 $R = \frac{4}{3}$ 且开区间为 $\left(-\frac{10}{3}, -\frac{2}{3}\right)$；两端点处通项绝对值恒为 $\frac{1}{4} \not\to 0$，均发散。<em>（几何速检：极点 $x = -\frac{2}{3}$ 到中心 $c = -2$ 的距离恰好为 $\frac{4}{3}$！）</em> $\square$</li>
      </ol>`,
      keyPointEn: String.raw`For any rational term $\frac{1}{ax+b}$ expanded about $c$, always write $ax + b = (ac + b)\left[1 - \left(-\frac{a}{ac+b}\right)(x-c)\right]$: the constant factor is $ac+b$ and the radius is automatically $R = \left|\frac{ac+b}{a}\right| = \left|c - \left(-\frac{b}{a}\right)\right|$.`,
      keyPointZh: String.raw`一次分式 $\frac{1}{ax+b}$ 在中心 $c$ 展开的万能模板：$ax + b = (ac + b)\left[1 - \left(-\frac{a}{ac+b}\right)(x-c)\right]$，提取常数项 $ac + b$ 后，收敛半径自动等于中心 $c$ 到极点 $-\frac{b}{a}$ 的距离 $\left|c + \frac{b}{a}\right|$。`
    },
    {
      id: "sas-ch6-ex5",
      sourceEn: "Exam-Linked Workshop · Oscillating & Lacunary Cauchy–Hadamard + Endpoints (2024–25 Q2h & Even-Power Drill)",
      sourceZh: "真题直通专题 · 振荡系数与缺项幂级数的 Cauchy–Hadamard 上极限与端点检验（2024–25 Q2h 与偶次幂训练）",
      questionEn: String.raw`<p>Determine the radius of convergence $R$ and full convergence interval $S$ for each power series, justifying rigorously why ordinary Root/Ratio limits cannot be applied blindly:</p>
      <ol>
        <li><strong>(2024–25 Q2h)</strong> $\displaystyle \sum_{n=1}^{\infty} \frac{(3 + (-1)^n)^n}{n} x^n$;</li>
        <li><strong>(Lacunary drill)</strong> $\displaystyle \sum_{k=0}^{\infty} \frac{2^k}{k + 1} x^{2k}$.</li>
      </ol>`,
      questionZh: String.raw`<p>求下列两个幂级数的收敛半径 $R$ 与完整收敛区间 $S$，并严格说明为何不能直接套用普通根值/比值极限公式：</p>
      <ol>
        <li><strong>（2024–25 真题 Q2h）</strong> $\displaystyle \sum_{n=1}^{\infty} \frac{(3 + (-1)^n)^n}{n} x^n$；</li>
        <li><strong>（缺项强化训练）</strong> $\displaystyle \sum_{k=0}^{\infty} \frac{2^k}{k + 1} x^{2k}$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Partition $\mathbb{N}$ into its even and odd indices so every subsequence has an ordinary limit, take $\max$ to find $\rho = \limsup_{n\to\infty}|a_n|^{1/n}$, and analyze each endpoint without falling for false-alternation traps.</p>
      <ol>
        <li><strong>Part 1 — $\sum_{n=1}^{\infty} \frac{(3 + (-1)^n)^n}{n} x^n$:</strong>
          <ul>
            <li><em>Radius via Theorem 38:</em> Let $a_n = \frac{(3 + (-1)^n)^n}{n}$. Then $|a_n|^{1/n} = \frac{3 + (-1)^n}{n^{1/n}}$. Using $\lim_{n\to\infty} n^{1/n} = 1$ (Example 25):
              <ul>
                <li>for even $n = 2k$: $|a_{2k}|^{1/(2k)} = \frac{4}{(2k)^{1/(2k)}} \to 4$;</li>
                <li>for odd $n = 2k - 1$: $|a_{2k-1}|^{1/(2k-1)} = \frac{2}{(2k-1)^{1/(2k-1)}} \to 2$.</li>
              </ul>
              Since $4 \neq 2$, $\lim_{n\to\infty}|a_n|^{1/n}$ <strong>does not exist</strong> (so Theorem 39 cannot be used!). Because the even and odd subsequences exhaust $\mathbb{N}$, $\rho = \limsup_{n\to\infty}|a_n|^{1/n} = \max\{4, 2\} = 4$, giving $R = \frac{1}{4}$ by Theorem 38.</li>
            <li><em>Right endpoint $x = \frac{1}{4}$:</em> The series becomes $\sum_{n=1}^{\infty} u_n$ where $u_{2k} = \frac{4^{2k}}{2k} 4^{-2k} = \frac{1}{2k} > 0$ and $u_{2k-1} = \frac{2^{2k-1}}{2k-1} 4^{-(2k-1)} = \frac{1}{(2k-1)2^{2k-1}} > 0$. Every term is positive, and for every $m \ge 1$ the partial sum satisfies $S_{2m} > \sum_{k=1}^{m} u_{2k} = \frac{1}{2}\sum_{k=1}^{m} \frac{1}{k} \to \infty$, so $x = \frac{1}{4}$ <strong>diverges</strong>.</li>
            <li><em>Left endpoint $x = -\frac{1}{4}$ (the hidden trap!):</em> Write the general term $v_n = \frac{(3+(-1)^n)^n}{n}\left(-\frac{1}{4}\right)^n$:
              $$v_{2k} = +\frac{1}{2k}, \qquad v_{2k-1} = -\frac{1}{(2k-1)2^{2k-1}}.$$
              Notice $\sum_{k=1}^{\infty} |v_{2k-1}| \le \sum_{k=1}^{\infty} \frac{1}{2^{2k-1}} = \frac{2}{3} < \infty$, so the odd sub-sum converges to a finite real number $L \in \mathbb{R}$, whereas $\sum_{k=1}^{m} v_{2k} = \frac{1}{2}H_m \to +\infty$. Therefore the even partial sums satisfy
              $$S_{2m} = \sum_{k=1}^{m} \frac{1}{2k} + \sum_{k=1}^{m} v_{2k-1} \to +\infty,$$
              so $x = -\frac{1}{4}$ also <strong>diverges</strong>! Hence $S = \left(-\frac{1}{4}, \frac{1}{4}\right)$.</li>
          </ul>
        </li>
        <li><strong>Part 2 — $\sum_{k=0}^{\infty} \frac{2^k}{k + 1} x^{2k}$:</strong>
          <ul>
            <li><em>Why Theorem 40 fails directly on $a_n$:</em> Rewriting as $\sum_{n=0}^{\infty} a_n x^n$ gives $a_{2k} = \frac{2^k}{k+1}$ and $a_{2k+1} = 0$, so $a_n = 0$ infinitely often and $\frac{|a_{n+1}|}{|a_n|}$ is undefined.</li>
            <li><em>Method A (Cauchy–Hadamard, Thm. 38):</em> Along even indices $n = 2k$ ($k \ge 1$), $|a_{2k}|^{1/(2k)} = \frac{2^{1/2}}{(k+1)^{1/(2k)}} = \frac{\sqrt{2}}{((k+1)^{1/(k+1)})^{(k+1)/(2k)}} \to \sqrt{2}$; along odd indices $n = 2k+1$, $|a_{2k+1}|^{1/(2k+1)} = 0 \to 0$. Thus $\rho = \max\{\sqrt{2}, 0\} = \sqrt{2}$ and $R = \frac{1}{\sqrt{2}}$.</li>
            <li><em>Method B (Substitution $u = x^2$):</em> $\sum_{k=0}^{\infty} \frac{2^k}{k+1} u^k$ has ratio $\frac{2^{k+1}/(k+2)}{2^k/(k+1)} = 2\frac{k+1}{k+2} \to 2$, so it converges for $|u| < \frac{1}{2} \iff x^2 < \frac{1}{2} \iff |x| < \frac{1}{\sqrt{2}}$ and diverges for $|x| > \frac{1}{\sqrt{2}}$.</li>
            <li><em>Both endpoints $x = \pm \frac{1}{\sqrt{2}}$:</em> Since $x^{2k} = (x^2)^k = \left(\frac{1}{2}\right)^k$ for BOTH $x = +\frac{1}{\sqrt{2}}$ and $x = -\frac{1}{\sqrt{2}}$, BOTH endpoints yield $\sum_{k=0}^{\infty} \frac{2^k}{k+1}\cdot\frac{1}{2^k} = \sum_{k=0}^{\infty} \frac{1}{k+1}$ (harmonic series), which diverges! Hence $S = \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$. $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 把指标集 $\mathbb{N}$ 拆为奇偶两支分别求普通极限，再取 $\max$ 得到 $\rho = \limsup_{n\to\infty}|a_n|^{1/n}$；检验端点时紧盯奇偶项的真实量级，警惕“表面交错、实则发散”的陷阱。</p>
      <ol>
        <li><strong>第 1 问 —— $\sum_{n=1}^{\infty}\frac{(3 + (-1)^n)^n}{n} x^n$（2024–25 Q2h）：</strong>
          <ul>
            <li><em>用定理 38 求半径：</em> 令 $a_n = \frac{(3+(-1)^n)^n}{n}$，则 $|a_n|^{1/n} = \frac{3+(-1)^n}{n^{1/n}}$。借例 25 的 $\lim n^{1/n} = 1$：
              <ul>
                <li>偶子列 $n = 2k$：$|a_{2k}|^{1/(2k)} = \frac{4}{(2k)^{1/(2k)}} \to 4$；</li>
                <li>奇子列 $n = 2k-1$：$|a_{2k-1}|^{1/(2k-1)} = \frac{2}{(2k-1)^{1/(2k-1)}} \to 2$。</li>
              </ul>
              因 $4 \neq 2$，普通极限 $\lim |a_n|^{1/n}$ <strong>不存在</strong>（定理 39 不适用）。奇偶子列覆盖全体 $\mathbb{N}$，故 $\rho = \limsup_{n\to\infty}|a_n|^{1/n} = \max\{4, 2\} = 4$，由定理 38 得 $R = \frac{1}{4}$。</li>
            <li><em>右端点 $x = \frac{1}{4}$：</em> 通项 $u_{2k} = \frac{1}{2k} > 0$、$u_{2k-1} = \frac{1}{(2k-1)2^{2k-1}} > 0$ 全为正，部分和满足 $S_{2m} > \sum_{k=1}^{m}\frac{1}{2k} \to +\infty$，故<strong>发散</strong>。</li>
            <li><em>左端点 $x = -\frac{1}{4}$（核心陷阱！）：</em> 偶项为 $v_{2k} = +\frac{1}{2k}$，奇项为 $v_{2k-1} = -\frac{1}{(2k-1)2^{2k-1}}$。因 $\sum_{k=1}^{\infty}|v_{2k-1}| \le \sum_{k=1}^{\infty}2^{-(2k-1)} = \frac{2}{3} < \infty$，奇项之和收敛于有限常数 $L$，而偶项之和 $\frac{1}{2}\sum_{k=1}^{m}\frac{1}{k} \to +\infty$！于是偶数项部分和 $S_{2m} = \frac{1}{2}H_m + \sum_{k=1}^{m}v_{2k-1} \to +\infty$，故 $x = -\frac{1}{4}$ 同样<strong>发散</strong>！综上 $S = \left(-\frac{1}{4}, \frac{1}{4}\right)$。</li>
          </ul>
        </li>
        <li><strong>第 2 问 —— $\sum_{k=0}^{\infty}\frac{2^k}{k+1} x^{2k}$：</strong>
          <ul>
            <li><em>为何不能直接套用定理 40：</em> 写成 $\sum_{n=0}^{\infty}a_n x^n$ 后奇数项 $a_{2k+1} = 0$，比值 $|a_{n+1}/a_n|$ 无定义。</li>
            <li><em>方法 A（定理 38）：</em> 偶子列 $|a_{2k}|^{1/(2k)} = \frac{\sqrt{2}}{(k+1)^{1/(2k)}} \to \sqrt{2}$，奇子列 $|a_{2k+1}|^{1/(2k+1)} = 0 \to 0$，故 $\rho = \max\{\sqrt{2}, 0\} = \sqrt{2}$，$R = \frac{1}{\sqrt{2}}$。</li>
            <li><em>方法 B（换元 $u = x^2$）：</em> $\sum_{k=0}^{\infty}\frac{2^k}{k+1}u^k$ 的比值极限为 $2$，故 $|u| < \frac{1}{2} \iff |x| < \frac{1}{\sqrt{2}}$，即 $R = \frac{1}{\sqrt{2}}$。</li>
            <li><em>两端点 $x = \pm \frac{1}{\sqrt{2}}$：</em> 由于偶次幂 $(x^2)^k = \left(\frac{1}{2}\right)^k$ 消去了正负号，两端点都化为调和级数 $\sum_{k=0}^{\infty}\frac{1}{k+1}$，均发散！故 $S = \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$。 $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`In Part 1 at $x = -1/4$, the terms alternate in sign yet are NOT decreasing in magnitude ($\frac{1}{2k} \gg \frac{1}{(2k-1)2^{2k-1}}$), so Leibniz does NOT apply! Always compare even and odd sub-series separately whenever coefficients depend on $(-1)^n$.`,
      keyPointZh: String.raw`第 1 问在 $x = -1/4$ 处虽正负交替，但通项绝对值并不单调递减（偶项 $\frac{1}{2k}$ 远大于奇项 $\frac{1}{(2k-1)2^{2k-1}}$），莱布尼茨判别法完全不适用！凡系数含 $(-1)^n$ 的端点，务必拆分奇偶子级数分别定性。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Radius of Convergence + Both Boundary Points (Every Paper: 2023–24 Q2d [8], 2025–26 Q2f [4])",
      titleZh: "题型一：求幂级数收敛半径 R 与完整收敛区间 S（每年必考：2023–24 Q2d [8]、2025–26 Q2f [4]）",
      freq: "★★★★★",
      descEn: String.raw`Appears in every single J1SAS paper (18/150 total marks across 2023–26). Examples: <strong>2023–24 Q2(d)</strong> $\sum_{n=0}^{\infty}\frac{2^n}{n+1}x^n$ ($R = \frac{1}{2},\ S = [-\frac{1}{2}, \frac{1}{2})$) and <strong>2025–26 Q2(f)</strong> $\sum_{n=1}^{\infty}\frac{x^n}{\sqrt{n}}$ ($R = 1,\ S = [-1, 1)$). <strong>Standard 3-Step Exam Template:</strong> (1) Identify $a_n$ and compute $R$ via Theorem 40 (Ratio), Theorem 39 (Root), or Theorem 38 (Cauchy–Hadamard), citing the theorem name explicitly; (2) state $(-R, R) \subseteq S \subseteq [-R, R]$ by Theorem 37 / Remark 5; (3) substitute BOTH $x = +R$ and $x = -R$ separately, naming the numeric series test used at each endpoint (null test, $p$-series, comparison, or Leibniz). <em>2023–24 Q2(d) Feedback:</em> "Firstly, one should work out the radius of convergence using standard test, and then check the boundary points."`,
      descZh: String.raw`三年真题年年稳考大题（三年累计 18/150 分）：如 <strong>2023–24 Q2(d)</strong> $\sum_{n=0}^{\infty}\frac{2^n}{n+1}x^n$（$R = \frac{1}{2},\ S = [-\frac{1}{2}, \frac{1}{2})$）与 <strong>2025–26 Q2(f)</strong> $\sum_{n=1}^{\infty}\frac{x^n}{\sqrt{n}}$（$R = 1,\ S = [-1, 1)$）。<strong>满分三步模板：</strong>(1) 写出 $a_n$，显式引用定理 40（比值）、定理 39（根值）或定理 38（Cauchy–Hadamard）算出 $R$；(2) 引用定理 37 / 注 5 写明 $(-R, R) \subseteq S \subseteq [-R, R]$；(3) 分别代入 $x = +R$ 与 $x = -R$，并写明所用的常数项级数判别法（项趋零、$p$-级数、比较法或莱布尼茨法）。`
    },
    {
      titleEn: "Pattern 2: Cauchy–Hadamard limsup for Oscillating or Missing-Power Series (2024–25 Q2h [6])",
      titleZh: "题型二：振荡系数或缺项幂级数的 Cauchy–Hadamard 上极限与陷阱端点（2024–25 Q2h [6]）",
      freq: "★★★★★",
      descEn: String.raw`The highest-discrimination power series question in J1SAS: <strong>2024–25 Q2(h)</strong> tested $\sum_{n=1}^{\infty}\frac{(3+(-1)^n)^n}{n}x^n$, where examiners noted <em>"the limit of the nth root of the nth term here does not exist. Many students did not notice this. For those who realized this, many did not present their answers well."</em> <strong>Scoring Checklist:</strong> (1) Explicitly show $\lim |a_n|^{1/n}$ fails to exist by evaluating even/odd (or residue-class) subsequences; (2) write $\rho = \limsup_{n\to\infty}|a_n|^{1/n} = \max\{\text{subsequential limits}\}$ and $R = 1/\rho$; (3) at $x = -R$, NEVER assume alternating signs imply Leibniz—check whether even and odd terms have different magnitudes! For lacunary series $\sum a_k x^{mk}$, either apply $\limsup$ directly (zeros contribute $0$) or substitute $u = x^m$.`,
      descZh: String.raw`J1SAS 幂级数最具区分度的难题：<strong>2024–25 Q2(h)</strong> 考查 $\sum_{n=1}^{\infty}\frac{(3+(-1)^n)^n}{n}x^n$，考官直言大量学生没发现 $|a_n|^{1/n}$ 极限不存在，即便发现也写不规范。<strong>得分清单：</strong>(1) 分奇偶子列（或按余类）计算各自极限，明示普通极限不存在；(2) 写清 $\rho = \limsup_{n\to\infty}|a_n|^{1/n} = \max\{\text{各子列极限}\}$ 与 $R = 1/\rho$；(3) 检验左端点 $x = -R$ 时严禁见负号就套莱布尼茨，务必比对奇偶项量级！遇到缺项级数 $\sum a_k x^{mk}$，可直接用 $\limsup$（零项极限为 $0$）或换元 $u = x^m$。`
    },
    {
      titleEn: "Pattern 3: Building Maclaurin / Taylor Series via Standard Expansions, Cauchy Products & Termwise Differentiation",
      titleZh: "题型三：利用六大标准展开式、柯西乘积与逐项求导构造级数或精确求和（讲义 4.4–4.7 节）",
      freq: "★★★★☆",
      descEn: String.raw`Covers <strong>Examples 51–53, Theorem 41, and Theorem 42</strong>: (a) combine $e^x, \sin x, \cos x, (1+x)^\alpha, \frac{1}{1\mp x}, \ln(1+x)$ via substitution, subtraction, and truncated Cauchy products (never differentiate $e^{-3x}\cos(2x)$ four times when multiplication takes 3 lines!); (b) extract $f^{(n)}(0) = n!\,a_n$ directly from the $x^n$ coefficient via Theorem 42; (c) differentiate $\frac{1}{1-x} = \sum x^n$ termwise via Theorem 41 to sum $\sum n x^n$ or $\sum n^2 x^n$ inside $|x| < 1$. Remember the Notes p. 46 scope boundary: remainder convergence $r_m(x)\to 0$ is not examined in J1SAS.`,
      descZh: String.raw`对应<strong>例 51–53、定理 41 与定理 42</strong>：(a) 通过变量代换、逐项加减与截断柯西乘积组合六大标准展开式（切忌对 $e^{-3x}\cos(2x)$ 硬求四阶导！）；(b) 用定理 42 由 $x^n$ 系数直接反读高阶导数 $f^{(n)}(0) = n!\,a_n$；(c) 用定理 41 对 $\frac{1}{1-x} = \sum x^n$ 逐项求导，快速求得 $\sum n x^n$、$\sum n^2 x^n$ 等数值级数的精确和。牢记讲义 p. 46 界定：余项收敛 $r_m(x)\to 0$ 不在 J1SAS 考查范围。`
    },
    {
      titleEn: "Pattern 4: Nonzero Center Shifts (x - c)^n & Updating Validity Intervals (Notes Sec. 4.3 & Ex. 54)",
      titleZh: "题型四：非零中心平移 (x - c)^n、有理分式拆分与收敛区间同步换算（讲义 4.3 节与例 54）",
      freq: "★★★★☆",
      descEn: String.raw`Covers <strong>Section 4.3 and Example 54</strong>: when expanding about $c \neq 0$, introduce $t = x - c$ immediately so $x = c + t$. For exponentials, factor $e^x = e^c e^t$; for rational functions $\frac{1}{ax+b}$ (or partial fractions), write $ax + b = (ac + b)\big(1 - u\big)$ with $u = -\frac{a}{ac+b}(x-c)$, expand $\frac{1}{1-u} = \sum_{n=0}^{\infty} u^n$, and ALWAYS solve $|u| < 1$ back for $x$ to obtain $(c - R, c + R)$—cross-checking that $R$ equals the distance from $c$ to the nearest pole!`,
      descZh: String.raw`对应<strong>4.3 节与例 54</strong>：关于 $c \neq 0$ 展开时第一时间设 $t = x - c$（即 $x = c + t$）。指数函数提常数因子 $e^x = e^c e^t$；有理函数（必要时先部分分式拆分）将一次分母化为 $(ac + b)(1 - u)$，其中 $u = -\frac{a}{ac+b}(x - c)$，套用 $\frac{1}{1-u} = \sum_{n=0}^{\infty} u^n$ 后<strong>务必把 $|u| < 1$ 解回 $x$</strong> 得到 $(c - R, c + R)$，并用“$R =$ 中心 $c$ 到最近极点的距离”速验！`
    }
  ],
  practiceQuestions: [
    {
      id: "sas-ch6-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted Exercise · Sec. 4.1–4.2 (cf. Ex. 47 & 2023–24 Q2d)",
      sourceTagZh: "改编例题 · 4.1–4.2 节（对标例 47 与 2023–24 Q2d）",
      questionEn: String.raw`<p>Find the radius of convergence $R$ and the exact convergence interval $S$ of the power series</p>
      $$\sum_{n=1}^{\infty} \frac{3^n}{n} x^n.$$
      <p>Justify every step, including both boundary points.</p>`,
      questionZh: String.raw`<p>求幂级数</p>
      $$\sum_{n=1}^{\infty} \frac{3^n}{n} x^n$$
      <p>的收敛半径 $R$ 与精确收敛区间 $S$，并写出含两端点检验的完整理由。</p>`,
      hintEn: String.raw`Apply the Ratio Test for power series (Theorem 40) to $a_n = \frac{3^n}{n}$ for $n \ge 1$ to find $R$, then substitute both boundary points $x = R$ and $x = -R$ separately.`,
      hintZh: String.raw`对 $n \ge 1$ 的系数 $a_n = \frac{3^n}{n}$ 应用幂级数比值公式（定理 40）求出 $R$，再分别代入两个端点 $x = R$ 与 $x = -R$ 逐一检验。`,
      answerShortEn: String.raw`$R = \frac{1}{3}$, $S = \left[-\frac{1}{3}, \frac{1}{3}\right)$.`,
      answerShortZh: String.raw`$R = \frac{1}{3}$，$S = \left[-\frac{1}{3}, \frac{1}{3}\right)$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Use Theorem 40 (Ratio Test for power series) to get $R = \frac{1}{3}$, then test both boundary points via the harmonic and alternating harmonic series.</p>
      <ol>
        <li><strong>Radius of convergence (Theorem 40):</strong> For $n \ge 1$, $a_n = \frac{3^n}{n} > 0$, so
        $$\frac{|a_{n+1}|}{|a_n|} = \frac{3^{n+1}}{n + 1} \cdot \frac{n}{3^n} = 3 \cdot \frac{n}{n + 1} = \frac{3}{1 + 1/n} \longrightarrow 3 \qquad (n \to \infty)$$
        by the algebra of limits. Hence by Theorem 40, $R = \frac{1}{3}$, and by Remark 5 we have $\left(-\frac{1}{3}, \frac{1}{3}\right) \subseteq S \subseteq \left[-\frac{1}{3}, \frac{1}{3}\right]$.</li>
        <li><strong>Right endpoint $x = \frac{1}{3}$:</strong> Substituting $x = \frac{1}{3}$ gives $\sum_{n=1}^{\infty} \frac{3^n}{n}\left(\frac{1}{3}\right)^n = \sum_{n=1}^{\infty} \frac{1}{n}$, the harmonic series, which <strong>diverges</strong> (Example 36). Thus $\frac{1}{3} \notin S$.</li>
        <li><strong>Left endpoint $x = -\frac{1}{3}$:</strong> Substituting $x = -\frac{1}{3}$ gives $\sum_{n=1}^{\infty} \frac{3^n}{n}\left(-\frac{1}{3}\right)^n = \sum_{n=1}^{\infty} \frac{(-1)^n}{n}$. Since $b_n = \frac{1}{n} > 0$ is strictly decreasing with $\lim_{n\to\infty}\frac{1}{n} = 0$, the Leibniz Alternating Series Test (Theorem 35) shows this series <strong>converges</strong> (conditionally). Thus $-\frac{1}{3} \in S$.</li>
        <li><strong>Conclusion:</strong> $R = \frac{1}{3}$ and $S = \left[-\frac{1}{3}, \frac{1}{3}\right)$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever $a_n = \frac{c^n}{n^p}$ ($c > 0$), the ratio limit is simply $c$ (so $R = 1/c$), and substituting $x = \pm 1/c$ reduces the endpoints directly to $\sum 1/n^p$ and $\sum (-1)^n/n^p$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先用定理 40（比值公式）求出 $R = \frac{1}{3}$，再将两边界点代入化为调和级数与交错调和级数分别判别。</p>
      <ol>
        <li><strong>求收敛半径（定理 40）：</strong> 对 $n \ge 1$ 有 $a_n = \frac{3^n}{n} > 0$，由极限运算律：
        $$\frac{|a_{n+1}|}{|a_n|} = \frac{3^{n+1}}{n + 1}\cdot\frac{n}{3^n} = \frac{3}{1 + 1/n} \longrightarrow 3 \qquad (n \to \infty).$$
        由定理 40 得 $R = \frac{1}{3}$，由注 5 知 $\left(-\frac{1}{3}, \frac{1}{3}\right) \subseteq S \subseteq \left[-\frac{1}{3}, \frac{1}{3}\right]$。</li>
        <li><strong>右端点 $x = \frac{1}{3}$：</strong> 代入得调和级数 $\sum_{n=1}^{\infty} \frac{1}{n}$，发散（例 36），故 $\frac{1}{3} \notin S$。</li>
        <li><strong>左端点 $x = -\frac{1}{3}$：</strong> 代入得交错调和级数 $\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$。因 $\frac{1}{n} > 0$ 单调递减且趋于 $0$，由莱布尼茨判别法（定理 35）知其条件收敛，故 $-\frac{1}{3} \in S$。</li>
        <li><strong>结论：</strong> 收敛半径 $R = \frac{1}{3}$，收敛区间 $S = \left[-\frac{1}{3}, \frac{1}{3}\right)$。</li>
      </ol>
      <p><strong>方法总结：</strong> 形如 $\sum \frac{c^n}{n^p}x^n$（$c > 0$）的幂级数必有 $R = 1/c$，端点检验直接退化为标准 $p$-级数与交错 $p$-级数。</p>`
    },
    {
      id: "sas-ch6-q2",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Adapted Exercise · Sec. 4.1 (Lemma 6 & Theorem 37 Logic Check)",
      sourceTagZh: "改编例题 · 4.1 节（引理 6 与定理 37 逻辑辨析）",
      questionEn: String.raw`<p>Let $\sum_{n=0}^{\infty} a_n x^n$ be a power series with real coefficients. Decide whether each statement is <strong>True</strong> or <strong>False</strong>, giving a proof or an explicit counterexample:</p>
      <ol>
        <li>If $\sum_{n=0}^{\infty} a_n x^n$ converges at $x = -3$, then it converges absolutely at $x = 2$.</li>
        <li>If $\sum_{n=0}^{\infty} a_n x^n$ converges at $x = -3$, then it must also converge at $x = 3$.</li>
        <li>If $\sum_{n=0}^{\infty} a_n x^n$ diverges at $x = 2$, then it must also diverge at $x = -4$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $\sum_{n=0}^{\infty} a_n x^n$ 为实系数幂级数。判断下列三个命题的<strong>真假</strong>，并给出证明或明确反例：</p>
      <ol>
        <li>若 $\sum_{n=0}^{\infty} a_n x^n$ 在 $x = -3$ 处收敛，则它在 $x = 2$ 处必绝对收敛。</li>
        <li>若 $\sum_{n=0}^{\infty} a_n x^n$ 在 $x = -3$ 处收敛，则它在 $x = 3$ 处也必收敛。</li>
        <li>若 $\sum_{n=0}^{\infty} a_n x^n$ 在 $x = 2$ 处发散，则它在 $x = -4$ 处也必发散。</li>
      </ol>`,
      hintEn: String.raw`Compare $|x|$ against $|y|$ in Lemma 6 (strict inequality $|x| < |y|$!); for (2) rescale Example 47 so its radius matches $|-3|$, and for (3) use the contrapositive of Lemma 6.`,
      hintZh: String.raw`紧扣引理 6 中的严格不等号 $|x| < |y|$：第 (2) 问可将例 47 伸缩至半径匹配 $|-3|$ 来构造反例，第 (3) 问使用引理 6 的逆否命题。`,
      answerShortEn: String.raw`(1) True (Lemma 6); (2) False (e.g. $\sum_{n=1}^{\infty}\frac{x^n}{n\cdot 3^n}$); (3) True (contrapositive of Lemma 6).`,
      answerShortZh: String.raw`(1) 真（引理 6）；(2) 假（反例 $\sum_{n=1}^{\infty}\frac{x^n}{n\cdot 3^n}$）；(3) 真（引理 6 逆否命题）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Lemma 6 forces absolute convergence strictly inside $|x| < |y|$, says nothing at the mirror boundary $|x| = |y|$, and by contrapositive forces divergence strictly outside any divergence point.</p>
      <ol>
        <li><strong>True:</strong> Applying Lemma 6 with $y = -3 \neq 0$ and $x = 2$, since $|2| = 2 < 3 = |-3|$ and $\sum_{n=0}^{\infty} a_n (-3)^n$ converges, $\sum_{n=0}^{\infty} a_n 2^n$ must converge absolutely.</li>
        <li><strong>False:</strong> Consider the counterexample $\sum_{n=1}^{\infty} \frac{x^n}{n \cdot 3^n}$.
          <ul>
            <li>At $x = -3$, the series is $\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$, which converges (conditionally) by the Leibniz Test (Theorem 35).</li>
            <li>At $x = 3$, the series is $\sum_{n=1}^{\infty} \frac{1}{n}$, the harmonic series, which diverges.</li>
          </ul>
          Thus convergence at $x = -3$ only implies $R \ge 3$ and does NOT guarantee convergence at $x = +3$.</li>
        <li><strong>True:</strong> Argue by contradiction (the contrapositive of Lemma 6). Suppose $\sum_{n=0}^{\infty} a_n (-4)^n$ converged. Since $|2| = 2 < 4 = |-4|$, Lemma 6 would force $\sum_{n=0}^{\infty} a_n 2^n$ to converge (absolutely), contradicting the hypothesis that it diverges at $x = 2$. Hence $\sum_{n=0}^{\infty} a_n (-4)^n$ must diverge. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Convergence at $y$ gives $R \ge |y|$ (never controls $-y$); divergence at $z$ gives $R \le |z|$ (forces divergence for all $|x| > |z|$, never controls $-z$).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 引理 6 在严格内部 $|x| < |y|$ 强制绝对收敛，在对称边界 $|x| = |y|$ 上无任何保证，其逆否命题则在严格外部 $|x| > |z|$ 强制发散。</p>
      <ol>
        <li><strong>真：</strong> 在引理 6 中取 $y = -3 \neq 0$、$x = 2$。因 $|2| < |-3|$ 且级数在 $y = -3$ 处收敛，故在 $x = 2$ 处必绝对收敛。</li>
        <li><strong>假：</strong> 构造反例 $\sum_{n=1}^{\infty} \frac{x^n}{n \cdot 3^n}$。
          <ul>
            <li>在 $x = -3$ 处化为交错调和级数 $\sum_{n=1}^{\infty}\frac{(-1)^n}{n}$，由莱布尼茨判别法（定理 35）收敛；</li>
            <li>在 $x = 3$ 处化为调和级数 $\sum_{n=1}^{\infty}\frac{1}{n}$，发散。</li>
          </ul>
          在 $x = -3$ 收敛只能推出 $R \ge 3$，无法控制对称点 $x = +3$。</li>
        <li><strong>真：</strong> 用反证法（引理 6 的逆否命题）：假设级数在 $x = -4$ 处收敛，因 $|2| < |-4|$，由引理 6 级数在 $x = 2$ 处必绝对收敛，与已知在 $x = 2$ 发散矛盾！故在 $x = -4$ 处必发散。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> “$y$ 处收敛 $\implies R \ge |y|$”，“$z$ 处发散 $\implies R \le |z|$”；唯有严格不等式才有单向推论，对称端点必须另行检验。</p>`
    },
    {
      id: "sas-ch6-q3",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted Exercise · Sec. 4.3 (Centered Power Series & Closed Interval)",
      sourceTagZh: "改编例题 · 4.3 节（非零中心幂级数与闭收敛区间）",
      questionEn: String.raw`<p>Find the radius of convergence $R$ and the full convergence interval $S$ of the power series centered at $c = 2$:</p>
      $$\sum_{n=1}^{\infty} \frac{(x - 2)^n}{n^2 \cdot 2^n}.$$`,
      questionZh: String.raw`<p>求以 $c = 2$ 为中心的幂级数</p>
      $$\sum_{n=1}^{\infty} \frac{(x - 2)^n}{n^2 \cdot 2^n}$$
      <p>的收敛半径 $R$ 与完整收敛区间 $S$。</p>`,
      hintEn: String.raw`Set $t = x - 2$ and find $R$ for $\sum_{n=1}^{\infty} \frac{t^n}{n^2 \cdot 2^n}$ via Theorem 40, then shift $(-R, R)$ to $(2 - R, 2 + R)$ and test both boundary points $x = 2 - R$ and $x = 2 + R$ separately.`,
      hintZh: String.raw`令 $t = x - 2$，用定理 40 求 $\sum_{n=1}^{\infty}\frac{t^n}{n^2\cdot 2^n}$ 的半径 $R$，再平移至 $(2 - R, 2 + R)$ 并分别检验两个端点 $x = 2 - R$ 与 $x = 2 + R$。`,
      answerShortEn: String.raw`$R = 2$, $S = [0, 4]$.`,
      answerShortZh: String.raw`$R = 2$，$S = [0, 4]$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Translate via $t = x - 2$ to find $R = 2$, shift the open interval to $(2 - 2, 2 + 2) = (0, 4)$, and notice the $n^2$ denominator forces absolute convergence at both endpoints.</p>
      <ol>
        <li><strong>Radius of convergence (Sec. 4.3 &amp; Theorem 40):</strong> Here $a_n = \frac{1}{n^2 \cdot 2^n} > 0$ for all $n \ge 1$, so
        $$\frac{|a_{n+1}|}{|a_n|} = \frac{n^2 \cdot 2^n}{(n + 1)^2 \cdot 2^{n+1}} = \frac{1}{2}\left(\frac{n}{n + 1}\right)^2 \longrightarrow \frac{1}{2} \qquad (n \to \infty).$$
        Hence $R = \frac{1}{1/2} = 2$. Because the series is centered at $c = 2$, it converges absolutely for $|x - 2| < 2$, i.e. $x \in (0, 4)$, and diverges for $|x - 2| > 2$.</li>
        <li><strong>Right endpoint $x = 4$ ($t = 2$):</strong> Substituting $x = 4$ yields $\sum_{n=1}^{\infty} \frac{2^n}{n^2 \cdot 2^n} = \sum_{n=1}^{\infty} \frac{1}{n^2}$, a $p$-harmonic series with $p = 2 > 1$, which <strong>converges</strong> (Example 38).</li>
        <li><strong>Left endpoint $x = 0$ ($t = -2$):</strong> Substituting $x = 0$ yields $\sum_{n=1}^{\infty} \frac{(-2)^n}{n^2 \cdot 2^n} = \sum_{n=1}^{\infty} \frac{(-1)^n}{n^2}$. Since $\sum_{n=1}^{\infty} \left|\frac{(-1)^n}{n^2}\right| = \sum_{n=1}^{\infty} \frac{1}{n^2}$ converges, the series <strong>converges absolutely</strong> (Theorem 27).</li>
        <li><strong>Conclusion:</strong> $R = 2$ and $S = [0, 4]$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Never forget to add the center $c$ to $\pm R$: the open convergence interval is $(c - R, c + R)$, not $(-R, R)$. A denominator of $n^p$ with $p > 1$ makes both endpoints converge absolutely.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 令 $t = x - 2$ 求出半径 $R = 2$ 后平移至开区间 $(0, 4)$，再由分母 $n^2$（$p = 2 > 1$）在两端点均得绝对收敛。</p>
      <ol>
        <li><strong>求收敛半径（4.3 节与定理 40）：</strong> 对 $n \ge 1$，$a_n = \frac{1}{n^2\cdot 2^n} > 0$，比值
        $$\frac{|a_{n+1}|}{|a_n|} = \frac{1}{2}\left(\frac{n}{n + 1}\right)^2 \longrightarrow \frac{1}{2} \qquad (n \to \infty).$$
        故 $R = 2$。因中心为 $c = 2$，开区间为 $|x - 2| < 2 \iff x \in (0, 4)$。</li>
        <li><strong>右端点 $x = 4$：</strong> 代入得 $\sum_{n=1}^{\infty}\frac{2^n}{n^2\cdot 2^n} = \sum_{n=1}^{\infty}\frac{1}{n^2}$，为 $p = 2 > 1$ 的 $p$-级数，<strong>收敛</strong>（例 38）。</li>
        <li><strong>左端点 $x = 0$：</strong> 代入得 $\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}$，取绝对值即 $\sum_{n=1}^{\infty}\frac{1}{n^2}$ 收敛，故<strong>绝对收敛</strong>（定理 27）。</li>
        <li><strong>结论：</strong> $R = 2$，$S = [0, 4]$。</li>
      </ol>
      <p><strong>方法总结：</strong> 算出 $R$ 后务必加上中心 $c$ 得到 $(c - R, c + R)$；分母幂次 $p > 1$ 时两端点同获绝对收敛，区间为闭区间。</p>`
    },
    {
      id: "sas-ch6-q4",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted Exercise · Sec. 4.6–4.7 (Standard Maclaurin Substitutions)",
      sourceTagZh: "改编例题 · 4.6–4.7 节（标准麦克劳林展开式代换与区间换算）",
      questionEn: String.raw`<p>Using the standard expansions in Section 4.6 (Notes pp. 46–47), find the Maclaurin series (general term and first three nonzero terms) and the exact interval of validity for:</p>
      <ol>
        <li>$f(x) = \sin(3x^2)$;</li>
        <li>$g(x) = \ln(1 - 2x)$.</li>
      </ol>`,
      questionZh: String.raw`<p>利用讲义 4.6 节（pp. 46–47）的标准展开式，求下列函数的麦克劳林级数（写出通项及前三个非零项）并给出精确有效区间：</p>
      <ol>
        <li>$f(x) = \sin(3x^2)$；</li>
        <li>$g(x) = \ln(1 - 2x)$。</li>
      </ol>`,
      hintEn: String.raw`Substitute $u = 3x^2$ into $\sin u = \sum_{n=0}^{\infty}(-1)^n \frac{u^{2n+1}}{(2n+1)!}$ ($u \in \mathbb{R}$) and $u = -2x$ into $\ln(1 + u) = \sum_{n=1}^{\infty}(-1)^{n-1}\frac{u^n}{n}$ ($-1 < u \le 1$), carefully flipping the inequality when dividing by $-2$.`,
      hintZh: String.raw`分别将 $u = 3x^2$ 代入 $\sin u$（$u \in \mathbb{R}$）以及将 $u = -2x$ 代入 $\ln(1 + u)$（$-1 < u \le 1$），解不等式时注意除以 $-2$ 要翻转不等号。`,
      answerShortEn: String.raw`(1) $\sum_{n=0}^{\infty}(-1)^n\frac{3^{2n+1}}{(2n+1)!}x^{4n+2} = 3x^2 - \frac{9}{2}x^6 + \frac{81}{40}x^{10} - \cdots$ ($x \in \mathbb{R}$); (2) $-\sum_{n=1}^{\infty}\frac{2^n}{n}x^n = -2x - 2x^2 - \frac{8}{3}x^3 - \cdots$ ($-\frac{1}{2} \le x < \frac{1}{2}$).`,
      answerShortZh: String.raw`(1) $\sum_{n=0}^{\infty}(-1)^n\frac{3^{2n+1}}{(2n+1)!}x^{4n+2} = 3x^2 - \frac{9}{2}x^6 + \frac{81}{40}x^{10} - \cdots$（$x \in \mathbb{R}$）；(2) $-\sum_{n=1}^{\infty}\frac{2^n}{n}x^n = -2x - 2x^2 - \frac{8}{3}x^3 - \cdots$（$-\frac{1}{2} \le x < \frac{1}{2}$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Substitute into the Section 4.6 formulas and simultaneously transform the validity inequalities—paying close attention to the sign reversal in $-1 < -2x \le 1$.</p>
      <ol>
        <li><strong>$f(x) = \sin(3x^2)$:</strong> From $\sin u = \sum_{n=0}^{\infty} (-1)^n \frac{u^{2n+1}}{(2n+1)!}$ (valid for all $u \in \mathbb{R}$), setting $u = 3x^2$ yields
        $$\sin(3x^2) = \sum_{n=0}^{\infty} (-1)^n \frac{(3x^2)^{2n+1}}{(2n+1)!} = \sum_{n=0}^{\infty} (-1)^n \frac{3^{2n+1}}{(2n+1)!} x^{4n+2}$$
        $$= 3x^2 - \frac{27}{6}x^6 + \frac{243}{120}x^{10} - \cdots = 3x^2 - \frac{9}{2}x^6 + \frac{81}{40}x^{10} - \cdots,$$
        valid for <strong>all $x \in \mathbb{R}$</strong> (since $3x^2 \in \mathbb{R}$ for every $x \in \mathbb{R}$).</li>
        <li><strong>$g(x) = \ln(1 - 2x)$:</strong> From $\ln(1 + u) = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{u^n}{n}$ (valid for $-1 < u \le 1$), setting $u = -2x$ gives $(-1)^{n-1}(-2x)^n = (-1)^{2n-1} 2^n x^n = -2^n x^n$, so
        $$\ln(1 - 2x) = -\sum_{n=1}^{\infty} \frac{2^n}{n} x^n = -2x - 2x^2 - \frac{8}{3}x^3 - \cdots.$$
        <strong>Validity interval:</strong> $-1 < -2x \le 1$. Dividing through by $-2$ reverses both inequalities:
        $$-\frac{1}{2} \le x < \frac{1}{2}, \qquad \text{i.e. } S = \left[-\frac{1}{2}, \frac{1}{2}\right).$$
        <em>(Check endpoints: at $x = \frac{1}{2}$, $\ln(0)$ is undefined and $-\sum \frac{1}{n}$ diverges; at $x = -\frac{1}{2}$, $-\sum \frac{(-1)^n}{n} = \sum \frac{(-1)^{n-1}}{n} = \ln 2$ converges!)</em></li>
      </ol>
      <p><strong>Method Summary:</strong> When substituting a negative multiple $u = -kx$ ($k > 0$) into $\ln(1 + u)$, the closed endpoint flips from the right end ($u = +1$) to the left end ($x = -1/k$).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 直接代换 4.6 节标准展开式，并把有效区间同步代换——尤其注意 $-1 < -2x \le 1$ 同除 $-2$ 时不等号方向翻转。</p>
      <ol>
        <li><strong>$f(x) = \sin(3x^2)$：</strong> 将 $u = 3x^2$ 代入 $\sin u = \sum_{n=0}^{\infty}(-1)^n\frac{u^{2n+1}}{(2n+1)!}\ (u \in \mathbb{R})$：
        $$\sin(3x^2) = \sum_{n=0}^{\infty}(-1)^n \frac{3^{2n+1}}{(2n+1)!} x^{4n+2} = 3x^2 - \frac{9}{2}x^6 + \frac{81}{40}x^{10} - \cdots,$$
        对<strong>一切 $x \in \mathbb{R}$</strong> 均成立（化简：$\frac{27}{6} = \frac{9}{2}$，$\frac{243}{120} = \frac{81}{40}$）。</li>
        <li><strong>$g(x) = \ln(1 - 2x)$：</strong> 将 $u = -2x$ 代入 $\ln(1 + u) = \sum_{n=1}^{\infty}(-1)^{n-1}\frac{u^n}{n}\ (-1 < u \le 1)$。因 $(-1)^{n-1}(-2)^n = -2^n$，得
        $$\ln(1 - 2x) = -\sum_{n=1}^{\infty} \frac{2^n}{n} x^n = -2x - 2x^2 - \frac{8}{3}x^3 - \cdots.$$
        <strong>有效区间：</strong> 由 $-1 < -2x \le 1$ 两边同除以 $-2$（翻转不等号）得 $-\frac{1}{2} \le x < \frac{1}{2}$，即 $S = \left[-\frac{1}{2}, \frac{1}{2}\right)$。<em>（核对：$x = \frac{1}{2}$ 处 $\ln 0$ 无定义且级数为 $-\sum \frac{1}{n}$ 发散；$x = -\frac{1}{2}$ 处级数收敛于 $\ln 2$。）</em></li>
      </ol>
      <p><strong>方法总结：</strong> 负系数代换 $u = -kx$ 会把 $\ln(1 + u)$ 的半开区间 $(-1, 1]$ 镜像翻转为 $\left[-\frac{1}{k}, \frac{1}{k}\right)$，闭端点从右端移到左端。</p>`
    },
    {
      id: "sas-ch6-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Sec. 4.2 + Ch 3 Thm. 15 (Root Formula & e-Bracket Endpoints)",
      sourceTagZh: "改编例题 · 4.2 节联动第 3 章定理 15（根值公式与自然常数 e 端点判定）",
      questionEn: String.raw`<p>Find the radius of convergence $R$ and full convergence interval $S$ of the power series</p>
      $$\sum_{n=1}^{\infty} \left(1 + \frac{1}{n}\right)^{n^2} x^n.$$
      <p><em>(Use only J1SAS Chapter 3 results such as Theorem 15 to analyze the endpoints—do not invoke Taylor remainders for $\ln$.)</em></p>`,
      questionZh: String.raw`<p>求幂级数</p>
      $$\sum_{n=1}^{\infty} \left(1 + \frac{1}{n}\right)^{n^2} x^n$$
      <p>的收敛半径 $R$ 与完整收敛区间 $S$。<em>（端点检验仅使用第 3 章定理 15 的 $e$ 夹逼不等式，无需动用 $\ln$ 的泰勒余项。）</em></p>`,
      hintEn: String.raw`Use Theorem 39 (taking $|a_n|^{1/n}$) to compute $R$. At the boundary points $|x| = R$, apply Theorem 15's bracket $\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}$ to check whether the general term approaches $0$.`,
      hintZh: String.raw`利用定理 39（计算 $|a_n|^{1/n}$）求出 $R$；在端点 $|x| = R$ 处，借助第 3 章定理 15 的双边不等式 $\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}$ 检验通项是否趋于 $0$。`,
      answerShortEn: String.raw`$R = \frac{1}{e}$, $S = \left(-\frac{1}{e}, \frac{1}{e}\right)$.`,
      answerShortZh: String.raw`$R = \frac{1}{e}$，$S = \left(-\frac{1}{e}, \frac{1}{e}\right)$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> The $n^2$ exponent makes Theorem 39 (Root Test) instant ($R = 1/e$), and Theorem 15's elementary bracket $\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}$ proves $|a_n(\pm 1/e)^n| > \frac{1}{e}$ for ALL $n \ge 1$, triggering the null test at both endpoints!</p>
      <ol>
        <li><strong>Radius of convergence (Theorem 39):</strong> Let $a_n = \left(1 + \frac{1}{n}\right)^{n^2}$. Then
        $$|a_n|^{1/n} = \left[\left(1 + \frac{1}{n}\right)^{n^2}\right]^{1/n} = \left(1 + \frac{1}{n}\right)^n \longrightarrow e \qquad (n \to \infty)$$
        by Definition 18 (Theorem 15). By Theorem 39, $R = \frac{1}{e}$, so $\left(-\frac{1}{e}, \frac{1}{e}\right) \subseteq S \subseteq \left[-\frac{1}{e}, \frac{1}{e}\right]$.</li>
        <li><strong>Testing BOTH endpoints $x = \pm \frac{1}{e}$ via Theorem 15:</strong> Recall from Chapter 3 (Theorem 15, Notes p. 22) that for every $n \in \mathbb{N}$,
        $$\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}.$$
        Dividing the right-hand inequality by $e\left(1 + \frac{1}{n}\right) > 0$ gives
        $$\frac{\left(1 + \frac{1}{n}\right)^n}{e} > \frac{1}{1 + \frac{1}{n}} \qquad (\forall n \in \mathbb{N}).$$
        Now raise both positive sides to the $n$th power and use the left-hand inequality $\left(1 + \frac{1}{n}\right)^n < e$:
        $$\left|a_n \left(\pm \frac{1}{e}\right)^n\right| = \left(\frac{\left(1 + \frac{1}{n}\right)^n}{e}\right)^n > \frac{1}{\left(1 + \frac{1}{n}\right)^n} > \frac{1}{e} > 0 \qquad (\forall n \in \mathbb{N}).$$
        <em>(In fact, the limit is $e^{-1/2} \approx 0.6065 > e^{-1} \approx 0.3679$.)</em></li>
        <li><strong>Null test conclusion:</strong> Because the magnitude of the $n$th term is bounded below by the positive constant $\frac{1}{e}$ for all $n \ge 1$, the general term does <strong>not</strong> converge to $0$ at either $x = \frac{1}{e}$ or $x = -\frac{1}{e}$. By the null test (Sec. 3.1.1), the series diverges at BOTH endpoints. Hence $S = \left(-\frac{1}{e}, \frac{1}{e}\right)$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Whenever an endpoint produces an indeterminate $1^\infty$ form involving $\left(1 + \frac{1}{n}\right)^n / e$, first check if the terms fail to vanish using the elementary J1SAS bracket $\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}$—it proves divergence in three clean lines without calculus tricks!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 指数 $n^2$ 天然适配定理 39（根值公式）一步得 $R = \frac{1}{e}$；检验端点 $x = \pm \frac{1}{e}$ 时巧用第 3 章定理 15 的初等双边不等式 $(1 + \frac{1}{n})^n < e < (1 + \frac{1}{n})^{n+1}$，证出通项绝对值恒大于 $\frac{1}{e}$ 从而直接触发项趋零判别法！</p>
      <ol>
        <li><strong>求收敛半径（定理 39）：</strong> 令 $a_n = \left(1 + \frac{1}{n}\right)^{n^2}$，则由定义 18（定理 15）：
        $$|a_n|^{1/n} = \left(1 + \frac{1}{n}\right)^n \longrightarrow e \qquad (n \to \infty).$$
        由定理 39 得 $R = \frac{1}{e}$，即 $\left(-\frac{1}{e}, \frac{1}{e}\right) \subseteq S \subseteq \left[-\frac{1}{e}, \frac{1}{e}\right]$。</li>
        <li><strong>用定理 15 同步检验两端点 $x = \pm \frac{1}{e}$：</strong> 回顾第 3 章定理 15（讲义 p. 22），对一切 $n \in \mathbb{N}$ 有
        $$\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}.$$
        将右端不等式两边同除以 $e\left(1 + \frac{1}{n}\right) > 0$ 得
        $$\frac{\left(1 + \frac{1}{n}\right)^n}{e} > \frac{1}{1 + \frac{1}{n}} \qquad (\forall n \in \mathbb{N}).$$
        两边同时取 $n$ 次方，再代入左端不等式 $\left(1 + \frac{1}{n}\right)^n < e$：
        $$\left|a_n\left(\pm \frac{1}{e}\right)^n\right| = \left(\frac{\left(1 + \frac{1}{n}\right)^n}{e}\right)^n > \frac{1}{\left(1 + \frac{1}{n}\right)^n} > \frac{1}{e} > 0 \qquad (\forall n \in \mathbb{N}).$$
        <em>（注：实际上该通项绝对值的极限为 $e^{-1/2} \approx 0.6065 > e^{-1} \approx 0.3679$。）</em></li>
        <li><strong>项趋零判别法收尾：</strong> 在 $x = \frac{1}{e}$ 与 $x = -\frac{1}{e}$ 处通项绝对值恒大于正常数 $\frac{1}{e}$，故通项不趋于 $0$，由项趋零判别法两端点皆发散。因此 $S = \left(-\frac{1}{e}, \frac{1}{e}\right)$。</li>
      </ol>
      <p><strong>方法总结：</strong> 端点出现 $(1 + \frac{1}{n})^n / e$ 的 $n$ 次幂时，务必第一时间排查项趋零条件；用第 3 章的 $(1 + \frac{1}{n})^n < e < (1 + \frac{1}{n})^{n+1}$ 只需三行初等放缩即可严密证伪趋零，完全符合 J1SAS 考试规范。</p>`
    },
    {
      id: "sas-ch6-q6",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Sec. 4.2 (Oscillating Coefficients & Closed Endpoints; cf. 2024–25 Q2h)",
      sourceTagZh: "改编例题 · 4.2 节（振荡系数上极限与闭区间对比，对标 2024–25 Q2h）",
      questionEn: String.raw`<p>Consider the power series $\sum_{n=1}^{\infty} a_n x^n$ whose coefficients alternate between two formulas:</p>
      $$a_n := \begin{cases} \dfrac{5^n}{n^2}, & \text{if } n \text{ is odd}, \\[8pt] \dfrac{2^n}{n^2}, & \text{if } n \text{ is even}. \end{cases}$$
      <p>Find the radius of convergence $R$ and the exact convergence interval $S$, explaining why Theorem 39 cannot be applied directly.</p>`,
      questionZh: String.raw`<p>考虑系数按奇偶分段定义的幂级数 $\sum_{n=1}^{\infty} a_n x^n$：</p>
      $$a_n := \begin{cases} \dfrac{5^n}{n^2}, & n \text{ 为奇数}, \\[8pt] \dfrac{2^n}{n^2}, & n \text{ 为偶数}. \end{cases}$$
      <p>求该幂级数的收敛半径 $R$ 与精确收敛区间 $S$，并说明为何不能直接套用定理 39。</p>`,
      hintEn: String.raw`Compute the limits of $|a_n|^{1/n}$ separately along odd indices ($n = 2k-1$) and even indices ($n = 2k$) using $n^{1/n} \to 1$, apply Theorem 38 to find $R$, and then test $|x| = R$ by comparing $|a_n x^n|$ with a standard $p$-series.`,
      hintZh: String.raw`借 $n^{1/n} \to 1$ 分别算奇子列与偶子列上 $|a_n|^{1/n}$ 的极限，再用定理 38 求出 $R$；在端点 $|x| = R$ 处将 $|a_n x^n|$ 与标准 $p$-级数比较。`,
      answerShortEn: String.raw`$R = \frac{1}{5}$, $S = \left[-\frac{1}{5}, \frac{1}{5}\right]$ (both endpoints converge absolutely).`,
      answerShortZh: String.raw`$R = \frac{1}{5}$，$S = \left[-\frac{1}{5}, \frac{1}{5}\right]$（两端点均绝对收敛）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $|a_n|^{1/n}$ splits into two subsequential limits ($5$ and $2$), Theorem 38 (Cauchy–Hadamard) gives $R = 1/\max\{5, 2\} = 1/5$, and unlike 2024–25 Q2(h), the $n^2$ denominator forces <em>absolute</em> convergence at BOTH endpoints!</p>
      <ol>
        <li><strong>Why Theorem 39 fails &amp; Cauchy–Hadamard (Theorem 38):</strong> Recall $\lim_{n\to\infty} n^{1/n} = 1$, hence $(n^2)^{1/n} = (n^{1/n})^2 \to 1$. Partitioning $\mathbb{N}$ into odd and even indices:
          <ul>
            <li><em>Odd $n = 2k - 1$:</em> $|a_{2k-1}|^{1/(2k-1)} = \frac{5}{\big((2k-1)^{1/(2k-1)}\big)^2} \to \frac{5}{1^2} = 5$.</li>
            <li><em>Even $n = 2k$:</em> $|a_{2k}|^{1/(2k)} = \frac{2}{\big((2k)^{1/(2k)}\big)^2} \to \frac{2}{1^2} = 2$.</li>
          </ul>
          Because $5 \neq 2$, $\lim_{n\to\infty}|a_n|^{1/n}$ <strong>does not exist</strong> (Theorem 39 does not apply). Since the odd and even subsequences exhaust $\mathbb{N}$, $\rho = \limsup_{n\to\infty}|a_n|^{1/n} = \max\{5, 2\} = 5$, and Theorem 38 yields $R = \frac{1}{5}$.</li>
        <li><strong>Both endpoints $x = \pm \frac{1}{5}$ simultaneously:</strong> For every $n \in \mathbb{N}$, since $2^n < 5^n$, we have
        $$\left|a_n \left(\pm \frac{1}{5}\right)^n\right| = \begin{cases} \dfrac{5^n}{n^2}\cdot\dfrac{1}{5^n} = \dfrac{1}{n^2}, & n \text{ odd}, \\[8pt] \dfrac{2^n}{n^2}\cdot\dfrac{1}{5^n} = \left(\dfrac{2}{5}\right)^n \dfrac{1}{n^2} \le \dfrac{1}{n^2}, & n \text{ even}. \end{cases}$$
        Hence $0 \le \left|a_n(\pm 1/5)^n\right| \le \frac{1}{n^2}$ for all $n \ge 1$. Because $\sum_{n=1}^{\infty} \frac{1}{n^2}$ converges ($p$-series with $p = 2 > 1$), the Comparison Test (Theorem 23) shows $\sum_{n=1}^{\infty} |a_n(\pm 1/5)^n|$ converges, so the power series converges <strong>absolutely</strong> at both $x = \frac{1}{5}$ and $x = -\frac{1}{5}$.</li>
        <li><strong>Conclusion:</strong> $R = \frac{1}{5}$ and $S = \left[-\frac{1}{5}, \frac{1}{5}\right]$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Contrast this with 2024–25 Q2(h) ($\sum \frac{(3+(-1)^n)^n}{n}x^n$, where $S = (-1/4, 1/4)$ is open): oscillating coefficients determine $R$ via $\max$ of subsequential limits, while the polynomial denominator ($n$ vs $n^2$) controls whether the dominant subsequence diverges or converges absolutely at $|x| = R$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> $|a_n|^{1/n}$ 的奇偶子列分别趋于 $5$ 与 $2$，故必须用定理 38 取 $\limsup = 5$ 得 $R = \frac{1}{5}$；与 2024–25 Q2h 不同，这里分母为 $n^2$，统一放大即可证两端点皆绝对收敛！</p>
      <ol>
        <li><strong>说明定理 39 不适用并用定理 38 求 $R$：</strong> 由 $n^{1/n} \to 1$ 得 $(n^2)^{1/n} = (n^{1/n})^2 \to 1$。拆奇偶子列：
          <ul>
            <li><em>奇数 $n = 2k - 1$：</em> $|a_{2k-1}|^{1/(2k-1)} = \frac{5}{((2k-1)^{1/(2k-1)})^2} \to 5$；</li>
            <li><em>偶数 $n = 2k$：</em> $|a_{2k}|^{1/(2k)} = \frac{2}{((2k)^{1/(2k)})^2} \to 2$。</li>
          </ul>
          因 $5 \neq 2$，普通极限 $\lim |a_n|^{1/n}$ 不存在（定理 39 不适用）。奇偶子列穷尽 $\mathbb{N}$，故 $\rho = \limsup_{n\to\infty}|a_n|^{1/n} = \max\{5, 2\} = 5$，由定理 38 得 $R = \frac{1}{5}$。</li>
        <li><strong>同时检验两端点 $x = \pm \frac{1}{5}$：</strong> 对一切 $n \ge 1$，无论奇偶均有 $a_n \le \frac{5^n}{n^2}$，于是
        $$0 \le \left|a_n\left(\pm \frac{1}{5}\right)^n\right| \le \frac{5^n}{n^2}\cdot \frac{1}{5^n} = \frac{1}{n^2}.$$
        因 $\sum_{n=1}^{\infty} \frac{1}{n^2}$ 收敛（$p = 2 > 1$），由比较判别法（定理 23）知在 $x = \frac{1}{5}$ 与 $x = -\frac{1}{5}$ 两点均<strong>绝对收敛</strong>。</li>
        <li><strong>结论：</strong> $R = \frac{1}{5}$，$S = \left[-\frac{1}{5}, \frac{1}{5}\right]$。</li>
      </ol>
      <p><strong>方法总结：</strong> 与 2024–25 Q2h（分母为 $n$，得开区间）对照：振荡底数决定半径 $R = 1/\max\{\text{底数}\}$，而主导子列的衰减因子（$1/n$ vs $1/n^2$）决定边界点是发散还是绝对收敛。</p>`
    },
    {
      id: "sas-ch6-q7",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Sec. 4.2–4.3 (Lacunary Series with Center Shift & Right-Closed Interval)",
      sourceTagZh: "改编例题 · 4.2–4.3 节（带中心平移的缺项幂级数与左开右闭区间）",
      questionEn: String.raw`<p>Find the center $c$, radius of convergence $R$, and exact convergence interval $S$ of the lacunary power series</p>
      $$\sum_{k=1}^{\infty} \frac{(-1)^k}{\sqrt{k}}(2x - 1)^{3k}.$$`,
      questionZh: String.raw`<p>求缺项幂级数</p>
      $$\sum_{k=1}^{\infty} \frac{(-1)^k}{\sqrt{k}}(2x - 1)^{3k}$$
      <p>的展开中心 $c$、收敛半径 $R$ 及精确收敛区间 $S$。</p>`,
      hintEn: String.raw`Factor out the leading coefficient of $x$ inside $(2x - 1)^{3k}$ to expose the center $c$ and apply Theorem 38 (or substitute $u = (2x - 1)^3$ first), then test both endpoints $x = c \pm R$ carefully—watching how the odd exponent $3k$ interacts with signs.`,
      hintZh: String.raw`先从 $(2x - 1)^{3k}$ 中提取 $x$ 的首项系数以显露中心 $c$，再用定理 38 求 $R$（或先换元 $u = (2x - 1)^3$），检验两端点 $x = c \pm R$ 时留心奇次幂 $3k$ 对符号的影响。`,
      answerShortEn: String.raw`$c = \frac{1}{2}$, $R = \frac{1}{2}$, $S = (0, 1]$.`,
      answerShortZh: String.raw`$c = \frac{1}{2}$，$R = \frac{1}{2}$，$S = (0, 1]$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Factor out $2^{3k} = 8^k$ to identify $c = \frac{1}{2}$ and apply Cauchy–Hadamard on the sparse nonzero indices $n = 3k$ (equivalently set $u = (2x - 1)^3$), then watch the odd power $3k$ flip the sign at $x = 0$!</p>
      <ol>
        <li><strong>Center &amp; Radius via Cauchy–Hadamard (Theorem 38):</strong> Rewrite $(2x - 1)^{3k} = 2^{3k}\left(x - \frac{1}{2}\right)^{3k} = 8^k\left(x - \frac{1}{2}\right)^{3k}$, so the center is $c = \frac{1}{2}$ and the series has standard form $\sum_{n=0}^{\infty} a_n\left(x - \frac{1}{2}\right)^n$ where $a_{3k} = \frac{(-1)^k 8^k}{\sqrt{k}}$ ($k \ge 1$) and $a_n = 0$ whenever $3 \nmid n$.
          <ul>
            <li>Along $n = 3k$: $|a_{3k}|^{1/(3k)} = \frac{8^{k/(3k)}}{k^{1/(6k)}} = \frac{2}{(k^{1/k})^{1/6}} \longrightarrow \frac{2}{1^{1/6}} = 2$ (as $k^{1/k} \to 1$).</li>
            <li>Along $n \not\equiv 0 \pmod{3}$: $|a_n|^{1/n} = 0 \to 0$.</li>
          </ul>
          Thus $\rho = \limsup_{n\to\infty}|a_n|^{1/n} = \max\{2, 0\} = 2$, so $R = \frac{1}{2}$. <em>(Check via substitution $u = (2x-1)^3$: $\sum \frac{(-1)^k}{\sqrt{k}}u^k$ has $|u| < 1 \iff |2x - 1| < 1 \iff |x - \frac{1}{2}| < \frac{1}{2}$.)</em> The open convergence interval is $\left(\frac{1}{2} - \frac{1}{2}, \frac{1}{2} + \frac{1}{2}\right) = (0, 1)$.</li>
        <li><strong>Right endpoint $x = 1$:</strong> Here $2x - 1 = 1$, so the series becomes $\sum_{k=1}^{\infty} \frac{(-1)^k}{\sqrt{k}}$. Since $\frac{1}{\sqrt{k}} > 0$ decreases to $0$, the Leibniz Test (Theorem 35) shows it <strong>converges conditionally</strong>. Hence $1 \in S$.</li>
        <li><strong>Left endpoint $x = 0$:</strong> Here $2x - 1 = -1$, so $(2x - 1)^{3k} = (-1)^{3k} = (-1)^k$. Multiplying by the existing $(-1)^k$ gives $(-1)^k(-1)^k = (-1)^{2k} = 1$, reducing the series to $\sum_{k=1}^{\infty} \frac{1}{\sqrt{k}}$, a $p$-series with $p = \frac{1}{2} \le 1$, which <strong>diverges</strong>. Hence $0 \notin S$.</li>
        <li><strong>Conclusion:</strong> $c = \frac{1}{2}$, $R = \frac{1}{2}$, and $S = (0, 1]$.</li>
      </ol>
      <p><strong>Method Summary:</strong> When a series contains $(ax + b)^{mk}$, first factor $a^{mk}$ to expose center $c = -b/a$ and radius $R = R_u^{1/m}/|a|$, and note whether $m$ is odd (preserves minus sign at $x = c - R$) or even (destroys minus sign at $x = c - R$).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 提出因子 $2^{3k} = 8^k$ 显露中心 $c = \frac{1}{2}$，用 Cauchy–Hadamard 对 $n = 3k$ 支求上极限（或换元 $u = (2x-1)^3$），端点 $x = 0$ 处留心奇次幂 $(-1)^{3k} = (-1)^k$ 把交错号抵消！</p>
      <ol>
        <li><strong>求中心与半径（定理 38）：</strong> 改写为 $\sum_{k=1}^{\infty}\frac{(-1)^k 8^k}{\sqrt{k}}\left(x - \frac{1}{2}\right)^{3k}$，故中心 $c = \frac{1}{2}$；写成标准形式 $\sum_{n=0}^{\infty} a_n(x - \frac{1}{2})^n$ 时，$a_{3k} = \frac{(-1)^k 8^k}{\sqrt{k}}$，其余 $a_n = 0$。
          <ul>
            <li>当 $n = 3k$：$|a_{3k}|^{1/(3k)} = \frac{8^{1/3}}{(k^{1/k})^{1/6}} \to \frac{2}{1} = 2$；</li>
            <li>当 $3 \nmid n$：$|a_n|^{1/n} = 0 \to 0$。</li>
          </ul>
          故 $\rho = \limsup |a_n|^{1/n} = \max\{2, 0\} = 2$，$R = \frac{1}{2}$，开收敛区间为 $(0, 1)$。<em>（换元复核：令 $u = (2x-1)^3$，$|u| < 1 \iff |2x - 1| < 1 \iff 0 < x < 1$。）</em></li>
        <li><strong>右端点 $x = 1$：</strong> $2x - 1 = 1$，级数化为 $\sum_{k=1}^{\infty}\frac{(-1)^k}{\sqrt{k}}$。因 $\frac{1}{\sqrt{k}}$ 递减趋于 $0$，由莱布尼茨判别法（定理 35）条件收敛，故 $1 \in S$。</li>
        <li><strong>左端点 $x = 0$：</strong> $2x - 1 = -1$，故 $(-1)^k(-1)^{3k} = (-1)^{4k} = +1$，级数化为 $\sum_{k=1}^{\infty}\frac{1}{\sqrt{k}}$（$p = \frac{1}{2} \le 1$），发散，故 $0 \notin S$。</li>
        <li><strong>结论：</strong> $c = \frac{1}{2}$，$R = \frac{1}{2}$，$S = (0, 1]$。</li>
      </ol>
      <p><strong>方法总结：</strong> 处理 $(ax + b)^{mk}$ 时务必提取 $a^{mk}$ 找准中心 $c = -b/a$，并关注幂次 $m$ 的奇偶性对左端点符号的影响。</p>`
    },
    {
      id: "sas-ch6-q8",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Sec. 4.4 Theorem 41 (Termwise Differentiation & Exact Sums; cf. 2023–24 Q1f(i))",
      sourceTagZh: "改编例题 · 4.4 节定理 41（逐项求导求数值级数精确和，延伸 2023–24 Q1f(i)）",
      questionEn: String.raw`<p>Starting from $\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n$ for $|x| < 1$ and invoking Theorem 41 (term-by-term differentiability of power series):</p>
      <ol>
        <li>Derive closed-form formulas on $(-1, 1)$ for $\sum_{n=1}^{\infty} n x^n$ and $\sum_{n=1}^{\infty} n^2 x^n$.</li>
        <li>Hence find the exact values of $\sum_{n=1}^{\infty} \frac{n}{3^n}$ (whose convergence appeared in 2023–24 Q1f(i)) and $\sum_{n=1}^{\infty} \frac{n^2}{3^n}$.</li>
      </ol>`,
      questionZh: String.raw`<p>从 $\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n$（$|x| < 1$）出发，利用定理 41（幂级数逐项可微性）：</p>
      <ol>
        <li>在 $(-1, 1)$ 上推导 $\sum_{n=1}^{\infty} n x^n$ 与 $\sum_{n=1}^{\infty} n^2 x^n$ 的封闭解析式；</li>
        <li>由此计算 $\sum_{n=1}^{\infty} \frac{n}{3^n}$（2023–24 Q1f(i) 曾考查其收敛性）与 $\sum_{n=1}^{\infty} \frac{n^2}{3^n}$ 的精确和。</li>
      </ol>`,
      hintEn: String.raw`Differentiate once to get $\sum_{n=1}^{\infty} n x^{n-1}$, multiply by $x$ to restore the power $x^n$ (producing the operator $x\frac{d}{dx}$), then repeat once more before substituting $x = \frac{1}{3} \in (-1, 1)$.`,
      hintZh: String.raw`求导一次得 $\sum_{n=1}^{\infty} n x^{n-1}$ 后务必乘以 $x$ 恢复 $x^n$ 次幂（即算子 $x\frac{d}{dx}$），重复一次再代入 $x = \frac{1}{3} \in (-1, 1)$。`,
      answerShortEn: String.raw`$\sum_{n=1}^{\infty} n x^n = \frac{x}{(1-x)^2}$, $\sum_{n=1}^{\infty} n^2 x^n = \frac{x(1+x)}{(1-x)^3}$ ($|x|<1$); $\sum_{n=1}^{\infty}\frac{n}{3^n} = \frac{3}{4}$, $\sum_{n=1}^{\infty}\frac{n^2}{3^n} = \frac{3}{2}$.`,
      answerShortZh: String.raw`$\sum_{n=1}^{\infty} n x^n = \frac{x}{(1-x)^2}$，$\sum_{n=1}^{\infty} n^2 x^n = \frac{x(1+x)}{(1-x)^3}$（$|x| < 1$）；$\sum_{n=1}^{\infty}\frac{n}{3^n} = \frac{3}{4}$，$\sum_{n=1}^{\infty}\frac{n^2}{3^n} = \frac{3}{2}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Each application of "differentiate termwise (Theorem 41), then multiply by $x$" multiplies the $n$th coefficient by $n$ while preserving the open interval $(-1, 1)$.</p>
      <ol>
        <li><strong>First closed form ($\sum_{n=1}^{\infty} n x^n$):</strong> Let $f(x) = \frac{1}{1-x} = \sum_{n=0}^{\infty} x^n$, which has radius $R = 1$. By Theorem 41, for all $x \in (-1, 1)$,
        $$f'(x) = \frac{1}{(1 - x)^2} = \sum_{n=1}^{\infty} n x^{n-1}$$
        (with the same radius $R = 1$). Multiplying both sides by $x$ gives, for all $x \in (-1, 1)$,
        $$g(x) := \sum_{n=1}^{\infty} n x^n = \frac{x}{(1 - x)^2}.$$</li>
        <li><strong>Second closed form ($\sum_{n=1}^{\infty} n^2 x^n$):</strong> Applying Theorem 41 again to $g(x) = \sum_{n=1}^{\infty} n x^n$ on $(-1, 1)$ (still radius $R = 1$) and using the quotient rule on $\frac{x}{(1-x)^2}$:
        $$g'(x) = \frac{1\cdot(1-x)^2 - x\cdot 2(1-x)(-1)}{(1-x)^4} = \frac{(1-x) + 2x}{(1-x)^3} = \frac{1 + x}{(1 - x)^3} = \sum_{n=1}^{\infty} n^2 x^{n-1}.$$
        Multiplying by $x$ yields, for all $x \in (-1, 1)$,
        $$\sum_{n=1}^{\infty} n^2 x^n = \frac{x(1 + x)}{(1 - x)^3}.$$</li>
        <li><strong>Evaluating at $x = \frac{1}{3}$:</strong> Since $\left|\frac{1}{3}\right| < 1$ lies strictly inside $(-1, 1)$, both identities apply:
        $$\sum_{n=1}^{\infty} \frac{n}{3^n} = \frac{1/3}{(1 - 1/3)^2} = \frac{1/3}{4/9} = \frac{3}{4}, \qquad \sum_{n=1}^{\infty} \frac{n^2}{3^n} = \frac{(1/3)(4/3)}{(2/3)^3} = \frac{4/9}{8/27} = \frac{3}{2}.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Do NOT differentiate $\sum x^n$ twice directly if you want $n^2 x^n$ (differentiating twice without multiplying by $x$ gives $n(n-1)x^{n-2}$ instead!). Remember the sequence: differentiate $\to$ multiply by $x$ $\to$ differentiate $\to$ multiply by $x$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在 $(-1, 1)$ 上每执行一次“按定理 41 逐项求导，再同乘 $x$”，通项系数就乘以一个 $n$，同时收敛半径始终保持为 $R = 1$。</p>
      <ol>
        <li><strong>推导 $\sum_{n=1}^{\infty} n x^n$：</strong> 对 $f(x) = \frac{1}{1-x} = \sum_{n=0}^{\infty} x^n$（$R = 1$）在 $(-1, 1)$ 上应用定理 41 得
        $$f'(x) = \frac{1}{(1 - x)^2} = \sum_{n=1}^{\infty} n x^{n-1} \qquad (|x| < 1).$$
        两边同乘 $x$，得对一切 $|x| < 1$：
        $$g(x) := \sum_{n=1}^{\infty} n x^n = \frac{x}{(1 - x)^2}.$$</li>
        <li><strong>推导 $\sum_{n=1}^{\infty} n^2 x^n$：</strong> 对 $g(x)$ 在 $(-1, 1)$ 上再次应用定理 41 并用商法则求导：
        $$g'(x) = \frac{(1 - x)^2 + 2x(1 - x)}{(1 - x)^4} = \frac{1 + x}{(1 - x)^3} = \sum_{n=1}^{\infty} n^2 x^{n-1} \qquad (|x| < 1).$$
        两边再同乘 $x$，得 $\sum_{n=1}^{\infty} n^2 x^n = \frac{x(1 + x)}{(1 - x)^3}$（$|x| < 1$）。</li>
        <li><strong>代入 $x = \frac{1}{3} \in (-1, 1)$ 求精确和：</strong>
        $$\sum_{n=1}^{\infty} \frac{n}{3^n} = \frac{1/3}{(2/3)^2} = \frac{3}{4}, \qquad \sum_{n=1}^{\infty} \frac{n^2}{3^n} = \frac{(1/3)(4/3)}{(2/3)^3} = \frac{3}{2}.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 切忌对 $\sum x^n$ 直接连求两次导就当成 $\sum n^2 x^n$（连求两导得到的是 $n(n-1)x^{n-2}$）。标准节奏是“求导 $\to$ 乘 $x$ $\to$ 再求导 $\to$ 再乘 $x$”，且仅可在开区间 $(-1, 1)$ 内代值。</p>`
    },
    {
      id: "sas-ch6-q9",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Sec. 4.3 & 4.7 (Partial Fractions + Center Shift; cf. Ex. 54(b))",
      sourceTagZh: "改编例题 · 4.3 与 4.7 节（部分分式与中心平移展开，对标例 54(b)）",
      questionEn: String.raw`<p>Find the Taylor series of</p>
      $$f(x) = \frac{5}{(x - 1)(x + 4)}$$
      <p>centered at $c = 2$ (giving the explicit general coefficient $a_n$), and determine its exact convergence interval $S$ (including boundary points).</p>`,
      questionZh: String.raw`<p>求函数</p>
      $$f(x) = \frac{5}{(x - 1)(x + 4)}$$
      <p>以 $c = 2$ 为中心的泰勒级数（写出显式通项系数 $a_n$），并确定其精确收敛区间 $S$（含端点检验）。</p>`,
      hintEn: String.raw`Decompose $\frac{5}{(x-1)(x+4)}$ into partial fractions $\frac{A}{x-1} + \frac{B}{x+4}$ first, then set $t = x - 2$ and expand each fraction separately using $\frac{1}{1+u} = \sum_{n=0}^{\infty}(-u)^n$.`,
      hintZh: String.raw`先将 $\frac{5}{(x-1)(x+4)}$ 拆为部分分式 $\frac{A}{x-1} + \frac{B}{x+4}$，再令 $t = x - 2$，分别套用 $\frac{1}{1+u} = \sum_{n=0}^{\infty}(-u)^n$ 并逐项合并。`,
      answerShortEn: String.raw`$\sum_{n=0}^{\infty} (-1)^n\left(1 - \frac{1}{6^{n+1}}\right)(x - 2)^n$, $R = 1$, $S = (1, 3)$.`,
      answerShortZh: String.raw`$\sum_{n=0}^{\infty} (-1)^n\left(1 - \frac{1}{6^{n+1}}\right)(x - 2)^n$，$R = 1$，$S = (1, 3)$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Split into two simple poles via partial fractions, translate via $t = x - 2$, expand each geometric piece on its own disk, and subtract on the smaller disk $|t| < \min\{1, 6\} = 1$.</p>
      <ol>
        <li><strong>Partial fraction decomposition:</strong> Writing $\frac{5}{(x-1)(x+4)} = \frac{A}{x-1} + \frac{B}{x+4}$ gives $5 = A(x + 4) + B(x - 1)$. Setting $x = 1$ gives $A = 1$; setting $x = -4$ gives $B = -1$. Hence
        $$f(x) = \frac{1}{x - 1} - \frac{1}{x + 4}.$$</li>
        <li><strong>Shift to $t := x - 2$ ($x = t + 2$) and expand each term:</strong>
          <ul>
            <li>$\dfrac{1}{x - 1} = \dfrac{1}{1 + t} = \sum_{n=0}^{\infty} (-1)^n t^n$, valid for $|t| < 1$ ($R_1 = 1$).</li>
            <li>$\dfrac{1}{x + 4} = \dfrac{1}{6 + t} = \dfrac{1}{6}\cdot\dfrac{1}{1 + t/6} = \sum_{n=0}^{\infty} \dfrac{(-1)^n}{6^{n+1}} t^n$, valid for $|t/6| < 1 \iff |t| < 6$ ($R_2 = 6$).</li>
          </ul>
        </li>
        <li><strong>Combine via Section 4.3.1 &amp; Theorem 42:</strong> For $|x - 2| < \min\{1, 6\} = 1$,
        $$f(x) = \sum_{n=0}^{\infty} (-1)^n \left(1 - \frac{1}{6^{n+1}}\right)(x - 2)^n.$$
        By Theorem 42, this is the Taylor series of $f$ about $c = 2$.</li>
        <li><strong>Radius &amp; endpoint tests:</strong> Since $R_1 = 1 \neq 6 = R_2$ (or directly by Theorem 39: $|a_n|^{1/n} = \left(1 - 6^{-(n+1)}\right)^{1/n} \to 1$), the radius is $R = 1$, giving open interval $(2 - 1, 2 + 1) = (1, 3)$ (matching the distance from $c = 2$ to the nearest pole $x = 1$). At BOTH endpoints $x = 3$ ($t = 1$) and $x = 1$ ($t = -1$),
        $$\left|a_n t^n\right| = 1 - \frac{1}{6^{n+1}} \longrightarrow 1 \neq 0,$$
        so the series diverges at both $x = 1$ and $x = 3$ by the null test. Therefore $S = (1, 3)$.</li>
      </ol>
      <p><strong>Method Summary:</strong> Partial fractions turn a product of linear factors into a sum of elementary $\frac{1}{1 \pm u}$ series, avoiding a messy Cauchy product; the resulting radius always equals the distance from $c$ to the nearest pole.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先用部分分式拆成两个简单分式，作平移 $t = x - 2$ 后各自展成等比级数，在交集 $|t| < \min\{1, 6\} = 1$ 上逐项相减。</p>
      <ol>
        <li><strong>部分分式拆分：</strong> 设 $\frac{5}{(x-1)(x+4)} = \frac{A}{x-1} + \frac{B}{x+4}$，分别令 $x = 1, -4$ 得 $A = 1,\ B = -1$，故 $f(x) = \frac{1}{x - 1} - \frac{1}{x + 4}$。</li>
        <li><strong>令 $t := x - 2$ 分别展开：</strong>
          <ul>
            <li>$\dfrac{1}{x - 1} = \dfrac{1}{1 + t} = \sum_{n=0}^{\infty} (-1)^n t^n$，半径 $R_1 = 1$（$|t| < 1$）；</li>
            <li>$\dfrac{1}{x + 4} = \dfrac{1}{6 + t} = \dfrac{1}{6}\cdot\dfrac{1}{1 + t/6} = \sum_{n=0}^{\infty} \dfrac{(-1)^n}{6^{n+1}} t^n$，半径 $R_2 = 6$（$|t| < 6$）。</li>
          </ul>
        </li>
        <li><strong>逐项合并与唯一性（4.3.1 节与定理 42）：</strong> 在 $|x - 2| < \min\{1, 6\} = 1$ 上，
        $$f(x) = \sum_{n=0}^{\infty} (-1)^n \left(1 - \frac{1}{6^{n+1}}\right)(x - 2)^n,$$
        由定理 42 知其必为 $f$ 关于 $c = 2$ 的泰勒级数。</li>
        <li><strong>半径与端点检验：</strong> 因 $R_1 = 1 \neq 6 = R_2$（或直接算 $|a_n|^{1/n} = (1 - 6^{-(n+1)})^{1/n} \to 1$），得 $R = 1$，开区间 $(1, 3)$（正好等于中心 $2$ 到较近极点 $1$ 的距离）。在两端点 $x = 3\ (t = 1)$ 与 $x = 1\ (t = -1)$ 处，$|a_n t^n| = 1 - \frac{1}{6^{n+1}} \to 1 \neq 0$，由项趋零判别法均发散，故 $S = (1, 3)$。</li>
      </ol>
      <p><strong>方法总结：</strong> 遇到分母可因式分解的有理函数，优先部分分式拆分再用逐项加减，远比直接做柯西乘积简洁，还能立得显式通项 $a_n$。</p>`
    },
    {
      id: "sas-ch6-q10",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted Exercise · Sec. 4.3.2, 4.5 & 4.6 (Binomial + Cauchy Product + Thm. 42)",
      sourceTagZh: "改编例题 · 4.3.2、4.5 与 4.6 节（二项级数、柯西乘积与定理 42 提取高阶导数）",
      questionEn: String.raw`<p>Let $h(x) = \dfrac{\ln(1 + x)}{\sqrt{1 - x}}$ for $|x| < 1$.</p>
      <ol>
        <li>Using the binomial series $(1 + u)^\alpha$ and the expansion of $\ln(1 + x)$ (Section 4.6), compute the Maclaurin series of $h(x)$ up to the $x^4$ term via the 0-indexed Cauchy product.</li>
        <li>Without differentiating $h(x)$ four times, use Theorem 42 to determine the exact value of $h^{(4)}(0)$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $h(x) = \dfrac{\ln(1 + x)}{\sqrt{1 - x}}$（$|x| < 1$）。</p>
      <ol>
        <li>利用 4.6 节的二项展开式 $(1 + u)^\alpha$ 与 $\ln(1 + x)$ 展开式，通过零起始柯西乘积求 $h(x)$ 展至 $x^4$ 项的麦克劳林级数；</li>
        <li>不要对 $h(x)$ 硬求四阶导数，直接利用定理 42 求出 $h^{(4)}(0)$ 的精确值。</li>
      </ol>`,
      hintEn: String.raw`Write $(1 - x)^{-1/2}$ using $(1 + u)^\alpha$ with $\alpha = -\frac{1}{2}$ and $u = -x$ up to $x^3$ (why don't you even need the $x^4$ term of $(1-x)^{-1/2}$? Because $\ln(1+x)$ has constant term $0$!), multiply up to $x^4$, then apply $h^{(4)}(0) = 4!\, c_4$.`,
      hintZh: String.raw`在 $(1 + u)^\alpha$ 中取 $\alpha = -\frac{1}{2}$、$u = -x$ 展至 $x^3$（因 $\ln(1+x)$ 常数项为 $0$，甚至用不到 $(1-x)^{-1/2}$ 的 $x^4$ 项！），做柯西乘积至 $x^4$ 后用 $h^{(4)}(0) = 4!\,c_4$。`,
      answerShortEn: String.raw`(1) $h(x) = x + \frac{11}{24}x^3 + \frac{1}{24}x^4 + \cdots$ ($|x| < 1$); (2) $h^{(4)}(0) = 1$.`,
      answerShortZh: String.raw`(1) $h(x) = x + \frac{11}{24}x^3 + \frac{1}{24}x^4 + \cdots$（$|x| < 1$）；(2) $h^{(4)}(0) = 1$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Expand $(1 - x)^{-1/2}$ and $\ln(1 + x)$ on $|x| < 1$, multiply via Section 4.3.2 to find $c_0, \dots, c_4$, and read off $h^{(4)}(0) = 4!\, c_4$ from Theorem 42.</p>
      <ol>
        <li><strong>Maclaurin expansion up to $x^4$ via Section 4.6 &amp; Cauchy product (Sec. 4.3.2):</strong>
          <ul>
            <li>Using $(1 + u)^{-1/2} = 1 + (-\frac{1}{2})u + \frac{(-\frac{1}{2})(-\frac{3}{2})}{2!}u^2 + \frac{(-\frac{1}{2})(-\frac{3}{2})(-\frac{5}{2})}{3!}u^3 + \cdots$ with $u = -x$:
            $$(1 - x)^{-1/2} = 1 + \frac{1}{2}x + \frac{3}{8}x^2 + \frac{5}{16}x^3 + \frac{35}{128}x^4 + \cdots \qquad (|x| < 1).$$</li>
            <li>From Section 4.6 (#6):
            $$\ln(1 + x) = x - \frac{1}{2}x^2 + \frac{1}{3}x^3 - \frac{1}{4}x^4 + \cdots \qquad (-1 < x \le 1).$$</li>
            <li>Let $a_n$ be the coefficients of $\ln(1+x)$ ($a_0 = 0, a_1 = 1, a_2 = -\frac{1}{2}, a_3 = \frac{1}{3}, a_4 = -\frac{1}{4}$) and $b_n$ those of $(1-x)^{-1/2}$ ($b_0 = 1, b_1 = \frac{1}{2}, b_2 = \frac{3}{8}, b_3 = \frac{5}{16}$). On $|x| < \min\{1, 1\} = 1$, $c_n = \sum_{k=0}^{n} a_k b_{n-k}$ yields:
              <br/>$c_0 = a_0 b_0 = 0$, $c_1 = a_1 b_0 = 1$, $c_2 = 1\cdot\frac{1}{2} + \left(-\frac{1}{2}\right)\cdot 1 = 0$,
              <br/>$c_3 = \frac{3}{8} - \frac{1}{4} + \frac{1}{3} = \frac{9 - 6 + 8}{24} = \frac{11}{24}$,
              <br/>$c_4 = \frac{5}{16} - \frac{3}{16} + \frac{1}{6} - \frac{1}{4} = \frac{1}{8} - \frac{1}{12} = \frac{1}{24}$.
              <br/>Hence, for $|x| < 1$, $h(x) = x + \frac{11}{24}x^3 + \frac{1}{24}x^4 + \cdots$.</li>
          </ul>
        </li>
        <li><strong>Extracting $h^{(4)}(0)$ via Theorem 42:</strong> Since $h(x) = \sum_{n=0}^{\infty} c_n x^n$ on $(-1, 1)$, Theorem 42 gives $c_4 = \frac{h^{(4)}(0)}{4!}$, hence
        $$h^{(4)}(0) = 4!\, c_4 = 24 \cdot \frac{1}{24} = 1.$$</li>
      </ol>
      <p><strong>Method Summary:</strong> Using Theorem 42 in reverse ($f^{(n)}(c) = n!\, c_n$) is one of the cleanest exam shortcuts for computing high-order derivatives of products or compositions at a point!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 在 $|x| < 1$ 上分别写出 $(1 - x)^{-1/2}$ 与 $\ln(1 + x)$ 的展开式，按 4.3.2 节求柯西乘积至 $x^4$，再逆用定理 42 得 $h^{(4)}(0) = 4!\,c_4$。</p>
      <ol>
        <li><strong>利用 4.6 节与零起始柯西乘积（4.3.2 节）展开至 $x^4$：</strong>
          <ul>
            <li>在 $(1 + u)^{-1/2}$ 中令 $u = -x$：
            $$(1 - x)^{-1/2} = 1 + \frac{1}{2}x + \frac{3}{8}x^2 + \frac{5}{16}x^3 + \frac{35}{128}x^4 + \cdots \qquad (|x| < 1);$$</li>
            <li>由 4.6 节第 6 条：
            $$\ln(1 + x) = x - \frac{1}{2}x^2 + \frac{1}{3}x^3 - \frac{1}{4}x^4 + \cdots \qquad (-1 < x \le 1).$$</li>
            <li>记 $a = (0, 1, -\frac{1}{2}, \frac{1}{3}, -\frac{1}{4}, \dots)$，$b = (1, \frac{1}{2}, \frac{3}{8}, \frac{5}{16}, \dots)$，在 $|x| < 1$ 上按 $c_n = \sum_{k=0}^{n} a_k b_{n-k}$ 计算得：
              <br/>$c_0 = 0$，$c_1 = 1$，$c_2 = 1\cdot\frac{1}{2} - \frac{1}{2}\cdot 1 = 0$（二次项恰好相消），
              <br/>$c_3 = \frac{3}{8} - \frac{1}{4} + \frac{1}{3} = \frac{9 - 6 + 8}{24} = \frac{11}{24}$，
              <br/>$c_4 = \frac{5}{16} - \frac{3}{16} + \frac{1}{6} - \frac{1}{4} = \frac{1}{8} - \frac{1}{12} = \frac{1}{24}$。
              <br/>故在 $|x| < 1$ 上 $h(x) = x + \frac{11}{24}x^3 + \frac{1}{24}x^4 + \cdots$。</li>
          </ul>
        </li>
        <li><strong>由定理 42 提取 $h^{(4)}(0)$：</strong> 由幂级数展开唯一性知 $c_4 = \frac{h^{(4)}(0)}{4!}$，故
        $$h^{(4)}(0) = 4!\, c_4 = 24 \times \frac{1}{24} = 1.$$</li>
      </ol>
      <p><strong>方法总结：</strong> 逆用定理 42（$f^{(n)}(c) = n!\,c_n$）通过展开式直接读出高阶导数，比用乘积/商法则硬求四阶导数快得多且极不易出错。</p>`
    },
    {
      id: "sas-ch6-q11",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted Exercise · Sec. 4.2–4.3 (Radius of Sum Sharpness & Power Transformations)",
      sourceTagZh: "改编例题 · 4.2–4.3 节（和级数半径精确性定理与系数/幂次变换证明）",
      questionEn: String.raw`<p>Let $\sum_{n=0}^{\infty} a_n x^n$ and $\sum_{n=0}^{\infty} b_n x^n$ have finite positive radii of convergence $R_1, R_2 \in (0, \infty)$, respectively.</p>
      <ol>
        <li>Prove rigorously that if $R_1 \neq R_2$, then the sum $\sum_{n=0}^{\infty} (a_n + b_n) x^n$ has radius of convergence <strong>equal to</strong> $\min\{R_1, R_2\}$.</li>
        <li>Construct an explicit counterexample with $R_1 = R_2 = 1$ whose sum has radius $R = 3 > \min\{R_1, R_2\}$ (extending Example 50 beyond $R_1 = R_2 = 0$).</li>
        <li>Let $R \in (0, \infty)$ be the radius of convergence of $\sum_{n=0}^{\infty} a_n x^n$, and fix $k \in \mathbb{N}$. Prove that:
          <br/>(i) $\sum_{n=0}^{\infty} a_n^k x^n$ has radius of convergence $R^k$;
          <br/>(ii) $\sum_{n=0}^{\infty} a_n x^{kn}$ has radius of convergence $R^{1/k}$.</li>
      </ol>`,
      questionZh: String.raw`<p>设幂级数 $\sum_{n=0}^{\infty} a_n x^n$ 与 $\sum_{n=0}^{\infty} b_n x^n$ 的收敛半径分别为有限正数 $R_1, R_2 \in (0, \infty)$。</p>
      <ol>
        <li>严格证明：若 $R_1 \neq R_2$，则和级数 $\sum_{n=0}^{\infty}(a_n + b_n)x^n$ 的收敛半径<strong>精确等于</strong> $\min\{R_1, R_2\}$；</li>
        <li>构造一组 $R_1 = R_2 = 1$ 的显式反例，使其和级数收敛半径跃升为 $R = 3 > \min\{R_1, R_2\}$（将例 50 推广至正半径情形）；</li>
        <li>设 $\sum_{n=0}^{\infty} a_n x^n$ 的收敛半径为 $R \in (0, \infty)$，固定 $k \in \mathbb{N}$。证明：
          <br/>(i) $\sum_{n=0}^{\infty} a_n^k x^n$ 的收敛半径为 $R^k$；
          <br/>(ii) $\sum_{n=0}^{\infty} a_n x^{kn}$ 的收敛半径为 $R^{1/k}$。</li>
      </ol>`,
      hintEn: String.raw`For (1), assume $R_1 < R_2$ and pick $x$ with $R_1 < |x| < R_2$: if $\sum (a_n+b_n)x^n$ converged there, subtracting $\sum b_n x^n$ would force $\sum a_n x^n$ to converge! For (3), use monotonicity/continuity of $t \mapsto t^k$ on $\limsup$ in Theorem 38 (and for (ii), either Cauchy–Hadamard on sparse indices or $u = x^k$ directly via Theorem 37).`,
      hintZh: String.raw`第 (1) 问不妨设 $R_1 < R_2$，在环带 $R_1 < |x| < R_2$ 中用反证法减去收敛的 $\sum b_n x^n$；第 (3) 问对上极限利用 $t \mapsto t^k$ 的严格单调连续性（第 (ii) 小问亦可用 $u = x^k$ 结合定理 37）。`,
      answerShortEn: String.raw`(1) Proof by contradiction on $R_1 < |x| < R_2$; (2) e.g. $a_n = 1 + 3^{-n},\ b_n = -1$; (3) (i) $\rho_{\text{new}} = \rho^k \implies R^k$, (ii) $|x^k| < R \iff |x| < R^{1/k}$.`,
      answerShortZh: String.raw`(1) 在 $R_1 < |x| < R_2$ 上用反证法证 $R = \min\{R_1, R_2\}$；(2) 如 $a_n = 1 + 3^{-n},\ b_n = -1$；(3) (i) 半径 $R^k$，(ii) 半径 $R^{1/k}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> A sum of a convergent series and a divergent series MUST diverge (blocking any radius jump when $R_1 \neq R_2$); for (3), strictly increasing continuous power maps commute with $\sup$ and $\limsup$.</p>
      <ol>
        <li><strong>Part 1 ($R_1 \neq R_2 \implies R = \min\{R_1, R_2\}$):</strong> Without loss of generality assume $0 < R_1 < R_2$, so $\min\{R_1, R_2\} = R_1$. Let $R$ be the radius of convergence of $\sum_{n=0}^{\infty} (a_n + b_n)x^n$.
          <ul>
            <li><em>Lower bound $R \ge R_1$:</em> For every $|x| < R_1$, both $\sum a_n x^n$ and $\sum b_n x^n$ converge (as $|x| < R_1 < R_2$), so by Section 4.3.1 $\sum (a_n + b_n)x^n$ converges. By Theorem 37, $R \ge R_1$.</li>
            <li><em>Upper bound $R \le R_1$:</em> Pick any $x \in \mathbb{R}$ with $R_1 < |x| < R_2$. Then $\sum b_n x^n$ converges (since $|x| < R_2$) whereas $\sum a_n x^n$ diverges (since $|x| > R_1$). Suppose for contradiction that $\sum (a_n + b_n)x^n$ converged at this $x$. Then by linearity of convergent series (Sec. 3.1),
            $$\sum_{n=0}^{\infty} a_n x^n = \sum_{n=0}^{\infty} \big[(a_n + b_n)x^n - b_n x^n\big]$$
            would converge—a contradiction! Hence $\sum (a_n + b_n)x^n$ diverges for all $R_1 < |x| < R_2$, forcing $R \le R_1$.</li>
          </ul>
          Combining both inequalities gives $R = R_1 = \min\{R_1, R_2\}$.</li>
        <li><strong>Part 2 (Counterexample when $R_1 = R_2 = 1$):</strong> Take $a_n := 1 + 3^{-n}$ and $b_n := -1$ for all $n \ge 0$.
          <ul>
            <li>For $\sum a_n x^n$: $1 \le |a_n|^{1/n} \le 2^{1/n} \to 1$, so by the Squeeze Theorem and Theorem 39, $R_1 = 1$.</li>
            <li>For $\sum b_n x^n = -\sum x^n$: $R_2 = 1$.</li>
            <li>For $\sum (a_n + b_n)x^n = \sum 3^{-n} x^n$: $|a_n + b_n|^{1/n} = \frac{1}{3}$, so $R = 3 > \min\{1, 1\}$.</li>
          </ul>
        </li>
        <li><strong>Part 3 (Power transformations via Theorem 38 &amp; Theorem 37):</strong> Let $\rho := \limsup_{n\to\infty}|a_n|^{1/n} = \frac{1}{R} \in (0, \infty)$.
          <ul>
            <li><em>(i) $\sum_{n=0}^{\infty} a_n^k x^n$:</em> Because $t \mapsto t^k$ is strictly increasing and continuous on $[0, \infty)$, for every $n \ge 1$ we have $\sup_{m\ge n} \big(|a_m|^{1/m}\big)^k = \big(\sup_{m\ge n} |a_m|^{1/m}\big)^k$. Passing to the limit as $n \to \infty$ (via the product rule for limits applied $k$ times) gives
            $$\limsup_{n\to\infty} |a_n^k|^{1/n} = \limsup_{n\to\infty} \left(|a_n|^{1/n}\right)^k = \left(\limsup_{n\to\infty} |a_n|^{1/n}\right)^k = \rho^k.$$
            By Theorem 38, the radius of convergence is $\frac{1}{\rho^k} = R^k$.</li>
            <li><em>(ii) $\sum_{n=0}^{\infty} a_n x^{kn}$:</em> Substitute $u := x^k$. By Theorem 37 applied to $\sum_{n=0}^{\infty} a_n u^n$:
              <ul>
                <li>if $|x| < R^{1/k}$, then $|u| = |x|^k < R$, so $\sum_{n=0}^{\infty} a_n x^{kn} = \sum_{n=0}^{\infty} a_n u^n$ converges absolutely;</li>
                <li>if $|x| > R^{1/k}$, then $|u| = |x|^k > R$, so $\sum_{n=0}^{\infty} a_n x^{kn}$ diverges.</li>
              </ul>
              By uniqueness of the radius of convergence (Theorem 37), the radius of $\sum_{n=0}^{\infty} a_n x^{kn}$ is $R^{1/k}$. <em>(Equivalently, writing $c_{kn} = a_n$ and $c_m = 0$ for $k \nmid m$ gives $\limsup_{m\to\infty}|c_m|^{1/m} = \max\{0, \rho^{1/k}\} = \rho^{1/k}$, yielding $1/\rho^{1/k} = R^{1/k}$ by Theorem 38.)</em> $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Radius jumps $R > \min\{R_1, R_2\}$ can occur ONLY when $R_1 = R_2$ (exact cancellation of the leading growth rate); for sparse powers $x^{kn}$, substituting $u = x^k$ and invoking Theorem 37 uniqueness is even shorter and works uniformly for $R = 0$ and $R = \infty$ too.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> “收敛级数加发散级数必发散”直接封死了 $R_1 \neq R_2$ 时的半径跃升可能；第 3 问则利用非负幂函数的严格单调连续性与定理 37 唯一性快速落锤。</p>
      <ol>
        <li><strong>第 1 问（$R_1 \neq R_2 \implies R = \min\{R_1, R_2\}$）：</strong> 不妨设 $0 < R_1 < R_2$，记和级数半径为 $R$。
          <ul>
            <li><em>下界 $R \ge R_1$：</em> 由 4.3.1 节，对一切 $|x| < R_1 = \min\{R_1, R_2\}$ 和级数均收敛，故 $R \ge R_1$。</li>
            <li><em>上界 $R \le R_1$：</em> 任取满足 $R_1 < |x| < R_2$ 的实数 $x$，此时 $\sum b_n x^n$ 收敛而 $\sum a_n x^n$ 发散。若假设 $\sum (a_n + b_n)x^n$ 在该 $x$ 处收敛，则由收敛级数线性性，$\sum a_n x^n = \sum (a_n + b_n)x^n - \sum b_n x^n$ 亦必收敛，矛盾！故在一切 $R_1 < |x| < R_2$ 处和级数发散，迫使 $R \le R_1$。</li>
          </ul>
          综上 $R = R_1 = \min\{R_1, R_2\}$。</li>
        <li><strong>第 2 问（$R_1 = R_2 = 1$ 时的反例）：</strong> 取 $a_n := 1 + 3^{-n}$、$b_n := -1$。因 $1 \le (1 + 3^{-n})^{1/n} \le 2^{1/n} \to 1$，由夹逼定理与定理 39 得 $R_1 = 1$；显然 $R_2 = 1$；而 $a_n + b_n = 3^{-n}$，故和级数 $\sum 3^{-n}x^n$ 的半径为 $R = 3 > \min\{1, 1\}$。</li>
        <li><strong>第 3 问（系数与幂次变换）：</strong> 设 $\rho := \limsup_{n\to\infty}|a_n|^{1/n} = \frac{1}{R} \in (0, \infty)$。
          <ul>
            <li><em>(i) $\sum_{n=0}^{\infty} a_n^k x^n$：</em> 因 $t \mapsto t^k$ 在 $[0, \infty)$ 上严格递增且连续，对一切 $n \ge 1$ 有 $\sup_{m\ge n}(|a_m|^{1/m})^k = (\sup_{m\ge n}|a_m|^{1/m})^k$，令 $n \to \infty$（对有限极限连续使用 $k$ 次乘法法则）得 $\limsup_{n\to\infty}|a_n^k|^{1/n} = \rho^k$，由定理 38 得收敛半径为 $\frac{1}{\rho^k} = R^k$。</li>
            <li><em>(ii) $\sum_{n=0}^{\infty} a_n x^{kn}$：</em> 令 $u := x^k$，对 $\sum a_n u^n$ 应用定理 37：当 $|x| < R^{1/k}$ 时 $|u| = |x|^k < R$，级数绝对收敛；当 $|x| > R^{1/k}$ 时 $|u| = |x|^k > R$，级数发散。由定理 37 收敛半径的唯一性即得所求半径为 $R^{1/k}$。<em>（亦可直接对缺项系数 $c_{kn} = a_n$ 用定理 38 得 $\limsup |c_m|^{1/m} = \max\{0, \rho^{1/k}\} = \rho^{1/k}$。）</em> $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 和级数收敛半径严格大于 $\min\{R_1, R_2\}$ 仅可能在 $R_1 = R_2$ 时因主增长项恰好抵消而发生；处理缺项 $x^{kn}$ 时，用 $u = x^k$ 配合定理 37 唯一性比手拆余类更干脆，且对 $R = 0, \infty$ 同样有效。</p>`
    },
    {
      id: "sas-ch6-q12",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted Exercise · Sec. 4.4–4.5 (ODE Power Series Method & C^∞ vs Taylor Counterexample)",
      sourceTagZh: "改编例题 · 4.4–4.5 节（幂级数解微分方程与 C^∞ 不保证等于泰勒级数辨析）",
      questionEn: String.raw`<p>Answer both parts rigorously, citing the exact theorems from Sections 4.4–4.6:</p>
      <ol>
        <li>Suppose $f(x) = \sum_{n=0}^{\infty} a_n x^n$ converges on $(-R, R)$ (with $R > 0$) and satisfies $f'(x) = 2x f(x)$ for all $x \in (-R, R)$ together with $f(0) = 1$. Use Theorem 41 and Theorem 42 to determine every coefficient $a_n$ explicitly, find the radius of convergence of the resulting series, and identify $f(x)$ via Section 4.6.</li>
        <li>A student writes: <em>"Because $g(x) = \frac{1}{1 + x^2}$ is infinitely many times differentiable on all of $\mathbb{R}$, its Maclaurin series must converge to $g(x)$ for every $x \in \mathbb{R}$."</em> Disprove this claim explicitly, state what Theorem 42 actually asserts, and note what J1SAS (Notes p. 46) says about proving $f(x)$ equals its Taylor series.</li>
      </ol>`,
      questionZh: String.raw`<p>严格解答以下两问，并准确引用 4.4–4.6 节的相关定理：</p>
      <ol>
        <li>设幂级数 $f(x) = \sum_{n=0}^{\infty} a_n x^n$ 在 $(-R, R)\ (R > 0)$ 上收敛，且对一切 $x \in (-R, R)$ 满足微分方程 $f'(x) = 2x f(x)$ 与初值 $f(0) = 1$。用定理 41 与定理 42 求出全部系数 $a_n$ 的显式通项，确定所得级数的收敛半径，并借 4.6 节认出 $f(x)$；</li>
        <li>某同学声称：<em>“因为 $g(x) = \frac{1}{1 + x^2}$ 在整个 $\mathbb{R}$ 上无穷次可微，所以它的麦克劳林级数对一切 $x \in \mathbb{R}$ 都必然收敛于 $g(x)$。”</em> 请明确驳斥该说法，精准复述定理 42 的真实方向，并说明讲义 p. 46 对“判断函数何时等于其泰勒级数”的范围界定。</li>
      </ol>`,
      hintEn: String.raw`In (1), differentiate $f$ termwise (Theorem 41), re-index both $f'(x)$ and $2xf(x)$ to align $x^k$, and equate coefficients via Theorem 42 to get a two-step recurrence $(k+1)a_{k+1} = 2a_{k-1}$. In (2), expand $\frac{1}{1+x^2}$ for $|x| < 1$ and evaluate at $x = 2$.`,
      hintZh: String.raw`第 (1) 问按定理 41 逐项求导后将 $f'(x)$ 与 $2xf(x)$ 的指标均对齐到 $x^k$，由定理 42 比较系数得递推 $(k+1)a_{k+1} = 2a_{k-1}$；第 (2) 问先在 $|x| < 1$ 上写出 $\frac{1}{1+x^2}$ 的麦克劳林级数，再代入 $x = 2$ 证伪。`,
      answerShortEn: String.raw`(1) $a_{2m} = \frac{1}{m!}$, $a_{2m+1} = 0$, $R = \infty$, $f(x) = e^{x^2}$; (2) False: Maclaurin series $\sum_{n=0}^{\infty}(-1)^n x^{2n}$ has $R = 1$ and diverges at $x = 2$ even though $g(2) = \frac{1}{5}$.`,
      answerShortZh: String.raw`(1) $a_{2m} = \frac{1}{m!}$、$a_{2m+1} = 0$，$R = \infty$，$f(x) = e^{x^2}$；(2) 错误：麦克劳林级数 $\sum_{n=0}^{\infty}(-1)^n x^{2n}$ 半径仅为 $R = 1$，在 $x = 2$ 发散而 $g(2) = \frac{1}{5}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> In (1), Theorem 41 allows termwise differentiation and Theorem 42 guarantees that two equal power series on $(-R, R)$ have identical coefficients; in (2), separate "having a power series expansion $\implies$ it is the Taylor series" (Theorem 42) from its false converse.</p>
      <ol>
        <li><strong>Part 1 — Power series solution of $f'(x) = 2x f(x),\ f(0) = 1$:</strong>
          <ul>
            <li><em>Initial value:</em> $a_0 = f(0) = 1$.</li>
            <li><em>Termwise differentiation &amp; index alignment (Theorem 41):</em> On $(-R, R)$,
            $$f'(x) = \sum_{n=1}^{\infty} n a_n x^{n-1} = \sum_{k=0}^{\infty} (k + 1)a_{k+1} x^k = a_1 + \sum_{k=1}^{\infty} (k + 1)a_{k+1} x^k,$$
            while multiplying the series for $f(x)$ by $2x$ gives
            $$2x f(x) = \sum_{n=0}^{\infty} 2 a_n x^{n+1} = \sum_{k=1}^{\infty} 2 a_{k-1} x^k.$$</li>
            <li><em>Equating coefficients via Theorem 42:</em> Since $f'(x) - 2x f(x) = 0$ for all $x \in (-R, R)$ ($R > 0$), Theorem 42 implies every coefficient of the difference power series vanishes:
            $$a_1 = 0, \qquad\text{and}\qquad (k + 1)a_{k+1} = 2 a_{k-1} \implies a_{k+1} = \frac{2}{k + 1} a_{k-1} \quad (\forall k \ge 1).$$</li>
            <li><em>Solving the recurrence by induction:</em>
              <ul>
                <li><strong>Odd indices:</strong> $a_1 = 0$ and $a_{2m+1} = \frac{2}{2m+1} a_{2m-1}$ imply $a_{2m+1} = 0$ for all $m \ge 0$.</li>
                <li><strong>Even indices:</strong> $a_0 = 1$, and $a_{2m} = \frac{2}{2m} a_{2m-2} = \frac{1}{m} a_{2m-2}$ for all $m \ge 1$. By induction, $a_{2m} = \frac{1}{m!}$ for all $m \ge 0$ (base $m = 0$: $\frac{1}{0!} = 1$; inductive step: $a_{2m} = \frac{1}{m}\cdot\frac{1}{(m-1)!} = \frac{1}{m!}$).</li>
              </ul>
            </li>
            <li><em>Radius &amp; identification:</em> Thus $f(x) = \sum_{m=0}^{\infty} \frac{x^{2m}}{m!}$. Substituting $u = x^2$ into Example 49 / Section 4.6 (#1) shows $R = \infty$ (since $\sum \frac{u^m}{m!}$ converges for all $u \in \mathbb{R}$) and identifies $f(x) = e^{x^2}$ for all $x \in \mathbb{R}$.</li>
          </ul>
        </li>
        <li><strong>Part 2 — Disproof of the student's claim &amp; J1SAS scope boundary:</strong>
          <ul>
            <li><em>Disproof:</em> For $|x| < 1$, replacing $x$ by $x^2$ in $\frac{1}{1 + u} = \sum_{n=0}^{\infty} (-1)^n u^n$ (Section 4.6 #5) gives
            $$g(x) = \frac{1}{1 + x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n} \qquad (|x| < 1).$$
            By Theorem 42, $\sum_{n=0}^{\infty} (-1)^n x^{2n}$ IS the unique Maclaurin series of $g$. However, its radius of convergence is $R = 1$: at $x = 2$, $g(2) = \frac{1}{5}$ is well defined (and $g$ is $C^\infty$ on all of $\mathbb{R}$), yet its Maclaurin series becomes $\sum_{n=0}^{\infty} (-1)^n 4^n$, which <strong>diverges</strong> by the null test ($|(-1)^n 4^n| = 4^n \to \infty$). Thus the student's claim is <strong>false</strong>!</li>
            <li><em>What Theorem 42 actually asserts &amp; Notes p. 46 boundary:</em> Theorem 42 is a <strong>one-way uniqueness theorem</strong>—it assumes $f(x)$ ALREADY equals a power series on $(c - R, c + R)$ ($R > 0$) and concludes that series must be its Taylor series. Establishing the converse (checking when a $C^\infty$ function equals its Taylor series via the remainder term $r_m(x) \to 0$) is <strong>explicitly beyond the scope of J1SAS</strong> (Notes p. 46). $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Theorem 41 + Theorem 42 turn linear ODEs into algebraic recurrences for $a_n$; meanwhile, remember that real $C^\infty$ smoothness does not control the radius of convergence of a Taylor series (for $\frac{1}{1+x^2}$, hidden complex poles at $x = \pm i$ cap the real radius at $R = 1$!).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (1) 问将定理 41（逐项求导）与定理 42（系数唯一性）联立，把微分方程转化为系数递推关系；第 (2) 问牢记定理 42 是单向唯一性定理，用 $g(x) = \frac{1}{1+x^2}$ 在 $x = 2$ 处直接证伪其逆命题。</p>
      <ol>
        <li><strong>第 1 问 —— 幂级数求解 $f'(x) = 2x f(x),\ f(0) = 1$：</strong>
          <ul>
            <li><em>初值：</em> $a_0 = f(0) = 1$。</li>
            <li><em>逐项求导并对齐次幂（定理 41）：</em> 在 $(-R, R)$ 上，
            $$f'(x) = \sum_{n=1}^{\infty} n a_n x^{n-1} = a_1 + \sum_{k=1}^{\infty} (k + 1)a_{k+1} x^k, \qquad 2x f(x) = \sum_{n=0}^{\infty} 2 a_n x^{n+1} = \sum_{k=1}^{\infty} 2 a_{k-1} x^k.$$</li>
            <li><em>由定理 42 比较同次幂系数：</em> 因在 $(-R, R)\ (R > 0)$ 上恒有 $f'(x) - 2x f(x) = 0$，定理 42 保证差级数的所有系数均为 $0$，得
            $$a_1 = 0, \qquad (k + 1)a_{k+1} = 2 a_{k-1} \implies a_{k+1} = \frac{2}{k + 1} a_{k-1} \quad (\forall k \ge 1).$$</li>
            <li><em>归纳求显式通项：</em>
              <ul>
                <li><strong>奇数项：</strong> 由 $a_1 = 0$ 与 $a_{2m+1} = \frac{2}{2m+1}a_{2m-1}$，归纳得所有奇数项 $a_{2m+1} = 0$（$m \ge 0$）。</li>
                <li><strong>偶数项：</strong> $a_0 = 1$，且 $a_{2m} = \frac{2}{2m}a_{2m-2} = \frac{1}{m}a_{2m-2}$，归纳得 $a_{2m} = \frac{1}{m!}$（$m \ge 0$）。</li>
              </ul>
            </li>
            <li><em>半径与函数识别：</em> 所得级数为 $f(x) = \sum_{m=0}^{\infty} \frac{x^{2m}}{m!}$。令 $u = x^2$ 对照例 49 及 4.6 节第 1 条知其收敛半径为 $R = \infty$，且对一切 $x \in \mathbb{R}$ 有 $f(x) = e^{x^2}$。</li>
          </ul>
        </li>
        <li><strong>第 2 问 —— 驳斥错误说法与重申课程边界：</strong>
          <ul>
            <li><em>明确反例证伪：</em> 在 $|x| < 1$ 上，由 4.6 节第 5 条（令 $u = x^2$）得 $g(x) = \frac{1}{1+x^2} = \sum_{n=0}^{\infty}(-1)^n x^{2n}$。由定理 42 知该级数就是 $g$ 的唯一麦克劳林级数，但其收敛半径仅为 $R = 1$。在 $x = 2$ 处，$g$ 虽在整个 $\mathbb{R}$ 上 $C^\infty$ 且 $g(2) = \frac{1}{5}$，其麦克劳林级数 $\sum_{n=0}^{\infty}(-1)^n 4^n$ 却因通项 $4^n \to \infty$ 而<strong>发散</strong>！故该同学说法错误。</li>
            <li><em>定理 42 的真实方向与 p. 46 界定：</em> 定理 42 是<strong>单向唯一性定理</strong>——它假设 $f(x)$ 在 $(c - R, c + R)$ 上<em>已经</em>等于某个幂级数，从而推出该级数必是泰勒级数；而其逆问题（通过余项 $r_m(x) \to 0$ 判断 $C^\infty$ 函数何时等于其泰勒级数）在讲义 p. 46 明确说明<strong>超出 J1SAS 课程范围</strong>。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 联立定理 41 与定理 42 可将微分方程化为系数递推式；同时须牢记实轴上的 $C^\infty$ 光滑性不能保证泰勒级数处处收敛于原函数（$\frac{1}{1+x^2}$ 的半径被复平面奇点 $x = \pm i$ 锁死在 $R = 1$）。</p>`
    }
  ]
};

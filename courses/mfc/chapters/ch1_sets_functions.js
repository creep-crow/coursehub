/* Course: mfc | ch1_sets_functions.js — Week 1 Lectures L1–L2 (Sections 1.1–1.9) */
CourseHub.data("mfc").ch1 = {
  id: "ch1",
  number: "Chapter 1 · Week 1 (L1–L2)",
  titleEn: "Sets, Functions and the Real Line",
  titleZh: "第 1 章：集合、函数与实数轴",
  subtitleEn: "Set operations & De Morgan's laws, J1MFC number conventions (0 ∈ ℕ), intervals, upper/lower bounds, supremum & completeness of ℝ, absolute value & triangle inequalities, functions, images/preimages, bijections, natural domains, and countability vs. Cantor's theorem.",
  subtitleZh: "集合运算与德摩根定律、本课程数集约定（0 ∈ ℕ）、区间与有界性、上确界与实数完备性、绝对值距离与三角不等式、函数的像与逆像、双射与反函数、初等函数自然定义域，以及可数集与康托尔对角线法。",
  examWeight: "分析学语言地基 · Official Week 1 Seminar 1 全部讨论题来源",
  keyTakeaways: [
    {
      en: "In J1MFC, $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$ includes $0$, while $\\mathbb{Z}_+ = \\{1, 2, 3, \\dots\\}$, so $\\mathbb{Z}_+ \\subsetneq \\mathbb{N} \\subsetneq \\mathbb{Z} \\subsetneq \\mathbb{Q} \\subsetneq \\mathbb{R}$. Also $\\pm\\infty \\notin \\mathbb{R}$, so intervals always use round brackets at $\\pm\\infty$.",
      zh: "本课程严格规定自然数集包含 0：$\\mathbb{N} = \\{0, 1, 2, \\dots\\}$，正整数集记作 $\\mathbb{Z}_+ = \\{1, 2, 3, \\dots\\}$（真包含链 $\\mathbb{Z}_+ \\subsetneq \\mathbb{N} \\subsetneq \\mathbb{Z} \\subsetneq \\mathbb{Q} \\subsetneq \\mathbb{R}$）。且 $\\pm\\infty \\notin \\mathbb{R}$，无穷端点永远使用圆括号。"
    },
    {
      en: "Never swap quantifiers: $A$ is bounded above iff $\\exists M \\in \\mathbb{R}\\ \\forall x \\in A : x \\le M$. Every non-empty subset of $\\mathbb{R}$ bounded above has a supremum $\\sup A \\in \\mathbb{R}$ (Completeness), which is $\\max A$ iff $\\sup A \\in A$.",
      zh: "量词顺序绝不可颠倒：有上界为 $\\exists M \\in \\mathbb{R}\\ \\forall x \\in A : x \\le M$。实数完备性保证非空有上界子集必有上确界 $\\sup A \\in \\mathbb{R}$；当且仅当 $\\sup A \\in A$ 时最大值 $\\max A$ 存在且等于 $\\sup A$。"
    },
    {
      en: "Absolute value measures distance $d(x,y)=|x-y|$: $|x-a| < r \\iff x\\in(a-r,a+r)$. Master both the Triangle Inequality $|x-z| \\le |x-y| + |y-z|$ and Reverse Triangle Inequality $||x|-|y|| \\le |x-y|$.",
      zh: "绝对值刻画实数距离 $d(x,y)=|x-y|$：$|x-a| < r \\iff x\\in(a-r,a+r)$。三角不等式 $|x-z| \\le |x-y| + |y-z|$ 与反向三角不等式 $||x|-|y|| \\le |x-y|$ 是后续一切极限证明的核心放缩工具。"
    },
    {
      en: "A function $f:A\\to B$ consists of domain $A$, codomain $B$, and rule. Preimage $f^{-1}(F)$ is defined for EVERY function (note $f^{-1}(f(E)) \\neq E$ in general), whereas an inverse function $f^{-1}:B\\to A$ exists iff $f$ is bijective.",
      zh: "函数 $f:A\\to B$ 由定义域、陪域与对应法则共同决定（代数约分绝不扩大原定义域！）。集合逆像 $f^{-1}(F)$ 对任意函数均有定义（一般 $f^{-1}(f(E)) \\neq E$），而反函数 $f^{-1}:B\\to A$ 存在当且仅当 $f$ 为双射。"
    }
  ],
  sections: [
    {
      id: "1.1",
      titleEn: "1.1–1.2 Sets, Set Operations, De Morgan's Laws, Number Systems & Intervals (L1)",
      titleZh: "1.1–1.2 集合运算、德摩根定律、标准数集与实数区间 (L1)",
      intuition: {
        en: String.raw`<p><strong>Why Analysis Starts with Sets:</strong> Every statement in calculus ("for all $x$ in the domain", "within distance $\delta$ of $a$") is a statement about membership in a set. Two foundational distinctions prevent 90% of early proof errors:</p>
        <ul>
          <li><strong>Element ($\in$) vs. Subset ($\subseteq$):</strong> $2 \in \{1,2,3\}$ names a single member, whereas $\{2\} \subseteq \{1,2,3\}$ says every member of $\{2\}$ is in $\{1,2,3\}$. Note $A \subseteq A$ is always true, whereas $A \subsetneq A$ is always false!</li>
          <li><strong>J1MFC's $0 \in \mathbb{N}$ Rule:</strong> Unlike J1AC (where $\mathbb{N}$ starts at $1$), J1MFC defines $\mathbb{N} = \{0, 1, 2, \dots\}$ and writes $\mathbb{Z}_+ = \{1, 2, 3, \dots\}$ for positive integers. Always check whether a sequence or bijection starts at $n = 0$ or $n = 1$!</li>
        </ul>`,
        zh: String.raw`<p><strong>为什么微积分要从集合讲起？</strong> 微积分中的定义域、去心邻域 $(a-\delta, a)\cup(a, a+\delta)$ 与误差带 $(L-\varepsilon, L+\varepsilon)$ 本质上都是实数子集。先立住两条铁律即可避开 90% 的初学失误：</p>
        <ul>
          <li><strong>属于（$\in$）vs 包含于（$\subseteq$）：</strong> $2 \in \{1,2,3\}$ 是元素对集合，而 $\{2\} \subseteq \{1,2,3\}$ 是子集对集合。课堂板书特别强调：任意集合满足自反包含 $A \subseteq A$，但绝不满足真包含 $A \subsetneq A$！证明 $A = B$ 的标准格式是<strong>双向包含</strong>（$A \subseteq B$ 且 $B \subseteq A$）。</li>
          <li><strong>J1MFC 专属自然数约定（$0 \in \mathbb{N}$）：</strong> 与 J1AC 不同，本课程规定 $\mathbb{N} = \{0, 1, 2, \dots\}$ 包含 $0$，而正整数集写作 $\mathbb{Z}_+ = \{1, 2, 3, \dots\}$。后续数列 $(a_n)_{n\in\mathbb{N}}$ 与可数集双射 $\mathbb{N} \to A$ 默认都从下标 $0$ 起算！</li>
        </ul>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 1.1–1.2, Proposition 1.4 & Definition 1.5 (Subsets, Operations, De Morgan & Products)",
          labelZh: "定义 1.1–1.2、命题 1.4 与定义 1.5（子集、交并差补、德摩根定律与笛卡尔积）",
          contentEn: String.raw`<p><strong>Subsets &amp; Equality (Def. 1.1):</strong> $A \subseteq B$ means $\forall x\ (x \in A \implies x \in B)$. Proper subset $A \subsetneq B$ means $A \subseteq B$ and $A \neq B$. Set equality $A = B$ holds iff $A \subseteq B$ and $B \subseteq A$.</p>
          <p><strong>Set Operations (Def. 1.2):</strong> Given sets $A, B$ and ambient set $X$ with $A, B \subseteq X$:</p>
          <ul>
            <li><strong>Union:</strong> $A \cup B = \{x : x \in A \text{ or } x \in B\}$ (inclusive "or").</li>
            <li><strong>Intersection:</strong> $A \cap B = \{x : x \in A \text{ and } x \in B\}$. Sets $A, B$ are <strong>disjoint</strong> if $A \cap B = \varnothing$.</li>
            <li><strong>Difference &amp; Complement:</strong> $A \setminus B = \{x \in A : x \notin B\}$, and the complement of $A$ in $X$ is $A^c := X \setminus A = \{x \in X : x \notin A\}$.</li>
          </ul>
          <p><strong>De Morgan's Laws (Proposition 1.4):</strong> For subsets $A, B \subseteq X$,
          $$X \setminus (A \cup B) = (X \setminus A) \cap (X \setminus B), \qquad X \setminus (A \cap B) = (X \setminus A) \cup (X \setminus B).$$</p>
          <p><strong>Cartesian Product (Def. 1.5):</strong> $A \times B = \{(a,b) : a \in A,\ b \in B\}$, where ordered pairs satisfy $(a,b) = (c,d) \iff a = c \text{ and } b = d$. In particular, $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$.</p>`,
          contentZh: String.raw`<p><strong>子集与相等（定义 1.1）：</strong> $A \subseteq B \iff \forall x\ (x \in A \implies x \in B)$；真子集 $A \subsetneq B \iff (A \subseteq B \text{ 且 } A \neq B)$。集合相等 $A = B \iff (A \subseteq B \text{ 且 } B \subseteq A)$。</p>
          <p><strong>集合基本运算（定义 1.2）：</strong> 设 $A, B$ 为背景全集 $X$ 的子集：</p>
          <ul>
            <li><strong>并集：</strong> $A \cup B = \{x : x \in A \text{ 或 } x \in B\}$（数学中的“或”允许同时属于两者）。</li>
            <li><strong>交集：</strong> $A \cap B = \{x : x \in A \text{ 且 } x \in B\}$。若 $A \cap B = \varnothing$，称 $A$ 与 $B$ <strong>不相交（disjoint）</strong>。</li>
            <li><strong>差集与补集：</strong> $A \setminus B = \{x \in A : x \notin B\}$；$A$ 在 $X$ 中的补集为 $A^c := X \setminus A = \{x \in X : x \notin A\}$。</li>
          </ul>
          <p><strong>德摩根定律（命题 1.4）：</strong> 对任意 $A, B \subseteq X$，
          $$X \setminus (A \cup B) = (X \setminus A) \cap (X \setminus B), \qquad X \setminus (A \cap B) = (X \setminus A) \cup (X \setminus B).$$</p>
          <p><strong>笛卡尔积（定义 1.5）：</strong> $A \times B = \{(a,b) : a \in A,\ b \in B\}$。注意有序对 $(1,2) \neq (2,1)$，而无序集合 $\{1,2\} = \{2,1\}$；特别地 $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$。</p>`,
          noteEn: String.raw`<strong>Example 1.3 Check:</strong> For $A = \{1,2,3\}$ and $B = \{2,4\}$, we have $A \cup B = \{1,2,3,4\}$, $A \cap B = \{2\}$, $A \setminus B = \{1,3\}$, and $B \setminus A = \{4\} \neq A \setminus B$.`,
          noteZh: String.raw`<strong>讲义例 1.3 速查：</strong> 设 $A = \{1,2,3\},\ B = \{2,4\}$，则 $A \cup B = \{1,2,3,4\}$，$A \cap B = \{2\}$，$A \setminus B = \{1,3\}$，而 $B \setminus A = \{4\}$（差集不满足交换律）。`,
          proofEn: String.raw`<p><strong>Proof of Proposition 1.4 (First De Morgan Law, Double-Inclusion Template):</strong></p>
          <ol>
            <li><strong>Step 1 (Forward inclusion $\subseteq$ — by Definitions 1.1–1.2):</strong> Let $x \in X \setminus (A \cup B)$. By Definition 1.2 (set difference), $x \in X$ and $x \notin A \cup B$. By Definition 1.2 (union), $x \notin A$ and $x \notin B$ (since $x \in A$ or $x \in B$ would force $x \in A \cup B$). Thus $x \in X \setminus A$ and $x \in X \setminus B$, so $x \in (X \setminus A) \cap (X \setminus B)$.</li>
            <li><strong>Step 2 (Reverse inclusion $\supseteq$ — by Definitions 1.1–1.2):</strong> Let $x \in (X \setminus A) \cap (X \setminus B)$. By Definition 1.2 (intersection and difference), $x \in X$, $x \notin A$, and $x \notin B$. Hence $x$ belongs to neither $A$ nor $B$, so $x \notin A \cup B$, giving $x \in X \setminus (A \cup B)$. By double inclusion (Definition 1.1), $X \setminus (A \cup B) = (X \setminus A) \cap (X \setminus B)$. $\square$</li>
          </ol>
          <p><em>(The second law is Exercise 1.6(2), proved in full under the Lecture Exercises tab.)</em></p>`,
          proofZh: String.raw`<p><strong>命题 1.4 第一式证明（讲义标准双向包含模板）：</strong></p>
          <ol>
            <li><strong>第一步（正向包含 $\subseteq$ —— 依据定义 1.1–1.2）：</strong> 任取 $x \in X \setminus (A \cup B)$，由差集定义 1.2 知 $x \in X$ 且 $x \notin A \cup B$。由并集定义 1.2 知 $x \notin A$ 且 $x \notin B$（否则 $x$ 必属于 $A \cup B$），因此 $x \in X \setminus A$ 且 $x \in X \setminus B$，即 $x \in (X \setminus A) \cap (X \setminus B)$。</li>
            <li><strong>第二步（反向包含 $\supseteq$ —— 依据定义 1.1–1.2）：</strong> 任取 $x \in (X \setminus A) \cap (X \setminus B)$，由交集与差集定义 1.2 知 $x \in X$ 且 $x \notin A$、$x \notin B$，故 $x$ 不可能属于 $A \cup B$，从而 $x \in X \setminus (A \cup B)$。由集合相等的双向包含定义 1.1 知两集合相等。 $\square$</li>
          </ol>
          <p><em>（第二式的完整证明即为讲义习题 1.6(2)，详见本章“讲义习题”标签页。）</em></p>`
        },
        {
          type: "definition",
          labelEn: "Section 1.2 & Examples 1.7–1.8 (Number Hierarchy & Real Intervals)",
          labelZh: "1.2 节与例 1.7–1.8（标准数集真包含链与实数区间运算）",
          contentEn: String.raw`<p><strong>Standard Number Systems in J1MFC:</strong></p>
          $$\mathbb{Z}_+ = \{1,2,3,\dots\} \subsetneq \mathbb{N} = \{0,1,2,\dots\} \subsetneq \mathbb{Z} \subsetneq \mathbb{Q} = \left\{\frac{p}{q} : p, q \in \mathbb{Z},\ q \neq 0\right\} \subsetneq \mathbb{R}.$$
          <p><strong>Finite &amp; Infinite Intervals ($a \le b$ in $\mathbb{R}$):</strong></p>
          <ul>
            <li>Bounded: $(a,b) = \{x : a < x < b\}$, $[a,b] = \{x : a \le x \le b\}$, $[a,b) = \{x : a \le x < b\}$, $(a,b] = \{x : a < x \le b\}$ (note $(a,a) = \varnothing$ whereas $[a,a] = \{a\}$).</li>
            <li>Unbounded: $(a,\infty) = \{x : x > a\}$, $[a,\infty) = \{x : x \ge a\}$, $(-\infty,b) = \{x : x < b\}$, $(-\infty,b] = \{x : x \le b\}$, $(-\infty,\infty) = \mathbb{R}$.</li>
          </ul>
          <p><strong>Translating &amp; Combining Intervals (Examples 1.7–1.8, Notes p. 4 / PDF p. 10):</strong> In <strong>Example 1.7</strong>, $\{x \in \mathbb{R} : -2 < x \le 3\} = (-2, 3]$ (strict $<$ excludes $-2$; non-strict $\le$ includes $3$). In <strong>Example 1.8</strong>, $(1, 4] \cap [3, 6) = [3, 4]$ (test endpoints $3$ and $4$ in <em>both</em> sets!) and $(1, 4] \cup [3, 6) = (1, 6)$.</p>`,
          contentZh: String.raw`<p><strong>J1MFC 标准数集真包含链：</strong></p>
          $$\mathbb{Z}_+ = \{1,2,3,\dots\} \subsetneq \mathbb{N} = \{0,1,2,\dots\} \subsetneq \mathbb{Z} \subsetneq \mathbb{Q} = \left\{\frac{p}{q} : p, q \in \mathbb{Z},\ q \neq 0\right\} \subsetneq \mathbb{R}.$$
          <p><strong>有限与无穷区间（$a \le b$）：</strong></p>
          <ul>
            <li>有界区间：开区间 $(a,b)$、闭区间 $[a,b]$、半开半闭区间 $[a,b)$ 与 $(a,b]$（当 $a=b$ 时，$(a,a)=\varnothing$，而 $[a,a]=\{a\}$）。</li>
            <li>无穷区间：$(a,\infty)$、$[a,\infty)$、$(-\infty,b)$、$(-\infty,b]$ 与 $(-\infty,\infty)=\mathbb{R}$。</li>
          </ul>
          <p><strong>不等式转区间与区间交并实例（例 1.7–1.8，讲义 p. 4 / PDF p. 10）：</strong> <strong>例 1.7</strong> 中 $\{x \in \mathbb{R} : -2 < x \le 3\} = (-2, 3]$（严格小于排除左端点 $-2$，小于等于包含右端点 $3$）；<strong>例 1.8</strong> 中 $(1, 4] \cap [3, 6) = [3, 4]$，$(1, 4] \cup [3, 6) = (1, 6)$。画数轴后务必逐个单独检验临界端点（如 $3$ 和 $4$）是否属于结果集合！</p>`,
          noteEn: String.raw`<strong>Classroom Slide Highlight ($\infty \notin \mathbb{R}$):</strong> On L1 Slides 2 &amp; 5, the lecture slides repeatedly emphasize $\infty \notin \mathbb{R}$: $\pm\infty$ are directional symbols, never real numbers, so $[2, \infty]$ or $[-\infty, 2]$ is <strong>syntactically invalid</strong>!`,
          noteZh: String.raw`<strong>课堂板书重点警告（$\infty \notin \mathbb{R}$）：</strong> 在 L1 第 2、5 页课件上，课堂板书反复手写强调 $\infty \notin \mathbb{R}$——正负无穷只是无界方向记号而非实数，任何写成 $[2, \infty]$ 的方括号均属<strong>严重语法错误</strong>！`
        }
      ]
    },
    {
      id: "1.3",
      titleEn: "1.3–1.5 Bounds, Supremum/Infimum, Completeness & Distance on ℝ (L1)",
      titleZh: "1.3–1.5 上下界、确界与最值、实数完备性及绝对值三角不等式 (L1)",
      intuition: {
        en: String.raw`<p><strong>Supremum vs. Maximum (The Doorframe Analogy):</strong> For the open interval $A = (0, 1)$, numbers in $A$ get arbitrarily close to $1$ ($0.9, 0.99, 0.999\dots$), so $1$ is the tightest ceiling (the <em>least upper bound</em> $\sup A = 1$). Why is there no $\max A$? Because $1 \notin (0,1)$, and for any candidate $M \in (0,1)$, the midpoint $\frac{M+1}{2}$ still lies in $(0,1)$ and beats $M$! Thus:</p>
        <ul>
          <li>$\sup A$ is the <strong>tightest ceiling</strong> (may sit inside $A$ or right on the boundary outside $A$).</li>
          <li>$\max A$ exists <strong>if and only if</strong> $\sup A$ actually belongs to $A$ ($\sup A \in A$).</li>
        </ul>`,
        zh: String.raw`<p><strong>上确界 $\sup A$ 与最大值 $\max A$ 的本质区别（“紧贴天花板”直觉）：</strong> 考察开区间 $A = (0, 1)$。集合里的数可以无限逼近 $1$，所以最紧的“最低天花板”就是上确界 $\sup A = 1$。但 $A$ 有最大值吗？没有！因为 $1 \notin (0,1)$，而只要你挑出任何一个集合内部候选者 $M \in (0,1)$，取它和 $1$ 的中点 $\frac{M+1}{2} \in (0,1)$ 就立刻比 $M$ 更大！一句话总结：</p>
        <ul>
          <li><strong>上确界 $\sup A$</strong> 是所有上界中最小的那一个（可以在 $A$ 内，也可以恰好卡在 $A$ 的边界外）；</li>
          <li><strong>最大值 $\max A$</strong> 存在 $\iff \sup A \in A$（天花板本身被集合取到！）。</li>
        </ul>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 1.9–1.11 & Examples 1.12–1.14 (Bounds, Max/Min, Sup/Inf & Completeness)",
          labelZh: "定义 1.9–1.11 与例 1.12–1.14（上下界、最值、上下确界与实数最小上界公理）",
          contentEn: String.raw`<p>Let $A \subseteq \mathbb{R}$ be non-empty.</p>
          <ul>
            <li><strong>Upper / Lower Bounds (Def. 1.9):</strong> $M \in \mathbb{R}$ is an <em>upper bound</em> of $A$ if $\forall x \in A,\ x \le M$. $A$ is <strong>bounded above</strong> if $\exists M \in \mathbb{R}\ \forall x \in A : x \le M$. Similarly, $m \in \mathbb{R}$ is a <em>lower bound</em> if $\forall x \in A,\ m \le x$, and $A$ is <strong>bounded</strong> if it is bounded both above and below.</li>
            <li><strong>Maximum &amp; Minimum (Def. 1.10):</strong> $M_* \in A$ is the <strong>maximum</strong> ($\max A$) if $\forall x \in A,\ x \le M_*$; $m_* \in A$ is the <strong>minimum</strong> ($\min A$) if $\forall x \in A,\ m_* \le x$. (Unique whenever it exists.)</li>
            <li><strong>Supremum &amp; Infimum (Def. 1.11):</strong> $s = \sup A$ (least upper bound) satisfies: (i) $\forall x \in A,\ x \le s$; and (ii) if $M$ is any upper bound of $A$, then $s \le M$ (equivalently, $\forall \varepsilon > 0\ \exists x \in A : x > s - \varepsilon$). Analogously, $i = \inf A$ is the greatest lower bound.</li>
            <li><strong>Least Upper Bound Property (Completeness of $\mathbb{R}$):</strong> Every non-empty subset $A \subseteq \mathbb{R}$ that is bounded above has a unique supremum $\sup A \in \mathbb{R}$ (and if bounded below, a unique $\inf A \in \mathbb{R}$). Also, by the <strong>Archimedean Property</strong>, $\mathbb{N}$ is not bounded above in $\mathbb{R}$ ($\forall y \in \mathbb{R}\ \exists n \in \mathbb{Z}_+ : n > y$).</li>
          </ul>`,
          contentZh: String.raw`<p>设 $A \subseteq \mathbb{R}$ 为非空实数集：</p>
          <ul>
            <li><strong>上下界与有界集（定义 1.9）：</strong> 若 $\forall x \in A,\ x \le M$，称 $M \in \mathbb{R}$ 为 $A$ 的一个<strong>上界</strong>；若 $\exists M \in \mathbb{R}\ \forall x \in A : x \le M$，称 $A$ <strong>有上界（bounded above）</strong>。同理定义下界与<strong>有下界</strong>；既有上界又有下界称为<strong>有界集（bounded）</strong>。</li>
            <li><strong>最大值与最小值（定义 1.10）：</strong> 若 $M_* \in A$ 且为 $A$ 的上界，则称 $M_* = \max A$（若存在必唯一，因若 $M_1, M_2$ 均为最大值则 $M_1 \le M_2$ 且 $M_2 \le M_1$）。同理定义 $\min A \in A$。</li>
            <li><strong>上确界与下确界（定义 1.11）：</strong> $s = \sup A$（最小上界）由两条性质唯一刻画：① $\forall x \in A,\ x \le s$（$s$ 是上界）；② 对 $A$ 的任意上界 $M$ 均有 $s \le M$（等价于“任何比 $s$ 小的数都不是上界”：$\forall u < s\ \exists x \in A : x > u$）。同理定义最大下界 $i = \inf A$。</li>
            <li><strong>实数完备性（最小上界性质）与阿基米德性质：</strong> $\mathbb{R}$ 中任何非空有上界子集必存在实上确界 $\sup A \in \mathbb{R}$（有理数集 $\mathbb{Q}$ 不具备此性质，如 $\{q \in \mathbb{Q} : q^2 < 2\}$ 在 $\mathbb{Q}$ 中无上确界！）。同时 $\mathbb{N}$ 在 $\mathbb{R}$ 中无上界，对任意实数 $y$ 均存在 $n \in \mathbb{Z}_+$ 使 $n > y$（<strong>阿基米德性质</strong>）。</li>
          </ul>`,
          noteEn: String.raw`<strong>Classroom Board Traps (L1 Slides 6, 7 &amp; 12):</strong> (1) Never swap $\exists M\ \forall x$ into $\forall x\ \exists M$ (boxed and crossed out on Slide 6!). (2) On $A = (0, 1]$, $\sup A = \max A = 1 \in A$, while $\inf A = 0 \notin A$ so $\min A$ does not exist. (3) In Example 1.14, $E = \{x \in \mathbb{R} : x^2 < 4\} = (-2, 2)$ has $\inf E = -2$, $\sup E = 2$, and neither min nor max.`,
          noteZh: String.raw`<strong>课堂板书高频陷阱（L1 第 6、7、12 页）：</strong> ① 课堂板书将错误写法 $\forall x \in A\ \exists M \in \mathbb{R},\ x \le M$ 专门框出并打叉——必须先存在固定的 $M$ 再对一切 $x$ 成立！② 半开区间 $A = (0, 1]$ 完美对比两者：$\sup A = \max A = 1 \in A$，而 $\inf A = 0 \notin A$ 故无最小值。③ 例 1.14 中 $E = \{x \in \mathbb{R} : x^2 < 4\} = (-2, 2)$，故 $\inf E = -2,\ \sup E = 2$，无最大值与最小值。`,
          proofEn: String.raw`<p><strong>Worked Proof — Example 1.13 ($C = \{1 - 1/n : n \in \mathbb{Z}_+\}$ has $\sup C = 1$, no max, $\min C = 0$):</strong></p>
          <ol>
            <li><strong>$1$ is an upper bound:</strong> For every $n \in \mathbb{Z}_+$, $1/n > 0$, so $1 - 1/n < 1$. This also shows $1 \notin C$, hence once $\sup C = 1$ is proved, $\max C$ cannot exist.</li>
            <li><strong>No $u < 1$ is an upper bound:</strong> Let $u < 1$, so $1 - u > 0$. By the Archimedean property, choose $n \in \mathbb{Z}_+$ with $n > \frac{1}{1 - u}$. Since $n > 0$ and $1 - u > 0$, rearranging gives $\frac{1}{n} < 1 - u$, i.e. $1 - \frac{1}{n} > u$. Thus $C$ contains an element exceeding $u$, so $u$ is not an upper bound. Therefore $\sup C = 1$.</li>
            <li><strong>Minimum:</strong> For $n = 1$, $1 - 1/1 = 0 \in C$, and for all $n \ge 1$, $1 - 1/n \ge 0$, so $\min C = \inf C = 0$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>经典确界证明模板 —— 讲义例 1.13（证 $C = \{1 - 1/n : n \in \mathbb{Z}_+\}$ 的 $\sup C = 1$、无最大值、$\min C = 0$）：</strong></p>
          <ol>
            <li><strong>先证 $1$ 是上界：</strong> 对任意 $n \in \mathbb{Z}_+$，有 $1/n > 0 \implies 1 - 1/n < 1$。同时可见 $1 \notin C$（因此一旦证得 $\sup C = 1$，立知 $\max C$ 不存在）。</li>
            <li><strong>再证任何 $u < 1$ 都不是上界：</strong> 任取 $u < 1$，则 $1 - u > 0$。由阿基米德性质，存在正整数 $n \in \mathbb{Z}_+$ 使得 $n > \frac{1}{1 - u}$。因 $n > 0$ 且 $1 - u > 0$，变形得 $\frac{1}{n} < 1 - u$，即 $1 - \frac{1}{n} > u$。这说明 $C$ 中存在元素严格大于 $u$，故 $u$ 不是上界。综上 $\sup C = 1$。</li>
            <li><strong>求最小值：</strong> 取 $n = 1$ 得 $0 \in C$，且对一切 $n \ge 1$ 有 $1 - 1/n \ge 0$，故 $\min C = \inf C = 0$。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Section 1.5, Proposition 1.17 & Corollaries 1.18–1.19 (Absolute Value & Triangle Inequalities)",
          labelZh: "1.5 节、命题 1.17 与推论 1.18–1.19（绝对值距离、三角不等式与反向三角不等式）",
          contentEn: String.raw`<p>For $x \in \mathbb{R}$, $|x| = x$ if $x \ge 0$ and $|x| = -x$ if $x < 0$. Distance on $\mathbb{R}$ is $d(x,y) = |x - y|$, and for $r > 0$:</p>
          $$|x - a| < r \iff -r < x - a < r \iff x \in (a - r,\ a + r) \qquad (\text{closed } [a-r, a+r] \text{ for } \le r).$$
          <ul>
            <li><strong>Basic Bounds:</strong> $|x| \ge 0$ ($|x|=0 \iff x=0$), $|-x|=|x|$, $|xy|=|x||y|$, and $-|x| \le x \le |x|$.</li>
            <li><strong>Triangle Inequality (Prop. 1.17 &amp; Remark 1.20):</strong> $\forall x, y \in \mathbb{R},\ |x + y| \le |x| + |y|$ (note $|1 + (-1)| = 0 < 2 = |1| + |-1|$: it is an inequality, not usually an equality!).</li>
            <li><strong>Distance Form (Cor. 1.18):</strong> $\forall x, y, z \in \mathbb{R},\ |x - z| \le |x - y| + |y - z|$ (insert intermediate pivot $y$!).</li>
            <li><strong>Reverse Triangle Inequality (Cor. 1.19):</strong> $\forall x, y \in \mathbb{R},\ \big||x| - |y|\big| \le |x - y|$.</li>
          </ul>`,
          contentZh: String.raw`<p>实数绝对值定义为 $|x| = x\ (x\ge 0),\ -x\ (x<0)$，实轴上两点距离为 $d(x,y) = |x - y|$。对 $r > 0$：</p>
          $$|x - a| < r \iff -r < x - a < r \iff x \in (a - r,\ a + r) \qquad (\text{若为 } \le r \text{ 则对应闭区间 } [a-r, a+r]).$$
          <ul>
            <li><strong>基本性质：</strong> $|x| \ge 0$（$|x|=0 \iff x=0$），$|-x|=|x|$，$|xy| = |x||y|$，以及极常用的双侧夹逼 $-|x| \le x \le |x|$。</li>
            <li><strong>三角不等式（命题 1.17 与注记 1.20）：</strong> $\forall x, y \in \mathbb{R},\ |x + y| \le |x| + |y|$（注记 1.20：$|1 + (-1)| = 0 < 2 = |1| + |-1|$，不等号通常严格成立，切勿当成等式！）。</li>
            <li><strong>距离插项形式（推论 1.18）：</strong> $\forall x, y, z \in \mathbb{R},\ |x - z| \le |x - y| + |y - z|$（核心技巧：无中生有插入中间桥梁 $y$，写成 $(x-y)+(y-z)$！）。</li>
            <li><strong>反向三角不等式（推论 1.19）：</strong> $\forall x, y \in \mathbb{R},\ \big||x| - |y|\big| \le |x - y|$（常用于从 $|b_n - b|$ 给 $|b_n|$ 找正下界！）。</li>
          </ul>`,
          noteEn: String.raw`<strong>Examples 1.15–1.16 &amp; Slide 11 Estimator Motivation:</strong> $|x - 2| < 3 \iff x \in (-1, 5)$; $|2x + 1| \le 5 \iff -5 \le 2x + 1 \le 5 \iff x \in [-3, 2]$. On Slide 11, the lecture notes motivate Cor. 1.18 via approximation: if $|f - \hat{f}| \to 0$ and $|\hat{f} - f^*| \to 0$, then $|f - f^*| \le |f - \hat{f}| + |\hat{f} - f^*| \to 0$.`,
          noteZh: String.raw`<strong>讲义例 1.15–1.16 与课堂近似动机（Slide 11）：</strong> $|x-2|<3 \iff (-1,5)$；$|2x+1|\le 5 \iff -6 \le 2x \le 4 \iff [-3,2]$。课堂板书用统计/数值逼近解释推论 1.18：若估计量满足 $|f - \hat{f}| \to 0$ 且 $|\hat{f} - f^*| \to 0$，插入 $\hat{f}$ 立得 $|f - f^*| \le |f - \hat{f}| + |\hat{f} - f^*| \to 0$。`,
          proofEn: String.raw`<p><strong>Proof of Proposition 1.17 &amp; Corollaries 1.18–1.19:</strong></p>
          <ol>
            <li><strong>Prop. 1.17:</strong> Add $-|x| \le x \le |x|$ and $-|y| \le y \le |y|$ to get $-(|x|+|y|) \le x + y \le |x| + |y|$. Since $|u| \le R \iff -R \le u \le R$ for $R = |x|+|y| \ge 0$, we obtain $|x+y| \le |x| + |y|$.</li>
            <li><strong>Cor. 1.18:</strong> Write $x - z = (x - y) + (y - z)$ and apply Prop. 1.17.</li>
            <li><strong>Cor. 1.19:</strong> Write $x = (x - y) + y$, so $|x| \le |x - y| + |y| \implies |x| - |y| \le |x - y|$. Swapping $x$ and $y$ gives $|y| - |x| \le |y - x| = |x - y|$, i.e. $-|x - y| \le |x| - |y| \le |x - y|$, hence $\big||x| - |y|\big| \le |x - y|$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 1.17 及推论 1.18–1.19 完整证明：</strong></p>
          <ol>
            <li><strong>命题 1.17：</strong> 将 $-|x| \le x \le |x|$ 与 $-|y| \le y \le |y|$ 同向相加，得 $-(|x|+|y|) \le x + y \le |x| + |y|$。因 $|x|+|y| \ge 0$，等价于 $|x+y| \le |x| + |y|$。</li>
            <li><strong>推论 1.18：</strong> 恒等变形 $x - z = (x - y) + (y - z)$，直接套用命题 1.17 即得。</li>
            <li><strong>推论 1.19：</strong> 改写 $x = (x - y) + y$，由三角不等式得 $|x| \le |x - y| + |y|$，移项得 $|x| - |y| \le |x - y|$。互换 $x, y$ 位置同理得 $|y| - |x| \le |y - x| = |x - y|$，即 $-|x - y| \le |x| - |y| \le |x - y|$，故 $\big||x| - |y|\big| \le |x - y|$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "1.6",
      titleEn: "1.6–1.7 Functions, Images/Preimages, Composition, Bijections & Monotonicity (L2)",
      titleZh: "1.6–1.7 函数三要素、像与逆像、复合函数、双射反函数与单调性 (L2)",
      intuition: {
        en: String.raw`<p><strong>A Function Is More Than a Formula (L2 Slide 13 &amp; 17):</strong> Changing either the domain $A$ or the codomain $B$ changes the function! For the exact same rule $x \mapsto x^2$:</p>
        <ul>
          <li>$\mathbb{R} \to \mathbb{R}$: neither injective ($f(-1)=f(1)$) nor surjective ($-1$ is never hit);</li>
          <li>$\mathbb{R} \to [0,\infty)$: surjective, still not injective;</li>
          <li>$[0,\infty) \to [0,\infty)$: <strong>bijective</strong>, with inverse $y \mapsto \sqrt{y}$!</li>
        </ul>
        <p><strong>Preimage Trap (Slide 15):</strong> $f^{-1}(F) = \{x \in A : f(x) \in F\}$ is a set lookup that works even when $f$ has <em>no</em> inverse function! For $f(x)=x^2$ on $\mathbb{R}$, $f([-2,1]) = [0,4]$, so $f^{-1}(f([-2,1])) = f^{-1}([0,4]) = [-2, 2] \neq [-2, 1]$.</p>`,
        zh: String.raw`<p><strong>函数绝不只是解析式（L2 第 13、17 页课件核心思想）：</strong> 定义域 $A$、陪域 $B$ 与对应法则缺一不可！同样是法则 $x \mapsto x^2$：</p>
        <ul>
          <li>$\mathbb{R} \to \mathbb{R}$：既非单射（$(-1)^2=1^2$）也非满射（取不到负数）；</li>
          <li>$\mathbb{R} \to [0,\infty)$：压小陪域后变为满射，但仍非单射；</li>
          <li>$[0,\infty) \to [0,\infty)$：同时收缩定义域与陪域后成为<strong>双射</strong>，拥有唯一反函数 $f^{-1}(y) = \sqrt{y}$！</li>
        </ul>
        <p><strong>逆像头号陷阱（Slide 15 板书）：</strong> 集合逆像 $f^{-1}(F) = \{x \in A : f(x) \in F\}$ 对<strong>不可逆函数同样有定义</strong>！对 $\mathbb{R}$ 上的 $f(x)=x^2$，$f([-2,1]) = [0,4]$（别只代端点算成 $[1,4]$，因为 $0 \in [-2,1]$ 使 $f(0)=0$！），进而 $f^{-1}(f([-2,1])) = f^{-1}([0,4]) = [-2, 2] \neq [-2, 1]$。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 1.22–1.26 & Examples 1.24, 1.27 (Functions, Image, Preimage & Composition)",
          labelZh: "定义 1.22–1.26 与例 1.24、1.27（函数、像集、逆像集与复合函数定义域）",
          contentEn: String.raw`<p><strong>Function (Def. 1.22):</strong> $f : A \to B$ assigns to each $x \in A$ (the <strong>domain</strong>) a unique element $f(x) \in B$ (the <strong>codomain</strong>).</p>
          <p><strong>Image &amp; Preimage (Def. 1.23 &amp; Example 1.24):</strong> For $E \subseteq A$ and $F \subseteq B$:</p>
          $$f(E) := \{f(x) : x \in E\} \subseteq B \quad (\text{range is } f(A)), \qquad f^{-1}(F) := \{x \in A : f(x) \in F\} \subseteq A.$$
          <p>In <strong>Example 1.24</strong> (Notes p. 9 / PDF p. 15), for $f : \mathbb{R} \to \mathbb{R}$ with $f(x) = x^2$, the image of $E = [-2, 1]$ is $f([-2, 1]) = [0, 4]$ (attaining $0$ at $x = 0$ and $4$ at $x = -2$), whereas the preimage of $F = [0, 4]$ is $f^{-1}([0, 4]) = \{x \in \mathbb{R} : 0 \le x^2 \le 4\} = [-2, 2]$.</p>
          <p><strong>Composition (Def. 1.26):</strong> For $f : A \to B$ and $g : B \to C$, $(g \circ f) : A \to C$ is defined by $(g \circ f)(x) = g(f(x))$.</p>
          <p><strong>Domain of a Composite Formula (Example 1.27):</strong> If $f(u) = \sqrt{u}$ (domain $[0,\infty)$) and $g(x) = x - 1$ (domain $\mathbb{R}$), then $(f \circ g)(x) = \sqrt{x - 1}$ is defined iff $g(x) \in \operatorname{dom}(f)$, i.e. $x - 1 \ge 0 \iff x \in [1, \infty)$ (whereas $(g \circ f)(x) = \sqrt{x} - 1$ has domain $[0, \infty)$).</p>`,
          contentZh: String.raw`<p><strong>函数（定义 1.22）：</strong> $f : A \to B$ 为定义域 $A$ 中每个元素 $x$ 指派陪域 $B$ 中<strong>唯一</strong>确定的元素 $f(x)$（课堂板书：若一个输入分裂出两个箭头，只能叫一般关系/mapping，绝不是函数）。</p>
          <p><strong>像集与逆像集（定义 1.23 与例 1.24）：</strong> 设 $E \subseteq A,\ F \subseteq B$：</p>
          $$f(E) := \{f(x) : x \in E\} \subseteq B \quad (\text{全像集 } f(A) \text{ 即值域}), \qquad f^{-1}(F) := \{x \in A : f(x) \in F\} \subseteq A.$$
          <p>在<strong>例 1.24</strong>（讲义 p. 9 / PDF p. 15）中，对 $f : \mathbb{R} \to \mathbb{R},\ f(x) = x^2$，$E = [-2, 1]$ 的像集为 $f([-2, 1]) = [0, 4]$（在内部 $x = 0$ 取最小平方值 $0$，在 $x = -2$ 取最大平方值 $4$），而 $F = [0, 4]$ 的逆像集为 $f^{-1}([0, 4]) = \{x \in \mathbb{R} : 0 \le x^2 \le 4\} = [-2, 2]$。</p>
          <p><strong>复合函数（定义 1.26）：</strong> 对 $f : A \to B$ 与 $g : B \to C$，定义 $(g \circ f)(x) = g(f(x))$（先算内层 $f$，再算外层 $g$！）。</p>
          <p><strong>复合表达式的定义域检查（例 1.27）：</strong> 设 $f(u) = \sqrt{u}$（定义域 $[0,\infty)$），$g(x) = x - 1$，则 $(f \circ g)(x) = \sqrt{x - 1}$ 有意义当且仅当内层输出落入外层定义域 $g(x) \ge 0 \iff x \in [1, \infty)$；反过来 $(g \circ f)(x) = \sqrt{x} - 1$ 的定义域则是 $[0, \infty)$。</p>`
        },
        {
          type: "theorem",
          labelEn: "Definitions 1.29–1.33 & Proposition 1.32 (Injectivity, Surjectivity, Inverse Criterion & Monotonicity)",
          labelZh: "定义 1.29–1.33 与命题 1.32（单满双射、反函数充要条件与严格单调必单射）",
          contentEn: String.raw`<p>Let $f : A \to B$.</p>
          <ul>
            <li><strong>Injective / Injection (One-to-One):</strong> $\forall x_1, x_2 \in A,\ (f(x_1) = f(x_2) \implies x_1 = x_2)$.</li>
            <li><strong>Surjective / Surjection (Onto):</strong> $\forall y \in B,\ \exists x \in A \text{ such that } f(x) = y$ (i.e. $f(A) = B$).</li>
            <li><strong>Bijective / Bijection:</strong> Both injective and surjective.</li>
            <li><strong>Proposition 1.32 (Inverse Criterion):</strong> $f : A \to B$ has a two-sided inverse $f^{-1} : B \to A$ (satisfying $f^{-1}(f(x)) = x$ on $A$ and $f(f^{-1}(y)) = y$ on $B$, unique when it exists) <strong>if and only if</strong> $f$ is bijective.</li>
            <li><strong>Monotonicity on $D \subseteq \mathbb{R}$ (Def. 1.33):</strong> For $x_1 < x_2$ in $D$: <em>non-decreasing</em> if $f(x_1) \le f(x_2)$; <em>strictly increasing</em> if $f(x_1) < f(x_2)$; <em>non-increasing</em> if $f(x_1) \ge f(x_2)$; <em>strictly decreasing</em> if $f(x_1) > f(x_2)$. Every <strong>strictly monotone</strong> function is automatically <strong>injective</strong>!</li>
          </ul>`,
          contentZh: String.raw`<p>设函数 $f : A \to B$：</p>
          <ul>
            <li><strong>单射（Injective / Injection）：</strong> $\forall x_1, x_2 \in A,\ (f(x_1) = f(x_2) \implies x_1 = x_2)$（不同输入必有不同输出）。</li>
            <li><strong>满射（Surjective / Surjection）：</strong> $\forall y \in B,\ \exists x \in A \text{ 使 } f(x) = y$（即值域填满陪域 $f(A) = B$）。</li>
            <li><strong>双射（Bijective / Bijection）：</strong> 既是单射又是满射。</li>
            <li><strong>命题 1.32（可逆充要条件）：</strong> $f : A \to B$ 存在双边反函数 $f^{-1} : B \to A$（满足 $\forall x\in A,\ f^{-1}(f(x))=x$ 且 $\forall y\in B,\ f(f^{-1}(y))=y$，若存在必唯一）<strong>当且仅当</strong> $f$ 为双射。</li>
            <li><strong>单调性（定义 1.33）：</strong> 对 $D \subseteq \mathbb{R}$ 中任意 $x_1 < x_2$：$f(x_1) \le f(x_2)$ 称<strong>非减</strong>，$f(x_1) < f(x_2)$ 称<strong>严格递增</strong>，$f(x_1) \ge f(x_2)$ 称<strong>非增</strong>，$f(x_1) > f(x_2)$ 称<strong>严格递减</strong>。<strong>任何严格单调函数必为单射</strong>（因 $x_1 \neq x_2$ 时必有 $x_1 < x_2$ 或 $x_2 < x_1$，从而 $f(x_1) \neq f(x_2)$）！</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Proposition 1.32 ($f$ invertible $\iff$ $f$ bijective):</strong></p>
          <ol>
            <li><strong>Step 1 (Necessity $\implies$: Left inverse gives injectivity — by Def. 1.29):</strong> Suppose $g : B \to A$ satisfies $g(f(x)) = x$ on $A$ and $f(g(y)) = y$ on $B$. If $f(x_1) = f(x_2)$, applying $g$ to both sides yields $x_1 = g(f(x_1)) = g(f(x_2)) = x_2$, so $f$ is injective.</li>
            <li><strong>Step 2 (Necessity $\implies$: Right inverse gives surjectivity &amp; uniqueness — by Def. 1.29):</strong> For any $y \in B$, setting $x = g(y) \in A$ gives $f(x) = f(g(y)) = y$, so $f$ is surjective. Moreover, if $g_1, g_2$ are both two-sided inverses, then for every $y \in B$, $g_1(y) = g_1(f(g_2(y))) = g_2(y)$, proving uniqueness.</li>
            <li><strong>Step 3 (Sufficiency $\Longleftarrow$: Constructing the inverse from bijectivity — by Def. 1.22):</strong> Suppose $f$ is bijective. For each $y \in B$, surjectivity guarantees at least one $x \in A$ with $f(x) = y$, and injectivity guarantees this $x$ is unique. Define $g : B \to A$ by letting $g(y)$ be that unique $x \in A$. By construction, $f(g(y)) = y$ for all $y \in B$; and for any $x \in A$, setting $y = f(x)$ gives $f(g(f(x))) = f(x)$, so injectivity forces $g(f(x)) = x$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 1.32 完整证明（存在反函数 $\iff$ 双射）：</strong></p>
          <ol>
            <li><strong>第一步（必要性 $\implies$：由左逆推出单射 —— 依据定义 1.29）：</strong> 设 $g : B \to A$ 满足 $g(f(x)) = x$ 与 $f(g(y)) = y$。若 $f(x_1) = f(x_2)$，两边同作用 $g$ 得 $x_1 = g(f(x_1)) = g(f(x_2)) = x_2$，故 $f$ 为单射。</li>
            <li><strong>第二步（必要性 $\implies$：由右逆推出满射与唯一性 —— 依据定义 1.29）：</strong> 任取 $y \in B$，取 $x = g(y) \in A$ 即有 $f(x) = f(g(y)) = y$，故 $f$ 为满射。若 $g_1, g_2$ 均为双边反函数，则对任意 $y \in B$ 有 $g_1(y) = g_1(f(g_2(y))) = g_2(y)$，故反函数唯一。</li>
            <li><strong>第三步（充分性 $\Longleftarrow$：由双射构造反函数 —— 依据定义 1.22）：</strong> 设 $f$ 为双射。对每个 $y \in B$，满射性保证存在 $x \in A$ 使 $f(x) = y$，单射性保证该 $x$ 唯一。将此唯一元素定义为 $g(y)$，则对一切 $y \in B$ 有 $f(g(y)) = y$；又对任意 $x \in A$，因 $f(g(f(x))) = f(x)$，由 $f$ 的单射性立得 $g(f(x)) = x$。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "1.8",
      titleEn: "1.8–1.9 Elementary Function Domains & Countable vs. Uncountable Sets (L2)",
      titleZh: "1.8–1.9 初等函数自然定义域、可数集与康托尔不可数定理 (L2)",
      intuition: {
        en: String.raw`<p><strong>Infinite Sets Come in Different Sizes!</strong> Even though $\mathbb{N} \subsetneq \mathbb{Z} \subsetneq \mathbb{Q}$, you can line up all of $\mathbb{Z}$ ($0, 1, -1, 2, -2, \dots$) and even all of $\mathbb{Q}$ (zig-zagging across a grid and skipping duplicates) into a single infinite queue indexed by $0, 1, 2, \dots$ — they are <strong>countably infinite</strong>.</p>
        <p>Why does $\mathbb{R}$ break the queue? On the classroom whiteboard (L2 p. 25), Cantor's diagonal trap is illustrated step by step: if someone claims to list every number in $(0,1)$ as $f(0), f(1), f(2), \dots$, build a brand-new decimal $r^* = 0.r_0 r_1 r_2 \dots$ whose $m$-th digit disagrees with the $m$-th digit of $f(m)$ (choosing digits like $3$ and $7$ to avoid $0.1999\dots = 0.2000\dots$ ambiguity). Then $r^*$ differs from <em>every</em> row on the list!</p>`,
        zh: String.raw`<p><strong>无穷大也有“等级之分”！</strong> 虽然 $\mathbb{N} \subsetneq \mathbb{Z} \subsetneq \mathbb{Q}$，但我们可以把全体整数按 $0, 1, -1, 2, -2, \dots$ 排成一列，也能把全体有理数在二维网格上按对角线蛇形编号（跳过重复约分项），跟 $\mathbb{N} = \{0,1,2,\dots\}$ 一一配对——它们都是<strong>可数无穷集</strong>。</p>
        <p><strong>为什么实数集 $\mathbb{R}$ 排不成一列？</strong> L2 课堂板书（第 25 页）专门演示<strong>康托尔对角线法（Cantor's Diagonal Argument）</strong>：假设有人声称把 $(0,1)$ 里的实数全排成了无穷表 $f(0), f(1), f(2), \dots$，我们沿着主对角线第 $m$ 行第 $m$ 位小数 $d_{mm}$ 逐位“唱反调”构造新实数 $r^* = 0.r_0 r_1 r_2 \dots$（且避开 $0$ 和 $9$ 以防 $0.1999\dots = 0.2$ 的双十进制表示陷阱），则 $r^* \in (0,1)$ 在第 $m$ 位上异于 $f(m)$，故永远不在表中——矛盾！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Section 1.8 & Example 1.34 (Elementary Functions, Natural Domains & Cancellation Warning)",
          labelZh: "1.8 节与例 1.34（初等函数自然定义域总表与约分定义域警示）",
          contentEn: String.raw`<p>When only a formula is given, its <strong>natural real domain</strong> is the largest subset of $\mathbb{R}$ where all operations are defined:</p>
          <ul>
            <li>Polynomials $a_m x^m + \dots + a_0$, $\exp(x) = e^x$ (and $b^x = e^{x\log b}$ for $b > 0$), $\sin x$, $\cos x$, $\arctan x$: domain $\mathbb{R}$.</li>
            <li>Rational functions $p(x)/q(x)$: $\{x \in \mathbb{R} : q(x) \neq 0\}$; $\tan x = \frac{\sin x}{\cos x}$: $\{x \in \mathbb{R} : \cos x \neq 0\} = \mathbb{R} \setminus \{\frac{\pi}{2} + k\pi : k \in \mathbb{Z}\}$.</li>
            <li>Even roots $\sqrt{x}$: $[0, \infty)$; odd roots $x^{1/3}$: $\mathbb{R}$.</li>
            <li><strong>Natural logarithm $\log x$ (J1MFC notation!):</strong> domain $(0, \infty)$, range $\mathbb{R}$, satisfying $\log(e^x) = x$ and $e^{\log y} = y$.</li>
            <li>Inverse trig: $\arcsin : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$, $\arccos : [-1, 1] \to [0, \pi]$, $\arctan : \mathbb{R} \to (-\frac{\pi}{2}, \frac{\pi}{2})$.</li>
          </ul>
          <p><strong>Combined &amp; Punctured Examples:</strong> $h(x) = \frac{\sqrt{x-1}}{x-2}$ requires $x - 1 \ge 0$ and $x - 2 \neq 0$, giving $[1, \infty) \setminus \{2\} = [1,2) \cup (2,\infty)$. In <strong>Example 1.34</strong>, $f(x) = \frac{x^2 - 1}{x - 1}$ has domain $\mathbb{R} \setminus \{1\}$: factoring $\frac{(x-1)(x+1)}{x-1} = x + 1$ holds <em>only for $x \neq 1$</em>, so $f$ is NOT the function $x \mapsto x + 1$ on $\mathbb{R}$!</p>`,
          contentZh: String.raw`<p>若仅给出实解析式，其<strong>自然实定义域</strong>为使所有运算合法的最大实数子集：</p>
          <ul>
            <li>多项式、指数函数 $e^x$（及 $b^x = e^{x\log b},\ b>0$）、$\sin x, \cos x, \arctan x$：定义域均为 $\mathbb{R}$。</li>
            <li>有理分式 $p(x)/q(x)$：$\{x \in \mathbb{R} : q(x) \neq 0\}$；正切 $\tan x = \frac{\sin x}{\cos x}$：$\mathbb{R} \setminus \{\frac{\pi}{2} + k\pi : k \in \mathbb{Z}\}$。</li>
            <li>偶次根式 $\sqrt{x}$：$[0, \infty)$；奇次根式 $x^{1/3}$：$\mathbb{R}$。</li>
            <li><strong>自然对数 $\log x$（J1MFC 全书记号！）：</strong> 定义域 $(0, \infty)$，值域 $\mathbb{R}$，满足 $\log(e^x)=x,\ e^{\log y}=y$。</li>
            <li>反三角主值支：$\arcsin : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$，$\arccos : [-1, 1] \to [0, \pi]$，$\arctan : \mathbb{R} \to (-\frac{\pi}{2}, \frac{\pi}{2})$。</li>
          </ul>
          <p><strong>组合约束与约分陷阱：</strong> $h(x) = \frac{\sqrt{x-1}}{x-2}$ 须同时满足 $x - 1 \ge 0$ 且 $x - 2 \neq 0$，即 $[1, \infty) \setminus \{2\}$。<strong>例 1.34 核心警示：</strong> $f(x) = \frac{x^2-1}{x-1}$ 的自然定义域为去心实轴 $\mathbb{R} \setminus \{1\}$——约分等于 $x+1$ 仅在 $x \neq 1$ 时有效，绝不自动补上 $x=1$！</p>`
        },
        {
          type: "theorem",
          labelEn: "Definition 1.35, Proposition 1.36, Remark 1.37 & Theorem 1.38 (Countability of ℤ, ℚ & Uncountability of ℝ)",
          labelZh: "定义 1.35、命题 1.36、注记 1.37 与定理 1.38（ℤ、ℚ 的可数性与 ℝ 的不可数性）",
          contentEn: String.raw`<ul>
            <li><strong>Definition 1.35:</strong> A set $A$ is <strong>countably infinite</strong> if there exists a bijection $\phi : \mathbb{N} \to A$ (listing $A$ as $\phi(0), \phi(1), \phi(2), \dots$). A set is <strong>countable</strong> if it is finite or countably infinite; otherwise it is <strong>uncountable</strong>.</li>
            <li><strong>Proposition 1.36:</strong> $\mathbb{Z}$ is countably infinite.</li>
            <li><strong>Remark 1.37:</strong> $\mathbb{Q}$ is countably infinite (traverse fractions $p/q$ with $q \in \mathbb{Z}_+$ along finite diagonals $|p| + q = k$ and skip already-seen rational values).</li>
            <li><strong>Theorem 1.38 (Cantor):</strong> $\mathbb{R}$ (and every non-degenerate interval such as $(0,1)$) is <strong>uncountable</strong>.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定义 1.35：</strong> 若存在双射 $\phi : \mathbb{N} \to A$（注意 $\mathbb{N}=\{0,1,2,\dots\}$），称 $A$ 为<strong>可数无穷集（countably infinite）</strong>。有限集与可数无穷集统称为<strong>可数集（countable）</strong>；非可数集称为<strong>不可数集（uncountable）</strong>。</li>
            <li><strong>命题 1.36：</strong> 整数集 $\mathbb{Z}$ 是可数无穷集。</li>
            <li><strong>注记 1.37：</strong> 有理数集 $\mathbb{Q}$ 也是可数无穷集（尽管有理数在实轴上稠密！按二维网格对角线遍历并跳过等值重复分数即可编号）。</li>
            <li><strong>定理 1.38（康托尔定理）：</strong> 实数集 $\mathbb{R}$（以及开区间 $(0,1)$）是<strong>不可数集</strong>。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>1. Proof of Proposition 1.36 ($\mathbb{Z}$ is countably infinite — Notes Formula):</strong> List $\mathbb{Z}$ as $0, 1, -1, 2, -2, \dots$ via $\phi : \mathbb{N} \to \mathbb{Z}$ and explicit inverse $\psi : \mathbb{Z} \to \mathbb{N}$:</p>
          $$\phi(n) = \begin{cases} 0, & n = 0, \\ k, & n = 2k - 1\ (k \ge 1), \\ -k, & n = 2k\ (k \ge 1), \end{cases} \qquad \psi(m) = \begin{cases} 0, & m = 0, \\ 2m - 1, & m > 0, \\ -2m, & m < 0. \end{cases}$$
          <p>Checking $\psi(\phi(n)) = n$ (for $n=0$, $2k-1$, $2k$) and $\phi(\psi(m)) = m$ (for $m=0$, $m>0$, $m<0$) shows $\psi = \phi^{-1}$, so $\phi$ is a bijection by Prop. 1.32. <em>(Classroom Slide 23 variant: $f(2k)=k$ for $k\ge 0$ and $f(2k-1)=-k$ for $k\ge 1$, proved directly by parity case-split!)</em></p>
          <p><strong>2. Live Classroom Proof of Theorem 1.38 (L2 Whiteboard PDF p. 25 + Notes p. 14 Dual-Expansion Guard; stated without formal proof in Notes):</strong> First we show $(0,1)$ is uncountable. Suppose for contradiction that a bijection $f : \mathbb{N} \to (0,1)$ exists. Write each $f(m) \in (0,1)$ in canonical decimal form $f(m) = 0.d_{m0} d_{m1} d_{m2} \dots$ (forbidding infinite trailing $9$s so representations are unique). Define $r^* = 0.r_0 r_1 r_2 \dots$ by setting $r_m = 3$ if $d_{mm} \neq 3$, and $r_m = 7$ if $d_{mm} = 3$. Because only digits $3$ and $7$ occur, $r^* \in (0,1)$ has a unique decimal expansion and satisfies $r_m \neq d_{mm}$ for every $m \in \mathbb{N}$. Hence $r^* \neq f(m)$ for all $m \in \mathbb{N}$, contradicting surjectivity of $f$! Finally, $h : (0,1) \to \mathbb{R}$ given by $h(x) = \tan\bigl(\pi(x - \frac{1}{2})\bigr)$ is a bijection (with inverse $y \mapsto \frac{1}{2} + \frac{1}{\pi}\arctan y$); if a bijection $\phi : \mathbb{N} \to \mathbb{R}$ existed, then $h^{-1} \circ \phi : \mathbb{N} \to (0,1)$ would be a bijection, a contradiction. Hence $\mathbb{R}$ is uncountable. $\square$</p>`,
          proofZh: String.raw`<p><strong>1. 命题 1.36 证明（讲义双边逆映射法 vs 课堂奇偶检验法）：</strong> 按 $0, 1, -1, 2, -2, \dots$ 排列，定义 $\phi : \mathbb{N} \to \mathbb{Z}$ 与 $\psi : \mathbb{Z} \to \mathbb{N}$：</p>
          $$\phi(n) = \begin{cases} 0, & n = 0, \\ k, & n = 2k - 1\ (k \ge 1), \\ -k, & n = 2k\ (k \ge 1), \end{cases} \qquad \psi(m) = \begin{cases} 0, & m = 0, \\ 2m - 1, & m > 0, \\ -2m, & m < 0. \end{cases}$$
          <p>分三类直接验证 $\psi(\phi(n)) = n$ 与 $\phi(\psi(m)) = m$，由命题 1.32 知 $\phi$ 为双射。（注：课堂 L2 第 23 页也给出了等价写法 $f(2k)=k\ (k\ge 0),\ f(2k-1)=-k\ (k\ge 1)$，通过奇偶性分类验证单射与满射。）</p>
          <p><strong>2. 定理 1.38 课堂完整板书证明（L2 PDF 第 25 页 + 讲义 p. 14 十进制唯一性补注；讲义正文略证）：</strong> 先用反证法证明开区间 $(0,1)$ 不可数。假设存在双射 $f : \mathbb{N} \to (0,1)$。将每个 $f(m) \in (0,1)$ 写成唯一标准十进制展开 $f(m) = 0.d_{m0} d_{m1} d_{m2} \dots$（约定禁止出现无限循环 $9$，避免 $0.1999\dots = 0.2000\dots$ 的双重表示）。沿对角线构造实数 $r^* = 0.r_0 r_1 r_2 \dots$：当 $d_{mm} \neq 3$ 时令 $r_m = 3$，当 $d_{mm} = 3$ 时令 $r_m = 7$。由于只含数字 $3$ 和 $7$，$r^* \in (0,1)$ 展开唯一，且对任意 $m \in \mathbb{N}$，其第 $m$ 位小数 $r_m \neq d_{mm}$，故 $r^* \neq f(m)$ 对一切 $m \in \mathbb{N}$ 成立，与 $f$ 为满射矛盾，故 $(0,1)$ 不可数！最后构造显式双射 $h : (0,1) \to \mathbb{R},\ h(x) = \tan\bigl(\pi(x - \frac{1}{2})\bigr)$（逆映射为 $y \mapsto \frac{1}{2} + \frac{1}{\pi}\arctan y$）：若存在双射 $\phi : \mathbb{N} \to \mathbb{R}$，则复合映射 $h^{-1} \circ \phi : \mathbb{N} \to (0,1)$ 也是双射，矛盾！因此 $\mathbb{R}$ 不可数。 $\square$</p>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-1-6",
      sourceEn: "Lecture Notes Exercise 1.6 (p. 3 / PDF p. 9; Week 1 Seminar 1 — Also available)",
      sourceZh: "讲义习题 1.6（p. 3 / PDF p. 9；Week 1 Seminar 1 补充研讨题 Also available：德摩根第二定律与笛卡尔积）",
      questionEn: String.raw`<p>Let $X = \{1, 2, 3, 4, 5, 6\}$, $A = \{1, 2, 3\}$, and $B = \{2, 4, 6\}$.</p>
      <ol>
        <li>Find $X \setminus (A \cup B)$ and $(X \setminus A) \cap (X \setminus B)$, and check that they agree.</li>
        <li>Prove the second of De Morgan's laws by the method used for the first: for any subsets $A, B \subseteq X$, $X \setminus (A \cap B) = (X \setminus A) \cup (X \setminus B)$.</li>
        <li>List the elements of $\{0, 1\} \times \{2, 3, 4\}$. Explain why this set is not equal to $\{2, 3, 4\} \times \{0, 1\}$, although both sets have six elements.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $X = \{1, 2, 3, 4, 5, 6\}$，$A = \{1, 2, 3\}$，$B = \{2, 4, 6\}$。</p>
      <ol>
        <li>求 $X \setminus (A \cup B)$ 与 $(X \setminus A) \cap (X \setminus B)$，并检验二者一致。</li>
        <li>仿照第一定律的方法严格证明第二德摩根定律：对任意子集 $A, B \subseteq X$，$X \setminus (A \cap B) = (X \setminus A) \cup (X \setminus B)$。</li>
        <li>列出 $\{0, 1\} \times \{2, 3, 4\}$ 的全部元素，并解释为什么尽管它与 $\{2, 3, 4\} \times \{0, 1\}$ 都含有六个元素，两个集合却不相等。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>1. Concrete verification:</strong> First, $A \cup B = \{1, 2, 3, 4, 6\}$, so $X \setminus (A \cup B) = \{5\}$. Next, $X \setminus A = \{4, 5, 6\}$ and $X \setminus B = \{1, 3, 5\}$, whose intersection is $(X \setminus A) \cap (X \setminus B) = \{5\}$. Both sets equal $\{5\}$, confirming the first De Morgan law on this example.</p>
      <p><strong>2. Double-inclusion proof of $X \setminus (A \cap B) = (X \setminus A) \cup (X \setminus B)$:</strong></p>
      <ul>
        <li><strong>($\subseteq$):</strong> Let $x \in X \setminus (A \cap B)$. Then $x \in X$ and $x \notin A \cap B$. Since $x$ is not in both $A$ and $B$, either $x \notin A$ or $x \notin B$. Combined with $x \in X$, this gives $x \in X \setminus A$ or $x \in X \setminus B$, hence $x \in (X \setminus A) \cup (X \setminus B)$.</li>
        <li><strong>($\supseteq$):</strong> Let $x \in (X \setminus A) \cup (X \setminus B)$. Case 1: $x \in X \setminus A$, so $x \in X$ and $x \notin A$, which implies $x \notin A \cap B$, hence $x \in X \setminus (A \cap B)$. Case 2: $x \in X \setminus B$, so $x \in X$ and $x \notin B$, again implying $x \notin A \cap B$ and $x \in X \setminus (A \cap B)$. In both cases $x \in X \setminus (A \cap B)$. $\square$</li>
      </ul>
      <p><strong>3. Cartesian products:</strong></p>
      $$\{0, 1\} \times \{2, 3, 4\} = \{(0,2), (0,3), (0,4), (1,2), (1,3), (1,4)\},$$
      $$\{2, 3, 4\} \times \{0, 1\} = \{(2,0), (2,1), (3,0), (3,1), (4,0), (4,1)\}.$$
      <p>They are not equal (in fact, completely disjoint!) because ordered pairs depend on coordinate order: $(0,2) \in \{0,1\}\times\{2,3,4\}$, whereas every pair $(u,v) \in \{2,3,4\}\times\{0,1\}$ has first coordinate $u \in \{2,3,4\}$, so $(0,2) \notin \{2,3,4\}\times\{0,1\}$.</p>`,
      solutionZh: String.raw`<p><strong>1. 具体集合验证：</strong> $A \cup B = \{1, 2, 3, 4, 6\}$，故 $X \setminus (A \cup B) = \{5\}$。另一方面，$X \setminus A = \{4, 5, 6\}$，$X \setminus B = \{1, 3, 5\}$，求交集得 $(X \setminus A) \cap (X \setminus B) = \{5\}$，两者完全一致。</p>
      <p><strong>2. 第二德摩根定律的双向包含证明：</strong></p>
      <ul>
        <li><strong>证 $\subseteq$：</strong> 任取 $x \in X \setminus (A \cap B)$，则 $x \in X$ 且 $x \notin A \cap B$。由交集定义知 $x$ 不同时属于 $A$ 和 $B$，即 $x \notin A$ 或 $x \notin B$。结合 $x \in X$，得 $x \in X \setminus A$ 或 $x \in X \setminus B$，从而 $x \in (X \setminus A) \cup (X \setminus B)$。</li>
        <li><strong>证 $\supseteq$：</strong> 任取 $x \in (X \setminus A) \cup (X \setminus B)$。若 $x \in X \setminus A$，则 $x \in X$ 且 $x \notin A$，必有 $x \notin A \cap B$，故 $x \in X \setminus (A \cap B)$；若 $x \in X \setminus B$，同理 $x \in X$ 且 $x \notin B \implies x \notin A \cap B \implies x \in X \setminus (A \cap B)$。双向包含证毕。 $\square$</li>
      </ul>
      <p><strong>3. 笛卡尔积枚举与比较：</strong></p>
      $$\{0, 1\} \times \{2, 3, 4\} = \{(0,2), (0,3), (0,4), (1,2), (1,3), (1,4)\},$$
      $$\{2, 3, 4\} \times \{0, 1\} = \{(2,0), (2,1), (3,0), (3,1), (4,0), (4,1)\}.$$
      <p>二者不相等（甚至交集为空！）：有序对的第一坐标决定了相等性，例如 $(0,2)$ 属于前者，但后者所有元素的第一坐标均取自 $\{2,3,4\}$，故 $(0,2)$ 不属于后者。</p>`,
      keyPointEn: String.raw`Notice how $\supseteq$ in a union proof naturally splits into "Case 1 ($x \in X\setminus A$) / Case 2 ($x \in X\setminus B$)"—a clean habit for all analysis proofs involving $\cup$.`,
      keyPointZh: String.raw`当证明起点是并集 $x \in P \cup Q$ 时，标准动作就是分“情形一 $x \in P$”与“情形二 $x \in Q$”逐一导向目标集合，逻辑滴水不漏。`
    },
    {
      id: "mfc-lec-1-21",
      sourceEn: "Lecture Notes Exercise 1.21 (p. 8 / PDF p. 14; Week 1 Seminar 1 — Start & Then)",
      sourceZh: "讲义习题 1.21（p. 8 / PDF p. 14；Week 1 Seminar 1 开篇题 Start & Then：区间交并差、确界最值与距离不等式）",
      questionEn: String.raw`<p>Let $A = [-1, 3)$ and $B = (1, 5]$.</p>
      <ol>
        <li>Find $A \cap B$, $A \cup B$ and $A \setminus B$.</li>
        <li>State $\inf A$ and $\sup A$, and decide whether $A$ has a minimum or maximum.</li>
        <li>Rewrite $|x - 1| \le 2$ as an interval and explain its geometric meaning.</li>
      </ol>`,
      questionZh: String.raw`<p>设实数区间 $A = [-1, 3)$，$B = (1, 5]$。</p>
      <ol>
        <li>求 $A \cap B$、$A \cup B$ 与 $A \setminus B$。</li>
        <li>写出 $\inf A$ 与 $\sup A$，并判断 $A$ 是否存在最小值或最大值。</li>
        <li>将绝对值不等式 $|x - 1| \le 2$ 改写为区间，并解释其几何意义。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>1. Interval operations (checking boundary points $-1, 1, 3, 5$ explicitly):</strong></p>
      <ul>
        <li>$A \cap B = \{x : -1 \le x < 3 \text{ and } 1 < x \le 5\} = (1, 3)$ (note $1 \notin B$ and $3 \notin A$, so both endpoints are open).</li>
        <li>$A \cup B = [-1, 5]$ (since $(1,3)$ overlaps, $-1 \in A$, $1 \in A$, $3 \in B$, and $5 \in B$).</li>
        <li>$A \setminus B = \{x \in [-1, 3) : x \notin (1, 5]\} = [-1, 1]$ (crucial endpoint check: $1 \in A$ and $1 \notin B$, so $1 \in A \setminus B$ gets a <strong>square bracket</strong>!).</li>
      </ul>
      <p><strong>2. Infimum, supremum, minimum, maximum of $A = [-1, 3)$:</strong></p>
      <ul>
        <li>$\inf A = -1$, and since $-1 \in A$, $\min A = -1$ exists.</li>
        <li>$\sup A = 3$: (i) every $x \in A$ satisfies $x < 3 \le 3$, so $3$ is an upper bound; (ii) if $u < 3$, choose $x = \max\{-1, \frac{u + 3}{2}\}$. Since $-1 \le x < 3$, $x \in A$, and $x \ge \frac{u+3}{2} > u$, so no $u < 3$ is an upper bound. Because $3 \notin A$, <strong>$\max A$ does not exist</strong>.</li>
      </ul>
      <p><strong>3. Distance inequality &amp; geometric meaning:</strong> $|x - 1| \le 2 \iff -2 \le x - 1 \le 2 \iff -1 \le x \le 3$, so the solution set is $[-1, 3]$. Geometrically, $|x - 1| = d(x, 1)$ is the Euclidean distance on the real line between $x$ and the centre $1$, so $[-1, 3]$ is the set of all real numbers whose distance from $1$ is at most $2$.</p>`,
      solutionZh: String.raw`<p><strong>1. 区间交、并、差运算（逐点核验端点 $-1, 1, 3, 5$）：</strong></p>
      <ul>
        <li>$A \cap B = (1, 3)$（因为 $1 \notin B$ 且 $3 \notin A$，两端均为圆括号）。</li>
        <li>$A \cup B = [-1, 5]$（注意 $1 \in A$ 且 $3 \in B$，中间无缝衔接，$-1$ 与 $5$ 均包含在内）。</li>
        <li>$A \setminus B = [-1, 1]$（<strong>端点易错点：</strong> $1 \in A$ 且 $1 \notin B$，没被 $B$ 挖走，所以右端点 $1$ 必须用<strong>方括号</strong>闭上！）。</li>
      </ul>
      <p><strong>2. $A = [-1, 3)$ 的确界与最值严格论证（对标 Seminar 1 提问）：</strong></p>
      <ul>
        <li>下确界与最小值：对任意 $x \in A$ 有 $x \ge -1$，且 $-1 \in A$，故 $\inf A = \min A = -1$。</li>
        <li>上确界与最大值：① $\forall x \in A,\ x < 3 \le 3$，故 $3$ 是上界；② 任取 $u < 3$，取点 $x = \max\{-1, \frac{u+3}{2}\}$，则 $-1 \le x < 3$（即 $x \in A$）且 $x \ge \frac{u+3}{2} > u$，说明任何小于 $3$ 的数都不是上界，故 $\sup A = 3$。又因 $3 \notin A$，故 <strong>$\max A$ 不存在</strong>。</li>
      </ul>
      <p><strong>3. 绝对值不等式与几何意义：</strong> $|x - 1| \le 2 \iff -2 \le x - 1 \le 2 \iff -1 \le x \le 3$，故解集为闭区间 $[-1, 3]$。<strong>几何意义：</strong> $|x - 1| = d(x, 1)$ 度量实轴上点 $x$ 到中心点 $1$ 的距离，因此 $[-1, 3]$ 表示实轴上到中心 $1$ 的距离不超过半径 $2$ 的全体实数。</p>`,
      keyPointEn: String.raw`In set difference $A \setminus B$ of intervals, subtracting an open endpoint $1 \notin B$ leaves a closed endpoint $1 \in A \setminus B$!`,
      keyPointZh: String.raw`区间作差口诀：“挖开留闭，挖闭留开”——从 $[-1,3)$ 中挖去开端点的 $(1,5]$，$x=1$ 不在 $B$ 中，因此留在差集 $[-1,1]$ 里！`
    },
    {
      id: "mfc-lec-1-25",
      sourceEn: "Lecture Notes Exercise 1.25 (p. 10 / PDF p. 16; Week 1 Seminar 1 — If useful, continue)",
      sourceZh: "讲义习题 1.25（p. 10 / PDF p. 16；Week 1 Seminar 1 延续研讨题：函数像集对并集保持相等、对交集仅保持单向包含及反例）",
      questionEn: String.raw`<p>Let $f : A \to B$ and let $E, F \subseteq A$.</p>
      <ol>
        <li>Prove that $f(E \cup F) = f(E) \cup f(F)$.</li>
        <li>Prove that $f(E \cap F) \subseteq f(E) \cap f(F)$.</li>
        <li>Give a concrete example showing that $f(E \cap F) = f(E) \cap f(F)$ need not hold.</li>
      </ol>`,
      questionZh: String.raw`<p>设函数 $f : A \to B$，子集 $E, F \subseteq A$。</p>
      <ol>
        <li>证明：$f(E \cup F) = f(E) \cup f(F)$。</li>
        <li>证明：$f(E \cap F) \subseteq f(E) \cap f(F)$。</li>
        <li>给出一个具体反例说明等号 $f(E \cap F) = f(E) \cap f(F)$ 未必成立，并指出反包含在何处断裂。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>1. Proof of $f(E \cup F) = f(E) \cup f(F)$:</strong></p>
      <ul>
        <li><strong>($\subseteq$):</strong> Let $y \in f(E \cup F)$. By Def. 1.23, $\exists x \in E \cup F$ with $y = f(x)$. If $x \in E$, then $y \in f(E)$; if $x \in F$, then $y \in f(F)$. Either way, $y \in f(E) \cup f(F)$.</li>
        <li><strong>($\supseteq$):</strong> Let $y \in f(E) \cup f(F)$. If $y \in f(E)$, then $\exists x \in E \subseteq E \cup F$ with $y = f(x)$, so $y \in f(E \cup F)$. The case $y \in f(F)$ is identical.</li>
      </ul>
      <p><strong>2. Proof of $f(E \cap F) \subseteq f(E) \cap f(F)$:</strong> Let $y \in f(E \cap F)$. Then $\exists x \in E \cap F$ such that $y = f(x)$. Since this <em>same</em> witness $x$ satisfies $x \in E$ and $x \in F$, we have $y = f(x) \in f(E)$ and $y = f(x) \in f(F)$, so $y \in f(E) \cap f(F)$.</p>
      <p><strong>3. Concrete Counterexample to Equality:</strong> Define $f : \mathbb{R} \to \mathbb{R}$ by $f(x) = x^2$, and take $E = \{-1\}$ and $F = \{1\}$. Then $E \cap F = \varnothing$, so:</p>
      $$f(E \cap F) = f(\varnothing) = \varnothing, \qquad \text{whereas} \qquad f(E) \cap f(F) = \{1\} \cap \{1\} = \{1\} \neq \varnothing.$$
      <p><em>Why $\supseteq$ fails:</em> Knowing $y \in f(E) \cap f(F)$ gives $\exists x_1 \in E$ with $f(x_1)=y$ and $\exists x_2 \in F$ with $f(x_2)=y$, without guaranteeing $x_1 = x_2$ unless $f$ is injective!</p>`,
      solutionZh: String.raw`<p><strong>1. 证明 $f(E \cup F) = f(E) \cup f(F)$：</strong></p>
      <ul>
        <li><strong>证 $\subseteq$：</strong> 任取 $y \in f(E \cup F)$，由像集定义，存在 $x \in E \cup F$ 使 $y = f(x)$。若 $x \in E$ 则 $y \in f(E)$；若 $x \in F$ 则 $y \in f(F)$。故总有 $y \in f(E) \cup f(F)$。</li>
        <li><strong>证 $\supseteq$：</strong> 任取 $y \in f(E) \cup f(F)$。不妨设 $y \in f(E)$，则存在 $x \in E$ 使 $y = f(x)$；因 $E \subseteq E \cup F$，有 $x \in E \cup F$，故 $y \in f(E \cup F)$（$y \in f(F)$ 完全同理）。</li>
      </ul>
      <p><strong>2. 证明 $f(E \cap F) \subseteq f(E) \cap f(F)$：</strong> 任取 $y \in f(E \cap F)$，则存在<strong>同一个</strong>元素 $x \in E \cap F$ 使 $y = f(x)$。由于 $x \in E$ 且 $x \in F$，故 $y = f(x) \in f(E)$ 且 $y = f(x) \in f(F)$，即 $y \in f(E) \cap f(F)$。</p>
      <p><strong>3. 等号不成立的最简反例：</strong> 取 $f : \mathbb{R} \to \mathbb{R},\ f(x) = x^2$，并取 $E = \{-1\},\ F = \{1\}$。则 $E \cap F = \varnothing$，于是：</p>
      $$f(E \cap F) = f(\varnothing) = \varnothing, \qquad \text{然而} \qquad f(E) \cap f(F) = \{1\} \cap \{1\} = \{1\} \neq \varnothing.$$
      <p><strong>断裂根源剖析：</strong> $y \in f(E) \cap f(F)$ 只能提供 $x_1 \in E$ 使 $f(x_1)=y$ 以及 $x_2 \in F$ 使 $f(x_2)=y$；当 $f$ 不是单射时，$x_1$ 与 $x_2$ 可以是两个不同的点（如 $-1 \neq 1$），导致 $E \cap F$ 中根本没有公共原像！</p>`,
      keyPointEn: String.raw`Contrast images with preimages: preimages behave PERFECTLY with all set operations ($f^{-1}(U \cap V) = f^{-1}(U) \cap f^{-1}(V)$ even for non-injective $f$), whereas forward images only satisfy $\subseteq$ on intersections!`,
      keyPointZh: String.raw`对比记忆：逆像对交、并、补全部保持严格等号（$f^{-1}(U \cap V) = f^{-1}(U) \cap f^{-1}(V)$ 恒成立），唯独正向像对交集只有单向包含 $\subseteq$（当且仅当 $f$ 为单射时对任意子集取等号）！`
    },
    {
      id: "mfc-lec-1-28",
      sourceEn: "Lecture Notes Exercise 1.28 (p. 10 / PDF p. 16; Week 1 Seminar 1 — Reserve)",
      sourceZh: "讲义习题 1.28（p. 10 / PDF p. 16；Week 1 Seminar 1 备选题 Reserve：复合函数的运算顺序与非交换性）",
      questionEn: String.raw`<p>Let $f, g : \mathbb{R} \to \mathbb{R}$ be defined by $f(x) = x^2$ and $g(x) = x + 1$. Find formulas for $f \circ g$ and $g \circ f$, and use them to explain why function composition is not generally commutative.</p>`,
      questionZh: String.raw`<p>设 $f, g : \mathbb{R} \to \mathbb{R}$ 定义为 $f(x) = x^2$ 与 $g(x) = x + 1$。分别求出 $f \circ g$ 与 $g \circ f$ 的表达式，并借此说明函数复合一般不满足交换律。</p>`,
      solutionEn: String.raw`<p>By Definition 1.26, $(f \circ g)(x)$ applies $g$ first and $f$ second, whereas $(g \circ f)(x)$ applies $f$ first and $g$ second:</p>
      $$(f \circ g)(x) = f(g(x)) = f(x + 1) = (x + 1)^2 = x^2 + 2x + 1,$$
      $$(g \circ f)(x) = g(f(x)) = g(x^2) = x^2 + 1.$$
      <p>To prove two functions with the same domain and codomain are unequal, exhibit a single input where their outputs differ: at $x = 1$, $(f \circ g)(1) = (1+1)^2 = 4$, while $(g \circ f)(1) = 1^2 + 1 = 2 \neq 4$. Hence $f \circ g \neq g \circ f$.</p>`,
      solutionZh: String.raw`<p>按复合函数定义 1.26（从右往左依次作用）：</p>
      $$(f \circ g)(x) = f(g(x)) = f(x + 1) = (x + 1)^2 = x^2 + 2x + 1,$$
      $$(g \circ f)(x) = g(f(x)) = g(x^2) = x^2 + 1.$$
      <p>要严格说明两个同定义域、同陪域的函数不相等，只需指出<strong>一个具体输入点</strong>使函数值不同：取 $x = 1$，有 $(f \circ g)(1) = 4 \neq 2 = (g \circ f)(1)$，故 $f \circ g \neq g \circ f$。</p>`,
      keyPointEn: String.raw`Mastering "inside-first, outside-second" reading of $f(g(x))$ is the exact skill needed for the Chain Rule $(f \circ g)'(x) = f'(g(x))g'(x)$ in Chapter 4!`,
      keyPointZh: String.raw`精准拆解复合函数的“内层与外层”正是第 4 章链式求导法则 $(f \circ g)'(x) = f'(g(x))g'(x)$ 的基本功！`
    },
    {
      id: "mfc-lec-1-39",
      sourceEn: "Lecture Notes Exercise 1.39 (p. 14 / PDF p. 20; Week 1 Seminar 1 — Continue)",
      sourceZh: "讲义习题 1.39（p. 14 / PDF p. 20；Week 1 Seminar 1 延续题 Continue：像与逆像、双射判定与非负偶数集可数性）",
      questionEn: String.raw`<p>Let $f : \mathbb{R} \to \mathbb{R}$ be defined by $f(x) = 2x - 3$.</p>
      <ol>
        <li>Find $f([0, 2])$ and $f^{-1}([1, 5])$.</li>
        <li>Decide whether $f$ is injective, surjective or bijective.</li>
        <li>If an inverse exists, find its rule and state its domain and codomain.</li>
        <li>Explain why the function $n \mapsto 2n$ is a bijection from $\mathbb{N}$ to the set of non-negative even integers.</li>
      </ol>`,
      questionZh: String.raw`<p>设函数 $f : \mathbb{R} \to \mathbb{R}$ 定义为 $f(x) = 2x - 3$。</p>
      <ol>
        <li>求像集 $f([0, 2])$ 与逆像集 $f^{-1}([1, 5])$。</li>
        <li>判断 $f$ 是否为单射（injective）、满射（surjective）或双射（bijective）。</li>
        <li>若反函数存在，求出其对应法则并指明其定义域与陪域。</li>
        <li>解释为什么映射 $n \mapsto 2n$ 是从 $\mathbb{N}$ 到非负偶数集的双射。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>1. Image and preimage:</strong></p>
      <ul>
        <li>For $x \in [0, 2]$, $0 \le x \le 2 \iff 0 \le 2x \le 4 \iff -3 \le 2x - 3 \le 1$. Conversely, any $y \in [-3, 1]$ arises from $x = \frac{y+3}{2} \in [0, 2]$. Hence $f([0, 2]) = [-3, 1]$.</li>
        <li>$x \in f^{-1}([1, 5]) \iff 1 \le 2x - 3 \le 5 \iff 4 \le 2x \le 8 \iff 2 \le x \le 4$, so $f^{-1}([1, 5]) = [2, 4]$.</li>
      </ul>
      <p><strong>2. Decision &amp; Proof for $f : \mathbb{R} \to \mathbb{R}$:</strong> $f$ is <strong>injective, surjective, and therefore bijective</strong>:</p>
      <ul>
        <li><strong>Injective:</strong> Suppose $f(x_1) = f(x_2)$ for $x_1, x_2 \in \mathbb{R}$. Then $2x_1 - 3 = 2x_2 - 3 \implies 2x_1 = 2x_2 \implies x_1 = x_2$.</li>
        <li><strong>Surjective:</strong> Let $y \in \mathbb{R}$. Choose $x = \frac{y + 3}{2} \in \mathbb{R}$. Then $f(x) = 2\left(\frac{y+3}{2}\right) - 3 = y$.</li>
      </ul>
      <p><strong>3. Inverse function:</strong> Since $f$ is bijective (Prop. 1.32), an inverse exists: $f^{-1} : \mathbb{R} \to \mathbb{R}$ (domain $\mathbb{R}$, codomain $\mathbb{R}$) has rule $f^{-1}(y) = \frac{y + 3}{2}$ (or $f^{-1}(x) = \frac{x + 3}{2}$). Indeed, $f^{-1}(f(x)) = \frac{(2x-3)+3}{2} = x$ and $f(f^{-1}(y)) = 2\left(\frac{y+3}{2}\right) - 3 = y$.</p>
      <p><strong>4. Bijection $\phi : \mathbb{N} \to E = \{0, 2, 4, \dots\}$, $\phi(n) = 2n$ (recalling $\mathbb{N} = \{0, 1, 2, \dots\}$!):</strong></p>
      <ul>
        <li><strong>Well-defined:</strong> For each $n \in \mathbb{N}$, $2n$ is a non-negative even integer, so $\phi(n) \in E$ (starting with $\phi(0) = 0$).</li>
        <li><strong>Injective:</strong> If $\phi(n_1) = \phi(n_2)$, then $2n_1 = 2n_2 \implies n_1 = n_2$.</li>
        <li><strong>Surjective:</strong> Every $m \in E$ has the form $m = 2n$ for some $n \in \mathbb{N}$, so $\phi(n) = m$. Hence $\phi$ is a bijection and $E$ is countably infinite. $\square$</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>1. 求像集与逆像集：</strong></p>
      <ul>
        <li>由 $0 \le x \le 2 \iff 0 \le 2x \le 4 \iff -3 \le 2x - 3 \le 1$（且每步等价可逆），得 $f([0, 2]) = [-3, 1]$。</li>
        <li>$x \in f^{-1}([1, 5]) \iff 1 \le 2x - 3 \le 5 \iff 4 \le 2x \le 8 \iff 2 \le x \le 4$，故 $f^{-1}([1, 5]) = [2, 4]$。</li>
      </ul>
      <p><strong>2. 判定结论与证明：</strong> $f : \mathbb{R} \to \mathbb{R}$ <strong>既是单射又是满射，因此是双射（bijective）</strong>：</p>
      <ul>
        <li><strong>单射：</strong> 任取 $x_1, x_2 \in \mathbb{R}$，若 $f(x_1) = f(x_2)$，即 $2x_1 - 3 = 2x_2 - 3$，移项除以 $2$ 得 $x_1 = x_2$。</li>
        <li><strong>满射：</strong> 任取 $y \in \mathbb{R}$，取 $x = \frac{y + 3}{2} \in \mathbb{R}$，代入验证得 $f(x) = 2\cdot\frac{y+3}{2} - 3 = y$。</li>
      </ul>
      <p><strong>3. 反函数及三要素：</strong> 因 $f$ 为双射（命题 1.32），反函数存在，记作 $f^{-1} : \mathbb{R} \to \mathbb{R}$（定义域为 $\mathbb{R}$，陪域为 $\mathbb{R}$），对应法则为 $f^{-1}(y) = \frac{y + 3}{2}$（也可写成自变量记号 $f^{-1}(x) = \frac{x + 3}{2}$）。</p>
      <p><strong>4. 证明 $\phi : \mathbb{N} \to E = \{0, 2, 4, \dots\},\ \phi(n) = 2n$ 为双射：</strong></p>
      <ul>
        <li><strong>良定义（注意 $0 \in \mathbb{N}$！）：</strong> 因 $\mathbb{N} = \{0, 1, 2, \dots\}$，$\phi(0) = 0,\ \phi(1) = 2,\ \dots$ 恰好落在 $E$ 中。</li>
        <li><strong>单射：</strong> 若 $2n_1 = 2n_2$，两边除以 $2$ 得 $n_1 = n_2$。</li>
        <li><strong>满射：</strong> 对任意 $m \in E$，由定义存在 $n \in \mathbb{N}$ 使 $m = 2n = \phi(n)$。故 $\phi$ 为双射，$E$ 为可数无穷集（希尔伯特旅馆直觉：真子集 $E \subsetneq \mathbb{N}$ 依然与 $\mathbb{N}$ 等势！）。 $\square$</li>
      </ul>`,
      keyPointEn: String.raw`Notice why $0 \in \mathbb{N}$ matters in Part 4: because $\mathbb{N} = \{0,1,2,\dots\}$, $n \mapsto 2n$ hits $0$ right away! If a target set starts at $2$ instead (like $\{2,4,6,\dots\}$), use $n \mapsto 2(n+1)$ on $\mathbb{N}$.`,
      keyPointZh: String.raw`第 4 问完美体现了 J1MFC 中 $\mathbb{N}=\{0,1,2,\dots\}$ 的威力：正因 $0 \in \mathbb{N}$，$n \mapsto 2n$ 才能把 $0$ 映到 $0$！若目标集合改为正偶数 $\{2,4,6,\dots\}$，从 $\mathbb{N}$ 出发则应构造 $n \mapsto 2n + 2$。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Supremum / Infimum Justification vs. Attained Extrema",
      titleZh: "题型一：上下确界的两步法严格证明与最值可达性辨析",
      freq: "★★★★★",
      descEn: String.raw`Core focus of <strong>L1 &amp; Week 1 Seminar 1</strong>! To prove $\sup A = s$, you must establish <em>both</em> parts of Def. 1.11: (1) $\forall x \in A,\ x \le s$; and (2) for any $u < s$, exhibit a concrete $x \in A$ with $x > u$ (using the midpoint $\frac{u+s}{2}$ for intervals or the Archimedean property $n > \frac{1}{s-u}$ for sets like $\{1 - 1/n\}$). Then check whether $s \in A$ to decide if $\max A$ exists.`,
      descZh: String.raw`<strong>L1 课件与 Week 1 Seminar 1 头号核心训练！</strong> 证明 $\sup A = s$ 严禁只画图或说“越来越接近 $s$”，必须写齐定义 1.11 的两步：① 证明对一切 $x \in A$ 有 $x \le s$；② 任取 $u < s$，显式构造出一个 $x \in A$ 满足 $x > u$（区间类取中点 $\frac{u+s}{2}$，离散类如 $\{1-1/n\}$ 用阿基米德性质取 $n > \frac{1}{s-u}$）。最后单独检验 $s \in A$ 是否成立以判定 $\max A$。`
    },
    {
      titleEn: "Pattern 2: Image vs. Preimage Asymmetry & Domain-Codomain Surgery",
      titleZh: "题型二：正向像与逆像的不对称性、反函数三要素与复合定义域",
      freq: "★★★★★",
      descEn: String.raw`Highlighted in <strong>Examples 1.24, 1.27, 1.30, Exercises 1.25, 1.39 &amp; L2 Slides 15–20</strong>: watch non-monotone functions like $x^2$ on $[-2, 1]$ (minimum $0$ happens inside the interval, giving $[0,4]$, not $[1,4]$!), remember $f(E \cap F) \subseteq f(E) \cap f(F)$ and $E \subseteq f^{-1}(f(E))$ can be strict when $f$ is not injective, and always state domain and codomain alongside any $f^{-1}$ formula.`,
      descZh: String.raw`<strong>例 1.24、1.27、1.30 与习题 1.25、1.39 及 L2 课件</strong>反复考察：求非单调函数（如 $x^2$ 在 $[-2,1]$ 上）的像集切忌只代端点漏掉内部极值点 $x=0$；牢记非单射下 $f(E\cap F) \subsetneq f(E)\cap f(F)$ 及 $E \subsetneq f^{-1}(f(E))$ 的经典反例；求反函数时必须同时写出定义域与陪域。`
    },
    {
      titleEn: "Pattern 3: Explicit Bijections from ℕ = {0,1,2,...} & Countability Distinctions",
      titleZh: "题型三：从 ℕ = {0,1,2,...} 出发构造显式双射与可数/不可数辨析",
      freq: "★★★★☆",
      descEn: String.raw`Tested via <strong>Prop. 1.36, Thm. 1.38 &amp; Ex. 1.39(4)</strong>: when proving a set $A$ is countably infinite in J1MFC, remember the domain is $\mathbb{N} = \{0, 1, 2, \dots\}$ (check $n = 0$ first!), verify both injectivity and surjectivity (or construct $\phi^{-1}$), and distinguish dense-yet-countable $\mathbb{Q}$ from uncountable intervals $(a,b) \subseteq \mathbb{R}$.`,
      descZh: String.raw`<strong>命题 1.36、定理 1.38 与习题 1.39(4)</strong> 重点题型：在本课程中构造可数无穷双射 $\phi : \mathbb{N} \to A$ 时，第一步先代入 $n = 0$ 检查是否良定义且不漏首项！熟练掌握双边逆映射或奇偶分类法证双射，并严格区分“稠密但可数”的 $\mathbb{Q}$ 与不可数的任何非退化实区间 $(a,b)$。`
    },
    {
      titleEn: "Pattern 4 (2018–2026 Past Exams & Feedback): Monotonicity Proofs Without Differentiation, Graph Constructions & Mathematical Language Clinic",
      titleZh: "题型四（2018–2026 历年真题与考官 Feedback）：单调性与单射证明（禁擅自求导）、作图构造与考官数学语言规范诊所",
      freq: "★★★★★",
      descEn: String.raw`Directly tested in <strong>2024–25 Q1/Q2(a), 2025–26 Q1/Q2(b), 2023–24 Q1(c)/Q3(d)(iii), 2020–21 Q2(e) &amp; 2019–20 Q1(a)</strong>: (1) When proving properties of monotone functions (e.g. "$f$ increasing, $g$ strictly increasing $\implies f+g$ strictly increasing" or "$f$ strictly increasing $\implies f$ injective"), <strong>never assume $f$ is differentiable or write $f'(x) > 0$</strong> (Examiner Feedback 2024–25 &amp; 2025–26 explicitly penalised this—use the order definition $x < y \implies f(x) < f(y)$ directly, and don't just write "therefore" between definitions!). (2) When asked to construct a surjective non-bijective function $g : [0,1] \to [0,1]$ (2023–24 Q1(c)) or prove impossibility when monotonicity + endpoint values conflict with surjectivity (2025–26 Q1(d)(i)), always include a clear sketch when requested! (3) <strong>Mathematical Language Clinic (2024–25 &amp; 2025–26 Generic Feedback):</strong><ul><li><em>Wrong:</em> Writing "since" or "therefore" inside a definition question (Q1(a)/(c)) $\to$ <em>Why wrong:</em> A definition states what a term means; it is not a deduction ("guaranteed to be incorrect" per feedback) $\to$ <em>Right:</em> Use "$f$ is injective if for all $x_1, x_2 \in D$, if $f(x_1) = f(x_2)$ then $x_1 = x_2$."</li><li><em>Wrong:</em> Writing "for $\forall x$", "there $\exists \delta$", or using a bare comma "$|x - x_0| \le \delta,\ |f(x) - l| \le \varepsilon$" $\to$ <em>Why wrong:</em> $\forall$ already means "for all", $\exists$ means "there exists", and a comma hides whether the relation is "and" or "implies" $\to$ <em>Right:</em> Write "for all $x$ ... there exists $\delta > 0$ such that if $|x - x_0| < \delta$, then $|f(x) - l| < \varepsilon$."</li></ul>`,
      descZh: String.raw`<strong>2018–2026 历年真题与官方考官 Feedback 核心考点</strong>（见 2024–25 Q1/Q2(a)、2025–26 Q1/Q2(b)、2023–24 Q1(c)/Q3(d)(iii)、2020–21 Q2(e)）：① 证明单调函数性质（如“递增 $+$ 严格递增 $=$ 严格递增”或“严格递增必单射”）时，<strong>严禁擅自假设函数可导并写 $f'(x) \ge 0, g'(x) > 0$</strong>（2024–25 与 2025–26 考官连续两年重点扣分！单调函数未必可导，且不能只把定义抄一遍写“therefore”，必须取 $x_1 \neq x_2$ 分 $x_1 < x_2$ 与 $x_1 > x_2$ 走完序关系推导）；② 构造 $[0,1] \to [0,1]$ 满射非双射函数（如帐篷函数或 $4x(1-x)$）时务必按要求画图；若单调性与端点值锁死值域子集（如 2025–26 Q1(d)(i) 中 $f:[0,3]\to[1,4]$ 单调且 $f(3)=2$），可直接证不可能满射；③ <strong>考官数学语言规范诊所（2024–25 &amp; 2025–26 Generic Feedback 全卷通用扣分项）：</strong><ul><li><em>错误写法：</em> 在默写定义题（如 Q1(a)/(c)）中写“Since（因为）/ Therefore（所以）” $\to$ <em>为何判错：</em> 定义是规定术语含义而非逻辑推理，考官反馈明确指出“含 since/therefore 的定义必错” $\to$ <em>规范写法：</em> 使用“We say that ... if for all ..., there exists ... such that if ..., then ...”。</li><li><em>错误写法：</em> 混写“for $\forall x$”、“there $\exists \delta$”，或用逗号代替逻辑蕴含“$|x-x_0|\le\delta,\ |f(x)-l|\le\varepsilon$” $\to$ <em>为何判错：</em> 符号与英文单词重复累赘，且逗号无法区分“且（and）”与“则（if...then...）” $\to$ <em>规范写法：</em> 必须完整写出“such that”与“if ... then ...”（或 $\implies$）。</li></ul>`
    }
  ],
  practiceQuestions: []
};

CourseHub.data("mfc").ch1.practiceQuestions = [
  {
    id: "mfc-ch1-q1",
    type: "tf",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · L1 Slide 6 & Sec. 1.3 Quantifier Order",
    sourceTagZh: "强化改编题 · L1 第 6 页板书量词顺序与有界性辨析",
    questionEn: String.raw`<p>Let $A$ be a non-empty subset of $\mathbb{R}$. Determine whether each statement is <strong>True</strong> or <strong>False</strong> (justify briefly or give a counterexample):</p>
    <ol>
      <li>The condition "$\forall x \in A,\ \exists M \in \mathbb{R} \text{ such that } x \le M$" is equivalent to "$A$ is bounded above".</li>
      <li>If $\sup A$ exists in $\mathbb{R}$ and $\sup A \in A$, then $\max A$ exists and equals $\sup A$.</li>
      <li>Every non-empty subset $A \subseteq \mathbb{Q}$ that is bounded above in $\mathbb{R}$ has a least upper bound <em>belonging to $\mathbb{Q}$</em>.</li>
    </ol>`,
    questionZh: String.raw`<p>设 $A$ 为 $\mathbb{R}$ 的非空子集。判断下列命题的<strong>真假（True / False）</strong>，并简要说明理由或举出反例：</p>
    <ol>
      <li>条件“$\forall x \in A,\ \exists M \in \mathbb{R} \text{ 使得 } x \le M$”等价于“$A$ 有上界（bounded above）”。</li>
      <li>若 $\sup A \in \mathbb{R}$ 存在且 $\sup A \in A$，则最大值 $\max A$ 存在且等于 $\sup A$。</li>
      <li>$\mathbb{Q}$ 的任何在 $\mathbb{R}$ 中有上界的非空子集 $A$，都存在<strong>属于 $\mathbb{Q}$ 的</strong>最小上界。</li>
    </ol>`,
    hintEn: String.raw`In (1), compare whether $M$ is chosen uniformly before $x$ or allowed to depend on $x$ on an unbounded subset of $\mathbb{R}$. In (2), check Definition 1.10 directly. In (3), test a bounded subset of $\mathbb{Q}$ whose supremum in $\mathbb{R}$ is irrational.`,
    hintZh: String.raw`第 (1) 问对比 $M$ 是先于 $x$ 一致固定还是允许随 $x$ 变化（可在无界实数子集上检验）；第 (2) 问直接核对最大值定义 1.10；第 (3) 问考察在 $\mathbb{R}$ 中上确界为无理数的有界有理数子集。`,
    answerShortEn: String.raw`1: False, 2: True, 3: False`,
    answerShortZh: String.raw`1：假（False），2：真（True），3：假（False）`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Compare the quantifier order $\forall x\,\exists M$ vs. $\exists M\,\forall x$ in Def. 1.9, check membership $\sup A \in A$ in Def. 1.10, and test the rational gap at $\sqrt{2}$ for completeness.</p>
    <ol>
      <li><strong>False:</strong> Swapping $\exists M\ \forall x$ into $\forall x\ \exists M$ lets $M$ change with $x$. Take $A = \mathbb{R}$: for each $x \in \mathbb{R}$, choosing $M = x \in \mathbb{R}$ gives $x \le M$, yet $\mathbb{R}$ is not bounded above! Boundedness requires one uniform $M$ chosen <em>before</em> $x$.</li>
      <li><strong>True:</strong> By definition of supremum, $\forall x \in A,\ x \le \sup A$. Together with the hypothesis $\sup A \in A$, Definition 1.10 directly says $\sup A = \max A$.</li>
      <li><strong>False:</strong> Let $A = \{q \in \mathbb{Q} : q > 0 \text{ and } q^2 < 2\}$ ($1 \in A$, bounded above by $2$). In $\mathbb{R}$, $\sup A = \sqrt{2} \notin \mathbb{Q}$, so $A$ has no least upper bound inside $\mathbb{Q}$ (completeness is a property of $\mathbb{R}$, not $\mathbb{Q}$).</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> A uniform bound must be chosen before the element ($\exists M\,\forall x$), and $\sup A$ is a maximum iff $\sup A \in A$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 对照定义 1.9 辨析量词顺序 $\forall x\,\exists M$ 与 $\exists M\,\forall x$，由定义 1.10 检验 $\sup A \in A$，并利用 $\sqrt{2} \notin \mathbb{Q}$ 检验有理数集的不完备性。</p>
    <ol>
      <li><strong>False（假）：</strong> 颠倒量词后 $M$ 可以随 $x$ 变化！反例：取 $A = \mathbb{R}$，对每个 $x \in \mathbb{R}$ 只需取 $M = x$ 即满足 $x \le M$，但 $\mathbb{R}$ 显然无上界（这正是 L1 Slide 6 专门指出的典型错误）。</li>
      <li><strong>True（真）：</strong> 由上确界定义知 $\forall x \in A,\ x \le \sup A$；又已知 $\sup A \in A$，完全符合定义 1.10 中最大值的两条要求，故 $\max A = \sup A$。</li>
      <li><strong>False（假）：</strong> 反例取 $A = \{q \in \mathbb{Q} : q > 0,\ q^2 < 2\}$。它在 $\mathbb{R}$ 中的最小上界为 $\sqrt{2} \notin \mathbb{Q}$，而在 $\mathbb{Q}$ 内部不存在最小上界（实数轴完备，有理数轴有“孔洞”）。</li>
    </ol>
    <p><em><strong>方法总结：</strong> 一致上界必须先固定 $M$ 再遍历 $x$（$\exists M\,\forall x$），且上确界成为最大值当且仅当它属于原集合。</em></p>`
  },
  {
    id: "mfc-ch1-q2",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Example 1.13 & Week 1 Seminar 1",
    sourceTagZh: "强化改编题 · 讲义例 1.13 与 Seminar 1 阿基米德确界证明",
    questionEn: String.raw`<p>Consider the set $S = \left\{2 + \frac{3}{n + 1} : n \in \mathbb{N}\right\}$, where $\mathbb{N} = \{0, 1, 2, \dots\}$.</p>
    <ol>
      <li>Find $\sup S$ and $\max S$ (if it exists), justifying your answer.</li>
      <li>Prove directly from Definition 1.11 and the Archimedean property that $\inf S = 2$, and explain why $\min S$ does not exist.</li>
    </ol>`,
    questionZh: String.raw`<p>设集合 $S = \left\{2 + \frac{3}{n + 1} : n \in \mathbb{N}\right\}$，其中遵循本课程约定 $\mathbb{N} = \{0, 1, 2, \dots\}$。</p>
    <ol>
      <li>求 $\sup S$ 与 $\max S$（若存在），并说明理由。</li>
      <li>根据定义 1.11 与阿基米德性质严格证明 $\inf S = 2$，并说明为何 $\min S$ 不存在。</li>
    </ol>`,
    hintEn: String.raw`Remember $n = 0$ is the smallest index in $\mathbb{N}$! For $\inf S = 2$, take an arbitrary $\ell > 2$ and solve $2 + \frac{3}{n+1} < \ell$ for $n$.`,
    hintZh: String.raw`切记 $\mathbb{N}$ 从 $n = 0$ 开始！证 $\inf S = 2$ 时，任取 $\ell > 2$，解出使 $2 + \frac{3}{n+1} < \ell$ 成立的正整数 $n+1$。`,
    answerShortEn: String.raw`$\sup S = \max S = 5$ (at $n=0$); $\inf S = 2$, no minimum.`,
    answerShortZh: String.raw`$\sup S = \max S = 5$（在 $n=0$ 处取到）；$\inf S = 2$，无最小值。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Since $n \mapsto 2 + \frac{3}{n+1}$ is strictly decreasing on $\mathbb{N} = \{0, 1, 2, \dots\}$, its maximum occurs at the initial index $n = 0$, while its infimum $2$ is verified via the two-part Definition 1.11 and the Archimedean property.</p>
    <p><strong>1. Supremum and Maximum:</strong> For every $n \in \mathbb{N} = \{0, 1, 2, \dots\}$, we have $n + 1 \ge 1$, so $\frac{3}{n+1} \le 3$ and thus $2 + \frac{3}{n+1} \le 5$. Moreover, setting $n = 0 \in \mathbb{N}$ gives $2 + \frac{3}{0+1} = 5 \in S$. Hence $\max S = \sup S = 5$.</p>
    <p><strong>2. Proof that $\inf S = 2$ and $\min S$ does not exist:</strong></p>
    <ol>
      <li><strong>Step 1 ($2$ is a lower bound — by positivity):</strong> For all $n \in \mathbb{N}$, $\frac{3}{n+1} > 0$, so $2 + \frac{3}{n+1} > 2$. Thus $2$ is a lower bound of $S$, and $2 \notin S$.</li>
      <li><strong>Step 2 (No $\ell > 2$ is a lower bound — by the Archimedean property):</strong> Let $\ell > 2$, so $\ell - 2 > 0$. By the Archimedean property, choose $k \in \mathbb{Z}_+$ with $k > \frac{3}{\ell - 2}$, and set $n = k - 1 \in \mathbb{N}$ (so $n + 1 = k$). Since $n + 1 > 0$ and $\ell - 2 > 0$, rearranging gives $\frac{3}{n+1} < \ell - 2$, hence $2 + \frac{3}{n+1} < \ell$. This element of $S$ is strictly below $\ell$, so $\ell$ is not a lower bound. By Definition 1.11, $\inf S = 2$.</li>
      <li><strong>Step 3 (Non-existence of minimum — by Definition 1.10):</strong> Since $\inf S = 2 \notin S$, $\min S$ does not exist. $\square$</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> Always check $n = 0$ first under J1MFC's convention $0 \in \mathbb{N}$, and prove $\inf S = i$ in two steps: (i) $i$ is a lower bound; (ii) for any $\ell > i$, use the Archimedean property to exhibit an element of $S$ strictly below $\ell$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 映射 $n \mapsto 2 + \frac{3}{n+1}$ 在 $\mathbb{N} = \{0, 1, 2, \dots\}$ 上严格递减，故首项 $n = 0$ 处取到最大值；下确界 $\inf S = 2$ 则按定义 1.11 分“是下界”与“阿基米德性质反超任意 $\ell > 2$”两步证明。</p>
    <p><strong>1. 求上确界与最大值（注意 $0 \in \mathbb{N}$！）：</strong> 对任意 $n \in \mathbb{N} = \{0, 1, 2, \dots\}$，均有 $n + 1 \ge 1 \implies \frac{3}{n+1} \le 3 \implies 2 + \frac{3}{n+1} \le 5$；且当 $n = 0$ 时，$2 + \frac{3}{1} = 5 \in S$。（若误以为 $\mathbb{N}$ 从 $1$ 开始则会错算成 $7/2$！）故 $\max S = \sup S = 5$。</p>
    <p><strong>2. 严格证明 $\inf S = 2$ 且无最小值：</strong></p>
    <ol>
      <li><strong>第一步（先证 $2$ 是下界 —— 依据不等式保号性）：</strong> 对一切 $n \in \mathbb{N}$，$\frac{3}{n+1} > 0 \implies 2 + \frac{3}{n+1} > 2$，故 $2$ 是下界且 $2 \notin S$。</li>
      <li><strong>第二步（再证任何 $\ell > 2$ 都不是下界 —— 依据阿基米德性质）：</strong> 任取 $\ell > 2$，则 $\ell - 2 > 0$。由阿基米德性质，存在 $k \in \mathbb{Z}_+$ 使得 $k > \frac{3}{\ell - 2}$。令 $n = k - 1 \in \mathbb{N}$，则 $n + 1 = k > \frac{3}{\ell - 2}$，变形得 $2 + \frac{3}{n+1} < \ell$。这表明 $S$ 中存在严格小于 $\ell$ 的元素，故 $\ell$ 不是下界。由定义 1.11 知 $\inf S = 2$。</li>
      <li><strong>第三步（判定最小值 —— 依据定义 1.10）：</strong> 由于 $\inf S = 2 \notin S$，故 $S$ 不存在最小值 $\min S$。 $\square$</li>
    </ol>
    <p><em><strong>方法总结：</strong> 在本课程 $0 \in \mathbb{N}$ 约定下务必先检验 $n = 0$；证明确界严格遵循“先证是界，再用阿基米德性质证最紧”的两步法。</em></p>`
  },
  {
    id: "mfc-ch1-q3",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · Sec. 1.5 Distance & Triangle Inequalities",
    sourceTagZh: "强化改编题 · 1.5 节绝对值不等式与反向三角不等式放缩",
    questionEn: String.raw`<p>(a) Express $A = \{x \in \mathbb{R} : |3x - 6| < 9\}$ and $B = \{x \in \mathbb{R} : |2 - x| \le 3\}$ as intervals, and find $A \setminus B$.</p>
    <p>(b) Suppose $x \in \mathbb{R}$ satisfies $|x - 5| < 2$. Using the triangle and reverse triangle inequalities, find explicit constants $m, M > 0$ such that $m < |x + 1| < M$ and hence an upper bound for $\left|\frac{1}{x + 1}\right|$.</p>`,
    questionZh: String.raw`<p>(a) 将集合 $A = \{x \in \mathbb{R} : |3x - 6| < 9\}$ 与 $B = \{x \in \mathbb{R} : |2 - x| \le 3\}$ 表示为区间，并求差集 $A \setminus B$。</p>
    <p>(b) 设实数 $x$ 满足 $|x - 5| < 2$。利用三角不等式与反向三角不等式求出显式正常数 $m, M > 0$ 使得 $m < |x + 1| < M$，进而给出 $\left|\frac{1}{x + 1}\right|$ 的严格上界。</p>`,
    hintEn: String.raw`In (b), rewrite $x + 1$ in terms of the known displacement $(x - 5)$ by adding a constant, then apply Proposition 1.17 and Corollary 1.19.`,
    hintZh: String.raw`第 (b) 问将目标式 $x + 1$ 向已知中心 $5$ 配凑成 $(x - 5)$ 加常数的形式，再分别套用三角不等式（命题 1.17）与反向三角不等式（推论 1.19）。`,
    answerShortEn: String.raw`(a) $A = (-1, 5)$, $B = [-1, 5]$, $A \setminus B = \varnothing$; (b) $4 < |x+1| < 8$, so $\left|\frac{1}{x+1}\right| < \frac{1}{4}$.`,
    answerShortZh: String.raw`(a) $A = (-1, 5)$，$B = [-1, 5]$，$A \setminus B = \varnothing$；(b) $4 < |x+1| < 8$，故 $\left|\frac{1}{x+1}\right| < \frac{1}{4}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Convert absolute-value inequalities into centred distance intervals $|x - a| < r$, and pivot $x + 1 = 6 + (x - 5)$ around $x = 5$ to apply both triangle inequalities.</p>
    <p><strong>(a)</strong> $|3x - 6| < 9 \iff 3|x - 2| < 9 \iff |x - 2| < 3 \iff x \in (-1, 5)$, so $A = (-1, 5)$. Next, $|2 - x| = |x - 2| \le 3 \iff x \in [-1, 5]$, so $B = [-1, 5]$. Since $A \subseteq B$, we get $A \setminus B = \varnothing$ (whereas $B \setminus A = \{-1, 5\}$).</p>
    <p><strong>(b)</strong> Write $x + 1 = 6 + (x - 5)$. By Proposition 1.17 and Corollary 1.19:</p>
    $$|x + 1| = |6 + (x - 5)| \le 6 + |x - 5| < 6 + 2 = 8,$$
    $$|x + 1| = |6 - (5 - x)| \ge 6 - |5 - x| = 6 - |x - 5| > 6 - 2 = 4.$$
    <p>Thus $4 < |x + 1| < 8$ ($m = 4, M = 8$). Taking reciprocals of positive quantities reverses the inequality: $\left|\frac{1}{x+1}\right| = \frac{1}{|x+1|} < \frac{1}{4}$.</p>
    <p><em><strong>Method Takeaway:</strong> To bound $|x - b|$ when $|x - a| < r$ is known, split $x - b = (a - b) + (x - a)$: the Triangle Inequality gives the upper bound $|a - b| + r$, and the Reverse Triangle Inequality gives the positive lower bound $|a - b| - r$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 将绝对值不等式化为标准中心距离 $|x - a| < r$；在 (b) 中将 $x + 1$ 围绕已知中心 $5$ 拆写为 $6 + (x - 5)$，再用三角不等式与反向三角不等式双向锁界。</p>
    <p><strong>(a)</strong> $|3x - 6| < 9 \iff |x - 2| < 3 \iff x \in (-1, 5)$，即 $A = (-1, 5)$。又 $|2 - x| = |x - 2| \le 3 \iff x \in [-1, 5]$，即 $B = [-1, 5]$。因为 $A \subseteq B$，所以 $A \setminus B = \varnothing$（顺便注意 $B \setminus A = \{-1, 5\}$）。</p>
    <p><strong>(b)</strong> 将目标式向已知中心 $5$ 配凑：$x + 1 = 6 + (x - 5)$。同时运用三角不等式（给上界）与反向三角不等式（给正下界）：</p>
    $$|x + 1| \le 6 + |x - 5| < 6 + 2 = 8, \qquad |x + 1| \ge 6 - |x - 5| > 6 - 2 = 4.$$
    <p>故 $4 < |x + 1| < 8$（取 $m = 4,\ M = 8$）。因 $|x+1| > 4 > 0$，取倒数立得 $\left|\frac{1}{x+1}\right| < \frac{1}{4}$——这正是第 2、3 章证明商的极限与 $\varepsilon$–$\delta$ 放缩分母时的标准动作！</p>
    <p><em><strong>方法总结：</strong> 已知 $|x - a| < r$ 时，通过恒等变形 $x - b = (a - b) + (x - a)$，用三角不等式求分子上界、用反向三角不等式求分母正下界。</em></p>`
  },
  {
    id: "mfc-ch1-q4",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · L2 Slide 15 & Def. 1.23 Image/Preimage Laws",
    sourceTagZh: "强化改编题 · L2 第 15 页逆像陷阱与像/逆像恒等式辨析",
    questionEn: String.raw`<p>Let $f : A \to B$ be an arbitrary function, $E \subseteq A$, and $U, V \subseteq B$. Decide whether each statement is <strong>True</strong> or <strong>False</strong> (prove if True, give a concrete counterexample if False):</p>
    <ol>
      <li>$f^{-1}(U \cap V) = f^{-1}(U) \cap f^{-1}(V)$.</li>
      <li>$f^{-1}(f(E)) = E$.</li>
      <li>$f(f^{-1}(U)) = U$.</li>
    </ol>`,
    questionZh: String.raw`<p>设 $f : A \to B$ 为任意函数，$E \subseteq A$，$U, V \subseteq B$。判断下列命题真假（若为真请给出证明，若为假请给出具体反例）：</p>
    <ol>
      <li>$f^{-1}(U \cap V) = f^{-1}(U) \cap f^{-1}(V)$。</li>
      <li>$f^{-1}(f(E)) = E$。</li>
      <li>$f(f^{-1}(U)) = U$。</li>
    </ol>`,
    hintEn: String.raw`Unpack Definition 1.23 ($x \in f^{-1}(\cdot) \iff f(x) \in \cdot$) in each part, and test whether non-injectivity or non-surjectivity of $f$ can break one direction of inclusion.`,
    hintZh: String.raw`逐题展开逆像定义 1.23（$x \in f^{-1}(\cdot) \iff f(x) \in \cdot$），并检验当 $f$ 不是单射或不是满射时双向包含中的哪一侧可能失效。`,
    answerShortEn: String.raw`1: True; 2: False (only $E \subseteq f^{-1}(f(E))$ holds); 3: False (only $f(f^{-1}(U)) \subseteq U$ holds).`,
    answerShortZh: String.raw`1：真（True）；2：假（仅 $E \subseteq f^{-1}(f(E))$ 成立）；3：假（仅 $f(f^{-1}(U)) \subseteq U$ 成立）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Preimages preserve all boolean set operations because $f(x)$ is a single element of $B$, whereas composing $f^{-1}$ and $f$ on sets loses information whenever $f$ fails to be injective or surjective.</p>
    <p><strong>1. True! Proof:</strong> For any $x \in A$,
    $$x \in f^{-1}(U \cap V) \iff f(x) \in U \cap V \iff (f(x) \in U \text{ and } f(x) \in V) \iff x \in f^{-1}(U) \cap f^{-1}(V).$$
    Unlike forward images, preimages commute with intersections for <em>every</em> function!</p>
    <p><strong>2. False! Counterexample (L2 Slide 15):</strong> Let $f : \mathbb{R} \to \mathbb{R},\ f(x) = x^2$ and $E = [-2, 1]$ (or simply $E = \{1\}$). For $E = \{1\}$, $f(E) = \{1\}$, so $f^{-1}(f(E)) = f^{-1}(\{1\}) = \{-1, 1\} \neq \{1\}$. (In general only $E \subseteq f^{-1}(f(E))$ holds, with equality for all $E$ iff $f$ is injective.)</p>
    <p><strong>3. False! Counterexample:</strong> Again let $f : \mathbb{R} \to \mathbb{R},\ f(x) = x^2$, and take $U = [-1, 1]$. Then $f^{-1}([-1, 1]) = [-1, 1]$, so $f(f^{-1}(U)) = f([-1, 1]) = [0, 1] \neq [-1, 1]$ because negative numbers in $U$ are outside the range of $f$. (In general $f(f^{-1}(U)) = U \cap f(A) \subseteq U$, with equality for all $U$ iff $f$ is surjective.)</p>
    <p><em><strong>Method Takeaway:</strong> $f : \mathbb{R} \to \mathbb{R},\ f(x) = x^2$ is the universal counterexample for set-level image/preimage identities when injectivity or surjectivity is absent.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 逆像对集合交、并、补恒保等号，而“先像后逆像”与“先逆像后像”则分别受制于单射性与满射性。</p>
    <p><strong>1. True（真）！证明：</strong> 对任意 $x \in A$，利用充要变形：
    $$x \in f^{-1}(U \cap V) \iff f(x) \in U \cap V \iff (f(x) \in U \text{ 且 } f(x) \in V) \iff x \in f^{-1}(U) \cap f^{-1}(V).$$
    逆像在交集上永远严格相等，完全不需要单射假设！</p>
    <p><strong>2. False（假）！反例（L2 第 15 页课堂板书）：</strong> 设 $f : \mathbb{R} \to \mathbb{R},\ f(x) = x^2$，取 $E = [-2, 1]$，则 $f(E) = [0, 4]$，而 $f^{-1}(f(E)) = [-2, 2] \neq [-2, 1]$（或更简单取 $E=\{1\}$ 得 $f^{-1}(f(E))=\{-1,1\}\neq\{1\}$）。一般仅有 $E \subseteq f^{-1}(f(E))$，对一切 $E$ 取等号当且仅当 $f$ 为单射。</p>
    <p><strong>3. False（假）！反例：</strong> 仍取 $f : \mathbb{R} \to \mathbb{R},\ f(x) = x^2$，令 $U = [-1, 1]$。则 $f^{-1}(U) = [-1, 1]$，但再求正向像只得到 $f([-1, 1]) = [0, 1] \neq [-1, 1]$（负数部分根本没有原像！）。一般恒有 $f(f^{-1}(U)) = U \cap f(A) \subseteq U$，对一切 $U$ 取等号当且仅当 $f$ 为满射。</p>
    <p><em><strong>方法总结：</strong> 牢记 $E \subseteq f^{-1}(f(E))$（单射时取等）与 $f(f^{-1}(U)) \subseteq U$（满射时取等），并用 $f(x) = x^2$ 快速构造反例。</em></p>`
  },
  {
    id: "mfc-ch1-q5",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 1.6 & 1.8 Natural Domains of Composites",
    sourceTagZh: "强化改编题 · 1.6 与 1.8 节复合初等函数自然定义域",
    questionEn: String.raw`<p>Remembering that $\log u$ in J1MFC denotes the natural logarithm on $(0, \infty)$, find the natural real domain (expressed as an interval or union of intervals) of each expression:</p>
    <p>(a) $h_1(x) = \log(4 - x^2)$ &emsp;&emsp; (b) $h_2(x) = \frac{1}{\log(x - 1)}$ &emsp;&emsp; (c) $h_3(x) = \sqrt{1 - \log x}$</p>`,
    questionZh: String.raw`<p>牢记本课程中 $\log u$ 表示定义域为 $(0, \infty)$ 的自然对数。求下列初等表达式的自然实定义域（写成区间或区间的并）：</p>
    <p>(a) $h_1(x) = \log(4 - x^2)$ &emsp;&emsp; (b) $h_2(x) = \frac{1}{\log(x - 1)}$ &emsp;&emsp; (c) $h_3(x) = \sqrt{1 - \log x}$</p>`,
    hintEn: String.raw`Check EVERY layer: (a) $\log(\text{inside})$ needs $\text{inside} > 0$; (b) also forbid $\log(x-1) = 0$; (c) both $x > 0$ AND $1 - \log x \ge 0$!`,
    hintZh: String.raw`由内向外逐层列约束：(a) 对数真数 $> 0$；(b) 额外要求分母 $\log(x-1) \neq 0$；(c) 既要真数 $x > 0$，又要根号内 $1 - \log x \ge 0$！`,
    answerShortEn: String.raw`(a) $(-2, 2)$; (b) $(1, 2) \cup (2, \infty)$; (c) $(0, e]$.`,
    answerShortZh: String.raw`(a) $(-2, 2)$；(b) $(1, 2) \cup (2, \infty)$；(c) $(0, e]$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Intersect the domain constraints of every operation from the innermost expression outward ($\log u$ requires $u > 0$, even roots $\sqrt{w}$ require $w \ge 0$, and denominators require $\neq 0$).</p>
    <ul>
      <li><strong>(a)</strong> $\log(4 - x^2)$ requires $4 - x^2 > 0 \iff x^2 < 4 \iff |x| < 2 \iff x \in (-2, 2)$.</li>
      <li><strong>(b)</strong> $\frac{1}{\log(x-1)}$ requires both $x - 1 > 0$ (for $\log$) and $\log(x - 1) \neq 0$ (for division). Since $\log u = 0 \iff u = 1$, we need $x > 1$ and $x - 1 \neq 1$ (i.e. $x \neq 2$), giving $(1, \infty) \setminus \{2\} = (1, 2) \cup (2, \infty)$.</li>
      <li><strong>(c)</strong> $\sqrt{1 - \log x}$ requires $x > 0$ (inner $\log$) and $1 - \log x \ge 0 \iff \log x \le 1$. Since $\exp$ is strictly increasing on $\mathbb{R}$, $\log x \le 1 \iff x \le e^1 = e$. Intersecting with $x > 0$ gives $(0, e]$.</li>
    </ul>
    <p><em><strong>Method Takeaway:</strong> In composite expressions $(f \circ g)(x)$, always write down both $x \in \operatorname{dom}(g)$ and $g(x) \in \operatorname{dom}(f)$ before solving.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 由内向外逐层列出每一步运算的合法条件（对数真数 $>0$、偶次根号内 $\ge 0$、分母 $\neq 0$），再求交集。</p>
    <ul>
      <li><strong>(a)</strong> 对数真数严格大于零：$4 - x^2 > 0 \iff x^2 < 4 \iff |x| < 2$，定义域为 $(-2, 2)$。</li>
      <li><strong>(b)</strong> 同时满足真数 $x - 1 > 0$ 与分母 $\log(x - 1) \neq 0$。注意 $\log u = 0 \iff u = 1 \iff x = 2$！故定义域为 $(1, \infty) \setminus \{2\} = (1, 2) \cup (2, \infty)$。</li>
      <li><strong>(c)</strong> 内层对数要求 $x > 0$，外层偶次根号要求 $1 - \log x \ge 0 \iff \log x \le 1$。利用 $e^u$ 在 $\mathbb{R}$ 上严格递增两边取指数，得 $x \le e$。与 $x > 0$ 求交集得左开右闭区间 $(0, e]$（切勿漏掉 $x > 0$ 写成 $(-\infty, e]$！）。</li>
    </ul>
    <p><em><strong>方法总结：</strong> 求复合函数 $(f \circ g)(x)$ 的自然定义域时，必须同时联立内层定义域 $x \in \operatorname{dom}(g)$ 与外层约束 $g(x) \in \operatorname{dom}(f)$。</em></p>`
  },
  {
    id: "mfc-ch1-q6",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 1.7 Strict Monotonicity, Bijection & Inverse",
    sourceTagZh: "强化改编题 · 1.7 节严格单调性证单射、值域配对与反函数求解",
    questionEn: String.raw`<p>Define $f : (-1, \infty) \to (-\infty, 2)$ by $f(x) = 2 - \frac{4}{x + 1}$.</p>
    <ol>
      <li>Prove directly from Definition 1.33 that $f$ is strictly increasing on $(-1, \infty)$, and deduce that $f$ is injective.</li>
      <li>Prove that $f$ is surjective onto $(-\infty, 2)$, and find the inverse function $f^{-1}$ (stating its domain, codomain, and formula).</li>
    </ol>`,
    questionZh: String.raw`<p>设函数 $f : (-1, \infty) \to (-\infty, 2)$ 定义为 $f(x) = 2 - \frac{4}{x + 1}$。</p>
    <ol>
      <li>直接根据定义 1.33 证明 $f$ 在 $(-1, \infty)$ 上严格递增，并由此推出 $f$ 是单射。</li>
      <li>证明 $f$ 到陪域 $(-\infty, 2)$ 是满射，并写出反函数 $f^{-1}$ 的定义域、陪域与解析式。</li>
    </ol>`,
    hintEn: String.raw`Take $-1 < x_1 < x_2$, so $0 < x_1 + 1 < x_2 + 1$, and track how reciprocals and negation flip inequalities!`,
    hintZh: String.raw`任取 $-1 < x_1 < x_2$，先得 $0 < x_1 + 1 < x_2 + 1$，注意取正数倒数翻转一次不等号、乘以 $-4$ 再翻转一次不等号！`,
    answerShortEn: String.raw`Strictly increasing $\implies$ injective; $f^{-1} : (-\infty, 2) \to (-1, \infty)$ given by $f^{-1}(y) = \frac{4}{2 - y} - 1 = \frac{y + 2}{2 - y}$.`,
    answerShortZh: String.raw`严格递增故单射；反函数为 $f^{-1} : (-\infty, 2) \to (-1, \infty)$，$f^{-1}(y) = \frac{4}{2 - y} - 1 = \frac{y + 2}{2 - y}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Track inequality reversals step-by-step on $0 < x_1 + 1 < x_2 + 1$ to establish strict monotonicity (and hence injectivity), then solve $f(x) = y$ for $x$ and verify $x \in (-1, \infty)$ whenever $y \in (-\infty, 2)$.</p>
    <p><strong>1. Strict monotonicity &amp; injectivity:</strong> Let $x_1, x_2 \in (-1, \infty)$ with $x_1 < x_2$. Then $0 < x_1 + 1 < x_2 + 1$. Taking reciprocals of positive numbers reverses the inequality: $\frac{1}{x_1 + 1} > \frac{1}{x_2 + 1}$. Multiplying by $-4 < 0$ reverses it again: $-\frac{4}{x_1 + 1} < -\frac{4}{x_2 + 1}$, and adding $2$ yields $f(x_1) < f(x_2)$. Thus $f$ is strictly increasing. If $x_1 \neq x_2$, either $x_1 < x_2$ ($f(x_1) < f(x_2)$) or $x_2 < x_1$ ($f(x_2) < f(x_1)$), so $f(x_1) \neq f(x_2)$; hence $f$ is injective.</p>
    <p><strong>2. Surjectivity &amp; inverse:</strong> Let $y \in (-\infty, 2)$, so $2 - y > 0$. Solving $2 - \frac{4}{x + 1} = y$ gives $\frac{4}{x + 1} = 2 - y \iff x + 1 = \frac{4}{2 - y} \iff x = \frac{4}{2 - y} - 1 = \frac{y + 2}{2 - y}$. Since $2 - y > 0$, we have $\frac{4}{2 - y} > 0$, so $x > -1$, confirming $x \in (-1, \infty)$! Substituting back checks $f(x) = 2 - \frac{4}{4/(2-y)} = y$. Thus $f$ is bijective, and by Proposition 1.32 its inverse is $f^{-1} : (-\infty, 2) \to (-1, \infty)$, $f^{-1}(y) = \frac{y + 2}{2 - y}$. $\square$</p>
    <p><em><strong>Method Takeaway:</strong> Solving $f(x) = y$ for $x = g(y)$ proves surjectivity only after you verify that $y \in B \implies g(y) \in A$; that same $g : B \to A$ is then the inverse $f^{-1}$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 在正数域 $0 < x_1 + 1 < x_2 + 1$ 上逐步追踪倒数与负号的不等号方向以证严格递增；解出 $x = g(y)$ 后务必核验当 $y < 2$ 时 $x > -1$ 落在原定义域内。</p>
    <p><strong>1. 严格递增与单射性：</strong> 任取 $x_1, x_2 \in (-1, \infty)$ 且 $x_1 < x_2$，则 $0 < x_1 + 1 < x_2 + 1$。正数取倒数变号得 $\frac{1}{x_1+1} > \frac{1}{x_2+1}$，同乘负数 $-4$ 再次变号得 $-\frac{4}{x_1+1} < -\frac{4}{x_2+1}$，两边加 $2$ 得 $f(x_1) < f(x_2)$，故 $f$ 在 $(-1, \infty)$ 上严格递增。由严格单调性立知：只要 $x_1 \neq x_2$ 必有 $f(x_1) \neq f(x_2)$，因此 $f$ 为单射。</p>
    <p><strong>2. 满射性与反函数三要素：</strong> 任取 $y \in (-\infty, 2)$，则 $2 - y > 0$。解方程 $2 - \frac{4}{x+1} = y$ 得 $x + 1 = \frac{4}{2-y} \implies x = \frac{4}{2-y} - 1 = \frac{y+2}{2-y}$。<strong>关键定义域核验：</strong> 因 $2 - y > 0$，有 $\frac{4}{2-y} > 0$，故 $x > -1$ 确实落在原定义域 $(-1, \infty)$ 内！代回立得 $f(x) = y$，故 $f$ 为满射（从而是双射）。由命题 1.32，反函数为 $f^{-1} : (-\infty, 2) \to (-1, \infty)$，$f^{-1}(y) = \frac{y + 2}{2 - y}$。 $\square$</p>
    <p><em><strong>方法总结：</strong> 反解出 $x = g(y)$ 后必须验证 $y \in B \implies g(y) \in A$ 才算证完满射，且 $f^{-1} : B \to A$ 的定义域与陪域需与原函数对调写明。</em></p>`
  },
  {
    id: "mfc-ch1-q7",
    type: "mcq",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · Example 1.30 & Example 1.34 Function Identity",
    sourceTagZh: "强化改编题 · 例 1.30 与例 1.34 函数相等与双射三要素判定",
    questionEn: String.raw`<p>Which ONE of the following statements about functions in J1MFC is <strong>correct</strong>?</p>
    <ul>
      <li><strong>(A)</strong> The functions $f(x) = \frac{x^2 - 4}{x - 2}$ (with its natural real domain) and $g(x) = x + 2$ (on $\mathbb{R}$) are the exact same function.</li>
      <li><strong>(B)</strong> $p : (-\infty, 0] \to [0, \infty)$ defined by $p(x) = x^2$ is bijective, with inverse $p^{-1}(y) = -\sqrt{y}$.</li>
      <li><strong>(C)</strong> $q : \mathbb{R} \to [-1, 1]$ defined by $q(x) = \sin x$ is bijective because its range equals its codomain $[-1, 1]$.</li>
      <li><strong>(D)</strong> If a function $f : A \to B$ is not bijective, then the notation $f^{-1}(F)$ for a subset $F \subseteq B$ is undefined.</li>
    </ul>`,
    questionZh: String.raw`<p>关于本课程中函数的概念，下列哪一项叙述是<strong>完全正确</strong>的？</p>
    <ul>
      <li><strong>(A)</strong> 自然定义域下的 $f(x) = \frac{x^2 - 4}{x - 2}$ 与定义在 $\mathbb{R}$ 上的 $g(x) = x + 2$ 是同一个函数。</li>
      <li><strong>(B)</strong> $p : (-\infty, 0] \to [0, \infty),\ p(x) = x^2$ 是双射，且其反函数为 $p^{-1}(y) = -\sqrt{y}$。</li>
      <li><strong>(C)</strong> $q : \mathbb{R} \to [-1, 1],\ q(x) = \sin x$ 因为值域恰好等于陪域 $[-1, 1]$，所以是双射。</li>
      <li><strong>(D)</strong> 若函数 $f : A \to B$ 不是双射，则对子集 $F \subseteq B$ 的逆像记号 $f^{-1}(F)$ 没有意义。</li>
    </ul>`,
    hintEn: String.raw`Check domain equality in (A), negative branch sign in (B), injectivity of $\sin x$ in (C), and Definition 1.23 in (D)!`,
    hintZh: String.raw`逐项排查：(A) 定义域是否含 $2$？(B) 负半轴平方根符号？(C) $\sin 0 = \sin \pi$ 是否单射？(D) 集合逆像是否要求可逆？`,
    answerShortEn: String.raw`(B)`,
    answerShortZh: String.raw`(B)`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Test each option against the three components of a function (domain, codomain, rule) and Proposition 1.32.</p>
    <p><strong>Correct choice: (B).</strong></p>
    <ul>
      <li><strong>Why (B) is true:</strong> On $(-\infty, 0]$, $p(x) = x^2$ is strictly decreasing ($x_1 < x_2 \le 0 \implies x_1^2 > x_2^2$), hence injective; for every $y \in [0, \infty)$, $x = -\sqrt{y} \in (-\infty, 0]$ satisfies $(-\sqrt{y})^2 = y$, so $p$ is surjective and $p^{-1}(y) = -\sqrt{y}$.</li>
      <li><strong>Why (A) is false:</strong> $\operatorname{dom}(f) = \mathbb{R} \setminus \{2\} \neq \mathbb{R} = \operatorname{dom}(g)$ (Example 1.34).</li>
      <li><strong>Why (C) is false:</strong> $q$ is surjective onto $[-1,1]$, but NOT injective on $\mathbb{R}$ since $q(0) = q(\pi) = 0$ (restricting to $[-\pi/2, \pi/2]$ is required to define $\arcsin$).</li>
      <li><strong>Why (D) is false:</strong> Preimage $f^{-1}(F) = \{x \in A : f(x) \in F\}$ (Def. 1.23) is defined for <em>every</em> function $f : A \to B$.</li>
    </ul>
    <p><em><strong>Method Takeaway:</strong> Restricting the domain to a single monotone branch makes a non-injective function like $x^2$ or $\sin x$ bijective onto its range, and the branch choice dictates the sign of $f^{-1}$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 紧扣函数相等的三要素（定义域、陪域、对应法则）以及单满双射与逆像的定义逐项核验。</p>
    <p><strong>正确选项：(B)。</strong></p>
    <ul>
      <li><strong>(B) 正确：</strong> 在非正半轴 $(-\infty, 0]$ 上，$p(x) = x^2$ 严格递减，故为单射；对任意 $y \in [0, \infty)$，取非正实数 $x = -\sqrt{y} \in (-\infty, 0]$ 即有 $p(x) = y$，故为满射，反函数恰为负分支 $p^{-1}(y) = -\sqrt{y}$（切勿惯性写成 $+\sqrt{y}$！）。</li>
      <li><strong>(A) 错误：</strong> $f$ 的定义域为 $\mathbb{R} \setminus \{2\}$，而 $g$ 的定义域为 $\mathbb{R}$，定义域不同绝非同一函数（例 1.34）。</li>
      <li><strong>(C) 错误：</strong> $q$ 虽为满射，但因 $q(0) = q(\pi) = 0$ 不是单射（必须将定义域限制在 $[-\pi/2, \pi/2]$ 上才有反函数 $\arcsin$）。</li>
      <li><strong>(D) 错误：</strong> 集合逆像 $f^{-1}(F) = \{x \in A : f(x) \in F\}$（定义 1.23）对<strong>任何函数</strong>均有定义。</li>
    </ul>
    <p><em><strong>方法总结：</strong> 将非单射函数限制在单调分支上即可构造双射，反函数的符号由所选单调分支的定义域决定。</em></p>`
  },
  {
    id: "mfc-ch1-q8",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Def. 1.35 & Prop. 1.36 Countability with 0 ∈ ℕ",
    sourceTagZh: "强化改编题 · 定义 1.35 与命题 1.36 可数无穷集显式双射构造",
    questionEn: String.raw`<p>Using J1MFC's convention $\mathbb{N} = \{0, 1, 2, \dots\}$, prove directly from Definition 1.35 that each set is countably infinite by constructing an explicit bijection from $\mathbb{N}$ and verifying bijectivity:</p>
    <ol>
      <li>$A = \{3k + 1 : k \in \mathbb{N}\} = \{1, 4, 7, 10, \dots\}$.</li>
      <li>$B = \mathbb{Z} \setminus \{0\} = \{1, -1, 2, -2, 3, -3, \dots\}$.</li>
    </ol>`,
    questionZh: String.raw`<p>遵循本课程约定 $\mathbb{N} = \{0, 1, 2, \dots\}$，按定义 1.35 显式构造从 $\mathbb{N}$ 出发的双射并验证双射性，证明下列集合均为可数无穷集：</p>
    <ol>
      <li>$A = \{3k + 1 : k \in \mathbb{N}\} = \{1, 4, 7, 10, \dots\}$。</li>
      <li>非零整数集 $B = \mathbb{Z} \setminus \{0\} = \{1, -1, 2, -2, 3, -3, \dots\}$。</li>
    </ol>`,
    hintEn: String.raw`For (1), map each $n \in \mathbb{N}$ directly to the $n$-th term of the progression. For (2), note that $0 \in \mathbb{N}$ whereas $0 \notin B$: list $B$ by alternating positive and negative integers ($1, -1, 2, -2, \dots$) and split $n \in \mathbb{N}$ by parity into even ($n = 2k$) and odd ($n = 2k + 1$) cases.`,
    hintZh: String.raw`第 (1) 题将 $n \in \mathbb{N}$ 直接对应到等差数列的第 $n$ 项；第 (2) 题注意 $0 \in \mathbb{N}$ 而 $0 \notin B$：可将 $B$ 按正负交替排成 $1, -1, 2, -2, \dots$，再将 $n \in \mathbb{N}$ 按偶数 $n = 2k$ 与奇数 $n = 2k + 1$ 分情况构造映射。`,
    answerShortEn: String.raw`(1) $\phi(n) = 3n + 1$; (2) $\psi(2k) = k + 1$ and $\psi(2k+1) = -(k+1)$ for $k \in \mathbb{N}$.`,
    answerShortZh: String.raw`(1) $\phi(n) = 3n + 1$；(2) 对 $k \in \mathbb{N}$ 令 $\psi(2k) = k + 1,\ \psi(2k+1) = -(k+1)$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $\mathbb{N} = \{0, 1, 2, \dots\}$ starts at $0$, use a linear map for $A$ and a parity split ($n = 2k$ vs. $n = 2k + 1$) shifted by $+1$ so that $0$ is never produced in $B = \mathbb{Z} \setminus \{0\}$.</p>
    <p><strong>1. Bijection $\phi : \mathbb{N} \to A$:</strong> Define $\phi(n) = 3n + 1$ for $n \in \mathbb{N}$. Clearly $\phi(n) \in A$. If $\phi(n_1) = \phi(n_2)$, then $3n_1 + 1 = 3n_2 + 1 \implies n_1 = n_2$ (injective). For any $y \in A$, $y = 3k + 1$ for some $k \in \mathbb{N}$, so $\phi(k) = y$ (surjective). Hence $A$ is countably infinite.</p>
    <p><strong>2. Bijection $\psi : \mathbb{N} \to B$:</strong> Every $n \in \mathbb{N}$ is uniquely either $n = 2k$ or $n = 2k + 1$ with $k \in \mathbb{N}$. Define:</p>
    $$\psi(n) = \begin{cases} k + 1, & \text{if } n = 2k\ (k \in \mathbb{N}), \\ -(k + 1), & \text{if } n = 2k + 1\ (k \in \mathbb{N}). \end{cases}$$
    <p>Since $k \ge 0$, $k + 1 \ge 1$, so $\psi(n) \in \mathbb{Z} \setminus \{0\} = B$ (listing $1, -1, 2, -2, \dots$). Define $g : B \to \mathbb{N}$ by $g(m) = 2(m - 1)$ for $m \ge 1$ and $g(m) = 2(-m - 1) + 1 = -2m - 1$ for $m \le -1$. Direct check: $g(\psi(2k)) = g(k+1) = 2k$, $g(\psi(2k+1)) = g(-(k+1)) = 2k + 1$, and $\psi(g(m)) = m$ for both $m \ge 1$ and $m \le -1$. By Proposition 1.32, $\psi$ is a bijection, so $B$ is countably infinite. $\square$</p>
    <p><em><strong>Method Takeaway:</strong> Exhibiting an explicit two-sided inverse $g : B \to \mathbb{N}$ and invoking Proposition 1.32 is the cleanest way to prove a piecewise map is a bijection.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 注意本课程 $\mathbb{N} = \{0, 1, 2, \dots\}$ 从 $0$ 起算；对 $A$ 用一次线性映射，对不含 $0$ 的 $B = \mathbb{Z}\setminus\{0\}$ 则按下标奇偶性（$2k$ 与 $2k+1$）正负交替映射并平移 $k+1$。</p>
    <p><strong>1. 构造双射 $\phi : \mathbb{N} \to A$：</strong> 令 $\phi(n) = 3n + 1\ (n \in \mathbb{N})$。显然 $\phi(n) \in A$；若 $3n_1 + 1 = 3n_2 + 1$ 则 $n_1 = n_2$（单射）；任取 $y = 3k + 1 \in A\ (k \in \mathbb{N})$ 均有 $\phi(k) = y$（满射）。故 $A$ 可数无穷。</p>
    <p><strong>2. 构造双射 $\psi : \mathbb{N} \to B = \mathbb{Z} \setminus \{0\}$：</strong> 注意 $0 \in \mathbb{N}$ 但 $0 \notin B$，故将 $n = 0, 1, 2, 3, \dots$ 依次映向 $1, -1, 2, -2, \dots$：</p>
    $$\psi(n) = \begin{cases} k + 1, & n = 2k\ (k \in \mathbb{N}), \\ -(k + 1), & n = 2k + 1\ (k \in \mathbb{N}). \end{cases}$$
    <p>因 $k \ge 0 \implies k + 1 \ge 1$，所有输出均非零，故良定义。构造逆映射 $g : B \to \mathbb{N}$：当 $m \ge 1$ 时令 $g(m) = 2m - 2$；当 $m \le -1$ 时令 $g(m) = -2m - 1$。直接验证得 $g(\psi(2k)) = 2k$、$g(\psi(2k+1)) = 2k+1$，且对正负整数均有 $\psi(g(m)) = m$。由命题 1.32 知 $\psi$ 为双射，故 $B$ 为可数无穷集。 $\square$</p>
    <p><em><strong>方法总结：</strong> 证明分段映射为双射时，显式写出逆映射 $g : B \to \mathbb{N}$ 并验证双边复合恒等（命题 1.32）最简明。</em></p>`
  },
  {
    id: "mfc-ch1-q9",
    type: "tf",
    difficulty: "hard",
    sourceTagEn: "Adapted Practice · Sec. 1.9 Countable vs. Uncountable Sets & Cantor's Proof",
    sourceTagZh: "强化改编题 · 1.9 节可数集定义辨析与康托尔对角线法细节",
    questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong> according to J1MFC Section 1.9, giving a brief proof or explanation:</p>
    <ol>
      <li>The finite set $\{0, 1, 2\}$ is countable.</li>
      <li>The open interval $(0, 0.001)$ is countable because its length is tiny, whereas $\mathbb{Q}$ is uncountable because rationals are dense in $\mathbb{R}$.</li>
      <li>The set $\mathbb{R} \setminus \mathbb{Q}$ of irrational numbers is uncountable.</li>
    </ol>`,
    questionZh: String.raw`<p>根据本课程 1.9 节定义与定理，判断下列三个命题的<strong>真假（True / False）</strong>并简述理由：</p>
    <ol>
      <li>有限集 $\{0, 1, 2\}$ 是可数集（countable）。</li>
      <li>微小开区间 $(0, 0.001)$ 因为长度极短所以可数，而有理数集 $\mathbb{Q}$ 因为在实轴上处处稠密所以不可数。</li>
      <li>无理数集 $\mathbb{R} \setminus \mathbb{Q}$ 是不可数集（uncountable）。</li>
    </ol>`,
    hintEn: String.raw`(1) Check how Definition 1.35 defines "countable" versus "countably infinite". (2) Can a linear rescaling map $(0, 1)$ bijectively onto a short open interval, and how does Remark 1.37 classify $\mathbb{Q}$? (3) Consider what would happen to $\mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})$ if both sets could be listed as sequences.`,
    hintZh: String.raw`(1) 回顾定义 1.35 对“可数（countable）”与“可数无穷（countably infinite）”的区分；(2) 思考开区间 $(0,1)$ 与短开区间之间能否建立线性双射，并回顾注记 1.37 对 $\mathbb{Q}$ 的结论；(3) 思考若有理数集与无理数集都能排成序列，将二者合并会与哪条定理冲突。`,
    answerShortEn: String.raw`1: True; 2: False (both claims are backwards!); 3: True.`,
    answerShortZh: String.raw`1：真（True）；2：假（前半句与后半句全都说反了！）；3：真（True）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Distinguish "countable" (finite or countably infinite, Def. 1.35) from geometric length or density, and use bijections + interleaving against Theorem 1.38.</p>
    <ol>
      <li><strong>True:</strong> Definition 1.35 explicitly defines a set to be <em>countable</em> if it is <strong>finite or countably infinite</strong>. Thus $\{0,1,2\}$ is countable (specifically, finite, not countably infinite).</li>
      <li><strong>False (both parts fail!):</strong> First, $x \mapsto 0.001x$ is a bijection from $(0,1)$ onto $(0, 0.001)$; if $\phi : \mathbb{N} \to (0, 0.001)$ were a bijection, then $1000\phi : \mathbb{N} \to (0,1)$ would be a bijection, contradicting Cantor's proof! Second, Remark 1.37 shows $\mathbb{Q}$ <em>is</em> countably infinite despite being dense in $\mathbb{R}$.</li>
      <li><strong>True:</strong> Suppose for contradiction that $\mathbb{R} \setminus \mathbb{Q}$ were countable. Since $\mathbb{R} \setminus \mathbb{Q}$ is infinite, we could list $\mathbb{Q}$ as $q_0, q_1, q_2, \dots$ and $\mathbb{R} \setminus \mathbb{Q}$ as $r_0, r_1, r_2, \dots$, and interleave them ($0 \mapsto q_0,\ 1 \mapsto r_0,\ 2 \mapsto q_1,\ 3 \mapsto r_1, \dots$) to get a bijection $\mathbb{N} \to \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q}) = \mathbb{R}$, contradicting Theorem 1.38!</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> Every non-degenerate interval $(a, b)$ ($a < b$) is in bijection with $(0, 1)$ via $t \mapsto a + (b - a)t$ and is therefore uncountable, whereas the union of two countable sets is always countable.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 紧扣定义 1.35 中“可数 $=$ 有限或可数无穷”，用线性缩放双射连接 $(0, 1)$ 与任意非退化区间，并用奇偶交错合并法反证无理数不可数。</p>
    <ol>
      <li><strong>True（真）：</strong> 讲义定义 1.35 明确采用包含约定——“可数（countable）”定义为<strong>有限集或可数无穷集</strong>，故 $\{0,1,2\}$ 是可数集（但不是可数无穷集）。</li>
      <li><strong>False（假，两半断言均颠倒了事实！）：</strong> 首先，线性映射 $x \mapsto 0.001x$ 是 $(0,1) \to (0, 0.001)$ 的双射，长度再短的非退化实区间依然与 $(0,1)$ 等势、<strong>不可数</strong>！其次，由注记 1.37 知，稠密性与基数无关，$\mathbb{Q}$ 虽然稠密却依然是<strong>可数无穷集</strong>。</li>
      <li><strong>True（真）：</strong> 反证法。已知 $\mathbb{Q}$ 可数无穷（可排成 $q_0, q_1, \dots$）；若无理数集 $\mathbb{R} \setminus \mathbb{Q}$ 也可数（因无穷故可排成 $r_0, r_1, \dots$），则奇偶交错排列 $q_0, r_0, q_1, r_1, \dots$ 就能给出 $\mathbb{N} \to \mathbb{R}$ 的双射，与定理 1.38（$\mathbb{R}$ 不可数）矛盾！故实数轴上的绝大多数点其实都是无理数。</li>
    </ol>
    <p><em><strong>方法总结：</strong> 任何非退化实区间 $(a, b)\ (a < b)$ 均可通过线性双射 $t \mapsto a + (b-a)t$ 与 $(0,1)$ 一一对应从而不可数；两个可数集的并集仍可数。</em></p>`
  },
  {
    id: "mfc-ch1-q10",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Past Exam 2024–25 Q2(a) & 2025–26 Q2(b) · Monotonicity & Injectivity + Examiner Feedback Clinic",
    sourceTagZh: "2024–25 Q2(a) 与 2025–26 Q2(b) 期末真题 + 考官 Feedback 诊所 · 单调函数与单射证明（禁求导陷阱）",
    questionEn: String.raw`<p>Let $D \subseteq \mathbb{R}$ and $f, g : D \to \mathbb{R}$.</p>
    <ol>
      <li><strong>[2024–25 Q2(a)(i)]</strong> Prove directly from the definitions of monotonicity (Definition 1.33) that if $f$ is increasing (non-decreasing) on $D$ and $g$ is strictly increasing on $D$, then $h = f + g$ is strictly increasing on $D$.</li>
      <li><strong>[2024–25 Q2(a)(ii)]</strong> Prove that if $f : D \to \mathbb{R}$ is strictly increasing on $D$, then $f$ is injective.</li>
      <li><strong>[2025–26 Q2(b) Examiner Excerpt Clinic]</strong> Diagnose all mathematical flaws in the following student script for part (1) on an interval $I \subseteq \mathbb{R}$:<br>
      <em>"We consider an interval $I \subseteq \mathbb{R}$, and functions $f, g : I \to \mathbb{R}$ such that $f$ is increasing and $g$ is strictly increasing. Let $h = f + g$. For all $x \in I$, we have $f'(x) \ge 0$ and $g'(x) > 0$. By algebra of differentiation, we have, $h'(x) = f'(x) + g'(x)$ and then $g'(x) > 0 \implies f'(x) + g'(x) > f'(x) + 0 \ge 0$, so $h'(x) > 0$. Therefore, $h$ is strictly increasing."</em></li>
    </ol>`,
    questionZh: String.raw`<p>设 $D \subseteq \mathbb{R}$，$f, g : D \to \mathbb{R}$。</p>
    <ol>
      <li><strong>[2024–25 真题 Q2(a)(i)]</strong> 直接从单调性定义（定义 1.33）出发证明：若 $f$ 在 $D$ 上递增（increasing / non-decreasing）且 $g$ 在 $D$ 上严格递增（strictly increasing），则 $h = f + g$ 在 $D$ 上严格递增。</li>
      <li><strong>[2024–25 真题 Q2(a)(ii)]</strong> 证明：若 $f : D \to \mathbb{R}$ 在 $D$ 上严格递增，则 $f$ 是单射（injective）。</li>
      <li><strong>[2025–26 真题 Q2(b) 考官错题诊断]</strong> 指出以下考生在区间 $I \subseteq \mathbb{R}$ 上对第 (1) 问的解答摘录中存在的全部逻辑与概念错误：<br>
      <em>“考虑区间 $I \subseteq \mathbb{R}$ 及函数 $f, g : I \to \mathbb{R}$，其中 $f$ 递增、$g$ 严格递增。令 $h = f + g$。对一切 $x \in I$，有 $f'(x) \ge 0$ 且 $g'(x) > 0$。由求导四则法则得 $h'(x) = f'(x) + g'(x)$，进而 $g'(x) > 0 \implies f'(x) + g'(x) > f'(x) + 0 \ge 0$，即 $h'(x) > 0$。因此 $h$ 严格递增。”</em></li>
    </ol>`,
    hintEn: String.raw`(1) Pick arbitrary $x_1, x_2 \in D$ with $x_1 < x_2$ and add $f(x_1) \le f(x_2)$ to $g(x_1) < g(x_2)$. (2) Use the contrapositive of injectivity: take $x_1 \neq x_2$ in $D$, split into $x_1 < x_2$ vs. $x_1 > x_2$. (3) Are $f, g$ given to be differentiable on $I$? Does strictly increasing even imply $g'(x) > 0$ everywhere?`,
    hintZh: String.raw`(1) 任取 $x_1, x_2 \in D$ 满足 $x_1 < x_2$，将 $f(x_1) \le f(x_2)$ 与 $g(x_1) < g(x_2)$ 相加；(2) 用单射的逆否命题：任取 $x_1 \neq x_2$，按实数三歧性分 $x_1 < x_2$ 与 $x_1 > x_2$ 讨论；(3) 题设是否允许在 $I$ 上求导？严格递增可导函数的导数一定处处严格大于 $0$ 吗？`,
    answerShortEn: String.raw`(1) $x_1 < x_2 \implies f(x_1)+g(x_1) < f(x_2)+g(x_2)$; (2) $x_1 \neq x_2 \implies x_1 < x_2 \text{ or } x_1 > x_2 \implies f(x_1) \neq f(x_2)$; (3) Flaws: $f,g$ need not be differentiable on $I$; $g$ strictly increasing $\not\implies g'(x) > 0$ (e.g. $x^3$ at $0$); deducing monotonicity via derivatives and MVT is an unnecessary detour (and MVT is not cited).`,
    answerShortZh: String.raw`(1) 由 $x_1 < x_2$ 得 $f(x_1) \le f(x_2)$ 及 $g(x_1) < g(x_2)$，相加即证；(2) $x_1 \neq x_2 \implies x_1 < x_2$ 或 $x_1 > x_2 \implies f(x_1) \neq f(x_2)$；(3) 三大硬伤：① 区间 $I$ 上的单调函数未必可导；② 即使可导，严格递增也推不出 $g'(x) > 0$（如 $x^3$ 在 $0$ 处导数为 $0$）；③ 即便在区间 $I$ 上，借道导数与中值定理（且未声明定理名称）也是完全多余的绕远路。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Prove monotonicity and injectivity directly from the order relation on $\mathbb{R}$ (Definition 1.33 and trichotomy), never via differentiation.</p>
    <p><strong>1. Proof that $h = f + g$ is strictly increasing:</strong> Let $x_1, x_2 \in D$ with $x_1 < x_2$. Since $f$ is increasing on $D$, $f(x_1) \le f(x_2)$. Since $g$ is strictly increasing on $D$, $g(x_1) < g(x_2)$. Adding these two real inequalities gives</p>
    $$h(x_1) = f(x_1) + g(x_1) \le f(x_2) + g(x_1) < f(x_2) + g(x_2) = h(x_2).$$
    <p>Hence $x_1 < x_2 \implies h(x_1) < h(x_2)$, so $h = f + g$ is strictly increasing on $D$. $\square$</p>
    <p><strong>2. Proof that strictly increasing implies injective (with 2024–25 Examiner Warning):</strong> We prove the contrapositive: for any $x_1, x_2 \in D$, $x_1 \neq x_2 \implies f(x_1) \neq f(x_2)$. Let $x_1, x_2 \in D$ with $x_1 \neq x_2$. By trichotomy of the order on $\mathbb{R}$, either $x_1 < x_2$ or $x_2 < x_1$:</p>
    <ul>
      <li>If $x_1 < x_2$, strict increasingness gives $f(x_1) < f(x_2)$, so $f(x_1) \neq f(x_2)$.</li>
      <li>If $x_2 < x_1$, strict increasingness gives $f(x_2) < f(x_1)$, so again $f(x_1) \neq f(x_2)$.</li>
    </ul>
    <p>In both cases $f(x_1) \neq f(x_2)$, so $f$ is injective. <em>(📋 2024–25 Examiner Feedback Warning: Simply writing the definition of strictly increasing, the word "therefore", and the definition of injective without splitting $x_1 \neq x_2$ into $x_1 < x_2$ and $x_2 < x_1$ is NOT a proof and loses the proof marks!)</em> $\square$</p>
    <p><strong>3. Diagnosis of the 2025–26 Q2(b) Student Script:</strong> The excerpt is <strong>not completely correct</strong> for three distinct reasons:</p>
    <ul>
      <li><strong>Flaw 1 (Unwarranted differentiability assumption):</strong> Neither $f$ nor $g$ is assumed to be differentiable on the interval $I$! Many monotone functions on $I$ (such as step functions or piecewise linear functions with corners) are not differentiable.</li>
      <li><strong>Flaw 2 (False converse for strict monotonicity):</strong> Even when $g$ IS differentiable and strictly increasing on an interval $I$, it is <strong>false</strong> that $g'(x) > 0$ for all $x \in I$: for example, $g(x) = x^3$ is strictly increasing on $\mathbb{R}$ yet $g'(0) = 0$.</li>
      <li><strong>Flaw 3 (Unnecessary detour &amp; uncited theorem):</strong> Even on an interval $I$, trying to pass through derivatives and the Mean Value Theorem to deduce $h$ is strictly increasing is completely unnecessary (and the student fails to name the Mean Value Theorem, violating the 2025–26 Examiner Feedback rule to cite every theorem used), whereas the direct order-definition proof in Part 1 works on any subset $D \subseteq \mathbb{R}$ in two lines!</li>
    </ul>
    <p><em><strong>Method Takeaway:</strong> Monotonicity is an order concept from Chapter 1, not a differential calculus concept—always start with "Let $x_1 < x_2$ in $D$" rather than taking derivatives.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 单调性与单射性均属于第 1 章的序关系与集合映射性质，直接取 $x_1 < x_2$（或 $x_1 \neq x_2$ 分两种大小关系）推导，切忌动用求导。</p>
    <p><strong>1. 严格按序定义证明 $h = f + g$ 严格递增：</strong> 任取 $x_1, x_2 \in D$ 满足 $x_1 < x_2$。因 $f$ 在 $D$ 上递增，故 $f(x_1) \le f(x_2)$；因 $g$ 在 $D$ 上严格递增，故 $g(x_1) < g(x_2)$。将两不等式同向相加：</p>
    $$h(x_1) = f(x_1) + g(x_1) \le f(x_2) + g(x_1) < f(x_2) + g(x_2) = h(x_2).$$
    <p>即对一切 $x_1 < x_2$ 均有 $h(x_1) < h(x_2)$，故 $h = f + g$ 在 $D$ 上严格递增。 $\square$</p>
    <p><strong>2. 证明严格递增函数必为单射（附 2024–25 考官评卷警示）：</strong> 采用单射定义的逆否形式：需证对任意 $x_1, x_2 \in D$，若 $x_1 \neq x_2$，则 $f(x_1) \neq f(x_2)$。任取 $x_1, x_2 \in D$ 满足 $x_1 \neq x_2$。由实数全序的三歧性（trichotomy），必有 $x_1 < x_2$ 或 $x_2 < x_1$：</p>
    <ul>
      <li>若 $x_1 < x_2$，由 $f$ 严格递增知 $f(x_1) < f(x_2)$，从而 $f(x_1) \neq f(x_2)$；</li>
      <li>若 $x_2 < x_1$，由 $f$ 严格递增知 $f(x_2) < f(x_1)$，同样有 $f(x_1) \neq f(x_2)$。</li>
    </ul>
    <p>故 $f$ 为单射。<em>（📋 2024–25 官方 Feedback 警示：许多考生只抄一遍“$f$ 严格递增的形式定义”，中间写一个“Therefore（所以）”，紧接着抄一遍“$f$ 是单射的形式定义”——考官明确指出，真正的证明恰恰在于通过 $x_1 \neq x_2 \iff x_1 < x_2$ 或 $x_2 < x_1$ 架起桥梁，只写“所以”不算证明！）</em> $\square$</p>
    <p><strong>3. 2025–26 真题 Q2(b) 考生错解全面诊断：</strong> 该考生的解答<strong>不完全正确（Not completely correct）</strong>，存在三处硬伤：</p>
    <ul>
      <li><strong>硬伤一（凭空捏造可导性前提）：</strong> 题干从未假设区间 $I$ 上的 $f, g$ 可导！单调函数完全可以不可导（如阶梯函数或含折角的函数），此时 $f'(x), g'(x)$ 根本不存在。</li>
      <li><strong>硬伤二（混淆 $g' > 0$ 的充分与必要方向）：</strong> 即便假设 $g$ 在区间 $I$ 上可导且严格递增，也<strong>推不出</strong>对一切 $x \in I$ 都有 $g'(x) > 0$（典型反例：$g(x) = x^3$ 在 $\mathbb{R}$ 上严格递增，但 $g'(0) = 0$！）。</li>
      <li><strong>硬伤三（多余绕远路且未声明所引用的中值定理）：</strong> 即便在区间 $I$ 上，试图通过导数符号与中值定理（MVT）证明单调函数之和的单调性也是完全多余的绕远路（且未声明所引用的定理名称，违反 2025–26 考官反馈要求），直接用第 (1) 问的序定义对任意子集 $D \subseteq \mathbb{R}$ 两行即可严密证毕！</li>
    </ul>
    <p><em><strong>方法总结：</strong> 凡涉及一般单调函数的证明题，一律从序定义 $x_1 < x_2 \implies f(x_1) \le f(x_2)$ 出发，绝不可擅自求导。</em></p>`
  },
  {
    id: "mfc-ch1-q11",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Past Exam 2023–24 Q1(c) & 2025–26 Q1(d)(i) · Surjective vs. Bijective Construction & Monotone Impossibility",
    sourceTagZh: "2023–24 Q1(c) 与 2025–26 Q1(d)(i) 期末真题 · 满射非双射构造与单调端点冲突证明",
    questionEn: String.raw`<p>Solve the following two past examination problems on function properties and monotonicity:</p>
    <ol>
      <li><strong>[2023–24 Q1(c), 6 marks]</strong> Give the precise definitions for $g : [0, 1] \to [0, 1]$ of: (i) $g$ is injective; (ii) $g$ is surjective; (iii) $g$ is a bijection. Then construct an explicit example of a function $g : [0, 1] \to [0, 1]$ that is <strong>surjective and not a bijection</strong>, describe its graph, and justify both properties.</li>
      <li><strong>[2025–26 Q1(d)(i), part of 12 marks]</strong> Does there exist a function $f : [0, 3] \to [1, 4]$ that is surjective, differentiable, monotone, and satisfies $f(3) = 2$? If so, provide an example of such a function by plotting its graph; if not, prove that it is impossible.</li>
    </ol>`,
    questionZh: String.raw`<p>完成以下两道关于映射三性质与单调性的历年期末真题：</p>
    <ol>
      <li><strong>[2023–24 真题 Q1(c), 6 分]</strong> 对函数 $g : [0, 1] \to [0, 1]$，严格写出以下定义：(i) $g$ 是单射（injective）；(ii) $g$ 是满射（surjective）；(iii) $g$ 是双射（bijection）。随后显式构造一个<strong>是满射但不是双射</strong>的函数 $g : [0, 1] \to [0, 1]$，说明其图像形状并证明它满足要求。</li>
      <li><strong>[2025–26 真题 Q1(d)(i)，占全大题 12 分之一部分]</strong> 是否存在一个函数 $f : [0, 3] \to [1, 4]$，同时满足：满射、可导、单调，且 $f(3) = 2$？若存在请通过作图给出例子；若不存在请严格证明其不可能性。</li>
    </ol>`,
    hintEn: String.raw`(1) Sketch a continuous curve on $[0, 1] \times [0, 1]$ that rises from height $0$ at $x=0$ to height $1$ at $x=1/2$ and returns to $0$ at $x=1$, then write down a quadratic arch or piecewise linear formula for it. (2) If $f$ is monotone on $[0, 3]$, how must $f(x)$ compare to the right-endpoint value $f(3) = 2$?`,
    hintZh: String.raw`(1) 试在 $[0, 1] \times [0, 1]$ 中构思一条从高度 $0$ 升至顶点 $(1/2, 1)$ 再回落到 $(1, 0)$ 的抛物线拱形或折线图像；(2) 若 $f$ 在 $[0,3]$ 上单调，任意 $x \in [0,3]$ 的函数值 $f(x)$ 与右端点值 $f(3)=2$ 有怎样的大小关系？`,
    answerShortEn: String.raw`(1) Take $g(x) = 4x(1 - x)$ (or $|2x - 1|$): image is $[0, 1]$ (surjective), but $g(0) = g(1) = 0$ (not injective, hence not bijective); (2) Impossible: monotonicity on $[0, 3]$ with $f(3) = 2$ forces either $f(x) \le 2$ (missing $4$) or $f(x) \ge 2$ (missing $1$), contradicting surjectivity onto $[1, 4]$.`,
    answerShortZh: String.raw`(1) 取 $g(x) = 4x(1-x)$（或 $|2x-1|$）：值域为 $[0,1]$（满射），但 $g(0)=g(1)=0$（非单射，故非双射）；(2) 不可能存在：在 $[0,3]$ 上单调且右端点 $f(3)=2$ 迫使 $f(x) \le 2$（漏掉 $4$）或 $f(x) \ge 2$（漏掉 $1$），与到 $[1,4]$ 的满射矛盾！`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> For (1), a non-monotone arch on $[0, 1]$ sweeps out all heights in $[0, 1]$ twice, making it surjective without being injective; for (2), monotonicity on $[0, 3]$ forces the endpoint value $f(3) = 2$ to be a global extremum, which cannot happen if $f([0, 3]) = [1, 4]$.</p>
    <p><strong>1. Definitions &amp; Surjective Non-Bijective Construction (2023–24 Q1(c)):</strong></p>
    <ul>
      <li><strong>(i) Injective:</strong> $\forall x_1, x_2 \in [0, 1],\ g(x_1) = g(x_2) \implies x_1 = x_2$.</li>
      <li><strong>(ii) Surjective:</strong> $\forall y \in [0, 1],\ \exists x \in [0, 1] \text{ such that } g(x) = y$ (i.e. $g([0, 1]) = [0, 1]$).</li>
      <li><strong>(iii) Bijective:</strong> $g$ is both injective and surjective.</li>
    </ul>
    <p><strong>Example &amp; Sketch Description:</strong> Define $g : [0, 1] \to [0, 1]$ by $g(x) = 4x(1 - x) = 1 - (2x - 1)^2$ (an inverted parabola arch starting at $(0, 0)$, peaking at vertex $(1/2, 1)$, and returning to $(1, 0)$; alternatively the V-shaped tent map $g(x) = |2x - 1|$).</p>
    <ul>
      <li><em>Surjective:</em> For any $y \in [0, 1]$, we have $1 - y \in [0, 1]$, so $x = \frac{1 + \sqrt{1 - y}}{2} \in \left[\frac{1}{2}, 1\right] \subseteq [0, 1]$ satisfies $g(x) = 1 - (\sqrt{1 - y})^2 = y$.</li>
      <li><em>Not a bijection (not injective):</em> $g(0) = 0 = g(1)$ with $0 \neq 1$. (<em>Examiner Feedback Note:</em> In the exam, always draw the coordinate axes $[0, 1] \times [0, 1]$ and sketch the arch/V-shape explicitly!)</li>
    </ul>
    <p><strong>2. Impossibility Proof for $f : [0, 3] \to [1, 4]$ (2025–26 Q1(d)(i)):</strong> Such a function <strong>does not exist</strong>. Suppose for contradiction that $f : [0, 3] \to [1, 4]$ is monotone, surjective, and satisfies $f(3) = 2$:</p>
    <ul>
      <li><strong>Case 1 ($f$ is increasing / non-decreasing on $[0, 3]$):</strong> For every $x \in [0, 3]$, since $x \le 3$, we have $f(x) \le f(3) = 2$. Thus $f([0, 3]) \subseteq [1, 2]$, so no $x \in [0, 3]$ can satisfy $f(x) = 4 \in [1, 4]$, contradicting surjectivity!</li>
      <li><strong>Case 2 ($f$ is decreasing / non-increasing on $[0, 3]$):</strong> For every $x \in [0, 3]$, since $x \le 3$, we have $f(x) \ge f(3) = 2$. Thus $f([0, 3]) \subseteq [2, 4]$, so no $x \in [0, 3]$ can satisfy $f(x) = 1 \in [1, 4]$, again contradicting surjectivity!</li>
    </ul>
    <p>Notice that the hypothesis "$f$ is differentiable" is completely unused—as highlighted in the 2025–26 Examiner Feedback ("Say only what is necessary"), recognising redundant hypotheses is a hallmark of strong exam technique! $\square$</p>
    <p><em><strong>Method Takeaway:</strong> Any monotone function $f : [a, b] \to [c, d]$ that is surjective onto $[c, d]$ must map the endpoints $\{a, b\}$ to the extreme values $\{c, d\}$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (1) 问利用先升后降的对称拱形图像同时覆盖 $[0, 1]$ 全值域并破坏单射；第 (2) 问抓住单调函数在闭区间右端点 $x = 3$ 处必取全局最值（从而不可能是内部值 $2 \in (1, 4)$）。</p>
    <p><strong>1. 映射三定义与满射非双射构造（2023–24 真题 Q1(c)）：</strong></p>
    <ul>
      <li><strong>(i) 单射（Injective）：</strong> $\forall x_1, x_2 \in [0, 1],\ g(x_1) = g(x_2) \implies x_1 = x_2$。</li>
      <li><strong>(ii) 满射（Surjective）：</strong> $\forall y \in [0, 1],\ \exists x \in [0, 1] \text{ 使得 } g(x) = y$（即像集 $g([0, 1]) = [0, 1]$）。</li>
      <li><strong>(iii) 双射（Bijection）：</strong> $g$ 既是单射又是满射。</li>
    </ul>
    <p><strong>显式构造与作图说明：</strong> 取抛物线拱形函数 $g : [0, 1] \to [0, 1],\ g(x) = 4x(1 - x) = 1 - (2x - 1)^2$（图像从 $(0, 0)$ 上升至最高点 $(1/2, 1)$ 再对称回落至 $(1, 0)$；亦可取 V 字折线 $g(x) = |2x - 1|$）。</p>
    <ul>
      <li><em>证满射：</em> 任取 $y \in [0, 1]$，因 $1 - y \in [0, 1]$，取 $x = \frac{1 + \sqrt{1 - y}}{2} \in \left[\frac{1}{2}, 1\right] \subseteq [0, 1]$ 即有 $g(x) = 1 - (\sqrt{1-y})^2 = y$。</li>
      <li><em>证非双射（非单射）：</em> $g(0) = 0 = g(1)$ 但 $0 \neq 1$，故非单射从而非双射。（<em>📋 2023–24 考官反馈提醒：</em>卷面必须同时给出具体函数与草图才能得全部分数！）</li>
    </ul>
    <p><strong>2. 单调与右端点冲突的不可能性证明（2025–26 真题 Q1(d)(i)）：</strong> 满足条件的函数<strong>不存在</strong>！反证法：假设存在单调且满射的 $f : [0, 3] \to [1, 4]$ 满足 $f(3) = 2$。因 $3$ 是定义域 $[0, 3]$ 的右端点，对任意 $x \in [0, 3]$ 恒有 $x \le 3$：</p>
    <ul>
      <li><strong>情形一（$f$ 递增 / 不减）：</strong> 对一切 $x \in [0, 3]$ 有 $f(x) \le f(3) = 2$，故值域 $f([0, 3]) \subseteq [1, 2]$，从而 $4 \in [1, 4]$ 在 $[0, 3]$ 中无原像，与满射矛盾！</li>
      <li><strong>情形二（$f$ 递减 / 不增）：</strong> 对一切 $x \in [0, 3]$ 有 $f(x) \ge f(3) = 2$，故值域 $f([0, 3]) \subseteq [2, 4]$，从而 $1 \in [1, 4]$ 在 $[0, 3]$ 中无原像，同样与满射矛盾！</li>
    </ul>
    <p><em>（📋 2025–26 官方 Feedback 技巧点拨：题干中的“$f$ 可导”属于干扰性的多余条件！考官特别强调“Say only what is necessary”——不要为了凑条件去对 $f$ 求导，直接用端点单调性两行即可严谨证毕！）</em> $\square$</p>
    <p><em><strong>方法总结：</strong> 闭区间 $[a, b]$ 到 $[c, d]$ 的单调满射函数，其端点值 $f(a), f(b)$ 必定只能是陪域端点 $c$ 或 $d$。</em></p>`
  },
  {
    id: "mfc-ch1-q12",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Past Exam 2020–21 Q2(e) · Bijections on ℤ₊, Finite Preimages & Rearrangement Invariance",
    sourceTagZh: "2020–21 Q2(e) 期末真题 · 双射逆像有限性、有限集最大值与重排数列收敛证明",
    questionEn: String.raw`<p><strong>[2020–21 Q2(e), 8 marks]</strong> Let $\{a_n\}_{n\in\mathbb{Z}_+}$ be a sequence of real numbers and let $\{b_n\}_{n\in\mathbb{Z}_+}$ be a <em>rearrangement</em> of $\{a_n\}$, i.e., there exists a bijection $\sigma : \mathbb{Z}_+ \to \mathbb{Z}_+$ such that $b_n = a_{\sigma(n)}$ for all $n \in \mathbb{Z}_+$.</p>
    <ol>
      <li>Using the injectivity of $\sigma : \mathbb{Z}_+ \to \mathbb{Z}_+$, prove that for every integer $N \in \mathbb{Z}_+$, there exists an integer $M \in \mathbb{Z}_+$ such that $\sigma(n) \ge N$ for all $n \ge M$.</li>
      <li>Hence prove that if $\lim_{n\to\infty} a_n = L$, then $\lim_{n\to\infty} b_n = L$.</li>
    </ol>`,
    questionZh: String.raw`<p><strong>[2020–21 真题 Q2(e), 8 分]</strong> 设 $\{b_n\}_{n\in\mathbb{Z}_+}$ 是实数列 $\{a_n\}_{n\in\mathbb{Z}_+}$ 的一个<strong>重排（rearrangement）</strong>，即存在双射 $\sigma : \mathbb{Z}_+ \to \mathbb{Z}_+$ 使得对一切 $n \in \mathbb{Z}_+$ 有 $b_n = a_{\sigma(n)}$。</p>
    <ol>
      <li>利用双射 $\sigma : \mathbb{Z}_+ \to \mathbb{Z}_+$ 的逆映射性质，证明：对任意正整数 $N \in \mathbb{Z}_+$，必存在正整数 $M \in \mathbb{Z}_+$，使得当 $n \ge M$ 时恒有 $\sigma(n) \ge N$。</li>
      <li>由此证明：若 $\lim_{n\to\infty} a_n = L$，则重排数列也有 $\lim_{n\to\infty} b_n = L$。</li>
    </ol>`,
    hintEn: String.raw`For a given $N$, how many indices $n \in \mathbb{Z}_+$ can possibly have $\sigma(n) \in \{1, 2, \dots, N-1\}$? Take $M$ strictly larger than the maximum of their preimages $\sigma^{-1}(1), \dots, \sigma^{-1}(N-1)$!`,
    hintZh: String.raw`对给定的 $N$，集合 $\{1, 2, \dots, N-1\}$ 只有有限个元素！既然 $\sigma$ 是双射，它们的原像 $\sigma^{-1}(1), \dots, \sigma^{-1}(N-1)$ 也只有有限个，取 $M$ 大于这有限个原像的最大值即可！`,
    answerShortEn: String.raw`(1) Set $M = 1 + \max\{\sigma^{-1}(k) : 1 \le k < N\}$ (with $M = 1$ if $N = 1$); then $n \ge M \implies n \notin \{\sigma^{-1}(1), \dots, \sigma^{-1}(N-1)\} \implies \sigma(n) \ge N$. (2) Given $\varepsilon > 0$, pick $N$ for $(a_k)$ and the corresponding $M$ for $\sigma$; then $n \ge M \implies \sigma(n) \ge N \implies |b_n - L| = |a_{\sigma(n)} - L| < \varepsilon$.`,
    answerShortZh: String.raw`(1) 令 $M = 1 + \max\{\sigma^{-1}(1), \dots, \sigma^{-1}(N-1)\}$，则 $n \ge M$ 时 $n$ 不等于任何 $\sigma^{-1}(k)\ (k < N)$，故 $\sigma(n) \ge N$；(2) 任给 $\varepsilon > 0$，先由 $a_k \to L$ 取 $N$，再按 (1) 取 $M$，则 $n \ge M \implies \sigma(n) \ge N \implies |b_n - L| = |a_{\sigma(n)} - L| < \varepsilon$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because $\sigma : \mathbb{Z}_+ \to \mathbb{Z}_+$ is bijective, only finitely many inputs $n$ can land in $\{1, \dots, N-1\}$; once $n$ exceeds the maximum of those finite preimages, $\sigma(n)$ is forced into $[N, \infty)$.</p>
    <p><strong>1. Finite Preimage Bounding Lemma:</strong></p>
    <ol>
      <li><strong>Step 1 (Trivial case $N = 1$ — by codomain $\mathbb{Z}_+$):</strong> If $N = 1$, every $n \ge M := 1$ already satisfies $\sigma(n) \in \mathbb{Z}_+$, so $\sigma(n) \ge 1 = N$.</li>
      <li><strong>Step 2 (Finite preimage set for $N \ge 2$ — by Proposition 1.32):</strong> Since $\sigma : \mathbb{Z}_+ \to \mathbb{Z}_+$ is a bijection, its inverse $\sigma^{-1} : \mathbb{Z}_+ \to \mathbb{Z}_+$ exists, and $F = \{1, 2, \dots, N - 1\}$ has the non-empty finite preimage set $\sigma^{-1}(F) = \{\sigma^{-1}(1), \dots, \sigma^{-1}(N - 1)\} \subset \mathbb{Z}_+$.</li>
      <li><strong>Step 3 (Defining threshold $M$ — by maximum of a finite set):</strong> Every non-empty finite subset of $\mathbb{R}$ has a maximum, so define
      $$M := 1 + \max\big\{\sigma^{-1}(1),\ \sigma^{-1}(2),\ \dots,\ \sigma^{-1}(N - 1)\big\} \in \mathbb{Z}_+.$$
      For all $n \ge M$ and $1 \le k \le N - 1$, $n > \sigma^{-1}(k) \implies n \neq \sigma^{-1}(k) \implies \sigma(n) \neq k$. Since $\sigma(n) \in \mathbb{Z}_+$, we have $\sigma(n) \ge N$ for all $n \ge M$. $\square$</li>
    </ol>
    <p><strong>2. Convergence of the Rearrangement $\{b_n\}$:</strong></p>
    <ol>
      <li><strong>Step 1 (Choose $N$ for $(a_k)$ — by Definition 2.2):</strong> Let $\varepsilon > 0$. Since $\lim_{k\to\infty} a_k = L$, there exists $N \in \mathbb{Z}_+$ such that $\forall k \ge N,\ |a_k - L| < \varepsilon$.</li>
      <li><strong>Step 2 (Choose $M$ for $\sigma$ — by Part 1):</strong> For this $N \in \mathbb{Z}_+$, Part 1 gives $M \in \mathbb{Z}_+$ such that $\forall n \ge M,\ \sigma(n) \ge N$.</li>
      <li><strong>Step 3 (Combine thresholds — by substitution $k = \sigma(n)$):</strong> For every $n \ge M$, setting $k = \sigma(n) \ge N$ yields $|b_n - L| = |a_{\sigma(n)} - L| < \varepsilon$. Hence $\lim_{n\to\infty} b_n = L$. $\square$</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> Rearranging terms of a convergent sequence never changes its limit because any finite initial segment $\{1, \dots, N-1\}$ of indices is exhausted after finitely many steps $M = 1 + \max_{k < N} \sigma^{-1}(k)$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 利用双射的逆映射 $\sigma^{-1}$ 将前 $N-1$ 个下标 $\{1, \dots, N-1\}$ 拉回有限个原像，取 $M$ 大于这有限个原像的最大值，即可保证 $n \ge M$ 时 $\sigma(n) \ge N$。</p>
    <p><strong>1. 利用双射逆像与有限集最大值构造阈值 $M$：</strong></p>
    <ol>
      <li><strong>第一步（特例 $N = 1$ —— 依据陪域 $\mathbb{Z}_+$）：</strong> 当 $N = 1$ 时，因陪域为 $\mathbb{Z}_+ = \{1, 2, \dots\}$，直接取 $M = 1$ 即对一切 $n \ge 1$ 有 $\sigma(n) \ge 1$。</li>
      <li><strong>第二步（有限集原像 —— 依据命题 1.32）：</strong> 当 $N \ge 2$ 时，因 $\sigma : \mathbb{Z}_+ \to \mathbb{Z}_+$ 是双射，反函数 $\sigma^{-1} : \mathbb{Z}_+ \to \mathbb{Z}_+$ 存在，有限集 $F = \{1, 2, \dots, N - 1\}$ 的逆像集为非空有限集 $\sigma^{-1}(F) = \{\sigma^{-1}(1), \dots, \sigma^{-1}(N - 1)\} \subset \mathbb{Z}_+$。</li>
      <li><strong>第三步（取有限集最大值 —— 依据定义 1.10）：</strong> 非空有限实数集必有最大值，定义正整数
      $$M := 1 + \max\big\{\sigma^{-1}(1),\ \sigma^{-1}(2),\ \dots,\ \sigma^{-1}(N - 1)\big\} \in \mathbb{Z}_+.$$
      对一切 $n \ge M$ 及任意 $1 \le k \le N - 1$，均有 $n > \sigma^{-1}(k) \implies n \neq \sigma^{-1}(k) \implies \sigma(n) \neq k$，故正整数 $\sigma(n) \ge N$。 $\square$</li>
    </ol>
    <p><strong>2. 证明重排数列 $b_n \to L$：</strong></p>
    <ol>
      <li><strong>第一步（对 $(a_k)$ 取阈值 $N$ —— 依据收敛定义 2.2）：</strong> 任给 $\varepsilon > 0$。因 $\lim_{k\to\infty} a_k = L$，存在 $N \in \mathbb{Z}_+$ 使得对一切 $k \ge N$ 有 $|a_k - L| < \varepsilon$。</li>
      <li><strong>第二步（对双射 $\sigma$ 取阈值 $M$ —— 依据第 (1) 问）：</strong> 对此固定的 $N$，由第 (1) 问知存在 $M \in \mathbb{Z}_+$，使得当 $n \ge M$ 时恒有 $\sigma(n) \ge N$。</li>
      <li><strong>第三步（串联下标得证 —— 依据复合代换 $k = \sigma(n)$）：</strong> 对一切 $n \ge M$，令 $k = \sigma(n) \ge N$ 立得 $|b_n - L| = |a_{\sigma(n)} - L| < \varepsilon$，故 $\lim_{n\to\infty} b_n = L$。 $\square$</li>
    </ol>
    <p><em><strong>方法总结：</strong> 收敛数列的任意重排仍收敛于同一极限，因为前有限项下标集 $\{1, \dots, N-1\}$ 的原像集在有限步 $M = 1 + \max_{k < N} \sigma^{-1}(k)$ 后即被完全穷尽；其核心桥梁是“有限集合在双射下的原像集仍有限且有最大值”。</em></p>`
  }
];

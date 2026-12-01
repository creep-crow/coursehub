/* Course: sas | ch1_foundations.js — Notes Ch 1 (1.1–1.4, pp. 5–14), Lec 1 Slides (2–12/13) & Seminar 1 (pp. 1–9) */
CourseHub.data("sas").ch1 = {
  id: "ch1",
  number: "Chapter 1 · Notes 1.1–1.4, Lec 1 & Sem 1",
  titleEn: "Foundations: Sets, Ordered Fields & Real Completeness",
  titleZh: "第 1 章：集合、序结构与实数完备性",
  subtitleEn: "Sets and strict subset notation, ordered sets and supremum/infimum, why Q has gaps (irrationality of sqrt(2)), fields and ordered fields, the Completeness Axiom of R, Archimedean property, denseness of Q, nth roots, intervals, modulus & triangle inequalities, and Seminar 1 proof-gap diagnostics.",
  subtitleZh: "集合与真子集记号、有序集与上下确界、有理数集的“空洞”（根号 2 无理性）、域与有序域公理、实数完备性公理（确界原理）、阿基米德性质、有理数稠密性、n 次方根、区间、绝对值与三角/反三角不等式，以及 Seminar 1 四组证明漏洞诊断。",
  examWeight: "全卷逻辑地基 · 确界、阿基米德、三角不等式与证明严谨性（含 Seminar 1 四组漏洞诊断）",
  keyTakeaways: [
    {
      en: "In J1SAS, the natural numbers are $\\mathbb{N} := \\{1, 2, 3, \\dots\\}$ (excluding $0$; include $0$ explicitly as $\\mathbb{N} \\cup \\{0\\}$), and $A \\subset B$ strictly denotes a proper subset ($A \\subseteq B$ and $A \\neq B$), giving $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.",
      zh: "本课程严格约定自然数集 $\\mathbb{N} := \\{1, 2, 3, \\dots\\}$（不含 $0$；含 $0$ 时显式写作 $\\mathbb{N} \\cup \\{0\\}$），且 $A \\subset B$ 专指真子集（$A \\subseteq B$ 且 $A \\neq B$），从而有严格包含链 $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$。"
    },
    {
      en: "A strict total order $\\prec$ requires both trichotomy and transitivity (excluding $\\le$, $\\neq$, and $\\subset$ on $\\mathcal{P}(\\mathbb{Q})$). Whenever $\\sup E$ or $\\inf E$ exists, it is unique, but existence fails in $\\mathbb{Q}$ because $\\sqrt{2} \\notin \\mathbb{Q}$.",
      zh: "严格全序 $\\prec$ 必须同时满足三分律与传递性（$\\le$、$\\neq$ 及幂集上的 $\\subset$ 均不满足）。上确界 $\\sup E$ 与下确界 $\\inf E$ 若存在则必唯一，但有理数集 $\\mathbb{Q}$ 因 $\\sqrt{2} \\notin \\mathbb{Q}$ 而不满足上确界性质。"
    },
    {
      en: "Every ordered field satisfies $0x = 0$, sign-reversal under negative multiplication, and $x^2 \\succ 0$ for all $x \\neq 0$ (hence $1 \\succ 0$). Consequently, neither finite fields such as $\\{a, b\\}$ nor the complex field $\\mathbb{C}$ can be endowed with an order compatible with their field operations.",
      zh: "任意有序域必满足 $0x = 0$、乘负数反向及非零元平方恒正（$x \\neq 0 \\Rightarrow x^2 \\succ 0$，特别地 $1 \\succ 0$）。由此直接排除二元有限域 $\\{a, b\\}$ 与复数域 $\\mathbb{C}$ 成为有序域的可能。"
    },
    {
      en: "The real field $\\mathbb{R}$ is defined axiomatically as an ordered field containing $\\mathbb{Q}$ with the least-upper-bound property (Completeness Axiom). This single axiom implies the greatest-lower-bound property, the Archimedean property, the denseness of $\\mathbb{Q}$ in $\\mathbb{R}$, and unique positive $n$th roots $x^{1/n}$.",
      zh: "实数域 $\\mathbb{R}$ 公理化地定义为包含 $\\mathbb{Q}$ 且满足确界原理（上确界性质 / 完备性公理）的有序域。仅此一条完备性公理即可推出下确界性质、阿基米德性质、$\\mathbb{Q}$ 在 $\\mathbb{R}$ 中的稠密性以及正实数 $n$ 次方根 $x^{1/n}$ 的存在唯一性。"
    },
    {
      en: "Absolute-value bounds ($|a+b| \\le |a|+|b|$ and the reverse triangle inequality $||x|-|y|| \\le |x-y|$, tested in 2024–25 Q1(b)) power every $\\varepsilon$–$N$ proof ahead, while Seminar 1 establishes four non-negotiable rigor checks: assume coprimality, verify non-emptiness/boundedness/no maximum, derive unboundedness of $\\mathbb{N}$ from completeness, and check all sign cases.",
      zh: "三角不等式 $|a+b| \\le |a|+|b|$ 与反三角不等式 $||x|-|y|| \\le |x-y|$（2024–25 Q1(b) 考点）是后续全部 $\\varepsilon$–$N$ 证明的核心工具；Seminar 1 更确立了四条不可逾越的严谨红线：化简互素、核查非空/有界/无最大元、由确界原理证 $\\mathbb{N}$ 无上界、讨论全部符号情形。"
    }
  ],
  sections: [
    {
      id: "1.1",
      titleEn: "1.1 Sets, Set Operations & Number-Set Conventions (Notes pp. 5–6)",
      titleZh: "1.1 集合、集合运算与数系记号约定（讲义 pp. 5–6）",
      intuition: {
        en: String.raw`<p><strong>Why Start a Sequences and Series Course with Set Notation?</strong> Every theorem in real analysis makes a claim about a collection of numbers: the set of upper bounds of a sequence, the set of indices beyond $N$, or the convergence set $S$ of a power series. Before writing a single limit, we need unambiguous symbols so that "contained in", "strictly smaller than", and "natural number" mean the exact same thing to both reader and examiner.</p>
        <p>Think of a set as a clearly labelled box where order and repetition do not matter ($\{1, 6, 2\} = \{6, 1, 2\}$). Pay special attention to two J1SAS conventions right from page 5: $\mathbb{N}$ starts at $1$ (not $0$), and $\subset$ always means <em>proper</em> subset (excluding equality).</p>`,
        zh: String.raw`<p><strong>为什么数列与级数课要从集合记号讲起？</strong> 实分析中的每一条定理都在刻画某类数的集合——例如数列的上界集合、超过阈值 $N$ 的下标集合、或幂级数的收敛域 $S$。在写出第一个极限之前，必须先把“包含”“真包含”和“自然数从几开始”等基础符号完全对齐，避免读题与证明时产生歧义。</p>
        <p>可以把集合直观理解为一只贴好标签的容器：里面元素的排列顺序和重复书写都不改变集合本身（$\{1, 6, 2\} = \{6, 1, 2\}$）。从讲义第 5 页起务必牢记 J1SAS 的两条硬约定：自然数集 $\mathbb{N}$ 从 $1$ 开始（不含 $0$），且符号 $\subset$ 严格表示<strong>真子集</strong>（不含相等）。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 1–2 & Remark 1 (Sets, Subsets, Operations & Number Hierarchy)",
          labelZh: "定义 1–2 与注记 1（集合、子集与真子集、集合运算与数系包含链）",
          contentEn: String.raw`<p>A <strong>set</strong> (集合) is a collection of objects called its <strong>elements</strong> (or members); $x \in A$ means $x$ belongs to $A$, and $x \notin A$ means it does not. The set with no elements is the <strong>empty set</strong> $\emptyset$. Given an ambient set $\Omega$, we form subsets via set-builder notation $\{x \in \Omega : x \text{ has property } P\}$.</p>
          <ul>
            <li><strong>Definition 1 (Subset &amp; Proper Subset, Notes p. 5):</strong> If every element of $A$ belongs to $B$ (i.e., $x \in A \Rightarrow x \in B$), then $A$ is a <strong>subset</strong> of $B$, written $A \subseteq B$ (or $B \supseteq A$). Set equality is double inclusion: $A = B \iff (A \subseteq B \text{ and } B \subseteq A)$. If $A \subseteq B$ and $A \neq B$, then $A$ is a <strong>proper subset</strong> of $B$, written $A \subset B$ (or $B \supset A$). The empty set $\emptyset$ is a subset of every set.</li>
            <li><strong>Definition 2 (Set Operations, Notes p. 5):</strong> For subsets $A, B \subseteq \Omega$:
              <table class="step-table">
                <thead>
                  <tr><th>Operation</th><th>Notation</th><th>Definition</th></tr>
                </thead>
                <tbody>
                  <tr><td>Union (并集)</td><td>$A \cup B$</td><td>$\{x \in \Omega : x \in A \text{ or } x \in B\}$</td></tr>
                  <tr><td>Intersection (交集)</td><td>$A \cap B$</td><td>$\{x \in \Omega : x \in A \text{ and } x \in B\}$</td></tr>
                  <tr><td>Relative complement (差集)</td><td>$A \setminus B$</td><td>$\{x \in A : x \in A \text{ and } x \notin B\}$</td></tr>
                  <tr><td>Complement in $\Omega$ (补集)</td><td>$B^c$</td><td>$\Omega \setminus B$</td></tr>
                  <tr><td>Disjoint sets (不相交)</td><td>$A \cap B = \emptyset$</td><td>$A$ and $B$ share no common elements</td></tr>
                </tbody>
              </table>
            </li>
            <li><strong>Standard Number Sets &amp; Remark 1 (Notes p. 6):</strong> We denote the <strong>natural numbers</strong> by $\mathbb{N} := \{1, 2, 3, \dots\}$, the <strong>integers</strong> by $\mathbb{Z}$, and the <strong>rational numbers</strong> by $\mathbb{Q} = \left\{\frac{p}{q} : p, q \in \mathbb{Z},\ q \neq 0\right\}$ (Lec 1 Slide 6/13). These form the strict chain $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q}$. Remark 1 assumes all familiar arithmetic and order properties ($<, >, \le, \ge$) on $\mathbb{Q}$ are already known.</li>
          </ul>
          <p><em>Source erratum note (Notes p. 5, Def. 2(2)):</em> The printed PDF omits $\in$ and prints $x\Omega$ in the definition of $A \cap B$; the mathematically correct statement is $\{x \in \Omega : x \in A \text{ and } x \in B\}$.</p>`,
          contentZh: String.raw`<p><strong>集合（set）</strong>是由若干对象组成的整体，其中的对象称为<strong>元素（element）</strong>；$x \in A$ 表示 $x$ 属于 $A$，$x \notin A$ 表示不属于。不含任何元素的集合称为<strong>空集（empty set）</strong>，记作 $\emptyset$。给定全集 $\Omega$ 时，常用描述法 $\{x \in \Omega : x \text{ 满足性质 } P\}$ 定义子集。</p>
          <ul>
            <li><strong>定义 1（子集与真子集，讲义 p. 5）：</strong> 若 $A$ 的每个元素都属于 $B$（即 $x \in A \Rightarrow x \in B$），则称 $A$ 是 $B$ 的<strong>子集（subset）</strong>，记作 $A \subseteq B$（或 $B \supseteq A$）。集合相等定义为双向包含：$A = B \iff (A \subseteq B \text{ 且 } B \subseteq A)$。若 $A \subseteq B$ 且 $A \neq B$，则称 $A$ 是 $B$ 的<strong>真子集（proper subset）</strong>，记作 $A \subset B$（或 $B \supset A$）。空集 $\emptyset$ 是任意集合的子集。</li>
            <li><strong>定义 2（集合运算，讲义 p. 5）：</strong> 对 $\Omega$ 的任意两个子集 $A, B \subseteq \Omega$：
              <table class="step-table">
                <thead>
                  <tr><th>运算名称</th><th>记号</th><th>严格定义</th></tr>
                </thead>
                <tbody>
                  <tr><td>并集（Union）</td><td>$A \cup B$</td><td>$\{x \in \Omega : x \in A \text{ 或 } x \in B\}$</td></tr>
                  <tr><td>交集（Intersection）</td><td>$A \cap B$</td><td>$\{x \in \Omega : x \in A \text{ 且 } x \in B\}$</td></tr>
                  <tr><td>相对补集 / 差集（Difference）</td><td>$A \setminus B$</td><td>$\{x \in A : x \in A \text{ 且 } x \notin B\}$</td></tr>
                  <tr><td>补集（Complement）</td><td>$B^c$</td><td>$\Omega \setminus B$</td></tr>
                  <tr><td>不相交（Disjoint）</td><td>$A \cap B = \emptyset$</td><td>$A$ 与 $B$ 没有公共元素</td></tr>
                </tbody>
              </table>
            </li>
            <li><strong>数系记号与注记 1（讲义 p. 6）：</strong> 记<strong>自然数集（natural numbers）</strong> $\mathbb{N} := \{1, 2, 3, \dots\}$、<strong>整数集</strong> $\mathbb{Z}$、<strong>有理数集</strong> $\mathbb{Q} = \left\{\frac{p}{q} : p, q \in \mathbb{Z},\ q \neq 0\right\}$（第 1 讲课件 p. 6/13），三者满足严格真包含链 $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q}$。注记 1 说明本课默认已知有理数上的常规四则运算与大小关系。</li>
          </ul>
          <p><em>讲义勘误提示（讲义 p. 5 定义 2(2)）：</em> 原 PDF 在交集定义中漏印了 $\in$（印作 $x\Omega$），正确写法为 $\{x \in \Omega : x \in A \text{ 且 } x \in B\}$。</p>`,
          noteEn: String.raw`<strong>Why these conventions matter &amp; common pitfalls:</strong> (1) Because $\mathbb{N}$ excludes $0$, series indexed over $n \in \mathbb{N}$ start at $n = 1$, avoiding division by zero in $\frac{1}{n}$; whenever $0$ is included (such as power series), J1SAS explicitly writes $\mathbb{N} \cup \{0\}$. (2) <strong>Common error $\to$ fix:</strong> Writing $1 \subseteq \{1, 2\}$ or $\{1\} \in \{1, 2\}$ confuses element membership ($\in$) with subset inclusion ($\subseteq$). Write $1 \in \{1, 2\}$ and $\{1\} \subseteq \{1, 2\}$ (and note the boundary case $\emptyset \subseteq A$ is vacuously true for every set $A$, including $\emptyset \subseteq \emptyset$, whereas $\emptyset \subset \emptyset$ is false!).`,
          noteZh: String.raw`<strong>为何如此约定与常见误区：</strong> (1) $\mathbb{N}$ 不含 $0$ 可使 $\frac{1}{n}$、$\sum_{n=1}^\infty a_n$ 等常见表达式自然规避除零问题；若需包含 $0$（如幂级数），课程会明确写作 $\mathbb{N} \cup \{0\}$。(2) <strong>常见错误 $\to$ 正确写法：</strong> 把元素属于（$\in$）与子集包含（$\subseteq$）混写为 $1 \subseteq \{1, 2\}$ 或 $\{1\} \in \{1, 2\}$ 是典型概念混淆，正确写法应为 $1 \in \{1, 2\}$ 与 $\{1\} \subseteq \{1, 2\}$。边界情形：空集满足 $\emptyset \subseteq A$ 对任意集合 $A$ 恒真（含 $\emptyset \subseteq \emptyset$），但 $\emptyset \subset \emptyset$ 为假。`
        }
      ]
    },
    {
      id: "1.2",
      titleEn: "1.2 Ordered Sets, Bounds & Supremum/Infimum (Notes pp. 6–9; Lec 1 Slides 5–9; Sem 1 Proofs 1–2)",
      titleZh: "1.2 有序集、上下界与上下确界（讲义 pp. 6–9；第 1 讲课件 5–9；Seminar 1 证明 1–2）",
      intuition: {
        en: String.raw`<p><strong>Why Aren't the Rational Numbers Enough for Calculus?</strong> At first glance, $\mathbb{Q}$ looks completely packed: between any two fractions lies their average. Yet if you draw the square of side length $1$, its diagonal has length $\sqrt{2}$, which slips straight through a microscopic "hole" in $\mathbb{Q}$ (Lec 1 Slide 6/13). Worse still, bounded increasing sequences of rational approximations such as $1, 1.4, 1.41, 1.414, \dots$ march toward that hole and have nowhere to land inside $\mathbb{Q}$.</p>
        <p>To make "no holes" mathematically precise, we first formalize what an <strong>order</strong> is, then define the tightest possible ceiling on a set — its <strong>supremum</strong> (least upper bound). The real numbers will be characterized by the guarantee that every nonempty bounded-above set hits a well-defined ceiling instead of falling into a gap.</p>`,
        zh: String.raw`<p><strong>有理数已经这么密了，为什么还不够做微积分？</strong> 乍看之下，$\mathbb{Q}$ 似乎密不透风——任意两个分数之间都夹着它们的平均值。但边长为 $1$ 的正方形对角线长度 $\sqrt{2}$ 却恰好落进了 $\mathbb{Q}$ 的一道微观“空洞”里（第 1 讲课件 6/13）。更严重的是，有理数递增有界数列 $1, 1.4, 1.41, 1.414, \dots$ 一路逼近这个空洞，却在 $\mathbb{Q}$ 内部找不到任何落脚点——极限会“凭空消失”。</p>
        <p>为了把“数轴没有空洞”变成可严格证明的数学语言，我们首先公理化<strong>序关系（order）</strong>，再定义集合最紧的天花板——<strong>上确界（supremum）</strong>。能否让每个非空有上界的集合都存在上确界，正是区分有理数 $\mathbb{Q}$ 与实数 $\mathbb{R}$ 的分水岭。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 3–4 & Examples 1–5 (Strict Total Order & Non-Order Counterexamples)",
          labelZh: "定义 3–4 与例 1–5（严格全序关系、有序集与三大非序反例）",
          contentEn: String.raw`<p><strong>Definition 3 (Strict Total Order, Notes p. 6):</strong> Let $S$ be a set. A <strong>(strict total) order</strong> on $S$ is a relation $\prec$ satisfying two axioms:</p>
          <ol>
            <li><strong>Trichotomy (三分律):</strong> For any $x, y \in S$, <em>one and only one</em> of $x \prec y$ ("$x$ precedes $y$"), $x = y$, or $y \prec x$ holds.</li>
            <li><strong>Transitivity (传递性):</strong> For any $x, y, z \in S$, if $x \prec y$ and $y \prec z$, then $x \prec z$.</li>
          </ol>
          <p><strong>Definition 4 (Ordered Set, Notes pp. 6–7):</strong> A set $S$ endowed with an order $\prec$ is an <strong>ordered set</strong> $(S, \prec)$. Derived relations are defined by: $x \preceq y \iff (x \prec y \text{ or } x = y)$, $y \succ x \iff x \prec y$, and $y \succeq x \iff (y \succ x \text{ or } y = x)$.</p>
          <p><strong>Examples and Counterexamples (Notes Ex. 1–5, p. 6):</strong></p>
          <table class="step-table">
            <thead>
              <tr><th>Example</th><th>Set $S$ &amp; Relation</th><th>Order under Def. 3?</th><th>Reason / Counterexample</th></tr>
            </thead>
            <tbody>
              <tr><td>Ex. 1 &amp; 2</td><td>$\mathbb{Q}$ with $>$ or $<$</td><td>Yes</td><td>Both trichotomy and transitivity hold.</td></tr>
              <tr><td>Ex. 3</td><td>$\mathbb{Q}$ with $\le$</td><td><strong>No</strong></td><td>Fails trichotomy: when $y = x$, all three of $x \le y$, $x = y$, $y \le x$ hold simultaneously.</td></tr>
              <tr><td>Ex. 4</td><td>$\mathbb{Q}$ with $\neq$</td><td><strong>No</strong></td><td>Fails transitivity: $1 \neq 0$ and $0 \neq 1$, yet $1 = 1$.</td></tr>
              <tr><td>Ex. 5</td><td>$\mathcal{P}(\mathbb{Q})$ with $\subset$</td><td><strong>No</strong></td><td>Transitive, but fails trichotomy: for $A=\{1,2\}$ and $B=\{2,3\}$, none of $A \subset B$, $A = B$, $B \subset A$ holds.</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p><strong>定义 3（严格全序关系，讲义 p. 6）：</strong> 设 $S$ 为集合。若 $S$ 上的二元关系 $\prec$ 满足以下两条公理，则称 $\prec$ 为 $S$ 上的一个<strong>（严格全）序（order）</strong>：</p>
          <ol>
            <li><strong>三分律（Trichotomy）：</strong> 对任意 $x, y \in S$，三个关系 $x \prec y$（“$x$ 排在 $y$ 前”）、$x = y$、$y \prec x$ 中<strong>有且仅有一个</strong>成立。</li>
            <li><strong>传递性（Transitivity）：</strong> 对任意 $x, y, z \in S$，若 $x \prec y$ 且 $y \prec z$，则 $x \prec z$。</li>
          </ol>
          <p><strong>定义 4（有序集，讲义 pp. 6–7）：</strong> 赋予了序关系 $\prec$ 的集合称为<strong>有序集（ordered set）</strong>，记作 $(S, \prec)$。由此派生出三个记号：$x \preceq y \iff (x \prec y \text{ 或 } x = y)$，$y \succ x \iff x \prec y$，以及 $y \succeq x \iff (y \succ x \text{ 或 } y = x)$。</p>
          <p><strong>正例与三大经典反例（讲义例 1–5，p. 6）：</strong></p>
          <table class="step-table">
            <thead>
              <tr><th>讲义例题</th><th>集合 $S$ 与关系</th><th>是否满足定义 3？</th><th>原因 / 反例</th></tr>
            </thead>
            <tbody>
              <tr><td>例 1、例 2</td><td>$\mathbb{Q}$ 上的 $>$ 或 $<$</td><td>是</td><td>同时满足三分律与传递性（注意 $>$ 也是合法的序，序未必表示“更小”）。</td></tr>
              <tr><td>例 3</td><td>$\mathbb{Q}$ 上的 $\le$</td><td><strong>否</strong></td><td>违背三分律：取 $y = x$ 时，$x \le y$、$x = y$、$y \le x$ 三个条件同时成立，不满足“恰有一个”。</td></tr>
              <tr><td>例 4</td><td>$\mathbb{Q}$ 上的 $\neq$</td><td><strong>否</strong></td><td>违背传递性：取 $x = z = 1,\ y = 0$，有 $1 \neq 0$ 且 $0 \neq 1$，但 $1 \neq 1$ 不成立。</td></tr>
              <tr><td>例 5</td><td>幂集 $\mathcal{P}(\mathbb{Q})$ 上的 $\subset$</td><td><strong>否</strong></td><td>虽具传递性，但违背三分律：$A=\{1,2\}$ 与 $B=\{2,3\}$ 互不包含且不相等。</td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<strong>Why strict trichotomy &amp; what it excludes:</strong> Definition 3 excludes both reflexive relations ($\le$) and partial orders with incomparable pairs ($\subset$ on $\mathcal{P}(\mathbb{Q})$). Crucially, $\prec$ is an abstract relation, not necessarily "less than": Example 1 proves $>$ is also a valid order on $\mathbb{Q}$.`,
          noteZh: String.raw`<strong>为何采用严格三分律与易错点：</strong> 定义 3 排除了带等号的自反关系（如 $\le$）以及存在不可比元素的偏序（如幂集上的 $\subset$）。同时要注意，$\prec$ 只是抽象序关系而非必须是“小于”——例 1 表明把常规顺序完全颠倒的 $>$ 同样满足定义 3。`
        },
        {
          type: "definition",
          labelEn: "Definitions 5–9 & Examples 6–7 (Upper/Lower Bounds, Supremum, Infimum & Uniqueness)",
          labelZh: "定义 5–9 与例 6–7（上界/下界、上确界/下确界及其唯一性）",
          contentEn: String.raw`<p>Let $(S, \prec)$ be an ordered set and $\emptyset \neq E \subseteq S$:</p>
          <ul>
            <li><strong>Upper &amp; Lower Bounds (Defs. 5 &amp; 8, Notes pp. 7–8):</strong> $E$ is <strong>bounded above</strong> (有上界) if $\exists y \in S$ such that $x \preceq y$ for all $x \in E$ ($y$ is an <strong>upper bound</strong> of $E$). Symmetrically, $E$ is <strong>bounded below</strong> (有下界) if $\exists y \in S$ such that $x \succeq y$ for all $x \in E$ ($y$ is a <strong>lower bound</strong> of $E$). <em>(Ex. 6, p. 7: in $(\mathbb{Q}, <)$, $\{0,1,2\}$ is bounded above by $3$.)</em></li>
            <li><strong>Supremum / Least Upper Bound (Def. 6, Notes p. 7; Lec 1 Slide 5/13):</strong> When $E$ is bounded above, $\alpha \in S$ is the <strong>supremum</strong> (or <strong>least upper bound</strong>, 上确界) of $E$ in $S$, written $\alpha = \sup E$, if:
              <ol>
                <li>$\alpha$ is an upper bound of $E$ ($\forall x \in E,\ x \preceq \alpha$); and</li>
                <li>For every $\gamma \in S$ with $\gamma \prec \alpha$, $\gamma$ is <em>not</em> an upper bound of $E$ (equivalently, $\alpha \preceq M$ for every upper bound $M$ of $E$).</li>
              </ol>
              <em>(Ex. 7, p. 7: in $(\mathbb{Q}, <)$, the upper bounds of $\{0,1,2\}$ are $\{x \in \mathbb{Q} : x \ge 2\}$, whose smallest element is $\sup\{0,1,2\} = 2$.)</em>
            </li>
            <li><strong>Infimum / Greatest Lower Bound (Def. 9, Notes p. 8):</strong> When $E$ is bounded below, $\alpha \in S$ is the <strong>infimum</strong> (or <strong>greatest lower bound</strong>, 下确界) of $E$ in $S$, written $\alpha = \inf E$, if $\alpha$ is a lower bound of $E$ and no $\gamma \succ \alpha$ is a lower bound of $E$.</li>
            <li><strong>Least Upper Bound Property (Def. 7, Notes p. 8; Lec 1 Slide 7/13):</strong> $(S, \prec)$ has the <strong>least upper bound property</strong> (上确界性质 / l.u.b. property) if every nonempty bounded-above subset $E \subseteq S$ has a supremum in $S$. <em>Extended-line shorthand (Lec 1 Slide 5/13):</em> if $X$ is not bounded above, one sometimes writes $\sup X := \infty$; and $\sup \emptyset := -\infty$.</li>
          </ul>`,
          contentZh: String.raw`<p>设 $(S, \prec)$ 为有序集，且 $\emptyset \neq E \subseteq S$：</p>
          <ul>
            <li><strong>上界与下界（定义 5、定义 8，讲义 pp. 7–8）：</strong> 若存在 $y \in S$ 使对一切 $x \in E$ 均有 $x \preceq y$，则称 $E$ <strong>有上界（bounded above）</strong>，$y$ 为 $E$ 的一个<strong>上界（upper bound）</strong>；对称地，若存在 $y \in S$ 使对一切 $x \in E$ 均有 $x \succeq y$，则称 $E$ <strong>有下界（bounded below）</strong>，$y$ 为 $E$ 的一个<strong>下界（lower bound）</strong>。<em>（例 6，p. 7：在 $(\mathbb{Q}, <)$ 中，$\{0,1,2\}$ 有上界 $3$。）</em></li>
            <li><strong>上确界（定义 6，讲义 p. 7；第 1 讲课件 5/13）：</strong> 设 $E$ 有上界。若 $\alpha \in S$ 满足以下两条，则称 $\alpha$ 为 $E$ 在 $S$ 中的<strong>上确界（supremum / least upper bound）</strong>，记作 $\alpha = \sup E$：
              <ol>
                <li>$\alpha$ 是 $E$ 的上界（$\forall x \in E,\ x \preceq \alpha$）；</li>
                <li>任何比 $\alpha$ 小的元素 $\gamma \prec \alpha$ 都<strong>不是</strong> $E$ 的上界（等价地：对 $E$ 的任意上界 $M$ 皆有 $\alpha \preceq M$）。</li>
              </ol>
              <em>（例 7，p. 7：$\{0,1,2\}$ 在 $\mathbb{Q}$ 中的全体上界为 $\{x \in \mathbb{Q} : x \ge 2\}$，其最小元为 $\sup\{0,1,2\} = 2$。）</em>
            </li>
            <li><strong>下确界（定义 9，讲义 p. 8）：</strong> 设 $E$ 有下界。若 $\alpha \in S$ 是 $E$ 的下界且任何满足 $\gamma \succ \alpha$ 的元素都不是 $E$ 的下界，则称 $\alpha$ 为 $E$ 的<strong>下确界（infimum / greatest lower bound）</strong>，记作 $\alpha = \inf E$。</li>
            <li><strong>上确界性质（定义 7，讲义 p. 8；第 1 讲课件 7/13）：</strong> 若 $(S, \prec)$ 中每一个<strong>非空且有上界</strong>的子集 $E \subseteq S$ 都在 $S$ 内存在上确界，则称 $(S, \prec)$ 具有<strong>上确界性质（l.u.b. property）</strong>。<em>（扩充约定，第 1 讲课件 5/13：若 $X$ 无上界则记 $\sup X := \infty$，并约定 $\sup \emptyset := -\infty$。）</em></li>
          </ul>`,
          proofEn: String.raw`<p><strong>Uniqueness and Minimal-Upper-Bound Characterization of $\sup E$ (Notes p. 7; Lec 1 Slide 5/13):</strong></p>
          <ol>
            <li><strong>Uniqueness:</strong> Suppose both $\alpha$ and $\beta$ are suprema of $E$ in $(S, \prec)$. By trichotomy (Definition 3), exactly one of $\alpha \prec \beta$, $\beta \prec \alpha$, or $\alpha = \beta$ holds. If $\alpha \prec \beta$, then since $\beta = \sup E$, Definition 6(2) implies $\alpha$ is not an upper bound of $E$, contradicting $\alpha = \sup E$. Symmetrically, $\beta \prec \alpha$ contradicts $\beta = \sup E$. Hence $\alpha = \beta$. <em>(Equivalently, Lec 1 Slide 5/13 notes $\alpha \preceq \beta$ and $\beta \preceq \alpha \implies \alpha = \beta$.)</em></li>
            <li><strong>Least element of upper bounds $F$:</strong> Let $F$ be the set of all upper bounds of $E$ in $S$. If $\sup E$ exists, then $\sup E \in F$ by Definition 6(1). For any $\alpha' \in F$, we cannot have $\alpha' \prec \sup E$ (otherwise Definition 6(2) would give $\alpha' \notin F$). By trichotomy, $\sup E \preceq \alpha'$ for every $\alpha' \in F$, so $\sup E$ is the least element of $F$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>$\sup E$ 的唯一性与“上界集最小元”刻画（讲义 p. 7；第 1 讲课件 5/13）：</strong></p>
          <ol>
            <li><strong>唯一性证明：</strong> 设 $\alpha, \beta \in S$ 都是 $E$ 的上确界。由序的三分律（定义 3），$\alpha \prec \beta$、$\beta \prec \alpha$、$\alpha = \beta$ 三者必居其一。若 $\alpha \prec \beta$，因 $\beta = \sup E$，由定义 6 第二条知 $\alpha$ 不是 $E$ 的上界，与 $\alpha = \sup E$ 矛盾；同理 $\beta \prec \alpha$ 也导致矛盾。故必有 $\alpha = \beta$。<em>（等价写法如第 1 讲课件 5/13：$\alpha \preceq \beta$ 且 $\beta \preceq \alpha \Rightarrow \alpha = \beta$。）</em></li>
            <li><strong>上界集 $F$ 的最小元刻画：</strong> 记 $F$ 为 $E$ 在 $S$ 中的全体上界组成的集合。若 $\sup E$ 存在，则由定义 6(1) 有 $\sup E \in F$；对任意 $\alpha' \in F$，不可能有 $\alpha' \prec \sup E$（否则由定义 6(2) 知 $\alpha' \notin F$，矛盾）。由三分律即得 $\sup E \preceq \alpha'$ 对所有 $\alpha' \in F$ 成立，因此 $\sup E$ 正是 $F$ 的最小元素。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<strong>Existence vs. Uniqueness (Lec 1 Slide 5/13):</strong> The lecture slide circles the word <em>"If"</em> in red in Definition 6: uniqueness of $\sup E$ is ALWAYS true in every ordered set, whereas <em>existence</em> is NOT automatic — it depends on the ambient ordered set $S$ (for example, $E = \{p \in \mathbb{Q} : p > 0,\ p^2 < 2\}$ has a supremum in $\mathbb{R}$, namely $\sqrt{2}$, but NO supremum in $\mathbb{Q}$).`,
          noteZh: String.raw`<strong>存在性与唯一性的本质区别（第 1 讲课件 5/13）：</strong> 课件用红圈特别标出定义中的“<em>If</em>（如果存在）”——在任何有序集中，上确界的<strong>唯一性</strong>永远成立，但<strong>存在性</strong>绝非理所当然，它取决于所在环境集合 $S$（例如 $E = \{p \in \mathbb{Q} : p > 0,\ p^2 < 2\}$ 在 $\mathbb{R}$ 中有上确界 $\sqrt{2}$，在 $\mathbb{Q}$ 中却无上确界）。`
        },
        {
          type: "lemma",
          labelEn: "Lemma 1 & Example 8 (Irrationality of sqrt(2) & Q Lacks the l.u.b. Property)",
          labelZh: "引理 1 与例 8（根号 2 的无理性与有理数集 Q 不满足上确界性质）",
          contentEn: String.raw`<ul>
            <li><strong>Lemma 1 (Notes p. 7; Lec 1 Slide 6/13; Sem 1 pp. 2–3):</strong> There is no rational number $x \in \mathbb{Q}$ satisfying $x^2 = 2$ (that is, $\sqrt{2} \notin \mathbb{Q}$).</li>
            <li><strong>Example 8 (Notes pp. 7–8; Lec 1 Slides 8–9/13; Sem 1 pp. 4–6):</strong> In $(\mathbb{Q}, <)$, the subset
            $$E = \{p \in \mathbb{Q} : p > 0,\ p^2 < 2\}$$
            is nonempty ($1 \in E$) and bounded above (e.g., by $2$ or $4$), its set of rational upper bounds is $F = \{p \in \mathbb{Q} : p > 0,\ p^2 > 2\}$, and $F$ has no smallest element. Therefore $E$ has <strong>no least upper bound in $\mathbb{Q}$</strong>, proving that $(\mathbb{Q}, <)$ does <strong>not</strong> have the least upper bound property.</li>
          </ul>
          <p><strong>Two Classical Updates Constructing a Smaller Upper Bound $q \in F$ ($q < p$):</strong></p>
          <ul>
            <li><strong>Rudin's update (Notes p. 8 &amp; Lec 1 Slides 8–9/13):</strong> Take $x = \frac{p^2 - 2}{p + 2} > 0$, giving $q = p - x = \frac{2(p + 1)}{p + 2} \in \mathbb{Q}^+$ (where $\mathbb{Q}^+ := \{r \in \mathbb{Q} : r > 0\}$) with $q^2 = 2 + \frac{2p^2 - 4}{(p+2)^2} > 2$.</li>
            <li><strong>Newton's step (Seminar 1 pp. 4, 6):</strong> Expand $(p - x)^2 = p^2 - 2px + x^2 > 2$, require $2px \le p^2 - 2$, and pick $x = \frac{p^2 - 2}{2p} > 0$, giving $q = p - \frac{p^2 - 2}{2p} = \frac{p^2 + 2}{2p} \in \mathbb{Q}^+$ with $0 < q < p$ and $q^2 = 2 + x^2 > 2$.</li>
          </ul>
          <p><em>Source errata note (Notes pp. 7–8, Ex. 8):</em> The printed PDF contains two typographical slips in Example 8 — p. 7 prints $16 = 4^2 < p^2 < 4$ (should be $< 2$), and p. 8 prints $(p - x(p^2 - 2))^2 > 2$ (should be $(p - x)^2 > 2$). Both are corrected in the proof below.</p>`,
          contentZh: String.raw`<ul>
            <li><strong>引理 1（讲义 p. 7；第 1 讲课件 6/13；Seminar 1 pp. 2–3）：</strong> 不存在有理数 $x \in \mathbb{Q}$ 满足 $x^2 = 2$（即 $\sqrt{2} \notin \mathbb{Q}$）。</li>
            <li><strong>例 8（讲义 pp. 7–8；第 1 讲课件 8–9/13；Seminar 1 pp. 4–6）：</strong> 在有序集 $(\mathbb{Q}, <)$ 中，子集
            $$E = \{p \in \mathbb{Q} : p > 0,\ p^2 < 2\}$$
            非空（$1 \in E$）且有上界（例如 $2$ 或 $4$），它在 $\mathbb{Q}$ 中的全体上界恰为 $F = \{p \in \mathbb{Q} : p > 0,\ p^2 > 2\}$，而 $F$ 没有最小元。因此 $E$ 在 $\mathbb{Q}$ 中<strong>不存在上确界</strong>，从而 $(\mathbb{Q}, <)$ <strong>不具有上确界性质</strong>。</li>
          </ul>
          <p><strong>构造更小上界 $q \in F$（$0 < q < p$）的两种经典步长：</strong></p>
          <ul>
            <li><strong>Rudin 步长（讲义 p. 8 与第 1 讲课件 8–9/13）：</strong> 令 $x = \frac{p^2 - 2}{p + 2} > 0$，得 $q = p - x = \frac{2(p + 1)}{p + 2} \in \mathbb{Q}^+$（记 $\mathbb{Q}^+ := \{r \in \mathbb{Q} : r > 0\}$），化简有 $q^2 = 2 + \frac{2p^2 - 4}{(p+2)^2} > 2$。</li>
            <li><strong>牛顿迭代步长（Seminar 1 pp. 4, 6）：</strong> 由 $(p - x)^2 = p^2 - 2px + x^2 > 2$ 出发，只需令 $2px \le p^2 - 2$，取 $x = \frac{p^2 - 2}{2p} > 0$，得 $q = p - \frac{p^2 - 2}{2p} = \frac{p^2 + 2}{2p} \in \mathbb{Q}^+$，自动满足 $0 < q < p$ 与 $q^2 = 2 + x^2 > 2$。</li>
          </ul>
          <p><em>讲义勘误提示（讲义 pp. 7–8 例 8）：</em> 原 PDF 有两处印刷笔误——第 7 页将 $16 = 4^2 < p^2 < 2$ 误印作 $< 4$，第 8 页将 $(p - x)^2 > 2$ 误印作 $(p - x(p^2 - 2))^2 > 2$；下方证明均已按正确数学式给出。</p>`,
          proofEn: String.raw`<p><strong>Part A — Rigorous Proof of Lemma 1 ($\sqrt{2} \notin \mathbb{Q}$, Notes p. 7 &amp; Sem 1 p. 3):</strong></p>
          <ol>
            <li><strong>Setup in lowest terms:</strong> Suppose for contradiction that $x \in \mathbb{Q}$ satisfies $x^2 = 2$. Write $x = \frac{m}{n}$ with $m, n \in \mathbb{Z}$, $n \neq 0$, and $m, n$ <strong>coprime</strong> ($\operatorname{hcf}(m, n) = 1$, i.e., no integer factor larger than $1$ divides both $m$ and $n$).</li>
            <li><strong>Parity of $m$:</strong> Squaring gives $m^2 = 2n^2$, so $m^2$ is even. Because the square of any odd integer $(2j+1)^2 = 2(2j^2+2j) + 1$ is odd, $m$ must be even.</li>
            <li><strong>Contradiction on $n$:</strong> Write $m = 2k$ ($k \in \mathbb{Z}$). Then $(2k)^2 = 2n^2 \implies 2k^2 = n^2$, so $n^2$ is even and hence $n$ is also even. Thus $2$ divides both $m$ and $n$, contradicting $\operatorname{hcf}(m, n) = 1$. $\square$</li>
          </ol>
          <p><strong>Part B — Complete Four-Step Proof of Example 8 (Notes pp. 7–8 &amp; Sem 1 pp. 4–6):</strong></p>
          <ol>
            <li><strong>$E$ is nonempty and bounded above in $\mathbb{Q}$:</strong> Since $1 \in \mathbb{Q}$, $1 > 0$, and $1^2 = 1 < 2$, we have $1 \in E$, so $E \neq \emptyset$. Moreover, $2$ is an upper bound of $E$: if some $p \in E$ satisfied $p > 2$, then $p^2 > 2p > 4$, contradicting $p^2 < 2$.</li>
            <li><strong>Every $p \in F$ is an upper bound of $E$:</strong> If $p \in F$ were not an upper bound of $E$, there would exist $r \in E$ with $0 < p < r$, giving $2 < p^2 < r^2 < 2$, contradiction.</li>
            <li><strong>Every rational upper bound of $E$ lies in $F$ (no upper bound in $E$):</strong> Any upper bound $y \in \mathbb{Q}$ of $E$ satisfies $y \ge 1 > 0$. By Lemma 1, $y^2 \neq 2$, so $y \in E \cup F$. Suppose for contradiction that $y \in E$ ($y^2 < 2$). Choose $n \in \mathbb{N}$ with $n > \max\left\{1, \frac{2y + 1}{2 - y^2}\right\}$ (which exists since $\frac{2y+1}{2-y^2} \in \mathbb{Q}$). Then
            $$\left(y + \frac{1}{n}\right)^2 = y^2 + \frac{2y}{n} + \frac{1}{n^2} \le y^2 + \frac{2y + 1}{n} < y^2 + (2 - y^2) = 2,$$
            so $y + \frac{1}{n} \in E$ with $y + \frac{1}{n} > y$, contradicting that $y$ is an upper bound of $E$. Hence $F$ is the exact set of rational upper bounds of $E$.</li>
            <li><strong>$F$ has no smallest element:</strong> Fix any $p \in F$ ($p > 0, p^2 > 2$). Using Rudin's update $q = p - \frac{p^2 - 2}{p + 2} = \frac{2(p + 1)}{p + 2}$, we have $q \in \mathbb{Q}$, $0 < q < p$ (since $\frac{p^2-2}{p+2} > 0$), and
            $$q^2 - 2 = \frac{4(p + 1)^2 - 2(p + 2)^2}{(p + 2)^2} = \frac{2(p^2 - 2)}{(p + 2)^2} > 0 \implies q^2 > 2.$$
            Thus $q \in F$ with $q < p$. (Alternatively, Newton's step $q = p - \frac{p^2 - 2}{2p} = \frac{p^2 + 2}{2p} \in \mathbb{Q}^+$ satisfies $0 < q < p$ and $q^2 = 2 + \left(\frac{p^2 - 2}{2p}\right)^2 > 2$.) Since $F$ has no least element, $\sup E$ does not exist in $\mathbb{Q}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>第一部分 —— 引理 1（$\sqrt{2} \notin \mathbb{Q}$）严谨证明（讲义 p. 7 与 Seminar 1 p. 3）：</strong></p>
          <ol>
            <li><strong>化为既约分数（关键前提）：</strong> 反设存在 $x \in \mathbb{Q}$ 满足 $x^2 = 2$。把 $x$ 写成既约分数 $x = \frac{m}{n}$，其中 $m, n \in \mathbb{Z}$、$n \neq 0$ 且 $m, n$ <strong>互素（coprime）</strong>，即 $\operatorname{hcf}(m, n) = 1$（无大于 $1$ 的公因子）。</li>
            <li><strong>推出 $m$ 为偶数：</strong> 两边平方得 $m^2 = 2n^2$，故 $m^2$ 为偶数。因任意奇数的平方 $(2j+1)^2 = 2(2j^2+2j)+1$ 仍为奇数，由逆否命题必有 $m$ 为偶数。</li>
            <li><strong>推出 $n$ 为偶数得矛盾：</strong> 设 $m = 2k$（$k \in \mathbb{Z}$），代入得 $4k^2 = 2n^2 \Rightarrow n^2 = 2k^2$，同理得 $n$ 也为偶数。于是 $2$ 同时整除 $m$ 和 $n$，与 $\operatorname{hcf}(m, n) = 1$ 矛盾。 $\square$</li>
          </ol>
          <p><strong>第二部分 —— 例 8 完整四步证明（讲义 pp. 7–8 与 Seminar 1 pp. 4–6）：</strong></p>
          <ol>
            <li><strong>验证 $E$ 非空且在 $\mathbb{Q}$ 中有上界：</strong> 因 $1 \in \mathbb{Q}$、$1 > 0$ 且 $1^2 < 2$，故 $1 \in E$，$E \neq \emptyset$。又 $2$ 是 $E$ 的上界：若存在 $p \in E$ 使 $p > 2$，则 $p^2 > 2p > 4$，与 $p^2 < 2$ 矛盾。</li>
            <li><strong>验证 $F$ 中元素皆为 $E$ 的上界：</strong> 若 $p \in F$ 不是 $E$ 的上界，则存在 $r \in E$ 满足 $0 < p < r$，从而 $2 < p^2 < r^2 < 2$，矛盾。</li>
            <li><strong>验证 $E$ 的任何有理上界必属于 $F$（$E$ 自身无最大元）：</strong> 任取 $E$ 的有理上界 $y$，由 $1 \in E$ 得 $y \ge 1 > 0$。由引理 1 知 $y^2 \neq 2$，故 $y \in E \cup F$。反设 $y \in E$（即 $2 - y^2 > 0$），取正整数 $n > \max\left\{1, \frac{2y + 1}{2 - y^2}\right\}$，则
            $$\left(y + \frac{1}{n}\right)^2 = y^2 + \frac{2y}{n} + \frac{1}{n^2} \le y^2 + \frac{2y + 1}{n} < y^2 + (2 - y^2) = 2,$$
            于是 $y + \frac{1}{n} \in E$ 且严格大于 $y$，与 $y$ 是 $E$ 的上界矛盾。故 $F$ 确为 $E$ 在 $\mathbb{Q}$ 中的全体上界集。</li>
            <li><strong>证明 $F$ 无最小元：</strong> 任取 $p \in F$（$p > 0,\ p^2 > 2$）。取 Rudin 步长 $q = p - \frac{p^2 - 2}{p + 2} = \frac{2(p + 1)}{p + 2} \in \mathbb{Q}$，则 $0 < q < p$ 且
            $$q^2 - 2 = \frac{4(p + 1)^2 - 2(p + 2)^2}{(p + 2)^2} = \frac{2(p^2 - 2)}{(p + 2)^2} > 0 \implies q^2 > 2,$$
            故 $q \in F$ 且 $q < p$。（若改用 Seminar 1 的牛顿步长 $q = p - \frac{p^2 - 2}{2p} = \frac{p^2 + 2}{2p} \in \mathbb{Q}^+$，同样有 $0 < q < p$ 且 $q^2 = 2 + \left(\frac{p^2-2}{2p}\right)^2 > 2$。）因此 $F$ 无最小元，$E$ 在 $\mathbb{Q}$ 中无上确界。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<strong>Seminar 1 Diagnostic Alert:</strong> Both Lemma 1 and Example 8 are the first two "sloppy proofs" dissected in Seminar 1 (see <code>sas-ch1-ex3</code> and <code>sas-ch1-ex4</code>). Never skip $\operatorname{hcf}(m, n) = 1$, and never assert "$F$ is the set of all upper bounds of $E$" merely because $p^2 \neq 2$ without ruling out an upper bound inside $E$!`,
          noteZh: String.raw`<strong>Seminar 1 漏洞警报：</strong> 引理 1 与例 8 正是 Seminar 1 最先拆解的两组“带漏洞证明”（详见本节练习 <code>sas-ch1-ex3</code>、<code>sas-ch1-ex4</code>）。证明 $\sqrt{2}\notin\mathbb{Q}$ 绝不可漏写“互素”；论证 $F$ 为全体上界集也绝不可只写 $p^2 \neq 2$，必须补证 $E$ 内不含自身的上界！`
        },
        {
          type: "theorem",
          labelEn: "Theorem 1 (Greatest Lower Bound Property)",
          labelZh: "定理 1（下确界性质）",
          contentEn: String.raw`<p><strong>Theorem 1 (Notes p. 9):</strong> Suppose $(S, \prec)$ is an ordered set that has the <strong>least upper bound property</strong> (Definition 7). Then every nonempty subset $B \subseteq S$ that is bounded below has a <strong>greatest lower bound</strong> $\inf B$ in $S$. Moreover, if $L := \{l \in S : l \preceq b \text{ for all } b \in B\}$ is the set of all lower bounds of $B$ in $S$, then $\sup L$ exists in $S$ and</p>
          $$\inf B = \sup L.$$`,
          contentZh: String.raw`<p><strong>定理 1（下确界性质，讲义 p. 9）：</strong> 设 $(S, \prec)$ 是具有<strong>上确界性质</strong>（定义 7）的有序集。则 $S$ 中任意<strong>非空且有下界</strong>的子集 $B \subseteq S$ 必在 $S$ 中存在<strong>下确界</strong> $\inf B$。进一步，记 $L := \{l \in S : \forall b \in B,\ l \preceq b\}$ 为 $B$ 在 $S$ 中的全体下界之集，则 $\sup L$ 在 $S$ 中存在且满足</p>
          $$\inf B = \sup L.$$`,
          proofEn: String.raw`<p><strong>Three-Step Proof of Theorem 1 (Notes p. 9):</strong></p>
          <ol>
            <li><strong>Verify the hypotheses for $\sup L$:</strong> Because $B$ is bounded below, its set of lower bounds $L$ is <strong>nonempty</strong>. Because $B$ is nonempty, pick any $b_0 \in B$; by definition of $L$, every $l \in L$ satisfies $l \preceq b_0$, so $L$ is <strong>bounded above</strong> (by every element of $B$). By the least upper bound property of $(S, \prec)$, $\alpha := \sup L$ exists in $S$.</li>
            <li><strong>Show $\alpha = \sup L$ is a lower bound of $B$:</strong> Suppose for contradiction that $\alpha$ is not a lower bound of $B$. Then there exists $b \in B$ with $b \prec \alpha = \sup L$. By Definition 6(2), $b$ cannot be an upper bound of $L$, so there exists $l \in L$ with $b \prec l$. This contradicts that $l \in L$ is a lower bound of $B$ ($l \preceq b$). Hence $\alpha$ is a lower bound of $B$.</li>
            <li><strong>Show no $\gamma \succ \alpha$ is a lower bound of $B$:</strong> Fix any $\gamma \in S$ with $\gamma \succ \alpha = \sup L$. Since $\alpha$ is an upper bound of $L$, we must have $\gamma \notin L$ (otherwise $\gamma \preceq \alpha$, contradicting trichotomy). By definition of $L$, $\gamma$ is not a lower bound of $B$. Thus $\alpha = \inf B$, i.e., $\sup L = \inf B$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 1 三步标准证明（讲义 p. 9）：</strong></p>
          <ol>
            <li><strong>核验上确界性质的两个前提以构造 $\sup L$：</strong> 因 $B$ 有下界，其全体下界集 $L$ <strong>非空</strong>；又因 $B$ 非空，任取 $b_0 \in B$，对一切 $l \in L$ 皆有 $l \preceq b_0$，故 $L$ <strong>有上界</strong>（实际上 $B$ 中每个元素都是 $L$ 的上界）。由 $(S, \prec)$ 的上确界性质，上确界 $\alpha := \sup L$ 在 $S$ 中存在。</li>
            <li><strong>证明 $\alpha = \sup L$ 是 $B$ 的下界：</strong> 反设 $\alpha$ 不是 $B$ 的下界，则存在 $b \in B$ 满足 $b \prec \alpha = \sup L$。由上确界定义 6(2) 知 $b$ 不能是 $L$ 的上界，故存在 $l \in L$ 使得 $b \prec l$，但这与 $l \in L$ 为 $B$ 的下界（$l \preceq b$）矛盾。因此 $\alpha$ 是 $B$ 的下界。</li>
            <li><strong>证明 $\alpha$ 是最大下界：</strong> 任取 $\gamma \in S$ 使 $\gamma \succ \alpha = \sup L$。因 $\alpha$ 是 $L$ 的上界，故必有 $\gamma \notin L$（否则 $\gamma \preceq \alpha$，与三分律矛盾）。由 $L$ 的定义即知 $\gamma$ 不是 $B$ 的下界。综上，由定义 9 得 $\alpha = \inf B$，即 $\sup L = \inf B$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<strong>Why this theorem is powerful:</strong> It works in <em>any</em> ordered set $(S, \prec)$ without needing negation ($-B$)! That is why our axiomatic definition of $\mathbb{R}$ only assumes the least-upper-bound property — the greatest-lower-bound property comes completely free.`,
          noteZh: String.raw`<strong>定理的深刻之处：</strong> 这一证明只用到序关系 $\prec$，完全不需要加法或取负号（$-B$）！正因如此，公理化定义实数 $\mathbb{R}$ 时只需假定“上确界性质”一条，下确界性质便自动附赠。`
        }
      ]
    },
    {
      id: "1.3",
      titleEn: "1.3 Fields & Ordered Fields (Notes pp. 9–11; Lec 1 Slides 2–4, 7)",
      titleZh: "1.3 域与有序域公理体系（讲义 pp. 9–11；第 1 讲课件 2–4、7）",
      intuition: {
        en: String.raw`<p><strong>Why List Eleven Axioms for Arithmetic We Learned in Primary School?</strong> Every calculation in real analysis relies on subtracting, dividing by nonzero quantities, or multiplying inequalities by constants — yet those rules behave very differently across number systems. For instance, you can add and multiply in $\mathbb{N}$, but you cannot subtract $2 - 5$ or divide $1 / 2$; you can divide in $\mathbb{C}$, but you cannot compare $i$ and $0$ with an inequality sign.</p>
        <p>By isolating the exact <strong>field axioms</strong> (arithmetic) and <strong>order axioms</strong> (inequalities), we learn which identities hold universally (such as $0x = 0$ and $x^2 > 0$ for $x \neq 0$) and immediately spot traps like assuming $a < b \Rightarrow a^2 < b^2$ (Lec 1 Slide 2/13) or trying to order complex numbers (Lec 1 Slide 7/13).</p>`,
        zh: String.raw`<p><strong>为什么还要把小学学过的加减乘除写成十一条公理？</strong> 实分析的每一步推导都依赖移项、约分或不等式放缩，但这些规则在不同数系中差异极大：在自然数集 $\mathbb{N}$ 中无法做 $2 - 5$ 或 $1/2$；在复数域 $\mathbb{C}$ 中可以自由做四则运算，却无法给 $i$ 和 $0$ 排大小。</p>
        <p>把算术规则抽象为<strong>域公理（field axioms）</strong>、把不等式规则抽象为<strong>序公理（order axioms）</strong>，不仅能一次证明 $0x = 0$、非零元平方恒正（$x^2 > 0$）等通用推论，还能看穿两类高频陷阱：误以为 $a < b \Rightarrow a^2 < b^2$（第 1 讲课件 2/13），或试图对复数比较大小（第 1 讲课件 7/13）。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 10, Examples 9–10 & Remarks 2–3 (Fields, Subfields & the Two-Element Field)",
          labelZh: "定义 10、例 9–10 与注记 2–3（域公理、子域与二元有限域）",
          contentEn: String.raw`<p><strong>Definition 10 (Field, Notes p. 9; Lec 1 Slide 3/13):</strong> A <strong>field</strong> (域) is a set $F$ endowed with two operations — addition $+$ and multiplication $\cdot$ (also written $\times$ or omitted as $xy$, Remark 3, p. 10) — satisfying eleven axioms:</p>
          <table class="step-table">
            <thead>
              <tr><th>Axiom Group</th><th>Properties (for all $x, y, z \in F$)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Addition (5)</strong></td><td>Closure ($x+y \in F$); Commutativity ($x+y = y+x$); Associativity ($(x+y)+z = x+(y+z)$); Additive identity $\exists\, 0 \in F$ with $0+x = x$; Additive inverse $\forall x \in F,\,\exists (-x) \in F$ with $x + (-x) = 0$.</td></tr>
              <tr><td><strong>Multiplication (5)</strong></td><td>Closure ($xy \in F$); Commutativity ($xy = yx$); Associativity ($(xy)z = x(yz)$); Multiplicative identity $\exists\, 1 \neq 0$ in $F$ with $1 \cdot x = x$; Multiplicative inverse $\forall x \neq 0,\,\exists \frac{1}{x} \in F$ (also $x^{-1}$) with $x \cdot \frac{1}{x} = 1$.</td></tr>
              <tr><td><strong>Distributive Law (1)</strong></td><td>$x(y + z) = xy + xz$ (equivalently $(a+b)c = ac + bc$ by commutativity).</td></tr>
            </tbody>
          </table>
          <ul>
            <li><strong>Shorthand &amp; Subfields (Notes pp. 9–10):</strong> Write $x - y := x + (-y)$, $\frac{x}{y} = x/y := x \cdot \frac{1}{y}$ ($y \neq 0$), $x^2 := x\cdot x$, $2x := x + x$. A subset $E \subseteq F$ is a <strong>subfield</strong> (子域) of $F$ if $(E, +, \cdot)$ is itself a field under the inherited operations.</li>
            <li><strong>Examples 9–10 &amp; Remark 2 (Notes pp. 9–10):</strong> $(\mathbb{Q}, +, \cdot)$ is a field, whereas $\mathbb{N}$ is not (lacks $0$, additive inverses, and reciprocals). Fields can even be <em>finite</em> (Remark 2): the <strong>two-element field</strong> $F = \{a, b\}$ (Example 10) defined by $a+a=a,\ a+b=b+a=b,\ b+b=a$ and $a\cdot a=a\cdot b=b\cdot a=a,\ b\cdot b=b$ is a valid field with additive identity $0 = a$, multiplicative identity $1 = b$, and $-b = b$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定义 10（域，讲义 p. 9；第 1 讲课件 3/13）：</strong> 集合 $F$ 配上加法 $+$ 与乘法 $\cdot$（亦记作 $\times$，无歧义时可简写为 $xy$，注记 3 p. 10），若满足以下十一条公理，则称为一个<strong>域（field）</strong>：</p>
          <table class="step-table">
            <thead>
              <tr><th>公理分组</th><th>具体要求（对任意 $x, y, z \in F$）</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>加法公理（5 条）</strong></td><td>封闭性（$x+y \in F$）；交换律（$x+y = y+x$）；结合律（$(x+y)+z = x+(y+z)$）；加法单位元（$\exists\, 0 \in F$ 使 $0+x = x$）；加法逆元（$\forall x \in F,\,\exists (-x) \in F$ 使 $x+(-x)=0$）。</td></tr>
              <tr><td><strong>乘法公理（5 条）</strong></td><td>封闭性（$xy \in F$）；交换律（$xy = yx$）；结合律（$(xy)z = x(yz)$）；乘法单位元（$\exists\, 1 \neq 0$ 使 $1\cdot x = x$）；乘法逆元（$\forall x \neq 0,\,\exists \frac{1}{x}$ 或 $x^{-1} \in F$ 使 $x\cdot \frac{1}{x} = 1$）。</td></tr>
              <tr><td><strong>分配律（1 条）</strong></td><td>$x(y + z) = xy + xz$（结合乘法交换律亦等价于 $(a+b)c = ac + bc$）。</td></tr>
            </tbody>
          </table>
          <ul>
            <li><strong>常用简写与子域（讲义 pp. 9–10）：</strong> 约定 $x - y := x + (-y)$、$\frac{x}{y} = x/y := x\cdot \frac{1}{y}$（$y \neq 0$）、$x^2 := x\cdot x$、$2x := x + x$。若子集 $E \subseteq F$ 在继承的 $+, \cdot$ 下本身构成域，则称 $E$ 为 $F$ 的<strong>子域（subfield）</strong>。</li>
            <li><strong>例 9–10 与注记 2（讲义 pp. 9–10）：</strong> $(\mathbb{Q}, +, \cdot)$ 是域，而 $\mathbb{N}$ 不是域（缺 $0$、负元与倒数）。域不必是无限集（注记 2）：例 10 构造的<strong>二元域</strong> $F = \{a, b\}$（规定 $a+a=a,\ a+b=b+a=b,\ b+b=a$ 与 $a\cdot a=a\cdot b=b\cdot a=a,\ b\cdot b=b$）完全满足全部域公理，其中零元为 $a$、单位元为 $b$，且 $-b = b$。</li>
          </ul>`,
          noteEn: String.raw`<strong>Why $1 \neq 0$ is mandatory &amp; what finite fields exclude:</strong> Requiring $1 \neq 0$ rules out the degenerate one-element set $\{0\}$. Notice also that in the two-element field $\{a, b\}$, $1 + 1 = b + b = a = 0$, which proves finite fields can NEVER become ordered fields (in any ordered field, $1 \succ 0 \implies 1 + 1 \succ 0$, contradicting $1 + 1 = 0$).`,
          noteZh: String.raw`<strong>为何必须要求 $1 \neq 0$ 及有限域的局限：</strong> 条件 $1 \neq 0$ 排除了平凡的单元素集 $\{0\}$。在二元域 $\{a, b\}$ 中，$1 + 1 = b + b = a = 0$，这说明有限域绝不可能成为有序域（在任何有序域中，$1 \succ 0$ 必推出 $1 + 1 \succ 0$，不可能等于 $0$）。`
        },
        {
          type: "theorem",
          labelEn: "Theorems 2–4 (Algebraic Consequences of Field Axioms)",
          labelZh: "定理 2–4（域公理的基本代数推论）",
          contentEn: String.raw`<p>Let $(F, +, \cdot)$ be any field and $x, y, z \in F$. The eleven field axioms automatically imply:</p>
          <ul>
            <li><strong>Theorem 2 (Addition Consequences, Notes p. 10):</strong> (a) $x + y = x + z \Rightarrow y = z$ (cancellation); (b) $x + y = x \Rightarrow y = 0$ (uniqueness of $0$); (c) $x + y = 0 \Rightarrow y = -x$ (uniqueness of $-x$); (d) $-(-x) = x$.</li>
            <li><strong>Theorem 3 (Multiplication Consequences, Notes p. 10 — left as exercise, fully proved in <code>sas-ch1-ex1</code>):</strong> For $x \neq 0$: (a) $xy = xz \Rightarrow y = z$; (b) $xy = x \Rightarrow y = 1$ (uniqueness of $1$); (c) $xy = 1 \Rightarrow y = \frac{1}{x}$ (uniqueness of $\frac{1}{x}$); (d) $\frac{1}{1/x} = x$.</li>
            <li><strong>Theorem 4 (Combined Field Consequences, Notes p. 10; Lec 1 Slide 3/13):</strong> (a) $0x = 0$ (in particular, $x \neq 0 \Rightarrow \frac{1}{x} \neq 0$); (b) $x, y \neq 0 \Rightarrow xy \neq 0$ (no zero divisors); (c) $(-x)y = -(xy) = x(-y)$; (d) $(-x)(-y) = xy$.</li>
          </ul>`,
          contentZh: String.raw`<p>设 $(F, +, \cdot)$ 为任意域，$x, y, z \in F$。仅由域公理即可严格推出以下所有熟知算术法则：</p>
          <ul>
            <li><strong>定理 2（加法公理推论，讲义 p. 10）：</strong> (a) 消去律 $x + y = x + z \Rightarrow y = z$；(b) 零元唯一性 $x + y = x \Rightarrow y = 0$；(c) 负元唯一性 $x + y = 0 \Rightarrow y = -x$；(d) $-(-x) = x$。</li>
            <li><strong>定理 3（乘法公理推论，讲义 p. 10，留作练习，完整证明见 <code>sas-ch1-ex1</code>）：</strong> 当 $x \neq 0$ 时，(a) $xy = xz \Rightarrow y = z$；(b) 单位元唯一性 $xy = x \Rightarrow y = 1$；(c) 逆元唯一性 $xy = 1 \Rightarrow y = \frac{1}{x}$；(d) $\frac{1}{1/x} = x$。</li>
            <li><strong>定理 4（域公理综合推论，讲义 p. 10；第 1 讲课件 3/13）：</strong> (a) $0x = 0$（特别地，$x \neq 0 \Rightarrow \frac{1}{x} \neq 0$）；(b) 无零因子 $x, y \neq 0 \Rightarrow xy \neq 0$；(c) $(-x)y = -(xy) = x(-y)$；(d) $(-x)(-y) = xy$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 2 (Notes p. 10):</strong></p>
          <ol>
            <li><strong>(a) Cancellation:</strong> Add $(-x)$ to both sides of $x + y = x + z$ and apply associativity, additive inverse, and identity: $y = 0 + y = ((-x)+x) + y = (-x) + (x + y) = (-x) + (x + z) = ((-x)+x) + z = 0 + z = z$.</li>
            <li><strong>(b)–(d):</strong> Put $z = 0$ in (a) to obtain $x + y = x = x + 0 \Rightarrow y = 0$. Put $z = -x$ in (a) to obtain $x + y = 0 = x + (-x) \Rightarrow y = -x$. Finally, $(-x) + x = x + (-x) = 0$, so applying (c) with $-x$ in place of $x$ gives $x = -(-x)$. $\square$</li>
          </ol>
          <p><strong>Proof of Theorem 4 (Notes p. 10):</strong></p>
          <ol>
            <li><strong>(a) $0x = 0$:</strong> By the additive identity $0 + 0 = 0$ and distributivity, $0x + 0x = (0 + 0)x = 0x$. Applying Theorem 2(b) immediately gives $0x = 0$. Consequently, if $x \neq 0$ had $\frac{1}{x} = 0$, then $1 = x \cdot \frac{1}{x} = x \cdot 0 = 0$, contradicting $1 \neq 0$; hence $\frac{1}{x} \neq 0$.</li>
            <li><strong>(b) No zero divisors:</strong> Suppose for contradiction that $x \neq 0$, $y \neq 0$, yet $xy = 0$. Multiplying on the left by $\frac{1}{x}$ and on the right by $\frac{1}{y}$ yields $1 = \left(\frac{1}{x}x\right)\left(y\frac{1}{y}\right) = \frac{1}{x}(xy)\frac{1}{y} = \frac{1}{x}\cdot 0 \cdot \frac{1}{y} = 0$ by (a), contradicting $1 \neq 0$.</li>
            <li><strong>(c) Sign rule:</strong> By distributivity and (a), $(-x)y + xy = (-x + x)y = 0y = 0$; by Theorem 2(c), $(-x)y = -(xy)$. Similarly $x(-y) + xy = x(-y + y) = x \cdot 0 = 0 \implies x(-y) = -(xy)$.</li>
            <li><strong>(d) Double minus:</strong> Applying (c) twice and Theorem 2(d) gives $(-x)(-y) = -(x(-y)) = -(-(xy)) = xy$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 2 证明（讲义 p. 10）：</strong></p>
          <ol>
            <li><strong>(a) 加法消去律：</strong> 在 $x + y = x + z$ 两边同加 $(-x)$，依次用结合律、负元与零元公理：$y = 0 + y = ((-x)+x)+y = (-x)+(x+y) = (-x)+(x+z) = ((-x)+x)+z = 0 + z = z$。</li>
            <li><strong>(b)–(d)：</strong> 在 (a) 中取 $z = 0$ 得 $x + y = x + 0 \Rightarrow y = 0$；取 $z = -x$ 得 $x + y = x + (-x) \Rightarrow y = -x$；由 $(-x) + x = 0$ 对 $-x$ 应用 (c) 即得 $x = -(-x)$。 $\square$</li>
          </ol>
          <p><strong>定理 4 证明（讲义 p. 10）：</strong></p>
          <ol>
            <li><strong>(a) $0x = 0$：</strong> 利用 $0 + 0 = 0$ 与分配律得 $0x + 0x = (0 + 0)x = 0x$，由定理 2(b) 立得 $0x = 0$。若 $x \neq 0$ 且 $\frac{1}{x} = 0$，则 $1 = x \cdot \frac{1}{x} = 0$，与公理 $1 \neq 0$ 矛盾，故 $\frac{1}{x} \neq 0$。</li>
            <li><strong>(b) 无零因子：</strong> 反设 $x, y \neq 0$ 而 $xy = 0$。两边乘以 $\frac{1}{x}$ 与 $\frac{1}{y}$，左端得 $\left(\frac{1}{x}x\right)\left(y\frac{1}{y}\right) = 1$，右端由 (a) 得 $0$，导致 $1 = 0$ 的矛盾。</li>
            <li><strong>(c) 负号结合律：</strong> 由分配律与 (a) 得 $(-x)y + xy = (-x + x)y = 0y = 0$，故由定理 2(c) 有 $(-x)y = -(xy)$；同理 $x(-y) + xy = x(-y + y) = x\cdot 0 = 0$，故 $x(-y) = -(xy)$。</li>
            <li><strong>(d) 负负得正：</strong> 两次应用 (c) 再结合定理 2(d) 得 $(-x)(-y) = -(x(-y)) = -(-(xy)) = xy$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<strong>Common pitfall in Theorem 3(a):</strong> Never cancel a factor $x$ from $xy = xz$ without first checking $x \neq 0$! Because $0 \cdot y = 0 \cdot z = 0$ for every $y, z \in F$, cancellation fails completely when $x = 0$.`,
          noteZh: String.raw`<strong>定理 3(a) 常见疏漏：</strong> 从 $xy = xz$ 消去因子 $x$ 时，必须先确认 $x \neq 0$！因为由定理 4(a)，当 $x = 0$ 时对任意 $y, z$ 皆有 $0y = 0z = 0$，乘法消去律完全失效。`
        },
        {
          type: "theorem",
          labelEn: "Definition 11 & Theorem 5 (Ordered Fields, Sign Rules & Why C Cannot Be Ordered)",
          labelZh: "定义 11 与定理 5（有序域、不等式运算律与复数域 C 为何不能赋序）",
          contentEn: String.raw`<p><strong>Definition 11 (Ordered Field / Linearly Ordered Field, Notes pp. 10–11; Lec 1 Slide 4/13):</strong> An <strong>ordered field</strong> (有序域) is a field $F$ equipped with an order $\prec$ (Definition 3) compatible with $+$ and $\cdot$:</p>
          <ol>
            <li><strong>Translation invariance:</strong> If $y \prec z$, then $x + y \prec x + z$ for all $x, y, z \in F$.</li>
            <li><strong>Positivity of products:</strong> If $0 \prec x$ and $0 \prec y$, then $0 \prec xy$. <em>(Equivalently, Lec 1 Slide 4/13 states: if $a < b$ and $0 < c$, then $ac < bc$.)</em></li>
          </ol>
          <p>Elements with $0 \prec x$ are called <strong>positive</strong>; elements with $x \prec 0$ are called <strong>negative</strong>.</p>
          <p><strong>Theorem 5 (Properties of an Ordered Field, Notes p. 11):</strong> For any $x, y, z$ in an ordered field $(F, \prec)$:</p>
          <ul>
            <li>(a) $x \succ 0 \iff -x \prec 0$.</li>
            <li>(b) $x \succ 0$ and $y \prec z \implies xy \prec xz$.</li>
            <li>(c) $x \prec 0$ and $y \prec z \implies xy \succ xz$ (multiplying by a negative reverses inequality).</li>
            <li>(d) $x \neq 0 \implies x^2 \succ 0$ (in particular, since $1 \neq 0$ and $1 = 1^2$, we always have <strong>$1 \succ 0$</strong>).</li>
            <li>(e) $0 \prec x \prec y \implies 0 \prec \frac{1}{y} \prec \frac{1}{x}$.</li>
          </ul>
          <p><strong>Consequence — Why $\mathbb{C}$ Cannot Be Ordered (Lec 1 Slide 7/13):</strong> In any ordered field, Theorem 5(d) gives $1 \succ 0$, so Theorem 5(a) gives $-1 \prec 0$. Yet in $\mathbb{C}$, $i \neq 0$ would also require $i^2 = -1 \succ 0$ by Theorem 5(d), contradicting trichotomy! Thus no order on $\mathbb{C}$ makes it an ordered field.</p>`,
          contentZh: String.raw`<p><strong>定义 11（有序域 / 线性有序域，讲义 pp. 10–11；第 1 讲课件 4/13）：</strong> 赋予了严格全序 $\prec$（定义 3）的域 $F$，若满足以下两条相容性公理，则称为<strong>有序域（ordered field）</strong>：</p>
          <ol>
            <li><strong>加法保序：</strong> 对一切 $x, y, z \in F$，若 $y \prec z$，则 $x + y \prec x + z$。</li>
            <li><strong>正元乘法封闭：</strong> 若 $0 \prec x$ 且 $0 \prec y$，则 $0 \prec xy$。<em>（等价表述见第 1 讲课件 4/13：若 $a < b$ 且 $0 < c$，则 $ac < bc$。）</em></li>
          </ol>
          <p>称满足 $0 \prec x$ 的元素为<strong>正元（positive）</strong>，满足 $x \prec 0$ 的元素为<strong>负元（negative）</strong>。</p>
          <p><strong>定理 5（有序域的基本性质，讲义 p. 11）：</strong> 设 $(F, \prec)$ 为有序域，$x, y, z \in F$，则：</p>
          <ul>
            <li>(a) $x \succ 0 \iff -x \prec 0$。</li>
            <li>(b) 若 $x \succ 0$ 且 $y \prec z$，则 $xy \prec xz$。</li>
            <li>(c) 若 $x \prec 0$ 且 $y \prec z$，则 $xy \succ xz$（同乘负元不等号反向）。</li>
            <li>(d) 若 $x \neq 0$，则 $x^2 \succ 0$（特别地，由 $1 \neq 0$ 与 $1 = 1^2$ 得 <strong>$1 \succ 0$</strong>）。</li>
            <li>(e) 若 $0 \prec x \prec y$，则 $0 \prec \frac{1}{y} \prec \frac{1}{x}$（正数取倒数反向）。</li>
          </ul>
          <p><strong>直接推论 —— 为何复数域 $\mathbb{C}$ 不能成为有序域（第 1 讲课件 7/13）：</strong> 在任意有序域中，定理 5(d) 与 (a) 强制推出 $1 \succ 0$ 从而 $-1 \prec 0$；然而若 $\mathbb{C}$ 可赋序，因 $i \neq 0$，定理 5(d) 又要求 $i^2 = -1 \succ 0$，与三分律矛盾！故 $\mathbb{C}$ 无法赋予与算术相容的序。</p>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 5 (Notes p. 11):</strong></p>
          <ol>
            <li><strong>(a):</strong> If $0 \prec x$, adding $(-x)$ via Axiom 1 gives $-x = 0 + (-x) \prec x + (-x) = 0$. Conversely, if $-x \prec 0$, adding $x$ via Axiom 1 gives $0 = x + (-x) \prec x + 0 = x$, so $x \succ 0$. Replacing $x$ by $-x$ (using $-(-x) = x$ from Theorem 2(d)) also gives $x \prec 0 \iff -x \succ 0$.</li>
            <li><strong>(b):</strong> From $y \prec z$, adding $(-y)$ gives $0 \prec z - y$. Since $0 \prec x$, Axiom 2 yields $0 \prec x(z - y) = xz - xy$. Adding $xy$ gives $xy \prec xz$.</li>
            <li><strong>(c):</strong> If $x \prec 0$, then $-x \succ 0$ by (a). Applying (b) to $y \prec z$ gives $(-x)y \prec (-x)z$, i.e., $-(xy) \prec -(xz)$ by Theorem 4(c). Adding $xy + xz$ to both sides yields $xz \prec xy$.</li>
            <li><strong>(d):</strong> If $x \succ 0$, Axiom 2 gives $x^2 = x \cdot x \succ 0$. If $x \prec 0$, then $-x \succ 0$ by (a), so $x^2 = (-x)(-x) \succ 0$ by Theorem 4(d) and Axiom 2. Since $1 \neq 0$, $1 = 1^2 \succ 0$.</li>
            <li><strong>(e):</strong> First show $\frac{1}{y} \succ 0$: since $y \succ 0$, if $\frac{1}{y} \prec 0$, then (c) would give $1 = y \cdot \frac{1}{y} \prec 0$, contradicting $1 \succ 0$; and $\frac{1}{y} \neq 0$ by Theorem 4(a), so trichotomy forces $\frac{1}{y} \succ 0$. Identically $\frac{1}{x} \succ 0$, hence $\frac{1}{x}\frac{1}{y} \succ 0$. Multiplying $x \prec y$ by $\frac{1}{x}\frac{1}{y} \succ 0$ via (b) gives $\frac{1}{y} \prec \frac{1}{x}$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 5 完整证明（讲义 p. 11）：</strong></p>
          <ol>
            <li><strong>(a)：</strong> 若 $0 \prec x$，由有序域公理 1 两边同加 $(-x)$ 得 $-x = 0 + (-x) \prec x + (-x) = 0$；反之若 $-x \prec 0$，由公理 1 两边同加 $x$ 得 $0 = x + (-x) \prec x + 0 = x$，即 $x \succ 0$。将 $x$ 换作 $-x$（结合定理 2(d) 的 $-(-x) = x$）同样可得 $x \prec 0 \iff -x \succ 0$。</li>
            <li><strong>(b)：</strong> 由 $y \prec z$ 同加 $(-y)$ 得 $z - y \succ 0$。结合 $x \succ 0$ 及公理 2 得 $x(z - y) = xz - xy \succ 0$，两边再加 $xy$ 即得 $xy \prec xz$。</li>
            <li><strong>(c)：</strong> 由 $x \prec 0$ 及 (a) 知 $-x \succ 0$。对 $y \prec z$ 应用 (b) 与定理 4(c) 得 $-(xy) = (-x)y \prec (-x)z = -(xz)$，两边同加 $xy + xz$ 即得 $xz \prec xy$。</li>
            <li><strong>(d)：</strong> 若 $x \succ 0$，由公理 2 得 $x^2 \succ 0$；若 $x \prec 0$，由 (a) 得 $-x \succ 0$，结合定理 4(d) 有 $x^2 = (-x)(-x) \succ 0$。因 $1 \neq 0$，特别有 $1 = 1^2 \succ 0$。</li>
            <li><strong>(e)：</strong> 先证 $\frac{1}{y} \succ 0$：由定理 4(a) 知 $\frac{1}{y} \neq 0$；若 $\frac{1}{y} \prec 0$，则由 $y \succ 0$ 与 (c) 得 $1 = y \cdot \frac{1}{y} \prec 0$，与 $1 \succ 0$ 矛盾，故三分律迫使 $\frac{1}{y} \succ 0$。同理 $\frac{1}{x} \succ 0$，从而 $\frac{1}{x}\frac{1}{y} \succ 0$。将 $x \prec y$ 两边同乘正元 $\frac{1}{x}\frac{1}{y}$（用 (b)）即得 $0 \prec \frac{1}{y} \prec \frac{1}{x}$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<strong>Common error $\to$ fix (Lec 1 Slide 2/13):</strong> Students often write "$a < b \implies a^2 < b^2$" or "$a < b \implies \frac{1}{b} < \frac{1}{a}$" without checking signs! Both fail when negatives enter: $-3 < -1$ gives $(-3)^2 = 9 > 1 = (-1)^2$, and $-2 < 1$ gives $\frac{1}{-2} = -\frac{1}{2} < 1 = \frac{1}{1}$. Always verify $0 \le a < b$ before squaring and $0 < a < b$ before taking reciprocals.`,
          noteZh: String.raw`<strong>常见错误 $\to$ 正确写法（第 1 讲课件 2/13）：</strong> 切忌不看符号就写出“$a < b \Rightarrow a^2 < b^2$”或“$a < b \Rightarrow \frac{1}{b} < \frac{1}{a}$”！反例：$-3 < -1$ 平方后反而有 $9 > 1$；$-2 < 1$ 取倒数后 $-\frac{1}{2} < 1$ 并未反向。平方保序需先验证 $0 \le a < b$，取倒数反向需先验证同号（如 $0 < a < b$）。`
        }
      ]
    },
    {
      id: "1.4",
      titleEn: "1.4 The Real Field R, Completeness, Archimedean Property, Denseness, Roots & Modulus (Notes pp. 11–14; Lec 1 Slides 7, 10–12; Sem 1 Proofs 3–4)",
      titleZh: "1.4 实数域 R、完备性、阿基米德性质、有理数稠密性、n 次方根与绝对值不等式（讲义 pp. 11–14；第 1 讲课件 7、10–12；Seminar 1 证明 3–4）",
      intuition: {
        en: String.raw`<p><strong>One Single Axiom Seals Every Gap in the Number Line:</strong> Once we declare that $\mathbb{R}$ is an ordered field containing $\mathbb{Q}$ that satisfies the <strong>Completeness Axiom</strong> (least-upper-bound property), an entire cascade of fundamental theorems unlocks automatically. Can a real number be "infinitely large" compared to integers? No — the <strong>Archimedean property</strong> rules out infinite numbers by showing $\mathbb{N}$ has no upper bound. Can two distinct real numbers sit so close together that no rational fits between them? No — <strong>denseness of $\mathbb{Q}$</strong> slides a fraction $m/N$ between any $x < y$.</p>
        <p>Even more concretely, completeness builds every positive $n$th root $\sqrt[n]{x}$ (healing the $\sqrt{2}$ hole!) and combines with the <strong>modulus</strong> $|x|$ and <strong>triangle inequalities</strong> to give us the exact measuring tape needed to define sequence limits in Chapter 2.</p>`,
        zh: String.raw`<p><strong>一条公理如何封死数轴上的全部空洞？</strong> 只要公理化地规定实数域 $\mathbb{R}$ 是包含 $\mathbb{Q}$ 且满足<strong>完备性公理（确界原理）</strong>的有序域，一整条核心定理链便随之打通：存在比所有自然数都大的“无穷大实数”吗？不存在——<strong>阿基米德性质</strong>借助上确界证明 $\mathbb{N}$ 无上界；存在两个不同的实数挨得太近、中间插不进任何有理数吗？不可能——<strong>有理数稠密性</strong>总能把区间放大到长度超过 $1$，从而捕获夹在中间的分数 $m/N$。</p>
        <p>更进一步，完备性公理直接构造出任意正实数的唯一正 $n$ 次方根 $\sqrt[n]{x}$（彻底修补了 $\sqrt{2}$ 的空洞！），再配以<strong>绝对值（modulus）</strong>与<strong>三角/反三角不等式</strong>，便铸就了第 2 章研究数列极限所需的全套精密量尺。</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Definition 12, Remark 4, Theorems 6–7 & Example 11 (Real Field R, Archimedean Property & Denseness of Q)",
          labelZh: "定义 12、注记 4、定理 6–7 与例 11（实数域 R、阿基米德性质与 Q 在 R 中的稠密性）",
          contentEn: String.raw`<ul>
            <li><strong>Definition 12 (Real Field $\mathbb{R}$, Notes p. 11; Lec 1 Slides 7, 10/13):</strong> An ordered field (with $<$) that has the <strong>least upper bound property</strong> (Completeness Axiom) and contains $\mathbb{Q}$ (with its usual $+, \cdot$) as a subfield is called the <strong>real field</strong>, denoted $\mathbb{R}$ or $(-\infty, \infty)$. Since $\mathbb{Q}$ lacks the l.u.b. property, $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$ is strict. <em>(Existence and essential uniqueness can be constructed from $\mathbb{Q}$ via Dedekind cuts or Cauchy sequences; Remark 4 states that $\sup$ and $\inf$ of subsets of $\mathbb{R}$ are taken in $\mathbb{R}$ unless specified otherwise.)</em></li>
            <li><strong>Theorem 6 (Archimedean Property, Notes p. 12; Lec 1 Slide 10/13; Sem 1 pp. 7–8):</strong> Suppose $x, y \in \mathbb{R}$ and $x > 0$. Then there exists $n \in \mathbb{N}$ such that $nx > y$. <em>(Geometrically for $y > 0$: laying enough copies of a segment of length $x$ end-to-end eventually exceeds length $y$.)</em></li>
            <li><strong>Theorem 7 (Denseness of $\mathbb{Q}$ in $\mathbb{R}$, Notes p. 12; Lec 1 Slide 11/13; Sem 1 p. 9):</strong> Suppose $x, y \in \mathbb{R}$ and $x < y$. Then there exists a rational number $p \in \mathbb{Q}$ such that $x < p < y$.</li>
            <li><strong>Example 11 ($\sup E$ / $\inf E$ Need Not Belong to $E$, Notes p. 12):</strong>
              <ul>
                <li>$E := \{x \in \mathbb{Q} : x < 1\}$ has $\sup E = 1 \notin E$ (for any $y < 1$, Theorem 7 gives $z \in \mathbb{Q}$ with $y < z < 1$, so $z \in E$ rules out $y$ as an upper bound).</li>
                <li>$G := \{x \in \mathbb{Q} : x \le 1\}$ has $\sup G = 1 \in G$.</li>
                <li>$P := \{x \in \mathbb{Q} : x \ge 0\}$ is <em>not</em> bounded above (for any $y > 0$, Theorem 6 gives $n \in \mathbb{N} \subset P$ with $n > y$), so $\sup P$ does not exist in $\mathbb{R}$, while $\inf P = 0 \in P$.</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定义 12（实数域 $\mathbb{R}$，讲义 p. 11；第 1 讲课件 7、10/13）：</strong> 包含 $\mathbb{Q}$（沿用通常 $+, \cdot$）作为子域、且具有<strong>上确界性质（完备性公理）</strong>的有序域（序记作 $<$）称为<strong>实数域（real field）</strong>，记作 $\mathbb{R}$ 或 $(-\infty, \infty)$。因 $\mathbb{Q}$ 不具上确界性质，包含链 $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$ 严格成立。<em>（实数域的存在性与同构唯一性可通过戴德金分割或柯西列从 $\mathbb{Q}$ 构造，课程采用公理化定义；注记 4 约定如无特别说明，实数子集的 $\sup,\inf$ 均在 $\mathbb{R}$ 中取。）</em></li>
            <li><strong>定理 6（阿基米德性质，讲义 p. 12；第 1 讲课件 10/13；Seminar 1 pp. 7–8）：</strong> 设 $x, y \in \mathbb{R}$ 且 $x > 0$，则存在正整数 $n \in \mathbb{N}$ 使得 $nx > y$。<em>（几何直观：把长为 $x$ 的小线段首尾相接，接足够多次总能超过任意给定长度 $y$。）</em></li>
            <li><strong>定理 7（$\mathbb{Q}$ 在 $\mathbb{R}$ 中的稠密性，讲义 p. 12；第 1 讲课件 11/13；Seminar 1 p. 9）：</strong> 设 $x, y \in \mathbb{R}$ 且 $x < y$，则存在有理数 $p \in \mathbb{Q}$ 使得 $x < p < y$。</li>
            <li><strong>例 11（上下确界未必属于原集合，讲义 p. 12）：</strong>
              <ul>
                <li>$E := \{x \in \mathbb{Q} : x < 1\}$ 满足 $\sup E = 1 \notin E$（对任意 $y < 1$，由定理 7 存在 $z \in \mathbb{Q}$ 使 $y < z < 1$，故 $z \in E$ 说明 $y$ 不是上界）。</li>
                <li>$G := \{x \in \mathbb{Q} : x \le 1\}$ 满足 $\sup G = 1 \in G$。</li>
                <li>$P := \{x \in \mathbb{Q} : x \ge 0\}$ 无上界（对任意 $y > 0$，由定理 6 存在 $n \in \mathbb{N} \subset P$ 使 $n > y$），故在 $\mathbb{R}$ 中无上确界，但其下确界为 $\inf P = 0 \in P$。</li>
              </ul>
            </li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 6 (Archimedean Property strictly from Completeness, Sem 1 pp. 7–8):</strong></p>
          <ol>
            <li><strong>Reduction to unboundedness of $\mathbb{N}$:</strong> Since $x > 0$, $nx > y \iff n > \frac{y}{x}$. Suppose for contradiction that no such $n \in \mathbb{N}$ exists; then $n \le \frac{y}{x}$ for all $n \in \mathbb{N}$, so $\mathbb{N}$ is bounded above in $\mathbb{R}$.</li>
            <li><strong>Deriving the contradiction via the l.u.b. property:</strong> Since $\mathbb{N} \neq \emptyset$ ($1 \in \mathbb{N}$) and $\mathbb{N}$ is bounded above, the Completeness Axiom guarantees that $m := \sup \mathbb{N} \in \mathbb{R}$ exists. For every $n \in \mathbb{N}$, we also have $n + 1 \in \mathbb{N}$, so $n + 1 \le m$, which gives $n \le m - 1$ for all $n \in \mathbb{N}$. Thus $m - 1$ is an upper bound of $\mathbb{N}$ strictly smaller than $m$, contradicting $m = \sup \mathbb{N}$. $\square$</li>
          </ol>
          <p><strong>Proof of Theorem 7 (Denseness of $\mathbb{Q}$ in $\mathbb{R}$ — All Sign Cases, Sem 1 p. 9):</strong></p>
          <ol>
            <li><strong>Case 1 ($0 \le x < y$):</strong> Since $y - x > 0$, Theorem 6 gives $N \in \mathbb{N}$ such that $N(y - x) > 1$, i.e., $Ny - Nx > 1$. Applying Theorem 6 again to $1 > 0$ and $Ny$ gives $k \in \mathbb{N}$ with $0 \le Nx < Ny < k$. Consider the finite, nonempty set of positive integers $S := \{j \in \mathbb{N} : Nx < j \le k\}$ ($k \in S$). Let $m$ be the smallest integer in $S$; then $m - 1 \le Nx < m$ (if $m = 1$, $m - 1 = 0 \le Nx$; if $m \ge 2$, then $m - 1 \in \mathbb{N}$ satisfies $m - 1 < m \le k$ and $m - 1 \notin S$, so $m - 1 \le Nx$). We must have $m < Ny$: otherwise $Ny \le m$ would imply $Ny - Nx \le m - (m - 1) = 1$, contradicting $Ny - Nx > 1$. Hence $Nx < m < Ny$, so $p := \frac{m}{N} \in \mathbb{Q}$ satisfies $x < p < y$.</li>
            <li><strong>Case 2 ($x < 0 < y$):</strong> Simply choose $p = 0 \in \mathbb{Q}$, which satisfies $x < 0 < y$.</li>
            <li><strong>Case 3 ($x < y \le 0$):</strong> Negating gives $0 \le -y < -x$. Applying Case 1 produces $q \in \mathbb{Q}$ with $-y < q < -x$; setting $p := -q \in \mathbb{Q}$ yields $x < p < y$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 6（阿基米德性质）严格基于确界原理的证明（Seminar 1 pp. 7–8）：</strong></p>
          <ol>
            <li><strong>归约为证明 $\mathbb{N}$ 无上界：</strong> 因 $x > 0$，要证存在 $n \in \mathbb{N}$ 使 $n > \frac{y}{x}$。反设不然，则对一切 $n \in \mathbb{N}$ 均有 $n \le \frac{y}{x}$，于是 $\mathbb{N}$ 在 $\mathbb{R}$ 中有上界。</li>
            <li><strong>调用完备性公理推出矛盾：</strong> 因 $\mathbb{N}$ 非空（$1 \in \mathbb{N}$）且有上界，由实数上确界性质，存在 $m := \sup \mathbb{N} \in \mathbb{R}$。对任意 $n \in \mathbb{N}$，皆有 $n + 1 \in \mathbb{N}$，从而 $n + 1 \le m$，即 $n \le m - 1$ 对一切 $n \in \mathbb{N}$ 成立。这说明 $m - 1$ 也是 $\mathbb{N}$ 的上界，而 $m - 1 < m$，与 $m = \sup \mathbb{N}$ 矛盾！ $\square$</li>
          </ol>
          <p><strong>定理 7（$\mathbb{Q}$ 在 $\mathbb{R}$ 中的稠密性）完备分情形证明（Seminar 1 p. 9）：</strong></p>
          <ol>
            <li><strong>情形 1（$0 \le x < y$）：</strong> 因 $y - x > 0$，由定理 6 存在正整数 $N \in \mathbb{N}$ 使 $N(y - x) > 1$，即 $Ny - Nx > 1$。再对 $1 > 0$ 与 $Ny$ 应用定理 6，得 $k \in \mathbb{N}$ 使 $0 \le Nx < Ny < k$。记有限非空正整数集 $S := \{j \in \mathbb{N} : Nx < j \le k\}$（因 $k \in S$），取 $S$ 的最小元 $m \in \mathbb{N}$，则 $m - 1 \le Nx < m$（当 $m = 1$ 时 $0 \le Nx$；当 $m \ge 2$ 时 $m - 1 \in \mathbb{N}$ 满足 $m - 1 < m \le k$ 且 $m - 1 \notin S$，故 $m - 1 \le Nx$）。此时必有 $m < Ny$：否则若 $m \ge Ny$，则 $Ny - Nx \le m - (m - 1) = 1$，与 $Ny - Nx > 1$ 矛盾。于是 $Nx < m < Ny$，令 $p := \frac{m}{N} \in \mathbb{Q}$ 即满足 $x < p < y$。</li>
            <li><strong>情形 2（$x < 0 < y$）：</strong> 直接取 $p = 0 \in \mathbb{Q}$，显然 $x < 0 < y$。</li>
            <li><strong>情形 3（$x < y \le 0$）：</strong> 取负号转化为 $0 \le -y < -x$，由情形 1 存在 $q \in \mathbb{Q}$ 满足 $-y < q < -x$，令 $p := -q \in \mathbb{Q}$ 即得 $x < p < y$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<strong>Why both proofs are Seminar 1 centerpieces:</strong> Lecture Notes p. 12 states Theorems 6 and 7 without proof; Seminar 1 proves both and exposes the two biggest student mistakes: (1) calling "$\mathbb{N}$ is bounded above" obviously impossible instead of deriving it from $\sup \mathbb{N}$, and (2) writing "Since $0 < Nx < Ny$" without handling $x \le 0$.`,
          noteZh: String.raw`<strong>为何这两条证明是 Seminar 1 的压轴内容：</strong> 讲义第 12 页未附定理 6、7 的证明，而 Seminar 1 专门补全并点明两大易错点：① 不能凭直觉说“$\mathbb{N}$ 有上界显然不可能”，必须用上确界 $m = \sup\mathbb{N}$ 严格推翻；② 不能默认 $0 < Nx < Ny$，必须覆盖 $x \le 0$ 的全部符号情形。`
        },
        {
          type: "theorem",
          labelEn: "Corollary 1, Theorems 8–9, Lemma 2 & Examples 12–14 (Squeeze Uniqueness, nth Roots, Rational Powers & Intervals)",
          labelZh: "推论 1、定理 8–9、引理 2 与例 12–14（逼近唯一性、n 次方根存在唯一性、有理幂与区间）",
          contentEn: String.raw`<ul>
            <li><strong>Corollary 1 (Pinching Equality Criterion, Notes p. 12):</strong> If $x, y \in \mathbb{R}$ satisfy: for every rational $\varepsilon > 0$, there exist $a_\varepsilon, b_\varepsilon \in \mathbb{R}$ with $b_\varepsilon - a_\varepsilon < \varepsilon$ and $a_\varepsilon \le x, y \le b_\varepsilon$, then $x = y$. <em>($1/n$-version:</em> same conclusion if $b_n - a_n < \frac{1}{n}$ for all $n \in \mathbb{N}$; in particular, $0 \le x < \frac{1}{n}$ for all $n \in \mathbb{N} \implies x = 0$.)
            <em>Source erratum (Notes p. 12, post-Cor. 1):</em> The PDF prints $\varepsilon < \frac{1}{n}$ for $n > \frac{1}{\varepsilon}$; the correct inequality is $\frac{1}{n} < \varepsilon$.</li>
            <li><strong>Theorem 8 (Existence &amp; Uniqueness of $n$th Roots, Notes pp. 12–13):</strong> For every real $x > 0$ and $n \in \mathbb{N}$, there exists a unique positive real $y \in \mathbb{R}$ satisfying $y^n = x$, denoted $y := x^{1/n} = \sqrt[n]{x}$ ($\sqrt{x}$ for $n = 2$). A real number not in $\mathbb{Q}$ (such as $\sqrt{2}$) is called <strong>irrational</strong> (无理数).</li>
            <li><strong>Theorem 9 &amp; Example 12 (Product Rule &amp; Rational Powers, Notes pp. 13–14):</strong> For $a, b > 0$ and $m, n \in \mathbb{N}$: $(ab)^{1/n} = a^{1/n} b^{1/n}$ (Thm. 9), and $(b^{1/n})^m = (b^m)^{1/n}$, defining $b^{m/n} := (b^{1/n})^m = (b^m)^{1/n}$ (Ex. 12; well-definedness $m/n = p/q \Rightarrow b^{m/n} = b^{p/q}$ is proved in <code>sas-ch1-ex2</code>).</li>
            <li><strong>Example 13, Lemma 2 &amp; Example 14 (Monotonicity of Roots &amp; Computing $\inf$, Notes p. 14):</strong> For $a, b, c > 0$ and $n \in \mathbb{N}$, $a^n > b \implies a > b^{1/n}$ (Ex. 13), and $c < b \iff c^{1/n} < b^{1/n}$ (Lemma 2; <em>note: PDF p. 14 mentions "the blue part" of Ex. 13's proof, referring to the chain $a < b^{1/n} \Rightarrow a^n < b$, though the PDF is monochrome</em>). Applying Lemma 2 and Theorem 7, Example 14 proves that $A = \{x \in \mathbb{R} : x > 0,\ x^2 > 5\}$ is nonempty ($\sqrt{7} \in A$), bounded below (by $0$), and has $\inf A = \sqrt{5}$.</li>
            <li><strong>Intervals &amp; Extended Real Line (Notes p. 14):</strong> The 8 standard intervals are $(a,b)$, $[a,b)$, $(a,b]$, $[a,b]$, $(a,\infty)$, $(-\infty,b)$, $[a,\infty)$, $(-\infty,b]$; sets with only round brackets are <strong>open intervals</strong>, and sets with only square brackets are <strong>closed intervals</strong> <em>(note that $[a,\infty)$ and $(-\infty,b]$ are also closed in standard real topology)</em>. The <strong>extended real line</strong> is $[-\infty, \infty] := \mathbb{R} \cup \{\infty\} \cup \{-\infty\}$ with $-\infty < a < \infty$ for all $a \in \mathbb{R}$ ($\pm\infty$ are <em>not</em> real numbers).</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>推论 1（任意小区间夹逼相等准则，讲义 p. 12）：</strong> 设 $x, y \in \mathbb{R}$。若对每个正有理数 $\varepsilon > 0$，皆存在 $a_\varepsilon, b_\varepsilon \in \mathbb{R}$ 满足 $b_\varepsilon - a_\varepsilon < \varepsilon$ 且 $a_\varepsilon \le x, y \le b_\varepsilon$，则 $x = y$。<em>（$1/n$ 等价形式：若对所有 $n \in \mathbb{N}$ 存在 $b_n - a_n < \frac{1}{n}$ 且 $a_n \le x, y \le b_n$，则 $x = y$；特例：若对一切 $n \in \mathbb{N}$ 有 $0 \le x < \frac{1}{n}$，则 $x = 0$。）</em>
            <em>讲义勘误提示（讲义 p. 12 推论 1 后）：</em> 原 PDF 在取 $n > \frac{1}{\varepsilon}$ 后误印为 $\varepsilon < \frac{1}{n}$，正确不等式应为 $\frac{1}{n} < \varepsilon$。</li>
            <li><strong>定理 8（正实数 $n$ 次方根的存在唯一性，讲义 pp. 12–13）：</strong> 对任意正实数 $x > 0$ 及正整数 $n \in \mathbb{N}$，存在唯一的正实数 $y \in \mathbb{R}$ 满足 $y^n = x$，记作 $y := x^{1/n} = \sqrt[n]{x}$（$n = 2$ 时简记为 $\sqrt{x}$）。不属于 $\mathbb{Q}$ 的实数（如 $\sqrt{2}$）称为<strong>无理数（irrational number）</strong>。</li>
            <li><strong>定理 9 与例 12（方根乘法与有理次幂定义，讲义 pp. 13–14）：</strong> 对任意 $a, b > 0$ 与 $m, n \in \mathbb{N}$，有 $(ab)^{1/n} = a^{1/n} b^{1/n}$（定理 9）及 $(b^{1/n})^m = (b^m)^{1/n}$，由此定义有理幂 $b^{m/n} := (b^{1/n})^m = (b^m)^{1/n}$（例 12；良定义性 $m/n = p/q \Rightarrow b^{m/n} = b^{p/q}$ 的完整证明见 <code>sas-ch1-ex2</code>）。</li>
            <li><strong>例 13、引理 2 与例 14（方根单调性与下确界实战，讲义 p. 14）：</strong> 对正实数 $a, b, c > 0$ 与 $n \in \mathbb{N}$，有 $a^n > b \Rightarrow a > b^{1/n}$（例 13）及 $c < b \iff c^{1/n} < b^{1/n}$（引理 2；<em>注：原 PDF 第 14 页提及“前证的蓝色部分”指例 13 中由 $a < b^{1/n}$ 推出 $a^n < b$ 的链式不等式，因 PDF 为黑白排版而未显色</em>）。结合引理 2 与定理 7，例 14 严格证得 $A = \{x \in \mathbb{R} : x > 0,\ x^2 > 5\}$ 非空（$\sqrt{7} \in A$）、有下界（$0$）且 $\inf A = \sqrt{5}$。</li>
            <li><strong>区间与扩充实数系（讲义 p. 14）：</strong> 八类基本区间为 $(a,b),[a,b),(a,b],[a,b],(a,\infty),(-\infty,b),[a,\infty),(-\infty,b]$，全圆括号为<strong>开区间</strong>，全方括号为<strong>闭区间</strong><em>（注：在标准实拓扑中，$[a,\infty)$ 与 $(-\infty,b]$ 亦为闭区间）</em>。称 $[-\infty, \infty] := \mathbb{R} \cup \{\infty\} \cup \{-\infty\}$ 为<strong>扩充实数系（extended real line）</strong>，约定对一切 $a \in \mathbb{R}$ 有 $-\infty < a < \infty$（但 $\pm\infty$ 不是实数）。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Corollary 1 (Notes p. 12):</strong> Suppose for contradiction that $x \neq y$; without loss of generality assume $x > y$, so $x - y > 0$. By Theorem 7 (Denseness of $\mathbb{Q}$), pick $z \in \mathbb{Q}$ with $0 < z < x - y$. Applying the hypothesis with $\varepsilon = z$ yields $a_\varepsilon, b_\varepsilon \in \mathbb{R}$ such that $a_\varepsilon \le y < x \le b_\varepsilon$ and $b_\varepsilon - a_\varepsilon < z$, giving $x - y \le b_\varepsilon - a_\varepsilon < z < x - y$, contradiction. (For the $1/n$-version, given any rational $\varepsilon > 0$, Theorem 6 gives $n \in \mathbb{N}$ with $n > 1/\varepsilon$, i.e., $1/n < \varepsilon$, reducing directly to the first statement.) $\square$</p>
          <p><strong>Proof of Theorem 8 (Existence &amp; Uniqueness of $x^{1/n}$, Notes pp. 12–13):</strong></p>
          <ol>
            <li><strong>Construct $\xi = \sup A > 0$:</strong> Define $A := \{p \in \mathbb{Q} : p > 0,\ p^n \le x\} \cup \{y \in \mathbb{Q} : y \le 0\}$ and $\bar{A} := \{q \in \mathbb{Q} : q > 0,\ q^n > x\}$. By Theorem 6, choose $m \in \mathbb{N}$ large enough that $\frac{1}{m} < x < m$; then $\left(\frac{1}{m}\right)^n \le \frac{1}{m} < x < m \le m^n$, so $\frac{1}{m} \in A$ (hence $A \neq \emptyset$) and $m$ is an upper bound of $A$. By the l.u.b. property of $\mathbb{R}$, $\xi := \sup A$ exists and $\xi \ge \frac{1}{m} > 0$.</li>
            <li><strong>Pinch $x$ and $\xi^n$ within any $\varepsilon > 0$:</strong> Fix any rational $\varepsilon > 0$. By Theorem 6 pick $N \in \mathbb{N}$ with $\xi < 2N$, and choose $\delta > 0$ satisfying
            $$\delta < \min\!\left\{2N - \xi,\ \frac{\varepsilon}{n(2N)^{n-1}},\ 2\xi\right\}.$$
            By Theorem 7, pick rationals $p, q \in \mathbb{Q}$ such that $0 < \xi - \frac{\delta}{2} < p < \xi < q < \xi + \frac{\delta}{2}$. Because $p < \sup A$, there is $p' \in A$ with $p < p'$, so $p^n < (p')^n \le x$ and $p \in A$. Because $q > \sup A$, $q \notin A$, so $q \in \bar{A}$ and $q^n > x$. Thus both $x$ and $\xi^n$ lie in $[p^n, q^n]$, and using $q - p < \delta$ and $q < \xi + \delta < 2N$:
            $$q^n - p^n = (q - p)(q^{n-1} + q^{n-2}p + \cdots + p^{n-1}) \le (q - p) \cdot n q^{n-1} < \delta \cdot n(2N)^{n-1} < \varepsilon.$$
            By Corollary 1, $\xi^n = x$.</li>
            <li><strong>Uniqueness:</strong> If $\eta > 0$ also satisfies $\eta^n = x$, then $\eta > \xi \implies \eta^n > \xi^n = x$ and $\eta < \xi \implies \eta^n < \xi^n = x$ (by repeated application of Theorem 5(b)); trichotomy forces $\eta = \xi$. $\square$</li>
          </ol>
          <p><strong>Proof of Theorem 9 &amp; Lemma 2 (Notes pp. 13–14):</strong> For Theorem 9, $(a^{1/n} b^{1/n})^n = (a^{1/n})^n (b^{1/n})^n = ab$ by commutativity and associativity, and $a^{1/n} b^{1/n} > 0$; uniqueness in Theorem 8 forces $(ab)^{1/n} = a^{1/n} b^{1/n}$. For Lemma 2 ($b, c > 0$): if $c^{1/n} < b^{1/n}$, multiplying $n$ times by Theorem 5(b) yields $c = (c^{1/n})^n < (b^{1/n})^n = b$; conversely, if $c < b$, then neither $c^{1/n} = b^{1/n}$ (giving $c = b$) nor $c^{1/n} > b^{1/n}$ (giving $c > b$) can hold, so trichotomy gives $c^{1/n} < b^{1/n}$. $\square$</p>`,
          proofZh: String.raw`<p><strong>推论 1 证明（讲义 p. 12）：</strong> 反设 $x \neq y$，不妨设 $x > y$，则 $x - y > 0$。由定理 7（有理数稠密性）取有理数 $z$ 使 $0 < z < x - y$。令 $\varepsilon = z$，按题设存在 $a_\varepsilon, b_\varepsilon$ 满足 $a_\varepsilon \le y < x \le b_\varepsilon$ 且 $b_\varepsilon - a_\varepsilon < z$，于是 $x - y \le b_\varepsilon - a_\varepsilon < z < x - y$，矛盾。<em>（对于 $1/n$ 形式：对任意正有理数 $\varepsilon > 0$，由定理 6 取 $n \in \mathbb{N}$ 使 $n > \frac{1}{\varepsilon}$，即 $\frac{1}{n} < \varepsilon$，立即可归约到前式。）</em> $\square$</p>
          <p><strong>定理 8（$n$ 次方根存在唯一性）证明（讲义 pp. 12–13）：</strong></p>
          <ol>
            <li><strong>构造 $\xi = \sup A > 0$：</strong> 令 $A := \{p \in \mathbb{Q} : p > 0,\ p^n \le x\} \cup \{y \in \mathbb{Q} : y \le 0\}$ 与 $\bar{A} := \{q \in \mathbb{Q} : q > 0,\ q^n > x\}$。由定理 6 取足够大的 $m \in \mathbb{N}$ 使 $\frac{1}{m} < x < m$，则 $\left(\frac{1}{m}\right)^n \le \frac{1}{m} < x < m \le m^n$，故 $\frac{1}{m} \in A$（$A$ 非空）且 $m$ 为 $A$ 的上界。由 $\mathbb{R}$ 的上确界性质，$\xi := \sup A$ 存在且 $\xi \ge \frac{1}{m} > 0$。</li>
            <li><strong>用任意小区间 $[p^n, q^n]$ 夹逼 $x$ 与 $\xi^n$：</strong> 任取正有理数 $\varepsilon > 0$。由定理 6 取 $N \in \mathbb{N}$ 使 $\xi < 2N$，再取 $\delta > 0$ 满足
            $$\delta < \min\!\left\{2N - \xi,\ \frac{\varepsilon}{n(2N)^{n-1}},\ 2\xi\right\}.$$
            由定理 7 取有理数 $p, q \in \mathbb{Q}$ 使 $0 < \xi - \frac{\delta}{2} < p < \xi < q < \xi + \frac{\delta}{2}$。因 $p < \sup A$，存在 $p' \in A$ 使 $p < p'$，故 $p^n < (p')^n \le x$ 且 $p \in A$；因 $q > \sup A$，故 $q \notin A$ 即 $q \in \bar{A}$，从而 $q^n > x$。于是 $x$ 与 $\xi^n$ 均落在 $[p^n, q^n]$ 内，利用 $q - p < \delta$ 及 $q < \xi + \delta < 2N$ 得：
            $$q^n - p^n = (q - p)(q^{n-1} + q^{n-2}p + \cdots + p^{n-1}) \le (q - p)\cdot n q^{n-1} < \delta \cdot n(2N)^{n-1} < \varepsilon.$$
            由推论 1 即得 $\xi^n = x$。</li>
            <li><strong>唯一性：</strong> 若另有 $\eta > 0$ 使 $\eta^n = x$，则 $\eta > \xi \Rightarrow \eta^n > \xi^n = x$、$\eta < \xi \Rightarrow \eta^n < \xi^n = x$（反复用定理 5(b)），均矛盾，由三分律必有 $\eta = \xi$。 $\square$</li>
          </ol>
          <p><strong>定理 9 与引理 2 证明（讲义 pp. 13–14）：</strong> 定理 9 只需验证 $(a^{1/n} b^{1/n})^n = (a^{1/n})^n(b^{1/n})^n = ab$ 且 $a^{1/n}b^{1/n} > 0$，由定理 8 唯一性立得 $(ab)^{1/n} = a^{1/n}b^{1/n}$。引理 2（$b, c > 0$）：若 $c^{1/n} < b^{1/n}$，连续用 $n$ 次定理 5(b) 即得 $c = (c^{1/n})^n < (b^{1/n})^n = b$；反之若 $c < b$，则 $c^{1/n} = b^{1/n}$ 与 $c^{1/n} > b^{1/n}$ 分别推出 $c = b$ 与 $c > b$（矛盾），由三分律得 $c^{1/n} < b^{1/n}$。 $\square$</p>`,
          noteEn: String.raw`<strong>Why Corollary 1 is a workhorse of analysis:</strong> Proving $x = y$ directly is often hard when $x$ is defined as a supremum or limit. Corollary 1 turns equality into an inequality game: show $|x - y| < \varepsilon$ for every $\varepsilon > 0$ (or $0 \le |x - y| < 1/n$ for all $n \in \mathbb{N}$), and $x = y$ follows automatically.`,
          noteZh: String.raw`<strong>推论 1 的实战威力：</strong> 当 $x$ 通过上确界或极限定义时，直接算等式 $x = y$ 往往无从下手；推论 1 将“证相等”转化为“证任意小误差”——只要证明对任意 $\varepsilon > 0$ 皆有 $|x - y| < \varepsilon$（或 $0 \le |x - y| < 1/n$），即自动迫使 $x = y$。`
        },
        {
          type: "warning",
          labelEn: "Modulus, Triangle & Reverse Triangle Inequalities & Seminar 1 Proof-Gap Checklist",
          labelZh: "绝对值、三角不等式与反三角不等式及 Seminar 1 四大证明漏洞清单",
          contentEn: String.raw`<p><strong>Modulus / Absolute Value (Lec 1 Slide 12/13):</strong> For $x \in \mathbb{R}$, define $|x| := x$ if $x \ge 0$ and $|x| := -x$ if $x < 0$. Basic properties:</p>
          <ul>
            <li>(i) $|x| \ge 0$ for all $x \in \mathbb{R}$; (ii) $|x| = 0 \iff x = 0$; (iii) $-|x| \le x \le |x|$;</li>
            <li>(iv) For $\varepsilon > 0$, $|x| < \varepsilon \iff -\varepsilon < x < \varepsilon$ (and $|x| \le \varepsilon \iff -\varepsilon \le x \le \varepsilon$); (v) $|xy| = |x|\cdot|y|$.</li>
          </ul>
          <p><strong>Triangle &amp; Reverse Triangle Inequalities (Lec 1 Slide 12/13 &amp; Past Exam 2024–25 Q1(b)):</strong> For all $a, b \in \mathbb{R}$ (equivalently $x, y \in \mathbb{R}$),</p>
          $$|a + b| \le |a| + |b|, \qquad \big||x| - |y|\big| \le |x - y|.$$
          <p><em>Source erratum (Lec 1 Slide 12/13):</em> The printed slide declares <em>"For any $x, y \in \mathbb{R}$, $|a + b| \le |a| + |b|$"</em> (variable mismatch $x, y$ vs. $a, b$). Always keep variable names consistent in exam proofs!</p>
          <p><strong>Seminar 1 Master Proof-Gap Audit ("Common Error $\to$ Why It Fails $\to$ Correct Fix"):</strong></p>
          <table class="step-table">
            <thead>
              <tr><th>Proof (Sem 1)</th><th>Common Sloppy Step</th><th>Why It Loses Marks</th><th>Rigorous Fix</th></tr>
            </thead>
            <tbody>
              <tr><td>$\sqrt{2} \notin \mathbb{Q}$ (pp. 2–3)</td><td>"$p^2 = 2q^2 \Rightarrow p$ even $\Rightarrow q$ odd"</td><td>Unjustified unless $\frac{p}{q}$ is reduced (e.g. $\frac{2}{7} = \frac{4}{14}$).</td><td>Assume $p, q \in \mathbb{Z}$ are <strong>coprime</strong> ($\operatorname{hcf}(p,q)=1$) upfront.</td></tr>
              <tr><td>$\mathbb{Q}$ lacks l.u.b. (pp. 4–6)</td><td>Immediately write $F = \{p > 0 : p^2 > 2\}$ as all upper bounds</td><td>Never checked $E \neq \emptyset$, $E$ bounded above, or that no $m \in E$ is an upper bound.</td><td>Show $1 \in E$, $p \le 2$ on $E$, and $m + \frac{1}{N} \in E$ for $N > \frac{2m+1}{2-m^2}$; then use Rudin/Newton step on $F$.</td></tr>
              <tr><td>Archimedean (pp. 7–8)</td><td>"$\mathbb{N}$ is bounded above, impossible."</td><td>"$\mathbb{N}$ is unbounded" is <em>not</em> an axiom of ordered fields!</td><td>Use l.u.b. property: $m = \sup\mathbb{N} \Rightarrow \forall n \in \mathbb{N},\ n+1 \le m \Rightarrow m - 1$ is a smaller upper bound.</td></tr>
              <tr><td>Denseness of $\mathbb{Q}$ (p. 9)</td><td>"Since $0 < Nx < Ny$, pick $k \in \mathbb{N}$..."</td><td>Hidden assumption $0 < x < y$ ignores negative/zero inputs.</td><td>Split cases: $0 \le x < y$, $x < 0 < y$ ($p = 0$), and $x < y \le 0$ (negate to $0 \le -y < -x$).</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p><strong>绝对值 / 模（Modulus，第 1 讲课件 12/13）：</strong> 对 $x \in \mathbb{R}$，定义 $x \ge 0$ 时 $|x| := x$，$x < 0$ 时 $|x| := -x$。基本性质：</p>
          <ul>
            <li>(i) $\forall x \in \mathbb{R},\ |x| \ge 0$；(ii) $|x| = 0 \iff x = 0$；(iii) $-|x| \le x \le |x|$；</li>
            <li>(iv) 对 $\varepsilon > 0$，$|x| < \varepsilon \iff -\varepsilon < x < \varepsilon$（$|x| \le \varepsilon \iff -\varepsilon \le x \le \varepsilon$）；(v) $|xy| = |x|\cdot|y|$。</li>
          </ul>
          <p><strong>三角不等式与反三角不等式（第 1 讲课件 12/13；2024–25 期末真题 Q1(b)）：</strong> 对任意 $a, b \in \mathbb{R}$（或 $x, y \in \mathbb{R}$），</p>
          $$|a + b| \le |a| + |b|, \qquad \big||x| - |y|\big| \le |x - y|.$$
          <p><em>课件勘误提示（第 1 讲课件 12/13）：</em> 原课件命题框印作“For any $x, y \in \mathbb{R}$, $|a + b| \le |a| + |b|$”（声明变量 $x, y$ 与不等式变量 $a, b$ 不一致），考场书写务必保持变量名统一。</p>
          <p><strong>Seminar 1 证明漏洞总览（常见错误 $\to$ 为什么错 $\to$ 满分写法）：</strong></p>
          <table class="step-table">
            <thead>
              <tr><th>证明主题（Sem 1）</th><th>常见粗糙写法</th><th>为何扣分 / 逻辑断层</th><th>满分补救写法</th></tr>
            </thead>
            <tbody>
              <tr><td>$\sqrt{2} \notin \mathbb{Q}$ (pp. 2–3)</td><td>“$p^2 = 2q^2 \Rightarrow p$ 偶 $\Rightarrow q$ 奇”</td><td>未化既约分数前 $p, q$ 可同偶（如 $\frac{4}{14}$）。</td><td>开篇即设 $p, q \in \mathbb{Z}$ <strong>互素</strong>（$\operatorname{hcf}(p,q)=1$）。</td></tr>
              <tr><td>$\mathbb{Q}$ 无确界性 (pp. 4–6)</td><td>直接断定全体上界集就是 $F = \{p>0 : p^2>2\}$</td><td>漏查 $E \neq \emptyset$、$E$ 有上界，且未排除 $E$ 内有上界。</td><td>先证 $1\in E$、$p\le 2$，再取 $N > \frac{2m+1}{2-m^2}$ 证 $m+\frac{1}{N}\in E$，最后用 Rudin/牛顿步长证 $F$ 无最小元。</td></tr>
              <tr><td>阿基米德性质 (pp. 7–8)</td><td>“$\mathbb{N}$ 有上界，显然不可能。”</td><td>“$\mathbb{N}$ 无上界”并非有序域公理，不能当作显然事实。</td><td>调用完备性公理：设 $m = \sup\mathbb{N}$，则 $\forall n,\ n+1 \le m \Rightarrow m - 1$ 也是上界，矛盾。</td></tr>
              <tr><td>$\mathbb{Q}$ 稠密性 (p. 9)</td><td>“因为 $0 < Nx < Ny$，取 $k \in \mathbb{N}$……”</td><td>暗自假设 $0 < x < y$，漏掉负数与零的情形。</td><td>分三类讨论：$0 \le x < y$；$x < 0 < y$ 取 $p=0$；$x < y \le 0$ 取负号化为 $0 \le -y < -x$。</td></tr>
            </tbody>
          </table>`,
          proofEn: String.raw`<p><strong>Proof of Triangle Inequality &amp; Reverse Triangle Inequality (Lec 1 Slide 12/13 &amp; 2024–25 Q1(b)):</strong></p>
          <ol>
            <li><strong>Triangle Inequality $|a + b| \le |a| + |b|$:</strong> By property (iii) and (v), $ab \le |ab| = |a||b|$. Adding $a^2 + b^2 = |a|^2 + |b|^2$ to both sides gives
            $$(a + b)^2 = a^2 + 2ab + b^2 \le |a|^2 + 2|a||b| + |b|^2 = (|a| + |b|)^2.$$
            Since $|a + b| \ge 0$, $|a| + |b| \ge 0$, and $|a + b|^2 = (a + b)^2$, Lemma 2 (with $n = 2$, plus the trivial $0$ case) yields $|a + b| \le |a| + |b|$.</li>
            <li><strong>Reverse Triangle Inequality $\big||x| - |y|\big| \le |x - y|$:</strong> Write $x = (x - y) + y$. Applying the Triangle Inequality gives $|x| = |(x - y) + y| \le |x - y| + |y|$, so $|x| - |y| \le |x - y|$. Swapping $x$ and $y$ gives $|y| - |x| \le |y - x| = |x - y|$, i.e., $-|x - y| \le |x| - |y|$. Combining both inequalities via property (iv) yields $\big||x| - |y|\big| \le |x - y|$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>三角不等式与反三角不等式证明（第 1 讲课件 12/13；2024–25 Q1(b)）：</strong></p>
          <ol>
            <li><strong>三角不等式 $|a + b| \le |a| + |b|$：</strong> 由性质 (iii)(v) 知 $ab \le |ab| = |a||b|$。两边同加 $a^2 + b^2 = |a|^2 + |b|^2$ 得
            $$(a + b)^2 = a^2 + 2ab + b^2 \le |a|^2 + 2|a||b| + |b|^2 = (|a| + |b|)^2.$$
            因 $|a + b| \ge 0$、$|a| + |b| \ge 0$ 且 $|a + b|^2 = (a + b)^2$，两边开平方（引理 2，$n=2$，零情形平凡）即得 $|a + b| \le |a| + |b|$。</li>
            <li><strong>反三角不等式 $\big||x| - |y|\big| \le |x - y|$：</strong> 将 $x$ 改写为 $(x - y) + y$，由三角不等式得 $|x| \le |x - y| + |y|$，即 $|x| - |y| \le |x - y|$；交换 $x, y$ 角色同理得 $|y| - |x| \le |y - x| = |x - y|$，即 $-|x - y| \le |x| - |y|$。合并双向不等式（性质 (iv)）即证 $\big||x| - |y|\big| \le |x - y|$。 $\square$</li>
          </ol>`,
          noteEn: String.raw`<strong>Direct Exam Link (2024–25 Q1(b), 3 marks):</strong> In 2024–25 Q1(b), students were explicitly hinted to prove $||x| - |y|| \le |x - y|$ first in order to deduce $a_n \to a \implies |a_n| \to |a|$. Memorize the two-line substitution $x = (x - y) + y$ so you can reproduce it effortlessly without a calculator or formula sheet.`,
          noteZh: String.raw`<strong>真题直连（2024–25 Q1(b)，3 分）：</strong> 2024–25 期末卷 Q1(b) 明确提示先证 $||x| - |y|| \le |x - y|$ 再由定义证 $a_n \to a \Rightarrow |a_n| \to |a|$。务必熟记“$x = (x - y) + y$ 两次套三角不等式”的两行模板。`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "sas-ch1-ex1",
      sourceEn: "Lecture Notes Theorem 3 (p. 10, Left as an Exercise — Multiplicative Consequences in a Field)",
      sourceZh: "讲义定理 3 留白证明（p. 10，域中乘法公理的四条推论）",
      questionEn: String.raw`<p>Let $(F, +, \cdot)$ be a field (Definition 10) and $x, y, z \in F$. Using only the field axioms for multiplication, prove Theorem 3:</p>
      <ol>
        <li>(a) If $x \neq 0$ and $x \cdot y = x \cdot z$, then $y = z$.</li>
        <li>(b) If $x \neq 0$ and $x \cdot y = x$, then $y = 1$ (uniqueness of $1$).</li>
        <li>(c) If $x \neq 0$ and $x \cdot y = 1$, then $y = \frac{1}{x}$ (uniqueness of $\frac{1}{x}$).</li>
        <li>(d) If $x \neq 0$, then $\frac{1}{1/x} = x$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $(F, +, \cdot)$ 为域（定义 10），$x, y, z \in F$。仅用乘法公理证明定理 3 的全部四条结论：</p>
      <ol>
        <li>(a) 若 $x \neq 0$ 且 $x \cdot y = x \cdot z$，则 $y = z$；</li>
        <li>(b) 若 $x \neq 0$ 且 $x \cdot y = x$，则 $y = 1$（乘法单位元 $1$ 的唯一性）；</li>
        <li>(c) 若 $x \neq 0$ 且 $x \cdot y = 1$，则 $y = \frac{1}{x}$（乘法逆元的唯一性）；</li>
        <li>(d) 若 $x \neq 0$，则 $\frac{1}{1/x} = x$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Mirror the additive proof of Theorem 2 by left-multiplying by the multiplicative inverse $\frac{1}{x}$ (which exists precisely because $x \neq 0$), and notice that (d) also requires checking $\frac{1}{x} \neq 0$ first so that $\frac{1}{1/x}$ is well-defined.</p>
      <ol>
        <li><strong>Proof of (a) — Multiplicative cancellation:</strong> Since $x \neq 0$, the multiplicative inverse axiom guarantees an element $\frac{1}{x} \in F$ with $\frac{1}{x} \cdot x = x \cdot \frac{1}{x} = 1$. Multiplying both sides of $x \cdot y = x \cdot z$ on the left by $\frac{1}{x}$ and using associativity and the multiplicative identity gives:
        $$y = 1 \cdot y = \left(\frac{1}{x} \cdot x\right) \cdot y = \frac{1}{x} \cdot (x \cdot y) = \frac{1}{x} \cdot (x \cdot z) = \left(\frac{1}{x} \cdot x\right) \cdot z = 1 \cdot z = z.$$</li>
        <li><strong>Proof of (b) — Uniqueness of $1$:</strong> By commutativity and the multiplicative identity axiom, $x = x \cdot 1$. Thus $x \cdot y = x \cdot 1$ with $x \neq 0$; applying (a) with $z = 1$ gives $y = 1$.</li>
        <li><strong>Proof of (c) — Uniqueness of $\frac{1}{x}$:</strong> By the inverse axiom, $x \cdot \frac{1}{x} = 1$. Thus $x \cdot y = x \cdot \frac{1}{x}$ with $x \neq 0$; applying (a) with $z = \frac{1}{x}$ gives $y = \frac{1}{x}$.</li>
        <li><strong>Proof of (d) — Involution $\frac{1}{1/x} = x$:</strong> First note that $\frac{1}{x} \neq 0$: indeed, if $\frac{1}{x} = 0$, then Theorem 4(a) (which depends only on Theorem 2(b) and distributivity, not on Theorem 3(d)) would give $1 = x \cdot \frac{1}{x} = x \cdot 0 = 0$, contradicting $1 \neq 0$. Now by commutativity, $\left(\frac{1}{x}\right) \cdot x = x \cdot \frac{1}{x} = 1$; applying (c) with $\frac{1}{x} \neq 0$ in place of $x$ and $x$ in place of $y$ gives $x = \frac{1}{1/x}$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 完全仿照定理 2 的加法证明结构，利用 $x \neq 0$ 保证乘法逆元 $\frac{1}{x}$ 存在并左乘消去；特别注意 (d) 中需先确认 $\frac{1}{x} \neq 0$ 以保证 $\frac{1}{1/x}$ 有意义。</p>
      <ol>
        <li><strong>证明 (a)（乘法消去律）：</strong> 因 $x \neq 0$，由乘法逆元与交换律公理存在 $\frac{1}{x} \in F$ 满足 $\frac{1}{x} \cdot x = 1$。在 $x \cdot y = x \cdot z$ 两边左乘 $\frac{1}{x}$ 并应用结合律与单位元公理：
        $$y = 1 \cdot y = \left(\frac{1}{x} \cdot x\right)\cdot y = \frac{1}{x}\cdot(x\cdot y) = \frac{1}{x}\cdot(x\cdot z) = \left(\frac{1}{x}\cdot x\right)\cdot z = 1 \cdot z = z.$$</li>
        <li><strong>证明 (b)（$1$ 的唯一性）：</strong> 由乘法单位元与交换律有 $x = x \cdot 1$，故 $x \cdot y = x \cdot 1$。在 (a) 中令 $z = 1$ 即得 $y = 1$。</li>
        <li><strong>证明 (c)（$\frac{1}{x}$ 的唯一性）：</strong> 由乘法逆元公理有 $x \cdot \frac{1}{x} = 1$，故 $x \cdot y = x \cdot \frac{1}{x}$。在 (a) 中令 $z = \frac{1}{x}$ 即得 $y = \frac{1}{x}$。</li>
        <li><strong>证明 (d)（$\frac{1}{1/x} = x$）：</strong> 先证 $\frac{1}{x} \neq 0$：若 $\frac{1}{x} = 0$，则由定理 4(a)（仅用到定理 2(b) 与分配律，不循环依赖本条）得 $1 = x \cdot 0 = 0$，与 $1 \neq 0$ 矛盾。又由交换律得 $\left(\frac{1}{x}\right)\cdot x = x \cdot \frac{1}{x} = 1$，对非零元 $\frac{1}{x}$ 应用 (c) 即得 $x = \frac{1}{1/x}$。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Always verify the non-zero hypothesis before invoking multiplicative inverses: checking $\frac{1}{x} \neq 0$ in (d) prevents a subtle hidden gap.`,
      keyPointZh: String.raw`凡调用乘法逆元前都须确认元素非零——在 (d) 中显式确认 $\frac{1}{x} \neq 0$ 是避免隐蔽逻辑漏洞的关键细节。`
    },
    {
      id: "sas-ch1-ex2",
      sourceEn: "Lecture Notes Example 12 Exercise (pp. 13–14 — Well-Definedness of Rational Powers)",
      sourceZh: "讲义例 12 留白练习（pp. 13–14，正实数有理次幂的良定义性证明）",
      questionEn: String.raw`<p>In Example 12 (Notes p. 13), for any real $b > 0$ and $m, n \in \mathbb{N}$, rational powers are defined by $b^{\frac{m}{n}} := (b^{\frac{1}{n}})^m = (b^m)^{\frac{1}{n}}$. Prove that this notation is <strong>well-defined</strong>: if $m, n, p, q \in \mathbb{N}$ satisfy $\frac{m}{n} = \frac{p}{q}$, then</p>
      $$(b^{\frac{1}{n}})^m = (b^{\frac{1}{q}})^p, \qquad \text{i.e., } b^{\frac{m}{n}} = b^{\frac{p}{q}}.$$`,
      questionZh: String.raw`<p>在讲义例 12（p. 13）中，对任意正实数 $b > 0$ 及 $m, n \in \mathbb{N}$，定义有理幂 $b^{\frac{m}{n}} := (b^{\frac{1}{n}})^m = (b^m)^{\frac{1}{n}}$。请证明该记号是<strong>良定义的（well-defined）</strong>：若 $m, n, p, q \in \mathbb{N}$ 满足 $\frac{m}{n} = \frac{p}{q}$，则必有</p>
      $$(b^{\frac{1}{n}})^m = (b^{\frac{1}{q}})^p, \qquad \text{即 } b^{\frac{m}{n}} = b^{\frac{p}{q}}.$$`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Raise both positive quantities $u := (b^{1/n})^m$ and $v := (b^{1/q})^p$ to the common positive integer power $nq$, show $u^{nq} = b^{mq} = b^{np} = v^{nq}$, and invoke uniqueness of positive $(nq)$th roots (Theorem 8).</p>
      <ol>
        <li><strong>Cross-multiplication identity:</strong> Since $\frac{m}{n} = \frac{p}{q}$ with $m, n, p, q \in \mathbb{N}$, multiplying both sides by $nq > 0$ gives the integer equality $mq = np$.</li>
        <li><strong>Positivity of both sides:</strong> By Theorem 8, $b^{1/n} > 0$ and $b^{1/q} > 0$; repeated multiplication (Theorem 5(b)) implies $u := (b^{1/n})^m > 0$ and $v := (b^{1/q})^p > 0$.</li>
        <li><strong>Compute the $(nq)$th powers using Example 12's exponent law:</strong> By Example 12, $u^n = \big((b^{1/n})^m\big)^n = b^m$ and $v^q = \big((b^{1/q})^p\big)^q = b^p$. Raising $u^n = b^m$ to the $q$th power and $v^q = b^p$ to the $n$th power (using associativity of multiplication) yields
        $$u^{nq} = (u^n)^q = (b^m)^q = b^{mq}, \qquad v^{nq} = (v^q)^n = (b^p)^n = b^{pn}.$$</li>
        <li><strong>Conclude equality by Theorem 8:</strong> Since $mq = np$, we have $u^{nq} = b^{mq} = b^{np} = v^{nq}$. Because both $u$ and $v$ are positive real solutions to $y^{nq} = b^{mq}$, Theorem 8 (uniqueness of positive $(nq)$th roots) forces $u = v$, i.e., $b^{\frac{m}{n}} = b^{\frac{p}{q}}$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 将两个正实数 $u := (b^{1/n})^m$ 与 $v := (b^{1/q})^p$ 同取公共正整数次幂 $nq$，证得 $u^{nq} = b^{mq} = b^{np} = v^{nq}$，再用定理 8（正 $(nq)$ 次方根唯一性）断定 $u = v$。</p>
      <ol>
        <li><strong>分数相等化为整数等式：</strong> 由 $\frac{m}{n} = \frac{p}{q}$ 两边同乘 $nq$ 得 $mq = np$。</li>
        <li><strong>确认两数为正：</strong> 由定理 8 知 $b^{1/n} > 0,\ b^{1/q} > 0$，反复用有序域正元乘法封闭性得 $u := (b^{1/n})^m > 0$ 且 $v := (b^{1/q})^p > 0$。</li>
        <li><strong>同取 $nq$ 次幂：</strong> 由例 12 已证结论知 $u^n = b^m$ 且 $v^q = b^p$。由乘法结合律分别取 $q$ 次幂与 $n$ 次幂：
        $$u^{nq} = (u^n)^q = (b^m)^q = b^{mq}, \qquad v^{nq} = (v^q)^n = (b^p)^n = b^{pn}.$$</li>
        <li><strong>由定理 8 唯一性收尾：</strong> 因 $mq = np$，有 $u^{nq} = b^{mq} = v^{nq}$。又 $u, v > 0$ 都是方程 $y^{nq} = b^{mq}$ 的正实根，由定理 8 唯一性立得 $u = v$，即 $b^{\frac{m}{n}} = b^{\frac{p}{q}}$。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Whenever a notation depends on choosing a fraction representation $m/n$ (like $2/3 = 4/6$), always prove well-definedness by lifting to the common denominator $nq$ and applying a uniqueness theorem.`,
      keyPointZh: String.raw`凡是用分数表示 $m/n$ 定义的对象（如 $2/3$ 与 $4/6$ 代表同一有理数），验证良定义性的通法就是“升至公分母 $nq$ 次幂 + 调用唯一性定理”。`
    },
    {
      id: "sas-ch1-ex3",
      sourceEn: "Seminar 1 Proof 1 (Sem 1 pp. 2–3; Lec 1 Slide 6/13 — Diagnosing & Fixing sqrt(2) not in Q)",
      sourceZh: "Seminar 1 研讨题 1（Sem 1 pp. 2–3；第 1 讲课件 6/13 —— 诊断并修复根号 2 无理性证明的漏洞）",
      questionEn: String.raw`<p><strong>(Seminar 1 Proof Critique #1)</strong> Imagine you are marking the following "sloppy proof" of $\sqrt{2} \notin \mathbb{Q}$ from Lecture 1 Slide 6/13 &amp; Seminar 1 p. 2:</p>
      <p><em>"There is no $\frac{p}{q} \in \mathbb{Q}$ such that $\left(\frac{p}{q}\right)^2 = 2 \iff p^2 = 2q^2 \Rightarrow p$ is even $\Rightarrow q$ is odd. Write $p = 2k$ ($k \in \mathbb{Z}$), $(2k)^2 = 2q^2 \Rightarrow q^2 = 2k^2$, which contradicts $q$ is odd."</em></p>
      <ol>
        <li>Identify the critical logical gap where points must be deducted, and explain why the deduction fails as written.</li>
        <li>List two minor expositional improvements noted in Seminar 1 p. 2, and write out the complete repaired proof (Seminar 1 p. 3).</li>
      </ol>`,
      questionZh: String.raw`<p><strong>（Seminar 1 证明挑刺第 1 题）</strong> 设想你正在批改第 1 讲课件 6/13 与 Seminar 1 第 2 页给出的如下“粗糙证明”：</p>
      <p><em>“不存在 $\frac{p}{q} \in \mathbb{Q}$ 满足 $\left(\frac{p}{q}\right)^2 = 2 \iff p^2 = 2q^2 \Rightarrow p$ 为偶数 $\Rightarrow q$ 为奇数。写 $p = 2k$（$k \in \mathbb{Z}$），则 $(2k)^2 = 2q^2 \Rightarrow q^2 = 2k^2$，与 $q$ 为奇数矛盾。”</em></p>
      <ol>
        <li>找出必须扣分的核心逻辑漏洞，并说明为什么原句推导不成立；</li>
        <li>指出 Seminar 1 第 2 页标注的两处细节规范，并写出完整的修复后证明（Seminar 1 p. 3）。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> A rational number has infinitely many unreduced fraction representations (such as $\frac{2}{7} = \frac{4}{14} = \frac{6}{21}$), so "$p$ is even" does NOT imply "$q$ is odd" unless $\frac{p}{q}$ is explicitly written in lowest terms ($\operatorname{hcf}(p, q) = 1$).</p>
      <ol>
        <li><strong>Critical gap (deduct marks here):</strong> The arrow <strong>"$p$ is even $\Rightarrow q$ is odd"</strong> has zero justification as written! Without assuming $p$ and $q$ are coprime, both $p$ and $q$ could be even (just as $\frac{4}{14}$ represents $\frac{2}{7}$), yet "$q$ is odd" is <em>indispensable</em> for the final contradiction from $q^2 = 2k^2$.</li>
        <li><strong>Expositional notes (Seminar 1 p. 2) &amp; Complete Repaired Proof (Seminar 1 p. 3):</strong>
          <ul>
            <li><em>Expositional checks:</em> (i) Explicitly explain what $\sqrt{2} \in \mathbb{Q}$ means (existence of $p/q \in \mathbb{Q}$ with $(p/q)^2 = 2$) and state "Suppose for contradiction"; (ii) briefly justify "$p^2$ even $\Rightarrow p$ even" via its contrapositive ($p$ odd $\Rightarrow p^2$ odd).</li>
            <li><em>Repaired proof:</em> Suppose for contradiction that $\sqrt{2} \in \mathbb{Q}$. Then there exist integers $p, q \in \mathbb{Z}$ with $q \neq 0$ and <strong>$p, q$ coprime</strong> (equivalently $\operatorname{hcf}(p, q) = 1$, i.e., $\frac{p}{q}$ is in simplified form with no common factor larger than $1$) such that $\left(\frac{p}{q}\right)^2 = 2$. Clearing the denominator gives $p^2 = 2q^2$, so $p^2$ is even, and hence $p$ is even (since if $p$ were odd, $p^2$ would be odd). Because $\operatorname{hcf}(p, q) = 1$, $q$ must be odd (otherwise $2$ would be a common factor of $p$ and $q$). Writing $p = 2k$ ($k \in \mathbb{Z}$) gives $(2k)^2 = 2q^2 \Rightarrow q^2 = 2k^2$, so $q^2$ is even and thus $q$ is even, contradicting that $q$ is odd. Therefore $\sqrt{2} \notin \mathbb{Q}$. $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 同一有理数有无穷多种未约分写法（如 $\frac{2}{7} = \frac{4}{14} = \frac{6}{21}$），若不预先假定分子分母互素（$\operatorname{hcf}(p,q)=1$），从“$p$ 为偶数”根本推不出“$q$ 为奇数”。</p>
      <ol>
        <li><strong>必须扣分的核心漏洞：</strong> <strong>“$p$ 为偶数 $\Rightarrow q$ 为奇数”</strong>缺乏前提依据！未化简的分数完全可能分子分母同偶，而结尾推出矛盾恰恰依赖于“$q$ 为奇数”这一条。</li>
        <li><strong>规范提示（Seminar 1 p. 2）与完整修复证明（Seminar 1 p. 3）：</strong>
          <ul>
            <li><em>两处规范补充：</em> ① 明确写出反证假设并解释 $\sqrt{2}\in\mathbb{Q}$ 的含义（即存在 $p/q\in\mathbb{Q}$ 满足 $(p/q)^2 = 2$）；② 顺手说明“$p^2$ 偶 $\Rightarrow p$ 偶”的依据（逆否命题：$p$ 奇 $\Rightarrow p^2$ 奇）。</li>
            <li><em>完整修复证明：</em> 反设 $\sqrt{2} \in \mathbb{Q}$。则存在整数 $p, q \in \mathbb{Z}$（$q \neq 0$）满足<strong>$p, q$ 互素</strong>（即 $\operatorname{hcf}(p, q) = 1$，分数 $\frac{p}{q}$ 已化至最简，无大于 $1$ 的公因子）且 $\left(\frac{p}{q}\right)^2 = 2$。整理得 $p^2 = 2q^2$，故 $p^2$ 为偶数，从而 $p$ 为偶数（因奇数平方仍为奇数）。由 $\operatorname{hcf}(p, q) = 1$ 知 $q$ 必为奇数（否则 $2$ 为 $p, q$ 的公因子）。令 $p = 2k$（$k \in \mathbb{Z}$），代入得 $4k^2 = 2q^2 \Rightarrow q^2 = 2k^2$，于是 $q^2$ 为偶数从而 $q$ 为偶数，与 $q$ 为奇数矛盾。故 $\sqrt{2} \notin \mathbb{Q}$。 $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`In any irrationality proof by contradiction, always strengthen the setup at line 1 by putting the fraction in lowest terms ($\operatorname{hcf}(p, q) = 1$).`,
      keyPointZh: String.raw`任何用反证法证无理性的题目，第一行必须把有理数设为最简分数（$\operatorname{hcf}(p,q)=1$），把“互素”作为矛盾的最终引爆点。`
    },
    {
      id: "sas-ch1-ex4",
      sourceEn: "Seminar 1 Proof 2 (Sem 1 pp. 4–6; Lec 1 Slides 8–9/13 — Fixing All Gaps in Q Lacking l.u.b.)",
      sourceZh: "Seminar 1 研讨题 2（Sem 1 pp. 4–6；第 1 讲课件 8–9/13 —— 修补 Q 不满足上确界性质的三重漏洞）",
      questionEn: String.raw`<p><strong>(Seminar 1 Proof Critique #2)</strong> Consider the proof outline for <em>"$\mathbb{Q}$ does not have the l.u.b. property"</em> (Seminar 1 p. 4): let $E = \{p \in \mathbb{Q} : p > 0 \text{ and } p^2 < 2\} \subset \mathbb{Q}$, claim the set of upper bounds of $E$ is $F = \{p \in \mathbb{Q} : p > 0 \text{ and } p^2 > 2\}$ because $p^2 \neq 2$ for all $p \in \mathbb{Q}$, and show $F$ has no smallest element.</p>
      <ol>
        <li>Identify the <strong>three preliminary gaps</strong> that must be verified before claiming $F$ is the exact set of rational upper bounds of $E$, and fix all three rigorously (Seminar 1 pp. 4–5).</li>
        <li>Using Seminar 1's ansatz $q = p - x$ (pp. 4, 6), derive Newton's step $x = \frac{p^2 - 2}{2p}$ and verify that $q \in F$ with $0 < q < p$.</li>
      </ol>`,
      questionZh: String.raw`<p><strong>（Seminar 1 证明挑刺第 2 题）</strong> 考察“有理数域 $\mathbb{Q}$ 不具上确界性质”的证明骨架（Seminar 1 p. 4）：取 $E = \{p \in \mathbb{Q} : p > 0 \text{ 且 } p^2 < 2\} \subset \mathbb{Q}$，仅以“对任意 $p \in \mathbb{Q}$ 有 $p^2 \neq 2$”为由宣称 $E$ 的全体上界集为 $F = \{p \in \mathbb{Q} : p > 0 \text{ 且 } p^2 > 2\}$，再证 $F$ 无最小元。</p>
      <ol>
        <li>指出在断定 $F$ 恰为 $E$ 的全体有理上界集之前遗漏的<strong>三处前提漏洞</strong>，并逐一严格补全（Seminar 1 pp. 4–5）；</li>
        <li>按照 Seminar 1 第 4、6 页的待定步长思路 $q = p - x$，推导出牛顿步长 $x = \frac{p^2 - 2}{2p}$，并验证 $q \in F$ 且 $0 < q < p$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> To refute the l.u.b. property using $E$, you must prove $E$ satisfies the hypotheses (nonempty and bounded above) AND prove $E$ itself contains no upper bound (no largest element) before equating the upper-bound set with $F$; for $F$, expanding $(p - x)^2 > 2$ naturally drops out Newton's choice $x = \frac{p^2 - 2}{2p}$.</p>
      <ol>
        <li><strong>Fixing the three gaps (Seminar 1 pp. 4–5):</strong>
          <ul>
            <li><em>Gap 1 — $E$ is nonempty:</em> Check $1 \in E$ (since $1 \in \mathbb{Q}$, $1 > 0$, $1^2 = 1 < 2$).</li>
            <li><em>Gap 2 — $E$ is bounded above:</em> Claim $\forall p \in E,\ p \le 2$. Indeed, if $p > 2$, then $p^2 > 2p > 2^2 = 4$, contradicting $p^2 < 2$.</li>
            <li><em>Gap 3 — Why ALL rational upper bounds of $E$ lie in $F$ (no upper bound inside $E$):</em> Any upper bound $m$ of $E$ satisfies $m \ge 1 > 0$. Since $p^2 \neq 2$ on $\mathbb{Q}$, $\mathbb{Q}^+ = E \cup F$ with $E \cap F = \emptyset$. Clearly every $p \in F$ is an upper bound of $E$ (if $r \in E$ had $r > p$, then $2 < p^2 < r^2 < 2$, contradiction). It remains to rule out $m \in E$: suppose for contradiction $m \in E$ is an upper bound of $E$, so $2 - m^2 > 0$. Consider $m + \frac{1}{N}$ ($N \in \mathbb{N}$). We want
            $$\left(m + \frac{1}{N}\right)^2 < 2 \iff m^2 + \frac{2m}{N} + \frac{1}{N^2} < 2 \iff \frac{2m}{N} + \frac{1}{N^2} < 2 - m^2.$$
            Since $\frac{1}{N^2} \le \frac{1}{N}$ for all $N \in \mathbb{N}$, it is sufficient to require $\frac{2m + 1}{N} < 2 - m^2 \iff N > \frac{2m + 1}{2 - m^2}$. Because $\frac{2m+1}{2-m^2} \in \mathbb{Q}^+$, such a positive integer $N \in \mathbb{N}$ exists without relying on the Archimedean property of $\mathbb{R}$ (e.g., write $\frac{2m+1}{2-m^2} = \frac{a}{b}$ with $a, b \in \mathbb{N}$ and take $N = a + 1$). Then $m + \frac{1}{N} \in E$ and $m + \frac{1}{N} > m$, contradiction! Hence $F$ is indeed the exact set of rational upper bounds of $E$.</li>
          </ul>
        </li>
        <li><strong>Deriving Newton's step $q = p - x$ (Seminar 1 pp. 4, 6):</strong> Fix $p \in F$ ($p > 0,\ p^2 > 2$). Set $q = p - x$ with $x \in \mathbb{Q}^+$, so $q < p$ automatically. We want $q^2 > 2$ and $q > 0$:
        $$q^2 > 2 \iff p^2 - 2px + x^2 > 2 \iff 2px < p^2 - 2 + x^2.$$
        Because $x^2 > 0$, it is enough to require $2px \le p^2 - 2$. Choosing equality gives $x = \frac{p^2 - 2}{2p} \in \mathbb{Q}^+$, and hence
        $$q = p - \frac{p^2 - 2}{2p} = \frac{p^2 + 2}{2p} \in \mathbb{Q}.$$
        Finally verify all three properties: $q < p$ (since $x > 0$), $q = \frac{p^2 + 2}{2p} > 0$ (since $p > 0$), and $q^2 = p^2 - (p^2 - 2) + x^2 = 2 + x^2 > 2$. Thus $q \in F$ with $q < p$, so $F$ has no smallest element and $\sup E$ does not exist in $\mathbb{Q}$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 证 $\mathbb{Q}$ 不具上确界性质，必须先核验反例集合 $E$ 满足前提（非空、有上界）并排除 $E$ 内有自身上界，才能断定全体上界集恰为 $F$；对 $F$ 用待定步长 $(p - x)^2 > 2$ 放缩丢掉 $x^2$，自然导出牛顿步长 $x = \frac{p^2 - 2}{2p}$。</p>
      <ol>
        <li><strong>补全三处前提漏洞（Seminar 1 pp. 4–5）：</strong>
          <ul>
            <li><em>漏洞 1 —— 验证 $E$ 非空：</em> $1 \in \mathbb{Q},\ 1 > 0,\ 1^2 = 1 < 2$，故 $1 \in E$，$E \neq \emptyset$。</li>
            <li><em>漏洞 2 —— 验证 $E$ 有上界：</em> 断言对一切 $p \in E$ 有 $p \le 2$；否则若 $p > 2$，则 $p^2 > 2p > 2^2 = 4$，与 $p^2 < 2$ 矛盾。</li>
            <li><em>漏洞 3 —— 证明 $E$ 的全体有理上界恰为 $F$（核心：排除 $E$ 内有上界）：</em> 任何上界 $m$ 必满足 $m \ge 1 > 0$。由 $\sqrt{2} \notin \mathbb{Q}$ 知 $\mathbb{Q}^+ = E \cup F$ 且 $E \cap F = \emptyset$。易见 $F$ 中元素都是 $E$ 的上界；反设某个 $m \in E$ 是 $E$ 的上界（故 $2 - m^2 > 0$），考察 $m + \frac{1}{N}$（$N \in \mathbb{N}$），要求
            $$\left(m + \frac{1}{N}\right)^2 < 2 \iff \frac{2m}{N} + \frac{1}{N^2} < 2 - m^2.$$
            因对所有正整数 $N$ 皆有 $\frac{1}{N^2} \le \frac{1}{N}$，只需令 $\frac{2m + 1}{N} < 2 - m^2 \iff N > \frac{2m + 1}{2 - m^2}$。因为 $\frac{2m+1}{2-m^2}$ 是正有理数（写成分数 $a/b$ 取 $N = a + 1$ 即可，无需依赖实数的阿基米德性质），必存在这样的 $N \in \mathbb{N}$，使 $m + \frac{1}{N} \in E$ 且大于 $m$，矛盾！故 $E$ 的全体有理上界集正是 $F$。</li>
          </ul>
        </li>
        <li><strong>由 $q = p - x$ 推导牛顿步长（Seminar 1 pp. 4, 6）：</strong> 任取 $p \in F$（$p > 0,\ p^2 > 2$），设 $q = p - x$（$x \in \mathbb{Q}^+$），要使 $q^2 > 2$ 且 $q > 0$：
        $$q^2 > 2 \iff p^2 - 2px + x^2 > 2 \iff 2px < p^2 - 2 + x^2.$$
        因 $x^2 > 0$，只要满足 $2px \le p^2 - 2$ 即足够。取等号得 $x = \frac{p^2 - 2}{2p} \in \mathbb{Q}^+$，于是
        $$q = p - \frac{p^2 - 2}{2p} = \frac{p^2 + 2}{2p} \in \mathbb{Q}.$$
        逐项验证：$x > 0 \Rightarrow q < p$；$p > 0 \Rightarrow q = \frac{p^2+2}{2p} > 0$；且 $q^2 = 2 + x^2 > 2$。故 $q \in F$ 且 $q < p$，$F$ 无最小元，从而 $E$ 在 $\mathbb{Q}$ 中无上确界。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Notice how dropping the positive $x^2$ term turns the quadratic inequality $2px < p^2 - 2 + x^2$ into the linear sufficient condition $2px \le p^2 - 2$, explaining <em>where</em> the magic formula $q = \frac{p^2 + 2}{2p}$ comes from instead of memorizing it blindly.`,
      keyPointZh: String.raw`利用 $x^2 > 0$ 把二次不等式 $2px < p^2 - 2 + x^2$ 强化为一次充分条件 $2px \le p^2 - 2$，便能自然推导出 $q = \frac{p^2+2}{2p}$，彻底告别死记硬背。`
    },
    {
      id: "sas-ch1-ex5",
      sourceEn: "Seminar 1 Proof 3 (Sem 1 pp. 7–8; Lec 1 Slide 10/13 — Proving the Archimedean Property from Completeness)",
      sourceZh: "Seminar 1 研讨题 3（Sem 1 pp. 7–8；第 1 讲课件 10/13 —— 从完备性公理严格证明阿基米德性质）",
      questionEn: String.raw`<p><strong>(Seminar 1 Proof Critique #3)</strong> In Lecture 1 Slide 10/13 &amp; Seminar 1 p. 7, the Archimedean Property (<em>if $x, y \in \mathbb{R}$ and $0 < x$, then $\exists n \in \mathbb{N}$ such that $y < nx$</em>) was given the following sloppy proof:</p>
      <p><em>"Need to show $\exists n \in \mathbb{N}$ such that $\frac{y}{x} < n$. Argue by contradiction: if not, $n \le \frac{y}{x}$ for all $n \in \mathbb{N}$. This means $\mathbb{N}$ is bounded above, impossible."</em></p>
      <ol>
        <li>Why did the Seminar 1 marker put a red "?" on <em>"$\mathbb{N}$ is bounded above, impossible"</em> with the remark <em>"Obvious, but not in those axioms"</em>?</li>
        <li>Complete the rigorous proof using ONLY the field, order, and least-upper-bound axioms of $\mathbb{R}$ (Seminar 1 p. 8).</li>
      </ol>`,
      questionZh: String.raw`<p><strong>（Seminar 1 证明挑刺第 3 题）</strong> 第 1 讲课件 10/13 与 Seminar 1 第 7 页对阿基米德性质（设 $x, y \in \mathbb{R}$ 且 $0 < x$，则存在 $n \in \mathbb{N}$ 使 $y < nx$）给出了如下“粗糙证明”：</p>
      <p><em>“只需证存在 $n \in \mathbb{N}$ 使 $\frac{y}{x} < n$。反设不然，则对所有 $n \in \mathbb{N}$ 有 $n \le \frac{y}{x}$。这说明 $\mathbb{N}$ 有上界，不可能。”</em></p>
      <ol>
        <li>为什么 Seminar 1 批注在“$\mathbb{N}$ 有上界，不可能”处画上红色问号并评注“直觉显而易见，但不在公理里”？</li>
        <li>请严格仅用实数的域公理、序公理与上确界性质补完证明（Seminar 1 p. 8）。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Unboundedness of $\mathbb{N}$ does NOT follow from the field and order axioms alone (non-Archimedean ordered fields exist!); you MUST invoke the Completeness Axiom via $m = \sup \mathbb{N}$ and shift by $1$ to produce a smaller upper bound $m - 1$.</p>
      <ol>
        <li><strong>Why the sloppy proof loses marks:</strong> Every proof in an axiomatic framework must trace back to the stated axioms (Field, Order, Completeness). Neither the field axioms nor the order axioms forbid an "infinitely large" element $M$ satisfying $n \le M$ for all $n \in \mathbb{N}$ — for example, the rational-function field $\mathbb{R}(t)$ ordered by leading-term behavior as $t \to \infty$ is an ordered field in which $n < t$ for every $n \in \mathbb{N}$! Therefore, declaring "$\mathbb{N}$ is bounded above, impossible" skips the exact step where Completeness enters.</li>
        <li><strong>Complete rigorous proof (Seminar 1 p. 8):</strong> Since $x > 0$, multiplying by $\frac{1}{x} > 0$ (Theorem 5(b),(e)) shows $y < nx \iff \frac{y}{x} < n$. Suppose for contradiction that no $n \in \mathbb{N}$ satisfies $\frac{y}{x} < n$. Then $n \le \frac{y}{x}$ for all $n \in \mathbb{N}$, meaning $\mathbb{N}$ is bounded above in $\mathbb{R}$. Since $\mathbb{N}$ is clearly nonempty ($1 \in \mathbb{N}$), the least-upper-bound property of $\mathbb{R}$ guarantees the existence of $m := \sup \mathbb{N} \in \mathbb{R}$. Then for every $n \in \mathbb{N}$, we have $n + 1 \in \mathbb{N}$, so
        $$n + 1 \le m \implies n \le m - 1 \qquad (\forall n \in \mathbb{N}).$$
        Hence $m - 1$ is also an upper bound for $\mathbb{N}$. Since $m - 1 < m$, this contradicts that $m$ is the <em>least</em> upper bound for $\mathbb{N}$. Therefore $\exists n \in \mathbb{N}$ with $y < nx$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> “$\mathbb{N}$ 无上界”并不能仅由域公理和序公理推出（数学中存在包含“无穷大元”的非阿基米德有序域！），必须调用实数完备性公理构造 $m = \sup\mathbb{N}$，再把 $n + 1 \le m$ 移项成 $n \le m - 1$ 制造矛盾。</p>
      <ol>
        <li><strong>为何原证被画红问号：</strong> 公理化体系中每一步都必须回溯到已知公理或已证定理。仅靠域公理与序公理，无法排除存在大于一切自然数的元素（例如按 $t \to \infty$ 主项排大小的有理函数域 $\mathbb{R}(t)$ 就是有序域，却满足 $\forall n \in \mathbb{N},\ n < t$）。因此直接写“$\mathbb{N}$ 有上界不可能”跳过了完备性公理发挥作用的唯一关键环节。</li>
        <li><strong>完整严谨证明（Seminar 1 p. 8）：</strong> 由 $x > 0$ 与定理 5(b)(e)，$y < nx \iff \frac{y}{x} < n$。反设不存在 $n \in \mathbb{N}$ 满足 $\frac{y}{x} < n$，则对一切 $n \in \mathbb{N}$ 均有 $n \le \frac{y}{x}$，故 $\mathbb{N}$ 在 $\mathbb{R}$ 中有上界。又 $\mathbb{N}$ 显然非空（$1 \in \mathbb{N}$），由 $\mathbb{R}$ 的上确界性质，存在实数 $m := \sup \mathbb{N}$。对任意 $n \in \mathbb{N}$，皆有 $n + 1 \in \mathbb{N}$，故
        $$n + 1 \le m \implies n \le m - 1 \qquad (\forall n \in \mathbb{N}).$$
        这表明 $m - 1$ 也是 $\mathbb{N}$ 的上界；但 $m - 1 < m$，与 $m$ 是 $\mathbb{N}$ 的<strong>最小</strong>上界矛盾！从而必存在 $n \in \mathbb{N}$ 使得 $y < nx$。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Whenever a proof asserts that a property of $\mathbb{R}$ is "obvious", check whether it actually depends on the Completeness Axiom — if it fails in a non-Archimedean ordered field or in $\mathbb{Q}$, you MUST invoke $\sup$ explicitly.`,
      keyPointZh: String.raw`当你在实分析证明中想写“显然”时，先自检一句：这条性质在 $\mathbb{Q}$ 或非阿基米德有序域里成立吗？如果不成立，就一定必须显式调用上确界 $\sup$！`
    },
    {
      id: "sas-ch1-ex6",
      sourceEn: "Seminar 1 Proof 4 (Sem 1 p. 9; Lec 1 Slide 11/13 — Fixing Sign-Case Gaps in Denseness of Q in R)",
      sourceZh: "Seminar 1 研讨题 4（Sem 1 p. 9；第 1 讲课件 11/13 —— 修复有理数稠密性证明的符号分情形漏洞）",
      questionEn: String.raw`<p><strong>(Seminar 1 Proof Critique #4)</strong> Examine the proof of Theorem 7 (<em>for $x, y \in \mathbb{R}$ with $x < y$, $\exists p \in \mathbb{Q}$ such that $x < p < y$</em>) on Lecture 1 Slide 11/13 &amp; Seminar 1 p. 9:</p>
      <p><em>"$y - x > 0 \Rightarrow$ by Archimedean property, $\exists N \in \mathbb{N}$ s.t. $N(y - x) > 1$, i.e., $Ny - Nx > 1$. Since $0 < Nx < Ny$, there exists $k \in \mathbb{N}$ s.t. $0 < Nx < Ny < k$. Then there must be an integer $m$ between $0$ and $k$ s.t. $Nx < m < Ny$. If not, $n \le Nx$ and $Ny \le n + 1$ for some $n \Rightarrow Ny - Nx \le 1$, contradiction! Hence $x < \frac{m}{N} < y$."</em></p>
      <ol>
        <li>Identify the hidden assumption flagged in red on Seminar 1 p. 9, and complete all remaining sign/boundary cases ($x < 0 < y$, $x < y < 0$, $x = 0 < y$, and $x < y = 0$).</li>
        <li>Also make the choice of the integer $m$ completely rigorous (eliminating any vagueness in <em>"there must be an integer $m$"</em>).</li>
      </ol>`,
      questionZh: String.raw`<p><strong>（Seminar 1 证明挑刺第 4 题）</strong> 审视第 1 讲课件 11/13 与 Seminar 1 第 9 页对定理 7（若 $x < y$，则存在 $p \in \mathbb{Q}$ 使 $x < p < y$）的证明：</p>
      <p><em>“由 $y - x > 0$ 与阿基米德性质，存在 $N \in \mathbb{N}$ 使 $N(y - x) > 1$，即 $Ny - Nx > 1$。因 $0 < Nx < Ny$，存在 $k \in \mathbb{N}$ 使 $0 < Nx < Ny < k$，于是在 $0$ 与 $k$ 之间必有整数 $m$ 使 $Nx < m < Ny$（否则存在 $n$ 使 $n \le Nx < Ny \le n + 1$，推出 $Ny - Nx \le 1$ 矛盾）。故 $x < \frac{m}{N} < y$。”</em></p>
      <ol>
        <li>指出 Seminar 1 第 9 页红笔圈出的隐藏假设漏洞，并补齐全部符号及边界情形（$x < 0 < y$、$x < y < 0$、$x = 0 < y$、$x < y = 0$）；</li>
        <li>严格说明整数 $m$ 是如何构造出来的，消除“必存在整数 $m$”的模糊表述。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> The line <em>"Since $0 < Nx < Ny$"</em> silently assumes $x > 0$! Fix it by first handling $x \ge 0$ cleanly with the least-integer (well-ordering) choice of $m$, then covering $x < 0 < y$ by $p = 0$ and $x < y \le 0$ by negation $0 \le -y < -x$.</p>
      <ol>
        <li><strong>Hidden assumption flagged in Seminar 1 p. 9:</strong> The theorem only assumes $x, y \in \mathbb{R}$ with $x < y$, NOT $0 < x < y$. If $x \le 0$, then $0 < Nx$ is false!</li>
        <li><strong>Complete, airtight case-by-case proof with explicit construction of $m$:</strong>
          <ul>
            <li><em>Case 1 ($0 \le x < y$, covering both $x > 0$ and the boundary $x = 0 < y$):</em> Since $y - x > 0$, Theorem 6 yields $N \in \mathbb{N}$ with $N(y - x) > 1$, so $Ny - Nx > 1$. Applying Theorem 6 again to $1 > 0$ and $Ny > 0$ gives $k \in \mathbb{N}$ with $0 \le Nx < Ny < k$. Define the set of positive integers $S := \{j \in \mathbb{N} : j > Nx\}$. Since $k \in S$, $S$ is a nonempty subset of $\mathbb{N}$, so by the well-ordering principle $S$ has a <strong>smallest element</strong> $m \in \mathbb{N}$ (note $1 \le m \le k$). By minimality of $m$, the integer $m - 1$ is NOT in $S$ (if $m = 1$, $m - 1 = 0 \le Nx$; if $m \ge 2$, $m - 1 \in \mathbb{N} \setminus S$ so $m - 1 \le Nx$). Hence $m - 1 \le Nx < m$. Now we must have $m < Ny$: if instead $Ny \le m$, then $Ny - Nx \le m - (m - 1) = 1$, contradicting $Ny - Nx > 1$. Thus $Nx < m < Ny$, and dividing by $N > 0$ gives $x < \frac{m}{N} < y$ with $p := \frac{m}{N} \in \mathbb{Q}$.</li>
            <li><em>Case 2 ($x < 0 < y$):</em> Take $p = 0 \in \mathbb{Q}$; immediately $x < 0 < y$.</li>
            <li><em>Case 3 ($x < y \le 0$, covering both $x < y < 0$ and the boundary $x < y = 0$):</em> Multiplying by $-1$ reverses inequalities (Theorem 5(c)): $0 \le -y < -x$. Applying Case 1 to $(-y, -x)$ yields $q \in \mathbb{Q}$ with $-y < q < -x$; setting $p := -q \in \mathbb{Q}$ gives $x < p < y$. $\square$</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 原证中“因 $0 < Nx < Ny$”偷偷假定了 $x > 0$！先用正整数良序性严谨证明 $0 \le x < y$（一并涵盖 $x = 0$ 边界），再对 $x < 0 < y$ 取 $0 \in \mathbb{Q}$、对 $x < y \le 0$ 取负号归约到情形 1。</p>
      <ol>
        <li><strong>Seminar 1 第 9 页指出的核心漏洞：</strong> 定理前提只有 $x < y$，并未规定 $x > 0$；当 $x \le 0$ 时，$0 < Nx$ 直接不成立。</li>
        <li><strong>含显式构造 $m$ 与全部边界情形的完备证明：</strong>
          <ul>
            <li><em>情形 1（$0 \le x < y$，同时涵盖 $x > 0$ 与边界 $x = 0 < y$）：</em> 因 $y - x > 0$，由定理 6 取 $N \in \mathbb{N}$ 使 $N(y - x) > 1$，即 $Ny - Nx > 1$。再对 $1 > 0$ 与 $Ny > 0$ 应用定理 6，得 $k \in \mathbb{N}$ 使 $0 \le Nx < Ny < k$。记 $S := \{j \in \mathbb{N} : j > Nx\}$，因 $k \in S$ 故 $S$ 是 $\mathbb{N}$ 的非空子集，由良序原理存在<strong>最小元</strong> $m \in S$（$1 \le m \le k$）。由 $m$ 的最小性，$m - 1 \le Nx < m$（当 $m = 1$ 时 $0 \le Nx$ 自动成立；当 $m \ge 2$ 时 $m - 1 \in \mathbb{N}\setminus S$ 故 $m - 1 \le Nx$）。此时必有 $m < Ny$：否则若 $Ny \le m$，则 $Ny - Nx \le m - (m - 1) = 1$，与 $Ny - Nx > 1$ 矛盾。于是 $Nx < m < Ny$，同除以 $N > 0$ 得 $x < \frac{m}{N} < y$，取 $p := \frac{m}{N} \in \mathbb{Q}$ 即可。</li>
            <li><em>情形 2（$x < 0 < y$）：</em> 直接取 $p = 0 \in \mathbb{Q}$，满足 $x < 0 < y$。</li>
            <li><em>情形 3（$x < y \le 0$，同时涵盖 $x < y < 0$ 与边界 $x < y = 0$）：</em> 由定理 5(c) 取负号得 $0 \le -y < -x$，对 $(-y, -x)$ 应用情形 1 得有理数 $q \in \mathbb{Q}$ 满足 $-y < q < -x$，令 $p := -q \in \mathbb{Q}$ 即有 $x < p < y$。 $\square$</li>
          </ul>
        </li>
      </ol>`,
      keyPointEn: String.raw`Using $0 \le x < y$ (instead of strict $0 < x < y$) automatically absorbs the boundary cases $x = 0 < y$ and $x < y = 0$ with zero extra work!`,
      keyPointZh: String.raw`把第一类写成 $0 \le x < y$（而非严格 $0 < x < y$），就能零额外成本地把 $x = 0 < y$ 与 $x < y = 0$ 两个边界情形一并严密包圆！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Verbatim Core Definitions & Quantifier-Order Discipline",
      titleZh: "题型一：核心定义准确默写与量词顺序铁律",
      freq: "★★★★★",
      descEn: String.raw`Across 2023–26 J1SAS papers, Q1(a) and Q2(a) consistently award direct marks for stating formal definitions verbatim, and examiner feedback repeatedly highlights <strong>quantifier-order reversals</strong> (e.g., swapping $\forall \varepsilon > 0\,\exists N$ to $\exists N\,\forall \varepsilon$). Build that habit in Chapter 1 right away: notice the exact quantifier order in <strong>bounded above</strong> ($\exists M\,\forall x \in E,\ x \le M$ — NOT $\forall x\,\exists M$!), <strong>supremum</strong> (Definition 6), <strong>Archimedean property</strong> ($\forall x > 0\,\forall y\,\exists n \in \mathbb{N},\ nx > y$), and <strong>ordered field</strong> (Definition 11).`,
      descZh: String.raw`2023–26 三届 J1SAS 期末真题的 Q1(a) 与 Q2(a) 每年稳定考查核心定义默写，官方考官反馈反复点名批评<strong>量词顺序写反</strong>（把 $\forall \varepsilon > 0\,\exists N$ 写成 $\exists N\,\forall \varepsilon$）。这一习惯必须从第 1 章就彻底养成：写清<strong>有上界</strong>（$\exists M\,\forall x\in E,\ x \le M$，绝非 $\forall x\,\exists M$）、<strong>上确界</strong>（定义 6）、<strong>阿基米德性质</strong>（$\forall x>0\,\forall y\,\exists n\in\mathbb{N},\ nx > y$）与<strong>有序域</strong>（定义 11）的精确量词顺序。`
    },
    {
      titleEn: "Pattern 2: Proving sup E or inf E Directly from Definitions 6 & 9 (Ex. 11 & Ex. 14 Template)",
      titleZh: "题型二：按定义 6 / 9 严格证明集合的上确界与下确界（例 11 与例 14 模板）",
      freq: "★★★★☆",
      descEn: String.raw`Whenever asked to prove $\alpha = \sup E$ (or $\beta = \inf E$) for a concrete set $E \subseteq \mathbb{R}$, follow a strict <strong>two-part proof</strong>: (1) <em>Bound check</em> — show every $x \in E$ satisfies $x \le \alpha$ (or $x \ge \beta$); (2) <em>Tightness check</em> — assume for contradiction a tighter bound exists ($\gamma < \alpha$ or $\gamma > \beta$) and produce an explicit witness $x \in E$ violating it (via Theorem 6 Archimedean property, Theorem 7 denseness of $\mathbb{Q}$, or Lemma 2 root monotonicity, as in Example 14). Also verify $E \neq \emptyset$ whenever proving existence first!`,
      descZh: String.raw`凡证明某具体实数集 $E$ 满足 $\alpha = \sup E$（或 $\beta = \inf E$），标准答案必含<strong>两步闭环</strong>：① <em>证界</em>：说明对所有 $x \in E$ 均有 $x \le \alpha$（或 $x \ge \beta$）；② <em>证最紧</em>：反设存在更紧的界（$\gamma < \alpha$ 或 $\gamma > \beta$），利用阿基米德性质（定理 6）、有理数稠密性（定理 7）或方根单调性（引理 2，如例 14）构造具体元素 $x \in E$ 击穿该界。若题目先问存在性，别忘先核验 $E \neq \emptyset$！`
    },
    {
      titleEn: "Pattern 3: Triangle & Reverse Triangle Inequalities in Limit & Bound Proofs (2024–25 Q1(b))",
      titleZh: "题型三：三角与反三角不等式在绝对值放缩及收敛证明中的实战（2024–25 Q1(b)）",
      freq: "★★★★★",
      descEn: String.raw`In <strong>2024–25 Q1(b) [3 marks]</strong>, students proved $a_n \to a \implies |a_n| \to |a|$ by first proving the reverse triangle inequality $\big||x| - |y|\big| \le |x - y|$ from $|a + b| \le |a| + |b|$. Watch two frequent mistakes: (i) proving only $|x| - |y| \le |x - y|$ while forgetting the symmetric half $|y| - |x| \le |x - y|$ needed for the outer modulus; (ii) forgetting $|a + b| \le |a| + |b|$ requires checking non-negativity when taking square roots of $(a + b)^2 \le (|a| + |b|)^2$.`,
      descZh: String.raw`<strong>2024–25 期末真题 Q1(b) [3 分]</strong> 直接要求先证反三角不等式 $\big||x| - |y|\big| \le |x - y|$，再由收敛定义证 $a_n \to a \Rightarrow |a_n| \to |a|$。防丢分要点：① 写反三角不等式时切忌只证单侧 $|x|-|y| \le |x-y|$ 而漏写对称另一侧 $|y|-|x| \le |x-y|$；② 用平方证三角不等式时须写明 $|a+b| \ge 0$ 与 $|a|+|b| \ge 0$ 才可开方保序。`
    },
    {
      titleEn: "Pattern 4: Seminar 1 Proof-Gap Diagnostics & Counterexample Construction",
      titleZh: "题型四：Seminar 1 证明漏洞排查与反例构造",
      freq: "★★★★☆",
      descEn: String.raw`J1SAS exams regularly test whether a student's claim is true or false via <em>"Give a proof or a counterexample"</em> (e.g., 2023–24 Q2(a),(e)). Chapter 1 trains the exact diagnostic habits needed: test boundary values ($0$, negative numbers, equal elements $x = y$), verify every hidden precondition ($x \neq 0$ for division, $E \neq \emptyset$ for $\sup$, coprimality $\operatorname{hcf}(p,q)=1$, all sign cases), and never treat a completeness consequence (like unboundedness of $\mathbb{N}$ or MCT in 2023–24 Q2(f)) as an axiom when asked to prove it.`,
      descZh: String.raw`J1SAS 期末卷频繁出现“<em>Give a proof or a counterexample</em>”判伪题（如 2023–24 Q2(a)(e)）。第 1 章与 Seminar 1 专门训练这套排查本领：第一时间用边界值（$0$、负数、$x=y$）试探反例；动笔证明前逐条核验隐蔽前提（除法需 $x \neq 0$、确界需非空有界、互素、全部符号情形），绝不把本该由完备性推出的结论（如 $\mathbb{N}$ 无上界，或 2023–24 Q2(f) 的单调收敛定理）当作显然公理引用。`
    }
  ],
  practiceQuestions: [
    {
      id: "sas-ch1-q1",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Adapted exercise · Sec. 1.1–1.2 Conventions, Strict Order & Supremum",
      sourceTagZh: "改编例题 · 1.1–1.2 节课程约定、严格全序与上确界真假辨析",
      questionEn: String.raw`<p>Determine whether each of the following three statements is <strong>True or False</strong> in J1SAS (justify if true; give a concrete counterexample if false):</p>
      <ol>
        <li>Under J1SAS notation (Notes p. 6), $0 \in \mathbb{N}$.</li>
        <li>The usual relation $\le$ is a strict total order on $\mathbb{Q}$ under Definition 3 (Notes p. 6).</li>
        <li>If a nonempty bounded-above subset $E \subseteq \mathbb{R}$ has a supremum $\sup E \in \mathbb{R}$, then $\sup E$ must belong to $E$.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列三个命题在 J1SAS 课程体系下的<strong>真假（True / False）</strong>（真则说明理由，假则举出具体反例）：</p>
      <ol>
        <li>按照 J1SAS 讲义记号约定（p. 6），$0 \in \mathbb{N}$。</li>
        <li>通常的小于等于关系 $\le$ 满足定义 3（讲义 p. 6），是 $\mathbb{Q}$ 上的一个序关系。</li>
        <li>若非空有上界子集 $E \subseteq \mathbb{R}$ 的上确界 $\sup E \in \mathbb{R}$ 存在，则 $\sup E$ 必属于 $E$。</li>
      </ol>`,
      hintEn: String.raw`Check the exact convention for $\mathbb{N}$ on Notes p. 6, test trichotomy in Definition 3 when $x = y$, and recall Example 11 (Notes p. 12) for open-ended sets.`,
      hintZh: String.raw`回看讲义第 6 页关于 $\mathbb{N}$ 的定义、用 $x = y$ 检验定义 3 的三分律，并对照例 11（讲义 p. 12）中不含端点的集合。`,
      answerShortEn: String.raw`1: False ($\mathbb{N} := \{1,2,3,\dots\}$ excludes $0$); 2: False ($\le$ fails trichotomy when $x = y$); 3: False (e.g. $E = \{x \in \mathbb{Q} : x < 1\}$ has $\sup E = 1 \notin E$).`,
      answerShortZh: String.raw`1：假（$\mathbb{N} := \{1,2,3,\dots\}$ 不含 $0$）；2：假（$x = y$ 时 $\le$ 违背三分律）；3：假（如 $E = \{x \in \mathbb{Q} : x < 1\}$ 满足 $\sup E = 1 \notin E$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> All three statements are <strong>False</strong> — each tests a foundational convention or counterexample explicitly emphasized in Sections 1.1, 1.2, and 1.4.</p>
      <ol>
        <li><strong>Statement 1 — False:</strong> J1SAS explicitly defines $\mathbb{N} := \{1, 2, 3, \dots\}$ (Notes p. 6), excluding $0$. Whenever $0$ is included, the notes write $\mathbb{N} \cup \{0\}$.</li>
        <li><strong>Statement 2 — False (Example 3, Notes p. 6):</strong> Definition 3 requires that for any $x, y \in \mathbb{Q}$, <em>exactly one</em> of $x \prec y$, $x = y$, or $y \prec x$ holds. For $\le$, taking $y = x$ makes all three of $x \le y$, $x = y$, and $y \le x$ hold simultaneously, violating trichotomy.</li>
        <li><strong>Statement 3 — False (Example 11, Notes p. 12):</strong> Take $E = \{x \in \mathbb{Q} : x < 1\}$ (or the open interval $(0, 1)$). Then $\sup E = 1$, yet $1 \notin E$. (A supremum belongs to $E$ if and only if $E$ has a <em>maximum</em> element.)</li>
      </ol>
      <p><strong>Method Summary:</strong> Memorize $\mathbb{N} = \{1, 2, 3, \dots\}$, remember Definition 3 is a <em>strict</em> total order, and never confuse supremum ($\sup E$) with maximum ($\max E$).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 三个命题全部为<strong>假（False）</strong>，分别对应 1.1、1.2 与 1.4 节最容易混淆的三条基本约定与经典反例。</p>
      <ol>
        <li><strong>命题 1 —— 假（False）：</strong> J1SAS 讲义第 6 页明确定义 $\mathbb{N} := \{1, 2, 3, \dots\}$，不含 $0$；需含 $0$ 时写 $\mathbb{N} \cup \{0\}$。</li>
        <li><strong>命题 2 —— 假（False，例 3，讲义 p. 6）：</strong> 定义 3 要求对任意 $x, y \in \mathbb{Q}$，三者中<em>恰有一个</em>成立；对 $\le$ 取 $y = x$ 时，$x \le y$、$x = y$、$y \le x$ 同时成立，违背三分律。</li>
        <li><strong>命题 3 —— 假（False，例 11，讲义 p. 12）：</strong> 取 $E = \{x \in \mathbb{Q} : x < 1\}$（或开区间 $(0, 1)$），则 $\sup E = 1$ 但 $1 \notin E$（只有当集合存在最大值 $\max E$ 时，上确界才属于该集合）。</li>
      </ol>
      <p><strong>方法总结：</strong> 牢记 $\mathbb{N}$ 不含 $0$、定义 3 是严格全序、以及“上确界 $\neq$ 最大值”三条底线。</p>`
    },
    {
      id: "sas-ch1-q2",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Lecture Notes Examples 1–5 · Strict Total Order Classification (p. 6)",
      sourceTagZh: "讲义例 1–5 对应题 · 严格全序关系识别（p. 6）",
      questionEn: String.raw`<p>Which of the following pairs $(S, \prec)$ satisfies <strong>both</strong> axioms (trichotomy and transitivity) of a strict total order in Definition 3 (Notes p. 6)?</p>
      <ul>
        <li><strong>(A)</strong> $S = \mathbb{Q}$ with the relation $\le$.</li>
        <li><strong>(B)</strong> $S = \mathbb{Q}$ with the relation $\neq$.</li>
        <li><strong>(C)</strong> $S = \mathcal{P}(\mathbb{Q})$ (the power set of $\mathbb{Q}$) with proper subset inclusion $\subset$.</li>
        <li><strong>(D)</strong> $S = \mathbb{Q}$ with the relation $>$ ("strictly greater than").</li>
      </ul>`,
      questionZh: String.raw`<p>以下哪一组 $(S, \prec)$ 同时满足定义 3（讲义 p. 6）中严格全序的两条公理（三分律与传递性）？</p>
      <ul>
        <li><strong>(A)</strong> $S = \mathbb{Q}$，关系为 $\le$。</li>
        <li><strong>(B)</strong> $S = \mathbb{Q}$，关系为 $\neq$。</li>
        <li><strong>(C)</strong> $S = \mathcal{P}(\mathbb{Q})$（$\mathbb{Q}$ 的幂集），关系为真包含 $\subset$。</li>
        <li><strong>(D)</strong> $S = \mathbb{Q}$，关系为 $>$（“严格大于”）。</li>
      </ul>`,
      hintEn: String.raw`Test each candidate against both trichotomy (exactly one of $x \prec y$, $x = y$, $y \prec x$) and transitivity ($x \prec y, y \prec z \Rightarrow x \prec z$).`,
      hintZh: String.raw`逐项检验三分律（$x \prec y$、$x = y$、$y \prec x$ 恰居其一）与传递性（$x \prec y$ 且 $y \prec z \Rightarrow x \prec z$）。`,
      answerShortEn: String.raw`(D) $(\mathbb{Q}, >)$ (Example 1, Notes p. 6).`,
      answerShortZh: String.raw`(D) $(\mathbb{Q}, >)$（讲义例 1，p. 6）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> An order $\prec$ in Definition 3 is an abstract strict total order — it does not have to mean "less than", so $>$ on $\mathbb{Q}$ passes both axioms while (A), (B), and (C) each fail one axiom.</p>
      <ul>
        <li><strong>(A) Fails trichotomy (Ex. 3):</strong> For $x = y = 1$, $1 \le 1$, $1 = 1$, and $1 \le 1$ all hold simultaneously.</li>
        <li><strong>(B) Fails transitivity (Ex. 4):</strong> $1 \neq 0$ and $0 \neq 1$, yet $1 = 1$.</li>
        <li><strong>(C) Fails trichotomy (Ex. 5):</strong> $A = \{1, 2\}$ and $B = \{2, 3\}$ are incomparable: none of $A \subset B$, $A = B$, or $B \subset A$ holds.</li>
        <li><strong>(D) Correct (Ex. 1):</strong> For any $x, y \in \mathbb{Q}$, exactly one of $x > y$, $x = y$, or $y > x$ holds; and $x > y, y > z \implies x > z$.</li>
      </ul>
      <p><strong>Method Summary:</strong> When testing Definition 3, check equal pairs ($x=y$) for reflexivity failure, cycling triples ($1,0,1$) for transitivity failure, and disjoint/overlapping sets for incomparability.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 定义 3 中的序 $\prec$ 是抽象的严格全序，未必代表“小于”；$>$ 完整满足三分律与传递性，而 (A)(B)(C) 恰好是讲义例 3–5 的三大反例。</p>
      <ul>
        <li><strong>(A) 违背三分律（例 3）：</strong> 取 $x = y = 1$ 时三个断言同时成立。</li>
        <li><strong>(B) 违背传递性（例 4）：</strong> $1 \neq 0$ 且 $0 \neq 1$，但 $1 \neq 1$ 不成立。</li>
        <li><strong>(C) 违背三分律（例 5）：</strong> $A = \{1, 2\}$ 与 $B = \{2, 3\}$ 既不相等也互不包含。</li>
        <li><strong>(D) 正确（例 1）：</strong> 对任意 $x, y \in \mathbb{Q}$，$x > y$、$x = y$、$y > x$ 恰有一个成立，且 $x > y,\ y > z \Rightarrow x > z$。</li>
      </ul>
      <p><strong>方法总结：</strong> 排查定义 3 反例的三板斧：取 $x = y$ 查自反、取 $x = z \neq y$ 查传递、取交叉集合查不可比。</p>`
    },
    {
      id: "sas-ch1-q3",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Adapted exercise · Sec. 1.2 & 1.4 Computing sup and inf in R",
      sourceTagZh: "改编例题 · 1.2 与 1.4 节具体数集的上下确界计算与归属判定",
      questionEn: String.raw`<p>Find $\sup$ and $\inf$ in $\mathbb{R}$ for each of the following sets, and explicitly state whether each supremum/infimum belongs to the set:</p>
      <ol>
        <li>$A = \left\{1 - \dfrac{1}{n} : n \in \mathbb{N}\right\}$,</li>
        <li>$B = \left\{(-1)^n + \dfrac{1}{n} : n \in \mathbb{N}\right\}$,</li>
        <li>$C = \{x \in \mathbb{Q} : x^2 < 3\}$.</li>
      </ol>`,
      questionZh: String.raw`<p>求以下三个集合在 $\mathbb{R}$ 中的上确界 $\sup$ 与下确界 $\inf$，并明确指出它们是否属于原集合：</p>
      <ol>
        <li>$A = \left\{1 - \dfrac{1}{n} : n \in \mathbb{N}\right\}$，</li>
        <li>$B = \left\{(-1)^n + \dfrac{1}{n} : n \in \mathbb{N}\right\}$，</li>
        <li>$C = \{x \in \mathbb{Q} : x^2 < 3\}$。</li>
      </ol>`,
      hintEn: String.raw`List the first 5–6 terms of $A$ and $B$ (remembering $\mathbb{N} = \{1, 2, 3, \dots\}$ and separating even vs. odd $n$ for $B$!). For $C$, rewrite $x^2 < 3$ as a two-sided inequality involving $\sqrt{3}$ and use denseness of $\mathbb{Q}$.`,
      hintZh: String.raw`先列出 $A, B$ 的前几项（注意 $\mathbb{N}$ 从 $1$ 开始，$B$ 务必拆开奇数项与偶数项分别观察！）；对 $C$ 将 $x^2 < 3$ 改写为含 $\sqrt{3}$ 的双侧不等式并结合有理数稠密性。`,
      answerShortEn: String.raw`(1) $\inf A = 0 \in A$, $\sup A = 1 \notin A$; (2) $\inf B = -1 \notin B$, $\sup B = \frac{3}{2} \in B$; (3) $\inf C = -\sqrt{3} \notin C$, $\sup C = \sqrt{3} \notin C$.`,
      answerShortZh: String.raw`(1) $\inf A = 0 \in A$，$\sup A = 1 \notin A$；(2) $\inf B = -1 \notin B$，$\sup B = \frac{3}{2} \in B$；(3) $\inf C = -\sqrt{3} \notin C$，$\sup C = \sqrt{3} \notin C$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Separate monotonic trends (and odd/even branches for alternating terms), verify bounds directly, and use the Archimedean property (Theorem 6) or denseness of $\mathbb{Q}$ (Theorem 7) to prove tightness.</p>
      <ol>
        <li><strong>Set $A = \{1 - \frac{1}{n} : n \in \mathbb{N}\} = \{0, \frac{1}{2}, \frac{2}{3}, \frac{3}{4}, \dots\}$:</strong>
          <ul>
            <li><em>Infimum:</em> For all $n \ge 1$, $\frac{1}{n} \le 1 \implies 1 - \frac{1}{n} \ge 0$, and $n = 1$ attains $0$. Hence $\inf A = 0 \in A$.</li>
            <li><em>Supremum:</em> For all $n \ge 1$, $1 - \frac{1}{n} < 1$, so $1$ is an upper bound (and $1 \notin A$). For any $\gamma < 1$, $1 - \gamma > 0$, so Theorem 6 gives $n \in \mathbb{N}$ with $n > \frac{1}{1-\gamma} \implies 1 - \frac{1}{n} > \gamma$, ruling out $\gamma$ as an upper bound. Hence $\sup A = 1 \notin A$.</li>
          </ul>
        </li>
        <li><strong>Set $B = \{(-1)^n + \frac{1}{n} : n \in \mathbb{N}\} = \{0, \frac{3}{2}, -\frac{2}{3}, \frac{5}{4}, -\frac{4}{5}, \dots\}$:</strong>
          <ul>
            <li><em>Even $n = 2k$ ($k \ge 1$):</em> Terms are $1 + \frac{1}{2k} \le 1 + \frac{1}{2} = \frac{3}{2}$ (attained at $n = 2$).</li>
            <li><em>Odd $n = 2k - 1$ ($k \ge 1$):</em> Terms are $-1 + \frac{1}{2k-1} \in (-1, 0]$.</li>
            <li><em>Combining both branches:</em> Every element lies in $(-1, \frac{3}{2}]$, with $\frac{3}{2}$ attained at $n = 2$, so $\sup B = \frac{3}{2} \in B$. On the other hand, $-1$ is a lower bound (never attained since $\frac{1}{2k-1} > 0$). For any $\gamma > -1$, Theorem 6 gives $k \in \mathbb{N}$ with $2k - 1 > \frac{1}{\gamma + 1} \implies -1 + \frac{1}{2k-1} < \gamma$, so $\gamma$ is not a lower bound. Hence $\inf B = -1 \notin B$.</li>
          </ul>
        </li>
        <li><strong>Set $C = \{x \in \mathbb{Q} : x^2 < 3\} = \{x \in \mathbb{Q} : -\sqrt{3} < x < \sqrt{3}\}$:</strong>
          <ul>
            <li>For every $x \in C$, $|x|^2 = x^2 < 3$, so $|x| < \sqrt{3}$ by Lemma 2 (applied when $|x| > 0$; trivial when $x = 0$), which gives $-\sqrt{3} < x < \sqrt{3}$. Thus $-\sqrt{3}$ is a lower bound and $\sqrt{3}$ is an upper bound of $C$. For any $\gamma < \sqrt{3}$, Theorem 7 yields $p \in \mathbb{Q}$ with $\max\{-\sqrt{3}, \gamma\} < p < \sqrt{3}$, so $p \in C$ and $p > \gamma$; thus $\sup C = \sqrt{3}$. Symmetrically, $\inf C = -\sqrt{3}$. Since $\sqrt{3} \notin \mathbb{Q}$ (proved in <code>sas-ch1-q8</code>), neither $-\sqrt{3}$ nor $\sqrt{3}$ belongs to $C$.</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> When a set contains $(-1)^n$, ALWAYS split odd and even indices before judging $\sup$ and $\inf$ — a common mistake on $B$ is claiming $\sup B = 1$ (confusing $\sup$ with $\limsup$).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 含 $(-1)^n$ 的集合务必拆开奇偶项分别看最值；判断最紧界时，序列型集合用阿基米德性质（定理 6），不等式有理数集用稠密性（定理 7）。</p>
      <ol>
        <li><strong>集合 $A = \{1 - \frac{1}{n} : n \in \mathbb{N}\} = \{0, \frac{1}{2}, \frac{2}{3}, \frac{3}{4}, \dots\}$：</strong>
          <ul>
            <li>对一切 $n \ge 1$ 有 $0 \le 1 - \frac{1}{n} < 1$，且 $n = 1$ 处取到 $0$，故 $\inf A = 0 \in A$。</li>
            <li>$1$ 是上界且 $1 \notin A$；对任意 $\gamma < 1$，由定理 6 取 $n > \frac{1}{1-\gamma}$ 即有 $1 - \frac{1}{n} > \gamma$，故 $\gamma$ 不是上界，从而 $\sup A = 1 \notin A$。</li>
          </ul>
        </li>
        <li><strong>集合 $B = \{(-1)^n + \frac{1}{n} : n \in \mathbb{N}\} = \{0, \frac{3}{2}, -\frac{2}{3}, \frac{5}{4}, -\frac{4}{5}, \dots\}$：</strong>
          <ul>
            <li><em>偶数项 $n = 2k$：</em> $1 + \frac{1}{2k}$ 单调递减，在 $n = 2$ 处取到最大值 $\frac{3}{2}$。</li>
            <li><em>奇数项 $n = 2k - 1$：</em> $-1 + \frac{1}{2k-1}$ 严格大于 $-1$ 且单调趋近于 $-1$。</li>
            <li>合并得所有元素均在 $(-1, \frac{3}{2}]$ 内：$\sup B = \frac{3}{2} \in B$；对任意 $\gamma > -1$，由定理 6 取 $2k - 1 > \frac{1}{\gamma + 1}$ 即得 $-1 + \frac{1}{2k-1} < \gamma$，故 $\inf B = -1 \notin B$。</li>
          </ul>
        </li>
        <li><strong>集合 $C = \{x \in \mathbb{Q} : x^2 < 3\} = \{x \in \mathbb{Q} : -\sqrt{3} < x < \sqrt{3}\}$：</strong>
          <ul>
            <li>对任意 $x \in C$，有 $|x|^2 = x^2 < 3$；当 $|x| > 0$ 时由引理 2 得 $|x| < \sqrt{3}$（$x = 0$ 时平凡成立），故 $-\sqrt{3} < x < \sqrt{3}$，即 $\pm\sqrt{3}$ 分别为 $C$ 的上、下界。对任意 $\gamma < \sqrt{3}$，由定理 7 存在 $p \in \mathbb{Q}$ 满足 $\max\{-\sqrt{3}, \gamma\} < p < \sqrt{3}$，则 $p \in C$ 且 $p > \gamma$，故 $\sup C = \sqrt{3}$；对称得 $\inf C = -\sqrt{3}$。因 $\sqrt{3} \notin \mathbb{Q}$（见 <code>sas-ch1-q8</code>），两者皆不属于 $C$。</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 警惕把集合 $B$ 的 $\sup B = \frac{3}{2}$ 误答成极限点 $1$——上确界看的是<strong>全体元素</strong>（含前几项峰值），而不只是尾部趋势！</p>`
    },
    {
      id: "sas-ch1-q4",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Lecture Notes Example 10 · Two-Element Finite Field Arithmetic (p. 10)",
      sourceTagZh: "讲义例 10 延伸 · 二元有限域运算与不可赋序分析（p. 10）",
      questionEn: String.raw`<p>Consider the two-element field $F = \{a, b\}$ from Example 10 (Notes p. 10), where addition and multiplication are defined by:</p>
      $$a + a = a,\quad a + b = b + a = b,\quad b + b = a; \qquad a \cdot a = a \cdot b = b \cdot a = a,\quad b \cdot b = b.$$
      <ol>
        <li>Identify the additive identity $0$, multiplicative identity $1$, additive inverse $-b$, and multiplicative inverse $b^{-1}$.</li>
        <li>Solve the equation $b \cdot x + b = a$ for $x \in F$.</li>
        <li>Prove using Theorem 5(d) that $F$ cannot be turned into an ordered field.</li>
      </ol>`,
      questionZh: String.raw`<p>考察讲义例 10（p. 10）中的二元域 $F = \{a, b\}$，其加法与乘法定义为：</p>
      $$a + a = a,\quad a + b = b + a = b,\quad b + b = a; \qquad a \cdot a = a \cdot b = b \cdot a = a,\quad b \cdot b = b.$$
      <ol>
        <li>指出该域中的加法单位元 $0$、乘法单位元 $1$、加法逆元 $-b$ 与乘法逆元 $b^{-1}$；</li>
        <li>在 $F$ 中解方程 $b \cdot x + b = a$；</li>
        <li>利用定理 5(d) 证明 $F$ 不可能成为有序域。</li>
      </ol>`,
      hintEn: String.raw`Match the tables directly against Definition 10 (which element leaves every element unchanged under $+$? under $\cdot$?). For part 3, apply $1 \succ 0$ from Theorem 5(d) and add $1$ to both sides.`,
      hintZh: String.raw`对照定义 10 查看哪个元素在加法/乘法下保持任意元素不变；第 3 问从定理 5(d) 的 $1 \succ 0$ 出发，两边同加 $1$。`,
      answerShortEn: String.raw`(1) $0 = a$, $1 = b$, $-b = b$, $b^{-1} = b$; (2) $x = b$; (3) If ordered, $b = 1 \succ 0 \implies a = b + b \succ 0 = a$, contradicting trichotomy.`,
      answerShortZh: String.raw`(1) $0 = a$，$1 = b$，$-b = b$，$b^{-1} = b$；(2) $x = b$；(3) 若可赋序，由定理 5(d) 有 $b = 1 \succ 0 \Rightarrow a = b + b \succ a$，违背三分律。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Identify $a \leftrightarrow 0$ and $b \leftrightarrow 1$ (arithmetic modulo $2$), then apply Definition 10 directly; in any ordered field, $1 + 1$ must be strictly positive, whereas here $1 + 1 = 0$.</p>
      <ol>
        <li><strong>Identities &amp; inverses:</strong>
          <ul>
            <li>Since $a + a = a$ and $a + b = b$, the unique additive identity is <strong>$0 = a$</strong>.</li>
            <li>Since $b \cdot a = a$, $b \cdot b = b$, and $b \neq a$, the unique multiplicative identity is <strong>$1 = b$</strong>.</li>
            <li>Since $b + b = a = 0$, Theorem 2(c) gives <strong>$-b = b$</strong>.</li>
            <li>Since $b \cdot b = b = 1$, Theorem 3(c) gives <strong>$b^{-1} = b$</strong>.</li>
          </ul>
        </li>
        <li><strong>Solving $b \cdot x + b = a$:</strong> Add $-b = b$ to both sides: $b \cdot x = a + b = b$. Since $b = 1$, $x = b$. (Direct check: $b \cdot b + b = b + b = a$, whereas $x = a$ gives $b \cdot a + b = a + b = b \neq a$.)</li>
        <li><strong>Why $F$ cannot be ordered:</strong> Suppose for contradiction there exists an order $\prec$ making $(F, +, \cdot, \prec)$ an ordered field. By Theorem 5(d), $1 \succ 0$, i.e., $b \succ a$. Adding $b$ to both sides via Definition 11(1) gives $b + b \succ a + b = b$. By transitivity ($b + b \succ b$ and $b \succ a$), we get $b + b \succ a$. However, $b + b = a$, giving $a \succ a$, which contradicts trichotomy (Definition 3). $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Every ordered field must have characteristic $0$ (infinite size, since $0 \prec 1 \prec 1+1 \prec 1+1+1 \prec \cdots$ generates infinitely many distinct elements), so no finite field can ever be ordered.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 该二元域实质上是模 $2$ 算术（$a \leftrightarrow 0,\ b \leftrightarrow 1$）；任何有序域必有 $1 + 1 \succ 0$，而此处 $1 + 1 = 0$，直接撞碎三分律。</p>
      <ol>
        <li><strong>单位元与逆元：</strong>
          <ul>
            <li>由 $a + a = a,\ a + b = b$ 得唯一加法单位元 <strong>$0 = a$</strong>；</li>
            <li>由 $b \cdot a = a,\ b \cdot b = b$ 且 $b \neq a$ 得唯一乘法单位元 <strong>$1 = b$</strong>；</li>
            <li>由 $b + b = a = 0$ 及定理 2(c) 得 <strong>$-b = b$</strong>；</li>
            <li>由 $b \cdot b = b = 1$ 及定理 3(c) 得 <strong>$b^{-1} = b$</strong>。</li>
          </ul>
        </li>
        <li><strong>解方程 $b \cdot x + b = a$：</strong> 两边同加 $-b = b$ 得 $b \cdot x = a + b = b$；因 $b = 1$，故唯一解为 $x = b$（验算：$b \cdot b + b = b + b = a$）。</li>
        <li><strong>证明 $F$ 不能成为有序域：</strong> 反设存在序 $\prec$ 使 $F$ 为有序域。由定理 5(d) 有 $1 \succ 0$ 即 $b \succ a$；由有序域加法保序公理两边同加 $b$ 得 $b + b \succ a + b = b$，再由传递性得 $b + b \succ a$。但 $b + b = a$，于是 $a \succ a$，与定义 3 三分律矛盾！ $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 任何有序域中 $0 \prec 1 \prec 1+1 \prec 1+1+1 \prec \cdots$ 都会生成无穷多个互异元素，因此任何有限域都无法赋序。</p>`
    },
    {
      id: "sas-ch1-q5",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Lecture Notes Example 14 (Infimum of Cube-Root Set, p. 14)",
      sourceTagZh: "改编例题 · 讲义例 14 同型证明（立方根集合的下确界，p. 14）",
      questionEn: String.raw`<p>Let $A = \{x \in \mathbb{R} : x > 0,\ x^3 > 7\}$. Prove directly from the Completeness Axiom, Definition 9, Lemma 2, and Theorem 7 (Denseness of $\mathbb{Q}$ in $\mathbb{R}$) that:</p>
      <ol>
        <li>$A$ is nonempty and bounded below, so $\inf A \in \mathbb{R}$ exists; and</li>
        <li>$\inf A = \sqrt[3]{7}$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $A = \{x \in \mathbb{R} : x > 0,\ x^3 > 7\}$。请直接基于完备性公理、定义 9、引理 2 与定理 7（有理数稠密性）证明：</p>
      <ol>
        <li>$A$ 非空且有下界，从而 $\inf A \in \mathbb{R}$ 存在；</li>
        <li>$\inf A = \sqrt[3]{7}$。</li>
      </ol>`,
      hintEn: String.raw`Follow Example 14 (Notes p. 14) step by step: exhibit an explicit integer in $A$, prove $\sqrt[3]{7}$ is a lower bound via Lemma 2 ($n = 3$), and rule out $\sqrt[3]{7} < \inf A$ by placing a rational number $a$ strictly between them.`,
      hintZh: String.raw`完全对照讲义例 14（p. 14）的三步骨架：找一个属于 $A$ 的具体整数；用引理 2（$n=3$）证 $\sqrt[3]{7}$ 是下界；反设 $\sqrt[3]{7} < \inf A$，用定理 7 在两者间塞入一个有理数 $a$ 制造矛盾。`,
      answerShortEn: String.raw`$2 \in A$ ($2^3 = 8 > 7$), bounded below by $0$ (so $\inf A \in \mathbb{R}$ exists by Theorem 1); $\inf A = \sqrt[3]{7}$.`,
      answerShortZh: String.raw`$2 \in A$（$2^3 = 8 > 7$），以 $0$ 为下界（由定理 1 知 $\inf A \in \mathbb{R}$ 存在）；$\inf A = \sqrt[3]{7}$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> First establish existence of $\inf A$ via Theorem 1 (nonempty + bounded below), then execute the two-part definition proof for $\inf A = \sqrt[3]{7}$ using Lemma 2 and Theorem 7.</p>
      <ol>
        <li><strong>Existence of $\inf A \in \mathbb{R}$:</strong>
          <ul>
            <li><em>Nonempty:</em> Since $2 \in \mathbb{R}$, $2 > 0$, and $2^3 = 8 > 7$, we have $2 \in A$, so $A \neq \emptyset$.</li>
            <li><em>Bounded below:</em> Every $x \in A$ satisfies $x > 0$, so $0$ is a lower bound of $A$.</li>
            <li>Since $\mathbb{R}$ has the least upper bound property (Definition 12), Theorem 1 (Greatest lower bound property) guarantees that $\inf A \in \mathbb{R}$ exists.</li>
          </ul>
        </li>
        <li><strong>$\sqrt[3]{7}$ is a lower bound of $A$:</strong> By Theorem 8, $\sqrt[3]{7} = 7^{1/3} > 0$ exists uniquely in $\mathbb{R}$. For every $x \in A$, we have $x > 0$ and $7 < x^3$; by Lemma 2 (with $n = 3$, $c = 7$, $b = x^3$), $\sqrt[3]{7} = 7^{1/3} < (x^3)^{1/3} = x$. Hence $\sqrt[3]{7}$ is a lower bound of $A$, which already implies $\sqrt[3]{7} \le \inf A$.</li>
        <li><strong>$\sqrt[3]{7}$ is the greatest lower bound ($\inf A = \sqrt[3]{7}$):</strong> Suppose for contradiction that $\sqrt[3]{7} < \inf A$. By Theorem 7 (Denseness of $\mathbb{Q}$ in $\mathbb{R}$), there exists $a \in \mathbb{Q} \subset \mathbb{R}$ such that
        $$\sqrt[3]{7} < a < \inf A.$$
        Because $a > \sqrt[3]{7} > 0$, applying the reverse direction of Lemma 2 ($n = 3$) gives $a^3 > (\sqrt[3]{7})^3 = 7$. Thus $a \in A$ while $a < \inf A$, contradicting that $\inf A$ is a lower bound of $A$. Therefore $\inf A = \sqrt[3]{7}$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> Notice how clean the contradiction step is: you do NOT need to construct $a$ by hand via algebra when proving $\inf$ in $\mathbb{R}$ — Theorem 7 immediately hands you $a \in (\sqrt[3]{7}, \inf A)$.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 先核验非空与有下界（用定理 1 保证 $\inf A$ 存在），再用引理 2 证 $\sqrt[3]{7}$ 是下界，最后用定理 7 在 $\sqrt[3]{7}$ 与 $\inf A$ 之间插值反证最紧性。</p>
      <ol>
        <li><strong>证明 $\inf A \in \mathbb{R}$ 存在：</strong>
          <ul>
            <li><em>非空：</em> $2 > 0$ 且 $2^3 = 8 > 7$，故 $2 \in A$，$A \neq \emptyset$；</li>
            <li><em>有下界：</em> 对任意 $x \in A$ 有 $x > 0$，故 $0$ 是 $A$ 的下界；</li>
            <li>由 $\mathbb{R}$ 的完备性公理及定理 1（下确界性质），$\inf A \in \mathbb{R}$ 存在。</li>
          </ul>
        </li>
        <li><strong>证明 $\sqrt[3]{7}$ 是 $A$ 的下界：</strong> 由定理 8 知正实数 $\sqrt[3]{7} = 7^{1/3}$ 唯一存在。对任意 $x \in A$，有 $x > 0$ 且 $7 < x^3$；由引理 2（$n = 3$）得 $\sqrt[3]{7} < (x^3)^{1/3} = x$，故 $\sqrt[3]{7}$ 是 $A$ 的下界，从而 $\sqrt[3]{7} \le \inf A$。</li>
        <li><strong>反证 $\inf A = \sqrt[3]{7}$：</strong> 反设 $\sqrt[3]{7} < \inf A$。由定理 7（$\mathbb{Q}$ 在 $\mathbb{R}$ 中的稠密性），存在有理数 $a \in \mathbb{Q} \subset \mathbb{R}$ 满足
        $$\sqrt[3]{7} < a < \inf A.$$
        因 $a > \sqrt[3]{7} > 0$，再由引理 2（$n = 3$）得 $a^3 > 7$，从而 $a \in A$。但这与 $a < \inf A$ 及 $\inf A$ 是 $A$ 的下界矛盾！故必有 $\inf A = \sqrt[3]{7}$。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 在 $\mathbb{R}$ 中证明此类下确界时，不必手算近似分数，直接调用定理 7 即可优雅截出落入集合 $A$ 的反例元素 $a$。</p>`
    },
    {
      id: "sas-ch1-q6",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Past Exam Prerequisite · Lec 1 Slide 12 & 2024–25 Q1(b) Reverse Triangle Inequality",
      sourceTagZh: "真题直通题 · 第 1 讲课件 12 与 2024–25 Q1(b) 反三角不等式",
      questionEn: String.raw`<p><strong>(Directly prepares Past Exam 2024–25 Q1(b), 3 marks)</strong></p>
      <ol>
        <li>Starting from the Triangle Inequality $|a + b| \le |a| + |b|$ (for all $a, b \in \mathbb{R}$), prove the <strong>Reverse Triangle Inequality</strong>:
        $$\big||x| - |y|\big| \le |x - y| \qquad (\forall x, y \in \mathbb{R}).$$</li>
        <li>Determine all pairs $(x, y) \in \mathbb{R}^2$ for which equality holds in $|x + y| = |x| + |y|$, and explain how Part 1 immediately yields $|a_n - a| < \varepsilon \implies \big||a_n| - |a|\big| < \varepsilon$.</li>
      </ol>`,
      questionZh: String.raw`<p><strong>（直通 2024–25 期末真题 Q1(b)，3 分）</strong></p>
      <ol>
        <li>从三角不等式 $|a + b| \le |a| + |b|$（$\forall a, b \in \mathbb{R}$）出发，严格证明<strong>反三角不等式（Reverse Triangle Inequality）</strong>：
        $$\big||x| - |y|\big| \le |x - y| \qquad (\forall x, y \in \mathbb{R}).$$</li>
        <li>求三角不等式 $|x + y| = |x| + |y|$ 取等号的全部实数对 $(x, y) \in \mathbb{R}^2$，并说明第 1 问如何一步推出 $|a_n - a| < \varepsilon \implies \big||a_n| - |a|\big| < \varepsilon$。</li>
      </ol>`,
      hintEn: String.raw`For Part 1, write $x = (x - y) + y$ and apply $|a + b| \le |a| + |b|$; then swap $x$ and $y$ to get the opposite sign bound. For Part 2, revisit the squaring proof on Lec 1 Slide 12/13: when is $xy = |xy|$?`,
      hintZh: String.raw`第 1 问拆写 $x = (x - y) + y$ 套三角不等式，再交换 $x, y$ 得另一侧不等式；第 2 问回到课件第 12 页的平方证明，考察何时有 $xy = |xy|$。`,
      answerShortEn: String.raw`(1) Follow $x=(x-y)+y$ and $y=(y-x)+x$ to get $-|x-y| \le |x|-|y| \le |x-y|$; (2) Equality holds iff $xy \ge 0$ (same sign or at least one is $0$); direct substitution gives $||a_n|-|a|| \le |a_n-a| < \varepsilon$.`,
      answerShortZh: String.raw`(1) 由 $x=(x-y)+y$ 与 $y=(y-x)+x$ 合并得 $-|x-y| \le |x|-|y| \le |x-y|$；(2) 取等充要条件为 $xy \ge 0$（同号或至少其一为 $0$）；代入即得 $||a_n|-|a|| \le |a_n-a| < \varepsilon$。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Split $x = (x - y) + y$ and symmetrically $y = (y - x) + x$ to bound $|x| - |y|$ from both above and below by $\pm|x - y|$; equality in $|x + y| = |x| + |y|$ occurs precisely when $xy = |xy|$, i.e., $xy \ge 0$.</p>
      <ol>
        <li><strong>Proof of $\big||x| - |y|\big| \le |x - y|$:</strong> Let $x, y \in \mathbb{R}$.
          <ul>
            <li>Writing $x = (x - y) + y$ and applying the Triangle Inequality gives $|x| = |(x - y) + y| \le |x - y| + |y|$, hence $|x| - |y| \le |x - y|$.</li>
            <li>Symmetrically, writing $y = (y - x) + x$ gives $|y| \le |y - x| + |x| = |x - y| + |x|$ (since $|y - x| = |-(x - y)| = |x - y|$), hence $|y| - |x| \le |x - y|$, i.e., $-|x - y| \le |x| - |y|$.</li>
            <li>Combining $-|x - y| \le |x| - |y| \le |x - y|$ yields $\big||x| - |y|\big| \le |x - y|$.</li>
          </ul>
        </li>
        <li><strong>Equality condition &amp; convergence application:</strong>
          <ul>
            <li><em>Equality in $|x + y| = |x| + |y|$:</em> Because both sides are non-negative, $|x + y| = |x| + |y| \iff (x + y)^2 = (|x| + |y|)^2 \iff x^2 + 2xy + y^2 = x^2 + 2|xy| + y^2 \iff xy = |xy| \iff xy \ge 0$ (i.e., $x$ and $y$ have the same sign, or at least one of them is $0$).</li>
            <li><em>Application to 2024–25 Q1(b):</em> Taking $x = a_n$ and $y = a$ in Part 1 gives $\big||a_n| - |a|\big| \le |a_n - a|$. Therefore, whenever $N$ is chosen so that $|a_n - a| < \varepsilon$ for all $n \ge N$, the exact same $N$ immediately guarantees $\big||a_n| - |a|\big| \le |a_n - a| < \varepsilon$, proving $a_n \to a \implies |a_n| \to |a|$. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Remember both directions of $|u| \le M \iff -M \le u \le M$: never omit the second symmetric inequality $|y| - |x| \le |x - y|$ in an exam proof of the reverse triangle inequality.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 分别把 $x = (x-y)+y$ 与 $y = (y-x)+x$ 代入三角不等式以封死上下两侧；平方展开显示 $|x+y| = |x|+|y|$ 取等当且仅当 $xy = |xy|$，即 $xy \ge 0$。</p>
      <ol>
        <li><strong>证明反三角不等式 $\big||x| - |y|\big| \le |x - y|$：</strong> 任取 $x, y \in \mathbb{R}$：
          <ul>
            <li>由 $x = (x - y) + y$ 及三角不等式得 $|x| \le |x - y| + |y|$，移项得 $|x| - |y| \le |x - y|$；</li>
            <li>交换 $x, y$，由 $y = (y - x) + x$ 得 $|y| \le |y - x| + |x| = |x - y| + |x|$，移项得 $-|x - y| \le |x| - |y|$；</li>
            <li>合并双向不等式 $-|x - y| \le |x| - |y| \le |x - y|$，即得 $\big||x| - |y|\big| \le |x - y|$。</li>
          </ul>
        </li>
        <li><strong>取等条件与 2024–25 Q1(b) 应用：</strong>
          <ul>
            <li><em>取等充要条件：</em> 两边非负，故 $|x + y| = |x| + |y| \iff (x + y)^2 = (|x| + |y|)^2 \iff xy = |xy| \iff xy \ge 0$（即 $x, y$ 同号或至少有一个为 $0$）。</li>
            <li><em>直连 2024–25 Q1(b)：</em> 令 $x = a_n,\ y = a$，得 $\big||a_n| - |a|\big| \le |a_n - a|$。于是对任意 $\varepsilon > 0$，若 $n \ge N$ 时有 $|a_n - a| < \varepsilon$，沿用同一个 $N$ 立即有 $\big||a_n| - |a|\big| < \varepsilon$，从而 $a_n \to a \Rightarrow |a_n| \to |a|$。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 证反三角不等式时切忌只证单侧 $|x| - |y| \le |x - y|$，必须写全对称另一侧才能套上外层绝对值。</p>`
    },
    {
      id: "sas-ch1-q7",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Constructive Denseness Witness & Rudin vs. Newton Updates (Ex. 8, Sem 1)",
      sourceTagZh: "改编例题 · 有理数稠密性显式构造与例 8 中 Rudin / 牛顿步长数值对比",
      questionEn: String.raw`<p>Perform the following exact rational calculations <strong>without a calculator</strong>:</p>
      <ol>
        <li>Using the constructive proof of Theorem 7 (Denseness of $\mathbb{Q}$ in $\mathbb{R}$) for $x = \sqrt{2}$ and $y = \sqrt{2} + 0.03$, find the smallest positive integer $N$ satisfying $N(y - x) > 1$, construct an explicit rational $p = \frac{m}{N}$ strictly between $x$ and $y$, and verify $\sqrt{2} < p < \sqrt{2} + 0.03$ using exact integer arithmetic.</li>
        <li>For $p = \frac{3}{2} \in F = \{r \in \mathbb{Q} : r > 0,\ r^2 > 2\}$ in Example 8 &amp; Seminar 1 Proof 2, compute both <strong>Rudin's update</strong> $q_R = p - \frac{p^2 - 2}{p + 2}$ and <strong>Newton's update</strong> $q_N = p - \frac{p^2 - 2}{2p}$ as reduced fractions, verify $2 < q_N^2 < q_R^2 < p^2$, and determine for which $p \in F$ Newton's step moves strictly closer to $\sqrt{2}$ than Rudin's step.</li>
      </ol>`,
      questionZh: String.raw`<p><strong>禁用计算器</strong>，完成以下精确有理数构造与比较：</p>
      <ol>
        <li>对 $x = \sqrt{2}$ 与 $y = \sqrt{2} + 0.03$ 应用定理 7（有理数稠密性）的构造步骤：求满足 $N(y - x) > 1$ 的最小正整数 $N$，构造严格落在 $(x, y)$ 内的具体分数 $p = \frac{m}{N}$，并用精确整数平方运算验证 $\sqrt{2} < p < \sqrt{2} + 0.03$；</li>
        <li>对例 8 与 Seminar 1 证明 2 中的 $p = \frac{3}{2} \in F = \{r \in \mathbb{Q} : r > 0,\ r^2 > 2\}$，以最简分数分别计算 <strong>Rudin 步长</strong> $q_R = p - \frac{p^2 - 2}{p + 2}$ 与<strong>牛顿步长</strong> $q_N = p - \frac{p^2 - 2}{2p}$，验证 $2 < q_N^2 < q_R^2 < p^2$，并讨论对哪些 $p \in F$ 牛顿步长比 Rudin 步长更接近 $\sqrt{2}$。</li>
      </ol>`,
      hintEn: String.raw`In (1), first find the smallest positive integer $N$ with $0.03N > 1$, then bracket $2N^2$ between two consecutive perfect squares to identify an integer $m$ strictly between $N\sqrt{2}$ and $N(\sqrt{2} + 0.03)$ without a calculator. In (2), substitute $p = 3/2$ into both formulas and compare the denominators $2p$ vs. $p + 2$ in the subtracted fractions.`,
      hintZh: String.raw`第 (1) 问先求出满足 $0.03N > 1$ 的最小正整数 $N$，再把 $2N^2$ 夹在两个相邻完全平方数之间以脱离计算器定位整数 $m$；第 (2) 问将 $p = 3/2$ 代入两式，并直接比较被减分式的分母 $2p$ 与 $p + 2$ 的大小。`,
      answerShortEn: String.raw`(1) $N = 34$, $m = 49$, $p = \frac{49}{34}$; (2) $q_R = \frac{10}{7}$ ($q_R^2 = \frac{100}{49}$), $q_N = \frac{17}{12}$ ($q_N^2 = \frac{289}{144}$); $q_N < q_R \iff \sqrt{2} < p < 2$ (equal at $p = 2$, reversed for $p > 2$).`,
      answerShortZh: String.raw`(1) $N = 34$，$m = 49$，$p = \frac{49}{34}$；(2) $q_R = \frac{10}{7}$（$q_R^2 = \frac{100}{49}$），$q_N = \frac{17}{12}$（$q_N^2 = \frac{289}{144}$）；当 $\sqrt{2} < p < 2$ 时 $q_N < q_R$（$p = 2$ 时相等，$p > 2$ 时 $q_R < q_N$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> In (1), turn irrational inequalities into exact integer square comparisons; in (2), comparing the two updates reduces cleanly to comparing $2p$ against $p + 2$.</p>
      <ol>
        <li><strong>Constructing $p = \frac{m}{N} \in (\sqrt{2}, \sqrt{2} + 0.03)$:</strong>
          <ul>
            <li>We need $N \cdot \frac{3}{100} > 1 \iff N > \frac{100}{3} = 33.\overline{3}$, so the smallest positive integer is <strong>$N = 34$</strong> (giving $N(y - x) = 1.02 > 1$).</li>
            <li>Locate $34\sqrt{2}$: since $(34\sqrt{2})^2 = 2 \times 34^2 = 2 \times 1156 = 2312$, and $48^2 = 2304 < 2312 < 2401 = 49^2$, Lemma 2 gives $48 < 34\sqrt{2} < 49$. Thus the least integer $m > 34\sqrt{2}$ is <strong>$m = 49$</strong>, giving <strong>$p = \frac{49}{34}$</strong>.</li>
            <li><em>Exact verification:</em> First, $49^2 = 2401 > 2312 = 2\cdot 34^2 \implies \frac{49}{34} > \sqrt{2}$. Second, $p - \frac{3}{100} = \frac{49}{34} - \frac{3}{100} = \frac{4900 - 102}{3400} = \frac{4798}{3400} = \frac{2399}{1700} > 0$, and
            $$2399^2 = (2400 - 1)^2 = 5{,}760{,}000 - 4{,}800 + 1 = 5{,}755{,}201 < 5{,}780{,}000 = 2 \times 1700^2,$$
            so $\left(\frac{49}{34} - 0.03\right)^2 < 2 \implies \frac{49}{34} < \sqrt{2} + 0.03$.</li>
          </ul>
        </li>
        <li><strong>Rudin vs. Newton at $p = \frac{3}{2}$ ($p^2 = \frac{9}{4}$, $p^2 - 2 = \frac{1}{4}$):</strong>
          <ul>
            <li><em>Rudin's update:</em> $q_R = \frac{3}{2} - \frac{1/4}{3/2 + 2} = \frac{3}{2} - \frac{1}{14} = \frac{20}{14} = \mathbf{\frac{10}{7}}$ (matches $\frac{2(p+1)}{p+2} = \frac{5}{7/2} = \frac{10}{7}$), with $q_R^2 = \frac{100}{49} = 2 + \frac{2}{49} > 2$.</li>
            <li><em>Newton's update:</em> $q_N = \frac{3}{2} - \frac{1/4}{3} = \frac{3}{2} - \frac{1}{12} = \mathbf{\frac{17}{12}}$ (matches $\frac{p^2+2}{2p} = \frac{17/4}{3} = \frac{17}{12}$), with $q_N^2 = \frac{289}{144} = 2 + \frac{1}{144} > 2$.</li>
            <li><em>Comparison:</em> Since $\frac{1}{144} < \frac{2}{49} < \frac{1}{4}$, we have $2 < \frac{289}{144} < \frac{100}{49} < \frac{9}{4}$, i.e., $2 < q_N^2 < q_R^2 < p^2$.</li>
            <li><em>General comparison for $p \in F$ ($p > \sqrt{2}$):</em> Since $p^2 - 2 > 0$, we have $q_N < q_R \iff \frac{p^2 - 2}{2p} > \frac{p^2 - 2}{p + 2} \iff 2p < p + 2 \iff \mathbf{p < 2}$. Thus Newton's step beats Rudin's whenever $\sqrt{2} < p < 2$; at $p = 2$ both equal $\frac{3}{2}$; and for $p > 2$, Rudin's step actually drops faster ($q_R < q_N$).</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Both updates always stay strictly inside $(\sqrt{2}, p) \cap \mathbb{Q}$, and close to $\sqrt{2}$ ($p < 2$) Newton's step converges dramatically faster because its error squares ($q_N^2 - 2 = \left(\frac{p^2-2}{2p}\right)^2$).</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (1) 问把无理不等式全转化为整数平方比较即可脱离计算器完成严密验证；第 (2) 问比较两种步长的本质是对比分母 $2p$ 与 $p + 2$。</p>
      <ol>
        <li><strong>构造落在 $(\sqrt{2}, \sqrt{2} + 0.03)$ 内的有理数：</strong>
          <ul>
            <li>由 $N \cdot \frac{3}{100} > 1 \iff N > \frac{100}{3}$ 得最小正整数 <strong>$N = 34$</strong>（此时 $34 \times 0.03 = 1.02 > 1$）。</li>
            <li>定位 $34\sqrt{2}$：$(34\sqrt{2})^2 = 2 \times 1156 = 2312$，而 $48^2 = 2304 < 2312 < 2401 = 49^2$，由引理 2 知 $48 < 34\sqrt{2} < 49$，故最小整数 $m > 34\sqrt{2}$ 为 <strong>$m = 49$</strong>，得 <strong>$p = \frac{49}{34}$</strong>。</li>
            <li><em>精确整数验算：</em> 由 $49^2 = 2401 > 2312$ 得 $\frac{49}{34} > \sqrt{2}$；又 $\frac{49}{34} - \frac{3}{100} = \frac{4798}{3400} = \frac{2399}{1700} > 0$，且
            $$2399^2 = (2400 - 1)^2 = 5{,}755{,}201 < 5{,}780{,}000 = 2 \times 1700^2,$$
            故 $\left(\frac{49}{34} - 0.03\right)^2 < 2$，即 $\frac{49}{34} < \sqrt{2} + 0.03$。</li>
          </ul>
        </li>
        <li><strong>$p = \frac{3}{2}$ 处 Rudin 步长与牛顿步长对比（$p^2 = \frac{9}{4},\ p^2 - 2 = \frac{1}{4}$）：</strong>
          <ul>
            <li><em>Rudin 步长：</em> $q_R = \frac{3}{2} - \frac{1/4}{7/2} = \frac{3}{2} - \frac{1}{14} = \mathbf{\frac{10}{7}}$，$q_R^2 = \frac{100}{49} = 2 + \frac{2}{49} > 2$。</li>
            <li><em>牛顿步长：</em> $q_N = \frac{3}{2} - \frac{1/4}{3} = \frac{3}{2} - \frac{1}{12} = \mathbf{\frac{17}{12}}$，$q_N^2 = \frac{289}{144} = 2 + \frac{1}{144} > 2$。</li>
            <li><em>大小比较：</em> 因 $\frac{1}{144} < \frac{2}{49} < \frac{1}{4}$，故 $2 < \frac{289}{144} < \frac{100}{49} < \frac{9}{4}$，即 $2 < q_N^2 < q_R^2 < p^2$。</li>
            <li><em>一般情形（$p \in F$）：</em> 因 $p^2 - 2 > 0$，有 $q_N < q_R \iff \frac{1}{2p} > \frac{1}{p + 2} \iff 2p < p + 2 \iff \mathbf{p < 2}$。即当 $\sqrt{2} < p < 2$ 时牛顿步长更靠近 $\sqrt{2}$；$p = 2$ 时两者同为 $\frac{3}{2}$；当 $p > 2$ 时反而是 Rudin 步长下降更快。</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 两种更新都严格留在 $(\sqrt{2}, p) \cap \mathbb{Q}$ 内；在 $\sqrt{2}$ 附近（$p < 2$），牛顿法呈现二次收敛（$q_N^2 - 2 = x^2$），逼近速度远胜线性步长。</p>`
    },
    {
      id: "sas-ch1-q8",
      type: "proof",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Seminar 1 Proof 1 Generalization (Irrationality of sqrt(3) vs. sqrt(4))",
      sourceTagZh: "改编例题 · Seminar 1 证明 1 推广（根号 3 无理性严谨证明与根号 4 失效点分析）",
      questionEn: String.raw`<ol>
        <li>Prove with full Seminar 1 rigor that $\sqrt{3} \notin \mathbb{Q}$ (explicitly prove the divisibility step $3 \mid p^2 \implies 3 \mid p$ without quoting the Fundamental Theorem of Arithmetic).</li>
        <li>Explain precisely which step breaks down if you attempt the exact same proof with $4$ in place of $3$ (trying to "prove" $\sqrt{4} \notin \mathbb{Q}$).</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>按照 Seminar 1 的严谨标准证明 $\sqrt{3} \notin \mathbb{Q}$（要求不引用算术基本定理，直接按余数分情形证明“$3 \mid p^2 \Rightarrow 3 \mid p$”）；</li>
        <li>若把证明中的 $3$ 换成 $4$ 试图“证明” $\sqrt{4} \notin \mathbb{Q}$，精确指出究竟是哪一步推导失效。</li>
      </ol>`,
      hintEn: String.raw`Write $\sqrt{3} = \frac{p}{q}$ in lowest terms ($\operatorname{hcf}(p, q) = 1$). To prove $3 \mid p^2 \Rightarrow 3 \mid p$, argue by contrapositive using the nonzero remainders modulo $3$. For Part 2, check whether the analogous divisibility implication for $4$ still holds for every integer $p$.`,
      hintZh: String.raw`开篇设最简分数 $\operatorname{hcf}(p, q) = 1$；用逆否命题检验模 $3$ 非零余数的平方即可证 $3 \mid p^2 \Rightarrow 3 \mid p$；第 2 问检验把 $3$ 换成 $4$ 后相应的整除推导对所有整数 $p$ 是否依然成立。`,
      answerShortEn: String.raw`(1) $\operatorname{hcf}(p,q)=1$, $p^2 = 3q^2 \Rightarrow 3\mid p \Rightarrow 3\mid q$, contradiction; (2) The step $4\mid p^2 \Rightarrow 4\mid p$ is FALSE (counterexample $p = 2$: $4\mid 4$ but $4 \nmid 2$).`,
      answerShortZh: String.raw`(1) 设 $\operatorname{hcf}(p,q)=1$，由 $p^2 = 3q^2$ 依次推出 $3\mid p$ 与 $3\mid q$ 得矛盾；(2) “$4\mid p^2 \Rightarrow 4\mid p$”不成立（反例 $p = 2$：$4\mid 2^2$ 但 $4\nmid 2$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> The proof works for $3$ because $3$ is prime so $3 \mid p^2 \implies 3 \mid p$ holds by checking residues mod $3$; it fails for $4$ because $4 \mid 2^2$ even though $4 \nmid 2$.</p>
      <ol>
        <li><strong>Rigorous proof of $\sqrt{3} \notin \mathbb{Q}$:</strong>
          <ul>
            <li><em>Preliminary claim ($3 \mid n^2 \implies 3 \mid n$ for $n \in \mathbb{Z}$):</em> Prove the contrapositive. If $3 \nmid n$, then either $n = 3k + 1$ or $n = 3k + 2$ ($k \in \mathbb{Z}$). Computing squares:
            $$(3k + 1)^2 = 3(3k^2 + 2k) + 1, \qquad (3k + 2)^2 = 3(3k^2 + 4k + 1) + 1.$$
            In both cases $n^2$ leaves remainder $1$ upon division by $3$, so $3 \nmid n^2$. Hence $3 \mid n^2 \implies 3 \mid n$.</li>
            <li><em>Contradiction proof:</em> Suppose for contradiction that $\sqrt{3} \in \mathbb{Q}$. Write $\sqrt{3} = \frac{p}{q}$ with $p, q \in \mathbb{Z}$, $q \neq 0$, and <strong>$\operatorname{hcf}(p, q) = 1$</strong>. Squaring gives $p^2 = 3q^2$, so $3 \mid p^2$, and by the claim above $3 \mid p$. Write $p = 3m$ ($m \in \mathbb{Z}$); then $9m^2 = 3q^2 \implies q^2 = 3m^2$, so $3 \mid q^2$ and hence $3 \mid q$. Thus $3$ is a common factor of both $p$ and $q$, contradicting $\operatorname{hcf}(p, q) = 1$. Therefore $\sqrt{3} \notin \mathbb{Q}$. $\square$</li>
          </ul>
        </li>
        <li><strong>Where the "$4$" analogue breaks down:</strong> When $p^2 = 4q^2$, we do have $4 \mid p^2$, but the implication <strong>"$4 \mid p^2 \implies 4 \mid p$" is FALSE</strong>! For example, $p = 2$ satisfies $4 \mid 2^2$ yet $4 \nmid 2$ (indeed $p = 2, q = 1$ with $\operatorname{hcf}(2,1) = 1$ actually solves $p^2 = 4q^2$). Thus we cannot write $p = 4m$, and the contradiction never occurs.</li>
      </ol>
      <p><strong>Method Summary:</strong> Checking a proof against a false analogue (like $\sqrt{4}$) is one of the best self-audit techniques from Seminar 1: if your proof does not visibly fail when $3$ is replaced by $4$, you have skipped justifying the divisibility lemma!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 证明能否走通完全取决于引理“$d \mid p^2 \Rightarrow d \mid p$”是否成立：$d = 3$ 为素数时用模 $3$ 余数可证其为真；$d = 4$ 时被 $p = 2$ 直接击穿。</p>
      <ol>
        <li><strong>$\sqrt{3} \notin \mathbb{Q}$ 的严谨证明：</strong>
          <ul>
            <li><em>预备引理（对 $n \in \mathbb{Z}$，若 $3 \mid n^2$ 则 $3 \mid n$）：</em> 证逆否命题。若 $3 \nmid n$，则 $n = 3k + 1$ 或 $n = 3k + 2$（$k \in \mathbb{Z}$），平方得
            $$(3k + 1)^2 = 3(3k^2 + 2k) + 1, \qquad (3k + 2)^2 = 3(3k^2 + 4k + 1) + 1,$$
            两种情形下 $n^2$ 除以 $3$ 均余 $1$，故 $3 \nmid n^2$。因此 $3 \mid n^2 \Rightarrow 3 \mid n$。</li>
            <li><em>反证主体：</em> 反设 $\sqrt{3} \in \mathbb{Q}$，写成最简分数 $\sqrt{3} = \frac{p}{q}$（$p, q \in \mathbb{Z},\ q \neq 0,\ \mathbf{\operatorname{hcf}(p, q) = 1}$）。平方得 $p^2 = 3q^2$，故 $3 \mid p^2$，由预备引理得 $3 \mid p$。记 $p = 3m$（$m \in \mathbb{Z}$），代入得 $9m^2 = 3q^2 \Rightarrow q^2 = 3m^2$，故 $3 \mid q^2$ 从而 $3 \mid q$。于是 $3$ 是 $p, q$ 的公因子，与 $\operatorname{hcf}(p, q) = 1$ 矛盾！故 $\sqrt{3} \notin \mathbb{Q}$。 $\square$</li>
          </ul>
        </li>
        <li><strong>换成 $4$ 时为何失效：</strong> 由 $p^2 = 4q^2$ 虽可得 $4 \mid p^2$，但<strong>“$4 \mid p^2 \Rightarrow 4 \mid p$”是假命题</strong>！反例 $p = 2$ 满足 $4 \mid 2^2$ 但 $4 \nmid 2$（恰好 $p = 2, q = 1$ 满足 $\operatorname{hcf}(2,1)=1$ 且 $2^2 = 4\cdot 1^2$）。因此无法设 $p = 4m$，矛盾链在此断裂。</li>
      </ol>
      <p><strong>方法总结：</strong> 把证明里的 $\sqrt{3}$ 换成 $\sqrt{4}$ 做“反例压力测试”，是检验自己是否漏证整除关键步的绝佳自查法。</p>`
    },
    {
      id: "sas-ch1-q9",
      type: "tf",
      difficulty: "medium",
      sourceTagEn: "Adapted exercise · Ordered-Field Inequalities (Thm. 5) & Supremum of Set Sum A + B",
      sourceTagZh: "改编例题 · 有序域不等式（定理 5）与集合和上确界 sup(A+B) 真假判定",
      questionEn: String.raw`<p>Determine whether each of the following three statements is <strong>True or False</strong> (prove if true; give a concrete counterexample if false):</p>
      <ol>
        <li>In every ordered field $(F, \prec)$, if $a \prec b$, then $a^2 \prec b^2$.</li>
        <li>In every ordered field $(F, \prec)$, if $0 \prec a \prec b$, then $0 \prec \frac{1}{b} \prec \frac{1}{a}$.</li>
        <li>For any nonempty bounded-above subsets $A, B \subseteq \mathbb{R}$, defining the Minkowski sum $A + B := \{a + b : a \in A,\ b \in B\}$, we have $\sup(A + B) = \sup A + \sup B$.</li>
      </ol>`,
      questionZh: String.raw`<p>判断以下三个命题的<strong>真假（True / False）</strong>（真则给出完整证明，假则举出具体反例）：</p>
      <ol>
        <li>在任意有序域 $(F, \prec)$ 中，若 $a \prec b$，则 $a^2 \prec b^2$。</li>
        <li>在任意有序域 $(F, \prec)$ 中，若 $0 \prec a \prec b$，则 $0 \prec \frac{1}{b} \prec \frac{1}{a}$。</li>
        <li>对任意非空有上界子集 $A, B \subseteq \mathbb{R}$，定义集合和 $A + B := \{a + b : a \in A,\ b \in B\}$，则必有 $\sup(A + B) = \sup A + \sup B$。</li>
      </ol>`,
      hintEn: String.raw`For (1), test two negative real numbers (Lec 1 Slide 2/13). For (2), check Theorem 5(e). For (3), show first that $\sup A + \sup B$ is an upper bound of $A + B$, and then show that for any upper bound $M$ of $A + B$, fixing $b \in B$ makes $M - b$ an upper bound of $A$!`,
      hintZh: String.raw`第 (1) 问试一对负数（第 1 讲课件 2/13）；第 (2) 问对照定理 5(e)；第 (3) 问先证 $\sup A + \sup B$ 是 $A + B$ 的上界，再对 $A + B$ 的任意上界 $M$ 固定 $b \in B$ 移项利用 $\sup A$！`,
      answerShortEn: String.raw`1: False ($-2 < -1$ but $4 > 1$); 2: True (Theorem 5(e)); 3: True ($\sup(A+B) = \sup A + \sup B$).`,
      answerShortZh: String.raw`1：假（$-2 < -1$ 但 $4 > 1$）；2：真（定理 5(e)）；3：真（$\sup(A+B) = \sup A + \sup B$）。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Statement 1 fails for negative numbers; Statement 2 is Theorem 5(e); Statement 3 is proved cleanly by showing $\sup(A + B) \le \sup A + \sup B$ and $\sup A + \sup B \le \sup(A + B)$ using a two-stage "freeze one variable" trick.</p>
      <ol>
        <li><strong>Statement 1 — False (Lec 1 Slide 2/13):</strong> In $(\mathbb{R}, <)$, take $a = -2$ and $b = -1$. Then $a < b$, yet $a^2 = 4 > 1 = b^2$.</li>
        <li><strong>Statement 2 — True (Theorem 5(e), Notes p. 11):</strong> Both $a, b \succ 0$ have positive reciprocals $\frac{1}{a}, \frac{1}{b} \succ 0$, so multiplying $a \prec b$ by $\frac{1}{a}\frac{1}{b} \succ 0$ via Theorem 5(b) yields $0 \prec \frac{1}{b} \prec \frac{1}{a}$.</li>
        <li><strong>Statement 3 — True:</strong> Since $A, B \subseteq \mathbb{R}$ are nonempty and bounded above, $\alpha := \sup A$ and $\beta := \sup B$ exist in $\mathbb{R}$, and $A + B$ is nonempty.
          <ul>
            <li><em>Upper bound ($\sup(A + B) \le \alpha + \beta$):</em> For every $a \in A$ and $b \in B$, we have $a \le \alpha$ and $b \le \beta$, so adding gives $a + b \le \alpha + \beta$. Hence $\alpha + \beta$ is an upper bound of $A + B$, so $c := \sup(A + B)$ exists in $\mathbb{R}$ and satisfies $c \le \alpha + \beta$.</li>
            <li><em>Reverse inequality ($\alpha + \beta \le c$):</em> Since $c = \sup(A + B)$ is an upper bound of $A + B$, we have $a + b \le c$ for all $a \in A$ and $b \in B$. First fix any $b \in B$: then $a \le c - b$ for all $a \in A$, so $c - b$ is an upper bound of $A$, which forces $\alpha = \sup A \le c - b$. Rearranging gives $b \le c - \alpha$ for <em>every</em> $b \in B$, so $c - \alpha$ is an upper bound of $B$, forcing $\beta = \sup B \le c - \alpha$, i.e., $\alpha + \beta \le c$.</li>
            <li>Combining $c \le \alpha + \beta$ and $\alpha + \beta \le c$ yields $\sup(A + B) = \sup A + \sup B$. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> The "freeze $b \in B$, take $\sup$ over $a \in A$, then vary $b$" trick proves $\sup(A + B) = \sup A + \sup B$ without even needing $\varepsilon$'s!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 命题 1 用负数反例直接证伪；命题 2 是定理 5(e)；命题 3 利用“先固定 $b$ 对 $a$ 取 $\sup$，再移项对 $b$ 取 $\sup$”的两次剥离技巧可不借 $\varepsilon$ 直接证出双向不等式。</p>
      <ol>
        <li><strong>命题 1 —— 假（False，第 1 讲课件 2/13）：</strong> 在 $(\mathbb{R}, <)$ 中取 $a = -2,\ b = -1$，满足 $a < b$，但 $a^2 = 4 > 1 = b^2$。</li>
        <li><strong>命题 2 —— 真（True，定理 5(e)，讲义 p. 11）：</strong> 由 $0 \prec a \prec b$ 得 $\frac{1}{a}, \frac{1}{b} \succ 0$，两边同乘正元 $\frac{1}{a}\frac{1}{b}$ 即得 $0 \prec \frac{1}{b} \prec \frac{1}{a}$。</li>
        <li><strong>命题 3 —— 真（True）：</strong> 记 $\alpha := \sup A,\ \beta := \sup B$（由完备性存在），且 $A + B$ 非空。
          <ul>
            <li><em>证 $\sup(A + B) \le \alpha + \beta$：</em> 对一切 $a \in A, b \in B$ 有 $a \le \alpha$ 且 $b \le \beta$，相加得 $a + b \le \alpha + \beta$。故 $\alpha + \beta$ 是 $A + B$ 的上界，从而 $c := \sup(A + B) \in \mathbb{R}$ 存在且 $c \le \alpha + \beta$。</li>
            <li><em>证 $\alpha + \beta \le c$：</em> 对一切 $a \in A, b \in B$ 有 $a + b \le c$。先固定任意 $b \in B$，得 $a \le c - b$ 对所有 $a \in A$ 成立，故 $c - b$ 是 $A$ 的上界，从而 $\alpha \le c - b$。移项得 $b \le c - \alpha$ 对<strong>一切</strong> $b \in B$ 成立，故 $c - \alpha$ 是 $B$ 的上界，从而 $\beta \le c - \alpha$，即 $\alpha + \beta \le c$。</li>
            <li>合并双向不等式即证 $\sup(A + B) = \sup A + \sup B$。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 证明含两个独立集合的上确界等式时，“固定一个变量先取 $\sup$，移项后再对另一变量取 $\sup$”既优雅又无懈可击。</p>`
    },
    {
      id: "sas-ch1-q10",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "Seminar 1 Proof 4 · Diagnosing the Hidden Gap in Denseness of Q in R (Sem 1 p. 9)",
      sourceTagZh: "Seminar 1 证明 4 对应题 · 诊断有理数稠密性证明的隐蔽漏洞（Sem 1 p. 9）",
      questionEn: String.raw`<p>To prove Theorem 7 (<em>for any $x, y \in \mathbb{R}$ with $x < y$, there exists $p \in \mathbb{Q}$ with $x < p < y$</em>), a student writes:</p>
      <p><em>"Since $y - x > 0$, by the Archimedean property there exists $N \in \mathbb{N}$ such that $N(y - x) > 1$, so $Ny - Nx > 1$. Since $0 < Nx < Ny$, by the Archimedean property there exists $k \in \mathbb{N}$ with $0 < Nx < Ny < k$. Hence there exists an integer $m$ between $0$ and $k$ with $Nx < m < Ny$, so $p = \frac{m}{N} \in \mathbb{Q}$ satisfies $x < p < y$."</em></p>
      <p>Which option accurately identifies the <strong>primary logical gap</strong> highlighted in Seminar 1 (p. 9)?</p>
      <ul>
        <li><strong>(A)</strong> The Archimedean property cannot be applied to $y - x > 0$ because $y - x$ might be irrational.</li>
        <li><strong>(B)</strong> The proof asserts $0 < Nx < Ny$ without justification, silently assuming $x > 0$ and omitting the cases $x \le 0$ (such as $x < 0 < y$ and $x < y \le 0$).</li>
        <li><strong>(C)</strong> Dividing $Nx < m < Ny$ by $N$ reverses the inequalities when $N > 1$.</li>
        <li><strong>(D)</strong> Even when $0 < Nx < Ny$ and $Ny - Nx > 1$, there may be no integer strictly between $Nx$ and $Ny$.</li>
      </ul>`,
      questionZh: String.raw`<p>某同学在证明定理 7（对任意实数 $x < y$，存在 $p \in \mathbb{Q}$ 使 $x < p < y$）时写道：</p>
      <p><em>“因为 $y - x > 0$，由阿基米德性质存在 $N \in \mathbb{N}$ 使 $N(y - x) > 1$，即 $Ny - Nx > 1$。因为 $0 < Nx < Ny$，由阿基米德性质存在 $k \in \mathbb{N}$ 使 $0 < Nx < Ny < k$。于是在 $0$ 与 $k$ 之间存在整数 $m$ 使 $Nx < m < Ny$，令 $p = \frac{m}{N} \in \mathbb{Q}$ 即得 $x < p < y$。”</em></p>
      <p>哪一项准确指出了 Seminar 1 第 9 页红笔标出的<strong>核心逻辑漏洞</strong>？</p>
      <ul>
        <li><strong>(A)</strong> $y - x$ 可能是无理数，不能对其使用阿基米德性质。</li>
        <li><strong>(B)</strong> 证明未经论证就直接写出 $0 < Nx < Ny$，暗自假定了 $x > 0$，漏掉了 $x \le 0$ 的情形（如 $x < 0 < y$ 与 $x < y \le 0$）。</li>
        <li><strong>(C)</strong> 当 $N > 1$ 时，$Nx < m < Ny$ 同除以 $N$ 会使不等号反向。</li>
        <li><strong>(D)</strong> 即使满足 $0 < Nx < Ny$ 且 $Ny - Nx > 1$，两者之间也未必严格夹着整数。</li>
      </ul>`,
      hintEn: String.raw`Check every assumption in the student's proof against the theorem's hypotheses: does $x < y$ guarantee that $x$ is positive?`,
      hintZh: String.raw`逐句核对证明中的前提与定理题设：仅凭 $x < y$ 能否推出 $x > 0$？`,
      answerShortEn: String.raw`(B) Hidden positivity assumption $0 < Nx < Ny$ (omitting $x \le 0$ cases).`,
      answerShortZh: String.raw`(B) 暗自假定 $0 < Nx < Ny$，漏掉了 $x \le 0$ 的符号情形。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Theorem 7 holds for <em>arbitrary</em> real $x < y$ (including negative numbers and $0$), so writing "Since $0 < Nx < Ny$" introduces an unproven extra assumption $x > 0$.</p>
      <ul>
        <li><strong>(A) Wrong:</strong> Theorem 6 (Archimedean property) applies to ALL real $x, y \in \mathbb{R}$ with $x > 0$, rational or irrational.</li>
        <li><strong>(B) Correct (Seminar 1 p. 9):</strong> If $x = -5, y = -4$, then $0 < Nx < Ny$ is completely false! One must explicitly cover $0 \le x < y$, $x < 0 < y$ (take $p = 0$), and $x < y \le 0$ (negate to $0 \le -y < -x$).</li>
        <li><strong>(C) Wrong:</strong> $N \in \mathbb{N}$ is positive, so multiplying by $1/N > 0$ preserves inequalities (Theorem 5(b),(e)).</li>
        <li><strong>(D) Wrong:</strong> Any open interval $(a, b)$ of length $b - a > 1$ ALWAYS contains an integer strictly inside it (taking the least integer $m > a$ gives $m - 1 \le a < m$, and $b \le m$ would force $b - a \le 1$, contradiction).</li>
      </ul>
      <p><strong>Method Summary:</strong> When reviewing any inequality proof, immediately check whether a step silently assumes variables are positive.</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 定理 7 对<em>任意</em>实数 $x < y$（含负数与 $0$）成立，直接写“因为 $0 < Nx < Ny$”等于凭空添加了 $x > 0$ 的额外假设。</p>
      <ul>
        <li><strong>(A) 错：</strong> 阿基米德性质（定理 6）对所有正实数均成立，与是否有理无关。</li>
        <li><strong>(B) 正确（Seminar 1 p. 9）：</strong> 例如 $x = -5, y = -4$ 时 $0 < Nx < Ny$ 直接为假；必须补充 $x < 0 < y$（取 $p=0$）与 $x < y \le 0$（取负号化归）等情形。</li>
        <li><strong>(C) 错：</strong> $N > 0$，同除以正数不改变不等号方向（定理 5(b)(e)）。</li>
        <li><strong>(D) 错：</strong> 任意长度严格大于 $1$ 的开区间 $(a, b)$ 必严格包含至少一个整数（取大于 $a$ 的最小整数 $m$，若 $b \le m$ 则 $b - a \le m - (m-1) = 1$，矛盾）。</li>
      </ul>
      <p><strong>方法总结：</strong> 批改或自查不等式证明时，首要动作就是搜查每一处“悄悄默认变量为正”的隐蔽漏洞。</p>`
    },
    {
      id: "sas-ch1-q11",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted exercise · Epsilon-Characterization of sup/inf, Reflection -A & Alternative Proof of Thm. 1",
      sourceTagZh: "改编提高题 · 上下确界的 ε 刻画、反射集合 -A 等式与定理 1 的实数另证",
      questionEn: String.raw`<p>Let $A \subseteq \mathbb{R}$ be a nonempty bounded set, and define its reflection $-A := \{-a : a \in A\}$.</p>
      <ol>
        <li>Prove the <strong>$\varepsilon$-characterization of supremum</strong>: an upper bound $M \in \mathbb{R}$ of $A$ satisfies $M = \sup A$ if and only if for every $\varepsilon > 0$, there exists $a \in A$ such that $M - \varepsilon < a \le M$.</li>
        <li>Prove that $\sup(-A) = -\inf A$ and $\inf(-A) = -\sup A$, and check both formulas explicitly on $A = (-3, 2]$.</li>
        <li>Use Part 2 to give an alternative proof of Theorem 1 (that every nonempty bounded-below subset $B \subseteq \mathbb{R}$ has an infimum in $\mathbb{R}$) directly from the least-upper-bound property of $\mathbb{R}$.</li>
      </ol>`,
      questionZh: String.raw`<p>设 $A \subseteq \mathbb{R}$ 为非空有界实数集，定义其反射集合 $-A := \{-a : a \in A\}$。</p>
      <ol>
        <li>证明<strong>上确界的 $\varepsilon$ 刻画</strong>：$A$ 的上界 $M \in \mathbb{R}$ 满足 $M = \sup A$ 的充要条件是：对任意 $\varepsilon > 0$，存在 $a \in A$ 使得 $M - \varepsilon < a \le M$。</li>
        <li>证明 $\sup(-A) = -\inf A$ 且 $\inf(-A) = -\sup A$，并在 $A = (-3, 2]$ 上直接验算这两个等式。</li>
        <li>利用第 2 问的思路，在实数域 $\mathbb{R}$ 上直接由上确界性质给出定理 1（非空有下界集必有下确界）的另一种证明。</li>
      </ol>`,
      hintEn: String.raw`In (1), translate "$\gamma < M$ is not an upper bound of $A$" by setting $\varepsilon = M - \gamma > 0$. In (2), use Theorem 5(a)/(c): $l$ is a lower bound of $A$ iff $-l$ is an upper bound of $-A$.`,
      hintZh: String.raw`第 (1) 问把“任意 $\gamma < M$ 不是上界”通过令 $\varepsilon = M - \gamma > 0$ 进行等价改写；第 (2) 问抓住核心对应关系：$l$ 是 $A$ 的下界当且仅当 $-l$ 是 $-A$ 的上界。`,
      answerShortEn: String.raw`(1) Equivalence via $\gamma = M - \varepsilon$; (2) $\sup(-A) = -\inf A$, $\inf(-A) = -\sup A$ (for $A=(-3,2]$, $-A=[-2,3)$, $\sup(-A)=3=-\inf A$, $\inf(-A)=-2=-\sup A$); (3) $-B$ is nonempty & bounded above, so $\inf B = -\sup(-B)$ exists.`,
      answerShortZh: String.raw`(1) 令 $\gamma = M - \varepsilon$ 双向等价；(2) $\sup(-A) = -\inf A$、$\inf(-A) = -\sup A$（对 $A=(-3,2]$ 有 $-A=[-2,3)$，$\sup(-A)=3=-\inf A$，$\inf(-A)=-2=-\sup A$）；(3) $-B$ 非空有上界，故 $\inf B = -\sup(-B)$ 存在。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Setting $\gamma = M - \varepsilon$ turns Definition 6 into the $\varepsilon$-characterization (used constantly in Chapters 2–3 when proving MCT!), and negation $x \mapsto -x$ bijectively swaps lower bounds of $A$ with upper bounds of $-A$.</p>
      <ol>
        <li><strong>Proof of $\varepsilon$-characterization ($\iff$):</strong> Assume $M$ is an upper bound of $A$ (so $a \le M$ automatically holds for all $a \in A$).
          <ul>
            <li><em>($\Rightarrow$):</em> Suppose $M = \sup A$, and let $\varepsilon > 0$. Then $\gamma := M - \varepsilon < M$, so by Definition 6(2), $\gamma$ is not an upper bound of $A$. Hence there exists $a \in A$ with $M - \varepsilon < a \le M$.</li>
            <li><em>($\Leftarrow$):</em> Suppose for every $\varepsilon > 0$ there exists $a \in A$ with $M - \varepsilon < a \le M$. Let $\gamma < M$ be arbitrary, and put $\varepsilon := M - \gamma > 0$. By hypothesis, there exists $a \in A$ with $\gamma = M - \varepsilon < a$, so $\gamma$ is not an upper bound of $A$. By Definition 6, $M = \sup A$.</li>
          </ul>
        </li>
        <li><strong>Proof of $\sup(-A) = -\inf A$ and $\inf(-A) = -\sup A$:</strong>
          <ul>
            <li>Let $l := \inf A$. For every $a \in A$, $l \le a \iff -a \le -l$ (Theorem 5(c)), so $-l$ is an upper bound of $-A$. Now take any $\gamma < -l$; then $-\gamma > l = \inf A$, so by Definition 9, $-\gamma$ is not a lower bound of $A$. Hence there exists $a \in A$ with $a < -\gamma$, giving $-a \in -A$ with $-a > \gamma$, so $\gamma$ is not an upper bound of $-A$. Therefore $\sup(-A) = -l = -\inf A$.</li>
            <li>Replacing $A$ by $-A$ (and noting $-(-A) = A$ by Theorem 2(d)) yields $\sup A = -\inf(-A)$, i.e., $\inf(-A) = -\sup A$.</li>
            <li><em>Check on $A = (-3, 2]$:</em> Here $\inf A = -3$ and $\sup A = 2$. Reflecting gives $-A = [-2, 3)$, whose $\sup(-A) = 3 = -(-3) = -\inf A$ and $\inf(-A) = -2 = -(2) = -\sup A$.</li>
          </ul>
        </li>
        <li><strong>Alternative proof of Theorem 1 for $\mathbb{R}$:</strong> Let $\emptyset \neq B \subseteq \mathbb{R}$ be bounded below by $m \in \mathbb{R}$. Then $-B$ is nonempty and bounded above by $-m$ (since $b \ge m \implies -b \le -m$). By the least-upper-bound property of $\mathbb{R}$, $s := \sup(-B) \in \mathbb{R}$ exists. The exact argument of Part 2 shows $-s$ is the greatest lower bound of $B$, so $\inf B = -\sup(-B)$ exists in $\mathbb{R}$. $\square$</li>
      </ol>
      <p><strong>Method Summary:</strong> The $\varepsilon$-characterization in Part 1 is the bridge connecting Chapter 1 completeness to Chapter 3's proof of the Monotone Convergence Theorem (2023–24 Q2(f)). Note why Theorem 1 in Notes p. 9 still uses $L$ instead of $-B$: an abstract ordered set $(S, \prec)$ has no subtraction operation!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 用 $\gamma = M - \varepsilon$ 把定义 6 翻译成 $\varepsilon$ 刻画（第 3 章证单调收敛定理的核心桥梁），再利用取负号 $x \mapsto -x$ 把下界与上界一一对偶反转。</p>
      <ol>
        <li><strong>证明上确界的 $\varepsilon$ 刻画（双向充要）：</strong> 已知 $M$ 是 $A$ 的上界（故对一切 $a \in A$ 自动有 $a \le M$）。
          <ul>
            <li><em>必要性（$\Rightarrow$）：</em> 若 $M = \sup A$，任取 $\varepsilon > 0$，则 $\gamma := M - \varepsilon < M$。由定义 6(2) 知 $\gamma$ 不是 $A$ 的上界，故存在 $a \in A$ 使 $M - \varepsilon < a \le M$。</li>
            <li><em>充分性（$\Leftarrow$）：</em> 任取 $\gamma < M$，令 $\varepsilon := M - \gamma > 0$。由题设存在 $a \in A$ 使 $\gamma = M - \varepsilon < a$，故 $\gamma$ 不是 $A$ 的上界。由定义 6 即得 $M = \sup A$。</li>
          </ul>
        </li>
        <li><strong>证明 $\sup(-A) = -\inf A$ 与 $\inf(-A) = -\sup A$：</strong>
          <ul>
            <li>记 $l := \inf A$。对一切 $a \in A$，由定理 5(c) 有 $l \le a \iff -a \le -l$，故 $-l$ 是 $-A$ 的上界。任取 $\gamma < -l$，则 $-\gamma > l = \inf A$，由定义 9 知 $-\gamma$ 不是 $A$ 的下界，故存在 $a \in A$ 使 $a < -\gamma$，从而 $-a \in -A$ 且 $-a > \gamma$，说明 $\gamma$ 不是 $-A$ 的上界。由此得 $\sup(-A) = -l = -\inf A$。</li>
            <li>将 $A$ 换为 $-A$（注意由定理 2(d) 有 $-(-A) = A$），得 $\sup A = -\inf(-A)$，即 $\inf(-A) = -\sup A$。</li>
            <li><em>验算 $A = (-3, 2]$：</em> 此时 $\inf A = -3,\ \sup A = 2$；反射后 $-A = [-2, 3)$，恰有 $\sup(-A) = 3 = -\inf A$ 与 $\inf(-A) = -2 = -\sup A$。</li>
          </ul>
        </li>
        <li><strong>在 $\mathbb{R}$ 上给出定理 1 的另证：</strong> 设非空 $B \subseteq \mathbb{R}$ 有下界 $m$，则 $-B$ 非空且有上界 $-m$。由 $\mathbb{R}$ 的上确界性质，$s := \sup(-B) \in \mathbb{R}$ 存在；完全仿照第 2 问即知 $-s$ 是 $B$ 的最大下界，故 $\inf B = -\sup(-B)$ 存在。 $\square$</li>
      </ol>
      <p><strong>方法总结：</strong> 第 1 问的 $\varepsilon$ 刻画将在第 3 章（及 2023–24 期末真题 Q2(f)）用于证明单调收敛定理；同时对比讲义定理 1 可见：抽象有序集没有负号，故讲义用下界集 $L$ 证明更具普适性。</p>`
    },
    {
      id: "sas-ch1-q12",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "Adapted exercise · Denseness of Irrationals (Avoiding the p = 0 Trap) & Non-Orderability of C",
      sourceTagZh: "改编提高题 · 无理数在 R 中的稠密性（避开 p = 0 陷阱）与复数域 C 不可赋序证明",
      questionEn: String.raw`<ol>
        <li>Using Lemma 1 ($\sqrt{2} \notin \mathbb{Q}$) and Theorem 7 (Denseness of $\mathbb{Q}$ in $\mathbb{R}$), prove that for any $x, y \in \mathbb{R}$ with $x < y$, there exists an <strong>irrational</strong> number $\xi \in \mathbb{R} \setminus \mathbb{Q}$ such that $x < \xi < y$. Also explain the hidden flaw in the naive attempt <em>"pick $p \in \mathbb{Q}$ with $\frac{x}{\sqrt{2}} < p < \frac{y}{\sqrt{2}}$ and set $\xi = p\sqrt{2}$"</em>.</li>
        <li>Prove directly from the ordered-field axioms (Definition 11 &amp; Theorem 5) that there is <strong>no</strong> order $\prec$ making the field of complex numbers $\mathbb{C}$ into an ordered field (Lec 1 Slide 7/13).</li>
      </ol>`,
      questionZh: String.raw`<ol>
        <li>利用引理 1（$\sqrt{2} \notin \mathbb{Q}$）与定理 7（$\mathbb{Q}$ 在 $\mathbb{R}$ 中的稠密性），证明：对任意实数 $x < y$，必存在<strong>无理数</strong> $\xi \in \mathbb{R} \setminus \mathbb{Q}$ 满足 $x < \xi < y$。并指出如下常见“朴素证法”的隐蔽漏洞：<em>“取 $p \in \mathbb{Q}$ 使 $\frac{x}{\sqrt{2}} < p < \frac{y}{\sqrt{2}}$，令 $\xi = p\sqrt{2}$。”</em></li>
        <li>直接从有序域公理（定义 11 与定理 5）出发，证明<strong>不存在</strong>任何序关系 $\prec$ 能使复数域 $\mathbb{C}$ 成为有序域（第 1 讲课件 7/13）。</li>
      </ol>`,
      hintEn: String.raw`In (1), check what can go wrong with the product $p\sqrt{2}$ when the interval $(x, y)$ straddles $0$, and consider using an additive shift by an irrational number instead of multiplicative scaling. In (2), apply Theorem 5(d) to both $1$ and the imaginary unit $i \neq 0$.`,
      hintZh: String.raw`第 (1) 问检验当区间 $(x, y)$ 跨过 $0$ 时乘积 $p\sqrt{2}$ 会遇到什么退化问题，进而尝试用无理数平移区间来代替乘积伸缩；第 (2) 问分别对 $1 \neq 0$ 与虚数单位 $i \neq 0$ 调用定理 5(d)。`,
      answerShortEn: String.raw`(1) Pick $p \in (x-\sqrt{2}, y-\sqrt{2}) \cap \mathbb{Q}$ and set $\xi = p + \sqrt{2} \notin \mathbb{Q}$ (naive $p\sqrt{2}$ fails if $x < 0 < y$ and $p = 0$); (2) Theorem 5(d) forces $1 \succ 0 \implies -1 \prec 0$, yet $i \neq 0 \implies i^2 = -1 \succ 0$, contradicting trichotomy.`,
      answerShortZh: String.raw`(1) 取 $p \in (x-\sqrt{2}, y-\sqrt{2}) \cap \mathbb{Q}$ 并令 $\xi = p + \sqrt{2} \notin \mathbb{Q}$（朴素乘积法在 $x < 0 < y$ 取 $p = 0$ 时失效）；(2) 定理 5(d) 推出 $1 \succ 0 \Rightarrow -1 \prec 0$，但 $i \neq 0$ 又迫使 $i^2 = -1 \succ 0$，违背三分律。`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Adding $\sqrt{2}$ to ANY rational $p$ (even $p = 0$!) always yields an irrational number, cleanly avoiding the $p = 0$ trap of scaling $p\sqrt{2}$; for $\mathbb{C}$, $i^2 = -1$ clashes directly with Theorem 5(d)'s universal rule $x^2 \succ 0$.</p>
      <ol>
        <li><strong>Denseness of $\mathbb{R} \setminus \mathbb{Q}$ in $\mathbb{R}$ &amp; Diagnosis of the $p = 0$ Trap:</strong>
          <ul>
            <li><em>Clean gap-free proof (shift by $\sqrt{2}$):</em> Let $x, y \in \mathbb{R}$ with $x < y$. Subtracting $\sqrt{2}$ preserves the strict inequality (Definition 11(1)): $x - \sqrt{2} < y - \sqrt{2}$. By Theorem 7 (Denseness of $\mathbb{Q}$ in $\mathbb{R}$), there exists $p \in \mathbb{Q}$ such that
            $$x - \sqrt{2} < p < y - \sqrt{2}.$$
            Adding $\sqrt{2}$ across yields $x < p + \sqrt{2} < y$. Set $\xi := p + \sqrt{2}$. We claim $\xi \notin \mathbb{Q}$: if $\xi \in \mathbb{Q}$, then since $\mathbb{Q}$ is a field (closed under subtraction), $\sqrt{2} = \xi - p \in \mathbb{Q}$, contradicting Lemma 1 ($\sqrt{2} \notin \mathbb{Q}$). Thus $\xi \in \mathbb{R} \setminus \mathbb{Q}$ satisfies $x < \xi < y$.</li>
            <li><em>Flaw in the naive scaling proof ($\xi = p\sqrt{2}$):</em> Whenever $x < 0 < y$ (for instance $x = -1, y = 1$), we have $\frac{x}{\sqrt{2}} < 0 < \frac{y}{\sqrt{2}}$, so $p = 0$ is a legitimate rational output of Theorem 7! For $p = 0$, $\xi = 0 \cdot \sqrt{2} = 0 \in \mathbb{Q}$ is <strong>rational</strong>, breaking the proof. <em>(To salvage scaling, one must first shrink the interval so it avoids $0$, or simply use the shift $p + \sqrt{2}$ above which needs zero case splits!)</em></li>
          </ul>
        </li>
        <li><strong>Proof that $\mathbb{C}$ cannot be ordered:</strong> Suppose for contradiction there exists an order $\prec$ making $(\mathbb{C}, +, \cdot, \prec)$ an ordered field (Definition 11).
          <ul>
            <li>Because $1 \neq 0$, Theorem 5(d) gives $1 = 1^2 \succ 0$, and then Theorem 5(a) gives $-1 \prec 0$.</li>
            <li>On the other hand, the imaginary unit $i \in \mathbb{C}$ satisfies $i \neq 0$ (since $i^2 = -1 \neq 0 = 0^2$). Applying Theorem 5(d) to $x = i$ forces $i^2 \succ 0$, i.e., $-1 \succ 0$.</li>
            <li>Thus both $-1 \prec 0$ and $-1 \succ 0$ hold simultaneously, violating trichotomy (Definition 3). Hence no such order $\prec$ exists on $\mathbb{C}$. $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>Method Summary:</strong> Two high-value proof habits: (i) prefer <em>additive</em> shifts ($p + \sqrt{2}$) over multiplicative scalings ($p\sqrt{2}$) so $p = 0$ can never degenerate the witness; (ii) whenever testing whether a field can be ordered, check whether $-1$ can be written as a square (or sum of squares)!</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 有理数加上 $\sqrt{2}$ 无论 $p$ 是否为零都必是无理数，从而彻底绕开乘法 $p\sqrt{2}$ 在 $p = 0$ 处的退化陷阱；对复数域 $\mathbb{C}$，方程 $i^2 = -1$ 直接与定理 5(d) 的“非零元平方恒正”正面相撞。</p>
      <ol>
        <li><strong>无理数稠密性的无漏洞证明与 $p = 0$ 陷阱诊断：</strong>
          <ul>
            <li><em>平移无漏洞证法：</em> 任取实数 $x < y$，同减 $\sqrt{2}$ 得 $x - \sqrt{2} < y - \sqrt{2}$。由定理 7（有理数稠密性），存在有理数 $p \in \mathbb{Q}$ 满足
            $$x - \sqrt{2} < p < y - \sqrt{2}.$$
            两边同加 $\sqrt{2}$ 得 $x < p + \sqrt{2} < y$。令 $\xi := p + \sqrt{2}$。断言 $\xi \notin \mathbb{Q}$：否则若 $\xi \in \mathbb{Q}$，由有理数域对减法封闭得 $\sqrt{2} = \xi - p \in \mathbb{Q}$，与引理 1 矛盾。故 $\xi$ 即为所求无理数。</li>
            <li><em>朴素乘法证法的隐蔽漏洞：</em> 当 $x < 0 < y$（例如 $x = -1, y = 1$）时，$\frac{x}{\sqrt{2}} < 0 < \frac{y}{\sqrt{2}}$，定理 7 完全可能给出 $p = 0 \in \mathbb{Q}$！此时 $\xi = 0 \cdot \sqrt{2} = 0$ 反而是<strong>有理数</strong>，证明失效。<em>（若要补救乘法方案，必须先把区间缩到不含 $0$ 的一侧；而上述平移法 $p + \sqrt{2}$ 无需分情形且永远有效。）</em></li>
          </ul>
        </li>
        <li><strong>证明 $\mathbb{C}$ 不能成为有序域：</strong> 反设存在序关系 $\prec$ 使 $(\mathbb{C}, +, \cdot, \prec)$ 满足定义 11：
          <ul>
            <li>因 $1 \neq 0$，由定理 5(d) 得 $1 = 1^2 \succ 0$，再由定理 5(a) 得 $-1 \prec 0$；</li>
            <li>另一方面，虚数单位 $i \in \mathbb{C}$ 满足 $i \neq 0$（否则 $i^2 = 0 \neq -1$），对 $x = i$ 应用定理 5(d) 又得 $i^2 = -1 \succ 0$；</li>
            <li>于是 $-1 \prec 0$ 与 $-1 \succ 0$ 同时成立，违背定义 3 三分律！故 $\mathbb{C}$ 不可赋序。 $\square$</li>
          </ul>
        </li>
      </ol>
      <p><strong>方法总结：</strong> 两条可迁移的实战经验：① 构造无理数见证时优先用加法平移（$p + \sqrt{2}$）而非乘法伸缩（$p\sqrt{2}$），杜绝零退化；② 判定任意域能否赋序时，第一时间检验 $-1$ 能否写成平方或平方和。</p>`
    }
  ]
};

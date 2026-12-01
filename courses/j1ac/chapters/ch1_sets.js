/* Course: j1ac | ch1_sets.js — registered via CourseHub.data("j1ac") */
CourseHub.data("j1ac").ch1 = {
  id: "ch1",
  number: "Chapter 1",
  titleEn: "Sets and Notation",
  titleZh: "第一章：集合与数学符号",
  subtitleEn: "Foundations of mathematical language: standard number sets, intervals, set inclusion & equality, intersection/union/difference, De Morgan's laws, Cartesian products, binary relations, and functions.",
  subtitleZh: "数学语言的基石：标准数集、区间表示、包含与相等、交并差补运算、德摩根定律、笛卡尔积、二元关系与函数定义。",
  examWeight: "中高频基础（常结合等价关系、笛卡尔积基数、容斥原理与判断反例题考察）",
  keyTakeaways: [
    {
      en: "In this course, natural numbers start at 1: $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$, while $\\mathbb{N}_0 = \\{0, 1, 2, \\dots\\}$. Repetitions inside a set are ignored.",
      zh: "本课程讲义严格规定自然数从 1 开始：$\\mathbb{N} = \\{1, 2, 3, \\dots\\}$，含 0 的非负整数集记作 $\\mathbb{N}_0 = \\{0, 1, 2, \\dots\\}$；集合中重复元素自动合并忽略。"
    },
    {
      en: "Distinguish elementhood ($\\in$) from subset inclusion ($\\subseteq$). To prove $A = B$, you MUST prove both $A \\subseteq B$ and $B \\subseteq A$.",
      zh: "严格区分“属于（$\\in$，元素对集合）”与“包含于（$\\subseteq$，集合对集合）”。证明两集合相等 $A=B$ 的标准模板是双向包含：$A \\subseteq B$ 且 $B \\subseteq A$。"
    },
    {
      en: "De Morgan's Laws: $(A \\cup B)' = A' \\cap B'$ and $(A \\cap B)' = A' \\cup B'$. Set difference $A \\setminus B = A \\cap B'$ is neither commutative nor associative.",
      zh: "德摩根定律口诀：“劈开补集号，交并要互换”：$(A \\cup B)' = A' \\cap B'$，$(A \\cap B)' = A' \\cup B'$。注意差集 $A \\setminus B$ 不满足交换律！"
    },
    {
      en: "Cartesian product $A \\times B = \\{(a,b) : a \\in A, b \\in B\\}$ has cardinality $|A \\times B| = |A||B|$. A binary relation $R \\subseteq X \\times Y$ is a function $f: X \\to Y$ iff every $x \\in X$ appears in exactly one pair $(x,y) \\in f$.",
      zh: "笛卡尔积 $A \\times B$ 的元素是有序对 $(a,b)$，基数 $|A \\times B| = |A||B|$。二元关系 $R \\subseteq X \\times Y$ 构成函数 $f: X \\to Y$ 当且仅当每个 $x \\in X$ 都存在唯一对应的 $y \\in Y$。"
    }
  ],
  sections: [
    {
      id: "1.1",
      titleEn: "1.1 Introduction & Standard Number Sets",
      titleZh: "1.1 集合导论与标准数集符号",
      intuition: {
        en: String.raw`<p>Think of a <strong>set</strong> as a magic bag of distinct labels: it only cares about <em>"Is object $x$ inside the bag or not?"</em> ($x \in A$ vs $x \notin A$). It does <strong>not</strong> care what order you list items in, nor how many times you write the same item down. Thus $\{1, 2, 2, 3\} = \{3, 1, 2\}$ has cardinality $3$.</p>
        <p><strong>Crucial Exam Convention:</strong> Different textbooks disagree on whether $0 \in \mathbb{N}$. In this module's lecture notes, $\mathbb{N} = \{1, 2, 3, \dots\} = \mathbb{Z}^+$ (starts at $1$!), whereas $\mathbb{N}_0 = \{0, 1, 2, \dots\} = \mathbb{Z}_0^+$. Always check whether an exam question says $n \in \mathbb{N}$, $n \in \mathbb{N}^+$, or $n \in \mathbb{N}_0$!</p>`,
        zh: String.raw`<p>把<strong>集合（Set）</strong>想象成一个自带“去重功能”且没有先后顺序的透明收纳袋：它只关心某个对象 $x$ <strong>在不在袋子里</strong>（$x \in A$ 或 $x \notin A$），完全不在乎元素的排列顺序，也不允许重复计次。因此 $\{\text{pear, plum, banana, pear}\}$ 只有 3 个元素！</p>
        <p><strong>⚠️ 考场生死细节（讲义符号约定）：</strong>不同教材对 $0$ 是否属于 $\mathbb{N}$ 定义不同。在本课程讲义中，<strong>$\mathbb{N} = \{1, 2, 3, 4, \dots\} = \mathbb{Z}^+$（不含 0！）</strong>，而包含 0 的集合专门记作 <strong>$\mathbb{N}_0 = \{0, 1, 2, 3, \dots\} = \mathbb{Z}_0^+$</strong>。审题时务必看清下标与上标（如 2019-20 考官反馈专门指出：许多同学把“正奇数”误看成讲义里的“非负整数”而丢分）。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 1.1 & Standard Sets (Sets, Elements, Cardinality)",
          labelZh: "定义 1.1 与标准数集（集合、元素与基数/阶）",
          contentEn: String.raw`<p>A <strong>set</strong> is a collection of uniquely identifiable objects called <strong>elements</strong> or <strong>members</strong>. A set defined by a property $P$ is written $\{x : x \text{ satisfies } P\}$ or $\{x \mid x \text{ satisfies } P\}$.</p>
          <ul>
            <li>$\mathbb{N} = \{1, 2, 3, 4, 5, \dots\} = \mathbb{Z}^+$ (natural numbers / positive integers)</li>
            <li>$\mathbb{N}_0 = \{0, 1, 2, 3, 4, \dots\} = \mathbb{Z}_0^+$ (non-negative integers)</li>
            <li>$\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$ (integers); $2\mathbb{N} = \{2, 4, 6, \dots\}$ (even natural numbers)</li>
            <li>$\mathbb{Q} = \left\{\frac{m}{n} : m, n \in \mathbb{Z}, n > 0\right\}$ (rational numbers)</li>
            <li>$\mathbb{R}$ = real numbers (rationals + irrationals like $\sqrt{2}, \pi, e, \ln 2$)</li>
          </ul>
          <p>For a finite set $A$, its <strong>order</strong> or <strong>cardinality</strong> is the number of distinct elements in $A$, denoted $|A|$.</p>`,
          contentZh: String.raw`<p><strong>集合（Set）</strong>是由唯一可识别的对象组成的整体，这些对象称为<strong>元素（Elements / Members）</strong>。用性质 $P$ 定义集合记作 $\{x : x \text{ 满足 } P\}$ 或 $\{x \mid x \text{ 满足 } P\}$（其中 $:$ 或 $\mid$ 读作“满足 / such that”）。</p>
          <ul>
            <li>$\mathbb{N} = \{1, 2, 3, 4, 5, \dots\} = \mathbb{Z}^+$（自然数集 / 正整数集）</li>
            <li>$\mathbb{N}_0 = \{0, 1, 2, 3, 4, \dots\} = \mathbb{Z}_0^+$（含 0 的自然数集 / 非负整数集）</li>
            <li>$\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$（整数集）；$2\mathbb{N} = \{2, 4, 6, \dots\}$（正偶数集）</li>
            <li>$\mathbb{Q} = \left\{\frac{m}{n} : m, n \in \mathbb{Z}, n > 0\right\}$（有理数集，注意分母可限定 $n>0$）</li>
            <li>$\mathbb{R}$ = 实数集（包含有理数与无理数，如 $\sqrt{2}, \sqrt{3}, \pi, \ln 2, e$）</li>
          </ul>
          <p>对于有限集 $A$，其中互异元素的个数称为集合 $A$ 的<strong>阶（Order）</strong>或<strong>基数（Cardinality）</strong>，记作 $|A|$。</p>`,
          noteEn: String.raw`Avoid ambiguous ellipsis notation like $\{2, 4, \dots, 1024\}$ (is it even numbers $2n$ or powers of two $2^n$?). Always specify the defining rule $\{2n : n \in \mathbb{N}, 1 \le n \le 512\}$ or $\{2^k : k \in \mathbb{N}, 1 \le k \le 10\}$.`,
          noteZh: String.raw`讲义特别提醒：省略号记法如 $\{2, 4, \dots, 1024\}$ 存在歧义（究竟是偶数还是 2 的幂？），因此在严谨书写时应使用描述法指明通项规则。`
        }
      ]
    },
    {
      id: "1.2",
      titleEn: "1.2–1.3 Interval Notation, Set Inclusion & Equality",
      titleZh: "1.2–1.3 区间记法、集合包含关系与集合相等",
      intuition: {
        en: String.raw`<p><strong>$\in$ vs $\subseteq$ is the #1 trap in Chapter 1:</strong></p>
        <ul>
          <li>$x \in A$ connects an <strong>element</strong> (left) to a <strong>set</strong> (right).</li>
          <li>$A \subseteq B$ connects a <strong>set</strong> (left) to a <strong>set</strong> (right): it means if you unpack the left bag $A$, every item inside it is also an item inside bag $B$.</li>
        </ul>
        <p>How do you prove two sets $A$ and $B$ are equal ($A = B$)? Either use a chain of $\iff$ logical equivalences on $x \in A$, or prove <strong>Double Inclusion</strong>: (1) Let $x \in A \implies \dots \implies x \in B$ (so $A \subseteq B$), and (2) Let $x \in B \implies \dots \implies x \in A$ (so $B \subseteq A$).</p>`,
        zh: String.raw`<p><strong>$\in$（属于）与 $\subseteq$（包含于）是第一章头号易错点：</strong></p>
        <ul>
          <li>$x \in A$ 是“<strong>元素</strong> $\in$ <strong>集合</strong>”：把 $A$ 最外层的花括号 $\{ \}$ 剥掉一层，如果能直接看到 $x$ 的完整模样，则 $x \in A$。</li>
          <li>$A \subseteq B$ 是“<strong>集合</strong> $\subseteq$ <strong>集合</strong>”：把 $A$ 和 $B$ 的最外层花括号都剥掉，$A$ 里面的每一件东西都能在 $B$ 里面找到。</li>
        </ul>
        <p><strong>证明 $A = B$ 的黄金法则（双向包含法）：</strong> 必须既证明 $A \subseteq B$（任取 $x \in A$ 推出 $x \in B$），又证明 $B \subseteq A$（任取 $x \in B$ 推出 $x \in A$），或者全程使用充要条件 $\iff$ 进行等价变形。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Section 1.2 & Definitions 1.7, 1.9 (Intervals, Subsets & Equality)",
          labelZh: "1.2 节与定义 1.7、1.9（区间、子集、真子集与集合相等）",
          contentEn: String.raw`<p><strong>Intervals in $\mathbb{R}$ ($a \le b$):</strong></p>
          <ul>
            <li>Closed: $[a,b] = \{x \in \mathbb{R} : a \le x \le b\}$ (note $[a,a] = \{a\}$); Open: $(a,b) = \{x \in \mathbb{R} : a < x < b\}$</li>
            <li>Half-open: $(a,b] = \{x \in \mathbb{R} : a < x \le b\}$, $[a,b) = \{x \in \mathbb{R} : a \le x < b\}$</li>
            <li>Infinite: $[a,\infty) = \{x \in \mathbb{R} : x \ge a\}$, $(-\infty,b) = \{x \in \mathbb{R} : x < b\}$. ($\infty$ is shorthand, NOT a real number!)</li>
          </ul>
          <p><strong>Subset ($A \subseteq B$, Definition 1.7):</strong> $\forall x : (x \in A \implies x \in B)$.</p>
          <p><strong>Strict / Proper Subset ($A \subset B$):</strong> $A \subseteq B$ and $A \neq B$ (i.e. $\exists y \in B$ such that $y \notin A$).</p>
          <p><strong>Set Equality ($A = B$, Definition 1.9):</strong> $A = B \iff (A \subseteq B \text{ and } B \subseteq A) \iff \forall x : (x \in A \iff x \in B)$.</p>`,
          contentZh: String.raw`<p><strong>实数区间表示（$a \le b$）：</strong></p>
          <ul>
            <li>闭区间：$[a,b] = \{x \in \mathbb{R} : a \le x \le b\}$（特别地，$[a,a] = \{a\}$ 为单点集）；开区间：$(a,b) = \{x \in \mathbb{R} : a < x < b\}$</li>
            <li>半开半闭区间：$(a,b] = \{x \in \mathbb{R} : a < x \le b\}$，$[a,b) = \{x \in \mathbb{R} : a \le x < b\}$</li>
            <li>无穷区间：$\mathbb{R}^+ = (0,\infty),\; \mathbb{R}_0^+ = [0,\infty),\; \mathbb{R}^- = (-\infty,0),\; \mathbb{R}_0^- = (-\infty,0]$。（注意 $\infty$ 只是记号而非实数，绝不能在 $\pm\infty$ 处用方括号！）</li>
          </ul>
          <p><strong>子集（Subset, 定义 1.7）：</strong> $A \subseteq B \iff \forall x : (x \in A \implies x \in B)$（其中 $\forall$ 表示“对任意”，$\implies$ 表示“蕴含/推出”）。</p>
          <p><strong>真子集（Strict/Proper Subset）：</strong> $A \subset B \iff (A \subseteq B \text{ 且 } A \neq B)$。例如 $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}$。</p>
          <p><strong>集合相等（Equality, 定义 1.9）：</strong> $A = B \iff (A \subseteq B \text{ 且 } B \subseteq A) \iff \forall x : (x \in A \iff x \in B)$。</p>`,
          noteEn: String.raw`In Example 1.10, for $A = \{1, 2, 3\}$ and $B = \{1, 2, 3, \{3\}\}$: $A$ has 3 elements while $B$ has 4 elements ($1, 2, 3$, and the set $\{3\}$). Every element of $A$ is in $B$, so $A \subseteq B$. Since $\{3\} \in B$ but $\{3\} \notin A$, $A \subset B$ and $B \not\subseteq A$.<br/><strong>Examiner Feedback Pitfall:</strong> To prove $A = B$, proving one inclusion $A \subseteq B$ gets at most half credit—you must prove <em>both</em> $A \subseteq B$ and $B \subseteq A$ (or check that every step is a genuinely reversible $\iff$), and never swap logical "and" ($\cap$) with "or" ($\cup$).`,
          noteZh: String.raw`讲义例 1.10 精析：设 $A = \{1, 2, 3\}$，$B = \{1, 2, 3, \{3\}\}$。注意 $B$ 有 4 个元素（数字 $1,2,3$ 以及集合 $\{3\}$）。在 $B$ 中，$3 \in B$ 且 $\{3\} \subseteq B$，同时 $\{3\} \in B$！而 $\{3\} \notin A$，故 $A \subset B$ 且 $B \not\subseteq A$。<br/><strong>⚠️ 考官反馈高频扣分点：</strong> 证明集合相等 $A = B$ 时只证单向包含 $A \subseteq B$ 最多只能拿一半分数，必须严格完成双向包含（或确保每一步 $\iff$ 完全可逆），且切勿混淆逻辑词“且（$\cap$）”与“或（$\cup$）”。`
        }
      ]
    },
    {
      id: "1.4",
      titleEn: "1.4–1.8 Set Operations, Empty Set, Complements & De Morgan's Laws",
      titleZh: "1.4–1.8 交并差补运算、空集、分配律与德摩根定律",
      intuition: {
        en: String.raw`<p><strong>Logical Translation Table (The Secret to Set Proofs):</strong> Every set operation corresponds directly to a logical connective:</p>
        <ul>
          <li>$x \in A \cap B \iff (x \in A) \text{ and } (x \in B)$</li>
          <li>$x \in A \cup B \iff (x \in A) \text{ or } (x \in B)$ (inclusive OR!)</li>
          <li>$x \in A \setminus B \iff (x \in A) \text{ and } (x \notin B) \iff x \in A \cap B'$</li>
          <li>$x \in A' \iff (x \in U) \text{ and } (x \notin A)$</li>
        </ul>
        <p><strong>Empty Box Analogy for $\emptyset$:</strong> $\emptyset = \{\}$ is an empty box ($|\emptyset| = 0$). Wait: what is $\{\emptyset\}$? It is a box containing one empty box inside it! Since it is not empty, $|\{\emptyset\}| = 1$, and $|\{\emptyset, \{\emptyset\}\}| = 2$.</p>`,
        zh: String.raw`<p><strong>集合证明的万能钥匙——集合符号与逻辑联结词的一一对应：</strong></p>
        <ul>
          <li><strong>交集 $x \in A \cap B$</strong> $\iff (x \in A) \text{ 且 (and) } (x \in B)$</li>
          <li><strong>并集 $x \in A \cup B$</strong> $\iff (x \in A) \text{ 或 (or, 兼有或) } (x \in B)$</li>
          <li><strong>差集 $x \in A \setminus B$</strong> $\iff (x \in A) \text{ 且 } (x \notin B) \iff x \in A \cap B'$</li>
          <li><strong>补集 $x \in A'$</strong> $\iff (x \in U) \text{ 且 } (x \notin A)$</li>
        </ul>
        <p><strong>空集 $\emptyset$ 的“空盒子”比喻：</strong> $\emptyset$ 是一个空空如也的快递盒，里面有 $0$ 件商品（$|\emptyset|=0$）。而 $\{\emptyset\}$ 是一个大快递盒，打开一看，里面装着一个空快递盒！所以大快递盒不是空的，它有 $1$ 件物品（即那个空盒），故 $|\{\emptyset\}|=1$，同理 $|\{\emptyset, \{\emptyset\}\}|=2$。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 1.11, 1.13, 1.15, 1.17, 1.23 (Intersection, Union, Difference, Empty Set, Complement)",
          labelZh: "定义 1.11–1.23（交集、并集、差集、空集与全集下的补集）",
          contentEn: String.raw`<ul>
            <li><strong>Intersection:</strong> $A \cap B = \{x : (x \in A) \text{ and } (x \in B)\}$</li>
            <li><strong>Union:</strong> $A \cup B = \{x : (x \in A) \text{ or } (x \in B)\}$ (inclusive "or")</li>
            <li><strong>Difference:</strong> $A \setminus B = \{x : (x \in A) \text{ and } (x \notin B)\}$ (also written $A - B$)</li>
            <li><strong>Empty Set:</strong> $\emptyset = \{x : x \neq x\}$ has $|\emptyset| = 0$. For any set $A$, $A \cup \emptyset = A$, $A \cap \emptyset = \emptyset$, and $\emptyset \subseteq A$.</li>
            <li><strong>Complement (in universal set $U$):</strong> For $A \subseteq U$, $A' = U \setminus A = \{x \in U : x \notin A\}$. Note $U' = \emptyset$ and $\emptyset' = U$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>交集（Intersection）：</strong> $A \cap B = \{x : (x \in A) \text{ and } (x \in B)\}$</li>
            <li><strong>并集（Union）：</strong> $A \cup B = \{x : (x \in A) \text{ or } (x \in B)\}$（数学中的“or”默认为包含型或，即允许同时属于 $A$ 和 $B$）</li>
            <li><strong>差集（Difference）：</strong> $A \setminus B = \{x : (x \in A) \text{ and } (x \notin B)\}$（有时记作 $A - B$）</li>
            <li><strong>空集（Empty Set）：</strong> $\emptyset = \{x : x \neq x\}$。满足 $|\emptyset|=0$，$|\{\emptyset\}|=1$，$|\{\emptyset, \{\emptyset\}\}|=2$；对任意集合 $A$，有 $A \cup \emptyset = A$，$A \cap \emptyset = \emptyset$，$\emptyset \subseteq A$。</li>
            <li><strong>补集（Complement）：</strong> 设 $U$ 为全集（Universal Set），$A \subseteq U$，则 $A' = U \setminus A = \{x \in U : x \notin A\}$。显然 $U' = \emptyset$，$\emptyset' = U$。例如在 $U=\mathbb{R}$ 中，$\mathbb{Z}' = \mathbb{R}\setminus\mathbb{Z} = \bigcup_{n\in\mathbb{Z}}(n, n+1)$。</li>
          </ul>`,
          noteEn: String.raw`<strong>Examiner Feedback Traps on Negation &amp; Quantifiers:</strong> (1) Negating "and" gives "or" (2019–20 Q6 Feedback: $(x,y) \notin B \times D \iff x \notin B \text{ or } y \notin D$, <em>not</em> both!). (2) Universal quantifiers $\forall x, y, z \in X$ allow $x, y, z$ to be equal unless $x \neq y$ is explicitly stated (2021–22 Q2d Feedback: testing $z = x$ exposes why transitivity + symmetry fail to imply reflexivity on simple graphs).`,
          noteZh: String.raw`<strong>⚠️ 考官反馈逻辑否定与量词陷阱：</strong> ① 对“且（and）”取否定会变成“或（or）”（2019–20 考官反馈 Q6：$(x,y) \notin B \times D \iff x \notin B \text{ 或 } y \notin D$，绝不要求横纵坐标同时不属于 $B$ 和 $D$！）；② 全称量词 $\forall x, y, z \in X$ 默认允许取相同元素（2021–22 考官反馈 Q2d：在检验传递性时令 $z = x$，即可识破无自环图边关系的伪传递性证明）。`
        },
        {
          type: "theorem",
          labelEn: "Theorems 1.19, 1.26, 1.28 & Corollary 1.27 (Associative, De Morgan's & Distributive Laws)",
          labelZh: "定理 1.19、1.26、1.28 与推论 1.27（结合律、德摩根定律与分配律）",
          contentEn: String.raw`<p>For any sets $A, B, C$ inside a universal set $U$:</p>
          <ol>
            <li><strong>Commutativity:</strong> $A \cap B = B \cap A$ and $A \cup B = B \cup A$ (but $A \setminus B \neq B \setminus A$ in general!).</li>
            <li><strong>Associativity (Theorem 1.19):</strong> $A \cap (B \cap C) = (A \cap B) \cap C$ and $A \cup (B \cup C) = (A \cup B) \cup C$. (Warning: $A \cap (B \cup C) \neq (A \cap B) \cup C$!)</li>
            <li><strong>De Morgan's Laws (Theorem 1.26 &amp; Corollary 1.27):</strong>
              $$(A \cup B)' = A' \cap B', \qquad (A \cap B)' = A' \cup B', \qquad (A \cup B \cup C)' = A' \cap B' \cap C'$$</li>
            <li><strong>Distributive Laws (Theorem 1.28):</strong>
              $$A \cap (B \cup C) = (A \cap B) \cup (A \cap C), \qquad A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$$</li>
          </ol>`,
          contentZh: String.raw`<p>对于全集 $U$ 中的任意子集 $A, B, C$：</p>
          <ol>
            <li><strong>交换律：</strong> $A \cap B = B \cap A$，$A \cup B = B \cup A$（但差集不满足交换律：$A \setminus B \neq B \setminus A$）。</li>
            <li><strong>结合律（定理 1.19）：</strong> $A \cap (B \cap C) = (A \cap B) \cap C$，$A \cup (B \cup C) = (A \cup B) \cup C$。（注意：当 $\cap$ 与 $\cup$ 混用时括号绝不能乱移，$A \cap (B \cup C) \neq (A \cap B) \cup C$！）</li>
            <li><strong>德摩根定律（定理 1.26 与推论 1.27）：</strong>
              $$(A \cup B)' = A' \cap B', \qquad (A \cap B)' = A' \cup B', \qquad (A \cup B \cup C)' = A' \cap B' \cap C'$$</li>
            <li><strong>分配律（定理 1.28）：</strong>
              $$A \cap (B \cup C) = (A \cap B) \cup (A \cap C), \qquad A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$$</li>
          </ol>`,
          noteEn: String.raw`Remark 1.22 (Golden Rule of Mathematical Proof): A <strong>true</strong> universal statement requires a general proof that works for all sets/numbers; a <strong>false</strong> universal statement is disproved by giving just <strong>one concrete counterexample</strong>!`,
          noteZh: String.raw`讲义注记 1.22（数学证明铁律）：要说明一个全称命题为<strong>真（True）</strong>，必须给出对任意对象都成立的严格证明；而要说明一个全称命题为<strong>假（False）</strong>，只需构造出<strong>一个具体的反例（Counterexample）</strong>即可！`,
          proofEn: String.raw`<p><strong>Proof of De Morgan's Law (i) $(A \cup B)' = A' \cap B'$:</strong> For any $x \in U$:</p>
          $$\begin{aligned}
          x \in (A \cup B)' &\iff x \notin (A \cup B) &&\text{(by definition of complement)} \\
          &\iff \text{not }(x \in A \text{ or } x \in B) &&\text{(by definition of union)} \\
          &\iff (x \notin A) \text{ and } (x \notin B) &&\text{(negation of 'or' is 'and')} \\
          &\iff (x \in A') \text{ and } (x \in B') &&\text{(by definition of complement)} \\
          &\iff x \in A' \cap B' &&\text{(by definition of intersection).} \quad \square
          \end{aligned}$$`,
          proofZh: String.raw`<p><strong>德摩根定律 (i) $(A \cup B)' = A' \cap B'$ 的标准证明格式：</strong> 任取 $x \in U$，有：</p>
          $$\begin{aligned}
          x \in (A \cup B)' &\iff x \notin (A \cup B) &&\text{（补集定义）} \\
          &\iff \neg(x \in A \text{ 或 } x \in B) &&\text{（并集定义）} \\
          &\iff (x \notin A) \text{ 且 } (x \notin B) &&\text{（逻辑否定：“既不……也不……”）} \\
          &\iff (x \in A') \text{ 且 } (x \in B') &&\text{（补集定义）} \\
          &\iff x \in A' \cap B' &&\text{（交集定义）。} \quad \square
          \end{aligned}$$`
        }
      ]
    },
    {
      id: "1.9",
      titleEn: "1.9 Cartesian Product, Binary Relations, Functions & J1AC Extensions",
      titleZh: "1.9 笛卡尔积、二元关系、函数定义与 J1AC 真题拓展（幂集/等价关系/容斥）",
      intuition: {
        en: String.raw`<p><strong>Ordered Pairs vs Sets:</strong> In a set $\{a, b\}$, order does not matter ($\{1, 3\} = \{3, 1\}$) and $\{3, 3\} = \{3\}$. In an <strong>ordered pair</strong> $(a, b) \in A \times B$, order DOES matter: $(1, 3) \neq (3, 1)$, and $(3, 3)$ is a valid pair of two coordinates!</p>
        <p><strong>What is a Relation vs a Function?</strong> Any subset $R \subseteq X \times Y$ is a <em>binary relation</em> (think of $R$ as a table of arrows from $X$ to $Y$). For $f \subseteq X \times Y$ to be a <strong>function</strong> $f: X \to Y$, every input $x \in X$ must have <strong>at least one</strong> arrow leaving it (Totality) and <strong>at most one</strong> arrow leaving it (Uniqueness).</p>`,
        zh: String.raw`<p><strong>有序对 $(a,b)$ 与集合 $\{a,b\}$ 的本质区别：</strong> 集合无序且去重（$\{1,3\}=\{3,1\}$，$\{3,3\}=\{3\}$）；而笛卡尔积 $A \times B$ 中的<strong>有序对（Ordered Pair）</strong> $(a,b)$ 就像平面直角坐标，<strong>顺序敏感</strong>（当 $a\neq b$ 时 $(a,b)\neq (b,a)$），且允许横纵坐标相同（如 $(3,3)$）。</p>
        <p><strong>如何从集合论角度理解“二元关系”与“函数”？</strong> 任何子集 $R \subseteq X \times Y$ 都叫做从 $X$ 到 $Y$ 的<strong>二元关系</strong>（即挑出若干对连线 $(x,y)$）。如果这个子集 $f \subseteq X \times Y$ 满足：<strong>(1) 左边不漏</strong>（每个 $x \in X$ 都有连线发出）且 <strong>(2) 一对一/多对一而不一对多</strong>（同一个 $x$ 不会连向两个不同的 $y_1, y_2$），那么 $f$ 就定义了一个<strong>函数 $f: X \to Y$</strong>！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 1.29 & 1.32 (Cartesian Product, Binary Relations & Functions)",
          labelZh: "定义 1.29 与 1.32（笛卡尔积、二元关系与函数的严格定义）",
          contentEn: String.raw`<p><strong>Cartesian Product (Definition 1.29):</strong> $A \times B = \{(a,b) : a \in A, b \in B\}$. For finite sets, $|A \times B| = |A| \cdot |B|$. In general, $A \times B \neq B \times A$ (unless $A = B$ or one of them is $\emptyset$).</p>
          <p><strong>Binary Relation &amp; Function (Definition 1.32):</strong> Let $X, Y$ be two sets.</p>
          <ol>
            <li>A <strong>binary relation</strong> $R$ between $X$ and $Y$ is any subset $R \subseteq X \times Y$.</li>
            <li>A binary relation $f \subseteq X \times Y$ defines a <strong>function</strong> $f: X \to Y$ (writing $y = f(x)$ instead of $(x,y) \in f$) if and only if:
              <ul>
                <li><strong>(Existence / Totality):</strong> $\forall x \in X, \exists y \in Y : (x,y) \in f$; and</li>
                <li><strong>(Uniqueness / Well-definedness):</strong> If $(x, y_1) \in f$ and $(x, y_2) \in f$, then $y_1 = y_2$.</li>
              </ul>
            </li>
          </ol>`,
          contentZh: String.raw`<p><strong>笛卡尔积（Cartesian Product, 定义 1.29）：</strong> $A \times B = \{(a,b) : a \in A, b \in B\}$。对有限集有<strong>乘法法则 $|A \times B| = |A| \cdot |B|$</strong>。一般地，$A \times B \neq B \times A$（除非 $A=B$ 或其中之一为空集 $\emptyset$）。</p>
          <p><strong>二元关系与函数（定义 1.32）：</strong> 设 $X, Y$ 为两个集合：</p>
          <ol>
            <li>$X$ 与 $Y$ 之间的一个<strong>二元关系（Binary Relation）</strong>是指笛卡尔积的一个子集 $R \subseteq X \times Y$。</li>
            <li>二元关系 $f \subseteq X \times Y$ 称为从 $X$ 到 $Y$ 的<strong>函数（Function）</strong>（记作 $f: X \to Y$，并将 $(x,y)\in f$ 记作 $y=f(x)$），当且仅当同时满足：
              <ul>
                <li><strong>（存在性/全定义域性）：</strong> $\forall x \in X, \exists y \in Y : (x,y) \in f$（每个输入都有输出）；</li>
                <li><strong>（唯一性/良定义性）：</strong> 若 $(x, y_1), (x, y_2) \in f$，则必有 $y_1 = y_2$（一个输入不能对应两个不同输出）。</li>
              </ul>
            </li>
          </ol>`,
          noteEn: String.raw`<strong>High-Frequency J1AC Exam Extensions &amp; Examiner Warnings (2017–2026):</strong>
          <ul>
            <li><strong>$n$-fold Cartesian Product $A^n$:</strong> $A^n = A \times \dots \times A = \{(a_1,\dots,a_n) : a_i \in A\}$ consists of ordered $n$-tuples ($|A^n| = |A|^n$), <em>not</em> $n$-th powers $\{a^n : a \in A\}$ (<strong>2017–18 Q8 Feedback</strong> &amp; <strong>2025–26 Q3(b)</strong> distractor B!).</li>
            <li><strong>Power Set $\mathcal{P}(A)$:</strong> The set of all subsets of $A$. If $|A| = n$, then $|\mathcal{P}(A)| = 2^n$, so $|\mathcal{P}(A \times B)| = 2^{|A||B|}$ (<strong>2017–18 Q5</strong>).</li>
            <li><strong>Inclusion-Exclusion Principle:</strong> $|A \cup B| = |A| + |B| - |A \cap B|$; for 3 sets: $|A \cup B \cup C| = |A|+|B|+|C| - |A\cap B| - |A\cap C| - |B\cap C| + |A\cap B\cap C|$ (<strong>2025–26 Q3(b)</strong> distractor A omits $+|A\cap B\cap C|$).</li>
            <li><strong>Equivalence Relation $\sim$ on $X$:</strong> Reflexive ($\forall x \in X, x \sim x$), Symmetric ($x \sim y \implies y \sim x$), and Transitive ($x \sim y \land y \sim z \implies x \sim z$). On $\mathbb{Z} \times \mathbb{Z}^+$ with $(a,b)\sim(c,d) \iff ad=bc$ (rational-number construction), prove transitivity via $adf = bcf = bde \implies d(af-be)=0 \implies af=be$ using $d \in \mathbb{Z}^+$ ($d \neq 0$)—never divide by $c$, which may be $0$!</li>
          </ul>`,
          noteZh: String.raw`<strong>🔥 J1AC 历年真题必考集合拓展与考官反馈警示（2017–2026）：</strong>
          <ul>
            <li><strong>$n$ 重笛卡尔积 $A^n$ 的记号陷阱：</strong> $A^n = A \times \dots \times A = \{(a_1,\dots,a_n) : a_i \in A\}$ 的元素是有序 $n$ 元组（$|A^n| = |A|^n$），<strong>绝不是</strong>元素 $n$ 次方构成的集合 $\{a^n : a \in A\}$（<strong>2017–18 考官反馈 Q8</strong> 点名批评，且 <strong>2025–26 真题 Q3(b)</strong> 选项 B 再次原样设坑！）。</li>
            <li><strong>幂集（Power Set）$\mathcal{P}(A)$：</strong> 由 $A$ 的所有子集构成的集合。若 $|A|=n$，则 $|\mathcal{P}(A)| = 2^n$，特别地 $|\mathcal{P}(A \times B)| = 2^{|A|\cdot |B|}$（<strong>2017–18 真题 Q5</strong>）。</li>
            <li><strong>容斥原理（Inclusion-Exclusion）：</strong> 两集合 $|A \cup B| = |A| + |B| - |A \cap B|$，差集基数 $|A \setminus B| = |A| - |A \cap B|$；三集合 $|A \cup B \cup C| = |A|+|B|+|C| - |A\cap B| - |A\cap C| - |B\cap C| + |A\cap B\cap C|$（<strong>2025–26 真题 Q3(b)</strong> 选项 A 故意漏掉 $+|A\cap B\cap C|$）。</li>
            <li><strong>等价关系（Equivalence Relation）：</strong> 需逐一验证自反、对称、传递性。在 $\mathbb{Z}\times\mathbb{Z}^+$ 上验证有理数构造等价关系 $(a,b)\sim(c,d)\iff ad=bc$ 的传递性时，应由 $adf=bcf=bde$ 移项得 $d(af-be)=0$，再利用 $d\in\mathbb{Z}^+$（$d\neq 0$）消去 $d$ 得 $af=be$——切勿直接除以可能为 $0$ 的第一坐标 $c$！</li>
          </ul>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "lec-1-1",
      sourceEn: "Lecture Notes Example 1.2 & Page 5 Footnote 4",
      sourceZh: "讲义例题 1.2（集合元素去重）与第 5 页脚注 4（差集非交换反例）",
      questionEn: String.raw`<p><strong>(a) Example 1.2:</strong> Consider $S = \{1, 11, 2000\}$, $R = \{\text{smiley}, \text{frowny}, 5\}$ and $Q = \{\text{pear, plum, banana, pear}\}$. Do all 3 sets contain the same number of elements?</p>
      <p><strong>(b) Footnote 4 (p. 5):</strong> Provide a concrete counterexample to show that set difference is not commutative, i.e., $A \setminus B \neq B \setminus A$ in general.</p>`,
      questionZh: String.raw`<p><strong>(a) 讲义例 1.2：</strong> 考虑集合 $S = \{1, 11, 2000\}$，$R = \{\text{笑脸}, \text{哭脸}, 5\}$ 以及 $Q = \{\text{pear, plum, banana, pear}\}$。这三个集合包含相同数量的元素吗？</p>
      <p><strong>(b) 第 5 页脚注 4 留白：</strong> 构造一个具体反例证明集合差运算不满足交换律，即一般而言 $A \setminus B \neq B \setminus A$。</p>`,
      solutionEn: String.raw`<p><strong>(a) Yes!</strong> In set notation, repeated elements refer to the exact same member and are ignored:
      $$Q = \{\text{pear, plum, banana, pear}\} = \{\text{pear, plum, banana}\}.$$
      Therefore, $|S| = |R| = |Q| = 3$.</p>
      <p><strong>(b) Counterexample for $A \setminus B \neq B \setminus A$:</strong> Let $A = \{1, 2\}$ and $B = \{2, 3\}$. Then:
      $$A \setminus B = \{x \in A : x \notin B\} = \{1\}, \qquad B \setminus A = \{x \in B : x \notin A\} = \{3\}.$$
      Since $1 \in A \setminus B$ but $1 \notin B \setminus A$, we have $A \setminus B \neq B \setminus A$.</p>`,
      solutionZh: String.raw`<p><strong>(a) 是的，三个集合基数完全相同！</strong> 因为集合中的元素具有互异性，重复列出的 <code>pear</code> 代表同一个元素，自动忽略重复项：
      $$Q = \{\text{pear, plum, banana, pear}\} = \{\text{pear, plum, banana}\}$$
      因此 $|S| = |R| = |Q| = 3$。</p>
      <p><strong>(b) 差集不满足交换律的反例：</strong> 取 $A = \{1, 2\}$，$B = \{2, 3\}$。根据定义 1.15：
      $$A \setminus B = \{x \in A : x \notin B\} = \{1\}, \qquad B \setminus A = \{x \in B : x \notin A\} = \{3\}$$
      显然 $\{1\} \neq \{3\}$，故 $A \setminus B \neq B \setminus A$。（顺便可知：当且仅当 $A = B$ 时才有 $A \setminus B = B \setminus A = \emptyset$。）</p>`,
      keyPointEn: String.raw`When asked for a counterexample in an exam, always pick the simplest possible finite sets (like $\{1\}$ and $\{2\}$) and explicitly compute both LHS and RHS to show they are unequal.`,
      keyPointZh: String.raw`考场举反例技巧：永远挑选最简单的单元素或双元素集合（如 $A=\{1\}, B=\{2\}$），分别算出等号左边（LHS）和右边（RHS），指出二者不相等即可拿满分数。`
    },
    {
      id: "lec-1-2",
      sourceEn: "Lecture Notes Theorem 1.19(ii), Theorem 1.26(ii) & Theorem 1.28(ii) (Practice Exercises)",
      sourceZh: "讲义留白证明全解：定理 1.19(ii) 并集结合律、定理 1.26(ii) 德摩根第二定律、定理 1.28(ii) 并对交分配律",
      questionEn: String.raw`<p>Prove the three statements left as exercises in Chapter 1 of the lecture notes:</p>
      <ol>
        <li><strong>Theorem 1.19(ii):</strong> $A \cup (B \cup C) = (A \cup B) \cup C$</li>
        <li><strong>Theorem 1.26(ii):</strong> $(A \cap B)' = A' \cup B'$</li>
        <li><strong>Theorem 1.28(ii):</strong> $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$</li>
      </ol>`,
      questionZh: String.raw`<p>完整证明讲义第 6、8 页留给读者练习（Left as an exercise）的三个核心集合恒等式：</p>
      <ol>
        <li><strong>定理 1.19(ii)（并集结合律）：</strong> $A \cup (B \cup C) = (A \cup B) \cup C$</li>
        <li><strong>定理 1.26(ii)（德摩根定律之二）：</strong> $(A \cap B)' = A' \cup B'$</li>
        <li><strong>定理 1.28(ii)（并集对交集的分配律）：</strong> $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>1. Proof of Theorem 1.19(ii):</strong> For any $x$, using the associativity of logical 'or' ($\lor$):
      $$\begin{aligned}
      x \in (A \cup B) \cup C &\iff x \in (A \cup B) \text{ or } x \in C &&\text{(by definition of union)} \\
      &\iff (x \in A \text{ or } x \in B) \text{ or } x \in C &&\text{(by definition of union)} \\
      &\iff x \in A \text{ or } (x \in B \text{ or } x \in C) &&\text{(by associativity of 'or')} \\
      &\iff x \in A \text{ or } x \in (B \cup C) &&\text{(by definition of union)} \\
      &\iff x \in A \cup (B \cup C) &&\text{(by definition of union).}
      \end{aligned}$$
      Hence $(A \cup B) \cup C = A \cup (B \cup C)$.</p>
      <p><strong>2. Proof of Theorem 1.26(ii):</strong> For any $x \in U$:
      $$\begin{aligned}
      x \in (A \cap B)' &\iff x \notin (A \cap B) &&\text{(by definition of complement)} \\
      &\iff \text{not }(x \in A \text{ and } x \in B) &&\text{(by definition of intersection)} \\
      &\iff x \notin A \text{ or } x \notin B &&\text{(negation of 'and' is 'or')} \\
      &\iff x \in A' \text{ or } x \in B' &&\text{(by definition of complement)} \\
      &\iff x \in A' \cup B' &&\text{(by definition of union).}
      \end{aligned}$$</p>
      <p><strong>3. Proof of Theorem 1.28(ii):</strong> For any $x$, using distributivity of 'or' over 'and':
      $$\begin{aligned}
      x \in A \cup (B \cap C) &\iff x \in A \text{ or } x \in (B \cap C) \\
      &\iff (x \in A) \text{ or } (x \in B \text{ and } x \in C) \\
      &\iff (x \in A \text{ or } x \in B) \text{ and } (x \in A \text{ or } x \in C) &&\text{(distributivity of 'or' over 'and')} \\
      &\iff (x \in A \cup B) \text{ and } (x \in A \cup C) \\
      &\iff x \in (A \cup B) \cap (A \cup C). \quad \square
      \end{aligned}$$</p>
    <p><strong>Proof check:</strong> Each line is an equivalence for an arbitrary element $x$, so the argument proves both inclusions at once. If you use only $\implies$, you must also prove the reverse inclusion! For complements, fix the same universal set $U$ throughout. Starting from the identity you want to prove and simply arriving at a true statement is insufficient unless every step can be reversed.</p>`,
      solutionZh: String.raw`<p><strong>1. 定理 1.19(ii) 证明：</strong> 对任意元素 $x$，利用逻辑“或（or）”的结合律：
      $$\begin{aligned}
      x \in (A \cup B) \cup C &\iff x \in (A \cup B) \text{ or } x \in C &&\text{（并集定义）} \\
      &\iff (x \in A \text{ or } x \in B) \text{ or } x \in C &&\text{（并集定义）} \\
      &\iff x \in A \text{ or } (x \in B \text{ or } x \in C) &&\text{（逻辑“或”的结合律）} \\
      &\iff x \in A \text{ or } x \in (B \cup C) &&\text{（并集定义）} \\
      &\iff x \in A \cup (B \cup C) &&\text{（并集定义）。}
      \end{aligned}$$
      由集合相等的定义（定义 1.9），$(A \cup B) \cup C = A \cup (B \cup C)$。</p>
      <p><strong>2. 定理 1.26(ii) 证明：</strong> 对任意 $x \in U$：
      $$\begin{aligned}
      x \in (A \cap B)' &\iff x \notin (A \cap B) &&\text{（补集定义）} \\
      &\iff \neg(x \in A \text{ and } x \in B) &&\text{（交集定义）} \\
      &\iff x \notin A \text{ or } x \notin B &&\text{（“不同时属于”等价于“至少不属于其中一个”）} \\
      &\iff x \in A' \text{ or } x \in B' &&\text{（补集定义）} \\
      &\iff x \in A' \cup B' &&\text{（并集定义）。}
      \end{aligned}$$</p>
      <p><strong>3. 定理 1.28(ii) 证明：</strong> 对任意 $x$，利用逻辑“或”对“且”的分配律：
      $$\begin{aligned}
      x \in A \cup (B \cap C) &\iff x \in A \text{ or } x \in (B \cap C) \\
      &\iff (x \in A) \text{ or } (x \in B \text{ and } x \in C) \\
      &\iff (x \in A \text{ or } x \in B) \text{ and } (x \in A \text{ or } x \in C) \\
      &\iff (x \in A \cup B) \text{ and } (x \in A \cup C) \\
      &\iff x \in (A \cup B) \cap (A \cup C). \quad \square
      \end{aligned}$$</p>
    <p><strong>证明自检：</strong> 上述每一行都是对任意元素 $x$ 成立的等价变形，因此已经同时证明了两个包含方向。若推导中只用了 $\implies$，就必须另证反向包含！涉及补集时，前后必须使用同一个全集 $U$。从待证等式出发算到一个真命题，只有在每一步都可逆时才能倒过来组成证明，不能默认待证结论已经成立。</p>`,
      keyPointEn: String.raw`Notice how every proof in Chapter 1 follows the exact same 3-step rhythm: (1) Unpack set notation into logical 'and'/'or'/'not', (2) Apply propositional logic laws, (3) Repack back into set notation!`,
      keyPointZh: String.raw`核心套路总结：第一章所有集合恒等式的证明都是三步曲——① 按定义把 $\cap, \cup, '$ 翻译成逻辑词 and / or / not；② 用逻辑运算律变形；③ 重新打包回集合符号！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Cartesian Products, Tuple Powers & Set Differences",
      titleZh: "考法一：笛卡尔积、多元组记号与集合差的基数计算与反例",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2017–18 Q5 &amp; Q8</strong>, <strong>2019–20 Q6 Feedback</strong>, and <strong>2025–26 Q3(b)</strong>! Examiners test $|(A \cup B) \times C|$ and $|(A \times C) \setminus (B \times D)| = |A||C| - |A \cap B||C \cap D|$ (warning: $(A \times C) \setminus (B \times D) \neq (A \setminus B) \times (C \setminus D)$!), as well as distinguishing Cartesian powers $A^n = \{(a_1,\dots,a_n): a_i \in A\}$ from $\{a^n : a \in A\}$.`,
      descZh: String.raw`<strong>2017–18 真题 Q5 &amp; Q8</strong>、<strong>2019–20 考官反馈 Q6</strong> 与 <strong>2025–26 真题 Q3(b)</strong> 反复考察！既考差集与笛卡尔积复合基数黄金公式 $|(A \times C) \setminus (B \times D)| = |A||C| - |A \cap B||C \cap D|$（切忌误写为 $(A \setminus B) \times (C \setminus D)$），又考 $A^n = \{(a_1,\dots,a_n): a_i \in A\}$ 与元素幂集合 $\{a^n : a \in A\}$ 的符号辨析。`
    },
    {
      titleEn: "Pattern 2: Equivalence Relations & Examiner Proof Traps",
      titleZh: "考法二：等价关系三要素证明与历年考官反馈高频陷阱",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2017–18 Q3, 2019–20 Q7 &amp; Q11, 2020–21 Q2(b),(d), 2021–22 Q2(b),(d), 2024–25 Q3(b), 2025–26 Q3(b)</strong>! Know Reflexive/Symmetric/Transitive and $[x]_\sim = [y]_\sim \iff x \sim y$. Key examiner traps: (1) <em>not reflexive</em> ($\exists x: x\not\sim x$) vs <em>irreflexive</em> ($\forall x: x\not\sim x$, 2019–20 Q7); (2) in 2020–21 Q2(b), prove reflexivity from totality by setting $y=x$ rather than assuming $\exists y: x\sim_R y$; (3) in 2021–22 Q2(d), test $z=x$ when checking transitivity on graphs.`,
      descZh: String.raw`<strong>2017–18 Q3、2019–20 Q7 &amp; Q11、2020–21 Q2(b),(d)、2021–22 Q2(b),(d)、2024–25 Q3(b)、2025–26 Q3(b)</strong> 连续命题！除熟练掌握自反/对称/传递及 $[x]_\sim = [y]_\sim \iff x \sim y$ 外，务必警惕三大考官扣分点：① <strong>不自反</strong>（$\exists x, x\not\sim x$）$\neq$ <strong>反自反</strong>（$\forall x, x\not\sim x$，2019–20 Q7）；② 2020–21 Q2(b) 证自反性须在完全性中令 $y=x$，不可凭空假设存在 $y$ 使 $x\sim_R y$；③ 2021–22 Q2(d) 图边关系检验传递性时须考虑 $z=x$ 的回路情形。`
    },
    {
      titleEn: "Pattern 3: Inclusion-Exclusion & Countability Proofs (2017–26 Extension)",
      titleZh: "考法三：容斥原理辨析与可数无穷集证明（2017–26 历年拓展）",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>2017–18 Q8, 2021–22 Q2(a), 2022–23 Q2(b), 2025–26 Q3(b),(c)</strong> (countability is a legacy <em>Algebra &amp; Combinatorics</em> extension to Ch 1 functions). Watch out for 3-set Inclusion-Exclusion missing $+|A \cap B \cap C|$, and avoid examiner-flagged countability errors: forgetting $0 \in X$ when defining a bijection onto $\{0\} \cup \{\pi/n : n \in \mathbb{N}^+\}$, dividing by $n=0$, claiming $\pi \in \mathbb{Q}$ (2021–22 Q2(a)), or omitting steps in the lowest-terms injection $\mathbb{Q} \hookrightarrow \mathbb{Z} \times \mathbb{Z}$ (2025–26 Q3(c)).`,
      descZh: String.raw`<strong>2017–18 Q8、2021–22 Q2(a)、2022–23 Q2(b)、2025–26 Q3(b),(c)</strong> 高频考察（可数性属旧版《代数与组合》基于第 1 章映射的经典拓展）！注意三集合容斥原理末尾的 $+|A\cap B\cap C|$，并避开考官点名的四大可数性失分点：构造双射到 $\{0\}\cup\{\pi/n : n\in\mathbb{N}^+\}$ 时漏掉元素 $0$、出现除以 $n=0$、误称 $\pi\in\mathbb{Q}$（2021–22 Q2(a)），或证 $\mathbb{Q}$ 可数无穷时只答“Yes”而跳步漏证既约分数单射（2025–26 Q3(c)）。`
    }
  ],
  practiceQuestions: []
};

CourseHub.data("j1ac").ch1.practiceQuestions = [
  {
    id: "q-ch1-1",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "2017-18 Exam Q5 & 2019-20 Exam Q6 Feedback",
    sourceTagZh: "2017-18 真题 Q5 & 2019-20 考官反馈 Q6",
    questionEn: String.raw`<p>(a) State the <em>inclusion-exclusion</em> and <em>product</em> rules for two finite sets. [3]</p>
    <p>(b) Let $A, B, C, D$ be finite sets with cardinalities $a, b, c, d$ respectively, and define $m := |A \cap B|$ and $n := |C \cap D|$. Give formulas for the cardinalities of the following sets in terms of $a, b, c, d, m, n$:</p>
    <p>(i) $\mathcal{P}(A \times B)$ [2] &nbsp;&nbsp; (ii) $(A \cup B) \times C$ [3] &nbsp;&nbsp; (iii) $(A \times C) \setminus (B \times D)$ [4]</p>`,
    questionZh: String.raw`<p>(a) 叙述两个有限集合的<strong>容斥原理（Inclusion-Exclusion Rule）</strong>与<strong>乘法法则（Product Rule）</strong>。 [3分]</p>
    <p>(b) 设 $A, B, C, D$ 为有限集，基数分别为 $a, b, c, d$，且记 $m := |A \cap B|,\; n := |C \cap D|$。用 $a, b, c, d, m, n$ 给出以下集合基数的表达式：</p>
    <p>(i) $\mathcal{P}(A \times B)$ [2分] &nbsp;&nbsp; (ii) $(A \cup B) \times C$ [3分] &nbsp;&nbsp; (iii) $(A \times C) \setminus (B \times D)$ [4分]</p>`,
    hintEn: String.raw`For (iii), DO NOT write $(a-m)(c-n)$! First find $(A \times C) \cap (B \times D) = (A \cap B) \times (C \cap D)$, then use $|X \setminus Y| = |X| - |X \cap Y|$.`,
    hintZh: String.raw`第 (iii) 问千万不要写成 $(a-m)(c-n)$！先利用 $(A \times C) \cap (B \times D) = (A \cap B) \times (C \cap D)$，再用差集基数公式 $|X \setminus Y| = |X| - |X \cap Y|$。`,
    answerShortEn: String.raw`(i) $2^{ab}$, (ii) $(a + b - m)c$, (iii) $ac - mn$`,
    answerShortZh: String.raw`(i) $2^{ab}$，(ii) $(a + b - m)c$，(iii) $ac - mn$`,
    solutionEn: String.raw`<p><strong>(a)</strong> For any two finite sets $X$ and $Y$:</p>
    <ul>
      <li><strong>Inclusion-Exclusion Rule:</strong> $|X \cup Y| = |X| + |Y| - |X \cap Y|$.</li>
      <li><strong>Product Rule:</strong> $|X \times Y| = |X| \cdot |Y|$.</li>
    </ul>
    <p><strong>(b)(i)</strong> By the product rule, $|A \times B| = |A||B| = ab$. Since the power set $\mathcal{P}(S)$ of a finite set $S$ has cardinality $2^{|S|}$, we have $|\mathcal{P}(A \times B)| = 2^{ab}$.</p>
    <p><strong>(b)(ii)</strong> By inclusion-exclusion, $|A \cup B| = |A| + |B| - |A \cap B| = a + b - m$. By the product rule, $|(A \cup B) \times C| = |A \cup B| \cdot |C| = (a + b - m)c$.</p>
    <p><strong>(b)(iii)</strong> Notice that an ordered pair $(x,y)$ belongs to both $A \times C$ and $B \times D$ iff $x \in A \cap B$ and $y \in C \cap D$. Thus:
    $$(A \times C) \cap (B \times D) = (A \cap B) \times (C \cap D).$$
    Therefore, $|(A \times C) \setminus (B \times D)| = |A \times C| - |(A \cap B) \times (C \cap D)| = ac - mn$.</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 对任意两个有限集 $X, Y$：</p>
    <ul>
      <li><strong>容斥原理：</strong> $|X \cup Y| = |X| + |Y| - |X \cap Y|$。</li>
      <li><strong>笛卡尔积乘法法则：</strong> $|X \times Y| = |X| \cdot |Y|$。</li>
    </ul>
    <p><strong>(b)(i)</strong> 由乘法法则知 $|A \times B| = ab$。因为有限集 $S$ 的幂集元素个数为 $2^{|S|}$，故 $|\mathcal{P}(A \times B)| = 2^{ab}$。</p>
    <p><strong>(b)(ii)</strong> 由容斥原理，$|A \cup B| = a + b - m$，再由乘法法则得 $|(A \cup B) \times C| = |A \cup B| \cdot |C| = (a + b - m)c$。</p>
    <p><strong>(b)(iii)</strong> 任取有序对 $(x,y)$，它同时属于 $A \times C$ 与 $B \times D$ 当且仅当 $x \in A \cap B$ 且 $y \in C \cap D$，即：
    $$(A \times C) \cap (B \times D) = (A \cap B) \times (C \cap D).$$
    利用差集公式 $|X \setminus Y| = |X| - |X \cap Y|$，得 $|(A \times C) \setminus (B \times D)| = |A \times C| - |A \cap B||C \cap D| = ac - mn$。</p>`
  },
  {
    id: "q-ch1-2",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Selected & Adapted from 2025-26 Exam Q3(b) [6] (Sets, Relations & Countability)",
    sourceTagZh: "节选改编自 2025-26 真题 Q3(b) [6分]（集合、等价关系与可数性辨析）",
    questionEn: String.raw`<p>Determine which of the following four statements (selected from the seven options A–G in 2025–26 Exam Q3(b) [6], where the exam asked to pick the two true statements without justification) are <strong>True</strong> and which are <strong>False</strong>, explaining why:</p>
    <ol>
      <li>For three finite sets $A, B, C$, inclusion-exclusion says $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C|$.</li>
      <li>If $\sim$ is an equivalence relation on $X$, then $x \sim y$ if and only if $[x]_\sim = [y]_\sim$.</li>
      <li>A set $X$ is countable if and only if there exists an injection $f: X \to \mathbb{N}^+$.</li>
      <li>The closed interval $[0, 1]$ is countable.</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列节选自 2025–26 期末真题第 3(b) 题 [6分]（原卷共 A–G 七个命题，要求无需理由选出仅有的两个真命题；此处节选 A, E, F, G 四项供辨析训练）的四个命题的<strong>真假（True / False）</strong>并说明理由：</p>
    <ol>
      <li>对任意三个有限集 $A, B, C$，容斥原理为 $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C|$。</li>
      <li>若 $\sim$ 是等价关系，则 $x \sim y$ 当且仅当等价类 $[x]_\sim = [y]_\sim$。</li>
      <li>集合 $X$ 是可数集（Countable）当且仅当存在单射（Injection）$f: X \to \mathbb{N}^+$。</li>
      <li>闭区间 $[0, 1]$ 是可数集。</li>
    </ol>`,
    hintEn: String.raw`Check what happens to an element in $A \cap B \cap C$ in statement 1!`,
    hintZh: String.raw`检查命题 1 中同时属于 $A \cap B \cap C$ 的元素被加了几次、减了几次！`,
    answerShortEn: String.raw`1: False, 2: True, 3: True, 4: False`,
    answerShortZh: String.raw`1：假（False），2：真（True），3：真（True），4：假（False）`,
    solutionEn: String.raw`<ol>
      <li><strong>False:</strong> It is missing $+ |A \cap B \cap C|$ at the end! Counterexample: Let $A = B = C = \{1\}$. Then LHS $= 1$, while RHS $= 1+1+1-1-1-1 = 0 \neq 1$.</li>
      <li><strong>True:</strong> This is a fundamental property of equivalence classes (see also Lemma 6.24(a) in the lecture notes).</li>
      <li><strong>True:</strong> By definition, a set $X$ is countable (either finite or countably infinite) iff it has the same cardinality as a subset of $\mathbb{N}^+$, i.e., there exists an injective map $X \to \mathbb{N}^+$.</li>
      <li><strong>False:</strong> By Cantor's diagonal argument, $[0, 1]$ is uncountable.</li>
    </ol>`,
    solutionZh: String.raw`<ol>
      <li><strong>False（假）：</strong> 漏掉了最后一项 $+ |A \cap B \cap C|$！反例：取 $A = B = C = \{1\}$，则左式 $|A\cup B\cup C| = 1$，而右式 $= 1+1+1-1-1-1 = 0 \neq 1$。</li>
      <li><strong>True（真）：</strong> 这是等价类的核心性质（对应讲义引理 6.24(a) 同余类相等充要条件）。</li>
      <li><strong>True（真）：</strong> 可数集（含有限集与可数无穷集）等价于能与正整数集 $\mathbb{N}^+$ 的某个子集建立双射，即存在单射 $f: X \to \mathbb{N}^+$。</li>
      <li><strong>False（假）：</strong> 由康托尔对角线法（Cantor's diagonal argument）可知闭区间 $[0,1]$ 是不可数无穷集。</li>
    </ol>`
  },
  {
    id: "q-ch1-3",
    type: "tf",
    difficulty: "easy",
    sourceTagEn: "Lecture Notes Example 1.10 & Section 1.5 Extension",
    sourceTagZh: "讲义例 1.10 与 1.5 节空集嵌套辨析",
    questionEn: String.raw`<p>Determine whether each of the following is True or False. Justify your answer:</p>
    <p>(i) $\emptyset \in \{\emptyset\}$ &nbsp;&nbsp; (ii) $\emptyset \subseteq \{\emptyset\}$ &nbsp;&nbsp; (iii) $\{3\} \in \{1, 2, 3\}$ &nbsp;&nbsp; (iv) $|\{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\}| = 3$</p>`,
    questionZh: String.raw`<p>判断下列各式的真假并简要说明理由：</p>
    <p>(i) $\emptyset \in \{\emptyset\}$ &nbsp;&nbsp; (ii) $\emptyset \subseteq \{\emptyset\}$ &nbsp;&nbsp; (iii) $\{3\} \in \{1, 2, 3\}$ &nbsp;&nbsp; (iv) $|\{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\}| = 3$</p>`,
    hintEn: String.raw`Strip the outer curly braces $\{ \}$ of the right-hand set to see its elements!`,
    hintZh: String.raw`剥掉右边集合最外层的花括号 $\{ \}$，看看里面的直接元素是什么！`,
    answerShortEn: String.raw`(i) True, (ii) True, (iii) False, (iv) True`,
    answerShortZh: String.raw`(i) 真，(ii) 真，(iii) 假，(iv) 真`,
    solutionEn: String.raw`<ol>
      <li><strong>(i) True:</strong> The set $\{\emptyset\}$ has one element, and that element is $\emptyset$.</li>
      <li><strong>(ii) True:</strong> The empty set $\emptyset$ is a subset of <em>every</em> set ($\forall x, x \in \emptyset \implies x \in A$ holds vacuously).</li>
      <li><strong>(iii) False:</strong> The elements of $\{1, 2, 3\}$ are the numbers $1, 2, 3$, not the set $\{3\}$. Note that $3 \in \{1, 2, 3\}$ and $\{3\} \subseteq \{1, 2, 3\}$, but $\{3\} \notin \{1, 2, 3\}$.</li>
      <li><strong>(iv) True:</strong> The three elements $\emptyset$ (cardinality 0), $\{\emptyset\}$ (cardinality 1), and $\{\emptyset, \{\emptyset\}\}$ (cardinality 2) have different cardinalities, so they are pairwise distinct! Thus the outer set has 3 elements.</li>
    </ol>`,
    solutionZh: String.raw`<ol>
      <li><strong>(i) True（真）：</strong> 把 $\{\emptyset\}$ 最外层花括号剥掉，里面的唯一元素正是 $\emptyset$，故 $\emptyset \in \{\emptyset\}$。</li>
      <li><strong>(ii) True（真）：</strong> 空集 $\emptyset$ 是任何集合的子集。</li>
      <li><strong>(iii) False（假）：</strong> $\{1, 2, 3\}$ 的元素是数字 $1, 2, 3$，不包含集合 $\{3\}$ 作为元素。正确写法是 $3 \in \{1, 2, 3\}$ 或 $\{3\} \subseteq \{1, 2, 3\}$。</li>
      <li><strong>(iv) True（真）：</strong> 这三个元素本身的基数分别为 $0, 1, 2$，因此它们两两互不相同，外层集合共有 $3$ 个元素。</li>
    </ol>`
  },
  {
    id: "q-ch1-4",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "2019-20 Exam Q6 Feedback Trap",
    sourceTagZh: "2019-20 考官反馈 Q6 笛卡尔积与差集反例",
    questionEn: String.raw`<p>Let $A, B, C, D$ be sets. Determine whether each statement is True or False (prove if True, give a counterexample if False):</p>
    <p>(i) $A \times (B \cup C) = (A \times B) \cup (A \times C)$</p>
    <p>(ii) $(A \times C) \setminus (B \times D) = (A \setminus B) \times (C \setminus D)$</p>`,
    questionZh: String.raw`<p>设 $A, B, C, D$ 为任意集合。判断下列命题真假（若为真请给出证明，若为假请给出具体反例）：</p>
    <p>(i) $A \times (B \cup C) = (A \times B) \cup (A \times C)$</p>
    <p>(ii) $(A \times C) \setminus (B \times D) = (A \setminus B) \times (C \setminus D)$</p>`,
    hintEn: String.raw`For (ii), try $A = B = \{1\}$, $C = \{1, 2\}$, $D = \{1\}$.`,
    hintZh: String.raw`对于 (ii)，试取 $A = B = \{1\}$，$C = \{1, 2\}$，$D = \{1\}$ 算算看！`,
    answerShortEn: String.raw`(i) True, (ii) False`,
    answerShortZh: String.raw`(i) 真（True），(ii) 假（False）`,
    solutionEn: String.raw`<p><strong>(i) True. Proof:</strong> For any ordered pair $(x,y)$:
    $$\begin{aligned}
    (x,y) \in A \times (B \cup C) &\iff x \in A \text{ and } y \in (B \cup C) \\
    &\iff x \in A \text{ and } (y \in B \text{ or } y \in C) \\
    &\iff (x \in A \text{ and } y \in B) \text{ or } (x \in A \text{ and } y \in C) \\
    &\iff (x,y) \in (A \times B) \text{ or } (x,y) \in (A \times C) \\
    &\iff (x,y) \in (A \times B) \cup (A \times C).
    \end{aligned}$$</p>
    <p><strong>(ii) False! Counterexample:</strong> Let $A = \{1\}, B = \{1\}, C = \{1, 2\}, D = \{1\}$. Then:
    <ul>
      <li>$\text{LHS} = (A \times C) \setminus (B \times D) = \{(1,1), (1,2)\} \setminus \{(1,1)\} = \{(1,2)\} \neq \emptyset$.</li>
      <li>$\text{RHS} = (A \setminus B) \times (C \setminus D) = \emptyset \times \{2\} = \emptyset$.</li>
    </ul>
    Since $\{(1,2)\} \neq \emptyset$, the statement is False! (Note: however, $A \times (C \setminus D) = (A \times C) \setminus (A \times D)$ is true when the first set is identical.)</p>
    <p><strong>Why the tempting rule fails:</strong> For $(x,y)\in A\times C$, not belonging to $B\times D$ means $x\notin B$ <em>or</em> $y\notin D$, not necessarily both. The correct identity is $$ (A\times C)\setminus(B\times D)=((A\setminus B)\times C)\cup(A\times(C\setminus D)). $$ The two sets on the right may overlap; this identity does not say that their cardinalities can simply be added. In the counterexample, the single pair $(1,2)$ belongs to the left-hand side but not the proposed right-hand side, which is enough to disprove equality.</p>`,
    solutionZh: String.raw`<p><strong>(i) True（真）。证明：</strong> 对任意有序对 $(x,y)$：
    $$\begin{aligned}
    (x,y) \in A \times (B \cup C) &\iff x \in A \text{ and } y \in (B \cup C) \\
    &\iff x \in A \text{ and } (y \in B \text{ or } y \in C) \\
    &\iff (x \in A \text{ and } y \in B) \text{ or } (x \in A \text{ and } y \in C) \\
    &\iff (x,y) \in (A \times B) \cup (A \times C).
    \end{aligned}$$</p>
    <p><strong>(ii) False（假）！具体反例：</strong> 取 $A = \{1\},\; B = \{1\},\; C = \{1, 2\},\; D = \{1\}$。则：
    <ul>
      <li>左式 $\text{LHS} = (A \times C) \setminus (B \times D) = \{(1,1), (1,2)\} \setminus \{(1,1)\} = \{(1,2)\}$；</li>
      <li>右式 $\text{RHS} = (A \setminus B) \times (C \setminus D) = \emptyset \times \{2\} = \emptyset$。</li>
    </ul>
    因为 $\{(1,2)\} \neq \emptyset$，故原式不成立！（直观原因：点 $(x,y)$ 不在矩形 $B \times D$ 中，只需横坐标不在 $B$ <strong>或</strong>纵坐标不在 $D$ 即可，无需横纵坐标同时不在 $B$ 和 $D$ 中！）</p>
    <p><strong>为什么不能“逐个坐标作差”？</strong> 对于 $(x,y)\in A\times C$，它不属于 $B\times D$，只要求 $x\notin B$ <strong>或</strong> $y\notin D$，而非两者同时成立。正确恒等式为 $$ (A\times C)\setminus(B\times D)=((A\setminus B)\times C)\cup(A\times(C\setminus D)). $$ 右侧两个集合可能重叠，不能据此直接把它们的元素个数相加。上面的反例只需指出 $(1,2)$ 在左侧却不在题目给出的右侧，就足以推翻集合相等的断言！</p>`
  },
  {
    id: "q-ch1-5",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Set Difference & De Morgan Extension",
    sourceTagZh: "集合差运算的德摩根定律证明",
    questionEn: String.raw`<p>For any sets $A, B, C$, prove carefully using definitions that:</p>
    <p>(i) $A \setminus (B \cup C) = (A \setminus B) \cap (A \setminus C)$</p>
    <p>(ii) $A \setminus (B \cap C) = (A \setminus B) \cup (A \setminus C)$</p>`,
    questionZh: String.raw`<p>设 $A, B, C$ 为任意集合，根据集合运算定义严格证明：</p>
    <p>(i) $A \setminus (B \cup C) = (A \setminus B) \cap (A \setminus C)$</p>
    <p>(ii) $A \setminus (B \cap C) = (A \setminus B) \cup (A \setminus C)$</p>`,
    hintEn: String.raw`Write $x \in A \setminus X \iff x \in A \text{ and } x \notin X$, or work inside $U = A \cup B \cup C$ using $A \setminus X = A \cap X'$.`,
    hintZh: String.raw`可将 $x \in A \setminus X$ 展开为 $x \in A \text{ and } x \notin X$，或者利用 $A \setminus X = A \cap X'$ 结合德摩根定律与分配律！`,
    answerShortEn: String.raw`Unpack definitions of $\setminus, \cup, \cap$ and apply De Morgan's Laws.`,
    answerShortZh: String.raw`按差集、并集、交集定义展开并应用德摩根定律与分配律。`,
    solutionEn: String.raw`<p><strong>(i) Proof:</strong> For any $x$:
    $$\begin{aligned}
    x \in A \setminus (B \cup C) &\iff x \in A \text{ and } x \notin (B \cup C) \\
    &\iff x \in A \text{ and } (x \notin B \text{ and } x \notin C) \\
    &\iff (x \in A \text{ and } x \notin B) \text{ and } (x \in A \text{ and } x \notin C) \\
    &\iff x \in (A \setminus B) \text{ and } x \in (A \setminus C) \\
    &\iff x \in (A \setminus B) \cap (A \setminus C).
    \end{aligned}$$</p>
    <p><strong>(ii) Proof:</strong> For any $x$:
    $$\begin{aligned}
    x \in A \setminus (B \cap C) &\iff x \in A \text{ and } x \notin (B \cap C) \\
    &\iff x \in A \text{ and } (x \notin B \text{ or } x \notin C) \\
    &\iff (x \in A \text{ and } x \notin B) \text{ or } (x \in A \text{ and } x \notin C) \\
    &\iff x \in (A \setminus B) \cup (A \setminus C). \quad \square
    \end{aligned}$$</p>`,
    solutionZh: String.raw`<p><strong>(i) 证明：</strong> 任取 $x$：
    $$\begin{aligned}
    x \in A \setminus (B \cup C) &\iff x \in A \text{ and } x \notin (B \cup C) &&\text{（差集定义）} \\
    &\iff x \in A \text{ and } (x \notin B \text{ and } x \notin C) &&\text{（并集否定）} \\
    &\iff (x \in A \text{ and } x \notin B) \text{ and } (x \in A \text{ and } x \notin C) &&\text{（逻辑“且”的幂等与结合律）} \\
    &\iff x \in (A \setminus B) \text{ and } x \in (A \setminus C) &&\text{（差集定义）} \\
    &\iff x \in (A \setminus B) \cap (A \setminus C) &&\text{（交集定义）。}
    \end{aligned}$$</p>
    <p><strong>(ii) 证明：</strong> 任取 $x$：
    $$\begin{aligned}
    x \in A \setminus (B \cap C) &\iff x \in A \text{ and } x \notin (B \cap C) \\
    &\iff x \in A \text{ and } (x \notin B \text{ or } x \notin C) \\
    &\iff (x \in A \text{ and } x \notin B) \text{ or } (x \in A \text{ and } x \notin C) &&\text{（“且”对“或”的分配律）} \\
    &\iff x \in (A \setminus B) \cup (A \setminus C). \quad \square
    \end{aligned}$$</p>`
  },
  {
    id: "q-ch1-6",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Power Set Operations (High-Freq Proof/Counterexample)",
    sourceTagZh: "幂集与交并集关系辨析（经典证明与反例题）",
    questionEn: String.raw`<p>For any sets $A$ and $B$, let $\mathcal{P}(A)$ denote the power set of $A$ (the set of all subsets of $A$). Determine whether each of the following is True or False (prove if True, give a counterexample if False):</p>
    <p>(i) $\mathcal{P}(A \cap B) = \mathcal{P}(A) \cap \mathcal{P}(B)$</p>
    <p>(ii) $\mathcal{P}(A \cup B) = \mathcal{P}(A) \cup \mathcal{P}(B)$</p>`,
    questionZh: String.raw`<p>对任意集合 $A, B$，记 $\mathcal{P}(A)$ 为 $A$ 的幂集（即 $A$ 的所有子集构成的集合）。判断下列两式真假（真则证明，假则举反例）：</p>
    <p>(i) $\mathcal{P}(A \cap B) = \mathcal{P}(A) \cap \mathcal{P}(B)$</p>
    <p>(ii) $\mathcal{P}(A \cup B) = \mathcal{P}(A) \cup \mathcal{P}(B)$</p>`,
    hintEn: String.raw`Remember: $X \in \mathcal{P}(S) \iff X \subseteq S$. For (ii), try $A = \{1\}$ and $B = \{2\}$. Is $\{1, 2\}$ in $\mathcal{P}(A) \cup \mathcal{P}(B)$?`,
    hintZh: String.raw`牢记幂集核心转化：$X \in \mathcal{P}(S) \iff X \subseteq S$。对于 (ii)，取 $A=\{1\}, B=\{2\}$，看看 $\{1,2\}$ 在不在右边！`,
    answerShortEn: String.raw`(i) True, (ii) False (only $\mathcal{P}(A) \cup \mathcal{P}(B) \subseteq \mathcal{P}(A \cup B)$ holds)`,
    answerShortZh: String.raw`(i) 真（True），(ii) 假（False，反例 $A=\{1\}, B=\{2\}$）`,
    solutionEn: String.raw`<p><strong>(i) True! Proof:</strong> For any set $X$:
    $$\begin{aligned}
    X \in \mathcal{P}(A \cap B) &\iff X \subseteq A \cap B \\
    &\iff (\forall x \in X, x \in A \text{ and } x \in B) \\
    &\iff (X \subseteq A) \text{ and } (X \subseteq B) \\
    &\iff X \in \mathcal{P}(A) \text{ and } X \in \mathcal{P}(B) \iff X \in \mathcal{P}(A) \cap \mathcal{P}(B).
    \end{aligned}$$</p>
    <p><strong>(ii) False! Counterexample:</strong> Let $A = \{1\}$ and $B = \{2\}$. Then $A \cup B = \{1, 2\}$, so:
    $$\mathcal{P}(A \cup B) = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\} \quad (\text{size } 4),$$
    whereas $\mathcal{P}(A) \cup \mathcal{P}(B) = \{\emptyset, \{1\}\} \cup \{\emptyset, \{2\}\} = \{\emptyset, \{1\}, \{2\}\}$ (size 3). Since $\{1, 2\} \notin \mathcal{P}(A) \cup \mathcal{P}(B)$, they are not equal.</p>`,
    solutionZh: String.raw`<p><strong>(i) True（真）！证明：</strong> 任取集合 $X$：
    $$X \in \mathcal{P}(A \cap B) \iff X \subseteq A \cap B \iff (X \subseteq A \text{ 且 } X \subseteq B) \iff X \in \mathcal{P}(A) \text{ 且 } X \in \mathcal{P}(B) \iff X \in \mathcal{P}(A) \cap \mathcal{P}(B).$$</p>
    <p><strong>(ii) False（假）！反例：</strong> 取 $A = \{1\},\; B = \{2\}$。则 $A \cup B = \{1, 2\}$：
    <ul>
      <li>左式 $\mathcal{P}(A \cup B) = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$（含 4 个子集）；</li>
      <li>右式 $\mathcal{P}(A) \cup \mathcal{P}(B) = \{\emptyset, \{1\}\} \cup \{\emptyset, \{2\}\} = \{\emptyset, \{1\}, \{2\}\}$（仅含 3 个子集，缺少跨集合子集 $\{1, 2\}$）。</li>
    </ul>
    故 $\mathcal{P}(A \cup B) \neq \mathcal{P}(A) \cup \mathcal{P}(B)$。</p>`
  },
  {
    id: "q-ch1-7",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Lecture Notes Section 1.9 (Binary Relations & Functions)",
    sourceTagZh: "讲义 1.9 节二元关系与函数判定",
    questionEn: String.raw`<p>Let $X = \{1, 2, 3\}$ and $Y = \{a, b, c\}$. Determine which of the following subsets of $X \times Y$ define a function $f: X \to Y$ according to Definition 1.32, and justify your answer:</p>
    <p>(i) $R_1 = \{(1,a), (2,b)\}$ &nbsp;&nbsp; (ii) $R_2 = \{(1,a), (2,b), (3,c), (1,b)\}$ &nbsp;&nbsp; (iii) $R_3 = \{(1,a), (2,a), (3,a)\}$</p>`,
    questionZh: String.raw`<p>设 $X = \{1, 2, 3\}$，$Y = \{a, b, c\}$。根据讲义定义 1.32，判断以下 $X \times Y$ 的子集哪些定义了从 $X$ 到 $Y$ 的函数 $f: X \to Y$，并说明理由：</p>
    <p>(i) $R_1 = \{(1,a), (2,b)\}$ &nbsp;&nbsp; (ii) $R_2 = \{(1,a), (2,b), (3,c), (1,b)\}$ &nbsp;&nbsp; (iii) $R_3 = \{(1,a), (2,a), (3,a)\}$</p>`,
    hintEn: String.raw`Check the two conditions of Definition 1.32(b): (1) Every $x \in X$ appears at least once; (2) No $x \in X$ appears with two different $y$'s.`,
    hintZh: String.raw`逐一核对定义 1.32(b) 的两条标准：① $X$ 中每个元素都必须出现；② 同一个 $x$ 不能对应两个不同的 $y$。`,
    answerShortEn: String.raw`Only $R_3$ defines a function ($R_1$ fails totality for $x=3$; $R_2$ fails uniqueness at $x=1$).`,
    answerShortZh: String.raw`仅有 $R_3$ 是函数（$R_1$ 漏了 $x=3$；$R_2$ 中 $x=1$ 对应了两个不同值）。`,
    solutionEn: String.raw`<ul>
      <li><strong>(i) Not a function:</strong> Fails the first condition of Definition 1.32(b) ($\forall x \in X, \exists y \in Y: (x,y) \in R_1$), because for $x = 3 \in X$, there is no $y \in Y$ with $(3,y) \in R_1$.</li>
      <li><strong>(ii) Not a function:</strong> Fails the second condition of Definition 1.32(b) (uniqueness), because $(1,a) \in R_2$ and $(1,b) \in R_2$ with $a \neq b$.</li>
      <li><strong>(iii) Defines a function:</strong> Every $x \in \{1, 2, 3\}$ appears in a unique pair $(x, a) \in R_3$. (This is the constant function $f(1)=f(2)=f(3)=a$; multiple inputs can share the same output!)</li>
    </ul>
    <p><strong>Translate the definition before testing:</strong> Existence means $\forall x\in X\;\exists y\in Y:(x,y)\in R$; the choice of $y$ may depend on $x$. Uniqueness means that for a fixed input $x$, $(x,y_1),(x,y_2)\in R$ forces $y_1=y_2$. It does not require different inputs to have different outputs, and it does not require every element of $Y$ to occur. Thus $R_3$ is valid even though only $a$ is used.</p>`,
    solutionZh: String.raw`<ul>
      <li><strong>(i) 不是函数：</strong> 违反定义 1.32(b) 第一条（存在性），因为 $3 \in X$ 没有任何对应的 $(3,y) \in R_1$。</li>
      <li><strong>(ii) 不是函数：</strong> 违反定义 1.32(b) 第二条（唯一性），因为 $(1,a) \in R_2$ 且 $(1,b) \in R_2$，但 $a \neq b$（一对多）。</li>
      <li><strong>(iii) 是函数：</strong> $X$ 中每个元素 $1,2,3$ 都有且仅有一个对应的 $y=a$（常值函数 $f(1)=f(2)=f(3)=a$，函数完全允许多对一！）。</li>
    </ul>
    <p><strong>先翻译定义，再逐项核对：</strong> 存在性写成 $\forall x\in X\;\exists y\in Y:(x,y)\in R$，这里的 $y$ 可以随着 $x$ 改变。唯一性则是固定同一个输入 $x$ 后，若 $(x,y_1),(x,y_2)\in R$，必须有 $y_1=y_2$。它既不要求不同输入对应不同输出，也不要求 $Y$ 的每个元素都被用到，所以只输出 $a$ 的 $R_3$ 完全符合定义！</p>`
  },
  {
    id: "q-ch1-8",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2021-22 Exam Q2(b) [7] (Equivalence Relations on Finite Sets)",
    sourceTagZh: "2021-22 真题 Q2(b) [7分]（有限集上的等价关系构造与计数）",
    questionEn: String.raw`<p>(i) Let $X$ be a finite set and let $A \subseteq X$ have at least 2 elements. Define the relation $\sim_A$ on $X$ by: for all $x, y \in X$, $x \sim_A y$ if and only if either $x = y$, or $x, y \in A$. Prove that $\sim_A$ is an equivalence relation and $A$ is the unique equivalence class of size strictly greater than 1.</p>
    <p>(ii) Let $n \ge 2$ be an integer. Use (i) to show there are at least $2^n - n - 1$ equivalence relations on an $n$-element set. <em>[7 marks total for (i)–(ii) in original paper]</em></p>`,
    questionZh: String.raw`<p>(i) 设 $X$ 为有限集，子集 $A \subseteq X$ 至少包含 2 个元素。在 $X$ 上定义关系 $\sim_A$：对任意 $x, y \in X$，$x \sim_A y$ 当且仅当 $x = y$ 或 $x, y \in A$。证明 $\sim_A$ 是等价关系，且 $A$ 是唯一一个元素个数严格大于 1 的等价类。</p>
    <p>(ii) 设整数 $n \ge 2$。利用 (i) 证明：在含有 $n$ 个元素的集合上，至少存在 $2^n - n - 1$ 个不同的等价关系。<em>[原卷 (i)–(ii) 合占 7 分]</em></p>`,
    hintEn: String.raw`For (ii), count how many subsets $A \subseteq X$ have $|A| \ge 2$: total subsets $2^n$ minus empty set (1) minus singletons ($n$).`,
    hintZh: String.raw`对于 (ii)，计算满足 $|A| \ge 2$ 的子集 $A \subseteq X$ 有多少个：总子集数 $2^n$ 减去空集（1个）再减去单元素子集（$n$个）！`,
    answerShortEn: String.raw`Verify Reflexivity, Symmetry, Transitivity; there are $2^n - 1 - n$ subsets $A$ of size $\ge 2$, each giving a distinct $\sim_A$.`,
    answerShortZh: String.raw`验证自反、对称、传递性；满足 $|A|\ge 2$ 的子集共有 $2^n - n - 1$ 个，每个对应一个不同的等价关系。`,
    solutionEn: String.raw`<p><strong>(i)</strong> We verify the three properties of an equivalence relation:</p>
    <ul>
      <li><strong>Reflexivity:</strong> For any $x \in X$, $x = x$ holds, so $x \sim_A x$.</li>
      <li><strong>Symmetry:</strong> Suppose $x \sim_A y$. Then either $x = y$ (so $y = x$) or $x, y \in A$ (so $y, x \in A$). In either case, $y \sim_A x$.</li>
      <li><strong>Transitivity:</strong> Suppose $x \sim_A y$ and $y \sim_A z$. If $x = y$ or $y = z$, then clearly $x \sim_A z$. Otherwise $x \neq y$ and $y \neq z$, so by definition $x, y \in A$ and $y, z \in A$, which implies $x, z \in A$ and thus $x \sim_A z$.</li>
    </ul>
    <p>For any $a \in A$, $[a]_{\sim_A} = \{x \in X : x = a \text{ or } x, a \in A\} = A$, which has size $|A| \ge 2$. For any $x \in X \setminus A$, $[x]_{\sim_A} = \{x\}$, which has size $1$. Thus $A$ is the unique equivalence class of size $> 1$.</p>
    <p><strong>(ii)</strong> By (i), if $A_1, A_2 \subseteq X$ are two distinct subsets of size $\ge 2$, then $\sim_{A_1} \neq \sim_{A_2}$ because their unique equivalence classes of size $> 1$ are $A_1 \neq A_2$. The number of subsets $A \subseteq X$ with $|A| \ge 2$ is:
    $$|\mathcal{P}(X)| - \binom{n}{0} - \binom{n}{1} = 2^n - 1 - n = 2^n - n - 1.$$
    (Including the identity relation $x = y$ where all classes have size 1 gives $2^n - n$, which is $\ge 2^n - n - 1$.)</p>
    <p><strong>Examiner Feedback (2021–22 Q2b):</strong> In (i), many students verified the three axioms of $\sim_A$ but forgot to prove the second half of the question—that $A$ is the <em>unique</em> equivalence class of size $>1$ (you must check both $[a]_{\sim_A}=A$ for $a\in A$ and $[x]_{\sim_A}=\{x\}$ for $x\notin A$). In (ii), you must explicitly justify why distinct subsets $A_1 \neq A_2$ with $|A_i|\ge 2$ induce distinct relations $\sim_{A_1} \neq \sim_{A_2}$.</p>`,
    solutionZh: String.raw`<p><strong>(i)</strong> 逐条验证等价关系的三个定义性质：</p>
    <ul>
      <li><strong>自反性（Reflexivity）：</strong> 对任意 $x \in X$，因 $x = x$，故 $x \sim_A x$。</li>
      <li><strong>对称性（Symmetry）：</strong> 若 $x \sim_A y$，则 $x = y$（从而 $y = x$）或 $x, y \in A$（从而 $y, x \in A$），故必有 $y \sim_A x$。</li>
      <li><strong>传递性（Transitivity）：</strong> 若 $x \sim_A y$ 且 $y \sim_A z$。若 $x=y$ 或 $y=z$，显然有 $x \sim_A z$；若 $x \neq y$ 且 $y \neq z$，则由定义必有 $x,y \in A$ 且 $y,z \in A$，故 $x,z \in A$，从而 $x \sim_A z$。</li>
    </ul>
    <p>对任意 $a \in A$，其等价类为 $[a]_{\sim_A} = A$，基数 $|A| \ge 2$；对任意 $x \notin A$，其等价类为单点集 $\{x\}$，基数为 $1$。因此 $A$ 是唯一基数严格大于 1 的等价类。</p>
    <p><strong>(ii)</strong> 由 (i) 知，不同子集 $A_1 \neq A_2$（$|A_i|\ge 2$）由于唯一大等价类不同，生成的等价关系 $\sim_{A_1} \neq \sim_{A_2}$ 必不相同。在 $n$ 元集合 $X$ 中，满足 $|A| \ge 2$ 的子集个数为总子集数减去空集（1个）和单元素集（$n$个）：
    $$2^n - 1 - n = 2^n - n - 1.$$
    故 $X$ 上至少有 $2^n - n - 1$ 个等价关系。</p>
    <p><strong>考官反馈警示（2021–22 Q2b）：</strong> 第 (i) 问许多考生验证完等价关系三要素就停笔了，漏证了“$A$ 是<strong>唯一</strong>元素个数严格大于 1 的等价类”（必须分别算出 $a\in A$ 与 $x\notin A$ 的等价类基数）；第 (ii) 问必须明确说明为何不同子集 $A_1 \neq A_2$ 对应不同的等价关系 $\sim_{A_1} \neq \sim_{A_2}$。</p>`
  },
  {
    id: "q-ch1-9",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2017-18 Exam Q3 (Equivalence Relation on Functions)",
    sourceTagZh: "2017-18 真题 Q3（实函数集上的等价关系与不可数性）",
    questionEn: String.raw`<p>A relation $\sim$ is defined on the set $X$ of functions from $\mathbb{R}$ to $\mathbb{R}$ according to the following rule: for all $f, g \in X$, $f \sim g$ if there exists a real number $x \in \mathbb{R}$ such that $f(y) = g(y)$ for all $y > x$.</p>
    <p>(a) Prove that $\sim$ is an equivalence relation on $X$. [4]</p>
    <p>(b) Let $f \in X$ be given. Show that the equivalence class $[f]_\sim$ is uncountable. [Hint: create an injection from $\mathbb{R}$ to $[f]_\sim$.] [3]</p>`,
    questionZh: String.raw`<p>在全体实函数集合 $X = \{f : \mathbb{R} \to \mathbb{R}\}$ 上定义关系 $\sim$：对任意 $f, g \in X$，$f \sim g$ 当且仅当存在实数 $x \in \mathbb{R}$，使得对所有 $y > x$ 都有 $f(y) = g(y)$。</p>
    <p>(a) 证明 $\sim$ 是 $X$ 上的一个等价关系。 [4分]</p>
    <p>(b) 给定 $f \in X$，证明等价类 $[f]_\sim$ 是不可数集（Uncountable）。[提示：构造一个从 $\mathbb{R}$ 到 $[f]_\sim$ 的单射。] [3分]</p>`,
    hintEn: String.raw`For transitivity: if $f(y)=g(y)$ for $y > x_1$ and $g(y)=h(y)$ for $y > x_2$, take $x = \max(x_1, x_2)$! For (b), modify $f$ only at $y = 0$: define $g_c(0) = c$ and $g_c(y) = f(y)$ for $y \neq 0$.`,
    hintZh: String.raw`传递性关键技巧：若 $y > x_1$ 时 $f(y)=g(y)$，且 $y > x_2$ 时 $g(y)=h(y)$，取 $x = \max(x_1, x_2)$！第 (b) 问只需在 $y=0$ 处修改函数值 $g_c(0)=c$，其余处保持 $f(y)$ 不变！`,
    answerShortEn: String.raw`Use $x = \max(x_1, x_2)$ for transitivity; map $c \in \mathbb{R}$ to $g_c$ where $g_c(0)=c$ and $g_c(y)=f(y)$ for $y \neq 0$.`,
    answerShortZh: String.raw`传递性取 $x = \max(x_1, x_2)$；构造单射 $c \mapsto g_c$（在 $0$ 处取值为 $c$，其余处等于 $f$）。`,
    solutionEn: String.raw`<p><strong>(a)</strong></p>
    <ul>
      <li><strong>Reflexivity:</strong> Let $f \in X$. Take $x = 0 \in \mathbb{R}$. Then for all $y > 0$, $f(y) = f(y)$, so $f \sim f$.</li>
      <li><strong>Symmetry:</strong> Suppose $f \sim g$. Then $\exists x \in \mathbb{R}$ such that $\forall y > x, f(y) = g(y)$, which means $g(y) = f(y)$ for all $y > x$. Hence $g \sim f$.</li>
      <li><strong>Transitivity:</strong> Suppose $f \sim g$ and $g \sim h$. Then $\exists x_1, x_2 \in \mathbb{R}$ such that $f(y) = g(y)$ for all $y > x_1$ and $g(y) = h(y)$ for all $y > x_2$. Let $x = \max(x_1, x_2) \in \mathbb{R}$. For all $y > x$, we have $y > x_1$ and $y > x_2$, so $f(y) = g(y) = h(y)$. Thus $f \sim h$.</li>
    </ul>
    <p><strong>(b)</strong> For each $c \in \mathbb{R}$, define $g_c : \mathbb{R} \to \mathbb{R}$ by:
    $$g_c(y) = \begin{cases} c, & \text{if } y = 0, \\ f(y), & \text{if } y \neq 0. \end{cases}$$
    For all $y > 0$, $g_c(y) = f(y)$, so $g_c \in [f]_\sim$ (taking $x = 0$). Now consider the map $\Phi: \mathbb{R} \to [f]_\sim$ given by $\Phi(c) = g_c$. If $\Phi(c_1) = \Phi(c_2)$, then $g_{c_1}(0) = g_{c_2}(0) \implies c_1 = c_2$. Thus $\Phi$ is an injection from the uncountable set $\mathbb{R}$ into $[f]_\sim$, so $[f]_\sim$ is uncountable.</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong></p>
    <ul>
      <li><strong>自反性：</strong> 任取 $f \in X$，取 $x = 0 \in \mathbb{R}$，则对所有 $y > 0$ 有 $f(y) = f(y)$，故 $f \sim f$。</li>
      <li><strong>对称性：</strong> 若 $f \sim g$，则存在 $x \in \mathbb{R}$ 使 $\forall y > x, f(y) = g(y)$，即 $g(y) = f(y)$，故 $g \sim f$。</li>
      <li><strong>传递性：</strong> 若 $f \sim g$ 且 $g \sim h$，则存在 $x_1, x_2 \in \mathbb{R}$ 使 $y > x_1$ 时 $f(y)=g(y)$，且 $y > x_2$ 时 $g(y)=h(y)$。令 $x = \max(x_1, x_2) \in \mathbb{R}$，则当 $y > x$ 时同时有 $y > x_1$ 和 $y > x_2$，从而 $f(y) = g(y) = h(y)$，故 $f \sim h$。</li>
    </ul>
    <p><strong>(b)</strong> 对每个实数 $c \in \mathbb{R}$，构造实函数 $g_c : \mathbb{R} \to \mathbb{R}$ 如下：
    $$g_c(y) = \begin{cases} c, & y = 0, \\ f(y), & y \neq 0. \end{cases}$$
    显然当 $y > 0$ 时 $g_c(y) = f(y)$，故对所有 $c \in \mathbb{R}$ 都有 $g_c \in [f]_\sim$。定义映射 $\Phi: \mathbb{R} \to [f]_\sim,\; c \mapsto g_c$。若 $\Phi(c_1) = \Phi(c_2)$，则在 $y=0$ 处求值得 $c_1 = g_{c_1}(0) = g_{c_2}(0) = c_2$，即 $\Phi$ 是单射。因为 $\mathbb{R}$ 不可数，故 $[f]_\sim$ 必为不可数集。</p>`
  },
  {
    id: "q-ch1-10",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Combined from 2021-22 Exam Q2(a) [6] & 2025-26 Exam Q3(c) [7] (Countability — Legacy Syllabus Extension)",
    sourceTagZh: "整合自 2021-22 真题 Q2(a) [6分] & 2025-26 真题 Q3(c) [7分]（可数无穷集证明 · 旧版大纲拓展）",
    questionEn: String.raw`<p>(a) [2021–22 Q2(a), first part; cf. 2017–18 Q8(a) [3]] Define what it means for a set $X$ to be <em>countably infinite</em> and <em>countable</em>.</p>
    <p>(b) [2021–22 Q2(a), second part — 6 marks combined for (a)–(b)] Prove that $X := \{0\} \cup \left\{\frac{\pi}{n} : n \in \mathbb{N}^+\right\}$ is countably infinite.</p>
    <p>(c) [2025–26 Q3(c) [7]] Is $\mathbb{Q}$ countably infinite? Justify your answer (you may quote whether $\mathbb{Z} \times \mathbb{Z}$ is countable without proof).</p>`,
    questionZh: String.raw`<p>(a) [2021–22 Q2(a) 前半；亦见 2017–18 Q8(a) [3分]] 给出集合 $X$ 是<strong>可数无穷集（Countably Infinite）</strong>与<strong>可数集（Countable）</strong>的严格定义。</p>
    <p>(b) [2021–22 Q2(a) 后半，原卷与 (a) 合占 6 分] 证明集合 $X := \{0\} \cup \left\{\frac{\pi}{n} : n \in \mathbb{N}^+\right\}$ 是可数无穷集。</p>
    <p>(c) [2025–26 Q3(c) [7分]] 有理数集 $\mathbb{Q}$ 是可数无穷集吗？证明你的结论（可直接引用 $\mathbb{Z} \times \mathbb{Z}$ 的可数性结论而无需证明）。</p>`,
    hintEn: String.raw`For (b), map $1 \mapsto 0$ and $n \mapsto \frac{\pi}{n-1}$ for $n \ge 2$. For (c), inject $\mathbb{Q}$ into $\mathbb{Z} \times \mathbb{Z}$ by writing each $q \in \mathbb{Q}$ in lowest terms $m/n$ with $n > 0, \gcd(m,n)=1$.`,
    hintZh: String.raw`(b) 令 $f(1)=0$，$f(n)=\frac{\pi}{n-1}$ $(n\ge 2)$ 即可建立与 $\mathbb{N}^+$ 的双射！(c) 将每个有理数唯一写成既约分数 $m/n$ $(n>0, \gcd(m,n)=1)$，构造单射 $\mathbb{Q} \to \mathbb{Z} \times \mathbb{Z}$。`,
    answerShortEn: String.raw`Yes, both $X$ and $\mathbb{Q}$ are countably infinite.`,
    answerShortZh: String.raw`$X$ 与 $\mathbb{Q}$ 均为可数无穷集。`,
    solutionEn: String.raw`<p><strong>(a)</strong> A set $X$ is <strong>countably infinite</strong> if there exists a bijection $f: \mathbb{N}^+ \to X$ (i.e. $|X| = |\mathbb{N}^+|$). A set $X$ is <strong>countable</strong> if it is either finite or countably infinite (equivalently, there exists an injection $X \to \mathbb{N}^+$).</p>
    <p><strong>(b)</strong> Define $f: \mathbb{N}^+ \to X$ by:
    $$f(1) = 0, \qquad f(n) = \frac{\pi}{n-1} \quad \text{for all } n \ge 2.$$
    <ul>
      <li><strong>Injective:</strong> Since $\frac{\pi}{n-1} > 0$ for all $n \ge 2$, $f(1) = 0 \neq f(n)$. For $n, m \ge 2$, $\frac{\pi}{n-1} = \frac{\pi}{m-1} \implies n - 1 = m - 1 \implies n = m$.</li>
      <li><strong>Surjective:</strong> $0 = f(1)$, and for any $k \in \mathbb{N}^+$, $\frac{\pi}{k} = f(k+1)$ with $k+1 \ge 2$.</li>
    </ul>
    Since $f$ is a bijection, $X$ is countably infinite.</p>
    <p><strong>(c) Yes, $\mathbb{Q}$ is countably infinite.</strong></p>
    <ul>
      <li>First, $\mathbb{Q}$ is infinite since $\mathbb{N}^+ \subseteq \mathbb{Q}$.</li>
      <li>Every rational number $q \in \mathbb{Q}$ can be written uniquely in lowest terms as $q = \frac{m}{n}$ where $m \in \mathbb{Z}, n \in \mathbb{N}^+$, and $\text{hcf}(m, n) = 1$ (with $0 = \frac{0}{1}$).</li>
      <li>Define $g: \mathbb{Q} \to \mathbb{Z} \times \mathbb{Z}$ by $g\left(\frac{m}{n}\right) = (m, n)$. By uniqueness of lowest-terms representation, $g$ is injective.</li>
      <li>Since $\mathbb{Z} \times \mathbb{Z}$ is countable, there exists an injection $h: \mathbb{Z} \times \mathbb{Z} \to \mathbb{N}^+$. Then $h \circ g : \mathbb{Q} \to \mathbb{N}^+$ is an injection, so $\mathbb{Q}$ is countable. Being both countable and infinite, $\mathbb{Q}$ is countably infinite.</li>
    </ul>
    <p><strong>Examiner Feedback (2021–22 Q2a &amp; 2025–26 Q3c):</strong> In (b), avoid three frequent exam errors: (1) defining $n \mapsto \pi/n$ on $\mathbb{N}^+$ misses $0 \in X$ (only maps onto $X \setminus \{0\}$); (2) plugging $n=0$ into $\pi/n$ divides by zero; (3) claiming $X \subseteq \mathbb{Q}$ is false because $\pi$ is irrational! In (c), 2025–26 markers noted that most candidates knew the answer "Yes" but lost marks by skipping the uniqueness condition ($\text{hcf}(m,n)=1, n>0$) needed to make $\mathbb{Q} \to \mathbb{Z} \times \mathbb{Z}$ well-defined and injective, or forgetting to state why $\mathbb{Q}$ is infinite.</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 若存在双射（Bijection）$f: \mathbb{N}^+ \to X$，则称 $X$ 为<strong>可数无穷集</strong>。若 $X$ 是有限集或可数无穷集（等价地，存在单射 $X \to \mathbb{N}^+$），则称 $X$ 为<strong>可数集</strong>。</p>
    <p><strong>(b)</strong> 构造映射 $f: \mathbb{N}^+ \to X$（将 1 映到 0，其余顺延一位）：
    $$f(1) = 0, \qquad f(n) = \frac{\pi}{n-1} \quad (\forall n \ge 2).$$
    显然当 $n \ge 2$ 时 $f(n) > 0 \neq f(1)$，且 $\frac{\pi}{n-1} = \frac{\pi}{m-1} \implies n = m$（单射）；同时 $0=f(1)$，任意 $\frac{\pi}{k} = f(k+1)$（满射）。故 $f$ 为双射，$X$ 是可数无穷集。</p>
    <p><strong>(c) 是的，$\mathbb{Q}$ 是可数无穷集。证明如下：</strong></p>
    <ul>
      <li>首先，因 $\mathbb{N}^+ \subseteq \mathbb{Q}$，故 $\mathbb{Q}$ 是无穷集。</li>
      <li>其次，每个有理数 $q \in \mathbb{Q}$ 都可以唯一地表示为既约分数 $q = \frac{m}{n}$，其中 $m \in \mathbb{Z}, n \in \mathbb{N}^+$ 且 $\text{hcf}(m, n) = 1$（特别地 $0 = \frac{0}{1}$）。</li>
      <li>定义映射 $g: \mathbb{Q} \to \mathbb{Z} \times \mathbb{Z}$ 为 $g(m/n) = (m, n)$。由既约分数表示的唯一性知 $g$ 是单射。</li>
      <li>已知 $\mathbb{Z} \times \mathbb{Z}$ 是可数集，故存在单射 $h: \mathbb{Z} \times \mathbb{Z} \to \mathbb{N}^+$。复合映射 $h \circ g : \mathbb{Q} \to \mathbb{N}^+$ 也是单射，从而 $\mathbb{Q}$ 可数。既是可数集又是无穷集，故 $\mathbb{Q}$ 是可数无穷集。</li>
    </ul>
    <p><strong>考官反馈警示（2021–22 Q2a &amp; 2025–26 Q3c）：</strong> 第 (b) 问切忌三大常见败笔：① 直接在 $\mathbb{N}^+$ 上令 $n \mapsto \pi/n$ 会漏掉元素 $0$（只映到了 $X\setminus\{0\}$）；② 试图代入 $n=0$ 算 $\pi/0$ 造成除以零；③ 误以为 $\pi \in \mathbb{Q}$ 而声称 $X \subseteq \mathbb{Q}$！第 (c) 问 2025–26 考官指出大多数同学知道答“Yes”，但因未规范限定既约表示（$\text{hcf}(m,n)=1, n>0$）导致映射 $q \mapsto (m,n)$ 不良定义，或漏写 $\mathbb{Q}$ 为无穷集而被扣步骤分。</p>`
  },
  {
    id: "q-ch1-11",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Example 1.24 & Infinite Interval Unions/Intersections",
    sourceTagZh: "讲义例 1.24 拓展：无穷区间族的交集与并集",
    questionEn: String.raw`<p>For each natural number $n \in \mathbb{N} = \{1, 2, 3, \dots\}$, define the half-open interval $A_n = \left(-\frac{1}{n}, 2 + \frac{1}{n}\right]$. Find (with brief justification):</p>
    <p>(i) $\bigcup_{n=1}^\infty A_n$ &nbsp;&nbsp;&nbsp;&nbsp; (ii) $\bigcap_{n=1}^\infty A_n$ &nbsp;&nbsp;&nbsp;&nbsp; (iii) The complement $A_1'$ in $U = \mathbb{R}$.</p>`,
    questionZh: String.raw`<p>对每个自然数 $n \in \mathbb{N} = \{1, 2, 3, \dots\}$，定义半开半闭区间 $A_n = \left(-\frac{1}{n}, 2 + \frac{1}{n}\right]$。求以下集合并简述理由：</p>
    <p>(i) $\bigcup_{n=1}^\infty A_n$ &nbsp;&nbsp;&nbsp;&nbsp; (ii) $\bigcap_{n=1}^\infty A_n$ &nbsp;&nbsp;&nbsp;&nbsp; (iii) 在全集 $U = \mathbb{R}$ 下 $A_1$ 的补集 $A_1'$。</p>`,
    hintEn: String.raw`Notice that $A_1 \supset A_2 \supset A_3 \supset \dots$ are nested intervals! Pay attention to whether $0$ and $2$ belong to every $A_n$.`,
    hintZh: String.raw`注意区间是逐层嵌套缩小的：$A_1 \supset A_2 \supset A_3 \supset \dots$！特别留心端点 $x = 0$ 是否属于每一个 $A_n$！`,
    answerShortEn: String.raw`(i) $(-1, 3]$, (ii) $[0, 2]$, (iii) $(-\infty, -1] \cup (3, \infty)$`,
    answerShortZh: String.raw`(i) $(-1, 3]$，(ii) $[0, 2]$，(iii) $(-\infty, -1] \cup (3, \infty)$`,
    solutionEn: String.raw`<p><strong>(i)</strong> Since $-\frac{1}{1} \le -\frac{1}{n}$ and $2 + \frac{1}{n} \le 2 + \frac{1}{1} = 3$ for all $n \ge 1$, we have $A_n \subseteq A_1 = (-1, 3]$ for every $n \in \mathbb{N}$. Therefore, $\bigcup_{n=1}^\infty A_n = A_1 = (-1, 3]$.</p>
    <p><strong>(ii)</strong> Note carefully that for every $n \in \mathbb{N}$, since $-\frac{1}{n} < 0$ and $2 < 2 + \frac{1}{n}$, the closed interval $[0, 2] \subseteq A_n$ for all $n$! Conversely, if $x < 0$, then for $n > -1/x$ we have $x \le -\frac{1}{n} \implies x \notin A_n$; if $x > 2$, then for $n > 1/(x-2)$ we have $x > 2 + \frac{1}{n} \implies x \notin A_n$. Hence $\bigcap_{n=1}^\infty A_n = [0, 2]$ (closed at 0!).</p>
    <p><strong>(iii)</strong> Since $A_1 = (-1, 3] = \{x \in \mathbb{R} : -1 < x \le 3\}$, its complement in $\mathbb{R}$ is $A_1' = \{x \in \mathbb{R} : x \le -1 \text{ or } x > 3\} = (-\infty, -1] \cup (3, \infty)$.</p>
    <p><strong>The quantifier is the key:</strong> Membership in $\bigcup_n A_n$ means belonging to <em>at least one</em> $A_n$, whereas membership in $\bigcap_n A_n$ means belonging to <em>every</em> $A_n$. To exclude a fixed $x<0$ from the intersection, choose a positive integer $n>-1/x$; this $n$ may depend on $x$. The open left endpoints of the individual intervals do not exclude $0$: directly, $-1/n<0$ for every positive $n$.</p>`,
    solutionZh: String.raw`<p><strong>(i)</strong> 因为对所有 $n \ge 1$ 都有 $A_n \subseteq A_1 = (-1, 3]$（最大的区间就是第一项 $A_1$），所以无穷并集 $\bigcup_{n=1}^\infty A_n = A_1 = (-1, 3]$。</p>
    <p><strong>(ii)</strong> <strong>高频易错点：左端点 0 是闭的！</strong> 因为对任意正整数 $n \in \mathbb{N}$，都有 $-\frac{1}{n} < 0 \le 2 < 2 + \frac{1}{n}$，所以 $0$ 属于每一个 $A_n$，从而 $[0, 2] \subseteq \bigcap_{n=1}^\infty A_n$。反之，若 $x < 0$ 或 $x > 2$，当 $n$ 充分大时必有 $x \notin A_n$。因此 $\bigcap_{n=1}^\infty A_n = [0, 2]$。</p>
    <p><strong>(iii)</strong> 因为 $A_1 = (-1, 3]$，取补集时开闭端点互换：$A_1' = \mathbb{R} \setminus (-1, 3] = (-\infty, -1] \cup (3, \infty)$。</p>
    <p><strong>关键在量词：</strong> 属于 $\bigcup_n A_n$ 只需属于<strong>至少一个</strong> $A_n$，属于 $\bigcap_n A_n$ 则必须属于<strong>每一个</strong> $A_n$。要把某个固定的 $x<0$ 排除在交集之外，只需选择一个正整数 $n>-1/x$；这个 $n$ 可以依赖于 $x$。不能因为每个区间左侧都用圆括号，就断定交集也不含 $0$：直接检验 $-1/n<0$ 对每个正整数 $n$ 都成立即可。</p>`
  },
  {
    id: "q-ch1-12",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2020-21 Exam Q2(b) [4] & 2019-20 Exam Q7 Feedback (Binary & Equivalence Relations)",
    sourceTagZh: "2020-21 真题 Q2(b) [4分] & 2019-20 考官反馈 Q7（偏好关系与自反性辨析）",
    questionEn: String.raw`<p>(a) [2020-21 Exam Q2b] A binary relation $R$ on $X$ is called a <em>preference relation</em> if $R$ is transitive and total ($\forall x, y \in X$, either $xRy$ or $yRx$). Define $\sim_R$ on $X$ by: $x \sim_R y \iff (xRy \text{ and } yRx)$. Prove that $\sim_R$ is an equivalence relation on $X$. [4]</p>
    <p>(b) [2019-20 Exam Q7 Feedback] Explain clearly the logical difference between a relation $R$ on $X$ being <em>not reflexive</em> versus being <em>irreflexive</em>, and give an example on $X = \{1, 2\}$ of a relation that is not reflexive and not irreflexive.</p>`,
    questionZh: String.raw`<p>(a) [2020-21 真题 Q2b] 集合 $X$ 上的二元关系 $R$ 若满足传递性（Transitive）与完全性（Total：$\forall x, y \in X$，必有 $xRy$ 或 $yRx$），则称 $R$ 为<strong>偏好关系（Preference Relation）</strong>。定义 $x \sim_R y \iff (xRy \text{ 且 } yRx)$。证明 $\sim_R$ 是 $X$ 上的等价关系。 [4分]</p>
    <p>(b) [2019-20 考官反馈 Q7] 清晰说明集合 $X$ 上的关系 $R$ “<strong>不具有自反性（not reflexive）</strong>”与“<strong>反自反（irreflexive）</strong>”之间的逻辑区别，并在 $X = \{1, 2\}$ 上举出一个既不自反也不反自反的关系例子。</p>`,
    hintEn: String.raw`In (a), put $y = x$ in the totality condition to get reflexivity $xRx$!`,
    hintZh: String.raw`在 (a) 中，将完全性条件中的 $y$ 取为 $x$，立得 $xRx$（自反性）！`,
    answerShortEn: String.raw`Totality with $y=x$ gives $xRx$; Not reflexive is $\exists x: (x,x)\notin R$, while Irreflexive is $\forall x: (x,x)\notin R$.`,
    answerShortZh: String.raw`由完全性取 $y=x$ 得自反性；不自反是 $\exists x: (x,x)\notin R$，而反自反是 $\forall x: (x,x)\notin R$。`,
    solutionEn: String.raw`<p><strong>(a)</strong></p>
    <ul>
      <li><strong>Reflexivity:</strong> Since $R$ is total, for any $x \in X$ (taking $y = x$), we have $xRx$ or $xRx$, so $xRx$ holds. Thus $xRx \text{ and } xRx$, i.e., $x \sim_R x$.</li>
      <li><strong>Symmetry:</strong> If $x \sim_R y$, then $xRy \text{ and } yRx$, which is equivalent to $yRx \text{ and } xRy$, so $y \sim_R x$.</li>
      <li><strong>Transitivity:</strong> If $x \sim_R y$ and $y \sim_R z$, then $(xRy \land yRx)$ and $(yRz \land zRy)$. By transitivity of $R$, $xRy \land yRz \implies xRz$, and $zRy \land yRx \implies zRx$. Thus $xRz \land zRx$, so $x \sim_R z$.</li>
    </ul>
    <p><strong>(b)</strong></p>
    <ul>
      <li><strong>Not reflexive:</strong> $\neg(\forall x \in X, xRx) \iff \exists x \in X \text{ such that } (x,x) \notin R$ (at least one self-loop is missing).</li>
      <li><strong>Irreflexive:</strong> $\forall x \in X, (x,x) \notin R$ (NO element has a self-loop, like the edge relation of a simple graph!).</li>
      <li><strong>Example on $X = \{1, 2\}$:</strong> Let $R = \{(1, 1)\}$. Since $(2, 2) \notin R$, $R$ is not reflexive; since $(1, 1) \in R$, $R$ is not irreflexive either!</li>
    </ul>
    <p><strong>Examiner Feedback (2020–21 Q2b):</strong> When proving reflexivity in (a), you <em>must</em> invoke totality with $y = x$. A common zero-credit fallacy was trying to deduce reflexivity from symmetry and transitivity ("$x \sim_R y \land y \sim_R x \implies x \sim_R x$") without knowing whether any $y \in X$ satisfies $x \sim_R y$ in the first place!</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong></p>
    <ul>
      <li><strong>自反性：</strong> 对任意 $x \in X$，在完全性条件中取 $y = x$，得 $xRx$ 或 $xRx$，即 $xRx$ 恒成立。从而 $(xRx \text{ 且 } xRx)$ 成立，故 $x \sim_R x$。</li>
      <li><strong>对称性：</strong> 若 $x \sim_R y$，即 $xRy$ 且 $yRx$，交换顺序即 $yRx$ 且 $xRy$，故 $y \sim_R x$。</li>
      <li><strong>传递性：</strong> 若 $x \sim_R y$ 且 $y \sim_R z$，则有 $xRy, yRz$（由 $R$ 的传递性得 $xRz$）以及 $zRy, yRx$（由 $R$ 的传递性得 $zRx$）。因此 $xRz$ 且 $zRx$，即 $x \sim_R z$。</li>
    </ul>
    <p><strong>(b)</strong></p>
    <ul>
      <li><strong>不自反（Not reflexive）：</strong> $\neg(\forall x \in X, xRx) \iff \exists x \in X,\; (x,x) \notin R$（只要<strong>至少有一个</strong>元素没有自环即可）。</li>
      <li><strong>反自反（Irreflexive）：</strong> $\forall x \in X,\; (x,x) \notin R$（<strong>所有</strong>元素都没有自环，例如简单图的边关系 $E_G$）。</li>
      <li><strong>例子：</strong> 在 $X = \{1, 2\}$ 上取 $R = \{(1, 1)\}$。因为 $(2,2) \notin R$，它不具有自反性；因为 $(1,1) \in R$，它也不是反自反的！</li>
    </ul>
    <p><strong>考官反馈警示（2020–21 Q2b）：</strong> 第 (a) 问证明自反性时，<strong>必须</strong>在完全性条件中取 $y = x$！考场上大量考生试图不借用完全性，直接由对称性和传递性凑出“若 $x \sim_R y$ 则 $y \sim_R x$ 从而 $x \sim_R x$”——这一经典伪证默认了每个 $x$ 至少存在一个与之等价的 $y$（若 $x$ 孤立则根本选不出 $y$），在评卷中一律扣分！</p>`
  },
  {
    id: "q-ch1-feedback-1",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: String.raw`Adapted exercise: Definition 1.32 (Existence, Uniqueness & Codomain)`,
    sourceTagZh: String.raw`改编例题：定义 1.32 的存在性、唯一性与陪域检查`,
    questionEn: String.raw`<p>Let $X=\{0,1,4\}$ and define $R=\{(x,y)\in X\times Y:y^2=x\}$. For each choice of $Y$, list $R$ and decide whether it defines a function $X\to Y$:</p><p>(a) $Y=\{-2,-1,0,1,2\}$; &emsp; (b) $Y=\{0,1,2\}$.</p><p>(c) With $Y=\{0,1,2\}$, replace the equation by $y^2=x+1$. Does the resulting relation define a function on all of $X$?</p>`,
    questionZh: String.raw`<p>设 $X=\{0,1,4\}$，定义关系 $R=\{(x,y)\in X\times Y:y^2=x\}$。对以下两种 $Y$，列出 $R$ 并判断它是否定义了函数 $X\to Y$：</p><p>(a) $Y=\{-2,-1,0,1,2\}$；&emsp; (b) $Y=\{0,1,2\}$。</p><p>(c) 保持 $Y=\{0,1,2\}$，把等式改为 $y^2=x+1$，得到的关系是否仍定义了以整个 $X$ 为定义域的函数？</p>`,
    hintEn: String.raw`For every input, list all allowed outputs in the specified $Y$. A function needs exactly one, not merely at most one.`,
    hintZh: String.raw`逐个输入列出指定 $Y$ 中允许的全部输出。“至多一个”还不够，函数要求“有且仅有一个”！`,
    answerShortEn: String.raw`(a) No: two outputs for $1$ and $4$. (b) Yes: $0\mapsto0$, $1\mapsto1$, $4\mapsto2$. (c) No: $1$ and $4$ have no outputs.`,
    answerShortZh: String.raw`(a) 不是，$1$ 和 $4$ 各有两个输出；(b) 是，依次输出 $0,1,2$；(c) 不是，输入 $1,4$ 没有对应输出。`,
    solutionEn: String.raw`<p><strong>(a) Uniqueness fails:</strong> $R=\{(0,0),(1,-1),(1,1),(4,-2),(4,2)\}.$ Every input appears, but $1$ and $4$ each have two different outputs. Thus $R$ is a binary relation, not a function.</p><p><strong>(b) Both conditions hold:</strong> Restricting the allowed outputs gives $R=\{(0,0),(1,1),(4,2)\}$. Each element of $X$ appears exactly once, so it defines a function.</p><p><strong>(c) Existence fails:</strong> For $x=0$, $y^2=1$ gives $y=1$ in this $Y$; for $x=1,4$, the required squares are $2,5$, neither of which is the square of an element of $Y$. Thus the relation is only $\{(0,1)\}$. It has no repeated input, but omits two inputs and is not a function on $X$.</p><p><strong>Key point:</strong> The domain and codomain are part of the question. The same equation can pass or fail Definition 1.32 when the allowed sets change.</p>`,
    solutionZh: String.raw`<p><strong>(a) 唯一性不成立：</strong> $R=\{(0,0),(1,-1),(1,1),(4,-2),(4,2)\}.$ 每个输入都出现了，但 $1$ 与 $4$ 各有两个不同输出，因此它是二元关系，却不是函数。</p><p><strong>(b) 两条条件均成立：</strong> 限制允许的输出后，$R=\{(0,0),(1,1),(4,2)\}$，$X$ 的每个元素恰好出现一次，故确实定义了函数。</p><p><strong>(c) 存在性不成立：</strong> 当 $x=0$ 时，$y^2=1$ 在该 $Y$ 中有解 $y=1$；当 $x=1,4$ 时，要求的平方分别为 $2,5$，均不是 $Y$ 中元素的平方。因此关系只有 $\{(0,1)\}$。虽然不存在“一对多”，却漏掉了两个输入，仍不是以整个 $X$ 为定义域的函数！</p><p><strong>关键提醒：</strong> 定义域与陪域都是题设的一部分。同一个等式，在允许的集合改变后，可能通过也可能不通过定义 1.32 的检查。</p>`
  },
  {
    id: "q-ch1-feedback-2",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: String.raw`Adapted exercise: Set Equality & Double Inclusion`,
    sourceTagZh: String.raw`改编例题：集合相等、双向包含与充要条件`,
    questionEn: String.raw`<p>For any sets $A,B,C$, prove that $A\cup B=A\cap C\quad\iff\quad B\subseteq A\text{ and }A\subseteq C.$ Explain why proving only one implication is insufficient.</p>`,
    questionZh: String.raw`<p>对任意集合 $A,B,C$，证明 $A\cup B=A\cap C\quad\iff\quad B\subseteq A\text{ 且 }A\subseteq C.$ 说明为什么只证明一个方向还不够。</p>`,
    hintEn: String.raw`For the forward direction use $B\subseteq A\cup B=A\cap C\subseteq A$ and $A\subseteq A\cup B$. For the reverse direction simplify both sides to $A$.`,
    hintZh: String.raw`正向先用 $B\subseteq A\cup B=A\cap C\subseteq A$，再从 $A\subseteq A\cup B$ 出发；反向则把两侧都化为 $A$。`,
    answerShortEn: String.raw`Forward: $B\subseteq A\cup B=A\cap C\subseteq A\subseteq C$. Reverse: both sides equal $A$.`,
    answerShortZh: String.raw`正向从等式推出 $B\subseteq A\subseteq C$；反向用两个包含关系把左右两侧都化为 $A$。`,
    solutionEn: String.raw`<p><strong>Forward implication:</strong> Assume $A\cup B=A\cap C$. If $x\in B$, then $x\in A\cup B=A\cap C$, hence $x\in A$; therefore $B\subseteq A$. If $x\in A$, then $x\in A\cup B=A\cap C$, hence $x\in C$; therefore $A\subseteq C$.</p><p><strong>Reverse implication:</strong> Now assume $B\subseteq A$ and $A\subseteq C$. The first inclusion gives $A\cup B=A$, and the second gives $A\cap C=A$. Hence $A\cup B=A\cap C$.</p><p>Both implications have now been proved, establishing the equivalence. In the first paragraph the equality is the hypothesis of that direction; in the second paragraph it is the conclusion to be derived. These are separate arguments, so there is no circular assumption. $\square$</p>`,
    solutionZh: String.raw`<p><strong>正向证明：</strong> 假设 $A\cup B=A\cap C$。任取 $x\in B$，则 $x\in A\cup B=A\cap C$，从而 $x\in A$，故 $B\subseteq A$。再任取 $x\in A$，则 $x\in A\cup B=A\cap C$，从而 $x\in C$，故 $A\subseteq C$。</p><p><strong>反向证明：</strong> 现在改为假设 $B\subseteq A$ 且 $A\subseteq C$。前者推出 $A\cup B=A$，后者推出 $A\cap C=A$，因此 $A\cup B=A\cap C$。</p><p>两个方向都证明完毕，才能得到充要关系。第一段中的集合等式是该方向的<strong>已知条件</strong>，第二段中它才是<strong>待证结论</strong>；这是两段独立推导，并没有循环论证。 $\square$</p>`
  }
];

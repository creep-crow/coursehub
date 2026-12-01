/* Course: mfc | ch2_sequences.js — Week 1 Lectures L3–L4 (Sections 2.1–2.8) */
CourseHub.data("mfc").ch2 = {
  id: "ch2",
  number: "Chapter 2 · Week 1 (L3–L4)",
  titleEn: "Sequences and Convergence",
  titleZh: "第 2 章：数列与收敛性",
  subtitleEn: "Indexed sequences vs. value sets, the ε–N definition of convergence, uniqueness & boundedness of convergent sequences, algebra of sequence limits, order preservation, the Squeeze Theorem, divergence to ±∞, and geometric sequences.",
  subtitleZh: "下标数列与值集辨析、ε–N 收敛定义与三步证明模板、极限唯一性与收敛必有界、数列极限四则运算法则、保序性、夹逼定理、趋于正负无穷及等比数列收敛判别。",
  examWeight: "极限分析核心基本功 · Official Week 1 Seminar 2 重点研讨章节",
  keyTakeaways: [
    {
      en: "A sequence $(a_n)_{n\\in\\mathbb{N}}$ is a function $\\mathbb{N} \\to \\mathbb{R}$ (not its value set $\\{a_n\\}$!). Convergence $a_n \\to L$ means $\\forall \\varepsilon > 0\\ \\exists N \\in \\mathbb{N}\\ \\forall n \\ge N : |a_n - L| < \\varepsilon$, where $N$ may depend on $\\varepsilon$ but never on $n$.",
      zh: "数列 $(a_n)_{n\\in\\mathbb{N}}$ 是定义在 $\\mathbb{N}=\\{0,1,2,\\dots\\}$ 上的函数（切勿与无序去重的值集 $\\{a_n\\}$ 混淆！）。收敛 $a_n \\to L$ 严格定义为 $\\forall \\varepsilon > 0\\ \\exists N \\in \\mathbb{N}\\ \\forall n \\ge N : |a_n - L| < \\varepsilon$，其中 $N$ 依赖于 $\\varepsilon$ 但绝不能含 $n$。"
    },
    {
      en: "Limits are unique (Thm. 2.9), and every convergent sequence is bounded (Thm. 2.11: $M = 1 + \\max\\{|a_0|,\\dots,|a_{N-1}|,|L|\\}$), though bounded sequences like $(-1)^n$ need not converge.",
      zh: "数列极限若存在必唯一（定理 2.9），且收敛数列必有界（定理 2.11：尾部用 $|L|+1$ 控制，前有限项取最大值），但反之不真（如 $(-1)^n$ 有界却发散）。"
    },
    {
      en: "Apply the Algebra of Limits (Thm. 2.12) ONLY when each component sequence converges to a finite real limit (and denominator limit $b \\neq 0$). For rational sequences, divide top and bottom by the highest power of $n$ first!",
      zh: "四则运算法则（定理 2.12）仅在各分项均收敛于有限实数（且分母极限 $b \\neq 0$）时方可使用！遇到有理分式数列，必须先上下同除以分母最高次幂 $n^k$ 暴露出已知极限 $1/n \\to 0$。"
    },
    {
      en: "Weak inequalities survive limits ($a_n \\le b_n \\implies \\lim a_n \\le \\lim b_n$), whereas strict $<$ can become $=$ ($0 < 1/n$). Use Bounded $\\times$ Null (Ex. 2.15) and the Squeeze Theorem (Thm. 2.18) for oscillating terms like $(-1)^n/n$ or $(\\sin n)/n$.",
      zh: "非严格不等号经极限保持（$a_n \\le b_n \\implies \\lim a_n \\le \\lim b_n$），但严格小于 $a_n < b_n$ 取极限后可能退化为相等！处理含 $(-1)^n, \\sin n, \\cos n$ 的震荡项优先使用“有界乘无穷小”（Ex. 2.15）与夹逼定理（定理 2.18）。"
    }
  ],
  sections: [
    {
      id: "2.1",
      titleEn: "2.1–2.4 Sequences, the ε–N Definition of Convergence & Direct Proofs (L3)",
      titleZh: "2.1–2.4 数列概念、ε–N 收敛定义与直接证明三步曲 (L3)",
      intuition: {
        en: String.raw`<p><strong>The $\varepsilon$–$N$ Challenge Game:</strong> Think of $a_n \to L$ as a two-player game between a sceptic and you:</p>
        <ol>
          <li>The sceptic picks any positive error tolerance $\varepsilon > 0$ (say $\varepsilon = 10^{-6}$), drawing a horizontal tunnel $(L - \varepsilon,\ L + \varepsilon)$.</li>
          <li>You respond with a cutoff index $N$ such that from step $N$ onwards ($\forall n \ge N$), <em>every</em> term $a_n$ stays trapped inside $(L - \varepsilon,\ L + \varepsilon)$ forever.</li>
        </ol>
        <p><strong>Four Quantifier Truths (L3 Slide 32):</strong> (1) $N$ depends on $\varepsilon$ (smaller $\varepsilon \implies$ larger $N$); (2) $a_n$ need never equal $L$ ($1/n \neq 0$ for all $n$, motivating secant slopes $\frac{\Delta f}{\Delta x}$ as $\Delta x \to 0$); (3) modifying finitely many initial terms never changes convergence or the limit (Remark 2.7); (4) bounded oscillation like $(-1)^n$ fails for small $\varepsilon$ (e.g. $\varepsilon = 1/2$ or $1/4$).</p>`,
        zh: String.raw`<p><strong>把 $\varepsilon$–$N$ 定义看成一场“精度攻防博弈”：</strong></p>
        <ol>
          <li><strong>对手出招（$\forall \varepsilon > 0$）：</strong> 质疑者任意指定一个哪怕极其苛刻的正误差半径 $\varepsilon > 0$，围绕目标值 $L$ 画出一条狭窄通道 $(L - \varepsilon,\ L + \varepsilon)$；</li>
          <li><strong>你来接招（$\exists N \in \mathbb{N},\ \forall n \ge N$）：</strong> 你只需算出一个门槛下标 $N$，保证从第 $N$ 项往后的<strong>所有</strong>项 $a_n$ 统统掉进这条通道里，再也不跳出来！</li>
        </ol>
        <p><strong>L3 第 32 页四条核心注记：</strong> ① $N$ 允许依赖 $\varepsilon$，但绝不能含 $n$；② 收敛不要求某项之后恒等于 $L$（如 $1/n$ 永远不等于 $0$，课堂板书旁专门画了割线斜率 $\lim_{\Delta x\to 0}\frac{\Delta f}{\Delta x}$ 说明这正是导数存在的根基！）；③ 改动前有限项绝不改变收敛性与极限值（注记 2.7）；④ 有界震荡数列 $(-1)^n$ 在窄误差带下无法停留，故发散。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 2.1–2.2 & Remark 2.7 (Sequences vs. Sets, ε–N Convergence & Finite Changes)",
          labelZh: "定义 2.1–2.2 与注记 2.7（数列与值集辨析、ε–N 收敛定义及有限项无关性）",
          contentEn: String.raw`<p><strong>Sequence (Def. 2.1):</strong> A real sequence is a function $a : \mathbb{N} \to \mathbb{R}$ (or $\mathbb{Z}_+ \to \mathbb{R}$, or $\{n \ge n_0\} \to \mathbb{R}$), written $(a_n)_{n\in\mathbb{N}}$ where $a_n := a(n)$.</p>
          <ul>
            <li><strong>Sequence vs. Value Set:</strong> $((-1)^n)_{n\in\mathbb{N}} = (1, -1, 1, -1, \dots)$ keeps index order and infinitely many repetitions, whereas its value set $\{(-1)^n : n \in \mathbb{N}\} = \{-1, 1\}$ has only $2$ elements!</li>
          </ul>
          <p><strong>Convergence (Def. 2.2):</strong> $(a_n)$ <strong>converges</strong> to $L \in \mathbb{R}$ (written $\lim_{n\to\infty} a_n = L$ or $a_n \to L$) if:</p>
          $$\forall \varepsilon > 0\ \exists N \in \mathbb{N}\ \forall n \ge N : |a_n - L| < \varepsilon.$$
          <p>A sequence that does not converge to any $L \in \mathbb{R}$ is called <strong>divergent</strong>. By <strong>Remark 2.7</strong>, if $a_n = b_n$ for all $n \ge N_0$, then $(a_n)$ converges to $L$ iff $(b_n)$ converges to $L$ (shift threshold to $\max\{N, N_0\}$).</p>`,
          contentZh: String.raw`<p><strong>数列（定义 2.1）：</strong> 实数列是定义在 $\mathbb{N} = \{0,1,2,\dots\}$（或 $\mathbb{Z}_+ = \{1,2,3,\dots\}$，如 $(1/n)_{n\in\mathbb{Z}_+}$）上的实值函数，记作 $(a_n)_{n\in\mathbb{N}}$。</p>
          <ul>
            <li><strong>严禁混淆数列圆括号与集合花括号：</strong> $((-1)^n)_{n\in\mathbb{N}}$ 是无穷有序列表 $(1, -1, 1, -1, \dots)$，而值集 $\{(-1)^n : n \in \mathbb{N}\} = \{-1, 1\}$ 只是二元有限集！</li>
          </ul>
          <p><strong>数列收敛（定义 2.2）：</strong> 称 $(a_n)$ 收敛于实数 $L \in \mathbb{R}$（记作 $\lim_{n\to\infty} a_n = L$ 或 $a_n \to L$），如果：</p>
          $$\forall \varepsilon > 0\ \exists N \in \mathbb{N}\ \forall n \ge N : |a_n - L| < \varepsilon.$$
          <p>若不存在任何有限实数 $L$ 满足上式，则称 $(a_n)$ <strong>发散（divergent）</strong>。<strong>注记 2.7（有限项无关性）：</strong> 若当 $n \ge N_0$ 时恒有 $a_n = b_n$，则 $(a_n)$ 与 $(b_n)$ 同敛散且极限相同（证明时取新阈值 $\max\{N, N_0\}$ 即可）。</p>`,
          noteEn: String.raw`<strong>Classroom Board vs. Written Notes Notation Tip:</strong> On L3–L4 classroom slides, one often sees $\exists N < \infty\ \forall n > N$ (allowing real $N = 1/\varepsilon$). Both formulations are mathematically equivalent, but in written coursework/exams following Def. 2.2 ($N \in \mathbb{N}$ or $\mathbb{Z}_+$), always invoke the Archimedean property to pick an <strong>integer</strong> $N > 1/\varepsilon$!`,
          noteZh: String.raw`<strong>课堂手写板书 vs 讲义笔试规范贴士：</strong> L3–L4 课堂板书中常简写为实数阈值 $\exists N < \infty,\ \forall n > N$（从而可直接令 $N = 1/\varepsilon$）。两者在数学上完全等价，但在书面作业与考试中，严格对照讲义定义 2.2 用阿基米德性质选取<strong>整数</strong> $N > 1/\varepsilon$ 最为严谨规范！`
        },
        {
          type: "example",
          labelEn: "Examples 2.3–2.5 & Proposition 2.6 (Three Direct ε–N Proofs + Divergence of (-1)^n)",
          labelZh: "例 2.3–2.5 与命题 2.6（三个标准 ε–N 证明示范与 (-1)^n 发散的反证法）",
          contentEn: String.raw`<ul>
            <li><strong>Constant Sequence (Ex. 2.3):</strong> If $a_n = c$ for all $n \in \mathbb{N}$, then for any $\varepsilon > 0$, choosing $N = 0$ gives $|a_n - c| = 0 < \varepsilon$ for all $n \ge 0$, so $c \to c$.</li>
            <li><strong>Reciprocal Sequence (Ex. 2.4):</strong> For $(1/n)_{n\in\mathbb{Z}_+}$, let $\varepsilon > 0$. By the Archimedean property, choose $N \in \mathbb{Z}_+$ with $N > 1/\varepsilon$. Then for all $n \ge N$, $|1/n - 0| = 1/n \le 1/N < \varepsilon$, so $1/n \to 0$.</li>
            <li><strong>Shifted Rational (Ex. 2.5):</strong> For $a_n = \frac{2n+1}{n}$ ($n \in \mathbb{Z}_+$), rewrite $|a_n - 2| = \left|\frac{2n+1}{n} - 2\right| = \frac{1}{n}$ first! Given $\varepsilon > 0$, choose $N \in \mathbb{Z}_+$ with $N > 1/\varepsilon$; then $n \ge N \implies |a_n - 2| = 1/n \le 1/N < \varepsilon$.</li>
            <li><strong>Divergence of $((-1)^n)_{n\in\mathbb{N}}$ (Prop. 2.6):</strong> $(-1)^n$ does not converge to any $L \in \mathbb{R}$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>常值数列（例 2.3）：</strong> $a_n = c$。任给 $\varepsilon > 0$，取 $N = 0$，对一切 $n \ge 0$ 有 $|a_n - c| = 0 < \varepsilon$，故 $a_n \to c$。</li>
            <li><strong>倒数基本极限（例 2.4）：</strong> 对 $(1/n)_{n\in\mathbb{Z}_+}$，任给 $\varepsilon > 0$，由阿基米德性质取正整数 $N > 1/\varepsilon$。当 $n \ge N$ 时，$|1/n - 0| = 1/n \le 1/N < \varepsilon$，故 $1/n \to 0$。</li>
            <li><strong>先化简误差再选 $N$（例 2.5）：</strong> 证 $a_n = \frac{2n+1}{n} \to 2$。草稿第一步永远是<strong>化简 $|a_n - L|$</strong>：$|a_n - 2| = \frac{1}{n}$！任给 $\varepsilon > 0$，取 $N \in \mathbb{Z}_+$ 使 $N > 1/\varepsilon$，则 $n \ge N \implies |a_n - 2| = 1/n \le 1/N < \varepsilon$。</li>
            <li><strong>震荡数列 $((-1)^n)_{n\in\mathbb{N}}$ 发散（命题 2.6）：</strong> 证明数列对<strong>一切</strong> $L \in \mathbb{R}$ 发散，绝不能只试 $L=1$ 和 $L=-1$，必须对任意假想极限 $L$ 用反证法 + 三角不等式导出矛盾！</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Proposition 2.6 ($((-1)^n)$ diverges):</strong></p>
          <ol>
            <li><strong>Step 1 (Assume convergence &amp; choose $\varepsilon = 1/2$ — by Definition 2.2):</strong> Suppose for contradiction that $(-1)^n \to L$ for some $L \in \mathbb{R}$. Applying Definition 2.2 with $\varepsilon = \frac{1}{2} > 0$ (or $\varepsilon = \frac{1}{4}$ as on L3 Slide 31), there exists $N \in \mathbb{N}$ such that $|(-1)^n - L| < \frac{1}{2}$ for all $n \ge N$.</li>
            <li><strong>Step 2 (Evaluate at even and odd indices $\ge N$ — by parity):</strong> Pick an even integer $2k \ge N$ and the next odd integer $2k + 1 \ge N$. Then $|1 - L| < \frac{1}{2}$ and $|-1 - L| = |L + 1| < \frac{1}{2}$.</li>
            <li><strong>Step 3 (Eliminate $L$ to reach a contradiction — by Triangle Inequality, Prop. 1.17):</strong>
            $$2 = |1 - (-1)| = |(1 - L) + (L + 1)| \le |1 - L| + |L + 1| < \frac{1}{2} + \frac{1}{2} = 1,$$
            a contradiction ($2 < 1$). Hence $((-1)^n)$ diverges. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 2.6 严格反证法（讲义取 $\varepsilon = 1/2$，课堂板书取 $\varepsilon = 1/4$）：</strong></p>
          <ol>
            <li><strong>第一步（反证假设并取定 $\varepsilon = 1/2$ —— 依据收敛定义 2.2）：</strong> 假设存在某个 $L \in \mathbb{R}$ 使得 $(-1)^n \to L$。在定义 2.2 中取具体正数 $\varepsilon = \frac{1}{2} > 0$，则存在 $N \in \mathbb{N}$，使一切 $n \ge N$ 满足 $|(-1)^n - L| < \frac{1}{2}$。</li>
            <li><strong>第二步（代入相邻奇偶下标 —— 依据奇偶性）：</strong> 在 $n \ge N$ 的范围里任取一个偶数 $2k \ge N$ 和相邻奇数 $2k + 1 \ge N$，分别代入得 $|1 - L| < \frac{1}{2}$ 与 $|-1 - L| = |L + 1| < \frac{1}{2}$。</li>
            <li><strong>第三步（消去未知极限 $L$ 导出矛盾 —— 依据三角不等式命题 1.17）：</strong>
            $$2 = |1 - (-1)| = |(1 - L) + (L + 1)| \le |1 - L| + |L + 1| < \frac{1}{2} + \frac{1}{2} = 1,$$
            推出矛盾不等式 $2 < 1$（若如 L3 Slide 31 取 $\varepsilon = 1/4$ 则推出 $2 < 1/2$）。故对任何实数 $L$ 均不收敛。 $\square$</li>
          </ol>`
        }
      ]
    },
    {
      id: "2.5",
      titleEn: "2.5–2.6 Uniqueness, Boundedness & Algebra of Sequence Limits (L4)",
      titleZh: "2.5–2.6 极限唯一性、收敛必有界与极限四则运算法则 (L4)",
      intuition: {
        en: String.raw`<p><strong>Three Proof Tricks Every Analysis Student Must Internalize (L4):</strong></p>
        <ul>
          <li><strong>Separating Two Distinct Targets ($L \neq M$):</strong> Set $\varepsilon = \frac{|L - M|}{3} > 0$ (or $\frac{|L - M|}{4}$ on the L4 board) so the neighbourhoods around $L$ and $M$ cannot overlap!</li>
          <li><strong>Tail + Finite Head = Global Bound:</strong> Convergence controls $n \ge N$ (via $\varepsilon = 1 \implies |a_n| < |L| + 1$), and there are only <em>finitely many</em> earlier terms $a_0, \dots, a_{N-1}$—take the $\max$ of both!</li>
          <li><strong>Splitting Error Budgets:</strong> For $a_n + b_n \to a + b$, give each term $\varepsilon/2$; for $a_n b_n \to ab$, insert the bridge $a_n b$ via $a_n b_n - ab = a_n(b_n - b) + b(a_n - a)$ and bound $|a_n| \le M$!</li>
        </ul>`,
        zh: String.raw`<p><strong>L4 三大核心分析放缩方法：</strong></p>
        <ul>
          <li><strong>隔离两个不同极限（证唯一性）：</strong> 若 $L \neq M$，取半径 $\varepsilon = \frac{|L - M|}{3} > 0$（课堂板书取 $\frac{|L-M|}{4}$），让以 $L, M$ 为心的两个开球互不相交！</li>
          <li><strong>“尾部靠极限 + 头部靠有限取大”（证有界性）：</strong> 取固定 $\varepsilon = 1$ 锁住 $n \ge N$ 的无穷尾巴（$|a_n| < |L| + 1$），再把前面仅有的 $N$ 个项 $|a_0|, \dots, |a_{N-1}|$ 一起塞进 $\max$！</li>
          <li><strong>“误差平摊”与“插项拆桥”（证四则运算）：</strong> 加法平分预算各给 $\varepsilon/2$；乘法无中生有插入混合项 $a_n b$：$a_n b_n - ab = a_n(b_n - b) + b(a_n - a)$，再用收敛必有界把变动的 $|a_n|$ 压成常数 $M$！</li>
        </ul>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 2.9, Definition 2.10 & Theorem 2.11 (Uniqueness of Limits & Convergent ⟹ Bounded)",
          labelZh: "定理 2.9、定义 2.10 与定理 2.11（极限唯一性与收敛数列必有界）",
          contentEn: String.raw`<ul>
            <li><strong>Theorem 2.9 (Uniqueness):</strong> If $a_n \to L$ and $a_n \to M$, then $L = M$.</li>
            <li><strong>Definition 2.10 (Bounded Sequence, Notes p. 20 / PDF p. 26):</strong> $(a_n)_{n\in\mathbb{N}}$ is <strong>bounded</strong> if $\exists M > 0$ such that $|a_n| \le M$ for all $n \in \mathbb{N}$ (so all values lie in $[-M, M]$).</li>
            <li><strong>Theorem 2.11:</strong> Every convergent sequence is bounded. <em>(Warning: The converse is FALSE—$((-1)^n)$ satisfies $|(-1)^n| = 1 \le 1$ yet diverges!)</em></li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>定理 2.9（极限唯一性）：</strong> 若 $a_n \to L$ 且 $a_n \to M$，则必有 $L = M$（唯此我们才有资格把极限记为单值符号 $\lim_{n\to\infty} a_n$）。</li>
            <li><strong>定义 2.10（有界数列，讲义 p. 20 / PDF p. 26）：</strong> 若存在常数 $M > 0$ 使得对一切 $n \in \mathbb{N}$ 均有 $|a_n| \le M$（即值集落在 $[-M, M]$ 内），称 $(a_n)$ 有界。</li>
            <li><strong>定理 2.11（收敛必有界）：</strong> 任何收敛数列必为有界数列。<em>（<strong>逆命题不成立！</strong> 有界只是收敛的必要非充分条件，标准反例：$a_n = (-1)^n$ 有界但发散；同理无界数列如 $a_n = n$ 由逆否命题立知必发散！）</em></li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Theorem 2.9 (Uniqueness):</strong></p>
          <ol>
            <li><strong>Step 1 (Separate distinct targets — by Definition 2.2):</strong> Suppose $L \neq M$, so $|L - M| > 0$. Set $\varepsilon = \frac{|L - M|}{3} > 0$. Choose $N_1 \in \mathbb{N}$ with $|a_n - L| < \varepsilon$ for all $n \ge N_1$, and $N_2 \in \mathbb{N}$ with $|a_n - M| < \varepsilon$ for all $n \ge N_2$.</li>
            <li><strong>Step 2 (Combine at common index $n = \max\{N_1, N_2\}$ — by Corollary 1.18):</strong> For $n = \max\{N_1, N_2\}$,
            $$|L - M| \le |L - a_n| + |a_n - M| < \frac{|L - M|}{3} + \frac{|L - M|}{3} = \frac{2}{3}|L - M|,$$
            contradicting $|L - M| > 0$. Hence $L = M$.</li>
          </ol>
          <p><strong>Proof of Theorem 2.11 (Convergent $\implies$ Bounded):</strong></p>
          <ol>
            <li><strong>Step 1 (Bound the infinite tail — by Definition 2.2 with $\varepsilon = 1$):</strong> Suppose $(a_n)_{n\in\mathbb{N}} \to L$. Taking $\varepsilon = 1$, choose $N \in \mathbb{N}$ such that $|a_n - L| < 1$ for all $n \ge N$. By Proposition 1.17, for all $n \ge N$, $|a_n| = |(a_n - L) + L| \le |a_n - L| + |L| < 1 + |L|$.</li>
            <li><strong>Step 2 (Include the finite initial terms — by Definition 2.10):</strong> Define $M := 1 + \max\{|a_0|, |a_1|, \dots, |a_{N-1}|, |L|\}$ (or $1 + |L|$ if $N = 0$). Then $|a_n| \le M$ for both $0 \le n < N$ and $n \ge N$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>定理 2.9 证明：</strong></p>
          <ol>
            <li><strong>第一步（取半径隔离两极限 —— 依据定义 2.2）：</strong> 反证法。假设 $L \neq M$，则 $|L - M| > 0$。令 $\varepsilon = \frac{|L - M|}{3} > 0$（L4 板书亦可用 $\frac{|L - M|}{4}$），由收敛定义分别存在 $N_1, N_2 \in \mathbb{N}$ 使 $n \ge N_1 \implies |a_n - L| < \varepsilon$ 且 $n \ge N_2 \implies |a_n - M| < \varepsilon$。</li>
            <li><strong>第二步（在公共下标处插项放缩 —— 依据推论 1.18）：</strong> 取 $n = \max\{N_1, N_2\}$，由距离三角不等式得
            $$|L - M| \le |L - a_n| + |a_n - M| < \frac{|L - M|}{3} + \frac{|L - M|}{3} = \frac{2}{3}|L - M|,$$
            与 $|L - M| > 0$ 矛盾！故 $L = M$。</li>
          </ol>
          <p><strong>定理 2.11 证明（注意首项从 $a_0$ 开始！）：</strong></p>
          <ol>
            <li><strong>第一步（固定 $\varepsilon = 1$ 控制无穷尾部 —— 依据定义 2.2 与命题 1.17）：</strong> 设 $(a_n)_{n\in\mathbb{N}} \to L$。取 $\varepsilon = 1$，存在 $N \in \mathbb{N}$ 使 $n \ge N$ 时 $|a_n - L| < 1$，从而 $|a_n| \le |a_n - L| + |L| < 1 + |L|$。</li>
            <li><strong>第二步（合并前有限项 —— 依据定义 2.10）：</strong> 令 $M := 1 + \max\{|a_0|, |a_1|, \dots, |a_{N-1}|, |L|\}$（当 $N=0$ 时取 $M = 1 + |L|$）。则无论 $0 \le n < N$ 还是 $n \ge N$，恒有 $|a_n| \le M$。 $\square$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Theorem 2.12 & Examples 2.13–2.14 (Algebra of Sequence Limits & Rational Sequences)",
          labelZh: "定理 2.12 与例 2.13–2.14（数列极限四则运算法则与有理分式求极限规范）",
          contentEn: String.raw`<p>Suppose $a_n \to a$ and $b_n \to b$ in $\mathbb{R}$, and let $c \in \mathbb{R}$. Then:</p>
          <ol>
            <li><strong>Sum / Difference:</strong> $a_n + b_n \to a + b$ and $a_n - b_n \to a - b$.</li>
            <li><strong>Scalar Multiple:</strong> $c a_n \to c a$.</li>
            <li><strong>Product:</strong> $a_n b_n \to a b$ (by induction, $1/n^k \to 0$ for every $k \in \mathbb{Z}_+$).</li>
            <li><strong>Quotient:</strong> If $b \neq 0$, then $b_n \neq 0$ eventually (for all $n \ge N_0$), and $\frac{a_n}{b_n} \to \frac{a}{b}$.</li>
          </ol>
          <p><strong>Simple Rational Expression (Example 2.13, Notes p. 22 / PDF p. 28):</strong> For $n \in \mathbb{Z}_+$, using the constant, sum, and scalar rules together with $\frac{1}{n} \to 0$ gives $\frac{3n + 1}{n} = 3 + \frac{1}{n} \to 3 + 0 = 3$.</p>
          <p><strong>Comparing Highest Powers (Example 2.14, Notes p. 22 / PDF p. 28):</strong> Never apply the quotient law directly to $\frac{3n^2 + n}{n^2 - 2n + 1}$ because top and bottom diverge to $+\infty$! Instead, for $n \ge 2$ (where $n^2 - 2n + 1 = (n-1)^2 > 0$), divide numerator and denominator by $n^2$:</p>
          $$\frac{3n^2 + n}{n^2 - 2n + 1} = \frac{3 + \frac{1}{n}}{1 - \frac{2}{n} + \frac{1}{n^2}} \xrightarrow[n\to\infty]{\text{Thm. 2.12}} \frac{3 + 0}{1 - 0 + 0} = 3.$$`,
          contentZh: String.raw`<p>设 $a_n \to a \in \mathbb{R}$，$b_n \to b \in \mathbb{R}$，$c \in \mathbb{R}$ 为常数，则：</p>
          <ol>
            <li><strong>线性加减法则：</strong> $a_n \pm b_n \to a \pm b$；<strong>数乘法则：</strong> $c a_n \to c a$。</li>
            <li><strong>乘法法则：</strong> $a_n b_n \to a b$（由此对 $1/n \to 0$ 归纳即得对一切 $k \in \mathbb{Z}_+$ 有 $1/n^k \to 0$）。</li>
            <li><strong>商法则：</strong> 若极限 <strong>$b \neq 0$</strong>，则必存在 $N_0$ 使 $n \ge N_0$ 时恒有 $b_n \neq 0$，且 $\frac{a_n}{b_n} \to \frac{a}{b}$。</li>
          </ol>
          <p><strong>简单有理式拆项求值（例 2.13，讲义 p. 22 / PDF p. 28）：</strong> 对 $n \in \mathbb{Z}_+$，结合常值、加法法则与 $\frac{1}{n} \to 0$，得 $\frac{3n + 1}{n} = 3 + \frac{1}{n} \to 3 + 0 = 3$。</p>
          <p><strong>比较最高次幂规范模板（例 2.14，讲义 p. 22 / PDF p. 28）：</strong> 求 $\lim_{n\to\infty}\frac{3n^2 + n}{n^2 - 2n + 1}$ 时，分子分母均趋于无穷，<strong>绝不能直接拆成极限之商</strong>！当 $n \ge 2$ 时分母 $(n-1)^2 \neq 0$，上下同除以最高次幂 $n^2$ 暴露出收敛项：</p>
          $$\frac{3n^2 + n}{n^2 - 2n + 1} = \frac{3 + \frac{1}{n}}{1 - \frac{2}{n} + \frac{1}{n^2}} \xrightarrow[n\to\infty]{\text{定理 2.12（分母极限 } 1 \neq 0\text{）}} \frac{3 + 0}{1 - 0 + 0} = 3.$$`,
          proofEn: String.raw`<p><strong>Key Proof Ideas of Theorem 2.12 (Notes Sec. 2.6):</strong></p>
          <ul>
            <li><strong>Sum:</strong> Given $\varepsilon > 0$, choose $N_1, N_2$ for $\varepsilon/2$; for $n \ge \max\{N_1, N_2\}$, $|(a_n+b_n)-(a+b)| \le |a_n-a| + |b_n-b| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$.</li>
            <li><strong>Scalar:</strong> Trivial if $c = 0$; if $c \neq 0$, choose $N$ so $|a_n - a| < \frac{\varepsilon}{|c|}$.</li>
            <li><strong>Product:</strong> By Thm. 2.11, choose $M > 0$ with $|a_n| \le M$ for all $n$. Write $|a_n b_n - ab| = |a_n(b_n - b) + b(a_n - a)| \le M|b_n - b| + |b||a_n - a|$, and make $|b_n - b| < \frac{\varepsilon}{2M}$ and $|a_n - a| < \frac{\varepsilon}{2(|b| + 1)}$ (adding $+1$ avoids dividing by $0$ when $b = 0$!).</li>
            <li><strong>Reciprocal $1/b_n \to 1/b$ ($b \neq 0$):</strong> First choose $N_0$ with $|b_n - b| < \frac{|b|}{2}$ for $n \ge N_0$; by Reverse Triangle Inequality, $|b_n| \ge |b| - |b_n - b| > \frac{|b|}{2} > 0$. Then for $n \ge N_0$, $\left|\frac{1}{b_n} - \frac{1}{b}\right| = \frac{|b_n - b|}{|b_n||b|} < \frac{2}{|b|^2}|b_n - b|$, so requiring $|b_n - b| < \frac{|b|^2 \varepsilon}{2}$ finishes the proof, and $\frac{a_n}{b_n} = a_n \cdot \frac{1}{b_n} \to \frac{a}{b}$. $\square$</li>
          </ul>`,
          proofZh: String.raw`<p><strong>定理 2.12 核心证明精要（讲义 2.6 节四大防除以零技巧）：</strong></p>
          <ul>
            <li><strong>加法：</strong> 将 $\varepsilon$ 对半拆为 $\varepsilon/2 + \varepsilon/2$，取 $N = \max\{N_1, N_2\}$。</li>
            <li><strong>数乘：</strong> 先单独讨论 $c = 0$，当 $c \neq 0$ 时方可令 $|a_n - a| < \varepsilon/|c|$。</li>
            <li><strong>乘法：</strong> 由定理 2.11 取正上界 $|a_n| \le M\ (M>0)$，拆项 $|a_n b_n - ab| \le M|b_n - b| + |b||a_n - a|$，分别令 $|b_n - b| < \frac{\varepsilon}{2M}$ 且 $|a_n - a| < \frac{\varepsilon}{2(|b|+1)}$（分母写成 $|b|+1$ 巧妙避开了 $b=0$ 的分类讨论！）。</li>
            <li><strong>倒数与商（$b \neq 0$）：</strong> 先取 $N_0$ 使 $|b_n - b| < \frac{|b|}{2}$，由反向三角不等式得正下界 $|b_n| \ge |b| - |b_n - b| > \frac{|b|}{2} > 0$（从而 $b_n \neq 0$！）。于是 $\left|\frac{1}{b_n} - \frac{1}{b}\right| = \frac{|b_n - b|}{|b_n||b|} < \frac{2}{|b|^2}|b_n - b|$，再令 $|b_n - b| < \frac{|b|^2\varepsilon}{2}$ 即证 $1/b_n \to 1/b$，最后套乘法法则得 $a_n \cdot (1/b_n) \to a/b$。 $\square$</li>
          </ul>`
        }
      ]
    },
    {
      id: "2.7",
      titleEn: "2.7–2.8 Order Preservation, Squeeze Theorem, Divergence to ±∞ & Geometric Sequences (L4)",
      titleZh: "2.7–2.8 保序性、夹逼定理、定方向趋于无穷与等比数列全分类 (L4)",
      intuition: {
        en: String.raw`<p><strong>The Two-Policemen (Squeeze) Picture:</strong> Even if a middle sequence $b_n$ wiggles wildly (like $\frac{\sin n}{n}$ or $\frac{(-1)^n}{n}$), if you trap it between two simpler sequences $a_n \le b_n \le c_n$ that both march to the <em>same</em> limit $L$, then $b_n$ is forced into $L$ too!</p>
        <p><strong>Unbounded vs. $a_n \to +\infty$ (L4 Slide 41 &amp; Ex. 2.26(4)):</strong> Saying $a_n \to +\infty$ is much stronger than saying $(a_n)$ is unbounded above: $a_n \to +\infty$ demands that <em>every</em> term from $N$ onwards stays above $M$, whereas $(-1)^n n$ or $n \sin n$ keeps dropping back down!</p>`,
        zh: String.raw`<p><strong>夹逼定理（Squeeze Theorem）的“双警押解”直觉：</strong> 哪怕中间数列 $b_n$（如 $\frac{\sin n}{n}$ 或 $\frac{(-1)^n}{n}$）带震荡甚至难以直接解不等式，只要能为它找到左右两个“护卫” $a_n \le b_n \le c_n$，且左右护卫走向<strong>同一个终点 $L$</strong>，中间的 $b_n$ 就受两侧约束，必收敛于 $L$！</p>
        <p><strong>“无上界” $\neq$ “趋于 $+\infty$”（L4 第 41 页与习题 2.26(4) 灵魂辨析）：</strong> $a_n \to +\infty$ 要求从某项 $N$ 往后的<strong>每一项</strong>都永久留在任意高线 $M$ 上方；而 $(-1)^n n$ 或 $n \sin n$ 虽然能冲得任意高（无上界），但隔几步又跌回负数或零附近，故<strong>既不收敛，也不趋于 $+\infty$</strong>！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Proposition 2.16, Theorem 2.18, Example 2.19 & Remark 2.20 (Order Preservation & Squeeze Theorem)",
          labelZh: "命题 2.16、定理 2.18、例 2.19 与注记 2.20（保序性与夹逼定理）",
          contentEn: String.raw`<ul>
            <li><strong>Proposition 2.16 (Order Preservation):</strong> If $a_n \to a$, $b_n \to b$, and $a_n \le b_n$ eventually ($\forall n \ge N_0$), then $a \le b$. <em>(Strict inequality $a_n < b_n$ does NOT preserve strictness: $0 < 1/n$ yet $\lim 0 = \lim(1/n) = 0$!)</em></li>
            <li><strong>Theorem 2.18 (Squeeze Theorem):</strong> Suppose $a_n \le b_n \le c_n$ eventually ($\forall n \ge N_0$) and $a_n \to L$ and $c_n \to L$. Then $b_n \to L$.</li>
            <li><strong>Standard Squeeze Applications:</strong> For $n \in \mathbb{Z}_+$, $-\frac{1}{n} \le \frac{(-1)^n}{n} \le \frac{1}{n} \implies \frac{(-1)^n}{n} \to 0$ (Ex. 2.19), and since $|\sin x| \le 1$, $-\frac{1}{n} \le \frac{\sin n}{n} \le \frac{1}{n} \implies \frac{\sin n}{n} \to 0$ (Remark 2.20).</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>命题 2.16（极限保序性）：</strong> 若 $a_n \to a,\ b_n \to b$，且从某项起 $a_n \le b_n$（$\forall n \ge N_0$），则 $a \le b$。<em>（切记：严格不等号 $a_n < b_n$ 取极限后必须改成 $\le$，如 $0 < 1/n$ 两端极限均为 $0$！）</em></li>
            <li><strong>定理 2.18（夹逼定理）：</strong> 若从某项起满足 $a_n \le b_n \le c_n$（$\forall n \ge N_0$），且两侧极限相等 $\lim_{n\to\infty} a_n = \lim_{n\to\infty} c_n = L$，则必有 $\lim_{n\to\infty} b_n = L$。</li>
            <li><strong>经典应用（例 2.19 &amp; 注记 2.20）：</strong> 利用 $-1 \le (-1)^n \le 1$ 与 $-1 \le \sin n \le 1$，对 $n \in \mathbb{Z}_+$ 同除以 $n > 0$ 得 $-\frac{1}{n} \le \frac{(-1)^n}{n} \le \frac{1}{n}$ 及 $-\frac{1}{n} \le \frac{\sin n}{n} \le \frac{1}{n}$；因 $\pm\frac{1}{n} \to 0$，由夹逼定理立得两者极限均为 $0$。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Proof of Proposition 2.16 (Order Preservation):</strong></p>
          <ol>
            <li><strong>Step 1 (Assume $a > b$ &amp; choose $\varepsilon = (a - b)/2$ — by Definition 2.2):</strong> Suppose for contradiction that $a > b$, and set $\varepsilon = \frac{a - b}{2} > 0$. Choose $N_1, N_2 \in \mathbb{N}$ so $|a_n - a| < \varepsilon$ for $n \ge N_1$ and $|b_n - b| < \varepsilon$ for $n \ge N_2$.</li>
            <li><strong>Step 2 (Compare at $n = \max\{N_0, N_1, N_2\}$ — by midpoint separation):</strong> At $n = \max\{N_0, N_1, N_2\}$, we have $a_n > a - \varepsilon = \frac{a+b}{2}$ and $b_n < b + \varepsilon = \frac{a+b}{2}$, giving $b_n < a_n$, contradicting $a_n \le b_n$.</li>
          </ol>
          <p><strong>Proof of Theorem 2.18 (Squeeze Theorem):</strong></p>
          <ol>
            <li><strong>Step 1 (Choose thresholds for the outer sequences — by Definition 2.2):</strong> Let $\varepsilon > 0$. Since $a_n \to L$ and $c_n \to L$, choose $N_1 \in \mathbb{N}$ so $|a_n - L| < \varepsilon$ for $n \ge N_1$, and $N_2 \in \mathbb{N}$ so $|c_n - L| < \varepsilon$ for $n \ge N_2$.</li>
            <li><strong>Step 2 (Trap $b_n$ for $n \ge N = \max\{N_0, N_1, N_2\}$ — by transitivity of $\le$):</strong> For every $n \ge N$,
            $$L - \varepsilon < a_n \le b_n \le c_n < L + \varepsilon \implies |b_n - L| < \varepsilon, \quad \text{so } b_n \to L. \quad \square$$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>命题 2.16 证明：</strong></p>
          <ol>
            <li><strong>第一步（反证设 $a > b$ 并取半径 $\varepsilon = (a-b)/2$ —— 依据定义 2.2）：</strong> 若 $a > b$，取 $\varepsilon = \frac{a - b}{2} > 0$，由 $a_n \to a$ 与 $b_n \to b$ 分别取阈值 $N_1, N_2 \in \mathbb{N}$。</li>
            <li><strong>第二步（在中点 $\frac{a+b}{2}$ 处导出矛盾 —— 依据不等式传递性）：</strong> 当 $n = \max\{N_0, N_1, N_2\}$ 时，既有 $a_n > a - \varepsilon = \frac{a+b}{2}$，又有 $b_n < b + \varepsilon = \frac{a+b}{2}$，从而 $b_n < a_n$，与 $a_n \le b_n$ 矛盾！</li>
          </ol>
          <p><strong>定理 2.18（夹逼定理）规范证明：</strong></p>
          <ol>
            <li><strong>第一步（对左右护卫数列分别取阈值 —— 依据定义 2.2）：</strong> 任给 $\varepsilon > 0$。由 $a_n \to L$ 与 $c_n \to L$，分别存在 $N_1, N_2 \in \mathbb{N}$ 使 $n \ge N_1 \implies L - \varepsilon < a_n < L + \varepsilon$ 且 $n \ge N_2 \implies L - \varepsilon < c_n < L + \varepsilon$。</li>
            <li><strong>第二步（取公共阈值 $N = \max\{N_0, N_1, N_2\}$ 夹住 $b_n$ —— 依据序传递性）：</strong> 对一切 $n \ge N$ 有
            $$L - \varepsilon < a_n \le b_n \le c_n < L + \varepsilon \implies |b_n - L| < \varepsilon, \quad \text{故 } b_n \to L. \quad \square$$</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Definition 2.22, Proposition 2.24 & Example 2.25 (Divergence to ±∞ & Geometric Sequence r^n)",
          labelZh: "定义 2.22、命题 2.24 与例 2.25（趋于正负无穷的定义、倒数性质与等比数列全分类）",
          contentEn: String.raw`<p><strong>Divergence to Infinity (Def. 2.22):</strong></p>
          $$a_n \to +\infty \iff \forall M \in \mathbb{R}\ \exists N \in \mathbb{N}\ \forall n \ge N : a_n > M; \qquad a_n \to -\infty \iff \forall M \in \mathbb{R}\ \exists N \in \mathbb{N}\ \forall n \ge N : a_n < M.$$
          <p><em>Important:</em> In J1MFC, $a_n \to \pm\infty$ is still classified as <strong>divergent</strong> (it describes <em>how</em> $(a_n)$ diverges; finite limit laws do NOT apply to $\pm\infty$!).</p>
          <ul>
            <li><strong>Proposition 2.24 (Reciprocals of Sequences Diverging to $+\infty$, Notes p. 25 / PDF p. 31):</strong> If $a_n \to +\infty$, then $a_n > 0$ eventually and $\frac{1}{a_n} \to 0$ (likewise, if $a_n \to -\infty$, then $a_n < 0$ eventually and $\frac{1}{a_n} \to 0$).</li>
            <li><strong>Geometric Sequence $(r^n)_{n\in\mathbb{N}}$ Classification (Example 2.25):</strong>
              <ul>
                <li>$|r| < 1$: $r^n \to 0$ (converges);</li>
                <li>$r = 1$: $r^n = 1 \to 1$ (converges);</li>
                <li>$r > 1$: $r^n \to +\infty$ (diverges to $+\infty$);</li>
                <li>$r \le -1$: diverges by oscillation ($r = -1$ gives $(-1)^n$; $r < -1$ has unbounded alternating signs).</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<p><strong>定方向趋于无穷（定义 2.22）：</strong></p>
          $$a_n \to +\infty \iff \forall M \in \mathbb{R}\ \exists N \in \mathbb{N}\ \forall n \ge N : a_n > M; \qquad a_n \to -\infty \iff \forall M \in \mathbb{R}\ \exists N \in \mathbb{N}\ \forall n \ge N : a_n < M.$$
          <p><em>关键术语约定：</em> 在本课程中，$a_n \to \pm\infty$ 依然属于<strong>发散数列</strong>（只是指明了发散的方向，<strong>有限极限的四则运算法则绝不能直接套用于 $\pm\infty$</strong>！例如 $\sqrt{n} \to +\infty$ 的证明：对 $M > 0$ 取整数 $N > M^2$，则 $n \ge N \implies \sqrt{n} > M$）。</p>
          <ul>
            <li><strong>命题 2.24（讲义 p. 25 / PDF p. 31）：</strong> 若 $a_n \to +\infty$，则从某项起 $a_n > 0$ 且 $\frac{1}{a_n} \to 0$（同理若 $a_n \to -\infty$，则从某项起 $a_n < 0$ 且 $\frac{1}{a_n} \to 0$）。</li>
            <li><strong>等比数列 $(r^n)_{n\in\mathbb{N}}$ 敛散性全表（例 2.25）：</strong> ① $|r| < 1$ 时 $r^n \to 0$；② $r = 1$ 时 $r^n \to 1$；③ $r > 1$ 时 $r^n \to +\infty$；④ $r \le -1$ 时摆动发散（既不收敛也不趋于 $+\infty$ 或 $-\infty$）。</li>
          </ul>`,
          proofEn: String.raw`<p><strong>Bernoulli's Inequality Proof of Example 2.25 ($r > 1 \implies r^n \to +\infty$ and $|r| < 1 \implies r^n \to 0$):</strong></p>
          <ol>
            <li><strong>Case $r > 1$:</strong> Write $r = 1 + d$ with $d = r - 1 > 0$. By induction (or Binomial Theorem), $(1 + d)^n \ge 1 + nd$ for all $n \in \mathbb{N}$. Given $M \in \mathbb{R}$, choose $N \in \mathbb{N}$ with $N > \frac{\max\{0, M - 1\}}{d}$; then for $n \ge N$, $r^n \ge 1 + nd \ge 1 + Nd > M$, so $r^n \to +\infty$.</li>
            <li><strong>Case $0 < |r| < 1$ ($r = 0$ is trivial):</strong> Put $s = \frac{1}{|r|} > 1$. By Case 1, $s^n \to +\infty$, so Proposition 2.24 gives $|r|^n = \frac{1}{s^n} \to 0$. Since $-|r|^n \le r^n \le |r|^n$, the Squeeze Theorem yields $r^n \to 0$. $\square$</li>
          </ol>`,
          proofZh: String.raw`<p><strong>例 2.25 伯努利不等式经典证明（不用对数直接证 $r^n$ 极限！）：</strong></p>
          <ol>
            <li><strong>先证 $r > 1 \implies r^n \to +\infty$：</strong> 令 $d = r - 1 > 0$，由二项式展开（或归纳法）对一切 $n \in \mathbb{N}$ 有<strong>伯努利不等式</strong> $r^n = (1 + d)^n \ge 1 + nd$。任给 $M \in \mathbb{R}$，取整数 $N > \frac{\max\{0, M-1\}}{d}$，则 $n \ge N$ 时 $r^n \ge 1 + Nd > M$，故 $r^n \to +\infty$。</li>
            <li><strong>再证 $|r| < 1 \implies r^n \to 0$：</strong> $r=0$ 显然；当 $0 < |r| < 1$ 时，令 $s = \frac{1}{|r|} > 1$，由前一步知 $s^n \to +\infty$，结合命题 2.24 立得 $|r|^n = \frac{1}{s^n} \to 0$，再由 $-|r|^n \le r^n \le |r|^n$ 及夹逼定理即证 $r^n \to 0$。 $\square$</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-2-8",
      sourceEn: "Lecture Notes Exercise 2.8 (p. 19 / PDF p. 25; Week 1 Seminar 2 — Then [Part 1] & Independent practice [Part 2])",
      sourceZh: "讲义习题 2.8（p. 19 / PDF p. 25；Week 1 Seminar 2 核心题 Then [第 1 问] 与自主练习 [第 2 问]：直接 ε–N 证明）",
      questionEn: String.raw`<p>Prove directly from the $\varepsilon$–$N$ definition of convergence (Definition 2.2):</p>
      <ol>
        <li>$\displaystyle\lim_{n\to\infty} \frac{4}{n + 2} = 0$ for $(a_n)_{n\in\mathbb{N}}$.</li>
        <li>$\displaystyle\lim_{n\to\infty} \left(\frac{3n^2 + n + 1}{2n^2} - 1\right) = \frac{1}{2}$ for $(b_n)_{n\in\mathbb{Z}_+}$.</li>
      </ol>`,
      questionZh: String.raw`<p>严格从收敛的 $\varepsilon$–$N$ 定义（定义 2.2，不得引用极限四则运算法则）出发直接证明：</p>
      <ol>
        <li>对 $(a_n)_{n\in\mathbb{N}}$，$\displaystyle\lim_{n\to\infty} \frac{4}{n + 2} = 0$。</li>
        <li>对 $(b_n)_{n\in\mathbb{Z}_+}$，$\displaystyle\lim_{n\to\infty} \left(\frac{3n^2 + n + 1}{2n^2} - 1\right) = \frac{1}{2}$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>1. Proof that $\frac{4}{n+2} \to 0$ ($n \in \mathbb{N}$):</strong></p>
      <ol>
        <li><strong>Step 1 (Fix $\varepsilon > 0$ &amp; choose $N$ — by the Archimedean property):</strong> Let $\varepsilon > 0$. By the Archimedean property, choose $N \in \mathbb{N}$ such that $N > \frac{4}{\varepsilon}$.</li>
        <li><strong>Step 2 (Bound the error for $n \ge N$ — by Definition 2.2):</strong> For every $n \ge N$, since $n + 2 > n \ge N > 0$, we have $\left|\frac{4}{n + 2} - 0\right| = \frac{4}{n + 2} < \frac{4}{N} < \varepsilon$. Hence $\lim_{n\to\infty} \frac{4}{n+2} = 0$.</li>
      </ol>
      <p><strong>2. Proof that $b_n = \frac{3n^2+n+1}{2n^2} - 1 \to \frac{1}{2}$ ($n \in \mathbb{Z}_+$):</strong></p>
      <ol>
        <li><strong>Step 1 (Simplify and upper-bound $\left|b_n - \frac{1}{2}\right|$ for $n \ge 1$ — by algebra):</strong> Since $1 \le n \implies n + 1 \le 2n$,
        $$\left|\left(\frac{3n^2 + n + 1}{2n^2} - 1\right) - \frac{1}{2}\right| = \left|\frac{3n^2 + n + 1 - 3n^2}{2n^2}\right| = \frac{n + 1}{2n^2} \le \frac{2n}{2n^2} = \frac{1}{n}.$$</li>
        <li><strong>Step 2 (Choose $N$ &amp; verify $n \ge N$ — by the Archimedean property &amp; Definition 2.2):</strong> Let $\varepsilon > 0$. Choose $N \in \mathbb{Z}_+$ with $N > \frac{1}{\varepsilon}$. For all $n \ge N$, $\left|b_n - \frac{1}{2}\right| = \frac{n + 1}{2n^2} \le \frac{1}{n} \le \frac{1}{N} < \varepsilon$, so $b_n \to \frac{1}{2}$. $\square$</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>1. 证明 $\frac{4}{n+2} \to 0\ (n \in \mathbb{N})$：</strong></p>
      <ol>
        <li><strong>第一步（任给 $\varepsilon > 0$ 并选定整数 $N$ —— 依据阿基米德性质）：</strong> 任给 $\varepsilon > 0$，由阿基米德性质存在 $N \in \mathbb{N}$ 使得 $N > \frac{4}{\varepsilon}$。</li>
        <li><strong>第二步（验证 $n \ge N$ 时的误差上界 —— 依据收敛定义 2.2）：</strong> 对任意 $n \ge N$，因 $n + 2 > N > 0$，有 $\left|\frac{4}{n + 2} - 0\right| = \frac{4}{n + 2} < \frac{4}{N} < \varepsilon$，故 $\lim_{n\to\infty} \frac{4}{n+2} = 0$。</li>
      </ol>
      <p><strong>2. 证明 $b_n = \frac{3n^2+n+1}{2n^2} - 1 \to \frac{1}{2}\ (n \in \mathbb{Z}_+)$：</strong></p>
      <ol>
        <li><strong>第一步（通分化简并适度放大分子 —— 依据 $n \ge 1 \implies n+1 \le 2n$）：</strong>
        $$\left|b_n - \frac{1}{2}\right| = \left|\frac{3n^2 + n + 1 - 2n^2 - n^2}{2n^2}\right| = \frac{n + 1}{2n^2} \le \frac{2n}{2n^2} = \frac{1}{n}.$$</li>
        <li><strong>第二步（选定整数 $N$ 并完成论证 —— 依据阿基米德性质与定义 2.2）：</strong> 任给 $\varepsilon > 0$，取正整数 $N \in \mathbb{Z}_+$ 满足 $N > \frac{1}{\varepsilon}$。对一切 $n \ge N$，有 $\left|b_n - \frac{1}{2}\right| \le \frac{1}{n} \le \frac{1}{N} < \varepsilon$，故 $b_n \to \frac{1}{2}$。 $\square$</li>
      </ol>`,
      keyPointEn: String.raw`Core $\varepsilon$–$N$ Technique: you never need the smallest possible $N$! Bounding $\frac{n+1}{2n^2} \le \frac{2n}{2n^2} = \frac{1}{n}$ avoids the quadratic formula completely.`,
      keyPointZh: String.raw`$\varepsilon$–$N$ 放缩要点：证明不要求找“最小的 $N$”；把 $\frac{n+1}{2n^2}$ 放大成 $\frac{2n}{2n^2} = \frac{1}{n}$ 即可直接取 $N > 1/\varepsilon$，无需硬解一元二次不等式。`
    },
    {
      id: "mfc-lec-2-15",
      sourceEn: "Lecture Notes Exercise 2.15 (A Bounded Factor and a Null Sequence, p. 22 / PDF p. 28; Week 1 Seminar 2 — Independent practice)",
      sourceZh: "讲义习题 2.15（有界因子与无穷小数列，p. 22 / PDF p. 28；Week 1 Seminar 2 自主练习 Independent practice）",
      questionEn: String.raw`<p>Suppose that $(a_n)_{n\in\mathbb{N}}$ is bounded and $b_n \to 0$. Prove directly from the definitions that</p>
      $$a_n b_n \to 0.$$
      <p>Find a counterexample to show that the boundedness of $(a_n)$ is essential.</p>`,
      questionZh: String.raw`<p>设数列 $(a_n)_{n\in\mathbb{N}}$ 有界，且 $b_n \to 0$。直接根据定义证明：</p>
      $$a_n b_n \to 0.$$
      <p>举出一个反例，说明 $(a_n)$ 的有界性是必不可少的。</p>`,
      solutionEn: String.raw`<p><strong>Key Idea:</strong> Bound $|a_n|$ by a strictly positive constant $M' = M + 1 > 0$ so that $|b_n| < \varepsilon / M'$ controls $|a_n b_n|$ directly; then test unbounded growth rates $n + 1$ and $(n + 1)^2$ against $\frac{1}{n + 1}$ on $\mathbb{N} = \{0, 1, 2, \dots\}$ to break convergence to $0$.</p>
      <p><strong>1. Direct $\varepsilon$–$N$ Proof of $a_n b_n \to 0$:</strong></p>
      <ol>
        <li><strong>Step 1 (Extract a positive bound from Definition 2.10):</strong> Since $(a_n)_{n\in\mathbb{N}}$ is bounded, Definition 2.10 gives $M > 0$ such that $|a_n| \le M$ for all $n \in \mathbb{N}$ (if starting from a non-negative bound $M_0 \ge 0$, set $M' = M_0 + 1 > 0$ so division is always valid, even if $a_n \equiv 0$; here $M' = M + 1 > 0$ works uniformly).</li>
        <li><strong>Step 2 (Choose $N$ using $b_n \to 0$, Definition 2.2):</strong> Let $\varepsilon > 0$. Since $\frac{\varepsilon}{M'} > 0$ and $b_n \to 0$, there exists $N \in \mathbb{N}$ such that $|b_n - 0| = |b_n| < \frac{\varepsilon}{M'}$ for all $n \ge N$.</li>
        <li><strong>Step 3 (Bound the product for $n \ge N$):</strong> For every $n \ge N$,
        $$|a_n b_n - 0| = |a_n||b_n| \le M|b_n| \le M'|b_n| < M' \cdot \frac{\varepsilon}{M'} = \varepsilon.$$
        Hence $a_n b_n \to 0$ by Definition 2.2.</li>
      </ol>
      <p><strong>2. Counterexamples Showing Boundedness of $(a_n)$ Is Essential (with $0 \in \mathbb{N}$):</strong></p>
      <ul>
        <li><strong>Counterexample A (Product converges to $1 \neq 0$):</strong> For $n \in \mathbb{N}$, define $a_n = n + 1$ and $b_n = \frac{1}{n + 1}$ (well-defined at $n = 0$ since $n + 1 \ge 1$). Then $(a_n)$ is unbounded (for any $K > 0$, choosing $n > K$ gives $a_n = n + 1 > K$), and $b_n = \frac{1}{n + 1} \to 0$; however, $a_n b_n = (n + 1)\cdot\frac{1}{n + 1} = 1$ for all $n \in \mathbb{N}$, so $a_n b_n \to 1 \neq 0$.</li>
        <li><strong>Counterexample B (Product diverges to $+\infty$):</strong> Taking $a_n = (n + 1)^2$ (unbounded) and $b_n = \frac{1}{n + 1} \to 0$ on $\mathbb{N}$ gives $a_n b_n = n + 1 \to +\infty$, so $(a_n b_n)$ fails even to converge.</li>
      </ul>
      <p><em>Note on Theorem 2.12:</em> Even in Part 1 where $(a_n)$ is bounded, we cannot simply invoke the Product Law $\lim(a_n b_n) = (\lim a_n)(\lim b_n)$ from Theorem 2.12, because Theorem 2.12 requires <em>both</em> sequences to converge, whereas a bounded sequence such as $a_n = (-1)^n$ has no limit. $\square$</p>`,
      solutionZh: String.raw`<p><strong>破题关键：</strong> 第一问取严格正上界 $M' = M + 1 > 0$ 将 $|b_n|$ 控制在 $\varepsilon / M'$ 以内即可直接按定义夹住乘积；第二问在 $\mathbb{N} = \{0, 1, 2, \dots\}$ 上用下标平移 $n + 1$ 构造无界数列去抵消甚至压倒无穷小 $\frac{1}{n+1}$。</p>
      <p><strong>1. 直接按 $\varepsilon$–$N$ 定义证明 $a_n b_n \to 0$：</strong></p>
      <ol>
        <li><strong>第一步（由有界定义 2.10 提取严格正上界）：</strong> 因 $(a_n)_{n\in\mathbb{N}}$ 有界，由定义 2.10 存在 $M > 0$ 使对一切 $n \in \mathbb{N}$ 有 $|a_n| \le M$。令 $M' = M + 1 > 0$（即便从非负界 $M_0 \ge 0$ 出发，取 $M' = M_0 + 1 > 0$ 也可确保即使 $a_n \equiv 0$ 时下一步也不会出现除以零）。</li>
        <li><strong>第二步（由 $b_n \to 0$ 与定义 2.2 选定阈值 $N$）：</strong> 任给 $\varepsilon > 0$，对正数 $\frac{\varepsilon}{M'} > 0$，存在 $N \in \mathbb{N}$ 使当 $n \ge N$ 时恒有 $|b_n - 0| = |b_n| < \frac{\varepsilon}{M'}$。</li>
        <li><strong>第三步（估计 $n \ge N$ 时的乘积误差）：</strong> 对一切 $n \ge N$，有
        $$|a_n b_n - 0| = |a_n||b_n| \le M|b_n| \le M'|b_n| < M' \cdot \frac{\varepsilon}{M'} = \varepsilon,$$
        故由定义 2.2 知 $a_n b_n \to 0$。</li>
      </ol>
      <p><strong>2. 无界反例（说明 $(a_n)$ 有界必不可少，注意本课程 $0 \in \mathbb{N}$）：</strong></p>
      <ul>
        <li><strong>反例一（乘积收敛但极限非零）：</strong> 对 $n \in \mathbb{N}$ 取 $a_n = n + 1$ 与 $b_n = \frac{1}{n + 1}$（在 $n = 0$ 处分母为 $1 \neq 0$，全程良定义）。此时 $(a_n)$ 无界（对任意 $K > 0$，取 $n > K$ 即有 $a_n = n + 1 > K$），且 $b_n = \frac{1}{n + 1} \to 0$；但对一切 $n \in \mathbb{N}$ 有 $a_n b_n = 1$，故 $a_n b_n \to 1 \neq 0$。</li>
        <li><strong>反例二（乘积发散至 $+\infty$）：</strong> 对 $n \in \mathbb{N}$ 取 $a_n = (n + 1)^2$（无界）与 $b_n = \frac{1}{n + 1} \to 0$，则 $a_n b_n = n + 1 \to +\infty$，乘积数列发散。</li>
      </ul>
      <p><em>补充说明（为何第一问不能直接套定理 2.12）：</em> 定理 2.12 的极限乘法法则要求 $(a_n)$ 与 $(b_n)$ <strong>各自都收敛</strong>才能拆写为 $(\lim a_n)(\lim b_n)$；而第一问仅已知 $(a_n)$ 有界，它完全可能振荡不收敛（如 $a_n = (-1)^n$ 时 $\lim a_n$ 不存在），因此必须回到定义直接证明。 $\square$</p>`,
      keyPointEn: String.raw`Two precision habits in one problem: (1) set $M' = M + 1 > 0$ so $\varepsilon / M'$ never divides by $0$ when $a_n \equiv 0$; (2) since $0 \in \mathbb{N}$ in J1MFC, use $n + 1$ rather than $n$ when writing $\frac{1}{n+1}$ on $\mathbb{N}$.`,
      keyPointZh: String.raw`一题双细节：① 证明时取 $M' = M + 1 > 0$ 彻底杜绝 $a_n \equiv 0$ 时写出 $\varepsilon / 0$ 的漏洞；② 在 $\mathbb{N} = \{0,1,2,\dots\}$ 上构造倒数反例时务必写成 $\frac{1}{n+1}$ 以免在首项 $n = 0$ 处除零。`
    },
    {
      id: "mfc-lec-2-17",
      sourceEn: "Lecture Notes Exercise 2.17 (p. 23 / PDF p. 29; Week 1 Seminar 2 — Start)",
      sourceZh: "讲义习题 2.17（p. 23 / PDF p. 29；Week 1 Seminar 2 开篇题 Start：严格不等式与极限保序性）",
      questionEn: String.raw`<p>Suppose that $a_n < b_n$ for every $n \in \mathbb{Z}_+$ and that both sequences converge. Must $\lim_{n\to\infty} a_n < \lim_{n\to\infty} b_n$ hold? Prove the statement or give a counterexample, and explain why this does not contradict order preservation.</p>`,
      questionZh: String.raw`<p>设对每个 $n \in \mathbb{Z}_+$ 均有 $a_n < b_n$，且两数列均收敛。结论 $\lim_{n\to\infty} a_n < \lim_{n\to\infty} b_n$ 一定成立吗？若成立请给出证明，若不成立请举出反例，并解释为什么这并不违背极限保序性（命题 2.16）。</p>`,
      solutionEn: String.raw`<p><strong>Decision: No (False)</strong> — the strict inequality $\lim_{n\to\infty} a_n < \lim_{n\to\infty} b_n$ need <strong>not</strong> hold.</p>
      <p><strong>Concrete Counterexample:</strong> Define $(a_n)_{n\in\mathbb{Z}_+}$ and $(b_n)_{n\in\mathbb{Z}_+}$ by $a_n = 0$ and $b_n = \frac{1}{n}$ (or on $\mathbb{N}$: $a_n = -\frac{1}{n+1}$ and $b_n = \frac{1}{n+1}$).</p>
      <ul>
        <li><strong>Hypotheses hold:</strong> For every $n \in \mathbb{Z}_+$, $a_n = 0 < \frac{1}{n} = b_n$, and both sequences converge: $\lim_{n\to\infty} a_n = 0$ (Ex. 2.3) and $\lim_{n\to\infty} b_n = 0$ (Ex. 2.4).</li>
        <li><strong>Strict conclusion fails:</strong> $\lim_{n\to\infty} a_n = 0 = \lim_{n\to\infty} b_n$, so $\lim_{n\to\infty} a_n < \lim_{n\to\infty} b_n$ is false.</li>
      </ul>
      <p><strong>Why this does NOT contradict Order Preservation (Proposition 2.16):</strong> Since $a_n < b_n$ implies the weak inequality $a_n \le b_n$ for all $n \in \mathbb{Z}_+$, Proposition 2.16 only concludes the <em>non-strict</em> inequality $\lim_{n\to\infty} a_n \le \lim_{n\to\infty} b_n$. Here $0 \le 0$ holds, so Proposition 2.16 is completely satisfied!</p>`,
      solutionZh: String.raw`<p><strong>判定结论：不一定成立（False）！</strong></p>
      <p><strong>标准极简反例：</strong> 在 $\mathbb{Z}_+$ 上令 $a_n = 0$，$b_n = \frac{1}{n}$（若在 $\mathbb{N}$ 上可令 $a_n = 0,\ b_n = \frac{1}{n+1}$）。</p>
      <ul>
        <li><strong>核验前提全部成立：</strong> 对每个 $n \in \mathbb{Z}_+$，显然 $0 < \frac{1}{n}$ 即 $a_n < b_n$ 严格成立；且 $a_n \to 0$（例 2.3），$b_n \to 0$（例 2.4）均收敛。</li>
        <li><strong>核验严格不等结论不成立：</strong> $\lim_{n\to\infty} a_n = 0 = \lim_{n\to\infty} b_n$，严格小于号退化成了等号！</li>
      </ul>
      <p><strong>为什么这不违背极限保序性（命题 2.16）：</strong> 命题 2.16 的结论本来就只断言<strong>非严格不等式</strong>（$a_n \le b_n \implies \lim_{n\to\infty} a_n \le \lim_{n\to\infty} b_n$）。本反例中由 $a_n < b_n$ 自然有 $a_n \le b_n$，而极限结果 $0 \le 0$ 依然成立，与命题 2.16 完全相容！</p>`,
      keyPointEn: String.raw`Seminar 2 Warm-up stresses: when giving a counterexample, write down concrete formulas AND verify both the hypothesis ($a_n < b_n$, convergence) and the failure of the conclusion ($\lim a_n = \lim b_n$).`,
      keyPointZh: String.raw`Seminar 2 评分标准提醒：举反例必须写出明确通项公式，并同时验算“前提真”与“结论假”两件事，缺一不可。`
    },
    {
      id: "mfc-lec-2-21",
      sourceEn: "Lecture Notes Exercise 2.21 (p. 24 / PDF p. 30; Week 1 Seminar 2 — Independent practice)",
      sourceZh: "讲义习题 2.21（p. 24 / PDF p. 30；Week 1 Seminar 2 自主练习 Independent practice：有理数列极限规范引用与余弦夹逼证明）",
      questionEn: String.raw`<p>1. For $n \in \mathbb{Z}_+$, use the limit laws to evaluate $\displaystyle\lim_{n\to\infty} \frac{2n^2 - 3n + 4}{5n^2 + n}$, stating clearly which limit laws you use.<br/>
      2. Use the Squeeze Theorem to prove $\displaystyle\frac{\cos n}{n^2} \to 0$ for $n \in \mathbb{Z}_+$, stating explicitly which bound on $\cos n$ you use.</p>`,
      questionZh: String.raw`<p>1. 对 $n \in \mathbb{Z}_+$，利用极限运算法则求极限 $\displaystyle\lim_{n\to\infty} \frac{2n^2 - 3n + 4}{5n^2 + n}$，并在推导中明确指明所使用的各条法则。<br/>
      2. 对 $n \in \mathbb{Z}_+$，利用夹逼定理严格证明 $\displaystyle\frac{\cos n}{n^2} \to 0$，并明确写出对 $\cos n$ 所使用的界。</p>`,
      solutionEn: String.raw`<p><strong>1. Rational sequence:</strong> For every $n \in \mathbb{Z}_+$, $5n^2 + n > 0$ and $n^2 > 0$. Dividing numerator and denominator by $n^2$ gives</p>
      $$\frac{2n^2 - 3n + 4}{5n^2 + n} = \frac{2 - \frac{3}{n} + \frac{4}{n^2}}{5 + \frac{1}{n}}.$$
      <p>Since $\frac{1}{n} \to 0$ (Ex. 2.4) and $\frac{1}{n^2} = \frac{1}{n}\cdot\frac{1}{n} \to 0$ (Product Law), the Scalar Multiple and Sum/Difference Laws give $2 - \frac{3}{n} + \frac{4}{n^2} \to 2 - 0 + 0 = 2$ and $5 + \frac{1}{n} \to 5 + 0 = 5$. Because the denominator limit is $5 \neq 0$, the Quotient Law (Thm. 2.12) applies and yields $\lim_{n\to\infty} \frac{2n^2 - 3n + 4}{5n^2 + n} = \frac{2}{5}$.</p>
      <p><strong>2. Squeeze proof for $\frac{\cos n}{n^2}$:</strong> For every $n \in \mathbb{Z}_+$, $-1 \le \cos n \le 1$ and $n^2 > 0$, so</p>
      $$-\frac{1}{n^2} \le \frac{\cos n}{n^2} \le \frac{1}{n^2}.$$
      <p>Since $\frac{1}{n^2} \to 0$ and $-\frac{1}{n^2} \to 0$ (by Scalar Multiple Law with $c = -1$), the Squeeze Theorem (Theorem 2.18) gives $\lim_{n\to\infty} \frac{\cos n}{n^2} = 0$. $\square$</p>`,
      solutionZh: String.raw`<p><strong>1. 有理分式求极限（完整指明法则）：</strong> 对任意 $n \in \mathbb{Z}_+$，有 $5n^2 + n > 0$，分子分母同除以 $n^2$ 得</p>
      $$\frac{2n^2 - 3n + 4}{5n^2 + n} = \frac{2 - \frac{3}{n} + \frac{4}{n^2}}{5 + \frac{1}{n}}.$$
      <p>已知 $\frac{1}{n} \to 0$（例 2.4），由<strong>乘法法则</strong>得 $\frac{1}{n^2} \to 0$；再由<strong>数乘法则与加减法则</strong>得分子收敛于 $2 - 3(0) + 4(0) = 2$，分母收敛于 $5 + 0 = 5$。由于<strong>分母极限 $5 \neq 0$</strong>，由<strong>商法则（定理 2.12）</strong>得原极限为 $\frac{2}{5}$。</p>
      <p><strong>2. 证明 $\frac{\cos n}{n^2} \to 0$：</strong> 对一切 $n \in \mathbb{Z}_+$，由余弦有界性 $-1 \le \cos n \le 1$ 同除以 $n^2 > 0$，得 $-\frac{1}{n^2} \le \frac{\cos n}{n^2} \le \frac{1}{n^2}$。因左右两侧极限均为 $0$，由<strong>夹逼定理（定理 2.18）</strong>立得 $\lim_{n\to\infty} \frac{\cos n}{n^2} = 0$（亦可用习题 2.15“有界 $\cos n$ 乘无穷小 $1/n^2$”直接证得）。 $\square$</p>`,
      keyPointEn: String.raw`Explicitly writing "since the denominator limit is $5 \neq 0$, the Quotient Law applies" is the exact hypothesis check markers look for!`,
      keyPointZh: String.raw`在使用商法则前主动写出一句“因分母极限 $5 \neq 0$”，是完整获得逻辑步骤分的关键细节。`
    },
    {
      id: "mfc-lec-2-26",
      sourceEn: "Lecture Notes Exercise 2.26 (p. 26 / PDF p. 32; Week 1 Seminar 2 — Divergence to infinity [Parts 1 & 3] + Full 4 Parts)",
      sourceZh: "讲义习题 2.26（p. 26 / PDF p. 32；Week 1 Seminar 2 进阶练习 Divergence to infinity [第 1、3 问] 及全 4 问精解）",
      questionEn: String.raw`<p>1. Use Definition 2.22 to prove that $n^2 - 3 \to +\infty$ and that $5 - 2n \to -\infty$.<br/>
      2. Suppose that $a_n > 0$ for every $n \in \mathbb{N}$ and that $a_n \to 0$. Prove that $\frac{1}{a_n} \to +\infty$.<br/>
      3. Suppose that $a_n \to +\infty$ and that $(b_n)_{n\in\mathbb{N}}$ is bounded. Prove that $a_n + b_n \to +\infty$.<br/>
      4. You may assume that $\sin n > 1/2$ holds for infinitely many $n \in \mathbb{N}$, and that $\sin n < -1/2$ also holds for infinitely many $n$. Use these facts to show that $(n \sin n)_{n\in\mathbb{N}}$ is not bounded above but does not diverge to $+\infty$.</p>`,
      questionZh: String.raw`<p>1. 利用定义 2.22 证明：$n^2 - 3 \to +\infty$ 且 $5 - 2n \to -\infty$。<br/>
      2. 设对每个 $n \in \mathbb{N}$ 均有 $a_n > 0$ 且 $a_n \to 0$，证明 $\frac{1}{a_n} \to +\infty$。<br/>
      3. 设 $a_n \to +\infty$ 且 $(b_n)_{n\in\mathbb{N}}$ 有界，证明 $a_n + b_n \to +\infty$。<br/>
      4. 你可以假设对无穷多个 $n \in \mathbb{N}$ 有 $\sin n > 1/2$，且对无穷多个 $n \in \mathbb{N}$ 也有 $\sin n < -1/2$。利用这两个事实证明：$(n \sin n)_{n\in\mathbb{N}}$ 无上界（not bounded above），但却不发散至 $+\infty$。</p>`,
      solutionEn: String.raw`<p><strong>1.</strong> Let $M \in \mathbb{R}$. For $n^2 - 3$: choose $N \in \mathbb{Z}_+ \subseteq \mathbb{N}$ with $N > \max\{1, M + 3\}$. Then for $n \ge N \ge 1$, $n^2 \ge n \ge N > M + 3$, so $n^2 - 3 > M$; hence $n^2 - 3 \to +\infty$. For $5 - 2n$: given $M \in \mathbb{R}$, choose $N \in \mathbb{N}$ with $N > \frac{5 - M}{2}$. Then $n \ge N \implies 2n > 5 - M \implies 5 - 2n < M$; hence $5 - 2n \to -\infty$.</p>
      <p><strong>2.</strong> Let $M \in \mathbb{R}$, and set $M' = \max\{1, M\} > 0$. Since $a_n \to 0$ and $\varepsilon = \frac{1}{M'} > 0$, there exists $N \in \mathbb{N}$ such that $|a_n - 0| = a_n < \frac{1}{M'}$ for all $n \ge N$ (using $a_n > 0$). Taking reciprocals of positive numbers gives $\frac{1}{a_n} > M' \ge M$ for all $n \ge N$. Thus $\frac{1}{a_n} \to +\infty$.</p>
      <p><strong>3.</strong> Since $(b_n)_{n\in\mathbb{N}}$ is bounded, Definition 2.10 gives $B > 0$ with $|b_n| \le B$ (so $b_n \ge -B$) for all $n \in \mathbb{N}$. Given $M \in \mathbb{R}$, since $a_n \to +\infty$, choose $N \in \mathbb{N}$ such that $a_n > M + B$ for all $n \ge N$. Then for $n \ge N$, $a_n + b_n > (M + B) + (-B) = M$, proving $a_n + b_n \to +\infty$.</p>
      <p><strong>4. Analysis of $(n \sin n)_{n\in\mathbb{N}}$:</strong></p>
      <ul>
        <li><strong>Not bounded above:</strong> Let $M \in \mathbb{R}$ be any candidate upper bound, and choose an integer $N_0 > \max\{0, 2M\}$. Since $\sin n > \frac{1}{2}$ holds for infinitely many $n \in \mathbb{N}$, we can pick an index $n \ge N_0$ with $\sin n > \frac{1}{2}$ (note $n > 0$ since $\sin 0 = 0$). Then $n \sin n > \frac{n}{2} > M$, so $M$ is not an upper bound. Hence $(n \sin n)_{n\in\mathbb{N}}$ is not bounded above.</li>
        <li><strong>Does not diverge to $+\infty$:</strong> Take the level $M = 0$ in Definition 2.22. For any proposed threshold $N \in \mathbb{N}$, since $\sin n < -\frac{1}{2}$ holds for infinitely many $n \in \mathbb{N}$, there exists an index $m \ge \max\{N, 1\}$ with $\sin m < -\frac{1}{2}$, giving $m \sin m < -\frac{m}{2} < 0 = M$. Thus no $N$ satisfies $\forall n \ge N,\ n \sin n > 0$, so $n \sin n \not\to +\infty$.</li>
        <li><em>Bonus Proof of the Supplied Fact:</em> Every interval $[2k\pi + \frac{\pi}{6},\ 2k\pi + \frac{5\pi}{6}]$ ($k \in \mathbb{Z}_+$) has length $\frac{2\pi}{3} > 2$, hence contains at least one integer $n_k$ where $\sin n_k \ge \frac{1}{2}$ (and strictly $> \frac{1}{2}$ since $\pi$ is irrational); likewise $[2k\pi + \frac{7\pi}{6},\ 2k\pi + \frac{11\pi}{6}]$ contains $m_k$ with $\sin m_k < -\frac{1}{2}$. $\square$</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>1.</strong> 对 $n^2 - 3$：任给 $M \in \mathbb{R}$，取正整数 $N \in \mathbb{Z}_+ \subseteq \mathbb{N}$ 使 $N > \max\{1, M + 3\}$，则当 $n \ge N \ge 1$ 时有 $n^2 \ge n \ge N > M + 3 \implies n^2 - 3 > M$，故 $n^2 - 3 \to +\infty$。对 $5 - 2n$：任给 $M \in \mathbb{R}$，取 $N \in \mathbb{N}$ 使 $N > \frac{5 - M}{2}$，则 $n \ge N \implies 5 - 2n < M$，故 $5 - 2n \to -\infty$。</p>
      <p><strong>2.</strong> 任给 $M \in \mathbb{R}$，先令 $M' = \max\{1, M\} > 0$（防止 $M \le 0$ 无法做分母！）。因 $a_n \to 0$，对 $\varepsilon = \frac{1}{M'} > 0$ 存在 $N \in \mathbb{N}$ 使 $n \ge N$ 时 $|a_n| = a_n < \frac{1}{M'}$。结合题设 $a_n > 0$ 两边取倒数，得 $\frac{1}{a_n} > M' \ge M$，故 $\frac{1}{a_n} \to +\infty$。（注：若去掉 $a_n > 0$ 条件，$(-1)^n / (n+1) \to 0$ 的倒数 $(-1)^n (n+1)$ 并不趋于 $+\infty$！）</p>
      <p><strong>3.</strong> 因 $(b_n)_{n\in\mathbb{N}}$ 有界，由定义 2.10 存在 $B > 0$ 使对一切 $n \in \mathbb{N}$ 有 $b_n \ge -B$。任给 $M \in \mathbb{R}$，由 $a_n \to +\infty$ 存在 $N \in \mathbb{N}$ 使 $n \ge N$ 时 $a_n > M + B$，于是 $a_n + b_n > (M + B) - B = M$，故 $a_n + b_n \to +\infty$。</p>
      <p><strong>4. 证明 $(n \sin n)_{n\in\mathbb{N}}$ 无上界但不发散至 $+\infty$：</strong></p>
      <ul>
        <li><strong>证无上界：</strong> 任给候选上界 $M \in \mathbb{R}$，取整数 $N_0 > \max\{0, 2M\}$。由题设“有无穷多个 $n \in \mathbb{N}$ 满足 $\sin n > 1/2$”，必存在下标 $n \ge N_0$ 使 $\sin n > 1/2$（注意 $\sin 0 = 0$，故 $n > 0$），从而 $n \sin n > \frac{n}{2} > M$，说明没有任何实数 $M$ 是上界。</li>
        <li><strong>证不趋于 $+\infty$：</strong> 在定义 2.22 中取水平 $M = 0$。对任意给定的阈值 $N \in \mathbb{N}$，由题设“有无穷多个 $n \in \mathbb{N}$ 满足 $\sin n < -1/2$”，必存在下标 $m \ge \max\{N, 1\}$ 使 $\sin m < -1/2$，从而 $m \sin m < -\frac{m}{2} < 0 = M$，违背“$\exists N\ \forall n \ge N : a_n > 0$”，故 $n \sin n \not\to +\infty$。</li>
        <li><em>拓展加餐（如何证明题设中的无穷多点事实）：</em> 对每个 $k \in \mathbb{Z}_+$，区间 $[2k\pi + \frac{\pi}{6},\ 2k\pi + \frac{5\pi}{6}]$ 与 $[2k\pi + \frac{7\pi}{6},\ 2k\pi + \frac{11\pi}{6}]$ 的长度均为 $\frac{2\pi}{3} \approx 2.094 > 2$，各自必含正整数 $n_k, m_k$（且因 $\pi$ 为无理数不会踩到端点），从而直接给出无穷多个 $\sin n_k > 1/2$ 与无穷多个 $\sin m_k < -1/2$！ $\square$</li>
      </ul>`,
      keyPointEn: String.raw`The interval-length $> 2$ trick in Part 4 is an unforgettable gem: any interval of length $> 1$ on $\mathbb{R}$ MUST contain an integer, instantly locating integers where $\sin n \ge 1/2$ and where $\sin n \le -1/2$!`,
      keyPointZh: String.raw`第 4 问“区间长度 $\frac{2\pi}{3} > 2 > 1$ 必含整数”是实分析中的经典技巧：完全不需要知道 $\pi$ 的近似值，就能严格锁定无穷多个正项与无穷多个负项！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Direct ε–N Proofs vs. Limit-Law Calculations",
      titleZh: "题型一：看清指令——“从定义直接证明” vs “用极限运算法则求值”",
      freq: "★★★★★",
      descEn: String.raw`Emphasised in <strong>Week 1 Seminar 2</strong>: if a question says <em>"Prove directly from the definition"</em> (like Ex. 2.8), quoting Theorem 2.12 earns zero method marks—you must start with "Let $\varepsilon > 0$", simplify $|a_n - L|$ to an upper bound like $C/n$, choose $N$ via the Archimedean property, and conclude $|a_n - L| < \varepsilon$ for $n \ge N$. Conversely, if asked to <em>evaluate</em> a rational limit (Ex. 2.14, 2.21), divide by $n^k$ and explicitly check that the denominator limit is non-zero!`,
      descZh: String.raw`<strong>Week 1 Seminar 2 首要审题铁律：</strong> 若题目写明 <em>“Prove directly from the definition”</em>（如习题 2.8），引用四则运算法则将不得步骤分——必须严格按“任给 $\varepsilon > 0 \to$ 放大 $|a_n - L| \le C/n \to$ 取整数 $N > C/\varepsilon \to$ 验证 $n \ge N$”四步作答；若要求求有理分式极限（例 2.14、习题 2.21），则上下同除最高次幂并指明分母极限 $\neq 0$。`
    },
    {
      titleEn: "Pattern 2: Bounded × Null & Squeeze Theorem for Oscillating Sequences",
      titleZh: "题型二：含 (-1)^n, sin n, cos n 震荡因子的夹逼与“有界乘无穷小”",
      freq: "★★★★★",
      descEn: String.raw`Whenever $\lim a_n$ fails to exist due to $(-1)^n$, $\sin n$, or $\cos n$ (Ex. 2.15, 2.19, 2.21(2)), Theorem 2.12's product rule is illegal! Bound the oscillating factor between $-1$ and $1$, divide by the positive growing denominator, and invoke the Squeeze Theorem (Theorem 2.18).`,
      descZh: String.raw`遇到 $(-1)^n, \sin n, \cos n$ 等极限不存在的震荡因子（习题 2.15、例 2.19、习题 2.21(2)），<strong>严禁拆成两极限相乘</strong>！标准解法是用 $-1 \le \sin n \le 1$ 构造双侧不等式并调用夹逼定理（定理 2.18），或直接引用习题 2.15“有界数列乘无穷小收敛于 $0$”。`
    },
    {
      titleEn: "Pattern 3: Sequence True/False Diagnostics & Counterexample Bank",
      titleZh: "题型三：数列概念辨析与高频标准反例库",
      freq: "★★★★☆",
      descEn: String.raw`Keep four instant counterexamples at your fingertips: (1) Bounded $\not\implies$ convergent: $a_n = (-1)^n$; (2) Strict $a_n < b_n \not\implies \lim a_n < \lim b_n$: $0 < 1/n$; (3) $a_n \to 0 \not\implies 1/a_n \to +\infty$ without $a_n > 0$: $a_n = (-1)^n/(n+1)$; (4) Unbounded above $\not\implies a_n \to +\infty$: $a_n = (-1)^n n$ or $n \sin n$.`,
      descZh: String.raw`熟练掌握四大高频标准反例应对判断正误题：① 有界未必收敛：$a_n = (-1)^n$；② 严格小于未必保持严格小于：$0 < 1/n$；③ 无保号条件时 $a_n \to 0$ 未必有 $1/a_n \to +\infty$：$a_n = (-1)^n/(n+1)$；④ 无上界未必趋于 $+\infty$：$a_n = (-1)^n n$（或 $n\sin n$）。`
    },
    {
      titleEn: "Pattern 4 (2018–2026 Past Exams & Feedback): Variable-Length Sums, Binomial Squeeze for n²/2ⁿ & Monotone vs. Oscillating Recursions",
      titleZh: "题型四（2018–2026 历年真题与考官 Feedback）：变项数和 ∑ₖ₌₁ⁿ 夹逼、二项式放缩 n²/2ⁿ 与递推数列单调/震荡辨析",
      freq: "★★★★★",
      descEn: String.raw`Directly tested across <strong>2018–19 Q3/Q9, 2019–20 Q3/Q9, 2020–21 Q2, 2021–22 Q1/Q4 &amp; 2022–23 Q1</strong>: (1) In $\varepsilon$–$N$ proofs, <strong>fix $\varepsilon > 0$ at the very start</strong> and choose $N$ depending on $\varepsilon$, never the reverse (2018–19 &amp; 2019–20 Feedback). (2) In $z_n = \sum_{k=1}^n \frac{1}{\sqrt{n^2+k}}$ (2022–23 Q1(a)(iii)), never claim "each summand $\to 0 \implies z_n \to 0$" because the number of summands $n$ grows to $\infty$; bound all $n$ terms between $x_n = \frac{n}{\sqrt{n^2+n}}$ and $y_n = \frac{n}{\sqrt{n^2+1}}$. (3) When asked to prove $\lim \frac{n^2}{2^n} = 0$ (2021–22 Q1(c)) or $\lim \sqrt[n]{2} = 1$ (2018–19 Q3(c)), do NOT merely state "$2^n$ grows faster than $n^2$" (which is what you are asked to prove!)—use binomial expansion $2^n > \binom{n}{3}$ or Bernoulli's inequality! (4) <strong>Recursive Sequences &amp; 2026–27 Syllabus Scope:</strong> Legacy J1RAC/J1RA papers often used the <strong>Monotone Convergence Theorem (MCT)</strong> <em>[Legacy Exam Enrichment — omitted from 2026–27 J1MFC Notes Ch 2: every non-decreasing sequence bounded above converges to $\sup\{a_n\}$, and every non-increasing sequence bounded below converges to $\inf\{a_n\}$]</em>. Always check $a_1, a_2, a_3$ first ($5x_{n+1} = x_n^2 + 6$ in 2018–19 Q9 is decreasing, whereas $a_{n+1} = 2 + 1/a_n$ in 2022–23 Q1(c) alternates around $1+\sqrt{2}$!), and remember that both recursions also admit a <strong>100% in-syllabus 2026–27 contraction + Squeeze proof</strong> ($|x_{n+1} - L| \le c|x_n - L|$ with $0 < c < 1$, via Example 2.25 &amp; Theorem 2.18)!`,
      descZh: String.raw`<strong>2018–2026 八届真题与官方考官 Feedback 核心总结</strong>（见 2018–19 Q3/Q9、2019–20 Q3/Q9、2020–21 Q2、2021–22 Q1/Q4、2022–23 Q1）：① 写 $\varepsilon$–$N$ 证明必须<strong>开头先固定任意 $\varepsilon > 0$</strong>，再由 $\varepsilon$ 决定 $N$（2018–19、2019–20 考官点名批评顺序写反）；② 求变项数和 $z_n = \sum_{k=1}^n \frac{1}{\sqrt{n^2+k}}$（2022–23 Q1(a)(iii)）严禁说“通项趋于 $0$ 故和趋于 $0$”，必须用首尾项夹逼；③ 求 $\lim \frac{n^2}{2^n} = 0$（2021–22 Q1(c)）或 $\lim \sqrt[n]{2} = 1$（2018–19 Q3(c)）时，考官强调<strong>不能直接断言“指数比幂函数增长快”</strong>（这正是待证结论！），需用二项式展开 $2^n > \binom{n}{3}$ 或伯努利不等式夹逼；④ <strong>递推数列与 2026–27 考纲衔接：</strong> 往年 J1RAC/J1RA 试卷常考查<strong>单调收敛定理（MCT）</strong><em>【旧卷拓展知识 —— 2026–27 现行讲义第 2 章已略去：单调不减有上界数列必收敛于 $\sup\{a_n\}$，单调不增有下界数列必收敛于 $\inf\{a_n\}$】</em>。做题时先算 $a_1, a_2, a_3$ 检验单调性（$5x_{n+1}=x_n^2+6$ 本身递减，而 $a_{n+1}=2+1/a_n$ 正负交错不单调！），并掌握完全属于 <strong>2026–27 现行考纲的不动点压缩 + 夹逼证法</strong>（$|x_{n+1}-L| \le c|x_n-L|,\ 0 < c < 1$，仅用等比例 2.25 与夹逼定理 2.18）！`
    }
  ],
  practiceQuestions: []
};

CourseHub.data("mfc").ch2.practiceQuestions = [
  {
    id: "mfc-ch2-q1",
    type: "tf",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · Sec. 2.1–2.5 Sequence vs. Set & Boundedness",
    sourceTagZh: "强化改编题 · 2.1–2.5 节数列与值集、有界与收敛逻辑辨析",
    questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong> (prove briefly or give a concrete counterexample):</p>
    <ol>
      <li>The sequences $a_n = (-1)^n$ ($n \in \mathbb{N}$) and $b_n = (-1)^{n+1}$ ($n \in \mathbb{N}$) are equal because $\{a_n : n \in \mathbb{N}\} = \{b_n : n \in \mathbb{N}\} = \{-1, 1\}$.</li>
      <li>If a sequence $(a_n)$ is unbounded, then $(a_n)$ cannot converge to any real number.</li>
      <li>If $a_n + b_n$ converges, then both $(a_n)$ and $(b_n)$ must converge.</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列命题的<strong>真假（True / False）</strong>，并给出简要证明或具体反例：</p>
    <ol>
      <li>数列 $a_n = (-1)^n\ (n \in \mathbb{N})$ 与 $b_n = (-1)^{n+1}\ (n \in \mathbb{N})$ 因为值集均为 $\{-1, 1\}$，所以是同一个数列。</li>
      <li>若数列 $(a_n)$ 无界（unbounded），则 $(a_n)$ 必不收敛于任何实数。</li>
      <li>若和数列 $(a_n + b_n)$ 收敛，则 $(a_n)$ 与 $(b_n)$ 必定各自收敛。</li>
    </ol>`,
    hintEn: String.raw`(1) Compare the initial terms $a_0$ and $b_0$! (2) Take the contrapositive of Theorem 2.11! (3) Can two oscillating or unbounded divergent sequences cancel each other when added?`,
    hintZh: String.raw`(1) 比较首项 $a_0$ 与 $b_0$；(2) 利用定理 2.11 的逆否命题；(3) 试让两个震荡或发散数列相加相消！`,
    answerShortEn: String.raw`1: False, 2: True, 3: False`,
    answerShortZh: String.raw`1：假（False），2：真（True），3：假（False）`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Distinguish an indexed sequence $(a_n)$ (a function on $\mathbb{N}$) from its unordered value set, use the contrapositive of Theorem 2.11, and test whether two divergent sequences can cancel in a sum.</p>
    <ol>
      <li><strong>False:</strong> Sequences are functions on $\mathbb{N}$, so $(a_n) = (b_n) \iff \forall n \in \mathbb{N},\ a_n = b_n$. At $n = 0$, $a_0 = (-1)^0 = 1 \neq -1 = (-1)^1 = b_0$, so $(a_n) \neq (b_n)$ despite sharing the same value set $\{-1,1\}$.</li>
      <li><strong>True:</strong> By Theorem 2.11, every convergent sequence is bounded. Its contrapositive immediately says: if $(a_n)$ is not bounded, then $(a_n)$ does not converge.</li>
      <li><strong>False:</strong> Let $a_n = (-1)^n$ and $b_n = -(-1)^n$ (or $a_n = n$, $b_n = -n$). Then $a_n + b_n = 0 \to 0$ converges, yet neither $(a_n)$ nor $(b_n)$ converges!</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> Theorem 2.11 (convergent $\implies$ bounded) and Theorem 2.12 (both converge $\implies$ sum converges) are one-way implications whose converses are false, whereas their contrapositives are always true.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 区分有序下标函数 $(a_n)$ 与无序值集 $\{a_n\}$，利用定理 2.11 的逆否命题判定无界数列，并利用正负抵消构造和收敛但分项发散的反例。</p>
    <ol>
      <li><strong>False（假）：</strong> 数列是定义在 $\mathbb{N}$ 上的函数，相等要求<strong>每一个下标处取值均相同</strong>。在 $n = 0$ 处 $a_0 = 1 \neq -1 = b_0$，故两者虽值集相同，却是完全不同的数列！</li>
      <li><strong>True（真）：</strong> 定理 2.11 指出“收敛 $\implies$ 有界”，其逆否命题“无界 $\implies$ 发散”恒为真！</li>
      <li><strong>False（假）：</strong> 取 $a_n = (-1)^n$，$b_n = -(-1)^n$（或 $a_n = n,\ b_n = -n$）。此时 $a_n + b_n = 0 \to 0$ 显然收敛，但 $(a_n)$ 与 $(b_n)$ 均发散。定理 2.12 的加法法则只能正向用，绝不能逆推！</li>
    </ol>
    <p><em><strong>方法总结：</strong> “收敛 $\implies$ 有界”与“分项收敛 $\implies$ 和收敛”均为单向蕴含，逆命题不成立，但其逆否命题恒成立。</em></p>`
  },
  {
    id: "mfc-ch2-q2",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 2.2–2.3 Direct ε–N Proof",
    sourceTagZh: "强化改编题 · 2.2–2.3 节 ε–N 定义直接证明分式极限",
    questionEn: String.raw`<p>Let $a_n = \frac{5n - 2}{2n + 3}$ for $n \in \mathbb{N} = \{0, 1, 2, \dots\}$.</p>
    <ol>
      <li>Guess the limit $L$ of $(a_n)$ and simplify $|a_n - L|$.</li>
      <li>Prove directly from the $\varepsilon$–$N$ definition (Definition 2.2) that $a_n \to L$.</li>
    </ol>`,
    questionZh: String.raw`<p>设数列 $a_n = \frac{5n - 2}{2n + 3}$，其中 $n \in \mathbb{N} = \{0, 1, 2, \dots\}$。</p>
    <ol>
      <li>写出 $(a_n)$ 的极限值 $L$，并通分化简误差 $|a_n - L|$。</li>
      <li>严格从收敛的 $\varepsilon$–$N$ 定义（定义 2.2）出发直接证明 $a_n \to L$。</li>
    </ol>`,
    hintEn: String.raw`Determine the candidate limit $L$ from the ratio of the leading coefficients of $n$, combine $|a_n - L|$ over a common denominator, and upper-bound the fraction into the form $C/n$ by dropping the positive constant term in the denominator.`,
    hintZh: String.raw`由分子分母关于 $n$ 的一次项系数之比确定候选极限 $L$，再将 $|a_n - L|$ 通分化简，并通过舍去分母中的正常数项将其放大为 $C/n$ 的形式。`,
    answerShortEn: String.raw`$L = \frac{5}{2}$; $|a_n - \frac{5}{2}| = \frac{19}{4n + 6}$; choose $N \in \mathbb{Z}_+$ with $N > \frac{19}{4\varepsilon}$ (for $n \ge N \ge 1$, $\frac{19}{4n + 6} < \frac{19}{4N} < \varepsilon$).`,
    answerShortZh: String.raw`$L = \frac{5}{2}$；$|a_n - \frac{5}{2}| = \frac{19}{4n + 6}$；取正整数 $N \in \mathbb{Z}_+$ 使 $N > \frac{19}{4\varepsilon}$（当 $n \ge N \ge 1$ 时 $\frac{19}{4n + 6} < \frac{19}{4N} < \varepsilon$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Subtract the leading-coefficient ratio $L = \frac{5}{2}$ so the $n$-terms cancel in the numerator, then shrink the denominator $4n + 6 > 4n$ to obtain a clean $C/n$ upper bound.</p>
    <ol>
      <li><strong>Step 1 (Candidate limit &amp; error simplification — by common denominator):</strong> From the leading coefficients of $n$, $L = \frac{5}{2}$. For any $n \in \mathbb{N}$, since $2n + 3 > 0$,
      $$\left|\frac{5n - 2}{2n + 3} - \frac{5}{2}\right| = \left|\frac{2(5n - 2) - 5(2n + 3)}{2(2n + 3)}\right| = \left|\frac{-19}{4n + 6}\right| = \frac{19}{4n + 6}.$$</li>
      <li><strong>Step 2 (Choose $N$ — by the Archimedean property):</strong> Let $\varepsilon > 0$. By the Archimedean property, choose $N \in \mathbb{Z}_+ \subseteq \mathbb{N}$ such that $N > \frac{19}{4\varepsilon}$.</li>
      <li><strong>Step 3 (Verify $|a_n - L| < \varepsilon$ for $n \ge N$ — by Definition 2.2):</strong> For every $n \ge N$, $4n + 6 > 4n \ge 4N > 0$, so
      $$\left|a_n - \frac{5}{2}\right| = \frac{19}{4n + 6} < \frac{19}{4N} < \varepsilon.$$
      By Definition 2.2, $\lim_{n\to\infty} \frac{5n - 2}{2n + 3} = \frac{5}{2}$. $\square$</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> Dropping positive additive constants in the denominator ($4n + 6 > 4n$) avoids negative-threshold edge cases when $\varepsilon$ is large.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 取一次项系数之比 $L = \frac{5}{2}$ 使通分后分子中的 $n$ 消去，再利用 $4n + 6 > 4n$ 缩小分母得到形如 $C/n$ 的简洁上界。</p>
    <ol>
      <li><strong>第一步（极限预测与误差化简 —— 依据通分恒等变形）：</strong> 由最高次项系数比得 $L = \frac{5}{2}$。对任意 $n \in \mathbb{N}$，因 $2n + 3 > 0$：
      $$\left|\frac{5n - 2}{2n + 3} - \frac{5}{2}\right| = \left|\frac{10n - 4 - 10n - 15}{4n + 6}\right| = \frac{19}{4n + 6}.$$</li>
      <li><strong>第二步（选定整数阈值 $N$ —— 依据阿基米德性质）：</strong> 任给 $\varepsilon > 0$，由阿基米德性质选取正整数 $N \in \mathbb{Z}_+ \subseteq \mathbb{N}$ 满足 $N > \frac{19}{4\varepsilon}$。</li>
      <li><strong>第三步（验证 $n \ge N$ 时误差小于 $\varepsilon$ —— 依据定义 2.2）：</strong> 对一切 $n \ge N$，由分母 $4n + 6 > 4n \ge 4N > 0$ 得
      $$\left|a_n - \frac{5}{2}\right| = \frac{19}{4n + 6} < \frac{19}{4N} < \varepsilon.$$
      由定义 2.2 知 $\lim_{n\to\infty} a_n = \frac{5}{2}$。 $\square$</li>
    </ol>
    <p><em><strong>方法总结：</strong> 先舍去分母中的正常数项（$4n + 6 > 4n$），可避免直接解不等式时 $\frac{19}{4\varepsilon} - \frac{3}{2}$ 在大 $\varepsilon$ 下可能为负的分类讨论。</em></p>`
  },
  {
    id: "mfc-ch2-q3",
    type: "calc",
    difficulty: "easy",
    sourceTagEn: "Adapted Practice · Sec. 2.6 Rational & Radical Sequence Limits",
    sourceTagZh: "强化改编题 · 2.6 节有理分式与分子有理化求数列极限",
    questionEn: String.raw`<p>Evaluate each sequence limit (or show how it diverges), justifying every step using sequence limit theorems:</p>
    <p>(a) $\displaystyle\lim_{n\to\infty} \frac{4n^3 - 2n + 7}{2n^3 + 5n^2 - 1}$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty} \left(\sqrt{n^2 + 3n} - n\right)$</p>`,
    questionZh: String.raw`<p>求下列数列极限，并说明关键变形与定理依据：</p>
    <p>(a) $\displaystyle\lim_{n\to\infty} \frac{4n^3 - 2n + 7}{2n^3 + 5n^2 - 1}$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty} \left(\sqrt{n^2 + 3n} - n\right)$</p>`,
    hintEn: String.raw`In (a), divide top and bottom by $n^3$. In (b), never write $\infty - \infty = 0$! Multiply and divide by the conjugate $\sqrt{n^2 + 3n} + n$.`,
    hintZh: String.raw`(a) 上下同除以 $n^3$；(b) $\infty - \infty$ 型未定式严禁写成 $0$！乘除共轭根式 $\sqrt{n^2 + 3n} + n$ 分子有理化！`,
    answerShortEn: String.raw`(a) $2$; (b) $\frac{3}{2}$.`,
    answerShortZh: String.raw`(a) $2$；(b) $\frac{3}{2}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Eliminate $\infty/\infty$ in (a) by dividing top and bottom by $n^3$, and eliminate $\infty - \infty$ in (b) by multiplying and dividing by the conjugate $\sqrt{n^2 + 3n} + n$ before dividing by $n$.</p>
    <p><strong>(a)</strong> For $n \ge 1$, $2n^3 + 5n^2 - 1 \ge 2 + 5 - 1 = 6 > 0$. Dividing numerator and denominator by $n^3$ gives</p>
    $$\frac{4n^3 - 2n + 7}{2n^3 + 5n^2 - 1} = \frac{4 - \frac{2}{n^2} + \frac{7}{n^3}}{2 + \frac{5}{n} - \frac{1}{n^3}}.$$
    <p>Since $\frac{1}{n}, \frac{1}{n^2}, \frac{1}{n^3} \to 0$, Theorem 2.12 gives numerator $\to 4$ and denominator $\to 2 \neq 0$, so the limit is $\frac{4}{2} = 2$.</p>
    <p><strong>(b)</strong> For $n \in \mathbb{Z}_+$, $\sqrt{n^2 + 3n} + n > 0$. Rationalise the numerator and divide top and bottom by $n$:</p>
    $$\sqrt{n^2 + 3n} - n = \frac{(n^2 + 3n) - n^2}{\sqrt{n^2 + 3n} + n} = \frac{3n}{n\left(\sqrt{1 + \frac{3}{n}} + 1\right)} = \frac{3}{\sqrt{1 + \frac{3}{n}} + 1}.$$
    <p>Since $1 + \frac{3}{n} \to 1$ and $u \mapsto \sqrt{u}$ is continuous at $1$ (or directly $|\sqrt{1+3/n} - 1| = \frac{3/n}{\sqrt{1+3/n}+1} \le \frac{3}{n} \to 0$ by Squeeze!), the denominator converges to $\sqrt{1} + 1 = 2 \neq 0$, giving $\frac{3}{2}$.</p>
    <p><em><strong>Method Takeaway:</strong> Always convert $\infty - \infty$ radical differences into fractions via $(\sqrt{A} - \sqrt{B}) = \frac{A - B}{\sqrt{A} + \sqrt{B}}$ before applying Theorem 2.12.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (a) 问上下同除以最高次幂 $n^3$ 化为有限极限之商；第 (b) 问先乘除共轭根式 $\sqrt{n^2 + 3n} + n$ 将 $\infty - \infty$ 型转化为分式，再上下同除以 $n$。</p>
    <p><strong>(a)</strong> 当 $n \ge 1$ 时分母 $2n^3 + 5n^2 - 1 \ge 6 > 0$，上下同除以最高次幂 $n^3$：</p>
    $$\frac{4n^3 - 2n + 7}{2n^3 + 5n^2 - 1} = \frac{4 - \frac{2}{n^2} + \frac{7}{n^3}}{2 + \frac{5}{n} - \frac{1}{n^3}} \xrightarrow[n\to\infty]{\text{定理 2.12}} \frac{4 - 0 + 0}{2 + 0 - 0} = 2.$$
    <p><strong>(b)</strong> 这是典型的 $\infty - \infty$ 未定式（若忽略一次项 $3n$ 误以为 $\sqrt{n^2+3n} \approx n$ 就会错算成 $0$！）。对 $n \ge 1$ 乘除共轭因式 $\sqrt{n^2+3n} + n$ 并上下同除以 $n$：</p>
    $$\sqrt{n^2 + 3n} - n = \frac{(n^2 + 3n) - n^2}{\sqrt{n^2 + 3n} + n} = \frac{3}{\sqrt{1 + \frac{3}{n}} + 1}.$$
    <p>注：即便不用第 3 章根号连续性，直接由 $0 \le \sqrt{1 + \frac{3}{n}} - 1 = \frac{3/n}{\sqrt{1 + 3/n} + 1} \le \frac{3}{n} \to 0$ 与夹逼定理立知 $\sqrt{1 + \frac{3}{n}} \to 1$！分母收敛于 $1 + 1 = 2 \neq 0$，由商法则得极限为 $\frac{3}{2}$。</p>
    <p><em><strong>方法总结：</strong> 根式差 $\sqrt{A} - \sqrt{B}$ 必先利用共轭因式化为 $\frac{A - B}{\sqrt{A} + \sqrt{B}}$，再提取主部幂次。</em></p>`
  },
  {
    id: "mfc-ch2-q4",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Sec. 2.7 Squeeze Theorem with 0^0 / n-th Roots",
    sourceTagZh: "强化改编题 · 2.7 节夹逼定理求幂和开 n 次方根极限",
    questionEn: String.raw`<p>Using the Squeeze Theorem (Theorem 2.18) and standard geometric limits (Example 2.25), evaluate:</p>
    <p>(a) $\displaystyle\lim_{n\to\infty} \frac{2^n + (-3)^n}{5^n}$ ($n \in \mathbb{N}$) &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty} (3^n + 4^n)^{1/n}$ ($n \in \mathbb{Z}_+$)</p>`,
    questionZh: String.raw`<p>利用夹逼定理（定理 2.18）与等比数列基本极限（例 2.25）求下列极限并写出完整证明：</p>
    <p>(a) $\displaystyle\lim_{n\to\infty} \frac{2^n + (-3)^n}{5^n}\ (n \in \mathbb{N})$ &emsp;&emsp; (b) $\displaystyle\lim_{n\to\infty} (3^n + 4^n)^{1/n}\ (n \in \mathbb{Z}_+)$</p>`,
    hintEn: String.raw`In (a), split into $\left(\frac{2}{5}\right)^n + \left(-\frac{3}{5}\right)^n$. In (b), trap $4^n < 3^n + 4^n \le 2 \cdot 4^n$ and show $2^{1/n} \to 1$ via Bernoulli's inequality!`,
    hintZh: String.raw`(a) 拆为两个公比绝对值 $< 1$ 的等比数列之和；(b) 用最大底数 $4^n$ 夹逼：$4^n < 3^n + 4^n \le 2 \cdot 4^n$，再用伯努利不等式证 $2^{1/n} \to 1$！`,
    answerShortEn: String.raw`(a) $0$; (b) $4$.`,
    answerShortZh: String.raw`(a) $0$；(b) $4$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Divide by the dominant exponential $5^n$ in (a), and sandwich the sum $3^n + 4^n$ between $4^n$ and $2 \cdot 4^n$ before taking $n$-th roots in (b).</p>
    <p><strong>(a)</strong> Write $\frac{2^n + (-3)^n}{5^n} = \left(\frac{2}{5}\right)^n + \left(-\frac{3}{5}\right)^n$. Since $\left|\frac{2}{5}\right| = \frac{2}{5} < 1$ and $\left|-\frac{3}{5}\right| = \frac{3}{5} < 1$, Example 2.25 gives $\left(\frac{2}{5}\right)^n \to 0$ and $\left(-\frac{3}{5}\right)^n \to 0$. By the Sum Law (Theorem 2.12), the limit is $0 + 0 = 0$.</p>
    <p><strong>(b)</strong> For every $n \in \mathbb{Z}_+$, $0 < 3^n < 4^n$, so $4^n < 3^n + 4^n < 4^n + 4^n = 2 \cdot 4^n$. Taking positive $n$-th roots preserves order:</p>
    $$4 < (3^n + 4^n)^{1/n} < 4 \cdot 2^{1/n}.$$
    <p>To show $2^{1/n} \to 1$: write $2^{1/n} = 1 + d_n$ with $d_n > 0$. By Bernoulli's inequality, $2 = (1 + d_n)^n \ge 1 + n d_n$, so $0 < d_n \le \frac{1}{n}$. By Squeeze, $d_n \to 0$, hence $2^{1/n} = 1 + d_n \to 1$ and $4 \cdot 2^{1/n} \to 4$. Applying the Squeeze Theorem to $4 < (3^n + 4^n)^{1/n} < 4 \cdot 2^{1/n}$ yields $\lim_{n\to\infty} (3^n + 4^n)^{1/n} = 4$. $\square$</p>
    <p><em><strong>Method Takeaway:</strong> For $(a_1^n + \dots + a_k^n)^{1/n}$ with $0 < a_1 \le \dots \le a_k$, bounding between $a_k^n$ and $k \cdot a_k^n$ reduces the limit to the dominant base $a_k$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (a) 问用分母 $5^n$ 拆分出公比绝对值小于 $1$ 的等比数列；第 (b) 问提取最大底数 $4^n$ 构造 $4^n < 3^n + 4^n < 2 \cdot 4^n$ 并结合伯努利不等式夹逼。</p>
    <p><strong>(a)</strong> 改写通项为 $\left(\frac{2}{5}\right)^n + \left(-\frac{3}{5}\right)^n$。因 $\left|\frac{2}{5}\right| < 1$ 且 $\left|-\frac{3}{5}\right| < 1$，由例 2.25 知两项各自收敛于 $0$，再由加法法则得极限为 $0$。</p>
    <p><strong>(b) 主项夹逼法：</strong> 对一切 $n \in \mathbb{Z}_+$，有 $4^n < 3^n + 4^n < 2 \cdot 4^n$，开 $n$ 次算术根保持单调序：</p>
    $$4 < (3^n + 4^n)^{1/n} < 4 \cdot 2^{1/n}.$$
    <p>下证 $2^{1/n} \to 1$：令 $d_n = 2^{1/n} - 1 > 0$，由伯努利不等式 $2 = (1 + d_n)^n \ge 1 + n d_n$，立得 $0 < d_n \le \frac{1}{n}$！由夹逼定理知 $d_n \to 0$，故 $2^{1/n} \to 1$，右端护卫 $4 \cdot 2^{1/n} \to 4$。再次应用夹逼定理得 $\lim_{n\to\infty}(3^n + 4^n)^{1/n} = 4$。 $\square$</p>
    <p><em><strong>方法总结：</strong> 求正指数幂和开 $n$ 次方 $(a_1^n + \dots + a_k^n)^{1/n}$ 的极限时，一律用最大底数 $a_{\max}^n$ 与 $k \cdot a_{\max}^n$ 进行双侧夹逼。</em></p>`
  },
  {
    id: "mfc-ch2-q5",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Cor. 1.19 Reverse Triangle Inequality & Sequence Limits",
    sourceTagZh: "强化改编题 · 反向三角不等式与绝对值数列极限及逆命题反例",
    questionEn: String.raw`<p>(a) Prove that if a sequence $(a_n)$ converges to $L \in \mathbb{R}$, then $(|a_n|)$ converges to $|L|$.</p>
    <p>(b) Does the converse hold? That is, if $|a_n| \to |L|$, must $a_n \to L$? Prove it if true, or give a counterexample (and state the one special value of $L$ for which the converse <em>does</em> hold!).</p>`,
    questionZh: String.raw`<p>(a) 证明：若数列 $(a_n)$ 收敛于 $L \in \mathbb{R}$，则绝对值数列 $(|a_n|)$ 必收敛于 $|L|$。</p>
    <p>(b) 上述命题的逆命题成立吗（即若 $|a_n| \to |L|$，是否必有 $a_n \to L$）？若成立请证明，若不成立请给出反例，并指出对哪一个特殊的 $L$ 值逆命题<strong>确实成立</strong>！</p>`,
    hintEn: String.raw`In (a), apply Corollary 1.19: $\big||a_n| - |L|\big| \le |a_n - L|$. In (b), ask what sign information $|a_n|$ discards when $L \neq 0$, and check for which special value of $L$ the expression $\big||a_n| - |L|\big|$ simplifies directly to $|a_n - L|$.`,
    hintZh: String.raw`(a) 调用反向三角不等式 $\big||a_n| - |L|\big| \le |a_n - L|$；(b) 思考当 $L \neq 0$ 时绝对值 $|a_n|$ 抹去了什么符号信息，并检验当 $L$ 取哪个特殊实数时 $\big||a_n| - |L|\big|$ 直接化简为 $|a_n - L|$。`,
    answerShortEn: String.raw`(a) True via $\big||a_n|-|L|\big| \le |a_n-L|$; (b) False in general ($a_n = (-1)^n$), TRUE iff $L = 0$.`,
    answerShortZh: String.raw`(a) 由 $\big||a_n|-|L|\big| \le |a_n-L|$ 成立；(b) 一般不成立（反例 $(-1)^n$），唯独 $L = 0$ 时充要成立。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> The Reverse Triangle Inequality bounds $\big||a_n| - |L|\big|$ directly by $|a_n - L|$, whereas $|a_n|$ erases sign oscillations unless the target limit is $L = 0$.</p>
    <p><strong>(a) Proof:</strong> Let $\varepsilon > 0$. Since $a_n \to L$, choose $N \in \mathbb{N}$ such that $|a_n - L| < \varepsilon$ for all $n \ge N$. By the Reverse Triangle Inequality (Corollary 1.19), for all $n \ge N$,</p>
    $$\big||a_n| - |L|\big| \le |a_n - L| < \varepsilon,$$
    <p>so $|a_n| \to |L|$.</p>
    <p><strong>(b) Converse is FALSE in general:</strong> Take $a_n = (-1)^n$ and $L = 1$. Then $|a_n| = 1 \to 1 = |L|$, yet $(a_n)$ diverges by Proposition 2.6! <strong>Special case $L = 0$:</strong> When $L = 0$, $||a_n| - 0| = |a_n| = |a_n - 0|$, so $|a_n| \to 0 \iff a_n \to 0$ holds with the exact same $N$! $\square$</p>
    <p><em><strong>Method Takeaway:</strong> $a_n \to L \implies |a_n| \to |L|$ always holds, and $|a_n| \to 0 \iff a_n \to 0$ is a two-way equivalence used constantly to prove null limits.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 正向直接用反向三角不等式压制绝对值之差；反向则注意绝对值会抹去正负号跳变（唯独 $L = 0$ 时 $||a_n| - 0| = |a_n - 0|$ 等价）。</p>
    <p><strong>(a) 证明：</strong> 任给 $\varepsilon > 0$。由 $a_n \to L$ 存在 $N \in \mathbb{N}$ 使 $n \ge N$ 时 $|a_n - L| < \varepsilon$。直接调用第 1 章推论 1.19（反向三角不等式），对一切 $n \ge N$ 有：</p>
    $$\big||a_n| - |L|\big| \le |a_n - L| < \varepsilon,$$
    <p>故 $|a_n| \to |L|$。</p>
    <p><strong>(b) 逆命题一般不成立，唯独 $L = 0$ 例外：</strong> 取 $a_n = (-1)^n,\ L = 1$，则 $|a_n| = 1 \to 1 = |L|$，但由命题 2.6 知 $(-1)^n$ 发散！<strong>特例 $L = 0$：</strong> 此时 $||a_n| - 0| = |a_n| = |a_n - 0|$，两者的 $\varepsilon$–$N$ 条件逐字相同，故 $|a_n| \to 0 \iff a_n \to 0$ 恒成立！ $\square$</p>
    <p><em><strong>方法总结：</strong> $a_n \to L \implies |a_n| \to |L|$ 对任意 $L$ 成立，而逆向仅在无穷小情形 $|a_n| \to 0 \iff a_n \to 0$ 下充要成立。</em></p>`
  },
  {
    id: "mfc-ch2-q6",
    type: "mcq",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · L4 Slide 42 Method Selection & Hypothesis Check",
    sourceTagZh: "强化改编题 · L4 第 42 页数列极限方法选择与前提核查",
    questionEn: String.raw`<p>For $(a_n)_{n\in\mathbb{Z}_+}$ given by $a_n = \frac{3n + (-1)^n}{n + 2}$, which statement gives a <strong>valid</strong> justification that $a_n \to 3$?</p>
    <ul>
      <li><strong>(A)</strong> Divide by $n$ to get $\frac{3 + (-1)^n/n}{1 + 2/n}$, use $(-1)^n/n \to 0$ (Squeeze) and $2/n \to 0$, and apply Sum and Quotient Laws since denominator $\to 1 \neq 0$.</li>
      <li><strong>(B)</strong> Apply the Quotient Law directly: $\lim \frac{3n + (-1)^n}{n + 2} = \frac{\lim(3n + (-1)^n)}{\lim(n + 2)} = \frac{3\infty}{\infty} = 3$.</li>
      <li><strong>(C)</strong> Use the Product Law on $(-1)^n \cdot \frac{1}{n}$: $\lim((-1)^n \cdot \frac{1}{n}) = (\lim (-1)^n) \cdot (\lim \frac{1}{n}) = (\lim (-1)^n) \cdot 0 = 0$.</li>
      <li><strong>(D)</strong> Since $a_n < 3$ for all $n \ge 1$, Order Preservation (Prop. 2.16) implies $\lim a_n < 3$, so the limit cannot be $3$.</li>
    </ul>`,
    questionZh: String.raw`<p>考察数列 $a_n = \frac{3n + (-1)^n}{n + 2}\ (n \in \mathbb{Z}_+)$。下列哪一项给出了 $a_n \to 3$ 的<strong>完全严谨合法</strong>的证明思路？</p>
    <ul>
      <li><strong>(A)</strong> 上下同除以 $n$ 化为 $\frac{3 + (-1)^n/n}{1 + 2/n}$，由夹逼定理得 $(-1)^n/n \to 0$，结合 $2/n \to 0$ 且分母极限 $1 \neq 0$，套用加法与商法则得极限为 $3$。</li>
      <li><strong>(B)</strong> 直接套用商法则拆为分子分母极限之商 $\frac{\lim(3n + (-1)^n)}{\lim(n + 2)} = \frac{3\infty}{\infty} = 3$。</li>
      <li><strong>(C)</strong> 对 $(-1)^n \cdot \frac{1}{n}$ 套用乘法法则写为 $(\lim(-1)^n) \cdot 0 = 0$。</li>
      <li><strong>(D)</strong> 因为对一切 $n \ge 1$ 都有 $a_n = 3 + \frac{(-1)^n - 6}{n+2} < 3$，由保序性知 $\lim a_n < 3$，故极限不可能是 $3$。</li>
    </ul>`,
    hintEn: String.raw`Test each option (A)–(D) against the finite-limit hypotheses of Theorem 2.12 (each component sequence must converge in $\mathbb{R}$ with non-zero denominator limit) and the weak inequality in Proposition 2.16.`,
    hintZh: String.raw`对照定理 2.12 的有限实极限前提（各分项须收敛于有限实数且分母极限非零）与保序性命题 2.16 的非严格不等号，逐一检验 (A)–(D) 四个选项。`,
    answerShortEn: String.raw`(A)`,
    answerShortZh: String.raw`(A)`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Check that every limit symbol written on the page represents a convergent sequence with a finite real limit before applying Theorem 2.12.</p>
    <p><strong>Correct choice: (A).</strong></p>
    <ul>
      <li><strong>(A) is completely rigorous:</strong> Every component in $\frac{3 + (-1)^n/n}{1 + 2/n}$ converges to a finite real number ($3, 0, 1, 0$) and the denominator limit $1 \neq 0$.</li>
      <li><strong>(B) is illegal:</strong> Theorem 2.12 never allows $\infty / \infty$ arithmetic ($\infty \notin \mathbb{R}$).</li>
      <li><strong>(C) is illegal:</strong> $\lim_{n\to\infty}(-1)^n$ does not exist (Prop. 2.6), so writing $(\lim(-1)^n)\cdot 0$ is meaningless—you must use Squeeze (Ex. 2.19) or Bounded $\times$ Null (Ex. 2.15)!</li>
      <li><strong>(D) is false:</strong> Strict inequality $a_n < 3$ only implies weak inequality $\lim a_n \le 3$ (Prop. 2.16 &amp; Ex. 2.17), which is completely consistent with $\lim a_n = 3$!</li>
    </ul>
    <p><em><strong>Method Takeaway:</strong> Never write $\lim x_n$ inside an algebraic expression unless you have already established that $(x_n)$ converges to a finite real number.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 逐项核查定理 2.12（四则运算要求分项各自收敛于有限实数且分母极限非零）与命题 2.16（保序性只保非严格不等号 $\le$）。</p>
    <p><strong>正确选项：(A)。</strong></p>
    <ul>
      <li><strong>(A) 完全严谨：</strong> 同除以 $n$ 后各分项均收敛于有限实数，其中 $(-1)^n/n \to 0$ 由夹逼定理（或有界乘无穷小）保证，且分母极限 $1 \neq 0$。</li>
      <li><strong>(B) 违法：</strong> 商法则严禁用于分子分母发散的 $\infty/\infty$ 型，$\infty$ 不是实数不可约分！</li>
      <li><strong>(C) 违法：</strong> $\lim(-1)^n$ 根本不存在（命题 2.6），写进算式的一瞬间就已经失去数学意义（即便乘以 $0$ 也不能洗白不存在的符号！）。</li>
      <li><strong>(D) 错误：</strong> 尽管 $a_n = 3 + \frac{(-1)^n - 6}{n+2} < 3$ 确实严格成立，但保序性命题 2.16 只能推出 $\lim a_n \le 3$，绝不能排除等于 $3$！</li>
    </ul>
    <p><em><strong>方法总结：</strong> 任何极限不存在的项（如 $(-1)^n$、$\sin n$）绝不能单独套上 $\lim$ 符号参与四则运算，必须先整体用夹逼定理化为收敛项。</em></p>`
  },
  {
    id: "mfc-ch2-q7",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Adapted Practice · Prop. 2.6 Divergence by Subsequence / Parity Contradiction",
    sourceTagZh: "强化改编题 · 命题 2.6 仿写：奇偶下标震荡数列发散的 ε–N 反证法",
    questionEn: String.raw`<p>Define $(a_n)_{n\in\mathbb{N}}$ by $a_n = \frac{(-1)^n n}{n + 1}$. Prove directly from Definition 2.2 (by contradiction, imitating the proof of Proposition 2.6) that $(a_n)$ does not converge to any $L \in \mathbb{R}$.</p>`,
    questionZh: String.raw`<p>设数列 $(a_n)_{n\in\mathbb{N}}$ 定义为 $a_n = \frac{(-1)^n n}{n + 1}$。模仿命题 2.6 的反证法，直接从收敛定义 2.2 出发严格证明 $(a_n)$ 对任何实数 $L \in \mathbb{R}$ 均不收敛。</p>`,
    hintEn: String.raw`Imitate Proposition 2.6: assume for contradiction that $a_n \to L$, use a positive lower bound on $\frac{n}{n+1}$ for $n \ge 2$ to bound the gap $|a_{2k} - a_{2k+1}|$ between consecutive even and odd terms from below, and choose a suitable fixed $\varepsilon > 0$ to deduce a contradiction via the triangle inequality.`,
    hintZh: String.raw`模仿命题 2.6：反证假设 $a_n \to L$，利用 $n \ge 2$ 时 $\frac{n}{n+1}$ 有正下界估计相邻偶奇项 $|a_{2k}-a_{2k+1}|$ 的距离下界，再选定合适的固定精度 $\varepsilon$ 用三角不等式导出矛盾。`,
    answerShortEn: String.raw`Assume $a_n \to L$, take $\varepsilon = 1/2$; for $2k \ge \max\{N, 2\}$, $|a_{2k} - a_{2k+1}| > 4/3$ while $\le |a_{2k}-L| + |L-a_{2k+1}| < 1$, contradiction.`,
    answerShortZh: String.raw`反证设 $a_n \to L$，取 $\varepsilon = 1/2$；对 $2k \ge \max\{N,2\}$，一方面 $|a_{2k}-a_{2k+1}| > 4/3$，另一方面由三角不等式 $< 1$，矛盾。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Assume $a_n \to L$ for contradiction, trap all tail terms inside an $\varepsilon$-ball of width $2\varepsilon = 1$, and show that consecutive even and odd terms stay farther than $1$ apart.</p>
    <ol>
      <li><strong>Step 1 (Assume convergence &amp; choose $\varepsilon = 1/2$ — by Definition 2.2):</strong> Suppose $a_n \to L$ for some $L \in \mathbb{R}$. Applying Definition 2.2 with $\varepsilon = \frac{1}{2} > 0$, there exists $N \in \mathbb{N}$ such that $|a_n - L| < \frac{1}{2}$ for all $n \ge N$.</li>
      <li><strong>Step 2 (Lower-bound the even–odd gap — by monotonicity of $\frac{m}{m+1}$):</strong> Choose an integer $k \ge 1$ such that $2k \ge \max\{N, 2\}$. Then both $2k \ge N$ and $2k + 1 \ge N$, with $a_{2k} = \frac{2k}{2k + 1} \ge \frac{2}{3}$ and $a_{2k+1} = -\frac{2k + 1}{2k + 2} < -\frac{2}{3}$, so
      $$|a_{2k} - a_{2k+1}| = \frac{2k}{2k + 1} + \frac{2k + 1}{2k + 2} > \frac{2}{3} + \frac{2}{3} = \frac{4}{3}.$$</li>
      <li><strong>Step 3 (Eliminate $L$ for a contradiction — by Corollary 1.18):</strong> By the distance triangle inequality,
      $$|a_{2k} - a_{2k+1}| \le |a_{2k} - L| + |L - a_{2k+1}| < \frac{1}{2} + \frac{1}{2} = 1,$$
      yielding $\frac{4}{3} < 1$, a contradiction. Therefore $(a_n)$ diverges. $\square$</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> To disprove convergence directly from Definition 2.2 when a sequence oscillates between two regimes separated by gap $d > 0$, assume $a_n \to L$ and pick any fixed $\varepsilon \le d/2$ to force $d < 2\varepsilon \le d$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 反证设 $a_n \to L$，取固定半径 $\varepsilon = \frac{1}{2}$ 使尾部任意两项距离小于 $2\varepsilon = 1$，再利用相邻偶奇项距离恒大于 $\frac{4}{3}$ 导出矛盾。</p>
    <ol>
      <li><strong>第一步（反证假设并取定 $\varepsilon = 1/2$ —— 依据定义 2.2）：</strong> 假设存在 $L \in \mathbb{R}$ 使得 $a_n \to L$。取固定精度 $\varepsilon = \frac{1}{2} > 0$，由定义 2.2 知存在 $N \in \mathbb{N}$，使对一切 $n \ge N$ 均有 $|a_n - L| < \frac{1}{2}$。</li>
      <li><strong>第二步（估计相邻奇偶项距离的正下界 —— 依据 $\frac{m}{m+1}$ 的单调性）：</strong> 任取正整数 $k$ 使偶数 $2k \ge \max\{N, 2\}$，则 $2k$ 与 $2k+1$ 均 $\ge N$。当 $m \ge 2$ 时 $\frac{m}{m+1} = 1 - \frac{1}{m+1} \ge \frac{2}{3}$，故 $a_{2k} = \frac{2k}{2k+1} \ge \frac{2}{3}$ 且 $a_{2k+1} = -\frac{2k+1}{2k+2} < -\frac{2}{3}$，从而
      $$|a_{2k} - a_{2k+1}| = \frac{2k}{2k+1} + \frac{2k+1}{2k+2} > \frac{2}{3} + \frac{2}{3} = \frac{4}{3}.$$</li>
      <li><strong>第三步（插项消去 $L$ 导出矛盾 —— 依据推论 1.18）：</strong> 由距离三角不等式得
      $$|a_{2k} - a_{2k+1}| \le |a_{2k} - L| + |L - a_{2k+1}| < \frac{1}{2} + \frac{1}{2} = 1,$$
      推出 $\frac{4}{3} < 1$，矛盾！因此 $(a_n)$ 发散。 $\square$</li>
    </ol>
    <p><em><strong>方法总结：</strong> 用 $\varepsilon$–$N$ 定义证伪震荡数列收敛时，切忌对特定 $L$ 试值；只需估计尾部奇偶项间距下界 $d > 0$，取 $\varepsilon \le d/2$ 用三角不等式消去任意假想极限 $L$ 即可。</em></p>`
  },
  {
    id: "mfc-ch2-q8",
    type: "tf",
    difficulty: "hard",
    sourceTagEn: "Adapted Practice · Sec. 2.8 Infinite Limits & Sign Pitfalls",
    sourceTagZh: "强化改编题 · 2.8 节趋于无穷与倒数保号条件深度辨析",
    questionEn: String.raw`<p>Determine whether each statement is <strong>True</strong> or <strong>False</strong> (prove if True, give a concrete counterexample if False):</p>
    <ol>
      <li>If $a_n \neq 0$ for all $n \in \mathbb{N}$ and $a_n \to 0$, then $\frac{1}{a_n} \to +\infty$ or $\frac{1}{a_n} \to -\infty$.</li>
      <li>If $a_n \neq 0$ for all $n \in \mathbb{N}$ and $a_n \to 0$, then $\frac{1}{|a_n|} \to +\infty$.</li>
      <li>If $a_n \to +\infty$ and $b_n \to -\infty$, then $a_n + b_n \to 0$.</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列关于无穷大极限的命题真假（真则证明，假则给出具体反例）：</p>
    <ol>
      <li>若对一切 $n \in \mathbb{N}$ 有 $a_n \neq 0$ 且 $a_n \to 0$，则必有 $\frac{1}{a_n} \to +\infty$ 或 $\frac{1}{a_n} \to -\infty$。</li>
      <li>若对一切 $n \in \mathbb{N}$ 有 $a_n \neq 0$ 且 $a_n \to 0$，则必有 $\frac{1}{|a_n|} \to +\infty$。</li>
      <li>若 $a_n \to +\infty$ 且 $b_n \to -\infty$，则必有 $a_n + b_n \to 0$。</li>
    </ol>`,
    hintEn: String.raw`In (1), consider a non-zero null sequence whose terms alternate in sign. In (2), apply Exercise 2.26(2) to the strictly positive sequence $(|a_n|)$. In (3), test sequences diverging to $+\infty$ and $-\infty$ at different rates or with a constant offset.`,
    hintZh: String.raw`(1) 构造一个每项非零但正负号交替的无穷小数列；(2) 对严格保正数列 $(|a_n|)$ 调用习题 2.26(2)；(3) 比较增长速率不同或相差常数的正负无穷大数列相加的结果。`,
    answerShortEn: String.raw`1: False ($a_n = (-1)^n/(n+1)$); 2: True; 3: False ($\infty - \infty$ is indeterminate!).`,
    answerShortZh: String.raw`1：假（反例 $(-1)^n/(n+1)$）；2：真（True）；3：假（$\infty - \infty$ 型未定式结果不定！）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Divergence to $+\infty$ or $-\infty$ (Definition 2.22) requires a consistent sign on the tail, and $(+\infty) + (-\infty)$ is an indeterminate form.</p>
    <ol>
      <li><strong>False! Counterexample:</strong> Let $a_n = \frac{(-1)^n}{n + 1}$ for $n \in \mathbb{N}$. Then $a_n \neq 0$ and $a_n \to 0$ (by Squeeze), yet $\frac{1}{a_n} = (-1)^n (n + 1)$ alternates between large positive and large negative values, so it satisfies neither $\to +\infty$ nor $\to -\infty$!</li>
      <li><strong>True! Proof:</strong> Since $a_n \neq 0$, $|a_n| > 0$ for all $n$, and $a_n \to 0 \implies |a_n| \to 0$. By Exercise 2.26(2), given $M \in \mathbb{R}$, set $M' = \max\{1, M\} > 0$ and pick $N$ so $|a_n| < 1/M'$ for $n \ge N$; then $\frac{1}{|a_n|} > M' \ge M$, so $\frac{1}{|a_n|} \to +\infty$.</li>
      <li><strong>False! Counterexamples:</strong> Take $b_n = -n \to -\infty$. If $a_n = n + 5 \to +\infty$, then $a_n + b_n = 5 \to 5 \neq 0$; if $a_n = 2n \to +\infty$, then $a_n + b_n = n \to +\infty$. Thus $(+\infty) + (-\infty)$ is an indeterminate form!</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> Taking reciprocals of a null sequence yields $+\infty$ (or $-\infty$) only when the sequence eventually maintains a strict sign ($a_n > 0$ or $a_n < 0$).</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 趋于 $+\infty$ 或 $-\infty$（定义 2.22）要求尾部严格保号，而异号无穷大相加属于未定式。</p>
    <ol>
      <li><strong>False（假）！反例：</strong> 在 $\mathbb{N}$ 上取 $a_n = \frac{(-1)^n}{n + 1}$，显然每项非零且 $a_n \to 0$，但倒数 $\frac{1}{a_n} = (-1)^n(n + 1)$ 正负交替跳跃，既不趋于 $+\infty$ 也不趋于 $-\infty$！</li>
      <li><strong>True（真）！证明：</strong> 加了绝对值后 $|a_n| > 0$ 严格保正且 $|a_n| \to 0$，直接套用讲义习题 2.26(2) 即得 $\frac{1}{|a_n|} \to +\infty$。</li>
      <li><strong>False（假）！反例：</strong> 取 $b_n = -n \to -\infty$。若令 $a_n = n + 5 \to +\infty$，则 $a_n + b_n = 5 \to 5 \neq 0$；若令 $a_n = 2n \to +\infty$，则 $a_n + b_n = n \to +\infty$。两个无穷大量异号相加属于 $\infty - \infty$ 未定式，任何结果都可能出现！</li>
    </ol>
    <p><em><strong>方法总结：</strong> 无穷小的倒数要定方向趋于 $+\infty$（或 $-\infty$），必须满足从某项起保正（或保负）；去掉符号限制则仅能保证 $\frac{1}{|a_n|} \to +\infty$。</em></p>`
  },
  {
    id: "mfc-ch2-q9",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Past Exam 2022–23 Q1(a)(i)–(iii) · Sec. 2.7 Variable-Length Sum Squeeze",
    sourceTagZh: "2022–23 Q1(a)(i)–(iii) 期末真题 · 2.7 节变项数和首尾分母放缩与夹逼定理",
    questionEn: String.raw`<p>For each $n \in \mathbb{Z}_+$, define the finite sum of $n$ terms</p>
    $$s_n = \sum_{k=1}^{n} \frac{1}{\sqrt{n^2 + k}} = \frac{1}{\sqrt{n^2 + 1}} + \frac{1}{\sqrt{n^2 + 2}} + \dots + \frac{1}{\sqrt{n^2 + n}}.$$
    <p>Explain why you <strong>cannot</strong> simply write "each term $\to 0$, so $s_n \to 0 + \dots + 0 = 0$", and use the Squeeze Theorem to find $\lim_{n\to\infty} s_n$ rigorously.</p>`,
    questionZh: String.raw`<p>对每个 $n \in \mathbb{Z}_+$，定义由 $n$ 个分式相加构成的和式数列：</p>
    $$s_n = \sum_{k=1}^{n} \frac{1}{\sqrt{n^2 + k}} = \frac{1}{\sqrt{n^2 + 1}} + \frac{1}{\sqrt{n^2 + 2}} + \dots + \frac{1}{\sqrt{n^2 + n}}.$$
    <p>解释为什么<strong>不能</strong>说“每一项都趋于 $0$，所以和极限等于 $0 + 0 + \dots + 0 = 0$”，并利用夹逼定理严格求出 $\lim_{n\to\infty} s_n$。</p>`,
    hintEn: String.raw`The number of summands $n$ grows with $n$! Bound every term using the largest denominator $\sqrt{n^2 + n}$ and smallest denominator $\sqrt{n^2 + 1}$ (or $\sqrt{n^2} = n$).`,
    hintZh: String.raw`项数 $n$ 本身随 $n \to \infty$ 同步增长！将全部 $n$ 项统一用最大分母 $\sqrt{n^2 + n}$ 与最小分母 $\sqrt{n^2 + 1}$ 夹住！`,
    answerShortEn: String.raw`Number of terms is $n$ (not fixed!); $\frac{n}{\sqrt{n^2+n}} \le s_n \le \frac{n}{\sqrt{n^2+1}}$, both $\to 1$, so $\lim s_n = 1$.`,
    answerShortZh: String.raw`项数随 $n$ 增长不可逐项取极限；由 $\frac{n}{\sqrt{n^2+n}} \le s_n \le \frac{n}{\sqrt{n^2+1}}$ 及夹逼定理得极限为 $1$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Because the number of summands $n$ grows with $n$, Theorem 2.12 cannot be applied term-by-term; instead, replace every denominator by the largest ($\sqrt{n^2+n}$) and smallest ($\sqrt{n^2+1}$) denominators to collapse the sum into $n$ identical terms.</p>
    <p><strong>Why term-by-term limit law fails:</strong> The Sum Law in Theorem 2.12 applies (by induction) only to a <strong>fixed finite number</strong> $m$ of sequences as $n \to \infty$. Here the number of summands is $n$ itself, which grows without bound ($n \cdot \frac{1}{n} = 1$, not $0$!).</p>
    <p><strong>Squeeze Proof:</strong></p>
    <ol>
      <li><strong>Step 1 (Termwise bounds for $1 \le k \le n$ — by monotonicity of $\sqrt{\cdot}$):</strong> Since $n^2 < n^2 + 1 \le n^2 + k \le n^2 + n$, taking reciprocals of positive square roots reverses order:
      $$\frac{1}{\sqrt{n^2 + n}} \le \frac{1}{\sqrt{n^2 + k}} \le \frac{1}{\sqrt{n^2 + 1}} < \frac{1}{n}.$$</li>
      <li><strong>Step 2 (Sum over $k = 1, \dots, n$ — by addition of inequalities):</strong> Adding all $n$ inequalities gives
      $$\frac{n}{\sqrt{n^2 + n}} \le s_n \le \frac{n}{\sqrt{n^2 + 1}} < 1.$$</li>
      <li><strong>Step 3 (Evaluate outer limits &amp; conclude — by Theorem 2.12 &amp; Squeeze Theorem 2.18):</strong> Dividing top and bottom by $n > 0$ gives $\frac{n}{\sqrt{n^2 + n}} = \frac{1}{\sqrt{1 + 1/n}}$. Since $1 < \sqrt{1 + 1/n} < 1 + \frac{1}{n}$, Squeeze gives $\sqrt{1 + 1/n} \to 1$, so $\frac{1}{\sqrt{1 + 1/n}} \to 1$ by the Quotient Law (similarly $\frac{n}{\sqrt{n^2+1}} = \frac{1}{\sqrt{1 + 1/n^2}} \to 1$). By Theorem 2.18, $\lim_{n\to\infty} s_n = 1$. $\square$</li>
    </ol>
    <p><em><strong>Method Takeaway:</strong> Whenever a sum $\sum_{k=1}^n a_{n,k}$ has a growing number of positive terms whose denominators vary only in lower-order terms ($n^2 + k$ vs. $n^2$), sandwich between $n \cdot \min_k a_{n,k}$ and $n \cdot \max_k a_{n,k}$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 求和项数 $n$ 随 $n \to \infty$ 增长，故不可逐项套用有限和法则；将每一项分母统一放大为 $\sqrt{n^2+n}$、缩小为 $\sqrt{n^2+1}$，把 $n$ 项变和转化为乘积式后用夹逼定理。</p>
    <p><strong>为什么不能“逐项取极限得 $0$”？</strong> 定理 2.12 的加法法则只能推广到<strong>固定有限个</strong>数列相加；而本题求和项数 $n$ 随 $n \to \infty$ 一起趋于无穷（$n$ 个量级为 $1/n$ 的微元累加恰为 $1$，这正是后续定积分黎曼和的雏形！）。</p>
    <p><strong>夹逼定理规范证明：</strong></p>
    <ol>
      <li><strong>第一步（逐项首尾放缩 —— 依据根式与倒数单调性）：</strong> 对每个下标 $k \in \{1, 2, \dots, n\}$，分母满足 $n^2 < n^2 + 1 \le n^2 + k \le n^2 + n$，取正数倒数得
      $$\frac{1}{\sqrt{n^2 + n}} \le \frac{1}{\sqrt{n^2 + k}} \le \frac{1}{\sqrt{n^2 + 1}} < \frac{1}{n}.$$</li>
      <li><strong>第二步（将 $n$ 个不等式累加 —— 依据不等式同向可加性）：</strong> 从 $k = 1$ 到 $n$ 求和得
      $$\frac{n}{\sqrt{n^2 + n}} \le s_n \le \frac{n}{\sqrt{n^2 + 1}} < 1.$$</li>
      <li><strong>第三步（计算两侧极限并夹逼 —— 依据定理 2.12 与定理 2.18）：</strong> 对左侧下界上下同除以 $n > 0$ 得 $\frac{1}{\sqrt{1 + 1/n}}$。注意到 $1 < \sqrt{1 + 1/n} < 1 + \frac{1}{n}$（两边平方验证即可），由夹逼定理知 $\sqrt{1 + 1/n} \to 1$，再由商法则得下界 $\frac{1}{\sqrt{1 + 1/n}} \to 1$（同理上界 $\frac{n}{\sqrt{n^2+1}} \to 1$）。左右护卫均收敛于 $1$，由定理 2.18 得 $\lim_{n\to\infty} s_n = 1$。 $\square$</li>
    </ol>
    <p><em><strong>方法总结：</strong> 处理项数随 $n$ 增长的和式 $\sum_{k=1}^n a_{n,k}$ 时，当下标 $k$ 仅处在次要低阶项位置（如 $n^2 + k$），优先用 $n \cdot \min_k a_{n,k} \le s_n \le n \cdot \max_k a_{n,k}$ 双侧夹逼。</em></p>`
  },
  {
    id: "mfc-ch2-q10",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Past Exam 2019–20 Q3(b,c), 2020–21 Q2(b) & 2021–22 Q1(b) · ε–N Alternating Proof, Conjugate Rationalisation & Euler Limit e",
    sourceTagZh: "2019–20 Q3(b,c)、2020–21 Q2(b) 与 2021–22 Q1(b) 期末真题 · 含 (-1)ⁿ 的 ε–N 证明、根式有理化与重要极限 e 变形",
    questionEn: String.raw`<p>Solve the following sequence limit problems from the 2019–20, 2020–21, and 2021–22 J1RAC final examinations:</p>
    <ol>
      <li><strong>[2019–20 Q3(b), 3 marks]</strong> Using the $\varepsilon$–$N$ definition of convergence directly, prove that $a_n = \dfrac{n + 2(-1)^n}{2n}$ ($n \in \mathbb{Z}_+$) converges to $\dfrac{1}{2}$.</li>
      <li><strong>[2019–20 Q3(c)(ii) [1 mark], 2020–21 Q2(b) [4 marks] &amp; 2020–21 Examiner Feedback Q2 Variant]</strong> For $n \in \mathbb{N}$ (or $\mathbb{Z}_+$), evaluate $\displaystyle\lim_{n\to\infty}\big(\sqrt{n + 1} - \sqrt{n}\big)$ and the scaled variant $\displaystyle\lim_{n\to\infty}\sqrt{n}\big(\sqrt{n + 1} - \sqrt{n}\big)$.</li>
      <li><strong>[2021–22 Q1(b), 4 marks]</strong> Given that $\displaystyle\lim_{x\to +\infty}\left(1 + \frac{1}{x}\right)^x = e$, find $\displaystyle\lim_{n\to\infty}\left(1 + \frac{1}{n} - \frac{1}{n^2}\right)^n$ ($n \in \mathbb{Z}_+$), providing full details of your computation.</li>
    </ol>`,
    questionZh: String.raw`<p>完成以下来自 2019–20、2020–21 与 2021–22 学年期末真题的数列极限计算与证明：</p>
    <ol>
      <li><strong>[2019–20 真题 Q3(b), 3 分]</strong> 直接使用数列收敛的 $\varepsilon$–$N$ 定义，严格证明数列 $a_n = \dfrac{n + 2(-1)^n}{2n}\ (n \in \mathbb{Z}_+)$ 收敛于 $\dfrac{1}{2}$。</li>
      <li><strong>[2019–20 真题 Q3(c)(ii) [1 分]、2020–21 真题 Q2(b) [4 分] 及 2020–21 考官 Feedback 变式]</strong> 对 $n \in \mathbb{N}$（或 $\mathbb{Z}_+$），计算极限 $\displaystyle\lim_{n\to\infty}\big(\sqrt{n + 1} - \sqrt{n}\big)$ 以及乘尺度变式 $\displaystyle\lim_{n\to\infty}\sqrt{n}\big(\sqrt{n + 1} - \sqrt{n}\big)$。</li>
      <li><strong>[2021–22 真题 Q1(b), 4 分]</strong> 已知重要极限 $\displaystyle\lim_{x\to +\infty}\left(1 + \frac{1}{x}\right)^x = e$，求 $\displaystyle\lim_{n\to\infty}\left(1 + \frac{1}{n} - \frac{1}{n^2}\right)^n\ (n \in \mathbb{Z}_+)$，并写出完整推导步骤。</li>
    </ol>`,
    hintEn: String.raw`(1) Combine $|a_n - 1/2|$ over a common denominator and simplify using $|(-1)^n| = 1$. (2) Rationalise the numerator by multiplying and dividing by the conjugate $\sqrt{n+1} + \sqrt{n}$. (3) Method A: verify that $\frac{1}{n+2} \le \frac{1}{n} - \frac{1}{n^2} < \frac{1}{n}$ for all $n \ge 2$ and apply the Squeeze Theorem; Method B: substitute $x_n = \frac{n^2}{n-1} \to +\infty$ into the standard limit for $e$.`,
    hintZh: String.raw`(1) 先将 $|a_n - 1/2|$ 通分并利用 $|(-1)^n| = 1$ 化简；(2) 分子有理化乘除共轭根式 $\sqrt{n+1} + \sqrt{n}$；(3) 法一：验证当 $n \ge 2$ 时 $\frac{1}{n+2} \le \frac{1}{n} - \frac{1}{n^2} < \frac{1}{n}$ 用夹逼定理；法二：令 $x_n = \frac{n^2}{n-1} \to +\infty$ 转化为已知重要极限。`,
    answerShortEn: String.raw`(1) Fix $\varepsilon > 0$, take $N > 1/\varepsilon$; then $n \ge N \implies |a_n - 1/2| = 1/n < \varepsilon$; (2) $0$ and $\frac{1}{2}$; (3) $e$.`,
    answerShortZh: String.raw`(1) 任给 $\varepsilon > 0$，取正整数 $N > 1/\varepsilon$，当 $n \ge N$ 时 $|a_n - 1/2| = 1/n < \varepsilon$；(2) 依次为 $0$ 和 $\frac{1}{2}$；(3) $e$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Use $|(-1)^n| = 1$ to collapse the alternating error in (1), multiply by the conjugate $\sqrt{n+1} + \sqrt{n}$ in (2), and sandwich $\frac{1}{n} - \frac{1}{n^2}$ between $\frac{1}{n+2}$ and $\frac{1}{n}$ (or re-index via $x_n = \frac{n^2}{n-1}$) in (3).</p>
    <p><strong>1. Direct $\varepsilon$–$N$ Proof (2019–20 Q3(b)):</strong> Let $\varepsilon > 0$ be given (<em>Examiner Feedback: always fix $\varepsilon > 0$ first!</em>). For any $n \in \mathbb{Z}_+$,</p>
    $$\left|a_n - \frac{1}{2}\right| = \left|\frac{n + 2(-1)^n - n}{2n}\right| = \frac{2|(-1)^n|}{2n} = \frac{1}{n}.$$
    <p>By the Archimedean Property, choose $N \in \mathbb{Z}_+$ such that $N > \frac{1}{\varepsilon}$. Then for every $n \ge N$, we have $\left|a_n - \frac{1}{2}\right| = \frac{1}{n} \le \frac{1}{N} < \varepsilon$. Hence $\lim_{n\to\infty} a_n = \frac{1}{2}$. $\square$</p>
    <p><strong>2. Conjugate Rationalisation (2019–20 Q3(c)(ii) [1 mark], 2020–21 Q2(b) [4 marks] &amp; 2020–21 Feedback Variant):</strong> Multiplying top and bottom by the conjugate $\sqrt{n + 1} + \sqrt{n} > 0$ gives</p>
    $$\sqrt{n + 1} - \sqrt{n} = \frac{(n + 1) - n}{\sqrt{n + 1} + \sqrt{n}} = \frac{1}{\sqrt{n + 1} + \sqrt{n}}.$$
    <p>For $n \ge 1$, $0 < \frac{1}{\sqrt{n + 1} + \sqrt{n}} < \frac{1}{2\sqrt{n}} \to 0$, so the Squeeze Theorem gives $\lim_{n\to\infty}(\sqrt{n + 1} - \sqrt{n}) = \mathbf{0}$ (solving both 2019–20 Q3(c)(ii) and 2020–21 Q2(b)). For the scaled variant from the 2020–21 Examiner Feedback (Q2 commentary), dividing top and bottom by $\sqrt{n}$ ($n \ge 1$) gives</p>
    $$\sqrt{n}\big(\sqrt{n + 1} - \sqrt{n}\big) = \frac{\sqrt{n}}{\sqrt{n + 1} + \sqrt{n}} = \frac{1}{\sqrt{1 + 1/n} + 1} \xrightarrow{n\to\infty} \frac{1}{\sqrt{1 + 0} + 1} = \mathbf{\frac{1}{2}}.$$
    <p><strong>3. Euler-Type Limit $\lim_{n\to\infty}\left(1 + \frac{1}{n} - \frac{1}{n^2}\right)^n = e$ (2021–22 Q1(b)):</strong></p>
    <ul>
      <li><strong>Method A (Squeeze Theorem):</strong> For all $n \ge 2$, since $(n - 1)(n + 2) = n^2 + n - 2 \ge n^2$, we have $\frac{1}{n + 2} \le \frac{n - 1}{n^2} = \frac{1}{n} - \frac{1}{n^2} < \frac{1}{n}$. Since $t \mapsto t^n$ is strictly increasing on $(0, \infty)$, raising to the $n$-th power gives, for all $n \ge 2$,
      $$\left(1 + \frac{1}{n + 2}\right)^n \le \left(1 + \frac{1}{n} - \frac{1}{n^2}\right)^n < \left(1 + \frac{1}{n}\right)^n.$$
      Here $\left(1 + \frac{1}{n}\right)^n \to e$, and $\left(1 + \frac{1}{n + 2}\right)^n = \left(1 + \frac{1}{n + 2}\right)^{n + 2}\left(1 + \frac{1}{n + 2}\right)^{-2} \to e \cdot 1^{-2} = e$. By the Squeeze Theorem, the limit is $\mathbf{e}$.</li>
      <li><strong>Method B (Substitution + Exponential/Logarithm Continuity):</strong> For $n \ge 2$, set $x_n = \frac{n^2}{n - 1} > 0$, so $1 + \frac{1}{n} - \frac{1}{n^2} = 1 + \frac{1}{x_n}$ and $x_n \to +\infty$. Put $u_n := \left(1 + \frac{1}{x_n}\right)^{x_n} \to e > 0$ and $v_n := \frac{n}{x_n} = \frac{n - 1}{n} \to 1$. Since both base and exponent vary with $n$, rewrite via $\exp$ and $\log$: by continuity of $\log$ at $e > 0$ and $\exp$ at $1$ (Chapter 3 Theorem 3.21 / Proposition 3.39) together with the Product Law (Theorem 2.12),
      $$\left(1 + \frac{1}{n} - \frac{1}{n^2}\right)^n = u_n^{v_n} = \exp\big(v_n \log u_n\big) \xrightarrow{n\to\infty} \exp(1 \cdot \log e) = \exp(1) = \mathbf{e}. \quad \square$$</li>
    </ul>
    <p><em><strong>Method Takeaway:</strong> Higher-order $O(1/n^2)$ perturbations inside $\left(1 + \frac{1}{n} + O(n^{-2})\right)^n$ do not change the Euler limit $e$, as verified rigorously by squeezing between shifted sequences $\left(1 + \frac{1}{n+c}\right)^n$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 第 (1) 问利用绝对值消去交错因子 $|(-1)^n| = 1$；第 (2) 问乘除共轭根式 $\sqrt{n+1}+\sqrt{n}$ 消除 $\infty-\infty$；第 (3) 问用 $\frac{1}{n+2} \le \frac{1}{n}-\frac{1}{n^2} < \frac{1}{n}$ 双侧夹逼（或令 $x_n = \frac{n^2}{n-1}$ 换元并结合指对数连续性）。</p>
    <p><strong>1. 直接按 $\varepsilon$–$N$ 定义证明（2019–20 真题 Q3(b)）：</strong> 任给 $\varepsilon > 0$（<em>📋 考官反馈强调：必须先固定任意给定的 $\varepsilon > 0$！</em>）。对任意 $n \in \mathbb{Z}_+$，化简绝对值误差：</p>
    $$\left|a_n - \frac{1}{2}\right| = \left|\frac{n + 2(-1)^n - n}{2n}\right| = \frac{2|(-1)^n|}{2n} = \frac{1}{n}.$$
    <p>由阿基米德性质，取正整数 $N \in \mathbb{Z}_+$ 满足 $N > \frac{1}{\varepsilon}$。则对一切 $n \ge N$，恒有 $\left|a_n - \frac{1}{2}\right| = \frac{1}{n} \le \frac{1}{N} < \varepsilon$，故 $\lim_{n\to\infty} a_n = \frac{1}{2}$。 $\square$</p>
    <p><strong>2. 共轭根式分子有理化（2019–20 Q3(c)(ii) [1 分]、2020–21 Q2(b) [4 分] 及 2020–21 考官 Feedback 变式）：</strong> 分子分母同乘共轭根式 $\sqrt{n + 1} + \sqrt{n} > 0$：</p>
    $$\sqrt{n + 1} - \sqrt{n} = \frac{(n + 1) - n}{\sqrt{n + 1} + \sqrt{n}} = \frac{1}{\sqrt{n + 1} + \sqrt{n}}.$$
    <p>当 $n \ge 1$ 时 $0 < \frac{1}{\sqrt{n + 1} + \sqrt{n}} < \frac{1}{2\sqrt{n}} \to 0$，由夹逼定理立得 $\lim_{n\to\infty}(\sqrt{n + 1} - \sqrt{n}) = \mathbf{0}$（此即 2019–20 Q3(c)(ii) 与 2020–21 Q2(b) 原卷真题）。而对于 2020–21 官方考官 Feedback（Q2 评注）补充的乘 $\sqrt{n}$ 尺度变式，在 $n \ge 1$ 上分子分母同除以 $\sqrt{n}$ 得：</p>
    $$\sqrt{n}\big(\sqrt{n + 1} - \sqrt{n}\big) = \frac{\sqrt{n}}{\sqrt{n + 1} + \sqrt{n}} = \frac{1}{\sqrt{1 + 1/n} + 1} \xrightarrow{n\to\infty} \frac{1}{1 + 1} = \mathbf{\frac{1}{2}}.$$
    <p><strong>3. 重要极限 $e$ 的高阶扰动求值（2021–22 真题 Q1(b)）：</strong></p>
    <ul>
      <li><strong>法一（双侧夹逼法——纯初等最稳妥）：</strong> 当 $n \ge 2$ 时，因 $(n - 1)(n + 2) = n^2 + n - 2 \ge n^2$，故 $\frac{1}{n + 2} \le \frac{n - 1}{n^2} = \frac{1}{n} - \frac{1}{n^2} < \frac{1}{n}$。由于幂函数 $t \mapsto t^n$ 在 $t > 0$ 上严格递增，两边取 $n$ 次幂得：
      $$\left(1 + \frac{1}{n + 2}\right)^n \le \left(1 + \frac{1}{n} - \frac{1}{n^2}\right)^n < \left(1 + \frac{1}{n}\right)^n.$$
      右侧极限为 $e$；左侧拆为 $\left(1 + \frac{1}{n + 2}\right)^{n + 2} \cdot \left(1 + \frac{1}{n + 2}\right)^{-2} \to e \cdot 1^{-2} = e$。由夹逼定理得原极限等于 $\mathbf{e}$！</li>
      <li><strong>法二（换元配指数 + 指对数连续性）：</strong> 当 $n \ge 2$ 时令 $x_n = \frac{n^2}{n - 1} \to +\infty$，则 $1 + \frac{1}{n} - \frac{1}{n^2} = 1 + \frac{1}{x_n}$。记 $u_n := \left(1 + \frac{1}{x_n}\right)^{x_n} \to e > 0$，$v_n := \frac{n}{x_n} = \frac{n - 1}{n} \to 1$。因底数与指数同时随 $n$ 变化，改写为指数复合式，利用 $\log$ 在 $e > 0$ 处连续、乘法法则（定理 2.12）及 $\exp$ 在 $1$ 处连续（第 3 章定理 3.21 / 命题 3.39），得：
      $$\left(1 + \frac{1}{n} - \frac{1}{n^2}\right)^n = u_n^{v_n} = \exp\big(v_n \log u_n\big) \xrightarrow{n\to\infty} \exp(1 \cdot \log e) = \exp(1) = \mathbf{e}. \quad \square$$</li>
    </ul>
    <p><em><strong>方法总结：</strong> 在 $\left(1 + \frac{1}{n} + O(n^{-2})\right)^n$ 中，$O(1/n^2)$ 阶微扰不改变极限 $e$；做放缩时务必代 $n=2$ 检验不等号方向（$\frac{1}{n}-\frac{1}{n^2} \ge \frac{1}{n+2}$ 而非 $\frac{1}{n+1}$）。</em></p>`
  },
  {
    id: "mfc-ch2-q11",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Past Exam 2018–19 Q9(c) vs. 2022–23 Q1(c) · Monotone vs. Oscillating Recursive Sequences + Feedback",
    sourceTagZh: "2018–19 Q9(c) 与 2022–23 Q1(c) 期末真题对比 · 单调递推 vs 震荡递推数列收敛证明与考官 Feedback",
    questionEn: String.raw`<p>Compare and solve the two classic recursive sequence problems from the 2018–19 and 2022–23 final papers:</p>
    <ol>
      <li><strong>[2018–19 Q9(c), 10 marks]</strong> A sequence $\{x_n\}$ is defined by $x_1 = \frac{5}{2}$ and $5x_{n+1} = x_n^2 + 6$ for $n = 1, 2, 3, \dots$.
        <br>(i) Show by mathematical induction that $2 < x_n < 3$ for all $n \ge 1$.
        <br>(ii) Show that $x_{n+1} - x_n = \frac{(x_n - 3)(x_n - 2)}{5}$, and deduce that $\{x_n\}$ is strictly decreasing.
        <br>(iii) Deduce that $\{x_n\}$ converges and find its limit $L = \lim_{n\to\infty} x_n$, justifying every step.</li>
      <li><strong>[2022–23 Q1(c), 5 marks + Examiner Feedback]</strong> Let $a_1 = 2$ and $a_{n+1} = 2 + \frac{1}{a_n}$ for $n \ge 1$.
        <br>(i) Show by induction that $2 \le a_n \le 3$ for all $n \ge 1$.
        <br>(ii) Explain why $\{a_n\}$ is <strong>not</strong> monotonic (a trap highlighted in the 2022–23 Examiner Feedback!), and prove rigorously that $\{a_n\}$ converges, finding its limit as $n \to \infty$.</li>
    </ol>`,
    questionZh: String.raw`<p>对比并完成 2018–19 与 2022–23 两届期末真题中的递推数列压轴题：</p>
    <ol>
      <li><strong>[2018–19 真题 Q9(c), 10 分]</strong> 设数列 $\{x_n\}$ 定义为 $x_1 = \frac{5}{2}$，$5x_{n+1} = x_n^2 + 6\ (n = 1, 2, 3, \dots)$。
        <br>(i) 用数学归纳法证明：对一切 $n \ge 1$，均有 $2 < x_n < 3$。
        <br>(ii) 证明 $x_{n+1} - x_n = \frac{(x_n - 3)(x_n - 2)}{5}$，并由此推出 $\{x_n\}$ 严格递减。
        <br>(iii) 证明 $\{x_n\}$ 收敛并求出极限 $L = \lim_{n\to\infty} x_n$（需说明每一步所用的定理）。</li>
      <li><strong>[2022–23 真题 Q1(c), 5 分 + 考官 Feedback 警示]</strong> 设 $a_1 = 2$，$a_{n+1} = 2 + \frac{1}{a_n}\ (n \ge 1)$。
        <br>(i) 用数学归纳法证明：对一切 $n \ge 1$，均有 $2 \le a_n \le 3$。
        <br>(ii) 解释为什么 $\{a_n\}$ <strong>不是</strong>单调数列（2022–23 考官 Feedback 专门指出的失分点！），并严格证明 $\{a_n\}$ 收敛且求出其极限 $\lim_{n\to\infty} a_n$。</li>
    </ol>`,
    hintEn: String.raw`(1) Since $2 < x_n \le x_1 = \frac{5}{2}$, either bound $0 < x_{n+1} - 2 = \frac{x_n + 2}{5}(x_n - 2)$ by a contraction factor $< 1$ and apply the Squeeze Theorem (2026–27 in-syllabus route), or apply the Monotone Convergence Theorem (legacy J1RAC route: a decreasing sequence bounded below converges) and solve $5L = L^2 + 6$. (2) Compute $a_1, a_2, a_3$ to test monotonicity, solve $L = 2 + 1/L$ ($L > 0$) for the candidate fixed point, and use $a_n \ge 2$ to bound $|a_{n+1} - L| / |a_n - L|$.`,
    hintZh: String.raw`(1) 利用 $2 < x_n \le x_1 = \frac{5}{2}$，既可将 $0 < x_{n+1} - 2 = \frac{x_n + 2}{5}(x_n - 2)$ 放缩为公比 $< 1$ 的压缩比再用夹逼定理（2026–27 现行考纲证法），也可调用往年旧卷拓展的单调收敛定理并由 $5L = L^2 + 6$ 排除增根；(2) 计算前 3 项检验单调性，先由 $L = 2 + 1/L\ (L>0)$ 找出候选正不动点，再利用 $a_n \ge 2$ 估计 $|a_{n+1}-L| / |a_n-L|$ 的压缩上界。`,
    answerShortEn: String.raw`(1) $x_n \to 2$ (via contraction $0 < x_{n+1}-2 \le \frac{9}{10}(x_n-2) \to 0$ + Squeeze, or decreasing &amp; bounded below by $2$); (2) $a_1 = 2 < a_3 = 2.4 < a_2 = 2.5$ so $\{a_n\}$ is not monotonic; $|a_{n+1} - (1+\sqrt{2})| \le \frac{1}{4}|a_n - (1+\sqrt{2})| \implies a_n \to 1 + \sqrt{2}$.`,
    answerShortZh: String.raw`(1) $x_n \to 2$（由压缩放缩 $0 < x_{n+1}-2 \le \frac{9}{10}(x_n-2) \to 0$ 与夹逼定理，或单调递减有下界 $2$）；(2) 因 $a_1=2 < a_3=2.4 < a_2=2.5$ 震荡故不单调；由 $|a_{n+1}-(1+\sqrt{2})| \le \frac{1}{4}|a_n-(1+\sqrt{2})|$ 夹逼得 $a_n \to 1 + \sqrt{2}$。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Never assume $\lim x_n$ exists before proving it! Both recursions can be proved <strong>100% within the 2026–27 J1MFC syllabus</strong> via a contraction bound $|u_{n+1} - L| \le c|u_n - L|$ ($0 < c < 1$) + Geometric Limit (Example 2.25) + Squeeze Theorem (Theorem 2.18); for historical completeness we also state the <strong>Monotone Convergence Theorem (MCT)</strong> <em>[Legacy 2018–26 J1RAC/J1RA Exam Enrichment — omitted from 2026–27 J1MFC Notes Ch 2]</em>.</p>
    <p><strong>1. Monotone Recursion $5x_{n+1} = x_n^2 + 6$ (2018–19 Q9(c)):</strong></p>
    <ul>
      <li><strong>(i) Induction for $2 < x_n < 3$:</strong> Base case $n = 1$: $x_1 = \frac{5}{2} = 2.5 \in (2, 3)$. Inductive step: assume $2 < x_k < 3$ for some $k \ge 1$. Squaring the positive inequality gives $4 < x_k^2 < 9$, so $10 < x_k^2 + 6 < 15$. Dividing by $5$ gives $2 < x_{k+1} < 3$. By induction, $2 < x_n < 3$ for all $n \ge 1$.</li>
      <li><strong>(ii) Decreasing property:</strong> Since $x_{n+1} = \frac{x_n^2 + 6}{5}$, we have
      $$x_{n+1} - x_n = \frac{x_n^2 - 5x_n + 6}{5} = \frac{(x_n - 3)(x_n - 2)}{5}.$$
      By (i), $2 < x_n < 3$, so $x_n - 2 > 0$ and $x_n - 3 < 0$. Hence $x_{n+1} - x_n < 0$, i.e., $\{x_n\}$ is strictly decreasing (in particular, $2 < x_n \le x_1 = \frac{5}{2}$ for all $n \ge 1$).</li>
      <li><strong>(iii) Convergence and Limit — Two Rigorous Routes:</strong>
        <br><em>Route A (2026–27 In-Syllabus Proof — Contraction + Squeeze Theorem 2.18):</em> Since $2 < x_n \le x_1 = \frac{5}{2}$, we have $0 < \frac{x_n + 2}{5} \le \frac{5/2 + 2}{5} = \frac{9}{10}$, so for every $n \ge 1$,
        $$0 < x_{n+1} - 2 = \frac{x_n^2 + 6}{5} - 2 = \frac{x_n^2 - 4}{5} = \frac{x_n + 2}{5}(x_n - 2) \le \frac{9}{10}(x_n - 2).$$
        By induction, $0 < x_n - 2 \le \left(\frac{9}{10}\right)^{n-1}(x_1 - 2) = \frac{1}{2}\left(\frac{9}{10}\right)^{n-1}$ for all $n \ge 1$. Since $\left|\frac{9}{10}\right| < 1$, Example 2.25 gives $\left(\frac{9}{10}\right)^{n-1} \to 0$, so the Squeeze Theorem (Theorem 2.18) yields $x_n - 2 \to 0$, i.e. $\lim_{n\to\infty} x_n = \mathbf{2}$!
        <br><em>Route B ([Legacy 2018–26 J1RAC Enrichment — Omitted from 2026–27 Notes Ch 2] Monotone Convergence Theorem):</em> The <strong>Monotone Convergence Theorem (MCT)</strong> states that every non-decreasing sequence bounded above converges to $\sup\{a_n\} \in \mathbb{R}$, and every non-increasing sequence bounded below converges to $\inf\{a_n\} \in \mathbb{R}$ (proved in 2018–19 Q9(b) via the Least Upper Bound Property, Sec. 1.4). Since $\{x_n\}$ is decreasing and bounded below by $2$, MCT gives $x_n \to L \in \mathbb{R}$, with $2 \le L \le x_1 = \frac{5}{2}$ by Order Preservation (Prop. 2.16). Passing to the limit in $5x_{n+1} = x_n^2 + 6$ via Theorem 2.12 gives $5L = L^2 + 6 \implies (L - 2)(L - 3) = 0$; since $L \le \frac{5}{2} < 3$, $L = \mathbf{2}$.</li>
    </ul>
    <p><strong>2. Oscillating Recursion $a_{n+1} = 2 + \frac{1}{a_n}$ (2022–23 Q1(c) &amp; Examiner Feedback):</strong></p>
    <ul>
      <li><strong>(i) Induction for $2 \le a_n \le 3$:</strong> Base case $n = 1$: $a_1 = 2 \in [2, 3]$. Inductive step: if $2 \le a_k \le 3$, then $\frac{1}{3} \le \frac{1}{a_k} \le \frac{1}{2}$, so $2 < \frac{7}{3} \le 2 + \frac{1}{a_k} = a_{k+1} \le \frac{5}{2} < 3$. By induction, $2 \le a_n \le 3$ for all $n \ge 1$.</li>
      <li><strong>(ii) Why $\{a_n\}$ is NOT monotonic &amp; Rigorous Convergence Proof:</strong> Computing the first three terms gives $a_1 = 2$, $a_2 = 2.5$, $a_3 = 2.4$: since $a_1 < a_2$ but $a_2 > a_3$, $\{a_n\}$ is <strong>not monotonic</strong> (as emphasized in the 2022–23 Examiner Feedback)! To prove convergence rigorously within the 2026–27 syllabus, let $L = 1 + \sqrt{2} > 2$ be the positive root of $L = 2 + \frac{1}{L}$ (i.e. $L^2 - 2L - 1 = 0$). Then for every $n \ge 1$, since $a_n \ge 2$ and $L > 2$,
      $$|a_{n+1} - L| = \left|\left(2 + \frac{1}{a_n}\right) - \left(2 + \frac{1}{L}\right)\right| = \frac{|a_n - L|}{a_n L} \le \frac{1}{4}|a_n - L|.$$
      By induction, $0 \le |a_n - L| \le \left(\frac{1}{4}\right)^{n-1}|a_1 - L|$. Since $\left(\frac{1}{4}\right)^{n-1} \to 0$ (Example 2.25), the Squeeze Theorem (Theorem 2.18) yields $\lim_{n\to\infty} a_n = L = \mathbf{1 + \sqrt{2}}$. <em>([Legacy J1RAC Enrichment — MCT Alternative]: Using $a_{n+2} - a_n = \frac{2(1 + 2a_n - a_n^2)}{2a_n + 1}$, the odd subsequence $(a_{2k-1})$ is increasing and bounded above while the even subsequence $(a_{2k})$ is decreasing and bounded below; by MCT both converge to $1 + \sqrt{2}$.)</em> $\square$</li>
    </ul>
    <p><em><strong>Method Takeaway:</strong> Always compute $a_1, a_2, a_3$ before claiming a recursion $a_{n+1} = g(a_n)$ is monotone; factoring $|a_{n+1} - L| \le c|a_n - L|$ with $0 < c < 1$ proves convergence and identifies the limit $L$ simultaneously using only Example 2.25 and the Squeeze Theorem!</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 严禁未经证明先假设极限 $L$ 存在！这两道递推真题均可<strong>完全在 2026–27 现行考纲内</strong>通过压缩比放缩 $|u_{n+1} - L| \le c|u_n - L|\ (0 < c < 1)$ 结合等比极限（例 2.25）与夹逼定理（定理 2.18）一举证毕；同时补充说明往年旧卷常用的<strong>单调收敛定理（MCT）</strong><em>【旧卷拓展知识 —— 2026–27 现行讲义第 2 章已略去】</em>。</p>
    <p><strong>1. 单调递推数列 $5x_{n+1} = x_n^2 + 6$（2018–19 真题 Q9(c)）：</strong></p>
    <ul>
      <li><strong>(i) 数学归纳法证 $2 < x_n < 3$：</strong> 奠基 $n = 1$：$x_1 = \frac{5}{2} = 2.5 \in (2, 3)$ 成立。归纳步：假设对某 $k \ge 1$ 有 $2 < x_k < 3$，平方得 $4 < x_k^2 < 9$，加 $6$ 再除以 $5$ 得 $2 = \frac{10}{5} < x_{k+1} = \frac{x_k^2 + 6}{5} < \frac{15}{5} = 3$。由数学归纳法原理，对一切 $n \ge 1$ 均有 $2 < x_n < 3$。</li>
      <li><strong>(ii) 差值分解与单调递减：</strong> 作差通分得
      $$x_{n+1} - x_n = \frac{x_n^2 - 5x_n + 6}{5} = \frac{(x_n - 3)(x_n - 2)}{5}.$$
      由 (i) 知 $2 < x_n < 3$，故 $x_n - 2 > 0$ 且 $x_n - 3 < 0$，从而 $x_{n+1} - x_n < 0$，即 $\{x_n\}$ 严格递减（特别地，对一切 $n \ge 1$ 有 $2 < x_n \le x_1 = \frac{5}{2}$）。</li>
      <li><strong>(iii) 收敛性与求极限 —— 两种严谨证法对照：</strong>
        <br><em>证法 A（2026–27 现行考纲首选 —— 压缩放缩 + 夹逼定理 2.18）：</em> 因 $2 < x_n \le x_1 = \frac{5}{2}$，故 $0 < \frac{x_n + 2}{5} \le \frac{5/2 + 2}{5} = \frac{9}{10}$，从而对一切 $n \ge 1$ 有
        $$0 < x_{n+1} - 2 = \frac{x_n^2 + 6}{5} - 2 = \frac{x_n^2 - 4}{5} = \frac{x_n + 2}{5}(x_n - 2) \le \frac{9}{10}(x_n - 2).$$
        归纳即得 $0 < x_n - 2 \le \left(\frac{9}{10}\right)^{n-1}(x_1 - 2) = \frac{1}{2}\left(\frac{9}{10}\right)^{n-1}$。由例 2.25 知 $\left(\frac{9}{10}\right)^{n-1} \to 0$，调用夹逼定理（定理 2.18）立得 $x_n - 2 \to 0$，即 $\lim_{n\to\infty} x_n = \mathbf{2}$（无需任何超纲定理）！
        <br><em>证法 B（【2018–26 旧卷拓展知识 —— 2026–27 现行讲义第 2 章已略去】单调收敛定理 MCT）：</em> <strong>单调收敛定理</strong>指出：单调不减且有上界的实数列必收敛于 $\sup\{a_n\} \in \mathbb{R}$，单调不增且有下界的实数列必收敛于 $\inf\{a_n\} \in \mathbb{R}$（2018–19 Q9(b) 由 1.4 节实数完备性证明）。因 $\{x_n\}$ 单调递减且有下界 $2$，由单调收敛定理知极限 $L = \lim_{n\to\infty} x_n$ 存在，且由保序性（命题 2.16）知 $2 \le L \le x_1 = \frac{5}{2}$。对 $5x_{n+1} = x_n^2 + 6$ 两边取极限（定理 2.12）得 $5L = L^2 + 6 \implies (L - 2)(L - 3) = 0$，结合 $L \le 2.5 < 3$ 排除 $L = 3$，得 $\lim_{n\to\infty} x_n = \mathbf{2}$。</li>
    </ul>
    <p><strong>2. 震荡递推数列 $a_{n+1} = 2 + \frac{1}{a_n}$（2022–23 真题 Q1(c) + 考官 Feedback 警示）：</strong></p>
    <ul>
      <li><strong>(i) 归纳法证 $2 \le a_n \le 3$：</strong> $n = 1$ 时 $a_1 = 2 \in [2, 3]$；若 $2 \le a_k \le 3$，则 $\frac{1}{3} \le \frac{1}{a_k} \le \frac{1}{2} \implies 2 < \frac{7}{3} \le a_{k+1} = 2 + \frac{1}{a_k} \le \frac{5}{2} < 3$，归纳得证。</li>
      <li><strong>(ii) 考官避坑警示（为何不单调）与严格收敛证明：</strong> 2022–23 考官 Feedback 明确指出：由于 $a_1 = 2,\ a_2 = 2.5,\ a_3 = 2.4$，有 $a_1 < a_2$ 而 $a_2 > a_3$，原数列 $\{a_n\}$ <strong>根本不是单调数列</strong>，直接声称“$\{a_n\}$ 单调故收敛”会扣除证明分！
      <br><strong>2026–27 考纲规范证法（不动点压缩夹逼法）：</strong> 设 $L = 1 + \sqrt{2} > 2$ 为方程 $L = 2 + \frac{1}{L}$（即 $L^2 - 2L - 1 = 0$）的正根。因 $a_n \ge 2$ 且 $L > 2$，有
      $$|a_{n+1} - L| = \left|\frac{1}{a_n} - \frac{1}{L}\right| = \frac{|a_n - L|}{a_n L} \le \frac{1}{4}|a_n - L|.$$
      递推可得 $0 \le |a_n - L| \le \left(\frac{1}{4}\right)^{n-1}|a_1 - L| \to 0$（例 2.25），由夹逼定理（定理 2.18）立得 $\lim_{n\to\infty} a_n = \mathbf{1 + \sqrt{2}}$！
      <br><em>（【旧卷拓展证法：奇偶子列 + MCT】考察二步递推精确恒等式 $a_{n+2} - a_n = \frac{2(1 + 2a_n - a_n^2)}{2a_n + 1}$，可证奇数子列 $\{a_{2k-1}\}$ 单调递增有上界、偶数子列 $\{a_{2k}\}$ 单调递减有下界，由单调收敛定理知两者均收敛于唯一正根 $1 + \sqrt{2}$，故全列收敛于 $1 + \sqrt{2}$。）</em> $\square$</li>
    </ul>
    <p><em><strong>方法总结：</strong> 遇到递推数列先手算前三项 $a_1, a_2, a_3$ 检验单调方向；若递推函数单调递减导致正负交错，优先对 $|a_{n+1} - L|$ 做压缩比放缩并用夹逼定理证明收敛。</em></p>`
  },
  {
    id: "mfc-ch2-q12",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Past Exam 2018–19 Q3(c), 2021–22 Q1(c) & Q4(a) · Binomial Squeeze for n²/2ⁿ, ⁿ√2 → 1 & Convergence Criteria",
    sourceTagZh: "2018–19 Q3(c) 与 2021–22 Q1(c)/Q4(a) 期末真题 · 二项式放缩证 n²/2ⁿ → 0、ⁿ√2 → 1 与收敛充要判据",
    questionEn: String.raw`<p>Solve the following sequence proof and diagnostic problems from the 2018–19 and 2021–22 J1RAC examinations:</p>
    <ol>
      <li><strong>[2021–22 Q1(c), 5 marks + Examiner Feedback]</strong> Prove from standard properties of limits (without assuming "exponentials grow faster than polynomials" or using L'Hôpital's rule) that $\displaystyle\lim_{n\to\infty} \frac{n^2}{2^n} = 0$.</li>
      <li><strong>[2018–19 Q3(c), 4 marks]</strong> Using standard properties of limits, prove that $\displaystyle\lim_{n\to\infty} \sqrt[n]{2} = 1$.</li>
      <li><strong>[2021–22 Q4(a)(vi),(vii),(viii)]</strong> For a real sequence $(a_n)_{n\in\mathbb{Z}_+}$, determine which of the following statements imply that $(a_n)_{n\in\mathbb{Z}_+}$ converges, justifying each answer:<br>
      (A) $(a_n)_{n\in\mathbb{Z}_+}$ is increasing and bounded from below;<br>
      (B) There exist $\varepsilon > 0$ and $L \in \mathbb{R}$ such that for all $n \in \mathbb{Z}_+$, $|a_n - L| < \varepsilon$;<br>
      (C) Both $(a_{2n})_{n\in\mathbb{Z}_+}$ and $(a_{2n-1})_{n\in\mathbb{Z}_+}$ converge to the same limit $L$.</li>
    </ol>`,
    questionZh: String.raw`<p>完成以下来自 2018–19 与 2021–22 学年期末真题的经典极限证明与收敛判据辨析：</p>
    <ol>
      <li><strong>[2021–22 真题 Q1(c), 5 分 + 考官 Feedback 警示]</strong> 利用数列极限的标准性质（不得直接断言“$2^n$ 比 $n^2$ 增长快”或求导）严格证明：$\displaystyle\lim_{n\to\infty} \frac{n^2}{2^n} = 0$。</li>
      <li><strong>[2018–19 真题 Q3(c), 4 分]</strong> 利用数列极限的标准性质严格证明：$\displaystyle\lim_{n\to\infty} \sqrt[n]{2} = 1$。</li>
      <li><strong>[2021–22 真题 Q4(a)(vi),(vii),(viii)]</strong> 对实数列 $(a_n)_{n\in\mathbb{Z}_+}$，判断下列三个条件中哪些能推出 $(a_n)_{n\in\mathbb{Z}_+}$ 收敛，并给出证明或反例：<br>
      (A) $(a_n)_{n\in\mathbb{Z}_+}$ 递增且有下界；<br>
      (B) 存在 $\varepsilon > 0$ 与 $L \in \mathbb{R}$，使得对一切 $n \in \mathbb{Z}_+$ 有 $|a_n - L| < \varepsilon$；<br>
      (C) 偶子列 $(a_{2n})_{n\in\mathbb{Z}_+}$ 与奇子列 $(a_{2n-1})_{n\in\mathbb{Z}_+}$ 均收敛于同一个极限 $L$。</li>
    </ol>`,
    hintEn: String.raw`(1) For $n \ge 3$, binomial theorem gives $2^n = (1 + 1)^n \ge \binom{n}{3} = \frac{n(n-1)(n-2)}{6}$. (2) Write $\sqrt[n]{2} = 1 + h_n$ with $h_n > 0$; then $2 = (1 + h_n)^n \ge 1 + nh_n$. (3) Look closely at the quantifier on $\varepsilon$ in (B): it says $\exists \varepsilon > 0$, NOT $\forall \varepsilon > 0$!`,
    hintZh: String.raw`(1) 当 $n \ge 3$ 时由二项式定理 $2^n = (1+1)^n > \binom{n}{3} = \frac{n(n-1)(n-2)}{6}$ 夹逼；(2) 令 $\sqrt[n]{2} = 1 + h_n\ (h_n > 0)$，两边 $n$ 次方得 $2 = (1+h_n)^n \ge 1 + nh_n$；(3) 仔细看 (B) 中 $\varepsilon$ 前面的量词是 $\exists \varepsilon > 0$（仅等价于有界！），而不是 $\forall \varepsilon > 0$！`,
    answerShortEn: String.raw`(1) $0 < \frac{n^2}{2^n} \le \frac{6n}{(n-1)(n-2)} \to 0$; (2) $1 < \sqrt[n]{2} \le 1 + \frac{1}{n} \to 1$; (3) (A) False ($a_n = n$); (B) False ($a_n = (-1)^n$ with $L=0, \varepsilon=2$); (C) True ($N = \max\{2N_1, 2N_2 - 1\}$).`,
    answerShortZh: String.raw`(1) $n \ge 3$ 时 $0 < \frac{n^2}{2^n} \le \frac{6n}{(n-1)(n-2)} \to 0$；(2) $1 < \sqrt[n]{2} \le 1 + \frac{1}{n} \to 1$；(3) (A) 不蕴涵收敛（反例 $a_n=n$）；(B) 不蕴涵收敛（这只是有界，反例 $a_n=(-1)^n$）；(C) 蕴涵收敛（取 $N = \max\{2N_1, 2N_2 - 1\}$）。`,
    solutionEn: String.raw`<p><strong>Key Idea:</strong> Truncate the binomial expansion $(1 + h)^n$ at degree $3$ (for $n^2/2^n$) or degree $1$ (for $\sqrt[n]{2}$) to turn exponential/root limits into rational Squeeze bounds, and audit quantifiers carefully in (3).</p>
    <p><strong>1. Proof that $\lim_{n\to\infty} \frac{n^2}{2^n} = 0$ (2021–22 Q1(c)):</strong> <em>(📋 2021–22 Examiner Feedback Warning: Many students lost marks by simply asserting that "$2^n$ grows faster than $n^2$", which is circular because that is what the question asks you to prove!)</em></p>
    <p><strong>Method A (Binomial Expansion + Squeeze):</strong> For every integer $n \ge 3$, expanding $2^n = (1 + 1)^n = \sum_{k=0}^n \binom{n}{k}$ and keeping only the $k = 3$ term gives</p>
    $$2^n > \binom{n}{3} = \frac{n(n - 1)(n - 2)}{6} > 0.$$
    <p>Hence for all $n \ge 3$,</p>
    $$0 < \frac{n^2}{2^n} < \frac{6n^2}{n(n - 1)(n - 2)} = \frac{6n}{(n - 1)(n - 2)} = \frac{6/n}{(1 - 1/n)(1 - 2/n)}.$$
    <p>By Algebra of Limits, $\frac{6/n}{(1 - 1/n)(1 - 2/n)} \to \frac{0}{1 \cdot 1} = 0$, so by the Squeeze Theorem $\lim_{n\to\infty} \frac{n^2}{2^n} = 0$. <em>(Method B — Ratio Contraction + Squeeze: Set $b_n = \frac{n^2}{2^n}$; for $n \ge 3$, $\frac{b_{n+1}}{b_n} = \frac{1}{2}\left(1 + \frac{1}{n}\right)^2 \le \frac{8}{9} < 1$, so by induction $0 < b_n \le \left(\frac{8}{9}\right)^{n-3} b_3 \to 0$ by Example 2.25, giving $b_n \to 0$ directly by Squeeze Theorem 2.18—without needing the legacy Monotone Convergence Theorem!)</em> $\square$</p>
    <p><strong>2. Proof that $\lim_{n\to\infty} \sqrt[n]{2} = 1$ (2018–19 Q3(c)):</strong> For each $n \ge 1$, since $2 > 1$, we have $\sqrt[n]{2} > 1$. Write $\sqrt[n]{2} = 1 + h_n$ with $h_n > 0$. Raising both sides to the $n$-th power and applying the binomial expansion (or Bernoulli's inequality) gives</p>
    $$2 = (1 + h_n)^n = 1 + nh_n + \dots \ge 1 + nh_n \implies 0 < h_n \le \frac{1}{n}.$$
    <p>Therefore $1 < \sqrt[n]{2} \le 1 + \frac{1}{n}$ for all $n \ge 1$. Since $\lim_{n\to\infty}\left(1 + \frac{1}{n}\right) = 1$, the Squeeze Theorem yields $\lim_{n\to\infty} \sqrt[n]{2} = 1$. $\square$</p>
    <p><strong>3. Convergence Criteria Diagnostics (2021–22 Q4(a)):</strong></p>
    <ul>
      <li><strong>(A) Does NOT imply convergence:</strong> An increasing sequence $(a_n)_{n\in\mathbb{Z}_+}$ is <em>automatically</em> bounded from below by its first term $a_1$; to be bounded (Theorem 2.11)—and to converge by the Monotone Convergence Theorem <em>[Legacy J1RAC Enrichment, omitted from 2026–27 Notes Ch 2]</em>—it would need to be bounded from <strong>above</strong>! Counterexample: $a_n = n$ ($n \in \mathbb{Z}_+$) is increasing and bounded below by $1$, yet unbounded and hence divergent (Theorem 2.11).</li>
      <li><strong>(B) Does NOT imply convergence (Classic Quantifier Trap!):</strong> Because the quantifier on $\varepsilon$ is $\exists \varepsilon > 0$ (not $\forall \varepsilon > 0$), this statement merely says $\{a_n\}$ is a <strong>bounded sequence</strong>! Counterexample: take $a_n = (-1)^n$, $L = 0$, and $\varepsilon = 2$; then $|a_n - 0| = 1 < 2$ for all $n \in \mathbb{Z}_+$, yet $a_n = (-1)^n$ diverges.</li>
      <li><strong>(C) DOES imply convergence:</strong> Given any $\varepsilon > 0$, since $a_{2k} \to L$ and $a_{2k-1} \to L$, there exist $K_1, K_2 \in \mathbb{Z}_+$ such that $|a_{2k} - L| < \varepsilon$ for all $k \ge K_1$ and $|a_{2k-1} - L| < \varepsilon$ for all $k \ge K_2$. Set $N = \max\{2K_1,\ 2K_2 - 1\}$. Then for every $n \ge N$, whether $n$ is even ($n = 2k \ge 2K_1 \implies k \ge K_1$) or odd ($n = 2k - 1 \ge 2K_2 - 1 \implies k \ge K_2$), we have $|a_n - L| < \varepsilon$. Hence $a_n \to L$. $\square$</li>
    </ul>
    <p><em><strong>Method Takeaway:</strong> To prove $\frac{n^k}{a^n} \to 0$ ($a = 1 + d > 1$) from first principles, keep the $(k+1)$-th binomial term $(1 + d)^n > \binom{n}{k+1} d^{k+1}$ so the denominator degree exceeds $n^k$ by $1$.</em></p>`,
    solutionZh: String.raw`<p><strong>破题关键：</strong> 对 $n^2/2^n$ 与 $\sqrt[n]{2}$ 分别截取二项式展开的第 $3$ 项与第 $1$ 项构造有理分式夹逼；对第 (3) 问严格区分 $\exists \varepsilon$（有界）与 $\forall \varepsilon$（收敛）。</p>
    <p><strong>1. 严格证明 $\lim_{n\to\infty} \frac{n^2}{2^n} = 0$（2021–22 真题 Q1(c)）：</strong> <em>（📋 2021–22 官方 Feedback 警示：许多考生直接写“因为 $2^n$ 比 $n^2$ 增长更快，所以极限为 $0$”——考官指出这正是本题要求你证明的结论，直接当已知用不给证明分！）</em></p>
    <p><strong>证法一（二项式展开 + 夹逼定理）：</strong> 当 $n \ge 3$ 时，由二项式定理将 $2^n = (1 + 1)^n$ 展开并只保留第三项 $\binom{n}{3}$：</p>
    $$2^n = (1 + 1)^n = \sum_{k=0}^n \binom{n}{k} > \binom{n}{3} = \frac{n(n - 1)(n - 2)}{6} > 0.$$
    <p>于是对一切 $n \ge 3$ 有双侧夹逼不等式：</p>
    $$0 < \frac{n^2}{2^n} < \frac{6n^2}{n(n - 1)(n - 2)} = \frac{6/n}{(1 - 1/n)(1 - 2/n)}.$$
    <p>由极限四则运算法则，右侧上界趋于 $\frac{0}{1 \times 1} = 0$，故由夹逼定理得 $\lim_{n\to\infty} \frac{n^2}{2^n} = 0$。<em>（证法二 —— 比值压缩夹逼法：亦可令 $b_n = \frac{n^2}{2^n}$，验证 $n \ge 3$ 时 $\frac{b_{n+1}}{b_n} = \frac{1}{2}(1 + \frac{1}{n})^2 \le \frac{8}{9} < 1$，归纳得 $0 < b_n \le \left(\frac{8}{9}\right)^{n-3} b_3 \to 0$（例 2.25），直接由夹逼定理 2.18 得 $b_n \to 0$，无需动用旧卷拓展的单调收敛定理！）</em> $\square$</p>
    <p><strong>2. 严格证明 $\lim_{n\to\infty} \sqrt[n]{2} = 1$（2018–19 真题 Q3(c)）：</strong> 对任意 $n \ge 1$，因 $2 > 1$，有 $\sqrt[n]{2} > 1$。令 $\sqrt[n]{2} = 1 + h_n\ (h_n > 0)$，两边取 $n$ 次幂并用二项式展开（或伯努利不等式）：</p>
    $$2 = (1 + h_n)^n \ge 1 + nh_n \implies 0 < h_n \le \frac{1}{n}.$$
    <p>即 $1 < \sqrt[n]{2} \le 1 + \frac{1}{n}$。因两侧极限均为 $1$，由夹逼定理得 $\lim_{n\to\infty} \sqrt[n]{2} = 1$。 $\square$</p>
    <p><strong>3. 数列收敛充要条件真题辨析（2021–22 真题 Q4(a)）：</strong></p>
    <ul>
      <li><strong>(A) 不能推出收敛：</strong> 任何递增数列 $(a_n)_{n\in\mathbb{Z}_+}$ 天然以首项 $a_1$ 为下界；要满足有界必要条件（定理 2.11）——或满足旧卷拓展的单调收敛定理（2026–27 现行讲义第 2 章已略去）——必须有<strong>上界</strong>！反例：$a_n = n\ (n \in \mathbb{Z}_+)$ 递增且有下界 $1$，但因无上界故必发散（定理 2.11）。</li>
      <li><strong>(B) 不能推出收敛（考场高频量词陷阱！）：</strong> 注意这里的量词是“<strong>存在</strong> $\varepsilon > 0$”（$\exists \varepsilon > 0$），而非“对任意 $\varepsilon > 0$”（$\forall \varepsilon > 0$）！该条件仅仅等价于 $\{a_n\}$ <strong>有界</strong>。反例：取 $a_n = (-1)^n$，$L = 0, \varepsilon = 2$，对一切 $n$ 均有 $|a_n - 0| = 1 < 2$，但 $(-1)^n$ 发散。</li>
      <li><strong>(C) 必能推出收敛：</strong> 任给 $\varepsilon > 0$，由 $a_{2k} \to L$ 与 $a_{2k-1} \to L$ 知存在 $K_1, K_2 \in \mathbb{Z}_+$，使 $k \ge K_1$ 时 $|a_{2k} - L| < \varepsilon$，$k \ge K_2$ 时 $|a_{2k-1} - L| < \varepsilon$。取 $N = \max\{2K_1,\ 2K_2 - 1\}$，则当 $n \ge N$ 时无论 $n$ 为偶或为奇均有 $|a_n - L| < \varepsilon$，故 $a_n \to L$。 $\square$</li>
    </ul>
    <p><em><strong>方法总结：</strong> 初等证明 $\frac{n^k}{a^n} \to 0\ (a = 1 + d > 1)$ 的通用方法是保留二项式展开的第 $k+1$ 项 $(1+d)^n > \binom{n}{k+1}d^{k+1}$，使分母多项式次数比分子高 $1$ 次。</em></p>`
  }
];

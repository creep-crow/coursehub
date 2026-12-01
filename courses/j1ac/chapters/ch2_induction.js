/* Course: j1ac | ch2_induction.js — registered via CourseHub.data("j1ac") */
CourseHub.data("j1ac").ch2 = {
  id: "ch2",
  number: "Chapter 2",
  titleEn: "Mathematical Induction",
  titleZh: "第二章：数学归纳法",
  subtitleEn: "Principle of Mathematical Induction (PMI), proof by contradiction, generalized induction starting at m, inequality & divisibility induction, and classic induction fallacies.",
  subtitleZh: "数学归纳法原理（PMI）、反证法与良序性证明、从整数 m 起步的广义归纳法、不等式放缩与整除归纳证明、以及经典归纳谬误剖析。",
  examWeight: "高频核心证明工具（常结合模同余、整除、斐波那契数列、二项式恒等式及复数棣莫弗定理考察）",
  keyTakeaways: [
    {
      en: "Every induction proof requires THREE explicit components: (1) Define statement $P(n)$, (2) Base Step $P(1)$ (or $P(m)$), and (3) Induction Step: Assume $P(k)$ holds for some fixed $k \\ge m$, and deduce $P(k+1)$.",
      zh: "考场数学归纳法满分格式三要素：① 明确定义命题 $P(n)$；② 验证基例 Base Step $P(1)$（或 $P(m)$）；③ 归纳步 Induction Step：假设对某个 $k \\ge m$ 命题 $P(k)$ 成立，由此推出 $P(k+1)$ 成立。"
    },
    {
      en: "Theorem 2.2 is proved using Proof by Contradiction and the Well-Ordering Principle of $\\mathbb{N}$ (taking the smallest counterexample $\\bar{n} \\in \\mathbb{N}$).",
      zh: "定理 2.2（归纳法原理）本身是通过“反证法（Proof by Contradiction）”结合自然数集的良序性（取最小反例 $\\bar{n} \\in \\mathbb{N}$）证明的。"
    },
    {
      en: "For inequality induction $LHS(k+1) \\ge RHS(k+1)$, substitute the induction hypothesis first to get an intermediate expression $M$, then prove $M \\ge RHS(k+1)$.",
      zh: "不等式归纳证明的核心技巧是“搭桥放缩”：先对 $P(k+1)$ 的左式代入归纳假设得到中间式 $M$，再证明 $M \\ge P(k+1)$ 的右式。"
    },
    {
      en: "Both the Base Step AND the Induction Step for ALL $k \\ge m$ must hold! Failing the base step (or only checking a few cases like Fermat primes $F_0,\\dots,F_4$) or failing the overlap at $k=1 \\to 2$ (same hairstyle fallacy) invalidates the proof.",
      zh: "基例与归纳步缺一不可！只验证有限个特例（如费马数 $F_0\\sim F_4$ 都是素数）绝不构成归纳步；而“所有人发型相同”悖论则死在从 $k=1$ 到 $k+1=2$ 时两个子集没有公共交集！"
    }
  ],
  sections: [
    {
      id: "2.1",
      titleEn: "2.1 Principle of Mathematical Induction & Proof by Contradiction",
      titleZh: "2.1 数学归纳法原理（Theorem 2.2）与反证法证明",
      intuition: {
        en: String.raw`<p><strong>The Infinite Domino Chain Analogy:</strong> How do you knock down an infinite row of dominoes numbered $1, 2, 3, \dots$? You don't need to push each one by hand! You only need two things:</p>
        <ol>
          <li><strong>Base Step ($P(1)$ is true):</strong> You push the 1st domino over.</li>
          <li><strong>Induction Step ($\forall k \in \mathbb{N}, P(k) \implies P(k+1)$):</strong> The spacing between dominoes is set so that <em>whenever</em> domino $k$ falls, it automatically knocks down domino $k+1$.</li>
        </ol>
        <p><strong>Why does Theorem 2.2 work mathematically?</strong> The lecture notes prove it by <strong>contradiction</strong>: if some dominoes failed to fall, there must be a <em>first</em> standing domino $\bar{n}$. Since domino $1$ fell, $\bar{n} > 1$, so domino $\bar{n}-1$ exists and <em>did</em> fall! By rule (ii), domino $\bar{n}-1$ falling must knock down domino $\bar{n}$—contradiction!</p>`,
        zh: String.raw`<p><strong>无穷多米诺骨牌模型：</strong> 怎样向别人保证无穷多块编号为 $1, 2, 3, \dots$ 的骨牌一定会全部倒下？你不需要亲手去推无穷次，只需做好两件事：</p>
        <ol>
          <li><strong>奠基步（Base Step, $P(1)$ 为真）：</strong> 亲手推倒第 1 块骨牌。</li>
          <li><strong>归纳步（Induction Step, $\forall k \in \mathbb{N}, P(k) \implies P(k+1)$）：</strong> 证明骨牌间距合格——<strong>只要</strong>第 $k$ 块倒下，它就必然撞倒第 $k+1$ 块。</li>
        </ol>
        <p><strong>为什么归纳法在逻辑上天衣无缝？</strong> 讲义用<strong>反证法（Proof by Contradiction）</strong>给出了漂亮证明：假设有些骨牌没倒，那就挑出<strong>编号最小的那块没倒的骨牌 $\bar{n}$</strong>。因为第 1 块已经倒了，所以 $\bar{n} > 1$，这意味着它前一块骨牌 $\bar{n}-1$ 存在且<strong>已经倒了</strong>！但根据第 2 条规则，第 $\bar{n}-1$ 块倒下必然撞倒第 $\bar{n}$ 块，这与“第 $\bar{n}$ 块没倒”产生矛盾！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 2.2 (Principle of Mathematical Induction - PMI)",
          labelZh: "定理 2.2（数学归纳法原理）",
          contentEn: String.raw`<p>For each $n \in \mathbb{N}$, let $P(n)$ be a statement. Suppose that both of the following conditions are satisfied:</p>
          <ol>
            <li><strong>(Base step):</strong> $P(1)$ is true; and</li>
            <li><strong>(Induction step):</strong> for each $k \in \mathbb{N}$, we have $P(k) \text{ is true} \implies P(k+1) \text{ is true}$.</li>
          </ol>
          <p>Then $P(n)$ is true for all $n \in \mathbb{N}$. Here, $P(n)$ (or $P(k)$) is called the <strong>induction hypothesis</strong>.</p>`,
          contentZh: String.raw`<p>对每个自然数 $n \in \mathbb{N}$，设 $P(n)$ 为一个数学命题。若以下两个条件同时满足：</p>
          <ol>
            <li><strong>（奠基步 / Base step）：</strong> $P(1)$ 为真；且</li>
            <li><strong>（归纳步 / Induction step）：</strong> 对每个 $k \in \mathbb{N}$，若 $P(k)$ 为真，则可推出 $P(k+1)$ 为真（即 $P(k) \implies P(k+1)$）。</li>
          </ol>
          <p>则对所有 $n \in \mathbb{N}$，$P(n)$ 恒为真。其中所假设的 $P(k)$ 称为<strong>归纳假设（Induction Hypothesis）</strong>。</p>`,
          noteEn: String.raw`<strong>Exam Writing Warning:</strong> Never write "Suppose $P(k)$ is true for <em>all</em> $k$". You must write: "Suppose that $P(k)$ is true for <em>some</em> $k \in \mathbb{N}$" (fix one arbitrary $k$, then prove $P(k+1)$).`,
          noteZh: String.raw`<strong>⚠️ 考场表述扣分雷区：</strong> 在写归纳假设时，千万不要写成“Suppose $P(k)$ is true for all $k\in\mathbb{N}$”（那是你要证的结论！），标准写法是：<strong>“Suppose that $P(k)$ is true for some $k \in \mathbb{N}$”</strong>（假设对某个 $k$ 成立，再去证 $k+1$）。`,
          proofEn: String.raw`<p><strong>Proof of Theorem 2.2 (by Contradiction):</strong> Suppose for a contradiction that for some $n \in \mathbb{N}$, the statement $P(n)$ is false. By taking the smallest such $\bar{n} \in \mathbb{N}$, we know that $P(\bar{n})$ is false, while $P(k)$ is true for all $k \in \mathbb{N}$ with $1 \le k \le \bar{n}-1$. Since condition (i) holds ($P(1)$ is true), we must have $\bar{n} > 1$, so $\bar{n}-1 \in \mathbb{N}$. Since $P(\bar{n}-1)$ is true, condition (ii) implies $P(\bar{n})$ is true, contradicting that $P(\bar{n})$ is false! Hence $P(n)$ is true for all $n \in \mathbb{N}$. $\square$</p>`,
          proofZh: String.raw`<p><strong>定理 2.2 的反证法证明：</strong> 反设存在某个 $n \in \mathbb{N}$ 使得 $P(n)$ 为假。取其中最小的正整数 $\bar{n} \in \mathbb{N}$，则 $P(\bar{n})$ 为假，但对所有满足 $1 \le k \le \bar{n}-1$ 的自然数 $k$，$P(k)$ 均为真。因为条件 (i) 满足（$P(1)$ 为真），必有 $\bar{n} > 1$，从而 $\bar{n}-1 \in \mathbb{N}$。由于 $P(\bar{n}-1)$ 为真，由条件 (ii) 立即推出 $P(\bar{n})$ 为真，这与 $P(\bar{n})$ 为假矛盾！因此反设不成立，$P(n)$ 对所有 $n \in \mathbb{N}$ 均为真。 $\square$</p>`
        },
        {
          type: "example",
          labelEn: "Example 2.3 (Standard Exam Template for Summation Induction)",
          labelZh: "讲义例 2.3（求和恒等式归纳证明的考场满分模板）",
          contentEn: String.raw`<p><strong>Prove that $\forall n \in \mathbb{N}, \sum_{i=1}^n i = \frac{1}{2}n(n+1)$.</strong></p>
          <ul>
            <li><strong>Step 0 (Define $P(n)$):</strong> Let $P(n)$ be the statement $\sum_{i=1}^n i = \frac{1}{2}n(n+1)$ for $n \in \mathbb{N}$.</li>
            <li><strong>Step 1 (Base Step $n=1$):</strong> When $n=1$, $\text{LHS} = \sum_{i=1}^1 i = 1$ and $\text{RHS} = \frac{1}{2}(1)(1+1) = 1$. Since $\text{LHS} = \text{RHS}$, $P(1)$ is true.</li>
            <li><strong>Step 2 (Induction Step):</strong> Suppose $P(k)$ is true for some $k \in \mathbb{N}$, i.e., $\sum_{i=1}^k i = \frac{1}{2}k(k+1)$. For $n = k+1$, the LHS of $P(k+1)$ is:
            $$\sum_{i=1}^{k+1} i = \left(\sum_{i=1}^k i\right) + (k+1) \underset{\text{by IH}}{=} \frac{1}{2}k(k+1) + (k+1) = (k+1)\left(\frac{1}{2}k + 1\right) = \frac{1}{2}(k+1)(k+2),$$
            which is the RHS of $P(k+1)$. Thus $P(k) \implies P(k+1)$.</li>
            <li><strong>Step 3 (Conclusion):</strong> By the Principle of Mathematical Induction (Theorem 2.2), $P(n)$ is true for all $n \in \mathbb{N}$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>证明：对所有 $n \in \mathbb{N}$，$\sum_{i=1}^n i = \frac{1}{2}n(n+1)$。</strong></p>
          <ul>
            <li><strong>第 0 步（设命题）：</strong> 设 $P(n)$ 为命题“$\sum_{i=1}^n i = \frac{1}{2}n(n+1)$”，$n \in \mathbb{N}$。</li>
            <li><strong>第 1 步（奠基步 $n=1$）：</strong> 当 $n=1$ 时，$\text{LHS} = 1$，$\text{RHS} = \frac{1}{2}(1)(2) = 1$。左右相等，故 $P(1)$ 为真。</li>
            <li><strong>第 2 步（归纳步）：</strong> 假设对某个 $k \in \mathbb{N}$，$P(k)$ 为真，即 $\sum_{i=1}^k i = \frac{1}{2}k(k+1)$。当 $n = k+1$ 时，拆出最后一项并代入归纳假设（IH）：
            $$\sum_{i=1}^{k+1} i = \left(\sum_{i=1}^k i\right) + (k+1) = \frac{1}{2}k(k+1) + (k+1) = (k+1)\left(\frac{1}{2}k + 1\right) = \frac{1}{2}(k+1)(k+2),$$
            这恰为 $P(k+1)$ 的右式！故 $P(k) \implies P(k+1)$ 成立。</li>
            <li><strong>第 3 步（总结）：</strong> 由数学归纳法原理（定理 2.2），$P(n)$ 对所有 $n \in \mathbb{N}$ 均成立。</li>
          </ul>`,
          noteEn: String.raw`<strong>Examiner Feedback Checklist:</strong> (1) Never start the induction step by writing the target $\text{LHS}(k+1) = \text{RHS}(k+1)$ as if it were already true—transform $\text{LHS}(k+1)$ step-by-step into $\text{RHS}(k+1)$! (2) When $P(n)$ asserts existence of integers (e.g. $\exists a,b \in \mathbb{Z}$ in <strong>2017–18 Q6(d)</strong>), explicitly state the new integer witnesses $(a_{k+1}, b_{k+1})$ in terms of $(a_k, b_k)$.`,
          noteZh: String.raw`<strong>⚠️ 考官反馈归纳书写自检：</strong> ① 归纳步切忌一上来就写出待证等式 $\text{LHS}(k+1) = \text{RHS}(k+1)$ 再往下化简（属于假定结论成立），必须从左式单侧出发推至右式；② 当 $P(n)$ 是存在性命题（如 <strong>2017–18 真题 Q6(d)</strong> 证存在整数 $a,b$）时，必须用 $a_k, b_k$ 明确写出下一组整数系数 $(a_{k+1}, b_{k+1})$ 的表达式并指出其属于 $\mathbb{Z}$。`
        }
      ]
    },
    {
      id: "2.2",
      titleEn: "2.2 Generalized Induction (Starting at m) & Inequality Induction",
      titleZh: "2.2 从整数 m 起步的广义归纳法（Theorem 2.4）与不等式归纳",
      intuition: {
        en: String.raw`<p>What if a statement only starts being true at $n = 0$ (like $n \in \mathbb{N}_0$), or at $n = 3$ (like $3^n \ge 10 + 2^n$), or at $n = 25$ (like $n! > 10^n$)? <strong>Theorem 2.4</strong> says you can start your domino chain at ANY fixed integer $m \in \mathbb{Z}$! Just verify the base step $P(m)$ and prove $P(k) \implies P(k+1)$ for all $k \ge m$.</p>
        <p><strong>How to prove Inequalities by Induction without getting stuck:</strong> When proving $A(k+1) \ge B(k+1)$ from $A(k) \ge B(k)$, NEVER start by writing $A(k+1) \ge B(k+1)$! Instead:</p>
        <ol>
          <li>Start with $A(k+1)$ and express it in terms of $A(k)$ (e.g., $3^{k+1} = 3 \cdot 3^k$).</li>
          <li>Apply the induction hypothesis $A(k) \ge B(k)$ to get an intermediate bound $M(k)$ (e.g., $\ge 3(10 + 2^k) = 30 + 3 \cdot 2^k$).</li>
          <li>Compare $M(k)$ with your target $B(k+1)$ (e.g., $30 + 3 \cdot 2^k = 10 + 20 + (2+1)2^k \ge 10 + 2 \cdot 2^k = 10 + 2^{k+1}$).</li>
        </ol>`,
        zh: String.raw`<p>很多命题并不是从 $n=1$ 开始成立的：有的从 $n=0$ 开始（如二项式求和），有的从 $n=3$ 开始（如 $3^n \ge 10+2^n$），有的甚至从 $n=25$ 才开始成立（如 $n! > 10^n$）。<strong>定理 2.4</strong> 告诉我们：只要在第 $m$ 块骨牌处推倒第一下（验证 $P(m)$ 为真），并证明对所有 $k \ge m$ 都有 $P(k) \implies P(k+1)$，那么对所有 $n \ge m$ 命题都成立！</p>
        <p><strong>💡 不等式归纳证明的“三步放缩法”：</strong> 证 $A(k+1) \ge B(k+1)$ 时，<strong>先把目标 $B(k+1)$ 写在草稿纸最底下</strong>：</p>
        <ol>
          <li>将左式 $A(k+1)$ 拆出 $A(k)$（如 $3^{k+1} = 3 \times 3^k$）；</li>
          <li>立刻代入归纳假设 $A(k) \ge B(k)$ 得到过渡式（如 $\ge 3(10 + 2^k) = 30 + 3 \times 2^k$）；</li>
          <li>将过渡式朝目标 $B(k+1) = 10 + 2^{k+1}$ 放缩：因为 $30 > 10$ 且 $3 \times 2^k > 2 \times 2^k = 2^{k+1}$，自然水到渠成！</li>
        </ol>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 2.4 (Generalized Principle of Mathematical Induction) & Example 2.5",
          labelZh: "定理 2.4（广义数学归纳法原理）与例 2.5（指数不等式证明）",
          contentEn: String.raw`<p><strong>Theorem 2.4:</strong> For a fixed integer $m \in \mathbb{Z}$, let $P(n)$ be a statement for each $n \in \mathbb{Z}$ with $n \ge m$. Suppose that:</p>
          <ol>
            <li><strong>(Base step):</strong> $P(m)$ is true; and</li>
            <li><strong>(Induction step):</strong> for each $k \in \mathbb{Z}$ with $k \ge m$, $P(k) \text{ is true} \implies P(k+1) \text{ is true}$.</li>
          </ol>
          <p>Then $P(n)$ is true for all $n \in \mathbb{Z}$ with $n \ge m$. (Proved by applying Theorem 2.2 to $Q(n) := P(n+m-1)$ for $n \in \mathbb{N}$.)<br/>
          <strong>Example 2.5 ($3^n \ge 10 + 2^n$ for all $n \ge 3$):</strong></p>
          <ul>
            <li><strong>Base Step ($m=3$):</strong> $\text{LHS} = 3^3 = 27$ and $\text{RHS} = 10 + 2^3 = 18$. Since $27 \ge 18$, $P(3)$ is true.</li>
            <li><strong>Induction Step:</strong> Assume $3^k \ge 10 + 2^k$ for some $k \ge 3$. Then:
            $$3^{k+1} = 3 \times 3^k \ge 3 \times (10 + 2^k) = 30 + 3 \times 2^k \ge 10 + 2 \times 2^k = 10 + 2^{k+1},$$
            which is $P(k+1)$. By Theorem 2.4, $3^n \ge 10 + 2^n$ holds for all $n \ge 3$.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定理 2.4：</strong> 给定固定整数 $m \in \mathbb{Z}$，设 $P(n)$ 是关于整数 $n \ge m$ 的命题。若：(i) $P(m)$ 为真；且 (ii) 对任意整数 $k \ge m$，有 $P(k) \implies P(k+1)$。则对所有满足 $n \ge m$ 的整数 $n$，$P(n)$ 恒为真。（证明只需令 $Q(n) = P(n+m-1),\; n\in\mathbb{N}$ 并套用定理 2.2。）</p>
          <p><strong>讲义例 2.5（证明对所有 $n \ge 3$，有 $3^n \ge 10 + 2^n$）：</strong></p>
          <ul>
            <li><strong>奠基步（$m=3$）：</strong> 当 $n=3$ 时，$\text{LHS} = 3^3 = 27$，$\text{RHS} = 10 + 2^3 = 18$。因 $27 \ge 18$，故 $P(3)$ 为真。（注：$n=1,2$ 时 $3<12, 9<14$ 均不成立，因此必须从 $m=3$ 起步！）</li>
            <li><strong>归纳步：</strong> 假设对某个 $k \ge 3$ 有 $3^k \ge 10 + 2^k$。则当 $n = k+1$ 时：
            $$3^{k+1} = 3 \times 3^k \ge 3 \times (10 + 2^k) = 30 + 3 \times 2^k \ge 10 + 2 \times 2^k = 10 + 2^{k+1},$$
            即 $P(k+1)$ 成立。由定理 2.4 知对所有 $n \ge 3$ 不等式成立。</li>
          </ul>`,
          noteEn: String.raw`<strong>Examiner Traps (Minimality &amp; Multiplier Sign):</strong> (1) If asked for the <em>smallest</em> threshold $m$, proving $P(n)$ for $n \ge m$ is not enough—you must also check that earlier values fail to prove minimality (cf. <strong>2019–20 Q12 Feedback</strong> on proving minimality). (2) When multiplying an inequality by a factor $c(x)$ in the induction step, explicitly verify $c(x) \ge 0$ ($>0$ for strict inequality).`,
          noteZh: String.raw`<strong>⚠️ 考官反馈两大细节陷阱：</strong> ① 若题目要求找<strong>最小</strong>起始整数 $m$，仅用归纳法证出 $n \ge m$ 成立还不够，必须同时检验更小的整数不成立以证明“最小性”（参见 <strong>2019–20 考官反馈 Q12</strong> 关于最小性漏证的扣分说明）；② 不等式归纳步两边同乘因子 $c(x)$ 时，必须明确说明 $c(x) \ge 0$（严格不等号需 $>0$）。`
        }
      ]
    },
    {
      id: "2.3",
      titleEn: "2.3 Induction Fallacies & Strong Induction",
      titleZh: "2.3 归纳法经典谬误剖析（Examples 2.7 & 2.8）与强归纳法",
      intuition: {
        en: String.raw`<p><strong>Why do fake induction proofs look convincing?</strong> Usually because the author either:</p>
        <ol>
          <li>Checked $n=0,1,2,3,4$ and jumped straight to "Hence $P(k) \implies P(k+1)$" without proving the implication (<strong>Example 2.7: Fermat numbers $F_n = 2^{2^n}+1$</strong>—in fact $F_5 = 4,294,967,297 = 641 \times 6,700,417$ is composite!).</li>
          <li>Wrote an induction step $P(k) \implies P(k+1)$ that works for $k \ge 2$, but <strong>fails at $k = 1$</strong> (<strong>Example 2.8: "Everyone in the room has the same hairstyle"</strong>—when a group of $k+1 = 2$ people $\{A, B\}$ is split into $\{A\}$ and $\{B\}$, there is no overlapping middle person to force $A$ and $B$ to share a hairstyle!).</li>
        </ol>`,
        zh: String.raw`<p><strong>为什么讲义 2.7 和 2.8 的“伪证明”看起来像真的一样？</strong> 因为它们分别犯了归纳法的两大死罪：</p>
        <ol>
          <li><strong>以偏概全、缺失归纳步推理（例 2.7 费马数 $F_n = 2^{2^n}+1$）：</strong> 只检验了 $F_0=3, F_1=5, F_2=17, F_3=257, F_4=65537$ 是素数，就直接宣称“因此若 $F_k$ 是素数则 $F_{k+1}$ 是素数”，完全没有证明为什么 $F_k$ 为素数能推出 $F_{k+1}$ 为素数！事实上欧拉算出 $F_5 = 4294967297 = 641 \times 6700417$ 是合数！</li>
          <li><strong>归纳传递链在 $k=1 \to k+1=2$ 处断裂（例 2.8 “房间里所有人发型相同”）：</strong> 把 $k+1$ 个人去掉第 1 人剩下的 $k$ 人集合 $S_1$，与去掉最后 1 人剩下的 $k$ 人集合 $S_2$，只有当 <strong>$k \ge 2$</strong> 时中间才有公共重叠的人做“桥梁”！当 $k=1$（即 $k+1=2$ 个人 $\{A,B\}$）时，$S_1=\{A\}$ 与 $S_2=\{B\}$ 交集为空 $S_1 \cap S_2 = \emptyset$，根本无法传递发型！</li>
        </ol>`
      },
      concepts: [
        {
          type: "remark",
          labelEn: "Strong Induction (Used in Chapter 5 Fundamental Theorem of Arithmetic)",
          labelZh: "强数学归纳法（Strong Induction，第五章算术基本定理的核心工具）",
          contentEn: String.raw`<p><strong>Strong Induction (Second Principle of Induction):</strong> Let $P(n)$ be a statement for $n \ge m$. If (i) $P(m)$ is true, and (ii) for every $k \ge m$, assuming $P(m), P(m+1), \dots, P(k)$ are <em>all</em> true implies $P(k+1)$ is true, then $P(n)$ holds for all $n \ge m$.</p>
          <p><em>When do you need Strong Induction instead of ordinary Induction?</em> Whenever step $k+1$ reduces not to $k$, but to a smaller number like $k-1$ (as in Fibonacci $F_{n+2} = F_{n+1} + F_n$) or $m/p$ (as in factoring a composite integer $m = d \cdot m'$ into primes in Proposition 5.23)!</p>`,
          contentZh: String.raw`<p><strong>强归纳法（第二数学归纳法）：</strong> 若 (i) $P(m)$ 为真，且 (ii) 对任意 $k \ge m$，假设<strong>从 $m$ 到 $k$ 的所有命题 $P(m), P(m+1), \dots, P(k)$ 全都为真</strong>能推出 $P(k+1)$ 为真，则 $P(n)$ 对所有 $n \ge m$ 恒成立。</p>
          <p><strong>何时使用强归纳法？</strong> 当证明第 $k+1$ 步不能仅靠前一项 $P(k)$，而是需要用到更前面的项（如斐波那契数列递推 $F_{n+2}=F_{n+1}+F_n$ 需要用到前两项，或第 5 章命题 5.23 将合数 $m = d \cdot m'$ 拆成两个更小的因数乘积）时，必须使用强归纳法！</p>`,
          noteEn: String.raw`<strong>Two Crucial Exam Warnings:</strong> (1) If the step for $k+1$ invokes both $P(k)$ and $P(k-1)$, you <em>must</em> verify <strong>two base cases</strong> $P(m)$ and $P(m+1)$ and run the induction step for $k \ge m+1$. (2) <strong>Don't Force Induction Blindly:</strong> In <strong>2017–18 Q6(c)</strong>, <strong>2020–21 Q1(c)</strong>, <strong>2021–22 Q2(c)</strong>, and <strong>2022–23 Q2(c)</strong>, examiners repeatedly noted that students wasted time and lost marks forcing messy inductions when a 2-line direct algebraic or Binomial Theorem proof worked cleanly! Only force induction when it genuinely simplifies the problem or the question explicitly says <em>"by induction"</em>.`,
          noteZh: String.raw`<strong>🔥 考官反馈两大实战忠告：</strong> ① 若归纳步同时调用了 $P(k)$ 与 $P(k-1)$（如二阶线性递推），<strong>必须同时验证两个基例</strong> $P(m)$ 和 $P(m+1)$，并限定 $k \ge m+1$！② <strong>切忌盲目硬套归纳法：</strong> 在 <strong>2017–18 Q6(c)</strong>、<strong>2020–21 Q1(c)</strong>、<strong>2021–22 Q2(c)</strong> 与 <strong>2022–23 Q2(c)</strong> 的评卷反馈中，考官四次点名提醒：除非题目明确要求“by induction”，否则先看能否用直接代数展开或二项式定理两行秒杀——硬套复杂的归纳法反而极易算错丢分！`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "lec-2-1",
      sourceEn: "Lecture Notes Example 2.6 (Factorial vs Exponential Inequality)",
      sourceZh: "讲义例题 2.6 完整解答：寻找并证明 n! > 10^n 的起始整数 m",
      questionEn: String.raw`<p><strong>Example 2.6 (p. 14):</strong> $n!$ is defined as $n! = \prod_{i=1}^n i = n \times (n-1) \times \dots \times 2 \times 1$. Using Theorem 2.4, find $m \in \mathbb{Z}$ such that $n! > 10^n$ for all $n \in \mathbb{Z}$ with $n \ge m$, and prove the inequality by mathematical induction.</p>`,
      questionZh: String.raw`<p><strong>讲义例 2.6（第 14 页留白题）：</strong> 阶乘定义为 $n! = \prod_{i=1}^n i = n \times (n-1) \times \dots \times 2 \times 1$。利用定理 2.4，找出整数 $m \in \mathbb{Z}$ 使得对所有满足 $n \ge m$ 的整数 $n$ 都有 $n! > 10^n$，并用数学归纳法严格证明。</p>`,
      solutionEn: String.raw`<p><strong>Step 1 (Finding the threshold $m$):</strong> Notice that once $k \ge 10$, passing from $k$ to $k+1$ multiplies the LHS by $(k+1) > 10$, while the RHS $10^k$ is only multiplied by $10$! Thus, as soon as $n! > 10^n$ holds for some $m \ge 10$, the induction step will automatically succeed for all $k \ge m$.</p>
      <ul>
        <li>Exact smallest integer threshold: Since $\log_{10}(24!) \approx 23.79 < 24$ and $\log_{10}(25!) \approx 25.19 > 25$, the smallest such integer is <strong>$m = 25$</strong> ($25! \approx 1.551 \times 10^{25} > 10^{25}$).</li>
        <li><em>No-Calculator Elementary Bound:</em> A convenient alternative is $m=30$: since $30\cdot9!=10,886,400>10^7$, $10\cdots19\ge10^{10}$, and $20\cdots29\ge20^{10}=1024\cdot10^{10}>10^{13}$, we have $30!>10^7\cdot10^{10}\cdot10^{13}=10^{30}$. The same induction step works from $m=30$. The exact smallest threshold is $m=25$, used below.</li>
      </ul>
      <p><strong>Step 2 (Induction Proof with $m = 25$):</strong> Let $P(n)$ be the statement $n! > 10^n$ for $n \ge 25$.</p>
      <ul>
        <li><strong>Base Step ($n = 25$):</strong> $25! = 15,511,210,043,330,985,984,000,000 > 10^{25}$, so $P(25)$ is true.</li>
        <li><strong>Induction Step:</strong> Suppose $P(k)$ is true for some integer $k \ge 25$, i.e., $k! > 10^k$. Then for $n = k+1$, since $k \ge 25 \implies k + 1 > 10$:
        $$(k+1)! = (k+1) \cdot k! > (k+1) \cdot 10^k > 10 \cdot 10^k = 10^{k+1}.$$
        Thus $P(k) \implies P(k+1)$. By Theorem 2.4, $n! > 10^n$ holds for all $n \ge 25$. $\square$</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>第一步（分析增长速度并确定起始值 $m$）：</strong> 观察从 $k$ 到 $k+1$ 的变化：左式 $(k+1)! = (k+1) \cdot k!$ 乘了 $(k+1)$ 倍，而右式 $10^{k+1} = 10 \cdot 10^k$ 只乘了 $10$ 倍！因此只要 $k \ge 10$，归纳步 $(k+1) > 10$ 就天然成立，难点仅在于找到第一个让 $m! > 10^m$ 成立的基例 $m$。</p>
      <ul>
        <li><strong>精确最小基例：</strong> 当 $n=24$ 时，$24! \approx 6.204 \times 10^{23} < 10^{24}$；当 $n=25$ 时，$25! \approx 1.551 \times 10^{25} > 10^{25}$。因此最小的起始整数为 <strong>$m = 25$</strong>。</li>
        <li><strong>考场无计算器手算估计技巧：</strong>若只需找某个 $m$，可取 $m=30$：$30\cdot9!=10,886,400>10^7$，$10\cdots19\ge10^{10}$，$20\cdots29\ge20^{10}=1024\cdot10^{10}>10^{13}$，故 $30!>10^7\cdot10^{10}\cdot10^{13}=10^{30}$。下述归纳步同样适用于 $m=30$；若求精确最小值，则取下文的 $m=25$。</li>
      </ul>
      <p><strong>第二步（用定理 2.4 严谨书写归纳证明，以 $m = 25$ 为例）：</strong></p>
      <ul>
        <li><strong>奠基步（Base Step, $n = 25$）：</strong> 当 $n = 25$ 时，$25! \approx 1.551 \times 10^{25} > 10^{25}$，故 $P(25)$ 为真。</li>
        <li><strong>归纳步（Induction Step）：</strong> 假设对某个整数 $k \ge 25$ 有 $k! > 10^k$。当 $n = k+1$ 时，由于 $k \ge 25 > 9$，必有 $k + 1 > 10$，于是：
        $$(k+1)! = (k+1) \cdot k! \underset{\text{归纳假设}}{>} (k+1) \cdot 10^k > 10 \cdot 10^k = 10^{k+1},$$
        即 $P(k+1)$ 为真。由定理 2.4 知，对所有整数 $n \ge 25$，均有 $n! > 10^n$。 $\square$</li>
      </ul>`,
      keyPointEn: String.raw`Notice the difference between "find the smallest m" vs "find some m": if an exam question says "find m such that P(n) holds for all n >= m", picking a convenient m that is easy to verify without a calculator is a brilliant exam strategy!`,
      keyPointZh: String.raw`审题秘籍：若考题写“find the smallest $m$”，通常是很小的数（如 $n! > 2^n \implies m=4$，$2^n > n^2 \implies m=5$）；若像讲义例 2.6 一样只写“find $m \in \mathbb{Z}$”，你可以任选一个方便手算放缩的较大整数作为 $m$！`
    },
    {
      id: "lec-2-2",
      sourceEn: "Lecture Notes Examples 2.7 & 2.8 (Find the Mistakes in the Induction Proofs)",
      sourceZh: "讲义例题 2.7 与 2.8 完整解答：找出两个伪归纳证明中的致命逻辑错误",
      questionEn: String.raw`<p>Identify and explain the exact mathematical mistakes in the two "proofs" given on page 14 of the lecture notes:</p>
      <p><strong>(a) Example 2.7:</strong> Claiming that all Fermat numbers $F_n = 2^{2^n} + 1$ ($n \in \mathbb{N}_0$) are prime by checking $F_0=3, F_1=5, F_2=17, F_3=257, F_4=65537$ and concluding "Hence, for $k \in \mathbb{N}_0$, if $F_k$ is prime, then $F_{k+1}$ is prime."</p>
      <p><strong>(b) Example 2.8:</strong> Claiming to prove by induction that "every person in the room has the same hairstyle" by removing 1 person from a group of $k+1$ people in two different ways.</p>`,
      questionZh: String.raw`<p>指出并详细解释讲义第 14 页两个“伪归纳证明”中的致命逻辑漏洞：</p>
      <p><strong>(a) 例 2.7：</strong> 验证 $F_0=3, F_1=5, F_2=17, F_3=257, F_4=65537$ 是素数后，直接得出结论“因此对任意 $k\in\mathbb{N}_0$，若 $F_k$ 是素数，则 $F_{k+1}$ 是素数，故所有 $F_n = 2^{2^n}+1$ 都是素数”。</p>
      <p><strong>(b) 例 2.8：</strong> 用数学归纳法证明“房间里的所有人都有相同的发型”：在归纳步中，从 $k+1$ 个人中分别移走不同的一人得到两个 $k$ 人小组，声称由归纳假设这两个 $k$ 人小组内发型分别相同，从而全部 $k+1$ 人发型相同。</p>`,
      solutionEn: String.raw`<p><strong>(a) Flaw in Example 2.7:</strong> Checking a finite number of base cases ($n = 0, 1, 2, 3, 4$) only establishes $P(0), P(1), P(2), P(3), P(4)$—it provides <strong>zero proof</strong> of the general induction step $\forall k \in \mathbb{N}_0, P(k) \implies P(k+1)$! In fact, the statement fails at $k = 4 \implies k+1 = 5$: $F_4 = 65537$ is prime, but Euler showed in 1732 that
      $$F_5 = 2^{2^5} + 1 = 2^{32} + 1 = 4,294,967,297 = 641 \times 6,700,417$$
      is composite!</p>
      <p><strong>(b) Flaw in Example 2.8:</strong> The induction step $P(k) \implies P(k+1)$ <strong>fails when $k = 1$ (going from $1$ person to $2$ people)</strong>! Specifically, let the group of $k+1$ people be $\{p_1, p_2, \dots, p_{k+1}\}$. Removing $p_{k+1}$ leaves $S_1 = \{p_1, \dots, p_k\}$, and removing $p_1$ leaves $S_2 = \{p_2, \dots, p_{k+1}\}$. For everyone in $S_1 \cup S_2$ to share the same hairstyle, the intersection $S_1 \cap S_2 = \{p_2, \dots, p_k\}$ must be <strong>non-empty</strong> so someone bridges the two groups. When $k = 1$ ($k+1 = 2$), $S_1 = \{p_1\}$ and $S_2 = \{p_2\}$, so $S_1 \cap S_2 = \emptyset$! Thus $P(1) \not\implies P(2)$.</p>
    <p><strong>How to repair an induction argument:</strong> First state precisely what $P(n)$ says and where $n$ starts. Then fix an arbitrary admissible $k$, assume only $P(k)$ (or the explicitly stated earlier cases in strong induction), and derive $P(k+1)$. Checking more numerical cases cannot replace this implication. In the hairstyle argument, starting the induction at $2$ does not repair it, because the proposed base case $P(2)$ is itself false.</p>`,
      solutionZh: String.raw`<p><strong>(a) 例 2.7 的致命错误（缺少归纳步证明 + 以有限代替无限）：</strong></p>
      <ul>
        <li>验证 $n = 0, 1, 2, 3, 4$ 这 5 个具体数值，仅仅是验证了 5 个特例（Base cases），<strong>根本没有证明一般性的归纳步“$\forall k \in \mathbb{N}_0, P(k) \implies P(k+1)$”</strong>！</li>
        <li>事实上，当 $k = 4$ 时，$P(4)$ 为真（$F_4 = 65537$ 是素数），但 $P(5)$ 为假：欧拉证明了 $F_5 = 2^{32} + 1 = 4,294,967,297 = 641 \times 6,700,417$ 是合数！因此 $P(4) \not\implies P(5)$。</li>
      </ul>
      <p><strong>(b) 例 2.8 的致命错误（归纳链条在 $k = 1 \implies k+1 = 2$ 时断裂）：</strong></p>
      <ul>
        <li>设 $k+1$ 个人的集合为 $\{p_1, p_2, \dots, p_{k+1}\}$。移走最后一人得到子集 $S_1 = \{p_1, \dots, p_k\}$，移走第一人得到子集 $S_2 = \{p_2, \dots, p_{k+1}\}$。</li>
        <li>之所以能由“$S_1$ 内发型相同”和“$S_2$ 内发型相同”推出“全员发型相同”，前提是<strong>中间重叠部分 $S_1 \cap S_2 = \{p_2, \dots, p_k\}$ 非空</strong>（有中间人做桥梁传递发型）！</li>
        <li>这要求 $k \ge 2$。而在最关键的第一步 <strong>$k = 1$（即 $k+1 = 2$ 个人 $\{p_1, p_2\}$）</strong> 时，$S_1 = \{p_1\}$，$S_2 = \{p_2\}$，交集 <strong>$S_1 \cap S_2 = \emptyset$</strong>！没有中间人，$p_1$ 和 $p_2$ 的发型毫无关系，故 $P(1) \not\implies P(2)$，第一块骨牌根本撞不到第二块骨牌！</li>
      </ul>
    <p><strong>怎样检查归纳证明有没有断链？</strong> 先写清 $P(n)$ 的内容与起始下标，再固定任意一个允许的 $k$，只假设 $P(k)$（强归纳则明确写出所用的较早情形），由此推出 $P(k+1)$。多算几个数值不能代替这个一般性的推导。发型题也不能靠“改从 $2$ 开始归纳”来修补，因为新的奠基命题 $P(2)$ 本身就是假的！</p>`,
      keyPointEn: String.raw`Always check whether your induction step argument implicitly assumes $k \ge 2$! If the base case is $k = 1$, your step MUST be valid when $k = 1$.`,
      keyPointZh: String.raw`防坑指南：写完归纳步后，务必回头检查你的推理过程对最小的基例 $k=1$（或 $k=m$）是否依然合法！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Modular Congruence & Divisibility Proofs (Coprime Trap!)",
      titleZh: "考法一：整除与模同余归纳证明（警惕 2025–26 Q1d 非互素拆分陷阱！）",
      freq: "★★★★★",
      descEn: String.raw`Tested in <strong>2021–22 Exam Q1(c)</strong> ($2^{20n+2} \equiv 4 \pmod{100}$) and <strong>2025–26 Exam Q1(d)</strong> ($24 \mid n(n+1)(n+2)(n+3)$)! By induction, rewrite $f(k+1) = c \cdot f(k) + d \cdot g(k)$. If using coprime factors instead on 2025–26 Q1(d), <strong>Examiner Feedback Warning:</strong> proving $3 \mid P$ and $4 \mid P$ only gives $12 \mid P$—you MUST prove $3 \mid P$ and $8 \mid P$ with $\text{hcf}(3,8)=1$!`,
      descZh: String.raw`<strong>2021–22 真题 Q1(c)</strong>（归纳证 $2^{20n+2} \equiv 4 \pmod{100}$）与 <strong>2025–26 真题 Q1(d)</strong>（证 $24 \mid n(n+1)(n+2)(n+3)$）直接考察！归纳步标准套路是配成 $f(k+1) = c \cdot f(k) + d \cdot g(k)$；若对 Q1(d) 用互素因子拆分，<strong>2025–26 考官反馈头号扣分点：</strong>只证被 $3$ 和 $4$ 整除只能推出被 $12$ 整除！必须证被互素的 <strong>$3$ 和 $8$</strong> 整除！`
    },
    {
      titleEn: "Pattern 2: Fibonacci & Recurrence Sequence Induction",
      titleZh: "考法二：斐波那契数列与递推关系归纳（直接展开 vs 归纳显式构造）",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>2017–18 Exam Q6(c),(d)</strong> ($F_{3(n+2)} = 4F_{3(n+1)} + F_{3n}$ and $\exists a,b \in \mathbb{Z}: aF_{3(n+1)} + bF_{3n} = 2$ by induction)! <strong>2017–18 Feedback:</strong> Part (c) is a direct 5-line unfolding of $F_{m+2}=F_{m+1}+F_m$ (students who forced induction got bogged down), whereas part (d) requires induction with explicit integer updates $(a_{k+1}, b_{k+1}) = (b_k, a_k - 4b_k)$.`,
      descZh: String.raw`<strong>2017–18 真题 Q6(c),(d)</strong> 经典压轴题！<strong>2017–18 考官反馈指出：</strong>第 (c) 问直接用定义展开 $F_{3n+6}$ 五行即可证毕（强行用归纳法的考生反而深陷泥潭）；第 (d) 问则必须按提示用归纳法，由 $F_{3k} = F_{3(k+2)} - 4F_{3(k+1)}$ 代入归纳假设并显式写出新整数系数 $(a_{k+1}, b_{k+1}) = (b_k, a_k - 4b_k)$。`
    },
    {
      titleEn: "Pattern 3: Binomial & Summation Identities (Induction vs Direct Theorem)",
      titleZh: "考法三：求和与二项式恒等式（帕斯卡归纳法 vs 二项式定理秒杀）",
      freq: "★★★★☆",
      descEn: String.raw`Tested in <strong>2020–21 Q1(c), 2021–22 Q2(c), 2022–23 Q2(c), 2025–26 Q3(d)</strong> and Lecture Notes (De Moivre 3.29, Conjugates 3.4/3.5, Corollary 5.21, CRT 6.19). When induction is required, split off the $(k+1)$-th term and invoke the IH explicitly; when no method is specified (like $36^n = \sum_{k=0}^{2n}\binom{2n}{k}2^{4n-k}$ in 2021–22 Q2(c)), check for a 2-line Binomial Theorem substitution $(4+2)^{2n}$ first!`,
      descZh: String.raw`<strong>2020–21 Q1(c)、2021–22 Q2(c)、2022–23 Q2(c)、2025–26 Q3(d)</strong> 高频考察！若指定归纳法，核心操作是“剥离第 $k+1$ 项 + 代入归纳假设（或帕斯卡恒等式）”；若未限定方法（如 2021–22 Q2(c) 的 $\sum_{k=0}^{2n}\binom{2n}{k}2^{4n-k}=36^n$），考官反馈强烈建议优先观察二项式定理直接代值 $(4+2)^{2n}$，两行满分！`
    }
  ],
  practiceQuestions: []
};

CourseHub.data("j1ac").ch2.practiceQuestions = [
  {
    id: "q-ch2-1",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2021-22 Exam Q1c (Modular Congruence by Induction)",
    sourceTagZh: "2021-22 真题 Q1c（用数学归纳法证明模同余式）",
    questionEn: String.raw`<p>Use mathematical induction to prove that $2^{20n+2} \equiv 4 \pmod{100}$ for all $n \in \mathbb{N}^+$. [4]</p>`,
    questionZh: String.raw`<p>用数学归纳法证明：对所有正整数 $n \in \mathbb{N}^+$，均有 $2^{20n+2} \equiv 4 \pmod{100}$。 [4分]</p>`,
    hintEn: String.raw`Wait: how do you compute $2^{20+2} \bmod 100$ without a calculator? Recall $2^{10} = 1024 \equiv 24 \pmod{100}$, so $2^{20} = (2^{10})^2 \equiv 24^2 = 576 \equiv 76 \pmod{100}$, and $76 \times 4 = 304 \equiv 4 \pmod{100}$!`,
    hintZh: String.raw`无计算器手算秘籍：熟记 $2^{10} = 1024 \equiv 24 \pmod{100}$，因此 $2^{20} = (2^{10})^2 \equiv 24^2 = 576 \equiv 76 \pmod{100}$，而 $76 \times 4 = 304 \equiv 4 \pmod{100}$！`,
    answerShortEn: String.raw`Use $2^{10} = 1024 \equiv 24 \pmod{100} \implies 2^{20} \equiv 24^2 = 576 \equiv 76 \pmod{100}$, and $76 \cdot 4 = 304 \equiv 4 \pmod{100}$.`,
    answerShortZh: String.raw`利用 $2^{20} = (2^{10})^2 = 1024^2 \equiv 24^2 = 576 \equiv 76 \pmod{100}$，结合 $76 \times 4 = 304 \equiv 4 \pmod{100}$ 完成基例与归纳步。`,
    solutionEn: String.raw`<p>Let $P(n)$ be the statement $2^{20n+2} \equiv 4 \pmod{100}$ for $n \in \mathbb{N}^+$.</p>
    <ul>
      <li><strong>Preliminary Calculation:</strong> Since $2^{10} = 1024 \equiv 24 \pmod{100}$, by Lemma 6.7 we have:
      $$2^{20} = (2^{10})^2 \equiv 24^2 = 576 \equiv 76 \pmod{100}.$$</li>
      <li><strong>Base Step ($n = 1$):</strong> When $n = 1$, $2^{20(1)+2} = 2^{20} \cdot 2^2 \equiv 76 \cdot 4 = 304 \equiv 4 \pmod{100}$. Thus $P(1)$ is true.</li>
      <li><strong>Induction Step:</strong> Suppose $P(k)$ is true for some $k \in \mathbb{N}^+$, i.e., $2^{20k+2} \equiv 4 \pmod{100}$. For $n = k+1$:
      $$2^{20(k+1)+2} = 2^{20} \cdot 2^{20k+2} \underset{\text{by IH}}{\equiv} 76 \cdot 4 = 304 \equiv 4 \pmod{100}.$$
      Thus $P(k) \implies P(k+1)$.</li>
    </ul>
    <p>By the Principle of Mathematical Induction (Theorem 2.2), $2^{20n+2} \equiv 4 \pmod{100}$ holds for all $n \in \mathbb{N}^+$. $\square$</p>`,
    solutionZh: String.raw`<p>设 $P(n)$ 为命题“$2^{20n+2} \equiv 4 \pmod{100}$”，$n \in \mathbb{N}^+$。</p>
    <ul>
      <li><strong>预备计算（无计算器技巧）：</strong> 因为 $2^{10} = 1024 \equiv 24 \pmod{100}$，两边平方得：
      $$2^{20} = (2^{10})^2 \equiv 24^2 = 576 \equiv 76 \pmod{100}.$$</li>
      <li><strong>奠基步（Base Step, $n = 1$）：</strong> 当 $n = 1$ 时，$2^{22} = 2^{20} \cdot 4 \equiv 76 \times 4 = 304 \equiv 4 \pmod{100}$，故 $P(1)$ 成立。</li>
      <li><strong>归纳步（Induction Step）：</strong> 假设对某个 $k \in \mathbb{N}^+$，$P(k)$ 成立，即 $2^{20k+2} \equiv 4 \pmod{100}$。当 $n = k+1$ 时：
      $$2^{20(k+1)+2} = 2^{20} \cdot 2^{20k+2} \underset{\text{由归纳假设}}{\equiv} 76 \times 4 = 304 \equiv 4 \pmod{100},$$
      即 $P(k+1)$ 成立。</li>
    </ul>
    <p>由数学归纳法原理（定理 2.2），对所有 $n \in \mathbb{N}^+$ 均有 $2^{20n+2} \equiv 4 \pmod{100}$。 $\square$</p>`
  },
  {
    id: "q-ch2-2",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2025-26 Exam Q1d (Divisibility of 4 Consecutive Integers)",
    sourceTagZh: "2025-26 真题 Q1d（四个连续正整数乘积被 24 整除）",
    questionEn: String.raw`<p>Prove that $24 \mid n(n+1)(n+2)(n+3)$ for every $n \in \mathbb{N}^+$. [8]</p>`,
    questionZh: String.raw`<p>证明：对每个正整数 $n \in \mathbb{N}^+$，都有 $24 \mid n(n+1)(n+2)(n+3)$。（提供组合/数论证法与数学归纳法两种满分证法！） [8分]</p>`,
    hintEn: String.raw`Method 1 (Induction): Notice $(k+1)(k+2)(k+3)(k+4) - k(k+1)(k+2)(k+3) = 4(k+1)(k+2)(k+3)$, and the product of 3 consecutive integers is divisible by $6$, so $4 \times 6 = 24$! Method 2 (Combinatorics): $n(n+1)(n+2)(n+3) = 24 \binom{n+3}{4}$.`,
    hintZh: String.raw`证法一（数学归纳法）：作差 $(k+1)(k+2)(k+3)(k+4) - k(k+1)(k+2)(k+3) = 4(k+1)(k+2)(k+3)$，利用三个连续整数乘积必被 $6$ 整除，故 $4 \times 6 = 24$！证法二（组合数法）：原式 $= 4! \binom{n+3}{4} = 24\binom{n+3}{4}$！`,
    answerShortEn: String.raw`Difference is $4(k+1)(k+2)(k+3)$, or note $n(n+1)(n+2)(n+3) = 24\binom{n+3}{4}$, or check divisibility by $3$ and $8$ ($\gcd(3,8)=1$).`,
    answerShortZh: String.raw`可用归纳法作差得 $4(k+1)(k+2)(k+3)$，或化为 $24\binom{n+3}{4}$，或分别证被互素的 $3$ 和 $8$ 整除。`,
    solutionEn: String.raw`<p><strong>Method 1 (Number Theory / Coprime Divisors $3$ and $8$):</strong> Let $P = n(n+1)(n+2)(n+3)$.</p>
    <ul>
      <li>Among 4 consecutive integers, at least one is a multiple of $3$, so $3 \mid P$.</li>
      <li>Among 4 consecutive integers, two are even: one is a multiple of $2$ and the other is a multiple of $4$, so their product is divisible by $2 \times 4 = 8$, i.e., $8 \mid P$.</li>
      <li>Since $\text{hcf}(3, 8) = 1$, by Lemma 6.18(a), $3 \cdot 8 = 24 \mid P$.</li>
    </ul>
    <p><strong>Method 2 (Mathematical Induction):</strong></p>
    <ul>
      <li><strong>Base Step ($n=1$):</strong> $1 \cdot 2 \cdot 3 \cdot 4 = 24 = 24 \cdot 1$, so $24 \mid 24$.</li>
      <li><strong>Induction Step:</strong> Assume $24 \mid k(k+1)(k+2)(k+3)$ for some $k \in \mathbb{N}^+$. Then for $n = k+1$:
      $$(k+1)(k+2)(k+3)(k+4) = k(k+1)(k+2)(k+3) + 4(k+1)(k+2)(k+3).$$
      Among the 3 consecutive integers $(k+1), (k+2), (k+3)$, at least one is divisible by $2$ and one is divisible by $3$, so $6 \mid (k+1)(k+2)(k+3)$, which implies $24 \mid 4(k+1)(k+2)(k+3)$. By Lemma 5.2 and the induction hypothesis, $24 \mid (k+1)(k+2)(k+3)(k+4)$.</li>
    </ul>
    <p><strong>Method 3 (Binomial Coefficient Identity):</strong> Since $\binom{n+3}{4} = \frac{(n+3)(n+2)(n+1)n}{4!} \in \mathbb{Z}$ (the number of 4-element subsets of an $(n+3)$-element set), we have $n(n+1)(n+2)(n+3) = 24\binom{n+3}{4}$, which is a multiple of $24$. $\square$</p>
    <p><strong>Exam pitfall:</strong> Proving $3\mid P$ and $4\mid P$ gives only $12\mid P$, not $24\mid P$; for example, $12$ is divisible by both $3$ and $4$ but not by $24$. The missing factor is another $2$. This is why Method 1 explicitly finds a multiple of $4$ and a <em>different</em> even factor, giving $8\mid P$, before combining with $3\mid P$. The induction method above supplies a separate proof when a question specifies that method.</p>`,
    solutionZh: String.raw`<p><strong>证法一（数论互素拆分法——最简洁）：</strong> 记 $P = n(n+1)(n+2)(n+3)$。</p>
    <ul>
      <li>在任意连续 4 个整数中，必有至少一个 $3$ 的倍数，故 $3 \mid P$。</li>
      <li>在任意连续 4 个整数中，恰有 2 个偶数；由于两个连续偶数中必有一个是 $4$ 的倍数、另一个是 $2$ 的倍数，因此它们的乘积必被 $2 \times 4 = 8$ 整除，即 $8 \mid P$。</li>
      <li>因为 $\text{hcf}(3, 8) = 1$，由讲义引理 6.18(a) 知 $3 \times 8 = 24 \mid P$。</li>
    </ul>
    <p><strong>证法二（数学归纳法）：</strong></p>
    <ul>
      <li><strong>奠基步（$n=1$）：</strong> $1 \times 2 \times 3 \times 4 = 24$，显然 $24 \mid 24$，$P(1)$ 成立。</li>
      <li><strong>归纳步：</strong> 假设对某个 $k \in \mathbb{N}^+$ 有 $24 \mid k(k+1)(k+2)(k+3)$。当 $n = k+1$ 时，提取公因式得：
      $$(k+1)(k+2)(k+3)(k+4) = k(k+1)(k+2)(k+3) + 4(k+1)(k+2)(k+3).$$
      注意在三个连续整数 $(k+1)(k+2)(k+3)$ 中，必有一个偶数和一个 $3$ 的倍数，且 $\text{hcf}(2,3)=1$，故 $6 \mid (k+1)(k+2)(k+3)$，从而 $24 \mid 4(k+1)(k+2)(k+3)$。结合归纳假设与引理 5.2（整除的可加性），立得 $24 \mid (k+1)(k+2)(k+3)(k+4)$。</li>
    </ul>
    <p><strong>证法三（组合数法）：</strong> 注意到 $\frac{n(n+1)(n+2)(n+3)}{24} = \binom{n+3}{4}$ 是从 $n+3$ 个元素中选取 4 个元素的子集个数，必为正整数，故 $24 \mid n(n+1)(n+2)(n+3)$。 $\square$</p>
    <p><strong>考场失分点：</strong> 只证明 $3\mid P$ 和 $4\mid P$，最多只能推出 $12\mid P$，还不能得到 $24\mid P$！反例就是 $12$：它同时被 $3$ 和 $4$ 整除，却不能被 $24$ 整除。缺少的是另一个因子 $2$，所以证法一必须明确找到一个 $4$ 的倍数与<strong>另一个</strong>偶数，先凑出 $8\mid P$，再与 $3\mid P$ 合并。若题目指定归纳法，就应写出上面的归纳证明。</p>`
  },
  {
    id: "q-ch2-3",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "2017-18 Exam Q6c,d (Fibonacci Sequence Induction)",
    sourceTagZh: "2017-18 真题 Q6c,d（斐波那契数列递推与归纳证明）",
    questionEn: String.raw`<p>Define the <em>Fibonacci sequence</em> by $F_1 := 1, F_2 := 1$, and $F_{n+2} := F_n + F_{n+1}$ for all $n \ge 1$.</p>
    <p>(c) Show that $F_{3(n+2)} = 4F_{3(n+1)} + F_{3n}$ for all positive integers $n$. [4]</p>
    <p>(d) Prove that for each positive integer $n$, there exist integers $a$ and $b$ such that $aF_{3(n+1)} + bF_{3n} = 2$. [Hint: use induction.] [6]</p>`,
    questionZh: String.raw`<p>定义<strong>斐波那契数列（Fibonacci sequence）</strong>如下：$F_1 := 1,\; F_2 := 1$，且对所有正整数 $n$，$F_{n+2} := F_n + F_{n+1}$。</p>
    <p>(c) 证明：对所有正整数 $n$，均有 $F_{3(n+2)} = 4F_{3(n+1)} + F_{3n}$。 [4分]</p>
    <p>(d) 证明：对每个正整数 $n$，都存在整数 $a, b \in \mathbb{Z}$ 使得 $aF_{3(n+1)} + bF_{3n} = 2$。[提示：使用数学归纳法。] [6分]</p>`,
    hintEn: String.raw`For (c), expand $F_{3n+6} = F_{3n+5} + F_{3n+4} = 2F_{3n+4} + F_{3n+3} = 3F_{3n+3} + 2F_{3n+2}$, and note $2F_{3n+2} = F_{3n+2} + (F_{3n+1} + F_{3n}) = F_{3n+3} + F_{3n}$! For (d), substitute $F_{3k} = F_{3(k+2)} - 4F_{3(k+1)}$ from (c) into the induction hypothesis!`,
    hintZh: String.raw`(c) 逐步向下展开 $F_{3n+6}$ 到 $F_{3n+3}$ 与 $F_{3n}$！(d) 归纳步中，由 (c) 解出 $F_{3k} = F_{3(k+2)} - 4F_{3(k+1)}$，直接代入归纳假设 $a_k F_{3(k+1)} + b_k F_{3k} = 2$ 即可！`,
    answerShortEn: String.raw`Expand $F_{3n+6}$ using $F_{m+2}=F_{m+1}+F_m$; for (d), take $a_{k+1} = b_k$ and $b_{k+1} = a_k - 4b_k$.`,
    answerShortZh: String.raw`展开 $F_{3n+6}$ 即证 (c)；(d) 中令 $a_{k+1} = b_k,\; b_{k+1} = a_k - 4b_k$ 即可完成归纳步。`,
    solutionEn: String.raw`<p><strong>(c) Proof:</strong> Using $F_{m+2} = F_{m+1} + F_m$ repeatedly:
    $$\begin{aligned}
    F_{3(n+2)} = F_{3n+6} &= F_{3n+5} + F_{3n+4} \\
    &= (F_{3n+4} + F_{3n+3}) + F_{3n+4} = 2F_{3n+4} + F_{3n+3} \\
    &= 2(F_{3n+3} + F_{3n+2}) + F_{3n+3} = 3F_{3n+3} + 2F_{3n+2} \\
    &= 3F_{3n+3} + F_{3n+2} + (F_{3n+1} + F_{3n}) \\
    &= 3F_{3n+3} + (F_{3n+2} + F_{3n+1}) + F_{3n} \\
    &= 3F_{3n+3} + F_{3n+3} + F_{3n} = 4F_{3(n+1)} + F_{3n}.
    \end{aligned}$$</p>
    <p><strong>(d) Proof by Induction:</strong> Let $P(n)$ be the statement: $\exists a, b \in \mathbb{Z}$ such that $aF_{3(n+1)} + bF_{3n} = 2$.</p>
    <ul>
      <li><strong>Base Step ($n = 1$):</strong> Calculate $F_3 = F_2 + F_1 = 2$, $F_4 = 3, F_5 = 5, F_6 = 8$. For $n=1$, we need $aF_6 + bF_3 = 8a + 2b = 2$. Taking $a = 0 \in \mathbb{Z}$ and $b = 1 \in \mathbb{Z}$ (or $a=1, b=-3$) gives $8(0) + 2(1) = 2$. Thus $P(1)$ is true.</li>
      <li><strong>Induction Step:</strong> Suppose $P(k)$ holds for some $k \in \mathbb{N}^+$, so there exist $a_k, b_k \in \mathbb{Z}$ such that
      $$a_k F_{3(k+1)} + b_k F_{3k} = 2.$$
      By part (c), we can express $F_{3k} = F_{3(k+2)} - 4F_{3(k+1)}$. Substituting this into the equation above gives:
      $$2 = a_k F_{3(k+1)} + b_k \left(F_{3(k+2)} - 4F_{3(k+1)}\right) = b_k F_{3(k+2)} + (a_k - 4b_k) F_{3(k+1)}.$$
      Let $a_{k+1} := b_k \in \mathbb{Z}$ and $b_{k+1} := a_k - 4b_k \in \mathbb{Z}$. Then $a_{k+1} F_{3(k+2)} + b_{k+1} F_{3(k+1)} = 2$, so $P(k+1)$ is true!</li>
    </ul>
    <p>By Theorem 2.2, $P(n)$ holds for all positive integers $n$. $\square$</p>
    <p><strong>Make the new witnesses explicit:</strong> Starting with $(a_1,b_1)=(0,1)$, the rule gives $(a_2,b_2)=(1,-4)$, and indeed $F_9-4F_6=34-32=2$. The coefficients may depend on $n$; the proof does not claim that a single pair works for every $n$.</p><p><strong>What about the hcf?</strong> The identity alone shows only that every common divisor divides $2$. To obtain equality, put $G_n=F_{3n}$. Part (c) gives $\text{hcf}(G_{n+2},G_{n+1})=\text{hcf}(G_n,G_{n+1})$. Repeating the Euclidean reduction reaches $\text{hcf}(G_2,G_1)=\text{hcf}(8,2)=2$. Thus the additional argument, rather than the linear combination alone, proves the hcf is $2$.</p>`,
    solutionZh: String.raw`<p><strong>(c) 证明：</strong> 反复应用递推式 $F_{m+2} = F_{m+1} + F_m$ 将下标从 $3n+6$ 降到 $3n+3$ 和 $3n$：
    $$\begin{aligned}
    F_{3(n+2)} = F_{3n+6} &= F_{3n+5} + F_{3n+4} \\
    &= (F_{3n+4} + F_{3n+3}) + F_{3n+4} = 2F_{3n+4} + F_{3n+3} \\
    &= 2(F_{3n+3} + F_{3n+2}) + F_{3n+3} = 3F_{3n+3} + 2F_{3n+2} \\
    &= 3F_{3n+3} + F_{3n+2} + (F_{3n+1} + F_{3n}) \\
    &= 3F_{3n+3} + (F_{3n+2} + F_{3n+1}) + F_{3n} \\
    &= 4F_{3n+3} + F_{3n} = 4F_{3(n+1)} + F_{3n}.
    \end{aligned}$$</p>
    <p><strong>(d) 数学归纳法证明：</strong> 设 $P(n)$ 为命题“存在整数 $a, b \in \mathbb{Z}$ 使得 $aF_{3(n+1)} + bF_{3n} = 2$”。</p>
    <ul>
      <li><strong>奠基步（$n=1$）：</strong> 算出前几项：$F_1=1, F_2=1, F_3=2, F_4=3, F_5=5, F_6=8$。当 $n=1$ 时，方程为 $aF_6 + bF_3 = 8a + 2b = 2$。取整数 $a = 0,\; b = 1$（或 $a = 1,\; b = -3$），即有 $8(0) + 2(1) = 2$，故 $P(1)$ 为真。</li>
      <li><strong>归纳步：</strong> 假设对某个正整数 $k$，$P(k)$ 为真，即存在整数 $a_k, b_k \in \mathbb{Z}$ 使得：
      $$a_k F_{3(k+1)} + b_k F_{3k} = 2.$$
      由第 (c) 问结论知 $F_{3k} = F_{3(k+2)} - 4F_{3(k+1)}$。将其代入上式消去 $F_{3k}$：
      $$2 = a_k F_{3(k+1)} + b_k \left(F_{3(k+2)} - 4F_{3(k+1)}\right) = b_k F_{3(k+2)} + (a_k - 4b_k) F_{3(k+1)}.$$
      令 $a_{k+1} := b_k \in \mathbb{Z}$，$b_{k+1} := a_k - 4b_k \in \mathbb{Z}$，则有 $a_{k+1} F_{3(k+2)} + b_{k+1} F_{3(k+1)} = 2$，即 $P(k+1)$ 为真！</li>
    </ul>
    <p>由数学归纳法原理（定理 2.2），对所有正整数 $n$ 命题均成立。 $\square$</p>
    <p><strong>新系数一定要写出来：</strong> 从 $(a_1,b_1)=(0,1)$ 出发，递推得到 $(a_2,b_2)=(1,-4)$，代入检验为 $F_9-4F_6=34-32=2$。这里的系数可以随 $n$ 改变，证明并没有要求同一对整数适用于所有 $n$。</p><p><strong>能否顺便断定最大公因数为 $2$？</strong> 仅凭上述线性组合，只能推出任意公因子都整除 $2$。若要证明恰好等于 $2$，令 $G_n=F_{3n}$，由 (c) 和欧几里得算法有 $\text{hcf}(G_{n+2},G_{n+1})=\text{hcf}(G_n,G_{n+1})$。反复降下标，最终得到 $\text{hcf}(G_2,G_1)=\text{hcf}(8,2)=2$。这样才补全了最大公因数结论的理由。</p>`
  },
  {
    id: "q-ch2-4",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "2025-26 Exam Q3d & 2021-22 Exam Q2c (Binomial Identities)",
    sourceTagZh: "2025-26 真题 Q3d & 2021-22 真题 Q2c（二项式求和恒等式证明）",
    questionEn: String.raw`<p>(a) [2025-26 Exam Q3d] Prove that for every integer $n \ge 0$, we have:
    $$3^n = \binom{n}{0} + 2\binom{n}{1} + 2^2\binom{n}{2} + 2^3\binom{n}{3} + \dots + 2^n\binom{n}{n}. \quad [6]$$</p>
    <p>(b) [2021-22 Exam Q2c] Let $n$ be a non-negative integer. Prove that $36^n = \sum_{k=0}^{2n} \binom{2n}{k} 2^{4n-k}$. [4]</p>`,
    questionZh: String.raw`<p>(a) [2025-26 真题 Q3d] 证明：对每个非负整数 $n \ge 0$，有：
    $$3^n = \binom{n}{0} + 2\binom{n}{1} + 2^2\binom{n}{2} + 2^3\binom{n}{3} + \dots + 2^n\binom{n}{n}. \quad [6\text{分}]$$</p>
    <p>(b) [2021-22 真题 Q2c] 设 $n$ 为非负整数，证明：$36^n = \sum_{k=0}^{2n} \binom{2n}{k} 2^{4n-k}$。 [4分]</p>`,
    hintEn: String.raw`Recall the Binomial Theorem from Section 3.9: $(a + b)^p = \sum_{k=0}^p \binom{p}{k} a^{p-k} b^k$. In (a), set $a=1, b=2, p=n$. In (b), write $2^{4n-k} = 4^{2n-k} \cdot 2^k$ so $a=4, b=2, p=2n$! You can also prove (a) by induction using Pascal's identity $\binom{k}{i-1} + \binom{k}{i} = \binom{k+1}{i}$.`,
    hintZh: String.raw`结合讲义 3.9 节的二项式定理 $(a + b)^p = \sum_{k=0}^p \binom{p}{k} a^{p-k} b^k$：(a) 取 $a=1, b=2, p=n$；(b) 将 $2^{4n-k}$ 变形为 $2^{2(2n-k)} \cdot 2^k = 4^{2n-k} \cdot 2^k$，取 $a=4, b=2, p=2n$！我们也同时给出 (a) 的数学归纳法证明。`,
    answerShortEn: String.raw`(a) Apply Binomial Theorem to $(1+2)^n$; (b) Apply Binomial Theorem to $(4+2)^{2n} = 6^{2n} = 36^n$.`,
    answerShortZh: String.raw`(a) 对 $(1+2)^n$ 应用二项式定理（或用帕斯卡恒等式归纳）；(b) 对 $(4+2)^{2n} = 6^{2n} = 36^n$ 应用二项式定理。`,
    solutionEn: String.raw`<p><strong>(a) Method 1 (Binomial Theorem):</strong> By the Binomial Theorem $(a+b)^n = \sum_{k=0}^n \binom{n}{k} a^{n-k} b^k$ with $a = 1$ and $b = 2$:
    $$3^n = (1 + 2)^n = \sum_{k=0}^n \binom{n}{k} 1^{n-k} 2^k = \sum_{k=0}^n 2^k \binom{n}{k}.$$</p>
    <p><strong>(a) Method 2 (Mathematical Induction using Pascal's Identity $\binom{k}{i} + \binom{k}{i-1} = \binom{k+1}{i}$):</strong></p>
    <ul>
      <li><strong>Base Step ($n=0$):</strong> $3^0 = 1$ and $\binom{0}{0} = 1$. True.</li>
      <li><strong>Induction Step:</strong> Assume $3^k = \sum_{i=0}^k 2^i \binom{k}{i}$. Then:
      $$3^{k+1} = (1 + 2)\sum_{i=0}^k 2^i\binom{k}{i} = \sum_{i=0}^k 2^i\binom{k}{i} + \sum_{i=0}^k 2^{i+1}\binom{k}{i} = \binom{k}{0} + \sum_{i=1}^k 2^i\left(\binom{k}{i} + \binom{k}{i-1}\right) + 2^{k+1}\binom{k}{k} = \sum_{i=0}^{k+1} 2^i\binom{k+1}{i}.$$</li>
    </ul>
    <p><strong>(b) Proof:</strong> Notice that $2^{4n-k} = 2^{4n - 2k + k} = (2^2)^{2n-k} \cdot 2^k = 4^{2n-k} \cdot 2^k$. Applying the Binomial Theorem with $p = 2n, a = 4, b = 2$:
    $$\sum_{k=0}^{2n} \binom{2n}{k} 2^{4n-k} = \sum_{k=0}^{2n} \binom{2n}{k} 4^{2n-k} 2^k = (4 + 2)^{2n} = 6^{2n} = (6^2)^n = 36^n. \quad \square$$</p>
    <p><strong>Examiner Feedback (2021–22 Q2c &amp; 2025–26 Q3d):</strong> Neither question forced induction! In 2021–22 Q2(c), markers noted that students who attempted mathematical induction on $2n$ almost universally got lost in the algebra of stepping from $2k$ to $2k+2$, whereas spotting $2^{4n-k} = 4^{2n-k}2^k$ and applying the Binomial Theorem gave an instant full-mark proof.</p>`,
    solutionZh: String.raw`<p><strong>(a) 证法一（二项式定理直接代值）：</strong> 由讲义 3.9 节二项式定理 $(a+b)^n = \sum_{k=0}^n \binom{n}{k} a^{n-k} b^k$，取 $a = 1,\; b = 2$，立得：
    $$3^n = (1 + 2)^n = \sum_{k=0}^n \binom{n}{k} 1^{n-k} 2^k = \binom{n}{0} + 2\binom{n}{1} + 2^2\binom{n}{2} + \dots + 2^n\binom{n}{n}.$$</p>
    <p><strong>(a) 证法二（利用帕斯卡恒等式 $\binom{k}{i} + \binom{k}{i-1} = \binom{k+1}{i}$ 进行数学归纳）：</strong></p>
    <ul>
      <li><strong>奠基步（$n=0$）：</strong> 左式 $3^0 = 1$，右式 $\binom{0}{0} = 1$，成立。</li>
      <li><strong>归纳步：</strong> 假设 $n=k$ 时成立，则当 $n=k+1$ 时：
      $$3^{k+1} = (1 + 2)\cdot 3^k = \sum_{i=0}^k 2^i\binom{k}{i} + \sum_{i=0}^k 2^{i+1}\binom{k}{i} = \binom{k}{0} + \sum_{i=1}^k 2^i\left[\binom{k}{i} + \binom{k}{i-1}\right] + 2^{k+1}\binom{k}{k} = \sum_{i=0}^{k+1} 2^i\binom{k+1}{i}.$$</li>
    </ul>
    <p><strong>(b) 证明（指数配凑技巧）：</strong> 注意到 $2^{4n-k} = 2^{2(2n-k) + k} = 4^{2n-k} \cdot 2^k$。由二项式定理（取次数为 $2n$，$a=4, b=2$）得：
    $$\sum_{k=0}^{2n} \binom{2n}{k} 2^{4n-k} = \sum_{k=0}^{2n} \binom{2n}{k} 4^{2n-k} 2^k = (4 + 2)^{2n} = 6^{2n} = (6^2)^n = 36^n. \quad \square$$</p>
    <p><strong>考官反馈警示（2021–22 Q2c &amp; 2025–26 Q3d）：</strong> 这两道原题均未指定必须用归纳法！2021–22 评卷反馈特别指出：试图对 (b) 硬套数学归纳法的考生，绝大多数都在从 $2k$ 跨向 $2k+2$ 的二项式拆项中迷失扣分；而看出 $2^{4n-k} = 4^{2n-k}2^k$ 并直接套用二项式定理只需两行即可稳拿满分。</p>`
  },
  {
    id: "q-ch2-5",
    type: "proof",
    difficulty: "easy",
    sourceTagEn: "Classic Summation Induction (Squares & Cubes)",
    sourceTagZh: "经典必会求和归纳：平方和与立方和公式",
    questionEn: String.raw`<p>Using the Principle of Mathematical Induction (Theorem 2.2), prove that for all $n \in \mathbb{N}$:</p>
    <p>(a) $\sum_{i=1}^n i^2 = \frac{1}{6}n(n+1)(2n+1)$ &nbsp;&nbsp;&nbsp;&nbsp; (b) $\sum_{i=1}^n i^3 = \frac{1}{4}n^2(n+1)^2$</p>`,
    questionZh: String.raw`<p>使用数学归纳法原理（定理 2.2），证明对所有自然数 $n \in \mathbb{N}$：</p>
    <p>(a) $\sum_{i=1}^n i^2 = \frac{1}{6}n(n+1)(2n+1)$ &nbsp;&nbsp;&nbsp;&nbsp; (b) $\sum_{i=1}^n i^3 = \frac{1}{4}n^2(n+1)^2$</p>`,
    hintEn: String.raw`In the induction step, always factor out the common factor $(k+1)$ FIRST instead of expanding everything!`,
    hintZh: String.raw`归纳步化简秘诀：千万不要把三次多项式暴力展开！先提取公因式 $(k+1)$（或 $(k+1)^2$），剩下的二次式极易十字相乘！`,
    answerShortEn: String.raw`Factor out $\frac{1}{6}(k+1)$ in (a) and $\frac{1}{4}(k+1)^2$ in (b).`,
    answerShortZh: String.raw`(a) 提取公因式 $\frac{1}{6}(k+1)$；(b) 提取公因式 $\frac{1}{4}(k+1)^2$。`,
    solutionEn: String.raw`<p><strong>(a)</strong></p>
    <ul>
      <li><strong>Base Step ($n=1$):</strong> $\text{LHS} = 1^2 = 1$, $\text{RHS} = \frac{1}{6}(1)(2)(3) = 1$. True.</li>
      <li><strong>Induction Step:</strong> Assume $\sum_{i=1}^k i^2 = \frac{1}{6}k(k+1)(2k+1)$ for some $k \in \mathbb{N}$. For $n = k+1$:
      $$\begin{aligned}
      \sum_{i=1}^{k+1} i^2 &= \frac{1}{6}k(k+1)(2k+1) + (k+1)^2 = \frac{1}{6}(k+1)\left[k(2k+1) + 6(k+1)\right] \\
      &= \frac{1}{6}(k+1)(2k^2 + 7k + 6) = \frac{1}{6}(k+1)(k+2)(2k+3) = \frac{1}{6}(k+1)((k+1)+1)(2(k+1)+1).
      \end{aligned}$$
      Thus $P(k) \implies P(k+1)$, and by Theorem 2.2 the formula holds for all $n \in \mathbb{N}$.</li>
    </ul>
    <p><strong>(b)</strong></p>
    <ul>
      <li><strong>Base Step ($n=1$):</strong> $\text{LHS} = 1^3 = 1$, $\text{RHS} = \frac{1}{4}(1)^2(2)^2 = 1$. True.</li>
      <li><strong>Induction Step:</strong> Assume $\sum_{i=1}^k i^3 = \frac{1}{4}k^2(k+1)^2$ for some $k \in \mathbb{N}$. For $n = k+1$:
      $$\sum_{i=1}^{k+1} i^3 = \frac{1}{4}k^2(k+1)^2 + (k+1)^3 = \frac{1}{4}(k+1)^2 (k^2 + 4k + 4) = \frac{1}{4}(k+1)^2(k+2)^2.$$
      By Theorem 2.2, the formula holds for all $n \in \mathbb{N}$. $\square$</li>
    </ul>
    <p><strong>Where is the induction hypothesis used?</strong> The first equality in each induction step abbreviates $\sum_{i=1}^{k+1}i^r=(\sum_{i=1}^{k}i^r)+(k+1)^r$, followed by substituting the formula for the sum to $k$ ($r=2$ or $3$). The formula for the sum to $k+1$ is the target, not an additional assumption. You may work backwards from that target while searching for a factorisation, then present the reversible algebra or the forward derivation shown above.</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong></p>
    <ul>
      <li><strong>奠基步（$n=1$）：</strong> $\text{LHS} = 1^2 = 1$，$\text{RHS} = \frac{1}{6}(1)(2)(3) = 1$，成立。</li>
      <li><strong>归纳步：</strong> 假设对某个 $k \in \mathbb{N}$ 有 $\sum_{i=1}^k i^2 = \frac{1}{6}k(k+1)(2k+1)$。当 $n = k+1$ 时，提取公因式 $\frac{1}{6}(k+1)$：
      $$\begin{aligned}
      \sum_{i=1}^{k+1} i^2 &= \frac{1}{6}k(k+1)(2k+1) + (k+1)^2 = \frac{1}{6}(k+1)\left[k(2k+1) + 6(k+1)\right] \\
      &= \frac{1}{6}(k+1)(2k^2 + 7k + 6) = \frac{1}{6}(k+1)(k+2)(2k+3),
      \end{aligned}$$
      这正是 $n = k+1$ 时的右式。由定理 2.2 知对所有 $n \in \mathbb{N}$ 成立。</li>
    </ul>
    <p><strong>(b)</strong></p>
    <ul>
      <li><strong>奠基步（$n=1$）：</strong> $\text{LHS} = 1^3 = 1$，$\text{RHS} = \frac{1}{4}(1)^2(2)^2 = 1$，成立。</li>
      <li><strong>归纳步：</strong> 假设对某个 $k \in \mathbb{N}$ 成立，当 $n = k+1$ 时提取公因式 $\frac{1}{4}(k+1)^2$：
      $$\sum_{i=1}^{k+1} i^3 = \frac{1}{4}k^2(k+1)^2 + (k+1)^3 = \frac{1}{4}(k+1)^2(k^2 + 4k + 4) = \frac{1}{4}(k+1)^2(k+2)^2.$$
      由定理 2.2 知对所有 $n \in \mathbb{N}$ 成立。 $\square$</li>
    </ul>
    <p><strong>归纳假设究竟用在哪里？</strong> 两个归纳步的第一行都省写了拆和这一步：$\sum_{i=1}^{k+1}i^r=(\sum_{i=1}^{k}i^r)+(k+1)^r$，然后才把求和到 $k$ 的部分替换为归纳假设中的公式（$r=2$ 或 $3$）。求和到 $k+1$ 的公式是<strong>目标</strong>，不能另行假设它成立。找思路时可以从目标倒推因式分解，正式证明时则写成可逆的等价变形，或按上面的顺序从已知推到目标。</p>`
  },
  {
    id: "q-ch2-6",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Theorem 2.4 Extension (Exponential vs Polynomial)",
    sourceTagZh: "定理 2.4 变式：寻找并证明 2^n > n^2 的起始基例 m",
    questionEn: String.raw`<p>Find the smallest integer $m \ge 2$ such that $2^n > n^2$ for all integers $n \ge m$, and prove the inequality using Theorem 2.4.</p>`,
    questionZh: String.raw`<p>找出最小的正整数 $m \ge 2$，使得对所有满足 $n \ge m$ 的整数 $n$ 都有 $2^n > n^2$，并利用定理 2.4（广义数学归纳法）给出完整证明。</p>`,
    hintEn: String.raw`Test $n = 2, 3, 4, 5$: at $n=2$, $4 = 4$ (false); at $n=3$, $8 < 9$ (false); at $n=4$, $16 = 16$ (false); at $n=5$, $32 > 25$ (true!). In the induction step, show $k^2 > 2k + 1$ for $k \ge 5$.`,
    hintZh: String.raw`逐个测试：$n=2$ 时 $4=4$；$n=3$ 时 $8<9$；$n=4$ 时 $16=16$；$n=5$ 时 $32 > 25$！在归纳步中，只需说明当 $k \ge 5$ 时 $k^2 > 2k + 1$（即 $(k-1)^2 > 2$）。`,
    answerShortEn: String.raw`$m = 5$; in the induction step, $2^{k+1} = 2 \cdot 2^k > 2k^2 = k^2 + k^2 > k^2 + 2k + 1 = (k+1)^2$.`,
    answerShortZh: String.raw`$m = 5$；归纳步中 $2^{k+1} = 2\cdot 2^k > 2k^2 = k^2 + k^2 > k^2 + 2k + 1 = (k+1)^2$。`,
    solutionEn: String.raw`<p><strong>Step 1 (Find $m$):</strong> Checking small values: for $n=2$, $2^2 = 4 \not> 2^2$; for $n=3$, $2^3 = 8 \not> 9$; for $n=4$, $2^4 = 16 \not> 16$; for $n=5$, $2^5 = 32 > 25 = 5^2$. This suggests <strong>$m=5$</strong>. Failure at $n=4$ rules out every starting value $m\le4$; it remains to prove that all $n\ge5$ work.</p>
    <p><strong>Step 2 (Proof by Theorem 2.4):</strong> Let $P(n)$ be the statement $2^n > n^2$ for $n \ge 5$.</p>
    <ul>
      <li><strong>Base Step ($n = 5$):</strong> $2^5 = 32 > 25 = 5^2$, so $P(5)$ is true.</li>
      <li><strong>Induction Step:</strong> Suppose $P(k)$ is true for some integer $k \ge 5$, i.e., $2^k > k^2$. Note that for $k \ge 5$, we have $k - 1 \ge 4 \implies (k-1)^2 \ge 16 > 2 \implies k^2 - 2k + 1 > 2 \implies k^2 > 2k + 1$. Therefore:
      $$2^{k+1} = 2 \cdot 2^k \underset{\text{by IH}}{>} 2k^2 = k^2 + k^2 > k^2 + (2k + 1) = (k+1)^2.$$
      Thus $P(k) \implies P(k+1)$. By Theorem 2.4, $2^n > n^2$ holds for all integers $n \ge 5$. $\square$</li>
    </ul>`,
    solutionZh: String.raw`<p><strong>第一步（确定最小起始值 $m$）：</strong> 检验前几项：$n=2$ 时 $4=4$；$n=3$ 时 $8<9$；$n=4$ 时 $16=16$；$n=5$ 时 $2^5 = 32 > 25 = 5^2$。因此候选起始值为 <strong>$m=5$</strong>。由于 $n=4$ 时不成立，所有 $m\le4$ 都被排除；接下来还需证明每个 $n\ge5$ 都成立。</p>
    <p><strong>第二步（用定理 2.4 证明）：</strong> 设 $P(n)$ 为命题“$2^n > n^2$” $(n \ge 5)$。</p>
    <ul>
      <li><strong>奠基步（$n = 5$）：</strong> $2^5 = 32 > 25 = 5^2$，$P(5)$ 为真。</li>
      <li><strong>归纳步：</strong> 假设对某个整数 $k \ge 5$ 有 $2^k > k^2$。注意到当 $k \ge 5$ 时，$k(k-2) \ge 5 \times 3 = 15 > 1$，即 $k^2 > 2k + 1$。因此当 $n = k+1$ 时：
      $$2^{k+1} = 2 \cdot 2^k \underset{\text{归纳假设}}{>} 2k^2 = k^2 + k^2 > k^2 + 2k + 1 = (k+1)^2.$$
      故 $P(k) \implies P(k+1)$。由定理 2.4，对所有整数 $n \ge 5$ 均有 $2^n > n^2$。 $\square$</li>
    </ul>`
  },
  {
    id: "q-ch2-7",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Example 2.6 Exam-Friendly Variant",
    sourceTagZh: "讲义例 2.6 考场高频变式：证明 n! > 2^n (n ≥ 4) 与 n! > 3^n (n ≥ 7)",
    questionEn: String.raw`<p>(a) Find the smallest positive integer $m$ such that $n! > 2^n$ for all $n \ge m$, and prove it by mathematical induction.</p>
    <p>(b) Find the smallest positive integer $m$ such that $n! > 3^n$ for all $n \ge m$, and prove it by mathematical induction.</p>`,
    questionZh: String.raw`<p>(a) 找出最小的正整数 $m$ 使得对所有 $n \ge m$ 都有 $n! > 2^n$，并用数学归纳法证明。</p>
    <p>(b) 找出最小的正整数 $m$ 使得对所有 $n \ge m$ 都有 $n! > 3^n$，并用数学归纳法证明。</p>`,
    hintEn: String.raw`For (a), check $n=1,2,3,4$ ($4! = 24 > 16 = 2^4$). For (b), check up to $n=7$ ($6! = 720 < 729 = 3^6$, while $7! = 5040 > 2187 = 3^7$).`,
    hintZh: String.raw`(a) 检验 $n=1,2,3,4$（$4! = 24 > 16 = 2^4$，故 $m=4$）；(b) 检验至 $n=7$（$6! = 720 < 729 = 3^6$，而 $7! = 5040 > 2187 = 3^7$，故 $m=7$）。`,
    answerShortEn: String.raw`(a) $m = 4$; (b) $m = 7$.`,
    answerShortZh: String.raw`(a) $m = 4$；(b) $m = 7$。`,
    solutionEn: String.raw`<p><strong>(a)</strong> For $n=1,2,3$, $n! = 1, 2, 6$ and $2^n = 2, 4, 8$, so $n! < 2^n$. For $n=4$, $4! = 24 > 16 = 2^4$. Thus <strong>$m = 4$</strong>.</p>
    <ul>
      <li><strong>Base Step ($n=4$):</strong> $4! = 24 > 16 = 2^4$.</li>
      <li><strong>Induction Step:</strong> Assume $k! > 2^k$ for some $k \ge 4$. Then since $k+1 \ge 5 > 2$:
      $$(k+1)! = (k+1) \cdot k! > (k+1) \cdot 2^k > 2 \cdot 2^k = 2^{k+1}.$$
      By Theorem 2.4, $n! > 2^n$ for all $n \ge 4$.</li>
    </ul>
    <p><strong>(b)</strong> Checking $n=1,\dots,6$: $6! = 720 < 729 = 3^6$. For $n=7$: $7! = 5040 > 2187 = 3^7$. Thus <strong>$m = 7$</strong>.</p>
    <ul>
      <li><strong>Base Step ($n=7$):</strong> $7! = 5040 > 2187 = 3^7$.</li>
      <li><strong>Induction Step:</strong> Assume $k! > 3^k$ for some $k \ge 7$. Since $k+1 \ge 8 > 3$:
      $$(k+1)! = (k+1) \cdot k! > 3 \cdot 3^k = 3^{k+1}.$$
      By Theorem 2.4, $n! > 3^n$ for all $n \ge 7$. $\square$</li>
    </ul>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 当 $n=1,2,3$ 时，$n! = 1, 2, 6 < 2^n = 2, 4, 8$；当 $n=4$ 时，$4! = 24 > 16 = 2^4$，故最小整数为 <strong>$m = 4$</strong>。</p>
    <ul>
      <li><strong>奠基步（$n=4$）：</strong> $4! = 24 > 16 = 2^4$，成立。</li>
      <li><strong>归纳步：</strong> 假设对某个 $k \ge 4$ 有 $k! > 2^k$。因 $k+1 \ge 5 > 2$，故 $(k+1)! = (k+1)k! > 2 \cdot 2^k = 2^{k+1}$。由定理 2.4 知对所有 $n \ge 4$ 成立。</li>
    </ul>
    <p><strong>(b)</strong> 当 $n=6$ 时，$6! = 720 < 729 = 3^6$；当 $n=7$ 时，$7! = 5040 > 2187 = 3^7$，故最小整数为 <strong>$m = 7$</strong>。</p>
    <ul>
      <li><strong>奠基步（$n=7$）：</strong> $7! = 5040 > 2187 = 3^7$，成立。</li>
      <li><strong>归纳步：</strong> 假设对某个 $k \ge 7$ 有 $k! > 3^k$。因 $k+1 \ge 8 > 3$，故 $(k+1)! = (k+1)k! > 3 \cdot 3^k = 3^{k+1}$。由定理 2.4 知对所有 $n \ge 7$ 成立。 $\square$</li>
    </ul>`
  },
  {
    id: "q-ch2-8",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Divisibility Induction (Exponential Expressions)",
    sourceTagZh: "指数型整除命题的数学归纳法证明",
    questionEn: String.raw`<p>Use mathematical induction to prove that:</p>
    <p>(a) $9 \mid (4^n + 6n - 1)$ for all $n \in \mathbb{N}$.</p>
    <p>(b) $7 \mid (3^{2n+1} + 2^{n+2})$ for all $n \in \mathbb{N}_0$.</p>`,
    questionZh: String.raw`<p>用数学归纳法证明以下整除命题：</p>
    <p>(a) 对所有 $n \in \mathbb{N}$，有 $9 \mid (4^n + 6n - 1)$。</p>
    <p>(b) 对所有 $n \in \mathbb{N}_0 = \{0, 1, 2, \dots\}$，有 $7 \mid (3^{2n+1} + 2^{n+2})$。</p>`,
    hintEn: String.raw`In (a), write $4^{k+1} + 6(k+1) - 1 = 4(4^k + 6k - 1) - 18k + 9$. In (b), write $3^{2(k+1)+1} + 2^{(k+1)+2} = 9 \cdot 3^{2k+1} + 2 \cdot 2^{k+2} = 2(3^{2k+1} + 2^{k+2}) + 7 \cdot 3^{2k+1}$!`,
    hintZh: String.raw`配凑秘诀：(a) 将 $4^{k+1}$ 提出 4 倍的归纳假设：$4(4^k + 6k - 1) - 18k + 9$；(b) 将 $9 \cdot 3^{2k+1} + 2 \cdot 2^{k+2}$ 拆成 $2(3^{2k+1} + 2^{k+2}) + 7 \cdot 3^{2k+1}$！`,
    answerShortEn: String.raw`(a) $f(k+1) = 4f(k) - 9(2k-1)$; (b) $g(k+1) = 2g(k) + 7 \cdot 3^{2k+1}$.`,
    answerShortZh: String.raw`(a) 变形为 $4f(k) - 9(2k-1)$；(b) 变形为 $2g(k) + 7 \cdot 3^{2k+1}$。`,
    solutionEn: String.raw`<p><strong>(a)</strong> Let $f(n) = 4^n + 6n - 1$.</p>
    <ul>
      <li><strong>Base Step ($n=1$):</strong> $f(1) = 4^1 + 6(1) - 1 = 9$, and $9 \mid 9$.</li>
      <li><strong>Induction Step:</strong> Assume $9 \mid f(k)$ for some $k \in \mathbb{N}$, so $4^k + 6k - 1 = 9m$ for some $m \in \mathbb{Z}$. Then:
      $$f(k+1) = 4^{k+1} + 6(k+1) - 1 = 4(4^k + 6k - 1) - 18k + 9 = 4(9m) - 9(2k - 1) = 9(4m - 2k + 1).$$
      Thus $9 \mid f(k+1)$. By Theorem 2.2, $9 \mid (4^n + 6n - 1)$ for all $n \in \mathbb{N}$.</li>
    </ul>
    <p><strong>(b)</strong> Let $g(n) = 3^{2n+1} + 2^{n+2}$ for $n \in \mathbb{N}_0$.</p>
    <ul>
      <li><strong>Base Step ($n=0$):</strong> $g(0) = 3^1 + 2^2 = 3 + 4 = 7$, and $7 \mid 7$.</li>
      <li><strong>Induction Step:</strong> Assume $7 \mid g(k)$ for some $k \in \mathbb{N}_0$. Then for $n = k+1$:
      $$g(k+1) = 3^{2k+3} + 2^{k+3} = 9 \cdot 3^{2k+1} + 2 \cdot 2^{k+2} = 2\left(3^{2k+1} + 2^{k+2}\right) + 7 \cdot 3^{2k+1} = 2g(k) + 7 \cdot 3^{2k+1}.$$
      Since $7 \mid g(k)$ and $7 \mid 7 \cdot 3^{2k+1}$, by Lemma 5.3(a) we have $7 \mid g(k+1)$. By Theorem 2.4 ($m=0$), $7 \mid g(n)$ for all $n \in \mathbb{N}_0$. $\square$</li>
    </ul>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 记 $f(n) = 4^n + 6n - 1$。</p>
    <ul>
      <li><strong>奠基步（$n=1$）：</strong> $f(1) = 4 + 6 - 1 = 9$，显然 $9 \mid 9$。</li>
      <li><strong>归纳步：</strong> 假设对某个 $k \in \mathbb{N}$ 有 $9 \mid f(k)$，即存在 $m \in \mathbb{Z}$ 使 $4^k + 6k - 1 = 9m$。当 $n = k+1$ 时：
      $$f(k+1) = 4 \cdot 4^k + 6k + 5 = 4(4^k + 6k - 1) - 18k + 9 = 9(4m - 2k + 1),$$
      故 $9 \mid f(k+1)$。由定理 2.2 知对所有 $n \in \mathbb{N}$ 成立。</li>
    </ul>
    <p><strong>(b)</strong> 记 $g(n) = 3^{2n+1} + 2^{n+2}$ $(n \in \mathbb{N}_0)$。</p>
    <ul>
      <li><strong>奠基步（$n=0$）：</strong> $g(0) = 3^1 + 2^2 = 7$，显然 $7 \mid 7$。</li>
      <li><strong>归纳步：</strong> 假设对某个 $k \in \mathbb{N}_0$ 有 $7 \mid g(k)$。当 $n = k+1$ 时：
      $$g(k+1) = 3^{2k+3} + 2^{k+3} = 9 \cdot 3^{2k+1} + 2 \cdot 2^{k+2} = 2\left(3^{2k+1} + 2^{k+2}\right) + 7 \cdot 3^{2k+1} = 2g(k) + 7 \cdot 3^{2k+1}.$$
      由归纳假设 $7 \mid g(k)$ 及引理 5.3(a)，立得 $7 \mid g(k+1)$。由定理 2.4（取 $m=0$），对所有 $n \in \mathbb{N}_0$ 成立。 $\square$</li>
    </ul>`
  },
  {
    id: "q-ch2-9",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Harmonic / Reciprocal Square Inequality by Induction",
    sourceTagZh: "平方倒数和不等式的归纳放缩证明",
    questionEn: String.raw`<p>Use mathematical induction to prove that for all $n \in \mathbb{N}$:
    $$\sum_{i=1}^n \frac{1}{i^2} \le 2 - \frac{1}{n}.$$</p>`,
    questionZh: String.raw`<p>用数学归纳法证明：对所有自然数 $n \in \mathbb{N}$，有：
    $$1 + \frac{1}{2^2} + \frac{1}{3^2} + \dots + \frac{1}{n^2} \le 2 - \frac{1}{n}.$$</p>`,
    hintEn: String.raw`In the induction step, you need to show $2 - \frac{1}{k} + \frac{1}{(k+1)^2} \le 2 - \frac{1}{k+1}$, which is equivalent to $\frac{1}{(k+1)^2} \le \frac{1}{k} - \frac{1}{k+1} = \frac{1}{k(k+1)}$!`,
    hintZh: String.raw`归纳步关键放缩：将 $\frac{1}{(k+1)^2}$ 放大为 $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$（裂项相消）！`,
    answerShortEn: String.raw`Use $\frac{1}{(k+1)^2} < \frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$.`,
    answerShortZh: String.raw`利用 $\frac{1}{(k+1)^2} < \frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$ 裂项抵消 $-\frac{1}{k}$。`,
    solutionEn: String.raw`<p>Let $P(n)$ be the statement $\sum_{i=1}^n \frac{1}{i^2} \le 2 - \frac{1}{n}$ for $n \in \mathbb{N}$.</p>
    <ul>
      <li><strong>Base Step ($n=1$):</strong> $\text{LHS} = \frac{1}{1^2} = 1$, and $\text{RHS} = 2 - \frac{1}{1} = 1$. Since $1 \le 1$, $P(1)$ holds.</li>
      <li><strong>Induction Step:</strong> Suppose $P(k)$ holds for some $k \in \mathbb{N}$. Then for $n = k+1$:
      $$\begin{aligned}
      \sum_{i=1}^{k+1} \frac{1}{i^2} &= \left(\sum_{i=1}^k \frac{1}{i^2}\right) + \frac{1}{(k+1)^2} \\
      &\le \left(2 - \frac{1}{k}\right) + \frac{1}{(k+1)^2} &&\text{(by Induction Hypothesis)} \\
      &< 2 - \frac{1}{k} + \frac{1}{k(k+1)} &&\text{(since }(k+1)^2 > k(k+1) > 0\text{)} \\
      &= 2 - \frac{1}{k} + \left(\frac{1}{k} - \frac{1}{k+1}\right) = 2 - \frac{1}{k+1}.
      \end{aligned}$$
      Thus $P(k) \implies P(k+1)$, and by Theorem 2.2 the inequality holds for all $n \in \mathbb{N}$. $\square$</li>
    </ul>`,
    solutionZh: String.raw`<p>设 $P(n)$ 为命题“$\sum_{i=1}^n \frac{1}{i^2} \le 2 - \frac{1}{n}$”，$n \in \mathbb{N}$。</p>
    <ul>
      <li><strong>奠基步（$n=1$）：</strong> $\text{LHS} = 1$，$\text{RHS} = 2 - 1 = 1$，$1 \le 1$ 成立。</li>
      <li><strong>归纳步：</strong> 假设对某个 $k \in \mathbb{N}$ 有 $\sum_{i=1}^k \frac{1}{i^2} \le 2 - \frac{1}{k}$。当 $n = k+1$ 时：
      $$\begin{aligned}
      \sum_{i=1}^{k+1} \frac{1}{i^2} &= \sum_{i=1}^k \frac{1}{i^2} + \frac{1}{(k+1)^2} \\
      &\le 2 - \frac{1}{k} + \frac{1}{(k+1)^2} &&\text{（由归纳假设）} \\
      &< 2 - \frac{1}{k} + \frac{1}{k(k+1)} &&\text{（因为 }(k+1)^2 > k(k+1) > 0\text{）} \\
      &= 2 - \frac{1}{k} + \left(\frac{1}{k} - \frac{1}{k+1}\right) = 2 - \frac{1}{k+1}.
      \end{aligned}$$
      故 $P(k+1)$ 成立。由定理 2.2 知不等式对所有 $n \in \mathbb{N}$ 成立。 $\square$</li>
    </ul>`
  },
  {
    id: "q-ch2-10",
    type: "proof",
    difficulty: "easy",
    sourceTagEn: "Lecture Notes Chapter 1 (p. 8) Generalized De Morgan's Law",
    sourceTagZh: "讲义第 8 页留白证明：n 个集合的广义德摩根定律归纳证明",
    questionEn: String.raw`<p>On page 8 of the lecture notes, it is stated that De Morgan's Law for $n$ sets ($n \in \mathbb{N}$ with $n \ge 3$) can be established by mathematical induction. Prove by induction that for all integers $n \ge 2$ and any sets $A_1, A_2, \dots, A_n \subseteq U$:
    $$\left(\bigcup_{i=1}^n A_i\right)' = \bigcap_{i=1}^n A_i'.$$</p>`,
    questionZh: String.raw`<p>讲义第 8 页指出：对 $n$ 个集合的广义德摩根定律可通过第 2 章的数学归纳法予以证明。请利用定理 1.26（两个集合的德摩根定律）和定理 2.4，用数学归纳法证明：对所有整数 $n \ge 2$ 及任意子集 $A_1, \dots, A_n \subseteq U$，有：
    $$\left(\bigcup_{i=1}^n A_i\right)' = \bigcap_{i=1}^n A_i'.$$</p>`,
    hintEn: String.raw`In the induction step, group $\bigcup_{i=1}^{k+1} A_i = \left(\bigcup_{i=1}^k A_i\right) \cup A_{k+1}$, apply the 2-set De Morgan's Law (Theorem 1.26) FIRST, and then apply the Induction Hypothesis!`,
    hintZh: String.raw`归纳步核心技巧：将 $k+1$ 个集合的并集看作“前 $k$ 个集合的并集 $B = \bigcup_{i=1}^k A_i$”与“第 $k+1$ 个集合 $A_{k+1}$”这两个集合的并集，先用一次二元德摩根定律（定理 1.26），再代入归纳假设！`,
    answerShortEn: String.raw`Write $\left(\left(\bigcup_{i=1}^k A_i\right) \cup A_{k+1}\right)' = \left(\bigcup_{i=1}^k A_i\right)' \cap A_{k+1}'$ by Theorem 1.26, then apply IH.`,
    answerShortZh: String.raw`先拆成 $\left(\left(\bigcup_{i=1}^k A_i\right) \cup A_{k+1}\right)'$ 应用二元德摩根定律，再对第一项代入归纳假设。`,
    solutionEn: String.raw`<p>Let $P(n)$ be the statement $\left(\bigcup_{i=1}^n A_i\right)' = \bigcap_{i=1}^n A_i'$ for $n \ge 2$.</p>
    <ul>
      <li><strong>Base Step ($n = 2$):</strong> $(A_1 \cup A_2)' = A_1' \cap A_2'$ is true by Theorem 1.26(i).</li>
      <li><strong>Induction Step:</strong> Suppose $P(k)$ holds for some integer $k \ge 2$. Then for $k+1$ sets $A_1, \dots, A_{k+1} \subseteq U$, let $B = \bigcup_{i=1}^k A_i$. We have:
      $$\begin{aligned}
      \left(\bigcup_{i=1}^{k+1} A_i\right)' &= \left(\left(\bigcup_{i=1}^k A_i\right) \cup A_{k+1}\right)' = (B \cup A_{k+1})' \\
      &= B' \cap A_{k+1}' &&\text{(by Theorem 1.26(i) for 2 sets)} \\
      &= \left(\bigcup_{i=1}^k A_i\right)' \cap A_{k+1}' \\
      &= \left(\bigcap_{i=1}^k A_i'\right) \cap A_{k+1}' &&\text{(by Induction Hypothesis } P(k)\text{)} \\
      &= \bigcap_{i=1}^{k+1} A_i'.
      \end{aligned}$$
      Thus $P(k) \implies P(k+1)$. By Theorem 2.4 ($m=2$), $P(n)$ holds for all $n \ge 2$. $\square$</li>
    </ul>`,
    solutionZh: String.raw`<p>设 $P(n)$ 为命题“对任意子集 $A_1, \dots, A_n \subseteq U$，有 $\left(\bigcup_{i=1}^n A_i\right)' = \bigcap_{i=1}^n A_i'$”，$n \ge 2$。</p>
    <ul>
      <li><strong>奠基步（$n = 2$）：</strong> 当 $n = 2$ 时，$(A_1 \cup A_2)' = A_1' \cap A_2'$，由讲义定理 1.26(i) 知 $P(2)$ 成立。</li>
      <li><strong>归纳步：</strong> 假设对某个整数 $k \ge 2$ 命题 $P(k)$ 成立。对于 $k+1$ 个集合 $A_1, \dots, A_{k+1} \subseteq U$，记前 $k$ 个集合的并集为 $B = \bigcup_{i=1}^k A_i$，则：
      $$\begin{aligned}
      \left(\bigcup_{i=1}^{k+1} A_i\right)' &= \left(B \cup A_{k+1}\right)' \\
      &= B' \cap A_{k+1}' &&\text{（对集合 } B \text{ 和 } A_{k+1} \text{ 应用二元德摩根定律 1.26(i)）} \\
      &= \left(\bigcup_{i=1}^k A_i\right)' \cap A_{k+1}' \\
      &= \left(\bigcap_{i=1}^k A_i'\right) \cap A_{k+1}' &&\text{（由归纳假设 } P(k)\text{）} \\
      &= \bigcap_{i=1}^{k+1} A_i'.
      \end{aligned}$$
      因此 $P(k) \implies P(k+1)$。由定理 2.4（取 $m=2$），对所有整数 $n \ge 2$ 命题均成立。 $\square$</li>
    </ul>`
  },
  {
    id: "q-ch2-11",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Induction Fallacy Analysis (Strong Induction Trap)",
    sourceTagZh: "强归纳法经典伪证辨析：找出“a^n = 1 对所有非负整数成立”的漏洞",
    questionEn: String.raw`<p>Find the exact logical flaw in the following "proof" by strong induction that for any non-zero real number $a \neq 0$, $a^n = 1$ for all $n \in \mathbb{N}_0 = \{0, 1, 2, \dots\}$:</p>
    <p><em>"Base Step ($n=0$): $a^0 = 1$ is true. Induction Step: Fix $k \ge 0$ and assume $a^j = 1$ for all $0 \le j \le k$. Then for $n = k+1$, we can write $a^{k+1} = \frac{a^k \cdot a^k}{a^{k-1}} = \frac{1 \cdot 1}{1} = 1$. Hence $a^n = 1$ for all $n \in \mathbb{N}_0$."</em></p>`,
    questionZh: String.raw`<p>阅读以下使用强归纳法证明“对任意非零实数 $a \neq 0$ 及所有 $n \in \mathbb{N}_0 = \{0, 1, 2, \dots\}$，均有 $a^n = 1$”的伪证明，并指出其精确的逻辑漏洞：</p>
    <p><em>“奠基步（$n=0$）：$a^0 = 1$ 显然成立。归纳步：假设对某个 $k \ge 0$，当 $0 \le j \le k$ 时均有 $a^j = 1$。则当 $n = k+1$ 时，$a^{k+1} = \frac{a^k \cdot a^k}{a^{k-1}} = \frac{1 \cdot 1}{1} = 1$。因此对所有 $n \in \mathbb{N}_0$ 均有 $a^n = 1$。”</em></p>`,
    hintEn: String.raw`Check what happens to the exponent $k - 1$ in the denominator when $k = 0$!`,
    hintZh: String.raw`看看当 $k = 0$（从 $n=0$ 推 $n=1$）时，分母中的指数 $k - 1$ 变成了什么！`,
    answerShortEn: String.raw`When $k = 0$, $k - 1 = -1 \notin \{0, \dots, k\}$, so the induction hypothesis does NOT apply to $a^{-1}$!`,
    answerShortZh: String.raw`当 $k = 0$ 时，$k - 1 = -1 \notin \{0, \dots, k\}$，分母 $a^{-1}$ 超出了归纳假设范围，$P(0) \not\implies P(1)$！`,
    solutionEn: String.raw`<p><strong>The Flaw:</strong> The induction step uses the induction hypothesis on $j = k$ AND on $j = k - 1$. For $j = k - 1$ to belong to the range $0 \le j \le k$, we must have $k - 1 \ge 0$, i.e., <strong>$k \ge 1$</strong>!</p>
    <p>When $k = 0$ (trying to prove $P(1)$ from $P(0)$), the formula writes:
    $$a^1 = \frac{a^0 \cdot a^0}{a^{-1}},$$
    and claims $a^{-1} = 1$ by the induction hypothesis—which is completely invalid because $-1 \notin \mathbb{N}_0$! Since $P(1)$ was never verified as a separate base case, $P(0) \not\implies P(1)$ and the entire chain fails at the very first step.</p>`,
    solutionZh: String.raw`<p><strong>致命漏洞所在：</strong> 在归纳步的代数变形 $a^{k+1} = \frac{a^k \cdot a^k}{a^{k-1}}$ 中，分母调用了 $j = k - 1$ 时的归纳假设 $a^{k-1} = 1$。然而归纳假设的范围是 $0 \le j \le k$，要使 $k - 1 \ge 0$，必须要求 <strong>$k \ge 1$</strong>！</p>
    <p>当 $k = 0$（即试图从 $P(0)$ 推出 $P(1)$）时，分母变成了 $a^{0-1} = a^{-1}$，而 $-1 \notin \{0, \dots, k\}$，根本不在归纳假设的覆盖范围内！因此 $P(0) \not\implies P(1)$，多米诺骨牌在第一步就断掉了。（凡是在归纳步中同时用到 $k$ 和 $k-1$ 的证明，必须同时验证<strong>两个基例</strong> $P(0)$ 和 $P(1)$！）</p>`
  },
  {
    id: "q-ch2-12",
    type: "proof",
    difficulty: "easy",
    sourceTagEn: "Lecture Notes Page 19 Exercise (Conjugates by Induction)",
    sourceTagZh: "讲义第 19 页课后练习：用数学归纳法证明 n 个复数共轭的加乘性质",
    questionEn: String.raw`<p>Given that for any two complex numbers $z_1, z_2 \in \mathbb{C}$, $\overline{z_1 + z_2} = \bar{z}_1 + \bar{z}_2$ and $\overline{z_1 \cdot z_2} = \bar{z}_1 \cdot \bar{z}_2$, use mathematical induction to prove equations (3.4) and (3.5) on page 19 of the lecture notes for all integers $n \ge 2$:</p>
    <p>(a) $\overline{z_1 + z_2 + \dots + z_n} = \bar{z}_1 + \bar{z}_2 + \dots + \bar{z}_n$ &nbsp;&nbsp; (b) $\overline{z_1 \cdot z_2 \cdots z_n} = \bar{z}_1 \cdot \bar{z}_2 \cdots \bar{z}_n$</p>`,
    questionZh: String.raw`<p>已知对任意两个复数 $z_1, z_2 \in \mathbb{C}$，有 $\overline{z_1 + z_2} = \bar{z}_1 + \bar{z}_2$ 与 $\overline{z_1 \cdot z_2} = \bar{z}_1 \cdot \bar{z}_2$。完成讲义第 19 页底部的 Exercise：用数学归纳法证明对所有整数 $n \ge 2$ 及任意复数 $z_1, \dots, z_n \in \mathbb{C}$，式 (3.4) 与 (3.5) 成立：</p>
    <p>(a) $\overline{z_1 + z_2 + \dots + z_n} = \bar{z}_1 + \bar{z}_2 + \dots + \bar{z}_n$ &nbsp;&nbsp; (b) $\overline{z_1 \cdot z_2 \cdots z_n} = \bar{z}_1 \cdot \bar{z}_2 \cdots \bar{z}_n$</p>`,
    hintEn: String.raw`Exactly like Generalized De Morgan's Law: group the first $k$ terms as a single complex number $w = z_1 + \dots + z_k$, apply the $n=2$ property to $\overline{w + z_{k+1}}$, then apply the Induction Hypothesis to $\bar{w}$!`,
    hintZh: String.raw`与广义德摩根定律完全同构：把前 $k$ 个复数之和（或积）打包成一个复数 $w$，先对 $\overline{w + z_{k+1}}$ 用一次二元共轭性质，再对 $\bar{w}$ 代入归纳假设！`,
    answerShortEn: String.raw`Group $(z_1 + \dots + z_k) + z_{k+1}$, apply the 2-variable property, then apply the induction hypothesis.`,
    answerShortZh: String.raw`打包前 $k$ 项为 $(z_1 + \dots + z_k)$，先用二元共轭公式，再代入归纳假设。`,
    solutionEn: String.raw`<p><strong>(a)</strong> Let $P(n)$ be the statement $\overline{\sum_{i=1}^n z_i} = \sum_{i=1}^n \bar{z}_i$ for $n \ge 2$.</p>
    <ul>
      <li><strong>Base Step ($n=2$):</strong> For $z_1 = a_1+b_1i, z_2 = a_2+b_2i$, $\overline{z_1+z_2} = (a_1+a_2) - (b_1+b_2)i = (a_1-b_1i) + (a_2-b_2i) = \bar{z}_1 + \bar{z}_2$.</li>
      <li><strong>Induction Step:</strong> Assume $P(k)$ holds for some $k \ge 2$. For $k+1$ complex numbers, let $w = \sum_{i=1}^k z_i \in \mathbb{C}$. Then:
      $$\overline{\sum_{i=1}^{k+1} z_i} = \overline{w + z_{k+1}} \underset{n=2}{=} \bar{w} + \bar{z}_{k+1} \underset{\text{by IH}}{=} \left(\sum_{i=1}^k \bar{z}_i\right) + \bar{z}_{k+1} = \sum_{i=1}^{k+1} \bar{z}_i.$$
      By Theorem 2.4, (a) holds for all $n \ge 2$.</li>
    </ul>
    <p><strong>(b)</strong> Similarly, for $n=2$, $\overline{z_1 z_2} = (a_1 a_2 - b_1 b_2) - (a_1 b_2 + b_1 a_2)i = (a_1 - b_1 i)(a_2 - b_2 i) = \bar{z}_1 \bar{z}_2$. Assuming $\overline{\prod_{i=1}^k z_i} = \prod_{i=1}^k \bar{z}_i$ for some $k \ge 2$, we have:
    $$\overline{\prod_{i=1}^{k+1} z_i} = \overline{\left(\prod_{i=1}^k z_i\right) \cdot z_{k+1}} = \overline{\left(\prod_{i=1}^k z_i\right)} \cdot \bar{z}_{k+1} = \left(\prod_{i=1}^k \bar{z}_i\right)\bar{z}_{k+1} = \prod_{i=1}^{k+1} \bar{z}_i. \quad \square$$</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 设 $P(n)$ 为命题“$\overline{\sum_{i=1}^n z_i} = \sum_{i=1}^n \bar{z}_i$” $(n \ge 2)$。</p>
    <ul>
      <li><strong>奠基步（$n=2$）：</strong> 设 $z_1 = a_1+b_1i,\; z_2 = a_2+b_2i$，则 $\overline{z_1+z_2} = (a_1+a_2) - (b_1+b_2)i = (a_1-b_1i) + (a_2-b_2i) = \bar{z}_1 + \bar{z}_2$，成立。</li>
      <li><strong>归纳步：</strong> 假设对某个 $k \ge 2$ 命题 $P(k)$ 成立。当有 $k+1$ 个复数时，令 $w = \sum_{i=1}^k z_i \in \mathbb{C}$，则：
      $$\overline{\sum_{i=1}^{k+1} z_i} = \overline{w + z_{k+1}} \underset{n=2\text{ 基例}}{=} \bar{w} + \bar{z}_{k+1} \underset{\text{归纳假设}}{=} \left(\sum_{i=1}^k \bar{z}_i\right) + \bar{z}_{k+1} = \sum_{i=1}^{k+1} \bar{z}_i.$$
      由定理 2.4 知对所有 $n \ge 2$ 成立。</li>
    </ul>
    <p><strong>(b)</strong> 同理，当 $n=2$ 时由直接展开可得 $\overline{z_1 z_2} = \bar{z}_1 \bar{z}_2$。假设对某个 $k \ge 2$ 有 $\overline{\prod_{i=1}^k z_i} = \prod_{i=1}^k \bar{z}_i$，则当 $n = k+1$ 时：
    $$\overline{\prod_{i=1}^{k+1} z_i} = \overline{\left(\prod_{i=1}^k z_i\right) \cdot z_{k+1}} = \overline{\left(\prod_{i=1}^k z_i\right)} \cdot \bar{z}_{k+1} = \left(\prod_{i=1}^k \bar{z}_i\right)\bar{z}_{k+1} = \prod_{i=1}^{k+1} \bar{z}_i. \quad \square$$</p>`
  },
  {
    id: "q-ch2-feedback-1",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: String.raw`Adapted exercise: Induction with Explicit Integer Witnesses`,
    sourceTagZh: String.raw`改编例题：递推数列归纳与整数系数的明确构造`,
    questionEn: String.raw`<p>Let $u_0=0$, $u_1=1$, and $u_{n+2}=3u_{n+1}-u_n$ for $n\in\mathbb N_0$. Prove by induction that for every $n\in\mathbb N_0$ there exist integers $a_n,b_n$ such that $a_nu_{n+1}+b_nu_n=1.$ Give an explicit update rule for the coefficients and check it at $n=2$.</p>`,
    questionZh: String.raw`<p>设 $u_0=0$、$u_1=1$，且 $u_{n+2}=3u_{n+1}-u_n$（$n\in\mathbb N_0$）。用数学归纳法证明：对每个 $n\in\mathbb N_0$，都存在整数 $a_n,b_n$ 使 $a_nu_{n+1}+b_nu_n=1.$ 明确写出系数的递推规则，并在 $n=2$ 时验算。</p>`,
    hintEn: String.raw`Rearrange the recurrence as $u_k=3u_{k+1}-u_{k+2}$ and substitute this into the induction hypothesis.`,
    hintZh: String.raw`把递推式改写为 $u_k=3u_{k+1}-u_{k+2}$，再代入归纳假设。`,
    answerShortEn: String.raw`Take $(a_0,b_0)=(1,0)$ and $(a_{k+1},b_{k+1})=(-b_k,a_k+3b_k)$. At $n=2$, $-u_3+3u_2=-8+9=1$.`,
    answerShortZh: String.raw`取 $(a_0,b_0)=(1,0)$，再令 $(a_{k+1},b_{k+1})=(-b_k,a_k+3b_k)$；$n=2$ 时 $-u_3+3u_2=-8+9=1$。`,
    solutionEn: String.raw`<p><strong>Base Step ($n=0$):</strong> Choose $a_0=1$, $b_0=0$. Then $a_0u_1+b_0u_0=1\cdot1+0\cdot0=1$.</p><p><strong>Induction Step:</strong> Fix $k\ge0$ and assume integers $a_k,b_k$ satisfy the required equation. Using $u_k=3u_{k+1}-u_{k+2}$ gives $1=a_ku_{k+1}+b_k(3u_{k+1}-u_{k+2})=(-b_k)u_{k+2}+(a_k+3b_k)u_{k+1}.$ Set $a_{k+1}=-b_k$ and $b_{k+1}=a_k+3b_k$. Both are integers, so the required pair exists at $k+1$. Induction proves the claim for all $n\ge0$.</p><p><strong>Concrete check:</strong> The pairs begin $(1,0),(0,1),(-1,3)$, while $u_2=3$ and $u_3=8$. Thus $(-1)\cdot8+3\cdot3=1$. Writing down the new pair is the step that turns a possible rearrangement into a complete existence proof. $\square$</p>`,
    solutionZh: String.raw`<p><strong>奠基步（$n=0$）：</strong> 取 $a_0=1$、$b_0=0$，则 $a_0u_1+b_0u_0=1\cdot1+0\cdot0=1$。</p><p><strong>归纳步：</strong> 固定任意 $k\ge0$，假设已有整数 $a_k,b_k$ 满足等式。由 $u_k=3u_{k+1}-u_{k+2}$，$1=a_ku_{k+1}+b_k(3u_{k+1}-u_{k+2})=(-b_k)u_{k+2}+(a_k+3b_k)u_{k+1}.$ 于是明确取 $a_{k+1}=-b_k$、$b_{k+1}=a_k+3b_k$；二者仍为整数，故 $k+1$ 时所需的系数确实存在。由数学归纳法，结论对所有 $n\ge0$ 成立。</p><p><strong>数值验算：</strong> 系数对依次为 $(1,0),(0,1),(-1,3)$，而 $u_2=3$、$u_3=8$，所以 $(-1)\cdot8+3\cdot3=1$。把“下一组系数”明确写出来，才补全了存在性证明，而非只留下一个看起来可以重排的式子。 $\square$</p>`
  },
  {
    id: "q-ch2-feedback-2",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: String.raw`Adapted exercise: Inequality Induction & Sign Conditions`,
    sourceTagZh: String.raw`改编例题：不等式归纳与乘法的符号条件`,
    questionEn: String.raw`<p>(a) Fix a real number $x\ge-1$. Prove by induction that $(1+x)^n\ge1+nx\qquad\text{for every }n\in\mathbb N.$</p><p>(b) Explain where the bound on $x$ is used. Can it be removed? Give a counterexample if not.</p>`,
    questionZh: String.raw`<p>(a) 固定实数 $x\ge-1$，用数学归纳法证明 $(1+x)^n\ge1+nx\qquad\text{对所有 }n\in\mathbb N\text{ 成立。}$</p><p>(b) 指出 $x$ 的下界在证明的哪一步发挥作用。这个条件能否删去？若不能，给出反例。</p>`,
    hintEn: String.raw`Multiply the induction hypothesis by $1+x\ge0$, then keep the extra non-negative term $kx^2$.`,
    hintZh: String.raw`把归纳假设乘以 $1+x\ge0$，再观察多出来的一项 $kx^2$ 的符号。`,
    answerShortEn: String.raw`$(1+x)^{k+1}\ge(1+kx)(1+x)=1+(k+1)x+kx^2\ge1+(k+1)x$. Without the bound, $x=-4,n=3$ gives $-27<-11$.`,
    answerShortZh: String.raw`归纳步多出非负项 $kx^2$；下界不能删，例如 $x=-4,n=3$ 时左侧 $-27$，右侧 $-11$。`,
    solutionEn: String.raw`<p><strong>Base Step ($n=1$):</strong> Both sides equal $1+x$.</p><p><strong>Induction Step:</strong> Suppose $(1+x)^k\ge1+kx$ for an arbitrary integer $k\ge1$. Since $1+x\ge0$, multiplication preserves the inequality, including the endpoint $x=-1$ where the multiplier is zero. Therefore $ (1+x)^{k+1}\ge(1+kx)(1+x)=1+(k+1)x+kx^2\ge1+(k+1)x, $ because $kx^2\ge0$. By induction the inequality holds for every positive integer $n$.</p><p><strong>(b) The condition matters:</strong> If $x<-1$, the multiplier $1+x$ is negative and the displayed inequality cannot be preserved by the same step. The unrestricted statement is also false: take $x=-4$, $n=3$, giving $(1-4)^3=-27<1+3(-4)=-11$. Notice that the proof never needed $1+kx$ itself to be non-negative; only the multiplier had to be non-negative. $\square$</p>`,
    solutionZh: String.raw`<p><strong>奠基步（$n=1$）：</strong> 左右两侧都等于 $1+x$。</p><p><strong>归纳步：</strong> 固定任意整数 $k\ge1$，假设 $(1+x)^k\ge1+kx$。由于 $1+x\ge0$，两边乘以它仍保持不等号方向；端点 $x=-1$ 时乘数为 $0$，同样允许。因此 $ (1+x)^{k+1}\ge(1+kx)(1+x)=1+(k+1)x+kx^2\ge1+(k+1)x, $ 最后一步使用 $kx^2\ge0$。由数学归纳法，结论对所有正整数 $n$ 成立。</p><p><strong>(b) 条件不能直接删去：</strong> 当 $x<-1$ 时，乘数 $1+x$ 为负，上面的归纳步就不能保持原来的不等号方向。而删去条件后的命题确实为假：取 $x=-4$、$n=3$，有 $(1-4)^3=-27<1+3(-4)=-11$。注意，证明并不要求 $1+kx$ 本身非负；需要检查的是<strong>乘数</strong>的符号！ $\square$</p>`
  }
];

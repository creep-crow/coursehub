/* Course: j1ac | ch3_complex.js — registered via CourseHub.data("j1ac") */
CourseHub.data("j1ac").ch3 = {
  id: "ch3",
  number: "Chapter 3",
  titleEn: "Complex Numbers",
  titleZh: "第三章：复数与多项式方程",
  subtitleEn: "Algebraic, modulus-argument & exponential forms, De Moivre's Theorem, Euler's formula, trigonometric identities, n-th roots, polynomials with real/complex coefficients, Conjugate Root Theorem, and Argand diagram loci.",
  subtitleZh: "复数的三种表示法（代数、模与辐角、欧拉指数形式）、棣莫弗定理、三角恒等式推导、复数的 n 次方根、实/复系数多项式与共轭复根定理、以及阿甘特图几何轨迹。",
  examWeight: "2026–2027 新版讲义新增核心章（占讲义篇幅 25%；2017–26 旧版《代数与组合》未覆盖，新大纲必考计算、解方程、三角推导与多项式分解）",
  keyTakeaways: [
    {
      en: "For $z = a + bi$ ($a, b \\in \\mathbb{R}$), both $\\text{Re}(z) = a$ and $\\text{Im}(z) = b$ are REAL numbers ($\\text{Im}(z)$ does NOT contain $i$!). The conjugate $\\bar{z} = a - bi$ satisfies $z\\bar{z} = |z|^2 = a^2 + b^2$.",
      zh: "对复数 $z = a + bi$ $(a, b \\in \\mathbb{R})$，实部 $\\text{Re}(z) = a$ 与虚部 $\\text{Im}(z) = b$ 都是实数（虚部千万不能带 $i$！）。共轭复数 $\\bar{z} = a - bi$ 满足核心恒等式 $z\\bar{z} = |z|^2 = a^2 + b^2$。"
    },
    {
      en: "The principal argument $\\text{Arg}(z)$ MUST lie in $(-\\pi, \\pi]$. Always plot $z$ in the Argand diagram: if $z$ is in Quadrant 2 ($x<0, y>0$), add $\\pi$ to $\\arctan(y/x)$; if in Quadrant 3 ($x<0, y<0$), subtract $\\pi$.",
      zh: "主辐角 $\\text{Arg}(z)$ 的取值范围严格限定在 $(-\\pi, \\pi]$！由于 $\\arctan(y/x) \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ 只在一、四象限，点在第二象限（$x<0, y>0$）必须 $+\\pi$，第三象限（$x<0, y<0$）必须 $-\\pi$！"
    },
    {
      en: "De Moivre's Theorem $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$ expands $\\cos(n\\theta), \\sin(n\\theta)$ into powers, while Euler's identities $\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}, \\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$ linearize powers $\\cos^n\\theta, \\sin^n\\theta$ into multiple angles.",
      zh: "三角恒等式双向利器：① 求 $\\cos(n\\theta), \\sin(n\\theta)$ 展开式用棣莫弗定理 + 二项式定理比较实虚部；② 将高次幂 $\\cos^n\\theta, \\sin^n\\theta$ 降幂用欧拉公式 $\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2},\\; \\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$。"
    },
    {
      en: "For a polynomial $p(z)$ with REAL coefficients, non-real roots occur in conjugate pairs $a \\pm bi$, giving a real irreducible quadratic factor $(z-a)^2 + b^2 = z^2 - 2az + (a^2+b^2)$.",
      zh: "实系数多项式 $p(z)$ 的非实复根必成对共轭出现（$a \\pm bi$），且每一对共轭复根相乘必构成一个实系数不可约二次因式 $z^2 - 2az + (a^2+b^2)$（此结论对复系数多项式不成立！）。"
    }
  ],
  sections: [
    {
      id: "3.1",
      titleEn: "3.1–3.3 The Set of Complex Numbers, Arithmetic & Complex Conjugates",
      titleZh: "3.1–3.3 复数集扩充、代数四则运算与共轭复数",
      intuition: {
        en: String.raw`<p><strong>Why do we expand number sets $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}$?</strong> Each step is driven by equations that had no solution in the smaller set: $7+x=3$ forces $\mathbb{N} \to \mathbb{Z}$; $7x=3$ forces $\mathbb{Z} \to \mathbb{Q}$; $x^2=2$ forces $\mathbb{Q} \to \mathbb{R}$; and $x^2 = -1$ forces $\mathbb{R} \to \mathbb{C}$ by introducing $i^2 = -1$.</p>
        <p><strong>How to divide complex numbers without memorizing complicated formulas:</strong> Never memorize Equation (3.3)! Just multiply numerator and denominator by the <strong>complex conjugate $\bar{\beta} = c - di$</strong> of the denominator, because $(c+di)(c-di) = c^2 - d^2 i^2 = c^2 + d^2$ turns the denominator into a positive real number!</p>`,
        zh: String.raw`<p><strong>为什么人类不断扩充数系 $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}$？</strong> 每一次扩充都是为了解开在旧数集中无解的方程：$7+x=3 \implies \mathbb{Z}$；$7x=3 \implies \mathbb{Q}$；$x^2=2 \implies \mathbb{R}$；而为了解 $x^2+1=0$，我们引入虚数单位 $i^2=-1$ 得到复数集 $\mathbb{C}$。奇迹在于：到了 $\mathbb{C}$ 之后，<strong>任何复系数多项式方程都必然在 $\mathbb{C}$ 中有解（代数基本定理）</strong>，无需再向更高维扩充！</p>
        <p><strong>复数除法的直觉：</strong> 千万不要死记硬背讲义 (3.3) 的分式公式！做除法 $\frac{a+bi}{c+di}$ 时，就像初中“分母有理化”一样，上下同乘分母的<strong>共轭复数 $c-di$</strong>，利用平方差 $(c+di)(c-di) = c^2 - (di)^2 = c^2 + d^2$ 瞬间把分母变成实数！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 3.1–3.16 (Complex Numbers, Re/Im, Conjugate & Division)",
          labelZh: "定义 3.1–3.16（虚数单位、复数代数形式、实虚部、共轭与四则运算）",
          contentEn: String.raw`<ul>
            <li><strong>Imaginary Unit &amp; $\mathbb{C}$:</strong> $i^2 = -1$ and $(-i)^2 = -1$. Purely imaginary numbers are $\mathbb{R}i = \{bi : b \in \mathbb{R}\}$. The set of complex numbers is $\mathbb{C} = \{a + bi : a, b \in \mathbb{R}\}$ (algebraic form).</li>
            <li><strong>Equality (Def 3.4):</strong> $a + bi = c + di \iff a = c \text{ and } b = d$ (for $a,b,c,d \in \mathbb{R}$).</li>
            <li><strong>Real &amp; Imaginary Parts (Defs 3.9, 3.10):</strong> For $z = a + bi$, $\text{Re}(z) = a \in \mathbb{R}$ and $\text{Im}(z) = b \in \mathbb{R}$.</li>
            <li><strong>Addition, Subtraction &amp; Multiplication:</strong> $(a+bi) \pm (c+di) = (a \pm c) + (b \pm d)i$, and $(a+bi)(c+di) = (ac - bd) + (ad + bc)i$.</li>
            <li><strong>Complex Conjugate (Def 3.12) &amp; Quotient (Def 3.16):</strong> $\bar{z} = z^* = a - bi$. Note $z\bar{z} = a^2 + b^2 \in \mathbb{R}_{\ge 0}$. For $\beta = c + di \neq 0$:
            $$\frac{\alpha}{\beta} = \frac{\alpha\bar{\beta}}{\beta\bar{\beta}} = \frac{(a+bi)(c-di)}{c^2+d^2} = \left(\frac{ac+bd}{c^2+d^2}\right) + \left(\frac{bc-ad}{c^2+d^2}\right)i.$$</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>虚数单位与复数集 $\mathbb{C}$：</strong> $i^2 = -1$。纯虚数集记作 $\mathbb{R}i$；复数集 $\mathbb{C} = \{a + bi : a, b \in \mathbb{R}\}$，$a+bi$ 称为复数的<strong>代数形式（Algebraic form）</strong>，也可记作有序对 $(a,b)$。</li>
            <li><strong>复数相等（定义 3.4）：</strong> 设 $a,b,c,d \in \mathbb{R}$，则 $a + bi = c + di \iff a = c \text{ 且 } b = d$。</li>
            <li><strong>实部与虚部（定义 3.9, 3.10）：</strong> $\text{Re}(a+bi) = a \in \mathbb{R}$，$\text{Im}(a+bi) = b \in \mathbb{R}$。（<strong>⚠️ 易错警报：</strong> $\text{Im}(2+3i) = 3$，绝不是 $3i$！）</li>
            <li><strong>共轭复数（定义 3.12）与除法（定义 3.16）：</strong> $z = a+bi$ 的共轭记作 $\bar{z}$（或 $z^*$）$= a - bi$，满足 $z\bar{z} = a^2 + b^2$。当 $\beta = c+di \neq 0$ 时，$\frac{\alpha}{\beta} = \frac{\alpha\bar{\beta}}{\beta\bar{\beta}} = \frac{(ac+bd) + (bc-ad)i}{c^2+d^2}$。</li>
            <li><strong>共轭复数的五大核心性质（讲义第 19 页）：</strong>
              ① $\overline{(\bar{z})} = z$；② $\overline{z_1 + \dots + z_n} = \bar{z}_1 + \dots + \bar{z}_n$；③ $\overline{z_1 \cdots z_n} = \bar{z}_1 \cdots \bar{z}_n$；④ <strong>$z \in \mathbb{R} \iff \bar{z} = z$</strong>；⑤ <strong>$z \in \mathbb{R}i$（纯虚数）$\iff \bar{z} = -z$</strong>。</li>
          </ul>`,
          noteEn: String.raw`<strong>Three Exam Pitfalls:</strong> (1) $\text{Im}(a+bi) = b \in \mathbb{R}$ never carries $i$; (2) $\mathbb{C}$ is <em>not</em> an ordered field—writing $z_1 < z_2$ for non-real complex numbers is meaningless (only real quantities like $|z|, \text{Re}(z), \text{Im}(z)$ can be compared with $<$ or $\ge$); (3) before dividing by $\beta$, verify $\beta \neq 0$, and check complex division or square roots by multiplying back!`,
          noteZh: String.raw`<strong>⚠️ 三大考场高频失分雷区：</strong> ① 虚部 $\text{Im}(a+bi) = b \in \mathbb{R}$ 是实数，绝不能带 $i$；② 复数集 $\mathbb{C}$ 上<strong>不存在大小顺序</strong>，对非实复数写 $z_1 > z_2$ 或 $z > 0$ 毫无数学意义（只有模 $|z|$ 或实部、虚部才能比大小）；③ 除以 $\beta$ 前须确认 $\beta \neq 0$，做完复数除法或开平方后代回相乘验算只需 5 秒！`
        }
      ]
    },
    {
      id: "3.4",
      titleEn: "3.4–3.6 Argand Diagram, Modulus-Argument Form & Polar Operations",
      titleZh: "3.4–3.6 阿甘特图（复平面）、模与主辐角形式及极坐标乘除法",
      intuition: {
        en: String.raw`<p><strong>Geometric Meaning of Complex Multiplication:</strong> In algebraic form $a+bi$, addition is easy (vector addition), but multiplication $(ac-bd)+(ad+bc)i$ looks messy. In <strong>Modulus-Argument (Polar) form $z = r(\cos\theta + i\sin\theta)$</strong>, multiplication becomes breathtakingly simple: <strong>"Multiply the lengths (moduli), add the angles (arguments)!"</strong></p>
        <p><strong>The Quadrant Trap for $\text{Arg}(z) \in (-\pi, \pi]$:</strong> Your brain (or $\arctan(y/x)$) only gives an angle in $(-\frac{\pi}{2}, \frac{\pi}{2})$ (Right half-plane, Q1 &amp; Q4). If $x < 0$ (Left half-plane, Q2 &amp; Q3), $\frac{y}{x} = \frac{-y}{-x}$ has the exact same tangent as the opposite point! You MUST draw a quick sketch: if $z$ is in Q2 ($x<0, y>0$), add $\pi$; if $z$ is in Q3 ($x<0, y<0$), subtract $\pi$!</p>`,
        zh: String.raw`<p><strong>复数乘除法的几何本质——“模长相乘除，辐角相加减”：</strong> 在代数形式 $a+bi$ 下，加减法很直观（向量平移），但乘法 $(ac-bd)+(ad+bc)i$ 看不出几何意义。一旦切换到极坐标（模与辐角形式 $z = r(\cos\theta + i\sin\theta)$），复数乘法瞬间变成<strong>旋转与伸缩</strong>：乘以 $z_2$ 就是把长度放大 $r_2$ 倍，并逆时针旋转 $\theta_2$ 角！</p>
        <p><strong>⚠️ 必考防坑指南：主辐角 $\text{Arg}(z) \in (-\pi, \pi]$ 的象限修正法则！</strong><br/>
        为什么不能直接写 $\text{Arg}(x+yi) = \arctan(y/x)$？因为 $\tan(\theta+\pi) = \tan\theta$，反正切函数 $\arctan(y/x)$ 的值域只有 $(-\frac{\pi}{2}, \frac{\pi}{2})$（只能覆盖第一、四象限）！求主辐角必须<strong>先画阿甘特图看象限</strong>：</p>
        <ul>
          <li><strong>第一象限（$x>0, y>0$）与第四象限（$x>0, y<0$）：</strong> $\text{Arg}(z) = \arctan(y/x)$；</li>
          <li><strong>第二象限（$x<0, y>0$）：</strong> $\text{Arg}(z) = \arctan(y/x) + \pi \in (\frac{\pi}{2}, \pi)$；</li>
          <li><strong>第三象限（$x<0, y<0$）：</strong> $\text{Arg}(z) = \arctan(y/x) - \pi \in (-\pi, -\frac{\pi}{2})$；</li>
          <li><strong>负实轴（$x<0, y=0$）：</strong> $\text{Arg}(z) = \pi$（注意 $-\pi \notin (-\pi, \pi]$，左开右闭！）。</li>
        </ul>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definitions 3.20–3.22 & Propositions 3.24, 3.26 (Modulus, Principal Argument, Product & Quotient)",
          labelZh: "定义 3.20–3.22 与命题 3.24、3.26（模、主辐角与极坐标乘除法）",
          contentEn: String.raw`<ul>
            <li><strong>Modulus (Def 3.20):</strong> $|z| = \sqrt{x^2 + y^2} = \sqrt{z\bar{z}} \ge 0$, with $|z| = 0 \iff z = 0$.</li>
            <li><strong>Argument &amp; Principal Argument (Defs 3.21, 3.22):</strong> For $z = x + yi \neq 0$, $\theta = \arg(z)$ satisfies $x = |z|\cos\theta$ and $y = |z|\sin\theta$. The unique value in $(-\pi, \pi]$ is the <strong>principal value</strong> $\text{Arg}(z) \in (-\pi, \pi]$.</li>
            <li><strong>Product &amp; Quotient in Modulus-Argument Form (Props 3.24 &amp; 3.26):</strong> For $z_1 = r_1(\cos\theta_1 + i\sin\theta_1)$ and $z_2 = r_2(\cos\theta_2 + i\sin\theta_2) \neq 0$:
            $$z_1 z_2 = r_1 r_2\left(\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)\right), \qquad \frac{z_1}{z_2} = \frac{r_1}{r_2}\left(\cos(\theta_1 - \theta_2) + i\sin(\theta_1 - \theta_2)\right).$$
            Thus $|z_1 z_2| = |z_1||z_2|$, $|z_1/z_2| = |z_1|/|z_2|$, $\theta_1 + \theta_2$ is a value of $\arg(z_1 z_2)$, and $\theta_1 - \theta_2$ is a value of $\arg(z_1/z_2)$.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>模（Modulus, 定义 3.20）：</strong> $|z| = \sqrt{x^2 + y^2} = \sqrt{z\bar{z}} \ge 0$，代表复平面上点 $(x,y)$ 到原点的距离。</li>
            <li><strong>辐角与主辐角（定义 3.21, 3.22）：</strong> 满足 $x = |z|\cos\theta,\; y = |z|\sin\theta$ 的 $\theta$ 称为 $z$ 的辐角 $\arg(z)$（有无穷多个，相差 $2k\pi$）。其中唯一落在区间 <strong>$(-\pi, \pi]$</strong> 内的值称为<strong>主辐角（Principal value of argument）</strong>，记作 $\text{Arg}(z)$（首字母大写！）。</li>
            <li><strong>模与辐角形式下的乘除法（命题 3.24, 3.26）：</strong>
            $$|z_1 z_2| = |z_1||z_2|,\quad \arg(z_1 z_2) = \theta_1 + \theta_2; \qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|},\quad \arg\left(\frac{z_1}{z_2}\right) = \theta_1 - \theta_2.$$</li>
          </ul>`,
          noteEn: String.raw`Warning: Even if $\theta_1 = \text{Arg}(z_1)$ and $\theta_2 = \text{Arg}(z_2)$ are in $(-\pi, \pi]$, their sum $\theta_1 + \theta_2$ or difference $\theta_1 - \theta_2$ might fall outside $(-\pi, \pi]$! You must add or subtract $2k\pi$ to wrap the angle back into $(-\pi, \pi]$. Also remember: for any $r > 0$, $\text{Arg}(-r) = +\pi$ (never $-\pi$!), and $\text{Arg}(0)$ is undefined.`,
          noteZh: String.raw`⚠️ 高频陷阱：即便 $\theta_1 = \text{Arg}(z_1)$ 和 $\theta_2 = \text{Arg}(z_2)$ 都是主辐角，$\theta_1 \pm \theta_2$ 也可能超出 $(-\pi, \pi]$，必须加减 $2k\pi$ 拉回 $(-\pi, \pi]$！同时牢记两个边界：负实轴上（$r > 0$）主辐角为 <strong>$\text{Arg}(-r) = +\pi$</strong>（绝不能写 $-\pi$！），而原点 $z = 0$ 的辐角无定义。`
        }
      ]
    },
    {
      id: "3.7",
      titleEn: "3.7–3.10 De Moivre's Theorem, Euler's Formula & Trigonometric Identities",
      titleZh: "3.7–3.10 棣莫弗定理、欧拉公式与两类三角恒等式推导",
      intuition: {
        en: String.raw`<p><strong>Two Opposite Trigonometric Tasks — Never Confuse Which Method to Use!</strong></p>
        <ul>
          <li><strong>Task A (Multiple Angle $\to$ Powers, e.g., express $\cos(3\theta)$ in terms of $\cos\theta$, Section 3.9):</strong> Use <strong>De Moivre + Binomial Theorem</strong>! Write $\cos(n\theta) + i\sin(n\theta) = (\cos\theta + i\sin\theta)^n$, expand the RHS using $\binom{n}{k}$, and take the Real part for $\cos(n\theta)$ (or Imaginary part for $\sin(n\theta)$).</li>
          <li><strong>Task B (Powers $\to$ Multiple Angles, e.g., express $\cos^3\theta$ or $\sin^3\theta$ in terms of $\cos(k\theta), \sin(k\theta)$, Section 3.10):</strong> Use <strong>Euler's Exponential Identities</strong>! Substitute $\cos\theta = \frac{1}{2}(e^{i\theta} + e^{-i\theta})$ or $\sin\theta = \frac{1}{2i}(e^{i\theta} - e^{-i\theta})$, expand the power, and pair up $(e^{ik\theta} + e^{-ik\theta}) = 2\cos(k\theta)$ or $(e^{ik\theta} - e^{-ik\theta}) = 2i\sin(k\theta)$!</li>
        </ul>`,
        zh: String.raw`<p><strong>讲义 3.9 与 3.10 节的两大三角恒等式套路——方向相反，绝不混淆！</strong></p>
        <ul>
          <li><strong>题型 A（倍角化幂：把 $\cos(n\theta), \sin(n\theta)$ 表示为 $\cos\theta, \sin\theta$ 的多项式，3.9 节）：</strong> 用 <strong>棣莫弗定理 + 二项式定理</strong>！展开 $(\cos\theta + i\sin\theta)^n$，令实部等于 $\cos(n\theta)$，虚部等于 $\sin(n\theta)$。</li>
          <li><strong>题型 B（降幂线性化：把 $\cos^n\theta, \sin^n\theta$ 表示为 $\cos(k\theta), \sin(k\theta)$ 的线性组合，3.10 节）：</strong> 用 <strong>欧拉公式指数代换</strong>！代入 $\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$ 或 $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$，二项式展开后<strong>首尾对称配对</strong>，再用 $e^{ik\theta}+e^{-ik\theta} = 2\cos(k\theta)$ 和 $e^{ik\theta}-e^{-ik\theta} = 2i\sin(k\theta)$ 还原！</li>
        </ul>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Theorem 3.29 (De Moivre's Theorem), Euler's Formula & Trig Relations (3.14)–(3.15)",
          labelZh: "定理 3.29（棣莫弗定理）、欧拉公式与指数-三角互化公式 (3.14)–(3.15)",
          contentEn: String.raw`<ul>
            <li><strong>De Moivre's Theorem (Theorem 3.29 &amp; Corollary 3.31):</strong> For all $n \in \mathbb{N}$ and $\theta \in \mathbb{R}$:
            $$(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta), \qquad (\cos\theta + i\sin\theta)^{-n} = \cos(n\theta) - i\sin(n\theta).$$</li>
            <li><strong>Euler's Formula (Section 3.8):</strong> Via Maclaurin series of $\cos\theta, \sin\theta, e^x$, for all $\theta \in \mathbb{R}$:
            $$e^{i\theta} = \cos\theta + i\sin\theta, \qquad e^{-i\theta} = \cos\theta - i\sin\theta.$$
            Thus any $z \in \mathbb{C}$ has three forms: $z = a + bi = r(\cos\theta + i\sin\theta) = re^{i\theta}$.</li>
            <li><strong>Euler's Trigonometric Identities (Section 3.10, Eqs 3.14 &amp; 3.15):</strong> For all $\theta \in \mathbb{R}$ and $n \in \mathbb{N}$:
            $$\cos(n\theta) = \frac{1}{2}\left(e^{in\theta} + e^{-in\theta}\right), \qquad \sin(n\theta) = \frac{1}{2i}\left(e^{in\theta} - e^{-in\theta}\right).$$</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>棣莫弗定理（Theorem 3.29 与推论 3.31）：</strong> 对任意 $n \in \mathbb{N}$ 及 $\theta \in \mathbb{R}$：
            $$(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta), \qquad (\cos\theta + i\sin\theta)^{-n} = \cos(n\theta) - i\sin(n\theta).$$</li>
            <li><strong>欧拉公式（Euler's Formula, 3.8 节）：</strong> 利用麦克劳林级数可得 $e^{i\theta} = \cos\theta + i\sin\theta$。从而复数有三种等价形式：<strong>代数形式 $a+bi$</strong>、<strong>模与辐角形式 $r(\cos\theta+i\sin\theta)$</strong>、<strong>指数形式 $re^{i\theta}$</strong>。</li>
            <li><strong>欧拉三角转换公式（3.10 节式 3.14, 3.15）：</strong>
            $$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \quad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}; \qquad \cos(n\theta) = \frac{e^{in\theta} + e^{-in\theta}}{2}, \quad \sin(n\theta) = \frac{e^{in\theta} - e^{-in\theta}}{2i}.$$</li>
          </ul>`,
          noteEn: String.raw`<strong>Sign &amp; Denominator Warning:</strong> In $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$, the denominator is <strong>$2i$</strong> (not $2$!). When raising $\sin\theta$ to the $n$-th power, compute $(2i)^n$ carefully—e.g. $(2i)^3 = -8i$ and $(2i)^4 = +16$—and check your final identity at a special angle like $\theta = \frac{\pi}{2}$ or $\frac{\pi}{6}$!`,
          noteZh: String.raw`<strong>⚠️ 分母 $2i$ 符号警报：</strong> 正弦的欧拉公式分母是 <strong>$2i$</strong>（千万别漏写 $i$！）。展开 $\sin^n\theta$ 时务必算准 $(2i)^n$ 的正负号（如 $(2i)^2 = -4,\; (2i)^3 = -8i,\; (2i)^4 = +16$），算完后顺手代入 $\theta = \frac{\pi}{2}$ 或 $\frac{\pi}{6}$ 即可一秒验算系数！`
        }
      ]
    },
    {
      id: "3.11",
      titleEn: "3.11–3.17 n-th Roots, Polynomials, Conjugate Root Theorem & Argand Loci",
      titleZh: "3.11–3.17 复数的 n 次方根、实/复系数多项式、共轭复根定理与复平面轨迹",
      intuition: {
        en: String.raw`<p><strong>Why does every non-zero complex number have $n$ distinct $n$-th roots?</strong> When solving $w^n = z = re^{i\theta}$, the angle $\theta$ is equivalent to $\theta + 2k\pi$ for any integer $k$. Dividing the angle by $n$ gives $\phi_k = \frac{\theta + 2k\pi}{n}$. For $k = 0, 1, \dots, n-1$, these $n$ angles are spaced $\frac{2\pi}{n}$ apart around the circle of radius $r^{1/n}$, forming the vertices of a regular $n$-gon!</p>
        <p><strong>How to solve a degree-4 real polynomial when given one complex root $a+bi$:</strong></p>
        <ol>
          <li>By <strong>Theorem 3.43 (Conjugate Root Theorem)</strong>, since $p(z)$ has real coefficients, its conjugate $a-bi$ is automatically a second root!</li>
          <li>By <strong>Corollary 3.45</strong>, multiply the two conjugate factors together to get a real quadratic factor: $(z - (a+bi))(z - (a-bi)) = (z-a)^2 + b^2 = z^2 - 2az + (a^2+b^2)$.</li>
          <li>Divide $p(z)$ by $z^2 - 2az + (a^2+b^2)$ to get the remaining quadratic $t(z)$, and solve $t(z) = 0$!</li>
        </ol>`,
        zh: String.raw`<p><strong>复数开 $n$ 次方的几何图像：</strong> 任何非零复数 $z = re^{i\theta} \neq 0$ 都恰有 <strong>$n$ 个互不相同的 $n$ 次方根</strong>！它们的模长全都是 $r^{1/n}$，辐角依次为 $\frac{\theta + 2k\pi}{n}$ $(k=0,1,\dots,n-1)$，在阿甘特图上均匀分布在半径为 $r^{1/n}$ 的圆周上，构成一个<strong>内接正 $n$ 边形的顶点</strong>。</p>
        <p><strong>🔥 必考大题三步曲：已知实系数四次方程 $p(z)=0$ 的一个复根 $a+bi$，求其余所有根：</strong></p>
        <ol>
          <li><strong>由定理 3.43（共轭复根定理）：</strong> 指出因 $p(z)$ 系数全为实数，故共轭复数 $\bar{z} = a - bi$ 必为另一个根；</li>
          <li><strong>由推论 3.45（构造实不可约二次因式）：</strong> 将这对共轭复根拼成二次因式 $(z - a - bi)(z - a + bi) = (z - a)^2 + b^2 = z^2 - 2az + (a^2 + b^2)$；</li>
          <li><strong>多项式长除法 / 待定系数法：</strong> 用 $p(z)$ 除以该二次因式得到另一个二次商式 $t(z)$，解 $t(z)=0$ 即得剩余两根！</li>
        </ol>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Section 3.11 ($n$-th Roots) & Theorems 3.42, 3.43, Corollary 3.45, Theorems 3.47–3.52 (Polynomials)",
          labelZh: "3.11 节（n 次方根公式）与定理 3.42–3.52（因式定理、共轭复根定理与代数基本定理）",
          contentEn: String.raw`<ul>
            <li><strong>$n$-th Roots Formula (Section 3.11):</strong> For $z = r(\cos\theta + i\sin\theta) = re^{i\theta} \neq 0$, the $n$ distinct $n$-th roots ($w^n = z$) are given by:
            $$w_k = r^{1/n}\left(\cos\left(\frac{\theta + 2k\pi}{n}\right) + i\sin\left(\frac{\theta + 2k\pi}{n}\right)\right) = r^{1/n} e^{i\left(\frac{\theta + 2k\pi}{n}\right)}, \quad k = 0, 1, \dots, n-1.$$</li>
            <li><strong>Factor Theorem (Theorem 3.42):</strong> $\alpha \in \mathbb{C}$ is a root of $p(z) = 0 \iff (z - \alpha)$ is a factor of $p(z)$.</li>
            <li><strong>Conjugate Root Theorem (Theorem 3.43) &amp; Corollary 3.45:</strong> If $p(z) = \sum_{k=0}^n a_k z^k$ has <strong>real coefficients</strong> ($a_k \in \mathbb{R}$), then $p(a+bi) = 0 \iff p(a-bi) = 0$. Moreover, $a+bi$ ($b \neq 0$) is a non-real root iff the <strong>real irreducible quadratic</strong> $z^2 - 2az + (a^2 + b^2)$ is a factor of $p(z)$.</li>
            <li><strong>Odd Degree Real Polynomials (Corollary 3.50):</strong> Any polynomial $p(z)$ with real coefficients of <strong>odd degree $n$</strong> has at least one real root (since non-real roots come in conjugate pairs).</li>
            <li><strong>Fundamental Theorem of Algebra (Theorem 3.52):</strong> Every polynomial of degree $n \ge 1$ with complex coefficients has at least one root in $\mathbb{C}$ (and factors into $n$ complex linear factors, counting multiplicities $\sum_{i=1}^r m_i = n$).</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>复数的 $n$ 次方根公式（3.11 节）：</strong> 设 $z = re^{i\theta} \neq 0$，则 $z$ 的 $n$ 个互异 $n$ 次方根为：
            $$w_k = r^{1/n}\left(\cos\left(\frac{\theta + 2k\pi}{n}\right) + i\sin\left(\frac{\theta + 2k\pi}{n}\right)\right), \quad k = 0, 1, 2, \dots, n-1.$$</li>
            <li><strong>因式定理（定理 3.42）：</strong> $\alpha$ 是 $p(z)=0$ 的根 $\iff (z-\alpha) \mid p(z)$。</li>
            <li><strong>实系数多项式共轭复根定理（定理 3.43）与推论 3.45：</strong> 若 $p(z)$ 为<strong>实系数</strong>多项式，则 $p(a+bi)=0 \iff p(a-bi)=0$（证明只需对 $p(z)=0$ 两边取共轭：$\overline{p(z)} = p(\bar{z}) = 0$）。且非实复数 $a+bi$ $(b\neq 0)$ 是 $p(z)=0$ 的根当且仅当<strong>实不可约二次式 $z^2 - 2az + a^2 + b^2$</strong> 整除 $p(z)$。</li>
            <li><strong>奇数次实系数多项式（推论 3.50）：</strong> 任何奇数次实系数多项式必有至少一个实根（因为非实根成双成对出现）。</li>
            <li><strong>阿甘特图中的圆与不等式（3.17 节定理 3.53–3.60）：</strong> $|\alpha - \beta|$ 表示复平面上两点间的距离；$|z - z_0| = \alpha$ $(\alpha > 0)$ 表示以 $z_0$ 为圆心、$\alpha$ 为半径的圆；$|z - z_0| < \alpha$ 为圆内部（虚线边界）；$|z - z_0| > \alpha$ 为圆外部。</li>
          </ul>`,
          noteEn: String.raw`<strong>Completeness &amp; Hypothesis Checklist:</strong> (1) Every $z \neq 0$ has <strong>all $n$ distinct $n$-th roots</strong> ($k = 0, 1, \dots, n-1$)—giving only the $k=0$ root loses most of the marks! (2) Whenever you deduce that $\bar{\alpha}$ is a root of $p(z)=0$, you <em>must</em> explicitly state <strong>"since $p(z)$ has real coefficients"</strong> (Theorem 3.43 fails for complex-coefficient polynomials, Remark 3.44).`,
          noteZh: String.raw`<strong>⚠️ 解的完整性与定理前提自检：</strong> ① 任何非零复数开 $n$ 次方都<strong>必须完整写出 $k = 0, 1, \dots, n-1$ 共 $n$ 个互异根</strong>，只写 $k=0$ 一个根会丢掉绝大部分步骤分；② 每次调用定理 3.43 由根 $\alpha$ 推出共轭根 $\bar{\alpha}$ 时，卷面上<strong>必须写明“因为 $p(z)$ 系数全为实数（real coefficients）”</strong>（复系数多项式不满足共轭复根定理，见讲义注记 3.44）。`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "lec-3-1",
      sourceEn: "Lecture Notes Example 3.18 (Division, Conjugate Equations & Complex Square Roots)",
      sourceZh: "讲义例题 3.18 完整解答（复数除法、含共轭的复方程与代数法开平方）",
      questionEn: String.raw`<p>Solve all three parts of <strong>Example 3.18 (p. 19)</strong> in the lecture notes:</p>
      <ol>
        <li>Calculate $\frac{(2 + 3i) \cdot (3 - 4i)}{1 - 5i}$.</li>
        <li>Find all the solutions of the equation $z\bar{z} - 2i\bar{z} - 7 + 4i = 0$.</li>
        <li>By writing $\alpha = a + bi$, with $a, b \in \mathbb{R}$, find all the complex numbers $\alpha$ such that $\alpha^2 = 3 - 4i$.</li>
      </ol>`,
      questionZh: String.raw`<p>完整解答讲义第 19 页未给出答案的 <strong>例 3.18</strong> 的全部三道小题：</p>
      <ol>
        <li>计算 $\frac{(2 + 3i) \cdot (3 - 4i)}{1 - 5i}$。</li>
        <li>求复数方程 $z\bar{z} - 2i\bar{z} - 7 + 4i = 0$ 的所有解 $z \in \mathbb{C}$。</li>
        <li>通过设 $\alpha = a + bi$ $(a, b \in \mathbb{R})$，求出满足 $\alpha^2 = 3 - 4i$ 的所有复数 $\alpha$。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>1.</strong> First multiply the numerator: $(2 + 3i)(3 - 4i) = (6 + 12) + (-8 + 9)i = 18 + i$. Now divide by $1 - 5i$ by multiplying top and bottom by its conjugate $1 + 5i$:
      $$\frac{18 + i}{1 - 5i} = \frac{(18 + i)(1 + 5i)}{1^2 + (-5)^2} = \frac{(18 - 5) + (90 + 1)i}{26} = \frac{13 + 91i}{26} = \frac{1}{2} + \frac{7}{2}i.$$</p>
      <p><strong>2.</strong> Let $z = x + yi$ with $x, y \in \mathbb{R}$. Then $\bar{z} = x - yi$ and $z\bar{z} = x^2 + y^2$. Substitute into the equation:
      $$(x^2 + y^2) - 2i(x - yi) - 7 + 4i = 0 \implies (x^2 + y^2 - 2y - 7) + (-2x + 4)i = 0.$$
      Equating the real and imaginary parts to $0$:
      <ul>
        <li>Imaginary part: $-2x + 4 = 0 \implies x = 2$.</li>
        <li>Real part: $2^2 + y^2 - 2y - 7 = 0 \implies y^2 - 2y - 3 = 0 \implies (y - 3)(y + 1) = 0 \implies y = 3 \text{ or } y = -1$.</li>
      </ul>
      Hence the solutions are <strong>$z = 2 + 3i$</strong> and <strong>$z = 2 - i$</strong>.</p>
      <p><strong>3.</strong> Let $\alpha = a + bi$ ($a, b \in \mathbb{R}$). Then $\alpha^2 = (a^2 - b^2) + 2abi = 3 - 4i$. Equating real and imaginary parts gives:
      $$\begin{cases} a^2 - b^2 = 3 \\ 2ab = -4 \implies b = -\frac{2}{a} \end{cases}$$
      Substitute $b = -2/a$ into the first equation:
      $$a^2 - \frac{4}{a^2} = 3 \implies a^4 - 3a^2 - 4 = 0 \implies (a^2 - 4)(a^2 + 1) = 0.$$
      Since $a \in \mathbb{R}$, $a^2 + 1 \neq 0$, so $a^2 = 4 \implies a = 2$ (giving $b = -1$) or $a = -2$ (giving $b = 1$).<br/>
      Hence the solutions are <strong>$\alpha = 2 - i$</strong> and <strong>$\alpha = -2 + i$</strong> (i.e. $\alpha = \pm(2 - i)$).</p>
    <p><strong>Conditions and completeness:</strong> In part 3, $ab=-2$ ensures $a\ne0$, so dividing by $a$ is legitimate. The two candidates satisfy $(2-i)^2=(-2+i)^2=3-4i$. In part 2, substituting $z=2+3i$ gives $13+(-6-4i)-7+4i=0$, while $z=2-i$ gives $5+(2-4i)-7+4i=0$. Conversely, every solution must have $x=2$ and $y\in\{3,-1\}$, so these checks confirm all solutions, not just some examples.</p>`,
      solutionZh: String.raw`<p><strong>1.</strong> 先计算分子乘积：$(2 + 3i)(3 - 4i) = 6 - 8i + 9i - 12i^2 = 18 + i$。再上下同乘分母的共轭复数 $1 + 5i$：
      $$\frac{18 + i}{1 - 5i} = \frac{(18 + i)(1 + 5i)}{1^2 + (-5)^2} = \frac{(18 - 5) + (90 + 1)i}{26} = \frac{13 + 91i}{26} = \frac{1}{2} + \frac{7}{2}i.$$</p>
      <p><strong>2.</strong> 设 $z = x + yi$ $(x, y \in \mathbb{R})$，则 $\bar{z} = x - yi$，$z\bar{z} = x^2 + y^2$。代入原方程整理实部与虚部：
      $$(x^2 + y^2) - 2i(x - yi) - 7 + 4i = 0 \implies (x^2 + y^2 - 2y - 7) + (-2x + 4)i = 0.$$
      由复数相等充要条件（实部、虚部分别为 0）：
      <ul>
        <li>虚部：$-2x + 4 = 0 \implies x = 2$；</li>
        <li>实部：将 $x = 2$ 代入得 $4 + y^2 - 2y - 7 = 0 \implies y^2 - 2y - 3 = 0 \implies (y - 3)(y + 1) = 0 \implies y = 3 \text{ 或 } y = -1$。</li>
      </ul>
      因此方程的全部解为 <strong>$z = 2 + 3i$</strong> 或 <strong>$z = 2 - i$</strong>。</p>
      <p><strong>3.</strong> 设 $\alpha = a + bi$ $(a, b \in \mathbb{R})$，平方得 $(a^2 - b^2) + 2abi = 3 - 4i$。比较实部与虚部：
      $$a^2 - b^2 = 3, \qquad 2ab = -4 \implies b = -\frac{2}{a}.$$
      代入第一式得 $a^2 - \frac{4}{a^2} = 3 \implies a^4 - 3a^2 - 4 = 0 \implies (a^2 - 4)(a^2 + 1) = 0$。<br/>
      因为 $a \in \mathbb{R}$，必有 $a^2 = 4 \implies a = \pm 2$，对应 $b = -\frac{2}{a} = \mp 1$。故全部解为 <strong>$\alpha = 2 - i$</strong> 与 <strong>$\alpha = -2 + i$</strong>。</p>
    <p><strong>条件检查与“全部解”：</strong> 第 3 问中 $ab=-2$ 已经保证 $a\ne0$，因此除以 $a$ 合法。验算得到 $(2-i)^2=(-2+i)^2=3-4i$。第 2 问代入 $z=2+3i$ 时，原式为 $13+(-6-4i)-7+4i=0$；代入 $z=2-i$ 时为 $5+(2-4i)-7+4i=0$。另一方面，任何解都必须满足 $x=2$、$y\in\{3,-1\}$，所以这里既证明了候选值确实是解，也说明没有漏解。</p>`,
      keyPointEn: String.raw`Shortcut for finding square roots of $c + di$: besides $a^2 - b^2 = c$, we also know $a^2 + b^2 = |\alpha^2| = \sqrt{c^2 + d^2}$! Adding the two equations immediately gives $2a^2 = c + \sqrt{c^2+d^2}$!`,
      keyPointZh: String.raw`⚡ 秒杀复数开平方技巧：除了 $a^2 - b^2 = 3$，直接取模可得 $a^2 + b^2 = |3 - 4i| = 5$！两式相加秒得 $2a^2 = 8 \implies a^2 = 4, b^2 = 1$，再由 $2ab = -4 < 0$ 知 $a, b$ 异号，根本不需要解四次方程！`
    },
    {
      id: "lec-3-2",
      sourceEn: "Lecture Notes Examples 3.23, 3.25, 3.27 & 3.32 (Modulus & Principal Argument)",
      sourceZh: "讲义例题 3.23、3.25、3.27 与 3.32 完整解答（主辐角象限修正与乘除主辐角折叠）",
      questionEn: String.raw`<p><strong>(a) Example 3.23:</strong> Calculate $|z|$ and $\text{Arg}(z)$ for $z = 2+i,\; 2-i,\; -2+i,\; -2-i$.</p>
      <p><strong>(b) Examples 3.25 &amp; 3.27:</strong> For $z_1 = 2(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3})$ and $z_2 = 3(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4})$, find $|z_1 z_2|$ and $\text{Arg}(z_1 z_2)$, and for $z_3 = 3(\cos(-\frac{3\pi}{4}) + i\sin(-\frac{3\pi}{4}))$, find $|z_1/z_3|$ and $\text{Arg}(z_1/z_3)$.</p>
      <p><strong>(c) Example 3.32:</strong> Write $z = \frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}i$ and $z = \frac{\sqrt{3}}{2} - \frac{1}{2}i$ in modulus-argument and exponential forms.</p>`,
      questionZh: String.raw`<p><strong>(a) 讲义例 3.23：</strong> 分别求 $z = 2+i,\; 2-i,\; -2+i,\; -2-i$ 的模 $|z|$ 与主辐角 $\text{Arg}(z)$。</p>
      <p><strong>(b) 讲义例 3.25 &amp; 3.27：</strong> 设 $z_1 = 2(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3})$，$z_2 = 3(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4})$，求 $|z_1 z_2|$ 与 $\text{Arg}(z_1 z_2)$；若 $z_3 = 3(\cos(-\frac{3\pi}{4}) + i\sin(-\frac{3\pi}{4}))$，求 $|z_1/z_3|$ 与 $\text{Arg}(z_1/z_3)$。</p>
      <p><strong>(c) 讲义例 3.32：</strong> 将 $z = \frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}i$ 与 $z = \frac{\sqrt{3}}{2} - \frac{1}{2}i$ 化为模-辐角形式与指数形式。</p>`,
      solutionEn: String.raw`<p><strong>(a) Example 3.23:</strong> All four have modulus $|z| = \sqrt{(\pm 2)^2 + (\pm 1)^2} = \sqrt{5}$. Let $\alpha = \arctan\left(\frac{1}{2}\right) \in (0, \frac{\pi}{2})$:</p>
      <ul>
        <li>$z = 2 + i$ (Quadrant 1): $\text{Arg}(2+i) = \arctan(1/2) = \alpha$.</li>
        <li>$z = 2 - i$ (Quadrant 4): $\text{Arg}(2-i) = \arctan(-1/2) = -\alpha$.</li>
        <li>$z = -2 + i$ (Quadrant 2, $x<0, y>0$): $\text{Arg}(-2+i) = \arctan(-1/2) + \pi = \pi - \alpha$.</li>
        <li>$z = -2 - i$ (Quadrant 3, $x<0, y<0$): $\text{Arg}(-2-i) = \arctan(1/2) - \pi = \alpha - \pi$.</li>
      </ul>
      <p><strong>(b) Examples 3.25 &amp; 3.27:</strong></p>
      <ul>
        <li>$|z_1 z_2| = 2 \times 3 = 6$. Sum of arguments: $\theta_1 + \theta_2 = \frac{\pi}{3} + \frac{3\pi}{4} = \frac{13\pi}{12} > \pi$ (outside $(-\pi, \pi]$!). Subtract $2\pi$: $\text{Arg}(z_1 z_2) = \frac{13\pi}{12} - 2\pi = -\frac{11\pi}{12}$.</li>
        <li>$|z_1 / z_3| = \frac{2}{3}$. Difference of arguments: $\frac{\pi}{3} - \left(-\frac{3\pi}{4}\right) = \frac{13\pi}{12} > \pi$. Subtract $2\pi$: $\text{Arg}(z_1 / z_3) = -\frac{11\pi}{12}$.</li>
      </ul>
      <p><strong>(c) Example 3.32:</strong></p>
      <ul>
        <li>$\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}i = 1\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right) = e^{i\pi/4}$.</li>
        <li>$\frac{\sqrt{3}}{2} - \frac{1}{2}i = 1\left(\cos\left(-\frac{\pi}{6}\right) + i\sin\left(-\frac{\pi}{6}\right)\right) = e^{-i\pi/6}$.</li>
      </ul>
    <p><strong>Quick consistency check:</strong> $-11\pi/12$ lies in the third quadrant, so its sine and cosine are both negative. In fact $z_1=1+\sqrt3i$ and $z_2=(-3+3i)/\sqrt2$, giving $z_1z_2=(-3-3\sqrt3)/\sqrt2+i(3-3\sqrt3)/\sqrt2$, whose real and imaginary parts are both negative. Thus the adjusted argument has the correct quadrant. Under the convention $(-\pi,\pi]$, a negative real number has principal argument $\pi$, not $-\pi$.</p>`,
      solutionZh: String.raw`<p><strong>(a) 例 3.23：</strong> 四个复数的模均为 $|z| = \sqrt{(\pm 2)^2 + (\pm 1)^2} = \sqrt{5}$。记锐角 $\alpha = \arctan(1/2) \in (0, \frac{\pi}{2})$：</p>
      <ul>
        <li>$2 + i$（第一象限）：$\text{Arg}(2+i) = \arctan(1/2) = \alpha$；</li>
        <li>$2 - i$（第四象限）：$\text{Arg}(2-i) = \arctan(-1/2) = -\alpha$；</li>
        <li>$-2 + i$（第二象限，$x<0, y>0$，加 $\pi$）：$\text{Arg}(-2+i) = \arctan(-1/2) + \pi = \pi - \alpha$；</li>
        <li>$-2 - i$（第三象限，$x<0, y<0$，减 $\pi$）：$\text{Arg}(-2-i) = \arctan(1/2) - \pi = \alpha - \pi$。</li>
      </ul>
      <p><strong>(b) 例 3.25 与 3.27（超出 $(-\pi, \pi]$ 时的折叠修正）：</strong></p>
      <ul>
        <li>$|z_1 z_2| = 2 \times 3 = 6$。辐角之和为 $\frac{\pi}{3} + \frac{3\pi}{4} = \frac{13\pi}{12} > \pi$，超出了 $(-\pi, \pi]$！减去 $2\pi$ 得主辐角：<strong>$\text{Arg}(z_1 z_2) = \frac{13\pi}{12} - 2\pi = -\frac{11\pi}{12}$</strong>。</li>
        <li>$|z_1 / z_3| = \frac{2}{3}$。辐角之差为 $\frac{\pi}{3} - (-\frac{3\pi}{4}) = \frac{13\pi}{12} > \pi$，同样减去 $2\pi$ 得：<strong>$\text{Arg}(z_1 / z_3) = -\frac{11\pi}{12}$</strong>。</li>
      </ul>
      <p><strong>(c) 例 3.32：</strong></p>
      <ul>
        <li>$z = \frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}i = \cos\left(\frac{\pi}{4}\right) + i\sin\left(\frac{\pi}{4}\right) = e^{i\pi/4}$；</li>
        <li>$z = \frac{\sqrt{3}}{2} - \frac{1}{2}i = \cos\left(-\frac{\pi}{6}\right) + i\sin\left(-\frac{\pi}{6}\right) = e^{-i\pi/6}$。</li>
      </ul>
    <p><strong>象限快速验算：</strong> $-11\pi/12$ 落在第三象限，正弦、余弦均为负。将 $z_1=1+\sqrt3i$、$z_2=(-3+3i)/\sqrt2$ 相乘，得到 $z_1z_2=(-3-3\sqrt3)/\sqrt2+i(3-3\sqrt3)/\sqrt2$，实部与虚部确实都小于 $0$，与调整后的辐角一致。还要记住：本课程主辐角取 $(-\pi,\pi]$，所以负实数的主辐角写 $\pi$，不写 $-\pi$。</p>`,
      keyPointEn: String.raw`Always check at the very end of any $\text{Arg}(z)$ calculation: is my final answer strictly greater than $-\pi$ and $\le \pi$?`,
      keyPointZh: String.raw`考场自检口诀：凡是题目问大写的 $\text{Arg}(z)$，算出角度后必须做最后一步检查——它是否满足 $-\pi < \theta \le \pi$？若超出则加减 $2k\pi$！`
    },
    {
      id: "lec-3-3",
      sourceEn: "Lecture Notes Examples 3.33, 3.34 & 3.36 (Trig Identities & 5th Roots)",
      sourceZh: "讲义例题 3.33、3.34 与 3.36 完整解答（三倍角公式、三次幂线性化与五次方根）",
      questionEn: String.raw`<p>Solve the following unworked examples from Sections 3.9–3.11 of the lecture notes:</p>
      <ol>
        <li><strong>Example 3.33 (p. 26):</strong> Establish that $\cos(3\theta) = 4\cos^3(\theta) - 3\cos(\theta)$.</li>
        <li><strong>Example 3.34 (p. 27):</strong> Write $\sin^3(\theta)$ in terms of cosines or sines of multiples of $\theta$.</li>
        <li><strong>Example 3.36 (p. 29):</strong> Find all the fifth roots of $z = 16\sqrt{3} + 16i$.</li>
      </ol>`,
      questionZh: String.raw`<p>完整解答讲义第 26–29 页未给出答案的三个典型例题：</p>
      <ol>
        <li><strong>例 3.33（第 26 页）：</strong> 利用棣莫弗定理与二项式定理证明 $\cos(3\theta) = 4\cos^3(\theta) - 3\cos(\theta)$。</li>
        <li><strong>例 3.34（第 27 页）：</strong> 利用欧拉公式将 $\sin^3(\theta)$ 表示为 $\theta$ 的倍角正弦/余弦的线性组合。</li>
        <li><strong>例 3.36（第 29 页）：</strong> 求复数 $z = 16\sqrt{3} + 16i$ 的所有五次方根（5th roots）。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>1. Example 3.33:</strong> By De Moivre's Theorem ($n=3$) and the Binomial Theorem:
      $$\begin{aligned}
      \cos(3\theta) + i\sin(3\theta) &= (\cos\theta + i\sin\theta)^3 \\
      &= \cos^3\theta + 3\cos^2\theta(i\sin\theta) + 3\cos\theta(i\sin\theta)^2 + (i\sin\theta)^3 \\
      &= \left(\cos^3\theta - 3\cos\theta\sin^2\theta\right) + i\left(3\cos^2\theta\sin\theta - \sin^3\theta\right).
      \end{aligned}$$
      Equating the real parts and substituting $\sin^2\theta = 1 - \cos^2\theta$:
      $$\cos(3\theta) = \cos^3\theta - 3\cos\theta(1 - \cos^2\theta) = 4\cos^3\theta - 3\cos\theta.$$
      (Equating imaginary parts also gives $\sin(3\theta) = 3(1-\sin^2\theta)\sin\theta - \sin^3\theta = 3\sin\theta - 4\sin^3\theta$.)</p>
      <p><strong>2. Example 3.34:</strong> Using $\sin\theta = \frac{1}{2i}(e^{i\theta} - e^{-i\theta})$ and $(2i)^3 = 8i^3 = -8i$:
      $$\begin{aligned}
      \sin^3(\theta) &= \left(\frac{1}{2i}\left(e^{i\theta} - e^{-i\theta}\right)\right)^3 = \frac{1}{-8i}\left(e^{i3\theta} - 3e^{i2\theta}e^{-i\theta} + 3e^{i\theta}e^{-i2\theta} - e^{-i3\theta}\right) \\
      &= -\frac{1}{4}\left[\frac{e^{i3\theta} - e^{-i3\theta}}{2i} - 3\left(\frac{e^{i\theta} - e^{-i\theta}}{2i}\right)\right] = -\frac{1}{4}\sin(3\theta) + \frac{3}{4}\sin(\theta).
      \end{aligned}$$</p>
      <p><strong>3. Example 3.36:</strong> First convert $z = 16\sqrt{3} + 16i$ to polar form:
      $$r = |z| = \sqrt{(16\sqrt{3})^2 + 16^2} = 16\sqrt{3 + 1} = 32 = 2^5, \qquad \theta = \text{Arg}(z) = \arctan\left(\frac{16}{16\sqrt{3}}\right) = \frac{\pi}{6}.$$
      Thus $z = 32\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)$. By Equation (3.17), the 5 fifth roots ($r^{1/5} = 32^{1/5} = 2$) are:
      $$w_k = 2\left(\cos\left(\frac{\pi}{30} + \frac{2k\pi}{5}\right) + i\sin\left(\frac{\pi}{30} + \frac{2k\pi}{5}\right)\right) = 2e^{i\frac{(1 + 12k)\pi}{30}}, \quad k = 0, 1, 2, 3, 4.$$
      Explicitly, the angles are $\frac{\pi}{30}, \frac{13\pi}{30}, \frac{25\pi}{30} = \frac{5\pi}{6}, -\frac{23\pi}{30}, -\frac{11\pi}{30}$.</p>
    <p><strong>Why exactly five roots?</strong> For each listed $k$, $w_k^5=32e^{i(\pi/6+2k\pi)}=16\sqrt3+16i$, so each candidate works. If $w_j=w_k$, their arguments differ by $2\pi(j-k)/5$, an integer multiple of $2\pi$; hence $5\mid(j-k)$. With $0\le j,k\le4$, this forces $j=k$. Conversely, writing any root as $\rho e^{i\varphi}$ gives $\rho=2$ and $5\varphi=\pi/6+2k\pi$; changing $k$ by $5$ repeats a root, so the list is complete.</p>`,
      solutionZh: String.raw`<p><strong>1. 例 3.33 解答：</strong> 由棣莫弗定理（取 $n=3$）与二项式展开：
      $$\begin{aligned}
      \cos(3\theta) + i\sin(3\theta) &= (\cos\theta + i\sin\theta)^3 \\
      &= \cos^3\theta + 3\cos^2\theta(i\sin\theta) + 3\cos\theta(i^2\sin^2\theta) + i^3\sin^3\theta \\
      &= (\cos^3\theta - 3\cos\theta\sin^2\theta) + i(3\cos^2\theta\sin\theta - \sin^3\theta).
      \end{aligned}$$
      比较实部并代入 $\sin^2\theta = 1 - \cos^2\theta$：
      $$\cos(3\theta) = \cos^3\theta - 3\cos\theta(1 - \cos^2\theta) = 4\cos^3\theta - 3\cos\theta.$$</p>
      <p><strong>2. 例 3.34 解答：</strong> 代入 $\sin\theta = \frac{1}{2i}(e^{i\theta} - e^{-i\theta})$，注意分母 $(2i)^3 = 8i^3 = -8i = -4 \cdot (2i)$：
      $$\begin{aligned}
      \sin^3(\theta) &= \frac{1}{-8i}\left(e^{i3\theta} - 3e^{i\theta} + 3e^{-i\theta} - e^{-i3\theta}\right) \\
      &= -\frac{1}{4}\left[\frac{e^{i3\theta} - e^{-i3\theta}}{2i} - 3\cdot\frac{e^{i\theta} - e^{-i\theta}}{2i}\right] = -\frac{1}{4}\sin(3\theta) + \frac{3}{4}\sin(\theta).
      \end{aligned}$$</p>
      <p><strong>3. 例 3.36 解答：</strong> 先将 $z = 16\sqrt{3} + 16i$ 化为极坐标形式：
      $$r = |z| = 16\sqrt{(\sqrt{3})^2 + 1^2} = 16 \times 2 = 32 = 2^5, \qquad \theta = \text{Arg}(z) = \frac{\pi}{6}.$$
      由 $n$ 次方根公式（$r^{1/5} = 32^{1/5} = 2$，$\phi_k = \frac{\pi/6 + 2k\pi}{5} = \frac{\pi}{30} + \frac{2k\pi}{5}$），全部 5 个五次方根为：
      $$w_k = 2\left(\cos\left(\frac{\pi}{30} + \frac{2k\pi}{5}\right) + i\sin\left(\frac{\pi}{30} + \frac{2k\pi}{5}\right)\right), \quad k = 0, 1, 2, 3, 4.$$</p>
    <p><strong>为什么恰好有五个不同的根？</strong> 对列出的每个 $k$，都有 $w_k^5=32e^{i(\pi/6+2k\pi)}=16\sqrt3+16i$，因此它们确实都是根。若 $w_j=w_k$，两者辐角之差 $2\pi(j-k)/5$ 必须是 $2\pi$ 的整数倍，即 $5\mid(j-k)$；而 $0\le j,k\le4$，只能有 $j=k$。反过来，任意根写成 $\rho e^{i\varphi}$ 后都满足 $\rho=2$、$5\varphi=\pi/6+2k\pi$；$k$ 每增加 $5$ 便重复原根，所以这张列表既无重复，也无遗漏。</p>`,
      keyPointEn: String.raw`In Example 3.36, factoring out $16$ first ($z = 16(\sqrt{3} + i)$) makes computing $|z| = 16 \times 2 = 32$ effortless without a calculator!`,
      keyPointZh: String.raw`无计算器手算技巧：求 $|16\sqrt{3} + 16i|$ 时，先提出公因子 $16$ 写成 $16(\sqrt{3}+i)$，一眼看出 $|\sqrt{3}+i|=2$，故 $|z| = 16 \times 2 = 32 = 2^5$！`
    },
    {
      id: "lec-3-4",
      sourceEn: "Lecture Notes Examples 3.46 & 3.51 (Polynomial Roots & Real Factorization)",
      sourceZh: "讲义例题 3.46 与 3.51 完整解答（利用共轭复根解高次多项式与实因式分解）",
      questionEn: String.raw`<p><strong>(a) Example 3.46 (p. 31):</strong> Given that $2 + 7i$ is a root of $p(z) = z^4 - 4z^3 + 55z^2 - 8z + 106 = 0$, find the remaining roots.</p>
      <p><strong>(b) Example 3.51 (p. 34):</strong> Find all the zeros of the following polynomials, and factorise them into real factors: (1) $p(z) = 2z^3 - 12z^2 + 22z - 12$, (2) $p(z) = z^4 - 4$.</p>`,
      questionZh: String.raw`<p><strong>(a) 讲义例 3.46（第 31 页）：</strong> 已知 $2 + 7i$ 是实系数多项式方程 $p(z) = z^4 - 4z^3 + 55z^2 - 8z + 106 = 0$ 的一个根，求其余所有根。</p>
      <p><strong>(b) 讲义例 3.51（第 34 页）：</strong> 求下列多项式的所有零点，并将其分解为实系数因式的乘积：(1) $p(z) = 2z^3 - 12z^2 + 22z - 12$；(2) $p(z) = z^4 - 4$。</p>`,
      solutionEn: String.raw`<p><strong>(a) Example 3.46:</strong></p>
      <ol>
        <li>Since $p(z)$ has real coefficients and $z_1 = 2 + 7i$ is a root, by Theorem 3.43 its complex conjugate <strong>$z_2 = 2 - 7i$</strong> is also a root.</li>
        <li>By Corollary 3.45, the quadratic polynomial
        $$q(z) = (z - (2+7i))(z - (2-7i)) = (z - 2)^2 + 7^2 = z^2 - 4z + 53$$
        is a factor of $p(z)$.</li>
        <li>Dividing $p(z)$ by $z^2 - 4z + 53$: notice that
        $$z^4 - 4z^3 + 55z^2 - 8z + 106 = z^2(z^2 - 4z + 53) + 2(z^2 - 4z + 53) = (z^2 - 4z + 53)(z^2 + 2).$$</li>
        <li>Setting $z^2 + 2 = 0$ gives $z^2 = -2 \implies z_{3,4} = \pm\sqrt{2}i$.<br/>
        Hence the remaining roots are <strong>$2 - 7i,\; \sqrt{2}i,\; -\sqrt{2}i$</strong>.</li>
      </ol>
      <p><strong>(b) Example 3.51:</strong></p>
      <ul>
        <li><strong>(1)</strong> Factor out $2$: $p(z) = 2(z^3 - 6z^2 + 11z - 6)$. Testing integer divisors of $6$: at $z = 1$, $1 - 6 + 11 - 6 = 0$, so $(z - 1)$ is a factor! Dividing gives:
        $$p(z) = 2(z - 1)(z^2 - 5z + 6) = 2(z - 1)(z - 2)(z - 3).$$
        The zeros are $z = 1, 2, 3$, and the real factorisation is $2(z-1)(z-2)(z-3)$.</li>
        <li><strong>(2)</strong> By difference of squares: $p(z) = z^4 - 4 = (z^2 - 2)(z^2 + 2)$. Since $z^2 - 2 = (z - \sqrt{2})(z + \sqrt{2})$ and $z^2 + 2$ has discriminant $\Delta = -8 < 0$ (irreducible over $\mathbb{R}$), the factorisation into real factors is:
        $$p(z) = (z - \sqrt{2})(z + \sqrt{2})(z^2 + 2),$$
        and the four zeros in $\mathbb{C}$ are <strong>$\sqrt{2},\; -\sqrt{2},\; \sqrt{2}i,\; -\sqrt{2}i$</strong>.</li>
      </ul>
    <p><strong>Factorisation check:</strong> In (a), $z^2-4z+53=(z-2)^2+49$ and $z^2+2$ are strictly positive for real $z$, so both are irreducible quadratic factors over $\mathbb R$. The complete product has degree $4$ and produces four distinct complex roots; this proves that none is missing. The conjugate-root step is justified by the <em>real coefficients</em>, not by the degree alone.</p>`,
      solutionZh: String.raw`<p><strong>(a) 例 3.46 解答：</strong></p>
      <ol>
        <li>因为 $p(z)$ 是实系数多项式，且 $z_1 = 2 + 7i$ 是根，由<strong>定理 3.43（共轭复根定理）</strong>知其共轭 <strong>$z_2 = 2 - 7i$</strong> 也是根。</li>
        <li>由<strong>推论 3.45</strong>，实不可约二次式 $z^2 - 2(2)z + (2^2 + 7^2) = z^2 - 4z + 53$ 整除 $p(z)$。</li>
        <li>作多项式除法（或观察首尾项系数：$z^4/z^2 = z^2$，常数项 $106/53 = 2$）：
        $$z^4 - 4z^3 + 55z^2 - 8z + 106 = (z^2 - 4z + 53)(z^2 + 2).$$</li>
        <li>解 $z^2 + 2 = 0$ 得 $z_{3,4} = \pm\sqrt{2}i$。因此其余三个根为 <strong>$2 - 7i,\; \sqrt{2}i,\; -\sqrt{2}i$</strong>。</li>
      </ol>
      <p><strong>(b) 例 3.51 解答：</strong></p>
      <ul>
        <li><strong>(1)</strong> 先提取公因子 $2$：$p(z) = 2(z^3 - 6z^2 + 11z - 6)$。试根发现 $z = 1$ 时 $1 - 6 + 11 - 6 = 0$，由因式定理提出 $(z-1)$：
        $$p(z) = 2(z - 1)(z^2 - 5z + 6) = 2(z - 1)(z - 2)(z - 3).$$
        全部零点为 $1, 2, 3$，实系数因式分解即为 $2(z-1)(z-2)(z-3)$。</li>
        <li><strong>(2)</strong> 利用平方差公式：$z^4 - 4 = (z^2 - 2)(z^2 + 2)$。在实数范围内，$z^2 - 2 = (z - \sqrt{2})(z + \sqrt{2})$，而 $z^2 + 2$ 判别式 $\Delta < 0$ 为实不可约二次因式，故<strong>实因式分解</strong>为：
        $$p(z) = (z - \sqrt{2})(z + \sqrt{2})(z^2 + 2),$$
        在 $\mathbb{C}$ 中的四个零点为 <strong>$\sqrt{2},\; -\sqrt{2},\; \sqrt{2}i,\; -\sqrt{2}i$</strong>。</li>
      </ul>
    <p><strong>因式分解自检：</strong> 在 (a) 中，$z^2-4z+53=(z-2)^2+49$ 与 $z^2+2$ 对实数 $z$ 都严格大于 $0$，所以它们都是实数域上的不可约二次因式。完整乘积的次数为 $4$，并给出了四个不同的复根，因此没有漏根。注意，共轭根定理能够使用，依据是系数<strong>全为实数</strong>，不是多项式的次数！</p>`,
      keyPointEn: String.raw`When dividing a monic quartic $z^4 + \dots + c_0$ by $z^2 + pz + q$, you can find the quotient $z^2 + Az + B$ in 5 seconds by matching the $z^4$ coefficient ($1$), constant term ($B = c_0 / q$), and $z^3$ coefficient ($A + p = c_3$)!`,
      keyPointZh: String.raw`⚡ 四次多项式除法 5 秒速算技巧：设 $z^4 - 4z^3 + 55z^2 - 8z + 106 = (z^2 - 4z + 53)(z^2 + Az + B)$，看常数项立得 $B = 106/53 = 2$，看三次项系数 $-4 = A - 4 \implies A = 0$，瞬间得出商式 $z^2 + 2$！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Polar Form Powers, n-th Roots & Arg Wrapping (2026–27 New Core)",
      titleZh: "考法一：极坐标高次幂、开 n 次方根与主辐角修正（2026–27 新大纲核心）",
      freq: "★★★★★",
      descEn: String.raw`Chapter 3 is a <strong>new core topic in the 2026–27 J1AC syllabus</strong> (not covered in 2017–26 <em>Algebra &amp; Combinatorics</em> papers). Matching this module's No-Calculator exam style, expect high powers like $(1 - i)^{2026}$ and $n$-th roots like $z^5 = 16\sqrt{3} + 16i$: convert to $re^{i\theta}$, list all $k=0,\dots,n-1$ roots, and wrap $\text{Arg}$ into $(-\pi, \pi]$!`,
      descZh: String.raw`第 3 章是 <strong>2026–27 新版《集合论、复数与整数》全新加入的核心章节</strong>（2017–26 旧版《代数与组合》真题未涉及）。结合本课程全程禁用计算器的命题传统，高次幂（如 $(1-i)^{2026}$）与求全部 $n$ 次方根（$k=0,\dots,n-1$）必考极坐标与棣莫弗定理，切记二、三象限的 $\pm\pi$ 修正及将 $\text{Arg}$ 拉回 $(-\pi, \pi]$！`
    },
    {
      titleEn: "Pattern 2: Conjugate Root Theorem & Real/Complex Polynomial Factorization",
      titleZh: "考法二：实系数多项式共轭复根定理与高次方程因式分解",
      freq: "★★★★★",
      descEn: String.raw`Given one non-real root $a+bi$ of a real cubic or quartic $p(z)$ (Sections 3.12–3.14), state explicitly that $p(z)$ has <strong>real coefficients</strong> to get $a-bi$ (Theorem 3.43), form the real quadratic $z^2 - 2az + (a^2 + b^2)$ (Corollary 3.45), and divide to find all remaining roots. Watch out for True/False counterexamples when coefficients are complex (Remark 3.44)!`,
      descZh: String.raw`讲义 3.12–3.14 节标准大题！已知实系数三/四次多项式的一个非实根 $a+bi$，<strong>先点明“实系数”前提</strong>写出共轭根 $a-bi$（定理 3.43），拼出实二次因式 $z^2 - 2az + (a^2 + b^2)$（推论 3.45），再做多项式除法求其余根。同时警惕真题经典正误辨析坑：删去“实系数”条件即成假命题（Remark 3.44）！`
    },
    {
      titleEn: "Pattern 3: Trigonometric Identities via De Moivre vs Euler's Formula",
      titleZh: "考法三：棣莫弗倍角公式推导 vs 欧拉公式降幂线性化",
      freq: "★★★★☆",
      descEn: String.raw`Know both directions from Sections 3.9–3.10: (1) $\cos(n\theta), \sin(n\theta)$ as polynomials in $\cos\theta, \sin\theta$ by equating real/imaginary parts of $(\cos\theta + i\sin\theta)^n$, and (2) $\cos^n\theta, \sin^n\theta$ as linear combinations of $\cos(k\theta), \sin(k\theta)$ via $\frac{e^{i\theta} \pm e^{-i\theta}}{2\text{ (or }2i\text{)}}$ (watch the $(2i)^n$ denominator!).`,
      descZh: String.raw`熟练掌握讲义 3.9–3.10 节双向推导：① 展开 $(\cos\theta+i\sin\theta)^n$ 比较实虚部求倍角公式 $\cos(n\theta), \sin(n\theta)$；② 代入 $\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2},\; \sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$ 首尾配对将 $\cos^n\theta, \sin^n\theta$ 降幂线性化（严防 $(2i)^n$ 符号算错！）。`
    }
  ],
  practiceQuestions: []
};

CourseHub.data("j1ac").ch3.practiceQuestions = [
  {
    id: "q-ch3-1",
    type: "tf",
    difficulty: "medium",
    sourceTagEn: "Exam-Style True/False + Counterexample (Complex Numbers)",
    sourceTagZh: "期末真题风格：复数核心概念判断与反例（必练 4 题）",
    questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>. If True, provide a brief justification; if False, give a concrete counterexample:</p>
    <ol>
      <li>For the complex number $z = 3 - 4i$, its imaginary part is $\text{Im}(z) = -4i$.</li>
      <li>For any two non-zero complex numbers $z_1, z_2 \in \mathbb{C} \setminus \{0\}$, $\text{Arg}(z_1 \cdot z_2) = \text{Arg}(z_1) + \text{Arg}(z_2)$.</li>
      <li>Let $p(z)$ be a polynomial of degree $n \ge 2$. If $a + bi$ ($a, b \in \mathbb{R}, b \neq 0$) is a root of $p(z) = 0$, then $a - bi$ must also be a root of $p(z) = 0$.</li>
      <li>A complex number $z \in \mathbb{C}$ satisfies $\bar{z} = -z$ if and only if $z$ is purely imaginary (i.e., $z \in \mathbb{R}i$).</li>
    </ol>`,
    questionZh: String.raw`<p>判断下列四个命题的真假（True / False）。若为真，给出简要证明；若为假，举出一个具体反例：</p>
    <ol>
      <li>复数 $z = 3 - 4i$ 的虚部为 $\text{Im}(z) = -4i$。</li>
      <li>对任意两个非零复数 $z_1, z_2 \in \mathbb{C} \setminus \{0\}$，主辐角必满足 $\text{Arg}(z_1 \cdot z_2) = \text{Arg}(z_1) + \text{Arg}(z_2)$。</li>
      <li>设 $p(z)$ 为 $n \ge 2$ 次多项式。若非实复数 $a + bi$ $(a, b \in \mathbb{R}, b \neq 0)$ 是 $p(z) = 0$ 的根，则 $a - bi$ 也必是 $p(z) = 0$ 的根。</li>
      <li>复数 $z \in \mathbb{C}$ 满足 $\bar{z} = -z$ 当且仅当 $z$ 是纯虚数（即 $z \in \mathbb{R}i$）。</li>
    </ol>`,
    hintEn: String.raw`Check Definition 3.10 for (1), Example 3.25 or $z_1=z_2=-1$ for (2), Remark 3.44 for (3), and Property 5 (p. 19) for (4)!`,
    hintZh: String.raw`对照讲义定义 3.10（虚部是实数！）、例 3.25（主辐角越界）、注记 3.44（复系数多项式反例）以及第 19 页性质 5！`,
    answerShortEn: String.raw`1: False ($\text{Im}(3-4i) = -4$), 2: False ($z_1=z_2=-1$), 3: False ($p(z)=(z-i)(z-1)$), 4: True.`,
    answerShortZh: String.raw`1：假（虚部是 $-4$ 不带 $i$），2：假（反例 $z_1=z_2=-1$），3：假（漏了“实系数”条件），4：真。`,
    solutionEn: String.raw`<ol>
      <li><strong>False:</strong> By Definition 3.10, for $z = a + bi$ with $a,b \in \mathbb{R}$, $\text{Im}(z) = b \in \mathbb{R}$. Thus $\text{Im}(3 - 4i) = -4$, NOT $-4i$.</li>
      <li><strong>False:</strong> Counterexample: Let $z_1 = -1$ and $z_2 = -1$. Then $\text{Arg}(z_1) = \pi$ and $\text{Arg}(z_2) = \pi$, so $\text{Arg}(z_1) + \text{Arg}(z_2) = 2\pi$. However, $z_1 z_2 = 1$, so $\text{Arg}(z_1 z_2) = \text{Arg}(1) = 0 \neq 2\pi$.</li>
      <li><strong>False:</strong> Theorem 3.43 requires $p(z)$ to have <strong>real coefficients</strong>! Counterexample (cf. Remark 3.44, which illustrates $z - i = 0$ and $z^2 - i = 0$): for degree $n = 2$, let $p(z) = (z - i)(z - 1) = z^2 - (1+i)z + i$. Then $z = i = 0 + 1i$ is a root of $(z-i)(z-1)=0$, but its conjugate $-i$ is not a root since $p(-i) = (-2i)(-1-i) = -2 + 2i \neq 0$.</li>
      <li><strong>True:</strong> Let $z = a + bi$ ($a, b \in \mathbb{R}$). Then $\bar{z} = -z \iff a - bi = -a - bi \iff 2a = 0 \iff a = 0 \iff z = bi \in \mathbb{R}i$.</li>
    </ol>`,
    solutionZh: String.raw`<ol>
      <li><strong>False（假）：</strong> 由定义 3.10，复数的虚部是一个<strong>实数</strong>，故 $\text{Im}(3 - 4i) = -4$（绝不含虚数单位 $i$）。</li>
      <li><strong>False（假）：</strong> 反例：取 $z_1 = -1,\; z_2 = -1$。则 $\text{Arg}(z_1) = \text{Arg}(z_2) = \pi$，右式 $\text{Arg}(z_1) + \text{Arg}(z_2) = 2\pi$；而左式 $\text{Arg}(z_1 z_2) = \text{Arg}(1) = 0 \neq 2\pi$（主辐角必须在 $(-\pi, \pi]$ 内）。</li>
      <li><strong>False（假）：</strong> 题目故意漏掉了定理 3.43 中<strong>“实系数（with real coefficients）”</strong>这一关键前提！反例（参见讲义 Remark 3.44 对 $z-i=0$ 与 $z^2-i=0$ 的说明）：对 $n \ge 2$，取复系数二次多项式 $p(z) = (z - i)(z - 1) = z^2 - (1+i)z + i$，显然 $z = i$ 是根，但其共轭 $\bar{z} = -i$ 代入得 $p(-i) = (-2i)(-1-i) = -2+2i \neq 0$，不是根。</li>
      <li><strong>True（真）：</strong> 设 $z = a + bi$ $(a, b \in \mathbb{R})$，则 $\bar{z} = -z \iff a - bi = -a - bi \iff 2a = 0 \iff a = 0 \iff z = bi \in \mathbb{R}i$。</li>
    </ol>`
  },
  {
    id: "q-ch3-2",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "No-Calculator De Moivre Power Computation",
    sourceTagZh: "无计算器高频计算：利用极坐标与棣莫弗定理算高次幂",
    questionEn: String.raw`<p>Without using a calculator, compute the following in algebraic form $a + bi$, and also find the modulus and principal argument $\text{Arg}$ of each result:</p>
    <p>(a) $(1 - i)^{2026}$ &nbsp;&nbsp;&nbsp;&nbsp; (b) $\left(\frac{1 + i\sqrt{3}}{1 - i}\right)^{12}$</p>`,
    questionZh: String.raw`<p>在不借助计算器的情况下，将下列复数化为代数形式 $a + bi$，并求出结果的模与主辐角 $\text{Arg}$：</p>
    <p>(a) $(1 - i)^{2026}$ &nbsp;&nbsp;&nbsp;&nbsp; (b) $\left(\frac{1 + i\sqrt{3}}{1 - i}\right)^{12}$</p>`,
    hintEn: String.raw`Convert each base to polar form: $1 - i = \sqrt{2} e^{-i\pi/4}$ and $1 + i\sqrt{3} = 2 e^{i\pi/3}$.`,
    hintZh: String.raw`先将底数化为指数/极坐标形式：$1 - i = \sqrt{2} e^{-i\pi/4}$，$1 + i\sqrt{3} = 2 e^{i\pi/3}$！`,
    answerShortEn: String.raw`(a) $-2^{1013}i$ ($|z|=2^{1013}, \text{Arg}=-\frac{\pi}{2}$); (b) $-64$ ($|z|=64, \text{Arg}=\pi$).`,
    answerShortZh: String.raw`(a) $-2^{1013}i$（模 $2^{1013}$，主辐角 $-\frac{\pi}{2}$）；(b) $-64$（模 $64$，主辐角 $\pi$）。`,
    solutionEn: String.raw`<p><strong>(a)</strong> For $w = 1 - i$: $|w| = \sqrt{1^2 + (-1)^2} = \sqrt{2}$ and $\text{Arg}(w) = -\frac{\pi}{4}$ (Quadrant 4). By De Moivre's Theorem:
    $$(1 - i)^{2026} = (\sqrt{2})^{2026} \left(\cos\left(-\frac{2026\pi}{4}\right) + i\sin\left(-\frac{2026\pi}{4}\right)\right) = 2^{1013}\left(\cos\left(-\frac{1013\pi}{2}\right) + i\sin\left(-\frac{1013\pi}{2}\right)\right).$$
    Since $1013 = 4 \times 253 + 1$, we have $-\frac{1013\pi}{2} = -253(2\pi) - \frac{\pi}{2} \equiv -\frac{\pi}{2} \pmod{2\pi}$.
    Thus $(1 - i)^{2026} = 2^{1013}\left(\cos\left(-\frac{\pi}{2}\right) + i\sin\left(-\frac{\pi}{2}\right)\right) = \mathbf{-2^{1013}i}$, with modulus $2^{1013}$ and $\text{Arg} = -\frac{\pi}{2}$.</p>
    <p><strong>(b)</strong> Write numerator and denominator in exponential form:
    $$1 + i\sqrt{3} = 2e^{i\pi/3}, \qquad 1 - i = \sqrt{2}e^{-i\pi/4}.$$
    By Proposition 3.26, the quotient is $\frac{2}{\sqrt{2}} e^{i(\pi/3 - (-\pi/4))} = \sqrt{2} e^{i 7\pi/12}$. Raising to the 12th power:
    $$\left(\sqrt{2} e^{i 7\pi/12}\right)^{12} = (\sqrt{2})^{12} e^{i 7\pi} = 2^6 (\cos(7\pi) + i\sin(7\pi)) = 64(-1 + 0i) = \mathbf{-64},$$
    with modulus $64$ and principal argument $\text{Arg}(-64) = \pi$.</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 将 $1 - i$ 化为极坐标形式：模长 $\sqrt{2}$，位于第四象限故 $\text{Arg}(1-i) = -\frac{\pi}{4}$。由棣莫弗定理：
    $$(1 - i)^{2026} = (\sqrt{2})^{2026} e^{-i \frac{2026\pi}{4}} = 2^{1013} e^{-i \frac{1013\pi}{2}}.$$
    注意到 $1013 = 4 \times 253 + 1$，去掉 $2\pi$ 的整数倍后，$-\frac{1013\pi}{2} = -253(2\pi) - \frac{\pi}{2}$。
    因此 $(1 - i)^{2026} = 2^{1013}\left(\cos(-\frac{\pi}{2}) + i\sin(-\frac{\pi}{2})\right) = \mathbf{-2^{1013}i}$，模为 $2^{1013}$，主辐角为 $-\frac{\pi}{2}$。</p>
    <p><strong>(b)</strong> 分子 $1 + i\sqrt{3} = 2e^{i\pi/3}$，分母 $1 - i = \sqrt{2}e^{-i\pi/4}$。相除得：
    $$\frac{1 + i\sqrt{3}}{1 - i} = \frac{2}{\sqrt{2}} e^{i(\frac{\pi}{3} - (-\frac{\pi}{4}))} = \sqrt{2} e^{i \frac{7\pi}{12}}.$$
    再求 12 次方：
    $$\left(\sqrt{2} e^{i \frac{7\pi}{12}}\right)^{12} = (\sqrt{2})^{12} e^{i 7\pi} = 2^6 (\cos\pi + i\sin\pi) = \mathbf{-64}.$$
    其模为 $64$，由于点在负实轴上，主辐角为 $\text{Arg}(-64) = \pi$。</p>`
  },
  {
    id: "q-ch3-3",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Section 3.15 (Complex Quadratic Equations)",
    sourceTagZh: "讲义 3.15 节复系数二次方程求解",
    questionEn: String.raw`<p>(a) By writing $w = p + qi$ ($p, q \in \mathbb{R}$), find the two complex square roots of $-5 + 12i$.</p>
    <p>(b) Hence, or otherwise, find all roots of the quadratic equation with complex coefficients:
    $$z^2 - (4 - 2i)z + (8 - 16i) = 0.$$</p>`,
    questionZh: String.raw`<p>(a) 设 $w = p + qi$ $(p, q \in \mathbb{R})$，求复数 $-5 + 12i$ 的两个平方根。</p>
    <p>(b) 由此求解复系数二次方程：
    $$z^2 - (4 - 2i)z + (8 - 16i) = 0.$$</p>`,
    hintEn: String.raw`In (a), $p^2 - q^2 = -5$ and $p^2 + q^2 = |-5+12i| = 13$, so $2p^2 = 8 \implies p = \pm 2, q = \pm 3$. In (b), complete the square: $(z - (2-i))^2 = (2-i)^2 - (8-16i) = -5 + 12i$!`,
    hintZh: String.raw`(a) 利用 $p^2 - q^2 = -5$ 与模长 $p^2 + q^2 = \sqrt{25+144} = 13$ 相加得 $2p^2 = 8 \implies p = \pm 2, q = \pm 3$；(b) 配方得 $(z - (2-i))^2 = -5 + 12i$！`,
    answerShortEn: String.raw`(a) $\pm(2 + 3i)$; (b) $z_1 = 4 + 2i$ and $z_2 = -4i$.`,
    answerShortZh: String.raw`(a) $\pm(2 + 3i)$；(b) $z_1 = 4 + 2i$，$z_2 = -4i$。`,
    solutionEn: String.raw`<p><strong>(a)</strong> Let $(p + qi)^2 = (p^2 - q^2) + 2pqi = -5 + 12i$ with $p, q \in \mathbb{R}$. Then:
    $$p^2 - q^2 = -5, \qquad 2pq = 12 \implies pq = 6, \qquad p^2 + q^2 = |-5 + 12i| = \sqrt{25 + 144} = 13.$$
    Adding $p^2 - q^2 = -5$ and $p^2 + q^2 = 13$ gives $2p^2 = 8 \implies p^2 = 4 \implies p = \pm 2$. Since $pq = 6 > 0$, $p$ and $q$ have the same sign, so $q = \pm 3$. Thus the square roots are <strong>$\pm(2 + 3i)$</strong>.</p>
    <p><strong>(b)</strong> Following Section 3.15 (completing the square):
    $$z^2 - 2(2 - i)z + (2 - i)^2 = (2 - i)^2 - (8 - 16i) = (4 - 4i - 1) - 8 + 16i = -5 + 12i.$$
    That is, $(z - (2 - i))^2 = -5 + 12i$. Using part (a):
    $$z - (2 - i) = \pm(2 + 3i) \implies z = (2 - i) \pm (2 + 3i).$$
    Therefore, the two roots are <strong>$z_1 = 4 + 2i$</strong> and <strong>$z_2 = -4i$</strong>.</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 设 $(p + qi)^2 = (p^2 - q^2) + 2pqi = -5 + 12i$ $(p, q \in \mathbb{R})$。比较实虚部并取模：
    $$p^2 - q^2 = -5, \qquad 2pq = 12, \qquad p^2 + q^2 = \sqrt{(-5)^2 + 12^2} = 13.$$
    第一式与第三式相加得 $2p^2 = 8 \implies p = \pm 2$；相减得 $2q^2 = 18 \implies q = \pm 3$。因 $2pq = 12 > 0$，故 $p, q$ 同号，两个平方根为 <strong>$\pm(2 + 3i)$</strong>。</p>
    <p><strong>(b)</strong> 按讲义 3.15 节方法配方（一次项系数的一半为 $-(2-i)$）：
    $$(z - (2 - i))^2 = (2 - i)^2 - (8 - 16i) = (3 - 4i) - (8 - 16i) = -5 + 12i.$$
    利用 (a) 的结论开方得：
    $$z = (2 - i) \pm (2 + 3i) \implies \mathbf{z_1 = 4 + 2i}, \quad \mathbf{z_2 = -4i}.$$
    （注意：这再次印证了复系数二次方程的两个根 $4+2i$ 与 $-4i$ <strong>并不互为共轭</strong>！）</p>`
  },
  {
    id: "q-ch3-4",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Sections 3.9 & 3.10 Extension (4th Power & Multiple Angle)",
    sourceTagZh: "讲义 3.9 与 3.10 节综合：四倍角公式与四次幂降幂公式",
    questionEn: String.raw`<p>(a) Use De Moivre's Theorem to express $\cos(4\theta)$ and $\sin(4\theta)$ in terms of $\cos\theta$ and $\sin\theta$.</p>
    <p>(b) Use Euler's formula $\cos\theta = \frac{1}{2}(e^{i\theta} + e^{-i\theta})$ to express $\cos^4(\theta)$ in the form $a\cos(4\theta) + b\cos(2\theta) + c$, where $a, b, c \in \mathbb{Q}$.</p>`,
    questionZh: String.raw`<p>(a) 利用棣莫弗定理将 $\cos(4\theta)$ 与 $\sin(4\theta)$ 表示为 $\cos\theta$ 和 $\sin\theta$ 的多项式。</p>
    <p>(b) 利用欧拉公式 $\cos\theta = \frac{1}{2}(e^{i\theta} + e^{-i\theta})$ 将 $\cos^4(\theta)$ 线性化为 $a\cos(4\theta) + b\cos(2\theta) + c$ 的形式（其中 $a, b, c \in \mathbb{Q}$）。</p>`,
    hintEn: String.raw`Use row 4 of Pascal's triangle: $\binom{4}{0}=1, \binom{4}{1}=4, \binom{4}{2}=6, \binom{4}{3}=4, \binom{4}{4}=1$.`,
    hintZh: String.raw`两者都用到杨辉三角第 4 行系数：$1, 4, 6, 4, 1$！`,
    answerShortEn: String.raw`(a) $\cos(4\theta) = 8\cos^4\theta - 8\cos^2\theta + 1$; (b) $\cos^4\theta = \frac{1}{8}\cos(4\theta) + \frac{1}{2}\cos(2\theta) + \frac{3}{8}$.`,
    answerShortZh: String.raw`(a) $\cos(4\theta) = \cos^4\theta - 6\cos^2\theta\sin^2\theta + \sin^4\theta = 8\cos^4\theta - 8\cos^2\theta + 1$；(b) $\frac{1}{8}\cos(4\theta) + \frac{1}{2}\cos(2\theta) + \frac{3}{8}$。`,
    solutionEn: String.raw`<p><strong>(a)</strong> By De Moivre's Theorem and the Binomial Theorem with $n = 4$:
    $$\begin{aligned}
    \cos(4\theta) + i\sin(4\theta) &= (\cos\theta + i\sin\theta)^4 \\
    &= \cos^4\theta + 4i\cos^3\theta\sin\theta - 6\cos^2\theta\sin^2\theta - 4i\cos\theta\sin^3\theta + \sin^4\theta \\
    &= \left(\cos^4\theta - 6\cos^2\theta\sin^2\theta + \sin^4\theta\right) + i\left(4\cos^3\theta\sin\theta - 4\cos\theta\sin^3\theta\right).
    \end{aligned}$$
    Equating real and imaginary parts gives:
    $$\cos(4\theta) = \cos^4\theta - 6\cos^2\theta\sin^2\theta + \sin^4\theta = 8\cos^4\theta - 8\cos^2\theta + 1, \qquad \sin(4\theta) = 4\cos^3\theta\sin\theta - 4\cos\theta\sin^3\theta.$$
    <strong>(b)</strong> Using $\cos\theta = \frac{1}{2}(e^{i\theta} + e^{-i\theta})$:
    $$\begin{aligned}
    \cos^4(\theta) &= \frac{1}{16}\left(e^{i\theta} + e^{-i\theta}\right)^4 = \frac{1}{16}\left(e^{i4\theta} + 4e^{i2\theta} + 6 + 4e^{-i2\theta} + e^{-i4\theta}\right) \\
    &= \frac{1}{16}\left[\left(e^{i4\theta} + e^{-i4\theta}\right) + 4\left(e^{i2\theta} + e^{-i2\theta}\right) + 6\right] \\
    &= \frac{1}{16}\left[2\cos(4\theta) + 4(2\cos(2\theta)) + 6\right] = \frac{1}{8}\cos(4\theta) + \frac{1}{2}\cos(2\theta) + \frac{3}{8}. \quad \square
    \end{aligned}$$</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 由棣莫弗定理与二项式定理（系数 $1, 4, 6, 4, 1$，注意 $i^2=-1, i^3=-i, i^4=1$）：
    $$\cos(4\theta) + i\sin(4\theta) = (\cos\theta + i\sin\theta)^4 = \left(\cos^4\theta - 6\cos^2\theta\sin^2\theta + \sin^4\theta\right) + i\left(4\cos^3\theta\sin\theta - 4\cos\theta\sin^3\theta\right).$$
    比较实部与虚部得：
    $$\cos(4\theta) = \cos^4\theta - 6\cos^2\theta\sin^2\theta + \sin^4\theta = 8\cos^4\theta - 8\cos^2\theta + 1, \qquad \sin(4\theta) = 4\cos^3\theta\sin\theta - 4\cos\theta\sin^3\theta.$$
    <strong>(b)</strong> 代入欧拉公式 $\cos\theta = \frac{1}{2}(e^{i\theta} + e^{-i\theta})$ 并首尾配对：
    $$\begin{aligned}
    \cos^4(\theta) &= \frac{1}{2^4}\left(e^{i\theta} + e^{-i\theta}\right)^4 = \frac{1}{16}\left(e^{i4\theta} + 4e^{i2\theta} + 6 + 4e^{-i2\theta} + e^{-i4\theta}\right) \\
    &= \frac{1}{16}\left[\left(e^{i4\theta} + e^{-i4\theta}\right) + 4\left(e^{i2\theta} + e^{-i2\theta}\right) + 6\right] \\
    &= \frac{1}{16}\left[2\cos(4\theta) + 8\cos(2\theta) + 6\right] = \frac{1}{8}\cos(4\theta) + \frac{1}{2}\cos(2\theta) + \frac{3}{8}. \quad \square
    \end{aligned}$$</p>`
  },
  {
    id: "q-ch3-5",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Section 3.11 Variant (4th Roots in Quadrant 2)",
    sourceTagZh: "讲义 3.11 节变式：求第二象限复数的全部四次方根",
    questionEn: String.raw`<p>Find all fourth roots of $z = -8 + 8\sqrt{3}i$ in modulus-argument form and exponential form, and write down which roots have a positive real part.</p>`,
    questionZh: String.raw`<p>求复数 $z = -8 + 8\sqrt{3}i$ 的所有四次方根（4th roots），分别用模-辐角形式和指数形式表示，并指出其中哪些根的实部为正。</p>`,
    hintEn: String.raw`Careful! $x = -8 < 0$ and $y = 8\sqrt{3} > 0$ is in Quadrant 2, so $\text{Arg}(z) = \arctan(-\sqrt{3}) + \pi = -\frac{\pi}{3} + \pi = \frac{2\pi}{3}$!`,
    hintZh: String.raw`小心象限！$x = -8 < 0, y = 8\sqrt{3} > 0$ 位于第二象限，因此主辐角是 $\text{Arg}(z) = -\frac{\pi}{3} + \pi = \frac{2\pi}{3}$（绝不是 $-\frac{\pi}{3}$）！`,
    answerShortEn: String.raw`$w_k = 2e^{i(\frac{\pi}{6} + \frac{k\pi}{2})}$ for $k=0,1,2,3$; $w_0 = \sqrt{3}+i$ and $w_3 = 1-\sqrt{3}i$ have positive real part.`,
    answerShortZh: String.raw`$w_k = 2e^{i(\frac{\pi}{6} + \frac{k\pi}{2})}$ $(k=0,1,2,3)$；其中 $w_0 = \sqrt{3}+i$ 与 $w_3 = 1-\sqrt{3}i$ 实部为正。`,
    solutionEn: String.raw`<p><strong>Step 1 (Polar form of $z$):</strong> $|z| = 8\sqrt{(-1)^2 + (\sqrt{3})^2} = 8 \times 2 = 16 = 2^4$. Since $z = -8 + 8\sqrt{3}i$ lies in Quadrant 2 ($x<0, y>0$):
    $$\text{Arg}(z) = \arctan(-\sqrt{3}) + \pi = -\frac{\pi}{3} + \pi = \frac{2\pi}{3}.$$
    Thus $z = 16 e^{i 2\pi/3}$.</p>
    <p><strong>Step 2 (Fourth roots):</strong> With $r^{1/4} = 16^{1/4} = 2$ and $\phi_k = \frac{2\pi/3 + 2k\pi}{4} = \frac{\pi}{6} + \frac{k\pi}{2}$ ($k = 0, 1, 2, 3$):</p>
    <ul>
      <li>$k=0:\quad w_0 = 2\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right) = 2e^{i\pi/6} = \sqrt{3} + i$ (Quadrant 1, $\text{Re} > 0$)</li>
      <li>$k=1:\quad w_1 = 2\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right) = 2e^{i 2\pi/3} = -1 + \sqrt{3}i$ (Quadrant 2, $\text{Re} < 0$)</li>
      <li>$k=2:\quad w_2 = 2\left(\cos\left(-\frac{5\pi}{6}\right) + i\sin\left(-\frac{5\pi}{6}\right)\right) = 2e^{-i 5\pi/6} = -\sqrt{3} - i$ (Quadrant 3, $\text{Re} < 0$)</li>
      <li>$k=3:\quad w_3 = 2\left(\cos\left(-\frac{\pi}{3}\right) + i\sin\left(-\frac{\pi}{3}\right)\right) = 2e^{-i\pi/3} = 1 - \sqrt{3}i$ (Quadrant 4, $\text{Re} > 0$)</li>
    </ul>
    <p>Thus $w_0$ and $w_3$ have positive real part.</p>`,
    solutionZh: String.raw`<p><strong>第一步（化 $z$ 为极坐标）：</strong> 模长 $|z| = 8\sqrt{(-1)^2 + (\sqrt{3})^2} = 16 = 2^4$。因为点 $(-8, 8\sqrt{3})$ 在<strong>第二象限</strong>，主辐角为：
    $$\text{Arg}(z) = \arctan(-\sqrt{3}) + \pi = -\frac{\pi}{3} + \pi = \frac{2\pi}{3}.$$
    <strong>第二步（套用四次方根公式）：</strong> 半径 $r^{1/4} = 16^{1/4} = 2$，辐角 $\phi_k = \frac{2\pi/3 + 2k\pi}{4} = \frac{\pi}{6} + \frac{k\pi}{2}$ $(k = 0, 1, 2, 3)$：</p>
    <ul>
      <li>$k=0:\quad w_0 = 2\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right) = 2e^{i\pi/6} = \sqrt{3} + i$（第一象限，实部为正）</li>
      <li>$k=1:\quad w_1 = 2\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right) = 2e^{i 2\pi/3} = -1 + \sqrt{3}i$（第二象限，实部为负）</li>
      <li>$k=2:\quad w_2 = 2\left(\cos(-\frac{5\pi}{6}) + i\sin(-\frac{5\pi}{6})\right) = 2e^{-i 5\pi/6} = -\sqrt{3} - i$（第三象限，实部为负）</li>
      <li>$k=3:\quad w_3 = 2\left(\cos(-\frac{\pi}{3}) + i\sin(-\frac{\pi}{3})\right) = 2e^{-i\pi/3} = 1 - \sqrt{3}i$（第四象限，实部为正）</li>
    </ul>
    <p>其中实部为正的根是 $w_0 = \sqrt{3} + i$ 与 $w_3 = 1 - \sqrt{3}i$。</p>`
  },
  {
    id: "q-ch3-6",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Section 3.12 & 3.14 (Quartic Polynomial Factorization)",
    sourceTagZh: "讲义 3.12 与 3.14 节综合：四次实系数多项式求根与两类因式分解",
    questionEn: String.raw`<p>Given that $z_1 = 1 - 2i$ is a root of the polynomial equation $p(z) = z^4 - 2z^3 + 6z^2 - 2z + 5 = 0$:</p>
    <p>(a) Find all four roots of $p(z) = 0$ in $\mathbb{C}$.</p>
    <p>(b) Express $p(z)$ as a product of real irreducible factors (Theorem 3.47), and as a product of complex linear factors (Theorem 3.52).</p>`,
    questionZh: String.raw`<p>已知 $z_1 = 1 - 2i$ 是多项式方程 $p(z) = z^4 - 2z^3 + 6z^2 - 2z + 5 = 0$ 的一个根：</p>
    <p>(a) 求出 $p(z) = 0$ 在 $\mathbb{C}$ 中的全部四个根。</p>
    <p>(b) 将 $p(z)$ 分解为<strong>实系数不可约因式</strong>的乘积（定理 3.47），以及<strong>复系数一次因式</strong>的乘积（定理 3.52）。</p>`,
    hintEn: String.raw`Since $p(z)$ has real coefficients, $1 + 2i$ is also a root, giving the quadratic factor $(z-1)^2 + 4 = z^2 - 2z + 5$.`,
    hintZh: String.raw`由实系数共轭复根定理，$1 + 2i$ 也是根，对应实二次因式 $(z-1)^2 + 2^2 = z^2 - 2z + 5$！`,
    answerShortEn: String.raw`Roots: $1 \pm 2i, \pm i$; Real factors: $(z^2 - 2z + 5)(z^2 + 1)$; Complex factors: $(z-1+2i)(z-1-2i)(z-i)(z+i)$.`,
    answerShortZh: String.raw`四根为 $1 \pm 2i, \pm i$；实因式分解 $(z^2-2z+5)(z^2+1)$；复一次因式分解 $(z-1+2i)(z-1-2i)(z-i)(z+i)$。`,
    solutionEn: String.raw`<p><strong>(a)</strong> Since all coefficients of $p(z)$ are real, by Theorem 3.43, $\bar{z}_1 = 1 + 2i$ is also a root. By Corollary 3.45,
    $$q(z) = (z - (1-2i))(z - (1+2i)) = (z - 1)^2 + 4 = z^2 - 2z + 5$$
    divides $p(z)$. By inspection or polynomial division:
    $$z^4 - 2z^3 + 6z^2 - 2z + 5 = z^2(z^2 - 2z + 5) + 1(z^2 - 2z + 5) = (z^2 - 2z + 5)(z^2 + 1).$$
    Solving $z^2 + 1 = 0$ gives $z = \pm i$. Thus the four roots are <strong>$1 - 2i,\; 1 + 2i,\; i,\; -i$</strong>.</p>
    <p><strong>(b)</strong></p>
    <ul>
      <li><strong>Product of real irreducible factors (Theorem 3.47):</strong> $p(z) = (z^2 - 2z + 5)(z^2 + 1)$.</li>
      <li><strong>Product of complex linear factors (Theorem 3.52):</strong> $p(z) = (z - 1 + 2i)(z - 1 - 2i)(z - i)(z + i)$.</li>
    </ul>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 因为 $p(z)$ 系数全为实数，由定理 3.43 知 $\bar{z}_1 = 1 + 2i$ 也是根。由推论 3.45，二次式
    $$z^2 - 2(1)z + (1^2 + (-2)^2) = z^2 - 2z + 5$$
    是 $p(z)$ 的因式。做除法（分组分解）：
    $$p(z) = (z^4 - 2z^3 + 5z^2) + (z^2 - 2z + 5) = (z^2 - 2z + 5)(z^2 + 1).$$
    由 $z^2 + 1 = 0$ 解得另外两根 $z = \pm i$。故全部四个根为 <strong>$1 - 2i,\; 1 + 2i,\; i,\; -i$</strong>。</p>
    <p><strong>(b)</strong></p>
    <ul>
      <li><strong>实系数不可约因式分解（定理 3.47，属于两个实不可约二次因式之积）：</strong>
      $$p(z) = (z^2 - 2z + 5)(z^2 + 1).$$</li>
      <li><strong>复系数一次因式分解（定理 3.52）：</strong>
      $$p(z) = (z - 1 + 2i)(z - 1 - 2i)(z - i)(z + i).$$</li>
    </ul>`
  },
  {
    id: "q-ch3-7",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Roots of Unity Geometric Sum Identity",
    sourceTagZh: "单位根（Roots of Unity）求和恒等式证明与三角应用",
    questionEn: String.raw`<p>Let $n \in \mathbb{N}$ with $n \ge 2$, and let $\omega = \cos\left(\frac{2\pi}{n}\right) + i\sin\left(\frac{2\pi}{n}\right) = e^{2\pi i / n}$ be a primitive $n$-th root of unity.</p>
    <p>(a) Prove that $1 + \omega + \omega^2 + \dots + \omega^{n-1} = 0$.</p>
    <p>(b) Deduce that $\cos\left(\frac{2\pi}{5}\right) + \cos\left(\frac{4\pi}{5}\right) + \cos\left(\frac{6\pi}{5}\right) + \cos\left(\frac{8\pi}{5}\right) = -1$.</p>`,
    questionZh: String.raw`<p>设整数 $n \ge 2$，记 $n$ 次单位根 $\omega = \cos\left(\frac{2\pi}{n}\right) + i\sin\left(\frac{2\pi}{n}\right) = e^{2\pi i / n}$。</p>
    <p>(a) 证明：$1 + \omega + \omega^2 + \dots + \omega^{n-1} = 0$。</p>
    <p>(b) 由此推导：$\cos\left(\frac{2\pi}{5}\right) + \cos\left(\frac{4\pi}{5}\right) + \cos\left(\frac{6\pi}{5}\right) + \cos\left(\frac{8\pi}{5}\right) = -1$。</p>`,
    hintEn: String.raw`Use the polynomial identity $t^n - 1 = (t - 1)(1 + t + t^2 + \dots + t^{n-1})$ from Chapter 4 (p. 38) with $t = \omega \neq 1$!`,
    hintZh: String.raw`利用讲义第 4 章（第 38 页）的因式分解恒等式 $\omega^n - 1 = (\omega - 1)(1 + \omega + \omega^2 + \dots + \omega^{n-1})$，注意 $\omega^n = 1$ 但 $\omega \neq 1$！`,
    answerShortEn: String.raw`Since $\omega^n = 1$ and $\omega \neq 1$, $\frac{\omega^n - 1}{\omega - 1} = 0$; take the real part for $n = 5$.`,
    answerShortZh: String.raw`由 $\omega^n - 1 = (\omega - 1)\sum_{k=0}^{n-1}\omega^k = 0$ 且 $\omega \neq 1$ 得证；取 $n=5$ 并比较实部即得 $-1$。`,
    solutionEn: String.raw`<p><strong>(a) Proof:</strong> By De Moivre's Theorem, $\omega^n = e^{2\pi i} = \cos(2\pi) + i\sin(2\pi) = 1$. Also, since $n \ge 2$, $0 < \frac{2\pi}{n} \le \pi$, so $\omega \neq 1$ (i.e. $\omega - 1 \neq 0$). From the identity
    $$0 = \omega^n - 1 = (\omega - 1)\left(1 + \omega + \omega^2 + \dots + \omega^{n-1}\right),$$
    dividing by $\omega - 1 \neq 0$ yields $1 + \omega + \omega^2 + \dots + \omega^{n-1} = 0$.</p>
    <p><strong>(b)</strong> Setting $n = 5$ in (a), we have $\omega^k = \cos\left(\frac{2k\pi}{5}\right) + i\sin\left(\frac{2k\pi}{5}\right)$. Taking the real part of both sides of $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$:
    $$1 + \cos\left(\frac{2\pi}{5}\right) + \cos\left(\frac{4\pi}{5}\right) + \cos\left(\frac{6\pi}{5}\right) + \cos\left(\frac{8\pi}{5}\right) = 0 \implies \sum_{k=1}^4 \cos\left(\frac{2k\pi}{5}\right) = -1. \quad \square$$</p>`,
    solutionZh: String.raw`<p><strong>(a) 证明：</strong> 由棣莫弗定理，$\omega^n = e^{i 2\pi} = \cos(2\pi) + i\sin(2\pi) = 1$。又因为 $n \ge 2$，辐角 $\frac{2\pi}{n} \in (0, \pi]$，故 $\omega \neq 1$（即 $\omega - 1 \neq 0$）。由代数恒等式：
    $$0 = \omega^n - 1 = (\omega - 1)\left(1 + \omega + \omega^2 + \dots + \omega^{n-1}\right),$$
    两边同除以非零复数 $\omega - 1$，立得 $1 + \omega + \omega^2 + \dots + \omega^{n-1} = 0$。</p>
    <p><strong>(b)</strong> 在 (a) 中取 $n = 5$，由于 $\text{Re}(\omega^k) = \cos\left(\frac{2k\pi}{5}\right)$，对等式 $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$ 两边取实部：
    $$1 + \cos\left(\frac{2\pi}{5}\right) + \cos\left(\frac{4\pi}{5}\right) + \cos\left(\frac{6\pi}{5}\right) + \cos\left(\frac{8\pi}{5}\right) = 0,$$
    移项即得所求余弦和为 $-1$。 $\square$</p>`
  },
  {
    id: "q-ch3-8",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Modulus & Conjugate Proof (Parallelogram Law)",
    sourceTagZh: "模与共轭恒等式证明：复平面平行四边形定律",
    questionEn: String.raw`<p>Using the property $|w|^2 = w\bar{w}$, prove that for any two complex numbers $z_1, z_2 \in \mathbb{C}$:
    $$|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2\left(|z_1|^2 + |z_2|^2\right).$$</p>`,
    questionZh: String.raw`<p>利用复数模与共轭的关系 $|w|^2 = w\bar{w}$，证明对任意复数 $z_1, z_2 \in \mathbb{C}$ 都有<strong>平行四边形定律</strong>：
    $$|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2\left(|z_1|^2 + |z_2|^2\right).$$</p>`,
    hintEn: String.raw`Expand $|z_1 + z_2|^2 = (z_1 + z_2)(\bar{z}_1 + \bar{z}_2)$ and $|z_1 - z_2|^2 = (z_1 - z_2)(\bar{z}_1 - \bar{z}_2)$, then add them!`,
    hintZh: String.raw`千万不要设 $x_1+y_1i$ 暴力展开！直接用 $|z_1 \pm z_2|^2 = (z_1 \pm z_2)(\bar{z}_1 \pm \bar{z}_2)$ 展开相加，交叉项瞬间抵消！`,
    answerShortEn: String.raw`Expand $(z_1+z_2)(\bar{z}_1+\bar{z}_2) + (z_1-z_2)(\bar{z}_1-\bar{z}_2)$; the cross terms $\pm(z_1\bar{z}_2 + z_2\bar{z}_1)$ cancel out.`,
    answerShortZh: String.raw`用 $w\bar{w}$ 展开两项，交叉项 $\pm(z_1\bar{z}_2 + z_2\bar{z}_1)$ 相互抵消，立得 $2(z_1\bar{z}_1 + z_2\bar{z}_2)$。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> Using $|w|^2 = w\bar{w}$ and $\overline{z_1 \pm z_2} = \bar{z}_1 \pm \bar{z}_2$:
    $$\begin{aligned}
    |z_1 + z_2|^2 &= (z_1 + z_2)(\bar{z}_1 + \bar{z}_2) = z_1\bar{z}_1 + z_1\bar{z}_2 + z_2\bar{z}_1 + z_2\bar{z}_2 = |z_1|^2 + z_1\bar{z}_2 + z_2\bar{z}_1 + |z_2|^2, \\
    |z_1 - z_2|^2 &= (z_1 - z_2)(\bar{z}_1 - \bar{z}_2) = z_1\bar{z}_1 - z_1\bar{z}_2 - z_2\bar{z}_1 + z_2\bar{z}_2 = |z_1|^2 - z_1\bar{z}_2 - z_2\bar{z}_1 + |z_2|^2.
    \end{aligned}$$
    Adding the two equations cancels the cross terms $z_1\bar{z}_2 + z_2\bar{z}_1$, giving:
    $$|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2|z_1|^2 + 2|z_2|^2 = 2\left(|z_1|^2 + |z_2|^2\right). \quad \square$$</p>`,
    solutionZh: String.raw`<p><strong>证明：</strong> 由 $|w|^2 = w\bar{w}$ 及共轭的线性性质 $\overline{z_1 \pm z_2} = \bar{z}_1 \pm \bar{z}_2$：
    $$\begin{aligned}
    |z_1 + z_2|^2 &= (z_1 + z_2)(\bar{z}_1 + \bar{z}_2) = z_1\bar{z}_1 + z_1\bar{z}_2 + z_2\bar{z}_1 + z_2\bar{z}_2 = |z_1|^2 + z_1\bar{z}_2 + z_2\bar{z}_1 + |z_2|^2, \\
    |z_1 - z_2|^2 &= (z_1 - z_2)(\bar{z}_1 - \bar{z}_2) = z_1\bar{z}_1 - z_1\bar{z}_2 - z_2\bar{z}_1 + z_2\bar{z}_2 = |z_1|^2 - z_1\bar{z}_2 - z_2\bar{z}_1 + |z_2|^2.
    \end{aligned}$$
    将两式相加，交叉项 $\pm(z_1\bar{z}_2 + z_2\bar{z}_1)$ 完全抵消，立得：
    $$|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2\left(|z_1|^2 + |z_2|^2\right). \quad \square$$
    （几何意义：平行四边形两条对角线的平方和等于四条边的平方和。）</p>`
  },
  {
    id: "q-ch3-9",
    type: "proof",
    difficulty: "hard",
    sourceTagEn: "Unit Circle Möbius Identity Proof",
    sourceTagZh: "单位圆上的复数模恒等式证明（经典压轴证明）",
    questionEn: String.raw`<p>Let $z, w \in \mathbb{C}$ be complex numbers such that $|z| = 1$ and $\bar{z}w \neq 1$. Prove that:
    $$\left|\frac{z - w}{1 - \bar{z}w}\right| = 1.$$</p>`,
    questionZh: String.raw`<p>设复数 $z, w \in \mathbb{C}$ 满足 $|z| = 1$ 且 $\bar{z}w \neq 1$。证明：
    $$\left|\frac{z - w}{1 - \bar{z}w}\right| = 1.$$</p>`,
    hintEn: String.raw`Since $|z| = 1 \iff z\bar{z} = 1$, replace the $1$ in the denominator $1 - \bar{z}w$ with $z\bar{z}$ and factor out $\bar{z}$!`,
    hintZh: String.raw`妙解一招制敌：因为 $|z| = 1 \iff z\bar{z} = 1$，把分母 $1 - \bar{z}w$ 中的 $1$ 替换为 $z\bar{z}$，然后提取公因式 $\bar{z}$！`,
    answerShortEn: String.raw`Write $1 - \bar{z}w = z\bar{z} - \bar{z}w = \bar{z}(z - w)$ and take moduli using $|\bar{z}| = |z| = 1$.`,
    answerShortZh: String.raw`将分母中的 $1$ 写成 $z\bar{z}$，得 $1 - \bar{z}w = \bar{z}(z - w)$，约分后利用 $|\bar{z}| = 1$ 即得证。`,
    solutionEn: String.raw`<p><strong>Method 1 (Factoring via $z\bar{z} = 1$):</strong> Since $|z| = 1$, we have $z\bar{z} = |z|^2 = 1$ and $|\bar{z}| = |z| = 1$. Replace $1$ in the denominator by $z\bar{z}$:
    $$1 - \bar{z}w = z\bar{z} - \bar{z}w = \bar{z}(z - w).$$
    If $z = w$, then $\bar{z}w = \bar{z}z = 1$, which is excluded by $\bar{z}w \neq 1$! Thus $z - w \neq 0$, and:
    $$\left|\frac{z - w}{1 - \bar{z}w}\right| = \left|\frac{z - w}{\bar{z}(z - w)}\right| = \frac{1}{|\bar{z}|} = \frac{1}{1} = 1.$$
    <strong>Method 2 (Squaring both sides):</strong> Compute $|z - w|^2 - |1 - \bar{z}w|^2 = (z-w)(\bar{z}-\bar{w}) - (1-\bar{z}w)(1-z\bar{w}) = (1 + |w|^2 - z\bar{w} - \bar{z}w) - (1 + |z|^2|w|^2 - z\bar{w} - \bar{z}w) = 0$ since $|z|^2 = 1$. $\square$</p>
    <p><strong>Finish Method 2 carefully:</strong> Equal squares imply equal moduli because both moduli are non-negative real numbers. The hypothesis $\bar zw\ne1$ also ensures $|1-\bar zw|>0$, so division by this modulus is allowed. Thus $|z-w|^2=|1-\bar zw|^2$ really does yield $|z-w|/|1-\bar zw|=1$.</p>`,
    solutionZh: String.raw`<p><strong>证法一（巧用 $1 = z\bar{z}$ 提公因式——3行秒杀）：</strong> 因为 $|z| = 1$，所以 $z\bar{z} = |z|^2 = 1$，且 $|\bar{z}| = |z| = 1$。将分母中的 $1$ 改写为 $z\bar{z}$：
    $$1 - \bar{z}w = z\bar{z} - \bar{z}w = \bar{z}(z - w).$$
    于是：
    $$\left|\frac{z - w}{1 - \bar{z}w}\right| = \left|\frac{z - w}{\bar{z}(z - w)}\right| = \frac{|z - w|}{|\bar{z}|\cdot |z - w|} = \frac{1}{|\bar{z}|} = 1.$$
    （注：若 $z = w$，则 $\bar{z}w = |z|^2 = 1$，与已知 $\bar{z}w \neq 1$ 矛盾，故 $z - w \neq 0$，可合法约分！）</p>
    <p><strong>证法二（平方展开比较法）：</strong> 利用 $|u|^2 = u\bar{u}$ 计算分子与分母模的平方：
    $$|z - w|^2 = (z - w)(\bar{z} - \bar{w}) = |z|^2 - z\bar{w} - \bar{z}w + |w|^2 = 1 - z\bar{w} - \bar{z}w + |w|^2,$$
    $$|1 - \bar{z}w|^2 = (1 - \bar{z}w)(1 - z\bar{w}) = 1 - z\bar{w} - \bar{z}w + |z|^2|w|^2 = 1 - z\bar{w} - \bar{z}w + |w|^2.$$
    分子与分母模的平方完全相等，开方即得模为 $1$。 $\square$</p>
    <p><strong>证法二最后一步的依据：</strong> 两个模都是非负实数，因此模的平方相等可以推出模相等；题设 $\bar zw\ne1$ 又保证 $|1-\bar zw|>0$，可合法相除。这样，$|z-w|^2=|1-\bar zw|^2$ 才完整推出 $|z-w|/|1-\bar zw|=1$。</p>`
  },
  {
    id: "q-ch3-10",
    type: "proof",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Theorem 3.43 Extension (Polynomials)",
    sourceTagZh: "讲义定理 3.43 拓展：复合实系数多项式 p(z^2) = 0 的四根对称性证明",
    questionEn: String.raw`<p>Let $p(z) = a_n z^n + a_{n-1} z^{n-1} + \dots + a_1 z + a_0$ be a polynomial with <strong>real coefficients</strong> ($a_k \in \mathbb{R}$). Define $Q(z) := p(z^2)$. Prove that if $z_0 \in \mathbb{C}$ is a root of $Q(z) = 0$, then $-z_0,\; \bar{z}_0$, and $-\bar{z}_0$ are also roots of $Q(z) = 0$.</p>`,
    questionZh: String.raw`<p>设 $p(z) = a_n z^n + a_{n-1} z^{n-1} + \dots + a_1 z + a_0$ 为<strong>实系数</strong>多项式（$a_k \in \mathbb{R}$），定义 $Q(z) := p(z^2)$。证明：若 $z_0 \in \mathbb{C}$ 是 $Q(z) = 0$ 的一个根，则 $-z_0,\; \bar{z}_0$ 以及 $-\bar{z}_0$ 也全都是 $Q(z) = 0$ 的根。</p>`,
    hintEn: String.raw`Use $(-z_0)^2 = z_0^2$, and apply Theorem 3.43 (or conjugate properties $\overline{p(w)} = p(\bar{w})$) to $Q(z)$ since $Q(z)$ also has real coefficients!`,
    hintZh: String.raw`利用 $(-z_0)^2 = z_0^2$，并注意 $Q(z)$ 本身也是实系数多项式（或直接利用 $\overline{p(w)} = p(\bar{w})$ 及 $\overline{z_0^2} = (\bar{z}_0)^2$）！`,
    answerShortEn: String.raw`$Q(-z_0) = p((-z_0)^2) = p(z_0^2) = 0$, and since $Q(z)$ has real coefficients, Theorem 3.43 gives $Q(\bar{z}_0) = 0$ and $Q(-\bar{z}_0) = 0$.`,
    answerShortZh: String.raw`由 $(-z_0)^2 = z_0^2$ 得 $-z_0$ 是根；又 $Q(z)$ 系数全为实数，由共轭复根定理（定理 3.43）知 $\bar{z}_0$ 与 $-\bar{z}_0$ 也是根。`,
    solutionEn: String.raw`<p><strong>Proof:</strong> Suppose $Q(z_0) = p(z_0^2) = 0$.</p>
    <ol>
      <li>For $-z_0$: Since $(-z_0)^2 = z_0^2$, we have $Q(-z_0) = p((-z_0)^2) = p(z_0^2) = Q(z_0) = 0$. Thus $-z_0$ is a root of $Q(z) = 0$.</li>
      <li>For $\bar{z}_0$ and $-\bar{z}_0$: Since $p(z)$ has real coefficients, $Q(z) = \sum_{k=0}^n a_k z^{2k}$ is also a polynomial with real coefficients. By Theorem 3.43 (Conjugate Root Theorem), the complex conjugates of the roots $z_0$ and $-z_0$, which are $\bar{z}_0$ and $\overline{-z_0} = -\bar{z}_0$, are also roots of $Q(z) = 0$. (Explicitly: $Q(\bar{z}_0) = p((\bar{z}_0)^2) = p(\overline{z_0^2}) = \overline{p(z_0^2)} = \bar{0} = 0$.) $\square$</li>
    </ol>`,
    solutionZh: String.raw`<p><strong>证明：</strong> 设 $Q(z_0) = p(z_0^2) = 0$。</p>
    <ol>
      <li><strong>证明 $-z_0$ 是根：</strong> 因为 $(-z_0)^2 = z_0^2$，故 $Q(-z_0) = p((-z_0)^2) = p(z_0^2) = 0$，即 $-z_0$ 是 $Q(z)=0$ 的根。</li>
      <li><strong>证明 $\bar{z}_0$ 与 $-\bar{z}_0$ 是根：</strong> 因为 $p(z)$ 的系数 $a_k \in \mathbb{R}$ 全为实数，故由式 (3.20) 及共轭乘法性质 $(\bar{z}_0)^2 = \overline{z_0^2}$ 可得：
      $$Q(\bar{z}_0) = p\left((\bar{z}_0)^2\right) = p\left(\overline{z_0^2}\right) = \overline{p(z_0^2)} = \bar{0} = 0.$$
      再由第 1 步结论（将 $z_0$ 换为 $\bar{z}_0$），立知 $-\bar{z}_0$ 满足 $Q(-\bar{z}_0) = Q(\bar{z}_0) = 0$。故四者全为 $Q(z)=0$ 的根。 $\square$</li>
    </ol>`
  },
  {
    id: "q-ch3-11",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Section 3.17 Extension (Argand Diagram Loci)",
    sourceTagZh: "讲义 3.17 节复平面几何轨迹与模的最值问题",
    questionEn: String.raw`<p>(a) Describe geometrically and find the Cartesian equation of the set of points $z = x + yi \in \mathbb{C}$ satisfying $|z - 2i| = |z + 4|$.</p>
    <p>(b) If $z \in \mathbb{C}$ satisfies the inequality $|z - (3 + 4i)| \le 2$, find the maximum and minimum possible values of $|z|$.</p>`,
    questionZh: String.raw`<p>(a) 说明满足 $|z - 2i| = |z + 4|$ 的复数 $z = x + yi \in \mathbb{C}$ 在阿甘特图上的几何意义，并求出其直角坐标方程。</p>
    <p>(b) 若复数 $z \in \mathbb{C}$ 满足不等式 $|z - (3 + 4i)| \le 2$，求 $|z|$ 的最大值与最小值。</p>`,
    hintEn: String.raw`In (a), $|z - 2i| = |z - (-4)|$ means $z$ is equidistant from $2i = (0,2)$ and $-4 = (-4,0)$! In (b), $|z - z_0| \le 2$ is a closed disk centered at $z_0 = 3+4i$ (distance $5$ from the origin) with radius $R = 2$.`,
    hintZh: String.raw`(a) $|z - 2i| = |z - (-4)|$ 表示到点 $(0,2)$ 与 $(-4,0)$ 距离相等的点的轨迹（垂直平分线）！(b) $|z - (3+4i)| \le 2$ 是以 $(3,4)$ 为圆心（到原点距离为 $5$）、半径为 $2$ 的闭圆盘！`,
    answerShortEn: String.raw`(a) Perpendicular bisector $2x + y + 3 = 0$; (b) $\max |z| = 5 + 2 = 7$, $\min |z| = 5 - 2 = 3$.`,
    answerShortZh: String.raw`(a) 线段垂直平分线 $2x + y + 3 = 0$；(b) 最大值 $5 + 2 = 7$，最小值 $5 - 2 = 3$。`,
    solutionEn: String.raw`<p><strong>(a)</strong> By Theorem 3.57, $|z - 2i| = |z - (-4)|$ represents the set of points in the Argand diagram equidistant from $z_1 = 2i$ (point $(0, 2)$) and $z_2 = -4$ (point $(-4, 0)$), which is the <strong>perpendicular bisector</strong> of the line segment joining $(0, 2)$ and $(-4, 0)$.<br/>
    Algebraically, substituting $z = x + yi$ and squaring both sides:
    $$x^2 + (y - 2)^2 = (x + 4)^2 + y^2 \implies x^2 + y^2 - 4y + 4 = x^2 + 8x + 16 + y^2 \implies 8x + 4y + 12 = 0 \implies \mathbf{2x + y + 3 = 0}.$$</p>
    <p><strong>(b)</strong> By Theorem 3.57 and Corollary 3.59, $|z - (3 + 4i)| \le 2$ is the closed disk with centre $z_0 = 3 + 4i$ and radius $r = 2$. The distance from the origin $0$ to the centre $z_0$ is $|z_0| = \sqrt{3^2 + 4^2} = 5$. By geometry (or triangle inequality $||z_0| - |z - z_0|| \le |z| \le |z_0| + |z - z_0|$):
    $$\min |z| = |z_0| - r = 5 - 2 = \mathbf{3}, \qquad \max |z| = |z_0| + r = 5 + 2 = \mathbf{7}.$$</p>`,
    solutionZh: String.raw`<p><strong>(a)</strong> 由讲义定理 3.57，$|z - 2i| = |z - (-4)|$ 的几何意义是阿甘特图上到点 $A(0, 2)$ 与点 $B(-4, 0)$ 距离相等的点的轨迹，即线段 $AB$ 的<strong>垂直平分线</strong>。<br/>
    代数方程：设 $z = x + yi$ $(x, y \in \mathbb{R})$，两边平方得：
    $$x^2 + (y - 2)^2 = (x + 4)^2 + y^2 \implies -4y + 4 = 8x + 16 \implies \mathbf{2x + y + 3 = 0}.$$</p>
    <p><strong>(b)</strong> 由推论 3.58–3.59，不等式 $|z - (3 + 4i)| \le 2$ 表示以 $z_0 = 3 + 4i$（即点 $(3,4)$）为圆心、半径 $r = 2$ 的实心闭圆盘。圆心到原点的距离为 $|z_0| = \sqrt{3^2 + 4^2} = 5$。圆盘上的点到原点距离 $|z|$ 的最大值为圆心距加半径，最小值为圆心距减半径：
    $$\max |z| = 5 + 2 = \mathbf{7} \quad (\text{在 } z = \frac{7}{5}(3+4i) \text{ 处取到}), \qquad \min |z| = 5 - 2 = \mathbf{3} \quad (\text{在 } z = \frac{3}{5}(3+4i) \text{ 处取到}).$$</p>`
  },
  {
    id: "q-ch3-12",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: "Lecture Notes Section 3.14 (Multiplicity & Real Polynomials)",
    sourceTagZh: "讲义 3.14 节根的代数重数（Multiplicity）与最低次实系数多项式构造",
    questionEn: String.raw`<p>Find the monic polynomial $p(z)$ of lowest possible degree with <strong>real coefficients</strong> such that $z = 2$ is a root of algebraic multiplicity $2$, and $z = 1 - \sqrt{3}i$ is also a root. Write $p(z)$ both in factorised real form and in expanded form.</p>`,
    questionZh: String.raw`<p>求次数最低的首一<strong>实系数</strong>多项式 $p(z)$（即最高次项系数为 1），使得 $z = 2$ 是代数重数（Algebraic Multiplicity）为 $2$ 的根，且 $z = 1 - \sqrt{3}i$ 也是它的根。分别写出 $p(z)$ 的实因式分解形式与展开形式。</p>`,
    hintEn: String.raw`Since $p(z)$ has real coefficients, $1 + \sqrt{3}i$ must also be a root! So $p(z) = (z - 2)^2 ((z - 1)^2 + 3)$.`,
    hintZh: String.raw`因为 $p(z)$ 是实系数多项式，由定理 3.43 知共轭复数 $1 + \sqrt{3}i$ 也必须是根！因此最低次数为 $2 + 2 = 4$ 次。`,
    answerShortEn: String.raw`$p(z) = (z - 2)^2(z^2 - 2z + 4) = z^4 - 6z^3 + 16z^2 - 24z + 16$.`,
    answerShortZh: String.raw`$p(z) = (z - 2)^2(z^2 - 2z + 4) = z^4 - 6z^3 + 16z^2 - 24z + 16$。`,
    solutionEn: String.raw`<p>Since $p(z)$ has real coefficients and $1 - \sqrt{3}i$ is a non-real root, by Theorem 3.43 its conjugate $1 + \sqrt{3}i$ must also be a root, and by Corollary 3.45 the real irreducible quadratic
    $$(z - (1 - \sqrt{3}i))(z - (1 + \sqrt{3}i)) = (z - 1)^2 + (\sqrt{3})^2 = z^2 - 2z + 4$$
    is a factor of $p(z)$. Since $z = 2$ has algebraic multiplicity $2$, $(z - 2)^2$ is also a factor. Thus the monic real polynomial of lowest degree has degree $2 + 2 = 4$:</p>
    <ul>
      <li><strong>Factorised Real Form:</strong> $p(z) = (z - 2)^2(z^2 - 2z + 4)$.</li>
      <li><strong>Expanded Form:</strong> $p(z) = (z^2 - 4z + 4)(z^2 - 2z + 4) = z^4 - 6z^3 + 16z^2 - 24z + 16$.</li>
    </ul>`,
    solutionZh: String.raw`<p>因为 $p(z)$ 是实系数多项式，且 $1 - \sqrt{3}i$ 是非实复根，由<strong>定理 3.43</strong> 知其共轭 $1 + \sqrt{3}i$ 也必是根。由<strong>推论 3.45</strong>，这对共轭复根构成实不可约二次因式：
    $$(z - 1)^2 + (\sqrt{3})^2 = z^2 - 2z + 4.$$
    又因为实根 $z = 2$ 的代数重数为 $2$，必含因式 $(z - 2)^2$。因此次数最低的首一实系数多项式为 4 次多项式：</p>
    <ul>
      <li><strong>实因式分解形式：</strong> $p(z) = (z - 2)^2(z^2 - 2z + 4)$；</li>
      <li><strong>展开形式：</strong> $p(z) = (z^2 - 4z + 4)(z^2 - 2z + 4) = z^4 - 6z^3 + 16z^2 - 24z + 16$。</li>
    </ul>`
  },
  {
    id: "q-ch3-feedback-1",
    type: "calc",
    difficulty: "hard",
    sourceTagEn: String.raw`Adapted exercise: Complex Roots & Reversible Substitution`,
    sourceTagZh: String.raw`改编例题：复数开方、分式代换与反向验证`,
    questionEn: String.raw`<p>(a) Find all $z\in\mathbb C$ such that $(z+1)^3+(z-1)^3=0$.</p><p>(b) For a general positive integer $n$, solve $(z+1)^n+(z-1)^n=0$ by setting $w=(z+1)/(z-1)$. Explain why the substitution is valid and why it does not lose or add solutions.</p>`,
    questionZh: String.raw`<p>(a) 求满足 $(z+1)^3+(z-1)^3=0$ 的全部复数 $z$。</p><p>(b) 对一般正整数 $n$，令 $w=(z+1)/(z-1)$，求解 $(z+1)^n+(z-1)^n=0,$ 并说明代换为何合法、为何不会漏解或增根。</p>`,
    hintEn: String.raw`Check $z=1$ first. Then $w^n=-1$ and $z=(w+1)/(w-1)$. No root of $w^n=-1$ can equal $1$.`,
    hintZh: String.raw`先检查 $z=1$，再化成 $w^n=-1$ 并解出 $z=(w+1)/(w-1)$。注意 $w^n=-1$ 的根不可能等于 $1$。`,
    answerShortEn: String.raw`(a) $z=0,\pm\sqrt3i$. (b) $z_k=(w_k+1)/(w_k-1)$, where $w_k=e^{(2k+1)\pi i/n}$ and $k=0,\ldots,n-1$.`,
    answerShortZh: String.raw`(a) $z=0,\pm\sqrt3i$；(b) $w_k=e^{(2k+1)\pi i/n}$，$z_k=(w_k+1)/(w_k-1)$，$k=0,\ldots,n-1$。`,
    solutionEn: String.raw`<p><strong>(a) Direct expansion:</strong> $(z+1)^3+(z-1)^3=2z^3+6z=2z(z^2+3)$. Thus $z=0$ or $z^2=-3$, giving $0,\sqrt3i,-\sqrt3i$.</p><p><strong>(b) Forward reduction:</strong> At $z=1$, the left side is $2^n\ne0$, so no solution is lost by dividing by $(z-1)^n$. We obtain $w^n=-1$. By the $n$-th-root formula, its distinct roots are $w_k=e^{(2k+1)\pi i/n},\qquad k=0,\ldots,n-1.$ Since $1^n\ne-1$, each $w_k\ne1$, so solving $w_k(z-1)=z+1$ gives $z_k=\frac{w_k+1}{w_k-1}.$</p><p><strong>Reverse check and completeness:</strong> For every candidate, $z_k-1=2/(w_k-1)\ne0$ and $(z_k+1)/(z_k-1)=w_k$. Hence $(z_k+1)^n+(z_k-1)^n=(z_k-1)^n(w_k^n+1)=0$. Every original solution produces one of the listed $w_k$, and the inverse formula gives exactly one $z_k$ for it; different $w_k$ cannot give the same $z_k$. Thus there are exactly $n$ distinct solutions. No primality assumption on $n$ is needed.</p>`,
    solutionZh: String.raw`<p><strong>(a) 直接展开：</strong> $(z+1)^3+(z-1)^3=2z^3+6z=2z(z^2+3)$，因此 $z=0$ 或 $z^2=-3$，全部解为 $0,\sqrt3i,-\sqrt3i$。</p><p><strong>(b) 正向化简：</strong> 当 $z=1$ 时，原式左侧为 $2^n\ne0$，所以排除它后可合法除以 $(z-1)^n$，得到 $w^n=-1$。由复数的 $n$ 次根公式，全部不同的根为 $w_k=e^{(2k+1)\pi i/n},\qquad k=0,\ldots,n-1.$ 由于 $1^n\ne-1$，每个 $w_k$ 都不等于 $1$，故可由 $w_k(z-1)=z+1$ 解得 $z_k=\frac{w_k+1}{w_k-1}.$</p><p><strong>反向验算与完整性：</strong> 对每个候选值都有 $z_k-1=2/(w_k-1)\ne0$，并且 $(z_k+1)/(z_k-1)=w_k$，于是 $(z_k+1)^n+(z_k-1)^n=(z_k-1)^n(w_k^n+1)=0$。每个原方程的解都会产生一个已列出的 $w_k$，而逆公式又唯一确定对应的 $z_k$；不同的 $w_k$ 也不可能得到同一个 $z_k$。因此恰好有 $n$ 个不同的解，整个论证<strong>不要求 $n$ 为素数</strong>。</p>`
  },
  {
    id: "q-ch3-feedback-2",
    type: "calc",
    difficulty: "medium",
    sourceTagEn: String.raw`Adapted exercise: Real Coefficients & Conjugate Roots`,
    sourceTagZh: String.raw`改编例题：实系数条件、共轭根与全部根`,
    questionEn: String.raw`<p>Let $a,b\in\mathbb R$ and $p(z)=z^4+az^3+bz^2+az+1.$ Given that $1+i$ is a root, find $a,b$, factorise $p$ into real irreducible factors, and find all its complex roots.</p>`,
    questionZh: String.raw`<p>设 $a,b\in\mathbb R$，且 $p(z)=z^4+az^3+bz^2+az+1.$ 已知 $1+i$ 是一个根，求 $a,b$，把 $p$ 分解为实数域上的不可约因式，并求全部复根。</p>`,
    hintEn: String.raw`Use $(1+i)^2=2i$, $(1+i)^3=-2+2i$, $(1+i)^4=-4$. Then use the conjugate root $1-i$.`,
    hintZh: String.raw`先算 $(1+i)^2=2i$、$(1+i)^3=-2+2i$、$(1+i)^4=-4$，再利用共轭根 $1-i$。`,
    answerShortEn: String.raw`$a=-3$, $b=9/2$; $p(z)=(z^2-2z+2)(z^2-z+1/2)$; roots $1\pm i,(1\pm i)/2$.`,
    answerShortZh: String.raw`$a=-3$、$b=9/2$；$p(z)=(z^2-2z+2)(z^2-z+1/2)$；根为 $1\pm i,(1\pm i)/2$。`,
    solutionEn: String.raw`<p><strong>Step 1 (Determine the coefficients):</strong> Substitution gives $0=p(1+i)=(-3-a)+(3a+2b)i.$ Because $a,b$ are real, both displayed components are real numbers, so $-3-a=0$ and $3a+2b=0$. Thus $a=-3$ and $b=9/2$.</p><p><strong>Step 2 (Use the real-coefficient condition):</strong> By Theorem 3.43, $1-i$ is also a root. Their quadratic factor is $(z-(1+i))(z-(1-i))=z^2-2z+2$. Polynomial division gives $p(z)=(z^2-2z+2)(z^2-z+\tfrac12).$ The discriminants are $-4$ and $-1$, so both quadratic factors are irreducible over $\mathbb R$.</p><p><strong>Step 3 (All roots and check):</strong> The second quadratic has roots $(1+i)/2,(1-i)/2$. Together with $1\pm i$, these are four distinct roots. Expanding the factors gives $z^4-3z^3+(9/2)z^2-3z+1$, verifying the coefficients and completeness of the factorisation.</p>`,
    solutionZh: String.raw`<p><strong>第一步（确定系数）：</strong> 代入已知根得 $0=p(1+i)=(-3-a)+(3a+2b)i.$ 因为 $a,b$ 为实数，式中实部、虚部系数均为实数，故 $-3-a=0$、$3a+2b=0$，解得 $a=-3$、$b=9/2$。</p><p><strong>第二步（使用实系数条件）：</strong> 由共轭根定理 3.43，$1-i$ 也是根，因此 $(z-(1+i))(z-(1-i))=z^2-2z+2$ 是一个因式。多项式除法得到 $p(z)=(z^2-2z+2)(z^2-z+\tfrac12).$ 两个二次因式的判别式分别为 $-4$ 与 $-1$，所以它们在实数域上都不可约。</p><p><strong>第三步（求全部根并验算）：</strong> 第二个因式给出根 $(1+i)/2,(1-i)/2$；连同 $1\pm i$，共有四个不同的根。把因式乘回去，得到 $z^4-3z^3+(9/2)z^2-3z+1$，与求出的系数完全一致，也验证了分解没有遗漏。</p>`
  }
];

/* Course: mfc | ch13_partials.js — Week 2 Lecture L12 (Sections 13.1–13.2 · Non-Examinable Enrichment) */
CourseHub.data("mfc").ch13 = {
  id: "ch13",
  number: "Chapter 13 · Week 2 (L12 · Non-Examinable)",
  titleEn: "Partial and Directional Derivatives (Optional / Non-Examinable)",
  titleZh: "第 13 章：偏导数与方向导数（选学不考 · 多元微积分前瞻）",
  subtitleEn: "[NON-EXAMINABLE ENRICHMENT] Interior points of D ⊆ ℝ², first-order partial derivatives ∂f/∂x and ∂f/∂y by freezing variables, unit direction vectors u₁² + u₂² = 1, and directional derivatives D_u f(a, b) = φ'(0) along 1D slices.",
  subtitleZh: "【讲义明确标注：Non-examinable 选学不考】二元函数定义域内点、固定其余变量的一阶偏导数 ∂f/∂x 与 ∂f/∂y、单位方向向量归一化 u₁² + u₂² = 1、以及沿任意射线切片的一维导数——方向导数 D_u f(a, b) = φ'(0)。",
  examWeight: "选学不考 · Non-Examinable（讲义 p. 137 / PDF p. 143 明确声明不纳入期末考核，供后续多元微积分衔接拓展）",
  keyTakeaways: [
    {
      en: "[Non-examinable Notice] Lecture Notes Chapter 13 (L12, pp. 137–139 / PDF pp. 143–145) is explicitly marked 'Non-examinable' in the course syllabus—it bridges 1D derivatives to multivariable calculus by reducing 2D rates of change back to 1D derivatives!",
      zh: "【选学不考提示】讲义第 13 章（L12，pp. 137–139 / PDF 第 143–145 页）开篇明确标注为 Non-examinable（不计入考试范围），旨在展示如何把二元函数的变化率无缝还原为一元导数！"
    },
    {
      en: "Partial Derivatives (Def. 13.1): $f_x(a, b) = \\frac{\\partial f}{\\partial x}(a, b) = \\lim_{h\\to 0}\\frac{f(a+h,b)-f(a,b)}{h}$ freezes $y = b$ as a constant; $f_y(a, b) = \\frac{\\partial f}{\\partial y}(a, b) = \\lim_{k\\to 0}\\frac{f(a,b+k)-f(a,b)}{k}$ freezes $x = a$ as a constant.",
      zh: "一阶偏导数（定义 13.1）：求 $\\frac{\\partial f}{\\partial x}(a,b)$ 时把 $y$ 完全视作常数对 $x$ 求一元导数；求 $\\frac{\\partial f}{\\partial y}(a,b)$ 时把 $x$ 完全视作常数对 $y$ 求一元导数（纯含另一变量的项导数为 $0$！）。"
    },
    {
      en: "Directional Derivative (Def. 13.4): Given a UNIT vector $u = (u_1, u_2)$ with $u_1^2 + u_2^2 = 1$, define the 1D slice $\\varphi(t) = f(a + tu_1, b + tu_2)$; then $D_u f(a, b) := \\lim_{t\\to 0}\\frac{f(a+tu_1,b+tu_2)-f(a,b)}{t} = \\varphi'(0)$.",
      zh: "方向导数（定义 13.4）：给定满足 $u_1^2 + u_2^2 = 1$ 的单位向量 $u = (u_1, u_2)$，构造一维射线切片 $\\varphi(t) = f(a + tu_1, b + tu_2)$，则方向导数就是一元函数 $\\varphi(t)$ 在 $t = 0$ 处的导数 $\\varphi'(0)$！"
    },
    {
      en: "Unit-Vector Guard: Partial derivatives are the coordinate special cases $D_{(1,0)}f = f_x$ and $D_{(0,1)}f = f_y$. If a direction is given by a non-unit vector $v = (v_1, v_2) \\neq (0,0)$, ALWAYS normalise to $u = \\frac{v}{\\sqrt{v_1^2+v_2^2}}$ first!",
      zh: "单位化铁律：偏导数正是沿坐标轴单位向量 $e_1=(1,0),\\ e_2=(0,1)$ 的方向导数特例！若题目给出非单位方向向量 $v = (v_1, v_2)$，必须先除以模长 $\\sqrt{v_1^2 + v_2^2}$ 归一化为单位向量 $u$，否则速率会被模长放大！"
    }
  ],
  sections: [
    {
      id: "13.1",
      titleEn: "13.1 Interior Points in ℝ² & First-Order Partial Derivatives (L12 · Non-Examinable)",
      titleZh: "13.1 二维定义域内点与一阶偏导数 ∂f/∂x, ∂f/∂y (L12 · 选学不考)",
      intuition: {
        en: String.raw`<p><strong>📌 Non-Examinable Status:</strong> Chapter 13 (Lecture 12) is optional enrichment material and will <strong>not</strong> appear on the J1MFC exam.</p>
        <p><strong>Slicing a Mountain East–West vs. North–South:</strong> Think of $z = f(x, y)$ as the altitude of a mountain above map coordinates $(x, y)$. Walking strictly east holds latitude $y = b$ fixed, turning the surface into a 1D curve $x \mapsto f(x, b)$ whose slope is $\frac{\partial f}{\partial x}(a, b)$; walking strictly north holds longitude $x = a$ fixed, giving slope $\frac{\partial f}{\partial y}(a, b)$!</p>`,
        zh: String.raw`<p><strong>📌 考纲免考声明：</strong> 本章（第 12 讲）在讲义标题下方明确注有 <em>Non-examinable</em>（选学不考），仅作多元微积分衔接阅读。</p>
        <p><strong>用竖直平面切地形曲面的几何直觉：</strong> 把二元函数 $z = f(x, y)$ 想象成一座起伏的山峰。站在 $(a, b)$ 处若只朝正东走（锁死 $y = b$ 不动），脚下山路就是一条普通的一元曲线 $x \mapsto f(x, b)$，其切线斜率便是对 $x$ 的偏导数 $f_x(a, b)$；若只朝正北走（锁死 $x = a$ 不动），山路斜率便是对 $y$ 的偏导数 $f_y(a, b)$！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 13.1 & Examples 13.2–13.3 (Interior Points & Partial Derivatives)",
          labelZh: "定义 13.1 与例 13.2–13.3（二维内点定义与“冻结变量”求偏导实战）",
          contentEn: String.raw`<p><strong>Interior Point in $\mathbb{R}^2$:</strong> Let $D \subseteq \mathbb{R}^2$ and $(a, b) \in D$. We call $(a, b)$ an <em>interior point</em> of $D$ if there exists $r > 0$ such that the open disc $B_r(a, b) = \{(x, y) \in \mathbb{R}^2 : (x - a)^2 + (y - b)^2 < r^2\} \subseteq D$.</p>
          <p><strong>Definition 13.1 (Partial Derivatives):</strong> For $f : D \to \mathbb{R}$ at an interior point $(a, b) \in D$,</p>
          $$\frac{\partial f}{\partial x}(a, b) = f_x(a, b) := \lim_{h\to 0} \frac{f(a + h, b) - f(a, b)}{h}, \qquad \frac{\partial f}{\partial y}(a, b) = f_y(a, b) := \lim_{k\to 0} \frac{f(a, b + k) - f(a, b)}{k},$$
          <p>whenever these 1D limits exist.</p>
          <ul>
            <li><strong>Example 13.2 ($f(x, y) = x^2 y + 3xy^2 - 4y$ on $\mathbb{R}^2$):</strong>
              <ul>
                <li>Treat $y$ as constant: $f_x(x, y) = 2xy + 3y^2 + 0 = 2xy + 3y^2 \implies f_x(1, 2) = 2(1)(2) + 3(4) = \mathbf{16}$.</li>
                <li>Treat $x$ as constant: $f_y(x, y) = x^2 + 6xy - 4 \implies f_y(1, 2) = 1^2 + 6(1)(2) - 4 = \mathbf{9}$.</li>
              </ul>
            </li>
            <li><strong>Example 13.3 ($g(x, y) = e^{xy} + x\log y$ on $D = \{(x, y) \in \mathbb{R}^2 : y > 0\}$):</strong> By the 1D Chain Rule with the other variable frozen:
              $$g_x(x, y) = y e^{xy} + \log y, \qquad\qquad g_y(x, y) = x e^{xy} + \frac{x}{y}.$$</li>
          </ul>`,
          contentZh: String.raw`<p><strong>$\mathbb{R}^2$ 中的内点：</strong> 设 $(a, b) \in D \subseteq \mathbb{R}^2$。若存在半径 $r > 0$ 使开圆盘 $\{(x, y) \in \mathbb{R}^2 : (x - a)^2 + (y - b)^2 < r^2\} \subseteq D$，则称 $(a, b)$ 为 $D$ 的内点（保证从 $(a,b)$ 朝任何方向微移一步都不会掉出定义域）。</p>
          <p><strong>定义 13.1（一阶偏导数）：</strong> 设 $(a, b)$ 为 $D$ 的内点，若下列一元差商极限存在，则分别称为 $f$ 在 $(a, b)$ 处对 $x$ 和对 $y$ 的偏导数：</p>
          $$\frac{\partial f}{\partial x}(a, b) = f_x(a, b) := \lim_{h\to 0} \frac{f(a + h, b) - f(a, b)}{h}, \qquad \frac{\partial f}{\partial y}(a, b) = f_y(a, b) := \lim_{k\to 0} \frac{f(a, b + k) - f(a, b)}{k}.$$
          <ul>
            <li><strong>例 13.2（多项式 $f(x, y) = x^2 y + 3xy^2 - 4y$）：</strong>
              <ul>
                <li>冻结 $y$ 看作常数（注意 $-4y$ 不含 $x$，对 $x$ 求导直接归零！）：$f_x(x, y) = 2xy + 3y^2 \implies f_x(1, 2) = 4 + 12 = \mathbf{16}$；</li>
                <li>冻结 $x$ 看作常数：$f_y(x, y) = x^2 + 6xy - 4 \implies f_y(1, 2) = 1 + 12 - 4 = \mathbf{9}$。</li>
              </ul>
            </li>
            <li><strong>例 13.3（超越函数 $g(x, y) = e^{xy} + x\log y$，定义域 $y > 0$）：</strong> 冻结另一变量后直接套第 4 章链式法则：
              $$g_x(x, y) = y e^{xy} + \log y, \qquad\qquad g_y(x, y) = x e^{xy} + \frac{x}{y}.$$</li>
          </ul>`
        }
      ]
    },
    {
      id: "13.2",
      titleEn: "13.2 Unit Vectors & Directional Derivatives D_u f(a, b) (L12 · Non-Examinable)",
      titleZh: "13.2 单位方向向量与方向导数 D_u f(a, b) = φ'(0) (L12 · 选学不考)",
      intuition: {
        en: String.raw`<p><strong>Walking in ANY Compass Direction $u = (u_1, u_2)$:</strong> Why restrict ourselves to east $(1, 0)$ and north $(0, 1)$? Given any unit vector $u = (u_1, u_2)$ ($u_1^2 + u_2^2 = 1$), after walking distance $t$ from $(a, b)$ you stand at $(a + t u_1, b + t u_2)$ at altitude $\varphi(t) = f(a + t u_1, b + t u_2)$. Differentiating the ordinary 1D function $\varphi(t)$ at $t = 0$ gives the instantaneous slope in direction $u$!</p>`,
        zh: String.raw`<p><strong>沿任意罗盘方位角行走的坡度：</strong> 既然能朝正东 $(1, 0)$ 和正北 $(0, 1)$ 切一刀，当然也能朝东北方 $\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ 或任意单位向量 $u = (u_1, u_2)$（模长 $\sqrt{u_1^2 + u_2^2} = 1$）切一刀！从 $(a, b)$ 出发沿 $u$ 走有向距离 $t$ 到达 $(a + tu_1, b + tu_2)$，海拔高度变成关于 $t$ 的一元函数 $\varphi(t) = f(a + tu_1, b + tu_2)$——它在 $t = 0$ 处的一元导数 $\varphi'(0)$ 就是沿 $u$ 的方向导数！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Definition 13.4 & Example 13.5 (Directional Derivative via 1D Slice φ(t))",
          labelZh: "定义 13.4 与例 13.5（方向导数的切片定义 φ'(0) 与光滑梯度内积公式衔接）",
          contentEn: String.raw`<p><strong>Definition 13.4 (Directional Derivative):</strong> Let $(a, b)$ be an interior point of $D \subseteq \mathbb{R}^2$ and let $u = (u_1, u_2) \in \mathbb{R}^2$ be a <strong>unit vector</strong> ($u_1^2 + u_2^2 = 1$). Define $\varphi(t) := f(a + t u_1, b + t u_2)$ for $t$ near $0$. The directional derivative of $f$ at $(a, b)$ in the direction of $u$ is</p>
          $$D_u f(a, b) := \lim_{t\to 0} \frac{f(a + t u_1,\ b + t u_2) - f(a, b)}{t} = \varphi'(0),$$
          <p>whenever this limit exists. In particular, $D_{(1,0)} f(a, b) = f_x(a, b)$ and $D_{(0,1)} f(a, b) = f_y(a, b)$.</p>
          <ul>
            <li><strong>Example 13.5 ($f(x, y) = x^2 + y^2$ at $(1, 2)$ along $u = \big(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\big)$):</strong>
              First check $u_1^2 + u_2^2 = \frac{1}{2} + \frac{1}{2} = 1$ ✓. Form the 1D cross-section:
              $$\varphi(t) = f\!\left(1 + \frac{t}{\sqrt{2}},\ 2 + \frac{t}{\sqrt{2}}\right) = \left(1 + \frac{t}{\sqrt{2}}\right)^2 + \left(2 + \frac{t}{\sqrt{2}}\right)^2 = 5 + 3\sqrt{2}\,t + t^2.$$
              Differentiating with respect to $t$ gives $\varphi'(t) = 3\sqrt{2} + 2t$, hence $D_u f(1, 2) = \varphi'(0) = \mathbf{3\sqrt{2}}$.</li>
            <li><strong>Preview Bridge (Continuously Differentiable Case):</strong> When $f_x, f_y$ are continuous near $(a, b)$, the multivariable Chain Rule yields the shortcut $D_u f(a, b) = f_x(a, b) u_1 + f_y(a, b) u_2$ — e.g. in Example 13.5, $2(1)\cdot\frac{1}{\sqrt{2}} + 2(2)\cdot\frac{1}{\sqrt{2}} = \frac{6}{\sqrt{2}} = 3\sqrt{2}$!</li>
          </ul>`,
          contentZh: String.raw`<p><strong>定义 13.4（方向导数）：</strong> 设 $(a, b)$ 为 $D \subseteq \mathbb{R}^2$ 的内点，<strong>单位向量</strong> $u = (u_1, u_2)$ 满足 $u_1^2 + u_2^2 = 1$。对充分小的 $t$ 记一维切片函数 $\varphi(t) := f(a + t u_1, b + t u_2)$，若极限</p>
          $$D_u f(a, b) := \lim_{t\to 0} \frac{f(a + t u_1,\ b + t u_2) - f(a, b)}{t} = \varphi'(0)$$
          <p>存在，则称之为 $f$ 在 $(a, b)$ 处沿单位向量 $u$ 的方向导数。显然取 $u = (1, 0)$ 即还原出 $f_x(a, b)$，取 $u = (0, 1)$ 即还原出 $f_y(a, b)$。</p>
          <ul>
            <li><strong>例 13.5（抛物面 $f(x, y) = x^2 + y^2$ 在 $(1, 2)$ 沿 $u = \big(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\big)$）：</strong>
              先验单位向量 $\frac{1}{2} + \frac{1}{2} = 1$ ✓；代入切片函数展开：
              $$\varphi(t) = \left(1 + \frac{t}{\sqrt{2}}\right)^2 + \left(2 + \frac{t}{\sqrt{2}}\right)^2 = \left(1 + \sqrt{2}t + \frac{t^2}{2}\right) + \left(4 + 2\sqrt{2}t + \frac{t^2}{2}\right) = 5 + 3\sqrt{2}\,t + t^2.$$
              对 $t$ 求导得 $\varphi'(t) = 3\sqrt{2} + 2t$，代 $t = 0$ 立得 $D_u f(1, 2) = \varphi'(0) = \mathbf{3\sqrt{2}}$！</li>
            <li><strong>后续多元微积分速算衔接：</strong> 当 $f_x, f_y$ 在 $(a, b)$ 邻域内连续时，方向导数可直接由内积速算：$D_u f(a, b) = f_x(a, b)u_1 + f_y(a, b)u_2$（验算例 13.5：$2\times\frac{1}{\sqrt{2}} + 4\times\frac{1}{\sqrt{2}} = \frac{6}{\sqrt{2}} = 3\sqrt{2}$，分毫不差！）。</li>
          </ul>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "mfc-lec-13-1",
      sourceEn: "[Non-Examinable] Lecture L12 Worked Companion 1 — Partial Derivatives & Mixed Freezing Checks (cf. Examples 13.2–13.3)",
      sourceZh: "【选学不考】第 12 讲配套精练 1 —— 冻结变量求偏导与定义域内点核验（对照例 13.2–13.3）",
      questionEn: String.raw`<p><em>(Note: Lecture Notes Chapter 13 is non-examinable and contains Examples 13.2, 13.3, and 13.5 without a separate exam exercise sheet; this companion exercise consolidates Definitions 13.1 &amp; Examples 13.2–13.3.)</em></p>
      <p>Compute $\dfrac{\partial f}{\partial x}$ and $\dfrac{\partial f}{\partial y}$, stating the natural open domain in $\mathbb{R}^2$:</p>
      <p>1. $f(x, y) = x^3 y^2 - 5x + \cos y$ at $(1, 0)$; &emsp;&emsp; 2. $g(x, y) = \log(x^2 + y)$ at $(2, -3)$.</p>`,
      questionZh: String.raw`<p><em>（注：讲义第 13 章为选学不考章节，正文在例 13.5 后结束未另设考纲习题；以下两道配套精练直接巩固定义 13.1 与 13.4。）</em></p>
      <p>指出下列二元函数的开定义域（使每一点均为内点），并计算一阶偏导数与指定点数值：</p>
      <p>1. $f(x, y) = x^3 y^2 - 5x + \cos y$ 在 $(1, 0)$ 处； &emsp;&emsp; 2. $g(x, y) = \log(x^2 + y)$ 在 $(2, -3)$ 处。</p>`,
      solutionEn: String.raw`<ol>
        <li><strong>Domain $\mathbb{R}^2$:</strong>
          <ul>
            <li>Freeze $y$: $f_x(x, y) = 3x^2 y^2 - 5 + 0 = 3x^2 y^2 - 5 \implies f_x(1, 0) = 0 - 5 = -5$.</li>
            <li>Freeze $x$: $f_y(x, y) = 2x^3 y - 0 - \sin y = 2x^3 y - \sin y \implies f_y(1, 0) = 0 - 0 = 0$.</li>
          </ul>
        </li>
        <li><strong>Domain $D = \{(x, y) \in \mathbb{R}^2 : x^2 + y > 0\}$ (open set; at $(2, -3)$, $2^2 + (-3) = 1 > 0$ ✓):</strong>
          <ul>
            <li>Freeze $y$: $g_x(x, y) = \frac{2x}{x^2 + y} \implies g_x(2, -3) = \frac{4}{1} = 4$.</li>
            <li>Freeze $x$: $g_y(x, y) = \frac{1}{x^2 + y} \implies g_y(2, -3) = \frac{1}{1} = 1$.</li>
          </ul>
        </li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>定义域 $\mathbb{R}^2$：</strong>
          <ul>
            <li>冻结 $y$（$\cos y$ 视作常数求导为 $0$）：$f_x(x, y) = 3x^2 y^2 - 5 \implies f_x(1, 0) = -5$；</li>
            <li>冻结 $x$（$-5x$ 视作常数求导为 $0$）：$f_y(x, y) = 2x^3 y - \sin y \implies f_y(1, 0) = 0$。</li>
          </ul>
        </li>
        <li><strong>开定义域 $D = \{(x, y) \in \mathbb{R}^2 : x^2 + y > 0\}$（在 $(2, -3)$ 处 $4 - 3 = 1 > 0$ 确为内点 ✓）：</strong>
          <ul>
            <li>对 $x$ 偏导：$g_x(x, y) = \frac{2x}{x^2 + y} \implies g_x(2, -3) = 4$；</li>
            <li>对 $y$ 偏导：$g_y(x, y) = \frac{1}{x^2 + y} \implies g_y(2, -3) = 1$。</li>
          </ul>
        </li>
      </ol>`
    },
    {
      id: "mfc-lec-13-2",
      sourceEn: "[Non-Examinable] Lecture L12 Worked Companion 2 — Directional Derivative & Non-Unit Vector Normalisation (cf. Def. 13.4 & Ex. 13.5)",
      sourceZh: "【选学不考】第 12 讲配套精练 2 —— 用一维切片 φ'(0) 求方向导数与非单位方向向量归一化（对照例 13.5）",
      questionEn: String.raw`<p>Let $f(x, y) = x^2 y + 3xy^2 - 4y$ (the function from Example 13.2) at $(a, b) = (1, 2)$, and consider the direction of the vector $v = (3, -4)$.</p>
      <ol>
        <li>Normalise $v$ to obtain a unit vector $u = (u_1, u_2)$ with $u_1^2 + u_2^2 = 1$.</li>
        <li>Compute $D_u f(1, 2)$ directly from Definition 13.4 via $\varphi(t) = f(1 + tu_1, 2 + tu_2)$ at $t = 0$, and check it against $f_x(1, 2)u_1 + f_y(1, 2)u_2$.</li>
      </ol>`,
      questionZh: String.raw`<p>取讲义例 13.2 的函数 $f(x, y) = x^2 y + 3xy^2 - 4y$ 与点 $(a, b) = (1, 2)$，考察指向向量 $v = (3, -4)$ 的方向：</p>
      <ol>
        <li>将 $v$ 归一化为单位方向向量 $u = (u_1, u_2)$（满足 $u_1^2 + u_2^2 = 1$）。</li>
        <li>严格按定义 13.4 构造一维切片 $\varphi(t) = f(1 + tu_1, 2 + tu_2)$ 求 $\varphi'(0) = D_u f(1, 2)$，并用 $f_x(1, 2)u_1 + f_y(1, 2)u_2$ 复核结果。</li>
      </ol>`,
      solutionEn: String.raw`<ol>
        <li><strong>Normalisation:</strong> $\|v\| = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = 5 \neq 1$, so the unit direction vector is $u = \left(\frac{3}{5}, -\frac{4}{5}\right)$ (check: $\frac{9}{25} + \frac{16}{25} = 1$ ✓).</li>
        <li><strong>Direct 1D slice $\varphi'(0)$:</strong> Set $x(t) = 1 + \frac{3}{5}t$ and $y(t) = 2 - \frac{4}{5}t$ (so $x(0) = 1, y(0) = 2, x'(0) = \frac{3}{5}, y'(0) = -\frac{4}{5}$). Differentiating $\varphi(t) = x(t)^2 y(t) + 3x(t)y(t)^2 - 4y(t)$ at $t = 0$ by the 1D Product &amp; Chain Rules:
        $$\varphi'(0) = \big(2x(0)y(0) + 3y(0)^2\big)x'(0) + \big(x(0)^2 + 6x(0)y(0) - 4\big)y'(0) = 16\cdot\frac{3}{5} + 9\cdot\left(-\frac{4}{5}\right) = \frac{48 - 36}{5} = \mathbf{\frac{12}{5}}.$$
        This agrees identically with $f_x(1, 2)u_1 + f_y(1, 2)u_2 = 16\left(\frac{3}{5}\right) + 9\left(-\frac{4}{5}\right) = \frac{12}{5}$!</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>方向向量单位化：</strong> $\|v\| = \sqrt{3^2 + (-4)^2} = 5 \neq 1$，故单位方向向量为 $u = \left(\frac{3}{5}, -\frac{4}{5}\right)$（验算 $\frac{9}{25} + \frac{16}{25} = 1$ ✓）。</li>
        <li><strong>按切片定义求 $\varphi'(0)$：</strong> 记 $x(t) = 1 + \frac{3}{5}t,\ y(t) = 2 - \frac{4}{5}t$，则 $\varphi(t) = x(t)^2 y(t) + 3x(t)y(t)^2 - 4y(t)$。直接用第 4 章一元乘积与链式法则在 $t = 0$ 处求导：
        $$\varphi'(0) = \big(2(1)(2) + 3(4)\big)\cdot\frac{3}{5} + \big(1 + 12 - 4\big)\cdot\left(-\frac{4}{5}\right) = 16\times\frac{3}{5} - 9\times\frac{4}{5} = \mathbf{\frac{12}{5}},$$
        与例 13.2 已算出的 $f_x(1,2)u_1 + f_y(1,2)u_2 = 16\left(\frac{3}{5}\right) + 9\left(-\frac{4}{5}\right) = \frac{12}{5}$ 完美吻合！</li>
      </ol>`
    }
  ],
  examPatterns: [
    {
      titleEn: "Optional Enrichment Focus: Reducing 2D Rates of Change to 1D Calculus (Non-Examinable)",
      titleZh: "选学拓展要点：冻结变量与一维射线切片降维思想（Non-Examinable 不考）",
      freq: "选学不考",
      descEn: String.raw`<strong>Non-examinable enrichment (Lecture L12):</strong> Every calculation in Chapter 13 reduces to Chapter 4 single-variable differentiation—either freeze one coordinate for $f_x, f_y$, or substitute $(x(t), y(t)) = (a + tu_1, b + tu_2)$ (after checking $u_1^2 + u_2^2 = 1$!) and compute $\varphi'(0)$.`,
      descZh: String.raw`<strong>选学不考拓展（第 12 讲）：</strong> 第 13 章的核心哲学是“一切多元变化率皆可降维回第 4 章一元求导”——求偏导就是冻结另一变量求一元导数，求方向导数就是先归一化单位向量 $u_1^2 + u_2^2 = 1$、再求一元函数 $\varphi(t) = f(a+tu_1, b+tu_2)$ 在 $t = 0$ 处的导数 $\varphi'(0)$。`
    }
  ],
  practiceQuestions: [
    {
      id: "mfc-ch13-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "[Non-Examinable Optional] Def. 13.1 Partial Derivatives of Rational/Trig Function",
      sourceTagZh: "【选学不考自测】定义 13.1 含三角与分式二元函数的一阶偏导计算",
      questionEn: String.raw`<p><em>[Optional / Non-examinable]</em> For $f(x, y) = x^2\sin y + \dfrac{y}{x + 1}$ ($x \neq -1$), compute $f_x(0, \pi)$ and $f_y(0, \pi)$.</p>`,
      questionZh: String.raw`<p><em>【选学不考拓展】</em> 设 $f(x, y) = x^2\sin y + \dfrac{y}{x + 1}\ (x \neq -1)$，求 $f_x(0, \pi)$ 与 $f_y(0, \pi)$。</p>`,
      hintEn: String.raw`For $f_x$, treat $\sin y$ and the numerator $y$ as constants while differentiating $x^2$ and $(x + 1)^{-1}$ with respect to $x$; for $f_y$, treat $x^2$ and $\frac{1}{x + 1}$ as constant coefficients while differentiating with respect to $y$.`,
      hintZh: String.raw`求 $f_x$ 时将 $\sin y$ 与分子 $y$ 视为常数，对 $x^2$ 与 $(x + 1)^{-1}$ 关于 $x$ 求导；求 $f_y$ 时将 $x^2$ 与 $\frac{1}{x + 1}$ 视为常数系数关于 $y$ 求导。`,
      answerShortEn: String.raw`$f_x(0, \pi) = -\pi$, $f_y(0, \pi) = 1$.`,
      answerShortZh: String.raw`$f_x(0, \pi) = -\pi$，$f_y(0, \pi) = 1$。`,
      solutionEn: String.raw`<p>For $x \neq -1$, holding $y$ constant gives $f_x(x, y) = 2x\sin y - \frac{y}{(x + 1)^2}$, so $f_x(0, \pi) = 0 - \frac{\pi}{1^2} = -\pi$. Holding $x$ constant gives $f_y(x, y) = x^2\cos y + \frac{1}{x + 1}$, so $f_y(0, \pi) = 0 + \frac{1}{1} = 1$.</p>`,
      solutionZh: String.raw`<p>当 $x \neq -1$ 时，视 $y$ 为常数对 $x$ 求导得 $f_x(x, y) = 2x\sin y - \frac{y}{(x+1)^2}$，代入 $(0, \pi)$ 得 $f_x(0, \pi) = -\pi$；视 $x$ 为常数对 $y$ 求导得 $f_y(x, y) = x^2\cos y + \frac{1}{x+1}$，代入 $(0, \pi)$ 得 $f_y(0, \pi) = 1$。</p>`
    },
    {
      id: "mfc-ch13-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "[Non-Examinable Optional] Def. 13.4 Directional Derivative via 1D Slice φ'(0)",
      sourceTagZh: "【选学不考自测】定义 13.4 用一维切片 φ'(0) 计算方向导数",
      questionEn: String.raw`<p><em>[Optional / Non-examinable]</em> Let $f(x, y) = x^2 - xy + 2y^2$. Compute $D_u f(2, 1)$ in the direction of the unit vector $u = \left(\frac{4}{5}, \frac{3}{5}\right)$ using $\varphi(t) = f\big(2 + \frac{4}{5}t,\ 1 + \frac{3}{5}t\big)$.</p>`,
      questionZh: String.raw`<p><em>【选学不考拓展】</em> 设 $f(x, y) = x^2 - xy + 2y^2$，利用一维切片 $\varphi(t) = f\big(2 + \frac{4}{5}t,\ 1 + \frac{3}{5}t\big)$ 求点 $(2, 1)$ 处沿单位向量 $u = \left(\frac{4}{5}, \frac{3}{5}\right)$ 的方向导数 $D_u f(2, 1)$。</p>`,
      hintEn: String.raw`Check $\left(\frac{4}{5}\right)^2 + \left(\frac{3}{5}\right)^2 = 1$, then differentiate $\varphi(t)$ at $t = 0$ (or check against $f_x(2,1)\cdot\frac{4}{5} + f_y(2,1)\cdot\frac{3}{5}$)!`,
      hintZh: String.raw`先确认 $\frac{16}{25} + \frac{9}{25} = 1$，对 $\varphi(t)$ 求 $t = 0$ 的一次项系数（并用 $f_x(2,1)u_1 + f_y(2,1)u_2$ 验算）！`,
      answerShortEn: String.raw`$D_u f(2, 1) = \frac{18}{5}$.`,
      answerShortZh: String.raw`$D_u f(2, 1) = \frac{18}{5}$。`,
      solutionEn: String.raw`<p>First verify $\left(\frac{4}{5}\right)^2 + \left(\frac{3}{5}\right)^2 = \frac{16 + 9}{25} = 1$ ✓. Expanding $\varphi(t) = \left(2 + \frac{4}{5}t\right)^2 - \left(2 + \frac{4}{5}t\right)\left(1 + \frac{3}{5}t\right) + 2\left(1 + \frac{3}{5}t\right)^2$ up to linear order in $t$:</p>
      $$\varphi(t) = (4 - 2 + 2) + \left(\frac{16}{5} - \frac{10}{5} + \frac{12}{5}\right)t + \frac{22}{25}t^2 = 4 + \frac{18}{5}t + \frac{22}{25}t^2 \implies D_u f(2, 1) = \varphi'(0) = \frac{18}{5}.$$
      <p><em>Check:</em> $f_x(2, 1) = 2(2) - 1 = 3$ and $f_y(2, 1) = -2 + 4(1) = 2$, giving $3\left(\frac{4}{5}\right) + 2\left(\frac{3}{5}\right) = \frac{18}{5}$ ✓.</p>`,
      solutionZh: String.raw`<p>验证单位向量 $\frac{16}{25} + \frac{9}{25} = 1$ ✓。展开一维切片 $\varphi(t) = \left(2 + \frac{4}{5}t\right)^2 - \left(2 + \frac{4}{5}t\right)\left(1 + \frac{3}{5}t\right) + 2\left(1 + \frac{3}{5}t\right)^2 = 4 + \frac{18}{5}t + \frac{22}{25}t^2$，求导代 $t = 0$ 得 $D_u f(2, 1) = \varphi'(0) = \frac{18}{5}$（复核：$f_x(2,1) = 3,\ f_y(2,1) = 2 \implies 3\times\frac{4}{5} + 2\times\frac{3}{5} = \frac{18}{5}$ ✓）。</p>`
    },
    {
      id: "mfc-ch13-q3",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "[Non-Examinable Optional] Def. 13.4 Unit-Vector Normalisation Trap",
      sourceTagZh: "【选学不考自测】定义 13.4 非单位方向向量忘归一化陷阱",
      questionEn: String.raw`<p><em>[Optional / Non-examinable]</em> For $f(x, y) = e^{2x - y}$, what are its directional derivatives at $(0, 0)$ in the directions pointing along $v = (1, 2)$ and along $w = (1, -2)$, respectively?</p>
      <ul>
        <li><strong>(A)</strong> $0$ along $v$, and $4$ along $w$.</li>
        <li><strong>(B)</strong> $\sqrt{5}$ along $v$, and $4\sqrt{5}$ along $w$.</li>
        <li><strong>(C)</strong> $0$ along $v$, and $\dfrac{4}{\sqrt{5}}$ along $w$.</li>
        <li><strong>(D)</strong> Neither exists, because $v$ and $w$ do not have norm $1$.</li>
      </ul>`,
      questionZh: String.raw`<p><em>【选学不考拓展】</em> 函数 $f(x, y) = e^{2x - y}$ 在原点 $(0, 0)$ 处沿向量 $v = (1, 2)$ 与沿向量 $w = (1, -2)$ 所指方向的方向导数分别为多少？</p>
      <ul>
        <li><strong>(A)</strong> 沿 $v$ 为 $0$，沿 $w$ 为 $4$。</li>
        <li><strong>(B)</strong> 沿 $v$ 为 $\sqrt{5}$，沿 $w$ 为 $4\sqrt{5}$。</li>
        <li><strong>(C)</strong> 沿 $v$ 为 $0$，沿 $w$ 为 $\dfrac{4}{\sqrt{5}}$。</li>
        <li><strong>(D)</strong> 均不存在，因为 $v, w$ 的模长不为 $1$。</li>
      </ul>`,
      hintEn: String.raw`Check Definition 13.4's unit-vector requirement: rescale each non-zero direction vector to a unit vector $u = (u_1, u_2)$ before differentiating the 1D slice $\varphi(t) = f(tu_1, tu_2)$ at $t = 0$.`,
      hintZh: String.raw`回顾定义 13.4 对单位向量的要求：先将非零方向向量归一化为单位向量 $u = (u_1, u_2)$，再对一维切片 $\varphi(t) = f(tu_1, tu_2)$ 在 $t = 0$ 处求导。`,
      answerShortEn: String.raw`(C)`,
      answerShortZh: String.raw`(C)`,
      solutionEn: String.raw`<p><strong>Correct choice: (C).</strong> Normalising by $\sqrt{1^2 + (\pm 2)^2} = \sqrt{5}$ gives $u_v = \left(\frac{1}{\sqrt{5}}, \frac{2}{\sqrt{5}}\right)$ and $u_w = \left(\frac{1}{\sqrt{5}}, -\frac{2}{\sqrt{5}}\right)$. For any unit vector $u = (u_1, u_2)$, $\varphi(t) = e^{(2u_1 - u_2)t}$ has $\varphi'(0) = 2u_1 - u_2$: for $u_v$ this is $\frac{2 - 2}{\sqrt{5}} = 0$, while for $u_w$ it is $\frac{2 - (-2)}{\sqrt{5}} = \frac{4}{\sqrt{5}}$ (forgetting to divide by $\sqrt{5}$ falsely gives $4$!).</p>`,
      solutionZh: String.raw`<p><strong>正确选项：(C)。</strong> 定义 13.4 要求方向向量必须是单位向量！先除以模长 $\sqrt{5}$ 得 $u_v = \left(\frac{1}{\sqrt{5}}, \frac{2}{\sqrt{5}}\right)$ 与 $u_w = \left(\frac{1}{\sqrt{5}}, -\frac{2}{\sqrt{5}}\right)$。由 $\varphi(t) = e^{(2u_1 - u_2)t}$ 在 $t = 0$ 处求导得 $\varphi'(0) = 2u_1 - u_2$，分别代入立得 $0$ 与 $\frac{4}{\sqrt{5}}$（若忘记归一化会误算成 $4$！）。</p>`
    },
    {
      id: "mfc-ch13-q4",
      type: "tf",
      difficulty: "medium",
      sourceTagEn: "[Non-Examinable Optional] Def. 13.1 & 13.4 Coordinate Axes & Opposite Directions",
      sourceTagZh: "【选学不考自测】偏导数与反向单位向量方向导数的关系辨析",
      questionEn: String.raw`<p><em>[Optional / Non-examinable]</em> Determine whether each statement is <strong>True</strong> or <strong>False</strong> (i.e., whether the identity necessarily holds for every smooth function $f : \mathbb{R}^2 \to \mathbb{R}$ and every point $(a, b) \in \mathbb{R}^2$):</p>
      <ol>
        <li>$D_{(0, -1)} f(a, b) = -f_y(a, b)$.</li>
        <li>For every unit vector $u$, $D_{-u} f(a, b) = D_u f(a, b)$.</li>
      </ol>`,
      questionZh: String.raw`<p><em>【选学不考拓展】</em> 判断下列两命题的<strong>真假（True / False）</strong>（即等式是否对任意光滑二元函数 $f : \mathbb{R}^2 \to \mathbb{R}$ 及任意点 $(a, b) \in \mathbb{R}^2$ 恒成立）：</p>
      <ol>
        <li>沿 $y$ 轴负向单位向量 $(0, -1)$ 的方向导数满足 $D_{(0, -1)} f(a, b) = -f_y(a, b)$。</li>
        <li>对任意单位向量 $u$，反向方向导数满足 $D_{-u} f(a, b) = D_u f(a, b)$。</li>
      </ol>`,
      hintEn: String.raw`Express the 1D slice $\varphi_{-u}(t) = f(a - tu_1, b - tu_2)$ in terms of $\varphi_u$ and apply the 1D Chain Rule at $t = 0$ (or test a simple linear function such as $f(x, y) = x$).`,
      hintZh: String.raw`将反向切片 $\varphi_{-u}(t) = f(a - tu_1, b - tu_2)$ 改写成 $\varphi_u$ 的复合函数并在 $t = 0$ 处用一元链式法则求导（或代入一次函数 $f(x, y) = x$ 检验符号）。`,
      answerShortEn: String.raw`1: True; 2: False ($D_{-u} f(a, b) = -D_u f(a, b)$ whenever it exists).`,
      answerShortZh: String.raw`1：真；2：假（反向差商变号，$D_{-u} f(a, b) = -D_u f(a, b)$）。`,
      solutionEn: String.raw`<ol>
        <li><strong>True:</strong> With $u = (0, -1)$, $\lim_{t\to 0}\frac{f(a, b - t) - f(a, b)}{t} \stackrel{k = -t}{=} \lim_{k\to 0}\frac{f(a, b + k) - f(a, b)}{-k} = -f_y(a, b)$.</li>
        <li><strong>False:</strong> Replacing $u$ by $-u$ substitutes $s = -t$ in Definition 13.4, giving $D_{-u} f(a, b) = -D_u f(a, b)$ (going uphill in direction $u$ means going downhill at the exact opposite rate in direction $-u$). Explicitly, for $f(x, y) = x$ at $(a, b) = (0, 0)$ with $u = (1, 0)$, we have $D_u f(0, 0) = 1 \neq -1 = D_{-u} f(0, 0)$.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>True（真）：</strong> 令 $k = -t \to 0$，则 $\lim_{t\to 0}\frac{f(a, b - t) - f(a, b)}{t} = -\lim_{k\to 0}\frac{f(a, b + k) - f(a, b)}{k} = -f_y(a, b)$。</li>
        <li><strong>False（假）：</strong> 朝正前方走若是上坡（$>0$），朝正后方走必然是下坡（$<0$）！由变量代换 $s = -t$ 知，只要 $D_u f(a, b)$ 存在，恒有 $D_{-u} f(a, b) = -D_u f(a, b)$。显式反例：取 $f(x, y) = x$，$(a, b) = (0, 0)$，$u = (1, 0)$，则 $D_u f(0, 0) = 1 \neq -1 = D_{-u} f(0, 0)$。</li>
      </ol>`
    },
    {
      id: "mfc-ch13-q5",
      type: "proof",
      difficulty: "hard",
      sourceTagEn: "[Non-Examinable Optional] Preview Curiosity — Partial Derivatives Exist Yet Discontinuous at (0, 0)",
      sourceTagZh: "【选学不考拔高】多元分析名题前瞻 —— 偏导数存在为何推不出二元连续？（对比定理 4.7）",
      questionEn: String.raw`<p><em>[Optional / Non-examinable Enrichment]</em> In 1D (Theorem 4.7), differentiability at $a$ implies continuity at $a$. On $\mathbb{R}^2$, define $f(0, 0) = 0$ and $f(x, y) = \dfrac{xy}{x^2 + y^2}$ for $(x, y) \neq (0, 0)$. Show that both partial derivatives $f_x(0, 0)$ and $f_y(0, 0)$ exist and equal $0$, yet $f(t, t) = \frac{1}{2}$ for all $t \neq 0$!</p>`,
      questionZh: String.raw`<p><em>【选学不考拔高前瞻】</em> 一元微积分中“可导必连续”（定理 4.7）；但在二元函数中，仅两个坐标轴方向的偏导数存在<strong>并不能保证连续</strong>！设 $f(0, 0) = 0$，且当 $(x, y) \neq (0, 0)$ 时 $f(x, y) = \dfrac{xy}{x^2 + y^2}$。证明 $f_x(0, 0) = f_y(0, 0) = 0$ 均存在，但沿对角线 $y = x\ (t \neq 0)$ 恒有 $f(t, t) = \frac{1}{2} \not\to 0$！</p>`,
      hintEn: String.raw`Write out the two 1D difference quotients in Definition 13.1 by restricting $f$ to the coordinate axes $y = 0$ and $x = 0$, then substitute $x = y = t \neq 0$ directly into the formula for $f(x, y)$.`,
      hintZh: String.raw`按定义 13.1 分别固定 $y = 0$ 与 $x = 0$ 写出两条坐标轴上的一元差商极限，再直接将对角线参数 $x = y = t \neq 0$ 代入 $f(x, y)$ 化简比较。`,
      answerShortEn: String.raw`$f(h,0)=f(0,k)=0 \implies f_x(0,0)=f_y(0,0)=0$, whereas $f(t,t) = \frac{t^2}{2t^2} = \frac{1}{2} \neq 0 = f(0,0)$.`,
      answerShortZh: String.raw`坐标轴上恒为 $0 \implies f_x(0,0)=f_y(0,0)=0$，而对角线上 $f(t,t)=\frac{1}{2} \not\to 0$。`,
      solutionEn: String.raw`<p><strong>Along the coordinate axes:</strong> For every $h \neq 0$, $f(h, 0) = \frac{h \cdot 0}{h^2 + 0} = 0$, so $f_x(0, 0) = \lim_{h\to 0}\frac{0 - 0}{h} = 0$. Likewise $f(0, k) = 0$ for all $k \neq 0$, so $f_y(0, 0) = 0$.</p>
      <p><strong>Along the diagonal $y = x$:</strong> For every $t \neq 0$, $f(t, t) = \frac{t^2}{t^2 + t^2} = \frac{1}{2} \to \frac{1}{2} \neq 0 = f(0, 0)$ as $t \to 0$! Why? Because $f_x(0,0)$ and $f_y(0,0)$ ONLY inspect the two axis slices $y = 0$ and $x = 0$, completely blind to diagonal ridges like $y = x$ (indeed along $u = (\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}})$, $\frac{f(t/\sqrt{2}, t/\sqrt{2}) - 0}{t} = \frac{1}{2t}$, which has no limit as $t \to 0$!). $\square$</p>`,
      solutionZh: String.raw`<p><strong>坐标轴切片求偏导：</strong> 对任意 $h \neq 0$ 有 $f(h, 0) = \frac{0}{h^2} = 0$，故 $f_x(0, 0) = \lim_{h\to 0}\frac{0 - 0}{h} = 0$；同理 $f(0, k) = 0 \implies f_y(0, 0) = 0$。</p>
      <p><strong>对角线切片揭示断裂：</strong> 对任意 $t \neq 0$，沿直线 $y = x$ 有 $f(t, t) = \frac{t^2}{2t^2} = \frac{1}{2} \not\to 0 = f(0, 0)$！原因在于：$f_x, f_y$ 只沿着正东、正北两条十字坐标轴窥视曲面，完全看不到东北方向 $u = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ 上高高隆起的山脊（事实上沿该方向差商为 $\frac{1/2 - 0}{t} = \frac{1}{2t}$，方向导数根本不存在！）。 $\square$</p>`
    }
  ]
};

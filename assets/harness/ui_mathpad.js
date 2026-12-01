/* LearnHarness UI — mathpad. Installed by the UI facade after all scripts load. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  const modules = LH.uiModules = LH.uiModules || {};
  modules.mathpad = function (runtime) {
    // Math Symbol & LaTeX Companion Pad state
    const AI_MATH_INPUT_IDS = new Set([
      "lhDockAnswer",
      "lhDockThinking",
      "lhFollowupInput",
      "lhSideInput",
      "lhLaunchGoal",
      "lhPracticeGoal"
    ]);
    const AI_MATH_TARGET_LABELS = {
      lhDockAnswer: ["你的回答", "Your Answer"],
      lhDockThinking: ["思考框", "Thinking"],
      lhFollowupInput: ["继续追问", "Follow-up"],
      lhSideInput: ["旁路追问", "Side Question"],
      lhLaunchGoal: ["学习目标", "Learning Goal"],
      lhPracticeGoal: ["练习方向", "Practice Focus"]
    };
    const MATH_SYMBOL_CATEGORIES = [
      {
        id: "core",
        nameZh: "常用",
        nameEn: "Core",
        items: [
          { label: "a/b", latex: "\\frac{#}{¤}", tipZh: "分式", tipEn: "Fraction" },
          { label: "xⁿ", latex: "^{#}", tipZh: "上标 / 幂", tipEn: "Superscript" },
          { label: "xₙ", latex: "_{#}", tipZh: "下标", tipEn: "Subscript" },
          { label: "√", latex: "\\sqrt{#}", tipZh: "平方根", tipEn: "Square root" },
          { label: "ⁿ√", latex: "\\sqrt[¤]{#}", tipZh: "n 次方根", tipEn: "nth root" },
          { label: "( )", latex: "\\left( # \\right)", tipZh: "自适应圆括号", tipEn: "Auto parentheses" },
          { label: "[ ]", latex: "\\left[ # \\right]", tipZh: "自适应方括号", tipEn: "Auto square delimiters" },
          { label: "{ }", latex: "\\left\\{ # \\right\\}", tipZh: "集合花括号", tipEn: "Set braces" },
          { label: "|x|", latex: "\\left| # \\right|", tipZh: "绝对值 / 模", tipEn: "Absolute value" },
          { label: "±", latex: "\\pm", unicode: "±", tipZh: "正负号", tipEn: "Plus-minus" },
          { label: "·", latex: "\\cdot", unicode: "·", tipZh: "点乘", tipEn: "Dot" },
          { label: "×", latex: "\\times", unicode: "×", tipZh: "叉乘 / 笛卡尔积", tipEn: "Times" },
          { label: "≠", latex: "\\neq", unicode: "≠", tipZh: "不等于", tipEn: "Not equal" },
          { label: "≤", latex: "\\le", unicode: "≤", tipZh: "小于等于", tipEn: "Less or equal" },
          { label: "≥", latex: "\\ge", unicode: "≥", tipZh: "大于等于", tipEn: "Greater or equal" },
          { label: "≈", latex: "\\approx", unicode: "≈", tipZh: "约等于", tipEn: "Approximately" },
          { label: "∞", latex: "\\infty", unicode: "∞", tipZh: "无穷大", tipEn: "Infinity" },
          { label: "→", latex: "\\to", unicode: "→", tipZh: "趋于 / 映射", tipEn: "To" },
          { label: "⇒", latex: "\\implies", unicode: "⇒", tipZh: "推出", tipEn: "Implies" },
          { label: "⇔", latex: "\\iff", unicode: "⇔", tipZh: "当且仅当", tipEn: "If and only if" },
          { label: "文本", latex: "\\text{#}", tipZh: "公式内文本", tipEn: "Text inside math" },
          { label: "{ cases", latex: "\\begin{cases} # \\\\ ¤ \\end{cases}", display: true, tipZh: "分段函数", tipEn: "Piecewise cases" }
        ]
      },
      {
        id: "calc",
        nameZh: "微积分",
        nameEn: "Calculus",
        items: [
          { label: "lim", latex: "\\lim_{# \\to ¤}", tipZh: "极限", tipEn: "Limit" },
          { label: "∑", latex: "\\sum_{#}^{¤}", tipZh: "求和", tipEn: "Summation" },
          { label: "∏", latex: "\\prod_{#}^{¤}", tipZh: "连乘", tipEn: "Product" },
          { label: "∫ₐᵇ", latex: "\\int_{#}^{¤}", tipZh: "定积分", tipEn: "Definite integral" },
          { label: "∫", latex: "\\int", unicode: "∫", tipZh: "不定积分", tipEn: "Integral" },
          { label: "∬", latex: "\\iint_{#}", tipZh: "二重积分", tipEn: "Double integral" },
          { label: "∮", latex: "\\oint_{#}", tipZh: "曲线积分", tipEn: "Contour integral" },
          { label: "dy/dx", latex: "\\frac{d#}{d¤}", tipZh: "导数", tipEn: "Derivative" },
          { label: "∂y/∂x", latex: "\\frac{\\partial #}{\\partial ¤}", tipZh: "偏导数", tipEn: "Partial derivative" },
          { label: "∂", latex: "\\partial", unicode: "∂", tipZh: "偏导符号", tipEn: "Partial" },
          { label: "∇", latex: "\\nabla", unicode: "∇", tipZh: "梯度算子", tipEn: "Nabla / Gradient" },
          { label: "dx", latex: "\\,\\mathrm{d}#", tipZh: "微分算子", tipEn: "Differential d" },
          { label: "→0⁺", latex: "\\to 0^{+}", tipZh: "右趋近于 0", tipEn: "Approach 0 from right" },
          { label: "→∞", latex: "\\to \\infty", tipZh: "趋于无穷", tipEn: "To infinity" },
          { label: "sup", latex: "\\sup", tipZh: "上确界", tipEn: "Supremum" },
          { label: "inf", latex: "\\inf", tipZh: "下确界", tipEn: "Infimum" },
          { label: "max", latex: "\\max", tipZh: "最大值", tipEn: "Maximum" },
          { label: "min", latex: "\\min", tipZh: "最小值", tipEn: "Minimum" },
          { label: "x̄", latex: "\\overline{#}", tipZh: "上划线 / 共轭", tipEn: "Overline / Conjugate" },
          { label: "v⃗", latex: "\\vec{#}", tipZh: "向量箭头", tipEn: "Vector" },
          { label: "û", latex: "\\hat{#}", tipZh: "单位向量 / 估计", tipEn: "Hat" }
        ]
      },
      {
        id: "algebra",
        nameZh: "代数/集合",
        nameEn: "Algebra & Sets",
        items: [
          { label: "∀", latex: "\\forall", unicode: "∀", tipZh: "全称量词（任意）", tipEn: "For all" },
          { label: "∃", latex: "\\exists", unicode: "∃", tipZh: "存在量词", tipEn: "Exists" },
          { label: "¬", latex: "\\neg", unicode: "¬", tipZh: "逻辑非", tipEn: "Logical not" },
          { label: "∧", latex: "\\land", unicode: "∧", tipZh: "逻辑与", tipEn: "Logical and" },
          { label: "∨", latex: "\\lor", unicode: "∨", tipZh: "逻辑或", tipEn: "Logical or" },
          { label: "∈", latex: "\\in", unicode: "∈", tipZh: "属于", tipEn: "Element of" },
          { label: "∉", latex: "\\notin", unicode: "∉", tipZh: "不属于", tipEn: "Not element of" },
          { label: "⊆", latex: "\\subseteq", unicode: "⊆", tipZh: "子集", tipEn: "Subset or equal" },
          { label: "⊂", latex: "\\subset", unicode: "⊂", tipZh: "真子集", tipEn: "Proper subset" },
          { label: "∪", latex: "\\cup", unicode: "∪", tipZh: "并集", tipEn: "Union" },
          { label: "∩", latex: "\\cap", unicode: "∩", tipZh: "交集", tipEn: "Intersection" },
          { label: "∖", latex: "\\setminus", unicode: "∖", tipZh: "集合差", tipEn: "Set difference" },
          { label: "∅", latex: "\\emptyset", unicode: "∅", tipZh: "空集", tipEn: "Empty set" },
          { label: "ℕ", latex: "\\mathbb{N}", unicode: "ℕ", tipZh: "自然数集", tipEn: "Natural numbers" },
          { label: "ℤ", latex: "\\mathbb{Z}", unicode: "ℤ", tipZh: "整数集", tipEn: "Integers" },
          { label: "ℚ", latex: "\\mathbb{Q}", unicode: "ℚ", tipZh: "有理数集", tipEn: "Rationals" },
          { label: "ℝ", latex: "\\mathbb{R}", unicode: "ℝ", tipZh: "实数集", tipEn: "Real numbers" },
          { label: "ℂ", latex: "\\mathbb{C}", unicode: "ℂ", tipZh: "复数集", tipEn: "Complex numbers" },
          { label: "≡", latex: "\\equiv", unicode: "≡", tipZh: "同余 / 恒等于", tipEn: "Congruent / Identical" },
          { label: "mod", latex: "\\pmod{#}", tipZh: "模运算 (mod m)", tipEn: "Modulo" },
          { label: "∣", latex: "\\mid", unicode: "∣", tipZh: "整除", tipEn: "Divides" },
          { label: "∤", latex: "\\nmid", unicode: "∤", tipZh: "不整除", tipEn: "Does not divide" },
          { label: "gcd", latex: "\\gcd(#, ¤)", tipZh: "最大公约数", tipEn: "GCD" },
          { label: "C(n,k)", latex: "\\binom{#}{¤}", tipZh: "组合数", tipEn: "Binomial coefficient" },
          { label: "(矩阵)", latex: "\\begin{pmatrix} # & ¤ \\\\  &  \\end{pmatrix}", display: true, tipZh: "圆括号矩阵", tipEn: "Matrix" }
        ]
      },
      {
        id: "rel",
        nameZh: "关系/运算",
        nameEn: "Relations",
        items: [
          { label: "=", latex: "=", unicode: "=", tipZh: "等于", tipEn: "Equal" },
          { label: "≠", latex: "\\neq", unicode: "≠", tipZh: "不等于", tipEn: "Not equal" },
          { label: "<", latex: "<", unicode: "<", tipZh: "小于", tipEn: "Less than" },
          { label: ">", latex: ">", unicode: ">", tipZh: "大于", tipEn: "Greater than" },
          { label: "≤", latex: "\\le", unicode: "≤", tipZh: "小于等于", tipEn: "Less or equal" },
          { label: "≥", latex: "\\ge", unicode: "≥", tipZh: "大于等于", tipEn: "Greater or equal" },
          { label: "≪", latex: "\\ll", unicode: "≪", tipZh: "远小于", tipEn: "Much less" },
          { label: "≫", latex: "\\gg", unicode: "≫", tipZh: "远大于", tipEn: "Much greater" },
          { label: "∼", latex: "\\sim", unicode: "∼", tipZh: "等价无穷小 / 相似", tipEn: "Similar / Asymptotic" },
          { label: "≅", latex: "\\cong", unicode: "≅", tipZh: "同构 / 全等", tipEn: "Congruent / Isomorphic" },
          { label: "∝", latex: "\\propto", unicode: "∝", tipZh: "正比于", tipEn: "Proportional to" },
          { label: "⊥", latex: "\\perp", unicode: "⊥", tipZh: "垂直 / 正交", tipEn: "Perpendicular" },
          { label: "∥", latex: "\\parallel", unicode: "∥", tipZh: "平行", tipEn: "Parallel" },
          { label: "↦", latex: "\\mapsto", unicode: "↦", tipZh: "元素映射", tipEn: "Maps to" },
          { label: "↔", latex: "\\leftrightarrow", unicode: "↔", tipZh: "双向箭头", tipEn: "Bidirectional arrow" },
          { label: "∴", latex: "\\therefore", unicode: "∴", tipZh: "所以", tipEn: "Therefore" },
          { label: "∵", latex: "\\because", unicode: "∵", tipZh: "因为", tipEn: "Because" },
          { label: "…", latex: "\\dots", unicode: "…", tipZh: "横向省略号", tipEn: "Horizontal ellipsis" },
          { label: "⋯", latex: "\\cdots", unicode: "⋯", tipZh: "居中省略号", tipEn: "Centered ellipsis" },
          { label: "∘", latex: "\\circ", unicode: "∘", tipZh: "复合函数", tipEn: "Function composition" }
        ]
      },
      {
        id: "trig",
        nameZh: "三角/指数",
        nameEn: "Trig & Exp",
        items: [
          { label: "sin", latex: "\\sin", tipZh: "正弦", tipEn: "Sine" },
          { label: "cos", latex: "\\cos", tipZh: "余弦", tipEn: "Cosine" },
          { label: "tan", latex: "\\tan", tipZh: "正切", tipEn: "Tangent" },
          { label: "cot", latex: "\\cot", tipZh: "余切", tipEn: "Cotangent" },
          { label: "sec", latex: "\\sec", tipZh: "正割", tipEn: "Secant" },
          { label: "csc", latex: "\\csc", tipZh: "余割", tipEn: "Cosecant" },
          { label: "arcsin", latex: "\\arcsin", tipZh: "反正弦", tipEn: "Arcsine" },
          { label: "arccos", latex: "\\arccos", tipZh: "反余弦", tipEn: "Arccosine" },
          { label: "arctan", latex: "\\arctan", tipZh: "反正切", tipEn: "Arctangent" },
          { label: "ln", latex: "\\ln", tipZh: "自然对数", tipEn: "Natural log" },
          { label: "log", latex: "\\log", tipZh: "对数", tipEn: "Logarithm" },
          { label: "eˣ", latex: "e^{#}", tipZh: "自然指数", tipEn: "Exponential" },
          { label: "sin²", latex: "\\sin^{2}#", tipZh: "正弦平方", tipEn: "Sine squared" },
          { label: "cos²", latex: "\\cos^{2}#", tipZh: "余弦平方", tipEn: "Cosine squared" }
        ]
      },
      {
        id: "greek",
        nameZh: "希腊字母",
        nameEn: "Greek",
        items: [
          { label: "α", latex: "\\alpha", unicode: "α", tipZh: "Alpha", tipEn: "Alpha" },
          { label: "β", latex: "\\beta", unicode: "β", tipZh: "Beta", tipEn: "Beta" },
          { label: "γ", latex: "\\gamma", unicode: "γ", tipZh: "Gamma", tipEn: "Gamma" },
          { label: "δ", latex: "\\delta", unicode: "δ", tipZh: "Delta", tipEn: "Delta" },
          { label: "ε", latex: "\\varepsilon", unicode: "ε", tipZh: "Epsilon", tipEn: "Epsilon" },
          { label: "ζ", latex: "\\zeta", unicode: "ζ", tipZh: "Zeta", tipEn: "Zeta" },
          { label: "η", latex: "\\eta", unicode: "η", tipZh: "Eta", tipEn: "Eta" },
          { label: "θ", latex: "\\theta", unicode: "θ", tipZh: "Theta", tipEn: "Theta" },
          { label: "κ", latex: "\\kappa", unicode: "κ", tipZh: "Kappa", tipEn: "Kappa" },
          { label: "λ", latex: "\\lambda", unicode: "λ", tipZh: "Lambda", tipEn: "Lambda" },
          { label: "μ", latex: "\\mu", unicode: "μ", tipZh: "Mu", tipEn: "Mu" },
          { label: "ν", latex: "\\nu", unicode: "ν", tipZh: "Nu", tipEn: "Nu" },
          { label: "ξ", latex: "\\xi", unicode: "ξ", tipZh: "Xi", tipEn: "Xi" },
          { label: "π", latex: "\\pi", unicode: "π", tipZh: "Pi", tipEn: "Pi" },
          { label: "ρ", latex: "\\rho", unicode: "ρ", tipZh: "Rho", tipEn: "Rho" },
          { label: "σ", latex: "\\sigma", unicode: "σ", tipZh: "Sigma", tipEn: "Sigma" },
          { label: "τ", latex: "\\tau", unicode: "τ", tipZh: "Tau", tipEn: "Tau" },
          { label: "φ", latex: "\\varphi", unicode: "φ", tipZh: "Phi", tipEn: "Phi" },
          { label: "χ", latex: "\\chi", unicode: "χ", tipZh: "Chi", tipEn: "Chi" },
          { label: "ψ", latex: "\\psi", unicode: "ψ", tipZh: "Psi", tipEn: "Psi" },
          { label: "ω", latex: "\\omega", unicode: "ω", tipZh: "Omega", tipEn: "Omega" },
          { label: "Γ", latex: "\\Gamma", unicode: "Γ", tipZh: "大写 Gamma", tipEn: "Capital Gamma" },
          { label: "Δ", latex: "\\Delta", unicode: "Δ", tipZh: "大写 Delta", tipEn: "Capital Delta" },
          { label: "Θ", latex: "\\Theta", unicode: "Θ", tipZh: "大写 Theta", tipEn: "Capital Theta" },
          { label: "Λ", latex: "\\Lambda", unicode: "Λ", tipZh: "大写 Lambda", tipEn: "Capital Lambda" },
          { label: "Σ", latex: "\\Sigma", unicode: "Σ", tipZh: "大写 Sigma", tipEn: "Capital Sigma" },
          { label: "Φ", latex: "\\Phi", unicode: "Φ", tipZh: "大写 Phi", tipEn: "Capital Phi" },
          { label: "Ω", latex: "\\Omega", unicode: "Ω", tipZh: "大写 Omega", tipEn: "Capital Omega" }
        ]
      }
    ];

    const LATEX_GUIDE_SECTIONS = [
      {
        titleZh: "1. 定界符与公式模式",
        titleEn: "1. Delimiters & Math Modes",
        rows: [
          {
            code: "$x^2 + y^2 = r^2$",
            latex: "x^2 + y^2 = r^2",
            preview: "$x^2 + y^2 = r^2$",
            descZh: "行内公式（嵌入正文）",
            descEn: "Inline math"
          },
          {
            code: "$$\\int_0^1 x\\,dx = \\frac{1}{2}$$",
            latex: "\\int_0^1 x\\,dx = \\frac{1}{2}",
            display: true,
            preview: "$$\\int_0^1 x\\,dx = \\frac{1}{2}$$",
            descZh: "独立居中公式块（块内勿留空行）",
            descEn: "Display block (no blank lines inside)"
          },
          {
            code: "$\\text{若 } n \\ge 1$",
            latex: "\\text{若 } n \\ge 1",
            preview: "$\\text{若 } n \\ge 1$",
            descZh: "公式内插入中文或普通文字",
            descEn: "Normal text inside math"
          }
        ]
      },
      {
        titleZh: "2. 上下标、分式与根式",
        titleEn: "2. Powers, Fractions & Roots",
        rows: [
          {
            code: "$a_{n+1} = x^{2k}$",
            latex: "a_{#}",
            preview: "$a_{n+1} = x^{2k}$",
            descZh: "多字符上下标须用花括号 {}",
            descEn: "Wrap multi-char scripts in {}"
          },
          {
            code: "$\\frac{a+b}{c}$",
            latex: "\\frac{#}{¤}",
            preview: "$\\frac{a+b}{c}$",
            descZh: "分式（选中文本后点可直接作分子）",
            descEn: "Fraction"
          },
          {
            code: "$\\sqrt{x},\\ \\sqrt[n]{x}$",
            latex: "\\sqrt{#}",
            preview: "$\\sqrt{x},\\ \\sqrt[n]{x}$",
            descZh: "平方根与 n 次方根",
            descEn: "Square & nth root"
          }
        ]
      },
      {
        titleZh: "3. 极限、求和与微积分",
        titleEn: "3. Limits, Sums & Calculus",
        rows: [
          {
            code: "$\\lim_{n \\to \\infty} \\left(1+\\frac{1}{n}\\right)^n = e$",
            latex: "\\lim_{# \\to \\infty}",
            preview: "$\\lim_{n \\to \\infty} \\left(1+\\frac{1}{n}\\right)^n = e$",
            descZh: "极限下标与自适应圆括号",
            descEn: "Limit & auto-sized parentheses"
          },
          {
            code: "$\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$",
            latex: "\\sum_{k=1}^{n} #",
            preview: "$\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$",
            descZh: "求和与连乘（\\prod）",
            descEn: "Summation & product"
          },
          {
            code: "$\\int_a^b f(x)\\,\\mathrm{d}x,\\ \\frac{\\partial f}{\\partial x}$",
            latex: "\\int_{#}^{¤} f(x)\\,\\mathrm{d}x",
            preview: "$\\int_a^b f(x)\\,\\mathrm{d}x,\\ \\frac{\\partial f}{\\partial x}$",
            descZh: "定积分与偏导数",
            descEn: "Definite integral & partial derivative"
          }
        ]
      },
      {
        titleZh: "4. 集合、量词与数论",
        titleEn: "4. Sets, Logic & Number Theory",
        rows: [
          {
            code: "$\\forall \\varepsilon > 0,\\ \\exists \\delta > 0$",
            latex: "\\forall # > 0,\\ \\exists ¤ > 0",
            preview: "$\\forall \\varepsilon > 0,\\ \\exists \\delta > 0$",
            descZh: "全称与存在量词",
            descEn: "Universal & existential quantifiers"
          },
          {
            code: "$x \\in \\mathbb{R},\\ A \\subseteq B,\\ A \\cap B$",
            latex: "# \\in \\mathbb{R}",
            preview: "$x \\in \\mathbb{R},\\ A \\subseteq B,\\ A \\cap B$",
            descZh: "数集符号与集合运算",
            descEn: "Number sets & set operations"
          },
          {
            code: "$a \\equiv b \\pmod{m},\\ d \\mid n$",
            latex: "# \\equiv ¤ \\pmod{m}",
            preview: "$a \\equiv b \\pmod{m},\\ d \\mid n$",
            descZh: "模同余与整除记号",
            descEn: "Congruence & divisibility"
          }
        ]
      },
      {
        titleZh: "5. 分段函数与矩阵",
        titleEn: "5. Piecewise & Matrices",
        rows: [
          {
            code: "$$\\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}$$",
            latex: "\\begin{cases} # \\\\ ¤ \\end{cases}",
            display: true,
            preview: "$$\\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}$$",
            descZh: "分段函数（\\\\ 换行，& 对齐条件）",
            descEn: "Piecewise cases"
          },
          {
            code: "$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$$",
            latex: "\\begin{pmatrix} # & ¤ \\\\  &  \\end{pmatrix}",
            display: true,
            preview: "$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$$",
            descZh: "圆括号矩阵（方括号改用 bmatrix）",
            descEn: "Matrix (pmatrix / bmatrix)"
          }
        ]
      }
    ];

    const BARE_LATEX_RE =
      /\\(?:frac|dfrac|sqrt|sum|prod|int|iint|oint|lim|sup|inf|max|min|sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|sinh|cosh|tanh|ln|log|exp|det|gcd|lcm|deg|dim|ker|alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|phi|varphi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Phi|Psi|Omega|infty|le|leq|ge|geq|ne|neq|ll|gg|approx|equiv|sim|cong|propto|perp|parallel|therefore|because|dots|cdots|ldots|vdots|ddots|circ|pmod|bmod|mid|nmid|div|cdot|times|pm|mp|partial|nabla|forall|exists|neg|land|lor|implies|iff|to|rightarrow|leftarrow|leftrightarrow|mapsto|in|notin|subset|subseteq|supset|supseteq|cup|cap|setminus|emptyset|varnothing|mathbb|mathcal|mathrm|text|binom|choose|vec|hat|bar|overline|underline|left|right|begin)\b/;

    function loadMathPadPrefs() {
      try {
        const raw = localStorage.getItem(runtime.MATH_PAD_PREFS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            return {
              insertMode: parsed.insertMode === "unicode" ? "unicode" : "latex",
              category: MATH_SYMBOL_CATEGORIES.some((c) => c.id === parsed.category) ? parsed.category : "core"
            };
          }
        }
      } catch (_) {
        /* ignore */
      }
      return { insertMode: "latex", category: "core" };
    }

    function saveMathPadPrefs() {
      try {
        localStorage.setItem(
          runtime.MATH_PAD_PREFS_KEY,
          JSON.stringify({ insertMode: mathPadState.insertMode, category: mathPadState.category })
        );
      } catch (_) {
        /* ignore */
      }
    }

    const initialMathPrefs = loadMathPadPrefs();
    const mathPadState = {
      open: false,
      tab: "symbols", // "symbols" | "guide"
      category: initialMathPrefs.category,
      insertMode: initialMathPrefs.insertMode, // "latex" | "unicode"
      targetId: "",
      left: null,
      top: null,
      userDragged: false
    };
    runtime.lastMathInputMeta = { id: "", start: null, end: null };

    function isMathEscapedAt(text, idx) {
      let bs = 0;
      let k = idx - 1;
      while (k >= 0 && text[k] === "\\") {
        bs++;
        k--;
      }
      return bs % 2 === 1;
    }

    function scanMathStateAt(text, cursorPos) {
      const raw = String(text || "");
      const rawPos = Math.max(0, Math.min(raw.length, Number(cursorPos) || 0));
      const pos = raw.slice(0, rawPos).replace(/\r\n?/g, "\n").length;
      const full = raw.replace(/\r\n?/g, "\n");
      const n = full.length;
      let i = 0;

      function findParaEnd(fromIdx) {
        const idx = full.indexOf("\n\n", fromIdx);
        return idx < 0 ? n : idx;
      }

      while (i < n && i <= pos) {
        // 1. Fenced code block
        if (i === 0 || full[i - 1] === "\n") {
          const lineEndIdx = full.indexOf("\n", i);
          const lineEnd = lineEndIdx < 0 ? n : lineEndIdx;
          const line = full.slice(i, lineEnd);
          const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
          if (fenceMatch) {
            const fChar = fenceMatch[1][0];
            const fLen = fenceMatch[1].length;
            const info = fenceMatch[2] || "";
            if (!(fChar === "`" && info.includes("`"))) {
              const fenceStart = i;
              let scanPos = lineEndIdx < 0 ? n : lineEndIdx + 1;
              let closedEnd = -1;
              const closeRe = new RegExp("^ {0,3}" + fChar + "{" + fLen + ",}[ \\t]*$");
              while (scanPos < n) {
                const nl = full.indexOf("\n", scanPos);
                const curEnd = nl < 0 ? n : nl;
                const curLine = full.slice(scanPos, curEnd);
                scanPos = nl < 0 ? n : nl + 1;
                if (closeRe.test(curLine)) {
                  closedEnd = curEnd;
                  break;
                }
              }
              if (closedEnd >= 0) {
                if (pos >= fenceStart && pos <= closedEnd) {
                  return { insideMath: false, insideBackticks: true, unclosedDelim: null, unclosedStart: -1, pos, full };
                }
                i = scanPos;
                continue;
              }
              return { insideMath: false, insideBackticks: true, unclosedDelim: null, unclosedStart: -1, pos, full };
            }
          }
        }

        // 2. Inline code span
        if (full[i] === "`") {
          let tickLen = 0;
          while (i + tickLen < n && full[i + tickLen] === "`") tickLen++;
          let j = i + tickLen;
          let found = -1;
          while (j < n) {
            if (full[j] === "\n" && full[j + 1] === "\n") break;
            if (full[j] === "`") {
              let closeLen = 0;
              while (j + closeLen < n && full[j + closeLen] === "`") closeLen++;
              if (closeLen === tickLen) {
                found = j;
                break;
              }
              j += closeLen;
              continue;
            }
            j++;
          }
          if (found !== -1) {
            if (pos > i && pos < found + tickLen) {
              return { insideMath: false, insideBackticks: true, unclosedDelim: null, unclosedStart: -1, pos, full };
            }
            i = found + tickLen;
            continue;
          }
          i += tickLen;
          continue;
        }

        // 3. \[ ... \]
        if (full[i] === "\\" && full[i + 1] === "[" && !isMathEscapedAt(full, i)) {
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (full[j] === "\n" && full[j + 1] === "\n") break;
            if (full[j] === "\\" && full[j + 1] === "]" && !isMathEscapedAt(full, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1) {
            if (pos < i + 2) {
              return { insideMath: false, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
            }
            if (pos <= found) {
              return { insideMath: true, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
            }
            i = found + 2;
            continue;
          }
          const paraEnd = findParaEnd(i + 2);
          if (pos < i + 2) {
            return { insideMath: false, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
          }
          if (pos <= paraEnd) {
            return { insideMath: true, insideBackticks: false, unclosedDelim: "\\[", unclosedStart: i, pos, full };
          }
          i = paraEnd < n ? paraEnd + 2 : n;
          continue;
        }

        // 4. \( ... \)
        if (full[i] === "\\" && full[i + 1] === "(" && !isMathEscapedAt(full, i)) {
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (full[j] === "\n" && full[j + 1] === "\n") break;
            if (full[j] === "\\" && full[j + 1] === ")" && !isMathEscapedAt(full, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1) {
            if (pos < i + 2) {
              return { insideMath: false, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
            }
            if (pos <= found) {
              return { insideMath: true, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
            }
            i = found + 2;
            continue;
          }
          const paraEnd = findParaEnd(i + 2);
          if (pos < i + 2) {
            return { insideMath: false, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
          }
          if (pos <= paraEnd) {
            return { insideMath: true, insideBackticks: false, unclosedDelim: "\\(", unclosedStart: i, pos, full };
          }
          i = paraEnd < n ? paraEnd + 2 : n;
          continue;
        }

        // 5. $$ ... $$
        if (full[i] === "$" && full[i + 1] === "$" && !isMathEscapedAt(full, i)) {
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (full[j] === "\n" && full[j + 1] === "\n") break;
            if (full[j] === "$" && full[j + 1] === "$" && !isMathEscapedAt(full, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1) {
            if (pos < i + 2) {
              return { insideMath: false, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
            }
            if (pos <= found) {
              return { insideMath: true, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
            }
            i = found + 2;
            continue;
          }
          // Empty auto-paired `$|$`
          if (pos === i + 1 && (i + 2 >= n || /[\s,.;:!?)\]}>，。；：！？）》】]/.test(full[i + 2]))) {
            return { insideMath: true, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
          }
          const paraEnd = findParaEnd(i + 2);
          if (pos < i + 2) {
            return { insideMath: false, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
          }
          if (pos <= paraEnd) {
            return { insideMath: true, insideBackticks: false, unclosedDelim: "$$", unclosedStart: i, pos, full };
          }
          i = paraEnd < n ? paraEnd + 2 : n;
          continue;
        }

        // 6. Single $ ... $ or same-line unclosed $
        if (full[i] === "$" && full[i + 1] !== "$" && !isMathEscapedAt(full, i)) {
          const nextCh = full[i + 1];
          if (nextCh === undefined || !/\s/.test(nextCh)) {
            let j = i + 1;
            let found = -1;
            while (j < n) {
              if (full[j] === "\n" && full[j + 1] === "\n") break;
              if (full[j] === "$" && full[j + 1] !== "$" && !isMathEscapedAt(full, j)) {
                const prevCh = full[j - 1];
                const afterCh = full[j + 1];
                const sameLine = !full.slice(i + 1, j).includes("\n");
                if ((!afterCh || !/[0-9]/.test(afterCh)) && ((prevCh && !/\s/.test(prevCh)) || (sameLine && j > i + 1))) {
                  found = j;
                  break;
                }
              }
              j++;
            }
            if (found !== -1) {
              if (pos < i + 1) {
                return { insideMath: false, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
              }
              if (pos <= found) {
                return { insideMath: true, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
              }
              i = found + 1;
              continue;
            }
            const lineEndIdx = full.indexOf("\n", i + 1);
            const lineEnd = lineEndIdx < 0 ? n : lineEndIdx;
            if (pos < i + 1) {
              return { insideMath: false, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
            }
            if (pos <= lineEnd) {
              return { insideMath: true, insideBackticks: false, unclosedDelim: "$", unclosedStart: i, pos, full };
            }
            i = lineEndIdx < 0 ? n : lineEndIdx + 1;
            continue;
          }
        }

        i++;
      }

      return { insideMath: false, insideBackticks: false, unclosedDelim: null, unclosedStart: -1, pos, full };
    }

    function isCursorInsideMath(text, cursorPos) {
      return scanMathStateAt(text, cursorPos).insideMath;
    }

    function expandMathSnippet(item, selectedText, insideMath, insertMode) {
      const it = item || {};
      const sel = String(selectedText || "");
      const mode = insertMode === "unicode" ? "unicode" : "latex";
      if (mode === "unicode" && it.unicode && !insideMath) {
        const insertText = sel ? it.unicode + sel : it.unicode;
        return { insertText, caretOffset: insertText.length };
      }
      const tpl = String(it.latex || it.unicode || "");
      const hashIdx = tpl.indexOf("#");
      let body = "";
      let caretInBody = 0;
      if (sel && hashIdx !== -1) {
        const withSel = tpl.slice(0, hashIdx) + sel + tpl.slice(hashIdx + 1);
        const curPos = withSel.indexOf("¤");
        if (curPos !== -1) {
          body = withSel.slice(0, curPos) + withSel.slice(curPos + 1);
          caretInBody = curPos;
        } else {
          body = withSel;
          caretInBody = body.length;
        }
      } else {
        const noCur = tpl.replace(/¤/g, "");
        const phPos = noCur.indexOf("#");
        if (phPos !== -1) {
          body = noCur.slice(0, phPos) + noCur.slice(phPos + 1);
          caretInBody = phPos;
        } else {
          body = noCur;
          caretInBody = body.length;
        }
      }

      if (insideMath) {
        return { insertText: body, caretOffset: caretInBody };
      }
      if (it.display) {
        return { insertText: "$$\n" + body + "\n$$", caretOffset: 3 + caretInBody };
      }
      return { insertText: "$" + body + "$", caretOffset: 1 + caretInBody };
    }

    function scanTextOutsideCodeAndMath(text) {
      const raw = String(text || "").replace(/\r\n?/g, "\n");
      const n = raw.length;
      let i = 0;
      let hasMath = false;
      const outsideChunks = [];

      while (i < n) {
        // Fenced code block
        if (i === 0 || raw[i - 1] === "\n") {
          const lineEndIdx = raw.indexOf("\n", i);
          const lineEnd = lineEndIdx < 0 ? n : lineEndIdx;
          const line = raw.slice(i, lineEnd);
          const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
          if (fenceMatch) {
            const fChar = fenceMatch[1][0];
            const fLen = fenceMatch[1].length;
            const info = fenceMatch[2] || "";
            if (!(fChar === "`" && info.includes("`"))) {
              let pos = lineEndIdx < 0 ? n : lineEndIdx + 1;
              const closeRe = new RegExp("^ {0,3}" + fChar + "{" + fLen + ",}[ \\t]*$");
              while (pos < n) {
                const nl = raw.indexOf("\n", pos);
                const curEnd = nl < 0 ? n : nl;
                const curLine = raw.slice(pos, curEnd);
                pos = nl < 0 ? n : nl + 1;
                if (closeRe.test(curLine)) break;
              }
              i = pos;
              continue;
            }
          }
        }

        // Inline code span
        if (raw[i] === "`") {
          let tickLen = 0;
          while (i + tickLen < n && raw[i + tickLen] === "`") tickLen++;
          let j = i + tickLen;
          let found = -1;
          while (j < n) {
            if (raw[j] === "\n" && raw[j + 1] === "\n") break;
            if (raw[j] === "`") {
              let closeLen = 0;
              while (j + closeLen < n && raw[j + closeLen] === "`") closeLen++;
              if (closeLen === tickLen) {
                found = j;
                break;
              }
              j += closeLen;
              continue;
            }
            j++;
          }
          if (found !== -1) {
            i = found + tickLen;
            continue;
          }
          outsideChunks.push(raw.slice(i, i + tickLen));
          i += tickLen;
          continue;
        }

        // \[ ... \]
        if (raw[i] === "\\" && raw[i + 1] === "[" && !isMathEscapedAt(raw, i)) {
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (raw[j] === "\n" && raw[j + 1] === "\n") break;
            if (raw[j] === "\\" && raw[j + 1] === "]" && !isMathEscapedAt(raw, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1) {
            hasMath = true;
            i = found + 2;
            continue;
          }
        }

        // \( ... \)
        if (raw[i] === "\\" && raw[i + 1] === "(" && !isMathEscapedAt(raw, i)) {
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (raw[j] === "\n" && raw[j + 1] === "\n") break;
            if (raw[j] === "\\" && raw[j + 1] === ")" && !isMathEscapedAt(raw, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1) {
            hasMath = true;
            i = found + 2;
            continue;
          }
        }

        // $$ ... $$
        if (raw[i] === "$" && raw[i + 1] === "$" && !isMathEscapedAt(raw, i)) {
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (raw[j] === "\n" && raw[j + 1] === "\n") break;
            if (raw[j] === "$" && raw[j + 1] === "$" && !isMathEscapedAt(raw, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1 && found > i + 2) {
            hasMath = true;
            i = found + 2;
            continue;
          }
          outsideChunks.push("$$");
          i += 2;
          continue;
        }

        // $ ... $
        if (raw[i] === "$" && raw[i + 1] !== "$" && !isMathEscapedAt(raw, i)) {
          const nextCh = raw[i + 1];
          if (nextCh && !/\s/.test(nextCh)) {
            let j = i + 1;
            let found = -1;
            while (j < n) {
              if (raw[j] === "\n" && raw[j + 1] === "\n") break;
              if (raw[j] === "$" && raw[j + 1] !== "$" && !isMathEscapedAt(raw, j)) {
                const prevCh = raw[j - 1];
                const afterCh = raw[j + 1];
                if (prevCh && !/\s/.test(prevCh) && (!afterCh || !/[0-9]/.test(afterCh))) {
                  found = j;
                  break;
                }
              }
              j++;
            }
            if (found !== -1) {
              hasMath = true;
              i = found + 1;
              continue;
            }
          }
        }

        outsideChunks.push(raw[i]);
        i++;
      }

      return { hasMath, outsideText: outsideChunks.join("") };
    }

    function hasMathDelimiters(text) {
      return scanTextOutsideCodeAndMath(text).hasMath;
    }

    function hasBareLatexCommand(text) {
      return BARE_LATEX_RE.test(scanTextOutsideCodeAndMath(text).outsideText);
    }

    function renderMathToolbarHtml(targetId, opts) {
      const o = opts || {};
      const dis = o.disabled ? "disabled" : "";
      const compactCls = o.compact ? " is-compact" : "";
      const activePadCls = mathPadState.open && mathPadState.targetId === targetId ? " is-active" : "";
      return `
        <div class="lh-math-toolbar${compactCls}" data-lh-math-for="${runtime.esc(targetId)}">
          <button type="button" class="lh-mini-btn lh-math-trigger${activePadCls}" data-lh-action="toggle-math-pad" data-lh-target="${runtime.esc(targetId)}" title="打开或关闭数学符号输入器 (Alt+M)" ${dis}>∑ ${runtime.bi("数学符号", "Math")}</button>
          <button type="button" class="lh-mini-btn lh-math-delim-btn" data-lh-action="math-wrap-inline" data-lh-target="${runtime.esc(targetId)}" title="插入或包裹行内公式 $...$" ${dis}>$x$</button>
          <button type="button" class="lh-mini-btn lh-math-delim-btn" data-lh-action="math-wrap-display" data-lh-target="${runtime.esc(targetId)}" title="插入或包裹独立公式块 $$...$$" ${dis}>$$</button>
          <button type="button" class="lh-mini-btn lh-math-guide-btn" data-lh-action="open-latex-guide" data-lh-target="${runtime.esc(targetId)}" title="查看 LaTeX 语法手册与快捷示例" ${dis}>${runtime.svgIcon("book", 14)} ${runtime.bi("LaTeX 语法", "LaTeX Guide")}</button>
        </div>
      `;
    }

    function renderMathPreviewInnerHtml(targetId, value) {
      const raw = String(value || "");
      const scan = scanTextOutsideCodeAndMath(raw);
      const hasBare = BARE_LATEX_RE.test(scan.outsideText);
      if (!scan.hasMath && !hasBare) return "";
      const wrapBtn = hasBare
        ? `<button type="button" class="lh-mini-btn accent" data-lh-action="math-wrap-all-inline" data-lh-target="${runtime.esc(targetId)}">${runtime.bi("用 $…$ 包裹", "Wrap with $…$")}</button>`
        : "";
      const headTitle = scan.hasMath
        ? runtime.bi("公式实时预览", "Live LaTeX Preview")
        : runtime.bi("检测到未加定界符的 LaTeX 命令", "LaTeX command without $…$ delimiters");
      const bodyHtml = scan.hasMath
        ? `<div class="lh-math-preview-body">${runtime.md(raw)}</div>`
        : `<div class="lh-math-preview-hint">${runtime.bi("请用 $…$ 或 $$…$$ 包裹公式以便渲染，或点击右侧按钮自动包裹。", "Wrap formulas in $…$ or $$…$$ to render, or click the button to wrap.")}</div>`;
      return `
        <div class="lh-math-preview-head">
          <span>${headTitle}</span>
          ${wrapBtn}
        </div>
        ${bodyHtml}
      `;
    }

    function renderMathPreviewSlotHtml(targetId, value) {
      const inner = renderMathPreviewInnerHtml(targetId, value);
      return `<div class="lh-math-preview" data-lh-preview-for="${runtime.esc(targetId)}"${inner ? "" : " hidden"}>${inner}</div>`;
    }

    function updateMathPreviewForInput(inputEl) {
      if (!inputEl || !inputEl.id) return;
      const previewEl = document.querySelector(`.lh-math-preview[data-lh-preview-for="${runtime.cssAttrEscape(inputEl.id)}"]`);
      if (!previewEl) return;
      const inner = renderMathPreviewInnerHtml(inputEl.id, inputEl.value || "");
      if (!inner) {
        previewEl.innerHTML = "";
        previewEl.setAttribute("hidden", "");
        return;
      }
      previewEl.removeAttribute("hidden");
      previewEl.innerHTML = inner;
      runtime.math(previewEl);
    }

    function refreshAllMathPreviews(rootEl) {
      const scope = rootEl && typeof rootEl.querySelectorAll === "function" ? rootEl : document;
      scope.querySelectorAll(".lh-math-preview[data-lh-preview-for]").forEach((previewEl) => {
        const targetId = previewEl.getAttribute("data-lh-preview-for");
        const inputEl = targetId ? document.getElementById(targetId) : null;
        const inner = renderMathPreviewInnerHtml(targetId || "", inputEl ? inputEl.value : "");
        if (!inner) {
          previewEl.innerHTML = "";
          previewEl.setAttribute("hidden", "");
        } else {
          previewEl.removeAttribute("hidden");
          previewEl.innerHTML = inner;
          runtime.math(previewEl);
        }
      });
    }

    function isUsableMathTarget(el) {
      if (!el || el.disabled) return false;
      if (!el.isConnected) return false;
      const dock = el.closest && el.closest(".lh-dock.is-collapsed");
      if (dock && el.id === "lhDockAnswer") return false;
      return true;
    }

    function resolveActiveMathTargetId(explicitId) {
      if (explicitId && AI_MATH_INPUT_IDS.has(explicitId)) {
        const ex = document.getElementById(explicitId);
        if (isUsableMathTarget(ex)) return explicitId;
      }
      const active = document.activeElement;
      if (active && active.id && AI_MATH_INPUT_IDS.has(active.id) && isUsableMathTarget(active)) {
        return active.id;
      }
      if (runtime.lastMathInputMeta.id && AI_MATH_INPUT_IDS.has(runtime.lastMathInputMeta.id)) {
        const lastEl = document.getElementById(runtime.lastMathInputMeta.id);
        if (isUsableMathTarget(lastEl)) return runtime.lastMathInputMeta.id;
      }
      const priority = ["lhSideInput", "lhDockAnswer", "lhDockThinking", "lhFollowupInput", "lhLaunchGoal", "lhPracticeGoal"];
      for (const id of priority) {
        const el = document.getElementById(id);
        if (isUsableMathTarget(el)) return id;
      }
      return "";
    }

    function syncMathToolbarActiveStates() {
      document.querySelectorAll(".lh-math-trigger[data-lh-target]").forEach((btn) => {
        const tid = btn.getAttribute("data-lh-target");
        btn.classList.toggle("is-active", Boolean(mathPadState.open && tid && tid === mathPadState.targetId));
      });
    }

    function ensureMathPadRoot() {
      let pad = document.getElementById("lhMathPad");
      if (!pad) {
        pad = document.createElement("aside");
        pad.id = "lhMathPad";
        pad.className = "lh-math-pad";
        pad.setAttribute("role", "dialog");
        pad.setAttribute("aria-modal", "false");
        pad.setAttribute("aria-label", "数学符号与 LaTeX 输入器");
        document.body.appendChild(pad);
        bindMathPadDrag(pad);
      }
      return pad;
    }

    function bindMathPadDrag(pad) {
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let origLeft = 0;
      let origTop = 0;

      pad.addEventListener("mousedown", (e) => {
        const head = e.target.closest && e.target.closest(".lh-math-pad-head");
        if (!head || (e.target.closest && e.target.closest("button"))) return;
        dragging = true;
        const rect = pad.getBoundingClientRect();
        startX = e.clientX;
        startY = e.clientY;
        origLeft = rect.left;
        origTop = rect.top;
        e.preventDefault();
      });

      document.addEventListener("mousemove", (e) => {
        if (!dragging) return;
        const winW = typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1280;
        const winH = typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 800;
        const padW = pad.offsetWidth || 340;
        const left = Math.max(8, Math.min(Math.max(8, winW - padW - 8), origLeft + (e.clientX - startX)));
        const top = Math.max(8, Math.min(Math.max(8, winH - 120), origTop + (e.clientY - startY)));
        mathPadState.left = left;
        mathPadState.top = top;
        mathPadState.userDragged = true;
        pad.style.left = left + "px";
        pad.style.top = top + "px";
      });

      document.addEventListener("mouseup", () => {
        dragging = false;
      });
    }

    function positionMathPad(pad) {
      const el = pad || document.getElementById("lhMathPad");
      if (!el || !mathPadState.open) return;
      const winW = typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1280;
      const winH = typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 800;
      const padW = Math.min(340, Math.max(260, winW - 16));
      const padH = el.offsetHeight || 420;

      if (mathPadState.userDragged && mathPadState.left != null && mathPadState.top != null) {
        const clampedL = Math.max(8, Math.min(Math.max(8, winW - padW - 8), mathPadState.left));
        const clampedT = Math.max(8, Math.min(Math.max(8, winH - 120), mathPadState.top));
        el.style.left = clampedL + "px";
        el.style.top = clampedT + "px";
        return;
      }

      const targetEl = mathPadState.targetId ? document.getElementById(mathPadState.targetId) : null;
      const anchor =
        (targetEl &&
          targetEl.closest &&
          (targetEl.closest("#lhSidePanel") ||
            targetEl.closest(".lh-dock") ||
            targetEl.closest(".lh-followup-wrap") ||
            targetEl.closest(".lh-launch-panel"))) ||
        targetEl;

      let left = winW - padW - 16;
      let top = Math.max(68, Math.round((winH - padH) / 2));

      if (anchor && typeof anchor.getBoundingClientRect === "function") {
        const rect = anchor.getBoundingClientRect();
        if (rect && (rect.width || rect.height)) {
          if (anchor.id === "lhSidePanel" || rect.right + 12 + padW > winW - 8) {
            if (rect.left - padW - 12 >= 8) {
              left = rect.left - padW - 12;
            } else {
              left = Math.max(8, winW - padW - 12);
            }
          } else {
            left = rect.right + 12;
          }
          top = Math.max(68, Math.min(Math.max(68, winH - padH - 12), rect.top));
        }
      }

      el.style.left = Math.max(8, Math.min(Math.max(8, winW - padW - 8), left)) + "px";
      el.style.top = Math.max(8, Math.min(Math.max(8, winH - 120), top)) + "px";
    }

    function renderMathPad() {
      const pad = document.getElementById("lhMathPad");
      if (!mathPadState.open) {
        if (pad) pad.classList.remove("open");
        syncMathToolbarActiveStates();
        return;
      }
      const root = pad || ensureMathPadRoot();
      root.classList.add("open");

      const targetLabelPair = AI_MATH_TARGET_LABELS[mathPadState.targetId] || ["输入框", "Input"];
      const activeCat =
        MATH_SYMBOL_CATEGORIES.find((c) => c.id === mathPadState.category) || MATH_SYMBOL_CATEGORIES[0];

      let bodyHtml = "";
      if (mathPadState.tab === "guide") {
        bodyHtml = `
          <div class="lh-math-pad-hint">${runtime.bi("点击任意示例可直接插入当前输入框；在 $…$ 内会自动跳过外层定界符。", "Click any example to insert at cursor; delimiters are omitted when already inside math.")}</div>
          <div class="lh-latex-guide-list">
            ${LATEX_GUIDE_SECTIONS.map(
              (sec, sIdx) => `
              <div class="lh-latex-guide-sec">
                <div class="lh-latex-guide-sec-title">${runtime.bi(sec.titleZh, sec.titleEn)}</div>
                ${sec.rows
                  .map(
                    (row, rIdx) => `
                  <button type="button" class="lh-latex-guide-row" data-lh-action="insert-math-example" data-lh-sec-idx="${sIdx}" data-lh-row-idx="${rIdx}">
                    <div class="lh-latex-guide-top">
                      <code class="lh-latex-guide-code">${runtime.esc(row.code)}</code>
                      <span class="lh-latex-guide-preview">${runtime.esc(row.preview)}</span>
                    </div>
                    <div class="lh-latex-guide-desc">${runtime.bi(row.descZh, row.descEn)}</div>
                  </button>`
                  )
                  .join("")}
              </div>`
            ).join("")}
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="lh-math-mode-bar" role="group" aria-label="插入格式">
            <button type="button" class="lh-mini-btn ${mathPadState.insertMode === "latex" ? "accent" : ""}" data-lh-action="math-pad-mode" data-lh-mode="latex">${runtime.bi("智能 LaTeX ($…$)", "Smart LaTeX ($…$)")}</button>
            <button type="button" class="lh-mini-btn ${mathPadState.insertMode === "unicode" ? "accent" : ""}" data-lh-action="math-pad-mode" data-lh-mode="unicode">${runtime.bi("纯符号 (α ∀ ≤)", "Plain Symbols")}</button>
          </div>
          <div class="lh-math-cat-bar" role="tablist" aria-label="数学符号分类">
            ${MATH_SYMBOL_CATEGORIES.map(
              (cat) =>
                `<button type="button" class="lh-math-cat-btn ${cat.id === activeCat.id ? "active" : ""}" role="tab" aria-selected="${cat.id === activeCat.id ? "true" : "false"}" data-lh-action="math-pad-cat" data-lh-cat="${runtime.esc(cat.id)}">${runtime.bi(cat.nameZh, cat.nameEn)}</button>`
            ).join("")}
          </div>
          <div class="lh-math-sym-grid">
            ${activeCat.items
              .map((item, idx) => {
                const tip = `${item.tipZh || ""} (${item.tipEn || ""}) — ${item.latex || item.unicode || ""}`;
                return `<button type="button" class="lh-math-sym-btn" data-lh-action="insert-math-sym" data-lh-cat="${runtime.esc(activeCat.id)}" data-lh-sym-idx="${idx}" title="${runtime.esc(tip)}">${runtime.esc(item.label)}</button>`;
              })
              .join("")}
          </div>
          <div class="lh-math-pad-foot-hint">${runtime.bi("提示：先选中一段文本再点分式/根号/括号，会自动将选中内容包入模板。", "Tip: Select text before clicking fraction/root/delimiters to wrap it.")}</div>
        `;
      }

      root.innerHTML = `
        <div class="lh-math-pad-head">
          <div class="lh-math-pad-title-wrap">
            <span class="lh-math-pad-title">∑ ${runtime.bi("数学符号助手", "Math & LaTeX")}</span>
            <span class="lh-math-target-pill">${runtime.bi(targetLabelPair[0], targetLabelPair[1])}</span>
          </div>
          <button type="button" class="lh-mini-btn" data-lh-action="close-math-pad" aria-label="关闭数学符号输入器">✕</button>
        </div>
        <div class="lh-math-pad-tabs" role="tablist">
          <button type="button" class="lh-math-pad-tab ${mathPadState.tab === "symbols" ? "active" : ""}" role="tab" aria-selected="${mathPadState.tab === "symbols" ? "true" : "false"}" data-lh-action="math-pad-tab" data-lh-tab="symbols">${runtime.bi("符号面板", "Symbols")}</button>
          <button type="button" class="lh-math-pad-tab ${mathPadState.tab === "guide" ? "active" : ""}" role="tab" aria-selected="${mathPadState.tab === "guide" ? "true" : "false"}" data-lh-action="math-pad-tab" data-lh-tab="guide">${runtime.bi("LaTeX 手册", "LaTeX Guide")}</button>
        </div>
        <div class="lh-math-pad-body">
          ${bodyHtml}
        </div>
      `;

      runtime.math(root);
      positionMathPad(root);
      syncMathToolbarActiveStates();
    }

    function openMathPad(opts) {
      const o = opts || {};
      const targetId = resolveActiveMathTargetId(o.targetId);
      if (!targetId) return false;
      mathPadState.open = true;
      mathPadState.targetId = targetId;
      if (o.tab === "guide" || o.tab === "symbols") {
        mathPadState.tab = o.tab;
      }
      mathPadState.userDragged = false;
      ensureMathPadRoot();
      renderMathPad();
      return true;
    }

    function closeMathPad() {
      mathPadState.open = false;
      renderMathPad();
    }

    function applyTextareaEdit(ta, start, end, insertText, caretStartOffset, caretEndOffset) {
      const val = ta.value || "";
      const s = Math.max(0, Math.min(val.length, start));
      const e = Math.max(s, Math.min(val.length, end));
      ta.value = val.slice(0, s) + insertText + val.slice(e);
      const cStart = s + caretStartOffset;
      const cEnd = s + (caretEndOffset != null ? caretEndOffset : caretStartOffset);
      if (typeof ta.focus === "function") ta.focus();
      if (typeof ta.setSelectionRange === "function") {
        ta.setSelectionRange(cStart, cEnd);
      }
      runtime.lastMathInputMeta = { id: ta.id, start: cStart, end: cEnd };
      const winObj = ta.ownerDocument && ta.ownerDocument.defaultView;
      const EvCtor = (winObj && winObj.Event) || (typeof Event === "function" ? Event : null);
      if (EvCtor) {
        ta.dispatchEvent(new EvCtor("input", { bubbles: true }));
      } else {
        updateMathPreviewForInput(ta);
      }
    }

    function getSelectionRangeForTarget(ta) {
      const len = (ta.value || "").length;
      let start = typeof ta.selectionStart === "number" ? ta.selectionStart : len;
      let end = typeof ta.selectionEnd === "number" ? ta.selectionEnd : start;
      if (
        document.activeElement !== ta &&
        start === 0 &&
        end === 0 &&
        runtime.lastMathInputMeta.id === ta.id &&
        typeof runtime.lastMathInputMeta.start === "number"
      ) {
        start = Math.min(len, runtime.lastMathInputMeta.start);
        end = Math.min(len, typeof runtime.lastMathInputMeta.end === "number" ? runtime.lastMathInputMeta.end : start);
      }
      return { start, end };
    }

    function hasUnescapedSingleDollar(str) {
      for (let i = 0; i < str.length; i++) {
        if (str[i] === "$" && str[i + 1] !== "$" && str[i - 1] !== "$" && !isMathEscapedAt(str, i)) {
          return true;
        }
      }
      return false;
    }

    function hasUnescapedDoubleDollar(str) {
      for (let i = 0; i < str.length - 1; i++) {
        if (str[i] === "$" && str[i + 1] === "$" && !isMathEscapedAt(str, i)) {
          return true;
        }
      }
      return false;
    }

    function insertMathItemIntoTarget(item, explicitTargetId, forceLatexMode) {
      const targetId = resolveActiveMathTargetId(explicitTargetId || mathPadState.targetId);
      if (!targetId) return;
      const ta = document.getElementById(targetId);
      if (!ta || ta.disabled) return;
      if (mathPadState.open) {
        mathPadState.targetId = targetId;
      }
      const val = ta.value || "";
      const { start, end } = getSelectionRangeForTarget(ta);
      const selectedText = val.slice(start, end);
      const mathState = scanMathStateAt(val, start);
      const insideMath = mathState.insideMath;
      const mode = forceLatexMode ? "latex" : mathPadState.insertMode;

      if (mode === "latex") {
        if (insideMath) {
          const res = expandMathSnippet(item, selectedText, true, "latex");
          let insertText = res.insertText;
          if (mathState.unclosedDelim === "$") {
            const lineEndIdx = val.indexOf("\n", end);
            const restOfLine = lineEndIdx < 0 ? val.slice(end) : val.slice(end, lineEndIdx);
            if (!hasUnescapedSingleDollar(restOfLine)) {
              insertText += "$";
            }
          } else if (mathState.unclosedDelim === "$$") {
            const paraEndIdx = val.indexOf("\n\n", end);
            const restOfPara = paraEndIdx < 0 ? val.slice(end) : val.slice(end, paraEndIdx);
            if (!hasUnescapedDoubleDollar(restOfPara)) {
              insertText += "\n$$";
            }
          }
          applyTextareaEdit(ta, start, end, insertText, res.caretOffset, res.caretOffset);
          return;
        }

        if (!item.display && start === end) {
          // Adjacency merge: right after closed `$...$|`
          if (
            start > 0 &&
            val[start - 1] === "$" &&
            val[start - 2] !== "$" &&
            val[start] !== "$" &&
            !isMathEscapedAt(val, start - 1)
          ) {
            const inner = expandMathSnippet(item, "", true, "latex");
            applyTextareaEdit(ta, start - 1, end, inner.insertText + "$", inner.caretOffset, inner.caretOffset);
            return;
          }

          // Adjacency merge: right before opening `$|...$`
          if (
            val[end] === "$" &&
            val[end + 1] !== "$" &&
            val[end - 1] !== "$" &&
            !isMathEscapedAt(val, end)
          ) {
            const inner = expandMathSnippet(item, "", true, "latex");
            applyTextareaEdit(ta, start, end + 1, "$" + inner.insertText, 1 + inner.caretOffset, 1 + inner.caretOffset);
            return;
          }

          // Bare atom absorption for superscript/subscript (`^{#}`, `_{#}`)
          const tpl = String((item && (item.latex || item.unicode)) || "");
          if (tpl.startsWith("^") || tpl.startsWith("_")) {
            const lastNl = val.lastIndexOf("\n", start - 1);
            const lineBefore = val.slice(lastNl + 1, start);
            const atomMatch = lineBefore.match(/(\\[A-Za-z]+|[A-Za-z0-9]+)$/);
            if (atomMatch) {
              const atom = atomMatch[1];
              const atomStartInLine = lineBefore.length - atom.length;
              const charBeforeAtom = atomStartInLine > 0 ? lineBefore[atomStartInLine - 1] : "";
              if (charBeforeAtom !== "$" && charBeforeAtom !== "\\") {
                const atomStartAbs = start - atom.length;
                const inner = expandMathSnippet(item, "", true, "latex");
                const wrapped = "$" + atom + inner.insertText + "$";
                const caretOffset = 1 + atom.length + inner.caretOffset;
                applyTextareaEdit(ta, atomStartAbs, end, wrapped, caretOffset, caretOffset);
                return;
              }
            }
          }
        }
      }

      const res = expandMathSnippet(item, selectedText, insideMath, mode);
      applyTextareaEdit(ta, start, end, res.insertText, res.caretOffset, res.caretOffset);
    }

    function wrapMathSelection(explicitTargetId, displayMode) {
      const targetId = resolveActiveMathTargetId(explicitTargetId);
      if (!targetId) return;
      const ta = document.getElementById(targetId);
      if (!ta || ta.disabled) return;
      const { start, end } = getSelectionRangeForTarget(ta);
      const sel = (ta.value || "").slice(start, end);
      if (displayMode) {
        if (sel.startsWith("$$") && sel.endsWith("$$") && sel.length >= 4) {
          const inner = sel.slice(2, -2).replace(/^\n|\n$/g, "");
          applyTextareaEdit(ta, start, end, inner, inner.length, inner.length);
          return;
        }
        const wrapped = "$$\n" + sel + "\n$$";
        const cOffset = 3 + sel.length;
        applyTextareaEdit(ta, start, end, wrapped, cOffset, cOffset);
        return;
      }
      if (!sel) {
        applyTextareaEdit(ta, start, end, "$x$", 1, 2);
        return;
      }
      if (sel.startsWith("$") && sel.endsWith("$") && !sel.startsWith("$$") && sel.length >= 2) {
        const inner = sel.slice(1, -1);
        applyTextareaEdit(ta, start, end, inner, inner.length, inner.length);
        return;
      }
      const wrapped = "$" + sel + "$";
      applyTextareaEdit(ta, start, end, wrapped, wrapped.length, wrapped.length);
    }

    const MATH_PROSE_WORDS = new Set([
      "a", "an", "the", "and", "or", "but", "for", "nor", "so", "yet",
      "is", "are", "was", "were", "be", "been", "being",
      "in", "on", "at", "by", "to", "of", "as", "if", "it", "we",
      "let", "set", "suppose", "assume", "given", "find", "solve", "prove", "show",
      "since", "because", "therefore", "thus", "hence", "then", "where", "when", "while",
      "with", "without", "from", "into", "onto", "over", "under",
      "result", "answer", "equals", "equal", "plus", "minus", "times",
      "use", "using", "get", "got", "have", "has", "had", "can", "will", "would",
      "should", "could", "may", "might", "note", "that", "this", "these", "those",
      "both", "all", "each", "every", "any", "some", "no", "not", "only", "also",
      "here", "there", "now", "next", "first", "second", "finally", "clearly", "obviously"
    ]);
    const MATH_WORD_ALLOWLIST = new Set([
      "sin", "cos", "tan", "cot", "sec", "csc", "arcsin", "arccos", "arctan",
      "sinh", "cosh", "tanh", "ln", "lg", "log", "lim", "exp", "det", "gcd", "lcm",
      "deg", "dim", "ker", "mod", "max", "min", "sup", "inf", "arg", "sgn"
    ]);

    function repairInlineMathCollisions(line) {
      const s = String(line || "");
      const n = s.length;
      let out = "";
      let i = 0;

      while (i < n) {
        if (s[i] === "`") {
          let tickLen = 0;
          while (i + tickLen < n && s[i + tickLen] === "`") tickLen++;
          let j = i + tickLen;
          let found = -1;
          while (j < n) {
            if (s[j] === "`") {
              let closeLen = 0;
              while (j + closeLen < n && s[j + closeLen] === "`") closeLen++;
              if (closeLen === tickLen) {
                found = j;
                break;
              }
              j += closeLen;
              continue;
            }
            j++;
          }
          if (found !== -1) {
            out += s.slice(i, found + tickLen);
            i = found + tickLen;
            continue;
          }
          out += s.slice(i, i + tickLen);
          i += tickLen;
          continue;
        }

        if (s[i] === "\\" && (s[i + 1] === "[" || s[i + 1] === "(") && !isMathEscapedAt(s, i)) {
          const closeCh = s[i + 1] === "[" ? "]" : ")";
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (s[j] === "\\" && s[j + 1] === closeCh && !isMathEscapedAt(s, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1) {
            out += s.slice(i, found + 2);
            i = found + 2;
            continue;
          }
        }

        if (s[i] === "$" && s[i + 1] === "$" && !isMathEscapedAt(s, i)) {
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (s[j] === "$" && s[j + 1] === "$" && !isMathEscapedAt(s, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1) {
            out += s.slice(i, found + 2);
            i = found + 2;
            continue;
          }
        }

        if (s[i] === "$" && s[i + 1] !== "$" && !isMathEscapedAt(s, i) && s[i + 1] && !/\s/.test(s[i + 1])) {
          let j = i + 1;
          const collisions = [];
          let endSingle = -1;
          while (j < n) {
            if (s[j] === "$" && !isMathEscapedAt(s, j)) {
              if (s[j + 1] === "$") {
                if (s[j - 1] && !/\s/.test(s[j - 1]) && s[j + 2] && !/\s/.test(s[j + 2])) {
                  collisions.push(j);
                  j += 2;
                  continue;
                }
                break;
              }
              const prevCh = s[j - 1];
              const afterCh = s[j + 1];
              if (prevCh && !/\s/.test(prevCh) && (!afterCh || !/[0-9]/.test(afterCh))) {
                endSingle = j;
                break;
              }
            }
            j++;
          }
          if (endSingle !== -1) {
            if (collisions.length === 0) {
              out += s.slice(i, endSingle + 1);
            } else {
              let merged = s.slice(i, collisions[0]);
              for (let c = 0; c < collisions.length; c++) {
                const startNext = collisions[c] + 2;
                const endNext = c + 1 < collisions.length ? collisions[c + 1] : endSingle + 1;
                merged += s.slice(startNext, endNext);
              }
              out += merged;
            }
            i = endSingle + 1;
            continue;
          }
        }

        out += s[i];
        i++;
      }

      return out;
    }

    function tokenizeLineCodeAndMath(line) {
      const s = String(line || "");
      const n = s.length;
      const tokens = [];
      let textStart = 0;
      let i = 0;

      function flushText(endIdx) {
        if (endIdx > textStart) {
          tokens.push({ kind: "text", text: s.slice(textStart, endIdx) });
        }
      }

      while (i < n) {
        if (s[i] === "`") {
          let tickLen = 0;
          while (i + tickLen < n && s[i + tickLen] === "`") tickLen++;
          let j = i + tickLen;
          let found = -1;
          while (j < n) {
            if (s[j] === "`") {
              let closeLen = 0;
              while (j + closeLen < n && s[j + closeLen] === "`") closeLen++;
              if (closeLen === tickLen) {
                found = j;
                break;
              }
              j += closeLen;
              continue;
            }
            j++;
          }
          if (found !== -1) {
            flushText(i);
            tokens.push({ kind: "protected", text: s.slice(i, found + tickLen) });
            i = found + tickLen;
            textStart = i;
            continue;
          }
          i += tickLen;
          continue;
        }

        if (s[i] === "\\" && (s[i + 1] === "[" || s[i + 1] === "(") && !isMathEscapedAt(s, i)) {
          const closeCh = s[i + 1] === "[" ? "]" : ")";
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (s[j] === "\\" && s[j + 1] === closeCh && !isMathEscapedAt(s, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1) {
            flushText(i);
            tokens.push({ kind: "protected", text: s.slice(i, found + 2) });
            i = found + 2;
            textStart = i;
            continue;
          }
        }

        if (s[i] === "$" && s[i + 1] === "$" && !isMathEscapedAt(s, i)) {
          let j = i + 2;
          let found = -1;
          while (j < n - 1) {
            if (s[j] === "$" && s[j + 1] === "$" && !isMathEscapedAt(s, j)) {
              found = j;
              break;
            }
            j++;
          }
          if (found !== -1 && found > i + 2) {
            flushText(i);
            tokens.push({ kind: "protected", text: s.slice(i, found + 2) });
            i = found + 2;
            textStart = i;
            continue;
          }
        }

        if (s[i] === "$" && s[i + 1] !== "$" && !isMathEscapedAt(s, i) && s[i + 1] && !/\s/.test(s[i + 1])) {
          let j = i + 1;
          let found = -1;
          while (j < n) {
            if (s[j] === "$" && s[j + 1] !== "$" && !isMathEscapedAt(s, j)) {
              const prevCh = s[j - 1];
              const afterCh = s[j + 1];
              if (prevCh && !/\s/.test(prevCh) && (!afterCh || !/[0-9]/.test(afterCh))) {
                found = j;
                break;
              }
            }
            j++;
          }
          if (found !== -1) {
            flushText(i);
            tokens.push({ kind: "protected", text: s.slice(i, found + 1) });
            i = found + 1;
            textStart = i;
            continue;
          }
        }

        i++;
      }

      flushText(n);
      return tokens;
    }

    function wrapPlainChunkBareMath(txt, hasPrevProtected, hasNextProtected) {
      if (!txt || !BARE_LATEX_RE.test(txt)) return txt;
      const n = txt.length;
      const parts = [];
      let segStart = 0;
      let depth = 0;
      let p = 0;

      function pushSegment(endIdx, isProse) {
        if (endIdx > segStart) {
          parts.push({ isProse, text: txt.slice(segStart, endIdx) });
        }
        segStart = endIdx;
      }

      while (p < n) {
        if (txt[p] === "\\") {
          if (/[A-Za-z]/.test(txt[p + 1] || "")) {
            p++;
            while (p < n && /[A-Za-z]/.test(txt[p])) p++;
            continue;
          }
          p = Math.min(n, p + 2);
          continue;
        }
        if (txt[p] === "{") {
          depth++;
          p++;
          continue;
        }
        if (txt[p] === "}") {
          if (depth > 0) depth--;
          p++;
          continue;
        }
        if (depth === 0) {
          const cjkMatch = txt.slice(p).match(/^[\u4e00-\u9fff\u3000-\u303f\uff01-\uffef]+/);
          if (cjkMatch) {
            pushSegment(p, false);
            p += cjkMatch[0].length;
            pushSegment(p, true);
            continue;
          }
          if (/[A-Za-z]/.test(txt[p]) && (p === 0 || !/[A-Za-z\\^_]/.test(txt[p - 1]))) {
            let q = p;
            while (q < n && /[A-Za-z]/.test(txt[q])) q++;
            const word = txt.slice(p, q);
            const lw = word.toLowerCase();
            const isDifferential = word.length === 2 && word[0] === "d";
            const hasMathAttach =
              (q < n && /[\^_(\[]/.test(txt[q])) || (p > 0 && /[\^_(\[]/.test(txt[p - 1]));
            const isProseWord =
              word.length >= 2 &&
              !isDifferential &&
              !MATH_WORD_ALLOWLIST.has(lw) &&
              (MATH_PROSE_WORDS.has(lw) || (word.length >= 3 && !hasMathAttach));
            if (isProseWord) {
              pushSegment(p, false);
              p = q;
              pushSegment(p, true);
              continue;
            }
            p = q;
            continue;
          }
        }
        p++;
      }
      pushSegment(n, false);

      return parts
        .map((part, idx) => {
          if (part.isProse || !BARE_LATEX_RE.test(part.text)) return part.text;
          let s = part.text;
          let lead = "";
          let trail = "";
          const leadRe = idx === 0 && hasPrevProtected
            ? /^(\s*(?:[,;:.!?]+\s*|\s+[+\-=]\s+)|\s+)/
            : /^(\s*(?:[,;:.!?]+\s*)?)/;
          const lm = s.match(leadRe);
          if (lm && lm[1]) {
            lead = lm[1];
            s = s.slice(lead.length);
          }
          const trailRe = idx === parts.length - 1 && hasNextProtected
            ? /(\s+[+\-=]\s+|\s*[,;:.?]+\s*|\s+)$/
            : /(\s*[,;:.?]+\s*|\s+)$/;
          const tm = s.match(trailRe);
          if (tm && tm[1]) {
            trail = tm[1];
            s = s.slice(0, s.length - trail.length);
          }
          if (!s || !BARE_LATEX_RE.test(s)) return part.text;
          return `${lead}$${s}$${trail}`;
        })
        .join("");
    }

    function wrapBareMathText(val) {
      const raw = String(val == null ? "" : val).replace(/\r\n?/g, "\n");
      if (!raw.trim()) return raw;
      const lines = raw.split("\n");
      let inFence = false;
      let fenceChar = "";
      let fenceLen = 0;

      const outLines = lines.map((line) => {
        if (inFence) {
          const closeRe = new RegExp("^ {0,3}" + fenceChar + "{" + fenceLen + ",}[ \\t]*$");
          if (closeRe.test(line)) inFence = false;
          return line;
        }
        const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
        if (fenceMatch && !(fenceMatch[1][0] === "`" && (fenceMatch[2] || "").includes("`"))) {
          inFence = true;
          fenceChar = fenceMatch[1][0];
          fenceLen = fenceMatch[1].length;
          return line;
        }

        const listMatch = line.match(/^(\s*(?:(?:\(\d+\)|\d+[.)、]|[a-zA-Z][.)]|[-*•])\s+)+)/);
        const lead = listMatch ? listMatch[1] : (line.match(/^\s*/) || [""])[0];
        const rest = line.slice(lead.length);
        const trailMatch = rest.match(/(\s*)$/);
        const trail = trailMatch ? trailMatch[1] : "";
        const coreRaw = trail ? rest.slice(0, rest.length - trail.length) : rest;
        if (!coreRaw) return line;

        const repaired = repairInlineMathCollisions(coreRaw);
        const tokens = tokenizeLineCodeAndMath(repaired);
        const rebuilt = tokens
          .map((tok, idx) => {
            if (tok.kind === "protected") return tok.text;
            const prevProt = idx > 0 && tokens[idx - 1].kind === "protected";
            const nextProt = idx + 1 < tokens.length && tokens[idx + 1].kind === "protected";
            return wrapPlainChunkBareMath(tok.text, prevProt, nextProt);
          })
          .join("");
        const finalCore = repairInlineMathCollisions(rebuilt);
        return `${lead}${finalCore}${trail}`;
      });

      return outLines.join("\n");
    }

    function wrapAllBareMath(explicitTargetId) {
      const targetId = resolveActiveMathTargetId(explicitTargetId);
      if (!targetId) return;
      const ta = document.getElementById(targetId);
      if (!ta || ta.disabled) return;
      const { start, end } = getSelectionRangeForTarget(ta);
      if (end > start) {
        wrapMathSelection(targetId, false);
        return;
      }
      const val = ta.value || "";
      if (!val.trim()) return;
      const nextVal = wrapBareMathText(val);
      if (nextVal !== val) {
        applyTextareaEdit(ta, 0, val.length, nextVal, nextVal.length, nextVal.length);
      }
    }


    runtime.actions["toggle-math-pad"] = (target) => {
        const reqTarget = target.getAttribute("data-lh-target") || "";
        const resolved = resolveActiveMathTargetId(reqTarget);
        if (mathPadState.open && mathPadState.tab === "symbols" && (!resolved || mathPadState.targetId === resolved)) {
          closeMathPad();
        } else {
          openMathPad({ targetId: resolved || reqTarget, tab: "symbols" });
        }
        return;
    };

    runtime.actions["open-latex-guide"] = (target) => {
        const reqTarget = target.getAttribute("data-lh-target") || "";
        const resolved = resolveActiveMathTargetId(reqTarget);
        if (mathPadState.open && mathPadState.tab === "guide" && (!resolved || mathPadState.targetId === resolved)) {
          closeMathPad();
        } else {
          openMathPad({ targetId: resolved || reqTarget, tab: "guide" });
        }
        return;
    };

    runtime.actions["close-math-pad"] = () => {
        closeMathPad();
        return;
    };

    runtime.actions["math-pad-tab"] = (target) => {
        const nextTab = target.getAttribute("data-lh-tab") === "guide" ? "guide" : "symbols";
        mathPadState.tab = nextTab;
        renderMathPad();
        return;
    };

    runtime.actions["math-pad-mode"] = (target) => {
        const nextMode = target.getAttribute("data-lh-mode") === "unicode" ? "unicode" : "latex";
        mathPadState.insertMode = nextMode;
        saveMathPadPrefs();
        renderMathPad();
        return;
    };

    runtime.actions["math-pad-cat"] = (target) => {
        const nextCat = target.getAttribute("data-lh-cat") || "core";
        if (MATH_SYMBOL_CATEGORIES.some((c) => c.id === nextCat)) {
          mathPadState.category = nextCat;
          saveMathPadPrefs();
          renderMathPad();
        }
        return;
    };

    runtime.actions["insert-math-sym"] = (target) => {
        const catId = target.getAttribute("data-lh-cat") || "";
        const idx = Number(target.getAttribute("data-lh-sym-idx"));
        const cat = MATH_SYMBOL_CATEGORIES.find((c) => c.id === catId);
        const item = cat && Number.isInteger(idx) && cat.items[idx];
        if (item) {
          insertMathItemIntoTarget(item, mathPadState.targetId, false);
        }
        return;
    };

    runtime.actions["insert-math-example"] = (target) => {
        const sIdx = Number(target.getAttribute("data-lh-sec-idx"));
        const rIdx = Number(target.getAttribute("data-lh-row-idx"));
        const sec = Number.isInteger(sIdx) && LATEX_GUIDE_SECTIONS[sIdx];
        const row = sec && Number.isInteger(rIdx) && sec.rows[rIdx];
        if (row) {
          insertMathItemIntoTarget(row, mathPadState.targetId, true);
        }
        return;
    };

    runtime.actions["math-wrap-inline"] = (target) => {
        wrapMathSelection(target.getAttribute("data-lh-target") || "", false);
        return;
    };

    runtime.actions["math-wrap-display"] = (target) => {
        wrapMathSelection(target.getAttribute("data-lh-target") || "", true);
        return;
    };

    runtime.actions["math-wrap-all-inline"] = (target) => {
        wrapAllBareMath(target.getAttribute("data-lh-target") || "");
        return;
    };

    function handleMathKey(e, mod) {
        // Global Alt+M (Math Symbol & LaTeX Pad)
        if (e.altKey && !mod && !e.shiftKey && !e.isComposing && (e.key === "m" || e.key === "M")) {
          e.preventDefault();
          if (mathPadState.open) {
            closeMathPad();
          } else {
            openMathPad({ tab: "symbols" });
          }
          return true;
        }

        // Direct `$` and `Backspace` auto-pairing in AI math textareas
        if (
          e.target &&
          e.target.id &&
          AI_MATH_INPUT_IDS.has(e.target.id) &&
          !e.target.disabled &&
          !mod &&
          !e.altKey &&
          !e.isComposing
        ) {
          const ta = e.target;
          const val = ta.value || "";
          const start = typeof ta.selectionStart === "number" ? ta.selectionStart : val.length;
          const end = typeof ta.selectionEnd === "number" ? ta.selectionEnd : start;

          if (e.key === "$") {
            const mathState = scanMathStateAt(val, start);
            if (!isMathEscapedAt(val, start) && !mathState.insideBackticks) {
              if (end > start) {
                e.preventDefault();
                const sel = val.slice(start, end);
                applyTextareaEdit(ta, start, end, "$" + sel + "$", 1, 1 + sel.length);
                return true;
              }
              if (
                start > 0 &&
                val[start - 1] === "$" &&
                val[start] === "$" &&
                val[start - 2] !== "$" &&
                val[start + 1] !== "$" &&
                !isMathEscapedAt(val, start - 1)
              ) {
                e.preventDefault();
                applyTextareaEdit(ta, start, end, "$$", 1, 1);
                return true;
              }
              if (val[start] === "$" && !isMathEscapedAt(val, start) && mathState.insideMath) {
                e.preventDefault();
                const nextPos = start + 1;
                if (typeof ta.setSelectionRange === "function") {
                  ta.setSelectionRange(nextPos, nextPos);
                } else {
                  ta.selectionStart = nextPos;
                  ta.selectionEnd = nextPos;
                }
                runtime.lastMathInputMeta = { id: ta.id, start: nextPos, end: nextPos };
                return true;
              }
              if (
                !mathState.insideMath &&
                (!val[start] || /[\s,.;:!?)\]}>，。；：！？）》】]/.test(val[start]))
              ) {
                e.preventDefault();
                applyTextareaEdit(ta, start, end, "$$", 1, 1);
                return true;
              }
            }
          } else if (
            e.key === "Backspace" &&
            start === end &&
            start > 0 &&
            val[start - 1] === "$" &&
            val[start] === "$" &&
            val[start - 2] !== "$" &&
            val[start + 1] !== "$" &&
            !isMathEscapedAt(val, start - 1)
          ) {
            e.preventDefault();
            applyTextareaEdit(ta, start - 1, start + 1, "", 0, 0);
            return true;
          }
        }

    }

    Object.assign(runtime, {
      AI_MATH_INPUT_IDS, updateMathPreviewForInput, mathPadState, closeMathPad, handleMathKey,
      renderMathPad, openMathPad, isCursorInsideMath, expandMathSnippet, hasMathDelimiters,
      hasBareLatexCommand, wrapBareMathText, renderMathToolbarHtml, renderMathPreviewSlotHtml,
      resolveActiveMathTargetId, refreshAllMathPreviews
    });
  };
})();

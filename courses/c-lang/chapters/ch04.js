/* Course: c-lang | ch04.js — registered via CourseHub.data("c-lang").ch4 */
CourseHub.data("c-lang").ch4 = {
  id: "ch4",
  number: "Chapter 4",
  titleEn: "Selection (if / switch)",
  titleZh: "第四章：选择结构（if 与 switch）",
  subtitleEn: "Flow of control, relational expressions (<, >, <=, >=, ==, !=), one-way if & compound statements { }, two-way if-else, logical operators (&&, ||, !) & short-circuit evaluation, nested ifs & else-if chains, switch-case-break-default & fall-through, and defensive programming.",
  subtitleZh: "控制流与四大结构、关系表达式（求值为 1 或 0）、单分支 if 与复合语句块 { }、双分支 if-else、逻辑运算符（&&、||、!）与短路求值、嵌套 if 与 else-if 多路分支、switch 语句与穿透效应、防御性编程与常见错误。",
  examWeight: "极高频核心（逻辑短路求值、= 与 == 陷阱、悬空 else、switch 无 break 穿透追踪与编程大题，约 15–25 分）",
  keyTakeaways: [
    {
      en: "In C, any non-zero value is interpreted as TRUE, and 0 is FALSE. Relational (`<`, `>`, `<=`, `>=`, `==`, `!=`) and logical (`&&`, `||`, `!`) expressions always evaluate to integer `1` (true) or `0` (false).",
      zh: "在 C 语言中，任何**非零值（Non-zero）**在条件中均被解释为“真（True）”，**0** 被解释为“假（False）”。关系表达式与逻辑表达式的计算结果永远只能是整数 `1`（真）或 `0`（假）。"
    },
    {
      en: "Precedence hierarchy (Table 4.6): Unary `!`, `-`, `++`, `--` > Arithmetic `*`, `/`, `%` > `+`, `-` > Relational `<`, `<=`, `>`, `>=` > Equality `==`, `!=` > Logical AND `&&` > Logical OR `||` > Assignment `=`. Notice `&&` binds tighter than `||`!",
      zh: "运算符优先级金字塔（表 4.6）：单目 `!` > 算术 `* / %` > `+ -` > 大小关系 `< <= > >=` > 相等关系 `== !=` > **逻辑与 `&&`** > **逻辑或 `||`** > 赋值 `=`。务必牢记 **`&&` 的优先级高于 `||`**！"
    },
    {
      en: "Dangling-else rule: In nested `if` statements without braces `{ }`, an `else` always pairs with the closest previous unpaired `if`. In an `if-else` chain, conditions are tested top-to-bottom and only the first matching branch executes.",
      zh: "**悬空 else（Dangling-else）配对原则**：在省略花括号 `{ }` 的嵌套 `if` 中，`else` 永远与**离它最近、且尚未配对的 `if`** 结合！在 `else-if` 多路分支链中，条件按从上到下顺序检测，一旦某个分支为真则执行并跳出整条链。"
    },
    {
      en: "The `switch` expression MUST evaluate to an integer (`int` or `char`—NEVER `float`/`double`). `case` labels are entry points only: if `break;` is omitted, execution falls through into all subsequent cases (including `default`) until a `break` or `}` is hit!",
      zh: "`switch(expr)` 括号内的表达式**必须是整型（含 `int`、`char` 等，绝不能是 `float` 或 `double`）**！`case` 只负责定位入口：如果漏写 `break;`，程序将发生**穿透（Fall-through）**，无条件继续执行后续所有 `case` 和 `default` 中的语句，直到遇到 `break` 或 `switch` 结束！"
    }
  ],
  sections: [
    {
      id: "4.1",
      titleEn: "4.1 Flow of Control, Relational Expressions & One-Way if Statement",
      titleZh: "4.1 控制流、关系表达式（求值为 1 或 0）与单分支 if 语句",
      intuition: {
        en: String.raw`<p>Up until now, every program executed strictly from top to bottom (sequential flow). <strong>Selection</strong> lets a program make decisions at runtime. How does C represent "True" and "False" inside an <code>if (condition)</code> test? C simply evaluates <code>condition</code> as a number: <strong>any non-zero number means True</strong>, and <strong>zero (<code>0</code>) means False</strong>! And when a relational operator like <code>3 &lt; 4</code> is evaluated, it produces the exact integer <code>1</code> for True or <code>0</code> for False.</p>`,
        zh: String.raw`<p>前几章的程序都是从头到尾一条道走到黑（顺序控制流 Sequential flow）。从本章开始，程序拥有了“大脑”——<strong>选择结构（Selection）</strong>。C 语言底层是如何判断真假的？规则极其纯粹：<strong>任何非零数值（如 <code>1</code>、<code>-5</code>、<code>0.5</code>）都代表“真（True）”，只有数值 <code>0</code> 代表“假（False）”</strong>！而关系表达式（如 <code>3 &lt; 4</code>）计算出的结果只可能是整数 <strong><code>1</code>（真）</strong>或 <strong><code>0</code>（假）</strong>。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 4.1 — Six Relational Operators & Character Comparisons",
          labelZh: "核心概念 4.1 —— 六个关系运算符、真值 1/0 与字符 ASCII 比较",
          contentEn: String.raw`<p>A <strong>relational expression</strong> (also called a <em>simple condition</em>) compares two operands and evaluates to an integer value of <strong><code>1</code> (true)</strong> or <strong><code>0</code> (false)</strong>:</p>
          <ul>
            <li><code>&lt;</code> (less than), <code>&gt;</code> (greater than), <code>&lt;=</code> (less than or equal to), <code>&gt;=</code> (greater than or equal to) — all four share the same precedence.</li>
            <li><code>==</code> (equal to), <code>!=</code> (not equal to) — share a slightly lower precedence just below <code>&lt;, &gt;, &lt;=, &gt;=</code>.</li>
          </ul>
          <pre class="code-snippet">printf("The value of 3 &lt; 4 is %d\n", 3 &lt; 4);         /* Prints: 1 */
printf("The value of 2.0 &gt; 3.3 is %d\n", 2.0 &gt; 3.3); /* Prints: 0 */</pre>
          <p><strong>Comparing Character Data (PPT Slides 108–124):</strong> Because characters are stored using integer ASCII codes (where <code>'A' &lt; 'B' &lt; 'C' &lt; ... &lt; 'Z' &lt; ... &lt; 'a' &lt; 'b' &lt; ... &lt; 'z'</code>), relational operators compare characters alphabetically by their ASCII values:</p>
          <ul>
            <li><code>'A' &gt; 'C'</code> $\implies 0$ (False, since $65 &gt; 67$ is false)</li>
            <li><code>'D' &lt;= 'Z'</code> $\implies 1$ (True)</li>
            <li><code>'E' == 'F'</code> $\implies 0$ (False)</li>
            <li><code>'G' &gt;= 'M'</code> $\implies 0$ (False)</li>
            <li><code>'B' != 'C'</code> $\implies 1$ (True)</li>
          </ul>`,
          contentZh: String.raw`<p><strong>关系表达式（Relational expressions，又称简单条件 Simple conditions）</strong>用于比较两个操作数的大小或相等关系，其计算结果只能是整数 <strong><code>1</code>（代表真 True）</strong>或 <strong><code>0</code>（代表假 False）</strong>：</p>
          <ul>
            <li>大小比较运算符（同级）：<code>&lt;</code>（小于）、<code>&gt;</code>（大于）、<code>&lt;=</code>（小于等于）、<code>&gt;=</code>（大于等于）。</li>
            <li>相等性运算符（同级，优先级略低于上面四个大小比较符）：<code>==</code>（等于，<strong>注意是两个等号！</strong>）、<code>!=</code>（不等于）。</li>
          </ul>
          <pre class="code-snippet">printf("The value of 3 &lt; 4 is %d\n", 3 &lt; 4);         /* 输出: 1 */
printf("The value of 2.0 &gt; 3.3 is %d\n", 2.0 &gt; 3.3); /* 输出: 0 */</pre>
          <p><strong>字符数据的关系比较（PPT 第 108–124 行）：</strong>由于字符在内存中按 ASCII 码存储（<code>'0'..'9'</code> 为 $48..57$，<code>'A'..'Z'</code> 为 $65..90$，<code>'a'..'z'</code> 为 $97..122$，按字母表顺序严格递增），可直接用关系运算符比较字符以实现姓名排序或菜单选择：</p>
          <ul>
            <li><code>'A' &gt; 'C'</code> $\implies 0$（False，因为 $65 &gt; 67$ 为假）</li>
            <li><code>'D' &lt;= 'Z'</code> $\implies 1$（True）</li>
            <li><code>'E' == 'F'</code> $\implies 0$（False）</li>
            <li><code>'G' &gt;= 'M'</code> $\implies 0$（False）</li>
            <li><code>'B' != 'C'</code> $\implies 1$（True）</li>
          </ul>`
        },
        {
          type: "definition",
          labelEn: "Concept 4.2 — One-Way if Statement & Compound Statements { } (Program 4.1)",
          labelZh: "核心概念 4.2 —— 单分支 if 语句与复合语句块 { }（Program 4.1）",
          contentEn: String.raw`<ul>
            <li><strong>One-Way <code>if</code> Syntax:</strong>
              <pre class="code-snippet">if (expression)       /* NO semicolon here! */
    statement;</pre>
              If <code>expression</code> evaluates to a non-zero value (true), <code>statement</code> is executed; if it evaluates to <code>0</code> (false), <code>statement</code> is skipped.
            </li>
            <li><strong>Compound Statements (<code>{ ... }</code>):</strong> Although syntactically only a single statement is permitted as the body of an <code>if</code>, that single statement can be a <strong>compound statement</strong>—any number of individual statements enclosed within braces <code>{</code> and <code>}</code>.</li>
          </ul>
          <pre class="code-snippet">/* Program 4.1: One-way if statement checking mileage limit */
#define LIMIT 3000.0
#include &lt;stdio.h&gt;

int main(void)
{
    int idNum;
    float miles;

    printf("Please type in car number and mileage: ");
    scanf("%d %f", &amp;idNum, &amp;miles);

    if (miles &gt; LIMIT)
        printf("Car %d is over the limit.\n", idNum);

    printf("End of program output.\n");
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>单分支 <code>if</code> 语句语法：</strong>
              <pre class="code-snippet">if (expression)       /* 切记：圆括号后面绝不能加分号！ */
    statement;</pre>
              先计算括号内 <code>expression</code> 的数值：若为<strong>非零（真）</strong>，则执行紧随其后的一条语句 <code>statement</code>；若为 <strong><code>0</code>（假）</strong>，则跳过该语句。
            </li>
            <li><strong>复合语句（Compound Statements <code>{ ... }</code>）：</strong>当条件成立时需要执行<strong>多条语句</strong>，必须用花括号 <code>{</code> 和 <code>}</code> 将它们括起来组成一个复合语句块！如果漏写花括号，<code>if</code> 只会管辖紧跟在它后面的第一条语句，从第二条语句开始无论条件真假都会无条件执行！</li>
          </ul>
          <pre class="code-snippet">/* Program 4.1: 单分支 if 语句检测汽车里程是否超限 */
#define LIMIT 3000.0
#include &lt;stdio.h&gt;

int main(void)
{
    int idNum;
    float miles;

    printf("Please type in car number and mileage: ");
    scanf("%d %f", &amp;idNum, &amp;miles);

    if (miles &gt; LIMIT)
        printf("Car %d is over the limit.\n", idNum);

    printf("End of program output.\n");
    return 0;
}</pre>`,
          noteEn: String.raw`<strong>Trailing Semicolon Bug:</strong> If you accidentally put a semicolon right after <code>if (miles &gt; LIMIT);</code>, the semicolon acts as an <em>empty (null) statement</em> terminating the <code>if</code> immediately, causing the <code>printf</code> on the next line to execute unconditionally every time!`,
          noteZh: String.raw`<strong>⚠️ 致命空语句陷阱：</strong>如果手滑在 <code>if (miles &gt; LIMIT);</code> 括号后面多写了一个分号 <code>;</code>，这个分号会被编译器当成一条“空语句”作为 <code>if</code> 的分支体，导致下一行的 <code>printf</code> 彻底脱离 <code>if</code> 控制而变成无条件每次都执行！`
        }
      ]
    },
    {
      id: "4.2",
      titleEn: "4.2 The Two-Way if-else Statement (Programs 4.2–4.3)",
      titleZh: "4.2 双分支 if-else 语句（Program 4.2 税率计算与 Program 4.3 温度互转）",
      intuition: {
        en: String.raw`<p>When you face a fork in the road with two mutually exclusive actions—do Action A if the test is true, otherwise do Action B—use the two-way <strong><code>if-else</code> statement</strong>. Exactly one of the two branches is guaranteed to execute on every run, never both and never neither.</p>`,
        zh: String.raw`<p>当面临“二选一”的岔路口——条件为真时走 A 分支，条件为假时走 B 分支——就使用双分支 <strong><code>if-else</code> 语句</strong>。每次执行时，两个分支中<strong>必有一个且仅有一个</strong>被执行。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 4.3 — The if-else Statement & Programs 4.2 (Income Tax) and 4.3 (Bidirectional Temp Conversion)",
          labelZh: "核心概念 4.3 —— if-else 语法与经典案例 Program 4.2（阶梯州税）及 Program 4.3（双向温度转换）",
          contentEn: String.raw`<p><strong>Syntax of <code>if-else</code>:</strong></p>
          <pre class="code-snippet">if (expression)       /* NO semicolon here */
    statement1;       /* executed if expression != 0 (true) */
else                  /* NO semicolon here */
    statement2;       /* executed if expression == 0 (false) */</pre>
          <p>Either <code>statement1</code> or <code>statement2</code> (or both) can be compound statements enclosed in <code>{ ... }</code>.</p>
          <pre class="code-snippet">/* Program 4.2: New Jersey State Income Tax (2% up to $20,000; 2.5% above $20,000 + $400) */
#include &lt;stdio.h&gt;
#define LOWRATE  0.02f
#define HIGHRATE 0.025f
#define CUTOFF   20000.0f
#define FIXEDAMT 400.0f

int main(void)
{
    float taxable, taxes;
    printf("Please type in the taxable income: ");
    scanf("%f", &amp;taxable);

    if (taxable &lt;= CUTOFF)
        taxes = LOWRATE * taxable;
    else
        taxes = HIGHRATE * (taxable - CUTOFF) + FIXEDAMT;

    printf("Taxes are $%7.2f\n", taxes);
    return 0;
}
/* Sample Runs: Input 10000 -> Taxes are $ 200.00 | Input 30000 -> Taxes are $ 650.00 */</pre>
          <pre class="code-snippet">/* Program 4.3: Bidirectional Temperature Conversion using Compound Statements in if-else */
#include &lt;stdio.h&gt;

int main(void)
{
    char tempType;
    float temp, fahren, celsius;

    printf("Enter the temperature to be converted: ");
    scanf("%f", &amp;temp);
    printf("Enter an f if the temperature is in Fahrenheit\n");
    printf(" or a c if the temperature is in Celsius: ");
    scanf("\n%c", &amp;tempType);   /* '\n' skips whitespace/newline before %c! */

    if (tempType == 'f') {
        celsius = (5.0f / 9.0f) * (temp - 32.0f);
        printf("\nThe equivalent Celsius temperature is %6.2f\n", celsius);
    } else {
        fahren = (9.0f / 5.0f) * temp + 32.0f;
        printf("\nThe equivalent Fahrenheit temperature is %6.2f\n", fahren);
    }
    return 0;
}</pre>`,
          contentZh: String.raw`<p><strong><code>if-else</code> 标准四行格式：</strong></p>
          <pre class="code-snippet">if (expression)       /* 此处无分号！ */
    statement1;       /* 当 expression 非零（真）时执行 */
else                  /* 此处无分号！ */
    statement2;       /* 当 expression 为 0（假）时执行 */</pre>
          <p><strong>案例 1（Program 4.2 新泽西州阶梯所得税）：</strong>应税收入不超过 $\$20,000$ 按 $2\%$ 征税；超过 $\$20,000$ 的部分按 $2.5\%$ 征税并加上固定税额 $\$400$：</p>
          <pre class="code-snippet">/* Program 4.2: 阶梯个人所得税计算 */
#include &lt;stdio.h&gt;
#define LOWRATE  0.02f
#define HIGHRATE 0.025f
#define CUTOFF   20000.0f
#define FIXEDAMT 400.0f

int main(void)
{
    float taxable, taxes;
    printf("Please type in the taxable income: ");
    scanf("%f", &amp;taxable);

    if (taxable &lt;= CUTOFF)
        taxes = LOWRATE * taxable;
    else
        taxes = HIGHRATE * (taxable - CUTOFF) + FIXEDAMT;

    printf("Taxes are $%7.2f\n", taxes);
    return 0;
}
/* 测试运行: 输入 10000 -> $ 200.00 | 输入 30000 -> $ 650.00 */</pre>
          <p><strong>案例 2（Program 4.3 含复合语句块的华氏/摄氏双向温度转换）：</strong>注意第 14 行 <code>scanf("\n%c", &amp;tempType);</code> 中 <code>%c</code> 前面的 <code>\n</code>（与空格作用相同）用于跳过前面输入数字按回车留下的幽灵换行符！</p>`
        }
      ]
    },
    {
      id: "4.3",
      titleEn: "4.3 Compound Conditions: Logical Operators (&&, ||, !), Short-Circuit & Precedence",
      titleZh: "4.3 复合条件：逻辑运算符（&&、||、!）、短路求值与运算符优先级总表",
      intuition: {
        en: String.raw`<p>What if you want to test whether a number $x$ lies inside the open interval $(0, 5)$? In math, we write $0 < x < 5$. <strong>In C, writing <code>0 &lt; x &lt; 5</code> is a notorious logical bug!</strong> Why? Because <code>&lt;</code> associates left-to-right: for $x = 10$, <code>0 &lt; 10</code> evaluates to <code>1</code>, and then <code>1 &lt; 5</code> evaluates to <code>1</code> (True)! Even for $x = -3$, <code>0 &lt; -3</code> is <code>0</code>, and <code>0 &lt; 5</code> is <code>1</code> (True)—so <code>0 &lt; x &lt; 5</code> is ALWAYS true for every integer $x$! In C, you MUST join two relational expressions with the logical AND operator: <strong><code>x &gt; 0 &amp;&amp; x &lt; 5</code></strong>.</p>`,
        zh: String.raw`<p><strong>⚠️ 第四章头号数学直觉陷阱：判断 $x \in (0, 5)$ 绝不能写成 <code>0 &lt; x &lt; 5</code>！</strong></p>
        <p>为什么？因为 C 语言的关系运算符 <code>&lt;</code> 是双目运算符且<strong>从左向右结合</strong>：哪怕当 $x = 10$（明明不在区间内）时，C 先算左边的 <code>0 &lt; 10</code> 得到结果 <code>1</code>（真），紧接着拿这个结果 <code>1</code> 去跟右边的 <code>5</code> 比较：<code>1 &lt; 5</code> 依然等于 <code>1</code>（真）！甚至当 $x = -5$ 时，<code>0 &lt; -5</code> 得 <code>0</code>，而 <code>0 &lt; 5</code> 还是 <code>1</code>（真）！也就是说，<code>0 &lt; x &lt; 5</code> 对全宇宙任何实数 $x$ 都恒为真（恒等于 1）！</p>
        <p><strong>正确写法：</strong>必须拆成两个简单关系表达式，并用<strong>逻辑与运算符 <code>&amp;&amp;</code></strong> 连接：<strong><code>x &gt; 0 &amp;&amp; x &lt; 5</code></strong>！</p>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Concept 4.4 — Logical Operators (&&, ||, !), Short-Circuit Evaluation & Operator Precedence Table 4.6",
          labelZh: "核心概念 4.4 —— 逻辑运算符（&&、||、!）、短路求值与优先级总表（Table 4.6）",
          contentEn: String.raw`<ul>
            <li><strong>Logical AND (<code>&amp;&amp;</code>):</strong> <code>expr1 &amp;&amp; expr2</code> is true (<code>1</code>) if and only if <em>both</em> expressions are non-zero (true); otherwise <code>0</code>.</li>
            <li><strong>Logical OR (<code>||</code>):</strong> <code>expr1 || expr2</code> is true (<code>1</code>) if <em>either one or both</em> expressions are non-zero (true); it is <code>0</code> only when both are <code>0</code>.</li>
            <li><strong>Logical NOT (<code>!</code>, unary operator):</strong> Changes an expression to its opposite state: if <code>expr</code> is non-zero (true), <code>!expr</code> is <code>0</code> (false); if <code>expr</code> is <code>0</code>, <code>!expr</code> is <code>1</code>.</li>
            <li><strong>Short-Circuit Evaluation:</strong> C evaluates <code>&amp;&amp;</code> and <code>||</code> strictly from left to right and <strong>stops as soon as the final truth value is known</strong>:
              <ul>
                <li>In <code>expr1 &amp;&amp; expr2</code>: if <code>expr1</code> is false (<code>0</code>), the whole AND condition is guaranteed false, so <strong><code>expr2</code> is NOT evaluated at all</strong>! (This safely guards against division by zero in <code>if (x != 0 &amp;&amp; 10 / x &gt; 2)</code>.)</li>
                <li>In <code>expr1 || expr2</code>: if <code>expr1</code> is true (non-zero), the whole OR condition is guaranteed true, so <strong><code>expr2</code> is NOT evaluated at all</strong>!</li>
              </ul>
            </li>
          </ul>
          <p><strong>Table 4.6 — Precedence &amp; Associativity of Operators in C (Highest to Lowest):</strong></p>
          <ol>
            <li>Unary operators: <code>!</code>, unary <code>-</code>, <code>++</code>, <code>--</code>, <code>(type)</code>, <code>sizeof</code> (Right-to-Left)</li>
            <li>Multiplicative arithmetic: <code>*</code>, <code>/</code>, <code>%</code> (Left-to-Right)</li>
            <li>Additive arithmetic: <code>+</code>, <code>-</code> (Left-to-Right)</li>
            <li>Relational inequality: <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code> (Left-to-Right)</li>
            <li>Relational equality: <code>==</code>, <code>!=</code> (Left-to-Right)</li>
            <li>Logical AND: <code>&amp;&amp;</code> (Left-to-Right)</li>
            <li>Logical OR: <code>||</code> (Left-to-Right)</li>
            <li>Assignment operators: <code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code> (Right-to-Left)</li>
          </ol>
          <pre class="code-snippet">/* PPT Slide 171 &amp; 208 Step-by-Step Compound Condition Evaluations: */
/* Example 1: Given a = 12.0, b = 2.0, i = 15, j = 30, complete = 0.0:
 *   (1) a &gt; b                        -&gt; 12.0 &gt; 2.0                -&gt; 1 (True)
 *   (2) i == j || a &lt; b || complete  -&gt; 0 || 0 || 0.0             -&gt; 0 (False)
 *   (3) a / b &gt; 5 &amp;&amp; i &lt;= 20         -&gt; (6.0 &gt; 5) &amp;&amp; (15 &lt;= 20)   -&gt; 1 &amp;&amp; 1 -&gt; 1 (True)
 *
 * Example 2 (PPT Slide 208):
 *   (6 * 3 == 36 / 2) || (13 &lt; 3 * 3 + 4) &amp;&amp; !(6 - 2 &lt; 5)
 *   = (18 == 18)      || (13 &lt; 9 + 4)     &amp;&amp; !(4 &lt; 5)
 *   = 1               || (13 &lt; 13)        &amp;&amp; !1
 *   = 1               || 0                &amp;&amp; 0    (Note: &amp;&amp; before ||)
 *   = 1               || 0
 *   = 1 (True)
 */</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>逻辑与（AND <code>&amp;&amp;</code>）：</strong>当且仅当左右两个表达式都为真（非零）时，结果才为 <code>1</code>（真），否则为 <code>0</code>（假）。（注意别写成一个 <code>&amp;</code>，单个 <code>&amp;</code> 是按位与或取地址！）</li>
            <li><strong>逻辑或（OR <code>||</code>）：</strong>只要左右两个表达式中至少有一个为真（非零），结果就为 <code>1</code>（真）；仅当两个都为 0 时才为 <code>0</code>。（注意别写成一个 <code>|</code>！）</li>
            <li><strong>逻辑非（NOT <code>!</code>，单目运算符）：</strong>将真假状态反转——若操作数非零（真），则 <code>!expr</code> 为 <code>0</code>；若操作数为 <code>0</code>（假），则 <code>!expr</code> 为 <code>1</code>。</li>
            <li><strong>⚡ 短路求值（Short-Circuit Evaluation，高频考点）：</strong>
              <ul>
                <li>对于 <code>expr1 &amp;&amp; expr2</code>：如果左边的 <code>expr1</code> 已经为假（<code>0</code>），整个式子必为 <code>0</code>，此时<strong>右边的 <code>expr2</code> 根本不会被执行</strong>！（常用于防御除零：<code>if (x != 0 &amp;&amp; 10 / x &gt; 2)</code>）。</li>
                <li>对于 <code>expr1 || expr2</code>：如果左边的 <code>expr1</code> 已经为真（非零），整个式子必为 <code>1</code>，此时<strong>右边的 <code>expr2</code> 根本不会被执行</strong>！（若右边含有 <code>++b</code>，由于被短路，<code>b</code> 的值不会自增！）。</li>
              </ul>
            </li>
          </ul>
          <p><strong>表 4.6 —— C 语言运算符优先级总表（从高到低必背）：</strong></p>
          <ol>
            <li><strong>单目运算符最高：</strong>逻辑非 <code>!</code>、单目负号 <code>-</code>、<code>++</code>、<code>--</code>（注意：<code>!</code> 的优先级极高！写 <code>!age &gt; 40</code> 会先算 <code>!age</code> 再跟 <code>40</code> 比，必须加括号写成 <code>!(age &gt; 40)</code>！）</li>
            <li><strong>乘除模算术运算：</strong><code>*</code>、<code>/</code>、<code>%</code></li>
            <li><strong>加减算术运算：</strong><code>+</code>、<code>-</code></li>
            <li><strong>大小关系运算：</strong><code>&lt;</code>、<code>&lt;=</code>、<code>&gt;</code>、<code>&gt;=</code></li>
            <li><strong>相等关系运算：</strong><code>==</code>、<code>!=</code></li>
            <li><strong>逻辑与：</strong><code>&amp;&amp;</code>（注意：关系运算优先级高于逻辑运算，因此 <code>age &gt; 40 &amp;&amp; term &lt; 10</code> 无需给两边关系式加括号）</li>
            <li><strong>逻辑或：</strong><code>||</code>（<strong>切记：<code>&amp;&amp;</code> 的优先级高于 <code>||</code>！</strong>）</li>
            <li><strong>赋值运算最低：</strong><code>=</code>、<code>+=</code>、<code>-=</code>、<code>*=</code>、<code>/=</code>、<code>%=</code></li>
          </ol>
          <pre class="code-snippet">/* PPT 第 208 行复合逻辑表达式分步求值经典题： */
/*   (6 * 3 == 36 / 2) || (13 &lt; 3 * 3 + 4) &amp;&amp; !(6 - 2 &lt; 5)
 * = (18 == 18)        || (13 &lt; 9 + 4)     &amp;&amp; !(4 &lt; 5)
 * = 1                 || (13 &lt; 13)        &amp;&amp; !1
 * = 1                 || 0                &amp;&amp; 0   (先算 &amp;&amp; 得 0)
 * = 1                 || 0
 * = 1 (True)
 */</pre>`
        }
      ]
    },
    {
      id: "4.4",
      titleEn: "4.4 Nested ifs and if-else Chains (Multi-Way Selection)",
      titleZh: "4.4 嵌套 if 语句、悬空 else 规则与 if-else 多路分支链",
      intuition: {
        en: String.raw`<p>When choosing among 3, 4, or 6 mutually exclusive tiers (such as letter grades A/B/C/D/F, marital status codes M/S/D/W, or tiered sales commissions), chaining <strong><code>else if</code></strong> statements creates a clean cascade: conditions are checked from top to bottom, the <strong>first</strong> true branch runs, and the rest of the chain is skipped!</p>`,
        zh: String.raw`<p>当面临多选一的场景（例如婚姻状况代号 M/S/D/W、五级成绩 A/B/C/D/F、阶梯销售提成）时，使用 <strong><code>if - else if - else</code> 多路分支链（if-else chain）</strong>最清晰：计算机从上往下逐个检查条件，一旦遇到<strong>第一个</strong>满足的条件就执行对应语句并直接跳出整条链；如果前面所有条件都不满足，最后那个兜底的 <code>else</code> 分支就会负责捕获异常或默认情况！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 4.5 — Dangling-Else Pairing Rule & Programs 4.4 (Marital Status) and 4.5 (Sales Commission)",
          labelZh: "核心概念 4.5 —— 悬空 else 就近配对原则与 Program 4.4（婚姻状态）及 Program 4.5（阶梯销售提成）",
          contentEn: String.raw`<ul>
            <li><strong>Nested <code>if</code> &amp; The Dangling-Else Rule (PPT Slide 471):</strong> Regardless of how you indent your code, the C compiler <strong>always associates an <code>else</code> with the closest previous unpaired <code>if</code></strong>, unless braces <code>{ }</code> are used to alter this default pairing!</li>
            <li><strong>The <code>if-else</code> Chain:</strong> Evaluates each condition in order. As soon as any condition is true, its statement runs and the remainder of the chain is terminated. The final <code>else</code> acts as a default/catch-all for invalid input.</li>
          </ul>
          <pre class="code-snippet">/* Program 4.4: Marital Status Code using an if-else chain */
#include &lt;stdio.h&gt;

int main(void)
{
    char marcode;
    printf("Enter a marital code (M, S, D, W): ");
    scanf(" %c", &amp;marcode);

    if (marcode == 'M')
        printf("\nIndividual is married.\n");
    else if (marcode == 'S')
        printf("\nIndividual is single.\n");
    else if (marcode == 'D')
        printf("\nIndividual is divorced.\n");
    else if (marcode == 'W')
        printf("\nIndividual is widowed.\n");
    else
        printf("\nAn invalid code was entered.\n");

    return 0;
}</pre>
          <pre class="code-snippet">/* Program 4.5 (PPT): Monthly Sales Commission using an if-else chain */
#include &lt;stdio.h&gt;

int main(void)
{
    float monthlySales, income;
    printf("Enter the value of monthly sales: ");
    scanf("%f", &amp;monthlySales);

    if (monthlySales &gt;= 50000.00f)
        income = 375.00f + 0.16f * monthlySales;
    else if (monthlySales &gt;= 40000.00f)
        income = 350.00f + 0.14f * monthlySales;
    else if (monthlySales &gt;= 30000.00f)
        income = 325.00f + 0.12f * monthlySales;
    else if (monthlySales &gt;= 20000.00f)
        income = 300.00f + 0.09f * monthlySales;
    else if (monthlySales &gt;= 10000.00f)
        income = 250.00f + 0.05f * monthlySales;
    else
        income = 200.00f + 0.03f * monthlySales;

    printf("The income is $%7.2f\n", income);
    return 0;
}
/* Sample Run: Input 36243.89 -> 325.00 + 0.12 * 36243.89 = $4674.27 */</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>嵌套 <code>if</code> 与“悬空 else（Dangling-Else）”就近配对铁律（PPT 第 471 行）：</strong>无论你在代码里怎么缩进排版，C 编译器永远忽略缩进，默认将 <code>else</code> 与<strong>它前面最近的一个尚未配对的 <code>if</code></strong> 进行配对！如果想让 <code>else</code> 与外层 <code>if</code> 配对，必须用花括号 <code>{ }</code> 把内层 <code>if</code> 包起来！</li>
            <li><strong><code>if-else</code> 链的顺序敏感性：</strong>在 Program 4.5 的阶梯提成中，因为条件是从高到低（<code>&gt;= 50000</code> $\to$ <code>&gt;= 40000</code> $\to$ <code>&gt;= 30000</code>...）依次判断的，进入 <code>else if (monthlySales &gt;= 30000.00)</code> 时隐含了 <code>monthlySales &lt; 40000.00</code> 已成立！如果把顺序颠倒（先写 <code>if (monthlySales &gt;= 10000)</code>），那么销售额 $50,000$ 也会在第一关就被截胡！</li>
          </ul>
          <pre class="code-snippet">/* Program 4.5 (PPT 第 590 行): 月度销售额阶梯提成计算 */
#include &lt;stdio.h&gt;

int main(void)
{
    float monthlySales, income;
    printf("Enter the value of monthly sales: ");
    scanf("%f", &amp;monthlySales);

    if (monthlySales &gt;= 50000.00f)
        income = 375.00f + 0.16f * monthlySales;
    else if (monthlySales &gt;= 40000.00f)
        income = 350.00f + 0.14f * monthlySales;
    else if (monthlySales &gt;= 30000.00f)
        income = 325.00f + 0.12f * monthlySales;
    else if (monthlySales &gt;= 20000.00f)
        income = 300.00f + 0.09f * monthlySales;
    else if (monthlySales &gt;= 10000.00f)
        income = 250.00f + 0.05f * monthlySales;
    else
        income = 200.00f + 0.03f * monthlySales;

    printf("The income is $%7.2f\n", income);
    return 0;
}
/* 测试运行: 输入 36243.89 -> 落入 >= 30000 档，325 + 0.12 * 36243.89 = $4674.27 */</pre>`
        }
      ]
    },
    {
      id: "4.5",
      titleEn: "4.5 The switch Statement, Fall-Through & Defensive Programming",
      titleZh: "4.5 switch 多路分支语句、无 break 穿透效应与防御性编程",
      intuition: {
        en: String.raw`<p>Think of a <code>switch (expression)</code> statement like an elevator jumping directly to a numbered floor (<code>case 1:</code>, <code>case 2:</code>, <code>default:</code>). Once the program lands on the matching <code>case</code> label, <strong>it does NOT automatically stop at the next <code>case</code> label</strong>—it keeps falling downward through every statement below it until it hits a <strong><code>break;</code></strong> statement or the closing brace <code>}</code> of the <code>switch</code>! That behavior is called <strong>fall-through</strong>: a bug if you forget <code>break;</code>, or a handy feature when stacking multiple cases (like <code>case 'a': case 'e': case 'i': case 'o': case 'u':</code>) to share the same code.</p>`,
        zh: String.raw`<p>把 <code>switch (expression)</code> 想象成一部直达电梯：<code>case 常量:</code> 只是楼层入口标签，一旦找到匹配的 <code>case</code> 入口跳进去后，<strong>后面所有的 <code>case</code> 标签对它来说都像透明空气一样不再起阻拦作用</strong>——程序会顺着往下把后续所有分支（包括 <code>default</code>！）里的语句统统执行一遍，直到撞上 <strong><code>break;</code></strong> 语句或整个 <code>switch</code> 的右花括号 <code>}</code> 才会停下！</p>
        <p>这种特性称为<strong>穿透效应（Fall-through）</strong>：漏写 <code>break</code> 是试卷最爱考的读程序写结果陷阱；但故意把多个标签叠在一起（如 <code>case 'a': case 'e': case 'i': case 'o': case 'u':</code>）则是利用穿透共享同一段处理代码的妙招！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 4.6 — switch Syntax, Integer Requirement, Fall-Through & Stacking Cases (Program 4.6)",
          labelZh: "核心概念 4.6 —— switch 语法四关键字、整型限制、穿透效应与多 case 堆叠（Program 4.6）",
          contentEn: String.raw`<ul>
            <li><strong>Four Keywords:</strong> <code>switch</code>, <code>case</code>, <code>default</code>, and <code>break</code>.</li>
            <li><strong>Integer Expression Requirement (PPT Slide 654):</strong> The expression inside <code>switch (expression)</code> <strong>MUST evaluate to an integer result</strong> (<code>int</code>, <code>char</code>, <code>short</code>, <code>long</code>—because <code>char</code> is internally stored as an integer ASCII value, switching on a <code>char</code> is completely valid!). Switching on a <code>float</code> or <code>double</code> causes a <strong>compilation error</strong>.</li>
            <li><strong>Syntax Rules:</strong> Each <code>case constant:</code> ends with a <strong>colon <code>:</code></strong> (NOT a semicolon!). Case constants must be unique integer/character literals or constant expressions (cannot be variables or ranges like <code>case 1..5:</code>). The <code>default:</code> label is optional.</li>
            <li><strong>Fall-Through &amp; Nested Switch Trace (PPT Slides 684–706):</strong></li>
          </ul>
          <pre class="code-snippet">/* PPT Slide 684 Trap 1: Missing break statements in switch(score) */
/* If score == 4, execution starts at case 4 and falls through 4, 3, 2, default!
 * Output: Good!Pass!Fail!data error!
 */
switch (score) {
    case 5:  printf("Very good!");
    case 4:  printf("Good!");
    case 3:  printf("Pass!");
    case 2:  printf("Fail!");
    default: printf("data error!");
}

/* PPT Slide 694 Trap 2: Classic Nested switch Exam Question! */
int x = 1, y = 0, a = 0, b = 0;
switch (x) {
    case 1:
        switch (y) {
            case 0: a++; break; /* breaks ONLY the inner switch(y)! */
            case 1: b++; break;
        }
        /* Notice NO break here at the end of outer case 1!
         * So outer switch(x) FALLS THROUGH into case 2! */
    case 2: a++; b++; break;    /* a becomes 2, b becomes 1, then breaks outer switch! */
    case 3: a++; b++;
}
printf("a=%d,b=%d\n", a, b);    /* Exact Output: a=2,b=1 */</pre>
          <pre class="code-snippet">/* Program 4.6 (Textbook &amp; Lab 04): Calculator using switch(opselect) */
#include &lt;stdio.h&gt;

int main(void)
{
    int opselect;
    double fnum, snum;

    printf("Please type in two numbers: ");
    scanf("%lf %lf", &amp;fnum, &amp;snum);
    printf("Enter a select code:\n");
    printf("    1 for addition\n");
    printf("    2 for multiplication\n");
    printf("    3 for division : ");
    scanf("%d", &amp;opselect);

    switch (opselect) {
        case 1:
            printf("The sum of the numbers entered is %6.3lf\n", fnum + snum);
            break;
        case 2:
            printf("The product of the numbers entered is %6.3lf\n", fnum * snum);
            break;
        case 3:
            printf("The first number divided by the second is %6.3lf\n", fnum / snum);
            break; /* good practice even on the last case! */
    }
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>四个核心关键字：</strong><code>switch</code>、<code>case</code>、<code>default</code>、<code>break</code>。</li>
            <li><strong>整型表达式铁律（PPT 第 654 与 809 行）：</strong><code>switch (表达式)</code> 括号内的表达式<strong>计算结果必须是整数类型</strong>（包括 <code>int</code>、<code>char</code> 等，因为字符在底层总是自动转换为其整数 ASCII 码值！）。<strong>绝不允许对 <code>float</code> 或 <code>double</code> 使用 <code>switch</code>，否则直接产生编译错误！</strong></li>
            <li><strong>语法细节：</strong><code>case 常量值:</code> 与 <code>default:</code> 后面跟的是<strong>冒号 <code>:</code></strong>（绝不是分号 <code>;</code>！）。<code>default</code> 分支是可选的。可以故意将多个 <code>case</code> 堆叠在一起共享代码（如判断元音字母：<code>case 'a': case 'e': case 'i': case 'o': case 'u':</code>）。</li>
            <li><strong>⚠️ PPT 第 684 与 694 行两道期末必考穿透母题精析：</strong></li>
          </ul>
          <pre class="code-snippet">/* 母题 1 (PPT 第 684 行): 完全不写 break 的后果 */
/* 若 score == 4，从 case 4 进入后一路穿透执行 4, 3, 2, default，
 * 连续打印出: Good!Pass!Fail!data error!
 */
switch (score) {
    case 5:  printf("Very good!");
    case 4:  printf("Good!");
    case 3:  printf("Pass!");
    case 2:  printf("Fail!");
    default: printf("data error!");
}

/* 母题 2 (PPT 第 694 行): 嵌套 switch 穿透真题！ */
int x = 1, y = 0, a = 0, b = 0;
switch (x) {
    case 1:
        switch (y) {
            case 0: a++; break; /* 注意：这个 break 只跳出内层的 switch(y)！ */
            case 1: b++; break;
        }
        /* 致命陷阱：外层 case 1 末尾没有写 break！
         * 因此跳出内层 switch(y) 后，外层继续向下穿透进入 case 2！ */
    case 2: a++; b++; break;    /* a 再加 1 变成 2，b 加 1 变成 1，然后跳出外层 switch */
    case 3: a++; b++;
}
printf("a=%d,b=%d\n", a, b);    /* 最终输出: a=2,b=1 */</pre>`
        },
        {
          type: "warning",
          labelEn: "Concept 4.7 — Case Study: Defensive Programming & Chapter 4 Common Errors",
          labelZh: "核心概念 4.7 —— 案例研究：防御性编程与数据验证及第四章常见错误",
          contentEn: String.raw`<p><strong>Defensive Programming &amp; Input Data Validation (PPT Slides 831–835):</strong></p>
          <ul>
            <li><strong>Defensive programming</strong> is a technique where the program includes code to check for improper data <em>before</em> an attempt is made to process it further.</li>
            <li><strong>Input data validation</strong> checks user input for erroneous or unreasonable values (e.g., verifying that a number is not negative before calling <code>sqrt(usenum)</code>, and verifying that a divisor is not <code>0</code> before computing <code>1.0 / usenum</code> or <code>fnum / snum</code>).</li>
          </ul>
          <pre class="code-snippet">/* Case Study: Defensive Programming — Validating sqrt and reciprocal */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double usenum;
    printf("Enter a number: ");
    scanf("%lf", &amp;usenum);

    if (usenum &lt; 0.0)
        printf("Cannot take the square root of a negative number.\n");
    else
        printf("The square root of %lf is %lf\n", usenum, sqrt(usenum));

    if (usenum == 0.0)
        printf("Cannot take the reciprocal of zero (division by zero).\n");
    else
        printf("The reciprocal of %lf is %lf\n", usenum, 1.0 / usenum);

    return 0;
}</pre>
          <p><strong>Chapter 4 Common Programming Errors (PPT Slides 842–848):</strong></p>
          <ol>
            <li><strong>Using the assignment operator <code>=</code> in place of the relational equality operator <code>==</code>:</strong> Writing <code>if (n = 5)</code> assigns <code>5</code> to <code>n</code> and evaluates to <code>5</code> (non-zero $\implies$ ALWAYS TRUE!), whereas <code>if (n = 0)</code> assigns <code>0</code> and is ALWAYS FALSE!</li>
            <li><strong>Placing a trailing semicolon after <code>if (condition);</code></strong>, detaching the body from the test.</li>
            <li><strong>Nesting <code>if</code> statements without braces <code>{ }</code></strong> to clearly indicate which <code>if</code> an <code>else</code> belongs to (dangling-else bug).</li>
            <li><strong>Using a single bitwise <code>&amp;</code> or <code>|</code></strong> in place of logical <code>&amp;&amp;</code> or <code>||</code>.</li>
            <li><strong>Testing floating-point numbers for exact equality <code>a == b</code>:</strong> Because binary floating-point representation has tiny rounding errors (e.g., <code>0.1 + 0.2</code>), test <code>fabs(a - b) &lt; 1e-6</code> instead!</li>
          </ol>`,
          contentZh: String.raw`<p><strong>防御性编程与输入数据验证（PPT 第 831–835 行）：</strong></p>
          <ul>
            <li><strong>防御性编程（Defensive programming）：</strong>在程序尝试进一步处理数据<strong>之前</strong>，先编写代码检查数据是否合法的编程技术。</li>
            <li><strong>输入数据验证（Input data validation）：</strong>检查用户输入的数据是否错误或不合理。教材经典案例要求：在计算用户输入数字的平方根 <code>sqrt(x)</code> 前先验证其非负（<code>x &gt;= 0</code>），在计算倒数 <code>1.0 / x</code> 或除法前先验证除数不为 <code>0</code>（<code>x != 0.0</code>）。</li>
          </ul>
          <pre class="code-snippet">/* 案例研究：防御性编程——安全计算平方根与倒数 */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double usenum;
    printf("Enter a number: ");
    scanf("%lf", &amp;usenum);

    if (usenum &lt; 0.0)
        printf("Error: Cannot take the square root of a negative number.\n");
    else
        printf("The square root of %lf is %lf\n", usenum, sqrt(usenum));

    if (usenum == 0.0)
        printf("Error: Cannot take the reciprocal of zero!\n");
    else
        printf("The reciprocal of %lf is %lf\n", usenum, 1.0 / usenum);

    return 0;
}</pre>
          <p><strong>第四章常见编程错误汇总（PPT 第 842–848 行必考）：</strong></p>
          <ol>
            <li><strong>把相等比较运算符 <code>==</code> 误写成赋值运算符 <code>=</code>（头号杀手！）：</strong><code>if (n = 5)</code> 不会报语法错，它会把 <code>5</code> 赋给 <code>n</code>，且整个赋值表达式的值就是 <code>5</code>（非零恒为真！）；同理 <code>if (n = 0)</code> 恒为假！</li>
            <li><strong>在 <code>if (condition)</code> 后面多加了分号 <code>;</code></strong>。</li>
            <li><strong>嵌套 <code>if</code> 时不加花括号 <code>{ }</code></strong>，导致 <code>else</code> 按就近原则与内层 <code>if</code> 错误配对。</li>
            <li><strong>把逻辑运算符 <code>&amp;&amp;</code> 和 <code>||</code> 误写成单个按位运算符 <code>&amp;</code> 和 <code>|</code></strong>。</li>
            <li><strong>对浮点数直接使用 <code>==</code> 比较相等：</strong>由于二进制浮点数存在微小舍入误差，判断两个浮点数相等应使用 <code>fabs(a - b) &lt; 1e-6</code>。</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "c-ch4-ex1",
      sourceEn: "Lab Sheet 04 — Task 1: Improving Program 4.6 Calculator with Defensive Programming",
      sourceZh: "实验单 04（Lab Sheet 04）任务 1：用防御性编程改进 Program 4.6 switch 计算器（防止除以 0）",
      questionEn: String.raw`<p>In Textbook Program 4.6 (the <code>switch(opselect)</code> calculator), if the user enters <code>4</code> and <code>0</code> and selects <code>3</code> for division, the program divides by zero (<code>4.0 / 0.0</code>). Modify Program 4.6 using <strong>Defensive Programming</strong> so that:</p>
      <ol>
        <li>In <code>case 3</code> (division), it checks whether <code>snum == 0.0</code> before dividing, printing an error message if the divisor is zero;</li>
        <li>A <code>default</code> branch is added to catch any invalid <code>opselect</code> code outside <code>1–3</code>.</li>
      </ol>`,
      questionZh: String.raw`<p>在教材 Program 4.6（<code>switch(opselect)</code> 简单计算器）中，若用户输入 <code>4</code> 和 <code>0</code> 并选择 <code>3</code>（除法），程序将直接执行除零操作 <code>4 / 0</code>。请利用<strong>防御性编程（Defensive Programming）</strong>改进 Program 4.6（Lab 04 任务 1）：</p>
      <ol>
        <li>在 <code>case 3:</code>（除法分支）中增加对除数 <code>snum == 0.0</code> 的检测，防止除以 0；</li>
        <li>增加 <code>default:</code> 分支以提示非法的菜单选择码。</li>
      </ol>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Lab 04 Task 1: Program 4.6 improved with Defensive Programming */
#include &lt;stdio.h&gt;

int main(void)
{
    int opselect;
    double fnum, snum;

    printf("Please type in two numbers: ");
    scanf("%lf %lf", &amp;fnum, &amp;snum);
    printf("Enter a select code:\n");
    printf("    1 for addition\n");
    printf("    2 for multiplication\n");
    printf("    3 for division : ");
    scanf("%d", &amp;opselect);

    switch (opselect) {
        case 1:
            printf("The sum of the numbers entered is %6.3lf\n", fnum + snum);
            break;
        case 2:
            printf("The product of the numbers entered is %6.3lf\n", fnum * snum);
            break;
        case 3:
            if (snum == 0.0)
                printf("Error: Division by zero is not allowed!\n");
            else
                printf("The first number divided by the second is %6.3lf\n", fnum / snum);
            break;
        default:
            printf("Error: Invalid selection code %d.\n", opselect);
            break;
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Lab 04 任务 1: 使用防御性编程改进 Program 4.6 计算器（防止 4/0 除零错误） */
#include &lt;stdio.h&gt;

int main(void)
{
    int opselect;
    double fnum, snum;

    printf("Please type in two numbers: ");
    scanf("%lf %lf", &amp;fnum, &amp;snum);
    printf("Enter a select code:\n");
    printf("    1 for addition\n");
    printf("    2 for multiplication\n");
    printf("    3 for division : ");
    scanf("%d", &amp;opselect);

    switch (opselect) {
        case 1:
            printf("The sum of the numbers entered is %6.3lf\n", fnum + snum);
            break;
        case 2:
            printf("The product of the numbers entered is %6.3lf\n", fnum * snum);
            break;
        case 3:
            if (snum == 0.0)
                printf("Error: Division by zero is not allowed!\n");
            else
                printf("The first number divided by the second is %6.3lf\n", fnum / snum);
            break;
        default:
            printf("Error: Invalid selection code %d.\n", opselect);
            break;
    }
    return 0;
}</pre>`,
      keyPointEn: String.raw`Notice how an <code>if-else</code> statement can be nested cleanly inside a <code>case</code> branch of a <code>switch</code> statement to validate data before dividing!`,
      keyPointZh: String.raw`在 <code>switch</code> 的 <code>case 3:</code> 分支内部嵌套一个 <code>if-else</code> 语句，即可在执行除法前拦截 <code>snum == 0.0</code> 的非法输入。`
    },
    {
      id: "c-ch4-ex2",
      sourceEn: "Lab Sheet 04 — Task 2: Interval Judgement (0, 5) vs [5, 10] with if-else and switch",
      sourceZh: "实验单 04（Lab Sheet 04）任务 2：用 if-else 与 switch 判断区间 (0, 5) 与 [5, 10]",
      questionEn: String.raw`<p>(a) Write a C program using an <code>if-else</code> chain that reads a real number $x$ and determines whether $x$ belongs to the open interval $(0, 5)$, the closed interval $[5, 10]$, or is outside $(0, 10]$.</p>
      <p>(b) Next, assuming $x$ is an integer (<code>int x;</code>), implement the exact same interval classification ($(0, 5) \iff \{1, 2, 3, 4\}$ and $[5, 10] \iff \{5, 6, 7, 8, 9, 10\}$) using a <code>switch (x)</code> statement with stacked <code>case</code> labels!</p>`,
      questionZh: String.raw`<p>(a) 编写一个 C 程序（Lab 04 任务 2），使用 <code>if-else</code> 多路分支读取实数 $x$，判断 $x$ 是属于开区间 $(0, 5)$、闭区间 $[5, 10]$，还是在区间 $(0, 10]$ 之外。</p>
      <p>(b) 假设输入的 $x$ 为整数（<code>int x;</code>），改用 <code>switch (x)</code> 语句配合多 <code>case</code> 标签堆叠，实现对整数 $x \in (0, 5)$（即 $1, 2, 3, 4$）与 $x \in [5, 10]$（即 $5, 6, 7, 8, 9, 10$）的区间判定。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Lab 04 Task 2: Interval Judgement (0, 5) vs [5, 10] */
#include &lt;stdio.h&gt;

int main(void)
{
    /* Part (a): Real number interval check using if-else chain */
    double x;
    printf("Enter a real number x: ");
    scanf("%lf", &amp;x);

    if (x &gt; 0.0 &amp;&amp; x &lt; 5.0)
        printf("%.2f is in the open interval (0, 5)\n", x);
    else if (x &gt;= 5.0 &amp;&amp; x &lt;= 10.0)
        printf("%.2f is in the closed interval [5, 10]\n", x);
    else
        printf("%.2f is outside (0, 10]\n", x);

    /* Part (b): Integer interval check using switch(n) */
    int n = (int)x;
    printf("\nTesting integer n = %d with switch:\n", n);
    switch (n) {
        case 1: case 2: case 3: case 4:
            printf("%d is in (0, 5)\n", n);
            break;
        case 5: case 6: case 7: case 8: case 9: case 10:
            printf("%d is in [5, 10]\n", n);
            break;
        default:
            printf("%d is outside (0, 10]\n", n);
            break;
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Lab 04 任务 2: 区间 (0, 5) 与 [5, 10] 的 if-else 及 switch 判定 */
#include &lt;stdio.h&gt;

int main(void)
{
    /* (a) 使用 if-else 配合逻辑与 && 判断实数区间 */
    double x;
    printf("Enter a real number x: ");
    scanf("%lf", &amp;x);

    if (x &gt; 0.0 &amp;&amp; x &lt; 5.0)
        printf("%.2f is in the open interval (0, 5)\n", x);
    else if (x &gt;= 5.0 &amp;&amp; x &lt;= 10.0)
        printf("%.2f is in the closed interval [5, 10]\n", x);
    else
        printf("%.2f is outside (0, 10]\n", x);

    /* (b) 对整数 n 使用 switch 的多 case 堆叠实现相同区间判断 */
    int n = (int)x;
    printf("\nTesting integer n = %d with switch:\n", n);
    switch (n) {
        case 1: case 2: case 3: case 4:
            printf("%d is in (0, 5)\n", n);
            break;
        case 5: case 6: case 7: case 8: case 9: case 10:
            printf("%d is in [5, 10]\n", n);
            break;
        default:
            printf("%d is outside (0, 10]\n", n);
            break;
    }
    return 0;
}</pre>`,
      keyPointEn: String.raw`Remember: open parentheses $(0, 5)$ translate to strict inequalities <code>x &gt; 0 &amp;&amp; x &lt; 5</code>, while square brackets $[5, 10]$ translate to inclusive inequalities <code>x &gt;= 5 &amp;&amp; x &lt;= 10</code>!`,
      keyPointZh: String.raw`牢记数学区间向 C 逻辑表达式的翻译：开区间圆括号 $(0, 5)$ 对应严格不等号 <code>x &gt; 0 &amp;&amp; x &lt; 5</code>；闭区间方括号 $[5, 10]$ 对应含等号的不等式 <code>x &gt;= 5 &amp;&amp; x &lt;= 10</code>！`
    },
    {
      id: "c-ch4-ex3",
      sourceEn: "Lab Sheet 04 — Task 3: Printing Variable x as Both %d and %c",
      sourceZh: "实验单 04（Lab Sheet 04）任务 3：将输入值同时按整型 %d 与字符型 %c 输出",
      questionEn: String.raw`<p>Write a C program that reads an integer <code>x</code> from the user (e.g., between 32 and 126), checks whether <code>x</code> corresponds to an uppercase letter (<code>'A'–'Z'</code>, 65–90), a lowercase letter (<code>'a'–'z'</code>, 97–122), a digit (<code>'0'–'9'</code>, 48–57), or another ASCII symbol, and prints <code>x</code> using <strong>both</strong> <code>%d</code> and <code>%c</code>.</p>`,
      questionZh: String.raw`<p>编写一个 C 程序（Lab 04 任务 3），读取用户输入的整数 <code>x</code>（如 65–122 之间），同时使用 <code>%d</code> 和 <code>%c</code> 打印 <code>x</code> 的十进制数值与对应字符，并利用 <code>if-else</code> 链判断该字符是大写字母、小写字母、数字字符还是其他符号。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Lab 04 Task 3: Printing x as both %d and %c and classifying character type */
#include &lt;stdio.h&gt;

int main(void)
{
    int x;
    printf("Enter an ASCII integer code (32-126): ");
    scanf("%d", &amp;x);

    printf("As integer (%%d): %d | As character (%%c): %c\n", x, x);

    if (x &gt;= 'A' &amp;&amp; x &lt;= 'Z')
        printf("'%c' is an UPPERCASE letter.\n", x);
    else if (x &gt;= 'a' &amp;&amp; x &lt;= 'z')
        printf("'%c' is a lowercase letter.\n", x);
    else if (x &gt;= '0' &amp;&amp; x &lt;= '9')
        printf("'%c' is a digit.\n", x);
    else
        printf("'%c' is a special symbol or punctuation.\n", x);

    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Lab 04 任务 3: 同时以 %d 和 %c 输出 x 并判断字符类别 */
#include &lt;stdio.h&gt;

int main(void)
{
    int x;
    printf("Enter an ASCII integer code (32-126): ");
    scanf("%d", &amp;x);

    printf("As integer (%%d): %d | As character (%%c): %c\n", x, x);

    if (x &gt;= 'A' &amp;&amp; x &lt;= 'Z')
        printf("'%c' is an UPPERCASE letter.\n", x);
    else if (x &gt;= 'a' &amp;&amp; x &lt;= 'z')
        printf("'%c' is a lowercase letter.\n", x);
    else if (x &gt;= '0' &amp;&amp; x &lt;= '9')
        printf("'%c' is a digit.\n", x);
    else
        printf("'%c' is a special symbol or punctuation.\n", x);

    return 0;
}</pre>`,
      keyPointEn: String.raw`You don't even need to memorize ASCII numbers when writing conditions in C: <code>x &gt;= 'A' &amp;&amp; x &lt;= 'Z'</code> is cleaner and more readable than <code>x &gt;= 65 &amp;&amp; x &lt;= 90</code>! (Also note: to print a literal <code>%</code> sign in <code>printf</code>, write <code>%%</code>.)`,
      keyPointZh: String.raw`在编写字符范围判断时，直接写字符常量比较 <code>x &gt;= 'A' &amp;&amp; x &lt;= 'Z'</code> 比硬背数字 <code>65</code> 和 <code>90</code> 更直观且不易出错！（另注：在 <code>printf</code> 中想打印字面百分号 <code>%</code> 需写两个百分号 <code>%%</code>）。`
    },
    {
      id: "c-ch4-ex4",
      sourceEn: "Mini Project 2.1 — Leap Year Checker & Next 5 Leap Years",
      sourceZh: "微型项目 2.1（Mini Project 2.1）：闰年判断器（Leap Year Checker）",
      questionEn: String.raw`<p>A year $y$ is a <strong>leap year</strong> if it is divisible by $4$ AND not divisible by $100$, OR if it is divisible by $400$. Write a C function <code>int isLeap(int y)</code> using a single boolean return expression, and a <code>main()</code> program that reads a year, tells whether it is a leap year, and prints the next 5 leap years after it.</p>`,
      questionZh: String.raw`<p>闰年判定规则（Mini Project 2.1）：年份 $y$ 能被 $4$ 整除且不能被 $100$ 整除，或者能被 $400$ 整除。编写函数 <code>int isLeap(int y)</code> 用一行复合逻辑表达式返回真假，并在 <code>main()</code> 中读取年份，判断是否为闰年并打印其后的 5 个闰年。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 2.1: Leap Year Checker */
#include &lt;stdio.h&gt;

int isLeap(int y)
{
    return (y % 4 == 0 &amp;&amp; y % 100 != 0) || (y % 400 == 0);
}

int main(void)
{
    int y;
    printf("Enter year: ");
    if (scanf("%d", &amp;y) != 1 || y &lt; 1) {
        printf("Invalid.\n");
        return 1;
    }

    printf("%d is %s leap year.\n", y, isLeap(y) ? "a" : "NOT a");

    printf("Next 5 leap years: ");
    int count = 0, cur = y + 1;
    while (count &lt; 5) {
        if (isLeap(cur)) {
            printf("%d ", cur);
            count++;
        }
        cur++;
    }
    printf("\n");
    return 0;
}
/* Input: 2000 -> 2000 is a leap year. Next 5 leap years: 2004 2008 2012 2016 2020 */</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Mini Project 2.1: 闰年判断器 (Leap Year Checker) */
#include &lt;stdio.h&gt;

int isLeap(int y)
{
    return (y % 4 == 0 &amp;&amp; y % 100 != 0) || (y % 400 == 0);
}

int main(void)
{
    int y;
    printf("Enter year: ");
    if (scanf("%d", &amp;y) != 1 || y &lt; 1) {
        printf("Invalid.\n");
        return 1;
    }

    printf("%d is %s leap year.\n", y, isLeap(y) ? "a" : "NOT a");

    printf("Next 5 leap years: ");
    int count = 0, cur = y + 1;
    while (count &lt; 5) {
        if (isLeap(cur)) {
            printf("%d ", cur);
            count++;
        }
        cur++;
    }
    printf("\n");
    return 0;
}
/* 输入: 2000 -> 2000 is a leap year. Next 5 leap years: 2004 2008 2012 2016 2020 */</pre>`,
      keyPointEn: String.raw`Memorize the leap-year condition: <code>(y % 4 == 0 &amp;&amp; y % 100 != 0) || (y % 400 == 0)</code>! Note that 2000 is a leap year (divisible by 400), whereas 1900 is NOT a leap year (divisible by 100 but not 400).`,
      keyPointZh: String.raw`全书最经典的复合逻辑表达式（没有之一），务必滚瓜烂熟：<code>(y % 4 == 0 &amp;&amp; y % 100 != 0) || (y % 400 == 0)</code>！（例如 2000 年是闰年，而 1900 年不是闰年）。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Switch Fall-Through & Nested Switch Execution Tracing",
      titleZh: "考法一：switch 漏写 break 的穿透追踪与嵌套 switch 真题（PPT 第 684、694 行）",
      freq: "★★★★★",
      descEn: String.raw`PPT Slides 684 and 694 are verbatim exam questions! Always check TWO things in every <code>switch</code> problem: (1) Does each <code>case</code> end with <code>break;</code>? If not, keep executing into the next <code>case</code> (and <code>default</code>)! (2) In a nested <code>switch(y)</code> inside <code>switch(x)</code>, remember that a <code>break;</code> inside the inner <code>switch(y)</code> only exits the inner <code>switch(y)</code>—if the outer <code>case</code> has no <code>break;</code> after the inner <code>switch</code>, the outer <code>switch</code> still falls through!`,
      descZh: String.raw`PPT 第 684 与 694 行就是期末原题题源！做 <code>switch</code> 读程序题必须盯紧两点：① 每个 <code>case</code> 末尾有没有 <code>break;</code>？没有就无脑往下穿透（连 <code>default</code> 也会被穿透执行）；② 嵌套 <code>switch</code> 中，内层 <code>switch(y)</code> 里的 <code>break;</code> 只能跳出内层 <code>switch(y)</code>，如果外层 <code>case 1:</code> 在内层结束后没写自己的 <code>break;</code>，外层照样往下穿透进 <code>case 2:</code>！`
    },
    {
      titleEn: "Pattern 2: Short-Circuit Side Effects & = vs == in Conditions",
      titleZh: "考法二：逻辑短路导致自增不执行与 if (x = 5) 赋值陷阱",
      freq: "★★★★★",
      descEn: String.raw`Watch out for two classic traps: (1) In <code>int a = 1, b = 2; if (a == 1 || ++b &gt; 2)</code>, because <code>a == 1</code> is already True, <code>||</code> short-circuits and <code>++b</code> is NEVER evaluated, so <code>b</code> remains <code>2</code>! (2) In <code>if (x = 0)</code>, <code>0</code> is assigned to <code>x</code> and the condition evaluates to <code>0</code> (False), whereas <code>if (x = 5)</code> assigns <code>5</code> and evaluates to True!`,
      descZh: String.raw`两大高频考场杀手：① <strong>逻辑短路吞掉自增</strong>：在 <code>if (a == 1 || ++b &gt; 2)</code> 中，左边 <code>a == 1</code> 已为真，<code>||</code> 发生短路，右边的 <code>++b</code> 根本不执行，<code>b</code> 原封不动！② <strong>条件中误用单等号赋值</strong>：<code>if (x = 0)</code> 将 <code>0</code> 赋给 <code>x</code> 且条件值为 <code>0</code>（假），跳过 <code>if</code> 分支；而 <code>if (x = 5)</code> 将 <code>5</code> 赋给 <code>x</code> 且条件非零恒为真！`
    },
    {
      titleEn: "Pattern 3: Multi-Way Tiered Calculation (Tax, Commission, Grades, Leap Year)",
      titleZh: "考法三：多路分支编程大题（阶梯税率/提成、五级成绩转换、闰年与分段函数）",
      freq: "★★★★★",
      descEn: String.raw`Programming questions in Chapter 4 ask you to code piecewise functions, progressive tax/commission tables (Programs 4.2 &amp; 4.5), or converter menus using either an <code>if - else if - else</code> chain or a <code>switch (score / 10)</code> statement.`,
      descZh: String.raw`编程大题常考分段函数求值、阶梯税率/销售提成（Program 4.2 / 4.5）或百分制转五级制成绩（既可用 <code>else-if</code> 链实现，也可用整数整除技巧 <code>switch (score / 10)</code> 实现）。`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch4-q1",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Ch 4 Slides 171 & 208 — Relational & Logical Precedence",
      sourceTagZh: "第四章 PPT 原题：关系与逻辑复合表达式分步求值",
      questionEn: String.raw`<p>Assume <code>int i = 15, j = 30; float a = 12.0f, b = 2.0f, complete = 0.0f;</code>. Evaluate each of the following C expressions to <code>1</code> (True) or <code>0</code> (False):</p>
      <p>(i) <code>i == j || a &lt; b || complete</code></p>
      <p>(ii) <code>a / b &gt; 5 &amp;&amp; i &lt;= 20</code></p>
      <p>(iii) <code>(6 * 3 == 36 / 2) || (13 &lt; 3 * 3 + 4) &amp;&amp; !(6 - 2 &lt; 5)</code></p>
      <p>(iv) <code>!(i &gt; j) &amp;&amp; !complete</code></p>`,
      questionZh: String.raw`<p>设 <code>int i = 15, j = 30; float a = 12.0f, b = 2.0f, complete = 0.0f;</code>。计算以下四个 C 表达式的值（<code>1</code> 或 <code>0</code>）：</p>
      <p>(i) <code>i == j || a &lt; b || complete</code></p>
      <p>(ii) <code>a / b &gt; 5 &amp;&amp; i &lt;= 20</code></p>
      <p>(iii) <code>(6 * 3 == 36 / 2) || (13 &lt; 3 * 3 + 4) &amp;&amp; !(6 - 2 &lt; 5)</code></p>
      <p>(iv) <code>!(i &gt; j) &amp;&amp; !complete</code></p>`,
      hintEn: String.raw`Remember: <code>complete</code> is <code>0.0</code> (false), so <code>!complete</code> is <code>1</code> (true). In (iii), <code>&&</code> has higher precedence than <code>||</code>!`,
      hintZh: String.raw`注意：<code>complete</code> 的值为 <code>0.0</code>（假），故 <code>!complete</code> 为 <code>1</code>（真）。第 (iii) 题中 <code>&&</code> 的优先级高于 <code>||</code>！`,
      answerShortEn: String.raw`(i) <code>0</code>, (ii) <code>1</code>, (iii) <code>1</code>, (iv) <code>1</code>.`,
      answerShortZh: String.raw`(i) <code>0</code>，(ii) <code>1</code>，(iii) <code>1</code>，(iv) <code>1</code>。`,
      solutionEn: String.raw`<ul>
        <li><strong>(i) <code>0</code>:</strong> <code>15 == 30</code> is <code>0</code>, <code>12.0 &lt; 2.0</code> is <code>0</code>, and <code>complete</code> is <code>0.0</code> (false). Thus <code>0 || 0 || 0</code> evaluates to <code>0</code>.</li>
        <li><strong>(ii) <code>1</code>:</strong> <code>a / b = 6.0</code>, so <code>6.0 &gt; 5</code> is <code>1</code>; <code>15 &lt;= 20</code> is <code>1</code>; <code>1 &amp;&amp; 1</code> evaluates to <code>1</code>.</li>
        <li><strong>(iii) <code>1</code>:</strong> <code>(18 == 18) || (13 &lt; 13) &amp;&amp; !(4 &lt; 5)</code> $\implies$ <code>1 || 0 &amp;&amp; 0</code> $\implies$ <code>1 || 0</code> $\implies$ <code>1</code>.</li>
        <li><strong>(iv) <code>1</code>:</strong> <code>i &gt; j</code> is <code>0</code> so <code>!(i &gt; j)</code> is <code>1</code>; <code>complete</code> is <code>0.0</code> so <code>!complete</code> is <code>1</code>; <code>1 &amp;&amp; 1</code> evaluates to <code>1</code>.</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(i) <code>0</code>：</strong><code>15 == 30</code> 为 <code>0</code>，<code>12.0 &lt; 2.0</code> 为 <code>0</code>，<code>complete</code> 为 <code>0.0</code>（假），故 <code>0 || 0 || 0</code> 结果为 <code>0</code>。</li>
        <li><strong>(ii) <code>1</code>：</strong><code>a / b = 6.0 &gt; 5</code> 为 <code>1</code>，<code>15 &lt;= 20</code> 为 <code>1</code>，<code>1 &amp;&amp; 1</code> 结果为 <code>1</code>。</li>
        <li><strong>(iii) <code>1</code>：</strong>左边 <code>18 == 18</code> 为 <code>1</code>，中间 <code>13 &lt; 13</code> 为 <code>0</code>，右边 <code>!(4 &lt; 5) = !1 = 0</code>；先算 <code>0 &amp;&amp; 0 = 0</code>，再算 <code>1 || 0 = 1</code>。</li>
        <li><strong>(iv) <code>1</code>：</strong><code>!(15 &gt; 30) = !0 = 1</code>，<code>!0.0 = 1</code>，故 <code>1 &amp;&amp; 1 = 1</code>。</li>
      </ul>`
    },
    {
      id: "c-lang-ch4-q2",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Ch 4 Slides 684 & 694 — Switch Fall-Through & Nested Switch",
      sourceTagZh: "第四章 PPT 第 684、694 行原题：switch 穿透与嵌套 switch 输出追踪",
      questionEn: String.raw`<p>(a) In the <code>switch(score)</code> snippet below, what is the exact output if <code>score = 3</code>?</p>
      <pre class="code-snippet">switch (score) {
    case 5:  printf("Very good!");
    case 4:  printf("Good!");
    case 3:  printf("Pass!");
    case 2:  printf("Fail!");
    default: printf("data error!");
}</pre>
      <p>(b) What is the exact output of the nested <code>switch</code> program below (from PPT Slide 694)?</p>
      <pre class="code-snippet">int x = 1, y = 0, a = 0, b = 0;
switch (x) {
    case 1:
        switch (y) {
            case 0: a++; break;
            case 1: b++; break;
        }
    case 2: a++; b++; break;
    case 3: a++; b++;
}
printf("a=%d,b=%d", a, b);</pre>`,
      questionZh: String.raw`<p>(a) 在下面的 <code>switch(score)</code> 代码片段（PPT 第 684 行）中，若 <code>score = 3</code>，屏幕上的精确输出是什么？</p>
      <pre class="code-snippet">switch (score) {
    case 5:  printf("Very good!");
    case 4:  printf("Good!");
    case 3:  printf("Pass!");
    case 2:  printf("Fail!");
    default: printf("data error!");
}</pre>
      <p>(b) 下面这段来自 PPT 第 694 行的嵌套 <code>switch</code> 程序的精确输出是什么？</p>
      <pre class="code-snippet">int x = 1, y = 0, a = 0, b = 0;
switch (x) {
    case 1:
        switch (y) {
            case 0: a++; break;
            case 1: b++; break;
        }
    case 2: a++; b++; break;
    case 3: a++; b++;
}
printf("a=%d,b=%d", a, b);</pre>`,
      hintEn: String.raw`In (a), are there any <code>break;</code> statements at all? In (b), does outer <code>case 1:</code> have a <code>break;</code> after the inner <code>switch(y)</code> finishes?`,
      hintZh: String.raw`(a) 没有任何 <code>break</code>，从 <code>case 3</code> 进去后会一直执行到哪？(b) 内层 <code>switch(y)</code> 结束后，外层 <code>case 1</code> 有没有 <code>break</code>？`,
      answerShortEn: String.raw`(a) <code>Pass!Fail!data error!</code> (b) <code>a=2,b=1</code>`,
      answerShortZh: String.raw`(a) <code>Pass!Fail!data error!</code> (b) <code>a=2,b=1</code>`,
      solutionEn: String.raw`<p><strong>(a) Output: <code>Pass!Fail!data error!</code></strong></p>
      <p>When <code>score = 3</code>, execution jumps to <code>case 3:</code> and prints <code>Pass!</code>. Because there are no <code>break</code> statements anywhere in the <code>switch</code>, execution falls through <code>case 2:</code> (printing <code>Fail!</code>) and <code>default:</code> (printing <code>data error!</code>).</p>
      <p><strong>(b) Output: <code>a=2,b=1</code></strong></p>
      <ol>
        <li><code>x = 1</code> matches outer <code>case 1:</code>, entering inner <code>switch (y)</code> with <code>y = 0</code>.</li>
        <li>Inner <code>case 0:</code> increments <code>a</code> to <code>1</code> and hits <code>break;</code>, which exits ONLY the inner <code>switch (y)</code>.</li>
        <li>Because outer <code>case 1:</code> has NO <code>break;</code> after the inner <code>switch</code>, execution falls through into outer <code>case 2:</code>!</li>
        <li>Outer <code>case 2:</code> executes <code>a++; b++;</code> (so <code>a</code> becomes <code>2</code> and <code>b</code> becomes <code>1</code>) and then hits <code>break;</code>, exiting the outer <code>switch (x)</code> before <code>case 3</code>.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>(a) 输出：<code>Pass!Fail!data error!</code></strong></p>
      <p>当 <code>score = 3</code> 时，程序从 <code>case 3:</code> 进入并打印 <code>Pass!</code>。由于整个 <code>switch</code> 中没有任何 <code>break</code> 语句，程序继续向下穿透执行 <code>case 2:</code>（打印 <code>Fail!</code>）与 <code>default:</code>（打印 <code>data error!</code>）。</p>
      <p><strong>(b) 输出：<code>a=2,b=1</code></strong></p>
      <ol>
        <li>外层 <code>x = 1</code> 匹配 <code>case 1:</code>，进入内层 <code>switch (y)</code>（此时 <code>y = 0</code>）。</li>
        <li>内层匹配 <code>case 0:</code>，执行 <code>a++</code>（<code>a</code> 变为 <code>1</code>），随后 <code>break;</code> 跳出<strong>内层</strong> <code>switch (y)</code>。</li>
        <li>由于外层 <code>case 1:</code> 在内层 <code>switch</code> 结束后<strong>没有写 <code>break;</code></strong>，程序继续向下穿透进入外层的 <code>case 2:</code>！</li>
        <li>在外层 <code>case 2:</code> 中执行 <code>a++; b++;</code>（<code>a</code> 变为 <code>2</code>，<code>b</code> 变为 <code>1</code>），随后遇到 <code>break;</code> 跳出外层 <code>switch (x)</code>。最终打印 <code>a=2,b=1</code>。</li>
      </ol>`
    },
    {
      id: "c-lang-ch4-q3",
      type: "calc",
      difficulty: "hard",
      sourceTagEn: "Ch 4 Short-Circuit Evaluation, = vs == & Dangling-Else Traps",
      sourceTagZh: "第四章高频陷阱题：短路求值、= 与 == 混用、悬空 else 输出追踪",
      questionEn: String.raw`<p>Determine the exact output of each of the following three C code fragments:</p>
      <p><strong>Fragment A (Short-circuit evaluation):</strong></p>
      <pre class="code-snippet">int a = 0, b = 5, c = 10;
if (a &amp;&amp; ++b &gt; 0)
    c = 20;
if (b == 5 || ++c &gt; 0)
    a = 1;
printf("a=%d, b=%d, c=%d\n", a, b, c);</pre>
      <p><strong>Fragment B (Assignment <code>=</code> in <code>if</code> condition):</strong></p>
      <pre class="code-snippet">int x = 10, y = 20;
if (x = 0)
    y = 100;
else if (x = 7)
    y = 200;
printf("x=%d, y=%d\n", x, y);</pre>
      <p><strong>Fragment C (Dangling-else):</strong></p>
      <pre class="code-snippet">int p = -5, q = 10, res = 0;
if (p &gt; 0)
    if (q &gt; 5)
        res = 1;
else
    res = 2;
printf("res=%d\n", res);</pre>`,
      questionZh: String.raw`<p>分别写出以下三个 C 代码片段的精确运行输出：</p>
      <p><strong>片段 A（逻辑短路求值陷阱）：</strong></p>
      <pre class="code-snippet">int a = 0, b = 5, c = 10;
if (a &amp;&amp; ++b &gt; 0)
    c = 20;
if (b == 5 || ++c &gt; 0)
    a = 1;
printf("a=%d, b=%d, c=%d\n", a, b, c);</pre>
      <p><strong>片段 B（条件中误用赋值号 <code>=</code> 陷阱）：</strong></p>
      <pre class="code-snippet">int x = 10, y = 20;
if (x = 0)
    y = 100;
else if (x = 7)
    y = 200;
printf("x=%d, y=%d\n", x, y);</pre>
      <p><strong>片段 C（悬空 else 缩进误导陷阱）：</strong></p>
      <pre class="code-snippet">int p = -5, q = 10, res = 0;
if (p &gt; 0)
    if (q &gt; 5)
        res = 1;
else
    res = 2;
printf("res=%d\n", res);</pre>`,
      hintEn: String.raw`In C, which <code>if</code> does <code>else</code> actually pair with? What happens when outer <code>if (p > 0)</code> is false?`,
      hintZh: String.raw`片段 C 中尽管 <code>else</code> 缩进对齐了外层 <code>if</code>，但编译器实际把它配对给了哪个 <code>if</code>？当外层 <code>p > 0</code> 为假时会怎样？`,
      answerShortEn: String.raw`A: <code>a=1, b=5, c=10</code>; B: <code>x=7, y=200</code>; C: <code>res=0</code>.`,
      answerShortZh: String.raw`A: <code>a=1, b=5, c=10</code>；B: <code>x=7, y=200</code>；C: <code>res=0</code>。`,
      solutionEn: String.raw`<ul>
        <li><strong>Fragment A Output: <code>a=1, b=5, c=10</code></strong>
          <br>In the first <code>if</code>, <code>a</code> is <code>0</code> (false), so <code>&amp;&amp;</code> short-circuits and <code>++b</code> is NOT executed (<code>b</code> stays <code>5</code>). In the second <code>if</code>, <code>b == 5</code> is <code>1</code> (true), so <code>||</code> short-circuits and <code>++c</code> is NOT executed (<code>c</code> stays <code>10</code>), while <code>a</code> is set to <code>1</code>.</li>
        <li><strong>Fragment B Output: <code>x=7, y=200</code></strong>
          <br>First, <code>if (x = 0)</code> assigns <code>0</code> to <code>x</code> and evaluates to <code>0</code> (false). Next, <code>else if (x = 7)</code> assigns <code>7</code> to <code>x</code> and evaluates to <code>7</code> (non-zero $\implies$ true!), setting <code>y = 200</code>.</li>
        <li><strong>Fragment C Output: <code>res=0</code></strong>
          <br>Despite the misleading indentation, the <code>else</code> pairs with the closest unpaired <code>if</code>—namely the inner <code>if (q &gt; 5)</code>! Since the outer condition <code>p &gt; 0</code> (<code>-5 &gt; 0</code>) is false, the entire inner <code>if-else</code> statement is skipped, leaving <code>res = 0</code>!</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>片段 A 输出：<code>a=1, b=5, c=10</code></strong>
          <br>第一个 <code>if</code> 中左边 <code>a</code> 为 <code>0</code>（假），<code>&amp;&amp;</code> 发生短路，<code>++b</code> 不执行（<code>b</code> 仍为 <code>5</code>）；第二个 <code>if</code> 中左边 <code>b == 5</code> 为真，<code>||</code> 发生短路，<code>++c</code> 不执行（<code>c</code> 仍为 <code>10</code>），分支体将 <code>a</code> 赋为 <code>1</code>。</li>
        <li><strong>片段 B 输出：<code>x=7, y=200</code></strong>
          <br><code>if (x = 0)</code> 将 <code>0</code> 赋给 <code>x</code>，表达式值为 <code>0</code>（假）；进入 <code>else if (x = 7)</code>，将 <code>7</code> 赋给 <code>x</code>，表达式值为 <code>7</code>（非零为真！），执行 <code>y = 200</code>。</li>
        <li><strong>片段 C 输出：<code>res=0</code></strong>
          <br>尽管缩进故意把 <code>else</code> 与外层 <code>if</code> 对齐，但根据<strong>悬空 else 就近配对原则</strong>，<code>else</code> 实际属于内层的 <code>if (q &gt; 5)</code>！当外层 <code>p &gt; 0</code>（<code>-5 &gt; 0</code>）为假时，整个内层 <code>if-else</code> 被一并跳过，故 <code>res</code> 保持初值 <code>0</code>！</li>
      </ul>`
    },
    {
      id: "c-lang-ch4-q4",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "PPT Ch 4 — Selection Concepts True/False",
      sourceTagZh: "第四章 PPT：选择结构核心概念辨析",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>The expression in a <code>switch (expression)</code> statement can be a <code>float</code> or <code>double</code> variable as long as the <code>case</code> labels are also floating-point constants.</li>
        <li>Because character data are converted to their integer ASCII values in expressions, a <code>switch</code> statement can switch on a <code>char</code> variable.</li>
        <li>In C, the mathematical condition $0 < x < 5$ is correctly written as <code>if (0 &lt; x &lt; 5)</code>.</li>
        <li>In an <code>if-else</code> chain, once the first true condition is found and its statement is executed, the remaining conditions in the chain are skipped.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列关于 C 语言选择结构的四个命题的<strong>真（True）</strong>或<strong>假（False）</strong>：</p>
      <ol>
        <li>只要 <code>case</code> 标签也使用浮点常量，<code>switch (expression)</code> 括号中的表达式就可以是 <code>float</code> 或 <code>double</code> 类型变量。</li>
        <li>由于字符型数据在表达式中总是转换为其整数 ASCII 码值，因此 <code>switch</code> 语句可以基于 <code>char</code> 型变量进行分支选择。</li>
        <li>在 C 语言中，判断实数 $x$ 满足 $0 < x < 5$ 的正确写法是 <code>if (0 &lt; x &lt; 5)</code>。</li>
        <li>在 <code>if-else</code> 链（<code>if - else if - else</code>）中，一旦按顺序找到第一个为真的条件并执行其对应语句后，链中其余所有分支都会被跳过。</li>
      </ol>`,
      hintEn: String.raw`Check PPT Slides 485, 654, and 809!`,
      hintZh: String.raw`对照 PPT 第 485、654 与 809 行原文判断。`,
      answerShortEn: String.raw`1: False, 2: True, 3: False, 4: True`,
      answerShortZh: String.raw`1: False（假），2: True（真），3: False（假），4: True（真）`,
      solutionEn: String.raw`<ol>
        <li><strong>False:</strong> PPT Slide 654: <em>"The expression in the switch statement must evaluate to an integer result or a compilation error occurs."</em> Floating-point types are never allowed in <code>switch</code>.</li>
        <li><strong>True:</strong> PPT Slide 809: <em>"Since character data are always converted to their integer values in an expression, a switch statement can also be used to 'switch' based on the value of a character expression."</em></li>
        <li><strong>False:</strong> <code>0 &lt; x &lt; 5</code> evaluates <code>(0 &lt; x) &lt; 5</code>, which is either <code>0 &lt; 5</code> or <code>1 &lt; 5</code>—always true (<code>1</code>)! You must write <code>if (x &gt; 0 &amp;&amp; x &lt; 5)</code>.</li>
        <li><strong>True:</strong> PPT Slide 485: <em>"Each condition is evaluated in order, and if any condition is true the corresponding statement is executed and the remainder of the chain is terminated."</em></li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假）：</strong>PPT 第 654 行明确指出：<code>switch</code> 括号内的表达式必须求值为整数结果（Integer result），否则会发生编译错误，绝不支持 <code>float</code> 或 <code>double</code>。</li>
        <li><strong>True（真）：</strong>PPT 第 809 行：字符数据在表达式中总是转换为其整数编码值，因此完全可以对 <code>char</code> 变量使用 <code>switch</code>。</li>
        <li><strong>False（假）：</strong><code>0 &lt; x &lt; 5</code> 会先算左边的 <code>0 &lt; x</code>（得到 <code>0</code> 或 <code>1</code>），再与 <code>5</code> 比较，恒为真（<code>1</code>）！正确写法是 <code>if (x &gt; 0 &amp;&amp; x &lt; 5)</code>。</li>
        <li><strong>True（真）：</strong>PPT 第 485 行：<code>if-else</code> 链按顺序评估每个条件，一旦某个条件为真，执行对应语句后整条链的剩余部分立即终止跳过。</li>
      </ol>`
    },
    {
      id: "c-lang-ch4-q5",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Ch 4 Equivalent Logical Conditions & De Morgan's Law in C",
      sourceTagZh: "第四章：复合逻辑表达式等价变形（德摩根定律在 C 中的应用）",
      questionEn: String.raw`<p>Which of the following C conditions is logically equivalent to <code>!(score &gt;= 60 &amp;&amp; attendance &gt; 80)</code>?</p>
      <ol type="A">
        <li><code>score &lt; 60 &amp;&amp; attendance &lt;= 80</code></li>
        <li><code>score &lt;= 60 || attendance &lt; 80</code></li>
        <li><code>score &lt; 60 || attendance &lt;= 80</code></li>
        <li><code>!(score &gt;= 60) &amp;&amp; !(attendance &gt; 80)</code></li>
      </ol>`,
      questionZh: String.raw`<p>下列哪一个 C 语言条件表达式与 <code>!(score &gt;= 60 &amp;&amp; attendance &gt; 80)</code> 在逻辑上完全等价？</p>
      <ol type="A">
        <li><code>score &lt; 60 &amp;&amp; attendance &lt;= 80</code></li>
        <li><code>score &lt;= 60 || attendance &lt; 80</code></li>
        <li><code>score &lt; 60 || attendance &lt;= 80</code></li>
        <li><code>!(score &gt;= 60) &amp;&amp; !(attendance &gt; 80)</code></li>
      </ol>`,
      hintEn: String.raw`Apply De Morgan's Law: <code>!(A && B)</code> is <code>!A || !B</code>, and the negation of <code>>=</code> is <code><</code>, while the negation of <code>></code> is <code><=</code>!`,
      hintZh: String.raw`应用德摩根定律：<code>!(A && B)</code> 等价于 <code>!A || !B</code>；且 <code>>=</code> 的否定是 <code><</code>，<code>></code> 的否定是 <code><=</code>！`,
      answerShortEn: String.raw`C. score < 60 || attendance <= 80`,
      answerShortZh: String.raw`C. score < 60 || attendance <= 80`,
      solutionEn: String.raw`<p><strong>Answer: C.</strong> By De Morgan's Law, negating an AND (<code>&amp;&amp;</code>) turns it into an OR (<code>||</code>) of the negated parts:
      $$\neg(\text{score} \ge 60 \land \text{attendance} > 80) \iff (\text{score} < 60) \lor (\text{attendance} \le 80).$$</p>`,
      solutionZh: String.raw`<p><strong>解析：选 C。</strong>根据逻辑德摩根定律，对逻辑与（<code>&amp;&amp;</code>）取反等于对各分项取反后改用逻辑或（<code>||</code>）连接：<code>score &gt;= 60</code> 的反面是 <code>score &lt; 60</code>，<code>attendance &gt; 80</code> 的反面是 <code>attendance &lt;= 80</code>，故等价于 <code>score &lt; 60 || attendance &lt;= 80</code>。</p>`
    },
    {
      id: "c-lang-ch4-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Ch 4 Score to Letter Grade Converter (Both if-else Chain & switch)",
      sourceTagZh: "第四章经典必考编程题：百分制成绩转五级制（A/B/C/D/F）的 if-else 与 switch 双实现",
      questionEn: String.raw`<p>Write a C program that reads an integer exam score (0–100), validates that <code>0 &lt;= score &lt;= 100</code>, and prints the corresponding letter grade (<code>A</code> for 90–100, <code>B</code> for 80–89, <code>C</code> for 70–79, <code>D</code> for 60–69, <code>F</code> for 0–59) using:</p>
      <ol>
        <li>An <code>if - else if - else</code> chain;</li>
        <li>A <code>switch (score / 10)</code> statement utilizing integer division!</li>
      </ol>`,
      questionZh: String.raw`<p>编写一个 C 程序，读取 0–100 之间的整型考试分数 <code>score</code>（先进行输入合法性验证：若不在 $[0, 100]$ 内则报错退出），然后分别使用以下两种方式输出对应的五级制等级（90–100 为 <code>A</code>，80–89 为 <code>B</code>，70–79 为 <code>C</code>，60–69 为 <code>D</code>，0–59 为 <code>F</code>）：</p>
      <ol>
        <li>使用 <code>if - else if - else</code> 多路分支链；</li>
        <li>利用整数除法技巧 <code>switch (score / 10)</code> 实现！</li>
      </ol>`,
      hintEn: String.raw`When <code>score</code> is in 90..99, <code>score / 10</code> is <code>9</code>; when <code>score</code> is <code>100</code>, <code>score / 10</code> is <code>10</code>. Stack <code>case 10: case 9:</code>!`,
      hintZh: String.raw`当 <code>score</code> 为 90–99 时，<code>score / 10</code> 整除得 <code>9</code>；当 <code>score</code> 为 <code>100</code> 时得 <code>10</code>，因此将 <code>case 10: case 9:</code> 堆叠在一起即可！`,
      answerShortEn: String.raw`Check <code>score < 0 || score > 100</code> first, then use <code>else-if</code> or <code>switch(score / 10)</code> with <code>case 10: case 9:</code>.`,
      answerShortZh: String.raw`先校验 <code>score < 0 || score > 100</code>，再用 <code>else-if</code> 或 <code>switch(score / 10)</code> 配合 <code>case 10: case 9:</code>。`,
      solutionEn: String.raw`<pre class="code-snippet">/* Score (0-100) to Letter Grade (A/B/C/D/F): if-else chain &amp; switch(score/10) */
#include &lt;stdio.h&gt;

int main(void)
{
    int score;
    printf("Enter exam score (0-100): ");
    if (scanf("%d", &amp;score) != 1 || score &lt; 0 || score &gt; 100) {
        printf("Error: Score must be an integer between 0 and 100.\n");
        return 1;
    }

    /* Method 1: if-else chain */
    char grade1;
    if      (score &gt;= 90) grade1 = 'A';
    else if (score &gt;= 80) grade1 = 'B';
    else if (score &gt;= 70) grade1 = 'C';
    else if (score &gt;= 60) grade1 = 'D';
    else                  grade1 = 'F';

    /* Method 2: switch (score / 10) */
    char grade2;
    switch (score / 10) {
        case 10:
        case 9:  grade2 = 'A'; break;
        case 8:  grade2 = 'B'; break;
        case 7:  grade2 = 'C'; break;
        case 6:  grade2 = 'D'; break;
        default: grade2 = 'F'; break;
    }

    printf("Score %d -&gt; Grade (if-else): %c | Grade (switch): %c\n",
           score, grade1, grade2);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 百分制转五级制成绩 (A/B/C/D/F)：if-else 链与 switch(score / 10) 双实现 */
#include &lt;stdio.h&gt;

int main(void)
{
    int score;
    printf("Enter exam score (0-100): ");
    if (scanf("%d", &amp;score) != 1 || score &lt; 0 || score &gt; 100) {
        printf("Error: Score must be an integer between 0 and 100.\n");
        return 1;
    }

    /* 方法 1：使用 if-else 链（注意从高分到低分依次判断） */
    char grade1;
    if      (score &gt;= 90) grade1 = 'A';
    else if (score &gt;= 80) grade1 = 'B';
    else if (score &gt;= 70) grade1 = 'C';
    else if (score &gt;= 60) grade1 = 'D';
    else                  grade1 = 'F';

    /* 方法 2：利用整除十位数字 switch (score / 10) */
    char grade2;
    switch (score / 10) {
        case 10:
        case 9:  grade2 = 'A'; break;
        case 8:  grade2 = 'B'; break;
        case 7:  grade2 = 'C'; break;
        case 6:  grade2 = 'D'; break;
        default: grade2 = 'F'; break;
    }

    printf("Score %d -&gt; Grade (if-else): %c | Grade (switch): %c\n",
           score, grade1, grade2);
    return 0;
}</pre>`
    },
    {
      id: "c-lang-ch4-q7",
      type: "code",
      difficulty: "hard",
      sourceTagEn: "Ch 4 Quadratic Equation Solver with Discriminant Classification",
      sourceTagZh: "第四章综合编程：一元二次方程求根器（按判别式 Δ 分三类情况讨论）",
      questionEn: String.raw`<p>Write a defensive C program to solve the quadratic equation $ax^2 + bx + c = 0$ for user-entered coefficients $a, b, c$ ($a \neq 0$). Compute the discriminant $\Delta = b^2 - 4ac$ and use an <code>if - else if - else</code> chain to handle all three cases:</p>
      <ol>
        <li>$\Delta > 0$: Two distinct real roots $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$;</li>
        <li>$\Delta == 0$ (using <code>fabs(disc) &lt; 1e-9</code>): One repeated real root $x = -\frac{b}{2a}$;</li>
        <li>$\Delta < 0$: Two complex conjugate roots $\text{real} \pm \text{imag}\cdot i$, where $\text{real} = -\frac{b}{2a}$ and $\text{imag} = \frac{\sqrt{-\Delta}}{2a}$.</li>
      </ol>`,
      questionZh: String.raw`<p>编写一个具备防御性编程的 C 程序，求解一元二次方程 $ax^2 + bx + c = 0$。读取系数 $a, b, c$，首先验证 $a \neq 0$，随后计算判别式 $\Delta = b^2 - 4ac$，并用 <code>if - else if - else</code> 分支处理三种情况：</p>
      <ol>
        <li>$\Delta > 0$：输出两个不相等的实根 $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$；</li>
        <li>$\Delta = 0$（使用浮点误差容限 <code>fabs(disc) &lt; 1e-9</code>）：输出一个重根 $x = -\frac{b}{2a}$；</li>
        <li>$\Delta < 0$：利用 <code>sqrt(-disc)</code> 输出一对共轭复根 $\text{real} \pm \text{imag}\cdot i$。</li>
      </ol>`,
      hintEn: String.raw`Remember to parenthesize the denominator <code>2.0 * a</code> in <code>(-b + sqrt(disc)) / (2.0 * a)</code>!`,
      hintZh: String.raw`切记：求根公式分母 <code>2.0 * a</code> 必须整体加括号写成 <code>(-b + sqrt(disc)) / (2.0 * a)</code>！若漏写括号写成 <code>/ 2.0 * a</code> 会变成先除以 2 再乘以 <code>a</code>！`,
      answerShortEn: String.raw`Check <code>fabs(a) < 1e-9</code>, compute <code>disc = b*b - 4*a*c</code>, branch on <code>disc > 1e-9</code>, <code>fabs(disc) <= 1e-9</code>, and <code>disc < -1e-9</code>.`,
      answerShortZh: String.raw`先校验 <code>fabs(a) < 1e-9</code>，计算 <code>disc = b*b - 4*a*c</code>，再按判别式正、零、负三分支使用 <code>sqrt</code> 求根。`,
      solutionEn: String.raw`<pre class="code-snippet">/* Quadratic Equation Solver (ax^2 + bx + c = 0) with Defensive Programming */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double a, b, c, disc, r1, r2, realPart, imagPart;

    printf("Enter coefficients a, b, c: ");
    scanf("%lf %lf %lf", &amp;a, &amp;b, &amp;c);

    if (fabs(a) &lt; 1e-9) {
        printf("Error: Coefficient 'a' cannot be zero for a quadratic equation.\n");
        return 1;
    }

    disc = b * b - 4.0 * a * c;

    if (disc &gt; 1e-9) {
        r1 = (-b + sqrt(disc)) / (2.0 * a);
        r2 = (-b - sqrt(disc)) / (2.0 * a);
        printf("Two distinct real roots: x1 = %.4f, x2 = %.4f\n", r1, r2);
    } else if (fabs(disc) &lt;= 1e-9) {
        r1 = -b / (2.0 * a);
        printf("One repeated real root: x = %.4f\n", r1);
    } else {
        realPart = -b / (2.0 * a);
        imagPart = sqrt(-disc) / fabs(2.0 * a);
        printf("Two complex roots: %.4f + %.4fi and %.4f - %.4fi\n",
               realPart, imagPart, realPart, imagPart);
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 一元二次方程 ax^2 + bx + c = 0 防御性求根程序 */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double a, b, c, disc, r1, r2, realPart, imagPart;

    printf("Enter coefficients a, b, c: ");
    scanf("%lf %lf %lf", &amp;a, &amp;b, &amp;c);

    if (fabs(a) &lt; 1e-9) {
        printf("Error: Coefficient 'a' cannot be zero for a quadratic equation.\n");
        return 1;
    }

    disc = b * b - 4.0 * a * c;

    if (disc &gt; 1e-9) {
        r1 = (-b + sqrt(disc)) / (2.0 * a);
        r2 = (-b - sqrt(disc)) / (2.0 * a);
        printf("Two distinct real roots: x1 = %.4f, x2 = %.4f\n", r1, r2);
    } else if (fabs(disc) &lt;= 1e-9) {
        r1 = -b / (2.0 * a);
        printf("One repeated real root: x = %.4f\n", r1);
    } else {
        realPart = -b / (2.0 * a);
        imagPart = sqrt(-disc) / fabs(2.0 * a);
        printf("Two complex roots: %.4f + %.4fi and %.4f - %.4fi\n",
               realPart, imagPart, realPart, imagPart);
    }
    return 0;
}</pre>`
    }
  ]
};

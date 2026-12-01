/* Course: c-lang | ch03.js — registered via CourseHub.data("c-lang").ch3 */
CourseHub.data("c-lang").ch3 = {
  id: "ch3",
  number: "Chapter 3",
  titleEn: "Processing and Interactive Input",
  titleZh: "第三章：数据处理与交互式输入",
  subtitleEn: "Assignment & type conversions (implicit & explicit casts), compound assignments, accumulating sums & counting, prefix/postfix ++ and --, interactive input with scanf() & the phantom newline trap, &lt;math.h&gt; library functions, formatted output field widths & number bases, and #define symbolic constants.",
  subtitleZh: "赋值与右结合性、隐式转换与显式强制类型转换 (type)、复合赋值运算符、累加与计数、前缀/后缀自增自减、scanf() 交互输入与幽灵换行符陷阱、&lt;math.h&gt; 数学库函数、域宽修饰符与八/十六进制输出、#define 符号常量。",
  examWeight: "重中之重（自增自减求值、复合赋值、scanf %c 幽灵换行、域宽格式化与 #define 宏，约 15–20 分）",
  keyTakeaways: [
    {
      en: "The assignment operator `=` has lower precedence than arithmetic operators and associates right-to-left (`a = b = c = 25;`). Compound assignment `price *= rate + 1;` is equivalent to `price = price * (rate + 1);` (the entire RHS is parenthesized!).",
      zh: "赋值运算符 `=` 优先级低于所有算术运算符，且具有**从右向左（Right-to-left）**结合性（`a = b = c = 25;`）。复合赋值 `price *= rate + 1;` 等价于 `price = price * (rate + 1);`（右边的完整表达式自带隐式括号！）。"
    },
    {
      en: "Prefix increment `k = ++n;` increments `n` first, then assigns the new value to `k`. Postfix increment `k = n++;` assigns the old value of `n` to `k` first, then increments `n`.",
      zh: "前缀自增 `k = ++n;` 是“先自增 1，再赋新值”；后缀自增 `k = n++;` 是“先取旧值赋给 `k`，再将 `n` 自增 1”。切勿在同一表达式中对同一变量多次使用 `++`/`--`（如 `i = i++;` 属未定义行为）。"
    },
    {
      en: "`scanf()` takes destination pointers (use `&` for a scalar variable) and `%lf` (not `%f`) to read a `double`. Beware the Phantom Newline Trap: when `%c` follows previous input, it reads the leftover `'\\n'` (ASCII 10) from the keyboard buffer unless consumed appropriately; for a non-whitespace character, use `\" %c\"`, `\"%c%c\"`, or `getchar()`.",
      zh: "`scanf()` 必须在变量名前加取地址符 `&`，且读取 `double` 型变量必须使用 `%lf`（不能用 `%f`）。警惕**幽灵换行符陷阱（Phantom Newline）**：用 `%c` 读取字符时会把上一次按回车留在缓冲区里的 `'\\n'`（ASCII 码 10）直接读入！"
    },
    {
      en: "Field width `%10.3f` prints in a 10-character field (right-aligned by default) with 3 decimal places; `%-10d` left-justifies; `%+d` forces a `+`/`-` sign; `%#o` and `%#x` add `0` and `0x` prefixes for nonzero octal and hex values. `#define NAME value` is a preprocessor text substitution with NO `=` and NO `;`!",
      zh: "域宽说明符 `%10.3f` 表示总宽至少 10 列（默认右对齐）、保留 3 位小数；`-` 左对齐，`+` 强制显示正负号，`#` 为非零八进制（`%#o`）和非零十六进制（`%#x`）添加 `0` 和 `0x` 前缀。`#define NAME value` 是预处理器文本替换，绝不加 `=` 和 `;`！"
    }
  ],
  sections: [
    {
      id: "3.1",
      titleEn: "3.1 Assignment Statements, Type Conversions & Compound Assignment Operators",
      titleZh: "3.1 赋值语句、隐式/显式类型转换与复合赋值运算符",
      intuition: {
        en: String.raw`<p>In algebra, $x = x + 10$ is an impossible equation with no solution. In C, <code>sum = sum + 10;</code> is <strong>not an equation</strong>—it is a two-step action command: <strong>Step 1:</strong> Fetch the current value stored in <code>sum</code>, add <code>10</code> to it; <strong>Step 2:</strong> Overwrite the memory box <code>sum</code> with that newly computed value!</p>
        <p>Furthermore, because only a single modifiable variable (an <em>lvalue</em>) can serve as a target memory box, writing <code>amount + 1892 = 1000 + 10 * 5;</code> or <code>25 = length;</code> is an immediate compiler error.</p>`,
        zh: String.raw`<p>在代数学中，$x = x + 10$ 是无解的矛盾方程；但在 C 语言中，等号 <code>=</code> 绝不是数学上的“等于”，而是<strong>赋值运算符（Assignment Operator）</strong>！语句 <code>sum = sum + 10;</code> 分两步执行：<strong>第一步</strong>先取出当前 <code>sum</code> 中的旧值加上 <code>10</code>；<strong>第二步</strong>将算出的新值覆盖写回等号左边的变量 <code>sum</code> 中（原来的旧值被擦除覆盖，因为一个变量同一时刻只能存放一个值）。</p>
        <p>正因为等号左边必须是一个能存数据的内存变量盒子，像 <code>amount + 1892 = 1000 + 10 * 5;</code> 这样把表达式放在 <code>=</code> 左边的写法属于严重的语法错误！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 3.1 — Assignment Syntax, Sequential Execution & Right-to-Left Associativity (Program 3.1)",
          labelZh: "核心概念 3.1 —— 赋值语法、顺序执行与从右向左结合性（Program 3.1）",
          contentEn: String.raw`<ul>
            <li><strong>Syntax:</strong> <code>variable = operand;</code> where the operand on the right can be a constant, a variable, or any valid C expression.</li>
            <li><strong>Sequential Execution (No "Look Ahead"):</strong> The computer executes statements sequentially one at a time inside <code>main()</code> with no knowledge of future statements. All variables used on the right-hand side of <code>=</code> <strong>must be initialized before the expression is evaluated</strong>; otherwise the computer uses whatever random <em>garbage value</em> happens to occupy that memory space.</li>
            <li><strong>Precedence &amp; Right-to-Left Associativity:</strong> The assignment operator <code>=</code> has a <strong>lower precedence</strong> than all binary and unary arithmetic operators, and it has <strong>right-to-left associativity</strong>. Thus multiple assignments in one statement are evaluated from right to left:
              <pre class="code-snippet">a = b = c = 25;   /* Equivalent to: c = 25; then b = c; then a = b; */</pre>
            </li>
          </ul>
          <pre class="code-snippet">/* Program 3.1: Area of a rectangle */
#include &lt;stdio.h&gt;

int main(void)
{
    double length, width, area;

    length = 27.2;
    width  = 13.6;
    area   = length * width;

    printf("The length of the rectangle is %f\n", length);
    printf("The width of the rectangle is %f\n",  width);
    printf("The area of the rectangle is %f\n",   area); /* 369.920000 */
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>基本语法：</strong><code>variable = operand;</code>（读作“将右边的值赋给左边的变量 <code>variable</code>”）。等号左边<strong>只允许有一个变量</strong>，绝不允许是常量或算术表达式（如 <code>length + width = area;</code> 非法）。</li>
            <li><strong>顺序执行与“不向前看（No Look-Ahead）”原则：</strong>计算机从 <code>main</code> 开始逐条顺序执行语句，绝不会“往后偷看”你在后面某行才给变量赋值。因此在 <code>area = length * width;</code> 执行前，<code>length</code> 和 <code>width</code> 必须已被赋予初值（初始化 Initialized），否则将使用内存中残留的垃圾值！</li>
            <li><strong>最低优先级与从右向左结合性（Right-to-Left Associativity）：</strong>赋值号 <code>=</code> 的优先级低于第 2 章学过的所有算术运算符，且具有<strong>右结合性</strong>。因此连等赋值从最右边开始往左依次传递：
              <pre class="code-snippet">a = b = c = 25;   /* 等价于先执行 c = 25; 再执行 b = c; 最后 a = b; */</pre>
            </li>
          </ul>
          <pre class="code-snippet">/* Program 3.1: 计算矩形面积 */
#include &lt;stdio.h&gt;

int main(void)
{
    double length, width, area;

    length = 27.2;
    width  = 13.6;
    area   = length * width;

    printf("The length of the rectangle is %f\n", length);
    printf("The width of the rectangle is %f\n",  width);
    printf("The area of the rectangle is %f\n",   area); /* 输出 369.920000 */
    return 0;
}</pre>`
        },
        {
          type: "theorem",
          labelEn: "Concept 3.2 — Implicit Type Conversions, Explicit Casts (dataType) & Compound Assignments",
          labelZh: "核心概念 3.2 —— 隐式类型转换、显式强制类型转换 (Cast) 与复合赋值运算符",
          contentEn: String.raw`<p><strong>1. Implicit Type Conversions (Across <code>=</code>):</strong> When the data type of the expression on the right of <code>=</code> differs from the variable on the left, C automatically performs an <strong>implicit type conversion</strong>:</p>
          <ul>
            <li><code>double result = 4;</code> $\implies$ integer <code>4</code> is promoted to <code>4.0</code>.</li>
            <li><code>int answer = 2.764;</code> $\implies$ floating-point <code>2.764</code> is demoted (truncated) to integer <code>2</code>! (Converting from higher precision to lower precision may trigger a compiler warning.)</li>
          </ul>
          <p><strong>2. Explicit Type Conversions (The Cast Operator):</strong> The unary <strong>cast operator</strong> <code>(dataType) expression</code> forces the conversion of a value to another type for that evaluation:</p>
          <ul>
            <li>If <code>double sum = 19.87;</code>, then <code>(int) sum</code> evaluates to the truncated integer <code>19</code> (note: the value stored in <code>sum</code> itself remains <code>19.87</code>!).</li>
            <li>If <code>int total = 15, count = 2;</code>, then <code>(double) total / count</code> converts <code>total</code> to <code>15.0</code> first, yielding <code>7.5</code> instead of integer division <code>7</code>.</li>
          </ul>
          <p><strong>3. Compound Assignment Operators (<code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code>):</strong> Shorthand for updating a variable using its own current value (Program 3.2):</p>
          <ul>
            <li><code>sum += 10;</code> is equivalent to <code>sum = sum + 10;</code></li>
            <li><code>price *= rate;</code> is equivalent to <code>price = price * rate;</code></li>
            <li><strong>Crucial Precedence Rule (PPT Slide 239):</strong> The variable on the left is applied to the <em>complete expression</em> on the right! Thus:
              $$\mathtt{price\ *=\ rate + 1;} \quad \Longleftrightarrow \quad \mathtt{price\ =\ price * (rate + 1);}$$
              It is <strong>NOT</strong> <code>price = price * rate + 1;</code>!</li>
          </ul>`,
          contentZh: String.raw`<p><strong>1. 隐式类型转换（Implicit Type Conversion）：</strong>当赋值号 <code>=</code> 左右两侧类型不同时，编译器会自动以<strong>左边变量的类型为准</strong>进行转换：</p>
          <ul>
            <li><code>double result = 4;</code> $\implies$ 整数 <code>4</code> 自动提升为双精度 <code>4.0</code>。</li>
            <li><code>int answer = 2.764;</code> $\implies$ 高精度向低精度转换，小数部分被直接截断，<code>answer</code> 中存入整数 <code>2</code>（编译器通常会发出精度丢失警告）。</li>
          </ul>
          <p><strong>2. 显式类型转换 / 强制类型转换运算符（Explicit Type Conversion / Cast Operator）：</strong>使用一元运算符 <code>(dataType) expression</code> 强制将表达式的值临时转换为指定类型：</p>
          <ul>
            <li>若已声明 <code>double sum = 19.87;</code>，则 <code>(int) sum</code> 得到截断小数后的整数值 <code>19</code>（注意：变量 <code>sum</code> 本身在内存中的值仍为 <code>19.87</code>，并未改变）。</li>
            <li>注意 <code>(double)(15 / 2)</code> 与 <code>(double)15 / 2</code> 的区别：前者先算整除得 <code>7</code> 再转成 <code>7.0</code>；后者先将 <code>15</code> 强转为 <code>15.0</code> 再除以 <code>2</code> 得 <code>7.5</code>！</li>
          </ul>
          <p><strong>3. 五个复合赋值运算符（<code>+=</code>、<code>-=</code>、<code>*=</code>、<code>/=</code>、<code>%=</code>）：</strong></p>
          <ul>
            <li><code>sum += 10;</code> 等价于 <code>sum = sum + 10;</code></li>
            <li><strong>⚠️ 考场必考铁律（PPT 第 239–242 行）：</strong>复合赋值运算符左边的变量是与右边<strong>整个完整表达式（加上括号！）</strong>进行运算的！例如：
              $$\mathtt{price\ *=\ rate + 1;} \quad \Longleftrightarrow \quad \mathtt{price\ =\ price * (rate + 1);}$$
              绝不等于 <code>price = price * rate + 1;</code>！</li>
          </ul>`
        }
      ]
    },
    {
      id: "3.2",
      titleEn: "3.2 Accumulating Sums, Counting & 3.3 Increment (++) / Decrement (--) Operators",
      titleZh: "3.2 累加求和、计数语句与 3.3 自增（++）/ 自减（--）运算符",
      intuition: {
        en: String.raw`<p>How does a cash register add up items one by one? It clears the running total to $0$ first (<code>int sum = 0;</code>), and then each time a new item arrives, it adds the new price into the same box (<code>sum = sum + newValue;</code>). That pattern is called an <strong>accumulator</strong>.</p>
        <p>When the step size is a fixed constant (like adding $1$ to count how many items were scanned: <code>count = count + 1;</code>), C gives you the ultra-compact unary <strong>increment operator <code>++</code></strong> and <strong>decrement operator <code>--</code></strong>.</p>`,
        zh: String.raw`<p>收银机是如何把商品价格一件件加起来的？在扫第一件商品前，收银员必须先把屏幕清零（<strong>初始化 <code>int sum = 0;</code></strong>，清除内存中的垃圾值），随后每扫一件商品就执行一次 <code>sum = sum + newValue;</code>——这就是编程中最经典的<strong>累加器（Accumulator）</strong>模式。</p>
        <p>而当每次增加的是固定步长（特别是每次加 1 或减 1 的<strong>计数器 Counter</strong>：<code>count = count + 1;</code>）时，C 语言专门提供了单目<strong>自增运算符 <code>++</code></strong> 与<strong>自减运算符 <code>--</code></strong>。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 3.3 — Accumulating Statements vs Counting Statements (Program 3.3)",
          labelZh: "核心概念 3.3 —— 累加语句（Accumulating）与计数语句（Counting）（Program 3.3）",
          contentEn: String.raw`<ul>
            <li><strong>Accumulating Statement:</strong> <code>variable = variable + newValue;</code> (or <code>variable += newValue;</code>). The accumulator variable <strong>must be initialized to <code>0</code></strong> before adding the first number so that no garbage value invalidates the final total!</li>
            <li><strong>Counting Statement:</strong> <code>variable = variable + fixedNumber;</code> (e.g., <code>i = i + 1;</code>, <code>j = j + 2;</code>, <code>kk = kk + 3;</code>).</li>
          </ul>
          <pre class="code-snippet">/* Program 3.3: Accumulating a sum step by step */
#include &lt;stdio.h&gt;

int main(void)
{
    int sum = 0;   /* Initialize accumulator to 0 to clear garbage! */
    printf("The value of sum is initially set to %d.\n", sum);

    sum = sum + 96;
    printf("sum is now %d.\n", sum);   /* 96  */
    sum = sum + 70;
    printf("sum is now %d.\n", sum);   /* 166 */
    sum = sum + 85;
    printf("sum is now %d.\n", sum);   /* 251 */
    sum = sum + 60;
    printf("The final sum is %d.\n", sum); /* 311 */
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>累加语句（Accumulating Statement）：</strong>形如 <code>variable = variable + newValue;</code>。在使用累加器前，<strong>必须先将其初始化为 <code>0</code>（如 <code>sum = 0;</code>）</strong>以清除内存中原有的随机“垃圾值（Garbage value）”！</li>
            <li><strong>计数语句（Counting Statement）：</strong>形如 <code>variable = variable + fixedNumber;</code>（每次加上一个固定常数，如 <code>i = i + 1;</code>、<code>j = j + 2;</code>、<code>kk = kk + 3;</code>）。</li>
          </ul>
          <pre class="code-snippet">/* Program 3.3: 累加器分步求和演示 */
#include &lt;stdio.h&gt;

int main(void)
{
    int sum = 0;   /* 必须先初始化为 0 以清除内存垃圾值！ */
    printf("The value of sum is initially set to %d.\n", sum);

    sum = sum + 96;
    printf("sum is now %d.\n", sum);   /* 96  */
    sum = sum + 70;
    printf("sum is now %d.\n", sum);   /* 166 */
    sum = sum + 85;
    printf("sum is now %d.\n", sum);   /* 251 */
    sum = sum + 60;
    printf("The final sum is %d.\n", sum); /* 311 */
    return 0;
}</pre>`
        },
        {
          type: "theorem",
          labelEn: "Concept 3.4 — Prefix (++n / --n) vs Postfix (n++ / n--) Operators (Programs 3.4–3.5)",
          labelZh: "核心概念 3.4 —— 前缀（++n / --n）与后缀（n++ / n--）自增自减运算符精析",
          contentEn: String.raw`<p>When used as a standalone statement, <code>++n;</code> and <code>n++;</code> both simply add $1$ to <code>n</code> (and <code>--n;</code> / <code>n--;</code> both subtract $1$). However, when embedded inside a larger expression or assignment, <strong>prefix</strong> and <strong>postfix</strong> forms behave differently:</p>
          <ul>
            <li><strong>Prefix Form (<code>k = ++n;</code> or <code>k = --n;</code>) — "Change THEN Use":</strong>
              <pre class="code-snippet">n = n + 1;   /* 1. Increment n FIRST */
k = n;       /* 2. Assign the NEW value of n to k */</pre>
            </li>
            <li><strong>Postfix Form (<code>k = n++;</code> or <code>k = n--;</code>) — "Use THEN Change":</strong>
              <pre class="code-snippet">k = n;       /* 1. Assign the CURRENT (old) value of n to k FIRST */
n = n + 1;   /* 2. Increment n AFTERWARD */</pre>
            </li>
          </ul>
          <pre class="code-snippet">/* Program 3.5: Prefix (++n) vs Postfix (n++) */
#include &lt;stdio.h&gt;

int main(void)
{
    int n = 5, k;

    k = ++n;   /* Prefix:  n becomes 6 first, then k = 6 */
    printf("After k = ++n: k = %d, n = %d\n", k, n);

    n = 5;     /* Reset n to 5 */
    k = n++;   /* Postfix: k gets old value 5 first, then n becomes 6 */
    printf("After k = n++: k = %d, n = %d\n", k, n);
    return 0;
}</pre>`,
          contentZh: String.raw`<p>当单独作为一条语句使用时（如Program 3.4 中的 <code>++count;</code>），前缀 <code>++n</code> 与后缀 <code>n++</code> 效果完全相同（都是将变量加 1，且在早期 IBM PC 上 <code>count = count + 1;</code>、<code>count += 1;</code>、<code>++count;</code> 编译出的机器指令分别占 9、4、3 个字节，<code>++count</code> 最省空间且最快）。但当它们出现在赋值或复合表达式中时，执行顺序截然不同：</p>
          <ul>
            <li><strong>前缀形式（Prefix：<code>k = ++n;</code> 或 <code>k = --n;</code>）——“先变后用”：</strong>
              <pre class="code-snippet">n = n + 1;   /* 第 1 步：先把 n 的值加 1 */
k = n;       /* 第 2 步：把 n 的新值赋给 k */</pre>
            </li>
            <li><strong>后缀形式（Postfix：<code>k = n++;</code> 或 <code>k = n--;</code>）——“先用后变”：</strong>
              <pre class="code-snippet">k = n;       /* 第 1 步：先把 n 的当前旧值赋给 k */
n = n + 1;   /* 第 2 步：随后再把 n 的值加 1 */</pre>
            </li>
          </ul>
          <pre class="code-snippet">/* Program 3.5: 前缀 ++n 与后缀 n++ 的经典对比 */
#include &lt;stdio.h&gt;

int main(void)
{
    int n = 5, k;

    k = ++n;   /* 前缀：n 先变成 6，再赋给 k -> k = 6, n = 6 */
    printf("After k = ++n: k = %d, n = %d\n", k, n);

    n = 5;     /* 重置 n = 5 */
    k = n++;   /* 后缀：先把旧值 5 赋给 k，n 再变成 6 -> k = 5, n = 6 */
    printf("After k = n++: k = %d, n = %d\n", k, n);
    return 0;
}</pre>`,
          noteEn: String.raw`<strong>Unsequenced side effects:</strong> <code>i = i++;</code> and <code>y = n + ++n;</code> have undefined behavior in C. This is stronger than an unspecified result: no particular output is guaranteed. Merely mentioning a variable twice is not sufficient for UB; <code>i++ &amp;&amp; i</code>, for example, sequences the left operand before the right.`,
          noteZh: String.raw`<strong>未排序的副作用：</strong><code>i = i++;</code> 和 <code>y = n + ++n;</code> 在 C 中属于未定义行为，不能预测某个输出；这不只是“不同编译器可能算出不同结果”。同一变量出现两次不一定出错，例如 <code>i++ &amp;&amp; i</code> 的左操作数先于右操作数完成求值。`
        }
      ]
    },
    {
      id: "3.4",
      titleEn: "3.4 Interactive Input with scanf(), The Phantom Newline Trap & Input Validation",
      titleZh: "3.4 scanf() 交互式输入、幽灵换行符陷阱（Phantom Newline）与输入验证",
      intuition: {
        en: String.raw`<p>Programs without interactive input (like Programs 3.7–3.8) can only multiply the exact numbers hardcoded inside them and must be rewritten and recompiled for new data. <code>scanf()</code> pauses the program and reads live keyboard input directly into memory using the <strong>address operator <code>&amp;</code></strong>.</p>
        <p><strong>Why does <code>scanf("%c", &amp;skey);</code> mysteriously skip waiting for your second keystroke?</strong> Because when you typed <code>m</code> and pressed the <kbd>Enter</kbd> key for the first prompt, <em>two</em> characters went into the keyboard buffer: <code>'m'</code> (ASCII 109) and the newline <code>'\n'</code> (ASCII 10). The first <code>%c</code> took <code>'m'</code>, leaving the <strong>phantom newline character <code>'\n'</code></strong> sitting in the buffer waiting to be immediately swallowed by the second <code>%c</code>!</p>`,
        zh: String.raw`<p>如果把数据写死在源码里（如 Program 3.7–3.8），每次换一组数据都得重新修改源码并重新编译。<code>scanf()</code> 函数让程序在运行时暂停等待用户按键，并通过变量前面的<strong>取地址符 <code>&amp;</code></strong> 将输入值直接写入变量的内存单元。</p>
        <p><strong>⚠️ 第三章最著名的“幽灵换行符（The Phantom Newline Character）”之谜：</strong>为什么连续两次调用 <code>scanf("%c", ...)</code> 时，第二次输入会直接被跳过并输出 ASCII 码 <code>10</code>？因为当你输入字母 <code>m</code> 并按下回车键（Enter）时，键盘缓冲区（Buffer）里实际上存入了<strong>两个字符</strong>：<code>'m'</code>（ASCII 码 109）和回车换行符 <code>'\n'</code>（ASCII 码 10）。第一个 <code>%c</code> 读走了 <code>'m'</code>，而剩下的 <code>'\n'</code> 就像幽灵一样留在缓冲区里，被第二个 <code>%c</code> 瞬间当作合法字符读走了！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 3.5 — How scanf() Works: Prompts, Address Operator &, %lf for double & Mixed Scanning",
          labelZh: "核心概念 3.5 —— scanf() 工作机制：提示语、取地址符 &、double 必用 %lf 与多数据扫描",
          contentEn: String.raw`<ul>
            <li><strong>Prompts &amp; Pause State (Program 3.9):</strong> Always precede <code>scanf()</code> with a <code>printf()</code> <strong>prompt</strong> alerting the user what to type. When <code>scanf()</code> executes, it pauses the program until the user types data and presses <kbd>Enter</kbd>.</li>
            <li><strong>Control String &amp; Address List:</strong> <code>scanf("%f %f", &amp;num1, &amp;num2);</code> requires conversion specifiers in the control string (do NOT include descriptive message text inside <code>scanf</code>'s control string!) followed by the <strong>addresses</strong> (<code>&amp;num1, &amp;num2</code>) of the variables.</li>
            <li><strong>Crucial Specifier Difference (<code>float</code> vs <code>double</code>):</strong> While <code>printf()</code> allows <code>%f</code> for both <code>float</code> and <code>double</code>, <strong><code>scanf()</code> requires <code>%f</code> for <code>float</code> and <code>%lf</code> for <code>double</code></strong>! Using <code>%f</code> on a <code>double</code> in <code>scanf()</code> writes only 4 bytes into an 8-byte variable, corrupting it!</li>
            <li><strong>How <code>scanf()</code> Parses Mixed Input (PPT Slides 755–769):</strong> Suppose we call <code>scanf("%f %d %f", &amp;num1, &amp;num2, &amp;num3);</code> and the user types:
              <pre class="code-snippet">56   22.879   33.923</pre>
              <ol>
                <li><code>%f</code> reads <code>56</code>, converts it to <code>56.0</code>, and stores it in <code>num1</code>.</li>
                <li><code>%d</code> expects an integer: it reads <code>22</code> and stops at the decimal point <code>.</code> (because a decimal point cannot be part of an integer!), storing <code>22</code> in <code>num2</code>.</li>
                <li>The second <code>%f</code> continues immediately from the decimal point, reading <code>.879</code> (<code>0.879</code>) into <code>num3</code>!</li>
                <li><code>33.923</code> remains leftover in the input buffer for the next <code>scanf()</code> call.</li>
              </ol>
            </li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>输入提示（Prompt）与暂停等待（Program 3.9）：</strong>在调用 <code>scanf()</code> 前应先用 <code>printf()</code> 打印提示信息。遇到 <code>scanf()</code> 时程序暂停，直到用户输入足够的数据并按下回车键。</li>
            <li><strong>控制字符串与取地址符 <code>&amp;</code>：</strong><code>scanf()</code> 的控制字符串中通常<strong>只写格式转换控制符</strong>（切勿把提示文字写进 <code>scanf</code> 的双引号里！），后面跟各变量的地址（如 <code>&amp;num1, &amp;num2</code>）。对于数值型输入（<code>%d</code>, <code>%f</code>, <code>%lf</code>），控制串里的空格不影响输入，输入时多个数字之间只需用至少一个空白符（空格、Tab 或回车）隔开即可。</li>
            <li><strong>⚠️ <code>float</code> 与 <code>double</code> 在 <code>scanf()</code> 中的生死区别（PPT 第 738–740 行）：</strong>在 <code>printf()</code> 中打印 <code>double</code> 可以用 <code>%f</code>；但在 <strong><code>scanf()</code> 中读取 <code>double</code> 变量必须使用 <code>%lf</code></strong>（读取 <code>float</code> 用 <code>%f</code>）！</li>
            <li><strong>PPT 第 755–769 行经典案例——输入流扫描剖析：</strong>若执行 <code>scanf("%f %d %f", &amp;num1, &amp;num2, &amp;num3);</code>，用户输入：
              <pre class="code-snippet">56   22.879   33.923</pre>
              <ul>
                <li>第一个 <code>%f</code> 读入 <code>56</code> 并自动转为浮点数 <code>56.0</code> 存入 <code>num1</code>；</li>
                <li>中间的 <code>%d</code> 期待整数，它读完 <code>22</code> 后遇到小数点 <code>.</code> 立即停止（因为整数不含小数点），将 <code>22</code> 存入 <code>num2</code>；</li>
                <li>第三个 <code>%f</code> 紧接着从刚才停下的小数点处继续扫描，把 <code>.879</code>（即 <code>0.879</code>）存入 <code>num3</code>！</li>
                <li>剩下的 <code>33.923</code> 留在输入缓冲区中，等待后续的 <code>scanf()</code> 读取。</li>
              </ul>
            </li>
          </ul>`
        },
        {
          type: "warning",
          labelEn: "Concept 3.6 — Caution: The Phantom Newline Character (Programs 3.10–3.11) & Input Validation (Program 3.12)",
          labelZh: "核心概念 3.6 —— 幽灵换行符陷阱（Program 3.10–3.11）与用户输入验证（Program 3.12）",
          contentEn: String.raw`<p><strong>Why Spaces &amp; Newlines Matter for <code>%c</code>:</strong> Unlike <code>%d</code> and <code>%f</code> (which automatically skip leading whitespace), <strong><code>%c</code> reads the very next character in the buffer, including a space <code>' '</code> or newline <code>'\n'</code>!</strong></p>
          <ul>
            <li>If you call <code>scanf("%c%c%c", &amp;ch1, &amp;ch2, &amp;ch3);</code> and type <code>x y z</code>, then <code>ch1 = 'x'</code>, <code>ch2 = ' '</code> (blank space!), and <code>ch3 = 'y'</code>.</li>
            <li>If you instead use <code>scanf("%c %c %c", &amp;ch1, &amp;ch2, &amp;ch3);</code>, the spaces in the format string tell <code>scanf</code> to skip whitespace between the three characters.</li>
          </ul>
          <pre class="code-snippet">/* Program 3.10 (BUGGY): The Phantom Newline Character */
#include &lt;stdio.h&gt;

int main(void)
{
    char fkey, skey;
    printf("Type in a character: ");
    scanf("%c", &amp;fkey);   /* User types 'm' and presses ENTER ('\n', ASCII 10) */
    printf("The keystroke just accepted is %d\n", fkey); /* Prints 109 ('m') */

    printf("Type in another character: ");
    scanf("%c", &amp;skey);   /* Immediately reads leftover '\n' (10) from buffer! */
    printf("The keystroke just accepted is %d\n", skey); /* Prints 10! */
    return 0;
}</pre>
          <p><strong>Three Ways to Fix the Phantom Newline Trap:</strong></p>
          <ol>
            <li><strong>Textbook Program 3.11 Method:</strong> Absorb the <kbd>Enter</kbd> key into a dummy character variable: <code>scanf("%c%c", &amp;fkey, &amp;skey);</code> before reading the next character into <code>skey</code>.</li>
            <li><strong>Leading Space in Format String:</strong> Write <code>scanf(" %c", &amp;skey);</code> (a space before <code>%c</code> skips all leading whitespace including <code>'\n'</code>).</li>
            <li><strong>Call <code>getchar()</code>:</strong> Call <code>getchar();</code> after the first <code>scanf</code> to consume the newline character from the buffer.</li>
          </ol>
          <p><strong>User-Input Validation (Program 3.12):</strong> If <code>scanf("%d %d %d", &amp;n1, &amp;n2, &amp;n3)</code> is given <code>10 20.68 20</code>, <code>n2</code> gets <code>20</code> and the third <code>%d</code> fails on <code>.68</code>, leaving <code>n3</code> with a garbage value (<code>-858993460</code>)! Robust programs validate user input during or immediately after entry (e.g., checking the return value of <code>scanf</code>, which returns the number of successfully matched items).</p>`,
          contentZh: String.raw`<p><strong>为什么空格和回车会影响 <code>%c</code>：</strong>数值格式符（<code>%d</code>、<code>%f</code>、<code>%lf</code>）会自动跳过前导空白符（空格、Tab、回车）；但 <strong><code>%c</code> 不会跳过任何空白符，它会把空格 <code>' '</code>（ASCII 32）和回车换行符 <code>'\n'</code>（ASCII 10）当作普通字符直接读入！</strong></p>
          <ul>
            <li>对于 <code>scanf("%c%c%c", &amp;ch1, &amp;ch2, &amp;ch3);</code>，若输入 <code>x y z</code>，则 <code>ch1</code> 为 <code>'x'</code>，<strong><code>ch2</code> 为空格 <code>' '</code></strong>，<code>ch3</code> 为 <code>'y'</code>！</li>
            <li>若改为 <code>scanf("%c %c %c", &amp;ch1, &amp;ch2, &amp;ch3);</code>，格式串中的空格会指示 <code>scanf</code> 跳过字符间的空白符。</li>
          </ul>
          <pre class="code-snippet">/* Program 3.11: 教材消除幽灵换行符的标准解法 */
#include &lt;stdio.h&gt;

int main(void)
{
    char fkey, skey;
    printf("Type in a character: ");
    /* 第一个 %c 读入字符 'm'，第二个 %c 把回车键 '\n' 吸收进 skey 丢弃 */
    scanf("%c%c", &amp;fkey, &amp;skey);
    printf("The keystroke just accepted is %d\n", fkey); /* 输出 109 */

    printf("Type in another character: ");
    scanf("%c", &amp;skey); /* 此时缓冲区已清空，正常等待用户输入 'b' */
    printf("The keystroke just accepted is %d\n", skey); /* 输出 98 */
    return 0;
}</pre>
          <p><strong>消除幽灵换行符的三种常用方法：</strong>① 教材 Program 3.11 法：用 <code>scanf("%c%c", &amp;fkey, &amp;skey);</code> 先把回车读进临时字符变量；② 在 <code>%c</code> 前加一个空格：<code>scanf(" %c", &amp;skey);</code>（最简便，自动跳过所有空白符和回车）；③ 在两次输入之间调用 <code>getchar();</code> 吃掉回车符。</p>`
        }
      ]
    },
    {
      id: "3.5",
      titleEn: "3.5 Mathematical Library Functions (&lt;math.h&gt;)",
      titleZh: "3.5 数学标准库函数（&lt;math.h&gt;）",
      intuition: {
        en: String.raw`<p>Think of standard library functions in <code>&lt;math.h&gt;</code> as pre-tested "black boxes": you pass floating-point arguments into the box, and it returns a <code>double</code>-precision result. Remember to place <code>#include &lt;math.h&gt;</code> at the top of your file!</p>`,
        zh: String.raw`<p>把 <code>&lt;math.h&gt;</code> 头文件中的数学库函数看作已经封装好的“黑盒（Black box）”：你把浮点参数传进去，它就会自动算出并返回<strong>双精度（<code>double</code>）</strong>结果。使用任何数学函数前，必须在文件顶部写上 <code>#include &lt;math.h&gt;</code>！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 3.7 — Standard <math.h> Functions & Step-by-Step Evaluation",
          labelZh: "核心概念 3.7 —— 常用 <math.h> 数学函数表与复合表达式求值",
          contentEn: String.raw`<p>To use mathematical functions, include <code>#include &lt;math.h&gt;</code>. The functions listed below take floating-point (<code>double</code>) arguments and return a <strong><code>double</code></strong> value:</p>
          <ul>
            <li><code>sqrt(x)</code> — Square root $\sqrt{x}$ (requires $x \ge 0.0$)</li>
            <li><code>pow(x, y)</code> — Power $x^y$ ($x$ raised to the power $y$)</li>
            <li><code>exp(x)</code> — Natural exponential $e^x$</li>
            <li><code>log(x)</code> — Natural logarithm $\ln(x)$ (base $e$, $x > 0$)</li>
            <li><code>log10(x)</code> — Common logarithm $\log_{10}(x)$ (base $10$, $x > 0$)</li>
            <li><code>fabs(x)</code> — Floating-point absolute value $|x|$ ( whereas <code>abs(n)</code> in <code>&lt;stdlib.h&gt;</code> is for <code>int</code>)</li>
            <li><code>sin(x)</code>, <code>cos(x)</code>, <code>tan(x)</code> — Trigonometric functions (angle $x$ MUST be in <strong>radians</strong>, not degrees!)</li>
          </ul>
          <pre class="code-snippet">/* PPT Slide 526 &amp; 538: Step-by-step math expression &amp; Free-fall time */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    /* Evaluate: 3.0 * sqrt(5 * 33 - 13.91) / 5
     *   = 3.0 * sqrt(165 - 13.91) / 5
     *   = 3.0 * sqrt(151.09) / 5
     *   = 3.0 * 12.291867 / 5 = 7.375120
     */
    double val = 3.0 * sqrt(5 * 33 - 13.91) / 5;

    /* Ball dropped from an 800-foot tower (g = 32.2 ft/sec^2):
     * time = sqrt(2 * distance / g)
     */
    double height = 800.0, g = 32.2;
    double time = sqrt(2.0 * height / g);

    printf("Expression value = %f\n", val);
    printf("Time to hit ground = %.2f seconds\n", time); /* 7.05 seconds */
    return 0;
}</pre>`,
          contentZh: String.raw`<p>使用数学库函数必须在源文件顶部包含头文件 <code>#include &lt;math.h&gt;</code>。表中下列函数接收 <code>double</code> 参数并返回 <code>double</code>；<code>&lt;math.h&gt;</code> 也包含其他签名的函数：</p>
          <ul>
            <li><code>sqrt(x)</code> —— 计算平方根 $\sqrt{x}$（要求 $x \ge 0.0$；PPT 强调向 <code>sqrt</code> 传浮点值）</li>
            <li><code>pow(x, y)</code> —— 计算幂 $x^y$（底数 $x$ 的 $y$ 次方）</li>
            <li><code>exp(x)</code> —— 计算自然指数 $e^x$</li>
            <li><code>log(x)</code> —— 计算自然对数 $\ln(x)$（以 $e$ 为底，$x > 0$）</li>
            <li><code>log10(x)</code> —— 计算常用对数 $\log_{10}(x)$（以 $10$ 为底，$x > 0$）</li>
            <li><code>fabs(x)</code> —— 计算浮点数绝对值 $|x|$（注意整型绝对值用 <code>abs(n)</code>，浮点绝对值必用 <code>fabs(x)</code>！）</li>
            <li><code>sin(x)</code>, <code>cos(x)</code>, <code>tan(x)</code> —— 三角函数（<strong>注意参数 $x$ 的单位必须是弧度 Radians，不能直接传角度！</strong>若角度为 $d^\circ$，需先乘以 $\pi / 180.0$）。</li>
          </ul>
          <pre class="code-snippet">/* PPT 第 526 与 538 行经典例题：数学表达式求值与 800 英尺高塔自由落体时间 */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    /* 分步求值: 3.0 * sqrt(5 * 33 - 13.91) / 5
     * = 3.0 * sqrt(165 - 13.91) / 5
     * = 3.0 * sqrt(151.09) / 5 = 3.0 * 12.291867 / 5 = 7.375120
     */
    double val = 3.0 * sqrt(5 * 33 - 13.91) / 5;

    /* 800 英尺高塔自由落体公式: time = sqrt(2 * distance / g), g = 32.2 */
    double height = 800.0, g = 32.2;
    double time = sqrt(2.0 * height / g);

    printf("Expression value = %f\n", val);
    printf("Time to hit ground = %.2f seconds\n", time); /* 7.05 秒 */
    return 0;
}</pre>`
        }
      ]
    },
    {
      id: "3.6",
      titleEn: "3.6 Formatted Output: Field Widths, Modifiers & Number Bases",
      titleZh: "3.6 格式化输出：域宽说明符、格式修饰符与八/十六进制表示",
      intuition: {
        en: String.raw`<p>Without field width specifiers, printing <code>6</code>, <code>18</code>, and <code>124</code> on separate lines left-aligns their first digits so the ones, tens, and hundreds columns are crooked (Program 3.13). Writing <code>%3d</code> reserves a 3-character box and right-aligns every number neatly! For floating-point numbers, <code>%10.3f</code> reserves 10 total characters (including the decimal point <code>.</code> and any sign) with 3 digits after the decimal point.</p>`,
        zh: String.raw`<p>如果不指定域宽（Program 3.13），直接用 <code>%d</code> 打印多行数字时，每行都顶格输出，个位、十位、百位根本无法对齐。加上域宽说明符 <code>%3d</code>（Program 3.14）后，<code>printf</code> 会为每个数字分配至少 3 个字符宽度的格子并<strong>默认右对齐</strong>！对于浮点数，<code>%10.3f</code> 表示总宽度占 10 列（<strong>小数点 <code>.</code> 本身也占 1 列！</strong>），其中小数点右侧保留 3 位小数。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 3.8 — Field Width Specifiers (%w.pf) & Format Modifiers (-, +, #, 0) (Programs 3.13–3.14)",
          labelZh: "核心概念 3.8 —— 域宽说明符（%w.pf）与格式修饰符（-、+、#、0）（Program 3.13–3.14）",
          contentEn: String.raw`<ul>
            <li><strong>Integer Field Width (<code>%wd</code>):</strong> <code>printf("%3d", 6);</code> prints <code>␣␣6</code> (2 leading spaces + <code>6</code>, right-justified in a 3-column field). If the number requires more columns than $w$ (e.g., <code>printf("%2d", 124);</code>), C automatically expands the field so no digits are lost.</li>
            <li><strong>Floating-Point Field Width &amp; Precision (<code>%w.pf</code>):</strong> <code>w</code> is the <em>total</em> minimum field width (including sign, digits before <code>.</code>, the decimal point <code>.</code> itself, and digits after <code>.</code>), and <code>p</code> is the number of decimal places (rounded).
              <ul>
                <li>Example (PPT Slide 975): <code>printf("|%10.3f|", 25.67);</code> prints <code>|␣␣␣␣25.670|</code> (4 leading spaces + 6 characters <code>25.670</code> = 10 total columns).</li>
              </ul>
            </li>
            <li><strong>Format Modifiers (Flags placed immediately after <code>%</code>):</strong>
              <ul>
                <li><code>-</code> (Left Justification): <code>printf("|%-10d|", 59);</code> prints <code>|59␣␣␣␣␣␣␣␣|</code> (59 followed by 8 trailing spaces).</li>
                <li><code>+</code> (Explicit Sign Display): Forces both <code>+</code> and <code>-</code> signs to be displayed: <code>printf("|%+10d|", 59);</code> prints <code>|␣␣␣␣␣␣␣+59|</code>.</li>
                <li>Flags can be combined in any order: <code>%-+10d</code> or <code>%+-10d</code> prints <code>|+59␣␣␣␣␣␣␣|</code>.</li>
              </ul>
            </li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>整型域宽（<code>%wd</code>）：</strong><code>printf("The sum of %3d and %4d is %5d.", 6, 15, 21);</code> 会在数字左侧补空格以实现右对齐（分别为 <code>␣␣6</code>、<code>␣␣15</code>、<code>␣␣␣21</code>）。若实际数字位数超过域宽 $w$，则按实际位数完整输出，绝不截断整数。</li>
            <li><strong>浮点型域宽与精度（<code>%w.pf</code>）：</strong><code>w</code> 表示<strong>总域宽</strong>（包含正负号、整数部分、<strong>小数点占的 1 位</strong>以及小数部分），<code>p</code> 表示小数点后保留的位数（不足补 0，多余四舍五入）。
              <ul>
                <li><strong>PPT 第 975 行必考经典例题：</strong><code>printf("|%10.3f|", 25.67);</code> 的输出为 <code>|␣␣␣␣25.670|</code>（小数保留 3 位变成 <code>25.670</code> 共 6 个字符，总宽 10 列，故左侧补 $10 - 6 = 4$ 个空格！）。</li>
              </ul>
            </li>
            <li><strong>格式修饰符（Format Modifiers，紧跟在 <code>%</code> 之后）：</strong>
              <ul>
                <li><code>-</code>（左对齐 Left Justification）：<code>printf("|%-10d|", 59);</code> 输出 <code>|59␣␣␣␣␣␣␣␣|</code>（右侧补 8 个空格）。</li>
                <li><code>+</code>（显式输出正负号 Explicit Sign）：<code>printf("|%+10d|", 59);</code> 输出 <code>|␣␣␣␣␣␣␣+59|</code>（左侧 7 个空格 + <code>+59</code>）。</li>
                <li>修饰符可任意组合（顺序不限）：<code>%-+10d</code> 与 <code>%+-10d</code> 完全等价，输出 <code>|+59␣␣␣␣␣␣␣|</code>。</li>
              </ul>
            </li>
          </ul>`
        },
        {
          type: "theorem",
          labelEn: "Concept 3.9 — Octal (0...) & Hexadecimal (0x...) Constants and the # Modifier (Programs 3.15–3.16)",
          labelZh: "核心概念 3.9 —— 八进制（0 开头）与十六进制（0x 开头）整型常量及 # 修饰符（Program 3.15–3.16）",
          contentEn: String.raw`<ul>
            <li><strong>Integer Constants in Different Bases in C Source Code:</strong>
              <ul>
                <li><strong>Decimal (Base 10):</strong> Starts with a non-zero digit (e.g., <code>15</code>, <code>21</code>, <code>55</code>).</li>
                <li><strong>Octal (Base 8):</strong> Must have a <strong>leading zero <code>0</code></strong> (e.g., <code>025</code> $= 2 \times 8^1 + 5 \times 8^0 = 21_{10}$).</li>
                <li><strong>Hexadecimal (Base 16):</strong> Denoted with a <strong>leading <code>0x</code> or <code>0X</code></strong> (e.g., <code>0x37</code> $= 3 \times 16^1 + 7 \times 16^0 = 55_{10}$).</li>
              </ul>
            </li>
            <li><strong>Displaying Bases &amp; the <code>#</code> Format Modifier:</strong>
              <ul>
                <li><code>%d</code> prints base 10; <code>%o</code> prints octal without leading <code>0</code>; <code>%x</code> prints hex without leading <code>0x</code>.</li>
                <li>Adding the <code>#</code> modifier (<strong><code>%#o</code></strong> and <strong><code>%#x</code></strong>) requests octal alternate form and a <code>0x</code> prefix for a nonzero hexadecimal value. Zero prints as <code>0</code>, not <code>00</code> or <code>0x0</code>.</li>
              </ul>
            </li>
          </ul>
          <pre class="code-snippet">/* Programs 3.15 &amp; 3.16: Octal and Hexadecimal literals and # modifier */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("Decimal 15: dec=%d, oct=%o, hex=%x\n", 15, 15, 15);
    /* Prints: Decimal 15: dec=15, oct=17, hex=f */

    printf("The decimal value of octal 025 is %d.\n", 025);      /* 21 */
    printf("The decimal value of hex 0x37 is %d.\n", 0x37);      /* 55 */
    printf("The octal value of decimal 21 is %#o.\n", 21);       /* 025 */
    printf("The hexadecimal value of decimal 55 is %#x.\n", 55); /* 0x37 */
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>C 语言源码中三种进制整常量的书写前缀（PPT 第 1050–1068 行）：</strong>
              <ul>
                <li><strong>十进制（Decimal, Base 10）：</strong>非零数字开头（如 <code>15</code>、<code>21</code>、<code>55</code>）。</li>
                <li><strong>八进制（Octal, Base 8）：</strong>必须以<strong>数字零 <code>0</code> 开头</strong>！例如 <code>025</code> 表示八进制数：$2 \times 8^1 + 5 \times 8^0 = 21_{10}$。（⚠️ 千万别给十进制数随便加前导 0，写 <code>025</code> 就变成 21 了！）</li>
                <li><strong>十六进制（Hexadecimal, Base 16）：</strong>以 <strong><code>0x</code> 或 <code>0X</code> 开头</strong>！例如 <code>0x37</code> 表示十六进制数：$3 \times 16^1 + 7 \times 16^0 = 55_{10}$。</li>
              </ul>
            </li>
            <li><strong>进制输出与 <code>#</code> 格式修饰符：</strong>
              <ul>
                <li><code>%o</code> 与 <code>%x</code> 默认只输出八进制和十六进制数字本身（如 <code>21</code> 用 <code>%o</code> 输出 <code>25</code>；<code>55</code> 用 <code>%x</code> 输出 <code>37</code>）。</li>
                <li>若要使用替代形式，可在 <code>%</code> 后加上 <code>#</code> 标志（<code>%#o</code>、<code>%#x</code> 或 <code>%#X</code>）：非零八进制数会自动带前导 <code>0</code>，非零十六进制数会带 <code>0x</code> 或 <code>0X</code> 前缀；当数值为零时输出 <code>0</code>，而非 <code>00</code> 或 <code>0x0</code>。</li>
              </ul>
            </li>
          </ul>
          <pre class="code-snippet">/* Program 3.15 与 3.16: 八进制、十六进制常量与 %#o, %#x 修饰符 */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("Decimal 15: dec=%d, oct=%o, hex=%x\n", 15, 15, 15);
    /* 输出: Decimal 15: dec=15, oct=17, hex=f */

    printf("The decimal value of 025 is %d.\n", 025);            /* 21 */
    printf("The decimal value of 0x37 is %d.\n", 0x37);          /* 55 */
    printf("The octal value of decimal 21 is %#o.\n", 21);       /* 025 */
    printf("The hexadecimal value of decimal 55 is %#x.\n", 55); /* 0x37 */
    return 0;
}</pre>`
        }
      ]
    },
    {
      id: "3.7",
      titleEn: "3.7 #define Symbolic Constants & Chapter 3 Common Errors",
      titleZh: "3.7 #define 符号常量（消除魔术数字）与第三章常见错误",
      intuition: {
        en: String.raw`<p>When literal numbers like <code>0.05</code> or <code>3.1416</code> are scattered in 20 places across a program, programmers call them <strong>magic numbers</strong>. If the tax rate changes from <code>0.05</code> to <code>0.06</code>, hunting down every <code>0.05</code> is tedious and error-prone. By writing <code>#define SALESTAX 0.05</code> at the top of the file, the C preprocessor replaces every occurrence of <code>SALESTAX</code> with <code>0.05</code> before compilation—and updating it later requires editing only one line!</p>`,
        zh: String.raw`<p>在程序中到处硬编码出现的字面常数（如税率 <code>0.05</code>、圆周率 <code>3.1416</code>）被程序员称为<strong>魔术数字（Magic numbers）</strong>。一旦税率调整，人工去改几十处数字极易漏改出错。使用预处理命令 <code>#define SALESTAX 0.05</code> 将常数绑定到一个全大写的<strong>符号常量（Symbolic constant）</strong>后，以后只需修改顶部这一行即可全局生效！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 3.10 — #define Equivalence Statements & Sales Tax Program 3.18",
          labelZh: "核心概念 3.10 —— #define 符号常量（具名常量）与销售税程序 Program 3.18",
          contentEn: String.raw`<ul>
            <li><strong>Syntax:</strong> <code>#define NAME value</code> (also called a <code>#define</code> or <em>equivalence statement</em>; <code>NAME</code> is called a <strong>symbolic name</strong>, <strong>named constant</strong>, or <strong>symbolic constant</strong>).</li>
            <li><strong>Three Strict Rules for <code>#define</code>:</strong>
              <ol>
                <li><strong>NO equal sign <code>=</code></strong> between the name and value (writing <code>#define PI = 3.1416</code> substitutes <code>= 3.1416</code> into your formulas, causing syntax errors!).</li>
                <li><strong>NO semicolon <code>;</code></strong> at the end of the line (because <code>#define</code> is handled by the C preprocessor, not the compiler!).</li>
                <li><strong>Cannot be reassigned later:</strong> Writing <code>SALESTAX = 0.06;</code> inside <code>main()</code> is illegal because the preprocessor turns it into <code>0.05 = 0.06;</code>!</li>
              </ol>
            </li>
          </ul>
          <pre class="code-snippet">/* Program 3.18: Using #define symbolic constant for sales tax */
#define SALESTAX 0.05
#include &lt;stdio.h&gt;

int main(void)
{
    float amount, taxes, total;

    printf("Enter the amount purchased: ");
    scanf("%f", &amp;amount);

    taxes = SALESTAX * amount;
    total = amount + taxes;

    printf("The sales tax is $%4.2f\n", taxes);
    printf("The total bill is $%5.2f\n", total);
    return 0;
}
/* Sample run: Enter 36.00 -> tax is $1.80, total bill is $37.80 */</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>语法格式：</strong><code>#define 符号常量名 替换值</code>（如 <code>#define SALESTAX 0.05</code>、<code>#define PI 3.1416</code>）。按惯例符号常量名全部使用<strong>大写字母</strong>，以便与普通变量区分。<code>#define</code> 与 <code>#include</code> 可以任意穿插放在文件顶部。</li>
            <li><strong><code>#define</code> 的三条铁律（PPT 第 1226–1274 行必考）：</strong>
              <ol>
                <li><strong>绝不加等号 <code>=</code>：</strong>不能写成 <code>#define SALESTAX = 0.05</code>，否则预处理器会把 <code>= 0.05</code> 原样替换进算式！</li>
                <li><strong>末尾绝不加分号 <code>;</code>：</strong>因为 <code>#</code> 开头的是发给 C 预处理器（Preprocessor）的指令，不是 C 编译器语句。</li>
                <li><strong>不可在程序中被重新赋值：</strong>在程序中写 <code>SALESTAX = 0.06;</code> 是非法的，因为预处理器替换后等价于荒谬的 <code>0.05 = 0.06;</code>！</li>
              </ol>
            </li>
          </ul>
          <pre class="code-snippet">/* Program 3.18: 使用 #define 符号常量计算销售税与总账单 */
#define SALESTAX 0.05
#include &lt;stdio.h&gt;

int main(void)
{
    float amount, taxes, total;

    printf("Enter the amount purchased: ");
    scanf("%f", &amp;amount);

    taxes = SALESTAX * amount;
    total = amount + taxes;

    printf("The sales tax is $%4.2f\n", taxes);
    printf("The total bill is $%5.2f\n", total);
    return 0;
}
/* 测试运行: 输入 36.00 -> 输出税款 $1.80，总账单 $37.80 */</pre>`,
          noteEn: String.raw`<strong>Chapter 3 Common Programming Errors Summary (PPT Slides 1261–1277):</strong> (1) Using uninitialized variables; (2) Forgetting <code>&amp;</code> in <code>scanf()</code>; (3) Using wrong specifier in <code>scanf()</code> (e.g., <code>%f</code> instead of <code>%lf</code> for <code>double</code>); (4) Putting prompt messages inside <code>scanf()</code>'s control string; (5) Ending <code>#define</code> with <code>;</code> or putting <code>=</code> in <code>#define</code>; (6) Applying <code>++</code>/<code>--</code> to a variable appearing more than once in the same expression.`,
          noteZh: String.raw`<strong>第三章常见编程错误汇总（PPT 第 1261–1277 行）：</strong>① 变量未初始化就使用；② <code>scanf()</code> 中漏写取地址符 <code>&amp;</code>；③ <code>scanf()</code> 格式控制符与变量类型不匹配（如 <code>double</code> 误用 <code>%f</code>）；④ 在 <code>scanf()</code> 控制串中夹带提示消息文字；⑤ 在 <code>#define</code> 中错误添加等号 <code>=</code> 或末尾分号 <code>;</code>；⑥ 对同一表达式中出现多次的变量使用 <code>++</code> 或 <code>--</code>。`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "c-ch3-ex1",
      sourceEn: "Lab Sheet 03 — Task 1: Triangle Perimeter & Area using Heron's Formula",
      sourceZh: "实验单 03（Lab Sheet 03）任务 1：使用海伦公式（Heron's Formula）计算三角形周长与面积",
      questionEn: String.raw`<p>Write a complete interactive C program that prompts the user to enter the three side lengths $a, b, c$ of a triangle, and calculates and displays:</p>
      <ol>
        <li>The <strong>perimeter</strong> $P = a + b + c$</li>
        <li>The <strong>semi-perimeter</strong> $s = \frac{a + b + c}{2}$</li>
        <li>The <strong>area</strong> using Heron's Formula: $\text{Area} = \sqrt{s(s - a)(s - b)(s - c)}$ (using <code>sqrt()</code> from <code>&lt;math.h&gt;</code>)</li>
      </ol>
      <p>Format all output values to 2 decimal places. Test with $a = 3.0, b = 4.0, c = 5.0$.</p>`,
      questionZh: String.raw`<p>编写一个完整的交互式 C 程序（Lab 03 任务 1），提示用户输入三角形的三条边长 $a, b, c$，计算并输出（保留 2 位小数）：</p>
      <ol>
        <li>三角形的<strong>周长（Perimeter）</strong>：$P = a + b + c$</li>
        <li><strong>半周长（Semi-perimeter）</strong>：$s = \frac{a + b + c}{2}$</li>
        <li>使用<strong>海伦公式（Heron's Formula）</strong>及 <code>&lt;math.h&gt;</code> 中的 <code>sqrt()</code> 计算<strong>面积（Area）</strong>：
          $$\text{Area} = \sqrt{s(s - a)(s - b)(s - c)}$$</li>
      </ol>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Lab 03 Task 1: Triangle Perimeter &amp; Area via Heron's Formula */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double a, b, c, perimeter, s, area;

    printf("Enter the three sides of the triangle (a b c): ");
    scanf("%lf %lf %lf", &amp;a, &amp;b, &amp;c);

    perimeter = a + b + c;
    s = perimeter / 2.0;
    area = sqrt(s * (s - a) * (s - b) * (s - c));

    printf("Perimeter = %.2f\n", perimeter);
    printf("Area      = %.2f\n", area);
    return 0;
}
/* Test Run: Input: 3 4 5 -> Perimeter = 12.00, Area = 6.00 */</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Lab 03 任务 1: 海伦公式计算三角形周长与面积 */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double a, b, c, perimeter, s, area;

    printf("Enter the three sides of the triangle (a b c): ");
    scanf("%lf %lf %lf", &amp;a, &amp;b, &amp;c);

    perimeter = a + b + c;
    s = perimeter / 2.0;
    area = sqrt(s * (s - a) * (s - b) * (s - c));

    printf("Perimeter = %.2f\n", perimeter);
    printf("Area      = %.2f\n", area);
    return 0;
}
/* 测试运行: 输入 3 4 5 -> 输出 Perimeter = 12.00, Area = 6.00 */</pre>`,
      keyPointEn: String.raw`Remember to write explicit multiplication signs <code>s * (s - a) * (s - b) * (s - c)</code> inside <code>sqrt(...)</code> and use <code>%lf</code> when reading <code>double</code> variables with <code>scanf()</code>!`,
      keyPointZh: String.raw`切记：海伦公式根号内的括号之间必须显式写出乘号 <code>*</code>：<code>sqrt(s * (s - a) * (s - b) * (s - c))</code>，且用 <code>scanf</code> 读取 <code>double</code> 时必须用 <code>%lf</code>！`
    },
    {
      id: "c-ch3-ex2",
      sourceEn: "Lab Sheet 03 — Task 2: Power pow(b, expValue) and Exponential exp(Value)",
      sourceZh: "实验单 03（Lab Sheet 03）任务 2：调用 &lt;math.h&gt; 中的 pow(b, expValue) 与 exp(Value)",
      questionEn: String.raw`<p>Write an interactive C program using <code>&lt;math.h&gt;</code> that:</p>
      <ol>
        <li>Prompts the user to enter a base <code>b</code> and an exponent <code>expValue</code>, and computes $b^{\text{expValue}}$ using <code>pow(b, expValue)</code>;</li>
        <li>Prompts the user to enter a number <code>Value</code>, and computes $e^{\text{Value}}$ using <code>exp(Value)</code>.</li>
      </ol>`,
      questionZh: String.raw`<p>编写一个使用 <code>&lt;math.h&gt;</code> 的交互式 C 程序（Lab 03 任务 2）：</p>
      <ol>
        <li>提示用户输入底数 <code>b</code> 和指数 <code>expValue</code>，调用 <code>pow(b, expValue)</code> 计算并输出 $b^{\text{expValue}}$；</li>
        <li>提示用户输入数值 <code>Value</code>，调用 <code>exp(Value)</code> 计算并输出自然指数 $e^{\text{Value}}$。</li>
      </ol>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Lab 03 Task 2: Demonstrating pow(b, expValue) and exp(Value) */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double b, expValue, Value;

    printf("Enter base b and exponent expValue: ");
    scanf("%lf %lf", &amp;b, &amp;expValue);
    printf("%.2f raised to the power %.2f is %.4f\n",
           b, expValue, pow(b, expValue));

    printf("\nEnter Value for e^(Value): ");
    scanf("%lf", &amp;Value);
    printf("exp(%.2f) = %.6f\n", Value, exp(Value));
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Lab 03 任务 2: 使用 pow(b, expValue) 与 exp(Value) */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double b, expValue, Value;

    printf("Enter base b and exponent expValue: ");
    scanf("%lf %lf", &amp;b, &amp;expValue);
    printf("%.2f raised to the power %.2f is %.4f\n",
           b, expValue, pow(b, expValue));

    printf("\nEnter Value for e^(Value): ");
    scanf("%lf", &amp;Value);
    printf("exp(%.2f) = %.6f\n", Value, exp(Value));
    return 0;
}</pre>`,
      keyPointEn: String.raw`On Linux/GCC, if your program includes <code>&lt;math.h&gt;</code>, remember to link the math library with the <code>-lm</code> flag (<code>gcc main.c -o main -lm</code>).`,
      keyPointZh: String.raw`在 Linux 下使用 GCC 编译含 <code>&lt;math.h&gt;</code> 的程序时，若遇到链接报错，需在命令行末尾加上数学库链接参数 <code>-lm</code>（即 <code>gcc main.c -lm</code>）。`
    },
    {
      id: "c-ch3-ex3",
      sourceEn: "Mini Project 1.2 — Circle Calculator with #define PI and Field Width Alignment",
      sourceZh: "微型项目 1.2（Mini Project 1.2）：使用 #define PI 与右对齐域宽的圆计算器",
      questionEn: String.raw`<p>Define a symbolic constant <code>#define PI 3.14159265358979</code>. Ask the user for the radius $r$ of a circle, validate that the input is a non-negative number, and print a neatly aligned summary of its <strong>Diameter</strong> ($2r$), <strong>Circumference</strong> ($2\pi r$), and <strong>Area</strong> ($\pi r^2$) using field width specifier <code>%8.2f</code>.</p>`,
      questionZh: String.raw`<p>使用 <code>#define PI 3.14159265358979</code> 定义符号常量。读取用户输入的圆半径 $r$（验证非负），并使用域宽说明符 <code>%8.2f</code> 对齐输出圆的<strong>直径（Diameter $2r$）</strong>、<strong>周长（Circumference $2\pi r$）</strong>与<strong>面积（Area $\pi r^2$）</strong>。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 1.2: Circle Calculator */
#include &lt;stdio.h&gt;

#define PI 3.14159265358979

int main(void)
{
    double r;
    printf("=== Circle Calculator ===\n");
    printf("Enter radius: ");
    if (scanf("%lf", &amp;r) != 1 || r &lt; 0) {
        printf("Invalid radius.\n");
        return 1;
    }
    printf("\nDiameter     : %8.2f\n", 2.0 * r);
    printf("Circumference: %8.2f\n", 2.0 * PI * r);
    printf("Area         : %8.2f\n", PI * r * r);
    return 0;
}
/* Input: 5 -> Diameter: 10.00, Circumference: 31.42, Area: 78.54 */</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Mini Project 1.2: 圆计算器（#define 常量 + %8.2f 右对齐域宽） */
#include &lt;stdio.h&gt;

#define PI 3.14159265358979

int main(void)
{
    double r;
    printf("=== Circle Calculator ===\n");
    printf("Enter radius: ");
    if (scanf("%lf", &amp;r) != 1 || r &lt; 0) {
        printf("Invalid radius.\n");
        return 1;
    }
    printf("\nDiameter     : %8.2f\n", 2.0 * r);
    printf("Circumference: %8.2f\n", 2.0 * PI * r);
    printf("Area         : %8.2f\n", PI * r * r);
    return 0;
}
/* 输入 5 -> 输出右对齐的 10.00, 31.42, 78.54 */</pre>`,
      keyPointEn: String.raw`<code>scanf("%lf", &amp;r)</code> returns <code>1</code> if it successfully parsed 1 floating-point number, or <code>0</code>/<code>EOF</code> if the user typed invalid text like <code>abc</code>.`,
      keyPointZh: String.raw`<code>scanf("%lf", &amp;r)</code> 的返回值是成功读取并赋值的变量个数：若正常读入 1 个浮点数则返回 <code>1</code>，若用户输入非法字母则返回 <code>0</code>。`
    },
    {
      id: "c-ch3-ex4",
      sourceEn: "Mini Project 1.3 & 1.4 — Number Base Converter & Compound Interest Calculator",
      sourceZh: "微型项目 1.3 与 1.4：进制转换器与复利计算表（Compound Interest）",
      questionEn: String.raw`<p>(a) Write a C program that reads a non-negative integer $n$ and displays it simultaneously in Decimal (<code>%d</code>), Octal with prefix (<code>%#o</code>), Hexadecimal with prefix (<code>%#x</code>), and Binary (using repeated division by 2 and remainder extraction <code>n % 2</code>).</p>
      <p>(b) Write a C snippet that computes compound interest $A = P\left(1 + \frac{r/100}{n}\right)^{nt}$ using <code>pow()</code> from <code>&lt;math.h&gt;</code> for Principal $P = 1000$, annual rate $r = 5\%$, $t = 10$ years, compounded $n = 12$ times per year.</p>`,
      questionZh: String.raw`<p>(a) 编写 C 程序（对应 Mini Project 1.3 核心算法），读取非负整数 $n$，用 <code>%d</code>、<code>%#o</code>、<code>%#x</code> 输出其十进制、带前缀八进制、带前缀十六进制，并通过“除基取余逆序输出（<code>n % base</code> 与 <code>n /= base</code>）”打印其二进制表示。</p>
      <p>(b) 编写复利计算代码（对应 Mini Project 1.4）：利用 <code>pow()</code> 计算复利终值 $A = P\left(1 + \frac{r/100}{n}\right)^{nt}$，其中本金 $P=1000$、年利率 $r=5\%$、年限 $t=10$ 年、每年复利次数 $n=12$。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 1.3 &amp; 1.4 Combined: Base Conversion &amp; Compound Interest */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

void printBinary(unsigned int n)
{
    char buf[64];
    int i = 0;
    if (n == 0) { printf("0"); return; }
    while (n &gt; 0) {
        buf[i++] = (char)('0' + (n % 2));
        n /= 2;
    }
    while (i &gt; 0) putchar(buf[--i]);
}

int main(void)
{
    unsigned int num = 255;
    printf("Decimal: %d | Octal: %#o | Hex: %#x | Binary: ", num, num, num);
    printBinary(num);
    printf("\n\n");

    /* Mini Project 1.4: Compound Interest A = P * (1 + r/100/n)^(n*t) */
    double P = 1000.0, r = 5.0, t = 10.0, n = 12.0;
    double base = 1.0 + (r / 100.0) / n;
    double A = P * pow(base, n * t);
    printf("Principal: $%.2f -> Final Amount after %.0f yrs: $%.2f (Interest: $%.2f)\n",
           P, t, A, A - P);
    /* Output: Final Amount: $1647.01 (Interest: $647.01) */
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Mini Project 1.3 &amp; 1.4 核心实现：进制转换与复利计算器 */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

void printBinary(unsigned int n)
{
    char buf[64];
    int i = 0;
    if (n == 0) { printf("0"); return; }
    while (n &gt; 0) {
        buf[i++] = (char)('0' + (n % 2));
        n /= 2;
    }
    while (i &gt; 0) putchar(buf[--i]); /* 逆序输出余数 */
}

int main(void)
{
    unsigned int num = 255;
    printf("Decimal: %d | Octal: %#o | Hex: %#x | Binary: ", num, num, num);
    printBinary(num);
    printf("\n\n");

    /* Mini Project 1.4: 复利公式 A = P * (1 + r/100/n)^(n*t) */
    double P = 1000.0, r = 5.0, t = 10.0, n = 12.0;
    double base = 1.0 + (r / 100.0) / n;
    double A = P * pow(base, n * t);
    printf("Principal: $%.2f -> Final Amount after %.0f yrs: $%.2f (Interest: $%.2f)\n",
           P, t, A, A - P);
    /* 输出: Final Amount: $1647.01 (Interest: $647.01) */
    return 0;
}</pre>`,
      keyPointEn: String.raw`For base conversion to base $B$, repeatedly extract <code>n % B</code> (from least significant digit to most significant digit) and divide <code>n /= B</code> until $n = 0$, then print the digits in reverse order!`,
      keyPointZh: String.raw`十进制转任意 $B$ 进制的通用算法：循环执行 <code>n % B</code>（先得到最低位）与 <code>n /= B</code> 直到商为 0，最后将余数<strong>逆序输出</strong>！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Prefix (++n) vs Postfix (n++) & Compound Assignment Traps",
      titleZh: "考法一：前缀/后缀自增自减追踪与复合赋值隐式括号陷阱",
      freq: "★★★★★",
      descEn: String.raw`Guaranteed on every C exam! Given <code>int a = 3, b;</code>: (1) <code>b = ++a + 2;</code> increments <code>a</code> to <code>4</code> first, so <code>b = 6, a = 4</code>; (2) <code>b = a++ + 2;</code> uses <code>3</code> first so <code>b = 5, a = 4</code>. And for compound assignments: <code>x *= y + 2;</code> ALWAYS means <code>x = x * (y + 2);</code>, NOT <code>x * y + 2</code>!`,
      descZh: String.raw`每套试卷必考！牢记：① 前缀 <code>++a</code> 先加 1 再参与运算，后缀 <code>a++</code> 先用旧值参与运算再加 1；② 复合赋值运算符右边自带隐式括号：若 <code>int price = 10, rate = 2;</code>，执行 <code>price *= rate + 1;</code> 等价于 <code>price = 10 * (2 + 1) = 30</code>（绝不是 <code>21</code>）！`
    },
    {
      titleEn: "Pattern 2: scanf() Mixed Input Stream & The Phantom Newline Trap",
      titleZh: "考法二：scanf() 混合输入流截断与 %c 幽灵换行符陷阱",
      freq: "★★★★★",
      descEn: String.raw`Know how <code>scanf("%f %d %f", &amp;a, &amp;b, &amp;c)</code> parses <code>56 22.879 33.923</code> (<code>a = 56.0</code>, <code>b = 22</code> because <code>%d</code> stops at <code>.</code>, and <code>c = 0.879</code>!). Also know why a second <code>scanf("%c", &amp;skey)</code> immediately reads ASCII <code>10</code> (<code>'\n'</code>) and how to fix it.`,
      descZh: String.raw`熟练掌握两大输入陷阱：① 当 <code>%d</code> 遇到小数输入如 <code>22.879</code> 时，它只读走整数部分 <code>22</code> 并在小数点处停下，把 <code>.879</code> 留给下一个 <code>%f</code>；② 当 <code>scanf("%c", &amp;ch)</code> 跟在前面的输入之后时，会把残留在缓冲区里的回车符 <code>'\n'</code>（十进制 10）当作字符读入。`
    },
    {
      titleEn: "Pattern 3: Field Width Specifiers (%10.3f, %-10d) & Octal/Hex Literals (025, 0x37)",
      titleZh: "考法三：printf 域宽对齐空格计数与八/十六进制字面量换算",
      freq: "★★★★☆",
      descEn: String.raw`Be ready to count exact spaces in <code>printf("|%10.3f|", 25.67)</code> ($\to$ <code>|␣␣␣␣25.670|</code>, 4 leading spaces because <code>.</code> counts as 1 column!) and convert octal <code>025</code> ($= 21_{10}$) and hex <code>0x37</code> ($= 55_{10}$) to decimal or format them with <code>%#o</code> / <code>%#x</code>.`,
      descZh: String.raw`精准计算 <code>%10.3f</code> 中的空格个数（记住小数点 <code>.</code> 和正负号都占 1 列宽度！），并能秒算以 <code>0</code> 开头的八进制常量（如 <code>025 == 21</code>）和以 <code>0x</code> 开头的十六进制常量（如 <code>0x37 == 55</code>）。`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch3-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "PPT Ch 3 Slides 239 & 416–478 — Compound Assignment & Increment/Decrement",
      sourceTagZh: "第三章 PPT：复合赋值与前缀/后缀自增自减求值",
      questionEn: String.raw`<p>Determine the exact values of all variables after each independent code snippet executes:</p>
      <p>(i) <code>int price = 20, rate = 3; price *= rate + 1;</code></p>
      <p>(ii) <code>int a = 3, b = ++a + 2;</code></p>
      <p>(iii) <code>int a = 3, b = a++ + 2;</code></p>
      <p>(iv) <code>int x, y, z; x = y = z = 10; x -= --y;</code></p>`,
      questionZh: String.raw`<p>分别计算以下四个独立代码片段执行完毕后各变量的精确值：</p>
      <p>(i) <code>int price = 20, rate = 3; price *= rate + 1;</code></p>
      <p>(ii) <code>int a = 3, b = ++a + 2;</code></p>
      <p>(iii) <code>int a = 3, b = a++ + 2;</code></p>
      <p>(iv) <code>int x, y, z; x = y = z = 10; x -= --y;</code></p>`,
      hintEn: String.raw`In (i), remember <code>price *= rate + 1</code> means <code>price = price * (rate + 1)</code>. In (iv), <code>--y</code> decrements <code>y</code> from 10 to 9 before subtracting from <code>x</code>.`,
      hintZh: String.raw`(i) <code>price *= rate + 1</code> 等价于 <code>price = price * (rate + 1)</code>；(iv) <code>--y</code> 先将 <code>y</code> 变为 9，再执行 <code>x = x - 9</code>。`,
      answerShortEn: String.raw`(i) <code>price = 80</code>; (ii) <code>a = 4, b = 6</code>; (iii) <code>a = 4, b = 5</code>; (iv) <code>x = 1, y = 9, z = 10</code>.`,
      answerShortZh: String.raw`(i) <code>price = 80</code>；(ii) <code>a = 4, b = 6</code>；(iii) <code>a = 4, b = 5</code>；(iv) <code>x = 1, y = 9, z = 10</code>。`,
      solutionEn: String.raw`<ul>
        <li><strong>(i)</strong> <code>price *= rate + 1;</code> $\iff$ <code>price = price * (rate + 1) = 20 * (3 + 1) = 80</code>.</li>
        <li><strong>(ii)</strong> Prefix <code>++a</code> increments <code>a</code> to <code>4</code> first, then <code>b = 4 + 2 = 6</code>. Final: <code>a = 4, b = 6</code>.</li>
        <li><strong>(iii)</strong> Postfix <code>a++</code> uses the old value <code>3</code> in <code>b = 3 + 2 = 5</code> first, then increments <code>a</code> to <code>4</code>. Final: <code>a = 4, b = 5</code>.</li>
        <li><strong>(iv)</strong> Right-to-left assignment sets <code>z = 10</code>, <code>y = 10</code>, <code>x = 10</code>. Then <code>--y</code> decrements <code>y</code> to <code>9</code>, and <code>x -= 9</code> sets <code>x = 10 - 9 = 1</code>. Final: <code>x = 1, y = 9, z = 10</code>.</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(i)</strong> <code>price *= rate + 1;</code> 等价于 <code>price = price * (rate + 1) = 20 * (3 + 1) = 80</code>。</li>
        <li><strong>(ii)</strong> 前缀 <code>++a</code> 先将 <code>a</code> 自增为 <code>4</code>，再计算 <code>b = 4 + 2 = 6</code>。结果：<code>a = 4, b = 6</code>。</li>
        <li><strong>(iii)</strong> 后缀 <code>a++</code> 先用旧值 <code>3</code> 计算 <code>b = 3 + 2 = 5</code>，随后 <code>a</code> 自增为 <code>4</code>。结果：<code>a = 4, b = 5</code>。</li>
        <li><strong>(iv)</strong> 连等赋值从右向左将 <code>z, y, x</code> 均赋为 <code>10</code>；随后前缀 <code>--y</code> 先把 <code>y</code> 减为 <code>9</code>，再执行 <code>x = 10 - 9 = 1</code>。结果：<code>x = 1, y = 9, z = 10</code>。</li>
      </ul>`
    },
    {
      id: "c-lang-ch3-q2",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Ch 3 Slides 756–769 — scanf() Mixed Input Parsing",
      sourceTagZh: "第三章 PPT 原题：scanf() 混合类型输入流扫描剖析",
      questionEn: String.raw`<p>Suppose <code>float num1, num3; int num2;</code> are declared, and the following statement is executed:</p>
      <pre class="code-snippet">scanf("%f %d %f", &amp;num1, &amp;num2, &amp;num3);</pre>
      <p>If the user types the following line at the keyboard and presses <kbd>Enter</kbd>:</p>
      <pre class="code-snippet">56     22.879     33.923</pre>
      <p>What exact values are stored in <code>num1</code>, <code>num2</code>, and <code>num3</code>, and what happens to <code>33.923</code>?</p>`,
      questionZh: String.raw`<p>设已声明 <code>float num1, num3; int num2;</code>，并执行以下输入语句（PPT 第 756 行原题）：</p>
      <pre class="code-snippet">scanf("%f %d %f", &amp;num1, &amp;num2, &amp;num3);</pre>
      <p>如果用户在终端输入以下数据并按回车：</p>
      <pre class="code-snippet">56     22.879     33.923</pre>
      <p>请问变量 <code>num1</code>、<code>num2</code> 和 <code>num3</code> 中实际存入的值分别是多少？最后的 <code>33.923</code> 会怎样？</p>`,
      hintEn: String.raw`When <code>%d</code> scans <code>22.879</code>, can an integer contain a decimal point <code>.</code>? Where does the next <code>%f</code> resume scanning?`,
      hintZh: String.raw`当中间的 <code>%d</code> 扫描 <code>22.879</code> 时，遇到小数点 <code>.</code> 会发生什么？紧接着的第三个 <code>%f</code> 从哪里开始继续读？`,
      answerShortEn: String.raw`num1 = 56.0, num2 = 22, num3 = 0.879; 33.923 remains in the input buffer.`,
      answerShortZh: String.raw`num1 = 56.0, num2 = 22, num3 = 0.879；多余的 33.923 留在输入缓冲区中。`,
      solutionEn: String.raw`<p>According to PPT Slides 758–769:</p>
      <ol>
        <li><code>%f</code> scans <code>56</code>, automatically converts it to floating-point <code>56.0</code>, and stores <code>56.0</code> in <code>num1</code>.</li>
        <li><code>%d</code> expects an integer. As it scans <code>22.879</code>, the decimal point <code>.</code> after <code>22</code> signals the end of the integer! Thus <code>22</code> is stored in <code>num2</code>.</li>
        <li>The second <code>%f</code> resumes scanning right at the decimal point, taking <code>.879</code> (i.e., <code>0.879</code>) as the next floating-point number and storing <code>0.879</code> in <code>num3</code>.</li>
        <li><code>33.923</code> is treated as extra input and remains in the keyboard buffer until the next <code>scanf()</code> call (if any) is encountered.</li>
      </ol>`,
      solutionZh: String.raw`<p>根据 PPT 第 758–769 行详解：</p>
      <ol>
        <li>第一个 <code>%f</code> 读入整数 <code>56</code>，自动补上小数点转为 <code>56.0</code> 存入 <code>num1</code>。</li>
        <li>第二个 <code>%d</code> 期待整数：它在扫描 <code>22.879</code> 时，<code>22</code> 后面的小数点标志着整数的结束，因此将整数 <code>22</code> 存入 <code>num2</code>。</li>
        <li>第三个 <code>%f</code> 紧接着从小数点处继续扫描，把剩下的 <code>.879</code> 作为下一个浮点数读入，故 <code>num3</code> 中存入 <code>0.879</code>！</li>
        <li>最后的 <code>33.923</code> 作为多余输入保留在输入缓冲区中，等待下一次 <code>scanf()</code> 调用读取。</li>
      </ol>`
    },
    {
      id: "c-lang-ch3-q3",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "PPT Ch 3 Slides 781–826 — Program 3.10 Phantom Newline Character",
      sourceTagZh: "第三章 PPT：Program 3.10 幽灵换行符输出追踪",
      questionEn: String.raw`<p>In Textbook Program 3.10 below, if the user types the lowercase letter <code>m</code> (ASCII 109) and presses the <kbd>Enter</kbd> key (ASCII 10) in response to the first prompt, what is the exact output of the second <code>printf("The keystroke just accepted is %d", skey);</code>?</p>
      <pre class="code-snippet">char fkey, skey;
printf("Type in a character:");
scanf("%c", &amp;fkey);
printf("The keystroke just accepted is %d", fkey);
printf("\nType in another character:");
scanf("%c", &amp;skey);
printf("The keystroke just accepted is %d", skey);</pre>
      <ol type="A">
        <li>It pauses and waits for the user to type a second character, then prints its ASCII code.</li>
        <li>It does NOT pause; it immediately prints <code>The keystroke just accepted is 10</code>.</li>
        <li>It immediately prints <code>The keystroke just accepted is 109</code>.</li>
        <li>It causes a runtime segmentation fault.</li>
      </ol>`,
      questionZh: String.raw`<p>在下面的教材 Program 3.10 中，如果用户在第一个提示后输入小写字母 <code>m</code>（ASCII 码为 109）并按下回车键 <kbd>Enter</kbd>（ASCII 码为 10），第二个 <code>printf("The keystroke just accepted is %d", skey);</code> 的实际运行表现是什么？</p>
      <pre class="code-snippet">char fkey, skey;
printf("Type in a character:");
scanf("%c", &amp;fkey);
printf("The keystroke just accepted is %d", fkey);
printf("\nType in another character:");
scanf("%c", &amp;skey);
printf("The keystroke just accepted is %d", skey);</pre>
      <ol type="A">
        <li>程序暂停等待用户输入第二个字符，然后打印该字符的 ASCII 码。</li>
        <li>程序根本不会暂停等待，而是直接输出 <code>The keystroke just accepted is 10</code>。</li>
        <li>程序直接输出 <code>The keystroke just accepted is 109</code>。</li>
        <li>程序触发段错误（Segmentation fault）崩溃。</li>
      </ol>`,
      hintEn: String.raw`Where did the ENTER keystroke go after <code>fkey</code> took <code>'m'</code> from the buffer?`,
      hintZh: String.raw`当 <code>fkey</code> 从缓冲区取走 <code>'m'</code> 后，紧随其后的回车键（ASCII 10）去哪儿了？`,
      answerShortEn: String.raw`B. It does NOT pause; it immediately prints The keystroke just accepted is 10.`,
      answerShortZh: String.raw`B. 程序根本不会暂停等待，而是直接输出 The keystroke just accepted is 10。`,
      solutionEn: String.raw`<p><strong>Answer: B.</strong> As shown on PPT Slides 801–826, pressing <code>m</code> followed by <kbd>Enter</kbd> places two characters in the buffer: <code>'m'</code> (109) and <code>'\n'</code> (10). The first <code>scanf("%c", &amp;fkey)</code> reads <code>'m'</code>, leaving the <kbd>Enter</kbd> key (10) in the buffer, which the second <code>scanf("%c", &amp;skey)</code> immediately accepts without waiting!</p>`,
      solutionZh: String.raw`<p><strong>解析：选 B。</strong>如 PPT 第 801–826 行所示，按下 <code>m</code> 和回车键会在缓冲区中依次存入 <code>'m'</code>（109）和换行符 <code>'\n'</code>（10）。第一个 <code>scanf("%c", &amp;fkey)</code> 取走了 <code>'m'</code>，而回车符仍留在缓冲区中，导致第二个 <code>scanf("%c", &amp;skey)</code> 不再等待用户输入，直接读入 <code>'\n'</code> 并输出其十进制编码 <code>10</code>。</p>`
    },
    {
      id: "c-lang-ch3-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Ch 3 Slides 975–1086 — Field Widths, Modifiers & Number Bases",
      sourceTagZh: "第三章 PPT：域宽修饰符与八/十六进制输出精确追踪",
      questionEn: String.raw`<p>Write the exact output produced by each of the following <code>printf()</code> statements (use the symbol <code>␣</code> to clearly indicate each blank space):</p>
      <p>(i) <code>printf("|%10.3f|", 25.67);</code></p>
      <p>(ii) <code>printf("|%-10d|", 59);</code></p>
      <p>(iii) <code>printf("|%+10d|", 59);</code></p>
      <p>(iv) <code>printf("%d %d %#o %#x", 025, 0x37, 21, 55);</code></p>`,
      questionZh: String.raw`<p>写出以下四条 <code>printf()</code> 语句的精确输出结果（请用符号 <code>␣</code> 标明每一个空格的位置与数量）：</p>
      <p>(i) <code>printf("|%10.3f|", 25.67);</code></p>
      <p>(ii) <code>printf("|%-10d|", 59);</code></p>
      <p>(iii) <code>printf("|%+10d|", 59);</code></p>
      <p>(iv) <code>printf("%d %d %#o %#x", 025, 0x37, 21, 55);</code></p>`,
      hintEn: String.raw`In (i), <code>25.670</code> is 6 characters long (including <code>.</code>), so how many leading spaces are needed to fill a field of width 10?`,
      hintZh: String.raw`(i) 中 <code>25.670</code> 含小数点共占 6 个字符，总宽 10 列，左边补几个空格？(iv) 中 <code>025</code> 是八进制，<code>0x37</code> 是十六进制！`,
      answerShortEn: String.raw`(i) <code>|␣␣␣␣25.670|</code>, (ii) <code>|59␣␣␣␣␣␣␣␣|</code>, (iii) <code>|␣␣␣␣␣␣␣+59|</code>, (iv) <code>21 55 025 0x37</code>.`,
      answerShortZh: String.raw`(i) <code>|␣␣␣␣25.670|</code>，(ii) <code>|59␣␣␣␣␣␣␣␣|</code>，(iii) <code>|␣␣␣␣␣␣␣+59|</code>，(iv) <code>21 55 025 0x37</code>。`,
      solutionEn: String.raw`<ul>
        <li><strong>(i) <code>|␣␣␣␣25.670|</code>:</strong> <code>.3f</code> formats <code>25.67</code> as <code>25.670</code> (6 characters). Total field width is <code>10</code> (right-aligned), so $10 - 6 = 4$ leading spaces are printed.</li>
        <li><strong>(ii) <code>|59␣␣␣␣␣␣␣␣|</code>:</strong> <code>-</code> left-justifies <code>59</code> (2 characters) in a 10-character field, followed by $10 - 2 = 8$ trailing spaces.</li>
        <li><strong>(iii) <code>|␣␣␣␣␣␣␣+59|</code>:</strong> <code>+</code> forces the sign (<code>+59</code>, 3 characters) right-aligned in a 10-character field, preceded by $10 - 3 = 7$ leading spaces.</li>
        <li><strong>(iv) <code>21 55 025 0x37</code>:</strong> Octal literal <code>025</code> $= 2 \times 8 + 5 = 21$; hex literal <code>0x37</code> $= 3 \times 16 + 7 = 55$; <code>%#o</code> prints $21$ in octal with leading <code>0</code> (<code>025</code>); <code>%#x</code> prints $55$ in hex with leading <code>0x</code> (<code>0x37</code>).</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(i) <code>|␣␣␣␣25.670|</code>：</strong><code>.3f</code> 将 <code>25.67</code> 格式化为 <code>25.670</code>（含小数点共 6 列），总宽 10 列且默认右对齐，故左侧补 $10 - 6 = 4$ 个空格。</li>
        <li><strong>(ii) <code>|59␣␣␣␣␣␣␣␣|</code>：</strong><code>-</code> 修饰符强制左对齐，<code>59</code> 占 2 列，右侧补 $10 - 2 = 8$ 个空格。</li>
        <li><strong>(iii) <code>|␣␣␣␣␣␣␣+59|</code>：</strong><code>+</code> 修饰符强制显示正号，<code>+59</code> 共占 3 列，默认右对齐，左侧补 $10 - 3 = 7$ 个空格。</li>
        <li><strong>(iv) <code>21 55 025 0x37</code>：</strong>八进制常量 <code>025</code> 转十进制为 $2 \times 8 + 5 = 21$；十六进制常量 <code>0x37</code> 转十进制为 $3 \times 16 + 7 = 55$；<code>%#o</code> 带前缀 <code>0</code> 输出八进制 <code>025</code>；<code>%#x</code> 带前缀 <code>0x</code> 输出十六进制 <code>0x37</code>。</li>
      </ul>`
    },
    {
      id: "c-lang-ch3-q5",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "PPT Ch 3 — Casts, #define, scanf & &lt;math.h&gt;",
      sourceTagZh: "第三章 PPT：强制类型转换、#define 宏与输入输出辨析",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>If <code>double sum = 14.89;</code>, then evaluating the cast expression <code>(int) sum</code> permanently changes the value stored in the variable <code>sum</code> to <code>14.0</code>.</li>
        <li>To enter a <code>double</code>-precision number using <code>scanf()</code>, the conversion specifier <code>%lf</code> must be used rather than <code>%f</code>.</li>
        <li>The preprocessor directive <code>#define SALESTAX = 0.05;</code> is the correct way to define a symbolic constant in C.</li>
        <li>In <code>scanf("%c%c%c", &amp;ch1, &amp;ch2, &amp;ch3);</code>, typing <code>x y z</code> stores <code>'x'</code> in <code>ch1</code>, <code>'y'</code> in <code>ch2</code>, and <code>'z'</code> in <code>ch3</code>.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列四个命题的<strong>真（True）</strong>或<strong>假（False）</strong>：</p>
      <ol>
        <li>若已声明 <code>double sum = 14.89;</code>，计算强制类型转换表达式 <code>(int) sum</code> 会将变量 <code>sum</code> 本身在内存中的值永久修改为 <code>14.0</code>。</li>
        <li>使用 <code>scanf()</code> 输入双精度 <code>double</code> 类型变量时，必须使用转换控制序列 <code>%lf</code> 而不能用 <code>%f</code>。</li>
        <li>预处理指令 <code>#define SALESTAX = 0.05;</code> 是 C 语言中定义符号常量的正确写法。</li>
        <li>执行 <code>scanf("%c%c%c", &amp;ch1, &amp;ch2, &amp;ch3);</code> 时，若输入 <code>x y z</code>，则 <code>ch1</code>、<code>ch2</code>、<code>ch3</code> 中分别存入 <code>'x'</code>、<code>'y'</code>、<code>'z'</code>。</li>
      </ol>`,
      hintEn: String.raw`Review PPT Slides 172, 725, 740, and 1273–1274!`,
      hintZh: String.raw`对照 PPT 第 172、725、740 与 1273–1274 行判断。`,
      answerShortEn: String.raw`1: False, 2: True, 3: False, 4: False`,
      answerShortZh: String.raw`1: False（假），2: True（真），3: False（假），4: False（假）`,
      solutionEn: String.raw`<ol>
        <li><strong>False:</strong> The cast operator <code>(int) sum</code> only produces a temporary truncated integer value <code>14</code> for that expression; the variable <code>sum</code> itself remains unchanged in memory.</li>
        <li><strong>True:</strong> PPT Slide 740: <em>"If a double precision number is to be entered [with <code>scanf()</code>], the conversion control sequence <code>%lf</code> must be used."</em></li>
        <li><strong>False:</strong> <code>#define</code> must NOT contain an equal sign <code>=</code> and must NOT end with a semicolon <code>;</code>! The correct syntax is <code>#define SALESTAX 0.05</code>.</li>
        <li><strong>False:</strong> PPT Slide 725: Because <code>%c</code> does not skip spaces, <code>ch1</code> gets <code>'x'</code>, <code>ch2</code> gets the blank space <code>' '</code>, and <code>ch3</code> gets <code>'y'</code>!</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假）：</strong>强制类型转换运算符 <code>(int) sum</code> 只在当前表达式求值时临时产生整数 <code>14</code>，并不会改变变量 <code>sum</code> 本身在内存中存储的值。</li>
        <li><strong>True（真）：</strong>PPT 第 740 行明确强调：<code>scanf()</code> 读取 <code>double</code> 变量必须使用 <code>%lf</code>。</li>
        <li><strong>False（假）：</strong><code>#define</code> 中既不能写 <code>=</code>，行尾也不能加分号 <code>;</code>（PPT 第 1273–1274 行列为两大典型错误），正确写法为 <code>#define SALESTAX 0.05</code>。</li>
        <li><strong>False（假）：</strong>PPT 第 725 行原例：由于 <code>%c</code> 之间没有空格，输入 <code>x y z</code> 时 <code>ch1</code> 存入 <code>'x'</code>，<strong><code>ch2</code> 存入空格 <code>' '</code></strong>，<code>ch3</code> 存入 <code>'y'</code>！</li>
      </ol>`
    },
    {
      id: "c-lang-ch3-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Ch 3 Euclidean Distance & &lt;math.h&gt; Functions",
      sourceTagZh: "第三章综合编程：利用 &lt;math.h&gt; 计算两点间欧氏距离与对数",
      questionEn: String.raw`<p>Write a complete C program that prompts the user to enter the coordinates of two points $(x_1, y_1)$ and $(x_2, y_2)$ in the plane, and calculates and displays the Euclidean distance $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ between them formatted to 3 decimal places. Test your program with $(1.0, 2.0)$ and $(4.0, 6.0)$.</p>`,
      questionZh: String.raw`<p>编写一个完整的 C 程序，提示用户输入平面上两个点的坐标 $(x_1, y_1)$ 和 $(x_2, y_2)$，利用 <code>&lt;math.h&gt;</code> 计算并输出两点之间的欧几里得距离 $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$（结果保留 3 位小数）。用 $(1.0, 2.0)$ 和 $(4.0, 6.0)$ 验证输出。</p>`,
      hintEn: String.raw`You can use either <code>pow(x2 - x1, 2.0)</code> or <code>(x2 - x1) * (x2 - x1)</code> inside <code>sqrt(...)</code>.`,
      hintZh: String.raw`在 <code>sqrt(...)</code> 内部既可以使用 <code>pow(x2 - x1, 2.0)</code>，也可以直接定义 <code>dx = x2 - x1</code> 并计算 <code>dx * dx</code>。`,
      answerShortEn: String.raw`For (1.0, 2.0) and (4.0, 6.0), dx = 3.0, dy = 4.0, distance = sqrt(9 + 16) = 5.000.`,
      answerShortZh: String.raw`对于 (1.0, 2.0) 与 (4.0, 6.0)，dx = 3.0, dy = 4.0，距离 d = 5.000。`,
      solutionEn: String.raw`<pre class="code-snippet">/* Euclidean distance between two points (x1, y1) and (x2, y2) */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double x1, y1, x2, y2, dx, dy, distance;

    printf("Enter first point (x1 y1): ");
    scanf("%lf %lf", &amp;x1, &amp;y1);

    printf("Enter second point (x2 y2): ");
    scanf("%lf %lf", &amp;x2, &amp;y2);

    dx = x2 - x1;
    dy = y2 - y1;
    distance = sqrt(dx * dx + dy * dy);

    printf("Distance between (%.2f, %.2f) and (%.2f, %.2f) is %.3f\n",
           x1, y1, x2, y2, distance);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 计算平面两点 (x1, y1) 与 (x2, y2) 之间的欧氏距离 */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void)
{
    double x1, y1, x2, y2, dx, dy, distance;

    printf("Enter first point (x1 y1): ");
    scanf("%lf %lf", &amp;x1, &amp;y1);

    printf("Enter second point (x2 y2): ");
    scanf("%lf %lf", &amp;x2, &amp;y2);

    dx = x2 - x1;
    dy = y2 - y1;
    distance = sqrt(dx * dx + dy * dy);

    printf("Distance between (%.2f, %.2f) and (%.2f, %.2f) is %.3f\n",
           x1, y1, x2, y2, distance);
    return 0;
}</pre>`
    }
  ]
};

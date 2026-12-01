/* Course: c-lang | ch06.js — registered via CourseHub.data("c-lang") */
CourseHub.data("c-lang").ch6 = {
  id: "ch6",
  number: "Chapter 6",
  titleEn: "Modularity Using Functions: Part I",
  titleZh: "第六章：函数与模块化程序设计（上）",
  subtitleEn: "Function calls & call stack, prototypes vs headers, pass-by-value, return values, stubs, and standard library functions (math.h, stdlib.h rand/srand, ctype.h, getchar/putchar).",
  subtitleZh: "函数调用与调用栈、函数原型（Prototype）与函数首部、按值传递、返回值与类型转换、函数桩（Stub）以及标准库函数（数学、随机数缩放、字符 I/O 与处理）。",
  examWeight: "高频核心（约 15%，函数原型与定义语法辨析、按值传递、rand() 区间缩放公式、getchar/putchar 必考）",
  keyTakeaways: [
    {
      en: "A function prototype is a declaration statement ending with a semicolon (float findMax(float, float);), whereas a function header line begins the definition and NEVER ends with a semicolon (float findMax(float x, float y)).",
      zh: "函数原型（Prototype）是声明语句，末尾必须加分号（如 float findMax(float, float);）；而函数首部（Header Line）开启函数定义，末尾绝对不能加分号（如 float findMax(float x, float y)）。"
    },
    {
      en: "In a function header, EVERY parameter must declare its own type explicitly: float findMax(float x, float y) is right, whereas float findMax(float x, y) is a classic error!",
      zh: "函数首部的形参列表中，每个形参都必须独立声明完整的数据类型：必须写 float findMax(float x, float y)，绝不能简写为 float findMax(float x, y)！"
    },
    {
      en: "By default, C passes scalar arguments by value: the called function receives a copy of the argument values and cannot modify the original variables in the calling function.",
      zh: "C 语言默认采用“按值传递（Pass by Value）”：被调函数只收到主调函数实参值的一份拷贝（副本），对形参的修改不会影响主调函数中的原变量。"
    },
    {
      en: "To generate a pseudo-random integer in the closed interval [a, b], seed ONCE at the start of main() with srand((unsigned)time(NULL)) and use the scaling formula: a + rand() % (b - a + 1).",
      zh: "生成闭区间 [a, b] 内随机整数的标准模板：在 main() 开头仅调用一次 srand((unsigned)time(NULL)) 播种，然后使用区间缩放公式：a + rand() % (b - a + 1)。"
    }
  ],
  sections: [
    {
      id: "6.1",
      titleEn: "6.1 Function Calls, Pass-by-Value & the Call Stack",
      titleZh: "6.1 函数调用机制、按值传递与函数调用栈（Call Stack）",
      intuition: {
        en: String.raw`<p>Professional C programs are not written as one giant, 5,000-line <code>main()</code> function. Instead, they are divided into small, single-responsibility modules called <strong>functions</strong>. Like a telephone call, the function initiating the call (e.g., <code>main()</code>) is the <strong>calling function</strong>, and the function being summoned (e.g., <code>findMax()</code>) is the <strong>called function</strong>.</p>
        <p><strong>Photocopy Analogy for Pass-by-Value:</strong> When <code>main()</code> calls <code>findMax(firstnum, secnum)</code>, it does NOT hand over its original variables <code>firstnum</code> and <code>secnum</code>. Instead, it makes <strong>photocopies</strong> of their current numeric values and hands those copies to <code>findMax()</code>'s local parameters <code>x</code> and <code>y</code>. Even if <code>findMax()</code> scribbles all over <code>x</code> and <code>y</code>, <code>main()</code>'s originals remain untouched!</p>`,
        zh: String.raw`<p>优秀的 C 程序绝不是把几千行代码全塞进一个臃肿的 <code>main()</code> 函数里，而是遵循<strong>单一职责原则（Single-Responsibility Principle）</strong>，将大问题拆解为一个个独立的模块——<strong>函数（Functions）</strong>。就像打电话一样，发起调用的函数（如 <code>main()</code>）称为<strong>主调函数（Calling Function）</strong>，被召唤执行的函数（如 <code>findMax()</code>）称为<strong>被调函数（Called Function）</strong>。</p>
        <p><strong>“复印件”直觉比喻（按值传递 Pass-by-Value）：</strong>当 <code>main()</code> 调用 <code>findMax(firstnum, secnum)</code> 时，它<strong>并不是</strong>把自己的变量 <code>firstnum</code> 和 <code>secnum</code> 本身交出去，而是把它们当前存储的数值<strong>复印了一份</strong>，传给 <code>findMax()</code> 自己的局部形参 <code>x</code> 和 <code>y</code>。被调函数完全不知道 <code>firstnum</code> 这个名字的存在，也无法修改 <code>main()</code> 中的原变量。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Arguments vs Parameters & the Call Stack (Program 6.1)",
          labelZh: "实参（Arguments）与形参（Parameters）及调用栈帧剖析（Program 6.1）",
          contentEn: String.raw`<p><strong>Key Terminology:</strong></p>
          <ul>
            <li><strong>Arguments (Actual Arguments / Actual Parameters):</strong> The expressions or variables listed inside the parentheses of a <em>function call</em>, e.g., <code>firstnum</code> and <code>secnum</code> in <code>findMax(firstnum, secnum)</code>.</li>
            <li><strong>Parameters (Formal Parameters / Formal Arguments):</strong> The variable names declared inside the parentheses of a <em>function header</em> that receive copies of the passed values, e.g., <code>x</code> and <code>y</code> in <code>float findMax(float x, float y)</code>.</li>
          </ul>
          <pre class="code-snippet">/* Program 6.1 / 6.2 — Calling findMax() */
#include &lt;stdio.h&gt;

float findMax(float x, float y)   /* Called function header: x, y are formal parameters */
{
    return (x &gt;= y) ? x : y;
}

int main(void)                    /* Calling function */
{
    float firstnum, secnum, maxnum;

    printf("Please enter a number: ");
    scanf("%f", &amp;firstnum);
    printf("Great! Please enter a second number: ");
    scanf("%f", &amp;secnum);

    /* Function call: firstnum and secnum are actual arguments */
    maxnum = findMax(firstnum, secnum);

    printf("\nThe maximum of the two numbers entered is %f\n", maxnum);
    return 0;
}</pre>
          <p><strong>Call Stack Trace:</strong> When <code>main()</code> calls <code>findMax(3.0f, 7.0f)</code>:</p>
          <ol>
            <li><code>main()</code> pauses at the call site; a new <strong>stack frame (activation record)</strong> for <code>findMax</code> is pushed onto the Call Stack.</li>
            <li><code>findMax</code>'s parameters are initialized with copies: <code>x = 3.0f</code>, <code>y = 7.0f</code>.</li>
            <li><code>findMax</code> computes <code>7.0f</code> and executes <code>return</code>: its stack frame is popped (destroying <code>x</code> and <code>y</code>), and the return value <code>7.0f</code> is handed back to <code>main()</code> and assigned to <code>maxnum</code>.</li>
          </ol>`,
          contentZh: String.raw`<p><strong>核心术语严格区分：</strong></p>
          <ul>
            <li><strong>实参（Arguments / Actual Parameters）：</strong>在<strong>函数调用语句</strong>括号中传递的具体变量或表达式（如 <code>findMax(firstnum, secnum)</code> 中的 <code>firstnum, secnum</code>）。调用时要求实参的<strong>个数、顺序、数据类型</strong>与声明匹配。</li>
            <li><strong>形参（Parameters / Formal Arguments）：</strong>在<strong>函数定义首部</strong>括号中声明的接收变量（如 <code>float findMax(float x, float y)</code> 中的 <code>x, y</code>）。</li>
          </ul>
          <pre class="code-snippet">/* Program 6.1 / 6.2 — 调用 findMax() 求两数最大值 */
#include &lt;stdio.h&gt;

float findMax(float x, float y)   /* 被调函数首部：x 和 y 是形式参数（形参） */
{
    return (x &gt;= y) ? x : y;
}

int main(void)                    /* 主调函数 */
{
    float firstnum, secnum, maxnum;

    printf("Please enter a number: ");
    scanf("%f", &amp;firstnum);
    printf("Great! Please enter a second number: ");
    scanf("%f", &amp;secnum);

    /* 函数调用：firstnum 和 secnum 是实际参数（实参） */
    maxnum = findMax(firstnum, secnum);

    printf("\nThe maximum of the two numbers entered is %f\n", maxnum);
    return 0;
}</pre>
          <p><strong>函数调用栈（Call Stack）三步生命周期：</strong></p>
          <ol>
            <li><strong>压栈（Push）：</strong><code>main()</code> 暂停执行，系统在栈顶为 <code>findMax</code> 分配一块独立的栈帧（Stack Frame），将 <code>firstnum</code> 和 <code>secnum</code> 的值拷贝给 <code>x</code> 和 <code>y</code>。</li>
            <li><strong>执行：</strong><code>findMax</code> 在自己的栈帧内独立运算。</li>
            <li><strong>弹栈（Pop）与返回：</strong>遇到 <code>return</code> 时，返回值传回给 <code>main()</code> 赋给 <code>maxnum</code>，同时 <code>findMax</code> 的栈帧被立即释放销毁（局部变量 <code>x, y</code> 随之消失），<code>main()</code> 从断点处继续往下执行。</li>
          </ol>`
        }
      ]
    },
    {
      id: "6.2",
      titleEn: "6.2 Function Prototypes, Header Lines & Statement Placement",
      titleZh: "6.2 函数原型（Prototype）、函数首部语法与声明位置规则",
      intuition: {
        en: String.raw`<p>The C compiler reads your source file from top to bottom. If <code>main()</code> is at the top of the file and calls <code>findMax()</code> (which is defined below <code>main()</code>), how can the compiler verify that <code>main()</code> is passing the right number and types of arguments? By placing a one-line <strong>function prototype</strong> above <code>main()</code>! Think of the prototype as a "contract preview" for the compiler.</p>`,
        zh: String.raw`<p>C 编译器是从上往下单遍扫描源文件的。如果我们喜欢把主函数 <code>main()</code> 写在文件最前面，而把自定义函数 <code>findMax()</code> 的具体实现写在 <code>main()</code> 后面，编译器在读到 <code>main()</code> 里的调用时还没见过 <code>findMax()</code>，怎么检查参数个数和返回值类型对不对呢？答案是在 <code>main()</code> 上方先写一行<strong>函数原型声明（Function Prototype）</strong>——相当于提前给编译器看一张“函数说明书”。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Function Prototype vs Function Header Line (Programs 6.2 & 6.3)",
          labelZh: "函数原型（Prototype）与函数首部（Header Line）的四大对比（Programs 6.2 & 6.3）",
          contentEn: String.raw`<p>Compare a <strong>Function Prototype</strong> (declaration) with a <strong>Function Header Line</strong> (start of definition):</p>
          <pre class="code-snippet">/* 1. Function Prototype (Declaration Statement) */
float findMax(float, float);          /* MUST end with a semicolon (;). Parameter names optional! */
float findMax(float x, float y);      /* Also valid prototype */

/* 2. Function Header Line (Start of Definition) */
float findMax(float x, float y)       /* NEVER ends with a semicolon! Parameter names REQUIRED! */
{
    return (x &gt;= y) ? x : y;
}</pre>
          <p><strong>Crucial Syntax Rules for Function Headers:</strong></p>
          <ul>
            <li><strong>No trailing semicolon:</strong> Putting a semicolon at the end of a function header line (<code>float findMax(float x, float y); { ... }</code>) is a compiler error!</li>
            <li><strong>Separate type for every parameter:</strong> Each parameter must have its own data type specified. Writing <code>float findMax(float x, y)</code> is <strong>WRONG</strong> (this is invalid even in C90 prototype-style syntax; implicit <code>int</code> in old-style identifier lists is a different rule).</li>
            <li><strong>Default return type in legacy C:</strong> Omitting the return type before the function name (e.g., <code>maxIt(float x, float y)</code>) defaulted the return type to <code>int</code> in C89; always write the return type explicitly (or <code>void</code> if no value is returned).</li>
          </ul>
          <p><strong>Program 6.3 — Temperature Conversion with Prototype:</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

double tempvert(double);   /* Function prototype (above main: visible to whole file) */

int main(void)
{
    double fahren;
    for (int count = 1; count &lt;= 4; ++count) {
        printf("Enter a Fahrenheit temperature: ");
        scanf("%lf", &amp;fahren);
        printf("The Celsius equivalent is %6.2f\n\n", tempvert(fahren));
    }
    return 0;
}

double tempvert(double inTemp)   /* Function header (no semicolon!) */
{
    return (5.0 / 9.0) * (inTemp - 32.0);
}</pre>`,
          contentZh: String.raw`<p>请严格对比<strong>函数原型（Function Prototype，声明）</strong>与<strong>函数首部（Function Header Line，定义的第一行）</strong>：</p>
          <pre class="code-snippet">/* 1. 函数原型（Function Prototype —— 是一条声明语句） */
float findMax(float, float);          /* 末尾必须有分号 ; ！形参变量名可省略，只写类型即可 */
float findMax(float x, float y);      /* 带上形参名也完全合法 */

/* 2. 函数首部（Function Header Line —— 后面紧跟花括号函数体） */
float findMax(float x, float y)       /* 末尾绝对不能加分号！且每个形参必须有名字和类型！ */
{
    return (x &gt;= y) ? x : y;
}</pre>
          <p><strong>函数首部与原型的三大铁律（PPT 重点强调）：</strong></p>
          <ul>
            <li><strong>每个形参必须单独写出数据类型：</strong>绝不能像变量声明那样连写！例如 <code>float findMax(float x, y)</code> 是<strong>语法错误</strong>（即便在 C89/C90 原型风格参数列表中也不合法，不能把 <code>y</code> 省写类型；只有早已废弃的 K&amp;R 旧式标识符列表才有缺省 <code>int</code> 规则）。必须写成 <code>float findMax(float x, float y)</code>。</li>
            <li><strong>省略返回类型默认返回 <code>int</code>：</strong>在传统 ANSI C 中，若省略函数名前的返回类型（如 <code>maxIt(float x, float y)</code>），默认返回类型为 <code>int</code>。若函数不返回任何值，必须显式声明为 <code>void</code>（如 <code>void display(int x, double y)</code>）。</li>
            <li><strong>函数原型的放置位置（Placement of Prototypes）：</strong>
              <ol>
                <li>放在 <code>main()</code> <strong>外部上方</strong>（推荐，或放在 <code>.h</code> 头文件中用 <code>#include</code> 引入）：对该源文件中的所有函数均可见，任何函数都能调用它。</li>
                <li>放在 <code>main()</code> <strong>内部</strong>的变量声明区：仅对 <code>main()</code> 局部可见，只有 <code>main()</code> 有权调用它。</li>
              </ol>
            </li>
          </ul>`
        }
      ]
    },
    {
      id: "6.3",
      titleEn: "6.3 Returning a Value, Function Stubs & Empty Parameter Lists",
      titleZh: "6.3 函数返回值（return）、类型自动转换、函数桩（Stub）与空参数列表",
      intuition: {
        en: String.raw`<p>While you can pass <em>many</em> arguments into a function, a C function can directly return <strong>at most one value</strong> via the <code>return</code> statement. When <code>return expression;</code> executes, C first evaluates <code>expression</code>, automatically converts that result to the function's declared return data type (if different), and immediately transfers control back to the caller.</p>`,
        zh: String.raw`<p>虽然我们可以向函数传入任意多个参数，但 C 函数通过 <code>return</code> 语句<strong>最多只能直接返回一个值</strong>。当执行 <code>return expression;</code> 时，系统会先算出 <code>expression</code> 的值，若其类型与函数首部声明的返回类型不一致，系统会<strong>强制将其自动转换为函数首部声明的返回类型</strong>，然后立即结束当前函数并把结果传回主调函数。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "The return Statement, Type Conversion, Stubs & void Parameter Lists",
          labelZh: "return 返回机制、返回值类型失配风险、函数桩（Stubs）与 void 空参声明",
          contentEn: String.raw`<p><strong>1. Return Type Conversion Pitfall:</strong></p>
          <p>Suppose a function is declared as <code>int calc(void)</code>, but inside its body you write <code>return 3.85;</code>. This will <strong>not</strong> cause a compiler error! Instead, C silently truncates <code>3.85</code> to the declared return type <code>int</code> (returning <code>3</code>), leading to loss of fractional precision. Always ensure the returned expression matches the header's return type!</p>
          <p><strong>2. Function Stubs (Top-Down Development):</strong></p>
          <p>A <strong>stub</strong> is a minimal placeholder version of a function written so that the rest of the program can be compiled, linked, and tested before the function's full algorithm is finished. A good stub prints a message confirming it was entered, displays the values of its received arguments, and returns a dummy constant of the correct type:</p>
          <pre class="code-snippet">/* A stub for findMax() used during early program testing */
float findMax(float x, float y)
{
    printf("In findMax()\n");
    printf("The value of x is %f\n", x);
    printf("The value of y is %f\n", y);
    return 1.0f;   /* Dummy return value so caller compiles and links */
}</pre>
          <p><strong>3. Functions with Empty Parameter Lists (<code>void</code> vs <code>()</code>):</strong></p>
          <ul>
            <li>In a prototype, <code>int display(void);</code> explicitly forbids passing any arguments (passing an argument triggers a compile error).</li>
            <li>In legacy C (C89/C99), an empty prototype <code>int display();</code> meant "an unspecified number of arguments" (disabling prototype type-checking!). Therefore, always prefer <code>int display(void);</code> in C!</li>
            <li>When <em>calling</em> a zero-parameter function, always write empty parentheses: <code>display();</code>.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>1. 返回值类型失配隐患（网站 6.3 思考题 &amp; PPT 重点）：</strong></p>
          <p>如果函数首部声明返回 <code>int</code>，而 <code>return</code> 语句返回了一个 <code>double</code>（例如 <code>return 9.75;</code>），<strong>编译器不会报错</strong>，但会自动把返回值强制转换为函数首部声明的 <code>int</code> 类型（截断为 <code>9</code>），从而引发隐蔽的计算精度丢失！此外，若非 <code>void</code> 函数执行到右花括号结束仍未遇到任何 <code>return</code> 语句，主调函数将收到不可预测的未定义垃圾值（Undefined Behavior）。</p>
          <p><strong>2. 函数桩（Function Stubs —— 自顶向下模块化开发利器）：</strong></p>
          <p>在开发大型程序（如教材案例“儿童身高年龄常模计算 Age Norms”）时，常先写好主控流程，而把尚未实现的子函数写成<strong>函数桩（Stub，占位函数）</strong>。一个合格的 Stub 必须能与主调模块一起通过编译和链接，通常打印一条进入提示、打印收到的形参值，并返回一个类型匹配的假常数：</p>
          <pre class="code-snippet">/* findMax() 的函数桩（Stub）示例 */
float findMax(float x, float y)
{
    printf("In findMax()\n");
    printf("The value of x is %f\n", x);
    printf("The value of y is %f\n", y);
    return 1.0f;   /* 占位返回值，保证主程序能编译链接测试 */
}</pre>
          <p><strong>3. 空参数列表声明：<code>int f(void);</code> 与 <code>int f();</code> 的区别（网站 6.2 思考题）：</strong></p>
          <ul>
            <li>在 C 语言（C89/C99/C11）中，原型 <code>int f(void);</code> 明确告诉编译器“该函数<strong>不接受任何参数</strong>”（传参会报错）。</li>
            <li>而空括号原型 <code>int f();</code> 在传统 C 中表示“参数个数与类型未指定（关闭参数检查）”。因此在 C 语言中声明无参函数时，<strong>应当始终写 <code>(void)</code></strong>！调用无参函数时则写空括号 <code>f();</code>。</li>
          </ul>`
        }
      ]
    },
    {
      id: "6.4",
      titleEn: "6.4 Standard Library Functions: Math, Random Numbers, Character I/O & ctype",
      titleZh: "6.4 标准库函数大全：数学库、随机数缩放、字符 I/O 与字符处理",
      intuition: {
        en: String.raw`<p>Why reinvent the wheel? ANSI C provides 15 standard library header files packed with pre-tested functions for mathematical formulas (<code>&lt;math.h&gt;</code>), pseudo-random simulations (<code>&lt;stdlib.h&gt;</code>), single-character I/O (<code>&lt;stdio.h&gt;</code>), and character classification/conversion (<code>&lt;ctype.h&gt;</code>). Always <code>#include</code> the proper header file so the compiler sees the official function prototypes!</p>`,
        zh: String.raw`<p>ANSI C 标准库由 15 个标准头文件组成，提供了大量经过严格测试的预置函数。使用任何库函数前，只需记住五件事：函数名、所需实参类型、返回值类型、功能描述，以及用 <code>#include &lt;header.h&gt;</code> 引入包含其原型的头文件。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Mathematical (<math.h>), Character (<ctype.h>), I/O (<stdio.h>) & Conversion (<stdlib.h>) Functions",
          labelZh: "数学函数、字符 I/O（getchar/putchar）、字符分类转换（<ctype.h>）与字符串转数值",
          contentEn: String.raw`<p><strong>1. Mathematical Library Functions (<code>#include &lt;math.h&gt;</code> — the standard functions below take &amp; return <code>double</code>):</strong></p>
          <ul>
            <li><code>sqrt(x)</code>: square root $\sqrt{x}$ ($x \ge 0$); <code>pow(x, y)</code>: power $x^y$; <code>fabs(x)</code>: floating-point absolute value $|x|$ (note: integer absolute value is <code>abs(n)</code> in <code>&lt;stdlib.h&gt;</code>!).</li>
            <li><code>log(x)</code>: natural logarithm $\ln x$; <code>log10(x)</code>: $\log_{10} x$; <code>exp(x)</code>: $e^x$; <code>sin(x)</code>, <code>cos(x)</code>, <code>tan(x)</code> (angle $x$ in <strong>radians</strong>!).</li>
          </ul>
          <p><strong>2. Single-Character I/O (<code>#include &lt;stdio.h&gt;</code>):</strong></p>
          <ul>
            <li><code>int getchar(void)</code>: reads the next single character from standard input and returns its integer ASCII code (or <code>EOF</code> on end-of-file). <em>Why does <code>getchar()</code> return <code>int</code> instead of <code>char</code>?</em> Because it must be able to return all 256 possible byte values <strong>plus</strong> the distinct out-of-band sentinel <code>EOF</code> (usually <code>-1</code>)!</li>
            <li><code>int putchar(int c)</code>: displays a single character on the terminal, e.g., <code>putchar('a');</code>.</li>
          </ul>
          <p><strong>3. Character Processing Functions (<code>#include &lt;ctype.h&gt;</code>):</strong></p>
          <ul>
            <li>Classification (return nonzero if true, <code>0</code> if false): <code>isalpha(c)</code> (letter), <code>isdigit(c)</code> (digit <code>'0'..'9'</code>), <code>isalnum(c)</code> (letter or digit), <code>islower(c)</code>, <code>isupper(c)</code>, <code>isspace(c)</code>.</li>
            <li>Case Conversion: <code>toupper(c)</code> (returns uppercase equivalent if lowercase, else unchanged), <code>tolower(c)</code> (returns lowercase equivalent).</li>
          </ul>
          <p><strong>4. String-to-Number Conversion (<code>#include &lt;stdlib.h&gt;</code>):</strong></p>
          <ul>
            <li><code>int atoi(const char *s)</code>: converts ASCII string (e.g., <code>"1234"</code>) to <code>int</code>.</li>
            <li><code>double atof(const char *s)</code>: converts ASCII string (e.g., <code>"3.14"</code>) to <code>double</code>.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>1. 数学库函数（<code>#include &lt;math.h&gt;</code> —— 以下列出的常用函数参数与返回值均为 <code>double</code>）：</strong></p>
          <ul>
            <li><code>sqrt(x)</code>：算术平方根 $\sqrt{x}$（要求 $x \ge 0$）；<code>pow(x, y)</code>：幂运算 $x^y$；<code>fabs(x)</code>：浮点数绝对值 $|x|$（注意整数绝对值是 <code>&lt;stdlib.h&gt;</code> 中的 <code>abs(n)</code>！）。</li>
            <li><code>log(x)</code>：自然对数 $\ln x$；<code>log10(x)</code>：常用对数 $\log_{10} x$；<code>exp(x)</code>：$e^x$；<code>sin(x), cos(x), tan(x)</code>（参数 $x$ 必须为<strong>弧度制 Radians</strong>）。</li>
          </ul>
          <p><strong>2. 单字符输入输出函数（<code>#include &lt;stdio.h&gt;</code>）：</strong></p>
          <ul>
            <li><code>int getchar(void)</code>：从键盘缓冲区读取下一个字符。<strong>⚠️ 必考问答题：为什么 <code>getchar()</code> 的返回类型是 <code>int</code> 而不是 <code>char</code>？</strong> 因为除了要表示所有合法字符的编码（$0\sim 255$）外，它还必须能够返回不与任何字符冲突的文件结束符 <strong><code>EOF</code>（通常为 <code>-1</code>）</strong>，<code>char</code> 类型装不下这第 257 种状态！</li>
            <li><code>int putchar(int c)</code>：向终端输出单个字符（如 <code>putchar('a');</code>）。</li>
          </ul>
          <p><strong>3. 字符分类与大小写转换函数（<code>#include &lt;ctype.h&gt;</code>）：</strong></p>
          <ul>
            <li>判断函数（满足条件返回非零真值，否则返回 <code>0</code>）：<code>isalpha(c)</code>（字母）、<code>isdigit(c)</code>（十进制数字字符 <code>'0'~'9'</code>）、<code>isalnum(c)</code>（字母或数字）、<code>isupper(c)</code>（大写字母）、<code>islower(c)</code>（小写字母）。</li>
            <li>转换函数：<code>toupper(c)</code>（转大写）、<code>tolower(c)</code>（转小写）。</li>
          </ul>
          <p><strong>4. 字符串与数值转换函数（<code>#include &lt;stdlib.h&gt;</code>）：</strong></p>
          <ul>
            <li><code>atoi("256")</code> $\to$ 返回整数 <code>256</code>；<code>atof("3.14")</code> $\to$ 返回双精度浮点数 <code>3.14</code>。</li>
          </ul>`
        },
        {
          type: "theorem",
          labelEn: "Random Numbers (rand & srand), Scaling Formula & Simulations",
          labelZh: "伪随机数生成（rand 与 srand）、区间缩放公式与抛硬币/掷骰子模拟",
          contentEn: String.raw`<p>Defined in <code>&lt;stdlib.h&gt;</code>:</p>
          <ul>
            <li><code>int rand(void)</code>: returns a pseudo-random integer between <code>0</code> and <code>RAND_MAX</code> (at least <code>32767</code>). Without seeding, <code>rand()</code> produces the exact same sequence every time the program runs!</li>
            <li><code>void srand(unsigned int seed)</code>: seeds the random-number generator. Calling <code>srand((unsigned)time(NULL));</code> (with <code>#include &lt;time.h&gt;</code>) uses the system clock as a seed; runs with the same seed repeat the same sequence (e.g. within one second). <strong>Call <code>srand()</code> ONLY ONCE at the beginning of <code>main()</code>—never inside a loop!</strong></li>
          </ul>
          <p><strong>Scaling Formulas (Textbook Section 6.4):</strong></p>
          <ul>
            <li>Random integer in $[0, N-1]$: <code>rand() % N</code></li>
            <li>Random integer in $[1, N]$: <code>1 + rand() % N</code> (e.g., a 6-sided die roll is <code>1 + rand() % 6</code>)</li>
            <li><strong>General Scaling Formula for closed integer range $[a, b]$ ($a \le b$):</strong>
            $$\text{num} = a + \text{rand}() \bmod (b - a + 1) \quad \Longleftrightarrow \quad \texttt{a + rand() \% (b - a + 1)}$$</li>
            <li>Random floating-point number in $[0.0, 1.0]$: <code>(double)rand() / RAND_MAX</code>.</li>
          </ul>
          <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;time.h&gt;

int main(void)
{
    srand((unsigned)time(NULL));   /* Seed ONCE at program start! */

    for (int i = 0; i &lt; 5; i++) {
        int die1 = 1 + rand() % 6;
        int die2 = 1 + rand() % 6;
        printf("Roll %d: %d + %d = %d\n", i + 1, die1, die2, die1 + die2);
    }
    return 0;
}</pre><p><strong>Range caveat:</strong> <code>rand()%N</code> may be biased, requires <code>N&gt;0</code>, and can reach every desired offset only when the range fits within <code>RAND_MAX+1</code>.</p>`,
          contentZh: String.raw`<p>C 语言在 <code>&lt;stdlib.h&gt;</code> 中提供了两个伪随机数函数：</p>
          <ul>
            <li><code>int rand(void)</code>：返回一个介于 <code>0</code> 到 <code>RAND_MAX</code>（至少为 $32767$）之间的伪随机整数。若不设置种子（或固定用 <code>srand(1)</code>），每次运行程序生成的随机数序列都<strong>完全一模一样</strong>！</li>
            <li><code>void srand(unsigned int seed)</code>：为 <code>rand()</code> 提供起始“种子（Seed）”。配合 <code>&lt;time.h&gt;</code> 中的当前系统时间戳调用 <code>srand((unsigned)time(NULL));</code>，即可让使用时钟作为种子；相同种子会生成相同序列（例如同一秒内运行）。<strong>⚠️ 铁律：<code>srand()</code> 在整个程序中只能在 <code>main()</code> 开头调用一次，绝不能放进循环或被频繁调用的子函数里！</strong>（因为循环在 1 秒内跑完几千次时 <code>time(NULL)</code> 秒数不变，反复重置相同种子会导致每次 <code>rand()</code> 吐出完全相同的数！）</li>
          </ul>
          <p><strong>随机数区间缩放公式（Scaling —— 必背考点）：</strong></p>
          <ul>
            <li>生成 $[0, N-1]$ 内的随机整数：<code>rand() % N</code>（如抛硬币正反面 $0/1$：<code>rand() % 2</code>）</li>
            <li>生成 $[1, N]$ 内的随机整数：<code>1 + rand() % N</code>（如掷一颗六面骰子 $1\sim 6$：<code>1 + rand() % 6</code>）</li>
            <li><strong>生成闭区间 $[a, b]$ 内随机整数的万能公式（共有 $b - a + 1$ 个可能值）：</strong>
            $$\texttt{a + rand() \% (b - a + 1)}$$
            例如生成 $[10, 99]$ 之间的两位随机整数：<code>10 + rand() % (99 - 10 + 1)</code> 即 <code>10 + rand() % 90</code>。</li>
          </ul><p><strong>范围限制：</strong><code>rand()%N</code> 可能存在取模偏差，要求 <code>N&gt;0</code>；目标范围还需不超过 <code>RAND_MAX+1</code> 才能覆盖每个偏移量。</p>`
        },
        {
          type: "warning",
          labelEn: "Common Programming Errors in Chapter 6",
          labelZh: "第六章五大常见编程与编译错误汇总",
          contentEn: String.raw`<ol>
            <li><strong>Passing Incorrect Data Types or Wrong Argument Order:</strong> Passing arguments in the wrong order or incompatible types to a function.</li>
            <li><strong>Omitting a Called Function's Prototype:</strong> Calling a function before the compiler has seen either its prototype or its definition.</li>
            <li><strong>Terminating a Function's Header Line with a Semicolon:</strong> Writing <code>float findMax(float x, float y); { ... }</code> causes a syntax error.</li>
            <li><strong>Forgetting to Include a Data Type for Each Parameter:</strong> Writing <code>float findMax(float x, y)</code> instead of <code>float findMax(float x, float y)</code>.</li>
            <li><strong>Returning a Different Data Type than Specified in the Header:</strong> Causes silent automatic conversion/truncation (e.g., returning a <code>float</code> from an <code>int</code> function truncates the decimal part).</li>
          </ol>`,
          contentZh: String.raw`<ol>
            <li><strong>实参类型或顺序错误：</strong>传给函数的实参顺序与形参声明顺序颠倒，或类型不兼容。</li>
            <li><strong>漏写被调函数的原型声明（Prototype）：</strong>函数定义在 <code>main()</code> 之后，却未在调用前提供函数原型。</li>
            <li><strong>在函数定义首部末尾误加分号：</strong>原型末尾必须有分号，但函数定义首部 <code>float findMax(float x, float y)</code> 末尾绝不能加分号！</li>
            <li><strong>形参列表中漏写某个形参的数据类型：</strong>误写成 <code>int add(int a, b)</code>（正确写法是 <code>int add(int a, int b)</code>）。</li>
            <li><strong>返回值类型与函数首部声明类型不一致：</strong>会导致静默强制类型转换（如函数返回类型声明为 <code>int</code> 却 <code>return 3.14;</code>，小数部分被静默截断）。</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "c-lang-ch6-lec1",
      sourceEn: "Lab Sheet 06 (Main Task) — Modular Random Number Addition with randNumFun() & addFun()",
      sourceZh: "实验 06 核心题：用 randNumFun() 与 addFun(int, int) 实现模块化随机数加法",
      questionEn: String.raw`<p>Design a modular C program with two custom functions:</p>
      <ol>
        <li><code>int randNumFun(void)</code>: generates, prints, and returns a random integer in $[1, 100]$.</li>
        <li><code>int addFun(int a, int b)</code>: receives two integers, returns their sum <code>a + b</code>.</li>
      </ol>
      <p>In <code>main()</code>, seed the random number generator once with <code>srand((unsigned)time(NULL))</code>, call <code>randNumFun()</code> twice to obtain two random numbers, pass them to <code>addFun()</code>, and display the result.</p>`,
      questionZh: String.raw`<p>按照实验 06 要求，编写一个包含两个自定义函数的模块化程序：</p>
      <ol>
        <li><code>int randNumFun(void)</code>：生成并返回一个 $[1, 100]$ 范围内的随机整数。</li>
        <li><code>int addFun(int a, int b)</code>：接收两个整型形参，计算并返回它们的和 <code>a + b</code>。</li>
      </ol>
      <p>在 <code>main()</code> 中先调用一次 <code>srand((unsigned)time(NULL))</code> 播种，然后调用两次 <code>randNumFun()</code> 获取两个随机数，再将它们传给 <code>addFun()</code> 求和并打印结果。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;time.h&gt;

/* Function Prototypes (end with semicolons!) */
int randNumFun(void);
int addFun(int a, int b);

int main(void)
{
    int num1, num2, sum;

    /* Seed PRNG once at start of main() */
    srand((unsigned)time(NULL));

    num1 = randNumFun();
    num2 = randNumFun();
    sum  = addFun(num1, num2);

    printf("Random number 1: %d\n", num1);
    printf("Random number 2: %d\n", num2);
    printf("Sum from addFun: %d + %d = %d\n", num1, num2, sum);
    return 0;
}

/* Function Definitions (no semicolons on header lines!) */
int randNumFun(void)
{
    return 1 + rand() % 100;   /* Scaled to [1, 100] */
}

int addFun(int a, int b)
{
    return a + b;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;time.h&gt;

/* 1. 函数原型声明（末尾必须有分号！） */
int randNumFun(void);
int addFun(int a, int b);

int main(void)
{
    int num1, num2, sum;

    /* 仅在 main() 开头播种一次！千万不要放进 randNumFun() 内部！ */
    srand((unsigned)time(NULL));

    num1 = randNumFun();
    num2 = randNumFun();
    sum  = addFun(num1, num2);

    printf("Random number 1: %d\n", num1);
    printf("Random number 2: %d\n", num2);
    printf("Sum from addFun: %d + %d = %d\n", num1, num2, sum);
    return 0;
}

/* 2. 函数定义（首部末尾绝不能加分号！） */
int randNumFun(void)
{
    return 1 + rand() % 100;   /* 区间缩放到 [1, 100] */
}

int addFun(int a, int b)
{
    return a + b;
}</pre>`,
      keyPointEn: String.raw`Notice why <code>srand((unsigned)time(NULL))</code> MUST be in <code>main()</code> and NOT inside <code>randNumFun()</code>: if <code>srand()</code> were inside <code>randNumFun()</code>, calling <code>randNumFun()</code> twice within the same second would re-seed with the exact same timestamp and return the exact same number twice!`,
      keyPointZh: String.raw`实验 06 最核心感悟：为什么 <code>srand(time(NULL))</code> 必须放在 <code>main()</code> 中而不能放在 <code>randNumFun()</code> 内部？因为连续调用两次 <code>randNumFun()</code> 间隔不到 1 微秒，<code>time(NULL)</code> 返回的秒数完全相同！如果在 <code>randNumFun()</code> 内部调用 <code>srand</code>，两次调用会用同一个种子重置随机序列，导致生成的 <code>num1</code> 和 <code>num2</code> 永远相等！`
    },
    {
      id: "c-lang-ch6-lec2",
      sourceEn: "Lab Sheet 06 (More Practice 1) — Filtering Characters with getchar() & putchar() Until 'x'",
      sourceZh: "实验 06 拓展练习 1：使用 getchar() 与 putchar() 逐字符流式读取直到遇到字符 'x'",
      questionEn: String.raw`<p>Write a C program using <code>getchar()</code> and <code>putchar()</code> that reads a stream of characters from the keyboard and echoes each character to the screen, stopping immediately when the character <code>'x'</code> (or <code>'\n'</code> / <code>EOF</code>) is encountered. For example, if the user enters:</p>
      <p><code>abcd1234efgh_x_wxyz</code></p>
      <p>the program should output:</p>
      <p><code>abcd1234efgh_</code></p>`,
      questionZh: String.raw`<p>编写 C 程序，利用标准库字符 I/O 函数 <code>getchar()</code> 和 <code>putchar()</code> 从键盘逐个读取字符并原样输出到屏幕上，一旦遇到哨兵字符 <code>'x'</code>（或换行符 <code>'\n'</code> / <code>EOF</code>）立即停止输出。例如当输入为：</p>
      <p><code>abcd1234efgh_x_wxyz</code></p>
      <p>程序应当精确输出：</p>
      <p><code>abcd1234efgh_</code></p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int ch;   /* Declared as int to safely hold all chars + EOF */

    printf("Enter a string (stops at 'x'): ");
    while ((ch = getchar()) != 'x' &amp;&amp; ch != '\n' &amp;&amp; ch != EOF) {
        putchar(ch);
    }
    putchar('\n');
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int ch;   /* 使用 int 接收 getchar()，既能存字符又能检测 EOF */

    printf("Enter a string (stops at 'x'): ");
    /* 注意 (ch = getchar()) 外面的括号必不可少，因为 != 优先级高于 = ！ */
    while ((ch = getchar()) != 'x' &amp;&amp; ch != '\n' &amp;&amp; ch != EOF) {
        putchar(ch);
    }
    putchar('\n');
    return 0;
}</pre>`,
      keyPointEn: String.raw`In <code>while ((ch = getchar()) != 'x')</code>, the parentheses around <code>(ch = getchar())</code> are mandatory because the inequality operator <code>!=</code> has higher precedence than assignment <code>=</code>!`,
      keyPointZh: String.raw`经典运算符优先级考点：在 <code>while ((ch = getchar()) != 'x')</code> 中，赋值表达式外面的括号 <code>(ch = getchar())</code> 绝对不能省略！因为 <code>!=</code> 的优先级高于 <code>=</code>，若不加括号会先算 <code>getchar() != 'x'</code>，把比较结果 <code>0</code> 或 <code>1</code> 赋给 <code>ch</code>！`
    },
    {
      id: "c-lang-ch6-lec3",
      sourceEn: "Lab Sheet 06 (More Practice 2) — Modular Floating-Point Square Function squareFun(float)",
      sourceZh: "实验 06 拓展练习 2：编写计算浮点数平方的模块化函数 squareFun(float)",
      questionEn: String.raw`<p>Write a complete C program containing a function <code>float squareFun(float x)</code> (with a proper function prototype before <code>main()</code> and definition after <code>main()</code>) that accepts a single-precision floating-point number from the user and returns its square $x^2$. Display the result to 2 decimal places.</p>`,
      questionZh: String.raw`<p>编写完整的 C 程序，包含自定义函数 <code>float squareFun(float x)</code>（要求在 <code>main()</code> 前声明函数原型，在 <code>main()</code> 后编写函数定义），接收用户输入的一个单精度浮点数 <code>x</code>，计算并返回其平方 $x^2$，保留 2 位小数输出。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

float squareFun(float x);   /* Function prototype */

int main(void)
{
    float num, result;
    printf("Enter a floating-point number: ");
    scanf("%f", &amp;num);

    result = squareFun(num);
    printf("The square of %.2f is %.2f\n", num, result);
    return 0;
}

float squareFun(float x)    /* Function header */
{
    return x * x;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

float squareFun(float x);   /* 函数原型声明（带分号） */

int main(void)
{
    float num, result;
    printf("Enter a floating-point number: ");
    scanf("%f", &amp;num);

    result = squareFun(num);
    printf("The square of %.2f is %.2f\n", num, result);
    return 0;
}

float squareFun(float x)    /* 函数定义首部（无分号） */
{
    return x * x;
}</pre>`,
      keyPointEn: String.raw`Always verify the 4 consistency points of a C function: (1) prototype return/param types, (2) call site argument types & receiving variable type, (3) header return/param types, and (4) expression type in <code>return</code>.`,
      keyPointZh: String.raw`牢记教材 Program 6.2 总结的自定义函数四处一致性核对：① 原型声明类型；② 调用处实参与接收变量类型；③ 函数首部类型；④ <code>return</code> 表达式类型。`
    },
    {
      id: "c-lang-ch6-lec4",
      sourceEn: "Textbook Section 6.3 Case Study — Calculating Child Age Norms (Modular Design)",
      sourceZh: "教材 6.3 节案例研究：儿童身高年龄常模与偏差百分比计算（自顶向下模块化设计）",
      questionEn: String.raw`<p>In Textbook Section 6.3's Case Study (<em>Calculating Age Norms</em>), the expected normal height (in inches) of a child aged $6 \le \text{age} \le 11$ is given by the empirical formula:</p>
      $$\text{norm} = -0.25 \times (\text{age} - 6)^2 + 3.5 \times (\text{age} - 6) + 45.0$$
      <p>and the percentage deviation of a child's actual height from the norm is:</p>
      $$\text{perdiff} = \frac{\text{height} - \text{norm}}{\text{norm}} \times 100\%$$
      <p>Write a modular C program using two helper functions <code>float norms(float age)</code> and <code>float pcdiff(float actual, float base)</code> to compute and display both values.</p>`,
      questionZh: String.raw`<p>在教材 6.3 节案例研究（Calculating Age Norms）中，6 至 11 岁儿童的预测标准身高（英寸）计算公式为：</p>
      $$\text{norm} = -0.25 \times (\text{age} - 6)^2 + 3.5 \times (\text{age} - 6) + 45.0$$
      <p>实际身高 <code>height</code> 与标准身高 <code>norm</code> 的偏差百分比公式为：</p>
      $$\text{perdiff} = \frac{\text{height} - \text{norm}}{\text{norm}} \times 100\%$$
      <p>编写模块化 C 程序，分别定义 <code>float norms(float age)</code> 和 <code>float pcdiff(float actual, float base)</code> 两个子函数完成计算。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

float norms(float age);
float pcdiff(float actual, float base);

int main(void)
{
    float age, height, normHeight, perdiff;

    printf("Enter the child's age (6.0 - 11.0): ");
    scanf("%f", &amp;age);
    printf("Enter the child's actual height (inches): ");
    scanf("%f", &amp;height);

    normHeight = norms(age);
    perdiff    = pcdiff(height, normHeight);

    printf("Predicted normal height: %.2f inches\n", normHeight);
    printf("Percentage deviation   : %+.2f%%\n", perdiff);
    return 0;
}

float norms(float age)
{
    float d = age - 6.0f;
    return -0.25f * d * d + 3.5f * d + 45.0f;
}

float pcdiff(float actual, float base)
{
    return ((actual - base) / base) * 100.0f;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

float norms(float age);
float pcdiff(float actual, float base);

int main(void)
{
    float age, height, normHeight, perdiff;

    printf("Enter the child's age (6.0 - 11.0): ");
    scanf("%f", &amp;age);
    printf("Enter the child's actual height (inches): ");
    scanf("%f", &amp;height);

    normHeight = norms(age);
    perdiff    = pcdiff(height, normHeight);

    printf("Predicted normal height: %.2f inches\n", normHeight);
    printf("Percentage deviation   : %+.2f%%\n", perdiff);
    return 0;
}

float norms(float age)
{
    float d = age - 6.0f;
    return -0.25f * d * d + 3.5f * d + 45.0f;
}

float pcdiff(float actual, float base)
{
    return ((actual - base) / base) * 100.0f;
}</pre>`,
      keyPointEn: String.raw`Each function has a single, clear responsibility: <code>norms()</code> knows the biological formula, <code>pcdiff()</code> knows percentage math, and <code>main()</code> coordinates I/O.`,
      keyPointZh: String.raw`体会单一职责原则：<code>norms()</code> 只负责常模公式计算，<code>pcdiff()</code> 只负责相对误差百分比计算，<code>main()</code> 只负责输入输出与调度。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Function Prototype vs Header Syntax Errors",
      titleZh: "考法一：函数原型与函数首部语法找错（分号与形参类型省略）",
      freq: "★★★★★",
      descEn: String.raw`Examiners love giving 4 function headers/prototypes and asking which one is valid. Watch for the two classic traps: (1) <code>int func(int a, b)</code> (illegal because <code>b</code> has no type), and (2) <code>int func(int a, int b); { return a + b; }</code> (illegal semicolon after header before <code>{</code>). Meanwhile, <code>int func(int, int);</code> IS a valid prototype!`,
      descZh: String.raw`选择题必考！看到形如 <code>float fun(float x, y)</code>（漏写第二个形参类型）或函数定义首部带分号 <code>float fun(float x, float y); { ... }</code> 立即判错！但要注意：在<strong>函数原型声明</strong>中省略形参变量名（只写类型，如 <code>float fun(float, float);</code>）是<strong>完全合法</strong>的！`
    },
    {
      titleEn: "Pattern 2: Pass-by-Value Isolation & Return Type Truncation",
      titleZh: "考法二：按值传递互不干扰与返回值强制类型截断",
      freq: "★★★★★",
      descEn: String.raw`When a function modifies its formal parameter <code>x = x + 10;</code>, the caller's argument <code>a</code> does NOT change! Also, if a function's header says <code>int f(double x)</code> and it executes <code>return 4.9;</code>, the returned value is silently truncated to <code>4</code> before reaching the caller.`,
      descZh: String.raw`读程序写结果必考！① 被调函数在内部修改普通形参 <code>x = 100;</code>，主调函数的实参变量<strong>纹丝不动</strong>；② 若函数返回类型声明为 <code>int</code>，哪怕内部算出了 <code>4.9</code> 并 <code>return 4.9;</code>，传回主调函数的值也会被强行截断为整数 <code>4</code>（即使主调函数用 <code>double</code> 变量接收，收到的也是 <code>4.0</code>！）。`
    },
    {
      titleEn: "Pattern 3: Scaling rand() to [a, b]",
      titleZh: "考法三：rand() 随机数区间缩放公式填空",
      freq: "★★★★☆",
      descEn: String.raw`Memorize <code>a + rand() % (b - a + 1)</code> for generating a random integer in $[a, b]$. For example, a random integer from $-5$ to $5$ inclusive has $5 - (-5) + 1 = 11$ values, so the expression is <code>-5 + rand() % 11</code>.`,
      descZh: String.raw`填空与编程高频考点！求闭区间 $[a, b]$ 内的随机整数，先算区间内整数总个数 $N = b - a + 1$，再加左端点偏移量 $a$，即 <code>a + rand() % (b - a + 1)</code>（例如 $[-5, 5]$ 共 $11$ 个整数，写为 <code>-5 + rand() % 11</code>）。`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch6-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Section 6.2 — Prototypes & Header Lines",
      sourceTagZh: "6.2 节：函数原型与函数首部合法性辨析",
      questionEn: String.raw`<p>Which of the following pairs of Function Prototype and Function Header Line is <strong>completely valid</strong> in ANSI C?</p>
      <ol style="list-style-type: upper-alpha;">
        <li>Prototype: <code>double calc(double, int);</code> &nbsp;|&nbsp; Header: <code>double calc(double x, int n)</code></li>
        <li>Prototype: <code>double calc(double x, int n)</code> &nbsp;|&nbsp; Header: <code>double calc(double x, int n);</code></li>
        <li>Prototype: <code>double calc(double, int);</code> &nbsp;|&nbsp; Header: <code>double calc(double x, n)</code></li>
        <li>Prototype: <code>void calc(double x, int n);</code> &nbsp;|&nbsp; Header: <code>double calc(double x, int n)</code></li>
      </ol>`,
      questionZh: String.raw`<p>下列哪一组“函数原型（Prototype）”与“函数定义首部（Header Line）”的搭配在 ANSI C 中是<strong>完全合法</strong>的？</p>
      <ol style="list-style-type: upper-alpha;">
        <li>原型：<code>double calc(double, int);</code> &nbsp;|&nbsp; 首部：<code>double calc(double x, int n)</code></li>
        <li>原型：<code>double calc(double x, int n)</code> &nbsp;|&nbsp; 首部：<code>double calc(double x, int n);</code></li>
        <li>原型：<code>double calc(double, int);</code> &nbsp;|&nbsp; 首部：<code>double calc(double x, n)</code></li>
        <li>原型：<code>void calc(double x, int n);</code> &nbsp;|&nbsp; 首部：<code>double calc(double x, int n)</code></li>
      </ol>`,
      hintEn: String.raw`Check: (1) Which one ends with a semicolon? (2) Does every parameter in the header have its own type? (3) Do the return types match?`,
      hintZh: String.raw`核对三点：① 谁末尾有分号、谁没有？② 首部中每个形参是否都有独立类型？③ 原型与首部的返回类型是否一致？`,
      answerShortEn: "A",
      answerShortZh: "A",
      solutionEn: String.raw`<p><strong>Answer: A.</strong></p>
      <ul>
        <li><strong>A is valid:</strong> The prototype ends with a semicolon (parameter names are optional in prototypes), and the header line has no semicolon and declares types + names for both parameters.</li>
        <li><strong>B is invalid:</strong> Missing semicolon on prototype; illegal semicolon on header line.</li>
        <li><strong>C is invalid:</strong> Parameter <code>n</code> in the header is missing its data type <code>int</code>.</li>
        <li><strong>D is invalid:</strong> Conflicting return types (<code>void</code> vs <code>double</code>).</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>答案：A。</strong></p>
      <ul>
        <li><strong>A 正确：</strong>函数原型以分号结尾（原型中可省略形参名只写类型），函数首部不带分号且每个形参都有完整类型和名字。</li>
        <li><strong>B 错误：</strong>把分号写反了（原型漏了分号，定义首部误加了分号）。</li>
        <li><strong>C 错误：</strong>函数首部中第二个形参 <code>n</code> 漏写了数据类型 <code>int</code>。</li>
        <li><strong>D 错误：</strong>原型返回类型 <code>void</code> 与定义首部返回类型 <code>double</code> 冲突。</li>
      </ul>`
    },
    {
      id: "c-lang-ch6-q2",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 6.1 & 6.3 — Pass-by-Value & Return Type Conversion Trap",
      sourceTagZh: "6.1 & 6.3 节：按值传递与返回值类型截断陷阱",
      questionEn: String.raw`<p>What is the exact output printed by the following C program?</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int mystery(int a, double b)
{
    a = a + 10;
    return a + b;
}

int main(void)
{
    int a = 5;
    double res;
    res = mystery(a, 2.8);
    printf("a = %d, res = %.1f\n", a, res);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>下列 C 程序的精确输出结果是什么？</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int mystery(int a, double b)
{
    a = a + 10;
    return a + b;
}

int main(void)
{
    int a = 5;
    double res;
    res = mystery(a, 2.8);
    printf("a = %d, res = %.1f\n", a, res);
    return 0;
}</pre>`,
      hintEn: String.raw`1) Does changing <code>a</code> inside <code>mystery</code> affect <code>a</code> in <code>main</code>? 2) Look at the return type of <code>mystery</code>: it is <code>int</code>, not <code>double</code>!`,
      hintZh: String.raw`注意两点：① <code>mystery</code> 内部修改形参 <code>a</code> 会不会影响 <code>main</code> 里的 <code>a</code>？② <code>mystery</code> 的返回类型声明是 <code>int</code> 而不是 <code>double</code>！`,
      answerShortEn: "a = 5, res = 17.0",
      answerShortZh: "a = 5, res = 17.0",
      solutionEn: String.raw`<p><strong>Output: <code>a = 5, res = 17.0</code>.</strong></p>
      <ol>
        <li><strong>Pass-by-value:</strong> <code>main</code> passes a copy of <code>a</code> (<code>5</code>) to <code>mystery</code>. Inside <code>mystery</code>, the local parameter <code>a</code> becomes $5 + 10 = 15$, while <code>main</code>'s <code>a</code> remains <strong><code>5</code></strong>.</li>
        <li><strong>Return type conversion:</strong> Inside <code>mystery</code>, <code>a + b</code> evaluates to $15 + 2.8 = 17.8$ (a <code>double</code>). However, because <code>mystery</code> is declared to return <code>int</code>, <code>17.8</code> is truncated to the integer <code>17</code> upon return! Assigning <code>17</code> to <code>double res</code> stores <code>17.0</code>.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>精确输出：<code>a = 5, res = 17.0</code>。</strong></p>
      <ol>
        <li><strong>按值传递：</strong><code>main</code> 将 <code>a</code> 的副本（<code>5</code>）传给 <code>mystery</code>。在 <code>mystery</code> 内部，局部形参 <code>a</code> 变为 $5 + 10 = 15$，但 <code>main</code> 中的原变量 <code>a</code> 依然是 <strong><code>5</code></strong>。</li>
        <li><strong>返回值类型强制截断：</strong>在 <code>mystery</code> 中，<code>a + b</code> 的值为 $15 + 2.8 = 17.8$。但由于 <code>mystery</code> 首部声明的返回类型是 <strong><code>int</code></strong>，返回值在离开函数时被强制截断为整数 <code>17</code>！随后赋给 <code>double res</code> 变成 <code>17.0</code>。</li>
      </ol>`
    },
    {
      id: "c-lang-ch6-q3",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Section 6.4 — Scaling rand() to a Specific Range",
      sourceTagZh: "6.4 节：rand() 区间缩放公式",
      questionEn: String.raw`<p>Which C expression correctly generates a pseudo-random integer in the closed interval $[20, 50]$ (i.e., from 20 to 50 inclusive)?</p>
      <ol style="list-style-type: upper-alpha;">
        <li><code>20 + rand() % 30</code></li>
        <li><code>20 + rand() % 31</code></li>
        <li><code>rand() % 50 + 20</code></li>
        <li><code>1 + rand() % (50 - 20)</code></li>
      </ol>`,
      questionZh: String.raw`<p>下列哪个 C 表达式能够正确生成一个位于闭区间 $[20, 50]$ 内（即包含 20 和 50）的随机整数？</p>
      <ol style="list-style-type: upper-alpha;">
        <li><code>20 + rand() % 30</code></li>
        <li><code>20 + rand() % 31</code></li>
        <li><code>rand() % 50 + 20</code></li>
        <li><code>1 + rand() % (50 - 20)</code></li>
      </ol>`,
      hintEn: String.raw`Apply the formula <code>a + rand() % (b - a + 1)</code> with $a = 20, b = 50$. How many integers are in $[20, 50]$?`,
      hintZh: String.raw`套用公式 <code>a + rand() % (b - a + 1)</code>，其中 $a = 20, b = 50$。从 20 到 50 一共有多少个整数？`,
      answerShortEn: "B (20 + rand() % 31)",
      answerShortZh: "B（20 + rand() % 31）",
      solutionEn: String.raw`<p><strong>Answer: B (<code>20 + rand() % 31</code>).</strong> Using the scaling formula <code>a + rand() % (b - a + 1)</code> with $a = 20$ and $b = 50$, we have $b - a + 1 = 50 - 20 + 1 = 31$. Since <code>rand() % 31</code> produces $0 \dots 30$, adding $20$ produces $20 \dots 50$.</p>`,
      solutionZh: String.raw`<p><strong>答案：B（<code>20 + rand() % 31</code>）。</strong>根据区间缩放公式 <code>a + rand() % (b - a + 1)</code>，代入 $a = 20, b = 50$ 得 $b - a + 1 = 50 - 20 + 1 = 31$。因为 <code>rand() % 31</code> 的范围是 $0 \dots 30$，加上偏移量 $20$ 后恰好覆盖 $20 \dots 50$。</p>`
    },
    {
      id: "c-lang-ch6-q4",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Chapter 6 Core Concepts True/False",
      sourceTagZh: "第六章核心概念与库函数判断题",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>A C function can directly return two or more values using a comma-separated return statement like <code>return (a, b);</code>.</li>
        <li>The standard library function <code>getchar()</code> has return type <code>int</code> rather than <code>char</code> so that it can represent the <code>EOF</code> sentinel in addition to all valid character codes.</li>
        <li>To get different random numbers on each iteration of a <code>for</code> loop, you should call <code>srand((unsigned)time(NULL));</code> inside the body of the <code>for</code> loop right before each call to <code>rand()</code>.</li>
        <li>A function stub is a placeholder function that compiles and links with the calling module to allow top-down testing before the full function is implemented.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列四个关于函数与标准库的命题的<strong>真假（True / False）</strong>：</p>
      <ol>
        <li>C 函数可以通过写成 <code>return (a, b);</code> 的方式同时向主调函数直接返回两个值。</li>
        <li>标准库函数 <code>getchar()</code> 的返回值类型被设计为 <code>int</code> 而非 <code>char</code>，是为了除了表示所有合法字符编码外，还能容纳文件结束符 <code>EOF</code>。</li>
        <li>为了让 <code>for</code> 循环的每一轮都生成不同的随机数，应当把 <code>srand((unsigned)time(NULL));</code> 写在 <code>for</code> 循环体内部、每次调用 <code>rand()</code> 的正上方。</li>
        <li>函数桩（Function Stub）是一个能与主调模块一起编译和链接的占位函数，用于在最终算法完成前进行自顶向下的模块联调测试。</li>
      </ol>`,
      hintEn: String.raw`In statement 1, what does the comma operator <code>(a, b)</code> actually evaluate to? In statement 3, how fast does a <code>for</code> loop run compared to 1 second of <code>time(NULL)</code>?`,
      hintZh: String.raw`命题 1 中逗号表达式 <code>(a, b)</code> 只返回最后一个表达式 <code>b</code> 的值！命题 3 中 <code>for</code> 循环一秒钟能跑上百万次，而 <code>time(NULL)</code> 每秒才变一次！`,
      answerShortEn: "1: False, 2: True, 3: False, 4: True",
      answerShortZh: "1：假（False），2：真（True），3：假（False），4：真（True）",
      solutionEn: String.raw`<ol>
        <li><strong>False:</strong> A C function can directly return <strong>at most one value</strong>. (Writing <code>return (a, b);</code> evaluates the comma operator and returns only the single value <code>b</code>!)</li>
        <li><strong>True:</strong> <code>getchar()</code> returns an <code>int</code> so that all 256 byte values ($0\dots 255$) remain distinct from the negative sentinel <code>EOF</code> (typically <code>-1</code>).</li>
        <li><strong>False:</strong> Calling <code>srand(time(NULL))</code> inside a fast loop resets the generator with the <strong>same</strong> 1-second timestamp on every iteration, causing <code>rand()</code> to output the exact same number repeatedly! Call <code>srand()</code> only <strong>once</strong> at the start of <code>main()</code>.</li>
        <li><strong>True:</strong> This is the exact definition and purpose of a function stub (Textbook Section 6.2).</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假）：</strong>C 函数最多只能直接返回一个值（若写 <code>return (a, b);</code>，按逗号运算符规则只会返回最后一个值 <code>b</code>；若需返回多个值，必须使用第七章的地址传递/指针参数）。</li>
        <li><strong>True（真）：</strong>这是教材 6.4 节明确指出的设计原因，<code>int</code> 可以同时容纳所有字符编码和负值哨兵 <code>EOF</code>。</li>
        <li><strong>False（假）：</strong>把 <code>srand(time(NULL))</code> 放在循环内部是新手头号错误！由于循环在极短时间内跑完，<code>time(NULL)</code> 秒数不变，反复用同一个种子重置会导致每次 <code>rand()</code> 输出完全相同的数字。<code>srand()</code> 只应在程序开头调用一次。</li>
        <li><strong>True（真）：</strong>符合教材 6.2 节对函数桩（Stub）的定义。</li>
      </ol>`
    },
    {
      id: "c-lang-ch6-q5",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Section 6.4 — &lt;ctype.h&gt; & &lt;stdlib.h&gt; Library Functions",
      sourceTagZh: "6.4 节：&lt;ctype.h&gt; 与 &lt;stdlib.h&gt; 标准库函数输出追踪",
      questionEn: String.raw`<p>What is the exact output of the following C program?</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;
#include &lt;stdlib.h&gt;

int main(void)
{
    char c1 = 'g', c2 = '7';
    int num = atoi("42");

    printf("%c %d %d\n", toupper(c1), isdigit(c2) != 0, num + 8);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>下列 C 程序的精确输出结果是什么？</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;
#include &lt;stdlib.h&gt;

int main(void)
{
    char c1 = 'g', c2 = '7';
    int num = atoi("42");

    printf("%c %d %d\n", toupper(c1), isdigit(c2) != 0, num + 8);
    return 0;
}</pre>`,
      hintEn: String.raw`<code>toupper('g')</code> converts lowercase <code>'g'</code> to uppercase; <code>isdigit('7')</code> is nonzero; <code>atoi("42")</code> converts the string <code>"42"</code> to integer <code>42</code>.`,
      hintZh: String.raw`<code>toupper('g')</code> 将小写字母转为大写 <code>'G'</code>；<code>isdigit('7')</code> 返回非零真（<code>!= 0</code> 结果为 <code>1</code>）；<code>atoi("42")</code> 返回整数 <code>42</code>。`,
      answerShortEn: "G 1 50",
      answerShortZh: "G 1 50",
      solutionEn: String.raw`<p><strong>Output: <code>G 1 50</code>.</strong></p>
      <ul>
        <li><code>toupper('g')</code> returns <code>'G'</code>.</li>
        <li>Since <code>'7'</code> is a digit character, <code>isdigit('7')</code> returns a nonzero value, so <code>isdigit(c2) != 0</code> evaluates to <code>1</code>.</li>
        <li><code>atoi("42")</code> converts the string <code>"42"</code> to the integer <code>42</code>, and $42 + 8 = 50$.</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>输出：<code>G 1 50</code>。</strong></p>
      <ul>
        <li><code>toupper('g')</code> 返回大写字母 <code>'G'</code>。</li>
        <li><code>'7'</code> 是数字字符，<code>isdigit(c2)</code> 返回非零值，故 <code>isdigit(c2) != 0</code> 的值为 <code>1</code>。</li>
        <li><code>atoi("42")</code> 将字符串 <code>"42"</code> 转为整数 <code>42</code>，$42 + 8 = 50$。</li>
      </ul>`
    },
    {
      id: "c-lang-ch6-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Section 6.4 — Coin Toss Simulation Function",
      sourceTagZh: "教材 6.4 节经典案例：抛硬币正反面频率模拟（Coin Toss Simulation）",
      questionEn: String.raw`<p>Write a modular C program that simulates tossing a fair coin $N = 1000$ times. Define a function <code>int flipCoin(void)</code> that returns <code>1</code> for Heads and <code>0</code> for Tails using <code>rand() % 2</code>. In <code>main()</code>, call <code>flipCoin()</code> $1000$ times, count the total number of Heads and Tails, and print their percentages to 2 decimal places.</p>`,
      questionZh: String.raw`<p>编写模块化 C 程序模拟抛硬币 $N = 1000$ 次。定义子函数 <code>int flipCoin(void)</code>，利用 <code>rand() % 2</code> 返回 <code>1</code>（代表正面 Heads）或 <code>0</code>（代表反面 Tails）。在 <code>main()</code> 中先调用 <code>srand((unsigned)time(NULL))</code>，随后循环调用 $1000$ 次 <code>flipCoin()</code>，统计正反面出现的次数及各自所占百分比（保留 2 位小数）。</p>`,
      hintEn: String.raw`Seed once in <code>main()</code>, call <code>flipCoin()</code> inside a <code>for (int i = 0; i &lt; 1000; i++)</code> loop, and cast to <code>double</code> when computing percentages: <code>(heads / 1000.0) * 100.0</code>.`,
      hintZh: String.raw`在 <code>main()</code> 开头播种一次，循环 1000 次调用 <code>flipCoin()</code>，计算百分比时使用 <code>1000.0</code> 避免整数除法截断。`,
      answerShortEn: "Define int flipCoin(void) { return rand() % 2; } and accumulate heads/tails over 1000 calls in main().",
      answerShortZh: "定义 int flipCoin(void) { return rand() % 2; } 并在 main() 中循环调用 1000 次统计比例。",
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;time.h&gt;

int flipCoin(void);   /* Function prototype */

int main(void)
{
    const int TOSSES = 1000;
    int heads = 0, tails = 0;

    srand((unsigned)time(NULL));

    for (int i = 0; i &lt; TOSSES; i++) {
        if (flipCoin() == 1)
            heads++;
        else
            tails++;
    }

    printf("Total Tosses: %d\n", TOSSES);
    printf("Heads: %d (%.2f%%)\n", heads, (heads * 100.0) / TOSSES);
    printf("Tails: %d (%.2f%%)\n", tails, (tails * 100.0) / TOSSES);
    return 0;
}

int flipCoin(void)
{
    return rand() % 2;   /* Returns 0 or 1 */
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;time.h&gt;

int flipCoin(void);   /* 函数原型 */

int main(void)
{
    const int TOSSES = 1000;
    int heads = 0, tails = 0;

    srand((unsigned)time(NULL));   /* 仅播种一次 */

    for (int i = 0; i &lt; TOSSES; i++) {
        if (flipCoin() == 1)
            heads++;
        else
            tails++;
    }

    printf("Total Tosses: %d\n", TOSSES);
    printf("Heads: %d (%.2f%%)\n", heads, (heads * 100.0) / TOSSES);
    printf("Tails: %d (%.2f%%)\n", tails, (tails * 100.0) / TOSSES);
    return 0;
}

int flipCoin(void)
{
    return rand() % 2;   /* 等概率返回 0 或 1 */
}</pre>`
    }
  ]
};

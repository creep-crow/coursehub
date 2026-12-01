/* Course: c-lang | ch02.js — registered via CourseHub.data("c-lang").ch2 */
CourseHub.data("c-lang").ch2 = {
  id: "ch2",
  number: "Chapter 2",
  titleEn: "Getting Started in C Programming",
  titleZh: "第二章：C 语言编程入门",
  subtitleEn: "Identifiers, reserved words, main() & programming style, printf() & escape sequences, primitive data types, arithmetic operators & integer division, variables & memory, sizeof & the address operator &.",
  subtitleZh: "标识符与保留字、main() 结构与代码风格、printf() 与转义字符、基本数据类型与格式控制符、算术运算与整除截断、变量声明与内存三要素、sizeof 与取地址运算符 &。",
  examWeight: "核心必考（标识符规则、整除与取模、格式化输出、内存字节数与地址，约 10–15 分）",
  keyTakeaways: [
    {
      en: "Identifiers in C fall into 3 categories: Reserved words (keywords like `int`, `for`), Standard identifiers (`printf`, `scanf`), and Programmer-created identifiers (must start with a letter or `_`, followed only by letters, digits, or `_`; case-sensitive; no spaces).",
      zh: "C 语言标识符分为三类：保留字/关键字（如 `int`、`for`）、标准标识符（如 `printf`、`scanf`）与程序员自定义标识符（必须以字母或下划线 `_` 开头，后接字母、数字或 `_`，严格区分大小写，不允许空格）。"
    },
    {
      en: "Comments `/* ... */` can appear anywhere white space is allowed, but comments MUST NEVER be nested (`/* outer /* inner */ */` is a syntax error). Preprocessor commands (`#include &lt;stdio.h&gt;`) do NOT end with a semicolon.",
      zh: "块注释 `/* ... */` 绝不允许嵌套（`/* 外层 /* 内层 */ */` 会导致语法错误）！以 `#` 开头的预处理命令（如 `#include &lt;stdio.h&gt;`）末尾不加分号，而函数内的可执行语句必须以分号 `;` 结尾。"
    },
    {
      en: "Integer division truncates the fractional part toward zero (`15 / 2 == 7`, `5 / 9 == 0`)! The modulus operator `%` works ONLY on integers (`17 % 3 == 2`). Precedence: Unary `-` > `*`, `/`, `%` (left-to-right) > `+`, `-` (left-to-right).",
      zh: "整数除法会直接截断小数部分（如 `15 / 2 == 7`，温度转换中 `5 / 9 == 0` 是头号陷阱）！取模运算符 `%` 只能用于整数操作数。算术优先级：单目负号 `-` > `*`、`/`、`%`（左结合）> `+`、`-`（左结合）。"
    },
    {
      en: "Every variable has 3 items associated with it: its value (contents), its memory address (`&var`, printed with `%p`), and its data type (which determines storage size in bytes via the built-in `sizeof` operator).",
      zh: "每个变量都关联三个核心要素：存储的值（内容 Contents）、内存首字节地址（用 `&var` 获取，转为 `void *` 后用 `%p` 按实现定义格式打印）以及数据类型（决定占用的字节数，可用内置运算符 `sizeof` 查询）。"
    }
  ],
  sections: [
    {
      id: "2.1",
      titleEn: "2.1 Identifiers, Reserved Words, Structure of main() & Programming Style",
      titleZh: "2.1 标识符、保留字、main() 函数结构与编程风格规范",
      intuition: {
        en: String.raw`<p>Before you can write sentences in C, you need to know its vocabulary and grammar (syntax). C groups every word in a program into three buckets: <strong>Reserved words</strong> (locked by the language grammar, like <code>int</code>, <code>return</code>, <code>if</code>), <strong>Standard identifiers</strong> (prewritten library function names like <code>printf</code>), and <strong>Programmer-created identifiers</strong> (names you invent for your variables and functions).</p>
        <p>Why can't a variable name start with a digit like <code>4ab7</code>? Because if identifiers could start with digits, the compiler's lexer wouldn't know while scanning <code>4ab7</code> whether it's looking at a malformed number literal (like <code>4.0e7</code> or hex <code>0x4ab7</code>) or a variable name!</p>`,
        zh: String.raw`<p>在 C 语言中，程序里的每一个名字（标识符 Identifier）都属于三大阵营之一：<strong>保留字/关键字（Reserved words）</strong>是语法钦定的“紫禁城”（如 <code>int</code>、<code>for</code>、<code>while</code>，绝不可挪作他用）；<strong>标准标识符（Standard identifiers）</strong>是标准库预先起好的名字（如 <code>printf</code>）；而<strong>程序员自定义标识符</strong>则是你为变量和函数起的名字。</p>
        <p>为什么变量名不能以数字开头（如 <code>4ab7</code> 非法）？因为编译器在扫描源码时，只要看到第一个字符是数字 <code>0–9</code>，就会立刻把它当成数值常量来解析，从而极大地简化了词法分析并避免与科学计数法（如 <code>1e5</code>）或十六进制常量产生歧义。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 2.1 — Three Types of Identifiers & Naming Rules",
          labelZh: "核心概念 2.1 —— 标识符的三大分类与合法命名铁律",
          contentEn: String.raw`<p>Identifiers in C consist of three types:</p>
          <ol>
            <li><strong>Reserved words (Keywords):</strong> Predefined by C for a special purpose (~32 keywords in ANSI C, e.g., <code>int</code>, <code>float</code>, <code>double</code>, <code>char</code>, <code>return</code>, <code>if</code>, <code>else</code>, <code>for</code>, <code>while</code>, <code>switch</code>, <code>sizeof</code>). They can only be used in a specified manner for their intended purpose.</li>
            <li><strong>Standard identifiers:</strong> Words predefined in C, most of which are the names of functions provided in the C standard library (which consists of 15 header files in ANSI C), such as <code>printf</code>, <code>scanf</code>, <code>sqrt</code>.</li>
            <li><strong>Programmer-created identifiers (Programmer-created names):</strong> Selected by the programmer to name variables and functions. They <strong>must obey four strict rules</strong>:
              <ul>
                <li><strong>First character</strong> must be a letter (<code>a–z</code>, <code>A–Z</code>) or an underscore (<code>_</code>).</li>
                <li>Only <strong>letters, digits (<code>0–9</code>), or underscores (<code>_</code>)</strong> may follow the initial character.</li>
                <li><strong>Blank spaces</strong> and special symbols (<code>$</code>, <code>#</code>, <code>-</code>, <code>.</code>) are <strong>NOT allowed</strong>.</li>
                <li>Cannot be a <strong>reserved word</strong>.</li>
              </ul>
            </li>
          </ol>
          <p><strong>Case Sensitivity &amp; Naming Style:</strong> C is strictly <strong>case-sensitive</strong> (<code>TOTAL</code>, <code>Total</code>, and <code>total</code> are three different identifiers). Conventionally, all-uppercase names (<code>PI</code>, <code>SALESTAX</code>) indicate constants, while descriptive camelCase names (<code>degToRadians()</code>, <code>totalAverage</code>) are used for functions and variables.</p>
          <pre class="code-snippet">/* Demonstrates VALID and INVALID programmer-created identifiers */
#include &lt;stdio.h&gt;

int main(void)
{
    /* ---- Valid identifiers ---- */
    int count = 10;
    float totalAverage = 88.5f;
    char _ch = 'A';

#if 0
    /* ---- INVALID identifiers (would cause compiler errors) ---- */
    int 1stPlace;        /* ERROR: starts with a digit */
    int 4ab7;            /* ERROR: starts with a digit */
    int calculate total; /* ERROR: contains a blank space */
    int total$;          /* ERROR: '$' symbol is not allowed */
    int while;           /* ERROR: 'while' is a reserved word */
    int for;             /* ERROR: 'for' is a reserved word */
#endif

    printf("count = %d, totalAverage = %f, _ch = %c\n", count, totalAverage, _ch);
    return 0;
}</pre>`,
          contentZh: String.raw`<p>C 语言中的标识符（Identifiers）分为以下三类：</p>
          <ol>
            <li><strong>保留字 / 关键字（Reserved words / Keywords）：</strong>由 C 语言预定义、具有特殊语法用途的单词（如 <code>int</code>、<code>float</code>、<code>double</code>、<code>char</code>、<code>if</code>、<code>for</code>、<code>while</code>、<code>return</code> 等），只能按规定语法使用。</li>
            <li><strong>标准标识符（Standard identifiers）：</strong>C 语言标准库（ANSI C 标准库包含 15 个头文件）中预定义的函数名，如 <code>printf</code>、<code>scanf</code>。</li>
            <li><strong>程序员自定义标识符（Programmer-created identifiers）：</strong>由程序员为变量和函数起的名字，必须遵守<strong>四条铁律</strong>：
              <ul>
                <li><strong>首字符</strong>必须是<strong>字母（<code>a–z</code>, <code>A–Z</code>）或下划线（<code>_</code>）</strong>（绝不能是数字！）。</li>
                <li>后续字符只能是<strong>字母、数字（<code>0–9</code>）或下划线（<code>_</code>）</strong>。</li>
                <li><strong>绝不允许包含空格</strong>或特殊字符（如 <code>$</code>、<code>-</code>、<code>@</code>、<code>.</code>）。</li>
                <li><strong>不能与保留字重名</strong>。</li>
              </ul>
            </li>
          </ol>
          <p><strong>大小写敏感与命名规范：</strong>C 语言是<strong>大小写敏感（Case-sensitive）</strong>语言，<code>TOTAL</code>、<code>Total</code> 和 <code>total</code> 代表三个完全不同的标识符。工程规范上：全大写字母表示常量，调用函数时，函数名后使用圆括号 <code>()</code>（如 <code>degToRadians()</code>），避免使用无意义的名字（如 <code>easy</code>、<code>duh</code>、<code>justDoIt</code>）。</p>
          <pre class="code-snippet">/* 演示合法与非法的自定义标识符 */
#include &lt;stdio.h&gt;

int main(void)
{
    /* ---- 合法标识符 (Valid) ---- */
    int count = 10;
    float totalAverage = 88.5f;
    char _ch = 'A';

#if 0
    /* ---- 非法标识符 (Invalid，若取消屏蔽将导致编译报错) ---- */
    int 1stPlace;        /* 错误：以数字开头 */
    int 4ab7;            /* 错误：以数字开头（PPT 经典反例） */
    int calculate total; /* 错误：包含空格（PPT 经典反例） */
    int total$;          /* 错误：包含非法符号 $ */
    int while;           /* 错误：while 是保留字（PPT 经典反例） */
    int for;             /* 错误：for 是保留字 */
#endif

    printf("count = %d, totalAverage = %f, _ch = %c\n", count, totalAverage, _ch);
    return 0;
}</pre>`,
          noteEn: String.raw`Memorize the three invalid examples from PPT Slide 138–140: <code>4ab7</code> (starts with digit), <code>calculate total</code> (contains space), and <code>while</code> (reserved word).`,
          noteZh: String.raw`牢记 PPT 第 138–140 行给出的三个经典非法标识符反例：<code>4ab7</code>（数字开头）、<code>calculate total</code>（含空格）、<code>while</code>（保留字）。`
        },
        {
          type: "definition",
          labelEn: "Concept 2.2 — Structure of main(), Preprocessor #include, Indentation & Comments",
          labelZh: "核心概念 2.2 —— main() 驱动函数、#include 预处理、缩进风格与注释禁嵌规则",
          contentEn: String.raw`<ul>
            <li><strong>The <code>main()</code> Function:</strong> Sometimes referred to as a <strong>driver function</strong> because it drives the execution of the program. Every C program must have one <code>main()</code> function. It consists of a <em>function header line</em> (<code>int main()</code> or <code>int main(void)</code>) and a body enclosed in braces <code>{ ... }</code> containing declaration and executable statements ending with semicolons <code>;</code>.</li>
            <li><strong>Preprocessor Command (<code>#include &lt;stdio.h&gt;</code>):</strong> Begins with a pound sign <code>#</code> and performs an action <em>before</em> the compiler translates the source program into machine code. Specifically, <code>#include &lt;stdio.h&gt;</code> inserts the contents of the header file <code>stdio.h</code> at the top ("head") of the program. Preprocessor commands <strong>do NOT end with a semicolon</strong>.</li>
            <li><strong>White Space &amp; Indentation Style:</strong> Except inside strings, function names, and reserved words, whitespace separates tokens and matters in preprocessing directives; changing layout without changing tokens is generally harmless. In standard form:
              <ul>
                <li>The function name with parentheses is placed on a line by itself at the left margin.</li>
                <li>The opening brace <code>{</code> is placed on the next line under the first letter of the function name; the closing brace <code>}</code> is placed by itself at the start of the last line.</li>
                <li>Statements inside the function body are indented (e.g., 2 or 4 spaces).</li>
              </ul>
            </li>
            <li><strong>Comments (<code>/* ... */</code>):</strong> Begin with <code>/*</code> (no white space between <code>/</code> and <code>*</code>) and end with <code>*/</code>. They have no effect on program execution. <strong>Crucial Rule: Under NO circumstances may comments be nested!</strong> Writing <code>/* this comment is /* always */ invalid */</code> causes a syntax error because the first <code>*/</code> closes the comment prematurely, leaving <code>invalid */</code> as illegal C code.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong><code>main()</code> 主函数（驱动函数 Driver function）：</strong>每个简单的 C 程序都由名为 <code>main()</code> 的函数主导执行。它包含函数首部行（<code>int main()</code>）和一对花括号 <code>{ ... }</code> 括起的函数体，函数体内的每条语句均以分号 <code>;</code> 结尾。</li>
            <li><strong>预处理命令 <code>#include &lt;stdio.h&gt;</code>：</strong>以井号 <code>#</code> 开头，在编译器将源程序翻译为机器码<strong>之前</strong>由预处理器执行。<code>stdio.h</code> 被称为<strong>头文件（Header file）</strong>，提供 <code>printf()</code> 等函数的正确接口声明。<strong>注意：预处理命令末尾不加分号！</strong></li>
            <li><strong>空白符（White space）与标准缩进风格：</strong>除字符串内部、标识符和保留字本身外，空白符用于分隔记号，预处理指令的换行也有意义；保持记号不变时，通常可以自由调整排版。标准排版规范要求：函数首部独占一行顶格写，左花括号 <code>{</code> 在下一行对齐首字母，函数内语句统一缩进（如 2 或 4 个空格），右花括号 <code>}</code> 独占最后一行。切勿把整个程序挤成一行！</li>
            <li><strong>注释（Comments <code>/* ... */</code>）与禁止嵌套铁律：</strong>以 <code>/*</code>（中间不能有空格）开始，以 <code>*/</code> 结束。<strong>核心铁律：在任何情况下，C 语言块注释都绝不允许嵌套（Under no circumstances may comments be nested）！</strong>例如 <code>/* this comment is /* always */ invalid */</code> 遇到第一个 <code>*/</code> 就会提前结束注释，导致后面的 <code>invalid */</code> 触发编译错误！</li>
          </ul>`
        }
      ]
    },
    {
      id: "2.2",
      titleEn: "2.2 The printf() Function & 2.3 Escape Sequences",
      titleZh: "2.2 printf() 输出函数、字符串与 2.3 转义序列",
      intuition: {
        en: String.raw`<p>When you write <code>printf("Hello there world!");</code>, you are <strong>invoking (calling)</strong> a prewritten function and <strong>passing</strong> one argument to it—a <strong>string</strong> enclosed in double quotes <code>"..."</code>. Notice that <code>printf()</code> does <em>not</em> automatically move to a new line after printing! To start a new line, you must embed the <strong>newline escape sequence</strong> <code>\n</code> inside the string.</p>`,
        zh: String.raw`<p>调用 <code>printf("Hello there world!");</code> 时，向函数传入的数据或消息称为<strong>传递参数（Passing arguments）</strong>，双引号括起的一串字符称为<strong>字符串（String）</strong>。要特别注意：C 语言的 <code>printf()</code> <strong>不会像 Python 的 <code>print()</code> 那样自动换行</strong>！若想换行，必须在字符串中显式写入换行转义序列 <code>\n</code>。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 2.3 — printf(), Strings, Syntax & Escape Sequences (Programs 2.1–2.3)",
          labelZh: "核心概念 2.3 —— printf() 函数、字符串、语法与常用转义字符（Program 2.1–2.3）",
          contentEn: String.raw`<ul>
            <li><strong><code>printf()</code> Function:</strong> Formats data and sends it to the standard system display device (the monitor).</li>
            <li><strong>Passing Arguments &amp; Strings:</strong> Inputting data or messages to a function is called <em>passing data (arguments)</em> to the function. Messages surrounded by double quotes <code>"..."</code> are called <strong>strings</strong>.</li>
            <li><strong>Syntax:</strong> The set of rules for formulating statements that are "grammatically correct" for the programming language.</li>
            <li><strong>Escape Sequences:</strong> The backslash character <code>\</code> provides an "escape" from the normal interpretation of the character following it, combining both into a single control character:
              <ul>
                <li><code>\n</code> — Newline (moves cursor to the start of the next line)</li>
                <li><code>\t</code> — Horizontal tab (advances to the next tab stop)</li>
                <li><code>\\</code> — Prints a single literal backslash character <code>\</code></li>
                <li><code>\"</code> — Prints a literal double quote mark <code>"</code> inside a string</li>
                <li><code>\a</code> — Alert (bell/beep), <code>\b</code> — Backspace, <code>\r</code> — Carriage return</li>
              </ul>
            </li>
          </ul>
          <pre class="code-snippet">/* Program 2.3: Demonstrating printf() and \n escape sequences */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("Computers, computers everywhere");
    printf("\nas far as I can C\n");

    /* Printing tabs, file paths, and quotes: */
    printf("Name:\tAlice\n");
    printf("Path:\tC:\\Users\\Alice\\data.txt\n");
    printf("Quote:\t\"Hello, C!\"\n");
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong><code>printf()</code> 函数：</strong>将数据格式化并发送到标准系统显示设备（显示器）。</li>
            <li><strong>参数传递与字符串（Strings）：</strong>向函数输入数据或消息称为向函数传递参数（Passing data/arguments）。用双引号 <code>"..."</code> 括起来的一串字符称为<strong>字符串（String）</strong>（注意单字符用单引号 <code>'a'</code>，字符串用双引号 <code>"a"</code>）。</li>
            <li><strong>语法（Syntax）：</strong>编写符合该语言“语法规则”的正确语句所需遵守的规则集合。</li>
            <li><strong>转义序列（Escape Sequences）：</strong>反斜杠 <code>\</code> 改变了紧随其后的字符的原本含义，两者合起来代表一个特殊控制字符：
              <ul>
                <li><code>\n</code> —— 换行符（Newline，若把 <code>\n</code> 漏写反斜杠写成 <code>n</code>，则会原样打印字母 <code>n</code>！）</li>
                <li><code>\t</code> —— 水平制表符（Tab，跳到下一个制表位对齐）</li>
                <li><code>\\</code> —— 输出一个反斜杠字符 <code>\</code>（打印 Windows 路径如 <code>"C:\\Users\\Alice"</code> 必用）</li>
                <li><code>\"</code> —— 在双引号字符串内部输出一个双引号字符 <code>"</code></li>
                <li><code>\a</code> —— 响铃警报（Alert），<code>\b</code> —— 退格（Backspace），<code>\r</code> —— 回车到行首（Carriage return）</li>
              </ul>
            </li>
          </ul>
          <pre class="code-snippet">/* Program 2.3 与常用转义序列演示 */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("Computers, computers everywhere");
    printf("\nas far as I can C\n");

    /* 演示 \t, \\ 与 \" 的输出效果 */
    printf("Name:\tAlice\n");
    printf("Path:\tC:\\Users\\Alice\\data.txt\n");
    printf("Quote:\t\"Hello, C!\"\n");
    return 0;
}</pre>`
        }
      ]
    },
    {
      id: "2.4",
      titleEn: "2.4 Data Types, Conversion Specifiers & Arithmetic Operations",
      titleZh: "2.4 基本数据类型、格式转换控制符与算术运算优先级",
      intuition: {
        en: String.raw`<p>Why does C distinguish between <code>15 / 2</code> and <code>15.0 / 2.0</code>? Because a <strong>Data Type</strong> defines both a <em>set of values</em> and the <em>set of operations</em> allowed on them! When both operands of <code>/</code> are integers, C performs <strong>Integer Division</strong> and ruthlessly chops off (truncates) the decimal part: <code>15 / 2</code> evaluates to <code>7</code>, and <code>5 / 9</code> evaluates to <code>0</code>! Only when at least one operand is a floating-point number (a <em>mixed-mode</em> or <em>floating-point expression</em>) does C preserve the decimal fraction (<code>15.0 / 2 == 7.5</code>).</p>`,
        zh: String.raw`<p><strong>数据类型（Data Type）</strong>不仅规定了数据的取值范围和内存字节数，还决定了作用在它上面的运算规则！在 C 语言中，如果除号 <code>/</code> 左右两边都是整数，C 语言执行的是<strong>整数除法（Integer Division）</strong>，会直接砍掉小数部分（截断向零取整，绝不四舍五入！）：因此 <code>15 / 2</code> 等于 <code>7</code>，而温度转换公式里的 <code>5 / 9</code> 直接变成 <code>0</code>！只有当至少一个操作数是浮点数（如 <code>5.0 / 9.0</code>）时，才会执行浮点除法得到 <code>0.555556</code>。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 2.4 — Primitive Data Types, Literals & Conversion Specifiers (Programs 2.4–2.6)",
          labelZh: "核心概念 2.4 —— 基本数据类型、字面常量后缀与转换控制序列（Program 2.4–2.6）",
          contentEn: String.raw`<p>A <strong>data type</strong> is a set of values and a set of operations that can be applied to these values. C provides built-in (primitive) data types:</p>
          <ul>
            <li><strong>Integer Types (<code>int</code>, <code>short</code>, <code>long</code>, <code>unsigned</code>):</strong> Whole numbers without a decimal point (e.g., <code>0</code>, <code>-10</code>, <code>+25</code>, <code>253</code>). Commas (like <code>26,351</code>) are <strong>never allowed</strong> in numeric literals!</li>
            <li><strong>Character Type (<code>char</code>):</strong> Stores individual characters enclosed in <strong>single quotes</strong> (e.g., <code>'A'</code>, <code>'$'</code>, <code>'b'</code>, <code>'!'</code>) using integer ASCII character codes (1 byte):
              <ul>
                <li><code>'A'</code> to <code>'Z'</code>: ASCII $65$ to $90$</li>
                <li><code>'a'</code> to <code>'z'</code>: ASCII $97$ to $122$ (note that <code>'a' - 'A' == 32</code>!)</li>
                <li><code>'0'</code> to <code>'9'</code>: ASCII $48$ to $57$</li>
              </ul>
            </li>
            <li><strong>Floating-Point Types (<code>float</code>, <code>double</code>, <code>long double</code>):</strong> Real numbers containing a decimal point (e.g., <code>+10.625</code>, <code>5.</code>, <code>-6.2</code>) or written in exponential/scientific notation (e.g., <code>1.625e3</code> for $1.625 \times 10^3$).
              <ul>
                <li>By default, a floating-point literal like <code>9.234</code> is a <strong><code>double</code></strong> (double-precision, typically 8 bytes).</li>
                <li>Appending <code>f</code> or <code>F</code> (<code>9.234f</code>) makes it a <strong><code>float</code></strong> literal (single-precision, typically 4 bytes).</li>
                <li>Appending <code>l</code> or <code>L</code> (<code>9.234L</code>) makes it a <strong><code>long double</code></strong> literal.</li>
              </ul>
            </li>
          </ul>
          <p><strong>Conversion Control Sequences (Conversion Specifiers) in <code>printf()</code>:</strong> The first argument to <code>printf()</code> is a <strong>control string</strong> containing placeholders starting with <code>%</code>:</p>
          <ul>
            <li><code>%d</code>: Signed decimal integer (<code>int</code>)</li>
            <li><code>%f</code>: Floating-point number in decimal notation (defaults to 6 decimal places in <code>printf</code>, e.g., <code>12.200000</code>)</li>
            <li><code>%lf</code>: Double-precision floating-point (required for <code>double</code> in <code>scanf</code>; works in <code>printf</code> too)</li>
            <li><code>%e</code>: Floating-point in exponential (scientific) notation</li>
            <li><code>%c</code>: Single character (<code>char</code>)</li>
            <li><code>%o</code> / <code>%x</code>: Unsigned octal (base 8) / hexadecimal (base 16) integer</li>
          </ul>
          <pre class="code-snippet">/* Program 2.6: Printing character 'a' in character, decimal, octal, and hex */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("The decimal value of the letter %c is %d.\n", 'a', 'a');
    printf("The octal value of the letter %c is %o.\n", 'a', 'a');
    printf("The hex value of the letter %c is %x.\n", 'a', 'a');
    return 0;
}
/* Output:
 * The decimal value of the letter a is 97.
 * The octal value of the letter a is 141.
 * The hex value of the letter a is 61.
 */</pre>`,
          contentZh: String.raw`<p><strong>数据类型（Data type）</strong>是一组值的集合以及可作用于这些值的一组运算。C 语言内置的基本数据类型（Built-in / Primitive types）包括：</p>
          <ul>
            <li><strong>整型（<code>int</code>、<code>short</code>、<code>long</code>、<code>unsigned</code>）：</strong>不含小数点的整数（如 <code>0</code>、<code>-10</code>、<code>+25</code>）。<strong>注意：C 语言数字常量中绝不允许出现千分位逗号（如 <code>26,351</code> 非法）！</strong></li>
            <li><strong>字符型（<code>char</code>）：</strong>占 1 个字节，用<strong>单引号</strong>括起的单个字符（如 <code>'A'</code>、<code>'$'</code>、<code>'b'</code>），底层以整数 ASCII 码形式存储：
              <ul>
                <li>大写字母 <code>'A'</code>–<code>'Z'</code>：十进制 ASCII 码为 $65\text{–}90$</li>
                <li>小写字母 <code>'a'</code>–<code>'z'</code>：十进制 ASCII 码为 $97\text{–}122$（牢记同字母大小写相差 $32$，即 <code>'a' - 'A' == 32</code>！）</li>
                <li>数字字符 <code>'0'</code>–<code>'9'</code>：十进制 ASCII 码为 $48\text{–}57$</li>
              </ul>
            </li>
            <li><strong>浮点型（实数型 <code>float</code>、<code>double</code>、<code>long double</code>）：</strong>带小数点的实数（如 <code>+10.625</code>、<code>5.</code>、<code>-6.2</code>）或科学计数法/指数形式（如 <code>1.625e3</code> 表示 $1.625 \times 10^3$）。
              <ul>
                <li><strong>常量的默认类型考点（PPT 第 438–440 行）：</strong>不加后缀的浮点字面量 <code>9.234</code> 默认是<strong>双精度 <code>double</code></strong>；末尾加 <code>f</code> 或 <code>F</code>（如 <code>9.234f</code>）表示单精度 <strong><code>float</code></strong>；末尾加 <code>l</code> 或 <code>L</code>（如 <code>9.234L</code>）表示 <strong><code>long double</code></strong>。</li>
              </ul>
            </li>
          </ul>
          <p><strong>转换控制序列（Conversion Control Sequences / Specifiers）：</strong>传给 <code>printf()</code> 的第一个参数称为<strong>控制字符串（Control string）</strong>，其中的 <code>%</code> 占位符指明后续参数的打印格式：</p>
          <ul>
            <li><code>%d</code>：十进制有符号整数（<code>int</code>）</li>
            <li><code>%f</code>：十进制浮点数（<code>printf</code> 默认输出小数点后 6 位，如 <code>12.2</code> 打印为 <code>12.200000</code>）</li>
            <li><code>%lf</code>：双精度浮点数（在 <code>scanf</code> 读取 <code>double</code> 时<strong>必须</strong>用 <code>%lf</code>！）</li>
            <li><code>%e</code>：指数（科学计数法）形式输出浮点数</li>
            <li><code>%c</code>：单个字符（<code>char</code>）</li>
            <li><code>%o</code> / <code>%x</code>：八进制（Octal，以 8 为基）与十六进制（Hexadecimal，以 16 为基）整数</li>
          </ul>
          <pre class="code-snippet">/* Program 2.6: 将字符 'a' 分别以字符(%c)、十进制(%d)、八进制(%o)与十六进制(%x)输出 */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("The decimal value of the letter %c is %d.\n", 'a', 'a');
    printf("The octal value of the letter %c is %o.\n", 'a', 'a');
    printf("The hex value of the letter %c is %x.\n", 'a', 'a');
    return 0;
}
/* 运行输出:
 * The decimal value of the letter a is 97.
 * The octal value of the letter a is 141.  (8^2*1 + 8^1*4 + 1 = 97)
 * The hex value of the letter a is 61.     (16*6 + 1 = 97)
 */</pre>`
        },
        {
          type: "theorem",
          labelEn: "Concept 2.5 — Arithmetic Operators, Mixed-Mode Rules, Integer Division & Precedence",
          labelZh: "核心概念 2.5 —— 算术运算符、混合模式规则、整除与取模、优先级与结合性",
          contentEn: String.raw`<p><strong>Five Binary Arithmetic Operators &amp; One Unary Operator:</strong></p>
          <ul>
            <li>Binary operators (require two operands): Addition <code>+</code>, Subtraction <code>-</code>, Multiplication <code>*</code>, Division <code>/</code>, and Modulus (Remainder) Division <code>%</code>.</li>
            <li>Unary operator (operates on a single operand): Negation <code>-</code> (reverses the sign of a single number, e.g., <code>-x</code>).</li>
          </ul>
          <p><strong>Expression Types &amp; Mixed-Mode Arithmetic Rules:</strong></p>
          <ol>
            <li><strong>Integer expression:</strong> Contains only integer operands $\implies$ result is an <strong>integer</strong>.</li>
            <li><strong>Floating-point expression:</strong> Uses the usual arithmetic conversions: <code>float + float</code> has type <code>float</code>, while <code>double</code> and <code>long double</code> operands can produce those respective types.</li>
            <li><strong>Mixed-mode expression:</strong> Contains both integer and floating-point operands. Each individual operation is evaluated by two rules:
              <ul>
                <li>If <em>both</em> operands of an operator are integers, the result of that operation is an <strong>integer</strong>.</li>
                <li>If <em>at least one</em> operand is real (floating-point), the usual arithmetic conversions choose the common floating type (<code>float</code>, <code>double</code>, or <code>long double</code>), and the integer operand is converted to it.</li>
              </ul>
            </li>
          </ol>
          <p><strong>Integer Division &amp; Modulus (<code>%</code>):</strong></p>
          <ul>
            <li>Dividing two integers <strong>truncates</strong> (drops) the fractional remainder: <code>15 / 2 == 7</code>, <code>9 / 4 == 2</code>, <code>5 / 9 == 0</code>.</li>
            <li>The modulus operator <code>%</code> returns the integer remainder: <code>9 % 4 == 1</code>, <code>17 % 3 == 2</code>, <code>14 % 2 == 0</code>. (<strong>Note:</strong> <code>%</code> cannot be used with floating-point operands!)</li>
          </ul>
          <p><strong>Operator Precedence &amp; Associativity (Three Levels):</strong></p>
          <ol>
            <li><strong>Parentheses <code>( )</code>:</strong> Evaluated first (innermost parentheses first). Both <code>a * (-b)</code> and <code>a * -b</code> are valid: the minus is unary. Parentheses never mean multiplication.</li>
            <li><strong>Level 1 (Highest):</strong> All unary negations (<code>-</code>) are done first (right-to-left).</li>
            <li><strong>Level 2 (Middle):</strong> Multiplication <code>*</code>, Division <code>/</code>, and Modulus <code>%</code> — group from <strong>left to right</strong>; operand evaluation order is a separate issue.</li>
            <li><strong>Level 3 (Lowest):</strong> Addition <code>+</code> and Subtraction <code>-</code> — group from <strong>left to right</strong>; operand evaluation order is a separate issue.</li>
          </ol>
          <pre class="code-snippet">/* PPT Slide 621 Step-by-step Precedence Example: */
/* Evaluate:  8 + 5 * 7 % 2 * 4
 * Step 1:    8 + 35 % 2 * 4     (5 * 7 = 35, leftmost * first)
 * Step 2:    8 + 1 * 4          (35 % 2 = 1, next % left-to-right)
 * Step 3:    8 + 4              (1 * 4 = 4, next * left-to-right)
 * Step 4:    12                 (8 + 4 = 12, addition last)
 */</pre>`,
          contentZh: String.raw`<p><strong>五个双目算术运算符与一个单目运算符：</strong></p>
          <ul>
            <li>双目运算符（需要两个操作数）：加法 <code>+</code>、减法 <code>-</code>、乘法 <code>*</code>、除法 <code>/</code>、求模/取余（Modulus）<code>%</code>。</li>
            <li>单目运算符（只需一个操作数）：取负（Negation）<code>-</code>（反转单个数值的符号）。</li>
          </ul>
          <p><strong>表达式类型与混合运算（Mixed-Mode）提升规则：</strong></p>
          <ol>
            <li><strong>整型表达式：</strong>仅含整型操作数，结果必为<strong>整型</strong>。</li>
            <li><strong>浮点型表达式：</strong>按通常算术转换确定类型：<code>float + float</code> 的类型为 <code>float</code>；含 <code>double</code> 或 <code>long double</code> 时，结果可相应为这些类型。</li>
            <li><strong>混合模式表达式（Mixed-mode expression）：</strong>同时包含整型与浮点型时，按<strong>单步运算</strong>独立判断：
              <ul>
                <li>若某一步运算符的两个操作数都是整数，则该步结果仍是<strong>整数</strong>（例如在 <code>5 / 9 * 2.0</code> 中，先算 <code>5 / 9</code> 得整数 <code>0</code>，再算 <code>0 * 2.0</code> 得 <code>0.0</code>！）。</li>
                <li>若某一步运算符的至少一个操作数是实数（浮点数），则按通常算术转换选择共同的浮点类型（<code>float</code>、<code>double</code> 或 <code>long double</code>），并将整数操作数转换为该类型。</li>
              </ul>
            </li>
          </ol>
          <p><strong>整数除法截断与取模（<code>%</code>）铁律：</strong></p>
          <ul>
            <li>两个整数相除会<strong>直接舍弃小数部分（Truncated）</strong>：<code>15 / 2 == 7</code>，<code>9 / 4 == 2</code>。</li>
            <li>取模运算符 <code>%</code> 求整除后的余数：<code>9 % 4 == 1</code>，<code>17 % 3 == 2</code>，<code>14 % 2 == 0</code>。<strong>切记：<code>%</code> 的左右操作数必须都是整数，不能用于浮点数！</strong></li>
          </ul>
          <p><strong>算术运算符的三级优先级与结合性（Precedence &amp; Associativity）：</strong></p>
          <ol>
            <li><strong>括号 <code>( )</code> 最高：</strong>括号内最先计算（嵌套括号从最内层算起）。注意：<code>a * -b</code> 中的减号是单目取负，因此与 <code>a * (-b)</code> 都合法；括号不能代替乘号 <code>*</code>。</li>
            <li><strong>第一级：</strong>所有单目取负运算 <code>-</code> 最先执行。</li>
            <li><strong>第二级：</strong>乘法 <code>*</code>、除法 <code>/</code>、取模 <code>%</code> 处于同一优先级，包含多个时<strong>从左到右（Left to right）</strong>结合；操作数的求值顺序是另一回事。</li>
            <li><strong>第三级：</strong>加法 <code>+</code>、减法 <code>-</code> 处于同一优先级，包含多个时<strong>从左到右（Left to right）</strong>结合；操作数的求值顺序是另一回事。</li>
          </ol>
          <pre class="code-snippet">/* PPT 第 621 行经典分步求值题：计算 8 + 5 * 7 % 2 * 4 */
/* 8 + 5 * 7 % 2 * 4
 * = 8 + 35 % 2 * 4   (从左到右先算 5 * 7 = 35)
 * = 8 + 1 * 4        (再算 35 % 2 = 1)
 * = 8 + 4            (再算 1 * 4 = 4)
 * = 12               (最后算加法 8 + 4 = 12)
 */</pre>`
        }
      ]
    },
    {
      id: "2.5",
      titleEn: "2.5 Variables, Declarations, Initialization & Case Study: Temperature Conversion",
      titleZh: "2.5 变量声明、初始化、内存模型与案例研究：温度转换",
      intuition: {
        en: String.raw`<p>In machine language you had to remember raw numerical memory addresses. In C, a <strong>variable</strong> is a symbolic name given to a memory storage location whose contents can vary over time. Declaring a variable (like <code>float grade1 = 85.5;</code>) tells the compiler two critical things: <em>what name</em> to call the box, and <em>how many bytes</em> of memory to reserve for its data type.</p>`,
        zh: String.raw`<p>在高级语言 C 中，我们不再需要死记硬背枯燥的物理内存编号，而是用符号名称来代表内存存储单元——这就是<strong>变量（Variable）</strong>，之所以叫“变量”，是因为存储在其中的值可以随时改变。声明语句（如 <code>float grade1 = 85.5;</code>）既为内存盒子起了名字，又告诉编译器需要为该数据类型分配多少字节的存储空间（因此同时也是<strong>定义语句 Definition statement</strong>）。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 2.6 — Variable Declarations, Initialization & Programs 2.7–2.8",
          labelZh: "核心概念 2.6 —— 变量声明、分组声明、初始化与 Program 2.7–2.8",
          contentEn: String.raw`<ul>
            <li><strong>Declaration &amp; Definition Statements:</strong> All variables must be declared before they are used. In classic ANSI C (C89/C90), declaration statements within a function appear immediately after the opening brace <code>{</code> of the function. Because a declaration also tells the compiler how much memory to allocate, it is also a <em>definition statement</em>.</li>
            <li><strong>Grouping Declarations:</strong> Variables of the same data type can be grouped into a single declaration statement: <code>float grade1, grade2, total, average;</code></li>
            <li><strong>Initialization:</strong> When a declaration statement provides an initial value (e.g., <code>int numOne = 15;</code>), the variable is said to be <strong>initialized</strong>. Reading an uninitialized variable produces unpredictable <em>garbage values</em>!</li>
            <li><strong>Character Variables (Program 2.8):</strong> Declared with <code>char ch;</code> and assigned single-quoted character literals like <code>ch = 'a';</code>, which can later be overwritten by <code>ch = 'm';</code>.</li>
          </ul>
          <pre class="code-snippet">/* Program 2.7: Calculating the average of two grades */
#include &lt;stdio.h&gt;

int main(void)
{
    float grade1, grade2, total, average;

    grade1 = 85.5;
    grade2 = 97.0;
    total = grade1 + grade2;
    average = total / 2.0;   /* divide by 2.0: 182.5 / 2.0 = 91.250000 */

    printf("The average grade is %f\n", average);
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>声明语句（Declaration Statements）与定义语句（Definition Statements）：</strong>所有变量在使用前必须先声明。在标准 ANSI C（C89）中，函数内的变量声明语句必须紧跟在函数左花括号 <code>{</code> 之后（在任何可执行语句之前）。由于声明同时告诉编译器分配多少内存空间，它也被称为定义语句。</li>
            <li><strong>同类型合并声明：</strong>相同数据类型的变量可以用逗号分隔合并在一条声明语句中：<code>float grade1, grade2, total, average;</code></li>
            <li><strong>初始化（Initialization）：</strong>在声明变量的同时赋予初值（如 <code>int numOne = 15;</code>）称为变量的初始化。未初始化就参与运算的变量装的是内存里残留的随机<strong>垃圾值（Garbage value）</strong>！</li>
            <li><strong>变量命名良好习惯（PPT 第 724–736 行）：</strong>名字应具描述性、长度控制在 20 个字符以内、以字母（而非下划线）开头、多单词采用小驼峰（如 <code>totalAverage</code>），适当添加 <code>Avg</code>、<code>Min</code>、<code>Max</code>、<code>Sum</code> 等后缀，单字母 <code>i, j, k</code> 仅用于循环下标。</li>
          </ul>
          <pre class="code-snippet">/* Program 2.7: 计算两门成绩的平均分 */
#include &lt;stdio.h&gt;

int main(void)
{
    float grade1, grade2, total, average;

    grade1 = 85.5;
    grade2 = 97.0;
    total = grade1 + grade2;
    average = total / 2.0;   /* 除以 2.0 得到 91.250000 */

    printf("The average grade is %f\n", average);
    return 0;
}</pre>`
        },
        {
          type: "example",
          labelEn: "Concept 2.7 — Case Study: Temperature Conversion (Fahrenheit to Celsius)",
          labelZh: "核心概念 2.7 —— 案例研究：华氏温度转摄氏温度与 5/9 整除陷阱",
          contentEn: String.raw`<p><strong>Problem Statement:</strong> Convert a Fahrenheit temperature of $75^\circ\text{F}$ into Celsius using the formula:
          $$\text{Celsius} = \frac{5}{9}(\text{Fahrenheit} - 32)$$</p>
          <p><strong>Crucial Trap:</strong> If you write <code>5 / 9 * (fahrenheit - 32)</code> in C, integer division evaluates <code>5 / 9</code> to <code>0</code>, so the result is <strong>always $0$</strong> regardless of the temperature! You MUST write <code>5.0 / 9.0</code> (or <code>5.0 / 9</code> or multiply <code>5 * (fahrenheit - 32) / 9.0</code>) to force floating-point division.</p>
          <pre class="code-snippet">/* Case Study: Temperature Conversion (75 degrees Fahrenheit to Celsius) */
#include &lt;stdio.h&gt;

int main(void)
{
    float fahrenheit = 75.0f;
    float celsius;

    /* Use 5.0 / 9.0 so integer division does NOT truncate 5/9 to 0! */
    celsius = (5.0f / 9.0f) * (fahrenheit - 32.0f);

    printf("The Celsius equivalent of %5.2f deg F is %5.2f deg C\n",
           fahrenheit, celsius);
    /* Output: The Celsius equivalent of 75.00 deg F is 23.89 deg C */
    return 0;
}</pre>`,
          contentZh: String.raw`<p><strong>问题描述：</strong>利用公式 $\text{Celsius} = \frac{5}{9}(\text{Fahrenheit} - 32)$，编写 C 程序将华氏 $75^\circ\text{F}$ 转换为摄氏温度。</p>
          <p><strong>⚠️ 考场头号陷阱：</strong>如果直接把公式写成 <code>celsius = (5 / 9) * (fahrenheit - 32);</code>，由于 <code>5</code> 和 <code>9</code> 都是整数，<code>5 / 9</code> 会触发<strong>整数除法截断</strong>直接变成 <code>0</code>，导致无论输入多少度，算出来的摄氏温度永远是 <code>0.000000</code>！正确写法必须写成 <code>5.0 / 9.0</code>（或先乘后除）。</p>
          <pre class="code-snippet">/* 案例研究：将 75 华氏度转换为摄氏度 */
#include &lt;stdio.h&gt;

int main(void)
{
    float fahrenheit = 75.0f;
    float celsius;

    /* 必须使用 5.0f / 9.0f 避免 5 / 9 整除变成 0！ */
    celsius = (5.0f / 9.0f) * (fahrenheit - 32.0f);

    printf("The Celsius equivalent of %5.2f deg F is %5.2f deg C\n",
           fahrenheit, celsius);
    /* 运行结果: The Celsius equivalent of 75.00 deg F is 23.89 deg C */
    return 0;
}</pre>`
        }
      ]
    },
    {
      id: "2.6",
      titleEn: "2.6 The sizeof Operator, the Address Operator & and Common Errors",
      titleZh: "2.6 变量内存三要素、sizeof 运算符、取地址符 & 与常见错误",
      intuition: {
        en: String.raw`<p>Every variable in C has <strong>three major items</strong> associated with it:</p>
        <ol>
          <li><strong>Its Value (Contents):</strong> The number or character stored inside the memory cells.</li>
          <li><strong>Its Address:</strong> The memory address of the <em>first byte</em> set aside for the variable, obtained by placing the unary <strong>address operator <code>&amp;</code></strong> directly in front of the variable name (<code>&amp;num</code>) and printed in hexadecimal with <code>%p</code>.</li>
          <li><strong>Its Data Type:</strong> Which determines how many bytes of storage are allocated, queried via the built-in <strong><code>sizeof</code> operator</strong> (<code>sizeof(int)</code> or <code>sizeof(num)</code>).</li>
        </ol>`,
        zh: String.raw`<p>在 C 语言中，每一个变量都同时绑定着<strong>三大核心属性（Three major items）</strong>：</p>
        <ol>
          <li><strong>变量的值（Value / Contents）：</strong>存放在内存单元里的具体数据内容。</li>
          <li><strong>变量的地址（Address）：</strong>分配给该变量的<strong>第一个字节（首字节）</strong>的内存编号，通过紧贴变量名前方的<strong>取地址运算符 <code>&amp;</code></strong>（如 <code>&amp;num</code>）获取，并用转换控制符 <code>%p</code> 以十六进制格式打印。</li>
          <li><strong>变量的数据类型（Data Type）：</strong>决定该变量占用连续几个字节，可通过 C 语言内置的 <strong><code>sizeof</code> 运算符</strong>（如 <code>sizeof(int)</code> 或 <code>sizeof(num)</code>）查询。</li>
        </ol>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 2.8 — The sizeof Operator & the Address Operator & (Programs 2.12–2.13)",
          labelZh: "核心概念 2.8 —— sizeof 字节长度运算符与 & 取地址运算符（Program 2.12–2.13）",
          contentEn: String.raw`<ul>
            <li><strong>The <code>sizeof</code> Operator:</strong> Returns the number of bytes of storage reserved by the compiler for a variable or data type (e.g., <code>sizeof(num1)</code>, <code>sizeof(int)</code>, <code>sizeof(char)</code>). Unlike <code>printf()</code>, <code>sizeof</code> is <strong>not a function</strong>—it is a built-in operator that is an integral part of the C language itself! (Typical examples on common systems (only <code>sizeof(char)==1</code> is guaranteed): <code>sizeof(char) == 1</code>, <code>sizeof(short) == 2</code>, <code>sizeof(int) == 4</code>, <code>sizeof(float) == 4</code>, <code>sizeof(double) == 8</code>; on legacy 16-bit DOS compilers shown in older textbook slides, <code>sizeof(int)</code> was <code>2</code>.)</li>
            <li><strong>The Address Operator <code>&amp;</code>:</strong> Placed directly in front of a variable name (whitespace is allowed between <code>&amp;</code> and the variable, e.g., <code>&amp;num</code>, <code>&amp;total</code>, <code>&amp;price</code>), it yields the address of the <em>first byte</em> of memory used to store that variable.</li>
            <li><strong>Printing Addresses with <code>%p</code>:</strong> The <code>%p</code> conversion specifier displays a memory address in <strong>hexadecimal notation</strong>.</li>
          </ul>
          <pre class="code-snippet">/* Program 2.12 &amp; 2.13: Displaying value, sizeof, and memory address */
#include &lt;stdio.h&gt;

int main(void)
{
    int num = 22;

    printf("The value stored in num is %d.\n", num);
    printf("Bytes used to store an int: %d\n", (int)sizeof(int));
    printf("num = %d  The address of num is %p.\n", num, (void*)&amp;num);
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong><code>sizeof</code> 运算符：</strong>返回编译器为某个变量或数据类型分配的存储字节数（如 <code>sizeof(ch)</code>、<code>sizeof(int)</code>）。<strong>高频判断题考点：<code>sizeof()</code> 不是库函数，而是 C 语言本身内置的运算符（integral part of the C language itself）！</strong>（常见系统的典型值如下（标准只保证 <code>sizeof(char)==1</code>）：<code>char</code> 为 1 字节，<code>short</code> 为 2 字节，<code>int</code> 为 4 字节，<code>float</code> 为 4 字节，<code>double</code> 为 8 字节；注：教材早期 16 位机器截图曾显示 <code>int</code> 为 2 字节）。</li>
            <li><strong>取地址运算符 <code>&amp;</code>（The Address Operator）：</strong>放在变量名前面（中间允许空白）（如 <code>&amp;num</code>、<code>&amp;total</code>、<code>&amp;price</code>），表示“取该变量的内存首字节地址”。</li>
            <li><strong><code>%p</code> 指针地址格式符：</strong>在 <code>printf()</code> 中使用 <code>%p</code> 接收 <code>void *</code> 参数并以实现定义的格式显示地址（常见为十六进制）。</li>
          </ul>
          <pre class="code-snippet">/* Program 2.12 与 2.13 合集：输出变量的值、占用字节数与内存地址 */
#include &lt;stdio.h&gt;

int main(void)
{
    int num = 22;

    printf("The value stored in num is %d.\n", num);
    printf("Bytes used to store an int: %d\n", (int)sizeof(int));
    printf("num = %d  The address of num is %p.\n", num, (void*)&amp;num);
    return 0;
}</pre>`
        },
        {
          type: "warning",
          labelEn: "Concept 2.9 — Chapter 2 Common Programming & Compiler Errors",
          labelZh: "核心概念 2.9 —— 第二章常见编程与编译错误汇总（PPT Slides 803–830）",
          contentEn: String.raw`<ol>
            <li>Omitting the parentheses <code>()</code> after <code>main</code>, or omitting/mistyping the opening brace <code>{</code> or closing brace <code>}</code> of a function body.</li>
            <li>Misspelling the name of a standard function, e.g., typing <code>print()</code> instead of <code>printf()</code>.</li>
            <li>Forgetting to close a string passed to <code>printf()</code> with a double quote <code>"</code>, or forgetting commas separating arguments passed to <code>printf()</code>.</li>
            <li>Omitting the semicolon <code>;</code> at the end of each executable statement, or forgetting <code>\n</code> to start a new line.</li>
            <li>Forgetting to declare all variables used in a program, or using a variable in an expression before assigning a value to it (uninitialized variable).</li>
            <li>Dividing integer values incorrectly (e.g., <code>5 / 9</code> truncating to <code>0</code>) or mixing data types without understanding promotion rules.</li>
            <li>Passing the wrong conversion specifier in <code>printf()</code> (e.g., using <code>%d</code> to print a <code>float</code> or <code>double</code>).</li>
          </ol>`,
          contentZh: String.raw`<ol>
            <li>遗漏 <code>main</code> 后的圆括号 <code>()</code>，或遗漏/敲错标志函数体开始与结束的花括号 <code>{ }</code>。</li>
            <li>拼错标准库函数名（例如把 <code>printf()</code> 误写为 <code>print()</code>）。</li>
            <li>忘记用双引号 <code>"</code> 闭合传给 <code>printf()</code> 的字符串，或忘记在控制字符串与后续参数之间加逗号 <code>,</code>。</li>
            <li>在可执行语句末尾漏写分号 <code>;</code>，或忘记包含换行符 <code>\n</code>。</li>
            <li>忘记声明变量就直接使用，或在给变量赋值前就在表达式中使用它（未初始化读取垃圾值）。</li>
            <li>错误地对整数进行除法运算（如 <code>5 / 9</code> 得 <code>0</code>），或在不清楚混合类型转换规则的情况下混用数据类型。</li>
            <li>在 <code>printf()</code> 中使用了与参数数据类型不匹配的转换控制符（如用 <code>%d</code> 打印浮点数，或用 <code>%f</code> 打印整数，会导致输出乱码或 <code>0.000000</code>）。</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "c-ch2-ex1",
      sourceEn: "Lab Sheet 02 — Task 1: Multiplying 7 and 3.58 & Printing ASCII Values of 'A' and 'a'",
      sourceZh: "实验单 02（Lab Sheet 02）任务 1：混合类型相乘（7 与 3.58）及打印 'A' 与 'a' 的 ASCII 码",
      questionEn: String.raw`<p>(a) Write a C program that declares an integer variable initialized to <code>7</code> and a floating-point variable initialized to <code>3.58</code>, multiplies them together, and displays the product.</p>
      <p>(b) In the same program, display the characters <code>'A'</code> and <code>'a'</code> along with their decimal ASCII values using both <code>%c</code> and <code>%d</code> conversion specifiers.</p>`,
      questionZh: String.raw`<p>(a) 编写一个 C 程序，声明一个初值为 <code>7</code> 的整型变量和一个初值为 <code>3.58</code> 的浮点型变量，计算它们的乘积并输出结果。</p>
      <p>(b) 在同一程序中，同时使用 <code>%c</code> 和 <code>%d</code> 格式控制符打印字符 <code>'A'</code> 和 <code>'a'</code> 及其对应的十进制 ASCII 码值。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Lab 02 Task 1: Mixed-mode multiplication &amp; ASCII codes of 'A' and 'a' */
#include &lt;stdio.h&gt;

int main(void)
{
    int a = 7;
    double b = 3.58;
    double product = a * b;   /* mixed-mode: 7 is promoted to 7.0 */

    printf("%d times %.2f is %.2f\n", a, b, product);
    printf("Character '%c' has decimal ASCII value %d\n", 'A', 'A');
    printf("Character '%c' has decimal ASCII value %d\n", 'a', 'a');
    return 0;
}
/* Output:
 * 7 times 3.58 is 25.06
 * Character 'A' has decimal ASCII value 65
 * Character 'a' has decimal ASCII value 97
 */</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Lab 02 任务 1: 7 * 3.58 混合类型乘法与打印 'A', 'a' 的 ASCII 码 */
#include &lt;stdio.h&gt;

int main(void)
{
    int a = 7;
    double b = 3.58;
    double product = a * b;   /* 混合运算：整型 7 自动提升为 7.0 */

    printf("%d times %.2f is %.2f\n", a, b, product);
    printf("Character '%c' has decimal ASCII value %d\n", 'A', 'A');
    printf("Character '%c' has decimal ASCII value %d\n", 'a', 'a');
    return 0;
}
/* 运行输出:
 * 7 times 3.58 is 25.06
 * Character 'A' has decimal ASCII value 65
 * Character 'a' has decimal ASCII value 97
 */</pre>`,
      keyPointEn: String.raw`Because <code>char</code> values are stored as integer ASCII codes in memory, passing <code>'A'</code> to <code>%c</code> prints the symbol <code>A</code>, while passing <code>'A'</code> to <code>%d</code> prints its integer code <code>65</code>!`,
      keyPointZh: String.raw`因为字符型 <code>char</code> 在内存中本质上存储的就是整数 ASCII 码，所以同一个字符常量 <code>'A'</code> 传给 <code>%c</code> 会显示字符 <code>A</code>，传给 <code>%d</code> 则会显示其十进制整数编码 <code>65</code>！`
    },
    {
      id: "c-ch2-ex2",
      sourceEn: "Lab Sheet 02 — Task 2: Caesar Cipher Encrypting & Decrypting \"CODE\" <-> \"IUJK\"",
      sourceZh: "实验单 02（Lab Sheet 02）任务 2：凯撒密码加密与解密（\"CODE\" <-> \"IUJK\"，偏移量 6）",
      questionEn: String.raw`<p>(a) Write a C program that initializes four character variables <code>C1 = 'C'</code>, <code>C2 = 'O'</code>, <code>C3 = 'D'</code>, <code>C4 = 'E'</code>, encrypts each character by adding <code>6</code> to its ASCII code (<code>C1 = C1 + 6;</code> or <code>C1 += 6;</code>), and displays the encrypted 4-letter word.</p>
      <p>(b) Next, write the interactive decryption logic that reads 4 encrypted characters (such as <code>IUJK</code>) using <code>scanf()</code>, subtracts <code>6</code> from each character's ASCII code, and prints the decrypted original word <code>CODE</code>.</p>`,
      questionZh: String.raw`<p>(a) 编写一个 C 程序，声明并初始化四个字符变量 <code>C1 = 'C'</code>、<code>C2 = 'O'</code>、<code>C3 = 'D'</code>、<code>C4 = 'E'</code>，将每个字符的 ASCII 码加 <code>6</code> 进行加密（如 <code>C1 = C1 + 6;</code>），打印加密后的 4 字母密文。</p>
      <p>(b) 随后编写交互式解密代码：使用 <code>scanf()</code> 读取用户输入的 4 个密文字符（如 <code>IUJK</code>），将每个字符减去 <code>6</code> 还原并打印明文 <code>CODE</code>。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Lab 02 Task 2: Encrypting "CODE" -> "IUJK" and Decrypting "IUJK" -> "CODE" */
#include &lt;stdio.h&gt;

int main(void)
{
    /* Part (a): Encryption (+6 shift) */
    char C1 = 'C', C2 = 'O', C3 = 'D', C4 = 'E';
    printf("Original word : %c%c%c%c\n", C1, C2, C3, C4);

    C1 = C1 + 6;   /* 'C' (67) + 6 = 'I' (73) */
    C2 = C2 + 6;   /* 'O' (79) + 6 = 'U' (85) */
    C3 = C3 + 6;   /* 'D' (68) + 6 = 'J' (74) */
    C4 = C4 + 6;   /* 'E' (69) + 6 = 'K' (75) */
    printf("Encrypted word: %c%c%c%c\n", C1, C2, C3, C4); /* Prints IUJK */

    /* Part (b): Interactive Decryption (-6 shift) */
    printf("\nEnter 4 encrypted characters to decrypt (e.g. IUJK): ");
    scanf(" %c%c%c%c", &amp;C1, &amp;C2, &amp;C3, &amp;C4);

    C1 = C1 - 6;
    C2 = C2 - 6;
    C3 = C3 - 6;
    C4 = C4 - 6;
    printf("Decrypted word: %c%c%c%c\n", C1, C2, C3, C4); /* Prints CODE */
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Lab 02 任务 2: 字符算术加密 "CODE" -> "IUJK" 与交互式解密 */
#include &lt;stdio.h&gt;

int main(void)
{
    /* (a) 加密过程：每个字符 ASCII 码加 6 */
    char C1 = 'C', C2 = 'O', C3 = 'D', C4 = 'E';
    printf("Original word : %c%c%c%c\n", C1, C2, C3, C4);

    C1 = C1 + 6;   /* 'C'(67) + 6 = 'I'(73) */
    C2 = C2 + 6;   /* 'O'(79) + 6 = 'U'(85) */
    C3 = C3 + 6;   /* 'D'(68) + 6 = 'J'(74) */
    C4 = C4 + 6;   /* 'E'(69) + 6 = 'K'(75) */
    printf("Encrypted word: %c%c%c%c\n", C1, C2, C3, C4); /* 输出 IUJK */

    /* (b) 交互式解密过程：读取 4 个字符并将 ASCII 码减 6 */
    printf("\nEnter 4 encrypted characters to decrypt (e.g. IUJK): ");
    scanf(" %c%c%c%c", &amp;C1, &amp;C2, &amp;C3, &amp;C4);

    C1 = C1 - 6;
    C2 = C2 - 6;
    C3 = C3 - 6;
    C4 = C4 - 6;
    printf("Decrypted word: %c%c%c%c\n", C1, C2, C3, C4); /* 输出 CODE */
    return 0;
}</pre>`,
      keyPointEn: String.raw`In C, <code>char</code> is an integer type! Adding an integer $k$ to a character shifts it $k$ positions forward in the ASCII table (Caesar cipher).`,
      keyPointZh: String.raw`C 语言中 <code>char</code> 本质就是小整数，因此可以直接对字符变量做加减法运算（凯撒密码原理：<code>'C' + 6 == 'I'</code>）。`
    },
    {
      id: "c-ch2-ex3",
      sourceEn: "Mini Project 1.1 — Multi-Unit Temperature Converter (Celsius, Fahrenheit, Kelvin)",
      sourceZh: "课程微型项目 1.1（Mini Project 1.1）：多温标转换器（摄氏、华氏、开尔文）",
      questionEn: String.raw`<p>Write a complete console program that converts a temperature between Celsius ($^\circ\text{C}$), Fahrenheit ($^\circ\text{F}$), and Kelvin ($\text{K}$). Define helper conversion formulas:</p>
      <ul>
        <li>$\text{C to F}: F = C \times \frac{9.0}{5.0} + 32.0$</li>
        <li>$\text{F to C}: C = (F - 32.0) \times \frac{5.0}{9.0}$</li>
        <li>$\text{C to K}: K = C + 273.15$</li>
      </ul>
      <p>Read the source unit (<code>0</code>=Celsius, <code>1</code>=Fahrenheit, <code>2</code>=Kelvin), target unit, and numeric value, then print the result to 2 decimal places.</p>`,
      questionZh: String.raw`<p>编写一个完整的控制台程序（Mini Project 1.1），支持在摄氏度（Celsius）、华氏度（Fahrenheit）和开尔文（Kelvin）之间互相转换。转换关系为：</p>
      <ul>
        <li>摄氏转华氏：$F = C \times \frac{9.0}{5.0} + 32.0$</li>
        <li>华氏转摄氏：$C = (F - 32.0) \times \frac{5.0}{9.0}$</li>
        <li>摄氏转开尔文：$K = C + 273.15$</li>
      </ul>
      <p>读取源温标编号（<code>0–2</code>）、目标温标编号（<code>0–2</code>）与温度数值，保留两位小数输出转换结果。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 1.1: Temperature Converter (Celsius, Fahrenheit, Kelvin) */
#include &lt;stdio.h&gt;

double cToF(double c) { return c * 9.0 / 5.0 + 32.0; }
double fToC(double f) { return (f - 32.0) * 5.0 / 9.0; }
double cToK(double c) { return c + 273.15; }

int main(void)
{
    int from, to;
    double v, r;
    const char *names[] = {"Celsius", "Fahrenheit", "Kelvin"};
    const char *syms[]  = {"deg C", "deg F", "K"};

    printf("=== Temperature Converter ===\n");
    printf("0: Celsius    1: Fahrenheit    2: Kelvin\n");
    printf("Convert from (0-2): ");
    scanf("%d", &amp;from);
    printf("Convert to   (0-2): ");
    scanf("%d", &amp;to);
    printf("Enter value in %s: ", names[from]);
    scanf("%lf", &amp;v);

    if (from == to)                r = v;
    else if (from == 0 &amp;&amp; to == 1) r = cToF(v);
    else if (from == 1 &amp;&amp; to == 0) r = fToC(v);
    else if (from == 0 &amp;&amp; to == 2) r = cToK(v);
    else if (from == 2 &amp;&amp; to == 0) r = v - 273.15;
    else if (from == 1 &amp;&amp; to == 2) r = cToK(fToC(v));
    else                           r = cToF(v - 273.15);

    printf("\n%.2f %s = %.2f %s\n", v, syms[from], r, syms[to]);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Mini Project 1.1: 多温标温度转换器 (Celsius, Fahrenheit, Kelvin) */
#include &lt;stdio.h&gt;

double cToF(double c) { return c * 9.0 / 5.0 + 32.0; }
double fToC(double f) { return (f - 32.0) * 5.0 / 9.0; }
double cToK(double c) { return c + 273.15; }

int main(void)
{
    int from, to;
    double v, r;
    const char *names[] = {"Celsius", "Fahrenheit", "Kelvin"};
    const char *syms[]  = {"deg C", "deg F", "K"};

    printf("=== Temperature Converter ===\n");
    printf("0: Celsius    1: Fahrenheit    2: Kelvin\n");
    printf("Convert from (0-2): ");
    scanf("%d", &amp;from);
    printf("Convert to   (0-2): ");
    scanf("%d", &amp;to);
    printf("Enter value in %s: ", names[from]);
    scanf("%lf", &amp;v);

    if (from == to)                r = v;
    else if (from == 0 &amp;&amp; to == 1) r = cToF(v);
    else if (from == 1 &amp;&amp; to == 0) r = fToC(v);
    else if (from == 0 &amp;&amp; to == 2) r = cToK(v);
    else if (from == 2 &amp;&amp; to == 0) r = v - 273.15;
    else if (from == 1 &amp;&amp; to == 2) r = cToK(fToC(v));
    else                           r = cToF(v - 273.15);

    printf("\n%.2f %s = %.2f %s\n", v, syms[from], r, syms[to]);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Notice how converting Fahrenheit to Kelvin simply composes two pure functions: <code>cToK(fToC(v))</code>—first convert Fahrenheit to Celsius, then Celsius to Kelvin!`,
      keyPointZh: String.raw`注意华氏转开尔文只需将两个基础转换函数组合调用：<code>cToK(fToC(v))</code>（先转为摄氏度，再加 273.15 转为开尔文），既消除重复代码又不易出错。`
    },
    {
      id: "c-ch2-ex4",
      sourceEn: "Textbook Section 2.6 — Inspecting Memory Sizes and Variable Addresses",
      sourceZh: "教材 2.6 节综合练习：探测基本数据类型字节数与变量内存地址",
      questionEn: String.raw`<p>Write a C program that declares one variable of each primitive type (<code>char c = 'Z';</code>, <code>int n = 42;</code>, <code>float f = 3.14f;</code>, <code>double d = 2.718281828;</code>) and prints for each variable: (1) its value, (2) its storage size in bytes using <code>sizeof</code>, and (3) its memory address in hexadecimal using <code>&amp;</code> and <code>%p</code>.</p>`,
      questionZh: String.raw`<p>编写一个 C 程序，分别声明 <code>char c = 'Z';</code>、<code>int n = 42;</code>、<code>float f = 3.14f;</code> 和 <code>double d = 2.718281828;</code>，对每个变量依次打印：① 变量存储的值；② 使用 <code>sizeof</code> 获取其占用的字节数；③ 使用 <code>&amp;</code> 与 <code>%p</code> 打印其内存首字节地址。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Inspecting value, sizeof, and address for char, int, float, double */
#include &lt;stdio.h&gt;

int main(void)
{
    char   c = 'Z';
    int    n = 42;
    float  f = 3.14f;
    double d = 2.718281828;

    printf("char   c: value = %c,         size = %zu byte(s),  addr = %p\n",
           c, sizeof(c), (void*)&amp;c);
    printf("int    n: value = %d,        size = %zu byte(s),  addr = %p\n",
           n, sizeof(n), (void*)&amp;n);
    printf("float  f: value = %f,  size = %zu byte(s),  addr = %p\n",
           f, sizeof(f), (void*)&amp;f);
    printf("double d: value = %lf,  size = %zu byte(s),  addr = %p\n",
           d, sizeof(d), (void*)&amp;d);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 打印 char, int, float, double 的值、sizeof 字节数与内存地址 */
#include &lt;stdio.h&gt;

int main(void)
{
    char   c = 'Z';
    int    n = 42;
    float  f = 3.14f;
    double d = 2.718281828;

    printf("char   c: value = %c,         size = %zu byte(s),  addr = %p\n",
           c, sizeof(c), (void*)&amp;c);
    printf("int    n: value = %d,        size = %zu byte(s),  addr = %p\n",
           n, sizeof(n), (void*)&amp;n);
    printf("float  f: value = %f,  size = %zu byte(s),  addr = %p\n",
           f, sizeof(f), (void*)&amp;f);
    printf("double d: value = %lf,  size = %zu byte(s),  addr = %p\n",
           d, sizeof(d), (void*)&amp;d);
    return 0;
}</pre>`,
      keyPointEn: String.raw`The address of a multi-byte variable (like a 4-byte <code>int</code> or 8-byte <code>double</code>) is always the address of its <strong>first byte</strong> in memory.`,
      keyPointZh: String.raw`多字节变量（如 4 字节的 <code>int</code> 或 8 字节的 <code>double</code>）的地址永远是指分配给该变量的<strong>第一个字节（First byte）</strong>的内存地址。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Valid vs Invalid Identifiers & Comment Nesting Trap",
      titleZh: "考法一：合法标识符判定与块注释禁止嵌套陷阱",
      freq: "★★★★★",
      descEn: String.raw`Almost every midterm/final exam starts with an MCQ asking which identifier is valid or invalid. Check in order: (1) Starts with letter or <code>_</code>? (Reject <code>4ab7</code>, <code>1stPlace</code>); (2) Only letters, digits, <code>_</code>? (Reject <code>total$</code>, <code>my-var</code>, <code>calculate total</code>); (3) Not a reserved keyword? (Reject <code>while</code>, <code>for</code>, <code>int</code>, <code>sizeof</code>). Also remember: <code>/* ... /* ... */ ... */</code> nested comments ALWAYS fail to compile!`,
      descZh: String.raw`期中/期末试卷开篇必考题！三步秒杀标识符判断：① 首字符是否为字母或下划线 <code>_</code>（排除数字开头的 <code>4ab7</code>、<code>1stPlace</code>）；② 是否只含字母、数字、下划线（排除含空格的 <code>calculate total</code>、含连字符 <code>a-b</code>、含 <code>$</code> 的 <code>total$</code>）；③ 是否为 C 语言保留字（排除 <code>while</code>、<code>for</code>、<code>int</code>、<code>default</code>）。此外牢记：块注释 <code>/* ... */</code> 绝不可嵌套！`
    },
    {
      titleEn: "Pattern 2: Integer Division Truncation, Modulus % & Precedence Evaluation",
      titleZh: "考法二：整数除法截断、取模 % 限制与算术表达式分步求值",
      freq: "★★★★★",
      descEn: String.raw`Examiners love expressions like <code>8 + 5 * 7 % 2 * 4</code> or <code>5 / 9 * 18.0</code>. Evaluate <code>*</code>, <code>/</code>, <code>%</code> strictly from left to right before <code>+</code> and <code>-</code>! In <code>5 / 9 * 18.0</code>, <code>5 / 9</code> is evaluated first using integer division to give <code>0</code>, and then <code>0 * 18.0</code> gives <code>0.0</code>! Also remember that <code>%</code> requires both operands to be integers (<code>5.5 % 2</code> is a compiler error).`,
      descZh: String.raw`表达式求值题必考两大陷阱：① <strong>左结合性</strong>：<code>*</code>、<code>/</code>、<code>%</code> 同级，必须严格从左往右算（如 <code>8 + 5 * 7 % 2 * 4 = 12</code>）；② <strong>局部整除截断</strong>：即使表达式里有浮点数，只要当前那一步除号 <code>/</code> 两边都是整数，就按整数除法截断（如 <code>5 / 9 * 18.0</code> 先算 <code>5 / 9</code> 得 <code>0</code>，再乘 <code>18.0</code> 得 <code>0.0</code>！）；③ 取模 <code>%</code> 两边必须是整数，出现浮点数直接编译报错。`
    },
    {
      titleEn: "Pattern 3: ASCII Character Arithmetic & Format Specifier Matching",
      titleZh: "考法三：ASCII 字符算术运算与 printf 格式控制符匹配",
      freq: "★★★★☆",
      descEn: String.raw`Know the key ASCII anchors: <code>'0' = 48</code>, <code>'A' = 65</code>, <code>'a' = 97</code>, and the case offset <code>'a' - 'A' = 32</code>. Converting an uppercase letter <code>ch</code> to lowercase is simply <code>ch + 32</code> (or <code>ch + ('a' - 'A')</code>), and Caesar-shifting <code>'J' + 6</code> gives <code>'P'</code>. Also know what <code>%c</code>, <code>%d</code>, <code>%o</code>, <code>%x</code>, <code>%f</code>, and <code>%p</code> print.`,
      descZh: String.raw`熟记三个核心 ASCII 基准值：<code>'0' = 48</code>、<code>'A' = 65</code>、<code>'a' = 97</code>（小写比大写大 $32$）。大写字母转小写即 <code>ch + 32</code>，小写转大写即 <code>ch - 32</code>；Lab 02 的字符加密即对字符加减整数偏移量。同时熟练掌握将同一个字符用 <code>%c</code>（字符）、<code>%d</code>（十进制）、<code>%o</code>（八进制）、<code>%x</code>（十六进制）打印的结果。`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch2-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "PPT Ch 2 Slides 127–146 — Identifier Naming Rules",
      sourceTagZh: "第二章 PPT：合法标识符命名规则",
      questionEn: String.raw`<p>Which of the following lists contains <strong>ONLY valid</strong> programmer-created identifiers in ANSI C?</p>
      <ol type="A">
        <li><code>_count</code>, <code>totalAverage</code>, <code>degToRadians</code>, <code>WHILE</code></li>
        <li><code>4ab7</code>, <code>total_sum</code>, <code>grade1</code>, <code>_ch</code></li>
        <li><code>calculate total</code>, <code>num1</code>, <code>num2</code>, <code>average</code></li>
        <li><code>total$</code>, <code>while</code>, <code>first_place</code>, <code>main_loop</code></li>
      </ol>`,
      questionZh: String.raw`<p>下列哪一个选项中的所有名称<strong>全部都是合法的</strong> ANSI C 程序员自定义标识符？</p>
      <ol type="A">
        <li><code>_count</code>, <code>totalAverage</code>, <code>degToRadians</code>, <code>WHILE</code></li>
        <li><code>4ab7</code>, <code>total_sum</code>, <code>grade1</code>, <code>_ch</code></li>
        <li><code>calculate total</code>, <code>num1</code>, <code>num2</code>, <code>average</code></li>
        <li><code>total$</code>, <code>while</code>, <code>first_place</code>, <code>main_loop</code></li>
      </ol>`,
      hintEn: String.raw`Remember that C is case-sensitive: lowercase <code>while</code> is a reserved keyword, but uppercase <code>WHILE</code> is NOT!`,
      hintZh: String.raw`注意 C 语言严格区分大小写：小写的 <code>while</code> 是保留字，但全大写的 <code>WHILE</code> 不是保留字！同时检查其余选项中是否有数字开头、空格或 <code>$</code>。`,
      answerShortEn: String.raw`A. _count, totalAverage, degToRadians, WHILE`,
      answerShortZh: String.raw`A. _count, totalAverage, degToRadians, WHILE`,
      solutionEn: String.raw`<p><strong>Answer: A.</strong></p>
      <ul>
        <li><strong>A is all valid:</strong> All start with a letter or underscore <code>_</code>, contain only letters/digits/underscores, and because C is case-sensitive, <code>WHILE</code> (uppercase) is not the reserved word <code>while</code>.</li>
        <li><strong>B is invalid:</strong> <code>4ab7</code> starts with a digit.</li>
        <li><strong>C is invalid:</strong> <code>calculate total</code> contains a blank space.</li>
        <li><strong>D is invalid:</strong> <code>total$</code> contains the illegal character <code>$</code>, and <code>while</code> is a reserved keyword.</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>解析：选 A。</strong></p>
      <ul>
        <li><strong>A 项全部合法：</strong>均以字母或下划线 <code>_</code> 开头，仅含字母/数字/下划线；且因 C 语言区分大小写，全大写的 <code>WHILE</code> 不是保留字 <code>while</code>。</li>
        <li><strong>B 项错误：</strong><code>4ab7</code> 以数字开头。</li>
        <li><strong>C 项错误：</strong><code>calculate total</code> 中间含有空格。</li>
        <li><strong>D 项错误：</strong><code>total$</code> 含有非法符号 <code>$</code>，且小写的 <code>while</code> 是保留字。</li>
      </ul>`
    },
    {
      id: "c-lang-ch2-q2",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Ch 2 Slide 621 — Operator Precedence & Mixed-Mode Evaluation",
      sourceTagZh: "第二章 PPT：算术运算符优先级、整除与求模计算",
      questionEn: String.raw`<p>Evaluate each of the following C arithmetic expressions step by step, giving both the exact numerical value and the resulting data type (<code>int</code> or <code>double</code>):</p>
      <p>(i) <code>8 + 5 * 7 % 2 * 4</code> &nbsp;&nbsp;&nbsp;&nbsp; (ii) <code>15 / 2 + 17 % 3</code> &nbsp;&nbsp;&nbsp;&nbsp; (iii) <code>5 / 9 * (75.0 - 32.0)</code> &nbsp;&nbsp;&nbsp;&nbsp; (iv) <code>15.0 / 2 - 9 % 4</code></p>`,
      questionZh: String.raw`<p>逐步计算以下四个 C 语言算术表达式的值，并指明每个表达式最终结果的数据类型（<code>int</code> 或 <code>double</code>）：</p>
      <p>(i) <code>8 + 5 * 7 % 2 * 4</code> &nbsp;&nbsp;&nbsp;&nbsp; (ii) <code>15 / 2 + 17 % 3</code> &nbsp;&nbsp;&nbsp;&nbsp; (iii) <code>5 / 9 * (75.0 - 32.0)</code> &nbsp;&nbsp;&nbsp;&nbsp; (iv) <code>15.0 / 2 - 9 % 4</code></p>`,
      hintEn: String.raw`In (iii), parentheses are evaluated first (<code>75.0 - 32.0 = 43.0</code>), then <code>/</code> and <code>*</code> are evaluated from left to right! What is <code>5 / 9</code>?`,
      hintZh: String.raw`第 (iii) 小题先算括号内得 <code>43.0</code>，然后从左往右先算 <code>5 / 9</code>！两个整数 <code>5</code> 和 <code>9</code> 相除等于多少？`,
      answerShortEn: String.raw`(i) <code>12</code> (<code>int</code>), (ii) <code>9</code> (<code>int</code>), (iii) <code>0.0</code> (<code>double</code>), (iv) <code>6.5</code> (<code>double</code>)`,
      answerShortZh: String.raw`(i) <code>12</code> (<code>int</code>)，(ii) <code>9</code> (<code>int</code>)，(iii) <code>0.0</code> (<code>double</code>)，(iv) <code>6.5</code> (<code>double</code>)`,
      solutionEn: String.raw`<ul>
        <li><strong>(i) <code>8 + 5 * 7 % 2 * 4</code>:</strong>
          $$\underbrace{5 \times 7}_{35} \to 8 + \underbrace{35 \bmod 2}_{1} \times 4 \to 8 + \underbrace{1 \times 4}_{4} \to 12 \quad (\text{type: }\mathtt{int}).$$</li>
        <li><strong>(ii) <code>15 / 2 + 17 % 3</code>:</strong> Integer division gives <code>15 / 2 = 7</code>; modulus gives <code>17 % 3 = 2</code>; sum is $7 + 2 = 9$ (type: <code>int</code>).</li>
        <li><strong>(iii) <code>5 / 9 * (75.0 - 32.0)</code>:</strong> First evaluate parentheses: <code>75.0 - 32.0 = 43.0</code>. Next, <code>/</code> and <code>*</code> have equal precedence and evaluate left-to-right: <code>5 / 9</code> has two integer operands, so it evaluates to integer <code>0</code>! Then <code>0 * 43.0</code> promotes <code>0</code> to <code>0.0</code> and yields <code>0.0</code> (type: <code>double</code>).</li>
        <li><strong>(iv) <code>15.0 / 2 - 9 % 4</code>:</strong> Mixed-mode <code>15.0 / 2</code> yields <code>7.5</code> (<code>double</code>); integer modulus <code>9 % 4</code> yields <code>1</code> (<code>int</code>); finally <code>7.5 - 1</code> yields <code>6.5</code> (type: <code>double</code>).</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(i) <code>8 + 5 * 7 % 2 * 4</code>：</strong>从左到右依次计算乘、模、乘：$5 \times 7 = 35 \to 35 \bmod 2 = 1 \to 1 \times 4 = 4 \to 8 + 4 = 12$（类型：<code>int</code>）。</li>
        <li><strong>(ii) <code>15 / 2 + 17 % 3</code>：</strong>整除 <code>15 / 2 = 7</code>，取模 <code>17 % 3 = 2</code>，相加得 $7 + 2 = 9$（类型：<code>int</code>）。</li>
        <li><strong>(iii) <code>5 / 9 * (75.0 - 32.0)</code>：</strong>先算括号得 <code>43.0</code>；随后 <code>/</code> 与 <code>*</code> 同级从左往右算，第一步 <code>5 / 9</code> 两个操作数都是整数，整除截断得 <code>0</code>！第二步 <code>0 * 43.0</code> 得 <code>0.0</code>（类型：<code>double</code>）。</li>
        <li><strong>(iv) <code>15.0 / 2 - 9 % 4</code>：</strong><code>15.0 / 2</code> 为混合运算得 <code>7.5</code>，<code>9 % 4</code> 得 <code>1</code>，相减 <code>7.5 - 1 = 6.5</code>（类型：<code>double</code>）。</li>
      </ul>`
    },
    {
      id: "c-lang-ch2-q3",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "PPT Ch 2 — Comments, Literals, sizeof & Preprocessor",
      sourceTagZh: "第二章 PPT：注释、浮点字面量、sizeof 与预处理概念判断",
      questionEn: String.raw`<p>Determine whether each of the following statements about ANSI C is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>Comments in C can be nested as long as every <code>/*</code> has a matching <code>*/</code>, such as <code>/* outer /* inner */ comment */</code>.</li>
        <li>The floating-point literal <code>9.234</code> is treated by the compiler as a <code>double</code> literal unless an <code>f</code> or <code>F</code> suffix is appended (<code>9.234f</code>).</li>
        <li><code>sizeof()</code> is a standard library function defined in <code>&lt;stdio.h&gt;</code>.</li>
        <li>Every variable in C has three major items associated with it: the value stored in it, its memory address, and its data type.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列关于 ANSI C 的四个命题的<strong>真（True）</strong>或<strong>假（False）</strong>：</p>
      <ol>
        <li>只要每一个 <code>/*</code> 都有配对的 <code>*/</code>，C 语言中的块注释就可以嵌套，例如 <code>/* 外层 /* 内层 */ 注释 */</code> 是合法的。</li>
        <li>浮点字面常量 <code>9.234</code> 默认被编译器视为双精度 <code>double</code> 字面量，除非在末尾加上后缀 <code>f</code> 或 <code>F</code>（如 <code>9.234f</code>）才表示 <code>float</code> 字面量。</li>
        <li><code>sizeof()</code> 是定义在 <code>&lt;stdio.h&gt;</code> 头文件中的一个标准库函数。</li>
        <li>C 语言中的每个变量都关联着三个主要要素：存储在其中的值（Value）、它的内存地址（Address）以及它的数据类型（Data type）。</li>
      </ol>`,
      hintEn: String.raw`Check PPT Slides 347, 438, 846, and 881!`,
      hintZh: String.raw`对照 PPT 第 347、438、846 与 881 行原文判断。`,
      answerShortEn: String.raw`1: False, 2: True, 3: False, 4: True`,
      answerShortZh: String.raw`1: False（假），2: True（真），3: False（假），4: True（真）`,
      solutionEn: String.raw`<ol>
        <li><strong>False:</strong> PPT Slide 347: <em>"Under no circumstances may comments be nested: <code>/* this comment is /* always */ invalid */</code>."</em></li>
        <li><strong>True:</strong> PPT Slides 438–440: <code>9.234</code> indicates a <code>double</code> literal, <code>9.234f</code> indicates a <code>float</code> literal, and <code>9.234L</code> indicates a <code>long double</code> literal.</li>
        <li><strong>False:</strong> PPT Slide 846: <em>"Unlike a function, the <code>sizeof()</code> operator is an integral part of the C language itself."</em> It does not require any header file.</li>
        <li><strong>True:</strong> PPT Slide 881: <em>"Three major items associated with every variable are the value stored in it, its address, and its data type."</em></li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假）：</strong>PPT 第 347 行明确规定：块注释在任何情况下都绝不允许嵌套（遇到第一个 <code>*/</code> 就会结束注释）。</li>
        <li><strong>True（真）：</strong>PPT 第 438–440 行：不带后缀的小数如 <code>9.234</code> 默认为 <code>double</code>；加 <code>f/F</code> 为 <code>float</code>；加 <code>l/L</code> 为 <code>long double</code>。</li>
        <li><strong>False（假）：</strong>PPT 第 846 行专门强调：与函数不同，<code>sizeof()</code> 是 C 语言内置的<strong>运算符（Operator）</strong>，不是库函数，无需包含任何头文件即可使用。</li>
        <li><strong>True（真）：</strong>PPT 第 881 行：每个变量都关联三大要素——存储的值（内容）、首字节内存地址和数据类型。</li>
      </ol>`
    },
    {
      id: "c-lang-ch2-q4",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Ch 2 Escape Sequences & Strings",
      sourceTagZh: "第二章：转义序列与文件路径打印",
      questionEn: String.raw`<p>Which of the following <code>printf()</code> statements will correctly display the exact output below (including the double quotes and backslashes)?</p>
      <pre class="code-snippet">File: "C:\test\new.c"</pre>
      <ol type="A">
        <li><code>printf("File: "C:\test\new.c"\n");</code></li>
        <li><code>printf("File: \"C:\test\new.c\"\n");</code></li>
        <li><code>printf("File: \"C:\\test\\new.c\"\n");</code></li>
        <li><code>printf("File: /"C://test//new.c/"\n");</code></li>
      </ol>`,
      questionZh: String.raw`<p>下列哪一条 <code>printf()</code> 语句能够准确输出以下内容（包含双引号与反斜杠）？</p>
      <pre class="code-snippet">File: "C:\test\new.c"</pre>
      <ol type="A">
        <li><code>printf("File: "C:\test\new.c"\n");</code></li>
        <li><code>printf("File: \"C:\test\new.c\"\n");</code></li>
        <li><code>printf("File: \"C:\\test\\new.c\"\n");</code></li>
        <li><code>printf("File: /"C://test//new.c/"\n");</code></li>
      </ol>`,
      hintEn: String.raw`What would happen to <code>\t</code> and <code>\n</code> inside <code>"C:\test\new.c"</code> if you didn't escape the backslashes?`,
      hintZh: String.raw`如果不把反斜杠转义成 <code>\\</code>，那么 <code>\test</code> 里的 <code>\t</code> 会变成水平制表符，<code>\new</code> 里的 <code>\n</code> 会变成换行符！`,
      answerShortEn: String.raw`C. printf("File: \"C:\\test\\new.c\"\n");`,
      answerShortZh: String.raw`C. printf("File: \"C:\\test\\new.c\"\n");`,
      solutionEn: String.raw`<p><strong>Answer: C.</strong> Inside a string literal, a literal double quote must be escaped as <code>\"</code>, and each literal backslash must be escaped as <code>\\</code>. In Option B, <code>\t</code> would be interpreted as a tab character and <code>\n</code> as a newline!</p>`,
      solutionZh: String.raw`<p><strong>解析：选 C。</strong>在双引号字符串内部，输出双引号必须用 <code>\"</code>，输出反斜杠必须用 <code>\\</code>。如果像 B 项那样写成单反斜杠 <code>\test\new.c</code>，编译器会把 <code>\t</code> 当成制表符 Tab、把 <code>\n</code> 当成换行符处理！</p>`
    },
    {
      id: "c-lang-ch2-q5",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Lab Sheet 02 & Program 2.6 — ASCII & Base Conversions",
      sourceTagZh: "实验 02 与 Program 2.6：字符编码与进制输出追踪",
      questionEn: String.raw`<p>Given that the decimal ASCII code of <code>'A'</code> is $65$ and <code>'a'</code> is $97$, determine the exact output of the following C program:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    char ch1 = 'C';
    char ch2 = ch1 + 5;
    char lower = ch1 + ('a' - 'A');

    printf("ch1 = %c (%d)\n", ch1, ch1);
    printf("ch2 = %c (%d)\n", ch2, ch2);
    printf("lower = %c (%d, hex = %x)\n", lower, lower, lower);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>已知字符 <code>'A'</code> 的十进制 ASCII 码为 $65$，<code>'a'</code> 的十进制 ASCII 码为 $97$。请写出以下 C 程序的完整运行输出结果：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    char ch1 = 'C';
    char ch2 = ch1 + 5;
    char lower = ch1 + ('a' - 'A');

    printf("ch1 = %c (%d)\n", ch1, ch1);
    printf("ch2 = %c (%d)\n", ch2, ch2);
    printf("lower = %c (%d, hex = %x)\n", lower, lower, lower);
    return 0;
}</pre>`,
      hintEn: String.raw`'C' is 2 letters after 'A', so its ASCII code is $65 + 2 = 67$. For hexadecimal of 99, divide 99 by 16: $99 = 6 \times 16 + 3$.`,
      hintZh: String.raw`<code>'C'</code> 的 ASCII 码为 $65 + 2 = 67$；求 $99$ 的十六进制（<code>%x</code>）只需计算 $99 = 6 \times 16 + 3$。`,
      answerShortEn: String.raw`ch1 = C (67), ch2 = H (72), lower = c (99, hex = 63)`,
      answerShortZh: String.raw`ch1 = C (67), ch2 = H (72), lower = c (99, hex = 63)`,
      solutionEn: String.raw`<p><strong>Step-by-step trace:</strong></p>
      <ul>
        <li><code>ch1 = 'C'</code> has decimal ASCII value $65 + 2 = 67$.</li>
        <li><code>ch2 = ch1 + 5</code> has ASCII value $67 + 5 = 72$, which is the letter <code>'H'</code>.</li>
        <li><code>lower = ch1 + ('a' - 'A') = 67 + (97 - 65) = 67 + 32 = 99</code>, which is lowercase <code>'c'</code>. In base 16, $99 = 6 \times 16 + 3 = \text{63}_{16}$.</li>
      </ul>
      <pre class="code-snippet">ch1 = C (67)
ch2 = H (72)
lower = c (99, hex = 63)</pre>`,
      solutionZh: String.raw`<p><strong>逐行解析：</strong></p>
      <ul>
        <li><code>ch1 = 'C'</code> 的十进制 ASCII 码为 $65 + 2 = 67$。</li>
        <li><code>ch2 = ch1 + 5</code> 的 ASCII 码为 $67 + 5 = 72$，对应大写字母 <code>'H'</code>。</li>
        <li><code>lower = 67 + (97 - 65) = 67 + 32 = 99</code>，对应小写字母 <code>'c'</code>；换算为十六进制：$99 = 6 \times 16 + 3$，故 <code>%x</code> 输出 <code>63</code>。</li>
      </ul>
      <pre class="code-snippet">ch1 = C (67)
ch2 = H (72)
lower = c (99, hex = 63)</pre>`
    },
    {
      id: "c-lang-ch2-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Ch 2 Common Errors — Spot and Fix 6 Bugs",
      sourceTagZh: "第二章综合纠错题：找出并修复程序中的 6 处语法与逻辑错误",
      questionEn: String.raw`<p>The following C program is intended to convert $86^\circ\text{F}$ to Celsius and print the result, but it contains <strong>6 errors</strong> (a mix of compiler syntax errors and logical bugs). Identify all 6 errors and write the corrected program:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;;

int main
{
    /* Convert Fahrenheit /* 86 deg F */ to Celsius */
    int 1stTemp = 86;
    float celsius;

    celsius = 5 / 9 * (1stTemp - 32)
    print("86 F in Celsius is %d\n", celsius);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>下面这段 C 程序试图将华氏 $86^\circ\text{F}$ 转换为摄氏度并打印结果，但其中包含了 <strong>6 处错误</strong>（含编译语法错误与逻辑错误）。请逐一指出这 6 处错误，并写出修复后的正确代码：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;;

int main
{
    /* Convert Fahrenheit /* 86 deg F */ to Celsius */
    int 1stTemp = 86;
    float celsius;

    celsius = 5 / 9 * (1stTemp - 32)
    print("86 F in Celsius is %d\n", celsius);
    return 0;
}</pre>`,
      hintEn: String.raw`Check: (1) preprocessor line, (2) main header, (3) comment block, (4) variable name, (5) division & semicolon, (6) function name & format specifier.`,
      hintZh: String.raw`逐行检查：① 预处理指令末尾；② <code>main</code> 后的括号；③ 嵌套注释；④ 变量名首字符；⑤ <code>5 / 9</code> 整除与行末分号；⑥ 输出函数名拼写与格式符 <code>%d</code> vs <code>%f</code>。`,
      answerShortEn: String.raw`1. Extra <code>;</code> after <code>#include</code>; 2. Missing <code>()</code> after <code>main</code>; 3. Nested <code>/* */</code> comment; 4. Invalid identifier <code>1stTemp</code> & missing <code>;</code>; 5. Integer division <code>5 / 9</code>; 6. <code>print</code> instead of <code>printf</code> and <code>%d</code> instead of <code>%f</code>.`,
      answerShortZh: String.raw`1. <code>#include</code> 末尾多了分号；2. <code>main</code> 漏了 <code>()</code>；3. 块注释嵌套；4. 变量名 <code>1stTemp</code> 数字开头且赋值行漏分号；5. <code>5 / 9</code> 整除得 0；6. <code>printf</code> 拼成 <code>print</code> 且 <code>float</code> 误用 <code>%d</code>。`,
      solutionEn: String.raw`<p><strong>The 6 Errors Identified:</strong></p>
      <ol>
        <li><strong>Line 1:</strong> Preprocessor directive <code>#include &lt;stdio.h&gt;;</code> must NOT end with a semicolon.</li>
        <li><strong>Line 3:</strong> Missing parentheses <code>(void)</code> or <code>()</code> after <code>main</code>.</li>
        <li><strong>Line 5:</strong> Nested block comment <code>/* ... /* ... */ ... */</code> is illegal in C.</li>
        <li><strong>Line 6 &amp; 9:</strong> Identifier <code>1stTemp</code> is invalid because it starts with a digit (rename to <code>firstTemp</code>), and Line 9 is missing its terminating semicolon <code>;</code>.</li>
        <li><strong>Line 9 (Logical Bug):</strong> <code>5 / 9</code> performs integer division and evaluates to <code>0</code>; use <code>5.0f * (firstTemp - 32) / 9.0f</code> (or <code>(5.0 / 9.0) * (firstTemp - 32)</code> so that <code>270.0 / 9.0</code> gives exact <code>30.000000</code>).</li>
        <li><strong>Line 10:</strong> Function name is misspelled as <code>print</code> instead of <code>printf</code>, and conversion specifier <code>%d</code> is used for a <code>float</code> instead of <code>%f</code>.</li>
      </ol>
      <pre class="code-snippet">/* Corrected Program */
#include &lt;stdio.h&gt;

int main(void)
{
    /* Convert Fahrenheit (86 deg F) to Celsius */
    int firstTemp = 86;
    float celsius;

    celsius = 5.0f * (firstTemp - 32) / 9.0f;
    printf("86 F in Celsius is %f\n", celsius); /* Prints 30.000000 */
    return 0;
}</pre>`,
      solutionZh: String.raw`<p><strong>6 处错误完整剖析：</strong></p>
      <ol>
        <li><strong>第 1 行：</strong>预处理命令 <code>#include &lt;stdio.h&gt;</code> 末尾不应加分号 <code>;</code>。</li>
        <li><strong>第 3 行：</strong><code>main</code> 函数名后遗漏了圆括号 <code>(void)</code> 或 <code>()</code>。</li>
        <li><strong>第 5 行：</strong><code>/* Convert Fahrenheit /* 86 deg F */ to Celsius */</code> 违反了块注释绝不可嵌套的铁律。</li>
        <li><strong>第 6 与第 9 行：</strong>标识符 <code>1stTemp</code> 以数字开头（非法，应改为 <code>firstTemp</code>），且第 9 行赋值语句末尾漏写了分号 <code>;</code>。</li>
        <li><strong>第 9 行（逻辑错误）：</strong><code>5 / 9</code> 触发整数除法截断为 <code>0</code>，应改为浮点数乘除 <code>5.0f * (firstTemp - 32) / 9.0f</code>（或 <code>(5.0 / 9.0) * (firstTemp - 32)</code>，使 $270.0 / 9.0$ 精确得到 <code>30.000000</code>）。</li>
        <li><strong>第 10 行：</strong>将 <code>printf</code> 误拼写为 <code>print</code>，且打印 <code>float</code> 变量 <code>celsius</code> 时错误使用了整型格式符 <code>%d</code>（应改为 <code>%f</code>）。</li>
      </ol>
      <pre class="code-snippet">/* 修复后的正确程序 */
#include &lt;stdio.h&gt;

int main(void)
{
    /* Convert Fahrenheit (86 deg F) to Celsius */
    int firstTemp = 86;
    float celsius;

    celsius = 5.0f * (firstTemp - 32) / 9.0f;
    printf("86 F in Celsius is %f\n", celsius); /* 输出 30.000000 */
    return 0;
}</pre>`
    },
    {
      id: "c-lang-ch2-q7",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Ch 2 Digits Extraction using Integer Division / and Modulus %",
      sourceTagZh: "第二章高频编程技巧：利用整除 / 与取模 % 拆解三位数的各位数字",
      questionEn: String.raw`<p>Suppose an integer variable <code>int n = 739;</code> stores a 3-digit positive integer. Using only integer division (<code>/</code>) and modulus (<code>%</code>), write the C expressions to extract its <strong>hundreds digit</strong> (<code>7</code>), <strong>tens digit</strong> (<code>3</code>), and <strong>units/ones digit</strong> (<code>9</code>), and write a complete C program that prints the reversed number <code>937</code> and the sum of its digits ($7 + 3 + 9 = 19$).</p>`,
      questionZh: String.raw`<p>设整型变量 <code>int n = 739;</code> 存放着一个三位正整数。仅使用整数除法（<code>/</code>）与取模运算符（<code>%</code>），写出提取其<strong>百位数字（<code>7</code>）</strong>、<strong>十位数字（<code>3</code>）</strong>和<strong>个位数字（<code>9</code>）</strong>的 C 表达式，并编写完整程序输出反转后的数字 <code>937</code> 以及各位数字之和（$7 + 3 + 9 = 19$）。</p>`,
      hintEn: String.raw`Dividing by 10 chops off the last digit (<code>739 / 10 == 73</code>); taking <code>% 10</code> extracts the last digit (<code>739 % 10 == 9</code>).`,
      hintZh: String.raw`谨记黄金口诀：“<strong>模 10 取末位（<code>% 10</code>），除 10 砍末位（<code>/ 10</code>）</strong>”！`,
      answerShortEn: String.raw`hundreds = <code>n / 100</code>, tens = <code>(n / 10) % 10</code>, units = <code>n % 10</code>; reversed = <code>937</code>, sum = <code>19</code>.`,
      answerShortZh: String.raw`百位 <code>n / 100</code>，十位 <code>(n / 10) % 10</code>，个位 <code>n % 10</code>；反转数为 <code>937</code>，数字和为 <code>19</code>。`,
      solutionEn: String.raw`<pre class="code-snippet">/* Extracting digits of a 3-digit integer using / and % */
#include &lt;stdio.h&gt;

int main(void)
{
    int n = 739;
    int hundreds = n / 100;         /* 739 / 100 = 7 */
    int tens     = (n / 10) % 10;   /* (739 / 10) % 10 = 73 % 10 = 3 */
    int units    = n % 10;          /* 739 % 10 = 9 */

    int reversed  = units * 100 + tens * 10 + hundreds;
    int digit_sum = hundreds + tens + units;

    printf("Original : %d (hundreds=%d, tens=%d, units=%d)\n",
           n, hundreds, tens, units);
    printf("Reversed : %d\n", reversed);   /* 937 */
    printf("Digit sum: %d\n", digit_sum);  /* 19  */
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 利用整除 / 与取模 % 提取三位数的百位、十位、个位 */
#include &lt;stdio.h&gt;

int main(void)
{
    int n = 739;
    int hundreds = n / 100;         /* 739 / 100 = 7 (百位) */
    int tens     = (n / 10) % 10;   /* 739 / 10 = 73, 73 % 10 = 3 (十位) */
    int units    = n % 10;          /* 739 % 10 = 9 (个位) */

    int reversed  = units * 100 + tens * 10 + hundreds;
    int digit_sum = hundreds + tens + units;

    printf("Original : %d (hundreds=%d, tens=%d, units=%d)\n",
           n, hundreds, tens, units);
    printf("Reversed : %d\n", reversed);   /* 输出 937 */
    printf("Digit sum: %d\n", digit_sum);  /* 输出 19  */
    return 0;
}</pre>`
    }
  ]
};

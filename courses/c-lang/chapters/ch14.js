/* Course: c-lang | ch14.js — registered via CourseHub.data("c-lang") */
CourseHub.data("c-lang").ch14 = {
  id: "ch14",
  number: "Chapter 14",
  titleEn: "Additional Capabilities",
  titleZh: "第十四章：C 语言进阶特性：位运算、预处理器与命令行参数",
  subtitleEn: "Bitwise operators and masks, typedef, enum, conditional ?: operator, goto, parameterized macros, conditional compilation (#ifndef), and command-line arguments (argc, argv).",
  subtitleZh: "位运算符与掩码技术、typedef 类型别名、enum 枚举、三目条件运算符 ?:、参数化宏与条件编译（#ifndef 头文件卫士）、命令行参数（argc 与 argv）。",
  examWeight: "中高频重难点（约 10–15 分，必考按位与或异或移位计算、带参宏括号陷阱与 argc/argv 解析）",
  keyTakeaways: [
    {
      en: "Bitwise operators (&, |, ^, ~, <<, >>) manipulate individual bits of integer types: use (flags |= MASK) to set bits, (flags &= ~MASK) to clear bits, (flags ^= MASK) to toggle bits, and (flags & MASK) to test bits.",
      zh: "位运算符（&、|、^、~、<<、>>）直接操作整型变量的二进制位：置位用 flags |= MASK，清零用 flags &= ~MASK，翻转用 flags ^= MASK，检测用 (flags & MASK) != 0。"
    },
    {
      en: "typedef creates a compiler-checked alias for an existing data type (e.g., typedef int ARRAY[100];), whereas #define performs blind preprocessor text substitution before compilation.",
      zh: "typedef 由编译器处理，为已有数据类型创建真正的类型别名（如 typedef int ARRAY[100];）；而 #define 由预处理器在编译前执行纯文本替换。"
    },
    {
      en: "Always wrap every macro parameter and the entire macro replacement body in parentheses—e.g., #define SQUARE(x) ((x) * (x))—to prevent operator precedence bugs like SQUARE(a + b) expanding to a + b * a + b.",
      zh: "定义带参宏时，必须将每个形参及整个宏体都用括号严密包裹——如 #define SQUARE(x) ((x) * (x))，否则 SQUARE(a + b) 会展开为 a + b * a + b 引发优先级灾难！"
    },
    {
      en: "Command-line arguments are passed to main(int argc, char *argv[]) where argc is the total token count (including the program name at argv[0]) and each argv[i] is a null-terminated string (char *).",
      zh: "命令行参数通过 int main(int argc, char *argv[]) 传入：argc 为参数总个数（含程序名本身），argv[0] 指向程序名字符串，argv[1]..argv[argc-1] 均为以 '\\0' 结尾的字符串指针。"
    }
  ],
  sections: [
    {
      id: "14.1",
      titleEn: "14.1 Bitwise Operators, Masks, and Shifts",
      titleZh: "14.1 位运算符、位掩码（Masks）与移位运算",
      intuition: {
        en: String.raw`<p>While logical operators (<code>&amp;&amp;</code>, <code>||</code>, <code>!</code>) treat an entire number as a single True/False value, <strong>bitwise operators</strong> (<code>&amp;</code>, <code>|</code>, <code>^</code>, <code>~</code>, <code>&lt;&lt;</code>, <code>&gt;&gt;</code>) operate in parallel on every individual binary bit ($0$ or $1$) of an integer or character operand.</p>
        <p>Think of an 8-bit or 32-bit unsigned integer as a compact row of toggle switches: a <strong>bit mask</strong> lets you turn specific switches ON (<code>|</code>), turn them OFF (<code>&amp; ~</code>), flip them (<code>^</code>), or inspect their state (<code>&amp;</code>) in a single CPU instruction!</p>`,
        zh: String.raw`<p>逻辑运算符（<code>&amp;&amp;</code>、<code>||</code>、<code>!</code>）把整个数值看作单一的“真/假”布尔值；而<strong>位运算符（Bitwise Operators：<code>&amp;</code>、<code>|</code>、<code>^</code>、<code>~</code>、<code>&lt;&lt;</code>、<code>&gt;&gt;</code>）</strong>则深达底层，对整型或字符型操作数的<strong>每一个二进制位（Bit）</strong>独立并行运算。</p>
        <p>把一个无符号整数想象成一排紧凑的微型电闸开关：利用<strong>位掩码（Bit Mask）</strong>，仅需一条机器指令即可同时打开指定开关（置 1）、关闭指定开关（清 0）、反转开关状态（翻转）或读取某个开关的状态！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 14.1 — The Six Bitwise Operators & Truth Table",
          labelZh: "核心概念 14.1 —— 六大位运算符真值表与移位规则",
          contentEn: String.raw`<table class="course-table">
            <thead>
              <tr><th>Operator</th><th>Name</th><th>Bitwise Rule &amp; Key Property</th><th>Example (<code>a=60=00111100₂</code>, <code>b=13=00001101₂</code>)</th></tr>
            </thead>
            <tbody>
              <tr><td><code>&amp;</code></td><td>Bitwise AND</td><td><code>1</code> iff <strong>both</strong> bits are <code>1</code>. <code>0</code>s in mask clear bits; <code>1</code>s pass bits through unchanged.</td><td><code>a &amp; b = 00001100₂ = 12</code></td></tr>
              <tr><td><code>|</code></td><td>Bitwise Inclusive OR</td><td><code>1</code> if <strong>either</strong> bit is <code>1</code>. <code>1</code>s in mask force bits to <code>1</code>; <code>0</code>s pass bits through unchanged.</td><td><code>a | b = 00111101₂ = 61</code></td></tr>
              <tr><td><code>^</code></td><td>Bitwise Exclusive OR (XOR)</td><td><code>1</code> iff bits are <strong>different</strong>. <code>1</code>s in mask toggle/complement bits; <code>x ^ x == 0</code>.</td><td><code>a ^ b = 00110001₂ = 49</code></td></tr>
              <tr><td><code>~</code></td><td>One's Complement (NOT)</td><td>Unary operator: flips every <code>0 &harr; 1</code>. In two's complement signed int, <code>~x == -(x + 1)</code>.</td><td><code>~a = 11000011₂</code> (<code>-61</code> in signed 2's comp)</td></tr>
              <tr><td><code>&lt;&lt;</code></td><td>Left Shift</td><td><code>x &lt;&lt; k</code> shifts bits left by $k$, filling vacated right bits with <code>0</code>s. Multiplies by $2^k$ (if no overflow).</td><td><code>a &lt;&lt; 2 = 11110000₂ = 240</code> ($60 \times 4$)</td></tr>
              <tr><td><code>&gt;&gt;</code></td><td>Right Shift</td><td><code>x &gt;&gt; k</code> shifts bits right by $k$. For <code>unsigned</code> (or non-negative signed), fills left with <code>0</code>s (<strong>logical shift</strong>, divides by $2^k$). For negative signed ints, usually replicates sign bit <code>1</code> (<strong>arithmetic shift</strong>).</td><td><code>a &gt;&gt; 2 = 00001111₂ = 15</code> ($60 / 4$)</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<table class="course-table">
            <thead>
              <tr><th>运算符</th><th>名称</th><th>按位运算规则与掩码性质</th><th>实例（<code>a=60=00111100₂</code>，<code>b=13=00001101₂</code>）</th></tr>
            </thead>
            <tbody>
              <tr><td><code>&amp;</code></td><td>按位与（AND）</td><td>同为 <code>1</code> 才为 <code>1</code>。掩码中的 <code>0</code> 强制清零对应位，<code>1</code> 原样保留对应位（过滤/提取）。</td><td><code>a &amp; b = 00001100₂ = 12</code></td></tr>
              <tr><td><code>|</code></td><td>按位或（Inclusive OR）</td><td>有一个为 <code>1</code> 即为 <code>1</code>。掩码中的 <code>1</code> 强制置 1，<code>0</code> 原样保留对应位。</td><td><code>a | b = 00111101₂ = 61</code></td></tr>
              <tr><td><code>^</code></td><td>按位异或（Exclusive OR）</td><td>相异为 <code>1</code>，相同为 <code>0</code>。掩码中的 <code>1</code> 翻转对应位，<code>0</code> 原样保留；自身异或 <code>x ^ x == 0</code>。</td><td><code>a ^ b = 00110001₂ = 49</code></td></tr>
              <tr><td><code>~</code></td><td>按位取反（One's Complement）</td><td>单目运算符：所有二进制位 <code>0 &harr; 1</code> 互换。在有符号补码中恒有 <code>~x == -(x + 1)</code>。</td><td><code>~a = 11000011₂</code>（有符号十进制为 <code>-61</code>）</td></tr>
              <tr><td><code>&lt;&lt;</code></td><td>左移（Left Shift）</td><td><code>x &lt;&lt; k</code> 整体左移 $k$ 位，右侧空位补 <code>0</code>。无溢出时等价于乘以 $2^k$。</td><td><code>a &lt;&lt; 2 = 11110000₂ = 240</code>（$60 \times 2^2$）</td></tr>
              <tr><td><code>&gt;&gt;</code></td><td>右移（Right Shift）</td><td><code>x &gt;&gt; k</code> 整体右移 $k$ 位。无符号数或正有符号数左侧补 <code>0</code>（<strong>逻辑右移</strong>，等价于整除 $2^k$）；负有符号数通常复制符号位 <code>1</code>（<strong>算术右移</strong>）。</td><td><code>a &gt;&gt; 2 = 00001111₂ = 15</code>（$60 / 2^2$）</td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<strong>Bronson Programs 14.1 &amp; 14.2 (Octal Bitwise Examples):</strong> In octal, each digit represents 3 bits: $\text{0325}_8 = 011\,010\,101_2$ and $\text{0263}_8 = 010\,110\,011_2$. Thus $\text{0325}_8 \text{ &amp; } \text{0263}_8 = 010\,010\,001_2 = \text{0221}_8$, and $\text{0325}_8 \mid \text{0263}_8 = 011\,110\,111_2 = \text{0367}_8$. Also, when operands have different sizes, the shorter operand is promoted to the larger size (sign-extending the leftmost bit if signed).`,
          noteZh: String.raw`<strong>教材程序 14.1 与 14.2（八进制位运算）：</strong> 八进制每位对应 3 个二进制位：$\text{0325}_8 = 011\,010\,101_2$，$\text{0263}_8 = 010\,110\,011_2$。按位与得 $010\,010\,001_2 = \text{0221}_8$（221），按位或得 $011\,110\,111_2 = \text{0367}_8$（367）。当两个操作数位宽不同时，较短的操作数会先扩展为较长操作数的位宽（有符号数执行符号位扩展）。`
        },
        {
          type: "theorem",
          labelEn: "Concept 14.2 — Standard Bit-Manipulation Idioms & Portable Masks",
          labelZh: "核心概念 14.2 —— 标志位（Flags）四大标准操作与跨平台可移植掩码",
          contentEn: String.raw`<p>Using <code>1U &lt;&lt; n</code> creates a mask with only bit $n$ set to <code>1</code> (where bit $0$ is the least significant bit):</p>
          <ul>
            <li><strong>Set bit $n$ (turn ON):</strong> <code>flags |= (1U &lt;&lt; n);</code></li>
            <li><strong>Clear bit $n$ (turn OFF):</strong> <code>flags &amp;= ~(1U &lt;&lt; n);</code></li>
            <li><strong>Toggle bit $n$ (flip):</strong> <code>flags ^= (1U &lt;&lt; n);</code></li>
            <li><strong>Test bit $n$ (check if ON):</strong> <code>if ((flags &amp; (1U &lt;&lt; n)) != 0)</code></li>
          </ul>
          <p><strong>Why is <code>op1 &amp;= ~07U;</code> portable across 16-bit, 32-bit, and 64-bit machines?</strong> Because octal <code>07</code> has <code>1</code>s in the lowest 3 bits and <code>0</code>s in all upper bits. Applying <code>~07U</code> automatically flips all upper bits to <code>1</code>s regardless of integer bit-width (equivalent to <code>0177770</code> on 16-bit and <code>037777777770</code> on 32-bit!), clearing the last 3 bits portably. Similarly, <code>~0U</code> produces an unsigned integer of all <code>1</code> bits on any architecture.</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;
#define READ    (1 &lt;&lt; 0)   /* 0b00000001 = 1 */
#define WRITE   (1 &lt;&lt; 1)   /* 0b00000010 = 2 */
#define EXECUTE (1 &lt;&lt; 2)   /* 0b00000100 = 4 */

int main(void) {
    unsigned flags = 0;
    flags |= READ | WRITE;          /* Set READ and WRITE (flags = 3) */
    if (flags &amp; READ)  printf("r");
    if (flags &amp; WRITE) printf("w");
    flags &amp;= ~WRITE;                /* Clear WRITE (flags = 1)        */
    printf("\nAfter clearing WRITE: %s\n",
           (flags &amp; WRITE) ? "w still set" : "WRITE cleared");
    return 0;
}</pre><p><strong>Shift limits:</strong> require <code>0&lt;=n&lt;sizeof(unsigned int)*CHAR_BIT</code>. A negative or excessive shift count is undefined behavior; use unsigned operands for masks. Before C23, right-shifting a negative signed integer is implementation-defined.</p>`,
          contentZh: String.raw`<p>利用 <code>1U &lt;&lt; n</code> 可以生成仅第 $n$ 位为 <code>1</code>（最低位为第 0 位）、其余全为 <code>0</code> 的位掩码：</p>
          <ul>
            <li><strong>将第 $n$ 位置 1（Set）：</strong> <code>flags |= (1U &lt;&lt; n);</code></li>
            <li><strong>将第 $n$ 位清 0（Clear）：</strong> <code>flags &amp;= ~(1U &lt;&lt; n);</code></li>
            <li><strong>将第 $n$ 位翻转（Toggle）：</strong> <code>flags ^= (1U &lt;&lt; n);</code></li>
            <li><strong>检测第 $n$ 位是否为 1（Test）：</strong> <code>if ((flags &amp; (1U &lt;&lt; n)) != 0)</code></li>
          </ul>
          <p><strong>为什么 <code>op1 &amp;= ~07U;</code> 具有跨平台可移植性（PPT 14.2 重点）？</strong> 八进制常量 <code>07</code> 的最低 3 位为 <code>111₂</code>，高位全为 <code>0</code>。取反后 <code>~07U</code> 的最低 3 位变为 <code>000₂</code>，而无论机器的 <code>int</code> 是 16 位、32 位还是 64 位，所有高位都会自动变为 <code>1</code>！同理，<code>~0U</code> 在任何字长的机器上都能生成全 <code>1</code> 的无符号掩码。</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;
#define READ    (1 &lt;&lt; 0)   /* 0b00000001 = 1 */
#define WRITE   (1 &lt;&lt; 1)   /* 0b00000010 = 2 */
#define EXECUTE (1 &lt;&lt; 2)   /* 0b00000100 = 4 */

int main(void) {
    unsigned flags = 0;
    flags |= READ | WRITE;          /* 同时开启读和写权限 (flags = 3) */
    if (flags &amp; READ)  printf("r");
    if (flags &amp; WRITE) printf("w");
    flags &amp;= ~WRITE;                /* 清除写权限 (flags = 1)         */
    printf("\nAfter clearing WRITE: %s\n",
           (flags &amp; WRITE) ? "w still set" : "WRITE cleared");
    return 0;
}</pre><p><strong>移位范围：</strong>要求 <code>0&lt;=n&lt;sizeof(unsigned int)*CHAR_BIT</code>。移位数量为负或不小于类型位宽属于未定义行为；掩码宜使用无符号操作数。在 C23 之前，负有符号数右移的结果由实现定义。</p>`
        }
      ]
    },
    {
      id: "14.2",
      titleEn: "14.2 Additional Features: typedef, enum, Conditional ?:, and goto",
      titleZh: "14.2 其他语言特性：typedef、enum 枚举、三目运算符 ?: 与 goto",
      intuition: {
        en: String.raw`<p>Chapter 14 groups four syntax features that make C code cleaner and more expressive:</p>
        <ul>
          <li><code>typedef</code> gives a human-friendly alias to complex types (like structs, arrays, or pointers).</li>
          <li><code>enum</code> replaces magic numbers with self-documenting symbolic integer constants.</li>
          <li><code>?:</code> (the only ternary operator in C) condenses simple <code>if-else</code> value assignments into a single expression.</li>
          <li><code>goto</code> jumps unconditionally to a label in the same function—almost never needed in structured C except occasionally for jumping to a unified cleanup/error block.</li>
        </ul>`,
        zh: String.raw`<p>本节归纳了四个提升代码可读性与表达力的 C 语言特性：</p>
        <ul>
          <li><code>typedef</code> 为复杂数据类型（如结构体、定长数组、指针）起一个简洁直观的同义别名。</li>
          <li><code>enum</code>（枚举）将一组相关的整型常量赋予具名符号，彻底告别含义不明的“魔术数字（Magic Numbers）”。</li>
          <li><code>?:</code>（C 语言唯一的三目运算符）将简单的 <code>if-else</code> 赋值浓缩为一行条件表达式。</li>
          <li><code>goto</code> 提供函数内的无条件跳转——在结构化程序设计中应极力避免，仅在极少数多层循环跳出或统一错误处理时偶有使用。</li>
        </ul>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 14.3 — typedef Statements vs. #define",
          labelZh: "核心概念 14.3 —— typedef 类型别名声明及其与 #define 的本质区别",
          contentEn: String.raw`<p><code>typedef</code> creates a synonym (alias) for an existing C data type—it does <strong>not</strong> create a new type, and it is processed by the <strong>compiler</strong> (whereas <code>#define</code> is processed by the <strong>preprocessor</strong>):</p>
          <pre class="code-snippet">/* 1. Simple scalar alias */
typedef double REAL;
REAL val = 3.14;              /* Equivalent to: double val = 3.14; */

/* 2. Array type alias (Bronson PPT Ch14) */
typedef int ARRAY[100];
ARRAY first, second;          /* Equivalent to: int first[100], second[100]; */

/* 3. Structure type alias */
typedef struct {
    char name[20];
    int  idNum;
} empRecord;
empRecord employee[75];       /* Declares array of 75 structures */</pre>`,
          contentZh: String.raw`<p><code>typedef</code> 为已有数据类型建立同义词（别名）。注意它<strong>并不创造新数据类型</strong>，且由<strong>编译器（Compiler）</strong>进行语义解析（而 <code>#define</code> 仅由预处理器做机械文本替换）：</p>
          <pre class="code-snippet">/* 1. 基本类型别名 */
typedef double REAL;
REAL val = 3.14;              /* 等价于: double val = 3.14; */

/* 2. 数组类型别名（PPT Ch14 经典考法！） */
typedef int ARRAY[100];
ARRAY first, second;          /* 等价于: int first[100], second[100]; */

/* 3. 结构体类型别名 */
typedef struct {
    char name[20];
    int  idNum;
} empRecord;
empRecord employee[75];       /* 直接用 empRecord 定义含 75 个结构体的数组 */</pre>`,
          noteEn: String.raw`<strong>Classic Trap — <code>typedef</code> vs. <code>#define</code> with Pointers:</strong>
          <br>If <code>typedef char *StringPtr;</code> then <code>StringPtr a, b;</code> declares <strong>both</strong> <code>a</code> and <code>b</code> as <code>char *</code>.
          <br>If <code>#define StringMacro char *</code> then <code>StringMacro a, b;</code> expands to <code>char *a, b;</code> where <code>a</code> is a pointer (<code>char *</code>) but <code>b</code> is just a plain <code>char</code>!`,
          noteZh: String.raw`<strong>必考陷阱 —— 指针类型上 <code>typedef</code> 与 <code>#define</code> 的天壤之别：</strong>
          <br>若写 <code>typedef char *StringPtr;</code>，则 <code>StringPtr a, b;</code> 中 <code>a</code> 和 <code>b</code> <strong>都是</strong> <code>char *</code> 指针！
          <br>若写 <code>#define StringMacro char *</code>，则 <code>StringMacro a, b;</code> 经文本替换后变成 <code>char *a, b;</code>，其中只有 <code>a</code> 是指针，而 <code>b</code> 变成了普通 <code>char</code> 变量！`
        },
        {
          type: "definition",
          labelEn: "Concept 14.4 — Enumerated Constants (enum), Conditional ?: & goto",
          labelZh: "核心概念 14.4 —— 枚举常量（enum）、条件表达式（?:）与 goto 语句",
          contentEn: String.raw`<ul>
            <li><strong>Enumerated Constants (<code>enum</code>):</strong> Equates a list of unique identifiers to integer constants. By default, values start at <code>0</code> and increment by <code>1</code>, unless explicitly overridden:
            <pre class="code-snippet">enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }; /* 0, 1, 2, 3, 4, 5, 6 */
enum { Mon = 1, Tue, Wed, Thr, Fri = 10, Sat, Sun }; /* 1, 2, 3, 4, 10, 11, 12 */
enum esc { BELL = '\a', BACKSPACE = '\b', NEWLINE = '\n', TAB = '\t' };</pre>
            <em>Why prefer <code>enum</code> over <code>#define</code>?</em> An <code>enum</code> can be used as the type of a variable or function parameter (<code>void schedule(enum Day d)</code>), is scoped, and its symbolic names are visible in a debugger! (Note: two different enum constants in the same enum <em>may</em> be assigned the same integer value, though each identifier name must be unique.)</li>
            <li><strong>Conditional Operator (<code>?:</code>):</strong> The only <strong>ternary</strong> (3-operand) operator in C:
            <pre class="code-snippet">rate   = (hours &gt; 40) ? 0.045 : 0.02;
maxVal = (a &gt; b) ? a : b;</pre></li>
            <li><strong>The <code>goto</code> Statement:</strong> Transfers control unconditionally to a labeled statement (<code>goto err; ... err: printf("Error");</code>). In structured programming, <code>goto</code> is never theoretically required and generally discouraged because it obscures control flow.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>枚举常量（<code>enum</code>）：</strong> 将一组唯一标识符关联为整型常量。默认从 <code>0</code> 开始依次递增 <code>1</code>；若为某项显式指定整数值，后续未指定项从该值继续递增 <code>1</code>：
            <pre class="code-snippet">enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }; /* 0, 1, 2, 3, 4, 5, 6 */
enum { Mon = 1, Tue, Wed, Thr, Fri = 10, Sat, Sun }; /* 1, 2, 3, 4, 10, 11, 12 */
enum esc { BELL = '\a', BACKSPACE = '\b', NEWLINE = '\n', TAB = '\t' };</pre>
            <em>思考题：为什么优先选 <code>enum</code> 而不是一串 <code>#define</code>？</em> <code>enum</code> 可以作为函数形参或变量的类型（如 <code>enum Day today = WED;</code>），由编译器自动编号，且在调试器（GDB）中能直接看到符号名 <code>WED</code> 而非干巴巴的数字 <code>2</code>！（注：同一个枚举中不同标识符不能重名，但允许赋予相同的整数值。）</li>
            <li><strong>条件表达式（三目运算符 <code>?:</code>）：</strong> C 语言中唯一的<strong>三元运算符</strong>，语法为 <code>expr1 ? expr2 : expr3</code>：
            <pre class="code-snippet">rate   = (hours &gt; 40) ? 0.045 : 0.02;
maxVal = (a &gt; b) ? a : b;</pre></li>
            <li><strong><code>goto</code> 语句：</strong> <code>goto label;</code> 无条件跳转到同一函数内的标号 <code>label:</code> 处。理论上任何程序都无需使用 <code>goto</code>，滥用会破坏结构化控制流（面条代码）。</li>
          </ul>`
        }
      ]
    },
    {
      id: "14.3",
      titleEn: "14.3 The Preprocessor, Parameterized Macros & Conditional Compilation",
      titleZh: "14.3 预处理器、带参宏（Macros）与条件编译",
      intuition: {
        en: String.raw`<p>The C preprocessor runs <strong>before</strong> the compiler ever sees your code. It has no concept of C types, precedence rules, or function calls—it simply performs blind find-and-replace on tokens!</p>
        <p>This avoids function-call overhead at the call site and works across multiple arithmetic types, but creates two notorious traps: <strong>missing parentheses</strong> around macro arguments, and <strong>side effects evaluated multiple times</strong> (like <code>SQUARE(i++)</code>).</p>`,
        zh: String.raw`<p>C 预处理器在编译器真正介入<strong>之前</strong>运行。它根本不懂 C 语言的数据类型、运算符优先级或函数调用栈——它只是一个纯粹的<strong>预处理记号（token）查找与替换机器</strong>！</p>
        <p>这使得带参宏在调用处没有函数调用与返回的压栈开销，又能作用于多种算术类型（<code>int</code>、<code>double</code> 皆可），但也埋下了两大著名考场地雷：<strong>宏参数漏加括号引发的优先级错乱</strong>，以及<strong>自增/自减参数被重复求值的副作用</strong>（如 <code>SQUARE(i++)</code>）。</p>`
      },
      concepts: [
        {
          type: "warning",
          labelEn: "Concept 14.5 — Parameterized Macros, The Parentheses Trap & Stringizing (#x)",
          labelZh: "核心概念 14.5 —— 带参宏的括号陷阱、字符串化运算符 #x 与宏 vs 函数对比",
          contentEn: String.raw`<p><strong>1. The Parentheses Trap:</strong> Suppose we write a naive macro for squaring a number:</p>
          <pre class="code-snippet">#define BAD_SQUARE(x)  x * x
#define HALF_SQUARE(x) (x) * (x)
#define SAFE_SQUARE(x) ((x) * (x))</pre>
          <ul>
            <li><code>BAD_SQUARE(num1 + num2)</code> expands to <code>num1 + num2 * num1 + num2</code> (multiplication happens before addition!).</li>
            <li><code>100 / HALF_SQUARE(2)</code> expands to <code>100 / (2) * (2)</code> = <code>50 * 2 = 100</code> instead of <code>100 / 4 = 25</code> because outer parentheses are missing!</li>
            <li><strong>Golden Rule:</strong> Always parenthesize <em>every</em> parameter occurrence AND the <em>entire</em> replacement expression: <code>#define SAFE_SQUARE(x) ((x) * (x))</code>. Even then, never pass expressions with side effects like <code>SAFE_SQUARE(i++)</code>, which expands to <code>((i++) * (i++))</code> (increments <code>i</code> twice and has undefined behavior!). Prefer <code>static inline</code> functions in modern C when possible.</li>
          </ul>
          <p><strong>2. The Stringizing Operator (<code>#x</code>, Lab Sheet 14-3):</strong> Inside a macro definition, prefixing a parameter name with <code>#</code> converts the actual argument token sequence into a double-quoted string literal:</p>
          <pre class="code-snippet">#define PrintExpr(x) (printf("%s = %d\n", #x, (x)))

PrintExpr(2+2); /* Expands to: (printf("%s = %d\n", "2+2", (2+2))); */
                /* Output:     2+2 = 4                              */</pre>
          <p><strong>3. Macros vs. Functions (Bronson PPT Ch14):</strong></p>
          <ul>
            <li><strong>Macro Advantage:</strong> Textual expansion avoids a function call at that site, but modern compilers can also inline functions, so a macro is not guaranteed faster. Operands must still support the expanded operations.</li>
            <li><strong>Macro Disadvantage:</strong> Increases program memory size (code bloat) when used repeatedly, because the full macro text is duplicated at every call site, whereas a function is stored in memory only once.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>1. 带参宏的双重括号陷阱：</strong> 对比以下三种求平方宏的展开结果：</p>
          <pre class="code-snippet">#define BAD_SQUARE(x)  x * x
#define HALF_SQUARE(x) (x) * (x)
#define SAFE_SQUARE(x) ((x) * (x))</pre>
          <ul>
            <li>若调用 <code>BAD_SQUARE(3 + 4)</code>，文本替换为 <code>3 + 4 * 3 + 4</code> = $3 + 12 + 4 = 19 \neq 49$（乘号优先级高于加号！）。</li>
            <li>若调用 <code>36 / HALF_SQUARE(3 + 3)</code>，替换为 <code>36 / (3 + 3) * (3 + 3)</code> = $36 / 6 \times 6 = 36 \neq 1$（缺少最外层括号！）。</li>
            <li><strong>黄金法则：</strong> 每个形参 <code>(x)</code> 和整个宏体最外层 <code>((x) * (x))</code> 都必须加括号！此外，绝不要向多处出现形参的宏传入带副作用的表达式（如 <code>SAFE_SQUARE(i++)</code> 会展开为 <code>((i++) * (i++))</code>，导致自增两次！）。</li>
          </ul>
          <p><strong>2. 字符串化运算符 <code>#x</code>（实验 14 题 14-3 重点）：</strong> 在带参宏替换体中，在形参前加单井号 <code>#x</code>，预处理器会将传入的实参表达式原样转换为带双引号的字符串字面量：</p>
          <pre class="code-snippet">#define PrintExpr(x) (printf("%s = %d\n", #x, (x)))

PrintExpr(2+2); /* 预处理展开为: (printf("%s = %d\n", "2+2", (2+2))); */
                /* 运行输出结果: 2+2 = 4                              */</pre>
          <p><strong>3. 宏与函数的优缺点对比（PPT Ch14）：</strong></p>
          <ul>
            <li><strong>宏的优点：</strong> 文本展开避免该处函数调用，但编译器也能内联函数，因此宏不保证更快；实参仍须支持展开后的运算。</li>
            <li><strong>宏的缺点：</strong> 每次调用都会将宏体代码完整复制一份插入源程序中，频繁使用会显著增加目标程序的内存体积；而函数在内存中只存储一份。</li>
          </ul>`
        },
        {
          type: "definition",
          labelEn: "Concept 14.6 — Conditional Compilation & Header Guards (#ifndef / #ifdef / #endif)",
          labelZh: "核心概念 14.6 —— 条件编译指令与头文件防卫式声明（Header Guards）",
          contentEn: String.raw`<p>Conditional directives (<code>#ifdef</code>, <code>#ifndef</code>, <code>#if</code>, <code>#else</code>, <code>#elif</code>, <code>#endif</code>) selectively include or exclude blocks of source code before compilation. Their #1 use is <strong>Header Guards</strong>, which prevent a header file's declarations from being included multiple times in the same translation unit:</p>
          <pre class="code-snippet">/* Inside util.h */
#ifndef UTIL_H
#define UTIL_H

int add(int a, int b);

#endif /* UTIL_H */</pre>`,
          contentZh: String.raw`<p>条件编译指令（<code>#ifdef</code>、<code>#ifndef</code>、<code>#if</code>、<code>#else</code>、<code>#endif</code>）允许根据宏是否定义来决定是否编译某段代码。最核心的应用是<strong>头文件卫士（Header Guards）</strong>，防止同一个头文件在一个编译单元中被重复包含导致重定义错误：</p>
          <pre class="code-snippet">/* util.h 头文件标准结构 */
#ifndef UTIL_H
#define UTIL_H

int add(int a, int b);

#endif /* UTIL_H */</pre>`,
          noteEn: String.raw`Header guard macro names conventionally use the file name in UPPER_CASE with underscores (<code>UTIL_H</code>) to avoid colliding with normal identifiers. Modern compilers also support <code>#pragma once</code> at the top of a header, which is shorter and avoids macro name collisions, whereas <code>#ifndef</code> is 100% portable across all ISO C standards.`,
          noteZh: String.raw`思考题解答：为什么头文件卫士通常使用全大写文件名加下划线（如 <code>UTIL_H</code>）？为了遵循宏命名规范并避免与变量名冲突。<code>#pragma once</code> 更简短且不会发生宏名冲突，但属于编译器扩展；而 <code>#ifndef</code> 则是 100% 符合所有 ANSI/ISO C 标准的可移植写法。`
        }
      ]
    },
    {
      id: "14.4",
      titleEn: "14.4 Command-Line Arguments (argc and argv)",
      titleZh: "14.4 命令行参数（argc 与 argv）及常见错误",
      intuition: {
        en: String.raw`<p>When you run a command in a terminal like <code>gcc -Wall hello.c -o hello</code> or <code>pgm14.3 three blind mice</code>, how does the C program read those words typed on the command line? Through the two standardized parameters of <code>main</code>: <code>int argc</code> (argument counter) and <code>char *argv[]</code> (argument values)!</p>`,
        zh: String.raw`<p>当我们在终端输入命令 <code>cp src.txt dest.txt</code> 或 <code>pgm14.3 three blind mice</code> 时，C 程序是如何获取到命令行上敲入的这些单词的？答案就是给 <code>main()</code> 函数加上两个标准形参：<code>int argc</code>（参数个数计数器）和 <code>char *argv[]</code>（参数字符串指针数组）！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 14.7 — Memory Layout of argc and argv (Program 14.3)",
          labelZh: "核心概念 14.7 —— argc 与 argv 的内存布局剖析（教材程序 14.3）",
          contentEn: String.raw`<p>The signature of <code>main</code> accepting command-line arguments is:</p>
          <pre class="code-snippet">int main(int argc, char *argv[])   /* or equivalently: int main(int argc, char **argv) */</pre>
          <ul>
            <li><code>argc</code> is the host-supplied argument count. Usually it includes a program name, but the C standard guarantees only <code>argc&gt;=0</code>. Shell quoting can make one argument contain spaces.</li>
            <li><code>argv</code> (<strong>arg</strong>ument <strong>v</strong>alues): An array of <code>char *</code> pointers where:
              <ul>
                <li>When <code>argc&gt;0</code>, <code>argv[0]</code> points to the program-name string (or an empty string if unavailable) (e.g., <code>"pgm14.3"</code>).</li>
                <li><code>argv[1]</code> through <code>argv[argc - 1]</code> point to each command-line argument string.</li>
                <li><code>argv[argc]</code> is guaranteed by the C standard to be a <code>NULL</code> pointer.</li>
              </ul>
            </li>
          </ul>
          <p><strong>Bronson Program 14.3 Trace:</strong> Running <code>pgm14.3 three blind mice</code> sets <code>argc = 4</code>:</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(int argc, char *argv[]) {
    printf("The number of items on the command line is %d\n\n", argc);
    for (int i = 0; i &lt; argc; i++) {
        printf("The address stored in argv[%d] is %p\n", i, (void *)argv[i]);
        printf("The string pointed to is \"%s\" (first char: '%c')\n",
               argv[i], *argv[i]);
    }
    return 0;
}</pre>`,
          contentZh: String.raw`<p>接收命令行参数的 <code>main</code> 函数标准签名如下：</p>
          <pre class="code-snippet">int main(int argc, char *argv[])   /* 完全等价于: int main(int argc, char **argv) */</pre>
          <ul>
            <li><code>argc</code>（参数计数器）：命令行上以空白符分隔的单词总数，<strong>包含程序名本身</strong>（通常含程序名，但标准只保证 argc&gt;=0）。</li>
            <li><code>argv</code>（参数值指针数组）：每个元素都是一个指向以 <code>'\0'</code> 结尾的字符串首字符的指针 <code>char *</code>：
              <ul>
                <li><code>argv[0]</code> 指向程序名字符串（如 <code>"pgm14.3"</code>，首字符 <code>*argv[0]</code> 为 <code>'p'</code>）。</li>
                <li><code>argv[1]</code> 到 <code>argv[argc - 1]</code> 依次指向各个参数字符串（如 <code>"three"</code>、<code>"blind"</code>、<code>"mice"</code>）。</li>
                <li><code>argv[argc]</code> 被 C 标准保证恒为 <code>NULL</code>。</li>
              </ul>
            </li>
          </ul>
          <p><strong>教材程序 14.3 运行追踪：</strong> 在命令行执行 <code>pgm14.3 three blind mice</code> 时，<code>argc = 4</code>，<code>*argv[0]..*argv[3]</code> 解引用得到的首字符依次为 <code>'p'</code>、<code>'t'</code>、<code>'b'</code>、<code>'m'</code>：</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(int argc, char *argv[]) {
    printf("The number of items on the command line is %d\n\n", argc);
    for (int i = 0; i &lt; argc; i++) {
        printf("The address stored in argv[%d] is %p\n", i, (void *)argv[i]);
        printf("The string pointed to is \"%s\" (first char: '%c')\n",
               argv[i], *argv[i]);
    }
    return 0;
}</pre><p>argc&gt;0 时才可访问 argv[0]；程序名不可用时该字符串可为空。命令行参数也可通过 shell 引号包含空格。</p>`,
          noteEn: String.raw`<strong>Common Programming Errors (Bronson Ch 14):</strong> (1) Forgetting that every command-line argument <code>argv[i]</code> is passed as a <strong>string</strong> (<code>char *</code>), even if the user typed digits like <code>pgm 42</code>—you must use <code>atoi(argv[1])</code> or <code>strtol()</code> to convert it to an <code>int</code>! (2) Confusing relational operators <code>&gt;</code> and <code>&lt;</code> with shift operators <code>&gt;&gt;</code> and <code>&lt;&lt;</code>; (3) Confusing bitwise <code>&amp;</code>, <code>|</code> with logical <code>&amp;&amp;</code>, <code>||</code>.`,
          noteZh: String.raw`<strong>第十四章常见编程错误（PPT Ch14）：</strong> ① 忘记传给 <code>main()</code> 的每一个命令行参数 <code>argv[i]</code> 都是<strong>字符串（<code>char *</code>）</strong>——即便用户在命令行输入数字 <code>pgm 42</code>，<code>argv[1]</code> 也是字符串 <code>"42"</code>，必须调用 <code>atoi(argv[1])</code> 或 <code>sscanf</code> 才能转为整数！② 把关系运算符 <code>&gt;</code>、<code>&lt;</code> 与移位运算符 <code>&gt;&gt;</code>、<code>&lt;&lt;</code> 混淆；③ 把按位运算符 <code>&amp;</code>、<code>|</code> 与逻辑运算符 <code>&amp;&amp;</code>、<code>||</code> 混淆。`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "lec-14-1",
      sourceEn: "Lab Sheet 14 — Title 14-1 (Using typedef with struct professor)",
      sourceZh: "实验 14 题 14-1（使用 typedef 为 struct professor 定义类型别名 prof）",
      questionEn: String.raw`<p>In Lab Title 14-1, we define a structure representing a professor and alias it using <code>typedef</code>:</p>
      <pre class="code-snippet">typedef struct professor {
    char p_name[50];
    int  p_sal;
} prof;</pre>
      <p>Write a complete C program that uses the alias <code>prof</code> to declare a variable <code>p1</code>, reads the professor's name and salary from the user, and displays them.</p>`,
      questionZh: String.raw`<p>在实验题 14-1 中，我们使用 <code>typedef</code> 为教授结构体定义别名 <code>prof</code>：</p>
      <pre class="code-snippet">typedef struct professor {
    char p_name[50];
    int  p_sal;
} prof;</pre>
      <p>编写完整的 C 程序，直接使用别名 <code>prof</code> 声明结构体变量 <code>p1</code>，从键盘读入教授姓名与薪水并打印输出。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct professor {
    char p_name[50];
    int  p_sal;
} prof;

int main(void) {
    /* Using typedef alias 'prof' instead of 'struct professor' */
    prof p1;
    printf("Enter any Professor's Name:\n");
    scanf("%49s", p1.p_name);
    printf("Enter the Professor's Salary:\n");
    scanf("%d", &amp;p1.p_sal);

    printf("Professor's Name: %s\n", p1.p_name);
    printf("Professor's Salary: %d\n", p1.p_sal);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct professor {
    char p_name[50];
    int  p_sal;
} prof;

int main(void) {
    /* 直接使用 typedef 别名 prof 声明变量，无需再写 struct 关键字 */
    prof p1;
    printf("Enter any Professor's Name:\n");
    scanf("%49s", p1.p_name);
    printf("Enter the Professor's Salary:\n");
    scanf("%d", &amp;p1.p_sal);

    printf("Professor's Name: %s\n", p1.p_name);
    printf("Professor's Salary: %d\n", p1.p_sal);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Both <code>prof p1;</code> and <code>struct professor p1;</code> are valid when the struct tag <code>professor</code> is included in the <code>typedef</code> declaration.`,
      keyPointZh: String.raw`当 <code>typedef</code> 中同时保留了结构体标签名 <code>professor</code> 与尾部别名 <code>prof</code> 时，声明变量写 <code>prof p1;</code> 或 <code>struct professor p1;</code> 均合法。`
    },
    {
      id: "lec-14-2",
      sourceEn: "Lab Sheet 14 — Title 14-2 (All 6 Bitwise Operators on a = 60 and b = 13)",
      sourceZh: "实验 14 题 14-2（对 a = 60 与 b = 13 执行全部 6 种位运算的逐位推导）",
      questionEn: String.raw`<p>Given <code>int a = 60;</code> (<code>0011 1100</code> in 8-bit binary) and <code>int b = 13;</code> (<code>0000 1101</code> in 8-bit binary) on a 32-bit two’s-complement int system, compute by hand the exact decimal and 8-bit binary values printed by <code>printf("%d\n", c)</code> for:</p>
      <p>(1) <code>c = a &amp; b</code> &nbsp;&nbsp; (2) <code>c = a | b</code> &nbsp;&nbsp; (3) <code>c = a ^ b</code> &nbsp;&nbsp; (4) <code>c = ~a</code> &nbsp;&nbsp; (5) <code>c = a &lt;&lt; 2</code> &nbsp;&nbsp; (6) <code>c = a &gt;&gt; 2</code></p>`,
      questionZh: String.raw`<p>假设 int 为 32 位二进制补码，将实验题 14-2 改为有符号变量，设 <code>int a = 60;</code>（8 位二进制为 <code>0011 1100</code>），<code>int b = 13;</code>（8 位二进制为 <code>0000 1101</code>）。请手算将下列结果赋给 <code>int c</code> 并用 <code>printf("%d\n", c)</code> 打印时的二进制位模式与十进制输出：</p>
      <p>(1) <code>c = a &amp; b</code> &nbsp;&nbsp; (2) <code>c = a | b</code> &nbsp;&nbsp; (3) <code>c = a ^ b</code> &nbsp;&nbsp; (4) <code>c = ~a</code> &nbsp;&nbsp; (5) <code>c = a &lt;&lt; 2</code> &nbsp;&nbsp; (6) <code>c = a &gt;&gt; 2</code></p>`,
      solutionEn: String.raw`<pre class="code-snippet">  a = 60        = 0011 1100
  b = 13        = 0000 1101
-----------------------------------------
1. a &amp; b        = 0000 1100 = 8 + 4                   =  12
2. a | b        = 0011 1101 = 32 + 16 + 8 + 4 + 1     =  61
3. a ^ b        = 0011 0001 = 32 + 16 + 1             =  49
4. ~a           = 1100 0011 (with upper bits all 1s)  = -61 (since ~x = -(x + 1))
5. a &lt;&lt; 2       = 1111 0000 = 60 * 4                  = 240
6. a &gt;&gt; 2       = 0000 1111 = 60 / 4                  =  15</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">  a = 60        = 0011 1100
  b = 13        = 0000 1101
-----------------------------------------
1. a &amp; b        = 0000 1100 = 8 + 4                   =  12
2. a | b        = 0011 1101 = 32 + 16 + 8 + 4 + 1     =  61
3. a ^ b        = 0011 0001 = 32 + 16 + 1             =  49
4. ~a           = 1100 0011 (高 24 位也全变成 1)      = -61 (由补码公式 ~x = -(x + 1))
5. a &lt;&lt; 2       = 1111 0000 = 60 * 2^2                = 240
6. a &gt;&gt; 2       = 0000 1111 = 60 / 2^2                =  15</pre>`,
      keyPointEn: String.raw`Memorize the two's complement shortcut: for a two’s-complement signed integer $x$ where $x+1$ is representable, the bitwise NOT <code>~x</code> viewed as a signed two's complement integer always equals <code>-(x + 1)</code>; unsigned <code>~x</code> is instead <code>UINT_MAX-x</code>. Thus <code>~60 == -61</code> and <code>~0 == -1</code>.`,
      keyPointZh: String.raw`考场秒杀公式：在二进制补码（Two's Complement）系统中，对有符号整数 $x$（要求 $x+1$ 可表示） 按位取反并按有符号十进制打印，恒有 <strong><code>~x = -(x + 1)</code></strong>！因此 <code>~60 = -61</code>，<code>~0 = -1</code>，无符号数则为 UINT_MAX-x，不能直接套用有符号十进制结果。`
    },
    {
      id: "lec-14-3",
      sourceEn: "Lab Sheet 14 — Title 14-3 (Stringizing Macro #define PrintExpr(x))",
      sourceZh: "实验 14 题 14-3（带参宏中的字符串化运算符 #x：PrintExpr(2+2)）",
      questionEn: String.raw`<p>Trace the preprocessor expansion and exact output of Lab Title 14-3:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#define PrintExpr(x) (printf("%s = %d\n", #x, (x)))

int main(void) {
    PrintExpr(2+2);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>写出实验题 14-3 的预处理展开结果与运行输出：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#define PrintExpr(x) (printf("%s = %d\n", #x, (x)))

int main(void) {
    PrintExpr(2+2);
    return 0;
}</pre>`,
      solutionEn: String.raw`<p><strong>Preprocessor Expansion:</strong> In <code>PrintExpr(2+2)</code>, the stringizing operator <code>#x</code> turns the raw argument text <code>2+2</code> into the string literal <code>"2+2"</code>, while <code>(x)</code> expands to the arithmetic expression <code>(2+2)</code>:</p>
      <pre class="code-snippet">(printf("%s = %d\n", "2+2", (2+2)));</pre>
      <p><strong>Exact Output:</strong></p>
      <pre class="code-snippet">2+2 = 4</pre>`,
      solutionZh: String.raw`<p><strong>预处理器展开过程：</strong> 在 <code>PrintExpr(2+2)</code> 中，<code>#x</code> 将实参字面文本 <code>2+2</code> 转换为字符串常量 <code>"2+2"</code>（对应 <code>%s</code>），而后面的 <code>(x)</code> 展开为算术表达式 <code>(2+2)</code>（计算出整数 <code>4</code> 对应 <code>%d</code>）：</p>
      <pre class="code-snippet">(printf("%s = %d\n", "2+2", (2+2)));</pre>
      <p><strong>程序运行输出：</strong></p>
      <pre class="code-snippet">2+2 = 4</pre>`,
      keyPointEn: String.raw`The <code>#</code> stringizing operator is widely used in debugging and assertion macros (like <code>assert(expr)</code>) so that a program can print both the source-code expression text and its evaluated result!`,
      keyPointZh: String.raw`字符串化运算符 <code>#</code> 是编写调试打印宏与断言宏（如标准库 <code>assert(expr)</code>）的核心利器，能同时打印出源代码中的表达式文本及其计算结果。`
    },
    {
      id: "lec-14-4",
      sourceEn: "Bronson Program 14.3 Extension — Command-Line Integer Calculator",
      sourceZh: "教材程序 14.3 拓展 —— 命令行整数加法/乘法计算器（argc, argv 与 atoi）",
      questionEn: String.raw`<p>Write a complete C program <code>calc.c</code> that accepts two integers on the command line (e.g., <code>./calc 15 27</code>) and prints their sum and product. If the user does not provide exactly two arguments after the program name, print a usage message showing <code>argv[0]</code> and return <code>1</code>.</p>`,
      questionZh: String.raw`<p>编写完整 C 程序 <code>calc.c</code>，从命令行接收两个整数参数（例如运行 <code>./calc 15 27</code>），打印它们的和与积。若用户在程序名后提供的参数个数不等于 2，则打印包含 <code>argv[0]</code> 的用法提示并返回 <code>1</code>。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt; /* For atoi() */

int main(int argc, char *argv[]) {
    if (argc != 3) { /* argv[0] is program name, argv[1] &amp; argv[2] are numbers */
        printf("Usage: %s &lt;num1&gt; &lt;num2&gt;\n", argv[0]);
        return 1;
    }
    int a = atoi(argv[1]);
    int b = atoi(argv[2]);
    printf("%d + %d = %d\n", a, b, a + b);
    printf("%d * %d = %d\n", a, b, a * b);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt; /* 提供 atoi() 函数 */

int main(int argc, char *argv[]) {
    if (argc != 3) { /* argv[0] 是程序名，argv[1] 和 argv[2] 是两个数字参数，共 3 项 */
        printf("Usage: %s &lt;num1&gt; &lt;num2&gt;\n", argv[0]);
        return 1;
    }
    int a = atoi(argv[1]);
    int b = atoi(argv[2]);
    printf("%d + %d = %d\n", a, b, a + b);
    printf("%d * %d = %d\n", a, b, a * b);
    return 0;
}</pre>`,
      keyPointEn: String.raw`When a user passes 2 arguments on the command line, <code>argc</code> is <strong>3</strong> (not 2!), because <code>argv[0]</code> is the program name.`,
      keyPointZh: String.raw`考场高频细节：当用户在命令行传入 2 个参数时，<code>argc</code> 的值是 <strong>3</strong>（而不是 2！），因为 <code>argv[0]</code> 占用了程序名本身。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Parameterized Macro Text-Substitution Traps",
      titleZh: "考法一：带参宏展开的“括号缺失”与“自增副作用”大坑",
      freq: "★★★★★",
      descEn: String.raw`Given a macro like <code>#define MUL(a, b) a * b</code> or <code>#define SQR(x) (x) * (x)</code>, exams ask for the exact value of <code>MUL(2 + 3, 4 + 5)</code> or <code>18 / SQR(3)</code>. Never evaluate the arguments first! Write down the <strong>literal text substitution</strong> character-for-character (<code>2 + 3 * 4 + 5 = 19</code>, and <code>18 / (3) * (3) = 18</code>), then apply normal C operator precedence.`,
      descZh: String.raw`必考送分/送命题！给出未加完整括号的宏（如 <code>#define MUL(a, b) a * b</code>），求 <code>MUL(2 + 3, 4 + 5)</code> 的值。做题铁律：<strong>绝不能先算实参 2+3=5！</strong> 必须先原封不动做纯文本替换写成 <code>2 + 3 * 4 + 5</code>，再按乘除先于加减算出 $2 + 12 + 5 = 19$！`
    },
    {
      titleEn: "Pattern 2: Bitwise Arithmetic & Masking Expressions",
      titleZh: "考法二：位运算数值计算与置位/清零/翻转/检测掩码表达式",
      freq: "★★★★★",
      descEn: String.raw`Questions either ask you to evaluate <code>a &amp; b</code>, <code>a | b</code>, <code>a ^ b</code>, <code>~a</code>, <code>a &lt;&lt; k</code>, <code>a &gt;&gt; k</code> (like Lab 14-2 or octal numbers in Programs 14.1–14.2), or ask which C expression clears/sets/toggles bit $k$ of variable <code>x</code>. Remember: set is <code>x |= (1U &lt;&lt; k)</code>, clear is <code>x &amp;= ~(1U &lt;&lt; k)</code>, toggle is <code>x ^= (1U &lt;&lt; k)</code>.`,
      descZh: String.raw`一类题直接考数值计算（如实验 14-2 的十进制/二进制位运算或教材的八进制位运算）；另一类题考位掩码构造：将第 $k$ 位置 1 用 <code>x |= (1U &lt;&lt; k)</code>，清 0 用 <code>x &amp;= ~(1U &lt;&lt; k)</code>，翻转用 <code>x ^= (1U &lt;&lt; k)</code>。`
    },
    {
      titleEn: "Pattern 3: Command-Line Arguments (argc, argv[i], *argv[i])",
      titleZh: "考法三：命令行参数 argc 计数与 argv 二级指针寻址",
      freq: "★★★★☆",
      descEn: String.raw`Given a command line such as <code>pgm14.3 three blind mice</code>, know that <code>argc == 4</code>, <code>argv[2]</code> is the string <code>"blind"</code>, <code>*argv[2]</code> (or <code>argv[2][0]</code>) is the character <code>'b'</code>, and <code>*(argv[2] + 2)</code> (or <code>argv[2][2]</code>) is <code>'i'</code>.`,
      descZh: String.raw`给定命令行如 <code>pgm14.3 three blind mice</code>，不仅要清楚 <code>argc == 4</code>，还要能熟练区分：<code>argv[2]</code> 是字符串 <code>"blind"</code> 的首地址，<code>*argv[2]</code>（即 <code>argv[2][0]</code>）是字符 <code>'b'</code>，而 <code>*(argv[2] + 2)</code>（即 <code>argv[2][2]</code>）是字符 <code>'i'</code>。`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch14-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Section 14.3 — Parameterized Macro Expansion Trap",
      sourceTagZh: "14.3 节 —— 带参宏缺少括号的文本替换计算",
      questionEn: String.raw`<p>What are the exact values of <code>a</code>, <code>b</code>, and <code>c</code> after executing the following C code?</p>
      <pre class="code-snippet">#define SQR1(x) x * x
#define SQR2(x) (x) * (x)
#define SQR3(x) ((x) * (x))

int a = SQR1(2 + 3);
int b = 36 / SQR2(2 + 1);
int c = 36 / SQR3(2 + 1);</pre>`,
      questionZh: String.raw`<p>执行以下 C 代码片段后，整型变量 <code>a</code>、<code>b</code>、<code>c</code> 的精确值分别是多少？</p>
      <pre class="code-snippet">#define SQR1(x) x * x
#define SQR2(x) (x) * (x)
#define SQR3(x) ((x) * (x))

int a = SQR1(2 + 3);
int b = 36 / SQR2(2 + 1);
int c = 36 / SQR3(2 + 1);</pre>`,
      hintEn: String.raw`Expand each macro strictly as text before applying operator precedence! In <code>b</code>, division <code>/</code> and multiplication <code>*</code> have equal precedence and associate left-to-right.`,
      hintZh: String.raw`先严格按纯文本替换展开，再按运算符优先级计算！注意在 <code>b</code> 中，除法 <code>/</code> 与乘法 <code>*</code> 同级，从左往右结合。`,
      answerShortEn: String.raw`a = 11, b = 36, c = 4`,
      answerShortZh: String.raw`a = 11，b = 36，c = 4`,
      solutionEn: String.raw`<ul>
        <li><code>a = 2 + 3 * 2 + 3 = 2 + 6 + 3 = 11</code>.</li>
        <li><code>b = 36 / (2 + 1) * (2 + 1) = (36 / 3) * 3 = 12 * 3 = 36</code>.</li>
        <li><code>c = 36 / ((2 + 1) * (2 + 1)) = 36 / 9 = 4</code>.</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><code>a</code> 展开为 <code>2 + 3 * 2 + 3</code> = $2 + 6 + 3 = 11$。</li>
        <li><code>b</code> 展开为 <code>36 / (2 + 1) * (2 + 1)</code> = $(36 / 3) \times 3 = 12 \times 3 = 36$。</li>
        <li><code>c</code> 展开为 <code>36 / ((2 + 1) * (2 + 1))</code> = $36 / 9 = 4$。</li>
      </ul>`
    },
    {
      id: "c-lang-ch14-q2",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 14.1 & Programs 14.1–14.2 — Bitwise Operations & Octal Masks",
      sourceTagZh: "14.1 节与程序 14.1–14.2 —— 位运算与八进制掩码计算",
      questionEn: String.raw`<p>Evaluate the following bitwise expressions in decimal:</p>
      <p>(i) <code>(19 &amp; 11)</code> &nbsp;&nbsp; (ii) <code>(19 | 11)</code> &nbsp;&nbsp; (iii) <code>(19 ^ 11)</code> &nbsp;&nbsp; (iv) <code>(19 &lt;&lt; 2)</code> &nbsp;&nbsp; (v) <code>(19 &gt;&gt; 2)</code></p>`,
      questionZh: String.raw`<p>计算下列位运算表达式的十进制结果：</p>
      <p>(i) <code>(19 &amp; 11)</code> &nbsp;&nbsp; (ii) <code>(19 | 11)</code> &nbsp;&nbsp; (iii) <code>(19 ^ 11)</code> &nbsp;&nbsp; (iv) <code>(19 &lt;&lt; 2)</code> &nbsp;&nbsp; (v) <code>(19 &gt;&gt; 2)</code></p>`,
      hintEn: String.raw`Write $19 = 16 + 2 + 1 = 00010011_2$ and $11 = 8 + 2 + 1 = 00001011_2$.`,
      hintZh: String.raw`先将十进制写成二进制：$19 = 16 + 2 + 1 = 00010011_2$，$11 = 8 + 2 + 1 = 00001011_2$。`,
      answerShortEn: String.raw`(i) 3, (ii) 27, (iii) 24, (iv) 76, (v) 4`,
      answerShortZh: String.raw`(i) 3，(ii) 27，(iii) 24，(iv) 76，(v) 4`,
      solutionEn: String.raw`<p>Using $19 = 0001\,0011_2$ and $11 = 0000\,1011_2$:</p>
      <ul>
        <li><strong>(i)</strong> <code>19 &amp; 11</code> = $0000\,0011_2 = 2 + 1 = 3$.</li>
        <li><strong>(ii)</strong> <code>19 | 11</code> = $0001\,1011_2 = 16 + 8 + 2 + 1 = 27$.</li>
        <li><strong>(iii)</strong> <code>19 ^ 11</code> = $0001\,1000_2 = 16 + 8 = 24$.</li>
        <li><strong>(iv)</strong> <code>19 &lt;&lt; 2</code> = $19 \times 2^2 = 76$.</li>
        <li><strong>(v)</strong> <code>19 &gt;&gt; 2</code> = $\lfloor 19 / 2^2 \rfloor = 4$.</li>
      </ul>`,
      solutionZh: String.raw`<p>将两数转为二进制：$19 = 0001\,0011_2$，$11 = 0000\,1011_2$：</p>
      <ul>
        <li><strong>(i)</strong> <code>19 &amp; 11</code> = $0000\,0011_2 = 2 + 1 = 3$。</li>
        <li><strong>(ii)</strong> <code>19 | 11</code> = $0001\,1011_2 = 16 + 8 + 2 + 1 = 27$。</li>
        <li><strong>(iii)</strong> <code>19 ^ 11</code> = $0001\,1000_2 = 16 + 8 = 24$（注意恒等式：$(a \mid b) = (a \oplus b) + (a \mathbin{\&amp;} b)$，即 $27 = 24 + 3$）。</li>
        <li><strong>(iv)</strong> <code>19 &lt;&lt; 2</code> = $19 \times 4 = 76$。</li>
        <li><strong>(v)</strong> <code>19 &gt;&gt; 2</code> = $19 / 4 = 4$。</li>
      </ul>`
    },
    {
      id: "c-lang-ch14-q3",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Section 14.1 — Bit Masking Idioms",
      sourceTagZh: "14.1 节 —— 位掩码清零指定位标准写法",
      questionEn: String.raw`<p>Which of the following C statements clears (sets to <code>0</code>) bit 3 (the 4th bit from the right, where bit 0 is the LSB) of an unsigned integer variable <code>flags</code> while leaving all other bits unchanged?</p>
      <ol type="A">
        <li><code>flags &amp;= (1U &lt;&lt; 3);</code></li>
        <li><code>flags |= ~(1U &lt;&lt; 3);</code></li>
        <li><code>flags &amp;= ~(1U &lt;&lt; 3);</code></li>
        <li><code>flags ^= (1U &lt;&lt; 3);</code></li>
      </ol>`,
      questionZh: String.raw`<p>若要将无符号整型变量 <code>flags</code> 的第 3 位（从右往左数第 4 位，最低位为第 0 位）强制<strong>清零（置 0）</strong>，同时保持其余所有位不变，应当使用下列哪条语句？</p>
      <ol type="A">
        <li><code>flags &amp;= (1U &lt;&lt; 3);</code></li>
        <li><code>flags |= ~(1U &lt;&lt; 3);</code></li>
        <li><code>flags &amp;= ~(1U &lt;&lt; 3);</code></li>
        <li><code>flags ^= (1U &lt;&lt; 3);</code></li>
      </ol>`,
      hintEn: String.raw`You need a mask that has a <code>0</code> at bit 3 and <code>1</code>s everywhere else, combined with bitwise AND (<code>&amp;=</code>).`,
      hintZh: String.raw`需要构造一个“仅第 3 位为 0、其余位全为 1”的掩码，再配合按位与（<code>&amp;=</code>）运算。`,
      answerShortEn: String.raw`C: flags &= ~(1U << 3);`,
      answerShortZh: String.raw`C：flags &= ~(1U << 3);`,
      solutionEn: String.raw`<p><strong>C is correct.</strong> <code>(1U &lt;&lt; 3)</code> has a <code>1</code> at bit 3 and <code>0</code>s elsewhere. Negating it with <code>~</code> puts a <code>0</code> at bit 3 and <code>1</code>s everywhere else. ANDing <code>flags</code> with <code>~(1U &lt;&lt; 3)</code> clears bit 3 and preserves all other bits. (Option A clears every bit <em>except</em> bit 3; Option D toggles bit 3.)</p>`,
      solutionZh: String.raw`<p><strong>C 正确。</strong> <code>(1U &lt;&lt; 3)</code> 仅第 3 位为 <code>1</code>，按位取反后 <code>~(1U &lt;&lt; 3)</code> 仅第 3 位为 <code>0</code>、其余所有位均为 <code>1</code>；再执行 <code>&amp;=</code> 即可将第 3 位清零且保留其余位不变。（A 会把除第 3 位以外的所有位清零；D 是翻转第 3 位。）</p>`
    },
    {
      id: "c-lang-ch14-q4",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Section 14.2 — Enumerated Constants (enum) Value Assignment",
      sourceTagZh: "14.2 节 —— 枚举常量（enum）默认与显式赋值计算",
      questionEn: String.raw`<p>Given the enumeration declaration below, what are the integer values of <code>ALPHA</code>, <code>BETA</code>, <code>GAMMA</code>, <code>DELTA</code>, and <code>EPSILON</code>?</p>
      <pre class="code-snippet">enum Greek { ALPHA, BETA = 5, GAMMA, DELTA = -1, EPSILON };</pre>`,
      questionZh: String.raw`<p>给定以下枚举声明，枚举常量 <code>ALPHA</code>、<code>BETA</code>、<code>GAMMA</code>、<code>DELTA</code>、<code>EPSILON</code> 对应的整数值分别是多少？</p>
      <pre class="code-snippet">enum Greek { ALPHA, BETA = 5, GAMMA, DELTA = -1, EPSILON };</pre>`,
      hintEn: String.raw`The first enumerator starts at 0 if unspecified, and each subsequent unspecified enumerator is 1 greater than the previous one.`,
      hintZh: String.raw`首项未指定时默认为 0；后续未显式赋值的枚举项总是等于它前一项的值加 1。`,
      answerShortEn: String.raw`ALPHA = 0, BETA = 5, GAMMA = 6, DELTA = -1, EPSILON = 0`,
      answerShortZh: String.raw`ALPHA = 0，BETA = 5，GAMMA = 6，DELTA = -1，EPSILON = 0`,
      solutionEn: String.raw`<ul>
        <li><code>ALPHA = 0</code> (default start value).</li>
        <li><code>BETA = 5</code> (explicitly specified).</li>
        <li><code>GAMMA = BETA + 1 = 6</code>.</li>
        <li><code>DELTA = -1</code> (explicitly specified).</li>
        <li><code>EPSILON = DELTA + 1 = 0</code>. (Note: both <code>ALPHA</code> and <code>EPSILON</code> have value <code>0</code>, which is completely legal in C!)</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><code>ALPHA = 0</code>（首项默认从 0 开始）。</li>
        <li><code>BETA = 5</code>（显式指定）。</li>
        <li><code>GAMMA = BETA + 1 = 6</code>（顺延加 1）。</li>
        <li><code>DELTA = -1</code>（显式指定为负数）。</li>
        <li><code>EPSILON = DELTA + 1 = 0</code>。（注意：<code>ALPHA</code> 和 <code>EPSILON</code> 的值同为 <code>0</code>，这在 C 语言枚举中完全合法！）</li>
      </ul>`
    },
    {
      id: "c-lang-ch14-q5",
      type: "tf",
      difficulty: "medium",
      sourceTagEn: "Sections 14.2–14.4 — typedef, Macros, and Command-Line Arguments",
      sourceTagZh: "14.2–14.4 节 —— typedef、预处理宏与命令行参数综合辨析",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>Given <code>typedef int ARR[10];</code>, the declaration <code>ARR x, y;</code> declares two integer arrays <code>x[10]</code> and <code>y[10]</code>.</li>
        <li>Preprocessor directives like <code>#define</code> and <code>#ifndef</code> must always end with a semicolon <code>;</code>.</li>
        <li>If a program is invoked from the command line as <code>./app hello world</code>, then <code>argc</code> is <code>2</code> and <code>argv[1]</code> is <code>"hello"</code>.</li>
        <li>In <code>#define PrintExpr(x) (printf("%s = %d\n", #x, (x)))</code>, the <code>#x</code> token converts the macro argument into a string literal.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列四个说法的<strong>真假（True / False）</strong>并说明理由：</p>
      <ol>
        <li>已知 <code>typedef int ARR[10];</code>，则语句 <code>ARR x, y;</code> 声明了两个长度为 10 的整型数组 <code>x[10]</code> 和 <code>y[10]</code>。</li>
        <li>像 <code>#define</code> 和 <code>#ifndef</code> 这样的预处理指令在行尾都必须加上分号 <code>;</code>。</li>
        <li>若在命令行运行 <code>./app hello world</code>，则传入 <code>main</code> 函数的 <code>argc</code> 为 <code>2</code>，且 <code>argv[1]</code> 为 <code>"hello"</code>。</li>
        <li>在实验 14-3 的 <code>#define PrintExpr(x) (printf("%s = %d\n", #x, (x)))</code> 中，<code>#x</code> 会将宏实参转换为带双引号的字符串字面量。</li>
      </ol>`,
      hintEn: String.raw`For statement 3, don't forget to count <code>argv[0]</code>!`,
      hintZh: String.raw`判断第 3 题时，别忘了把 <code>argv[0]</code>（程序名本身）算进 <code>argc</code>！`,
      answerShortEn: String.raw`1: True, 2: False, 3: False, 4: True`,
      answerShortZh: String.raw`1：真（True），2：假（False），3：假（False），4：真（True）`,
      solutionEn: String.raw`<ol>
        <li><strong>True:</strong> As shown in Bronson PPT Ch14 (<code>typedef int ARRAY[100];</code>), <code>ARR</code> is an alias for the type "array of 10 ints".</li>
        <li><strong>False:</strong> Preprocessor directives are terminated by a newline, NOT a semicolon. Putting a semicolon in <code>#define MAX 100;</code> makes the semicolon part of the replacement text!</li>
        <li><strong>False:</strong> <code>argc</code> counts the program name <code>argv[0]</code> (<code>"./app"</code>) as well, so <code>argc</code> is <strong>3</strong>, not 2!</li>
        <li><strong>True:</strong> The preprocessor stringizing operator <code>#</code> turns the raw argument tokens into a C string literal.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>True（真）：</strong> 正如教材 PPT 14.2 节的 <code>typedef int ARRAY[100];</code>，<code>ARR</code> 是“含 10 个 <code>int</code> 的数组类型”的别名，因此 <code>ARR x, y;</code> 等价于 <code>int x[10], y[10];</code>。</li>
        <li><strong>False（假）：</strong> 预处理指令以换行符结束，绝不能乱加分号！如果写成 <code>#define TAX 0.05;</code>，分号会被连同文本一起替换进表达式中导致语法错误。</li>
        <li><strong>False（假）：</strong> <code>argc</code> 包含程序名本身 <code>argv[0]</code>（<code>"./app"</code>），因此 <code>./app hello world</code> 的 <code>argc</code> 为 <strong>3</strong> 而非 2！</li>
        <li><strong>True（真）：</strong> 预处理器的字符串化运算符 <code>#</code> 会将传入的实参文本直接加双引号转为字符串常量。</li>
      </ol>`
    },
    {
      id: "c-lang-ch14-q6",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 14.4 & Program 14.3 — Pointer Expressions on argv",
      sourceTagZh: "14.4 节与程序 14.3 —— argv 指针与下标表达式求值",
      questionEn: String.raw`<p>Suppose Program 14.3 is executed with the command line:</p>
      <pre class="code-snippet">pgm14.3 three blind mice</pre>
      <p>What is the value and type of each of the following C expressions inside <code>main(int argc, char *argv[])</code>?</p>
      <p>(i) <code>argc</code> &nbsp;&nbsp; (ii) <code>argv[2]</code> &nbsp;&nbsp; (iii) <code>*argv[2]</code> &nbsp;&nbsp; (iv) <code>argv[1][3]</code> &nbsp;&nbsp; (v) <code>*(*(argv + 3) + 1)</code></p>`,
      questionZh: String.raw`<p>假设在命令行执行教材程序 14.3：</p>
      <pre class="code-snippet">pgm14.3 three blind mice</pre>
      <p>在 <code>main(int argc, char *argv[])</code> 内部，以下 5 个表达式的值分别是什么？</p>
      <p>(i) <code>argc</code> &nbsp;&nbsp; (ii) <code>argv[2]</code> &nbsp;&nbsp; (iii) <code>*argv[2]</code> &nbsp;&nbsp; (iv) <code>argv[1][3]</code> &nbsp;&nbsp; (v) <code>*(*(argv + 3) + 1)</code></p>`,
      hintEn: String.raw`Remember that <code>*(*(argv + i) + j)</code> is identical to <code>argv[i][j]</code> (the $j$-th character of the $i$-th argument string).`,
      hintZh: String.raw`牢记二级指针与二维下标的等价关系：<code>*(*(argv + i) + j)</code> 完全等价于 <code>argv[i][j]</code>（即第 $i$ 个参数字符串的第 $j$ 个字符，下标从 0 开始）。`,
      answerShortEn: String.raw`(i) 4, (ii) "blind" (char *), (iii) 'b', (iv) 'e', (v) 'i'`,
      answerShortZh: String.raw`(i) 4，(ii) 字符串 "blind" 的首地址，(iii) 'b'，(iv) 'e'，(v) 'i'`,
      solutionEn: String.raw`<ul>
        <li><strong>(i) <code>argc</code>:</strong> <code>4</code> (tokens: <code>"pgm14.3"</code>, <code>"three"</code>, <code>"blind"</code>, <code>"mice"</code>).</li>
        <li><strong>(ii) <code>argv[2]</code>:</strong> Pointer (<code>char *</code>) to the string <code>"blind"</code>.</li>
        <li><strong>(iii) <code>*argv[2]</code>:</strong> Equivalent to <code>argv[2][0]</code>, which is the character <code>'b'</code>.</li>
        <li><strong>(iv) <code>argv[1][3]</code>:</strong> Index 3 of <code>"three"</code> (<code>'t'=0, 'h'=1, 'r'=2, 'e'=3</code>) is <code>'e'</code>.</li>
        <li><strong>(v) <code>*(*(argv + 3) + 1)</code>:</strong> Equivalent to <code>argv[3][1]</code>, which is index 1 of <code>"mice"</code> = <code>'i'</code>.</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(i) <code>argc</code>：</strong> <code>4</code>（共 4 个词：<code>"pgm14.3"</code>、<code>"three"</code>、<code>"blind"</code>、<code>"mice"</code>）。</li>
        <li><strong>(ii) <code>argv[2]</code>：</strong> 指向字符串 <code>"blind"</code> 首字符的 <code>char *</code> 指针。</li>
        <li><strong>(iii) <code>*argv[2]</code>：</strong> 等价于 <code>argv[2][0]</code>，即字符串 <code>"blind"</code> 的首字符 <code>'b'</code>。</li>
        <li><strong>(iv) <code>argv[1][3]</code>：</strong> 字符串 <code>"three"</code> 的下标 3 字符（<code>0:'t', 1:'h', 2:'r', 3:'e'</code>），即 <code>'e'</code>。</li>
        <li><strong>(v) <code>*(*(argv + 3) + 1)</code>：</strong> 等价于 <code>argv[3][1]</code>，即字符串 <code>"mice"</code> 的下标 1 字符 <code>'i'</code>。</li>
      </ul>`
    },
    {
      id: "c-lang-ch14-q7",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Section 14.1 — Printing Binary Representation of an Integer Using Bit Shifts",
      sourceTagZh: "14.1 节编程题 —— 用位掩码与移位运算打印无符号整数的二进制位",
      questionEn: String.raw`<p>Write a C function <code>void printBits8(unsigned char x)</code> that prints all 8 binary bits of <code>x</code> from the most significant bit (bit 7) down to the least significant bit (bit 0), followed by a newline (for example, <code>printBits8(60)</code> prints <code>00111100</code>).</p>`,
      questionZh: String.raw`<p>编写 C 函数 <code>void printBits8(unsigned char x)</code>，利用位掩码或移位运算，从最高位（第 7 位）到最低位（第 0 位）依次打印无符号字符 <code>x</code> 的全部 8 个二进制位并换行（例如 <code>printBits8(60)</code> 输出 <code>00111100</code>）。</p>`,
      hintEn: String.raw`Loop <code>int i</code> from 7 down to 0, and test bit <code>i</code> using <code>(x &gt;&gt; i) &amp; 1</code> or <code>(x &amp; (1U &lt;&lt; i)) ? '1' : '0'</code>.`,
      hintZh: String.raw`让循环变量 <code>i</code> 从 7 递减到 0，每次用 <code>(x &gt;&gt; i) &amp; 1</code>（或三目运算符 <code>(x &amp; (1U &lt;&lt; i)) ? '1' : '0'</code>）提取第 <code>i</code> 位打印。`,
      answerShortEn: String.raw`Loop i from 7 down to 0 and print ((x >> i) & 1).`,
      answerShortZh: String.raw`循环 i 从 7 递减至 0，打印 ((x >> i) & 1)。`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void printBits8(unsigned char x) {
    for (int i = 7; i &gt;= 0; i--) {
        putchar((x &amp; (1U &lt;&lt; i)) ? '1' : '0');
    }
    putchar('\n');
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void printBits8(unsigned char x) {
    for (int i = 7; i &gt;= 0; i--) {
        /* 写法 1: 检测掩码 1U &lt;&lt; i；写法 2: printf("%d", (x &gt;&gt; i) &amp; 1); */
        putchar((x &amp; (1U &lt;&lt; i)) ? '1' : '0');
    }
    putchar('\n');
}</pre>`
    }
  ]
};

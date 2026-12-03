/* ============================================================================
 * Course: c-lang | past_exams.js — Lab Sheets (01–14) & 16 Hands-On Mini Projects
 * Registered via CourseHub.data("c-lang").pastExams
 * ========================================================================== */
CourseHub.data("c-lang").pastExams = {
  overview: {
    en: String.raw`**Reference Collection of C Programming Lab Sheets (Lab 01–14) & 16 Hands-On Mini Projects**:
1. **Laboratory Handouts (Lab Sheet 01 – Lab Sheet 14)**:
   - Covers every official laboratory session from **Hello, World!** (Lab 01) and **Character Shift Encryption** (Lab 02) to **Pointers** (Lab 11), **Structures** (Lab 12), **Dynamic Memory & Linked Queue/Stack** (Lab 13), and **Bitwise Ops & Stringizing Macros** (Lab 14).
   - Every lab entry includes reference code and explanations for the selected exercises; some project cards contain core snippets that require surrounding declarations or a main function.
2. **16 Hands-On Mini Projects (Parts 1–4)**:
   - **Part 1 (Ch 1–3)**: 1.1 Temperature Converter, 1.2 Circle Calculator, 1.3 Number Base Converter, 1.4 Compound Interest Calculator.
   - **Part 2 (Ch 4–7)**: 2.1 Leap Year Checker, 2.2 9×9 Multiplication Table, 2.3 Number Pattern Printer, 2.4 Recursive & Memoized Fibonacci.
   - **Part 3 (Ch 8–10)**: 3.1 Array Statistics & Median, 3.2 String Palindrome Checker, 3.3 Caesar Cipher, 3.4 File Word Frequency Counter.
   - **Part 4 (Ch 11–15)**: 4.1 Pointer Swap Demo, 4.2 Student Struct Manager, 4.3 Dynamic Array (<code>realloc</code>) Manager, 4.4 Sorted Linked List Phone Book with File Persistence.`,
    zh: String.raw`**C 语言实验指导书（Lab 01–14）与 16 大分级实战项目选题参考**：
1. **实验指导书选题参考（Lab Sheet 01 – Lab Sheet 14）**：
   - 完整覆盖第 1 至 14 次实验课：从 **Lab 01 格式化输出与单利计算**、**Lab 02 凯撒移位加密 ("CODE" → "IUJK")**、**Lab 03 海伦公式求三角形面积**、**Lab 04 switch 防御式计算器**、**Lab 05 满减优惠券与循环比价**，直到 **Lab 11 指针遍历与数组互换**、**Lab 12 结构体指针**、**Lab 13 动态内存与链式栈/队列**、**Lab 14 位运算与 #x 字符串化宏**。
   - 条目提供所选实验题的参考代码与讲解；部分项目卡片仅列核心片段，需要补充声明或 main 函数，不能视为官方完整答案。
2. **16 个分级综合实战项目（Mini Projects 1.1–4.4）**：
   - 按教材四大模块（Part 1 基础、Part 2 控制流与函数、Part 3 数组/字符串/文件、Part 4 指针/结构体/动态链表）由浅入深拆解功能模块（Functional Modules）、标准参考代码与测试样例。`
  },

  papers: [
    /* ========================================================================
     * PAPER 1: Labs 01 - 03 (Part 1 Fundamentals)
     * ====================================================================== */
    {
      year: "Lab 01–03",
      titleShort: "Labs 01–03 (Part 1)",
      titleEn: "Lab Sheets 01–03: Syntax, Data Types, ASCII Encryption & Math Functions",
      titleZh: "实验指导书 01–03 全解：基本语法、字符加密与数学库函数（对应第 1–3 章）",
      summaryEn: "Lab 01 (Hello World, banner printing, simple interest I=P*T*R/100), Lab 02 (Encrypting/decrypting 'CODE' <-> 'IUJK' by +6/-6, scanf char, ASCII codes), Lab 03 (Heron's formula triangle area, pow() and exp() practice).",
      summaryZh: "涵盖 Lab 01（Hello World、星号横幅、单利公式 I=P*T*R/100）、Lab 02（CODE 移位 +6 加密为 IUJK 及解密、字符输入与 ASCII 码输出）、Lab 03（海伦公式求三角形周长面积、pow 与 exp 指数运算）。",
      questions: [
        {
          qNum: "Lab 01 · Demo & More Practice 1–3",
          topicEn: "Ch 1–2 — Program Structure, printf() Banner & Simple Interest Calculation",
          topicZh: "第 1–2 章 —— C 程序基本结构、printf 星号横幅与单利计算",
          marks: "Lab Sheet 01",
          questionEn: String.raw`**Demo Task**: Display <code>Hello, World!</code> using <code>#include &lt;stdio.h&gt;</code> and <code>printf()</code>.
**More Practice**:
1. Write a program to display the following information in C:
<pre class="code-snippet">***********************************
               HELLO
***********************************</pre>
2. Write a program to add two numbers (<code>2</code> &amp; <code>6</code>) and display their sum.
3. Write a program to calculate simple interest $I$ based on values given as $P = 2500$, $T = 4$, $R = 3.5$, where $I = \frac{P \times T \times R}{100}$.`,
          questionZh: String.raw`**实验示范任务**：使用 <code>#include &lt;stdio.h&gt;</code> 与 <code>printf()</code> 输出 <code>Hello, World!</code>。
**课后拓展 (More Practice)**：
1. 编写 C 程序输出如下带星号边框的 <code>HELLO</code> 横幅：
<pre class="code-snippet">***********************************
               HELLO
***********************************</pre>
2. 编写程序计算两个整数（<code>2</code> 和 <code>6</code>）之和并输出结果。
3. 编写程序根据本金 $P = 2500$、时间 $T = 4$、利率 $R = 3.5$ 计算单利 $I = \frac{P \times T \times R}{100}$。`,
          solutionEn: String.raw`**Program Analysis & Complete C Solutions**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    /* --- More Practice 1: Display HELLO Banner --- */
    printf("***********************************\n");
    printf("               HELLO\n");
    printf("***********************************\n\n");

    /* --- More Practice 2: Add two numbers (2 &amp; 6) --- */
    int a = 2, b = 6;
    int sum = a + b;
    printf("Sum of %d and %d is: %d\n\n", a, b, sum);

    /* --- More Practice 3: Simple Interest I = P * T * R / 100 --- */
    double P = 2500.0, T = 4.0, R = 3.5;
    double I = (P * T * R) / 100.0;
    printf("Principal P = %.2f, Time T = %.1f, Rate R = %.2f%%\n", P, T, R);
    printf("Simple Interest I = %.2f\n", I);

    return 0;
}</pre>
**Output**:
- Sum of 2 and 6 is <code>8</code>.
- Simple Interest $I = 2500 \times 4 \times 3.5 / 100 = \mathbf{350.00}$. (Note: Because $R = 3.5$ is a floating-point number, <code>R</code> and <code>I</code> must be declared as <code>float</code> or <code>double</code>, NOT <code>int</code>!)`,
          solutionZh: String.raw`**程序解析与完整参考代码**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    /* --- 练习 1：打印 HELLO 星号横幅 --- */
    printf("***********************************\n");
    printf("               HELLO\n");
    printf("***********************************\n\n");

    /* --- 练习 2：计算 2 与 6 的和 --- */
    int a = 2, b = 6;
    int sum = a + b;
    printf("Sum of %d and %d is: %d\n\n", a, b, sum);

    /* --- 练习 3：计算单利 I = P * T * R / 100 --- */
    double P = 2500.0, T = 4.0, R = 3.5;
    double I = (P * T * R) / 100.0;
    printf("Principal P = %.2f, Time T = %.1f, Rate R = %.2f%%\n", P, T, R);
    printf("Simple Interest I = %.2f\n", I);

    return 0;
}</pre>
**关键要点**：由于利率 $R = 3.5$ 含有小数，变量 <code>R</code> 和结果 <code>I</code> 必须声明为浮点型（<code>float</code> 或 <code>double</code>），并使用 <code>%.2f</code> 格式化输出，计算得单利 $I = \mathbf{350.00}$。`
        },
        {
          qNum: "Lab 02 · Demo & More Practice 1–4",
          topicEn: "Ch 2–3 — Character Arithmetic Encryption ('CODE' -> 'IUJK') & ASCII Values",
          topicZh: "第 2–3 章 —— 字符编码加减加密（CODE ↔ IUJK）、scanf 输入与 ASCII 码值",
          marks: "Lab Sheet 02",
          questionEn: String.raw`**Demo Task**: Encrypt the word <code>"CODE"</code> by shifting each letter 6 positions forward in the alphabet (<code>C1 += 6;</code>), outputting <code>"IUJK"</code>.
**More Practice**:
1. Modify the example program to decrypt <code>"IUJK"</code> back to <code>"CODE"</code>, and then apply your encryption method to encrypt <code>"CODE"</code> and output the result again.
2. Use <code>scanf()</code> to input the values to the character variables <code>C1, C2, C3, C4</code> interactively.
3. Write a program to multiply two numbers (<code>7</code> & <code>3.58</code>) and display the result.
4. Write a program to print the ASCII values of letter <code>'A'</code> and <code>'a'</code>.`,
          questionZh: String.raw`**实验示范任务**：声明 <code>char C1='C', C2='O', C3='D', C4='E';</code>，将每个字符的 ASCII 编码加 6（<code>C1 += 6;</code>），加密输出为 <code>"IUJK"</code>。
**课后拓展 (More Practice)**：
1. 修改示例程序：先将密文 <code>"IUJK"</code> 解密还原为 <code>"CODE"</code>，然后再重新加密为 <code>"IUJK"</code> 并输出。
2. 使用 <code>scanf()</code> 从键盘交互式读取 4 个字符变量并执行加密。
3. 编写程序计算 <code>7</code> 与 <code>3.58</code> 的乘积并输出。
4. 编写程序打印字母 <code>'A'</code> 和 <code>'a'</code> 的十进制 ASCII 码值。`,
          solutionEn: String.raw`**Complete C Solution for Lab 02 (All 4 Tasks)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    /* --- Practice 1: Decrypt "IUJK" -> "CODE", then Re-encrypt --- */
    char c1 = 'I', c2 = 'U', c3 = 'J', c4 = 'K';
    printf("Initial ciphertext: %c%c%c%c\n", c1, c2, c3, c4);
    c1 -= 6; c2 -= 6; c3 -= 6; c4 -= 6;
    printf("After decryption (-6): %c%c%c%c\n", c1, c2, c3, c4);
    c1 += 6; c2 += 6; c3 += 6; c4 += 6;
    printf("After re-encryption (+6): %c%c%c%c\n\n", c1, c2, c3, c4);

    /* --- Practice 2: Interactive scanf() for 4 characters --- */
    printf("Enter 4 letters to encrypt (e.g. CODE): ");
    scanf(" %c%c%c%c", &amp;c1, &amp;c2, &amp;c3, &amp;c4);
    printf("Encrypted (+6): %c%c%c%c\n\n", c1 + 6, c2 + 6, c3 + 6, c4 + 6);

    /* --- Practice 3: Multiply 7 and 3.58 --- */
    int num1 = 7;
    double num2 = 3.58;
    printf("7 * 3.58 = %.2f\n\n", num1 * num2);

    /* --- Practice 4: Print ASCII values of 'A' and 'a' --- */
    char upperA = 'A', lowerA = 'a';
    printf("ASCII value of '%c' is %d\n", upperA, upperA);
    printf("ASCII value of '%c' is %d\n", lowerA, lowerA);

    return 0;
}</pre>
**Key Insight**: In C, a <code>char</code> is stored as its integer ASCII code (<code>'A' = 65</code>, <code>'a' = 97</code>, <code>'C' = 67</code>, <code>'I' = 73</code>). Printing a <code>char</code> with <code>%c</code> shows the character glyph; printing the exact same variable with <code>%d</code> shows its integer ASCII value!`,
          solutionZh: String.raw`**Lab 02 课后拓展 1–4 完整解答**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    /* --- 练习 1：解密 "IUJK" -> "CODE"，再重新加密 --- */
    char c1 = 'I', c2 = 'U', c3 = 'J', c4 = 'K';
    printf("Initial ciphertext: %c%c%c%c\n", c1, c2, c3, c4);
    c1 -= 6; c2 -= 6; c3 -= 6; c4 -= 6;
    printf("After decryption (-6): %c%c%c%c\n", c1, c2, c3, c4);
    c1 += 6; c2 += 6; c3 += 6; c4 += 6;
    printf("After re-encryption (+6): %c%c%c%c\n\n", c1, c2, c3, c4);

    /* --- 练习 2：使用 scanf() 输入 4 个字符 --- */
    printf("Enter 4 letters to encrypt (e.g. CODE): ");
    scanf(" %c%c%c%c", &amp;c1, &amp;c2, &amp;c3, &amp;c4);
    printf("Encrypted (+6): %c%c%c%c\n\n", c1 + 6, c2 + 6, c3 + 6, c4 + 6);

    /* --- 练习 3：计算 7 * 3.58 --- */
    int num1 = 7;
    double num2 = 3.58;
    printf("7 * 3.58 = %.2f\n\n", num1 * num2); /* 输出 25.06 */

    /* --- 练习 4：输出 'A' 与 'a' 的 ASCII 值 --- */
    char upperA = 'A', lowerA = 'a';
    printf("ASCII value of '%c' is %d\n", upperA, upperA); /* 65 */
    printf("ASCII value of '%c' is %d\n", lowerA, lowerA); /* 97 */

    return 0;
}</pre>
**核心原理**：C 语言中 <code>char</code> 本质上是 1 字节整数（ASCII 码：<code>'A' = 65</code>，<code>'a' = 97</code>，相差 <code>32</code>）。同一个字符变量用 <code>%c</code> 输出显示字符本身，用 <code>%d</code> 输出则直接显示其十进制 ASCII 编码值！`
        },
        {
          qNum: "Lab 03 · Demo & More Practice 1–2",
          topicEn: "Ch 3 — Heron's Formula for Triangle Area, pow() and exp() in &lt;math.h&gt;",
          topicZh: "第 3 章 —— 海伦公式求三角形周长面积、math.h 中 pow() 与 exp() 应用",
          marks: "Lab Sheet 03",
          questionEn: String.raw`**Demo Task**: Given three sides $a, b, c$ of a triangle (e.g. <code>2.3, 4.5, 6.3</code>), compute:
$$\text{Perimeter} = a + b + c, \qquad s = \frac{a+b+c}{2}, \qquad \text{Area} = \sqrt{s(s-a)(s-b)(s-c)}$$
Output formatted to 2 decimal places (<code>%.2f</code>): <code>Perimeter = 13.10</code>, <code>Semi Perimeter = 6.55</code>, <code>Area = 3.78</code>.
**More Practice**:
1. Write a C program to let the user enter base <code>b</code> and exponent <code>expValue</code>, then calculate $y = b^{\text{expValue}}$ using <code>pow()</code>.
2. Write a C program to let the user enter <code>Value</code>, then use <code>exp()</code> to find $y = e^{\text{Value}}$.`,
          questionZh: String.raw`**实验示范任务**：输入三角形三边长 $a, b, c$（如 <code>2.3, 4.5, 6.3</code>），利用海伦公式计算周长 $\text{Perimeter} = a+b+c$、半周长 $s = (a+b+c)/2$ 及面积 $\text{Area} = \sqrt{s(s-a)(s-b)(s-c)}$，保留两位小数（<code>%.2f</code>）。
**课后拓展 (More Practice)**：
1. 编写程序让用户输入底数 <code>b</code> 和指数 <code>expValue</code>，调用 <code>&lt;math.h&gt;</code> 中的 <code>pow(b, expValue)</code> 计算 $y = b^{\text{expValue}}$。
2. 编写程序让用户输入 <code>Value</code>，调用 <code>exp(Value)</code> 计算自然指数 $y = e^{\text{Value}}$。`,
          solutionEn: String.raw`**Complete C Solution (Heron's Formula + <code>pow()</code> + <code>exp()</code>)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void) {
    /* --- Demo: Triangle Perimeter &amp; Area via Heron's Formula --- */
    float a, b, c, Perimeter, s, Area;
    printf("Please Enter three sides of triangle:\n");
    scanf("%f %f %f", &amp;a, &amp;b, &amp;c);

    Perimeter = a + b + c;
    s = (a + b + c) / 2.0f;
    Area = sqrt(s * (s - a) * (s - b) * (s - c));

    printf("Perimeter of Triangle = %.2f\n", Perimeter);
    printf("Semi Perimeter of Triangle = %.2f\n", s);
    printf("Area of triangle = %.2f\n\n", Area);

    /* --- More Practice 1: y = pow(base, expValue) --- */
    double base, expValue, y_pow;
    printf("Enter base (b) and exponent (expValue): ");
    scanf("%lf %lf", &amp;base, &amp;expValue);
    y_pow = pow(base, expValue);
    printf("Result y = %.2f ^ %.2f = %.4f\n\n", base, expValue, y_pow);

    /* --- More Practice 2: y = exp(Value) = e^Value --- */
    double val, y_exp;
    printf("Enter Value for e^Value: ");
    scanf("%lf", &amp;val);
    y_exp = exp(val);
    printf("Result y = e^(%.2f) = %.6f\n", val, y_exp);

    return 0;
}</pre>`,
          solutionZh: String.raw`**完整参考代码（含海伦公式、pow 幂函数与 exp 自然指数函数）**：
<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int main(void) {
    /* --- 示范：海伦公式计算三角形周长与面积 --- */
    float a, b, c, Perimeter, s, Area;
    printf("Please Enter three sides of triangle:\n");
    scanf("%f %f %f", &amp;a, &amp;b, &amp;c);

    Perimeter = a + b + c;
    s = (a + b + c) / 2.0f;
    Area = sqrt(s * (s - a) * (s - b) * (s - c));

    printf("Perimeter of Triangle = %.2f\n", Perimeter);
    printf("Semi Perimeter of Triangle = %.2f\n", s);
    printf("Area of triangle = %.2f\n\n", Area);

    /* --- 练习 1：调用 pow(b, expValue) 计算幂 --- */
    double base, expValue, y_pow;
    printf("Enter base (b) and exponent (expValue): ");
    scanf("%lf %lf", &amp;base, &amp;expValue);
    y_pow = pow(base, expValue);
    printf("Result y = %.2f ^ %.2f = %.4f\n\n", base, expValue, y_pow);

    /* --- 练习 2：调用 exp(Value) 计算 e^Value --- */
    double val, y_exp;
    printf("Enter Value for e^Value: ");
    scanf("%lf", &amp;val);
    y_exp = exp(val);
    printf("Result y = e^(%.2f) = %.6f\n", val, y_exp);

    return 0;
}</pre>
**易错提醒**：<code>&lt;math.h&gt;</code> 中的 <code>sqrt()</code>、<code>pow()</code>、<code>exp()</code> 参数和返回值均为 <code>double</code> 类型；读取 <code>double</code> 变量时，<code>scanf</code> 必须使用 <code>%lf</code>，而 <code>printf</code> 使用 <code>%f</code> 或 <code>%.2f</code>。`
        }
      ]
    },

    /* ========================================================================
     * PAPER 2: Labs 04 - 07 (Part 2 Flow of Control & Modularity)
     * ====================================================================== */
    {
      year: "Lab 04–07",
      titleShort: "Labs 04–07 (Part 2)",
      titleEn: "Lab Sheets 04–07: Selection, Loops, Functions, Scope, Address Passing & Recursion",
      titleZh: "实验指导书 04–07 全解：分支防御编程、循环比价、随机数函数、指针传参时间换算与递归",
      summaryEn: "Lab 04 (Program 4.6 switch calculator, defensive division-by-zero check, range (0,5) vs [5,10]), Lab 05 (Online order discount coupon & multi-product loop comparison), Lab 06 (rand/srand, getchar/putchar stop at 'x', squareFun), Lab 07 (Global vs local scope, time() & yrCalc() pass-by-address, recursive sum(n)).",
      summaryZh: "涵盖 Lab 04（switch 四则运算与除零防御验证、区间判断）、Lab 05（网购满减计算、%c 前置空格吸收回车与多商品循环比价）、Lab 06（rand/srand 随机数、getchar/putchar 遇 'x' 截断输出、squareFun）、Lab 07（全局与局部作用域、time() 与 yrCalc() 指针传参返回多值、递归求和 sum(n)）。",
      questions: [
        {
          qNum: "Lab 04 · Demo & More Practice 1–2",
          topicEn: "Ch 4 — Switch Calculator, Defensive Programming (Division by Zero) & Range Checks",
          topicZh: "第 4 章 —— switch 算术选择、除零防御式编程与区间双类型输出",
          marks: "Lab Sheet 04",
          questionEn: String.raw`**Demo Task**: Run Program 4.6 (<code>switch (opselect)</code> with <code>1</code> for addition, <code>2</code> for multiplication, <code>3</code> for division on <code>double fnum, snum</code>).
**More Practice**:
1. Improve Program 4.6 by referring to **Defensive Programming** (slide page 94): use <code>if-else</code> inside <code>case 3</code> to check that <code>snum != 0.0</code> before dividing (preventing <code>4 / 0</code>).
2. Write a C program to let the user enter an integer $x$ ($0 < x \le 9$), then:
   - (1) use <code>if-else</code> statements to judge whether $x \in (0, 5)$ or $x \in [5, 10]$;
   - (2) use a <code>switch</code> statement to compare $x$ with integer numbers in these two ranges;
   - (3) output $x$ both in integer (<code>%d</code>) and character (<code>%c</code>, i.e. <code>'0' + x</code> or raw ASCII) data types.`,
          questionZh: String.raw`**实验示范任务**：运行第 4 章 PPT 第 84 页 Program 4.6（用 <code>switch(opselect)</code> 对 <code>fnum, snum</code> 执行加、乘、除运算）。
**课后拓展 (More Practice)**：
1. 参考 PPT 第 94 页**防御式编程（Defensive Programming）**改进 Program 4.6：在除法分支中用 <code>if-else</code> 检查除数是否为 0（防止 <code>4/0</code> 产生无穷大或崩溃）。
2. 输入整数 $x$（$0 < x \le 9$）：
   - (1) 用 <code>if-else</code> 判断 $x$ 属于 $(0, 5)$ 还是 $[5, 10]$；
   - (2) 用 <code>switch</code> 匹配 $x$ 所属的区间；
   - (3) 同时以整型和字符型输出 $x$。`,
          solutionEn: String.raw`**Complete C Solution for Lab 04 (More Practice 1 & 2)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    /* --- More Practice 1: Defensive Programming in Switch Calculator --- */
    int opselect;
    double fnum, snum;

    printf("Please type in two numbers: ");
    scanf("%lf %lf", &amp;fnum, &amp;snum);
    printf("Enter a select code (1=Add, 2=Multiply, 3=Divide): ");
    scanf("%d", &amp;opselect);

    switch (opselect) {
        case 1:
            printf("The sum is %.3f\n", fnum + snum);
            break;
        case 2:
            printf("The product is %.3f\n", fnum * snum);
            break;
        case 3:
            if (snum == 0.0) {
                printf("Error: Division by zero is not allowed!\n");
            } else {
                printf("The quotient is %.3f\n", fnum / snum);
            }
            break;
        default:
            printf("Invalid select code!\n");
            break;
    }

    /* --- More Practice 2: Range (0,5) vs [5,10] with if-else &amp; switch --- */
    int x;
    printf("\nEnter an integer x (0 &lt; x &lt;= 9): ");
    scanf("%d", &amp;x);

    /* (1) Using if-else */
    if (x &gt; 0 &amp;&amp; x &lt; 5) {
        printf("[if-else] %d is in the range (0, 5)\n", x);
    } else if (x &gt;= 5 &amp;&amp; x &lt;= 9) {
        printf("[if-else] %d is in the range [5, 10]\n", x);
    } else {
        printf("[if-else] %d is out of range (0, 9]!\n", x);
    }

    /* (2) Using switch with case fall-through */
    switch (x) {
        case 1: case 2: case 3: case 4:
            printf("[switch]  %d belongs to (0, 5)\n", x);
            break;
        case 5: case 6: case 7: case 8: case 9:
            printf("[switch]  %d belongs to [5, 10]\n", x);
            break;
        default:
            printf("[switch]  Invalid input!\n");
            break;
    }

    /* (3) Output as integer and character digit */
    char ch_digit = (char)('0' + x);
    printf("As integer: %d | As digit char ('0'+x): '%c' (ASCII %d)\n", x, ch_digit, ch_digit);

    return 0;
}</pre>`,
          solutionZh: String.raw`**Lab 04 课后拓展 1 & 2 完整参考代码**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    /* --- 练习 1：带除零防御检查的 switch 计算器 --- */
    int opselect;
    double fnum, snum;

    printf("Please type in two numbers: ");
    scanf("%lf %lf", &amp;fnum, &amp;snum);
    printf("Enter a select code (1=Add, 2=Multiply, 3=Divide): ");
    scanf("%d", &amp;opselect);

    switch (opselect) {
        case 1:
            printf("The sum is %.3f\n", fnum + snum);
            break;
        case 2:
            printf("The product is %.3f\n", fnum * snum);
            break;
        case 3:
            if (snum == 0.0) {
                printf("Error: Division by zero is invalid!\n");
            } else {
                printf("The first number divided by the second is %.3f\n", fnum / snum);
            }
            break;
        default:
            printf("Invalid select code!\n");
            break;
    }

    /* --- 练习 2：if-else 与 switch 区间判定及双类型输出 --- */
    int x;
    printf("\nEnter an integer x (0 &lt; x &lt;= 9): ");
    scanf("%d", &amp;x);

    /* (1) if-else 区间判断 */
    if (x &gt; 0 &amp;&amp; x &lt; 5)
        printf("[if-else] x = %d is in (0, 5)\n", x);
    else if (x &gt;= 5 &amp;&amp; x &lt;= 9)
        printf("[if-else] x = %d is in [5, 10]\n", x);
    else
        printf("[if-else] Out of range!\n");

    /* (2) switch 穿透匹配区间 */
    switch (x) {
        case 1: case 2: case 3: case 4:
            printf("[switch]  x = %d is in (0, 5)\n", x);
            break;
        case 5: case 6: case 7: case 8: case 9:
            printf("[switch]  x = %d is in [5, 10]\n", x);
            break;
        default:
            printf("[switch]  Out of range!\n");
    }

    /* (3) 整型与字符型输出（加上 '0' 转为对应数字字符） */
    printf("Integer: %d, Character digit: '%c' (ASCII %d)\n", x, '0' + x, '0' + x);
    return 0;
}</pre>`
        },
        {
          qNum: "Lab 05 · Demo & More Practice 1",
          topicEn: "Ch 5 — Online Order Discount Coupon, scanf(\" %c\") & Multi-Product Loop Comparison",
          topicZh: "第 5 章 —— 网购满减优惠计算、scanf 前置空格吸收回车与多商品循环比价",
          marks: "Lab Sheet 05",
          questionEn: String.raw`**Demo Task**: Calculate total payment and unit item price after applying an online discount coupon (e.g., 199 RMB minus 60 RMB). Note the space before <code>%c</code> in <code>scanf(" %c", &Discount_status);</code> so <code>scanf()</code> skips the leftover newline character!
**More Practice**:
1. Improve the program using loop statement(s) to let users input price and discount policy information for **more than three products**, and automatically compare which product gives the **lowest final unit price per item** (best selection).`,
          questionZh: String.raw`**实验示范任务**：输入商品单价、订购件数、每件内含单品数以及是否有满减优惠券（如满 199 减 60），计算折后总价与折合每个单品的最终均价。注意 <code>scanf(" %c", &Discount_status);</code> 中 <code>%c</code> 前必须加一个空格以跳过上一行残留的回车符！
**课后拓展 (More Practice)**：
1. 使用循环语句改进程序，允许用户连续输入**至少 3 种商品**的价格与各自的满减策略，自动计算并比较哪款商品折合单品均价最低（最优购买选择）。`,
          solutionEn: String.raw`**Complete C Solution for Lab 05 (Multi-Product Loop Comparison)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    int totalProducts;
    printf("How many products do you want to compare (at least 3)? ");
    scanf("%d", &amp;totalProducts);

    int bestProductIndex = -1;
    float lowestItemPrice = 1e9f;

    for (int p = 1; p &lt;= totalProducts; p++) {
        float priceProduct, paymentTotal, paymentDiscount, priceItem;
        int numProducts, numItems, couponThreshold = 0, couponReduced = 0;
        char status;

        printf("\n=== Product #%d ===\n", p);
        printf("Input price per pack, number of packs, and items per pack: ");
        scanf("%f %d %d", &amp;priceProduct, &amp;numProducts, &amp;numItems);

        printf("Is there any discount for Product #%d? (Y/N): ", p);
        scanf(" %c", &amp;status); /* Leading space skips '\n'! */

        paymentTotal = priceProduct * numProducts;
        if (status == 'Y' || status == 'y') {
            printf("Enter coupon threshold and reduced amount (e.g. 199 60): ");
            scanf("%d %d", &amp;couponThreshold, &amp;couponReduced);
            if (paymentTotal &gt;= couponThreshold)
                paymentDiscount = paymentTotal - couponReduced;
            else
                paymentDiscount = paymentTotal;
        } else {
            paymentDiscount = paymentTotal;
        }

        priceItem = paymentDiscount / (numProducts * numItems);
        printf("Product #%d -&gt; Total after discount: %.2f RMB | Unit item price: %.4f RMB\n",
               p, paymentDiscount, priceItem);

        if (priceItem &lt; lowestItemPrice) {
            lowestItemPrice = priceItem;
            bestProductIndex = p;
        }
    }

    printf("\n🏆 Best Selection: Product #%d with lowest unit price = %.4f RMB!\n",
           bestProductIndex, lowestItemPrice);
    return 0;
}</pre>`,
          solutionZh: String.raw`**Lab 05 课后拓展完整解答（循环输入多款商品并自动找出最低单价商品）**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    int totalProducts;
    printf("How many products do you want to compare (at least 3)? ");
    scanf("%d", &amp;totalProducts);

    int bestProductIndex = -1;
    float lowestItemPrice = 1e9f;

    for (int p = 1; p &lt;= totalProducts; p++) {
        float priceProduct, paymentTotal, paymentDiscount, priceItem;
        int numProducts, numItems, couponThreshold = 0, couponReduced = 0;
        char status;

        printf("\n=== Product #%d ===\n", p);
        printf("Input price per pack, number of packs, and items per pack: ");
        scanf("%f %d %d", &amp;priceProduct, &amp;numProducts, &amp;numItems);

        printf("Is there any discount for Product #%d? (Y/N): ", p);
        scanf(" %c", &amp;status); /* %c 前的空格自动跳过缓冲区中的回车符 */

        paymentTotal = priceProduct * numProducts;
        if (status == 'Y' || status == 'y') {
            printf("Enter coupon threshold and reduced amount (e.g. 199 60): ");
            scanf("%d %d", &amp;couponThreshold, &amp;couponReduced);
            if (paymentTotal &gt;= couponThreshold)
                paymentDiscount = paymentTotal - couponReduced;
            else
                paymentDiscount = paymentTotal;
        } else {
            paymentDiscount = paymentTotal;
        }

        priceItem = paymentDiscount / (numProducts * numItems);
        printf("Product #%d -&gt; Final Payment: %.2f RMB | Unit Price per Item: %.4f RMB\n",
               p, paymentDiscount, priceItem);

        if (priceItem &lt; lowestItemPrice) {
            lowestItemPrice = priceItem;
            bestProductIndex = p;
        }
    }

    printf("\n🏆 Best Selection: Product #%d (Lowest unit item price = %.4f RMB)\n",
           bestProductIndex, lowestItemPrice);
    return 0;
}</pre>`
        },
        {
          qNum: "Lab 06 · Demo & More Practice 1–2",
          topicEn: "Ch 6 — getchar()/putchar() Stop-at-'x' Filter & Custom squareFun(float)",
          topicZh: "第 6 章 —— getchar()/putchar() 遇 'x' 截断过滤器与自定义函数 squareFun(float)",
          marks: "Lab Sheet 06",
          questionEn: String.raw`**Demo Task**: Declare prototypes <code>int randNumFun(void);</code> and <code>int addFun(int, int);</code>, seed with <code>srand(time(NULL));</code>, and use <code>getchar()</code>/<code>putchar()</code> to interact with the user.
**More Practice**:
1. Write a program using <code>getchar()</code> and <code>putchar()</code> to allow the user to input a string. When the program finds the character <code>'x'</code>, it stops outputting the rest of the string. For example, if the user inputs <code>"abcd1234efgh_x_wxyz"</code> and presses Enter, the program outputs <code>"abcd1234efgh_"</code>.
2. Write a program declaring <code>float squareFun(float)</code> called from <code>main()</code>. When <code>x</code> is passed to <code>squareFun(float)</code>, it multiplies <code>x</code> by itself and returns $x^2$ to <code>main()</code>.`,
          questionZh: String.raw`**实验示范任务**：声明 <code>randNumFun()</code> 与 <code>addFun(int, int)</code> 原型，用 <code>srand(time(NULL))</code> 生成 $0 \sim 99$ 随机数求和。
**课后拓展 (More Practice)**：
1. 使用 <code>getchar()</code> 和 <code>putchar()</code> 编写程序读取用户输入的一行字符串，当遇到字符 <code>'x'</code> 时立即停止输出后续字符。例如输入 <code>"abcd1234efgh_x_wxyz"</code> 回车后，输出 <code>"abcd1234efgh_"</code>。
2. 声明并定义函数 <code>float squareFun(float)</code>，在 <code>main()</code> 中传入浮点数 <code>x</code>，在函数内计算平方并返回给 <code>main()</code> 打印。`,
          solutionEn: String.raw`**Complete C Solution for Lab 06 (More Practice 1 & 2)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

/* Function prototype for Practice 2 */
float squareFun(float val);

int main(void) {
    /* --- More Practice 1: getchar() &amp; putchar() stop at 'x' --- */
    int ch;
    printf("Enter a string (stops printing at 'x', e.g. abcd1234efgh_x_wxyz):\n");
    printf("Output: ");
    while ((ch = getchar()) != '\n' &amp;&amp; ch != EOF) {
        if (ch == 'x') {
            /* Consume remaining characters on the line and stop */
            while ((ch = getchar()) != '\n' &amp;&amp; ch != EOF) { }
            break;
        }
        putchar(ch);
    }
    putchar('\n');

    /* --- More Practice 2: squareFun(float) --- */
    float x, result;
    printf("\nEnter a float number x to square: ");
    scanf("%f", &amp;x);
    result = squareFun(x);
    printf("squareFun(%.2f) = %.4f\n", x, result);

    return 0;
}

float squareFun(float val) {
    return val * val;
}</pre>`,
          solutionZh: String.raw`**Lab 06 课后拓展 1 & 2 完整解答**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

/* 练习 2 函数原型声明 */
float squareFun(float val);

int main(void) {
    /* --- 练习 1：用 getchar() 与 putchar() 逐字符回显，遇 'x' 立即停止 --- */
    int ch;
    printf("Enter a string (e.g. abcd1234efgh_x_wxyz):\n");
    printf("Output: ");
    while ((ch = getchar()) != '\n' &amp;&amp; ch != EOF) {
        if (ch == 'x') {
            /* 吸收本行剩余未读字符并跳出循环 */
            while ((ch = getchar()) != '\n' &amp;&amp; ch != EOF) { }
            break;
        }
        putchar(ch);
    }
    putchar('\n');

    /* --- 练习 2：调用 squareFun(float) 计算平方 --- */
    float x, result;
    printf("\nEnter a float number x: ");
    scanf("%f", &amp;x);
    result = squareFun(x);
    printf("squareFun(%.2f) = %.4f\n", x, result);

    return 0;
}

float squareFun(float val) {
    return val * val;
}</pre>`
        },
        {
          qNum: "Lab 07 · Demo 7-1, 7-2 & More Practice 1–2",
          topicEn: "Ch 7 — Variable Scope, Pass-by-Address (time & yrCalc) & Recursive sum(n)",
          topicZh: "第 7 章 —— 全局/局部作用域、指针传参返回多值（time 与 yrCalc）及递归求和 sum(n)",
          marks: "Lab Sheet 07",
          questionEn: String.raw`**Title 7-1 (Scope)**: Global <code>int firstnum = 10;</code> vs local <code>int firstnum = 20;</code> in <code>main()</code>. <code>main()</code> prints <code>20</code> (local shadows global), whereas <code>display()</code> has no local <code>firstnum</code> and prints <code>10</code> (global).
**Title 7-2 (Pass by Address)**: <code>void time(int hms, int *hours, int *min, int *sec)</code> converts <code>36110</code> seconds into <code>10</code> hours, <code>1</code> minute, <code>50</code> seconds via pointer dereferencing.
**More Practice**:
1. Write a recursive C function <code>int sum(int n)</code> that calculates $1 + 2 + \dots + n$ using $\text{sum}(1) = 1$ and $\text{sum}(n) = n + \text{sum}(n-1)$.
2. Write a C function <code>void yrCalc(long totalDays, int *year, int *month, int *day)</code> that accepts total days from <code>1/1/1900</code> and writes the current <code>year</code>, <code>month</code>, and <code>day</code> directly via pointers (assume 1 year = 360 days, 1 month = 30 days).`,
          questionZh: String.raw`**示范 7-1（作用域）**：全局变量 <code>firstnum = 10</code> 在 <code>main()</code> 中被同名局部变量 <code>firstnum = 20</code> 遮蔽，故 <code>main()</code> 输出 <code>20</code>，而 <code>display()</code> 访问全局变量输出 <code>10</code>。
**示范 7-2（按地址传参）**：<code>void time(int hms, int *hours, int *min, int *sec)</code> 将秒数 <code>36110</code> 转换为 <code>10</code> 小时 <code>1</code> 分 <code>50</code> 秒并直接修改调用者变量。
**课后拓展 (More Practice)**：
1. 编写递归函数 <code>int sum(int n)</code>，按 $\text{sum}(1)=1,\; \text{sum}(n)=n+\text{sum}(n-1)$ 计算 $1 \sim n$ 之和。
2. 编写函数 <code>void yrCalc(long totalDays, int *year, int *month, int *day)</code>，接收自 <code>1900年1月1日</code> 起经过的总天数，按每年 360 天、每月 30 天折算当前年、月、日并通过指针直接写回。`,
          solutionEn: String.raw`**Complete C Solution for Lab 07 (More Practice 1 & 2)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

int sum(int n);
void yrCalc(long totalDays, int *year, int *month, int *day);

int main(void) {
    /* --- More Practice 1: Recursive sum(1..n) --- */
    int n;
    printf("Enter a positive integer n for recursive sum(n): ");
    scanf("%d", &amp;n);
    printf("sum(%d) = %d\n\n", n, sum(n));

    /* --- More Practice 2: yrCalc() via Pass-by-Address --- */
    long days;
    int yr = 1900, mo = 1, dy = 1;
    printf("Enter total days since 1/1/1900: ");
    scanf("%ld", &amp;days);

    yrCalc(days, &amp;yr, &amp;mo, &amp;dy);
    printf("Date after %ld days: %d/%d/%d (M/D/Y)\n", days, mo, dy, yr);

    return 0;
}

int sum(int n) {
    if (n &lt;= 1)
        return 1;
    return n + sum(n - 1);
}

void yrCalc(long totalDays, int *year, int *month, int *day) {
    *year  = 1900 + (int)(totalDays / 360);
    long remDays = totalDays % 360;
    *month = 1 + (int)(remDays / 30);
    *day   = 1 + (int)(remDays % 30);
}</pre>`,
          solutionZh: String.raw`**Lab 07 课后拓展 1 & 2 完整解答**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

int sum(int n);
void yrCalc(long totalDays, int *year, int *month, int *day);

int main(void) {
    /* --- 练习 1：递归计算 1 + 2 + ... + n --- */
    int n;
    printf("Enter a positive integer n for recursive sum(n): ");
    scanf("%d", &amp;n);
    printf("sum(%d) = %d\n\n", n, sum(n));

    /* --- 练习 2：yrCalc() 指针传参计算年月日 --- */
    long days;
    int yr = 1900, mo = 1, dy = 1;
    printf("Enter total days since 1/1/1900: ");
    scanf("%ld", &amp;days);

    yrCalc(days, &amp;yr, &amp;mo, &amp;dy);
    printf("Calculated Date: Year = %d, Month = %d, Day = %d\n", yr, mo, dy);

    return 0;
}

int sum(int n) {
    if (n &lt;= 1)
        return 1;          /* 递归基例 Base Case */
    return n + sum(n - 1); /* 递归递推步 Recursive Step */
}

void yrCalc(long totalDays, int *year, int *month, int *day) {
    *year  = 1900 + (int)(totalDays / 360);
    long remDays = totalDays % 360;
    *month = 1 + (int)(remDays / 30);
    *day   = 1 + (int)(remDays % 30);
}</pre>`
        }
      ]
    },

    /* ========================================================================
     * PAPER 3: Labs 08 - 10 (Part 3 Arrays, Strings & Data Files)
     * ====================================================================== */
    {
      year: "Lab 08–10",
      titleShort: "Labs 08–10 (Part 3)",
      titleEn: "Lab Sheets 08–10: 1D/2D Arrays, Character Strings & Data File Streams",
      titleZh: "实验指导书 08–10 全解：一维/二维数组反转映射、字符串递归求长与文件成绩加密",
      summaryEn: "Lab 08 (1D array average, 2D array disp[2][3], copying A[10] into B[10][2] forward & reversed), Lab 09 (Character frequency in string, recursive/static strlength(char *s)), Lab 10 (Reading/writing text files, appending student records with quadratic mark encryption).",
      summaryZh: "涵盖 Lab 08（一维数组求均值、二维数组读写、将 A[10] 正序与逆序拷入 B[10][2]）、Lab 09（统计字符频次、利用 static 变量与递归实现 strlength）、Lab 10（文本文件读写、追加学生成绩记录并用二次多项式加密分数写入文件）。",
      questions: [
        {
          qNum: "Lab 08 · Demo 8-1, 8-2 & More Practice 1",
          topicEn: "Ch 8 — 1D Array Average, 2D Array Traversal & Forward/Reverse Mapping B[10][2]",
          topicZh: "第 8 章 —— 一维数组均值、二维数组遍历与 A[10] 到 B[10][2] 正逆序映射",
          marks: "Lab Sheet 08",
          questionEn: String.raw`**More Practice 1**: Write a C program to:
1. Allow the user to input 10 integer numbers into a 1D array <code>A[10]</code> (e.g. <code>0, 1, 2, 3, 4, 5, 6, 7, 8, 9</code>).
2. Declare a 2D array <code>B[10][2]</code> to copy numbers from <code>A[10]</code>, storing the original order in column 0 (<code>B[i][0] = A[i]</code>) and the reverse order in column 1 (<code>B[i][1] = A[9 - i]</code>), then display <code>B[10][2]</code>.`,
          questionZh: String.raw`**课后拓展 (More Practice 1)**：编写 C 程序完成：
1. 声明一维数组 <code>A[10]</code> 并由用户输入 10 个整数（如 <code>0, 1, 2, ..., 9</code>）。
2. 声明二维数组 <code>B[10][2]</code>，将 <code>A[10]</code> 的元素正序存入第 0 列 <code>B[i][0]</code>，逆序存入第 1 列 <code>B[i][1]</code>（即第 <code>i</code> 行为 <code>{A[i], A[9-i]}</code>），并按矩阵格式打印输出。`,
          solutionEn: String.raw`**Complete C Solution for Lab 08 More Practice 1**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    int A[10];
    int B[10][2];

    printf("Enter 10 integers for array A[10]:\n");
    for (int i = 0; i &lt; 10; i++) {
        scanf("%d", &amp;A[i]);
    }

    /* Copy A[i] to B[i][0] (forward) and A[9 - i] to B[i][1] (reverse) */
    for (int i = 0; i &lt; 10; i++) {
        B[i][0] = A[i];
        B[i][1] = A[9 - i];
    }

    printf("\nB[10][2] = {\n");
    for (int i = 0; i &lt; 10; i++) {
        printf("  %d, %d%s\n", B[i][0], B[i][1], (i &lt; 9) ? "," : " }");
    }
    return 0;
}</pre>`,
          solutionZh: String.raw`**Lab 08 课后拓展完整参考代码**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    int A[10];
    int B[10][2];

    printf("Enter 10 integers for array A[10]:\n");
    for (int i = 0; i &lt; 10; i++) {
        scanf("%d", &amp;A[i]);
    }

    /* 正序存入第 0 列 B[i][0]，逆序存入第 1 列 B[i][1] = A[9 - i] */
    for (int i = 0; i &lt; 10; i++) {
        B[i][0] = A[i];
        B[i][1] = A[9 - i];
    }

    printf("\nB[10][2] = {\n");
    for (int i = 0; i &lt; 10; i++) {
        printf("  %d, %d%s\n", B[i][0], B[i][1], (i &lt; 9) ? "," : " }");
    }
    return 0;
}</pre>
**核心技巧**：长度为 $N=10$ 的数组，首尾对称下标之和恒为 $N - 1 = 9$，因此第 $i$ 个元素的倒数对应元素下标必为 $9 - i$。`
        },
        {
          qNum: "Lab 09 · Demo 9-1 & More Practice 1",
          topicEn: "Ch 9 — Character Frequency with fgets() & Recursive String Length strlength(char *s)",
          topicZh: "第 9 章 —— fgets() 字符频次统计与递归/静态变量求字符串长度 strlength(char *s)",
          marks: "Lab Sheet 09",
          questionEn: String.raw`**Demo 9-1**: Read a line with <code>fgets(str, sizeof(str), stdin);</code> and count how many times character <code>ch</code> appears by looping <code>for (i = 0; str[i] != '\0'; ++i)</code>.
**More Practice 1 · Student skeleton**: Complete the two marked sections to calculate string length recursively using <code>static int c = 0;</code>.
<pre class="code-snippet" data-snippet="student-skeleton">#include &lt;stdio.h&gt;
int strlength(char *s);
int main() {
    // complete your statements here...
    printf("Length = %d\n", strlength(s));
    return 0;
}
int strlength(char *s) {
    static int c = 0;
    while (s[c] != '\0') {
        // complete your statements here...
    }
    return c;
}</pre>`,
          questionZh: String.raw`**示范 9-1**：使用 <code>fgets(str, sizeof(str), stdin)</code> 读取一行字符串。当 <code>str[i] != '\0'</code> 时逐字符检查，统计指定字符出现的次数。
**课后拓展 1 · 学生待补全代码**：补全下方两处标记，使用 <code>static int c = 0;</code> 和递归求字符串长度。
<pre class="code-snippet" data-snippet="student-skeleton">#include &lt;stdio.h&gt;
int strlength(char *s);
int main() {
    // 在此补全代码……
    printf("Length = %d\n", strlength(s));
    return 0;
}
int strlength(char *s) {
    static int c = 0;
    while (s[c] != '\0') {
        // 在此补全代码……
    }
    return c;
}</pre>`,
          solutionEn: String.raw`**Complete C Solution (Both Lab Skeleton Version & Pure Recursive Version)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

int strlength(char *s);
int strlength_pure_rec(const char *s);

int main(void) {
    char s[1000];
    printf("Enter a string: ");
    scanf("%999[^\n]", s); /* Reads line without trailing '\n' */

    printf("Length (static/recursive skeleton) = %d\n", strlength(s));
    printf("Length (pure recursion)            = %d\n", strlength_pure_rec(s));
    return 0;
}

/* Version 1: Matching the exact Lab 09 skeleton with static int c */
int strlength(char *s) {
    static int c = 0;
    while (s[c] != '\0') {
        c++;
        return strlength(s); /* recursive call advances c until '\0' */
    }
    return c;
}

/* Version 2: Clean re-entrant pure recursive strlen (no static state) */
int strlength_pure_rec(const char *s) {
    if (*s == '\0')
        return 0;
    return 1 + strlength_pure_rec(s + 1);
}</pre>`,
          solutionZh: String.raw`**Lab 09 课后拓展完整解答（含指导书框架版与纯递归重入版）**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

int strlength(char *s);
int strlength_pure_rec(const char *s);

int main(void) {
    char s[1000];
    printf("Enter a string: ");
    scanf("%999[^\n]", s); /* 读取整行且不含末尾回车符 '\n' */

    printf("Length (Lab skeleton)   = %d\n", strlength(s));
    printf("Length (Pure recursion) = %d\n", strlength_pure_rec(s));
    return 0;
}

/* 版本一：严格对应指导书 static int c = 0 框架 */
int strlength(char *s) {
    static int c = 0;
    while (s[c] != '\0') {
        c++;
        return strlength(s); /* 递归调用自身直至遇到 '\0' */
    }
    return c;
}

/* 版本二：无副作用的标准纯递归写法（推荐在工程中使用） */
int strlength_pure_rec(const char *s) {
    if (*s == '\0')
        return 0;
    return 1 + strlength_pure_rec(s + 1);
}</pre>`
        },
        {
          qNum: "Lab 10 · Demo 10-1, 10-2 & More Practice 1",
          topicEn: "Ch 10 — Text File I/O & Appending Student Records with Encrypted Marks",
          topicZh: "第 10 章 —— 文本文件读写与追加加密学生成绩记录（fopen \"a\" + pow 加密函数）",
          marks: "Lab Sheet 10",
          questionEn: String.raw`**More Practice 1**: Write a C program to:
1. Ask the user to input the number of records, then open a file (<code>file_Lab_10_Solutions_Ex_01.txt</code>) to let the user input and store each record: <code>student ID</code> (<code>int</code>), <code>student name</code> (<code>char[]</code>), and <code>mark</code> (<code>double</code>).
2. If the file previously exists, **append** (<code>"a"</code>) the information to the file.
3. Declare a function to encrypt the mark using the equation:
   $$\text{markEncrypted} = 2 \cdot \text{pow}(\text{mark}, 2) + 7 \cdot \text{mark} + 3$$
   (For example, <code>mark = 30</code> gives $2(900) + 210 + 3 = 2013.000000$; <code>mark = 65</code> gives <code>8908.000000</code>; <code>mark = 72</code> gives <code>10875.000000</code>.)`,
          questionZh: String.raw`**课后拓展 (More Practice 1)**：编写 C 程序完成：
1. 询问用户要录入的记录条数，打开文件，依次读取每名学生的学号 <code>ID</code>、姓名 <code>Name</code> 和原始成绩 <code>mark</code>。
2. 若文件已存在，则在文件末尾**追加（<code>"a"</code> 模式）**新记录而不覆盖原有内容。
3. 声明并调用加密函数对成绩进行加密后写入文件（指导书输出样例公式为 $\text{markEncrypted} = 2\text{pow}(\text{mark}, 2) + 7\text{mark} + 3$，当输入 <code>30, 65, 72</code> 时分别输出 <code>2013.000000, 8908.000000, 10875.000000</code>）。`,
          solutionEn: String.raw`**Complete C Solution for Lab 10 More Practice 1**:
<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;math.h&gt;

double encryptMark(double mark) {
    return 2.0 * pow(mark, 2) + 7.0 * mark + 3.0;
}

int main(void) {
    int numRecords, id;
    char name[64];
    double mark, encrypted;

    /* Open in "a" (append) mode so existing records are preserved */
    FILE *fptr = fopen("file_Lab_10_Solutions_Ex_01.txt", "a");
    if (fptr == NULL) {
        printf("Error opening file!\n");
        exit(1);
    }

    printf("Enter number of records: ");
    scanf("%d", &amp;numRecords);

    for (int i = 1; i &lt;= numRecords; i++) {
        printf("Enter record %d:\n", i);
        printf("Enter student ID: ");
        scanf("%d", &amp;id);
        printf("Enter student name: ");
        scanf("%63s", name);
        printf("Enter mark: ");
        scanf("%lf", &amp;mark);

        encrypted = encryptMark(mark);
        fprintf(fptr, "ID: %d Name: %s Mark = %f\n", id, name, encrypted);
    }

    fclose(fptr);
    printf("All %d encrypted records successfully saved!\n", numRecords);
    return 0;
}</pre>`,
          solutionZh: String.raw`**Lab 10 课后拓展完整解答**：
<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;math.h&gt;

double encryptMark(double mark) {
    return 2.0 * pow(mark, 2) + 7.0 * mark + 3.0;
}

int main(void) {
    int numRecords, id;
    char name[64];
    double mark, encrypted;

    /* 使用 "a" (append) 模式：文件不存在则创建，已存在则在末尾追加 */
    FILE *fptr = fopen("file_Lab_10_Solutions_Ex_01.txt", "a");
    if (fptr == NULL) {
        printf("Error opening file!\n");
        exit(1);
    }

    printf("Enter number of records: ");
    scanf("%d", &amp;numRecords);

    for (int i = 1; i &lt;= numRecords; i++) {
        printf("Enter record %d:\n", i);
        printf("Enter student ID: ");
        scanf("%d", &amp;id);
        printf("Enter student name: ");
        scanf("%63s", name);
        printf("Enter mark: ");
        scanf("%lf", &amp;mark);

        encrypted = encryptMark(mark);
        fprintf(fptr, "ID: %d Name: %s Mark = %f\n", id, name, encrypted);
    }

    fclose(fptr);
    printf("All %d encrypted records appended successfully!\n", numRecords);
    return 0;
}</pre>`
        }
      ]
    },

    /* ========================================================================
     * PAPER 4: Labs 11 - 14 (Part 4 Pointers, Structs, Dynamic Memory & Bitwise)
     * ====================================================================== */
    {
      year: "Lab 11–14",
      titleShort: "Labs 11–14 (Part 4)",
      titleEn: "Lab Sheets 11–14: Pointers, Structures, Dynamic Linked Queue/Stack, Bitwise Ops & Macros",
      titleZh: "实验指导书 11–14 全解：指针数组互换、结构体传参、动态链表队列/栈、位运算与 #x 宏",
      summaryEn: "Lab 11 (Smallest element via pointer s++, swapping two arrays using pointers), Lab 12 (StudentData struct, -> operator, passing struct to display()), Lab 13 (malloc/calloc/realloc, Linked List Queue & Stack), Lab 14 (typedef prof, bitwise operators on 60 & 13, PrintExpr(#x) macro).",
      summaryZh: "涵盖 Lab 11（指针遍历找最小值、使用指针交换两个数组）、Lab 12（结构体点运算符与箭头运算符 ->、向函数传递结构体）、Lab 13（malloc/calloc/realloc 动态内存、基于单链表的队列 Queue 与栈 Stack 完整实现）、Lab 14（typedef 结构体别名、6 种位运算符实战与 #x 字符串化宏）。",
      questions: [
        {
          qNum: "Lab 11 · Demo 11-1 & More Practice 1",
          topicEn: "Ch 11 — Finding Minimum via Pointer Walk & Swapping Two Arrays Using Pointers",
          topicZh: "第 11 章 —— 指针自增遍历查找最小元素与使用指针交换两个数组全部元素",
          marks: "Lab Sheet 11",
          questionEn: String.raw`**Demo 11-1**: Use pointer <code>int *s = &a[0];</code> and loop <code>for (i = 0; i < 5; i++, s++)</code> to read 5 integers and find the smallest element via <code>*s</code>.
**More Practice 1**: Write a C program to swap two number arrays using pointers.`,
          questionZh: String.raw`**示范 11-1**：令指针 <code>s = &a[0]</code>，通过 <code>for (i = 0; i < 5; i++, s++)</code> 读取 5 个整数并利用 <code>*s</code> 找出最小值。
**课后拓展 (More Practice 1)**：编写 C 程序，使用指针交换两个整型数组中的对应元素。`,
          solutionEn: String.raw`**Complete C Solution for Lab 11 More Practice 1 (Swapping Two Arrays via Pointers)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

void swapArrays(int *p1, int *p2, int n) {
    for (int i = 0; i &lt; n; i++) {
        int temp  = *(p1 + i);
        *(p1 + i) = *(p2 + i);
        *(p2 + i) = temp;
    }
}

int main(void) {
    int a[5] = {10, 20, 30, 40, 50};
    int b[5] = {11, 22, 33, 44, 55};

    printf("Before swap:\n  a: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(a + i));
    printf("\n  b: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(b + i));

    swapArrays(a, b, 5);

    printf("\n\nAfter swapArrays(a, b, 5):\n  a: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(a + i));
    printf("\n  b: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(b + i));
    printf("\n");

    return 0;
}</pre>`,
          solutionZh: String.raw`**Lab 11 课后拓展完整解答（用指针交换两个数组）**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

void swapArrays(int *p1, int *p2, int n) {
    for (int i = 0; i &lt; n; i++) {
        int temp  = *(p1 + i);
        *(p1 + i) = *(p2 + i);
        *(p2 + i) = temp;
    }
}

int main(void) {
    int a[5] = {10, 20, 30, 40, 50};
    int b[5] = {11, 22, 33, 44, 55};

    printf("Before swap:\n  a: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(a + i));
    printf("\n  b: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(b + i));

    swapArrays(a, b, 5);

    printf("\n\nAfter swapArrays(a, b, 5):\n  a: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(a + i));
    printf("\n  b: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(b + i));
    printf("\n");

    return 0;
}</pre>`
        },
        {
          qNum: "Lab 12 · Demo 12-1, 12-2 & More Practice 1",
          topicEn: "Ch 12 — Structure Member Access (.), Pointer Arrow (->) & Passing Struct to Function",
          topicZh: "第 12 章 —— 结构体成员访问 (.)、指针箭头运算符 (->) 与向函数传递结构体",
          marks: "Lab Sheet 12",
          questionEn: String.raw`**Demo 12-1 & 12-2**: Define <code>struct StudentData</code> (using <code>.</code>) and <code>struct person</code> accessed via pointer <code>personPtr = &person1;</code> using <code>personPtr->age</code> and <code>&personPtr->weight</code>.
**More Practice 1**: Write a C program to pass a student structure <code>struct student { char name[50]; int age; };</code> to a <code>display()</code> function showing the name and age information (referring to Program 12.4 in Chapter 12 slides).`,
          questionZh: String.raw`**示范 12-1 & 12-2**：使用点运算符 <code>.</code> 访问 <code>struct StudentData</code>，使用指针与箭头运算符 <code>-></code>（<code>&personPtr->age</code>）读写 <code>struct person</code>。
**课后拓展 (More Practice 1)**：定义 <code>struct student { char name[50]; int age; };</code>，编写程序将该结构体传递给 <code>display()</code> 函数打印姓名与年龄（提供按值传递与按指针传递两种写法）。`,
          solutionEn: String.raw`**Complete C Solution for Lab 12 More Practice 1**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

struct student {
    char name[50];
    int age;
};

/* Pass by value (copies struct) */
void displayByValue(struct student s) {
    printf("\nDisplaying via Pass-by-Value:\n");
    printf("Name: %s\n", s.name);
    printf("Age:  %d\n", s.age);
}

/* Pass by pointer/address (no copy, uses -> operator) */
void displayByPointer(const struct student *ptr) {
    printf("\nDisplaying via Pass-by-Pointer (->):\n");
    printf("Name: %s\n", ptr-&gt;name);
    printf("Age:  %d\n", ptr-&gt;age);
}

int main(void) {
    struct student s1;
    printf("Enter student name: ");
    scanf("%49[^\n]", s1.name);
    printf("Enter age: ");
    scanf("%d", &amp;s1.age);

    displayByValue(s1);
    displayByPointer(&amp;s1);
    return 0;
}</pre>`,
          solutionZh: String.raw`**Lab 12 课后拓展完整解答**：
<pre class="code-snippet">#include &lt;stdio.h&gt;

struct student {
    char name[50];
    int age;
};

/* 方式一：按值传递结构体（函数内部使用点运算符 .） */
void displayByValue(struct student s) {
    printf("\nDisplaying via Pass-by-Value:\n");
    printf("Name: %s\n", s.name);
    printf("Age:  %d\n", s.age);
}

/* 方式二：按地址传递结构体指针（零拷贝开销，使用箭头运算符 ->） */
void displayByPointer(const struct student *ptr) {
    printf("\nDisplaying via Pass-by-Pointer (->):\n");
    printf("Name: %s\n", ptr-&gt;name);
    printf("Age:  %d\n", ptr-&gt;age);
}

int main(void) {
    struct student s1;
    printf("Enter student name: ");
    scanf("%49[^\n]", s1.name);
    printf("Enter age: ");
    scanf("%d", &amp;s1.age);

    displayByValue(s1);
    displayByPointer(&amp;s1);
    return 0;
}</pre>`
        },
        {
          qNum: "Lab 13 · Titles 13-1 to 13-5",
          topicEn: "Ch 13 — malloc(), calloc(), realloc(), Linked-List Queue (FIFO) & Linked-List Stack (LIFO)",
          topicZh: "第 13 章 —— 动态内存分配 (malloc/calloc/realloc) 与单链表队列 (Queue) 及栈 (Stack)",
          marks: "Lab Sheet 13",
          questionEn: String.raw`**Lab 13 Complete Suite**:
- **Title 13-1 & 13-2**: Allocate an array of <code>n</code> integers dynamically using <code>malloc(n * sizeof(int))</code> and <code>calloc(n, sizeof(int))</code>, compute their sum via <code>*(ptr + i)</code>, and release memory with <code>free(ptr)</code>.
- **Title 13-3**: Resize a dynamically allocated block from <code>n1</code> to <code>n2</code> ints using <code>ptr = realloc(ptr, n2 * sizeof(int));</code>.
- **Title 13-4**: Implement a **Queue (FIFO)** using a singly linked list (<code>front</code>, <code>rear</code>, <code>enqueue</code>, <code>dequeue</code>, recursive <code>display</code>).
- **Title 13-5**: Implement a **Stack (LIFO)** using a singly linked list (<code>top</code>, <code>push</code>, <code>pop</code>, <code>Top</code>, <code>isempty</code>, recursive <code>display</code>).`,
          questionZh: String.raw`**Lab 13 五大核心实验全解**：
- **13-1 & 13-2**：分别使用 <code>malloc(n * sizeof(int))</code> 和 <code>calloc(n, sizeof(int))</code> 动态分配数组并求和，最后调用 <code>free(ptr)</code> 释放堆内存。
- **13-3**：使用 <code>realloc(ptr, n2 * sizeof(int))</code> 动态扩容/缩容已分配的内存块并观察地址变化。
- **13-4**：用单链表实现**队列（Queue, 先进先出 FIFO）**，含队头 <code>front</code>、队尾 <code>rear</code>、<code>enqueue</code> 入队、<code>dequeue</code> 出队与递归打印。
- **13-5**：用单链表实现**栈（Stack, 后进先出 LIFO）**，含栈顶 <code>top</code>、<code>push</code> 压栈、<code>pop</code> 弹栈与 <code>Top</code> 查看栈顶。`,
          solutionEn: String.raw`**Key Code Walkthrough for Linked-List Queue (13-4) & Stack (13-5)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

typedef struct node {
    int data;
    struct node *next;
} node;

/* --- STACK (LIFO): push &amp; pop at 'top' (head of list) --- */
void push(node **top, int value) {
    node *tmp = (node *)malloc(sizeof(node));
    if (!tmp) return;
    tmp-&gt;data = value;
    tmp-&gt;next = *top;
    *top = tmp;
}

int pop(node **top) {
    if (*top == NULL) return -1;
    node *tmp = *top;
    int val = tmp-&gt;data;
    *top = (*top)-&gt;next;
    free(tmp);
    return val;
}

/* --- QUEUE (FIFO): enqueue at 'rear', dequeue at 'front' --- */
typedef struct {
    int count;
    node *front;
    node *rear;
} queue;

void enqueue(queue *q, int value) {
    node *tmp = (node *)malloc(sizeof(node));
    if (!tmp) return;
    tmp-&gt;data = value;
    tmp-&gt;next = NULL;
    if (q-&gt;rear != NULL) {
        q-&gt;rear-&gt;next = tmp;
        q-&gt;rear = tmp;
    } else {
        q-&gt;front = q-&gt;rear = tmp;
    }
    q-&gt;count++;
}

int dequeue(queue *q) {
    if (q-&gt;front == NULL) return -1;
    node *tmp = q-&gt;front;
    int val = tmp-&gt;data;
    q-&gt;front = q-&gt;front-&gt;next;
    if (q-&gt;front == NULL) q-&gt;rear = NULL; /* Crucial when queue becomes empty! */
    q-&gt;count--;
    free(tmp);
    return val;
}

int main(void) {
    /* Test Stack: push 10, 20, 30 -> top is 30; pop -> top is 20 */
    node *stackTop = NULL;
    push(&amp;stackTop, 10); push(&amp;stackTop, 20); push(&amp;stackTop, 30);
    printf("Stack popped: %d (new top = %d)\n", pop(&amp;stackTop), stackTop-&gt;data);
    while (stackTop) pop(&amp;stackTop);

    /* Test Queue: enqueue 10, 20, 30 -> dequeue removes 10 first */
    queue q = {0, NULL, NULL};
    enqueue(&amp;q, 10); enqueue(&amp;q, 20); enqueue(&amp;q, 30);
    printf("Queue dequeued: %d (new front = %d)\n", dequeue(&amp;q), q.front-&gt;data);
    while (q.front) dequeue(&amp;q);
    return 0;
}</pre>`,
          solutionZh: String.raw`**Lab 13 单链表栈 (LIFO) 与队列 (FIFO) 核心指针操作精析**：
- **链式栈 <code>push</code>（头插法 $O(1)$）**：新建结点 <code>tmp</code>，令 <code>tmp->next = top; top = tmp;</code>。<code>pop</code> 时保存旧栈顶 <code>tmp = top; top = top->next; free(tmp);</code>。
- **链式队列 <code>enqueue</code>（尾插法 $O(1)$）**：若队列非空，令 <code>q->rear->next = tmp; q->rear = tmp;</code>；若队列为空，则 <code>q->front = q->rear = tmp;</code>。<code>dequeue</code>（头删法 $O(1)$）时移除 <code>q->front</code> 并调用 <code>free(tmp)</code>！`
        },
        {
          qNum: "Lab 14 · Titles 14-1 to 14-3",
          topicEn: "Ch 14 — typedef Struct Alias, 6 Bitwise Operators (60 & 13) & Stringizing Macro #x",
          topicZh: "第 14 章 —— typedef 类型别名、6 大位运算符手算拆解 (a=60, b=13) 与 #x 字符串化宏",
          marks: "Lab Sheet 14",
          questionEn: String.raw`**Title 14-2 (Adapted Bitwise Example)**: Assume 32-bit two's-complement <code>int</code>. Given <code>int a = 60;</code> (<code>0011 1100</code> in the low 8 bits) and <code>int b = 13;</code> (<code>0000 1101</code>), trace the exact decimal output of:
1. <code>c = a & b;</code>
2. <code>c = a | b;</code>
3. <code>c = a ^ b;</code>
4. <code>c = ~a;</code> (stored in signed <code>int c</code>)
5. <code>c = a << 2;</code>
6. <code>c = a >> 2;</code>
**Title 14-3 (Macro Stringizing <code>#x</code>)**: Explain how <code>#define PrintExpr(x) (printf("%s = %d\n", #x, (x)))</code> outputs <code>2+2=4</code> when called as <code>PrintExpr(2+2);</code>.`,
          questionZh: String.raw`**示范 14-2（位运算改编示例）**：假设 <code>int</code> 为 32 位二进制补码。设 <code>int a = 60</code>（低 8 位 <code>0011 1100</code>），<code>int b = 13</code>（低 8 位 <code>0000 1101</code>），结果存入有符号 <code>int c</code>，逐行推导以下 6 条语句的输出：
1. <code>c = a & b;</code>  2. <code>c = a | b;</code>  3. <code>c = a ^ b;</code>  4. <code>c = ~a;</code>  5. <code>c = a << 2;</code>  6. <code>c = a >> 2;</code>
**示范 14-3（预处理器 <code>#x</code> 字符串化运算符）**：解释 <code>#define PrintExpr(x) (printf("%s = %d\n", #x, (x)))</code> 在调用 <code>PrintExpr(2+2);</code> 时为何输出 <code>2+2 = 4</code>。`,
          solutionEn: String.raw`**Bit-by-Bit Derivation (<code>a = 60 = 0011 1100</code>, <code>b = 13 = 0000 1101</code>)**:
1. **Bitwise AND (<code>a & b</code>)**: <code>0011 1100 & 0000 1101 = 0000 1100</code> $= 8 + 4 = \mathbf{12}$.
2. **Bitwise OR (<code>a | b</code>)**: <code>0011 1100 | 0000 1101 = 0011 1101</code> $= 32 + 16 + 8 + 4 + 1 = \mathbf{61}$.
3. **Bitwise XOR (<code>a ^ b</code>)**: <code>0011 1100 ^ 0000 1101 = 0011 0001</code> $= 32 + 16 + 1 = \mathbf{49}$.
4. **Bitwise One's Complement (<code>~a</code>)**: In two's complement arithmetic, for signed integers $x$ with representable $x+1$, $\sim x = -(x + 1)$. Thus for $a = 60$, <code>c = ~a</code> evaluates to $-(60 + 1) = \mathbf{-61}$ (low 8 bits <code>1100 0011</code>).
5. **Left Shift (<code>a << 2</code>)**: Shifts bits left by 2 positions (multiplying by $2^2 = 4$): <code>0011 1100 << 2 = 1111 0000</code> $= 60 \times 4 = \mathbf{240}$.
6. **Right Shift (<code>a >> 2</code>)**: Shifts bits right by 2 positions (dividing by $2^2 = 4$): <code>0011 1100 >> 2 = 0000 1111</code> $= 60 / 4 = \mathbf{15}$.

**Macro Stringizing Operator (<code>#x</code> in Title 14-3)**:
- In a macro definition, <code>#x</code> is the **stringizing operator**: the preprocessor wraps the exact source text of argument <code>x</code> in double quotes (<code>"2+2"</code>), while <code>(x)</code> evaluates the arithmetic expression (<code>(2+2)</code> $= 4$).
- Thus <code>PrintExpr(2+2);</code> expands before compilation into:
  <code>printf("%s = %d\n", "2+2", (2+2));</code> $\implies$ prints <code>2+2 = 4</code>.`,
          solutionZh: String.raw`**逐位手算推导（<code>a = 60 = 0011 1100</code>，<code>b = 13 = 0000 1101</code>）**：
1. **按位与 <code>a & b</code>**（同为 1 才为 1）：<code>0011 1100 & 0000 1101 = 0000 1100</code> $= 8 + 4 = \mathbf{12}$。
2. **按位或 <code>a | b</code>**（有 1 即为 1）：<code>0011 1100 | 0000 1101 = 0011 1101</code> $= 32 + 16 + 8 + 4 + 1 = \mathbf{61}$。
3. **按位异或 <code>a ^ b</code>**（相异为 1，相同为 0）：<code>0011 1100 ^ 0000 1101 = 0011 0001</code> $= 32 + 16 + 1 = \mathbf{49}$。
4. **按位取反 <code>~a</code>**：在题设的补码系统中，对 $x+1$ 可表示的有符号整数可写成 $\sim x = -(x + 1)$。故当 $a = 60$ 时，<code>c = ~a</code> 的有符号十进制值为 $-(60 + 1) = \mathbf{-61}$；若改为无符号变量，则结果应为 <code>UINT_MAX - a</code>。
5. **左移 <code>a << 2</code>**（低位补 0，等价于乘以 $2^2 = 4$）：<code>1111 0000</code> $= 60 \times 4 = \mathbf{240}$。
6. **右移 <code>a >> 2</code>**（等价于整除 $2^2 = 4$）：<code>0000 1111</code> $= 60 / 4 = \mathbf{15}$。

**示范 14-3 字符串化算子 <code>#x</code> 原理解析**：
- 宏定义中的 <code>#x</code> 是预处理器的**字符串化运算符（Stringizing Operator）**，它会把传入的实参源码原封不动地加上双引号变成字符串字面量 <code>"2+2"</code>，而第二个参数 <code>(x)</code> 则正常计算表达式 <code>(2+2)</code> 的值 <code>4</code>。
- 因此 <code>PrintExpr(2+2);</code> 在预处理阶段展开为 <code>printf("%s = %d\n", "2+2", (2+2));</code>，输出 <code>2+2 = 4</code>。`
        }
      ]
    },

    /* ========================================================================
     * PAPER 5: 16 Mini Projects Archive (Parts 1-4)
     * ====================================================================== */
    {
      year: "16 Projects",
      titleShort: "16 Mini Projects",
      titleEn: "16 Hands-On Mini Projects (Parts 1–4 Reference Snippets)",
      titleZh: "16 个分级综合实战项目参考（Parts 1–4 核心代码片段）",
      summaryEn: "All 16 projects across Parts 1–4: Part 1 (Temp Converter, Circle Calc, Base Converter, Compound Interest), Part 2 (Leap Year, 9x9 Table, Number Patterns, Memoized Fibonacci), Part 3 (Array Stats, Palindrome, Caesar Cipher, Word Frequency), Part 4 (Pointer Swap, Student Structs, Dynamic Array realloc, Linked List Phone Book).",
      summaryZh: "完整收录全部 16 个分级实战项目：涵盖温度转换、进制转换、复利表格、闰年与数字金字塔、记忆化斐波那契、数组统计中位数、回文与凯撒密码、文件词频统计 Top 10、动态扩容数组 DynArray 以及支持文件持久化的有序链表电话簿。",
      questions: [
        {
          qNum: "Projects 1.1 – 1.4 (Part 1 · Fundamentals)",
          topicEn: "Ch 1–3 — Temperature Converter, Circle Calculator, Base Converter & Compound Interest",
          topicZh: "第一部分（Ch 1–3）—— 温度转换、圆计算器、任意进制转换器与复利年度报表",
          marks: "Part 1 Projects",
          questionEn: String.raw`**Project 1.1 (Easy)**: Convert temperatures between Celsius, Fahrenheit ($F = \frac{9}{5}C + 32$), and Kelvin ($K = C + 273.15$).
**Project 1.2 (Easy)**: Read radius $r \ge 0$ and print diameter $2r$, circumference $2\pi r$, and area $\pi r^2$ aligned with <code>%8.2f</code>.
**Project 1.3 (Medium)**: Convert a non-negative integer $n$ into Binary (base 2), Octal (base 8), Decimal (base 10), or Hexadecimal (base 16) by repeatedly extracting <code>digits[n % base]</code> and printing in reverse.
**Project 1.4 (Hard)**: Compute compound interest $A = P(1 + \frac{r}{100n})^{nt}$ and print a year-by-year table of Balance and Annual Interest.`,
          questionZh: String.raw`**项目 1.1（基础）**：实现摄氏度 (°C)、华氏度 (°F) 与开尔文 (K) 之间的双向互转。
**项目 1.2（基础）**：读取半径 $r \ge 0$，使用 <code>#define PI</code> 与 <code>%8.2f</code> 对齐打印直径、周长与面积。
**项目 1.3（进阶）**：使用“除基取余、逆序输出”算法将非负整数转换为二进制、八进制、十进制或十六进制（查表 <code>"0123456789ABCDEF"</code>）。
**项目 1.4（挑战）**：计算复利公式 $A = P(1 + \frac{r}{100n})^{nt}$ 并按年打印对齐的本息余额与当年利息报表。`,
          solutionEn: String.raw`**Core Implementation Highlights (Projects 1.3 Base Converter & 1.4 Compound Interest)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

/* Project 1.3: Convert unsigned n to base (2, 8, 10, 16) via remainder stack */
void toBase(unsigned n, int base) {
    char digits[] = "0123456789ABCDEF";
    char buf[64];
    int i = 0;
    if (n == 0) { putchar('0'); return; }
    while (n &gt; 0) {
        buf[i++] = digits[n % base];
        n /= base;
    }
    while (i &gt; 0) putchar(buf[--i]); /* Print in reverse (MSB first) */
}

/* Project 1.4: Year-by-year Compound Interest Table */
void compoundTable(double P, double r, int years, int n) {
    double base = 1.0 + (r / 100.0) / n;
    double prevBal = P;
    printf("\n%-6s %12s %12s\n", "Year", "Balance", "Interest");
    printf("------ ------------ ------------\n");
    for (int y = 1; y &lt;= years; y++) {
        double endBal = P * pow(base, n * y);
        printf("%-6d %12.2f %12.2f\n", y, endBal, endBal - prevBal);
        prevBal = endBal;
    }
}</pre>`,
          solutionZh: String.raw`**核心模块代码精粹（项目 1.3 进制转换 & 项目 1.4 复利报表）**：
- **进制转换核心思想**：<code>n % base</code> 每次提取的是**最低位（LSB）**，存入字符数组 <code>buf[i++]</code> 后，用 <code>while (i > 0) putchar(buf[--i]);</code> 倒序输出即为从高位到低位的正确表示。
- **复利报表格式化**：使用 <code>%-6s</code>（左对齐列宽 6）与 <code>%12.2f</code>（右对齐列宽 12、保留 2 位小数）实现整齐的财务对齐表格。`
        },
        {
          qNum: "Projects 2.1 – 2.4 (Part 2 · Flow of Control)",
          topicEn: "Ch 4–7 — Leap Year Checker, 9x9 Table, Number Pyramid & Memoized Fibonacci",
          topicZh: "第二部分（Ch 4–7）—— 闰年检测器、九九乘法表、数字金字塔与记忆化递归斐波那契",
          marks: "Part 2 Projects",
          questionEn: String.raw`**Project 2.1 (Easy)**: <code>int isLeap(int y)</code> returns <code>(y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)</code> and prints the next 5 leap years.
**Project 2.2 (Easy)**: Print a formatted 9×9 multiplication table with row/column headers using <code>%-4d</code>.
**Project 2.3 (Medium)**: Print right triangle, inverted triangle, and centered palindromic number pyramid (<code>1 2 3 2 1</code>) of height $n$.
**Project 2.4 (Hard)**: Compare naive recursive <code>fibNaive(n)</code> ($O(2^n)$ exponential calls) with memoized <code>fibMemo(n)</code> ($O(n)$ time using global cache <code>long long memo[64]</code>).`,
          questionZh: String.raw`**项目 2.1（基础）**：用一条逻辑表达式 <code>(y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)</code> 判定闰年，并用 <code>while</code> 循环向后扫描输出接下来的 5 个闰年。
**项目 2.2（基础）**：使用双层 <code>for</code> 循环与 <code>%-4d</code> 打印带行列标头的 9×9 乘法表。
**项目 2.3（进阶）**：打印直角三角形、倒立三角形与居中回文数字金字塔（第 $i$ 行先打 $n-i$ 组空格，再正序打 $1 \dots i$，再逆序打 $i-1 \dots 1$）。
**项目 2.4（挑战）**：对比朴素递归 <code>fibNaive(n)</code>（指数级重复计算）与带全局数组缓存 <code>memo[64]</code> 的记忆化递归 <code>fibMemo(n)</code>（线性 $O(n)$ 复杂度）。`,
          solutionEn: String.raw`**Core Implementation Highlights (Project 2.3 Pyramid & Project 2.4 Memoized Fibonacci)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;

/* Project 2.3: Centered Palindromic Number Pyramid */
void pyramid(int n) {
    for (int i = 1; i &lt;= n; i++) {
        for (int s = 0; s &lt; n - i; s++) printf("  ");       /* Leading spaces */
        for (int j = 1; j &lt;= i; j++)     printf("%d ", j);   /* Ascending 1..i */
        for (int j = i - 1; j &gt;= 1; j--) printf("%d ", j);   /* Descending i-1..1 */
        printf("\n");
    }
}

/* Project 2.4: Memoized Recursive Fibonacci */
long long memo[64] = {0};

long long fibMemo(int n) {
    if (n &lt; 2) return n;
    if (memo[n] != 0) return memo[n]; /* Return cached result immediately! */
    memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
    return memo[n];
}</pre>`,
          solutionZh: String.raw`**核心算法亮点**：
- **回文数字金字塔（2.3）**：每行拆分为三个并列的内层循环：① 打印 <code>n - i</code> 个双空格居中对齐；② <code>j</code> 从 <code>1</code> 递增到 <code>i</code>；③ <code>j</code> 从 <code>i - 1</code> 递减回 <code>1</code>。
- **记忆化递归（2.4）**：朴素递归计算 <code>fib(40)</code> 需要上亿次调用，而加入一行 <code>if (memo[n] != 0) return memo[n];</code> 后，每个状态仅计算一次，瞬间算出 <code>fib(50)</code>！`
        },
        {
          qNum: "Projects 3.1 – 3.4 (Part 3 · Completing the Basics)",
          topicEn: "Ch 8–10 — Array Statistics & Median, Palindrome, Caesar Cipher & File Word Frequency",
          topicZh: "第三部分（Ch 8–10）—— 数组统计与中位数、回文检测、凯撒密码与文件词频 Top 10",
          marks: "Part 3 Projects",
          questionEn: String.raw`**Project 3.1 (Easy)**: Compute Count, Sum, Mean, Min, Max, and **Median** (by sorting a copy of the array and taking <code>sorted[n/2]</code> for odd $n$ or <code>(sorted[n/2 - 1] + sorted[n/2]) / 2.0</code> for even $n$).
**Project 3.2 (Easy)**: Case-insensitive palindrome check using two indices <code>i = 0, j = strlen(s) - 1</code> and <code>tolower()</code>.
**Project 3.3 (Medium)**: Encrypt/decrypt messages with Caesar shift cipher preserving case: <code>(*s - 'A' + shift + 26*10) % 26 + 'A'</code>.
**Project 3.4 (Hard)**: Tokenize <code>sample.txt</code> character-by-character with <code>fgetc(fp)</code> and <code>isalpha()</code>, count frequencies in <code>Entry dict[MAX_WORDS]</code>, sort descending, and display Top 10 words.`,
          questionZh: String.raw`**项目 3.1（基础）**：一趟扫描求数组总和、均值、最大/最小值，并对副本数组冒泡排序后求**中位数（Median）**（区分奇偶长度）。
**项目 3.2（基础）**：使用双指针 <code>i = 0, j = n - 1</code> 向中间靠拢，配合 <code>tolower()</code> 实现忽略大小写的回文词判定。
**项目 3.3（进阶）**：实现保留大小写且非字母字符原样保留的凯撒密码加解密器（模 26 循环移位）。
**项目 3.4（挑战）**：用 <code>fgetc(fp)</code> 读取 <code>sample.txt</code>，提取单词转小写后存入结构体数组 <code>Entry dict[MAX_WORDS]</code> 统计词频，按频次降序排序打印前 10 高频词。`,
          solutionEn: String.raw`**Core Implementation Highlights (Project 3.2 Palindrome & Project 3.3 Caesar Cipher)**:
<pre class="code-snippet">#include &lt;string.h&gt;
#include &lt;ctype.h&gt;

/* Project 3.2: Two-pointer case-insensitive palindrome check */
int isPalindrome(const char *s) {
    int n = (int)strlen(s);
    for (int i = 0, j = n - 1; i &lt; j; i++, j--) {
        if (tolower((unsigned char)s[i]) != tolower((unsigned char)s[j]))
            return 0;
    }
    return 1;
}

/* Project 3.3: Case-preserving Caesar Cipher (shift > 0 encrypts, shift < 0 decrypts) */
void caesar(char *s, int shift) {
    for (; *s != '\0'; s++) {
        if (isupper((unsigned char)*s))
            *s = (char)(((*s - 'A' + shift + 26 * 10) % 26) + 'A');
        else if (islower((unsigned char)*s))
            *s = (char)(((*s - 'a' + shift + 26 * 10) % 26) + 'a');
    }
}</pre>`,
          solutionZh: String.raw`**核心实现技巧**：
- **负数取模防越界**：在 C 语言中，负数对正数取模仍为负数（如 <code>-3 % 26 == -3</code>）。因此在凯撒解密（<code>shift < 0</code>）时，加上 <code>26 * 10</code>（26 的倍数）可确保被除数恒为正数，一行代码同时搞定加密与解密！`
        },
        {
          qNum: "Projects 4.1 – 4.4 (Part 4 · Additional Topics)",
          topicEn: "Ch 11–13 — Pointer Swap, Student Structs, Dynamic Array (realloc) & Linked-List Phone Book",
          topicZh: "第四部分（Ch 11–13）—— 指针交换、学生结构体、动态扩容数组与有序链表电话簿",
          marks: "Part 4 Projects",
          questionEn: String.raw`**Project 4.1 (Easy)**: Swap two integers via <code>void swap(int *a, int *b)</code> and print their addresses <code>%p</code> before and after (showing addresses stay fixed while values exchange).
**Project 4.2 (Easy)**: Manage an array of <code>Student { int id; char name[32]; float gpa; }</code> and compute class GPA average.
**Project 4.3 (Medium)**: Implement a resizable <code>DynArray { int *data; size_t size, cap; }</code> supporting <code>append</code> (doubling capacity via <code>realloc</code>), <code>insertAt</code> and <code>removeAt</code> (via <code>memmove</code>), and <code>free</code>.
**Project 4.4 (Hard)**: Implement a sorted singly-linked-list phone book (<code>Node { char name[32], phone[16]; struct Node *next; }</code>) supporting alphabetical <code>addSorted</code>, <code>find</code>, <code>del</code>, file <code>save</code>/<code>load</code> (<code>phone.txt</code>), and <code>freeAll</code>.`,
          questionZh: String.raw`**项目 4.1（基础）**：演示 <code>swap(&x, &y)</code> 前后变量值交换而变量内存地址 <code>&x, &y</code> 保持不变。
**项目 4.2（基础）**：使用 <code>typedef struct</code> 定义学生数组，格式化输出成绩单并计算平均 GPA。
**项目 4.3（进阶）**：封装动态数组 <code>DynArray { int *data; size_t size, cap; }</code>，支持容量倍增扩容（<code>realloc</code>）、按指定下标插入/删除（<code>memmove</code>）及内存释放。
**项目 4.4（挑战）**：构建完整的**按姓名自动字典序排列的单链表电话簿**，支持增、删、查、遍历、<code>phone.txt</code> 文件持久化保存与加载，并在退出时完整释放全部链表结点。`,
          solutionEn: String.raw`**Core Implementation Highlights (Project 4.4 Sorted Linked-List Insertion & Deletion)**:
<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;

typedef struct Node {
    char name[32];
    char phone[16];
    struct Node *next;
} Node;

/* Insert node in alphabetical order by name */
void addSorted(Node **headRef, const char *n, const char *p) {
    Node *x = (Node *)malloc(sizeof(Node));
    if (!x) return;
    strncpy(x-&gt;name, n, 31);  x-&gt;name[31] = '\0';
    strncpy(x-&gt;phone, p, 15); x-&gt;phone[15] = '\0';
    x-&gt;next = NULL;

    /* Case 1: Empty list or new name comes before current head */
    if (*headRef == NULL || strcmp(n, (*headRef)-&gt;name) &lt; 0) {
        x-&gt;next = *headRef;
        *headRef = x;
        return;
    }
    /* Case 2: Walk until cur->next has a name >= n */
    Node *cur = *headRef;
    while (cur-&gt;next != NULL &amp;&amp; strcmp(n, cur-&gt;next-&gt;name) &gt;= 0) {
        cur = cur-&gt;next;
    }
    x-&gt;next = cur-&gt;next;
    cur-&gt;next = x;
}

/* Delete first node matching name */
int deleteByName(Node **headRef, const char *n) {
    Node *cur = *headRef, *prev = NULL;
    while (cur != NULL) {
        if (strcmp(cur-&gt;name, n) == 0) {
            if (prev != NULL) prev-&gt;next = cur-&gt;next;
            else              *headRef   = cur-&gt;next;
            free(cur);
            return 1;
        }
        prev = cur;
        cur = cur-&gt;next;
    }
    return 0;
}</pre>`,
          solutionZh: String.raw`**有序单链表插入与删除黄金模板（Project 4.4 & PPT Ch13）**：
1. **有序插入 <code>addSorted</code>**：分两种情况处理——① 若链表为空或新结点字典序小于头结点（<code>strcmp(n, head->name) < 0</code>），直接头插更新 <code>head</code>；② 否则用 <code>cur</code> 向后探路，当 <code>cur->next</code> 为空或大于等于新结点时停下，执行 <code>x->next = cur->next; cur->next = x;</code>。
2. **安全删除 <code>deleteByName</code>**：维护前驱指针 <code>prev</code> 与当前指针 <code>cur</code>，命中目标后若 <code>prev == NULL</code> 则更新 <code>head = cur->next</code>，否则令 <code>prev->next = cur->next</code>，最后调用 <code>free(cur)</code> 防止内存泄漏！`
        }
      ]
    }
  ]
};

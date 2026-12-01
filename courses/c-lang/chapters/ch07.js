/* Course: c-lang | ch07.js — registered via CourseHub.data("c-lang") */
CourseHub.data("c-lang").ch7 = {
  id: "ch7",
  number: "Chapter 7",
  titleEn: "Modularity Using Functions: Part II",
  titleZh: "第七章：函数与模块化程序设计（下）——作用域、存储类、指针传址与递归",
  subtitleEn: "Variable scope (local vs global & shadowing), storage classes (auto, static, extern, register), pass by reference/address with pointers (* and &), swap case study, and recursion.",
  subtitleZh: "变量作用域（局部与全局、同名遮蔽）、四大存储类别（auto/static/extern/register）、按地址/引用传递与指针参数（* 与 &）、交换两数案例研究及递归算法。",
  examWeight: "重中之重（约 20%，static 静态局部变量追踪、全局变量遮蔽、指针传址返回多值与 swap、递归调用栈必考）",
  keyTakeaways: [
    {
      en: "Every variable has a space dimension (Scope: local vs global) and a time dimension (Lifetime / Storage Class: auto, static, extern, register). If a local variable has the same name as a global variable, the local variable shadows (hides) the global inside that function.",
      zh: "每个变量都具有空间维度（作用域 Scope：局部 vs 全局）与时间维度（生存期 Lifetime / 存储类：auto, static, extern, register）。当局部变量与全局变量同名时，在该函数内部局部变量会遮蔽（Shadow）全局变量（就近原则）。"
    },
    {
      en: "A static local variable (static int n = 0;) is initialized ONLY ONCE and retains its value across multiple function calls for the entire life of the program, while its scope remains strictly local to that function.",
      zh: "静态局部变量（static int n = 0;）在整个程序运行期间仅初始化一次，函数返回后其内存不销毁、数值跨调用持久保留，但其作用域仍然严格局限于该函数内部。"
    },
    {
      en: "To let a called function modify the caller's variables or return multiple values, pass the variables' addresses (&x) into pointer parameters (int *p) and dereference them with the indirection operator (*p).",
      zh: "若要让被调函数修改主调函数的变量或“返回多个值”，必须将变量的地址（&x）传给指针形参（int *p），并在函数内部通过间接寻址/解引用运算符（*p）直接读写原内存单元。"
    },
    {
      en: "Every recursive function requires (1) a Base Case that stops recursion and (2) a Recursive Step that reduces the problem toward the base case. When iteration and recursion are equally simple, iteration is preferred for faster execution and lower memory overhead.",
      zh: "任何递归函数都必须包含：① 终止递归的基准情形（Base Case）；② 向基准情形收敛的递归推进步（Recursive Step）。若迭代与递归实现难度相当，优先选用迭代（循环），因为迭代无函数压栈开销、执行更快且更省内存。"
    }
  ],
  sections: [
    {
      id: "7.1",
      titleEn: "7.1 Variable Scope: Local vs. Global Variables & Shadowing",
      titleZh: "7.1 变量的作用域（Scope）：局部变量、全局变量与同名遮蔽",
      intuition: {
        en: String.raw`<p><strong>Scope</strong> is the <em>space dimension</em> of a variable—the region of the program where the variable's name is valid and "known."</p>
        <ul>
          <li><strong>Local Variables (Private Hotel Rooms):</strong> Variables declared inside a function (including its formal parameters) live in that function's private room. Other functions cannot see or touch them, and two different functions can each have a local variable named <code>secnum</code> without any conflict.</li>
          <li><strong>Global Variables (Public Lobby Whiteboard):</strong> Variables declared <em>outside</em> of all functions sit in the public lobby. Every function defined after the global declaration can read and overwrite it—unless that function declares a local variable with the exact same name (which <strong>shadows</strong> the global variable inside that room!).</li>
        </ul>`,
        zh: String.raw`<p><strong>作用域（Scope）</strong>代表变量的<strong>空间维度</strong>——即在源程序的哪些区域内该变量名是合法可见的：</p>
        <ul>
          <li><strong>局部变量（Local Variables —— 函数私密房间）：</strong>在函数体内部声明的变量（以及形参）仅对该函数自身可见。两个不同函数各自声明同名局部变量 <code>secnum</code>，占据的是完全不同的栈内存，互不干扰。</li>
          <li><strong>全局变量（Global Variables —— 大厅公共白板）：</strong>在所有函数外部声明的变量，从声明处往下对所有函数公开可见。任何函数对全局变量的修改都会永久生效；但如果某个函数内部声明了与全局变量<strong>同名</strong>的局部变量，则在该函数内遵循<strong>“局部优先/同名遮蔽（Shadowing）”</strong>原则，只访问自己的局部变量！</li>
        </ul>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Textbook Program 7.1 & Lab 07 Title 7-1 — Tracing Local vs Global Scope",
          labelZh: "教材 Program 7.1 与实验 07 第 1 题：局部变量与全局变量轨迹深度追踪",
          contentEn: String.raw`<p><strong>1. Textbook Program 7.1 Trace:</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int firstnum = 10;      /* Global variable: known to both main() and valfun() */
void valfun(void);

int main(void)
{
    int secnum = 20;    /* Local to main() */
    printf("From main(): firstnum = %d\n", firstnum);        /* 10 */
    printf("From main(): secnum = %d\n", secnum);            /* 20 */

    valfun();

    printf("From main() again: firstnum = %d\n", firstnum);  /* 40 (changed by valfun!) */
    printf("From main() again: secnum = %d\n", secnum);      /* 20 (main's local unchanged!) */
    return 0;
}

void valfun(void)
{
    int secnum = 30;    /* Local to valfun() — separate from main's secnum! */
    printf("From valfun(): firstnum = %d\n", firstnum);      /* 10 */
    printf("From valfun(): secnum = %d\n", secnum);          /* 30 */
    firstnum = 40;      /* Modifies the GLOBAL firstnum! */
    return;
}</pre>
          <p><strong>2. Variable Shadowing (Lab Sheet 07 Title 7-1):</strong> What if <code>main()</code> also declares a local <code>int firstnum = 20;</code> while global <code>int firstnum = 10;</code> exists?</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int firstnum = 10;      /* Global firstnum */
void display(void);

int main(void)
{
    int firstnum = 20;  /* Local firstnum SHADOWS global firstnum inside main()! */
    printf("In main(): firstnum = %d\n", firstnum);   /* Prints 20 (local) */
    display();
    return 0;
}

void display(void)
{
    /* No local firstnum here -> searches global scope and finds 10! */
    printf("In display(): firstnum = %d\n", firstnum); /* Prints 10 (global) */
}</pre>`,
          contentZh: String.raw`<p><strong>1. 教材 Program 7.1 经典追踪：</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int firstnum = 10;      /* 全局变量：对 main() 和 valfun() 均可见 */
void valfun(void);

int main(void)
{
    int secnum = 20;    /* main() 的局部变量 */
    printf("From main(): firstnum = %d\n", firstnum);        /* 输出 10 */
    printf("From main(): secnum = %d\n", secnum);            /* 输出 20 */

    valfun();

    printf("From main() again: firstnum = %d\n", firstnum);  /* 输出 40（被 valfun 改写了全局！） */
    printf("From main() again: secnum = %d\n", secnum);      /* 输出 20（main 自己的局部未变！） */
    return 0;
}

void valfun(void)
{
    int secnum = 30;    /* valfun() 的局部变量 —— 与 main 的 secnum 是两个独立变量！ */
    printf("From valfun(): firstnum = %d\n", firstnum);      /* 输出 10 */
    printf("From valfun(): secnum = %d\n", secnum);          /* 输出 30 */
    firstnum = 40;      /* 因为 valfun 没有局部 firstnum，此处直接修改全局变量 firstnum！ */
    return;
}</pre>
          <p><strong>2. 同名遮蔽效应（Shadowing —— 实验 07 Title 7-1）：</strong>当全局有 <code>int firstnum = 10;</code>，而 <code>main()</code> 内部又声明了同名的 <code>int firstnum = 20;</code> 时：</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int firstnum = 10;      /* 全局 firstnum */
void display(void);

int main(void)
{
    int firstnum = 20;  /* 局部 firstnum 在 main() 内遮蔽了全局 firstnum！ */
    printf("In main(): firstnum = %d\n", firstnum);    /* 输出 20（就近访问局部） */
    display();
    return 0;
}

void display(void)
{
    /* display() 内没有局部 firstnum，自动向全局存储区查找，找到全局的 10！ */
    printf("In display(): firstnum = %d\n", firstnum); /* 输出 10（访问全局） */
}</pre>`,
          noteEn: String.raw`<strong>When to use vs. Misuse of Globals:</strong> Global scope is great for <strong>symbolic constants</strong> (<code>#define</code>) and <strong>function prototypes</strong>. However, using global <em>variables</em> should almost always be avoided: they destroy function independence and make tracking down bugs in large programs extremely difficult.`,
          noteZh: String.raw`<strong>全局变量使用规范（PPT 重点）：</strong>将符号常量（<code>#define</code>）和函数原型放在全局区域是非常好的编程习惯；但除了极少数特殊情况外，<strong>应尽量避免使用全局变量</strong>，因为全局变量破坏了函数的独立性与封装性，一旦数值出错很难定位是哪个函数篡改的。`
        }
      ]
    },
    {
      id: "7.2",
      titleEn: "7.2 Variable Storage Classes: auto, static, extern, register",
      titleZh: "7.2 变量的存储类别与生存期：auto、static、extern 与 register",
      intuition: {
        en: String.raw`<p>While <strong>Scope</strong> answers <em>"Where can this variable be seen?"</em> (space dimension), <strong>Storage Class</strong> answers <em>"Where is it stored, and how long does its memory stay alive?"</em> (time dimension / <strong>lifetime</strong>). C provides four storage classes: <code>auto</code>, <code>static</code>, <code>extern</code>, and <code>register</code>.</p>`,
        zh: String.raw`<p>如果说<strong>作用域（Scope）</strong>是变量的“空间维度”（在哪里可见），那么<strong>存储类别（Storage Class）</strong>决定的就是变量的“时间维度”——即<strong>生存期（Lifetime：内存何时分配、何时释放）</strong>以及物理存储位置（内存栈区、静态数据区还是 CPU 寄存器）。C 语言共有四大存储类关键字：<code>auto</code>、<code>static</code>、<code>extern</code> 和 <code>register</code>。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "The Four Storage Classes (Local vs Global Rules & static Persistence)",
          labelZh: "四大存储类详解（局部 vs 全局对照表与 static 跨调用记忆特性）",
          contentEn: String.raw`<p><strong>1. Block-Scope Declarations (<code>auto</code>, <code>static</code>, <code>register</code>, or <code>extern</code>):</strong></p>
          <ul>
            <li><strong><code>auto</code> (Automatic — default for all local variables):</strong> E.g., <code>auto int num;</code> (same as <code>int num;</code>). An ordinary automatic object lives during execution of its block; its name is visible only in its block scope. Uninitialized <code>auto</code> variables contain garbage.</li>
            <li><strong><code>static</code> Local (Persistent across calls):</strong> E.g., <code>static int n = 0;</code>. Created and initialized <strong>only once</strong> (at compile/load time; defaults to <code>0</code> if not explicitly initialized). The variable <strong>remains in existence for the life of the program</strong> and retains its last value between calls, even though its scope is still local to that function!</li>
            <li><strong><code>register</code> (CPU Register storage):</strong> E.g., <code>register int dist;</code>. Same lifetime as <code>auto</code>, but asks the compiler to keep the variable in a high-speed CPU register. Rarely used in application code because modern compilers optimize registers automatically, and switches to <code>auto</code> if registers are full. (Note: You cannot apply the address operator <code>&amp;</code> to a <code>register</code> variable!)</li>
          </ul>
          <p><strong>2. Global Variable Storage Classes (<code>extern</code> and <code>static</code>):</strong></p>
          <ul>
            <li><strong><code>extern</code> (Extend global scope across files):</strong> E.g., <code>extern int price;</code>. Does <strong>not</strong> allocate new storage! It declares an object with linkage whose definition can be in this or another translation unit. Such a declaration is also permitted inside a block.</li>
            <li><strong><code>static</code> Global (File privacy / Internal linkage):</strong> E.g., <code>static float yield;</code> at top of file. Prevents a global variable from being extended into a second source file via <code>extern</code>, keeping it private to the file in which it is declared.</li>
          </ul>
          <pre class="code-snippet">/* Comparing auto vs static local variable across 3 calls (PPT Output Trace) */
#include &lt;stdio.h&gt;

void testAuto(void) {
    auto int num = 0;     /* Re-created &amp; reset to 0 on EVERY call */
    printf("auto num = %d\n", num);
    num++;
}

void testStatic(void) {
    static int num = 0;   /* Initialized ONLY ONCE; keeps value between calls! */
    printf("static num = %d\n", num);
    num++;
}

int main(void) {
    testAuto();   testAuto();   testAuto();    /* Prints: 0, 0, 0 */
    testStatic(); testStatic(); testStatic();  /* Prints: 0, 1, 2 */
    return 0;
}</pre>`,
          contentZh: String.raw`<p><strong>1. 块作用域声明（可使用 auto、static、register，也可使用 extern 声明具有链接的对象）：</strong></p>
          <ul>
            <li><strong><code>auto</code>（自动变量 —— 局部变量的默认类别）：</strong>如 <code>auto int num;</code>（平时简写为 <code>int num;</code>）。普通自动对象的生命周期对应所在块的执行；标准不要求用栈实现。若未显式赋初值，其内容为随机垃圾值。</li>
            <li><strong><code>static</code> 局部变量（静态局部变量 —— 考试头号宠儿！）：</strong>如 <code>static int num = 0;</code>。<strong>只在程序编译/加载时初始化唯一的一次</strong>（若不写初值，系统自动默认初始化为 <code>0</code>）。函数执行完毕返回后，它的存储空间<strong>不会释放</strong>，下一次再调用该函数时，它依然保留着上一次离开时的值！但注意：它的<strong>作用域仍然是局部的</strong>，其他函数无权访问它。</li>
            <li><strong><code>register</code>（寄存器变量）：</strong>如 <code>register int dist;</code>。生存期与 <code>auto</code> 完全相同，只是建议编译器将其存放在 CPU 内部的高速寄存器中。教材指出：应用程序几乎不需要手写 <code>register</code>（现代编译器会自动优化寄存器分配，且超出容量时会自动降级为 <code>auto</code>；此外不能对 <code>register</code> 变量取地址 <code>&amp;</code>）。</li>
          </ul>
          <p><strong>2. 全局变量的两种存储类修饰（<code>extern</code> 与 <code>static</code>）：</strong></p>
          <ul>
            <li><strong><code>extern</code>（声明具有链接的对象，可用于文件或块作用域）：</strong>如 <code>extern int sum;</code>。注意：含 <code>extern</code> 的声明<strong>不会分配任何新的内存空间</strong>！它声明具有链接的对象，其定义可以位于当前或其他翻译单元。</li>
            <li><strong><code>static</code> 全局变量（本文件私有保护）：</strong>在函数外部顶层写 <code>static float yield;</code>，作用是<strong>禁止其他源文件通过 <code>extern</code> 借用该全局变量</strong>，将其作用域严格封锁在当前单个源文件内部，提供文件级隐私保护。</li>
          </ul>
          <pre class="code-snippet">/* PPT 经典对比：auto 局部变量 vs static 局部变量连续调用 3 次 */
#include &lt;stdio.h&gt;

void testAuto(void) {
    auto int num = 0;     /* 每次调用都重新创建并赋为 0 */
    printf("The value of the automatic variable num is %d\n", num);
    num++;
}

void testStatic(void) {
    static int num = 0;   /* 仅第一次初始化为 0，跨调用持久记忆！ */
    printf("The value of the static variable num is now %d\n", num);
    num++;
}

int main(void) {
    testAuto();   testAuto();   testAuto();    /* 连续输出三次 0：0, 0, 0 */
    testStatic(); testStatic(); testStatic();  /* 依次递增输出：0, 1, 2 */
    return 0;
}</pre><p><strong>注意：</strong>块作用域允许 <code>extern int price;</code>；它不会创建自动局部对象，定义可以位于当前或其他翻译单元。普通自动对象的生命周期对应其所在块的执行。</p>`
        }
      ]
    },
    {
      id: "7.3",
      titleEn: "7.3 Pass by Reference (Addresses & Pointers) & Case Study: Swapping Values",
      titleZh: "7.3 按引用/地址传递（指针形参）与经典案例：交换两个变量的值（Swap）",
      intuition: {
        en: String.raw`<p>In Chapter 6 we saw that <strong>Pass by Value</strong> gives the called function only a photocopy of the caller's variables, and <code>return</code> can send back at most one number. What if a function needs to <strong>swap two variables</strong> in <code>main()</code>, or <strong>return three values at once</strong> (like converting total seconds into hours, minutes, and seconds)?</p>
        <p>Instead of passing copies of the values, we pass the <strong>memory addresses</strong> of the caller's variables using the address-of operator <code>&amp;</code>! The called function stores those addresses in <strong>pointer parameters</strong> (<code>int *p</code>) and uses the <strong>indirection (dereference) operator <code>*</code></strong> (<code>*p</code>) to reach directly into <code>main()</code>'s memory boxes and modify them!</p><p><strong>C terminology:</strong> C always passes argument values, including pointer values. “Pass by address” describes what the copied pointer lets the callee access; it is not C++ reference passing.</p>`,
        zh: String.raw`<p>在第六章中，按值传递（Pass by Value）只给被调函数传了一份“复印件”，且 <code>return</code> 最多只能返回一个值。如果我们需要写一个函数<strong>交换 <code>main()</code> 中两个变量的值</strong>，或者需要一个函数<strong>同时返回多个结果</strong>（如实验 07 把总秒数换算成时、分、秒三个值），该怎么办？</p>
        <p>答案是<strong>按引用/按地址传递（Pass by Reference / Address）</strong>：调用时用取地址符 <code>&amp;</code> 把主调函数变量的<strong>门牌号（内存地址）</strong>传过去（正如我们一直在用的 <code>scanf("%d", &amp;n)</code>！）；被调函数用<strong>指针变量（Pointer，形如 <code>int *p</code>）</strong>收下这个门牌号，再通过<strong>间接寻址/解引用运算符 <code>*</code>（写成 <code>*p</code>）</strong>顺着地址直接找到并修改主调函数里的原变量！</p><p><strong>术语说明：</strong>C 的所有参数均按值传递，指针值也会被复制；“传地址”指利用复制的指针访问原对象，与 C++ 引用参数不同。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Pointers, Indirection Operator (*) & Returning Multiple Values",
          labelZh: "指针声明、间接寻址运算符（*）与利用指针形参返回多个值",
          contentEn: String.raw`<p><strong>Three Essential Pointer Operations:</strong></p>
          <ol>
            <li><strong>Address Operator (<code>&amp;</code>):</strong> <code>&amp;num</code> evaluates to the memory address where variable <code>num</code> is stored.</li>
            <li><strong>Pointer Declaration (<code>type *ptr</code>):</strong> <code>int *numAddr;</code> declares that <code>numAddr</code> is a <strong>pointer variable</strong> capable of storing the address of an <code>int</code> variable (read as: <em>"the variable pointed to by <code>numAddr</code> is an <code>int</code>"</em>).</li>
            <li><strong>Indirection / Dereference Operator (<code>*ptr</code>):</strong> Once <code>numAddr = &amp;num;</code>, writing <code>*numAddr</code> accesses the actual variable <code>num</code> at that address (indirect addressing). Reading <code>*numAddr</code> gives <code>num</code>'s value; assigning <code>*numAddr = 158;</code> changes <code>num</code> to <code>158</code>!</li>
          </ol>
          <p><strong>Case Study — Swapping Two Values (Textbook Program 7.10):</strong></p>
          <p>Swapping two variables requires a 3-step algorithm with a temporary variable <code>temp</code>, plus pointer parameters so the swap affects the caller's variables:</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

void swap(float *num1Addr, float *num2Addr);   /* Prototype with pointer types */

int main(void)
{
    float firstnum = 20.5f, secnum = 6.25f;
    printf("Before swap: firstnum = %.2f, secnum = %.2f\n", firstnum, secnum);

    swap(&amp;firstnum, &amp;secnum);   /* Pass ADDRESSES using &amp; */

    printf("After swap : firstnum = %.2f, secnum = %.2f\n", firstnum, secnum);
    return 0;
}

void swap(float *num1Addr, float *num2Addr)
{
    float temp;
    temp      = *num1Addr;   /* 1. Save value pointed to by num1Addr in temp */
    *num1Addr = *num2Addr;   /* 2. Copy value at num2Addr into *num1Addr */
    *num2Addr = temp;        /* 3. Copy temp into *num2Addr */
}</pre>`,
          contentZh: String.raw`<p><strong>指针三步曲（Address $\to$ Pointer $\to$ Dereference）：</strong></p>
          <ol>
            <li><strong>取地址运算符 <code>&amp;</code>：</strong><code>numAddr = &amp;num;</code> 获取变量 <code>num</code> 的内存地址。</li>
            <li><strong>指针变量声明 <code>type *ptr</code>：</strong><code>int *numAddr;</code> 声明 <code>numAddr</code> 是一个指向整型变量的指针（专门用来存放 <code>int</code> 变量的地址）。</li>
            <li><strong>间接寻址/解引用运算符 <code>*</code>（Indirection Operator）：</strong>在使用指针时，<code>*numAddr</code> 代表<strong>“地址存放在 <code>numAddr</code> 中的那个目标变量本身”</strong>。执行 <code>*numAddr = 158;</code> 就等价于直接把 <code>num</code> 的值改成了 <code>158</code>！</li>
          </ol>
          <p><strong>教材 7.3 节核心案例研究——交换两个变量的值（Swapping Values, Program 7.10）：</strong></p>
          <p>为什么按值传递写 <code>void badSwap(int a, int b)</code> 永远无法交换主调函数中的 <code>x, y</code>？因为它只把函数内部的两份复印件交换了，栈帧一销毁就烟消云散！正确的 <code>swap</code> 必须<strong>传地址（<code>&amp;</code>）+ 用指针接收（<code>*</code>）+ 三步临时变量交换法</strong>：</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

void swap(float *num1Addr, float *num2Addr);   /* 原型：两个 float 指针参数 */

int main(void)
{
    float firstnum = 20.5f, secnum = 6.25f;
    printf("Before swap: firstnum = %.2f, secnum = %.2f\n", firstnum, secnum);

    swap(&amp;firstnum, &amp;secnum);   /* 调用时必须加上取地址符 &amp; ！ */

    printf("After swap : firstnum = %.2f, secnum = %.2f\n", firstnum, secnum);
    return 0;
}

void swap(float *num1Addr, float *num2Addr)
{
    float temp;
    temp      = *num1Addr;   /* ① 先把第一个变量的值备份到临时变量 temp */
    *num1Addr = *num2Addr;   /* ② 把第二个变量的值赋给第一个变量 */
    *num2Addr = temp;        /* ③ 把备份的 temp 赋给第二个变量 */
}</pre>`,
          noteEn: String.raw`Now you see why <code>scanf("%d", &amp;n)</code> has always required the <code>&amp;</code> operator! Because <code>scanf</code> is a called function that needs to store the number it reads into <code>main()</code>'s variable <code>n</code>, so you must pass <code>n</code>'s address <code>&amp;n</code>!`,
          noteZh: String.raw`<strong>恍然大悟时刻（网站 7.3 思考题）：</strong>为什么从第一章起我们写 <code>scanf("%d", &amp;n)</code> 都必须加 <code>&amp;</code>？因为 <code>scanf</code> 就是一个被调函数，它要把从键盘读到的数值写入 <code>main()</code> 的变量 <code>n</code> 中，按值传递做不到，所以必须传 <code>n</code> 的地址 <code>&amp;n</code>！`
        }
      ]
    },
    {
      id: "7.4",
      titleEn: "7.4 Recursion & Common Programming Errors",
      titleZh: "7.4 递归函数（Recursion）与第七章常见错误总结",
      intuition: {
        en: String.raw`<p>A <strong>recursive function</strong> is a function that calls itself (<strong>direct recursion</strong>) or calls a second function that calls the first function back (<strong>indirect / mutual recursion</strong>). Every valid recursive function works like a chain of dominoes: it reduces a size-$n$ problem into a slightly smaller size-$(n-1)$ version of the exact same problem (the <strong>recursive case</strong>), until it hits a simple, non-recursive <strong>base case</strong> that stops the chain!</p>`,
        zh: String.raw`<p><strong>递归函数（Recursive Function）</strong>是指在函数体内直接调用自身（<strong>直接递归 Direct Recursion</strong>），或通过调用另一个函数再间接调用自身（<strong>间接/互递归 Indirect/Mutual Recursion</strong>）的函数。构造任何递归算法都必须回答两个根本问题：</p>
        <ol>
          <li><strong>基准情形（Base Case / 初始终止条件）是什么？</strong>（最简单的、无需递归就能直接给出答案的情形，如 $0! = 1$。）</li>
          <li><strong>递归推进步（Recursive Case）如何把第 $n$ 阶问题化归为更小的第 $n-1$ 阶同类问题？</strong>（如 $n! = n \times (n-1)!$。）</li>
        </ol>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Recursive Factorial Stack Trace & Recursion vs. Iteration",
          labelZh: "阶乘递归调用栈全过程剖析与“递归 vs 迭代”性能权衡",
          contentEn: String.raw`<pre class="code-snippet">/* Recursive vs Iterative Factorial */
long factorialRec(int n)
{
    if (n &lt;= 1)
        return 1;                        /* 1. Base case: stops recursion */
    else
        return n * factorialRec(n - 1);  /* 2. Recursive case: moves toward base */
}

long factorialIter(int n)
{
    long fact = 1;
    for ( ; n &gt; 1; n--)
        fact = fact * n;
    return fact;
}</pre>
          <p><strong>Call Stack Trace for <code>factorialRec(3)</code>:</strong></p>
          <ol>
            <li><strong>Winding (Pushing Stack Frames):</strong>
              <ul>
                <li><code>factorialRec(3)</code> pauses to compute <code>3 * factorialRec(2)</code>;</li>
                <li><code>factorialRec(2)</code> pauses to compute <code>2 * factorialRec(1)</code>;</li>
                <li><code>factorialRec(1)</code> hits the base case <code>n &lt;= 1</code> and immediately returns <code>1</code>!</li>
              </ul>
            </li>
            <li><strong>Unwinding (Popping &amp; Multiplying):</strong>
              <ul>
                <li><code>factorialRec(2)</code> receives <code>1</code>, computes $2 \times 1 = 2$, and returns <code>2</code>;</li>
                <li><code>factorialRec(3)</code> receives <code>2</code>, computes $3 \times 2 = 6$, and returns <code>6</code> to <code>main()</code>.</li>
              </ul>
            </li>
          </ol>
          <p><strong>Recursion vs. Iteration Rule (PPT Summary):</strong> Any recursive function can be rewritten iteratively using a loop. If a problem solution can be expressed iteratively or recursively with equal ease, <strong>the iterative (repetitive) solution is preferable</strong> because it executes faster (no function call overhead) and uses far less stack memory ($O(1)$ vs $O(n)$ stack frames).</p>`,
          contentZh: String.raw`<pre class="code-snippet">/* 递归版阶乘 vs 迭代（循环）版阶乘 */
long factorialRec(int n)
{
    if (n &lt;= 1)
        return 1;                        /* ① 基准情形（Base Case）：终止递归 */
    else
        return n * factorialRec(n - 1);  /* ② 递归步（Recursive Step）：向基准收敛 */
}

long factorialIter(int n)
{
    long fact = 1;
    for ( ; n &gt; 1; n--)
        fact = fact * n;
    return fact;
}</pre>
          <p><strong>调用 <code>factorialRec(3)</code> 的调用栈“递推压栈 + 回归弹栈”全过程：</strong></p>
          <ol>
            <li><strong>递推阶段（Winding —— 不断压入新栈帧）：</strong>
              <ul>
                <li><code>factorialRec(3)</code> 挂起等待 <code>3 * factorialRec(2)</code>；</li>
                <li><code>factorialRec(2)</code> 挂起等待 <code>2 * factorialRec(1)</code>；</li>
                <li><code>factorialRec(1)</code> 命中基准条件 <code>n &lt;= 1</code>，直接返回 <code>1</code>！</li>
              </ul>
            </li>
            <li><strong>回归阶段（Unwinding —— 逐层弹栈回代）：</strong>
              <ul>
                <li><code>factorialRec(2)</code> 拿到 <code>1</code>，算出 $2 \times 1 = 2$ 并弹栈返回 <code>2</code>；</li>
                <li><code>factorialRec(3)</code> 拿到 <code>2</code>，算出 $3 \times 2 = 6$ 并弹栈返回 <code>6</code> 给 <code>main()</code>。</li>
              </ul>
            </li>
          </ol>
          <p><strong>递归 vs 迭代黄金准则（PPT 结论必考）：</strong>任何递归函数都可以改写为非递归的循环（迭代）形式。如果一个问题用循环和用递归写起来同样简单直观，<strong>应当优先选择循环（Repetitive/Iterative）方案</strong>，因为递归每次自我调用都要在栈上分配新栈帧并保存寄存器现场，而循环<strong>执行速度更快、占用内存更少</strong>。</p>`
        },
        {
          type: "warning",
          labelEn: "Common Programming Errors in Chapter 7",
          labelZh: "第七章四大常见编程错误汇总",
          contentEn: String.raw`<ol>
            <li><strong>Unintentional Variable Shadowing:</strong> Using the same name for a local variable as a global variable, accidentally hiding the global variable inside that function.</li>
            <li><strong>Confusing a Pointer Address (<code>p</code>) with the Dereferenced Value (<code>*p</code>):</strong> Writing <code>p = 10;</code> (which corrupts the memory address stored in the pointer!) instead of <code>*p = 10;</code> (which changes the value of the pointed-to variable).</li>
            <li><strong>Forgetting the Address Operator <code>&amp;</code> in a Pass-by-Reference Call:</strong> Declaring <code>void swap(int *a, int *b)</code> but calling <code>swap(x, y)</code> instead of <code>swap(&amp;x, &amp;y)</code>.</li>
            <li><strong>Omitting or Never Reaching the Base Case in Recursion:</strong> E.g., forgetting <code>if (n &lt;= 1) return 1;</code>, or calling <code>factorial(-1)</code> when the base case only tests <code>if (n == 0)</code>—resulting in <strong>infinite recursion</strong> and a Stack Overflow crash!</li>
          </ol>`,
          contentZh: String.raw`<ol>
            <li><strong>无意中发生同名遮蔽（Shadowing）：</strong>局部变量与全局变量起了相同的名字，导致在函数内部修改的只是局部变量，全局变量根本没变。</li>
            <li><strong>混淆指针本身（<code>p</code>，存放地址）与解引用后的目标变量（<code>*p</code>，存放数值）：</strong>在函数内误写成 <code>p = 20;</code>（把指针指向改成了非法地址 20）而非 <code>*p = 20;</code>。</li>
            <li><strong>调用指针形参函数时漏写取地址符 <code>&amp;</code>：</strong>形参声明为指针 <code>int *p</code>，调用时却直接传了变量值 <code>fun(x)</code> 而非地址 <code>fun(&amp;x)</code>。</li>
            <li><strong>递归函数漏写基准情形（Base Case）或无法向基准收敛：</strong>例如只写 <code>if (n == 0) return 1;</code> 却传入负数 <code>factorial(-1)</code>，导致递归永不停止，最终耗尽调用栈引发栈溢出（Stack Overflow）崩溃！</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "c-lang-ch7-lec1",
      sourceEn: "Lab Sheet 07 (Title 7-2) — Converting Seconds to Hours, Minutes, Seconds via Pointers",
      sourceZh: "实验 07 核心题（Title 7-2）：用指针参数实现秒数转换 void time(int hms, int *hours, int *min, int *sec)",
      questionEn: String.raw`<p>Write a C function <code>void time(int hms, int *hours, int *min, int *sec)</code> that accepts a total number of seconds <code>hms</code> (e.g., <code>36110</code> seconds) and converts it into hours, minutes, and remaining seconds, storing the three results directly into the caller's variables via pointer parameters. Test it in <code>main()</code> with <code>36110</code> seconds.</p>`,
      questionZh: String.raw`<p>按照实验 07（Title 7-2）要求，编写函数 <code>void time(int hms, int *hours, int *min, int *sec)</code>，接收总秒数 <code>hms</code>（例如 <code>36110</code> 秒），将其换算为对应的小时数、分钟数和剩余秒数，并通过三个指针形参把计算结果直接写回 <code>main()</code> 的变量中（例如 <code>36110</code> 秒 $\to$ <code>10</code> 小时 <code>1</code> 分 <code>50</code> 秒）。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void time(int hms, int *hours, int *min, int *sec);

int main(void)
{
    int totalSec = 36110;
    int h, m, s;

    /* Pass totalSec by value, and addresses &amp;h, &amp;m, &amp;s by reference! */
    time(totalSec, &amp;h, &amp;m, &amp;s);

    printf("%d seconds = %d hours, %d minutes, %d seconds\n",
           totalSec, h, m, s);
    return 0;
}

void time(int hms, int *hours, int *min, int *sec)
{
    *hours = hms / 3600;          /* 36110 / 3600 = 10 hours */
    hms    = hms % 3600;          /* Remaining seconds: 36110 % 3600 = 110 */
    *min   = hms / 60;            /* 110 / 60 = 1 minute */
    *sec   = hms % 60;            /* 110 % 60 = 50 seconds */
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void time(int hms, int *hours, int *min, int *sec);

int main(void)
{
    int totalSec = 36110;
    int h, m, s;

    /* totalSec 按值传递，&amp;h, &amp;m, &amp;s 按地址传递以接收三个返回结果！ */
    time(totalSec, &amp;h, &amp;m, &amp;s);

    printf("%d seconds = %d hours, %d minutes, %d seconds\n",
           totalSec, h, m, s);
    return 0;
}

void time(int hms, int *hours, int *min, int *sec)
{
    *hours = hms / 3600;          /* 36110 / 3600 = 10 小时 */
    hms    = hms % 3600;          /* 除去整小时后剩余秒数：36110 % 3600 = 110 秒 */
    *min   = hms / 60;            /* 110 / 60 = 1 分钟 */
    *sec   = hms % 60;            /* 110 % 60 = 50 秒 */
}</pre>`,
      keyPointEn: String.raw`Because C functions can only <code>return</code> a single value, passing pointer parameters (<code>int *hours, int *min, int *sec</code>) is the standard C idiom for "returning multiple values" from a function!`,
      keyPointZh: String.raw`这是 C 语言“让一个函数同时返回多个结果”的标准范式：把需要带回结果的变量以地址（<code>&amp;h, &amp;m, &amp;s</code>）传入，在函数内用解引用 <code>*hours = ...</code> 写入！`
    },
    {
      id: "c-lang-ch7-lec2",
      sourceEn: "Lab Sheet 07 (More Practice 2) — Date Calculation yrCalc(long, int *, int *, int *)",
      sourceZh: "实验 07 拓展练习 2：利用指针参数计算日期 yrCalc(long totalDays, int *year, int *month, int *day)",
      questionEn: String.raw`<p>Write a function named <code>yrCalc(long totalDays, int *year, int *month, int *day)</code> that accepts a number of elapsed days <code>totalDays</code> since <code>1/1/1900</code> and computes the current year, month, and day (assuming every year has 360 days and every month has 30 days). Store the results directly into the caller's variables via the pointers <code>year</code>, <code>month</code>, and <code>day</code>.</p>`,
      questionZh: String.raw`<p>按照实验 07（More Practice 2）要求，编写函数 <code>void yrCalc(long totalDays, int *year, int *month, int *day)</code>，接收距离基准日期 <code>1900年1月1日</code>（<code>1/1/1900</code>）所经过的总天数 <code>totalDays</code>（假设每年固定为 360 天，每月固定为 30 天），计算出对应的年份 <code>*year</code>、月份 <code>*month</code> 和日期 <code>*day</code> 并通过指针形参传回 <code>main()</code> 打印。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void yrCalc(long totalDays, int *year, int *month, int *day);

int main(void)
{
    long days;
    int y, m, d;

    printf("Enter total days elapsed since 1/1/1900: ");
    scanf("%ld", &amp;days);

    yrCalc(days, &amp;y, &amp;m, &amp;d);
    printf("Date: %d/%d/%d (MM/DD/YYYY)\n", m, d, y);
    return 0;
}

void yrCalc(long totalDays, int *year, int *month, int *day)
{
    *year      = 1900 + (int)(totalDays / 360);
    totalDays  = totalDays % 360;
    *month     = 1 + (int)(totalDays / 30);
    *day       = 1 + (int)(totalDays % 30);
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void yrCalc(long totalDays, int *year, int *month, int *day);

int main(void)
{
    long days;
    int y, m, d;

    printf("Enter total days elapsed since 1/1/1900: ");
    scanf("%ld", &amp;days);

    yrCalc(days, &amp;y, &amp;m, &amp;d);
    printf("Date: %d/%d/%d (MM/DD/YYYY)\n", m, d, y);
    return 0;
}

void yrCalc(long totalDays, int *year, int *month, int *day)
{
    *year      = 1900 + (int)(totalDays / 360);   /* 每年 360 天，从 1900 起算 */
    totalDays  = totalDays % 360;                 /* 当年剩余天数 */
    *month     = 1 + (int)(totalDays / 30);       /* 每月 30 天，从 1 月起算 */
    *day       = 1 + (int)(totalDays % 30);       /* 当月第几天，从 1 日起算 */
}</pre>`,
      keyPointEn: String.raw`Notice how integer division <code>/ 360</code> and modulo <code>% 360</code> mirror the exact same quotient-and-remainder pattern as hours (<code>/ 3600</code>), minutes (<code>/ 60</code>), and seconds (<code>% 60</code>)!`,
      keyPointZh: String.raw`注意 <code>yrCalc</code> 与上一题 <code>time</code> 的数学本质完全同构：都是利用整除 <code>/</code> 与取模 <code>%</code> 逐级剥离大单位（年/时 $\to$ 月/分 $\to$ 日/秒），再用解引用指针 <code>*ptr</code> 写回。`
    },
    {
      id: "c-lang-ch7-lec3",
      sourceEn: "Lab Sheet 07 (More Practice 1) — Recursive Sum Function sum(n) = 1 + 2 + ... + n",
      sourceZh: "实验 07 拓展练习 1：用递归函数求前 n 项正整数之和 sum(n) = n + sum(n - 1)",
      questionEn: String.raw`<p>Write a recursive C function <code>int sum(int n)</code> that computes the sum of the first $n$ positive integers:</p>
      $$\text{sum}(n) = 1 + 2 + 3 + \dots + n = n + \text{sum}(n - 1)$$
      <p>State the base case and trace the call stack for <code>sum(4)</code>.</p>`,
      questionZh: String.raw`<p>按照实验 07（More Practice 1）要求，编写递归函数 <code>int sum(int n)</code> 计算前 $n$ 个正整数之和 $\text{sum}(n) = 1 + 2 + \dots + n$，并写出调用 <code>sum(4)</code> 时的调用栈展开过程。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int sum(int n)
{
    if (n &lt;= 1)
        return n;               /* Base case: sum(1) = 1 (and sum(0) = 0) */
    else
        return n + sum(n - 1);  /* Recursive step */
}

int main(void)
{
    int n;
    printf("Enter a positive integer n: ");
    scanf("%d", &amp;n);
    printf("sum(1..%d) = %d\n", n, sum(n));
    return 0;
}</pre>
      <p><strong>Stack Trace for <code>sum(4)</code>:</strong></p>
      $$\text{sum}(4) \to 4 + \text{sum}(3) \to 4 + (3 + \text{sum}(2)) \to 4 + (3 + (2 + \text{sum}(1))) \to 4 + 3 + 2 + 1 = 10.$$`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int sum(int n)
{
    if (n &lt;= 1)
        return n;               /* 基准情形：当 n = 1 时直接返回 1 */
    else
        return n + sum(n - 1);  /* 递归推进：n + 前 n-1 项之和 */
}

int main(void)
{
    int n;
    printf("Enter a positive integer n: ");
    scanf("%d", &amp;n);
    printf("sum(1..%d) = %d\n", n, sum(n));
    return 0;
}</pre>
      <p><strong><code>sum(4)</code> 的调用栈展开轨迹：</strong></p>
      $$\text{sum}(4) \to 4 + \text{sum}(3) \to 4 + (3 + \text{sum}(2)) \to 4 + (3 + (2 + \text{sum}(1))) \to 4 + 3 + 2 + 1 = 10.$$`,
      keyPointEn: String.raw`Compare recursive <code>sum(n)</code> ($n + \text{sum}(n-1)$, base case $1$) with recursive <code>factorial(n)</code> ($n \times \text{factorial}(n-1)$, base case $1$): only the operator (<code>+</code> vs <code>*</code>) changes!`,
      keyPointZh: String.raw`对比递归求和 <code>n + sum(n - 1)</code> 与递归阶乘 <code>n * factorial(n - 1)</code>：结构完全一致，仅将乘号换成了加号！`
    },
    {
      id: "c-lang-ch7-lec4",
      sourceEn: "Mini Project 2.4 — Naive vs. Memoized Recursive Fibonacci Sequence",
      sourceZh: "课程微型项目 2.4：朴素递归与记忆化递归（Memoization）求斐波那契数列",
      questionEn: String.raw`<p>The Fibonacci sequence is defined by $F_0 = 0,\; F_1 = 1$, and $F_n = F_{n-1} + F_{n-2}$ for $n \ge 2$.</p>
      <p>(a) Explain why the naive recursive implementation <code>fibNaive(n)</code> becomes extremely slow for $n \ge 40$.</p>
      <p>(b) Write a C program that uses a global cache array <code>long long memo[64] = {0};</code> (<strong>memoization</strong>) so that each Fibonacci number is computed at most once, printing the sequence up to $n$.</p>`,
      questionZh: String.raw`<p>斐波那契数列定义为 $F_0 = 0,\; F_1 = 1,\; F_n = F_{n-1} + F_{n-2}\; (n \ge 2)$。</p>
      <p>(a) 解释为什么朴素递归函数 <code>fibNaive(n) = fibNaive(n-1) + fibNaive(n-2)</code> 在 $n \ge 40$ 时会变得极度缓慢？</p>
      <p>(b) 编写 C 程序（Mini Project 2.4），利用全局缓存数组 <code>long long memo[64] = {0};</code> 实现<strong>记忆化递归（Memoized Recursion）</strong>，消除重复计算并打印前 $n$ 项。</p>`,
      solutionEn: String.raw`<p><strong>(a) Why Naive Recursion is $O(2^n)$:</strong> Calling <code>fibNaive(5)</code> calls <code>fibNaive(4)</code> and <code>fibNaive(3)</code>; <code>fibNaive(4)</code> then recomputes <code>fibNaive(3)</code> all over again! The call tree branches into two at every level, causing exponential $O(\phi^n) \approx O(2^n)$ redundant calls.</p>
      <p><strong>(b) Memoized Recursive Fibonacci (<code>O(n)</code> time):</strong></p>
      <pre class="code-snippet">/* Mini Project 2.4: Recursive Fibonacci (Naive vs Memoized) */
#include &lt;stdio.h&gt;

long long memo[64] = {0};   /* Global cache array: initialized to 0 */

long long fibNaive(int n)
{
    if (n &lt; 2) return n;    /* Base cases: fib(0) = 0, fib(1) = 1 */
    return fibNaive(n - 1) + fibNaive(n - 2);
}

long long fibMemo(int n)
{
    if (n &lt; 2) return n;
    if (memo[n] != 0) return memo[n];                 /* Return cached result! */
    memo[n] = fibMemo(n - 1) + fibMemo(n - 2);        /* Compute &amp; store in cache */
    return memo[n];
}

int main(void)
{
    int n;
    printf("How many terms (0-60)? ");
    scanf("%d", &amp;n);
    if (n &lt; 0 || n &gt; 60) return 1;

    printf("\nFibonacci sequence (memoized):\n");
    for (int i = 0; i &lt; n; i++)
        printf("%lld ", fibMemo(i));
    printf("\n\nfib(%d) = %lld\n", n, fibMemo(n));
    return 0;
}</pre>`,
      solutionZh: String.raw`<p><strong>(a) 朴素递归呈指数级爆炸的原因：</strong>在 <code>fibNaive(n)</code> 中，计算 <code>fib(5)</code> 需要算 <code>fib(4)</code> 和 <code>fib(3)</code>，而算 <code>fib(4)</code> 时又会把整个 <code>fib(3)</code> 的子树重新算一遍！大量子问题被成千上万次重复计算，时间复杂度高达指数级 $O(2^n)$。</p>
      <p><strong>(b) 记忆化递归实现（将复杂度降为线性 $O(n)$）：</strong></p>
      <pre class="code-snippet">/* Mini Project 2.4: 朴素递归与记忆化递归求斐波那契数列 */
#include &lt;stdio.h&gt;

long long memo[64] = {0};   /* 全局缓存数组：记录已算出的斐波那契数 */

long long fibNaive(int n)
{
    if (n &lt; 2) return n;    /* 基准情形：fib(0) = 0, fib(1) = 1 */
    return fibNaive(n - 1) + fibNaive(n - 2);
}

long long fibMemo(int n)
{
    if (n &lt; 2) return n;
    if (memo[n] != 0) return memo[n];                 /* 若已算过，直接查表返回！ */
    memo[n] = fibMemo(n - 1) + fibMemo(n - 2);        /* 首次计算后存入缓存表 */
    return memo[n];
}

int main(void)
{
    int n;
    printf("How many terms (0-60)? ");
    scanf("%d", &amp;n);
    if (n &lt; 0 || n &gt; 60) return 1;

    printf("\nFibonacci sequence (memoized):\n");
    for (int i = 0; i &lt; n; i++)
        printf("%lld ", fibMemo(i));
    printf("\n\nfib(%d) = %lld\n", n, fibMemo(n));
    return 0;
}</pre>`,
      keyPointEn: String.raw`Memoization combines Chapter 7's global/static persistence with recursion: before recursing, check if <code>memo[n]</code> is already computed!`,
      keyPointZh: String.raw`记忆化搜索（Memoization）巧妙结合了本章的“全局/静态存储持久性”与“递归”：递归前先查表 <code>if (memo[n]) return memo[n];</code>，算完立刻存表！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Tracing static Local Variables + Global Variable Shadowing",
      titleZh: "考法一：static 静态局部变量跨调用累加与全局/局部同名遮蔽混合追踪",
      freq: "★★★★★",
      descEn: String.raw`The single most common code-reading question in Chapter 7! A function declares <code>static int s = 1;</code> and <code>int a = 1;</code> (auto), and is called 3 times in a loop. Remember: <code>a</code> resets to <code>1</code> on every call, whereas <code>s</code> is initialized only on the FIRST call and keeps its updated value on calls 2 and 3!`,
      descZh: String.raw`第七章读程序写结果绝对的头号必考题！题干常在一个被循环调用 3 次的函数里同时放一个普通局部变量 <code>int a = 1;</code>、一个静态局部变量 <code>static int s = 1;</code> 和一个全局变量 <code>g</code>。牢记：<code>a</code> 每次进函数都重置为 <code>1</code>；而 <code>s</code> <strong>只有第一次进函数时是 1</strong>，之后每次调用都沿用上一次离开时的终值！`
    },
    {
      titleEn: "Pattern 2: Pointer Parameters — Value Trap vs Dereference Swap",
      titleZh: "考法二：指针传址与按值传递混合辨析（真假 swap 与多返回值）",
      freq: "★★★★★",
      descEn: String.raw`Examiners love giving a function <code>void f(int x, int *y)</code> where <code>x</code> is passed by value and <code>y</code> is passed by address. Any change to <code>x</code> inside <code>f</code> is lost when <code>f</code> returns; any change to <code>*y</code> permanently modifies the caller's variable! Also watch out for the fake swap <code>void badSwap(int *a, int *b) { int *t = a; a = b; b = t; }</code>—that only swaps the local pointer copies <code>a</code> and <code>b</code> without dereferencing <code>*a</code> and <code>*b</code>!`,
      descZh: String.raw`必考陷阱！① 当函数头为 <code>void f(int x, int *y)</code> 时，对 <code>x</code> 的修改出了函数就作废，对 <code>*y</code> 的修改则会永久改变主调函数中的实参变量！② 警惕<strong>“假指针交换陷阱”</strong>：如果写成 <code>void badSwap(int *a, int *b) { int *t = a; a = b; b = t; }</code>（没有加星号 <code>*</code> 解引用！），它仅仅交换了局部指针变量 <code>a</code> 和 <code>b</code> 自己存的地址副本，主调函数里的原变量依然没有交换！`
    },
    {
      titleEn: "Pattern 3: Recursive Function Trace & Print Order (Before vs After Recursive Call)",
      titleZh: "考法三：递归函数展开求值与打印顺序（递推打印 vs 回归逆序打印）",
      freq: "★★★★☆",
      descEn: String.raw`Pay attention to whether <code>printf("%d ", n);</code> is placed <strong>before</strong> the recursive call <code>f(n - 1)</code> (prints top-down during winding: <code>3 2 1</code>) or <strong>after</strong> the recursive call <code>f(n - 1)</code> (prints bottom-up during unwinding: <code>1 2 3</code>)!`,
      descZh: String.raw`递归追踪高频技巧：看清 <code>printf("%d ", n);</code> 写在递归调用 <code>f(n - 1);</code> 的<strong>前面</strong>还是<strong>后面</strong>！写在前面则在压栈递推途中正序打印（如 <code>3 2 1</code>）；写在后面则必须等内层递归全部返回后，在弹栈回归途中<strong>逆序打印</strong>（如 <code>1 2 3</code>）！`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch7-q1",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 7.1 & 7.2 — Tracing Global, Local & static Variables",
      sourceTagZh: "7.1 & 7.2 节：全局变量、auto 局部变量与 static 静态变量混合追踪",
      questionEn: String.raw`<p>Determine the exact three lines of output produced by the following C program:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int g = 10;

void step(void)
{
    int a = 1;
    static int s = 1;
    a += 2;
    s += 2;
    g += 5;
    printf("a=%d, s=%d, g=%d\n", a, s, g);
}

int main(void)
{
    step();
    step();
    step();
    return 0;
}</pre>`,
      questionZh: String.raw`<p>追踪下列 C 程序的执行过程，写出它输出的精确三行结果：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int g = 10;

void step(void)
{
    int a = 1;
    static int s = 1;
    a += 2;
    s += 2;
    g += 5;
    printf("a=%d, s=%d, g=%d\n", a, s, g);
}

int main(void)
{
    step();
    step();
    step();
    return 0;
}</pre>`,
      hintEn: String.raw`<code>a</code> is an <code>auto</code> local variable (reset to 1 each call); <code>s</code> is a <code>static</code> local variable (initialized to 1 only once); <code>g</code> is global.`,
      hintZh: String.raw`<code>a</code> 是自动局部变量（每次调用都重置为 1）；<code>s</code> 是静态局部变量（仅第一次调用初值为 1，之后持久保留）；<code>g</code> 是全局变量。`,
      answerShortEn: "Call 1: a=3, s=3, g=15 | Call 2: a=3, s=5, g=20 | Call 3: a=3, s=7, g=25",
      answerShortZh: "第 1 行：a=3, s=3, g=15 | 第 2 行：a=3, s=5, g=20 | 第 3 行：a=3, s=7, g=25",
      solutionEn: String.raw`<p>Tracing each call to <code>step()</code>:</p>
      <ul>
        <li><strong>1st call:</strong> <code>a</code> starts at <code>1</code> $\to 3$; <code>s</code> starts at <code>1</code> $\to 3$; <code>g</code> goes from $10 \to 15$. Prints: <code>a=3, s=3, g=15</code>.</li>
        <li><strong>2nd call:</strong> <code>a</code> is re-created at <code>1</code> $\to 3$; <code>s</code> retained <code>3</code> $\to 5$; <code>g</code> goes from $15 \to 20$. Prints: <code>a=3, s=5, g=20</code>.</li>
        <li><strong>3rd call:</strong> <code>a</code> is re-created at <code>1</code> $\to 3$; <code>s</code> retained <code>5</code> $\to 7$; <code>g</code> goes from $20 \to 25$. Prints: <code>a=3, s=7, g=25</code>.</li>
      </ul>`,
      solutionZh: String.raw`<p>逐次追踪三次 <code>step()</code> 调用：</p>
      <ul>
        <li><strong>第 1 次调用：</strong><code>a</code> 初值为 $1 \to 3$；<code>s</code> 首次初始化为 $1 \to 3$；全局 <code>g</code> 从 $10 \to 15$。输出：<code>a=3, s=3, g=15</code>。</li>
        <li><strong>第 2 次调用：</strong><code>a</code> 重新创建并赋为 $1 \to 3$；<code>s</code> 保留上次的 $3 \to 5$；全局 <code>g</code> 从 $15 \to 20$。输出：<code>a=3, s=5, g=20</code>。</li>
        <li><strong>第 3 次调用：</strong><code>a</code> 重新创建并赋为 $1 \to 3$；<code>s</code> 保留上次的 $5 \to 7$；全局 <code>g</code> 从 $20 \to 25$。输出：<code>a=3, s=7, g=25</code>。</li>
      </ul>`
    },
    {
      id: "c-lang-ch7-q2",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "Section 7.3 — Pass by Value vs Pass by Address & Fake Swap Trap",
      sourceTagZh: "7.3 节：按值传递 vs 按地址传递与“假指针交换”陷阱",
      questionEn: String.raw`<p>What is the exact output of the following C program?</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

void fakeSwap(int *p, int *q)
{
    int *temp = p;
    p = q;
    q = temp;
}

void update(int x, int *y)
{
    x  = x + 10;
    *y = *y + 10;
}

int main(void)
{
    int a = 3, b = 7;
    fakeSwap(&amp;a, &amp;b);
    update(a, &amp;b);
    printf("a = %d, b = %d\n", a, b);
    return 0;
}</pre>
      <ol style="list-style-type: upper-alpha;">
        <li><code>a = 7, b = 13</code></li>
        <li><code>a = 17, b = 3</code></li>
        <li><code>a = 3, b = 17</code></li>
        <li><code>a = 13, b = 17</code></li>
      </ol>`,
      questionZh: String.raw`<p>下列 C 程序的精确输出结果是什么？</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

void fakeSwap(int *p, int *q)
{
    int *temp = p;
    p = q;
    q = temp;
}

void update(int x, int *y)
{
    x  = x + 10;
    *y = *y + 10;
}

int main(void)
{
    int a = 3, b = 7;
    fakeSwap(&amp;a, &amp;b);
    update(a, &amp;b);
    printf("a = %d, b = %d\n", a, b);
    return 0;
}</pre>
      <ol style="list-style-type: upper-alpha;">
        <li><code>a = 7, b = 13</code></li>
        <li><code>a = 17, b = 3</code></li>
        <li><code>a = 3, b = 17</code></li>
        <li><code>a = 13, b = 17</code></li>
      </ol>`,
      hintEn: String.raw`In <code>fakeSwap</code>, does it ever dereference <code>*p</code> or <code>*q</code>? No! It only swaps the local pointer variables <code>p</code> and <code>q</code>! Then in <code>update(a, &amp;b)</code>, <code>a</code> is passed by value while <code>b</code> is passed by address.`,
      hintZh: String.raw`看清 <code>fakeSwap</code> 里面有没有写星号解引用 <code>*p = *q</code>？没有！它只是交换了局部指针变量 <code>p</code> 和 <code>q</code> 自己的指向，根本没改 <code>a</code> 和 <code>b</code> 的内存值！随后在 <code>update(a, &amp;b)</code> 中，<code>a</code> 是按值传递，<code>&amp;b</code> 是按地址传递。`,
      answerShortEn: "C (a = 3, b = 17)",
      answerShortZh: "C（a = 3, b = 17）",
      solutionEn: String.raw`<p><strong>Answer: C (<code>a = 3, b = 17</code>).</strong></p>
      <ul>
        <li>In <code>fakeSwap(&amp;a, &amp;b)</code>, the function swaps its local pointer parameters <code>p</code> and <code>q</code> without dereferencing them (<code>*p</code>, <code>*q</code>). Thus <code>a</code> and <code>b</code> in <code>main()</code> remain <code>3</code> and <code>7</code>!</li>
        <li>In <code>update(a, &amp;b)</code>, <code>a</code> is passed by value (so <code>x = x + 10</code> only modifies the local copy <code>x</code>, leaving <code>a == 3</code>), whereas <code>&amp;b</code> is passed by address (so <code>*y = *y + 10</code> modifies <code>b</code> from <code>7</code> to <code>17</code>).</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>答案：C（<code>a = 3, b = 17</code>）。</strong></p>
      <ul>
        <li>在 <code>fakeSwap(&amp;a, &amp;b)</code> 中，代码没有对 <code>*p</code> 和 <code>*q</code> 解引用，只是把局部指针变量 <code>p</code> 和 <code>q</code> 里面存的地址交换了一下，函数一返回 <code>p, q</code> 就销毁了，<code>main()</code> 中的 <code>a</code> 和 <code>b</code> 仍然是 <code>3</code> 和 <code>7</code>！</li>
        <li>在 <code>update(a, &amp;b)</code> 中，第一个参数 <code>a</code> 是按值传递，<code>x = x + 10</code> 不影响 <code>a</code>（仍为 <code>3</code>）；第二个参数 <code>&amp;b</code> 是按地址传递，<code>*y = *y + 10</code> 直接将 <code>b</code> 从 <code>7</code> 改为 <code>17</code>。</li>
      </ul>`
    },
    {
      id: "c-lang-ch7-q3",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Section 7.2 — Storage Classes Rules",
      sourceTagZh: "7.2 节：四大存储类别规则辨析",
      questionEn: String.raw`<p>Which of the following statements about C variable storage classes is <strong>TRUE</strong>?</p>
      <ol style="list-style-type: upper-alpha;">
        <li>An object declared <code>extern</code> inside a function has automatic storage duration and is recreated on every call.</li>
        <li>A declaration statement containing <code>extern</code> (such as <code>extern int price;</code>) allocates a brand-new storage location in memory for <code>price</code>.</li>
        <li>Declaring a global variable as <code>static</code> (e.g., <code>static float yield;</code> outside all functions) restricts its scope to the source file in which it is declared, preventing other files from accessing it with <code>extern</code>.</li>
        <li>Variables declared as <code>register</code> have static storage duration and retain their values across function calls.</li>
      </ol>`,
      questionZh: String.raw`<p>关于 C 语言变量存储类别（Storage Classes），下列哪一项陈述是<strong>正确的</strong>？</p>
      <ol style="list-style-type: upper-alpha;">
        <li>函数内部用 <code>extern</code> 声明的对象具有自动存储期，每次调用都会重新创建。</li>
        <li>包含关键字 <code>extern</code> 的声明语句（如 <code>extern int price;</code>）会在内存中为 <code>price</code> 开辟一块全新的存储空间。</li>
        <li>在所有函数外部将全局变量声明为 <code>static</code>（如 <code>static float yield;</code>），会将该全局变量的作用域限制在当前源文件中，防止被其他源文件通过 <code>extern</code> 扩展引用。</li>
        <li>用 <code>register</code> 声明的变量具有静态生存期，在函数多次调用之间会保持其数值不变。</li>
      </ol>`,
      hintEn: String.raw`Review Textbook Section 7.2 / PPT slides: What does <code>static</code> on a global variable do? Does <code>extern</code> allocate new memory?`,
      hintZh: String.raw`回顾教材 7.2 节与 PPT：局部变量只能属于哪三类？<code>extern</code> 会不会分配新内存？<code>static</code> 修饰全局变量的作用是什么？`,
      answerShortEn: "C",
      answerShortZh: "C",
      solutionEn: String.raw`<p><strong>Answer: C.</strong></p><ul><li>A is false: extern can appear in block scope, but the referenced object has static storage duration.</li><li>B is false: the declaration extern int price; does not allocate a new object; the definition may be in this or another translation unit.</li><li>C is true: a file-scope static object has internal linkage.</li><li>D is false: register objects have automatic storage duration.</li></ul>`,
      solutionZh: String.raw`<p><strong>答案：C。</strong></p><ul><li>A 错误：块作用域允许 extern 声明，但所指对象具有静态存储期。</li><li>B 错误：extern int price; 不分配新对象，定义可以在当前或其他翻译单元。</li><li>C 正确：文件作用域的 static 对象具有内部链接。</li><li>D 错误：register 对象具有自动存储期。</li></ul>`
    },
    {
      id: "c-lang-ch7-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 7.4 — Recursive Call Stack & Winding/Unwinding Print Order",
      sourceTagZh: "7.4 节：递归函数压栈与弹栈打印顺序追踪",
      questionEn: String.raw`<p>Determine the exact output printed when <code>traceRec(3)</code> is called:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

void traceRec(int n)
{
    if (n &lt;= 0)
        return;
    printf("%d ", n);
    traceRec(n - 1);
    printf("%d ", n * 10);
}

int main(void)
{
    traceRec(3);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>当调用 <code>traceRec(3)</code> 时，下列程序的精确输出结果是什么？</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

void traceRec(int n)
{
    if (n &lt;= 0)
        return;
    printf("%d ", n);
    traceRec(n - 1);
    printf("%d ", n * 10);
}

int main(void)
{
    traceRec(3);
    return 0;
}</pre>`,
      hintEn: String.raw`The first <code>printf("%d ", n)</code> runs on the way DOWN (winding: 3, 2, 1), and the second <code>printf("%d ", n * 10)</code> runs on the way BACK UP (unwinding: 10, 20, 30)!`,
      hintZh: String.raw`递归调用前的 <code>printf("%d ", n)</code> 在压栈递推途中依次执行（3, 2, 1）；递归调用后的 <code>printf("%d ", n * 10)</code> 在弹栈回归途中逆序执行（10, 20, 30）！`,
      answerShortEn: "3 2 1 10 20 30",
      answerShortZh: "3 2 1 10 20 30",
      solutionEn: String.raw`<p><strong>Output: <code>3 2 1 10 20 30 </code>.</strong></p>
      <ul>
        <li><code>traceRec(3)</code> prints <code>3 </code>, then calls <code>traceRec(2)</code>;</li>
        <li><code>traceRec(2)</code> prints <code>2 </code>, then calls <code>traceRec(1)</code>;</li>
        <li><code>traceRec(1)</code> prints <code>1 </code>, then calls <code>traceRec(0)</code>;</li>
        <li><code>traceRec(0)</code> hits <code>n &lt;= 0</code> and returns immediately.</li>
        <li>Unwinding: <code>traceRec(1)</code> prints <code>10 </code> and returns; <code>traceRec(2)</code> prints <code>20 </code> and returns; <code>traceRec(3)</code> prints <code>30 </code> and returns.</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>精确输出：<code>3 2 1 10 20 30 </code>。</strong></p>
      <ul>
        <li><strong>递推压栈阶段：</strong><code>traceRec(3)</code> 先打印 <code>3 </code> $\to$ 调 <code>traceRec(2)</code> 先打印 <code>2 </code> $\to$ 调 <code>traceRec(1)</code> 先打印 <code>1 </code> $\to$ 调 <code>traceRec(0)</code> 触发基准条件返回。</li>
        <li><strong>回归弹栈阶段：</strong>回到 <code>traceRec(1)</code> 执行下半句打印 <code>10 </code> $\to$ 回到 <code>traceRec(2)</code> 打印 <code>20 </code> $\to$ 回到 <code>traceRec(3)</code> 打印 <code>30 </code>。</li>
      </ul>`
    },
    {
      id: "c-lang-ch7-q5",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Chapter 7 Core Concepts True/False",
      sourceTagZh: "第七章核心概念辨析判断题",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>If a local variable in <code>main()</code> has the same name as a global variable, references to that name inside <code>main()</code> access the local variable rather than the global variable.</li>
        <li>Given <code>int num = 22; int *numAddr = &amp;num;</code>, the expression <code>*numAddr</code> evaluates to the memory address of <code>num</code>.</li>
        <li>If a problem can be solved equally easily using either iteration (loops) or recursion, the recursive solution is generally preferable because it runs faster and uses less memory.</li>
        <li>Every recursive function must have at least one base case (stopping condition) that does not make a recursive call.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列四个关于作用域、指针与递归的命题的<strong>真假（True / False）</strong>：</p>
      <ol>
        <li>若 <code>main()</code> 中的局部变量与某个全局变量同名，则在 <code>main()</code> 内部使用该变量名时访问的是局部变量而非全局变量。</li>
        <li>已知 <code>int num = 22; int *numAddr = &amp;num;</code>，则表达式 <code>*numAddr</code> 的值是变量 <code>num</code> 的内存地址。</li>
        <li>若某个问题用循环（迭代）和用递归解决的难易程度相当，通常应优先选择递归方案，因为递归执行速度更快且占用内存更少。</li>
        <li>任何正确的递归函数都必须至少包含一个不再发起递归调用的基准情形（Base Case / 终止条件）。</li>
      </ol>`,
      hintEn: String.raw`In 2, distinguish <code>numAddr</code> (address) from <code>*numAddr</code> (dereferenced value 22). In 3, review the PPT summary on Recursion vs Iteration!`,
      hintZh: String.raw`第 2 题注意区分指针变量 <code>numAddr</code>（存地址）与解引用表达式 <code>*numAddr</code>（取目标变量的值 22）；第 3 题回顾 PPT 总结的迭代 vs 递归效率结论！`,
      answerShortEn: "1: True, 2: False, 3: False, 4: True",
      answerShortZh: "1：真（True），2：假（False），3：假（False），4：真（True）",
      solutionEn: String.raw`<ol>
        <li><strong>True:</strong> A local variable shadows (hides) a global variable of the same name within its local scope.</li>
        <li><strong>False:</strong> <code>numAddr</code> holds the memory address of <code>num</code>, whereas <code>*numAddr</code> uses the indirection operator to access the <strong>value</strong> stored in <code>num</code> (which is <code>22</code>).</li>
        <li><strong>False:</strong> The <strong>iterative (repetitive)</strong> solution is preferable because it executes faster and uses less memory than recursion (Textbook Section 7.4 Summary).</li>
        <li><strong>True:</strong> Without a base case, a recursive function calls itself indefinitely until the call stack overflows.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>True（真）：</strong>局部作用域内的同名变量会遮蔽（Shadow）全局变量。</li>
        <li><strong>False（假）：</strong><code>numAddr</code> 的值才是 <code>num</code> 的地址；加上间接寻址运算符 <code>*</code> 后的 <code>*numAddr</code> 代表 <code>num</code> 中存储的<strong>数值 <code>22</code></strong>。</li>
        <li><strong>False（假）：</strong>教材 7.4 节与 PPT 总结明确指出：当迭代与递归同样容易编写时，<strong>迭代（循环）方案更优</strong>，因为循环执行更快且消耗更少的栈内存。</li>
        <li><strong>True（真）：</strong>缺少基准情形会导致无限递归与栈溢出。</li>
      </ol>`
    },
    {
      id: "c-lang-ch7-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Section 7.3 — Sorting Three Numbers Using swap(&a, &b)",
      sourceTagZh: "7.3 节综合编程：调用指针版 swap(&a, &b) 对三个整数按升序排序",
      questionEn: String.raw`<p>Write a function <code>void swap(int *a, int *b)</code> that exchanges two integers by address, and a function <code>void sort3(int *x, int *y, int *z)</code> that uses <code>swap()</code> to rearrange three integers into ascending order ($*x \le *y \le *z$). Demonstrate in <code>main()</code>.</p>`,
      questionZh: String.raw`<p>编写一个指针交换函数 <code>void swap(int *a, int *b)</code>，并在此基础上编写函数 <code>void sort3(int *x, int *y, int *z)</code>，通过调用 <code>swap()</code> 将主调函数中的三个整数按从小到大的升序重排（使得 $*x \le *y \le *z$），并在 <code>main()</code> 中测试。</p>`,
      hintEn: String.raw`Inside <code>sort3(int *x, int *y, int *z)</code>, compare <code>*x &gt; *y</code>, <code>*x &gt; *z</code>, and <code>*y &gt; *z</code>, passing the pointers <code>x, y, z</code> directly to <code>swap()</code>!`,
      hintZh: String.raw`在 <code>sort3(int *x, int *y, int *z)</code> 内部，比较 <code>*x &gt; *y</code>、<code>*x &gt; *z</code> 和 <code>*y &gt; *z</code>；注意在 <code>sort3</code> 内部调用 <code>swap(x, y)</code> 时，因为 <code>x</code> 和 <code>y</code> 本身就已经是指针（存着地址），直接传 <code>x, y</code> 即可！`,
      answerShortEn: "Compare (*x > *y), (*x > *z), (*y > *z) and call swap(x, y), swap(x, z), swap(y, z).",
      answerShortZh: "依次比较 (*x > *y)、(*x > *z)、(*y > *z) 并调用 swap(x, y)、swap(x, z)、swap(y, z)。",
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void swap(int *a, int *b)
{
    int temp = *a;
    *a = *b;
    *b = temp;
}

void sort3(int *x, int *y, int *z)
{
    if (*x &gt; *y) swap(x, y);   /* Note: x and y are already pointers (addresses)! */
    if (*x &gt; *z) swap(x, z);   /* Now *x is guaranteed to be the smallest */
    if (*y &gt; *z) swap(y, z);   /* Now *y &lt;= *z as well */
}

int main(void)
{
    int a = 42, b = 15, c = 28;
    printf("Before sort3: a=%d, b=%d, c=%d\n", a, b, c);
    sort3(&amp;a, &amp;b, &amp;c);
    printf("After sort3 : a=%d, b=%d, c=%d\n", a, b, c);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void swap(int *a, int *b)
{
    int temp = *a;
    *a = *b;
    *b = temp;
}

void sort3(int *x, int *y, int *z)
{
    if (*x &gt; *y) swap(x, y);   /* 注意：x, y 本身就是指针（存放着地址），故直接传 x, y！ */
    if (*x &gt; *z) swap(x, z);   /* 此时 *x 已确保是三数中的最小值 */
    if (*y &gt; *z) swap(y, z);   /* 再确保后两个数满足 *y &lt;= *z */
}

int main(void)
{
    int a = 42, b = 15, c = 28;
    printf("Before sort3: a=%d, b=%d, c=%d\n", a, b, c);
    sort3(&amp;a, &amp;b, &amp;c);
    printf("After sort3 : a=%d, b=%d, c=%d\n", a, b, c);
    return 0;
}</pre>`
    },
    {
      id: "c-lang-ch7-q7",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Section 7.4 — Recursive Greatest Common Divisor (Euclidean Algorithm) & Power",
      sourceTagZh: "7.4 节递归经典题：欧几里得最大公约数递归函数 gcd(a, b)",
      questionEn: String.raw`<p>Write a recursive C function <code>int gcd(int a, int b)</code> that computes the greatest common divisor of two non-negative integers using Euclid's recurrence:</p>
      $$\gcd(a, b) = \begin{cases} a, & \text{if } b = 0, \\ \gcd(b, a \bmod b), & \text{if } b > 0. \end{cases}$$
      <p>Trace <code>gcd(48, 18)</code> step by step.</p>`,
      questionZh: String.raw`<p>编写递归函数 <code>int gcd(int a, int b)</code>，利用欧几里得辗转相除法递推式求两个非负整数的最大公约数：</p>
      $$\gcd(a, b) = \begin{cases} a, & b = 0\text{（基准情形）}, \\ \gcd(b, a \bmod b), & b > 0\text{（递归步）}. \end{cases}$$
      <p>并写出调用 <code>gcd(48, 18)</code> 的递归调用轨迹。</p>`,
      hintEn: String.raw`Base case: <code>if (b == 0) return a;</code>. Recursive step: <code>return gcd(b, a % b);</code>.`,
      hintZh: String.raw`基准条件为 <code>if (b == 0) return a;</code>，递归步为 <code>return gcd(b, a % b);</code>。`,
      answerShortEn: "gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) -> returns 6.",
      answerShortZh: "gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) -> 返回 6。",
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int gcd(int a, int b)
{
    if (b == 0)
        return a;              /* Base case */
    return gcd(b, a % b);      /* Recursive step */
}

int main(void)
{
    printf("gcd(48, 18) = %d\n", gcd(48, 18));
    return 0;
}</pre>
      <p><strong>Trace:</strong> $\gcd(48, 18) \to \gcd(18, 48 \bmod 18 = 12) \to \gcd(12, 18 \bmod 12 = 6) \to \gcd(6, 12 \bmod 6 = 0) \to \text{returns } 6$.</p>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int gcd(int a, int b)
{
    if (b == 0)
        return a;              /* 基准情形：余数为 0 时返回除数 a */
    return gcd(b, a % b);      /* 递归步：用除数和余数继续辗转相除 */
}

int main(void)
{
    printf("gcd(48, 18) = %d\n", gcd(48, 18));
    return 0;
}</pre>
      <p><strong>调用栈轨迹：</strong> $\gcd(48, 18) \to \gcd(18, 12) \to \gcd(12, 6) \to \gcd(6, 0) \to \text{命中基准返回 } 6$。</p>`
    }
  ]
};

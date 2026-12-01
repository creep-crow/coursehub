/* ============================================================================
 * Chapter 11 — Arrays, Addresses, and Pointers (数组、内存地址与指针)
 * Course: COMP-C (C Programming · First Book of ANSI C, 4th Ed.)
 * ========================================================================== */
CourseHub.data("c-lang").ch11 = {
  id: "ch11",
  number: "Chapter 11",
  titleEn: "Arrays, Addresses, and Pointers",
  titleZh: "第 11 章：数组、内存地址与指针",
  subtitleEn:
    "Array expressions and pointer conversion,*(a + i) vs a[i], pointer arithmetic & scaling, *p++ vs (*p)++, array decay, passing array addresses to functions, 2D array pointers int (*pt)[3], string pointers, and pointer arrays char *seasons[4].",
  subtitleZh:
    "数组表达式与指针转换、*(a + i) 与 a[i] 的等价性、指针算术与类型缩放、*p++ 与 (*p)++ 辨析、数组退化（Decay）、向函数传递数组地址、二维数组行指针 int (*pt)[3]、字符串指针与指针数组 char *seasons[4]。",
  examWeight: "重中之重（约 15–20 分 · C 语言灵魂章节，必考指针运算追踪与编程题）",

  keyTakeaways: [
    {
      en: "For any array grade and index i, subscript notation grade[i] is internally converted by the compiler into pointer offset notation *(grade + i), and &grade[i] is equivalent to (grade + i). Parentheses in *(grade + i) are mandatory because * has higher precedence than +!",
      zh: "对任意数组 grade 和下标 i，C 编译器在底层将下标访问 grade[i] 自动转换为指针偏移解引用 *(grade + i)，而取址 &grade[i] 完全等价于 (grade + i)。注意 *(grade + i) 的括号必不可少，因为解引用运算符 * 的优先级高于加法 +（若写 *grade + i 则等价于 grade[0] + i）！"
    },
    {
      en: "An array is an object of array type, not a pointer constant or a hidden pointer variable. In most expressions its value converts to a pointer to its first element. p = a; and p++; can be valid, while a = p; and a++; are invalid because an array is not a modifiable lvalue.",
      zh: "数组是数组类型的对象，不是指针常量，也不会额外生成隐藏的指针变量。在多数表达式中，数组会转换为指向首元素的指针；p = a; 和 p++; 可以合法，而 a = p;、a++; 非法，因为数组不是可修改左值。"
    },
    {
      en: "Pointer arithmetic scales automatically by sizeof(pointed-to type): if p is an int * (where sizeof(int) == 4) at address 1000, then p + 1 points to address 1004, and p + i points to 1000 + 4*i.",
      zh: "指针加减整数会按所指类型的字节大小 sizeof(type) 自动缩放（Scaling）：若 int *p（4 字节）当前保存地址 1000，则 p + 1 指向地址 1004（跳过 1 个 int），p + i 指向地址 1000 + 4*i。"
    },
    {
      en: "Master the unary operator precedence idioms: *p++ dereferences p first, then increments the pointer p (equivalent to *(p++)); (*p)++ increments the integer value pointed to by p; *++p increments p first, then dereferences the new address.",
      zh: "熟记单目运算符结合律口诀（* 与 ++ 同级且从右向左结合）：*p++ 等价于 *(p++)（先取出 *p 的值，再让指针 p 向后移一位）；(*p)++ 是将 p 所指向的变量的值加 1（指针本身不动）；*++p 是先让指针 p 向后移一位，再取新位置的值。"
    },
    {
      en: "Distinguish int (*pt)[3] (a single pointer to a 3-element integer row, used for passing 2D arrays) from int *pt[3] (an array of 3 pointers to int, such as char *seasons[4] for ragged string tables).",
      zh: "严格区分圆括号与方括号的优先级：int (*pt)[3] 是“行指针”（1 个指向含 3 个 int 的一维数组的指针，用于接收二维数组参数 int nums[][3]）；而 int *pt[3] 是“指针数组”（含 3 个元素的数组，每个元素都是 int * 指针，如存储四季名称的 char *seasons[4]）。"
    }
  ],

  sections: [
    /* ========================================================================
     * 11.1 Array Names as Pointers & Pointer Basics
     * ====================================================================== */
    {
      id: "11.1",
      titleEn: "11.1 Array Names as Pointers & Pointer Basics (& and *)",
      titleZh: "11.1 指针基础与数组名作为指针：*(grade + i) 与 grade[i]",
      intuition: {
        en: String.raw`<p>Declaring <code>int grade[5] = {98,87,92,79,85};</code> creates an array object holding five contiguous integers. In most expressions, <code>grade</code> converts to a pointer to <code>grade[0]</code>; it does not create a separate pointer object. Subscripting is defined using pointer addition and dereferencing.</p>`,
        zh: String.raw`<p>声明 <code>int grade[5] = {98,87,92,79,85};</code> 会创建含五个连续整数的数组对象。在多数表达式中，<code>grade</code> 转换为指向 <code>grade[0]</code> 的指针，并不会另建一个隐藏的指针对象。数组下标运算定义为指针加法与解引用的组合。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 11.1 — Equivalence of Subscript and Pointer Notation (PPT Slides 13–39)",
          labelZh: "核心概念 11.1 —— 下标表示法与指针偏移表示法的完全等价性",
          contentEn: String.raw`<p>Let <code>int grade[5] = {98, 87, 92, 79, 85};</code> and <code>int *gPtr = &amp;grade[0];</code> (or simply <code>int *gPtr = grade;</code>). Then all four expressions below access the exact same <code>i</code>-th element:</p>
          <table>
            <thead>
              <tr><th>Element Index</th><th>Array Subscript</th><th>Pointer Offset from Array Name</th><th>Pointer Subscript</th><th>Pointer Offset from Variable</th></tr>
            </thead>
            <tbody>
              <tr><td>Element 0</td><td><code>grade[0]</code></td><td><code>*grade</code> or <code>*(grade + 0)</code></td><td><code>gPtr[0]</code></td><td><code>*gPtr</code> or <code>*(gPtr + 0)</code></td></tr>
              <tr><td>Element 1</td><td><code>grade[1]</code></td><td><code>*(grade + 1)</code></td><td><code>gPtr[1]</code></td><td><code>*(gPtr + 1)</code></td></tr>
              <tr><td>Element <code>i</code></td><td><code>grade[i]</code></td><td><code>*(grade + i)</code></td><td><code>gPtr[i]</code></td><td><code>*(gPtr + i)</code></td></tr>
              <tr><td>Address of <code>i</code></td><td><code>&amp;grade[i]</code></td><td><code>grade + i</code></td><td><code>&amp;gPtr[i]</code></td><td><code>gPtr + i</code></td></tr>
            </tbody>
          </table>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int a[5] = { 10, 20, 30, 40, 50 };
    int *p   = a; /* same as p = &amp;a[0]; */

    for (int i = 0; i &lt; 5; i++)
        printf("a[%d] = %d, *(p + %d) = %d, p[%d] = %d\n",
               i, a[i], i, *(p + i), i, p[i]);
    return 0;
}</pre>`,
          contentZh: String.raw`<p>设 <code>int grade[5] = {98, 87, 92, 79, 85};</code> 且定义指针变量 <code>int *gPtr = grade;</code>（等价于 <code>&amp;grade[0]</code>）。C 语言中指针与下标可以双向互换（即便是真正的指针变量 <code>gPtr</code>，也完全可以使用下标写法 <code>gPtr[i]</code>！）：</p>
          <table>
            <thead>
              <tr><th>访问目标</th><th>数组名 + 下标</th><th>数组名 + 指针偏移</th><th>指针变量 + 下标</th><th>指针变量 + 偏移</th></tr>
            </thead>
            <tbody>
              <tr><td>第 0 个元素值</td><td><code>grade[0]</code></td><td><code>*grade</code> 或 <code>*(grade + 0)</code></td><td><code>gPtr[0]</code></td><td><code>*gPtr</code> 或 <code>*(gPtr + 0)</code></td></tr>
              <tr><td>第 <code>i</code> 个元素值</td><td><code>grade[i]</code></td><td><code>*(grade + i)</code></td><td><code>gPtr[i]</code></td><td><code>*(gPtr + i)</code></td></tr>
              <tr><td>第 <code>i</code> 个元素地址</td><td><code>&amp;grade[i]</code></td><td><code>grade + i</code></td><td><code>&amp;gPtr[i]</code></td><td><code>gPtr + i</code></td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<strong>Why are parentheses required in <code>*(grade + i)</code>? (PPT Slide 227):</strong> Because the unary indirection operator <code>*</code> has higher precedence than binary addition <code>+</code>! Without parentheses, <code>*grade + i</code> means <code>(*grade) + i</code>, which takes the first element <code>grade[0]</code> and adds <code>i</code> to its value!`,
          noteZh: String.raw`<strong>⚠️ PPT Slide 227 必考强调 —— 为什么 <code>*(grade + i)</code> 的圆括号绝对不能省？</strong>
          因为单目解引用运算符 <code>*</code> 的优先级高于双目加法 <code>+</code>！如果漏掉括号写成 <code>*grade + i</code>，编译器会按 <code>(*grade) + i</code> 解析，即取出首元素 <code>grade[0]</code> 的值再加上整数 <code>i</code>（例如 <code>98 + i</code>），而不是访问第 <code>i</code> 个元素！`
        }
      ]
    },

    /* ========================================================================
     * 11.2 Manipulating Pointers & Pointer Arithmetic
     * ====================================================================== */
    {
      id: "11.2",
      titleEn: "11.2 Manipulating Pointers & Pointer Arithmetic",
      titleZh: "11.2 指针操作与指针算术运算",
      intuition: {
        en: String.raw`<p>When you add <code>1</code> to a pointer (<code>p + 1</code> or <code>p++</code>), C does <strong>not</strong> add 1 byte to the raw address. Instead, it scales the addition by <code>sizeof(*p)</code> bytes so that <code>p + 1</code> always points cleanly to the start of the <strong>next element</strong> in the array!</p>`,
        zh: String.raw`<p>给指针加 <code>1</code>（<code>p + 1</code> 或 <code>p++</code>）绝不是简单地把内存地址加 1 个字节！C 编译器会自动乘上指针所指数据类型的字节数 <code>sizeof(*p)</code>（称为<strong>地址缩放 Scaling</strong>）：<code>char *</code> 加 1 前进 1 字节，<code>int *</code>（32/64 位系统）加 1 前进 4 字节，<code>double *</code> 加 1 前进 8 字节，从而保证 <code>p + 1</code> 永远精准指向数组中的<strong>下一个元素</strong>！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 11.2 — Address Scaling, *p++ Idioms, and Pointer Initialization (PPT Slides 40–61)",
          labelZh: "核心概念 11.2 —— 指针算术缩放、*p++ 四大表达式辨析与指针初始化",
          contentEn: String.raw`<p><strong>1. Pointer Arithmetic &amp; Relational Comparisons:</strong></p>
          <ul>
            <li><strong>Addition / Subtraction of an integer <code>k</code>:</strong> <code>p + k</code> advances by $k \times \text{sizeof}(\text{type})$ bytes.</li>
            <li><strong>Subtraction of two pointers (<code>p2 - p1</code>):</strong> Meaningful only when both point into the <em>same array</em>; returns the number of array elements separating them (of type <code>ptrdiff_t</code>), i.e., $(\text{addr}_2 - \text{addr}_1) / \text{sizeof}(\text{type})$.</li>
            <li><strong>Relational comparisons (<code>==, !=, &lt;, &lt;=, &gt;, &gt;=</code>):</strong> Can check whether a pointer has reached the end of an array (e.g. <code>while (p &lt; a + 5)</code>) ; test <code>NULL</code> only with <code>==</code> or <code>!=</code>. Pointer ordering and subtraction require the same array (or its one-past position), apart from special struct-member rules.</li>
          </ul>
          <p><strong>2. The Four Classic <code>*</code> and <code>++</code> Combinations (Right-to-Left Associativity!):</strong></p>
          <table>
            <thead>
              <tr><th>Expression</th><th>Equivalent Grouping</th><th>Value of Expression</th><th>Side Effect on <code>p</code> and <code>*p</code></th></tr>
            </thead>
            <tbody>
              <tr><td><code>*p++</code></td><td><code>*(p++)</code></td><td>Old <code>*p</code> (before moving <code>p</code>)</td><td>Pointer <code>p</code> advances to next element; pointed value unchanged.</td></tr>
              <tr><td><code>(*p)++</code></td><td><code>(*p)++</code></td><td>Old <code>*p</code> (before +1)</td><td>Pointed-to element value increments by 1; pointer <code>p</code> does NOT move!</td></tr>
              <tr><td><code>*++p</code></td><td><code>*(++p)</code></td><td>New <code>*(p + 1)</code></td><td>Pointer <code>p</code> advances first, then dereferences the new element.</td></tr>
              <tr><td><code>++*p</code></td><td><code>++(*p)</code></td><td>New <code>(*p) + 1</code></td><td>Pointed-to element value increments by 1 first; pointer <code>p</code> does NOT move!</td></tr>
            </tbody>
          </table>
          <pre class="code-snippet">/* PPT Slide 229–235: Summing an array with *nPtr++ */
int nums[5] = { 16, 54, 7, 43, -5 };
int total = 0, *nPtr = nums; /* same as nPtr = &amp;nums[0]; */

for (int i = 0; i &lt; 5; i++)
    total += *nPtr++; /* adds current *nPtr to total, then advances nPtr to next int */</pre>`,
          contentZh: String.raw`<p><strong>1. 指针算术三大法则：</strong></p>
          <ul>
            <li><strong>指针 $\pm$ 整数 $k$：</strong> 实际字节地址变化量为 $k \times \text{sizeof(基类型)}$。</li>
            <li><strong>同数组内两指针相减 <code>p2 - p1</code>：</strong> 返回两个指针之间相差的<strong>元素个数</strong>（即 $\frac{\text{字节地址差}}{\text{sizeof(基类型)}}$，绝不是直接的字节差！）。注意：指向不同数组的两个指针相减是未定义行为。</li>
            <li><strong>指针关系比较（<code>==, !=, &lt;, &gt;</code> 等）：</strong> 常用于循环边界控制，如 <code>while (nPtr &lt; nums + 5)</code>。</li>
          </ul>
          <p><strong>2. 必考神表 —— <code>*</code> 与 <code>++</code> 四种组合的优先级与副作用（单目运算符从右向左结合）：</strong></p>
          <table>
            <thead>
              <tr><th>表达式</th><th>等价结合方式</th><th>表达式求值结果</th><th>对指针 <code>p</code> 及所指元素 <code>*p</code> 的副作用</th></tr>
            </thead>
            <tbody>
              <tr><td><code>*p++</code></td><td><code>*(p++)</code></td><td>移动前的旧元素值 <code>*p</code></td><td><strong>指针 <code>p</code> 向后移 1 个元素</strong>；原元素的值不变（高频：<code>total += *nPtr++;</code>）</td></tr>
              <tr><td><code>(*p)++</code></td><td><code>(*p)++</code></td><td>自增前的旧元素值 <code>*p</code></td><td><strong>指针 <code>p</code> 原地不动</strong>；它指向的数组元素的值加 1</td></tr>
              <tr><td><code>*++p</code></td><td><code>*(++p)</code></td><td>移动后的新元素值 <code>*(p+1)</code></td><td><strong>指针 <code>p</code> 先向后移 1 个元素</strong>，再取出新位置的值</td></tr>
              <tr><td><code>++*p</code></td><td><code>++(*p)</code></td><td>自增后的新元素值 <code>*p + 1</code></td><td><strong>指针 <code>p</code> 原地不动</strong>；它指向的数组元素的值先加 1</td></tr>
            </tbody>
          </table><p>与 NULL 比较应使用 == 或 !=，不能使用 &lt;、&gt; 等关系运算。数组指针的大小比较与相减必须在同一数组（允许尾后一位）内进行；尾后一位不能解引用。</p>`,
          noteEn: String.raw`<strong>Pointer Initialization (PPT Slide 55–60):</strong> When declaring a pointer, you can initialize it immediately to a previously declared variable or array: <code>int *ptNum = &amp;miles;</code> or <code>double *zing = &amp;prices[0];</code> (which is identical to <code>double *zing = prices;</code>). Remember that in <code>double *zing = prices;</code>, the <code>*</code> is part of the declaration syntax telling the compiler <code>zing</code> is a pointer; it is assigning <code>prices</code> to <code>zing</code>, NOT to <code>*zing</code>!`,
          noteZh: String.raw`<strong>指针声明时初始化（PPT Slides 55–60）：</strong> <code>double *zing = &amp;prices[0];</code> 与 <code>double *zing = prices;</code> 完全等价。切记初学者常见误区：声明语句 <code>double *zing = prices;</code> 中的星号 <code>*</code> 只是类型声明符（表示 <code>zing</code> 是个指针），它的含义是把地址 <code>prices</code> 赋给指针变量 <code>zing</code>，等同于分两句写 <code>double *zing; zing = prices;</code>（绝不是 <code>*zing = prices;</code>）！`
        }
      ]
    },

    /* ========================================================================
     * 11.3 Arrays vs. Pointers — Decay
     * ====================================================================== */
    {
      id: "11.3",
      titleEn: "11.3 Arrays vs. Pointers — Array-to-Pointer Conversion",
      titleZh: "11.3 数组与指针的本质区别：数组退化（Decay）与数组对象",
      intuition: {
        en: String.raw`<p>Think of an array name (<code>int a[3];</code>) as a permanent street address plaque bolted onto a building, and a pointer variable (<code>int *p;</code>) as a sticky note on which you can write any building's address. You can copy the plaque's address onto your sticky note (<code>p = a;</code>) and update your sticky note (<code>p++;</code>), but you can NEVER unbolt the plaque and move the building (<code>a++;</code> or <code>a = p;</code> is illegal)!</p>`,
        zh: String.raw`<p>把<strong>数组名 <code>a</code></strong> 想象成钉死在整栋大楼外墙上的“固定门牌号”（类比固定存储位置；数组本身不是指针），而把<strong>指针变量 <code>p</code></strong> 想象成一张可以随时擦写的“便利贴”。你可以把大楼的门牌号抄到便利贴上（<code>p = a;</code>），也可以随时修改便利贴上的地址（<code>p++;</code>）；但你<strong>绝对不能把大楼外墙上的门牌号拆下来改写</strong>（因此 <code>a++;</code> 或 <code>a = &amp;a[2];</code> 是非法的编译错误）！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 11.3 — Array Decay & The Two Exceptions (sizeof and &)",
          labelZh: "核心概念 11.3 —— 数组名退化（Decay）规则与两大不退化例外",
          contentEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int a[3] = { 10, 20, 30 };
    int *p   = a;

    p++;          /* LEGAL: p is a pointer variable; now points to a[1] (20) */
    /* a++; */    /* ILLEGAL: 'a' is an array, NOT a modifiable lvalue! */
    /* a = p; */  /* ILLEGAL: cannot assign to an array name! */

    printf("sizeof(a) = %zu, sizeof(p) = %zu\n", sizeof(a), sizeof(p));
    return 0;
}</pre>
          <p><strong>When does an array name NOT decay into a pointer?</strong></p>
          <ol>
            <li><strong><code>sizeof(a)</code>:</strong> Returns the total byte size of the entire array ($3 \times 4 = 12$ bytes), whereas <code>sizeof(p)</code> returns the size of a single memory address (8 bytes on a 64-bit machine, or 4 bytes on a 32-bit machine).</li>
            <li><strong>Unary address-of <code>&amp;a</code>:</strong> Has type <code>int (*)[3]</code> (pointer to the whole 3-element array), whereas <code>a</code> decays to <code>&amp;a[0]</code> of type <code>int *</code> (also note: the array is not an <code>int *</code> object, so <code>&amp;a</code> cannot mean taking the address of a separate pointer object for the array to get an <code>int **</code>!).</li>
          </ol>`,
          contentZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int a[3] = { 10, 20, 30 };
    int *p   = a;

    p++;          /* 合法：p 是指针变量，自增后指向 a[1] (20) */
    /* a++; */    /* 非法编译错误：数组对象不是可修改左值，不能自增！ */
    /* a = p; */  /* 非法编译错误：数组不是可修改左值，不能被赋值！ */

    printf("sizeof(a) = %zu, sizeof(p) = %zu\n", sizeof(a), sizeof(p));
    return 0;
}</pre>
          <p><strong>⚠️ 网站 11.3 节思考题 —— 数组名在什么情况下不会退化（Decay）为首元素指针？</strong></p>
          <ol>
            <li><strong>作为 <code>sizeof(a)</code> 的操作数时：</strong> <code>sizeof(a)</code> 返回整个数组占用的总字节数（如 $3 \times 4 = 12$ 字节）；而一旦赋给指针或作为函数参数退化后，<code>sizeof(p)</code> 只返回指针变量本身的字节大小（64 位系统为 8 字节，32 位系统为 4 字节）！</li>
            <li><strong>作为取址运算符 <code>&amp;a</code> 的操作数时：</strong> 尽管数值地址与 <code>&amp;a[0]</code> 相同，但 <code>&amp;a</code> 的类型是“指向整个长度为 3 的数组的指针” <code>int (*)[3]</code>（因此 <code>&amp;a + 1</code> 会一次性跨过整个数组的 12 个字节！）。</li>
          </ol>`
        }
      ]
    },

    /* ========================================================================
     * 11.4 Passing Array Addresses, 2D Array Pointers & String Pointers
     * ====================================================================== */
    {
      id: "11.4",
      titleEn: "11.4 Passing Array Addresses to Functions, 2D Array Pointers & String Pointers",
      titleZh: "11.4 向函数传递数组地址、二维数组行指针与字符串指针/指针数组",
      intuition: {
        en: String.raw`<p>When you pass an array to a function (<code>findMax(nums, 5)</code>), C does NOT copy all 5 elements onto the stack. Instead, it passes the base address <code>&amp;nums[0]</code>! Inside the function, the parameter <code>int vals[]</code> is actually a true pointer variable <code>int *vals</code> — which means you can freely increment <code>vals++</code> inside <code>findMax</code> without affecting <code>nums</code> in <code>main()</code>!</p>`,
        zh: String.raw`<p>当你把数组传给函数 <code>findMax(nums, 5)</code> 时，C 语言<strong>绝不会把整个数组拷贝一份压栈</strong>，而是仅仅传递了数组首元素的地址 <code>&amp;nums[0]</code>（按地址传递）！在被调函数内部，形参写 <code>int vals[]</code> 和写 <code>int *vals</code> 是 100% 等价的——此时的 <code>vals</code> 是一个<strong>真正的局部指针变量</strong>，因此你可以在 <code>findMax</code> 内部放心大胆地执行 <code>vals++</code>，而丝毫不会影响 <code>main()</code> 中的原数组 <code>nums</code>！</p>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Concept 11.4 — Array Parameters, Sub-Array Slices, and 2D Array Pointers (PPT Slides 62–114)",
          labelZh: "核心概念 11.4 —— 数组形参指针化、传递子数组切片与二维数组指针 int (*pt)[3]",
          contentEn: String.raw`<p><strong>1. Rewriting <code>findMax()</code> with Pointer Increment (PPT Slide 66–78 &amp; 239–241):</strong></p>
          <pre class="code-snippet">int findMax(int *vals, int numEls) /* equivalent to: int vals[] */
{
    int i, max;
    max = *vals++; /* gets vals[0] and advances vals to point to vals[1] */

    for (i = 1; i &lt; numEls; i++, vals++)
        if (max &lt; *vals)
            max = *vals;

    return max;
}
/* Note: Calling findMax(&amp;nums[2], 3) or findMax(nums + 2, 3) is also valid!
 * It finds the maximum of the 3 elements starting at nums[2]. */</pre>
          <p><strong>2. Advanced Pointer Notation for 2D Arrays (PPT Slides 82–106):</strong> For <code>int nums[2][3] = {{16, 18, 20}, {25, 26, 27}};</code>, a function receiving this 2D array can declare its parameter in three equivalent ways:</p>
          <ul>
            <li><code>void calc(int pt[2][3])</code> or <code>void calc(int pt[][3])</code></li>
            <li><code>void calc(int (*pt)[3])</code> &larr; <strong>Correct:</strong> a single pointer to rows of 3 integers.</li>
            <li><strong>WRONG:</strong> <code>void calc(int *pt[3])</code> &larr; This declares an array of 3 <code>int *</code> pointers!</li>
          </ul>
          <p>Within <code>calc()</code>, accessing element at row <code>i</code>, column <code>j</code> can be written equivalently as: <code>nums[i][j]</code> $\equiv$ <code>*(nums[i] + j)</code> $\equiv$ <code>(*(nums + i))[j]</code> $\equiv$ <code>*(*(nums + i) + j)</code>. In particular, <code>*(*nums)</code> is <code>nums[0][0]</code> (16), <code>*(*nums + 1)</code> is <code>nums[0][1]</code> (18), and <code>**(nums + 1)</code> is <code>nums[1][0]</code> (25).</p>`,
          contentZh: String.raw`<p><strong>1. 用指针自增重写 <code>findMax()</code> 及传递子数组切片（PPT Slides 66–78, 239–241）：</strong></p>
          <pre class="code-snippet">int findMax(int *vals, int numEls) /* 形参 vals 是真正的指针变量！ */
{
    int i, max;
    max = *vals++; /* 取出首元素 vals[0] 赋给 max，同时 vals 后移指向 vals[1] */

    for (i = 1; i &lt; numEls; i++, vals++)
        if (max &lt; *vals)
            max = *vals;

    return max;
}
/* 切片技巧：调用 findMax(&amp;nums[2], 3) 或 findMax(nums + 2, 3) 完全合法！
 * 它表示把 nums[2] 的地址作为子数组起点传入，只求从 nums[2] 开始的连续 3 个元素的最大值。 */</pre>
          <p><strong>2. 二维数组的高级指针表示法（PPT Slides 82–106 核心难点）：</strong> 设 <code>int nums[2][3] = {{16, 18, 20}, {25, 26, 27}};</code>：</p>
          <ul>
            <li>接收该二维数组的函数形参有三种<strong>完全等价的正确写法</strong>：<code>calc(int pt[2][3])</code>、<code>calc(int pt[][3])</code>、以及行指针 <strong><code>calc(int (*pt)[3])</code></strong>（指向含 3 个整数的一维行数组的指针）。</li>
            <li><strong>典型错误写法：</strong> <code>calc(int *pt[3])</code> —— 由于 <code>[]</code> 优先级高于 <code>*</code>，这表示由 3 个 <code>int *</code> 指针组成的指针数组，类型不匹配！</li>
            <li><strong>二维数组元素的四种等价访问形式：</strong> <code>nums[i][j]</code> $\equiv$ <code>*(nums[i] + j)</code> $\equiv$ <code>(*(nums + i))[j]</code> $\equiv$ <code>*(*(nums + i) + j)</code>。特别地：<code>**nums</code> 即 <code>nums[0][0]</code> (16)，<code>*(*nums + 1)</code> 即 <code>nums[0][1]</code> (18)，<code>**(nums + 1)</code> 即 <code>nums[1][0]</code> (25)。</li>
          </ul>`
        },
        {
          type: "example",
          labelEn: "Concept 11.5 — Processing & Creating Strings with Pointers, and Pointer Arrays (PPT Slides 115–175)",
          labelZh: "核心概念 11.5 —— 用指针处理/创建字符串及指针数组 (char *seasons[4])",
          contentEn: String.raw`<p><strong>1. Pointer Version of <code>strcopy</code> (PPT Slides 117–132 &amp; 243):</strong></p>
          <pre class="code-snippet">void strcopy(char *string1, const char *string2)
{
    while ((*string1++ = *string2++) != '\0')
        ; /* copies each char including '\0', when expression becomes 0 and loop stops! */
}</pre>
          <p><strong>2. <code>char message1[] = "abcdef";</code> vs <code>char *message2 = "abcdef";</code> (PPT Slides 136–157):</strong></p>
          <ul>
            <li><code>char message1[81] = "abcdef";</code> allocates an 81-byte modifiable array on the stack. You CANNOT write <code>message1 = "new";</code>, but you CAN write <code>strcpy(message1, "new");</code> or <code>message1[0] = 'A';</code>.</li>
            <li><code>char *message2 = "abcdef";</code> allocates only a single pointer variable pointing to a read-only string literal in static memory. You CAN reassign the pointer <code>message2 = "new string";</code>, but you must NOT modify its characters or copy into an uninitialized pointer:
              <pre class="code-snippet">char *message;             /* reserves space ONLY for an address (uninitialized!) */
strcpy(message, "abcdef"); /* INVALID! Writes into random memory -> Crash! */</pre>
            </li>
          </ul>
          <p><strong>3. Pointer Arrays (PPT Slides 158–175):</strong> An array of character pointers stores ragged-length strings without wasting space:</p>
          <pre class="code-snippet">char *seasons[4] = { "Winter", "Spring", "Summer", "Fall" };
/* seasons[2] points to "Summer"; seasons[2][0] is 'S' */</pre>`,
          contentZh: String.raw`<p><strong>1. 经典一行流指针版字符串拷贝 <code>strcopy</code>（PPT Slides 117–132 &amp; 243）：</strong></p>
          <pre class="code-snippet">void strcopy(char *string1, const char *string2)
{
    while ((*string1++ = *string2++) != '\0')
        ; /* 逐字符复制并双双后移；当把末尾的 '\0' (值为 0) 赋过去后，表达式值为假，循环自然终止！ */
}</pre>
          <p><strong>2. 网站 11.3 思考题 &amp; PPT Slides 136–157 —— <code>char s[] = "abcdef";</code> 与 <code>char *s = "abcdef";</code> 的三大核心差异：</strong></p>
          <ul>
            <li><strong>内存分配与可变性：</strong> <code>char s[] = "abcdef";</code> 在栈上分配了 7 字节的可读写字符数组，允许修改元素 <code>s[0] = 'A';</code>；而 <code>char *s = "abcdef";</code> 只分配了 1 个指针变量，指向只读常量区中的字面量，试图修改 <code>s[0] = 'A';</code> 会触发未定义行为（段错误崩溃）！</li>
            <li><strong>整体重赋值：</strong> 数组名 <code>s</code> 不能重新指向别处（<code>s = "xyz";</code> 非法）；但指针变量可以随时改变指向（<code>s = "xyz";</code> 完全合法）！</li>
            <li><strong>⚠️ 致命野指针错误（PPT Slide 154–156）：</strong>
              <pre class="code-snippet">char *message;             /* 仅声明了一个未初始化的指针变量，没有分配任何字符存储空间！ */
strcpy(message, "abcdef"); /* 严重错误！向随机野地址写入字符串，直接导致程序崩溃！ */</pre>
            </li>
          </ul>
          <p><strong>3. 字符指针数组（Pointer Arrays, PPT Slides 158–175）：</strong> <code>char *seasons[4] = {"Winter", "Spring", "Summer", "Fall"};</code> 声明了包含 4 个 <code>char *</code> 指针的数组，每个元素分别指向对应季节字符串的首地址，比二维字符数组 <code>char seasons[4][10]</code> 更节省内存且交换两个字符串只需交换指针！</p>`
        }
      ]
    }
  ],

  /* ==========================================================================
   * Lecture Exercises (Lab Sheet 11 + Mini Project 4.1)
   * ======================================================================== */
  lectureExercises: [
    {
      id: "c-ch11-ex1",
      sourceEn: "Lab Sheet 11 · Title 11-1 (Array Input and Minimum Element Using a Pointer)",
      sourceZh: "实验指导书 Lab 11 · Title 11-1（完全使用指针读取 5 个整数并求最小值）",
      questionEn: String.raw`<p>Write a C program (Lab Sheet 11 Title 11-1) that declares <code>int a[5], *s, i, small;</code>, sets the pointer <code>s = &amp;a[0];</code>, reads 5 integers into the array using <code>for (i = 0; i &lt; 5; i++, s++) scanf("%d", s);</code>, and then finds and prints the smallest element using only pointer dereferencing <code>*s</code>.</p>`,
      questionZh: String.raw`<p>编写 C 程序（Lab 11 Title 11-1）：声明 <code>int a[5], *s, i, small;</code>，令指针指向数组首元素 <code>s = &amp;a[0];</code>，通过循环 <code>for (i = 0; i &lt; 5; i++, s++) scanf("%d", s);</code> 读入 5 个整数；随后再次用指针遍历数组，仅通过解引用 <code>*s</code> 找出并打印其中的最小元素。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int a[5], *s, i, small;

    s = &amp;a[0];
    printf("Enter 5-Elements:\n");
    for (i = 0; i &lt; 5; i++, s++)
        scanf("%d", s);

    /* Reset pointer s back to the start of the array! */
    s = &amp;a[0];
    small = *s;
    s++; /* advance to a[1] */
    for (i = 1; i &lt; 5; i++, s++) {
        if (*s &lt; small)
            small = *s;
    }

    printf("\nSmallest Element : %d\n", small);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int a[5], *s, i, small;

    s = &amp;a[0];
    printf("Enter 5-Elements:\n");
    /* 注意：s 本身就是地址，所以 scanf("%d", s) 绝不需要加 &amp;！ */
    for (i = 0; i &lt; 5; i++, s++)
        scanf("%d", s);

    /* 关键一步：输入循环结束后 s 已指向数组末尾之外，必须先将 s 重置回 &amp;a[0]！ */
    s = &amp;a[0];
    small = *s;
    s++; /* 指向第 2 个元素 a[1] */
    for (i = 1; i &lt; 5; i++, s++) {
        if (*s &lt; small)
            small = *s;
    }

    printf("\nSmallest Element : %d\n", small);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Two crucial lessons in Title 11-1: (1) Since <code>s</code> is already an address (<code>int *</code>), pass <code>s</code> (NOT <code>&amp;s</code>) to <code>scanf("%d", s)</code>; (2) After the input loop increments <code>s</code> 5 times, <code>s</code> points past the end of <code>a</code>, so you MUST reset <code>s = &amp;a[0];</code> before scanning for <code>small</code>!`,
      keyPointZh: String.raw`Lab 11 Title 11-1 两大核心考点：① 因为指针 <code>s</code> 本身存储的就是地址，传给 <code>scanf("%d", s)</code> 时<strong>不要加 <code>&amp;</code></strong>；② 第一个 <code>for</code> 循环执行完 5 次 <code>s++</code> 后，<code>s</code> 已经越过数组末尾，因此在找最小值前<strong>必须执行 <code>s = &amp;a[0];</code> 将指针重新拨回数组开头</strong>！`
    },
    {
      id: "c-ch11-ex2",
      sourceEn: "Lab Sheet 11 · More Practice 1 (Swapping Two Number Arrays Using Pointers)",
      sourceZh: "实验指导书 Lab 11 · More Practice 1（使用指针逐元素交换两个整型数组）",
      questionEn: String.raw`<p>Write a C program (Lab Sheet 11 More Practice 1) that accepts two integer arrays of the same size from the user and swaps their contents element-by-element using pointers <code>*(a + i)</code> and <code>*(b + i)</code> (or by advancing two pointers <code>p1</code> and <code>p2</code>).</p>`,
      questionZh: String.raw`<p>编写 C 程序（Lab 11 More Practice 1）：读入两个长度相同的整型数组 <code>a</code> 和 <code>b</code>，编写函数或循环，纯粹使用指针解引用操作（如 <code>*(p1 + i)</code> 与 <code>*(p2 + i)</code>）将两个数组的对应元素逐一互换，并打印交换前后的两个数组。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void swapArrays(int *p1, int *p2, int n)
{
    for (int i = 0; i &lt; n; i++) {
        int temp   = *(p1 + i);
        *(p1 + i)  = *(p2 + i);
        *(p2 + i)  = temp;
    }
}

int main(void)
{
    int a[5] = { 1, 2, 3, 4, 5 };
    int b[5] = { 10, 20, 30, 40, 50 };

    swapArrays(a, b, 5);

    printf("Array a after swap: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(a + i));
    printf("\nArray b after swap: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(b + i));
    printf("\n");
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void swapArrays(int *p1, int *p2, int n)
{
    for (int i = 0; i &lt; n; i++) {
        int temp   = *(p1 + i);
        *(p1 + i)  = *(p2 + i);
        *(p2 + i)  = temp;
    }
}

int main(void)
{
    int a[5] = { 1, 2, 3, 4, 5 };
    int b[5] = { 10, 20, 30, 40, 50 };

    swapArrays(a, b, 5);

    printf("Array a after swap: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(a + i));
    printf("\nArray b after swap: ");
    for (int i = 0; i &lt; 5; i++) printf("%d ", *(b + i));
    printf("\n");
    return 0;
}</pre>`,
      keyPointEn: String.raw`Because <code>swapArrays</code> receives pointers to the actual arrays in <code>main()</code>, modifying <code>*(p1 + i)</code> and <code>*(p2 + i)</code> mutates the original arrays in place.`,
      keyPointZh: String.raw`通过传递两个数组的首地址 <code>a</code> 和 <code>b</code>，被调函数利用 <code>*(p1 + i)</code> 和 <code>*(p2 + i)</code> 直接在原内存空间上原地交换了两个数组的全部元素。`
    },
    {
      id: "c-ch11-ex3",
      sourceEn: "Mini Project 4.1 · Pointer Swap Demo (Exchanging Values & Inspecting Addresses)",
      sourceZh: "课程实战项目 4.1 · 指针交换演示器（跨函数交换变量并观察内存地址不变性）",
      questionEn: String.raw`<p>Write the program for Mini Project 4.1 (<code>p4-1.c</code>): declare <code>int x = 10, y = 20;</code> in <code>main()</code>, print their values and memory addresses (<code>&amp;x</code> and <code>&amp;y</code> using <code>%p</code> and <code>(void *)</code>), call <code>swap(&amp;x, &amp;y)</code> to exchange their values through pointers, and print their values and addresses again after the swap.</p>`,
      questionZh: String.raw`<p>编写实战项目 4.1（<code>p4-1.c</code>）：在 <code>main()</code> 中定义 <code>int x = 10, y = 20;</code>，打印交换前的值与内存地址（使用 <code>%p</code> 和 <code>(void *)</code> 转换）；调用 <code>void swap(int *a, int *b)</code> 通过解引用交换两变量的值，再次打印交换后的值与内存地址，验证“值已互换而变量的内存地址不变”。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 4.1 — Pointer Swap Demo (p4-1.c) */
#include &lt;stdio.h&gt;

void swap(int *a, int *b)
{
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void)
{
    int x = 10, y = 20;
    printf("Before: x=%d y=%d\n", x, y);
    printf("        &amp;x=%p  &amp;y=%p\n", (void*)&amp;x, (void*)&amp;y);

    swap(&amp;x, &amp;y);
    printf("\nAfter swap(&amp;x, &amp;y):\n");
    printf("  x=%d y=%d\n", x, y);
    printf("  &amp;x=%p  &amp;y=%p\n", (void*)&amp;x, (void*)&amp;y);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 实战项目 4.1 —— 指针交换演示器 (p4-1.c) */
#include &lt;stdio.h&gt;

void swap(int *a, int *b)
{
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void)
{
    int x = 10, y = 20;
    printf("Before: x=%d y=%d\n", x, y);
    printf("        &amp;x=%p  &amp;y=%p\n", (void*)&amp;x, (void*)&amp;y);

    swap(&amp;x, &amp;y);
    printf("\nAfter swap(&amp;x, &amp;y):\n");
    printf("  x=%d y=%d\n", x, y);
    printf("  &amp;x=%p  &amp;y=%p\n", (void*)&amp;x, (void*)&amp;y);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Notice that <code>&amp;x</code> and <code>&amp;y</code> are identical before and after calling <code>swap(&amp;x, &amp;y)</code>: variables cannot change their locations in memory; <code>swap</code> simply overwrote the integer values stored <em>inside</em> those two fixed addresses!`,
      keyPointZh: String.raw`观察运行结果可以直观理解指针的本质：调用 <code>swap(&amp;x, &amp;y)</code> 前后，<code>&amp;x</code> 和 <code>&amp;y</code> 的十六进制地址分毫不差——变量在内存中的房间号是固定不变的，<code>swap</code> 只是顺着房间号走进去把两个房间里住的整数互换了！`
    },
    {
      id: "c-ch11-ex4",
      sourceEn: "PPT Section 11.3 & 11.4 · Sub-array Slicing & Pointer String Copy",
      sourceZh: "课堂 PPT 进阶例题 · 子数组切片传参与指针字符串反转",
      questionEn: String.raw`<p>Write a function <code>void reverseStr(char *s)</code> that reverses a C string in-place using two pointers (<code>char *left = s</code> and <code>char *right = s + strlen(s) - 1</code>) without using any array subscript brackets <code>[]</code>.</p>`,
      questionZh: String.raw`<p>编写原地反转字符串的函数 <code>void reverseStr(char *s)</code>：要求全程不使用任何方括号下标 <code>[]</code>，而是定义头指针 <code>char *left = s;</code> 与尾指针 <code>char *right = s + strlen(s) - 1;</code>，用指针算术与解引用完成反转。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;string.h&gt;

void reverseStr(char *s)
{
    if (s == NULL || *s == '\0')
        return;

    char *left  = s;
    char *right = s + strlen(s) - 1;

    while (left &lt; right) {
        char temp = *left;
        *left++   = *right;
        *right--  = temp;
    }
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;string.h&gt;

void reverseStr(char *s)
{
    if (s == NULL || *s == '\0')
        return;

    char *left  = s;
    char *right = s + strlen(s) - 1;

    /* 利用同数组内指针的关系比较 left < right 控制循环 */
    while (left &lt; right) {
        char temp = *left;
        *left++   = *right;
        *right--  = temp;
    }
}</pre>`,
      keyPointEn: String.raw`Comparing two pointers with <code>left &lt; right</code> is legal and idiomatic because both point into the same character array <code>s</code>.`,
      keyPointZh: String.raw`因为 <code>left</code> 和 <code>right</code> 指向同一个字符数组内部，直接用关系运算符 <code>left &lt; right</code> 比较地址高低既合法又高效。`
    }
  ],

  /* ==========================================================================
   * Exam Patterns
   * ======================================================================== */
  examPatterns: [
    {
      titleEn: "Pattern 1: Tracing *p++, (*p)++, *++p, and *(a + i) vs *a + i",
      titleZh: "考法一：指针自增组合 (*p++, (*p)++, *++p) 与括号优先级追踪",
      freq: "★★★★★",
      descEn: String.raw`Every C exam features a code-tracing question on pointer increments and precedence: remember that <code>*a + i</code> adds <code>i</code> to <code>a[0]</code>, whereas <code>*(a + i)</code> accesses <code>a[i]</code>; and <code>*p++</code> evaluates to the current <code>*p</code> while advancing <code>p</code> to the next element.`,
      descZh: String.raw`期末必考代码阅读题！务必分清：① <code>*(a + i)</code> 是取 <code>a[i]</code>，而 <code>*a + i</code> 是 <code>a[0] + i</code>；② <code>*p++</code> 返回当前 <code>*p</code> 并把指针 <code>p</code> 移向下一元素，而 <code>(*p)++</code> 把当前所指元素的值加 1（指针不动）。`
    },
    {
      titleEn: "Pattern 2: Pointer Address Scaling & Pointer Subtraction",
      titleZh: "考法二：指针算术的字节缩放计算与两指针相减 (p2 - p1)",
      freq: "★★★★★",
      descEn: String.raw`Questions often state: "Suppose <code>double arr[10];</code> starts at address <code>2000</code> and <code>sizeof(double) == 8</code>. What address is <code>arr + 3</code>?" Answer: $2000 + 3 \times 8 = 2024$. Conversely, if <code>p1 = &amp;arr[1]</code> and <code>p2 = &amp;arr[6]</code>, what is <code>p2 - p1</code>? Answer: <strong><code>5</code></strong> (number of elements, NOT $5 \times 8 = 40$ bytes!).`,
      descZh: String.raw`常考两类计算：① 已知 <code>double arr[10]</code> 首地址为 <code>2000</code>（<code>sizeof(double) == 8</code>），求 <code>arr + 3</code> 的地址值（答：$2000 + 3 \times 8 = 2024$）；② 若 <code>p1 = &amp;arr[1]</code>，<code>p2 = &amp;arr[6]</code>，求 <code>p2 - p1</code> 的值——切记结果是相差的<strong>元素个数 <code>5</code></strong>，绝不是字节差 <code>40</code>！`
    },
    {
      titleEn: "Pattern 3: Valid vs Invalid Operations on Array Names & String Pointers",
      titleZh: "考法三：数组名（非可修改左值）vs 指针变量的合法性判断与二维数组形参声明",
      freq: "★★★★☆",
      descEn: String.raw`Multiple-choice questions test which statements compile: <code>grade = &amp;grade[2];</code> (Illegal — an array is not a modifiable lvalue), <code>char *msg; strcpy(msg, "hi");</code> (Invalid — unallocated pointer), and choosing <code>int (*pt)[3]</code> over <code>int *pt[3]</code> as the parameter for a 2D array <code>int nums[2][3]</code>.`,
      descZh: String.raw`选择题高频辨析：① 对数组名赋值或自增（如 <code>grade = &amp;grade[2];</code> 或 <code>grade++;</code>）一律编译报错；② 未分配空间就对野生字符指针调用 <code>strcpy(msg, "abcdef");</code> 属于严重运行错误；③ 接收二维数组 <code>int nums[2][3]</code> 的指针形参必须写行指针 <code>int (*pt)[3]</code>，不能写指针数组 <code>int *pt[3]</code>。`
    }
  ],

  /* ==========================================================================
   * Practice Questions (8 Questions: mix of mcq, tf, calc, code)
   * ======================================================================== */
  practiceQuestions: [
    {
      id: "c-lang-ch11-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Ch 11.1 & 11.2 · *(a + i) vs *a + i and Pointer Subtraction",
      sourceTagZh: "11.1–11.2 节核心计算 · 指针偏移括号优先级与指针相减",
      questionEn: String.raw`<p>Given the array and pointer declarations below:</p>
      <pre class="code-snippet">int a[5] = { 10, 25, 40, 55, 70 };
int *p1 = &amp;a[1];
int *p2 = &amp;a[4];</pre>
      <p>Find the exact value of each of the following 5 expressions:</p>
      <p>(a) <code>*(a + 2)</code> &nbsp;&nbsp; (b) <code>*a + 2</code> &nbsp;&nbsp; (c) <code>p2 - p1</code> &nbsp;&nbsp; (d) <code>*p2 - *p1</code> &nbsp;&nbsp; (e) <code>p1[2]</code></p>`,
      questionZh: String.raw`<p>设有如下整型数组与指针声明：</p>
      <pre class="code-snippet">int a[5] = { 10, 25, 40, 55, 70 };
int *p1 = &amp;a[1];
int *p2 = &amp;a[4];</pre>
      <p>请分别写出以下 5 个表达式的精确结果：</p>
      <p>(a) <code>*(a + 2)</code> &nbsp;&nbsp; (b) <code>*a + 2</code> &nbsp;&nbsp; (c) <code>p2 - p1</code> &nbsp;&nbsp; (d) <code>*p2 - *p1</code> &nbsp;&nbsp; (e) <code>p1[2]</code></p>`,
      hintEn: String.raw`For (e), remember that <code>p1[2]</code> is defined as <code>*(p1 + 2)</code>, and <code>p1</code> starts at <code>&amp;a[1]</code>!`,
      hintZh: String.raw`注意第 (e) 问：<code>p1</code> 指向的是 <code>a[1]</code>，而 <code>p1[2]</code> 等价于从 <code>p1</code> 再往后偏移 2 个元素，即 <code>*(p1 + 2)</code>！`,
      answerShortEn: String.raw`(a) 40, (b) 12, (c) 3, (d) 45, (e) 55`,
      answerShortZh: String.raw`(a) 40，(b) 12，(c) 3，(d) 45，(e) 55`,
      solutionEn: String.raw`<ul>
        <li><strong>(a) <code>*(a + 2) = 40</code>:</strong> Equivalent to <code>a[2]</code>.</li>
        <li><strong>(b) <code>*a + 2 = 12</code>:</strong> Since <code>*</code> binds tighter than <code>+</code>, this is <code>(*a) + 2 = a[0] + 2 = 10 + 2 = 12</code>.</li>
        <li><strong>(c) <code>p2 - p1 = 3</code>:</strong> Pointer subtraction yields the difference in array indices: $4 - 1 = 3$ elements.</li>
        <li><strong>(d) <code>*p2 - *p1 = 45</code>:</strong> Subtracts the pointed-to values: <code>a[4] - a[1] = 70 - 25 = 45</code>.</li>
        <li><strong>(e) <code>p1[2] = 55</code>:</strong> Since <code>p1</code> points to <code>a[1]</code>, <code>p1[2]</code> is <code>*(p1 + 2) = a[1 + 2] = a[3] = 55</code>.</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(a) <code>*(a + 2) = 40</code>：</strong> 等价于访问下标为 2 的元素 <code>a[2]</code>。</li>
        <li><strong>(b) <code>*a + 2 = 12</code>：</strong> 因 <code>*</code> 优先级高于 <code>+</code>，等价于 <code>(*a) + 2 = a[0] + 2 = 10 + 2 = 12</code>。</li>
        <li><strong>(c) <code>p2 - p1 = 3</code>：</strong> 两指针相减返回相差的元素个数，即下标差 $4 - 1 = 3$。</li>
        <li><strong>(d) <code>*p2 - *p1 = 45</code>：</strong> 解引用后值相减，即 <code>a[4] - a[1] = 70 - 25 = 45</code>。</li>
        <li><strong>(e) <code>p1[2] = 55</code>：</strong> 因为 <code>p1</code> 指向 <code>a[1]</code>，所以 <code>p1[2]</code> 等价于 <code>*(p1 + 2)</code>，即 <code>a[1 + 2] = a[3] = 55</code>！</li>
      </ul>`
    },
    {
      id: "c-lang-ch11-q2",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Ch 11.2 · Tracing *p++, (*p)++, and *++p Side Effects",
      sourceTagZh: "11.2 节高频代码追踪 · *p++、(*p)++ 与 *++p 连续执行追踪",
      questionEn: String.raw`<p>Trace the following program carefully and write the exact two lines of output:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int arr[4] = { 10, 20, 30, 40 };
    int *p = arr;

    int x = *p++;
    int y = (*p)++;
    int z = *++p;

    printf("x=%d, y=%d, z=%d\n", x, y, z);
    printf("arr: %d %d %d %d\n", arr[0], arr[1], arr[2], arr[3]);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>仔细追踪以下程序的每一步指针位置与数组元素变化，写出两行 <code>printf</code> 的精确输出：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int arr[4] = { 10, 20, 30, 40 };
    int *p = arr;

    int x = *p++;
    int y = (*p)++;
    int z = *++p;

    printf("x=%d, y=%d, z=%d\n", x, y, z);
    printf("arr: %d %d %d %d\n", arr[0], arr[1], arr[2], arr[3]);
    return 0;
}</pre>`,
      hintEn: String.raw`Track which index <code>p</code> points to after each of the 3 statements, and which statement actually modifies an element inside <code>arr</code>!`,
      hintZh: String.raw`逐步记录每条语句执行前后指针 <code>p</code> 指向哪个下标，以及哪条语句真正修改了数组 <code>arr</code> 内部的元素值！`,
      answerShortEn: String.raw`Line 1: x=10, y=20, z=30; Line 2: arr: 10 21 30 40`,
      answerShortZh: String.raw`第 1 行：x=10, y=20, z=30；第 2 行：arr: 10 21 30 40`,
      solutionEn: String.raw`<ol>
        <li>Initially, <code>p</code> points to <code>arr[0]</code> (10).</li>
        <li><code>int x = *p++;</code>: assigns <code>x = arr[0] = 10</code>, then advances <code>p</code> to point to <code>arr[1]</code> (20).</li>
        <li><code>int y = (*p)++;</code>: assigns <code>y = arr[1] = 20</code>, and increments <code>arr[1]</code> in place from <code>20</code> to <strong><code>21</code></strong>. Pointer <code>p</code> still points to <code>arr[1]</code>!</li>
        <li><code>int z = *++p;</code>: advances <code>p</code> first so it points to <code>arr[2]</code> (30), then dereferences it to assign <code>z = 30</code>.</li>
        <li>Thus Line 1 prints <code>x=10, y=20, z=30</code>, and Line 2 prints <code>arr: 10 21 30 40</code>.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li>初始时，<code>p</code> 指向 <code>arr[0]</code> (10)。</li>
        <li><code>int x = *p++;</code>：等价于 <code>*(p++)</code>，先取出 <code>arr[0]</code> 的值 <code>10</code> 赋给 <code>x</code>，随后指针 <code>p</code> 后移指向 <code>arr[1]</code>。</li>
        <li><code>int y = (*p)++;</code>：先取出当前所指 <code>arr[1]</code> 的旧值 <code>20</code> 赋给 <code>y</code>，随后将 <code>arr[1]</code> 的值自增变为 <strong><code>21</code></strong>；注意指针 <code>p</code> 原地不动，仍指向 <code>arr[1]</code>！</li>
        <li><code>int z = *++p;</code>：指针 <code>p</code> 先后移指向 <code>arr[2]</code>，再解引用取出 <code>arr[2]</code> 的值 <code>30</code> 赋给 <code>z</code>。</li>
        <li>因此第 1 行输出 <code>x=10, y=20, z=30</code>；第 2 行输出 <code>arr: 10 21 30 40</code>。</li>
      </ol>`
    },
    {
      id: "c-lang-ch11-q3",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "PPT Ch 11 · Array Names, Pointers & String Allocation Traps",
      sourceTagZh: "课堂 PPT 概念辨析 · 数组名不可赋值、下标互换与野指针拷贝",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>If <code>int grade[5];</code> is an array, the assignment <code>grade = &amp;grade[2];</code> is valid in C.</li>
        <li>If <code>int *numPtr = grade;</code> is a pointer variable, then subscript notation <code>numPtr[3]</code> is valid and equivalent to <code>*(numPtr + 3)</code>.</li>
        <li>The two lines <code>char *message; strcpy(message, "abcdef");</code> safely allocate space and copy <code>"abcdef"</code> into <code>message</code>.</li>
        <li>When a 1D array is passed to a function as <code>int findMax(int *vals, int n)</code>, modifying the pointer parameter via <code>vals++</code> inside <code>findMax</code> is legal and does not alter the caller's array address.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列来自课堂 PPT 的四个命题是 <strong>True（真）</strong> 还是 <strong>False（假）</strong>：</p>
      <ol>
        <li>若声明了数组 <code>int grade[5];</code>，则赋值语句 <code>grade = &amp;grade[2];</code> 在 C 语言中是合法的。</li>
        <li>若 <code>int *numPtr = grade;</code> 是一个指针变量，则对指针变量使用下标表示法 <code>numPtr[3]</code> 是完全合法的，且等价于 <code>*(numPtr + 3)</code>。</li>
        <li>语句 <code>char *message; strcpy(message, "abcdef");</code> 可以安全地将字符串 <code>"abcdef"</code> 复制到 <code>message</code> 中。</li>
        <li>当一维数组传给函数 <code>int findMax(int *vals, int n)</code> 时，在函数内部对形参执行 <code>vals++</code> 是合法的，且不会改变主调函数中原数组的首地址。</li>
      </ol>`,
      hintEn: String.raw`Check PPT Slides 35, 37, 154–156, and 239!`,
      hintZh: String.raw`对照 PPT Slide 35、37、154–156 及 239 的结论逐一核对！`,
      answerShortEn: String.raw`1: False, 2: True, 3: False, 4: True`,
      answerShortZh: String.raw`1：假（False），2：真（True），3：假（False），4：真（True）`,
      solutionEn: String.raw`<ol>
        <li><strong>False (PPT Slide 35):</strong> An array is not a modifiable lvalue (though it decays to the address of its first element in value contexts, its base address cannot be reassigned).</li>
        <li><strong>True (PPT Slide 37):</strong> Subscript notation <code>numPtr[i]</code> is valid when the pointer arithmetic and dereference stay within a suitable array and is defined as <code>*(numPtr + i)</code>.</li>
        <li><strong>False (PPT Slide 154–156):</strong> <code>char *message;</code> only reserves space for one uninitialized address — it allocates zero bytes for characters! Calling <code>strcpy</code> into it writes to an arbitrary memory address.</li>
        <li><strong>True (PPT Slide 239):</strong> An array parameter is a local pointer variable initialized with a copy of the base address, so incrementing <code>vals++</code> only modifies the local pointer variable.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假，PPT Slide 35）：</strong> 数组不是可修改左值，不能给整个数组赋值。</li>
        <li><strong>True（真，PPT Slide 37）：</strong> 任何指针变量都可以直接使用下标语法 <code>numPtr[i]</code>，编译器会将其解析为 <code>*(numPtr + i)</code>。</li>
        <li><strong>False（假，PPT Slide 154–156）：</strong> <code>char *message;</code> 仅声明了一个未初始化的野指针，根本没有分配存储字符的内存空间，调用 <code>strcpy</code> 会造成非法内存覆盖崩溃！</li>
        <li><strong>True（真，PPT Slide 239）：</strong> 函数形参 <code>int *vals</code> 是局部指针变量，存放的是实参首地址的副本，因此可以自由执行 <code>vals++</code> 而不会影响 <code>main()</code> 中的实参。</li>
      </ol>`
    },
    {
      id: "c-lang-ch11-q4",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "PPT Slides 93–101 · 2D Array Parameter & Pointer Notation",
      sourceTagZh: "PPT Slides 93–101 · 二维数组函数形参声明与行指针辨析",
      questionEn: String.raw`<p>Suppose <code>int nums[2][3] = {{16, 18, 20}, {25, 26, 27}};</code> is passed to a function <code>calc(nums);</code>. Which of the following parameter declarations for <code>calc</code> is <strong>INVALID</strong> (wrong type)?</p>
      <ol type="A">
        <li><code>void calc(int pt[2][3])</code></li>
        <li><code>void calc(int pt[][3])</code></li>
        <li><code>void calc(int (*pt)[3])</code></li>
        <li><code>void calc(int *pt[3])</code></li>
      </ol>`,
      questionZh: String.raw`<p>设二维数组 <code>int nums[2][3] = {{16, 18, 20}, {25, 26, 27}};</code> 被传递给函数 <code>calc(nums);</code>。根据课堂 PPT（Slides 93–101），下列哪个函数形参声明是<strong>错误的（类型不匹配）</strong>？</p>
      <ol type="A">
        <li><code>void calc(int pt[2][3])</code></li>
        <li><code>void calc(int pt[][3])</code></li>
        <li><code>void calc(int (*pt)[3])</code></li>
        <li><code>void calc(int *pt[3])</code></li>
      </ol>`,
      hintEn: String.raw`Compare <code>int (*pt)[3]</code> (pointer to an array of 3 ints) with <code>int *pt[3]</code> (array of 3 pointers to int).`,
      hintZh: String.raw`对比行指针 <code>int (*pt)[3]</code>（1 个指向含 3 个整数的行的指针）与指针数组 <code>int *pt[3]</code>（3 个整型指针构成的数组）。`,
      answerShortEn: String.raw`D (void calc(int *pt[3]) is an array of 3 int pointers, not a 2D array pointer)`,
      answerShortZh: String.raw`D（int *pt[3] 是含 3 个 int* 的指针数组，不能接收二维数组）`,
      solutionEn: String.raw`<p>When a 2D array <code>int nums[2][3]</code> decays, it becomes a pointer to its first row — i.e., a pointer to an array of 3 integers, written <code>int (*pt)[3]</code> (or <code>int pt[][3]</code> / <code>int pt[2][3]</code>). Because <code>[]</code> has higher precedence than <code>*</code>, <code>int *pt[3]</code> (Option <strong>D</strong>) declares an array of 3 pointers to single integers, which is incompatible with a contiguous 2D array (PPT Slides 98–100).</p>`,
      solutionZh: String.raw`<p>二维数组 <code>int nums[2][3]</code> 作为实参传递时，退化为指向第一行（含 3 个 <code>int</code> 的一维数组）的<strong>行指针</strong>，因此 A、B、C 三种声明完全等价（PPT Slides 94–97）。而选项 <strong>D</strong> 中的 <code>int *pt[3]</code> 因方括号 <code>[]</code> 优先级高于 <code>*</code>，表示“由 3 个 <code>int *</code> 指针构成的数组”，与二维数组内存布局完全不同（PPT Slides 98–100 明确指出其为错误声明）。</p>`
    },
    {
      id: "c-lang-ch11-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Slides 84–105 · 2D Array Dereferencing & Sub-Array Passing",
      sourceTagZh: "PPT Slides 84–105 · 二维数组多重解引用与子数组切片计算",
      questionEn: String.raw`<p>Given <code>int nums[2][3] = { {16, 18, 20}, {25, 26, 27} };</code> and <code>int arr[6] = { 4, 9, 2, 8, 5, 1 };</code>, find the exact value of:</p>
      <p>(a) <code>*(*nums)</code> &nbsp;&nbsp; (b) <code>*(*nums + 2)</code> &nbsp;&nbsp; (c) <code>**(nums + 1)</code> &nbsp;&nbsp; (d) <code>*(*(nums + 1) + 2)</code> &nbsp;&nbsp; (e) <code>findMax(&amp;arr[2], 3)</code> (where <code>findMax(p, k)</code> returns the maximum of <code>k</code> elements starting at <code>p</code>)</p>`,
      questionZh: String.raw`<p>设有二维数组 <code>int nums[2][3] = { {16, 18, 20}, {25, 26, 27} };</code> 以及一维数组 <code>int arr[6] = { 4, 9, 2, 8, 5, 1 };</code>，求下列 5 个表达式的值：</p>
      <p>(a) <code>*(*nums)</code> &nbsp;&nbsp; (b) <code>*(*nums + 2)</code> &nbsp;&nbsp; (c) <code>**(nums + 1)</code> &nbsp;&nbsp; (d) <code>*(*(nums + 1) + 2)</code> &nbsp;&nbsp; (e) <code>findMax(&amp;arr[2], 3)</code>（其中 <code>findMax(p, k)</code> 返回从地址 <code>p</code> 开始的连续 <code>k</code> 个元素的最大值）</p>`,
      hintEn: String.raw`Remember: <code>*(*(nums + r) + c)</code> is <code>nums[r][c]</code>! For (e), which 3 elements of <code>arr</code> start at <code>arr[2]</code>?`,
      hintZh: String.raw`牢记公式 <code>*(*(nums + r) + c) == nums[r][c]</code>！对于 (e)，从 <code>arr[2]</code> 开始的连续 3 个元素是哪三个数？`,
      answerShortEn: String.raw`(a) 16, (b) 20, (c) 25, (d) 27, (e) 8`,
      answerShortZh: String.raw`(a) 16，(b) 20，(c) 25，(d) 27，(e) 8`,
      solutionEn: String.raw`<ul>
        <li><strong>(a) <code>*(*nums) = 16</code>:</strong> <code>nums[0][0]</code>.</li>
        <li><strong>(b) <code>*(*nums + 2) = 20</code>:</strong> <code>nums[0][2]</code> (row 0, col 2).</li>
        <li><strong>(c) <code>**(nums + 1) = 25</code>:</strong> <code>*(*(nums + 1) + 0) = nums[1][0]</code> (row 1, col 0).</li>
        <li><strong>(d) <code>*(*(nums + 1) + 2) = 27</code>:</strong> <code>nums[1][2]</code> (row 1, col 2).</li>
        <li><strong>(e) <code>findMax(&amp;arr[2], 3) = 8</code>:</strong> Passes the sub-array of 3 elements starting at index 2: <code>{arr[2], arr[3], arr[4]} = {2, 8, 5}</code>, whose maximum is <strong>8</strong> ( note: <code>arr[1] = 9</code> is before the slice!).</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(a) <code>*(*nums) = 16</code>：</strong> 即 <code>nums[0][0]</code>。</li>
        <li><strong>(b) <code>*(*nums + 2) = 20</code>：</strong> 即第 0 行第 2 列 <code>nums[0][2]</code>。</li>
        <li><strong>(c) <code>**(nums + 1) = 25</code>：</strong> 即第 1 行第 0 列 <code>nums[1][0]</code>。</li>
        <li><strong>(d) <code>*(*(nums + 1) + 2) = 27</code>：</strong> 即第 1 行第 2 列 <code>nums[1][2]</code>。</li>
        <li><strong>(e) <code>findMax(&amp;arr[2], 3) = 8</code>：</strong> 从 <code>arr[2]</code> 开始取连续 3 个元素，即子数组 <code>{2, 8, 5}</code>（注意下标 1 的 <code>9</code> 不在切片范围内！），因此最大值为 <strong>8</strong>。</li>
      </ul>`
    },
    {
      id: "c-lang-ch11-q6",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Slides 158–175 · Pointer Arrays (char *seasons[4])",
      sourceTagZh: "PPT Slides 158–175 · 字符指针数组元素与偏移访问追踪",
      questionEn: String.raw`<p>Given the pointer array declaration:</p>
      <pre class="code-snippet">char *seasons[4] = { "Winter", "Spring", "Summer", "Fall" };</pre>
      <p>What is printed by each of the following 4 expressions?</p>
      <p>(a) <code>printf("%s", seasons[1]);</code> &nbsp;&nbsp; (b) <code>printf("%s", *(seasons + 3));</code> &nbsp;&nbsp; (c) <code>printf("%c", seasons[2][3]);</code> &nbsp;&nbsp; (d) <code>printf("%s", seasons[0] + 3);</code></p>`,
      questionZh: String.raw`<p>设有如下字符指针数组声明（PPT Slide 167）：</p>
      <pre class="code-snippet">char *seasons[4] = { "Winter", "Spring", "Summer", "Fall" };</pre>
      <p>请写出以下 4 条语句各自打印的输出结果：</p>
      <p>(a) <code>printf("%s", seasons[1]);</code> &nbsp;&nbsp; (b) <code>printf("%s", *(seasons + 3));</code> &nbsp;&nbsp; (c) <code>printf("%c", seasons[2][3]);</code> &nbsp;&nbsp; (d) <code>printf("%s", seasons[0] + 3);</code></p>`,
      hintEn: String.raw`For (d), <code>seasons[0]</code> points to <code>'W'</code> in <code>"Winter"</code>, so <code>seasons[0] + 3</code> is a <code>char *</code> pointing 3 characters further into <code>"Winter"</code>!`,
      hintZh: String.raw`注意第 (d) 问：<code>seasons[0]</code> 指向 <code>"Winter"</code> 的首字母 <code>'W'</code>，给该字符指针加 3（<code>seasons[0] + 3</code>）后指向下标 3 的字符 <code>'t'</code>，再用 <code>%s</code> 打印到结尾！`,
      answerShortEn: String.raw`(a) Spring, (b) Fall, (c) m, (d) ter`,
      answerShortZh: String.raw`(a) Spring，(b) Fall，(c) m，(d) ter`,
      solutionEn: String.raw`<ul>
        <li><strong>(a) <code>Spring</code>:</strong> <code>seasons[1]</code> points to the string <code>"Spring"</code>.</li>
        <li><strong>(b) <code>Fall</code>:</strong> <code>*(seasons + 3)</code> is <code>seasons[3]</code>, which points to <code>"Fall"</code>.</li>
        <li><strong>(c) <code>m</code>:</strong> <code>seasons[2]</code> is <code>"Summer"</code>, and index 3 of <code>"Summer"</code> (<code>'S'=0, 'u'=1, 'm'=2, 'm'=3</code>) is <code>'m'</code>.</li>
        <li><strong>(d) <code>ter</code>:</strong> <code>seasons[0]</code> points to <code>"Winter"</code>; advancing that <code>char *</code> by 3 bytes points to the <code>'t'</code> at index 3, so <code>%s</code> prints the suffix <code>"ter"</code>!</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(a) <code>Spring</code>：</strong> <code>seasons[1]</code> 指向第 2 个字符串 <code>"Spring"</code>。</li>
        <li><strong>(b) <code>Fall</code>：</strong> <code>*(seasons + 3)</code> 等价于 <code>seasons[3]</code>，指向 <code>"Fall"</code>。</li>
        <li><strong>(c) <code>m</code>：</strong> <code>seasons[2]</code> 是 <code>"Summer"</code>，其下标 3 处的字符是 <code>'m'</code>。</li>
        <li><strong>(d) <code>ter</code>：</strong> <code>seasons[0]</code> 指向 <code>"Winter"</code> 的首字符 <code>'W'</code>，<code>seasons[0] + 3</code> 将该字符指针向后移动 3 字节指向 <code>'t'</code>，<code>%s</code> 从 <code>'t'</code> 开始打印直到 <code>'\0'</code>，输出后缀 <code>"ter"</code>！</li>
      </ul>`
    },
    {
      id: "c-lang-ch11-q7",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "PPT Section 11.4 · Custom Pointer-Based String Concatenation (strconcat)",
      sourceTagZh: "11.4 节指针编程 · 用纯指针算术手写字符串拼接函数 my_strcat",
      questionEn: String.raw`<p>Following the style of <code>strcopy(char *string1, char *string2)</code> in PPT Section 11.4, write a function <code>void my_strcat(char *dst, const char *src)</code> using <strong>only pointer notation</strong> (no array subscripts <code>[]</code> and no <code>&lt;string.h&gt;</code> calls) that appends <code>src</code> to the end of <code>dst</code>.</p>`,
      questionZh: String.raw`<p>仿照课堂 PPT 11.4 节的指针版 <code>strcopy</code>，编写自定义字符串拼接函数 <code>void my_strcat(char *dst, const char *src)</code>：要求<strong>全程仅使用指针解引用与自增运算</strong>（不得使用任何方括号下标 <code>[]</code>，也不得调用 <code>&lt;string.h&gt;</code> 库函数），将 <code>src</code> 追加到 <code>dst</code> 末尾。</p>`,
      hintEn: String.raw`First advance <code>dst</code> until <code>*dst == '\0'</code> (be careful not to advance <em>past</em> <code>'\0'</code>!), then copy characters with <code>while ((*dst++ = *src++) != '\0');</code>.`,
      hintZh: String.raw`第一步：先用 <code>while (*dst != '\0') dst++;</code> 将 <code>dst</code> 移动到它末尾的 <code>'\0'</code> 处（切记不要用 <code>while (*dst++)</code>，否则会跨过 <code>'\0'</code> 停在下一格！）；第二步：执行 <code>while ((*dst++ = *src++) != '\0');</code> 逐字符拷贝。`,
      answerShortEn: String.raw`Advance dst while (*dst != '\0') dst++; then copy with while ((*dst++ = *src++) != '\0');`,
      answerShortZh: String.raw`先用 while (*dst) dst++; 定位到末尾 '\0'，再用 while ((*dst++ = *src++) != '\0'); 拷贝。`,
      solutionEn: String.raw`<pre class="code-snippet">void my_strcat(char *dst, const char *src)
{
    /* Step 1: walk dst to its terminating '\0' */
    while (*dst != '\0')
        dst++;

    /* Step 2: copy src (including its '\0') starting at dst's old '\0' */
    while ((*dst++ = *src++) != '\0')
        ;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">void my_strcat(char *dst, const char *src)
{
    /* 第一步：让指针 dst 走到原字符串末尾的 '\0' 位置停下
     * （易错点：绝不能写成 while (*dst++); 否则停下时 dst 已越过 '\0'！） */
    while (*dst != '\0')
        dst++;

    /* 第二步：从 '\0' 位置开始覆写，把 src 连同结尾 '\0' 一并拷入 */
    while ((*dst++ = *src++) != '\0')
        ;
}</pre>`
    },
    {
      id: "c-lang-ch11-q8",
      type: "code",
      difficulty: "hard",
      sourceTagEn: "Ch 11 Synthesis · Returning a Pointer & Finding Both Min and Max via Pointers",
      sourceTagZh: "第 11 章综合编程 · 通过指针形参同时返回数组最小值与最大值及返回最大元素地址",
      questionEn: String.raw`<p>Write a function <code>int *minmax(int *arr, int n, int *minOut, int *maxOut)</code> that scans an integer array of length <code>n</code> using pointer notation, stores the minimum value into <code>*minOut</code>, stores the maximum value into <code>*maxOut</code>, and <strong>returns a pointer</strong> (<code>int *</code>) to the first occurrence of the maximum element in <code>arr</code>.</p>`,
      questionZh: String.raw`<p>结合 11.3 节“返回指针的函数”与 Lab 11，编写函数 <code>int *minmax(int *arr, int n, int *minOut, int *maxOut)</code>：使用指针遍历长度为 <code>n</code> 的整型数组 <code>arr</code>，将数组的最小值存入 <code>*minOut</code>、最大值存入 <code>*maxOut</code>，并<strong>返回指向数组中最大元素的指针（地址）</strong>。</p>`,
      hintEn: String.raw`Initialize <code>*minOut = *maxOut = *arr;</code> and <code>int *maxPtr = arr;</code>, then walk <code>p</code> from <code>arr + 1</code> to <code>arr + n</code>.`,
      hintZh: String.raw`初始化 <code>*minOut = *maxOut = *arr;</code> 以及 <code>int *maxPtr = arr;</code>，然后让指针 <code>p</code> 从 <code>arr + 1</code> 遍历到 <code>arr + n - 1</code>。`,
      answerShortEn: String.raw`Track *minOut, *maxOut, and int *maxPtr in a single pointer loop, returning maxPtr.`,
      answerShortZh: String.raw`单循环同步更新 *minOut、*maxOut 与最大元素指针 maxPtr 并返回 maxPtr。`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int *minmax(int *arr, int n, int *minOut, int *maxOut)
{
    int *maxPtr = arr;
    *minOut = *arr;
    *maxOut = *arr;

    for (int *p = arr + 1; p &lt; arr + n; p++) {
        if (*p &lt; *minOut)
            *minOut = *p;
        if (*p &gt; *maxOut) {
            *maxOut = *p;
            maxPtr  = p;
        }
    }
    return maxPtr;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int *minmax(int *arr, int n, int *minOut, int *maxOut)
{
    int *maxPtr = arr;
    *minOut = *arr;
    *maxOut = *arr;

    for (int *p = arr + 1; p &lt; arr + n; p++) {
        if (*p &lt; *minOut)
            *minOut = *p;
        if (*p &gt; *maxOut) {
            *maxOut = *p;
            maxPtr  = p; /* 记录当前最大元素的内存地址 */
        }
    }
    return maxPtr; /* 返回指向数组中最大元素的指针（切勿返回指向局部变量的指针！） */
}</pre>`
    }
  ]
};

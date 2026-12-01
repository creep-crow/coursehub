/* Course: c-lang | ch08.js — registered via CourseHub.data("c-lang") */
CourseHub.data("c-lang").ch8 = {
  id: "ch8",
  number: "Chapter 8",
  titleEn: "Arrays",
  titleZh: "第八章：数组（Arrays）——一维数组、二维数组与函数传参",
  subtitleEn: "One-dimensional arrays, 0-based subscripts, contiguous memory, global/local/static initialization, character arrays & '\\0', passing arrays to functions, and two-dimensional arrays.",
  subtitleZh: "一维数组声明与连续内存布局、从 0 开始的下标、全局/局部/静态数组初始化、字符数组与 '\\0'、数组作为函数参数（传首地址）以及二维数组与行主序。",
  examWeight: "极高频核心（约 20%，数组下标越界、sizeof 与字符串 '\\0' 长度、数组传参直接修改原数组、二维数组列宽必写规则必考）",
  keyTakeaways: [
    {
      en: "An array of size N stores N elements of the same type in contiguous memory with subscripts from 0 to N - 1. C does NOT check array bounds—accessing arr[N] is an out-of-bounds error!",
      zh: "长度为 N 的数组在连续内存中存放 N 个同类型元素，合法下标范围严格为 0 到 N - 1（绝无 arr[N]！）。C 语言不检查下标越界，访问 arr[N] 会导致未定义行为或覆盖相邻内存。"
    },
    {
      en: "Global arrays and static local arrays default to all zeros (0) if uninitialized, whereas uninitialized auto local arrays contain garbage values (unless partially initialized, e.g., int a[10] = {0};).",
      zh: "全局数组和 static 静态局部数组若未显式赋初值，系统自动全部初始化为 0；而普通 auto 局部数组若不初始化则全是随机垃圾值（但只要写出部分初始化如 int a[10] = {0};，剩余元素会自动补 0！）。"
    },
    {
      en: "Initializing a char array with a string literal char name[] = \"Alice\"; automatically appends a null terminator '\\0', so sizeof(name) is 6 (not 5)!",
      zh: "用双引号字符串字面量初始化字符数组 char name[] = \"Alice\"; 时，编译器会自动在末尾追加空字符 '\\0'，因此数组实际占用 6 个字节（sizeof(name) == 6）！"
    },
    {
      en: "Passing an array to a function passes its starting memory address (NOT a copy), so changes inside the function modify the caller's array! When passing a 2D array, the column size MUST be specified in the parameter declaration: void f(int a[][COLS]).",
      zh: "将数组名传给函数时传递的是数组首元素的内存地址（而非拷贝副本），因此函数内对数组元素的修改会直接改变主调函数的原数组！传递二维数组时，形参声明中第一维（行数）可省，但第二维（列数）绝对不能省略：void f(int a[][4])。"
    }
  ],
  sections: [
    {
      id: "8.1",
      titleEn: "8.1 One-Dimensional Array Declarations & Subscripts",
      titleZh: "8.1 一维数组的声明、连续内存布局与零基下标（Subscripts）",
      intuition: {
        en: String.raw`<p>Up to Chapter 7, every variable we used was a <strong>scalar variable</strong>—capable of holding only a single atomic value at a time. When you need to store 100 student grades of the same type, declaring <code>grade1, grade2, ..., grade100</code> makes it impossible to loop over them!</p>
        <p>A <strong>one-dimensional array</strong> reserves a contiguous row of numbered lockers in memory under a single name (e.g., <code>int grades[5];</code>). Why do C subscripts start at <code>0</code> instead of <code>1</code>? Because the subscript <code>i</code> in <code>grades[i]</code> is the <strong>offset</strong>—the number of elements to step forward from the starting address of the array! To reach the 1st element, you step forward <code>0</code> elements (<code>grades[0]</code>); to reach the 5th element, you step forward <code>4</code> elements (<code>grades[4]</code>).</p>`,
        zh: String.raw`<p>前七章我们使用的变量全都是<strong>标量变量（Scalar Variables）</strong>——同一时刻只能存放一个值。当需要处理同属一种数据类型的成组数据（如全班 100 名学生的成绩）时，我们就需要<strong>一维数组（One-Dimensional Array）</strong>。</p>
        <p><strong>为什么 C 语言数组下标从 <code>0</code> 开始而不是从 <code>1</code> 开始？（网站 8.1 思考题 &amp; PPT 原文）：</strong>因为方括号里的下标（Subscript / Index）表示的是<strong>“从数组首地址开始往后跨越（偏移）多少个元素”</strong>！第 1 个元素就在数组起点处，往后偏移 <code>0</code> 个元素，所以下标是 <code>0</code>（<code>grades[0]</code>）；第 $N$ 个元素往后偏移 $N-1$ 个元素，所以下标是 <code>N - 1</code>（<code>grades[N - 1]</code>）。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Array Declaration, Subscript Expressions & Out-of-Bounds Hazard",
          labelZh: "一维数组声明语法、下标表达式遍历与越界风险",
          contentEn: String.raw`<p><strong>Declaration Syntax:</strong> <code>dataType arrayName[numberOfElements];</code></p>
          <pre class="code-snippet">int    grades[5];     /* 5 contiguous ints: grades[0] .. grades[4] */
char   code[4];       /* 4 contiguous chars: code[0] .. code[3] */
double prices[6];     /* 6 contiguous doubles: prices[0] .. prices[5] */</pre>
          <p><strong>Using Subscripted Variables &amp; <code>for</code> Loops:</strong> Any integer expression can be used as a subscript (e.g., <code>grades[i]</code>, <code>grades[2 * i]</code>, <code>grades[j - i]</code>), allowing effortless traversal with a <code>for</code> loop:</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int grades[5] = { 92, 85, 78, 90, 88 };
    int total = 0;

    for (int i = 0; i &lt; 5; i++)   /* i runs through valid indices 0, 1, 2, 3, 4 */
        total += grades[i];

    printf("Total = %d, Average = %.2f\n", total, total / 5.0);

    /* Printing the array backwards: start at N-1 (4) down to 0 */
    for (int i = 4; i &gt;= 0; i--)
        printf("%d ", grades[i]);
    printf("\n");
    return 0;
}</pre>`,
          contentZh: String.raw`<p><strong>一维数组声明格式：</strong> <code>数据类型 数组名[元素个数];</code></p>
          <pre class="code-snippet">int    grades[5];     /* 分配连续 5 个 int：合法元素为 grades[0] .. grades[4] */
char   code[4];       /* 分配连续 4 个 char：合法元素为 code[0] .. code[3] */
double prices[6];     /* 分配连续 6 个 double：合法元素为 prices[0] .. prices[5] */</pre>
          <p><strong>下标表达式与 <code>for</code> 循环顺序/逆序遍历：</strong>方括号内可以是任何结果为整数的表达式（如 <code>grades[i]</code>、<code>grades[2*i]</code>、<code>grades[j-i]</code>）。正序遍历标准写法为 <code>for (i = 0; i &lt; N; i++)</code>，逆序打印标准写法为 <code>for (i = N - 1; i &gt;= 0; i--)</code>：</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int grades[5] = { 92, 85, 78, 90, 88 };
    int total = 0;

    for (int i = 0; i &lt; 5; i++)   /* 下标 i 取 0, 1, 2, 3, 4 */
        total += grades[i];

    printf("Total = %d, Average = %.2f\n", total, total / 5.0);

    /* 逆序打印数组（网站 8.1 思考题）：从 N-1 (即 4) 递减到 0 */
    for (int i = 4; i &gt;= 0; i--)
        printf("%d ", grades[i]);
    printf("\n");
    return 0;
}</pre>`,
          noteEn: String.raw`<strong>CRITICAL WARNING — No Bounds Checking in C:</strong> If you declare <code>int a[5];</code> and access <code>a[5]</code> or <code>a[12]</code>, the C compiler will <strong>not</strong> report an error! At runtime, your program will silently read or overwrite whatever memory happens to sit past the end of the array, causing corrupted variables or segmentation faults.`,
          noteZh: String.raw`<strong>⚠️ 高频考点——C 语言不检查数组下标越界！</strong>如果声明了 <code>int a[5];</code> 却访问 <code>a[5]</code> 或 <code>a[12]</code>，<strong>编译时不会报错</strong>！运行时程序会直接读写数组末尾之外的非法内存单元（破坏相邻变量的值或触发段错误崩溃）。<p>越界访问属于未定义行为，不能保证只是读到相邻数据或一定崩溃。</p>`
        }
      ]
    },
    {
      id: "8.2",
      titleEn: "8.2 Entering and Displaying Array Data (Programs 8.1 & 8.2)",
      titleZh: "8.2 数组元素的交互式输入与输出（Programs 8.1 & 8.2）",
      intuition: {
        en: String.raw`<p>Each individual array element <code>grades[i]</code> is a scalar variable of the array's element type. Therefore, when reading into <code>grades[i]</code> with <code>scanf()</code>, you MUST still place the address operator <code>&amp;</code> in front of it: <code>scanf("%d", &amp;grades[i]);</code>!</p>`,
        zh: String.raw`<p>带下标的单个数组元素（如 <code>grades[i]</code>）在语法地位上等同于一个普通的整型标量变量。因此用 <code>scanf</code> 读取单个数组元素时，<strong>必须在它前面加上取地址符 <code>&amp;</code></strong>：写成 <code>scanf("%d", &amp;grades[i]);</code>！</p>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Programs 8.1 & 8.2 — Reading, Displaying, and Accumulating Array Elements",
          labelZh: "教材例题 8.1 & 8.2：循环录入、显示与累加一维数组元素",
          contentEn: String.raw`<pre class="code-snippet">/* Program 8.1 &amp; 8.2 Combined: Entering, Displaying, and Totaling 5 Grades */
#include &lt;stdio.h&gt;

int main(void)
{
    int grades[5], total = 0;

    /* 1. Input loop: prompt with 1-based (i + 1), store at 0-based index i */
    for (int i = 0; i &lt; 5; ++i) {
        printf("Enter grade %d: ", i + 1);
        scanf("%d", &amp;grades[i]);
    }

    /* 2. Output &amp; Accumulation loop */
    printf("\nThe total of the grades ");
    for (int i = 0; i &lt; 5; ++i) {
        printf("%d ", grades[i]);
        total += grades[i];
    }
    /* Display total ONCE outside the loop! */
    printf("is %d\n", total);
    return 0;
}</pre>`,
          contentZh: String.raw`<pre class="code-snippet">/* 教材 Program 8.1 &amp; 8.2 综合：循环读入 5 个成绩、打印并求总分 */
#include &lt;stdio.h&gt;

int main(void)
{
    int grades[5], total = 0;

    /* 1. 输入循环：提示信息用 i + 1（符合人类 1..5 习惯），数组下标用 i（0..4） */
    for (int i = 0; i &lt; 5; ++i) {
        printf("Enter grade %d: ", i + 1);
        scanf("%d", &amp;grades[i]);
    }

    /* 2. 输出与累加循环 */
    printf("\nThe total of the grades ");
    for (int i = 0; i &lt; 5; ++i) {
        printf("%d ", grades[i]);
        total += grades[i];
    }
    /* 注意：打印最终总分的 printf 必须放在循环外面，只打印一次！ */
    printf("is %d\n", total);
    return 0;
}</pre>`,
          noteEn: String.raw`You can also find the highest grade or accumulate <code>total += grades[i];</code> directly inside the first input loop right after <code>scanf("%d", &amp;grades[i]);</code>!`,
          noteZh: String.raw`思考题点拨：既可以用第二个独立 <code>for</code> 循环累加求和，也可以在第一个输入循环的 <code>scanf("%d", &amp;grades[i]);</code> 之后直接写 <code>total += grades[i];</code> 边读边加！`
        }
      ]
    },
    {
      id: "8.3",
      titleEn: "8.3–8.4 Global, Local & Static Arrays, Array Initialization & Character Arrays",
      titleZh: "8.3–8.4 全局/局部/静态数组、数组初始化规则与字符数组（'\\0'）",
      intuition: {
        en: String.raw`<p>What is inside an array right after you declare it without an initializer list? Just like scalar variables in Chapter 7, it depends on the array's <strong>storage class</strong>:</p>
        <ul>
          <li><strong>Global arrays</strong> and <strong><code>static</code> local arrays</strong> are created once at compile time and are <strong>automatically zero-filled (all elements start at <code>0</code>)</strong>.</li>
          <li><strong>Automatic (<code>auto</code>) local arrays</strong> are created on the stack on every function call and start with <strong>unpredictable garbage values</strong> unless you initialize them!</li>
        </ul>`,
        zh: String.raw`<p>声明一个数组却不写初值列表时，里面的元素默认是什么值？这取决于数组的<strong>存储类别</strong>：</p>
        <ul>
          <li><strong>全局数组（Global）</strong>与<strong>静态局部数组（<code>static</code> Local）</strong>：在编译期只创建一次，系统<strong>自动将所有数值元素初始化为 <code>0</code></strong>，且跨函数调用持久保留数值。</li>
          <li><strong>自动局部数组（<code>auto</code> Local）</strong>：每次进入函数时在栈上重新创建，函数退出即销毁；若未显式赋初值，内部全是<strong>随机垃圾值</strong>！</li>
        </ul>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Initializer Lists, Partial Initialization, sizeof Trick & Character Arrays ('\\0')",
          labelZh: "初值列表、部分初始化补零规则、sizeof 求元素个数与字符数组末尾的 '\\0'",
          contentEn: String.raw`<p><strong>1. Partial Initialization Rule (Fast Zeroing Trick!):</strong></p>
          <p>If an initializer list has <em>fewer</em> values than the declared array size, the listed values initialize elements starting at index <code>0</code>, and <strong>all remaining elements are automatically initialized to <code>0</code></strong>! For example:</p>
          <pre class="code-snippet">float length[7] = { 7.8f, 6.4f, 4.9f, 11.2f };  /* length[4], [5], [6] become 0.0f! */
int   clean[100] = { 0 };                       /* Initializes ALL 100 elements to 0! */</pre>
          <p><strong>2. Omitting Array Size &amp; the <code>sizeof</code> Length Formula:</strong></p>
          <p>When you provide an initializer list, you may omit the size inside <code>[]</code> and let the compiler count the elements (note: <code>int x[];</code> as an automatic block-scope definition without an initializer is illegal because the compiler cannot know how much memory to reserve!):</p>
          <pre class="code-snippet">int nums[] = { 1, 2, 3, 4, 5 };                 /* Compiler allocates 5 ints */
size_t count = sizeof(nums) / sizeof(nums[0]);  /* 20 bytes / 4 bytes = 5 elements */</pre>
          <p><strong>3. Character Arrays vs. String Literals (The Null Terminator <code>'\0'</code> Trap!):</strong></p>
          <pre class="code-snippet">char codes1[] = { 's', 'a', 'm', 'p', 'l', 'e' };  /* 6 elements (NO '\0' appended) */
char codes2[] = "sample";                          /* 7 elements! 's','a','m','p','l','e','\0' */
char name[]   = "Alice";                           /* 6 elements! sizeof(name) == 6 */</pre>
          <p>When there is room for it in the destination array, the C compiler automatically appends the terminating null character <code>'\0'</code> (ASCII <code>0</code>) at the end to mark the end of the string! In C, <code>char s[3]="abc";</code> is permitted but has no terminator and is not a C string.</p>`,
          contentZh: String.raw`<p><strong>1. 部分初始化自动补零规则（一键清零神技）：</strong></p>
          <p>当花括号内的初值个数<strong>少于</strong>数组声明的长度时，前面的元素按顺序赋初值，<strong>后面所有未列出的元素都会被编译器自动初始化为 <code>0</code></strong>！因此想要把一个局部数组全部清零，只需写 <code>int arr[100] = { 0 };</code> 即可：</p>
          <pre class="code-snippet">float length[7] = { 7.8f, 6.4f, 4.9f, 11.2f };  /* length[0..3] 有值，length[4..6] 自动为 0.0 */
int   clean[100] = { 0 };                       /* 第 0 个为 0，其余 99 个自动补 0！ */</pre>
          <p><strong>2. 省略数组长度与 <code>sizeof</code> 编译期求数组长度公式：</strong></p>
          <p>当声明同时给出了初值列表时，方括号内的长度可以省略，由编译器自动清点个数（但在函数块中定义自动数组时，若不给初值直接写 <code>int x[];</code> 则编译报错，因为编译器不知道该分配多少内存）：</p>
          <pre class="code-snippet">int nums[] = { 1, 2, 3, 4, 5 };                 /* 编译器自动数出 5 个元素 */
size_t len = sizeof(nums) / sizeof(nums[0]);    /* 数组总字节数 / 单个元素字节数 = 5 */</pre>
          <p><strong>3. 字符数组初始化的两种写法对比（⚠️ 必考空字符 <code>'\0'</code> 陷阱！）：</strong></p>
          <pre class="code-snippet">char codes1[] = { 's', 'a', 'm', 'p', 'l', 'e' };  /* 仅含 6 个字符，末尾没有 '\0'，sizeof 为 6 */
char codes2[] = "sample";                          /* 含 7 个元素！编译器自动追加末尾 '\0'，sizeof 为 7 */
char name[]   = "Alice";                           /* 5 个可见字母 + 1 个 '\0' = 6 字节（sizeof(name) == 6） */</pre>
          <p><strong>思考题精析（网站 8.4 节）：</strong>为什么 <code>char name[] = "Alice";</code> 的 <code>sizeof(name)</code> 是 <code>6</code> 而不是 <code>5</code>？因为用双引号字符串字面量初始化时，C 编译器会自动在末尾追加一个转义字符 <strong><code>'\0'</code>（空字符 Null Character）</strong>作为字符串结束标志！如果强行写成 <code>char name[5] = "Alice";</code>，数组放不下末尾的 <code>'\0'</code>，再用 <code>printf("%s", name)</code> 打印时就会因找不到结束符而乱码越界！</p>`
        }
      ]
    },
    {
      id: "8.5",
      titleEn: "8.5 Passing Arrays to Functions & Statistical Case Study",
      titleZh: "8.5 数组作为函数参数（传地址机制）与均值/标准差案例研究",
      intuition: {
        en: String.raw`<p>Why doesn't C copy an entire array when you pass it to a function? Imagine an array of 1,000,000 doubles: copying 8 megabytes of memory on every function call would cripple performance! Instead, when you pass an array name like <code>findMax(nums, 5)</code>, C passes only the <strong>starting memory address of the array</strong> (a pointer to <code>nums[0]</code>).</p>
        <p><strong>Two Immediate Consequences:</strong></p>
        <ol>
          <li>Because the called function accesses the <strong>original array in memory</strong>, any change it makes to <code>vals[i]</code> permanently modifies the caller's array!</li>
          <li>Because the function only receives the starting address, it has no idea how long the array is—you <strong>must</strong> pass the element count <code>n</code> as a separate integer argument!</li>
        </ol>`,
        zh: String.raw`<p><strong>为什么把数组传给函数时，被调函数能够直接修改主调函数的原数组？（网站 8.5 思考题 &amp; PPT 重点）：</strong></p>
        <ul>
          <li>传递<strong>单个数组元素</strong>（如 <code>findMin(grades[2], grades[6])</code>）时，属于普通的<strong>按值传递</strong>，传的是数值副本。</li>
          <li>传递<strong>整个数组</strong>（写数组名，如 <code>findMax(nums, 5)</code>）时，为了避免拷贝成千上万个元素浪费内存和时间，C 语言<strong>只把数组的起始内存地址（即 <code>&amp;nums[0]</code>）传给函数</strong>！因此，函数内部的形参 <code>vals</code> 指向的就是主调函数里的同一个原数组，在函数内修改 <code>vals[i]</code> 会直接改写主调函数的原数组！</li>
          <li>正因为函数只收到了一个起始地址，在函数内部无法用 <code>sizeof(vals)</code> 算出数组长度，所以<strong>必须把数组元素个数 <code>n</code> 作为另一个独立参数一起传进去</strong>！</li>
        </ul>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Program 8.5 (findMax) & Case Study: Average and Standard Deviation",
          labelZh: "教材 Program 8.5（求数组最大值）与案例研究：求均值与标准差函数",
          contentEn: String.raw`<pre class="code-snippet">/* Program 8.5 + Case Study: Array Max, Average, and Standard Deviation */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int    findMax(int vals[], int numEls);         /* Size inside [] can be omitted! */
double findAvg(int vals[], int numEls);
double stdDev(int vals[], int numEls, double avg);

int main(void)
{
    int nums[5] = { 2, 18, 1, 27, 16 };
    double avg = findAvg(nums, 5);              /* Pass array name (no brackets!) and size */

    printf("Maximum  = %d\n",   findMax(nums, 5));
    printf("Average  = %.2f\n", avg);
    printf("Std Dev  = %.2f\n", stdDev(nums, 5, avg));
    return 0;
}

int findMax(int vals[], int numEls)
{
    int max = vals[0];
    for (int i = 1; i &lt; numEls; ++i)
        if (vals[i] &gt; max)
            max = vals[i];
    return max;
}

double findAvg(int vals[], int numEls)
{
    double sum = 0.0;
    for (int i = 0; i &lt; numEls; ++i)
        sum += vals[i];
    return sum / numEls;
}

double stdDev(int vals[], int numEls, double avg)
{
    double sumSq = 0.0;
    for (int i = 0; i &lt; numEls; ++i)
        sumSq += pow(vals[i] - avg, 2.0);
    return sqrt(sumSq / numEls);
}</pre>`,
          contentZh: String.raw`<pre class="code-snippet">/* 教材 Program 8.5 与 8.4 节案例研究：数组最大值、平均值与标准差 */
#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int    findMax(int vals[], int numEls);         /* 一维数组形参 [] 内的长度可省略 */
double findAvg(int vals[], int numEls);
double stdDev(int vals[], int numEls, double avg);

int main(void)
{
    int nums[5] = { 2, 18, 1, 27, 16 };
    double avg = findAvg(nums, 5);              /* 调用时只写数组名 nums（绝不带 []！）和长度 5 */

    printf("Maximum  = %d\n",   findMax(nums, 5));
    printf("Average  = %.2f\n", avg);
    printf("Std Dev  = %.2f\n", stdDev(nums, 5, avg));
    return 0;
}

int findMax(int vals[], int numEls)
{
    int max = vals[0];                          /* 先假设第 0 个元素最大 */
    for (int i = 1; i &lt; numEls; ++i)            /* 从下标 1 遍历到 numEls - 1 */
        if (vals[i] &gt; max)
            max = vals[i];
    return max;
}

double findAvg(int vals[], int numEls)
{
    double sum = 0.0;
    for (int i = 0; i &lt; numEls; ++i)
        sum += vals[i];
    return sum / numEls;
}

double stdDev(int vals[], int numEls, double avg)
{
    double sumSq = 0.0;
    for (int i = 0; i &lt; numEls; ++i)
        sumSq += pow(vals[i] - avg, 2.0);
    return sqrt(sumSq / numEls);
}</pre>`
        }
      ]
    },
    {
      id: "8.6",
      titleEn: "8.6 Two-Dimensional Arrays & Common Programming Errors",
      titleZh: "8.6 二维数组（Two-Dimensional Arrays）、传参列宽规则与常见错误",
      intuition: {
        en: String.raw`<p>A <strong>two-dimensional array</strong> (a table or matrix) is an "array of 1D row arrays," declared as <code>type name[ROWS][COLS];</code>. In memory, C stores a 2D array sequentially in <strong>row-major order</strong>: all elements of Row 0 first, followed immediately by all elements of Row 1, and so on.</p>
        <p><strong>Why MUST the column size be specified when passing a 2D array to a function (<code>void display(int nums[][4])</code>)?</strong> Because memory is flat! To locate <code>nums[i][j]</code>, the compiler calculates the offset <code>i * COLS + j</code>. It doesn't need to know the total number of rows, but it <strong>must</strong> know <code>COLS</code> (how many elements are in each row) to jump from row <code>0</code> to row <code>i</code>!</p>`,
        zh: String.raw`<p><strong>二维数组（Two-Dimensional Array）</strong>可以看作一张由行（Row）和列（Column）组成的二维表格，声明格式为 <code>类型 数组名[行数][列数];</code>（第一个方括号永远是<strong>行下标</strong>，第二个方括号永远是<strong>列下标</strong>）。在物理内存中，C 语言按<strong>行主序（Row-Major Order）</strong>连续存放二维数组：先排完第 0 行的所有列，紧接着排第 1 行的所有列……</p>
        <p><strong>⚠️ 必考核心原理：为什么把二维数组传给函数时，形参的第一维（行数）可以省略，但第二维（列数）绝对不能省略（如 <code>void display(int nums[][4])</code>）？</strong>因为内存是一维线性的！编译器要定位元素 <code>nums[i][j]</code>，必须使用<strong>内部元素寻址公式：<code>起始地址 + (i * 列数 + j) * sizeof(元素)</code></strong>。如果不知道每行有几列（列数），编译器根本算不出跳过 <code>i</code> 行需要跨越多少个元素！</p>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Programs 8.7–8.9 — 2D Array Initialization, Nested Loop Traversal & Function Passing",
          labelZh: "教材例题 8.7–8.9：二维数组初始化、嵌套循环遍历与作为函数参数",
          contentEn: String.raw`<pre class="code-snippet">/* Program 8.7, 8.8 &amp; 8.9: 2D Array Initialization, Scaling, and Function Display */
#include &lt;stdio.h&gt;

/* Row size (3) may be omitted, but Column size (4) MUST be specified! */
void display(int nums[][4], int rows);

int main(void)
{
    int val[3][4] = {
        {  8, 16,  9, 52 },   /* Row 0: val[0][0] .. val[0][3] */
        {  3, 15, 27,  6 },   /* Row 1: val[1][0] .. val[1][3] */
        { 14, 25,  2, 10 }    /* Row 2: val[2][0] .. val[2][3] */
    };

    printf("Original 3x4 array (val[2][1] = %d):\n", val[2][1]); /* 25 */
    display(val, 3);
    return 0;
}

void display(int nums[][4], int rows)
{
    for (int i = 0; i &lt; rows; ++i) {      /* Outer loop: row i */
        for (int j = 0; j &lt; 4; ++j)       /* Inner loop: col j */
            printf("%4d", nums[i][j]);
        printf("\n");                     /* Newline at end of each row */
    }
}</pre>
          <p><strong>Higher-Dimensional Arrays (Textbook Section 8.5):</strong> C also supports 3D and higher arrays, such as <code>int response[4][10][6];</code> (viewed as a book of 4 pages/ranks, each containing a $10 \times 6$ table). When passed to a function, all dimensions <em>except the first</em> must be specified: <code>void f(int r[][10][6])</code>.</p>`,
          contentZh: String.raw`<pre class="code-snippet">/* 教材 Program 8.7, 8.8 &amp; 8.9：二维数组的初始化、访问与传参显示 */
#include &lt;stdio.h&gt;

/* 二维数组形参：行数可省略，但列数 4 必须写出！ */
void display(int nums[][4], int rows);

int main(void)
{
    int val[3][4] = {
        {  8, 16,  9, 52 },   /* 第 0 行：val[0][0] .. val[0][3] */
        {  3, 15, 27,  6 },   /* 第 1 行：val[1][0] .. val[1][3] */
        { 14, 25,  2, 10 }    /* 第 2 行：val[2][0] .. val[2][3] */
    };

    /* 注意：val[2][1] 指的是第 2 行、第 1 列（即 25）！ */
    printf("Original 3x4 array (val[2][1] = %d):\n", val[2][1]);
    display(val, 3);
    return 0;
}

void display(int nums[][4], int rows)
{
    for (int i = 0; i &lt; rows; ++i) {      /* 外层循环控制行号 i */
        for (int j = 0; j &lt; 4; ++j)       /* 内层循环控制列号 j */
            printf("%4d", nums[i][j]);
        printf("\n");                     /* 每打印完一行后换行 */
    }
}</pre>
          <p><strong>更高维数组（教材 8.5 节）：</strong>三维数组如 <code>int response[4][10][6];</code> 可视为一本有 4 页（Rank）、每页是 $10 \times 6$ 表格的数据册。多维数组作为函数形参时，<strong>只有第一维可以省略，其余所有维度的长度都必须明确写出</strong>（如 <code>int r[][10][6]</code>）。</p>`
        },
        {
          type: "warning",
          labelEn: "Common Programming Errors in Chapter 8",
          labelZh: "第八章五大常见编程与编译错误汇总",
          contentEn: String.raw`<ol>
            <li><strong>Forgetting to Declare the Array:</strong> Using <code>grades[i]</code> without declaring <code>int grades[N];</code> first.</li>
            <li><strong>Out-of-Bounds Subscript:</strong> Referencing <code>grades[5]</code> in an array declared as <code>int grades[5];</code> (valid subscripts are only <code>0..4</code>!).</li>
            <li><strong>Incorrect Loop Condition Bound:</strong> Using <code>i &lt;= 5</code> instead of <code>i &lt; 5</code> (or <code>i &lt;= 4</code>), causing the loop to step past the end of the array.</li>
            <li><strong>Forgetting to Initialize an <code>auto</code> Local Array:</strong> Reading or accumulating elements from an uninitialized local array produces garbage results.</li>
            <li><strong>Omitting the Column Size in a 2D Array Parameter:</strong> Writing <code>void display(int nums[][])</code> causes a compiler error; write <code>void display(int nums[][4])</code>.</li>
          </ol>`,
          contentZh: String.raw`<ol>
            <li><strong>未声明数组即使用下标。</strong></li>
            <li><strong>下标越界（最致命错误）：</strong>对 <code>int grades[5];</code> 访问不存在的 <code>grades[5]</code>（最大合法下标是 <code>4</code>！）。</li>
            <li><strong>循环边界条件写错：</strong>遍历长度为 $N$ 的数组时误写成 <code>for (i = 0; i &lt;= N; i++)</code>，导致最后一轮访问 <code>arr[N]</code> 越界。</li>
            <li><strong>未初始化 <code>auto</code> 局部数组就直接读取。</strong></li>
            <li><strong>二维数组形参漏写第二维列数：</strong>写成 <code>void f(int a[][])</code> 会直接编译报错，必须写明列宽 <code>void f(int a[][4])</code>。</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "c-lang-ch8-lec1",
      sourceEn: "Lab Sheet 08 (Title 8-1 & Title 8-2) — 1D Array Average & 2D Array Input/Output",
      sourceZh: "实验 08 基础题（Title 8-1 & 8-2）：一维数组 num[4] 求均值与二维数组 disp[2][3] 读写",
      questionEn: String.raw`<p>(a) <strong>Title 8-1:</strong> Write a C program that reads 4 integers into a 1D array <code>int num[4]</code> using a <code>for</code> loop and computes and prints their floating-point average.</p>
      <p>(b) <strong>Title 8-2:</strong> Write a C program that prompts the user to enter elements for a $2 \times 3$ 2D integer array <code>int disp[2][3]</code> using nested <code>for</code> loops, and then displays the 2D array in a 2-row by 3-column matrix format.</p>`,
      questionZh: String.raw`<p>(a) <strong>实验 08 Title 8-1：</strong>编写 C 程序，用 <code>for</code> 循环将用户输入的 4 个整数读入一维数组 <code>int num[4]</code> 中，计算并打印它们的浮点平均值。</p>
      <p>(b) <strong>实验 08 Title 8-2：</strong>编写 C 程序，用嵌套 <code>for</code> 循环读入一个 $2 \times 3$ 二维整型数组 <code>int disp[2][3]</code> 的全部元素，随后按 2 行 3 列的矩阵格式打印出来。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* (a) Lab 08 Title 8-1: Average of num[4] */
#include &lt;stdio.h&gt;

int main(void)
{
    int num[4], sum = 0;
    for (int i = 0; i &lt; 4; i++) {
        printf("Enter integer %d: ", i + 1);
        scanf("%d", &amp;num[i]);
        sum += num[i];
    }
    printf("Average = %.2f\n\n", sum / 4.0f);

    /* (b) Lab 08 Title 8-2: Reading &amp; displaying disp[2][3] */
    int disp[2][3];
    for (int i = 0; i &lt; 2; i++) {
        for (int j = 0; j &lt; 3; j++) {
            printf("Enter value for disp[%d][%d]: ", i, j);
            scanf("%d", &amp;disp[i][j]);
        }
    }

    printf("Two-dimensional array elements:\n");
    for (int i = 0; i &lt; 2; i++) {
        for (int j = 0; j &lt; 3; j++)
            printf("%4d", disp[i][j]);
        printf("\n");
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* (a) 实验 08 Title 8-1：求一维数组 num[4] 的平均值 */
#include &lt;stdio.h&gt;

int main(void)
{
    int num[4], sum = 0;
    for (int i = 0; i &lt; 4; i++) {
        printf("Enter integer %d: ", i + 1);
        scanf("%d", &amp;num[i]);
        sum += num[i];
    }
    printf("Average = %.2f\n\n", sum / 4.0f);

    /* (b) 实验 08 Title 8-2：读写 2x3 二维数组 disp[2][3] */
    int disp[2][3];
    for (int i = 0; i &lt; 2; i++) {
        for (int j = 0; j &lt; 3; j++) {
            printf("Enter value for disp[%d][%d]: ", i, j);
            scanf("%d", &amp;disp[i][j]);
        }
    }

    printf("Two-dimensional array elements:\n");
    for (int i = 0; i &lt; 2; i++) {
        for (int j = 0; j &lt; 3; j++)
            printf("%4d", disp[i][j]);
        printf("\n");
    }
    return 0;
}</pre>`,
      keyPointEn: String.raw`In <code>scanf("%d", &amp;disp[i][j])</code>, don't forget the address operator <code>&amp;</code>! And divide by <code>4.0f</code> (not integer <code>4</code>) to preserve decimals in the average.`,
      keyPointZh: String.raw`注意 <code>scanf("%d", &amp;disp[i][j])</code> 前面必须加 <code>&amp;</code>，且求平均值时除以 <code>4.0f</code> 以避免整数除法截断。`
    },
    {
      id: "c-lang-ch8-lec2",
      sourceEn: "Lab Sheet 08 (More Practice 1) — Constructing 2D Array B[10][2] from Forward & Reverse 1D Array A[10]",
      sourceZh: "实验 08 拓展练习 1：由一维数组 A[10] 正序与逆序构造二维数组 B[10][2]",
      questionEn: String.raw`<p>Write a C program that reads 10 integers from the user into a 1D array <code>int A[10]</code>, and then constructs a $10 \times 2$ 2D array <code>int B[10][2]</code> such that:</p>
      <ul>
        <li>Column 0 of <code>B</code> stores the elements of <code>A</code> in original order: <code>B[i][0] = A[i]</code>;</li>
        <li>Column 1 of <code>B</code> stores the elements of <code>A</code> in reverse order: <code>B[i][1] = A[9 - i]</code>.</li>
      </ul>
      <p>Finally, display the $10 \times 2$ array <code>B</code>.</p>`,
      questionZh: String.raw`<p>按照实验 08（More Practice 1）要求，编写 C 程序读入 10 个整数存入一维数组 <code>int A[10]</code>，随后构造一个 $10 \times 2$ 的二维数组 <code>int B[10][2]</code>：</p>
      <ul>
        <li><code>B</code> 的第 0 列按正序存放 <code>A</code> 的元素：<code>B[i][0] = A[i]</code>；</li>
        <li><code>B</code> 的第 1 列按逆序存放 <code>A</code> 的元素：<code>B[i][1] = A[9 - i]</code>。</li>
      </ul>
      <p>最后按 10 行 2 列的表格形式打印二维数组 <code>B</code>。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int A[10], B[10][2];

    printf("Enter 10 integers for array A:\n");
    for (int i = 0; i &lt; 10; i++)
        scanf("%d", &amp;A[i]);

    /* Construct B[10][2]: Col 0 = forward A[i], Col 1 = reverse A[9 - i] */
    for (int i = 0; i &lt; 10; i++) {
        B[i][0] = A[i];
        B[i][1] = A[9 - i];
    }

    printf("\nRow | B[i][0] (Forward) | B[i][1] (Reverse)\n");
    printf("----+-------------------+------------------\n");
    for (int i = 0; i &lt; 10; i++)
        printf("%3d | %17d | %17d\n", i, B[i][0], B[i][1]);

    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int A[10], B[10][2];

    printf("Enter 10 integers for array A:\n");
    for (int i = 0; i &lt; 10; i++)
        scanf("%d", &amp;A[i]);

    /* 构造 B[10][2]：第 0 列正序 A[i]，第 1 列逆序 A[9 - i] */
    for (int i = 0; i &lt; 10; i++) {
        B[i][0] = A[i];
        B[i][1] = A[9 - i];
    }

    printf("\nRow | B[i][0] (Forward) | B[i][1] (Reverse)\n");
    printf("----+-------------------+------------------\n");
    for (int i = 0; i &lt; 10; i++)
        printf("%3d | %17d | %17d\n", i, B[i][0], B[i][1]);

    return 0;
}</pre>`,
      keyPointEn: String.raw`For a 0-based array of length $N$, the mirror/reverse index corresponding to index $i$ is always $(N - 1) - i$ (for $N = 10$, it is $9 - i$, NOT $10 - i$!).`,
      keyPointZh: String.raw`牢记长度为 $N$ 的零基数组的<strong>对称/逆序下标公式</strong>：下标 $i$ 对应的倒数第 $i$ 个元素下标永远是 <strong>$(N - 1) - i$</strong>（当 $N = 10$ 时是 <code>9 - i</code>，千万别写成越界的 <code>10 - i</code>！）。`
    },
    {
      id: "c-lang-ch8-lec3",
      sourceEn: "Mini Project 3.1 — Array Statistics (Count, Sum, Mean, Min, Max, and Median via Sort)",
      sourceZh: "课程微型项目 3.1：一维数组全套统计量计算（总和、均值、最值、排序求中位数 Median）",
      questionEn: String.raw`<p>Write a C program (Mini Project 3.1) that reads $n$ ($1 \le n \le 100$) integers into an array <code>int a[100]</code>, and computes:</p>
      <ol>
        <li><strong>Sum</strong> and <strong>Mean</strong> (average),</li>
        <li><strong>Minimum</strong> and <strong>Maximum</strong> (in a single pass), and</li>
        <li><strong>Median</strong> (by sorting a copy <code>sorted[]</code> in ascending order: if $n$ is odd, the middle element <code>sorted[n / 2]</code>; if $n$ is even, the average of the two middle elements <code>(sorted[n / 2 - 1] + sorted[n / 2]) / 2.0</code>).</li>
      </ol>`,
      questionZh: String.raw`<p>编写 C 程序（课程微型项目 3.1），读入 $n$（$1 \le n \le 100$）个整数存入数组 <code>int a[100]</code>，计算并输出：</p>
      <ol>
        <li><strong>总和（Sum）</strong>与<strong>算术平均值（Mean）</strong>；</li>
        <li><strong>最小值（Min）</strong>与<strong>最大值（Max）</strong>（单次遍历完成）；</li>
        <li><strong>中位数（Median）</strong>：将数组拷贝到 <code>sorted[]</code> 并按升序排序；当 $n$ 为奇数时取正中间元素 <code>sorted[n / 2]</code>，当 $n$ 为偶数时取中间两个元素的平均值 <code>(sorted[n / 2 - 1] + sorted[n / 2]) / 2.0</code>。</li>
      </ol>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 3.1: Array Statistics (Sum, Mean, Min, Max, Median) */
#include &lt;stdio.h&gt;

void sort(int a[], int n)
{
    for (int i = 0; i &lt; n - 1; i++)
        for (int j = i + 1; j &lt; n; j++)
            if (a[j] &lt; a[i]) {
                int t = a[i]; a[i] = a[j]; a[j] = t;
            }
}

int main(void)
{
    int n, a[100], sorted[100];
    printf("How many numbers (1-100)? ");
    if (scanf("%d", &amp;n) != 1 || n &lt; 1 || n &gt; 100) return 1;

    printf("Enter %d integers: ", n);
    for (int i = 0; i &lt; n; i++)
        scanf("%d", &amp;a[i]);

    long sum = 0, mn = a[0], mx = a[0];
    for (int i = 0; i &lt; n; i++) {
        sum += a[i];
        if (a[i] &lt; mn) mn = a[i];
        if (a[i] &gt; mx) mx = a[i];
        sorted[i] = a[i];
    }

    sort(sorted, n);   /* Sort sorted[] in-place because arrays pass by address! */
    double median = (n % 2 == 1)
        ? sorted[n / 2]
        : (sorted[n / 2 - 1] + sorted[n / 2]) / 2.0;

    printf("\nCount  : %d\n",   n);
    printf("Sum    : %ld\n",  sum);
    printf("Mean   : %.2f\n", (double)sum / n);
    printf("Min    : %ld\n",  mn);
    printf("Max    : %ld\n",  mx);
    printf("Median : %.2f\n", median);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Mini Project 3.1: 数组统计分析（求和、均值、最值与排序求中位数） */
#include &lt;stdio.h&gt;

void sort(int a[], int n)
{
    for (int i = 0; i &lt; n - 1; i++)
        for (int j = i + 1; j &lt; n; j++)
            if (a[j] &lt; a[i]) {
                int t = a[i]; a[i] = a[j]; a[j] = t;
            }
}

int main(void)
{
    int n, a[100], sorted[100];
    printf("How many numbers (1-100)? ");
    if (scanf("%d", &amp;n) != 1 || n &lt; 1 || n &gt; 100) return 1;

    printf("Enter %d integers: ", n);
    for (int i = 0; i &lt; n; i++)
        scanf("%d", &amp;a[i]);

    /* 关键细节：最小值 mn 与最大值 mx 必须初始化为首个元素 a[0]，不能盲目初始化为 0！ */
    long sum = 0, mn = a[0], mx = a[0];
    for (int i = 0; i &lt; n; i++) {
        sum += a[i];
        if (a[i] &lt; mn) mn = a[i];
        if (a[i] &gt; mx) mx = a[i];
        sorted[i] = a[i];
    }

    sort(sorted, n);   /* 数组传参传递首地址，sort() 直接原地排好 sorted 数组！ */
    double median = (n % 2 == 1)
        ? sorted[n / 2]
        : (sorted[n / 2 - 1] + sorted[n / 2]) / 2.0;

    printf("\nCount  : %d\n",   n);
    printf("Sum    : %ld\n",  sum);
    printf("Mean   : %.2f\n", (double)sum / n);
    printf("Min    : %ld\n",  mn);
    printf("Max    : %ld\n",  mx);
    printf("Median : %.2f\n", median);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Always initialize <code>min</code> and <code>max</code> to <code>a[0]</code> (the first array element), NEVER to <code>0</code>! If all array elements are negative (e.g., <code>{-5, -12, -3}</code>), initializing <code>max = 0</code> would falsely report <code>0</code> as the maximum!`,
      keyPointZh: String.raw`求数组最大值/最小值的黄金铁律：<strong><code>min</code> 和 <code>max</code> 必须初始化为数组的第一个元素 <code>a[0]</code>，绝不能初始化为 <code>0</code>！</strong>（如果数组元素全是负数，初始化 <code>max = 0</code> 会得出错误的最大值 <code>0</code>；如果全是正数，初始化 <code>min = 0</code> 会得出错误的最小值 <code>0</code>！）`
    },
    {
      id: "c-lang-ch8-lec4",
      sourceEn: "Website Section 8.6 Guiding Question — Row Sums and Column Sums of a 2D Array",
      sourceZh: "网站 8.6 节思考题拓展：计算二维数组每一行的和（Row Sums）与每一列的和（Column Sums）",
      questionEn: String.raw`<p>Given the $3 \times 4$ array <code>val[3][4]</code> from Program 8.7, write nested <code>for</code> loops to compute and print:</p>
      <ol>
        <li>The sum of each of the 3 rows, and</li>
        <li>The sum of each of the 4 columns.</li>
      </ol>`,
      questionZh: String.raw`<p>给定教材 Program 8.7 中的 $3 \times 4$ 二维数组 <code>val[3][4]</code>，编写嵌套 <code>for</code> 循环分别计算并输出：</p>
      <ol>
        <li>每一行的元素之和（共 3 个行和 Row Sums）；</li>
        <li>每一列的元素之和（共 4 个列和 Column Sums）。</li>
      </ol>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int val[3][4] = {
        { 8, 16, 24, 32 },
        { 7, 14, 21, 28 },
        { 6, 12, 18, 24 }
    };

    /* 1. Sum of each row: outer loop is row i, inner loop is col j */
    for (int i = 0; i &lt; 3; i++) {
        int rowSum = 0;   /* Reset rowSum for each row i */
        for (int j = 0; j &lt; 4; j++)
            rowSum += val[i][j];
        printf("Row %d sum = %d\n", i, rowSum);
    }

    /* 2. Sum of each column: outer loop is col j, inner loop is row i! */
    for (int j = 0; j &lt; 4; j++) {
        int colSum = 0;   /* Reset colSum for each column j */
        for (int i = 0; i &lt; 3; i++)
            colSum += val[i][j];
        printf("Col %d sum = %d\n", j, colSum);
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int val[3][4] = {
        { 8, 16, 24, 32 },
        { 7, 14, 21, 28 },
        { 6, 12, 18, 24 }
    };

    /* 1. 求每一行的和：外层固定行 i，内层遍历列 j */
    for (int i = 0; i &lt; 3; i++) {
        int rowSum = 0;   /* 每换一行，将 rowSum 清零 */
        for (int j = 0; j &lt; 4; j++)
            rowSum += val[i][j];
        printf("Row %d sum = %d\n", i, rowSum);
    }

    /* 2. 求每一列的和：外层固定列 j，内层遍历行 i！ */
    for (int j = 0; j &lt; 4; j++) {
        int colSum = 0;   /* 每换一列，将 colSum 清零 */
        for (int i = 0; i &lt; 3; i++)
            colSum += val[i][j];
        printf("Col %d sum = %d\n", j, colSum);
    }
    return 0;
}</pre>`,
      keyPointEn: String.raw`To sum by rows, make the row loop outer and column loop inner; to sum by columns, make the column loop outer and row loop inner (always still indexing as <code>val[i][j]</code>)!`,
      keyPointZh: String.raw`按行求和时“外行内列”，按列求和时只需调换内外层循环为“外列内行”（注意访问元素时依然写 <code>val[i][j]</code>，第一维永远是行号 <code>i</code>！）。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Array Size, Partial Initialization & Character Array '\\0' sizeof Trap",
      titleZh: "考法一：部分初始化自动补 0 与字符数组 sizeof（含 '\\0'）辨析",
      freq: "★★★★★",
      descEn: String.raw`Guaranteed MCQ on exams! Compare: (1) <code>int a[5] = {10, 20};</code> $\implies$ <code>a[2], a[3], a[4]</code> are <strong><code>0</code></strong> (not garbage!). (2) <code>char s1[] = {'a', 'b', 'c'};</code> has <code>sizeof(s1) == 3</code>, whereas <code>char s2[] = "abc";</code> has <code>sizeof(s2) == 4</code> because of the hidden <code>'\0'</code>!`,
      descZh: String.raw`选择题必考两大经典对比：① 部分初始化 <code>int a[5] = {10, 20};</code> 中未写出的 <code>a[2]..a[4]</code> <strong>全部自动补 <code>0</code></strong>（绝不是垃圾值！）；② 花括号字符列表 <code>char s1[] = {'a','b','c'};</code> 的 <code>sizeof(s1)</code> 为 <strong>3</strong>，而双引号字符串 <code>char s2[] = "abc";</code> 因为自动追加了 <code>'\0'</code>，其 <code>sizeof(s2)</code> 为 <strong>4</strong>！`
    },
    {
      titleEn: "Pattern 2: Passing Array vs Passing Array Element to a Function",
      titleZh: "考法二：传整个数组名（传址修改原数组）vs 传单个数组元素（传值不修改）",
      freq: "★★★★★",
      descEn: String.raw`Examiners love writing a function <code>void modify(int x, int arr[]) { x = 99; arr[0] = 99; }</code> and calling <code>modify(a[1], a);</code>. Because <code>a[1]</code> is a single scalar element, it is passed <strong>by value</strong> (so <code>a[1]</code> does NOT change!), whereas <code>a</code> is the array name passed <strong>by address</strong> (so <code>a[0]</code> DOES become <code>99</code>!).`,
      descZh: String.raw`极高频读程序写结果陷阱！若函数为 <code>void modify(int x, int arr[]) { x = 99; arr[0] = 99; }</code>，主函数调用 <code>modify(a[1], a);</code>：第一个实参 <code>a[1]</code> 是<strong>单个整型元素</strong>，按值传递，因此主函数中的 <code>a[1]</code> <strong>完全不变</strong>；第二个实参 <code>a</code> 是<strong>数组名（首地址）</strong>，按地址传递，因此主函数中的 <code>a[0]</code> <strong>被改成了 99</strong>！`
    },
    {
      titleEn: "Pattern 3: 2D Array Subscript Lookup & Function Parameter Declarations",
      titleZh: "考法三：二维数组零基行列定位与函数形参“行省列不省”规则",
      freq: "★★★★☆",
      descEn: String.raw`Two things are tested repeatedly: (1) In a 2D array <code>int val[3][4]</code>, <code>val[2][1]</code> is in the <strong>3rd row, 2nd column</strong> (0-based!). (2) Among 2D function parameter declarations, <code>void f(int a[][4])</code> and <code>void f(int a[3][4])</code> are VALID, whereas <code>void f(int a[][])</code> and <code>void f(int a[3][])</code> are INVALID!`,
      descZh: String.raw`两大必考细节：① 在二维数组 <code>val[3][4]</code> 中，<code>val[2][1]</code> 指的是<strong>第 3 行、第 2 列</strong>（因为行列下标都从 0 起算！）；② 二维数组作为函数形参时，<strong>左边的行数可省，右边的列数必写</strong>：<code>int a[][4]</code> 合法，而 <code>int a[][]</code> 和 <code>int a[3][]</code> 均编译报错！`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch8-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Section 8.4 — Character Array Initialization & sizeof",
      sourceTagZh: "8.4 节：字符数组两种初始化与 sizeof 大小对比",
      questionEn: String.raw`<p>Given the following three array declarations in C:</p>
      <pre class="code-snippet">int  a[6]  = { 5, 10 };
char s1[]  = { 'C', 'o', 'd', 'e' };
char s2[]  = "Code";</pre>
      <p>What are the values of <code>a[4]</code>, <code>sizeof(s1)</code>, and <code>sizeof(s2)</code>?</p>
      <ol style="list-style-type: upper-alpha;">
        <li><code>a[4] = 0</code>, <code>sizeof(s1) = 4</code>, <code>sizeof(s2) = 5</code></li>
        <li><code>a[4] = 0</code>, <code>sizeof(s1) = 4</code>, <code>sizeof(s2) = 4</code></li>
        <li><code>a[4] = garbage</code>, <code>sizeof(s1) = 4</code>, <code>sizeof(s2) = 5</code></li>
        <li><code>a[4] = 10</code>, <code>sizeof(s1) = 5</code>, <code>sizeof(s2) = 5</code></li>
      </ol>`,
      questionZh: String.raw`<p>给定以下三个 C 语言数组声明：</p>
      <pre class="code-snippet">int  a[6]  = { 5, 10 };
char s1[]  = { 'C', 'o', 'd', 'e' };
char s2[]  = "Code";</pre>
      <p>请问 <code>a[4]</code> 的值、<code>sizeof(s1)</code> 的值和 <code>sizeof(s2)</code> 的值分别是多少？</p>
      <ol style="list-style-type: upper-alpha;">
        <li><code>a[4] = 0</code>，<code>sizeof(s1) = 4</code>，<code>sizeof(s2) = 5</code></li>
        <li><code>a[4] = 0</code>，<code>sizeof(s1) = 4</code>，<code>sizeof(s2) = 4</code></li>
        <li><code>a[4] = 随机垃圾值</code>，<code>sizeof(s1) = 4</code>，<code>sizeof(s2) = 5</code></li>
        <li><code>a[4] = 10</code>，<code>sizeof(s1) = 5</code>，<code>sizeof(s2) = 5</code></li>
      </ol>`,
      hintEn: String.raw`Partial initialization zeroes remaining elements; string literal <code>"Code"</code> appends a hidden <code>'\0'</code>!`,
      hintZh: String.raw`部分初始化会自动把剩余元素补 0；双引号字符串 <code>"Code"</code> 会自动在末尾追加一个结束符 <code>'\0'</code>！`,
      answerShortEn: "A (a[4] = 0, sizeof(s1) = 4, sizeof(s2) = 5)",
      answerShortZh: "A（a[4] = 0, sizeof(s1) = 4, sizeof(s2) = 5）",
      solutionEn: String.raw`<p><strong>Answer: A.</strong></p>
      <ul>
        <li>In <code>int a[6] = { 5, 10 };</code>, <code>a[0] = 5</code>, <code>a[1] = 10</code>, and the remaining elements <code>a[2]..a[5]</code> are automatically initialized to <code>0</code>.</li>
        <li><code>s1</code> is initialized with a 4-character brace list (no <code>'\0'</code>), so <code>sizeof(s1) == 4</code>.</li>
        <li><code>s2</code> is initialized with the string literal <code>"Code"</code>, which automatically appends <code>'\0'</code>, giving $4 + 1 = 5$ bytes.</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>答案：A。</strong></p>
      <ul>
        <li>在部分初始化 <code>int a[6] = { 5, 10 };</code> 中，未显式列出的 <code>a[2]..a[5]</code> 自动补 <code>0</code>，故 <code>a[4] = 0</code>。</li>
        <li><code>s1</code> 用花括号逐个列出 4 个字符，不含 <code>'\0'</code>，故占 4 字节。</li>
        <li><code>s2</code> 用双引号字符串字面量初始化，编译器自动追加末尾的空字符 <code>'\0'</code>，故共占 $4 + 1 = 5$ 字节。</li>
      </ul>`
    },
    {
      id: "c-lang-ch8-q2",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 8.5 — Passing Array Name vs Passing Single Array Element",
      sourceTagZh: "8.5 节：传递数组名 vs 传递单个数组元素的输出追踪",
      questionEn: String.raw`<p>What is the exact output printed by the following C program?</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

void testPass(int elem, int arr[])
{
    elem   = elem + 100;
    arr[0] = arr[0] + 100;
}

int main(void)
{
    int nums[3] = { 10, 20, 30 };
    testPass(nums[1], nums);
    printf("%d %d %d\n", nums[0], nums[1], nums[2]);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>下列 C 程序的精确输出结果是什么？</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

void testPass(int elem, int arr[])
{
    elem   = elem + 100;
    arr[0] = arr[0] + 100;
}

int main(void)
{
    int nums[3] = { 10, 20, 30 };
    testPass(nums[1], nums);
    printf("%d %d %d\n", nums[0], nums[1], nums[2]);
    return 0;
}</pre>`,
      hintEn: String.raw`<code>nums[1]</code> is a single <code>int</code> passed by value; <code>nums</code> is the array's starting address!`,
      hintZh: String.raw`第一个实参 <code>nums[1]</code> 是单个整型元素（按值传递副本）；第二个实参 <code>nums</code> 是整个数组名（传递起始内存地址）！`,
      answerShortEn: "110 20 30",
      answerShortZh: "110 20 30",
      solutionEn: String.raw`<p><strong>Output: <code>110 20 30</code>.</strong></p>
      <ul>
        <li><code>nums[1]</code> (value <code>20</code>) is a single scalar element passed <strong>by value</strong> into <code>elem</code>. Adding 100 to <code>elem</code> does not affect <code>nums[1]</code> in <code>main()</code>, so <code>nums[1]</code> remains <code>20</code>.</li>
        <li><code>nums</code> is the array name, which passes the <strong>starting address</strong> of the array into <code>arr</code>. Thus <code>arr[0] = arr[0] + 100</code> directly modifies <code>nums[0]</code> from <code>10</code> to <code>110</code>!</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>精确输出：<code>110 20 30</code>。</strong></p>
      <ul>
        <li>第一个参数 <code>nums[1]</code> 是单个整型元素（值为 <code>20</code>），属于<strong>按值传递</strong>，修改形参 <code>elem</code> 不会改变 <code>main()</code> 中的 <code>nums[1]</code>（仍为 <code>20</code>）。</li>
        <li>第二个参数 <code>nums</code> 是数组名，传递的是数组的<strong>起始地址</strong>，因此 <code>arr[0] = arr[0] + 100</code> 直接把 <code>main()</code> 中的 <code>nums[0]</code> 从 <code>10</code> 改成了 <code>110</code>！</li>
      </ul>`
    },
    {
      id: "c-lang-ch8-q3",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Section 8.6 — 2D Array Parameter Declaration & Subscript Lookup",
      sourceTagZh: "8.6 节：二维数组函数原型声明与行列下标定位",
      questionEn: String.raw`<p>Suppose <code>int mat[3][4] = { {1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12} };</code> is declared in <code>main()</code>. Which of the following correctly states the value of <code>mat[1][2]</code> AND gives a valid function prototype for passing <code>mat</code>?</p>
      <ol style="list-style-type: upper-alpha;">
        <li><code>mat[1][2] == 2</code> &nbsp;|&nbsp; Prototype: <code>void process(int a[][]);</code></li>
        <li><code>mat[1][2] == 7</code> &nbsp;|&nbsp; Prototype: <code>void process(int a[][4]);</code></li>
        <li><code>mat[1][2] == 7</code> &nbsp;|&nbsp; Prototype: <code>void process(int a[3][]);</code></li>
        <li><code>mat[1][2] == 6</code> &nbsp;|&nbsp; Prototype: <code>void process(int a[][4]);</code></li>
      </ol>`,
      questionZh: String.raw`<p>设在 <code>main()</code> 中声明了二维数组 <code>int mat[3][4] = { {1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12} };</code>。下列哪一项同时给出了 <code>mat[1][2]</code> 的正确值以及接收 <code>mat</code> 的合法函数原型声明？</p>
      <ol style="list-style-type: upper-alpha;">
        <li><code>mat[1][2] == 2</code> &nbsp;|&nbsp; 原型：<code>void process(int a[][]);</code></li>
        <li><code>mat[1][2] == 7</code> &nbsp;|&nbsp; 原型：<code>void process(int a[][4]);</code></li>
        <li><code>mat[1][2] == 7</code> &nbsp;|&nbsp; 原型：<code>void process(int a[3][]);</code></li>
        <li><code>mat[1][2] == 6</code> &nbsp;|&nbsp; 原型：<code>void process(int a[][4]);</code></li>
      </ol>`,
      hintEn: String.raw`Row <code>1</code> is the second row <code>{5, 6, 7, 8}</code>; column <code>2</code> is the third element in that row! And which dimension of a 2D array parameter is mandatory?`,
      hintZh: String.raw`行下标 <code>1</code> 是第二行 <code>{5, 6, 7, 8}</code>，列下标 <code>2</code> 是该行的第 3 个元素！二维数组形参哪个维度不能省略？`,
      answerShortEn: "B (mat[1][2] == 7, void process(int a[][4]);)",
      answerShortZh: "B（mat[1][2] == 7，void process(int a[][4]);）",
      solutionEn: String.raw`<p><strong>Answer: B.</strong></p>
      <ul>
        <li>Row index <code>1</code> selects the second row <code>{5, 6, 7, 8}</code>. Column index <code>2</code> selects the third element of that row: <code>mat[1][0]=5, mat[1][1]=6, mat[1][2]=7</code>.</li>
        <li>When declaring a 2D array parameter, the row size may be omitted, but the column size (<code>4</code>) MUST be specified: <code>void process(int a[][4]);</code>.</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>答案：B。</strong></p>
      <ul>
        <li>行下标 <code>1</code> 对应第 2 行 <code>{5, 6, 7, 8}</code>；列下标 <code>2</code> 对应第 3 列，故 <code>mat[1][2] == 7</code>。</li>
        <li>二维数组作为函数参数时，第一维（行数）可省略，但第二维（列数 <code>4</code>）必须明确写出，故 <code>void process(int a[][4]);</code> 正确。</li>
      </ul>`
    },
    {
      id: "c-lang-ch8-q4",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Chapter 8 Core Concepts True/False",
      sourceTagZh: "第八章核心概念辨析判断题",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>In C, declaring <code>int grades[10];</code> creates 10 integer elements with valid subscripts running from <code>grades[1]</code> through <code>grades[10]</code>.</li>
        <li>If an array has 10 elements and your program accesses <code>grades[12]</code>, the C compiler will automatically report a compile-time bounds error and refuse to compile.</li>
        <li>All elements of a global array or a <code>static</code> local array are automatically initialized to zero if no explicit initializer list is provided.</li>
        <li>The declaration <code>int nums[];</code> (as an automatic block-scope definition without an initializer list) is a compile-time error because the compiler cannot determine how much memory to reserve.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列四个关于数组的命题的<strong>真假（True / False）</strong>：</p>
      <ol>
        <li>在 C 语言中，声明 <code>int grades[10];</code> 会创建 10 个整型元素，其合法下标范围是 <code>grades[1]</code> 到 <code>grades[10]</code>。</li>
        <li>如果一个数组声明为 10 个元素，而程序中使用了下标 <code>grades[12]</code>，C 编译器会在编译阶段自动报错并拒绝编译。</li>
        <li>全局数组与 <code>static</code> 静态局部数组如果没有显式提供初值列表，其所有数值元素都会被自动初始化为 <code>0</code>。</li>
        <li>在函数块中定义自动数组时，不给初值直接写 <code>int nums[];</code> 会导致编译错误，因为编译器无法确定需要预留多少内存空间。</li>
      </ol>`,
      hintEn: String.raw`Check: (1) 0-based indexing <code>0..9</code>; (2) Textbook Section 8.1 explicitly states C does NOT check index bounds at compile time!`,
      hintZh: String.raw`核对：① 零基下标范围是 <code>0..9</code>；② 教材 8.1 节明确指出 C 语言不检查数组下标越界！`,
      answerShortEn: "1: False, 2: False, 3: True, 4: True",
      answerShortZh: "1：假（False），2：假（False），3：真（True），4：真（True）",
      solutionEn: String.raw`<ol>
        <li><strong>False:</strong> Valid subscripts for <code>int grades[10];</code> run from <code>grades[0]</code> through <code>grades[9]</code>.</li>
        <li><strong>False:</strong> C does <strong>not</strong> check array bounds at compile time or runtime (Textbook Section 8.1).</li>
        <li><strong>True:</strong> Global and <code>static</code> arrays are created once at compilation time and default-initialized to <code>0</code>.</li>
        <li><strong>True:</strong> For an automatic block-scope array definition, omit the size inside <code>[]</code> only when an initializer list is provided (e.g., <code>int nums[] = {1, 2, 3};</code>) ; function parameters and <code>extern int a[];</code> follow different rules, and a file-scope tentative definition <code>int a[];</code> can default to one element.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假）：</strong><code>int grades[10];</code> 的合法下标范围是 <code>grades[0]</code> 到 <code>grades[9]</code>，不存在 <code>grades[10]</code>！</li>
        <li><strong>False（假）：</strong>教材 8.1 节特别强调：C 语言<strong>不会</strong>检查所使用的数组下标是否越界，编译时不会报错，但运行时会破坏非法内存。</li>
        <li><strong>True（真）：</strong>全局数组和 <code>static</code> 局部数组默认全部初始化为 <code>0</code>。</li>
        <li><strong>True（真）：</strong>定义普通数组时若不提供初值列表，绝不能省略方括号内的大小。</li>
      </ol><p>以上第四项限定为块作用域的自动对象定义；<code>extern int a[];</code> 可以声明不完整数组，文件作用域的 <code>int a[];</code> 暂定定义也有不同规则。</p>`
    },
    {
      id: "c-lang-ch8-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 8.1 — Subscript Expressions & In-Place Array Reversal Trace",
      sourceTagZh: "8.1 节：数组下标表达式与原地逆置算法追踪",
      questionEn: String.raw`<p>Determine the exact output printed by the following C program:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int a[6] = { 10, 20, 30, 40, 50, 60 };
    for (int i = 0; i &lt; 3; i++) {
        int temp   = a[i];
        a[i]       = a[5 - i] + i;
        a[5 - i]   = temp;
    }
    for (int i = 0; i &lt; 6; i++)
        printf("%d ", a[i]);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>追踪下列 C 程序的执行过程，写出其精确输出结果：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int a[6] = { 10, 20, 30, 40, 50, 60 };
    for (int i = 0; i &lt; 3; i++) {
        int temp   = a[i];
        a[i]       = a[5 - i] + i;
        a[5 - i]   = temp;
    }
    for (int i = 0; i &lt; 6; i++)
        printf("%d ", a[i]);
    return 0;
}</pre>`,
      hintEn: String.raw`Trace for <code>i = 0</code> (swaps <code>a[0]</code> and <code>a[5]</code>, adding <code>0</code> to <code>a[0]</code>), <code>i = 1</code> (swaps <code>a[1]</code> and <code>a[4]</code>, adding <code>1</code> to <code>a[1]</code>), and <code>i = 2</code> (swaps <code>a[2]</code> and <code>a[3]</code>, adding <code>2</code> to <code>a[2]</code>).`,
      hintZh: String.raw`逐轮追踪 <code>i = 0, 1, 2</code> 时对称位置 <code>a[i]</code> 与 <code>a[5 - i]</code> 的交换过程（注意 <code>a[i]</code> 多加了一个 <code>i</code>）。`,
      answerShortEn: "60 51 42 30 20 10",
      answerShortZh: "60 51 42 30 20 10",
      solutionEn: String.raw`<p><strong>Output: <code>60 51 42 30 20 10 </code>.</strong></p>
      <ul>
        <li><code>i = 0</code>: <code>temp = a[0] = 10</code>; <code>a[0] = a[5] + 0 = 60</code>; <code>a[5] = 10</code>.</li>
        <li><code>i = 1</code>: <code>temp = a[1] = 20</code>; <code>a[1] = a[4] + 1 = 51</code>; <code>a[4] = 20</code>.</li>
        <li><code>i = 2</code>: <code>temp = a[2] = 30</code>; <code>a[2] = a[3] + 2 = 42</code>; <code>a[3] = 30</code>.</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>精确输出：<code>60 51 42 30 20 10 </code>。</strong></p>
      <ul>
        <li><code>i = 0</code>：<code>temp = a[0] = 10</code>；<code>a[0] = a[5] + 0 = 60</code>；<code>a[5] = 10</code>。</li>
        <li><code>i = 1</code>：<code>temp = a[1] = 20</code>；<code>a[1] = a[4] + 1 = 51</code>；<code>a[4] = 20</code>。</li>
        <li><code>i = 2</code>：<code>temp = a[2] = 30</code>；<code>a[2] = a[3] + 2 = 42</code>；<code>a[3] = 30</code>。</li>
      </ul>
      <p>注意：如果去掉 <code>+ i</code>，循环 <code>for (int i = 0; i &lt; n / 2; i++)</code> 就是最经典的<strong>一维数组原地逆置（In-place Reversal）</strong>标准算法！（千万注意上界是 <code>n / 2</code> 而不是 <code>n</code>，否则交换两次又换回原样了！）</p>`
    },
    {
      id: "c-lang-ch8-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Section 8.5 — Reversing an Array In-Place Inside a Function",
      sourceTagZh: "8.5 节综合编程：编写函数 reverseArray(int arr[], int n) 原地逆置一维数组",
      questionEn: String.raw`<p>Write a C function <code>void reverseArray(int arr[], int n)</code> that reverses an integer array of length <code>n</code> in-place (without creating a second array). Explain why the loop condition must be <code>i &lt; n / 2</code> rather than <code>i &lt; n</code>, and test your function in <code>main()</code>.</p>`,
      questionZh: String.raw`<p>编写 C 函数 <code>void reverseArray(int arr[], int n)</code>，将长度为 <code>n</code> 的一维整型数组<strong>原地逆置（In-Place Reversal，不借助第二个数组）</strong>。说明为什么循环条件必须写 <code>i &lt; n / 2</code> 而不能写 <code>i &lt; n</code>，并在 <code>main()</code> 中测试。</p>`,
      hintEn: String.raw`Swap <code>arr[i]</code> with <code>arr[n - 1 - i]</code> for <code>i = 0</code> up to <code>n / 2 - 1</code>. What happens if <code>i</code> continues from <code>n / 2</code> to <code>n - 1</code>?`,
      hintZh: String.raw`将 <code>arr[i]</code> 与对称位置 <code>arr[n - 1 - i]</code> 交换，<code>i</code> 从 <code>0</code> 遍历到 <code>n / 2 - 1</code>。如果写成 <code>i &lt; n</code>，后半程会把刚刚换好的元素又换回原位！`,
      answerShortEn: "Loop i from 0 to n/2 - 1 and swap arr[i] with arr[n - 1 - i]. Running to n swaps every pair twice, restoring the original order!",
      answerShortZh: "i 从 0 循环到 n/2 - 1，交换 arr[i] 与 arr[n - 1 - i]；若循环到 n 会把每对元素交换两次导致还原。",
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void reverseArray(int arr[], int n)
{
    for (int i = 0; i &lt; n / 2; i++) {
        int temp         = arr[i];
        arr[i]           = arr[n - 1 - i];
        arr[n - 1 - i]   = temp;
    }
}

int main(void)
{
    int data[5] = { 10, 20, 30, 40, 50 };
    reverseArray(data, 5);

    for (int i = 0; i &lt; 5; i++)
        printf("%d ", data[i]);   /* Prints: 50 40 30 20 10 */
    printf("\n");
    return 0;
}</pre>
      <p><strong>Why <code>i &lt; n / 2</code>?</strong> Each iteration swaps a symmetric pair <code>(arr[i], arr[n - 1 - i])</code>. If the loop ran all the way to <code>i &lt; n</code>, the second half of the loop would swap every pair a <em>second</em> time, restoring the array to its original un-reversed order!</p>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

void reverseArray(int arr[], int n)
{
    for (int i = 0; i &lt; n / 2; i++) {
        int temp         = arr[i];
        arr[i]           = arr[n - 1 - i];
        arr[n - 1 - i]   = temp;
    }
}

int main(void)
{
    int data[5] = { 10, 20, 30, 40, 50 };
    reverseArray(data, 5);

    for (int i = 0; i &lt; 5; i++)
        printf("%d ", data[i]);   /* 输出：50 40 30 20 10 */
    printf("\n");
    return 0;
}</pre>
      <p><strong>为什么必须写 <code>i &lt; n / 2</code>？</strong>因为每次迭代都会把前半部分的 <code>arr[i]</code> 与后半部分对称的 <code>arr[n - 1 - i]</code> 互换。当 <code>i</code> 走到一半（<code>n / 2</code>）时所有对子已全部互换完毕；若继续跑到 <code>n - 1</code>，后半程就会把每一对元素<strong>再换回来一次</strong>，导致数组恢复原状！</p>`
    },
    {
      id: "c-lang-ch8-q7",
      type: "code",
      difficulty: "hard",
      sourceTagEn: "Section 8.6 — Matrix Transpose & Diagonal Sum of a 2D Array",
      sourceTagZh: "8.6 节二维数组进阶：求 3×3 矩阵的主对角线之和与转置矩阵（Transpose）",
      questionEn: String.raw`<p>Write a C function <code>int traceAndTranspose(int A[3][3], int T[3][3])</code> that takes a $3 \times 3$ matrix <code>A</code>, computes its <strong>transpose</strong> <code>T</code> (where <code>T[j][i] = A[i][j]</code>), and returns the <strong>trace</strong> of <code>A</code> (the sum of the main diagonal elements $\sum_{i=0}^{2} A[i][i]$).</p>`,
      questionZh: String.raw`<p>编写 C 函数 <code>int traceAndTranspose(int A[3][3], int T[3][3])</code>，接收一个 $3 \times 3$ 二维整型矩阵 <code>A</code>，将其<strong>转置矩阵</strong>存入 <code>T</code>（满足 <code>T[j][i] = A[i][j]</code>），并返回矩阵 <code>A</code> 的<strong>主对角线元素之和</strong>（即 $\sum_{i=0}^{2} A[i][i]$）。</p>`,
      hintEn: String.raw`Main diagonal elements have row index equal to column index (<code>A[i][i]</code>). For the transpose, swap row and column subscripts: <code>T[j][i] = A[i][j]</code>.`,
      hintZh: String.raw`主对角线元素的特征是行号等于列号（<code>A[i][i]</code>）；转置矩阵的构造只需将行列下标互换：<code>T[j][i] = A[i][j]</code>。`,
      answerShortEn: "Nested loops i=0..2, j=0..2 setting T[j][i] = A[i][j], and summing A[i][i] for i=0..2.",
      answerShortZh: "双层循环令 T[j][i] = A[i][j]，并累加主对角线元素 A[i][i]。",
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int traceAndTranspose(int A[3][3], int T[3][3])
{
    int diagSum = 0;
    for (int i = 0; i &lt; 3; i++) {
        diagSum += A[i][i];            /* Main diagonal element (row == col) */
        for (int j = 0; j &lt; 3; j++)
            T[j][i] = A[i][j];         /* Transpose: row i, col j -&gt; row j, col i */
    }
    return diagSum;
}

int main(void)
{
    int A[3][3] = {
        { 1, 2, 3 },
        { 4, 5, 6 },
        { 7, 8, 9 }
    };
    int T[3][3];

    int tr = traceAndTranspose(A, T);
    printf("Main diagonal sum = %d\nTranspose T:\n", tr);
    for (int i = 0; i &lt; 3; i++) {
        for (int j = 0; j &lt; 3; j++)
            printf("%4d", T[i][j]);
        printf("\n");
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int traceAndTranspose(int A[3][3], int T[3][3])
{
    int diagSum = 0;
    for (int i = 0; i &lt; 3; i++) {
        diagSum += A[i][i];            /* 累加主对角线元素（行下标 == 列下标） */
        for (int j = 0; j &lt; 3; j++)
            T[j][i] = A[i][j];         /* 矩阵转置：A 的第 i 行第 j 列放入 T 的第 j 行第 i 列 */
    }
    return diagSum;
}

int main(void)
{
    int A[3][3] = {
        { 1, 2, 3 },
        { 4, 5, 6 },
        { 7, 8, 9 }
    };
    int T[3][3];

    int tr = traceAndTranspose(A, T);
    printf("Main diagonal sum = %d\nTranspose T:\n", tr);
    for (int i = 0; i &lt; 3; i++) {
        for (int j = 0; j &lt; 3; j++)
            printf("%4d", T[i][j]);
        printf("\n");
    }
    return 0;
}</pre>`
    }
  ]
};

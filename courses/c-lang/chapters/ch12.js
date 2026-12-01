/* ============================================================================
 * Chapter 12 — Structures (结构体与共用体)
 * Course: COMP-C (C Programming · First Book of ANSI C, 4th Ed.)
 * ========================================================================== */
CourseHub.data("c-lang").ch12 = {
  id: "ch12",
  number: "Chapter 12",
  titleEn: "Structures",
  titleZh: "第 12 章：结构体与共用体",
  subtitleEn:
    "Single structures (struct & typedef), dot operator (.), nested structures, arrays of structures vs parallel arrays, passing structures by value & by pointer (->), ++pt->hours precedence, returning structures, and unions.",
  subtitleZh:
    "单结构体定义与初始化（struct 与 typedef）、点运算符（.）、嵌套结构体、结构体数组与平行数组对比、结构体按值传递与按指针传递（箭头运算符 ->）、++pt->hours 优先级、返回结构体以及共用体（union）。",
  examWeight: "核心必考（约 12–15 分 · 必考结构体数组、指针箭头运算符 -> 及与共用体 union 的内存对比）",

  keyTakeaways: [
    {
      en: "An array groups elements of the SAME data type accessed by numeric index; a structure (record) groups related data fields (members) of DIFFERENT data types under a single name, accessed via the dot operator (s1.gpa) or pointer arrow operator (ptr->gpa).",
      zh: "数组将“相同数据类型”的元素按数字下标聚集在一起；而结构体（Structure / Record）将属于同一实体的“不同数据类型”的数据项（成员 Members）封装在一个名字下，通过点运算符（s1.gpa）或结构体指针箭头运算符（ptr->gpa）访问。"
    },
    {
      en: "Declaring a structure type tag (e.g. struct Date { int month; int day; int year; };) only defines the form (template) and reserves ZERO bytes of memory until actual structure variables (e.g. struct Date birth;) are declared!",
      zh: "仅声明结构体类型标签（如 struct Date { int month; int day; int year; };）只是定义了记录的“形式模板（Form）”，此时在内存中不分配任何字节！只有声明了具体的结构体变量（如 struct Date birth;）时才会真正分配存储空间。"
    },
    {
      en: "Unlike arrays, two structure variables of the exact same type CAN be assigned directly with = (s2 = s1; performs a complete memberwise copy, including any array members inside the struct!) and CAN be passed/returned by value. However, structs CANNOT be compared directly with == or !=!",
      zh: "与数组不同，两个同类型的结构体变量可以直接使用赋值号 s2 = s1; 进行整体拷贝（编译器会自动按成员逐一复制，甚至连结构体内部的字符数组成员也会完整拷贝！），也可以按值传参或作为函数返回值。但切记：结构体绝不能直接用 == 或 != 进行整体相等比较！"
    },
    {
      en: "For a structure pointer Student *pt = &st;, arrow notation pt->gpa is shorthand for (*pt).gpa. The parentheses in (*pt).gpa are mandatory because the dot operator (.) has higher precedence than unary indirection (*)!",
      zh: "对于结构体指针 Student *pt = &st;，箭头写法 pt->gpa 完全等价于 (*pt).gpa。注意圆括号绝对不能省：因为点运算符 . 的优先级高于单目解引用 *，若写成 *pt.gpa 会被编译器当成 *(pt.gpa) 而报错！"
    },
    {
      en: "In a struct, each member has its own separate memory offset (size >= sum of member sizes). In a union, ALL members share the exact same starting memory address (size is at least the size of its largest member, with possible padding), so only one member can be active at a time!",
      zh: "在结构体（struct）中，每个成员拥有各自独立的内存空间（总大小 >= 各成员大小之和）；而在共用体（union）中，所有成员共享同一块起始内存区域（总大小由最大的成员决定），同一时刻只能有效存储其中一个成员，对新成员赋值会覆盖旧成员的字节！"
    }
  ],

  sections: [
    /* ========================================================================
     * 12.1 Defining and Using Single Structures
     * ====================================================================== */
    {
      id: "12.1",
      titleEn: "12.1 Single Structures: Defining, Initializing, typedef & Nested Structures",
      titleZh: "12.1 单结构体：定义、初始化、typedef 别名与嵌套结构体",
      intuition: {
        en: String.raw`<p>Imagine storing a student's ID (<code>int</code>), name (<code>char[50]</code>), and GPA (<code>float</code>). Without structures, you would have to juggle three separate variables or three loosely coupled "parallel arrays". A <strong>structure</strong> acts like a printed ID card: it binds heterogeneous fields into a single self-contained record!</p>`,
        zh: String.raw`<p>如果要存储一名学生的学号（<code>int</code>）、姓名（<code>char[50]</code>）和绩点（<code>float</code>），没有结构体时你只能维护三个零散的变量或三个容易错位的“平行数组”。<strong>结构体（Structure）</strong>就像一张印好的学生证卡片：它把不同类型但逻辑上属于同一对象的数据字段（Data Fields）打包成一个不可分割的<strong>记录（Record）</strong>！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 12.1 — Structure Type Tags, typedef Aliases, and Populating Members (PPT Slides 23–73)",
          labelZh: "核心概念 12.1 —— 结构体声明、typedef 类型别名与成员访问/初始化",
          contentEn: String.raw`<p>A structure's <strong>form</strong> consists of the symbolic names, data types, and arrangement of its individual data fields (called <strong>members</strong>). Assigning actual data values to those members is called <strong>populating</strong> the structure.</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

/* Style 1: Using a structure tag name (by convention, capitalized) */
struct PayRecord {
    char   name[20];
    int    idNum;
    double regRate;
    double otRate;
}; /* <-- Don't forget the trailing semicolon! */

/* Style 2: Using typedef to create a clean type alias */
typedef struct {
    int   id;
    char  name[50];
    float gpa;
} Student;

int main(void)
{
    struct PayRecord employee = { "H. Price", 12387, 15.89, 25.50 };
    Student s1 = { 1001, "Alice", 3.85f };
    Student s2;

    s1.gpa = 3.95f; /* dot operator (.) accesses individual member */
    s2 = s1;        /* VALID! Memberwise copy of id, name[50], and gpa */

    printf("%s (ID %d): GPA %.2f\n", s2.name, s2.id, s2.gpa);
    return 0;
}</pre>`,
          contentZh: String.raw`<p>结构体的<strong>形式（Form）</strong>规定了内部各个<strong>成员（Members / Data Fields）</strong>的名称、类型与排列顺序；向成员填入具体数据的过程称为<strong>填充（Populating）</strong>结构体。</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

/* 方式一：定义结构体标签名（按惯例首字母大写，注意花括号末尾的分号绝不能漏！） */
struct PayRecord {
    char   name[20];
    int    idNum;
    double regRate;
    double otRate;
}; /* <-- 分号必不可少！ */

/* 方式二：使用 typedef 定义简洁的类型别名（声明变量时无需再写 struct 关键字） */
typedef struct {
    int   id;
    char  name[50];
    float gpa;
} Student;

int main(void)
{
    struct PayRecord employee = { "H. Price", 12387, 15.89, 25.50 };
    Student s1 = { 1001, "Alice", 3.85f };
    Student s2;

    s1.gpa = 3.95f; /* 使用成员点运算符 (.) 访问或修改单个成员 */
    s2 = s1;        /* 完全合法！C 支持同类型结构体直接整体赋值（逐成员拷贝） */

    printf("%s (ID %d): GPA %.2f\n", s2.name, s2.id, s2.gpa);
    return 0;
}</pre>`,
          noteEn: String.raw`<strong>Nested Structures &amp; Member Arrays (PPT Slides 77–84):</strong> Structure members can be arrays or other structures!
          <pre class="code-snippet">struct Date { int month; int day; int year; };
struct {
    char name[20];
    struct Date birth;
} person = { "Alice", { 12, 28, 1987 } }; /* inner braces are optional */
/* Access: person.birth.year is 1987; person.name[4] is 'e' */</pre>`,
          noteZh: String.raw`<strong>嵌套结构体与数组成员访问（PPT Slides 77–84）：</strong> 结构体的成员既可以是数组，也可以是另一个已定义的结构体（初始化时内层花括号可省略）：
          <pre class="code-snippet">struct Date { int month; int day; int year; };
struct {
    char name[20];
    struct Date birth;
} person = { "Alice", 12, 28, 1987 };
/* 级联点号访问：person.birth.year 为 1987；person.name[4] 为第 5 个字符 'e'！ */</pre>`
        }
      ]
    },

    /* ========================================================================
     * 12.2 Arrays of Structures
     * ====================================================================== */
    {
      id: "12.2",
      titleEn: "12.2 Arrays of Structures vs. Parallel Arrays",
      titleZh: "12.2 结构体数组与平行数组对比",
      intuition: {
        en: String.raw`<p>Before structures, programmers used <strong>parallel arrays</strong> (e.g., <code>int id[40]; char name[40][50]; float score[40];</code>) where a student's data was scattered across three arrays at the same index <code>i</code>. If you sorted <code>score[]</code> and forgot to swap <code>name[]</code> at the same time, every student got someone else's grade! An <strong>array of structures</strong> (<code>Student class[40];</code>) keeps each record together as a single unit: swapping <code>class[i]</code> and <code>class[j]</code> swaps the entire record as a unit (this is not a concurrency atomicity guarantee)!</p>`,
        zh: String.raw`<p>在没有结构体之前，人们只能用<strong>平行数组（Parallel Arrays，PPT Slides 90–92）</strong>管理表格（如分别声明 <code>int id[40]; char name[40][50]; float score[40];</code>，靠相同的下标 <code>i</code> 强行关联）。一旦按成绩排序时忘了同步交换姓名数组，张冠李戴的灾难就发生了！而使用<strong>结构体数组 <code>Student class[40];</code></strong>，每位学生的所有字段都封装在同一个数组元素 <code>class[i]</code> 中，排序交换时只需 <code>Student t = class[i]; class[i] = class[j]; class[j] = t;</code> 即可整条记录一起移动！</p>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Concept 12.2 — Declaring, Initializing, and Searching Arrays of Structures (PPT Slides 85–93)",
          labelZh: "核心概念 12.2 —— 结构体数组的声明、初始化与遍历检索",
          contentEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct {
    int   id;
    char  name[50];
    float score;
} Student;

int main(void)
{
    Student roster[3] = {
        { 1001, "Alice", 92.5f },
        { 1002, "Bob",   87.0f },
        { 1003, "Carol", 95.0f }
    };

    /* Find the student with the highest score */
    int bestIdx = 0;
    for (int i = 1; i &lt; 3; i++) {
        if (roster[i].score &gt; roster[bestIdx].score)
            bestIdx = i;
    }
    printf("Top student: %s (ID %d) with %.2f\n",
           roster[bestIdx].name, roster[bestIdx].id, roster[bestIdx].score);
    return 0;
}</pre>`,
          contentZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct {
    int   id;
    char  name[50];
    float score;
} Student;

int main(void)
{
    Student roster[3] = {
        { 1001, "Alice", 92.5f },
        { 1002, "Bob",   87.0f },
        { 1003, "Carol", 95.0f }
    };

    /* 遍历结构体数组查找最高分学生 */
    int bestIdx = 0;
    for (int i = 1; i &lt; 3; i++) {
        if (roster[i].score &gt; roster[bestIdx].score)
            bestIdx = i;
    }
    printf("Top student: %s (ID %d) with %.2f\n",
           roster[bestIdx].name, roster[bestIdx].id, roster[bestIdx].score);
    return 0;
}</pre>`,
          noteEn: String.raw`<strong>Default Initialization Rule (PPT Slide 89):</strong> Without explicit initializers, the numeric elements of both <code>static</code> and external (global) arrays or structures are automatically initialized to <code>0</code> (and characters/pointers to nulls). Automatic local structures without initializers contain garbage values.`,
          noteZh: String.raw`<strong>默认初始化规则（PPT Slide 89）：</strong> 若未提供显式初始化列表，<code>static</code>（静态）或外部（全局）结构体及结构体数组中的所有数值成员会自动初始化为 <code>0</code>（字符初始化为 <code>'\0'</code>，指针初始化为 <code>NULL</code>）；但普通局部（<code>auto</code>）结构体变量未初始化时包含随机垃圾值。`
        }
      ]
    },

    /* ========================================================================
     * 12.3 Passing and Returning Structures
     * ====================================================================== */
    {
      id: "12.3",
      titleEn: "12.3 Passing and Returning Structures (Pass by Value vs. Pointer ->)",
      titleZh: "12.3 结构体的函数传参与返回：按值传递 vs 结构体指针 (->)",
      intuition: {
        en: String.raw`<p>You have three ways to pass structure data to a function: (1) pass individual members (<code>calcPay(emp.payRate, emp.hours)</code>), (2) pass the entire structure <strong>by value</strong> (<code>print(st)</code> — safe from mutation, but copies all bytes), or (3) pass a <strong>pointer to the structure</strong> (<code>update(&amp;st)</code> — fast, copies only 1 address, and lets the function modify the caller's struct via the arrow operator <code>-&gt;</code>)!</p>`,
        zh: String.raw`<p>向函数传递结构体数据有三种粒度：① 只传递单个成员（如 <code>display(emp.idNum)</code>，按该成员自身类型传递）；② <strong>按值传递整个结构体</strong>（如 <code>calcNet(emp)</code>，被调函数收到完整副本，安全但当结构体很大时拷贝开销大）；③ <strong>按地址（指针）传递结构体</strong>（如 <code>calcNet(&amp;emp)</code>，只传 4/8 字节地址，效率极高且可通过箭头运算符 <code>-&gt;</code> 直接修改原结构体）！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 12.3 — The Arrow Operator (->), Pointer Precedence (++pt->hours), and Returning Structs",
          labelZh: "核心概念 12.3 —— 箭头运算符 (->)、++pt->hours 优先级辨析与返回结构体",
          contentEn: String.raw`<p><strong>1. Pass by Value vs. Pass by Pointer &amp; Returning a Structure:</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct { int id; char name[50]; float gpa; } Student;

void printVal(Student s)    { printf("%s: %.2f\n", s.name, s.gpa); }
void addBonus(Student *pt)  { pt-&gt;gpa += 0.1f; /* same as (*pt).gpa += 0.1f; */ }
Student makeStudent(int id, float gpa)
{
    Student temp = { id, "New", gpa };
    return temp; /* returns a copy of the struct by value */
}</pre>
          <p><strong>2. Precedence of <code>-&gt;</code> with <code>++</code> and <code>--</code> (PPT Slides 111–115):</strong> Because the structure pointer operator <code>-&gt;</code> (and dot <code>.</code>) have the <strong>highest precedence</strong> in C (higher than prefix <code>++</code> and unary <code>*</code>; postfix <code>++</code> shares the postfix precedence level!):</p>
          <table>
            <thead>
              <tr><th>Expression</th><th>Equivalent Grouping</th><th>Meaning</th></tr>
            </thead>
            <tbody>
              <tr><td><code>++pt-&gt;hours</code></td><td><code>++(pt-&gt;hours)</code></td><td>Increments the member <code>hours</code> (pointer <code>pt</code> does NOT move!).</td></tr>
              <tr><td><code>(pt++)-&gt;hours</code></td><td><code>(pt++)-&gt;hours</code></td><td>Accesses <code>pt-&gt;hours</code> first, then advances pointer <code>pt</code> to the next struct in an array.</td></tr>
              <tr><td><code>(++pt)-&gt;hours</code></td><td><code>(++pt)-&gt;hours</code></td><td>Advances pointer <code>pt</code> to the next struct first, then accesses its <code>hours</code> member.</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p><strong>1. 结构体指针访问的两种等价形式：</strong> 设 <code>struct Employee *pt = &amp;emp;</code>，则访问成员可写为 <strong><code>pt-&gt;idNum</code></strong> 或 <strong><code>(*pt).idNum</code></strong>。切记：在 <code>(*pt).idNum</code> 中圆括号必不可少，因为 <code>.</code> 的优先级高于 <code>*</code>！</p>
          <p><strong>2. PPT Slides 111–115 必考优先级表格 —— <code>-&gt;</code> 与自增运算符 <code>++</code> 的三种组合：</strong> 由于 <code>-&gt;</code> 和 <code>.</code> 处于 C 语言优先级金字塔的<strong>最顶端（第 1 级，与后缀 <code>++</code> 同级，高于前缀 <code>++</code> 和解引用 <code>*</code>）</strong>：</p>
          <table>
            <thead>
              <tr><th>表达式</th><th>等价结合方式</th><th>精确语义</th></tr>
            </thead>
            <tbody>
              <tr><td><code>++pt-&gt;hours</code></td><td><code>++(pt-&gt;hours)</code></td><td>将 <code>pt</code> 所指结构体的 <strong><code>hours</code> 成员值加 1</strong>（指针 <code>pt</code> 本身不动！）。</td></tr>
              <tr><td><code>(pt++)-&gt;hours</code></td><td><code>(pt++)-&gt;hours</code></td><td>先读取当前结构体的 <code>hours</code> 成员，随后<strong>将结构体指针 <code>pt</code> 移向下一个结构体元素</strong>。</td></tr>
              <tr><td><code>(++pt)-&gt;hours</code></td><td><code>(++pt)-&gt;hours</code></td><td><strong>先将结构体指针 <code>pt</code> 移向下一个结构体元素</strong>，再读取新结构体的 <code>hours</code> 成员。</td></tr>
            </tbody>
          </table><p>成员访问与后置 ++ 属于同一后缀运算符优先级；前置 ++ 与解引用 * 的优先级更低。</p>`
        }
      ]
    },

    /* ========================================================================
     * 12.4 Unions & Common Programming Errors
     * ====================================================================== */
    {
      id: "12.4",
      titleEn: "12.4 Unions (Shared Memory Layout) & Common Programming Errors",
      titleZh: "12.4 共用体（Union 内存共享机制）与第 12 章常见错误",
      intuition: {
        en: String.raw`<p>In a struct, members occupy separate regions. In a union, all members share the same starting address. The union must be large enough for its largest member and may include padding, so its size is not guaranteed to equal the largest member size. Writing one member changes the shared representation.</p>`,
        zh: String.raw`<p>结构体的成员分别占据不同区域；共用体的成员共享起始地址。共用体必须容纳最大成员，还可能含有填充，因此大小不保证恰好等于最大成员的大小。写入一个成员会改变共享的对象表示。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 12.4 — Unions, Tagged Unions, and Byte Reinterpretation (PPT Slides 118–170)",
          labelZh: "核心概念 12.4 —— 共用体 (union)、带类型标签的共用体 (Tagged Union) 与字节重解释",
          contentEn: String.raw`<p><strong>1. Union Declaration &amp; Byte Reinterpretation (Website 12.4 &amp; PPT Slides 120–144):</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

union Number {
    int   i;
    float f;
    char  c;
};

int main(void)
{
    union Number n;
    n.i = 65;
    printf("As int:  %d\n", n.i); /* 65 */
    printf("As char: %c\n", n.c); /* 'A' (reinterprets low byte 65 as ASCII 'A') */
    return 0;
}</pre>
          <p><strong>2. Tagged Unions (Union Inside a Struct with a Type Discriminator, PPT Slides 133–144 &amp; 159–170):</strong> Because a union does not remember which member was written last, real programs wrap the union in a <code>struct</code> alongside a type indicator variable (e.g. <code>char uType;</code>):</p>
          <pre class="code-snippet">struct {
    char uType; /* 'c', 'i', or 'd', or 't' / 'r' */
    union {
        char   *text;
        double  rate;
    } uTax;
} flag;
/* Access rate as: flag.uTax.rate
 * Access first char of string text as: *flag.uTax.text */</pre>`,
          contentZh: String.raw`<p><strong>1. 共用体定义与内存共享（Website 12.4 &amp; PPT Slides 120–144）：</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

union Val {
    char   key;   /* 1 byte  */
    int    num;   /* 4 bytes */
    double price; /* 8 bytes -> sizeof(union Val) is 8 (largest member + any alignment padding)! */
} val;</pre>
          <p>若在 <code>union Number { int i; float f; char c; } n;</code> 中执行 <code>n.i = 65;</code>，再读取 <code>n.c</code>，在小端序 ASCII 机器上会直接把首字节的整数 <code>65</code> 重新解释为字符 <code>'A'</code> 输出！</p>
          <p><strong>2. 带标签的共用体（Tagged Union，PPT Slides 133–144 &amp; 159–170 重点案例）：</strong> 因为共用体本身不知道当前存的是哪种类型，工程中通常用一个状态变量 <code>uType</code>（配合 <code>switch(uType)</code>）或将共用体嵌套在结构体中：</p>
          <pre class="code-snippet">struct {
    char uType;
    union {
        char   *text;
        double  rate;
    } uTax;
} flag;
/* PPT Slide 168–170 必考访问表达式：
 * 1. 访问浮点数 rate：       flag.uTax.rate
 * 2. 访问指针 text 所指字符串的首字符：*flag.uTax.text */</pre>`
        },
        {
          type: "warning",
          labelEn: "Concept 12.5 — Common Programming Errors with Structures and Unions (PPT Slides 171–176)",
          labelZh: "核心概念 12.5 —— 第 12 章结构体与共用体常见编程错误汇总",
          contentEn: String.raw`<ul>
            <li><strong>Using structures or unions as complete entities in relational expressions:</strong> Even though <code>s1 = s2;</code> is legal, writing <code>if (s1 == s2)</code> or <code>if (s1 != s2)</code> is a <strong>compile error</strong>! You must compare structures member-by-member (e.g. <code>s1.id == s2.id &amp;&amp; strcmp(s1.name, s2.name) == 0</code>).</li>
            <li><strong>Storing one data type in a union and reading it back through the wrong member name:</strong> Unless intentionally doing low-level byte inspection, reading an inactive union member yields meaningless garbage bits.</li>
            <li><strong>Assigning an invalid address or forgetting to allocate memory for a pointer member</strong> inside a struct (such as <code>char *stu_name;</code> when trying to read input into it with <code>scanf</code> before pointing it to a valid buffer).</li>
            <li><strong>Omitting the trailing semicolon <code>;</code></strong> after the closing brace of a <code>struct</code> or <code>union</code> definition, or writing <code>*pt.member</code> instead of <code>(*pt).member</code> / <code>pt-&gt;member</code>.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>试图对结构体或共用体整体使用关系运算符（PPT Slide 173 头号错误）：</strong> 尽管同类型结构体可以直接赋值 <code>s1 = s2;</code>，但<strong>绝对不能写 <code>if (s1 == s2)</code> 或 <code>if (s1 != s2)</code></strong>（因为结构体成员间可能存在未定义的内存对齐填充字节 Padding）！判断相等必须逐个成员分别比较。</li>
            <li><strong>在共用体中存入一种类型却用另一个成员名读取（PPT Slide 175）：</strong> 会读出被错误解析的二进制乱码，且编译期不报错，极难排查。</li>
            <li><strong>忘记结构体定义右花括号末尾的分号 <code>};</code></strong>，或将指针访问误写为不带括号的 <code>*pt.age</code>（应为 <code>(*pt).age</code> 或 <code>pt-&gt;age</code>）。</li>
          </ul>`
        }
      ]
    }
  ],

  /* ==========================================================================
   * Lecture Exercises (Lab Sheet 12 + Mini Project 4.2)
   * ======================================================================== */
  lectureExercises: [
    {
      id: "c-ch12-ex1",
      sourceEn: "Lab Sheet 12 · Title 12-1 (Declaring and Populating struct StudentData)",
      sourceZh: "实验指导书 Lab 12 · Title 12-1（定义并访问 struct StudentData 结构体）",
      questionEn: String.raw`<p>Write a C program (Lab Sheet 12 Title 12-1) that defines <code>struct StudentData { char *stu_name; int stu_id; int stu_age; };</code>, declares a variable <code>struct StudentData student;</code>, assigns values to each of its three members using the dot operator (<code>.</code>), and displays the student's name, ID, and age.</p>`,
      questionZh: String.raw`<p>编写 C 程序（Lab 12 Title 12-1）：定义结构体 <code>struct StudentData { char *stu_name; int stu_id; int stu_age; };</code>，声明结构体变量 <code>struct StudentData student;</code>，使用点运算符（<code>.</code>）为三个成员赋值并打印输出。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

/* Structure definition from Lab Sheet 12 Title 12-1 */
struct StudentData {
    char *stu_name;
    int   stu_id;
    int   stu_age;
};

int main(void)
{
    /* student is the variable of structure StudentData */
    struct StudentData student;

    /* Assigning the values of each struct member here */
    student.stu_name = "Steve";
    student.stu_id   = 1234;
    student.stu_age  = 30;

    /* Displaying the values of struct members */
    printf("Student Name is: %s\n", student.stu_name);
    printf("Student Id is: %d\n", student.stu_id);
    printf("Student Age is: %d\n", student.stu_age);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

/* Lab 12 Title 12-1 结构体定义 */
struct StudentData {
    char *stu_name;
    int   stu_id;
    int   stu_age;
};

int main(void)
{
    /* 声明 struct StudentData 类型的结构体变量 student */
    struct StudentData student;

    /* 使用点运算符 (.) 为各个成员赋值 */
    student.stu_name = "Steve";
    student.stu_id   = 1234;
    student.stu_age  = 30;

    /* 打印结构体各成员的值 */
    printf("Student Name is: %s\n", student.stu_name);
    printf("Student Id is: %d\n", student.stu_id);
    printf("Student Age is: %d\n", student.stu_age);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Because <code>stu_name</code> is declared as a character pointer <code>char *stu_name;</code>, the direct pointer assignment <code>student.stu_name = "Steve";</code> is valid (it stores the address of the string literal <code>"Steve"</code>). If <code>stu_name</code> had been an array <code>char stu_name[30];</code>, you would use <code>strcpy(student.stu_name, "Steve");</code> instead.`,
      keyPointZh: String.raw`细节辨析：此处 <code>stu_name</code> 被声明为字符指针 <code>char *stu_name;</code>，因此可以直接用赋值号 <code>student.stu_name = "Steve";</code> 让它指向字符串字面量首地址；若声明为字符数组 <code>char stu_name[30];</code>，则后续赋值需使用 <code>strcpy(student.stu_name, "Steve");</code>。`
    },
    {
      id: "c-ch12-ex2",
      sourceEn: "Lab Sheet 12 · Title 12-2 (Accessing Structure Members via Pointer ->)",
      sourceZh: "实验指导书 Lab 12 · Title 12-2（使用结构体指针与箭头运算符 -> 读写成员）",
      questionEn: String.raw`<p>Write a C program (Lab Sheet 12 Title 12-2) that defines <code>struct person { int age; float weight; };</code>, declares <code>struct person *personPtr, person1;</code>, initializes <code>personPtr = &amp;person1;</code>, reads <code>age</code> and <code>weight</code> from the user using <code>personPtr</code>, and displays them using <code>personPtr-&gt;age</code> and <code>personPtr-&gt;weight</code>.</p>`,
      questionZh: String.raw`<p>编写 C 程序（Lab 12 Title 12-2）：定义 <code>struct person { int age; float weight; };</code>，声明结构体指针与变量 <code>struct person *personPtr, person1;</code> 并令 <code>personPtr = &amp;person1;</code>。通过结构体指针配合 <code>scanf</code> 读取年龄和体重，再用 <code>personPtr-&gt;age</code> 和 <code>personPtr-&gt;weight</code> 打印输出。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

struct person {
    int   age;
    float weight;
};

int main(void)
{
    struct person *personPtr, person1;
    personPtr = &amp;person1;

    printf("Enter age: ");
    scanf("%d", &amp;personPtr-&gt;age);

    printf("Enter weight: ");
    scanf("%f", &amp;personPtr-&gt;weight);

    printf("Displaying:\n");
    printf("Age: %d\n", personPtr-&gt;age);
    printf("weight: %f\n", personPtr-&gt;weight);

    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

struct person {
    int   age;
    float weight;
};

int main(void)
{
    struct person *personPtr, person1;
    personPtr = &amp;person1;

    printf("Enter age: ");
    /* 因为 -> 优先级高于 &amp;，&amp;personPtr-&gt;age 等价于 &amp;(personPtr-&gt;age) */
    scanf("%d", &amp;personPtr-&gt;age);

    printf("Enter weight: ");
    scanf("%f", &amp;personPtr-&gt;weight);

    printf("Displaying:\n");
    printf("Age: %d\n", personPtr-&gt;age);
    printf("weight: %f\n", personPtr-&gt;weight);

    return 0;
}</pre>`,
      keyPointEn: String.raw`In <code>scanf("%d", &amp;personPtr-&gt;age);</code>, because <code>-&gt;</code> has higher precedence than the address-of operator <code>&amp;</code>, it is automatically grouped as <code>&amp;(personPtr-&gt;age)</code>, taking the address of the integer member <code>age</code>!`,
      keyPointZh: String.raw`运算符优先级妙用：在 <code>scanf("%d", &amp;personPtr-&gt;age);</code> 中，由于箭头运算符 <code>-&gt;</code> 的优先级高于取址符 <code>&amp;</code>，表达式自动等价于 <code>&amp;(personPtr-&gt;age)</code>，精准取得成员 <code>age</code> 的内存地址！同时 <code>personPtr-&gt;age</code> 完全等价于 <code>(*personPtr).age</code>。`
    },
    {
      id: "c-ch12-ex3",
      sourceEn: "Lab Sheet 12 · More Practice 1 & Program 12.4 (Passing a Structure to display())",
      sourceZh: "实验指导书 Lab 12 · More Practice 1（将结构体作为参数传递给 display 函数）",
      questionEn: String.raw`<p>Write a C program (Lab Sheet 12 More Practice 1) that defines <code>struct student { char name[50]; int age; };</code>, reads a student's name and age in <code>main()</code>, and passes the structure variable to a function <code>void display(struct student s)</code> to print the student's information.</p>`,
      questionZh: String.raw`<p>编写 C 程序（Lab 12 More Practice 1）：定义全局结构体类型 <code>struct student { char name[50]; int age; };</code>，在 <code>main()</code> 中声明结构体变量 <code>s1</code> 并读取用户的姓名和年龄，随后将 <code>s1</code> 作为参数传递给函数 <code>void display(struct student s)</code> 进行打印输出。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

struct student {
    char name[50];
    int  age;
};

/* Function prototype — must appear AFTER struct student is defined! */
void display(struct student s);

int main(void)
{
    struct student s1;

    printf("Enter name: ");
    scanf("%49[^\n]%*c", s1.name);

    printf("Enter age: ");
    scanf("%d", &amp;s1.age);

    display(s1); /* passing entire structure by value */
    return 0;
}

void display(struct student s)
{
    printf("\nDisplaying information\n");
    printf("Name: %s\n", s.name);
    printf("Age: %d\n", s.age);
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

struct student {
    char name[50];
    int  age;
};

/* 函数原型声明（注意：必须放在 struct student 定义之后，编译器才认识该类型！） */
void display(struct student s);

int main(void)
{
    struct student s1;

    printf("Enter name: ");
    scanf("%49[^\n]%*c", s1.name);

    printf("Enter age: ");
    scanf("%d", &amp;s1.age);

    display(s1); /* 将结构体 s1 按值传递给 display 函数 */
    return 0;
}

void display(struct student s)
{
    printf("\nDisplaying information\n");
    printf("Name: %s\n", s.name);
    printf("Age: %d\n", s.age);
}</pre>`,
      keyPointEn: String.raw`For both <code>main()</code> and <code>display()</code> to recognize <code>struct student</code>, the structure template must be defined at file scope (globally) above the function prototype <code>void display(struct student s);</code>.`,
      keyPointZh: String.raw`作用域要点：为了让 <code>main()</code> 和被调函数 <code>display()</code> 都能识别 <code>struct student</code> 类型，结构体类型的定义必须放在文件顶部（全局作用域），且位于函数原型声明 <code>void display(struct student s);</code> 之前。`
    },
    {
      id: "c-ch12-ex4",
      sourceEn: "Mini Project 4.2 · Student Struct Manager (Formatted Roster & Average GPA)",
      sourceZh: "课程实战项目 4.2 · 学生结构体管理器（格式化报表与平均绩点统计）",
      questionEn: String.raw`<p>Write the program for Mini Project 4.2 (<code>p4-2.c</code>): define <code>typedef struct { int id; char name[32]; float gpa; } Student;</code>, initialize an array of 3 students (<code>Alice</code> 3.85, <code>Bob</code> 3.42, <code>Charlie</code> 3.91), print an aligned table of ID, Name, and GPA, and compute and print the average GPA.</p>`,
      questionZh: String.raw`<p>编写实战项目 4.2（<code>p4-2.c</code> 学生结构体管理器）：使用 <code>typedef</code> 定义 <code>Student</code> 结构体（含 <code>id</code>、<code>name[32]</code>、<code>gpa</code>），初始化包含 3 名学生的结构体数组，打印左对齐的格式化成绩报表，并计算输出全班平均 GPA（保留 2 位小数）。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 4.2 — Student Struct Manager (p4-2.c) */
#include &lt;stdio.h&gt;
#include &lt;string.h&gt;

typedef struct {
    int   id;
    char  name[32];
    float gpa;
} Student;

int main(void)
{
    Student s[3] = {
        { 1001, "Alice",   3.85f },
        { 1002, "Bob",     3.42f },
        { 1003, "Charlie", 3.91f }
    };

    printf("%-6s %-12s %-5s\n", "ID", "Name", "GPA");
    printf("------ ------------ -----\n");
    float sum = 0.0f;
    for (int i = 0; i &lt; 3; i++) {
        printf("%-6d %-12s %-5.2f\n", s[i].id, s[i].name, s[i].gpa);
        sum += s[i].gpa;
    }
    printf("\nAverage GPA: %.2f\n", sum / 3.0f);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 实战项目 4.2 —— 学生结构体管理器 (p4-2.c) */
#include &lt;stdio.h&gt;
#include &lt;string.h&gt;

typedef struct {
    int   id;
    char  name[32];
    float gpa;
} Student;

int main(void)
{
    Student s[3] = {
        { 1001, "Alice",   3.85f },
        { 1002, "Bob",     3.42f },
        { 1003, "Charlie", 3.91f }
    };

    printf("%-6s %-12s %-5s\n", "ID", "Name", "GPA");
    printf("------ ------------ -----\n");
    float sum = 0.0f;
    for (int i = 0; i &lt; 3; i++) {
        printf("%-6d %-12s %-5.2f\n", s[i].id, s[i].name, s[i].gpa);
        sum += s[i].gpa;
    }
    printf("\nAverage GPA: %.2f\n", sum / 3.0f);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Combining <code>typedef struct</code> with an initializer list <code>Student s[3] = { ... };</code> and left-aligned format specifiers (<code>%-6d %-12s %-5.2f</code>) produces clean database-style reports in just a few lines of C.`,
      keyPointZh: String.raw`结合结构体数组初始化列表与左对齐格式控制符 <code>%-6d %-12s %-5.2f</code>，仅用十余行代码即可实现清晰整齐的报表打印与聚合统计。`
    }
  ],

  /* ==========================================================================
   * Exam Patterns
   * ======================================================================== */
  examPatterns: [
    {
      titleEn: "Pattern 1: Dot (.) vs Arrow (->) Precedence and (*pt).member vs *pt.member",
      titleZh: "考法一：点号 (.) 与箭头 (->) 的优先级及 (*pt).member 括号陷阱",
      freq: "★★★★★",
      descEn: String.raw`Examiners love testing which expressions validly access a structure member via pointer <code>pt</code>: <code>pt-&gt;age</code> and <code>(*pt).age</code> are valid, while <code>*pt.age</code> is a compile error because <code>.</code> binds tighter than <code>*</code>. Also know the difference between <code>++pt-&gt;hours</code> (increments <code>hours</code>) and <code>(++pt)-&gt;hours</code> (advances pointer <code>pt</code> first).`,
      descZh: String.raw`选择题必考！给定结构体指针 <code>pt</code>，合法访问成员的写法只有 <code>pt-&gt;age</code> 和 <code>(*pt).age</code>；而漏掉括号的 <code>*pt.age</code> 因 <code>.</code> 优先级高于 <code>*</code> 会被解析为 <code>*(pt.age)</code> 导致编译报错。同时熟记 <code>++pt-&gt;hours</code>（成员值加 1）与 <code>(pt++)-&gt;hours</code>（取成员后指针后移）的区别。`
    },
    {
      titleEn: "Pattern 2: sizeof(struct) vs sizeof(union) & Active Union Member Overwrite",
      titleZh: "考法二：结构体与共用体的 sizeof 内存计算及共用体覆盖追踪",
      freq: "★★★★★",
      descEn: String.raw`Given a <code>struct</code> and a <code>union</code> with identical member lists (e.g. <code>char key; int num; double price;</code>), exams ask for <code>sizeof</code> each type and what happens when you assign to one union member and read another. A union reserves enough space for its largest member (plus any trailing alignment padding, e.g. 8 bytes here for <code>double</code>), whereas a struct reserves space for all members combined (plus alignment padding).`,
      descZh: String.raw`高频考题：给出成员完全相同的 <code>struct</code> 和 <code>union</code>（如含 <code>char c; int i; double d;</code>），考察两者的字节大小差异：<code>sizeof(union)</code> 至少等于最大成员的大小（并满足对齐要求，如本例中 <code>sizeof(double) = 8</code>），而 <code>sizeof(struct)</code> 大于等于所有成员字节数之和。`
    },
    {
      titleEn: "Pattern 3: Programming with Arrays of Structures (Sorting / Filtering / File I/O)",
      titleZh: "考法三：结构体数组综合编程（查找最高分、按成绩排序、结合函数传参）",
      freq: "★★★★★",
      descEn: String.raw`Final exam coding problems frequently ask you to define a <code>Student</code> or <code>Employee</code> structure, read or initialize an array of $N$ records, write a function taking <code>Student arr[], int n</code> (or <code>Student *pt</code>) to compute averages or sort records by score/ID, and print the formatted results.`,
      descZh: String.raw`期末压轴编程大题常将第 11 章指针、第 10 章文件与第 12 章结构体数组结合：要求定义学生或员工结构体，遍历结构体数组计算平均分、查找最高分记录，或利用结构体整体赋值 <code>Student temp = a[i]; a[i] = a[j]; a[j] = temp;</code> 对结构体数组按成绩排序。`
    }
  ],

  /* ==========================================================================
   * Practice Questions (8 Questions: mix of mcq, tf, calc, code)
   * ======================================================================== */
  practiceQuestions: [
    {
      id: "c-lang-ch12-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "PPT Slides 106–115 · Structure Pointer Dereferencing & Precedence",
      sourceTagZh: "PPT Slides 106–115 · 结构体指针成员访问与运算符优先级",
      questionEn: String.raw`<p>Suppose <code>struct Employee { int idNum; double payRate; double hours; } emp, *pt = &amp;emp;</code>. Which of the following expressions is a <strong>SYNTAX ERROR</strong> (invalid)?</p>
      <ol type="A">
        <li><code>pt-&gt;hours</code></li>
        <li><code>(*pt).hours</code></li>
        <li><code>*pt.hours</code></li>
        <li><code>++pt-&gt;hours</code></li>
      </ol>`,
      questionZh: String.raw`<p>设有声明 <code>struct Employee { int idNum; double payRate; double hours; } emp, *pt = &amp;emp;</code>。下列四个表达式中，哪一个是<strong>语法错误（无法通过编译）</strong>？</p>
      <ol type="A">
        <li><code>pt-&gt;hours</code></li>
        <li><code>(*pt).hours</code></li>
        <li><code>*pt.hours</code></li>
        <li><code>++pt-&gt;hours</code></li>
      </ol>`,
      hintEn: String.raw`Which operator has higher precedence: the dot operator <code>.</code> or the dereference operator <code>*</code>?`,
      hintZh: String.raw`回想一下：点运算符 <code>.</code> 和解引用运算符 <code>*</code> 谁的优先级更高？`,
      answerShortEn: String.raw`C (*pt.hours is grouped as *(pt.hours), which is invalid since pt is a pointer, not a struct)`,
      answerShortZh: String.raw`C（*pt.hours 被解析为 *(pt.hours)，而 pt 是指针不是结构体，编译报错）`,
      solutionEn: String.raw`<p>The member access operator <code>.</code> has higher precedence than unary <code>*</code>. Therefore, <code>*pt.hours</code> (Option <strong>C</strong>) is parsed as <code>*(pt.hours)</code>, which fails to compile because <code>pt</code> is a pointer rather than a structure variable. Parentheses are required: <code>(*pt).hours</code> (Option B) or <code>pt-&gt;hours</code> (Option A). Option D <code>++pt-&gt;hours</code> validly increments <code>pt-&gt;hours</code>.</p>`,
      solutionZh: String.raw`<p>点运算符 <code>.</code> 的优先级高于单目解引用运算符 <code>*</code>。因此选项 <strong>C</strong> 的 <code>*pt.hours</code> 会被编译器当作 <code>*(pt.hours)</code> 处理，由于 <code>pt</code> 是指针而非结构体变量，不能用点号 <code>.</code>，导致编译错误！正确写法是加括号的 <code>(*pt).hours</code>（选项 B）或用箭头 <code>pt-&gt;hours</code>（选项 A）。</p>`
    },
    {
      id: "c-lang-ch12-q2",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "PPT Ch 12 · Struct Assignment, Comparison, Pass-by-Value & Unions",
      sourceTagZh: "课堂 PPT 概念辨析 · 结构体赋值、相等比较、传参与共用体判断",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>If <code>s1</code> and <code>s2</code> are two variables of the same structure type, you can test whether all their members are equal by writing <code>if (s1 == s2)</code>.</li>
        <li>If <code>s1</code> and <code>s2</code> are two variables of the same structure type, the assignment statement <code>s2 = s1;</code> is valid and copies all members from <code>s1</code> to <code>s2</code>.</li>
        <li>When a structure variable (not a pointer) is passed as an argument to a function, it is passed by value (the function receives an independent copy).</li>
        <li>A union reserves enough memory to hold all of its members simultaneously without overwriting any of them.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列关于结构体与共用体的四个命题是 <strong>True（真）</strong> 还是 <strong>False（假）</strong>：</p>
      <ol>
        <li>若 <code>s1</code> 和 <code>s2</code> 是同类型的两个结构体变量，可以直接写 <code>if (s1 == s2)</code> 来判断它们的所有成员是否相等。</li>
        <li>若 <code>s1</code> 和 <code>s2</code> 是同类型的两个结构体变量，可以直接写 <code>s2 = s1;</code> 将 <code>s1</code> 的所有成员整体拷贝给 <code>s2</code>。</li>
        <li>当把一个结构体变量本身（而非指针）作为实参传给函数时，C 语言采用的是按值传递（Pass by value，函数获得一份独立副本）。</li>
        <li>共用体（<code>union</code>）会分配足够的内存以同时保存它的所有成员，且各成员之间互不覆盖。</li>
      </ol>`,
      hintEn: String.raw`Check PPT Slides 99, 127–128, and 173!`,
      hintZh: String.raw`核对 PPT Slide 99、127–128 与 173（常见编程错误第 1 条）！`,
      answerShortEn: String.raw`1: False, 2: True, 3: True, 4: False`,
      answerShortZh: String.raw`1：假（False），2：真（True），3：真（True），4：假（False）`,
      solutionEn: String.raw`<ol>
        <li><strong>False (PPT Slide 173):</strong> Relational operators (<code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>) CANNOT be applied to entire structures or unions. You must compare individual members.</li>
        <li><strong>True:</strong> Direct assignment <code>s2 = s1;</code> is supported for structures of the same type and performs a memberwise copy.</li>
        <li><strong>True (PPT Slide 99 &amp; 223):</strong> Unlike arrays (which decay to pointers), structures passed by name are copied by value.</li>
        <li><strong>False (PPT Slide 127–128):</strong> A union reserves only enough memory for its single <em>largest</em> member (plus any alignment padding); all members share that same memory area, so only one member can be stored at a time.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假，PPT Slide 173）：</strong> C 语言不允许对结构体或共用体整体使用 <code>==</code> 或 <code>!=</code> 等关系运算符，必须逐个成员比较。</li>
        <li><strong>True（真）：</strong> 同类型的结构体变量可以直接使用 <code>s2 = s1;</code> 进行整体成员拷贝。</li>
        <li><strong>True（真，PPT Slide 99 &amp; 223）：</strong> 与数组不同，结构体直接按名字传参时采用按值传递（生成完整副本），在函数内修改形参不会影响实参。</li>
        <li><strong>False（假，PPT Slide 127–128）：</strong> 共用体只分配能容纳其<strong>最大成员</strong>（含必要的对齐填充）的内存空间，所有成员共享同一块内存，同一时刻只能存储一个成员的值。</li>
      </ol>`
    },
    {
      id: "c-lang-ch12-q3",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Slides 78–84 & 159–170 · Nested Structs, Member Arrays & Tagged Unions",
      sourceTagZh: "PPT 嵌套结构体、成员数组与带标签共用体访问表达式填空",
      questionEn: String.raw`<p>Given the two declarations below (from PPT Slides 78–83 and 159–170):</p>
      <pre class="code-snippet">struct Date { int month; int day; int year; };
struct {
    char name[20];
    struct Date birth;
} person = { "Price", { 12, 28, 1987 } };

struct {
    char uType;
    union {
        char  *text;
        double rate;
    } uTax;
} flag;</pre>
      <p>Write the exact C expression to access:</p>
      <p>(a) The 5th character (index 4, <code>'e'</code>) of <code>person</code>'s <code>name</code> &nbsp;&nbsp; (b) The <code>year</code> of <code>person</code>'s <code>birth</code> &nbsp;&nbsp; (c) The <code>rate</code> member inside <code>flag</code> &nbsp;&nbsp; (d) The first character of the string pointed to by <code>text</code> inside <code>flag</code></p>`,
      questionZh: String.raw`<p>设有课堂 PPT（Slides 78–83 与 159–170）中的两个嵌套声明：</p>
      <pre class="code-snippet">struct Date { int month; int day; int year; };
struct {
    char name[20];
    struct Date birth;
} person = { "Price", { 12, 28, 1987 } };

struct {
    char uType;
    union {
        char  *text;
        double rate;
    } uTax;
} flag;</pre>
      <p>请写出访问以下目标的精确 C 语言表达式：</p>
      <p>(a) <code>person</code> 的姓名 <code>name</code> 中的第 5 个字符（下标 4，即 <code>'e'</code>） &nbsp;&nbsp; (b) <code>person</code> 的出生年份 <code>year</code> &nbsp;&nbsp; (c) <code>flag</code> 中的浮点数成员 <code>rate</code> &nbsp;&nbsp; (d) <code>flag</code> 中指针 <code>text</code> 所指向字符串的第一个字符</p>`,
      hintEn: String.raw`Chain the dot operator <code>.</code> from outer variable to inner member! For (d), dereference the pointer <code>flag.uTax.text</code> with <code>*</code>.`,
      hintZh: String.raw`从最外层结构体变量开始逐层使用点号 <code>.</code> 向内访问！第 (d) 问只需在指针表达式前加上解引用星号 <code>*</code>。`,
      answerShortEn: String.raw`(a) person.name[4], (b) person.birth.year, (c) flag.uTax.rate, (d) *flag.uTax.text (or flag.uTax.text[0])`,
      answerShortZh: String.raw`(a) person.name[4]，(b) person.birth.year，(c) flag.uTax.rate，(d) *flag.uTax.text（或 flag.uTax.text[0]）`,
      solutionEn: String.raw`<ul>
        <li><strong>(a) <code>person.name[4]</code>:</strong> Accesses the <code>name</code> array member of <code>person</code>, then subscripts index 4 (PPT Slide 83).</li>
        <li><strong>(b) <code>person.birth.year</code>:</strong> Accesses the nested <code>struct Date</code> member <code>birth</code>, then its <code>year</code> field (<code>1987</code>).</li>
        <li><strong>(c) <code>flag.uTax.rate</code>:</strong> Accesses the nested union <code>uTax</code> inside <code>flag</code>, then its <code>rate</code> member (PPT Slide 168).</li>
        <li><strong>(d) <code>*flag.uTax.text</code> (or <code>flag.uTax.text[0]</code>):</strong> Since <code>.</code> has higher precedence than <code>*</code>, <code>*flag.uTax.text</code> means <code>*(flag.uTax.text)</code>, which dereferences the character pointer to yield the first character of the string (PPT Slide 170).</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(a) <code>person.name[4]</code>：</strong> 先取结构体成员数组 <code>person.name</code>，再取下标 4（PPT Slide 83 原例）。</li>
        <li><strong>(b) <code>person.birth.year</code>：</strong> 先取内嵌结构体成员 <code>person.birth</code>，再取其成员 <code>year</code>。</li>
        <li><strong>(c) <code>flag.uTax.rate</code>：</strong> 先取内嵌共用体成员 <code>flag.uTax</code>，再取其成员 <code>rate</code>（PPT Slide 168 原例）。</li>
        <li><strong>(d) <code>*flag.uTax.text</code>（或 <code>flag.uTax.text[0]</code>）：</strong> 因点号 <code>.</code> 优先级高于解引用 <code>*</code>，<code>*flag.uTax.text</code> 自动等价于 <code>*(flag.uTax.text)</code>，取出字符指针 <code>text</code> 所指字符串的首字符（PPT Slide 170 原例）。</li>
      </ul>`
    },
    {
      id: "c-lang-ch12-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Slides 111–115 · Tracing ++pt->hours, (pt++)->hours, and (++pt)->hours",
      sourceTagZh: "PPT Slides 111–115 · 结构体数组指针自增组合追踪",
      questionEn: String.raw`<p>Trace the following program and write the exact two lines of output:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct {
    int id;
    int hours;
} Worker;

int main(void)
{
    Worker w[3] = { {1, 10}, {2, 20}, {3, 30} };
    Worker *pt = w;

    int a = ++pt-&gt;hours;
    int b = (pt++)-&gt;hours;
    int c = (++pt)-&gt;hours;

    printf("a=%d, b=%d, c=%d\n", a, b, c);
    printf("w: %d %d %d\n", w[0].hours, w[1].hours, w[2].hours);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>追踪以下结构体指针运算程序，写出两行 <code>printf</code> 的精确输出：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct {
    int id;
    int hours;
} Worker;

int main(void)
{
    Worker w[3] = { {1, 10}, {2, 20}, {3, 30} };
    Worker *pt = w;

    int a = ++pt-&gt;hours;
    int b = (pt++)-&gt;hours;
    int c = (++pt)-&gt;hours;

    printf("a=%d, b=%d, c=%d\n", a, b, c);
    printf("w: %d %d %d\n", w[0].hours, w[1].hours, w[2].hours);
    return 0;
}</pre>`,
      hintEn: String.raw`Track which element of <code>w[0..2]</code> <code>pt</code> points to at each line! Remember <code>++pt-&gt;hours</code> does NOT move <code>pt</code>!`,
      hintZh: String.raw`仔细跟踪每一步中 <code>pt</code> 指向 <code>w[0]</code>、<code>w[1]</code> 还是 <code>w[2]</code>！切记 <code>++pt-&gt;hours</code> 只是把当前所指成员加 1，<code>pt</code> 仍在 <code>w[0]</code>！`,
      answerShortEn: String.raw`Line 1: a=11, b=11, c=30; Line 2: w: 11 20 30`,
      answerShortZh: String.raw`第 1 行：a=11, b=11, c=30；第 2 行：w: 11 20 30`,
      solutionEn: String.raw`<ol>
        <li>Initially, <code>pt</code> points to <code>w[0]</code> (where <code>hours == 10</code>).</li>
        <li><code>int a = ++pt-&gt;hours;</code>: grouped as <code>++(pt-&gt;hours)</code>. Increments <code>w[0].hours</code> from <code>10</code> to <strong><code>11</code></strong> and assigns <code>a = 11</code>. Pointer <code>pt</code> still points to <code>w[0]</code>!</li>
        <li><code>int b = (pt++)-&gt;hours;</code>: reads <code>pt-&gt;hours</code> (which is still <code>w[0].hours == 11</code>) into <code>b = 11</code>, and then advances <code>pt</code> to <code>w[1]</code>.</li>
        <li><code>int c = (++pt)-&gt;hours;</code>: advances <code>pt</code> first from <code>w[1]</code> to <code>w[2]</code>, then reads <code>w[2].hours</code> (<code>30</code>) into <code>c = 30</code>.</li>
        <li>Thus Line 1 prints <code>a=11, b=11, c=30</code>, and Line 2 prints <code>w: 11 20 30</code>.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li>初始时，<code>pt</code> 指向 <code>w[0]</code>（其 <code>hours</code> 为 10）。</li>
        <li><code>int a = ++pt-&gt;hours;</code>：等价于 <code>++(pt-&gt;hours)</code>，将 <code>w[0].hours</code> 自增为 <strong><code>11</code></strong> 并赋给 <code>a = 11</code>；注意此时指针 <code>pt</code> <strong>没有移动</strong>，仍指向 <code>w[0]</code>！</li>
        <li><code>int b = (pt++)-&gt;hours;</code>：先读取当前所指 <code>w[0].hours</code> 的值 <strong><code>11</code></strong> 赋给 <code>b</code>，随后指针 <code>pt</code> 后移指向 <code>w[1]</code>。</li>
        <li><code>int c = (++pt)-&gt;hours;</code>：指针 <code>pt</code> 先从 <code>w[1]</code> 后移指向 <code>w[2]</code>，再读取 <code>w[2].hours</code> 的值 <strong><code>30</code></strong> 赋给 <code>c</code>。</li>
        <li>故第 1 行输出 <code>a=11, b=11, c=30</code>；第 2 行输出 <code>w: 11 20 30</code>。</li>
      </ol>`
    },
    {
      id: "c-lang-ch12-q5",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Website 12.3 & 12.4 · Pass by Value vs Pass by Pointer & Union Size",
      sourceTagZh: "网站 12.3–12.4 节 · 结构体按值/按指针传参对比与共用体大小计算",
      questionEn: String.raw`<p>(a) What is printed by the following program?</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct { int id; float gpa; } Student;

void tryUpdateVal(Student s) { s.gpa = 4.0f; }
void tryUpdatePtr(Student *s) { s-&gt;gpa += 0.5f; }

int main(void)
{
    Student st = { 101, 3.0f };
    tryUpdateVal(st);
    printf("After Val: %.1f\n", st.gpa);
    tryUpdatePtr(&amp;st);
    printf("After Ptr: %.1f\n", st.gpa);
    return 0;
}</pre>
      <p>(b) On a system where <code>sizeof(char) == 1</code>, <code>sizeof(int) == 4</code>, and <code>sizeof(double) == 8</code>, what lower bound can be guaranteed for <code>sizeof(union { char key; int num; double price; })</code>? Is 8 guaranteed?</p>`,
      questionZh: String.raw`<p>(a) 下列程序运行后输出的两行结果是什么？</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct { int id; float gpa; } Student;

void tryUpdateVal(Student s) { s.gpa = 4.0f; }
void tryUpdatePtr(Student *s) { s-&gt;gpa += 0.5f; }

int main(void)
{
    Student st = { 101, 3.0f };
    tryUpdateVal(st);
    printf("After Val: %.1f\n", st.gpa);
    tryUpdatePtr(&amp;st);
    printf("After Ptr: %.1f\n", st.gpa);
    return 0;
}</pre>
      <p>(b) 在 <code>sizeof(char) == 1</code>、<code>sizeof(int) == 4</code>、<code>sizeof(double) == 8</code> 的系统上，<code>sizeof(union { char key; int num; double price; })</code> 的大小至少为多少？是否保证恰为 8 字节？</p>`,
      hintEn: String.raw`In (a), <code>tryUpdateVal</code> modifies only its local copy of <code>st</code>. In (b), a union's size is determined by its largest member.`,
      hintZh: String.raw`(a) 中 <code>tryUpdateVal</code> 接收的是按值传递的副本；(b) 中共用体的大小由最大成员决定。`,
      answerShortEn: String.raw`(a) After Val: 3.0, After Ptr: 3.5; (b) At least 8 bytes; commonly 8, but padding is implementation-defined.`,
      answerShortZh: String.raw`(a) After Val: 3.0，After Ptr: 3.5；(b) 至少 8 字节，常见实现为 8，但不保证没有额外填充。`,
      solutionEn: String.raw`<p><strong>(a)</strong> <code>tryUpdateVal(st)</code> receives a copy of <code>st</code> by value, so setting <code>s.gpa = 4.0f</code> does not affect <code>st.gpa</code> in <code>main()</code> (prints <code>After Val: 3.0</code>). <code>tryUpdatePtr(&amp;st)</code> receives the address of <code>st</code> and modifies <code>st.gpa</code> through <code>s-&gt;gpa += 0.5f</code> (prints <code>After Ptr: 3.5</code>).</p>
      <p><strong>(b)</strong> The union must be large enough for its 8-byte double member, so its size is at least 8 bytes. Common ABIs give 8 here, but the member sizes alone do not rule out additional padding.</p>`,
      solutionZh: String.raw`<p><strong>(a)</strong> <code>tryUpdateVal(st)</code> 是按值传递，修改的只是局部副本 <code>s</code>，不影响 <code>main</code> 中的 <code>st.gpa</code>，故第一行输出 <code>After Val: 3.0</code>；<code>tryUpdatePtr(&amp;st)</code> 传递了结构体指针，通过 <code>s-&gt;gpa += 0.5f</code> 原地修改了 <code>st.gpa</code>，故第二行输出 <code>After Ptr: 3.5</code>。</p>
      <p><strong>(b)</strong> 共用体须容纳 8 字节的 double 成员，因此大小至少为 8 字节。常见 ABI 给出 8，但仅凭成员大小不能排除额外填充。</p>`
    },
    {
      id: "c-lang-ch12-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Website Section 12.2 · Sorting an Array of Structures by ID or Score",
      sourceTagZh: "网站 12.2 节思考题 · 对结构体数组按成绩降序排序",
      questionEn: String.raw`<p>Given <code>typedef struct { int id; char name[50]; float score; } Student;</code>, write a function <code>void sortByScoreDesc(Student arr[], int n)</code> that sorts an array of <code>n</code> <code>Student</code> structures in <strong>descending order of <code>score</code></strong>. Take advantage of C's memberwise structure assignment when swapping two records!</p>`,
      questionZh: String.raw`<p>设有结构体定义 <code>typedef struct { int id; char name[50]; float score; } Student;</code>。编写函数 <code>void sortByScoreDesc(Student arr[], int n)</code>，将包含 <code>n</code> 名学生的结构体数组按成绩 <code>score</code> <strong>从高到低（降序）排序</strong>（利用结构体整体赋值交换两条记录）。</p>`,
      hintEn: String.raw`Compare <code>arr[j].score &gt; arr[i].score</code> (or bubble sort adjacent pairs), and swap the entire struct variables: <code>Student temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;</code>.`,
      hintZh: String.raw`比较两个元素的成员 <code>arr[j].score &gt; arr[i].score</code>，一旦需要交换，直接声明临时结构体变量 <code>Student temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;</code> 即可把学号、姓名和成绩整条记录一起互换！`,
      answerShortEn: String.raw`Compare .score fields and swap entire Student structs using a temporary Student variable.`,
      answerShortZh: String.raw`比较 .score 成员大小，并用 Student 临时变量整体交换结构体元素。`,
      solutionEn: String.raw`<pre class="code-snippet">typedef struct {
    int   id;
    char  name[50];
    float score;
} Student;

void sortByScoreDesc(Student arr[], int n)
{
    for (int i = 0; i &lt; n - 1; i++) {
        for (int j = i + 1; j &lt; n; j++) {
            if (arr[j].score &gt; arr[i].score) {
                Student temp = arr[i];
                arr[i]       = arr[j];
                arr[j]       = temp;
            }
        }
    }
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">typedef struct {
    int   id;
    char  name[50];
    float score;
} Student;

void sortByScoreDesc(Student arr[], int n)
{
    for (int i = 0; i &lt; n - 1; i++) {
        for (int j = i + 1; j &lt; n; j++) {
            /* 注意比较时必须访问数值成员 .score，交换时则直接整体交换结构体元素！ */
            if (arr[j].score &gt; arr[i].score) {
                Student temp = arr[i];
                arr[i]       = arr[j];
                arr[j]       = temp;
            }
        }
    }
}</pre>`
    },
    {
      id: "c-lang-ch12-q7",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "PPT Section 12.3 · Returning a Structure from a Function",
      sourceTagZh: "12.3 节核心编程 · 编写返回结构体的函数（复数/二维向量加法或日期步进）",
      questionEn: String.raw`<p>Define a structure <code>typedef struct { double x; double y; } Point;</code>. Write two functions: (1) <code>Point midpoint(Point a, Point b)</code> that computes and <strong>returns by value</strong> a <code>Point</code> representing the midpoint $\left(\frac{a.x + b.x}{2}, \frac{a.y + b.y}{2}\right)$, and (2) <code>void translate(Point *p, double dx, double dy)</code> that shifts point <code>*p</code> in-place via a structure pointer.</p>`,
      questionZh: String.raw`<p>定义平面坐标结构体 <code>typedef struct { double x; double y; } Point;</code>。编写两个函数：① <code>Point midpoint(Point a, Point b)</code>，计算并<strong>按值返回</strong>两点连线的中点坐标结构体 $\left(\frac{a.x + b.x}{2}, \frac{a.y + b.y}{2}\right)$；② <code>void translate(Point *p, double dx, double dy)</code>，通过结构体指针原地将点 <code>*p</code> 平移 $(dx, dy)$。</p>`,
      hintEn: String.raw`In <code>midpoint</code>, declare a local <code>Point mid;</code>, populate <code>mid.x</code> and <code>mid.y</code>, and <code>return mid;</code>. In <code>translate</code>, use <code>p-&gt;x += dx; p-&gt;y += dy;</code>.`,
      hintZh: String.raw`在 <code>midpoint</code> 中定义局部结构体变量 <code>Point mid;</code> 赋值后直接 <code>return mid;</code>；在 <code>translate</code> 中用箭头运算符 <code>p-&gt;x += dx; p-&gt;y += dy;</code>。`,
      answerShortEn: String.raw`midpoint returns a local Point struct by value; translate mutates p->x and p->y via pointer.`,
      answerShortZh: String.raw`midpoint 按值返回局部构造的 Point 结构体；translate 通过 p->x 和 p->y 原地修改坐标。`,
      solutionEn: String.raw`<pre class="code-snippet">typedef struct {
    double x;
    double y;
} Point;

Point midpoint(Point a, Point b)
{
    Point mid;
    mid.x = (a.x + b.x) / 2.0;
    mid.y = (a.y + b.y) / 2.0;
    return mid;
}

void translate(Point *p, double dx, double dy)
{
    p-&gt;x += dx;
    p-&gt;y += dy;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">typedef struct {
    double x;
    double y;
} Point;

/* 按值传参并按值返回一个新的结构体副本（非常适合像 Point 这样的小型结构体） */
Point midpoint(Point a, Point b)
{
    Point mid;
    mid.x = (a.x + b.x) / 2.0;
    mid.y = (a.y + b.y) / 2.0;
    return mid;
}

/* 按指针传参：通过 -> 运算符直接原地修改主调函数中的结构体变量 */
void translate(Point *p, double dx, double dy)
{
    p-&gt;x += dx;
    p-&gt;y += dy;
}</pre>`
    },
    {
      id: "c-lang-ch12-q8",
      type: "code",
      difficulty: "hard",
      sourceTagEn: "PPT Slides 133–144 & Website 12.4 · Implementing and Printing a Tagged Union",
      sourceTagZh: "PPT Slides 133–144 & 网站 12.4 思考题 · 带类型标签的共用体 (Tagged Union) 实现",
      questionEn: String.raw`<p>Answer the Guiding Thinking Question from Section 12.4 and PPT Slides 133–144: Define a <strong>tagged union</strong> structure <code>Variant</code> that contains a type tag <code>char uType</code> (<code>'c'</code> for <code>char</code>, <code>'i'</code> for <code>int</code>, <code>'d'</code> for <code>double</code>) and a union <code>val</code> with members <code>char key; int num; double price;</code>. Write a function <code>void printVariant(const Variant *v)</code> that uses a <code>switch(v-&gt;uType)</code> statement to safely print whichever member is currently active.</p>`,
      questionZh: String.raw`<p>解答网站 12.4 节思考题与课堂 PPT（Slides 133–144）：定义一个<strong>带类型标签的共用体（Tagged Union）</strong>结构体 <code>Variant</code>，内含类型标志字符 <code>char uType</code>（<code>'c'</code> 代表字符，<code>'i'</code> 代表整数，<code>'d'</code> 代表双精度浮点数）以及共用体成员 <code>val</code>（含 <code>char key; int num; double price;</code>）。编写函数 <code>void printVariant(const Variant *v)</code>，通过 <code>switch (v-&gt;uType)</code> 安全地打印当前活动的成员。</p>`,
      hintEn: String.raw`Inside <code>printVariant(const Variant *v)</code>, access the tag as <code>v-&gt;uType</code> and the union members as <code>v-&gt;val.key</code>, <code>v-&gt;val.num</code>, and <code>v-&gt;val.price</code>.`,
      hintZh: String.raw`在 <code>printVariant</code> 中，用 <code>v-&gt;uType</code> 访问外层结构体指针的标签，用 <code>v-&gt;val.key</code>、<code>v-&gt;val.num</code>、<code>v-&gt;val.price</code> 访问内嵌共用体的对应成员。`,
      answerShortEn: String.raw`Combine char uType and union val inside typedef struct Variant, then switch on v->uType.`,
      answerShortZh: String.raw`将类型标签 uType 与共用体 val 封装在同一结构体中，并用 switch(v->uType) 分支读取对应成员。`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct {
    char uType; /* 'c' = char, 'i' = int, 'd' = double */
    union {
        char   key;
        int    num;
        double price;
    } val;
} Variant;

void printVariant(const Variant *v)
{
    switch (v-&gt;uType) {
        case 'c':
            printf("Char: %c\n", v-&gt;val.key);
            break;
        case 'i':
            printf("Int: %d\n", v-&gt;val.num);
            break;
        case 'd':
            printf("Double: %.2f\n", v-&gt;val.price);
            break;
        default:
            printf("Invalid type: %c\n", v-&gt;uType);
            break;
    }
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

typedef struct {
    char uType; /* 类型标签：'c' 表示字符，'i' 表示整数，'d' 表示双精度浮点数 */
    union {
        char   key;
        int    num;
        double price;
    } val;
} Variant;

void printVariant(const Variant *v)
{
    switch (v-&gt;uType) {
        case 'c':
            printf("Char: %c\n", v-&gt;val.key);
            break;
        case 'i':
            printf("Int: %d\n", v-&gt;val.num);
            break;
        case 'd':
            printf("Double: %.2f\n", v-&gt;val.price);
            break;
        default:
            printf("Invalid type: %c\n", v-&gt;uType);
            break;
    }
}</pre>`
    }
  ]
};

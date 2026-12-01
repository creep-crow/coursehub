/* ============================================================================
 * Course manifest — COMP-C: C 语言程序设计 (C Programming · ANSI C 4th Ed.)
 *
 * Structured as a 15-chapter ANSI C curriculum,
 * enriched with C Programming Lecture Slides (Ch01–Ch15), Lab Sheets (01–14), 16 Mini Projects,
 * and Gary J. Bronson's "A First Book of ANSI C, Fourth Edition".
 * ========================================================================== */
CourseHub.defineCourse({
  id: "c-lang",
  schemaVersion: 1,
  status: "active",

  meta: {
    code: "COMP-C",
    icon: "C",
    titleZh: "C 语言程序设计（ANSI C 第四版）",
    titleEn: "C Programming · First Book of ANSI C (4th Ed.)",
    descZh: "以 15 章渐进式体系为大纲，深度融合课堂讲义（Ch01–15）、14 套实验指导书（Lab 01–14）及《A First Book of ANSI C, 4th Edition》教材精粹与 16 个分级实战项目。",
    descEn: "Complete 15-chapter ANSI C learning path integrating lecture notes, Lab Sheets 01–14, 16 hands-on Mini Projects, and Gary J. Bronson's textbook.",
    institution: "",
    lecturer: "",
    term: "2026–2027",
    tags: ["ANSI C", "15 Chapters", "Labs 01–14", "16 Projects", "Bilingual"]
  },

  brand: {
    badge: "C",
    titleZh: "C 语言程序设计双语学习站 · ANSI C Hub",
    subtitle: "First Book of ANSI C (4th Ed.) · Ch 01–15 PPT Notes · Lab Sheets 01–14 & 16 Mini Projects"
  },

  searchPlaceholder: "搜索 C 语法 / 库函数 / 指针 / 实验题 (e.g. scanf, pointer, malloc, struct, Lab 07)...",

  chapters: [
    /* Part 1 · Fundamentals */
    { key: "ch1",  icon: "01", navZh: "第 1 章：计算机编程导论",         navEn: "Ch 1: Intro to Computer Programming (Part 1)" },
    { key: "ch2",  icon: "02", navZh: "第 2 章：C 语言入门与数据类型",     navEn: "Ch 2: Getting Started in C (Part 1)" },
    { key: "ch3",  icon: "03", navZh: "第 3 章：运算处理与交互式输入",     navEn: "Ch 3: Processing & Interactive Input (Part 1)" },
    /* Part 2 · Flow of Control */
    { key: "ch4",  icon: "04", navZh: "第 4 章：选择结构 (if / switch)",   navEn: "Ch 4: Selection Statements (Part 2)" },
    { key: "ch5",  icon: "05", navZh: "第 5 章：循环结构 (while / for)",   navEn: "Ch 5: Repetition & Loops (Part 2)" },
    { key: "ch6",  icon: "06", navZh: "第 6 章：函数模块化编程（上）",     navEn: "Ch 6: Modularity Using Functions I (Part 2)" },
    { key: "ch7",  icon: "07", navZh: "第 7 章：函数模块化（下：地址与递归）", navEn: "Ch 7: Functions II: Scope, Pointers & Recursion" },
    /* Part 3 · Completing the Basics */
    { key: "ch8",  icon: "08", navZh: "第 8 章：一维与二维数组",           navEn: "Ch 8: Arrays (1D & 2D) (Part 3)" },
    { key: "ch9",  icon: "09", navZh: "第 9 章：字符数组与字符串处理",     navEn: "Ch 9: Character Strings (Part 3)" },
    { key: "ch10", icon: "10", navZh: "第 10 章：数据文件与流操作",        navEn: "Ch 10: Data Files & File Streams (Part 3)" },
    /* Part 4 · Additional Topics */
    { key: "ch11", icon: "11", navZh: "第 11 章：数组、内存地址与指针",    navEn: "Ch 11: Arrays, Addresses & Pointers (Part 4)" },
    { key: "ch12", icon: "12", navZh: "第 12 章：结构体与共用体",          navEn: "Ch 12: Structures & Unions (Part 4)" },
    { key: "ch13", icon: "13", navZh: "第 13 章：动态内存与链表/栈/队列",  navEn: "Ch 13: Dynamic Data Structures (Part 4)" },
    { key: "ch14", icon: "14", navZh: "第 14 章：位运算、宏与命令行参数",  navEn: "Ch 14: Bitwise Ops, Macros & CLI Args (Part 4)" },
    { key: "ch15", icon: "15", navZh: "第 15 章：从 C 迈向 C++ 面向对象",  navEn: "Ch 15: A Brief Introduction to C++ (Part 4)" }
  ],

  scripts: [
    "chapters/ch01.js",
    "chapters/ch02.js",
    "chapters/ch03.js",
    "chapters/ch04.js",
    "chapters/ch05.js",
    "chapters/ch06.js",
    "chapters/ch07.js",
    "chapters/ch08.js",
    "chapters/ch09.js",
    "chapters/ch10.js",
    "chapters/ch11.js",
    "chapters/ch12.js",
    "chapters/ch13.js",
    "chapters/ch14.js",
    "chapters/ch15.js",
    "graph.js",
    "past_exams.js",
    "labs.js",
    "misconceptions.js",
    "exam_blueprint.js"
  ],

  nav: {
    overviewGroup: "课程总览与实战中心 · Overview & Archive",
    overviewZh: "C 语言大纲与常见易错雷达",
    overviewEn: "Syllabus & Common Pitfalls",
    practiceZh: "15 章分类编程与自测题库",
    practiceEn: "All Chapters Practice & Code Bank",
    pastExamsZh: "实验指导书 (Lab 01–14) 与 16 大项目全解",
    pastExamsEn: "Lab Sheets (01–14) & 16 Mini Projects",
    labsGroup: "C 语言交互式沙盒 · Interactive C Labs",
    labsZh: "C 语言内存与算法交互实验室",
    labsEn: "Interactive C Memory & Code Sandbox",
    chaptersGroup: "四大模块 15 章精讲 · Chapters (Ch 1–15)"
  },

  overview: {
    tags: [
      "4 大模块 · 15 章渐进大纲",
      "Ch01–Ch15 课堂程序精析",
      "Lab Sheets 01–14 实验全解",
      "A First Book of ANSI C (4th Ed.)"
    ],
    weightTag: "4 大模块 · 15 章精讲 · 14 套实验 + 16 个综合项目",
    title: "C 语言程序设计（ANSI C 第四版）· 大纲 + PPT + 教材 + 实验全解",
    conventionsZh:
      "本课程示例以 C99 及以上为主要编译基线（使用 long long、snprintf、for 内声明等语法）；第 15 章的 override 等示例需 C++11 及以上。“ANSI C 第四版”仅指教材版本与章节体系，不表示所有示例均符合 C89/C90。类型大小与 ASCII 数值示例应按注明的平台假设理解。",
    intro:
      "本课程按四大模块（Part 1 基础篇 Ch 1–3、Part 2 控制流与模块化 Ch 4–7、Part 3 进阶基础 Ch 8–10、Part 4 高级专题 Ch 11–15）组织知识骨架，逐节融合课堂标准程序案例（Program 1.1–14.3）、教材《A First Book of ANSI C, Fourth Edition》(Gary J. Bronson) 的底层原理解析与常见编程/编译错误总结（Common Programming & Compiler Errors），并完整收录全部 14 份实验指导书（Lab Sheet 01–14）的课后拓展题（More Practice）以及 16 个分级实战项目（Mini Projects 1.1–4.4）。 示例以 C99 及以上为主要编译基线（使用 long long、snprintf、for 内声明等语法），第 15 章的 override 等示例需 C++11 及以上；“ANSI C 第四版”指教材版本与章节体系，不表示所有示例均符合 C89/C90。类型大小与 ASCII 数值示例应按注明的平台假设理解。",
    habitsTitle: "C 语言考试与实验四大核心高频失分陷阱（必读 · Top C Programming Pitfalls）",
    habitsEn: String.raw`<ul>
      <li><strong>Pitfall 1: Integer Division Truncation &amp; Operator Precedence:</strong> In C, dividing two integers ALWAYS truncates the fractional part toward zero (<code>5 / 9 == 0</code>, <code>15 / 4 == 3</code>). Always write <code>5.0 / 9.0</code> or cast with <code>(double)sum / count</code>! Also beware prefix vs. postfix increment (<code>++n</code> vs <code>n++</code>) and compound assignments (<code>a *= b + 1</code> means <code>a = a * (b + 1)</code>).</li>
      <li><strong>Pitfall 2: <code>scanf</code> Address Operator <code>&amp;</code> &amp; The Phantom Newline:</strong> Scalar variables in <code>scanf("%d %f", &amp;n, &amp;x)</code> MUST have <code>&amp;</code>, whereas array/string names (<code>scanf("%s", str)</code>) already decay to addresses! When reading a character after a number, the leftover <code>'\n'</code> in the input buffer is consumed by <code>%c</code>—always add a leading space <code>scanf(" %c", &amp;ch)</code> (as highlighted in Lab 05 &amp; PPT Ch03!).</li>
      <li><strong>Pitfall 3: Selection &amp; Loop Control Traps (<code>=</code> vs <code>==</code>, Missing <code>break</code>, Off-by-One):</strong> Writing <code>if (x = 5)</code> assigns <code>5</code> to <code>x</code> and always evaluates to true (non-zero)! Accidental semicolons after headers (<code>if (x &gt; 0);</code> or <code>while (i &lt; 10);</code>) create empty bodies. In <code>switch</code>, omitting <code>break</code> causes fall-through to subsequent cases.</li>
      <li><strong>Pitfall 4: Arrays, Strings <code>'\0'</code>, Pointers &amp; Dynamic Memory (<code>malloc</code>/<code>free</code>):</strong> An array of size $N$ has valid indices $0$ to $N-1$ (<code>a[N]</code> is out-of-bounds!). A C string requires <strong>1 extra byte</strong> for the null terminator <code>'\0'</code> (<code>char s[6] = "Hello";</code>). Arrays are array objects that usually convert to pointers; they are not modifiable lvalues (<code>a++</code> is illegal!). Every <code>malloc</code>/<code>calloc</code>/<code>realloc</code> must check for <code>NULL</code> and be paired with <code>free()</code>.</li>
    </ul>`,
    habitsZh: String.raw`<ul>
      <li><strong>陷阱一：整数除法截断与运算符优先级：</strong>在 C 语言中，两个整数相除<strong>无条件截断小数部分</strong>（如温度转换公式写成 <code>5 / 9 * (f - 32)</code> 结果恒为 <code>0</code>！必须写成 <code>5.0 / 9.0</code> 或使用强制类型转换 <code>(double)sum / count</code>）。同时注意前置与后置自增（<code>++n</code> 先加再用 vs <code>n++</code> 先用再加）及复合赋值右结合性。</li>
      <li><strong>陷阱二：<code>scanf</code> 取地址符 <code>&amp;</code> 遗漏与“幽灵换行符（Phantom Newline）”：</strong>普通变量调用 <code>scanf("%d", &amp;n)</code> 绝不能漏写 <code>&amp;</code>（否则触发段错误崩溃），而字符数组名本身就是首地址，写 <code>scanf("%s", str)</code> 时不加 <code>&amp;</code>。连续输入数字后再读字符时，缓冲区残留的回车符会被 <code>%c</code> 误读——必须在 <code>%c</code> 前加空格写成 <code>scanf(" %c", &amp;ch)</code>（Lab 05 与 PPT 第 3 章重点强调！）。</li>
      <li><strong>陷阱三：分支与循环控制经典 Bug（<code>=</code> 与 <code>==</code>、漏写 <code>break</code>、多写分号）：</strong>在条件中误写赋值 <code>if (status = 1)</code> 会将 1 赋给变量并恒为真；在 <code>if (...)</code> 或 <code>for (...);</code> 后多写分号会导致空语句体；<code>switch</code> 分支漏写 <code>break</code> 会发生穿透（Fall-through）。</li>
      <li><strong>陷阱四：数组越界、字符串尾零 <code>'\0'</code>、数组退化与动态内存泄漏：</strong>长 $N$ 的数组合法下标仅限 $0 \sim N-1$；存储长 $L$ 的字符串必须至少声明 $L+1$ 字节以容纳结尾标志 <code>'\0'</code>；数组是<strong>数组类型的对象，在多数表达式中转换为首元素指针，但不是可修改左值</strong>，不能做自增 <code>arr++</code>；每次 <code>malloc</code>/<code>calloc</code> 必须检查返回值是否为 <code>NULL</code>，用毕必须 <code>free</code> 并防止野指针。</li>
    </ul>`
  },

  lectureExercisesIntro:
    "以下汇总本章的引导思考题（Guiding Thinking Questions）、课堂 PPT 经典程序案例剖析（Program Walkthroughs & Case Studies）以及教材《A First Book of ANSI C, 4th Edition》中的核心留白问答与错误诊断，全部配备中英双语详解与可运行标准代码。",

  sources: []
});

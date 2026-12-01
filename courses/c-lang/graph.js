/* ============================================================================
 * C-LANG Course Dependency Graph — verified premise-to-conclusion hyperedges
 *
 * Conventions:
 *   - Node IDs match CourseHub concept cards:
 *       c-lang:<chapterKey>:<CourseHub.fingerprint(type + "|" + labelEn)>
 *   - All 107 concepts across ch1..ch15 are covered; labels and sectionIds are
 *     copied verbatim from courses/c-lang/chapters/ch01.js .. ch15.js.
 *   - Nodes store NO learner state (no held / repair / edge / visited / mastery / status).
 *   - Every directed hyperedge { premises, conclusion, ref } captures a genuine
 *     C/C++ language-mechanism or curriculum-derivation prerequisite (never
 *     mechanical sequential chaining within a section).
 *   - Chapter 15 covers C++ transition material (ch15.ppt; Bronson Ch 15) with
 *     course C++11 extensions (override) in Sec 15.3.
 * ========================================================================== */
(function () {
  "use strict";

  CourseHub.data("c-lang").graph = {
    "version": 1,
    "nodes": [
      {
        "id": "c-lang:ch1:dfa807c7",
        "chapter": "ch1",
        "sectionId": "1.1",
        "ref": "ch1 Sec 1.1; Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1 (Sec 1.1)",
        "labelZh": "核心概念 1.1 —— 历史里程碑：ENIAC、EDSAC 与硬件三代演进",
        "labelEn": "Concept 1.1 — Milestones: ENIAC, EDSAC & Semiconductor Evolution"
      },
      {
        "id": "c-lang:ch1:3be92b9b",
        "chapter": "ch1",
        "sectionId": "1.1",
        "ref": "ch1 Sec 1.1; Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1 (Sec 1.1–1.2)",
        "labelZh": "核心概念 1.2 —— 位、字节、字符编码与计算机硬件五大部件",
        "labelEn": "Concept 1.2 — Bits, Bytes, Character Codes & The Five Hardware Units"
      },
      {
        "id": "c-lang:ch1:96151b14",
        "chapter": "ch1",
        "sectionId": "1.2",
        "ref": "ch1 Sec 1.2; Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1 (Sec 1.2)",
        "labelZh": "核心概念 1.3 —— 机器语言（操作码 + 操作数）与汇编语言助记符",
        "labelEn": "Concept 1.3 — Machine Language (Opcode + Operands) vs Assembly Language"
      },
      {
        "id": "c-lang:ch1:c44a9359",
        "chapter": "ch1",
        "sectionId": "1.2",
        "ref": "ch1 Sec 1.2; Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1 (Sec 1.2)",
        "labelZh": "核心概念 1.4 —— 高级语言翻译机制：编译器、目标程序、链接器与解释器",
        "labelEn": "Concept 1.4 — High-Level Languages: Compiler, Object Program, Linker & Interpreter"
      },
      {
        "id": "c-lang:ch1:a991fa82",
        "chapter": "ch1",
        "sectionId": "1.3",
        "ref": "ch1 Sec 1.3; Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1 (Sec 1.2–1.3)",
        "labelZh": "核心概念 1.5 —— 应用软件、系统软件、ROM 引导加载程序与操作系统",
        "labelEn": "Concept 1.5 — Application Software, System Software, ROM Bootstrap Loader & OS"
      },
      {
        "id": "c-lang:ch1:abfa2476",
        "chapter": "ch1",
        "sectionId": "1.4",
        "ref": "ch1 Sec 1.4; Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1 (Sec 1.3)",
        "labelZh": "核心概念 1.6 —— C 语言三位先驱、ANSI C 标准与 C++ 的演进",
        "labelEn": "Concept 1.6 — Origins of C, ANSI C Standard & C++"
      },
      {
        "id": "c-lang:ch1:63f3e995",
        "chapter": "ch1",
        "sectionId": "1.5",
        "ref": "ch1 Sec 1.5; Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1 (Sec 1.4)",
        "labelZh": "核心概念 1.7 —— 软件开发四大阶段（Phase I–IV）与开发四步曲（Step 1–4）",
        "labelEn": "Concept 1.7 — The Four Phases of Software Development & Four Steps of Phase II"
      },
      {
        "id": "c-lang:ch1:31d23cc1",
        "chapter": "ch1",
        "sectionId": "1.5",
        "ref": "ch1 Sec 1.5; Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1 (Sec 1.4)",
        "labelZh": "核心概念 1.8 —— 构造任何程序的四大基本控制结构",
        "labelEn": "Concept 1.8 — The Four Fundamental Control Structures"
      },
      {
        "id": "c-lang:ch1:c55d12e7",
        "chapter": "ch1",
        "sectionId": "1.6",
        "ref": "ch1 Sec 1.6; Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1 (Sec 1.4)",
        "labelZh": "核心概念 1.9 —— 每个问题解决方案的六份必备文档",
        "labelEn": "Concept 1.9 — The Six Required Documents (Phase III Documentation)"
      },
      {
        "id": "c-lang:ch1:dd8307f1",
        "chapter": "ch1",
        "sectionId": "1.6",
        "ref": "ch1 Sec 1.6 (1.7 Backup Strategy); Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1",
        "labelZh": "核心概念 1.10 —— 备份策略（Backup Strategy）",
        "labelEn": "Concept 1.10 — Professional Backup Strategy"
      },
      {
        "id": "c-lang:ch1:63864825",
        "chapter": "ch1",
        "sectionId": "1.8",
        "ref": "ch1 Sec 1.8 (Program 1.1); Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1",
        "labelZh": "核心概念 1.11 —— 完整案例研究：计算半径为 2 英寸的圆周长（Program 1.1）",
        "labelEn": "Concept 1.11 — Case Study: Circumference of a Circle (Program 1.1)"
      },
      {
        "id": "c-lang:ch1:9334f3cd",
        "chapter": "ch1",
        "sectionId": "1.8",
        "ref": "ch1 Sec 1.8 (1.9 Algorithms); Ch01.ppt; Bronson ANSI C 4th Ed. Ch 1",
        "labelZh": "核心概念 1.12 —— 算法三要素、伪代码、公式、流程图与第一章常见编程错误",
        "labelEn": "Concept 1.12 — Algorithms, Pseudocode, Formulas, Flowcharts & Common Errors"
      },
      {
        "id": "c-lang:ch2:23100470",
        "chapter": "ch2",
        "sectionId": "2.1",
        "ref": "ch2 Sec 2.1; Ch02.ppt (Slides 138–140); Bronson ANSI C 4th Ed. Ch 2 (Sec 2.1)",
        "labelZh": "核心概念 2.1 —— 标识符的三大分类与合法命名铁律",
        "labelEn": "Concept 2.1 — Three Types of Identifiers & Naming Rules"
      },
      {
        "id": "c-lang:ch2:e13c2dcd",
        "chapter": "ch2",
        "sectionId": "2.1",
        "ref": "ch2 Sec 2.1; Ch02.ppt; Lab_01.pdf; Bronson ANSI C 4th Ed. Ch 2 (Sec 2.1)",
        "labelZh": "核心概念 2.2 —— main() 驱动函数、#include 预处理、缩进风格与注释禁嵌规则",
        "labelEn": "Concept 2.2 — Structure of main(), Preprocessor #include, Indentation & Comments"
      },
      {
        "id": "c-lang:ch2:574c840a",
        "chapter": "ch2",
        "sectionId": "2.2",
        "ref": "ch2 Sec 2.2 (2.3 Escape Sequences, Programs 2.1–2.3); Ch02.ppt; Lab_01.pdf; Bronson ANSI C 4th Ed. Ch 2 (Sec 2.2–2.3)",
        "labelZh": "核心概念 2.3 —— printf() 函数、字符串、语法与常用转义字符（Program 2.1–2.3）",
        "labelEn": "Concept 2.3 — printf(), Strings, Syntax & Escape Sequences (Programs 2.1–2.3)"
      },
      {
        "id": "c-lang:ch2:0738a7a4",
        "chapter": "ch2",
        "sectionId": "2.4",
        "ref": "ch2 Sec 2.4 (Programs 2.4–2.6); Ch02.ppt (Slides 438–440); Lab_02.pdf; Bronson ANSI C 4th Ed. Ch 2 (Sec 2.4)",
        "labelZh": "核心概念 2.4 —— 基本数据类型、字面常量后缀与转换控制序列（Program 2.4–2.6）",
        "labelEn": "Concept 2.4 — Primitive Data Types, Literals & Conversion Specifiers (Programs 2.4–2.6)"
      },
      {
        "id": "c-lang:ch2:3ef268ec",
        "chapter": "ch2",
        "sectionId": "2.4",
        "ref": "ch2 Sec 2.4; Ch02.ppt (Slide 621); Bronson ANSI C 4th Ed. Ch 2 (Sec 2.4)",
        "labelZh": "核心概念 2.5 —— 算术运算符、混合模式规则、整除与取模、优先级与结合性",
        "labelEn": "Concept 2.5 — Arithmetic Operators, Mixed-Mode Rules, Integer Division & Precedence"
      },
      {
        "id": "c-lang:ch2:73ed82ac",
        "chapter": "ch2",
        "sectionId": "2.5",
        "ref": "ch2 Sec 2.5 (Programs 2.7–2.8); Ch02.ppt (Slides 724–736); Bronson ANSI C 4th Ed. Ch 2 (Sec 2.5)",
        "labelZh": "核心概念 2.6 —— 变量声明、分组声明、初始化与 Program 2.7–2.8",
        "labelEn": "Concept 2.6 — Variable Declarations, Initialization & Programs 2.7–2.8"
      },
      {
        "id": "c-lang:ch2:56656ad3",
        "chapter": "ch2",
        "sectionId": "2.5",
        "ref": "ch2 Sec 2.5 (Case Study); Ch02.ppt; Bronson ANSI C 4th Ed. Ch 2 (Sec 2.5)",
        "labelZh": "核心概念 2.7 —— 案例研究：华氏温度转摄氏温度与 5/9 整除陷阱",
        "labelEn": "Concept 2.7 — Case Study: Temperature Conversion (Fahrenheit to Celsius)"
      },
      {
        "id": "c-lang:ch2:093f9cd4",
        "chapter": "ch2",
        "sectionId": "2.6",
        "ref": "ch2 Sec 2.6 (Programs 2.12–2.13); Ch02.ppt; Bronson ANSI C 4th Ed. Ch 2 (Sec 2.6)",
        "labelZh": "核心概念 2.8 —— sizeof 字节长度运算符与 & 取地址运算符（Program 2.12–2.13）",
        "labelEn": "Concept 2.8 — The sizeof Operator & the Address Operator & (Programs 2.12–2.13)"
      },
      {
        "id": "c-lang:ch2:a30cc54f",
        "chapter": "ch2",
        "sectionId": "2.6",
        "ref": "ch2 Sec 2.6; Ch02.ppt (Slides 803–830); Bronson ANSI C 4th Ed. Ch 2 (Sec 2.7)",
        "labelZh": "核心概念 2.9 —— 第二章常见编程与编译错误汇总（PPT Slides 803–830）",
        "labelEn": "Concept 2.9 — Chapter 2 Common Programming & Compiler Errors"
      },
      {
        "id": "c-lang:ch3:c6bbbfea",
        "chapter": "ch3",
        "sectionId": "3.1",
        "ref": "ch3 Sec 3.1 (Program 3.1); Ch03.ppt; Bronson ANSI C 4th Ed. Ch 3 (Sec 3.1)",
        "labelZh": "核心概念 3.1 —— 赋值语法、顺序执行与从右向左结合性（Program 3.1）",
        "labelEn": "Concept 3.1 — Assignment Syntax, Sequential Execution & Right-to-Left Associativity (Program 3.1)"
      },
      {
        "id": "c-lang:ch3:4b478382",
        "chapter": "ch3",
        "sectionId": "3.1",
        "ref": "ch3 Sec 3.1 (Program 3.2); Ch03.ppt (Slides 239–242); Bronson ANSI C 4th Ed. Ch 3 (Sec 3.1)",
        "labelZh": "核心概念 3.2 —— 隐式类型转换、显式强制类型转换 (Cast) 与复合赋值运算符",
        "labelEn": "Concept 3.2 — Implicit Type Conversions, Explicit Casts (dataType) & Compound Assignments"
      },
      {
        "id": "c-lang:ch3:ec2fc9aa",
        "chapter": "ch3",
        "sectionId": "3.2",
        "ref": "ch3 Sec 3.2 (Program 3.3); Ch03.ppt; Bronson ANSI C 4th Ed. Ch 3 (Sec 3.2)",
        "labelZh": "核心概念 3.3 —— 累加语句（Accumulating）与计数语句（Counting）（Program 3.3）",
        "labelEn": "Concept 3.3 — Accumulating Statements vs Counting Statements (Program 3.3)"
      },
      {
        "id": "c-lang:ch3:9fcac34d",
        "chapter": "ch3",
        "sectionId": "3.2",
        "ref": "ch3 Sec 3.2 (3.3 Increment/Decrement, Programs 3.4–3.5); Ch03.ppt; Bronson ANSI C 4th Ed. Ch 3 (Sec 3.3)",
        "labelZh": "核心概念 3.4 —— 前缀（++n / --n）与后缀（n++ / n--）自增自减运算符精析",
        "labelEn": "Concept 3.4 — Prefix (++n / --n) vs Postfix (n++ / n--) Operators (Programs 3.4–3.5)"
      },
      {
        "id": "c-lang:ch3:a0ddaa2a",
        "chapter": "ch3",
        "sectionId": "3.4",
        "ref": "ch3 Sec 3.4 (Program 3.9); Ch03.ppt (Slides 738–769); Bronson ANSI C 4th Ed. Ch 3 (Sec 3.4)",
        "labelZh": "核心概念 3.5 —— scanf() 工作机制：提示语、取地址符 &、double 必用 %lf 与多数据扫描",
        "labelEn": "Concept 3.5 — How scanf() Works: Prompts, Address Operator &, %lf for double & Mixed Scanning"
      },
      {
        "id": "c-lang:ch3:64ffc4fa",
        "chapter": "ch3",
        "sectionId": "3.4",
        "ref": "ch3 Sec 3.4 (Programs 3.10–3.12); Ch03.ppt; Lab_02.pdf; Lab_05.pdf (leading-space %c); Bronson ANSI C 4th Ed. Ch 3 (Sec 3.4)",
        "labelZh": "核心概念 3.6 —— 幽灵换行符陷阱（Program 3.10–3.11）与用户输入验证（Program 3.12）",
        "labelEn": "Concept 3.6 — Caution: The Phantom Newline Character (Programs 3.10–3.11) & Input Validation (Program 3.12)"
      },
      {
        "id": "c-lang:ch3:f6059ddd",
        "chapter": "ch3",
        "sectionId": "3.5",
        "ref": "ch3 Sec 3.5; Ch03.ppt (Slides 526, 538); Lab_03.pdf; Bronson ANSI C 4th Ed. Ch 3 (Sec 3.2/3.5)",
        "labelZh": "核心概念 3.7 —— 常用 <math.h> 数学函数表与复合表达式求值",
        "labelEn": "Concept 3.7 — Standard <math.h> Functions & Step-by-Step Evaluation"
      },
      {
        "id": "c-lang:ch3:64178362",
        "chapter": "ch3",
        "sectionId": "3.6",
        "ref": "ch3 Sec 3.6 (Programs 3.13–3.14); Ch03.ppt (Slide 975); Bronson ANSI C 4th Ed. Ch 3 (Sec 3.6)",
        "labelZh": "核心概念 3.8 —— 域宽说明符（%w.pf）与格式修饰符（-、+、#、0）（Program 3.13–3.14）",
        "labelEn": "Concept 3.8 — Field Width Specifiers (%w.pf) & Format Modifiers (-, +, #, 0) (Programs 3.13–3.14)"
      },
      {
        "id": "c-lang:ch3:4f239536",
        "chapter": "ch3",
        "sectionId": "3.6",
        "ref": "ch3 Sec 3.6 (Programs 3.15–3.16); Ch03.ppt (Slides 1050–1068); Bronson ANSI C 4th Ed. Ch 3 (Sec 3.6)",
        "labelZh": "核心概念 3.9 —— 八进制（0 开头）与十六进制（0x 开头）整型常量及 # 修饰符（Program 3.15–3.16）",
        "labelEn": "Concept 3.9 — Octal (0...) & Hexadecimal (0x...) Constants and the # Modifier (Programs 3.15–3.16)"
      },
      {
        "id": "c-lang:ch3:fdf2d0fd",
        "chapter": "ch3",
        "sectionId": "3.7",
        "ref": "ch3 Sec 3.7 (Program 3.18); Ch03.ppt (Slides 1226–1277); Bronson ANSI C 4th Ed. Ch 3 (Sec 3.7)",
        "labelZh": "核心概念 3.10 —— #define 符号常量（具名常量）与销售税程序 Program 3.18",
        "labelEn": "Concept 3.10 — #define Equivalence Statements & Sales Tax Program 3.18"
      },
      {
        "id": "c-lang:ch4:6d0aceb8",
        "chapter": "ch4",
        "sectionId": "4.1",
        "ref": "ch4 Sec 4.1; Ch04.ppt (Slides 108–124); Bronson ANSI C 4th Ed. Ch 4 (Sec 4.1)",
        "labelZh": "核心概念 4.1 —— 六个关系运算符、真值 1/0 与字符 ASCII 比较",
        "labelEn": "Concept 4.1 — Six Relational Operators & Character Comparisons"
      },
      {
        "id": "c-lang:ch4:49048da5",
        "chapter": "ch4",
        "sectionId": "4.1",
        "ref": "ch4 Sec 4.1 (Program 4.1); Ch04.ppt; Bronson ANSI C 4th Ed. Ch 4 (Sec 4.2)",
        "labelZh": "核心概念 4.2 —— 单分支 if 语句与复合语句块 { }（Program 4.1）",
        "labelEn": "Concept 4.2 — One-Way if Statement & Compound Statements { } (Program 4.1)"
      },
      {
        "id": "c-lang:ch4:3138af24",
        "chapter": "ch4",
        "sectionId": "4.2",
        "ref": "ch4 Sec 4.2 (Programs 4.2–4.3); Ch04.ppt; Bronson ANSI C 4th Ed. Ch 4 (Sec 4.2)",
        "labelZh": "核心概念 4.3 —— if-else 语法与经典案例 Program 4.2（阶梯州税）及 Program 4.3（双向温度转换）",
        "labelEn": "Concept 4.3 — The if-else Statement & Programs 4.2 (Income Tax) and 4.3 (Bidirectional Temp Conversion)"
      },
      {
        "id": "c-lang:ch4:92071d65",
        "chapter": "ch4",
        "sectionId": "4.3",
        "ref": "ch4 Sec 4.3 (Table 4.6); Ch04.ppt (Slides 171, 208); Bronson ANSI C 4th Ed. Ch 4 (Sec 4.1)",
        "labelZh": "核心概念 4.4 —— 逻辑运算符（&&、||、!）、短路求值与优先级总表（Table 4.6）",
        "labelEn": "Concept 4.4 — Logical Operators (&&, ||, !), Short-Circuit Evaluation & Operator Precedence Table 4.6"
      },
      {
        "id": "c-lang:ch4:6f5a33f7",
        "chapter": "ch4",
        "sectionId": "4.4",
        "ref": "ch4 Sec 4.4 (Programs 4.4–4.5); Ch04.ppt (Slides 471, 590); Bronson ANSI C 4th Ed. Ch 4 (Sec 4.3)",
        "labelZh": "核心概念 4.5 —— 悬空 else 就近配对原则与 Program 4.4（婚姻状态）及 Program 4.5（阶梯销售提成）",
        "labelEn": "Concept 4.5 — Dangling-Else Pairing Rule & Programs 4.4 (Marital Status) and 4.5 (Sales Commission)"
      },
      {
        "id": "c-lang:ch4:657bb0c3",
        "chapter": "ch4",
        "sectionId": "4.5",
        "ref": "ch4 Sec 4.5 (Program 4.6); Ch04.ppt (Slides 654, 684–706); Lab_04.pdf; Bronson ANSI C 4th Ed. Ch 4 (Sec 4.4)",
        "labelZh": "核心概念 4.6 —— switch 语法四关键字、整型限制、穿透效应与多 case 堆叠（Program 4.6）",
        "labelEn": "Concept 4.6 — switch Syntax, Integer Requirement, Fall-Through & Stacking Cases (Program 4.6)"
      },
      {
        "id": "c-lang:ch4:5ec9490e",
        "chapter": "ch4",
        "sectionId": "4.5",
        "ref": "ch4 Sec 4.5; Ch04.ppt (Slides 831–848); Lab_04.pdf; Bronson ANSI C 4th Ed. Ch 4 (Sec 4.5–4.6)",
        "labelZh": "核心概念 4.7 —— 案例研究：防御性编程与数据验证及第四章常见错误",
        "labelEn": "Concept 4.7 — Case Study: Defensive Programming & Chapter 4 Common Errors"
      },
      {
        "id": "c-lang:ch5:446d9269",
        "chapter": "ch5",
        "sectionId": "5.1",
        "ref": "ch5 Sec 5.1; Ch05.ppt; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.1–5.2)",
        "labelZh": "构造循环的四大要素与 while 语句语法",
        "labelEn": "Four Essential Elements of a Loop & while Syntax"
      },
      {
        "id": "c-lang:ch5:96ab5432",
        "chapter": "ch5",
        "sectionId": "5.1",
        "ref": "ch5 Sec 5.1 (Programs 5.1–5.4); Ch05.ppt; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.2)",
        "labelZh": "经典例题 5.1–5.4：倒计时、平方立方表与摄氏-华氏温度对照表",
        "labelEn": "Programs 5.1–5.4 — Countdown, Powers Table, and Temperature Table"
      },
      {
        "id": "c-lang:ch5:188e53de",
        "chapter": "ch5",
        "sectionId": "5.2",
        "ref": "ch5 Sec 5.2 (Programs 5.6–5.9); Ch05.ppt; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.3)",
        "labelZh": "累加器模式、哨兵值控制循环与 EOF 文件结束符（Programs 5.6–5.9）",
        "labelEn": "Accumulators, Sentinels & EOF (Programs 5.6–5.9)"
      },
      {
        "id": "c-lang:ch5:47dcad4f",
        "chapter": "ch5",
        "sectionId": "5.2",
        "ref": "ch5 Sec 5.2; Ch05.ppt; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.3)",
        "labelZh": "break 语句与 continue 语句的精确对比",
        "labelEn": "The break and continue Statements"
      },
      {
        "id": "c-lang:ch5:73450467",
        "chapter": "ch5",
        "sectionId": "5.3",
        "ref": "ch5 Sec 5.3 (Programs 5.10–5.12); Ch05.ppt; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.4)",
        "labelZh": "for 语句执行流程、表达式省略、逗号列表与空语句陷阱（Programs 5.10–5.12）",
        "labelEn": "The for Statement, Omitted Expressions, Comma Lists & Null Statement (Programs 5.10–5.12)"
      },
      {
        "id": "c-lang:ch5:78a730f6",
        "chapter": "ch5",
        "sectionId": "5.3",
        "ref": "ch5 Sec 5.3; Ch05.ppt; Lab_05.pdf; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.5)",
        "labelZh": "实战案例：教材 5.5 节四大经典循环编程技巧（Loop Programming Techniques）",
        "labelEn": "Case Studies: Four Classic Loop Programming Techniques (Textbook Section 5.5)"
      },
      {
        "id": "c-lang:ch5:45308996",
        "chapter": "ch5",
        "sectionId": "5.4",
        "ref": "ch5 Sec 5.4 (Program 5.19); Ch05.ppt; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.6)",
        "labelZh": "内外层循环轨迹追踪与乘法表打印（Program 5.19）",
        "labelEn": "Outer vs Inner Execution Trace & Multiplication Table (Program 5.19)"
      },
      {
        "id": "c-lang:ch5:79c0d3f3",
        "chapter": "ch5",
        "sectionId": "5.4",
        "ref": "ch5 Sec 5.4 (Program 5.20); Ch05.ppt; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.6)",
        "labelZh": "教材例题 5.20：计算全班 20 名学生各自 4 门考试的平均分（累加器重置位置！）",
        "labelEn": "Program 5.20 — Student Exam Grade Averages (Resetting Accumulator in Outer Loop)"
      },
      {
        "id": "c-lang:ch5:35706018",
        "chapter": "ch5",
        "sectionId": "5.5",
        "ref": "ch5 Sec 5.5; Ch05.ppt; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.7)",
        "labelZh": "do-while 后测循环：菜单驱动程序与输入过滤",
        "labelEn": "The do-while Statement: Menus & Validity Checks"
      },
      {
        "id": "c-lang:ch5:702279a5",
        "chapter": "ch5",
        "sectionId": "5.5",
        "ref": "ch5 Sec 5.5; Ch05.ppt; Bronson ANSI C 4th Ed. Ch 5 (Sec 5.8)",
        "labelZh": "第五章六大常见编程与编译错误汇总（考试排错题必背）",
        "labelEn": "Common Programming and Compiler Errors in Chapter 5"
      },
      {
        "id": "c-lang:ch6:63ccdbde",
        "chapter": "ch6",
        "sectionId": "6.1",
        "ref": "ch6 Sec 6.1 (Programs 6.1–6.2); Ch06.ppt; Bronson ANSI C 4th Ed. Ch 6 (Sec 6.1)",
        "labelZh": "实参（Arguments）与形参（Parameters）及调用栈帧剖析（Program 6.1）",
        "labelEn": "Arguments vs Parameters & the Call Stack (Program 6.1)"
      },
      {
        "id": "c-lang:ch6:18f3c5ed",
        "chapter": "ch6",
        "sectionId": "6.2",
        "ref": "ch6 Sec 6.2 (Programs 6.2–6.3); Ch06.ppt; Lab_06.pdf; Bronson ANSI C 4th Ed. Ch 6 (Sec 6.1–6.2)",
        "labelZh": "函数原型（Prototype）与函数首部（Header Line）的四大对比（Programs 6.2 & 6.3）",
        "labelEn": "Function Prototype vs Function Header Line (Programs 6.2 & 6.3)"
      },
      {
        "id": "c-lang:ch6:f2c8a2bf",
        "chapter": "ch6",
        "sectionId": "6.3",
        "ref": "ch6 Sec 6.3; Ch06.ppt; Bronson ANSI C 4th Ed. Ch 6 (Sec 6.2–6.3)",
        "labelZh": "return 返回机制、返回值类型失配风险、函数桩（Stubs）与 void 空参声明",
        "labelEn": "The return Statement, Type Conversion, Stubs & void Parameter Lists"
      },
      {
        "id": "c-lang:ch6:fa4e8ab5",
        "chapter": "ch6",
        "sectionId": "6.4",
        "ref": "ch6 Sec 6.4; Ch06.ppt; Lab_06.pdf (More Practice 1); Bronson ANSI C 4th Ed. Ch 6 (Sec 6.4)",
        "labelZh": "数学函数、字符 I/O（getchar/putchar）、字符分类转换（<ctype.h>）与字符串转数值",
        "labelEn": "Mathematical (<math.h>), Character (<ctype.h>), I/O (<stdio.h>) & Conversion (<stdlib.h>) Functions"
      },
      {
        "id": "c-lang:ch6:93a353b3",
        "chapter": "ch6",
        "sectionId": "6.4",
        "ref": "ch6 Sec 6.4; Ch06.ppt; Lab_06.pdf (Main Task); Bronson ANSI C 4th Ed. Ch 6 (Sec 6.4)",
        "labelZh": "伪随机数生成（rand 与 srand）、区间缩放公式与抛硬币/掷骰子模拟",
        "labelEn": "Random Numbers (rand & srand), Scaling Formula & Simulations"
      },
      {
        "id": "c-lang:ch6:0cb44d04",
        "chapter": "ch6",
        "sectionId": "6.4",
        "ref": "ch6 Sec 6.4; Ch06.ppt; Bronson ANSI C 4th Ed. Ch 6 (Sec 6.5)",
        "labelZh": "第六章五大常见编程与编译错误汇总",
        "labelEn": "Common Programming Errors in Chapter 6"
      },
      {
        "id": "c-lang:ch7:436c17b7",
        "chapter": "ch7",
        "sectionId": "7.1",
        "ref": "ch7 Sec 7.1 (Program 7.1); Ch07.ppt; Lab_07.pdf (Title 7-1); Bronson ANSI C 4th Ed. Ch 7 (Sec 7.1)",
        "labelZh": "教材 Program 7.1 与实验 07 第 1 题：局部变量与全局变量轨迹深度追踪",
        "labelEn": "Textbook Program 7.1 & Lab 07 Title 7-1 — Tracing Local vs Global Scope"
      },
      {
        "id": "c-lang:ch7:87b49a68",
        "chapter": "ch7",
        "sectionId": "7.2",
        "ref": "ch7 Sec 7.2; Ch07.ppt; Bronson ANSI C 4th Ed. Ch 7 (Sec 7.2)",
        "labelZh": "四大存储类详解（局部 vs 全局对照表与 static 跨调用记忆特性）",
        "labelEn": "The Four Storage Classes (Local vs Global Rules & static Persistence)"
      },
      {
        "id": "c-lang:ch7:26f54b5d",
        "chapter": "ch7",
        "sectionId": "7.3",
        "ref": "ch7 Sec 7.3 (Program 7.10); Ch07.ppt; Lab_07.pdf (Title 7-2); Bronson ANSI C 4th Ed. Ch 7 (Sec 7.3)",
        "labelZh": "指针声明、间接寻址运算符（*）与利用指针形参返回多个值",
        "labelEn": "Pointers, Indirection Operator (*) & Returning Multiple Values"
      },
      {
        "id": "c-lang:ch7:335f5037",
        "chapter": "ch7",
        "sectionId": "7.4",
        "ref": "ch7 Sec 7.4; Ch07.ppt; Lab_07.pdf (More Practice 1); Bronson ANSI C 4th Ed. Ch 7 (Sec 7.4)",
        "labelZh": "阶乘递归调用栈全过程剖析与“递归 vs 迭代”性能权衡",
        "labelEn": "Recursive Factorial Stack Trace & Recursion vs. Iteration"
      },
      {
        "id": "c-lang:ch7:0db44e97",
        "chapter": "ch7",
        "sectionId": "7.4",
        "ref": "ch7 Sec 7.4; Ch07.ppt; Bronson ANSI C 4th Ed. Ch 7 (Sec 7.5)",
        "labelZh": "第七章四大常见编程错误汇总",
        "labelEn": "Common Programming Errors in Chapter 7"
      },
      {
        "id": "c-lang:ch8:65c59315",
        "chapter": "ch8",
        "sectionId": "8.1",
        "ref": "ch8 Sec 8.1; Ch08.ppt; Bronson ANSI C 4th Ed. Ch 8 (Sec 8.1)",
        "labelZh": "一维数组声明语法、下标表达式遍历与越界风险",
        "labelEn": "Array Declaration, Subscript Expressions & Out-of-Bounds Hazard"
      },
      {
        "id": "c-lang:ch8:27d34eb5",
        "chapter": "ch8",
        "sectionId": "8.2",
        "ref": "ch8 Sec 8.2 (Programs 8.1–8.2); Ch08.ppt; Lab_08.pdf (Title 8-1); Bronson ANSI C 4th Ed. Ch 8 (Sec 8.1–8.2)",
        "labelZh": "教材例题 8.1 & 8.2：循环录入、显示与累加一维数组元素",
        "labelEn": "Programs 8.1 & 8.2 — Reading, Displaying, and Accumulating Array Elements"
      },
      {
        "id": "c-lang:ch8:2f465103",
        "chapter": "ch8",
        "sectionId": "8.3",
        "ref": "ch8 Sec 8.3 (8.3–8.4); Ch08.ppt; Bronson ANSI C 4th Ed. Ch 8 (Sec 8.2–8.3)",
        "labelZh": "初值列表、部分初始化补零规则、sizeof 求元素个数与字符数组末尾的 '\\0'",
        "labelEn": "Initializer Lists, Partial Initialization, sizeof Trick & Character Arrays ('\\0')"
      },
      {
        "id": "c-lang:ch8:ff8218e3",
        "chapter": "ch8",
        "sectionId": "8.5",
        "ref": "ch8 Sec 8.5 (Program 8.5 & Case Study); Ch08.ppt; Bronson ANSI C 4th Ed. Ch 8 (Sec 8.4)",
        "labelZh": "教材 Program 8.5（求数组最大值）与案例研究：求均值与标准差函数",
        "labelEn": "Program 8.5 (findMax) & Case Study: Average and Standard Deviation"
      },
      {
        "id": "c-lang:ch8:ef88ad08",
        "chapter": "ch8",
        "sectionId": "8.6",
        "ref": "ch8 Sec 8.6 (Programs 8.7–8.9); Ch08.ppt; Lab_08.pdf (Title 8-2); Bronson ANSI C 4th Ed. Ch 8 (Sec 8.5)",
        "labelZh": "教材例题 8.7–8.9：二维数组初始化、嵌套循环遍历与作为函数参数",
        "labelEn": "Programs 8.7–8.9 — 2D Array Initialization, Nested Loop Traversal & Function Passing"
      },
      {
        "id": "c-lang:ch8:02b43d46",
        "chapter": "ch8",
        "sectionId": "8.6",
        "ref": "ch8 Sec 8.6; Ch08.ppt; Bronson ANSI C 4th Ed. Ch 8 (Sec 8.6)",
        "labelZh": "第八章五大常见编程与编译错误汇总",
        "labelEn": "Common Programming Errors in Chapter 8"
      },
      {
        "id": "c-lang:ch9:952a4abf",
        "chapter": "ch9",
        "sectionId": "9.1",
        "ref": "ch9 Sec 9.1; Ch09.ppt; Bronson ANSI C 4th Ed. Ch 9 (Sec 9.1)",
        "labelZh": "核心概念 9.1 —— 字符串字面量、字符数组初始化与 '\\0'",
        "labelEn": "Concept 9.1 — String Literals, Character Arrays, and '\\0'"
      },
      {
        "id": "c-lang:ch9:c1ad645b",
        "chapter": "ch9",
        "sectionId": "9.1",
        "ref": "ch9 Sec 9.1; Ch09.ppt; Lab_09.pdf (Title 9-1); Bronson ANSI C 4th Ed. Ch 9 (Sec 9.1, 9.4)",
        "labelZh": "核心概念 9.2 —— 字符串输入与输出：puts/printf 与 gets/fgets/scanf 对比",
        "labelEn": "Concept 9.2 — String Input/Output: puts/printf vs gets/fgets/scanf"
      },
      {
        "id": "c-lang:ch9:57782d4c",
        "chapter": "ch9",
        "sectionId": "9.2",
        "ref": "ch9 Sec 9.2; Ch09.ppt (Slides 51–55); Bronson ANSI C 4th Ed. Ch 9 (Sec 9.2)",
        "labelZh": "核心概念 9.3 —— <string.h> 四大金刚及安全受限版本 (strncpy, strncat, strncmp)",
        "labelEn": "Concept 9.3 — Core <string.h> Functions: strlen, strcpy, strcat, strcmp"
      },
      {
        "id": "c-lang:ch9:b4ca8c7e",
        "chapter": "ch9",
        "sectionId": "9.3",
        "ref": "ch9 Sec 9.3; Ch09.ppt; Bronson ANSI C 4th Ed. Ch 9 (Sec 9.3)",
        "labelZh": "核心概念 9.4 —— <ctype.h> 字符分类转换函数与 <stdlib.h> 数值转换函数",
        "labelEn": "Concept 9.4 — Character Classification & Conversion (<ctype.h>) and <stdlib.h> Converters"
      },
      {
        "id": "c-lang:ch9:27a6ef59",
        "chapter": "ch9",
        "sectionId": "9.3",
        "ref": "ch9 Sec 9.3; Ch09.ppt (Slides 83–110); Bronson ANSI C 4th Ed. Ch 9 (Sec 9.3–9.4)",
        "labelZh": "核心概念 9.5 —— 整数输入校验循环 (isvalidInt) 与内存格式化 (sprintf / sscanf)",
        "labelEn": "Concept 9.5 — Input Data Validation (isvalidInt / anInt) & In-Memory Formatting (sprintf / sscanf)"
      },
      {
        "id": "c-lang:ch9:9fc5b2eb",
        "chapter": "ch9",
        "sectionId": "9.4",
        "ref": "ch9 Sec 9.4; Ch09.ppt (Slides 142–231); Bronson ANSI C 4th Ed. Ch 9 (Sec 9.5)",
        "labelZh": "核心概念 9.6 —— 字符计数 countchar() 与单词计数状态机 countword()",
        "labelEn": "Concept 9.6 — Case Study: countchar() and countword() State Machine (PPT Slides 142–231)"
      },
      {
        "id": "c-lang:ch9:14459635",
        "chapter": "ch9",
        "sectionId": "9.4",
        "ref": "ch9 Sec 9.4; Ch09.ppt (Slides 232–242); Bronson ANSI C 4th Ed. Ch 9 (Sec 9.6)",
        "labelZh": "核心概念 9.7 —— 第 9 章常见编程与编译错误汇总",
        "labelEn": "Concept 9.7 — Common Programming and Compiler Errors (PPT Slides 232–242)"
      },
      {
        "id": "c-lang:ch10:6d924a76",
        "chapter": "ch10",
        "sectionId": "10.1",
        "ref": "ch10 Sec 10.1; Ch10.ppt (Slides 32–35, 67–71, 274–285); Bronson ANSI C 4th Ed. Ch 10 (Sec 10.1)",
        "labelZh": "核心概念 10.1 —— 文本文件与二进制文件、FILE * 声明及 fopen() 打开模式全表",
        "labelEn": "Concept 10.1 — Text vs Binary Files, FILE * Pointers, and fopen() Modes"
      },
      {
        "id": "c-lang:ch10:9183e9bf",
        "chapter": "ch10",
        "sectionId": "10.1",
        "ref": "ch10 Sec 10.1; Ch10.ppt (Slides 109–110); Bronson ANSI C 4th Ed. Ch 10 (Sec 10.1)",
        "labelZh": "核心概念 10.2 —— 标准设备文件流 (stdin, stdout, stderr) 与外部设备",
        "labelEn": "Concept 10.2 — Standard Device Streams (stdin, stdout, stderr) & Physical Devices"
      },
      {
        "id": "c-lang:ch10:40605891",
        "chapter": "ch10",
        "sectionId": "10.2",
        "ref": "ch10 Sec 10.2; Ch10.ppt (Slide 231); Lab_10.pdf (Title 10-1); Bronson ANSI C 4th Ed. Ch 10 (Sec 10.2)",
        "labelZh": "核心概念 10.3 —— 文本文件六大读写函数与 EOF / NULL 返回值规范",
        "labelEn": "Concept 10.3 — Text File I/O Functions & EOF Return Values"
      },
      {
        "id": "c-lang:ch10:b7f49814",
        "chapter": "ch10",
        "sectionId": "10.3",
        "ref": "ch10 Sec 10.3; Ch10.ppt (Slides 118–137); Bronson ANSI C 4th Ed. Ch 10 (Sec 10.3)",
        "labelZh": "核心概念 10.4 —— fseek()、ftell() 与 rewind() 详解及偏移量计算",
        "labelEn": "Concept 10.4 — fseek(), ftell(), and rewind() (PPT Slides 118–137)"
      },
      {
        "id": "c-lang:ch10:6b24a55e",
        "chapter": "ch10",
        "sectionId": "10.4",
        "ref": "ch10 Sec 10.4; Ch10.ppt (Slides 142–221); Bronson ANSI C 4th Ed. Ch 10 (Sec 10.4–10.5)",
        "labelZh": "核心概念 10.5 —— Holidays.txt 常量表案例与二进制文件块读写 (fwrite / fread)",
        "labelEn": "Concept 10.5 — Case Study: Holiday Table (getHolidays & isHoliday) and Binary I/O (fwrite/fread)"
      },
      {
        "id": "c-lang:ch10:287180a5",
        "chapter": "ch10",
        "sectionId": "10.4",
        "ref": "ch10 Sec 10.4; Ch10.ppt (Slides 222–235); Bronson ANSI C 4th Ed. Ch 10 (Sec 10.6)",
        "labelZh": "核心概念 10.6 —— 第 10 章常见文件编程错误汇总",
        "labelEn": "Concept 10.6 — Common Programming Errors in File Processing (PPT Slides 222–235)"
      },
      {
        "id": "c-lang:ch11:f0c69a01",
        "chapter": "ch11",
        "sectionId": "11.1",
        "ref": "ch11 Sec 11.1; ch11.ppt (Slides 13–39, 227); Lab_11.pdf (Title 11-1); Bronson ANSI C 4th Ed. Ch 11 (Sec 11.1)",
        "labelZh": "核心概念 11.1 —— 下标表示法与指针偏移表示法的完全等价性",
        "labelEn": "Concept 11.1 — Equivalence of Subscript and Pointer Notation (PPT Slides 13–39)"
      },
      {
        "id": "c-lang:ch11:d4dce4f1",
        "chapter": "ch11",
        "sectionId": "11.2",
        "ref": "ch11 Sec 11.2; ch11.ppt (Slides 40–61, 229–235); Bronson ANSI C 4th Ed. Ch 11 (Sec 11.2)",
        "labelZh": "核心概念 11.2 —— 指针算术缩放、*p++ 四大表达式辨析与指针初始化",
        "labelEn": "Concept 11.2 — Address Scaling, *p++ Idioms, and Pointer Initialization (PPT Slides 40–61)"
      },
      {
        "id": "c-lang:ch11:79c5c5fd",
        "chapter": "ch11",
        "sectionId": "11.3",
        "ref": "ch11 Sec 11.3; ch11.ppt; Bronson ANSI C 4th Ed. Ch 11 (Sec 11.1–11.2)",
        "labelZh": "核心概念 11.3 —— 数组名退化（Decay）规则与两大不退化例外",
        "labelEn": "Concept 11.3 — Array Decay & The Two Exceptions (sizeof and &)"
      },
      {
        "id": "c-lang:ch11:5f2655c1",
        "chapter": "ch11",
        "sectionId": "11.4",
        "ref": "ch11 Sec 11.4; ch11.ppt (Slides 62–114, 239–241); Lab_11.pdf (More Practice 1); Bronson ANSI C 4th Ed. Ch 11 (Sec 11.3)",
        "labelZh": "核心概念 11.4 —— 数组形参指针化、传递子数组切片与二维数组指针 int (*pt)[3]",
        "labelEn": "Concept 11.4 — Array Parameters, Sub-Array Slices, and 2D Array Pointers (PPT Slides 62–114)"
      },
      {
        "id": "c-lang:ch11:88912254",
        "chapter": "ch11",
        "sectionId": "11.4",
        "ref": "ch11 Sec 11.4; ch11.ppt (Slides 115–175, 243); Bronson ANSI C 4th Ed. Ch 11 (Sec 11.4–11.5)",
        "labelZh": "核心概念 11.5 —— 用指针处理/创建字符串及指针数组 (char *seasons[4])",
        "labelEn": "Concept 11.5 — Processing & Creating Strings with Pointers, and Pointer Arrays (PPT Slides 115–175)"
      },
      {
        "id": "c-lang:ch12:4e5d7787",
        "chapter": "ch12",
        "sectionId": "12.1",
        "ref": "ch12 Sec 12.1; ch12.ppt (Slides 23–84); Lab_12.pdf (Title 12-1); Bronson ANSI C 4th Ed. Ch 12 (Sec 12.1)",
        "labelZh": "核心概念 12.1 —— 结构体声明、typedef 类型别名与成员访问/初始化",
        "labelEn": "Concept 12.1 — Structure Type Tags, typedef Aliases, and Populating Members (PPT Slides 23–73)"
      },
      {
        "id": "c-lang:ch12:f30e8d7d",
        "chapter": "ch12",
        "sectionId": "12.2",
        "ref": "ch12 Sec 12.2; ch12.ppt (Slides 85–93); Bronson ANSI C 4th Ed. Ch 12 (Sec 12.2)",
        "labelZh": "核心概念 12.2 —— 结构体数组的声明、初始化与遍历检索",
        "labelEn": "Concept 12.2 — Declaring, Initializing, and Searching Arrays of Structures (PPT Slides 85–93)"
      },
      {
        "id": "c-lang:ch12:d98a6e0d",
        "chapter": "ch12",
        "sectionId": "12.3",
        "ref": "ch12 Sec 12.3; ch12.ppt (Slides 111–115); Lab_12.pdf (Title 12-2); Bronson ANSI C 4th Ed. Ch 12 (Sec 12.3)",
        "labelZh": "核心概念 12.3 —— 箭头运算符 (->)、++pt->hours 优先级辨析与返回结构体",
        "labelEn": "Concept 12.3 — The Arrow Operator (->), Pointer Precedence (++pt->hours), and Returning Structs"
      },
      {
        "id": "c-lang:ch12:d500f2ff",
        "chapter": "ch12",
        "sectionId": "12.4",
        "ref": "ch12 Sec 12.4; ch12.ppt (Slides 118–170); Bronson ANSI C 4th Ed. Ch 12 (Sec 12.4)",
        "labelZh": "核心概念 12.4 —— 共用体 (union)、带类型标签的共用体 (Tagged Union) 与字节重解释",
        "labelEn": "Concept 12.4 — Unions, Tagged Unions, and Byte Reinterpretation (PPT Slides 118–170)"
      },
      {
        "id": "c-lang:ch12:e8b292e4",
        "chapter": "ch12",
        "sectionId": "12.4",
        "ref": "ch12 Sec 12.4; ch12.ppt (Slides 171–176); Bronson ANSI C 4th Ed. Ch 12 (Sec 12.5)",
        "labelZh": "核心概念 12.5 —— 第 12 章结构体与共用体常见编程错误汇总",
        "labelEn": "Concept 12.5 — Common Programming Errors with Structures and Unions (PPT Slides 171–176)"
      },
      {
        "id": "c-lang:ch13:8756cfb3",
        "chapter": "ch13",
        "sectionId": "13.1",
        "ref": "ch13 Sec 13.1; ch13.ppt; Lab_13.pdf (Titles 13-1, 13-2); Bronson ANSI C 4th Ed. Ch 13 (Sec 13.2)",
        "labelZh": "核心概念 13.1 —— 堆区与栈区对比及 <stdlib.h> 内存管理函数",
        "labelEn": "Concept 13.1 — Heap vs. Stack & <stdlib.h> Allocation Functions"
      },
      {
        "id": "c-lang:ch13:47e39014",
        "chapter": "ch13",
        "sectionId": "13.1",
        "ref": "ch13 Sec 13.1; ch13.ppt; Bronson ANSI C 4th Ed. Ch 13 (Sec 13.2, 13.7)",
        "labelZh": "经典陷阱 13.1 —— 动态内存的四大致命错误",
        "labelEn": "Trap 13.1 — The Four Deadly Heap Bugs"
      },
      {
        "id": "c-lang:ch13:52fae1ba",
        "chapter": "ch13",
        "sectionId": "13.2",
        "ref": "ch13 Sec 13.2; ch13.ppt; Lab_13.pdf (Title 13-3); Bronson ANSI C 4th Ed. Ch 13 (Sec 13.2)",
        "labelZh": "核心概念 13.2 —— 安全调用 realloc() 的标准范式与边界情形",
        "labelEn": "Concept 13.2 — Safe realloc() Idiom & Edge Cases"
      },
      {
        "id": "c-lang:ch13:ba24a606",
        "chapter": "ch13",
        "sectionId": "13.3",
        "ref": "ch13 Sec 13.3; ch13.ppt; Bronson ANSI C 4th Ed. Ch 13 (Sec 13.1, 13.3)",
        "labelZh": "核心概念 13.3 —— 自引用结构体定义与链表遍历、销毁",
        "labelEn": "Concept 13.3 — Self-Referencing Structures & List Traversal"
      },
      {
        "id": "c-lang:ch13:be6f1e2a",
        "chapter": "ch13",
        "sectionId": "13.3",
        "ref": "ch13 Sec 13.3; ch13.ppt; Bronson ANSI C 4th Ed. Ch 13 (Sec 13.4)",
        "labelZh": "核心概念 13.4 —— 有序链表的插入（INSERT）与按值删除（DELETE）",
        "labelEn": "Concept 13.4 — Ordered Linked List INSERT & DELETE (Bronson Dynamically Linked Lists)"
      },
      {
        "id": "c-lang:ch13:1f47127d",
        "chapter": "ch13",
        "sectionId": "13.4",
        "ref": "ch13 Sec 13.4; ch13.ppt; Lab_13.pdf (Title 13-5); Bronson ANSI C 4th Ed. Ch 13 (Sec 13.5)",
        "labelZh": "核心概念 13.5 —— 链式栈的实现（top、push 与 pop）",
        "labelEn": "Concept 13.5 — Linked Stack Implementation (top, push, pop)"
      },
      {
        "id": "c-lang:ch13:715ae000",
        "chapter": "ch13",
        "sectionId": "13.4",
        "ref": "ch13 Sec 13.4; ch13.ppt; Lab_13.pdf (Title 13-4); Bronson ANSI C 4th Ed. Ch 13 (Sec 13.6)",
        "labelZh": "核心概念 13.6 —— 链式队列的实现（front/queueOut、rear/queueIn、enqueue 与 dequeue/serve）",
        "labelEn": "Concept 13.6 — Linked Queue Implementation (front/queueOut, rear/queueIn, enqueue, serve)"
      },
      {
        "id": "c-lang:ch14:a91e19fa",
        "chapter": "ch14",
        "sectionId": "14.1",
        "ref": "ch14 Sec 14.1 (Programs 14.1–14.2); ch14.ppt; Lab_14.pdf (Title 14-2); Bronson ANSI C 4th Ed. Ch 14 (Sec 14.2)",
        "labelZh": "核心概念 14.1 —— 六大位运算符真值表与移位规则",
        "labelEn": "Concept 14.1 — The Six Bitwise Operators & Truth Table"
      },
      {
        "id": "c-lang:ch14:f2ba43af",
        "chapter": "ch14",
        "sectionId": "14.1",
        "ref": "ch14 Sec 14.1; ch14.ppt; Bronson ANSI C 4th Ed. Ch 14 (Sec 14.2)",
        "labelZh": "核心概念 14.2 —— 标志位（Flags）四大标准操作与跨平台可移植掩码",
        "labelEn": "Concept 14.2 — Standard Bit-Manipulation Idioms & Portable Masks"
      },
      {
        "id": "c-lang:ch14:ebb5c65c",
        "chapter": "ch14",
        "sectionId": "14.2",
        "ref": "ch14 Sec 14.2; ch14.ppt; Lab_14.pdf (Title 14-1); Bronson ANSI C 4th Ed. Ch 14 (Sec 14.1)",
        "labelZh": "核心概念 14.3 —— typedef 类型别名声明及其与 #define 的本质区别",
        "labelEn": "Concept 14.3 — typedef Statements vs. #define"
      },
      {
        "id": "c-lang:ch14:a072f8fc",
        "chapter": "ch14",
        "sectionId": "14.2",
        "ref": "ch14 Sec 14.2; ch14.ppt; Bronson ANSI C 4th Ed. Ch 14 (Sec 14.1)",
        "labelZh": "核心概念 14.4 —— 枚举常量（enum）、条件表达式（?:）与 goto 语句",
        "labelEn": "Concept 14.4 — Enumerated Constants (enum), Conditional ?: & goto"
      },
      {
        "id": "c-lang:ch14:bd5ed767",
        "chapter": "ch14",
        "sectionId": "14.3",
        "ref": "ch14 Sec 14.3; ch14.ppt; Lab_14.pdf (Title 14-3); Bronson ANSI C 4th Ed. Ch 14 (Sec 14.3)",
        "labelZh": "核心概念 14.5 —— 带参宏的括号陷阱、字符串化运算符 #x 与宏 vs 函数对比",
        "labelEn": "Concept 14.5 — Parameterized Macros, The Parentheses Trap & Stringizing (#x)"
      },
      {
        "id": "c-lang:ch14:53853e67",
        "chapter": "ch14",
        "sectionId": "14.3",
        "ref": "ch14 Sec 14.3; ch14.ppt; Bronson ANSI C 4th Ed. Ch 14 (Sec 14.3)",
        "labelZh": "核心概念 14.6 —— 条件编译指令与头文件防卫式声明（Header Guards）",
        "labelEn": "Concept 14.6 — Conditional Compilation & Header Guards (#ifndef / #ifdef / #endif)"
      },
      {
        "id": "c-lang:ch14:e5c217e5",
        "chapter": "ch14",
        "sectionId": "14.4",
        "ref": "ch14 Sec 14.4 (Program 14.3); ch14.ppt; Bronson ANSI C 4th Ed. Ch 14 (Sec 14.4–14.5)",
        "labelZh": "核心概念 14.7 —— argc 与 argv 的内存布局剖析（教材程序 14.3）",
        "labelEn": "Concept 14.7 — Memory Layout of argc and argv (Program 14.3)"
      },
      {
        "id": "c-lang:ch15:2cec73e3",
        "chapter": "ch15",
        "sectionId": "15.1",
        "ref": "ch15 Sec 15.1; ch15.ppt; Bronson ANSI C 4th Ed. Ch 15 (Sec 15.1, C++ transition)",
        "labelZh": "核心概念 15.1 —— C++ 标准输入输出流（<iostream>、std 命名空间、cout << 与 cin >>）",
        "labelEn": "Concept 15.1 — Stream I/O (<iostream>, namespace std, cout <<, cin >>, endl)"
      },
      {
        "id": "c-lang:ch15:c2606a67",
        "chapter": "ch15",
        "sectionId": "15.1",
        "ref": "ch15 Sec 15.1; ch15.ppt; Bronson ANSI C 4th Ed. Ch 15 (Sec 15.1, C++ transition)",
        "labelZh": "核心概念 15.2 —— C++ 对过程式编程的四大增强：引用（&）、函数重载、默认参数与 new/delete",
        "labelEn": "Concept 15.2 — 'Better C' Upgrades: References (&), Function Overloading, Default Args & new/delete"
      },
      {
        "id": "c-lang:ch15:ba7c4168",
        "chapter": "ch15",
        "sectionId": "15.2",
        "ref": "ch15 Sec 15.2; ch15.ppt; Bronson ANSI C 4th Ed. Ch 15 (Sec 15.2, C++ OOP encapsulation)",
        "labelZh": "核心概念 15.3 —— 类的定义、访问控制符（private/public/protected）、构造函数与析构函数",
        "labelEn": "Concept 15.3 — Classes, Access Specifiers (private, public, protected), Constructors & Destructors"
      },
      {
        "id": "c-lang:ch15:1eea6d96",
        "chapter": "ch15",
        "sectionId": "15.3",
        "ref": "ch15 Sec 15.3 (course C++11 override extension); ch15.ppt; Bronson ANSI C 4th Ed. Ch 15 (Sec 15.3, inheritance, virtual functions & virtual destructors)",
        "labelZh": "核心概念 15.4 —— 派生类继承语法、纯虚函数抽象类、override 与虚析构函数",
        "labelEn": "Concept 15.4 — Inheritance, Virtual Functions, Abstract Classes & Virtual Destructors"
      },
      {
        "id": "c-lang:ch15:60ff9a13",
        "chapter": "ch15",
        "sectionId": "15.3",
        "ref": "ch15 Sec 15.3; ch15.ppt; Bronson ANSI C 4th Ed. Ch 15 (Sec 15.3, C++ STL vs Ch 9/Ch 13 C structures)",
        "labelZh": "核心概念 15.5 —— 标准模板库（STL）、C 与 C++ 选型指南及常见编程错误",
        "labelEn": "Concept 15.5 — The Standard Template Library (STL) & C vs. C++ Selection Guide"
      }
    ],
    "edges": [
      {
        "premises": [
          "c-lang:ch1:3be92b9b"
        ],
        "conclusion": "c-lang:ch1:96151b14",
        "ref": "ch1 Sec 1.2; Ch01.ppt; Bronson Ch 1 (machine instructions encode opcode/operands in binary bits/bytes and reference main memory & CPU operations)"
      },
      {
        "premises": [
          "c-lang:ch1:96151b14"
        ],
        "conclusion": "c-lang:ch1:c44a9359",
        "ref": "ch1 Sec 1.2; Ch01.ppt; Bronson Ch 1 (compiler/interpreter translate high-level source code into machine-language object/executable programs)"
      },
      {
        "premises": [
          "c-lang:ch1:63f3e995"
        ],
        "conclusion": "c-lang:ch1:c55d12e7",
        "ref": "ch1 Sec 1.6; Ch01.ppt; Bronson Ch 1 (the six required documents realize Phase III Documentation of the 4-phase process)"
      },
      {
        "premises": [
          "c-lang:ch1:63f3e995"
        ],
        "conclusion": "c-lang:ch1:63864825",
        "ref": "ch1 Sec 1.8 (Program 1.1); Ch01.ppt; Bronson Ch 1 (walkthrough instantiates Phase II Steps 1–4: analyze, algorithm, code, test)"
      },
      {
        "premises": [
          "c-lang:ch2:e13c2dcd"
        ],
        "conclusion": "c-lang:ch2:574c840a",
        "ref": "ch2 Sec 2.2; Ch02.ppt; Bronson Ch 2 (calling printf() requires #include <stdio.h>, main() body, and statement semicolons)"
      },
      {
        "premises": [
          "c-lang:ch1:3be92b9b",
          "c-lang:ch2:574c840a"
        ],
        "conclusion": "c-lang:ch2:0738a7a4",
        "partial": true,
        "scope": "Covers ASCII/byte representation (Concept 1.2) and printf() conversion specifiers (%d, %f, %lf, %c, %o, %x) (Concept 2.3); primitive C type taxonomy and literal suffixes themselves are language primitives.",
        "ref": "ch2 Sec 2.4 (Programs 2.4–2.6); Ch02.ppt; Bronson Ch 2 (partial: ASCII byte encoding and printf conversion specifiers)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4"
        ],
        "conclusion": "c-lang:ch2:3ef268ec",
        "ref": "ch2 Sec 2.4; Ch02.ppt (Slide 621); Bronson Ch 2 (integer division truncation, modulus %, and mixed-mode rules depend on operand data types)"
      },
      {
        "premises": [
          "c-lang:ch2:23100470",
          "c-lang:ch2:e13c2dcd",
          "c-lang:ch2:0738a7a4"
        ],
        "conclusion": "c-lang:ch2:73ed82ac",
        "ref": "ch2 Sec 2.5 (Programs 2.7–2.8); Ch02.ppt; Bronson Ch 2 (variable declarations require valid identifiers, type storage sizes, and main() block placement)"
      },
      {
        "premises": [
          "c-lang:ch2:3ef268ec",
          "c-lang:ch2:73ed82ac"
        ],
        "conclusion": "c-lang:ch2:56656ad3",
        "ref": "ch2 Sec 2.5 (Temperature Conversion Case Study); Ch02.ppt; Bronson Ch 2 (demonstrates float variables and avoiding 5/9 integer truncation)"
      },
      {
        "premises": [
          "c-lang:ch1:3be92b9b",
          "c-lang:ch2:0738a7a4",
          "c-lang:ch2:73ed82ac"
        ],
        "conclusion": "c-lang:ch2:093f9cd4",
        "ref": "ch2 Sec 2.6 (Programs 2.12–2.13); Ch02.ppt; Bronson Ch 2 (sizeof queries byte size of types/variables; & yields first-byte RAM address)"
      },
      {
        "premises": [
          "c-lang:ch2:e13c2dcd",
          "c-lang:ch2:574c840a",
          "c-lang:ch2:0738a7a4",
          "c-lang:ch2:3ef268ec",
          "c-lang:ch2:73ed82ac"
        ],
        "conclusion": "c-lang:ch2:a30cc54f",
        "ref": "ch2 Sec 2.6; Ch02.ppt (Slides 803–830); Bronson Ch 2 (summarizes syntax, printf, specifier, integer-division, and declaration errors)"
      },
      {
        "premises": [
          "c-lang:ch1:31d23cc1",
          "c-lang:ch2:3ef268ec",
          "c-lang:ch2:73ed82ac"
        ],
        "conclusion": "c-lang:ch3:c6bbbfea",
        "ref": "ch3 Sec 3.1 (Program 3.1); Ch03.ppt; Bronson Ch 3 (assignment mutates declared variables in sequence order with lower precedence than arithmetic)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch2:3ef268ec",
          "c-lang:ch3:c6bbbfea"
        ],
        "conclusion": "c-lang:ch3:4b478382",
        "ref": "ch3 Sec 3.1 (Program 3.2); Ch03.ppt (Slides 239–242); Bronson Ch 3 (implicit promotion/demotion across =, explicit cast, and compound assignment RHS grouping)"
      },
      {
        "premises": [
          "c-lang:ch2:73ed82ac",
          "c-lang:ch3:c6bbbfea",
          "c-lang:ch3:4b478382"
        ],
        "conclusion": "c-lang:ch3:ec2fc9aa",
        "ref": "ch3 Sec 3.2 (Program 3.3); Ch03.ppt; Bronson Ch 3 (accumulating/counting require zero-initialization, self-overwriting =, and +=)"
      },
      {
        "premises": [
          "c-lang:ch3:c6bbbfea",
          "c-lang:ch3:ec2fc9aa"
        ],
        "conclusion": "c-lang:ch3:9fcac34d",
        "ref": "ch3 Sec 3.2–3.3 (Programs 3.4–3.5); Ch03.ppt; Bronson Ch 3 (++n/n++ specialize +1 counting with distinct assignment evaluation timing)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch2:73ed82ac",
          "c-lang:ch2:093f9cd4"
        ],
        "conclusion": "c-lang:ch3:a0ddaa2a",
        "ref": "ch3 Sec 3.4 (Program 3.9); Ch03.ppt (Slides 738–769); Bronson Ch 3 (scanf writes into declared variables via & address and type-matched %f/%lf/%d)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch3:a0ddaa2a"
        ],
        "conclusion": "c-lang:ch3:64ffc4fa",
        "ref": "ch3 Sec 3.4 (Programs 3.10–3.12); Ch03.ppt; Bronson Ch 3 (%c reads buffered ASCII 10 '\\n' from prior scanf input unless skipped)"
      },
      {
        "premises": [
          "c-lang:ch2:e13c2dcd",
          "c-lang:ch2:0738a7a4",
          "c-lang:ch2:3ef268ec"
        ],
        "conclusion": "c-lang:ch3:f6059ddd",
        "ref": "ch3 Sec 3.5; Ch03.ppt (Slides 526, 538); Lab_03.pdf; Bronson Ch 3 (<math.h> include, double args/returns, and compound arithmetic precedence)"
      },
      {
        "premises": [
          "c-lang:ch2:574c840a",
          "c-lang:ch2:0738a7a4"
        ],
        "conclusion": "c-lang:ch3:64178362",
        "ref": "ch3 Sec 3.6 (Programs 3.13–3.14); Ch03.ppt (Slide 975); Bronson Ch 3 (field width %w.pf and flags extend printf conversion specifiers)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch3:64178362"
        ],
        "conclusion": "c-lang:ch3:4f239536",
        "partial": true,
        "scope": "Covers %o/%x integer conversion specifiers (Concept 2.4) and the %#o/%#x alternate-form printf modifier extending format modifiers (Concept 3.8); octal (0...) and hexadecimal (0x...) integer literal syntax themselves are lexical primitives.",
        "ref": "ch3 Sec 3.6 (Programs 3.15–3.16); Ch03.ppt (Slides 1050–1068); Bronson Ch 3 (partial: %#o/%#x format modifiers extending %o/%x and width/flag specifiers)"
      },
      {
        "premises": [
          "c-lang:ch2:23100470",
          "c-lang:ch2:e13c2dcd",
          "c-lang:ch3:c6bbbfea"
        ],
        "conclusion": "c-lang:ch3:fdf2d0fd",
        "partial": true,
        "scope": "Covers preprocessor # directive rules, uppercase symbolic identifiers, and why #define cannot use = or be reassigned; Sales Tax Program 3.18 additionally uses scanf() (Concept 3.5).",
        "ref": "ch3 Sec 3.7 (Program 3.18); Ch03.ppt (Slides 1226–1277); Bronson Ch 3 (partial: #define syntax and non-assignability)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch2:3ef268ec"
        ],
        "conclusion": "c-lang:ch4:6d0aceb8",
        "ref": "ch4 Sec 4.1; Ch04.ppt (Slides 108–124); Bronson Ch 4 (relational operators yield 1/0, compare char ASCII codes, and rank below arithmetic)"
      },
      {
        "premises": [
          "c-lang:ch1:31d23cc1",
          "c-lang:ch4:6d0aceb8"
        ],
        "conclusion": "c-lang:ch4:49048da5",
        "ref": "ch4 Sec 4.1 (Program 4.1); Ch04.ppt; Bronson Ch 4 (one-way if implements Selection using nonzero/zero relational condition evaluation)"
      },
      {
        "premises": [
          "c-lang:ch4:49048da5"
        ],
        "conclusion": "c-lang:ch4:3138af24",
        "ref": "ch4 Sec 4.2 (Programs 4.2–4.3); Ch04.ppt; Bronson Ch 4 (two-way if-else extends one-way if and compound { } blocks)"
      },
      {
        "premises": [
          "c-lang:ch2:3ef268ec",
          "c-lang:ch3:c6bbbfea",
          "c-lang:ch3:9fcac34d",
          "c-lang:ch4:6d0aceb8"
        ],
        "conclusion": "c-lang:ch4:92071d65",
        "ref": "ch4 Sec 4.3 (Table 4.6); Ch04.ppt (Slides 171, 208); Bronson Ch 4 (logical &&, ||, !, short-circuiting, and full Table 4.6 precedence)"
      },
      {
        "premises": [
          "c-lang:ch4:49048da5",
          "c-lang:ch4:3138af24"
        ],
        "conclusion": "c-lang:ch4:6f5a33f7",
        "ref": "ch4 Sec 4.4 (Programs 4.4–4.5); Ch04.ppt (Slides 471, 590); Bronson Ch 4 (dangling-else pairing and else-if chains build on if / if-else)"
      },
      {
        "premises": [
          "c-lang:ch1:31d23cc1",
          "c-lang:ch2:0738a7a4",
          "c-lang:ch4:6d0aceb8"
        ],
        "conclusion": "c-lang:ch4:657bb0c3",
        "ref": "ch4 Sec 4.5 (Program 4.6); Ch04.ppt (Slides 654, 684–706); Lab_04.pdf; Bronson Ch 4 (switch multi-way selection requires integer/char case equality dispatch)"
      },
      {
        "premises": [
          "c-lang:ch3:c6bbbfea",
          "c-lang:ch3:f6059ddd",
          "c-lang:ch4:6d0aceb8",
          "c-lang:ch4:49048da5",
          "c-lang:ch4:3138af24",
          "c-lang:ch4:92071d65",
          "c-lang:ch4:6f5a33f7"
        ],
        "conclusion": "c-lang:ch4:5ec9490e",
        "ref": "ch4 Sec 4.5; Ch04.ppt (Slides 831–848); Bronson Ch 4 (defensive domain checks with sqrt/division and = vs ==, if (cond);, dangling-else, float == errors)"
      },
      {
        "premises": [
          "c-lang:ch1:31d23cc1",
          "c-lang:ch4:6d0aceb8"
        ],
        "conclusion": "c-lang:ch5:446d9269",
        "ref": "ch5 Sec 5.1; Ch05.ppt; Bronson Ch 5 (while pretest loop implements Repetition control structure using nonzero/zero condition testing)"
      },
      {
        "premises": [
          "c-lang:ch2:56656ad3",
          "c-lang:ch3:64178362",
          "c-lang:ch5:446d9269"
        ],
        "conclusion": "c-lang:ch5:96ab5432",
        "ref": "ch5 Sec 5.1 (Programs 5.1–5.4); Ch05.ppt; Bronson Ch 5 (while tables use field widths and 9.0f/5.0f float conversion)"
      },
      {
        "premises": [
          "c-lang:ch3:ec2fc9aa",
          "c-lang:ch3:a0ddaa2a",
          "c-lang:ch5:446d9269"
        ],
        "conclusion": "c-lang:ch5:188e53de",
        "ref": "ch5 Sec 5.2 (Programs 5.6–5.9); Ch05.ppt; Bronson Ch 5 (sentinel/EOF loops combine while, scanf return count, and zero-initialized accumulators)"
      },
      {
        "premises": [
          "c-lang:ch4:657bb0c3",
          "c-lang:ch4:92071d65",
          "c-lang:ch5:446d9269"
        ],
        "conclusion": "c-lang:ch5:47dcad4f",
        "ref": "ch5 Sec 5.2; Ch05.ppt; Bronson Ch 5 (break exits innermost switch or loop; continue jumps to next loop pass on condition)"
      },
      {
        "premises": [
          "c-lang:ch3:9fcac34d",
          "c-lang:ch5:446d9269"
        ],
        "conclusion": "c-lang:ch5:73450467",
        "ref": "ch5 Sec 5.3 (Programs 5.10–5.12); Ch05.ppt; Bronson Ch 5 (for packs pretest while semantics with init and ++/-- update clauses)"
      },
      {
        "premises": [
          "c-lang:ch4:3138af24",
          "c-lang:ch5:188e53de",
          "c-lang:ch5:73450467"
        ],
        "conclusion": "c-lang:ch5:78a730f6",
        "ref": "ch5 Sec 5.3; Ch05.ppt; Bronson Ch 5 (Sec 5.5 loop techniques: selection inside loops, validation, interactive bounds, equation tables)"
      },
      {
        "premises": [
          "c-lang:ch3:64178362",
          "c-lang:ch5:73450467"
        ],
        "conclusion": "c-lang:ch5:45308996",
        "ref": "ch5 Sec 5.4 (Program 5.19); Ch05.ppt; Bronson Ch 5 (nested for loops with distinct counters and %4d alignment)"
      },
      {
        "premises": [
          "c-lang:ch5:188e53de",
          "c-lang:ch5:45308996"
        ],
        "conclusion": "c-lang:ch5:79c0d3f3",
        "ref": "ch5 Sec 5.4 (Program 5.20); Ch05.ppt; Bronson Ch 5 (combines nested loops with per-outer-iteration accumulator reset)"
      },
      {
        "premises": [
          "c-lang:ch4:657bb0c3",
          "c-lang:ch4:92071d65",
          "c-lang:ch5:446d9269",
          "c-lang:ch5:47dcad4f"
        ],
        "conclusion": "c-lang:ch5:35706018",
        "ref": "ch5 Sec 5.5; Ch05.ppt; Bronson Ch 5 (posttest do-while contrasts with pretest while; drives switch menus and ||/break validation)"
      },
      {
        "premises": [
          "c-lang:ch4:5ec9490e",
          "c-lang:ch5:446d9269",
          "c-lang:ch5:73450467",
          "c-lang:ch5:35706018"
        ],
        "conclusion": "c-lang:ch5:702279a5",
        "ref": "ch5 Sec 5.5; Ch05.ppt; Bronson Ch 5 (synthesizes off-by-one, = vs ==, float !=, null ;, and missing do-while ; pitfalls)"
      },
      {
        "premises": [
          "c-lang:ch1:31d23cc1",
          "c-lang:ch2:e13c2dcd",
          "c-lang:ch2:73ed82ac"
        ],
        "conclusion": "c-lang:ch6:63ccdbde",
        "ref": "ch6 Sec 6.1 (Programs 6.1–6.2); Ch06.ppt; Bronson Ch 6 (Invocation control structure, main() driver, and variable value copies on call stack)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch6:63ccdbde"
        ],
        "conclusion": "c-lang:ch6:18f3c5ed",
        "ref": "ch6 Sec 6.2 (Programs 6.2–6.3); Ch06.ppt; Bronson Ch 6 (function prototypes and headers declare explicit parameter & return types)"
      },
      {
        "premises": [
          "c-lang:ch3:4b478382",
          "c-lang:ch6:63ccdbde",
          "c-lang:ch6:18f3c5ed"
        ],
        "conclusion": "c-lang:ch6:f2c8a2bf",
        "ref": "ch6 Sec 6.3; Ch06.ppt; Bronson Ch 6 (return pops stack frame with implicit type conversion; stubs & (void) prototype contracts)"
      },
      {
        "premises": [
          "c-lang:ch3:f6059ddd",
          "c-lang:ch5:188e53de",
          "c-lang:ch6:18f3c5ed",
          "c-lang:ch6:f2c8a2bf"
        ],
        "conclusion": "c-lang:ch6:fa4e8ab5",
        "ref": "ch6 Sec 6.4; Ch06.ppt; Lab_06.pdf; Bronson Ch 6 (standard library prototypes, double <math.h>, and why getchar() returns int for EOF)"
      },
      {
        "premises": [
          "c-lang:ch2:3ef268ec",
          "c-lang:ch3:4b478382",
          "c-lang:ch6:f2c8a2bf"
        ],
        "conclusion": "c-lang:ch6:93a353b3",
        "ref": "ch6 Sec 6.4; Ch06.ppt; Lab_06.pdf; Bronson Ch 6 (rand/srand calls use void/unsigned prototypes, % scaling, and (double) cast)"
      },
      {
        "premises": [
          "c-lang:ch6:63ccdbde",
          "c-lang:ch6:18f3c5ed",
          "c-lang:ch6:f2c8a2bf"
        ],
        "conclusion": "c-lang:ch6:0cb44d04",
        "ref": "ch6 Sec 6.4; Ch06.ppt; Bronson Ch 6 (summarizes argument mismatch, missing prototype, header ;, and return-type truncation errors)"
      },
      {
        "premises": [
          "c-lang:ch2:73ed82ac",
          "c-lang:ch6:63ccdbde"
        ],
        "conclusion": "c-lang:ch7:436c17b7",
        "ref": "ch7 Sec 7.1 (Program 7.1); Ch07.ppt; Lab_07.pdf (Title 7-1); Bronson Ch 7 (local stack-frame variables vs file-scope globals and shadowing)"
      },
      {
        "premises": [
          "c-lang:ch2:093f9cd4",
          "c-lang:ch7:436c17b7"
        ],
        "conclusion": "c-lang:ch7:87b49a68",
        "ref": "ch7 Sec 7.2; Ch07.ppt; Bronson Ch 7 (storage classes extend scope with auto/static/extern/register lifetime & & addressability rules)"
      },
      {
        "premises": [
          "c-lang:ch2:093f9cd4",
          "c-lang:ch6:63ccdbde",
          "c-lang:ch6:f2c8a2bf"
        ],
        "conclusion": "c-lang:ch7:26f54b5d",
        "ref": "ch7 Sec 7.3 (Program 7.10); Ch07.ppt; Lab_07.pdf (Title 7-2); Bronson Ch 7 (overcomes single-return pass-by-value limit using & and * pointers)"
      },
      {
        "premises": [
          "c-lang:ch4:3138af24",
          "c-lang:ch5:73450467",
          "c-lang:ch6:63ccdbde"
        ],
        "conclusion": "c-lang:ch7:335f5037",
        "ref": "ch7 Sec 7.4; Ch07.ppt; Lab_07.pdf (More Practice 1); Bronson Ch 7 (recursion winds/unwinds call stack frames with if-else base case vs for iteration)"
      },
      {
        "premises": [
          "c-lang:ch7:436c17b7",
          "c-lang:ch7:26f54b5d",
          "c-lang:ch7:335f5037"
        ],
        "conclusion": "c-lang:ch7:0db44e97",
        "ref": "ch7 Sec 7.4; Ch07.ppt; Bronson Ch 7 (summarizes shadowing, p vs *p, missing &, and missing recursion base-case errors)"
      },
      {
        "premises": [
          "c-lang:ch2:73ed82ac",
          "c-lang:ch2:093f9cd4",
          "c-lang:ch5:73450467"
        ],
        "conclusion": "c-lang:ch8:65c59315",
        "ref": "ch8 Sec 8.1; Ch08.ppt; Bronson Ch 8 (contiguous typed storage, 0-based offset subscripts, and for-loop traversal)"
      },
      {
        "premises": [
          "c-lang:ch3:a0ddaa2a",
          "c-lang:ch5:188e53de",
          "c-lang:ch8:65c59315"
        ],
        "conclusion": "c-lang:ch8:27d34eb5",
        "ref": "ch8 Sec 8.2 (Programs 8.1–8.2); Ch08.ppt; Lab_08.pdf (Title 8-1); Bronson Ch 8 (scanf &grades[i] input loop + accumulator loop)"
      },
      {
        "premises": [
          "c-lang:ch2:093f9cd4",
          "c-lang:ch7:87b49a68",
          "c-lang:ch8:65c59315"
        ],
        "conclusion": "c-lang:ch8:2f465103",
        "ref": "ch8 Sec 8.3–8.4; Ch08.ppt; Bronson Ch 8 (global/static vs auto zero-fill, sizeof(a)/sizeof(a[0]), and char[] '\\0' size)"
      },
      {
        "premises": [
          "c-lang:ch3:f6059ddd",
          "c-lang:ch6:18f3c5ed",
          "c-lang:ch7:26f54b5d",
          "c-lang:ch8:65c59315"
        ],
        "conclusion": "c-lang:ch8:ff8218e3",
        "ref": "ch8 Sec 8.5 (Program 8.5 & Case Study); Ch08.ppt; Bronson Ch 8 (passing array starting address to function parameters + <math.h> stdDev)"
      },
      {
        "premises": [
          "c-lang:ch5:45308996",
          "c-lang:ch8:2f465103",
          "c-lang:ch8:ff8218e3"
        ],
        "conclusion": "c-lang:ch8:ef88ad08",
        "ref": "ch8 Sec 8.6 (Programs 8.7–8.9); Ch08.ppt; Lab_08.pdf (Title 8-2); Bronson Ch 8 (row-major 2D init, nested traversal, and mandatory column size)"
      },
      {
        "premises": [
          "c-lang:ch8:65c59315",
          "c-lang:ch8:2f465103",
          "c-lang:ch8:ef88ad08"
        ],
        "conclusion": "c-lang:ch8:02b43d46",
        "ref": "ch8 Sec 8.6; Ch08.ppt; Bronson Ch 8 (summarizes out-of-bounds, <= N loop bound, uninitialized auto array, and missing 2D column errors)"
      },
      {
        "premises": [
          "c-lang:ch5:446d9269",
          "c-lang:ch8:2f465103"
        ],
        "conclusion": "c-lang:ch9:952a4abf",
        "ref": "ch9 Sec 9.1; Ch09.ppt; Bronson Ch 9 (C string builds on char array + '\\0' sentinel and while (str[i]) traversal)"
      },
      {
        "premises": [
          "c-lang:ch3:64178362",
          "c-lang:ch3:64ffc4fa",
          "c-lang:ch6:fa4e8ab5",
          "c-lang:ch9:952a4abf"
        ],
        "conclusion": "c-lang:ch9:c1ad645b",
        "ref": "ch9 Sec 9.1; Ch09.ppt; Lab_09.pdf (Title 9-1); Bronson Ch 9 (string I/O relies on '\\0', scanf buffer behavior, getchar(), and %w.ps widths)"
      },
      {
        "premises": [
          "c-lang:ch4:6d0aceb8",
          "c-lang:ch8:ff8218e3",
          "c-lang:ch9:952a4abf"
        ],
        "conclusion": "c-lang:ch9:57782d4c",
        "ref": "ch9 Sec 9.2; Ch09.ppt (Slides 51–55); Bronson Ch 9 (<string.h> relies on '\\0', non-modifiable array objects (which decay to first-element pointers), and ASCII comparison)"
      },
      {
        "premises": [
          "c-lang:ch6:fa4e8ab5",
          "c-lang:ch7:26f54b5d",
          "c-lang:ch9:952a4abf"
        ],
        "conclusion": "c-lang:ch9:b4ca8c7e",
        "ref": "ch9 Sec 9.3; Ch09.ppt; Bronson Ch 9 (<ctype.h>/<stdlib.h> extend Ch 6 char/atoi helpers to string parsing & char **endptr)"
      },
      {
        "premises": [
          "c-lang:ch3:a0ddaa2a",
          "c-lang:ch5:35706018",
          "c-lang:ch9:c1ad645b",
          "c-lang:ch9:b4ca8c7e"
        ],
        "conclusion": "c-lang:ch9:27a6ef59",
        "ref": "ch9 Sec 9.3; Ch09.ppt (Slides 83–110); Bronson Ch 9 (isvalidInt do-while fgets + atoi validation and sprintf/sscanf in-memory I/O)"
      },
      {
        "premises": [
          "c-lang:ch4:6f5a33f7",
          "c-lang:ch5:73450467",
          "c-lang:ch8:ff8218e3",
          "c-lang:ch9:952a4abf"
        ],
        "conclusion": "c-lang:ch9:9fc5b2eb",
        "ref": "ch9 Sec 9.4; Ch09.ppt (Slides 142–231); Bronson Ch 9 (word-count state machine traverses char[] parameter with for and if-else)"
      },
      {
        "premises": [
          "c-lang:ch9:952a4abf",
          "c-lang:ch9:c1ad645b",
          "c-lang:ch9:57782d4c",
          "c-lang:ch9:b4ca8c7e"
        ],
        "conclusion": "c-lang:ch9:14459635",
        "ref": "ch9 Sec 9.4; Ch09.ppt (Slides 232–242); Bronson Ch 9 (summarizes missing '\\0', strcpy overflow, == address comparison, fgets '\\n', header errors)"
      },
      {
        "premises": [
          "c-lang:ch1:3be92b9b",
          "c-lang:ch4:49048da5",
          "c-lang:ch7:26f54b5d"
        ],
        "conclusion": "c-lang:ch10:6d924a76",
        "ref": "ch10 Sec 10.1; Ch10.ppt (Slides 32–35, 67–71); Bronson Ch 10 (text ASCII vs binary bytes, FILE * pointer handle, and NULL check)"
      },
      {
        "premises": [
          "c-lang:ch6:fa4e8ab5",
          "c-lang:ch9:c1ad645b",
          "c-lang:ch10:6d924a76"
        ],
        "conclusion": "c-lang:ch10:9183e9bf",
        "ref": "ch10 Sec 10.1; Ch10.ppt (Slides 109–110); Bronson Ch 10 (maps stdin/stdout/stderr FILE * streams to getchar/putchar/fgets/puts)"
      },
      {
        "premises": [
          "c-lang:ch5:188e53de",
          "c-lang:ch6:fa4e8ab5",
          "c-lang:ch9:c1ad645b",
          "c-lang:ch10:6d924a76"
        ],
        "conclusion": "c-lang:ch10:40605891",
        "ref": "ch10 Sec 10.2; Ch10.ppt (Slide 231); Lab_10.pdf (Title 10-1); Bronson Ch 10 (fgetc int/EOF, fgets NULL, and fscanf return-count loops)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch10:6d924a76"
        ],
        "conclusion": "c-lang:ch10:b7f49814",
        "ref": "ch10 Sec 10.3; Ch10.ppt (Slides 118–137); Bronson Ch 10 (fseek/ftell/rewind operate on FILE * binary byte offsets of type long)"
      },
      {
        "premises": [
          "c-lang:ch2:093f9cd4",
          "c-lang:ch8:2f465103",
          "c-lang:ch8:ff8218e3",
          "c-lang:ch10:6d924a76",
          "c-lang:ch10:40605891"
        ],
        "conclusion": "c-lang:ch10:6b24a55e",
        "ref": "ch10 Sec 10.4; Ch10.ppt (Slides 142–221); Bronson Ch 10 (Holiday table loads array via fscanf; fwrite/fread use FILE *, array address, and sizeof)"
      },
      {
        "premises": [
          "c-lang:ch10:6d924a76",
          "c-lang:ch10:40605891",
          "c-lang:ch10:6b24a55e"
        ],
        "conclusion": "c-lang:ch10:287180a5",
        "ref": "ch10 Sec 10.4; Ch10.ppt (Slides 222–235); Bronson Ch 10 (summarizes filename vs FILE *, fp arg order, char EOF, and missing sizeof() errors)"
      },
      {
        "premises": [
          "c-lang:ch7:26f54b5d",
          "c-lang:ch8:65c59315"
        ],
        "conclusion": "c-lang:ch11:f0c69a01",
        "ref": "ch11 Sec 11.1; ch11.ppt (Slides 13–39, 227); Bronson Ch 11 (combines contiguous 1D array layout with & and * pointer indirection: a[i] == *(a+i))"
      },
      {
        "premises": [
          "c-lang:ch2:093f9cd4",
          "c-lang:ch3:9fcac34d",
          "c-lang:ch11:f0c69a01"
        ],
        "conclusion": "c-lang:ch11:d4dce4f1",
        "ref": "ch11 Sec 11.2; ch11.ppt (Slides 40–61, 229–235); Bronson Ch 11 (pointer scaling by sizeof(*p) and right-to-left *p++, (*p)++, *++p precedence)"
      },
      {
        "premises": [
          "c-lang:ch2:093f9cd4",
          "c-lang:ch11:f0c69a01",
          "c-lang:ch11:d4dce4f1"
        ],
        "conclusion": "c-lang:ch11:79c5c5fd",
        "ref": "ch11 Sec 11.3; ch11.ppt; Bronson Ch 11 (array-to-pointer decay vs non-modifiable array lvalue and the sizeof(a)/&a exceptions)"
      },
      {
        "premises": [
          "c-lang:ch8:ff8218e3",
          "c-lang:ch8:ef88ad08",
          "c-lang:ch11:d4dce4f1",
          "c-lang:ch11:79c5c5fd"
        ],
        "conclusion": "c-lang:ch11:5f2655c1",
        "ref": "ch11 Sec 11.4; ch11.ppt (Slides 62–114); Bronson Ch 11 (array params as pointer variables, sub-array slicing, and 2D row pointer int (*pt)[3])"
      },
      {
        "premises": [
          "c-lang:ch9:952a4abf",
          "c-lang:ch9:57782d4c",
          "c-lang:ch11:d4dce4f1",
          "c-lang:ch11:79c5c5fd",
          "c-lang:ch11:5f2655c1"
        ],
        "conclusion": "c-lang:ch11:88912254",
        "ref": "ch11 Sec 11.4; ch11.ppt (Slides 115–175, 243); Bronson Ch 11 (pointer strcopy, char[] vs char* literal mutability, and ragged char *seasons[4])"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch3:c6bbbfea",
          "c-lang:ch8:65c59315"
        ],
        "conclusion": "c-lang:ch12:4e5d7787",
        "ref": "ch12 Sec 12.1; ch12.ppt (Slides 23–84); Lab_12.pdf (Title 12-1); Bronson Ch 12 (heterogeneous struct members, arrays inside structs, and = copy)"
      },
      {
        "premises": [
          "c-lang:ch8:2f465103",
          "c-lang:ch12:4e5d7787"
        ],
        "conclusion": "c-lang:ch12:f30e8d7d",
        "ref": "ch12 Sec 12.2; ch12.ppt (Slides 85–93); Bronson Ch 12 (combines struct member access with array initialization/static zero-default rules)"
      },
      {
        "premises": [
          "c-lang:ch6:f2c8a2bf",
          "c-lang:ch7:26f54b5d",
          "c-lang:ch11:d4dce4f1",
          "c-lang:ch12:4e5d7787",
          "c-lang:ch12:f30e8d7d"
        ],
        "conclusion": "c-lang:ch12:d98a6e0d",
        "ref": "ch12 Sec 12.3; ch12.ppt (Slides 111–115); Lab_12.pdf (Title 12-2); Bronson Ch 12 (pt->member == (*pt).member, ++pt->hours vs (pt++)->hours over struct arrays, return struct)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch2:093f9cd4",
          "c-lang:ch11:88912254",
          "c-lang:ch12:4e5d7787"
        ],
        "conclusion": "c-lang:ch12:d500f2ff",
        "ref": "ch12 Sec 12.4; ch12.ppt (Slides 118–170); Bronson Ch 12 (union shared byte layout/sizeof, tagged union in struct, *flag.uTax.text)"
      },
      {
        "premises": [
          "c-lang:ch11:88912254",
          "c-lang:ch12:4e5d7787",
          "c-lang:ch12:d98a6e0d",
          "c-lang:ch12:d500f2ff"
        ],
        "conclusion": "c-lang:ch12:e8b292e4",
        "ref": "ch12 Sec 12.4; ch12.ppt (Slides 171–176); Bronson Ch 12 (summarizes == on structs, inactive union reads, unallocated ptr member, *pt.member)"
      },
      {
        "premises": [
          "c-lang:ch2:093f9cd4",
          "c-lang:ch7:87b49a68",
          "c-lang:ch11:f0c69a01"
        ],
        "conclusion": "c-lang:ch13:8756cfb3",
        "ref": "ch13 Sec 13.1; ch13.ppt; Lab_13.pdf (Titles 13-1, 13-2); Bronson Ch 13 (heap lifetime vs stack/static, sizeof allocation, pointer indexing a[i])"
      },
      {
        "premises": [
          "c-lang:ch11:d4dce4f1",
          "c-lang:ch13:8756cfb3"
        ],
        "conclusion": "c-lang:ch13:47e39014",
        "ref": "ch13 Sec 13.1; ch13.ppt; Bronson Ch 13 (unchecked NULL, memory leaks, use-after-free, double/interior free)"
      },
      {
        "premises": [
          "c-lang:ch13:8756cfb3",
          "c-lang:ch13:47e39014"
        ],
        "conclusion": "c-lang:ch13:52fae1ba",
        "ref": "ch13 Sec 13.2; ch13.ppt; Lab_13.pdf (Title 13-3); Bronson Ch 13 (safe tmp = realloc(...) avoids overwriting original ptr and leaking on NULL)"
      },
      {
        "premises": [
          "c-lang:ch7:26f54b5d",
          "c-lang:ch12:4e5d7787",
          "c-lang:ch12:d98a6e0d",
          "c-lang:ch13:8756cfb3"
        ],
        "conclusion": "c-lang:ch13:ba24a606",
        "ref": "ch13 Sec 13.3; ch13.ppt; Bronson Ch 13 (self-referencing struct Node *, -> traversal, malloc/free, and Node **headRef mutation)"
      },
      {
        "premises": [
          "c-lang:ch4:92071d65",
          "c-lang:ch13:ba24a606"
        ],
        "conclusion": "c-lang:ch13:be6f1e2a",
        "ref": "ch13 Sec 13.3; ch13.ppt; Bronson Ch 13 (ordered list INSERT/DELETE splice pointers and guard cur->next != NULL via short-circuit &&)"
      },
      {
        "premises": [
          "c-lang:ch13:ba24a606"
        ],
        "conclusion": "c-lang:ch13:1f47127d",
        "ref": "ch13 Sec 13.4; ch13.ppt; Bronson Ch 13 (linked LIFO stack specializes head-only push/pop on self-referencing nodes)"
      },
      {
        "premises": [
          "c-lang:ch13:ba24a606"
        ],
        "conclusion": "c-lang:ch13:715ae000",
        "ref": "ch13 Sec 13.4; ch13.ppt; Bronson Ch 13 (linked FIFO queue specializes two-ended front/rear enqueue/serve on self-referencing nodes)"
      },
      {
        "premises": [
          "c-lang:ch1:3be92b9b",
          "c-lang:ch2:0738a7a4",
          "c-lang:ch3:4f239536"
        ],
        "conclusion": "c-lang:ch14:a91e19fa",
        "ref": "ch14 Sec 14.1 (Programs 14.1–14.2); ch14.ppt; Lab_14.pdf (Title 14-2); Bronson Ch 14 (bitwise &, |, ^, ~, <<, >> on binary/octal integer bits)"
      },
      {
        "premises": [
          "c-lang:ch3:4b478382",
          "c-lang:ch14:a91e19fa"
        ],
        "conclusion": "c-lang:ch14:f2ba43af",
        "ref": "ch14 Sec 14.1; ch14.ppt; Bronson Ch 14 (portable 1U << n bit masks and |=, &=, ^= compound assignments)"
      },
      {
        "premises": [
          "c-lang:ch3:fdf2d0fd",
          "c-lang:ch7:26f54b5d",
          "c-lang:ch8:65c59315",
          "c-lang:ch12:4e5d7787"
        ],
        "conclusion": "c-lang:ch14:ebb5c65c",
        "ref": "ch14 Sec 14.2; ch14.ppt; Lab_14.pdf (Title 14-1); Bronson Ch 14 (compiler typedef for arrays/structs/pointers contrasted with preprocessor #define)"
      },
      {
        "premises": [
          "c-lang:ch2:0738a7a4",
          "c-lang:ch3:fdf2d0fd",
          "c-lang:ch4:3138af24"
        ],
        "conclusion": "c-lang:ch14:a072f8fc",
        "partial": true,
        "scope": "Covers enumerated integer constants (enum vs #define) and the conditional ternary operator (?: vs if-else); excludes the unconditional jump statement goto.",
        "ref": "ch14 Sec 14.2; ch14.ppt; Bronson Ch 14 (partial: enum integer constants vs #define; ?: ternary expression vs if-else)"
      },
      {
        "premises": [
          "c-lang:ch2:3ef268ec",
          "c-lang:ch3:9fcac34d",
          "c-lang:ch3:fdf2d0fd",
          "c-lang:ch6:63ccdbde"
        ],
        "conclusion": "c-lang:ch14:bd5ed767",
        "ref": "ch14 Sec 14.3; ch14.ppt; Lab_14.pdf (Title 14-3); Bronson Ch 14 (parameterized macros depend on #define, operator precedence, i++ side effects, and call-overhead contrast)"
      },
      {
        "premises": [
          "c-lang:ch2:e13c2dcd",
          "c-lang:ch3:fdf2d0fd",
          "c-lang:ch6:18f3c5ed"
        ],
        "conclusion": "c-lang:ch14:53853e67",
        "ref": "ch14 Sec 14.3; ch14.ppt; Bronson Ch 14 (#ifndef/#define/#endif header guards prevent duplicate prototype/header inclusion via #include)"
      },
      {
        "premises": [
          "c-lang:ch2:e13c2dcd",
          "c-lang:ch9:b4ca8c7e",
          "c-lang:ch11:88912254"
        ],
        "conclusion": "c-lang:ch14:e5c217e5",
        "ref": "ch14 Sec 14.4 (Program 14.3); ch14.ppt; Bronson Ch 14 (main(int argc, char *argv[]) uses pointer arrays of strings + atoi/strtol conversion)"
      },
      {
        "premises": [
          "c-lang:ch1:abfa2476",
          "c-lang:ch2:574c840a",
          "c-lang:ch3:a0ddaa2a"
        ],
        "conclusion": "c-lang:ch15:2cec73e3",
        "ref": "ch15 Sec 15.1; ch15.ppt; Bronson Ch 15 (C++ <iostream> cout/cin contrast with C <stdio.h> printf/scanf)"
      },
      {
        "premises": [
          "c-lang:ch6:63ccdbde",
          "c-lang:ch6:18f3c5ed",
          "c-lang:ch7:26f54b5d",
          "c-lang:ch12:4e5d7787",
          "c-lang:ch13:8756cfb3"
        ],
        "conclusion": "c-lang:ch15:c2606a67",
        "ref": "ch15 Sec 15.1; ch15.ppt; Bronson Ch 15 (C++ references & contrast pass-by-value and pointer params, overloading extends C function prototypes, new/delete extend malloc/free)"
      },
      {
        "premises": [
          "c-lang:ch12:4e5d7787",
          "c-lang:ch15:2cec73e3",
          "c-lang:ch15:c2606a67"
        ],
        "conclusion": "c-lang:ch15:ba7c4168",
        "ref": "ch15 Sec 15.2; ch15.ppt; Bronson Ch 15 (C++ classes extend C structs with private/public/protected encapsulation and constructors/destructors)"
      },
      {
        "premises": [
          "c-lang:ch15:c2606a67",
          "c-lang:ch15:ba7c4168"
        ],
        "conclusion": "c-lang:ch15:1eea6d96",
        "ref": "ch15 Sec 15.3 (course C++11 override extension); ch15.ppt; Bronson Ch 15 (inheritance, pure virtual functions, and virtual destructors for delete via base*)"
      },
      {
        "premises": [
          "c-lang:ch9:57782d4c",
          "c-lang:ch13:52fae1ba",
          "c-lang:ch13:ba24a606",
          "c-lang:ch13:1f47127d",
          "c-lang:ch13:715ae000",
          "c-lang:ch15:2cec73e3",
          "c-lang:ch15:ba7c4168"
        ],
        "conclusion": "c-lang:ch15:60ff9a13",
        "partial": true,
        "scope": "Covers STL containers (std::string, std::vector, std::list, std::stack, std::queue) replacing Ch 9 C strings and Ch 13 dynamic arrays/linked structures using C++ classes and destructors; excludes the comparative C vs. C++ domain selection guide.",
        "ref": "ch15 Sec 15.3; ch15.ppt; Bronson Ch 15 (partial: STL containers vs Ch 9/Ch 13 C structures)"
      }
    ]
  };
})();

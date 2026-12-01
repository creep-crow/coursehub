/* Course: c-lang | ch01.js — registered via CourseHub.data("c-lang").ch1 */
CourseHub.data("c-lang").ch1 = {
  id: "ch1",
  number: "Chapter 1",
  titleEn: "Introduction to Computer Programming",
  titleZh: "第一章：计算机编程导论",
  subtitleEn: "From ENIAC & EDSAC to ANSI C: hardware architecture, machine/assembly/high-level languages, compilers vs interpreters, the 4-phase Software Development Process, 6 required documents, backup strategies, and algorithms.",
  subtitleZh: "从电子管计算机到 ANSI C：硬件五大部件、机器语言与汇编助记符、编译链接与解释执行、软件开发四阶段与四大控制结构、六大必备文档、备份策略及算法表达。",
  examWeight: "概念必考（选择题与简答题高频，约 5–10 分）",
  keyTakeaways: [
    {
      en: "ENIAC (1946) used 18,000 vacuum tubes and weighed 30 tons; EDSAC (1949) was an early practical stored-program computer; the Manchester Baby demonstrated stored-program execution in 1948. Hardware evolved from vacuum tubes $\\to$ transistors $\\to$ integrated circuits (ICs).",
      zh: "ENIAC（1946 年）使用 18,000 只电子管、重达 30 吨；EDSAC（1949）是早期实用的存储程序计算机；Manchester Baby 已于 1948 年演示存储程序运行。硬件经历了“电子管 $\\to$ 晶体管 $\\to$ 集成电路（IC）”三次关键飞跃。"
    },
    {
      en: "A bit is 0 or 1; 1 byte = 8 bits ($2^8 = 256$ distinct patterns). RAM is volatile main memory; CPU consists of Control Unit (CU) and Arithmetic & Logic Unit (ALU). The bootstrap loader permanently resides in ROM.",
      zh: "最小数据单位是位（bit，0 或 1），8 位构成 1 字节（Byte，可表示 $2^8 = 256$ 种编码模式）。主存 RAM 具有易失性（断电丢失）；CPU 由控制器（CU）和算术逻辑单元（ALU）组成；引导加载程序（Bootstrap Loader）永久固化在只读存储器 ROM 中。"
    },
    {
      en: "Machine language instructions consist of an opcode + operands. Compiler translates the entire source program into an object program, which the Linker combines with library code into an executable program.",
      zh: "机器语言指令由操作码（Opcode）与操作数/地址组成。编译器（Compiler）将高级语言源程序整体翻译为目标程序（Object Program），再由链接器（Linker）结合库代码生成可执行程序（Executable Program）。"
    },
    {
      en: "The Software Development Process has 4 phases: I. Specify Requirements, II. Design & Development (4 steps: Analyze, Select algorithm, Write code, Test & debug), III. Documentation (6 documents), IV. Maintenance. Any algorithm can be built from 4 control structures: Sequence, Selection, Iteration (Repetition), and Invocation.",
      zh: "软件开发过程包含 4 个阶段：I. 明确需求、II. 设计与开发（含 4 步：分析问题、选择算法、编写程序、测试与调试）、III. 文档编写（6 份必备文档）、IV. 维护。任何算法均可由 4 种基本控制结构组合而成：顺序（Sequence）、选择（Selection）、循环/重复（Iteration/Repetition）与调用（Invocation）。"
    }
  ],
  sections: [
    {
      id: "1.1",
      titleEn: "1.1 Brief History of Computers & Hardware Architecture",
      titleZh: "1.1 计算机简史与硬件体系结构",
      intuition: {
        en: String.raw`<p>Why study hardware in a C programming course? Because unlike Python or Java, <strong>C was designed to sit right on top of the hardware</strong>: variables are named boxes in Main Memory (RAM), pointers are raw memory addresses, and data types correspond directly to how many bytes the CPU's Arithmetic and Logic Unit (ALU) processes at once.</p>
        <p>Think of a computer as a workshop: <strong>Secondary Storage (Disk/SSD)</strong> is the warehouse where tools and blueprints sit permanently; <strong>Main Memory (RAM)</strong> is the workbench where active materials must be placed before work begins (and cleared when power goes off); the <strong>CPU Control Unit</strong> is the foreman reading instructions one by one; and the <strong>ALU</strong> is the craftsman performing calculations.</p>`,
        zh: String.raw`<p>为什么学 C 语言要先懂计算机硬件？因为 C 语言被称为<strong>“贴近硬件的高级语言”</strong>——C 语言中的变量就是主存（RAM）里带名字的字节格子，指针就是内存单元的物理/虚拟地址，数据类型直接决定了 CPU 的算术逻辑单元（ALU）一次读取几个字节。</p>
        <p>你可以把计算机想象成一座工厂车间：<strong>外存（Secondary Storage，硬盘/固态）</strong>是永久存放图纸与原料的大仓库；<strong>主存（Main Memory / RAM）</strong>是施工操作台——任何程序想要运行，必须先从仓库搬上操作台（但断电后操作台会清空，即“易失性 Volatile”）；<strong>CPU 控制器（Control Unit）</strong>是按步骤发号施令的工头；<strong>算术逻辑单元（ALU）</strong>则是真正动手做加减乘除和大小比较的工匠。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 1.1 — Milestones: ENIAC, EDSAC & Semiconductor Evolution",
          labelZh: "核心概念 1.1 —— 历史里程碑：ENIAC、EDSAC 与硬件三代演进",
          contentEn: String.raw`<ul>
            <li><strong>ENIAC (1946)</strong> — <em>Electronic Numerical Integrator and Computer</em>: The first general-purpose electronic computer. It contained <strong>18,000 vacuum tubes</strong> and weighed <strong>30 tons</strong>. Programming it required physically rewiring switches and cables.</li>
            <li><strong>EDSAC (1949)</strong> — <em>Electronic Delay Storage Automatic Calculator</em>: Incorporated a form of <strong>electronic memory</strong> (stored-program concept), allowing both instructions and data to be loaded into memory and run much more easily.</li>
            <li><strong>Hardware Generations:</strong> The technological transition from <strong>vacuum tubes $\to$ solid-state transistors $\to$ integrated circuits (ICs / microchips)</strong> drastically reduced size and cost while exponentially increasing speed and reliability.</li>
          </ul>
          <pre class="code-snippet">/* Program 1.0: Hello, Computer History! */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("Hello, Computer History!\n");
    printf("ENIAC: 1946, 18000 vacuum tubes, 30 tons.\n");
    printf("EDSAC: 1949, ran stored programs.\n");
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>ENIAC（1946 年）</strong>——<em>电子数字积分计算机（Electronic Numerical Integrator and Computer）</em>：第一台通用电子计算机，使用了 <strong>18,000 只电子管（Vacuum Tubes）</strong>，重达 <strong>30 吨</strong>。早期编程需要人工插拔电缆和拨动开关。</li>
            <li><strong>EDSAC（1949 年）</strong>——<em>电子延迟存储自动计算机（Electronic Delay Storage Automatic Calculator）</em>：采用了<strong>存储器（Memory）</strong>（冯·诺依曼“存储程序”思想），使程序指令和数据都能存入内存并自动执行。</li>
            <li><strong>元器件三阶段演进：</strong>从<strong>电子管（Vacuum Tubes）$\to$ 晶体管（Transistors）$\to$ 集成电路（Integrated Circuits, ICs）</strong>的飞跃，使计算机体积缩小、成本骤降，从而走进个人桌面。</li>
          </ul>
          <pre class="code-snippet">/* 程序 1.0：致敬计算机历史 */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("Hello, Computer History!\n");
    printf("ENIAC: 1946, 18000 vacuum tubes, 30 tons.\n");
    printf("EDSAC: 1949, ran stored programs.\n");
    return 0;
}</pre>`,
          noteEn: String.raw`EDSAC (1949) was an early practical stored-program computer. The Manchester Baby ran a stored program in 1948; do not identify EDSAC as the first demonstration of stored-program electronic memory.`,
          noteZh: String.raw`EDSAC（1949）是早期实用的存储程序计算机。Manchester Baby 已于 1948 年运行存储程序，不应将 EDSAC 写成首次演示该技术的计算机。`
        },
        {
          type: "definition",
          labelEn: "Concept 1.2 — Bits, Bytes, Character Codes & The Five Hardware Units",
          labelZh: "核心概念 1.2 —— 位、字节、字符编码与计算机硬件五大部件",
          contentEn: String.raw`<p><strong>Data Representation (Bits &amp; Bytes):</strong></p>
          <ul>
            <li><strong>Bit (Binary Digit):</strong> The smallest and most basic data item in a computer, representing an open or closed switch ($0$ or $1$).</li>
            <li><strong>Byte:</strong> A grouping of <strong>8 bits</strong>. A single byte can represent any one of $2^8 = 256$ distinct bit patterns.</li>
            <li><strong>Character Codes (e.g., ASCII, ANSI, Unicode):</strong> Collections of patterns of $0$s and $1$s used to represent letters, single digits, and symbols (e.g., <code>'A'</code> is $65 = \text{01000001}_2$, <code>'a'</code> is $97 = \text{01100001}_2$).</li>
            <li><strong>Word:</strong> Combines 1 or more bytes (typically 2, 4, or 8 bytes) into a single unit addressed and processed by the CPU.</li>
          </ul>
          <p><strong>Major Hardware Components:</strong></p>
          <ol>
            <li><strong>Main Memory Unit (RAM — Random Access Memory):</strong> Stores active programs and data as a sequence of bytes. A program <em>must reside in main memory</em> to operate on the computer. Every section can be accessed randomly as quickly as any other, but RAM is <strong>volatile</strong> (data is lost when power is turned off).</li>
            <li><strong>Central Processing Unit (CPU / Microprocessor):</strong> Constructed on a single microchip, consisting of two sub-units:
              <ul>
                <li><strong>Control Unit (CU):</strong> Directs and monitors overall operation, keeps track of where the next instruction resides in memory, issues read/write signals, and executes instructions.</li>
                <li><strong>Arithmetic and Logic Unit (ALU):</strong> Performs all computations (addition, subtraction, multiplication, division) and logical comparisons ($<, >, ==$).</li>
              </ul>
            </li>
            <li><strong>Input/Output (I/O) Unit:</strong> The interface to which peripheral devices (keyboards, mice, console screens, printers) are attached.</li>
            <li><strong>Secondary Storage:</strong> Permanent (non-volatile) storage for programs and data (magnetic hard disks with spinning platters, SSDs, optical CD-ROMs, magnetic tape). A <strong>Direct Access Storage Device (DASD)</strong> (such as a hard disk) allows reading or writing any file independent of its position on the medium.</li>
          </ol>`,
          contentZh: String.raw`<p><strong>底层数据表示（Bit、Byte 与 Word）：</strong></p>
          <ul>
            <li><strong>位（Bit，比特）：</strong>计算机中最小、最基本的数据单位，对应电路开关的断开或闭合（取值为 $0$ 或 $1$）。</li>
            <li><strong>字节（Byte）：</strong>由 <strong>8 个位（8 bits）</strong>组合而成的单位，可表示 $2^8 = 256$ 种不同的 0/1 组合模式。</li>
            <li><strong>字符编码（Character Codes，如 ASCII 码）：</strong>用一串 0 和 1 的模式表示字母、数字和符号（例如标准 ASCII 码中 <code>'A'</code> 为 65，<code>'a'</code> 为 97，<code>'0'</code> 为 48）。</li>
            <li><strong>字（Word）：</strong>将 1 个或多个字节（通常为 2、4 或 8 字节）组合成一个整体处理单元。</li>
          </ul>
          <p><strong>计算机硬件核心部件：</strong></p>
          <ol>
            <li><strong>主存储器（Main Memory Unit，简称内存 / RAM）：</strong>按字节序列存储数据与指令。<strong>任何程序必须先装入主存才能运行！</strong>随机存取存储器（RAM）支持任意位置等速访问，但具有<strong>易失性（Volatile）</strong>——断电后数据全部丢失。容量通常以 MB 或 GB 计。</li>
            <li><strong>中央处理器（CPU，集成在单块微芯片上称为微处理器 Microprocessor）：</strong>
              <ul>
                <li><strong>控制单元 / 控制器（Control Unit, CU）：</strong>指挥并监控计算机整体运行，追踪下一条指令在内存中的位置，向其他部件发出读写控制信号并执行指令。</li>
                <li><strong>算术逻辑单元 / 运算器（Arithmetic and Logic Unit, ALU）：</strong>负责执行所有的算术运算（加减乘除）与逻辑比较运算。</li>
              </ul>
            </li>
            <li><strong>输入/输出单元（I/O Unit）：</strong>连接外部设备（Peripheral Devices，如键盘、显示器、打印机）与主机的接口。</li>
            <li><strong>辅助存储器 / 外存（Secondary Storage）：</strong>用于永久保存程序与数据（如磁盘、固态硬盘、光盘、磁带）。其中磁盘属于<strong>直接存取存储设备（DASD）</strong>，可直接读写任意文件而无需像磁带那样顺序倒带。</li>
          </ol>`,
          noteEn: String.raw`Remember the distinction: <strong>RAM</strong> is fast, random-access, and <strong>volatile</strong>; <strong>ROM</strong> is read-only and <strong>non-volatile</strong>; <strong>Secondary Storage (DASD)</strong> is large, permanent, and <strong>non-volatile</strong>.`,
          noteZh: String.raw`必背区分：<strong>主存 RAM</strong> 速度快、随机访问但<strong>断电即失（Volatile）</strong>；<strong>ROM</strong> 只读且<strong>断电不失</strong>；<strong>外存（硬盘 DASD）</strong>容量大、永久保存但必须先调入 RAM 才能被 CPU 执行。`
        }
      ]
    },
    {
      id: "1.2",
      titleEn: "1.2 Machine Language, Assembly & Executable Programs",
      titleZh: "1.2 机器语言、汇编语言与可执行程序生成链路",
      intuition: {
        en: String.raw`<p>Why don't we write programs in pure binary $0$s and $1$s anymore? Because a single addition in <strong>machine language</strong> looks like <code>11000000000000000001000000000010</code>! Even a tiny typo in one bit changes the instruction or corrupts a memory address.</p>
        <p>To rescue humans, computer scientists built two layers of translation: first <strong>Assembly Language</strong> (replacing binary opcodes with English mnemonics like <code>LOAD</code>, <code>ADD</code>, <code>MUL</code>, <code>STORE</code>), and then <strong>High-Level Languages</strong> like C (where <code>answer = (first + second) * factor;</code> compiles into multiple machine instructions automatically).</p>`,
        zh: String.raw`<p>计算机内部只认识由 $0$ 和 $1$ 组成的<strong>机器语言（Machine Language）</strong>。如果直接用二进制写程序，哪怕写错一个 0 或 1，程序就会彻底崩溃且极难排查。为此，人类发明了两层抽象阶梯：</p>
        <ul>
          <li>第一级台阶：<strong>汇编语言（Assembly Language）</strong>——用 <code>LOAD</code>、<code>ADD</code>、<code>MUL</code>、<code>STORE</code> 等英文助记符代替二进制操作码（Opcode），用标签代替内存地址；</li>
          <li>第二级台阶：<strong>高级语言（High-Level Language，如 C 语言）</strong>——一行 C 代码 <code>int sum = a + b;</code> 会由<strong>编译器（Compiler）</strong>与<strong>链接器（Linker）</strong>自动翻译成多条底层机器指令。</li>
        </ul>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 1.3 — Machine Language (Opcode + Operands) vs Assembly Language",
          labelZh: "核心概念 1.3 —— 机器语言（操作码 + 操作数）与汇编语言助记符",
          contentEn: String.raw`<p><strong>Machine Language:</strong> A computer's internal language consisting solely of binary numbers ($0$s and $1$s). An <strong>executable program</strong> is a program in machine language that can operate a computer directly. Each machine instruction has two parts:</p>
          <ul>
            <li><strong>Opcode (Operation Code):</strong> The initial bits telling the CPU <em>what operation</em> to perform (e.g., load, add, multiply, store).</li>
            <li><strong>Operands / Addresses:</strong> The remaining bits holding the data values or memory addresses to operate on.</li>
          </ul>
          <pre class="code-snippet">/* Example two-instruction 32-bit machine language program: */
11000000000000000001000000000010
11110000000000000010000000000011</pre>
          <p><strong>Assembly Language:</strong> Uses word-like symbols (<strong>mnemonics</strong>) for opcodes and decimal numbers or symbolic labels for memory addresses. For example, computing $\text{answer} = (\text{first} + \text{second}) \times \text{factor}$ in assembly:</p>
          <pre class="code-snippet">LOAD  first
ADD   second
MUL   factor
STORE answer</pre>
          <p>Both machine language and assembly language are classified as <strong>low-level languages</strong> because their instructions are directly tied to one specific type of computer processor (CPU architecture).</p>`,
          contentZh: String.raw`<p><strong>机器语言（Machine Language）：</strong>计算机唯一的内部母语，完全由二进制数（$0$ 和 $1$）编写。能够直接指挥计算机运行的程序称为<strong>可执行程序（Executable Program）</strong>。每条机器指令包含两部分：</p>
          <ul>
            <li><strong>操作码（Opcode / Operation Code）：</strong>指令开头的比特位，告诉 CPU 要执行<strong>什么操作</strong>（如读取、相加、相乘、存储）。</li>
            <li><strong>操作数或内存地址（Operands / Addresses）：</strong>后续比特位，指明参与运算的数据或内存单元地址。</li>
          </ul>
          <pre class="code-snippet">/* 包含两条 32 位指令的简单机器语言程序示例： */
11000000000000000001000000000010
11110000000000000010000000000011</pre>
          <p><strong>汇编语言（Assembly Language）：</strong>用类似单词的助记符（Mnemonics）代替二进制操作码，用标签（Labels）代替内存地址。例如计算 $\text{answer} = (\text{first} + \text{second}) \times \text{factor}$ 的四步汇编程序：</p>
          <pre class="code-snippet">LOAD  first    /* 将 first 的值加载到寄存器 */
ADD   second   /* 加上 second 的值 */
MUL   factor   /* 乘以 factor 的值 */
STORE answer   /* 将结果存入 answer 内存单元 */</pre>
          <p>机器语言和汇编语言统称为<strong>低级语言（Low-Level Languages）</strong>，因为它们的指令集与特定型号的 CPU 硬件架构强绑定，不可跨平台直接移植。汇编语言源程序需要通过<strong>汇编器（Assembler）</strong>翻译为机器语言。</p>`
        },
        {
          type: "theorem",
          labelEn: "Concept 1.4 — High-Level Languages: Compiler, Object Program, Linker & Interpreter",
          labelZh: "核心概念 1.4 —— 高级语言翻译机制：编译器、目标程序、链接器与解释器",
          contentEn: String.raw`<p>Programs written in a computer language (like C) are called <strong>source programs</strong> or <strong>source code</strong>. High-level languages are translated into machine code in one of two ways:</p>
          <ol>
            <li><strong>Interpreted Language (Interpreter):</strong> Each statement in the high-level source program is translated individually and <em>executed immediately</em> upon translation before moving to the next statement.</li>
            <li><strong>Compiled Language (Compiler + Linker, used by C):</strong> All statements in a high-level source program are translated <em>as a complete unit</em> before any individual statement is executed:
              <ul>
                <li><strong>Source Program (<code>.c</code>) $\xrightarrow{\text{Compiler}}$ Object Program (<code>.obj</code> / <code>.o</code>):</strong> The machine language version of your source code.</li>
                <li><strong>Object Program + Library Code $\xrightarrow{\text{Linker}}$ Executable Program (<code>.exe</code> / <code>a.out</code>):</strong> The <strong>linker</strong> combines additional precompiled machine language code (such as standard library functions like <code>printf()</code>) with the object program to create a final executable program.</li>
              </ul>
            </li>
          </ol>
          <pre class="code-snippet">/* The C high-level equivalent of the machine instructions above */
#include &lt;stdio.h&gt;

int main(void)
{
    int a = 2;   /* 00000010 (8-bit binary representation) */
    int b = 3;   /* 00000011 */
    int sum = a + b;
    printf("a + b = %d\n", sum);   /* prints: a + b = 5 */
    return 0;
}</pre>`,
          contentZh: String.raw`<p>用计算机语言编写的程序称为<strong>源程序（Source Program）</strong>或<strong>源代码（Source Code）</strong>。高级语言转换为机器指令主要有两种方式：</p>
          <ol>
            <li><strong>解释型语言与解释器（Interpreter）：</strong>对源程序中的每一条语句逐条翻译，且<strong>每翻译完一条就立即执行一条</strong>（不生成独立的目标文件）。</li>
            <li><strong>编译型语言与编译器（Compiler，C 语言采用此方式）：</strong>在执行任何语句之前，先将整个高级语言源程序<strong>作为一个完整单元全部翻译</strong>完毕：
              <ul>
                <li><strong>源程序（<code>.c</code>）$\xrightarrow{\text{编译器 Compiler}}$ 目标程序（Object Program，<code>.obj</code> / <code>.o</code>）：</strong>源代码对应的机器语言版本（但尚未包含库函数实现）。</li>
                <li><strong>目标程序 + 库代码 $\xrightarrow{\text{链接器 Linker}}$ 可执行程序（Executable Program，<code>.exe</code>）：</strong><strong>链接器（Linker）</strong>将额外的机器语言代码（如标准库中的 <code>printf</code> 实现）与目标程序合并，生成最终可直接运行的可执行文件。</li>
              </ul>
            </li>
          </ol>
          <pre class="code-snippet">/* 上述机器语言加法对应的 C 语言高级源程序 */
#include &lt;stdio.h&gt;

int main(void)
{
    int a = 2;   /* 二进制 00000010 */
    int b = 3;   /* 二进制 00000011 */
    int sum = a + b;
    printf("a + b = %d\n", sum);   /* 输出: a + b = 5 */
    return 0;
}</pre>`,
          noteEn: String.raw`<strong>Procedural vs Object-Oriented Languages:</strong> In a <strong>procedural language</strong>, instructions are grouped into self-contained units called <strong>procedures</strong> (also called <em>functions</em> or <em>methods</em>) that accept input data and transform it into output. A high-level procedural language (like C) that enforces structured guidelines is a <strong>structured language</strong>. Languages like C++, Java, C#, and Visual Basic are <strong>object-oriented languages</strong>.`,
          noteZh: String.raw`<strong>过程式语言 vs 面向对象语言：</strong>将指令组织成独立自包含单元——<strong>过程（Procedures，在 C 中称为函数 Functions）</strong>的语言称为<strong>过程式语言（Procedural Language）</strong>；遵循结构化规范的高级过程式语言称为<strong>结构化语言（Structured Language，C 语言即其代表）</strong>；而 C++、Java、C# 等则属于<strong>面向对象语言（Object-Oriented Languages）</strong>。`
        }
      ]
    },
    {
      id: "1.3",
      titleEn: "1.3 System Software vs Application Software & Bootstrap Loader",
      titleZh: "1.3 系统软件 vs 应用软件与 ROM 引导加载程序",
      intuition: {
        en: String.raw`<p>When you write a C program that calls <code>printf("I am application software.\n");</code>, your program does not directly command the monitor's pixels to light up. Instead, your program is <strong>Application Software</strong> sitting on top of a stack of <strong>System Software</strong>: <code>printf()</code> calls the C standard library (<code>libc</code>) $\to$ invokes an Operating System kernel system call (<code>write()</code>) $\to$ talks to the Display Device Driver $\to$ hardware monitor.</p>`,
        zh: String.raw`<p>当你写下一行 <code>printf("I am application software.\n");</code> 时，你的 C 程序并没有直接去控制显示器的硬件显存，因为你的程序属于<strong>应用软件（Application Software）</strong>，它必须依赖底层的<strong>系统软件（System Software）</strong>逐层传递：<code>printf()</code> 调用 C 标准库（<code>libc</code>）$\to$ 触发操作系统内核系统调用（<code>write()</code> syscall）$\to$ 交由显卡/终端设备驱动程序（Device Driver）$\to$ 点亮屏幕像素。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 1.5 — Application Software, System Software, ROM Bootstrap Loader & OS",
          labelZh: "核心概念 1.5 —— 应用软件、系统软件、ROM 引导加载程序与操作系统",
          contentEn: String.raw`<ul>
            <li><strong>Application Software:</strong> Programs written to perform particular tasks required by users (e.g., word processors, web browsers, games, and the C programs you write).</li>
            <li><strong>System Software:</strong> The collection of programs that must be readily available to any computer system to enable the computer to operate (e.g., the Operating System, device drivers, C runtime library).</li>
            <li><strong>Bootstrap Loader (in ROM):</strong> Internally contained in <strong>ROM (Read-Only Memory)</strong>, the bootstrap loader is a permanent, automatically executed component of the computer's system software. When you power on a computer, RAM is empty, so the bootstrap loader in ROM runs first to locate and load the operating system from disk into RAM.</li>
            <li><strong>Operating System (OS):</strong> The core set of system programs used to operate and control a computer.
              <ul>
                <li><strong>Multiuser system:</strong> Handles multiple users concurrently.</li>
                <li><strong>Multiprogrammed / Multitasking system:</strong> Permits each user to run multiple programs simultaneously.</li>
              </ul>
            </li>
          </ul>
          <pre class="code-snippet">/* Your C program is APPLICATION software relying on SYSTEM software */
#include &lt;stdio.h&gt;

int main(void)
{
    /* Call stack: printf() -> libc (system) -> OS kernel -> device driver */
    printf("I am application software.\n");
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>应用软件（Application Software）：</strong>为完成用户特定任务而编写的程序（如文字处理软件、浏览器、游戏以及你编写的 C 程序）。</li>
            <li><strong>系统软件（System Software）：</strong>为使计算机系统能够正常运转而必须随时可用的程序集合（如操作系统、设备驱动程序、C 运行时标准库）。</li>
            <li><strong>引导加载程序（Bootstrap Loader，固化在 ROM 中）：</strong>永久保存在<strong>只读存储器（ROM）</strong>中、开机时自动执行的系统软件组件。为什么必须在 ROM 而非硬盘或 RAM 中？因为刚通电时 RAM 为空，且计算机还没加载磁盘驱动，无法直接读取硬盘，必须靠 ROM 中永不丢失的 Bootstrap Loader 先运行并把操作系统从硬盘加载到 RAM 中！</li>
            <li><strong>操作系统（Operating System, OS）：</strong>用于操作和控制计算机的核心系统程序集合。支持多用户并发使用的称为<strong>多用户系统（Multiuser System）</strong>；允许每个用户同时运行多个程序的称为<strong>多道程序/多任务系统（Multiprogrammed and Multitasking Systems）</strong>。</li>
          </ul>
          <pre class="code-snippet">/* 你的 C 程序属于应用软件，通过系统软件层与硬件交互 */
#include &lt;stdio.h&gt;

int main(void)
{
    /* 调用链：printf() -> C标准库(libc) -> 操作系统内核(syscall) -> 设备驱动 */
    printf("I am application software.\n");
    return 0;
}</pre>`
        }
      ]
    },
    {
      id: "1.4",
      titleEn: "1.4 The C Programming Language (Bell Labs, ANSI C & C++)",
      titleZh: "1.4 C 语言的诞生与发展（贝尔实验室、ANSI C 与 C++）",
      intuition: {
        en: String.raw`<p>Why is C still one of the most influential languages 50 years after its birth? Because it bridges two worlds: it gives you high-level structured control constructs (<code>if</code>, <code>while</code>, <code>for</code>, functions) while still letting you <strong>"see into" a computer's memory and directly alter data stored in it</strong> via pointers and bitwise operations. That is why the Linux kernel, Git, Python's interpreter (CPython), SQLite, PostgreSQL, and Redis are all written in C.</p>`,
        zh: String.raw`<p>为什么诞生于半个世纪前的 C 语言至今仍是系统编程的王者？因为它兼具<strong>高级语言的结构化可读性</strong>与<strong>底层硬件的直接操控力</strong>：它既提供清晰的 <code>if</code>、<code>while</code>、<code>for</code> 控制结构，又允许程序员通过指针<strong>“看穿（see into）”计算机内存并直接修改内存中的数据</strong>。Linux 内核、Git、Python 解释器、MySQL、Redis 等底层基石全部由 C 语言写成。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 1.6 — Origins of C, ANSI C Standard & C++",
          labelZh: "核心概念 1.6 —— C 语言三位先驱、ANSI C 标准与 C++ 的演进",
          contentEn: String.raw`<ul>
            <li><strong>1970s at AT&amp;T Bell Laboratories:</strong> Developed primarily by <strong>Dennis Ritchie</strong> from Ken Thompson’s B language. Ritchie and <strong>Brian Kernighan</strong> coauthored the 1978 book <em>The C Programming Language</em> (K&amp;R).</li>
            <li><strong>Key Characteristics of C:</strong>
              <ol>
                <li>High-level <strong>structured language</strong> with a small, clean core (32 reserved keywords in C90; later standards add more).</li>
                <li>Can directly access internal computer hardware and memory addresses via pointers.</li>
                <li>Compiles to fast, efficient native machine code.</li>
              </ol>
            </li>
            <li><strong>ANSI C:</strong> Standardized by the <strong>American National Standards Institute (ANSI)</strong> (ANSI X3.159-1989 / ISO C90), ensuring portability across compilers and platforms.</li>
            <li><strong>C++ (1980s):</strong> Developed by <strong>Bjarne Stroustrup</strong> at AT&amp;T Bell Labs as "C with object-oriented capabilities".</li>
          </ul>
          <pre class="code-snippet">/* Classic K&amp;R "Hello, World!" (1978) in modern ANSI C form */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("Hello, World!\n");
    return 0;
}</pre>`,
          contentZh: String.raw`<ul>
            <li><strong>20 世纪 70 年代于 AT&amp;T 贝尔实验室（Bell Laboratories）：</strong>主要由 <strong>Dennis Ritchie</strong> 在 Ken Thompson 的 B 语言基础上开发；Ritchie 与 <strong>Brian Kernighan</strong> 于 1978 年合著《The C Programming Language》（K&amp;R）。</li>
            <li><strong>C 语言的三大核心特征：</strong>
              <ol>
                <li><strong>高级结构化语言（High-level structured language）</strong>，核心精炼（C90 有 32 个关键字，后续标准有所增加）。</li>
                <li>能够<strong>访问计算机内部硬件</strong>，允许程序员“看进（see into）”内存并直接修改其中的数据。</li>
                <li>直接编译为高效的本地机器码。</li>
              </ol>
            </li>
            <li><strong>ANSI C 标准：</strong>由<strong>美国国家标准学会（American National Standards Institute, ANSI）</strong>制定并维护标准，保证了 C 程序在不同硬件平台间的可移植性。</li>
            <li><strong>C++ 的诞生（20 世纪 80 年代）：</strong>同在 AT&amp;T 工作的 <strong>Bjarne Stroustrup</strong> 开发了 <strong>C++</strong>——即带有面向对象（Object-Oriented）特性的 C 语言扩展。</li>
          </ul>
          <pre class="code-snippet">/* 源自 1978 年 K&amp;R 经典的 "Hello, World!" 标准 ANSI C 写法 */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("Hello, World!\n");
    return 0;
}</pre>`
        }
      ]
    },
    {
      id: "1.5",
      titleEn: "1.5 The Software Development Process & Four Control Structures",
      titleZh: "1.5 软件开发过程四阶段与四大基本控制结构",
      intuition: {
        en: String.raw`<p>Every discipline has a systematic method for solving problems: in science it is the <em>scientific method</em>; in engineering it is the <em>systems approach</em>; in professional programming it is the <strong>Software Development Process</strong>.</p>
        <p>Beginners often jump straight to the keyboard and start typing C code—which is actually the #1 Common Programming Error in Chapter 1! In reality, writing code is only <strong>Step 3 of Phase II</strong>.</p>`,
        zh: String.raw`<p>每个学科都有系统化解决问题的科学方法：在自然科学中称为<strong>科学方法（Scientific Method）</strong>，在工程学中称为<strong>系统工程方法（Systems Approach）</strong>，而在专业软件开发中则称为<strong>软件开发过程（Software Development Process）</strong>。</p>
        <p>初学者最常犯的头号错误就是拿到题目立刻敲代码。实际上，“编写代码”仅仅是第二阶段（设计与开发）里的第 3 小步！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 1.7 — The Four Phases of Software Development & Four Steps of Phase II",
          labelZh: "核心概念 1.7 —— 软件开发四大阶段（Phase I–IV）与开发四步曲（Step 1–4）",
          contentEn: String.raw`<p>The software development procedure consists of <strong>four phases</strong>:</p>
          <ol>
            <li><strong>Phase I: Specify the Program's Requirements</strong> — Begins with a problem statement or program requirement. Clarify vague requests (e.g., "We need a program about circles") by defining <em>exact outputs to be produced</em> and <em>inputs to be provided</em>.</li>
            <li><strong>Phase II: Design and Development</strong> — Divided into <strong>four systematic steps</strong>:
              <ul>
                <li><strong>Step 1: Analyze the problem</strong> — Understand (a) required outputs, (b) required input data, (c) formulas relating inputs to outputs, and perform a hand calculation.</li>
                <li><strong>Step 2: Select an overall solution algorithm</strong> — Express the step-by-step logic using pseudocode or flowcharts.</li>
                <li><strong>Step 3: Write the program (code the algorithm)</strong> — Translate the algorithm into C source code using fundamental control structures.</li>
                <li><strong>Step 4: Test and correct the program</strong> — A program error is called a <strong>bug</strong>. If an error is found, initiate <strong>debugging</strong>: locating, correcting, and verifying the correction using comprehensive test data.</li>
              </ul>
            </li>
            <li><strong>Phase III: Documentation</strong> — Produce the six required documents so users and future programmers can use and understand the software.</li>
            <li><strong>Phase IV: Maintenance</strong> — Correct bugs discovered in production, modify or enhance features. Ease of maintenance is directly tied to how easily the code can be read and understood.</li>
          </ol>`,
          contentZh: String.raw`<p>软件开发过程由以下<strong>四个阶段（Four Phases）</strong>组成：</p>
          <ol>
            <li><strong>阶段 I：明确程序需求（Specify the Program's Requirements）</strong>——从问题陈述或需求出发，将含糊的要求（例如主管发邮件说“写个处理圆的程序”）澄清为明确的<strong>输出信息（Outputs）</strong>与<strong>输入数据（Inputs）</strong>。</li>
            <li><strong>阶段 II：设计与开发（Design and Development）</strong>——细分为<strong>四个标准步骤</strong>：
              <ul>
                <li><strong>第 1 步：分析问题（Analyze the problem）</strong>——明确所需输出、所需输入、连接输入与输出的数学公式，并进行手工验算（Hand calculation）。</li>
                <li><strong>第 2 步：选择总体求解算法（Select an overall solution algorithm）</strong>——用伪代码或流程图设计分步逻辑。</li>
                <li><strong>第 3 步：编写程序（Write the program / Code the algorithm）</strong>——将算法翻译为 C 语言程序代码。</li>
                <li><strong>第 4 步：测试与修正程序（Test and correct the program）</strong>——程序中的错误称为 <strong>Bug（缺陷/臭虫）</strong>。发现错误后启动<strong>调试（Debugging）</strong>：定位错误、修正错误并设计测试数据集验证修正结果。</li>
              </ul>
            </li>
            <li><strong>阶段 III：文档编写（Documentation）</strong>——整理六份标准技术与用户文档。</li>
            <li><strong>阶段 IV：维护（Maintenance）</strong>——在软件交付后进行纠错、修改或功能增强。程序越清晰易读，维护成本越低。</li>
          </ol>`
        },
        {
          type: "theorem",
          labelEn: "Concept 1.8 — The Four Fundamental Control Structures",
          labelZh: "核心概念 1.8 —— 构造任何程序的四大基本控制结构",
          contentEn: String.raw`<p>During Phase II Step 3 (writing the program), any algorithm in C can be built from combinations of <strong>four standardized flow-of-control structures</strong>:</p>
          <ol>
            <li><strong>Sequence structure (Normal flow):</strong> Defines the sequential, top-to-bottom order in which instructions are executed one after another.</li>
            <li><strong>Selection structure:</strong> Provides the capability to make a choice between different instructions depending on the result of some condition (e.g., <code>if-else</code>, <code>switch</code>).</li>
            <li><strong>Repetition structure (Looping or Iteration):</strong> Provides the ability for the same operation to be repeated based on the value of a condition (e.g., <code>while</code>, <code>for</code>, <code>do-while</code>).</li>
            <li><strong>Invocation structure:</strong> Involves invoking (calling) specific self-contained sections of code (functions/procedures, such as <code>printf()</code> or <code>scanf()</code>) as they are needed.</li>
          </ol>
          <pre class="code-snippet">/* Phase II in action: Sequence + Invocation + Selection */
#include &lt;stdio.h&gt;

int main(void)
{
    int n;
    printf("Enter a non-negative integer: "); /* Invocation */
    scanf("%d", &amp;n);                          /* Sequence + Invocation */

    if (n &lt; 0) {                              /* Selection */
        printf("Negative!\n");
    } else {
        int sum = n * (n + 1) / 2;
        printf("Sum of 1..%d = %d\n", n, sum);
    }
    return 0;
}</pre>`,
          contentZh: String.raw`<p>在编写程序时，任何复杂的算法都可以通过以下<strong>四种基本控制结构（Fundamental Control Structures）</strong>组合实现：</p>
          <ol>
            <li><strong>顺序结构（Sequence structure）：</strong>规定指令按从上到下的先后顺序逐条执行。</li>
            <li><strong>选择结构（Selection structure）：</strong>根据某个条件的真假结果，在不同指令分支之间做出选择（如 <code>if-else</code>、<code>switch</code>）。</li>
            <li><strong>重复/循环结构（Repetition / Iteration / Looping structure）：</strong>根据条件的值重复执行同一操作（如 <code>while</code>、<code>for</code>、<code>do-while</code>）。</li>
            <li><strong>调用结构（Invocation structure）：</strong>在需要时调用特定的独立代码模块（即调用函数，如调用 <code>printf()</code>、<code>scanf()</code> 或自定义函数）。</li>
          </ol>
          <pre class="code-snippet">/* 综合演示：顺序 + 函数调用 + 选择结构 */
#include &lt;stdio.h&gt;

int main(void)
{
    int n;
    printf("Enter a non-negative integer: "); /* 调用结构 (Invocation) */
    scanf("%d", &amp;n);                          /* 顺序执行 + 调用 */

    if (n &lt; 0) {                              /* 选择结构 (Selection) */
        printf("Negative!\n");
    } else {
        int sum = n * (n + 1) / 2;
        printf("Sum of 1..%d = %d\n", n, sum);
    }
    return 0;
}</pre>`,
          noteEn: String.raw`Exam Alert: Both Chapter 1 and Chapter 4 test the exact names of these four structures: <strong>Sequence, Selection, Repetition (Iteration), and Invocation</strong>!`,
          noteZh: String.raw`考点提醒：教材第 1 章与第 4 章均强调这四个标准英文术语：<strong>Sequence（顺序）、Selection（选择）、Repetition/Iteration（重复/迭代）、Invocation（调用）</strong>。`
        }
      ]
    },
    {
      id: "1.6",
      titleEn: "1.6 Six Required Documents & 1.7 Backup Strategy",
      titleZh: "1.6 每个解决方案的六份必备文档与 1.7 备份策略",
      intuition: {
        en: String.raw`<p>Why do professional software engineers write six documents and maintain off-site backups? Because code without documentation becomes unmaintainable within months, and as Gary Bronson's textbook famously remarks: <em>"Backup is unimportant if you don't mind starting all over again."</em></p>`,
        zh: String.raw`<p>为什么专业开发强调“六份文档”与“异地备份”？因为没有文档的代码在几个月后连作者自己都看不懂；至于备份，教材有一句著名的幽默名言：<strong>“如果你不介意一切推倒重来，那么备份确实不重要（Backup is unimportant if you don't mind starting all over again）。”</strong></p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 1.9 — The Six Required Documents (Phase III Documentation)",
          labelZh: "核心概念 1.9 —— 每个问题解决方案的六份必备文档",
          contentEn: String.raw`<p>Every complete problem solution requires <strong>six documents</strong> (Documents 1–3 are written before or during coding; Documents 4–6 are completed after):</p>
          <ol>
            <li><strong>The requirements statement</strong> — Plain-language specification of what the program must do.</li>
            <li><strong>A description of the algorithms that were coded</strong> — Pseudocode, flowcharts, or formulas.</li>
            <li><strong>Comments within the code itself</strong> — Inline explanations of variables, logic, and tricky sections.</li>
            <li><strong>A description of modifications and changes made over time</strong> — A revision/change log.</li>
            <li><strong>Sample test runs</strong> — Including the exact inputs used for each run and the outputs obtained.</li>
            <li><strong>A user's manual</strong> — A detailed explanation of how to install and use the program.</li>
          </ol>
          <pre class="code-snippet">/* Document #1 (Requirements): Read an integer n and print whether n is even or odd.
 * Document #2 (Algorithm):    1. Read n  2. Check n % 2 == 0  3. Print result
 * Document #5 (Sample Runs):  Input: 4 -> "4 is even" | Input: 7 -> "7 is odd"
 */
#include &lt;stdio.h&gt;

int main(void)
{
    int n;
    printf("Enter an integer: ");
    scanf("%d", &amp;n);

    /* Document #3: Inline comment explaining parity check via modulus */
    if (n % 2 == 0) {
        printf("%d is even\n", n);
    } else {
        printf("%d is odd\n", n);
    }
    return 0;
}</pre>`,
          contentZh: String.raw`<p>每一个完整的问题解决方案都应当包含以下<strong>六份文档</strong>（前 1–3 份在编码前或编码中完成，后 4–6 份在编码后完成）：</p>
          <ol>
            <li><strong>需求陈述（The requirements statement）</strong>——用自然语言说明程序必须完成什么任务。</li>
            <li><strong>所编码算法的描述（A description of the algorithms that were coded）</strong>——伪代码、流程图或数学公式。</li>
            <li><strong>代码内部的注释（Comments within the code itself）</strong>——源代码中对变量含义和关键逻辑的行内说明。</li>
            <li><strong>随时间推移所做修改和变更的说明（A description of modifications and changes made over time）</strong>——版本更新与修改日志（Change log）。</li>
            <li><strong>测试运行样例（Sample test runs）</strong>——包含每次测试所使用的输入数据以及实际获得的输出结果。</li>
            <li><strong>用户手册（A user's manual）</strong>——面向最终用户的详细使用指南。</li>
          </ol>
          <pre class="code-snippet">/* 文档 #1 (需求陈述): 读取一个整数 n 并判断输出它是偶数还是奇数。
 * 文档 #2 (算法描述): 1. 读取 n  2. 计算 n % 2  3. 若余数为 0 输出 even，否则输出 odd
 * 文档 #5 (测试样例): 输入 4 -> 输出 "4 is even" | 输入 7 -> 输出 "7 is odd"
 */
#include &lt;stdio.h&gt;

int main(void)
{
    int n;
    printf("Enter an integer: ");
    scanf("%d", &amp;n);

    /* 文档 #3: 代码内注释——利用取模运算符 % 判断奇偶性 */
    if (n % 2 == 0) {
        printf("%d is even\n", n);
    } else {
        printf("%d is odd\n", n);
    }
    return 0;
}</pre>`
        },
        {
          type: "warning",
          labelEn: "Concept 1.10 — Professional Backup Strategy",
          labelZh: "核心概念 1.10 —— 备份策略（Backup Strategy）",
          contentEn: String.raw`<ul>
            <li>Making and keeping backup copies is critical, though it is <strong>not part of the formal four-phase software development process</strong>—it is a parallel discipline.</li>
            <li>Keep at least <strong>two backup copies</strong>: one <strong>on-site</strong> where it can be easily retrieved, and another <strong>off-site</strong> (either in a fireproof safe or at a remote/cloud location).</li>
            <li>Save frequently (e.g., every 30 minutes), use versioned filenames (<code>homework_v1.c</code>, <code>homework_v2.c</code>) or version control (<code>git commit</code>) so you can roll back broken edits.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>备份不属于正式的软件开发四阶段之一</strong>，而是贯穿始终的职业安全准则。</li>
            <li>专业机构通常保留<strong>至少两份备份</strong>：一份保存在<strong>本地现场（on-site）</strong>以便随时快速恢复，另一份保存在<strong>防火保险箱或异地/云端（off-site / remote location）</strong>以防灾难性损毁。</li>
            <li>编码期间应高频保存，并使用带版本号的文件名（如 <code>homework_v1.c</code>）或 Git 版本控制工具以便随时回滚。</li>
          </ul>`
        }
      ]
    },
    {
      id: "1.8",
      titleEn: "1.8 Case Study: Circumference of a Circle & 1.9 Algorithms",
      titleZh: "1.8 案例研究：圆的周长（Program 1.1）与 1.9 算法的定义及常见错误",
      intuition: {
        en: String.raw`<p>What is the difference between a <strong>method</strong> and a <strong>formula</strong>? If you want to sum the integers from $1$ to $100$, adding $1 + 2 + 3 + \dots + 100$ one by one is a brute-force <em>method</em> (99 additions). Young Carl Friedrich Gauss noticed that pairing $(1+100) + (2+99) + \dots + (50+51)$ gives $50 \times 101 = 5050$ via the closed-form <strong>formula</strong> $\text{sum} = \frac{n(a+b)}{2}$. Both are valid algorithms, but choosing a better algorithm before coding makes all the difference!</p>`,
        zh: String.raw`<p><strong>算法（Algorithm）</strong>是独立于编程语言的“解题思想”，而<strong>代码（Code）</strong>只是把算法翻译成 C 语言语法后的产物。比如求 $1$ 到 $100$ 的和，逐个累加 99 次是一种算法，而利用高斯求和公式 $\text{sum} = \frac{n(a+b)}{2} = \frac{100 \times (1+100)}{2} = 5050$ 则是另一种快得多的公式型算法！</p>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Concept 1.11 — Case Study: Circumference of a Circle (Program 1.1)",
          labelZh: "核心概念 1.11 —— 完整案例研究：计算半径为 2 英寸的圆周长（Program 1.1）",
          contentEn: String.raw`<p><strong>Problem Statement:</strong> The circumference $C$ of a circle is given by $C = 2\pi r$, where $\pi = 3.1416$ and $r$ is the radius. Write a C program to calculate the circumference of a circle with a $2$-inch radius.</p>
          <ul>
            <li><strong>Step 1 (Analyze):</strong> Output = circumference $C$; Input = radius $r = 2.0$ and constant $\pi = 3.1416$; Formula: $C = 2\pi r$; Hand calculation: $C = 2 \times 3.1416 \times 2 = 12.5664$.</li>
            <li><strong>Step 2 (Select Algorithm):</strong> (1) Set radius to 2; (2) Calculate $C = 2 \times \pi \times r$; (3) Display $C$.</li>
            <li><strong>Step 3 (Write the Program):</strong></li>
          </ul>
          <pre class="code-snippet">/* Program 1.1: Circumference of a circle with r = 2.0 inches */
#include &lt;stdio.h&gt;

int main(void)
{
    double r = 2.0;                    /* input: radius */
    double pi = 3.1416;                /* constant */
    double circumference = 2 * pi * r; /* formula: C = 2 * pi * r */

    printf("The circumference of the circle is %lf\n", circumference);
    return 0;
}
/* Step 4 (Test Output): The circumference of the circle is 12.566400 */</pre>`,
          contentZh: String.raw`<p><strong>问题陈述：</strong>圆的周长公式为 $C = 2\pi r$，其中常数 $\pi = 3.1416$，$r$ 为半径。编写 C 程序计算半径为 $2$ 英寸的圆周长。</p>
          <ul>
            <li><strong>第 1 步（分析问题）：</strong>输出项为周长 $C$；输入项为半径 $r = 2.0$，常数 $\pi = 3.1416$；关系公式 $C = 2\pi r$；<strong>手工验算（Hand calculation）</strong>：$C = 2 \times 3.1416 \times 2 = 12.5664$。</li>
            <li><strong>第 2 步（选择算法）：</strong>① 设半径为 2；② 用公式 $C = 2\pi r$ 计算周长；③ 显示 $C$ 的计算结果。</li>
            <li><strong>第 3 步（编写程序）：</strong></li>
          </ul>
          <pre class="code-snippet">/* Program 1.1: 计算半径为 2 英寸的圆周长 */
#include &lt;stdio.h&gt;

int main(void)
{
    double r = 2.0;                    /* 输入: 半径 */
    double pi = 3.1416;                /* 常数 pi */
    double circumference = 2 * pi * r; /* 公式: C = 2 * pi * r */

    printf("The circumference of the circle is %lf\n", circumference);
    return 0;
}
/* 第 4 步（测试验证输出）: The circumference of the circle is 12.566400 */</pre>`,
          noteEn: String.raw`Because only one fixed calculation is performed by Program 1.1, testing it simply means verifying that the single output matches our hand calculation ($12.566400$).`,
          noteZh: String.raw`由于 Program 1.1 只对固定半径执行一次计算，因此测试该程序只需验证其唯一输出是否与第一步的手工计算结果（$12.566400$）一致。`
        },
        {
          type: "definition",
          labelEn: "Concept 1.12 — Algorithms, Pseudocode, Formulas, Flowcharts & Common Errors",
          labelZh: "核心概念 1.12 —— 算法三要素、伪代码、公式、流程图与第一章常见编程错误",
          contentEn: String.raw`<p><strong>Definition of an Algorithm:</strong> A <strong>step-by-step sequence of instructions</strong> that <strong>must terminate</strong> and describes how to perform an operation to <strong>produce a desired output</strong>.</p>
          <ul>
            <li><strong>Three Essential Properties:</strong> (1) Discrete, unambiguous step-by-step instructions; (2) Must terminate (an infinite loop is NOT a valid algorithm); (3) Produces a defined output.</li>
            <li><strong>Three Ways to Describe an Algorithm:</strong>
              <ul>
                <li><strong>Formula:</strong> Mathematical equations, e.g., Gauss's sum of $1$ to $100$: set $n = 100, a = 1, b = 100$, calculate $\text{sum} = \frac{n(a+b)}{2} = 5050$.</li>
                <li><strong>Pseudocode:</strong> English-like phrases describing steps without strict programming language syntax.</li>
                <li><strong>Flowchart:</strong> Pictorial representation using standardized geometric symbols connected by flowlines:
                  <ul>
                    <li><strong>Oval (Terminal):</strong> Start / Stop of the algorithm.</li>
                    <li><strong>Parallelogram (Input/Output):</strong> Read input or Display output.</li>
                    <li><strong>Rectangle (Process):</strong> Arithmetic calculation or assignment (e.g., <code>sum = n*(a+b)/2</code>).</li>
                    <li><strong>Diamond (Decision):</strong> True/False conditional branch.</li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
          <p><strong>Coding the Algorithm:</strong> Converting an algorithm into a computer program using a language such as C is called <em>coding the algorithm</em>, and the resulting instructions are called <em>program code</em>.</p>
          <p><strong>Chapter 1 Common Programming Errors (Textbook &amp; PPT):</strong></p>
          <ol>
            <li><strong>Rushing to write and execute a program</strong> without spending sufficient time learning about the problem or designing an appropriate algorithm.</li>
            <li><strong>Forgetting to back up a program</strong> (risking total loss of work).</li>
            <li><strong>Not understanding that computers respond only to explicitly defined algorithms</strong> (computers cannot "guess" unstated steps or intentions).</li>
          </ol>`,
          contentZh: String.raw`<p><strong>算法（Algorithm）的严格定义：</strong>一组<strong>按部就班的指令序列（step-by-step sequence of instructions）</strong>，它<strong>必须能够终止（must terminate）</strong>，并描述如何执行操作以<strong>产生期望的输出（produce a desired output）</strong>。</p>
          <ul>
            <li><strong>算法三大必备性质：</strong>① 步骤明确无歧义（Step-by-step）；② 有穷性/必须终止（Must terminate，死循环不是合法算法）；③ 产生确定输出（Produces a desired output）。</li>
            <li><strong>描述算法的三种常用方式：</strong>
              <ul>
                <li><strong>公式（Formula）：</strong>用数学方程描述步骤，例如高斯求和算法：设 $n=100, a=1, b=100$，计算 $\text{sum} = \frac{n(a+b)}{2}$，显示 $\text{sum}$。</li>
                <li><strong>伪代码（Pseudocode）：</strong>用类似英语的自然语言短语按步骤描述逻辑，不受具体编程语言语法限制。</li>
                <li><strong>流程图（Flowchart）：</strong>使用特定几何图形提供算法的图形化表示：
                  <ul>
                    <li><strong>圆角矩形/椭圆（Terminal）：</strong>表示开始（Start）或结束（Stop）。</li>
                    <li><strong>平行四边形（Input/Output）：</strong>表示数据输入（Input）或结果输出（Display）。</li>
                    <li><strong>矩形框（Process）：</strong>表示处理或计算过程（如赋值与公式计算）。</li>
                    <li><strong>菱形框（Decision）：</strong>表示条件判断与分支（Yes/No）。</li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
          <p>将算法转换为 C 语言等计算机程序的过程称为<strong>对算法进行编码（Coding the algorithm）</strong>，生成的指令称为<strong>程序代码（Program code）</strong>。</p>
          <p><strong>第一章三大常见编程错误（Common Programming Errors，PPT 必考）：</strong></p>
          <ol>
            <li><strong>急于动手编写和运行程序</strong>，而没有花足够的时间理解问题或设计合适的算法。</li>
            <li><strong>忘记备份程序</strong>。</li>
            <li><strong>没有意识到计算机只能响应明确定义的算法</strong>（计算机没有任何“常识”，不会自动脑补你漏写的步骤）。</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "c-ch1-ex1",
      sourceEn: "Lab Sheet 01 — Task 1: First C Program & Banner Printing",
      sourceZh: "实验单 01（Lab Sheet 01）任务 1：第一个 C 程序与星号横幅输出",
      questionEn: String.raw`<p>Write a complete C program that prints a decorative asterisk banner framing the greeting message <code>Hello, World!</code> as follows:</p>
      <pre class="code-snippet">********************
*  Hello, World!   *
********************</pre>
      <p>Explain the role of <code>#include &lt;stdio.h&gt;</code>, <code>int main(void)</code>, <code>\n</code>, and <code>return 0;</code> in your program.</p>`,
      questionZh: String.raw`<p>编写一个完整的 C 语言程序，在屏幕上输出用星号边框包围的欢迎语 <code>Hello, World!</code>：</p>
      <pre class="code-snippet">********************
*  Hello, World!   *
********************</pre>
      <p>并简要说明程序中 <code>#include &lt;stdio.h&gt;</code>、<code>int main(void)</code>、<code>\n</code> 以及 <code>return 0;</code> 各自的作用。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Lab 01 Task 1: Asterisk greeting banner */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("********************\n");
    printf("*  Hello, World!   *\n");
    printf("********************\n");
    return 0;
}</pre>
      <ul>
        <li><code>#include &lt;stdio.h&gt;</code>: Preprocessor directive that inserts the standard input/output header file so the compiler knows the interface for <code>printf()</code>.</li>
        <li><code>int main(void)</code>: The driver function where program execution always begins.</li>
        <li><code>\n</code>: Newline escape sequence that advances the cursor to the beginning of the next line.</li>
        <li><code>return 0;</code>: Returns exit status <code>0</code> to the operating system, indicating successful execution.</li>
      </ul>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Lab 01 任务 1: 打印星号欢迎横幅 */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("********************\n");
    printf("*  Hello, World!   *\n");
    printf("********************\n");
    return 0;
}</pre>
      <ul>
        <li><code>#include &lt;stdio.h&gt;</code>：预处理命令，在编译前将标准输入输出头文件包含进来，提供 <code>printf()</code> 函数的接口声明。</li>
        <li><code>int main(void)</code>：主函数（驱动函数），每个 C 程序都从 <code>main()</code> 开始执行。</li>
        <li><code>\n</code>：换行转义序列，使后续输出从下一行行首开始。</li>
        <li><code>return 0;</code>：结束 <code>main()</code> 函数并将状态码 <code>0</code> 返回给操作系统，表示程序正常执行完毕。</li>
      </ul>`,
      keyPointEn: String.raw`Every executable statement inside <code>main()</code> must end with a semicolon <code>;</code>, whereas preprocessor directives starting with <code>#</code> do NOT end with a semicolon.`,
      keyPointZh: String.raw`牢记：函数体内的每条可执行语句都必须以分号 <code>;</code> 结尾，而以 <code>#</code> 开头的预处理命令末尾绝不能加分号！`
    },
    {
      id: "c-ch1-ex2",
      sourceEn: "Lab Sheet 01 — Task 2: Adding Two Integers (2 and 6)",
      sourceZh: "实验单 01（Lab Sheet 01）任务 2：整数求和程序（计算 2 + 6）",
      questionEn: String.raw`<p>Write a C program that declares three integer variables <code>a</code>, <code>b</code>, and <code>sum</code>, assigns <code>2</code> to <code>a</code> and <code>6</code> to <code>b</code>, computes their sum, and displays the output in the exact format: <code>The sum of 2 and 6 is 8</code>.</p>`,
      questionZh: String.raw`<p>编写一个 C 程序，声明三个整型变量 <code>a</code>、<code>b</code> 和 <code>sum</code>，将 <code>2</code> 赋给 <code>a</code>，将 <code>6</code> 赋给 <code>b</code>，计算它们的和并按如下格式输出：<code>The sum of 2 and 6 is 8</code>。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Lab 01 Task 2: Adding 2 and 6 */
#include &lt;stdio.h&gt;

int main(void)
{
    int a = 2;
    int b = 6;
    int sum = a + b;

    printf("The sum of %d and %d is %d\n", a, b, sum);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Lab 01 任务 2: 计算 2 与 6 的和 */
#include &lt;stdio.h&gt;

int main(void)
{
    int a = 2;
    int b = 6;
    int sum = a + b;

    printf("The sum of %d and %d is %d\n", a, b, sum);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Each <code>%d</code> conversion specifier in the control string is replaced in order by the integer arguments <code>a</code>, <code>b</code>, and <code>sum</code>.`,
      keyPointZh: String.raw`格式化控制字符串中的三个 <code>%d</code> 占位符会按顺序依次被整型变量 <code>a</code>、<code>b</code> 和 <code>sum</code> 的值替换。`
    },
    {
      id: "c-ch1-ex3",
      sourceEn: "Lab Sheet 01 — Task 3: Simple Interest Calculation (I = P * T * R / 100)",
      sourceZh: "实验单 01（Lab Sheet 01）任务 3：单利计算程序（I = P * T * R / 100）",
      questionEn: String.raw`<p>Simple interest $I$ is given by the formula $I = \frac{P \times T \times R}{100}$, where $P$ is the principal amount, $T$ is the time in years, and $R$ is the annual interest rate in percent. Follow the 4 steps of Phase II (Design and Development) and write a C program to compute the simple interest when $P = 1000.0$, $T = 2.0$ years, and $R = 5.5\%$.</p>`,
      questionZh: String.raw`<p>银行单利（Simple Interest）计算公式为 $I = \frac{P \times T \times R}{100}$，其中 $P$ 为本金（Principal），$T$ 为存款年限（Time），$R$ 为年利率百分比（Rate）。请按照软件开发第二阶段的 4 个步骤分析问题，并编写 C 程序计算当 $P = 1000.0$、$T = 2.0$ 年、$R = 5.5\%$ 时的单利 $I$。</p>`,
      solutionEn: String.raw`<ul>
        <li><strong>Step 1 (Analyze):</strong> Output = simple interest $I$; Inputs = $P = 1000.0, T = 2.0, R = 5.5$; Formula: $I = (P \times T \times R) / 100.0$; Hand calculation: $I = (1000 \times 2 \times 5.5) / 100 = 110.00$.</li>
        <li><strong>Step 2 (Algorithm):</strong> Set $P=1000.0, T=2.0, R=5.5$; compute $I = P \times T \times R / 100.0$; display $I$.</li>
        <li><strong>Step 3 (Program Code):</strong></li>
      </ul>
      <pre class="code-snippet">/* Lab 01 Task 3: Simple Interest I = (P * T * R) / 100 */
#include &lt;stdio.h&gt;

int main(void)
{
    double P = 1000.0;  /* Principal amount */
    double T = 2.0;     /* Time in years */
    double R = 5.5;     /* Annual interest rate (%) */
    double I;           /* Simple interest */

    I = (P * T * R) / 100.0;
    printf("Principal = $%.2f, Time = %.1f yrs, Rate = %.2f%%\n", P, T, R);
    printf("Simple Interest I = $%.2f\n", I);
    return 0;
}</pre>`,
      solutionZh: String.raw`<ul>
        <li><strong>第 1 步（分析问题）：</strong>输出为单利 $I$；输入为 $P = 1000.0, T = 2.0, R = 5.5$；公式为 $I = (P \times T \times R) / 100.0$；手工验算：$I = (1000 \times 2 \times 5.5) / 100 = 110.00$。</li>
        <li><strong>第 2 步（选择算法）：</strong>初始化 $P, T, R$ $\to$ 代入公式计算 $I$ $\to$ 打印输出 $I$。</li>
        <li><strong>第 3 步（编写 C 程序）：</strong></li>
      </ul>
      <pre class="code-snippet">/* Lab 01 任务 3: 计算单利 I = (P * T * R) / 100 */
#include &lt;stdio.h&gt;

int main(void)
{
    double P = 1000.0;  /* 本金 */
    double T = 2.0;     /* 年限 */
    double R = 5.5;     /* 年利率百分比 */
    double I;           /* 单利结果 */

    I = (P * T * R) / 100.0;
    printf("Principal = $%.2f, Time = %.1f yrs, Rate = %.2f%%\n", P, T, R);
    printf("Simple Interest I = $%.2f\n", I);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Always use <code>100.0</code> (or floating-point variables <code>double</code>/<code>float</code>) when dividing financial formulas so fractional cents are not truncated by integer division!`,
      keyPointZh: String.raw`金融利息计算务必使用浮点类型（<code>double</code> 或 <code>float</code>）并除以 <code>100.0</code>，避免整数除法截断小数部分！`
    },
    {
      id: "c-ch1-ex4",
      sourceEn: "Textbook Section 1.3 — Gauss Sum Formula vs Brute-Force Addition",
      sourceZh: "教材 1.3 节经典案例：高斯求和公式算法 vs 逐项累加方法",
      questionEn: String.raw`<p>Write the pseudocode and a complete C program using Gauss's formula $\text{sum} = \frac{n(a + b)}{2}$ to compute the sum of all integers from $a = 1$ to $b = 100$ (where $n = 100$ is the number of terms). Why is this formula considered a better algorithm than adding $1 + 2 + 3 + \dots + 100$ one by one?</p>`,
      questionZh: String.raw`<p>使用教材 1.3 节介绍的高斯求和公式 $\text{sum} = \frac{n(a + b)}{2}$ 编写伪代码与完整 C 程序，计算从 $a = 1$ 到 $b = 100$（共 $n = 100$ 项）的整数之和。为什么说该公式算法优于逐项相加 $1 + 2 + \dots + 100$？</p>`,
      solutionEn: String.raw`<p><strong>Pseudocode (from PPT Slide 239):</strong></p>
      <ol>
        <li>Set $n$ equal to $100$</li>
        <li>Set $a$ equal to $1$</li>
        <li>Set $b$ equal to $100$</li>
        <li>Calculate $\text{sum} = n(a + b) / 2$</li>
        <li>Display the sum</li>
      </ol>
      <pre class="code-snippet">/* Gauss sum formula: sum of integers from 1 to 100 */
#include &lt;stdio.h&gt;

int main(void)
{
    int n = 100;
    int a = 1;
    int b = 100;
    int sum = n * (a + b) / 2;

    printf("The sum of integers from %d to %d is %d\n", a, b, sum);
    return 0;
}</pre>
      <p><strong>Why it is better:</strong> Brute-force addition requires $n - 1$ additions (for $n = 10^9$, that is a billion operations), whereas Gauss's formula always takes just 3 arithmetic operations (1 addition, 1 multiplication, 1 division) regardless of how large $n$ is!</p>`,
      solutionZh: String.raw`<p><strong>伪代码（对应 PPT 第 239 行）：</strong></p>
      <ol>
        <li>令 $n = 100$</li>
        <li>令 $a = 1$</li>
        <li>令 $b = 100$</li>
        <li>计算 $\text{sum} = n \times (a + b) / 2$</li>
        <li>显示 $\text{sum}$ 的值</li>
      </ol>
      <pre class="code-snippet">/* 高斯求和公式算法：计算 1 到 100 的整数和 */
#include &lt;stdio.h&gt;

int main(void)
{
    int n = 100;
    int a = 1;
    int b = 100;
    int sum = n * (a + b) / 2;

    printf("The sum of integers from %d to %d is %d\n", a, b, sum);
    return 0;
}</pre>
      <p><strong>注意 C 语法细节：</strong>数学公式中的 $n(a+b)$ 在 C 语言中<strong>绝不能省略乘号</strong>，必须显式写作 <code>n * (a + b) / 2</code>！无论 $n$ 多大，公式法只需 1 次加法、1 次乘法和 1 次除法（$O(1)$ 时间复杂度），远优于执行 $n-1$ 次加法的逐项累加。</p>`,
      keyPointEn: String.raw`In C, parentheses alone NEVER denote multiplication: writing <code>n(a + b)</code> causes a compiler error because the compiler thinks <code>n</code> is a function name! You must write <code>n * (a + b)</code>.`,
      keyPointZh: String.raw`C 语言重要铁律：括号绝不能用来表示乘法！写成 <code>n(a + b)</code> 会被编译器误认为在调用名为 <code>n</code> 的函数而报错，必须写成 <code>n * (a + b)</code>。`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Hardware Components, Memory Volatility & Translation Pipeline",
      titleZh: "考法一：硬件五大部件、RAM/ROM 特性与编译链接全流程辨析",
      freq: "★★★★★",
      descEn: String.raw`Multiple-choice and True/False questions frequently test: (1) 1 byte = 8 bits ($256$ patterns); (2) RAM is volatile main memory where a program MUST reside to execute, while the <strong>bootstrap loader</strong> is permanently stored in <strong>ROM</strong>; (3) CPU = Control Unit + ALU; (4) <strong>Compiler</strong> translates source code into an <strong>object program</strong>, and the <strong>Linker</strong> combines object code with library routines to produce an <strong>executable program</strong>.`,
      descZh: String.raw`选择题与判断题必考：① 1 Byte = 8 bits（可表示 $2^8=256$ 种模式）；② 程序必须装入<strong>主存（RAM，易失性）</strong>才能运行，而<strong>引导加载程序（Bootstrap Loader）</strong>永久保存在 <strong>ROM</strong> 中；③ CPU 由控制器（Control Unit）和算术逻辑单元（ALU）组成；④ 区分<strong>解释器（逐行翻译立即执行）</strong>、<strong>编译器（整体翻译生成目标程序 Object Program）</strong>与<strong>链接器（Linker，生成可执行程序 Executable Program）</strong>。`
    },
    {
      titleEn: "Pattern 2: The 4 Phases of SDLC, 4 Control Structures & 6 Documents",
      titleZh: "考法二：软件开发四阶段、四大基本控制结构与六份必备文档",
      freq: "★★★★☆",
      descEn: String.raw`Know the exact ordering of the <strong>4 phases of the Software Development Process</strong> (I. Specify Requirements $\to$ II. Design &amp; Development $\to$ III. Documentation $\to$ IV. Maintenance), the <strong>4 steps inside Phase II</strong> (Analyze $\to$ Select algorithm $\to$ Write program $\to$ Test &amp; correct), the <strong>4 control structures</strong> (Sequence, Selection, Iteration/Repetition, Invocation), and why <strong>Backup</strong> is NOT one of the formal phases.`,
      descZh: String.raw`熟记<strong>软件开发四阶段</strong>（I. 需求规范 $\to$ II. 设计与开发 $\to$ III. 文档 $\to$ IV. 维护）、阶段 II 内部的<strong>四个步骤</strong>（分析问题 $\to$ 选择算法 $\to$ 编写程序 $\to$ 测试纠错）、<strong>四大控制结构</strong>（顺序 Sequence、选择 Selection、重复/循环 Repetition/Iteration、调用 Invocation），以及<strong>备份（Backup）不属于正式开发阶段</strong>这一细节陷阱。`
    },
    {
      titleEn: "Pattern 3: Algorithm Properties & Reading Simple C Programs",
      titleZh: "考法三：算法三要素（必须终止）与基础 C 程序输出追踪",
      freq: "★★★★☆",
      descEn: String.raw`An algorithm MUST be step-by-step, MUST terminate, and MUST produce a desired output. You will also be asked to trace or write simple sequential C programs (like Circle Circumference $C = 2\pi r$ or Simple Interest $I = PTR/100$) and identify basic syntax errors (missing semicolons, missing <code>*</code> for multiplication).`,
      descZh: String.raw`牢记算法定义的核心词：<strong>必须终止（must terminate）</strong>。同时掌握基础顺序结构 C 程序的阅读与编写（如圆周长 $C=2\pi r$、单利计算 $I=PTR/100$、高斯求和），能一眼抓出漏写分号或把乘法写成 <code>2(a+b)</code> 的语法错误。`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch1-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Ch 1 Hardware & Memory Fundamentals",
      sourceTagZh: "第一章：硬件与存储器基础",
      questionEn: String.raw`<p>Which component of a computer's system software is permanently stored in Read-Only Memory (ROM) and automatically executed when the computer is turned on to locate and load the operating system?</p>
      <ol type="A">
        <li>The C Linker</li>
        <li>The Bootstrap Loader</li>
        <li>The Arithmetic and Logic Unit (ALU)</li>
        <li>The Object Program</li>
      </ol>`,
      questionZh: String.raw`<p>计算机系统软件中的哪一个组件永久存储在只读存储器（ROM）中，并在计算机开机时自动执行以定位和加载操作系统？</p>
      <ol type="A">
        <li>链接器（Linker）</li>
        <li>引导加载程序（Bootstrap Loader）</li>
        <li>算术逻辑单元（ALU）</li>
        <li>目标程序（Object Program）</li>
      </ol>`,
      hintEn: String.raw`Think about what "pulls the computer up by its bootstraps" when RAM is still empty at power-on.`,
      hintZh: String.raw`回想一下开机瞬间 RAM 为空时，固化在 ROM 中率先启动的程序名称。`,
      answerShortEn: String.raw`B. The Bootstrap Loader`,
      answerShortZh: String.raw`B. 引导加载程序（The Bootstrap Loader）`,
      solutionEn: String.raw`<p><strong>Answer: B.</strong> As stated in Section 1.2/1.3 of the textbook and PPT Slide 208: <em>"The bootstrap loader is internally contained in ROM and is a permanent, automatically executed component of the computer's system software."</em></p>`,
      solutionZh: String.raw`<p><strong>解析：选 B。</strong>根据教材与 PPT 第 208 行原文：引导加载程序（Bootstrap Loader）内部包含在只读存储器（ROM）中，是计算机系统软件中永久存在且开机自动执行的组件，负责启动操作系统。</p>`
    },
    {
      id: "c-lang-ch1-q2",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Ch 1 Compilation & Linking Pipeline",
      sourceTagZh: "第一章：编译与链接流程",
      questionEn: String.raw`<p>When compiling a C source program, what is the direct output produced by the <strong>compiler</strong>, and what tool combines it with additional machine-language library code to produce the final executable program?</p>
      <ol type="A">
        <li>Output: Source program; Tool: Interpreter</li>
        <li>Output: Object program; Tool: Linker</li>
        <li>Output: Assembly program; Tool: Bootstrap loader</li>
        <li>Output: Executable program; Tool: Preprocessor</li>
      </ol>`,
      questionZh: String.raw`<p>在编译 C 语言源程序时，<strong>编译器（Compiler）</strong>直接产生的输出叫什么？又是哪个工具将它与额外的机器语言库代码合并，最终生成可执行程序（Executable Program）？</p>
      <ol type="A">
        <li>输出：源程序（Source program）；工具：解释器（Interpreter）</li>
        <li>输出：目标程序（Object program）；工具：链接器（Linker）</li>
        <li>输出：汇编程序（Assembly program）；工具：引导加载程序（Bootstrap loader）</li>
        <li>输出：可执行程序（Executable program）；工具：预处理器（Preprocessor）</li>
      </ol>`,
      hintEn: String.raw`Check PPT Slides 174–176: Compiler produces an ______ program; ______ creates the final executable.`,
      hintZh: String.raw`回顾 PPT 第 174–176 行：Compiler 将源代码翻译为目标程序（Object Program），再由 Linker 链接成可执行程序。`,
      answerShortEn: String.raw`B. Output: Object program; Tool: Linker`,
      answerShortZh: String.raw`B. 输出：目标程序（Object program）；工具：链接器（Linker）`,
      solutionEn: String.raw`<p><strong>Answer: B.</strong> The compiler translates the entire high-level source program into an <strong>object program</strong> (machine language version of the source code). The <strong>linker</strong> then combines additional machine language code (such as standard library functions) with the object program to create a final <strong>executable program</strong>.</p>`,
      solutionZh: String.raw`<p><strong>解析：选 B。</strong>编译器（Compiler）将高级语言源程序整体翻译为<strong>目标程序（Object Program）</strong>；随后<strong>链接器（Linker）</strong>将标准库等额外机器码与目标程序链接合并，生成最终的<strong>可执行程序（Executable Program）</strong>。</p>`
    },
    {
      id: "c-lang-ch1-q3",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Ch 1 Software Development Process & Backup",
      sourceTagZh: "第一章：软件开发过程与备份策略辨析",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong> according to the textbook:</p>
      <ol>
        <li>Making and keeping backup copies of your work is the fifth formal phase of the software development process.</li>
        <li>An algorithm is a step-by-step sequence of instructions that may run forever without terminating as long as it prints partial results.</li>
        <li>A program must reside in main memory (RAM) if it is to operate on the computer.</li>
        <li>Assembly language uses word-like symbols (mnemonics) such as <code>LOAD</code>, <code>ADD</code>, <code>MUL</code>, and <code>STORE</code> for opcodes.</li>
      </ol>`,
      questionZh: String.raw`<p>根据教材与讲义，判断下列四个命题的<strong>真（True）</strong>或<strong>假（False）</strong>：</p>
      <ol>
        <li>制作和保存程序备份（Backup）是软件开发过程正式的第五个阶段。</li>
        <li>算法是一组按部就班的指令序列，只要能不断打印中间结果，它可以永远运行而不终止。</li>
        <li>任何程序如果要在计算机上运行，必须先驻留在主存（Main Memory / RAM）中。</li>
        <li>汇编语言（Assembly Language）使用诸如 <code>LOAD</code>、<code>ADD</code>、<code>MUL</code>、<code>STORE</code> 等类单词符号（助记符）来代替二进制操作码（Opcodes）。</li>
      </ol>`,
      hintEn: String.raw`Review PPT Slides 83, 150, 363, and 416.`,
      hintZh: String.raw`对照 PPT 第 83、150、363 与 416 行的定义逐一核对。`,
      answerShortEn: String.raw`1: False, 2: False, 3: True, 4: True`,
      answerShortZh: String.raw`1: False（假），2: False（假），3: True（真），4: True（真）`,
      solutionEn: String.raw`<ol>
        <li><strong>False:</strong> The software development process has exactly <em>four</em> formal phases (Requirements, Design &amp; Development, Documentation, Maintenance). PPT Slide 363 explicitly states that backup is <em>"not part of the formal software development process."</em></li>
        <li><strong>False:</strong> By definition (Slide 416), an algorithm <strong>must terminate</strong>. A non-terminating sequence of instructions is an infinite loop (a bug), not an algorithm.</li>
        <li><strong>True:</strong> Slide 83: <em>"A program must reside in main memory if it is to operate on the computer."</em></li>
        <li><strong>True:</strong> Slide 150: Assembly language substitutes word-like symbols (<code>LOAD</code>, <code>ADD</code>, <code>MUL</code>, <code>STORE</code>) for binary opcodes and labels for memory addresses.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假）：</strong>软件开发过程只有 4 个正式阶段（需求、设计与开发、文档、维护）。PPT 第 363 行明确指出：备份非常关键，但<strong>不属于正式的软件开发过程的一部分（Not part of the formal software development process）</strong>。</li>
        <li><strong>False（假）：</strong>算法的定义严格要求它<strong>必须终止（must terminate）</strong>，不终止的死循环不是合法算法。</li>
        <li><strong>True（真）：</strong>程序必须装入主存（RAM）才能被 CPU 取指执行。</li>
        <li><strong>True（真）：</strong>汇编语言使用助记符（如 <code>LOAD</code>、<code>ADD</code>、<code>MUL</code>、<code>STORE</code>）代替二进制操作码，用标签代替内存地址。</li>
      </ol>`
    },
    {
      id: "c-lang-ch1-q4",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Ch 1 Bits, Bytes & Assembly Tracing",
      sourceTagZh: "第一章：位、字节容量与汇编指令追踪计算",
      questionEn: String.raw`<p>(a) How many distinct bit patterns can be represented by 1 byte (8 bits) and by 2 bytes (16 bits)?</p>
      <p>(b) Suppose the memory locations labeled <code>first</code>, <code>second</code>, and <code>factor</code> store the numbers $14$, $6$, and $5$, respectively. What value is stored in the memory location <code>answer</code> after executing the following four assembly-language instructions?</p>
      <pre class="code-snippet">LOAD  first
ADD   second
MUL   factor
STORE answer</pre>`,
      questionZh: String.raw`<p>(a) 1 个字节（8 bits）可以表示多少种不同的 0/1 编码模式？2 个字节（16 bits）呢？</p>
      <p>(b) 假设内存地址标签 <code>first</code>、<code>second</code> 和 <code>factor</code> 中分别存放着数值 $14$、$6$ 和 $5$。执行以下四条汇编语言指令后，内存单元 <code>answer</code> 中存放的值是多少？</p>
      <pre class="code-snippet">LOAD  first
ADD   second
MUL   factor
STORE answer</pre>`,
      hintEn: String.raw`For (a), each bit has 2 choices ($0$ or $1$). For (b), trace the accumulator step by step: LOAD 14, ADD 6, MUL 5.`,
      hintZh: String.raw`(a) $n$ 个比特可表示 $2^n$ 种模式；(b) 按顺序逐步计算：加载 14 $\to$ 加 6 $\to$ 乘 5。`,
      answerShortEn: String.raw`(a) 1 byte: $2^8 = 256$ patterns; 2 bytes: $2^{16} = 65536$ patterns. (b) $\text{answer} = (14 + 6) \times 5 = 100$.`,
      answerShortZh: String.raw`(a) 1 字节：$2^8 = 256$ 种；2 字节：$2^{16} = 65536$ 种。(b) $\text{answer} = 100$。`,
      solutionEn: String.raw`<p><strong>(a)</strong> Since each bit can be $0$ or $1$ independently:</p>
      <ul>
        <li>1 byte ($8$ bits): $2^8 = 256$ distinct patterns.</li>
        <li>2 bytes ($16$ bits): $2^{16} = 65,536$ distinct patterns.</li>
      </ul>
      <p><strong>(b) Step-by-step execution trace:</strong></p>
      <ol>
        <li><code>LOAD first</code>: Loads $14$ into the CPU accumulator register (Accumulator $= 14$).</li>
        <li><code>ADD second</code>: Adds $6$ to the accumulator (Accumulator $= 14 + 6 = 20$).</li>
        <li><code>MUL factor</code>: Multiplies the accumulator by $5$ (Accumulator $= 20 \times 5 = 100$).</li>
        <li><code>STORE answer</code>: Writes the value $100$ into memory location <code>answer</code>.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>(a)</strong> 每个二进制位有 $0$ 或 $1$ 两种状态：</p>
      <ul>
        <li>1 字节（8 位）：$2^8 = 256$ 种不同模式。</li>
        <li>2 字节（16 位）：$2^{16} = 65,536$ 种不同模式。</li>
      </ul>
      <p><strong>(b) 汇编指令逐行追踪：</strong></p>
      <ol>
        <li><code>LOAD first</code>：将 <code>first</code> 的值 $14$ 读入累加寄存器（当前值 $= 14$）；</li>
        <li><code>ADD second</code>：加上 <code>second</code> 的值 $6$（当前值 $= 14 + 6 = 20$）；</li>
        <li><code>MUL factor</code>：乘以 <code>factor</code> 的值 $5$（当前值 $= 20 \times 5 = 100$）；</li>
        <li><code>STORE answer</code>：将计算结果 $100$ 存入 <code>answer</code> 内存单元。</li>
      </ol>`
    },
    {
      id: "c-lang-ch1-q5",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "Ch 1 Control Structures & SDLC",
      sourceTagZh: "第一章：四大控制结构与开发阶段辨析",
      questionEn: String.raw`<p>Which of the following correctly lists all <strong>four fundamental programming control structures</strong> presented in Chapter 1 of Gary Bronson's <em>A First Book of ANSI C</em>?</p>
      <ol type="A">
        <li>Input, Processing, Output, and Backup</li>
        <li>Sequence, Selection, Iteration (Repetition), and Invocation</li>
        <li>Requirements, Design, Documentation, and Maintenance</li>
        <li>Compilation, Linking, Loading, and Execution</li>
      </ol>`,
      questionZh: String.raw`<p>下列哪一项准确列出了教材《A First Book of ANSI C》第 1 章所定义的<strong>四种基本编程控制结构（Fundamental Programming Control Structures）</strong>？</p>
      <ol type="A">
        <li>输入（Input）、处理（Processing）、输出（Output）与备份（Backup）</li>
        <li>顺序（Sequence）、选择（Selection）、迭代/重复（Iteration/Repetition）与调用（Invocation）</li>
        <li>需求（Requirements）、设计（Design）、文档（Documentation）与维护（Maintenance）</li>
        <li>编译（Compilation）、链接（Linking）、加载（Loading）与执行（Execution）</li>
      </ol>`,
      hintEn: String.raw`Option C lists the 4 phases of software development; which option lists the 4 flow-of-control structures used in Step 3 (writing the program)?`,
      hintZh: String.raw`选项 C 是软件开发的四个阶段；用于在编写程序时控制执行流的四种基本结构是哪四个？`,
      answerShortEn: String.raw`B. Sequence, Selection, Iteration (Repetition), and Invocation`,
      answerShortZh: String.raw`B. 顺序（Sequence）、选择（Selection）、迭代/重复（Iteration/Repetition）与调用（Invocation）`,
      solutionEn: String.raw`<p><strong>Answer: B.</strong> As summarized on PPT Slides 320–323 and 434: the four fundamental programming control structures are <strong>Sequence, Selection, Iteration (Repetition), and Invocation</strong>. (Option C lists the four phases of the software development process.)</p>`,
      solutionZh: String.raw`<p><strong>解析：选 B。</strong>教材与 PPT 第 320–323 及 434 行明确总结：四种基本控制结构为<strong>顺序（Sequence）、选择（Selection）、迭代/重复（Iteration/Repetition）与调用（Invocation）</strong>。（干扰项 C 是软件开发过程的四个阶段。）</p>`
    },
    {
      id: "c-lang-ch1-q6",
      type: "code",
      difficulty: "easy",
      sourceTagEn: "Lab Sheet 01 & Program 1.1 Extension (Area & Circumference of a Circle)",
      sourceTagZh: "实验 01 与 Program 1.1 拓展：圆的周长与面积计算",
      questionEn: String.raw`<p>Modify Textbook Program 1.1 so that for a circle of radius $r = 5.0$ inches (using $\pi = 3.1416$), the program calculates and displays <strong>both</strong> the circumference $C = 2\pi r$ and the area $A = \pi r^2$. Perform a hand calculation first to verify your expected outputs.</p>`,
      questionZh: String.raw`<p>修改教材 Program 1.1：对于半径 $r = 5.0$ 英寸的圆（取 $\pi = 3.1416$），编写 C 程序同时计算并显示其<strong>周长 $C = 2\pi r$</strong> 与<strong>面积 $A = \pi r^2$</strong>。请先写出手工验算结果，再给出完整 C 代码。</p>`,
      hintEn: String.raw`Remember that C has no exponentiation operator like <code>^2</code>; write $r^2$ as <code>r * r</code>!`,
      hintZh: String.raw`注意 C 语言中没有幂运算符 <code>^</code>（<code>^</code> 在 C 中是按位异或），半径的平方 $r^2$ 必须写成 <code>r * r</code>！`,
      answerShortEn: String.raw`Hand calculation: $C = 31.416000$, $A = 78.540000$; use <code>area = pi * r * r;</code>.`,
      answerShortZh: String.raw`手工验算：$C = 31.416000$，$A = 78.540000$；代码中用 <code>area = pi * r * r;</code>。`,
      solutionEn: String.raw`<p><strong>Step 1 (Hand Calculation):</strong></p>
      <ul>
        <li>Circumference: $C = 2 \times 3.1416 \times 5.0 = 31.416000$</li>
        <li>Area: $A = 3.1416 \times 5.0 \times 5.0 = 78.540000$</li>
      </ul>
      <pre class="code-snippet">/* Modified Program 1.1: Circumference and Area of a circle with r = 5.0 */
#include &lt;stdio.h&gt;

int main(void)
{
    double r = 5.0;
    double pi = 3.1416;
    double circumference = 2.0 * pi * r;
    double area = pi * r * r;

    printf("Radius        = %lf inches\n", r);
    printf("Circumference = %lf inches\n", circumference);
    printf("Area          = %lf sq. inches\n", area);
    return 0;
}</pre>`,
      solutionZh: String.raw`<p><strong>第 1 步（手工验算）：</strong></p>
      <ul>
        <li>周长：$C = 2 \times 3.1416 \times 5.0 = 31.416000$</li>
        <li>面积：$A = 3.1416 \times 5.0 \times 5.0 = 78.540000$</li>
      </ul>
      <pre class="code-snippet">/* Program 1.1 拓展：同时计算半径 r = 5.0 的圆周长与面积 */
#include &lt;stdio.h&gt;

int main(void)
{
    double r = 5.0;
    double pi = 3.1416;
    double circumference = 2.0 * pi * r;
    double area = pi * r * r;

    printf("Radius        = %lf inches\n", r);
    printf("Circumference = %lf inches\n", circumference);
    printf("Area          = %lf sq. inches\n", area);
    return 0;
}</pre>`
    },
    {
      id: "c-lang-ch1-q7",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Ch 1 Section 1.3 & 1.9 — Algorithm Design (Average of Three Numbers & Larger of Two Numbers)",
      sourceTagZh: "第一章 1.3 与 1.9 节：三数平均值与两数取大算法实现",
      questionEn: String.raw`<p>(a) Write the 3-step pseudocode (from PPT Slide 245) and a C program to input three floating-point numbers, calculate their average by adding them and dividing the sum by 3.0, and display the average.</p>
      <p>(b) Why would writing <code>average = a + b + c / 3.0;</code> produce a logical bug even though it compiles without error?</p>`,
      questionZh: String.raw`<p>(a) 写出求三个数平均值的三步伪代码（对应 PPT 第 245 行）及完整 C 程序：输入三个浮点数，将它们相加后除以 3.0 计算平均值并显示结果。</p>
      <p>(b) 如果在代码中写成 <code>average = a + b + c / 3.0;</code>，为什么虽然能通过编译，计算结果却是错误的（逻辑 Bug）？</p>`,
      hintEn: String.raw`Division <code>/</code> has higher operator precedence than addition <code>+</code>!`,
      hintZh: String.raw`除法运算符 <code>/</code> 的优先级高于加法运算符 <code>+</code>！`,
      answerShortEn: String.raw`Use parentheses <code>(a + b + c) / 3.0</code>; without parentheses, only <code>c</code> is divided by <code>3.0</code>.`,
      answerShortZh: String.raw`必须加括号写成 <code>(a + b + c) / 3.0</code>；不加括号时只有 <code>c</code> 被除以 <code>3.0</code>。`,
      solutionEn: String.raw`<p><strong>(a) Pseudocode (PPT Slide 245):</strong></p>
      <ol>
        <li>Input the three numbers into the computer.</li>
        <li>Calculate the average by adding the numbers and dividing the sum by three.</li>
        <li>Display the average.</li>
      </ol>
      <pre class="code-snippet">/* Average of three numbers */
#include &lt;stdio.h&gt;

int main(void)
{
    double a, b, c, average;

    printf("Enter three numbers: ");
    scanf("%lf %lf %lf", &amp;a, &amp;b, &amp;c);

    average = (a + b + c) / 3.0;
    printf("The average is %lf\n", average);
    return 0;
}</pre>
      <p><strong>(b) Explanation of the bug:</strong> Because division (<code>/</code>) has higher precedence than addition (<code>+</code>), <code>a + b + c / 3.0</code> evaluates $a + b + \frac{c}{3.0}$ instead of $\frac{a + b + c}{3.0}$! Parentheses are required to force the sum to be computed first.</p>`,
      solutionZh: String.raw`<p><strong>(a) 伪代码（PPT 第 245 行）：</strong></p>
      <ol>
        <li>将三个数输入计算机（Input the three numbers into the computer）。</li>
        <li>将三个数相加并将总和除以 3 计算平均值（Calculate the average by adding the numbers and dividing the sum by three）。</li>
        <li>显示平均值（Display the average）。</li>
      </ol>
      <pre class="code-snippet">/* 计算三个浮点数的平均值 */
#include &lt;stdio.h&gt;

int main(void)
{
    double a, b, c, average;

    printf("Enter three numbers: ");
    scanf("%lf %lf %lf", &amp;a, &amp;b, &amp;c);

    average = (a + b + c) / 3.0;
    printf("The average is %lf\n", average);
    return 0;
}</pre>
      <p><strong>(b) 逻辑 Bug 解析：</strong>在 C 语言中，除法 <code>/</code> 的优先级高于加法 <code>+</code>。若不加括号写成 <code>a + b + c / 3.0</code>，计算机实际计算的是 $a + b + \frac{c}{3.0}$！因此必须使用括号 <code>(a + b + c) / 3.0</code> 强制先求和再除以 3.0。</p>`
    }
  ]
};

/* ============================================================================
 * Chapter 10 — Data Files (数据文件与文件流操作)
 * Course: COMP-C (C Programming · First Book of ANSI C, 4th Ed.)
 * ========================================================================== */
CourseHub.data("c-lang").ch10 = {
  id: "ch10",
  number: "Chapter 10",
  titleEn: "Data Files",
  titleZh: "第 10 章：数据文件与流操作",
  subtitleEn:
    "File streams (FILE *), fopen/fclose modes, text vs binary files, formatted & character file I/O (fprintf, fscanf, fgets, fputs, fgetc, fputc), random access (fseek, ftell, rewind), holiday table case study, and binary I/O (fwrite/fread).",
  subtitleZh:
    "文件流指针 (FILE *)、fopen/fclose 打开模式、文本文件与二进制文件、格式化与字符文件读写 (fprintf, fscanf, fgets, fgetc)、随机文件访问 (fseek, ftell, rewind)、节假日常量表案例研究以及二进制块读写 (fwrite/fread)。",
  examWeight: "重点常考（约 10–12 分 · 必考 fopen 模式、EOF 判定与文件读写代码填空/编程）",

  keyTakeaways: [
    {
      en: "Every file operation connects an external filename on disk (e.g. \"prices.dat\") to an internal file stream pointer (FILE *fp) via fopen(). Always check if (fp == NULL) before reading or writing, and call fclose(fp) when finished.",
      zh: "C 语言通过 fopen() 将磁盘上的“外部文件名”（如 \"prices.dat\"）与程序内部的“文件流指针”（FILE *fp）绑定。打开后必须立即检查 if (fp == NULL)，使用完毕后必须调用 fclose(fp) 释放文件流（注意后续读写一律使用内部指针 fp，绝不能再传文件名字符串！）。"
    },
    {
      en: "Know the fopen() modes cold: \"r\" (read existing; NULL if missing), \"w\" (write new; ERASES existing content!), \"a\" (append at end; creates if missing), and binary equivalents \"rb\", \"wb\", \"ab\" plus update modes \"r+\", \"w+\", \"a+\".",
      zh: "熟记 fopen() 打开模式：\"r\"（只读，文件不存在则返回 NULL）、\"w\"（只写，若文件已存在则会无情清空原有全部数据！）、\"a\"（追加写，不存在则新建），以及对应的二进制模式 \"rb\", \"wb\", \"ab\" 和读写更新模式 \"r+\", \"w+\", \"a+\"。"
    },
    {
      en: "When reading until End-Of-File: fgetc(fp) and fscanf(fp, ...) return EOF (typically -1) on end-of-file, whereas fgets(buf, n, fp) returns NULL. Store fgetc(fp)'s return value in an int (NOT char!) so EOF (-1) is distinguishable from 0xFF.",
      zh: "文件结束判定（EOF）三大法则：fgetc(fp) 和 fscanf(fp, ...) 读到文件末尾时返回符号常量 EOF（通常为 -1），而 fgets(buf, n, fp) 返回空指针 NULL！接收 fgetc(fp) 返回值的变量必须声明为 int c;（绝不能用 char c;），否则无法正确区分 0xFF 字节与 -1 (EOF)。"
    },
    {
      en: "For binary streams, ftell(fp) reports a byte offset and fseek moves using SEEK_SET, SEEK_CUR or SEEK_END (where supported). For text streams, ftell may return an opaque position token: portable fseek uses offset 0, or a saved ftell value with SEEK_SET. rewind returns to the beginning.",
      zh: "二进制流中，ftell(fp) 返回字节偏移，fseek 使用 SEEK_SET、SEEK_CUR 或实现支持的 SEEK_END。文本流的 ftell 可能只是位置标记；可移植的 fseek 应使用偏移 0，或以 SEEK_SET 配合先前的 ftell 返回值。rewind 返回文件开头。"
    },
    {
      en: "Text files store human-readable ASCII characters (converting numbers to digit strings), whereas binary files store raw in-memory byte representations using fwrite(&var, sizeof(var), count, fp) and fread(&var, sizeof(var), count, fp) for compactness and speed.",
      zh: "文本文件将数值转换成字符序列存储（可读性好），而二进制文件直接按内存原样字节存储（速度快、体积紧凑，无需数值与字符互转）。读写二进制文件使用 fwrite 和 fread，且必须配合 sizeof() 指定每个数据项的字节大小。"
    }
  ],

  sections: [
    /* ========================================================================
     * 10.1 Declaring, Opening, and Closing File Streams
     * ====================================================================== */
    {
      id: "10.1",
      titleEn: "10.1 Declaring, Opening, and Closing File Streams",
      titleZh: "10.1 文件与文件流：声明、打开 (fopen) 与关闭 (fclose)",
      intuition: {
        en: String.raw`<p>Variables and arrays live in RAM and vanish as soon as your program terminates. To save data permanently, you need two things: (1) a <strong>file</strong> on disk (identified by its <em>external filename</em> like <code>"prices.dat"</code>), and (2) a <strong>file stream</strong> — a one-way or two-way logical pipeline connecting your program to the disk file, represented inside your C code by a <code>FILE *</code> pointer.</p>`,
        zh: String.raw`<p>普通变量和数组都保存在内存（RAM）中，程序一旦退出数据就会灰飞烟灭。为了永久保存数据，C 语言引入了两个核心概念：① 磁盘上的<strong>数据文件（File）</strong>，具有操作系统可见的<strong>外部文件名（External Filename）</strong>（如 <code>"prices.dat"</code>）；② <strong>文件流（File Stream）</strong>，即连接物理设备与 C 程序的传输管道，在程序内部由定义在 <code>&lt;stdio.h&gt;</code> 中的结构体指针 <strong><code>FILE *</code>（内部文件指针名）</strong> 表示。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 10.1 — Text vs Binary Files, FILE * Pointers, and fopen() Modes",
          labelZh: "核心概念 10.1 —— 文本文件与二进制文件、FILE * 声明及 fopen() 打开模式全表",
          contentEn: String.raw`<p><strong>1. Two Basic Types of Data Files (PPT Slides 32–35):</strong></p>
          <ul>
            <li><strong>Text files (character-based files):</strong> Store each character (letter, digit, decimal point) using its character code (ASCII). For example, the number <code>39.25</code> is stored as 5 character bytes: <code>'3'</code>, <code>'9'</code>, <code>'.'</code>, <code>'2'</code>, <code>'5'</code>.</li>
            <li><strong>Binary files:</strong> Store values using the CPU's exact internal binary representation for C primitive types (e.g., 4 bytes for an <code>int</code>, 8 bytes for a <code>double</code>). <strong>Advantages:</strong> compactness (less disk space) and speed (no number-to-character conversion).</li>
          </ul>
          <p><strong>2. Opening and Closing a File Stream:</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt; /* for exit() */

int main(void)
{
    FILE *inFile;
    inFile = fopen("prices.dat", "r");
    if (inFile == NULL) {
        printf("\nThe file was not successfully opened.\n");
        exit(1); /* terminates program and returns status 1 to OS */
    }
    /* ... process file using inFile ... */
    fclose(inFile); /* breaks link and flushes buffers */
    return 0;
}</pre>
          <table>
            <thead>
              <tr><th>Mode</th><th>Purpose</th><th>If File Exists</th><th>If File Does NOT Exist</th></tr>
            </thead>
            <tbody>
              <tr><td><code>"r"</code> / <code>"rb"</code></td><td>Open for reading</td><td>Reads from beginning</td><td>Returns <code>NULL</code> (Error!)</td></tr>
              <tr><td><code>"w"</code> / <code>"wb"</code></td><td>Open for writing</td><td><strong>Destroyed / overwritten!</strong></td><td>Creates a new file</td></tr>
              <tr><td><code>"a"</code> / <code>"ab"</code></td><td>Open for appending</td><td>Writes at the very end</td><td>Creates a new file</td></tr>
              <tr><td><code>"r+"</code></td><td>Read and write (update)</td><td>Reads/writes from start</td><td>Returns <code>NULL</code></td></tr>
              <tr><td><code>"w+"</code></td><td>Read and write (truncate)</td><td><strong>Destroyed / overwritten!</strong></td><td>Creates a new file</td></tr>
              <tr><td><code>"a+"</code></td><td>Read and append</td><td>Reads anywhere; writes at end</td><td>Creates a new file</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<p><strong>1. 两种基本文件类型（PPT Slides 32–35）：</strong></p>
          <ul>
            <li><strong>文本文件（Text / Character-based Files）：</strong> 每个字符（字母、数字、小数点、符号）均按独立的字符编码（如 ASCII）存储。</li>
            <li><strong>二进制文件（Binary Files）：</strong> 直接按处理器在内存中表示 C 基本数据类型的二进制原码存储。<strong>两大优势：</strong> ① 省空间（Compactness）；② 速度快（无需在读写时进行数值与字符串之间的格式转换）。</li>
          </ul>
          <p><strong>2. 文件流打开模式速查表（必背）：</strong></p>
          <table>
            <thead>
              <tr><th>模式字符串</th><th>操作含义</th><th>若文件已存在</th><th>若文件不存在</th></tr>
            </thead>
            <tbody>
              <tr><td><code>"r"</code> / <code>"rb"</code></td><td>只读（Read）</td><td>从文件头开始读取</td><td>打开失败，返回 <strong><code>NULL</code></strong></td></tr>
              <tr><td><code>"w"</code> / <code>"wb"</code></td><td>只写（Write）</td><td><strong>无条件擦除原有全部内容！</strong></td><td>自动创建新文件</td></tr>
              <tr><td><code>"a"</code> / <code>"ab"</code></td><td>追加写（Append）</td><td>保留原内容，在文件末尾追加</td><td>自动创建新文件</td></tr>
              <tr><td><code>"r+"</code></td><td>读写更新</td><td>从头读写（保留原内容）</td><td>返回 <strong><code>NULL</code></strong></td></tr>
              <tr><td><code>"w+"</code></td><td>读写（先清空）</td><td><strong>擦除原有全部内容！</strong></td><td>自动创建新文件</td></tr>
              <tr><td><code>"a+"</code></td><td>读与末尾追加</td><td>可读全文件，写操作强制在末尾</td><td>自动创建新文件</td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<strong>Preventing Accidental Overwrites in <code>"w"</code> Mode (PPT Program 10.2, Slides 67–71 &amp; 274–285):</strong> Because <code>fopen(name, "w")</code> silently destroys an existing file, a defensive program first tries opening the file in <code>"r"</code> mode: <code>if ((inFile = fopen("prices.dat", "r")) != NULL)</code>. If it succeeds, the file already exists! The program closes <code>inFile</code> and asks the user <code>"Do you want to continue and overwrite it (y or n)?"</code> before calling <code>fopen("prices.dat", "w")</code>.`,
          noteZh: String.raw`<strong>⚠️ PPT Program 10.2 经典防覆盖技巧（Slides 67–71）：</strong> 因为用 <code>"w"</code> 模式打开已存在的文件会瞬间清空其数据，如何防止误删重要文件？<strong>标准做法是：先尝试用只读模式 <code>"r"</code> 打开它！</strong> 如果 <code>fopen(name, "r") != NULL</code>，说明磁盘上已有同名文件，此时先 <code>fclose</code> 关闭测试流，并提示用户 <code>"A file by the name prices.dat exists. Do you want to continue and overwrite it (y or n): "</code>，仅当用户输入 <code>'y'</code> 时才用 <code>"w"</code> 模式正式打开。`
        },
        {
          type: "definition",
          labelEn: "Concept 10.2 — Standard Device Streams (stdin, stdout, stderr) & Physical Devices",
          labelZh: "核心概念 10.2 —— 标准设备文件流 (stdin, stdout, stderr) 与外部设备",
          contentEn: String.raw`<p>Whenever a C program starts execution, three standard file streams declared in <code>&lt;stdio.h&gt;</code> are automatically opened by the runtime environment (no <code>fopen</code> or <code>fclose</code> needed):</p>
          <ul>
            <li><strong><code>stdin</code> (standard input):</strong> Connected to the keyboard. <code>fscanf(stdin, "%d", &amp;num);</code> is identical to <code>scanf("%d", &amp;num);</code>, and <code>fgetc(stdin)</code> is identical to <code>getchar()</code>.</li>
            <li><strong><code>stdout</code> (standard output):</strong> Connected to the screen/terminal. <code>fprintf(stdout, "Hello!");</code> is identical to <code>printf("Hello!");</code>, and <code>fputc('a', stdout)</code> is identical to <code>putchar('a')</code>.</li>
            <li><strong><code>stderr</code> (standard error):</strong> Connected to the display device for system error messages (unbuffered so errors appear immediately even if <code>stdout</code> is redirected).</li>
          </ul>`,
          contentZh: String.raw`<p>当 C 程序启动运行时，系统会自动打开三个预定义的标准设备文件流指针（定义在 <code>&lt;stdio.h&gt;</code> 中，无需手动 <code>fopen</code> 或 <code>fclose</code>）：</p>
          <ul>
            <li><strong><code>stdin</code>（标准输入流）：</strong> 默认对应键盘。<code>fscanf(stdin, "%d", &amp;num)</code> 等价于 <code>scanf("%d", &amp;num)</code>；<code>fgetc(stdin)</code> 等价于 <code>getchar()</code>。</li>
            <li><strong><code>stdout</code>（标准输出流）：</strong> 默认对应显示器屏幕。<code>fprintf(stdout, "Hello!")</code> 等价于 <code>printf("Hello!")</code>；<code>fputc('a', stdout)</code> 等价于 <code>putchar('a')</code>。</li>
            <li><strong><code>stderr</code>（标准错误流）：</strong> 用于输出系统报错与诊断信息（无缓冲，即使 <code>stdout</code> 被重定向到文件，<code>stderr</code> 仍会立即显示在屏幕上）。</li>
          </ul>`,
          noteEn: String.raw`<strong>Why character pairs match but string pairs differ (PPT Slide 109–110):</strong> <code>getchar()</code> $\equiv$ <code>fgetc(stdin)</code> and <code>putchar(c)</code> $\equiv$ <code>fputc(c, stdout)</code> are exact drop-in replacements. However, <code>gets(s)</code> and <code>fgets(s, n, stdin)</code> are <strong>NOT</strong> identical: <code>fgets</code> requires 3 arguments and retains the <code>'\n'</code> character, whereas <code>gets</code> strips <code>'\n'</code>. Similarly, <code>puts(s)</code> appends a <code>'\n'</code> automatically, whereas <code>fputs(s, stdout)</code> does <strong>NOT</strong> append a <code>'\n'</code>!`,
          noteZh: String.raw`<strong>⚠️ PPT Slide 109–110 极易错对比 —— 为什么字符串文件函数与控制台函数不能简单互换？</strong>
          <ul>
            <li>单字符函数对完全等价：<code>getchar()</code> $\equiv$ <code>fgetc(stdin)</code>，<code>putchar(c)</code> $\equiv$ <code>fputc(c, stdout)</code>。</li>
            <li>但字符串函数对行为不同：<code>puts(s)</code> 输出后<strong>会自动追加换行符 <code>'\n'</code></strong>，而 <code>fputs(s, fp)</code> <strong>不会自动追加 <code>'\n'</code></strong>！同样，<code>fgets(s, n, fp)</code> 会保留读入的 <code>'\n'</code>，而旧版 <code>gets(s)</code> 会丢弃 <code>'\n'</code>。</li>
          </ul>`
        }
      ]
    },

    /* ========================================================================
     * 10.2 Reading from and Writing to Text Files
     * ====================================================================== */
    {
      id: "10.2",
      titleEn: "10.2 Reading from and Writing to Text Files",
      titleZh: "10.2 文本文件的读写操作与 EOF 结束判定",
      intuition: {
        en: String.raw`<p>Once you have an open <code>FILE *fp</code>, reading and writing text files mirrors console I/O: just prepend <code>f</code> and pass <code>fp</code>! The #1 subtlety is <strong>detecting End-Of-File (<code>EOF</code>)</strong>: C only knows it has reached the end of a file <em>after</em> a read function tries to read past the last character and hits the end-of-file sentinel.</p>`,
        zh: String.raw`<p>拿到打开的 <code>FILE *fp</code> 后，文本文件读写就像把控制台 I/O 加上前缀 <code>f</code> 并传入 <code>fp</code> 一样自然。本节最大的考点是<strong>文件结束符 <code>EOF</code> 的检测时机与返回值</strong>：C 语言只有在读取函数<strong>尝试越过最后一个有效字符读取时</strong>才会检测到 <code>EOF</code>，而且不同读取函数遇到文件末尾时的返回值并不相同！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 10.3 — Text File I/O Functions & EOF Return Values",
          labelZh: "核心概念 10.3 —— 文本文件六大读写函数与 EOF / NULL 返回值规范",
          contentEn: String.raw`<table>
            <thead>
              <tr><th>Category</th><th>Write Function</th><th>Read Function</th><th>End-of-File / Error Return</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Single Character</strong></td><td><code>fputc(c, fp);</code></td><td><code>int c = fgetc(fp);</code></td><td><code>fgetc</code> returns <strong><code>EOF</code></strong> (an <code>int</code>, usually <code>-1</code>).</td></tr>
              <tr><td><strong>Line / String</strong></td><td><code>fputs(str, fp);</code></td><td><code>fgets(str, n, fp);</code></td><td><code>fgets</code> returns <strong><code>NULL</code></strong> pointer at end-of-file!</td></tr>
              <tr><td><strong>Formatted Data</strong></td><td><code>fprintf(fp, fmt, ...);</code></td><td><code>fscanf(fp, fmt, ...);</code></td><td><code>fscanf</code> returns number of matched items, or <strong><code>EOF</code></strong> at end-of-file.</td></tr>
            </tbody>
          </table>
          <pre class="code-snippet">/* Standard Idiom 1: Reading a file line-by-line with fgets() */
char line[256];
while (fgets(line, sizeof(line), inFile) != NULL) {
    printf("%s", line); /* line already contains '\n' */
}

/* Standard Idiom 2: Reading formatted records with fscanf() (PPT Program 10.4) */
char descrip[40];
double price;
while (fscanf(inFile, "%39s %lf", descrip, &amp;price) == 2) {
    printf("%-12s %6.2f\n", descrip, price);
}

/* Standard Idiom 3: Reading the first line using a scan-set (Lab Sheet 10 Title 10-1) */
char c[1000];
fscanf(fptr, "%[^\n]", c); /* reads all characters up to the first '\n' */</pre>`,
          contentZh: String.raw`<table>
            <thead>
              <tr><th>读写粒度</th><th>写入函数</th><th>读取函数</th><th>读到文件末尾（End-of-File）的返回值</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>单字符读写</strong></td><td><code>fputc(c, fp);</code></td><td><code>int c = fgetc(fp);</code></td><td><code>fgetc</code> 返回符号常量 <strong><code>EOF</code></strong>（负整数，通常为 <code>-1</code>）</td></tr>
              <tr><td><strong>整行/字符串</strong></td><td><code>fputs(str, fp);</code></td><td><code>fgets(str, n, fp);</code></td><td><code>fgets</code> 返回空指针 <strong><code>NULL</code></strong>（绝不能与 <code>EOF</code> 比较！）</td></tr>
              <tr><td><strong>格式化数据</strong></td><td><code>fprintf(fp, fmt, ...);</code></td><td><code>fscanf(fp, fmt, ...);</code></td><td><code>fscanf</code> 正常返回成功匹配赋值的变量个数，文件末尾返回 <strong><code>EOF</code></strong></td></tr>
            </tbody>
          </table>
          <pre class="code-snippet">/* 范式 1：用 fgets() 逐行读取整个文本文件 */
char line[256];
while (fgets(line, sizeof(line), inFile) != NULL) {
    printf("%s", line);
}

/* 范式 2：用 fscanf() 逐条读取格式化记录（PPT prices.dat 案例） */
char descrip[40];
double price;
while (fscanf(inFile, "%39s %lf", descrip, &amp;price) == 2) {
    printf("%-12s %6.2f\n", descrip, price);
}

/* 范式 3：利用扫描集 %[^\n] 读取文件第一行（Lab 10 Title 10-1 核心写法） */
char c[1000];
fscanf(fptr, "%[^\n]", c); /* 读取除换行符 '\n' 以外的所有字符直到第一行结束 */</pre>`,
          noteEn: String.raw`<strong>Critical Exam Trap (PPT Slide 231): Why must <code>c = fgetc(fp)</code> use <code>int c</code> instead of <code>char c</code>?</strong> Because <code>EOF</code> is defined as <code>-1</code> (an <code>int</code> outside the <code>0..255</code> unsigned byte range). If <code>c</code> is declared as an <code>unsigned char</code>, <code>-1</code> becomes <code>255</code> and <code>c != EOF</code> is an infinite loop! If <code>c</code> is a signed <code>char</code>, a valid byte <code>0xFF</code> in a file would be misread as <code>EOF</code>. Always declare <code>int c;</code>!`,
          noteZh: String.raw`<strong>⚠️ PPT Slide 231 必考陷阱：为什么接收 <code>fgetc(fp)</code> 的变量必须声明为 <code>int c;</code> 而不能是 <code>char c;</code>？</strong>
          因为合法字节的取值范围是 <code>0..255</code>，为了不与任何有效字符冲突，<code>EOF</code> 被定义为负整数 <code>-1</code>（<code>int</code> 型）。若把 <code>c</code> 声明为 <code>char</code>，在无符号 <code>char</code> 平台上 <code>c</code> 永远大于等于 0，导致 <code>c != EOF</code> 陷入死循环；在有符号 <code>char</code> 平台上又会把值为 <code>0xFF</code> 的合法字节误判为 <code>EOF</code>！`
        }
      ]
    },

    /* ========================================================================
     * 10.3 Random File Access & Passing Filenames
     * ====================================================================== */
    {
      id: "10.3",
      titleEn: "10.3 Random File Access (fseek, ftell, rewind) & Passing Filenames",
      titleZh: "10.3 随机文件访问 (fseek, ftell, rewind) 与文件名参数传递",
      intuition: {
        en: String.raw`<p>Sequential access reads a file from start to finish like a cassette tape. <strong>Random file access</strong> lets you jump directly to any byte offset in constant time — like moving a turntable needle or array index — using <code>fseek()</code>, <code>ftell()</code>, and <code>rewind()</code>.</p>`,
        zh: String.raw`<p>顺序读写就像听老式磁带，必须从头顺着往后读；而<strong>随机文件访问（Random File Access）</strong>则像黑胶唱机或数组下标，允许你通过移动文件内部的位置指示器（File Position Indicator），直接跳转到文件的任意字节偏移量处读写！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 10.4 — fseek(), ftell(), and rewind() (PPT Slides 118–137)",
          labelZh: "核心概念 10.4 —— fseek()、ftell() 与 rewind() 详解及偏移量计算",
          contentEn: String.raw`<p>A binary stream supports positions measured in bytes (starting at <code>0</code> for the first byte of the file):</p>
          <ul>
            <li><strong><code>int fseek(FILE *fp, long offset, int origin);</code></strong> moves the file position by <code>offset</code> bytes (the parameter type is <code>long</code>; an <code>int</code> argument is converted automatically) relative to <code>origin</code>:
              <ul>
                <li><code>SEEK_SET</code>: beginning of the file (<code>offset &gt;= 0L</code>).</li>
                <li><code>SEEK_CUR</code>: current position (<code>offset</code> can be positive or negative).</li>
                <li><code>SEEK_END</code>: end of the file (e.g., <code>fseek(fp, 0L, SEEK_END)</code> moves to the end; <code>fseek(fp, -10L, SEEK_END)</code> moves 10 bytes before the end).</li>
              </ul>
            </li>
            <li><strong><code>long ftell(FILE *fp);</code></strong> returns the current byte offset from the beginning of the file (0-indexed) of the <em>next</em> character to be read or written.</li>
            <li><strong><code>void rewind(FILE *fp);</code></strong> resets the current position back to the start of the file (equivalent to <code>fseek(fp, 0L, SEEK_SET)</code> plus clearing error/EOF indicators).</li>
          </ul>
          <pre class="code-snippet">/* PPT Slide 130–136 Examples of fseek() */
fseek(inFile, 4L, SEEK_SET);   /* Move to the 5th byte (index 4) from the start */
fseek(inFile, 4L, SEEK_CUR);   /* Move forward 4 bytes from current position */
fseek(inFile, -4L, SEEK_CUR);  /* Move backward 4 bytes from current position */
fseek(inFile, 0L, SEEK_SET);   /* Move to start of file (same as rewind(inFile)) */
fseek(inFile, 0L, SEEK_END);   /* Move to end of file (ftell(inFile) now gives file size!) */
fseek(inFile, -10L, SEEK_END); /* Move to 10 bytes before the end of the file */</pre><p><strong>Text streams:</strong> use offset zero, or a previous <code>ftell</code> value with <code>SEEK_SET</code>. A text position need not count bytes. The <code>SEEK_*</code> macro values are not guaranteed to be 0, 1 and 2.</p>`,
          contentZh: String.raw`<p>每个打开的文件流内部都维护着一个当前读写位置指示器（二进制流中文件第 1 个字节的偏移量为 <code>0</code>）：</p>
          <ul>
            <li><strong><code>int fseek(FILE *fp, long offset, int origin);</code>：</strong> 将文件位置移动到相对于基准点 <code>origin</code> 偏移 <code>offset</code> 处（形参 <code>offset</code> 类型为 <code>long</code>，通常写作 <code>4L</code>、<code>-4L</code> 等长整型常量，普通 <code>int</code> 实参也会根据原型自动转换为 <code>long</code>）：
              <ul>
                <li><code>SEEK_SET</code>：以<strong>文件开头</strong>为基准。如二进制流中 <code>fseek(inFile, 4L, SEEK_SET);</code> 移到偏移量 4（即第 5 个字节）。</li>
                <li><code>SEEK_CUR</code>：以<strong>当前位置</strong>为基准。正数向后移，负数向前退（如 <code>fseek(inFile, -4L, SEEK_CUR);</code>）。</li>
                <li><code>SEEK_END</code>：以<strong>文件末尾</strong>为基准。如二进制流中 <code>fseek(inFile, 0L, SEEK_END);</code> 移至文件末尾，此时调用 <code>ftell(inFile)</code> 可得到字节偏移量。</li>
              </ul>
            </li>
            <li><strong><code>long ftell(FILE *fp);</code>：</strong> 返回当前文件位置指示器的值（<code>long</code> 类型；在二进制流中即距离文件开头的字节数，失败时返回 <code>-1L</code>）。</li>
            <li><strong><code>void rewind(FILE *fp);</code>：</strong> 将文件位置直接重置回文件开头，并清除错误与 EOF 标志。</li>
          </ul><p><strong>可移植性：</strong>文本流的位置未必是字节数；对文本流调用 <code>fseek</code> 应仅使用偏移 <code>0L</code>，或以 <code>SEEK_SET</code> 配合原先 <code>ftell</code> 的返回值。<code>SEEK_SET</code>、<code>SEEK_CUR</code>、<code>SEEK_END</code> 常见实现为 0、1、2，但标准仅要求用宏名而不保证具体数值。</p>`
        }
      ]
    },

    /* ========================================================================
     * 10.4 Case Study: Table of Constants, Binary Files & Common Errors
     * ====================================================================== */
    {
      id: "10.4",
      titleEn: "10.4 Case Study: Holiday Table, Binary Files (fwrite/fread) & Common Errors",
      titleZh: "10.4 案例研究：节假日常量表、二进制文件读写 (fwrite/fread) 与常见错误",
      intuition: {
        en: String.raw`<p>Real-world financial and scheduling software avoids hardcoding changing constants (like legal holidays or tax tables) in C source code. Instead, it stores them in an external text file (<code>Holidays.txt</code>), loads them into an array once via <code>getHolidays()</code>, and converts dates like <code>12/25/2026</code> into single <code>yyyymmdd</code> integers (<code>20261225</code>) for fast integer comparison!</p>`,
        zh: String.raw`<p>在金融与排班系统中，法定节假日每年都会调整。如果把日期硬编码在 C 源码里，每次放假调整都要重新编译程序。教材 10.5 节的案例研究展示了工程最佳实践：将节假日存放在外部文件 <code>Holidays.txt</code> 中，通过 <code>getHolidays()</code> 读入内存数组，并巧妙地用公式 <code>year * 10000 + month * 100 + day</code> 将月/日/年压缩为一个 8 位整数 <code>yyyymmdd</code>（例如 <code>20261225</code>），从而只需一次整数比较就能极速判定某天是否为节假日！</p>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Concept 10.5 — Case Study: Holiday Table (getHolidays & isHoliday) and Binary I/O (fwrite/fread)",
          labelZh: "核心概念 10.5 —— Holidays.txt 常量表案例与二进制文件块读写 (fwrite / fread)",
          contentEn: String.raw`<p><strong>1. Case Study: <code>getHolidays()</code> and <code>isHoliday()</code> (PPT Slides 142–207):</strong></p>
          <pre class="code-snippet">#define HOLIDAYS 20
int htable[HOLIDAYS]; /* global holiday table initialized to 0 */

int getHolidays(void)
{
    FILE *inFile = fopen("Holidays.txt", "r");
    int i = 0, mo, day, yr;
    if (inFile == NULL) {
        printf("Failed to open Holidays.txt\n");
        exit(1);
    }
    while (i &lt; HOLIDAYS &amp;&amp; fscanf(inFile, "%d/%d/%d", &amp;mo, &amp;day, &amp;yr) == 3) {
        htable[i] = yr * 10000 + mo * 100 + day; /* e.g. 20060101 */
        i++;
    }
    fclose(inFile);
    return i;
}

int isHoliday(int testDate)
{
    if (htable[0] == 0)
        getHolidays(); /* lazy load table on first call */
    for (int i = 0; i &lt; HOLIDAYS; i++)
        if (testDate == htable[i])
            return 1;
    return 0;
}</pre>
          <p><strong>2. Writing and Reading Binary Files (<code>fwrite</code> and <code>fread</code>, PPT Slides 212–221):</strong></p>
          <pre class="code-snippet">double prices[3] = { 39.25, 3.22, 1.03 };
FILE *binFp = fopen("prices.bin", "wb");
/* Write 1 double at a time or the whole array at once using sizeof() */
fwrite(&amp;prices[0], sizeof(double), 1, binFp);
fwrite(prices, sizeof(double), 3, binFp);
fclose(binFp);

/* Reading back in "rb" mode */
double readBack[3];
binFp = fopen("prices.bin", "rb");
fread(readBack, sizeof(double), 3, binFp);
fclose(binFp);</pre>`,
          contentZh: String.raw`<p><strong>1. 节假日表案例研究（PPT Slides 142–207）：</strong> <code>getHolidays()</code> 打开 <code>Holidays.txt</code>，用 <code>fscanf(inFile, "%d/%d/%d", &amp;mo, &amp;day, &amp;yr)</code> 读取日期并合成 <code>yr * 10000 + mo * 100 + day</code> 存入全局数组 <code>htable[]</code>；<code>isHoliday(int testDate)</code> 先检查若 <code>htable[0] == 0</code>（表为空）则自动调用 <code>getHolidays()</code> 加载，随后遍历比对。</p>
          <p><strong>2. 二进制文件块读写（<code>fwrite</code> 与 <code>fread</code>）：</strong></p>
          <ul>
            <li><strong>写入：</strong> <code>fwrite(&amp;var, sizeof(var), count, fp);</code> —— 将内存中从 <code>&amp;var</code> 开始的 <code>count</code> 个数据项（每项占 <code>sizeof(var)</code> 字节）原样写入二进制流 <code>fp</code>。</li>
            <li><strong>读取：</strong> <code>fread(&amp;var, sizeof(var), count, fp);</code> —— 从二进制流 <code>fp</code> 中读取 <code>count</code> 个大小为 <code>sizeof(var)</code> 的数据块存入 <code>&amp;var</code>，返回实际成功读取的项数。</li>
          </ul>`
        },
        {
          type: "warning",
          labelEn: "Concept 10.6 — Common Programming Errors in File Processing (PPT Slides 222–235)",
          labelZh: "核心概念 10.6 —— 第 10 章常见文件编程错误汇总",
          contentEn: String.raw`<ul>
            <li><strong>Using the external filename instead of the internal <code>FILE *</code> pointer:</strong> Writing <code>fscanf("prices.dat", "%lf", &amp;p);</code> instead of <code>fscanf(inFile, "%lf", &amp;p);</code>! Only <code>fopen()</code> takes the string filename; all other functions take the <code>FILE *</code> variable.</li>
            <li><strong>Omitting the file pointer argument altogether</strong> in calls like <code>fgets</code>, <code>fputc</code>, or <code>fprintf</code> (Also watch argument order: <code>fprintf(fp, fmt, ...)</code> and <code>fscanf(fp, fmt, ...)</code> put <code>fp</code> <strong>first</strong>, whereas <code>fputc(c, fp)</code>, <code>fputs(str, fp)</code>, <code>fgets(str, n, fp)</code>, and <code>fwrite(ptr, size, n, fp)</code> put <code>fp</code> <strong>last</strong>!).</li>
            <li><strong>Using a <code>char</code> variable to test for <code>EOF</code></strong> instead of <code>int</code>.</li>
            <li><strong>Not using <code>sizeof()</code></strong> when specifying byte counts in <code>fwrite()</code> and <code>fread()</code>; <code>fseek</code> accepts an integer argument converted to its <code>long</code> parameter.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>混淆外部文件名与内部文件指针：</strong> 除 <code>fopen("data.txt", "r")</code> 外，所有后续操作（<code>fscanf</code>, <code>fprintf</code>, <code>fgets</code>, <code>fclose</code> 等）都必须传入内部指针变量 <code>fp</code>，绝不能写 <code>fclose("data.txt")</code>！</li>
            <li><strong>⚠️ 考场高频坑 —— 文件指针 <code>fp</code> 的参数位置口诀：</strong>
              <ul>
                <li>带格式化串的 <strong><code>fprintf(fp, ...)</code> 和 <code>fscanf(fp, ...)</code>：<code>fp</code> 在最前面（第 1 个参数）</strong>！</li>
                <li>其余字符/字符串/二进制函数 <strong><code>fgetc(fp)</code>、<code>fputc(c, fp)</code>、<code>fputs(str, fp)</code>、<code>fgets(str, n, fp)</code>、<code>fread(..., fp)</code>、<code>fwrite(..., fp)</code>：<code>fp</code> 全在最后面（最后一个参数）</strong>！</li>
              </ul>
            </li>
            <li><strong>用 <code>char</code> 类型变量接收 <code>fgetc()</code> 的返回值来判断 <code>EOF</code></strong>（必须用 <code>int</code>）。</li>
            <li><strong>调用 <code>fwrite</code> / <code>fread</code> 时忘记使用 <code>sizeof()</code></strong> 计算类型字节数，从而硬编码错误的字节长度。</li>
          </ul>`
        }
      ]
    }
  ],

  /* ==========================================================================
   * Lecture Exercises (Lab Sheet 10 + Mini Project 3.4)
   * ======================================================================== */
  lectureExercises: [
    {
      id: "c-ch10-ex1",
      sourceEn: "Lab Sheet 10 · Title 10-1 (Reading the First Line from a File with Scan-Set)",
      sourceZh: "实验指导书 Lab 10 · Title 10-1（使用 fscanf 扫描集读取文件第一行）",
      questionEn: String.raw`<p>Write a C program to read the first line from a file named <code>file_10-1.txt</code> using <code>fopen()</code> in <code>"r"</code> mode and <code>fscanf(fptr, "%[^\n]", c)</code>. If the file cannot be opened, print an error message and exit with code <code>1</code>.</p>`,
      questionZh: String.raw`<p>编写 C 程序（Lab 10 Title 10-1）：以只读模式 <code>"r"</code> 打开文件 <code>file_10-1.txt</code>。若文件不存在则打印错误提示并调用 <code>exit(1)</code> 退出；若成功打开，使用 <code>fscanf(fptr, "%[^\n]", c)</code> 读取文件的第一行内容并打印到屏幕上，最后关闭文件。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt; /* For exit() function */

int main(void)
{
    char c[1000];
    FILE *fptr;

    if ((fptr = fopen("file_10-1.txt", "r")) == NULL) {
        printf("Error! opening file\n");
        /* Program exits if file pointer returns NULL. */
        exit(1);
    }

    /* reads text until newline is encountered */
    fscanf(fptr, "%[^\n]", c);
    printf("Data from the file:\n%s\n", c);
    fclose(fptr);

    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt; /* 提供 exit() 函数原型 */

int main(void)
{
    char c[1000];
    FILE *fptr;

    if ((fptr = fopen("file_10-1.txt", "r")) == NULL) {
        printf("Error! opening file\n");
        /* 若文件不存在导致返回 NULL，则直接终止程序 */
        exit(1);
    }

    /* %[^\n] 扫描集：持续读取所有字符（包括空格），直到遇到换行符 '\n' 为止 */
    fscanf(fptr, "%[^\n]", c);
    printf("Data from the file:\n%s\n", c);
    fclose(fptr);

    return 0;
}</pre>`,
      keyPointEn: String.raw`Unlike <code>%s</code> (which stops at spaces), the scan-set specifier <code>%[^\n]</code> matches any character <em>except</em> a newline <code>'\n'</code>, allowing <code>fscanf</code> to read an entire line with spaces!`,
      keyPointZh: String.raw`为什么不用 <code>%s</code>？因为 <code>%s</code> 遇到空格就会截断！而扫描集格式符 <code>%[^\n]</code> 表示“匹配除 <code>\n</code> 以外的任意字符”，因此可以一次性读出包含空格的整行文本。`
    },
    {
      id: "c-ch10-ex2",
      sourceEn: "Lab Sheet 10 · Title 10-2 (Writing a User Sentence to a Text File)",
      sourceZh: "实验指导书 Lab 10 · Title 10-2（使用 fgets 与 fprintf 将句子写入文件）",
      questionEn: String.raw`<p>Write a C program that opens <code>file_10-2.txt</code> in write mode (<code>"w"</code>), checks for <code>NULL</code>, prompts the user to enter a sentence using <code>fgets(sentence, sizeof(sentence), stdin)</code>, writes the sentence to the file using <code>fprintf()</code>, and closes the file.</p>`,
      questionZh: String.raw`<p>编写 C 程序（Lab 10 Title 10-2）：以写入模式 <code>"w"</code> 打开 <code>file_10-2.txt</code>，检查指针是否为 <code>NULL</code>；提示用户输入一句话并用 <code>fgets(sentence, sizeof(sentence), stdin)</code> 从键盘读取，随后用 <code>fprintf(fptr, "%s", sentence)</code> 写入文件并关闭文件流。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void)
{
    char sentence[1000];
    FILE *fptr;

    fptr = fopen("file_10-2.txt", "w");
    if (fptr == NULL) {
        printf("Error!");
        exit(1);
    }

    printf("Enter a sentence:\n");
    fgets(sentence, sizeof(sentence), stdin);
    fprintf(fptr, "%s", sentence);
    fclose(fptr);

    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void)
{
    char sentence[1000];
    FILE *fptr;

    fptr = fopen("file_10-2.txt", "w");
    if (fptr == NULL) {
        printf("Error!");
        exit(1);
    }

    printf("Enter a sentence:\n");
    fgets(sentence, sizeof(sentence), stdin);
    fprintf(fptr, "%s", sentence);
    fclose(fptr);

    return 0;
}</pre>`,
      keyPointEn: String.raw`Never pass a user-supplied string directly as the first format argument to <code>fprintf(fptr, sentence)</code> (format-string vulnerability if the user types <code>%s</code> or <code>%n</code>); always use <code>fprintf(fptr, "%s", sentence)</code> or <code>fputs(sentence, fptr)</code>.`,
      keyPointZh: String.raw`安全编程规范：将字符串变量写入文件时，应写 <code>fprintf(fptr, "%s", sentence)</code> 或 <code>fputs(sentence, fptr)</code>，切忌直接把用户输入的变量作为格式化控制串参数传入。`
    },
    {
      id: "c-ch10-ex3",
      sourceEn: "Lab Sheet 10 · More Practice 1 (Appending Student Records with Encrypted Marks)",
      sourceZh: "实验指导书 Lab 10 · More Practice 1（追加写入学生记录并对成绩进行多项式加密）",
      questionEn: String.raw`<p>Write a C program to store student information (<code>ID</code>, <code>Name</code>, and <code>Mark</code>) into a text file using append mode (<code>"a"</code>). Before writing the mark to the file, pass the original mark to an encryption function <code>int encrypt(int m)</code> that computes the quadratic transformation $E(m) = 2m^2 + 7m + 3$ (or $2m^2 + 3m - 4$), and write the encrypted mark alongside the student's ID and Name.</p>`,
      questionZh: String.raw`<p>编写 C 程序（Lab 10 More Practice 1）：使用追加模式（<code>"a"</code>）打开学生档案文件 <code>student.txt</code>，循环录入若干名学生的学号（ID）、姓名（Name）与成绩（Mark）。要求编写一个加密函数 <code>int encrypt(int m)</code>，通过二次多项式公式 $E(m) = 2m^2 + 7m + 3$（或实验指导书示例中的 $2\text{pow}(m,2) + 3m - 4$）对成绩进行加密转换，并将学号、姓名及加密后的成绩写入文件中。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;math.h&gt;

/* Polynomial encryption function from Lab Sheet 10 */
int encrypt(int mark)
{
    return (int)(2 * pow(mark, 2) + 7 * mark + 3);
    /* Alternative formula variant: return 2 * mark * mark + 3 * mark - 4; */
}

int main(void)
{
    FILE *fptr;
    char id[20], name[50];
    int i, num, mark, encMark;

    fptr = fopen("student.txt", "a");
    if (fptr == NULL) {
        printf("Error opening student.txt!\n");
        exit(1);
    }

    printf("Enter number of students: ");
    scanf("%d", &amp;num);

    for (i = 0; i &lt; num; ++i) {
        printf("\nFor student %d:\nEnter ID: ", i + 1);
        scanf("%19s", id);
        printf("Enter Name: ");
        scanf("%49s", name);
        printf("Enter Mark: ");
        scanf("%d", &amp;mark);

        encMark = encrypt(mark);
        fprintf(fptr, "ID: %s\tName: %s\tEncrypted Mark: %d\n", id, name, encMark);
    }

    fclose(fptr);
    printf("\nRecords successfully appended to student.txt.\n");
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;math.h&gt;

/* Lab 10 成绩多项式加密函数：E(m) = 2*m^2 + 7*m + 3（或 2*m^2 + 3*m - 4） */
int encrypt(int mark)
{
    return (int)(2 * pow(mark, 2) + 7 * mark + 3);
}

int main(void)
{
    FILE *fptr;
    char id[20], name[50];
    int i, num, mark, encMark;

    /* 使用 "a" (append) 模式：多次运行程序不会覆盖已有学生记录，而是在末尾追加 */
    fptr = fopen("student.txt", "a");
    if (fptr == NULL) {
        printf("Error opening student.txt!\n");
        exit(1);
    }

    printf("Enter number of students: ");
    scanf("%d", &amp;num);

    for (i = 0; i &lt; num; ++i) {
        printf("\nFor student %d:\nEnter ID: ", i + 1);
        scanf("%19s", id);
        printf("Enter Name: ");
        scanf("%49s", name);
        printf("Enter Mark: ");
        scanf("%d", &amp;mark);

        encMark = encrypt(mark);
        fprintf(fptr, "ID: %s\tName: %s\tEncrypted Mark: %d\n", id, name, encMark);
    }

    fclose(fptr);
    printf("\nRecords successfully appended to student.txt.\n");
    return 0;
}</pre>`,
      keyPointEn: String.raw`Opening with mode <code>"a"</code> ensures that running the program multiple times appends new student records to the end of <code>student.txt</code> instead of wiping out previous entries.`,
      keyPointZh: String.raw`本题结合了第 6 章的自定义函数与第 10 章的追加写模式 <code>"a"</code>：每次运行程序录入的新学生都会追加在 <code>student.txt</code> 末尾，不会抹掉历史记录。`
    },
    {
      id: "c-ch10-ex4",
      sourceEn: "Mini Project 3.4 · Word Frequency Counter on sample.txt (Ch 9–10 Synthesis)",
      sourceZh: "课程实战项目 3.4 · 文本文件词频统计与 Top-10 排行榜（Ch 9–10 综合）",
      questionEn: String.raw`<p>Write a C program that opens <code>sample.txt</code> in read mode (<code>"r"</code>), tokenizes the text character-by-character using <code>fgetc(fp)</code>, <code>isalpha()</code>, and <code>tolower()</code> (ignoring case and punctuation), counts the frequency of each distinct word in an array of structs, sorts the words in descending order of frequency, and prints the top 10 most common words.</p>`,
      questionZh: String.raw`<p>编写 课程第 3 部分压轴综合项目（Mini Project 3.4 词频统计器）：打开文本文件 <code>sample.txt</code>，用 <code>while ((c = fgetc(fp)) != EOF)</code> 逐字符扫描，利用 <code>isalpha()</code> 与 <code>tolower()</code> 将字母统一转为小写并切分出单词（自动忽略标点与空白），统计每个单词出现的次数，按词频从高到低排序后打印前 10 个高频词。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 3.4 — Word Frequency Counter (p3-4.c) */
#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#include &lt;ctype.h&gt;

#define MAX_WORDS 5000
#define WORD_LEN  32

typedef struct { char w[WORD_LEN]; int c; } Entry;

Entry dict[MAX_WORDS];
int nw = 0;

void addWord(const char *w)
{
    for (int i = 0; i &lt; nw; i++)
        if (strcmp(dict[i].w, w) == 0) { dict[i].c++; return; }
    if (nw &lt; MAX_WORDS) {
        strncpy(dict[nw].w, w, WORD_LEN - 1);
        dict[nw].w[WORD_LEN - 1] = '\0';
        dict[nw].c = 1;
        nw++;
    }
}

int main(void)
{
    FILE *fp = fopen("sample.txt", "r");
    if (!fp) { printf("Cannot open sample.txt\n"); return 1; }

    char word[WORD_LEN];
    int wi = 0, c;
    while ((c = fgetc(fp)) != EOF) {
        if (isalpha((unsigned char)c)) {
            if (wi &lt; WORD_LEN - 1)
                word[wi++] = (char)tolower((unsigned char)c);
        } else if (wi &gt; 0) {
            word[wi] = '\0';
            addWord(word);
            wi = 0;
        }
    }
    if (wi &gt; 0) { word[wi] = '\0'; addWord(word); }
    fclose(fp);

    /* Sort by count descending */
    for (int i = 0; i &lt; nw - 1; i++)
        for (int j = i + 1; j &lt; nw; j++)
            if (dict[j].c &gt; dict[i].c) {
                Entry t = dict[i]; dict[i] = dict[j]; dict[j] = t;
            }

    printf("Top 10 words:\n");
    int top = nw &lt; 10 ? nw : 10;
    for (int i = 0; i &lt; top; i++)
        printf("%2d. %-15s %d\n", i + 1, dict[i].w, dict[i].c);

    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 实战项目 3.4 —— 文本文件词频统计器 (p3-4.c) */
#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#include &lt;ctype.h&gt;

#define MAX_WORDS 5000
#define WORD_LEN  32

typedef struct { char w[WORD_LEN]; int c; } Entry;

Entry dict[MAX_WORDS];
int nw = 0;

void addWord(const char *w)
{
    for (int i = 0; i &lt; nw; i++)
        if (strcmp(dict[i].w, w) == 0) { dict[i].c++; return; }
    if (nw &lt; MAX_WORDS) {
        strncpy(dict[nw].w, w, WORD_LEN - 1);
        dict[nw].w[WORD_LEN - 1] = '\0';
        dict[nw].c = 1;
        nw++;
    }
}

int main(void)
{
    FILE *fp = fopen("sample.txt", "r");
    if (!fp) { printf("Cannot open sample.txt\n"); return 1; }

    char word[WORD_LEN];
    int wi = 0, c;
    while ((c = fgetc(fp)) != EOF) {
        if (isalpha((unsigned char)c)) {
            if (wi &lt; WORD_LEN - 1)
                word[wi++] = (char)tolower((unsigned char)c);
        } else if (wi &gt; 0) {
            word[wi] = '\0';
            addWord(word);
            wi = 0;
        }
    }
    if (wi &gt; 0) { word[wi] = '\0'; addWord(word); } /* 处理文件末尾未以非字母结尾的最后一个词 */
    fclose(fp);

    /* 按词频从高到低排序 */
    for (int i = 0; i &lt; nw - 1; i++)
        for (int j = i + 1; j &lt; nw; j++)
            if (dict[j].c &gt; dict[i].c) {
                Entry t = dict[i]; dict[i] = dict[j]; dict[j] = t;
            }

    printf("Top 10 words:\n");
    int top = nw &lt; 10 ? nw : 10;
    for (int i = 0; i &lt; top; i++)
        printf("%2d. %-15s %d\n", i + 1, dict[i].w, dict[i].c);

    return 0;
}</pre>`,
      keyPointEn: String.raw`Notice the post-loop check <code>if (wi &gt; 0) { word[wi] = '\0'; addWord(word); }</code>: if the file ends with a letter rather than a newline or punctuation mark, the last word is still sitting in <code>word[]</code> when <code>fgetc(fp)</code> returns <code>EOF</code>!`,
      keyPointZh: String.raw`边界细节：循环结束后必须再判断一次 <code>if (wi &gt; 0)</code>！因为如果文件末尾最后一个单词后面直接就是 <code>EOF</code> 而没有换行或标点，循环内 <code>else if (wi &gt; 0)</code> 分支不会触发，补上这一句才能保证最后一个单词不丢失。`
    }
  ],

  /* ==========================================================================
   * Exam Patterns
   * ======================================================================== */
  examPatterns: [
    {
      titleEn: "Pattern 1: fopen() Modes, NULL Check, and Overwrite vs Append",
      titleZh: "考法一：fopen() 模式辨析、NULL 检查与覆盖/追加行为",
      freq: "★★★★★",
      descEn: String.raw`Questions regularly test what happens when opening an existing file vs a non-existent file under <code>"r"</code>, <code>"w"</code>, <code>"a"</code>, and <code>"r+"</code>. Remember: only <code>"r"</code> and <code>"r+"</code> fail with <code>NULL</code> when the file does not exist; <code>"w"</code> and <code>"w+"</code> wipe out existing files; <code>"a"</code> and <code>"a+"</code> preserve existing data and write at the end.`,
      descZh: String.raw`选择题必考 <code>"r"</code>、<code>"w"</code>、<code>"a"</code>、<code>"r+"</code>、<code>"w+"</code> 在“文件已存在”与“文件不存在”时的行为对比：只有 <code>"r"</code> 和 <code>"r+"</code> 在文件不存在时返回 <code>NULL</code>；<code>"w"</code> 和 <code>"w+"</code> 会无条件抹除已有文件内容；<code>"a"</code> 则在末尾追加。`
    },
    {
      titleEn: "Pattern 2: Tracing fseek(), ftell(), and rewind() Byte Offsets",
      titleZh: "考法二：随机文件访问 fseek / ftell / rewind 的偏移量追踪计算",
      freq: "★★★★☆",
      descEn: String.raw`Given a text file containing e.g. <code>"ABCDEFGHIJ"</code> (10 bytes at offsets <code>0..9</code>), exams ask which character is returned by <code>fgetc(fp)</code> after a sequence of <code>fseek(fp, 4L, SEEK_SET)</code>, <code>fseek(fp, -2L, SEEK_CUR)</code>, or <code>fseek(fp, -3L, SEEK_END)</code> calls, and what <code>ftell(fp)</code> returns afterward (remember: reading 1 character with <code>fgetc(fp)</code> automatically advances the file position by +1!).`,
      descZh: String.raw`常给出一串文件字符（如 10 个字节 <code>"ABCDEFGHIJ"</code>，偏移量为 <code>0..9</code>），考察连续执行 <code>fseek(fp, 4L, SEEK_SET)</code>、<code>fgetc(fp)</code>、<code>fseek(fp, -2L, SEEK_CUR)</code> 后的输出字符及 <code>ftell(fp)</code> 的返回值。<strong>切记：每次调用 <code>fgetc(fp)</code> 读取 1 个字符后，文件当前位置会自动向后推进 +1！</strong>`
    },
    {
      titleEn: "Pattern 3: End-of-File Loop Idioms (EOF vs NULL) & Parameter Order",
      titleZh: "考法三：文件循环读取条件 (EOF vs NULL) 与函数参数顺序填空",
      freq: "★★★★★",
      descEn: String.raw`Code-completion questions test <code>while (fscanf(fp, ...) == expected_assignment_count)</code>, <code>while ((c = fgetc(fp)) != EOF)</code>, and <code>while (fgets(buf, sizeof(buf), fp) != NULL)</code>, as well as the position of <code>fp</code> (first in <code>fprintf</code>/<code>fscanf</code>, last in <code>fgetc</code>/<code>fputc</code>/<code>fgets</code>/<code>fputs</code>/<code>fread</code>/<code>fwrite</code>).`,
      descZh: String.raw`程序填空题最爱考三大读取循环的终止条件（<code>fgetc</code> / <code>fscanf</code> 判 <code>!= EOF</code>，而 <code>fgets</code> 判 <code>!= NULL</code>），以及文件指针 <code>fp</code> 在各个函数中的参数位置（<code>fprintf</code> / <code>fscanf</code> 放第 1 个，其余全部放最后 1 个）。`
    }
  ],

  /* ==========================================================================
   * Practice Questions (7 Questions: mix of mcq, tf, calc, code)
   * ======================================================================== */
  practiceQuestions: [
    {
      id: "c-lang-ch10-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Ch 10.1 · fopen() Modes & Existing Files",
      sourceTagZh: "10.1 节核心考点 · fopen() 打开模式与已有文件行为",
      questionEn: String.raw`<p>Suppose the file <code>"report.txt"</code> already exists on disk and contains 500 bytes of important data. What happens when your program executes <code>FILE *fp = fopen("report.txt", "w");</code>?</p>
      <ol type="A">
        <li><code>fopen</code> returns <code>NULL</code> because the file already exists.</li>
        <li>The file is opened and new data written with <code>fprintf</code> will be appended after the existing 500 bytes.</li>
        <li>The existing 500 bytes of <code>"report.txt"</code> are immediately erased, and writing starts at the beginning of an empty file.</li>
        <li>The existing 500 bytes are preserved, and writing overwrites bytes starting from the beginning without truncating the rest.</li>
      </ol>`,
      questionZh: String.raw`<p>假设磁盘上已经存在文件 <code>"report.txt"</code>，其中存有 500 字节的重要数据。当程序执行 <code>FILE *fp = fopen("report.txt", "w");</code> 时会发生什么？</p>
      <ol type="A">
        <li>因为文件已存在，<code>fopen</code> 打开失败并返回 <code>NULL</code>。</li>
        <li>文件成功打开，后续用 <code>fprintf</code> 写入的新数据会追加在原有 500 字节之后。</li>
        <li><code>"report.txt"</code> 中原有的 500 字节数据被立即清空擦除，从空文件开头开始写入。</li>
        <li>原有 500 字节保留，新数据仅从文件头开始覆盖对应字节而不截断后续内容。</li>
      </ol>`,
      hintEn: String.raw`Compare mode <code>"w"</code> (write/truncate) with mode <code>"a"</code> (append) and mode <code>"r+"</code> (update).`,
      hintZh: String.raw`区分只写模式 <code>"w"</code>（截断重写）、追加模式 <code>"a"</code> 与更新模式 <code>"r+"</code>。`,
      answerShortEn: String.raw`C (Existing contents are erased/truncated to 0 bytes)`,
      answerShortZh: String.raw`C（原有内容被立即清空擦除）`,
      solutionEn: String.raw`<p>Opening an existing file with mode <code>"w"</code> (or <code>"wb"</code> / <code>"w+"</code>) immediately destroys its previous contents and truncates the file length to zero (Option <strong>C</strong>). To append to the end, use <code>"a"</code>; to overwrite from the start without truncating the entire file, use <code>"r+"</code>.</p>`,
      solutionZh: String.raw`<p>以 <code>"w"</code>（或 <code>"wb"</code>、<code>"w+"</code>）模式打开已存在的文件时，操作系统会立即销毁原文件的所有内容并将文件长度截断为 0（选 <strong>C</strong>）。若想在末尾追加应使用 <code>"a"</code>；若想保留原文件并在开头读写更新应使用 <code>"r+"</code>。</p>`
    },
    {
      id: "c-lang-ch10-q2",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "PPT Ch 10 · Common Programming Errors & Standard Streams",
      sourceTagZh: "课堂 PPT 概念辨析 · 文件指针、标准流与 EOF 判断",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>After opening a file with <code>FILE *inFile = fopen("prices.dat", "r");</code>, you should close it using <code>fclose("prices.dat");</code>.</li>
        <li>The standard streams <code>stdin</code>, <code>stdout</code>, and <code>stderr</code> are automatically opened when a C program starts, and <code>fprintf(stdout, "Hi\n");</code> is equivalent to <code>printf("Hi\n");</code>.</li>
        <li>When reading a file line-by-line with <code>fgets(buf, sizeof(buf), fp)</code>, the function returns <code>EOF</code> when the end of the file is reached.</li>
        <li>To detect <code>EOF</code> reliably when reading character-by-character with <code>fgetc(fp)</code>, the variable storing the returned character should be declared as <code>int</code> rather than <code>char</code>.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列关于 C 语言文件操作的命题是 <strong>True（真）</strong> 还是 <strong>False（假）</strong>：</p>
      <ol>
        <li>执行 <code>FILE *inFile = fopen("prices.dat", "r");</code> 打开文件后，关闭该文件应写为 <code>fclose("prices.dat");</code>。</li>
        <li>标准设备流 <code>stdin</code>、<code>stdout</code> 和 <code>stderr</code> 在程序启动时会自动打开，且 <code>fprintf(stdout, "Hi\n");</code> 等价于 <code>printf("Hi\n");</code>。</li>
        <li>使用 <code>fgets(buf, sizeof(buf), fp)</code> 逐行读取文件时，读到文件末尾会返回符号常量 <code>EOF</code>。</li>
        <li>使用 <code>fgetc(fp)</code> 逐字符读取文件并判断 <code>EOF</code> 时，接收返回值的变量应当声明为 <code>int</code> 类型而非 <code>char</code> 类型。</li>
      </ol>`,
      hintEn: String.raw`Check what <code>fclose()</code> expects as its argument and what pointer type <code>fgets()</code> returns!`,
      hintZh: String.raw`检查 <code>fclose()</code> 的参数类型，以及返回指针的 <code>fgets()</code> 在遇到文件末尾时返回什么！`,
      answerShortEn: String.raw`1: False, 2: True, 3: False, 4: True`,
      answerShortZh: String.raw`1：假（False），2：真（True），3：假（False），4：真（True）`,
      solutionEn: String.raw`<ol>
        <li><strong>False:</strong> Only <code>fopen()</code> uses the external string name <code>"prices.dat"</code>. Every other function, including <code>fclose(inFile);</code>, must use the internal file pointer variable!</li>
        <li><strong>True:</strong> <code>stdin</code>, <code>stdout</code>, and <code>stderr</code> are pre-opened standard streams, and <code>printf(...)</code> is defined as writing formatted output to <code>stdout</code>.</li>
        <li><strong>False:</strong> <code>fgets()</code> returns a <code>char *</code> pointer, so it returns <strong><code>NULL</code></strong> (not <code>EOF</code>) upon reaching end-of-file! Only <code>fgetc()</code> and <code>fscanf()</code> return <code>EOF</code>.</li>
        <li><strong>True:</strong> <code>EOF</code> is a negative <code>int</code> (typically <code>-1</code>), which requires an <code>int</code> variable to distinguish it from all 256 possible byte values (<code>0..255</code>).</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假）：</strong> 这是 PPT Slide 224 列出的头号常见错误！除 <code>fopen</code> 外，所有文件函数都必须传入内部文件指针名 <code>fclose(inFile);</code>，绝不能传外部文件名字符串。</li>
        <li><strong>True（真）：</strong> 三个标准设备流由系统自动打开，向 <code>stdout</code> 调用 <code>fprintf</code> 完全等价于 <code>printf</code>。</li>
        <li><strong>False（假）：</strong> <code>fgets()</code> 的返回类型是 <code>char *</code>，遇到文件末尾或出错时返回空指针 <strong><code>NULL</code></strong>！<code>fgetc()</code> 和 <code>fscanf()</code> 才返回 <code>EOF</code>。</li>
        <li><strong>True（真）：</strong> <code>EOF</code> 是负整数（通常为 <code>-1</code>），必须用 <code>int</code> 变量接收才能与 <code>0..255</code> 范围内的任意字节区分开。</li>
      </ol>`
    },
    {
      id: "c-lang-ch10-q3",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Section 10.3 · Tracing fseek(), ftell(), and rewind()",
      sourceTagZh: "10.3 节核心计算 · fseek、ftell 与 rewind 随机访问偏移量追踪",
      questionEn: String.raw`<p>Suppose the file <code>"alpha.txt"</code> contains the exact 10 characters <code>"0123456789"</code> (with no newline). Trace the following code and state what is printed on each of the 4 <code>printf</code> lines:</p>
      <pre class="code-snippet">FILE *fp = fopen("alpha.txt", "rb");
int c;
fseek(fp, 4L, SEEK_SET);
c = fgetc(fp);
printf("1: %c, pos=%ld\n", c, ftell(fp));

fseek(fp, 2L, SEEK_CUR);
c = fgetc(fp);
printf("2: %c, pos=%ld\n", c, ftell(fp));

fseek(fp, -3L, SEEK_END);
c = fgetc(fp);
printf("3: %c, pos=%ld\n", c, ftell(fp));

rewind(fp);
c = fgetc(fp);
printf("4: %c, pos=%ld\n", c, ftell(fp));
fclose(fp);</pre>`,
      questionZh: String.raw`<p>设文件 <code>"alpha.txt"</code> 中恰好存有 10 个字符 <code>"0123456789"</code>（偏移量依次为 0 到 9，无换行符）。追踪以下代码的执行过程，写出 4 条 <code>printf</code> 语句各自打印的字符和 <code>pos</code> 数值：</p>
      <pre class="code-snippet">FILE *fp = fopen("alpha.txt", "rb");
int c;
fseek(fp, 4L, SEEK_SET);
c = fgetc(fp);
printf("1: %c, pos=%ld\n", c, ftell(fp));

fseek(fp, 2L, SEEK_CUR);
c = fgetc(fp);
printf("2: %c, pos=%ld\n", c, ftell(fp));

fseek(fp, -3L, SEEK_END);
c = fgetc(fp);
printf("3: %c, pos=%ld\n", c, ftell(fp));

rewind(fp);
c = fgetc(fp);
printf("4: %c, pos=%ld\n", c, ftell(fp));
fclose(fp);</pre>`,
      hintEn: String.raw`Each read is now a separate statement before <code>ftell(fp)</code>, so the printed position is after that read. Assume successful I/O on the binary stream.`,
      hintZh: String.raw`代码已先单独执行 fgetc，再调用 ftell，因此输出的是读取后的文件位置。假设二进制流的各次 I/O 均成功。`,
      answerShortEn: String.raw`1: '4' (pos becomes 5); 2: '7' (pos becomes 8); 3: '7' (pos becomes 8); 4: '0' (pos becomes 1).`,
      answerShortZh: String.raw`1：读出 '4'（读后位置为 5）；2：读出 '7'（读后位置为 8）；3：读出 '7'（读后位置为 8）；4：读出 '0'（读后位置为 1）。`,
      solutionEn: String.raw`<ol>
        <li><code>fseek(fp, 4L, SEEK_SET)</code> moves to offset <code>4</code>. <code>fgetc(fp)</code> reads <code>'4'</code> and advances the position to <strong><code>5</code></strong>.</li>
        <li><code>fseek(fp, 2L, SEEK_CUR)</code> moves from current offset <code>5</code> to $5 + 2 = 7$. <code>fgetc(fp)</code> reads <code>'7'</code> and advances the position to <strong><code>8</code></strong>.</li>
        <li><code>fseek(fp, -3L, SEEK_END)</code> moves from end-of-file (offset <code>10</code>) to $10 - 3 = 7$. <code>fgetc(fp)</code> reads <code>'7'</code> and advances the position to <strong><code>8</code></strong>.</li>
        <li><code>rewind(fp)</code> resets position to offset <code>0</code>. <code>fgetc(fp)</code> reads <code>'0'</code> and advances the position to <strong><code>1</code></strong>.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><code>fseek(fp, 4L, SEEK_SET)</code> 定位到距文件头偏移 <code>4</code> 处；<code>fgetc(fp)</code> 读出字符 <strong><code>'4'</code></strong>，同时文件位置自动后移 1 位变为 <strong><code>5</code></strong>。</li>
        <li><code>fseek(fp, 2L, SEEK_CUR)</code> 从当前位置 <code>5</code> 向后移 2 字节到达偏移 <code>7</code>；<code>fgetc(fp)</code> 读出字符 <strong><code>'7'</code></strong>，读后位置变为 <strong><code>8</code></strong>。</li>
        <li><code>fseek(fp, -3L, SEEK_END)</code> 从文件尾（总长 10，即偏移 <code>10</code>）向前退 3 字节到达偏移 $10 - 3 = 7$；<code>fgetc(fp)</code> 读出字符 <strong><code>'7'</code></strong>，读后位置变为 <strong><code>8</code></strong>。</li>
        <li><code>rewind(fp)</code> 将位置重置回文件开头偏移 <code>0</code>；<code>fgetc(fp)</code> 读出字符 <strong><code>'0'</code></strong>，读后位置变为 <strong><code>1</code></strong>。</li>
      </ol>`
    },
    {
      id: "c-lang-ch10-q4",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Website Section 10.2 · Write and Read Back with w+ and rewind()",
      sourceTagZh: "网站 10.2 节编程示例 · w+ 读写模式与 rewind() 配合追踪",
      questionEn: String.raw`<p>What is printed by the following program from Section 10.2? What would happen if the call to <code>rewind(fp);</code> on line 7 were omitted?</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    FILE *fp = fopen("data.txt", "w+");
    fprintf(fp, "42 3.14 hello\n");
    rewind(fp);

    int i = 0; float f = 0.0f; char buf[32] = "";
    fscanf(fp, "%d %f %31s", &amp;i, &amp;f, buf);
    printf("Read back: %d / %.2f / %s\n", i, f, buf);
    fclose(fp);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>网站 10.2 节的下列示例程序输出什么？如果删去第 7 行的 <code>rewind(fp);</code>，会发生什么后果？</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    FILE *fp = fopen("data.txt", "w+");
    fprintf(fp, "42 3.14 hello\n");
    rewind(fp);

    int i = 0; float f = 0.0f; char buf[32] = "";
    fscanf(fp, "%d %f %31s", &amp;i, &amp;f, buf);
    printf("Read back: %d / %.2f / %s\n", i, f, buf);
    fclose(fp);
    return 0;
}</pre>`,
      hintEn: String.raw`After <code>fprintf</code> finishes writing, where is the file position indicator pointing?`,
      hintZh: String.raw`想一想：刚执行完 <code>fprintf</code> 写入后，文件的位置指针停在哪里？`,
      answerShortEn: String.raw`Prints “Read back: 42 / 3.14 / hello”. Removing rewind without another intervening fflush or positioning operation violates the update-stream sequencing rule; no output is guaranteed.`,
      answerShortZh: String.raw`输出 Read back: 42 / 3.14 / hello。若删去 rewind 且不增加 fflush 或定位操作，会违反更新流的读写切换规则，不能保证任何输出。`,
      solutionEn: String.raw`<p>With <code>rewind(fp);</code>, the file position is moved from the end of the newly written text back to byte 0, so <code>fscanf</code> reads back the three items and prints <code>Read back: 42 / 3.14 / hello</code>.</p>
      <p>If <code>rewind(fp);</code> is removed without an intervening <code>fflush</code> or file-positioning operation, switching directly from output to input on this update stream violates the C stream rule and has undefined behavior. It is therefore incorrect to predict that <code>fscanf</code> must simply return EOF. The original <code>rewind</code> both performs a permitted positioning operation and moves back to the stored data.</p>`,
      solutionZh: String.raw`<p>保留 <code>rewind(fp);</code> 时，文件位置指针从刚写完的末尾移回文件开头（偏移量 0），因此 <code>fscanf</code> 成功读回三个变量并输出：<code>Read back: 42 / 3.14 / hello</code>。</p>
      <p>若删去 <code>rewind(fp);</code> 且不补充 <code>fflush</code> 或文件定位操作，就从输出直接切换到更新流的输入，属于未定义行为；不能断言 <code>fscanf</code> 一定只是返回 EOF。原来的 rewind 同时满足切换要求并把位置移回已写入的数据。</p>`
    },
    {
      id: "c-lang-ch10-q5",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "PPT Section 10.6 · Binary File I/O with fwrite() and fread()",
      sourceTagZh: "PPT 10.6 节 · 二进制文件块写入 fwrite 与块读取 fread",
      questionEn: String.raw`<p>Given an array <code>double rates[50];</code> and an open binary output stream <code>FILE *outFp = fopen("rates.bin", "wb");</code>, which statement correctly writes all 50 elements of <code>rates</code> to the binary file in a single call?</p>
      <ol type="A">
        <li><code>fprintf(outFp, "%lf", rates, 50);</code></li>
        <li><code>fwrite(rates, sizeof(double), 50, outFp);</code></li>
        <li><code>fwrite(outFp, rates, 50, sizeof(double));</code></li>
        <li><code>fread(rates, sizeof(double), 50, outFp);</code></li>
      </ol>`,
      questionZh: String.raw`<p>设有双精度数组 <code>double rates[50];</code> 以及已按二进制写模式打开的文件流 <code>FILE *outFp = fopen("rates.bin", "wb");</code>。下列哪条语句能一次性将 <code>rates</code> 的全部 50 个元素以二进制形式写入文件？</p>
      <ol type="A">
        <li><code>fprintf(outFp, "%lf", rates, 50);</code></li>
        <li><code>fwrite(rates, sizeof(double), 50, outFp);</code></li>
        <li><code>fwrite(outFp, rates, 50, sizeof(double));</code></li>
        <li><code>fread(rates, sizeof(double), 50, outFp);</code></li>
      </ol>`,
      hintEn: String.raw`The prototype of <code>fwrite</code> is <code>size_t fwrite(const void *ptr, size_t size, size_t count, FILE *stream);</code>.`,
      hintZh: String.raw`牢记 <code>fwrite</code> 的四个参数顺序：<code>(数据首地址, 单个元素字节大小 sizeof, 元素个数, 文件流指针 fp)</code>。`,
      answerShortEn: String.raw`B (fwrite(rates, sizeof(double), 50, outFp);)`,
      answerShortZh: String.raw`B (fwrite(rates, sizeof(double), 50, outFp);)`,
      solutionEn: String.raw`<p><code>fwrite(ptr, size, count, fp)</code> takes: (1) the base address of the memory buffer (<code>rates</code>), (2) the size in bytes of each element (<code>sizeof(double)</code>), (3) the number of elements (<code>50</code>), and (4) the <code>FILE *</code> stream at the end (<code>outFp</code>). Thus Option <strong>B</strong> is correct.</p>`,
      solutionZh: String.raw`<p><code>fwrite(ptr, size, count, fp)</code> 的四个参数依次为：① 待写数据的内存首地址 <code>rates</code>；② 单个数据项的字节大小 <code>sizeof(double)</code>（PPT 强调绝不能省略 <code>sizeof</code>）；③ 元素个数 <code>50</code>；④ 目标文件流指针 <code>outFp</code>（放在最后）。故选 <strong>B</strong>。</p>`
    },
    {
      id: "c-lang-ch10-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "PPT Program 10.2 · Safe File Open Checking for Existing Output File",
      sourceTagZh: "PPT Program 10.2 核心编程 · 打开输出文件前先检测同名文件防覆盖",
      questionEn: String.raw`<p>Write a C function <code>FILE *openOutSafe(const char *filename)</code> (implementing the technique from PPT Program 10.2) that first checks if <code>filename</code> already exists by attempting to open it in <code>"r"</code> mode. If it exists, close the test stream and ask the user whether to overwrite it (<code>'y'</code> or <code>'n'</code>); if the user enters <code>'n'</code>, return <code>NULL</code>. Otherwise, open and return the file in <code>"w"</code> mode.</p>`,
      questionZh: String.raw`<p>实现课堂 PPT Program 10.2 的安全打开输出文件函数 <code>FILE *openOutSafe(const char *filename)</code>：先尝试以只读模式 <code>"r"</code> 打开 <code>filename</code> 以检测磁盘上是否已有同名文件。若已存在，先关闭测试流并询问用户是否覆盖（输入 <code>'y'</code> 或 <code>'n'</code>）：若用户选 <code>'n'</code> 则返回 <code>NULL</code>；若文件原本不存在或用户确认覆盖，则以 <code>"w"</code> 模式打开并返回该文件指针。</p>`,
      hintEn: String.raw`If <code>(fp = fopen(filename, "r")) != NULL</code>, call <code>fclose(fp);</code> and prompt for <code>response</code> before calling <code>fopen(filename, "w")</code>.`,
      hintZh: String.raw`若 <code>(fp = fopen(filename, "r")) != NULL</code>，说明文件存在！切记先 <code>fclose(fp);</code> 关闭只读流，再读取用户的 <code>'y'/'n'</code> 选择。`,
      answerShortEn: String.raw`Test with fopen(filename, "r"); if non-NULL, fclose and prompt user before fopen(filename, "w").`,
      answerShortZh: String.raw`先用 fopen(filename, "r") 探测，若非 NULL 则关闭并询问用户，确认后再用 fopen(filename, "w") 打开。`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

FILE *openOutSafe(const char *filename)
{
    FILE *fp;
    char response;

    /* Check if a file with this name already exists */
    if ((fp = fopen(filename, "r")) != NULL) {
        fclose(fp); /* close the test input stream */
        printf("A file by the name %s exists.\n", filename);
        printf("Do you want to continue and overwrite it (y or n): ");
        scanf(" %c", &amp;response);
        if (response == 'n' || response == 'N') {
            printf("The existing file will not be overwritten.\n");
            return NULL;
        }
    }

    /* Safe to open in write mode now */
    fp = fopen(filename, "w");
    return fp;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

FILE *openOutSafe(const char *filename)
{
    FILE *fp;
    char response;

    /* 第一步：尝试用 "r" 模式打开，探测同名文件是否已存在 */
    if ((fp = fopen(filename, "r")) != NULL) {
        fclose(fp); /* 立即关闭探测流 */
        printf("A file by the name %s exists.\n", filename);
        printf("Do you want to continue and overwrite it (y or n): ");
        scanf(" %c", &amp;response);
        if (response == 'n' || response == 'N') {
            printf("The existing file will not be overwritten.\n");
            return NULL;
        }
    }

    /* 第二步：文件不存在或用户已同意覆盖，正式以 "w" 模式打开 */
    fp = fopen(filename, "w");
    return fp;
}</pre>`
    },
    {
      id: "c-lang-ch10-q7",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Ch 10 Synthesis · Counting Characters, Words, and Lines in a File",
      sourceTagZh: "第 10 章综合编程题 · 仿 UNIX wc 工具统计文件的字符数、行数与单词数",
      questionEn: String.raw`<p>Combine the state-machine word counter from Chapter 9 with file streams from Chapter 10: write a C program that opens <code>"article.txt"</code> for reading and counts the total number of <strong>characters</strong>, <strong>lines</strong> (newlines <code>'\n'</code>), and <strong>words</strong> (sequences of non-whitespace characters separated by <code>isspace(c)</code>) in a single pass using <code>fgetc()</code>.</p>`,
      questionZh: String.raw`<p>将第 9 章的单词计数状态机（<code>inaword</code>）与第 10 章的文件流结合：编写一个 C 程序，以只读模式打开 <code>"article.txt"</code>，使用 <code>while ((c = fgetc(fp)) != EOF)</code> 单遍扫描整个文件，同时统计并输出文件的<strong>总字符数（chars）</strong>、<strong>总行数（lines）</strong>以及<strong>总单词数（words）</strong>。</p>`,
      hintEn: String.raw`Use <code>int c, inaword = 0;</code>. Increment <code>chars++</code> on every character, <code>lines++</code> when <code>c == '\n'</code>, reset <code>inaword = 0</code> when <code>isspace(c)</code>, and set <code>inaword = 1, words++</code> when <code>!isspace(c) &amp;&amp; inaword == 0</code>.`,
      hintZh: String.raw`注意 <code>int c;</code> 声明！每次循环 <code>chars++</code>；若 <code>c == '\n'</code> 则 <code>lines++</code>；若 <code>isspace(c)</code> 则 <code>inaword = 0</code>，否则若 <code>inaword == 0</code> 则令 <code>inaword = 1; words++;</code>。`,
      answerShortEn: String.raw`Single fgetc(fp) != EOF loop updating chars, lines (on '\\n'), and words (via inaword flag on isspace).`,
      answerShortZh: String.raw`单次 fgetc(fp) != EOF 循环，同步更新字符数、换行数与基于 isspace 的状态机单词数。`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;

int main(void)
{
    FILE *fp = fopen("article.txt", "r");
    if (fp == NULL) {
        printf("Cannot open article.txt\n");
        return 1;
    }

    int c, inaword = 0;
    long chars = 0, words = 0, lines = 0;

    while ((c = fgetc(fp)) != EOF) {
        chars++;
        if (c == '\n')
            lines++;
        if (isspace((unsigned char)c))
            inaword = 0;
        else if (inaword == 0) {
            inaword = 1;
            words++;
        }
    }

    fclose(fp);
    printf("Characters: %ld, Words: %ld, Lines: %ld\n", chars, words, lines);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;

int main(void)
{
    FILE *fp = fopen("article.txt", "r");
    if (fp == NULL) {
        printf("Cannot open article.txt\n");
        return 1;
    }

    int c, inaword = 0;
    long chars = 0, words = 0, lines = 0;

    while ((c = fgetc(fp)) != EOF) {
        chars++;
        if (c == '\n')
            lines++;
        if (isspace((unsigned char)c))
            inaword = 0;
        else if (inaword == 0) {
            inaword = 1;
            words++;
        }
    }

    fclose(fp);
    printf("Characters: %ld, Words: %ld, Lines: %ld\n", chars, words, lines);
    return 0;
}</pre>`
    }
  ]
};

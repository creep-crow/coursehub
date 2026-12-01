/* ============================================================================
 * Chapter 9 — Character Strings (字符数组与字符串处理)
 * Course: COMP-C (C Programming · First Book of ANSI C, 4th Ed.)
 * ========================================================================== */
CourseHub.data("c-lang").ch9 = {
  id: "ch9",
  number: "Chapter 9",
  titleEn: "Character Strings",
  titleZh: "第 9 章：字符数组与字符串处理",
  subtitleEn:
    "Null-terminated character arrays ('\\0'), string I/O (fgets, puts, scanf/printf), &lt;string.h&gt; library functions, &lt;ctype.h&gt; character routines, data validation, in-memory formatting (sprintf/sscanf), and the word-counting state machine.",
  subtitleZh:
    "以空字符 '\\0' 结尾的字符数组、字符串安全输入输出（fgets/puts 与 scanf/printf）、&lt;string.h&gt; 字符串标准库、&lt;ctype.h&gt; 字符分类与转换、输入数据校验、内存格式化（sprintf/sscanf）以及单词计数状态机案例。",
  examWeight: "核心必考（约 12–15 分 · 常与指针、文件及结构体结合考察）",

  keyTakeaways: [
    {
      en: "In C, a string is a 1D array of characters terminated by the null character '\\0' (ASCII 0). The string literal \"abc\" occupies 4 bytes ('a', 'b', 'c', '\\0'); sizeof(\"abc\") is 4 while strlen(\"abc\") is 3.",
      zh: "C 语言中的字符串是以空字符 '\\0'（ASCII 码为 0）结尾的一维字符数组。字符串字面量 \"abc\" 在内存中占 4 个字节（'a', 'b', 'c', '\\0'）：sizeof(\"abc\") 为 4（含 '\\0'），而 strlen(\"abc\") 为 3（不含 '\\0'）。"
    },
    {
      en: "In C, the ordinary character constant 'a' has type int (ASCII value 97 on ASCII systems), while a char variable occupies 1 byte. The string literal \"a\" is a 2-byte char array containing 'a' and '\\0'. Distinguish '\\0', '0' and NULL.",
      zh: "C 的普通字符常量 'a' 的类型为 int（ASCII 系统中值为 97），char 变量才占 1 字节；字符串字面量 \"a\" 是含 'a' 和 '\\0' 的 2 字节字符数组。注意区分 '\\0'、'0' 与 NULL。"
    },
    {
      en: "scanf(\"%s\", str) stops at the first whitespace and risks buffer overflow unless a width limit like \"%31s\" is used; gets() is unsafe and removed in modern C. Prefer fgets(str, sizeof(str), stdin), which keeps the trailing '\\n' if it fits.",
      zh: "scanf(\"%s\", str) 遇到空格/制表符/换行即停止，且不检查数组边界（建议加宽度限制如 \"%31s\"）；gets() 因缓冲区溢出漏洞已被现代 C 标准移除。推荐使用 fgets(str, sizeof(str), stdin) 读取整行，注意它会将换行符 '\\n' 一并存入数组。"
    },
    {
      en: "&lt;string.h&gt; functions (strlen, strcpy, strncpy, strcat, strncat, strcmp, strncmp) rely on '\\0'. Never compare strings with s1 == s2 (which compares memory addresses!); always use strcmp(s1, s2) == 0.",
      zh: "&lt;string.h&gt; 库函数（strlen, strcpy, strcat, strcmp 等）均依赖 '\\0' 识别结尾。绝不能用 s1 == s2 比较两个字符串内容（那只是在比较首地址！），也没法用 s1 = s2 直接赋值字符数组，必须使用 strcmp(s1, s2) == 0 和 strcpy(dst, src)。"
    },
    {
      en: "When counting words in arbitrary text (Case Study 9.5), use a state-machine flag inaword (YES=1 / NO=0) that transitions from NO to YES and increments count only when encountering a non-space character after spaces.",
      zh: "在统计含前导空格、连续多空格的字符串单词数时（教材 9.5 案例研究），应使用状态标志变量 inaword（YES=1 / NO=0）：仅当遇到非空白字符且当前处于 inaword == NO 状态时，才将状态切换为 YES 并将单词计数加 1。"
    }
  ],

  sections: [
    /* ========================================================================
     * 9.1 String Fundamentals & the Null Terminator '\0'
     * ====================================================================== */
    {
      id: "9.1",
      titleEn: "9.1 String Fundamentals, the Null Terminator '\\0', and String I/O",
      titleZh: "9.1 字符串基础、结尾空字符 '\\0' 与字符串输入输出",
      intuition: {
        en: String.raw`<p>C does not have a built-in primitive <code>string</code> type like Python or Java. Instead, C stores a string as a contiguous 1D array of <code>char</code> elements, placing a special sentinel value — the <strong>null character <code>'\0'</code></strong> (integer value <code>0</code>) — right after the last valid character.</p>
        <p>Think of a C string like a freight train on a track of fixed length (the array capacity): <code>printf("%s", s)</code> and <code>strlen(s)</code> start at the locomotive (<code>s[0]</code>) and keep reading cars one by one until they hit the red caboose marked <code>'\0'</code>. If you forget the caboose (<code>'\0'</code>), the train reader derails and keeps printing random garbage bytes in memory until it accidentally hits a zero byte!</p>`,
        zh: String.raw`<p>C 语言没有像 Python 或 Java 那样的原生 <code>string</code> 基本类型。在 C 语言中，<strong>字符串（String）就是以特殊哨兵字符——空字符 <code>'\0'</code>（即数值 0，NULL character）结尾的一维字符数组</strong>。</p>
        <p>你可以把字符数组想象成一段固定长度的铁轨（数组容量），而字符串则是停在铁轨上的一列火车：<code>printf("%s", s)</code> 和 <code>strlen(s)</code> 就像检票员，永远从车头 <code>s[0]</code> 开始逐节车厢往后走，<strong>直到看见挂着 <code>'\0'</code> 尾灯的车尾才停下</strong>。如果你手动拼装字符数组时漏掉了 <code>'\0'</code>，检票员就会冲出数组边界，把后续内存里的乱码统统打印出来，直到碰巧遇到一个全 0 字节为止！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 9.1 — String Literals, Character Arrays, and '\\0'",
          labelZh: "核心概念 9.1 —— 字符串字面量、字符数组初始化与 '\\0'",
          contentEn: String.raw`<p>A <strong>string literal</strong> (or string constant) is any sequence of characters enclosed in double quotes, such as <code>"Good Morning!"</code> or <code>"Hello, world!"</code>. The compiler automatically appends the null terminator <code>'\0'</code> to every string literal.</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    char greeting[] = "Hello, world!";        /* Compiler allocates 14 bytes: 13 chars + '\0' */
    char manual[6]  = {'H', 'e', 'l', 'l', 'o', '\0'}; /* Equivalent explicit initialization */
    char bad[5]     = {'H', 'e', 'l', 'l', 'o'};       /* NOT a valid C string! Missing '\0' */

    printf("%s\n", greeting);
    printf("sizeof(greeting) = %zu, length = %zu\n", sizeof(greeting), sizeof(greeting) - 1);
    return 0;
}</pre>
          <ul>
            <li><strong><code>'a'</code> versus <code>"a"</code>:</strong> In C, <code>'a'</code> has type <code>int</code> and <code>sizeof('a')==sizeof(int)</code>. The literal <code>"a"</code> has type <code>char[2]</code>, containing <code>'a'</code> and <code>'\0'</code>; it usually converts to a pointer in an expression.</li>
            <li><strong>Short initialization:</strong> If you declare <code>char str[10] = "Hi";</code>, C stores <code>'H'</code>, <code>'i'</code>, and pads all remaining 8 elements with <code>'\0'</code>.</li>
            <li><strong>Character-by-character processing idiom:</strong> Because <code>'\0'</code> has numeric value <code>0</code> (false) and every other character is non-zero (true), the loop condition <code>while (str[i] != '\0')</code> can be written concisely as <code>while (str[i])</code>.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>字符串字面量（String Literal / Constant）</strong>是用双引号括起来的字符序列，例如 <code>"Good Morning!"</code>。C 编译器会自动在每个字符串字面量的末尾追加一个空字符 <code>'\0'</code>。</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    char greeting[] = "Hello, world!";        /* 编译器自动分配 14 字节：13 个可见字符 + '\0' */
    char manual[6]  = {'H', 'e', 'l', 'l', 'o', '\0'}; /* 等价的逐字符显式初始化 */
    char bad[5]     = {'H', 'e', 'l', 'l', 'o'};       /* 危险！只是普通字符数组，不是合法字符串（无 '\0'） */

    printf("%s\n", greeting);
    printf("sizeof(greeting) = %zu, length = %zu\n", sizeof(greeting), sizeof(greeting) - 1);
    return 0;
}</pre>
          <ul>
            <li><strong><code>'a'</code> 与 <code>"a"</code>：</strong>C 的 <code>'a'</code> 类型为 <code>int</code>，<code>sizeof('a')==sizeof(int)</code>；字面量 <code>"a"</code> 则是含 <code>'a'</code> 与 <code>'\0'</code> 的 <code>char[2]</code> 数组，在多数表达式中才转换为指针。</li>
            <li><strong>部分初始化补零规则：</strong> 若定义 <code>char str[10] = "Hi";</code>，则 <code>str[0]='H'</code>，<code>str[1]='i'</code>，后面剩余的 8 个元素全部被自动初始化为 <code>'\0'</code>。</li>
            <li><strong>逐字符遍历惯用法（PPT 重点）：</strong> 因为空字符 <code>'\0'</code> 的整数值恰为 <code>0</code>（逻辑假），而其余所有字符均为非 0（逻辑真），因此遍历循环 <code>while (str[i] != '\0')</code> 可精简写作 <code>while (str[i])</code>。</li>
          </ul>`,
          noteEn: String.raw`<strong>Exam Trap — <code>sizeof</code> vs <code>strlen</code>:</strong> For <code>char s[20] = "Hello";</code>, <code>sizeof(s)</code> is <strong>20</strong> (the total allocated array capacity in bytes at compile time), whereas <code>strlen(s)</code> is <strong>5</strong> (the runtime count of characters before <code>'\0'</code>). For <code>char t[] = "Hello";</code>, <code>sizeof(t)</code> is <strong>6</strong> and <code>strlen(t)</code> is <strong>5</strong>.`,
          noteZh: String.raw`<strong>⚠️ 期末必考陷阱 —— <code>sizeof</code> 与 <code>strlen</code> 的对比：</strong> 若声明 <code>char s[20] = "Hello";</code>，则编译期运算符 <code>sizeof(s)</code> 返回整个数组的字节容量 <strong>20</strong>，而运行期函数 <code>strlen(s)</code> 返回遇到 <code>'\0'</code> 前的有效字符数 <strong>5</strong>！若声明为省略长度的 <code>char t[] = "Hello";</code>，则 <code>sizeof(t)</code> 为 <strong>6</strong>（含 <code>'\0'</code>），<code>strlen(t)</code> 为 <strong>5</strong>。`
        },
        {
          type: "example",
          labelEn: "Concept 9.2 — String Input/Output: puts/printf vs gets/fgets/scanf",
          labelZh: "核心概念 9.2 —— 字符串输入与输出：puts/printf 与 gets/fgets/scanf 对比",
          contentEn: String.raw`<p>Standard header <code>&lt;stdio.h&gt;</code> provides both line-oriented and token-oriented string I/O functions. Unlike output functions where <code>puts(message);</code> is directly equivalent to <code>printf("%s\n", message);</code>, the input functions behave very differently:</p>
          <table>
            <thead>
              <tr><th>Function Call</th><th>Stops Reading At</th><th>Handles Spaces?</th><th>Newline <code>'\n'</code> Behavior &amp; Safety</th></tr>
            </thead>
            <tbody>
              <tr><td><code>scanf("%s", str)</code></td><td>First whitespace (<code>' '</code>, <code>'\t'</code>, <code>'\n'</code>)</td><td>No (single word only)</td><td>Leaves <code>'\n'</code> in input buffer; use <code>scanf("%31s", str)</code> to prevent overflow. (No <code>&amp;</code> needed!)</td></tr>
              <tr><td><code>gets(str)</code></td><td>Newline <code>'\n'</code> or <code>EOF</code></td><td>Yes (full line)</td><td>Replaces <code>'\n'</code> with <code>'\0'</code>. <strong>UNSAFE</strong> (no bounds check; removed in C11).</td></tr>
              <tr><td><code>fgets(str, sizeof(str), stdin)</code></td><td><code>sizeof(str)-1</code> chars or <code>'\n'</code></td><td>Yes (full line)</td><td><strong>SAFE.</strong> Retains <code>'\n'</code> before <code>'\0'</code> if the line fits in the buffer!</td></tr>
              <tr><td><code>getchar()</code> loop</td><td>Character-by-character</td><td>Yes</td><td>Watch operator precedence: <code>while ((c = getchar()) != '\n')</code> needs parentheses around assignment!</td></tr>
            </tbody>
          </table>
          <pre class="code-snippet">/* Stripping the trailing '\n' left by fgets() */
char line[81];
if (fgets(line, sizeof(line), stdin) != NULL) {
    line[strcspn(line, "\n")] = '\0'; /* or manual loop replacing '\n' with '\0' */
}</pre>`,
          contentZh: String.raw`<p>在输出方面，<code>puts(message);</code> 会自动在末尾追加换行符，完全等价于 <code>printf("%s\n", message);</code>。但在输入方面，不同函数的行为截然不同（PPT 核心考点）：</p>
          <table>
            <thead>
              <tr><th>输入方式</th><th>停止读取条件</th><th>能否含空格？</th><th>换行符 <code>'\n'</code> 处理与安全性</th></tr>
            </thead>
            <tbody>
              <tr><td><code>scanf("%s", str)</code></td><td>遇到第一个空白符（空格、Tab、回车）</td><td>否（仅读单个词）</td><td>空白符及回车留在输入缓冲区；注意数组名本身代表首地址，<strong>不需要加 <code>&amp;</code></strong>！应写 <code>scanf("%31s", str)</code> 防溢出。</td></tr>
              <tr><td><code>gets(str)</code></td><td>遇到回车换行 <code>'\n'</code></td><td>是（读取整行）</td><td>丢弃 <code>'\n'</code> 并替换为 <code>'\0'</code>。<strong>极度危险</strong>（无长度限制，易致栈溢出，C11 已移除）。</td></tr>
              <tr><td><code>fgets(str, n, stdin)</code></td><td>读满 <code>n-1</code> 个字符或遇到 <code>'\n'</code></td><td>是（读取整行）</td><td><strong>安全推荐（Lab 09 使用）</strong>。注意：若空间足够，它会将敲入的 <code>'\n'</code> 一并存入数组后再加 <code>'\0'</code>！</td></tr>
              <tr><td><code>getchar()</code> 循环</td><td>逐字符读取直到 <code>'\n'</code></td><td>是</td><td>优先级陷阱：必须写 <code>while ((c = getchar()) != '\n')</code>，若漏掉内层括号会变成 <code>c = (getchar() != '\n')</code>（只赋 0 或 1）！</td></tr>
            </tbody>
          </table>`,
          noteEn: String.raw`<strong>Formatted String Output in <code>printf</code> (PPT Section 9.4):</strong>
          <ul>
            <li><code>printf("|%25s|", "Have a Happy Day");</code> &rarr; right-aligned in 25 columns: <code>|&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Have a Happy Day|</code></li>
            <li><code>printf("|%-25s|", "Have a Happy Day");</code> &rarr; left-aligned in 25 columns: <code>|Have a Happy Day&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|</code></li>
            <li><code>printf("|%25.12s|", "Have a Happy Day");</code> &rarr; takes first 12 chars, right-aligned in 25 columns: <code>|&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Have a Happy|</code></li>
            <li><code>printf("|%.12s|", "Have a Happy Day");</code> &rarr; truncates output to 12 chars: <code>|Have a Happy|</code></li>
          </ul>`,
          noteZh: String.raw`<strong>PPT 9.4 节字符串格式化输出控制符精要：</strong>
          <ul>
            <li><code>printf("|%25s|", "Have a Happy Day");</code> &rarr; 宽度 25，默认<strong>右对齐</strong>（左侧补 9 个空格）</li>
            <li><code>printf("|%-25s|", "Have a Happy Day");</code> &rarr; 宽度 25，<code>-</code> 号指定<strong>左对齐</strong>（右侧补 9 个空格）</li>
            <li><code>printf("|%25.12s|", "Have a Happy Day");</code> &rarr; 精度 <code>.12</code> 表示<strong>最多只取前 12 个字符</strong> <code>"Have a Happy"</code>，再在 25 列宽内右对齐（左侧补 13 个空格）</li>
            <li><code>printf("|%.12s|", "Have a Happy Day");</code> &rarr; 仅输出前 12 个字符：<code>|Have a Happy|</code></li>
          </ul>`
        }
      ]
    },

    /* ========================================================================
     * 9.2 String Library Functions (<string.h>)
     * ====================================================================== */
    {
      id: "9.2",
      titleEn: "9.2 String Library Functions (&lt;string.h&gt;)",
      titleZh: "9.2 标准字符串库函数 (&lt;string.h&gt;)",
      intuition: {
        en: String.raw`<p>Because array objects cannot be assigned with <code>=</code>, and <code>==</code> compares their converted addresses, <code>&lt;string.h&gt;</code> provides dedicated routines to measure, copy, concatenate, and compare null-terminated strings. Their exact stopping rules differ: for example, <code>strncmp</code> compares at most <code>n</code> characters and <code>strncpy</code> can pad with zero bytes.</p>`,
        zh: String.raw`<p>在 C 语言中，数组不是可修改左值（表达式中会退化为首元素地址），因此<strong>不能用 <code>dst = src;</code> 复制字符串，也不能用 <code>s1 == s2</code> 比较字符串内容</strong>（那只是比较两个首地址）。标准库 <code>&lt;string.h&gt;</code> 提供了专门的测量、复制、拼接和按字典序比较函数。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 9.3 — Core <string.h> Functions: strlen, strcpy, strcat, strcmp",
          labelZh: "核心概念 9.3 —— <string.h> 四大金刚及安全受限版本 (strncpy, strncat, strncmp)",
          contentEn: String.raw`<table>
            <thead>
              <tr><th>Prototype / Call</th><th>Behavior</th><th>Crucial Caveats</th></tr>
            </thead>
            <tbody>
              <tr><td><code>strlen(str)</code></td><td>Returns number of characters before <code>'\0'</code> (type <code>size_t</code>).</td><td>Does <strong>not</strong> count the terminating <code>'\0'</code>!</td></tr>
              <tr><td><code>strcpy(dst, src)</code></td><td>Copies <code>src</code> (including <code>'\0'</code>) into <code>dst</code>.</td><td><code>dst</code> must be large enough: at least <code>strlen(src) + 1</code> bytes! Overflows if <code>dst</code> is too small.</td></tr>
              <tr><td><code>strncpy(dst, src, n)</code></td><td>Copies at most <code>n</code> chars from <code>src</code> to <code>dst</code>.</td><td><strong>Warning:</strong> If <code>strlen(src) &gt;= n</code>, <code>strncpy</code> does <strong>NOT</strong> append <code>'\0'</code>! Only write <code>dst[n]='\0';</code> if the capacity is at least <code>n+1</code>; otherwise reserve a byte by copying at most capacity minus one.</td></tr>
              <tr><td><code>strcat(dst, src)</code></td><td>Appends <code>src</code> onto the end of <code>dst</code> (overwriting <code>dst</code>'s old <code>'\0'</code>) and adds a new <code>'\0'</code>.</td><td><code>dst</code> must have room for <code>strlen(dst) + strlen(src) + 1</code> bytes.</td></tr>
              <tr><td><code>strncat(dst, src, n)</code></td><td>Appends at most <code>n</code> chars of <code>src</code> to <code>dst</code>, then <strong>always</strong> appends <code>'\0'</code>.</td><td>The destination still needs <code>strlen(dst)+min(n,strlen(src))+1</code> bytes; <code>n</code> is not its total capacity.</td></tr>
              <tr><td><code>strcmp(s1, s2)</code></td><td>Compares <code>s1</code> and <code>s2</code> lexicographically by ASCII values pair-by-pair.</td><td>Returns <code>0</code> if equal, <code>&lt; 0</code> if <code>s1 &lt; s2</code>, <code>&gt; 0</code> if <code>s1 &gt; s2</code>.</td></tr>
              <tr><td><code>strncmp(s1, s2, n)</code></td><td>Compares at most the first <code>n</code> characters of <code>s1</code> and <code>s2</code>.</td><td>Useful for prefix matching (e.g. checking if a command starts with <code>"quit"</code>).</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<table>
            <thead>
              <tr><th>函数调用</th><th>功能说明</th><th>考场生死细节与防坑指南</th></tr>
            </thead>
            <tbody>
              <tr><td><code>strlen(str)</code></td><td>返回 <code>'\0'</code> 之前的有效字符个数（<code>size_t</code> 类型）。</td><td><strong>绝不计入</strong>结尾的 <code>'\0'</code>！</td></tr>
              <tr><td><code>strcpy(dst, src)</code></td><td>将 <code>src</code>（连同结尾的 <code>'\0'</code>）复制到 <code>dst</code> 中。</td><td>目标数组 <code>dst</code> 容量必须 <code>&gt;= strlen(src) + 1</code>，否则发生内存越界覆盖！</td></tr>
              <tr><td><code>strncpy(dst, src, n)</code></td><td>最多从 <code>src</code> 复制 <code>n</code> 个字符到 <code>dst</code>。</td><td><strong>大坑：</strong>若 <code>src</code> 长度达到或超过 <code>n</code>，<code>strncpy</code> <strong>不会自动补 <code>'\0'</code></strong>！只有目标容量至少为 n+1 时才能写 <code>dst[n]='\0';</code>；应为终止符预留一字节。</td></tr>
              <tr><td><code>strcat(dst, src)</code></td><td>找到 <code>dst</code> 末尾的 <code>'\0'</code>，从该位置起把 <code>src</code> 拼接上去并补新 <code>'\0'</code>。</td><td><code>dst</code> 剩余空间必须能容纳 <code>strlen(src) + 1</code> 个字节。</td></tr>
              <tr><td><code>strncat(dst, src, n)</code></td><td>最多追加 <code>src</code> 的前 <code>n</code> 个字符，且<strong>总是自动追加 <code>'\0'</code></strong>。</td><td>仍需保证目标容量至少为 strlen(dst)+min(n,strlen(src))+1；n 不是目标缓冲区总容量。</td></tr>
              <tr><td><code>strcmp(s1, s2)</code></td><td>从首字符起成对比较 ASCII 码值，直到出现不同字符或遇到 <code>'\0'</code>。</td><td>两串相等返回 <strong><code>0</code></strong>（注意在 <code>if</code> 中 <code>0</code> 为假，判断相等必须写 <code>strcmp(s1, s2) == 0</code>！）。</td></tr>
              <tr><td><code>strncmp(s1, s2, n)</code></td><td>最多比较前 <code>n</code> 个字符。</td><td>常用于前缀匹配。</td></tr>
            </tbody>
          </table>`,
          proofEn: String.raw`<p><strong>How <code>strcmp(s1, s2)</code> Evaluates Strings Pair-by-Pair (PPT Slide 51–55 Examples):</strong></p>
          <ul>
            <li><code>"Good Bye"</code> vs <code>"Hello"</code>: First pair is <code>'G'</code> (ASCII 71) vs <code>'H'</code> (ASCII 72). Since <code>71 &lt; 72</code>, <code>strcmp("Good Bye", "Hello") &lt; 0</code>.</li>
            <li><code>"Hello"</code> vs <code>"Hello "</code>: First 5 chars match. At index 5, <code>'\0'</code> (ASCII 0) is compared to <code>' '</code> (ASCII 32). Since <code>0 &lt; 32</code>, <code>"Hello"</code> is less than <code>"Hello "</code>.</li>
            <li><code>"123"</code> vs <code>"122"</code>: At index 2, <code>'3'</code> (ASCII 51) &gt; <code>'2'</code> (ASCII 50), so <code>"123" &gt; "122"</code>.</li>
            <li><code>"1237"</code> vs <code>"123"</code>: At index 3, <code>'7'</code> (ASCII 55) &gt; <code>'\0'</code> (ASCII 0), so <code>"1237" &gt; "123"</code>.</li>
            <li><code>"apple"</code> vs <code>"Banana"</code>: In ASCII, all uppercase letters (<code>'A'=65..'Z'=90</code>) come BEFORE lowercase letters (<code>'a'=97..'z'=122</code>). Thus <code>"Banana" &lt; "apple"</code>!</li>
          </ul>`,
          proofZh: String.raw`<p><strong>PPT 经典案例剖析 —— <code>strcmp</code> 的字典序（ASCII 码序）逐对比较规则（Slide 51–55）：</strong></p>
          <ul>
            <li><code>"Good Bye"</code> 与 <code>"Hello"</code>：首字符 <code>'G'</code> (71) &lt; <code>'H'</code> (72)，立即判定 <code>"Good Bye" &lt; "Hello"</code>（返回负数）。</li>
            <li><code>"Hello"</code> 与 <code>"Hello "</code>（末尾多一空格）：前 5 个字符相同，第 6 位比较 <code>'\0'</code> (0) 与空格 <code>' '</code> (32)，因 <code>0 &lt; 32</code>，故 <code>"Hello" &lt; "Hello "</code>。</li>
            <li><code>"123"</code> 与 <code>"122"</code>：第 3 位 <code>'3'</code> (51) &gt; <code>'2'</code> (50)，故 <code>"123" &gt; "122"</code>。</li>
            <li><code>"1237"</code> 与 <code>"123"</code>：第 4 位 <code>'7'</code> (55) &gt; <code>'\0'</code> (0)，故 <code>"1237" &gt; "123"</code>。</li>
            <li><strong>大小写易错点：</strong> ASCII 码中数字 <code>'0'..'9'</code> (48..57) &lt; 大写字母 <code>'A'..'Z'</code> (65..90) &lt; 小写字母 <code>'a'..'z'</code> (97..122)。因此 <code>strcmp("Banana", "apple") &lt; 0</code>！</li>
          </ul>`
        }
      ]
    },

    /* ========================================================================
     * 9.3 Character Routines (<ctype.h>), Conversions, Validation & Formatting
     * ====================================================================== */
    {
      id: "9.3",
      titleEn: "9.3 &lt;ctype.h&gt; Routines, Numeric Conversions, Input Validation & In-Memory Formatting",
      titleZh: "9.3 字符处理 (&lt;ctype.h&gt;)、数值转换、输入数据校验与内存格式化",
      intuition: {
        en: String.raw`<p>If a user types <code>"12a4"</code> when your program expects an integer via <code>scanf("%d", &amp;n)</code>, <code>scanf</code> stops at <code>'a'</code> and leaves garbage in the input stream. Robust programs read user input as a <strong>string</strong> first, inspect every character using <code>&lt;ctype.h&gt;</code> (e.g., <code>isdigit</code>), and only convert it to a number using <code>atoi()</code> or <code>atof()</code> after verifying it is valid!</p>`,
        zh: String.raw`<p>为什么工业级 C 程序很少直接用 <code>scanf("%d", &amp;n)</code> 读取用户输入？因为一旦用户手滑输入了 <code>"12a4"</code>，<code>scanf</code> 会在 <code>'a'</code> 处卡死并把残余字符留在缓冲区导致死循环。<strong>教材 9.3 节提出的黄金准则是：先将所有数字输入作为字符串读入，用 <code>&lt;ctype.h&gt;</code> 逐字符校验合法性，通过后再用 <code>atoi()</code> / <code>atof()</code> 转换为数值！</strong></p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 9.4 — Character Classification & Conversion (<ctype.h>) and <stdlib.h> Converters",
          labelZh: "核心概念 9.4 —— <ctype.h> 字符分类转换函数与 <stdlib.h> 数值转换函数",
          contentEn: String.raw`<p><strong>1. Character Routines in <code>&lt;ctype.h&gt;</code>:</strong> Return a non-zero integer (true) if the character satisfies the condition, or <code>0</code> (false) otherwise.</p>
          <ul>
            <li><code>isalpha(c)</code>: alphabetic letter (<code>'A'..'Z'</code> or <code>'a'..'z'</code>)</li>
            <li><code>isdigit(c)</code>: decimal digit (<code>'0'..'9'</code>)</li>
            <li><code>isalnum(c)</code>: alphanumeric (letter or digit)</li>
            <li><code>islower(c)</code> / <code>isupper(c)</code>: lowercase / uppercase letter</li>
            <li><code>isspace(c)</code>: whitespace (<code>' '</code>, <code>'\t'</code>, <code>'\n'</code>, <code>'\r'</code>, <code>'\v'</code>, <code>'\f'</code>)</li>
            <li><code>ispunct(c)</code> / <code>isprint(c)</code> / <code>iscntrl(c)</code>: punctuation / printable / control character</li>
            <li><code>toupper(c)</code> / <code>tolower(c)</code>: returns uppercase / lowercase equivalent if <code>c</code> is a letter; otherwise returns <code>c</code> unchanged.</li>
          </ul>
          <p><strong>2. String-to-Number Conversions in <code>&lt;stdlib.h&gt;</code>:</strong></p>
          <ul>
            <li><code>int atoi(const char *str)</code>: ASCII to integer (e.g. <code>atoi("-42")</code> &rarr; <code>-42</code>).</li>
            <li><code>double atof(const char *str)</code>: ASCII to double (e.g. <code>atof("3.14")</code> &rarr; <code>3.14</code>).</li>
            <li><code>long strtol(const char *str, char **endptr, int base)</code>: Safer modern alternative that reports where parsing stopped via <code>endptr</code>.</li>
          </ul>`,
          contentZh: String.raw`<p><strong>1. <code>&lt;ctype.h&gt;</code> 字符检测与大小写转换函数：</strong> 检测函数在满足条件时返回非零值（真），否则返回 <code>0</code>（假）。</p>
          <ul>
            <li><code>isalpha(c)</code>：是否为英文字母（<code>'A'..'Z'</code> 或 <code>'a'..'z'</code>）</li>
            <li><code>isdigit(c)</code>：是否为十进制数字字符（<code>'0'..'9'</code>）</li>
            <li><code>isalnum(c)</code>：是否为字母或数字</li>
            <li><code>islower(c)</code> / <code>isupper(c)</code>：是否为小写 / 大写字母</li>
            <li><code>isspace(c)</code>：是否为空白字符（空格 <code>' '</code>、换行 <code>'\n'</code>、制表符 <code>'\t'</code> 等）</li>
            <li><code>toupper(c)</code> / <code>tolower(c)</code>：返回对应的大写 / 小写字符（若原本不是对应字母则原样返回）。</li>
          </ul>
          <p><strong>2. <code>&lt;stdlib.h&gt;</code> 字符串转数值函数：</strong></p>
          <ul>
            <li><code>int atoi(const char *str)</code>：将字符串转为 <code>int</code> 整数（跳过前导空格，遇到非数字停止；若完全无法转换则返回 <code>0</code>）。</li>
            <li><code>double atof(const char *str)</code>：将字符串转为 <code>double</code> 双精度浮点数。</li>
          </ul>`
        },
        {
          type: "example",
          labelEn: "Concept 9.5 — Input Data Validation (isvalidInt / anInt) & In-Memory Formatting (sprintf / sscanf)",
          labelZh: "核心概念 9.5 —— 整数输入校验循环 (isvalidInt) 与内存格式化 (sprintf / sscanf)",
          contentEn: String.raw`<p><strong>1. Input Data Validation Loop (PPT Slides 83–100):</strong> Using a helper <code>isvalidInt(val)</code> that checks optional leading <code>'+'</code>/<code>'-'</code> followed by one or more digits:</p>
          <pre class="code-snippet">int getAnInt(void)
{
    int isanInt = 0;
    char value[40];

    do {
        fgets(value, sizeof(value), stdin);
        value[strcspn(value, "\n")] = '\0';
        if (isvalidInt(value) == 0)
            printf("Invalid integer - Please re-enter: ");
        else
            isanInt = 1;
    } while (isanInt == 0);

    return atoi(value);
}</pre>
          <p><strong>2. In-Memory String Formatting (<code>sprintf</code>, <code>snprintf</code>, <code>sscanf</code> in <code>&lt;stdio.h&gt;</code>):</strong> Instead of reading/writing the terminal, these functions read from or write into a character array in memory!</p>
          <pre class="code-snippet">char disStrn[80];
int num1 = 42, num2 = 99;
sprintf(disStrn, "%d %d", num1, num2);         /* disStrn now holds "42 99" */
snprintf(disStrn, sizeof(disStrn), "%d", num1);/* Safe bounds-checked version */

char data[] = "$23.45 10";
char dol; double price; int units;
sscanf(data, "%c%lf %d", &amp;dol, &amp;price, &amp;units); /* dol='$', price=23.45, units=10 */

char date[] = "07/01/94";
int month, day, year;
sscanf(date, "%d/%d/%d", &amp;month, &amp;day, &amp;year);  /* month=7, day=1, year=94 */</pre>`,
          contentZh: String.raw`<p><strong>1. 输入数据合法性校验循环（PPT Slides 83–100）：</strong> 设置状态变量 <code>isanInt = 0</code>，用 <code>do-while</code> 循环不断读取字符串并用 <code>isvalidInt()</code> 检查（允许首字符为可选的 <code>'+'</code> 或 <code>'-'</code>，后续全为 <code>isdigit</code> 数字），直到合法才用 <code>atoi()</code> 转换返回。</p>
          <p><strong>2. 内存字符串格式化与解析（<code>sprintf</code>, <code>snprintf</code>, <code>sscanf</code>）：</strong></p>
          <ul>
            <li><strong><code>sprintf(buf, fmt, ...)</code>：</strong> 用法与 <code>printf</code> 完全一致，但不是打印到屏幕，而是<strong>把格式化后的文本写入字符数组 <code>buf</code> 中</strong>（自动补 <code>'\0'</code>）。现代 C 推荐使用带缓冲区大小限制的 <code>snprintf(buf, sizeof(buf), "%s%s", s1, s2)</code> 来安全拼接或格式化字符串！</li>
            <li><strong><code>sscanf(src, fmt, ...)</code>：</strong> 用法与 <code>scanf</code> 完全一致，但不是从键盘读取，而是<strong>从现有的字符串 <code>src</code> 中按格式提取数据</strong>（如从 <code>"$23.45 10"</code> 提取货币符号、单价和数量，或从 <code>"07/01/94"</code> 按 <code>"%d/%d/%d"</code> 拆分月、日、年）。</li>
          </ul>`,
          noteEn: String.raw`<strong>Personal Libraries (PPT Slides 102–110):</strong> Related validation functions like <code>isvalidInt()</code> and <code>getAnInt()</code> can be saved in a header file (e.g. <code>#include "dataChecks.h"</code>). Because <code>dataChecks.h</code> relies on <code>stdio.h</code> and <code>stdlib.h</code>, its <code>#include</code> directive must be placed <em>after</em> <code>#include &lt;stdio.h&gt;</code> and <code>#include &lt;stdlib.h&gt;</code>.`,
          noteZh: String.raw`<strong>创建个人函数库（PPT Slides 102–110）：</strong> 可以将常用的校验函数保存在自定义头文件（如 <code>#include "dataChecks.h"</code>）中。注意：由于其中的函数调用了标准 I/O 和转换函数，<code>#include "dataChecks.h"</code> 必须放在 <code>#include &lt;stdio.h&gt;</code>、<code>&lt;stdlib.h&gt;</code> 和 <code>&lt;ctype.h&gt;</code> <strong>之后</strong>！`
        }
      ]
    },

    /* ========================================================================
     * 9.4 Case Study: Character and Word Counting & Common Programming Errors
     * ====================================================================== */
    {
      id: "9.4",
      titleEn: "9.4 Case Study: Character and Word Counting & Common Errors",
      titleZh: "9.4 案例研究：字符与单词计数状态机及常见编程错误",
      intuition: {
        en: String.raw`<p>Counting characters is easy — just increment a counter until <code>list[i] == '\0'</code>. Counting <strong>words</strong> is trickier: what if a sentence has leading spaces, multiple spaces between words, or trailing spaces? Simply counting spaces + 1 fails! Instead, we use a two-state flag <code>inaword</code> (<code>NO = 0</code>, <code>YES = 1</code>). We only increment the word counter at the exact moment we step from outside a word (<code>inaword == NO</code>) onto a non-blank character!</p>`,
        zh: String.raw`<p>统计字符数很简单，遍历到 <code>'\0'</code> 即可；但<strong>统计单词数（Word Counting）</strong>为什么不能简单地“数空格个数加 1”？因为句首可能有前导空格、单词之间可能有连续多个空格、句尾也可能有尾随空格！教材 9.5 节展示了经典的<strong>有限状态机（State Machine）思想</strong>：引入状态变量 <code>inaword</code>（<code>NO = 0</code> 表示当前在空格区，<code>YES = 1</code> 表示当前在单词内部）。只有当遇到非空格字符<strong>且</strong>此前处于 <code>inaword == NO</code> 状态时，才说明刚刚踏入一个新单词的开头，此时将 <code>inaword</code> 置为 <code>YES</code> 并将单词计数 <code>count++</code>！</p>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Concept 9.6 — Case Study: countchar() and countword() State Machine (PPT Slides 142–231)",
          labelZh: "核心概念 9.6 —— 字符计数 countchar() 与单词计数状态机 countword()",
          contentEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#define YES 1
#define NO  0

/* Count all characters (excluding terminating '\0') */
int countchar(char list[])
{
    int i, count = 0;
    for (i = 0; list[i] != '\0'; i++)
        count++;
    return count;
}

/* Count words using the inaword state transition algorithm */
int countword(char list[])
{
    int i, inaword, count = 0;
    inaword = NO;
    for (i = 0; list[i] != '\0'; i++) {
        if (list[i] == ' ')
            inaword = NO;
        else if (inaword == NO) {
            inaword = YES;
            count++;
        }
    }
    return count;
}</pre>`,
          contentZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#define YES 1
#define NO  0

/* 统计字符串中除 '\0' 以外的所有字符个数 */
int countchar(char list[])
{
    int i, count = 0;
    for (i = 0; list[i] != '\0'; i++)
        count++;
    return count;
}

/* 使用 inaword 状态机算法统计单词个数（完美处理前导空格与连续空格） */
int countword(char list[])
{
    int i, inaword, count = 0;
    inaword = NO;
    for (i = 0; list[i] != '\0'; i++) {
        if (list[i] == ' ')
            inaword = NO;          /* 遇到空格：状态切回“不在单词内” */
        else if (inaword == NO) {  /* 遇到非空格，且此前不在单词内：发现新单词起点！ */
            inaword = YES;
            count++;
        }
        /* 若遇到非空格且已经在单词内 (inaword == YES)，什么都不做，继续扫描 */
    }
    return count;
}</pre>`
        },
        {
          type: "warning",
          labelEn: "Concept 9.7 — Common Programming and Compiler Errors (PPT Slides 232–242)",
          labelZh: "核心概念 9.7 —— 第 9 章常见编程与编译错误汇总",
          contentEn: String.raw`<ul>
            <li><strong>Forgetting the terminating <code>'\0'</code>:</strong> Either when allocating space (e.g., declaring <code>char s[5] = "Hello";</code> leaves no room for <code>'\0'</code>) or when building a string character-by-character in a loop.</li>
            <li><strong>Buffer overflow in <code>strcpy</code> / <code>strcat</code> / <code>gets</code>:</strong> Copying or concatenating a longer string into a smaller destination array overwrites adjacent variables on the stack.</li>
            <li><strong>Using <code>==</code> or <code>=</code> on strings:</strong> Writing <code>if (str == "yes")</code> compares two memory addresses (always false for an input buffer!), not the characters. Always use <code>strcmp(str, "yes") == 0</code>.</li>
            <li><strong>Forgetting that <code>'\n'</code> is a valid character:</strong> <code>fgets()</code> and <code>getchar()</code> read the newline <code>'\n'</code> into the string unless you explicitly check for or strip it.</li>
            <li><strong>Omitting required headers:</strong> Using <code>strlen</code>/<code>strcpy</code> without <code>#include &lt;string.h&gt;</code>, <code>isdigit</code>/<code>tolower</code> without <code>#include &lt;ctype.h&gt;</code>, or <code>atoi</code>/<code>atof</code> without <code>#include &lt;stdlib.h&gt;</code>.</li>
          </ul>`,
          contentZh: String.raw`<ul>
            <li><strong>漏掉结尾空字符 <code>'\0'</code>：</strong> 声明字符数组时忘记为 <code>'\0'</code> 多留 1 个字节（如存 5 个字母却只声明 <code>char s[5]</code>），或在逐字符构造新字符串后忘记在末尾写入 <code>s[i] = '\0';</code>。</li>
            <li><strong>目标数组缓冲区溢出：</strong> 调用 <code>strcpy(dst, src)</code> 或 <code>strcat(dst, src)</code> 时，目标数组 <code>dst</code> 容量不足，导致覆盖相邻栈内存。</li>
            <li><strong>误用关系运算符 <code>==</code> 或赋值号 <code>=</code> 操作字符串：</strong> 写 <code>if (s1 == s2)</code> 比较的是两个数组的首地址而非内容！必须使用 <code>strcmp(s1, s2) == 0</code>。</li>
            <li><strong>忽略换行符 <code>'\n'</code> 也是有效输入字符：</strong> <code>fgets()</code> 会把用户按下的回车 <code>'\n'</code> 存入字符串中，直接比较或拼接前常需先将其替换为 <code>'\0'</code>。</li>
            <li><strong>遗漏标准库头文件：</strong> 使用字符串函数、字符分类函数、数值转换函数时分别忘记包含 <code>&lt;string.h&gt;</code>、<code>&lt;ctype.h&gt;</code>、<code>&lt;stdlib.h&gt;</code>。</li>
          </ul>`
        }
      ]
    }
  ],

  /* ==========================================================================
   * Lecture Exercises (Lab Sheet 09 + Mini Projects 3.2 & 3.3)
   * ======================================================================== */
  lectureExercises: [
    {
      id: "c-ch9-ex1",
      sourceEn: "Lab Sheet 09 · Title 9-1 (Frequency of a Character in a String)",
      sourceZh: "实验指导书 Lab 09 · Title 9-1（统计字符串中指定字符出现的频率）",
      questionEn: String.raw`<p>Write a C program that reads a line of text using <code>fgets(str, sizeof(str), stdin)</code> and a single target character using <code>scanf("%c", &amp;ch)</code>, then counts and prints how many times <code>ch</code> appears in <code>str</code> by looping until the null terminator <code>'\0'</code>.</p>`,
      questionZh: String.raw`<p>编写一个 C 程序：使用 <code>fgets(str, sizeof(str), stdin)</code> 读取一行字符串，再用 <code>scanf("%c", &amp;ch)</code> 读取一个目标字符，通过遍历字符串直到结束符 <code>'\0'</code>，统计并输出该字符在字符串中出现的次数（频率）。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    char str[1000], ch;
    int count = 0;

    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);

    printf("Enter a character to find its frequency: ");
    scanf("%c", &amp;ch);

    for (int i = 0; str[i] != '\0'; ++i) {
        if (ch == str[i])
            ++count;
    }

    printf("Frequency of %c = %d\n", ch, count);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    char str[1000], ch;
    int count = 0;

    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);

    printf("Enter a character to find its frequency: ");
    scanf("%c", &amp;ch);

    for (int i = 0; str[i] != '\0'; ++i) {
        if (ch == str[i])
            ++count;
    }

    printf("Frequency of %c = %d\n", ch, count);
    return 0;
}</pre>`,
      keyPointEn: String.raw`<code>fgets(str, sizeof(str), stdin)</code> safely reads whitespaces and prevents buffer overflow, stopping at <code>'\n'</code> or <code>sizeof(str) - 1</code> characters. The loop condition <code>str[i] != '\0'</code> visits every stored character.`,
      keyPointZh: String.raw`Lab 09 重点：使用 <code>fgets(str, sizeof(str), stdin)</code> 可以安全读取包含空格的整行文本而不会溢出；循环条件 <code>str[i] != '\0'</code> 是遍历 C 字符串的标准范式。`
    },
    {
      id: "c-ch9-ex2",
      sourceEn: "Lab Sheet 09 · More Practice 1 (Recursive String Length with static Variable vs strlen)",
      sourceZh: "实验指导书 Lab 09 · More Practice 1（用递归与 static 变量求字符串长度）",
      questionEn: String.raw`<p>Write a C function <code>int strlength(char *s)</code> that computes the length of a string <strong>without</strong> calling <code>strlen()</code> from <code>&lt;string.h&gt;</code>, using recursion and a <code>static int c = 0;</code> counter (as demonstrated in Lab Sheet 09). Also show a clean iterative implementation and compare both with <code>strlen()</code>.</p>`,
      questionZh: String.raw`<p>不调用 <code>&lt;string.h&gt;</code> 中的 <code>strlen()</code>，编写自定义函数 <code>int strlength(char *s)</code> 计算字符串长度：分别展示 Lab 09 参考答案中的“<code>static int c = 0;</code> + 指针递归法”与标准循环法，并分析静态局部变量在多次调用时的注意事项。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

/* Method 1: Lab Sheet 09 recursive solution with static counter */
int strlength(char *s)
{
    static int c = 0;
    if (*s != '\0') {
        c++;
        strlength(++s);
    }
    return c;
}

/* Method 2: Pure recursion (safe for multiple calls!) */
int strlength_pure(const char *s)
{
    if (*s == '\0')
        return 0;
    return 1 + strlength_pure(s + 1);
}

int main(void)
{
    char str[100] = "Hello Lab 09";
    printf("Length = %d\n", strlength(str));
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

/* 方法一：Lab 09 标准参考答案（使用 static 静态局部变量与指针自增递归） */
int strlength(char *s)
{
    static int c = 0;
    if (*s != '\0') {
        c++;
        strlength(++s); /* 指针前移指向下一个字符并递归调用 */
    }
    return c;
}

/* 方法二：无状态的纯递归写法（支持在程序中多次调用而不会累加旧值！） */
int strlength_pure(const char *s)
{
    if (*s == '\0')
        return 0;
    return 1 + strlength_pure(s + 1);
}

int main(void)
{
    char str[100] = "Hello Lab 09";
    printf("Length = %d\n", strlength(str));
    return 0;
}</pre>`,
      keyPointEn: String.raw`In <code>strlength(++s)</code>, prefix <code>++s</code> advances the pointer to the next character before passing it to the recursive call. Because <code>static int c = 0;</code> persists across calls, calling <code>strlength()</code> a second time would add onto the previous count unless <code>c</code> is reset or pure recursion (<code>1 + strlength_pure(s + 1)</code>) is used.`,
      keyPointZh: String.raw`关键剖析：<code>++s</code> 先将字符指针向后移动 1 字节再传入递归调用，直到解引用 <code>*s == '\0'</code> 触底返回。注意：由于 <code>static int c</code> 只在程序启动时初始化一次，若在同一个程序中多次调用 <code>strlength</code>，<code>c</code> 会在上次结果的基础上继续累加，工程中更推荐无副作用的纯递归或循环实现。`
    },
    {
      id: "c-ch9-ex3",
      sourceEn: "Mini Project 3.2 · String Palindrome Checker (Case-Insensitive Two-Pointer Walk)",
      sourceZh: "课程实战项目 3.2 · 回文字符串检测器（忽略大小写的双指针算法）",
      questionEn: String.raw`<p>Read a single-word string (up to 31 characters) and determine whether it is a <strong>palindrome</strong> (reads the same forwards and backwards, ignoring letter case, e.g., <code>"Racecar"</code> &rarr; palindrome). Implement <code>int isPalindrome(const char *s)</code> using <code>strlen()</code> and <code>tolower()</code>.</p>`,
      questionZh: String.raw`<p>读取一个单词字符串（最长 31 个字符），忽略大小写判断它是否为<strong>回文串（Palindrome）</strong>（正读反读完全相同，例如 <code>"Racecar"</code> 是回文串）。结合 <code>&lt;string.h&gt;</code> 的 <code>strlen()</code> 与 <code>&lt;ctype.h&gt;</code> 的 <code>tolower()</code> 编写函数 <code>int isPalindrome(const char *s)</code>。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 3.2 — String Palindrome Checker */
#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#include &lt;ctype.h&gt;

int isPalindrome(const char *s)
{
    int n = (int)strlen(s);
    for (int i = 0, j = n - 1; i &lt; j; i++, j--) {
        if (tolower((unsigned char)s[i]) != tolower((unsigned char)s[j]))
            return 0;
    }
    return 1;
}

int main(void)
{
    char s[32];
    printf("Enter a word: ");
    scanf("%31s", s);
    printf("\"%s\" is %s palindrome.\n",
           s, isPalindrome(s) ? "a" : "NOT a");
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 实战项目 3.2 —— 回文字符串检测器 (p3-2.c) */
#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#include &lt;ctype.h&gt;

int isPalindrome(const char *s)
{
    int n = (int)strlen(s);
    /* 双指针 i 从头向后、j 从尾向前相向扫描 */
    for (int i = 0, j = n - 1; i &lt; j; i++, j--) {
        if (tolower((unsigned char)s[i]) != tolower((unsigned char)s[j]))
            return 0; /* 一旦发现不对称字符，立即返回 0 */
    }
    return 1;
}

int main(void)
{
    char s[32];
    printf("Enter a word: ");
    scanf("%31s", s); /* 限制最大读取宽度为 31，留 1 字节给 '\0' */
    printf("\"%s\" is %s palindrome.\n",
           s, isPalindrome(s) ? "a" : "NOT a");
    return 0;
}</pre>`,
      keyPointEn: String.raw`Notice two best practices: (1) <code>scanf("%31s", s)</code> limits input to 31 characters so a 32-byte array never overflows; (2) the right index starts at <code>j = strlen(s) - 1</code> (the last character <em>before</em> <code>'\0'</code>, NOT <code>strlen(s)</code>!).`,
      keyPointZh: String.raw`两大编程细节：① <code>scanf("%31s", s)</code> 显式限制最多读 31 个字符，为 <code>s[32]</code> 留出末尾的 <code>'\0'</code>；② 右指针起点必须是 <code>j = strlen(s) - 1</code>（最后一个有效字符的下标），绝不能取 <code>strlen(s)</code>（那是 <code>'\0'</code> 的位置！）。`
    },
    {
      id: "c-ch9-ex4",
      sourceEn: "Mini Project 3.3 · Caesar Cipher (Modular Alphabet Shift Encryption/Decryption)",
      sourceZh: "课程实战项目 3.3 · 凯撒密码加解密器（模 26 字母移位算法）",
      questionEn: String.raw`<p>Write a C program that encrypts or decrypts a message using a <strong>Caesar cipher</strong> with a key from 1 to 25. Shift uppercase letters within <code>'A'..'Z'</code> and lowercase letters within <code>'a'..'z'</code> modulo 26, leaving spaces and punctuation untouched. For example, encrypting <code>"Hello World"</code> with key <code>3</code> produces <code>"Khoor Zruog"</code>.</p>`,
      questionZh: String.raw`<p>编写凯撒密码（Caesar Cipher）加解密程序：输入模式（<code>e</code> 加密 / <code>d</code> 解密）、密钥 <code>key</code>（1–25）和一整行消息。将大写字母在 <code>'A'..'Z'</code> 内循环移位、小写字母在 <code>'a'..'z'</code> 内循环移位，非字母字符保持不变。例如用密钥 <code>3</code> 加密 <code>"Hello World"</code> 得到 <code>"Khoor Zruog"</code>。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 3.3 — Caesar Cipher */
#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;

void caesar(char *s, int shift)
{
    for (; *s != '\0'; s++) {
        if (isupper((unsigned char)*s))
            *s = ((*s - 'A' + shift + 26 * 10) % 26) + 'A';
        else if (islower((unsigned char)*s))
            *s = ((*s - 'a' + shift + 26 * 10) % 26) + 'a';
    }
}

int main(void)
{
    char mode, msg[256];
    int key;
    printf("(e)ncrypt or (d)ecrypt? ");
    scanf(" %c", &amp;mode);
    printf("Key (1-25): ");
    scanf("%d", &amp;key);
    printf("Message : ");
    scanf(" %255[^\n]", msg);

    int shift = (mode == 'd') ? -key : key;
    caesar(msg, shift);
    printf("\n%s: %s\n", mode == 'd' ? "Decrypted" : "Encrypted", msg);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* 实战项目 3.3 —— 凯撒密码加解密器 (p3-3.c) */
#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;

void caesar(char *s, int shift)
{
    for (; *s != '\0'; s++) {
        if (isupper((unsigned char)*s))
            *s = ((*s - 'A' + shift + 26 * 10) % 26) + 'A';
        else if (islower((unsigned char)*s))
            *s = ((*s - 'a' + shift + 26 * 10) % 26) + 'a';
    }
}

int main(void)
{
    char mode, msg[256];
    int key;
    printf("(e)ncrypt or (d)ecrypt? ");
    scanf(" %c", &amp;mode);
    printf("Key (1-25): ");
    scanf("%d", &amp;key);
    printf("Message : ");
    scanf(" %255[^\n]", msg); /* 跳过前导空白并读取整行直到换行符 */

    int shift = (mode == 'd') ? -key : key;
    caesar(msg, shift);
    printf("\n%s: %s\n", mode == 'd' ? "Decrypted" : "Encrypted", msg);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Why add <code>26 * 10</code> before <code>% 26</code>? In C, the remainder operator <code>%</code> on a negative dividend yields a negative result (e.g., <code>-3 % 26 == -3</code>). Adding a multiple of 26 guarantees a positive dividend during decryption when <code>shift</code> is negative!`,
      keyPointZh: String.raw`核心数学技巧：为什么在取模前要加上 <code>26 * 10</code>？因为在 C 语言中，负数对正数取余的结果仍是负数（例如解密时 <code>-3 % 26</code> 会得到 <code>-3</code> 而非 <code>23</code>）。加上 26 的倍数可确保被除数恒正，从而用一个公式同时搞定正向加密与逆向解密！`
    },
    {
      id: "c-ch9-ex5",
      sourceEn: "PPT Program 9.7 & 9.11 · String Library Tour & Word Counter Trace",
      sourceZh: "课堂 PPT 综合例题 · &lt;string.h&gt; 组合追踪与 countword() 状态机演练",
      questionEn: String.raw`<p>Trace the exact output and lengths at each step of the following program (from PPT Slide 59–75):</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;string.h&gt;

int main(void)
{
    char string1[40] = "Hello";
    char string2[40] = "Hello there";

    if (strcmp(string1, string2) &lt; 0)
        printf("%s is less than %s\n", string1, string2);

    printf("len1 = %zu, len2 = %zu\n", strlen(string1), strlen(string2));
    strcat(string1, " there World!");
    printf("After strcat: %s (len = %zu)\n", string1, strlen(string1));
    return 0;
}</pre>`,
      questionZh: String.raw`<p>追踪下列课堂 PPT 演示程序（Slide 59–75）每一步的输出结果及字符串长度变化：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;string.h&gt;

int main(void)
{
    char string1[40] = "Hello";
    char string2[40] = "Hello there";

    if (strcmp(string1, string2) &lt; 0)
        printf("%s is less than %s\n", string1, string2);

    printf("len1 = %zu, len2 = %zu\n", strlen(string1), strlen(string2));
    strcat(string1, " there World!");
    printf("After strcat: %s (len = %zu)\n", string1, strlen(string1));
    return 0;
}</pre>`,
      solutionEn: String.raw`<p><strong>Step-by-step Trace:</strong></p>
      <ol>
        <li><code>strcmp("Hello", "Hello there")</code> compares index 5: <code>'\0'</code> (0) vs <code>' '</code> (32). Since <code>0 &lt; 32</code>, it returns a negative value and prints: <code>Hello is less than Hello there</code>.</li>
        <li><code>strlen(string1)</code> is <code>5</code>; <code>strlen(string2)</code> is <code>11</code> (the space counts as 1 character).</li>
        <li><code>strcat(string1, " there World!")</code> overwrites <code>string1[5]</code> (the old <code>'\0'</code>) and appends the 13 characters of <code>" there World!"</code> plus a new <code>'\0'</code>.</li>
        <li>Final output: <code>After strcat: Hello there World! (len = 18)</code>.</li>
      </ol>`,
      solutionZh: String.raw`<p><strong>逐行追踪解析：</strong></p>
      <ol>
        <li><code>strcmp("Hello", "Hello there")</code> 在下标 5 处比较 <code>'\0'</code>（ASCII 0）与空格 <code>' '</code>（ASCII 32），返回负数，因此输出：<code>Hello is less than Hello there</code>。</li>
        <li><code>strlen(string1)</code> 为 <code>5</code>；<code>strlen(string2)</code> 为 <code>11</code>（中间的空格也算 1 个字符）。</li>
        <li><code>strcat(string1, " there World!")</code> 从 <code>string1[5]</code>（原 <code>'\0'</code> 处）开始覆写，追加 13 个字符并补上新的 <code>'\0'</code>，总长度变为 $5 + 13 = 18$。</li>
        <li>最终输出：<code>After strcat: Hello there World! (len = 18)</code>。</li>
      </ol>`,
      keyPointEn: String.raw`Always verify that the destination array size (here <code>40</code>) is strictly greater than the combined length (<code>18</code>) before calling <code>strcat</code>.`,
      keyPointZh: String.raw`调用 <code>strcat(s1, s2)</code> 前，必须确保 <code>s1</code> 的声明容量（此处为 40）足以容纳拼接后的总长度 + 1（此处为 $18 + 1 = 19$ 字节）。`
    }
  ],

  /* ==========================================================================
   * Exam Patterns
   * ======================================================================== */
  examPatterns: [
    {
      titleEn: "Pattern 1: sizeof(str) vs strlen(str) & Missing Null Terminator Traps",
      titleZh: "考法一：sizeof 与 strlen 的返回值辨析及 '\\0' 越界陷阱",
      freq: "★★★★★",
      descEn: String.raw`Examiners frequently give declarations like <code>char a[10] = "ABC";</code> and <code>char b[] = "ABC";</code> and ask for <code>sizeof(a)</code> (10), <code>sizeof(b)</code> (4), and <code>strlen(a)</code> (3). Another classic question embeds an explicit <code>'\0'</code> inside a string, such as <code>char s[] = "He\0llo";</code> — here <code>sizeof(s)</code> is 7, but <code>strlen(s)</code> is <strong>2</strong> and <code>printf("%s", s)</code> prints only <code>He</code>!`,
      descZh: String.raw`期末选择题与填空题头号高频考点！给定 <code>char a[10] = "ABC";</code> 与 <code>char b[] = "ABC";</code>，务必秒答：<code>sizeof(a) == 10</code>（数组总容量）、<code>sizeof(b) == 4</code>（含自动补的 <code>'\0'</code>）、<code>strlen(a) == strlen(b) == 3</code>。进阶变体：若字符串中间人为插入了 <code>'\0'</code>，如 <code>char s[] = "He\0llo";</code>，则 <code>sizeof(s) == 7</code>，但 <code>strlen(s) == 2</code>，<code>printf("%s", s)</code> 只输出 <code>He</code>！`
    },
    {
      titleEn: "Pattern 2: Tracing strcpy, strcat, and strcmp Lexicographical Order",
      titleZh: "考法二：strcpy 覆盖行为、strcat 拼接与 strcmp 字典序返回值",
      freq: "★★★★★",
      descEn: String.raw`Remember that <code>strcpy(dst, src)</code> places <code>'\0'</code> right after the copied characters, effectively truncating any longer string that was previously in <code>dst</code>. For <code>strcmp(s1, s2)</code>, compare ASCII codes at the first differing index: digits <code>'0'</code> (48) &lt; uppercase <code>'A'</code> (65) &lt; lowercase <code>'a'</code> (97).`,
      descZh: String.raw`常考代码阅读题：注意 <code>strcpy(dst, src)</code> 会把 <code>src</code> 的 <code>'\0'</code> 一并拷入，从而截断 <code>dst</code> 中原有的后续字符；而 <code>strcmp(s1, s2)</code> 比较的是第一对不同字符的 ASCII 码差值，切记 ASCII 顺序：<code>'\0'</code> (0) &lt; 空格 <code>' '</code> (32) &lt; 数字 <code>'0'</code> (48) &lt; 大写 <code>'A'</code> (65) &lt; 小写 <code>'a'</code> (97)。`
    },
    {
      titleEn: "Pattern 3: Writing Custom String Functions (Palindrome, Caesar Cipher, Word Count)",
      titleZh: "考法三：手写字符串处理算法（回文判定、凯撒加密、单词计数、自定义 strlen/strcpy）",
      freq: "★★★★☆",
      descEn: String.raw`Programming questions regularly ask you to process a string in-place using array subscripts or pointers: counting character frequencies (Lab 09), checking palindromes (Project 3.2), shifting letters with wrap-around (Project 3.3), or counting words with the <code>inaword</code> state flag (Case Study 9.5).`,
      descZh: String.raw`编程大题最爱考察不调用库函数手写字符串算法或综合文本处理：包括统计特定字符频率（Lab 09 Title 9-1）、双指针回文检测（Project 3.2）、字母表模 26 循环移位加密（Project 3.3）以及利用 <code>inaword</code> 状态变量统计单词数（教材 9.5 节）。`
    }
  ],

  /* ==========================================================================
   * Practice Questions (8 Questions: mix of mcq, tf, calc, code)
   * ======================================================================== */
  practiceQuestions: [
    {
      id: "c-lang-ch9-q1",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Ch 9.1 · sizeof vs strlen & Embedded Null Terminator",
      sourceTagZh: "9.1 节核心考点 · sizeof 与 strlen 及中间内嵌 '\\0' 辨析",
      questionEn: String.raw`<p>Given the following declarations in a C program:</p>
      <pre class="code-snippet">char s1[20] = "ANSI C";
char s2[]   = "ANSI C";
char s3[]   = "AN\0SI C";</pre>
      <p>Determine the exact numerical value of each of the following 6 expressions:</p>
      <p>(a) <code>sizeof(s1)</code> &nbsp;&nbsp; (b) <code>strlen(s1)</code> &nbsp;&nbsp; (c) <code>sizeof(s2)</code> &nbsp;&nbsp; (d) <code>strlen(s2)</code> &nbsp;&nbsp; (e) <code>sizeof(s3)</code> &nbsp;&nbsp; (f) <code>strlen(s3)</code></p>`,
      questionZh: String.raw`<p>设有如下 C 语言字符数组声明：</p>
      <pre class="code-snippet">char s1[20] = "ANSI C";
char s2[]   = "ANSI C";
char s3[]   = "AN\0SI C";</pre>
      <p>请分别写出以下 6 个表达式的精确数值结果：</p>
      <p>(a) <code>sizeof(s1)</code> &nbsp;&nbsp; (b) <code>strlen(s1)</code> &nbsp;&nbsp; (c) <code>sizeof(s2)</code> &nbsp;&nbsp; (d) <code>strlen(s2)</code> &nbsp;&nbsp; (e) <code>sizeof(s3)</code> &nbsp;&nbsp; (f) <code>strlen(s3)</code></p>`,
      hintEn: String.raw`<code>sizeof</code> counts total allocated bytes in the array (including all <code>'\0'</code>s), whereas <code>strlen</code> counts characters up to the <em>first</em> <code>'\0'</code>.`,
      hintZh: String.raw`<code>sizeof</code> 计算整个数组在内存中分配的总字节数（包含所有 <code>'\0'</code>），而 <code>strlen</code> 从首字符起数到<strong>第一个</strong> <code>'\0'</code> 为止（不含 <code>'\0'</code>）。`,
      answerShortEn: String.raw`(a) 20, (b) 6, (c) 7, (d) 6, (e) 8, (f) 2`,
      answerShortZh: String.raw`(a) 20，(b) 6，(c) 7，(d) 6，(e) 8，(f) 2`,
      solutionEn: String.raw`<ul>
        <li><strong>(a) <code>sizeof(s1) = 20</code>:</strong> <code>s1</code> is explicitly declared as an array of 20 <code>char</code>s.</li>
        <li><strong>(b) <code>strlen(s1) = 6</code>:</strong> <code>"ANSI C"</code> has 6 characters before <code>'\0'</code> (<code>'A'</code>, <code>'N'</code>, <code>'S'</code>, <code>'I'</code>, <code>' '</code>, <code>'C'</code>).</li>
        <li><strong>(c) <code>sizeof(s2) = 7</code>:</strong> 6 characters plus the compiler-appended <code>'\0'</code> = 7 bytes.</li>
        <li><strong>(d) <code>strlen(s2) = 6</code>:</strong> Same 6 characters before <code>'\0'</code>.</li>
        <li><strong>(e) <code>sizeof(s3) = 8</code>:</strong> The literal <code>"AN\0SI C"</code> contains <code>'A'</code>, <code>'N'</code>, explicit <code>'\0'</code>, <code>'S'</code>, <code>'I'</code>, <code>' '</code>, <code>'C'</code>, plus the trailing <code>'\0'</code> = 8 bytes.</li>
        <li><strong>(f) <code>strlen(s3) = 2</code>:</strong> <code>strlen</code> stops as soon as it sees the first <code>'\0'</code> at index 2 (after <code>'A'</code> and <code>'N'</code>).</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>(a) <code>sizeof(s1) = 20</code>：</strong> <code>s1</code> 显式声明了容量为 20 字节。</li>
        <li><strong>(b) <code>strlen(s1) = 6</code>：</strong> <code>"ANSI C"</code> 包含 5 个字母和中间 1 个空格，共 6 个有效字符。</li>
        <li><strong>(c) <code>sizeof(s2) = 7</code>：</strong> 省略数组长度时，编译器按字面量分配 6 个字符 + 1 个结尾 <code>'\0'</code> = 7 字节。</li>
        <li><strong>(d) <code>strlen(s2) = 6</code>：</strong> 遇到结尾 <code>'\0'</code> 前共 6 个字符。</li>
        <li><strong>(e) <code>sizeof(s3) = 8</code>：</strong> 字面量包含 <code>'A','N','\0','S','I',' ','C'</code> 共 7 个字符，加上编译器自动追加的末尾 <code>'\0'</code>，共占 8 个字节。</li>
        <li><strong>(f) <code>strlen(s3) = 2</code>：</strong> <code>strlen</code> 扫描到下标 2 时就遇到了人为写入的第一个 <code>'\0'</code> 并立即停止，因此长度为 2！</li>
      </ul>`
    },
    {
      id: "c-lang-ch9-q2",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "PPT Ch 9 · String Literals, Comparisons & Input Functions",
      sourceTagZh: "课堂 PPT 概念辨析 · 字符与字符串、比较与输入函数判断",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>, and briefly explain why:</p>
      <ol>
        <li>In C, the ordinary character constant <code>'a'</code> has type <code>char</code>.</li>
        <li>To test whether two character arrays <code>char s1[20], s2[20];</code> contain identical strings, you should write <code>if (s1 == s2)</code>.</li>
        <li><code>scanf("%s", message);</code> does not require the address-of operator <code>&amp;</code> before <code>message</code>, and stops reading at the first blank space or newline.</li>
        <li> According to ASCII ordering in <code>strcmp()</code>, <code>"Hello"</code> is strictly less than <code>"Hello "</code> (with a trailing space).</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列关于 C 字符串的命题是 <strong>True（真）</strong> 还是 <strong>False（假）</strong>，并简述理由：</p>
      <ol>
        <li>在 C 中，普通字符常量 <code>'a'</code> 的类型是 <code>char</code>。</li>
        <li>若要判断两个字符数组 <code>char s1[20], s2[20];</code> 中存储的字符串内容是否相同，应当写 <code>if (s1 == s2)</code>。</li>
        <li><code>scanf("%s", message);</code> 中的数组名 <code>message</code> 前不需要加取址符 <code>&amp;</code>，且遇到空格或换行符即停止读取。</li>
        <li>在 <code>strcmp()</code> 的 ASCII 比较规则下，<code>"Hello"</code> 严格小于末尾多一个空格的 <code>"Hello "</code>。</li>
      </ol>`,
      hintEn: String.raw`Remember what <code>"a"</code> stores at its second byte, and what an array name evaluates to in an expression!`,
      hintZh: String.raw`回想 <code>"a"</code> 的第二个字节存了什么，以及数组名在表达式中代表什么！`,
      answerShortEn: String.raw`1: False, 2: False, 3: True, 4: True`,
      answerShortZh: String.raw`1：假（False），2：假（False），3：真（True），4：真（True）`,
      solutionEn: String.raw`<ol>
        <li>False: In C, <code>'a'</code> has type <code>int</code>, whereas <code>"a"</code> is an array of two <code>char</code> elements, including the terminator.</li>
        <li><strong>False:</strong> <code>s1 == s2</code> compares the base memory addresses of the two distinct arrays, which is always false! You must use <code>if (strcmp(s1, s2) == 0)</code>.</li>
        <li><strong>True:</strong> An array name automatically decays to the address of its first element (<code>&amp;message[0]</code>), and <code>%s</code> skips leading whitespace then stops at the first whitespace character.</li>
        <li><strong>True:</strong> At index 5, <code>"Hello"</code> has <code>'\0'</code> (ASCII 0) while <code>"Hello "</code> has <code>' '</code> (ASCII 32). Since $0 < 32$, <code>strcmp("Hello", "Hello ") &lt; 0</code>.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li>错误：C 的 <code>'a'</code> 类型为 <code>int</code>；<code>"a"</code> 则是含终止符的两元素 <code>char</code> 数组。</li>
        <li><strong>False（假）：</strong> <code>s1 == s2</code> 比较的是两个独立数组的内存首地址（恒为假）！比较字符串内容必须写 <code>if (strcmp(s1, s2) == 0)</code>。</li>
        <li><strong>True（真）：</strong> 数组名本身代表首元素地址 <code>&amp;message[0]</code>，故无需加 <code>&amp;</code>；<code>%s</code> 遇到任何空白符（空格、Tab、回车）即停止读取。</li>
        <li><strong>True（真）：</strong> PPT Slide 53 原题：在第 6 个位置（下标 5）上，<code>"Hello"</code> 是 <code>'\0'</code>（ASCII 0），而 <code>"Hello "</code> 是空格 <code>' '</code>（ASCII 32），故前者小于后者。</li>
      </ol>`
    },
    {
      id: "c-lang-ch9-q3",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "PPT Section 9.4 · Formatted String Output Specifiers",
      sourceTagZh: "PPT 9.4 节 · printf 字符串宽度与精度格式化控制",
      questionEn: String.raw`<p>What is the exact output of the following statement (where <code>_</code> represents a blank space)?</p>
      <pre class="code-snippet">printf("|%10.4s|", "Wonderful");</pre>
      <ol type="A">
        <li><code>|Wonderful_|</code></li>
        <li><code>|______Wond|</code></li>
        <li><code>|Wond______|</code></li>
        <li><code>|_Wonderful|</code></li>
      </ol>`,
      questionZh: String.raw`<p>执行下列语句的精确输出结果是什么（选项中用下划线 <code>_</code> 代表一个空格）？</p>
      <pre class="code-snippet">printf("|%10.4s|", "Wonderful");</pre>
      <ol type="A">
        <li><code>|Wonderful_|</code></li>
        <li><code>|______Wond|</code></li>
        <li><code>|Wond______|</code></li>
        <li><code>|_Wonderful|</code></li>
      </ol>`,
      hintEn: String.raw`In <code>%w.ps</code>, <code>.p</code> is the maximum number of characters to print from the string, and <code>w</code> is the minimum total field width (right-aligned by default).`,
      hintZh: String.raw`在格式符 <code>%w.ps</code> 中，精度 <code>.p</code> 规定最多从字符串中截取前 <code>p</code> 个字符，宽度 <code>w</code> 规定总占列宽（无负号时默认右对齐）。`,
      answerShortEn: String.raw`B (|      Wond|)`,
      answerShortZh: String.raw`B（左侧 6 个空格，右侧 Wond）`,
      solutionEn: String.raw`<p>The precision specifier <code>.4</code> truncates <code>"Wonderful"</code> to its first 4 characters: <code>"Wond"</code>. The field width <code>10</code> (without a minus sign) right-aligns those 4 characters in a 10-character field by padding $10 - 4 = 6$ leading spaces: <code>|      Wond|</code> (Option <strong>B</strong>).</p>`,
      solutionZh: String.raw`<p>精度控制符 <code>.4</code> 表示最多只取字符串 <code>"Wonderful"</code> 的前 4 个字符 <code>"Wond"</code>；最小字段宽度 <code>10</code>（未加 <code>-</code> 号）表示在 10 列宽内<strong>右对齐</strong>，因此左侧补 $10 - 4 = 6$ 个空格，输出为 <code>|      Wond|</code>，故选 <strong>B</strong>。</p>`
    },
    {
      id: "c-lang-ch9-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Ch 9.2 · Tracing strcpy, strcat, and Overwriting '\\0'",
      sourceTagZh: "9.2 节代码追踪 · strcpy 截断与 strcat 拼接综合运算",
      questionEn: String.raw`<p>Trace the following code segment and write down the exact two lines of output:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;string.h&gt;

int main(void)
{
    char buf[30] = "Programming";
    strcpy(buf, "C");
    strcat(buf, "-99");
    printf("buf = %s, len = %zu\n", buf, strlen(buf));
    printf("buf[5] = %c\n", buf[5]);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>阅读并追踪以下 C 代码片段，写出它输出的两行精确结果（特别注意第 2 行 <code>buf[5]</code> 的值！）：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;string.h&gt;

int main(void)
{
    char buf[30] = "Programming";
    strcpy(buf, "C");
    strcat(buf, "-99");
    printf("buf = %s, len = %zu\n", buf, strlen(buf));
    printf("buf[5] = %c\n", buf[5]);
    return 0;
}</pre>`,
      hintEn: String.raw`How many bytes do <code>strcpy(buf, "C")</code> and <code>strcat(buf, "-99")</code> actually overwrite in <code>buf</code>? What remains at index 5 from <code>"Programming"</code>?`,
      hintZh: String.raw`仔细算算 <code>strcpy(buf, "C")</code> 和 <code>strcat(buf, "-99")</code> 究竟修改了 <code>buf</code> 的哪几个下标？下标 5 处原来在 <code>"Programming"</code> 中是什么字符？`,
      answerShortEn: String.raw`Line 1: buf = C-99, len = 4; Line 2: buf[5] = a`,
      answerShortZh: String.raw`第 1 行：buf = C-99, len = 4；第 2 行：buf[5] = a`,
      solutionEn: String.raw`<ol>
        <li>Initially, <code>buf[0..10]</code> holds <code>'P','r','o','g','r','a','m','m','i','n','g'</code> (so <code>buf[5] == 'a'</code>).</li>
        <li><code>strcpy(buf, "C")</code> writes <code>buf[0] = 'C'</code> and <code>buf[1] = '\0'</code>. Bytes at indices <code>2..10</code> are NOT touched!</li>
        <li><code>strcat(buf, "-99")</code> starts at the <code>'\0'</code> at <code>buf[1]</code> and writes <code>buf[1] = '-'</code>, <code>buf[2] = '9'</code>, <code>buf[3] = '9'</code>, and <code>buf[4] = '\0'</code>.</li>
        <li>Thus <code>%s</code> stops at <code>buf[4]</code> and prints <code>buf = C-99, len = 4</code>. However, <code>buf[5]</code> still holds its original character <code>'a'</code> from <code>"Programming"</code>!</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li>初始时，<code>buf[0..10]</code> 依次存放 <code>'P','r','o','g','r','a','m','m','i','n','g'</code>，其中 <code>buf[5]</code> 是 <code>'a'</code>。</li>
        <li><code>strcpy(buf, "C")</code> 仅将 <code>buf[0]</code> 改为 <code>'C'</code>、<code>buf[1]</code> 改为 <code>'\0'</code>，后面下标 2 及之后的旧字符并未被清除。</li>
        <li><code>strcat(buf, "-99")</code> 从 <code>buf[1]</code> 的 <code>'\0'</code> 处开始覆盖，写入 <code>buf[1]='-'</code>, <code>buf[2]='9'</code>, <code>buf[3]='9'</code>, <code>buf[4]='\0'</code>。</li>
        <li>因此第一行输出 <code>buf = C-99, len = 4</code>；而下标 5 根本没被覆盖过，依然保留着初始字符串 <code>"Programming"</code> 中的第 6 个字母 <code>'a'</code>！</li>
      </ol>`
    },
    {
      id: "c-lang-ch9-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "PPT Section 9.4 · sscanf & sprintf In-Memory Conversions",
      sourceTagZh: "PPT 9.4 节 · sscanf 与 sprintf 内存字符串解析与格式化",
      questionEn: String.raw`<p>What is printed by the following program using <code>sscanf</code> and <code>sprintf</code>?</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    char record[] = "$15.50 4";
    char out[64];
    char sym;
    double price;
    int qty;

    sscanf(record, "%c%lf %d", &amp;sym, &amp;price, &amp;qty);
    sprintf(out, "Total = %c%.2f", sym, price * qty);
    printf("%s\n", out);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>下列使用 <code>sscanf</code> 和 <code>sprintf</code> 的程序运行后输出什么？</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    char record[] = "$15.50 4";
    char out[64];
    char sym;
    double price;
    int qty;

    sscanf(record, "%c%lf %d", &amp;sym, &amp;price, &amp;qty);
    sprintf(out, "Total = %c%.2f", sym, price * qty);
    printf("%s\n", out);
    return 0;
}</pre>`,
      hintEn: String.raw`<code>sscanf</code> parses <code>sym = '$'</code>, <code>price = 15.50</code>, and <code>qty = 4</code> from <code>record</code>.`,
      hintZh: String.raw`<code>sscanf</code> 从内存字符串 <code>record</code> 中提取出 <code>sym = '$'</code>、<code>price = 15.50</code> 和 <code>qty = 4</code>。`,
      answerShortEn: String.raw`<code>Total = $62.00</code>`,
      answerShortZh: String.raw`<code>Total = $62.00</code>`,
      solutionEn: String.raw`<p><code>sscanf</code> reads <code>sym = '$'</code>, <code>price = 15.50</code>, and <code>qty = 4</code> from <code>"$15.50 4"</code>. Then <code>price * qty = 62.0</code>, and <code>sprintf</code> formats <code>"Total = $62.00"</code> into the array <code>out</code>, which <code>printf</code> displays.</p>`,
      solutionZh: String.raw`<p><code>sscanf</code> 从 <code>"$15.50 4"</code> 中依次解析出字符 <code>sym = '$'</code>、双精度浮点数 <code>price = 15.50</code> 和整数 <code>qty = 4</code>。随后 <code>sprintf</code> 将计算结果 $15.50 \times 4 = 62.00$ 按格式写入字符数组 <code>out</code>，最终输出 <code>Total = $62.00</code>。</p>`
    },
    {
      id: "c-lang-ch9-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "PPT Case Study 9.5 · Word Counting State Machine (inaword)",
      sourceTagZh: "教材 9.5 案例研究 · 单词计数状态机算法实现与追踪",
      questionEn: String.raw`<p>Complete the function <code>int countword(const char list[])</code> that returns the number of words in a string <code>list</code> where words are separated by one or more spaces (and the string may have leading or trailing spaces). How many times does <code>inaword</code> change from <code>NO</code> to <code>YES</code> on the input <code>"  Hi   there  C! "</code>?</p>`,
      questionZh: String.raw`<p>编写完整函数 <code>int countword(const char list[])</code>，统计字符串 <code>list</code> 中的单词个数（允许存在前导空格、尾随空格以及单词间的连续多个空格）。若输入为 <code>"  Hi   there  C! "</code>，状态变量 <code>inaword</code> 从 <code>NO</code> 变为 <code>YES</code> 共发生几次？</p>`,
      hintEn: String.raw`Initialize <code>inaword = NO</code>. Set <code>inaword = NO</code> whenever <code>list[i] == ' '</code>; when <code>list[i] != ' '</code> and <code>inaword == NO</code>, set <code>inaword = YES</code> and increment <code>count</code>.`,
      hintZh: String.raw`初始化 <code>inaword = NO</code>。遇到空格时重置 <code>inaword = NO</code>；遇到非空格且当前 <code>inaword == NO</code> 时，令 <code>inaword = YES</code> 且 <code>count++</code>。`,
      answerShortEn: String.raw`3 times (at 'H', 't', and 'C'), returning count = 3.`,
      answerShortZh: String.raw`3 次（分别在遇到 'H'、't'、'C' 时），返回单词数 3。`,
      solutionEn: String.raw`<pre class="code-snippet">#define YES 1
#define NO  0

int countword(const char list[])
{
    int i, inaword = NO, count = 0;
    for (i = 0; list[i] != '\0'; i++) {
        if (list[i] == ' ')
            inaword = NO;
        else if (inaword == NO) {
            inaword = YES;
            count++;
        }
    }
    return count;
}</pre>
      <p>On <code>"  Hi   there  C! "</code>, <code>inaword</code> starts at <code>NO</code>, stays <code>NO</code> on the two leading spaces, flips to <code>YES</code> at <code>'H'</code> (<code>count = 1</code>), resets to <code>NO</code> on the spaces after <code>"Hi"</code>, flips to <code>YES</code> at <code>'t'</code> (<code>count = 2</code>), resets to <code>NO</code> on spaces, and flips to <code>YES</code> at <code>'C'</code> (<code>count = 3</code>).</p>`,
      solutionZh: String.raw`<pre class="code-snippet">#define YES 1
#define NO  0

int countword(const char list[])
{
    int i, inaword = NO, count = 0;
    for (i = 0; list[i] != '\0'; i++) {
        if (list[i] == ' ')
            inaword = NO;
        else if (inaword == NO) {
            inaword = YES;
            count++;
        }
    }
    return count;
}</pre>
      <p>对于输入 <code>"  Hi   there  C! "</code>，状态变量 <code>inaword</code> 仅在扫描到每个单词的首字符（<code>'H'</code>、<code>'t'</code>、<code>'C'</code>）时从 <code>NO</code> 跃迁为 <code>YES</code>，共跃迁 <strong>3 次</strong>，返回 <code>3</code>。</p>`
    },
    {
      id: "c-lang-ch9-q7",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "PPT Section 9.3 · Input Data Validation (isvalidInt)",
      sourceTagZh: "PPT 9.3 节核心编程 · 整数字符串合法性校验函数 isvalidInt",
      questionEn: String.raw`<p>Write the function <code>int isvalidInt(const char val[])</code> (from PPT Section 9.3) that returns <code>1</code> (true) if the string <code>val</code> represents a valid signed or unsigned integer (optional leading <code>'+'</code> or <code>'-'</code> followed by at least one digit <code>'0'..'9'</code>, with no spaces or other characters), and returns <code>0</code> (false) otherwise.</p>`,
      questionZh: String.raw`<p>编写教材 9.3 节的整数校验函数 <code>int isvalidInt(const char val[])</code>：若字符串 <code>val</code> 是一个合法的十进制整数表示（允许首字符为可选的 <code>'+'</code> 或 <code>'-'</code>，其后必须至少包含一个数字字符 <code>'0'..'9'</code>，且不含任何其他非数字字符），则返回 <code>1</code>，否则返回 <code>0</code>。</p>`,
      hintEn: String.raw`Check for an empty string first, skip index 0 if it is <code>'+'</code> or <code>'-'</code>, ensure there is at least one character left after the sign, and verify <code>isdigit((unsigned char)val[i])</code> for all remaining characters.`,
      hintZh: String.raw`先跳过首字符可能存在的正负号 <code>'+'</code> 或 <code>'-'</code>，检查符号后面是否至少有一个字符（防止单独一个 <code>"-"</code> 被判为合法），再用 <code>isdigit</code> 检查后续所有字符。`,
      answerShortEn: String.raw`Skip optional leading +/-, check val[start] != '\0', then loop checking isdigit(val[i]).`,
      answerShortZh: String.raw`跳过可选正负号后确认至少有一位字符，再遍历检查每个字符均满足 isdigit。`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;ctype.h&gt;

int isvalidInt(const char val[])
{
    int start = 0, i;

    if (val[0] == '\0')
        return 0; /* empty string is invalid */

    /* check for an optional leading sign */
    if (val[0] == '-' || val[0] == '+')
        start = 1;

    /* must have at least one digit after the sign */
    if (val[start] == '\0')
        return 0;

    /* check each remaining character for a digit */
    for (i = start; val[i] != '\0'; i++) {
        if (!isdigit((unsigned char)val[i]))
            return 0;
    }
    return 1;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;ctype.h&gt;

int isvalidInt(const char val[])
{
    int start = 0, i;

    if (val[0] == '\0')
        return 0; /* 空串非法 */

    /* 检查首字符是否为可选的正负号 */
    if (val[0] == '-' || val[0] == '+')
        start = 1;

    /* 关键边界检查：正负号后面必须至少有一位数字（防止单独一个 "+" 或 "-" 蒙混过关） */
    if (val[start] == '\0')
        return 0;

    /* 遍历剩余所有字符，一旦出现非数字字符立即返回 0 */
    for (i = start; val[i] != '\0'; i++) {
        if (!isdigit((unsigned char)val[i]))
            return 0;
    }
    return 1;
}</pre>`
    },
    {
      id: "c-lang-ch9-q8",
      type: "code",
      difficulty: "hard",
      sourceTagEn: "Mini Project 3.2 & 3.3 Synthesis · Phrase Palindrome Checker",
      sourceTagZh: "项目 3.2 进阶拓展 · 忽略空格与标点的整句回文检测器",
      questionEn: String.raw`<p>Extend Mini Project 3.2 to write <code>int isPhrasePalindrome(const char *s)</code> that checks whether an entire sentence (such as <code>"A man, a plan, a canal: Panama!"</code>) is a palindrome when <strong>ignoring all non-alphanumeric characters and letter case</strong>. Use <code>isalnum()</code> and <code>tolower()</code> from <code>&lt;ctype.h&gt;</code>.</p>`,
      questionZh: String.raw`<p>将实战项目 3.2（单词回文检测）升级为<strong>整句回文检测函数</strong> <code>int isPhrasePalindrome(const char *s)</code>：忽略句子中的所有空格、标点符号（即跳过所有非字母数字字符）并忽略字母大小写，判断如 <code>"A man, a plan, a canal: Panama!"</code> 是否为回文句。要求使用 <code>&lt;ctype.h&gt;</code> 中的 <code>isalnum()</code> 与 <code>tolower()</code> 在原串上用双指针实现。</p>`,
      hintEn: String.raw`Advance <code>i++</code> while <code>!isalnum(s[i])</code>, decrement <code>j--</code> while <code>!isalnum(s[j])</code>, and then compare <code>tolower(s[i])</code> with <code>tolower(s[j])</code>.`,
      hintZh: String.raw`在双指针 <code>i &lt; j</code> 循环内部，若 <code>!isalnum(s[i])</code> 则 <code>i++</code> 跳过；若 <code>!isalnum(s[j])</code> 则 <code>j--</code> 跳过；当左右指针都停在字母或数字上时再比较 <code>tolower(s[i]) == tolower(s[j])</code>。`,
      answerShortEn: String.raw`Two-pointer scan skipping !isalnum() characters from both ends and comparing tolower().`,
      answerShortZh: String.raw`首尾双指针向中间逼近，跳过非 isalnum 字符后比较 tolower 值。`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#include &lt;ctype.h&gt;

int isPhrasePalindrome(const char *s)
{
    int i = 0;
    int j = (int)strlen(s) - 1;

    while (i &lt; j) {
        while (i &lt; j &amp;&amp; !isalnum((unsigned char)s[i]))
            i++;
        while (i &lt; j &amp;&amp; !isalnum((unsigned char)s[j]))
            j--;
        if (tolower((unsigned char)s[i]) != tolower((unsigned char)s[j]))
            return 0;
        i++;
        j--;
    }
    return 1;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#include &lt;ctype.h&gt;

int isPhrasePalindrome(const char *s)
{
    int i = 0;
    int j = (int)strlen(s) - 1;

    while (i &lt; j) {
        /* 左指针跳过空白与标点 */
        while (i &lt; j &amp;&amp; !isalnum((unsigned char)s[i]))
            i++;
        /* 右指针跳过空白与标点 */
        while (i &lt; j &amp;&amp; !isalnum((unsigned char)s[j]))
            j--;
        /* 统一转为小写后比较 */
        if (tolower((unsigned char)s[i]) != tolower((unsigned char)s[j]))
            return 0;
        i++;
        j--;
    }
    return 1;
}</pre>`
    }
  ]
};

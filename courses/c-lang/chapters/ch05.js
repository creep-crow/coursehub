/* Course: c-lang | ch05.js — registered via CourseHub.data("c-lang") */
CourseHub.data("c-lang").ch5 = {
  id: "ch5",
  number: "Chapter 5",
  titleEn: "Repetition",
  titleZh: "第五章：循环控制结构（Repetition）",
  subtitleEn: "Basic loop structures, while, for, and do-while loops, accumulators, sentinels & EOF, break/continue, 4 loop programming techniques, and nested loops.",
  subtitleZh: "基本循环结构（前测与后测、计数与条件控制）、while/for/do-while 语句、累加器与平均值、哨兵值与 EOF、break 与 continue、四大循环编程技巧及嵌套循环。",
  examWeight: "核心重难点（约 20%，循环轨迹追踪、嵌套循环图形打印、累加器与输入校验必考）",
  keyTakeaways: [
    {
      en: "A typical terminating counter-controlled loop has initialization, a condition, a body and an update. These are design aids, not mandatory syntax: for (;;) and loops terminated by break or input events are valid C.",
      zh: "典型的有限计数循环包含初始化、条件、循环体和更新。这是设计方法，并非所有循环的语法要求：for (;;) 以及通过 break 或输入事件终止的循环也合法。"
    },
    {
      en: "while and for are pretest (entrance-controlled) loops whose body may execute 0 times; do-while is a posttest (exit-controlled) loop whose body ALWAYS executes at least once.",
      zh: "while 与 for 是前测型（入口控制）循环，若初始条件为假则循环体一次都不执行；do-while 是后测型（出口控制）循环，循环体保底至少执行一次（注意末尾必须有分号 ;）。"
    },
    {
      en: "When computing sums and averages, always initialize the accumulator (total = 0) BEFORE the loop, and reset it inside the outer loop when using nested loops (e.g., per-student grade averages).",
      zh: "使用累加器求和与均值时，必须在进入循环前将累加变量清零（total = 0）；在嵌套循环中（如求每个学生的多门课均分），必须在每次外层循环开始、内层循环之前将 total 重置为 0。"
    },
    {
      en: "Beware of the 3 classic loop bugs: off-by-one errors (< vs <=), accidental semicolon after while(...) or for(...) creating a null statement body, and leftover newline characters when reading char inside a loop (use scanf(\" %c\", &ch)).",
      zh: "警惕三大经典循环陷阱：差一错误（< 与 <= 边界）、在 while(...) 或 for(...) 小括号后误加分号导致空语句死循环/空转、以及在循环中用 scanf 读取字符时未加前导空格（应写 \" %c\" 吞掉回车符）。"
    }
  ],
  sections: [
    {
      id: "5.1",
      titleEn: "5.1 Basic Loop Structures & The while Statement",
      titleZh: "5.1 基本循环结构与 while 语句",
      intuition: {
        en: String.raw`<p>The real power of a computer program lies in its ability to repeat the same calculation or sequence of instructions thousands of times on different data without rewriting the code. Before writing any loop in C, ask yourself two architectural questions:</p>
        <ol>
          <li><strong>Where is the condition tested?</strong> In a <strong>pretest (entrance-controlled) loop</strong> (<code>while</code>, <code>for</code>), the guard stands at the entrance door: if the condition is false initially, you never enter (0 iterations). In a <strong>posttest (exit-controlled) loop</strong> (<code>do-while</code>), the guard stands at the exit door: you always walk through the room once before being checked ($\ge 1$ iterations).</li>
          <li><strong>What controls the number of repetitions?</strong> A <strong>counter-controlled (fixed-count) loop</strong> knows in advance how many passes to make (e.g., print 10 rows). A <strong>condition-controlled (variable-condition) loop</strong> repeats until a special event or sentinel value occurs (e.g., read grades until the user enters a negative number).</li>
        </ol>`,
        zh: String.raw`<p>计算机程序真正的威力在于<strong>“重复（Repetition / Loop）”</strong>——用寥寥数行代码将同一套计算逻辑在成千上万组不同数据上反复执行（每一次重复称为一次<strong>迭代 Iteration</strong> 或 <strong>Pass</strong>）。在动手写任何循环之前，先明确两个分类维度：</p>
        <ol>
          <li><strong>按条件测试位置分（前测 vs 后测）：</strong>
            <ul>
              <li><strong>前测循环 / 入口控制循环（Pretest / Entrance-Controlled Loop，含 <code>while</code> 和 <code>for</code>）：</strong>“先验票、后上车”。每次迭代前先检查条件，若一开始条件就为假（$0$），循环体<strong>一次也不会执行</strong>。</li>
              <li><strong>后测循环 / 出口控制循环（Posttest / Exit-Controlled Loop，即 <code>do-while</code>）：</strong>“先上车、后补票”。先执行一次循环体，在底部才测试条件，因此循环体<strong>至少执行一次</strong>。</li>
            </ul>
          </li>
          <li><strong>按循环控制方式分（定长计数 vs 条件触发）：</strong>
            <ul>
              <li><strong>计数控制循环（Counter-Controlled / Fixed-Count Loop）：</strong>预先知道确切的循环次数（如打印 $1\sim 10$ 的平方立方表）。</li>
              <li><strong>条件控制循环（Condition-Controlled / Variable-Condition Loop）：</strong>循环次数事先未知，取决于何时遇到特定值或特定状态（如不断读入成绩直到输入负数为止）。</li>
            </ul>
          </li>
        </ol>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Four Essential Elements of a Loop & while Syntax",
          labelZh: "构造循环的四大要素与 while 语句语法",
          contentEn: String.raw`<p>Designing a typical finite counter-controlled loop involves checking <strong>four elements</strong> (note that valid C loops may omit explicit initialization, condition, or update):</p>
          <ol>
            <li><strong>Repetition Statement:</strong> <code>while</code>, <code>for</code>, or <code>do-while</code>.</li>
            <li><strong>Initial Value Statement:</strong> A statement before the loop that sets the initial state of the variable being tested (e.g., <code>count = 1;</code>).</li>
            <li><strong>Tested Condition:</strong> A relational/logical expression evaluated before each pass (e.g., <code>count &lt;= 10</code>). As long as it is nonzero (true), the loop continues.</li>
            <li><strong>Update (Alteration) Statement:</strong> A statement inside the loop body that modifies the tested variable so the condition eventually becomes false (e.g., <code>++count;</code> or <code>count -= 1;</code>).</li>
          </ol>
          <pre class="code-snippet">while (expression)
    statement;   /* or compound block { statements; } */</pre>`,
          contentZh: String.raw`<p>教材（Gary J. Bronson《ANSI C》第 5.1 节）指出，设计典型的有限计数循环时可检查以下四个要素；合法 C 循环也可以省略显式初始化、条件或更新：</p>
          <ol>
            <li><strong>循环控制语句（Repetition Statement）：</strong><code>while</code>、<code>for</code> 或 <code>do-while</code>。</li>
            <li><strong>初值设定语句（Initial Value）：</strong>在进入循环前为循环控制变量赋合法初值（如 <code>count = 1;</code>）。</li>
            <li><strong>循环测试条件（Condition）：</strong>决定是否继续循环的表达式（如 <code>count &lt;= 10</code>），非零为真（继续），零为假（退出）。</li>
            <li><strong>状态更新语句（Update / Alteration）：</strong>在循环体内部改变控制变量的值（如 <code>++count;</code> 或 <code>count = count - 1;</code>），确保条件最终能变为假从而正常退出循环。</li>
          </ol>
          <pre class="code-snippet">while (expression)
{
    statements;
}</pre>`,
          noteEn: String.raw`If you omit the update statement inside <code>while (count &lt;= 10) printf("%d ", count);</code>, the value of <code>count</code> never changes, resulting in an <strong>infinite loop</strong>!`,
          noteZh: String.raw`<strong>高频死循环原因：</strong>如果在循环体内漏写了更新语句（或因为未加花括号 <code>{ }</code> 导致更新语句掉到了循环体外面），条件将永远为真，导致<strong>死循环（Infinite Loop）</strong>！`
        },
        {
          type: "example",
          labelEn: "Programs 5.1–5.4 — Countdown, Powers Table, and Temperature Table",
          labelZh: "经典例题 5.1–5.4：倒计时、平方立方表与摄氏-华氏温度对照表",
          contentEn: String.raw`<p><strong>1. Countdown Loop (Website Program 5.1 &amp; Textbook Program 5.2):</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int count = 5;              /* 1. Initial value */
    while (count &gt; 0) {         /* 2. Condition */
        printf("%d\n", count);
        count = count - 1;      /* 3. Update (or count-- / --count) */
    }
    printf("Blastoff!\n");
    return 0;
}</pre>
          <p><strong>2. Table of Squares and Cubes (Program 5.3) &amp; Celsius-to-Fahrenheit Table (Program 5.4):</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int num = 1;
    printf("NUMBER   SQUARE    CUBE\n");
    printf("------   ------    ----\n");
    while (num &lt; 11) {   /* equivalent to num &lt;= 10 for int num */
        printf("%3d      %3d       %4d\n", num, num * num, num * num * num);
        ++num;
    }

    printf("\nDEGREES CELSIUS   DEGREES FAHRENHEIT\n");
    printf("---------------   ------------------\n");
    int celsius = 5;
    while (celsius &lt;= 50) {
        float fahren = (9.0f / 5.0f) * celsius + 32.0f;
        printf("%5d             %12.2f\n", celsius, fahren);
        celsius = celsius + 5;  /* step by 5 degrees */
    }
    return 0;
}</pre>`,
          contentZh: String.raw`<p><strong>1. 倒计时循环（网站 Program 5.1 &amp; 教材 Program 5.2）：</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int count = 5;              /* ① 初值：从 5 开始 */
    while (count &gt; 0) {         /* ② 条件：大于 0 时继续 */
        printf("%d\n", count);
        count = count - 1;      /* ③ 更新：每次减 1（可简写为 count-- 或 --count） */
    }
    printf("Blastoff!\n");
    return 0;
}</pre>
          <p><strong>2. $1\sim 10$ 平方立方表（Program 5.3）与 $5^\circ\text{C}\sim 50^\circ\text{C}$ 温度转换表（Program 5.4）：</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int num = 1;
    printf("NUMBER   SQUARE    CUBE\n");
    printf("------   ------    ----\n");
    while (num &lt; 11) {   /* 对整型变量 num，num &lt; 11 与 num &lt;= 10 完全等价 */
        printf("%3d      %3d       %4d\n", num, num * num, num * num * num);
        ++num;
    }

    printf("\nDEGREES CELSIUS   DEGREES FAHRENHEIT\n");
    printf("---------------   ------------------\n");
    int celsius = 5;
    while (celsius &lt;= 50) {
        float fahren = (9.0f / 5.0f) * celsius + 32.0f;
        printf("%5d             %12.2f\n", celsius, fahren);
        celsius = celsius + 5;  /* 步长为 5 */
    }
    return 0;
}</pre>`,
          noteEn: String.raw`Notice how changing <code>num &lt; 11</code> to <code>num &lt; 1001</code> expands the table from 10 lines to 1000 lines without adding a single extra line of code! Also note <code>9.0f / 5.0f</code> instead of integer division <code>9 / 5</code>.`,
          noteZh: String.raw`只需把 <code>num &lt; 11</code> 改为 <code>num &lt; 1001</code>，短短 5 行循环就能立即打印 1000 行数据！同时注意华氏温度转换必须写浮点数除法 <code>9.0 / 5.0</code>，若写成整数除法 <code>9 / 5</code> 会被截断为 <code>1</code>。`
        }
      ]
    },
    {
      id: "5.2",
      titleEn: "5.2 Computing Sums & Averages, Sentinels, EOF, break & continue",
      titleZh: "5.2 累加求和与平均值、哨兵值（Sentinel）、EOF 及 break / continue",
      intuition: {
        en: String.raw`<p>When you read numbers in a loop using <code>scanf("%f", &amp;num)</code>, each new number overwrites the previous value stored in <code>num</code>. To compute a sum, you must immediately add each incoming <code>num</code> into a running total (an <strong>accumulator</strong>): <code>total = total + num;</code> (or <code>total += num;</code>).</p>
        <p>How does the loop know when the user is done entering data? Instead of forcing the user to count items beforehand, we use a <strong>sentinel value</strong>—a special "stop signal" outside the range of valid data (such as <code>-1</code> or <code>&gt; 100</code> for exam grades, or the system End-Of-File marker <code>EOF</code>).</p>`,
        zh: String.raw`<p>在循环中反复调用 <code>scanf("%f", &amp;num)</code> 读取数据时，每次输入的新数字都会覆盖掉变量 <code>num</code> 中的旧值。因此必须在下一次读取前，立刻把当前 <code>num</code> 累加到<strong>累加器（Accumulator）</strong>变量中：<code>total = total + num;</code>（即 <code>total += num;</code>）。</p>
        <p>如果事先不知道用户要输入多少个数据怎么办？我们可以约定一个<strong>哨兵值（Sentinel Value）</strong>——即一个绝不会与合法数据冲突的“特殊停止暗号”（例如百分制成绩中的负数或大于 $100$ 的数，或者系统文件结束符 <code>EOF</code>）。一旦读到哨兵值，循环立即结束。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Accumulators, Sentinels & EOF (Programs 5.6–5.9)",
          labelZh: "累加器模式、哨兵值控制循环与 EOF 文件结束符（Programs 5.6–5.9）",
          contentEn: String.raw`<p><strong>1. Accumulator &amp; Average Pattern:</strong></p>
          <ul>
            <li>Always initialize <code>total = 0;</code> and <code>count = 0;</code> <strong>before</strong> the loop starts, so garbage memory values are overwritten.</li>
            <li>Compute the average <code>sum / count</code> <strong>after</strong> the loop finishes (when the final sum and count are known), and always guard against division by zero with <code>if (count &gt; 0)</code>.</li>
          </ul>
          <p><strong>2. Sentinel-Controlled Loop (Website Program 5.7 &amp; Textbook Program 5.8):</strong> Read the first value before the <code>while</code> header ("priming read"), then process and read the next value at the bottom of the loop so the sentinel itself is never added to <code>sum</code>:</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int n, count = 0;
    float sum = 0.0f;

    printf("Enter numbers (negative to stop):\n");
    scanf("%d", &amp;n);          /* Priming read before loop */

    while (n &gt;= 0) {           /* Sentinel test: negative stops */
        sum += n;
        count++;
        scanf("%d", &amp;n);      /* Read next number at end of body */
    }

    if (count &gt; 0)
        printf("Average = %.2f\n", sum / count);
    else
        printf("No data.\n");
    return 0;
}</pre>
          <p><strong>3. End-Of-File (<code>EOF</code>) Sentinel (Program 5.9):</strong> Defined in <code>&lt;stdio.h&gt;</code> (typically <code>-1</code>). <code>scanf()</code> returns the number of successfully read items, or <code>EOF</code> when end-of-input is signaled (<code>Ctrl+Z</code> or <code>F6</code> on Windows/IBM PC; <code>Ctrl+D</code> on UNIX/Linux/macOS):</p>
          <pre class="code-snippet">float grade, total = 0.0f;
printf("Enter a grade (Ctrl+Z or Ctrl+D to stop): ");
while (scanf("%f", &amp;grade) == 1) {
    total += grade;
    printf("Enter a grade: ");
}
printf("\nThe total of the grades is %f\n", total);</pre>`,
          contentZh: String.raw`<p><strong>1. 累加器（Accumulator）与求平均值黄金法则：</strong></p>
          <ul>
            <li>进入循环前，<strong>必须</strong>将累加器初始化为 0（<code>total = 0.0f; count = 0;</code>），以覆盖内存中的随机垃圾值。</li>
            <li>求平均值 <code>total / count</code> 必须在<strong>循环结束之后</strong>进行（此时完整的总和与总个数才确定），且务必先判断 <code>if (count &gt; 0)</code> 防止除零崩溃。</li>
          </ul>
          <p><strong>2. 哨兵控制循环（Sentinel Loop，网站 Program 5.7）：</strong>采用<strong>“循环前预读一次 + 循环末尾读下一次”</strong>的标准结构，避免把哨兵值错误地累加进 <code>sum</code> 中（若像教材 Program 5.8 那样在循环内先读再加，循环后必须用 <code>total - grade</code> 扣掉哨兵值）：</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int n, count = 0;
    float sum = 0.0f;

    printf("Enter numbers (negative to stop):\n");
    scanf("%d", &amp;n);          /* 循环前预读第一个数 */

    while (n &gt;= 0) {           /* 只要不是负数哨兵，就累加并继续读取 */
        sum += n;
        count++;
        scanf("%d", &amp;n);      /* 在循环体末尾读取下一个数 */
    }

    if (count &gt; 0)
        printf("Average = %.2f\n", sum / count);
    else
        printf("No data.\n");
    return 0;
}</pre>
          <p><strong>3. <code>EOF</code>（文件结束符）哨兵（Program 5.9）：</strong><code>EOF</code> 定义在 <code>&lt;stdio.h&gt;</code> 中（通常为 <code>-1</code>），当哪怕负数也是合法数据时尤为有用。<code>scanf</code> 成功时返回读入的变量个数，遇到文件结束信号（Windows 下按 <code>Ctrl+Z</code> 或 <code>F6</code>，UNIX/Linux 下按 <code>Ctrl+D</code>）时返回 <code>EOF</code>：</p>
          <pre class="code-snippet">float grade, total = 0.0f;
printf("Enter a grade (Ctrl+Z on Windows / Ctrl+D on UNIX to stop): ");
while (scanf("%f", &amp;grade) == 1) {
    total += grade;
    printf("Enter a grade: ");
}
printf("\nThe total of the grades is %f\n", total);</pre>`,
          noteEn: String.raw`Why is <code>-1</code> a good sentinel for exam grades $0\dots 100$, but a terrible sentinel for recording winter temperatures? Because $-1^\circ\text{C}$ is a legitimate winter temperature! A sentinel must NEVER conflict with valid data.`,
          noteZh: String.raw`<strong>思考题精析：</strong>为什么 <code>-1</code> 适合做百分制成绩的哨兵值，却不能做冬季气温统计的哨兵值？因为哨兵值绝不能与合法数据冲突，而 $-1^\circ\text{C}$ 是完全合法的气温（此时应使用 <code>EOF</code> 或如 <code>-999</code> 这样超出物理范围的数值）。`
        },
        {
          type: "theorem",
          labelEn: "The break and continue Statements",
          labelZh: "break 语句与 continue 语句的精确对比",
          contentEn: String.raw`<p>Both <code>break</code> and <code>continue</code> alter the normal flow of control inside a loop, but in opposite directions:</p>
          <ul>
            <li><strong><code>break;</code> (Immediate Exit):</strong> Forces an immediate termination of the innermost enclosing <code>while</code>, <code>for</code>, <code>do-while</code>, or <code>switch</code> statement. Execution jumps to the first statement <em>after</em> the loop.</li>
            <li><strong><code>continue;</code> (Skip Rest of Current Pass):</strong> Applies to <strong>loops only</strong> (NOT <code>switch</code>!). It skips all remaining statements in the current iteration and immediately starts the next pass (jumping to the condition test in <code>while</code>/<code>do-while</code>, or to the update expression in <code>for</code>).</li>
          </ul>
          <pre class="code-snippet">/* Using continue to ignore invalid grades without stopping the loop */
while (count &lt; 30) {
    printf("Enter a grade (0-100): ");
    scanf("%f", &amp;grade);
    if (grade &lt; 0.0f || grade &gt; 100.0f)
        continue;          /* Ignore invalid grade; jump back to while(count &lt; 30) */
    total = total + grade;
    count = count + 1;     /* Only valid grades increment count! */
}</pre>`,
          contentZh: String.raw`<p><code>break</code> 与 <code>continue</code> 都能改变循环体内的执行流，但作用截然不同：</p>
          <ul>
            <li><strong><code>break;</code>（彻底跳出当前层循环）：</strong>可用于 <code>while</code>、<code>for</code>、<code>do-while</code> 和 <code>switch</code>。一旦执行，立即终止并跳出<strong>最内层</strong>封闭循环或 <code>switch</code>，转去执行循环后面的第一条语句。</li>
            <li><strong><code>continue;</code>（跳过本轮剩余语句，开启下一轮）：</strong><strong>仅适用于循环</strong>（不可单独用于 <code>switch</code>）。一旦执行，跳过本次循环体中 <code>continue</code> 之后的所有语句，直接进入下一轮循环（在 <code>while</code> / <code>do-while</code> 中跳到条件判断；在 <code>for</code> 中跳到更新表达式 <code>update</code>）。</li>
          </ul>
          <pre class="code-snippet">/* 利用 continue 过滤掉非法成绩，而不中断整个录入过程 */
while (count &lt; 30) {
    printf("Enter a grade (0-100): ");
    scanf("%f", &amp;grade);
    if (grade &lt; 0.0f || grade &gt; 100.0f)
        continue;          /* 非法成绩直接跳过后续累加，重新测试 while(count &lt; 30) */
    total = total + grade;
    count = count + 1;     /* 只有合法成绩才会累加并计入 count */
}</pre>`,
          noteEn: String.raw`Exam trap: Inside a <code>while</code> loop, if the loop counter update <code>count++</code> is placed <em>after</em> an unconditional <code>continue;</code>, <code>count</code> will never increment and the loop becomes infinite! Inside a <code>for (init; cond; update)</code> loop, however, <code>continue</code> still executes <code>update</code>.`,
          noteZh: String.raw`<strong>高频考点区分：</strong>在 <code>while</code> 循环中如果 <code>count++</code> 写在 <code>continue</code> 后面，触发 <code>continue</code> 时 <code>count++</code> 会被跳过；而在 <code>for (init; cond; update)</code> 循环中，触发 <code>continue</code> 会直接跳去执行括号里的 <code>update</code>！`
        }
      ]
    },
    {
      id: "5.3",
      titleEn: "5.3 The for Statement & Four Loop Programming Techniques",
      titleZh: "5.3 for 循环语句、空语句与四大循环编程技巧",
      intuition: {
        en: String.raw`<p>The <code>for</code> statement packs all three loop-control elements—initialization, condition test, and update—into a single, readable header line at the top of the loop: <code>for (initializing list; tested expression; altering list)</code>. Any <code>for</code> loop can be rewritten as an equivalent <code>while</code> loop, and vice versa; we prefer <code>for</code> when the number of iterations is known in advance (counter-controlled).</p>`,
        zh: String.raw`<p><code>for</code> 语句并没有引入新的底层机制，而是把循环最核心的三要素——<strong>赋初值（initializing list）、测试条件（tested expression）、状态更新（altering list）</strong>——紧凑地打包在同一行头部括号里，使人一眼就能看清循环的起止与步长。当循环次数已知（计数控制）时首选 <code>for</code>；当结束条件取决于运行期输入或复杂状态时首选 <code>while</code>。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "The for Statement, Omitted Expressions, Comma Lists & Null Statement (Programs 5.10–5.12)",
          labelZh: "for 语句执行流程、表达式省略、逗号列表与空语句陷阱（Programs 5.10–5.12）",
          contentEn: String.raw`<p><strong>Syntax &amp; Execution Order:</strong></p>
          <pre class="code-snippet">for (initializing list; tested expression; altering list)
    statement;</pre>
          <ol>
            <li><strong>Step 1 (Once):</strong> Evaluate <code>initializing list</code> once when the loop begins.</li>
            <li><strong>Step 2 (Pretest):</strong> Evaluate <code>tested expression</code>. If false ($0$), exit the loop immediately.</li>
            <li><strong>Step 3 (Body):</strong> If true (nonzero), execute the loop body <code>statement</code>.</li>
            <li><strong>Step 4 (Update &amp; Repeat):</strong> Evaluate <code>altering list</code>, then jump back to <strong>Step 2</strong>.</li>
          </ol>
          <p><strong>Valid Variations of <code>for</code> (Programs 5.10a–5.10c &amp; 5.12):</strong></p>
          <ul>
            <li><strong>Omitted Expressions:</strong> Any of the three parts may be omitted, PROVIDED the <strong>two semicolons <code>; ;</code> remain</strong>! E.g., <code>for (; count &lt;= 20;)</code> is valid if <code>count</code> is initialized before the loop and updated inside. Omitting the middle condition (e.g., <code>for (;;)</code>) makes the condition permanently true (an infinite loop unless exited via <code>break</code> or <code>return</code>).</li>
            <li><strong>Comma-Separated Lists:</strong> Multiple initializations or updates can be separated by commas: <code>for (total = 0.0, count = 0; count &lt; 5; ++count)</code>, or even <code>for (count = 2; count &lt;= 20; printf("%d ", count), count += 2);</code>.</li>
            <li><strong>The Null Statement (<code>;</code>):</strong> A semicolon by itself is a valid do-nothing statement. In <code>for (count = 2; count &lt;= 20; count += 2); printf("%d ", count);</code> (Program 5.10a), the trailing semicolon after <code>for(...)</code> acts as the entire loop body! The loop silently increments <code>count</code> from 2 to 22, and then <code>printf</code> executes ONCE after the loop, printing <code>22</code>!</li>
          </ul>`,
          contentZh: String.raw`<p><strong>语法与严格四步执行顺序：</strong></p>
          <pre class="code-snippet">for (initializing list; tested expression; altering list)
    statement;</pre>
          <ol>
            <li><strong>第 1 步（初值，仅执行一次）：</strong>计算 <code>initializing list</code>。</li>
            <li><strong>第 2 步（前测条件）：</strong>计算 <code>tested expression</code>。若为假（$0$），立即退出整个 <code>for</code> 循环。</li>
            <li><strong>第 3 步（执行循环体）：</strong>若条件为真（非 $0$），执行循环体 <code>statement</code>。</li>
            <li><strong>第 4 步（更新并回跳）：</strong>执行 <code>altering list</code>，然后回到<strong>第 2 步</strong>重新测试条件。</li>
          </ol>
          <p><strong><code>for</code> 语句的灵活变体与空语句（Null Statement）陷阱（教材 Program 5.10a–5.10c, 5.12）：</strong></p>
          <ul>
            <li><strong>省略括号内表达式：</strong>括号内的三部分均可省略，但<strong>两个分号 <code>; ;</code> 绝对不能少</strong>！例如 <code>for (; count &lt;= 20;)</code> 完全合法；若省略中间的测试条件（如 <code>for (;;)</code>），C 语言默认条件恒为真（构成无限循环，常配合 <code>break</code> 使用）。</li>
            <li><strong>逗号分隔列表（Comma-Separated List）：</strong>初值列表和更新列表可以用逗号分隔多个表达式，例如 Program 5.12 中的 <code>for (total = 0.0, count = 0; count &lt; 5; ++count)</code>，甚至 Program 5.10c 把打印也放进更新列表：<code>for (count = 2; count &lt;= 20; printf("%d ", count), count += 2);</code>。</li>
            <li><strong>⚠️ 头号陷阱——误加分号构成的空语句（Null Statement, Program 5.10a）：</strong>单独一个分号 <code>;</code> 是合法的“空语句（什么都不做）”。如果写成：
            <pre class="code-snippet">count = 2;
for (; count &lt;= 20; count = count + 2);   /* 注意末尾多了一个分号！ */
    printf("%d ", count);</pre>
            编译器会把那个分号当成 <code>for</code> 的循环体空转到 <code>count</code> 变成 <code>22</code> 退出，随后下一行的 <code>printf</code> 只执行一次，输出 <code>22</code>（而非 <code>2 4 ... 20</code>）！</li>
          </ul>`
        },
        {
          type: "theorem",
          labelEn: "Case Studies: Four Classic Loop Programming Techniques (Textbook Section 5.5)",
          labelZh: "实战案例：教材 5.5 节四大经典循环编程技巧（Loop Programming Techniques）",
          contentEn: String.raw`<p>Textbook Section 5.5 highlights four fundamental programming techniques used across real-world C applications:</p>
          <ol>
            <li><strong>Technique 1 — Selection within a Loop:</strong> Embedding an <code>if-else</code> statement inside a loop to classify or filter data on the fly (e.g., reading 10 numbers and accumulating separate sums and counts for positive numbers vs. negative numbers).</li>
            <li><strong>Technique 2 — Input Data Validation:</strong> Using a loop to repeatedly prompt the user until valid input is entered, preventing garbage data from corrupting calculations.</li>
            <li><strong>Technique 3 — Interactive Loop Control:</strong> Letting the user control the loop bounds at runtime—either by entering the number of repetitions <code>maxnums</code> before the <code>for</code> loop, or by answering a <code>'y'</code>/<code>'n'</code> prompt at the end of each pass.</li>
            <li><strong>Technique 4 — Evaluating Equations:</strong> Using a loop to step an independent variable $x$ across an interval $[x_{\min}, x_{\max}]$ (e.g., evaluating $y = 10x^2 + 3x - 2$ for $x = 1$ to $5$, or stepping by fractional increments $\Delta x = 0.5$).</li>
          </ol>
          <pre class="code-snippet">/* Technique 1 (Selection in Loop) + Technique 4 (Evaluating Equation) */
#include &lt;stdio.h&gt;

int main(void)
{
    /* Technique 1: Separate positive &amp; negative totals */
    float num, posTotal = 0.0f, negTotal = 0.0f;
    for (int i = 1; i &lt;= 5; ++i) {
        scanf("%f", &amp;num);
        if (num &gt;= 0.0f)
            posTotal += num;
        else
            negTotal += num;
    }
    printf("Pos sum = %.2f, Neg sum = %.2f\n", posTotal, negTotal);
    return 0;
}</pre>`,
          contentZh: String.raw`<p>教材第 5.5 节与 PPT 总结了在工程与考试中最常考察的<strong>四大循环编程模式</strong>：</p>
          <ol>
            <li><strong>技巧一：循环内嵌套选择（Selection within a Loop）：</strong>在循环体内部使用 <code>if-else</code> 对每次迭代的数据进行分类统计或筛选（如输入一组实数，分别累加正数之和 <code>posTotal</code> 与负数之和 <code>negTotal</code>，或找出最大值/最小值）。</li>
            <li><strong>技巧二：输入数据合法性校验（Input Data Validation）：</strong>当用户输入超出合法范围时，利用循环反复提示重新输入，直到输入合法为止。</li>
            <li><strong>技巧三：交互式循环控制（Interactive Loop Control）：</strong>由用户在运行期决定循环次数（如先输入 <code>n</code> 再执行 <code>for (i = 1; i &lt;= n; ++i)</code>，或在每轮末尾询问 <code>"Continue? (y/n): "</code>）。</li>
            <li><strong>技巧四：方程求值与函数打表（Evaluating Equations）：</strong>让自变量 $x$ 按固定步长遍历区间 $[x_{\min}, x_{\max}]$，在循环体内计算多项式或物理方程 $y = f(x)$ 并打印成表格。</li>
          </ol>`
        }
      ]
    },
    {
      id: "5.4",
      titleEn: "5.4 Nested Loops",
      titleZh: "5.4 嵌套循环（Nested Loops）",
      intuition: {
        en: String.raw`<p>Think of a <strong>nested loop</strong> like the hour hand (outer loop) and minute hand (inner loop) of a clock: for every <strong>single</strong> tick of the outer loop counter <code>i</code>, the inner loop counter <code>j</code> runs through its <strong>entire</strong> cycle from start to finish! If the outer loop runs $M$ times and the inner loop runs $N$ times per outer pass, a statement inside the inner loop executes $M \times N$ times in total.</p>`,
        zh: String.raw`<p>把<strong>嵌套循环（Nested Loops）</strong>想象成时钟的<strong>时针（外层循环 Outer Loop）</strong>和<strong>分针（内层循环 Inner Loop）</strong>：外层循环变量 <code>i</code> 每往前走<strong>一步</strong>，内层循环变量 <code>j</code> 都必须从头到尾<strong>完整跑完一整圈</strong>！若外层循环执行 $M$ 次，内层循环每次执行 $N$ 次，则内层循环体总共会执行 $M \times N$ 次（当两者上界均为 $n$ 时，时间复杂度为 $O(n^2)$）。</p>`
      },
      concepts: [
        {
          type: "example",
          labelEn: "Outer vs Inner Execution Trace & Multiplication Table (Program 5.19)",
          labelZh: "内外层循环轨迹追踪与乘法表打印（Program 5.19）",
          contentEn: String.raw`<p><strong>Rules for Nested Loops:</strong></p>
          <ul>
            <li>The inner loop must be completely enclosed within the outer loop's braces.</li>
            <li>Always use <strong>different</strong> control variables (e.g., <code>i</code> and <code>j</code>) for the outer and inner loops!</li>
          </ul>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    /* 5x5 Multiplication Table (Website Program 5.19) */
    for (int i = 1; i &lt;= 5; i++) {         /* Outer loop: controls ROW i */
        for (int j = 1; j &lt;= 5; j++)       /* Inner loop: prints 5 COLUMNS in row i */
            printf("%4d", i * j);
        printf("\n");                      /* Newline after each complete row! */
    }
    return 0;
}</pre>
          <p><strong>Execution Count Analysis:</strong> In the $5 \times 5$ table above, the inner <code>printf("%4d", i * j)</code> executes $5 \times 5 = 25$ times, while the outer <code>printf("\n")</code> executes $5$ times, for a total of $25 + 5 = 30$ <code>printf</code> calls. To print only the <strong>lower-triangular half</strong> (where row $\ge$ column), simply change the inner loop bound from <code>j &lt;= 5</code> to <code>j &lt;= i</code>!</p>`,
          contentZh: String.raw`<p><strong>嵌套循环三大铁律：</strong></p>
          <ul>
            <li>内层循环必须完整包含在外层循环的花括号内部，绝不能交叉重叠。</li>
            <li>外层与内层循环<strong>必须使用不同的控制变量</strong>（如外层用 <code>i</code> 控制行号，内层用 <code>j</code> 控制列号）。</li>
            <li>打印二维表格或图形时，内层循环负责打印同一行内的各个元素，<strong>换行符 <code>printf("\n");</code> 必须放在内层循环结束之后、外层循环末尾</strong>！</li>
          </ul>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    /* 5x5 乘法表（网站 Program 5.19） */
    for (int i = 1; i &lt;= 5; i++) {         /* 外层循环：控制第 i 行（共 5 行） */
        for (int j = 1; j &lt;= 5; j++)       /* 内层循环：打印第 i 行的 5 列乘积 */
            printf("%4d", i * j);
        printf("\n");                      /* 每打完一整行后换行 */
    }
    return 0;
}</pre>
          <p><strong>思考题精析（网站 5.4 节）：</strong></p>
          <ul>
            <li><strong>总共调用了多少次 <code>printf</code>？</strong> 内层 <code>printf("%4d", i * j)</code> 执行 $5 \times 5 = 25$ 次，外层换行 <code>printf("\n")</code> 执行 $5$ 次，共计 $25 + 5 = 30$ 次。</li>
            <li><strong>如何只打印下三角乘法表（满足 $i \ge j$）？</strong> 只需把内层循环条件 <code>j &lt;= 5</code> 改为 <code>j &lt;= i</code>（此时内层共执行 $1+2+3+4+5 = 15$ 次）！</li>
          </ul>`
        },
        {
          type: "example",
          labelEn: "Program 5.20 — Student Exam Grade Averages (Resetting Accumulator in Outer Loop)",
          labelZh: "教材例题 5.20：计算全班 20 名学生各自 4 门考试的平均分（累加器重置位置！）",
          contentEn: String.raw`<p>Suppose each of 20 students takes 4 exams. We want each student's individual average. Where must <code>total = 0;</code> be placed?</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int i, j;
    float grade, total, average;

    for (i = 1; i &lt;= 20; ++i) {      /* Outer loop: 20 students */
        total = 0.0f;                /* CRITICAL: Reset total to 0 for EACH student! */
        for (j = 1; j &lt;= 4; ++j) {   /* Inner loop: 4 exams per student */
            printf("Enter exam %d grade for student %d: ", j, i);
            scanf("%f", &amp;grade);
            total = total + grade;
        }
        average = total / 4.0f;
        printf("The average for student %d is %.2f\n\n", i, average);
    }
    return 0;
}</pre>`,
          contentZh: String.raw`<p>假设全班有 20 名学生，每名学生参加 4 门考试，要求分别输出每位学生的平均分。<strong>请问 <code>total = 0;</code> 应该放在哪里？</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int i, j;
    float grade, total, average;

    for (i = 1; i &lt;= 20; ++i) {      /* 外层循环：遍历 20 名学生 */
        total = 0.0f;                /* 关键点：每换一名新学生，必须将 total 重置为 0！ */
        for (j = 1; j &lt;= 4; ++j) {   /* 内层循环：累加该学生的 4 门成绩 */
            printf("Enter exam %d grade for student %d: ", j, i);
            scanf("%f", &amp;grade);
            total = total + grade;
        }
        average = total / 4.0f;      /* 内层循环一结束，立即计算并打印该学生均分 */
        printf("The average for student %d is %.2f\n\n", i, average);
    }
    return 0;
}</pre>`,
          noteEn: String.raw`If you mistakenly put <code>total = 0;</code> before the outer loop instead of inside it, Student 2's total will include Student 1's grades! In Program 5.20, <code>total</code> is initialized 20 times—once at the start of each outer pass.`,
          noteZh: String.raw`<strong>高频大题易错点：</strong>如果把 <code>total = 0;</code> 放在外层 <code>for</code> 循环之前，第 2 个学生的总分就会把第 1 个学生的 4 门成绩也叠加进去！在 Program 5.20 中，<code>total = 0.0f;</code> 被执行了 20 次（每个学生开始前清零一次）。`
        }
      ]
    },
    {
      id: "5.5",
      titleEn: "5.5 The do-while Statement & Common Programming Errors",
      titleZh: "5.5 do-while 语句与第五章常见编程错误总结",
      intuition: {
        en: String.raw`<p>Why does C need <code>do-while</code> if we already have <code>while</code> and <code>for</code>? Because when displaying an interactive menu or asking the user for an ID number to validate, you <strong>must</strong> show the prompt and read the user's input at least once before you have anything to test! A <code>do-while</code> loop naturally expresses "do the prompt/read first, and keep repeating while the input is invalid or while the user hasn't chosen Quit."</p>`,
        zh: String.raw`<p>既然有了 <code>while</code> 和 <code>for</code>，为什么还需要 <code>do-while</code>？因为在<strong>交互式菜单（Menu-driven program）</strong>或<strong>输入合法性校验（Validity check）</strong>场景下，程序<strong>必须先打印一次菜单或读取一次用户输入</strong>，然后才有数据可供检查！如果用 <code>while</code>，你就不得不在循环外先重复写一遍提示和 <code>scanf</code>（或者人为给变量赋一个假初值）；而 <code>do-while</code> 天生保证循环体至少执行一次，代码最自然。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "The do-while Statement: Menus & Validity Checks",
          labelZh: "do-while 后测循环：菜单驱动程序与输入过滤",
          contentEn: String.raw`<p><strong>Syntax:</strong></p>
          <pre class="code-snippet">do {
    statements;
} while (expression);   /* DO NOT forget the mandatory semicolon at the end! */</pre>
          <p><strong>1. Menu-Driven Program (Website 5.5 Example):</strong></p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int choice;
    do {
        printf("\n1. Add\n2. Subtract\n3. Quit\nEnter choice: ");
        scanf("%d", &amp;choice);
        switch (choice) {
            case 1: printf("Adding...\n"); break;
            case 2: printf("Subtracting...\n"); break;
        }
    } while (choice != 3);
    printf("Goodbye!\n");
    return 0;
}</pre>
          <p><strong>2. Customer ID Validity Check (Textbook Section 5.7):</strong> Reject any ID outside $1000\dots 1999$ and re-prompt:</p>
          <pre class="code-snippet">int idNum;
do {
    printf("\nEnter an identification number (1000-1999): ");
    scanf("%d", &amp;idNum);
    if (idNum &lt; 1000 || idNum &gt; 1999) {
        printf("An invalid number was just entered.\n");
        printf("Please check the ID number and re-enter.\n");
    } else {
        break;   /* Valid ID entered! Exit loop */
    }
} while (1);</pre>`,
          contentZh: String.raw`<p><strong>语法格式：</strong></p>
          <pre class="code-snippet">do {
    statements;
} while (expression);   /* 切记：while(expression) 后面必须有分号 ; ！ */</pre>
          <p><strong>1. 交互式菜单程序（网站 5.5 节例题）：</strong>即便用户第一次就输入 <code>3</code>（退出），菜单也会先打印并读取一次：</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int choice;
    do {
        printf("\n1. Add\n2. Subtract\n3. Quit\nEnter choice: ");
        scanf("%d", &amp;choice);
        switch (choice) {
            case 1: printf("Adding...\n"); break;
            case 2: printf("Subtracting...\n"); break;
        }
    } while (choice != 3);
    printf("Goodbye!\n");
    return 0;
}</pre>
          <p><strong>2. 客户 ID 输入合法性校验（教材 5.7 节）：</strong>要求输入 $1000\sim 1999$ 之间的编号，越界则报错重输（可直接用 <code>while (idNum &lt; 1000 || idNum &gt; 1999);</code>，或配合 <code>if-else</code> 报错与 <code>break</code>）：</p>
          <pre class="code-snippet">int idNum;
do {
    printf("\nEnter an identification number (1000-1999): ");
    scanf("%d", &amp;idNum);
    if (idNum &lt; 1000 || idNum &gt; 1999) {
        printf("Invalid ID! Please check and re-enter.\n");
    } else {
        break;   /* 输入合法，跳出 while(1) 循环 */
    }
} while (1);</pre>`
        },
        {
          type: "warning",
          labelEn: "Common Programming and Compiler Errors in Chapter 5",
          labelZh: "第五章六大常见编程与编译错误汇总（考试排错题必背）",
          contentEn: String.raw`<ol>
            <li><strong>"Off-by-One" Error (Fencepost Error):</strong> Executing a loop one too many or one too few times—for example, writing <code>for (i = 1; i &lt; 10; ++i)</code> (runs 9 times, $1\dots 9$) when 10 iterations ($1\dots 10$, <code>i &lt;= 10</code>) were intended, or <code>for (i = 0; i &lt;= 10; ++i)</code> (runs 11 times!).</li>
            <li><strong>Using Assignment <code>=</code> Instead of Equality <code>==</code> in the Tested Condition:</strong> Writing <code>while (count = 5)</code> assigns <code>5</code> to <code>count</code>; since <code>5</code> is nonzero (true), it creates an <strong>infinite loop</strong>! (Whereas <code>while (count = 0)</code> assigns <code>0</code> and never executes the body.)</li>
            <li><strong>Testing Floating-Point Values with <code>==</code> or <code>!=</code>:</strong> Because binary floating-point cannot represent numbers like <code>0.1</code> exactly, <code>for (float x = 0.0f; x != 1.0f; x += 0.1f)</code> may overshoot <code>1.0f</code> slightly and loop forever! Always use <code>&lt;=</code> or <code>&lt;</code> (or an integer counter).</li>
            <li><strong>Placing a Semicolon at the End of <code>for (...)</code> or <code>while (...)</code>:</strong> E.g., <code>for (i = 0; i &lt; 10; i++);</code> creates a do-nothing loop body, disconnecting the block that follows.</li>
            <li><strong>Using Commas Instead of Semicolons in <code>for</code>:</strong> Writing <code>for (i = 0, i &lt; 10, i++)</code> is a syntax error—the three sections of <code>for</code> MUST be separated by two semicolons <code>;</code>.</li>
            <li><strong>Omitting the Final Semicolon in <code>do-while</code>:</strong> Writing <code>do { ... } while (x &gt; 0)</code> without the trailing <code>;</code> causes a compiler error.</li>
          </ol>`,
          contentZh: String.raw`<ol>
            <li><strong>“差一错误”（Off-by-One Error）：</strong>循环比预期多跑一次或少跑一次。牢记公式：对于步长为 $1$ 的整数循环，<code>i</code> 从 $a$ 到 $b$（含端点，<code>i &lt;= b</code>）共执行 <strong>$b - a + 1$</strong> 次；若不含右端点（<code>i &lt; b</code>）则执行 <strong>$b - a$</strong> 次！</li>
            <li><strong>在循环条件中把相等比较 <code>==</code> 误写为赋值 <code>=</code>：</strong>例如 <code>while (choice = 1)</code> 会把 <code>1</code> 赋给 <code>choice</code>，表达式恒为非零真值，导致死循环！</li>
            <li><strong>对浮点数使用 <code>==</code> 或 <code>!=</code> 作为循环终止条件：</strong>由于二进制浮点数存在精度舍入误差（如累加 10 次 <code>0.1f</code> 可能等于 <code>1.0000001f</code>），写 <code>while (x != 1.0f)</code> 极易错过终点导致死循环。应改用 <code>x &lt;= 1.0f</code> 或改用整型循环变量控制次数。</li>
            <li><strong>在 <code>while(...)</code> 或 <code>for(...)</code> 右括号后误加分号 <code>;</code>：</strong>产生空语句循环体，导致循环空转或死循环。</li>
            <li><strong>在 <code>for</code> 头部用逗号代替分号：</strong>写成 <code>for (i = 1, i &lt;= 10, ++i)</code> 会直接报语法错误（必须有且仅有两个分号分隔三部分）。</li>
            <li><strong>漏写 <code>do-while</code> 末尾的分号：</strong><code>do { ... } while (cond);</code> 最后的分号不可省略。</li>
          </ol>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "c-lang-ch5-lec1",
      sourceEn: "Lab Sheet 05 — Online Ordering Discount & Coupon Loop + scanf(\" %c\") Pitfall",
      sourceZh: "实验 05 经典题：网购满减与折扣对比循环（兼论 scanf(\" %c\") 前导空格吞回车原理）",
      questionEn: String.raw`<p>In an online store, a customer orders a product with unit price <code>Price</code> and quantity <code>Amount</code> (subtotal $T = \text{Price} \times \text{Amount}$). The store offers two promotion types depending on <code>Discount_status</code> (<code>'Y'</code> or <code>'N'</code>):</p>
      <ul>
        <li>If <code>Discount_status == 'Y'</code>, the item gets a percentage discount (e.g., 15% off if $T \ge 500$, else 5% off).</li>
        <li>Also, a store coupon reduces the price by \$30 for every \$200 spent ($\lfloor T / 200 \rfloor \times 30$).</li>
      </ul>
      <p>(a) When extending this program with a <code>while</code> or <code>for</code> loop to process multiple products in succession, why does <code>scanf("%c", &amp;Discount_status);</code> fail on the second iteration, and why does adding a leading space <code>scanf(" %c", &amp;Discount_status);</code> fix it?</p>
      <p>(b) Write a complete loop-based program that lets a user evaluate multiple products until they enter <code>0</code> for quantity, comparing the percentage-discount final price vs. the coupon final price and accumulating the lowest total bill.</p>`,
      questionZh: String.raw`<p>在实验 05（网购促销计价）中，用户输入商品单价 <code>Price</code>、购买数量 <code>Amount</code>（原价小计 $T = \text{Price} \times \text{Amount}$）以及是否参与折扣标识 <code>Discount_status</code>（字符 <code>'Y'</code> 或 <code>'N'</code>）：</p>
      <ul>
        <li><strong>方案 A（折扣率优惠）：</strong>若 <code>Discount_status == 'Y'</code>，当 $T \ge 500$ 时享 85 折（$0.85T$），否则享 95 折（$0.95T$）；若为 <code>'N'</code> 则不打折。</li>
        <li><strong>方案 B（满减优惠券）：</strong>每满 $200$ 元减 $30$ 元（即减免 $\lfloor T / 200 \rfloor \times 30$ 元）。</li>
      </ul>
      <p>(a) 当使用循环连续录入多件商品时，为什么写 <code>scanf("%c", &amp;Discount_status);</code> 会导致跳过字符输入？为什么在 <code>%c</code> 前加一个空格写成 <code>scanf(" %c", &amp;Discount_status);</code> 就能完美解决？</p>
      <p>(b) 编写完整的 C 程序，使用循环支持用户连续对比多件商品的两种优惠方案并自动累加最划算的实付总额（输入数量为 <code>0</code> 时结束循环）。</p>`,
      solutionEn: String.raw`<p><strong>(a) Why <code>scanf(" %c", &amp;ch)</code> needs a leading space in loops:</strong></p>
      <p>When the user enters a number for <code>Price</code> or <code>Amount</code> and presses <code>Enter</code>, the newline character <code>'\n'</code> remains in the standard input buffer (<code>stdin</code>). Unlike <code>%d</code> and <code>%f</code> (which automatically skip leading whitespace), <code>%c</code> reads the <strong>very next character</strong> in the buffer—which is that leftover <code>'\n'</code>! Putting a space before <code>%c</code> (<code>" %c"</code>) instructs <code>scanf</code> to skip any number of whitespace characters (spaces, tabs, and newlines <code>'\n'</code>) and read the first non-whitespace character.</p>
      <p><strong>(b) Complete Multi-Product Loop Program:</strong></p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int amount;
    float price, subtotal, priceDiscount, priceCoupon, bestPrice, grandTotal = 0.0f;
    char discountStatus;

    while (1) {
        printf("\nEnter quantity (0 to checkout): ");
        scanf("%d", &amp;amount);
        if (amount &lt;= 0) break;   /* Sentinel exit */

        printf("Enter unit price: ");
        scanf("%f", &amp;price);
        printf("Discount item? (Y/N): ");
        scanf(" %c", &amp;discountStatus);  /* Leading space consumes leftover '\n'! */

        subtotal = price * amount;

        /* Policy A: Percentage discount */
        if (discountStatus == 'Y' || discountStatus == 'y')
            priceDiscount = (subtotal &gt;= 500.0f) ? (subtotal * 0.85f) : (subtotal * 0.95f);
        else
            priceDiscount = subtotal;

        /* Policy B: Every 200 gets 30 off */
        priceCoupon = subtotal - ((int)(subtotal / 200.0f)) * 30.0f;

        bestPrice = (priceDiscount &lt; priceCoupon) ? priceDiscount : priceCoupon;
        grandTotal += bestPrice;

        printf("Subtotal: $%.2f | Discount Price: $%.2f | Coupon Price: $%.2f -&gt; Best: $%.2f\n",
               subtotal, priceDiscount, priceCoupon, bestPrice);
    }

    printf("\n=== Checkout Grand Total: $%.2f ===\n", grandTotal);
    return 0;
}</pre>`,
      solutionZh: String.raw`<p><strong>(a) 为什么循环中读取字符必须写 <code>scanf(" %c", &amp;Discount_status)</code>：</strong></p>
      <p>当用户输入完数字（如单价或数量）按下回车键时，数字被 <code>%d</code> 或 <code>%f</code> 读走，但<strong>回车换行符 <code>'\n'</code> 仍残留在输入缓冲区（stdin）中</strong>。格式符 <code>%d</code>、<code>%f</code> 会自动跳过空白符，但 <code>%c</code> 不会跳过任何字符，它会直接把残留的 <code>'\n'</code> 当作字符读入 <code>Discount_status</code>！在 <code>%c</code> 前加一个空格（<code>" %c"</code>），会指示 <code>scanf</code> 忽略并吞掉缓冲区中所有的前导空白符（空格、Tab、回车换行 <code>'\n'</code>），直到读到第一个非空白字符为止。</p>
      <p><strong>(b) 完整的多商品优惠对比与累加循环程序：</strong></p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int amount;
    float price, subtotal, priceDiscount, priceCoupon, bestPrice, grandTotal = 0.0f;
    char discountStatus;

    while (1) {
        printf("\nEnter quantity (0 to checkout): ");
        scanf("%d", &amp;amount);
        if (amount &lt;= 0) break;   /* 哨兵值退出循环 */

        printf("Enter unit price: ");
        scanf("%f", &amp;price);
        printf("Discount item? (Y/N): ");
        scanf(" %c", &amp;discountStatus);  /* %c 前加空格，吞掉上一行残留的回车符！ */

        subtotal = price * amount;

        /* 方案 A：折扣率优惠 */
        if (discountStatus == 'Y' || discountStatus == 'y')
            priceDiscount = (subtotal &gt;= 500.0f) ? (subtotal * 0.85f) : (subtotal * 0.95f);
        else
            priceDiscount = subtotal;

        /* 方案 B：每满 200 减 30 */
        priceCoupon = subtotal - ((int)(subtotal / 200.0f)) * 30.0f;

        bestPrice = (priceDiscount &lt; priceCoupon) ? priceDiscount : priceCoupon;
        grandTotal += bestPrice;

        printf("Subtotal: $%.2f | Discount Price: $%.2f | Coupon Price: $%.2f -&gt; Best: $%.2f\n",
               subtotal, priceDiscount, priceCoupon, bestPrice);
    }

    printf("\n=== Checkout Grand Total: $%.2f ===\n", grandTotal);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Whenever <code>scanf("%c", &amp;ch)</code> follows numeric input or sits inside a loop, ALWAYS write <code>scanf(" %c", &amp;ch)</code> with a leading space to consume leftover newline characters!`,
      keyPointZh: String.raw`实验与上机考试黄金铁律：凡是在 <code>scanf("%d" / "%f")</code> 之后或循环内部读取单个字符，一律写成 <code>scanf(" %c", &amp;ch)</code>（<code>%c</code> 前面加空格）！`
    },
    {
      id: "c-lang-ch5-lec2",
      sourceEn: "Mini Project 2.2 — 9x9 Multiplication Table with Column Alignment",
      sourceZh: "课程微型项目 2.2：带行列标题对齐的 9×9 乘法表（嵌套 for 循环）",
      questionEn: String.raw`<p>Write a C program using nested <code>for</code> loops to print a formatted $9 \times 9$ multiplication table, including a top column-header row (<code>1..9</code>) and a left row-header column (<code>1..9</code>). Align all columns cleanly to a width of 4 characters left-justified using <code>%-4d</code>.</p>`,
      questionZh: String.raw`<p>使用嵌套 <code>for</code> 循环编写 C 程序，打印完整的 $9 \times 9$ 乘法表，包含顶部列标题行（<code>1..9</code>）与左侧行标题列（<code>1..9</code>），并使用格式控制符 <code>%-4d</code> 使所有列左对齐、占 4 个字符宽度。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">/* Mini Project 2.2: 9x9 Multiplication Table */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("=== 9x9 Multiplication Table ===\n\n");

    /* 1. Print top header row */
    printf("%-4s", "");
    for (int h = 1; h &lt;= 9; h++)
        printf("%-4d", h);
    printf("\n");

    /* 2. Print each row i = 1..9 */
    for (int i = 1; i &lt;= 9; i++) {
        printf("%-4d", i);           /* Left row label */
        for (int j = 1; j &lt;= 9; j++)
            printf("%-4d", i * j);   /* Product in row i, col j */
        printf("\n");                /* End of row i */
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">/* Mini Project 2.2: 9x9 乘法表 */
#include &lt;stdio.h&gt;

int main(void)
{
    printf("=== 9x9 Multiplication Table ===\n\n");

    /* 1. 打印顶部列号标题行 (1..9) */
    printf("%-4s", "");
    for (int h = 1; h &lt;= 9; h++)
        printf("%-4d", h);
    printf("\n");

    /* 2. 外层循环控制行 i (1..9)，内层循环控制列 j (1..9) */
    for (int i = 1; i &lt;= 9; i++) {
        printf("%-4d", i);           /* 打印左侧行号标题 */
        for (int j = 1; j &lt;= 9; j++)
            printf("%-4d", i * j);   /* 打印乘积 i * j，左对齐占 4 位 */
        printf("\n");                /* 每行结束后换行 */
    }
    return 0;
}</pre>`,
      keyPointEn: String.raw`Notice the 3 parts of each row in the outer loop: (1) print row label <code>i</code> before the inner loop, (2) run the inner loop <code>j = 1..9</code> to print products, and (3) print <code>\n</code> after the inner loop.`,
      keyPointZh: String.raw`掌握表格打印的三段式结构：① 内层循环前打印行首标签；② 内层循环同行连续打印各列数据（不换行）；③ 内层循环后打印 <code>\n</code> 换行。`
    },
    {
      id: "c-lang-ch5-lec3",
      sourceEn: "Mini Project 2.3 — Number Pattern Printer (Triangle, Inverted, Palindromic Pyramid)",
      sourceZh: "课程微型项目 2.3：数字图形打印器（直角三角形、倒三角形与回文数字金字塔）",
      questionEn: String.raw`<p>Write nested loops to print three classic number patterns of height $n$ ($1 \le n \le 9$):</p>
      <ol>
        <li><strong>Right Triangle:</strong> Row $i$ ($1 \dots n$) prints <code>1 2 ... i</code>.</li>
        <li><strong>Inverted Triangle:</strong> Row $i$ ($n \text{ down to } 1$) prints <code>1 2 ... i</code>.</li>
        <li><strong>Centered Palindromic Pyramid:</strong> For $n = 4$, prints:
          <pre class="code-snippet">      1
    1 2 1
  1 2 3 2 1
1 2 3 4 3 2 1</pre>
        </li>
      </ol>`,
      questionZh: String.raw`<p>设计嵌套 <code>for</code> 循环，根据用户输入的高度 $n$（$1 \le n \le 9$）打印三种经典数字图形：</p>
      <ol>
        <li><strong>正立直角三角形（Triangle）：</strong>第 $i$ 行（$i = 1 \dots n$）打印 <code>1 2 ... i</code>。</li>
        <li><strong>倒立直角三角形（Inverted Triangle）：</strong>第 $i$ 行（$i = n \text{ 递减至 } 1$）打印 <code>1 2 ... i</code>。</li>
        <li><strong>居中对称回文金字塔（Pyramid）：</strong>当 $n = 4$ 时输出：
          <pre class="code-snippet">      1
    1 2 1
  1 2 3 2 1
1 2 3 4 3 2 1</pre>
        </li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Analysis of the Centered Pyramid (Row $i \in \{1 \dots n\}$):</strong> Each row $i$ requires <strong>three sequential inner loops</strong> inside the outer loop:</p>
      <ol>
        <li><strong>Leading spaces:</strong> $n - i$ pairs of spaces <code>"  "</code> to center the peak.</li>
        <li><strong>Ascending numbers:</strong> <code>j</code> from $1$ up to $i$ (prints <code>1 2 ... i</code>).</li>
        <li><strong>Descending numbers:</strong> <code>j</code> from $i - 1$ down to $1$ (prints <code>(i-1) ... 2 1</code>).</li>
      </ol>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int choice, n;
    printf("Pattern (1=Triangle, 2=Inverted, 3=Pyramid): ");
    scanf("%d", &amp;choice);
    printf("Height (1-9): ");
    scanf("%d", &amp;n);
    if (n &lt; 1 || n &gt; 9) return 1;

    if (choice == 1) {
        for (int i = 1; i &lt;= n; i++) {
            for (int j = 1; j &lt;= i; j++) printf("%d ", j);
            printf("\n");
        }
    } else if (choice == 2) {
        for (int i = n; i &gt;= 1; i--) {
            for (int j = 1; j &lt;= i; j++) printf("%d ", j);
            printf("\n");
        }
    } else if (choice == 3) {
        for (int i = 1; i &lt;= n; i++) {
            for (int s = 0; s &lt; n - i; s++) printf("  ");      /* 1. Leading spaces */
            for (int j = 1; j &lt;= i; j++)    printf("%d ", j);  /* 2. Ascending 1..i */
            for (int j = i - 1; j &gt;= 1; j--) printf("%d ", j); /* 3. Descending i-1..1 */
            printf("\n");
        }
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<p><strong>居中回文金字塔的拆解秘诀（第 $i$ 行，$i = 1 \dots n$）：</strong>在外层循环的第 $i$ 行内部，串联<strong>三个并列的内层循环</strong>：</p>
      <ol>
        <li><strong>打印前导空格：</strong>共打印 $n - i$ 组双空格 <code>"  "</code>（因为每个数字加空格占 2 字符宽）。</li>
        <li><strong>打印左半边递增数字：</strong><code>j</code> 从 $1$ 递增到 $i$。</li>
        <li><strong>打印右半边递减数字：</strong><code>j</code> 从 $i - 1$ 递减到 $1$。</li>
      </ol>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int choice, n;
    printf("Pattern (1=Triangle, 2=Inverted, 3=Pyramid): ");
    scanf("%d", &amp;choice);
    printf("Height (1-9): ");
    scanf("%d", &amp;n);
    if (n &lt; 1 || n &gt; 9) return 1;

    if (choice == 1) {
        for (int i = 1; i &lt;= n; i++) {
            for (int j = 1; j &lt;= i; j++) printf("%d ", j);
            printf("\n");
        }
    } else if (choice == 2) {
        for (int i = n; i &gt;= 1; i--) {
            for (int j = 1; j &lt;= i; j++) printf("%d ", j);
            printf("\n");
        }
    } else if (choice == 3) {
        for (int i = 1; i &lt;= n; i++) {
            for (int s = 0; s &lt; n - i; s++) printf("  ");      /* ① n-i 组前导空格 */
            for (int j = 1; j &lt;= i; j++)    printf("%d ", j);  /* ② 升序打印 1..i */
            for (int j = i - 1; j &gt;= 1; j--) printf("%d ", j); /* ③ 降序打印 i-1..1 */
            printf("\n");
        }
    }
    return 0;
}</pre>`,
      keyPointEn: String.raw`For any 2D ASCII/number art problem, write down a table relating Row $i$ to: (1) number of leading spaces ($n - i$), and (2) number of characters/numbers printed ($2i - 1$).`,
      keyPointZh: String.raw`遇到任何字符/数字金字塔编程题，先列出第 $i$ 行的公式：① 前导空格数为 $n - i$；② 元素个数为 $2i - 1$（或拆分为升序 $1\dots i$ 与降序 $i-1\dots 1$ 两个内层循环）。`
    },
    {
      id: "c-lang-ch5-lec4",
      sourceEn: "Textbook Section 5.3 & Website Guiding Questions — Equivalence of for, while, and do-while",
      sourceZh: "教材 5.3 节与网站思考题：for、while 与 do-while 的等价转换与差异边界",
      questionEn: String.raw`<p>(a) Rewrite <code>for (count = 2; count &lt;= 20; count = count + 2) printf("%d\n", count);</code> as an equivalent <code>while</code> loop.</p>
      <p>(b) Assuming the condition has no side effects, how can a <code>while (cond) { body }</code> loop differ in body execution from <code>do { body } while (cond);</code>?</p>`,
      questionZh: String.raw`<p>(a) 将 <code>for (count = 2; count &lt;= 20; count = count + 2) printf("%d\n", count);</code> 改写为完全等价的 <code>while</code> 循环。</p>
      <p>(b) 在条件表达式无副作用时，前测循环 <code>while (cond) { body }</code> 与后测循环 <code>do { body } while (cond);</code> 的循环体执行次数可能有何不同？</p>`,
      solutionEn: String.raw`<p><strong>(a) Equivalent <code>while</code> loop:</strong></p>
      <pre class="code-snippet">count = 2;                      /* 1. Initialization before while */
while (count &lt;= 20) {           /* 2. Condition in while header */
    printf("%d\n", count);      /* 3. Loop body */
    count = count + 2;          /* 4. Update at end of while body */
}</pre>
      <p>(Note: The two loops are 100% equivalent unless the loop body contains a <code>continue</code> statement that would skip <code>count = count + 2</code> in the <code>while</code> version.)</p>
      <p><strong>(b) When <code>while</code> and <code>do-while</code> differ:</strong></p>
      <p>For a condition without side effects, an initially true condition gives the same iterations in both loops. If the initial condition is false, <code>while</code> executes the body zero times, whereas <code>do-while</code> executes it at least once. Whether this changes the output depends on the body; a body that produces no output is a counterexample to an “if and only if” output claim.</p>`,
      solutionZh: String.raw`<p><strong>(a) 等价的 <code>while</code> 循环写法：</strong></p>
      <pre class="code-snippet">count = 2;                      /* 1. 初值移到 while 之前 */
while (count &lt;= 20) {           /* 2. 条件保留在 while 括号内 */
    printf("%d\n", count);      /* 3. 原循环体 */
    count = count + 2;          /* 4. 更新语句放到 while 循环体最末尾 */
}</pre>
      <p>（注：在不包含 <code>continue</code> 语句的情况下，二者完全等价；若含有 <code>continue</code>，需要注意在 <code>while</code> 中不要跳过更新语句。）</p>
      <p><strong>(b) <code>while</code> 与 <code>do-while</code> 产生不同输出的确切条件：</strong></p>
      <p>若条件无副作用且循环体相同，初始条件为假时，两种循环体的执行次数可能不同；实际输出是否不同还取决于循环体。</p>`,
      keyPointEn: String.raw`For a condition without side effects, if the initial condition is true, <code>while</code> and <code>do-while</code> perform the exact same iterations; they diverge ONLY when the initial condition is false!`,
      keyPointZh: String.raw`<strong>前提：条件表达式没有副作用。</strong> 只要初始条件为真，<code>while</code> 和 <code>do-while</code> 的执行轨迹完全相同；二者的唯一分水岭就是“初始条件一开始就为假”的情况！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Loop Trace, Off-by-One Count & Accidental Semicolon Trap",
      titleZh: "考法一：循环执行次数、跳出后变量终值与“分号空语句”陷阱",
      freq: "★★★★★",
      descEn: String.raw`Exams frequently ask for BOTH the number of iterations AND the final value of the loop counter <em>after</em> the loop terminates. For <code>for (i = 1; i &lt;= 5; ++i)</code>, the body runs <strong>5 times</strong> ($i = 1, 2, 3, 4, 5$), and upon exit <strong><code>i == 6</code></strong> (the value that made <code>i &lt;= 5</code> false!). Also watch closely for a trailing semicolon: <code>for (i = 1; i &lt;= 5; ++i); printf("%d", i);</code> prints <code>6</code> once!`,
      descZh: String.raw`期中期末必考选择/填空题！务必区分<strong>“循环体执行次数”</strong>与<strong>“循环结束退出的瞬间控制变量的终值”</strong>：例如 <code>for (i = 1; i &lt;= 5; ++i)</code> 循环体执行 <strong>5 次</strong>，但当循环退出时，<code>i</code> 已经自增到了使条件为假的 <strong><code>6</code></strong>！若 <code>for(...)</code> 后面紧跟了一个分号 <code>;</code>，则循环体为空语句，循环后的 <code>printf("%d", i)</code> 只会打印一次终值 <code>6</code>！`
    },
    {
      titleEn: "Pattern 2: Nested Loop 2D Output & Time Complexity",
      titleZh: "考法二：嵌套循环执行总次数计算与二维图形/乘法表打印",
      freq: "★★★★★",
      descEn: String.raw`Two classic variations appear in exams: (1) Independent bounds <code>for (i = 0; i &lt; M; i++) for (j = 0; j &lt; N; j++)</code> $\implies M \times N$ inner executions; (2) Dependent triangular bounds <code>for (i = 1; i &lt;= N; i++) for (j = 1; j &lt;= i; j++)</code> $\implies 1 + 2 + \dots + N = \frac{N(N+1)}{2}$ inner executions.`,
      descZh: String.raw`嵌套循环有两大必考模型：① <strong>矩形独立边界</strong>（内层上界与 <code>i</code> 无关）：总执行次数为外层次数 $\times$ 内层次数 $= M \times N$；② <strong>三角形关联边界</strong>（如 <code>j &lt;= i</code>）：内层执行次数随 <code>i</code> 变化，总次数为等差数列求和 $1 + 2 + \dots + N = \frac{N(N+1)}{2}$。`
    },
    {
      titleEn: "Pattern 3: break vs continue Inside while and for Loops",
      titleZh: "考法三：break 与 continue 在 while 和 for 中的跳转差异",
      freq: "★★★★☆",
      descEn: String.raw`Examiners love putting an <code>if (i % 2 == 0) continue;</code> or <code>if (i == 3) break;</code> inside a loop and asking for the exact printed sequence. Trace carefully: <code>break</code> kills the innermost loop immediately; <code>continue</code> in a <code>for</code> loop jumps straight to the update expression <code>i++</code>.`,
      descZh: String.raw`读程序写结果题的最爱！当循环内出现 <code>if (...) continue;</code> 或 <code>if (...) break;</code> 时，务必逐轮列表追踪：<code>break</code> 立即终结当前最内层循环；而 <code>for</code> 循环中的 <code>continue</code> 跳过本轮后续语句后，<strong>仍会正常执行括号里的更新表达式 <code>i++</code></strong>！`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch5-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Textbook Program 5.10a & Null Statement Trap",
      sourceTagZh: "教材 Program 5.10a 改编：for 循环末尾误加分号陷阱",
      questionEn: String.raw`<p>What is the exact output of the following C code fragment?</p>
      <pre class="code-snippet">int count = 2;
for ( ; count &lt;= 10; count = count + 2);
    printf("%d ", count);</pre>
      <ol style="list-style-type: upper-alpha;">
        <li><code>2 4 6 8 10 </code></li>
        <li><code>10 </code></li>
        <li><code>12 </code></li>
        <li>Compiler syntax error</li>
      </ol>`,
      questionZh: String.raw`<p>下列 C 代码段的精确输出结果是什么？</p>
      <pre class="code-snippet">int count = 2;
for ( ; count &lt;= 10; count = count + 2);
    printf("%d ", count);</pre>
      <ol style="list-style-type: upper-alpha;">
        <li><code>2 4 6 8 10 </code></li>
        <li><code>10 </code></li>
        <li><code>12 </code></li>
        <li>编译语法错误</li>
      </ol>`,
      hintEn: String.raw`Look closely at the end of the <code>for</code> line: there is a semicolon <code>;</code> right after the closing parenthesis!`,
      hintZh: String.raw`仔细观察 <code>for</code> 那一行的最末尾：右括号后面紧跟着一个分号 <code>;</code>！`,
      answerShortEn: "C (12)",
      answerShortZh: "C（输出 12）",
      solutionEn: String.raw`<p><strong>Answer: C (<code>12 </code>).</strong> Because of the semicolon at the end of <code>for ( ; count &lt;= 10; count = count + 2);</code>, the body of the <code>for</code> loop is the <strong>null statement</strong> (<code>;</code>). The loop silently increments <code>count</code> through <code>2, 4, 6, 8, 10, 12</code>. When <code>count</code> reaches <code>12</code>, the condition <code>count &lt;= 10</code> becomes false, the loop terminates, and <code>printf("%d ", count);</code> executes once, printing <code>12</code>.</p>`,
      solutionZh: String.raw`<p><strong>答案：C（输出 <code>12 </code>）。</strong>因为 <code>for ( ; count &lt;= 10; count = count + 2);</code> 末尾有一个分号，该分号构成了独立的<strong>空语句（Null Statement）</strong>作为循环体。循环在后台空转，依次将 <code>count</code> 更新为 <code>4, 6, 8, 10, 12</code>；当 <code>count</code> 变为 <code>12</code> 时条件 <code>count &lt;= 10</code> 为假，循环结束，接着执行循环外面的 <code>printf("%d ", count);</code>，打印出退出时的终值 <code>12</code>。</p>`
    },
    {
      id: "c-lang-ch5-q2",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Section 5.3 & 5.4 — Nested Loop Execution Count",
      sourceTagZh: "5.3 & 5.4 节：嵌套循环与三角形边界执行次数计算",
      questionEn: String.raw`<p>Consider the following two nested loop fragments:</p>
      <pre class="code-snippet">/* Fragment A */
for (int i = 1; i &lt;= 6; i++) {
    for (int j = 1; j &lt;= 4; j++)
        printf("*");
    printf("\n");
}

/* Fragment B */
for (int i = 1; i &lt;= 6; i++) {
    for (int j = 1; j &lt;= i; j++)
        printf("*");
    printf("\n");
}</pre>
      <p>(i) How many stars (<code>*</code>) and how many total <code>printf</code> calls are executed in <strong>Fragment A</strong>?</p>
      <p>(ii) How many stars (<code>*</code>) and how many total <code>printf</code> calls are executed in <strong>Fragment B</strong>?</p>`,
      questionZh: String.raw`<p>考虑以下两个嵌套循环代码段：</p>
      <pre class="code-snippet">/* 代码段 A */
for (int i = 1; i &lt;= 6; i++) {
    for (int j = 1; j &lt;= 4; j++)
        printf("*");
    printf("\n");
}

/* 代码段 B */
for (int i = 1; i &lt;= 6; i++) {
    for (int j = 1; j &lt;= i; j++)
        printf("*");
    printf("\n");
}</pre>
      <p>(i) <strong>代码段 A</strong> 总共打印了多少个星号 <code>*</code>？总共调用了多少次 <code>printf</code> 函数？</p>
      <p>(ii) <strong>代码段 B</strong> 总共打印了多少个星号 <code>*</code>？总共调用了多少次 <code>printf</code> 函数？</p>`,
      hintEn: String.raw`In Fragment B, the inner loop runs $i$ times for row $i$. Sum $1 + 2 + 3 + 4 + 5 + 6$, and don't forget the 6 outer <code>printf("\n")</code> calls!`,
      hintZh: String.raw`在代码段 B 中，第 $i$ 行内层循环执行 $i$ 次（等差求和 $1+2+3+4+5+6$），计算总 <code>printf</code> 次数时别忘了加上外层循环的 6 次换行调用！`,
      answerShortEn: "(i) 24 stars, 30 printf calls; (ii) 21 stars, 27 printf calls.",
      answerShortZh: "(i) 24 个星号，30 次 printf 调用；(ii) 21 个星号，27 次 printf 调用。",
      solutionEn: String.raw`<p><strong>(i) Fragment A:</strong> The outer loop runs $6$ times ($i = 1\dots 6$). For each outer pass, the inner loop prints $4$ stars. Thus:</p>
      <ul>
        <li>Stars printed: $6 \times 4 = \mathbf{24}$.</li>
        <li>Total <code>printf</code> calls: $24 \text{ (inner)} + 6 \text{ (outer newlines)} = \mathbf{30}$.</li>
      </ul>
      <p><strong>(ii) Fragment B:</strong> For row $i$, the inner loop runs $i$ times ($j = 1\dots i$). Summing over $i = 1\dots 6$:</p>
      <ul>
        <li>Stars printed: $1 + 2 + 3 + 4 + 5 + 6 = \frac{6 \times 7}{2} = \mathbf{21}$.</li>
        <li>Total <code>printf</code> calls: $21 \text{ (inner)} + 6 \text{ (outer newlines)} = \mathbf{27}$.</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>(i) 代码段 A：</strong>外层循环执行 $6$ 次，每次内层循环固定打印 $4$ 个星号：</p>
      <ul>
        <li>星号总数：$6 \times 4 = \mathbf{24}$ 个。</li>
        <li><code>printf</code> 调用总次数：$24\text{（内层星号）} + 6\text{（外层换行）} = \mathbf{30}$ 次。</li>
      </ul>
      <p><strong>(ii) 代码段 B：</strong>外层第 $i$ 轮时，内层循环执行 $i$ 次（$j = 1\dots i$）：</p>
      <ul>
        <li>星号总数：$1 + 2 + 3 + 4 + 5 + 6 = \frac{6 \times 7}{2} = \mathbf{21}$ 个。</li>
        <li><code>printf</code> 调用总次数：$21\text{（内层星号）} + 6\text{（外层换行）} = \mathbf{27}$ 次。</li>
      </ul>`
    },
    {
      id: "c-lang-ch5-q3",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 5.2 — Tracing break and continue in a Loop",
      sourceTagZh: "5.2 节：循环内 break 与 continue 混合轨迹追踪",
      questionEn: String.raw`<p>Determine the exact output printed by the following program:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int sum = 0;
    for (int i = 1; i &lt;= 8; i++) {
        if (i % 2 == 0)
            continue;
        if (i &gt; 6)
            break;
        sum += i;
        printf("%d ", i);
    }
    printf("| sum = %d\n", sum);
    return 0;
}</pre>`,
      questionZh: String.raw`<p>追踪下列程序的执行过程，写出其精确输出结果：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int sum = 0;
    for (int i = 1; i &lt;= 8; i++) {
        if (i % 2 == 0)
            continue;
        if (i &gt; 6)
            break;
        sum += i;
        printf("%d ", i);
    }
    printf("| sum = %d\n", sum);
    return 0;
}</pre>`,
      hintEn: String.raw`Even values of <code>i</code> hit <code>continue</code> (skipping to <code>i++</code>). Odd values reach <code>if (i &gt; 6) break;</code>.`,
      hintZh: String.raw`当 <code>i</code> 为偶数时触发 <code>continue</code> 直接跳去执行 <code>i++</code>；当 <code>i</code> 为奇数时继续往下走，直到 <code>i = 7</code> 触发 <code>break</code>！`,
      answerShortEn: "1 3 5 | sum = 9",
      answerShortZh: "1 3 5 | sum = 9",
      solutionEn: String.raw`<p>Let us trace each pass of <code>i</code> from 1 to 8:</p>
      <ul>
        <li><code>i = 1</code>: odd $\to$ not $&gt; 6 \to$ <code>sum = 1</code>, prints <code>1 </code>.</li>
        <li><code>i = 2</code>: even $\to$ hits <code>continue</code> (skips to <code>i++</code>).</li>
        <li><code>i = 3</code>: odd $\to$ not $&gt; 6 \to$ <code>sum = 1 + 3 = 4</code>, prints <code>3 </code>.</li>
        <li><code>i = 4</code>: even $\to$ hits <code>continue</code>.</li>
        <li><code>i = 5</code>: odd $\to$ not $&gt; 6 \to$ <code>sum = 4 + 5 = 9</code>, prints <code>5 </code>.</li>
        <li><code>i = 6</code>: even $\to$ hits <code>continue</code>.</li>
        <li><code>i = 7</code>: odd $\to$ satisfies <code>i &gt; 6</code> $\to$ hits <code>break</code>, terminating the loop immediately!</li>
      </ul>
      <p>Final output: <code>1 3 5 | sum = 9</code>.</p>`,
      solutionZh: String.raw`<p>逐轮追踪控制变量 <code>i</code> 的变化：</p>
      <ul>
        <li><code>i = 1</code>：奇数 $\to$ 不大于 $6$ $\to$ <code>sum = 1</code>，打印 <code>1 </code>。</li>
        <li><code>i = 2</code>：偶数 $\to$ 触发 <code>continue</code>，跳过本轮剩余部分，直接自增进入下一轮。</li>
        <li><code>i = 3</code>：奇数 $\to$ 不大于 $6$ $\to$ <code>sum = 1 + 3 = 4</code>，打印 <code>3 </code>。</li>
        <li><code>i = 4</code>：偶数 $\to$ 触发 <code>continue</code>。</li>
        <li><code>i = 5</code>：奇数 $\to$ 不大于 $6$ $\to$ <code>sum = 4 + 5 = 9</code>，打印 <code>5 </code>。</li>
        <li><code>i = 6</code>：偶数 $\to$ 触发 <code>continue</code>。</li>
        <li><code>i = 7</code>：奇数 $\to$ 满足 <code>i &gt; 6</code>，触发 <code>break</code> 立即跳出整个 <code>for</code> 循环！</li>
      </ul>
      <p>最终输出：<code>1 3 5 | sum = 9</code>。</p>`
    },
    {
      id: "c-lang-ch5-q4",
      type: "tf",
      difficulty: "easy",
      sourceTagEn: "Chapter 5 Core Concepts True/False",
      sourceTagZh: "第五章核心概念辨析判断题",
      questionEn: String.raw`<p>Determine whether each of the following statements is <strong>True</strong> or <strong>False</strong>, and briefly explain why:</p>
      <ol>
        <li>The body of a <code>while</code> loop is guaranteed to execute at least once.</li>
        <li>The statement <code>for ( ; ; )</code> is a syntax error in ANSI C because the initialization, condition, and update expressions are missing.</li>
        <li>In a nested loop, a <code>break;</code> statement inside the inner loop exits both the inner loop and the outer loop simultaneously.</li>
        <li>Using <code>=</code> instead of <code>==</code> in <code>while (x = 10)</code> causes an infinite loop if the body does not contain a <code>break</code> or <code>return</code>.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列四个关于循环结构的命题的<strong>真假（True / False）</strong>并简述理由：</p>
      <ol>
        <li><code>while</code> 循环的循环体保证至少会执行一次。</li>
        <li><code>for ( ; ; )</code> 在 ANSI C 中属于编译语法错误，因为括号内省略了初值、条件和更新表达式。</li>
        <li>在嵌套循环中，位于内层循环体里的 <code>break;</code> 语句会同时跳出内层循环和外层循环。</li>
        <li>在 <code>while (x = 10)</code> 中把 <code>==</code> 误写为赋值号 <code>=</code>，只要循环体内没有 <code>break</code> 或 <code>return</code>，就会导致无限死循环。</li>
      </ol>`,
      hintEn: String.raw`Check: (1) pretest vs posttest; (2) two semicolons in <code>for(;;)</code>; (3) scope of <code>break</code>; (4) value of assignment expression <code>x = 10</code>.`,
      hintZh: String.raw`分别核对：① 前测 vs 后测；② <code>for(;;)</code> 保留了两个分号；③ <code>break</code> 只跳出一层；④ 赋值表达式 <code>x = 10</code> 的值为 10（非零真）。`,
      answerShortEn: "1: False, 2: False, 3: False, 4: True",
      answerShortZh: "1：假（False），2：假（False），3：假（False），4：真（True）",
      solutionEn: String.raw`<ol>
        <li><strong>False:</strong> <code>while</code> is a pretest (entrance-controlled) loop. If the condition is initially false, the body executes <strong>0 times</strong>. Only <code>do-while</code> guarantees at least one execution.</li>
        <li><strong>False:</strong> As long as the two semicolons <code>; ;</code> are present, omitting any or all three expressions in <code>for (;;)</code> is completely valid in C (it creates an infinite loop).</li>
        <li><strong>False:</strong> A <code>break</code> statement only exits the <strong>innermost</strong> enclosing loop or <code>switch</code>. The outer loop continues with its next iteration.</li>
        <li><strong>True:</strong> On every evaluation of <code>while (x = 10)</code>, <code>10</code> is assigned to <code>x</code>, and the value of the assignment expression is <code>10</code> (nonzero = true), so the condition never becomes false.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假）：</strong><code>while</code> 是前测循环，若初始条件为假则循环体执行 $0$ 次；只有 <code>do-while</code> 才保证至少执行一次。</li>
        <li><strong>False（假）：</strong>只要保留两个分号，<code>for (;;)</code> 在 C 语言中完全合法（表示无条件恒真的无限循环）。</li>
        <li><strong>False（假）：</strong><code>break</code> 只能跳出<strong>最内层</strong>封闭它的那一重循环或 <code>switch</code>，外层循环仍会继续执行下一轮。</li>
        <li><strong>True（真）：</strong>每次测试条件时，赋值表达式 <code>x = 10</code> 都会把 <code>10</code> 赋给 <code>x</code>，且整个表达式的值为 <code>10</code>（非零即真），因此条件永远为真。</li>
      </ol>`
    },
    {
      id: "c-lang-ch5-q5",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "Section 5.5 — Pretest while vs Posttest do-while",
      sourceTagZh: "5.5 节：while 与 do-while 边界对比",
      questionEn: String.raw`<p>What values of <code>a</code> and <code>b</code> are printed after the following code executes?</p>
      <pre class="code-snippet">int a = 10, b = 10;

while (a &lt; 5) {
    a++;
}

do {
    b++;
} while (b &lt; 5);

printf("a = %d, b = %d\n", a, b);</pre>
      <ol style="list-style-type: upper-alpha;">
        <li><code>a = 10, b = 10</code></li>
        <li><code>a = 10, b = 11</code></li>
        <li><code>a = 11, b = 11</code></li>
        <li><code>a = 5, b = 5</code></li>
      </ol>`,
      questionZh: String.raw`<p>执行完下列代码后，打印出的 <code>a</code> 和 <code>b</code> 的值分别是多少？</p>
      <pre class="code-snippet">int a = 10, b = 10;

while (a &lt; 5) {
    a++;
}

do {
    b++;
} while (b &lt; 5);

printf("a = %d, b = %d\n", a, b);</pre>
      <ol style="list-style-type: upper-alpha;">
        <li><code>a = 10, b = 10</code></li>
        <li><code>a = 10, b = 11</code></li>
        <li><code>a = 11, b = 11</code></li>
        <li><code>a = 5, b = 5</code></li>
      </ol>`,
      hintEn: String.raw`Initially both <code>a &lt; 5</code> and <code>b &lt; 5</code> are false! Which loop tests at the top, and which tests at the bottom?`,
      hintZh: String.raw`初始时 <code>a = 10, b = 10</code>，条件 <code>&lt; 5</code> 均为假！注意前测循环与后测循环的区别。`,
      answerShortEn: "B (a = 10, b = 11)",
      answerShortZh: "B（a = 10, b = 11）",
      solutionEn: String.raw`<p><strong>Answer: B (<code>a = 10, b = 11</code>).</strong></p>
      <ul>
        <li>In <code>while (a &lt; 5)</code>, since $10 &lt; 5$ is false initially, the body <code>a++</code> never executes, so <code>a</code> remains <code>10</code>.</li>
        <li>In <code>do { b++; } while (b &lt; 5);</code>, the body executes once <em>before</em> the test, incrementing <code>b</code> to <code>11</code>. Then $11 &lt; 5$ is tested and found false, so the loop exits with <code>b = 11</code>.</li>
      </ul>`,
      solutionZh: String.raw`<p><strong>答案：B（<code>a = 10, b = 11</code>）。</strong></p>
      <ul>
        <li><code>while (a &lt; 5)</code> 是前测循环，因初始时 $10 &lt; 5$ 为假，循环体一次也不执行，<code>a</code> 保持 <code>10</code>。</li>
        <li><code>do { b++; } while (b &lt; 5);</code> 是后测循环，先无条件执行一次 <code>b++</code> 使 <code>b</code> 变为 <code>11</code>，随后底部测试 $11 &lt; 5$ 为假退出，故 <code>b</code> 为 <code>11</code>。</li>
      </ul>`
    },
    {
      id: "c-lang-ch5-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Textbook Program 5.7/5.9 & Technique 1 — Sentinel Grade Statistics",
      sourceTagZh: "教材 Program 5.7/5.8 综合编程：哨兵值成绩统计（均分、最高分、及格人数）",
      questionEn: String.raw`<p>Write a complete C program that repeatedly reads student exam grades (floating-point numbers in $[0, 100]$) until the user enters a negative sentinel value (e.g., <code>-1</code>). Using a single <code>while</code> loop and Selection within a Loop (Technique 1), compute and display:</p>
      <ol>
        <li>Total number of valid grades entered,</li>
        <li>The class average (to 2 decimal places),</li>
        <li>The number of passing grades ($\ge 60.0$), and</li>
        <li>The highest grade entered (if at least one grade was entered).</li>
      </ol>`,
      questionZh: String.raw`<p>编写完整的 C 程序，使用哨兵控制的 <code>while</code> 循环不断读入学生的百分制成绩（$[0, 100]$ 内的浮点数），直到用户输入负数（如 <code>-1</code>）停止。结合“循环内嵌套选择（技巧一）”，统计并输出：</p>
      <ol>
        <li>有效成绩的总人数 <code>count</code>；</li>
        <li>全班平均分（保留 2 位小数）；</li>
        <li>及格人数（成绩 $\ge 60.0$ 的人数 <code>passCount</code>）；</li>
        <li>最高分 <code>maxGrade</code>（若一开始就输入负数，则提示 <code>"No valid grades entered."</code>）。</li>
      </ol>`,
      hintEn: String.raw`Use a priming read before the <code>while (grade &gt;= 0.0f)</code> loop. Ignore grades $> 100$ with <code>continue</code> or an <code>if</code> check, and initialize <code>maxGrade</code> to the first valid grade (or <code>-1.0f</code>).`,
      hintZh: String.raw`在循环前先预读第一个成绩，循环条件设为 <code>while (grade &gt;= 0.0f)</code>。别忘了在循环后先检查 <code>if (count &gt; 0)</code> 再求平均分！`,
      answerShortEn: "Use priming scanf, accumulate sum/count/passCount/maxGrade inside while(grade >= 0), check count > 0 after loop.",
      answerShortZh: "循环前预读，while(grade >= 0) 内累加总分、人数、及格数并更新最高分，循环后判断 count > 0。",
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    float grade, sum = 0.0f, maxGrade = -1.0f;
    int count = 0, passCount = 0;

    printf("Enter exam grades 0..100 (negative number to stop):\n");
    scanf("%f", &amp;grade);

    while (grade &gt;= 0.0f) {
        if (grade &lt;= 100.0f) {
            sum += grade;
            count++;
            if (grade &gt;= 60.0f)
                passCount++;
            if (grade &gt; maxGrade)
                maxGrade = grade;
        } else {
            printf("Warning: Grade %.1f &gt; 100 ignored.\n", grade);
        }
        scanf("%f", &amp;grade);
    }

    if (count &gt; 0) {
        printf("Valid grades : %d\n", count);
        printf("Average      : %.2f\n", sum / count);
        printf("Passing (&gt;=60): %d\n", passCount);
        printf("Highest grade: %.2f\n", maxGrade);
    } else {
        printf("No valid grades entered.\n");
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    float grade, sum = 0.0f, maxGrade = -1.0f;
    int count = 0, passCount = 0;

    printf("Enter exam grades 0..100 (negative number to stop):\n");
    scanf("%f", &amp;grade);   /* 循环前预读第一次输入 */

    while (grade &gt;= 0.0f) {
        if (grade &lt;= 100.0f) {
            sum += grade;
            count++;
            if (grade &gt;= 60.0f)
                passCount++;
            if (grade &gt; maxGrade)
                maxGrade = grade;
        } else {
            printf("Warning: Grade %.1f &gt; 100 ignored.\n", grade);
        }
        scanf("%f", &amp;grade);   /* 循环末尾读取下一个输入 */
    }

    if (count &gt; 0) {
        printf("Valid grades : %d\n", count);
        printf("Average      : %.2f\n", sum / count);
        printf("Passing (&gt;=60): %d\n", passCount);
        printf("Highest grade: %.2f\n", maxGrade);
    } else {
        printf("No valid grades entered.\n");
    }
    return 0;
}</pre>`
    },
    {
      id: "c-lang-ch5-q7",
      type: "code",
      difficulty: "hard",
      sourceTagEn: "Mini Project 2.3 Extension — Hollow & Diamond Star/Number Patterns",
      sourceTagZh: "微型项目 2.3 进阶：对称菱形（Diamond）嵌套循环打印",
      questionEn: String.raw`<p>Write a C program that reads a positive integer $n$ ($1 \le n \le 9$) and uses nested <code>for</code> loops to print a symmetric number diamond of total height $2n - 1$. For example, for $n = 3$:</p>
      <pre class="code-snippet">    1
  1 2 1
1 2 3 2 1
  1 2 1
    1</pre>`,
      questionZh: String.raw`<p>编写 C 程序，读入正整数 $n$（$1 \le n \le 9$），使用嵌套 <code>for</code> 循环打印总高度为 $2n - 1$ 的对称回文数字菱形（Diamond）。例如当 $n = 3$ 时输出：</p>
      <pre class="code-snippet">    1
  1 2 1
1 2 3 2 1
  1 2 1
    1</pre>`,
      hintEn: String.raw`Combine the centered pyramid outer loop (<code>i = 1; i &lt;= n; i++</code>) for the upper half with a reverse outer loop (<code>i = n - 1; i &gt;= 1; i--</code>) for the lower half!`,
      hintZh: String.raw`只需把微型项目 2.3 中的金字塔外层循环（上半部分 <code>i = 1..n</code>）复制一份，将下半部分的外层循环改为倒序 <code>i = n - 1; i &gt;= 1; i--</code>，内层三段式代码完全不变！`,
      answerShortEn: "Upper half outer loop i = 1..n; lower half outer loop i = n-1 down to 1; inner loops print n-i spaces, 1..i, and i-1..1.",
      answerShortZh: "上半部分外层 i 从 1 到 n，下半部分外层 i 从 n-1 递减到 1；内层保持 n-i 空格 + 1..i 升序 + i-1..1 降序。",
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int n;
    printf("Enter half-height n (1-9): ");
    scanf("%d", &amp;n);
    if (n &lt; 1 || n &gt; 9) return 1;

    /* Upper half (including middle row): i = 1 .. n */
    for (int i = 1; i &lt;= n; i++) {
        for (int s = 0; s &lt; n - i; s++)  printf("  ");
        for (int j = 1; j &lt;= i; j++)     printf("%d ", j);
        for (int j = i - 1; j &gt;= 1; j--) printf("%d ", j);
        printf("\n");
    }

    /* Lower half: i = n - 1 down to 1 */
    for (int i = n - 1; i &gt;= 1; i--) {
        for (int s = 0; s &lt; n - i; s++)  printf("  ");
        for (int j = 1; j &lt;= i; j++)     printf("%d ", j);
        for (int j = i - 1; j &gt;= 1; j--) printf("%d ", j);
        printf("\n");
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void)
{
    int n;
    printf("Enter half-height n (1-9): ");
    scanf("%d", &amp;n);
    if (n &lt; 1 || n &gt; 9) return 1;

    /* 上半部分（含正中间最宽行）：i 从 1 递增到 n */
    for (int i = 1; i &lt;= n; i++) {
        for (int s = 0; s &lt; n - i; s++)  printf("  ");
        for (int j = 1; j &lt;= i; j++)     printf("%d ", j);
        for (int j = i - 1; j &gt;= 1; j--) printf("%d ", j);
        printf("\n");
    }

    /* 下半部分（镜像倒序）：i 从 n - 1 递减到 1 */
    for (int i = n - 1; i &gt;= 1; i--) {
        for (int s = 0; s &lt; n - i; s++)  printf("  ");
        for (int j = 1; j &lt;= i; j++)     printf("%d ", j);
        for (int j = i - 1; j &gt;= 1; j--) printf("%d ", j);
        printf("\n");
    }
    return 0;
}</pre>`
    }
  ]
};

/* ============================================================================
 * Course: c-lang | Interactive C Programming Labs for Chapters 1 – 15
 * Contract: CourseHub.registerLabs("c-lang", { renderLabForChapter, renderAllLabsView, initActiveLabs, ... })
 * ========================================================================== */
(function () {
  "use strict";

  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ------------------------------------------------------------------ Ch 1 */
  function renderCh1Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 1 交互实验室：软件开发四步法、高斯求和算法与圆周长/单利演算器 (Algorithm &amp; SDLC Lab)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            直观对比<strong>逐项累加（Method, $O(n)$ 步）</strong>与<strong>高斯公式（Formula, $n(a+b)/2$, $O(1)$ 步）</strong>的算法执行过程，并验证教材 Program 1.1 圆周长 $C = 2\\pi r$ 与 Lab 01 单利 $I = P\\times T\\times R / 100$。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>高斯求和首项 a / 末项 b:</label>
            <input type="number" id="c_ch1_a" class="lab-input" style="width:80px;" value="1" />
            <input type="number" id="c_ch1_b" class="lab-input" style="width:90px;" value="100" />
          </div>
          <div class="control-group">
            <label>圆半径 r (inch):</label>
            <input type="number" id="c_ch1_r" class="lab-input" style="width:80px;" step="0.5" value="2.0" />
          </div>
          <div class="control-group">
            <label>Lab 01 单利 P, T, R(%):</label>
            <input type="number" id="c_ch1_P" class="lab-input" style="width:90px;" value="2500" />
            <input type="number" id="c_ch1_T" class="lab-input" style="width:70px;" value="4" />
            <input type="number" id="c_ch1_R" class="lab-input" style="width:75px;" step="0.1" value="3.5" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh1Lab()">运行算法对比 Run Algorithm Lab</button>
        </div>
        <div class="lab-output" id="c_ch1_out"></div>
      </div>`;
  }

  function runCh1Lab() {
    const out = document.getElementById("c_ch1_out");
    if (!out) return;
    const a = parseInt(document.getElementById("c_ch1_a")?.value || "1", 10);
    const b = parseInt(document.getElementById("c_ch1_b")?.value || "100", 10);
    const r = parseFloat(document.getElementById("c_ch1_r")?.value || "2.0");
    const P = parseFloat(document.getElementById("c_ch1_P")?.value || "2500");
    const T = parseFloat(document.getElementById("c_ch1_T")?.value || "4");
    const R = parseFloat(document.getElementById("c_ch1_R")?.value || "3.5");
    const lo = Math.min(a, b), hi = Math.max(a, b);
    const n = hi - lo + 1;
    const sumFormula = (n * (lo + hi)) / 2;
    const circ = 2 * 3.1416 * r;
    const interest = (P * T * R) / 100.0;

    out.innerHTML = `
      <div class="lab-result-grid">
        <div class="lab-result-box">
          <strong>1️⃣ 算法对比：求和 ${lo} + ${lo + 1} + ... + ${hi}（共 n = ${n} 项）</strong>
          <p style="margin-top:6px;">• <strong>蛮力累加 (Loop Method)</strong>：需执行 <code>${n}</code> 次加法循环，结果 = <strong>${sumFormula}</strong></p>
          <p>• <strong>高斯公式 (Gauss Formula)</strong>：<code>sum = n * (a + b) / 2 = ${n} * (${lo} + ${hi}) / 2</code> = <strong>${sumFormula}</strong>（仅需 3 次基本算术运算！）</p>
        </div>
        <div class="lab-result-box">
          <strong>2️⃣ Program 1.1 圆周长 &amp; Lab 01 单利计算输出</strong>
          <pre class="code-snippet" style="margin-top:6px;">/* Program 1.1 Output (pi = 3.1416, r = ${r}) */
The circumference of the circle is ${circ.toFixed(6)}

/* Lab 01 Practice 3 Output (P=${P}, T=${T}, R=${R}%) */
I = P * T * R / 100 = ${interest.toFixed(2)}</pre>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 2 */
  function renderCh2Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 2 交互实验室：Lab 02 字符移位加密 (CODE ↔ IUJK)、ASCII 编码与整数除法截断演示器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            输入任意单词与移位量 $k$（Lab 02 默认对 <code>CODE</code> 执行 <code>+6</code> 加密为 <code>IUJK</code>），查看每个字符的十进制 ASCII 码变化，并测试 C 语言整数除法截断与浮点除法差异。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>明文单词 Word:</label>
            <input type="text" id="c_ch2_word" class="lab-input" style="width:120px;" value="CODE" maxlength="16" />
          </div>
          <div class="control-group">
            <label>ASCII 偏移量 Shift:</label>
            <input type="number" id="c_ch2_shift" class="lab-input" style="width:80px;" value="6" />
          </div>
          <div class="control-group">
            <label>算术测试 a / b:</label>
            <input type="number" id="c_ch2_a" class="lab-input" style="width:75px;" value="5" />
            <input type="number" id="c_ch2_b" class="lab-input" style="width:75px;" value="9" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh2Lab()">执行加密与类型测试 Run Lab</button>
        </div>
        <div class="lab-output" id="c_ch2_out"></div>
      </div>`;
  }

  function runCh2Lab() {
    const out = document.getElementById("c_ch2_out");
    if (!out) return;
    const word = (document.getElementById("c_ch2_word")?.value || "CODE").slice(0, 16);
    const shift = parseInt(document.getElementById("c_ch2_shift")?.value || "6", 10);
    const a = parseInt(document.getElementById("c_ch2_a")?.value || "5", 10);
    const b = Number(document.getElementById("c_ch2_b")?.value ?? "9");
    if (![a,b,shift].every(Number.isSafeInteger) || b === 0) {
      out.innerHTML = '<p>请输入有效整数；除数不能为 0，C 整数除零与取余属于未定义行为。</p>';
      return;
    }
    if ([...word].some(ch => ch.charCodeAt(0)>127 || ch.charCodeAt(0)+shift<0 || ch.charCodeAt(0)+shift>127)) {
      out.innerHTML = '<p>此演示限定 ASCII 字符，移位后的编码也须在 0–127 范围内。</p>';
      return;
    }

    const rows = Array.from(word).map((ch, idx) => {
      const code = ch.charCodeAt(0);
      const encCode = code + shift;
      const encCh = String.fromCharCode(encCode);
      return `<tr>
        <td><code>C${idx + 1}</code></td>
        <td><code>'${esc(ch)}'</code></td>
        <td><code>${code}</code></td>
        <td><code>C${idx + 1} += ${shift}</code> (${code} + (${shift}) = ${encCode})</td>
        <td><strong><code>'${esc(encCh)}'</code></strong></td>
      </tr>`;
    }).join("");

    const encWord = Array.from(word).map((c) => String.fromCharCode(c.charCodeAt(0) + shift)).join("");
    const intDiv = Math.trunc(a / b);
    const rem = a % b;
    const fltDiv = (a / b).toFixed(6);

    out.innerHTML = `
      <div class="lab-result-box">
        <strong>🔐 Lab 02 字符编码移位追踪：Before = <code>${esc(word)}</code> &rarr; After (<code>+${shift}</code>) = <code>${esc(encWord)}</code></strong>
        <table class="lab-table" style="width:100%;margin-top:8px;border-collapse:collapse;font-size:13px;">
          <thead><tr style="border-bottom:1px solid var(--border-color);text-align:left;">
            <th>变量</th><th>原字符 (%c)</th><th>原 ASCII (%d)</th><th>C 运算过程</th><th>加密后 (%c)</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="lab-result-box" style="margin-top:10px;">
        <strong>⚠️ 整数除法截断 vs 浮点除法 (Integer vs. Floating-Point Division)</strong>
        <p style="margin-top:6px;">
          • 整数除法 <code>${a} / ${b}</code> = <strong><code>${intDiv}</code></strong>（小数部分被直接截断丢弃！余数 <code>${a} % ${b} = ${rem}</code>）<br/>
          • 浮点除法 <code>${a}.0 / ${b}.0</code> = <strong><code>${fltDiv}</code></strong>（至少一个操作数为浮点型时保留小数精度）<br/>
          • 示例平台的典型大小（除 char=1 外不代表 C 标准保证）：<code>sizeof(char) = 1</code>, <code>sizeof(short) = 2</code>, <code>sizeof(int) = 4</code>, <code>sizeof(float) = 4</code>, <code>sizeof(double) = 8</code> bytes
        </p>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 3 */
  function renderCh3Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 3 交互实验室：前置/后置自增 (++n vs n++)、printf 域宽格式化与 Lab 03 海伦公式计算器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            实时模拟 <code>k = ++n</code> 与 <code>k = n++</code> 的执行时序差异，查看整数在十进制 (<code>%d</code>)、八进制 (<code>%#o</code>)、十六进制 (<code>%#x</code>) 下的格式化输出，以及海伦公式三角形面积。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>初始整数 n:</label>
            <input type="number" id="c_ch3_n" class="lab-input" style="width:80px;" value="25" />
          </div>
          <div class="control-group">
            <label>三角形三边 a, b, c:</label>
            <input type="number" id="c_ch3_a" class="lab-input" style="width:70px;" step="0.1" value="2.3" />
            <input type="number" id="c_ch3_b" class="lab-input" style="width:70px;" step="0.1" value="4.5" />
            <input type="number" id="c_ch3_c" class="lab-input" style="width:70px;" step="0.1" value="6.3" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh3Lab()">运行演算 Run Ch 3 Lab</button>
        </div>
        <div class="lab-output" id="c_ch3_out"></div>
      </div>`;
  }

  function runCh3Lab() {
    const out = document.getElementById("c_ch3_out");
    if (!out) return;
    const n = parseInt(document.getElementById("c_ch3_n")?.value || "25", 10);
    const a = parseFloat(document.getElementById("c_ch3_a")?.value || "2.3");
    const b = parseFloat(document.getElementById("c_ch3_b")?.value || "4.5");
    const c = parseFloat(document.getElementById("c_ch3_c")?.value || "6.3");

    const perim = a + b + c;
    const s = perim / 2.0;
    const rad = s * (s - a) * (s - b) * (s - c);
    const validTri = [a,b,c].every(Number.isFinite) && a > 0 && b > 0 && c > 0 && a+b>c && a+c>b && b+c>a && rad > 0;
    const area = validTri ? Math.sqrt(rad) : NaN;
    const unsignedN = n >>> 0;

    out.innerHTML = `
      <div class="lab-result-grid">
        <div class="lab-result-box">
          <strong>1️⃣ 前置 vs 后置自增 &amp; 进制修饰符 (n = ${n})</strong>
          <p style="margin-top:6px;">
            • <strong>Prefix <code>k = ++n;</code></strong>：先加 1 再取值 &rarr; <code>n = ${n + 1}, k = ${n + 1}</code><br/>
            • <strong>Postfix <code>k = n++;</code></strong>：先取原值再加 1 &rarr; <code>k = ${n}, n = ${n + 1}</code><br/>
            • <strong>进制格式化 (Program 3.15)</strong>：<code>%d</code> = <code>${n}</code> | <code>%#o</code> = <code>${unsignedN ? "0" + unsignedN.toString(8) : "0"}</code> | <code>%#x</code> = <code>${unsignedN ? "0x" + unsignedN.toString(16) : "0"}</code>
          </p>
        </div>
        <div class="lab-result-box">
          <strong>2️⃣ Lab 03 海伦公式 (Heron's Formula: a=${a}, b=${b}, c=${c})</strong>
          ${
            validTri
              ? `<pre class="code-snippet" style="margin-top:6px;">Perimeter of Triangle      = ${perim.toFixed(2)}
Semi Perimeter s=(a+b+c)/2 = ${s.toFixed(2)}
Area = sqrt(s(s-a)(s-b)(s-c)) = ${area.toFixed(2)}</pre>`
              : `<p style="color:#dc2626;margin-top:6px;">⚠️ 非法三角形边长（两边之和必须大于第三边，退化三角形面积为 0，部分非法边长还会使 <code>sqrt()</code> 参数为负数）！</p>`
          }
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 4 */
  function renderCh4Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 4 交互实验室：Lab 04 防御式 switch 计算器、穿透效应 (Fall-Through) 与闰年判定器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            测试 <code>switch (opselect)</code> 在保留或移除 <code>break</code> 时的执行流差异（穿透效应），验证除零防御检查，并测试 Project 2.1 闰年条件 <code>(y%4==0 &amp;&amp; y%100!=0) || (y%400==0)</code>。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>fnum, snum:</label>
            <input type="number" id="c_ch4_f" class="lab-input" style="width:75px;" value="12" />
            <input type="number" id="c_ch4_s" class="lab-input" style="width:75px;" value="0" />
          </div>
          <div class="control-group">
            <label>opselect:</label>
            <select id="c_ch4_op" class="lab-select">
              <option value="1">case 1: Addition (+)</option>
              <option value="2">case 2: Multiplication (*)</option>
              <option value="3" selected>case 3: Division (/)</option>
            </select>
          </div>
          <div class="control-group">
            <label>测试年份 Year:</label>
            <input type="number" id="c_ch4_yr" class="lab-input" style="width:90px;" value="2024" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh4Lab()">运行分支测试 Run Selection Lab</button>
        </div>
        <div class="lab-output" id="c_ch4_out"></div>
      </div>`;
  }

  function runCh4Lab() {
    const out = document.getElementById("c_ch4_out");
    if (!out) return;
    const f = parseFloat(document.getElementById("c_ch4_f")?.value || "12");
    const s = parseFloat(document.getElementById("c_ch4_s")?.value || "0");
    const op = parseInt(document.getElementById("c_ch4_op")?.value || "3", 10);
    const yr = parseInt(document.getElementById("c_ch4_yr")?.value || "2024", 10);

    let msgWithBreak = "";
    if (op === 1) msgWithBreak = `The sum of the numbers entered is ${(f + s).toFixed(3)}`;
    else if (op === 2) msgWithBreak = `The product of the numbers entered is ${(f * s).toFixed(3)}`;
    else if (op === 3) {
      msgWithBreak = s === 0 ? "🛡️ [Defensive Check Triggered] Error: snum == 0! Division by zero prevented." : `The first number divided by the second is ${(f / s).toFixed(3)}`;
    }

    const cond1 = yr % 4 === 0 && yr % 100 !== 0;
    const cond2 = yr % 400 === 0;
    const isLeap = cond1 || cond2;

    out.innerHTML = `
      <div class="lab-result-grid">
        <div class="lab-result-box">
          <strong>1️⃣ Lab 04 <code>switch (opselect = ${op})</code> 含防御式编程结果</strong>
          <p style="margin-top:6px;">${msgWithBreak}</p>
          <p style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">
            💡 若漏写 <code>break;</code>，当 <code>opselect = 1</code> 时会连续穿透执行 <code>case 1</code> &rarr; <code>case 2</code> &rarr; <code>case 3</code>！
          </p>
        </div>
        <div class="lab-result-box">
          <strong>2️⃣ Project 2.1 闰年短路逻辑求值 (Year = ${yr})</strong>
          <p style="margin-top:6px;">
            • <code>(${yr} % 4 == 0 &amp;&amp; ${yr} % 100 != 0)</code> &rarr; <code>${cond1 ? "1 (True)" : "0 (False)"}</code><br/>
            • <code>(${yr} % 400 == 0)</code> &rarr; <code>${cond2 ? "1 (True)" : "0 (False)"}</code><br/>
            • 最终结论：<strong>${yr} ${isLeap ? "是闰年 (Leap Year ✅)" : "是平年 (Not a Leap Year ❌)"}</strong>
          </p>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 5 */
  function renderCh5Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 5 交互实验室：嵌套循环数字金字塔 (Project 2.3) 与九九乘法表生成器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            动态调整层数 $n$ 与图形模式，实时生成 Mini Project 2.3 的三种嵌套循环图案，并展示外层循环 <code>i</code> 与内层循环 <code>j</code> 的总迭代次数。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>选择图案 Pattern:</label>
            <select id="c_ch5_pat" class="lab-select" onchange="window.APP_LABS.runCh5Lab()">
              <option value="pyramid">Pattern 3: Centered Palindrome Pyramid (金字塔)</option>
              <option value="triangle">Pattern 1: Right Triangle (正立直角三角形)</option>
              <option value="inverted">Pattern 2: Inverted Triangle (倒立三角形)</option>
              <option value="mul">Project 2.2: n×n Multiplication Table (乘法表)</option>
            </select>
          </div>
          <div class="control-group">
            <label>高度/阶数 n (1–9):</label>
            <input type="number" id="c_ch5_n" class="lab-input" style="width:75px;" min="1" max="9" value="5" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh5Lab()">生成循环图案 Generate</button>
        </div>
        <div class="lab-output" id="c_ch5_out"></div>
      </div>`;
  }

  function runCh5Lab() {
    const out = document.getElementById("c_ch5_out");
    if (!out) return;
    const pat = document.getElementById("c_ch5_pat")?.value || "pyramid";
    const n = Math.max(1, Math.min(9, parseInt(document.getElementById("c_ch5_n")?.value || "5", 10)));
    let lines = [];
    let totalPrints = 0;

    if (pat === "triangle") {
      for (let i = 1; i <= n; i++) {
        let row = "";
        for (let j = 1; j <= i; j++) { row += j + " "; totalPrints++; }
        lines.push(row);
      }
    } else if (pat === "inverted") {
      for (let i = n; i >= 1; i--) {
        let row = "";
        for (let j = 1; j <= i; j++) { row += j + " "; totalPrints++; }
        lines.push(row);
      }
    } else if (pat === "pyramid") {
      for (let i = 1; i <= n; i++) {
        let row = "  ".repeat(n - i);
        for (let j = 1; j <= i; j++) { row += j + " "; totalPrints++; }
        for (let j = i - 1; j >= 1; j--) { row += j + " "; totalPrints++; }
        lines.push(row);
      }
    } else {
      for (let i = 1; i <= n; i++) {
        let row = "";
        for (let j = 1; j <= n; j++) {
          row += String(i * j).padStart(4, " ");
          totalPrints++;
        }
        lines.push(row);
      }
    }

    out.innerHTML = `
      <div class="lab-result-box">
        <strong>🔁 嵌套循环输出预览（外层循环执行 ${n} 次，内层数字打印共 ${totalPrints} 次）：</strong>
        <pre class="code-snippet" style="margin-top:8px;font-family:monospace;line-height:1.5;">${esc(lines.join("\n"))}</pre>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 6 */
  function renderCh6Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 6 交互实验室：Lab 06 字符流遇 'x' 截断器 (getchar/putchar) 与 rand() 区间缩放模拟器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            模拟 Lab 06 More Practice 1：使用 <code>getchar()</code> 和 <code>putchar()</code> 逐字符读取输入流，一旦检测到字符 <code>'x'</code> 立即停止输出；并演示 <code>a + rand() % (b - a + 1)</code> 的区间随机数缩放。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>输入字符串 Input Stream:</label>
            <input type="text" id="c_ch6_str" class="lab-input" style="min-width:220px;" value="abcd1234efgh_x_wxyz" />
          </div>
          <div class="control-group">
            <label>随机数区间 [a, b]:</label>
            <input type="number" id="c_ch6_a" class="lab-input" style="width:70px;" value="1" />
            <input type="number" id="c_ch6_b" class="lab-input" style="width:75px;" value="100" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh6Lab()">运行流过滤与随机采样 Run</button>
        </div>
        <div class="lab-output" id="c_ch6_out"></div>
      </div>`;
  }

  function runCh6Lab() {
    const out = document.getElementById("c_ch6_out");
    if (!out) return;
    const s = document.getElementById("c_ch6_str")?.value || "";
    const a = parseInt(document.getElementById("c_ch6_a")?.value || "1", 10);
    const b = parseInt(document.getElementById("c_ch6_b")?.value || "100", 10);
    const lo = Math.min(a, b), hi = Math.max(a, b);

    const idx = s.indexOf("x");
    const printed = idx >= 0 ? s.slice(0, idx) : s;
    const samples = Array.from({ length: 6 }, () => lo + Math.floor(Math.random() * (hi - lo + 1)));

    out.innerHTML = `
      <div class="lab-result-grid">
        <div class="lab-result-box">
          <strong>1️⃣ Lab 06 <code>getchar() / putchar()</code> 遇 <code>'x'</code> 停止追踪</strong>
          <p style="margin-top:6px;">
            • 输入流：<code>"${esc(s)}"</code><br/>
            • ${idx >= 0 ? `在下标 <code>${idx}</code> 处检测到哨兵字符 <code>'x'</code>，立即触发 <code>break;</code>` : `未检测到 <code>'x'</code>，完整输出整行`}<br/>
            • 终端最终输出：<strong><code>"${esc(printed)}"</code></strong>
          </p>
        </div>
        <div class="lab-result-box">
          <strong>2️⃣ 区间随机数公式：<code>${lo} + rand() % (${hi} - ${lo} + 1)</code></strong>
          <p style="margin-top:6px;">
            • 连续调用 6 次采样结果：<code>[${samples.join(", ")}]</code><br/>
            • <code>squareFun(${samples[0]})</code> 返回值：<strong><code>${samples[0] * samples[0]}</code></strong>
          </p>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 7 */
  function renderCh7Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 7 交互实验室：Lab 07 指针传参多值返回 (time &amp; yrCalc) 与递归调用栈追踪器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            实时运行 Lab 07 Title 7-2 的 <code>time(seconds, &amp;hrs, &amp;mns, &amp;scs)</code>、More Practice 2 的 <code>yrCalc(days, &amp;y, &amp;m, &amp;d)</code>，以及递归求和 <code>sum(n)</code> / 阶乘 <code>factorial(n)</code> 的压栈与回溯过程。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>总秒数 Seconds (7-2):</label>
            <input type="number" id="c_ch7_sec" class="lab-input" style="width:100px;" value="36110" />
          </div>
          <div class="control-group">
            <label>自 1900/1/1 天数 Days:</label>
            <input type="number" id="c_ch7_days" class="lab-input" style="width:100px;" value="45045" />
          </div>
          <div class="control-group">
            <label>递归参数 n (1–10):</label>
            <input type="number" id="c_ch7_n" class="lab-input" style="width:70px;" min="1" max="10" value="5" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh7Lab()">追踪指针传参与递归栈 Run</button>
        </div>
        <div class="lab-output" id="c_ch7_out"></div>
      </div>`;
  }

  function runCh7Lab() {
    const out = document.getElementById("c_ch7_out");
    if (!out) return;
    const secs = Math.max(0, parseInt(document.getElementById("c_ch7_sec")?.value || "36110", 10));
    const days = Math.max(0, parseInt(document.getElementById("c_ch7_days")?.value || "45045", 10));
    const n = Math.max(1, Math.min(10, parseInt(document.getElementById("c_ch7_n")?.value || "5", 10)));

    const hrs = Math.floor(secs / 3600);
    const mns = Math.floor((secs - hrs * 3600) / 60);
    const scs = secs - hrs * 3600 - mns * 60;

    const yr = 1900 + Math.floor(days / 360);
    const rem = days % 360;
    const mo = 1 + Math.floor(rem / 30);
    const dy = 1 + (rem % 30);

    let trace = [];
    for (let k = n; k >= 1; k--) {
      trace.push(k === 1 ? `sum(1) -> returns 1 [Base Case]` : `sum(${k}) = ${k} + sum(${k - 1})`);
    }
    const sumVal = (n * (n + 1)) / 2;

    out.innerHTML = `
      <div class="lab-result-grid">
        <div class="lab-result-box">
          <strong>1️⃣ 按地址传参 (Pass by Address: copied pointer value) 访问调用方变量</strong>
          <p style="margin-top:6px;">
            • <strong>Title 7-2 <code>time(${secs}, &amp;hrs, &amp;mns, &amp;scs)</code></strong>：<br/>
              <code>*hours = ${hrs}</code>, <code>*min = ${mns}</code>, <code>*sec = ${scs}</code><br/>
            • <strong>Practice 2 <code>yrCalc(${days}, &amp;year, &amp;month, &amp;day)</code></strong>：<br/>
              <code>*year = ${yr}</code>, <code>*month = ${mo}</code>, <code>*day = ${dy}</code> (360d/yr, 30d/mo)
          </p>
        </div>
        <div class="lab-result-box">
          <strong>2️⃣ Practice 1 递归展开栈 <code>sum(${n}) = ${sumVal}</code></strong>
          <pre class="code-snippet" style="margin-top:6px;">${esc(trace.join("\n"))}</pre>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 8 */
  function renderCh8Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 8 交互实验室：Lab 08 正逆序二维数组 B[N][2] 映射器与 Project 3.1 数组统计/中位数演算</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            输入一组整数构成一维数组 <code>A[]</code>，实时生成 Lab 08 More Practice 的正逆序二维数组 <code>B[i][0] = A[i], B[i][1] = A[N-1-i]</code>，并计算均值、最值、排序结果与中位数（Median）。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>一维数组 A[] 元素（逗号或空格分隔）:</label>
            <input type="text" id="c_ch8_arr" class="lab-input" style="min-width:260px;" value="0, 1, 2, 3, 4, 5, 6, 7, 8, 9" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh8Lab()">运行数组映射与统计 Run Array Lab</button>
        </div>
        <div class="lab-output" id="c_ch8_out"></div>
      </div>`;
  }

  function runCh8Lab() {
    const out = document.getElementById("c_ch8_out");
    if (!out) return;
    const raw = document.getElementById("c_ch8_arr")?.value || "0, 1, 2, 3, 4";
    const nums = raw.split(/[\s,]+/).map((x) => parseInt(x, 10)).filter((x) => !Number.isNaN(x));
    if (!nums.length) {
      out.innerHTML = `<div class="lab-result-box">请输入至少 1 个有效整数。</div>`;
      return;
    }
    const n = nums.length;
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = (sum / n).toFixed(2);
    const sorted = [...nums].sort((a, b) => a - b);
    const min = sorted[0], max = sorted[n - 1];
    const median = n % 2 === 1 ? sorted[Math.floor(n / 2)] : ((sorted[n / 2 - 1] + sorted[n / 2]) / 2.0).toFixed(2);
    const bRows = nums.map((v, i) => `  { ${String(v).padStart(2, " ")}, ${String(nums[n - 1 - i]).padStart(2, " ")} } /* B[${i}][0]=A[${i}], B[${i}][1]=A[${n - 1 - i}] */`).join("\n");

    out.innerHTML = `
      <div class="lab-result-grid">
        <div class="lab-result-box">
          <strong>1️⃣ Lab 08 二维数组正逆序映射 <code>B[${n}][2]</code></strong>
          <pre class="code-snippet" style="margin-top:6px;">B[${n}][2] = {
${esc(bRows)}
};</pre>
        </div>
        <div class="lab-result-box">
          <strong>2️⃣ Project 3.1 数组统计与中位数 (n = ${n})</strong>
          <p style="margin-top:6px;">
            • <strong>Sum</strong> = <code>${sum}</code> | <strong>Mean</strong> = <code>${mean}</code><br/>
            • <strong>Min</strong> = <code>${min}</code> | <strong>Max</strong> = <code>${max}</code><br/>
            • <strong>Sorted</strong>: <code>[${sorted.join(", ")}]</code><br/>
            • <strong>Median (中位数)</strong> = <strong><code>${median}</code></strong>
          </p>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 9 */
  function renderCh9Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 9 交互实验室：C 字符串尾零 '\\0' 内存盒、Lab 09 字符频次与回文/凯撒密码检验器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            可视化字符串在内存中的每个字节及隐式结尾空字符 <code>'\\0'</code>（对比 <code>strlen(s)</code> 与 <code>sizeof(s)</code>），统计指定字符频次（Lab 09），并检验是否为回文串（Project 3.2）。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>输入字符串 s[]:</label>
            <input type="text" id="c_ch9_str" class="lab-input" style="min-width:190px;" value="Racecar" maxlength="24" />
          </div>
          <div class="control-group">
            <label>查找字符 ch (Lab 09):</label>
            <input type="text" id="c_ch9_ch" class="lab-input" style="width:55px;" value="r" maxlength="1" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh9Lab()">剖析字符串内存 Inspect String</button>
        </div>
        <div class="lab-output" id="c_ch9_out"></div>
      </div>`;
  }

  function runCh9Lab() {
    const out = document.getElementById("c_ch9_out");
    if (!out) return;
    const s = document.getElementById("c_ch9_str")?.value || "";
    const ch = (document.getElementById("c_ch9_ch")?.value || "a")[0] || "a";

    if ([...s,ch].some(c => c.charCodeAt(0)>127)) {
      out.innerHTML = '<p>此内存演示限定单字节 ASCII；中文等字符的字节数取决于编码，不能按 JavaScript 字符数计算 sizeof 或 strlen。</p>';
      return;
    }
    const cells = [...Array.from(s), "\\0"].map((c, i) => {
      const isNull = c === "\\0";
      return `<div style="display:inline-block;border:1px solid var(--border-color);border-radius:6px;padding:6px 10px;margin:3px;text-align:center;background:${isNull ? "rgba(239,68,68,0.12)" : "var(--bg-secondary)"};">
        <div style="font-size:11px;color:var(--text-muted);">s[${i}]</div>
        <div style="font-weight:700;font-family:monospace;">'${esc(c)}'</div>
        <div style="font-size:11px;color:var(--text-secondary);">${isNull ? "0" : c.charCodeAt(0)}</div>
      </div>`;
    }).join("");

    const freqExact = Array.from(s).filter((c) => c === ch).length;
    const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
    const isPal = clean.length > 0 && clean === Array.from(clean).reverse().join("");

    out.innerHTML = `
      <div class="lab-result-box">
        <strong>🧵 字符数组内存布局（含自动追加的结尾标志 <code>'\\0'</code>, ASCII 0）：</strong>
        <div style="margin-top:8px;">${cells}</div>
        <p style="margin-top:8px;">
          • <code>strlen(s)</code> = <strong><code>${s.length}</code></strong>（不计 <code>'\\0'</code>） | 声明 <code>char s[] = "...";</code> 后，<code>sizeof(s)</code> 对应的数组容量 = <strong><code>${s.length + 1}</code></strong> bytes（包含 <code>'\\0'</code>）<br/>
          • <strong>Lab 09 字符频次</strong>：字符 <code>'${esc(ch)}'</code> 在串中出现了 <strong><code>${freqExact}</code></strong> 次<br/>
          • <strong>Project 3.2 回文检测</strong>：忽略大小写及非字母数字字符后 <strong>${isPal ? "是回文串 (Palindrome ✅)" : "不是回文串 (Not a Palindrome ❌)"}</strong>
        </p>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 10 */
  function renderCh10Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 10 交互实验室：Lab 10 学生成绩文件加密器与 fseek 随机访问文件指针模拟器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            模拟 Lab 10 More Practice 1：将输入的学生原始成绩通过加密公式 $\\text{markEncrypted} = 2\\cdot\\text{pow}(\\text{mark}, 2) + 7\\cdot\\text{mark} + 3$ 转换并生成文件记录行。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>学号 ID / 姓名 Name / 原始成绩 Mark:</label>
            <input type="number" id="c_ch10_id" class="lab-input" style="width:70px;" value="1" />
            <input type="text" id="c_ch10_name" class="lab-input" style="width:90px;" value="s001" />
            <input type="number" id="c_ch10_mark" class="lab-input" style="width:85px;" value="30" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh10Lab()">生成加密文件记录 Encrypt &amp; Write</button>
        </div>
        <div class="lab-output" id="c_ch10_out"></div>
      </div>`;
  }

  function runCh10Lab() {
    const out = document.getElementById("c_ch10_out");
    if (!out) return;
    const id = parseInt(document.getElementById("c_ch10_id")?.value || "1", 10);
    const name = document.getElementById("c_ch10_name")?.value || "s001";
    const mark = parseFloat(document.getElementById("c_ch10_mark")?.value || "30");
    const enc1 = 2 * mark * mark + 7 * mark + 3;
    const enc2 = 2 * mark * mark + 3 * mark - 4;

    out.innerHTML = `
      <div class="lab-result-box">
        <strong>📁 Lab 10 文件追加写入预览 (<code>fopen("file_Lab_10_Solutions_Ex_01.txt", "a")</code>)：</strong>
        <pre class="code-snippet" style="margin-top:8px;">/* Equation 1 (Page 4 screenshot: 2*pow(mark, 2) + 7*mark + 3) */
ID: ${id} Name: ${esc(name)} Mark = ${enc1.toFixed(6)}

/* Equation 2 (Page 3 text example: 2*mark^2 + 3*mark - 4) */
ID: ${id} Name: ${esc(name)} Mark = ${enc2.toFixed(6)}</pre>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 11 */
  function renderCh11Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 11 交互实验室：指针算术步长缩放 *(p + i) 与 Lab 11 指针最小值扫描器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            直观展示当指针 <code>s = &amp;a[0]</code> 执行 <code>s++</code> 时，内存地址如何按 <code>sizeof(type)</code> 字节跨越，并同步追踪 Lab 11 Title 11-1 的最小值查找过程。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>数据类型 Type:</label>
            <select id="c_ch11_type" class="lab-select" onchange="window.APP_LABS.runCh11Lab()">
              <option value="4" selected>int (sizeof = 4 bytes)</option>
              <option value="8">double (sizeof = 8 bytes)</option>
              <option value="2">short (sizeof = 2 bytes)</option>
              <option value="1">char (sizeof = 1 byte)</option>
            </select>
          </div>
          <div class="control-group">
            <label>数组元素 a[5]:</label>
            <input type="text" id="c_ch11_arr" class="lab-input" style="min-width:190px;" value="23, 45, 12, 56, 22" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh11Lab()">运行指针追踪 Run Pointer Walk</button>
        </div>
        <div class="lab-output" id="c_ch11_out"></div>
      </div>`;
  }

  function runCh11Lab() {
    const out = document.getElementById("c_ch11_out");
    if (!out) return;
    const stride = parseInt(document.getElementById("c_ch11_type")?.value || "4", 10);
    const raw = document.getElementById("c_ch11_arr")?.value || "23, 45, 12, 56, 22";
    const arr = raw.split(/[\s,]+/).map((x) => parseInt(x, 10)).filter((x) => !Number.isNaN(x));
    if (!arr.length) return;

    const baseAddr = 0x7ffd40;
    let small = arr[0];
    const rows = arr.map((v, i) => {
      if (v < small) small = v;
      const addr = "0x" + (baseAddr + i * stride).toString(16).toUpperCase();
      return `<tr>
        <td><code>i = ${i}</code></td>
        <td><code>s = &amp;a[${i}]</code> (${addr})</td>
        <td><code>*s = *(a + ${i}) = ${v}</code></td>
        <td><strong><code>small = ${small}</code></strong></td>
      </tr>`;
    }).join("");

    out.innerHTML = `
      <div class="lab-result-box">
        <strong>🎯 指针步进追踪（基地址 <code>&amp;a[0] = 0x7FFD40</code>，每次 <code>s++</code> 地址增加 <code>${stride}</code> 字节）：</strong>
        <table class="lab-table" style="width:100%;margin-top:8px;border-collapse:collapse;font-size:13px;">
          <thead><tr style="border-bottom:1px solid var(--border-color);text-align:left;">
            <th>步数</th><th>指针地址 (s)</th><th>解引用值 (*s)</th><th>当前最小值 (small)</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p style="margin-top:8px;">✅ Lab 11 最终输出：<strong><code>Smallest Element : ${small}</code></strong></p>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 12 */
  function renderCh12Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 12 交互实验室：结构体 (struct) vs 共用体 (union) 内存布局与指针箭头 -> 演练</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对比结构体（各成员拥有独立内存偏移）与共用体（所有成员共享同一块起始内存）的字节大小，并演示 <code>union Number { int i; char c; }</code> 的底层字节重解释。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>赋值给 union Number n.i (0–127):</label>
            <input type="number" id="c_ch12_val" class="lab-input" style="width:90px;" value="65" min="32" max="126" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh12Lab()">对比 struct 与 union 内存</button>
        </div>
        <div class="lab-output" id="c_ch12_out"></div>
      </div>`;
  }

  function runCh12Lab() {
    const out = document.getElementById("c_ch12_out");
    if (!out) return;
    const v = parseInt(document.getElementById("c_ch12_val")?.value || "65", 10);
    const ch = v >= 32 && v <= 126 ? String.fromCharCode(v) : "?";

    out.innerHTML = `
      <div class="lab-result-grid">
        <div class="lab-result-box">
          <strong>1️⃣ <code>struct</code> vs <code>union</code> 内存占用对比（假设 char=1、int=4、double=8 字节，小端 ASCII，double 按 8 字节对齐）</strong>
          <p style="margin-top:6px;">
            • <code>struct { int i; double d; char c; }</code>：各字段独立存放，总大小 &ge; <code>4 + 8 + 1 = 13</code> bytes（假设 double 按 8 字节对齐时为 <strong>24 bytes</strong>）<br/>
            • <code>union { int i; double d; char c; }</code>：所有字段从偏移 0 共享同一块内存，总大小至少容纳最大成员；在本示例 ABI 下为 <strong>8 bytes</strong>。
          </p>
        </div>
        <div class="lab-result-box">
          <strong>2️⃣ 共用体字节重解释 (<code>n.i = ${v}</code>)</strong>
          <pre class="code-snippet" style="margin-top:6px;">union Number n;
n.i = ${v};
printf("As int : %d\\n", n.i); /* ${v} */
printf("As char: %c\\n", n.c); /* '${esc(ch)}' (lowest byte interpreted as ASCII) */</pre>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 13 */
  const ch13State = {
    stack: [30, 20, 10],
    queue: [10, 20, 30]
  };

  function renderCh13Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 13 交互实验室：Lab 13 动态单链表栈 (Stack LIFO) 与队列 (Queue FIFO) 可视化沙盒</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            亲手点击按钮执行 <code>push</code> / <code>pop</code>（栈顶头插/头删）与 <code>enqueue</code> / <code>dequeue</code>（队尾入队/队头出队），实时观察链表结点指针 <code>top</code>、<code>front</code>、<code>rear</code> 与 <code>NULL</code> 的动态变化！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>新结点值 Value:</label>
            <input type="number" id="c_ch13_val" class="lab-input" style="width:85px;" value="40" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.ch13Action('push')">Stack Push</button>
          <button class="lab-btn" onclick="window.APP_LABS.ch13Action('pop')">Stack Pop</button>
          <button class="lab-btn" onclick="window.APP_LABS.ch13Action('enq')">Queue Enqueue</button>
          <button class="lab-btn" onclick="window.APP_LABS.ch13Action('deq')">Queue Dequeue</button>
        </div>
        <div class="lab-output" id="c_ch13_out"></div>
      </div>`;
  }

  function ch13Action(act) {
    const v = parseInt(document.getElementById("c_ch13_val")?.value || "40", 10);
    if (act === "push") ch13State.stack.unshift(v);
    else if (act === "pop" && ch13State.stack.length) ch13State.stack.shift();
    else if (act === "enq") ch13State.queue.push(v);
    else if (act === "deq" && ch13State.queue.length) ch13State.queue.shift();
    runCh13Lab();
  }

  function runCh13Lab() {
    const out = document.getElementById("c_ch13_out");
    if (!out) return;
    const sChain = ch13State.stack.length
      ? `top &rarr; ` + ch13State.stack.map((x) => `[${x} | •]`).join(" &rarr; ") + " &rarr; NULL"
      : "top &rarr; NULL (Empty Stack)";
    const qChain = ch13State.queue.length
      ? `front &rarr; ` + ch13State.queue.map((x) => `[${x} | •]`).join(" &rarr; ") + " &larr; rear (next = NULL)"
      : "front = rear = NULL (Empty Queue)";

    out.innerHTML = `
      <div class="lab-result-box">
        <strong>⛓️ 1. 链式栈 (Linked Stack, LIFO — Title 13-5)：</strong>
        <div style="margin:6px 0 12px;font-family:monospace;font-size:14px;color:var(--brand-primary);">${sChain}</div>
        <strong>⛓️ 2. 链式队列 (Linked Queue, FIFO — Title 13-4)：</strong>
        <div style="margin-top:6px;font-family:monospace;font-size:14px;color:var(--accent-emerald);">${qChain}</div>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 14 */
  function renderCh14Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 14 交互实验室：Lab 14 六大位运算符逐位演算器 (a &amp; b, a | b, a ^ b, ~a, &lt;&lt;, &gt;&gt;) 与宏展开检测</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            默认加载 Lab 14 Title 14-2 的 <code>a = 60 (0011 1100)</code> 与 <code>b = 13 (0000 1101)</code>，实时计算全部 6 种位运算的二进制位模式与十进制结果，并对比带参宏括号陷阱。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>操作数 a (0–255):</label>
            <input type="number" id="c_ch14_a" class="lab-input" style="width:80px;" value="60" min="0" max="255" />
          </div>
          <div class="control-group">
            <label>操作数 b (0–255):</label>
            <input type="number" id="c_ch14_b" class="lab-input" style="width:80px;" value="13" min="0" max="255" />
          </div>
          <div class="control-group">
            <label>位移量 k:</label>
            <input type="number" id="c_ch14_k" class="lab-input" style="width:65px;" value="2" min="1" max="7" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh14Lab()">执行位运算 Compute Bits</button>
        </div>
        <div class="lab-output" id="c_ch14_out"></div>
      </div>`;
  }

  function toBin8(x) {
    const s = ((x >>> 0) & 0xff).toString(2).padStart(8, "0");
    return s.slice(0, 4) + " " + s.slice(4);
  }

  function runCh14Lab() {
    const out = document.getElementById("c_ch14_out");
    if (!out) return;
    const a = Number(document.getElementById("c_ch14_a")?.value ?? "60");
    const b = Number(document.getElementById("c_ch14_b")?.value ?? "13");
    const k = Number(document.getElementById("c_ch14_k")?.value ?? "2");

    if (![a,b,k].every(Number.isSafeInteger) || a < 0 || a > 255 || b < 0 || b > 255 || k < 0 || k > 7) {
      out.innerHTML = '<p>此演示使用 32 位有符号补码整数；a、b 须为 0–255 的整数，位移量须为 0–7。</p>';
      return;
    }
    out.innerHTML = `
      <div class="lab-result-box">
        <strong>⚙️ Lab 14 Title 14-2 位运算对照表（32 位有符号补码；二进制栏仅显示低 8 位）(a = ${a} = <code>${toBin8(a)}</code>, b = ${b} = <code>${toBin8(b)}</code>)：</strong>
        <pre class="code-snippet" style="margin-top:8px;">a &amp; b   = ${toBin8(a & b)}  -&gt; Decimal: ${a & b}
a | b   = ${toBin8(a | b)}  -&gt; Decimal: ${a | b}
a ^ b   = ${toBin8(a ^ b)}  -&gt; Decimal: ${a ^ b}
~a      = ${toBin8(~a)}  -&gt; Signed int: ${~a} (Two's complement -(a+1))
a &lt;&lt; ${k}  = ${toBin8(a << k)}  -&gt; Decimal: ${a << k}
a &gt;&gt; ${k}  = ${toBin8(a >> k)}  -&gt; Decimal: ${a >> k}</pre>
      </div>`;
  }

  /* ------------------------------------------------------------------ Ch 15 */
  function renderCh15Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 15 交互实验室：从 C 过程式编程到 C++ 类与多态 (Procedural C vs. Object-Oriented C++) 对照器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            一键切换对比同一功能在 ANSI C 与 C++ 中的标准代码实现（标准 I/O、结构体/类封装、动态内存与虚函数多态）。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>选择对比主题 Feature:</label>
            <select id="c_ch15_feat" class="lab-select" onchange="window.APP_LABS.runCh15Lab()">
              <option value="io">1. Console I/O: printf/scanf vs. std::cout/std::cin</option>
              <option value="class">2. Data Encapsulation: C struct + functions vs. C++ class</option>
              <option value="poly">3. Polymorphism: Function Pointers vs. virtual override</option>
            </select>
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh15Lab()">切换代码对比 Compare</button>
        </div>
        <div class="lab-output" id="c_ch15_out"></div>
      </div>`;
  }

  function runCh15Lab() {
    const out = document.getElementById("c_ch15_out");
    if (!out) return;
    const feat = document.getElementById("c_ch15_feat")?.value || "io";
    const pairs = {
      io: {
        c: `#include <stdio.h>\nint main(void) {\n    int x;\n    printf("Enter x: ");\n    scanf("%d", &x);\n    printf("x = %d\\n", x);\n    return 0;\n}`,
        cpp: `#include <iostream>\nint main() {\n    int x;\n    std::cout << "Enter x: ";\n    std::cin >> x; // Type-safe, no format specifier or & needed!\n    std::cout << "x = " << x << std::endl;\n    return 0;\n}`
      },
      class: {
        c: `typedef struct { double r; } Circle;\ndouble circleArea(const Circle *c) {\n    return 3.14159 * c->r * c->r;\n}`,
        cpp: `class Circle {\nprivate:\n    double r; // Encapsulated private state\npublic:\n    Circle(double r_) : r(r_) {}\n    double area() const { return 3.14159 * r * r; }\n};`
      },
      poly: {
        c: `/* C requires manual function pointers in a struct */\ntypedef struct Shape {\n    double (*area)(const struct Shape *);\n} Shape;`,
        cpp: `class Shape {\npublic:\n    virtual double area() const = 0; // Pure virtual\n    virtual ~Shape() {}\n};\nclass Circle : public Shape {\n    double r;\npublic:\n    Circle(double r_) : r(r_) {}\n    double area() const override { return 3.14159 * r * r; }\n};`
      }
    };
    const p = pairs[feat] || pairs.io;
    out.innerHTML = `
      <div class="lab-result-grid">
        <div class="lab-result-box">
          <strong>🟦 ANSI C 实现</strong>
          <pre class="code-snippet" style="margin-top:6px;">${esc(p.c)}</pre>
        </div>
        <div class="lab-result-box">
          <strong>🟪 C++ (OOP) 实现</strong>
          <pre class="code-snippet" style="margin-top:6px;">${esc(p.cpp)}</pre>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ Registry */
  const RENDERERS = {
    ch1: renderCh1Lab,
    ch2: renderCh2Lab,
    ch3: renderCh3Lab,
    ch4: renderCh4Lab,
    ch5: renderCh5Lab,
    ch6: renderCh6Lab,
    ch7: renderCh7Lab,
    ch8: renderCh8Lab,
    ch9: renderCh9Lab,
    ch10: renderCh10Lab,
    ch11: renderCh11Lab,
    ch12: renderCh12Lab,
    ch13: renderCh13Lab,
    ch14: renderCh14Lab,
    ch15: renderCh15Lab
  };

  const RUNNERS = {
    ch1: runCh1Lab,
    ch2: runCh2Lab,
    ch3: runCh3Lab,
    ch4: runCh4Lab,
    ch5: runCh5Lab,
    ch6: runCh6Lab,
    ch7: runCh7Lab,
    ch8: runCh8Lab,
    ch9: runCh9Lab,
    ch10: runCh10Lab,
    ch11: runCh11Lab,
    ch12: runCh12Lab,
    ch13: runCh13Lab,
    ch14: runCh14Lab,
    ch15: runCh15Lab
  };

  CourseHub.registerLabs("c-lang", {
    renderLabForChapter(chKey) {
      return RENDERERS[chKey] ? RENDERERS[chKey]() : "";
    },
    renderAllLabsView() {
      return `
        <div class="hero-banner" style="margin-bottom:20px;">
          <div class="hero-badge-row">
            <span class="hero-tag">15 大交互式 C 语言实验沙盒</span>
            <span class="hero-tag exam-weight">覆盖 Ch 1–15 核心算法、内存布局与指针/位运算</span>
          </div>
          <h2>🧪 C 语言内存、指针与算法交互实验室汇总 · Interactive C Sandbox</h2>
          <p class="hero-sub">涵盖字符编码移位加密、整数除法截断、海伦公式、嵌套循环图案、指针步长缩放、单链表栈/队列动态演示与位运算逐位计算。</p>
        </div>
        ${Object.keys(RENDERERS).map((k) => RENDERERS[k]()).join("\n")}
      `;
    },
    initActiveLabs(view) {
      if (view === "labs") {
        Object.keys(RUNNERS).forEach((k) => RUNNERS[k]());
      } else if (RUNNERS[view]) {
        RUNNERS[view]();
      }
    },
    runCh1Lab,
    runCh2Lab,
    runCh3Lab,
    runCh4Lab,
    runCh5Lab,
    runCh6Lab,
    runCh7Lab,
    runCh8Lab,
    runCh9Lab,
    runCh10Lab,
    runCh11Lab,
    runCh12Lab,
    runCh13Lab,
    ch13Action,
    runCh14Lab,
    runCh15Lab
  });
})();

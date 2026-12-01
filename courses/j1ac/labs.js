/* Course: j1ac | Interactive labs (one per chapter).
 * Contract: CourseHub.registerLabs(courseId, { renderLabForChapter(key), renderAllLabsView(), initActiveLabs(view) })
 * Inline onclick handlers may call window.APP_LABS.<fn>() — the engine points it at the active course's labs.
 */
// ============================================================================
// INTERACTIVE MATH LABS FOR CHAPTERS 1 - 6
// ============================================================================
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isSafeInt = Number.isSafeInteger;
  function isPrime(value) {
    if (!isSafeInt(value) || value < 2) return false;
    for (let d = 2; d * d <= value; d++) if (value % d === 0) return false;
    return true;
  }

  function gcdExt(a, b) {
    let x0 = 1, y0 = 0, x1 = 0, y1 = 1;
    let aa = Math.abs(a), bb = Math.abs(b);
    const steps = [];
    while (bb !== 0) {
      const q = Math.floor(aa / bb);
      const r = aa % bb;
      steps.push({ a: aa, b: bb, q, r });
      const nx = x0 - q * x1;
      const ny = y0 - q * y1;
      aa = bb;
      bb = r;
      x0 = x1; y0 = y1;
      x1 = nx; y1 = ny;
    }
    return {
      gcd: aa,
      x: a < 0 ? -x0 : x0,
      y: b < 0 ? -y0 : y0,
      steps
    };
  }

  function modPow(base, exp, mod) {
    let res = 1n;
    let b = ((BigInt(base) % BigInt(mod)) + BigInt(mod)) % BigInt(mod);
    let e = BigInt(exp);
    const m = BigInt(mod);
    const trace = [];
    let powerOf2 = 1n;
    while (e > 0n) {
      const bit = e & 1n;
      if (bit === 1n) {
        res = (res * b) % m;
      }
      trace.push({ bit: Number(bit), currentSquare: b.toString(), accResult: res.toString(), expPower: powerOf2.toString() });
      b = (b * b) % m;
      e >>= 1n;
      powerOf2 <<= 1n;
    }
    return { result: Number(res), trace };
  }

  function renderCh1Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 1 交互实验室：集合运算、德摩根定律与笛卡尔积演算器 (Set Operations &amp; Cartesian Product Lab)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            输入全集 $U$ 以及集合 $A, B$ 的元素（逗号分隔），实时计算交集 $A\\cap B$、并集 $A\\cup B$、差集 $A\\setminus B$、补集 $A'$、验证德摩根定律 $(A\\cup B)' = A'\\cap B'$，并生成笛卡尔积 $A\\times B$ 与幂集基数 $|\\mathcal{P}(A\\times B)|$。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>全集 U (Universal Set):</label>
            <input type="text" id="ch1_U" class="lab-input" style="min-width:210px;" value="1, 2, 3, 4, 5, 6, 7, 8" />
          </div>
          <div class="control-group">
            <label>集合 A (Set A):</label>
            <input type="text" id="ch1_A" class="lab-input" style="min-width:170px;" value="1, 2, 3, 5" />
          </div>
          <div class="control-group">
            <label>集合 B (Set B):</label>
            <input type="text" id="ch1_B" class="lab-input" style="min-width:170px;" value="2, 3, 6, 8" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh1Lab()">立即演算 Compute Sets</button>
        </div>
        <div class="lab-output" id="ch1_lab_out"></div>
      </div>
    `;
  }

  function renderCh2Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 2 交互实验室：数学归纳法多米诺骨牌与起始基例探索器 (Induction &amp; Base Step Explorer)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            直观测试讲义中的经典归纳命题（含求和公式、指数不等式 $3^n \\ge 10+2^n$、阶乘不等式 $n! > k^n$ 以及真题整除命题 $24 \\mid n(n+1)(n+2)(n+3)$），观察从哪个整数 $m$ 开始命题成立（Base Step $P(m)$），以及 $P(k) \\implies P(k+1)$ 的多米诺传递过程！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>选择归纳命题 Statement P(n):</label>
            <select id="ch2_prop" class="lab-select" onchange="window.APP_LABS.runCh2Lab()">
              <option value="ineq1">Lecture Ex 2.5: 3^n ≥ 10 + 2^n (Find base case m = 3)</option>
              <option value="fact2">Factorial Inequality: n! > 2^n (Find base case m = 4)</option>
              <option value="fact3">Factorial Inequality: n! > 3^n (Find base case m = 7)</option>
              <option value="div24">2025-26 Exam Q1d: 24 divides n(n+1)(n+2)(n+3)</option>
              <option value="mod100">2021-22 Exam Q1c: 2^(20n+2) ≡ 4 (mod 100)</option>
            </select>
          </div>
          <div class="control-group">
            <label>检验步数上限 Max n:</label>
            <input type="number" id="ch2_maxn" class="lab-input" value="9" min="4" max="15" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh2Lab()">运行骨牌检验 Run Induction Check</button>
        </div>
        <div class="lab-output" id="ch2_lab_out"></div>
      </div>
    `;
  }

  function renderCh3Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 3 交互实验室：阿甘特图、主辐角象限修正与复数 $n$ 次方根可视化 (Argand Plane &amp; n-th Roots Visualizer)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            输入复数 $z = a + bi$ 与正整数 $n$，自动演示模 $|z|$、主辐角 $\\text{Arg}(z) \\in (-\\pi, \\pi]$ 的<strong>象限修正过程</strong>（避免只算 $\\arctan(b/a)$ 的高频丢分陷阱！），并在阿甘特复平面上绘制 $z$、共轭复数 $\\bar{z}$ 以及全部 $n$ 个 $n$ 次方根构成的正 $n$ 边形！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>实部 a = Re(z):</label>
            <input type="number" id="ch3_a" class="lab-input" value="-2" step="0.5" />
          </div>
          <div class="control-group">
            <label>虚部 b = Im(z):</label>
            <input type="number" id="ch3_b" class="lab-input" value="2" step="0.5" />
          </div>
          <div class="control-group">
            <label>方根次数 n (n-th roots):</label>
            <select id="ch3_n" class="lab-select">
              <option value="3">n = 3 (Cube roots)</option>
              <option value="4" selected>n = 4 (4th roots)</option>
              <option value="5">n = 5 (5th roots - Ex 3.36)</option>
              <option value="6">n = 6 (6th roots)</option>
              <option value="8">n = 8 (8th roots)</option>
            </select>
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh3Lab()">绘制复平面与求根 Plot &amp; Solve</button>
          <button class="lab-btn secondary" onclick="document.getElementById('ch3_a').value='27.71';document.getElementById('ch3_b').value='16';document.getElementById('ch3_n').value='5';window.APP_LABS.runCh3Lab();">加载讲义 Ex 3.36 (16√3+16i)</button>
        </div>
        <div class="lab-output" id="ch3_lab_out"></div>
      </div>
    `;
  }

  function renderCh4Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 4 交互实验室：梅森数 $2^n-1$ 因式分解与无素数连续区间构造器 (Mersenne &amp; Prime Gap Lab)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            验证讲义定理 4.8（若 $n=ab$ 为合数，则 $2^n-1$ 必有因子 $2^a-1$ 与 $2^b-1$）与猜想 4.6 的反例（如 $n=11, 2^{11}-1=2047=23\\times 89$），并演示定理 4.11 构造长度为 $k$ 的连续合数序列 $(k+1)!+2, \\dots, (k+1)!+(k+1)$。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>梅森指数 n (Explore 2^n - 1):</label>
            <input type="number" id="ch4_n" class="lab-input" value="15" min="2" max="24" />
          </div>
          <div class="control-group">
            <label>连续合数个数 k (Prime Gap Length):</label>
            <input type="number" id="ch4_gap" class="lab-input" value="5" min="2" max="8" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh4Lab()">分析梅森数与素数间隔 Analyze</button>
          <button class="lab-btn secondary" onclick="document.getElementById('ch4_n').value='11';window.APP_LABS.runCh4Lab();">查看经典反例 n=11 (2047=23×89)</button>
        </div>
        <div class="lab-output" id="ch4_lab_out"></div>
      </div>
    `;
  }

  function renderCh5Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 5 交互实验室：欧几里得与扩展欧几里得算法（Bézout 线性组合）全步骤生成器</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            J1AC 每年必考 6–12 分大题！输入任意两个正整数 $a, b$（或一键载入历年真题数据），自动生成<strong>正向辗转相除步骤</strong>与<strong>反向回代（Back-Substitution）步骤</strong>，求出 $\\text{hcf}(a,b) = xa + yb$ 的整数解 $x, y$ 及最小公倍数 $\\text{lcm}(a,b)$。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>整数 a:</label>
            <input type="number" id="ch5_a" class="lab-input" value="751" />
          </div>
          <div class="control-group">
            <label>整数 b:</label>
            <input type="number" id="ch5_b" class="lab-input" value="502" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh5Lab()">生成满分考场步骤 Solve HCF &amp; Bézout</button>
          <button class="lab-btn secondary" onclick="document.getElementById('ch5_a').value='671';document.getElementById('ch5_b').value='314';window.APP_LABS.runCh5Lab();">2024-25 真题 (671, 314)</button>
          <button class="lab-btn secondary" onclick="document.getElementById('ch5_a').value='987';document.getElementById('ch5_b').value='376';window.APP_LABS.runCh5Lab();">2022-23 真题 (987, 376)</button>
          <button class="lab-btn secondary" onclick="document.getElementById('ch5_a').value='2681';document.getElementById('ch5_b').value='931';window.APP_LABS.runCh5Lab();">讲义 Ex 5.16 (2681, 931)</button>
        </div>
        <div class="lab-output" id="ch5_lab_out"></div>
      </div>
    `;
  }

  function renderCh6Lab() {
    return `
      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 6 交互实验室 A：大指数模幂运算与费马小定理降幂演算器 ($a^b \\bmod n$)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            针对考场无计算器必考题（如 $5^{2022} \\bmod 11$、$7^{222} \\bmod 11$、$14^{24} \\bmod 9$），展示如何用<strong>费马小定理</strong>与<strong>反复平方法（Repeated Squaring）</strong>瞬间手算余数！
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>底数 Base a:</label>
            <input type="number" id="ch6_base" class="lab-input" value="5" />
          </div>
          <div class="control-group">
            <label>指数 Exponent b:</label>
            <input type="number" id="ch6_exp" class="lab-input" value="2022" />
          </div>
          <div class="control-group">
            <label>模数 Modulus n:</label>
            <input type="number" id="ch6_mod" class="lab-input" value="11" min="2" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh6PowLab()">演算模幂 Calculate a^b mod n</button>
          <button class="lab-btn secondary" onclick="document.getElementById('ch6_base').value='97';document.getElementById('ch6_exp').value='2025';document.getElementById('ch6_mod').value='10';window.APP_LABS.runCh6PowLab();">2025-26 真题: 97^2025 末位</button>
        </div>
        <div class="lab-output" id="ch6_pow_out"></div>
      </div>

      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 6 交互实验室 B：中国剩余定理（联立线性同余方程组）分步求解器 (CRT Solver)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            求解形如 $x \\equiv a_1 \\pmod{n_1},\\; x \\equiv a_2 \\pmod{n_2},\\; x \\equiv a_3 \\pmod{n_3}$ 的联立同余方程组，自动展示讲义推崇的<strong>逐步代入消元法</strong>与<strong>中国剩余定理通解公式</strong>。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>方程 1 (x ≡ a1 mod n1):</label>
            <div style="display:flex;gap:6px;">
              <input type="number" id="crt_a1" class="lab-input" style="min-width:70px;" value="1" />
              <input type="number" id="crt_n1" class="lab-input" style="min-width:70px;" value="3" />
            </div>
          </div>
          <div class="control-group">
            <label>方程 2 (x ≡ a2 mod n2):</label>
            <div style="display:flex;gap:6px;">
              <input type="number" id="crt_a2" class="lab-input" style="min-width:70px;" value="2" />
              <input type="number" id="crt_n2" class="lab-input" style="min-width:70px;" value="4" />
            </div>
          </div>
          <div class="control-group">
            <label>方程 3 (x ≡ a3 mod n3):</label>
            <div style="display:flex;gap:6px;">
              <input type="number" id="crt_a3" class="lab-input" style="min-width:70px;" value="3" />
              <input type="number" id="crt_n3" class="lab-input" style="min-width:70px;" value="5" />
            </div>
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh6CrtLab()">分步求解 CRT Solve System</button>
          <button class="lab-btn secondary" onclick="document.getElementById('crt_a1').value='3';document.getElementById('crt_n1').value='5';document.getElementById('crt_a2').value='4';document.getElementById('crt_n2').value='7';document.getElementById('crt_a3').value='8';document.getElementById('crt_n3').value='11';window.APP_LABS.runCh6CrtLab();">加载讲义 Ex 6.20b (mod 5,7,11)</button>
        </div>
        <div class="lab-output" id="ch6_crt_out"></div>
      </div>

      <div class="lab-card">
        <div class="lab-header">
          <h3>🧪 Ch 6 交互实验室 C：RSA 公钥密码体制全流程沙盒 (RSA Key Gen, Encrypt &amp; Decrypt)</h3>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
            对应讲义 6.9 节与 2024-25 期末真题第 2(b) 题（12 分大题！）：输入两个素数 $p, q$、公钥指数 $e$ 与明文整数 $m$，自动计算 $N=pq$、$\\phi=(p-1)(q-1)$，利用扩展欧几里得算法求出私钥 $d$，并验证加密 $c = m^e \\bmod N$ 与解密 $m = c^d \\bmod N$。
          </p>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>素数 p:</label>
            <input type="number" id="rsa_p" class="lab-input" style="min-width:85px;" value="29" />
          </div>
          <div class="control-group">
            <label>素数 q:</label>
            <input type="number" id="rsa_q" class="lab-input" style="min-width:85px;" value="41" />
          </div>
          <div class="control-group">
            <label>公钥指数 e:</label>
            <input type="number" id="rsa_e" class="lab-input" style="min-width:85px;" value="3" />
          </div>
          <div class="control-group">
            <label>明文数字 m:</label>
            <input type="number" id="rsa_m" class="lab-input" style="min-width:95px;" value="100" />
          </div>
          <button class="lab-btn" onclick="window.APP_LABS.runCh6RsaLab()">运行 RSA 加解密 Run RSA</button>
          <button class="lab-btn secondary" onclick="document.getElementById('rsa_p').value='29';document.getElementById('rsa_q').value='37';document.getElementById('rsa_e').value='11';document.getElementById('rsa_m').value='134';window.APP_LABS.runCh6RsaLab();">加载讲义 Ex 6.34 (p=29, q=37, e=11)</button>
        </div>
        <div class="lab-output" id="ch6_rsa_out"></div>
      </div>
    `;
  }

  CourseHub.registerLabs("j1ac", {
    renderLabForChapter(chKey) {
      if (chKey === "ch1") return renderCh1Lab();
      if (chKey === "ch2") return renderCh2Lab();
      if (chKey === "ch3") return renderCh3Lab();
      if (chKey === "ch4") return renderCh4Lab();
      if (chKey === "ch5") return renderCh5Lab();
      if (chKey === "ch6") return renderCh6Lab();
      return "";
    },
    renderAllLabsView() {
      return `
        <div class="hero-banner">
          <div class="hero-badge-row">
            <span class="hero-tag">Interactive Mathematics Laboratories</span>
            <span class="hero-tag exam-weight">Chapters 1–6 动态可视化与真题分步演算器</span>
          </div>
          <h2>🧪 六大章节交互式数学实验室汇总</h2>
          <p class="hero-sub">涵盖集合与德摩根定律、数学归纳法多米诺骨牌、复平面阿甘特图与 $n$ 次方根、梅森素数分解、扩展欧几里得算法回代生成器、以及模幂/中国剩余定理/RSA密码学沙盒。</p>
        </div>
        ${renderCh5Lab()}
        ${renderCh6Lab()}
        ${renderCh3Lab()}
        ${renderCh4Lab()}
        ${renderCh1Lab()}
        ${renderCh2Lab()}
      `;
    },
    initActiveLabs(view) {
      if (view === "ch1" || view === "labs") this.runCh1Lab();
      if (view === "ch2" || view === "labs") this.runCh2Lab();
      if (view === "ch3" || view === "labs") this.runCh3Lab();
      if (view === "ch4" || view === "labs") this.runCh4Lab();
      if (view === "ch5" || view === "labs") this.runCh5Lab();
      if (view === "ch6" || view === "labs") {
        this.runCh6PowLab();
        this.runCh6CrtLab();
        this.runCh6RsaLab();
      }
    },
    runCh1Lab() {
      const out = document.getElementById("ch1_lab_out");
      if (!out) return;
      const parseSet = (id) => {
        const raw = document.getElementById(id)?.value || "";
        return Array.from(new Set(raw.split(",").map((s) => s.trim()).filter(Boolean)));
      };
      const U = parseSet("ch1_U");
      const A = parseSet("ch1_A");
      const B = parseSet("ch1_B");
      if ([...A, ...B].some(x => !U.includes(x))) {
        out.innerHTML = '<p>请确保 A、B 都是输入全集 U 的子集；补集将严格相对于 U 计算。</p>';
        return;
      }
      const allU = U;
      const inter = A.filter((x) => B.includes(x));
      const union = Array.from(new Set([...A, ...B]));
      const diffAB = A.filter((x) => !B.includes(x));
      const diffBA = B.filter((x) => !A.includes(x));
      const compA = allU.filter((x) => !A.includes(x));
      const compB = allU.filter((x) => !B.includes(x));
      const deMorgan1 = allU.filter((x) => !union.includes(x));
      const cartPreview = [];
      A.slice(0, 4).forEach((a) => B.slice(0, 4).forEach((b) => cartPreview.push(`(${a}, ${b})`)));
      const fmt = (arr) => (arr.length ? `\\{ ${arr.map(esc).join(", ")} \\}` : "\\emptyset");

      out.innerHTML = `
        <table class="step-table">
          <thead>
            <tr><th>集合运算 Operation</th><th>计算结果 Result (自动去重)</th><th>基数 Cardinality</th></tr>
          </thead>
          <tbody>
            <tr><td>$A$</td><td>$${fmt(A)}$</td><td>$|A| = ${A.length}$</td></tr>
            <tr><td>$B$</td><td>$${fmt(B)}$</td><td>$|B| = ${B.length}$</td></tr>
            <tr><td>交集 $A \\cap B$ (Intersection)</td><td>$${fmt(inter)}$</td><td>$|A \\cap B| = ${inter.length}$</td></tr>
            <tr><td>并集 $A \\cup B$ (Union, 容斥原理 $|A|+|B|-|A\\cap B|$)</td><td>$${fmt(union)}$</td><td>$|A \\cup B| = ${A.length} + ${B.length} - ${inter.length} = ${union.length}$</td></tr>
            <tr><td>差集 $A \\setminus B$ vs $B \\setminus A$ (非交换!)</td><td>$A\\setminus B = ${fmt(diffAB)}$, &nbsp; $B\\setminus A = ${fmt(diffBA)}$</td><td>$|A\\setminus B| = ${diffAB.length},\\; |B\\setminus A| = ${diffBA.length}$</td></tr>
            <tr><td>德摩根定律 $(A \\cup B)' = A' \\cap B'$ (相对于 $U$)</td><td>$${fmt(deMorgan1)}$ &nbsp; ($A'=${fmt(compA)},\\; B'=${fmt(compB)}$)</td><td>$|(A\\cup B)'| = ${deMorgan1.length}$</td></tr>
            <tr><td>笛卡尔积 $A \\times B$ 与幂集 $\\mathcal{P}(A\\times B)$</td><td>$\\{ ${cartPreview.map(esc).join(", ")}${A.length * B.length > cartPreview.length ? ", \\dots" : ""} \\}$</td><td>$|A\\times B| = ${A.length * B.length},\\; |\\mathcal{P}(A\\times B)| = 2^{${A.length * B.length}}$</td></tr>
          </tbody>
        </table>
      `;
      window.APP.renderMathInContainer(out);
    },
    runCh2Lab() {
      const out = document.getElementById("ch2_lab_out");
      if (!out) return;
      const prop = document.getElementById("ch2_prop")?.value || "ineq1";
      const maxN = Math.min(15, Math.max(4, parseInt(document.getElementById("ch2_maxn")?.value || "9", 10)));
      const rows = [];
      let firstValidM = null;
      for (let n = 1; n <= maxN; n++) {
        let lhs = "", rhs = "", holds = false;
        if (prop === "ineq1") {
          const l = Math.pow(3, n), r = 10 + Math.pow(2, n);
          lhs = `3^{${n}} = ${l}`; rhs = `10 + 2^{${n}} = ${r}`; holds = l >= r;
        } else if (prop === "fact2") {
          let f = 1; for (let i = 2; i <= n; i++) f *= i;
          const r = Math.pow(2, n);
          lhs = `${n}! = ${f}`; rhs = `2^{${n}} = ${r}`; holds = f > r;
        } else if (prop === "fact3") {
          let f = 1; for (let i = 2; i <= n; i++) f *= i;
          const r = Math.pow(3, n);
          lhs = `${n}! = ${f}`; rhs = `3^{${n}} = ${r}`; holds = f > r;
        } else if (prop === "div24") {
          const prod = n * (n + 1) * (n + 2) * (n + 3);
          lhs = `${n}\\cdot ${n + 1}\\cdot ${n + 2}\\cdot ${n + 3} = ${prod}`;
          rhs = `24 \\times ${prod / 24}`;
          holds = prod % 24 === 0;
        } else if (prop === "mod100") {
          const r = modPow(2, 20 * n + 2, 100).result;
          lhs = `2^{${20 * n + 2}} \\bmod 100`;
          rhs = `${r}`;
          holds = r === 4;
        }
        if (holds && firstValidM === null) firstValidM = n;
        rows.push(`
          <tr>
            <td>$n = ${n}$</td>
            <td>$${lhs}$</td>
            <td>$${rhs}$</td>
            <td style="font-weight:700;color:${holds ? "var(--accent-emerald)" : "var(--accent-rose)"};">
              ${holds ? "✅ P(" + n + ") 成立 (True)" : "❌ P(" + n + ") 不成立 (False)"}
            </td>
          </tr>
        `);
      }
      out.innerHTML = `
        <div style="margin-bottom:10px;font-weight:600;color:var(--brand-primary);">
          🎯 观察结论：当前表中首次成立的值为 ${firstValidM === null ? "尚未观察到" : "$m = " + firstValidM + "$"}。有限次验算不能代替归纳证明；还须按讲解证明基例与对所有 $k \\ge m$ 有效的归纳步。
        </div>
        <table class="step-table">
          <thead><tr><th>步数 n</th><th>左式 / 检验量 LHS</th><th>右式 / 目标值 RHS</th><th>真假状态 Status</th></tr></thead>
          <tbody>${rows.join("")}</tbody>
        </table>
      `;
      window.APP.renderMathInContainer(out);
    },
    runCh3Lab() {
      const out = document.getElementById("ch3_lab_out");
      if (!out) return;
      const a = parseFloat(document.getElementById("ch3_a")?.value || "-2");
      const b = parseFloat(document.getElementById("ch3_b")?.value || "2");
      const n = Number(document.getElementById("ch3_n")?.value || "4");

      const r = Math.sqrt(a * a + b * b);
      const atan = Math.atan2(b, a);
      const rawAtan = atan <= -Math.PI ? Math.PI : atan; // (-pi, pi]
      const basicAtan = a !== 0 ? Math.atan(b / a) : (b > 0 ? Math.PI / 2 : -Math.PI / 2);
      let quadNote = "";
      if (a > 0 && b >= 0) quadNote = "第一象限 (Q1, $a>0, b\\ge 0$)：直接取 $\\text{Arg}(z) = \\arctan(b/a)$";
      else if (a > 0 && b < 0) quadNote = "第四象限 (Q4, $a>0, b<0$)：直接取 $\\text{Arg}(z) = \\arctan(b/a)$";
      else if (a < 0 && b >= 0) quadNote = "⚠️ 第二象限 (Q2, $a<0, b\\ge 0$)：必须加 $\\pi$！$\\text{Arg}(z) = \\arctan(b/a) + \\pi$";
      else if (a < 0 && b < 0) quadNote = "⚠️ 第三象限 (Q3, $a<0, b<0$)：必须减 $\\pi$！$\\text{Arg}(z) = \\arctan(b/a) - \\pi$";
      else quadNote = "位于虚轴或原点上 ($a=0$)";

      if (![a,b].every(Number.isFinite) || !isSafeInt(n) || n < 1 || n > 12) {
        out.innerHTML = '<p>请输入有限的实部、虚部以及 1–12 的整数根次数。</p>';
        return;
      }
      if (r === 0) {
        out.innerHTML = '<p>z = 0 的主辐角未定义；方程 w^n = 0 只有一个不同的根 w = 0（重数 n），所有根位于原点。</p>';
        return;
      }
      const rn = Math.pow(r, 1 / n);
      const roots = [];
      for (let k = 0; k < n; k++) {
        let phi = (rawAtan + 2 * k * Math.PI) / n;
        while (phi > Math.PI) phi -= 2 * Math.PI;
        while (phi <= -Math.PI) phi += 2 * Math.PI;
        roots.push({
          k,
          phi,
          re: rn * Math.cos(phi),
          im: rn * Math.sin(phi)
        });
      }

      // Build SVG Argand Diagram
      const size = 280, cx = 140, cy = 140, radiusPx = 95;
      const rootPointsSvg = roots
        .map((rt, idx) => {
          const px = cx + radiusPx * Math.cos(rt.phi);
          const py = cy - radiusPx * Math.sin(rt.phi);
          return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="#2563eb" stroke="#fff" stroke-width="1.5" />
                  <text x="${(px + 8 * Math.cos(rt.phi)).toFixed(1)}" y="${(py - 8 * Math.sin(rt.phi)).toFixed(1)}" font-size="11" fill="currentColor" font-weight="700">w${idx}</text>`;
        })
        .join("");

      const polyPoints = roots
        .map((rt) => `${(cx + radiusPx * Math.cos(rt.phi)).toFixed(1)},${(cy - radiusPx * Math.sin(rt.phi)).toFixed(1)}`)
        .join(" ");

      out.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px;align-items:center;">
          <div style="text-align:center;background:var(--bg-secondary);padding:12px;border-radius:10px;border:1px solid var(--border-color);">
            <div style="font-weight:700;font-size:13.5px;margin-bottom:6px;">阿甘特图正 ${n} 边形方根分布 · Argand Diagram of $z^{1/${n}}$</div>
            <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="max-width:100%;">
              <line x1="10" y1="${cy}" x2="${size - 10}" y2="${cy}" stroke="#94a3b8" stroke-width="1.5" />
              <line x1="${cx}" y1="10" x2="${cx}" y2="${size - 10}" stroke="#94a3b8" stroke-width="1.5" />
              <circle cx="${cx}" cy="${cy}" r="${radiusPx}" fill="none" stroke="#cbd5e1" stroke-dasharray="4 4" stroke-width="1.5" />
              <polygon points="${polyPoints}" fill="rgba(37, 99, 235, 0.12)" stroke="#2563eb" stroke-width="1.8" />
              ${rootPointsSvg}
              <text x="${size - 38}" y="${cy - 6}" font-size="11" fill="#64748b">Re(z)</text>
              <text x="${cx + 6}" y="22" font-size="11" fill="#64748b">Im(z)</text>
            </svg>
            <div style="font-size:12px;color:var(--text-muted);">圆半径 $|w_k| = |z|^{1/${n}} \\approx ${rn.toFixed(4)}$，相邻根夹角 $2\\pi/${n} = ${(360 / n).toFixed(1)}^\\circ$</div>
          </div>
          <div>
            <p><strong>1. 模与主辐角分析 (Modulus &amp; Principal Argument):</strong></p>
            <ul>
              <li>$z = ${a} ${b >= 0 ? "+" : "-"} ${Math.abs(b)}i,\\quad \\bar{z} = ${a} ${b >= 0 ? "-" : "+"} ${Math.abs(b)}i$</li>
              <li>模长 $|z| = \\sqrt{(${a})^2 + (${b})^2} = \\sqrt{${(a * a + b * b).toFixed(2)}} \\approx ${r.toFixed(4)}$</li>
              <li>${a === 0 ? "实部为 0，b/a 未定义；直接由虚轴方向确定主辐角。" : `反正切主值 $\\arctan(b/a) \\approx ${(basicAtan * 180 / Math.PI).toFixed(2)}^\\circ$ (${basicAtan.toFixed(4)} rad)`}</li>
              <li>${quadNote}</li>
              <li><strong>主辐角 $\\text{Arg}(z) \\approx ${rawAtan.toFixed(4)}\\text{ rad } (${(rawAtan * 180 / Math.PI).toFixed(2)}^\\circ) \\in (-\\pi, \\pi]$</strong></li>
            </ul>
            <p style="margin-top:10px;"><strong>2. 全部 ${n} 个 ${n} 次方根 $w_k = |z|^{1/${n}} e^{i(\\text{Arg}(z)+2k\\pi)/${n}}$:</strong></p>
            <table class="step-table">
              <thead><tr><th>k</th><th>辐角 $\\phi_k$ (rad / deg)</th><th>代数形式 $w_k = x_k + y_k i$</th></tr></thead>
              <tbody>
                ${roots
                  .map(
                    (rt) => `
                  <tr>
                    <td>$k = ${rt.k}$</td>
                    <td>$${rt.phi.toFixed(3)}\\text{ rad } (${(rt.phi * 180 / Math.PI).toFixed(1)}^\\circ)$</td>
                    <td>$${rt.re.toFixed(4)} ${rt.im >= 0 ? "+" : "-"} ${Math.abs(rt.im).toFixed(4)}i$</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
      window.APP.renderMathInContainer(out);
    },
    runCh4Lab() {
      const out = document.getElementById("ch4_lab_out");
      if (!out) return;
      const n = Math.min(24, Math.max(2, parseInt(document.getElementById("ch4_n")?.value || "15", 10)));
      const gap = Math.min(8, Math.max(2, parseInt(document.getElementById("ch4_gap")?.value || "5", 10)));

      const isPrime = (num) => {
        if (num < 2) return false;
        for (let i = 2; i * i <= num; i++) if (num % i === 0) return false;
        return true;
      };
      const factorize = (num) => {
        const facs = [];
        let temp = num;
        for (let d = 2; d * d <= temp; d++) {
          while (temp % d === 0) {
            facs.push(d);
            temp = Math.floor(temp / d);
          }
        }
        if (temp > 1) facs.push(temp);
        return facs;
      };

      const mn = Math.pow(2, n) - 1;
      const nPrime = isPrime(n);
      const mnFacs = factorize(mn);
      const mnPrime = mnFacs.length === 1;

      let algFactorInfo = "";
      if (!nPrime) {
        let a = 2;
        while (n % a !== 0) a++;
        const b = n / a;
        const factor1 = Math.pow(2, b) - 1;
        const factor2 = mn / factor1;
        algFactorInfo = `由于指数 $n = ${n} = ${a} \\times ${b}$ 是合数，由<strong>定理 4.8</strong>：
          $$2^{${n}} - 1 = (2^{${b}})^${a} - 1 = (2^{${b}} - 1)(1 + 2^{${b}} + \\dots + 2^{${(a - 1) * b}}) = ${factor1} \\times ${factor2}$$
          因此 $2^{${n}}-1$ 必然是合数！`;
      } else if (!mnPrime) {
        algFactorInfo = `🌟 <strong>经典反例警告（反驳猜想 4.6）！</strong> 尽管指数 $n = ${n}$ 是素数，但 $2^{${n}} - 1 = ${mn} = ${mnFacs.join(" \\times ")}$ 是<strong>合数</strong>！这直接证明了“若 $n$ 是素数则 $2^n-1$ 是素数”为假命题！`;
      } else {
        algFactorInfo = `指数 $n = ${n}$ 是素数，且 $M_{${n}} = 2^{${n}} - 1 = ${mn}$ 也是素数（梅森素数 Mersenne Prime）！`;
      }

      const m = gap + 1;
      let mFact = 1;
      for (let i = 2; i <= m; i++) mFact *= i;
      const gapList = [];
      for (let i = 2; i <= m; i++) {
        gapList.push(`<li>$${m}! + ${i} = ${mFact + i} = ${i} \\times (${mFact / i} + 1)$ —— 必被 $i = ${i}$ 整除（合数）</li>`);
      }

      out.innerHTML = `
        <div style="margin-bottom:14px;">
          <p><strong>1. 梅森数 $M_{${n}} = 2^{${n}} - 1 = ${mn}$ 分析：</strong></p>
          <p>• 指数 $n = ${n}$：<strong>${nPrime ? "素数 (Prime)" : "合数 (Composite)"}</strong>；&nbsp; 梅森数 $2^{${n}}-1 = ${mn}$ 的素因数分解：$${mn} = ${mnFacs.join(" \\cdot ")}$（<strong>${mnPrime ? "梅森素数" : "合数"}</strong>）</p>
          <p style="margin-top:6px;">• ${algFactorInfo}</p>
        </div>
        <div style="border-top:1px solid var(--border-color);padding-top:12px;">
          <p><strong>2. 定理 4.11 构造连续 ${gap} 个不含素数的自然数序列（取 $m = ${gap} + 1 = ${m},\\; ${m}! = ${mFact}$）：</strong></p>
          <ul style="margin-top:6px;">${gapList.join("")}</ul>
        </div>
      `;
      window.APP.renderMathInContainer(out);
    },
    runCh5Lab() {
      const out = document.getElementById("ch5_lab_out");
      if (!out) return;
      let a = Number(document.getElementById("ch5_a")?.value || "751");
      let b = Number(document.getElementById("ch5_b")?.value || "502");
      if (![a,b].every(isSafeInt) || a <= 0 || b <= 0 || a > 1000000 || b > 1000000) {
        out.innerHTML = `<p>请输入两个 1–1000000 之间的正整数。</p>`;
        return;
      }
      if (a < b) { const t = a; a = b; b = t; }

      const res = gcdExt(a, b);
      const forwardRows = res.steps
        .map(
          (st, idx) => `
          <tr>
            <td>Step ${idx + 1}</td>
            <td>$${st.a} = ${st.q} \\cdot ${st.b} + ${st.r}$</td>
            <td>$\\text{hcf}(${st.a}, ${st.b}) = \\text{hcf}(${st.b}, ${st.r})$</td>
            <td>${st.r > 0 ? `$${st.r} = ${st.a} - ${st.q} \\cdot ${st.b}$` : "余数为 0，算法终止！"}</td>
          </tr>`
        )
        .join("");

      const lcmVal = (BigInt(a) * BigInt(b)) / BigInt(res.gcd);

      out.innerHTML = `
        <div style="margin-bottom:12px;font-size:15px;">
          <strong>🎯 计算结果 Summary:</strong>
          $\\text{hcf}(${a}, ${b}) = \\mathbf{${res.gcd}}$，&nbsp;
          <strong>Bézout 线性组合:</strong> $${res.gcd} = (${res.x}) \\cdot ${a} + (${res.y}) \\cdot ${b}$，&nbsp;
          $\\text{lcm}(${a}, ${b}) = \\frac{${a}\\times ${b}}{${res.gcd}} = ${lcmVal.toString()}$
        </div>
        <p><strong>第一步：正向欧几里得算法（辗转相除法）与余数移项表：</strong></p>
        <table class="step-table">
          <thead><tr><th>步骤 Step</th><th>带余除法 $a_{k-1} = q_k a_k + a_{k+1}$</th><th>最大公因数传递 Lemma 5.11</th><th>余数反解式（用于回代）</th></tr></thead>
          <tbody>${forwardRows}</tbody>
        </table>
        <div style="margin-top:10px;padding:12px;background:var(--bg-secondary);border-radius:8px;border-left:4px solid var(--accent-emerald);">
          <strong>✅ 考场验算技巧 (Verification Check):</strong><br/>
          计算 $(${res.x}) \\times ${a} + (${res.y}) \\times ${b} = ${res.x * a} + (${res.y * b}) = ${res.x * a + res.y * b} = \\text{hcf}(${a}, ${b})$，完全正确！<br/>
          ${
            res.gcd === 1
              ? `💡 <strong>模逆元推论 (Theorem 6.12):</strong> 因为 $\\text{hcf}(${a}, ${b}) = 1$，所以 ${b} 在模 ${a} 下的乘法逆元为 $(${res.y}) \\bmod ${a} = ${((res.y % a) + a) % a}$！`
              : ""
          }
        </div>
      `;
      window.APP.renderMathInContainer(out);
    },
    runCh6PowLab() {
      const out = document.getElementById("ch6_pow_out");
      if (!out) return;
      const a = Number(document.getElementById("ch6_base")?.value || "5");
      const b = Number(document.getElementById("ch6_exp")?.value || "2022");
      const n = Number(document.getElementById("ch6_mod")?.value || "11");

      if (![a,b,n].every(isSafeInt) || b < 0 || n < 2 || n > 1000000) {
        out.innerHTML = '<p>请输入安全范围内的整数；指数须非负，模数须在 2–1000000 之间。</p>';
        return;
      }
      const { result } = modPow(a, b, n);
      const aMod = ((a % n) + n) % n;
      const g = gcdExt(aMod, n).gcd;
      let isPrimeN = true;
      for (let i = 2; i * i <= n; i++) if (n % i === 0) isPrimeN = false;

      let fltHtml = "";
      if (isPrimeN && g === 1 && b >= n - 1) {
        const q = Math.floor(b / (n - 1));
        const r = b % (n - 1);
        const remPow = modPow(aMod, r, n).result;
        fltHtml = `
          <div style="margin-bottom:10px;padding:12px;background:var(--bg-secondary);border-left:4px solid var(--accent-purple);border-radius:6px;">
            <strong>⚡ 考场首选：费马小定理降幂法 (Fermat's Little Theorem Shortcut):</strong><br/>
            因为 $n = ${n}$ 是素数且 ${n} \\nmid ${a}$，由<strong>费马小定理 (Theorem 6.30)</strong> 知 $(${a})^{${n - 1}} \\equiv 1 \\pmod{${n}}$。<br/>
            将指数 $b = ${b}$ 除以 $n-1 = ${n - 1}$：$${b} = ${q} \\times ${n - 1} + ${r}$。<br/>
            因此：
            $$(${a})^{${b}} \\equiv (${aMod}^{${n - 1}})^{${q}} \\cdot ${aMod}^{${r}} \\equiv 1^{${q}} \\cdot ${aMod}^{${r}} \\equiv ${remPow} \\pmod{${n}}$$
          </div>
        `;
      }

      out.innerHTML = `
        ${fltHtml}
        <div>
          <strong>🎯 最终余数 Result:</strong>
          $$(${a})^{${b}} \\equiv \\mathbf{${result}} \\pmod{${n}}$$
          <span style="font-size:13.5px;color:var(--text-secondary);">
            （首先将底数化简为 $${a} \\equiv ${aMod} \\pmod{${n}}$，或使用负余数 $${a} \\equiv ${aMod - n} \\pmod{${n}}$ 以加速手算）
          </span>
        </div>
      `;
      window.APP.renderMathInContainer(out);
    },
    runCh6CrtLab() {
      const out = document.getElementById("ch6_crt_out");
      if (!out) return;
      const a1 = Number(document.getElementById("crt_a1")?.value || "1");
      const n1 = Number(document.getElementById("crt_n1")?.value || "3");
      const a2 = Number(document.getElementById("crt_a2")?.value || "2");
      const n2 = Number(document.getElementById("crt_n2")?.value || "4");
      const a3 = Number(document.getElementById("crt_a3")?.value || "3");
      const n3 = Number(document.getElementById("crt_n3")?.value || "5");

      if (![a1,a2,a3,n1,n2,n3].every(isSafeInt) || [a1,a2,a3].some(a => Math.abs(a)>1000000) || [n1,n2,n3].some(n => n < 1 || n > 1000000) || !isSafeInt(n1*n2*n3) || !isSafeInt(Math.abs(a1)+n1*n2*n3)) {
        out.innerHTML = '<p>余数须为 -1000000–1000000 的整数，模数须在 1–1000000 之间，且模数乘积与中间计算须在安全整数范围内。</p>';
        return;
      }
      if (gcdExt(n1, n2).gcd !== 1 || gcdExt(n1, n3).gcd !== 1 || gcdExt(n2, n3).gcd !== 1) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:700;">⚠️ 请确保三个模数 $n_1, n_2, n_3$ 两两互素（Pairwise Coprime）以直接应用中国剩余定理 Theorem 6.19！</p>`;
        return;
      }

      // Pair 1 & 2: x = a1 + n1*y === a2 (mod n2) => n1*y === a2 - a1 (mod n2)
      const diff12 = (((a2 - a1) % n2) + n2) % n2;
      const inv12 = (((gcdExt(n1, n2).x) % n2) + n2) % n2;
      const y0 = (diff12 * inv12) % n2;
      const c12 = a1 + n1 * y0;
      const n12 = n1 * n2;

      // Pair (12) & 3: x = c12 + n12*u === a3 (mod n3)
      const diff123 = (((a3 - c12) % n3) + n3) % n3;
      const inv123 = (((gcdExt(n12, n3).x) % n3) + n3) % n3;
      const u0 = (diff123 * inv123) % n3;
      const finalX = c12 + n12 * u0;
      const totalMod = n12 * n3;

      out.innerHTML = `
        <p><strong>📋 讲义标准分步代入法（Method of Repeated Substitution, Section 6.4）：</strong></p>
        <ol style="margin-top:8px;">
          <li>
            <strong>第一步（联立前两个方程）：</strong> 由 $x \\equiv ${a1} \\pmod{${n1}}$ 设 $x = ${a1} + ${n1}y$ $(y \\in \\mathbb{Z})$。代入第二个方程 $x \\equiv ${a2} \\pmod{${n2}}$：
            $$${a1} + ${n1}y \\equiv ${a2} \\pmod{${n2}} \\implies ${n1}y \\equiv ${diff12} \\pmod{${n2}}$$
            解得 $y \\equiv ${y0} \\pmod{${n2}}$，即 $y = ${y0} + ${n2}z$。代回得前两式合并结果：
            $$x = ${a1} + ${n1}(${y0} + ${n2}z) = ${c12} + ${n12}z \\implies x \\equiv ${c12} \\pmod{${n12}}$$
          </li>
          <li style="margin-top:8px;">
            <strong>第二步（与第三个方程联立）：</strong> 设 $x = ${c12} + ${n12}u$ $(u \\in \\mathbb{Z})$，代入第三个方程 $x \\equiv ${a3} \\pmod{${n3}}$：
            $$${c12} + ${n12}u \\equiv ${a3} \\pmod{${n3}} \\implies ${n12 % n3}u \\equiv ${diff123} \\pmod{${n3}}$$
            解得 $u \\equiv ${u0} \\pmod{${n3}}$，即 $u = ${u0} + ${n3}v$。代回得总通解：
            $$x = ${c12} + ${n12}(${u0} + ${n3}v) = ${finalX} + ${totalMod}v$$
          </li>
        </ol>
        <div style="margin-top:10px;padding:10px 14px;background:var(--bg-secondary);border-left:4px solid var(--accent-emerald);border-radius:6px;font-weight:700;">
          ✅ 最终通解 (Final Solution): $\\quad x \\equiv ${finalX} \\pmod{${totalMod}}$
        </div>
      `;
      window.APP.renderMathInContainer(out);
    },
    runCh6RsaLab() {
      const out = document.getElementById("ch6_rsa_out");
      if (!out) return;
      const p = Number(document.getElementById("rsa_p")?.value || "29");
      const q = Number(document.getElementById("rsa_q")?.value || "41");
      const e = Number(document.getElementById("rsa_e")?.value || "3");
      const m = Number(document.getElementById("rsa_m")?.value || "100");

      if (![p,q,e,m].every(isSafeInt) || p < 2 || q < 2 || p > 1000 || q > 1000 || p === q || !isPrime(p) || !isPrime(q)) {
        out.innerHTML = '<p>请输入两个不同的素数 p、q（2–1000）以及安全范围内的整数 e、m。</p>';
        return;
      }
      const N = p * q;
      const phi = (p - 1) * (q - 1);
      if (e < 1 || e >= phi || m < 0 || m >= N) {
        out.innerHTML = '<p>要求 1 ≤ e &lt; (p-1)(q-1)，且明文满足 0 ≤ m &lt; N。</p>';
        return;
      }
      const ext = gcdExt(phi, e);
      if (ext.gcd !== 1) {
        out.innerHTML = `<p style="color:var(--accent-rose);font-weight:700;">⚠️ 公钥指数 $e = ${e}$ 与 $(p-1)(q-1) = ${phi}$ 不互素（$\\text{hcf}=${ext.gcd} \\neq 1$），请更换 $e$！</p>`;
        return;
      }
      const d = ((ext.y % phi) + phi) % phi;
      const c = modPow(m, e, N).result;
      const decM = modPow(c, d, N).result;

      out.innerHTML = `
        <ol>
          <li><strong>公钥参数计算 (Public Key Generation):</strong> $N = pq = ${p} \\times ${q} = \\mathbf{${N}}$，欧拉乘积 $\\phi = (p-1)(q-1) = ${p - 1} \\times ${q - 1} = \\mathbf{${phi}}$。公钥为 $(N, e) = (${N}, ${e})$。</li>
          <li><strong>私钥 $d$ 求解 (Private Key via Extended Euclidean Algorithm):</strong> 解 $ed \\equiv 1 \\pmod{${phi}}$，即求 $${phi}x + ${e}y = 1$。<br/>
              由扩展欧几里得算法得：$(${ext.x}) \\cdot ${phi} + (${ext.y}) \\cdot ${e} = 1$，取正余数得私钥 <strong>$d = ${ext.y} \\bmod ${phi} = \\mathbf{${d}}$</strong>（验证：$e\\cdot d = ${e * d} = ${Math.floor((e * d) / phi)}\\times ${phi} + 1 \\equiv 1 \\pmod{${phi}}$）。</li>
          <li><strong>加密过程 (Encryption):</strong> 密文 $c = m^e \\bmod N = ${m}^{${e}} \\bmod ${N} = \\mathbf{${c}}$。</li>
          <li><strong>解密过程 (Decryption via Theorem 6.32):</strong> 恢复明文 $m = c^d \\bmod N = ${c}^{${d}} \\bmod ${N} = \\mathbf{${decM}}$ ✅</li>
        </ol>
      `;
      window.APP.renderMathInContainer(out);
    }
  });
})();

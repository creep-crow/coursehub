# CourseHub · 中英双语自学课程中心

**CourseHub (Bilingual Self-Study Course Hub)** 是一个零构建依赖、支持直接双击 `index.html`（`file://` 协议）离线运行或一键部署至 GitHub Pages 的多课程双语自学平台，内置结构化讲义精讲、强化题库、历年考题解析、交互可视化实验室，以及可选的五阶段苏格拉底式 **AI 助教工作台（LearnHarness）** 与本地安全代理/复算沙盒。

---

## 核心特性 · Key Features

- **零打包、离线即用（Zero-Build & Offline-First）**：纯原生 HTML / CSS / ES2020 模块架构，内置本地 KaTeX 数学公式渲染引擎，直接双击 `index.html` 即可在浏览器中流畅运行全部课程、搜索、错题/掌握进度追踪与交互实验室。
- **三语态即时切换（Seamless Bilingual Modes）**：全站支持 **中英对照（Bilingual）**、**中文精读（Chinese Only）** 与 **全英文（English Only）** 一键切换，配套多套学术浅色/深色主题。
- **四门完整双语课程包（4 Built-In Courses）**：
  - `J1AC` — **集合论、复数与整数**（Set Theory, Complex Numbers & Integers）：6 章精讲 + 6 个数论/复平面交互实验室 + 历年真题与评卷避坑解析。
  - `COMP-C` — **C 语言程序设计**（ANSI C Programming）：15 章系统精讲 + 15 个内存/指针/位运算交互沙盒 + 14 套实验练习与 16 个综合迷你项目。
  - `J1MFC` — **微积分的数学基础**（Mathematical Foundations for Calculus）：14 章实分析与微积分精讲 + 14 个 $\varepsilon$-$N$ / 达布和 / 泰勒逼近可视化实验室 + 研讨单与真题解析。
  - `J1SAS` — **数列与级数**（Sequences and Series）：6 章实数完备性、级数判敛与幂级数精讲 + 6 个分析可视化实验室 + 证明漏洞诊断与真题精解。
- **可插拔 AI 助教工作台（Optional LearnHarness AI Tutor）**：
  - 按 **Probe（诊断边界）→ Plan（依赖规划）→ Teach（单步推演）→ Practice（无剧透提取练习）→ Graph（概念依赖与命题图谱）** 推进学习，并支持划词**旁路追问（Side Ask）**。
  - 支持接入任意 OpenAI 兼容接口（DeepSeek、SiliconFlow、OpenAI、Ollama、LM Studio、本地网关等），未配置 API Key 时对原课程站点零影响。
- **本地安全网关与代码/数学复算沙盒（Optional Local Proxy & Verifier）**：
  - 仅依赖 Python 3.10+ 标准库的 `tools/harness_server.py`，将 API Key 隔离保存在系统用户目录（不进浏览器存储、不进仓库），并可选开启 `gcc` / `g++` / `Python + SymPy` 真实编译与数学复算校验（`lh_verify`）。

---

## 快速开始 · Quick Start

### 方式一：纯静态离线打开（最简 · 零环境依赖）

直接用现代浏览器打开仓库根目录下的 `index.html`（或部署到 GitHub Pages / 任意静态服务器）即可使用全部双语讲义、搜索、题库自测与交互实验室。

### 方式二：启动本地代理服务（推荐用于连接本地/公网大模型与持久化学习记录）

需要 **Python 3.10+**（仅使用标准库，无需 `pip install` 任何第三方包）：

```bash
# Windows（双击运行或在终端执行）
start_harness.bat

# macOS / Linux
chmod +x start_harness.sh
./start_harness.sh
# 或直接运行：
python3 tools/harness_server.py
```

启动后浏览器会自动打开 `http://127.0.0.1:8765/`。常用参数：

```bash
python3 tools/harness_server.py --port 8766          # 自定义端口
python3 tools/harness_server.py --data-dir ./my_data # 自定义本地学习数据存储目录
python3 tools/harness_server.py --enable-run         # 启动时开启本地 C/C++/Python 复算沙盒
```

> 安全说明：在本地代理模式下，API Key 与学习记录默认存储在系统用户目录（Windows 为 `%APPDATA%\SelfStudyHarness\`，macOS/Linux 为 `~/.local/share/SelfStudyHarness/`），绝不会写入项目目录。详见 [docs/LOCAL_GATEWAY.md](docs/LOCAL_GATEWAY.md)。

---

## 目录结构 · Project Structure

```text
coursehub/
├── index.html                  # 单页应用入口（支持 file:// 直开与静态部署）
├── start_harness.bat           # Windows 本地代理一键启动脚本
├── start_harness.sh            # macOS / Linux 本地代理启动脚本
├── DESIGN.md                   # 界面排版与视觉设计系统规范
├── assets/
│   ├── core/                   # 多课程注册中心、双语路由渲染引擎与全局样式
│   ├── harness/                # 可插拔 AI 助教工作台（LearnHarness）前端模块
│   └── vendor/katex/           # 本地离线 KaTeX 公式渲染库与字体
├── courses/
│   ├── registry.js             # 全站课程注册表（增删或排序课程只需改此文件）
│   ├── j1ac/                   # 集合论、复数与整数课程包
│   ├── c-lang/                 # C 语言程序设计课程包
│   ├── mfc/                    # 微积分的数学基础课程包
│   └── sas/                    # 数列与级数课程包
├── tools/
│   ├── new_course.py           # 一键生成新课程脚手架并自动注册
│   ├── validate.py             # JS 语法与课程清单完整性校验器
│   ├── harness_server.py       # Python 标准库本地代理、持久化与复算沙盒服务
│   ├── check_course.cjs        # 通用双语课程结构、KaTeX 公式配对与 C 代码编译校验
│   └── check_harness.cjs       # LearnHarness 单元与集成回归测试套件
└── docs/
    ├── ADDING_A_COURSE.md      # 三步接入新课程完整指南
    ├── AGENT_HARNESS_ARCHITECTURE.md # AI 助教架构与教学状态机设计说明
    └── LOCAL_GATEWAY.md        # 本地代理安全边界、密钥隔离与复算沙盒文档
```

---

## 三步添加新课程 · Adding a New Course

无需修改核心引擎，运行脚手架即可生成标准课程包模板并自动注册到 `courses/registry.js`：

```bash
python3 tools/new_course.py linalg "线性代数" "Linear Algebra" --code MATH201 --icon 📐
python3 tools/validate.py
```

完整字段规范与示例请参阅 [docs/ADDING_A_COURSE.md](docs/ADDING_A_COURSE.md)。

---

## 校验与测试 · Validation & Testing

```bash
# 1. 校验核心引擎与所有注册课程的脚本完整性与括号/模板字符串平衡
python3 tools/validate.py

# 2. 校验全部课程的数据结构、中英成对字段、唯一 ID 与 KaTeX 数学公式配对
node tools/check_course.cjs --all --stats

# 3. 运行课程内容与交互实验室回归测试
node tools/check_content.cjs
node tools/check_mfc.cjs
node tools/check_ac_feedback.cjs

# 4. 运行 AI 助教工作台（LearnHarness）与本地代理安全回归测试
node tools/check_harness.cjs
python3 -I tools/test_harness_server.py
```

---

## 开源许可 · License

本项目源码采用 [MIT License](LICENSE) 开源。内置公式渲染库 KaTeX 遵循其各自的 MIT 许可协议。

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
  - **手写草稿板（Sketchpad）**可用来写证明、画图或保留中间步骤。支持 25%–400% 缩放、平移和展开书写，也可拖动下边缘调整内嵌画板高度。
  - 支持 OpenAI Chat Completions（含兼容服务）、OpenAI Responses、Anthropic Messages 和 Gemini 原生接口。完成设置后即可使用模型助教；离线课程可直接打开。
- **本地安全网关与代码/数学复算沙盒（Optional Local Proxy & Verifier）**：
  - 仅依赖 Python 3.10+ 标准库的 `tools/harness_server.py`，将 API Key 隔离保存在系统用户目录（不进浏览器存储、不进仓库），并可选开启 `gcc` / `g++` / `Python + SymPy` 真实编译与数学复算校验（`lh_verify`）。

---

## 认知科学与学习工程设计 · Cognitive Science & Learning Engineering

在《数列与级数》里试一次**无提示提取练习**。遇到“通项趋于零，级数就一定收敛吗？”时，先选把握度，再在草稿板上写出理由。若你有九成把握答“是”，试着写出调和级数的前几项。它的通项趋于零，部分和却无界。这个反例说明通项趋于零只是收敛的必要条件。下次遇到陌生级数，试着在题目给出方法名称前，自己选一个判别法。这个例子展示的是练习方式，实际题目由助教生成。

| 学习机制 | 设计原理与实际行为 | 实现 |
| --- | --- | --- |
| 先修关系与诊断 | 同一路径的前提须同时满足（AND），不同路径可择一（OR）。模型计算已学集合的内、外边界，工作台展示外边界中可接着学的概念。模型也提供按预期信息增益选择贝叶斯探针的函数，实际诊断由助教沿先修链提问。 | [学习模型](assets/harness/learner_model.js) · [工作台](assets/harness/ui_workbench.js) · [诊断提示](assets/harness/prompts.js) |
| 间隔复习与间接证据 | 21 个系数的 FSRS 式模型根据作答和间隔估计回忆概率。通过一道题可给相关先修概念部分复习信用。浏览章节或操作实验室只增加少量掌握概率，每个概念的被动增量累计上限为 +0.10。 | [记忆模型](assets/harness/learner_model.js) · [课程事件](assets/harness/course_bridge.js) |
| 信心校准 | 工作台用分箱 Brier 分数和平均偏差对照自报把握度与作答结果。在深度模式中，把握度至少 75% 却未通过的作答可触发误解反驳策略。 | [校准面板](assets/harness/ui_workbench.js) · [策略选择](assets/harness/policy.js) |
| 错误规则与课程约定 | 模型跟踪反复出现的错误推理规则（mal-rules），区分再次犯错与成功避开错误。助教提示要求遵守当前课程的符号约定，例如 J1AC 的自然数从 1 开始，MFC 从 0 开始。 | [错误规则示例](courses/j1ac/misconceptions.js) · [学习模型](assets/harness/learner_model.js) · [课程约定提示](assets/harness/prompts.js) |
| 教学支架与独立提取 | 策略可选择先示范再逐步留白、先尝试再讲解（productive failure）、撤去提示后的迁移练习、反例纠错或考前冲刺。独立练习提示要求出题时隐去方法名称，学生可手写推理过程。 | [策略](assets/harness/policy.js) · [教学提示](assets/harness/prompts.js) · [草稿板](assets/harness/sketchpad.js) |
| 限时备考 | 有核心考纲映射的课程可设置考试日期与可用分钟数。规划器结合题目权重、预计回忆概率及所需先修知识，按每分钟预计得分增量安排复习，同时展示已有作答覆盖了多少考点。 | [规划算法](assets/harness/exam_planner.js) · [备考界面](assets/harness/exam_planner_ui.js) |

掌握概率、回忆率与预计得分均为模型估计。关于设计依据、使用条件与学习成效的证据边界，见[认知科学与学习工程设计说明](docs/COGNITIVE_SCIENCE_DESIGN.md)。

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

默认启动局域网模式，监听 `0.0.0.0:8765`。本机浏览器自动打开本机地址，其他受信设备可用终端列出的 LAN 地址访问同一份学习记录。只在本机使用时，请运行 `python3 tools/harness_server.py --local-only`，此时监听 `127.0.0.1:8765`。Windows 可用 `py -3` 替代 `python3`。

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
    ├── COGNITIVE_SCIENCE_DESIGN.md   # 学习机制、实现依据与证据边界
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

开发校验需要 Python 3.10+、Node.js 及 GCC/G++。从项目根目录运行下列命令，可看到每组测试的结果、跳过原因和耗时。完整的浏览器 DOM 与 IndexedDB 用例需要 `jsdom` 和 `fake-indexeddb`，工具会使用本地 `.wave-tools/node_modules` 或 `NODE_PATH` 中已有的模块。符号复算用例需要当前 Python 解释器可导入 SymPy。

```bash
python tools/verify_all.py
```

发布工具按公开文件清单生成 `release/coursehub-v1.0.1.zip`。归档包含 KaTeX 字体、四门课程、运行与测试工具及四份公开文档，教材、原卷和个人数据留在本机。工具只读检查既有发布检出和旧归档；若同名版本的内容不同，会保留原件并报告冲突。`--check-release` 会对照归档内各文件、在临时目录解压，再从解压后的项目运行全套校验。

```bash
python tools/build_release.py --output-dir ./staging
python tools/verify_all.py --check-release --release-dir ./staging

python tools/build_release.py
python tools/verify_all.py --check-release
```

---

## 开源许可 · License

本项目源码采用 [MIT License](LICENSE) 开源。内置公式渲染库 KaTeX 遵循其各自的 MIT 许可协议。

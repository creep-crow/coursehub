# Agent Harness 架构设计（修订版）

> 历史设计定稿于 2026-11-13。第 1–12 节保留当时的方案、分期计划与待决事项。
> 2026-12-04 运行说明：当前接口支持 OpenAI Chat Completions、OpenAI Responses、Anthropic Messages 和 Gemini native。代理默认启用 LAN 模式，`--local-only` 可限制本机访问。详见[本地代理说明](LOCAL_GATEWAY.md)。
> 参照：Eero Alvar《Agent Harness for Learning Things》与开源项目 `amosblomqvist/learnharness`（AGPL-3.0，本项目只借鉴方法与架构，不复制其代码）。
> 当前发布页的模块及加载顺序见[第 13 节](#13-当前实现与模块索引)。学习模型、策略门控、手写作答与备考预测见[认知科学与学习工程设计](COGNITIVE_SCIENCE_DESIGN.md)。

---

## 1. 目标与非目标

### 1.1 目标

视频的核心主张是：听 AI 讲一遍只会带来熟悉感，真正学会是目标结论从自己已经确信的事实中"理所当然"地推出来。为此，Harness 把 AI 从"问答机"改造成一个按阶段推进的教学流程：

1. **Probe（测边界）**：讲授前先找出学习者在每个前置概念上理解到哪里为止，同时收集答案、把握度和"思考框"里的自述。
2. **Plan（规划）**：从已掌握的事实到目标，求出最小依赖树，并作为课程地图展示出来。
3. **Teach（单步推演）**：每次只推进一个推理步骤，每步后跟一道检验题；发现误解，在当前步修好再往上搭。
4. **Practice（提取练习）**：另开独立会话，不点名考点出题；卡住时给最小提示；前置概念断了，先单独修这一块。
5. **Graph（知识图谱）**：把讲过的内容沉淀为"命题 + 推理链"，供后续会话复用。

另有一个贯穿全程的**旁路追问**：在任何讲义、真题或推演段落上划词提问，答案不打断主流程，也不剧透未揭晓的解答。

### 1.2 非目标

本方案不做以下事情：替代现有课程内容（讲义、题库、真题仍是权威来源）；做多用户或云端服务；做语音听写和联网检索。

### 1.3 不可破坏的约束

| 约束 | 来源 | 检查方式 |
| --- | --- | --- |
| 双击 `index.html`（`file://`）仍能运行全部现有功能 | `ADDING_A_COURSE.md` | 手工打开 + `validate.py` |
| 不改动任何 `courses/*` 现有数据、题目 ID、数组顺序 | 回归测试按下标取题 | `check_content.cjs` / `check_mfc.cjs` / `check_ac_feedback.cjs` |
| Harness 脚本加载失败时，原站点零影响 | 本文档第 6 节 | 删除 `assets/harness/` 后站点照常运行 |
| 不编造年份、题号、分值、讲义编号 | self-study-course-builder 质量底线 | 第 5.4 节护栏 |
| 让学习者补全代码时，必须同时给出对应知识点 | 用户长期偏好 | schema 必填 + 渲染层校验 |

---

## 2. 总体架构

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ index.html                                                               │
│  ├─ assets/core/hub.js      CourseHub + 新增 registerExtension() 扩展点    │
│  ├─ courses/registry.js                                                  │
│  ├─ assets/core/app.js      只调用扩展钩子，不含任何 Harness 逻辑             │
│  └─ assets/harness/*.js     通过 registerExtension 挂载（可整体缺失）         │
└───────────────┬──────────────────────────────────────────────────────────┘
                │
   ┌────────────┴─────────────┐
   │ 模式 A：直连                │ 模式 B：本地代理（推荐）
   │ 浏览器 → API（需目标支持CORS）│ 浏览器 → 127.0.0.1:8765 → API
   │ Key 存 sessionStorage      │ Key 只存在代理进程与 %APPDATA%
   └──────────────────────────┘ 代理同时提供：静态托管 / 持久化 / 可选复算沙盒
```

### 2.1 模块划分

| 文件 | 职责 | 依赖 |
| --- | --- | --- |
| `assets/harness/prompts.js` | 五个角色的系统提示词、工具 schema、XML 降级协议 | 无 |
| `assets/harness/sanitize.js` | Markdown → 安全 HTML（先转义、再白名单解析、最后交给 KaTeX） | 无 |
| `assets/harness/store.js` | 存储适配器（IndexedDB / 代理）、凭证、会话、图谱、证据日志 | sanitize |
| `assets/harness/llm.js` | OpenAI 兼容流式客户端、思考流剥离、双轨工具调用、错误分类 | store |
| `assets/harness/agent.js` | 教学状态机、工具结果配对、上下文组装与压缩、旁路追问、提取调度 | store, llm, prompts |
| `assets/harness/ui.js` | 工作台视图、作答区、依赖图、旁路窗、设置弹窗、卡片钩子 | 以上全部 |
| `assets/harness/harness.css` | 全部样式，选择器统一 `.lh-` 前缀 | `styles.css` 的 CSS 变量 |
| `tools/harness_server.py` | 可选本地代理，只用 Python 标准库 | 无 |
| `tools/check_harness.cjs` | 契约测试（伪造 SSE 服务端） | Node 内置模块 |

加载顺序固定为 `prompts → sanitize → store → llm → agent → ui`。每个文件只向 `window.LearnHarness` 命名空间挂一个子对象，不污染全局。

---

## 3. 安全模型

这是本次修订改动最大的部分。基本原则：**API Key 尽量不进浏览器；进了浏览器的数据，都假定可能被同源的其他页面读到。**

### 3.1 威胁与对策

| 威胁 | 场景 | 对策 |
| --- | --- | --- |
| 跨站请求本地代理 | 你浏览的任意网站在后台 `fetch('http://127.0.0.1:8765/...')` | 每次启动生成 32 字节随机令牌，代理托管页面时注入；所有 `/api/*` 校验 `X-LH-Token`；写请求要求 Origin 与通过校验的页面 Host 和端口匹配，读请求若带 Origin 也须匹配 |
| DNS 重绑定 | 恶意域名解析到 127.0.0.1 | 按监听模式校验 Host 和端口、客户端地址及同源请求 |
| 代理被当跳板（SSRF） | 让代理请求内网或任意地址 | `/api/proxy` 只转发到设置里登记过的 `baseUrl` 前缀；拒绝重定向 |
| 读取 Key | 调用 snapshot 接口，或读 localStorage | 代理模式：Key 只存在代理一侧，转发时再加 `Authorization`，任何接口都不返回 Key；直连模式：默认存 `sessionStorage`，勾选"记住"才进持久存储并显示风险提示 |
| `file://` 共享存储 | Chrome 中所有本地 HTML 共用一个 origin | 同上；文档里建议日常使用代理模式 |
| 远程代码执行 | 调用 `/api/run` 编译执行任意代码 | 默认关闭，设置里显式开启；临时目录、10 秒超时、64 KB 输出上限、禁止网络（Windows 下尽力而为，并如实写明限制） |
| AI 输出 XSS | 模型回复或导入笔记里夹带 `<img onerror>` | 一律经 `sanitize.js` 渲染，禁止把模型文本直接拼进 `innerHTML` |
| 备份泄露 Key | 导出 JSON，或打包 `docs/*.zip` | 导出时剔除 `auth` 与 `customHeaders`；持久化目录放在 `%APPDATA%\SelfStudyHarness\`，不放项目内 |

### 3.2 凭证与接口地址绑定

参照 LearnHarness 的做法：Key 和规范化后的 `baseUrl` 加认证模式（有 Key 或无 Key）一起绑定。修改 `baseUrl` 时，不会把旧 Key 自动发往新地址，必须重新输入或明确确认复用。本地模型（Ollama、vLLM、LM Studio）使用显式的"无密钥"模式，而不是靠识别 `localhost` 字符串猜测。

### 3.3 渲染管线

```text
模型文本 ─► 剥离 <think>/<lh_tool> ─► HTML 实体转义 ─► 白名单 Markdown
          （段落、列表、粗斜体、行内/块代码、表格、链接只允许 http/https）
        ─► 保护 $...$ / $$...$$ 不被 Markdown 改写 ─► KaTeX auto-render
```

KaTeX 渲染设置 `trust: false`，禁用 `\href`、`\url`、`\htmlClass` 等扩展命令。

---

## 4. 数据模型

### 4.1 三层分离

初版把"客观知识"和"学习者状态"混在一起，违背了 LearnHarness"图谱只存命题、不存能力评分"的原则。修订后分为三层：

| 层 | 内容 | 是否可分享 | 来源 |
| --- | --- | --- | --- |
| **课程依赖图** | 课程内概念之间真实的推导关系 | 是（属于课程内容） | 离线生成并人工核对，存为 `courses/<id>/graph.js` |
| **命题图谱** | 会话中讲过的命题与推理链 | 是 | 提取 → 审核 → 合并（第 5.5 节） |
| **学习者证据日志** | 在哪次诊断或检验里，对哪个节点，何时通过或失败，把握度多少 | 否（个人数据） | 作答区提交时自动写入 |

节点的"已掌握、边界、待修补"状态**不存储**，每次从证据日志推算：最近一次检验通过且把握度在 70 以上，记为 held；最近一次失败，记为 repair；有过通过记录但把握度低，记为 edge；没有任何证据，记为 unprobed。题库里手动点的"标记掌握"只作为弱信号显示，不参与推算。

### 4.2 稳定 ID

**已核实**：三门课共 226 个 concept（j1ac 32、c-lang 107、mfc 87），全部没有 `id` 字段。如果用数组下标作节点 ID，以后扩充章节时在中间插入一个概念，后面的节点就会错位，证据日志也会跟着指错对象。

修订方案：在依赖图文件里使用**内容指纹 ID**，即 `<courseId>:<chapterKey>:<sha1(type + labelEn)[:10]>`，概念标题不变，ID 就不变。长期建议是给 concept 增加只追加、永不复用的 `id` 字段（规则同题目 ID），并在 `check_course.cjs` 里校验唯一性。这一步属于课程内容变更，单独立项，不在第一期范围内。

### 4.3 课程依赖图文件格式

```js
// courses/j1ac/graph.js —— 由离线流程生成并核对，运行时只读
CourseHub.data("j1ac").graph = {
  version: 1,
  nodes: [
    { id: "j1ac:ch5:3f9a1c20be", chapter: "ch5", ref: "Lemma 5.14", labelZh: "裴蜀引理", labelEn: "Bézout's Lemma" }
  ],
  edges: [
    // premises 联合蕴含 conclusion；ref 必须能在讲义中找到
    { premises: ["j1ac:ch5:aa01...", "j1ac:ch5:bb02..."], conclusion: "j1ac:ch5:3f9a1c20be", ref: "Proof of Lemma 5.14, p.52" }
  ]
};
```

初版"同节概念按出现顺序首尾相连"的做法**取消**：出现顺序不等于依赖关系，而这些假边会作为"已掌握上下文"注入给 Teacher，可能误导教学。依赖图按 self-study-course-builder 技能的流程生成：子代理提取，独立子代理核对每条边的 `ref`，然后入库。课程还没有 `graph.js` 时，Harness 照常工作，只是不注入骨架上下文。

### 4.4 会话记录

```ts
ChatRecord {
  id, version: 1, courseId, chapterKey?, kind: "teach" | "practice",
  phase: "probe" | "teach" | "completed" | "practice",
  goal, bracket?: { concreteGoal, held[], edge[], notes },
  plan?: { goalTitle, nodes: [{ id, title, summary, deps[], conceptRef? }] },
  messages: Message[],          // 原生记录，带全部工具调用
  pending?: PendingQuestion,    // 每个会话最多一个待答问题
  sideThreads: { [key]: SideThread },
  summary?: string,             // 上下文压缩产物
  usage: { prompt, completion, calls }
}

PendingQuestion {
  toolCallId, toolName, kind: "probe" | "check" | "problem",
  payload, answeredOnce: boolean,   // 修复 tool_call_id 重复回复（第 9 节 #5）
  correctIndex?                     // 选择题本地判分，不进入学习者可见区域
}
```

依赖图节点只记 `id / title / deps / conceptRef`，**visited / held / repair 不写在节点上**，渲染时由消息记录和证据日志推算，避免初版"切到下一步就把上一步标成 done"的混淆。

### 4.5 存储后端

| 后端 | 用途 | 说明 |
| --- | --- | --- |
| IndexedDB（`lh-v1`） | 直连模式的主存储 | 每个会话一条记录，避免 localStorage 5MB 上限；写入失败要在界面上提示 |
| 代理 `%APPDATA%\SelfStudyHarness\` | 代理模式的主存储 | `chats/<id>.json`、`graph/*.jsonl`、`evidence.jsonl`、`settings.json`；`auth.json` 单独存放 |
| localStorage | 只放界面偏好 | 如旁路窗位置、上次打开的标签页 |
| BroadcastChannel `lh-sync` | 多标签页同步 | 一个标签页写入后广播会话 ID，其他标签页重新读取，消除"后写覆盖先写" |

思考过程（`reasoning`）只在当前会话的内存里完整保留，持久化时截断到 4 KB。

---

## 5. Agent 运行时

### 5.1 角色与工具

| 角色 | 工具 | 停顿点 |
| --- | --- | --- |
| Prober | `lh_pose_probe`、`lh_probe_done` | 出探测题后停下，等待作答 |
| Teacher | `lh_plan_init`、`lh_pose_check`、`lh_goal_reached` | 出检验题后停下 |
| Practitioner | `lh_pose_problem`、`lh_conclude_problem` | 出题后停下 |
| Side Helper | 无（单次流式调用） | 不进入主状态机 |
| Extractor | 无（要求输出 JSON） | 后台运行 |

schema 的修订点：

1. 当 `questionFormat` / `problemType` 为 `code_fill` 时，`knowledgePoints` 必须非空。渲染层再兜底检查一次，缺失时显示警告，并让模型补全（最多重试一次）。
2. 选择题增加 `correctIndex`。浏览器打乱选项后在本地判分，判分结果连同学习者的思考框一起交给模型。
3. `lh_pose_check` 的 `nodeId` 必须是当前依赖图里存在的节点，否则作为工具错误返回给模型修正。
4. 所有引用课程内容的字段（`conceptRef`、`sourceRef`）必须是已存在的题目 ID 或 concept 指纹 ID，界面会校验；查不到就显示"未核实"标记。

### 5.2 一个回合的执行

```text
runTurn(chat):
  1. 若 chat.pending 存在且未回复 → 拒绝（作答区负责提交）
  2. 同步旁路追问：把上次水位线之后的新问答，作为带来源标注的 user 消息追加
  3. 组装上下文（5.3）
  4. 流式调用模型；实时更新界面
  5. 规范化工具调用：
     - 一条消息里出现多个提问类工具 → 只保留第一个，其余补一条
       {"error":"only one pending question allowed"} 工具结果
     - 参数校验失败 → 补工具错误结果，回到第 4 步（每回合最多 2 次）
  6. 执行工具：
     - lh_probe_done → 切到 Teacher，补工具结果，回到第 3 步
     - lh_plan_init（同一条消息里没有检验题）→ 补工具结果，回到第 3 步
     - 提问类工具 → 写入 chat.pending，结束回合
  7. 本阶段应当出题却没有任何工具调用 → 改用 XML 协议重试一次；
     仍然没有 → 显示通用自由作答框（pending.kind = "free"）
  8. 持久化；必要时触发后台提取
  每个回合内部最多 4 次模型调用，超过就停止并提示
```

### 5.3 上下文组装与压缩

每次请求发送以下内容（按此顺序）：

1. 角色系统提示词（用户可在设置里查看和修改）。
2. 会话语言偏好（跟随站点的中英文切换）。
3. 课程约定摘要（取 `overview.habitsZh` 前 600 字，例如 j1ac 约定 ℕ 从 1 开始、mfc 约定 0 ∈ ℕ）。
4. 聚焦章节的节目录（只有标题和概念名，不含正文）。
5. 依赖图片段：只取当前依赖图节点在课程依赖图里的直接前驱。
6. Prober 交接的诊断结果。
7. 消息记录：`summary` 加上最近 12 条原生消息。

**压缩触发**：估算 token 数（中文按每字 1 token、英文按每 4 字符 1 token 粗算）超过模型上下文预算的 70% 时，由模型把较早的已完成步骤压成摘要，保留依赖图和最近的检验结果。预算可在设置里填写，默认 16k；本地小模型建议 8k。

### 5.4 准确性护栏

这个项目的底线是"可追溯、可复算、不编造"，而实时 AI 讲解恰恰最容易编出定理编号和考试年份。护栏分三层：

1. **提示词层**：所有角色都追加一段固定说明——不得编造年份、题号、分值、讲义编号；引用课程内容时只能使用上下文里给出的 ID；不确定时直接说明不确定。
2. **界面层**：回复里出现 `j1ac-ch5-q3` 这类题目 ID 或 `Lemma 5.14` 这类讲义编号时，对照课程数据校验。查到的显示为可点击链接，跳转到原题；查不到的加上"未核实"标记。
3. **复算层（第三期，需要代理）**：Teacher 断言 C 程序的输出或具体数值结果时，可以调用 `lh_verify` 工具，在代理沙盒里用 `gcc -std=c11` 或 Python/SymPy 实际运行，再把结果返回给模型。

### 5.5 命题提取流水线

```text
已完成的推演 ─► Extractor：提出候选命题与推理链（JSON）
            ─► 身份审核：只看候选命题和同课程的现有节点，判断"相同 / 不同"
            ─► 待确认收件箱：在图谱页逐条确认、修改或丢弃
            ─► 确定性合并：解析 ID、去重推理链、记录来源会话
```

修订点：合并**严格限制在同一门课程内**（初版用 `global` 模式时会跨课程比对，可能把 j1ac 和 mfc 关于 ℕ 的两条相反约定合成一个节点）。跨课程关系需要显式建边，并标注 `crossCourse: true`。默认不自动入库，必须经过收件箱确认。

### 5.6 旁路追问

旁路追问是一次不带工具的单次流式调用，不占用主回合的锁。传给模型的上下文只包含学习者当前**能看到的**内容：未展开的 `solution`、`committedSolution`、`correctIndex` 一律剔除。在会话里发起的追问，下一次主回合会以"旁路问答记录"的形式同步给 Teacher，带水位线，不会重复发送。在课程卡片上发起的追问独立保存，以卡片 ID 为键。

---

## 6. 与现有引擎的集成

### 6.1 扩展点

在 `hub.js` 里新增一个 API，模式与现有的 `registerLabs` 相同：

```js
CourseHub.registerExtension({
  id: "harness",
  views: { harness: (ctx) => html },           // 新增路由 #/<courseId>/harness
  navItems: (ctx) => [...],                    // 侧栏追加入口
  cardActions: (ctx, card) => html,            // 概念卡/题目卡底部追加按钮
  headerControls: () => html,                  // 顶栏追加 AI 状态按钮
  afterRender: (ctx, container) => void        // 绑定事件、渲染公式
});
```

`app.js` 的改动只有三处：路由白名单查询已注册视图；渲染卡片时调用 `cardActions`；`render()` 末尾调用 `afterRender`。每个调用都包在 `try/catch` 里。没有任何扩展注册时，这些钩子返回空字符串，**页面输出与现在逐字节一致**。可以用一个快照测试来保证这一点。

`cardActions` 收到的 `card` 对象包含 `{ kind: "concept" | "practice" | "lecture" | "pastExam", courseId, chapterKey, id | fingerprint, title, visibleText }`。`visibleText` 由引擎生成，天然不含未展开的解答。

### 6.2 index.html

只追加一个 `<link>` 和六个 `<script defer>`，放在 `app.js` 之后。现有标签一个都不改。

### 6.3 校验工具

| 工具 | 改动 |
| --- | --- |
| `tools/validate.py` | 核心文件清单增加 `assets/harness/*.js`（**已核实**：目前只检查 `hub.js`、`app.js`、`registry.js` 三个文件） |
| `tools/check_course.cjs` | 课程有 `graph.js` 时，校验节点指纹能对上实际概念、边的端点都存在、图中无环 |
| `tools/check_harness.cjs`（新增） | 见第 8 节 |

---

## 7. 本地代理 `tools/harness_server.py`

只用 Python 标准库，通过 `start_harness.bat` 一键启动，启动后自动打开 `http://127.0.0.1:8765/`。

| 接口 | 说明 |
| --- | --- |
| `GET /` | 托管项目静态文件，并在 `index.html` 里注入令牌 |
| `GET /api/health` | 返回版本号，以及 gcc、python 是否可用 |
| `POST /api/chat` | 转发流式请求到已登记的 `baseUrl`，由代理加上 `Authorization` |
| `GET /api/models` | 转发模型列表请求 |
| `GET/PUT /api/store/<collection>/<id>` | 持久化会话、图谱、证据日志 |
| `PUT /api/auth/<profileId>` | 只写不读，前端永远拿不到 Key |
| `POST /api/run` | 默认关闭，开启后为 C/C++/Python 复算沙盒 |

全部 `/api/*` 都受第 3.1 节的访问检查保护。代理默认监听 `0.0.0.0:8765`，可用 `--local-only` 改为 `127.0.0.1:8765`。

---

## 8. 测试与验收

### 8.1 `check_harness.cjs` 必须覆盖的用例

| 用例 | 验证内容 |
| --- | --- |
| SSE 解析 | 分块边界跨越 `data:` 行；`reasoning_content` 和 `<think>` 都能被剥离；非流式 JSON 响应也能处理 |
| 工具降级 | 服务端返回 400 时切换 XML 协议；服务端静默丢弃 `tools` 时也能切换（#7） |
| 配对完整性 | 请求提示后再次作答，同一个 `tool_call_id` 只回复一次（#5） |
| 多重提问 | 一条消息里有两个 `lh_pose_probe`，只保留一个，另一个被补上错误结果（#6） |
| 状态机 | Probe → `probe_done` → `plan_init` → `pose_check`，三次模型调用内完成，并正确停在作答区 |
| 代码补全 | `code_fill` 缺少 `knowledgePoints` 时会触发补全重试 |
| 净化 | 一组 XSS 载荷全部被转义；KaTeX 公式不受转义影响 |
| 合并隔离 | j1ac 和 mfc 的同名命题不会被合并（#8） |
| 零影响 | 不加载 harness 时，`app.js` 渲染输出与基线快照一致 |

### 8.2 每期的验收门槛

`validate.py`、`check_course.cjs --all`、三套既有回归测试、`check_harness.cjs` 全部通过，且 error 数为 0、warning 数不增加；亮色和暗色主题下各截图检查一次工作台和旁路窗。

---

## 9. 审核结论对照表

初版方案的 19 条问题及其在本文档中的处理位置：

| # | 问题 | 级别 | 处理 |
| --- | --- | --- | --- |
| 1 | 本地代理没有身份校验，任意网站都能调用 | P0 安全 | §3.1 令牌 + Origin + Host 校验 |
| 2 | Key 存在浏览器里，`file://` 下所有本地页面共享 | P0 安全 | §3.1 代理持有 Key；直连默认 sessionStorage |
| 3 | AI 输出直接 `innerHTML`，存在 XSS | P0 安全 | §3.3 渲染管线 |
| 4 | 导出备份时 `customHeaders` 里的密钥没有剔除 | P0 安全 | §3.1 |
| 5 | 请求提示后再次作答，同一个 `tool_call_id` 被回复两次 | P0 缺陷 | §4.4 `answeredOnce`、§8.1 |
| 6 | 一条消息里出现多个提问工具，会话卡死 | P0 缺陷 | §5.2 第 5 步 |
| 7 | 中转站静默丢弃 `tools` 时，作答区不出现 | P0 缺陷 | §5.2 第 7 步 |
| 8 | 用 `global` 模式时跨课程误合并命题 | P0 缺陷 | §5.5 |
| 9 | 图谱里混入了"掌握度打分" | P1 方法论 | §4.1 三层分离 |
| 10 | 骨架依赖边按出现顺序硬连，不是真实推导 | P1 方法论 | §4.3 离线生成并核对 |
| 11 | concept 没有稳定 ID | P1 数据 | §4.2 内容指纹 |
| 12 | 依赖图节点把"讲过"和"掌握"混为一谈 | P1 方法论 | §4.4 状态不写入节点，由记录推算 |
| 13 | 选择题交给模型判分 | P1 方法论 | §5.1 `correctIndex` 本地判分 |
| 14 | 提取器缺少审核环节 | P1 质量 | §5.5 审核 + 收件箱 |
| 15 | 缺少准确性护栏 | P1 质量 | §5.4 |
| 16 | 上下文与存储会超限 | P1 工程 | §5.3 压缩、§4.5 IndexedDB |
| 17 | 多标签页互相覆盖 | P1 工程 | §4.5 BroadcastChannel |
| 18 | 直接修改 `app.js` 耦合过深 | P1 工程 | §6.1 扩展点 |
| 19 | 校验工具没有覆盖新文件 | P1 工程 | §6.3、§8 |

---

## 10. 分期计划

### 第一期：可用的教学闭环（直连模式）

API 设置（多配置、无密钥模式、拉取模型列表、连接测试）；流式客户端与双轨工具调用；`sanitize.js`；扩展点与卡片钩子；Teacher 会话的完整闭环，包括 Probe、依赖图、单步检验和作答区（答案、把握度、思考框）；卡片和划词旁路追问；IndexedDB 存储；`check_harness.cjs`。

完成标准：在 DeepSeek 或任一 OpenAI 兼容接口上，从 j1ac 的"裴蜀引理"卡片发起推演，能走完探测、规划、至少三步检验，刷新页面后会话完整恢复。

### 第二期：练习与图谱

Practitioner 会话（不点名出题、最小提示、前置隔离、本地判分）；学习者证据日志与状态推算；j1ac 先行试点 `graph.js`（6 章，规模最小），验证流程后再推广到 c-lang 和 mfc；命题提取流水线与收件箱；图谱可视化页面；上下文压缩。

### 第三期：本地代理与复算

`harness_server.py` 及完整安全校验；代理持有 Key；文件持久化与多标签页同步；`lh_verify` 复算沙盒（gcc、Python/SymPy）；界面层引用校验。

---

## 11. 现有草稿文件的处置

`assets/harness/` 下已有四个中断前写的原型文件（`prompts.js`、`store.js`、`llm.js`、`agent.js`）以及 `harness.css`。它们没有被 `index.html` 引用，对当前站点没有任何影响。

这些文件包含第 9 节 #5、#6、#8、#9、#10、#12 的问题，**只作为原型参考，第一期按本文档重写，不直接沿用**。其中可以保留的部分有：`prompts.js` 的提示词正文（需要补上 §5.4 的护栏段落）、`llm.js` 的地址解析与 SSE 解析逻辑（需要补上 #7 的处理）、`harness.css` 的视觉方向。

---

## 12. 待决事项

| 事项 | 默认选择 | 需要确认的原因 |
| --- | --- | --- |
| 给 concept 增加 `id` 字段 | 第一期先用内容指纹，暂不改课程数据 | 涉及 226 个条目的课程内容变更 |
| `graph.js` 的生成工作量 | j1ac 先行试点 | 每门课需要一轮"提取 + 独立核对" |
| KaTeX 依赖 CDN | 保持现状 | 离线时公式无法渲染；若需要可改为本地托管 |
| 复算沙盒在 Windows 下的隔离强度 | 只做超时、输出上限和临时目录 | 标准库无法实现真正的进程隔离，文档中如实说明 |

---

## 13. 当前实现与模块索引

发布页通过 `defer` 依序加载脚本，课程包则按需载入。下表自上而下、每行从左至右列出页面中的脚本顺序，同一行按职责归组。先看哪一层，取决于要追踪的是作答记录、教学动作，还是页面上显示的数字。[页面入口](../index.html) · [认知科学与学习工程设计](COGNITIVE_SCIENCE_DESIGN.md)

| 加载顺序 | 脚本 | 职责 |
| --- | --- | --- |
| 1–5 | `assets/vendor/katex/katex.min.js` → `assets/vendor/katex/contrib/auto-render.min.js` → `assets/core/hub.js` → `courses/registry.js` → `assets/core/app.js` | 本地公式渲染、课程注册与按需加载、基础页面与路由。 |
| 6–9 | `themes.js` → `prompts.js` → `sanitize.js` → `citations.js` | 从此行起均在 `assets/harness/`。依次提供主题、角色与工具契约、渲染净化、引用解析。 |
| 10–12 | `learner_model.js` → `policy.js` → `verifier.js` | 估计掌握与记忆、选择教学策略与校验工具门控、检查可复核题目与作答。[模型](../assets/harness/learner_model.js) · [策略](../assets/harness/policy.js) · [核验](../assets/harness/verifier.js) |
| 13–16 | `store.js` → `llm.js` → `view.js` → `agent.js` | 持久化会话与证据，按 OpenAI Chat Completions、OpenAI Responses、Anthropic Messages 或 Gemini 原生协议调用模型，为页面与模型分别投影会话，再调度诊断、讲授、练习和作答。[证据存储](../assets/harness/store.js) · [会话运行时](../assets/harness/agent.js) |
| 17–20 | `knowledge.js` → `exam_planner.js` → `graph_ui.js` → `sketchpad.js` | 从已完成对话提取候选命题供确认，推算考试日得分和复习闭包，展示图谱，记录与导出手写笔迹。[命题提取](../assets/harness/knowledge.js) · [规划](../assets/harness/exam_planner.js) · [手写](../assets/harness/sketchpad.js) |
| 21–26 | `ui_mathpad.js` → `ui_modals.js` → `ui_dock.js` → `ui_workbench.js` → `ui_shell.js` → `ui.js` | 数学输入、对话框、作答坞、推演与练习工作台、外壳，最后由 UI 入口装配。[作答坞](../assets/harness/ui_dock.js) · [工作台](../assets/harness/ui_workbench.js) |
| 27–28 | `exam_planner_ui.js` → `course_bridge.js` | 将日期和时间预算接入规划器；将课程卡片、浏览、实验及自评事件接入学习状态和锚定会话。[备考页面](../assets/harness/exam_planner_ui.js) · [课程桥接](../assets/harness/course_bridge.js) |

备考规划器用 FSRS 回忆率估算有证据概念的就绪程度。最近一次作答失败时，规划器将回忆率乘以该概念的贝叶斯掌握概率，直到后续证据表明已修复。这样，刚答错一道题不会因复习时间很近而显示已准备好。[备考规划器](../assets/harness/exam_planner.js)

追踪一道题时，可以从课程的 `graph.js`、`misconceptions.js` 和 `exam_blueprint.js` 查到概念、错规则与考试条目的稳定 ID，再沿 `agent` 或 `course_bridge` 查证据如何写入，最后通过 `learner_model` 和 `exam_planner` 复算页面显示。开头的 MFC 学习者示例提供了带题目、假设和中间值的完整演算。[设计指南](COGNITIVE_SCIENCE_DESIGN.md)

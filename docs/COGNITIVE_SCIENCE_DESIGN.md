# CourseHub 如何判断下一步学什么

一名学生以 90% 的把握回答「连续的函数在该点一定可导」。导师此时需要弄清两件事：他是否记反了定理的方向，以及他能否从导数定义找出反例。前者适合用选择题诊断，后者需要让他亲自写出差商。两种作答给出的证据不同，下一步教学也应随之改变。

本文从这个 MFC 课程实例出发，追踪证据如何进入学习者模型、推演会话和备考规划。课程图记录概念之间的关系，个人状态保存在各课程的 `overlay` 中。以下概率、阈值和预计分均可由代码复算；评估它们对真实学生的预测精度或学习效果，还需要独立的学生作答和延迟测验数据。[课程图](../courses/mfc/graph.js) · [学习者模型](../assets/harness/learner_model.js) · [架构与加载顺序](AGENT_HARNESS_ARCHITECTURE.md#13-当前实现与模块索引)

## 1. 从一次高把握度错答开始

真实课程卡 `mfc:ch4:e3816e98` 对应定理 4.7 与例 4.8。下面的两次作答是演算情境，采用课程中的命题与反例。假设该节点从未被浏览或作答，掌握先验为 0.20；学生在深度模式中完成两题，中间恰好相隔一天。[概念与先修边](../courses/mfc/graph.js) · [错规则 M-MFC-CONT-DIFF](../courses/mfc/misconceptions.js)

| 学生和导师做了什么 | 这一步提供什么证据 |
| --- | --- |
| 第一次，四选一，学生选「连续必可导」，把握度 90%。 | 设已掌握者失手率为 0.08，未掌握者猜中率为 1/4。答错后的掌握概率为 `0.20×0.08 / (0.20×0.08 + 0.80×0.75) ≈ 0.0260`。评分为 Again，初始稳定度 `S=0.212` 天、难度 `D=6.4133`。 |
| 同一节点的最新结果是高把握度错答，导师进入误解反驳，要求用定义检验 `f(x)=abs(x)` 在零点的情形。 | 学生先写 `f(0)=0` 和 `lim(x→0) f(x)=0`，再写 `h>0` 时差商为 `1`、`h<0` 时为 `−1`。左右极限不同，函数在零点连续，但导数不存在。教师可据此定位原来颠倒的蕴含方向。 |
| 第二天换成「判断 `g(x)=abs(x−2)` 在 2 处的可导性，写出依据」，学生独立构造两个单侧差商，把握度 70%，评为通过。 | 对这次无选项、无提示的构造题，默认猜中率为 0.02。后验由约 0.0260 升至 **0.5509**，评分为 Good；`fsrsReview` 得 `S≈1.8868` 天、`D≈6.4079`。`held` 还要求本次通过且后验至少 0.80。 |

这两次预测的 Brier 分数是 `(0.90² + (0.70−1)²)/2 = 0.45`。平均把握度 80%，实际通过率 50%，偏差为 +30 个百分点。样本只有两条，足以请学生回看第一次作答，却还达不到窗口告警所需的样本数。普通四选一的答案键只能说明选错；只有提交的证据另含匹配到的错规则 ID，才会同时增加该规则的激活值。[评分与校准](../assets/harness/learner_model.js) · [判题与策略输入](../assets/harness/agent.js)

## 2. 哪一道题最值得问

**知识空间理论（Knowledge Space Theory, KST）**把学生已经能够解决的项目表示成集合 $K$。课程维护者用推定关系（surmise relation）给出哪些概念可作另一个概念的先修。`buildSurmiseGraph` 把同一 `premises` 数组读作 AND，把通向同一 `conclusion` 的多条路线读作 OR。例如上例的定理卡有一条四前提的完整边，其中包括差商定义 `mfc:ch4:e56e4a49`。`partial: true` 表示只支持卡片的部分内容；判定硬先修是否齐备时只用完整边。没有任何入边的节点获得空前提子句。[课程边及其来源](../courses/mfc/graph.js) · [buildSurmiseGraph、computeFringes](../assets/harness/learner_model.js)

**外边界（outer fringe）**是当前可再加入一个的未知项目：有完整先修路线时，至少一条路线的全部前提须已在 $K$ 中。若一个节点的入边全为 `partial`，它没有硬先修约束；只要 $K$ 非空且尚未包含该节点，代码也将它列入外边界。**内边界（inner fringe）**是可以从 $K$ 移除、且其余每个项目仍保有支持的项目。例如仅有 `A → B` 的小图中，若 $K=\{A\}$，外边界为 $\{B\}$，内边界为 $\{A\}$；若 $K=\{A,B\}$，内边界就只有 $B$。实现对空集直接返回图的根节点作为外边界。工作台从个人 `held` 节点组成 $K$，侧栏最多展示两个外边界链接；图谱也读取外边界。实际 `held` 源于逐项证据，独立观测可能使集合暂时缺少某个先修。[工作台 calibrationRail](../assets/harness/ui_workbench.js) · [图谱](../assets/harness/graph_ui.js)

有多项可问时，可比较它们的**期望信息增益（expected information gain）**。设 $p$ 为当前掌握概率，$s=P(错\mid掌握)$ 为失手率，$g=P(对\mid未掌握)$ 为猜中率，则答对概率 $q=p(1-s)+(1-p)g$。两个可能的后验分别为

$$p_+=\frac{p(1-s)}{q},\qquad p_-=\frac{ps}{1-q}.$$

若 $H(p)=-p\log_2p-(1-p)\log_2(1-p)$，一次提问预计减少的不确定性为 $H(p)-qH(p_+)-(1-q)H(p_-)$。上例第一题的 $q=0.384$，增益约为 **0.2314 bit**。默认 $s=0.08$，自定义值限制在 $[0.02,0.15]$；有 $k\ge2$ 个选项时 $g=1/k$，其余为 0.02。这些参数是简化的回答模型，假设各节点的掌握因素可独立估计，同一先验也可能因题型不同而产生不同后验。[bayesianUpdate、selectOptimalProbe](../assets/harness/learner_model.js)

`selectOptimalProbe` 在指定目标及其三层以内祖先中选单次增益最大者；没有目标时扫描全图。真实会话中的 Prober 接受提示词指导，按前置链缩小范围，并通过 `lh_pose_probe` 出题。页面没有逐题调用这个最大增益选择器，诊断路径仍受题目生成与学生回答影响。[诊断角色契约](../assets/harness/prompts.js) · [会话运行时](../assets/harness/agent.js)

## 3. 答对以后，哪些知识还需要复习

`p` 描述掌握的后验估计，记忆稳定度（stability）$S$ 以天计，难度（difficulty）$D$ 限制在 1–10。FSRS 式模型用 21 个固定权重，根据上次复习距今的天数 $t$ 计算可提取率（retrievability）。令 $d=0.1542$，$F=0.9^{-1/d}-1$，则

$$R(t,S)=(1+Ft/S)^{-d},\qquad t(r)=S\,(r^{-1/d}-1)/F.$$

这样 $R(S,S)=0.9$，所以 `S=5` 的直接含义是模型预计五天后仍有 90% 的提取率。`S=0` 表示尚无直接复习状态，函数返回 0。`fsrsReview` 对不足一天的复习、至少一天后的遗忘、至少一天后的成功分别更新 $S$，并按评分更新 $D$。这是一套固定参数下的预测。[fsrsRetrievability、fsrsInterval、fsrsReview](../assets/harness/learner_model.js)

| 作答证据（按优先顺序） | mapObservationToGrade |
| --- | --- |
| 学生显式跳过或查看答案并标记为 override | 跳过记忆评分 |
| 不知道、失败、触发错规则 | 1 · Again |
| 部分正确，或通过时用过提示、把握度低于 60% | 2 · Hard |
| 通过、零提示、把握度至少 80%、迁移层级至少 3 | 4 · Easy |
| 其余通过 | 3 · Good |

评分读取证据里实际提供的字段，缺少提示次数按 0、缺少把握度按 60 处理。教学提示词还要求结合理由并用 70% 判断诊断回答是否充分；那是给导师的作答评价规范。`applyEvidenceToOverlay` 将 `partial` 作为未通过更新贝叶斯后验，却可以同时给一次 Hard 记忆评分。首次可评作答启动 $S,D$，重复证据 ID 被跳过。[证据更新](../assets/harness/learner_model.js) · [教学评价规范](../assets/harness/prompts.js) · [记录投影](../assets/harness/store.js)

**解一道综合题也可能练到先修。** 通过直接作答后，`propagateFIRe` 沿先修边向上最多三层，完整边每层乘 0.6，部分边乘 0.3；路径权重低于 0.15 即剪枝，同一祖先只取最强路径。对已经复习过的祖先，间隔不足一天或自身 $R>0.95$ 时跳过；其余按路径权重混合本次复习产生的 $S$ 变化，隐式信用累计到 1 才前移复习时间。对尚无 $S$ 的祖先只将 $p$ 的下限提高至 `0.55×权重`。因此，即使解对上例的综合题，也不能断言学生已经独立掌握了所有前提。[propagateFIRe](../assets/harness/learner_model.js)

**先修变弱会怎样？** `computePrereqReadiness` 对每条完整路线取最弱前提，再在路线间择优；前提取 $pR$，未复习过的前提取 $p$。`computeEffectiveRetrievability` 另算目标自身 $R$ 乘最佳路线的支持度。一条含 $m$ 个前提的边，其支持度为 $\prod_i u_i^{w/m}$，完整边 $w=0.6$、部分边 $w=0.3$；有复习记录时 $u_i$ 递归取前提的有效可提取率，未复习用 `max(0.75,p)`，若该无稳定度状态带有失败标记则用 0.35。由此前提薄弱会降低应用该概念的预测，但不同路线允许补偿。库还提供 `blameAttribution` 查找已有复习记录且自身 $R<0.75$ 的最弱直接前提，它给出补测候选，不能单凭一次错误确定根因。[学习者模型](../assets/harness/learner_model.js)

**阅读也留下痕迹，但能提供的证据很少。** 课程桥接器监听章节浏览及实验交互，对相关节点每次最多增加 0.02 的 $p$，每节点被动信用累计上限为 0.10。库对显式 `worked_example` 输入支持每次 0.05；当前桥接订阅传入 `chapter` 或 `lab`。这些事件保留原有 $S,D$、复习时间和 `held`。勾选「掌握」走另一条自评证据路径；无概念映射的习题使用自己的锚点，且自评不进入带置信度的校准样本。[课程事件与锚点](../assets/harness/course_bridge.js) · [applyPassiveExposure](../assets/harness/learner_model.js)

## 4. 区分「以为自己会」和「反复用错同一条规则」

**校准（calibration）**关心学生的预测有多准。带六档把握度的作答坞提供 0、30、50、70、90、100%；冲刺模式允许留空。`computeBrierCalibration` 默认取最近 30 条有效记录，排除 override、「不知道」、未动把握度控件以及缺少有效预测的记录。`pass` 记 $y=1$，`partial` 或 `fail` 记 $y=0$；旧记录的预测值就近归入六档。分数越低，表示预测与这批通过结果越接近。[作答坞 confidenceRail](../assets/harness/ui_dock.js) · [校准算法](../assets/harness/learner_model.js)

设第 $b$ 档的预测为 $f_b$、实际通过率为 $o_b$、样本占比为 $w_b$，总通过率为 $\bar o$。Brier 分数可拆成三项：

$$BS=\underbrace{\sum_b w_b(f_b-o_b)^2}_{REL}-\underbrace{\sum_b w_b(o_b-\bar o)^2}_{RES}+\underbrace{\bar o(1-\bar o)}_{UNC}.$$

`REL` 是各档的校准误差，`RES` 表示不同预测档能否区分实际通过率，`UNC` 来自样本自身的通过比例。开头两条记录给出 `0.45 − 0.25 + 0.25 = 0.45`。库在 $N\ge10$ 且平均预测减通过率至少 0.15 时标记高估；在 $N\ge15$、`UNC>0` 且 `RES<0.1×UNC` 时标记区分度低。工作台侧栏展示 Brier 和偏差，单题高信心错误另走教学策略：同节点最近一次把握度至少 75% 且未通过时，深度模式优先反驳误解。4、24 小时后的复测来自策略配置与提示词，是建议的重访时机。[工作台](../assets/harness/ui_workbench.js) · [regimeFor](../assets/harness/agent.js) · [策略优先级](../assets/harness/policy.js)

**错规则（mal-rule）**记录一种可重现的错误推理，例如「连续蕴含可导」，而非笼统的「微分学薄弱」。`recordMalRuleHit` 将当时的有效激活值 $a$ 提高到 $a+0.5(1-a)$；明确的抵抗证据 `malRuleResisted` 调用 `recordMalRuleResist`，立即将当前激活减半并保存被压下的差额 $u$。以后经过 $t$ 天，有效值为

$$a_{\rm eff}(t)=a_{\rm after}+0.45u(1-e^{-t/7}).$$

七天是时间常数，45% 是长期最多恢复的差额比例。例如首次命中使激活从 0 到 0.5，随即抵抗使它降到 0.25；七天后约为 0.3211，长期趋于 0.3625。运行时可记录核验器返回的首个匹配规则；一次普通答对不会自动产生抵抗字段。`activeRules` 按课程、目标节点及规则自身 `kappa`（缺省 0.25）筛选，再将活跃规则送入决策。[激活与抵抗](../assets/harness/learner_model.js) · [规则筛选与写入](../assets/harness/agent.js)

课程约定是排查误解的重要上下文。MFC 把 0 计入自然数，未注明底数的 `log` 指自然对数；J1AC 与 SAS 的自然数从 1 起。学生从另一门课带来不同记法时，一个有效的追问是「本题如何定义起点？」。库函数 `checkConventionBleed` 针对有限的声明、成员关系与上下文做匹配，给显式幂级数、等比级数的起标留有例外；导师也能读取课程约定与错规则目录。该函数未接到逐条输入的通用文本判分路径。[MFC 规则](../courses/mfc/misconceptions.js) · [J1AC 规则](../courses/j1ac/misconceptions.js) · [SAS 规则](../courses/sas/misconceptions.js) · [约定检测函数](../assets/harness/learner_model.js)

## 5. 从示范过渡到独立作答

`regimeFor` 汇总目标节点的后验、已通过的最高迁移层级、最近结果、先修准备度及错规则激活。元素交互度（element interactivity）优先取课程节点值，缺省为 `1 + 单条入边的最大前提数`。`selectRegime` 按下表自上而下取首个匹配项。阈值是教学设计选择。[会话决策](../assets/harness/agent.js) · [策略函数](../assets/harness/policy.js) · [角色指令](../assets/harness/prompts.js)

| 模式 | 何时进入 | 学生实际要做什么 |
| --- | --- | --- |
| EXAM_SPRINT · 考前冲刺 | 学生选择 sprint，优先于其余条件 | 直接练习，按需跳步、看解，把握度可选。override 可解锁流程，不计正式记忆评分。 |
| MRP · Misconception Refutation | 最近一次为高把握度未通过，或相关活跃错规则激活至少 0.60 | 先说出原规则，再用反例解释矛盾，并换题复测。 |
| SF_DP · Scaffold-Faded Practice | $p\ge0.60$ 或已通过迁移层级至少 2 | 减去已不需要的支架，目标是层级 2 以上的构造和迁移。 |
| PF · Productive Failure | 先修准备度至少 0.75 且元素交互度至多 3 | 先预测或自行生成解法；同一目标预测两次或选择「不知道」之后，转为整理示范和检验。 |
| WEF · Worked-Example Fading | 上述条件均未满足 | 看一个完整示范，下一步留空由学生补写，逐步撤去支架。 |

提示词与工具门控承担不同工作。Teacher 先用 `lh_plan_init` 建立依赖计划，一次讲一项推理，再用 `lh_pose_check` 询问理由或预测。非冲刺阅读检验默认收起题面，可先记「边读边思」，点「检验理解」再显示问题。`validateGate` 检查计划前提须已通过或显式跳过，提示级别只能维持或上升一级（R0–R5），选择或判断题最高只计迁移层级 1；有规范节点索引时要求有效目标 ID，出题时要求先提交解释或示范解，再列答案键。[门控](../assets/harness/policy.js) · [阅读检验与作答](../assets/harness/ui_dock.js) · [会话题卡](../assets/harness/ui_workbench.js)

**无提示提取（cue-blind retrieval practice）**要求出题时隐去定理名、技巧名和章名。例如给出 `g(x)=abs(x−2)` 的题干，学生须自己想到差商。Practitioner 在独立练习会话用 `lh_pose_problem` 预先给出隐藏解答。卡住时可请求最小提示；若疑似缺少先修，先用 `lh_conclude_problem` 结束当前题，等下一次学生操作再单练先修。隐藏方法名由提示词指导；保持一次只有一道活动题以及结题后的停顿由工具门控检查。[练习角色](../assets/harness/prompts.js) · [PracticeGate](../assets/harness/policy.js)

**把中间步骤写出来（externalized reasoning）**让师生能区分「会写差商」与「知道左右极限必须相等」。作答坞的手写草稿板支持调整内嵌高度、展开书写、25%–400% 缩放与平移。可放大写单侧极限，再缩回看两行是否比较了同一点；PNG 导出重放笔迹并按墨迹裁切，保留在当前视口外写下的步骤。附图提交时，`submitAnswerInternal` 对 PNG 字节做 SHA-256，以同一聊天中的哈希缓存复用已有转写；首次由 vision 角色转写，保留换行，用 `[?]` 标记难辨处，然后将文本追加到答案。[笔迹、视口与导出](../assets/harness/sketchpad.js) · [作答坞附件入口](../assets/harness/ui_dock.js) · [转写与提交](../assets/harness/agent.js)

核验依据题目所带的 `verifySpec`。`preDeliveryCheck` 可在出题前复核结构化内容；答题时 `verifySubmission` 支持选项、表达式、反例见证及部分代码/证明结构检查。普通文本证明在未提供形式化服务时走 `SOFT_RUBRIC`；`CHECKS_PASSED` 仅说明指定的局部检查通过。转写错误会传入下游判题，哈希只保证重复利用相同字节的结果。一个差商的数值检查、一次视觉转写和一份完整证明各有不同的证据强度。[核验接口及返回状态](../assets/harness/verifier.js) · [判分映射](../assets/harness/agent.js)

## 6. 有限时间内，复习哪些概念

备考页先按考试日计算每个概念的有效可提取率。若该概念仍有失败标记，预测使用有效可提取率乘以当前掌握概率 $p$ 作为 $r_j$；成功修复后，$r_j$ 恢复为有效可提取率。刚答错时复习时钟也会重置，这一调整把刚观察到的错误计入预计分。对标为 `core` 的蓝图条目 $i$，令 $w_i=\text{分值}\times\text{复现权重}$，$M$ 为卷面满分。`conceptClauses` 中的每一组代表一条完整答题路线，组内相乘，组间取最大。设 $a_h$ 是考试日的错规则激活值，$\kappa_h$ 取条目所列风险系数（默认 0.30，限制在 0.15–0.50）。系统把该题对预计总分的贡献算作

$$E_i=M\frac{w_i}{\sum_{k\in\mathrm{core}}w_k}\left(\max_C\prod_{j\in C}r_j\right)\prod_{h\in i}(1-\kappa_h a_h).$$

例如 MFC 蓝图的 `2025-26 Q1(c)` 有 4 分、权重 1/8、三个映射概念，列有「连续故可导」风险，系数 0.30。假设考试日三个有效可提取率均为 0.8、规则激活为 0.5，则该条目的归一化满分贡献还要乘 `0.8³×(1−0.30×0.5)=0.4352`。题型权重来自蓝图选样，按概念相乘也是联合成功率的近似；这些量供比较复习方案，并未估计真实试卷的出题概率。[蓝图条目](../courses/mfc/exam_blueprint.js) · [computeExamReadiness](../assets/harness/exam_planner.js)

**先看覆盖率，再读预计分。** 某题的已评估覆盖率按其不同映射概念中已有 $S>0$ 的比例计算，再按题权聚合。「已验证底分」给未知概念取 0，「潜力上界」给未知概念取 1，已评估概念仍用考试日预测。若题目没有路线，则底分贡献为 0、上界仍可计其可用分。区间表达对未测内容的两种假设，不具有统计置信区间的覆盖保证。页面在覆盖率为零时隐藏单点预计分，单列已剔除的 `optional` 与 `legacy` 项。[预测计算](../assets/harness/exam_planner.js) · [备考页面](../assets/harness/exam_planner_ui.js)

**预算要容纳整条先修闭包（prerequisite closure）。** 若一道题需 B、C 且两者都依赖 A，三个概念按默认各十分钟计，则这一路线需要 30 分钟；A 只计一次，预算 20 分钟时不能整套加入。`closureFinder` 对硬先修的替代路线取集合并集，保留互不包含的候选，在当前预算内为每个答题子句选最低成本闭包。已计划的节点，或未标失败且考试日可提取率至少 0.90 的节点视为就绪。[闭包搜索](../assets/harness/exam_planner.js)

随后 `planMinimumPath` 在临时状态中假定整组在考试日掌握（$p=1,S=1$，复习时刻为考试日），重新预测全卷，比较各组「增分 / 分钟」。它加入当前比值最大的正收益组，再按剩余预算重算；节点用 `estimatedMinutes` 或 `tauMinutes`，无有效值用 10 分钟。跨题共享的收益由重算处理。每轮只保留当下的选择，因此整份队列是贪心启发式，可能错过几个组合合计更好的方案。用户可在备考页改变日期和时间，对比队列并打开首个概念。[planMinimumPath](../assets/harness/exam_planner.js) · [页面交互](../assets/harness/exam_planner_ui.js)

## 7. 机制与实现速查

| 机制 | 学习原则 | 实现与入口 | 关键条件 |
| --- | --- | --- | --- |
| 推定图与探测 | 从可行边界出发，问能区分现有解释的问题 | [模型](../assets/harness/learner_model.js) `computeFringes`、`selectOptimalProbe`；[工作台](../assets/harness/ui_workbench.js) 展示外边界 | 同路线 AND、替代路线 OR；信息增益选择器为库接口 |
| 记忆与先修信用 | 区分直接提取、间接练习和接触材料 | [模型](../assets/harness/learner_model.js) `fsrsReview`、`propagateFIRe`；[课程事件](../assets/harness/course_bridge.js) | 90% 保持时间为 $S$；传播最多三层；被动信用上限 0.10 |
| 把握度与反馈 | 对预测给反馈，高信心错答追查理由 | [作答坞](../assets/harness/ui_dock.js)、[模型](../assets/harness/learner_model.js) `computeBrierCalibration`、[会话](../assets/harness/agent.js) `regimeFor` | 六档、最近 30 条；单题纠错阈值 75% |
| 错规则与约定 | 用反例反驳具体推理，在所属课程解释符号 | [课程目录](../courses/mfc/misconceptions.js)、[模型](../assets/harness/learner_model.js) `effectiveActivation` | 抵抗后激活减半；恢复时间常数七天，差额恢复上限 45% |
| 教学策略与手写 | 支架渐隐、无提示提取、观察中间步骤 | [策略](../assets/harness/policy.js) `validateGate`、[提示词](../assets/harness/prompts.js)、[草稿板](../assets/harness/sketchpad.js)、[核验器](../assets/harness/verifier.js) | PF 至多两轮预测；识别题至多 T1；缩放 25%–400% |
| 备考规划 | 将有证据的掌握程度、考试日和时间成本放在一起比较 | [规划器](../assets/harness/exam_planner.js) `computeExamReadiness`、`planMinimumPath`；[页面](../assets/harness/exam_planner_ui.js) | 只计核心蓝图；以 0.90 判定就绪；按正收益/分钟迭代 |

### 理论背景

- Doignon 与 Falmagne（1985），*Spaces for the assessment of knowledge*，介绍知识状态及其结构。本站的推定图由课程作者提供。
- Murphy（1973），*A New Vector Partition of the Probability Score*，给出可靠性、区分度与不确定性的分解；本文使用二元结果与离散预测档。
- Roediger 与 Karpicke（2006），*Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention*，讨论提取练习与延迟测验。[论文](https://doi.org/10.1111/j.1467-9280.2006.01693.x)
- Butterfield 与 Metcalfe（2001），*Errors Committed With High Confidence Are Hypercorrected*，研究高信心错误接受纠正反馈后的表现。本站的 75% 触发值与 4/24 小时复测安排属于产品策略。[论文](https://doi.org/10.1037/0278-7393.27.6.1491)

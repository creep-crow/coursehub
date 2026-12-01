# 多课程学习中心架构与新课程接入指南 (Multi-Course Architecture Guide)

本项目已重构为**通用多课程插件化架构（CourseHub）**，与具体学科（如 J1AC 数学、C 语言程序设计、线性代数、数据结构等）完全解耦。所有课程共享同一套中英双语渲染引擎、KaTeX 公式引擎、深浅色主题、搜索与按课程隔离的做题进度存储（`localStorage`），且**支持直接双击 `index.html` 通过 `file://` 协议运行（无需打包或本地服务器）**。

---

## 1. 目录结构总览

```text
coursehub/
├── index.html                      # 唯一入口（永不需随新课程修改）
├── assets/
│   └── core/
│       ├── hub.js                  # 课程注册中心、按需脚本加载器与命名空间存储 (window.CourseHub)
│       ├── app.js                  # 通用多课程视图渲染与路由引擎 (#/ 、#/<courseId>/<view>)
│       └── styles.css              # 全局响应式样式表（含双语对照、深色模式、卡片与实验室组件）
├── courses/
│   ├── registry.js                 # 全站课程注册表（添加/排序课程只需改这一个文件！）
│   └── j1ac/                       # 独立课程包示例：J1AC 集合论、复数与整数
│       ├── course.js               # 课程元信息、章节导航、总览文案与按需加载脚本清单
│       ├── labs.js                 # 本课程专属交互式实验室（可选）
│       ├── past_exams.js           # 本课程历年真题归档（可选）
│       └── chapters/               # 按章节拆分的数据文件
│           ├── ch1_sets.js
│           ├── ch2_induction.js
│           ├── ch3_complex.js
│           ├── ch4_primes.js
│           ├── ch5_integers.js
│           └── ch6_modular.js
├── tools/
│   ├── new_course.py               # 一键生成新课程脚手架并自动注册到 courses/registry.js
│   └── validate.py                 # 校验所有已注册课程的脚本完整性与 JS 语法平衡
└── docs/
    └── ADDING_A_COURSE.md          # 本文档
```

---

## 2. 三步添加一门新课程

### 第一步：运行脚手架生成课程包
在项目根目录运行 `tools/new_course.py`，例如添加 **C 语言程序设计**：

```powershell
python tools/new_course.py c-lang "C 语言程序设计" "C Programming" --code COMP101 --icon 💻
```

该命令会自动创建：
- `courses/c-lang/course.js`（课程配置清单）
- `courses/c-lang/chapters/ch1_intro.js`（第一章数据模板）
- `courses/c-lang/past_exams.js`（真题归档模板）
- `courses/c-lang/labs.js`（交互实验室模板）
- 并自动将 `"courses/c-lang/"` 写入 `courses/registry.js`。

### 第二步：在 `courses/<id>/chapters/` 下编写章节内容
每个章节文件通过 `CourseHub.data("<courseId>").<chapterKey> = { ... }` 注册数据：

```javascript
CourseHub.data("c-lang").ch1 = {
  id: "ch1",
  number: "Chapter 1",
  titleEn: "Introduction to C",
  titleZh: "第一章：C 语言导论与基本语法",
  subtitleEn: "Variables, types, printf/scanf, and compilation flow.",
  subtitleZh: "变量、基本数据类型、格式化输入输出与编译流程。",
  examWeight: "基础必考（约 10 分）",
  keyTakeaways: [
    { en: "Every C program starts execution at `main()`.", zh: "每个 C 程序都从 `main()` 函数开始执行。" }
  ],
  sections: [
    {
      id: "1.1",
      titleEn: "1.1 Compilation Pipeline",
      titleZh: "1.1 编译与链接四步曲",
      intuition: {
        en: String.raw`<p>Intuitive explanation in English...</p>`,
        zh: String.raw`<p>比教材原文更好懂的直觉化拆解...</p>`
      },
      concepts: [
        {
          type: "definition", // "definition" | "theorem" | "lemma" | "example" | "warning"
          labelEn: "Concept 1.1 — Preprocessing to Linking",
          labelZh: "核心概念 1.1 —— 预处理、编译、汇编与链接",
          contentEn: String.raw`<p>English explanation...</p>`,
          contentZh: String.raw`<p>中文精讲...</p>`,
          noteEn: String.raw`Optional exam tip...`,
          noteZh: String.raw`可选的助学提示与易错点...`,
          proofEn: String.raw`<p>Optional collapsible derivation / code walkthrough...</p>`,
          proofZh: String.raw`<p>可选的可折叠推导或代码逐行剖析...</p>`
        }
      ]
    }
  ],
  lectureExercises: [ /* 讲义例题与留白练习 */ ],
  examPatterns: [ /* 往年考情规律卡片 */ ],
  practiceQuestions: [
    {
      id: "c-lang-ch1-q1",
      type: "code",       // "tf" | "calc" | "proof" | "code" | "mcq"
      difficulty: "easy", // "easy" | "medium" | "hard"
      sourceTagEn: "Lab 01 Exercise",
      sourceTagZh: "实验 01 经典题",
      questionEn: String.raw`<p>Question in English...</p>`,
      questionZh: String.raw`<p>题干（中文）...</p>`,
      hintEn: String.raw`Hint...`,
      hintZh: String.raw`提示...`,
      answerShortEn: "Short answer",
      answerShortZh: "简短结论",
      solutionEn: String.raw`<p>Detailed solution...</p>`,
      solutionZh: String.raw`<p>详细解析...</p>`
    }
  ]
};
```

### 第三步：运行语法与结构校验
```powershell
python tools/validate.py
```
确认输出 `All core & course files passed validation (0 errors)!` 后，刷新浏览器中的 `index.html` 即可在顶栏课程切换器或课程中心首页看到新课程。

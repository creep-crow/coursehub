#!/usr/bin/env python3
"""Scaffold a new course package and register it in courses/registry.js.

Usage:
    python tools/new_course.py <course_id> "<中文课程名>" "<English Course Title>" [--code CODE] [--icon ICON]

Example:
    python tools/new_course.py c-lang "C 语言程序设计" "C Programming" --code COMP101 --icon 💻
"""
import argparse
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REGISTRY_PATH = os.path.join(ROOT, "courses", "registry.js")


def main():
    parser = argparse.ArgumentParser(description="Scaffold a new bilingual course package.")
    parser.add_argument("id", help="Short URL-safe course ID, e.g. c-lang, linalg, prob")
    parser.add_argument("title_zh", help="Chinese course title, e.g. 'C 语言程序设计'")
    parser.add_argument("title_en", help="English course title, e.g. 'C Programming'")
    parser.add_argument("--code", default="", help="Course code badge, e.g. COMP101")
    parser.add_argument("--icon", default="📘", help="Course icon emoji/symbol")
    args = parser.parse_args()

    cid = args.id.strip().lower()
    if not re.match(r"^[a-z0-9][a-z0-9_-]*$", cid):
        sys.exit(f"Error: course_id '{cid}' must be lowercase alphanumeric/hyphen/underscore.")

    course_dir = os.path.join(ROOT, "courses", cid)
    chapters_dir = os.path.join(course_dir, "chapters")
    if os.path.exists(course_dir):
        sys.exit(f"Error: course folder already exists: {course_dir}")

    os.makedirs(chapters_dir, exist_ok=True)
    code_badge = args.code or cid.upper()

    # 1. course.js manifest
    course_js = f'''/* Course manifest — {code_badge}: {args.title_zh} ({args.title_en}) */
CourseHub.defineCourse({{
  id: "{cid}",
  schemaVersion: 1,
  status: "draft", // Change to "active" once content is ready

  meta: {{
    code: "{code_badge}",
    icon: "{args.icon}",
    titleZh: "{args.title_zh}",
    titleEn: "{args.title_en}",
    descZh: "{args.title_zh} 中英对照讲义精讲、例题解析与考前强化题库。",
    descEn: "Bilingual lecture notes, worked examples, and exam-style practice for {args.title_en}.",
    institution: "",
    lecturer: "",
    term: "2026–2027",
    tags: ["{code_badge}", "Bilingual"]
  }},

  brand: {{
    badge: "{args.icon}",
    titleZh: "{args.title_zh} · {args.title_en}",
    subtitle: "{code_badge} Bilingual Study Hub — Notes, Worked Examples & Practice Bank"
  }},

  searchPlaceholder: "搜索本章概念 / 例题 / 练习...",

  chapters: [
    {{ key: "ch1", icon: "📘", navZh: "第 1 章：课程导论与核心基础", navEn: "Ch 1: Introduction & Foundations" }}
  ],

  scripts: [
    "chapters/ch1_intro.js",
    "past_exams.js",
    "labs.js"
  ],

  overview: {{
    tags: ["{code_badge}"],
    weightTag: "中英双语精讲 + 强化题库",
    title: "{args.title_zh} · {args.title_en}",
    intro: "在此填写课程总览说明（见 courses/{cid}/course.js）。",
    habitsTitle: "🔥 常见命题规律与学习建议 · Exam Habits & Study Tips",
    habitsEn: "<p>Add exam question-setting habits and study strategies in <code>courses/{cid}/course.js</code>.</p>",
    habitsZh: "<p>在 <code>courses/{cid}/course.js</code> 中补充往年命题规律与核心得分技巧。</p>"
  }}
}});
'''

    # 2. Starter chapter file: chapters/ch1_intro.js
    ch1_js = f'''/* Course: {cid} | ch1_intro.js — registered via CourseHub.data("{cid}") */
CourseHub.data("{cid}").ch1 = {{
  id: "ch1",
  number: "Chapter 1",
  titleEn: "Introduction & Core Foundations",
  titleZh: "第一章：课程导论与核心基础",
  subtitleEn: "Replace with Chapter 1 topics.",
  subtitleZh: "在此填写第一章涵盖的核心知识点。",
  examWeight: "核心基础章节",
  keyTakeaways: [
    {{
      en: "Key takeaway 1 in English (supports LaTeX like $f(x) = x^2$).",
      zh: "核心考点速览 1（支持直接书写 LaTeX 公式如 $f(x) = x^2$）。"
    }}
  ],
  sections: [
    {{
      id: "1.1",
      titleEn: "1.1 First Section Title",
      titleZh: "1.1 第一节标题",
      intuition: {{
        en: String.raw`<p>Intuitive explanation in English (easier to understand than raw textbook definitions).</p>`,
        zh: String.raw`<p>比教材原文更容易理解的直觉化拆解与核心思想。</p>`
      }},
      concepts: [
        {{
          type: "definition",
          labelEn: "Definition 1.1 — Core Concept",
          labelZh: "定义 1.1 —— 核心概念名称",
          contentEn: String.raw`<p>Formal definition or theorem statement in English.</p>`,
          contentZh: String.raw`<p>概念或定理的中文对照精讲。</p>`,
          noteEn: String.raw`Exam tip or common pitfall in English.`,
          noteZh: String.raw`助学精要与考场易错点提示。`,
          proofEn: String.raw`<p>Optional step-by-step proof or derivation in English.</p>`,
          proofZh: String.raw`<p>可选的分步严谨证明或推导过程。</p>`
        }}
      ]
    }}
  ],
  lectureExercises: [
    {{
      id: "{cid}-ch1-ex1",
      sourceEn: "Lecture Notes — Example 1.1",
      sourceZh: "讲义例题 1.1 详解",
      questionEn: String.raw`<p>Worked lecture exercise question in English.</p>`,
      questionZh: String.raw`<p>讲义例题或留白练习题干（中文）。</p>`,
      solutionEn: String.raw`<p>Step-by-step solution in English.</p>`,
      solutionZh: String.raw`<p>详细分步解答（中文）。</p>`,
      keyPointEn: String.raw`Key takeaway from this exercise.`,
      keyPointZh: String.raw`本题考点升华与方法总结。`
    }}
  ],
  examPatterns: [
    {{
      titleEn: "Pattern 1: Common Exam Question Type",
      titleZh: "命题规律一：高频题型归纳",
      freq: "★★★★★",
      descEn: String.raw`<p>Describe how this topic is tested in exams.</p>`,
      descZh: String.raw`<p>总结该知识点在历年考试中的出题方式与解题套路。</p>`
    }}
  ],
  practiceQuestions: [
    {{
      id: "{cid}-ch1-q1",
      type: "calc", // "calc" | "proof" | "tf" | "code" | "mcq"
      difficulty: "easy", // "easy" | "medium" | "hard"
      sourceTagEn: "Sample Practice Q1",
      sourceTagZh: "强化练习第 1 题",
      questionEn: String.raw`<p>Practice question statement in English.</p>`,
      questionZh: String.raw`<p>强化练习题干（中文）。</p>`,
      hintEn: String.raw`Hint in English.`,
      hintZh: String.raw`破题切入点提示。`,
      answerShortEn: "Short final answer",
      answerShortZh: "核心结论速览",
      solutionEn: String.raw`<p>Full step-by-step solution in English.</p>`,
      solutionZh: String.raw`<p>完整分步解析（中文）。</p>`
    }}
  ]
}};
'''

    # 3. Starter past_exams.js
    past_exams_js = f'''/* Course: {cid} | past_exams.js — registered via CourseHub.data("{cid}").pastExams */
CourseHub.data("{cid}").pastExams = {{
  overview: {{
    en: "Summary of past exam papers for {args.title_en}.",
    zh: "{args.title_zh} 历年真题结构与核心考点总结。"
  }},
  papers: []
}};
'''

    # 4. Starter labs.js
    labs_js = f'''/* Course: {cid} | Interactive labs (optional). */
(function () {{
  CourseHub.registerLabs("{cid}", {{
    renderLabForChapter(chKey) {{
      return "";
    }},
    renderAllLabsView() {{
      return `<div class="lab-card"><h3>🧪 {args.title_zh} 交互实验室建设中...</h3></div>`;
    }},
    initActiveLabs(view) {{}}
  }});
}})();
'''

    with open(os.path.join(course_dir, "course.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(course_js)
    with open(os.path.join(chapters_dir, "ch1_intro.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(ch1_js)
    with open(os.path.join(course_dir, "past_exams.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(past_exams_js)
    with open(os.path.join(course_dir, "labs.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(labs_js)

    # 5. Register in courses/registry.js
    if os.path.exists(REGISTRY_PATH):
        reg = open(REGISTRY_PATH, encoding="utf-8").read()
        entry = f'"courses/{cid}/",'
        if entry not in reg:
            marker = "// @@NEW_COURSE@@"
            if marker in reg:
                reg = reg.replace(marker, f'{entry}\n    {marker}')
            else:
                reg = re.sub(r"(courses\s*:\s*\[)", f"\\1\n    {entry}", reg, count=1)
            with open(REGISTRY_PATH, "w", encoding="utf-8", newline="\n") as f:
                f.write(reg)

    print(f"Created course package: courses/{cid}/")
    print(f"  - courses/{cid}/course.js")
    print(f"  - courses/{cid}/chapters/ch1_intro.js")
    print(f"  - courses/{cid}/past_exams.js")
    print(f"  - courses/{cid}/labs.js")
    print(f"Registered 'courses/{cid}/' in courses/registry.js")


if __name__ == "__main__":
    main()

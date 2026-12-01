/* ============================================================================
 * Site registry — the ONLY file you edit to add/remove/reorder courses.
 *
 * Each entry is a folder containing a course.js manifest.
 * Scaffold a new course with:   python tools/new_course.py <id> "<中文名>" "<English Name>"
 * Validate all courses with:    python tools/validate.py
 * ========================================================================== */
CourseHub.configure({
  site: {
    badge: "CH",
    titleZh: "中英双语自学课程中心",
    titleEn: "Bilingual Self-Study Course Hub",
    subtitle: "讲义精讲 · 真题题库 · 交互实验室 | Lecture notes, past papers & interactive labs"
  },
  courses: [
    "courses/j1ac/",
    "courses/c-lang/",
    "courses/mfc/",
    "courses/sas/",
    // @@NEW_COURSE@@ (tools/new_course.py inserts new entries above this line)
  ]
});

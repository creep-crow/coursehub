#!/usr/bin/env python3
"""Validate all courses registered in courses/registry.js.

Checks:
1. Every course path in courses/registry.js has a course.js manifest.
2. Every script listed in course.js exists on disk.
3. Backticks (`), quotes, braces {}, brackets [], and parens () are balanced
   across all JS files (using a state-machine lexer that supports nested
   template literals `${ ... }`, comments, and regex literals).
4. Every chapter declared in course.js has a matching CourseHub.data(id).<key> assignment.
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def check_js_file(path):
    txt = open(path, encoding="utf-8").read()
    n = len(txt)
    i = 0
    stack = []  #stack of ('{', line), ('[', line), ('(', line), ('`', line), ('${', line)
    line = 1
    prev_token_can_precede_regex = True
    errors = []

    while i < n:
        ch = txt[i]
        if ch == "\n":
            line += 1
            i += 1
            continue

        top = stack[-1][0] if stack else None

        # Inside template literal text (not inside ${...})
        if top == "`":
            if ch == "\\":
                if i + 1 < n and txt[i + 1] == "\n":
                    line += 1
                i += 2
                continue
            if ch == "$" and i + 1 < n and txt[i + 1] == "{":
                stack.append(("${", line))
                prev_token_can_precede_regex = True
                i += 2
                continue
            if ch == "`":
                stack.pop()
                prev_token_can_precede_regex = False
                i += 1
                continue
            i += 1
            continue

        # Whitespace
        if ch in " \t\r":
            i += 1
            continue

        # Single-line comment
        if ch == "/" and i + 1 < n and txt[i + 1] == "/":
            i += 2
            while i < n and txt[i] != "\n":
                i += 1
            continue

        # Multi-line comment
        if ch == "/" and i + 1 < n and txt[i + 1] == "*":
            i += 2
            while i + 1 < n and not (txt[i] == "*" and txt[i + 1] == "/"):
                if txt[i] == "\n":
                    line += 1
                i += 1
            i += 2
            continue

        # Single or double quoted string
        if ch in ("'", '"'):
            quote = ch
            qline = line
            i += 1
            while i < n:
                c = txt[i]
                if c == "\\":
                    if i + 1 < n and txt[i + 1] == "\n":
                        line += 1
                    i += 2
                    continue
                if c == quote:
                    i += 1
                    break
                if c == "\n":
                    errors.append(f"unterminated string at line {qline}")
                    break
                i += 1
            prev_token_can_precede_regex = False
            continue

        # Template literal start
        if ch == "`":
            stack.append(("`", line))
            i += 1
            continue

        # Regex literal
        if ch == "/" and prev_token_can_precede_regex:
            i += 1
            in_class = False
            while i < n:
                c = txt[i]
                if c == "\\":
                    i += 2
                    continue
                if c == "[":
                    in_class = True
                elif c == "]":
                    in_class = False
                elif c == "/" and not in_class:
                    i += 1
                    while i < n and txt[i].isalpha():
                        i += 1
                    break
                elif c == "\n":
                    errors.append(f"unterminated regex at line {line}")
                    break
                i += 1
            prev_token_can_precede_regex = False
            continue

        # Brackets / Braces / Parens
        if ch in "{[(":
            stack.append((ch, line))
            prev_token_can_precede_regex = True
            i += 1
            continue

        if ch in "}])":
            if ch == "}" and top == "${":
                stack.pop()
                i += 1
                continue
            expected = {"}": "{", "]": "[", ")": "("}[ch]
            if top != expected:
                errors.append(f"mismatched '{ch}' at line {line} (top of stack: {stack[-1] if stack else None})")
            else:
                stack.pop()
            prev_token_can_precede_regex = False
            i += 1
            continue

        # Track whether next '/' could be a regex literal
        if ch.isalnum() or ch in "_$":
            start = i
            while i < n and (txt[i].isalnum() or txt[i] in "_$"):
                i += 1
            word = txt[start:i]
            prev_token_can_precede_regex = word in ("return", "typeof", "instanceof", "in", "of", "delete", "void", "throw", "new", "case", "yield", "await")
            continue

        prev_token_can_precede_regex = ch in "=,;:!?&|+-*~^%<>{"
        i += 1

    if stack:
        errors.append(f"unclosed tokens at EOF: {stack[:5]}")
    return txt, errors


def main():
    total_errors = 0

    harness_files = sorted(glob.glob(os.path.join(ROOT, "assets", "harness", "*.js")))
    core_files = ["assets/core/hub.js", "assets/core/app.js", "courses/registry.js"] + [
        os.path.relpath(p, ROOT).replace("\\", "/") for p in harness_files
    ]
    for rel in core_files:
        full = os.path.join(ROOT, rel)
        if not os.path.exists(full):
            print(f"[ERROR] Missing core file: {rel}")
            total_errors += 1
            continue
        _, errs = check_js_file(full)
        if errs:
            print(f"[ERROR] {rel}: {', '.join(errs)}")
            total_errors += len(errs)
        else:
            print(f"[OK] Core: {rel}")

    reg_txt = open(os.path.join(ROOT, "courses", "registry.js"), encoding="utf-8").read()
    reg_clean = re.sub(r"//.*?$|/\*[\s\S]*?\*/", "", reg_txt, flags=re.M)
    course_paths = re.findall(r'["\'](courses/[a-zA-Z0-9_-]+/?)["\']', reg_clean)

    print(f"\nFound {len(course_paths)} registered course(s): {course_paths}")
    for cpath in course_paths:
        cdir = os.path.join(ROOT, cpath.strip("/"))
        manifest_path = os.path.join(cdir, "course.js")
        if not os.path.exists(manifest_path):
            print(f"[ERROR] {cpath}: missing course.js")
            total_errors += 1
            continue

        m_txt, errs = check_js_file(manifest_path)
        if errs:
            print(f"[ERROR] {cpath}course.js: {', '.join(errs)}")
            total_errors += len(errs)

        cid_m = re.search(r'id\s*:\s*["\']([^"\']+)["\']', m_txt)
        cid = cid_m.group(1) if cid_m else os.path.basename(cdir)
        ch_keys = re.findall(r'\{\s*key\s*:\s*["\']([^"\']+)["\']', m_txt)
        scripts_m = re.search(r"scripts\s*:\s*\[([\s\S]*?)\]", m_txt)
        scripts = re.findall(r'["\']([^"\']+\.js)["\']', scripts_m.group(1)) if scripts_m else []

        print(f"\n=== Course [{cid}] ({cpath}) | {len(ch_keys)} chapter(s), {len(scripts)} script(s) ===")
        combined = ""
        for rel_s in scripts:
            s_full = os.path.join(cdir, rel_s)
            if not os.path.exists(s_full):
                print(f"  [ERROR] Missing script: {rel_s}")
                total_errors += 1
                continue
            s_txt, s_errs = check_js_file(s_full)
            combined += "\n" + s_txt
            if s_errs:
                print(f"  [ERROR] {rel_s}: {', '.join(s_errs)}")
                total_errors += len(s_errs)
            else:
                print(f"  [OK] {rel_s:28s} ({len(s_txt):7d} bytes)")

        for ck in ch_keys:
            marker = f'CourseHub.data("{cid}").{ck}'
            if marker not in combined and f"CourseHub.data('{cid}').{ck}" not in combined:
                print(f"  [WARN] Chapter '{ck}' declared in course.js but {marker} not found in scripts")

    if total_errors:
        print(f"\nValidation FAILED with {total_errors} error(s).")
        sys.exit(1)
    print("\nAll core & course files passed validation (0 errors)!")


if __name__ == "__main__":
    main()

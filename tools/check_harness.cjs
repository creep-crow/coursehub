#!/usr/bin/env node
/* LearnHarness test runner: executes every tools/harness_tests/*.test.cjs in its own process.
 * Usage: node tools/check_harness.cjs [filter]
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const dir = path.join(__dirname, "harness_tests");
const filter = process.argv[2] || "";
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".test.cjs") && f.includes(filter))
  .sort();

if (!files.length) {
  console.log("No harness tests found" + (filter ? ` for filter "${filter}"` : ""));
  process.exit(filter ? 1 : 0);
}

let failedFiles = 0;
let passed = 0;
let failed = 0;
let skipped = 0;
for (const f of files) {
  const r = spawnSync(process.execPath, [path.join(dir, f)], { encoding: "utf8", timeout: 120000 });
  const out = (r.stdout || "") + (r.stderr || "");
  passed += (out.match(/^PASS /gm) || []).length;
  failed += (out.match(/^FAIL /gm) || []).length;
  skipped += (out.match(/^SKIP /gm) || []).length;
  if (r.status !== 0) {
    failedFiles++;
    console.log(`\n--- ${f} (exit ${r.status}) ---\n${out.trim()}`);
  } else {
    console.log(`ok   ${f}  ${(out.match(/^PASS /gm) || []).length} passed`);
  }
}
console.log(`\nHarness tests: ${passed} passed, ${failed} failed, ${skipped} skipped across ${files.length} file(s).`);
if (failedFiles) {
  console.log("FAILED");
  process.exit(1);
}
console.log("PASS all harness tests");

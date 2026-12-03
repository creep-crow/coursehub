#!/usr/bin/env node
/* LearnHarness test runner: executes every tools/harness_tests/*.test.cjs in its own process.
 * Usage: node tools/check_harness.cjs [filter]
 * To enable optional DOM and IndexedDB checks, set NODE_PATH to a node_modules
 * directory containing jsdom and fake-indexeddb before starting Node.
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
  const filePassed = (out.match(/^PASS /gm) || []).length;
  const fileFailed = (out.match(/^FAIL /gm) || []).length;
  const fileSkipped = (out.match(/^SKIP /gm) || []).length;
  passed += filePassed;
  skipped += fileSkipped;
  const empty = !filePassed && !fileFailed && !fileSkipped;
  if (r.status !== 0 || fileFailed || empty) {
    failedFiles++;
    failed += Math.max(1, fileFailed);
    const detail = r.error?.message || r.signal || (empty && r.status === 0 ? "no results" : `exit ${r.status}`);
    console.log(`\n--- ${f} (${detail}) ---\n${out.trim()}`);
  } else {
    console.log(`ok   ${f}  ${filePassed} passed, ${fileSkipped} skipped`);
  }
}
console.log(`\nHarness tests: ${passed} passed, ${failed} failed, ${skipped} skipped across ${files.length} file(s).`);
if (failedFiles) {
  console.log("FAILED");
  process.exit(1);
}
console.log("PASS all harness tests");

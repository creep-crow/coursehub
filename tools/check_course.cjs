/* Generic course-content checker for ANY course registered under courses/<id>/.
 *
 * Usage (from project root or anywhere):
 *   node tools/check_course.cjs <courseId> [--stats] [--compile-c] [--strict]
 *   node tools/check_course.cjs --all [--stats]
 *
 * What it checks (data files only — labs.js is loaded but its UI is not exercised):
 *   1. course.js + every script in manifest.scripts executes in an isolated VM.
 *   2. Every manifest.chapters[].key has CourseHub.data(id).<key> with sections.
 *   3. Required chapter / section / concept / question fields exist and are non-empty,
 *      in BOTH languages (En/Zh pairs).
 *   4. Question IDs are unique across the whole course; type/difficulty enums valid.
 *   5. KaTeX delimiters ($ / $$) are balanced and braces inside math are balanced.
 *   6. No U+FFFD replacement chars, no literal "undefined"/"[object Object]",
 *      no raw "<stdio.h>"-style unescaped includes inside <pre> blocks.
 *   7. --compile-c : extracts <pre class="code-snippet"> blocks containing main(
 *      and runs `gcc -fsyntax-only` on them (warnings only unless --strict).
 *   8. --stats : prints a per-chapter inventory table (use it before planning expansion).
 *   9. Optional graph, misconception and exam blueprint data have valid local references.
 *
 * Exit code 1 on any error. Warnings never fail the run unless --strict.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const os = require('node:os');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const ids = args.filter((a) => !a.startsWith('--'));
const STRICT = flags.has('--strict');

function registryIds() {
  const txt = fs.readFileSync(path.join(root, 'courses/registry.js'), 'utf8');
  return [...txt.matchAll(/^\s*["']courses\/([^/"']+)\/["']/gm)].map((m) => m[1]);
}
const targets = flags.has('--all') ? registryIds() : ids;
if (!targets.length) {
  console.error('Usage: node tools/check_course.cjs <courseId>|--all [--stats] [--compile-c] [--strict]');
  process.exit(2);
}

const QTYPES = new Set(['tf', 'calc', 'proof', 'code', 'mcq']);
const DIFFS = new Set(['easy', 'medium', 'hard']);
const CTYPES = new Set(['definition', 'theorem', 'lemma', 'example', 'warning', 'proposition', 'corollary', 'remark', 'algorithm', 'method', 'note', 'tip']);

let totalErrors = 0;
let totalWarnings = 0;

function checkCourse(cid) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  const warn = (m) => warnings.push(m);

  const courses = {};
  const CourseHub = {
    defineCourse(m) { courses[m.id] = { manifest: m, data: {}, labs: null }; },
    data(id) { if (!courses[id]) courses[id] = { manifest: null, data: {}, labs: null }; return courses[id].data; },
    registerLabs(id, labs) { if (courses[id]) courses[id].labs = labs; },
    configure() {},
    storage: { get: (k, f) => f, set() {}, courseGet: (c, k, f) => f, courseSet() {} }
  };
  const fakeEl = () => ({ innerHTML: '', value: '', style: {}, classList: { add() {}, remove() {}, toggle() {} }, addEventListener() {}, querySelectorAll: () => [], appendChild() {} });
  const context = vm.createContext({
    CourseHub, console, Math, Number, String, Array, Object, JSON, BigInt, Set, Map,
    window: { APP: { renderMathInContainer() {} } },
    document: { getElementById: fakeEl, querySelector: fakeEl, querySelectorAll: () => [], createElement: fakeEl },
    setTimeout: () => 0, clearTimeout() {}
  });
  context.window.CourseHub = CourseHub;

  const dir = path.join(root, 'courses', cid);
  const run = (rel) => {
    const p = path.join(dir, rel);
    if (!fs.existsSync(p)) { err(`missing script ${rel}`); return; }
    try { vm.runInContext(fs.readFileSync(p, 'utf8'), context, { filename: `courses/${cid}/${rel}` }); }
    catch (e) { err(`${rel} failed to execute: ${e.message}`); }
  };
  run('course.js');
  const rec = courses[cid];
  if (!rec || !rec.manifest) { err('course.js did not call CourseHub.defineCourse with id ' + cid); return report(); }
  const m = rec.manifest;
  for (const s of m.scripts || []) run(s);

  // ---------- helpers
  const nonEmpty = (v) => typeof v === 'string' && v.trim().length > 0;
  function mathCheck(str, label) {
    if (str == null) return;
    if (typeof str !== 'string') { err(`${label}: expected string, got ${typeof str}`); return; }
    if (str.includes('�')) err(`${label}: contains U+FFFD replacement char`);
    // Template-interpolation leaks (a mathematical "undefined" in prose is fine, so only flag tag-adjacent ones)
    if (/\[object Object\]|>\s*undefined\s*<|\bNaN\b(?![^<]*<\/code>)/.test(str.replace(/<pre[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, '')))
      warn(`${label}: looks like a JS interpolation leak ("[object Object]" / ">undefined<" / NaN)`);
    // Strip code blocks: $ inside C/printf code is not math
    const s = str
      .replace(/<pre[\s\S]*?<\/pre>/g, '')
      .replace(/<code>[\s\S]*?<\/code>/g, '')
      .replace(/\\\$/g, '');
    const display = s.split('$$');
    if (display.length % 2 === 0) { err(`${label}: unbalanced $$ delimiters`); return; }
    const segs = [];
    for (let i = 1; i < display.length; i += 2) segs.push(display[i]);
    for (let i = 0; i < display.length; i += 2) {
      const parts = display[i].split('$');
      if (parts.length % 2 === 0) { err(`${label}: unbalanced $ delimiters near "${display[i].slice(0, 80).replace(/\s+/g, ' ')}"`); return; }
      for (let j = 1; j < parts.length; j += 2) segs.push(parts[j]);
    }
    for (const body of segs) {
      let d = 0;
      for (const ch of body.replace(/\\[{}]/g, '')) { if (ch === '{') d++; else if (ch === '}') d--; if (d < 0) break; }
      if (d !== 0) { err(`${label}: unbalanced {} inside math "${body.slice(0, 60)}"`); return; }
      if (/<\/?(p|div|li|ul|ol|br|strong|em)\s*\/?>/i.test(body)) warn(`${label}: HTML tag inside math segment (missing closing $?) "${body.slice(0, 60)}"`);
    }
    for (const pre of str.match(/<pre[\s\S]*?<\/pre>/g) || []) {
      const inner = pre.replace(/^<pre[^>]*>/, '').replace(/<\/pre>$/, '');
      if (/#include\s*<[a-z]/.test(inner) || /<<|>>/.test(inner.replace(/&lt;|&gt;/g, '')) && /cout|cin/.test(inner))
        warn(`${label}: unescaped < or > inside <pre> (use &lt; &gt; &amp;)`);
    }
  }
  function pair(obj, base, label, required) {
    const en = obj[base + 'En'], zh = obj[base + 'Zh'];
    if (required) {
      if (!nonEmpty(en)) err(`${label}: missing ${base}En`);
      if (!nonEmpty(zh)) err(`${label}: missing ${base}Zh`);
    } else if (nonEmpty(en) !== nonEmpty(zh)) {
      warn(`${label}: ${base}En/${base}Zh present in only one language`);
    }
    mathCheck(en, `${label}.${base}En`);
    mathCheck(zh, `${label}.${base}Zh`);
  }

  // ---------- manifest
  for (const f of ['id', 'meta', 'chapters', 'scripts']) if (!m[f]) err(`manifest missing ${f}`);
  if (m.meta) for (const f of ['titleZh', 'titleEn', 'descZh', 'descEn']) if (!nonEmpty(m.meta[f])) err(`manifest.meta.${f} empty`);
  if (m.overview) {
    mathCheck(m.overview.intro, 'overview.intro');
    mathCheck(m.overview.habitsEn, 'overview.habitsEn');
    mathCheck(m.overview.habitsZh, 'overview.habitsZh');
  }
  for (const s of m.sources || []) if (typeof s === 'string' && !/^https?:|\s-\s/.test(s) && !fs.existsSync(path.join(root, s))) warn(`manifest.sources path not found: ${s}`);

  // ---------- chapters
  const seen = new Map();
  const stats = [];
  for (const c of m.chapters || []) {
    const ch = rec.data[c.key];
    const L = `${c.key}`;
    if (!ch) { err(`chapter ${c.key} declared in manifest but CourseHub.data("${cid}").${c.key} never assigned`); continue; }
    for (const f of ['id', 'number', 'titleEn', 'titleZh', 'subtitleEn', 'subtitleZh']) {
      if (!nonEmpty(ch[f])) err(`${L}.${f} empty`); else mathCheck(ch[f], `${L}.${f}`);
    }
    if (ch.id && ch.id !== c.key) warn(`${L}: data.id "${ch.id}" differs from manifest key "${c.key}"`);
    if (!Array.isArray(ch.keyTakeaways) || ch.keyTakeaways.length < 3) warn(`${L}: fewer than 3 keyTakeaways`);
    (ch.keyTakeaways || []).forEach((t, i) => {
      if (!nonEmpty(t.en) || !nonEmpty(t.zh)) err(`${L}.keyTakeaways[${i}] needs en+zh`);
      mathCheck(t.en, `${L}.keyTakeaways[${i}].en`); mathCheck(t.zh, `${L}.keyTakeaways[${i}].zh`);
    });
    if (!Array.isArray(ch.sections) || !ch.sections.length) err(`${L}: no sections`);
    let nConcepts = 0, nProofs = 0, nIntuition = 0;
    for (const sec of ch.sections || []) {
      const SL = `${L}.§${sec.id}`;
      if (!sec.id || !nonEmpty(sec.titleEn) || !nonEmpty(sec.titleZh)) err(`${SL}: section header incomplete`);
      if (sec.intuition) {
        if (!nonEmpty(sec.intuition.en) || !nonEmpty(sec.intuition.zh)) err(`${SL}.intuition needs en+zh`);
        else nIntuition++;
        mathCheck(sec.intuition.en, `${SL}.intuition.en`); mathCheck(sec.intuition.zh, `${SL}.intuition.zh`);
      } else warn(`${SL}: no intuition block (启发性: every section should open with intuition)`);
      for (const [i, cc] of (sec.concepts || []).entries()) {
        const CL = `${SL}.concepts[${i}]`;
        nConcepts++;
        if (cc.type && !CTYPES.has(cc.type)) warn(`${CL}: unusual concept type "${cc.type}"`);
        pair(cc, 'label', CL, true);
        pair(cc, 'content', CL, true);
        pair(cc, 'note', CL, false);
        pair(cc, 'proof', CL, false);
        if (cc.proofEn) nProofs++;
      }
    }
    for (const [i, ex] of (ch.lectureExercises || []).entries()) {
      const EL = `${L}.lectureExercises[${i}](${ex.id || '?'})`;
      if (!ex.id) err(`${EL}: missing id`);
      else if (seen.has(ex.id)) err(`${EL}: duplicate id (also in ${seen.get(ex.id)})`); else seen.set(ex.id, EL);
      if (!nonEmpty(ex.sourceEn || ex.titleEn) || !nonEmpty(ex.sourceZh || ex.titleZh)) warn(`${EL}: missing sourceEn/sourceZh provenance`);
      pair(ex, 'question', EL, true); pair(ex, 'solution', EL, true); pair(ex, 'keyPoint', EL, false);
    }
    for (const [i, p] of (ch.examPatterns || []).entries()) {
      const PL = `${L}.examPatterns[${i}]`;
      pair(p, 'title', PL, true); pair(p, 'desc', PL, true);
    }
    const diff = { easy: 0, medium: 0, hard: 0 };
    let nHints = 0;
    for (const [i, q] of (ch.practiceQuestions || []).entries()) {
      const QL = `${L}.practiceQuestions[${i}](${q.id || '?'})`;
      if (!q.id) err(`${QL}: missing id`);
      else if (seen.has(q.id)) err(`${QL}: duplicate id (also in ${seen.get(q.id)})`); else seen.set(q.id, QL);
      if (!QTYPES.has(q.type)) err(`${QL}: type "${q.type}" not in ${[...QTYPES].join('/')}`);
      if (!DIFFS.has(q.difficulty)) err(`${QL}: difficulty "${q.difficulty}" not in easy/medium/hard`); else diff[q.difficulty]++;
      pair(q, 'sourceTag', QL, true);
      pair(q, 'question', QL, true); pair(q, 'solution', QL, true);
      pair(q, 'hint', QL, false); pair(q, 'answerShort', QL, false);
      if (q.hintEn) nHints++;
      if (!q.answerShortEn) warn(`${QL}: no answerShortEn/Zh (quick self-check)`);
    }
    stats.push({
      key: c.key, sections: (ch.sections || []).length, concepts: nConcepts, proofs: nProofs, intuition: nIntuition,
      lec: (ch.lectureExercises || []).length, patterns: (ch.examPatterns || []).length,
      pq: (ch.practiceQuestions || []).length, e: diff.easy, m: diff.medium, h: diff.hard, hints: nHints,
      kb: Math.round(JSON.stringify(ch).length / 1024)
    });
  }

  // ---------- optional read-only course dependency graph
  const graph = rec.data.graph;
  const nodeIds = new Set();
  if (fs.existsSync(path.join(dir, 'graph.js')) && !(m.scripts || []).includes('graph.js')) {
    err('graph.js exists but is missing from manifest.scripts');
  }
  if (graph != null) {
    if (graph.version !== 1 || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) {
      err('graph: expected version 1, nodes[] and edges[]');
    } else {
      const fingerprint = (text) => {
        let hash = 0x811c9dc5;
        for (let i = 0; i < text.length; i++) {
          hash ^= text.charCodeAt(i);
          hash = Math.imul(hash, 0x01000193);
        }
        return (hash >>> 0).toString(16).padStart(8, '0');
      };
      const concepts = new Map();
      for (const chapter of m.chapters || []) {
        for (const section of (rec.data[chapter.key] || {}).sections || []) {
          for (const concept of section.concepts || []) {
            const id = `${cid}:${chapter.key}:${fingerprint((concept.type || '') + '|' + (concept.labelEn || ''))}`;
            if (concepts.has(id)) err(`graph: concept fingerprint collision ${id}`);
            concepts.set(id, { concept, chapter: chapter.key, sectionId: section.id });
          }
        }
      }
      const forbidden = ['held', 'repair', 'edge', 'visited', 'mastery', 'status'];
      for (const [i, node] of graph.nodes.entries()) {
        const label = `graph.nodes[${i}]`;
        if (!node || !nonEmpty(node.id)) { err(`${label}: missing id`); continue; }
        if (nodeIds.has(node.id)) err(`${label}: duplicate id ${node.id}`);
        nodeIds.add(node.id);
        const original = concepts.get(node.id);
        if (!original) err(`${label}: ID does not match a concept fingerprint`);
        else {
          if (node.chapter !== original.chapter) err(`${label}: chapter mismatch`);
          if (node.sectionId != null && node.sectionId !== original.sectionId) err(`${label}: sectionId mismatch`);
          if (node.labelEn !== original.concept.labelEn || node.labelZh !== original.concept.labelZh) err(`${label}: labels must match course concept`);
        }
        if (!nonEmpty(node.ref)) err(`${label}: missing source ref`);
        for (const field of forbidden) if (Object.hasOwn(node, field)) err(`${label}: learner state field ${field} is forbidden`);
      }
      for (const id of concepts.keys()) if (!nodeIds.has(id)) err(`graph: concept missing from graph ${id}`);
      const incoming = new Map([...nodeIds].map((id) => [id, 0]));
      const outgoing = new Map([...nodeIds].map((id) => [id, []]));
      const edgesSeen = new Set();
      for (const [i, edge] of graph.edges.entries()) {
        const label = `graph.edges[${i}]`;
        if (!edge || !Array.isArray(edge.premises) || !edge.premises.length || !nodeIds.has(edge.conclusion)) {
          err(`${label}: invalid premises or conclusion`); continue;
        }
        if (!nonEmpty(edge.ref)) err(`${label}: missing source ref`);
        const key = JSON.stringify([[...edge.premises].sort(), edge.conclusion]);
        if (edgesSeen.has(key)) err(`${label}: duplicate inference`);
        edgesSeen.add(key);
        const local = new Set();
        for (const premise of edge.premises) {
          if (!nodeIds.has(premise)) { err(`${label}: unknown premise ${premise}`); continue; }
          if (local.has(premise) || premise === edge.conclusion) err(`${label}: duplicate premise or self reference`);
          local.add(premise);
          outgoing.get(premise).push(edge.conclusion);
          incoming.set(edge.conclusion, incoming.get(edge.conclusion) + 1);
        }
      }
      const queue = [...nodeIds].filter((id) => incoming.get(id) === 0);
      for (let i = 0; i < queue.length; i++) {
        for (const next of outgoing.get(queue[i])) {
          incoming.set(next, incoming.get(next) - 1);
          if (incoming.get(next) === 0) queue.push(next);
        }
      }
      if (queue.length !== nodeIds.size) err('graph: dependency cycle detected');
    }
  }

  // ---------- optional misconception registry and exam blueprint
  const { misconceptions, examBlueprint } = rec.data;
  const malRuleIds = new Set();
  function checkNodeIds(ids, label) {
    if (!Array.isArray(ids)) { err(`${label}: expected an array of graph node IDs`); return; }
    for (const id of ids) if (!nodeIds.has(id)) err(`${label}: unknown graph node ${id}`);
  }
  if (Object.hasOwn(rec.data, 'misconceptions')) {
    if (!Array.isArray(misconceptions)) err('misconceptions: expected an array');
    else for (const [i, rule] of misconceptions.entries()) {
      const label = `misconceptions[${i}]`;
      if (!rule || typeof rule !== 'object' || Array.isArray(rule)) { err(`${label}: expected a mal-rule object`); continue; }
      if (!nonEmpty(rule.id)) err(`${label}: missing id`);
      else if (malRuleIds.has(rule.id)) err(`${label}: duplicate id ${rule.id}`);
      else malRuleIds.add(rule.id);
      pair(rule, 'title', label, true);
      pair(rule, 'buggyRule', label, true);
      if (!Number.isFinite(rule.kappa) || rule.kappa <= 0 || rule.kappa > 0.5) err(`${label}: kappa must be in (0, 0.5]`);
      checkNodeIds(rule.corruptsNodeIds, `${label}.corruptsNodeIds`);
    }
  }
  if (Object.hasOwn(rec.data, 'examBlueprint')) {
    if (!Number.isFinite(examBlueprint?.paperMaxMarks) || examBlueprint.paperMaxMarks <= 0) err('examBlueprint: paperMaxMarks must be a positive number');
    if (!Array.isArray(examBlueprint?.items)) err('examBlueprint: expected items array');
    else for (const [i, item] of examBlueprint.items.entries()) {
      const label = `examBlueprint.items[${i}]`;
      if (!item || typeof item !== 'object' || Array.isArray(item)) { err(`${label}: expected an item object`); continue; }
      if (Object.hasOwn(item, 'conceptClauses')) {
        if (!Array.isArray(item.conceptClauses)) err(`${label}.conceptClauses: expected an array`);
        else checkNodeIds(item.conceptClauses.flat(), `${label}.conceptClauses`);
      }
      if (Object.hasOwn(item, 'hazardMalRules')) {
        if (!Array.isArray(item.hazardMalRules)) err(`${label}.hazardMalRules: expected an array`);
        else for (const hazard of item.hazardMalRules) {
          if (!nonEmpty(hazard?.id)) err(`${label}.hazardMalRules: missing id`);
          else if (Array.isArray(misconceptions) && !malRuleIds.has(hazard.id)) err(`${label}.hazardMalRules: unknown mal-rule ${hazard.id}`);
        }
      }
    }
  }

  // ---------- past exams
  const pe = rec.data.pastExams;
  let peCount = 0;
  if (pe) {
    if (!pe.overview || !nonEmpty(pe.overview.en) || !nonEmpty(pe.overview.zh)) warn('pastExams.overview needs en+zh');
    else { mathCheck(pe.overview.en, 'pastExams.overview.en'); mathCheck(pe.overview.zh, 'pastExams.overview.zh'); }
    for (const [pi, p] of (pe.papers || []).entries()) {
      const PL = `pastExams.papers[${pi}](${p.year || '?'})`;
      if (!p.year) err(`${PL}: missing year`);
      pair(p, 'title', PL, true); pair(p, 'summary', PL, false);
      for (const [qi, q] of (p.questions || []).entries()) {
        peCount++;
        const QL = `${PL}.q[${qi}](${q.qNum || '?'})`;
        if (!q.qNum) warn(`${QL}: missing qNum`);
        pair(q, 'topic', QL, false); pair(q, 'question', QL, true); pair(q, 'solution', QL, true);
      }
    }
  }

  // ---------- labs contract
  if ((m.scripts || []).some((s) => /labs\.js$/.test(s))) {
    if (!rec.labs) err('labs.js listed but CourseHub.registerLabs never called');
    else for (const fn of ['renderLabForChapter', 'renderAllLabsView']) if (typeof rec.labs[fn] !== 'function') err(`labs missing ${fn}()`);
    if (rec.labs && typeof rec.labs.renderAllLabsView === 'function') {
      try { const html = rec.labs.renderAllLabsView(); if (!nonEmpty(html)) warn('labs.renderAllLabsView() returned empty'); }
      catch (e) { err('labs.renderAllLabsView() threw: ' + e.message); }
    }
  }

  // ---------- optional C syntax compile
  if (flags.has('--compile-c')) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `cc-${cid}-`));
    const unesc = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
    let n = 0, bad = 0;
    const scan = (str, label) => {
      for (const pre of (typeof str === 'string' ? str : '').match(/<pre[\s\S]*?<\/pre>/g) || []) {
        const code = unesc(pre.replace(/^<pre[^>]*>/, '').replace(/<\/pre>$/, ''));
        if (!/\bmain\s*\(/.test(code) || !/#include/.test(code)) continue;
        const isCpp = /#include\s*<(iostream|string|vector)>|std::|\bcout\b/.test(code);
        const f = path.join(tmp, `s${n++}.${isCpp ? 'cpp' : 'c'}`);
        fs.writeFileSync(f, code);
        try {
          execFileSync(isCpp ? 'g++' : 'gcc', [isCpp ? '-std=c++11' : '-std=c11', '-fsyntax-only', '-w', f], { stdio: 'pipe' });
        } catch (e) {
          bad++;
          const msg = String(e.stderr || e.message).split('\n').find((l) => /error/.test(l)) || 'compile error';
          (STRICT ? err : warn)(`${label}: snippet does not compile — ${msg.replace(f, 'snippet')}`);
        }
      }
    };
    const walk = (o, label) => {
      if (typeof o === 'string') return scan(o, label);
      if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, `${label}.${k}`);
    };
    for (const c of m.chapters || []) if (rec.data[c.key]) walk(rec.data[c.key], c.key);
    if (pe) walk(pe, 'pastExams');
    console.log(`  [compile-c] ${n} complete programs compiled, ${bad} failed`);
  }

  if (flags.has('--stats')) {
    console.log(`\n  Inventory for ${cid} (${m.meta && m.meta.titleZh}):`);
    console.table(stats);
    console.log(`  pastExams: ${pe ? (pe.papers || []).length : 0} papers / ${peCount} questions; unique question IDs: ${seen.size}`);
  }
  return report();

  function report() {
    totalErrors += errors.length;
    totalWarnings += warnings.length;
    const head = `${errors.length ? 'FAIL' : 'PASS'} ${cid}: ${errors.length} error(s), ${warnings.length} warning(s)`;
    console.log(head);
    errors.slice(0, 80).forEach((e) => console.log('  ERROR ' + e));
    if (errors.length > 80) console.log(`  ... ${errors.length - 80} more errors`);
    const wl = flags.has('--verbose') ? warnings : warnings.slice(0, 25);
    wl.forEach((w) => console.log('  warn  ' + w));
    if (warnings.length > wl.length) console.log(`  ... ${warnings.length - wl.length} more warnings (use --verbose)`);
  }
}

for (const t of targets) checkCourse(t);
console.log(`\nTOTAL: ${totalErrors} error(s), ${totalWarnings} warning(s)`);
process.exit(totalErrors || (STRICT && totalWarnings) ? 1 : 0);

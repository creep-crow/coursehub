/* Comprehensive verification suite for J1MFC (courses/mfc/).
 * Run: node tools/check_mfc.cjs
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

let checks = 0;
function check(cond, msg) {
  checks++;
  assert.ok(cond, msg);
}
function equal(actual, expected, msg) {
  checks++;
  assert.equal(actual, expected, msg);
}
function near(actual, expected, tol, msg) {
  checks++;
  assert.ok(Math.abs(actual - expected) <= tol, `${msg}: got ${actual}, expected ${expected} (±${tol})`);
}
function group(name, fn) {
  fn();
  console.log('PASS ' + name);
}

/* Balanced KaTeX delimiter & brace validator */
function verifyMathString(str, label) {
  check(typeof str === 'string', `${label}: expected string`);
  check(!str.includes('\uFFFD'), `${label}: contains replacement char U+FFFD`);

  // Strip escaped \$
  const s = str.replace(/\\\$/g, '__ESC_DOLLAR__');

  // Extract $$ ... $$ blocks first
  const displayParts = s.split('$$');
  check(displayParts.length % 2 === 1, `${label}: unbalanced $$ display math delimiters`);

  const mathSegments = [];
  for (let i = 1; i < displayParts.length; i += 2) {
    mathSegments.push({ kind: '$$', body: displayParts[i] });
  }

  // Remaining text outside $$ ... $$ must have balanced single $ ... $
  for (let i = 0; i < displayParts.length; i += 2) {
    const inlineParts = displayParts[i].split('$');
    check(inlineParts.length % 2 === 1, `${label}: unbalanced single $ inline math delimiters near: ${displayParts[i].slice(0, 120)}`);
    for (let j = 1; j < inlineParts.length; j += 2) {
      mathSegments.push({ kind: '$', body: inlineParts[j] });
    }
  }

  // Inside every math segment, check unescaped { and } balance
  for (const seg of mathSegments) {
    const clean = seg.body.replace(/\\[{}]/g, '');
    let depth = 0;
    for (const ch of clean) {
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
      check(depth >= 0, `${label}: extra '}' inside ${seg.kind} math: ${seg.body}`);
    }
    equal(depth, 0, `${label}: unclosed '{' inside ${seg.kind} math: ${seg.body}`);
  }
}

const courses = {};
const nodes = new Map();
const context = vm.createContext({
  console,
  window: { APP: { renderMathInContainer() {} } },
  document: {
    getElementById(id) {
      return nodes.get(id) || null;
    }
  },
  CourseHub: {
    defineCourse(manifest) {
      (courses[manifest.id] ??= { data: {} }).manifest = manifest;
    },
    data(id) {
      return (courses[id] ??= { data: {} }).data;
    },
    registerLabs(id, labs) {
      courses[id].labs = labs;
    }
  }
});

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

function mountHtml(html) {
  nodes.clear();
  for (const m of html.matchAll(/<([a-z]+)\b([^>]*)>/gi)) {
    const attr = m[2];
    const idMatch = /\bid="([^"]+)"/.exec(attr);
    if (idMatch) {
      nodes.set(idMatch[1], {
        value: decode(/\bvalue="([^"]*)"/.exec(attr)?.[1] || ''),
        innerHTML: ''
      });
    }
  }
  for (const m of html.matchAll(/<select\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)) {
    const options = [...m[2].matchAll(/<option\b([^>]*)>/g)];
    const chosen = options.find((o) => /\bselected\b/.test(o[1])) || options[0];
    nodes.get(m[1]).value = decode(/\bvalue="([^"]*)"/.exec(chosen?.[1] || '')?.[1] || '');
  }
}

function setInputs(values) {
  for (const [id, v] of Object.entries(values)) {
    check(nodes.has(id), 'Missing lab input #' + id);
    nodes.get(id).value = String(v);
  }
}

function getOut(id) {
  check(nodes.has(id), 'Missing lab output #' + id);
  return nodes.get(id).innerHTML;
}

group('Registry, manifest, VM script loading & global ID uniqueness across all 3 courses', () => {
  const regTxt = read('courses/registry.js');
  check(regTxt.includes('"courses/mfc/"'), 'courses/registry.js must register courses/mfc/');

  for (const id of ['j1ac', 'c-lang', 'mfc']) {
    const prefix = `courses/${id}/`;
    vm.runInContext(read(prefix + 'course.js'), context, { filename: prefix + 'course.js' });
    for (const rel of courses[id].manifest.scripts) {
      vm.runInContext(read(prefix + rel), context, { filename: prefix + rel });
    }
  }

  const mfc = courses.mfc;
  equal(mfc.manifest.id, 'mfc', 'course id');
  equal(mfc.manifest.status, 'active', 'course status');
  equal(mfc.manifest.meta.code, 'J1MFC', 'course code');
  equal(mfc.manifest.chapters.length, 14, '14 chapters (ch1-ch12 + optional ch13-ch14)');

  const globalIds = new Set();
  for (const cid of ['j1ac', 'c-lang', 'mfc']) {
    for (const ch of Object.values(courses[cid].data)) {
      if (!ch || !ch.sections) continue;
      for (const item of [...(ch.lectureExercises || []), ...(ch.practiceQuestions || [])]) {
        check(item.id && !globalIds.has(item.id), `Duplicate or missing ID across hub: ${item.id}`);
        globalIds.add(item.id);
      }
    }
  }
});

group('Bilingual schema completeness, KaTeX balance & Non-examinable Ch 13–14 badges', () => {
  const mfc = courses.mfc;
  verifyMathString(mfc.manifest.overview.habitsEn, 'overview.habitsEn');
  verifyMathString(mfc.manifest.overview.habitsZh, 'overview.habitsZh');

  const expectedChKeys = [
    'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6',
    'ch7', 'ch8', 'ch9', 'ch10', 'ch11', 'ch12',
    'ch13', 'ch14'
  ];
  for (const ck of expectedChKeys) {
    const ch = mfc.data[ck];
    const isOptional = ck === 'ch13' || ck === 'ch14';
    check(ch, `Missing chapter data for ${ck}`);
    for (const f of ['number', 'titleEn', 'titleZh', 'subtitleEn', 'subtitleZh', 'examWeight']) {
      check(typeof ch[f] === 'string' && ch[f].trim().length > 0, `${ck}.${f} empty`);
      verifyMathString(ch[f], `${ck}.${f}`);
    }
    check(Array.isArray(ch.keyTakeaways) && ch.keyTakeaways.length >= 3, `${ck}.keyTakeaways`);
    for (const [i, t] of ch.keyTakeaways.entries()) {
      verifyMathString(t.en, `${ck}.keyTakeaways[${i}].en`);
      verifyMathString(t.zh, `${ck}.keyTakeaways[${i}].zh`);
    }

    check(Array.isArray(ch.sections) && ch.sections.length >= 2, `${ck}.sections`);
    for (const sec of ch.sections) {
      check(sec.id && sec.titleEn && sec.titleZh, `${ck} section header`);
      verifyMathString(sec.titleEn, `${ck}.${sec.id}.titleEn`);
      verifyMathString(sec.titleZh, `${ck}.${sec.id}.titleZh`);
      verifyMathString(sec.intuition.en, `${ck}.${sec.id}.intuition.en`);
      verifyMathString(sec.intuition.zh, `${ck}.${sec.id}.intuition.zh`);
      check(Array.isArray(sec.concepts) && sec.concepts.length >= 1, `${ck}.${sec.id}.concepts`);
      for (const [ci, c] of sec.concepts.entries()) {
        for (const cf of ['type', 'labelEn', 'labelZh', 'contentEn', 'contentZh']) {
          check(typeof c[cf] === 'string' && c[cf].trim(), `${ck}.${sec.id}.concepts[${ci}].${cf}`);
          verifyMathString(c[cf], `${ck}.${sec.id}.concepts[${ci}].${cf}`);
        }
        if (c.proofEn || c.proofZh) {
          verifyMathString(c.proofEn, `${ck}.${sec.id}.concepts[${ci}].proofEn`);
          verifyMathString(c.proofZh, `${ck}.${sec.id}.concepts[${ci}].proofZh`);
        }
      }
    }

    check(Array.isArray(ch.lectureExercises) && ch.lectureExercises.length >= 2, `${ck}.lectureExercises`);
    for (const ex of ch.lectureExercises) {
      for (const ef of ['sourceEn', 'sourceZh', 'questionEn', 'questionZh', 'solutionEn', 'solutionZh']) {
        check(typeof ex[ef] === 'string' && ex[ef].trim(), `${ex.id}.${ef}`);
        verifyMathString(ex[ef], `${ex.id}.${ef}`);
      }
    }

    const expectedPatMin = isOptional ? 1 : 4;
    check(Array.isArray(ch.examPatterns) && ch.examPatterns.length >= expectedPatMin, `${ck}.examPatterns count`);
    for (const [pi, p] of ch.examPatterns.entries()) {
      check(typeof p.freq === 'string' && p.freq.trim().length > 0, `${ck}.examPatterns[${pi}].freq`);
      for (const pf of ['titleEn', 'titleZh', 'descEn', 'descZh']) {
        check(typeof p[pf] === 'string' && p[pf].trim(), `${ck}.examPatterns[${pi}].${pf}`);
        verifyMathString(p[pf], `${ck}.examPatterns[${pi}].${pf}`);
      }
    }

    const expectedQMin = isOptional ? 5 : 12;
    check(Array.isArray(ch.practiceQuestions) && ch.practiceQuestions.length >= expectedQMin, `${ck}.practiceQuestions count`);
    for (const q of ch.practiceQuestions) {
      check(['tf', 'calc', 'proof', 'mcq'].includes(q.type), `${q.id} invalid type ${q.type}`);
      check(['easy', 'medium', 'hard'].includes(q.difficulty), `${q.id} invalid difficulty ${q.difficulty}`);
      for (const qf of ['sourceTagEn', 'sourceTagZh', 'questionEn', 'questionZh', 'hintEn', 'hintZh', 'answerShortEn', 'answerShortZh', 'solutionEn', 'solutionZh']) {
        check(typeof q[qf] === 'string' && q[qf].trim(), `${q.id}.${qf}`);
        verifyMathString(q[qf], `${q.id}.${qf}`);
      }
    }
  }

  // Non-examinable Chapters 13 & 14 explicit badges
  for (const optKey of ['ch13', 'ch14']) {
    const optCh = mfc.data[optKey];
    check(/Non-Examinable/i.test(optCh.titleEn) && optCh.titleZh.includes('选学不考'), `${optKey} title non-examinable badge`);
    for (const q of optCh.practiceQuestions) {
      check(/Non-Examinable/i.test(q.sourceTagEn) && q.sourceTagZh.includes('选学不考'), `${q.id} must carry Non-Examinable badge`);
    }
  }

  // 2018–2026 Past Exams & Feedback (8 papers) + Official Seminar Sheets (8 sheets) = 16 entries
  const pe = mfc.data.pastExams;
  const expectedYears = [
    '2025-26', '2024-25', '2023-24', '2022-23',
    '2021-22', '2020-21', '2019-20', '2018-19',
    'Wk1 · Sem 1', 'Wk1 · Sem 2', 'Wk2 · Sem 1', 'Wk2 · Sem 2',
    'Wk3 · Sem 1', 'Wk3 · Sem 2', 'Wk4 · Sem 1', 'Wk4 · Sem 2'
  ];
  check(pe && Array.isArray(pe.papers) && pe.papers.length === 16, '8 past exam papers + 8 official seminar sheets');
  equal(JSON.stringify(pe.papers.map((p) => p.year)), JSON.stringify(expectedYears), 'pastExams year ordering');
  verifyMathString(pe.overview.en, 'pastExams.overview.en');
  verifyMathString(pe.overview.zh, 'pastExams.overview.zh');
  for (const paper of pe.papers) {
    for (const pf of ['titleShort', 'titleEn', 'titleZh', 'summaryEn', 'summaryZh']) {
      check(typeof paper[pf] === 'string' && paper[pf].trim(), `${paper.year}.${pf}`);
      verifyMathString(paper[pf], `${paper.year}.${pf}`);
    }
    if (/^20\d\d-\d\d$/.test(paper.year)) {
      const allEn = paper.questions.map((q) => q.solutionEn).join('\n');
      const allZh = paper.questions.map((q) => q.solutionZh).join('\n');
      check(/Examiner (?:Generic )?(?:Feedback|Marking Comments)/i.test(allEn), `${paper.year} missing English Examiner Feedback`);
      check(/考官|评卷反馈/.test(allZh), `${paper.year} missing Chinese Examiner Feedback`);
    }
    for (const q of paper.questions) {
      for (const f of ['qNum', 'topicEn', 'topicZh', 'marks', 'questionEn', 'questionZh', 'solutionEn', 'solutionZh']) {
        check(typeof q[f] === 'string' && q[f].trim(), `${paper.year} ${q.qNum}.${f}`);
        verifyMathString(q[f], `${paper.year} ${q.qNum}.${f}`);
      }
      const svgEn = (q.solutionEn.match(/<svg[\s\S]*?<\/svg>/g) || []).length;
      const svgZh = (q.solutionZh.match(/<svg[\s\S]*?<\/svg>/g) || []).length;
      equal(svgEn, svgZh, `${paper.year} ${q.qNum}: SVG count must match between solutionEn and solutionZh`);
    }
  }
});

group('100% Full Lecture Notes exercise coverage audit (Ch 1–12)', () => {
  const mfc = courses.mfc.data;
  const requiredRefs = [
    ['ch1', ['1.6', '1.21', '1.25', '1.28', '1.39']],
    ['ch2', ['2.8', '2.15', '2.17', '2.21', '2.26']],
    ['ch3', ['3.9', '3.16', '3.20', '3.22', '3.28', '3.34', '3.40']],
    ['ch4', ['4.29', '4.30', '4.31', '4.32', '4.33']],
    ['ch5', ['5.16', '5.23', '5.28']],
    ['ch6', ['6.14', '6.20']],
    ['ch7', ['7.7', '7.15', '7.19', '7.20']],
    ['ch8', ['8.9', '8.16']],
    ['ch9', ['9.8', '9.9', '9.18', '9.19']],
    ['ch10', ['10.6', '10.7', '10.14', '10.15', '10.16', '10.24', '10.25']],
    ['ch11', ['11.5', '11.8', '11.11', '11.15']],
    ['ch12', ['12.3', '12.6', '12.7', '12.9']]
  ];
  for (const [ck, nums] of requiredRefs) {
    const joined = mfc[ck].lectureExercises.map((e) => `${e.sourceEn} ${e.questionEn} ${e.solutionEn}`).join('\n');
    for (const num of nums) {
      check(joined.includes(num), `${ck} missing Exercise ${num}`);
    }
  }
  // Verify all 20 functions f_1 .. f_20 of Exercise 4.29 are present
  const ch4Joined = mfc.ch4.lectureExercises.map((e) => `${e.questionEn} ${e.solutionEn}`).join('\n');
  for (let k = 1; k <= 20; k++) {
    check(ch4Joined.includes(`f_${k}(x)`) || ch4Joined.includes(`f_{${k}}(x)`), `Exercise 4.29 missing f_${k}`);
  }
  // Verify Ch 11 practice & exercise answers use direct log(x + sqrt(1+x^2)) rather than arsinh/sinh^-1
  for (const q of mfc.ch11.practiceQuestions) {
    check(!/arsinh|sinh\^\{-1\}/i.test(q.answerShortEn + q.answerShortZh), `${q.id} answerShort should not use arsinh/sinh^-1`);
  }
});

group('All 14 chapter labs + 15 output panels: defaults, preset sweeps & invalid-input guards', () => {
  const labs = courses.mfc.labs;
  const all14Keys = [
    'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6',
    'ch7', 'ch8', 'ch9', 'ch10', 'ch11', 'ch12',
    'ch13', 'ch14'
  ];
  for (const ck of all14Keys) {
    const chLabHtml = labs.renderLabForChapter(ck);
    check(chLabHtml.includes('lab-card'), `${ck} lab card missing`);
  }

  mountHtml(labs.renderAllLabsView());
  labs.initActiveLabs('labs');
  const expectedOuts = [
    'mfc_ch1_out',
    'mfc_ch2_out',
    'mfc_ch3_out',
    'mfc_ch4_out',
    'mfc_ch5_curve_out',
    'mfc_ch5_lh_out',
    'mfc_ch6_out',
    'mfc_ch7_out',
    'mfc_ch8_out',
    'mfc_ch9_out',
    'mfc_ch10_out',
    'mfc_ch11_out',
    'mfc_ch12_out',
    'mfc_ch13_out',
    'mfc_ch14_out'
  ];
  for (const id of expectedOuts) {
    const html = getOut(id);
    check(html.trim().length > 80, `${id} default output too short`);
    check(!/NaN|undefined/.test(html), `${id} contains NaN or undefined`);
    verifyMathString(html, `lab default ${id}`);
  }

  // Sweep presets across Ch 1–14
  for (const v of ['ex128', 'ex125_1', 'ex125_2', 'ex125_3']) {
    setInputs({ mfc_ch1_set: v, mfc_ch1_eps: 0.08 });
    labs.runCh1Lab();
    const h = getOut('mfc_ch1_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch1 preset ${v}`);
    verifyMathString(h, `ch1 preset ${v}`);
  }
  for (const v of ['rat1', 'squeeze', 'quad', 'div']) {
    setInputs({ mfc_ch2_seq: v, mfc_ch2_eps: 0.1, mfc_ch2_maxn: 25 });
    labs.runCh2Lab();
    const h = getOut('mfc_ch2_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch2 preset ${v}`);
    verifyMathString(h, `ch2 preset ${v}`);
  }
  for (const fn of ['sq', 'quad', 'recip']) {
    for (const sp of ['cont', 'spike']) {
      setInputs({ mfc_ch3_fn: fn, mfc_ch3_a: 2, mfc_ch3_eps: 0.2, mfc_ch3_spike: sp });
      labs.runCh3Lab();
      const h = getOut('mfc_ch3_out');
      check(!/NaN|undefined/.test(h), `ch3 ${fn}/${sp}`);
      verifyMathString(h, `ch3 ${fn}/${sp}`);
    }
  }
  for (const fn of ['cube', 'abs', 'sqrt', 'osc1', 'osc2']) {
    setInputs({ mfc_ch4_fn: fn, mfc_ch4_h: 0.2 });
    labs.onCh4Preset();
    const h = getOut('mfc_ch4_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch4 preset ${fn}`);
    verifyMathString(h, `ch4 preset ${fn}`);
  }
  for (const cv of ['ex528', 'circle', 'ex620']) {
    for (const t of [-1, 0, 1]) {
      setInputs({ mfc_ch5_curve: cv, mfc_ch5_t: t });
      labs.runCh5CurveLab();
      const h = getOut('mfc_ch5_curve_out');
      check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch5 curve ${cv} t=${t}`);
      verifyMathString(h, `ch5 curve ${cv} t=${t}`);
    }
  }
  for (const lh of ['trap_log', 'trap_sub', 'circular', 'osc', 'valid2', 'pow1inf']) {
    setInputs({ mfc_ch5_lh: lh });
    labs.runCh5LhLab();
    const h = getOut('mfc_ch5_lh_out');
    check(!/NaN|undefined/.test(h), `ch5 lh ${lh}`);
    verifyMathString(h, `ch5 lh ${lh}`);
  }
  for (const fn of ['exp', 'sin', 'log1', 'sqrt1']) {
    setInputs({ mfc_ch7_fn: fn, mfc_ch7_n: 3, mfc_ch7_h: 0.1 });
    labs.onCh7Preset();
    const h = getOut('mfc_ch7_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch7 preset ${fn}`);
    verifyMathString(h, `ch7 preset ${fn}`);
  }
  for (const fn of ['quad', 'lin', 'exp2x', 'spike', 'dirichlet']) {
    setInputs({ mfc_ch8_fn: fn, mfc_ch8_n: 8, mfc_ch8_eps: 0.2 });
    labs.runCh8Lab();
    const h = getOut('mfc_ch8_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch8 preset ${fn}`);
    verifyMathString(h, `ch8 preset ${fn}`);
  }
  for (const mode of ['sgn', 'pulse', 'pinf', 'pzero']) {
    setInputs({ mfc_ch9_mode: mode });
    labs.onCh9Preset();
    const h = getOut('mfc_ch9_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch9 preset ${mode}`);
    verifyMathString(h, `ch9 preset ${mode}`);
  }
  for (const mode of ['sub', 'parts', 'pf_ok', 'pf_pole']) {
    setInputs({ mfc_ch10_mode: mode, mfc_ch10_b: 1, mfc_ch10_eps: 0.1 });
    labs.runCh10Lab();
    const h = getOut('mfc_ch10_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch10 preset ${mode}`);
    verifyMathString(h, `ch10 preset ${mode}`);
  }
  for (const [mode, a, b] of [['trig_branch', 1, 0.5], ['hyp', 1, 1], ['parity', 2, 2]]) {
    setInputs({ mfc_ch11_mode: mode, mfc_ch11_a: a, mfc_ch11_b: b });
    labs.runCh11Lab();
    const h = getOut('mfc_ch11_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch11 preset ${mode}`);
    verifyMathString(h, `ch11 preset ${mode}`);
  }
  for (const pr of ['ex122_4', 'ex123_8', 'fine32', 'tail18']) {
    setInputs({ mfc_ch12_preset: pr });
    labs.onCh12Preset();
    const h = getOut('mfc_ch12_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch12 preset ${pr}`);
    verifyMathString(h, `ch12 preset ${pr}`);
  }
  for (const fn of ['ex135', 'ex132', 'ex133']) {
    setInputs({ mfc_ch13_fn: fn, mfc_ch13_a: 1, mfc_ch13_b: 2, mfc_ch13_v1: 3, mfc_ch13_v2: -4 });
    labs.onCh13Preset();
    const h = getOut('mfc_ch13_out');
    check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch13 preset ${fn}`);
    verifyMathString(h, `ch13 preset ${fn}`);
  }
  for (const cv of ['seg', 'arc', 'parab', 'retrace']) {
    for (const dir of ['fwd', 'rev']) {
      setInputs({ mfc_ch14_curve: cv, mfc_ch14_dir: dir, mfc_ch14_k: 1 });
      labs.runCh14Lab();
      const h = getOut('mfc_ch14_out');
      check(!/NaN|undefined/.test(h) && h.includes('<svg'), `ch14 preset ${cv} ${dir}`);
      verifyMathString(h, `ch14 preset ${cv} ${dir}`);
    }
  }

  // Edge-case / invalid-input guards across Ch 1–14
  setInputs({ mfc_ch1_eps: -0.5 });
  labs.runCh1Lab();
  check(getOut('mfc_ch1_out').includes('⚠️'), 'ch1 negative eps guard');

  setInputs({ mfc_ch3_fn: 'recip', mfc_ch3_a: 0, mfc_ch3_eps: 0.2 });
  labs.runCh3Lab();
  check(getOut('mfc_ch3_out').includes('⚠️'), 'ch3 1/x at a=0 guard');

  setInputs({ mfc_ch4_fn: 'sqrt', mfc_ch4_a: -2.9, mfc_ch4_h: 0.5 });
  labs.runCh4Lab();
  check(getOut('mfc_ch4_out').includes('⚠️'), 'ch4 sqrt domain guard');

  setInputs({ mfc_ch6_a: 0, mfc_ch6_p: -2, mfc_ch6_q: 3 });
  labs.runCh6Lab();
  check(getOut('mfc_ch6_out').includes('⚠️'), 'ch6 a=0 guard');

  setInputs({ mfc_ch6_a: 1, mfc_ch6_p: 4, mfc_ch6_q: 2 });
  labs.runCh6Lab();
  check(getOut('mfc_ch6_out').includes('⚠️'), 'ch6 p>=q guard');

  setInputs({ mfc_ch7_fn: 'log1', mfc_ch7_n: 3, mfc_ch7_x: -0.2, mfc_ch7_h: 0.1 });
  labs.runCh7Lab();
  check(getOut('mfc_ch7_out').includes('⚠️'), 'ch7 log1 x<=0 domain guard');

  setInputs({ mfc_ch8_fn: 'quad', mfc_ch8_n: 1, mfc_ch8_eps: 0.1 });
  labs.runCh8Lab();
  check(getOut('mfc_ch8_out').includes('⚠️'), 'ch8 n<2 guard');

  setInputs({ mfc_ch9_mode: 'pinf', mfc_ch9_p: 2, mfc_ch9_R: 0.5 });
  labs.runCh9Lab();
  check(getOut('mfc_ch9_out').includes('⚠️'), 'ch9 R<=1 guard');

  setInputs({ mfc_ch10_mode: 'pf_pole', mfc_ch10_b: 1, mfc_ch10_eps: 1.5 });
  labs.runCh10Lab();
  check(getOut('mfc_ch10_out').includes('⚠️'), 'ch10 pf_pole eps>=1 guard');

  setInputs({ mfc_ch11_mode: 'trig_branch', mfc_ch11_a: 1, mfc_ch11_b: 1.5 });
  labs.runCh11Lab();
  check(getOut('mfc_ch11_out').includes('⚠️'), 'ch11 trig_branch |b|>=1 guard');

  setInputs({ mfc_ch12_x: 1, mfc_ch12_n: 0 });
  labs.runCh12Lab();
  check(getOut('mfc_ch12_out').includes('⚠️'), 'ch12 n<2 guard');

  setInputs({ mfc_ch13_v1: 0, mfc_ch13_v2: 0 });
  labs.runCh13Lab();
  check(getOut('mfc_ch13_out').includes('⚠️'), 'ch13 zero direction vector guard');

  setInputs({ mfc_ch13_fn: 'ex133', mfc_ch13_a: 1, mfc_ch13_b: 0, mfc_ch13_v1: 1, mfc_ch13_v2: 1 });
  labs.runCh13Lab();
  check(getOut('mfc_ch13_out').includes('⚠️'), 'ch13 log domain y<=0 guard');

  setInputs({ mfc_ch14_curve: 'retrace', mfc_ch14_dir: 'fwd', mfc_ch14_k: 0 });
  labs.runCh14Lab();
  check(getOut('mfc_ch14_out').includes('⚠️'), 'ch14 k<1 guard');
});

group('Independent numerical verification of derivatives, limits, tangents & extrema', () => {
  const diff = (fn, x, h = 1e-6) => (fn(x + h) - fn(x - h)) / (2 * h);

  // Ch 3 Q4 piecewise continuity system: a = -8/5, b = -9/5
  const a3 = -8 / 5, b3 = -9 / 5;
  near(-a3 + 2 * b3, 1 + 3 * a3 - b3, 1e-12, 'ch3-q4 continuity at x=-1');
  near(4 + 3 * a3 - b3, 3 * 2 - 5, 1e-12, 'ch3-q4 continuity at x=2');

  // Ch 4 Q3 piecewise differentiability at x=1: a = -3, b = -3
  const a4 = -3, b4 = -3;
  near(a4 + 3 - 1, b4 + 2, 1e-12, 'ch4-q3 value match at x=1');
  near(2 * a4 + 3, b4, 1e-12, 'ch4-q3 slope match at x=1');

  // Ch 4 & Ch 5 symbolic derivatives vs central finite differences
  const cases = [
    [(x) => Math.sqrt(x + 3), (x) => 1 / (2 * Math.sqrt(x + 3)), 1.0, 'ch4-q1 sqrt(x+3)'],
    [(x) => 2 / (x + 1), (x) => -2 / ((x + 1) ** 2), 1.0, 'ch4-q2 2/(x+1)'],
    [(x) => Math.exp(-2 * x) * Math.cos(3 * x), (x) => -Math.exp(-2 * x) * (2 * Math.cos(3 * x) + 3 * Math.sin(3 * x)), 0.7, 'ch4-q6a'],
    [(x) => Math.log(2 * x - 1) / (x * x + 1), (x) => (2 * (x * x + 1) - 2 * x * (2 * x - 1) * Math.log(2 * x - 1)) / ((2 * x - 1) * (x * x + 1) ** 2), 1.5, 'ch4-q6b'],
    [(x) => Math.sqrt(1 + Math.sin(x) ** 2), (x) => (Math.sin(x) * Math.cos(x)) / Math.sqrt(1 + Math.sin(x) ** 2), 0.9, 'ch4-q6c'],
    [(x) => Math.pow(x, Math.sqrt(x)), (x) => Math.pow(x, Math.sqrt(x) - 0.5) * (1 + 0.5 * Math.log(x)), 2.2, 'Ex 5.23(2) x^sqrt(x)'],
    [(x) => Math.pow(Math.sin(x), x), (x) => Math.pow(Math.sin(x), x) * (Math.log(Math.sin(x)) + (x * Math.cos(x)) / Math.sin(x)), 1.1, 'Ex 5.23(4) (sin x)^x'],
    [(x) => x * Math.asin(x) + Math.sqrt(1 - x * x), (x) => Math.asin(x), 0.4, 'ch5-q2b'],
    [(x) => Math.pow(1 + x * x, Math.atan(x)), (x) => Math.pow(1 + x * x, Math.atan(x) - 1) * (Math.log(1 + x * x) + 2 * x * Math.atan(x)), 1.3, 'ch5-q7a']
  ];
  for (const [f, df, x0, name] of cases) {
    near(df(x0), diff(f, x0), 1e-7, name);
  }

  // Ex 5.28 self-intersection at t = ±sqrt(3) -> (4, 0)
  const s3 = Math.sqrt(3);
  near(s3 * s3 + 1, 4, 1e-12, 'Ex 5.28 x(sqrt(3))');
  near(s3 ** 3 - 3 * s3, 0, 1e-12, 'Ex 5.28 y(sqrt(3))');
  near((-s3) ** 3 - 3 * (-s3), 0, 1e-12, 'Ex 5.28 y(-sqrt(3))');

  // Ex 6.14 & Seminar 2 Capstone on [-3, 4] via Lab 6
  mountHtml(courses.mfc.labs.renderAllLabsView());
  setInputs({ mfc_ch6_a: 1, mfc_ch6_b: -3, mfc_ch6_c: -9, mfc_ch6_d: 5, mfc_ch6_p: -3, mfc_ch6_q: 4 });
  courses.mfc.labs.runCh6Lab();
  const ch6Out = getOut('mfc_ch6_out');
  check(ch6Out.includes('10') && ch6Out.includes('-22') && ch6Out.includes('x = -3,\\ x = 3'), 'Ex 6.14 tied global minimum at x=-3 and x=3');

  // Ch 13 Ex 13.5 & Worked Companion 2 via Lab 13
  setInputs({ mfc_ch13_fn: 'ex135', mfc_ch13_a: 1, mfc_ch13_b: 2, mfc_ch13_v1: 1, mfc_ch13_v2: 1 });
  courses.mfc.labs.runCh13Lab();
  check(getOut('mfc_ch13_out').includes(String(Number((3 * Math.SQRT2).toFixed(5)))), 'Ex 13.5 D_u f(1,2) = 3*sqrt(2)');

  setInputs({ mfc_ch13_fn: 'ex132', mfc_ch13_a: 1, mfc_ch13_b: 2, mfc_ch13_v1: 3, mfc_ch13_v2: -4 });
  courses.mfc.labs.runCh13Lab();
  check(getOut('mfc_ch13_out').includes('2.4'), 'Ch 13 Companion 2 D_u f(1,2) = 12/5 = 2.4');
});

console.log(`PASS ALL ${checks} J1MFC assertions!`);

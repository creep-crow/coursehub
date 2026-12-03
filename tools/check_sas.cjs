#!/usr/bin/env node
// Run with `node tools/check_sas.cjs`. The offline course is the only input.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const courseDir = path.resolve(__dirname, '../courses/sas');
const keys = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6'];
const data = {};
const controls = new Map();
let manifest, labs;
const hub = {
  defineCourse(value) { manifest = value; },
  data(id) { assert.equal(id, 'sas'); return data; },
  registerLabs(id, value) { assert.equal(id, 'sas'); labs = value; }
};
const context = vm.createContext({
  CourseHub: hub, window: { CourseHub: hub, APP: { renderMathInContainer() {} } },
  document: { getElementById: id => controls.get(id) || null }
});
function load(script) {
  const file = path.join(courseDir, script);
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
}
function text(value, label) {
  assert.ok(typeof value === 'string' && value.trim(), `${label}: missing text`);
}
function unique(values, label) {
  assert.ok(Array.isArray(values), `${label}: expected an array`);
  assert.equal(new Set(values).size, values.length, `${label}: duplicate entry`);
}
function close(actual, expected, tolerance, label) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${label}: got ${actual}, expected ${expected}`);
}
function sum(terms, term) {
  let value = 0;
  for (let k = 1; k <= terms; k++) value += term(k);
  return value;
}
function capture(source, pattern, label) {
  const match = pattern.exec(source);
  assert.ok(match, `${label}: expected ${pattern}`);
  return match.slice(1).map(Number);
}
function fraction(source, pattern, label) {
  const [top, bottom] = capture(source, pattern, label);
  assert.ok(bottom > 0, `${label}: denominator must be positive`);
  return top / bottom;
}

load('course.js');
assert.equal(manifest.id, 'sas');
assert.deepEqual(Array.from(manifest.chapters, ch => ch.key), keys);
unique(manifest.scripts, 'manifest scripts');
for (const script of manifest.scripts) load(script);

// Compare published short answers in each language with independent evaluations.
function checkChapterAnswers() {
  const practice = new Map();
  const exercises = new Set();
  for (const key of keys) {
    const chapter = data[key];
    assert.equal(chapter.id, key);
    for (const q of chapter.practiceQuestions) {
      assert.ok(!practice.has(q.id), `duplicate question ${q.id}`);
      practice.set(q.id, q);
    }
    for (const ex of chapter.lectureExercises) {
      assert.ok(!exercises.has(ex.id), `duplicate exercise ${ex.id}`);
      exercises.add(ex.id);
    }
  }
  for (const lang of ['En', 'Zh']) {
    function answer(id) { return practice.get(`sas-${id}`)[`answerShort${lang}`]; }
    const density = answer('ch1-q7');
    const [m, n] = capture(density, /p\s*=\s*\\frac\{(\d+)\}\{(\d+)\}/, 'ch1 rational witness');
    assert.equal(n, Math.floor(1 / 0.03) + 1);
    assert.equal(m, Math.floor(n * Math.SQRT2) + 1);
    assert.ok(m / n > Math.SQRT2 && m / n < Math.SQRT2 + 0.03);

    const limits = answer('ch2-q2');
    const [a, b] = capture(limits, /\(a\)\s*\$(-?\d+)\$.*?\(b\)\s*\$(-?\d+)\$/, 'ch2 rational limits');
    assert.equal(a, 4 / 2); assert.equal(b, 0 / 3);
    close(fraction(limits, /\(c\)\s*\$\\frac\{(\d+)\}\{(\d+)\}/, 'ch2 product limit'), 2 * 3 / 5, 0, 'ch2 leading coefficients');

    const [exponent, limit] = capture(answer('ch3-q2'), /e\^\{(-?\d+)\}\$.*?\$(-?\d+)\$/, 'ch3 exponential limits');
    const large = 1e8;
    close(Math.exp(exponent), Math.exp((2 * large + 5) * Math.log1p(-3 / large)), 1e-8, 'ch3 first limit');
    close(limit, Math.exp(3 * large * Math.log1p(2 / large ** 2)), 1e-7, 'ch3 second limit');

    for (const n of [2, 3, 4]) {
      const pattern = new RegExp(`c_${n}\\s*=\\s*\\\\frac\\{(\\d+)\\}\\{(\\d+)\\}`);
      const actual = fraction(answer('ch4-q10'), pattern, `ch4 convolution c_${n}`);
      close(actual, sum(n - 1, k => 2 ** -k * 3 ** (k - n)), 1e-15, `ch4 convolution c_${n}`);
    }
    const alternating = fraction(answer('ch5-q12'), /\\frac\{(\d+)\}\{(\d+)\}\$[.。]\s*$/, 'ch5 sum');
    close(alternating, sum(50, k => 2 ** ((-1) ** k) / 3 ** k), 1e-15, 'ch5 even/odd series');
    for (const exponent of [1, 2]) {
      const numerator = exponent === 1 ? 'n' : 'n\\^2';
      const pattern = new RegExp(`\\\\frac\\{${numerator}\\}\\{3\\^n\\}\\s*=\\s*\\\\frac\\{(\\d+)\\}\\{(\\d+)\\}`);
      close(fraction(answer('ch6-q8'), pattern, 'ch6 differentiated geometric sum'), sum(80, n => n ** exponent / 3 ** n), 1e-14, `ch6 moment ${exponent}`);
    }
  }
  console.log(`PASS 6 chapters, ${practice.size} practice questions, ${exercises.size} lecture exercises, bilingual numerical samples`);
  return exercises;
}

function mount(html) {
  controls.clear();
  for (const [, attrs] of html.matchAll(/<[\w-]+\b([^>]*)>/g)) {
    const id = /\bid="([^"]+)"/.exec(attrs)?.[1];
    if (!id) continue;
    assert.ok(!controls.has(id), `duplicate lab control ${id}`);
    controls.set(id, { value: /\bvalue="([^"]*)"/.exec(attrs)?.[1] || '', innerHTML: '', style: {} });
  }
  for (const [, id, body] of html.matchAll(/<select\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)) {
    const options = [...body.matchAll(/<option\b([^>]*)>/g)];
    const selected = options.find(option => /\bselected\b/.test(option[1])) || options[0];
    controls.get(id).value = /\bvalue="([^"]*)"/.exec(selected[1])[1];
  }
}
function output(chapter) {
  const html = controls.get(`sas_ch${chapter}_out`).innerHTML;
  text(html, `ch${chapter} lab output`);
  assert.doesNotMatch(html, /\b(?:NaN|Infinity)\b|\[object Object\]/, `ch${chapter} numeric output`);
  return html;
}
function checkLabs() {
  mount(labs.renderAllLabsView());
  labs.initActiveLabs('labs');
  keys.forEach((key, i) => {
    assert.ok(labs.renderLabForChapter(key).includes(`id="sas_${key}_out"`), `${key} lab missing`);
    output(i + 1);
  });
  function run(chapter, params) {
    for (const [name, value] of Object.entries(params)) controls.get(`sas_ch${chapter}_${name}`).value = String(value);
    controls.get(`sas_ch${chapter}_out`).innerHTML = '';
    labs[`runCh${chapter}Lab`]();
    return output(chapter);
  }
  const rational = run(1, { c: 2, p0: 2, steps: 3, x: 1.414, y: 1.415 });
  for (const result of [String.raw`\frac{10}{7}`, String.raw`\frac{17}{12}`, String.raw`\frac{1416}{1001}`]) {
    assert.ok(rational.includes(result), `ch1 lab expected ${result}`);
  }
  const eps = 0.0001;
  const thresholds = run(2, { seq: 'cos_n2', eps, maxn: 35 });
  const [proof] = capture(thresholds, /N_\{\\text\{proof\}\}[\s\S]*?=\s*\\mathbf\{(\d+)\}/, 'ch2 proof bound');
  assert.equal(proof, Math.floor(1 / Math.sqrt(eps)) + 1, 'ch2 strict epsilon bound');
  const [minimal] = capture(thresholds, /N_\{\\min\}\(\\varepsilon\)\s*=\s*\\mathbf\{(\d+)\}/, 'ch2 sharp bound');
  let lastMiss = 0;
  for (let n = 1; n < proof; n++) if (Math.abs(Math.cos(n)) / n ** 2 >= eps) lastMiss = n;
  assert.equal(minimal, lastMiss + 1, 'ch2 last term outside epsilon band');
  const stolz = run(3, { mode: 'ebracket', n: 30 });
  assert.ok(stolz.includes((sum(30, k => 1 / k) / Math.log(30)).toFixed(5)), 'ch3 Stolz ratio at n=30');
  const rearranged = run(4, { mode: 'rearr', gamma: 1, n: 30 });
  const [actual] = capture(rearranged, /s\^\{\\text\{Ex40\}\}_\{30\} = \\mathbf\{([\d.]+)\}/, 'ch4 rearranged series');
  close(actual, 0.5 * sum(20, k => (-1) ** (k - 1) / k), 5e-9, 'ch4 rearrangement identity');
  const r = -0.5;
  const series = run(5, { preset: 'krk', param: r, n: 20 });
  const [seriesSum] = capture(series, /\\frac\{r\}\{\(1-r\)\^2\} = \\mathbf\{(-?[\d.]+)\}/, 'ch5 signed geometric derivative');
  close(seriesSum, sum(80, k => k * r ** k), 5e-7, 'ch5 series sum');
  const x = 0.2;
  const taylor = run(6, { mode: 'taylor', fn: 'exp_cos', deg: 4, x });
  const [polynomial] = capture(taylor, /T_\{4\}\(x_0\) = \\mathbf\{(-?[\d.]+)\}/, 'ch6 Taylor polynomial');
  close(polynomial, 1 - 3*x + 2.5*x**2 + 1.5*x**3 - 119/24*x**4, 5e-9, 'ch6 fourth-degree Taylor value');
  console.log('PASS all 6 labs mounted and initialized, 6 numerical reference cases');
}

// The 41 published subparts are immutable. The blueprint covers a representative subset.
function checkPapers() {
  const marks = {
    '2025-26': [[3, 3, 4, 3, 5, 7], [2, 3, 3, 4, 4, 4, 5]],
    '2024-25': [[2, 3, 3, 3, 3, 6, 2, 3], [2, 3, 4, 2, 2, 3, 3, 6]],
    '2023-24': [[2, 2, 6, 5, 4, 6], [5, 3, 4, 8, 3, 2]]
  };
  const papers = data.pastExams.papers;
  assert.deepEqual(Array.from(papers, p => p.year), Object.keys(marks));
  const questions = new Map();
  for (const paper of papers) {
    let index = 0;
    for (const [section, parts] of marks[paper.year].entries()) {
      for (const [letter, value] of parts.entries()) {
        const q = paper.questions[index++];
        const qNum = `Q${section + 1}(${String.fromCharCode(97 + letter)})`;
        const key = `${paper.year}:${qNum}`;
        assert.equal(q.qNum, qNum, key); assert.equal(q.marks, `${value} marks`, key);
        for (const field of ['topicEn','topicZh','questionEn','questionZh','solutionEn','solutionZh']) text(q[field], `${key}.${field}`);
        assert.match(q.solutionEn, /Examiner Feedback/, key); assert.match(q.solutionZh, /官方考官评卷反馈/, key);
        questions.set(key, value);
      }
    }
    assert.equal(paper.questions.length, index, `${paper.year} subparts`);
  }
  assert.equal(questions.size, 41);
  console.log('PASS 41 historic exam subparts across 3 papers, 150 marks');
  return questions;
}

// Match the CourseHub concept ID algorithm (FNV-1a over UTF-16 code units).
function fingerprint(value) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) hash = Math.imul(hash ^ value.charCodeAt(i), 0x01000193);
  return (hash >>> 0).toString(16).padStart(8, '0');
}
function checkGraph() {
  const expected = new Map();
  for (const key of keys) for (const section of data[key].sections) for (const concept of section.concepts) {
    const id = `sas:${key}:${fingerprint(`${concept.type}|${concept.labelEn}`)}`;
    assert.ok(!expected.has(id), `duplicate concept ${id}`);
    expected.set(id, { chapter: key, sectionId: section.id, labelEn: concept.labelEn, labelZh: concept.labelZh });
  }
  const { nodes, edges } = data.graph;
  unique(nodes.map(node => node.id), 'graph nodes');
  assert.equal(nodes.length, expected.size, 'one graph node per concept');
  const next = new Map(), incoming = new Map();
  for (const node of nodes) {
    assert.ok(expected.has(node.id), `unknown concept hash ${node.id}`);
    for (const [field, value] of Object.entries(expected.get(node.id))) assert.equal(node[field], value, `${node.id}.${field}`);
    text(node.ref, node.id);
    next.set(node.id, []); incoming.set(node.id, 0);
  }
  const edgeIds = new Set();
  for (const { premises, conclusion, ref, partial, scope } of edges) {
    assert.ok(next.has(conclusion), `unknown conclusion ${conclusion}`);
    text(ref, conclusion); if (partial) text(scope, `${conclusion} scope`);
    unique(premises, `${conclusion} premises`); assert.ok(premises.length, `empty premises for ${conclusion}`);
    const edge = JSON.stringify([[...premises].sort(), conclusion]);
    assert.ok(!edgeIds.has(edge), `duplicate hyperedge ${edge}`); edgeIds.add(edge);
    for (const id of premises) {
      assert.ok(next.has(id), `unknown premise ${id}`);
      next.get(id).push(conclusion); incoming.set(conclusion, incoming.get(conclusion) + 1);
    }
  }
  const queue = [...incoming.keys()].filter(id => incoming.get(id) === 0);
  for (const id of queue) assert.ok(next.get(id).length, `isolated concept ${id}`);
  for (let i = 0; i < queue.length; i++) for (const id of next.get(queue[i])) {
    incoming.set(id, incoming.get(id) - 1);
    if (incoming.get(id) === 0) queue.push(id);
  }
  assert.equal(queue.length, nodes.length, 'cycle in prerequisite graph');
  console.log(`PASS ${nodes.length} concept hashes and bilingual labels, ${edges.length} acyclic hyperedges`);
  return expected;
}

function checkBlueprint(concepts, questions, exercises) {
  const rules = data.misconceptions;
  const ruleById = new Map(rules.map(rule => [rule.id, rule]));
  assert.equal(ruleById.size, rules.length, 'duplicate misconception ID');
  const required = ['M-SAS-ADJ-CAUCHY', 'M-SAS-LIMSUP-DROP', 'M-SAS-CIRCULAR', 'M-MFC-QUANT-FLIP', 'M-CONV-N0-BLEED', 'M-SAS-NULL-CONVERSE', 'M-SAS-ENDPOINTS'];
  for (const id of required) assert.ok(ruleById.has(id), `missing rule ${id}`);
  for (const rule of rules) {
    assert.equal(rule.courseId, 'sas', rule.id);
    for (const field of ['titleEn','titleZh','buggyRuleEn','buggyRuleZh','counterexampleEn','counterexampleZh','scope','examinerNote','verifierSignature']) text(rule[field], `${rule.id}.${field}`);
    assert.ok(Number.isFinite(rule.kappa) && rule.kappa > 0 && rule.kappa <= 1, `${rule.id}.kappa`);
    unique(rule.corruptsNodeIds, rule.id); assert.ok(rule.corruptsNodeIds.length, `${rule.id} target concepts`);
    for (const id of rule.corruptsNodeIds) assert.ok(concepts.has(id), `${rule.id}: unknown concept ${id}`);
    unique(rule.manifestedInExamIds, rule.id);
    for (const id of rule.manifestedInExamIds) assert.ok(id.startsWith('sas:exam:') && questions.has(id.slice('sas:exam:'.length)), `${rule.id}: unknown exam ${id}`);
    unique(rule.exemptions, `${rule.id} exemptions`); unique(rule.interferesAcross, `${rule.id} cross-course references`);
  }
  const convention = ruleById.get('M-CONV-N0-BLEED');
  for (const exemption of ['power_series_index_0', 'geometric_series_index_0']) assert.ok(convention.exemptions.includes(exemption), `missing ${exemption}`);
  const blueprint = data.examBlueprint;
  assert.equal(blueprint.courseId, 'sas'); assert.equal(blueprint.paperMaxMarks, 50);
  unique(blueprint.items.map(item => item.id), 'blueprint items');
  const mapped = new Set(), seminar = new Set(), hazards = new Set();
  for (const item of blueprint.items) {
    assert.equal(item.syllabusScope, 'core', item.id); text(item.examinerNote, item.id);
    const key = `${item.parentPaperYear}:${item.parentQNum}`;
    if (item.parentPaperYear === 'Seminar 1') {
      assert.ok(exercises.has(item.parentQNum), `missing seminar exercise ${key}`);
      assert.ok(!seminar.has(item.parentQNum), `duplicate seminar exercise ${key}`); seminar.add(item.parentQNum);
      assert.equal(item.id, `sas:${key}:${item.subPart}`);
      assert.equal(item.marks, 0, key); assert.equal(item.recurrenceWeight, 0, key);
    } else {
      assert.ok(questions.has(key), `unknown blueprint parent ${key}`);
      assert.equal(item.id, `sas:${key}`); assert.equal(item.subPart, item.parentQNum);
      mapped.add(key);
      assert.equal(item.marks, questions.get(key), key); assert.equal(item.recurrenceWeight, 1 / 3, key);
    }
    assert.ok(Array.isArray(item.conceptClauses) && item.conceptClauses.length, `${key}: missing solution routes`);
    for (const clause of item.conceptClauses) {
      unique(clause, key); assert.ok(clause.length, `${key}: empty solution route`);
      for (const id of clause) assert.ok(concepts.has(id), `${key}: unknown concept ${id}`);
    }
    unique(item.hazardMalRules.map(h => h.id), `${key} misconception hazards`);
    for (const hazard of item.hazardMalRules) {
      assert.ok(ruleById.has(hazard.id), `${key}: unknown rule ${hazard.id}`);
      assert.equal(hazard.kappa, ruleById.get(hazard.id).kappa, `${key}: hazard weight ${hazard.id}`);
      hazards.add(hazard.id);
    }
  }
  assert.deepEqual([...seminar].sort(), ['sas-ch1-ex3','sas-ch1-ex4','sas-ch1-ex5','sas-ch1-ex6']);
  assert.ok(mapped.size >= 31, 'missing historical blueprint coverage');
  for (const id of required) assert.ok(hazards.has(id), `rule absent from blueprint: ${id}`);
  console.log(`PASS ${mapped.size} graded blueprint items, ${seminar.size} zero-weight seminar exercises, ${rules.length} misconception rules`);
}

const exercises = checkChapterAnswers();
checkLabs();
const questions = checkPapers();
const concepts = checkGraph();
checkBlueprint(concepts, questions, exercises);

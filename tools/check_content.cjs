/* Content/laboratory regressions. Run from any directory: node tools/check_content.cjs
 * This executes the shipped scripts in an isolated VM, not a browser or C compiler.
 * --overlay DIR is for reviewing a patch before applying it; unchanged files use the project root.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const overlayIndex = process.argv.indexOf('--overlay');
const overlay = overlayIndex < 0 ? null : path.resolve(process.argv[overlayIndex + 1]);
const read = rel => fs.readFileSync(overlay && fs.existsSync(path.join(overlay, rel)) ? path.join(overlay, rel) : path.join(root, rel), 'utf8');
let checks = 0;
function check(value, message) { checks++; assert.ok(value, message); }
function equal(actual, expected, message) { checks++; assert.equal(actual, expected, message); }
function group(name, fn) { fn(); console.log('PASS ' + name); }
const courses = {};
const nodes = new Map();
const context = vm.createContext({
  console,
  window: { APP: { renderMathInContainer() {} } },
  document: { getElementById(id) { return nodes.get(id) || null; } },
  CourseHub: {
    defineCourse(manifest) { (courses[manifest.id] ??= {data: {}}).manifest = manifest; },
    data(id) { return (courses[id] ??= {data: {}}).data; },
    registerLabs(id, labs) { courses[id].labs = labs; }
  }
});
const decode = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function defaults(id) {
  nodes.clear();
  const html = courses[id].labs.renderAllLabsView();
  for (const m of html.matchAll(/<([a-z]+)\b([^>]*)>/gi)) {
    const attr = m[2];
    const idMatch = /\bid="([^"]+)"/.exec(attr);
    if (idMatch) nodes.set(idMatch[1], {value: decode(/\bvalue="([^"]*)"/.exec(attr)?.[1] || ''), innerHTML: ''});
  }
  for (const m of html.matchAll(/<select\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)) {
    const options = [...m[2].matchAll(/<option\b([^>]*)>/g)];
    const chosen = options.find(o => /\bselected\b/.test(o[1])) || options[0];
    nodes.get(m[1]).value = decode(/\bvalue="([^"]*)"/.exec(chosen?.[1] || '')?.[1] || '');
  }
}
function set(values) { for (const [id, value] of Object.entries(values)) { check(nodes.has(id), 'Unknown input ' + id); nodes.get(id).value = String(value); } }
function output(id) { check(nodes.has(id), 'Unknown output ' + id); return nodes.get(id).innerHTML; }
const mod = (a, n) => ((a % n) + n) % n;
const gcd = (a, b) => b ? gcd(b, a % b) : a;
function referencePower(a, e, n) {
  // Deliberately use repeated multiplication rather than the laboratory's square-and-multiply.
  let value = 1n;
  for (let i = 0; i < e; i++) value = value * BigInt(mod(a, n)) % BigInt(n);
  return Number(value);
}

group('JavaScript syntax, course manifests, bilingual question IDs', () => {
  function parse(dir) {
    for (const f of fs.readdirSync(path.join(root, dir), {withFileTypes: true})) {
      const rel = path.join(dir, f.name);
      if (f.isDirectory() && !['lecture note', 'exam paper', 'node_modules', '.git', 'Python', 'vendor'].includes(f.name)) parse(rel);
      else if (f.isFile() && /\.(js|cjs)$/.test(f.name)) { new vm.Script(read(rel), {filename: rel}); checks++; }
    }
  }
  parse('');
  for (const id of ['j1ac', 'c-lang']) {
    const prefix = 'courses/' + id + '/';
    vm.runInContext(read(prefix + 'course.js'), context, {filename: prefix + 'course.js'});
    for (const rel of courses[id].manifest.scripts) vm.runInContext(read(prefix + rel), context, {filename: prefix + rel});
    const chapters = Object.values(courses[id].data).filter(c => c.sections);
    equal(chapters.length, id === 'j1ac' ? 6 : 15, id + ' chapter count');
    const seen = new Set();
    for (const ch of chapters) for (const q of [...(ch.lectureExercises || []), ...(ch.practiceQuestions || [])]) {
      check(q.id && !seen.has(q.id), 'Duplicate/missing question ID: ' + q.id);
      seen.add(q.id);
      for (const lang of ['En', 'Zh']) for (const field of ['question', 'solution']) check(typeof q[field + lang] === 'string' && q[field + lang].trim(), q.id + ': missing ' + field + lang);
    }
  }
});

group('All 21 laboratory pages and 23 default computations', () => {
  for (const id of ['j1ac', 'c-lang']) {
    defaults(id);
    courses[id].labs.initActiveLabs('labs');
    const outputs = [...nodes.entries()].filter(([key]) => /(?:_out)$/.test(key));
    equal(outputs.length, id === 'j1ac' ? 8 : 15, id + ' output count');
    for (const [key, node] of outputs) { check(node.innerHTML.trim(), key + ' is empty'); check(!/NaN|undefined/.test(node.innerHTML), key + ' has an invalid default result'); }
  }
});

group('Corrected mathematics: Bezout, quadratic, factorial bound and counterexample', () => {
  const maths = courses.j1ac.data;
  for (const [q, a, b, x, y] of [[0, 671, 314, -73, 156], [1, 945, 856, -327, 361]]) {
    equal(a*x + b*y, 1, 'Bezout identity');
    check(maths.ch5.practiceQuestions[q].answerShortEn.includes(String(x)) && maths.ch5.practiceQuestions[q].answerShortZh.includes(String(y)), 'Bilingual short answer must match Bezout coefficients');
  }
  const multiply = ([a,b],[c,d]) => [a*c-b*d, a*d+b*c];
  for (const z of [[4,2],[0,-4]]) {
    const square = multiply(z,z), linear = multiply([4,-2],z);
    equal(square[0]-linear[0]+8, 0, 'Quadratic real part');
    equal(square[1]-linear[1]-16, 0, 'Quadratic imaginary part');
  }
  check(/8\s*-\s*16i/.test(maths.ch3.practiceQuestions[2].questionEn), 'Quadratic question must use the corrected constant');
  let factorial = 1n, threshold = null;
  for (let n=1; n<=30; n++) { factorial *= BigInt(n); if (threshold === null && factorial > 10n**BigInt(n)) threshold=n; }
  equal(threshold, 25, 'Smallest positive n with n! > 10^n');
  check(30n*362880n > 10n**7n && 20n**10n > 10n**13n, 'Elementary lower-bound factors');
  for (const x of [-1,1]) equal(9*x*x, 2**3+1, 'Counterexample to the false no-solution claim');
  check(/counterexample/i.test(maths.ch5.practiceQuestions[9].questionEn), 'The false claim is a counterexample exercise');
  equal(mod(58,3), 1); equal(mod(58,4), 2); equal(mod(58,5), 3);
  check(maths.ch6.practiceQuestions[4].answerShortEn.includes('58'), 'Original 2025-26 CRT answer');
});

group('Set universe and HTML escaping; induction is bounded observation', () => {
  defaults('j1ac');
  set({ch1_U:'1,2',ch1_A:'3',ch1_B:'2'}); courses.j1ac.labs.runCh1Lab();
  check(output('ch1_lab_out').includes('子集'), 'Do not silently enlarge the universe');
  set({ch1_U:'<b>,2',ch1_A:'<b>',ch1_B:'2'}); courses.j1ac.labs.runCh1Lab();
  check(output('ch1_lab_out').includes('&lt;b&gt;') && !output('ch1_lab_out').includes('<b>'), 'Escape set labels');
  set({ch2_prop:'fact3',ch2_maxn:4}); courses.j1ac.labs.runCh2Lab();
  check(!/P\(null\)|n\s*=\s*null/.test(output('ch2_lab_out')), 'No fictional null base case');
});

group('Complex roots: zero, axis, signed zero and fractional orders', () => {
  defaults('j1ac');
  set({ch3_a:0,ch3_b:0,ch3_n:4}); courses.j1ac.labs.runCh3Lab();
  check(output('ch3_lab_out').includes('主辐角未定义'), 'Arg(0) is undefined');
  set({ch3_a:0,ch3_b:2}); courses.j1ac.labs.runCh3Lab();
  check(output('ch3_lab_out').includes('b/a 未定义'), 'Imaginary-axis explanation');
  set({ch3_a:-2,ch3_b:'-0'}); courses.j1ac.labs.runCh3Lab();
  check(output('ch3_lab_out').includes('3.1416') && !output('ch3_lab_out').includes('-3.1416'), 'Principal argument convention (-pi, pi]');
  set({ch3_n:1.5}); courses.j1ac.labs.runCh3Lab();
  check(output('ch3_lab_out').includes('整数根次数'), 'Fractional root order must be rejected');
});

group('Modular powers: independent integer reference and rejected domains', () => {
  defaults('j1ac');
  for (const a of [-7,0,2,13]) for (const e of [0,1,2,5,20]) for (const n of [2,5,12]) {
    set({ch6_base:a,ch6_exp:e,ch6_mod:n}); courses.j1ac.labs.runCh6PowLab();
    const matches = [...output('ch6_pow_out').matchAll(/\\mathbf\{(-?\d+)\}/g)];
    equal(Number(matches.at(-1)?.[1]), referencePower(a,e,n), 'Modular-power result');
  }
  for (const values of [{ch6_exp:-1},{ch6_exp:1.5},{ch6_exp:2,ch6_mod:0}]) {
    set(values); courses.j1ac.labs.runCh6PowLab(); check(output('ch6_pow_out').includes('指数须非负'), 'Invalid modular-power domain');
  }
});

group('CRT: 125 independent residue systems plus input guards', () => {
  defaults('j1ac');
  let cases=0;
  for (const a of [-3,-1,0,1,4]) for (const b of [-2,0,1,2,5]) for (const c of [-1,0,2,3,7]) {
    set({crt_a1:a,crt_n1:3,crt_a2:b,crt_n2:4,crt_a3:c,crt_n3:5}); courses.j1ac.labs.runCh6CrtLab();
    const match = /Final Solution[\s\S]*?x \\equiv (-?\d+) \\pmod\{(\d+)\}/.exec(output('ch6_crt_out'));
    check(match, 'Missing CRT result');
    let brute=0; while (!(mod(brute,3)===mod(a,3) && mod(brute,4)===mod(b,4) && mod(brute,5)===mod(c,5))) brute++;
    equal(mod(Number(match[1]),60), brute, 'CRT versus exhaustive enumeration'); equal(Number(match[2]),60);
    cases++;
  }
  equal(cases,125);
  set({crt_n1:0}); courses.j1ac.labs.runCh6CrtLab(); check(output('ch6_crt_out').includes('模数须'), 'Zero modulus');
  set({crt_n1:6,crt_n2:4}); courses.j1ac.labs.runCh6CrtLab(); check(output('ch6_crt_out').includes('两两互素'), 'Non-coprime CRT is outside this lab');
});

group('RSA: all messages for small prime pairs, including non-coprime messages', () => {
  defaults('j1ac');
  for (const [p,q] of [[2,3],[3,5],[5,7],[7,11]]) {
    const phi=(p-1)*(q-1); let e=phi>2 ? 3 : 1; while (gcd(e,phi)!==1) e++;
    for (let m=0; m<p*q; m++) {
      set({rsa_p:p,rsa_q:q,rsa_e:e,rsa_m:m}); courses.j1ac.labs.runCh6RsaLab();
      const values=[...output('ch6_rsa_out').matchAll(/\\mathbf\{(\d+)\}/g)];
      equal(Number(values.at(-1)?.[1]),m,'RSA decryption');
    }
  }
  for (const values of [{rsa_p:9,rsa_q:11,rsa_e:3,rsa_m:1},{rsa_p:7,rsa_q:7},{rsa_p:5,rsa_q:7,rsa_e:5,rsa_m:35}]) {
    set(values); courses.j1ac.labs.runCh6RsaLab(); check(!output('ch6_rsa_out').includes('✅'), 'Invalid RSA parameters must not report success');
  }
});

group('C simulations: division, triangles, zero hex, encoding, ABI and shifts', () => {
  defaults('c-lang');
  set({c_ch2_a:5,c_ch2_b:0}); courses['c-lang'].labs.runCh2Lab(); check(/除数.*0|除零/.test(output('c_ch2_out')), 'Division by zero');
  set({c_ch3_a:1,c_ch3_b:2,c_ch3_c:3}); courses['c-lang'].labs.runCh3Lab(); check(output('c_ch3_out').includes('非法三角形'), 'Degenerate triangle');
  set({c_ch3_a:3,c_ch3_b:4,c_ch3_c:5}); courses['c-lang'].labs.runCh3Lab(); check(/Area[^\n]*= 6\.00/.test(output('c_ch3_out')), '3-4-5 triangle area');
  set({c_ch3_n:0}); courses['c-lang'].labs.runCh3Lab(); check(!output('c_ch3_out').includes('0x0'), 'Alternate hexadecimal has no prefix for zero');
  set({c_ch9_str:'中文'}); courses['c-lang'].labs.runCh9Lab(); check(output('c_ch9_out').includes('ASCII'), 'Do not conflate UTF-16 length with C bytes');
  courses['c-lang'].labs.runCh12Lab(); check(output('c_ch12_out').includes('24 bytes'), 'Correct typical struct size');
  for (const values of [{c_ch14_k:-1},{c_ch14_k:32},{c_ch14_k:1.5},{c_ch14_k:2,c_ch14_a:256}]) {
    set(values); courses['c-lang'].labs.runCh14Lab(); check(output('c_ch14_out').includes('须为'), 'Invalid bit input');
  }
  set({c_ch14_a:255,c_ch14_b:13,c_ch14_k:2}); courses['c-lang'].labs.runCh14Lab(); check(output('c_ch14_out').includes('1020') && output('c_ch14_out').includes('低 8 位'), 'Full result and truncated bit preview must be distinguished');
});

group('C stack/queue actions retain LIFO/FIFO behavior', () => {
  defaults('c-lang');
  set({c_ch13_val:40}); courses['c-lang'].labs.ch13Action('push');
  check(/top &rarr; \[40 \|/.test(output('c_ch13_out')), 'Push onto stack head');
  courses['c-lang'].labs.ch13Action('pop');
  check(/top &rarr; \[30 \|/.test(output('c_ch13_out')), 'Pop restores previous top');
  courses['c-lang'].labs.ch13Action('enq'); courses['c-lang'].labs.ch13Action('deq');
  check(/front &rarr; \[20 \|[\s\S]*\[40 \|/.test(output('c_ch13_out')), 'Queue removes head and retains new tail');
});
console.log(`PASS ${checks} assertions. C/C++ snippets still require a native compiler for compilation checks.`);

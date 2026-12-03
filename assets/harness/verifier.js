/* Browser Tier 0. Structured checks are synchronous. Only proof formalization
 * and an explicitly enabled Tier 1 request cross an asynchronous boundary. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  if (LH.verifier) return;
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  function requireInput(condition, message) {
    if (!condition) throw new RangeError(message);
  }
  function result(ok, matchedMalRules = [], details = {}) {
    return { ok, matchedMalRules, ...details };
  }
  const close = (a, b, tol) => Number.isFinite(a) && Number.isFinite(b) &&
    Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
  const functions = { sin: Math.sin, cos: Math.cos, tan: x => Math.abs(Math.cos(x)) < 1e-15 ? NaN : Math.tan(x),
    exp: Math.exp, ln: Math.log, log: Math.log, sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil };

  // Parse once per expression. Power binds more tightly than a leading sign,
  // associates right, and accepts a signed exponent. Juxtaposition binds as *.
  function parseExpression(source) {
    requireInput(typeof source === "string" || typeof source === "number", "Expected an expression");
    const text = String(source).trim();
    requireInput(text.length > 0 && text.length <= 4096, "Invalid expression length");
    const lex = /\s+|(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[a-zA-Z][a-zA-Z0-9_]*|[()+*/^\-]/gy;
    const tokens = [];
    while (lex.lastIndex < text.length) {
      const match = lex.exec(text);
      requireInput(match && tokens.length < 512, "Invalid expression token");
      if (match[0].trim()) tokens.push(match[0]);
    }
    let index = 0;
    function take(token) {
      if (tokens[index] !== token) return false;
      index++;
      return true;
    }
    function group() {
      const node = sum();
      requireInput(take(")"), "Missing closing parenthesis");
      return node;
    }
    function atom() {
      const token = tokens[index++];
      requireInput(token, "Expected an operand");
      if (token === "(") return group();
      if (/^[.\d]/.test(token)) {
        requireInput(Number.isFinite(+token), "Nonfinite literal");
        return { number: +token };
      }
      requireInput(/^[a-zA-Z]/.test(token), "Expected a number or variable");
      if (own(functions, token)) {
        requireInput(take("("), "Expected function argument");
        return { op: token, arg: group() };
      }
      if (token === "pi" || token === "e") return { number: token === "pi" ? Math.PI : Math.E };
      return { variable: token };
    }
    function signed() {
      if (take("+")) return signed();
      if (take("-")) return { op: "neg", arg: signed() };
      const left = atom();
      return take("^") ? { op: "^", left, right: signed() } : left;
    }
    function product() {
      let left = signed();
      while (index < tokens.length) {
        const op = tokens[index];
        if (op === "*" || op === "/") index++;
        else if (op !== "(" && !/^[a-zA-Z]/.test(op)) break;
        left = { op: op === "/" ? "/" : "*", left, right: signed() };
      }
      return left;
    }
    function sum() {
      let left = product();
      while (tokens[index] === "+" || tokens[index] === "-") {
        left = { op: tokens[index++], left, right: product() };
      }
      return left;
    }
    const root = sum();
    requireInput(index === tokens.length, "Unexpected trailing token");
    return root;
  }
  function evaluate(node, bindings, domain) {
    if (own(node, "number")) return node.number;
    if (node.variable) {
      requireInput(own(bindings, node.variable) && Number.isFinite(bindings[node.variable]), "Unbound variable " + node.variable);
      return bindings[node.variable];
    }
    if (node.arg) {
      const x = evaluate(node.arg, bindings, domain);
      return Number.isFinite(x) ? (node.op === "neg" ? -x : functions[node.op](x)) : NaN;
    }
    const a = evaluate(node.left, bindings, domain), b = evaluate(node.right, bindings, domain);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
    switch (node.op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/":
        if (domain && a === 0 && b === 0) domain.zeroOverZero = true;
        return b === 0 ? NaN : a / b;
      case "^": return a ** b;
    }
  }
  function evaluateExpression(source, bindings = {}) { return evaluate(parseExpression(source), bindings); }

  // Probe real roots of constant, linear and quadratic subexpressions, even
  // when they occur as factors in a higher-degree denominator. Coefficients
  // are ordered from constant to quadratic. Other nodes still get sampled.
  function polynomialProbes(node, variable, points) {
    if (own(node, "number")) return [node.number, 0, 0];
    if (node.variable) {
      requireInput(node.variable === variable, "Unexpected variable " + node.variable);
      return [0, 1, 0];
    }
    const a = polynomialProbes(node.arg || node.left, variable, points);
    const b = node.right && polynomialProbes(node.right, variable, points);
    if (!a || (node.right && !b)) return null;
    let coefficients;
    switch (node.op) {
      case "neg": coefficients = a.map(v => -v); break;
      case "+": coefficients = a.map((v, i) => v + b[i]); break;
      case "-": coefficients = a.map((v, i) => v - b[i]); break;
      case "*":
        if (a[2] * b[2] || a[1] * b[2] || a[2] * b[1]) return null;
        coefficients = [a[0] * b[0], a[0] * b[1] + a[1] * b[0], a[0] * b[2] + a[1] * b[1] + a[2] * b[0]];
        break;
      case "/":
        if (b[1] || b[2] || !b[0]) return null;
        coefficients = a.map(v => v / b[0]);
        break;
      case "^":
        if (b[0] !== 2 || b[1] || b[2] || a[2]) return null;
        coefficients = [a[0] ** 2, 2 * a[0] * a[1], a[1] ** 2];
        break;
      default: return null;
    }
    const [c, linear, quadratic] = coefficients;
    if (quadratic) {
      const discriminant = linear ** 2 - 4 * quadratic * c;
      if (discriminant >= 0) {
        const root = Math.sqrt(discriminant);
        points.add((-linear - root) / (2 * quadratic));
        points.add((-linear + root) / (2 * quadratic));
      }
    } else if (linear) points.add(-c / linear);
    return coefficients;
  }
  // opts.domain is a closed interval. excludedPoints removes specified holes.
  // A fixed default seed makes a repeated submission reproducible.
  function checkNumericEquiv(exprA, exprB, opts = {}) {
    try {
      const a = parseExpression(exprA), b = parseExpression(exprB);
      const variable = opts.variable || "x", bindings = Object.create(null);
      const [lo, hi] = opts.domain || [-10, 10];
      const tol = opts.tolerance ?? 1e-7, samples = opts.samples ?? 24;
      requireInput(Number.isFinite(lo) && Number.isFinite(hi) && lo < hi && Number.isFinite(hi - lo), "Invalid domain");
      requireInput(Number.isFinite(tol) && tol >= 0 && Number.isInteger(samples) && samples >= 2 && samples <= 128, "Invalid sampling options");
      const points = new Set([lo, hi, -Math.PI, -Math.PI / 2, -2, -1, 0, 1, 2, Math.PI / 2, Math.PI]);
      polynomialProbes(a, variable, points);
      polynomialProbes(b, variable, points);
      for (const x of opts.probePoints || []) points.add(x);
      const excluded = new Set(opts.excludedPoints || []);
      let seed = opts.seed ?? 0xb53192, finite = 0, domainMismatch;
      for (let i = 0; i < samples; i++) {
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
        points.add(lo + (hi - lo) * ((i + seed / 4294967296) / samples));
      }
      for (const x of points) {
        if (!Number.isFinite(x) || (opts.domain && (x < lo || x > hi)) || excluded.has(x)) continue;
        bindings[variable] = x;
        const domain = { zeroOverZero: false };
        const av = evaluate(a, bindings, domain), bv = evaluate(b, bindings, domain);
        if (Number.isFinite(av) !== Number.isFinite(bv)) {
          if (!domainMismatch) domainMismatch = { point: x, cancellation: domain.zeroOverZero };
          continue;
        }
        if (!Number.isFinite(av)) continue;
        finite++;
        if (!close(av, bv, tol)) return result(false, [], { reason: "value mismatch", point: x });
      }
      if (domainMismatch) {
        const hits = finite && domainMismatch.cancellation ? ["M-MFC-CANCEL-DOM"] : [];
        return result(false, hits, { reason: "domain mismatch", point: domainMismatch.point });
      }
      return finite >= 2 ? result(true) : result(false, [], { reason: "insufficient finite samples" });
    } catch (err) { return result(false, [], { reason: err.message }); }
  }

  // Inspect a finite tail. A Cauchy claim supplies its epsilon and cutoff n;
  // a limit claim tests whether both subsequences fit one epsilon interval. Observations alone never
  // establish an infinite limit. rootGrowth inspects |a_n|^(1/n).
  function inspectSequence(term, opts = {}) {
    const n = opts.n ?? 128, epsilon = opts.epsilon ?? 0.25;
    requireInput(Number.isInteger(n) && n >= 2 && n <= 8192 && Number.isFinite(epsilon) && epsilon > 0, "Invalid sequence probe");
    const ast = typeof term === "function" ? null : parseExpression(term);
    const bindings = { n: 1 }, values = new Map();
    const indices = new Set([n, n + 1, 2 * n, 2 * n + 1]);
    let sum = 0;
    for (const i of opts.partialSums ? Array.from({ length: 2 * n + 1 }, (_, k) => k + 1) : indices) {
      bindings.n = i;
      let value = ast ? evaluate(ast, bindings) : term(i);
      if (opts.partialSums) value = sum += value;
      if (opts.rootGrowth) value = Math.abs(value) ** (1 / i);
      requireInput(Number.isFinite(value), "Nonfinite sequence term");
      if (indices.has(i)) values.set(i, value);
    }
    const even = values.get(2 * n), odd = values.get(2 * n + 1);
    const adjacentGap = Math.abs(values.get(n + 1) - values.get(n)), tailGap = Math.abs(even - values.get(n));
    const hits = [];
    if (opts.claim === "cauchy" && adjacentGap < epsilon && tailGap >= epsilon) hits.push("M-SAS-ADJ-CAUCHY");
    if (opts.claim === "limit" && Math.abs(even - odd) >= 2 * epsilon) hits.push("M-SAS-LIMSUP-DROP");
    // A single observed pair outside the claimed Cauchy bound refutes this cutoff,
    // even when it does not exhibit the adjacent-increment misconception.
    const sampledGap = Math.max(...values.values()) - Math.min(...values.values());
    const cauchyMismatch = opts.claim === "cauchy" && sampledGap >= epsilon;
    return result(!hits.length && !cauchyMismatch, hits, { n, adjacentGap, tailGap, even, odd, sampledLimsup: Math.max(even, odd) });
  }

  function integer(x) {
    requireInput(typeof x === "bigint" || Number.isSafeInteger(x) || (typeof x === "string" && /^-?\d{1,2048}$/.test(x)), "Expected an exact integer");
    return BigInt(x);
  }
  function mod(a, n) {
    requireInput(n > 0n, "Expected positive modulus");
    return ((a % n) + n) % n;
  }
  function modPow(base, exponent, modulus) {
    const n = integer(modulus);
    let b = mod(integer(base), n), k = integer(exponent), v = 1n % n;
    requireInput(k >= 0n, "Expected nonnegative exponent");
    while (k) {
      if (k & 1n) v = (v * b) % n;
      b = (b * b) % n;
      k >>= 1n;
    }
    return v;
  }
  function extGcd(a, b) {
    let r = integer(a), s = integer(b), x = 1n, y = 0n, u = 0n, v = 1n;
    while (s) {
      const q = r / s;
      [r, s] = [s, r % s];
      [x, u] = [u, x - q * u];
      [y, v] = [v, y - q * v];
    }
    return r < 0n ? { gcd: -r, x: -x, y: -y } : { gcd: r, x, y };
  }
  function gcd(a, b) { return extGcd(a, b).gcd; }
  function congruenceRootCount(a, b, n) {
    n = integer(n);
    requireInput(n > 0n, "Expected positive modulus");
    const d = gcd(a, n);
    return integer(b) % d === 0n ? d : 0n;
  }
  function isPrime(value) {
    const n = integer(value);
    if (n < 2n) return false;
    if (n % 2n === 0n) return n === 2n;
    // These Miller–Rabin bases decide primality exactly throughout uint64.
    requireInput(n < (1n << 64n), "Primality probe exceeds 64 bits");
    let d = n - 1n, shifts = 0;
    while (!(d & 1n)) { d >>= 1n; shifts++; }
    for (const base of [2n, 325n, 9375n, 28178n, 450775n, 9780504n, 1795265022n]) {
      if (base % n === 0n) continue;
      let x = modPow(base, d, n);
      if (x === 1n || x === n - 1n) continue;
      for (let i = 1; i < shifts && x !== n - 1n; i++) x = x * x % n;
      if (x !== n - 1n) return false;
    }
    return true;
  }
  function isSquare(n) {
    if (n < 2n) return n >= 0n;
    let x = 1n << BigInt(Math.ceil(n.toString(2).length / 2));
    while (true) {
      const next = (x + n / x) >> 1n;
      if (next >= x) return x * x === n;
      x = next;
    }
  }
  function checkComplexEquiv(a, b, tolerance = 1e-7) {
    const cart = z => own(z, "r") ? [z.r * Math.cos(z.theta), z.r * Math.sin(z.theta)] : [z.re, z.im];
    const [x, y] = cart(a), [u, v] = cart(b);
    return result(close(x, u, tolerance) && close(y, v, tolerance));
  }
  // A JSON predicate compares two arithmetic expressions using witness fields
  // as bindings. Domain errors cannot serve as evidence against a conclusion.
  function witnessPredicate(predicate, witness) {
    if (typeof predicate === "function") return predicate(witness);
    const a = evaluateExpression(predicate.left, witness), b = evaluateExpression(predicate.right, witness);
    requireInput(Number.isFinite(a) && Number.isFinite(b), "Undefined witness predicate");
    switch (predicate.op) {
      case "=": return a === b;
      case "!=": return a !== b;
      case "<": return a < b;
      case "<=": return a <= b;
      case ">": return a > b;
      case ">=": return a >= b;
      default: throw new RangeError("Unknown predicate operator");
    }
  }
  // Named number theory claims use exact integers. A valid counterexample
  // demonstrates resistance to the rule and earns no diagnostic hit.
  function verifyCounterexample(spec, witness) {
    try {
      const w = witness, id = typeof spec === "string" ? spec : spec.ruleId;
      let premiseHolds, conclusionHolds;
      switch (id) {
        case "M-AC-BEZOUT-CONV": {
          const a = integer(w.a), b = integer(w.b), h = integer(w.h);
          premiseHolds = h > 0n && a * integer(w.x) + b * integer(w.y) === h;
          conclusionHolds = gcd(a, b) === h;
          break;
        }
        case "M-AC-COPRIME-DROP": {
          const a = integer(w.a), b = integer(w.b);
          premiseHolds = a > 0n && b > 0n && isSquare(a * b);
          conclusionHolds = isSquare(a) && isSquare(b);
          break;
        }
        case "M-AC-MOD-DIV": {
          const n = integer(w.n);
          if (own(w, "c")) {
            const diff = integer(w.x) - integer(w.y);
            premiseHolds = mod(integer(w.c) * diff, n) === 0n;
            conclusionHolds = mod(diff, n) === 0n;
          } else {
            const count = congruenceRootCount(w.a, w.b, n);
            premiseHolds = count > 0n;
            conclusionHolds = count === 1n;
          }
          break;
        }
        case "M-AC-INSUFF-FACTORS-3-4": {
          const n = integer(w.n);
          premiseHolds = n % 3n === 0n && n % 4n === 0n;
          conclusionHolds = n % 24n === 0n;
          break;
        }
        default:
          premiseHolds = witnessPredicate(spec.premise, witness);
          conclusionHolds = premiseHolds === true ? witnessPredicate(spec.conclusion, witness) : null;
          requireInput(typeof premiseHolds === "boolean" && (!premiseHolds || typeof conclusionHolds === "boolean"), "Expected boolean predicates");
      }
      return result(premiseHolds === true && conclusionHolds === false, [], { premiseHolds, conclusionHolds });
    } catch (err) { return result(false, [], { reason: err.message }); }
  }

  // Parse the leading block only. Keep restrictions and the remaining predicate
  // as text so round trips preserve scope, repeated variables and negations.
  function checkQuantifierOrder(expr) {
    requireInput(typeof expr === "string" && expr.length <= 4096, "Invalid quantifier expression");
    const text = expr.trim().replace(/\\forall\b/g, "∀").replace(/\\exists\b/g, "∃")
      .replace(/\\(?:varepsilon|epsilon)\b|ϵ/g, "ε").replace(/\\delta\b/g, "δ");
    const ast = [];
    let rest = text, fixedCutoff = false, flip = false, distinct = false;
    while (/^[∀∃]/.test(rest)) {
      const block = /^([∀∃])\s*(?:(pairwise distinct|distinct)\s+)?([A-Za-zεδ](?:\s*,\s*[A-Za-zεδ](?![a-zA-Z]))*)(?![a-zA-Z])/.exec(rest);
      if (!block) return result(false, [], { reason: "Invalid quantifier binder" });
      const variables = block[3].split(/\s*,\s*/);
      rest = rest.slice(block[0].length).trimStart();
      const tail = /^[^∀∃]*/.exec(rest)[0];
      // Only binder restrictions may lead into a nested block. A quantifier
      // inside a separate proposition belongs to the uninterpreted body.
      const another = rest.length > tail.length && /^(?:(?:[<>≤≥=]+\s*[\wεδ.-]+|(?:∈|\\in\b)\s*(?:\\mathbb\{\w\}|[\wℕℝℚℤ]+))\s*)?[,;\s]*$/.test(tail);
      const restriction = another ? tail.trim() : "";
      ast.push({ quantifier: block[1], variables, distinct: Boolean(block[2]), restriction });
      if (block[1] === "∃" && variables.some(v => v === "N" || v === "δ")) fixedCutoff = true;
      if (block[1] === "∀" && variables.includes("ε") && fixedCutoff) flip = true;
      if (block[1] === "∀" && (block[2] || /^(?:\s*[,:(]\s*)?(?:pairwise\s+)?distinct\b/i.test(tail))) distinct = true;
      if (!another) break;
      rest = rest.slice(tail.length);
    }
    const hits = [];
    if (flip) hits.push("M-MFC-QUANT-FLIP");
    if (distinct) hits.push("M-AC-QUANT-DIST");
    return result(!!ast.length && !hits.length, hits, { ast, body: rest });
  }
  function checkProofCircularity(targetNodeId, citedNodeIds, graph) {
    const parents = new Map(graph.nodes.map(n => [n.id, []]));
    if (!parents.has(targetNodeId) || !Array.isArray(citedNodeIds) || citedNodeIds.some(id => !parents.has(id))) {
      return result(false, [], { reason: "Unknown proof node" });
    }
    for (const edge of graph.edges) parents.get(edge.conclusion).push(...edge.premises);
    const stack = citedNodeIds.slice(), visited = new Set();
    while (stack.length) {
      const id = stack.pop();
      if (id === targetNodeId) return result(false, ["M-SAS-CIRCULAR"]);
      if (!visited.has(id)) { visited.add(id); stack.push(...parents.get(id)); }
    }
    return result(true);
  }

  // C tokens retain quoted literals as single opaque tokens. Only the format
  // checker and character-array initializer interpret their contents.
  function cTokens(code) {
    requireInput(typeof code === "string" && code.length <= 32768, "Invalid C snippet length");
    const lexer = /\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'|[a-zA-Z_]\w*|0[xX][\da-fA-F]+[uUlL]*|(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?[uUlLfF]*|\+\+|--|->|==|!=|<=|>=|&&|\|\||[+*/%&|^-]=|[^\s]/gy;
    const tokens = [];
    for (const m of code.replace(/\\\r?\n/g, "").matchAll(lexer)) {
      const t = m[0];
      if (t.trim() && !t.startsWith("//") && !t.startsWith("/*")) tokens.push(t);
    }
    requireInput(tokens.length <= 4096, "C token limit exceeded");
    return tokens;
  }
  const cType = /^(?:char|short|int|long|signed|unsigned|float|double|void|size_t)$/;
  const cName = t => typeof t === "string" && /^[A-Za-z_]\w*$/.test(t);
  const intLiteral = t => /^(?:\d+|0[xX][\da-fA-F]+)[uUlL]*$/.test(t);
  const floating = t => t === "double" || t === "float";
  function cString(token) {
    return token.slice(1, -1).replace(/\\(x[\da-fA-F]+|[0-7]{1,3}|.)/g, (_, escape) => {
      if (escape[0] === "x") return String.fromCharCode(parseInt(escape.slice(1), 16));
      if (/^[0-7]/.test(escape)) return String.fromCharCode(parseInt(escape, 8));
      return ({ n: "\n", t: "\t", r: "\r", f: "\f", v: "\v" })[escape] || escape;
    });
  }
  function lintCCode(code) {
    const t = cTokens(code), pairs = new Map(), stack = [], hits = new Set();
    for (let i = 0; i < t.length; i++) {
      if (["(", "[", "{"].includes(t[i])) stack.push(i);
      if ([")", "]", "}"].includes(t[i])) {
        const start = stack.pop();
        requireInput(({ ")": "(", "]": "[", "}": "{" })[t[i]] === t[start], "Unbalanced C delimiters");
        pairs.set(start, i);
        pairs.set(i, start);
      }
    }
    requireInput(!stack.length, "Unbalanced C delimiters");
    // The symbol table follows lexical blocks. Pointer hazards use declaration
    // positions so a shadowed pointer cannot clear an outer allocation's hazard.
    function scanf(i, symbols, state) {
      const fmt = t[i + 2];
      if (!fmt || fmt[0] !== '"') return;
      const format = cString(fmt);
      let arg = i + 3;
      for (const m of format.matchAll(/%(?:%|(\*)?\d*(?:hh|ll|[hlLjzt])?([diouxXaAeEfFgGcspn]))|\s+|./g)) {
        const conv = m[2];
        if (!conv) { state.numericRead = false; continue; }
        if (conv === "c" && state.numericRead) hits.add("M-C-SCANF-NL");
        state.numericRead = /[diouxXaAeEfFgG]/.test(conv);
        if (m[1] || t[arg] !== ",") continue;
        const start = ++arg;
        while (arg < pairs.get(i + 1) && t[arg] !== ",") arg = (pairs.get(arg) > arg ? pairs.get(arg) : arg) + 1;
        if (conv === "d" && arg === start + 1 && symbols.get(t[start])?.kind === "scalar") hits.add("M-C-SCANF-ADDR");
      }
    }
    function expression(start, end, symbols, state) {
      let declaration = null, expectName = false, rhs = start, destination;
      const floatOperand = i => floating(symbols.get(t[i])?.type) || floating(t[i]) ||
        (/^[.\d]/.test(t[i]) && !intLiteral(t[i]) && /[.eEfF]/.test(t[i]));
      for (let i = start; i < end; i++) {
        const token = t[i], prev = t[i - 1], next = t[i + 1];
        if (cType.test(token) && (prev !== "(" || cName(next) || next === "*" && cName(t[i + 2]))) {
          declaration = token;
          expectName = true;
          continue;
        }
        if (token === "," && declaration) expectName = true;
        let declared = false;
        if (expectName && cName(token) && token !== "const" && token !== "volatile") {
          const kind = prev === "*" ? "pointer" : next === "[" ? "array" : "scalar";
          symbols.set(token, { type: declaration, kind, id: i });
          declared = true;
          expectName = false;
          if (kind === "array" && declaration === "char" && intLiteral(t[i + 2]) && t[i + 3] === "]" && t[i + 4] === "=" && t[i + 5]?.startsWith('"')) {
            const value = cString(t[i + 5]);
            if (!value.includes("\0") && value.length >= parseInt(t[i + 2])) hits.add("M-C-ARR-LVALUE");
          }
        }
        const symbol = symbols.get(token);
        if (symbol?.kind === "array" && ((prev === "++" && next !== "[") || next === "++")) hits.add("M-C-ARR-LVALUE");
        if (token === "scanf" && next === "(") scanf(i, symbols, state);
        if (token === "getchar" || token === "fgets") state.numericRead = false;
        if (token === "free" && next === "(" && t[i + 3] === ")") state.memory.set(symbols.get(t[i + 2])?.id ?? t[i + 2], "freed");
        const key = symbol?.id ?? token;
        const unaryStar = prev === "*" && (i - 1 === start || t[i - 2] === "return" ||
          (!cName(t[i - 2]) && !/^(?:[.\d]|\)|\])/.test(t[i - 2])));
        if (!declared && (unaryStar || next === "->" || next === "[") && state.memory.has(key)) hits.add("M-C-UB-MEMORY");
        if (next === "=" && (!unaryStar || declared)) {
          destination = symbol;
          rhs = i + 2;
          if (t[rhs] === token && t[rhs + 1] === "++") hits.add("M-C-UB-MEMORY");
          let call = rhs;
          if (t[call] === "(" && cType.test(t[call + 1])) call = pairs.get(call) + 1;
          if (t[call] === "malloc") state.memory.set(key, "unchecked");
          else state.memory.delete(key);
        }
        if (token === "sizeof") {
          if (next === "(") i = pairs.get(i + 1);
          else if (next === "*" && cName(t[i + 2])) i += 2;
          continue;
        }
        if (token === "/" && intLiteral(prev) && intLiteral(next)) {
          let left = i - 1, right = i + 1;
          const hasFloat = (lo, hi) => {
            for (let k = lo; k <= hi; k++) if (floatOperand(k)) return true;
            return false;
          };
          // Walk operands of this product. In f*5/9 the division is already
          // floating, whereas f*(5/9) promotes the completed integer quotient.
          while (left >= rhs + 2 && ["*", "/"].includes(t[left - 1])) {
            left -= 2;
            if (t[left] === ")") left = pairs.get(left);
          }
          if (hasFloat(left, i - 1) || (t[left - 1] === ")" && floating(t[left - 2]))) continue;
          let multiplied = false;
          do {
            while (left > start && t[left - 1] === "*") {
              left -= 2;
              if (t[left] === ")") left = pairs.get(left);
              multiplied = multiplied || hasFloat(left, i - 1);
            }
            while (right + 2 < end && t[right + 1] === "*") {
              right += 2;
              if (t[right] === "(") right = pairs.get(right);
              multiplied = multiplied || hasFloat(i + 1, right);
            }
            if (t[left - 1] !== "(" || pairs.get(left - 1) !== right + 1) break;
            left--; right++;
          } while (left > start || right < end - 1);
          if (floating(destination?.type) || multiplied) hits.add("M-C-INT-DIV");
        }
      }
    }
    function branch(state) { return { memory: new Map(state.memory), numericRead: state.numericRead, exits: false }; }
    function statement(i, end, symbols, state) {
      if (t[i] === "{") {
        const last = pairs.get(i), local = new Map(symbols);
        for (let j = i + 1; j < last;) j = statement(j, last, local, state);
        return last + 1;
      }
      if (["if", "while"].includes(t[i]) && t[i + 1] === "(") {
        const last = pairs.get(i + 1), condition = t.slice(i + 2, last);
        if (condition.includes("=")) hits.add("M-C-ASSIGN-COND");
        expression(i + 2, last, symbols, state);
        const yes = branch(state), no = branch(state);
        const guard = /^(! )?([a-zA-Z_]\w*)(?: (==|!=) (?:NULL|0))?$/.exec(condition.join(" "));
        if (guard) {
          const key = symbols.get(guard[2])?.id ?? guard[2];
          const nonnullBranch = Boolean(guard[1]) !== (guard[3] === "==") ? no : yes;
          if (state.memory.get(key) === "unchecked") nonnullBranch.memory.delete(key);
        }
        let after = statement(last + 1, end, new Map(symbols), yes);
        if (t[i] === "if" && t[after] === "else") after = statement(after + 1, end, new Map(symbols), no);
        const live = [yes, no].filter(s => !s.exits);
        state.memory = new Map();
        for (const path of live) {
          for (const [key, hazard] of path.memory) {
            if (state.memory.get(key) !== "freed") state.memory.set(key, hazard);
          }
        }
        state.numericRead = live.some(s => s.numericRead);
        state.exits = !live.length;
        return after;
      }
      let j = i;
      while (j < end && t[j] !== ";" && t[j] !== "{") j = (pairs.get(j) > j ? pairs.get(j) : j) + 1;
      if (t[j] === "{") {
        const local = new Map(symbols), body = branch(state);
        expression(i, j, local, body);
        return statement(j, end, local, body);
      }
      expression(i, j, symbols, state);
      if (t[i] === "return" || t[i] === "exit") state.exits = true;
      return j + 1;
    }
    const symbols = new Map(), state = { memory: new Map(), numericRead: false };
    for (let i = 0; i < t.length;) i = statement(i, t.length, symbols, state);
    return result(!hits.size, [...hits]);
  }

  const verdict = (status, penalize = false, matchedMalRules = [], tier = "tier0") =>
    ({ status, penalize, matchedMalRules, tier });
  function grade(check, passing = "CORRECT") {
    return verdict(check.ok ? passing : "INCORRECT", !check.ok, check.matchedMalRules);
  }
  // Proof formalizer contract: {ast, roundTripText, ambiguous?}. Derive an
  // independent AST from BOTH texts before using the proposed translation.
  // Hosts may supply parseProofFn for their controlled natural-language grammar.
  function proofAst(text) {
    const q = checkQuantifierOrder(text);
    if (q.ast?.length) return { kind: "quantifiers", blocks: q.ast, body: q.body };
    const citation = /^cite\s+([\w:-]+(?:\s*,\s*[\w:-]+)*)\.?$/i.exec(text.trim());
    if (citation) return { kind: "citations", citedNodeIds: citation[1].split(/\s*,\s*/) };
    return null;
  }
  function sameTree(a, b) {
    if (a === b) return true;
    if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every(k => own(b, k) && sameTree(a[k], b[k]));
  }
  async function verifyProof(text, context) {
    const ambiguous = () => verdict("TRANSLATION_AMBIGUOUS");
    try {
      const proposal = await context.formalizerFn(text);
      if (!proposal?.ast || proposal.ambiguous || typeof proposal.roundTripText !== "string") return ambiguous();
      const parse = context.parseProofFn || proofAst;
      const source = parse(text), reconstructed = parse(proposal.roundTripText);
      if (!source || !sameTree(source, reconstructed) || !sameTree(source, proposal.ast)) return ambiguous();
      if (source.kind === "quantifiers") {
        const check = checkQuantifierOrder(source.blocks.map(b => b.quantifier + (b.distinct ? "distinct " : "") +
          b.variables.join(",") + " " + b.restriction).join(" ") + " " + source.body);
        return check.ok || check.matchedMalRules.length ? grade(check, "CHECKS_PASSED") : ambiguous();
      }
      if (source.kind === "citations") {
        const check = checkProofCircularity(context.targetNodeId, source.citedNodeIds, context.graph);
        return check.ok || check.matchedMalRules.length ? grade(check, "CHECKS_PASSED") : ambiguous();
      }
    } catch (_) { /* Missing, failed or unsupported translations abstain. */ }
    return ambiguous();
  }
  // Submission: {type (or format), answer}. Reference answers, constraints
  // and witness predicates come from the trusted context or its verifySpec.
  function verifySubmission(submission, context = {}) {
    const type = submission.type ?? submission.format, answer = submission.answer;
    if (type === "free" || type === "proof") {
      if (context.hasCheapSlot !== true || typeof context.formalizerFn !== "function") return verdict("SOFT_RUBRIC", false, [], "rubric");
      return verifyProof(answer, context);
    }
    const spec = context.verifySpec ?? context;
    try {
      switch (type) {
        case "mcq": {
          const key = spec.correctIndex ?? spec.expected;
          if (!Number.isInteger(key) || key < 0 || (spec.options && key >= spec.options.length)) break;
          return grade(result(answer === key));
        }
        case "math_pad":
          if (spec.kind === "quantifiers") return grade(checkQuantifierOrder(answer), "CHECKS_PASSED");
          if (spec.kind === "citations") return grade(checkProofCircularity(context.targetNodeId, answer, context.graph), "CHECKS_PASSED");
          if (spec.kind === "sequence") return grade(inspectSequence(answer, spec), "CHECKS_PASSED");
          if (spec.kind === "complex") return grade(checkComplexEquiv(answer, spec.expected, spec.tolerance));
          // Ordinary math-pad expressions share the numeric equivalence path.
        case "numeric":
          if (spec.expected == null) break;
          return grade(checkNumericEquiv(answer, spec.expected, spec));
        case "witness":
          return grade(verifyCounterexample(spec.claim ?? spec, submission.witness ?? answer));
        case "code_fill":
        case "code_write": {
          const check = lintCCode(answer);
          if (!check.ok) return grade(check);
          if (!cTokens(answer).length) return grade(result(false));
          if (spec.expected != null) return grade(result(sameTree(cTokens(answer), cTokens(spec.expected))));
          return grade(check, "CHECKS_PASSED");
        }
      }
    } catch (err) { return { ...verdict("UNVERIFIED"), reason: err.message }; }
    return verdict("UNVERIFIED");
  }

  // A verifySpec opts a tool call into ONE local content check. Prefer the
  // delivered payload so a detached correct specimen cannot mask a broken item.
  function preDeliveryCheck(toolCall, context = {}) {
    const reasons = [];
    if (!toolCall || !own(toolCall, "verifySpec")) return { ok: true, reasons };
    try {
      const spec = toolCall.verifySpec;
      const args = toolCall.arguments ?? toolCall;
      const item = typeof args === "string" ? JSON.parse(args) : args;
      requireInput(item && typeof item === "object" && !Array.isArray(item), "Invalid tool arguments");
      switch (spec.type ?? spec.kind ?? item.format ?? item.type) {
        case "mcq": {
          const options = item.options ?? spec.options;
          requireInput(Array.isArray(options) && options.length >= 2 && options.length <= 32, "Invalid MCQ options");
          if (spec.truthValues) requireInput(spec.truthValues.length === options.length, "Missing option truth values");
          const truth = options.map((option, index) => {
            if (spec.expected != null) {
              const check = checkNumericEquiv(option, spec.expected, spec);
              requireInput(check.ok || ["value mismatch", "domain mismatch"].includes(check.reason), "Unverifiable numeric option");
              return check.ok;
            }
            if (context.optionIsTrue) return context.optionIsTrue(option, index);
            return spec.truthValues?.[index] ?? option?.isTrue ?? option;
          });
          requireInput(truth.every(x => typeof x === "boolean"), "Missing option truth value");
          requireInput(truth.filter(Boolean).length === 1, "MCQ must have exactly one true option");
          const key = item.correctIndex ?? spec.correctIndex;
          if (key !== undefined) requireInput(Number.isInteger(key) && truth[key] === true, "MCQ answer key disagrees with truth values");
          break;
        }
        case "false_statement":
        case "witness": {
          const check = verifyCounterexample(spec.claim ?? spec, item.witness ?? spec.witness);
          if (!check.ok) reasons.push(check.reason || "Witness must satisfy the premise and falsify the conclusion");
          break;
        }
        case "code":
        case "code_write":
        case "code_fill": {
          const code = item.code ?? item.codeTemplate ?? spec.code;
          requireInput(cTokens(code).length, "Empty C snippet");
          const allowed = new Set(spec.intendedMalRules || []);
          for (const id of lintCCode(code).matchedMalRules) if (!allowed.has(id)) reasons.push(id);
          break;
        }
        default: reasons.push("Unsupported verifySpec");
      }
    } catch (err) { reasons.push(err.message); }
    return { ok: !reasons.length, reasons };
  }
  async function escalateTier1(payload, proxyOpts) {
    const fallback = { ok: false, fallbackTier0: true };
    if (!proxyOpts?.enabled) return fallback;
    try {
      const token = proxyOpts.token || LH.store?.getProxyToken?.();
      if (!token) return fallback;
      const send = proxyOpts.fetchFn || window.fetch.bind(window);
      const response = await send("/api/verify/tier1", { method: "POST", redirect: "error",
        headers: { "Content-Type": "application/json", "X-LH-Token": token }, body: JSON.stringify(payload), signal: proxyOpts.signal });
      if (!response.ok) return fallback;
      const data = await response.json();
      return data?.ok === true && data.available !== false && data.toolchainAvailable !== false ? data : fallback;
    } catch (_) { return fallback; }
  }
  LH.verifier = Object.freeze({ parseExpression, evaluateExpression, checkNumericEquiv, inspectSequence,
    modPow, gcd, extGcd, isPrime, congruenceRootCount, checkComplexEquiv, verifyCounterexample,
    checkQuantifierOrder, checkProofCircularity, lintCCode, verifySubmission, preDeliveryCheck, escalateTier1 });
})();

/* CourseHub learner model. Times are Unix milliseconds, FSRS intervals are days,
 * confidence is a percentage, and mastery probabilities are in [0, 1].
 * An overlay is JSON data. The compiled graph is a reusable, read-only index.
 */
(function () {
  "use strict";
  const hub = typeof window === "undefined" ? null : (window.LearnHarness = window.LearnHarness || {});
  const commonJS = typeof module !== "undefined" && module.exports;
  if (hub && hub.learnerModel) {
    if (commonJS) module.exports = hub.learnerModel;
    return;
  }

  const DAY = 86400000;
  const W = Object.freeze([0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194,
    0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014,
    1.8729, 0.5425, 0.0912, 0.0658, 0.1542]);
  const factor = Math.expm1(Math.log(0.9) / -W[20]);
  const clip = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const dict = () => Object.create(null);
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  function buildSurmiseGraph(raw) {
    if (raw.sigma && raw.clauses) return raw;
    const ids = raw.nodes.map(n => n.id);
    const clauses = dict(), sigma = dict(), roots = [];
    for (const id of ids) clauses[id] = [];
    for (const edge of raw.edges) {
      const premises = Array.from(new Set(edge.premises));
      if (!own(clauses, edge.conclusion) || premises.some(p => !own(clauses, p))) {
        throw new Error("Surmise clause references an unknown node");
      }
      clauses[edge.conclusion].push({ premises, partial: edge.partial === true });
    }
    for (const id of ids) {
      if (!clauses[id].length) {
        clauses[id].push({ premises: [], partial: false });
        roots.push(id);
      }
      sigma[id] = clauses[id].map(c => c.premises);
    }
    return { ids, sigma, clauses, roots };
  }

  function createEmptyOverlay(courseId) {
    return { courseId, nodes: dict(), malRules: dict(), records: [], applied: dict() };
  }

  const initial = Object.freeze({ p: 0.2, S: 0, D: 0, lastReviewTs: null,
    implicitCredit: 0, passiveCredit: 0, failed: false, held: false });
  function node(overlay, id) {
    return own(overlay.nodes, id) ? overlay.nodes[id] : initial;
  }
  function editNode(overlay, id) {
    if (!own(overlay.nodes, id)) overlay.nodes[id] = { ...initial };
    return overlay.nodes[id];
  }
  function elapsed(state, now) {
    return Math.max(0, (now - (state.lastReviewTs ?? now)) / DAY);
  }
  function fsrsRetrievability(t, S) {
    return S > 0 ? Math.pow(1 + factor * Math.max(0, t) / S, -W[20]) : 0;
  }
  function fsrsInterval(S, retention = 0.9) {
    if (!(retention > 0 && retention <= 1)) throw new RangeError("Expected retention in (0, 1]");
    return Math.max(0, S) * Math.expm1(Math.log(retention) / -W[20]) / factor;
  }
  function fsrsInit(G) {
    if (!Number.isInteger(G) || G < 1 || G > 4) throw new RangeError("Expected FSRS grade 1–4");
    return { S: W[G - 1], D: clip(W[4] - Math.exp(W[5] * (G - 1)) + 1, 1, 10) };
  }
  function fsrsUpdateDifficulty(D, G) {
    const damped = D - W[6] * (G - 3) * (10 - D) / 9;
    return clip(W[7] * fsrsInit(4).D + (1 - W[7]) * damped, 1, 10);
  }
  function fsrsReview({ S, D }, G, t) {
    if (!(S > 0)) return fsrsInit(G);
    const R = fsrsRetrievability(t, S);
    let next;
    if (t < 1) {
      const multiplier = Math.exp(W[17] * (G - 3 + W[18])) * S ** -W[19];
      next = S * (G >= 3 ? Math.max(1, multiplier) : multiplier);
    } else if (G === 1) {
      const lapse = W[11] * D ** -W[12] * Math.expm1(W[13] * Math.log1p(S)) * Math.exp(W[14] * (1 - R));
      next = Math.min(S / Math.exp(W[17] * W[18]), lapse);
    } else {
      const increase = Math.exp(W[8]) * (11 - D) * S ** -W[9] * Math.expm1(W[10] * (1 - R));
      next = S * (1 + increase * (G === 2 ? W[15] : 1) * (G === 4 ? W[16] : 1));
    }
    return { S: next, D: fsrsUpdateDifficulty(D, G) };
  }

  function overridden(e) { return e.isOverride || e.override || e.action === "override"; }
  function dontKnow(e) { return e.isDontKnow || e.action === "dont_know" || e.outcome === "dont_know"; }
  function mapObservationToGrade(e) {
    if (overridden(e)) return null;
    if (dontKnow(e) || e.malRuleTriggered || e.outcome === "fail") return 1;
    if (e.outcome !== "pass" && e.outcome !== "partial") return null;
    const hints = e.hintsUsed ?? 0, confidence = e.confidence ?? 60;
    if (e.outcome === "partial" || hints >= 1 || confidence < 60) return 2;
    if (hints === 0 && confidence >= 80 && e.transferTier >= 3) return 4;
    return 3;
  }

  function ownRecall(state, now) {
    return fsrsRetrievability(elapsed(state, now), state.S);
  }
  function hardReadiness(graph, id, value) {
    const hard = graph.clauses[id].filter(c => !c.partial);
    return hard.length ? Math.max(...hard.map(c => Math.min(1, ...c.premises.map(value)))) : 1;
  }
  function computePrereqReadiness(overlay, raw, id, now = Date.now()) {
    return hardReadiness(buildSurmiseGraph(raw), id, p => {
      const s = node(overlay, p);
      return s.p * (s.S > 0 ? ownRecall(s, now) : 1);
    });
  }
  // Outer fringe adds one feasible item. Inner fringe removes one item while
  // leaving every remaining item supported by at least one complete clause.
  function computeFringes(raw, known = []) {
    const graph = buildSurmiseGraph(raw), K = new Set(known);
    if (!K.size) return { inner: [], outer: graph.roots.slice() };
    const feasible = (id, removed) => hardReadiness(graph, id, p => Number(K.has(p) && p !== removed)) === 1;
    return {
      inner: graph.ids.filter(id => K.has(id) && [...K].every(q => q === id || feasible(q, id))),
      outer: graph.ids.filter(id => !K.has(id) && feasible(id))
    };
  }

  function likelihood(options) {
    const k = options.k ?? options.options?.length;
    const guess = Number.isInteger(k) && k >= 2 ? 1 / k : 0.02;
    return { guess, slip: clip(options.slip ?? 0.08, 0.02, 0.15) };
  }
  function bayesianUpdate(prior, outcome, options = {}) {
    const { guess, slip } = likelihood(options);
    const pass = outcome === "pass" || outcome === true;
    // Repeated correct answers can round a stored posterior to 1, making
    // subsequent failures unable to change it. Keep both hypotheses possible.
    const p = clip(prior, Number.EPSILON, 1 - Number.EPSILON);
    const mastered = p * (pass ? 1 - slip : slip);
    const posterior = mastered / (mastered + (1 - p) * (pass ? guess : 1 - guess));
    return clip(posterior, Number.EPSILON, 1 - Number.EPSILON);
  }
  function entropy(p) { return p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p); }

  // Keep the best path for each node at each depth. A shorter but weaker path
  // can still reach an ancestor beyond the longer path's depth budget.
  function ancestorWeights(graph, id, cutoff) {
    const best = new Map();
    let level = new Map([[id, 1]]);
    for (let depth = 1; depth <= 3 && level.size; depth++) {
      const next = new Map();
      for (const [child, prefix] of level) {
        for (const clause of graph.clauses[child]) {
          const weight = prefix * (clause.partial ? 0.3 : 0.6);
          if (weight < cutoff) continue;
          for (const p of clause.premises) {
            next.set(p, Math.max(next.get(p) || 0, weight));
            best.set(p, Math.max(best.get(p) || 0, weight));
          }
        }
      }
      level = next;
    }
    best.delete(id);
    return best;
  }
  // Conditional independence makes the change in joint entropy equal to the
  // change in the probed factor. Stable graph order breaks equal-gain ties.
  function selectOptimalProbe(overlay, raw, targetId, options = {}) {
    const graph = buildSurmiseGraph(raw);
    const candidates = targetId ? [targetId, ...ancestorWeights(graph, targetId, 0).keys()] : graph.ids;
    const { guess, slip } = likelihood(options);
    let best = null, bestGain = -Infinity;
    for (const id of candidates) {
      const p = node(overlay, id).p, probPass = p * (1 - slip) + (1 - p) * guess;
      const gain = entropy(p) - probPass * entropy(bayesianUpdate(p, true, options))
        - (1 - probPass) * entropy(bayesianUpdate(p, false, options));
      if (gain > bestGain) { best = id; bestGain = gain; }
    }
    return best;
  }
  function propagateFIRe(overlay, raw, id, grade, now = Date.now()) {
    if (!Number.isInteger(grade) || grade < 2 || grade > 4) return;
    for (const [p, weight] of ancestorWeights(buildSurmiseGraph(raw), id, 0.15)) {
      const state = editNode(overlay, p);
      if (state.S === 0) {
        state.p = Math.max(state.p, 0.55 * weight);
        continue;
      }
      const t = elapsed(state, now);
      if (t < 1 || ownRecall(state, now) > 0.95) continue;
      state.S += weight * (fsrsReview(state, grade, t).S - state.S);
      state.implicitCredit += weight;
      if (state.implicitCredit >= 1) {
        state.lastReviewTs = now;
        state.implicitCredit -= 1;
      }
    }
  }
  function computeEffectiveRetrievability(overlay, raw, id, now = Date.now()) {
    const graph = buildSurmiseGraph(raw), memo = new Map();
    function recall(q) {
      if (memo.has(q)) return memo.get(q);
      const support = Math.max(...graph.clauses[q].map(({ premises, partial }) => {
        let product = 1;
        for (const p of premises) {
          const state = node(overlay, p);
          const up = state.S > 0 ? recall(p) : state.failed ? 0.35 : Math.max(0.75, state.p);
          product *= up ** ((partial ? 0.3 : 0.6) / premises.length);
        }
        return product;
      }));
      const value = ownRecall(node(overlay, q), now) * support;
      memo.set(q, value);
      return value;
    }
    return recall(id);
  }
  function blameAttribution(overlay, raw, id, now = Date.now()) {
    let weakest = null, lowest = 0.75;
    for (const clause of buildSurmiseGraph(raw).sigma[id]) {
      for (const p of clause) {
        const s = node(overlay, p), r = ownRecall(s, now);
        if (s.S > 0 && r < lowest) { weakest = p; lowest = r; }
      }
    }
    return weakest;
  }
  function scoreInterleaveCandidate(candidateId, prevNodeId, baseScore = 1) {
    return candidateId === prevNodeId ? 0 : baseScore;
  }

  // Resistance suppresses activation immediately. Over a week the suppressed
  // component starts returning, asymptotically recovering 45% of the gap.
  function effectiveActivation(state, now = Date.now()) {
    if (!state) return 0;
    const days = Math.max(0, now - state.updatedAt) / DAY;
    return state.activation + 0.45 * state.suppressed * -Math.expm1(-days / 7);
  }
  function recordMalRuleHit(overlay, rule, now = Date.now()) {
    const a = effectiveActivation(overlay.malRules[rule], now);
    return overlay.malRules[rule] = { activation: a + 0.5 * (1 - a), suppressed: 0, updatedAt: now };
  }
  function recordMalRuleResist(overlay, rule, now = Date.now()) {
    const prev = overlay.malRules[rule], a = effectiveActivation(prev, now);
    const peak = prev ? prev.activation + prev.suppressed : a;
    return overlay.malRules[rule] = { activation: a / 2, suppressed: peak - a / 2, updatedAt: now };
  }

  function checkConventionBleed(courseId, text, context = "") {
    const hits = [];
    const topic = typeof context === "string" ? context : [context?.kind, context?.topic, context?.section].join(" ");
    const normalize = s => s.replace(/\\mathbb\s*(?:\{N\}|N)|ℕ/g, "N")
      .replace(/\\(?:left|right)|[{}\\$]/g, "").replace(/\s+/g, " ").trim();
    const answer = normalize(text), scope = normalize(topic).toLowerCase().replace(/[_-]/g, " ");
    const logDefinition = /\blog\b(?:\s*\(?\s*x\s*\)?)?\s*(?:=|means|is|denotes)\s*(?:the )?(?:log\s*_?\s*10\s*\(?x\)?(?=\s*(?:[.;。]|$))|base[ -]?10\b|(?:common|decimal) log)/i;
    const decimalValue = /\blog\s*\(?\s*(10+)\s*\)?\s*=\s*(\d+(?:\.\d+)?)(?=\s*(?:[;。]|\.(?:\s|$)|$))/ig;
    if (courseId === "mfc" && (logDefinition.test(answer) ||
        Array.from(answer.matchAll(decimalValue)).some(m => m[1].length - 1 === Number(m[2])))) {
      hits.push("M-CONV-LOG-BLEED");
    }
    if (!["sas", "j1ac", "mfc"].includes(courseId)) return hits;
    const wrong = courseId === "mfc" ? "1" : "0";
    // Preserve case: a bound on the index n is distinct from a declaration of N.
    const setLiteral = new RegExp("\\bN\\s*=\\s*" + wrong + "\\s*[,，]");
    const declaration = new RegExp("(?:\\bN|[Nn]atural numbers?|自然数)\\s*(?:starts? (?:at|from)|begins? (?:at|with)|从)\\s*" + wrong + "(?!\\d)");
    const membership = courseId === "mfc"
      ? /\b0\s*(?:(?:∉|notin|is not in)\s*N\b|is not a natural number)|\bN excludes 0\b/
      : /\b0\s*(?:(?:∈|in|belongs to)\s*N\b|is a natural number)|\bN includes 0\b/;
    const indexContext = /\b(?:pmi base|base case|induction base|default sequence|default index|sequence index|n declaration)\b|归纳起点|数列起标|自然数约定/;
    const index = new RegExp("(?:\\bn\\s*=|starts? (?:at|from)|base case(?: is)?|起点|起标)\\s*" + wrong + "(?!\\d)|^" + wrong + "$", "i");
    const series = /power series|geometric series|幂级数|等比级数|sum_?n\s*=\s*0|[x)]\s*\^\s*n/;
    const subject = scope + " " + answer.toLowerCase();
    if (setLiteral.test(answer) || declaration.test(answer) || membership.test(answer) ||
        (indexContext.test(subject) && index.test(answer) && !series.test(subject))) {
      hits.push("M-CONV-N0-BLEED");
    }
    return hits;
  }

  const bins = [0, 0.3, 0.5, 0.7, 0.9, 1];
  function computeBrierCalibration(records, windowSize = 30) {
    const eligible = records.filter(e => !overridden(e) && !dontKnow(e) && e.confidenceTouched !== false && e.sliderTouched !== false &&
      Number.isFinite(e.confidence) && e.confidence >= 0 && e.confidence <= 100 && ["pass", "fail", "partial"].includes(e.outcome));
    const sample = eligible.slice(Math.max(0, eligible.length - Math.max(0, Math.floor(windowSize))));
    const N = sample.length;
    if (!N) return { N, BS: null, bias: null, REL: null, RES: null, UNC: null, illusionAlert: false, lowResolutionAlert: false };
    const counts = bins.map(() => ({ n: 0, wins: 0 }));
    let wins = 0, forecast = 0;
    for (const e of sample) {
      const y = Number(e.outcome === "pass");
      let b = 0;
      for (let i = 1; i < bins.length; i++) {
        if (Math.abs(bins[i] * 100 - e.confidence) < Math.abs(bins[b] * 100 - e.confidence)) b = i;
      }
      counts[b].n++;
      counts[b].wins += y;
      wins += y;
      forecast += bins[b];
    }
    const mean = wins / N, UNC = mean * (1 - mean);
    let REL = 0, RES = 0;
    counts.forEach(({ n, wins: correct }, i) => {
      if (!n) return;
      const rate = correct / n;
      REL += n / N * (bins[i] - rate) ** 2;
      RES += n / N * (rate - mean) ** 2;
    });
    return { N, BS: REL - RES + UNC, bias: forecast / N - mean, REL, RES, UNC,
      illusionAlert: N >= 10 && forecast / N - mean >= 0.15,
      lowResolutionAlert: N >= 15 && UNC > 0 && RES < 0.1 * UNC };
  }
  function isQ1Hypercorrection(confidence, outcome) { return confidence >= 75 && outcome !== "pass"; }

  function applyPassiveExposure(overlay, id, kind, amount = kind === "worked_example" ? 0.05 : 0.02) {
    const state = editNode(overlay, id);
    const credit = Number.isFinite(amount) ? Math.max(0, amount) : 0;
    const delta = Math.max(0, Math.min(0.1 - state.passiveCredit, credit, 1 - state.p));
    state.p += delta;
    state.passiveCredit += delta;
    return state;
  }
  function applyEvidenceToOverlay(overlay, raw, evidence, now = evidence.at ?? Date.now()) {
    const graph = buildSurmiseGraph(raw), id = evidence.nodeId ?? evidence.nodeRef;
    if (!own(graph.sigma, id) || (evidence.courseId && evidence.courseId !== overlay.courseId)) return overlay;
    if (evidence.id && own(overlay.applied, evidence.id)) return overlay;
    const grade = mapObservationToGrade(evidence);
    if (grade === null) return overlay;
    const state = editNode(overlay, id);
    const pass = evidence.outcome === "pass" && grade !== 1;
    state.p = bayesianUpdate(state.p, pass, evidence);
    Object.assign(state, fsrsReview(state, grade, elapsed(state, now)));
    state.lastReviewTs = now;
    state.implicitCredit = 0;
    state.failed = grade === 1;
    state.held = pass && state.p >= 0.8;
    if (pass) propagateFIRe(overlay, graph, id, grade, now);
    if (typeof evidence.malRuleTriggered === "string") recordMalRuleHit(overlay, evidence.malRuleTriggered, now);
    if (evidence.malRuleResisted) recordMalRuleResist(overlay, evidence.malRuleResisted, now);
    overlay.records.push({ outcome: evidence.outcome, confidence: evidence.confidence ?? null,
      isDontKnow: Boolean(dontKnow(evidence)), confidenceTouched: evidence.confidenceTouched !== false && evidence.sliderTouched !== false });
    if (evidence.id) overlay.applied[evidence.id] = true;
    return overlay;
  }
  function deriveViewState(overlay, courseId, id, graph, now = Date.now()) {
    if (courseId !== overlay.courseId) return null;
    const state = node(overlay, id);
    const status = state.failed ? "repair" : state.held ? "held" : state.S > 0 ? "edge" : "unprobed";
    return { status, p: state.p, readiness: computePrereqReadiness(overlay, graph, id, now),
      retrievability: computeEffectiveRetrievability(overlay, graph, id, now) };
  }
  function compileTelemetrySnapshot(overlay, raw, opts = {}) {
    const graph = buildSurmiseGraph(raw);
    let held = 0, repair = 0;
    for (const id of graph.ids) {
      const s = node(overlay, id);
      if (s.held) held++;
      if (s.failed) repair++;
    }
    const turn = Number.isSafeInteger(opts.turn) && opts.turn >= 0 ? opts.turn : 0;
    // Counts are bounded by JS array length. Even a byte tokenizer fits 120 tokens.
    return `[STATE_SNAPSHOT turn=${turn}; supersedes all prior snapshots] held=${held}/${graph.ids.length} repair=${repair}`;
  }
  const api = { buildSurmiseGraph, computeFringes, computePrereqReadiness, bayesianUpdate, selectOptimalProbe,
    FSRS_WEIGHTS: W, fsrsRetrievability, fsrsInterval, fsrsInit, fsrsUpdateDifficulty, fsrsReview, mapObservationToGrade,
    propagateFIRe, computeEffectiveRetrievability, blameAttribution, scoreInterleaveCandidate,
    recordMalRuleHit, recordMalRuleResist, effectiveActivation, checkConventionBleed,
    computeBrierCalibration, isQ1Hypercorrection, createEmptyOverlay, applyEvidenceToOverlay,
    applyPassiveExposure, deriveViewState, compileTelemetrySnapshot };
  if (hub) hub.learnerModel = api;
  if (commonJS) module.exports = api;
})();

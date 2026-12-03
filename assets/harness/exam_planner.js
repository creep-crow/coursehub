/* Exam-day forecasts use learner-model recall. Planning runs on disposable overlays. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  const model = LH.learnerModel;
  const retentionTarget = 0.9;
  const positive = (value, fallback) => Number.isFinite(value) && value > 0 ? value : fallback;

  function prepare({ blueprint, overlay, graph, examDateTs, now = Date.now() }) {
    const index = model.buildSurmiseGraph(graph);
    const time = examDateTs ?? now;
    const paperMaxMarks = positive(blueprint.paperMaxMarks, overlay.courseId === "sas" ? 50 : 100);
    const pruned = { optional: [], legacy: [] };
    const items = [];
    const hazards = new Map();
    let total = 0;
    for (const item of blueprint.items) {
      if (item.syllabusScope !== "core") {
        if (item.syllabusScope === "optional" || item.syllabusScope === "legacy") pruned[item.syllabusScope].push(item);
        continue;
      }
      const weight = (item.recurrenceWeight ?? item.weight ?? 1) * item.marks;
      if (!Number.isFinite(weight) || weight < 0) throw new RangeError("Invalid exam item weight or marks");
      const clauses = (item.conceptClauses || []).filter(c => c.length).map(c => Array.from(new Set(c)));
      for (const clause of clauses) {
        if (clause.some(id => !index.clauses[id])) throw new Error("Unknown concept in exam blueprint");
      }
      let hazardFactor = 1;
      for (const rule of item.hazardMalRules || []) {
        const activation = model.effectiveActivation(overlay.malRules[rule.id], time);
        const penalty = Math.max(0.15, Math.min(0.5, rule.kappa ?? 0.3)) * activation;
        hazardFactor *= 1 - penalty;
        if (penalty > (hazards.get(rule.id)?.penalty || 0)) hazards.set(rule.id, { ...rule, activation, penalty });
      }
      total += weight;
      items.push({ item, clauses, weight, hazardFactor });
    }
    return { index, time, items, pruned, scale: total ? paperMaxMarks / total : 0, total, paperMaxMarks,
      hazards: Array.from(hazards.values()).sort((a, b) => b.penalty - a.penalty) };
  }

  function recallAtExam(context, overlay) {
    const cache = new Map();
    return id => {
      if (!cache.has(id)) {
        const recall = model.computeEffectiveRetrievability(overlay, context.index, id, context.time);
        const state = overlay.nodes[id];
        // FSRS resets the review clock even after a failed answer. Until a
        // repair succeeds, account for the observed mastery of this concept.
        cache.set(id, state?.failed ? recall * state.p : recall);
      }
      return cache.get(id);
    };
  }

  function bestClause(clauses, recall) {
    let best = 0;
    for (const clause of clauses) best = Math.max(best, clause.reduce((p, id) => p * recall(id), 1));
    return best;
  }

  function computeExamReadiness(options) {
    const context = prepare(options);
    const { paperMaxMarks, scale, pruned, hazards } = context;
    const recall = recallAtExam(context, options.overlay);
    const evidenced = id => options.overlay.nodes[id]?.S > 0;
    let coverage = 0, expectedMarks = 0, verifiedFloorMarks = 0, potentialCeilingMarks = 0;
    const items = context.items.map(({ item, clauses, weight, hazardFactor }) => {
      // Split the item's weight evenly over distinct concepts, including alternative routes.
      const concepts = Array.from(new Set(clauses.flat()));
      if (concepts.length) coverage += weight * concepts.filter(evidenced).length / concepts.length;
      const readiness = bestClause(clauses, recall);
      const available = scale * weight * hazardFactor;
      expectedMarks += available * readiness;
      verifiedFloorMarks += available * bestClause(clauses, id => evidenced(id) ? recall(id) : 0);
      potentialCeilingMarks += available * (clauses.length ? bestClause(clauses, id => evidenced(id) ? recall(id) : 1) : 1);
      return { id: item.id, readiness, hazardFactor, expectedMarks: available * readiness };
    });
    return { paperMaxMarks, expectedMarks, evaluatedCoverage: context.total ? coverage / context.total : 0,
      verifiedFloorMarks, potentialCeilingMarks, items, hazards, pruned,
      prunedCounts: { optional: pruned.optional.length, legacy: pruned.legacy.length } };
  }

  // An individually cheaper prerequisite route can be more expensive after a union.
  // Retain incomparable sets until all premises are joined; supersets can never win.
  function insertMinimal(sets, candidate) {
    const subset = (a, b) => a.size <= b.size && Array.from(a).every(id => b.has(id));
    if (sets.some(other => subset(other, candidate))) return sets;
    return sets.filter(other => !subset(candidate, other)).concat(candidate);
  }

  function closureFinder(index, ready, cost, remaining) {
    const cache = new Map();
    function combine(premises) {
      let choices = [new Set()];
      for (const id of premises) {
        const joined = [];
        for (const path of paths(id)) {
          for (const prefix of choices) {
            const union = new Set([...prefix, ...path]);
            if (cost(union) <= remaining) joined.push(union);
          }
        }
        choices = joined.reduce(insertMinimal, []);
      }
      return choices;
    }
    function paths(id) {
      if (ready(id)) return [new Set()];
      if (!cache.has(id)) {
        const hard = index.clauses[id].filter(c => !c.partial);
        const choices = hard.length ? hard.flatMap(c => combine(c.premises)) : [new Set()];
        cache.set(id, choices.map(path => new Set([...path, id])).filter(path => cost(path) <= remaining).reduce(insertMinimal, []));
      }
      return cache.get(id);
    }
    return clause => combine(clause).reduce((best, path) => !best || cost(path) < cost(best) ? path : best, null);
  }

  function planMinimumPath(options) {
    const context = prepare(options);
    const budget = Math.max(0, Number.isFinite(options.budgetMinutes) ? options.budgetMinutes : 0);
    const minutes = new Map((options.graph.nodes || []).map(n => [n.id, positive(n.estimatedMinutes ?? n.tauMinutes, 10)]));
    const cost = ids => Array.from(ids).reduce((sum, id) => sum + (minutes.get(id) ?? 10), 0);
    const forecast = recall => context.items.reduce((sum, row) => sum + context.scale * row.weight * row.hazardFactor * bestClause(row.clauses, recall), 0);
    let overlay = options.overlay;
    let recall = recallAtExam(context, overlay);
    const baselineMarks = forecast(recall);
    let forecastMarks = baselineMarks, totalMinutes = 0;
    const steps = [], planned = new Set();
    while (totalMinutes < budget) {
      const ready = id => planned.has(id) || (!overlay.nodes[id]?.failed && recall(id) >= retentionTarget);
      const closureFor = closureFinder(context.index, ready, cost, budget - totalMinutes);
      let best = null;
      for (const { item, clauses } of context.items) {
        if (clauses.some(c => c.every(ready))) continue;
        for (const clause of clauses) {
          const closure = closureFor(clause);
          if (!closure?.size) continue;
          const next = { ...overlay, nodes: { ...overlay.nodes } };
          // Conditional on successful mastery at the exam horizon. Re-evaluate descendants
          // through the model as well, so indirect gains appear only once in the queue.
          for (const id of closure) next.nodes[id] = { ...overlay.nodes[id], S: 1, p: 1, failed: false, held: true, lastReviewTs: context.time };
          const nextRecall = recallAtExam(context, next);
          const marks = forecast(nextRecall), deltaMarks = marks - forecastMarks;
          const estimatedMinutes = cost(closure), roi = deltaMarks / estimatedMinutes;
          if (deltaMarks > 0 && (!best || roi > best.step.roi)) {
            best = { next, nextRecall, step: { itemId: item.id, clause, closure: Array.from(closure), estimatedMinutes,
              deltaMarks, roi, forecastMarks: marks } };
          }
        }
      }
      if (!best) break;
      for (const id of best.step.closure) planned.add(id);
      steps.push(best.step);
      totalMinutes += best.step.estimatedMinutes;
      forecastMarks = best.step.forecastMarks;
      overlay = best.next;
      recall = best.nextRecall;
    }
    return { steps, totalMinutes, baselineMarks, forecastMarks };
  }

  LH.examPlanner = { computeExamReadiness, planMinimumPath };
})();

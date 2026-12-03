/* Deterministic tutoring decisions. Gate state is supplied by the agent, never by the model. */
(function () {
  "use strict";
  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.policy) return;

  const MISS_CLASSES = Object.freeze(["cue", "discrimination", "execution", "careless", "structural"]);
  const RUNGS = Object.freeze(["R0", "R1", "R2", "R3", "R4", "R5"]);
  const questionTools = new Set(["lh_pose_probe", "lh_pose_check", "lh_pose_problem"]);

  function selectRegime(s = {}) {
    if (s.pacingMode === "sprint") return { regime: "EXAM_SPRINT", label: "Exam Sprint", skipProber: true, skipPF: true, optionalConfidence: true, allowEscapeHatches: true };
    if (s.q1Hypercorrection === true || s.activeMalRuleProb >= 0.60) return { regime: "MRP", label: "Misconception Refutation", scheduleRetestHours: [4, 24] };
    if (s.pMastery >= 0.60 || s.maxTierPassed >= 2) return { regime: "SF_DP", label: "Scaffold-Faded Practice", targetTierMin: 2, antiExpertiseReversal: true };
    if (s.prereqReadiness >= 0.75 && s.elementInteractivity <= 3) return { regime: "PF", label: "Productive Failure", maxGenerationTurns: 2 };
    return { regime: "WEF", label: "Worked-Example Fading" };
  }

  function nextAllowedRung(currentRung = "R0") {
    return RUNGS[Math.min(RUNGS.length - 1, RUNGS.indexOf(currentRung) + 1)];
  }

  function enforceTransferTierCap(tier, questionType) {
    const recognition = ["mcq", "recognition", "recognition_mcq", "tf"].includes(questionType);
    return Math.max(1, Math.min(recognition ? 1 : 4, Number.isInteger(tier) ? tier : 1));
  }

  function formatCanonicalHint(args, canonicalNodeIds) {
    const all = Array.from(canonicalNodeIds).filter(id => typeof id === "string" && id);
    if (!all.length) return "Provide a canonical targetConceptId from this course graph";
    const raw = typeof args.targetConceptId === "string" ? args.targetConceptId.trim() : "";
    const chMatch = raw.match(/^([a-z0-9_-]+:ch\d+):/i);
    const matching = chMatch ? all.filter(id => id.toLowerCase().startsWith(chMatch[1].toLowerCase() + ":")) : [];
    const sample = (matching.length ? matching : all).slice(0, 10);
    const more = (matching.length ? matching.length : all.length) > sample.length ? ", ..." : "";
    return `Provide a canonical targetConceptId from this course graph (use an exact [course:ch:hash] ID from course context or nodeId from lh_lookup_course; valid IDs include: ${sample.join(", ")}${more})`;
  }

  function formatTransferError(toolName) {
    if (toolName === "lh_pose_probe") {
      return 'Transfer gate: recognition (mcq) supports tier 1 only. Set transferTier: 1 for mcq, or use a constructed response format ("free" or "predict") for higher tiers';
    }
    if (toolName === "lh_pose_check") {
      return 'Transfer gate: recognition (mcq) supports tier 1 only. Set transferTier: 1 for mcq, or use a constructed response format ("free", "predict", or "code_fill") for higher tiers';
    }
    return 'Transfer gate: recognition (mcq/tf) supports tier 1 only. Set transferTier: 1, or use a constructed response type ("calc", "proof", "code_fill", or "code_write") for higher tiers';
  }

  const reject = error => ({ ok: false, error });
  function validateGate(toolName, args, state = {}) {
    const a = args && typeof args === "object" ? args : {};
    const errors = [];
    if (toolName === "lh_pose_problem" && (state.activeProblem || state.practicePause)) {
      errors.push(state.practicePause ? "practice-pause: wait for the next learner turn" : "PracticeGate: conclude the active problem first");
    }
    if (toolName === "lh_pose_check" || toolName === "lh_goal_reached") {
      const nodes = state.plan?.nodes || [];
      const deps = toolName === "lh_goal_reached" ? nodes.map(n => n.id) : nodes.find(n => n.id === a.nodeId)?.deps || [];
      const lockedList = deps.filter(id => !state.unlockedNodes?.has(id));
      if (lockedList.length) {
        errors.push(`Plan gate: ${lockedList.join(", ")} needs a passed check or a learner override`);
      }
    }
    if (a.rung !== undefined) {
      const current = state.currentRung || "R0";
      const next = nextAllowedRung(current);
      if (!RUNGS.includes(a.rung) || a.rung < current || a.rung > next) {
        errors.push(`Hint gate: use ${current} or ${next} ("R0" = unaided new question; omit rung or use "${current}")`);
      }
    }
    if (questionTools.has(toolName)) {
      if (toolName !== "lh_pose_probe" && state.regime === "PF" && (state.generationTurns >= 2 || state.action === "dont_know") && a.questionPhase !== "check") {
        errors.push('PF_CONSOLIDATE: set questionPhase: "check", explain the worked solution, and pose a check');
      }
      const questionType = toolName === "lh_pose_problem" ? a.type : a.format;
      if (a.transferTier !== undefined && a.transferTier !== enforceTransferTierCap(a.transferTier, questionType)) {
        errors.push(formatTransferError(toolName));
      }
      if (state.canonicalNodeIds && !state.canonicalNodeIds.has(a.targetConceptId)) {
        errors.push(formatCanonicalHint(a, state.canonicalNodeIds));
      }
      const commitFields = toolName === "lh_pose_problem"
        ? ["explanation", "modelSolution", "solution"]
        : ["explanation", "modelSolution"];
      if (!commitFields.some(k => typeof a[k] === "string" && a[k].trim())) {
        errors.push(
          toolName === "lh_pose_problem"
            ? "Commit a non-empty explanation, modelSolution, or solution with this problem"
            : "Commit a non-empty explanation or modelSolution with this question"
        );
      }
    }
    return errors.length ? reject(errors.join("; ")) : { ok: true };
  }

  LH.policy = { selectRegime, nextAllowedRung, enforceTransferTierCap, MISS_CLASSES, validateGate };
})();

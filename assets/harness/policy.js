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

  const reject = error => ({ ok: false, error });
  function validateGate(toolName, args, state = {}) {
    if (toolName === "lh_pose_problem" && (state.activeProblem || state.practicePause)) {
      return reject(state.practicePause ? "practice-pause: wait for the next learner turn" : "PracticeGate: conclude the active problem first");
    }
    if (toolName === "lh_pose_check" || toolName === "lh_goal_reached") {
      const nodes = state.plan?.nodes || [];
      const deps = toolName === "lh_goal_reached" ? nodes.map(n => n.id) : nodes.find(n => n.id === args.nodeId)?.deps || [];
      const locked = deps.find(id => !state.unlockedNodes?.has(id));
      if (locked) return reject(`Plan gate: ${locked} needs a passed check or a learner override`);
    }
    if (args.rung !== undefined) {
      const current = state.currentRung || "R0";
      if (!RUNGS.includes(args.rung) || args.rung < current || args.rung > nextAllowedRung(current)) return reject(`Hint gate: use ${current} or ${nextAllowedRung(current)}`);
    }
    if (!questionTools.has(toolName)) return { ok: true };
    if (state.regime === "PF" && (state.generationTurns >= 2 || state.action === "dont_know") && args.questionPhase !== "check") {
      return reject("PF_CONSOLIDATE: explain the worked solution and pose a check");
    }
    if (args.transferTier !== undefined && args.transferTier !== enforceTransferTierCap(args.transferTier, args.format || args.type)) {
      return reject("Transfer gate: recognition supports tier 1 only. Use a constructed response for higher tiers");
    }
    if (state.canonicalNodeIds && !state.canonicalNodeIds.has(args.targetConceptId)) return reject("Provide a canonical targetConceptId from this course graph");
    const commitFields = toolName === "lh_pose_problem"
      ? ["explanation", "modelSolution", "solution"]
      : ["explanation", "modelSolution"];
    if (!commitFields.some(k => typeof args[k] === "string" && args[k].trim())) {
      return reject(
        toolName === "lh_pose_problem"
          ? "Commit a non-empty explanation, modelSolution, or solution with this problem"
          : "Commit a non-empty explanation or modelSolution with this question"
      );
    }
    return { ok: true };
  }

  LH.policy = { selectRegime, nextAllowedRung, enforceTransferTierCap, MISS_CLASSES, validateGate };
})();

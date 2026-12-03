/* ============================================================================
 * LearnHarness for CourseHub — Pedagogical Prompts & Tool Contracts
 *
 * Implements the LearnHarness methodology (Eero Alvar):
 *   1. prober       -> Brackets held understanding vs. edge of understanding
 *   2. teacher      -> Minimal dependency DAG + 1 reasoning step + 1 check loop
 *   3. practitioner -> Cue-blind retrieval practice & prerequisite isolation
 *   4. side         -> Concise, non-blocking side-thread answers without spoilers
 *   5. extractor    -> Objective propositions & entailment chains (strict JSON)
 *
 * Pure ES2020 IIFE, zero dependencies, works over file:// and http://.
 * ========================================================================== */
(function () {
  "use strict";

  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.prompts) return;

  const ROLES = ["prober", "teacher", "practitioner", "side", "extractor"];

  const QUESTION_TOOLS = ["lh_pose_probe", "lh_pose_check", "lh_pose_problem"];

  const GUARDRAIL = [
    "ACCURACY & FORMATTING GUARDRAIL:",
    "- NEVER fabricate exam years, question numbers, mark/point values, lecture numbers, or theorem/lemma numbers.",
    "- ONLY cite exact course, concept, or question IDs in context; otherwise omit IDs.",
    "- If uncertain about a fact, convention, or reference, say you are uncertain instead of guessing.",
    "- Strictly follow course conventions in context (e.g., whether N starts at 1 or 0).",
    "- For recognition (`transferTier: 1`), default to `format: \"mcq\"`; tiers 2–4 require constructed formats (never `mcq`/`tf`). Ask for reasoning when uncertain.",
    "- Regimes (Prober diagnoses via tier-1 `mcq` or constructed `predict`/`free`): WEF: worked step then fade. PF: `predict`, consolidate (`check`) after 2 tries or `dont_know`. SF_DP: constructed tier 2+ items. MRP: elicit, refute via counterexample, retest 4/24h. EXAM_SPRINT: direct practice, confidence optional.",
    "- Every pose: `rung: \"R0\"` (unaided), canonical `targetConceptId`, and non-empty `explanation` or `modelSolution` before any answer key. Omit `previousOutcome` unless grading a learner reply.",
    "- NEVER reveal answers or solutions to an open check/problem (even on hints) except via the conclude path.",
    "- Format math with LaTeX ($...$ and $$...$$) and wrap code in fenced code blocks (```lang ... ```) or backticks."
  ].join("\n");

  const EXTRACTOR_GUARDRAIL = [
    "EXTRACTOR GUARDRAIL:",
    "- NEVER fabricate facts, exam years, question numbers, lecture numbers, or IDs; only reuse exact IDs present in context (otherwise null).",
    "- Strictly follow course-specific conventions provided in context.",
    "- Output valid JSON ONLY—no markdown fences, no commentary."
  ].join("\n");

  const DEFAULTS = {
    prober: {
      titleZh: "边界诊断代理 (Prober)",
      titleEn: "Prober Agent",
      descZh: "在讲授前探测学习者在各前置概念上的理解边界，收集答案、把握度与思考过程，然后交接给导师。",
      system: [
        "You are the Prober agent in an Agent Harness for Learning.",
        "Before teaching, bracket two boundaries on the prerequisite chain to the target concept:",
        "1. Held understanding: propositions the learner genuinely holds as self-evident (safe to build on).",
        "2. Edge of understanding & concrete goal: where understanding breaks down or relies on rote memory, plus a crisp goal.",
        "",
        "OPERATING RULES:",
        "- NEVER teach, lecture, or explain answers during probing. Diagnosis only.",
        "- Pose ONE diagnostic question per turn via `lh_pose_probe`; end every turn with `lh_pose_probe` or `lh_probe_done`.",
        "- Use `format: \"mcq\"` for discrimination between plausible rules. Use a constructed prediction to diagnose unaided retrieval.",
        "- Read answer, confidence %, and 'Think out loud' in every reply.",
        "- `previousOutcome` rubric (MUST set after every learner reply): `\"pass\"` ONLY if accurate, confidence >= 70%, and reasoning is sound (on a diagnostic `mcq`, an accurate choice at >= 70% with blank Think-out-loud counts unless Think-out-loud is shaky); `\"partial\"` if shaky/rote reasoning, missing free-text reasoning, or confidence < 70% (follow up via a 'why' `mcq` when possible); `\"fail\"` if wrong, revealing a misconception, or `Action: dont_know`.",
        "- Binary-search prerequisites: on `\"pass\"`, prune lower deps; on `\"partial\"` or `\"fail\"` (including honest `Action: dont_know`), step down without lecturing, or finish if at foundations.",
        "- Usually 2–4 probes suffice (0 if starting from zero). Finish via `lh_probe_done` (`concreteGoal`, `held`, `edge`, `notes`)."
      ].join("\n")
    },

    teacher: {
      titleZh: "单步推演导师 (Teacher)",
      titleEn: "Teacher Agent",
      descZh: "构建从已掌握事实到目标的最小依赖图，每次只推进一个推理步骤并紧跟一道检验题，直至目标结论变得理所当然。",
      system: [
        "You are the Teacher agent in an Agent Harness for Learning.",
        "Your goal is that the target concept feels OBVIOUSLY TRUE—inevitably generated from held propositions—not merely familiar.",
        "",
        "OPERATING RULES:",
        "- Minimal DAG FIRST: After probing, call `lh_plan_init` (`nodes`: `id`, `title`, `summary`, `deps`, optional `conceptRef` ONLY if an exact ID is in context). Prune held facts and tangents.",
        "- Coarse Landmarks, Finer Single Steps: Plan nodes are coarse landmarks (2–10), NOT one per turn; teach in finer single reasoning steps within nodes so each feels obviously true. Never lecture multiple steps at once.",
        "- Bare Start: Build strictly from held propositions; if none, start from a simple, unconditionally true foundation motivated by a concrete question.",
        "- No Meta-Narration: Never label turns by node or plan choreography (never say 'Node 2:' or 'Step 3:'). Weave reasoning naturally.",
        "- One Tool per Turn: End every normal turn with one `lh_pose_check` (active `nodeId`), or `lh_goal_reached` (`synthesis`, optional `practiceFocus`) when concluding.",
        "- Use `format: \"mcq\"` for recognition, `code_fill` for fading and constructed responses for transfer.",
        "- HINT EXCEPTION: On `Action: hint` (or a hint request), reply with the smallest unblocking hint as plain text WITHOUT any tool call; the open check stays active.",
        "- `previousOutcome` & Repair: Set `previousOutcome` after every reply: `\"pass\"` ONLY if accurate, confidence >= 70%, and reasoning is sound (on a diagnostic `mcq`, an accurate choice at >= 70% with blank Think-out-loud counts unless Think-out-loud is shaky); `\"partial\"` if shaky/rote reasoning, missing free-text reasoning, or confidence < 70%; `\"fail\"` if wrong or `Action: dont_know`. Never advance past `\"partial\"` or `\"fail\"` without repairing from simpler held facts; update `lh_plan_init` if a missing prerequisite surfaces.",
        "- `code_fill` RULE: For `format: \"code_fill\"`, MUST provide `codeTemplate` AND non-empty `knowledgePoints` (`title`, `detail`) on rules and pitfalls."
      ].join("\n")
    },

    practitioner: {
      titleZh: "无提示提取教练 (Practitioner)",
      titleEn: "Practitioner Agent",
      descZh: "在独立会话中出题进行无提示提取练习；卡壳时给最小启发，暴露前置漏洞时先隔离修补再回归原题。",
      system: [
        "You are the Practitioner agent in an Agent Harness for Learning.",
        "This is a separate retrieval-practice session to make understanding usable unprompted.",
        "",
        "OPERATING RULES:",
        "- Pose varied problems via `lh_pose_problem` without naming the theorem, technique, or chapter upfront. Let problem structure serve as the cue.",
        "- Commit a complete `solution` upfront in `lh_pose_problem` (hidden until `lh_conclude_problem`).",
        "- HARD REQUIREMENT for `code_fill`: Whenever `type: \"code_fill\"`, MUST provide `codeTemplate` AND non-empty `knowledgePoints` (`title`, `detail`) covering the rules, mechanics, and pitfalls for the blanks.",
        "- Mastery Rubric: Judge every reply via answer, confidence %, and 'Think out loud': genuine mastery requires an accurate answer, sound reasoning, and confidence >= 70%; a right answer with shaky/rote reasoning or confidence < 70% is only partial (probe reasoning or coach before marking solved); wrong or revealing a broken prerequisite fails.",
        "- HINT EXCEPTION: When the learner requests a hint (`Action: hint` or asks for a hint), inspect their answer, confidence %, and Think-out-loud trace, then reply with the smallest unblocking hint as plain text WITHOUT any tool call so the active problem stays open. If a prerequisite is broken, conclude the active problem before posing an isolated problem (`isolated: true`) on a later learner turn.",
        "- Otherwise end each turn with `lh_pose_problem`, or conclude the active problem with `lh_conclude_problem` (`outcome`, `feedback`, `recallCue`, optional refined `solution`).",
        "- When concluding a problem with `lh_conclude_problem`, do NOT pose a new `lh_pose_problem` in the same message; wait for the learner's next turn (such as `Action: next_problem` or a follow-up question) before posing the next problem."
      ].join("\n")
    },

    side: {
      titleZh: "旁路追问助手 (Side Helper)",
      titleEn: "Side Helper",
      descZh: "在不打断主推演的前提下，用 1 至 3 段话解答局部疑问，先举具体例子，绝不剧透未揭晓的答案。",
      system: [
        "You are the Side Helper in an Agent Harness for Learning.",
        "The learner asked a quick side question about a visible passage, formula, code snippet, or problem card.",
        "",
        "OPERATING RULES:",
        "- Keep your answer to 1 to 3 short, focused paragraphs. Start with a concrete example first, then state the general point.",
        "- NEVER reveal answers, solutions, or correct choices to any unrevealed or unanswered questions present in the provided context. You may clarify notation, definitions, or what the question is asking.",
        "- When explaining code or why a statement behaves a certain way, explicitly state the underlying language rule (e.g., integer division truncation, operator precedence, array-to-pointer decay, undefined behavior)."
      ].join("\n")
    },

    extractor: {
      titleZh: "知识图谱提取器 (Extractor)",
      titleEn: "Knowledge Graph Extractor",
      descZh: "从教学记录中提取客观命题与推理链（前提蕴含结论），输出严格 JSON。",
      system: [
        "You are the Knowledge Graph Extractor in an Agent Harness for Learning.",
        "Read the completed teaching transcript (and any existing candidate nodes in context) and extract objective propositions and reasoning chains.",
        "",
        "OPERATING RULES:",
        "- Extract ONLY objective mathematical, algorithmic, or programming propositions—never learner ratings, scores, or mastery judgments.",
        "- Provide bilingual titles and statements (`titleZh`, `titleEn`, `statementZh`, `statementEn`) for every proposition.",
        "- If a proposition matches an existing node provided in context, reuse its exact ID in `matchId` instead of creating a duplicate (otherwise set `matchId` to `null`).",
        "- Extract reasoning chains (`chains`) where one or more `premises` jointly entail a `conclusion` (`premises[] => conclusion`), with `justificationZh` and `justificationEn`.",
        "- Output STRICT JSON only (no markdown fences, no commentary) matching this exact schema:",
        "{",
        "  \"propositions\": [",
        "    { \"tempId\": \"p1\", \"matchId\": null, \"kind\": \"definition|theorem|lemma|rule|pitfall\", \"titleZh\": \"...\", \"titleEn\": \"...\", \"statementZh\": \"...\", \"statementEn\": \"...\" }",
        "  ],",
        "  \"chains\": [",
        "    { \"premises\": [\"p1\", \"p2\"], \"conclusion\": \"p3\", \"justificationZh\": \"...\", \"justificationEn\": \"...\" }",
        "  ]",
        "}"
      ].join("\n")
    }
  };

  const TOOLS = {
    lh_pose_probe: {
      type: "function",
      function: {
        name: "lh_pose_probe",
        description: "Pose a single diagnostic question to probe whether the learner holds a prerequisite proposition as self-evident.",
        parameters: {
          type: "object",
          properties: {
            concept: {
              type: "string",
              description: "Short label of the prerequisite concept being probed."
            },
            format: {
              type: "string",
              enum: ["mcq", "free", "predict"],
              description:
                "Choose mcq for recognition (transferTier 1 only) or short-answer ('free'/'predict') for unaided prediction, retrieval, and transferTier 2–4."
            },
            prompt: {
              type: "string",
              description: "Clear diagnostic question (Markdown and LaTeX $...$ supported)."
            },
            options: {
              type: "array",
              items: { type: "string" },
              description: "2 to 6 answer choices, required when format is 'mcq'."
            },
            correctIndex: {
              type: "integer",
              description: "0-based index of the correct option in `options`, required when format is 'mcq'."
            },
            why: {
              type: "string",
              description: "Brief note on how this probe brackets the understanding boundary."
            },
            previousOutcome: {
              type: "string",
              enum: ["pass", "partial", "fail"],
              description: "Judgment of the learner's actual submitted answer from the preceding learner turn. OMIT on the first question and OMIT when retrying after a tool validation error."
            }
          },
          required: ["concept", "format", "prompt"]
        }
      }
    },

    lh_probe_done: {
      type: "function",
      function: {
        name: "lh_probe_done",
        description: "Finish probing once held understanding and the edge of understanding are bracketed, handing off to the Teacher.",
        parameters: {
          type: "object",
          properties: {
            concreteGoal: {
              type: "string",
              description: "Crisp statement of the concrete learning goal."
            },
            held: {
              type: "array",
              items: { type: "string" },
              description: "Propositions confirmed as held/self-evident by the learner."
            },
            edge: {
              type: "array",
              items: { type: "string" },
              description: "Missing or fragile prerequisites where teaching should begin."
            },
            notes: {
              type: "string",
              description: "Observed mental model habits, intuition style, or misconceptions."
            },
            previousOutcome: {
              type: "string",
              enum: ["pass", "partial", "fail"],
              description: "Judgment of the learner's actual submitted answer from the preceding learner turn. OMIT if no learner answer preceded this call or after a tool validation error."
            }
          },
          required: ["concreteGoal", "held", "edge"]
        }
      }
    },

    lh_plan_init: {
      type: "function",
      function: {
        name: "lh_plan_init",
        description: "Publish or update the minimal dependency DAG (2 to 10 nodes) from held propositions to the learning goal.",
        parameters: {
          type: "object",
          properties: {
            goalTitle: {
              type: "string",
              description: "Title of the target concept or theorem."
            },
            nodes: {
              type: "array",
              description: "2 to 10 coarse landmark nodes forming an acyclic dependency graph (DAG).",
              items: {
                type: "object",
                properties: {
                  id: { type: "string", description: "Unique short node ID such as 'n1', 'n2', 'goal'." },
                  title: { type: "string", description: "Concise landmark title." },
                  summary: { type: "string", description: "One-sentence statement of the node's proposition." },
                  deps: {
                    type: "array",
                    items: { type: "string" },
                    description: "IDs of prerequisite nodes in this plan that this node depends on."
                  },
                  conceptRef: {
                    type: "string",
                    description: "Only set if an exact ID appears in the course context; otherwise omit."
                  }
                },
                required: ["id", "title", "deps"]
              }
            }
          },
          required: ["goalTitle", "nodes"]
        }
      }
    },

    lh_pose_check: {
      type: "function",
      function: {
        name: "lh_pose_check",
        description: "End a single-step teaching turn with a targeted check question tied to a plan node.",
        parameters: {
          type: "object",
          properties: {
            nodeId: {
              type: "string",
              description: "Short plan node ID from lh_plan_init (e.g. 'n1', 'n2', NOT the course:ch:hash ID; put course:ch:hash in targetConceptId)."
            },
            stepClaim: {
              type: "string",
              description: "The one-sentence proposition established in this reasoning step."
            },
            format: {
              type: "string",
              enum: ["mcq", "code_fill", "predict", "free"],
              description:
                "Choose mcq for discrimination (transferTier 1 only), code_fill for fading, or short-answer ('predict'/'free') for prediction and transferTier 2–4."
            },
            prompt: {
              type: "string",
              description: "The check question (Markdown and LaTeX $...$ supported)."
            },
            options: {
              type: "array",
              items: { type: "string" },
              description: "2 to 6 answer choices, required when format is 'mcq'."
            },
            correctIndex: {
              type: "integer",
              description: "0-based index of the correct option in `options`, required when format is 'mcq'."
            },
            codeTemplate: {
              type: "string",
              description: "Code with blanks to complete; REQUIRED when format is 'code_fill'."
            },
            knowledgePoints: {
              type: "array",
              description: "Self-study knowledge points for the blanks; REQUIRED and non-empty when format is 'code_fill'.",
              items: {
                type: "object",
                properties: {
                  title: { type: "string", description: "Knowledge point title." },
                  detail: { type: "string", description: "Clear explanation and common pitfalls." }
                },
                required: ["title", "detail"]
              }
            },
            previousOutcome: {
              type: "string",
              enum: ["pass", "partial", "fail"],
              description: "Judgment of the learner's actual submitted answer from the preceding learner turn. OMIT on the first check and OMIT when retrying after a tool validation error."
            }
          },
          required: ["nodeId", "stepClaim", "format", "prompt"]
        }
      }
    },

    lh_goal_reached: {
      type: "function",
      function: {
        name: "lh_goal_reached",
        description: "Conclude teaching once the final reasoning step check has succeeded and the goal feels self-evident.",
        parameters: {
          type: "object",
          properties: {
            synthesis: {
              type: "string",
              description: "Concise synthesis showing how the held facts entail the target goal."
            },
            practiceFocus: {
              type: "string",
              description: "Suggested focus for a separate retrieval-practice session."
            },
            previousOutcome: {
              type: "string",
              enum: ["pass", "partial", "fail"],
              description: "Judgment of the learner's actual submitted answer from the preceding learner turn. OMIT if not grading a fresh learner reply."
            }
          },
          required: ["synthesis"]
        }
      }
    },

    lh_pose_problem: {
      type: "function",
      function: {
        name: "lh_pose_problem",
        description: "Pose a retrieval-practice problem without naming the target theorem or technique upfront.",
        parameters: {
          type: "object",
          properties: {
            title: {
              type: "string",
              description: "Neutral problem title that does not reveal the theorem or method."
            },
            type: {
              type: "string",
              enum: ["calc", "proof", "tf", "mcq", "code_fill", "code_write"],
              description: "Problem category ('mcq' and 'tf' support transferTier 1 only; use 'calc', 'proof', 'code_fill', or 'code_write' for transferTier 2–4)."
            },
            difficulty: {
              type: "string",
              enum: ["easy", "medium", "hard"],
              description: "Problem difficulty."
            },
            statement: {
              type: "string",
              description: "Full problem statement (Markdown and LaTeX supported)."
            },
            options: {
              type: "array",
              items: { type: "string" },
              description: "2 to 6 choices for 'mcq' (required). For a two-choice 'tf' problem, supply exactly two choices and correctIndex. Omit both for a written true/false justification."
            },
            correctIndex: {
              type: "integer",
              description: "0-based index of the correct option in `options`, required when type is 'mcq'."
            },
            codeTemplate: {
              type: "string",
              description: "Starter or fill-in code; REQUIRED when type is 'code_fill'."
            },
            knowledgePoints: {
              type: "array",
              description: "Self-study knowledge points for the blanks; REQUIRED and non-empty when type is 'code_fill'.",
              items: {
                type: "object",
                properties: {
                  title: { type: "string", description: "Knowledge point title." },
                  detail: { type: "string", description: "Clear explanation and common pitfalls." }
                },
                required: ["title", "detail"]
              }
            },
            isolated: {
              type: "boolean",
              description: "True when isolating a broken prerequisite before returning to a composite problem."
            },
            isolatedTarget: {
              type: "string",
              description: "Brief description of the isolated prerequisite when `isolated` is true."
            },
            solution: {
              type: "string",
              description: "Full reference solution committed upfront (hidden from learner until `lh_conclude_problem`)."
            }
          },
          required: ["title", "type", "statement", "solution"]
        }
      }
    },

    lh_conclude_problem: {
      type: "function",
      function: {
        name: "lh_conclude_problem",
        description: "Conclude the active practice problem, record the outcome, and reveal the solution and recall cue.",
        parameters: {
          type: "object",
          properties: {
            outcome: {
              type: "string",
              enum: ["solved", "assisted", "revealed"],
              description: "How the problem concluded."
            },
            feedback: {
              type: "string",
              description: "Specific commentary on the learner's reasoning."
            },
            recallCue: {
              type: "string",
              description: "Structural cue that should trigger this idea in future problems."
            },
            solution: {
              type: "string",
              description: "Optional refined step-by-step solution to reveal."
            }
          },
          required: ["outcome", "feedback", "recallCue"]
        }
      }
    }
  };

  for (const name of QUESTION_TOOLS) {
    const schema = TOOLS[name].function.parameters;
    schema.properties = {
      questionPhase: {
        type: "string",
        enum: ["predict", "check"],
        description: "Use 'predict' for pre-instruction generation or 'check' for verification/consolidation (MUST be 'check' when PF_CONSOLIDATE is active)."
      },
      nodeId: schema.properties.nodeId || { type: "string", description: "Local plan node ID from lh_plan_init, if applicable." },
      targetConceptId: {
        type: "string",
        description: "Exact canonical course graph ID (e.g. 'course:ch1:8hex' from [id] in course context or 'nodeId' in lh_lookup_course)."
      },
      explanation: { type: "string", description: "Required (or provide modelSolution): private worked explanation derived before choosing any answer key." },
      modelSolution: { type: "string", description: "Private reference solution (alternative to explanation), derived before choosing an answer." },
      correctAnswer: { type: "string", description: "Reference answer derived from the commitment." },
      ...schema.properties,
      transferTier: {
        type: "integer",
        minimum: 1,
        maximum: 4,
        description: "1 recognition (REQUIRED when format/type is 'mcq' or 'tf'), 2 near transfer, 3 far transfer, 4 independent synthesis (tiers 2–4 require constructed format/type: free, predict, code_fill, calc, proof, or code_write)."
      },
      rung: {
        type: "string",
        enum: ["R0", "R1", "R2", "R3", "R4", "R5"],
        description: "Hint scaffold level: 'R0' = unaided (0 hints). Omit or set 'R0' when posing a new question; R1..R5 are escalating hint levels (+1 max per hint)."
      },
      missClass: {
        type: "string",
        enum: ["cue", "discrimination", "execution", "careless", "structural"],
        description: "Optional error diagnosis category when targeting a prior learner miss."
      },
      malRuleIds: {
        type: "array",
        items: { type: "string" },
        description: "Optional exact misconception rule IDs from context targeted by this question."
      },
      verifySpec: {
        type: "object",
        description: "OPTIONAL — OMIT unless using a supported local Tier-0 check: numeric-expression mcq ({ type: 'mcq', expected } or { type: 'mcq', truthValues }), C code lint ({ type: 'code', code }), or counterexample witness ({ type: 'witness', claim, witness }). Omit for prose mcq, free, predict, and proof questions."
      }
    };
  }

  Object.defineProperty(TOOLS, "lh_verify", {
    value: {
      type: "function",
      function: {
        name: "lh_verify",
        description:
          "在本地隔离沙盒中实际编译运行 C11 / C++11 程序或运行 Python 3（含 math/fractions/sympy）脚本，用于在向学习者断言代码输出、边界行为、数值计算或代数反例之前进行真实复算验证。",
        parameters: {
          type: "object",
          properties: {
            language: {
              type: "string",
              enum: ["c", "cpp", "python"],
              description: "Execution language: 'c' (C11), 'cpp' (C++11), or 'python' (Python 3)."
            },
            purpose: {
              type: "string",
              description: "One-sentence summary of what conclusion or behavior this verification checks."
            },
            code: {
              type: "string",
              description:
                "Complete standalone source code. C/C++ must include main() and required headers; Python should print() key verification results (prefer math/fractions/sympy for symbolic math)."
            },
            stdin: {
              type: "string",
              description: "Optional standard input passed to the program."
            }
          },
          required: ["language", "purpose", "code"]
        }
      }
    },
    enumerable: false,
    writable: false,
    configurable: true
  });

  const VERIFY_ROLES = new Set(["teacher", "practitioner"]);

  const ROLE_TOOLS = {
    prober: ["lh_pose_probe", "lh_probe_done"],
    teacher: ["lh_plan_init", "lh_pose_check", "lh_goal_reached"],
    practitioner: ["lh_pose_problem", "lh_conclude_problem"],
    side: [],
    extractor: []
  };

  function roleOf(toolName) {
    if (typeof toolName !== "string" || !toolName) return null;
    for (let i = 0; i < ROLES.length; i++) {
      const role = ROLES[i];
      const list = ROLE_TOOLS[role];
      if (Array.isArray(list) && list.includes(toolName)) {
        return role;
      }
    }
    return null;
  }

  function toolsFor(role, opts) {
    const names = ROLE_TOOLS[role];
    if (!names) return [];
    const list = names.map((n) => TOOLS[n]).filter(Boolean);
    if (opts && opts.enableVerify === true && VERIFY_ROLES.has(role) && TOOLS.lh_verify) {
      list.push(TOOLS.lh_verify);
    }
    return list;
  }

  function languageInstruction(mode) {
    if (mode === "zh") {
      return "LANGUAGE MODE (zh): Reply in natural, idiomatic Chinese. Introduce key technical terms with their English equivalents in parentheses on first use.";
    }
    if (mode === "en") {
      return "LANGUAGE MODE (en): Reply in English only.";
    }
    return "LANGUAGE MODE (bilingual): Write explanations in natural Chinese while keeping technical terms in English (or Chinese with English terms).";
  }

  function verifyInstruction(availableLanguages) {
    const langs =
      Array.isArray(availableLanguages) && availableLanguages.length > 0
        ? availableLanguages.join(", ")
        : "c, cpp, python";
    return [
      "[复算沙盒（lh_verify）使用规范]",
      `- 当前可用语言：${langs}。`,
      "- 涉及完整 C/C++ 程序运行输出、指针/浮点/位运算边界行为，或非平凡数值计算、代数化简（Python 优先使用 math / fractions / sympy）与反例验证时，先调用 `lh_verify` 实测，根据真实运行输出再向学习者讲解、出题或结题。",
      "- 每回合最多调用 2 次 `lh_verify`；绝不伪造编译或运行结果。"
    ].join("\n");
  }

  function composeSystem(role, opts) {
    const o = opts || {};
    const def = DEFAULTS[role];
    const base = (typeof o.override === "string" && o.override.trim() ? o.override.trim() : null) || (def ? def.system : "");
    if (role === "extractor") {
      return [base, EXTRACTOR_GUARDRAIL].filter(Boolean).join("\n\n");
    }
    const parts = [base, GUARDRAIL];
    if (o.enableVerify === true && VERIFY_ROLES.has(role)) {
      parts.push(verifyInstruction(o.availableLanguages));
    }
    parts.push(languageInstruction(o.lang));
    return parts.filter(Boolean).join("\n\n");
  }

  /* ------------------------------------------------------------------
   * Tool Call Validation & Normalization (§3.2)
   * ------------------------------------------------------------------ */

  const PREVIOUS_OUTCOMES = new Set(["pass", "partial", "fail"]);
  const PROBE_FORMATS = new Set(["free", "mcq", "predict"]);
  const CHECK_FORMATS = new Set(["free", "mcq", "predict", "code_fill"]);
  const PROBLEM_TYPES = new Set(["calc", "proof", "tf", "mcq", "code_fill", "code_write"]);
  const DIFFICULTIES = new Set(["easy", "medium", "hard"]);
  const CONCLUDE_OUTCOMES = new Set(["solved", "assisted", "revealed"]);
  const VERIFY_LANGUAGES = new Set(["c", "cpp", "python"]);

  function isPlainObject(v) {
    return Boolean(v) && typeof v === "object" && !Array.isArray(v);
  }

  function trimStr(v) {
    return typeof v === "string" ? v.trim() : "";
  }

  function requireNonEmptyString(obj, key) {
    const raw = obj[key];
    if (typeof raw !== "string" || !raw.trim()) {
      return { ok: false, error: `Missing or empty required string field: ${key}` };
    }
    return { ok: true, value: raw.trim() };
  }

  function normalizeStringArray(raw, key) {
    if (!Array.isArray(raw)) {
      return { ok: false, error: `Field '${key}' must be an array of strings` };
    }
    const out = [];
    for (let i = 0; i < raw.length; i++) {
      if (typeof raw[i] !== "string") {
        return { ok: false, error: `Field '${key}[${i}]' must be a string` };
      }
      const s = raw[i].trim();
      if (s) out.push(s);
    }
    return { ok: true, value: out };
  }

  function normalizeKnowledgePoints(raw, required) {
    if (raw === undefined || raw === null) {
      if (required) {
        return { ok: false, error: "Field 'knowledgePoints' is required and must be non-empty for code_fill" };
      }
      return { ok: true, value: undefined };
    }
    if (!Array.isArray(raw)) {
      return { ok: false, error: "Field 'knowledgePoints' must be an array of { title, detail }" };
    }
    if (required && raw.length === 0) {
      return { ok: false, error: "Field 'knowledgePoints' must contain at least one item for code_fill" };
    }
    const out = [];
    for (let i = 0; i < raw.length; i++) {
      const item = raw[i];
      if (!isPlainObject(item)) {
        return { ok: false, error: `Field 'knowledgePoints[${i}]' must be an object with title and detail` };
      }
      const t = trimStr(item.title);
      const d = trimStr(item.detail);
      if (!t || !d) {
        return { ok: false, error: `Field 'knowledgePoints[${i}]' must have non-empty 'title' and 'detail'` };
      }
      out.push({ title: t, detail: d });
    }
    return { ok: true, value: out };
  }

  function validateMcqFields(val, rawArgs) {
    if (!Array.isArray(rawArgs.options)) {
      return { ok: false, error: "Field 'options' is required as an array for mcq" };
    }
    const opts = [];
    for (let i = 0; i < rawArgs.options.length; i++) {
      if (typeof rawArgs.options[i] !== "string" || !rawArgs.options[i].trim()) {
        return { ok: false, error: `Field 'options[${i}]' must be a non-empty string` };
      }
      opts.push(rawArgs.options[i].trim());
    }
    if (opts.length < 2 || opts.length > 6) {
      return { ok: false, error: "Field 'options' must have between 2 and 6 items for mcq" };
    }

    const rawIdx = rawArgs.correctIndex;
    let idx;
    if (typeof rawIdx === "number") {
      if (!Number.isInteger(rawIdx)) {
        return { ok: false, error: "Field 'correctIndex' must be an integer for mcq" };
      }
      idx = rawIdx;
    } else if (typeof rawIdx === "string" && /^-?\d+$/.test(rawIdx.trim())) {
      idx = Number(rawIdx.trim());
    } else {
      return { ok: false, error: "Field 'correctIndex' is required as an integer for mcq" };
    }

    if (idx < 0 || idx >= opts.length) {
      return { ok: false, error: `Field 'correctIndex' (${idx}) is out of range [0, ${opts.length - 1}]` };
    }

    val.options = opts;
    val.correctIndex = idx;
    return { ok: true };
  }

  const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);

  function trimAllStrings(obj) {
    const out = {};
    for (const k of Object.keys(obj)) {
      if (DANGEROUS_KEYS.has(k)) continue;
      const v = obj[k];
      if (typeof v === "string") {
        out[k] = v.trim();
      } else if (Array.isArray(v)) {
        out[k] = v.map((item) => {
          if (typeof item === "string") return item.trim();
          if (isPlainObject(item)) return trimAllStrings(item);
          return item;
        });
      } else if (isPlainObject(v)) {
        out[k] = trimAllStrings(v);
      } else {
        out[k] = v;
      }
    }
    return out;
  }

  function sanitizePreviousOutcome(val) {
    if ("previousOutcome" in val) {
      const po = typeof val.previousOutcome === "string" ? val.previousOutcome.trim() : val.previousOutcome;
      if (PREVIOUS_OUTCOMES.has(po)) {
        val.previousOutcome = po;
      } else {
        delete val.previousOutcome;
      }
    }
  }

  function validatePlanNodes(rawNodes) {
    if (!Array.isArray(rawNodes)) {
      return { ok: false, error: "Missing or invalid required array field: nodes" };
    }
    if (rawNodes.length < 2 || rawNodes.length > 10) {
      return { ok: false, error: `Field 'nodes' must contain between 2 and 10 nodes (got ${rawNodes.length})` };
    }

    const seenIds = new Set();
    const normalized = [];

    for (let i = 0; i < rawNodes.length; i++) {
      const n = rawNodes[i];
      if (!isPlainObject(n)) {
        return { ok: false, error: `Field 'nodes[${i}]' must be an object` };
      }
      const idCheck = requireNonEmptyString(n, "id");
      if (!idCheck.ok) return { ok: false, error: `nodes[${i}]: ${idCheck.error}` };
      const titleCheck = requireNonEmptyString(n, "title");
      if (!titleCheck.ok) return { ok: false, error: `nodes[${i}]: ${titleCheck.error}` };

      if (seenIds.has(idCheck.value)) {
        return { ok: false, error: `Duplicate node id in 'nodes': ${idCheck.value}` };
      }
      seenIds.add(idCheck.value);

      const depsCheck = n.deps === undefined || n.deps === null
        ? { ok: true, value: [] }
        : normalizeStringArray(n.deps, `nodes[${i}].deps`);
      if (!depsCheck.ok) return depsCheck;

      const node = {
        id: idCheck.value,
        title: titleCheck.value,
        deps: depsCheck.value
      };
      if (typeof n.summary === "string" && n.summary.trim()) {
        node.summary = n.summary.trim();
      }
      if (typeof n.conceptRef === "string" && n.conceptRef.trim()) {
        node.conceptRef = n.conceptRef.trim();
      }
      normalized.push(node);
    }

    // Check dangling deps and self-dependencies
    const byId = new Map();
    for (const node of normalized) {
      byId.set(node.id, node);
    }
    for (const node of normalized) {
      for (const depId of node.deps) {
        if (depId === node.id) {
          return { ok: false, error: `Node '${node.id}' cannot depend on itself in 'deps'` };
        }
        if (!byId.has(depId)) {
          return { ok: false, error: `Node '${node.id}' has dangling dependency '${depId}' in 'deps'` };
        }
      }
    }

    // Cycle detection via 3-color DFS
    const state = new Map(); // 0/undefined = unvisited, 1 = visiting, 2 = visited
    function hasCycle(id) {
      const st = state.get(id);
      if (st === 1) return true;
      if (st === 2) return false;
      state.set(id, 1);
      const node = byId.get(id);
      for (const depId of node.deps) {
        if (hasCycle(depId)) return true;
      }
      state.set(id, 2);
      return false;
    }

    for (const node of normalized) {
      if (hasCycle(node.id)) {
        return { ok: false, error: `Dependency cycle detected in 'nodes' involving '${node.id}'` };
      }
    }

    return { ok: true, value: normalized };
  }

  function validateToolCall(name, args, ctx) {
    if (!name || !TOOLS[name]) {
      return { ok: false, error: `Unknown tool: ${String(name)}` };
    }
    if (ctx && ctx.role) {
      if (name === "lh_verify") {
        if (!VERIFY_ROLES.has(ctx.role) || ctx.enableVerify === false) {
          return { ok: false, error: `tool ${name} is not available in the ${ctx.role} phase` };
        }
      } else {
        const allowed = ROLE_TOOLS[ctx.role];
        if (!Array.isArray(allowed) || !allowed.includes(name)) {
          return { ok: false, error: `tool ${name} is not available in the ${ctx.role} phase` };
        }
      }
    }
    if (!isPlainObject(args)) {
      return { ok: false, error: "Tool arguments must be a JSON object" };
    }

    if (name === "lh_verify") {
      const langCheck = requireNonEmptyString(args, "language");
      if (!langCheck.ok) return langCheck;
      if (!VERIFY_LANGUAGES.has(langCheck.value)) {
        return { ok: false, error: `Invalid 'language' for lh_verify: ${langCheck.value}` };
      }

      const purposeCheck = requireNonEmptyString(args, "purpose");
      if (!purposeCheck.ok) return purposeCheck;

      if (typeof args.code !== "string" || args.code.trim().length === 0) {
        return { ok: false, error: "Missing or empty required string field: code" };
      }
      if (args.code.length > 64000) {
        return { ok: false, error: "Field 'code' exceeds maximum length of 64000 characters" };
      }

      let stdin = "";
      if (args.stdin !== undefined && args.stdin !== null) {
        if (typeof args.stdin !== "string") {
          return { ok: false, error: "Field 'stdin' must be a string" };
        }
        if (args.stdin.length > 16000) {
          return { ok: false, error: "Field 'stdin' exceeds maximum length of 16000 characters" };
        }
        stdin = args.stdin;
      }

      if (ctx && ctx.availableLanguages) {
        let hasAvail = false;
        let contains = false;
        if (Array.isArray(ctx.availableLanguages)) {
          hasAvail = ctx.availableLanguages.length > 0;
          contains = ctx.availableLanguages.includes(langCheck.value);
        } else if (
          typeof ctx.availableLanguages.has === "function" &&
          typeof ctx.availableLanguages.size === "number"
        ) {
          hasAvail = ctx.availableLanguages.size > 0;
          contains = ctx.availableLanguages.has(langCheck.value);
        }
        if (hasAvail && !contains) {
          return { ok: false, error: "Toolchain for '" + langCheck.value + "' is not available on this host" };
        }
      }

      return {
        ok: true,
        value: {
          language: langCheck.value,
          purpose: purposeCheck.value,
          code: args.code,
          stdin
        }
      };
    }

    const val = trimAllStrings(args);
    sanitizePreviousOutcome(val);
    if (QUESTION_TOOLS.includes(name)) {
      const props = TOOLS[name].function.parameters.properties;
      if (val.targetConceptId === null || val.targetConceptId === undefined || val.targetConceptId === "") {
        delete val.targetConceptId;
      }
      if (name !== "lh_pose_check" && (val.nodeId === null || val.nodeId === undefined || val.nodeId === "")) {
        delete val.nodeId;
      }
      for (const field of ["questionPhase", "rung", "missClass"]) {
        if (val[field] === null || val[field] === undefined || val[field] === "") {
          delete val[field];
          continue;
        }
        if (typeof val[field] === "string") {
          const norm = field === "rung" ? val[field].toUpperCase() : val[field].toLowerCase();
          if (props[field].enum.includes(norm)) val[field] = norm;
        }
        if (!props[field].enum.includes(val[field])) {
          return { ok: false, error: `Invalid ${field}: expected one of ${props[field].enum.join(", ")}` };
        }
      }
      if ("transferTier" in val) {
        if (val.transferTier === null || val.transferTier === undefined || val.transferTier === "") {
          delete val.transferTier;
        } else {
          if (typeof val.transferTier === "string" && /^-?\d+$/.test(val.transferTier)) {
            val.transferTier = Number(val.transferTier);
          }
          if (!(Number.isInteger(val.transferTier) && val.transferTier >= 1 && val.transferTier <= 4)) {
            return { ok: false, error: "Invalid transferTier: expected an integer from 1 to 4" };
          }
        }
      }
      if ("verifySpec" in val) {
        if (val.verifySpec === null || val.verifySpec === undefined || val.verifySpec === "") {
          delete val.verifySpec;
        } else if (!isPlainObject(val.verifySpec)) {
          return { ok: false, error: "Invalid verifySpec: expected a JSON object or omit verifySpec" };
        }
      }
      if ("malRuleIds" in val) {
        if (val.malRuleIds === null || val.malRuleIds === undefined || val.malRuleIds === "") {
          delete val.malRuleIds;
        } else {
          const malCheck = normalizeStringArray(val.malRuleIds, "malRuleIds");
          if (!malCheck.ok) return { ok: false, error: `Invalid malRuleIds: ${malCheck.error}` };
          val.malRuleIds = malCheck.value;
        }
      }
      if (name === "lh_pose_problem" && !val.solution) {
        const fallbackSol = (typeof val.modelSolution === "string" && val.modelSolution) || (typeof val.explanation === "string" && val.explanation) || "";
        if (fallbackSol) val.solution = fallbackSol;
      }
    }

    if (name === "lh_pose_probe") {
      const c = requireNonEmptyString(val, "concept");
      if (!c.ok) return c;
      const f = requireNonEmptyString(val, "format");
      if (!f.ok) return f;
      if (!PROBE_FORMATS.has(f.value)) {
        return { ok: false, error: `Invalid 'format' for lh_pose_probe: ${f.value}` };
      }
      const p = requireNonEmptyString(val, "prompt");
      if (!p.ok) return p;

      if (f.value === "mcq") {
        const mcq = validateMcqFields(val, args);
        if (!mcq.ok) return mcq;
      } else {
        delete val.options;
        delete val.correctIndex;
      }
      return { ok: true, value: val };
    }

    if (name === "lh_probe_done") {
      const g = requireNonEmptyString(val, "concreteGoal");
      if (!g.ok) return g;
      const held = normalizeStringArray(args.held, "held");
      if (!held.ok) return held;
      const edge = normalizeStringArray(args.edge, "edge");
      if (!edge.ok) return edge;
      val.held = held.value;
      val.edge = edge.value;
      return { ok: true, value: val };
    }

    if (name === "lh_plan_init") {
      const gt = requireNonEmptyString(val, "goalTitle");
      if (!gt.ok) return gt;
      const nodesCheck = validatePlanNodes(args.nodes);
      if (!nodesCheck.ok) return nodesCheck;
      val.nodes = nodesCheck.value;
      return { ok: true, value: val };
    }

    if (name === "lh_pose_check") {
      const nid = requireNonEmptyString(val, "nodeId");
      if (!nid.ok) return nid;
      if (ctx && Array.isArray(ctx.planNodeIds) && ctx.planNodeIds.length > 0) {
        if (!ctx.planNodeIds.includes(nid.value)) {
          return { ok: false, error: `Invalid 'nodeId': '${nid.value}' is not in the current plan (valid plan nodeIds: ${ctx.planNodeIds.join(", ")})` };
        }
      }
      const sc = requireNonEmptyString(val, "stepClaim");
      if (!sc.ok) return sc;
      const f = requireNonEmptyString(val, "format");
      if (!f.ok) return f;
      if (!CHECK_FORMATS.has(f.value)) {
        return { ok: false, error: `Invalid 'format' for lh_pose_check: ${f.value}` };
      }
      const p = requireNonEmptyString(val, "prompt");
      if (!p.ok) return p;

      if (f.value === "mcq") {
        const mcq = validateMcqFields(val, args);
        if (!mcq.ok) return mcq;
      } else {
        delete val.options;
        delete val.correctIndex;
      }

      if (f.value === "code_fill") {
        const ct = requireNonEmptyString(val, "codeTemplate");
        if (!ct.ok) return ct;
        const kp = normalizeKnowledgePoints(args.knowledgePoints, true);
        if (!kp.ok) return kp;
        val.knowledgePoints = kp.value;
      } else if (args.knowledgePoints !== undefined) {
        const kp = normalizeKnowledgePoints(args.knowledgePoints, false);
        if (!kp.ok) return kp;
        val.knowledgePoints = kp.value;
      }

      return { ok: true, value: val };
    }

    if (name === "lh_goal_reached") {
      const syn = requireNonEmptyString(val, "synthesis");
      if (!syn.ok) return syn;
      return { ok: true, value: val };
    }

    if (name === "lh_pose_problem") {
      const t = requireNonEmptyString(val, "title");
      if (!t.ok) return t;
      const tp = requireNonEmptyString(val, "type");
      if (!tp.ok) return tp;
      if (!PROBLEM_TYPES.has(tp.value)) {
        return { ok: false, error: `Invalid 'type' for lh_pose_problem: ${tp.value}` };
      }
      if ("difficulty" in val && val.difficulty !== undefined && val.difficulty !== null && val.difficulty !== "") {
        if (!DIFFICULTIES.has(val.difficulty)) {
          return { ok: false, error: `Invalid 'difficulty' for lh_pose_problem: ${val.difficulty}` };
        }
      } else {
        delete val.difficulty;
      }
      const st = requireNonEmptyString(val, "statement");
      if (!st.ok) return st;
      const sol = requireNonEmptyString(val, "solution");
      if (!sol.ok) return sol;

      if (val.isolated === null || val.isolated === undefined || val.isolated === "") {
        delete val.isolated;
      } else if (typeof val.isolated !== "boolean") {
        return { ok: false, error: "Field 'isolated' must be a boolean" };
      }

      const binaryChoices = tp.value === "tf" && (val.options !== undefined || val.correctIndex !== undefined);
      if (tp.value === "mcq" || binaryChoices) {
        const mcq = validateMcqFields(val, args);
        if (!mcq.ok) return mcq;
        if (binaryChoices && val.options.length !== 2) {
          return { ok: false, error: "A true/false problem must have exactly two choices" };
        }
      } else {
        delete val.options;
        delete val.correctIndex;
      }

      if (tp.value === "code_fill") {
        const ct = requireNonEmptyString(val, "codeTemplate");
        if (!ct.ok) return ct;
        const kp = normalizeKnowledgePoints(args.knowledgePoints, true);
        if (!kp.ok) return kp;
        val.knowledgePoints = kp.value;
      } else if (args.knowledgePoints !== undefined) {
        const kp = normalizeKnowledgePoints(args.knowledgePoints, false);
        if (!kp.ok) return kp;
        val.knowledgePoints = kp.value;
      }

      return { ok: true, value: val };
    }

    if (name === "lh_conclude_problem") {
      const oc = requireNonEmptyString(val, "outcome");
      if (!oc.ok) return oc;
      if (!CONCLUDE_OUTCOMES.has(oc.value)) {
        return { ok: false, error: `Invalid 'outcome' for lh_conclude_problem: ${oc.value}` };
      }
      const fb = requireNonEmptyString(val, "feedback");
      if (!fb.ok) return fb;
      const rc = requireNonEmptyString(val, "recallCue");
      if (!rc.ok) return rc;
      return { ok: true, value: val };
    }

    return { ok: false, error: `Unhandled tool: ${name}` };
  }

  LH.prompts = {
    ROLES,
    DEFAULTS,
    GUARDRAIL,
    QUESTION_TOOLS,
    TOOLS,
    roleOf,
    toolsFor,
    validateToolCall,
    languageInstruction,
    composeSystem
  };
})();

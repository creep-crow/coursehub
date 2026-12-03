/* ============================================================================
 * LearnHarness for CourseHub — Knowledge Extraction & Merge Pipeline (LH.knowledge)
 *
 * Implements PHASE2_CONTRACTS.md & AGENT_HARNESS_ARCHITECTURE.md §4 / §5.5:
 *   - Two-stage tool-less LLM pipeline:
 *       1) Extract candidate propositions & reasoning chains from completed
 *          teach/practice chats (strictly revealed content only; no pending
 *          answers/correctIndex/solution, no reasoning, no side-threads)
 *       2) Same-course identity review against existing propositions (advisory
 *          matchId + identityReason only; never auto-merges)
 *   - Strict JSON size/field/ID bounds, tempId -> stable candidateId resolution,
 *     self-reference & cycle detection, atomic rollback on failure
 *   - Same-chat mutex, idempotent extraction, deleted-chat/stale-token guards,
 *     and independent/chat usage accounting
 *   - Manual inbox confirmation (`confirmCandidate`) with strict same-course
 *     premise resolution, ordered batch confirmation, deterministic reasoning
 *     chain merge/deduplication, and idempotent re-confirmation
 *
 * Pure ES2020 IIFE, zero dependencies, works over file:// and http://.
 * ========================================================================== */
(function () {
  "use strict";

  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.knowledge) return;

  const MAX_JSON_CHARS = 120000;
  const MAX_CANDIDATES = 24;
  const MAX_CHAINS = 48;
  const MAX_PREMISES = 16;
  const MAX_SOURCE_MSG_IDS = 20;
  const MAX_TITLE_LEN = 300;
  const MAX_STATEMENT_LEN = 4000;
  const MAX_REASONING_LEN = 4000;
  const MAX_IDENTITY_REASON_LEN = 1000;
  const MAX_ID_LEN = 128;
  const MAX_TRANSCRIPT_MSG_CHARS = 3000;
  const MAX_EXISTING_PROPS_IN_REVIEW = 80;
  const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

  const listeners = new Set();
  const activeExtractions = new Map(); // chatId -> { token, controller }
  const candidateLocks = new Map(); // candId -> Promise
  const rolledBackPropIds = new Set(); // propIds deleted by rollback in this session
  const usageTotals = { prompt: 0, completion: 0, calls: 0 };
  let tokenSeq = 0;

  function withCandidateLock(candId, fn) {
    const prev = candidateLocks.get(candId) || Promise.resolve();
    const run = prev.catch(() => {}).then(fn);
    const tail = run.catch(() => {});
    candidateLocks.set(candId, tail);
    tail.finally(() => {
      if (candidateLocks.get(candId) === tail) {
        candidateLocks.delete(candId);
      }
    });
    return run;
  }

  const canonicalIndexes = new WeakMap();

  function canonicalKey(text) {
    return String(text || "").normalize("NFKC").toLowerCase().replace(/[\s，。,:：()（）]/g, "");
  }

  function fnv1a(text) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
    return hash >>> 0;
  }

  function mathKeys(text) {
    const formulas = String(text || "").match(/\$\$?[\s\S]*?\$\$?|\\\([\s\S]*?\\\)/g) || [];
    return formulas.map(s => s.replace(/\\(?:left|right)\b|\\[!,;:]|\s|\$|\\[()]/g, "")
      .replace(/\\(?:leq|le)\b/g, "≤").replace(/\\(?:geq|ge)\b/g, "≥").replace(/\\infty\b/g, "∞"))
      .filter(s => s.length >= 3 && /[=<>≤≥+^_\\]/.test(s));
  }

  function canonicalIndex(data) {
    const graph = data?.graph;
    if (!graph?.nodes) return null;
    if (canonicalIndexes.has(graph)) return canonicalIndexes.get(graph);
    const index = new Map();
    function add(key, id) {
      if (!key) return;
      const hash = fnv1a(key);
      if (!index.has(hash)) index.set(hash, new Map());
      const bucket = index.get(hash);
      bucket.set(key, bucket.has(key) && bucket.get(key) !== id ? null : id);
    }
    for (const n of graph.nodes) {
      const chapter = data[n.chapter || n.chapterKey];
      const section = chapter?.sections?.find(s => s.id === n.sectionId);
      const card = section?.concepts?.find(c => c.labelEn === n.labelEn || c.id === n.id);
      for (const label of [n.id, n.labelZh, n.labelEn, n.title]) add(canonicalKey(label), n.id);
      for (const text of [n.labelEn, n.labelZh, n.statement, card?.contentEn, card?.contentZh]) {
        for (const formula of mathKeys(text)) add("math:" + formula, n.id);
      }
    }
    canonicalIndexes.set(graph, index);
    return index;
  }

  function matchCanonicalNode(courseId, proposition) {
    const data = window.CourseHub?.get?.(courseId)?.data || window.CourseHub?.data?.(courseId);
    const index = canonicalIndex(data);
    if (!index) return null;
    const lookup = key => index.get(fnv1a(key))?.get(key);
    for (const title of [proposition.title, proposition.titleEn, proposition.titleZh, ...(proposition.title || "").split(/\s+[/(]|（/).map(t => t.replace(/\)$/, ""))]) {
      const id = lookup(canonicalKey(title));
      if (id) return { canonicalNodeId: id, canonicalRelation: "sameAs" };
    }
    const text = `${proposition.title || ""} ${proposition.statement || ""}`;
    const matches = new Set(mathKeys(text).map(k => lookup("math:" + k)).filter(Boolean));
    if (matches.size !== 1) return null;
    return { canonicalNodeId: [...matches][0], canonicalRelation: /generaliz|extend|推广|扩展/i.test(text) ? "extends" : "refines" };
  }

  // A clause covers another only if its entire premise set can be derived.
  // Exclude the conclusion itself from the closure to avoid circular justification.
  function simplifyChains(chains) {
    const ordered = (chains || []).map(e => ({ ...e, premises: [...new Set(e.premises || [])] }))
      .sort((a, b) => a.premises.length - b.premises.length);
    const closures = ordered.map(edge => {
      const closure = new Set(edge.premises);
      let size;
      do {
        size = closure.size;
        for (const e of ordered) {
          if (!e.partial && (!e.scope || e.scope === edge.scope) && e.conclusion !== edge.conclusion && e.premises.every(p => closure.has(p))) {
            closure.add(e.conclusion);
          }
        }
      } while (closure.size !== size);
      return closure;
    });
    return ordered.filter((edge, i) => !ordered.some((alternative, j) => {
      if (i === j || alternative.conclusion !== edge.conclusion || alternative.scope !== edge.scope || Boolean(alternative.partial) !== Boolean(edge.partial)) return false;
      if (!alternative.premises.every(p => closures[i].has(p))) return false;
      // Equivalent clauses retain the shortest, with source order breaking ties.
      return !edge.premises.every(p => closures[j].has(p)) || j < i;
    }));
  }

  function deterministicPropId(candId) {
    const clean = String(candId || "").replace(/[^a-zA-Z0-9_-]/g, "_");
    const direct = "prop_" + clean;
    if (direct.length <= 96) return direct;
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    let h3 = 0x85ebca6b;
    let h4 = 0xc2b2ae35;
    for (let i = 0; i < candId.length; i++) {
      const c = candId.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
      h3 = Math.imul(h3 ^ (c * 31 + i), 0xc2b2ae35) >>> 0;
      h4 = Math.imul(h4 ^ (c ^ (i << 3)), 0x27d4eb2f) >>> 0;
    }
    const hex = [h1, h2, h3, h4].map((n) => n.toString(16).padStart(8, "0")).join("");
    return "prop_" + hex;
  }

  function hasPropositionExternalRefs(store, propId, excludeCandId) {
    const allProps = store.listPropositions() || [];
    for (const p of allProps) {
      if (!p || p.id === propId) continue;
      if (Array.isArray(p.premises) && p.premises.includes(propId)) {
        return true;
      }
    }
    const allCands = store.listCandidates() || [];
    for (const c of allCands) {
      if (!c || c.id === excludeCandId) continue;
      if (c.confirmedPropositionId === propId || (c.status === "confirmed" && c.matchId === propId)) {
        return true;
      }
      if (Array.isArray(c.premises) && c.premises.includes(propId)) {
        return true;
      }
    }
    return false;
  }

  function genId(prefix) {
    try {
      if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return (prefix ? prefix + "_" : "") + crypto.randomUUID();
      }
    } catch (_) {
      /* fallback */
    }
    return (
      (prefix ? prefix + "_" : "") +
      Date.now().toString(36) +
      "_" +
      Math.random().toString(36).slice(2, 10)
    );
  }

  function clone(val) {
    if (val == null || typeof val !== "object") return val;
    if (typeof structuredClone === "function") {
      try {
        return structuredClone(val);
      } catch (_) {
        /* fallback */
      }
    }
    return JSON.parse(JSON.stringify(val));
  }

  function own(obj, key) {
    return Boolean(obj) && typeof obj === "object" && Object.prototype.hasOwnProperty.call(obj, key);
  }

  function isPlainObject(v) {
    if (!v || typeof v !== "object" || Array.isArray(v)) return false;
    const proto = Object.getPrototypeOf(v);
    return proto === null || Object.getPrototypeOf(proto) === null;
  }

  function cleanStr(v, maxLen) {
    if (typeof v !== "string") return "";
    const s = v.replace(/\u0000/g, "").trim();
    if (maxLen && s.length > maxLen) return s.slice(0, maxLen).trim();
    return s;
  }

  function assertSafeId(raw, label) {
    if (typeof raw !== "string") {
      throw new Error(`无效的 ${label}：必须为字符串`);
    }
    const id = raw.replace(/\u0000/g, "").trim();
    if (!id) {
      throw new Error(`无效的 ${label}：不能为空`);
    }
    if (id.length > MAX_ID_LEN) {
      throw new Error(`无效的 ${label}：长度超过上限 (${MAX_ID_LEN})`);
    }
    if (FORBIDDEN_KEYS.has(id) || /[\r\n\t]/.test(id)) {
      throw new Error(`无效的 ${label}：包含非法字符或保留键`);
    }
    return id;
  }

  function mergeUniqueStrings(a, b) {
    const out = [];
    const seen = new Set();
    const lists = [Array.isArray(a) ? a : [], Array.isArray(b) ? b : []];
    for (const list of lists) {
      for (const item of list) {
        if (typeof item !== "string") continue;
        const s = item.trim();
        if (!s || seen.has(s)) continue;
        seen.add(s);
        out.push(s);
      }
    }
    return out;
  }

  function mergeReasoningChains(existingStr, incomingStr) {
    const out = [];
    const seen = new Set();
    const sources = [existingStr, incomingStr];
    for (const src of sources) {
      if (typeof src !== "string" || !src.trim()) continue;
      const lines = src.replace(/\r\n?/g, "\n").split(/\n+/);
      for (const rawLine of lines) {
        const line = rawLine.replace(/\u0000/g, "").trim();
        if (!line || line === "---") continue;
        const norm = line.replace(/\s+/g, " ").replace(/([：，。；！？、])\s+/g, "$1");
        if (seen.has(norm)) continue;
        seen.add(norm);
        out.push(line);
      }
    }
    const joined = out.join("\n");
    return joined.length > MAX_REASONING_LEN ? joined.slice(0, MAX_REASONING_LEN).trim() : joined;
  }

  function emit(ev) {
    for (const fn of Array.from(listeners)) {
      try {
        fn(ev);
      } catch (e) {
        console.error("[LearnHarness] knowledge subscriber error:", e);
      }
    }
  }

  function subscribe(fn) {
    if (typeof fn !== "function") return () => {};
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function isRunning(chatId) {
    return activeExtractions.has(chatId);
  }

  function abort(chatId) {
    const entry = activeExtractions.get(chatId);
    if (entry && entry.controller) {
      entry.controller.abort();
    }
  }

  function getUsage() {
    return {
      prompt: usageTotals.prompt,
      completion: usageTotals.completion,
      calls: usageTotals.calls
    };
  }

  function getStore() {
    if (!LH.store) throw new Error("LH.store 未加载");
    return LH.store;
  }

  function getLlm() {
    if (!LH.llm) throw new Error("LH.llm 未加载");
    return LH.llm;
  }

  function getLangMode() {
    try {
      const st = window.APP && typeof window.APP.state === "function" ? window.APP.state() : null;
      return (st && st.langMode) || "bilingual";
    } catch (_) {
      return "bilingual";
    }
  }

  /* ------------------------------------------------------------------
   * Completion Eligibility & Spoiler-Safe Transcript Construction
   * ------------------------------------------------------------------ */

  function hasConcludedProblem(chat) {
    const msgs = Array.isArray(chat && chat.messages) ? chat.messages : [];
    for (const m of msgs) {
      if (!m) continue;
      if (m.role === "tool" && m.toolName === "lh_conclude_problem") return true;
      if (
        m.role === "assistant" &&
        Array.isArray(m.toolCalls) &&
        m.toolCalls.some((tc) => tc && tc.name === "lh_conclude_problem")
      ) {
        return true;
      }
    }
    return false;
  }

  function isChatExtractable(chat) {
    if (!chat) return { ok: false, reason: "未找到会话记录" };
    if (chat.status === "running" || (LH.agent && typeof LH.agent.isRunning === "function" && LH.agent.isRunning(chat.id))) {
      return { ok: false, reason: "当前会话仍在运行中，请等待回合结束后再提取" };
    }
    if (chat.kind === "practice") {
      if (chat.phase === "completed" || (!chat.pending && hasConcludedProblem(chat))) {
        return { ok: true };
      }
      return {
        ok: false,
        reason: "仅支持从已完成练习（已调用 lh_conclude_problem 且无待答题目）的会话中提取"
      };
    }
    if (chat.phase === "completed") {
      return { ok: true };
    }
    return {
      ok: false,
      reason: "仅支持从已完成推演（phase === \"completed\"）或已完成练习的会话中提取"
    };
  }

  function stripVisibleText(raw) {
    let text = String(raw || "").replace(/\u0000/g, "");
    if (LH.llm && typeof LH.llm.splitThink === "function") {
      text = LH.llm.splitThink(text).visible;
    } else {
      text = text.replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/<think>[\s\S]*$/gi, "");
    }
    text = text.replace(/<lh_tool\b[^>]*>[\s\S]*?<\/lh_tool>/gi, "").replace(/<lh_tool\b[\s\S]*$/gi, "");
    return text.trim();
  }

  function formatSafeAnswerMessage(m, isPendingRef) {
    if (m.answer && typeof m.answer === "object") {
      const a = m.answer;
      const parts = [];
      if (a.answer) parts.push(`学习者作答: ${cleanStr(String(a.answer), 1200)}`);
      if (a.thinking) parts.push(`思考过程: ${cleanStr(String(a.thinking), 1200)}`);
      if (!isPendingRef && a.graded) parts.push(`本地判分: ${a.graded}`);
      return parts.join("\n");
    }
    // Fallback if message was crafted without m.answer: strip any leaked answer lines
    const lines = String(m.content || "")
      .replace(/\r\n?/g, "\n")
      .split("\n")
      .filter((line) => !/(?:correct\s+is|正确答案|local\s+grading|本地判分)/i.test(line));
    return lines.join("\n").trim();
  }

  function formatSafeToolCall(tc, pendingToolCallId) {
    if (!tc || typeof tc.name !== "string") return "";
    const args = isPlainObject(tc.arguments) ? tc.arguments : {};
    const isPending = Boolean(pendingToolCallId && tc.id === pendingToolCallId);

    if (tc.name === "lh_probe_done") {
      return `[交接边界] 目标=${cleanStr(args.concreteGoal, 300)}; 已掌握=${(args.held || []).join("；")}; 边界=${(args.edge || []).join("；")}`;
    }
    if (tc.name === "lh_plan_init") {
      const nodes = Array.isArray(args.nodes)
        ? args.nodes.map((n) => `${n.id}:${cleanStr(n.title, 120)}${n.summary ? "—" + cleanStr(n.summary, 240) : ""}`).join(" | ")
        : "";
      return `[教学规划] ${cleanStr(args.goalTitle, 200)}: ${nodes}`;
    }
    if (tc.name === "lh_goal_reached") {
      return `[推演总结] ${cleanStr(args.synthesis, 1500)}${args.practiceFocus ? "\n练习建议: " + cleanStr(args.practiceFocus, 400) : ""}`;
    }
    if (tc.name === "lh_conclude_problem") {
      const parts = [
        `[练习结题 outcome=${cleanStr(args.outcome, 40)}]`,
        args.feedback ? `反馈: ${cleanStr(args.feedback, 1000)}` : "",
        args.recallCue ? `提取线索: ${cleanStr(args.recallCue, 500)}` : "",
        args.solution ? `参考解答: ${cleanStr(args.solution, 1800)}` : ""
      ].filter(Boolean);
      return parts.join("\n");
    }
    // Question tools: NEVER include correctIndex or solution!
    if (tc.name === "lh_pose_probe") {
      if (isPending) return "";
      return `[探测题 ${cleanStr(args.concept, 120)}] ${cleanStr(args.prompt, 800)}`;
    }
    if (tc.name === "lh_pose_check") {
      if (isPending) return "";
      const kps = Array.isArray(args.knowledgePoints)
        ? args.knowledgePoints.map((k) => `${cleanStr(k.title, 120)}: ${cleanStr(k.detail, 300)}`).join("；")
        : "";
      return `[检验步骤 ${cleanStr(args.stepClaim, 300)}] ${cleanStr(args.prompt, 800)}${kps ? "\n知识点: " + kps : ""}`;
    }
    if (tc.name === "lh_pose_problem") {
      if (isPending) return "";
      const kps = Array.isArray(args.knowledgePoints)
        ? args.knowledgePoints.map((k) => `${cleanStr(k.title, 120)}: ${cleanStr(k.detail, 300)}`).join("；")
        : "";
      return `[练习题 ${cleanStr(args.title, 200)}] ${cleanStr(args.statement, 1200)}${kps ? "\n知识点: " + kps : ""}`;
    }
    return "";
  }

  function buildSafeTranscript(chat) {
    const msgs = Array.isArray(chat.messages) ? chat.messages : [];
    const pendingToolCallId = chat.pending && chat.pending.toolCallId ? chat.pending.toolCallId : null;
    const lines = [];
    const allowedMsgIds = new Set();
    const defaultSourceMsgIds = [];

    for (const m of msgs) {
      if (!m || !m.id) continue;
      // Explicitly filter side-threads (role === "context") and internal hidden messages
      if (m.role === "context") continue;
      if (m.display === "hidden") continue;

      let body = "";
      if (m.role === "assistant") {
        // NEVER include m.reasoning!
        const visible = stripVisibleText(m.content);
        const toolSummaries = Array.isArray(m.toolCalls)
          ? m.toolCalls.map((tc) => formatSafeToolCall(tc, pendingToolCallId)).filter(Boolean)
          : [];
        body = [visible, toolSummaries.join("\n")].filter(Boolean).join("\n");
        if (body) {
          defaultSourceMsgIds.push(m.id);
        }
      } else if (m.role === "tool") {
        if (m.display === "answer") {
          const isPendingRef = Boolean(pendingToolCallId && m.toolCallId === pendingToolCallId);
          body = formatSafeAnswerMessage(m, isPendingRef);
        } else {
          continue;
        }
      } else if (m.role === "user") {
        if (m.display === "answer") {
          body = formatSafeAnswerMessage(m, Boolean(chat.pending));
        } else {
          body = stripVisibleText(m.content);
        }
      } else {
        continue;
      }

      if (!body) continue;
      allowedMsgIds.add(m.id);
      const truncated = body.length > MAX_TRANSCRIPT_MSG_CHARS ? body.slice(0, MAX_TRANSCRIPT_MSG_CHARS) + "..." : body;
      lines.push(`[msg:${m.id}] (${m.role}): ${truncated}`);
    }

    if (defaultSourceMsgIds.length === 0) {
      for (const id of allowedMsgIds) {
        defaultSourceMsgIds.push(id);
        if (defaultSourceMsgIds.length >= MAX_SOURCE_MSG_IDS) break;
      }
    }

    return {
      transcriptText: lines.join("\n\n"),
      allowedMsgIds,
      defaultSourceMsgIds: defaultSourceMsgIds.slice(0, MAX_SOURCE_MSG_IDS),
      sig: Array.from(allowedMsgIds).join(",")
    };
  }

  function buildCourseMetaForExtractor(chat) {
    const parts = [];
    let courseObj = null;
    try {
      if (window.CourseHub && typeof window.CourseHub.get === "function" && chat.courseId) {
        courseObj = window.CourseHub.get(chat.courseId);
      }
    } catch (_) {
      courseObj = null;
    }

    if (courseObj && courseObj.manifest) {
      const m = courseObj.manifest;
      const meta = m.meta || {};
      parts.push(`课程：${meta.code || chat.courseId} ${meta.titleZh || ""} (${meta.titleEn || ""})`.trim());
      if (m.overview && typeof m.overview.conventionsZh === "string" && m.overview.conventionsZh.trim()) {
        parts.push(`课程约定：${m.overview.conventionsZh.trim()}`);
      }
    } else if (chat.courseId) {
      parts.push(`课程 ID：${chat.courseId}`);
    }
    if (chat.goal) {
      parts.push(`会话目标：${cleanStr(chat.goal, 300)}`);
    }
    if (chat.summary) {
      parts.push(`前置摘要：${cleanStr(chat.summary, 1500)}`);
    }
    return parts.join("\n");
  }

  /* ------------------------------------------------------------------
   * Strict JSON Parsing & Malicious-Payload Hardening
   * ------------------------------------------------------------------ */

  function stripCodeFences(raw) {
    let s = String(raw || "").trim();
    const match = s.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
    if (match) s = match[1].trim();
    return s;
  }

  function scanUnsafeJsonKeys(val, depth) {
    if (depth > 10) {
      throw new Error("JSON 嵌套深度超过安全上限");
    }
    if (Array.isArray(val)) {
      for (let i = 0; i < val.length; i++) {
        scanUnsafeJsonKeys(val[i], depth + 1);
      }
      return;
    }
    if (val && typeof val === "object") {
      for (const k of Object.keys(val)) {
        if (FORBIDDEN_KEYS.has(k)) {
          throw new Error(`JSON 包含禁止的键名：${k}`);
        }
        scanUnsafeJsonKeys(val[k], depth + 1);
      }
    }
  }

  function parseJsonPayload(rawText) {
    if (typeof rawText !== "string") {
      throw new Error("模型未返回文本响应");
    }
    if (rawText.length > MAX_JSON_CHARS) {
      throw new Error(`返回 JSON 体积超过上限 (${MAX_JSON_CHARS} 字符)`);
    }
    const stripped = stripCodeFences(rawText);
    if (!stripped) {
      throw new Error("模型返回空内容，无法解析为 JSON");
    }
    // Detect explicit __proto__ literal in raw JSON before JSON.parse
    if (/"__proto__"\s*:|"constructor"\s*:|"prototype"\s*:/i.test(stripped)) {
      throw new Error("JSON 包含禁止的原型污染键");
    }
    let parsed;
    try {
      parsed = JSON.parse(stripped);
    } catch (_) {
      try {
        const llm = getLlm();
        parsed = llm.healJson(stripped);
      } catch (err) {
        throw new Error("模型输出不是合法 JSON：" + ((err && err.message) || "parse error"));
      }
    }
    if (!isPlainObject(parsed)) {
      throw new Error("JSON 根节点必须为对象");
    }
    scanUnsafeJsonKeys(parsed, 0);
    return parsed;
  }

  function pickBilingualText(obj, primaryKey, zhKey, enKey, maxLen) {
    if (own(obj, primaryKey) && obj[primaryKey] != null) {
      if (typeof obj[primaryKey] !== "string") {
        throw new Error(`字段 '${primaryKey}' 必须为字符串`);
      }
      return cleanStr(obj[primaryKey], maxLen);
    }
    const zh = own(obj, zhKey) && typeof obj[zhKey] === "string" ? cleanStr(obj[zhKey], maxLen) : "";
    const en = own(obj, enKey) && typeof obj[enKey] === "string" ? cleanStr(obj[enKey], maxLen) : "";
    if (zh && en && zh !== en) {
      return cleanStr(`${zh} (${en})`, maxLen);
    }
    return zh || en;
  }

  function pickReasoningText(obj) {
    if (own(obj, "reasoning") && obj.reasoning != null) {
      if (typeof obj.reasoning !== "string") {
        throw new Error("字段 'reasoning' 必须为字符串");
      }
      return cleanStr(obj.reasoning, MAX_REASONING_LEN);
    }
    const jZh = own(obj, "justificationZh") && typeof obj.justificationZh === "string" ? cleanStr(obj.justificationZh, MAX_REASONING_LEN) : "";
    const jEn = own(obj, "justificationEn") && typeof obj.justificationEn === "string" ? cleanStr(obj.justificationEn, MAX_REASONING_LEN) : "";
    const just = own(obj, "justification") && typeof obj.justification === "string" ? cleanStr(obj.justification, MAX_REASONING_LEN) : "";
    return [jZh, jEn, just].filter(Boolean).join("\n");
  }

  function parseAndValidateExtraction(rawText, sameCoursePropIds, allowedMsgIds, defaultSourceMsgIds) {
    const parsed = parseJsonPayload(rawText);
    const rawList = own(parsed, "candidates")
      ? parsed.candidates
      : own(parsed, "propositions")
      ? parsed.propositions
      : null;

    if (!Array.isArray(rawList)) {
      throw new Error("提取 JSON 缺少 candidates 或 propositions 数组");
    }
    if (rawList.length > MAX_CANDIDATES) {
      throw new Error(`提取候选命题数量 (${rawList.length}) 超过上限 (${MAX_CANDIDATES})`);
    }
    if (own(parsed, "chains") && parsed.chains !== undefined) {
      if (!Array.isArray(parsed.chains)) {
        throw new Error("提取 JSON 中 chains 必须为数组");
      }
      if (parsed.chains.length > MAX_CHAINS) {
        throw new Error(`提取推理链数量 (${parsed.chains.length}) 超过上限 (${MAX_CHAINS})`);
      }
    }

    const items = [];
    const seenTempIds = new Set();
    const byTempId = new Map();

    for (let i = 0; i < rawList.length; i++) {
      const raw = rawList[i];
      if (!isPlainObject(raw)) {
        throw new Error(`候选命题第 ${i} 项不是对象`);
      }

      let tempId;
      if (own(raw, "tempId") && raw.tempId !== undefined) {
        tempId = assertSafeId(raw.tempId, `candidates[${i}].tempId`);
      } else if (own(raw, "id") && raw.id !== undefined) {
        tempId = assertSafeId(raw.id, `candidates[${i}].id`);
      } else {
        tempId = `p_${i + 1}`;
      }

      if (seenTempIds.has(tempId)) {
        throw new Error(`提取结果存在重复的临时 ID：${tempId}`);
      }
      seenTempIds.add(tempId);

      const title = pickBilingualText(raw, "title", "titleZh", "titleEn", MAX_TITLE_LEN);
      if (!title) {
        throw new Error(`候选命题 '${tempId}' 缺少非空 title`);
      }

      const statement = pickBilingualText(raw, "statement", "statementZh", "statementEn", MAX_STATEMENT_LEN);
      if (!statement) {
        throw new Error(`候选命题 '${tempId}' 缺少非空 statement`);
      }

      const reasoning = pickReasoningText(raw);

      let rawPremises = [];
      if (own(raw, "premises") && raw.premises !== undefined) {
        if (!Array.isArray(raw.premises)) {
          throw new Error(`候选命题 '${tempId}' 的 premises 必须为数组`);
        }
        if (raw.premises.length > MAX_PREMISES) {
          throw new Error(`候选命题 '${tempId}' 的 premises 数量超过上限 (${MAX_PREMISES})`);
        }
        for (let j = 0; j < raw.premises.length; j++) {
          rawPremises.push(assertSafeId(raw.premises[j], `${tempId}.premises[${j}]`));
        }
      }

      const msgIds = [];
      const seenMsgIds = new Set();
      if (own(raw, "sourceMessageIds") && raw.sourceMessageIds !== undefined) {
        if (!Array.isArray(raw.sourceMessageIds)) {
          throw new Error(`候选命题 '${tempId}' 的 sourceMessageIds 必须为数组`);
        }
        for (const mid of raw.sourceMessageIds) {
          if (typeof mid !== "string") continue;
          const cleanMid = mid.trim();
          if (!cleanMid || !allowedMsgIds.has(cleanMid) || seenMsgIds.has(cleanMid)) continue;
          seenMsgIds.add(cleanMid);
          msgIds.push(cleanMid);
          if (msgIds.length >= MAX_SOURCE_MSG_IDS) break;
        }
      }

      const item = {
        id: genId("cand"),
        _tempId: tempId,
        title,
        statement,
        rawPremises,
        reasoning,
        sourceMessageIds: msgIds.length > 0 ? msgIds : defaultSourceMsgIds.slice()
      };
      items.push(item);
      byTempId.set(tempId, item);
    }

    // Merge optional `chains` array into conclusion candidates
    if (Array.isArray(parsed.chains)) {
      for (let i = 0; i < parsed.chains.length; i++) {
        const ch = parsed.chains[i];
        if (!isPlainObject(ch)) {
          throw new Error(`chains[${i}] 必须为对象`);
        }
        const concId = assertSafeId(ch.conclusion, `chains[${i}].conclusion`);
        const target = byTempId.get(concId);
        if (!target) {
          throw new Error(`chains[${i}] 的 conclusion 引用了未知临时 ID：${concId}`);
        }
        if (!Array.isArray(ch.premises)) {
          throw new Error(`chains[${i}].premises 必须为数组`);
        }
        if (ch.premises.length > MAX_PREMISES) {
          throw new Error(`chains[${i}].premises 数量超过上限 (${MAX_PREMISES})`);
        }
        for (let j = 0; j < ch.premises.length; j++) {
          target.rawPremises.push(assertSafeId(ch.premises[j], `chains[${i}].premises[${j}]`));
        }
        const chReason = pickReasoningText(ch);
        if (chReason) {
          target.reasoning = mergeReasoningChains(target.reasoning, chReason);
        }
      }
    }

    // Resolve tempId -> stable candidate ID and validate same-course proposition references
    const tempToCandId = new Map();
    for (const item of items) {
      tempToCandId.set(item._tempId, item.id);
    }

    for (const item of items) {
      const resolved = [];
      const seenPrem = new Set();
      if (item.rawPremises.length > MAX_PREMISES) {
        throw new Error(`候选命题 '${item._tempId}' 合并后 premises 超过上限 (${MAX_PREMISES})`);
      }
      for (const ref of item.rawPremises) {
        let targetId = null;
        if (tempToCandId.has(ref)) {
          targetId = tempToCandId.get(ref);
        } else if (sameCoursePropIds.has(ref)) {
          targetId = ref;
        } else {
          throw new Error(`候选命题「${item.title}」引用了未知或跨课程前提 ID：${ref}`);
        }
        if (targetId === item.id) {
          throw new Error(`候选命题「${item.title}」不能自引用为前提`);
        }
        if (!seenPrem.has(targetId)) {
          seenPrem.add(targetId);
          resolved.push(targetId);
        }
      }
      item.premises = resolved;
      delete item.rawPremises;
    }

    // Cycle check across extracted candidate batch
    const adj = new Map();
    for (const item of items) {
      adj.set(item.id, item.premises);
    }
    const visitState = new Map(); // 1 = visiting, 2 = visited
    function dfs(id) {
      const st = visitState.get(id);
      if (st === 1) return true;
      if (st === 2) return false;
      if (!adj.has(id)) return false; // existing same-course prop
      visitState.set(id, 1);
      for (const dep of adj.get(id)) {
        if (dfs(dep)) return true;
      }
      visitState.set(id, 2);
      return false;
    }
    for (const item of items) {
      if (dfs(item.id)) {
        throw new Error(`提取的候选命题存在循环依赖：${item.title}`);
      }
    }

    return items;
  }

  /* ------------------------------------------------------------------
   * Stage 1 & Stage 2 Prompt Builders
   * ------------------------------------------------------------------ */

  function buildStage1Messages(chat, transcriptText, sameCourseProps) {
    const store = getStore();
    const lang = getLangMode();
    const override = store.hasOverride("extractor") ? store.getPrompt("extractor") : null;
    const baseSystem = LH.prompts
      ? LH.prompts.composeSystem("extractor", { override, lang })
      : "You are a Knowledge Graph Extractor. Output strict JSON only.";

    const stage1System = [
      baseSystem,
      "",
      "PHASE 2 OUTPUT REQUIREMENTS (STRICT JSON ONLY):",
      "- Return a JSON object with `candidates` array (max 24 items). Each item:",
      '  { "tempId": "p1", "title": "...", "statement": "...", "premises": ["..."], "reasoning": "...", "sourceMessageIds": ["msg_..."] }',
      "- `premises` may reference `tempId`s in this batch OR exact existing proposition IDs from the SAME course provided below.",
      "- Do NOT output cycles or self-references in `premises`. Do NOT include mastery/held/edge ratings or hidden answer keys.",
      "- Cite only exact `[msg:...]` IDs present in the transcript for `sourceMessageIds`."
    ].join("\n");

    const userParts = [];
    const courseMeta = buildCourseMetaForExtractor(chat);
    if (courseMeta) userParts.push(`=== 课程与会话背景 ===\n${courseMeta}`);

    if (sameCourseProps.length > 0) {
      const refLines = sameCourseProps
        .slice(0, MAX_EXISTING_PROPS_IN_REVIEW)
        .map((p) => `- ${p.id}: ${cleanStr(p.title, 150)}`)
        .join("\n");
      userParts.push(`=== 同课程已有命题（仅供 premises 引用，切勿合并） ===\n${refLines}`);
    }

    userParts.push(`=== 已揭晓对话记录（已过滤未揭晓答案、思考过程与旁路问答） ===\n${transcriptText || "（无可用文本）"}`);

    return [
      { role: "system", content: stage1System },
      { role: "user", content: userParts.join("\n\n") }
    ];
  }

  function buildStage2Messages(courseId, candidates, sameCourseProps) {
    const sys = [
      "You are the Identity Reviewer for a course knowledge graph.",
      "Compare each newly extracted candidate proposition ONLY against the existing propositions from the SAME course.",
      "Rules:",
      "- Judge whether each candidate is mathematically/conceptually the SAME proposition as an existing proposition, or DIFFERENT.",
      "- Your judgment is advisory ONLY for a human review inbox (never auto-merge).",
      "- If SAME, set `decision: \"same\"` and `matchId` to the exact existing proposition ID from the list.",
      "- If DIFFERENT or uncertain, set `decision: \"different\"` and `matchId: null`.",
      "- Output STRICT JSON only (no markdown fences, no commentary):",
      '{ "reviews": [ { "candidateId": "...", "tempId": "...", "decision": "same|different", "matchId": null, "identityReason": "..." } ] }'
    ].join("\n");

    const payload = {
      courseId,
      existingPropositions: sameCourseProps.slice(0, MAX_EXISTING_PROPS_IN_REVIEW).map((p) => ({
        id: p.id,
        title: cleanStr(p.title, MAX_TITLE_LEN),
        statement: cleanStr(p.statement, 800),
        premises: Array.isArray(p.premises) ? p.premises : []
      })),
      candidates: candidates.map((c) => ({
        candidateId: c.id,
        tempId: c._tempId,
        title: c.title,
        statement: c.statement,
        premises: c.premises,
        reasoning: cleanStr(c.reasoning, 800)
      }))
    };

    return [
      { role: "system", content: sys },
      { role: "user", content: JSON.stringify(payload) }
    ];
  }

  function applyStage2Reviews(rawText, candidates, sameCoursePropIds) {
    const parsed = parseJsonPayload(rawText);
    const list = own(parsed, "reviews")
      ? parsed.reviews
      : own(parsed, "matches")
      ? parsed.matches
      : own(parsed, "results")
      ? parsed.results
      : own(parsed, "items")
      ? parsed.items
      : null;

    if (!Array.isArray(list)) {
      throw new Error("身份审核 JSON 缺少 reviews 数组");
    }

    const byCandId = new Map(candidates.map((c) => [c.id, c]));
    const byTempId = new Map(candidates.map((c) => [c._tempId, c]));

    for (let i = 0; i < list.length; i++) {
      const r = list[i];
      if (!isPlainObject(r)) continue;
      let target = null;
      if (typeof r.candidateId === "string" && byCandId.has(r.candidateId.trim())) {
        target = byCandId.get(r.candidateId.trim());
      } else if (typeof r.id === "string" && byCandId.has(r.id.trim())) {
        target = byCandId.get(r.id.trim());
      } else if (typeof r.tempId === "string" && byTempId.has(r.tempId.trim())) {
        target = byTempId.get(r.tempId.trim());
      } else if (typeof r.id === "string" && byTempId.has(r.id.trim())) {
        target = byTempId.get(r.id.trim());
      }
      if (!target) continue;

      const decision = typeof r.decision === "string" ? r.decision.trim().toLowerCase() : "";
      const rawMatch = typeof r.matchId === "string" ? r.matchId.trim() : "";
      const isSame = decision !== "different" && rawMatch && sameCoursePropIds.has(rawMatch);

      target.matchId = isSame ? rawMatch : null;
      target.identityReason =
        typeof r.identityReason === "string" ? cleanStr(r.identityReason, MAX_IDENTITY_REASON_LEN) : "";
    }
  }

  /* ------------------------------------------------------------------
   * Public API: extractChat
   * ------------------------------------------------------------------ */

  async function extractChat(chatId, opts) {
    const o = opts || {};
    const store = getStore();
    const llm = getLlm();

    if (!chatId || typeof chatId !== "string") {
      throw new Error("无效的 chatId");
    }
    if (activeExtractions.has(chatId)) {
      throw new Error("当前会话正在提取中，请勿重复触发");
    }

    const initialChat = store.getChat(chatId);
    const check = isChatExtractable(initialChat);
    if (!check.ok) {
      throw new Error(check.reason);
    }

    const ready = store.isReady("cheap");
    if (!ready.ok) {
      const errObj = { kind: "not_configured", message: ready.reason };
      emit({ type: "error", chatId, error: errObj });
      throw new Error(ready.reason);
    }

    const { transcriptText, allowedMsgIds, defaultSourceMsgIds, sig } = buildSafeTranscript(initialChat);
    if (!transcriptText) {
      throw new Error("会话中缺少可用于提取的已揭晓教学或练习内容");
    }

    const existingForChat = store.listCandidates({
      courseId: initialChat.courseId,
      chatId
    });
    const emptySig = JSON.stringify({ emptyExtraction: sig });
    if (!o.force && (initialChat.lastExtractedSig === emptySig || (existingForChat.length > 0 && initialChat.lastExtractedSig === sig))) {
      const activeExisting = existingForChat.filter((c) => c && c.status !== "discarded");
      return clone(activeExisting);
    }

    const token = ++tokenSeq;
    const controller = new AbortController();
    activeExtractions.set(chatId, { token, controller });
    emit({ type: "start", chatId });

    // Cancel extraction immediately if chat is deleted while LLM calls are in flight
    let unsubDeleteWatch = () => {};
    if (typeof store.subscribe === "function") {
      unsubDeleteWatch = store.subscribe((ev) => {
        if (ev && ev.topic === "chats" && (!ev.id || ev.id === chatId)) {
          if (!store.getChat(chatId)) {
            controller.abort();
          }
        }
      });
    }

    const initialCreatedAt = initialChat.createdAt;
    const initialCourseId = initialChat.courseId;

    function assertEntityAndTokenStillValid() {
      if (controller.signal.aborted) {
        throw new llm.LlmError("aborted", "提取已取消");
      }
      const entry = activeExtractions.get(chatId);
      if (!entry || entry.token !== token) {
        throw new Error("提取请求已过期，放弃写回");
      }
      const current = store.getChat(chatId);
      if (!current || current.createdAt !== initialCreatedAt || current.courseId !== initialCourseId) {
        throw new Error("会话已删除或已变更，放弃写回提取结果");
      }
      return current;
    }

    try {
      const sameCourseProps = store
        .listPropositions({ courseId: initialCourseId })
        .filter((p) => p && p.courseId === initialCourseId);
      const sameCoursePropIds = new Set(sameCourseProps.map((p) => p.id));

      const profile = store.getProfileForRole("cheap");
      const apiKey = store.getKey(profile.id);

      const extractionCalls = [];

      // Stage 1: Tool-less JSON extraction
      const stage1Res = await llm.chat({
        profile,
        apiKey,
        messages: buildStage1Messages(initialChat, transcriptText, sameCourseProps),
        tools: [],
        toolMode: "native",
        signal: controller.signal
      });
      extractionCalls.push(stage1Res.usage);

      assertEntityAndTokenStillValid();

      const parsedCandidates = parseAndValidateExtraction(
        stage1Res.content,
        sameCoursePropIds,
        allowedMsgIds,
        defaultSourceMsgIds
      );

      // Stage 2: Tool-less same-course identity review (only candidates + same-course props)
      if (parsedCandidates.length > 0 && sameCourseProps.length > 0) {
        const stage2Res = await llm.chat({
          profile,
          apiKey,
          messages: buildStage2Messages(initialCourseId, parsedCandidates, sameCourseProps),
          tools: [],
          toolMode: "native",
          signal: controller.signal
        });
        extractionCalls.push(stage2Res.usage);

        assertEntityAndTokenStillValid();
        applyStage2Reviews(stage2Res.content, parsedCandidates, sameCoursePropIds);
      }

      const freshChat = assertEntityAndTokenStillValid();
      const prevLastExtractedSig = freshChat.lastExtractedSig;

      // Deduplicate against already stored candidates for the same chat (for incremental runs)
      // Prefer confirmed > pending > discarded when resolving skipped IDs to avoid dangling premises
      const latestExisting = store.listCandidates({ courseId: initialCourseId, chatId });
      const statusRank = { confirmed: 3, pending: 2, discarded: 1 };
      const existingByKey = new Map();
      for (const c of latestExisting) {
        if (!c) continue;
        const key = `${cleanStr(c.title, MAX_TITLE_LEN)}||${cleanStr(c.statement, MAX_STATEMENT_LEN)}`;
        const rank = statusRank[c.status] || 0;
        const prev = existingByKey.get(key);
        if (prev) {
          if (rank < prev.rank) continue;
          if (rank === prev.rank && (c.updatedAt || 0) < (prev.candidate.updatedAt || 0)) continue;
        }
        let targetId = c.id;
        if (c.status === "confirmed") {
          const linkedId = c.confirmedPropositionId || c.matchId;
          const linkedProp = linkedId ? store.getProposition(linkedId) : null;
          if (linkedProp && linkedProp.courseId === initialCourseId) {
            targetId = linkedProp.id;
          }
        }
        existingByKey.set(key, { candidate: c, targetId, rank });
      }

      const now = Date.now();
      const idRemap = new Map();
      const keptItems = [];
      for (const item of parsedCandidates) {
        const key = `${item.title}||${item.statement}`;
        const hit = !o.force ? existingByKey.get(key) : null;
        if (hit) {
          idRemap.set(item.id, hit.targetId);
          continue;
        }
        keptItems.push(item);
      }

      const toSave = keptItems.map((item) => {
        const remappedPremises = [];
        const seenPrem = new Set();
        const rawPrems = Array.isArray(item.premises) ? item.premises : [];
        for (const pid of rawPrems) {
          const mapped = idRemap.get(pid) || pid;
          if (mapped === item.id) continue;
          if (!seenPrem.has(mapped)) {
            seenPrem.add(mapped);
            remappedPremises.push(mapped);
          }
        }
        return {
          ...matchCanonicalNode(initialCourseId, item),
          id: item.id,
          courseId: initialCourseId,
          chatId,
          title: item.title,
          statement: item.statement,
          premises: remappedPremises,
          reasoning: item.reasoning,
          sourceMessageIds: item.sourceMessageIds,
          matchId: item.matchId || null,
          identityReason: item.identityReason || "",
          status: "pending",
          createdAt: now,
          updatedAt: now
        };
      });

      // Record usage on chat BEFORE saving candidates; if saveChat rejects (deleted entity), do NOT write candidates
      const batchUsagePrompt = extractionCalls.reduce((sum, u) => sum + (u?.prompt || 0), 0);
      const batchUsageCompletion = extractionCalls.reduce((sum, u) => sum + (u?.completion || 0), 0);
      const batchUsageCalls = extractionCalls.length;
      usageTotals.prompt += batchUsagePrompt;
      usageTotals.completion += batchUsageCompletion;
      usageTotals.calls += batchUsageCalls;

      // Mutate the live cached chat object in-place (with CONFLICT retry & rollback) so concurrent askSide
      // holding the same chat reference does not fail with stale-object CONFLICT.
      for (let attempt = 0; attempt < 2; attempt++) {
        const targetChat = assertEntityAndTokenStillValid();
        const prevUsage = targetChat.usage ? clone(targetChat.usage) : undefined;
        const prevExtUsage = targetChat.extractionUsage ? clone(targetChat.extractionUsage) : undefined;
        const prevSig = targetChat.lastExtractedSig;

        targetChat.usage = extractionCalls.reduce((usage, call) => store.addModelUsage(usage, call), targetChat.usage);
        targetChat.extractionUsage = {
          prompt: ((targetChat.extractionUsage && targetChat.extractionUsage.prompt) || 0) + batchUsagePrompt,
          completion: ((targetChat.extractionUsage && targetChat.extractionUsage.completion) || 0) + batchUsageCompletion,
          calls: ((targetChat.extractionUsage && targetChat.extractionUsage.calls) || 0) + batchUsageCalls
        };
        targetChat.lastExtractedSig = parsedCandidates.length === 0 ? emptySig : sig;

        try {
          await store.saveChat(targetChat);
          break;
        } catch (chatSaveErr) {
          if (prevUsage === undefined) delete targetChat.usage;
          else targetChat.usage = prevUsage;
          if (prevExtUsage === undefined) delete targetChat.extractionUsage;
          else targetChat.extractionUsage = prevExtUsage;
          if (prevSig === undefined) delete targetChat.lastExtractedSig;
          else targetChat.lastExtractedSig = prevSig;

          if (attempt === 0 && chatSaveErr && chatSaveErr.code === "CONFLICT") {
            continue;
          }
          throw chatSaveErr;
        }
      }

      // Verify entity wasn't deleted concurrently during saveChat
      assertEntityAndTokenStillValid();

      // Atomic batch write with mid-loop delete/abort checks & rollback on failure
      const attemptedIds = [];
      const savedIds = new Set();
      try {
        for (const rec of toSave) {
          assertEntityAndTokenStillValid();
          attemptedIds.push(rec.id);
          await store.saveCandidate(rec);
          savedIds.add(rec.id);
          assertEntityAndTokenStillValid();
        }
      } catch (saveErr) {
        for (const sid of attemptedIds) {
          if (savedIds.has(sid) || store.getCandidate(sid)) {
            try {
              await store.deleteCandidate(sid);
            } catch (_) {
              /* best-effort rollback */
            }
          }
        }
        try {
          const curChat = store.getChat(chatId);
          if (curChat && curChat.createdAt === initialCreatedAt && curChat.lastExtractedSig === sig) {
            if (prevLastExtractedSig === undefined) delete curChat.lastExtractedSig;
            else curChat.lastExtractedSig = prevLastExtractedSig;
            await store.saveChat(curChat);
          }
        } catch (_) {
          /* ignore */
        }
        throw saveErr;
      }

      emit({ type: "updated", chatId });
      return clone(toSave);
    } catch (err) {
      const failure = controller.signal.aborted ? new llm.LlmError("aborted", "提取已取消") : err;
      const errObj = {
        kind: failure?.kind || "extraction_error",
        message: failure?.message || String(failure)
      };
      emit({ type: "error", chatId, error: errObj });
      throw failure;
    } finally {
      unsubDeleteWatch();
      const cur = activeExtractions.get(chatId);
      if (cur && cur.token === token) {
        activeExtractions.delete(chatId);
      }
      emit({ type: "end", chatId });
    }
  }

  /* ------------------------------------------------------------------
   * Public API: confirmCandidate & discardCandidate
   * ------------------------------------------------------------------ */

  function hasPropositionCycle(courseId, nodeId, newPremises) {
    const store = getStore();
    const props = store.listPropositions({ courseId }) || [];
    const adj = new Map();
    for (const p of props) {
      if (p && p.courseId === courseId) {
        adj.set(p.id, Array.isArray(p.premises) ? p.premises : []);
      }
    }
    adj.set(nodeId, newPremises);

    // Check if nodeId is reachable from any of its premises
    const visited = new Set();
    const stack = newPremises.slice();
    while (stack.length > 0) {
      const cur = stack.pop();
      if (cur === nodeId) return true;
      if (visited.has(cur)) continue;
      visited.add(cur);
      const nexts = adj.get(cur) || [];
      for (const n of nexts) {
        stack.push(n);
      }
    }
    return false;
  }

  async function confirmCandidate(id, patch) {
    const store = getStore();
    if (!id || typeof id !== "string") {
      throw new Error("无效的候选命题 ID");
    }
    return withCandidateLock(id, async () => {
      const cand = store.getCandidate(id);
      if (!cand) {
        throw new Error(`未找到候选命题：${id}`);
      }
      if (cand.status === "discarded") {
        throw new Error("已丢弃的候选命题不能确认");
      }

      // Idempotent re-confirmation
      if (cand.status === "confirmed") {
        const existingId = cand.confirmedPropositionId || cand.matchId;
        const existingProp = existingId ? store.getProposition(existingId) : null;
        if (!existingProp || existingProp.courseId !== cand.courseId) {
          throw new Error("已确认候选命题关联的目标命题缺失或跨课程");
        }
        return clone(existingProp);
      }

      const p = isPlainObject(patch) ? patch : {};

      // Explicit matchId required to merge; never auto-merge on model's advisory cand.matchId or matching title
      let targetProp = null;
      if (own(p, "matchId") && p.matchId !== null && p.matchId !== undefined && p.matchId !== "") {
        const targetId = assertSafeId(p.matchId, "patch.matchId");
        targetProp = store.getProposition(targetId);
        if (!targetProp) {
          throw new Error(`指定的合并目标命题不存在：${targetId}`);
        }
        if (targetProp.courseId !== cand.courseId) {
          throw new Error("禁止跨课程合并命题");
        }
      }

      let nextTitle;
      if (own(p, "title") && p.title !== undefined) {
        if (typeof p.title !== "string" || !p.title.trim()) {
          throw new Error("命题标题不能为空");
        }
        nextTitle = cleanStr(p.title, MAX_TITLE_LEN);
      } else {
        nextTitle = targetProp ? cleanStr(targetProp.title, MAX_TITLE_LEN) : cleanStr(cand.title, MAX_TITLE_LEN);
      }
      if (!nextTitle) {
        throw new Error("命题标题不能为空");
      }

      let nextStatement;
      if (own(p, "statement") && p.statement !== undefined) {
        if (typeof p.statement !== "string" || !p.statement.trim()) {
          throw new Error("命题陈述不能为空");
        }
        nextStatement = cleanStr(p.statement, MAX_STATEMENT_LEN);
      } else {
        nextStatement = targetProp
          ? cleanStr(targetProp.statement, MAX_STATEMENT_LEN)
          : cleanStr(cand.statement, MAX_STATEMENT_LEN);
      }
      if (!nextStatement) {
        throw new Error("命题陈述不能为空");
      }

      let incomingReasoning;
      if (own(p, "reasoning") && p.reasoning !== undefined) {
        if (typeof p.reasoning !== "string") {
          throw new Error("推理说明必须为字符串");
        }
        incomingReasoning = cleanStr(p.reasoning, MAX_REASONING_LEN);
      } else {
        incomingReasoning = cleanStr(cand.reasoning || "", MAX_REASONING_LEN);
      }

      const rawPremises = own(p, "premises") && p.premises !== undefined ? p.premises : cand.premises || [];
      if (!Array.isArray(rawPremises)) {
        throw new Error("premises 必须为数组");
      }
      if (rawPremises.length > MAX_PREMISES) {
        throw new Error(`premises 数量超过上限 (${MAX_PREMISES})`);
      }

      // Resolve premises strictly within the same course; candidate premises must already be confirmed
      const resolvedPremises = [];
      const seenPremises = new Set();
      for (let i = 0; i < rawPremises.length; i++) {
        const ref = assertSafeId(rawPremises[i], `premises[${i}]`);
        if (ref === cand.id) {
          throw new Error("命题不能将自身列为前提条件（自引用）");
        }
        let resolvedId = null;
        const existingProp = store.getProposition(ref);
        if (existingProp) {
          if (existingProp.courseId !== cand.courseId) {
            throw new Error(`禁止引用跨课程前提命题：${ref}`);
          }
          resolvedId = existingProp.id;
        } else {
          const premCand = store.getCandidate(ref);
          if (!premCand) {
            throw new Error(`未知前提命题 ID：${ref}`);
          }
          if (premCand.courseId !== cand.courseId) {
            throw new Error(`禁止引用跨课程前提候选：${ref}`);
          }
          if (premCand.status === "discarded") {
            throw new Error(`前置候选「${premCand.title}」已丢弃，无法作为前提`);
          }
          if (premCand.status !== "confirmed") {
            throw new Error(`前置候选「${premCand.title}」尚未确认，请按依赖顺序先确认前置命题`);
          }
          const linkedId = premCand.confirmedPropositionId || premCand.matchId;
          const linkedProp = linkedId ? store.getProposition(linkedId) : null;
          if (!linkedProp || linkedProp.courseId !== cand.courseId) {
            throw new Error(`前置候选「${premCand.title}」未关联有效的同课程已确认命题`);
          }
          resolvedId = linkedProp.id;
        }
        if (!seenPremises.has(resolvedId)) {
          seenPremises.add(resolvedId);
          resolvedPremises.push(resolvedId);
        }
      }

      // Derive deterministic proposition ID when creating a new proposition so retries cannot spawn duplicate orphans
      let resultPropId;
      let createdNewProp = false;
      let existingOrphan = null;
      const prevTargetProp = targetProp ? clone(targetProp) : null;

      if (targetProp) {
        resultPropId = targetProp.id;
      } else {
        const detId = deterministicPropId(cand.id);
        if (!rolledBackPropIds.has(detId)) {
          const existingDet = store.getProposition(detId);
          if (!existingDet) {
            resultPropId = detId;
            createdNewProp = true;
          } else if (
            existingDet.courseId === cand.courseId &&
            (!cand.chatId || (Array.isArray(existingDet.sourceChatIds) && existingDet.sourceChatIds.includes(cand.chatId))) &&
            !hasPropositionExternalRefs(store, detId, cand.id)
          ) {
            resultPropId = detId;
            existingOrphan = existingDet;
            createdNewProp = false;
          } else {
            resultPropId = genId("prop");
            createdNewProp = true;
          }
        } else {
          resultPropId = genId("prop");
          createdNewProp = true;
        }
      }

      const finalPremises = targetProp
        ? mergeUniqueStrings(targetProp.premises || [], resolvedPremises)
        : resolvedPremises;

      if (finalPremises.includes(resultPropId)) {
        throw new Error("命题不能将自身列为前提条件（自引用）");
      }
      if (hasPropositionCycle(cand.courseId, resultPropId, finalPremises)) {
        throw new Error("检测到前提依赖环，拒绝合并或确认");
      }

      const finalReasoning = targetProp
        ? mergeReasoningChains(targetProp.reasoning || "", incomingReasoning)
        : mergeReasoningChains("", incomingReasoning);

      const now = Date.now();
      // Strictly exclude personal mastery fields (held/edge/repair/confidence) from Proposition
      const canonical = matchCanonicalNode(cand.courseId, { title: nextTitle, statement: nextStatement }) ||
        (targetProp?.canonicalNodeId && { canonicalNodeId: targetProp.canonicalNodeId, canonicalRelation: targetProp.canonicalRelation });
      const propRecord = {
        ...canonical,
        id: resultPropId,
        courseId: cand.courseId,
        title: nextTitle,
        statement: nextStatement,
        premises: finalPremises,
        reasoning: finalReasoning,
        sourceChatIds: mergeUniqueStrings(
          targetProp ? targetProp.sourceChatIds : [],
          cand.chatId ? [cand.chatId] : []
        ),
        createdAt:
          targetProp && targetProp.createdAt
            ? targetProp.createdAt
            : existingOrphan && existingOrphan.createdAt
            ? existingOrphan.createdAt
            : now,
        updatedAt: now
      };
      if (targetProp && typeof targetProp.revision === "number") {
        propRecord.revision = targetProp.revision;
      } else if (existingOrphan && typeof existingOrphan.revision === "number") {
        propRecord.revision = existingOrphan.revision;
      }

      let savedProp;
      try {
        savedProp = await store.saveProposition(propRecord);
      } catch (propErr) {
        if (
          !targetProp &&
          !existingOrphan &&
          propErr &&
          (propErr.code === "TOMBSTONE" || /已删除|TOMBSTONE/i.test(propErr.message || ""))
        ) {
          rolledBackPropIds.add(propRecord.id);
          propRecord.id = genId("prop");
          resultPropId = propRecord.id;
          if (finalPremises.includes(resultPropId) || hasPropositionCycle(cand.courseId, resultPropId, finalPremises)) {
            throw propErr;
          }
          savedProp = await store.saveProposition(propRecord);
        } else {
          throw propErr;
        }
      }

      const updatedCand = {
        ...canonical,
        id: cand.id,
        courseId: cand.courseId,
        chatId: cand.chatId,
        title: own(p, "title") && p.title !== undefined ? nextTitle : cand.title,
        statement: own(p, "statement") && p.statement !== undefined ? nextStatement : cand.statement,
        premises: resolvedPremises,
        reasoning: incomingReasoning,
        sourceMessageIds: Array.isArray(cand.sourceMessageIds) ? cand.sourceMessageIds.slice() : [],
        matchId: propRecord.id,
        identityReason: cand.identityReason || "",
        confirmedPropositionId: propRecord.id,
        status: "confirmed",
        createdAt: cand.createdAt || now,
        updatedAt: now
      };
      if (typeof cand.revision === "number") {
        updatedCand.revision = cand.revision;
      }

      try {
        await store.saveCandidate(updatedCand);
      } catch (candSaveErr) {
        if (createdNewProp) {
          if (
            typeof store.deleteProposition === "function" &&
            !hasPropositionExternalRefs(store, propRecord.id, cand.id)
          ) {
            try {
              await store.deleteProposition(propRecord.id);
              rolledBackPropIds.add(propRecord.id);
            } catch (_) {
              /* best-effort rollback */
            }
          }
        } else if (targetProp && prevTargetProp) {
          try {
            const restoreRec = clone(prevTargetProp);
            if (savedProp && typeof savedProp.revision === "number") {
              restoreRec.revision = savedProp.revision;
            } else {
              const latestProp = store.getProposition(targetProp.id);
              if (latestProp && typeof latestProp.revision === "number") {
                restoreRec.revision = latestProp.revision;
              }
            }
            await store.saveProposition(restoreRec);
          } catch (_) {
            /* best-effort rollback */
          }
        }
        throw candSaveErr;
      }

      emit({ type: "updated", chatId: cand.chatId });
      return clone(savedProp || store.getProposition(propRecord.id) || propRecord);
    });
  }

  async function discardCandidate(id) {
    const store = getStore();
    if (!id || typeof id !== "string") {
      throw new Error("无效的候选命题 ID");
    }
    return withCandidateLock(id, async () => {
      const cand = store.getCandidate(id);
      if (!cand) {
        throw new Error(`未找到候选命题：${id}`);
      }
      if (cand.status === "confirmed") {
        throw new Error("已确认的候选命题不能丢弃");
      }
      if (cand.status === "discarded") {
        return clone(cand);
      }
      const updated = Object.assign({}, cand, {
        status: "discarded",
        updatedAt: Date.now()
      });
      await store.saveCandidate(updated);
      emit({ type: "updated", chatId: cand.chatId });
      return clone(updated);
    });
  }

  LH.knowledge = {
    simplifyChains,
    matchCanonicalNode,
    extractChat,
    confirmCandidate,
    discardCandidate,
    isRunning,
    subscribe,
    abort,
    getUsage
  };
})();

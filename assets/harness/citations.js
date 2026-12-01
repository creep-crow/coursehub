/* ============================================================================
 * LearnHarness for CourseHub — Course Citation Index, Verification & Jump
 * Pure ES2020 IIFE, zero dependencies, works over file:// and http://.
 * ========================================================================== */
(function () {
  "use strict";

  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.citations) return;

  const ESC_ATTR_MAP = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  function escAttr(s) {
    if (s == null) return "";
    return String(s).replace(/[&<>"']/g, (ch) => ESC_ATTR_MAP[ch]);
  }

  function cssAttrEscape(val) {
    const s = String(val == null ? "" : val);
    if (typeof CSS !== "undefined" && CSS && typeof CSS.escape === "function") {
      return CSS.escape(s);
    }
    return s.replace(/["\\\n\r]/g, (ch) => {
      if (ch === "\n") return "\\a ";
      if (ch === "\r") return "\\d ";
      return "\\" + ch;
    });
  }

  const KIND_MAP = {
    theorem: "theorem",
    theorems: "theorem",
    thm: "theorem",
    thms: "theorem",
    "定理": "theorem",
    lemma: "lemma",
    lemmas: "lemma",
    lem: "lemma",
    lems: "lemma",
    "引理": "lemma",
    proposition: "proposition",
    propositions: "proposition",
    prop: "proposition",
    props: "proposition",
    "命题": "proposition",
    corollary: "corollary",
    corollaries: "corollary",
    cor: "corollary",
    cors: "corollary",
    "推论": "corollary",
    definition: "definition",
    definitions: "definition",
    def: "definition",
    defs: "definition",
    "定义": "definition",
    example: "example",
    examples: "example",
    ex: "example",
    exs: "example",
    "例": "example",
    "例题": "example",
    remark: "remark",
    remarks: "remark",
    rem: "remark",
    rems: "remark",
    "注": "remark",
    "注记": "remark",
    algorithm: "algorithm",
    algorithms: "algorithm",
    alg: "algorithm",
    algs: "algorithm",
    "算法": "algorithm"
  };

  const FORMAL_NUMBERED_KINDS = new Set([
    "theorem",
    "lemma",
    "proposition",
    "corollary",
    "definition",
    "algorithm"
  ]);

  const PROTECTED_TAGS = new Set([
    "code",
    "pre",
    "a",
    "button",
    "script",
    "style",
    "textarea",
    "kbd",
    "samp",
    "svg"
  ]);

  const VOID_TAGS = new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr"
  ]);

  const KNOWN_COURSE_IDS = new Set(["j1ac", "c-lang", "mfc"]);
  const indexCache = new Map(); // courseId -> { sig, index }

  function invalidateCache(courseId) {
    if (courseId) indexCache.delete(String(courseId));
    else indexCache.clear();
  }

  function getCourseRecord(courseId) {
    if (!courseId || !window.CourseHub || typeof window.CourseHub.get !== "function") {
      return null;
    }
    return window.CourseHub.get(courseId) || null;
  }

  function getKnownCourseIds() {
    const ids = new Set(KNOWN_COURSE_IDS);
    if (window.CourseHub && typeof window.CourseHub.list === "function") {
      try {
        for (const r of window.CourseHub.list()) {
          if (r && r.id) ids.add(r.id);
        }
      } catch (_) {
        /* ignore */
      }
    }
    return ids;
  }

  function isCourseLoaded(rec) {
    if (!rec || !rec.data) return false;
    if (rec.loaded === true) return true;
    const chapters = (rec.manifest && Array.isArray(rec.manifest.chapters)) ? rec.manifest.chapters : [];
    if (chapters.length > 0) {
      let present = 0;
      for (const ch of chapters) {
        if (ch && ch.key && rec.data[ch.key]) present++;
      }
      return present >= chapters.length;
    }
    return Object.keys(rec.data).length > 0;
  }

  function computeDataSig(rec) {
    const d = rec.data || {};
    const keys = Object.keys(d);
    let itemCount = 0;
    for (const k of keys) {
      const v = d[k];
      if (!v || typeof v !== "object") continue;
      if (Array.isArray(v.sections)) itemCount += v.sections.length;
      if (Array.isArray(v.lectureExercises)) itemCount += v.lectureExercises.length;
      if (Array.isArray(v.practiceQuestions)) itemCount += v.practiceQuestions.length;
      if (Array.isArray(v.papers)) itemCount += v.papers.length;
      if (Array.isArray(v.nodes)) itemCount += v.nodes.length;
    }
    return `${Boolean(rec.loaded)}:${keys.length}:${itemCount}`;
  }

  function normalizeKind(rawKind) {
    if (!rawKind) return "";
    const k = String(rawKind).trim().toLowerCase();
    return KIND_MAP[k] || "";
  }

  function expandRange(firstNum, secondNum) {
    const m1 = String(firstNum).match(/^(\d+)\.(\d+)$/);
    const m2 = String(secondNum).match(/^(\d+)\.(\d+)$/);
    if (!m1 || !m2 || m1[1] !== m2[1]) return [];
    const start = Number(m1[2]);
    const end = Number(m2[2]);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start || end - start > 25) {
      return [];
    }
    const out = [];
    for (let k = start; k <= end; k++) {
      out.push(`${m1[1]}.${k}`);
    }
    return out;
  }

  function extractNumberedEntries(text, allowListsAndRanges) {
    if (!text) return [];
    const s = String(text);
    const results = [];

    const headRe =
      /(?:\b(Theorem|Theorems|Thm|Thms|Lemma|Lemmas|Lem|Lems|Proposition|Propositions|Prop|Props|Corollary|Corollaries|Cor|Cors|Definition|Definitions|Def|Defs|Example|Examples|Ex|Exs|Remark|Remarks|Rem|Rems|Algorithm|Algorithms|Alg|Algs)\b\.?|(定理|引理|命题|推论|定义|例题?|注记?|算法))\s*(\d+\.\d+[a-z]?)/gi;

    let m;
    while ((m = headRe.exec(s)) !== null) {
      const rawKind = m[1] || m[2];
      const kind = normalizeKind(rawKind);
      const firstNum = m[3];
      if (!kind || !firstNum) continue;
      results.push({ kind, num: firstNum });

      if (allowListsAndRanges) {
        let cursor = headRe.lastIndex;
        let prevNum = firstNum;
        while (cursor < s.length) {
          const rest = s.slice(cursor);
          const contMatch = rest.match(
            /^(?:\s*(?:,|、|&amp;|&|\/|and|与|及)\s*|\s*([–—~-])\s*)(\d+\.\d+[a-z]?)/i
          );
          if (!contMatch) break;
          const isRange = Boolean(contMatch[1]);
          const nextNum = contMatch[2];
          if (isRange) {
            const expanded = expandRange(prevNum, nextNum);
            if (expanded.length) {
              for (const n of expanded) results.push({ kind, num: n });
            } else {
              results.push({ kind, num: nextNum });
            }
          } else {
            results.push({ kind, num: nextNum });
          }
          prevNum = nextNum;
          cursor += contMatch[0].length;
        }
      }
    }
    return results;
  }

  function buildCourseIndex(courseId) {
    const rec = getCourseRecord(courseId);
    if (!isCourseLoaded(rec)) return null;

    const sig = computeDataSig(rec);
    const cached = indexCache.get(courseId);
    if (cached && cached.sig === sig) {
      return cached.index;
    }

    const byId = new Map();
    const byNumbered = new Map(); // `${kind}:${num}` -> { priority, entry }
    const byNumOnly = new Map();  // `${num}` -> { priority, entry }
    let hasFormalNumbered = false;

    function registerNumbered(kind, num, priority, entry) {
      if (!kind || !num || !entry) return;
      if (FORMAL_NUMBERED_KINDS.has(kind)) {
        hasFormalNumbered = true;
      }
      const key = `${kind}:${num.toLowerCase()}`;
      const prev = byNumbered.get(key);
      if (!prev || priority < prev.priority) {
        byNumbered.set(key, { priority, entry });
      }
      const numKey = num.toLowerCase();
      const prevNum = byNumOnly.get(numKey);
      if (!prevNum || priority < prevNum.priority) {
        byNumOnly.set(numKey, { priority, entry });
      }
    }

    function chapterMatchesNum(chKey, num) {
      const chMatch = String(chKey || "").match(/(\d+)/);
      const numMatch = String(num || "").match(/^(\d+)\./);
      return Boolean(chMatch && numMatch && Number(chMatch[1]) === Number(numMatch[1]));
    }

    const data = rec.data || {};
    const manifestChapters =
      (rec.manifest && Array.isArray(rec.manifest.chapters) && rec.manifest.chapters.map((c) => c.key)) || [];
    const seenKeys = new Set();
    const chKeys = [];
    for (const k of manifestChapters) {
      if (k && data[k] && !seenKeys.has(k)) {
        seenKeys.add(k);
        chKeys.push(k);
      }
    }
    for (const k of Object.keys(data)) {
      if (seenKeys.has(k) || k === "pastExams" || k === "graph") continue;
      const ch = data[k];
      if (ch && typeof ch === "object" && (ch.sections || ch.lectureExercises || ch.practiceQuestions)) {
        seenKeys.add(k);
        chKeys.push(k);
      }
    }

    const fpFn =
      window.CourseHub && typeof window.CourseHub.fingerprint === "function"
        ? window.CourseHub.fingerprint
        : null;

    for (const chKey of chKeys) {
      const ch = data[chKey];
      if (!ch) continue;

      // 1. Concepts
      for (const sec of ch.sections || []) {
        if (!sec) continue;
        for (const c of sec.concepts || []) {
          if (!c) continue;
          const fp = fpFn ? fpFn(`${c.type || ""}|${c.labelEn || ""}`) : "";
          const id = fp ? `${courseId}:${chKey}:${fp}` : "";
          const label = c.labelZh || c.labelEn || id;
          const target = {
            kind: "concept",
            courseId,
            chapterKey: chKey,
            sectionId: sec.id || "",
            id,
            tab: "concepts",
            label
          };
          const entry = { kind: "concept", target, label };
          if (id) {
            byId.set(id, entry);
          }

          for (const field of [c.labelEn, c.labelZh]) {
            for (const item of extractNumberedEntries(field, true)) {
              const prio = chapterMatchesNum(chKey, item.num) ? 0 : 1;
              registerNumbered(item.kind, item.num, prio, entry);
            }
          }
          for (const field of [c.contentEn, c.contentZh]) {
            for (const item of extractNumberedEntries(field, false)) {
              const prio = chapterMatchesNum(chKey, item.num) ? 3 : 4;
              registerNumbered(item.kind, item.num, prio, entry);
            }
          }
        }
      }

      // 2. Lecture exercises
      for (const ex of ch.lectureExercises || []) {
        if (!ex || !ex.id) continue;
        const label = ex.sourceZh || ex.sourceEn || ex.titleZh || ex.titleEn || ex.id;
        const target = {
          kind: "lecture",
          courseId,
          chapterKey: chKey,
          id: ex.id,
          domId: "card-" + ex.id,
          tab: "exercises",
          label
        };
        const entry = { kind: "lecture", target, label };
        byId.set(ex.id, entry);
        if (!ex.id.startsWith(courseId + "-")) {
          byId.set(`${courseId}-${ex.id}`, entry);
        }

        for (const field of [ex.sourceEn, ex.sourceZh]) {
          for (const item of extractNumberedEntries(field, true)) {
            const prio = chapterMatchesNum(chKey, item.num) ? 1.5 : 2;
            registerNumbered(item.kind, item.num, prio, entry);
          }
        }
      }

      // 3. Practice questions
      for (const q of ch.practiceQuestions || []) {
        if (!q || !q.id) continue;
        const targetChapter = q.chapterId || chKey;
        const label = q.sourceTagZh || q.sourceTagEn || q.titleZh || q.titleEn || q.id;
        const target = {
          kind: "practice",
          courseId,
          chapterKey: targetChapter,
          id: q.id,
          domId: "card-" + q.id,
          tab: "practice",
          label
        };
        const entry = { kind: "practice", target, label };
        byId.set(q.id, entry);
        if (!q.id.startsWith(courseId + "-")) {
          byId.set(`${courseId}-${q.id}`, entry);
        }
      }
    }

    // 4. Past exams
    const pe = data.pastExams;
    if (pe && Array.isArray(pe.papers)) {
      pe.papers.forEach((paper, paperIndex) => {
        if (!paper) return;
        for (const q of paper.questions || []) {
          if (!q || !q.qNum) continue;
          const id = `${courseId}:exam:${paper.year}:${q.qNum}`;
          const label = `${paper.year} · ${q.qNum}`;
          const target = {
            kind: "pastExam",
            courseId,
            year: paper.year,
            paperIndex,
            qNum: q.qNum,
            id,
            view: "past-exams",
            label
          };
          byId.set(id, { kind: "pastExam", target, label });
        }
      });
    }

    // 5. Graph node refs
    const graph = data.graph;
    if (graph && Array.isArray(graph.nodes)) {
      for (const gn of graph.nodes) {
        if (!gn) continue;
        const conceptEntry = gn.id ? byId.get(gn.id) : null;
        const chKey = gn.chapter || gn.chapterKey || "";
        const fallbackTarget = {
          kind: "concept",
          courseId,
          chapterKey: chKey,
          sectionId: gn.sectionId || "",
          id: gn.id || "",
          tab: "concepts",
          label: gn.labelZh || gn.labelEn || gn.id || ""
        };
        const entry = conceptEntry || {
          kind: "concept",
          target: fallbackTarget,
          label: fallbackTarget.label
        };
        if (gn.ref) {
          for (const item of extractNumberedEntries(gn.ref, true)) {
            const prio = chapterMatchesNum(chKey, item.num) ? 0.5 : 1.2;
            registerNumbered(item.kind, item.num, prio, entry);
          }
        }
      }
    }

    const examIds = [];
    let maxExamIdLen = 0;
    for (const [id, entry] of byId.entries()) {
      if (entry && entry.kind === "pastExam") {
        examIds.push(id);
        if (id.length > maxExamIdLen) maxExamIdLen = id.length;
      }
    }
    examIds.sort((a, b) => b.length - a.length);

    const index = {
      courseId,
      byId,
      byNumbered,
      byNumOnly,
      examIds,
      maxExamIdLen,
      hasNumberedItems: hasFormalNumbered
    };
    indexCache.set(courseId, { sig, index });
    return index;
  }

  function inferCourseId(defaultCourseId, rawRef) {
    const s = String(rawRef || "").trim();
    if (!s) return defaultCourseId || "";
    const known = getKnownCourseIds();

    const colonIdx = s.indexOf(":");
    if (colonIdx > 0) {
      const prefix = s.slice(0, colonIdx);
      if (known.has(prefix) || getCourseRecord(prefix)) {
        return prefix;
      }
    }
    for (const cid of known) {
      if (s.startsWith(cid + "-")) return cid;
    }
    if (/^c-ch\d+-ex\d+/i.test(s)) return "c-lang";
    return defaultCourseId || "";
  }

  const EXPLICIT_ID_RE =
    /^(?:(?:[a-z0-9-]+):(?:exam:.+|[a-z0-9_-]+:[0-9a-f]{8})|(?:[a-z0-9-]+)-ch\d+-(?:q|ex|lec)\d+[a-z]?|c-ch\d+-ex\d+[a-z]?|mfc-lec-\d+-\d+[a-z]?|lec-\d+-\d+[a-z]?|q-ch\d+-[a-z0-9-]+|ch\d+-(?:ex|q)\d+[a-z]?)$/i;

  const NUMBERED_SINGLE_RE =
    /^(?:(Theorem|Thm|Lemma|Lem|Proposition|Prop|Corollary|Cor|Definition|Def|Example|Ex|Remark|Rem|Algorithm|Alg)\.?\s+|(定理|引理|命题|推论|定义|例题?|注记?|算法)\s*)(\d+\.\d+[a-z]?)$/i;

  function validateRef(courseId, rawRef) {
    if (typeof rawRef !== "string") return { status: "plain" };
    const ref = rawRef.trim();
    if (!ref) return { status: "plain" };

    const targetCourseId = inferCourseId(courseId, ref);
    const index = targetCourseId ? buildCourseIndex(targetCourseId) : null;

    if (!index) {
      if (EXPLICIT_ID_RE.test(ref) || NUMBERED_SINGLE_RE.test(ref)) {
        return { status: "unloaded" };
      }
      return { status: "plain" };
    }

    const directHit = index.byId.get(ref);
    if (directHit) {
      return {
        status: "verified",
        kind: directHit.kind,
        target: directHit.target,
        label: directHit.label
      };
    }

    if (EXPLICIT_ID_RE.test(ref)) {
      return { status: "unverified" };
    }

    const numMatch = ref.match(NUMBERED_SINGLE_RE);
    if (numMatch) {
      if (!index.hasNumberedItems) {
        return { status: "plain" };
      }
      const kind = normalizeKind(numMatch[1] || numMatch[2]);
      const num = numMatch[3].toLowerCase();
      const hit =
        (kind && index.byNumbered.get(`${kind}:${num}`)) || index.byNumOnly.get(num);
      if (hit) {
        return {
          status: "verified",
          kind: hit.entry.kind === "concept" || hit.entry.kind === "lecture" ? hit.entry.kind : "numbered",
          target: hit.entry.target,
          label: hit.entry.label
        };
      }
      return { status: "unverified" };
    }

    return { status: "plain" };
  }

  /* ------------------------------------------------------------------ HTML & Math Safe Scanner */

  function isEscapedAt(text, idx) {
    let bs = 0;
    let k = idx - 1;
    while (k >= 0 && text[k] === "\\") {
      bs++;
      k--;
    }
    return bs % 2 === 1;
  }

  function splitMathSegments(text) {
    const n = text.length;
    const segments = [];
    let buf = "";
    let i = 0;

    function flushProse() {
      if (buf) {
        segments.push({ isMath: false, text: buf });
        buf = "";
      }
    }

    while (i < n) {
      // \[ ... \]
      if (text[i] === "\\" && text[i + 1] === "[" && !isEscapedAt(text, i)) {
        let j = i + 2;
        let found = -1;
        while (j < n - 1) {
          if (text[j] === "\\" && text[j + 1] === "]" && !isEscapedAt(text, j)) {
            found = j;
            break;
          }
          j++;
        }
        if (found !== -1) {
          flushProse();
          segments.push({ isMath: true, text: text.slice(i, found + 2) });
          i = found + 2;
          continue;
        }
      }

      // \( ... \)
      if (text[i] === "\\" && text[i + 1] === "(" && !isEscapedAt(text, i)) {
        let j = i + 2;
        let found = -1;
        while (j < n - 1) {
          if (text[j] === "\\" && text[j + 1] === ")" && !isEscapedAt(text, j)) {
            found = j;
            break;
          }
          j++;
        }
        if (found !== -1) {
          flushProse();
          segments.push({ isMath: true, text: text.slice(i, found + 2) });
          i = found + 2;
          continue;
        }
      }

      // $$ ... $$
      if (text[i] === "$" && text[i + 1] === "$" && !isEscapedAt(text, i)) {
        let j = i + 2;
        let found = -1;
        while (j < n - 1) {
          if (text[j] === "$" && text[j + 1] === "$" && !isEscapedAt(text, j)) {
            found = j;
            break;
          }
          j++;
        }
        if (found !== -1 && found > i + 2) {
          flushProse();
          segments.push({ isMath: true, text: text.slice(i, found + 2) });
          i = found + 2;
          continue;
        }
        buf += "$$";
        i += 2;
        continue;
      }

      // $ ... $
      if (text[i] === "$" && text[i + 1] !== "$" && !isEscapedAt(text, i)) {
        const nextCh = text[i + 1];
        const isCurrencyLike = /^\d+(?:[.,]\d+)?(?=[.,;:!?]?\s+[A-Za-z一-鿿])/.test(text.slice(i + 1));
        if (nextCh && !/\s/.test(nextCh) && !isCurrencyLike) {
          let j = i + 1;
          let found = -1;
          while (j < n) {
            if (text[j] === "\n" && text[j + 1] === "\n") {
              break;
            }
            if (text[j] === "$" && !isEscapedAt(text, j)) {
              if (text[j + 1] === "$") {
                break;
              }
              const prevCh = text[j - 1];
              const afterCh = text[j + 1];
              if (prevCh && !/\s/.test(prevCh) && (!afterCh || !/[0-9]/.test(afterCh))) {
                found = j;
                break;
              }
              break;
            }
            j++;
          }
          if (found !== -1) {
            flushProse();
            segments.push({ isMath: true, text: text.slice(i, found + 1) });
            i = found + 1;
            continue;
          }
        }
      }

      buf += text[i];
      i++;
    }
    flushProse();
    return segments;
  }

  const DECODE_ENTITY_RE = /^&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|ndash|mdash|nbsp);/i;
  const NAMED_DECODE_MAP = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    ndash: "–",
    mdash: "—",
    nbsp: " "
  };

  function decodeHtmlEntitiesWithMap(raw) {
    let decoded = "";
    const rawEndMap = [0];
    let k = 0;
    while (k < raw.length) {
      if (raw[k] === "&") {
        const em = raw.slice(k).match(DECODE_ENTITY_RE);
        if (em) {
          let ch = "";
          if (em[1][0] === "#") {
            const isHex = em[1][1] === "x" || em[1][1] === "X";
            const code = parseInt(isHex ? em[1].slice(2) : em[1].slice(1), isHex ? 16 : 10);
            if (Number.isFinite(code) && code > 0 && code <= 0x10ffff) {
              try {
                ch = String.fromCodePoint(code);
              } catch (_) {
                ch = "";
              }
            }
          } else {
            ch = NAMED_DECODE_MAP[em[1].toLowerCase()] || "";
          }
          if (ch) {
            const endOff = k + em[0].length;
            for (let u = 0; u < ch.length; u++) {
              decoded += ch[u];
              rawEndMap.push(endOff);
            }
            k = endOff;
            continue;
          }
        }
      }
      decoded += raw[k];
      k++;
      rawEndMap.push(k);
    }
    return { decoded, rawEndMap };
  }

  function escapeRegex(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function getProseCiteRe(courseId) {
    const known = getKnownCourseIds();
    if (courseId) known.add(String(courseId));
    const cidAlt = Array.from(known)
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)
      .map(escapeRegex)
      .join("|");
    const strictCidAlt = cidAlt || "[a-z0-9-]+";
    return new RegExp(
      `([a-z0-9-]+:exam:)|((?:${strictCidAlt}):[a-z0-9_-]+:[0-9a-f]{8}|(?:${strictCidAlt})-ch\\d+-(?:q|ex|lec)\\d+[a-z]?|c-ch\\d+-ex\\d+[a-z]?|mfc-lec-\\d+-\\d+[a-z]?|lec-\\d+-\\d+[a-z]?|q-ch\\d+-[a-z0-9-]+|ch\\d+-(?:ex|q)\\d+[a-z]?)|((?:Theorem|Thm\\.?|Lemma|Lem\\.?|Proposition|Prop\\.?|Corollary|Cor\\.?|Definition|Def\\.?|Algorithm|Alg\\.?)\\s+\\d+\\.\\d+[a-z]?)|((?:定理|引理|命题|推论|定义|算法)\\s*\\d+\\.\\d+[a-z]?)`,
      "g"
    );
  }

  function hasValidCiteBoundaries(text, start, end, checkPrev) {
    const prev = start > 0 ? text[start - 1] : "";
    const next = end < text.length ? text[end] : "";
    const nextAfter = end + 1 < text.length ? text[end + 1] : "";
    if (checkPrev && prev && /[A-Za-z0-9_]/.test(prev)) {
      return false;
    }
    if (next && (/[A-Za-z0-9_]/.test(next) || (next === "." && /\d/.test(nextAfter)))) {
      return false;
    }
    return true;
  }

  function annotateProseSegment(text, courseId) {
    if (!text) return "";
    const out = [];
    let lastIdx = 0;
    const re = getProseCiteRe(courseId);
    const knownIds = getKnownCourseIds();
    let m;

    while ((m = re.exec(text)) !== null) {
      const start = m.index;

      // Special handling for <courseId>:exam: (P1-1: exam IDs with spaces, parentheses, &, etc.)
      if (m[1]) {
        const prefix = m[1];
        const cid = prefix.slice(0, -6);
        const prev = start > 0 ? text[start - 1] : "";
        if (prev && /[A-Za-z0-9_]/.test(prev)) {
          continue;
        }
        if (cid !== courseId && !knownIds.has(cid) && !getCourseRecord(cid)) {
          continue;
        }

        const idxObj = buildCourseIndex(cid);
        if (!idxObj) {
          const fb = text.slice(start).match(/^[a-z0-9-]+:exam:[^\s<>(),;!?。，；：！？]+/i);
          if (fb) {
            const trimmedLen = fb[0].replace(/[.:]+$/, "").length;
            if (trimmedLen > prefix.length) {
              re.lastIndex = start + trimmedLen;
            }
          }
          continue;
        }

        let matchedExamId = null;
        let matchedEnd = -1;
        if (idxObj.examIds && idxObj.examIds.length > 0) {
          const maxRawLen = Math.min(text.length - start, idxObj.maxExamIdLen * 6 + 32);
          const { decoded, rawEndMap } = decodeHtmlEntitiesWithMap(text.slice(start, start + maxRawLen));
          for (const examId of idxObj.examIds) {
            if (!decoded.startsWith(examId)) continue;
            const rawLen = rawEndMap[examId.length];
            const candEnd = start + rawLen;
            if (hasValidCiteBoundaries(text, start, candEnd, false)) {
              matchedExamId = examId;
              matchedEnd = candEnd;
              break;
            }
          }
        }

        if (matchedExamId) {
          const rawToken = text.slice(start, matchedEnd);
          const entry = idxObj.byId.get(matchedExamId);
          const targetJson = escAttr(JSON.stringify((entry && entry.target) || {}));
          const tip = escAttr(`已核实课程来源：${(entry && entry.label) || matchedExamId}（点击跳转）`);
          out.push(text.slice(lastIdx, start));
          out.push(
            `<button type="button" class="lh-cite lh-cite-ok" data-lh-action="jump-cite" data-lh-cite="${targetJson}" title="${tip}"><span class="lh-cite-icon" aria-hidden="true">↗</span><span>${rawToken}</span></button>`
          );
          lastIdx = matchedEnd;
          re.lastIndex = matchedEnd;
          continue;
        }

        const fbMatch = text.slice(start).match(/^[a-z0-9-]+:exam:[^\s<>(),;!?。，；：！？]+/i);
        if (!fbMatch) continue;
        const fbToken = fbMatch[0].replace(/[.:]+$/, "");
        if (fbToken.length <= prefix.length) continue;
        const fbEnd = start + fbToken.length;
        if (!hasValidCiteBoundaries(text, start, fbEnd, false)) {
          re.lastIndex = fbEnd;
          continue;
        }
        const fbRes = validateRef(courseId, fbToken);
        if (fbRes.status === "plain" || fbRes.status === "unloaded") {
          re.lastIndex = fbEnd;
          continue;
        }
        out.push(text.slice(lastIdx, start));
        out.push(
          `<span class="lh-cite lh-cite-unverified" title="当前课程数据中未找到该编号，请谨慎核对"><span>${fbToken}</span><em class="lh-unverified-badge">未核实</em></span>`
        );
        lastIdx = fbEnd;
        re.lastIndex = fbEnd;
        continue;
      }

      const token = m[0];
      const end = start + token.length;
      const isId = Boolean(m[2]);
      const isEnNum = Boolean(m[3]);

      if (!hasValidCiteBoundaries(text, start, end, isId || isEnNum)) {
        continue;
      }

      const res = validateRef(courseId, token);
      if (res.status === "plain" || res.status === "unloaded") {
        continue;
      }

      out.push(text.slice(lastIdx, start));
      if (res.status === "verified") {
        const targetJson = escAttr(JSON.stringify(res.target || {}));
        const tip = escAttr(`已核实课程来源：${res.label || token}（点击跳转）`);
        out.push(
          `<button type="button" class="lh-cite lh-cite-ok" data-lh-action="jump-cite" data-lh-cite="${targetJson}" title="${tip}"><span class="lh-cite-icon" aria-hidden="true">↗</span><span>${token}</span></button>`
        );
      } else {
        out.push(
          `<span class="lh-cite lh-cite-unverified" title="当前课程数据中未找到该编号，请谨慎核对"><span>${token}</span><em class="lh-unverified-badge">未核实</em></span>`
        );
      }
      lastIdx = end;
    }

    if (lastIdx === 0) return text;
    out.push(text.slice(lastIdx));
    return out.join("");
  }

  function findNextTagOrCommentPos(html, fromIdx) {
    const n = html.length;
    let searchFrom = fromIdx;
    while (searchFrom < n) {
      const pos = html.indexOf("<", searchFrom);
      if (pos === -1) return n;
      if (html.startsWith("<!--", pos)) return pos;
      if (pos + 1 < n && /[A-Za-z!/]/.test(html[pos + 1])) return pos;
      searchFrom = pos + 1;
    }
    return n;
  }

  function annotateHtml(safeHtml, courseId) {
    if (typeof safeHtml !== "string" || !safeHtml) return "";
    const n = safeHtml.length;
    const depths = Object.create(null);
    let protectedCount = 0;
    const out = [];
    let i = 0;

    while (i < n) {
      if (safeHtml.startsWith("<!--", i)) {
        const commentEnd = safeHtml.indexOf("-->", i + 4);
        if (commentEnd === -1) {
          out.push(safeHtml.slice(i));
          break;
        }
        out.push(safeHtml.slice(i, commentEnd + 3));
        i = commentEnd + 3;
        continue;
      }

      if (safeHtml[i] === "<" && i + 1 < n && /[A-Za-z!/]/.test(safeHtml[i + 1])) {
        let j = i + 1;
        let quote = "";
        while (j < n) {
          const ch = safeHtml[j];
          if (quote) {
            if (ch === quote) quote = "";
          } else {
            if (ch === '"' || ch === "'") quote = ch;
            else if (ch === ">") break;
          }
          j++;
        }
        if (j >= n) {
          out.push(safeHtml.slice(i));
          break;
        }
        const tag = safeHtml.slice(i, j + 1);
        out.push(tag);

        const closeMatch = tag.match(/^<\/([A-Za-z][A-Za-z0-9-]*)\s*>$/);
        if (closeMatch) {
          const name = closeMatch[1].toLowerCase();
          if (PROTECTED_TAGS.has(name) && depths[name] > 0) {
            depths[name]--;
            protectedCount--;
          }
        } else {
          const openMatch = tag.match(/^<([A-Za-z][A-Za-z0-9-]*)(?=[\s/>])/);
          if (openMatch) {
            const name = openMatch[1].toLowerCase();
            const selfClose = /\/\s*>$/.test(tag) || VOID_TAGS.has(name);
            if (!selfClose && PROTECTED_TAGS.has(name)) {
              depths[name] = (depths[name] || 0) + 1;
              protectedCount++;
            }
          }
        }
        i = j + 1;
        continue;
      }

      const nextTag = findNextTagOrCommentPos(safeHtml, safeHtml[i] === "<" ? i + 1 : i);
      const textChunk = safeHtml.slice(i, nextTag);

      if (protectedCount > 0) {
        out.push(textChunk);
      } else {
        const segs = splitMathSegments(textChunk);
        for (const seg of segs) {
          if (seg.isMath) {
            out.push(seg.text);
          } else {
            out.push(annotateProseSegment(seg.text, courseId));
          }
        }
      }
      i = nextTag;
    }

    return out.join("");
  }

  /* ------------------------------------------------------------------ Navigation & Flash */

  function tick(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms || 0));
  }

  function findCardElement(target) {
    if (typeof document === "undefined" || !target) return null;
    const ids = [];
    if (target.domId) ids.push(target.domId);
    if (target.id) ids.push("card-" + target.id);
    for (const domId of ids) {
      const el = document.getElementById(domId);
      if (el) return el;
    }
    if (target.id) {
      const wanted = String(target.id);
      const btns = document.querySelectorAll(
        `[data-lh-card-id="${cssAttrEscape(wanted)}"], [data-card-id="${cssAttrEscape(wanted)}"]`
      );
      for (const btn of btns) {
        const card = btn.closest ? btn.closest(".concept-card, .question-card") : null;
        return card || btn.parentElement || btn;
      }
    }
    if (target.sectionId) {
      const sec = document.getElementById("sec-" + target.sectionId);
      if (sec) return sec;
    }
    return null;
  }

  async function navigateToTarget(target) {
    if (!target || !target.courseId) return false;
    const APP = window.APP;
    const Hub = window.CourseHub;
    const courseId = String(target.courseId);
    const destView =
      target.kind === "pastExam"
        ? "past-exams"
        : target.view || target.chapterKey || "overview";
    const destTab = target.kind === "pastExam" ? null : target.tab || null;

    if (Hub && typeof Hub.loadCourse === "function") {
      const rec = Hub.get ? Hub.get(courseId) : null;
      if (rec && !rec.loaded) {
        try {
          await Hub.loadCourse(courseId);
        } catch (_) {
          /* ignore */
        }
      }
    }

    const curState = APP && typeof APP.state === "function" ? APP.state() : null;
    const needCourseSwitch = !curState || curState.courseId !== courseId;
    const needViewSwitch = needCourseSwitch || curState.currentView !== destView;

    if (needCourseSwitch) {
      if (typeof location !== "undefined") {
        location.hash = `#/${encodeURIComponent(courseId)}/${encodeURIComponent(destView)}`;
      }
      for (let attempt = 0; attempt < 25; attempt++) {
        await tick(10);
        const st = APP && typeof APP.state === "function" ? APP.state() : null;
        if (st && st.courseId === courseId && st.currentView === destView) break;
      }
    } else if (needViewSwitch) {
      if (APP && typeof APP.navigate === "function") {
        APP.navigate(destView, destTab || undefined);
      } else if (typeof location !== "undefined") {
        location.hash = `#/${encodeURIComponent(courseId)}/${encodeURIComponent(destView)}`;
      }
      for (let attempt = 0; attempt < 20; attempt++) {
        await tick(10);
        const st = APP && typeof APP.state === "function" ? APP.state() : null;
        if (st && st.currentView === destView) break;
      }
    }

    if (destTab && APP && typeof APP.state === "function") {
      const st = APP.state();
      if (st && st.currentChapterTab !== destTab) {
        if (typeof APP.setChapterTab === "function") {
          APP.setChapterTab(destTab);
        } else if (typeof APP.switchChapterTab === "function") {
          APP.switchChapterTab(destTab);
        }
      }
    }

    if (target.kind === "pastExam" && typeof target.paperIndex === "number" && APP) {
      const st = typeof APP.state === "function" ? APP.state() : null;
      if (!st || st.selectedExamIndex !== target.paperIndex) {
        if (typeof APP.selectPastPaper === "function") {
          APP.selectPastPaper(target.paperIndex);
        }
      }
    }

    let el = findCardElement(target);
    for (let attempt = 0; !el && attempt < 10; attempt++) {
      await tick(15);
      el = findCardElement(target);
    }
    if (!el) return false;

    try {
      if (typeof el.scrollIntoView === "function") {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } catch (_) {
      /* ignore in jsdom */
    }

    if (typeof document !== "undefined") {
      document.querySelectorAll(".lh-cite-flash").forEach((prev) => {
        prev.classList.remove("lh-cite-flash");
      });
    }
    if (el.classList) {
      el.classList.add("lh-cite-flash");
      setTimeout(() => {
        if (el.classList) el.classList.remove("lh-cite-flash");
      }, 2000);
    }
    return true;
  }

  LH.citations = {
    buildCourseIndex,
    invalidateCache,
    validateRef,
    annotateHtml,
    navigateToTarget
  };
})();

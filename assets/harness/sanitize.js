/* LearnHarness · sanitize.js — HTML escaping, safe Markdown rendering, math protection, HTML stripping */
(function () {
  "use strict";

  const LH = (window.LearnHarness = window.LearnHarness || {});
  if (LH.sanitize) return;

  const HTML_ESC = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  const NAMED_ENTITIES = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    "#39": "'",
    nbsp: " ",
    colon: ":",
    tab: "\t",
    newline: "\n",
    mdash: "—",
    ndash: "–",
    hellip: "…",
    copy: "©",
    reg: "®",
    trade: "™",
    times: "×",
    divide: "÷",
    plusmn: "±",
    le: "≤",
    ge: "≥",
    ne: "≠",
    larr: "←",
    rarr: "→"
  };

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/\u0000/g, "")
      .replace(/[&<>"']/g, (ch) => HTML_ESC[ch]);
  }

  function decodeEntities(str) {
    return String(str).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);?/g, (full, ent) => {
      if (ent[0] === "#") {
        const isHex = ent[1] === "x" || ent[1] === "X";
        const code = parseInt(isHex ? ent.slice(2) : ent.slice(1), isHex ? 16 : 10);
        if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) return "";
        try {
          return String.fromCodePoint(code);
        } catch (_) {
          return "";
        }
      }
      const lower = ent.toLowerCase();
      return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, lower) ? NAMED_ENTITIES[lower] : full;
    });
  }

  function unescapeBasicHtml(str) {
    return String(str)
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&gt;/g, ">")
      .replace(/&lt;/g, "<")
      .replace(/&amp;/g, "&");
  }

  function isSafeHref(escapedUrl) {
    const raw = unescapeBasicHtml(escapedUrl).trim();
    if (!raw) return null;
    // Reject ASCII control chars in the raw URL itself
    if (/[\u0000-\u001f\u007f]/.test(raw)) return null;
    // Decode entities and strip whitespace/control chars to inspect the effective scheme
    const normalized = decodeEntities(raw).replace(/[\u0000- \u007f]+/g, "");
    if (/^(https?:|#)/i.test(normalized)) {
      return raw;
    }
    return null;
  }

  /* ------------------------------------------------------------------ renderMarkdown */

  function renderMarkdown(md) {
    if (md == null) return "";
    const normalized = String(md).replace(/\u0000/g, "").replace(/\r\n?/g, "\n");
    if (!normalized) return "";

    const escaped = escapeHtml(normalized);
    const blockTokens = [];
    const inlineTokens = [];

    function addBlockToken(html) {
      const idx = blockTokens.length;
      blockTokens.push(html);
      return "\u0000B" + idx + "\u0000";
    }

    function addInlineToken(html) {
      // New containers may contain previously generated code/math tokens.
      // Expand only earlier trusted entries once when constructing the parent;
      // the resulting token graph is acyclic and needs no recursive restore.
      const expanded = html.replace(/\u0000I(\d+)\u0000/g, (token, i) => {
        const child = inlineTokens[Number(i)];
        return child === undefined ? token : child;
      });
      const idx = inlineTokens.length;
      inlineTokens.push(expanded);
      return "\u0000I" + idx + "\u0000";
    }

    // 1. Extract fenced code blocks (line-by-line, O(N))
    const afterFences = extractFencedCode(escaped, addBlockToken);

    // 2. Extract inline code spans (linear, O(N))
    const afterInlineCode = extractInlineCode(afterFences, addInlineToken);

    // 3. Extract math spans (linear, O(N))
    const afterMath = extractMathSpans(afterInlineCode, addInlineToken);

    // 4. Block-level parsing
    const htmlBlocks = parseBlocks(afterMath.split("\n"), inlineTokens, addInlineToken);

    // 5. Restore block tokens, then inline tokens
    let out = htmlBlocks;
    if (blockTokens.length) {
      out = out.replace(/\u0000B(\d+)\u0000/g, (_, i) => blockTokens[Number(i)]);
    }
    if (inlineTokens.length) {
      out = out.replace(/\u0000I(\d+)\u0000/g, (_, i) => inlineTokens[Number(i)]);
    }
    return out;
  }

  function extractFencedCode(text, addBlockToken) {
    const lines = text.split("\n");
    const out = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const openMatch = line.match(/^ {0,3}(`{3,})([^`]*)$/);
      if (openMatch) {
        const fenceLen = openMatch[1].length;
        const info = openMatch[2].trim();
        let j = i + 1;
        let closed = false;
        while (j < lines.length) {
          const closeMatch = lines[j].match(/^ {0,3}(`{3,}) *$/);
          if (closeMatch && closeMatch[1].length >= fenceLen) {
            closed = true;
            break;
          }
          j++;
        }
        const bodyLines = lines.slice(i + 1, j);
        const langMatch = info.match(/^([a-z0-9+#-]+)/i);
        const lang = langMatch ? langMatch[1].toLowerCase() : "";
        const attr = lang ? ` data-lang="${lang}"` : "";
        const html = `<pre class="lh-code"${attr}><code>${bodyLines.join("\n")}</code></pre>`;
        out.push(addBlockToken(html));
        i = closed ? j + 1 : j;
      } else {
        out.push(line);
        i++;
      }
    }
    return out.join("\n");
  }

  function extractInlineCode(text, addInlineToken) {
    const n = text.length;
    let out = "";
    let i = 0;
    // Cache failed tick lengths up to the next paragraph break (\n\n) for O(N) worst case
    let noClose = Object.create(null);

    while (i < n) {
      if (text[i] === "\n" && text[i + 1] === "\n") {
        noClose = Object.create(null);
      }
      if (text[i] !== "`") {
        out += text[i];
        i++;
        continue;
      }
      let tickLen = 0;
      while (i + tickLen < n && text[i + tickLen] === "`") {
        tickLen++;
      }
      if (noClose[tickLen]) {
        out += "`".repeat(tickLen);
        i += tickLen;
        continue;
      }
      let j = i + tickLen;
      let found = -1;
      while (j < n) {
        if (text[j] === "\n" && text[j + 1] === "\n") break;
        if (text[j] === "`") {
          let closeLen = 0;
          while (j + closeLen < n && text[j + closeLen] === "`") {
            closeLen++;
          }
          if (closeLen === tickLen) {
            found = j;
            break;
          }
          j += closeLen;
          continue;
        }
        j++;
      }
      if (found === -1) {
        noClose[tickLen] = true;
        out += "`".repeat(tickLen);
        i += tickLen;
      } else {
        let inner = text.slice(i + tickLen, found);
        if (inner.length >= 2 && inner[0] === " " && inner[inner.length - 1] === " " && /[^ ]/.test(inner)) {
          inner = inner.slice(1, -1);
        }
        out += addInlineToken(`<code>${inner}</code>`);
        i = found + tickLen;
      }
    }
    return out;
  }

  function isEscapedAt(text, idx) {
    let bs = 0;
    let k = idx - 1;
    while (k >= 0 && text[k] === "\\") {
      bs++;
      k--;
    }
    return bs % 2 === 1;
  }

  function extractMathSpans(text, addInlineToken) {
    const n = text.length;
    let out = "";
    let i = 0;
    let noCloseDollar = false;
    let noCloseDoubleDollar = false;
    let noCloseBracket = false;
    let noCloseParen = false;

    while (i < n) {
      if (text[i] === "\n" && text[i + 1] === "\n") {
        noCloseDollar = false;
        noCloseDoubleDollar = false;
        noCloseBracket = false;
        noCloseParen = false;
      }

      // \[ ... \]
      if (text[i] === "\\" && text[i + 1] === "[" && !isEscapedAt(text, i) && !noCloseBracket) {
        let j = i + 2;
        let found = -1;
        while (j < n - 1) {
          if (text[j] === "\n" && text[j + 1] === "\n") break;
          if (text[j] === "\\" && text[j + 1] === "]" && !isEscapedAt(text, j)) {
            found = j;
            break;
          }
          j++;
        }
        if (found !== -1) {
          out += addInlineToken(text.slice(i, found + 2), i, found + 2);
          i = found + 2;
          continue;
        }
        noCloseBracket = true;
      }

      // \( ... \)
      if (text[i] === "\\" && text[i + 1] === "(" && !isEscapedAt(text, i) && !noCloseParen) {
        let j = i + 2;
        let found = -1;
        while (j < n - 1) {
          if (text[j] === "\n" && text[j + 1] === "\n") break;
          if (text[j] === "\\" && text[j + 1] === ")" && !isEscapedAt(text, j)) {
            found = j;
            break;
          }
          j++;
        }
        if (found !== -1) {
          out += addInlineToken(text.slice(i, found + 2), i, found + 2);
          i = found + 2;
          continue;
        }
        noCloseParen = true;
      }

      // $$ ... $$
      if (text[i] === "$" && text[i + 1] === "$" && !isEscapedAt(text, i) && !noCloseDoubleDollar) {
        let j = i + 2;
        let found = -1;
        while (j < n - 1) {
          if (text[j] === "\n" && text[j + 1] === "\n") break;
          if (text[j] === "$" && text[j + 1] === "$" && !isEscapedAt(text, j)) {
            found = j;
            break;
          }
          j++;
        }
        if (found !== -1 && found > i + 2) {
          out += addInlineToken(text.slice(i, found + 2), i, found + 2);
          i = found + 2;
          continue;
        }
        noCloseDoubleDollar = true;
        out += "$$";
        i += 2;
        continue;
      }

      // $ ... $ (inline math; reject money like "$5 and $10")
      if (text[i] === "$" && text[i + 1] !== "$" && !isEscapedAt(text, i) && !noCloseDollar) {
        const nextCh = text[i + 1];
        if (nextCh && !/\s/.test(nextCh)) {
          let j = i + 1;
          let found = -1;
          let nextDelimiter = false;
          while (j < n) {
            if (text[j] === "\n" && text[j + 1] === "\n") break;
            if (text[j] === "$" && !isEscapedAt(text, j)) {
              nextDelimiter = true;
              const prevCh = text[j - 1];
              const afterCh = text[j + 1];
              if (afterCh !== "$" && !/\s/.test(prevCh) && (!afterCh || !/[0-9]/.test(afterCh))) found = j;
              break;
            }
            j++;
          }
          if (found !== -1) {
            out += addInlineToken(text.slice(i, found + 1), i, found + 1);
            i = found + 1;
            continue;
          }
          noCloseDollar = !nextDelimiter;
        }
      }

      out += text[i];
      i++;
    }

    return out;
  }

  /* ------------------------------------------------------------------ Block Parser */

  function isTableSeparator(line) {
    if (!line || !line.includes("-")) return false;
    return /^ {0,3}\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line);
  }

  function splitTableRow(line) {
    let s = line.trim();
    if (s.startsWith("|")) s = s.slice(1);
    if (s.endsWith("|") && !isEscapedAt(s, s.length - 1)) s = s.slice(0, -1);
    const cells = [];
    let cell = "";
    for (let i = 0; i < s.length; i++) {
      if (s[i] !== "|") cell += s[i];
      else if (isEscapedAt(s, i)) cell = cell.slice(0, -1) + "|";
      else {
        cells.push(cell.trim());
        cell = "";
      }
    }
    cells.push(cell.trim());
    return cells;
  }

  const MAX_BLOCKQUOTE_DEPTH = 8;

  function parseBlocks(lines, inlineTokens, addInlineToken, depth) {
    const curDepth = depth || 0;
    const out = [];
    let i = 0;

    function renderInline(str) {
      return formatInline(str, addInlineToken);
    }

    while (i < lines.length) {
      const line = lines[i];

      // Blank line
      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      // Block token (e.g. fenced code block)
      const btMatch = line.match(/^\s*(\u0000B\d+\u0000)\s*$/);
      if (btMatch) {
        out.push(btMatch[1]);
        i++;
        continue;
      }

      // GFM pipe table (header row + separator row)
      if (line.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        const headers = splitTableRow(line);
        const colCount = headers.length;
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && !/^\s*$/.test(lines[i]) && !/^\s*\u0000B\d+\u0000\s*$/.test(lines[i])) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        const ths = headers.map((h) => `<th>${renderInline(h)}</th>`).join("");
        const trs = rows
          .map((row) => {
            const tds = [];
            for (let c = 0; c < colCount; c++) {
              tds.push(`<td>${renderInline(row[c] || "")}</td>`);
            }
            return `<tr>${tds.join("")}</tr>`;
          })
          .join("");
        out.push(`<table class="course-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`);
        continue;
      }

      // Horizontal rule
      if (/^ {0,3}(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$/.test(line)) {
        out.push("<hr>");
        i++;
        continue;
      }

      // Heading (# ~ ### -> h4 ~ h6; ####+ -> h6)
      const hMatch = line.match(/^ {0,3}(#{1,6})\s+(.*?)\s*$/);
      if (hMatch) {
        const level = Math.min(6, hMatch[1].length + 3);
        const content = hMatch[2].replace(/\s+#+\s*$/, "");
        out.push(`<h${level}>${renderInline(content)}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote (remember > was escaped to &gt;)
      if (curDepth < MAX_BLOCKQUOTE_DEPTH && /^ {0,3}&gt;/.test(line)) {
        const bqLines = [];
        while (i < lines.length && /^ {0,3}&gt;/.test(lines[i])) {
          bqLines.push(lines[i].replace(/^ {0,3}&gt; ?/, ""));
          i++;
        }
        out.push(`<blockquote>${parseBlocks(bqLines, inlineTokens, addInlineToken, curDepth + 1)}</blockquote>`);
        continue;
      }

      // List (unordered or ordered, one nesting level via 2+ space indent)
      const listStart = matchListItem(line);
      if (listStart) {
        const listResult = parseList(lines, i, renderInline);
        out.push(listResult.html);
        i = listResult.nextIndex;
        continue;
      }

      // Paragraph
      const pLines = [];
      while (i < lines.length) {
        const cur = lines[i];
        if (/^\s*$/.test(cur)) break;
        if (/^\s*\u0000B\d+\u0000\s*$/.test(cur)) break;
        if (/^ {0,3}(#{1,6})\s+/.test(cur)) break;
        if (/^ {0,3}(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$/.test(cur)) break;
        if (curDepth < MAX_BLOCKQUOTE_DEPTH && /^ {0,3}&gt;/.test(cur)) break;
        if (matchListItem(cur)) break;
        if (cur.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) break;
        pLines.push(cur);
        i++;
      }
      if (pLines.length) {
        out.push(`<p>${pLines.map(renderInline).join("<br>")}</p>`);
      }
    }

    return out.join("\n");
  }

  function matchListItem(line) {
    const ul = line.match(/^( *)([-*+]) +(.*)$/);
    if (ul) return { indent: ul[1].length, type: "ul", text: ul[3] };
    const ol = line.match(/^( *)(\d+)\. +(.*)$/);
    if (ol) return { indent: ol[1].length, type: "ol", text: ol[3] };
    return null;
  }

  function parseList(lines, startIndex, renderInline) {
    const first = matchListItem(lines[startIndex]);
    const baseIndent = first.indent;
    const listType = first.type;
    const items = [];
    let i = startIndex;

    while (i < lines.length) {
      const m = matchListItem(lines[i]);
      if (!m) break;
      if (m.indent < baseIndent) break;

      if (m.indent >= baseIndent + 2) {
        // Nested item: attach to previous top-level item if one exists
        if (items.length === 0) break;
        const parent = items[items.length - 1];
        if (!parent.sub) {
          parent.sub = { type: m.type, items: [] };
        }
        parent.sub.items.push(m.text);
        i++;
      } else {
        if (m.type !== listType) break;
        items.push({ text: m.text, sub: null });
        i++;
      }
    }

    const htmlItems = items
      .map((item) => {
        let inner = renderInline(item.text);
        if (item.sub) {
          const subLis = item.sub.items.map((t) => `<li>${renderInline(t)}</li>`).join("");
          inner += `<${item.sub.type}>${subLis}</${item.sub.type}>`;
        }
        return `<li>${inner}</li>`;
      })
      .join("");

    return { html: `<${listType}>${htmlItems}</${listType}>`, nextIndex: i };
  }

  /* ------------------------------------------------------------------ Inline Parser */

  function formatInline(text, addInlineToken) {
    // 1. Parse links [text](url), ignoring ![alt](url)
    const withLinks = parseLinks(text, addInlineToken);
    // 2. Parse **bold** and *italic*
    return parseEmphasis(withLinks);
  }

  function parseLinks(text, addInlineToken) {
    const n = text.length;
    let out = "";
    let i = 0;

    while (i < n) {
      if (text[i] === "[") {
        // Do not parse markdown image syntax ![alt](url)
        if (i > 0 && text[i - 1] === "!") {
          out += "[";
          i++;
          continue;
        }
        const closeBracket = findClosingBracket(text, i + 1);
        if (closeBracket !== -1 && text[closeBracket + 1] === "(") {
          const closeParen = findClosingParen(text, closeBracket + 2);
          if (closeParen !== -1) {
            const linkText = text.slice(i + 1, closeBracket);
            const rawEscapedUrl = text.slice(closeBracket + 2, closeParen);
            const safeUrl = isSafeHref(rawEscapedUrl);
            if (safeUrl !== null) {
              const formattedText = parseEmphasis(linkText);
              const anchor = `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">${formattedText}</a>`;
              out += addInlineToken(anchor);
              i = closeParen + 1;
              continue;
            }
          }
        }
      }
      out += text[i];
      i++;
    }
    return out;
  }

  function findClosingBracket(text, start) {
    for (let i = start; i < text.length; i++) {
      const ch = text[i];
      if (ch === "\n" || ch === "[") return -1;
      if (ch === "]") return i;
    }
    return -1;
  }

  function findClosingParen(text, start) {
    let depth = 1;
    for (let i = start; i < text.length; i++) {
      const ch = text[i];
      if (ch === "\n") return -1;
      if (ch === "(") depth++;
      else if (ch === ")") {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  function parseEmphasis(text) {
    // Bold **...** (linear scan, O(N))
    let s = replaceDelimited(text, "**", "<strong>", "</strong>");
    // Italic *...* (linear scan, O(N))
    s = replaceDelimited(s, "*", "<em>", "</em>");
    return s;
  }

  function replaceDelimited(text, delim, openTag, closeTag) {
    const dLen = delim.length;
    const n = text.length;
    let out = "";
    let i = 0;

    while (i < n) {
      if (text.startsWith(delim, i)) {
        // Opening delimiter should not be followed by whitespace
        const afterOpen = text[i + dLen];
        if (afterOpen && !/\s/.test(afterOpen) && !(dLen === 1 && afterOpen === "*")) {
          const closeIdx = findClosingDelim(text, i + dLen, delim);
          if (closeIdx !== -1) {
            const inner = text.slice(i + dLen, closeIdx);
            out += openTag + inner + closeTag;
            i = closeIdx + dLen;
            continue;
          }
          // No closing delimiter found: copy rest of text as-is (O(N) guarantee)
          out += text.slice(i);
          break;
        }
      }
      out += text[i];
      i++;
    }
    return out;
  }

  function findClosingDelim(text, start, delim) {
    const dLen = delim.length;
    for (let i = start; i <= text.length - dLen; i++) {
      if (text[i] === "\n") return -1;
      if (text.startsWith(delim, i)) {
        const prev = text[i - 1];
        if (prev && !/\s/.test(prev)) {
          if (dLen === 1 && text[i + 1] === "*") {
            // Skip ** when looking for single *
            i++;
            continue;
          }
          return i;
        }
      }
    }
    return -1;
  }

  /* ------------------------------------------------------------------ stripForModel */

  const TAG_OR_COMMENT_RE = /<!--[\s\S]*?-->|<\/?[A-Za-z][A-Za-z0-9-]*(?:\s[^<>]*)?\/?>/g;

  function stripForModel(html) {
    if (html == null) return "";
    let s = String(html).replace(/\u0000/g, "").replace(/\r\n?/g, "\n");
    if (!s) return "";

    const preTokens = [];
    s = s.replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (_, inner) => {
      const cleaned = decodeEntities(inner.replace(TAG_OR_COMMENT_RE, ""));
      const idx = preTokens.length;
      preTokens.push(cleaned.replace(/^\n+|\n+$/g, ""));
      return "\n\n\u0000P" + idx + "\u0000\n\n";
    });

    // Collapse HTML source whitespace outside <pre>
    s = s.replace(/\s+/g, " ");

    // Convert structural tags to newlines / list markers
    s = s
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<hr\s*\/?>/gi, "\n---\n")
      .replace(/<li\b[^>]*>/gi, "\n- ")
      .replace(/<\/t[dh]>/gi, " | ")
      .replace(/<\/(?:p|div|h[1-6]|ul|ol|li|blockquote|table|thead|tbody|tr|section|article)>/gi, "\n");

    // Strip remaining tags
    s = s.replace(TAG_OR_COMMENT_RE, "");

    // Decode entities
    s = decodeEntities(s);

    // Clean up whitespace around newlines before restoring <pre>
    s = s
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n[ \t]+/g, "\n")
      .replace(/\n{3,}/g, "\n\n");

    // Restore <pre> blocks verbatim
    if (preTokens.length) {
      s = s.replace(/\u0000P(\d+)\u0000/g, (_, i) => preTokens[Number(i)]);
    }

    return s.trim();
  }

  /* ------------------------------------------------------------------ renderMath */

  // KaTeX auto-render treats every pair of dollar signs as math. Isolate literal
  // dollars before it runs, using the same delimiter rules as the Markdown pass.
  function protectLiteralDollars(el) {
    const doc = el.ownerDocument;
    if (!doc?.createTreeWalker) return;
    const walker = doc.createTreeWalker(el, 4); // SHOW_TEXT
    const nodes = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.data.includes("$") && !node.parentElement?.closest("pre,code,script,style,textarea,option,noscript,.katex,.lh-literal-dollar")) nodes.push(node);
    }
    for (const node of nodes) {
      const text = node.data;
      const spans = [];
      extractMathSpans(text, (_math, start, end) => { spans.push([start, end]); return ""; });
      let cursor = 0, span = 0, fragment;
      for (let i = text.indexOf("$"); i !== -1; i = text.indexOf("$", i + 1)) {
        while (span < spans.length && i >= spans[span][1]) span++;
        if (span < spans.length && i >= spans[span][0]) continue;
        if (!fragment) fragment = doc.createDocumentFragment();
        fragment.append(text.slice(cursor, i));
        const literal = doc.createElement("span");
        literal.className = "lh-literal-dollar";
        literal.textContent = "$";
        fragment.appendChild(literal);
        cursor = i + 1;
      }
      if (fragment) {
        fragment.append(text.slice(cursor));
        node.replaceWith(fragment);
      }
    }
  }

  function renderMath(el) {
    if (!el) return;
    if (typeof window.renderMathInElement !== "function") return;
    try {
      protectLiteralDollars(el);
      window.renderMathInElement(el, {
        ignoredClasses: ["lh-literal-dollar", "katex"],
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        trust: false
      });
    } catch (_) {
      // Do not retry or throw on KaTeX failure
    }
  }

  LH.sanitize = {
    escapeHtml,
    renderMarkdown,
    stripForModel,
    renderMath
  };
})();

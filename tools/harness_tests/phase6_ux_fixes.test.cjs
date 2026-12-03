/* Phase 6 UX Fixes tests:
 * 1. LaTeX `$` auto-completion, Math Pad insertion/atom-absorption/collision-avoidance, keydown pairing, wrapBareMathText
 * 2. Persistent posed question cards (LH.view.projectView + LH.ui._renderWorkbench / _renderPracticeView)
 * 3. Answer withdrawal & re-answering (LH.store.deleteEvidence, LH.agent.canWithdrawAnswer/withdrawAnswer, UI banners & draft recovery)
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const H = require("./_load.cjs");
const { assert } = H;

function readText(rel) {
  return fs.readFileSync(path.join(H.ROOT, rel), "utf8");
}

function plain(v) {
  return JSON.parse(JSON.stringify(v));
}

async function flushTicks(n = 8) {
  for (let i = 0; i < n; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}

function assertPaired(messages) {
  let pendingIds = null;
  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    if (m.role === "assistant") {
      assert.equal(pendingIds, null, `Unanswered tool_calls before assistant at index ${i}`);
      if (Array.isArray(m.tool_calls) && m.tool_calls.length > 0) {
        pendingIds = new Set(m.tool_calls.map((tc) => tc.id));
      }
    } else if (m.role === "tool") {
      assert.ok(pendingIds && pendingIds.has(m.tool_call_id), `Unexpected tool message ${m.tool_call_id} at index ${i}`);
      pendingIds.delete(m.tool_call_id);
      if (pendingIds.size === 0) pendingIds = null;
    } else if (m.role === "user") {
      assert.equal(pendingIds, null, `Unanswered tool_calls before user at index ${i}`);
    }
  }
  assert.equal(pendingIds, null, "Unanswered tool_calls at end of messages");
}

function assertAllRequestsPaired(fakeFetch) {
  for (let i = 0; i < fakeFetch.calls.length; i++) {
    const body = fakeFetch.calls[i].body;
    if (body && Array.isArray(body.messages)) {
      assertPaired(body.messages);
    }
  }
}

function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function splitTopLevelCommas(sel) {
  const parts = [];
  let depth = 0;
  let quote = "";
  let start = 0;
  for (let i = 0; i < sel.length; i++) {
    const ch = sel[i];
    if (quote) {
      if (ch === quote && sel[i - 1] !== "\\") quote = "";
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "[" || ch === "(") {
      depth++;
    } else if (ch === "]" || ch === ")") {
      if (depth > 0) depth--;
    } else if (ch === "," && depth === 0) {
      const part = sel.slice(start, i).trim();
      if (part) parts.push(part);
      start = i + 1;
    }
  }
  const tail = sel.slice(start).trim();
  if (tail) parts.push(tail);
  return parts;
}

function tokenizeCombinators(sel) {
  const tokens = [];
  let cur = "";
  let depth = 0;
  let quote = "";
  for (let i = 0; i < sel.length; i++) {
    const ch = sel[i];
    if (quote) {
      cur += ch;
      if (ch === quote && sel[i - 1] !== "\\") quote = "";
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
    } else if (ch === "[" || ch === "(") {
      depth++;
      cur += ch;
    } else if (ch === "]" || ch === ")") {
      if (depth > 0) depth--;
      cur += ch;
    } else if (depth === 0 && (ch === ">" || /\s/.test(ch))) {
      if (cur) {
        tokens.push({ type: "compound", value: cur });
        cur = "";
      }
      if (ch === ">") {
        tokens.push({ type: "op", value: ">" });
      } else if (!tokens.length || tokens[tokens.length - 1].type !== "op") {
        tokens.push({ type: "op", value: " " });
      }
    } else {
      cur += ch;
    }
  }
  if (cur) tokens.push({ type: "compound", value: cur });
  while (tokens.length && tokens[0].type === "op") tokens.shift();
  while (tokens.length && tokens[tokens.length - 1].type === "op") tokens.pop();
  return tokens;
}

function matchCompoundSelector(el, compound) {
  if (!el || el.nodeType !== 1 || !compound) return false;
  let rest = compound.trim();
  if (!rest) return false;

  const tagMatch = rest.match(/^[A-Za-z][A-Za-z0-9_-]*/);
  if (tagMatch) {
    if (el.tagName !== tagMatch[0].toUpperCase()) return false;
    rest = rest.slice(tagMatch[0].length);
  }

  while (rest.length > 0) {
    if (rest[0] === "#") {
      const m = rest.match(/^#([A-Za-z0-9_:-]+)/);
      if (!m || el.id !== m[1]) return false;
      rest = rest.slice(m[0].length);
    } else if (rest[0] === ".") {
      const m = rest.match(/^\.([A-Za-z0-9_-]+)/);
      if (!m || !el.classList.contains(m[1])) return false;
      rest = rest.slice(m[0].length);
    } else if (rest[0] === "[") {
      const endIdx = rest.indexOf("]");
      if (endIdx < 0) return false;
      const inner = rest.slice(1, endIdx).trim();
      const eqIdx = inner.indexOf("=");
      if (eqIdx < 0) {
        if (!el.hasAttribute(inner)) return false;
      } else {
        const attrName = inner.slice(0, eqIdx).trim();
        let expected = inner.slice(eqIdx + 1).trim();
        if (
          (expected.startsWith('"') && expected.endsWith('"')) ||
          (expected.startsWith("'") && expected.endsWith("'"))
        ) {
          expected = expected.slice(1, -1);
        }
        if (el.getAttribute(attrName) !== expected) return false;
      }
      rest = rest.slice(endIdx + 1);
    } else if (rest.startsWith(":checked")) {
      if (!el.checked) return false;
      rest = rest.slice(":checked".length);
    } else if (rest.startsWith(":not(")) {
      const closeIdx = rest.indexOf(")");
      if (closeIdx < 0) return false;
      const innerSel = rest.slice(":not(".length, closeIdx);
      if (matchCompoundSelector(el, innerSel)) return false;
      rest = rest.slice(closeIdx + 1);
    } else {
      return false;
    }
  }
  return true;
}

function matchSingleSelector(el, sel) {
  const tokens = tokenizeCombinators(sel);
  if (!tokens.length) return false;
  let ti = tokens.length - 1;
  if (!matchCompoundSelector(el, tokens[ti].value)) return false;
  ti--;
  let cur = el;
  while (ti >= 0) {
    const op = tokens[ti];
    ti--;
    const targetCompound = tokens[ti];
    ti--;
    if (!targetCompound || targetCompound.type !== "compound") return false;
    if (op.value === ">") {
      cur = cur.parentNode;
      if (!cur || !matchCompoundSelector(cur, targetCompound.value)) return false;
    } else {
      let anc = cur.parentNode;
      let found = null;
      while (anc && anc.nodeType === 1) {
        if (matchCompoundSelector(anc, targetCompound.value)) {
          found = anc;
          break;
        }
        anc = anc.parentNode;
      }
      if (!found) return false;
      cur = found;
    }
  }
  return true;
}

function elementMatchesSelector(el, selector) {
  if (!el || el.nodeType !== 1 || !selector) return false;
  const parts = splitTopLevelCommas(String(selector));
  return parts.some((part) => matchSingleSelector(el, part));
}

const VOID_TAGS = new Set([
  "AREA", "BASE", "BR", "COL", "EMBED", "HR", "IMG", "INPUT",
  "LINK", "META", "PARAM", "SOURCE", "TRACK", "WBR", "PATH", "RECT", "CIRCLE"
]);

/**
 * Pure-Node lightweight DOM + HTML parser sufficient to mount LH.ui._renderWorkbench /
 * _renderPracticeView, handle click/keydown/input/change events, and test Math Pad & Withdraw UX.
 */
function makeUiDomWindow(extra) {
  const listeners = new Map();
  const elementsById = new Map();

  class FakeEvent {
    constructor(type, init) {
      const o = init || {};
      this.type = String(type || "");
      this.bubbles = Boolean(o.bubbles);
      this.cancelable = o.cancelable !== false;
      this.defaultPrevented = false;
      this.target = o.target || null;
      this.currentTarget = null;
      this.key = o.key || "";
      this.ctrlKey = Boolean(o.ctrlKey);
      this.metaKey = Boolean(o.metaKey);
      this.shiftKey = Boolean(o.shiftKey);
      this.altKey = Boolean(o.altKey);
      this.isComposing = Boolean(o.isComposing);
    }
    preventDefault() {
      this.defaultPrevented = true;
    }
    stopPropagation() {}
  }

  function makeClassList(el, attrs) {
    const set = new Set();
    const syncAttr = () => {
      if (set.size > 0) attrs.set("class", Array.from(set).join(" "));
      else attrs.delete("class");
    };
    return {
      add: (...cls) => {
        cls.forEach((c) => c && set.add(c));
        syncAttr();
      },
      remove: (...cls) => {
        cls.forEach((c) => set.delete(c));
        syncAttr();
      },
      toggle: (c, force) => {
        if (force === undefined) {
          if (set.has(c)) set.delete(c);
          else set.add(c);
        } else if (force) {
          set.add(c);
        } else {
          set.delete(c);
        }
        syncAttr();
        return set.has(c);
      },
      contains: (c) => set.has(c),
      _replaceFromString: (str) => {
        set.clear();
        String(str || "")
          .split(/\s+/)
          .filter(Boolean)
          .forEach((c) => set.add(c));
        syncAttr();
      }
    };
  }

  function unregisterTreeIds(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.id && elementsById.get(node.id) === node) {
      elementsById.delete(node.id);
    }
    for (const ch of node.children) unregisterTreeIds(ch);
  }

  function registerTreeIds(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.id) elementsById.set(node.id, node);
    for (const ch of node.children) registerTreeIds(ch);
  }

  function parseHtmlInto(rootEl, html) {
    unregisterTreeIds(rootEl);
    rootEl.children.length = 0;
    const str = String(html || "");
    const stack = [rootEl];
    let i = 0;
    const len = str.length;

    while (i < len) {
      const lt = str.indexOf("<", i);
      if (lt < 0) {
        const text = decodeHtmlEntities(str.slice(i));
        if (text) {
          stack[stack.length - 1].children.push({
            nodeType: 3,
            textContent: text,
            parentNode: stack[stack.length - 1]
          });
        }
        break;
      }
      if (lt > i) {
        const text = decodeHtmlEntities(str.slice(i, lt));
        if (text) {
          stack[stack.length - 1].children.push({
            nodeType: 3,
            textContent: text,
            parentNode: stack[stack.length - 1]
          });
        }
      }
      if (str.startsWith("<!--", lt)) {
        const endC = str.indexOf("-->", lt + 4);
        i = endC < 0 ? len : endC + 3;
        continue;
      }
      if (str[lt + 1] === "/") {
        const gt = str.indexOf(">", lt + 2);
        if (gt < 0) break;
        const closeTag = str.slice(lt + 2, gt).trim().toUpperCase();
        while (stack.length > 1) {
          const popped = stack.pop();
          if (popped.tagName === "TEXTAREA") {
            popped.value = popped.textContent;
          }
          if (popped.tagName === closeTag) break;
        }
        i = gt + 1;
        continue;
      }

      // Opening tag
      let j = lt + 1;
      while (j < len && !/[\s/>]/.test(str[j])) j++;
      const tagName = str.slice(lt + 1, j).toUpperCase();
      if (!tagName) {
        i = lt + 1;
        continue;
      }

      const el = makeEl(tagName);
      while (j < len) {
        while (j < len && /\s/.test(str[j])) j++;
        if (j >= len || str[j] === ">" || (str[j] === "/" && str[j + 1] === ">")) break;
        let attrStart = j;
        while (j < len && !/[\s=/>]/.test(str[j])) j++;
        const attrName = str.slice(attrStart, j);
        while (j < len && /\s/.test(str[j])) j++;
        let attrVal = "";
        if (str[j] === "=") {
          j++;
          while (j < len && /\s/.test(str[j])) j++;
          if (str[j] === '"' || str[j] === "'") {
            const q = str[j++];
            const valStart = j;
            while (j < len && str[j] !== q) j++;
            attrVal = decodeHtmlEntities(str.slice(valStart, j));
            if (str[j] === q) j++;
          } else {
            const valStart = j;
            while (j < len && !/[\s/>]/.test(str[j])) j++;
            attrVal = decodeHtmlEntities(str.slice(valStart, j));
          }
        }
        if (attrName) el.setAttribute(attrName, attrVal);
      }

      const selfClosing = str[j] === "/";
      const gt = str.indexOf(">", j);
      i = gt < 0 ? len : gt + 1;

      const parent = stack[stack.length - 1];
      parent.appendChild(el);
      if (!selfClosing && !VOID_TAGS.has(tagName)) {
        stack.push(el);
      }
    }
    registerTreeIds(rootEl);
  }

  function serializeChildren(node) {
    return node.children
      .map((ch) => {
        if (ch.nodeType === 3) return ch.textContent;
        const tag = ch.tagName.toLowerCase();
        const attrPairs = [];
        if (ch._attrsMap) {
          for (const [k, v] of ch._attrsMap.entries()) {
            attrPairs.push(v === "" && (k === "disabled" || k === "checked") ? k : `${k}="${v}"`);
          }
        }
        const open = attrPairs.length ? `<${tag} ${attrPairs.join(" ")}>` : `<${tag}>`;
        if (VOID_TAGS.has(ch.tagName)) return open;
        return `${open}${serializeChildren(ch)}</${tag}>`;
      })
      .join("");
  }

  function makeEl(tagName) {
    let _id = "";
    const attrs = new Map();
    const children = [];
    let classList = null;

    const el = {
      tagName: String(tagName || "DIV").toUpperCase(),
      nodeType: 1,
      style: {},
      value: "",
      checked: false,
      disabled: false,
      name: "",
      type: "",
      selectionStart: 0,
      selectionEnd: 0,
      isConnected: true,
      parentNode: null,
      children,
      _attrsMap: attrs,
      set id(v) {
        if (_id && elementsById.get(_id) === el) elementsById.delete(_id);
        _id = String(v || "");
        attrs.set("id", _id);
        if (_id) elementsById.set(_id, el);
      },
      get id() {
        return _id;
      },
      set innerHTML(v) {
        parseHtmlInto(el, String(v || ""));
      },
      get innerHTML() {
        return serializeChildren(el);
      },
      get firstChild() {
        return children[0] || null;
      },
      get lastChild() {
        return children[children.length - 1] || null;
      },
      get lastElementChild() {
        for (let k = children.length - 1; k >= 0; k--) {
          if (children[k].nodeType === 1) return children[k];
        }
        return null;
      },
      get textContent() {
        return children
          .map((ch) => ch.textContent)
          .join("");
      },
      set textContent(v) {
        unregisterTreeIds(el);
        children.length = 0;
        const txt = String(v == null ? "" : v);
        if (txt) children.push({ nodeType: 3, textContent: txt, parentNode: el });
      },
      set className(v) {
        classList._replaceFromString(v);
      },
      get className() {
        return attrs.get("class") || "";
      },
      setAttribute(k, v) {
        const key = String(k);
        const val = String(v == null ? "" : v);
        attrs.set(key, val);
        if (key === "id") {
          el.id = val;
        } else if (key === "class") {
          classList._replaceFromString(val);
        } else if (key === "value") {
          el.value = val;
        } else if (key === "checked") {
          el.checked = true;
        } else if (key === "disabled") {
          el.disabled = true;
        } else if (key === "name") {
          el.name = val;
        } else if (key === "type") {
          el.type = val;
        }
      },
      getAttribute(k) {
        const key = String(k);
        if (key === "checked") return el.checked ? "" : null;
        if (key === "disabled") return el.disabled ? "" : null;
        return attrs.has(key) ? attrs.get(key) : null;
      },
      hasAttribute(k) {
        const key = String(k);
        if (key === "checked") return Boolean(el.checked);
        if (key === "disabled") return Boolean(el.disabled);
        return attrs.has(key);
      },
      removeAttribute(k) {
        const key = String(k);
        attrs.delete(key);
        if (key === "checked") el.checked = false;
        if (key === "disabled") el.disabled = false;
      },
      appendChild(child) {
        if (!child) return child;
        if (child.parentNode && Array.isArray(child.parentNode.children)) {
          const oldIdx = child.parentNode.children.indexOf(child);
          if (oldIdx >= 0) child.parentNode.children.splice(oldIdx, 1);
        }
        child.parentNode = el;
        children.push(child);
        registerTreeIds(child);
        return child;
      },
      insertBefore(newChild, refChild) {
        if (!newChild) return newChild;
        if (!refChild) return el.appendChild(newChild);
        if (newChild.parentNode && Array.isArray(newChild.parentNode.children)) {
          const oldIdx = newChild.parentNode.children.indexOf(newChild);
          if (oldIdx >= 0) newChild.parentNode.children.splice(oldIdx, 1);
        }
        const refIdx = children.indexOf(refChild);
        newChild.parentNode = el;
        if (refIdx >= 0) children.splice(refIdx, 0, newChild);
        else children.push(newChild);
        registerTreeIds(newChild);
        return newChild;
      },
      compareDocumentPosition(other) {
        if (!other || el === other) return 0;
        const order = [];
        const walk = (n) => {
          order.push(n);
          if (n.children) for (const c of n.children) walk(c);
        };
        walk(body);
        const ia = order.indexOf(el);
        const ib = order.indexOf(other);
        if (ia < 0 || ib < 0) return 0;
        return ib < ia ? 2 : 4;
      },
      remove() {
        unregisterTreeIds(el);
        if (el.parentNode && Array.isArray(el.parentNode.children)) {
          const idx = el.parentNode.children.indexOf(el);
          if (idx >= 0) el.parentNode.children.splice(idx, 1);
          el.parentNode = null;
        }
      },
      addEventListener() {},
      matches(sel) {
        return elementMatchesSelector(el, sel);
      },
      closest(sel) {
        let cur = el;
        while (cur && cur.nodeType === 1) {
          if (elementMatchesSelector(cur, sel)) return cur;
          cur = cur.parentNode;
        }
        return null;
      },
      contains(other) {
        let cur = other;
        while (cur) {
          if (cur === el) return true;
          cur = cur.parentNode;
        }
        return false;
      },
      querySelectorAll(sel) {
        const out = [];
        const walk = (node) => {
          for (const ch of node.children) {
            if (ch.nodeType === 1) {
              if (elementMatchesSelector(ch, sel)) out.push(ch);
              walk(ch);
            }
          }
        };
        walk(el);
        return out;
      },
      querySelector(sel) {
        const list = el.querySelectorAll(sel);
        return list.length ? list[0] : null;
      },
      focus() {
        doc.activeElement = el;
      },
      setSelectionRange(s, e) {
        el.selectionStart = s;
        el.selectionEnd = e;
      },
      dispatchEvent(ev) {
        const eventObj = ev || new FakeEvent("");
        if (!eventObj.target) eventObj.target = el;
        eventObj.currentTarget = doc;
        if (typeof eventObj.preventDefault !== "function") {
          eventObj.defaultPrevented = false;
          eventObj.preventDefault = () => {
            eventObj.defaultPrevented = true;
          };
        }
        if (typeof eventObj.stopPropagation !== "function") {
          eventObj.stopPropagation = () => {};
        }
        const fns = listeners.get(eventObj.type) || [];
        for (const fn of fns.slice()) {
          fn(eventObj);
        }
        return !eventObj.defaultPrevented;
      },
      click() {
        if (el.disabled) return;
        if (el.tagName === "INPUT" && el.type === "radio") {
          if (el.name) {
            for (const r of doc.querySelectorAll(`input[name="${el.name}"]`)) {
              r.checked = r === el;
            }
          } else {
            el.checked = true;
          }
          el.dispatchEvent(new FakeEvent("change", { bubbles: true }));
        }
        el.dispatchEvent(new FakeEvent("click", { bubbles: true }));
      },
      getBoundingClientRect() {
        return { left: 100, top: 100, right: 500, bottom: 300, width: 400, height: 200 };
      }
    };
    classList = makeClassList(el, attrs);
    el.classList = classList;
    return el;
  }

  const body = makeEl("body");
  const documentElement = makeEl("html");
  documentElement.appendChild(body);
  const appMain = makeEl("main");
  appMain.id = "appMain";
  body.appendChild(appMain);

  const doc = {
    body,
    documentElement,
    activeElement: body,
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    getElementById(id) {
      return elementsById.get(String(id)) || null;
    },
    createElement(tag) {
      const el = makeEl(tag);
      el.ownerDocument = doc;
      return el;
    },
    querySelector(sel) {
      return body.querySelector(sel);
    },
    querySelectorAll(sel) {
      return body.querySelectorAll(sel);
    },
    contains(other) {
      return body.contains(other);
    },
    _registerElement(el) {
      if (el) {
        el.ownerDocument = doc;
        registerTreeIds(el);
      }
    },
    _listeners: listeners,
    _appMain: appMain
  };

  const ctx = H.createContext(
    Object.assign(
      {
        document: doc,
        Event: FakeEvent,
        KeyboardEvent: FakeEvent,
        innerWidth: 1280,
        innerHeight: 800,
        addEventListener() {},
        renderMathInElement() {}
      },
      extra || {}
    )
  );
  doc.defaultView = ctx;
  body.ownerDocument = doc;
  appMain.ownerDocument = doc;
  return { ctx, doc, makeEl, appMain, FakeEvent };
}

async function setupFullHarnessEnv(opts) {
  const o = opts || {};
  let currentView = o.currentView || "harness";
  let lastRenderedHtml = "";
  const courseObj = {
    manifest: {
      id: "j1ac",
      meta: { code: "J1AC", titleZh: "集合论、复数与整数", titleEn: "Sets, Complex & Integers" },
      overview: { habitsZh: "<p>自然数从 1 开始。</p>" },
      chapters: [{ key: "ch5", navZh: "第 5 章：整数", navEn: "Ch 5: Integers" }]
    },
    data: {
      ch5: {
        titleZh: "第五章：整数理论",
        titleEn: "Chapter 5: Integers",
        sections: [
          {
            id: "5.4",
            titleZh: "5.4 裴蜀引理",
            titleEn: "5.4 Bezout Lemma",
            concepts: [{ type: "theorem", labelZh: "裴蜀引理", labelEn: "Bezout Lemma" }]
          }
        ]
      }
    }
  };

  const { ctx, doc, makeEl, appMain, FakeEvent } = makeUiDomWindow({
    CourseHub: {
      get(id) {
        return id === "j1ac" ? courseObj : null;
      }
    },
    APP: {
      state: () => ({ langMode: o.langMode || "zh", courseId: "j1ac", currentView }),
      setView(v) {
        currentView = v;
      },
      refresh() {
        const lh = ctx.LearnHarness;
        if (!lh || !lh.ui) return;
        const st = ctx.APP.state();
        if (st.currentView === "harness-practice" && typeof lh.ui._renderPracticeView === "function") {
          lastRenderedHtml = lh.ui._renderPracticeView({ courseId: st.courseId, course: courseObj });
          appMain.innerHTML = lastRenderedHtml;
        } else if (st.currentView === "harness" && typeof lh.ui._renderWorkbench === "function") {
          lastRenderedHtml = lh.ui._renderWorkbench({ courseId: st.courseId, course: courseObj });
          appMain.innerHTML = lastRenderedHtml;
        }
      },
      navigate(v) {
        currentView = v;
        ctx.APP.refresh();
      }
    }
  });

  const modules = o.withoutView
    ? ["prompts", "sanitize", "store", "llm", "agent", "ui"]
    : ["prompts", "sanitize", "store", "llm", "view", "agent", "ui"];
  const LH = H.loadModules(ctx, modules);
  const backend = o.backend || LH.store.createMemoryBackend();
  await LH.store.init({ backend });
  await LH.ui.ensureStore();

  const prof = LH.store.getActiveProfile();
  await LH.store.saveProfile({
    id: prof.id,
    name: "Test",
    baseUrl: "https://api.example.com/v1",
    model: "gpt-test",
    toolMode: "auto"
  });
  await LH.store.setKey(prof.id, "sk-test-key", { remember: true });

  return {
    ctx,
    LH,
    doc,
    makeEl,
    appMain,
    FakeEvent,
    backend,
    getLastHtml: () => lastRenderedHtml,
    renderCurrentView() {
      ctx.APP.refresh();
      return lastRenderedHtml;
    }
  };
}

/* ============================================================================
 * 1. LaTeX `$` auto-completion & Math Pad / preview tests
 * ========================================================================== */

H.test("1.1 isCursorInsideMath handles multi-line unclosed $, '$x + $' vs '$x + $ after', and CRLF offsets", async () => {
  const { ctx } = makeUiDomWindow();
  const LH = H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "ui"]);
  const mh = LH.ui._mathHelpers;

  // Multi-line unclosed `$` on line 1 must NOT block line 2
  const twoLine = "$unclosed on line 1\nx = ";
  assert.equal(mh.isCursorInsideMath(twoLine, 5), true, "inside unclosed $ on line 1");
  assert.equal(mh.isCursorInsideMath(twoLine, twoLine.length), false, "line 2 after unclosed $ on line 1 is outside math");

  // Same-line "$x + $" vs "$x + $ after"
  assert.equal(mh.isCursorInsideMath("$x + $", 5), true, "before closing $ in '$x + $' is inside math");
  assert.equal(mh.isCursorInsideMath("$x + $", 6), false, "after closing $ in '$x + $' is outside math");
  assert.equal(mh.isCursorInsideMath("$x + $ after", 5), true, "before closing $ in '$x + $ after' is inside math");
  assert.equal(mh.isCursorInsideMath("$x + $ after", 10), false, "in ' after' following '$x + $' is outside math");

  // CRLF positions map 1-to-1 with normalized line breaks
  const crlfClosed = "line1\r\n$x + y$\r\nline3";
  const idxInside = crlfClosed.indexOf("y");
  const idxBefore = crlfClosed.indexOf("$");
  const idxAfter = crlfClosed.indexOf("line3");
  assert.equal(mh.isCursorInsideMath(crlfClosed, idxBefore), false, "before $ after CRLF is outside");
  assert.equal(mh.isCursorInsideMath(crlfClosed, idxInside), true, "inside $x + y$ with CRLF offset is inside");
  assert.equal(mh.isCursorInsideMath(crlfClosed, idxAfter), false, "line3 after CRLF is outside");

  const crlfUnclosed = "$unclosed\r\nline2";
  assert.equal(mh.isCursorInsideMath(crlfUnclosed, 4), true, "line1 before CRLF is inside unclosed $");
  assert.equal(mh.isCursorInsideMath(crlfUnclosed, crlfUnclosed.indexOf("line2") + 2), false, "line2 after CRLF is outside");

  // Escaped \\$ vs unescaped \\\\$
  assert.equal(mh.isCursorInsideMath("price \\$5 ", 10), false);
  assert.equal(mh.isCursorInsideMath("\\\\$x$", 4), true, "even backslashes do not escape $");
});

H.test("1.2 insertMathItemIntoTarget: unclosed auto-close, adjacency merge, bare atom absorption, trig & \\lim guide", async () => {
  const { ctx, doc, makeEl } = makeUiDomWindow();
  const LH = H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "ui"]);
  const mh = LH.ui._mathHelpers;

  const ta = makeEl("textarea");
  ta.id = "lhDockAnswer";
  doc._registerElement(ta);

  async function clickSym(cat, symIdx) {
    const btn = makeEl("button");
    btn.setAttribute("data-lh-action", "insert-math-sym");
    btn.setAttribute("data-lh-cat", cat);
    btn.setAttribute("data-lh-sym-idx", String(symIdx));
    btn.closest = (sel) => (sel === "[data-lh-action]" ? btn : null);
    for (const fn of doc._listeners.get("click") || []) {
      await fn({ target: btn });
    }
  }

  async function clickExample(secIdx, rowIdx) {
    const btn = makeEl("button");
    btn.setAttribute("data-lh-action", "insert-math-example");
    btn.setAttribute("data-lh-sec-idx", String(secIdx));
    btn.setAttribute("data-lh-row-idx", String(rowIdx));
    btn.closest = (sel) => (sel === "[data-lh-action]" ? btn : null);
    for (const fn of doc._listeners.get("click") || []) {
      await fn({ target: btn });
    }
  }

  LH.ui.openMathPad({ targetId: "lhDockAnswer", tab: "symbols" });

  // (a) Same-line unclosed "$x + " + \frac{#}{¤} -> auto-completes closing $
  ta.value = "$x + ";
  ta.setSelectionRange(5, 5);
  ta.focus();
  await clickSym("core", 0);
  assert.equal(ta.value, "$x + \\frac{}{}$");
  assert.equal(ta.selectionStart, 11, "caret placed inside numerator {}");

  // (b) Unclosed $$ block -> auto-completes \n$$
  ta.value = "$$\nx + ";
  ta.setSelectionRange(ta.value.length, ta.value.length);
  ta.focus();
  await clickSym("core", 0);
  assert.equal(ta.value, "$$\nx + \\frac{}{}\n$$");

  // (c) Adjacency merge after closed "$\\theta$" + ^{#} -> "$\\theta^{}$" (no $$ collision)
  ta.value = "$\\theta$";
  ta.setSelectionRange(8, 8);
  ta.focus();
  await clickSym("core", 1);
  assert.equal(ta.value, "$\\theta^{}$");
  assert.equal(ta.selectionStart, 9, "caret inside ^{}");

  // (c2) Adjacency merge right before opening "$\\theta$" + \cos -> "$\\cos\\theta$"
  ta.value = "$\\theta$";
  ta.setSelectionRange(0, 0);
  ta.focus();
  await clickSym("trig", 1); // \cos
  assert.equal(ta.value, "$\\cos\\theta$");

  // (d) Bare atom absorption: "\\cos" + ^{#} -> "$\\cos^{}$", "x" + ^{#} -> "$x^{}$"
  ta.value = "\\cos";
  ta.setSelectionRange(4, 4);
  ta.focus();
  await clickSym("core", 1);
  assert.equal(ta.value, "$\\cos^{}$");
  assert.equal(ta.selectionStart, 7);

  ta.value = "x";
  ta.setSelectionRange(1, 1);
  ta.focus();
  await clickSym("core", 1);
  assert.equal(ta.value, "$x^{}$");
  assert.equal(ta.selectionStart, 4);

  // (e) Non-atom prose "Result is " + \frac{#}{¤} -> "Result is $\\frac{}{}$", and "Result is " + ^{#} -> "Result is $^{}$"
  ta.value = "Result is ";
  ta.setSelectionRange(10, 10);
  ta.focus();
  await clickSym("core", 0);
  assert.equal(ta.value, "Result is $\\frac{}{}$");
  assert.equal(ta.selectionStart, 17);

  ta.value = "Result is ";
  ta.setSelectionRange(10, 10);
  ta.focus();
  await clickSym("core", 1);
  assert.equal(ta.value, "Result is $^{}$");

  // (f) trig category present in Math Pad & switching to trig tab exposes \sin, \cos, \ln; BARE_LATEX_RE matches them
  const pad = doc.getElementById("lhMathPad");
  assert.ok(pad.innerHTML.includes('data-lh-cat="trig"'), "trig category button rendered in Math Pad");
  const trigTab = makeEl("button");
  trigTab.setAttribute("data-lh-action", "math-pad-cat");
  trigTab.setAttribute("data-lh-cat", "trig");
  trigTab.closest = (sel) => (sel === "[data-lh-action]" ? trigTab : null);
  for (const fn of doc._listeners.get("click") || []) {
    await fn({ target: trigTab });
  }
  assert.ok(pad.innerHTML.includes("\\sin") && pad.innerHTML.includes("\\cos") && pad.innerHTML.includes("\\ln"));
  assert.equal(mh.hasBareLatexCommand("\\sin x"), true);
  assert.equal(mh.hasBareLatexCommand("\\cos^2\\theta"), true);
  assert.equal(mh.hasBareLatexCommand("\\ln(1+x)"), true);

  // (g) \lim guide item has no trailing space inside $...$
  ta.value = "";
  ta.setSelectionRange(0, 0);
  ta.focus();
  await clickExample(2, 0); // Section 3 ("极限、求和与微积分"), row 0 (\lim_{# \to \infty})
  assert.equal(ta.value, "$\\lim_{ \\to \\infty}$");
  assert.equal(ta.value.endsWith(" $"), false, "\\lim guide item must have no trailing space inside $...$");
});

H.test("1.3 '$' and 'Backspace' keydown auto-pairing on #lhDockAnswer", async () => {
  const { ctx, doc, makeEl, FakeEvent } = makeUiDomWindow();
  H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "ui"]);

  const ta = makeEl("textarea");
  ta.id = "lhDockAnswer";
  doc._registerElement(ta);
  ta.focus();

  const pressKey = (key, opts) => {
    const ev = new FakeEvent("keydown", Object.assign({ key, bubbles: true }, opts || {}));
    ta.dispatchEvent(ev);
    return ev;
  };

  // Empty -> auto-inserts $$ with caret at 1
  ta.value = "";
  ta.setSelectionRange(0, 0);
  let ev = pressKey("$");
  assert.equal(ev.defaultPrevented, true);
  assert.equal(ta.value, "$$");
  assert.equal(ta.selectionStart, 1);

  // Upgrade $|$ -> $$|$$
  ev = pressKey("$");
  assert.equal(ev.defaultPrevented, true);
  assert.equal(ta.value, "$$$$");
  assert.equal(ta.selectionStart, 2);

  // Whitespace / punctuation lookahead auto-inserts $$
  ta.value = "a b";
  ta.setSelectionRange(1, 1);
  ev = pressKey("$");
  assert.equal(ev.defaultPrevented, true);
  assert.equal(ta.value, "a$$ b");
  assert.equal(ta.selectionStart, 2);

  ta.value = "x,";
  ta.setSelectionRange(1, 1);
  ev = pressKey("$");
  assert.equal(ev.defaultPrevented, true);
  assert.equal(ta.value, "x$$,");
  assert.equal(ta.selectionStart, 2);

  // Stepping over closing $
  ta.value = "$x$";
  ta.setSelectionRange(2, 2);
  ev = pressKey("$");
  assert.equal(ev.defaultPrevented, true);
  assert.equal(ta.value, "$x$");
  assert.equal(ta.selectionStart, 3);

  // Wrapping selection keeps inner selection
  ta.value = "a + b";
  ta.setSelectionRange(0, 5);
  ev = pressKey("$");
  assert.equal(ev.defaultPrevented, true);
  assert.equal(ta.value, "$a + b$");
  assert.equal(ta.selectionStart, 1);
  assert.equal(ta.selectionEnd, 6);

  // Backspace inside empty $|$ deletes both $
  ta.value = "$$";
  ta.setSelectionRange(1, 1);
  ev = pressKey("Backspace");
  assert.equal(ev.defaultPrevented, true);
  assert.equal(ta.value, "");
  assert.equal(ta.selectionStart, 0);
  assert.equal(ta.selectionEnd, 0);

  // Backspace inside $$|$$ does NOT delete pair
  ta.value = "$$$$";
  ta.setSelectionRange(2, 2);
  ev = pressKey("Backspace");
  assert.equal(ev.defaultPrevented, false);
  assert.equal(ta.value, "$$$$");
});

H.test("1.4 wrapBareMathText, math-wrap-all-inline, and live preview update preserve list markers and wrap bare LaTeX on mixed lines", async () => {
  const { ctx, doc, makeEl, FakeEvent } = makeUiDomWindow();
  const LH = H.loadModules(ctx, ["prompts", "sanitize", "store", "llm", "ui"]);
  const mh = LH.ui._mathHelpers;

  assert.equal(
    mh.wrapBareMathText("1. 4\\cos^3\\theta - 3\\cos\\theta"),
    "1. $4\\cos^3\\theta - 3\\cos\\theta$"
  );
  assert.equal(
    mh.wrapBareMathText("- \\sin x + \\cos x\n(2) \\ln(1+x)"),
    "- $\\sin x + \\cos x$\n(2) $\\ln(1+x)$"
  );
  assert.equal(
    mh.wrapBareMathText("已知 $x > 0$，求 \\frac{1}{x} + \\sqrt{x}"),
    "已知 $x > 0$，求 $\\frac{1}{x} + \\sqrt{x}$"
  );
  assert.equal(
    mh.wrapBareMathText("$\\theta$$^{2}$"),
    "$\\theta^{2}$",
    "repairs accidental $$ collision"
  );
  assert.equal(
    mh.wrapBareMathText("```\n\\frac{1}{2}\n```\n\\frac{1}{3}"),
    "```\n\\frac{1}{2}\n```\n$\\frac{1}{3}$",
    "leaves fenced code untouched"
  );

  // Trigger via math-wrap-all-inline button click on #lhDockAnswer + live preview slot
  const ta = makeEl("textarea");
  ta.id = "lhDockAnswer";
  ta.value = "已知 $x > 0$，求 \\frac{1}{x}";
  ta.setSelectionRange(0, 0);
  doc._registerElement(ta);

  const preview = makeEl("div");
  preview.className = "lh-math-preview";
  preview.setAttribute("data-lh-preview-for", "lhDockAnswer");
  preview.setAttribute("hidden", "");
  doc.body.appendChild(ta);
  doc.body.appendChild(preview);

  ta.dispatchEvent(new FakeEvent("input", { bubbles: true }));
  assert.equal(preview.hasAttribute("hidden"), false, "live math preview becomes visible on input");
  assert.ok(preview.querySelector(".lh-math-preview-body"), "live preview body rendered for existing math span");
  assert.ok(preview.querySelector('[data-lh-action="math-wrap-all-inline"]'), "wrap button shown for remaining bare LaTeX");

  const btn = preview.querySelector('[data-lh-action="math-wrap-all-inline"]');
  btn.click();
  await flushTicks(2);
  assert.equal(ta.value, "已知 $x > 0$，求 $\\frac{1}{x}$");
  assert.equal(preview.querySelector('[data-lh-action="math-wrap-all-inline"]'), null, "wrap button clears once all bare LaTeX is wrapped");
});

/* ============================================================================
 * 2. Persistent posed question cards tests
 * ========================================================================== */

H.test("2.1 LH.view.projectView attaches posedQuestion (after cards), withdrawableAnswerId, and canWithdraw across probe/check/problem", async () => {
  const env = await setupFullHarnessEnv();
  const { LH } = env;

  const chat = {
    id: "c_proj_1",
    courseId: "j1ac",
    kind: "teach",
    phase: "teach",
    pending: {
      kind: "check",
      toolCallId: "tc_check_ok",
      toolName: "lh_pose_check",
      payload: { format: "code_fill", prompt: "Fill line" }
    },
    messages: [
      { id: "k1", role: "user", display: "kickoff", content: "Goal" },
      {
        id: "a1",
        role: "assistant",
        agentRole: "prober",
        reasoning: "Checking prereqs",
        content: "Probe question below",
        toolCalls: [
          {
            id: "tc_probe",
            name: "lh_pose_probe",
            arguments: {
              concept: "整除",
              format: "mcq",
              difficulty: "easy",
              prompt: "Which divides 12?",
              options: ["5", "4", "7"],
              correctIndex: 1
            }
          }
        ]
      },
      {
        id: "ans1",
        role: "tool",
        toolCallId: "tc_probe",
        display: "answer",
        answer: { questionKind: "probe", selectedIndex: 1, confidence: 80 }
      },
      {
        id: "a2",
        role: "assistant",
        agentRole: "teacher",
        reasoning: "Moving on",
        content: "Now complete this check",
        toolCalls: [
          {
            id: "tc_check_rej",
            name: "lh_pose_check",
            arguments: { stepClaim: "dup", format: "free", prompt: "Should be skipped" }
          },
          {
            id: "tc_check_ok",
            name: "lh_pose_check",
            arguments: JSON.stringify({
              nodeId: "n1",
              stepClaim: "Euclid Step",
              format: "code_fill",
              difficulty: "medium",
              prompt: "Complete gcd loop",
              knowledgePoints: [{ title: "Loop invariant", detail: "gcd(a,b)=gcd(b,a%b)" }]
            })
          }
        ]
      },
      {
        id: "rej_msg",
        role: "tool",
        toolCallId: "tc_check_rej",
        display: "hidden",
        content: JSON.stringify({ error: "Only one question allowed per turn" })
      }
    ]
  };

  const vm = LH.view.projectView(chat);
  assert.equal(vm.withdrawableAnswerId, "ans1");

  // Step 1: lh_pose_probe
  const probeStep = vm.items[1].steps[0];
  const keys1 = Object.keys(probeStep);
  assert.ok(keys1.indexOf("reasoning") < keys1.indexOf("content"));
  assert.ok(keys1.indexOf("content") < keys1.indexOf("cards"));
  assert.ok(keys1.indexOf("cards") < keys1.indexOf("posedQuestion"), "posedQuestion must come AFTER cards");
  assert.equal(probeStep.cards.length, 0, "posedQuestion must NOT be pushed into step.cards");
  assert.deepEqual(plain(probeStep.posedQuestion), {
    toolCallId: "tc_probe",
    toolName: "lh_pose_probe",
    kind: "probe",
    concept: "整除",
    stepClaim: "",
    title: "",
    format: "mcq",
    difficulty: "easy",
    isolated: false,
    isolatedTarget: "",
    prompt: "Which divides 12?",
    options: ["5", "4", "7"],
    knowledgePoints: [],
    isPendingActive: false
  });

  // Learner answer item carries canWithdraw = true
  const ansItem = vm.items[2];
  assert.equal(ansItem.type, "learner-answer");
  assert.equal(ansItem.canWithdraw, true);

  // Step 2: rejected duplicate skipped, parsed JSON string args for code_fill
  const checkStep = vm.items[3].steps[0];
  assert.equal(checkStep.posedQuestion.toolCallId, "tc_check_ok");
  assert.equal(checkStep.posedQuestion.format, "code_fill");
  assert.deepEqual(plain(checkStep.posedQuestion.knowledgePoints), [
    { title: "Loop invariant", detail: "gcd(a,b)=gcd(b,a%b)" }
  ]);
  assert.equal(checkStep.posedQuestion.isPendingActive, true);

  // Practice problem with isolated flag + statement
  const pracChat = {
    id: "c_proj_prac",
    courseId: "j1ac",
    kind: "practice",
    phase: "practice",
    pending: null,
    messages: [
      { id: "pk1", role: "user", display: "kickoff", content: "Practice" },
      {
        id: "pa1",
        role: "assistant",
        agentRole: "practitioner",
        content: "Try this drill",
        toolCalls: [
          {
            id: "tc_prob1",
            name: "lh_pose_problem",
            arguments: {
              title: "Isolate Step",
              type: "proof",
              difficulty: "hard",
              isolated: true,
              isolatedTarget: "整除传递性",
              statement: "Prove $a \\mid b \\land b \\mid c \\implies a \\mid c$."
            }
          }
        ]
      },
      {
        id: "pans1",
        role: "tool",
        toolCallId: "tc_prob1",
        display: "answer",
        answer: { questionKind: "problem", answer: "b=ka, c=mb => c=kma", confidence: 90 }
      }
    ]
  };
  const pvm = LH.view.projectView(pracChat);
  assert.equal(pvm.withdrawableAnswerId, "pans1");
  assert.equal(pvm.items[2].canWithdraw, true);
  const pStep = pvm.items[1].steps[0];
  assert.equal(pStep.posedQuestion.kind, "problem");
  assert.equal(pStep.posedQuestion.isolated, true);
  assert.equal(pStep.posedQuestion.isolatedTarget, "整除传递性");
  assert.equal(pStep.posedQuestion.prompt, "Prove $a \\mid b \\land b \\mid c \\implies a \\mid c$.");
  assert.equal(pStep.posedQuestion.isPendingActive, false);
});

H.test("2.2 UI renders .lh-posed-question-card persistently after submit & when dock collapsed, hides when dock expanded, preserves A/B/C MCQ order", async () => {
  const env = await setupFullHarnessEnv({ currentView: "harness" });
  const { LH, doc, renderCurrentView } = env;

  const opts = ["First Option (Orig A)", "Second Option (Orig B)", "Third Option (Orig C)"];
  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "MCQ Order & Persistence" });
  chat.phase = "probe";
  chat.pending = {
    kind: "probe",
    toolCallId: "tc_mcq_active",
    toolName: "lh_pose_probe",
    correctIndex: 2,
    payload: {
      concept: "余数",
      format: "mcq",
      difficulty: "medium",
      prompt: "Pick the third option",
      options: opts
    }
  };
  chat.messages = [
    { id: "k1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "a1",
      role: "assistant",
      agentRole: "prober",
      content: "Previous answered question",
      toolCalls: [
        {
          id: "tc_mcq_prev",
          name: "lh_pose_probe",
          arguments: {
            concept: "整除",
            format: "mcq",
            prompt: "Previous MCQ",
            options: opts,
            correctIndex: 2
          }
        }
      ]
    },
    {
      id: "ans1",
      role: "tool",
      toolCallId: "tc_mcq_prev",
      display: "answer",
      answer: { questionKind: "probe", toolCallId: "tc_mcq_prev", selectedIndex: 2, confidence: 85, graded: "correct" }
    },
    {
      id: "a2",
      role: "assistant",
      agentRole: "prober",
      content: "Active pending question",
      toolCalls: [
        {
          id: "tc_mcq_active",
          name: "lh_pose_probe",
          arguments: {
            concept: "余数",
            format: "mcq",
            difficulty: "medium",
            prompt: "Pick the third option",
            options: opts,
            correctIndex: 2
          }
        }
      ]
    }
  ];
  await LH.store.saveChat(chat);
  LH.ui.selectChat("j1ac", chat.id);
  renderCurrentView();

  // While dock is expanded: previous question card IS visible, active pending question card is HIDDEN
  let cards = doc.querySelectorAll(".lh-posed-question-card");
  assert.equal(cards.length, 1, "only answered previous question card renders while active dock is expanded");
  assert.equal(cards[0].getAttribute("data-lh-question-call-id"), "tc_mcq_prev");

  // Verify A, B, C original order in .lh-posed-question-card matches renderLearnerAnswerRecord (Option C -> Third Option)
  const optItems = cards[0].querySelectorAll(".lh-posed-q-option");
  assert.equal(optItems.length, 3);
  assert.ok(optItems[0].textContent.includes("A.") && optItems[0].textContent.includes("First Option (Orig A)"));
  assert.ok(optItems[1].textContent.includes("B.") && optItems[1].textContent.includes("Second Option (Orig B)"));
  assert.ok(optItems[2].textContent.includes("C.") && optItems[2].textContent.includes("Third Option (Orig C)"));
  const ansRec = doc.querySelector(".lh-learner-record");
  assert.ok(ansRec.textContent.includes("选项 C") && ansRec.textContent.includes("Third Option (Orig C)"));

  // Collapse dock -> active pending question card MUST appear in stream!
  const collapseBtn = doc.querySelector('[data-lh-action="toggle-dock-collapse"]');
  assert.ok(collapseBtn, "collapse button exists");
  collapseBtn.click();
  await flushTicks(2);
  cards = doc.querySelectorAll(".lh-posed-question-card");
  assert.equal(cards.length, 2, "collapsing dock reveals active posed question card in stream");
  assert.equal(cards[1].getAttribute("data-lh-question-call-id"), "tc_mcq_active");

  // Expand dock again, then clear chat.pending (simulating answer submission) -> card persists!
  doc.querySelector('[data-lh-action="toggle-dock-collapse"]').click();
  await flushTicks(2);
  assert.equal(doc.querySelectorAll(".lh-posed-question-card").length, 1);

  chat.pending = null;
  await LH.store.saveChat(chat);
  renderCurrentView();
  cards = doc.querySelectorAll(".lh-posed-question-card");
  assert.equal(cards.length, 2, "clearing chat.pending after submission keeps posed question card visible");

  // Practice view also renders .lh-posed-question-card with isolated banner and code_fill knowledgePoints
  env.ctx.APP.setView("harness-practice");
  const prac = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "practice", goal: "Practice Persistence" });
  prac.pending = null;
  prac.messages = [
    { id: "pk1", role: "user", display: "kickoff", content: "Practice" },
    {
      id: "pa1",
      role: "assistant",
      agentRole: "practitioner",
      content: "Practice task",
      toolCalls: [
        {
          id: "tc_prac_1",
          name: "lh_pose_problem",
          arguments: {
            title: "Code Fill",
            type: "code_fill",
            difficulty: "hard",
            isolated: true,
            isolatedTarget: "模逆元",
            statement: "Fill modular inverse helper",
            knowledgePoints: [{ title: "ExGCD", detail: "ax + my = 1" }]
          }
        }
      ]
    },
    {
      id: "pans_1",
      role: "tool",
      toolCallId: "tc_prac_1",
      display: "answer",
      answer: { questionKind: "problem", toolCallId: "tc_prac_1", answer: "return x % m;", confidence: 80 }
    }
  ];
  await LH.store.saveChat(prac);
  LH.ui.selectPracticeChat("j1ac", prac.id);
  renderCurrentView();

  const pracCard = doc.querySelector(".lh-posed-question-card.type-problem");
  assert.ok(pracCard, "_renderPracticeView renders .lh-posed-question-card.type-problem");
  assert.ok(pracCard.innerHTML.includes("前置概念隔离演练") && pracCard.innerHTML.includes("模逆元"));
  assert.ok(pracCard.querySelector(".lh-diff-pill").textContent.includes("hard"));
  assert.ok(pracCard.querySelector(".lh-posed-q-kp"), "code_fill knowledgePoints details rendered");
});

H.test("2.3 UI fallback without LH.view still renders .lh-posed-question-card (skipping rejected duplicates) and .lh-withdraw-btn", async () => {
  const env = await setupFullHarnessEnv({ withoutView: true, currentView: "harness" });
  const { LH, doc, renderCurrentView } = env;
  assert.equal(LH.view, undefined, "LH.view is intentionally omitted");

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "No-View Fallback" });
  chat.phase = "teach";
  chat.pending = null;
  chat.messages = [
    { id: "k1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "a1",
      role: "assistant",
      agentRole: "teacher",
      content: "Check question",
      toolCalls: [
        { id: "tc_rej", name: "lh_pose_check", arguments: { stepClaim: "rej", format: "free", prompt: "Rejected prompt" } },
        { id: "tc_ok", name: "lh_pose_check", arguments: JSON.stringify({ stepClaim: "Valid", format: "free", prompt: "Valid prompt" }) }
      ]
    },
    { id: "m_rej", role: "tool", toolCallId: "tc_rej", display: "hidden", content: JSON.stringify({ error: "duplicate" }) },
    { id: "m_ans", role: "tool", toolCallId: "tc_ok", display: "answer", answer: { questionKind: "check", toolCallId: "tc_ok", answer: "yes", confidence: 80 } }
  ];
  await LH.store.saveChat(chat);
  LH.ui.selectChat("j1ac", chat.id);
  renderCurrentView();

  const card = doc.querySelector(".lh-posed-question-card");
  assert.ok(card, "fallback renderStreamMessages renders posed question card");
  assert.equal(card.getAttribute("data-lh-question-call-id"), "tc_ok");
  assert.equal(card.textContent.includes("Rejected prompt"), false);
  assert.ok(doc.querySelector('.lh-learner-record [data-lh-action="withdraw-answer"]'), "fallback renders withdraw button");
});

/* ============================================================================
 * 3. Answer withdrawal & re-answering tests
 * ========================================================================== */

H.test("3.1 LH.store.deleteEvidence removes evidence, updates deriveState, and rolls back on backend delete error", async () => {
  const ctx = H.createContext({
    LearnHarness: { prompts: { DEFAULTS: { teacher: { system: "T" } } } }
  });
  const LH = H.loadModules(ctx, ["store"]);
  const backend = LH.store.createMemoryBackend();
  let failDelete = false;
  const origDelete = backend.delete.bind(backend);
  backend.delete = async (col, id) => {
    if (failDelete && col === "evidence") {
      throw new Error("Simulated backend delete failure");
    }
    return origDelete(col, id);
  };

  await LH.store.init({ backend });
  const events = [];
  LH.store.subscribe((ev) => events.push(ev));

  // No-op on falsy / missing id
  await LH.store.deleteEvidence("");
  await LH.store.deleteEvidence("non-existent-id");

  const rec = await LH.store.addEvidence({
    id: "ev_test_1",
    courseId: "j1ac",
    nodeRef: "n_bezout",
    outcome: "pass",
    confidence: 90
  });
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 1);
  assert.equal(LH.store.deriveState("j1ac", "n_bezout"), "held");

  // Failing backend delete rolls back cache + re-emits + rethrows
  failDelete = true;
  await assert.rejects(() => LH.store.deleteEvidence(rec.id), /Simulated backend delete failure/);
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 1, "rolled back into evidenceCache");
  assert.equal(LH.store.deriveState("j1ac", "n_bezout"), "held");

  // Successful delete removes from listEvidence and resets deriveState to unprobed
  failDelete = false;
  events.length = 0;
  await LH.store.deleteEvidence(rec.id);
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 0);
  assert.equal(LH.store.deriveState("j1ac", "n_bezout"), "unprobed");
  assert.ok(events.some((e) => e.topic === "evidence" && e.id === "ev_test_1"));
});

H.test("3.2 Mid-flight abort: withdrawAnswer while isRunning(chatId) is true aborts stream, restores chat & draft, and settling aborted submit does not clear draft", async () => {
  const env = await setupFullHarnessEnv({ currentView: "harness" });
  const { ctx, LH, doc, renderCurrentView } = env;

  let rejectFetch = null;
  let capturedSignal = null;
  let fetchCalledResolve = null;
  const fetchCalled = new Promise((r) => {
    fetchCalledResolve = r;
  });

  ctx.fetch = H.fakeFetch((_url, init) => {
    capturedSignal = init.signal;
    fetchCalledResolve();
    return new Promise((_resolve, reject) => {
      rejectFetch = reject;
      if (init.signal) {
        init.signal.addEventListener("abort", () => {
          const err = new Error("Aborted");
          err.name = "AbortError";
          reject(err);
        });
      }
    });
  });

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Midflight Withdraw" });
  chat.phase = "teach";
  chat.pending = {
    kind: "check",
    toolCallId: "tc_mid_1",
    toolName: "lh_pose_check",
    correctIndex: 1,
    payload: {
      nodeId: "n1",
      stepClaim: "线性组合",
      format: "mcq",
      prompt: "Choose correct option",
      options: ["Wrong", "Right"]
    }
  };
  chat.messages = [
    { id: "k1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "a1",
      role: "assistant",
      agentRole: "teacher",
      content: "Check step",
      toolCalls: [
        {
          id: "tc_mid_1",
          name: "lh_pose_check",
          arguments: { nodeId: "n1", stepClaim: "线性组合", format: "mcq", prompt: "Choose correct option", options: ["Wrong", "Right"], correctIndex: 1 }
        }
      ]
    }
  ];
  await LH.store.saveChat(chat);
  LH.ui.selectChat("j1ac", chat.id);
  renderCurrentView();

  // Select wrong radio (orig index 0) and set confidence + thinking
  const radios = doc.querySelectorAll('.lh-dock input[name="lhDockMcq"]');
  const wrongRadio = radios.find((r) => r.getAttribute("data-lh-orig-index") === "0");
  assert.ok(wrongRadio);
  wrongRadio.click();

  const confEl = doc.getElementById("lhDockConfidence");
  confEl.value = "88";
  confEl.dispatchEvent(new env.FakeEvent("input", { bubbles: true }));
  const thinkEl = doc.getElementById("lhDockThinking");
  thinkEl.value = "I thought option 0";
  thinkEl.dispatchEvent(new env.FakeEvent("input", { bubbles: true }));

  // Click submit -> triggers submitAnswer which hangs on fetch
  doc.querySelector('[data-lh-action="submit-answer"]').click();
  await fetchCalled;
  await flushTicks(4);

  assert.equal(LH.agent.isRunning(chat.id), true, "agent is running mid-flight");
  assert.equal(LH.agent.canWithdrawAnswer(chat.id), true);
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 1, "local MCQ grading recorded evidence");

  // Running bar must contain withdraw button
  const runningWithdrawBtn = doc.querySelector('.lh-running-bar [data-lh-action="withdraw-answer"]');
  assert.ok(runningWithdrawBtn, "withdraw button rendered inside .lh-running-bar");

  // Click withdraw while in-flight
  runningWithdrawBtn.click();
  await flushTicks(8);

  assert.equal(capturedSignal.aborted, true, "in-flight fetch AbortSignal was aborted");
  assert.equal(LH.agent.isRunning(chat.id), false, "isRunning cleared immediately");
  const afterWithdraw = LH.store.getChat(chat.id);
  assert.ok(afterWithdraw.pending && afterWithdraw.pending.toolCallId === "tc_mid_1", "pending restored");
  assert.equal(afterWithdraw.pending.answeredOnce, undefined, "pre-answer pending preserved");
  assert.equal(afterWithdraw.messages.some((m) => m.display === "answer"), false, "answer message removed");
  assert.equal(afterWithdraw.outcomes.length, 0, "new outcome rolled back");
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 0, "new local evidence deleted");

  // Restored dock UI has confidence 88, thinking, and selected orig index 0
  assert.equal(doc.getElementById("lhDockConfidence").value, "88");
  assert.equal(doc.getElementById("lhDockThinking").value, "I thought option 0");
  const restoredWrong = doc.querySelectorAll('.lh-dock input[name="lhDockMcq"]').find((r) => r.getAttribute("data-lh-orig-index") === "0");
  assert.equal(restoredWrong.checked, true, "selected radio restored in dock");

  // Ensure settling aborted fetch (if not already) + extra ticks does NOT wipe restored dockDrafts or chat.pending!
  if (rejectFetch) {
    try {
      rejectFetch(Object.assign(new Error("late abort"), { name: "AbortError" }));
    } catch (_) {
      /* already rejected */
    }
  }
  await flushTicks(10);

  const afterSettle = LH.store.getChat(chat.id);
  assert.ok(afterSettle.pending && afterSettle.pending.toolCallId === "tc_mid_1");
  assert.equal(doc.getElementById("lhDockThinking").value, "I thought option 0", "restored draft survived aborted submit settlement");

  // Now immediately re-submit with the RIGHT answer (orig index 1) on a fresh fetch!
  ctx.fetch = H.fakeFetch(() =>
    H.sseResponse(
      H.assistantSse({
        content: "Great correction!",
        toolCalls: [{ id: "tc_goal", name: "lh_goal_reached", arguments: { synthesis: "Done!" } }]
      })
    )
  );
  const rightRadio = doc.querySelectorAll('.lh-dock input[name="lhDockMcq"]').find((r) => r.getAttribute("data-lh-orig-index") === "1");
  rightRadio.click();
  doc.querySelector('[data-lh-action="submit-answer"]').click();
  await flushTicks(12);

  assertAllRequestsPaired(ctx.fetch);
  assert.equal(LH.store.getChat(chat.id).phase, "completed");
});

H.test("3.3 Post-response rollback across lh_probe_done, lh_plan_init, lh_goal_reached, and lh_conclude_problem + strict pairing on resubmit", async () => {
  const env = await setupFullHarnessEnv({ currentView: "harness" });
  const { ctx, LH } = env;

  // Case A: probe -> submitAnswer -> prober calls lh_probe_done -> teacher (same turn) calls lh_plan_init + lh_pose_check
  // -> withdraw restores phase="probe", bracket=null, plan=null, outcomes/evidence
  let step = 0;
  ctx.fetch = H.fakeFetch(() => {
    step++;
    if (step === 1) {
      return H.sseResponse(
        H.assistantSse({
          content: "Probing...",
          toolCalls: [
            {
              id: "tc_p1",
              name: "lh_pose_probe",
              arguments: { concept: "整除", format: "mcq", prompt: "2 divides 6?", options: ["No", "Yes"], correctIndex: 1 }
            }
          ]
        })
      );
    }
    if (step === 2) {
      // Prober finishes probe -> agent automatically continues as teacher in the same turn (step === 3)
      return H.sseResponse(
        H.assistantSse({
          content: "Moving to tutor",
          toolCalls: [
            { id: "tc_pd", name: "lh_probe_done", arguments: { concreteGoal: "Bezout", held: ["整除"], edge: ["组合"] } }
          ]
        })
      );
    }
    if (step === 3) {
      return H.sseResponse(
        H.assistantSse({
          content: "Here is our plan and first check.",
          toolCalls: [
            {
              id: "tc_pl",
              name: "lh_plan_init",
              arguments: {
                goalTitle: "Bezout",
                nodes: [
                  { id: "n1", title: "Combo", deps: [] },
                  { id: "n2", title: "Bezout", deps: ["n1"] }
                ]
              }
            },
            { id: "tc_c1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "d|ax+by", format: "free", prompt: "Why?" } }
          ]
        })
      );
    }
    if (step === 4) {
      // Resubmitted probe answer leads to probe_done -> step 5 plan + check
      return H.sseResponse(
        H.assistantSse({
          content: "Great, moving to teach",
          toolCalls: [{ id: "tc_pd2", name: "lh_probe_done", arguments: { concreteGoal: "Bezout", held: ["整除"], edge: ["组合"] } }]
        })
      );
    }
    if (step === 5) {
      return H.sseResponse(
        H.assistantSse({
          content: "Check step",
          toolCalls: [
            {
              id: "tc_pl2",
              name: "lh_plan_init",
              arguments: {
                goalTitle: "Bezout",
                nodes: [
                  { id: "n1", title: "Combo", deps: [] },
                  { id: "n2", title: "Bezout", deps: ["n1"] }
                ]
              }
            },
            { id: "tc_c2", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "d|ax+by", format: "mcq", prompt: "Check?", options: ["No", "Yes"], correctIndex: 1 } }
          ]
        })
      );
    }
    // Step 6: check answer leads to lh_goal_reached
    return H.sseResponse(
      H.assistantSse({
        content: "Goal reached!",
        toolCalls: [{ id: "tc_gr", name: "lh_goal_reached", arguments: { synthesis: "Mastered" } }]
      })
    );
  });

  const teachChat = await LH.agent.startTeach({ courseId: "j1ac", chapterKey: "ch5", goal: "Bezout" });
  assert.equal(teachChat.phase, "probe");
  await LH.agent.submitAnswer(teachChat.id, { selectedIndex: 0, confidence: 60, action: "answer" });
  let cur = LH.store.getChat(teachChat.id);
  assert.equal(cur.phase, "teach");
  assert.ok(cur.bracket && cur.plan);
  assert.equal(cur.pending.toolCallId, "tc_c1");
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 1);

  await LH.agent.withdrawAnswer(teachChat.id);
  cur = LH.store.getChat(teachChat.id);
  assert.equal(cur.phase, "probe");
  assert.equal(cur.bracket, null);
  assert.equal(cur.plan, null);
  assert.equal(cur.pending.toolCallId, "tc_p1");
  assert.equal(cur.outcomes.length, 0);
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 0);

  // Re-submit corrected probe answer -> advances to teach (tc_c2), all wire messages strictly paired
  await LH.agent.submitAnswer(teachChat.id, { selectedIndex: 1, confidence: 95, action: "answer" });
  cur = LH.store.getChat(teachChat.id);
  assert.equal(cur.phase, "teach");
  assert.equal(cur.pending.toolCallId, "tc_c2");
  assertAllRequestsPaired(ctx.fetch);

  // Submit check answer (first ask hint so prevEvidenceRecords/outcome path isn't empty? Or direct MCQ -> goal_reached -> withdraw restores teach!)
  await LH.agent.submitAnswer(teachChat.id, { selectedIndex: 1, confidence: 90, action: "answer" });
  cur = LH.store.getChat(teachChat.id);
  assert.equal(cur.phase, "completed");
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 2);
  assertAllRequestsPaired(ctx.fetch);

  await LH.agent.withdrawAnswer(teachChat.id);
  cur = LH.store.getChat(teachChat.id);
  assert.equal(cur.phase, "teach", "lh_goal_reached rolled back cleanly to teach");
  assert.equal(cur.pending.toolCallId, "tc_c2");
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 1, "check evidence deleted while probe evidence preserved");

  // Case A2: prevEvidenceRecords restoration when an existing local evidence record is overwritten and then withdrawn
  const existingEv = LH.store.listEvidence({ courseId: "j1ac" })[0];
  assert.ok(existingEv, "probe evidence exists");
  cur.outcomes.push({
    nodeId: "n1",
    kind: "check",
    toolCallId: "tc_c2",
    outcome: "fail",
    confidence: 30,
    source: "local",
    evidenceId: existingEv.id,
    at: existingEv.at
  });
  await LH.store.saveChat(cur);
  await LH.agent.submitAnswer(teachChat.id, { selectedIndex: 1, confidence: 99, action: "answer" });
  const overwrittenEv = LH.store.listEvidence({ courseId: "j1ac" }).find((e) => e.id === existingEv.id);
  assert.equal(overwrittenEv.confidence, 99);
  assert.equal(overwrittenEv.outcome, "pass");

  await LH.agent.withdrawAnswer(teachChat.id);
  const restoredEv = LH.store.listEvidence({ courseId: "j1ac" }).find((e) => e.id === existingEv.id);
  assert.equal(restoredEv.confidence, existingEv.confidence, "prevEvidenceRecords restored previous confidence");
  assert.equal(restoredEv.outcome, existingEv.outcome, "prevEvidenceRecords restored previous outcome");

  // Clean up teach evidence before practice test
  for (const ev of LH.store.listEvidence({ courseId: "j1ac" })) {
    await LH.store.deleteEvidence(ev.id);
  }

  // Case B: Practice mode lh_conclude_problem -> withdraw restores acceptedQuestions.concluded = false & deletes conclusion evidence
  let pStep = 0;
  ctx.fetch = H.fakeFetch(() => {
    pStep++;
    if (pStep === 1) {
      return H.sseResponse(
        H.assistantSse({
          content: "Solve this",
          toolCalls: [
            {
              id: "tc_prob1",
              name: "lh_pose_problem",
              arguments: { title: "GCD", type: "calc", statement: "gcd(12, 18) = ?", solution: "6" }
            }
          ]
        })
      );
    }
    if (pStep === 2) {
      return H.sseResponse(
        H.assistantSse({
          content: "Concluded",
          toolCalls: [
            { id: "tc_conc1", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "Good", recallCue: "Euclidean" } }
          ]
        })
      );
    }
    return H.sseResponse(H.assistantSse({ content: "Re-evaluated!", toolCalls: [{ id: "tc_conc2", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "Verified", recallCue: "Euclid" } }] }));
  });

  const pracChat = await LH.agent.startPractice({ courseId: "j1ac", chapterKey: "ch5", goal: "Practice GCD" });
  assert.equal(pracChat.acceptedQuestions.length, 1);
  assert.equal(pracChat.acceptedQuestions[0].concluded, false);

  await LH.agent.submitAnswer(pracChat.id, { answer: "6", confidence: 90, action: "answer" });
  let pracAfter = LH.store.getChat(pracChat.id);
  assert.equal(pracAfter.acceptedQuestions[0].concluded, true);
  assert.equal(pracAfter.pending, null);
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 1);

  await LH.agent.withdrawAnswer(pracChat.id);
  pracAfter = LH.store.getChat(pracChat.id);
  assert.equal(pracAfter.acceptedQuestions[0].concluded, false, "concluded flag rolled back");
  assert.equal(pracAfter.pending.toolCallId, "tc_prob1");
  assert.equal(pracAfter.outcomes.length, 0);
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).length, 0);

  await LH.agent.submitAnswer(pracChat.id, { answer: "gcd(12,18)=6", confidence: 98, action: "answer" });
  assertAllRequestsPaired(ctx.fetch);
  assert.equal(LH.store.getChat(pracChat.id).acceptedQuestions[0].concluded, true);
});

H.test("3.4 Accidental 'dont-know' UI click + withdraw-answer restores pre-click typed answer, selectedIndex, and confidence", async () => {
  const env = await setupFullHarnessEnv({ currentView: "harness" });
  const { ctx, LH, doc, renderCurrentView } = env;

  ctx.fetch = H.fakeFetch(() => H.sseResponse(H.assistantSse({ content: "Let's review from basics." })));

  // Part A: Free-text answer + confidence + thinking
  const chatFree = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "DontKnow Free" });
  chatFree.phase = "teach";
  chatFree.pending = {
    kind: "check",
    toolCallId: "tc_dk_free",
    toolName: "lh_pose_check",
    payload: { nodeId: "n1", stepClaim: "S1", format: "free", prompt: "Explain Bezout" }
  };
  chatFree.messages = [
    { id: "k1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "a1",
      role: "assistant",
      agentRole: "teacher",
      content: "Explain it",
      toolCalls: [{ id: "tc_dk_free", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S1", format: "free", prompt: "Explain Bezout" } }]
    }
  ];
  await LH.store.saveChat(chatFree);
  LH.ui.selectChat("j1ac", chatFree.id);
  renderCurrentView();

  const ansEl = doc.getElementById("lhDockAnswer");
  ansEl.value = "d = ax + by";
  ansEl.dispatchEvent(new env.FakeEvent("input", { bubbles: true }));
  const confEl = doc.getElementById("lhDockConfidence");
  confEl.value = "72";
  confEl.dispatchEvent(new env.FakeEvent("input", { bubbles: true }));
  const thinkEl = doc.getElementById("lhDockThinking");
  thinkEl.value = "Halfway through proof";
  thinkEl.dispatchEvent(new env.FakeEvent("input", { bubbles: true }));

  doc.querySelector('[data-lh-action="dont-know"]').click();
  await flushTicks(8);

  const afterDk = LH.store.getChat(chatFree.id);
  const dkAnsMsg = afterDk.messages.find((m) => m.display === "answer");
  assert.equal(dkAnsMsg.answer.action, "dont_know");
  assert.equal(dkAnsMsg.answer.answer, "");
  assert.equal(dkAnsMsg.answer.confidence, 0);

  const withdrawBtn = doc.querySelector('.lh-learner-record [data-lh-action="withdraw-answer"]');
  assert.ok(withdrawBtn, "withdraw button rendered in .lh-learner-record");
  withdrawBtn.click();
  await flushTicks(8);

  assert.equal(doc.getElementById("lhDockAnswer").value, "d = ax + by", "pre-click typed answer restored");
  assert.equal(doc.getElementById("lhDockConfidence").value, "72", "pre-click confidence restored");
  assert.equal(doc.getElementById("lhDockThinking").value, "Halfway through proof", "thinking restored");

  // Part B: MCQ selectedIndex + confidence preserved across accidental dont-know -> withdraw-answer
  const chatMcq = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "DontKnow MCQ" });
  chatMcq.phase = "probe";
  chatMcq.pending = {
    kind: "probe",
    toolCallId: "tc_dk_mcq",
    toolName: "lh_pose_probe",
    correctIndex: 1,
    payload: { concept: "整除", format: "mcq", prompt: "Pick B", options: ["Opt A", "Opt B", "Opt C"] }
  };
  chatMcq.messages = [
    { id: "k2", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "a2",
      role: "assistant",
      agentRole: "prober",
      content: "Pick one",
      toolCalls: [{ id: "tc_dk_mcq", name: "lh_pose_probe", arguments: { concept: "整除", format: "mcq", prompt: "Pick B", options: ["Opt A", "Opt B", "Opt C"], correctIndex: 1 } }]
    }
  ];
  await LH.store.saveChat(chatMcq);
  LH.ui.selectChat("j1ac", chatMcq.id);
  renderCurrentView();

  const radioB = doc.querySelectorAll('.lh-dock input[name="lhDockMcq"]').find((r) => r.getAttribute("data-lh-orig-index") === "1");
  radioB.click();
  const mcqConf = doc.getElementById("lhDockConfidence");
  mcqConf.value = "81";
  mcqConf.dispatchEvent(new env.FakeEvent("input", { bubbles: true }));

  doc.querySelector('[data-lh-action="dont-know"]').click();
  await flushTicks(8);

  doc.querySelector('.lh-learner-record [data-lh-action="withdraw-answer"]').click();
  await flushTicks(8);

  const restoredB = doc.querySelectorAll('.lh-dock input[name="lhDockMcq"]').find((r) => r.getAttribute("data-lh-orig-index") === "1");
  assert.equal(restoredB.checked, true, "pre-dont-know MCQ selectedIndex restored");
  assert.equal(doc.getElementById("lhDockConfidence").value, "81", "pre-dont-know MCQ confidence restored");
});

H.test("3.5 Legacy fallback (answer message without _rollback) reconstructs pending & recomputes phase/bracket/plan/outcomes", async () => {
  const env = await setupFullHarnessEnv();
  const { LH } = env;

  const evKeep = await LH.store.addEvidence({
    id: "ev_legacy_keep",
    courseId: "j1ac",
    nodeRef: "n0",
    outcome: "pass",
    confidence: 85
  });
  const evDrop = await LH.store.addEvidence({
    id: "ev_legacy_drop",
    courseId: "j1ac",
    nodeRef: "n1",
    outcome: "fail",
    confidence: 40
  });

  const legacyChat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Legacy Fallback" });
  legacyChat.phase = "completed";
  legacyChat.pending = null;
  legacyChat.bracket = { concreteGoal: "Old", held: ["A"], edge: ["B"], notes: "" };
  legacyChat.plan = { goalTitle: "Plan", nodes: [{ id: "n1", title: "N1", deps: [] }] };
  legacyChat.summary = "Stale summary referencing removed msg";
  legacyChat.summaryThroughId = "ans_legacy";
  legacyChat.acceptedQuestions = [
    { toolCallId: "tc_leg_probe", kind: "probe", concluded: false },
    { toolCallId: "tc_leg_check", kind: "check", concluded: false }
  ];
  legacyChat.outcomes = [
    { toolCallId: "tc_leg_probe", outcome: "pass", confidence: 85, evidenceId: evKeep.id },
    { toolCallId: "tc_leg_check", outcome: "fail", confidence: 40, evidenceId: evDrop.id }
  ];
  legacyChat.processedSubmissions = ["sub_legacy_1"];
  legacyChat.messages = [
    { id: "k1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "a1",
      role: "assistant",
      agentRole: "prober",
      content: "Probe",
      toolCalls: [{ id: "tc_leg_probe", name: "lh_pose_probe", arguments: { concept: "整除", format: "free", prompt: "Q0" } }]
    },
    { id: "ans0", role: "tool", toolCallId: "tc_leg_probe", display: "answer", answer: { questionKind: "probe", answer: "ok" } },
    {
      id: "a2",
      role: "assistant",
      agentRole: "prober",
      content: "Done",
      toolCalls: [{ id: "tc_pd", name: "lh_probe_done", arguments: { concreteGoal: "G", held: ["H"], edge: ["E"] } }]
    },
    { id: "h_pd", role: "tool", toolCallId: "tc_pd", display: "hidden", content: "{}" },
    {
      id: "a3",
      role: "assistant",
      agentRole: "teacher",
      content: "Plan and check",
      toolCalls: [
        { id: "tc_pl", name: "lh_plan_init", arguments: { goalTitle: "Plan", nodes: [{ id: "n1", title: "N1", deps: [] }] } },
        {
          id: "tc_leg_check",
          name: "lh_pose_check",
          arguments: { nodeId: "n1", stepClaim: "Claim 1", format: "mcq", prompt: "Check?", options: ["X", "Y"], correctIndex: 1 }
        }
      ]
    },
    { id: "h_pl", role: "tool", toolCallId: "tc_pl", display: "hidden", content: "{\"ok\":true}" },
    // Legacy answer message WITHOUT _rollback
    {
      id: "ans_legacy",
      role: "tool",
      toolCallId: "tc_leg_check",
      display: "answer",
      answer: { questionKind: "check", toolCallId: "tc_leg_check", submissionId: "sub_legacy_1", selectedIndex: 0, confidence: 40 }
    },
    {
      id: "a4",
      role: "assistant",
      agentRole: "teacher",
      content: "Done!",
      toolCalls: [{ id: "tc_gr", name: "lh_goal_reached", arguments: { synthesis: "Done" } }]
    }
  ];
  await LH.store.saveChat(legacyChat);

  assert.equal(LH.agent.canWithdrawAnswer(legacyChat.id), true);
  await LH.agent.withdrawAnswer(legacyChat.id);

  const restored = LH.store.getChat(legacyChat.id);
  assert.equal(restored.phase, "teach", "phase recomputed back from completed to teach");
  assert.ok(restored.bracket && restored.bracket.concreteGoal === "G", "bracket preserved from kept lh_probe_done");
  assert.ok(restored.plan && restored.plan.goalTitle === "Plan", "plan preserved from kept lh_plan_init");
  assert.equal(restored.summary, null, "stale summary cleared when summaryThroughId was removed");
  assert.equal(restored.summaryThroughId, null);
  assert.equal(restored.pending.toolCallId, "tc_leg_check");
  assert.equal(restored.pending.correctIndex, 1, "correctIndex kept on pending");
  assert.equal("correctIndex" in restored.pending.payload, false, "correctIndex stripped from pending.payload");
  assert.equal(restored.pending.answeredOnce, false);
  assert.deepEqual(restored.processedSubmissions, []);
  assert.equal(restored.outcomes.length, 1);
  assert.equal(restored.outcomes[0].toolCallId, "tc_leg_probe");
  assert.equal(LH.store.listEvidence({ courseId: "j1ac" }).map((e) => e.id).join(","), "ev_legacy_keep");

  // Re-submit corrected answer on restored legacy chat -> wire messages strictly paired!
  env.ctx.fetch = H.fakeFetch(() =>
    H.sseResponse(H.assistantSse({ content: "Done!", toolCalls: [{ id: "tc_gr2", name: "lh_goal_reached", arguments: { synthesis: "OK" } }] }))
  );
  await LH.agent.submitAnswer(legacyChat.id, { selectedIndex: 1, confidence: 92, action: "answer" });
  assertAllRequestsPaired(env.ctx.fetch);
  assertPaired(LH.view.toLlmMessages(LH.store.getChat(legacyChat.id)));

  // Legacy fallback for free-kind answer without _rollback
  const freeLegacy = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Free Legacy" });
  freeLegacy.phase = "teach";
  freeLegacy.pending = null;
  freeLegacy.messages = [
    { id: "fk1", role: "user", display: "kickoff", content: "Goal" },
    { id: "fa1", role: "assistant", agentRole: "teacher", content: "Ask freely" },
    { id: "fans1", role: "user", display: "answer", answer: { questionKind: "free", prompt: "Ask freely", answer: "draft", confidence: 65 } },
    { id: "fa2", role: "assistant", agentRole: "teacher", content: "Partial", aborted: true }
  ];
  await LH.store.saveChat(freeLegacy);
  assert.equal(LH.agent.canWithdrawAnswer(freeLegacy.id), true);
  await LH.agent.withdrawAnswer(freeLegacy.id);
  const freeRestored = LH.store.getChat(freeLegacy.id);
  assert.equal(freeRestored.pending.kind, "free");
  assert.equal(freeRestored.pending.payload.prompt, "Ask freely");
});

H.test("3.6 Withdraw button appears in .lh-learner-record, .lh-running-bar, .lh-stopped-banner, .lh-session-err and disappears after followup or practice-next", async () => {
  const env = await setupFullHarnessEnv({ currentView: "harness" });
  const { ctx, LH, doc, renderCurrentView } = env;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Banner Buttons" });
  chat.phase = "teach";
  chat.status = "idle";
  chat.pending = null;
  chat.messages = [
    { id: "k1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "a1",
      role: "assistant",
      agentRole: "teacher",
      content: "Check",
      toolCalls: [{ id: "tc_b1", name: "lh_pose_check", arguments: { nodeId: "n1", stepClaim: "S", format: "free", prompt: "Q?" } }]
    },
    {
      id: "ans_b1",
      role: "tool",
      toolCallId: "tc_b1",
      display: "answer",
      answer: { questionKind: "check", toolCallId: "tc_b1", answer: "My ans", confidence: 70 }
    },
    { id: "a2", role: "assistant", agentRole: "teacher", content: "Aborted partial", aborted: true }
  ];
  await LH.store.saveChat(chat);
  LH.ui.selectChat("j1ac", chat.id);

  // 1. Idle stopped state -> appears in .lh-learner-record and .lh-stopped-banner
  renderCurrentView();
  assert.ok(doc.querySelector('.lh-learner-record [data-lh-action="withdraw-answer"]'), "withdraw button in .lh-learner-record");
  assert.ok(doc.querySelector('.lh-stopped-banner [data-lh-action="withdraw-answer"]'), "withdraw button in .lh-stopped-banner");

  // 2. Error state -> appears in .lh-session-err
  chat.status = "error";
  chat.lastError = { kind: "network", message: "Network timeout" };
  await LH.store.saveChat(chat);
  renderCurrentView();
  assert.ok(doc.querySelector('.lh-session-err [data-lh-action="withdraw-answer"]'), "withdraw button in .lh-session-err");

  // 3. Running state (practice view too) -> appears in .lh-running-bar
  env.ctx.APP.setView("harness-practice");
  const prac = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "practice", goal: "Prac Banners" });
  prac.phase = "practice";
  prac.pending = null;
  prac.messages = [
    { id: "pk1", role: "user", display: "kickoff", content: "Practice" },
    {
      id: "pa1",
      role: "assistant",
      agentRole: "practitioner",
      content: "Problem",
      toolCalls: [{ id: "tc_pb1", name: "lh_pose_problem", arguments: { title: "P", type: "calc", statement: "1+1?" } }]
    },
    {
      id: "pans_1",
      role: "tool",
      toolCallId: "tc_pb1",
      display: "answer",
      answer: { questionKind: "problem", toolCallId: "tc_pb1", answer: "2", confidence: 90 }
    },
    {
      id: "pa2",
      role: "assistant",
      agentRole: "practitioner",
      content: "Solved!",
      toolCalls: [{ id: "tc_conc", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "Nice", recallCue: "Add" } }]
    }
  ];
  await LH.store.saveChat(prac);
  LH.ui.selectPracticeChat("j1ac", prac.id);

  // First verify follow-up message clears withdrawability in teach chat
  let resolveTeachHang;
  let teachFetchEntered;
  const teachFetchPromise = new Promise((r) => {
    teachFetchEntered = r;
  });
  ctx.fetch = H.fakeFetch((_u, _i, _b, callIdx) => {
    if (callIdx === 0) {
      teachFetchEntered();
      return new Promise((r) => {
        resolveTeachHang = () => r(H.sseResponse(H.assistantSse({ content: "Followup reply" })));
      });
    }
    return H.sseResponse(H.assistantSse({ content: "Followup done" }));
  });

  env.ctx.APP.setView("harness");
  chat.status = "idle";
  chat.lastError = null;
  chat.phase = "completed";
  await LH.store.saveChat(chat);
  renderCurrentView();
  assert.ok(doc.querySelector('.lh-learner-record [data-lh-action="withdraw-answer"]'));

  const fuPromise = LH.agent.sendMessage(chat.id, "Can you give another example?");
  await teachFetchPromise;
  // While running after followup user message, withdrawability is already false!
  renderCurrentView();
  assert.equal(LH.agent.canWithdrawAnswer(chat.id), false, "followup user message blocks withdrawal");
  assert.equal(LH.view.projectView(LH.store.getChat(chat.id)).withdrawableAnswerId, null);
  assert.equal(doc.querySelector('[data-lh-action="withdraw-answer"]'), null, "withdraw button disappears after followup");
  resolveTeachHang();
  await fuPromise;

  // Practice running state -> .lh-running-bar shows withdraw-answer
  env.ctx.APP.setView("harness-practice");
  renderCurrentView();
  assert.ok(doc.querySelector('.lh-learner-record [data-lh-action="withdraw-answer"]'), "practice answer withdrawable before nextProblem");

  let resolvePracHang;
  let pracFetchEntered;
  const pracFetchPromise = new Promise((r) => {
    pracFetchEntered = r;
  });
  ctx.fetch = H.fakeFetch((_u, _i, _b, callIdx) => {
    if (callIdx === 0) {
      pracFetchEntered();
      return new Promise((r) => {
        resolvePracHang = () =>
          r(
            H.sseResponse(
              H.assistantSse({
                content: "Retried conclusion!",
                toolCalls: [{ id: "tc_conc_retry", name: "lh_conclude_problem", arguments: { outcome: "solved", feedback: "Nice", recallCue: "Add" } }]
              })
            )
          );
      });
    }
    return H.sseResponse(
      H.assistantSse({
        content: "Problem",
        toolCalls: [{ id: "tc_pb_fallback", name: "lh_pose_problem", arguments: { title: "P", type: "calc", statement: "1+1?" } }]
      })
    );
  });
  const pracRetryPromise = LH.agent.retry(prac.id);
  await pracFetchPromise;
  renderCurrentView();
  assert.ok(doc.querySelector('.lh-running-bar [data-lh-action="withdraw-answer"]'), "practice .lh-running-bar shows withdraw-answer");
  resolvePracHang();
  await pracRetryPromise;

  // Verify practice-next clears withdrawability in practice chat
  ctx.fetch = H.fakeFetch(() =>
    H.sseResponse(
      H.assistantSse({
        content: "Problem 2",
        toolCalls: [{ id: "tc_pb2", name: "lh_pose_problem", arguments: { title: "P2", type: "calc", statement: "2+2?" } }]
      })
    )
  );
  await LH.agent.nextProblem(prac.id);
  renderCurrentView();
  assert.equal(LH.agent.canWithdrawAnswer(prac.id), false, "practice-next blocks withdrawal of previous problem answer");
  assert.equal(doc.querySelector('[data-lh-action="withdraw-answer"]'), null, "withdraw button disappears after practice-next");
  await assert.rejects(() => LH.agent.withdrawAnswer(prac.id), /当前没有可撤回的作答记录/);
});

/* ============================================================================
 * 4. Thinking-only / rejected step status notes & questionless free recovery
 * ========================================================================== */

H.test("4.1 Workbench renders muted status notes for internal/rejected/empty steps and error+retry banner instead of bare free dock", async () => {
  const env = await setupFullHarnessEnv({ currentView: "harness" });
  const { LH, doc, renderCurrentView } = env;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Diagnosis Failure" });
  chat.phase = "probe";
  chat.status = "error";
  chat.pending = null;
  chat.lastError = { kind: "tool_validation", message: "模型连续多次生成不符合规范的题目调用，未能提出有效问题，请点击重试。（bad args）" };
  chat.messages = [
    { id: "k1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "a1",
      role: "assistant",
      agentRole: "prober",
      content: "",
      reasoning: "Look up theorem",
      toolCalls: [{ id: "tc_lk", name: "lh_lookup_course", arguments: { chapterKey: "ch5" } }]
    },
    { id: "t1", role: "tool", toolCallId: "tc_lk", toolName: "lh_lookup_course", display: "hidden", content: "[]" },
    {
      id: "a2",
      role: "assistant",
      agentRole: "prober",
      content: "",
      reasoning: "Rejected probe thought",
      toolCalls: [{ id: "tc_bad", name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "Q?" } }]
    },
    { id: "t2", role: "tool", toolCallId: "tc_bad", toolName: "lh_pose_probe", display: "hidden", content: JSON.stringify({ error: "bad args" }) },
    { id: "a3", role: "assistant", agentRole: "prober", content: "", reasoning: "Empty failed thought", failed: true }
  ];
  await LH.store.saveChat(chat);
  LH.ui.selectChat("j1ac", chat.id);
  renderCurrentView();

  assert.ok(doc.querySelector(".lh-turn-status.is-internal"), "lookup-only step renders internal status note");
  assert.ok(doc.querySelector(".lh-turn-status.is-rejected"), "rejected-only step renders rejected status note");
  assert.ok(doc.querySelector(".lh-turn-status.is-empty"), "empty failed step renders empty status note");
  assert.equal(doc.querySelectorAll(".lh-think-details").length, 3, "thinking blocks stay collapsible and inspectable");
  assert.equal(doc.querySelector(".lh-dock"), null, "no bare free dock rendered when status is error and pending is null");
  const errBanner = doc.querySelector(".lh-session-err");
  assert.ok(errBanner && errBanner.textContent.includes("bad args"), "error banner surfaces validation reason");
  assert.ok(errBanner.querySelector('[data-lh-action="retry-chat"]'), "error banner provides retry button");
});

H.test("4.2 Legacy persisted questionless free dock shows recovery banner + retry-turn, while prose-backed free dock stays unchanged", async () => {
  const env = await setupFullHarnessEnv({ currentView: "harness" });
  const { LH, doc, renderCurrentView } = env;

  // Legacy broken chat: free pending with empty prompt and thinking-only assistant turn
  const broken = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Legacy Free Broken" });
  broken.phase = "probe";
  broken.status = "idle";
  broken.pending = { kind: "free", toolCallId: null, toolName: null, payload: { prompt: "" }, answeredOnce: true, askedAt: 1 };
  broken.messages = [
    { id: "bk1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "ba1",
      role: "assistant",
      agentRole: "prober",
      content: "",
      reasoning: "Rejected thought",
      toolCalls: [{ id: "tc_b1", name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "Q?" } }]
    },
    { id: "bt1", role: "tool", toolCallId: "tc_b1", toolName: "lh_pose_probe", display: "hidden", content: JSON.stringify({ error: "rejected" }) }
  ];
  await LH.store.saveChat(broken);
  LH.ui.selectChat("j1ac", broken.id);
  renderCurrentView();

  assert.ok(doc.querySelector(".lh-dock.type-free .lh-free-recovery-banner"), "questionless legacy free dock renders recovery banner");
  assert.ok(doc.querySelector('.lh-dock.type-free [data-lh-action="retry-turn"]'), "questionless legacy free dock provides Retry Step button");

  // Legitimate prose-backed free turn: assistant wrote a visible plain-text question -> no recovery banner / no retry-turn button
  const legit = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Legit Free" });
  legit.phase = "probe";
  legit.status = "idle";
  legit.pending = { kind: "free", toolCallId: null, toolName: null, payload: { prompt: "" }, answeredOnce: true, askedAt: 2 };
  legit.messages = [
    { id: "lk1", role: "user", display: "kickoff", content: "Goal" },
    { id: "la1", role: "assistant", agentRole: "prober", content: "请说说你对带余除法的理解？" }
  ];
  await LH.store.saveChat(legit);
  LH.ui.selectChat("j1ac", legit.id);
  renderCurrentView();

  assert.ok(doc.querySelector(".lh-dock.type-free"), "legitimate free dock renders");
  assert.equal(doc.querySelector(".lh-free-recovery-banner"), null, "prose-backed free dock must not show recovery warning");
  assert.equal(doc.querySelector('.lh-dock.type-free [data-lh-action="retry-turn"]'), null, "prose-backed free dock must not inject retry button");
});

H.test("4.3 Superseded lookup/retry steps fold into .lh-superseded-trace when succeeded, while failed orphaned prose shows .is-rejected + dock recovery", async () => {
  const env = await setupFullHarnessEnv({ currentView: "harness" });
  const { LH, doc, renderCurrentView } = env;

  // Subcase A: 2 lookups + 1 rejected probe with orphaned prose + 1 valid probe -> single clean entry with collapsed trace
  const succeeded = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Folded Retries" });
  succeeded.phase = "probe";
  succeeded.status = "idle";
  succeeded.pending = {
    kind: "probe",
    toolCallId: "tc_ok4",
    toolName: "lh_pose_probe",
    payload: { concept: "c", format: "free", prompt: "Valid question?" },
    askedAt: 10
  };
  succeeded.messages = [
    { id: "sk1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "sa1",
      role: "assistant",
      agentRole: "prober",
      content: "",
      reasoning: "Lookup ch5",
      toolCalls: [{ id: "tc_slk1", name: "lh_lookup_course", arguments: { chapterKey: "ch5" } }]
    },
    { id: "st1", role: "tool", toolCallId: "tc_slk1", toolName: "lh_lookup_course", display: "hidden", content: "[]" },
    {
      id: "sa2",
      role: "assistant",
      agentRole: "prober",
      content: "",
      reasoning: "Lookup ch2",
      toolCalls: [{ id: "tc_slk2", name: "lh_lookup_course", arguments: { chapterKey: "ch2" } }]
    },
    { id: "st2", role: "tool", toolCallId: "tc_slk2", toolName: "lh_lookup_course", display: "hidden", content: "[]" },
    {
      id: "sa3",
      role: "assistant",
      agentRole: "prober",
      content: "ORPHAN_PREAMBLE_FROM_REJECTED_STEP",
      reasoning: "Self-correcting transferTier",
      toolCalls: [{ id: "tc_sbad3", name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "Bad?" } }]
    },
    { id: "st3", role: "tool", toolCallId: "tc_sbad3", toolName: "lh_pose_probe", display: "hidden", content: JSON.stringify({ error: "Transfer gate" }) },
    {
      id: "sa4",
      role: "assistant",
      agentRole: "prober",
      content: "VALID_FINAL_INTRO",
      reasoning: "Final reasoning",
      toolCalls: [{ id: "tc_ok4", name: "lh_pose_probe", arguments: { concept: "c", format: "free", prompt: "Valid question?" } }]
    }
  ];
  await LH.store.saveChat(succeeded);
  LH.ui.selectChat("j1ac", succeeded.id);
  renderCurrentView();

  assert.equal(doc.querySelectorAll(".lh-turn-entry").length, 1, "superseded steps fold into single primary turn entry");
  assert.equal(doc.querySelector(".lh-step-divider"), null, "no dangling step divider before first visible step");
  assert.equal(doc.querySelector(".lh-turn-entry.is-continuation"), null, "primary visible step is not marked is-continuation");
  const traceEl = doc.querySelector(".lh-think-details.lh-superseded-trace");
  assert.ok(traceEl && !traceEl.hasAttribute("open"), "collapsed .lh-superseded-trace rendered");
  assert.ok(traceEl.textContent.includes("(3)"), "superseded trace summarizes 3 folded steps");
  assert.equal(doc.querySelector(".lh-turn-status.is-rejected"), null, "no rejected warning banner shown when retry succeeded");
  const streamColText = doc.querySelector(".lh-stream-col").textContent;
  assert.ok(!streamColText.includes("ORPHAN_PREAMBLE_FROM_REJECTED_STEP"), "orphaned preamble from rejected attempt is hidden");
  assert.ok(streamColText.includes("VALID_FINAL_INTRO"), "final valid step prose is shown");

  // Subcase B: Settled failed turn where rejected step had non-empty orphaned prose -> shows .is-rejected AND .is-orphaned-prose
  const failedOrphan = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Failed Orphan" });
  failedOrphan.phase = "probe";
  failedOrphan.status = "error";
  failedOrphan.pending = null;
  failedOrphan.lastError = { kind: "tool_validation", message: "Validation failed" };
  failedOrphan.messages = [
    { id: "fk1", role: "user", display: "kickoff", content: "Goal" },
    {
      id: "fa1",
      role: "assistant",
      agentRole: "prober",
      content: "ORPHAN_FAILED_PREAMBLE",
      reasoning: "Rejected attempt",
      toolCalls: [{ id: "tc_fbad", name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "Bad?" } }]
    },
    { id: "ft1", role: "tool", toolCallId: "tc_fbad", toolName: "lh_pose_probe", display: "hidden", content: JSON.stringify({ error: "Transfer gate" }) }
  ];
  await LH.store.saveChat(failedOrphan);
  LH.ui.selectChat("j1ac", failedOrphan.id);
  renderCurrentView();

  assert.ok(doc.querySelector(".lh-turn-status.is-rejected"), "rejected step with orphaned prose still shows .is-rejected when turn failed");
  assert.ok(doc.querySelector(".lh-turn-prose.is-orphaned-prose"), "orphaned prose on failed rejected step is visually muted");

  // Subcase C: Legacy broken free dock with orphaned prose on rejected tool call still renders recovery banner
  const legacyOrphanDock = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Legacy Orphan Dock" });
  legacyOrphanDock.phase = "probe";
  legacyOrphanDock.status = "idle";
  legacyOrphanDock.pending = { kind: "free", toolCallId: null, toolName: null, payload: { prompt: "" }, answeredOnce: true, askedAt: 5 };
  legacyOrphanDock.messages = failedOrphan.messages.slice();
  await LH.store.saveChat(legacyOrphanDock);
  LH.ui.selectChat("j1ac", legacyOrphanDock.id);
  renderCurrentView();

  assert.ok(doc.querySelector(".lh-dock.type-free .lh-free-recovery-banner"), "orphaned prose from rejected tool call does not suppress free-dock recovery banner");
});

H.test("4.4 Live SSE multi-call retry keeps single folded entry and preserves .lh-superseded-trace alongside .lh-step-think during updateDeltaDom", async () => {
  const env = await setupFullHarnessEnv({ currentView: "harness" });
  const { ctx, LH, doc } = env;

  const chat = await LH.store.createChat({ courseId: "j1ac", chapterKey: "ch5", kind: "teach", goal: "Live Multi-Call" });
  chat.phase = "probe";
  chat.messages = [{ id: "lmk1", role: "user", display: "kickoff", content: "Goal" }];
  await LH.store.saveChat(chat);
  LH.ui.selectChat("j1ac", chat.id);
  ctx.APP.refresh();

  let releaseCall3;
  const call3Gate = new Promise((resolve) => {
    releaseCall3 = resolve;
  });
  let notifyCall3MidStream;
  const call3MidStream = new Promise((resolve) => {
    notifyCall3MidStream = resolve;
  });

  const enc = new TextEncoder();
  ctx.fetch = H.fakeFetch((_url, _init, _body, idx) => {
    if (idx === 0) {
      return H.sseResponse(
        H.assistantSse({
          reasoning: "LIVE_LOOKUP_REASONING",
          toolCalls: [{ id: "tc_live_lk", name: "lh_lookup_course", arguments: { chapterKey: "ch5" } }]
        })
      );
    }
    if (idx === 1) {
      return H.sseResponse(
        H.assistantSse({
          reasoning: "LIVE_REJECTED_REASONING",
          content: "ORPHAN_LIVE_PREAMBLE",
          toolCalls: [{ id: "tc_live_bad", name: "lh_pose_probe", arguments: { concept: "c", format: "mcq", prompt: "No options?" } }]
        })
      );
    }
    // Call 3: stream reasoning + content chunks first, pause so we can inspect live mid-stream DOM, then emit final tool call
    const chunk1 =
      "data: " +
      JSON.stringify({
        choices: [{ delta: { reasoning_content: "LIVE_STEP3_THINK", content: "LIVE_STEP3_PROSE" }, finish_reason: null }]
      }) +
      "\n\n";
    const chunk2 =
      "data: " +
      JSON.stringify({
        choices: [
          {
            delta: {
              tool_calls: [
                {
                  index: 0,
                  id: "tc_live_ok",
                  type: "function",
                  function: {
                    name: "lh_pose_probe",
                    arguments: JSON.stringify({ concept: "c", format: "free", prompt: "Live valid Q?" })
                  }
                }
              ]
            },
            finish_reason: "tool_calls"
          }
        ]
      }) +
      "\n\ndata: [DONE]\n\n";
    let step = 0;
    const body = {
      getReader() {
        return {
          async read() {
            if (step === 0) {
              step = 1;
              return { done: false, value: enc.encode(chunk1) };
            }
            if (step === 1) {
              step = 2;
              notifyCall3MidStream();
              await call3Gate;
              return { done: false, value: enc.encode(chunk2) };
            }
            return { done: true, value: undefined };
          }
        };
      }
    };
    return Promise.resolve({
      ok: true,
      status: 200,
      headers: { get: (h) => (String(h).toLowerCase() === "content-type" ? "text/event-stream" : null) },
      body
    });
  });

  const turnPromise = LH.agent.retry(chat.id);
  await call3MidStream;
  await flushTicks(6);

  // Inspect LIVE mid-stream DOM during Call 3!
  assert.equal(doc.querySelectorAll(".lh-turn-entry").length, 1, "live multi-call retry keeps a single .lh-turn-entry");
  assert.equal(doc.querySelector(".lh-step-divider"), null, "no step divider injected during live retry");
  const liveTrace = doc.querySelector(".lh-think-details.lh-superseded-trace .lh-think-body");
  assert.ok(liveTrace && liveTrace.textContent.includes("LIVE_LOOKUP_REASONING"), ".lh-superseded-trace keeps lookup reasoning");
  assert.ok(liveTrace.textContent.includes("LIVE_REJECTED_REASONING"), ".lh-superseded-trace keeps rejected step reasoning");
  assert.ok(!liveTrace.textContent.includes("LIVE_STEP3_THINK"), "updateDeltaDom must NOT overwrite .lh-superseded-trace");
  const liveStepThink = doc.querySelector(".lh-think-details.lh-step-think .lh-think-body");
  assert.ok(liveStepThink && liveStepThink.textContent === "LIVE_STEP3_THINK", "active step reasoning streams into .lh-step-think");
  const liveStreamText = doc.querySelector(".lh-stream-col").textContent;
  assert.ok(!liveStreamText.includes("ORPHAN_LIVE_PREAMBLE"), "orphaned preamble stays hidden mid-stream");
  assert.ok(liveStreamText.includes("LIVE_STEP3_PROSE"), "active step prose streams live");

  releaseCall3();
  const settled = await turnPromise;
  await flushTicks(6);
  assert.equal(settled.status, "idle");
  assert.equal(settled.pending.toolCallId, "tc_live_ok");
  assert.equal(doc.querySelectorAll(".lh-turn-entry").length, 1, "settled DOM keeps single .lh-turn-entry");
  assert.ok(doc.querySelector(".lh-think-details.lh-superseded-trace"), "settled DOM keeps .lh-superseded-trace");
  assert.ok(doc.querySelector(".lh-think-details.lh-step-think .lh-think-body").textContent === "LIVE_STEP3_THINK");
});

H.run();

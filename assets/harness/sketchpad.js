/* LearnHarness handwriting. Strokes and the camera center use logical paper units. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  if (LH.sketchpad) return;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const ZOOM_MIN = 0.25, ZOOM_MAX = 4;
  function clampZoom(value) {
    return Number.isFinite(value) && value > 0 ? clamp(value, ZOOM_MIN, ZOOM_MAX) : 1;
  }
  // Only static UI strings are passed here. Variable prompt text uses textContent or dock-rendered markdown.
  function bilingual(zh, en) {
    return `<span class="zh-inline">${zh}</span> <span class="en-block-secondary" lang="en">${en}</span>`;
  }
  function strokeWidth(width, pressure) {
    const base = Number.isFinite(width) && width > 0 ? width : 4;
    return base * (0.35 + 0.65 * (Number.isFinite(pressure) ? clamp(pressure, 0, 1) : 0.5));
  }
  function computeInkBounds(strokes, pad = 8) {
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const stroke of strokes) {
      if (stroke.tool === "eraser") continue;
      // Midpoint curves stay within the convex hull of the samples. A previous
      // sample may have used full pressure, so allow the entire pen radius.
      const margin = strokeWidth(stroke.width, 1) / 2 + pad;
      for (const { x, y } of stroke.points) {
        if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
        left = Math.min(left, x - margin); top = Math.min(top, y - margin);
        right = Math.max(right, x + margin); bottom = Math.max(bottom, y + margin);
      }
    }
    if (left === Infinity) return null;
    return { left, top, right, bottom, width: right - left, height: bottom - top };
  }
  function computeCropBounds(strokes, canvasW, canvasH, maxDim = 2000) {
    const bounds = computeInkBounds(strokes);
    if (!bounds) return null;
    const x = Math.max(0, Math.floor(bounds.left)), y = Math.max(0, Math.floor(bounds.top));
    const width = Math.min(canvasW, Math.ceil(bounds.right)) - x;
    const height = Math.min(canvasH, Math.ceil(bounds.bottom)) - y;
    if (!(width > 0 && height > 0)) return null;
    const limit = clamp(Math.floor(maxDim) || 2000, 1, 2000);
    const scale = Math.min(1, limit / Math.max(width, height));
    return { x, y, width, height, outputWidth: Math.max(1, Math.round(width * scale)), outputHeight: Math.max(1, Math.round(height * scale)) };
  }
  function createStrokeStack() {
    const actions = [];
    let cursor = 0;
    function push(stroke) { actions.splice(cursor, actions.length - cursor, stroke); cursor++; }
    return {
      add(stroke) { if (stroke.points.length) push(stroke); },
      clear() { if (cursor && actions[cursor - 1]) push(null); },
      undo() { if (cursor) cursor--; }, redo() { if (cursor < actions.length) cursor++; },
      get canUndo() { return cursor > 0; }, get canRedo() { return cursor < actions.length; },
      get strokes() {
        const active = actions.slice(0, cursor);
        return active.slice(active.lastIndexOf(null) + 1);
      }
    };
  }
  async function hashImageBytes(bytes) {
    const digest = await window.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  }
  function bindToggleShortcut(target, toggle) {
    function onKey(e) {
      if (!e.defaultPrevented && !e.repeat && e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && e.key.toLowerCase() === "d") {
        e.preventDefault(); toggle();
      }
    }
    target.addEventListener("keydown", onKey);
    return () => target.removeEventListener("keydown", onKey);
  }
  function drawSample(ctx, stroke, i, finish) {
    const p = stroke.points[i], prev = stroke.points[Math.max(0, i - 1)], earlier = stroke.points[Math.max(0, i - 2)];
    ctx.globalCompositeOperation = stroke.tool === "eraser" ? "destination-out" : "source-over";
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = strokeWidth(stroke.width, p.pressure);
    ctx.beginPath();
    if (finish) {
      ctx.moveTo((prev.x + p.x) / 2, (prev.y + p.y) / 2); ctx.lineTo(p.x, p.y);
    } else if (!i) {
      ctx.arc(p.x, p.y, ctx.lineWidth / 2, 0, 2 * Math.PI); ctx.fill(); return;
    } else {
      ctx.moveTo((earlier.x + prev.x) / 2, (earlier.y + prev.y) / 2);
      ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + p.x) / 2, (prev.y + p.y) / 2);
    }
    ctx.stroke();
  }
  function replay(ctx, stroke, finish = true) {
    stroke.points.forEach((_, i) => drawSample(ctx, stroke, i, false));
    if (finish && stroke.points.length > 1) drawSample(ctx, stroke, stroke.points.length - 1, true);
  }
  // Export directly from history. DPR, visible viewport and theme never enter this transform.
  async function renderPng(doc, strokes, maxDim) {
    const bounds = computeInkBounds(strokes);
    if (!bounds) return null;
    let minPenWidth = 4;
    for (const stroke of strokes) if (stroke.tool !== "eraser") minPenWidth = Math.min(minPenWidth, strokeWidth(stroke.width, 1));
    const detail = clamp(4 / minPenWidth, 1, 4);
    const limit = clamp(Math.floor(maxDim) || 2000, 1, 2000);
    const scale = Math.min(detail, limit / Math.max(bounds.width, bounds.height));
    const mask = doc.createElement("canvas");
    mask.width = clamp(Math.ceil(bounds.width * scale), 1, limit);
    mask.height = clamp(Math.ceil(bounds.height * scale), 1, limit);
    const ctx = mask.getContext("2d");
    ctx.setTransform(scale, 0, 0, scale, -bounds.left * scale, -bounds.top * scale);
    ctx.fillStyle = ctx.strokeStyle = "#161922";
    for (const stroke of strokes) replay(ctx, stroke);
    // Transparent edges may represent erased ink. Crop the surviving alpha mask.
    const pixels = ctx.getImageData(0, 0, mask.width, mask.height).data;
    let x0 = mask.width, y0 = mask.height, x1 = -1, y1 = -1;
    for (let y = 0; y < mask.height; y++) {
      for (let x = 0; x < mask.width; x++) {
        if (!pixels[(y * mask.width + x) * 4 + 3]) continue;
        x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
      }
    }
    if (x1 < x0) return null;
    const pad = Math.ceil(8 * scale);
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad);
    const out = doc.createElement("canvas");
    out.width = Math.min(mask.width, x1 + 1 + pad) - x0;
    out.height = Math.min(mask.height, y1 + 1 + pad) - y0;
    const ink = out.getContext("2d");
    ink.fillStyle = "#fff"; ink.fillRect(0, 0, out.width, out.height);
    ink.drawImage(mask, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
    const dataUrl = out.toDataURL("image/png");
    const bytes = Uint8Array.from(doc.defaultView.atob(dataUrl.split(",")[1]), c => c.charCodeAt(0));
    return { dataUrl, hash: await hashImageBytes(bytes), width: out.width, height: out.height };
  }
  const icons = {
    pen: "M4 20l4-1 12-12-3-3L5 16z", eraser: "M3 14l10-10 7 7-9 9H9z M8 9l7 7 M11 20h10",
    pan: "M8 13V6a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v6q0 6-6 6h-2q-3 0-5-3l-4-6q0-3 3-1z",
    undo: "M8 4L3 9l5 5 M4 9h11a6 6 0 0 1 0 12", redo: "M16 4l5 5-5 5 M20 9H9a6 6 0 0 0 0 12",
    clear: "M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15", fit: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6 M8 8h8v8H8z",
    expand: "M14 3h7v7 M21 3l-8 8 M10 21H3v-7 M3 21l8-8", restore: "M21 3l-7 7 M14 3v7h7 M3 21l7-7 M3 14h7v7", close: "M5 5l14 14 M19 5L5 19",
    "zoom-in": "M5 12h14 M12 5v14", "zoom-out": "M5 12h14"
  };
  function createPad(container, opts = {}) {
    const doc = container.ownerDocument, win = doc.defaultView;
    const worldW = opts.width || 1000, worldH = opts.height || 620;
    const camera = { zoom: 1, centerX: worldW / 2, centerY: worldH / 2 };
    const stack = createStrokeStack(), buttons = {}, removers = [], pointers = new Map();
    let width = worldW, height = worldH, fitScale = 1, tool = "pen", active = null, drag = null;
    let pinch = null, touchLatched = false, space = false, resize = null, backdrop = null, placeholder = null;
    let previousFocus = null, destroyed = false, attaching = false, inlineHeight = null;
    let context = { problemHtml: "", attached: false, disabled: false, onMathRender: opts.onMathRender };
    const add = (tag, name, parent) => {
      const el = doc.createElement(tag);
      if (name) el.className = "lh-sketch-" + name;
      if (parent) parent.appendChild(el);
      return el;
    };
    function listen(target, type, handler, options) {
      target.addEventListener(type, handler, options);
      removers.push(() => target.removeEventListener(type, handler, options));
    }
    function iconMarkup(name) {
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
    }
    function button(parent, action, label, handler, className) {
      const btn = buttons[action] = add("button", "btn", parent);
      btn.type = "button"; btn.dataset.sketchAction = action;
      btn.title = label; btn.setAttribute("aria-label", label);
      if (className) btn.classList.add("lh-sketch-" + className);
      if (icons[action]) btn.innerHTML = iconMarkup(action);
      else btn.textContent = label;
      listen(btn, "click", handler);
      return btn;
    }
    const root = add("section", "root", container);
    root.setAttribute("aria-label", "手写草稿板 / Sketchpad");
    const head = add("header", "exp-head", root);
    add("h2", "title", head).innerHTML = bilingual("手写草稿板", "Sketchpad");
    const close = button(head, "close", "收起 / Close expanded sketchpad (Esc)", () => setExpanded(false));
    const stem = add("details", "exp-stem", root);
    stem.open = true;
    add("summary", "prompt-label", stem).innerHTML = bilingual("题目", "Problem");
    const promptBody = add("div", "prompt-body", stem);
    if (opts.problemStem) promptBody.textContent = opts.problemStem;
    const bar = add("div", "toolbar", root);
    bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "手写工具 / Drawing tools");
    const tools = add("div", "tool-cluster", bar), modes = add("div", "mode-seg", tools);
    for (const [mode, label] of [["pen", "画笔 / Pen"], ["eraser", "橡皮 / Eraser"], ["pan", "平移 / Pan"]]) {
      button(modes, mode, label, () => { if (!active) { tool = mode; controls(); } });
    }
    function history(action) { if (!active && !context.disabled) { stack[action](); redraw(); } }
    for (const [action, label] of [["undo", "撤销 / Undo"], ["redo", "重做 / Redo"], ["clear", "清空 / Clear"]]) button(tools, action, label, () => history(action));
    const views = add("div", "view-cluster", bar), zoomGroup = add("div", "zoom-group", views);
    button(zoomGroup, "zoom-out", "缩小 / Zoom out (−)", () => setZoom(camera.zoom / 1.25));
    button(zoomGroup, "reset", "重置视图 / Reset view (0)", resetView, "zoom-readout");
    button(zoomGroup, "zoom-in", "放大 / Zoom in (+)", () => setZoom(camera.zoom * 1.25));
    button(views, "fit", "适应笔迹 / Fit to ink", fitToContent);
    const expand = button(views, "expand", "展开草稿板 / Expand sketchpad", () => setExpanded(!backdrop), "expand-btn");
    const paper = add("div", "paper", root), canvas = add("canvas", "canvas", paper), ctx = canvas.getContext("2d");
    canvas.tabIndex = 0; canvas.setAttribute("aria-label", "手写画布 / Handwriting canvas");
    const grip = add("div", "resize-grip", root);
    grip.tabIndex = 0; grip.setAttribute("role", "separator"); grip.setAttribute("aria-orientation", "horizontal");
    grip.setAttribute("aria-label", "调整画布高度 / Resize canvas height");
    grip.setAttribute("aria-valuemin", "220"); grip.setAttribute("aria-valuemax", "780");
    const foot = add("footer", "exp-foot", root);
    add("span", "hint", foot).innerHTML = bilingual("双指缩放，空格拖动平移", "Pinch or Ctrl + wheel to zoom. Space + drag to pan.");
    const status = add("span", "status", foot);
    status.setAttribute("role", "status");
    const attach = button(foot, "attach", "附上手稿 / Attach sketch", attachSketch, "attach-btn");
    attach.innerHTML = bilingual("附上手稿", "Attach sketch");
    head.hidden = foot.hidden = true;
    stem.hidden = !opts.problemStem;
    function controls() {
      root.dataset.tool = tool;
      for (const mode of ["pen", "eraser", "pan"]) buttons[mode].setAttribute("aria-pressed", String(tool === mode));
      buttons.undo.disabled = context.disabled || !stack.canUndo; buttons.redo.disabled = context.disabled || !stack.canRedo;
      buttons.clear.disabled = context.disabled || !stack.strokes.length;
      buttons.pen.disabled = buttons.eraser.disabled = !!context.disabled;
      buttons["zoom-out"].disabled = camera.zoom <= 0.25; buttons["zoom-in"].disabled = camera.zoom >= 4;
      buttons.reset.textContent = Math.round(camera.zoom * 100) + "%";
      attach.disabled = context.disabled || attaching || !opts.onAttach;
      expand.setAttribute("aria-expanded", String(!!backdrop));
    }
    function transform() {
      const scale = fitScale * camera.zoom, dx = canvas.width / width, dy = canvas.height / height;
      const originX = width / 2 - camera.centerX * scale, originY = height / 2 - camera.centerY * scale;
      ctx.setTransform(dx * scale, 0, 0, dy * scale, dx * originX, dy * originY);
      let step = 24;
      while (step * scale < 16) step *= 2;
      while (step * scale > 48) step /= 2;
      const grid = step * scale;
      paper.style.setProperty("--lh-sketch-grid-size", grid + "px");
      paper.style.setProperty("--lh-sketch-grid-pos", `${((originX % grid) + grid) % grid}px ${((originY % grid) + grid) % grid}px`);
    }
    function redraw() {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      transform(); ctx.strokeStyle = ctx.fillStyle = win.getComputedStyle(canvas).color || "#161922";
      for (const stroke of stack.strokes) replay(ctx, stroke);
      if (active) replay(ctx, active.stroke, false);
      controls();
    }
    function pixelRatio() {
      const value = win.devicePixelRatio;
      return Number.isFinite(value) && value > 0 ? Math.min(2.5, value) : 1;
    }
    function measure() {
      if (destroyed) return;
      const rect = canvas.getBoundingClientRect();
      if (!(rect.width > 0 && rect.height > 0) || !Number.isFinite(rect.width + rect.height)) return;
      // A stroke belongs to one world-to-screen transform. A layout change mid-stroke
      // must not join the old samples to a point in the newly scaled drawing.
      if ((rect.width !== width || rect.height !== height) && pointers.size) cancelGestures();
      width = rect.width; height = rect.height; fitScale = Math.min(width / worldW, height / worldH);
      const dpr = pixelRatio();
      const w = Math.max(1, Math.round(width * dpr)), h = Math.max(1, Math.round(height * dpr));
      if (w !== canvas.width) canvas.width = w;
      if (h !== canvas.height) canvas.height = h;
      if (!backdrop) grip.setAttribute("aria-valuenow", String(Math.round(clamp(height, 220, 780))));
      redraw();
    }
    function setZoom(z, x = width / 2, y = height / 2) {
      if (active || !Number.isFinite(x) || !Number.isFinite(y)) return;
      const before = 1 / (fitScale * camera.zoom);
      camera.zoom = clampZoom(z);
      const delta = before - 1 / (fitScale * camera.zoom);
      camera.centerX += (x - width / 2) * delta; camera.centerY += (y - height / 2) * delta;
      redraw();
    }
    function panBy(dx, dy) {
      if (active || !Number.isFinite(dx) || !Number.isFinite(dy)) return;
      camera.centerX -= dx / (fitScale * camera.zoom); camera.centerY -= dy / (fitScale * camera.zoom); redraw();
    }
    function resetView() {
      if (active) return;
      camera.centerX = worldW / 2; camera.centerY = worldH / 2; camera.zoom = 1; redraw();
    }
    function fitToContent() {
      if (active) return;
      const bounds = computeInkBounds(stack.strokes, 24);
      if (!bounds) return resetView();
      camera.centerX = (bounds.left + bounds.right) / 2; camera.centerY = (bounds.top + bounds.bottom) / 2;
      camera.zoom = clampZoom(0.9 * Math.min(width / bounds.width, height / bounds.height) / fitScale); redraw();
    }
    function local(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    function sample(e) {
      const pos = local(e), scale = fitScale * camera.zoom;
      const x = camera.centerX + (pos.x - width / 2) / scale, y = camera.centerY + (pos.y - height / 2) / scale;
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      const stroke = active.stroke, last = stroke.points[stroke.points.length - 1];
      if (last && last.x === x && last.y === y) return;
      active.travel = Math.max(active.travel, Math.hypot(pos.x - active.start.x, pos.y - active.start.y));
      stroke.points.push({ x, y, pressure: e.pressure > 0 ? e.pressure : e.force > 0 ? e.force : 0.5 });
      drawSample(ctx, stroke, stroke.points.length - 1, false);
    }
    function finishStroke(cancel) {
      if (!active) return;
      const { stroke } = active;
      active = null;
      if (cancel) redraw();
      else {
        if (stroke.points.length > 1) drawSample(ctx, stroke, stroke.points.length - 1, true);
        stack.add(stroke); controls();
      }
    }
    function touchPair() {
      const touches = [...pointers.values()].filter(p => p.kind === "touch" && !p.suppressed);
      if (touches.length < 2) return null;
      const [a, b] = touches;
      return { x: (a.pos.x + b.pos.x) / 2, y: (a.pos.y + b.pos.y) / 2,
        distance: Math.max(1, Math.hypot(a.pos.x - b.pos.x, a.pos.y - b.pos.y)) };
    }
    function movePinch() {
      const next = touchPair();
      if (pinch && next) {
        const oldScale = fitScale * camera.zoom;
        camera.zoom = clampZoom(camera.zoom * next.distance / pinch.distance);
        const newScale = fitScale * camera.zoom;
        camera.centerX += (pinch.x - width / 2) / oldScale - (next.x - width / 2) / newScale;
        camera.centerY += (pinch.y - height / 2) / oldScale - (next.y - height / 2) / newScale;
        redraw();
      }
      pinch = next;
    }
    function stopDrag() { drag = null; root.classList.remove("is-panning"); }
    function begin(e, id, kind) {
      if (e.button > 1 || pointers.has(id)) return false;
      const rect = canvas.getBoundingClientRect();
      if (!(rect.width && rect.height)) return false;
      if (rect.width !== width || rect.height !== height) measure();
      const pos = local(e), now = win.performance?.now() ?? Date.now();
      if (kind !== "touch" && active?.kind === "pen") return false;
      const p = { pos, kind, suppressed: false };
      pointers.set(id, p);
      if (kind === "pen") {
        // A pen takes precedence over a hand already resting on the paper.
        for (const other of pointers.values()) if (other.kind === "touch") { other.suppressed = true; touchLatched = true; }
        if (active?.kind === "touch") finishStroke(true);
        if (drag?.kind === "touch") stopDrag();
        pinch = null;
      }
      if (kind === "touch") {
        if ([...pointers.values()].some(other => other.kind === "pen")) { p.suppressed = true; touchLatched = true; return true; }
        const pair = touchPair();
        if (pair) {
          if (active?.kind === "touch") finishStroke(now - active.started < 180 && active.travel < 10);
          if (drag?.kind === "touch") stopDrag();
          touchLatched = true; pinch = pair; return true;
        }
        if (touchLatched) return true;
      }
      if (active || drag || pinch) return true;
      canvas.focus({ preventScroll: true });
      if (tool === "pan" || space || e.button === 1) {
        drag = { id, kind, pos, origin: { ...camera } };
        root.classList.add("is-panning");
      } else if (!context.disabled) {
        const strokeSize = tool === "eraser" ? clamp(24 / camera.zoom, 6, 96) : clamp(4 / camera.zoom ** 0.7, 1.25, 10);
        active = { id, kind, start: pos, started: now, travel: 0, stroke: { tool, width: strokeSize, points: [] } };
        sample(e);
      }
      return true;
    }
    function move(e, id) {
      const p = pointers.get(id);
      if (!p || p.suppressed) return;
      p.pos = local(e);
      if (p.kind === "touch" && touchLatched) { movePinch(); return; }
      if (drag?.id === id) {
        panBy(p.pos.x - drag.pos.x, p.pos.y - drag.pos.y); drag.pos = p.pos;
      } else if (active?.id === id) {
        const batch = e.getCoalescedEvents?.();
        if (batch?.length) for (const event of batch) sample(event);
        sample(e);
      }
    }
    function end(e, id, cancel) {
      const p = pointers.get(id);
      if (!p) return;
      if (active?.id === id) { if (!cancel) sample(e); finishStroke(cancel); }
      if (drag?.id === id) {
        if (!cancel) move(e, id);
        else { Object.assign(camera, drag.origin); redraw(); }
        stopDrag();
      }
      pointers.delete(id);
      if (p.kind === "touch") {
        pinch = touchPair();
        if (![...pointers.values()].some(other => other.kind === "touch")) touchLatched = false;
      }
    }
    function cancelGestures() {
      if (drag) { Object.assign(camera, drag.origin); redraw(); }
      finishStroke(true); stopDrag(); pinch = null; touchLatched = false; pointers.clear();
      space = false; root.classList.remove("is-space-pan");
    }
    if (win.PointerEvent) {
      listen(canvas, "pointerdown", e => {
        if (begin(e, e.pointerId, e.pointerType || "mouse")) {
          e.preventDefault();
          try { canvas.setPointerCapture?.(e.pointerId); }
          catch (_) { end(e, e.pointerId, true); }
        }
      });
      listen(canvas, "pointermove", e => move(e, e.pointerId));
      listen(canvas, "pointerup", e => end(e, e.pointerId, false));
      for (const type of ["pointercancel", "lostpointercapture"]) listen(canvas, type, e => end(e, e.pointerId, true));
    } else {
      listen(canvas, "mousedown", e => { if (begin(e, "mouse", "mouse")) e.preventDefault(); });
      listen(win, "mousemove", e => move(e, "mouse")); listen(win, "mouseup", e => end(e, "mouse", false));
      for (const type of ["touchstart", "touchmove", "touchend", "touchcancel"]) listen(canvas, type, e => {
        e.preventDefault();
        for (const t of Array.from(e.changedTouches)) {
          if (type === "touchstart") begin(t, t.identifier, t.touchType === "stylus" ? "pen" : "touch");
          else if (type === "touchmove") move(t, t.identifier);
          else end(t, t.identifier, type === "touchcancel");
        }
      }, { passive: false });
    }
    listen(canvas, "wheel", e => {
      const zoom = e.ctrlKey || e.metaKey || e.altKey;
      if ((!zoom && !backdrop) || active) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1;
      if (zoom) { const p = local(e); setZoom(camera.zoom * Math.exp(-e.deltaY * unit * 0.002), p.x, p.y); }
      else panBy(-e.deltaX * unit, -e.deltaY * unit);
    }, { passive: false });
    function setHeight(value) {
      inlineHeight = clamp(Math.round(value), 220, 780);
      root.style.setProperty("--lh-sketch-inline-height", inlineHeight + "px");
      grip.setAttribute("aria-valuenow", String(inlineHeight)); measure();
    }
    function beginResize(e, id) {
      if (backdrop || resize || e.button > 0) return false;
      resize = { id, y: e.clientY, height: paper.getBoundingClientRect().height, previous: inlineHeight };
      grip.focus({ preventScroll: true }); return true;
    }
    function moveResize(e, id) { if (resize?.id === id) setHeight(resize.height + e.clientY - resize.y); }
    function finishResize(cancel) {
      if (cancel && resize) {
        if (resize.previous === null) { inlineHeight = null; root.style.removeProperty("--lh-sketch-inline-height"); measure(); }
        else setHeight(resize.previous);
      }
      resize = null;
    }
    if (win.PointerEvent) {
      listen(grip, "pointerdown", e => {
        if (beginResize(e, e.pointerId)) {
          e.preventDefault();
          try { grip.setPointerCapture?.(e.pointerId); }
          catch (_) { finishResize(true); }
        }
      });
      listen(grip, "pointermove", e => moveResize(e, e.pointerId));
      listen(grip, "pointerup", e => { if (resize?.id === e.pointerId) { moveResize(e, e.pointerId); finishResize(false); } });
      for (const type of ["pointercancel", "lostpointercapture"]) listen(grip, type, e => { if (resize?.id === e.pointerId) finishResize(true); });
    } else {
      listen(grip, "mousedown", e => { if (beginResize(e, "mouse")) e.preventDefault(); });
      listen(win, "mousemove", e => moveResize(e, "mouse"));
      listen(win, "mouseup", e => { if (resize?.id === "mouse") { moveResize(e, "mouse"); finishResize(false); } });
      for (const type of ["touchstart", "touchmove", "touchend", "touchcancel"]) listen(grip, type, e => {
        e.preventDefault();
        for (const t of Array.from(e.changedTouches)) {
          if (type === "touchstart") beginResize(t, t.identifier);
          else if (resize?.id === t.identifier) {
            if (type !== "touchcancel") moveResize(t, t.identifier);
            if (type !== "touchmove") finishResize(type === "touchcancel");
          }
        }
      }, { passive: false });
    }
    listen(grip, "keydown", e => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault(); setHeight((inlineHeight ?? paper.getBoundingClientRect().height) + (e.key === "ArrowUp" ? -32 : 32));
      }
    });
    function showMessage(zh, en) { status.innerHTML = bilingual(zh, en); }
    function updateAttachment() {
      if (context.attached) showMessage("已附手稿", "Sketch attached");
      else status.textContent = "";
    }
    async function attachSketch() {
      if (attach.disabled) return;
      attaching = true;
      controls();
      try { await opts.onAttach(); }
      catch (error) { status.textContent = error?.message || String(error); }
      finally { attaching = false; if (!destroyed) controls(); }
    }
    function setContext(next = {}) {
      const changedPrompt = next.problemHtml !== undefined && context.problemHtml !== next.problemHtml;
      const changedAttachment = next.attached !== undefined && next.attached !== context.attached;
      context = { ...context, ...next };
      if (context.disabled && active) finishStroke(true);
      if (changedPrompt) {
        // The caller supplies HTML from the same sanitized markdown renderer as the dock.
        promptBody.innerHTML = context.problemHtml || "";
        if (backdrop) context.onMathRender?.(promptBody);
      }
      stem.hidden = !((backdrop && context.problemHtml) || opts.problemStem);
      if (changedAttachment) updateAttachment();
      // Docks create their pads before attaching the container to the document.
      // Measure once after mounting even in browsers without ResizeObserver.
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height && (rect.width !== width || rect.height !== height)) measure();
      controls();
    }
    function setExpanded(value) {
      if (destroyed || !!value === !!backdrop) return;
      cancelGestures();
      finishResize(true);
      if (value) {
        previousFocus = doc.activeElement;
        placeholder = add("div", "inline-placeholder");
        placeholder.style.height = root.getBoundingClientRect().height + "px";
        root.parentNode.insertBefore(placeholder, root);
        backdrop = add("div", "backdrop", doc.body);
        backdrop.classList.add("lh-modal-backdrop", "open");
        let pressedBackdrop = false;
        const trackOrigin = e => { pressedBackdrop = e.target === backdrop; };
        if (win.PointerEvent) backdrop.addEventListener("pointerdown", trackOrigin);
        else {
          backdrop.addEventListener("mousedown", trackOrigin);
          backdrop.addEventListener("touchstart", trackOrigin, { passive: true });
        }
        backdrop.addEventListener("click", e => {
          if (pressedBackdrop && e.target === backdrop) setExpanded(false);
          pressedBackdrop = false;
        });
        backdrop.appendChild(root);
        doc.body.classList.add("lh-sketch-expanded-lock");
        root.classList.add("is-expanded");
        root.setAttribute("role", "dialog");
        root.setAttribute("aria-modal", "true");
      } else {
        if (placeholder.parentNode) placeholder.parentNode.insertBefore(root, placeholder);
        else container.appendChild(root);
        placeholder.remove();
        placeholder = null;
        backdrop.remove();
        backdrop = null;
        if (!doc.querySelector(".lh-sketch-backdrop")) doc.body.classList.remove("lh-sketch-expanded-lock");
        root.classList.remove("is-expanded");
        root.removeAttribute("role");
        root.removeAttribute("aria-modal");
      }
      head.hidden = foot.hidden = !value;
      grip.hidden = !!value;
      const label = value ? "收起草稿板 / Restore inline sketchpad" : "展开草稿板 / Expand sketchpad";
      expand.title = label;
      expand.setAttribute("aria-label", label);
      expand.innerHTML = iconMarkup(value ? "restore" : "expand");
      stem.hidden = !((value && context.problemHtml) || opts.problemStem);
      if (value) {
        updateAttachment();
        if (!stem.hidden) context.onMathRender?.(promptBody);
      }
      controls();
      measure();
      if (value) canvas.focus({ preventScroll: true });
      else {
        const returnTo = previousFocus?.isConnected && previousFocus !== doc.body ? previousFocus : expand;
        returnTo.focus?.({ preventScroll: true });
        previousFocus = null;
      }
    }
    function focusable() {
      return [...root.querySelectorAll("button:not(:disabled), summary, a[href], input:not(:disabled), [tabindex='0']")]
        .filter(el => !el.closest("[hidden]") && (!el.closest("details:not([open])") || el.tagName === "SUMMARY"));
    }
    function anotherModalIsOpen() {
      return !!backdrop && !!doc.querySelector(".lh-modal-backdrop.open:not(.lh-sketch-backdrop)");
    }
    function handleKey(e) {
      if ((!root.contains(e.target) && !backdrop) || anotherModalIsOpen()) return;
      if (e.defaultPrevented) return;
      const key = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
      if (backdrop && key === "tab") {
        const stops = focusable();
        const from = stops.indexOf(doc.activeElement);
        if (from < 0 || (e.shiftKey ? from === 0 : from === stops.length - 1)) {
          e.preventDefault(); (e.shiftKey ? stops[stops.length - 1] : stops[0])?.focus();
        }
        e.stopPropagation(); return;
      }
      if (key === "escape") {
        if (resize) finishResize(true);
        else if (active || drag || pinch) {
          cancelGestures();
        }
        else if (backdrop) setExpanded(false);
        else return;
      } else if (e.target.closest?.("textarea,input,select,[contenteditable='true']")) return;
      else if (mod && !e.altKey && (key === "z" || key === "y")) history(key === "y" || e.shiftKey ? "redo" : "undo");
      else if (!mod && !e.altKey && (key === "+" || key === "=")) setZoom(camera.zoom * 1.25);
      else if (!mod && !e.altKey && key === "-") setZoom(camera.zoom / 1.25);
      else if (!mod && !e.altKey && key === "0") resetView();
      else if (key === " " && e.target === canvas) {
        space = true; root.classList.add("is-space-pan");
      } else {
        // Let native controls activate on Enter/Space, and let the dock toggle its drawer.
        if (backdrop && !(e.ctrlKey && e.shiftKey && key === "d")) e.stopPropagation();
        return;
      }
      e.preventDefault(); e.stopPropagation();
    }
    listen(doc, "keydown", handleKey, true);
    listen(doc, "keyup", e => { if (e.key === " ") { space = false; root.classList.remove("is-space-pan"); } });
    listen(doc, "focusin", e => {
      if (backdrop && !root.contains(e.target) && !anotherModalIsOpen()) close.focus({ preventScroll: true });
    });
    const interrupt = () => { cancelGestures(); finishResize(true); };
    listen(win, "blur", interrupt);
    listen(doc, "visibilitychange", () => { if (doc.hidden) interrupt(); });
    listen(win, "resize", measure);
    if (win.ResizeObserver) {
      const observer = new win.ResizeObserver(measure);
      observer.observe(paper); removers.push(() => observer.disconnect());
    }
    if (win.MutationObserver) {
      const observer = new win.MutationObserver(redraw);
      for (const target of [doc.documentElement, doc.body]) observer.observe(target, { attributes: true, attributeFilter: ["class", "data-theme"] });
      removers.push(() => observer.disconnect());
    }
    // A window can cross screens with a different pixel ratio but identical CSS size.
    if (win.matchMedia) {
      let resolution;
      function watchDpr() {
        unwatchDpr();
        resolution = win.matchMedia(`(resolution: ${win.devicePixelRatio || 1}dppx)`);
        if (resolution.addEventListener) resolution.addEventListener("change", watchDpr);
        else resolution.addListener?.(watchDpr);
        measure();
      }
      function unwatchDpr() {
        if (resolution?.removeEventListener) resolution.removeEventListener("change", watchDpr);
        else resolution?.removeListener?.(watchDpr);
      }
      watchDpr(); removers.push(unwatchDpr);
    }
    function toggle() {
      if (backdrop) setExpanded(false);
      root.hidden = !root.hidden;
      if (!root.hidden) measure();
    }
    if (opts.shortcut !== false) removers.push(bindToggleShortcut(doc, toggle));
    controls(); measure();
    return {
      canvas, toggle, setZoom, panBy, fitToContent, resetView, setExpanded, setContext,
      get camera() { return { ...camera }; },
      get isExpanded() { return !!backdrop; },
      async exportPng() { return !active && !destroyed ? renderPng(doc, stack.strokes, opts.maxDim) : null; },
      destroy() {
        if (destroyed) return;
        setExpanded(false);
        destroyed = true;
        removers.forEach(remove => remove());
        root.remove();
      }
    };
  }
  LH.sketchpad = { ZOOM_MIN, ZOOM_MAX, clampZoom, computeInkBounds, computeCropBounds, strokeWidth,
    createStrokeStack, hashImageBytes, bindToggleShortcut, createPad };
})();

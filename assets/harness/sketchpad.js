/* LearnHarness handwriting input. Geometry is in logical canvas pixels. */
(function () {
  "use strict";
  const LH = window.LearnHarness = window.LearnHarness || {};
  if (LH.sketchpad) return;

  function strokeWidth(width, pressure) {
    const base = Number.isFinite(width) && width > 0 ? width : 4;
    const force = Number.isFinite(pressure) ? Math.max(0, Math.min(1, pressure)) : 0.5;
    return base * (0.35 + 0.65 * force);
  }

  function cropRect(left, top, right, bottom, canvasW, canvasH, maxDim) {
    const x = Math.max(0, Math.floor(left - 8));
    const y = Math.max(0, Math.floor(top - 8));
    const width = Math.min(canvasW, Math.ceil(right + 8)) - x;
    const height = Math.min(canvasH, Math.ceil(bottom + 8)) - y;
    if (!(width > 0 && height > 0)) return null;
    const limit = Math.max(1, Math.min(2000, Math.floor(maxDim) || 2000));
    const scale = Math.min(1, limit / Math.max(width, height));
    return { x, y, width, height, outputWidth: Math.max(1, Math.round(width * scale)), outputHeight: Math.max(1, Math.round(height * scale)) };
  }

  function computeCropBounds(strokes, canvasW, canvasH, maxDim = 2000) {
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const stroke of strokes) {
      if (stroke.tool === "eraser") continue;
      for (const p of stroke.points) {
        if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) continue;
        // A curve segment can reach its endpoint with the previous sample's width.
        const radius = strokeWidth(stroke.width, 1) / 2;
        left = Math.min(left, p.x - radius);
        top = Math.min(top, p.y - radius);
        right = Math.max(right, p.x + radius);
        bottom = Math.max(bottom, p.y + radius);
      }
    }
    return cropRect(left, top, right, bottom, canvasW, canvasH, maxDim);
  }

  function createStrokeStack() {
    const actions = [];
    let cursor = 0;
    function push(stroke) { actions.splice(cursor, actions.length - cursor, stroke); cursor++; }
    return {
      add(stroke) { if (stroke.points.length) push(stroke); },
      clear() { if (cursor && actions[cursor - 1]) push(null); },
      undo() { if (cursor) cursor--; },
      redo() { if (cursor < actions.length) cursor++; },
      get canUndo() { return cursor > 0; },
      get canRedo() { return cursor < actions.length; },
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
    function onKey(event) {
      if (!event.defaultPrevented && !event.repeat && event.ctrlKey && event.shiftKey && !event.altKey && !event.metaKey && event.key.toLowerCase() === "d") {
        event.preventDefault();
        toggle();
      }
    }
    target.addEventListener("keydown", onKey);
    return () => target.removeEventListener("keydown", onKey);
  }

  // Each new sample completes a quadratic segment between adjacent midpoints.
  function drawSample(ctx, stroke, index, finish) {
    const points = stroke.points;
    const p = points[index];
    const prev = points[Math.max(0, index - 1)];
    const earlier = points[Math.max(0, index - 2)];
    ctx.globalCompositeOperation = stroke.tool === "eraser" ? "destination-out" : "source-over";
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = strokeWidth(stroke.width, p.pressure);
    ctx.beginPath();
    if (finish) {
      ctx.moveTo((prev.x + p.x) / 2, (prev.y + p.y) / 2);
      ctx.lineTo(p.x, p.y);
    } else if (index === 0) {
      ctx.arc(p.x, p.y, ctx.lineWidth / 2, 0, 2 * Math.PI);
      ctx.fill();
      return;
    } else {
      ctx.moveTo((earlier.x + prev.x) / 2, (earlier.y + prev.y) / 2);
      ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + p.x) / 2, (prev.y + p.y) / 2);
    }
    ctx.stroke();
  }

  function createPad(container, opts = {}) {
    const doc = container.ownerDocument;
    const win = doc.defaultView;
    const root = doc.createElement("section");
    root.setAttribute("aria-label", "Handwriting sketchpad");
    root.style.cssText = "min-width:0;color:var(--text-primary);background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:10px;padding:0.5rem";
    if (opts.problemStem) {
      const header = doc.createElement("header");
      header.textContent = opts.problemStem;
      header.style.cssText = "overflow-wrap:anywhere;padding:0.5rem";
      root.appendChild(header);
    }
    const tools = doc.createElement("div");
    tools.setAttribute("role", "group");
    tools.setAttribute("aria-label", "Drawing tools");
    tools.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px";
    const canvas = doc.createElement("canvas");
    canvas.width = opts.width || 1000;
    canvas.height = opts.height || 620;
    canvas.style.cssText = "display:block;width:100%;height:auto;touch-action:none;background:var(--bg-proof);border-radius:6px";
    canvas.setAttribute("aria-label", "Handwriting canvas");
    root.append(tools, canvas);
    container.appendChild(root);
    const ctx = canvas.getContext("2d");
    const stack = createStrokeStack();
    const removers = [];
    const buttons = {};
    let tool = "pen", active = null, activeId = null;
    function listen(target, type, fn, options) {
      target.addEventListener(type, fn, options);
      removers.push(() => target.removeEventListener(type, fn, options));
    }
    function controls() {
      for (const name of ["pen", "eraser"]) {
        buttons[name].setAttribute("aria-pressed", String(name === tool));
        buttons[name].style.background = name === tool ? "var(--bg-accent-soft)" : "var(--bg-secondary)";
      }
      buttons.undo.disabled = !stack.canUndo;
      buttons.redo.disabled = !stack.canRedo;
      buttons.clear.disabled = !stack.strokes.length;
    }
    function redraw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const stroke of stack.strokes) {
        stroke.points.forEach((_, i) => drawSample(ctx, stroke, i, false));
        drawSample(ctx, stroke, stroke.points.length - 1, true);
      }
      controls();
    }
    const icons = {
      pen: "M4 20l4-1 12-12-3-3L5 16z", eraser: "M3 14l10-10 7 7-9 9H9z M8 9l7 7 M11 20h10",
      undo: "M8 4L3 9l5 5 M4 9h11a6 6 0 0 1 0 12", redo: "M16 4l5 5-5 5 M20 9H9a6 6 0 0 0 0 12",
      clear: "M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15"
    };
    for (const name of Object.keys(icons)) {
      const btn = buttons[name] = doc.createElement("button");
      btn.type = "button";
      btn.title = name[0].toUpperCase() + name.slice(1);
      btn.setAttribute("aria-label", btn.title);
      btn.style.cssText = "display:grid;place-items:center;min-width:44px;min-height:44px;color:inherit;background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:6px";
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
      tools.appendChild(btn);
      listen(btn, "click", () => {
        if (active) return;
        if (name === "pen" || name === "eraser") tool = name;
        else stack[name]();
        redraw();
      });
    }
    controls();
    // Use a stable ink mask. CSS colors it for the current theme while PNGs
    // always use the same Oxford ink and paper for recognition and hashing.
    canvas.style.background = "transparent";
    const paper = doc.createElement("div");
    paper.style.cssText = "background:var(--bg-proof);border:1px solid var(--border-color);border-radius:6px";
    root.appendChild(paper);
    paper.appendChild(canvas);
    function sample(e) {
      const rect = canvas.getBoundingClientRect();
      const p = { x: (e.clientX - rect.left) * canvas.width / rect.width, y: (e.clientY - rect.top) * canvas.height / rect.height,
        pressure: e.pressure > 0 ? e.pressure : e.force > 0 ? e.force : 0.5 };
      const last = active.points[active.points.length - 1];
      if (last && last.x === p.x && last.y === p.y) return;
      active.points.push(p);
      drawSample(ctx, active, active.points.length - 1, false);
    }
    function start(e, id) {
      if (active || e.button > 0) return false;
      activeId = id;
      active = { tool, width: tool === "eraser" ? 24 : 4, points: [] };
      ctx.strokeStyle = ctx.fillStyle = win.getComputedStyle(root).color;
      sample(e);
      return true;
    }
    function end(cancel) {
      if (!active) return;
      if (!cancel) {
        drawSample(ctx, active, active.points.length - 1, true);
        stack.add(active);
      }
      active = activeId = null;
      if (cancel) redraw(); else controls();
    }
    if (win.PointerEvent) {
      listen(canvas, "pointerdown", e => { if (start(e, e.pointerId)) canvas.setPointerCapture(e.pointerId); });
      listen(canvas, "pointermove", e => {
        if (activeId !== e.pointerId) return;
        const events = e.getCoalescedEvents?.() || [];
        for (const event of events.length ? events : [e]) sample(event);
      });
      listen(canvas, "pointerup", e => { if (activeId === e.pointerId) { sample(e); end(false); } });
      listen(canvas, "lostpointercapture", e => { if (activeId === e.pointerId) end(true); });
      listen(canvas, "pointercancel", e => { if (activeId === e.pointerId) end(true); });
    } else {
      listen(canvas, "mousedown", e => start(e, "mouse"));
      listen(win, "mousemove", e => { if (activeId === "mouse") sample(e); });
      listen(win, "mouseup", e => { if (activeId === "mouse") { sample(e); end(false); } });
      for (const type of ["touchstart", "touchmove", "touchend", "touchcancel"]) {
        listen(canvas, type, e => {
          e.preventDefault();
          for (const t of Array.from(e.changedTouches)) {
            if (type === "touchstart") start(t, t.identifier);
            else if (activeId === t.identifier) {
              if (type !== "touchcancel") sample(t);
              if (type !== "touchmove") end(type === "touchcancel");
            }
          }
        }, { passive: false });
      }
    }
    function toggle() { root.hidden = !root.hidden; }
    if (opts.shortcut !== false) removers.push(bindToggleShortcut(doc, toggle));

    async function exportPng() {
      let bounds = computeCropBounds(stack.strokes, canvas.width, canvas.height, opts.maxDim);
      if (active || !bounds) return null;
      // Erasing can remove an entire edge or page. Inspect only the ink bounds.
      const { x, y, width, height } = bounds;
      const pixels = ctx.getImageData(x, y, width, height).data;
      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
      for (let j = 0; j < height; j++) {
        for (let i = 0; i < width; i++) {
          if (!pixels[(j * width + i) * 4 + 3]) continue;
          left = Math.min(left, x + i); right = Math.max(right, x + i + 1);
          top = Math.min(top, y + j); bottom = Math.max(bottom, y + j + 1);
        }
      }
      bounds = cropRect(left, top, right, bottom, canvas.width, canvas.height, opts.maxDim);
      if (!bounds) return null;
      const out = doc.createElement("canvas");
      out.width = bounds.outputWidth;
      out.height = bounds.outputHeight;
      const ink = out.getContext("2d");
      ink.drawImage(canvas, bounds.x, bounds.y, bounds.width, bounds.height, 0, 0, out.width, out.height);
      ink.globalCompositeOperation = "source-in";
      ink.fillStyle = "#161922";
      ink.fillRect(0, 0, out.width, out.height);
      ink.globalCompositeOperation = "destination-over";
      ink.fillStyle = "#ffffff";
      ink.fillRect(0, 0, out.width, out.height);
      const dataUrl = out.toDataURL("image/png");
      const bytes = Uint8Array.from(win.atob(dataUrl.split(",")[1]), c => c.charCodeAt(0));
      return { dataUrl, hash: await hashImageBytes(bytes), width: out.width, height: out.height };
    }
    return { canvas, toggle, exportPng, destroy() { removers.forEach(remove => remove()); root.remove(); } };
  }

  LH.sketchpad = { computeCropBounds, strokeWidth, createStrokeStack, hashImageBytes, bindToggleShortcut, createPad };
})();

/* ============================================================================
 * CourseHub — course registry, lazy script loader & namespaced storage.
 *
 * Load order (see index.html):
 *   1. assets/core/hub.js      -> defines window.CourseHub (this file)
 *   2. courses/registry.js     -> CourseHub.configure({ site, courses: [paths] })
 *   3. assets/core/app.js      -> generic rendering engine, boots the hub
 *
 * Per course (lazy, only when the course is opened):
 *   <path>/course.js           -> CourseHub.defineCourse({ id, meta, chapters, scripts, ... })
 *   <path>/<scripts...>        -> CourseHub.data(id).<chapterKey> = { ... }
 *                                 CourseHub.data(id).pastExams      = { ... }
 *                                 CourseHub.registerLabs(id, { ... })
 *
 * Everything works over file:// (plain <script> injection, no fetch / no build step).
 * ========================================================================== */
(function () {
  "use strict";

  const STORAGE_PREFIX = "hub:";
  const SCHEMA_VERSION = 1;

  const courses = new Map(); // id -> CourseRecord
  const scriptPromises = new Map(); // src -> Promise
  const extensions = new Map(); // id -> Extension
  let site = {};
  let coursePaths = [];
  let definingBase = null; // base path of the course.js currently being evaluated

  function normalizeBase(path) {
    let p = String(path || "").replace(/\\/g, "/");
    if (p && !p.endsWith("/")) p += "/";
    return p;
  }

  function loadScript(src) {
    if (scriptPromises.has(src)) return scriptPromises.get(src);
    const promise = new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.async = false;
      el.onload = () => resolve(src);
      el.onerror = () => reject(new Error(`Failed to load script: ${src}`));
      document.head.appendChild(el);
    });
    scriptPromises.set(src, promise);
    return promise;
  }

  function ensureRecord(id) {
    if (!courses.has(id)) {
      courses.set(id, { id, base: "", manifest: null, data: {}, labs: null, loaded: false, loading: null, errors: [] });
    }
    return courses.get(id);
  }

  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(STORAGE_PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
      } catch (e) {
        console.warn("[CourseHub] storage write failed:", e);
      }
    },
    /** Per-course key, e.g. hub:j1ac:mastered */
    courseGet(courseId, key, fallback) {
      return storage.get(`${courseId}:${key}`, fallback);
    },
    courseSet(courseId, key, value) {
      storage.set(`${courseId}:${key}`, value);
    }
  };

  function migrateLegacyStorage(record) {
    const legacy = record.manifest && record.manifest.storage;
    if (!legacy || !legacy.legacyMasteredKey) return;
    if (storage.courseGet(record.id, "mastered", null) !== null) return;
    try {
      const raw = localStorage.getItem(legacy.legacyMasteredKey);
      if (raw) storage.courseSet(record.id, "mastered", JSON.parse(raw));
    } catch (e) {
      /* ignore */
    }
  }

  const listeners = new Map();
  const events = {
    on(type, fn) {
      if (typeof fn !== "function") throw new TypeError("Expected an event listener");
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
      return () => events.off(type, fn);
    },
    off(type, fn) {
      const group = listeners.get(type);
      if (!group) return;
      group.delete(fn);
      if (!group.size) listeners.delete(type);
    },
    emit(type, payload) {
      for (const fn of Array.from(listeners.get(type) || [])) {
        try {
          const result = fn(payload);
          if (result && typeof result.then === "function") {
            Promise.resolve(result).catch(err => console.error("[CourseHub.events]", type, err));
          }
        } catch (err) {
          console.error("[CourseHub.events]", type, err);
        }
      }
    }
  };

  const CourseHub = {
    SCHEMA_VERSION,
    events,
    storage,
    loadScript,

    /* ---------------- site-level configuration (courses/registry.js) ---------------- */
    configure(config) {
      site = Object.assign({}, config.site || {});
      coursePaths = (config.courses || []).map(normalizeBase);
    },
    site() {
      return site;
    },

    /* ---------------- API used by course packages ---------------- */
    /** Called from <course>/course.js */
    defineCourse(manifest) {
      if (!manifest || !manifest.id) throw new Error("[CourseHub] defineCourse requires an id");
      const rec = ensureRecord(manifest.id);
      rec.manifest = Object.assign({ status: "active", chapters: [], scripts: [], meta: {} }, manifest);
      rec.base = definingBase !== null ? definingBase : rec.base;
      if ((manifest.schemaVersion || 1) > SCHEMA_VERSION) {
        console.warn(`[CourseHub] course "${manifest.id}" targets schema v${manifest.schemaVersion}, engine supports v${SCHEMA_VERSION}`);
      }
      return rec;
    },
    /** Mutable content bucket for a course: chapters (by key) and pastExams */
    data(courseId) {
      return ensureRecord(courseId).data;
    },
    /** Interactive labs object for a course */
    registerLabs(courseId, labs) {
      ensureRecord(courseId).labs = labs;
    },

    /* ---------------- API used by the engine ---------------- */
    async loadRegistry() {
      for (const base of coursePaths) {
        definingBase = base;
        try {
          await loadScript(base + "course.js");
        } catch (e) {
          console.error(e);
        } finally {
          definingBase = null;
        }
      }
      return CourseHub.list();
    },
    async loadCourse(courseId) {
      const rec = courses.get(courseId);
      if (!rec || !rec.manifest) throw new Error(`[CourseHub] unknown course "${courseId}"`);
      if (rec.loaded) return rec;
      if (!rec.loading) {
        rec.loading = (async () => {
          for (const rel of rec.manifest.scripts || []) {
            try {
              await loadScript(rec.base + rel);
            } catch (e) {
              rec.errors.push(e.message);
              console.error(e);
            }
          }
          migrateLegacyStorage(rec);
          (rec.manifest.chapters || []).forEach((ch) => {
            if (!rec.data[ch.key]) console.warn(`[CourseHub] ${courseId}: chapter "${ch.key}" declared in course.js but no data registered`);
          });
          rec.loaded = true;
          return rec;
        })();
      }
      return rec.loading;
    },
    get(courseId) {
      return courses.get(courseId) || null;
    },
    list() {
      return coursePaths
        .map((base) => Array.from(courses.values()).find((r) => r.base === base))
        .filter((r) => r && r.manifest);
    },

    /* ---------------- extension registry & utilities ---------------- */
    registerExtension(ext) {
      if (!ext || !ext.id) throw new Error("[CourseHub] registerExtension requires an id");
      extensions.set(ext.id, ext);
    },
    extensions() {
      return Array.from(extensions.values());
    },
    fingerprint(str) {
      const s = String(str == null ? "" : str);
      let h = 0x811c9dc5;
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
      }
      return (h >>> 0).toString(16).padStart(8, "0");
    }
  };

  window.CourseHub = CourseHub;
})();

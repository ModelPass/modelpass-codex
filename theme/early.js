/* ModelPass 0.2.0 / modified from Suzhe AI. Apache-2.0. See NOTICE & CHANGES.md. */
(()=>{if(window!==top || location.protocol!=="app:" || location.host!=="-" || location.pathname!=="/index.html")return;
/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
if (!window.__cdxPrebootActive && document.readyState === "loading") {
    const _pbRawAdd = EventTarget.prototype.addEventListener;
    const _pbRawRem = EventTarget.prototype.removeEventListener;
    const _pbMap = new WeakMap();
    let _pbLastEv = null;
    let _pbLastRes = false;
    const _pbUnwrap = (fn) => {
      let cur = fn;
      for (let i = 0; i < 4 && typeof cur === "function" && typeof cur.__sentry_original__ === "function" && cur.__sentry_original__ !== cur; i++) {
        cur = cur.__sentry_original__;
      }
      return cur;
    };
    const _pbDefaultPlain = (ev) => {
      if (!ev) return false;
      if (ev === _pbLastEv) return _pbLastRes;
      let res = false;
      if (!ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        const t = ev.target;
        if (t && t.closest && t.closest(".ProseMirror[contenteditable='true']")) {
          const k = ev.key || "";
          const c = ev.code || "";
          if (
            k !== "Escape" &&
            k !== "Tab" &&
            k !== "Enter" &&
            k !== "/" &&
            k !== "@" &&
            k !== "$" &&
            k !== ">" &&
            k !== ":" &&
            !k.startsWith("Arrow") &&
            c !== "Enter" &&
            c !== "NumpadEnter" &&
            c !== "Escape" &&
            c !== "Tab" &&
            !c.startsWith("Arrow")
          ) {
            res = k.length === 1 || k === "Backspace" || k === "Delete" || k === "Process" || Boolean(ev.isComposing);
          }
        }
      }
      _pbLastEv = ev;
      _pbLastRes = res;
      return res;
    };
    const _pbParseOpts = (opts) => {
      if (opts == null || typeof opts === "boolean") return { capture: Boolean(opts), once: false, simple: true };
      if (typeof opts === "object") {
        if (opts.signal || opts.passive) return { capture: Boolean(opts.capture), once: Boolean(opts.once), simple: false };
        return { capture: Boolean(opts.capture), once: Boolean(opts.once), simple: true };
      }
      return { capture: false, once: false, simple: true };
    };
    const _pbMakeBucket = (target, capture) => {
      const b = { target, capture, list: [], installed: false, dispatch: null };
      b.dispatch = function (ev) {
        if (window.__cdxPrebootActive) {
          const check = typeof window.__cdxIsPlainKey === "function" ? window.__cdxIsPlainKey : _pbDefaultPlain;
          if (check(ev)) {
            if (window.__cdxPerfStats) window.__cdxPerfStats.typingListenersGated += b.list.length;
            return;
          }
        }
        const snap = b.list.slice();
        if (!snap.length) return;
        let stoppedImm = false;
        const origStopImm = ev.stopImmediatePropagation;
        const hadOwnStopImm = Object.prototype.hasOwnProperty.call(ev, "stopImmediatePropagation");
        ev.stopImmediatePropagation = function () {
          stoppedImm = true;
          return origStopImm.call(this);
        };
        try {
          for (let i = 0; i < snap.length; i++) {
            if (stoppedImm) break;
            const it = snap[i];
            const idx = b.list.indexOf(it);
            if (idx < 0) continue;
            if (it.once) b.list.splice(idx, 1);
            try {
              it.raw.call(b.target, ev);
            } catch (err) {
              if (typeof reportError === "function") reportError(err);
            }
          }
        } finally {
          if (hadOwnStopImm) ev.stopImmediatePropagation = origStopImm;
          else delete ev.stopImmediatePropagation;
        }
      };
      b.dispatch.__cdxInternal = true;
      return b;
    };
    const _pbBuckets = [
      _pbMakeBucket(window, true),
      _pbMakeBucket(window, false),
      _pbMakeBucket(document, true),
      _pbMakeBucket(document, false)
    ];
    const _pbPick = (target, cap) => {
      if (target === window) return cap ? _pbBuckets[0] : _pbBuckets[1];
      if (target === document) return cap ? _pbBuckets[2] : _pbBuckets[3];
      return null;
    };
    const _pbMuxAdd = (target, origFn, rawFn, opts) => {
      const p = _pbParseOpts(opts);
      if (!p.simple) return false;
      const b = _pbPick(target, p.capture);
      if (!b) return false;
      for (let i = 0; i < b.list.length; i++) {
        if (b.list[i].raw === rawFn || b.list[i].orig === origFn) return true;
      }
      b.list.push({ orig: origFn, raw: rawFn, once: p.once });
      if (!b.installed) {
        b.installed = true;
        _pbRawAdd.call(b.target, "keydown", b.dispatch, b.capture);
      }
      return true;
    };
    const _pbMuxRem = (target, origFn, rawFn, opts) => {
      const cap = typeof opts === "boolean" ? opts : Boolean(opts && opts.capture);
      const b = _pbPick(target, cap);
      if (!b) return false;
      let removed = false;
      for (let i = b.list.length - 1; i >= 0; i--) {
        if (b.list[i].orig === origFn || b.list[i].raw === rawFn) {
          b.list.splice(i, 1);
          removed = true;
        }
      }
      return removed;
    };
    window.__cdxPrebootActive = true;
    window.__cdxRawETAdd = _pbRawAdd;
    window.__cdxRawETRem = _pbRawRem;
    window.__cdxPrebootMuxAdd = _pbMuxAdd;
    window.__cdxPrebootMuxRem = _pbMuxRem;
    const _pbAdd = function (type, fn, opts) {
      if (!window.__cdxPrebootActive) return _pbRawAdd.call(this, type, fn, opts);
      const rawFn = _pbUnwrap(fn);
      if (type === "keydown" && typeof rawFn === "function" && !rawFn.__cdxInternal && (this === window || this === document)) {
        if (_pbMuxAdd(this, fn, rawFn, opts)) return;
        let w = _pbMap.get(rawFn);
        if (!w) {
          w = function (ev) {
            if (window.__cdxPrebootActive) {
              const check = typeof window.__cdxIsPlainKey === "function" ? window.__cdxIsPlainKey : _pbDefaultPlain;
              if (check(ev)) {
                if (window.__cdxPerfStats) window.__cdxPerfStats.typingListenersGated++;
                return;
              }
            }
            return rawFn.call(this, ev);
          };
          _pbMap.set(rawFn, w);
        }
        return _pbRawAdd.call(this, type, w, opts);
      }
      return _pbRawAdd.call(this, type, rawFn, opts);
    };
    const _pbRem = function (type, fn, opts) {
      const rawFn = _pbUnwrap(fn);
      if (type === "keydown" && (this === window || this === document)) {
        _pbMuxRem(this, fn, rawFn, opts);
      }
      const w = typeof rawFn === "function" ? _pbMap.get(rawFn) : null;
      if (w) _pbRawRem.call(this, type, w, opts);
      if (rawFn !== fn) _pbRawRem.call(this, type, rawFn, opts);
      return _pbRawRem.call(this, type, fn, opts);
    };
    EventTarget.prototype.addEventListener = _pbAdd;
    EventTarget.prototype.removeEventListener = _pbRem;
    window.__cdxPrebootClean = () => {
      window.__cdxPrebootActive = false;
      _pbLastEv = null;
      try {
        if (EventTarget.prototype.addEventListener === _pbAdd) EventTarget.prototype.addEventListener = _pbRawAdd;
        if (EventTarget.prototype.removeEventListener === _pbRem) EventTarget.prototype.removeEventListener = _pbRawRem;
        for (let i = 0; i < _pbBuckets.length; i++) {
          const b = _pbBuckets[i];
          if (b.installed) {
            _pbRawRem.call(b.target, "keydown", b.dispatch, b.capture);
            b.installed = false;
          }
          for (let j = 0; j < b.list.length; j++) {
            const it = b.list[j];
            _pbRawAdd.call(b.target, "keydown", it.raw, it.once ? { capture: b.capture, once: true } : b.capture);
          }
          b.list.length = 0;
        }
      } catch {}
      delete window.__cdxPrebootActive;
      delete window.__cdxRawETAdd;
      delete window.__cdxRawETRem;
      delete window.__cdxPrebootMuxAdd;
      delete window.__cdxPrebootMuxRem;
      delete window.__cdxPrebootClean;
    };
  }

})()
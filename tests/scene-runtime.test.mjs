import test from "node:test";
import assert from "node:assert/strict";
import { createSceneController } from "../scripts/scene-runtime.mjs";

function harness({ hidden = false, reduced = false, hasObserver = true } = {}) {
  let nextId = 1;
  const frames = new Map();
  const listeners = new Map();
  const docListeners = new Map();
  const mediaListeners = new Map();
  let observerInstance;
  const view = {
    devicePixelRatio: 3,
    requestAnimationFrame(callback) { const id = nextId++; frames.set(id, callback); return id; },
    cancelAnimationFrame(id) { frames.delete(id); },
    addEventListener(name, fn) { listeners.set(name, fn); },
    removeEventListener(name) { listeners.delete(name); },
    matchMedia() {
      return {
        matches: reduced,
        addEventListener(name, fn) { mediaListeners.set(name, fn); },
        removeEventListener(name) { mediaListeners.delete(name); }
      };
    }
  };
  const doc = {
    hidden,
    addEventListener(name, fn) { docListeners.set(name, fn); },
    removeEventListener(name) { docListeners.delete(name); }
  };
  class RO {
    constructor(callback) { this.callback = callback; observerInstance = this; this.disconnected = false; }
    observe() {}
    disconnect() { this.disconnected = true; }
  }
  const container = { getBoundingClientRect: () => ({ width: 320, height: 180 }) };
  const api = {
    view, doc, container, frames, listeners, docListeners, mediaListeners,
    get observer() { return observerInstance; },
    flush(time = 16) {
      const pending = [...frames.entries()];
      frames.clear();
      for (const [, callback] of pending) callback(time);
    }
  };
  api.controller = (adapter, opts = {}) => createSceneController(container, adapter, {
    window: view, document: doc, ResizeObserver: hasObserver ? RO : undefined,
    requestAnimationFrame: view.requestAnimationFrame,
    cancelAnimationFrame: view.cancelAnimationFrame,
    matchMedia: view.matchMedia,
    ...opts
  });
  return api;
}

test("controller measures container and caps pixel ratio", () => {
  const h = harness();
  let size;
  h.controller({ resize(value) { size = value; }, render() {} });
  assert.deepEqual(size, { width: 320, height: 180, pixelRatio: 1.5, reducedMotion: false });
});

test("repeated play calls never create duplicate animation loops", () => {
  const h = harness();
  const c = h.controller({ render() {}, isActive: () => true });
  c.play();
  c.play();
  assert.equal(h.frames.size, 1);
  h.flush();
  assert.equal(h.frames.size, 1);
});

test("hidden document pauses and returning resumes one loop", () => {
  const h = harness();
  let pauses = 0;
  const c = h.controller({ render() {}, pause() { pauses++; }, isActive: () => true });
  h.doc.hidden = true;
  h.docListeners.get("visibilitychange")();
  assert.equal(c.state, "paused");
  assert.equal(h.frames.size, 0);
  assert.equal(pauses, 1);
  h.doc.hidden = false;
  h.docListeners.get("visibilitychange")();
  assert.equal(c.state, "playing");
  assert.equal(h.frames.size, 1);
});

test("Explore is a single deliberate transition until reset", () => {
  const h = harness();
  let explores = 0;
  const c = h.controller({ render() {}, explore() { explores++; }, isActive: () => true });
  assert.equal(c.explore(), true);
  assert.equal(c.explore(), false);
  assert.equal(explores, 1);
  c.reset();
  assert.equal(c.state, "playing");
  assert.equal(c.explore(), true);
});

test("reduced motion renders a static state without scheduling frames", () => {
  const h = harness({ reduced: true });
  let renders = 0;
  const c = h.controller({ render() { renders++; }, isActive: () => true });
  assert.equal(c.reducedMotion, true);
  assert.equal(h.frames.size, 0);
  assert.ok(renders >= 1);
  assert.equal(c.explore(), false);
});

test("destroy disconnects observers, listeners and pending frames", () => {
  const h = harness();
  let destroyed = 0;
  const c = h.controller({ render() {}, destroy() { destroyed++; }, isActive: () => true });
  assert.equal(h.frames.size, 1);
  c.destroy();
  assert.equal(c.state, "destroyed");
  assert.equal(h.frames.size, 0);
  assert.equal(h.observer.disconnected, true);
  assert.equal(h.docListeners.size, 0);
  assert.equal(destroyed, 1);
  c.destroy();
  assert.equal(destroyed, 1);
});

test("window resize fallback is registered without ResizeObserver", () => {
  const h = harness({ hasObserver: false });
  let measured = 0;
  h.controller({ resize() { measured++; }, render() {} });
  assert.equal(h.listeners.has("resize"), true);
  h.listeners.get("resize")();
  assert.equal(measured, 2);
});

test("completed Explore transition settles and can be replayed", () => {
  const h = harness();
  let active = true;
  const c = h.controller({
    render() {},
    update() { active = false; },
    explore() { active = true; },
    isActive() { return active; }
  });
  assert.equal(c.explore(), true);
  h.flush(32);
  assert.equal(c.state, "idle");
  assert.equal(c.explore(), true);
});

test("runtime forwards live reduced-motion preference changes", () => {
  const h = harness();
  const changes = [];
  const c = h.controller({
    render() {},
    setReducedMotion(value) { changes.push(value); },
    isActive: () => true
  });
  h.mediaListeners.get("change")({ matches: true });
  assert.deepEqual(changes, [true]);
  assert.equal(c.reducedMotion, true);
  assert.equal(c.state, "idle");
  assert.equal(h.frames.size, 0);
  h.mediaListeners.get("change")({ matches: false });
  assert.deepEqual(changes, [true, false]);
  assert.equal(c.state, "playing");
  assert.equal(h.frames.size, 1);
});

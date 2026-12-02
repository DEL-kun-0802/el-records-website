/**
 * EL Records shared 2D scene lifecycle controller.
 * This framework-agnostic controller is used by the homepage's world adapters.
 * Feature-branch changes remain gated by pull-request review and deployment approval.
 */
const noop = () => {};

export function createSceneController(container, adapter, options = {}) {
  if (!container) throw new TypeError("A scene container is required.");
  if (!adapter || typeof adapter.render !== "function") {
    throw new TypeError("A scene adapter with render(context) is required.");
  }

  const view = options.window ?? globalThis.window;
  const doc = options.document ?? view?.document ?? globalThis.document;
  const raf = options.requestAnimationFrame ?? view?.requestAnimationFrame?.bind(view);
  const caf = options.cancelAnimationFrame ?? view?.cancelAnimationFrame?.bind(view);
  const ResizeObserverCtor = options.ResizeObserver ?? view?.ResizeObserver;
  const matchMedia = options.matchMedia ?? view?.matchMedia?.bind(view);
  if (!raf || !caf) throw new Error("Animation frame APIs are unavailable.");

  const dprCap = options.pixelRatioCap ?? 1.5;
  const reducedQuery = matchMedia?.("(prefers-reduced-motion: reduce)");
  let reducedMotion = Boolean(reducedQuery?.matches);
  let state = "idle";
  let frameId = null;
  let lastTime = null;
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let destroyed = false;
  let observer = null;

  const context = {
    container,
    get reducedMotion() { return reducedMotion; },
    get state() { return state; },
    get size() { return { width, height, pixelRatio }; },
    requestRender: () => renderStatic()
  };

  function measure() {
    if (destroyed) return;
    const rect = container.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    pixelRatio = Math.min(view?.devicePixelRatio || 1, dprCap);
    adapter.resize?.({ width, height, pixelRatio, reducedMotion });
    renderStatic();
  }

  function renderStatic() {
    if (destroyed) return;
    adapter.render({ time: 0, delta: 0, width, height, pixelRatio, reducedMotion, state });
  }

  function stopFrame() {
    if (frameId !== null) caf(frameId);
    frameId = null;
    lastTime = null;
  }

  function tick(time) {
    frameId = null;
    if (destroyed || state === "paused" || doc?.hidden || reducedMotion) return;
    const delta = lastTime === null ? 0 : Math.min(64, Math.max(0, time - lastTime));
    lastTime = time;
    adapter.update?.({ time, delta, width, height, pixelRatio, state });
    adapter.render({ time, delta, width, height, pixelRatio, reducedMotion, state });
    if (adapter.isActive?.() !== false) frameId = raf(tick);
    else if (state === "exploring") state = "idle";
  }

  function schedule() {
    if (destroyed || frameId !== null || reducedMotion || doc?.hidden || state === "paused") return;
    frameId = raf(tick);
  }

  function onVisibilityChange() {
    if (doc?.hidden) {
      if (state !== "destroyed") state = "paused";
      stopFrame();
      adapter.pause?.();
    } else if (!destroyed) {
      state = "playing";
      adapter.play?.();
      renderStatic();
      schedule();
    }
  }

  function onMotionChange(event) {
    reducedMotion = Boolean(event.matches);
    adapter.setReducedMotion?.(reducedMotion);
    if (reducedMotion) {
      state = "idle";
      stopFrame();
      adapter.pause?.();
      renderStatic();
    } else if (!destroyed && !doc?.hidden) {
      state = "playing";
      adapter.play?.();
      schedule();
    }
  }

  function onWindowResize() { measure(); }

  const observerCallback = () => measure();
  if (ResizeObserverCtor) {
    observer = new ResizeObserverCtor(observerCallback);
    observer.observe(container);
  } else {
    view?.addEventListener?.("resize", onWindowResize);
  }
  doc?.addEventListener?.("visibilitychange", onVisibilityChange);
  reducedQuery?.addEventListener?.("change", onMotionChange);

  measure();
  if (reducedMotion) {
    state = "idle";
    adapter.setReducedMotion?.(true);
    renderStatic();
  } else if (!doc?.hidden) {
    state = "playing";
    adapter.play?.();
    schedule();
  } else {
    state = "paused";
  }

  return Object.freeze({
    get state() { return state; },
    get reducedMotion() { return reducedMotion; },
    resize: measure,
    play() {
      if (destroyed || doc?.hidden) return;
      state = "playing";
      adapter.play?.();
      renderStatic();
      schedule();
    },
    pause() {
      if (destroyed) return;
      state = "paused";
      stopFrame();
      adapter.pause?.();
    },
    explore() {
      if (destroyed || reducedMotion || state === "exploring") return false;
      state = "exploring";
      adapter.explore?.();
      schedule();
      return true;
    },
    reset() {
      if (destroyed) return;
      adapter.reset?.();
      state = reducedMotion ? "idle" : "playing";
      renderStatic();
      schedule();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      state = "destroyed";
      stopFrame();
      observer?.disconnect();
      view?.removeEventListener?.("resize", onWindowResize);
      doc?.removeEventListener?.("visibilitychange", onVisibilityChange);
      reducedQuery?.removeEventListener?.("change", onMotionChange);
      adapter.destroy?.();
    }
  });
}

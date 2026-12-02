/**
 * ECHOLUMEN's world-specific 2D scene adapter.
 * Rendering is canvas-based; the shared lifecycle controller owns scheduling.
 */
export function createEcholumenAdapter(canvas, { container = canvas?.parentElement } = {}) {
  if (!canvas || !container) throw new TypeError("ECHOLUMEN needs a canvas and scene container.");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("A 2D canvas context is unavailable.");

  const figure = document.createElement("img");
  figure.src = "./artwork/protagonist-walk-cycle.svg";\n  figure.className = "echolumen-figure";
  figure.alt = "";
  figure.setAttribute("aria-hidden", "true");
  Object.assign(figure.style, {
    position: "absolute",
    zIndex: "0",
    height: "88%",
    width: "auto",
    maxWidth: "65%",
    left: "50%",
    bottom: "-1%",
    transform: "translateX(-50%)",
    mixBlendMode: "screen",
    opacity: ".9",
    pointerEvents: "none",
    objectFit: "contain"
  });
  container.insertBefore(figure, canvas.nextSibling);

  let width = 1;
  let height = 1;
  let pixelRatio = 1;
  let openStarted = null;
  let bloodStarted = null;
  let reducedMotion = false;
  let destroyed = false;
  let staticOpen = false;

  let seed = 1708;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const eyes = Array.from({ length: 190 }, () => ({
    x: .035 + random() * .93,
    y: .035 + random() * .88,
    scale: .35 + random() * .85,
    delay: random() * 1900,
    phase: random() * Math.PI * 2
  }));

  function resize({ width: nextWidth, height: nextHeight, pixelRatio: nextRatio = 1 }) {
    if (destroyed) return;
    width = Math.max(1, nextWidth);
    height = Math.max(1, nextHeight);
    pixelRatio = Math.max(1, nextRatio);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    figure.style.height = width < 600 ? "78%" : "88%";
    figure.style.maxWidth = width < 600 ? "88%" : "65%";
  }

  function render({ time = performance.now(), reducedMotion: motion = reducedMotion } = {}) {
    if (destroyed) return;
    reducedMotion = Boolean(motion);
    const now = reducedMotion ? 0 : time;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);

    const background = context.createRadialGradient(
      width * .5, height * .48, 8, width * .5, height * .48, Math.max(width, height) * .78
    );
    background.addColorStop(0, "#3a0718");
    background.addColorStop(.42, "#170710");
    background.addColorStop(1, "#030205");
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);

    const openingDuration = 2450;
    const tearDuration = 1500;
    for (const eye of eyes) {
      const progress = staticOpen ? 1 : openStarted === null ? 0 :
        reducedMotion ? 1 : Math.max(0, Math.min(1, (now - openStarted - eye.delay) / openingDuration));
      if (progress <= 0) continue;

      const x = eye.x * width;
      const y = eye.y * height;
      const radiusX = (5.5 + eye.scale * 8.5) * Math.max(.72, Math.min(1.25, width / 900));
      const radiusY = (2.5 + eye.scale * 5.5) * progress;
      const pulse = reducedMotion ? 0 : Math.sin(now / 850 + eye.phase) * .08;

      context.save();
      context.translate(x, y);
      context.globalAlpha = .5 + eye.scale * .35;
      context.fillStyle = "#050307";
      context.beginPath();
      context.ellipse(0, 0, radiusX + 3, radiusY + 2, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#b8a8b1";
      context.beginPath();
      context.ellipse(0, 0, radiusX, Math.max(1, radiusY), 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#8e1733";
      context.beginPath();
      context.ellipse(0, 0, Math.max(1.5, radiusX * .43), Math.max(1, radiusY * .78), 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#08050a";
      context.beginPath();
      context.ellipse(0, 0, Math.max(1, radiusX * .17), Math.max(1, radiusY * .62), 0, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 1;
      context.strokeStyle = "#3a101f";
      context.lineWidth = 1.4;
      context.beginPath();
      context.moveTo(-radiusX, 0);
      context.quadraticCurveTo(0, -radiusY * (1.8 + pulse), radiusX, 0);
      context.stroke();

      if (bloodStarted !== null) {
        const tearProgress = reducedMotion ? 1 :
          Math.max(0, Math.min(1, (now - bloodStarted - eye.delay * .32) / tearDuration));
        if (tearProgress > 0) {
          const length = tearProgress * (22 + eye.scale * 52);
          context.strokeStyle = "#a30b2d";
          context.lineWidth = 1.2 + eye.scale * .8;
          context.beginPath();
          context.moveTo(0, radiusY);
          context.bezierCurveTo(-3, radiusY + length * .28, 3, radiusY + length * .72, 0, radiusY + length);
          context.stroke();
          context.fillStyle = "#b40d32";
          context.beginPath();
          context.ellipse(0, radiusY + length, 1.4 + eye.scale, 2.2 + eye.scale, 0, 0, Math.PI * 2);
          context.fill();
        }
      }
      context.restore();
    }

    const vignette = context.createRadialGradient(
      width * .5, height * .5, Math.min(width, height) * .16,
      width * .5, height * .5, Math.max(width, height) * .72
    );
    vignette.addColorStop(0, "transparent");
    vignette.addColorStop(1, "#0000008c");
    context.fillStyle = vignette;
    context.fillRect(0, 0, width, height);
  }

  return Object.freeze({
    resize,
    render,
    setVisible(value) { figure.hidden = !value; },
    play() {
      if (destroyed || reducedMotion) return;
      if (openStarted === null) openStarted = performance.now();
    },
    pause() {},
    explore() {
      if (destroyed || reducedMotion) return;
      if (openStarted === null) openStarted = performance.now();
      if (bloodStarted === null) bloodStarted = performance.now();
    },
    reset() {
      if (destroyed) return;
      openStarted = null;
      bloodStarted = null;
      staticOpen = false;
    },
    setReducedMotion(value) {
      reducedMotion = Boolean(value);
      if (reducedMotion) {
        staticOpen = true;
        openStarted = null;
        bloodStarted = null;
      } else {
        staticOpen = false;
      }
    },
    isActive() {
      if (destroyed || reducedMotion) return false;
      const now = performance.now();
      const openingActive = openStarted !== null && now - openStarted < 4400;
      const bleedingActive = bloodStarted !== null && now - bloodStarted < 3600;
      return openingActive || bleedingActive;
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      figure.remove();
    }
  });
}

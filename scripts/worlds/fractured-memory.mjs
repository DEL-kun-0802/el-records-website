/**
 * FRACTURED MEMORY — The Holy Glitch.
 * A silver cross flickers through a restrained signal fracture, then shines on Explore.
 */
const markup = `
<style>
.fractured-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.fractured-art .cross-glow{opacity:.16;filter:blur(18px);transition:opacity 1.2s ease,filter 1.2s ease}
.fractured-stage.is-exploring .cross-glow{opacity:.9;filter:blur(28px)}
.fractured-art .holy-cross{opacity:.62;filter:drop-shadow(0 0 10px #d8d5e7);animation:cross-flicker 7s steps(1,end) infinite}
.fractured-stage.is-exploring .holy-cross{opacity:1;filter:drop-shadow(0 0 24px #fff4d6)}
.fractured-art .fracture{opacity:.22;transition:opacity 1s ease}
.fractured-stage.is-exploring .fracture{opacity:.72}
.fractured-art .rays{opacity:.08;transition:opacity 1.4s ease}
.fractured-stage.is-exploring .rays{opacity:.5}
.fractured-art .figure{position:absolute;z-index:3;height:91%;width:auto;max-width:70%;left:50%;bottom:-2%;transform:translateX(-50%);object-fit:contain;pointer-events:none;filter:drop-shadow(0 0 18px #8b829f);opacity:.97}
.fractured-stage.is-mobile .figure{height:82%;max-width:90%}
.fractured-stage.is-paused .fractured-art *{animation-play-state:paused!important}
.fractured-stage.is-reduced-motion .fractured-art *,
.fractured-stage.is-reduced-motion .fractured-art *:before,
.fractured-stage.is-reduced-motion .fractured-art *:after{animation:none!important;transition:none!important}
@keyframes cross-flicker{0%,3%,7%,100%{opacity:.62}4%,6%{opacity:.12}5%{opacity:.82}48%{opacity:.56}49%{opacity:.2}50%{opacity:.7}}
</style>
<svg class="fractured-art" viewBox="0 0 1200 675" role="img" aria-labelledby="fm-title fm-desc" preserveAspectRatio="xMidYMid slice">
<title id="fm-title">Fractured Memory — The Holy Glitch</title>
<desc id="fm-desc">A hooded figure stands beneath a fractured silver cross. The symbol flickers through restrained signal cuts and shines with a calm, radiant light when Explore is activated.</desc>
<defs>
 <linearGradient id="fm-bg" x2="0" y2="1"><stop stop-color="#05050b"/><stop offset=".55" stop-color="#171725"/><stop offset="1" stop-color="#030309"/></linearGradient>
 <radialGradient id="fm-light"><stop stop-color="#f3e9d5" stop-opacity=".62"/><stop offset="1" stop-color="#aaa4c7" stop-opacity="0"/></radialGradient>
 <filter id="fm-blur"><feGaussianBlur stdDeviation="30"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#fm-bg)"/>
<ellipse class="cross-glow" cx="600" cy="180" rx="210" ry="230" fill="url(#fm-light)" filter="url(#fm-blur)"/>
<g class="rays" stroke="#e8e1d4" stroke-width="2"><path d="M600 70L250 675M600 70L950 675M600 70L0 470M600 70L1200 470M600 70V675"/></g>
<g class="fracture" fill="none" stroke="#8e8ca6" stroke-width="3">
 <path d="M0 165H450L475 180H0M750 165H1200V180H725"/>
 <path d="M0 310H380L410 322H0M820 310H1200V322H790"/>
 <path d="M180 0L220 675M1020 0L980 675" stroke-dasharray="12 18"/>
</g>
<g class="holy-cross" fill="none" stroke="#e8e2d8" stroke-linecap="square">
 <path d="M600 65V315" stroke-width="20"/>
 <path d="M515 145H685" stroke-width="18"/>
 <path d="M600 65V315M515 145H685" stroke="#fff9ed" stroke-width="3"/>
</g>
<g class="fracture" fill="#c5c1d5"><rect x="480" y="130" width="72" height="3"/><rect x="660" y="157" width="55" height="3"/><rect x="570" y="280" width="90" height="2"/></g>
<path d="M0 570Q600 510 1200 570V675H0Z" fill="#030308"/>
<ellipse cx="600" cy="600" rx="340" ry="42" fill="#b5abc8" opacity=".08"/>
</svg>`;

export function createFracturedMemoryAdapter(container) {
  if (!container) throw new TypeError("FRACTURED MEMORY needs a scene container.");
  const stage = document.createElement("div");
  stage.className = "fractured-stage";
  stage.style.cssText = "position:absolute;inset:0;overflow:hidden;background:#05050b;";
  stage.innerHTML = markup;
  const figure = document.createElement("img");
  figure.className = "figure";
  figure.src = "./artwork/protagonist-walk-cycle.svg";
  figure.alt = "";
  figure.setAttribute("aria-hidden", "true");
  figure.draggable = false;
  stage.append(figure);
  container.append(stage);
  let destroyed = false;
  return Object.freeze({
    resize({ width = 1200 } = {}) { if (!destroyed) stage.classList.toggle("is-mobile", width < 600); },
    render() {},
    play() { if (!destroyed) stage.classList.remove("is-paused"); },
    pause() { if (!destroyed) stage.classList.add("is-paused"); },
    explore() { if (!destroyed) stage.classList.add("is-exploring"); },
    reset() { if (!destroyed) stage.classList.remove("is-exploring"); },
    setReducedMotion(value) {
      if (destroyed) return;
      const reduced = Boolean(value);
      stage.classList.toggle("is-reduced-motion", reduced);
      figure.src = reduced ? "./artwork/protagonist-idle-study.svg" : "./artwork/protagonist-walk-cycle.svg";
    },
    setVisible(value) { if (!destroyed) stage.hidden = !value; },
    isActive() { return false; },
    destroy() { if (!destroyed) { destroyed = true; stage.remove(); } }
  });
}

/**
 * IN DARKNESS — The Blackfire Husk.
 * Environmental black flame and smoke; protagonist artwork stays unchanged.
 */
const markup = `
<style>
.blackfire-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.blackfire-art .smoke{opacity:.28;animation:smoke-drift 14s ease-in-out infinite alternate;transform-origin:50% 50%}
.blackfire-art .flame{transform-origin:50% 100%;animation:blackfire-breathe 4.8s ease-in-out infinite alternate}
.blackfire-art .flame:nth-of-type(2n){animation-delay:-2.1s}
.blackfire-art .embers{animation:ash-fall 9s linear infinite}
.blackfire-art .ground-glow{opacity:.18;transition:opacity 1.2s ease}
.blackfire-stage.is-exploring .ground-glow{opacity:.7}
.blackfire-art .flame-edge{opacity:.38;transition:opacity 1.2s ease,stroke-width 1.2s ease}
.blackfire-stage.is-exploring .flame-edge{opacity:.95;stroke-width:10}
.blackfire-art .void-halo{opacity:.22;transition:opacity 1.2s ease}
.blackfire-stage.is-exploring .void-halo{opacity:.65}
.blackfire-art .figure{position:absolute;z-index:3;height:91%;width:auto;max-width:70%;left:50%;bottom:-2%;transform:translateX(-50%);object-fit:contain;pointer-events:none;filter:drop-shadow(0 0 18px #77717d);opacity:.98}
.blackfire-stage.is-mobile .figure{height:82%;max-width:90%}
.blackfire-stage.is-paused .blackfire-art *{animation-play-state:paused!important}
.blackfire-stage.is-reduced-motion .blackfire-art *,
.blackfire-stage.is-reduced-motion .blackfire-art *:before,
.blackfire-stage.is-reduced-motion .blackfire-art *:after{animation:none!important;transition:none!important}
@keyframes blackfire-breathe{from{transform:scaleY(.92) skewX(-1.2deg)}to{transform:scaleY(1.08) skewX(1.2deg)}}
@keyframes smoke-drift{from{transform:translateX(-14px) scale(1)}to{transform:translateX(16px) scale(1.08)}}
@keyframes ash-fall{0%{transform:translateY(-24px);opacity:.05}40%{opacity:.7}100%{transform:translateY(36px);opacity:.08}}
</style>
<svg class="blackfire-art" viewBox="0 0 1200 675" role="img" aria-labelledby="bf-title bf-desc" preserveAspectRatio="xMidYMid slice">
<title id="bf-title">In Darkness — The Blackfire Husk</title>
<desc id="bf-desc">A hooded figure stands in a near-black void. Heavy black flames climb around him, edged with faint ash-grey light. Explore makes the fire rise and the ground glow while keeping the figure readable.</desc>
<defs>
 <linearGradient id="bf-bg" x2="0" y2="1"><stop stop-color="#020205"/><stop offset=".6" stop-color="#0b0910"/><stop offset="1" stop-color="#010103"/></linearGradient>
 <linearGradient id="bf-flame" x2="0" y2="1"><stop stop-color="#a8a2b2" stop-opacity=".72"/><stop offset=".18" stop-color="#4c4657" stop-opacity=".88"/><stop offset=".62" stop-color="#17141e" stop-opacity=".96"/><stop offset="1" stop-color="#050408" stop-opacity=".08"/></linearGradient>
 <radialGradient id="bf-halo"><stop stop-color="#61586e" stop-opacity=".5"/><stop offset="1" stop-color="#08070c" stop-opacity="0"/></radialGradient>
 <filter id="bf-blur"><feGaussianBlur stdDeviation="30"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#bf-bg)"/>
<ellipse class="void-halo" cx="600" cy="390" rx="420" ry="330" fill="url(#bf-halo)" filter="url(#bf-blur)"/>
<g class="smoke" fill="#292431" filter="url(#bf-blur)">
 <ellipse cx="250" cy="260" rx="260" ry="120"/><ellipse cx="950" cy="250" rx="280" ry="130"/><ellipse cx="600" cy="130" rx="300" ry="100"/>
</g>
<path d="M0 520Q300 465 600 500Q900 465 1200 520V675H0Z" fill="#030205"/>
<path d="M0 570Q300 510 600 545Q900 510 1200 570" fill="none" stroke="#57515e" stroke-width="2" opacity=".24"/>
<g class="ground-glow" filter="url(#bf-blur)"><ellipse cx="600" cy="610" rx="470" ry="90" fill="#71677b"/></g>
<g class="flame" fill="url(#bf-flame)">
 <path d="M0 675Q25 520 115 405Q80 570 185 590Q155 390 285 250Q245 500 375 550L400 675Z"/>
 <path d="M1200 675Q1175 520 1085 405Q1120 570 1015 590Q1045 390 915 250Q955 500 825 550L800 675Z"/>
 <path d="M170 675Q145 560 220 470Q200 555 270 585Q245 440 345 355Q320 540 415 600L430 675Z"/>
 <path d="M1030 675Q1055 560 980 470Q1000 555 930 585Q955 440 855 355Q880 540 785 600L770 675Z"/>
 <path d="M420 650Q400 550 470 480Q455 555 510 575Q500 465 570 400Q565 535 610 590L620 675Z"/>
 <path d="M780 650Q800 550 730 480Q745 555 690 575Q700 465 630 400Q635 535 590 590L580 675Z"/>
</g>
<g class="flame-edge" fill="none" stroke="#c2b9cc" stroke-linecap="round">
 <path d="M80 640Q40 520 135 380Q110 510 205 540Q185 420 290 285" stroke-width="5"/>
 <path d="M1120 640Q1160 520 1065 380Q1090 510 995 540Q1015 420 910 285" stroke-width="5"/>
 <path d="M330 650Q300 555 370 455Q360 550 430 585" stroke-width="4"/>
 <path d="M870 650Q900 555 830 455Q840 550 770 585" stroke-width="4"/>
</g>
<g class="embers" fill="#d0c7d8" opacity=".58"><circle cx="180" cy="330" r="3"/><circle cx="280" cy="460" r="2"/><circle cx="385" cy="270" r="2"/><circle cx="1000" cy="350" r="3"/><circle cx="900" cy="450" r="2"/><circle cx="810" cy="285" r="3"/><circle cx="540" cy="230" r="2"/><circle cx="680" cy="330" r="2"/></g>
</svg>`;

export function createBlackfireAdapter(container) {
  if (!container) throw new TypeError("IN DARKNESS needs a scene container.");
  const stage = document.createElement("div");
  stage.className = "blackfire-stage";
  stage.style.cssText = "position:absolute;inset:0;overflow:hidden;background:#020205;";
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

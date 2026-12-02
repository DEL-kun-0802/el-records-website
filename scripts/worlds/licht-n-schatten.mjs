/**
 * LICHT N SCHATTEN — ALT WORLD: Blue Passage.
 * Lightweight layered SVG/DOM scene; the protagonist artwork remains a separate asset.
 */
const markup = `
<style>
.blue-passage-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.blue-passage-art .distant-fire{opacity:.38;animation:blue-fire 5.8s ease-in-out infinite alternate;transform-origin:50% 100%}
.blue-passage-art .near-fire{opacity:.52;animation:blue-near 3.7s ease-in-out infinite alternate;transform-origin:50% 100%}
.blue-passage-art .embers{animation:blue-embers 8s linear infinite}
.blue-passage-art .floor-glow{opacity:.24;transition:opacity 1s ease}
.blue-passage-stage.is-exploring .floor-glow{opacity:.8}
.blue-passage-art .flame-core{opacity:.62;transition:opacity 1s ease,filter 1s ease}
.blue-passage-stage.is-exploring .flame-core{opacity:1;filter:drop-shadow(0 0 12px #399dff)}
.blue-passage-art .flame-edge{transition:stroke-width 1s ease,opacity 1s ease}
.blue-passage-stage.is-exploring .flame-edge{stroke-width:9;opacity:.95}
.blue-passage-art .alley-light{opacity:.25;transition:opacity 1.2s ease}
.blue-passage-stage.is-exploring .alley-light{opacity:.75}
.blue-passage-art .flame-front{opacity:.2;transition:opacity 1.2s ease}
.blue-passage-stage.is-exploring .flame-front{opacity:.62}
.blue-passage-art .figure-halo{opacity:.18;transition:opacity 1s ease}
.blue-passage-stage.is-exploring .figure-halo{opacity:.5}
.blue-passage-art .figure{position:absolute;z-index:3;height:91%;width:auto;max-width:70%;left:50%;bottom:-2%;transform:translateX(-50%);object-fit:contain;pointer-events:none;filter:drop-shadow(0 0 16px #276bb0);opacity:.96}
.blue-passage-stage.is-mobile .figure{height:82%;max-width:90%}
.blue-passage-stage.is-paused .blue-passage-art *{animation-play-state:paused!important}
.blue-passage-stage.is-reduced-motion .blue-passage-art *,
.blue-passage-stage.is-reduced-motion .blue-passage-art *:before,
.blue-passage-stage.is-reduced-motion .blue-passage-art *:after{animation:none!important;transition:none!important}
@keyframes blue-fire{0%{transform:skewX(-1deg) scaleY(.94)}100%{transform:skewX(1.5deg) scaleY(1.06)}}
@keyframes blue-near{0%{transform:translateY(2px) scaleX(.97)}100%{transform:translateY(-3px) scaleX(1.04)}}
@keyframes blue-embers{0%{transform:translateY(18px);opacity:.1}50%{opacity:.8}100%{transform:translateY(-34px);opacity:.12}}
</style>
<svg class="blue-passage-art" viewBox="0 0 1200 675" role="img" aria-labelledby="blue-title blue-desc" preserveAspectRatio="xMidYMid slice">
<title id="blue-title">Licht n SCHATTEN — The Blue Passage</title>
<desc id="blue-desc">The established hooded protagonist stands in a narrow, abandoned stone alley. Cold blue flames climb the walls and spread across the wet ground. Explore awakens the fire around him without changing his appearance.</desc>
<defs>
 <linearGradient id="blue-bg" x2="0" y2="1"><stop stop-color="#030812"/><stop offset=".55" stop-color="#09182b"/><stop offset="1" stop-color="#02050b"/></linearGradient>
 <linearGradient id="blue-stone" x2="1" y2="0"><stop stop-color="#101a2b"/><stop offset=".5" stop-color="#1b2b42"/><stop offset="1" stop-color="#070d19"/></linearGradient>
 <linearGradient id="blue-flame" x2="0" y2="1"><stop stop-color="#d9f5ff" stop-opacity=".95"/><stop offset=".25" stop-color="#62bdff" stop-opacity=".85"/><stop offset="1" stop-color="#1455b7" stop-opacity=".08"/></linearGradient>
 <radialGradient id="blue-halo"><stop stop-color="#287ed2" stop-opacity=".52"/><stop offset="1" stop-color="#07152b" stop-opacity="0"/></radialGradient>
 <filter id="blue-blur"><feGaussianBlur stdDeviation="24"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#blue-bg)"/>
<ellipse cx="600" cy="390" rx="450" ry="300" fill="url(#blue-halo)"/>
<path d="M0 0H385L520 520H0Z" fill="url(#blue-stone)" opacity=".82"/>
<path d="M1200 0H815L680 520H1200Z" fill="url(#blue-stone)" opacity=".82"/>
<g fill="none" stroke="#344967" stroke-width="5" opacity=".42">
 <path d="M0 90L390 145M0 185L420 225M0 290L450 310M1200 90L810 145M1200 185L780 225M1200 290L750 310"/>
 <path d="M120 0L300 520M275 0L400 520M1080 0L900 520M925 0L800 520"/>
 <path d="M390 0Q600 95 810 0M435 0Q600 68 765 0" stroke="#55769a" stroke-width="3"/>
</g>
<path d="M0 520L520 445H680L1200 520V675H0Z" fill="#03070e"/>
<path d="M0 570L520 480H680L1200 570" fill="none" stroke="#315b8b" stroke-width="3" opacity=".45"/>
<g class="alley-light" filter="url(#blue-blur)"><path d="M130 0L420 0L565 550H390Z" fill="#145db0"/><path d="M1070 0L780 0L635 550H810Z" fill="#145db0"/></g>
<!-- Distant wall flames and smaller tongues licking the stone arches. -->
<g class="distant-fire" fill="url(#blue-flame)">
 <path d="M115 520Q70 430 130 355Q115 430 175 450Q150 370 210 300Q190 430 250 465L260 520Z"/>
 <path d="M940 520Q900 425 960 350Q950 430 1000 455Q985 370 1050 285Q1030 430 1090 465L1100 520Z"/>
 <path d="M300 480Q270 400 325 345Q310 415 360 440Q350 365 405 320Q390 420 435 465L445 500Z"/>
 <path d="M755 500Q735 415 790 350Q780 430 825 450Q815 370 875 315Q860 430 900 480Z"/>
 <path d="M32 360Q18 300 55 260Q45 315 82 330L92 405Z"/><path d="M1110 390Q1095 320 1140 270Q1128 335 1170 350L1180 420Z"/>
 <path d="M390 250Q375 205 405 170Q400 215 430 230L438 280Z"/><path d="M760 270Q745 220 780 185Q775 235 805 245L810 295Z"/>
</g>
<g class="floor-glow" filter="url(#blue-blur)"><path d="M500 480L700 480L940 675H260Z" fill="#1768c2"/></g>
<g class="floor-glow" fill="none" stroke="#64bfff" stroke-width="3" opacity=".5"><path d="M520 510L360 675M680 510L840 675M575 500L520 675M625 500L680 675"/></g>
<g class="flame-front near-fire" fill="url(#blue-flame)">
 <path d="M0 675Q25 585 85 550Q65 625 135 675Z"/><path d="M1200 675Q1175 585 1115 550Q1135 625 1065 675Z"/>
 <path d="M280 675Q260 620 300 580Q295 635 345 675Z"/><path d="M920 675Q940 620 900 580Q905 635 855 675Z"/>
</g>
<g class="flame-core" fill="none" stroke="#4caeff" stroke-linecap="round">
 <path class="flame-edge" d="M75 620Q40 540 100 465Q82 535 150 560Q135 475 205 420" stroke-width="5"/>
 <path class="flame-edge" d="M1125 620Q1160 540 1100 465Q1118 535 1050 560Q1065 475 995 420" stroke-width="5"/>
 <path class="flame-edge" d="M315 650Q280 580 330 525Q325 585 375 610" stroke-width="4"/><path class="flame-edge" d="M885 650Q920 580 870 525Q875 585 825 610" stroke-width="4"/>
</g>
<g class="embers" fill="#a7dcff" opacity=".6"><circle cx="185" cy="500" r="3"/><circle cx="260" cy="410" r="2"/><circle cx="990" cy="455" r="3"/><circle cx="1040" cy="360" r="2"/><circle cx="385" cy="530" r="2"/><circle cx="815" cy="510" r="3"/><circle cx="555" cy="465" r="2"/><circle cx="650" cy="430" r="2"/></g>
<ellipse class="figure-halo" cx="600" cy="420" rx="150" ry="230" fill="#398fff" filter="url(#blue-blur)"/>
</svg>`;

export function createBluePassageAdapter(container) {
  if (!container) throw new TypeError("LICHT N SCHATTEN needs a scene container.");
  const stage = document.createElement("div");
  stage.className = "blue-passage-stage";
  stage.style.cssText = "position:absolute;inset:0;overflow:hidden;background:#030812;";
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
  let reducedMotion = false;
  return Object.freeze({
    resize({ width = 1200 } = {}) { if (!destroyed) stage.classList.toggle("is-mobile", width < 600); },
    render() {},
    play() { if (!destroyed) stage.classList.remove("is-paused"); },
    pause() { if (!destroyed) stage.classList.add("is-paused"); },
    explore() { if (!destroyed) stage.classList.add("is-exploring"); },
    reset() { if (!destroyed) stage.classList.remove("is-exploring"); },
    setReducedMotion(value) {
      if (destroyed) return;
      reducedMotion = Boolean(value);
      stage.classList.toggle("is-reduced-motion", reducedMotion);
      figure.src = reducedMotion ? "./artwork/protagonist-idle-study.svg" : "./artwork/protagonist-walk-cycle.svg";
    },
    setVisible(value) { if (!destroyed) stage.hidden = !value; },
    isActive() { return false; },
    destroy() { if (!destroyed) { destroyed = true; stage.remove(); } }
  });
}

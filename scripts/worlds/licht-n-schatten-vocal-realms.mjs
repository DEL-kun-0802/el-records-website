/**
 * LICHT N SCHATTEN — VOCALS REALMS: Spiral of Cinders.
 * A separate red-fire environment around the unchanged ALT WORLD protagonist.
 */
const markup = `
<style>
.vocal-fire-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.vocal-fire-art .embers{animation:cinder-rise 7s linear infinite}
.vocal-fire-art .spiral{fill:none;stroke-linecap:round;stroke-linejoin:round;transform-origin:600px 380px;animation:spiral-turn 18s linear infinite}
.vocal-fire-art .outer-spiral{stroke:#681126;stroke-width:34;opacity:.28;filter:blur(9px)}
.vocal-fire-art .inner-spiral{stroke:#d3294d;stroke-width:8;opacity:.55}
.vocal-fire-art .fire-wall{animation:cinder-breathe 4.2s ease-in-out infinite alternate;transform-origin:50% 100%}
.vocal-fire-art .floor-ring{opacity:.25;transition:opacity 1.2s ease,stroke-width 1.2s ease}
.vocal-fire-stage.is-exploring .floor-ring{opacity:.9;stroke-width:8}
.vocal-fire-art .fire-glow{opacity:.22;transition:opacity 1.2s ease}
.vocal-fire-stage.is-exploring .fire-glow{opacity:.72}
.vocal-fire-art .spiral{transition:opacity 1.2s ease,stroke-width 1.2s ease}
.vocal-fire-stage.is-exploring .inner-spiral{opacity:1;stroke-width:13}
.vocal-fire-stage.is-exploring .outer-spiral{opacity:.62;stroke-width:44}
.vocal-fire-art .figure{position:absolute;z-index:3;height:91%;width:auto;max-width:70%;left:50%;bottom:-2%;transform:translateX(-50%);object-fit:contain;pointer-events:none;filter:drop-shadow(0 0 18px #8e1733);opacity:.98}
.vocal-fire-stage.is-mobile .figure{height:82%;max-width:90%}
.vocal-fire-stage.is-paused .vocal-fire-art *{animation-play-state:paused!important}
.vocal-fire-stage.is-reduced-motion .vocal-fire-art *,
.vocal-fire-stage.is-reduced-motion .vocal-fire-art *:before,
.vocal-fire-stage.is-reduced-motion .vocal-fire-art *:after{animation:none!important;transition:none!important}
@keyframes spiral-turn{to{transform:rotate(360deg)}}
@keyframes cinder-rise{0%{transform:translateY(24px);opacity:.05}45%{opacity:.8}100%{transform:translateY(-42px);opacity:.08}}
@keyframes cinder-breathe{from{transform:scaleY(.94) skewX(-1deg)}to{transform:scaleY(1.06) skewX(1deg)}}
</style>
<svg class="vocal-fire-art" viewBox="0 0 1200 675" role="img" aria-labelledby="vf-title vf-desc" preserveAspectRatio="xMidYMid slice">
<title id="vf-title">Licht n SCHATTEN Vocals Realms — Spiral of Cinders</title>
<desc id="vf-desc">The hooded protagonist stands inside a towering spiral of crimson fire. The flames coil around the space while leaving his silhouette clear. Explore awakens the spiral and the burning ground.</desc>
<defs>
 <linearGradient id="vf-bg" x2="0" y2="1"><stop stop-color="#09030a"/><stop offset=".55" stop-color="#210611"/><stop offset="1" stop-color="#030205"/></linearGradient>
 <linearGradient id="vf-flame" x2="0" y2="1"><stop stop-color="#ffe0df"/><stop offset=".22" stop-color="#ff536c"/><stop offset=".62" stop-color="#b20e35" stop-opacity=".9"/><stop offset="1" stop-color="#3b0618" stop-opacity=".08"/></linearGradient>
 <radialGradient id="vf-halo"><stop stop-color="#a51438" stop-opacity=".58"/><stop offset="1" stop-color="#18030b" stop-opacity="0"/></radialGradient>
 <filter id="vf-blur"><feGaussianBlur stdDeviation="26"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#vf-bg)"/>
<ellipse cx="600" cy="365" rx="470" ry="340" fill="url(#vf-halo)"/>
<path d="M0 0H280L475 560H0ZM1200 0H920L725 560H1200Z" fill="#100812" stroke="#4b1327" stroke-width="7" opacity=".8"/>
<g fill="none" stroke="#6e2038" stroke-width="4" opacity=".38"><path d="M0 130L400 210M0 260L445 310M1200 130L800 210M1200 260L755 310M150 0L360 540M1050 0L840 540"/></g>
<g class="fire-glow" filter="url(#vf-blur)"><path d="M55 620Q0 420 150 250Q105 435 250 475Q220 280 360 120Q315 390 465 520Z" fill="#c21b45"/><path d="M1145 620Q1200 420 1050 250Q1095 435 950 475Q980 280 840 120Q885 390 735 520Z" fill="#c21b45"/></g>
<g class="fire-wall" fill="url(#vf-flame)">
 <path d="M0 675Q35 500 95 420Q70 555 165 570Q125 405 235 285Q210 490 300 535L340 675Z"/>
 <path d="M1200 675Q1165 500 1105 420Q1130 555 1035 570Q1075 405 965 285Q990 490 900 535L860 675Z"/>
 <path d="M170 600Q145 485 220 390Q205 500 275 520Q255 420 335 330Q320 485 390 555L410 650Z"/>
 <path d="M1030 600Q1055 485 980 390Q995 500 925 520Q945 420 865 330Q880 485 810 555L790 650Z"/>
</g>
<g class="fire-glow" filter="url(#vf-blur)" fill="#d51d49"><ellipse cx="600" cy="420" rx="300" ry="230"/></g>
<g transform="translate(600 380)">
 <path class="spiral outer-spiral" d="M-360 170C-510 -80 -190 -310 85 -235C360 -160 430 130 225 275C25 415 -250 260 -205 45C-170 -125 45 -175 175 -65C295 40 210 185 85 175"/>
 <path class="spiral inner-spiral" d="M-360 170C-510 -80 -190 -310 85 -235C360 -160 430 130 225 275C25 415 -250 260 -205 45C-170 -125 45 -175 175 -65C295 40 210 185 85 175"/>
</g>
<g class="floor-ring" fill="none" stroke="#f04a68" stroke-width="4"><ellipse cx="600" cy="605" rx="350" ry="52"/><ellipse cx="600" cy="605" rx="260" ry="34"/><path d="M250 605L600 520L950 605M350 605L600 550L850 605"/></g>
<g class="embers" fill="#ff9aaa" opacity=".72"><circle cx="180" cy="520" r="3"/><circle cx="260" cy="400" r="2"/><circle cx="350" cy="300" r="3"/><circle cx="910" cy="500" r="3"/><circle cx="1030" cy="360" r="2"/><circle cx="820" cy="270" r="3"/><circle cx="510" cy="470" r="2"/><circle cx="700" cy="420" r="2"/><circle cx="600" cy="245" r="3"/></g>
</svg>`;

export function createVocalRealmsAdapter(container) {
  if (!container) throw new TypeError("VOCALS REALMS needs a scene container.");
  const stage = document.createElement("div");
  stage.className = "vocal-fire-stage";
  stage.style.cssText = "position:absolute;inset:0;overflow:hidden;background:#09030a;";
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

/**
 * CLOSED DREAMS — The Glitched Husk.
 * Still protagonist silhouette with restrained signal tears and chromatic cuts.
 */
const markup = `
<style>
.glitch-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.glitch-art .scan{opacity:.16;animation:scan-drift 8s linear infinite}
.glitch-art .tear{opacity:0;transform:translateX(-18px);transition:opacity .45s ease,transform .45s ease}
.glitch-stage.is-exploring .tear{opacity:.82;transform:translateX(0)}
.glitch-art .ghost{opacity:.13;filter:blur(3px);transform:translateX(8px);transition:opacity .8s ease,transform .8s ease}
.glitch-stage.is-exploring .ghost{opacity:.42;transform:translateX(18px)}
.glitch-art .signal{opacity:.22;transition:opacity .7s ease}
.glitch-stage.is-exploring .signal{opacity:.85}
.glitch-art .figure{position:absolute;z-index:3;height:91%;width:auto;max-width:70%;left:50%;bottom:-2%;transform:translateX(-50%);object-fit:contain;pointer-events:none;filter:grayscale(.5) contrast(1.12) drop-shadow(0 0 18px #7b7893);opacity:.92}
.glitch-stage.is-mobile .figure{height:82%;max-width:90%}
.glitch-stage.is-paused .glitch-art *{animation-play-state:paused!important}
.glitch-stage.is-reduced-motion .glitch-art *,
.glitch-stage.is-reduced-motion .glitch-art *:before,
.glitch-stage.is-reduced-motion .glitch-art *:after{animation:none!important;transition:none!important}
@keyframes scan-drift{0%{transform:translateY(-20px)}100%{transform:translateY(20px)}}
</style>
<svg class="glitch-art" viewBox="0 0 1200 675" role="img" aria-labelledby="gd-title gd-desc" preserveAspectRatio="xMidYMid slice">
<title id="gd-title">Closed Dreams — The Glitched Husk</title>
<desc id="gd-desc">A still hooded figure stands in a cold, fractured signal field. Thin scan lines and broken horizontal image slices disturb the darkness without changing the protagonist.</desc>
<defs>
 <linearGradient id="gd-bg" x2="0" y2="1"><stop stop-color="#03050a"/><stop offset=".55" stop-color="#11101a"/><stop offset="1" stop-color="#020307"/></linearGradient>
 <linearGradient id="gd-tear"><stop stop-color="#74d9e8" stop-opacity="0"/><stop offset=".45" stop-color="#74d9e8" stop-opacity=".7"/><stop offset=".55" stop-color="#e24b7a" stop-opacity=".65"/><stop offset="1" stop-color="#e24b7a" stop-opacity="0"/></linearGradient>
 <filter id="gd-blur"><feGaussianBlur stdDeviation="18"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#gd-bg)"/>
<ellipse cx="600" cy="360" rx="300" ry="330" fill="#37364c" opacity=".18" filter="url(#gd-blur)"/>
<g class="scan" stroke="#a8b5ca" stroke-width="1" opacity=".22"><path d="M0 90H1200M0 180H1200M0 270H1200M0 360H1200M0 450H1200M0 540H1200M0 630H1200"/></g>
<g class="ghost"><path d="M535 675V160H665V675Z" fill="#b34771" opacity=".18"/></g>
<g class="signal" fill="none" stroke="#8b879d"><path d="M80 0V675M1120 0V675" stroke-dasharray="2 12"/><path d="M0 335H420M780 335H1200" stroke-width="2" opacity=".5"/></g>
<g class="tear">
 <path d="M0 230H455L485 246H0Z" fill="url(#gd-tear)"/>
 <path d="M735 230H1200V246H715Z" fill="url(#gd-tear)"/>
 <path d="M0 410H390L430 420H0Z" fill="url(#gd-tear)"/>
 <path d="M810 410H1200V420H770Z" fill="url(#gd-tear)"/>
 <path d="M0 520H1200V526H0Z" fill="#d6d0e4" opacity=".16"/>
</g>
<g fill="#b8c2d4" opacity=".3"><rect x="130" y="150" width="110" height="2"/><rect x="940" y="500" width="150" height="2"/><rect x="260" y="580" width="60" height="2"/><rect x="850" y="105" width="90" height="2"/></g>
</svg>`;

export function createClosedDreamsAdapter(container) {
  if (!container) throw new TypeError("CLOSED DREAMS needs a scene container.");
  const stage = document.createElement("div");
  stage.className = "glitch-stage";
  stage.style.cssText = "position:absolute;inset:0;overflow:hidden;background:#03050a;";
  stage.innerHTML = markup;
  const figure = document.createElement("img");
  figure.className = "figure";
  figure.src = "./artwork/protagonist-idle-study.svg";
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
    setReducedMotion(value) { if (!destroyed) stage.classList.toggle("is-reduced-motion", Boolean(value)); },
    setVisible(value) { if (!destroyed) stage.hidden = !value; },
    isActive() { return false; },
    destroy() { if (!destroyed) { destroyed = true; stage.remove(); } }
  });
}

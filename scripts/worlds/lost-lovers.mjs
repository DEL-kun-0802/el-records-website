/**
 * LOST LOVERS — The Shadow's Approach.
 * A separate female shadow silhouette closes in behind the unchanged protagonist.
 * The Explore beat is supernatural horror, non-graphic and without contact detail.
 */
const markup = `
<style>
.lost-lovers-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.lost-lovers-art .mist{opacity:.24;animation:lover-mist 12s ease-in-out infinite alternate}
.lost-lovers-art .shadow-figure{opacity:.5;transform:translate(90px,12px) scale(.92);transform-origin:760px 390px;transition:transform 1.5s cubic-bezier(.2,.7,.2,1),opacity 1.5s ease}
.lost-lovers-stage.is-exploring .shadow-figure{opacity:.94;transform:translate(-95px,-2px) scale(1.04)}
.lost-lovers-art .hair-shadow{animation:hair-drift 5s ease-in-out infinite alternate;transform-origin:760px 230px}
.lost-lovers-art .tendril{stroke-dasharray:260;stroke-dashoffset:260;transition:stroke-dashoffset 1.8s ease}
.lost-lovers-stage.is-exploring .tendril{stroke-dashoffset:0}
.lost-lovers-art .neck-aura{opacity:0;transition:opacity 1.2s ease}
.lost-lovers-stage.is-exploring .neck-aura{opacity:.72}
.lost-lovers-art .figure{position:absolute;z-index:3;height:91%;width:auto;max-width:70%;left:50%;bottom:-2%;transform:translateX(-50%);object-fit:contain;pointer-events:none;filter:drop-shadow(0 0 18px #251020);opacity:.98}
.lost-lovers-stage.is-mobile .figure{height:82%;max-width:90%}
.lost-lovers-stage.is-paused .lost-lovers-art *{animation-play-state:paused!important}
.lost-lovers-stage.is-reduced-motion .lost-lovers-art *,
.lost-lovers-stage.is-reduced-motion .lost-lovers-art *:before,
.lost-lovers-stage.is-reduced-motion .lost-lovers-art *:after{animation:none!important;transition:none!important}
@keyframes lover-mist{from{transform:translateX(-20px)}to{transform:translateX(20px)}}
@keyframes hair-drift{from{transform:rotate(-2deg)}to{transform:rotate(3deg)}}
</style>
<svg class="lost-lovers-art" viewBox="0 0 1200 675" role="img" aria-labelledby="ll-title ll-desc" preserveAspectRatio="xMidYMid slice">
<title id="ll-title">Lost Lovers — The Shadow's Approach</title>
<desc id="ll-desc">A tall female shadow emerges behind the hooded protagonist. On Explore, she leans close to his shoulder in a stylized supernatural horror beat, surrounded by a restrained crimson aura. No graphic injury is shown.</desc>
<defs>
 <linearGradient id="ll-bg" x2="0" y2="1"><stop stop-color="#08040c"/><stop offset=".6" stop-color="#1c0a17"/><stop offset="1" stop-color="#030207"/></linearGradient>
 <radialGradient id="ll-aura"><stop stop-color="#9e214c" stop-opacity=".62"/><stop offset="1" stop-color="#250817" stop-opacity="0"/></radialGradient>
 <filter id="ll-blur"><feGaussianBlur stdDeviation="26"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#ll-bg)"/>
<ellipse cx="750" cy="380" rx="300" ry="330" fill="#3b1029" opacity=".25" filter="url(#ll-blur)"/>
<g class="mist" fill="#4c1c3b" filter="url(#ll-blur)"><ellipse cx="260" cy="340" rx="260" ry="100"/><ellipse cx="900" cy="300" rx="300" ry="110"/></g>
<path d="M0 565Q600 500 1200 565V675H0Z" fill="#050309"/>
<g class="shadow-figure">
 <!-- Hair mass and a deliberately featureless shadow face. -->
 <path class="hair-shadow" d="M690 115Q750 45 825 120Q875 185 830 300L870 510L790 570L720 500L680 300Q630 190 690 115Z" fill="#020106"/>
 <path d="M700 145Q755 100 805 150L800 250Q760 295 715 250Z" fill="#09050d"/>
 <path d="M710 270Q670 310 655 390L625 585L700 605L755 420L800 600L875 585L840 370Q825 290 790 270Z" fill="#08050b" stroke="#321329" stroke-width="4"/>
 <path d="M710 290Q650 340 620 480M820 285Q890 350 910 465" fill="none" stroke="#160a18" stroke-width="24" stroke-linecap="round"/>
</g>
<g class="neck-aura" filter="url(#ll-blur)"><ellipse cx="630" cy="285" rx="105" ry="90" fill="url(#ll-aura)"/></g>
<g fill="none" stroke="#6d244d" stroke-width="5" stroke-linecap="round">
 <path class="tendril" d="M825 350Q720 320 670 270Q640 235 610 255Q585 275 600 300"/>
 <path class="tendril" d="M865 390Q770 370 730 320Q700 285 675 300Q650 315 660 345"/>
 <path class="tendril" d="M820 465Q730 440 700 390Q680 365 655 380"/>
</g>
<ellipse cx="640" cy="295" rx="95" ry="60" fill="url(#ll-aura)" opacity=".16"/>
</svg>`;

export function createLostLoversAdapter(container) {
  if (!container) throw new TypeError("LOST LOVERS needs a scene container.");
  const stage = document.createElement("div");
  stage.className = "lost-lovers-stage";
  stage.style.cssText = "position:absolute;inset:0;overflow:hidden;background:#08040c;";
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

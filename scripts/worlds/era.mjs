/** ERA — the protagonist descends into the Abyss; the silver crucifix catches the light. */
const markup=`
<style>
.era-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.era-art .void-rings{transform-origin:600px 340px;animation:void-turn 48s linear infinite}
.era-art .falling-figure{transform-origin:600px 300px;transition:transform 2.2s cubic-bezier(.45,0,.8,.35),filter 2.2s ease,opacity 2.2s ease}
.era-art .crucifix-glow{opacity:.25;filter:drop-shadow(0 0 4px #dbeaff);transition:opacity 1.2s ease,filter 1.2s ease}
.era-stage.is-exploring .falling-figure{transform:translateY(145px) scale(.88) rotate(3deg);filter:drop-shadow(0 0 26px #160b29);opacity:.78}
.era-stage.is-exploring .crucifix-glow{opacity:1;filter:drop-shadow(0 0 22px #e7f4ff)}
.era-art .abyss-streaks{opacity:.16;animation:abyss-flow 7s linear infinite}
.era-stage.is-exploring .abyss-streaks{opacity:.65;animation-duration:1.8s}
.era-stage.is-paused .era-art *{animation-play-state:paused!important}
.era-stage.is-reduced-motion .era-art *{animation:none!important;transition:none!important}
.era-stage.is-reduced-motion.is-exploring .falling-figure{transform:translateY(55px) scale(.94)}
@keyframes void-turn{to{transform:rotate(360deg)}}@keyframes abyss-flow{to{stroke-dashoffset:-240}}
</style>
<svg class="era-art" viewBox="0 0 1200 675" role="img" aria-labelledby="era-title era-desc" preserveAspectRatio="xMidYMid slice">
<title id="era-title">ERA — The Falling Cross</title><desc id="era-desc">The hooded protagonist falls into a vast dark Abyss while the silver crucifix at his chest catches a focused shaft of light.</desc>
<defs><radialGradient id="era-void"><stop stop-color="#21132d"/><stop offset=".48" stop-color="#0c0915"/><stop offset="1" stop-color="#020207"/></radialGradient><linearGradient id="era-beam" x2="0" y2="1"><stop stop-color="#d8e8ff" stop-opacity="0"/><stop offset=".5" stop-color="#d8e8ff" stop-opacity=".2"/><stop offset="1" stop-color="#d8e8ff" stop-opacity="0"/></linearGradient><filter id="era-blur"><feGaussianBlur stdDeviation="20"/></filter></defs>
<rect width="1200" height="675" fill="url(#era-void)"/>
<g class="void-rings" fill="none" stroke="#79658e" opacity=".25"><ellipse cx="600" cy="340" rx="220" ry="90" stroke-width="2"/><ellipse cx="600" cy="340" rx="360" ry="155" stroke-dasharray="3 18"/><ellipse cx="600" cy="340" rx="500" ry="220" stroke-dasharray="2 25"/></g>
<path d="M430 0H770L665 675H535Z" fill="url(#era-beam)" opacity=".5"/>
<g class="abyss-streaks" fill="none" stroke="#9e85bd" stroke-width="2" stroke-dasharray="32 25"><path d="M80 0L300 675M220 0L390 675M980 0L790 675M1120 0L900 675M480 0L540 675M720 0L660 675"/></g>
<ellipse cx="600" cy="530" rx="270" ry="65" fill="#a8a0c7" opacity=".12" filter="url(#era-blur)"/>
<g class="falling-figure">
<image href="./artwork/protagonist-walk-cycle.svg" x="390" y="45" width="420" height="620" preserveAspectRatio="xMidYMax meet"/>
<g class="crucifix-glow" fill="none" stroke="#e9f3ff" stroke-linecap="round" stroke-linejoin="round">
<path d="M600 330V384M582 348H618" stroke-width="9"/><path d="M600 321V392M576 348H624" stroke-width="3"/>
</g>
</g>
<path d="M0 640Q600 600 1200 640V675H0Z" fill="#020207"/>
</svg>`;
export function createEraAdapter(container){
 if(!container)throw new TypeError("ERA needs a scene container.");
 const stage=document.createElement("div");stage.className="era-stage";stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:#020207;";stage.innerHTML=markup;container.append(stage);let destroyed=false;
 return Object.freeze({
 resize({width=1200}={}){if(!destroyed)stage.classList.toggle("is-mobile",width<600)},render(){},
 play(){if(!destroyed)stage.classList.remove("is-paused")},pause(){if(!destroyed)stage.classList.add("is-paused")},
 explore(){if(!destroyed)stage.classList.add("is-exploring")},reset(){if(!destroyed)stage.classList.remove("is-exploring")},
 setReducedMotion(value){if(!destroyed)stage.classList.toggle("is-reduced-motion",Boolean(value))},
 setVisible(value){if(!destroyed)stage.hidden=!value},isActive(){return false},
 destroy(){if(!destroyed){destroyed=true;stage.remove()}}
 });
}

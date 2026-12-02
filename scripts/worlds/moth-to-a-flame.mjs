/** MOTH TO A FLAME — the hooded figure's still gaze ignites into supernatural fire. */
const markup=`
<style>
.moth-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.moth-art .face-aura{opacity:.12;filter:blur(34px);transition:opacity 1.1s ease,filter 1.1s ease}
.moth-art .flame-ribbons{opacity:.22;transform-origin:600px 315px;transition:opacity 1.1s ease,filter 1.1s ease}
.moth-flame-stage.is-exploring .face-aura{opacity:.95;filter:blur(52px)}
.moth-flame-stage.is-exploring .flame-ribbons{opacity:.96;filter:drop-shadow(0 0 18px #ff713c)}
.moth-art .embers{animation:ember-rise 7s linear infinite}
.moth-art .flame-ribbons path{stroke-dasharray:18 12;animation:flame-draw 5s linear infinite}
.moth-flame-stage.is-exploring .flame-ribbons path{animation-duration:1.4s}
.moth-art .figure{position:absolute;z-index:2;height:96%;width:auto;max-width:78%;left:50%;bottom:-4%;transform:translateX(-50%);object-fit:contain;filter:drop-shadow(0 0 16px #13060b);pointer-events:none}
.moth-flame-stage.is-mobile .figure{height:86%;max-width:94%}
.moth-flame-stage.is-paused .moth-art *{animation-play-state:paused!important}
.moth-flame-stage.is-reduced-motion .moth-art *{animation:none!important;transition:none!important}
@keyframes ember-rise{to{transform:translateY(-90px);opacity:0}}
@keyframes flame-draw{to{stroke-dashoffset:-180}}
</style>
<svg class="moth-art" viewBox="0 0 1200 675" role="img" aria-labelledby="moth-title moth-desc" preserveAspectRatio="xMidYMid slice">
<title id="moth-title">Moth To A Flame — The Burning Gaze</title><desc id="moth-desc">The hooded figure holds a steady gaze toward the viewer. On Explore, warm supernatural flames bloom around his face without obscuring him.</desc>
<defs><linearGradient id="moth-bg" x2="0" y2="1"><stop stop-color="#10080c"/><stop offset=".55" stop-color="#210b12"/><stop offset="1" stop-color="#050407"/></linearGradient><radialGradient id="moth-fire"><stop stop-color="#fff1b0" stop-opacity=".92"/><stop offset=".3" stop-color="#ff743b" stop-opacity=".65"/><stop offset="1" stop-color="#d51b36" stop-opacity="0"/></radialGradient><filter id="moth-blur"><feGaussianBlur stdDeviation="30"/></filter></defs>
<rect width="1200" height="675" fill="url(#moth-bg)"/>
<ellipse class="face-aura" cx="600" cy="230" rx="260" ry="250" fill="url(#moth-fire)" filter="url(#moth-blur)"/>
<g class="flame-ribbons" fill="none" stroke-linecap="round">
<path d="M380 510Q280 390 400 290Q320 170 470 75" stroke="#ff643e" stroke-width="22"/><path d="M820 510Q920 390 800 290Q880 170 730 75" stroke="#ff643e" stroke-width="22"/>
<path d="M430 560Q350 420 465 330Q390 205 520 125" stroke="#ffc16b" stroke-width="8"/><path d="M770 560Q850 420 735 330Q810 205 680 125" stroke="#ffc16b" stroke-width="8"/>
<path d="M600 30Q530 125 600 195Q670 125 600 30" stroke="#fff0b0" stroke-width="7"/>
</g>
<g class="embers" fill="#ffb36d"><circle cx="320" cy="450" r="4"/><circle cx="870" cy="390" r="3"/><circle cx="455" cy="170" r="3"/><circle cx="740" cy="250" r="4"/><circle cx="540" cy="90" r="2"/><circle cx="680" cy="430" r="3"/></g>
<path d="M0 585Q600 535 1200 585V675H0Z" fill="#050407" opacity=".7"/>
</svg>`;
export function createMothFlameAdapter(container){
 if(!container)throw new TypeError("MOTH TO A FLAME needs a scene container.");
 const stage=document.createElement("div");stage.className="moth-flame-stage";stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:#10080c;";stage.innerHTML=markup;
 const figure=document.createElement("img");figure.className="figure";figure.src="./artwork/protagonist-walk-cycle.svg";figure.alt="";figure.setAttribute("aria-hidden","true");figure.draggable=false;stage.append(figure);container.append(stage);let destroyed=false;
 return Object.freeze({
 resize({width=1200}={}){if(!destroyed)stage.classList.toggle("is-mobile",width<600)},render(){},
 play(){if(!destroyed)stage.classList.remove("is-paused")},pause(){if(!destroyed)stage.classList.add("is-paused")},
 explore(){if(!destroyed)stage.classList.add("is-exploring")},reset(){if(!destroyed)stage.classList.remove("is-exploring")},
 setReducedMotion(value){if(destroyed)return;const reduced=Boolean(value);stage.classList.toggle("is-reduced-motion",reduced);figure.src=reduced?"./artwork/protagonist-idle-study.svg":"./artwork/protagonist-walk-cycle.svg"},
 setVisible(value){if(!destroyed)stage.hidden=!value},isActive(){return false},destroy(){if(!destroyed){destroyed=true;stage.remove()}}
 });
}

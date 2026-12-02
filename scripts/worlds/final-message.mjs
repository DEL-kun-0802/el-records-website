/** FINAL MESSAGE — one decisive dimensional cut across a silent hilltop. */
const markup=`
<style>
.final-message-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.final-message-art .slash-line{stroke-dasharray:0 1200;opacity:0;transition:opacity .25s ease}
.final-message-art .slash-core{stroke-dasharray:0 1200;opacity:0;transition:opacity .25s ease}
.final-message-art .rift{opacity:0;transform-origin:center;transition:opacity .45s ease}
.final-message-stage.is-exploring .slash-line{opacity:1;stroke-dasharray:1200 0;transition:stroke-dasharray .65s cubic-bezier(.2,.8,.2,1),opacity .2s ease}
.final-message-stage.is-exploring .slash-core{opacity:1;stroke-dasharray:1200 0;transition:stroke-dasharray .55s .08s cubic-bezier(.2,.8,.2,1),opacity .2s ease}
.final-message-stage.is-exploring .rift{opacity:.8}
.final-message-art .embers{animation:hill-embers 8s linear infinite}
.final-message-stage.is-paused .final-message-art *{animation-play-state:paused!important}
.final-message-stage.is-reduced-motion .final-message-art *{animation:none!important;transition:none!important}
.final-message-stage.is-reduced-motion.is-exploring .slash-line,.final-message-stage.is-reduced-motion.is-exploring .slash-core{stroke-dasharray:1200 0;opacity:1}
@keyframes hill-embers{to{transform:translateY(-70px);opacity:0}}
</style>
<svg class="final-message-art" viewBox="0 0 1200 675" role="img" aria-labelledby="final-message-title final-message-desc" preserveAspectRatio="xMidYMid slice">
<title id="final-message-title">Final Message — The Last Cut</title><desc id="final-message-desc">The hooded figure stands alone on a dark hill. Explore triggers one decisive, original dimensional slash that splits the distant horizon.</desc>
<defs><linearGradient id="fm-sky" x2="0" y2="1"><stop stop-color="#090912"/><stop offset=".65" stop-color="#260b19"/><stop offset="1" stop-color="#08060c"/></linearGradient><linearGradient id="fm-blade"><stop stop-color="#f6e8f4" stop-opacity="0"/><stop offset=".48" stop-color="#fff" /><stop offset=".54" stop-color="#ff9db4"/><stop offset="1" stop-color="#e72c50" stop-opacity="0"/></linearGradient><filter id="fm-glow"><feGaussianBlur stdDeviation="12"/></filter></defs>
<rect width="1200" height="675" fill="url(#fm-sky)"/>
<circle cx="860" cy="190" r="130" fill="#a20e32" opacity=".13" filter="url(#fm-glow)"/>
<path d="M0 430L170 365L310 405L455 335L610 405L780 345L930 400L1080 350L1200 390V675H0Z" fill="#120b16"/>
<path d="M0 515Q300 450 600 490T1200 475V675H0Z" fill="#07070c"/>
<path d="M0 610Q600 545 1200 610" fill="none" stroke="#76152f" stroke-width="2" opacity=".55"/>
<g class="rift" fill="none" stroke="#f3d9e6" stroke-width="3"><path d="M100 425L260 405L340 420L475 390M725 395L850 410L940 385L1110 405"/><path d="M520 385L550 350L580 375L610 335L640 370L675 340"/></g>
<g class="embers" fill="#ff8c83"><circle cx="210" cy="520" r="3"/><circle cx="380" cy="460" r="2"/><circle cx="780" cy="490" r="3"/><circle cx="1010" cy="455" r="2"/><circle cx="600" cy="420" r="2"/></g>
<image href="./artwork/protagonist-walk-cycle.svg" x="430" y="120" width="340" height="540" preserveAspectRatio="xMidYMax meet"/>
<path class="slash-line" d="M-80 520L1280 115" fill="none" stroke="#ff315c" stroke-width="28" filter="url(#fm-glow)"/>
<path class="slash-core" d="M-80 520L1280 115" fill="none" stroke="url(#fm-blade)" stroke-width="7" stroke-linecap="round"/>
<path d="M0 650Q600 625 1200 650V675H0Z" fill="#030307"/>
</svg>`;
export function createFinalMessageAdapter(container){
 if(!container)throw new TypeError("FINAL MESSAGE needs a scene container.");
 const stage=document.createElement("div");stage.className="final-message-stage";stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:#090912;";stage.innerHTML=markup;container.append(stage);let destroyed=false;
 return Object.freeze({
 resize({width=1200}={}){if(!destroyed)stage.classList.toggle("is-mobile",width<600)},render(){},
 play(){if(!destroyed)stage.classList.remove("is-paused")},pause(){if(!destroyed)stage.classList.add("is-paused")},
 explore(){if(!destroyed){stage.classList.remove("is-exploring");void stage.offsetWidth;stage.classList.add("is-exploring")}},
 reset(){if(!destroyed)stage.classList.remove("is-exploring")},
 setReducedMotion(value){if(!destroyed)stage.classList.toggle("is-reduced-motion",Boolean(value))},
 setVisible(value){if(!destroyed)stage.hidden=!value},isActive(){return false},
 destroy(){if(!destroyed){destroyed=true;stage.remove()}}
 });
}

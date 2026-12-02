/** IMPERSONATION — a mirror reflection falls out of sync and becomes hostile. */
const markup=`
<style>
.impersonation-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.impersonation-art .mirror-frame{fill:#09080d;stroke:#9e8d9e;stroke-width:5}
.impersonation-art .mirror-inner{fill:#11101a;stroke:#6c5d70;stroke-width:2}
.impersonation-art .reflection{transform-box:fill-box;transform-origin:center;transition:transform .85s cubic-bezier(.2,.8,.2,1),filter .85s ease,opacity .85s ease}
.impersonation-art .reflection-ghost{opacity:.12;filter:blur(8px)}
.impersonation-art .cracks{opacity:0;transition:opacity .3s ease}
.impersonation-art .hostile-eyes{opacity:0;transition:opacity .5s ease}
.impersonation-stage.is-exploring .reflection{transform:translate(24px,-4px) scaleX(-1) skewY(-2deg);filter:drop-shadow(0 0 20px #c11b3c);opacity:.96}
.impersonation-stage.is-exploring .reflection-ghost{opacity:.72;transform:translate(-12px,6px) scaleX(-1)}
.impersonation-stage.is-exploring .cracks{opacity:1}
.impersonation-stage.is-exploring .hostile-eyes{opacity:1;filter:drop-shadow(0 0 9px #ff183d)}
.impersonation-art .scan{animation:mirror-scan 5s linear infinite}
.impersonation-stage.is-exploring .scan{animation-duration:1.1s;opacity:.6}
.impersonation-stage.is-paused .impersonation-art *{animation-play-state:paused!important}
.impersonation-stage.is-reduced-motion .impersonation-art *{animation:none!important;transition:none!important}
.impersonation-stage.is-reduced-motion.is-exploring .reflection{transform:scaleX(-1)}
@keyframes mirror-scan{to{transform:translateY(450px)}}
</style>
<svg class="impersonation-art" viewBox="0 0 1200 675" role="img" aria-labelledby="im-title im-desc" preserveAspectRatio="xMidYMid slice">
<title id="im-title">Impersonation — The Other Self</title><desc id="im-desc">The hooded figure confronts a tall mirror. When explored, the reflection slips out of sync, the glass fractures and a hostile double stares back.</desc>
<defs><linearGradient id="im-bg" x2="1" y2="1"><stop stop-color="#08070c"/><stop offset=".5" stop-color="#1c0b16"/><stop offset="1" stop-color="#050509"/></linearGradient><linearGradient id="im-glass" x2="1" y2="0"><stop stop-color="#101321"/><stop offset=".5" stop-color="#252033"/><stop offset="1" stop-color="#080a13"/></linearGradient><clipPath id="im-mirror-clip"><rect x="620" y="70" width="390" height="535" rx="4"/></clipPath></defs>
<rect width="1200" height="675" fill="url(#im-bg)"/>
<path d="M0 590H1200" stroke="#7f1b38" stroke-width="2" opacity=".5"/>
<ellipse cx="610" cy="610" rx="470" ry="38" fill="#b0173b" opacity=".12"/>
<g opacity=".3" stroke="#b8a8bc" fill="none"><path d="M70 80H1130M70 95H1130M70 560H1130"/></g>
<rect class="mirror-frame" x="600" y="48" width="430" height="585" rx="12"/>
<rect class="mirror-inner" x="620" y="70" width="390" height="535" rx="4"/>
<g clip-path="url(#im-mirror-clip)">
<rect x="620" y="70" width="390" height="535" fill="url(#im-glass)"/>
<path d="M630 100L990 570M690 70L1010 470" stroke="#d8d2e8" stroke-width="2" opacity=".08"/>
<image class="reflection-ghost" href="./artwork/protagonist-walk-cycle.svg" x="690" y="92" width="260" height="500" preserveAspectRatio="xMidYMax meet"/>
<image class="reflection" href="./artwork/protagonist-walk-cycle.svg" x="690" y="92" width="260" height="500" preserveAspectRatio="xMidYMax meet"/>
<g class="hostile-eyes" fill="#ff2448"><ellipse cx="790" cy="242" rx="12" ry="4"/><ellipse cx="850" cy="242" rx="12" ry="4"/></g>
<path class="scan" d="M620 150H1010" stroke="#e5d6ff" stroke-width="3" opacity=".12"/>
<g class="cracks" fill="none" stroke="#f1dce8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<path d="M815 275L780 320L800 348L760 392L780 425L735 485M800 348L850 365L875 420L920 448M780 320L720 295L700 245M850 365L835 410L865 470L850 530M875 420L940 390L980 340M815 275L850 230L835 190L875 145"/>
<path d="M760 392L710 410L675 455M920 448L965 490L990 545"/>
</g>
</g>
<g class="real-figure">
<image href="./artwork/protagonist-walk-cycle.svg" x="170" y="90" width="330" height="560" preserveAspectRatio="xMidYMax meet"/>
</g>
<path d="M0 640Q600 615 1200 640V675H0Z" fill="#030307" opacity=".75"/>
</svg>`;
export function createImpersonationAdapter(container){
 if(!container)throw new TypeError("IMPERSONATION needs a scene container.");
 const stage=document.createElement("div");stage.className="impersonation-stage";stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:#08070c;";stage.innerHTML=markup;container.append(stage);let destroyed=false;
 return Object.freeze({
 resize({width=1200}={}){if(!destroyed)stage.classList.toggle("is-mobile",width<600)},render(){},
 play(){if(!destroyed)stage.classList.remove("is-paused")},pause(){if(!destroyed)stage.classList.add("is-paused")},
 explore(){if(!destroyed)stage.classList.add("is-exploring")},reset(){if(!destroyed)stage.classList.remove("is-exploring")},
 setReducedMotion(value){if(!destroyed)stage.classList.toggle("is-reduced-motion",Boolean(value))},
 setVisible(value){if(!destroyed)stage.hidden=!value},isActive(){return false},
 destroy(){if(!destroyed){destroyed=true;stage.remove()}}
 });
}

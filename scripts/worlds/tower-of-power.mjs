/** TOWER OF POWER — the AbyssWalker stands above a cathedral beneath a colossal cross and dark lightning. */
const markup=`
<style>
.tower-power-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.tower-power-art .storm-clouds{animation:tower-cloud 30s linear infinite alternate}
.tower-power-art .lightning{opacity:.12;stroke-dasharray:180;stroke-dashoffset:180;transition:opacity .5s ease,stroke-dashoffset .9s ease}
.tower-power-stage.is-exploring .lightning{opacity:1;stroke-dashoffset:0;filter:drop-shadow(0 0 14px #dceaff)}
.tower-power-art .cross-aura{opacity:.26;transition:opacity 1s ease,filter 1s ease}
.tower-power-stage.is-exploring .cross-aura{opacity:.9;filter:drop-shadow(0 0 22px #d9e8ff)}
.tower-power-art .cloak{transform-origin:600px 490px;animation:tower-cloak 5s ease-in-out infinite}
.tower-power-stage.is-paused .tower-power-art *{animation-play-state:paused!important}
.tower-power-stage.is-reduced-motion .tower-power-art *{animation:none!important;transition:none!important}
@keyframes tower-cloud{from{transform:translateX(-18px)}to{transform:translateX(18px)}}
@keyframes tower-cloak{0%,100%{transform:skewX(0)}50%{transform:skewX(-1deg)}}
</style>
<svg class="tower-power-art" viewBox="0 0 1200 675" role="img" aria-labelledby="tower-title tower-desc" preserveAspectRatio="xMidYMid slice">
<title id="tower-title">Tower Of Power — The Cathedral Sentinel</title>
<desc id="tower-desc">The hooded AbyssWalker stands on a high gothic cathedral roof beneath a monumental stone cross as dark storm clouds gather and silver lightning illuminates the sky.</desc>
<defs>
 <linearGradient id="tower-sky" x2="0" y2="1"><stop stop-color="#080e1b"/><stop offset=".5" stop-color="#1b2940"/><stop offset="1" stop-color="#070910"/></linearGradient>
 <linearGradient id="tower-stone" x2="0" y2="1"><stop stop-color="#41495a"/><stop offset="1" stop-color="#111722"/></linearGradient>
 <radialGradient id="tower-glow"><stop stop-color="#dceaff" stop-opacity=".65"/><stop offset="1" stop-color="#dceaff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="675" fill="url(#tower-sky)"/>
<g class="storm-clouds" fill="#090e1a" opacity=".85">
 <path d="M0 120Q80 25 205 80Q270 0 390 60Q480 8 570 85Q670 15 760 70Q870 0 970 80Q1090 20 1200 110V290H0Z"/>
 <path d="M0 230Q150 140 285 215Q390 125 530 220Q650 130 790 215Q930 120 1080 210L1200 190V370H0Z" opacity=".72"/>
</g>
<ellipse cx="600" cy="270" rx="310" ry="300" fill="url(#tower-glow)" opacity=".35"/>
<!-- distant city and cathedral spires -->
<g fill="#0a101b" stroke="#566175" stroke-opacity=".5" stroke-width="3">
 <path d="M0 500V380H65V325L100 270L135 325V390H190V345L230 290L270 345V500Z"/>
 <path d="M930 500V370H985V310L1025 245L1065 310V370H1110V330L1150 275L1190 330V500Z"/>
</g>
<!-- cathedral roof and towers -->
<g fill="url(#tower-stone)" stroke="#7e899e" stroke-opacity=".55" stroke-width="4">
 <path d="M120 675L270 440H930L1080 675Z"/>
 <path d="M255 500V285L315 180L375 285V500Z"/>
 <path d="M825 500V285L885 180L945 285V500Z"/>
 <path d="M470 500V260L600 95L730 260V500Z"/>
 <path d="M550 500V320H650V500Z"/>
</g>
<g fill="#090e18" stroke="#a0aec4" stroke-opacity=".4" stroke-width="3">
 <path d="M290 500V350Q315 300 340 350V500Z"/><path d="M860 500V350Q885 300 910 350V500Z"/>
 <path d="M570 500V370Q600 315 630 370V500Z"/>
</g>
<!-- monumental cross above the central cathedral spire -->
<g class="cross-aura">
 <path d="M600 55V250M535 122H665" stroke="#dbe9ff" stroke-width="24" stroke-linecap="square"/>
 <path d="M600 55V250M535 122H665" stroke="#f5f8ff" stroke-width="5" stroke-linecap="square"/>
 <circle cx="600" cy="122" r="95" fill="none" stroke="#dceaff" stroke-width="2" opacity=".45"/>
</g>
<!-- lightning bolts remain in the sky and never strike the character -->
<g class="lightning" fill="none" stroke="#e4efff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
 <path d="M230 0L270 110L240 110L315 245L300 155L340 160L285 35"/>
 <path d="M980 0L930 100L965 100L890 235L910 145L870 150L925 25"/>
 <path d="M410 0L440 75L420 75L470 165"/>
</g>
<!-- foreground battlements -->
<path d="M0 600H1200V675H0Z" fill="#090e18"/>
<g fill="#252d3d" stroke="#77849a" stroke-opacity=".5" stroke-width="3"><path d="M0 565H1200V625H0Z"/><path d="M70 530H140V610H70ZM230 530H300V610H230ZM900 530H970V610H900ZM1060 530H1130V610H1060Z"/></g>
<!-- protagonist on the cathedral's high roof -->
<g class="cloak">
 <image href="./artwork/protagonist-walk-cycle.svg" x="455" y="300" width="290" height="360" preserveAspectRatio="xMidYMax meet"/>
</g>
<path d="M0 650Q600 620 1200 650V675H0Z" fill="#05070d"/>
</svg>`;
export function createTowerOfPowerAdapter(container){
 if(!container)throw new TypeError("Tower Of Power needs a scene container.");
 const stage=document.createElement("div");stage.className="tower-power-stage";stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:#070b13;";stage.innerHTML=markup;container.append(stage);let destroyed=false;
 return Object.freeze({
  resize({width=1200}={}){if(!destroyed)stage.classList.toggle("is-mobile",width<600)},render(){},
  play(){if(!destroyed)stage.classList.remove("is-paused")},pause(){if(!destroyed)stage.classList.add("is-paused")},
  explore(){if(!destroyed)stage.classList.add("is-exploring")},reset(){if(!destroyed)stage.classList.remove("is-exploring")},
  setReducedMotion(value){if(!destroyed)stage.classList.toggle("is-reduced-motion",Boolean(value))},
  setVisible(value){if(!destroyed)stage.hidden=!value},isActive(){return false},
  destroy(){if(!destroyed){destroyed=true;stage.remove()}}
 });
}

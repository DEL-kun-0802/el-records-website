/** LOST GRAVE — the AbyssWalker crosses a moonlit graveyard; distant demons withdraw before him. */
const markup=`
<style>
.lost-grave-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.lost-grave-art .mist{animation:grave-mist 24s linear infinite}
.lost-grave-art .far-mist{animation:grave-mist 34s linear infinite reverse}
.lost-grave-art .demon{transform-box:fill-box;transform-origin:center;transition:opacity 2.1s ease,transform 2.1s cubic-bezier(.2,.7,.2,1),filter 2.1s ease}
.lost-grave-art .demon-two{transition-delay:.18s}.lost-grave-art .demon-three{transition-delay:.32s}
.lost-grave-art .walker{transform-origin:600px 560px;animation:grave-walk 2.8s ease-in-out infinite}
.lost-grave-art .cross-light{opacity:.28;filter:drop-shadow(0 0 3px #e8edff);transition:opacity 1.2s ease,filter 1.2s ease}
.lost-grave-stage.is-exploring .demon{opacity:0;transform:translate(0,-48px) scale(.62);filter:blur(12px)}
.lost-grave-stage.is-exploring .cross-light{opacity:1;filter:drop-shadow(0 0 22px #e9f2ff)}
.lost-grave-stage.is-exploring .mist{transform:translateX(75px);opacity:.55}
.lost-grave-stage.is-paused .lost-grave-art *{animation-play-state:paused!important}
.lost-grave-stage.is-reduced-motion .lost-grave-art *{animation:none!important;transition:none!important}
.lost-grave-stage.is-reduced-motion.is-exploring .demon{opacity:0}
@keyframes grave-mist{0%{transform:translateX(-5%)}50%{transform:translateX(5%)}100%{transform:translateX(-5%)}}
@keyframes grave-walk{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}
</style>
<svg class="lost-grave-art" viewBox="0 0 1200 675" role="img" aria-labelledby="lost-grave-title lost-grave-desc" preserveAspectRatio="xMidYMid slice">
<title id="lost-grave-title">Lost Grave — The Retreating Dead</title>
<desc id="lost-grave-desc">The hooded AbyssWalker advances through a moonlit graveyard as distant shadow demons retreat into drifting fog. His silver crucifix catches the moonlight.</desc>
<defs>
 <linearGradient id="grave-sky" x2="0" y2="1"><stop stop-color="#10172a"/><stop offset=".56" stop-color="#182033"/><stop offset="1" stop-color="#080a12"/></linearGradient>
 <radialGradient id="grave-moon"><stop stop-color="#e6e9f8" stop-opacity=".9"/><stop offset=".2" stop-color="#aab9dc" stop-opacity=".3"/><stop offset="1" stop-color="#9aaed8" stop-opacity="0"/></radialGradient>
 <linearGradient id="grave-fog" x2="0" y2="1"><stop stop-color="#aab5d0" stop-opacity="0"/><stop offset=".5" stop-color="#9aa9c7" stop-opacity=".19"/><stop offset="1" stop-color="#8d9ab5" stop-opacity="0"/></linearGradient>
 <filter id="grave-soft"><feGaussianBlur stdDeviation="18"/></filter>
 <filter id="grave-glow"><feGaussianBlur stdDeviation="7"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#grave-sky)"/>
<circle cx="870" cy="155" r="180" fill="url(#grave-moon)"/>
<circle cx="870" cy="155" r="43" fill="#d9e0f2" opacity=".72"/>
<path d="M0 335Q120 260 235 325T470 300T720 320T960 286T1200 320V675H0Z" fill="#101522"/>
<path d="M0 405Q190 330 350 395T650 375T950 390T1200 355V675H0Z" fill="#0a0d16"/>
<!-- distant crooked trees -->
<g fill="none" stroke="#080a12" stroke-width="12" stroke-linecap="round"><path d="M90 390L80 205L35 150M80 270L130 205L142 145M1050 385L1065 185L1110 120M1060 250L1018 190L1005 145M1130 390L1150 235L1180 190"/></g>
<g fill="none" stroke="#090b13" stroke-width="5" stroke-linecap="round"><path d="M35 150L8 125M130 205L180 165M142 145L160 100M1110 120L1140 88M1018 190L980 150"/></g>
<!-- grave rows -->
<g fill="#20283a" stroke="#56617a" stroke-opacity=".52" stroke-width="3">
 <path d="M130 430Q120 400 145 382Q170 400 164 430Z"/><path d="M225 410V375Q225 350 248 350Q271 350 271 375V410Z"/>
 <path d="M345 450V407Q345 380 370 380Q395 380 395 407V450Z"/><path d="M820 405V365Q820 340 844 340Q868 340 868 365V405Z"/>
 <path d="M955 435Q945 400 972 380Q999 400 990 435Z"/><path d="M1080 420V382Q1080 356 1104 356Q1128 356 1128 382V420Z"/>
</g>
<g fill="none" stroke="#aab5ce" stroke-opacity=".35" stroke-width="3">
 <path d="M248 359V394M232 376H264M370 389V425M354 406H386M844 349V385M828 367H860M1104 365V400M1088 383H1120"/>
</g>
<!-- nearer gravestones frame the path -->
<g fill="#171e2c" stroke="#66718a" stroke-opacity=".62" stroke-width="3">
 <path d="M45 565V475Q45 438 83 438Q121 438 121 475V565Z"/>
 <path d="M170 590V515Q170 477 205 477Q240 477 240 515V590Z"/>
 <path d="M1000 585V490Q1000 450 1040 450Q1080 450 1080 490V585Z"/>
 <path d="M1110 565V485Q1110 450 1145 450Q1180 450 1180 485V565Z"/>
</g>
<g fill="none" stroke="#9ca8c2" stroke-opacity=".42" stroke-width="3"><path d="M83 450V510M61 480H105M205 489V550M184 520H226M1040 462V525M1017 493H1063M1145 462V522M1124 492H1166"/></g>
<!-- retreating figures in the middle distance -->
<g class="demon demon-one" fill="#05060b" stroke="#69728a" stroke-opacity=".4" stroke-width="2">
 <path d="M480 372Q465 338 486 311L478 270L502 290L515 247L527 294Q554 321 540 371L558 398L530 394L521 432L500 398L477 420L482 386L456 398Z"/>
 <ellipse cx="500" cy="330" rx="3" ry="5" fill="#b8c9ed"/><ellipse cx="520" cy="330" rx="3" ry="5" fill="#b8c9ed"/>
</g>
<g class="demon demon-two" fill="#05060b" stroke="#69728a" stroke-opacity=".38" stroke-width="2">
 <path d="M700 385Q681 353 703 326L695 292L719 307L731 273L745 310Q767 336 756 382L775 406L746 402L735 438L714 407L690 425L696 395L674 405Z"/>
 <ellipse cx="719" cy="343" rx="3" ry="5" fill="#b8c9ed"/><ellipse cx="739" cy="343" rx="3" ry="5" fill="#b8c9ed"/>
</g>
<g class="demon demon-three" fill="#05060b" stroke="#69728a" stroke-opacity=".35" stroke-width="2">
 <path d="M610 340Q598 318 612 298L606 274L624 286L633 260L645 289Q663 306 654 339L668 356L646 354L638 380L623 357L607 370L610 348L594 357Z"/>
 <ellipse cx="622" cy="311" rx="2.5" ry="4" fill="#b8c9ed"/><ellipse cx="638" cy="311" rx="2.5" ry="4" fill="#b8c9ed"/>
</g>
<!-- low rolling fog -->
<g class="far-mist" fill="url(#grave-fog)" filter="url(#grave-soft)"><path d="M-80 420Q170 350 410 425T880 405T1280 420V570H-80Z"/><path d="M-80 500Q190 440 450 500T930 485T1280 500V620H-80Z"/></g>
<g class="mist" fill="url(#grave-fog)"><path d="M-40 480Q180 420 390 480T810 465T1240 480V610H-40Z"/><path d="M-40 550Q190 500 420 550T850 535T1240 550V645H-40Z"/></g>
<!-- central path -->
<path d="M460 675L540 420H660L755 675Z" fill="#171a25" opacity=".88"/>
<path d="M600 430L600 675" stroke="#a8b5d4" stroke-opacity=".18" stroke-width="3" stroke-dasharray="18 24"/>
<!-- protagonist remains consistent with character study -->
<g class="walker">
 <image href="./artwork/protagonist-walk-cycle.svg" x="430" y="335" width="340" height="340" preserveAspectRatio="xMidYMax meet"/>
 <g class="cross-light" fill="none" stroke="#edf4ff" stroke-linecap="round" stroke-linejoin="round">
  <path d="M600 510V544M588 522H612" stroke-width="7"/><path d="M600 505V550M583 522H617" stroke-width="2.5"/>
 </g>
</g>
<rect width="1200" height="675" fill="url(#grave-fog)" opacity=".22"/>
<path d="M0 630Q600 600 1200 630V675H0Z" fill="#060810" opacity=".72"/>
</svg>`;
export function createLostGraveAdapter(container){
 if(!container)throw new TypeError("Lost Grave needs a scene container.");
 const stage=document.createElement("div");stage.className="lost-grave-stage";stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:#080b13;";stage.innerHTML=markup;container.append(stage);let destroyed=false;
 return Object.freeze({
  resize({width=1200}={}){if(!destroyed)stage.classList.toggle("is-mobile",width<600)},render(){},
  play(){if(!destroyed)stage.classList.remove("is-paused")},pause(){if(!destroyed)stage.classList.add("is-paused")},
  explore(){if(!destroyed)stage.classList.add("is-exploring")},reset(){if(!destroyed)stage.classList.remove("is-exploring")},
  setReducedMotion(value){if(!destroyed)stage.classList.toggle("is-reduced-motion",Boolean(value))},
  setVisible(value){if(!destroyed)stage.hidden=!value},isActive(){return false},
  destroy(){if(!destroyed){destroyed=true;stage.remove()}}
 });
}

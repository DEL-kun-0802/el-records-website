/** INTOXICATION SINGLE — crimson and emerald skulls meet in a corrupted kiss. */
const markup=`
<style>
.intox-single-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.intox-single-art .red-skull{filter:drop-shadow(0 0 20px #e3264f);transform-origin:490px 340px;animation:skull-hover 4.8s ease-in-out infinite}
.intox-single-art .green-skull{filter:drop-shadow(0 0 20px #37ed9c);transform-origin:710px 340px;animation:skull-hover 4.8s ease-in-out -2.4s infinite}
.intox-single-art .glitch{opacity:.18;animation:signal-skip 6s steps(1,end) infinite}
.intox-single-stage.is-exploring .red-skull{filter:drop-shadow(0 0 36px #ff244f)}
.intox-single-stage.is-exploring .green-skull{filter:drop-shadow(0 0 36px #43ffb2)}
.intox-single-stage.is-exploring .glitch{opacity:.88;animation-duration:1s}
.intox-single-art .orbit{animation:orbit-turn 18s linear infinite;transform-origin:600px 340px}
.intox-single-stage.is-paused .intox-single-art *{animation-play-state:paused!important}
.intox-single-stage.is-reduced-motion .intox-single-art *{animation:none!important;transition:none!important}
@keyframes skull-hover{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-9px) rotate(-2deg)}}
@keyframes signal-skip{0%,94%,100%{transform:translateX(0);opacity:.18}95%{transform:translateX(12px);opacity:.9}96%{transform:translateX(-8px);opacity:.65}}
@keyframes orbit-turn{to{transform:rotate(360deg)}}
</style>
<svg class="intox-single-art" viewBox="0 0 1200 675" role="img" aria-labelledby="is-title is-desc" preserveAspectRatio="xMidYMid slice">
<title id="is-title">INTOXICATION — Kissland</title><desc id="is-desc">A crimson skull and an emerald skull lean together in a stylized kiss, surrounded by a corrupted neon signal.</desc>
<defs><radialGradient id="is-bg"><stop stop-color="#251021"/><stop offset=".62" stop-color="#0d0914"/><stop offset="1" stop-color="#030308"/></radialGradient><linearGradient id="is-red" x2="1" y2="1"><stop stop-color="#ff8b9d"/><stop offset=".5" stop-color="#d51d49"/><stop offset="1" stop-color="#5b092b"/></linearGradient><linearGradient id="is-green" x2="1" y2="1"><stop stop-color="#b0ffd2"/><stop offset=".5" stop-color="#21d88b"/><stop offset="1" stop-color="#07583e"/></linearGradient></defs>
<rect width="1200" height="675" fill="url(#is-bg)"/>
<g class="orbit" fill="none" stroke="#a84d80" opacity=".35"><ellipse cx="600" cy="340" rx="380" ry="180" stroke-width="2"/><ellipse cx="600" cy="340" rx="300" ry="240" stroke-dasharray="4 18"/><path d="M150 340H1050M600 80V600" stroke-dasharray="2 16"/></g>
<g class="red-skull" transform="rotate(-13 490 340)" stroke="#ff9bad" stroke-width="7" stroke-linejoin="round">
<path d="M360 290Q360 190 465 170Q565 165 600 255Q625 320 570 385L550 440H420L400 390Q350 350 360 290Z" fill="url(#is-red)"/>
<path d="M400 275Q420 225 465 235L450 300L400 310Z M500 230Q550 230 570 280L510 305Z" fill="#160916" stroke="#ffb1bd" stroke-width="5"/>
<path d="M470 320L445 365L495 365Z" fill="#290817"/><path d="M420 405V445M450 405V445M480 405V445M510 405V445M540 405V445" stroke-width="9"/>
</g>
<g class="green-skull" transform="rotate(13 710 340)" stroke="#a8ffd0" stroke-width="7" stroke-linejoin="round">
<path d="M600 255Q635 165 735 170Q840 190 840 290Q850 350 800 390L780 440H650L630 385Q575 320 600 255Z" fill="url(#is-green)"/>
<path d="M630 280Q650 230 700 230L710 300L650 310Z M735 235Q785 225 805 275L755 305Z" fill="#041d17" stroke="#c5ffe0" stroke-width="5"/>
<path d="M705 320L680 365L730 365Z" fill="#04281d"/><path d="M650 405V445M680 405V445M710 405V445M740 405V445M770 405V445" stroke-width="9"/>
</g>
<g class="glitch" fill="none" stroke-width="8"><path d="M0 245H410L435 255H0M790 245H1200" stroke="#ff315e"/><path d="M0 395H375L405 385H0M825 395H1200" stroke="#4bffc0"/><path d="M250 0V675M950 0V675" stroke="#e7d5ff" stroke-dasharray="5 28"/></g>
<path d="M0 590Q600 540 1200 590V675H0Z" fill="#030308" opacity=".7"/>
</svg>`;
export function createIntoxicationSingleAdapter(container){
 if(!container)throw new TypeError("INTOXICATION single needs a scene container.");
 const stage=document.createElement("div");stage.className="intox-single-stage";stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:#080711;";stage.innerHTML=markup;container.append(stage);let destroyed=false;
 return Object.freeze({
 resize(){},render(){},play(){if(!destroyed)stage.classList.remove("is-paused")},pause(){if(!destroyed)stage.classList.add("is-paused")},
 explore(){if(!destroyed)stage.classList.add("is-exploring")},reset(){if(!destroyed)stage.classList.remove("is-exploring")},
 setReducedMotion(value){if(!destroyed)stage.classList.toggle("is-reduced-motion",Boolean(value))},
 setVisible(value){if(!destroyed)stage.hidden=!value},isActive(){return false},destroy(){if(!destroyed){destroyed=true;stage.remove()}}
 });
}

/** NIGHT WAVES — a synthwave drive into a blazing horizon. */
const markup = `
<style>
.night-waves-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.night-waves-art .sun-core{transition:filter 1.2s ease,opacity 1.2s ease}
.night-waves-art .sun-halo{opacity:.45;filter:blur(22px);transition:opacity 1.2s ease,filter 1.2s ease}
.night-waves-stage.is-exploring .sun-core{filter:drop-shadow(0 0 42px #ff9b54);opacity:1}
.night-waves-stage.is-exploring .sun-halo{opacity:.9;filter:blur(36px)}
.night-waves-art .road-lines{animation:road-flow 2.8s linear infinite}
.night-waves-art .road-glow{opacity:.52;filter:blur(12px)}
.night-waves-art .stars{animation:star-drift 32s linear infinite}
.night-waves-art .speed-streaks{opacity:.16;animation:streak-flow 1.8s linear infinite}
.night-waves-stage.is-exploring .road-lines{animation-duration:.72s}
.night-waves-stage.is-exploring .speed-streaks{opacity:.72;animation-duration:.48s}
.night-waves-stage.is-exploring .road-glow{opacity:.95;filter:blur(20px)}
.night-waves-art .car{filter:drop-shadow(0 12px 15px #000);transform-origin:600px 506px;animation:car-cruise 3.6s ease-in-out infinite}
.night-waves-stage.is-exploring .car{animation-duration:1.2s}
.night-waves-stage.is-paused .night-waves-art *{animation-play-state:paused!important}
.night-waves-stage.is-reduced-motion .night-waves-art *{animation:none!important;transition:none!important}
@keyframes road-flow{to{stroke-dashoffset:-180}}@keyframes star-drift{to{transform:translateY(18px)}}@keyframes streak-flow{to{stroke-dashoffset:-220}}@keyframes car-cruise{0%,100%{transform:translateY(0)}50%{transform:translateY(2px)}}
</style>
<svg class="night-waves-art" viewBox="0 0 1200 675" role="img" aria-labelledby="nw-title nw-desc" preserveAspectRatio="xMidYMid slice">
<title id="nw-title">Night Waves — Drive into the sun</title><desc id="nw-desc">A retro sports car travels down a neon highway toward a huge blazing sunset beneath a violet night sky.</desc>
<defs>
<linearGradient id="nw-sky" x2="0" y2="1"><stop stop-color="#080b27"/><stop offset=".48" stop-color="#40134f"/><stop offset=".78" stop-color="#f04e68"/><stop offset="1" stop-color="#ffb45f"/></linearGradient>
<linearGradient id="nw-road" x2="0" y2="1"><stop stop-color="#251333"/><stop offset="1" stop-color="#070811"/></linearGradient>
<linearGradient id="nw-sun" x2="0" y2="1"><stop stop-color="#fff4b0"/><stop offset=".48" stop-color="#ff9a65"/><stop offset="1" stop-color="#ef426c"/></linearGradient>
<filter id="nw-blur"><feGaussianBlur stdDeviation="28"/></filter></defs>
<rect width="1200" height="675" fill="url(#nw-sky)"/>
<g class="stars" fill="#e8e7ff" opacity=".82"><circle cx="85" cy="72" r="2"/><circle cx="190" cy="126" r="1.5"/><circle cx="302" cy="55" r="2"/><circle cx="415" cy="108" r="1.5"/><circle cx="520" cy="48" r="2"/><circle cx="740" cy="70" r="1.5"/><circle cx="850" cy="116" r="2"/><circle cx="1010" cy="54" r="1.5"/><circle cx="1120" cy="120" r="2"/><circle cx="660" cy="145" r="1.2"/></g>
<ellipse class="sun-halo" cx="600" cy="306" rx="300" ry="230" fill="#ff8b78" filter="url(#nw-blur)"/><circle class="sun-core" cx="600" cy="300" r="178" fill="url(#nw-sun)" opacity=".95"/>
<g stroke="#a72d62" stroke-width="13" opacity=".82"><path d="M420 278H780M430 306H770M445 334H755M468 362H732M490 389H710"/></g>
<path d="M0 390L145 292L250 366L390 255L500 374L650 258L790 370L930 270L1060 360L1200 285V490H0Z" fill="#211332"/><path d="M0 423L170 350L290 415L440 328L570 426L720 345L860 423L1010 342L1200 424V520H0Z" fill="#120e27"/>
<path d="M0 444H1200" stroke="#ffb4b0" stroke-width="3" opacity=".7"/><path d="M0 450H1200" stroke="#ff6a9e" stroke-width="14" opacity=".28" filter="url(#nw-blur)"/>
<path d="M0 450L450 450L0 675H1200L750 450H1200V675H0Z" fill="url(#nw-road)"/><path class="road-glow" d="M600 450L530 675H670Z" fill="#ff5b9a"/>
<g class="road-lines" fill="none" stroke="#ff9bc5" stroke-width="5" stroke-linecap="round" stroke-dasharray="20 30"><path d="M600 455L600 675M540 455L350 675M660 455L850 675"/></g>
<g class="speed-streaks" fill="none" stroke="#8cf6ff" stroke-width="3" stroke-dasharray="44 30"><path d="M35 470L220 675M1165 470L980 675M180 490L330 675M1020 490L870 675M420 470L470 675M780 470L730 675"/></g>
<g class="car"><ellipse cx="600" cy="565" rx="205" ry="25" fill="#05050c" opacity=".75"/><path d="M395 548L430 510Q465 488 520 484H680Q735 488 770 510L805 548L780 570H420Z" fill="#080c1d" stroke="#ff6eaa" stroke-width="4"/><path d="M480 508Q510 472 548 468H652Q690 472 720 508Z" fill="#111b35" stroke="#8df6ff" stroke-width="4"/><path d="M525 478H675L705 507H495Z" fill="#ff8bb9" opacity=".22"/><path d="M420 536H780" stroke="#9cf7ff" stroke-width="4" opacity=".9"/><path d="M408 545H452M748 545H792" stroke="#ff426e" stroke-width="10" stroke-linecap="round"/><path d="M468 558L490 570H710L732 558" fill="none" stroke="#6cf5ff" stroke-width="3"/></g>
<path d="M0 635Q600 610 1200 635V675H0Z" fill="#05050b" opacity=".62"/></svg>`;
export function createNightWavesAdapter(container){
 if(!container)throw new TypeError("NIGHT WAVES needs a scene container.");
 const stage=document.createElement("div");stage.className="night-waves-stage";stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:#080b27;";stage.innerHTML=markup;container.append(stage);let destroyed=false;
 return Object.freeze({
 resize({width=1200}={}){if(!destroyed)stage.classList.toggle("is-mobile",width<600)},render(){},
 play(){if(!destroyed)stage.classList.remove("is-paused")},pause(){if(!destroyed)stage.classList.add("is-paused")},
 explore(){if(!destroyed)stage.classList.add("is-exploring")},reset(){if(!destroyed)stage.classList.remove("is-exploring")},
 setReducedMotion(value){if(!destroyed)stage.classList.toggle("is-reduced-motion",Boolean(value))},
 setVisible(value){if(!destroyed)stage.hidden=!value},isActive(){return false},
 destroy(){if(!destroyed){destroyed=true;stage.remove()}}
 });
}

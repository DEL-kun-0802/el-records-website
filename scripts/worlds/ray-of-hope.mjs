/** RAY OF HOPE — a separate female figure stands in a quiet field of holy light. */
const markup=`
<style>
.ray-hope-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.ray-hope-art .light-rays{transform-origin:600px 250px;animation:hope-rays 28s linear infinite}
.ray-hope-art .halo{transform-origin:600px 270px;animation:hope-breathe 7s ease-in-out infinite}
.ray-hope-art .figure-light{opacity:.48;transition:opacity 1.6s ease,filter 1.6s ease}
.ray-hope-art .ground-bloom{opacity:.28;transition:opacity 1.6s ease,transform 1.6s ease}
.ray-hope-stage.is-exploring .figure-light{opacity:1;filter:drop-shadow(0 0 22px #fff1c8)}
.ray-hope-stage.is-exploring .ground-bloom{opacity:.82;transform:scale(1.16)}
.ray-hope-stage.is-exploring .light-rays{animation-duration:12s;opacity:.9}
.ray-hope-stage.is-paused .ray-hope-art *{animation-play-state:paused!important}
.ray-hope-stage.is-reduced-motion .ray-hope-art *{animation:none!important;transition:none!important}
@keyframes hope-rays{to{transform:rotate(360deg)}}
@keyframes hope-breathe{0%,100%{transform:scale(.98);opacity:.55}50%{transform:scale(1.04);opacity:.85}}
</style>
<svg class="ray-hope-art" viewBox="0 0 1200 675" role="img" aria-labelledby="hope-title hope-desc" preserveAspectRatio="xMidYMid slice">
<title id="hope-title">Ray Of Hope — The Light Remains</title>
<desc id="hope-desc">A separate, serene adult female figure in a flowing ivory robe stands beneath a radiant column of warm heavenly light, surrounded by soft gold rays and a luminous horizon.</desc>
<defs>
 <radialGradient id="hope-sky"><stop stop-color="#75613d"/><stop offset=".45" stop-color="#292238"/><stop offset="1" stop-color="#080811"/></radialGradient>
 <radialGradient id="hope-halo"><stop stop-color="#fff4ce" stop-opacity=".95"/><stop offset=".18" stop-color="#f6df9f" stop-opacity=".46"/><stop offset="1" stop-color="#f6df9f" stop-opacity="0"/></radialGradient>
 <linearGradient id="hope-beam" x2="0" y2="1"><stop stop-color="#fff8df" stop-opacity=".08"/><stop offset=".55" stop-color="#fff0c1" stop-opacity=".38"/><stop offset="1" stop-color="#fff0c1" stop-opacity="0"/></linearGradient>
 <linearGradient id="hope-robe" x2="1" y2="1"><stop stop-color="#fff8e7"/><stop offset=".48" stop-color="#d9cba9"/><stop offset="1" stop-color="#8f806d"/></linearGradient>
 <filter id="hope-soft"><feGaussianBlur stdDeviation="26"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#hope-sky)"/>
<ellipse cx="600" cy="330" rx="390" ry="360" fill="url(#hope-halo)" filter="url(#hope-soft)"/>
<path d="M430 0H770L690 675H510Z" fill="url(#hope-beam)"/>
<g class="light-rays" fill="none" stroke="#fff0c5" stroke-width="3" opacity=".36">
 <path d="M600 265L80 675M600 265L230 675M600 265L390 675M600 265L810 675M600 265L970 675M600 265L1120 675"/>
 <path d="M600 265L0 510M600 265L1200 510M600 265L330 0M600 265L870 0" opacity=".4"/>
</g>
<g fill="#fff1cb" opacity=".7"><circle cx="310" cy="210" r="3"/><circle cx="860" cy="160" r="3"/><circle cx="930" cy="340" r="2"/><circle cx="250" cy="390" r="2"/><circle cx="740" cy="90" r="2"/></g>
<path d="M0 510Q190 450 390 505T800 490T1200 500V675H0Z" fill="#151421"/>
<path d="M0 565Q300 500 600 565T1200 550V675H0Z" fill="#090a12"/>
<g class="ground-bloom">
 <ellipse cx="600" cy="580" rx="220" ry="40" fill="#f8e6b2" opacity=".42" filter="url(#hope-soft)"/>
 <ellipse cx="600" cy="575" rx="165" ry="16" fill="none" stroke="#fff0c8" stroke-width="3" opacity=".7"/>
</g>
<g class="halo">
 <circle cx="600" cy="235" r="112" fill="none" stroke="#f9e8bc" stroke-width="2" opacity=".6"/>
 <circle cx="600" cy="235" r="132" fill="none" stroke="#f9e8bc" stroke-width="1" stroke-dasharray="3 16" opacity=".42"/>
</g>
<!-- Separate adult female figure; quiet, reverent silhouette, not the AbyssWalker. -->
<g class="figure-light">
 <ellipse cx="600" cy="235" rx="35" ry="43" fill="#b78f75"/>
 <path d="M566 238Q548 188 572 165Q602 138 630 168Q650 195 632 244L620 216Q601 198 580 218Z" fill="#211b20"/>
 <path d="M570 270Q600 250 630 270L665 360L700 560Q650 590 600 586Q550 590 500 560L535 360Z" fill="url(#hope-robe)" stroke="#f8e9c7" stroke-opacity=".5" stroke-width="3"/>
 <path d="M570 280Q530 315 505 390L470 455Q455 465 445 450L500 330Q525 280 570 270Z" fill="#e8ddc5"/>
 <path d="M630 280Q670 315 695 390L730 455Q745 465 755 450L700 330Q675 280 630 270Z" fill="#cbbda5"/>
 <path d="M600 278V570M570 295Q600 340 630 295M540 385Q600 420 660 385" fill="none" stroke="#fff5dc" stroke-width="4" opacity=".6"/>
 <path d="M565 585L600 615L635 585" fill="none" stroke="#f9e8bc" stroke-width="3" opacity=".55"/>
</g>
<path d="M0 635Q600 600 1200 635V675H0Z" fill="#070810"/>
</svg>`;
export function createRayOfHopeAdapter(container){
 if(!container)throw new TypeError("Ray Of Hope needs a scene container.");
 const stage=document.createElement("div");stage.className="ray-hope-stage";stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:#090912;";stage.innerHTML=markup;container.append(stage);let destroyed=false;
 return Object.freeze({
  resize({width=1200}={}){if(!destroyed)stage.classList.toggle("is-mobile",width<600)},render(){},
  play(){if(!destroyed)stage.classList.remove("is-paused")},pause(){if(!destroyed)stage.classList.add("is-paused")},
  explore(){if(!destroyed)stage.classList.add("is-exploring")},reset(){if(!destroyed)stage.classList.remove("is-exploring")},
  setReducedMotion(value){if(!destroyed)stage.classList.toggle("is-reduced-motion",Boolean(value))},
  setVisible(value){if(!destroyed)stage.hidden=!value},isActive(){return false},
  destroy(){if(!destroyed){destroyed=true;stage.remove()}}
 });
}

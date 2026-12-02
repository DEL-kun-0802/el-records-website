/**
 * INTOXICATION world adapter — layered 2D concept scene.
 * Integrated as its own album world, separate from the INTOXICATION single. Production character art remains subject to approval.
 */
const sceneMarkup = `
<style>
.intoxication-art{position:absolute;inset:0;width:100%;height:100%;display:block}
.intoxication-art .haze{animation:into-haze 12s ease-in-out infinite alternate}
.intoxication-art .light-pulse{animation:into-pulse 7s ease-in-out infinite}
.intoxication-art .hair-sway{transform-origin:600px 260px;animation:into-hair 8s ease-in-out infinite}
.intoxication-art .hair-strands{transform-origin:600px 260px;animation:into-strands 6.5s ease-in-out infinite alternate}
.intoxication-art .fabric-folds{transform-origin:600px 430px;animation:into-fabric 7s ease-in-out infinite alternate}
.intoxication-art .breathing{transform-origin:600px 390px;animation:into-breathe 4.8s ease-in-out infinite}
.intoxication-art .idle-legs,.intoxication-art .explore-legs{transition:opacity .75s ease,transform .75s ease;transform-origin:600px 450px}
.intoxication-art .explore-legs{opacity:0;transform:translateY(8px) scale(.985)}
.intoxication-art .idle-legs{opacity:1}
.intoxication-stage.is-exploring .idle-legs{opacity:0;transform:translateY(8px) scale(.985)}
.intoxication-stage.is-exploring .explore-legs{opacity:1;transform:translateY(0) scale(1)}
.intoxication-stage.is-exploring .gaze{transform:rotate(2deg) translateY(-2px) scaleY(.97)}
.intoxication-stage.is-exploring .hair-strands{transform:translateX(1.5px)}
.intoxication-stage.is-exploring .fabric-folds{opacity:.78;transform:translateY(1px)}
.intoxication-art .gaze{transform-origin:600px 245px;transition:transform .75s ease}
.intoxication-art .throne-arms{transform-origin:600px 370px;transition:transform .8s cubic-bezier(.2,.7,.2,1)}
.intoxication-stage.is-exploring .throne-arms{transform:translateY(-4px) rotate(-.35deg)}
.intoxication-art .waist-chain{opacity:.72;transition:opacity .8s ease,filter .8s ease}
.intoxication-stage.is-exploring .waist-chain{opacity:1;filter:drop-shadow(0 0 5px #36d995)}
.intoxication-art .predator-reveal{opacity:0;transition:opacity 1s ease}
.intoxication-stage.is-exploring .predator-reveal{opacity:1}
.intoxication-art .predator-reveal path,.intoxication-art .predator-reveal circle{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.5s cubic-bezier(.2,.7,.2,1) .18s;filter:drop-shadow(0 0 8px #25d88c)}
.intoxication-stage.is-exploring .predator-reveal path,.intoxication-stage.is-exploring .predator-reveal circle{stroke-dashoffset:0}
.intoxication-art .predator-eyes{opacity:0;transition:opacity .55s ease .2s}
.intoxication-stage.is-exploring .predator-eyes{opacity:1}
.intoxication-art .predator-smile{opacity:0;transition:opacity .5s ease .35s}
.intoxication-stage.is-exploring .predator-smile{opacity:1}
.intoxication-art .room-awakening{opacity:0;transition:opacity 1.1s ease .25s}
.intoxication-stage.is-exploring .room-awakening{opacity:1}
.intoxication-art .room-beam{transform-origin:600px 70px;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
.intoxication-stage.is-exploring .room-beam.left{transform:rotate(13deg) scaleX(1.18)}
.intoxication-stage.is-exploring .room-beam.right{transform:rotate(-13deg) scaleX(1.18)}
.intoxication-art .room-floor-ring{transform-origin:600px 555px;opacity:.25;transition:opacity 1s ease,transform 1.4s ease}
.intoxication-stage.is-exploring .room-floor-ring{opacity:.9;transform:scale(1.08)}
.intoxication-stage.is-exploring .light-pulse{opacity:.22}
.intoxication-stage.is-reduced-motion .room-awakening,
.intoxication-stage.is-reduced-motion .room-beam,
.intoxication-stage.is-reduced-motion .room-floor-ring{transition:none!important}
.intoxication-stage.is-reduced-motion .predator-reveal,
.intoxication-stage.is-reduced-motion .predator-eyes,
.intoxication-stage.is-reduced-motion .predator-smile{transition:none!important}

.intoxication-art .light-ripple{opacity:0;transition:opacity .7s ease}
.intoxication-art .floor-reflection{opacity:.2;transform-origin:600px 550px;animation:into-reflection 9s ease-in-out infinite alternate}
.intoxication-art .architecture-glow{opacity:.34;transition:opacity 1s ease}
.intoxication-stage.is-exploring .architecture-glow{opacity:.72}
.intoxication-stage.is-exploring .floor-reflection{opacity:.62}
.intoxication-art .throne-crown{transform-origin:600px 155px;animation:into-crown 8s ease-in-out infinite}
@keyframes into-reflection{from{transform:translateX(-7px) scaleY(.96);opacity:.12}to{transform:translateX(7px) scaleY(1.04);opacity:.28}}
@keyframes into-crown{0%,100%{filter:drop-shadow(0 0 2px #39c987)}50%{filter:drop-shadow(0 0 9px #39c987)}}
.intoxication-stage:hover .light-ripple,.intoxication-stage:focus-within .light-ripple,.intoxication-stage.is-exploring .light-ripple{opacity:.75}
.intoxication-stage.is-paused .intoxication-art *{animation-play-state:paused!important}
.intoxication-stage.is-reduced-motion .intoxication-art *,
.intoxication-stage.is-reduced-motion .intoxication-art *:before,
.intoxication-stage.is-reduced-motion .intoxication-art *:after{animation:none!important;transition:none!important}
@keyframes into-haze{from{transform:translateX(-16px);opacity:.42}to{transform:translateX(20px);opacity:.7}}
@keyframes into-pulse{0%,100%{opacity:.45}50%{opacity:.82}}
@keyframes into-hair{0%,100%{transform:translateX(0)}50%{transform:translateX(1px)}}
@keyframes into-strands{from{transform:translateX(-.5px)}to{transform:translateX(1px)}}
@keyframes into-fabric{from{transform:translateY(0);opacity:.3}to{transform:translateY(1px);opacity:.52}}
@keyframes into-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
</style>
<svg class="intoxication-art" viewBox="0 0 1200 675" role="img" aria-labelledby="into-title into-desc" preserveAspectRatio="xMidYMid slice">
<title id="into-title">INTOXICATION — The Emerald Room</title>
<desc id="into-desc">A clearly adult fictional Asian woman with long, straight black hair sits in an emerald-lit throne chamber. Her black-and-emerald corset gown has opaque coverage with sheer mesh accents on the outer shoulders and side panels. On Explore, emerald eyes ignite, her expression turns predatory, shadow tendrils emerge, converging beams frame the throne and the reflective floor sigil awakens. The reveal is supernatural horror, not sexual activity.</desc>
<defs>
 <linearGradient id="into-bg" x2="0" y2="1"><stop stop-color="#020a08"/><stop offset=".55" stop-color="#061b13"/><stop offset="1" stop-color="#020605"/></linearGradient>
 <radialGradient id="into-halo"><stop stop-color="#168b5b" stop-opacity=".5"/><stop offset="1" stop-color="#06110d" stop-opacity="0"/></radialGradient>
 <linearGradient id="into-velvet" x2="1" y2="1"><stop stop-color="#1d7650"/><stop offset=".5" stop-color="#073c2b"/><stop offset="1" stop-color="#031c16"/></linearGradient>
 <linearGradient id="into-gold" x2="1" y2="1"><stop stop-color="#c8a86c"/><stop offset=".5" stop-color="#5d4729"/><stop offset="1" stop-color="#d9c28a"/></linearGradient>
 <linearGradient id="into-skin" x2="0" y2="1"><stop stop-color="#e3b18f"/><stop offset="1" stop-color="#a96f57"/></linearGradient>
 <linearGradient id="into-hair" x2="1" y2="1"><stop stop-color="#29232b"/><stop offset=".35" stop-color="#08090d"/><stop offset="1" stop-color="#020306"/></linearGradient>
 <linearGradient id="into-dress" x2="1" y2="1"><stop stop-color="#263a35"/><stop offset=".5" stop-color="#090e10"/><stop offset="1" stop-color="#020406"/></linearGradient>
 <linearGradient id="into-mesh" x2="0" y2="1"><stop stop-color="#91b7a4" stop-opacity=".38"/><stop offset="1" stop-color="#193d31" stop-opacity=".16"/></linearGradient>
 <linearGradient id="into-stockings" x2="0" y2="1"><stop stop-color="#e3b18f"/><stop offset="1" stop-color="#a96f57"/></linearGradient>
 <filter id="into-blur"><feGaussianBlur stdDeviation="24"/></filter>
 <filter id="into-glow"><feGaussianBlur stdDeviation="8"/></filter>
</defs>
<!-- The empty, eerie club: architecture, emerald practicals and reflective floor. -->
<g class="architecture-glow" fill="none" stroke="#277c5a" stroke-width="4">
 <path d="M245 0V430Q245 455 270 455H350M955 0V430Q955 455 930 455H850" opacity=".52"/>
 <path d="M285 0V390Q285 420 315 420H365M915 0V390Q915 420 885 420H835" opacity=".32"/>
 <path d="M0 35H1200M0 48H1200" opacity=".12"/>
 <path d="M370 0L430 115H770L830 0" stroke="#b79a64" opacity=".22"/>
 <path d="M395 0L445 95H755L805 0" stroke="#3aa879" opacity=".35"/>
</g>
<g class="architecture-glow" fill="#3acb8a" opacity=".25">
 <path d="M238 170L252 190L238 210L224 190Z"/>
 <path d="M962 170L976 190L962 210L948 190Z"/>
 <circle cx="300" cy="300" r="4"/><circle cx="900" cy="300" r="4"/>
</g>
<rect width="1200" height="675" fill="url(#into-bg)"/>
<ellipse cx="600" cy="290" rx="470" ry="340" fill="url(#into-halo)"/>
<g opacity=".55" stroke="#1c6b4c" fill="none">
 <path d="M80 0V450M180 0V425M1020 0V425M1120 0V450" stroke-width="3"/>
 <path d="M0 92H1200M0 150H1200" opacity=".22"/>
 <path d="M80 0L250 370M1120 0L950 370" opacity=".28"/>
</g>
<g class="light-pulse" filter="url(#into-blur)" opacity=".7">
 <ellipse cx="170" cy="220" rx="70" ry="220" fill="#0c9a61"/>
 <ellipse cx="1030" cy="215" rx="72" ry="220" fill="#087b55"/>
 <ellipse cx="600" cy="80" rx="260" ry="90" fill="#0b6e49"/>
</g>
<g class="haze" filter="url(#into-blur)" opacity=".65">
 <path d="M0 380Q250 280 480 390T920 365T1200 340V570H0Z" fill="#0b7650"/>
</g>
<g opacity=".5" fill="#56d89b">
 <circle cx="170" cy="180" r="3"/><circle cx="1020" cy="140" r="3"/><circle cx="285" cy="92" r="2"/>
 <circle cx="900" cy="250" r="2"/><circle cx="420" cy="190" r="2"/><circle cx="770" cy="105" r="2"/>
</g>
<path d="M0 490Q600 420 1200 490V675H0Z" fill="#020706"/>
<path d="M0 550Q600 490 1200 550" stroke="#1c8a5e" stroke-width="2" opacity=".35" fill="none"/>
<path d="M0 610Q600 545 1200 610" stroke="#0e573d" stroke-width="2" opacity=".3" fill="none"/>
<g class="floor-reflection" fill="none" stroke-linecap="round">
 <path d="M410 535L330 650M470 525L425 650M790 535L870 650M730 525L775 650" stroke="#31b77a" stroke-width="5" opacity=".34"/>
 <path d="M550 520L520 665M650 520L680 665" stroke="#8be5b5" stroke-width="2" opacity=".22"/>\n</g>\n<g class="light-pulse" opacity=".3">
 <path d="M600 490L340 675H470L600 490L730 675H860Z" fill="#0c8c5b"/>
</g>
<!-- The room answers her reveal: converging emerald beams and a waking floor sigil. -->
<g class="room-awakening" pointer-events="none">
 <g fill="#36d995" opacity=".13">
  <path class="room-beam left" d="M165 0L470 0L625 520L510 520Z"/>
  <path class="room-beam right" d="M1035 0L730 0L575 520L690 520Z"/>
 </g>
 <g class="room-floor-ring" fill="none" stroke="#43e5a0" stroke-width="3">
  <ellipse cx="600" cy="555" rx="190" ry="35" opacity=".7"/>
  <ellipse cx="600" cy="555" rx="245" ry="48" stroke-dasharray="8 14" opacity=".55"/>
  <path d="M600 505L615 535L650 540L625 560L630 590L600 575L570 590L575 560L550 540L585 535Z" opacity=".65"/>
 </g>
 <g fill="#9affce" opacity=".75" filter="url(#into-glow)">
  <circle cx="600" cy="535" r="7"/><circle cx="430" cy="555" r="4"/><circle cx="770" cy="555" r="4"/>
 </g>
</g>
<!-- Throne: a separate silhouette behind the character. -->
<g>
 <path d="M435 490L450 220Q455 145 520 132H680Q745 145 750 220L765 490Z" fill="#030a08" stroke="url(#into-gold)" stroke-width="8"/>
 <path d="M470 470L480 230Q485 178 535 170H665Q715 178 720 230L730 470Z" fill="url(#into-velvet)" stroke="#8a7043" stroke-width="5"/>
 <path d="M520 190Q600 145 680 190M510 240Q600 200 690 240" stroke="#c1a16b" stroke-width="3" fill="none" opacity=".75"/>
 <path d="M440 390Q390 390 390 440V480H475V430Q475 400 440 390Z" fill="#0b3829" stroke="url(#into-gold)" stroke-width="7"/>
 <path d="M760 390Q810 390 810 440V480H725V430Q725 400 760 390Z" fill="#0b3829" stroke="url(#into-gold)" stroke-width="7"/>
 <path d="M420 478H780L810 520H390Z" fill="#08271d" stroke="url(#into-gold)" stroke-width="7"/>
 <path d="M430 520L410 625M770 520L790 625" stroke="#8b7045" stroke-width="10"/>
 <path d="M455 625H395M745 625H805" stroke="#9b8151" stroke-width="10"/>
 <g class="throne-crown"><path d="M600 132L620 164L600 196L580 164Z" fill="#0d5138" stroke="#c8a86c" stroke-width="3"/><path d="M600 144L610 164L600 184L590 164Z" fill="#8cf0bd" opacity=".7"/><circle cx="600" cy="164" r="5" fill="#d9f5d8"/></g>
</g>
<!-- The reveal: emerald shadow tendrils bloom behind the throne only after Explore. -->
<g class="predator-reveal" fill="none" stroke-linecap="round">
 <path d="M450 390Q340 300 390 190Q410 145 455 125" pathLength="1" stroke="#087d55" stroke-width="20" opacity=".45"/>
 <path d="M750 390Q860 300 810 190Q790 145 745 125" pathLength="1" stroke="#087d55" stroke-width="20" opacity=".45"/>
 <path d="M470 340Q360 270 420 210M730 340Q840 270 780 210" pathLength="1" stroke="#42d99a" stroke-width="3" opacity=".8"/>
 <path d="M480 430Q380 455 350 530M720 430Q820 455 850 530" pathLength="1" stroke="#0b9a65" stroke-width="9" opacity=".55"/>
 <circle cx="600" cy="245" r="175" pathLength="1" stroke="#3adf9b" stroke-width="3" opacity=".22"/>
</g>
<!-- Adult woman: no horns, fully opaque high-fashion outfit, composed expression. -->
<g class="breathing">
 <g class="hair-sway">
  <path d="M520 255Q505 150 555 130Q600 108 645 130Q695 150 680 255L695 440Q680 470 657 440L646 270H554L543 440Q520 470 505 440Z" fill="url(#into-hair)" stroke="#25252c" stroke-width="5"/>
  <g class="hair-strands">
   <path d="M600 128Q595 180 600 230M535 205L530 420M665 205L670 420" stroke="#625a65" stroke-width="3" opacity=".42" fill="none"/>
   <path d="M535 210Q520 280 535 370M665 205Q690 285 670 390" stroke="#5a555d" stroke-width="5" opacity=".35" fill="none"/>
  </g>
 </g>
 <g class="gaze">
  <path d="M540 185Q600 145 660 185L650 275Q600 315 550 275Z" fill="url(#into-skin)"/>
  <path d="M540 204Q548 150 600 151Q652 150 660 204Q640 182 620 180Q575 175 540 204Z" fill="#08090d"/>
  <path d="M555 229Q573 215 590 228M610 228Q628 215 645 229" stroke="#33262a" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M559 237Q575 247 590 237M610 237Q625 247 641 237" stroke="#17171c" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="576" cy="237" rx="3.5" ry="3" fill="#17100e"/><ellipse cx="624" cy="237" rx="3.5" ry="3" fill="#17100e"/>
  <path d="M600 239L595 257L603 259" stroke="#98654f" stroke-width="2" fill="none"/>
  <path d="M584 271Q600 278 616 270" stroke="#773c43" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g class="predator-eyes" filter="url(#into-glow)">
   <path d="M558 237Q576 221 592 237M608 237Q624 221 642 237" stroke="#65ffc0" stroke-width="7" fill="none" stroke-linecap="round"/>
  </g>
  <g class="predator-smile">
   <path d="M580 270Q600 287 620 269" stroke="#3a101c" stroke-width="5" fill="none" stroke-linecap="round"/>
   <path d="M588 274L593 282L597 276M603 277L608 283L612 273" fill="#f1e5d5" stroke="#f1e5d5" stroke-width="1"/>
  </g>
 </g>
 <!-- Neck and modest, opaque dress bodice. -->
 <path d="M580 285L578 310Q600 328 622 310L620 285Z" fill="url(#into-skin)"/>
 <path d="M545 302Q566 315 580 307Q600 338 620 307Q634 315 655 302L690 430Q650 466 600 465Q550 466 510 430Z" fill="url(#into-dress)" stroke="#294c40" stroke-width="5"/>
 <path d="M578 307Q600 339 622 307L635 337H565Z" fill="#111a19" stroke="#a1b49a" stroke-width="2"/>
 <path d="M545 303Q530 294 520 306L512 322M655 303Q670 294 680 306L688 322" stroke="#d3a181" stroke-width="10" fill="none" stroke-linecap="round"/>
 <path d="M600 327L600 443" stroke="#78947f" stroke-width="2" opacity=".45"/>
 <!-- Tailored sheer-mesh accents: translucent only over non-intimate shoulder/side areas; the corset lining remains opaque. -->
 <path d="M548 305Q563 294 579 309L568 333Q555 330 545 320Z" fill="url(#into-mesh)" stroke="#779b89" stroke-opacity=".48" stroke-width="2"/>
 <path d="M621 309Q637 294 652 305L655 320Q645 330 632 333Z" fill="url(#into-mesh)" stroke="#779b89" stroke-opacity=".48" stroke-width="2"/>
 <path d="M525 345Q540 365 533 410L520 423L511 416Q520 375 525 345Z" fill="url(#into-mesh)" stroke="#638b78" stroke-opacity=".38" stroke-width="2"/>
 <path d="M675 345Q660 365 667 410L680 423L689 416Q680 375 675 345Z" fill="url(#into-mesh)" stroke="#638b78" stroke-opacity=".38" stroke-width="2"/>
 <!-- Arms rest on the throne; Explore gives her a tiny, deliberate shift in posture. -->
 <g class="throne-arms">
 <path d="M550 315Q525 335 500 380L470 407Q460 419 475 428Q490 435 505 416L570 365Z" fill="url(#into-skin)" stroke="#8d5e4d" stroke-width="3"/>
 <path d="M650 315Q675 335 700 380L730 407Q740 419 725 428Q710 435 695 416L630 365Z" fill="url(#into-skin)" stroke="#8d5e4d" stroke-width="3"/>
 <path d="M470 407L435 410Q425 412 428 425L475 431Q490 427 490 417Z" fill="url(#into-skin)"/>
 <path d="M730 407L765 410Q775 412 772 425L725 431Q710 427 710 417Z" fill="url(#into-skin)"/>
 </g>
 </g>
 <path d="M510 425Q600 455 690 425L675 486H525Z" fill="#070b0c" stroke="#294c40" stroke-width="4"/>
 <g class="fabric-folds" fill="none" stroke="#91b9a1" stroke-width="2" opacity=".3">
  <path d="M548 447Q558 462 568 480M652 447Q642 462 632 480M600 447V488"/>
 </g>
 <path d="M530 443Q600 464 670 443" stroke="#a0b99e" stroke-width="2" opacity=".4" fill="none"/>
 <g class="waist-chain" fill="none" stroke="#c8a86c" stroke-width="2">
  <path d="M548 390Q575 410 600 402Q625 410 652 390"/>
  <path d="M600 402L600 419"/>
  <path d="M594 420L600 427L606 420L600 413Z" fill="#c8a86c"/>
 </g>
</g>
<!-- Two seated-pose variants: bare legs visible through the high slit; opaque dark boots preserve the fashion silhouette. The coordinated briefs remain visible as part of the costume. -->
<g class="idle-legs">
 <path d="M535 460Q555 450 580 458L610 520Q585 548 552 540L510 510Z" fill="url(#into-stockings)" stroke="#34423e" stroke-width="4"/>
 <path d="M610 460Q645 455 665 475L685 530Q660 554 630 540L590 505Z" fill="url(#into-stockings)" stroke="#34423e" stroke-width="4"/>
 <path d="M515 505Q540 530 575 540L550 568Q520 565 490 545Z" fill="#030507" stroke="#46514b" stroke-width="4"/>
 <path d="M630 535Q660 552 690 540L710 558Q695 580 655 572L620 555Z" fill="#030507" stroke="#46514b" stroke-width="4"/>
 <path d="M495 545L550 565M655 570L705 558" stroke="#a4b19f" stroke-width="3" opacity=".4"/>
</g>
<g class="explore-legs">
 <path d="M535 460Q560 450 590 462L620 505Q615 535 580 548L520 525Z" fill="url(#into-stockings)" stroke="#34423e" stroke-width="4"/>
 <path d="M610 460Q645 452 670 470L710 530Q710 555 675 562L625 525Z" fill="url(#into-stockings)" stroke="#34423e" stroke-width="4"/>
 <path d="M520 520Q550 545 590 540L600 565Q570 585 535 570L500 548Z" fill="#030507" stroke="#46514b" stroke-width="4"/>
 <path d="M675 552Q710 550 738 575L728 594Q690 600 660 580L645 565Z" fill="#030507" stroke="#46514b" stroke-width="4"/>
 <path d="M510 550L585 565M675 580L730 580" stroke="#a4b19f" stroke-width="3" opacity=".4"/>
</g>
<!-- Visible coordinated high-cut briefs: opaque black satin with emerald piping and a fine gold center detail. -->
<g class="lingerie-detail" aria-label="Black high-cut briefs with emerald trim">
 <path d="M548 455Q570 449 590 458L600 472L610 458Q630 449 652 455L640 490Q625 503 600 505Q575 503 560 490Z" fill="#080d0c" stroke="#4ac18a" stroke-width="3"/>
 <path d="M552 458Q600 472 648 458" fill="none" stroke="#c4a56b" stroke-width="3"/>
 <path d="M568 468Q600 480 632 468" fill="none" stroke="#1e6549" stroke-width="2"/>
 <path d="M600 476L605 483L600 490L595 483Z" fill="#c8a86c"/>
</g>
<!-- restrained green light ripple, never a strobe -->
<circle class="light-ripple" cx="600" cy="350" r="210" fill="none" stroke="#66e0a4" stroke-width="3" opacity=".6"/>
<circle class="light-ripple" cx="600" cy="350" r="270" fill="none" stroke="#2ebc7c" stroke-width="2" opacity=".35"/>
<path d="M0 660Q600 620 1200 660" stroke="#277b59" stroke-width="2" opacity=".25" fill="none"/>
</svg>`;

export function createIntoxicationAdapter(container) {
  if (!container) throw new TypeError("INTOXICATION needs a scene container.");
  const stage = document.createElement("div");
  stage.className = "intoxication-stage";
  stage.style.cssText = "position:absolute;inset:0;overflow:hidden;background:#020806;";
  stage.innerHTML = sceneMarkup;
  const characterMotion = document.createElement("style");
  characterMotion.textContent = `
    .intoxication-art .breathing,
    .intoxication-art .gaze,
    .intoxication-art .idle-legs,
    .intoxication-art .explore-legs,
    .intoxication-art .lingerie-detail,
    .intoxication-art .throne-arms { opacity: 0 !important; }
    .siren-character {
      position:absolute; z-index:4; left:50%; bottom:1%;
      height:88%; width:auto; max-width:30%; aspect-ratio:150 / 560;
      overflow:hidden; transform:translateX(-50%);
      filter:drop-shadow(0 0 18px rgba(38,211,139,.34));
      pointer-events:none; animation:siren-idle 5.2s ease-in-out infinite;
    }
    .intoxication-stage.is-mobile .siren-character { height:78%; max-width:42%; }
    .intoxication-stage.is-exploring .siren-character {
      animation:siren-reveal 1.15s cubic-bezier(.2,.7,.2,1) both,
                siren-idle 5.2s ease-in-out 1.15s infinite;
      filter:drop-shadow(0 0 26px rgba(38,235,153,.62));
    }
    @keyframes siren-idle {
      0%,100% { translate:0 0; }
      50% { translate:0 -4px; }
    }
    @keyframes siren-reveal {
      from { translate:0 8px; scale:.985; }
      to { translate:0 0; scale:1; }
    }
    .intoxication-stage.is-reduced-motion .siren-character { animation:none!important; }
    @media(prefers-reduced-motion:reduce) { .siren-character { animation:none!important; } }
  `;
  stage.append(characterMotion);
  const character = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  character.setAttribute("class", "siren-character");
  character.setAttribute("viewBox", "145 265 150 560");
  character.setAttribute("preserveAspectRatio", "xMidYMid meet");
  character.setAttribute("aria-hidden", "true");
  character.innerHTML = '<image href="./artwork/intoxication-succubus-character-sheet.svg" x="0" y="0" width="1600" height="1000" />';
  stage.append(character);
  container.append(stage);
  let destroyed = false;
  return Object.freeze({
    resize() {},
    render() {},
    play() { if (!destroyed) stage.classList.remove("is-paused"); },
    pause() { if (!destroyed) stage.classList.add("is-paused"); },
    explore() { if (!destroyed) stage.classList.add("is-exploring"); },
    reset() { if (!destroyed) stage.classList.remove("is-exploring"); },
    setReducedMotion(value) { if (!destroyed) stage.classList.toggle("is-reduced-motion", Boolean(value)); },
    setVisible(value) { if (!destroyed) stage.hidden = !value; },
    isActive() { return false; },
    destroy() { if (!destroyed) { destroyed = true; stage.remove(); } }
  });
}

# ALT WORLD Protagonist — Model Sheet & Animation Handoff
Version 1.0 · 2 December 2026

This handoff translates the approved character bible into the next artwork-production task. The accompanying ChatGPT-generated concept references in the design discussion are exploratory visual references only; they are not yet committed production assets and must not be treated as pixel-perfect orthographic drawings.

## Locked visual read

- Adult male with warm medium latte-coffee complexion.
- Neatly trimmed dark beard and connected moustache; defined cheek line and jaw.
- Deep black hood, with the face partially shaded.
- Long near-black coat with restrained oxblood/crimson lining.
- Layered black clothing, practical gloves and boots.
- Small silver crucifix pendant on a physical chain.
- Restrained silver buckles and chain details; no excessive armour.

## Model-sheet layout

Create one neutral, consistent character on a plain mid-grey background, with even studio lighting and no dramatic effects:

| Panel | Required view | Notes |
|---|---|---|
| A | Front orthographic | Neutral A-pose, feet parallel, arms slightly separated from torso |
| B | Left profile orthographic | True 90-degree profile; preserve nose, beard and hood silhouette |
| C | Three-quarter | Same scale and anatomy; face and pendant readable |
| D | Rear orthographic | Hood construction, shoulder width, coat seams, belt and hem |
| E | Face close-up | Hood shadow plus a second neutral-lit view to verify complexion and beard |
| F | Costume details | Hood seam, lining, pendant/chain, glove, belt hardware and boot |

### Alignment requirements

- Match head height, shoulder line, hip line, knee line and sole baseline across all full-body views.
- Keep the same body proportions, coat length, belt position, sleeve construction and boot design.
- Use a consistent head-to-body ratio; do not exaggerate proportions between views.
- Keep the pendant in the same physical position and scale in every front-facing view.
- The rear view must show the same coat construction, not a redesigned back.
- Show the beard and skin tone clearly enough for an artist to reproduce them, while retaining the hooded identity.

## Animation-ready construction

Where the character is to be animated in 2D, separate the artwork into practical layers:

1. Rear coat tails and rear straps.
2. Rear hood / hair silhouette where visible.
3. Torso and inner clothing.
4. Head and face base.
5. Beard and moustache detail.
6. Hood front and shadow shapes.
7. Upper arms, forearms and hands (left/right separated).
8. Coat fronts and lapels, including crimson lining.
9. Belt, buckles and chains.
10. Crucifix chain and pendant.
11. Legs and boots (left/right separated).

Keep overlap and pivot areas generous at shoulders, elbows, wrists, hips and knees. Avoid baking smoke, fire, rain, glow, particles or world-specific colour grading into the base character layers.

## First animation test

Before building all 17 worlds, create a short 6–8 second neutral test:
- 0–2s: still pose with subtle breathing.
- 2–4s: slow head turn toward camera.
- 4–6s: coat hem and pendant settle naturally.
- 6–8s: return to the exact starting pose for a seamless loop.

A separate 2–4 second walk cycle follows after the idle test is approved. The walk should use measured foot plants, restrained torso movement and delayed coat-tail follow-through.

## Acceptance checklist

- [ ] Warm latte-coffee skin tone is consistent in every view.
- [ ] Beard and moustache shape are consistent in every view.
- [ ] Hood, face proportions, coat, crimson lining and pendant match.
- [ ] Front/profile/rear views align and are genuinely useful for drawing.
- [ ] Hands, boots, straps and chains are anatomically and physically plausible.
- [ ] Character layers are separable without losing edges or details.
- [ ] No environment effects are baked into the base model.
- [ ] A reduced-motion still and mobile-friendly export can be produced.
- [ ] The first idle loop returns to its exact starting state.

## Integration boundary

Do not replace the live procedural scenes with the concept art or model sheet. Integrate only finished, consistent, layered artwork after it passes the acceptance checklist and desktop/mobile performance checks. Keep the current live portal and Download Vault intact throughout production.


## Prototype milestone — motion and world test

Two additional isolated prototypes have been added to `artwork/`:

- `protagonist-walk-cycle.svg`: a looping forward-walk study with counter-phase legs and arms, torso bounce, coat-panel movement and pendant sway.
- `echolumen-abyss-sequence.html`: an interactive scene study with a procedural field of 190 independently timed eyes. “Awaken the eyes” opens them progressively; “Explore · Bleed the Abyss” adds crimson tear trails; Reset returns the scene to its closed-eye state.

These studies demonstrate timing and atmosphere, not a final production rig. The eye field is a procedural visual approximation of “millions” of eyes; it does not literally render millions of individual objects. The walking SVG uses simplified vector anatomy and requires a proper artist pass before hero-quality release use.

### Review links

- [Idle animation preview](../artwork/protagonist-idle-study.html)
- [Walking cycle SVG](../artwork/protagonist-walk-cycle.svg)
- [ECHOLUMEN Abyss interactive study](../artwork/echolumen-abyss-sequence.html)

### Next acceptance gates

1. Approve head, face, beard, hood and body proportions against a clean orthographic model sheet.
2. Replace simplified vector anatomy with clean, separated production artwork.
3. Refine the walk into contact, down, passing and up poses with foot locking and believable coat follow-through.
4. Add a dedicated Explore transition with controlled timing and blood-flow direction.
5. Test the final layered art on narrow mobile and desktop viewports, including reduced-motion mode.
6. Only then integrate the approved assets into the live portal.


## Portal-world animation direction matrix

The protagonist's base model stays unchanged. Only pose, lighting, environment and scene effects vary. The portal's 17 worlds retain their existing order and distinct visual identities.

| World | Character / focal action | Animation beat |
|---|---|---|
| ECHOLUMEN album | Hooded protagonist in the Abyss | Slow forward walk; many eyes open in depth; Explore causes crimson tears to run into darkness. |
| INTOXICATION album | Adult Asian succubus; no horns | Seated in eerie green club light; Explore changes to a more confident, provocative but non-explicit seated pose. This is a separate character, not the protagonist. |
| Licht n SCHATTEN (Alt World) | Hooded protagonist in dark alley | Slow walk while blue flames consume the surrounding alley. |
| Licht n SCHATTEN Vocals Realms EP | Hooded protagonist | Spiral of red fire curls upward around the figure. |
| In Darkness EP | Hooded protagonist | Black flames climb around the silhouette; a subtle scene-specific smirk. |
| Closed Dreams EP | Hooded protagonist / husk | Idle with restrained glitch cuts and short frame displacement. |
| Lost Lovers EP | Hooded protagonist and female shadow | Shadow approaches from behind; neck-bite horror beat is stylized, non-graphic and brief. |
| Fractured Memory EP | Holy cross as focal symbol | Cross flickers with a controlled holy glitch, then shines on Explore. |
| Night Waves EP | Synthwave car | Car advances toward the sun; protagonist not required. |
| Moth To A Flame cover | Hooded protagonist | Fixed stare; face illumination blooms into flame on Explore. |
| INTOXICATION single | Red and green kissing skulls | Glitching skull pair; protagonist not required. |
| Impersonation single | Hooded protagonist and mirror double | Reflection desynchronizes, mirror fractures, hostile double resolves behind the cracks. |
| Final Message single | Hooded protagonist on a hill | Composed stance; one decisive high-speed Judgement-Cut-inspired slash beat, with no copied character design. |
| ERA single | Hooded protagonist falling into the Abyss | Slow fall; crucifix catches a narrow silver highlight. |
| Lost Grave single | Hooded protagonist in graveyard | Measured walk; distant demonic silhouettes withdraw from his path. |
| Ray Of Hope single | Female figure in holy light | Gentle light expansion; protagonist not required. |
| Tower Of Power single | Hooded protagonist atop cathedral | Strong still silhouette; giant cross and dark lightning frame the pose. |

### Common motion rules

- Keep the face, complexion, beard line, hood silhouette, coat construction and crucifix consistent in every world where the protagonist appears.
- Keep motion readable at phone size: one primary action per scene, with secondary particles and lighting kept behind the character.
- Avoid constant rapid shaking, excessive particle density, strobing, or uncontrolled full-screen flashes.
- Use slow, deliberate motion for the protagonist; reserve fast cuts for explicitly described supernatural beats.
- Explore actions should be short, intentional sequences that return to a stable loop or hold state.
- Keep all essential scene meaning available without motion; respect reduced-motion settings.
- Never use the protagonist model as a substitute for the separate succubus, female shadow or holy-light figure.



### ECHOLUMEN prototype refinement

The interactive scene now uses separate eye-opening and blood-trail timelines. Activating Explore no longer resets the opening animation clock. The renderer stops requesting animation frames once the active transitions finish, redraws on resize, and switches to an immediate static state when reduced motion is requested. This is still a procedural study, not the final art pass.


### ECHOLUMEN entry behaviour

On entering the study, the eye field now begins opening automatically around the continuously walking figure. The “Replay awakening” control restarts that reveal; “Explore · Bleed the Abyss” triggers the crimson tear effect without restarting the eye-opening clock. Reduced-motion users receive the completed static reveal immediately.


## Four-view proportion study and review gate

A first four-view vector proportion study is now available at `artwork/alt-world-protagonist-four-view.svg`. It lays out front, profile, three-quarter and rear views on a shared visual baseline and repeats the locked identity traits: warm latte-brown complexion, neatly trimmed beard, deep black hood, oxblood coat lining and silver crucifix.

A combined review page is available at `artwork/protagonist-motion-review.html`, pairing the animated walking study with the four-view reference.

These are consistency and proportion guides, not final orthographic drawings. The side and rear views are design interpretations and must be reconciled against the approved front/three-quarter face before a production model is commissioned or rigged.

### Four-view approval checklist

- [ ] Same head scale and hood opening in all views.
- [ ] Same beard length, cheek line, moustache connection and jaw silhouette.
- [ ] Same coat length, shoulder width, lapel/hood construction and crimson lining placement.
- [ ] Crucifix is a physical pendant on a chain, visible in front-facing views and naturally hidden from the rear.
- [ ] Sleeve, glove, belt and boot details remain consistent.
- [ ] Profile nose, chin and forehead silhouette match the three-quarter view.
- [ ] Rear hood and coat seams are structurally plausible.
- [ ] Final production sheet is clean orthographic artwork with no perspective drift, labels overlapping the character, or decorative lighting obscuring the silhouette.

Do not treat this concept pass as approved model-sheet artwork until the checklist has been reviewed.


## ECHOLUMEN browser lifecycle refinement

The interactive scene now pauses its animation-frame loop when the document becomes hidden and resumes rendering when the user returns. A `ResizeObserver` watches the scene container so layout changes and responsive container resizing redraw the canvas; a window-resize fallback remains for browsers without `ResizeObserver`. The render entry point also refuses to schedule work while the page is hidden. This is a lifecycle/performance refinement, not a claim of completed cross-browser QA.

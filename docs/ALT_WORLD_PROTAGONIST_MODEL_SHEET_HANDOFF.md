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

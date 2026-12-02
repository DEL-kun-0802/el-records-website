# EL Records Release World Production Standard

## Purpose

Every release world in the EL Records catalogue must receive the same level of production care as the Emerald Throne character/world work. The standard is shared; the creative identity is not. Each world must feel like a deliberate, complete environment built around its own release artwork, music, mood and narrative.

This is a production brief, not permission to replace bespoke worlds with repeated templates. Reusable engineering is encouraged; repeated visual compositions are not.

## Non-negotiable quality bar

Every world should have:

1. **A distinct environment** — readable architecture, depth, foreground/midground/background, intentional composition and a recognisable focal point.
2. **A proper hero subject** — where a person or creature belongs in the concept, use a genuine 3D character asset with coherent anatomy, face, hair, clothing/materials, rig and purposeful animation. Do not substitute primitive mannequins or static generated images for a character.
3. **A meaningful reveal or interaction** — an action that rewards entering/exploring the world and fits the release's story. It must not be a generic click animation pasted into every scene.
4. **Cinematic lighting and atmosphere** — intentional colour, contrast, fog/particles where appropriate, shadows and material response. Effects must support the composition rather than obscure it.
5. **A musical identity** — the scene's pacing, movement and atmosphere should complement the release rather than compete with it.
6. **Desktop and mobile support** — preserve the core composition, focal subject and interaction on both. Reduce expensive effects selectively on mobile; do not reduce mobile to a lesser concept.
7. **Performance and resilience** — lazy-load heavy assets, dispose of resources, handle failed loads, retain a graceful fallback, and avoid blocking the catalogue.
8. **Verification** — automated regression tests plus desktop/mobile browser smoke tests. Review actual exported assets and test on a physical mobile device before calling a world finished.

## Character and asset standard

- Prefer original, openly licensed or properly licensed rigged assets. Record source, licence, generator/version, parameters and required attribution in the relevant asset documentation.
- Use real meshes, skeletons, materials and animation clips. Preserve skeleton bindings when cloning rigs.
- Character animation must have a clear state design (for example: idle, reveal/greeting, return to idle). Avoid uncontrolled looping of one-shot gestures.
- Optimise exports for delivery: remove unused animation clips and unreferenced data, preserve required meshes/skins/textures, validate the resulting GLB, and track file size.
- A procedural fallback may protect the experience during loading or failure, but it is not considered the final character-quality target.
- Do not invent a person's appearance where the creative brief has not specified it. Record open art-direction decisions for review.

## World-by-world creative identities

The following concepts are the guardrails. The implementation may evolve, but it must preserve the recognisable identity of each release.

| Release world | Identity to preserve | Production focus |
|---|---|---|
| INTOXICATION album (succubus) | Emerald subterranean gothic nightclub and throne room; adult Succubus presence | Detailed throne/set dressing, hero character, seated idle and beckoning/reveal animation |
| LICHT N SCHATTEN Alt World (blueflame) | Hooded figure in a blue-flame cathedral corridor | Cathedral scale, blue fire, silhouette and purposeful figure movement |
| LICHT N SCHATTEN Vocal Realms (redflame) | Solitary figure in a red-fire chamber | Distinct red-fire architecture and vocal/ritual atmosphere; do not reuse the blue corridor with a colour swap |
| IN DARKNESS (darkflame) | Central figure consumed by purple-black flames | Layered flame field, strong silhouette and controlled engulfing/reveal |
| CLOSED DREAMS (collapse) | Collapsing digital city and floating fragments | Spatial destruction, drifting architecture and carefully staged collapse |
| LOST LOVERS (lover) | Two figures; one reaches while the other is swallowed by blinding light; rose-garden melancholy | Two-subject staging, readable emotional distance and light-driven disappearance |
| FRACTURED MEMORY (memory) | Cross suspended in fractured/glitching memory space | Sacred focal point, broken spatial planes and restrained memory distortion |
| MOTH TO A FLAME cover (thunder) | Hooded burning-head figure in a thunderstorm | Storm scale, lightning timing, burning head effect and strong figure silhouette |
| SOUL CITY (club) | Underground emerald nightclub with DJ booth, speakers and dancefloor | Distinct club layout, crowd/lighting energy and rhythmic environmental motion; not the Succubus throne room |
| NIGHT WAVES (synth) | Synthwave highway/car journey toward an enormous sun | Road depth, vehicle motion, horizon scale and retro-futurist atmosphere |
| INTOXICATION single (skulls) | Green and red skulls almost touching in a fractured void | Two hero objects, tension, fine surface detail and void composition |
| IMPERSONATION (mirror) | Broken mirror with an evil/incorrect reflection | Reflection as the reveal, glass/shard detail and intentional visual mismatch |
| THE FINAL MESSAGE (road) | Deserted road cut by dimensional slashes | Long perspective, isolated road, dimensional rifts and controlled environmental distortion |
| THE SEVENTH EYE (eye) | Giant red eye opening in darkness | Monumental scale, eyelid/iris detail, slow reveal and light response |
| LOST GRAVE (grave) | Haunted graveyard with hooded figure and departing demons | Graveyard depth, fog, readable figure and departing entities |
| ERA (abyss) | Falling into an abyss with a crucifix shining above | Vertical scale, falling perspective and clear distant light focal point |
| RAY OF HOPE (hope) | Waiting figure revealed by a ray of dawn light | Quiet emotional staging, atmospheric dawn and gradual light reveal |
| TOWER OF POWER (tower) | Hooded figure on a cathedral/futuristic rooftop above a city as black lightning strikes | Monumental skyline, rooftop silhouette and dramatic lightning event |

## Catalogue scope and exclusions

- Apply this standard to the existing release worlds in the catalogue.
- Keep each release's own world key, visual identity and release links intact.
- ECHOLUMEN remains excluded from the public catalogue until its planned release; do not add it as part of this production pass.
- Do not remove or regress existing catalogue filtering, Spotify links/players, release details, or Download Vault/email-gate functionality.

## Delivery sequence

1. Complete the Emerald Throne character pipeline as the first validated character-asset example.
2. Inspect the actual exported GLB, verify the rig and clips, align it to the throne, and test the reveal on desktop and mobile.
3. Establish reusable asset-validation, animation-state and performance patterns from that working example.
4. Build each remaining world against its own concept above, prioritising the correct hero subject and interaction rather than superficial asset count.
5. Keep each world independently testable and reviewable. A shared code system must not make all worlds look alike.

## Definition of done

A world is not complete merely because it renders without an error. It is complete when its own environment, focal subject, animation/interaction, lighting, responsive behaviour, performance and fallback have been reviewed; its assets have documented provenance/licensing; and automated plus browser checks pass.

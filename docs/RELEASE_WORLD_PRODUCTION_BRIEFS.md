# EL Records — Release World Production Briefs

**Status:** Production specification / source of truth  
**Repository:** DEL-kun-0802/el-records-website  
**Scope:** 18 existing release worlds  
**Approach:** Hybrid 3D — authored Three.js environments plus suitable real 3D assets  
**Budget constraint:** Prefer free, openly licensed assets; do not introduce paid dependencies without approval.

This document records the current world identities found in `worlds.js` and the agreed production direction. It is not a claim that the worlds are already finished or that every original chat prompt has been recovered verbatim. Where a detail has not been specified, it is marked as an implementation choice to validate rather than presented as an established requirement.

## Global creative direction

EL Records should feel like a cinematic portal into the music, not a conventional release-card gallery with a few effects added. Each release world needs its own readable visual identity, environment, lighting language, focal point, and small set of purposeful interactions.

### Non-negotiable principles

- Preserve the existing release catalogue, filtering, artist/label presentation, Spotify links/players, and Download Vault/email-gate infrastructure.
- Keep ECHOLUMEN excluded from the public catalogue/world count until its planned release.
- Do not replace the experience with a repeated default castle, generic room, or recoloured copy of another world.
- Prefer real, properly licensed 3D models for characters and distinctive objects. Use custom Three.js geometry for architecture, effects, transitions, and supporting details where it makes sense.
- Do not use a generated still image as a substitute for a requested animated, explorable 3D character or environment.
- Every world must have an authored fallback so it remains usable if a remote asset fails to load.
- External assets must be checked for licence, file size, texture size, rig/animation compatibility, loading behaviour, and mobile performance before integration.
- Keep the EL Records identity recognisable while scrolling and moving between release worlds.

### Shared interaction model

1. **Enter this world:** Open the world immediately, show its authored local fallback, and start its environment lighting/ambience without waiting for remote assets.
2. **Explore the world:** Trigger the world-specific reveal, camera move, character/object action, or environmental event.
3. **World details:** Reveal the release tracklist and Spotify player/details panel.
4. **Back to world:** Close the details panel without closing the 3D world.
5. **Close / Escape:** Exit the world and restore normal page scrolling.

World-specific interactions should add meaning, not obstruct access to the music.

### Desktop and mobile quality profiles

Both profiles must deliver the same world, focal point, reveal, and core animation.

- **Desktop:** Full intended lighting, atmosphere, particles, animation, and detail, within sensible GPU limits.
- **Mobile:** Preserve the visual identity and all essential animation. Reduce expensive effects selectively (for example, particle count, fog layers, shadow cost, light count, and render resolution); do not strip the scene down to a static or empty version.
- Profile selection should account for viewport/device capability. Resizing between profiles should be handled safely if the renderer is active.
- Test actual mobile browser behaviour where possible; automated viewport tests alone do not prove physical-device GPU performance.

### Character quality standard

Where a world calls for a person or creature, it should read as a recognisable, intentionally designed character—not a stack of primitive shapes. Prioritise credible proportions, silhouette, face, clothing, hair, materials, pose, and purposeful movement. Use a rigged model and animation clips where available; add custom animation only where needed. Keep performance and licensing in view.

---

## The 18 release worlds

### 01 — INTOXICATION (album) / The Emerald Temptation
**World key:** `succubus`  
**Identity:** A dangerous beauty waits on an elevated gothic throne, framed by hypnotic emerald club lights. Her inviting, confident pose is a warning disguised as a welcome.

**Environment**
- Subterranean gothic nightclub with a throne as the dominant focal point.
- Emerald lighting, darker green accents, restrained crimson contrast, atmospheric haze and moving spotlights.
- Throne platform, architectural framing and club floor should feel like one coherent designed space.

**Character**
- Replace the current procedural geometric figure with a recognisable adult female Succubus character.
- Cinematic face, natural anatomy, detailed hair and intentional gothic clothing/boots; elegant, seductive and non-explicit.
- Seated throne pose; natural idle motion (breathing, blinking, subtle head/eye movement and hair response).
- On Explore, perform the established reveal and beckoning gesture. Preserve the leg-reveal/camera choreography only if it remains tasteful and works with the final rig.

**Interaction**
- Enter: emerald nightclub and initial throne pose appear immediately.
- Explore: camera moves closer; character performs a controlled reveal/beckon; release details appear.
- Back to World returns to the scene without resetting the entire experience.

**Priority:** Highest. This is the current character-replacement focus.

### 02 — LICHT N SCHATTEN · ALT WORLD / The Blue Passage
**World key:** `blueflame`  
**Identity:** A hooded wanderer disappears into the blue fire of an endless cathedral corridor.

**Environment**
- Long, deep cathedral passage with strong vanishing point and monumental scale.
- Cold blue flame as the main light source; dark stone and blue-black shadows.
- Flame placement should guide the eye deeper into the world rather than read as random decoration.

**Focal element and motion**
- Hooded wanderer as the distant silhouette.
- Subtle flame movement and atmospheric depth; the figure may have a restrained idle/forward movement if a suitable rigged asset is available.

**Explore beat:** A deliberate camera push toward the blue passage and its solitary figure.

### 03 — LICHT N SCHATTEN · VOCAL REALMS / The Red Vigil
**World key:** `redflame`  
**Identity:** A lone figure stands motionless in a chamber of red fire. The flames do not seem to burn the stone.

**Environment**
- Enclosed monumental chamber, distinct from the blue corridor.
- Deep red fire, blackened stone and controlled crimson illumination.
- Keep the composition solemn and ritual-like rather than turning it into a generic lava cave.

**Focal element and motion**
- Solitary central figure, stillness contrasted with moving fire.
- Slow camera approach; flame animation provides most of the motion.

### 04 — IN DARKNESS / Consumed
**World key:** `darkflame`  
**Identity:** The darkness has become fire. A figure remains at its centre.

**Environment**
- Dark, sparse, oppressive space with violet/purple-black flame.
- Strong negative space around the central subject; avoid visual clutter.
- This world must remain distinct from both red and blue flame environments.

**Focal element and motion**
- A lone figure at the centre of the unnatural fire.
- Flame movement and subtle environmental pulses; reveal the figure gradually through contrast and atmosphere.

### 05 — CLOSED DREAMS / The Collapse
**World key:** `collapse`  
**Identity:** A broken digital city folds in on itself, its towers suspended over a widening fracture.

**Environment**
- Digital/architectural cityscape breaking apart in mid-air.
- Floating debris, fractured structures, depth layers and a visible central rupture.
- Cool blue/steel lighting with dark navy structure; the scene should feel unstable but readable.

**Focal element and motion**
- The city itself is the character: slow structural drift, rotating fragments and a widening/revealed fracture.
- Explore triggers a stronger sense of scale and collapse, not a random explosion.

### 06 — LOST LOVERS / Blinding Light
**World key:** `lover`  
**Identity:** One figure reaches for the light while another is swallowed by it.

**Environment**
- Emotional, surreal space with a rose-garden / romantic visual language, transformed by an overwhelming source of light.
- Warm ivory/gold highlights against muted mauve, rose and deep shadow.
- Keep the scene melancholic and cinematic, not a cheerful literal garden.

**Focal element and motion**
- Two figures with a clear visual relationship: one reaching, one disappearing into brightness.
- Light bloom/reveal should tell the story; avoid excessive bloom that erases the subjects.

### 07 — FRACTURED MEMORY / The Fracture
**World key:** `memory`  
**Identity:** A solitary cross remains visible as the world around it breaks into pieces.

**Environment**
- Fragmented archive/memory space, with suspended pieces of architecture or memory-like surfaces.
- A cross is the stable visual anchor amid the fracture.
- Cool, restrained palette with warm light reserved for the cross.

**Focal element and motion**
- Fragments drift or rotate subtly around the fixed cross.
- Explore reveals depth and the scale of the broken environment.

### 08 — MOTH TO A FLAME / The Storm
**World key:** `thunder`  
**Identity:** Lightning tears open the sky above a hooded figure crowned in supernatural fire.

**Environment**
- Storm mountains / exposed highland landscape with dramatic sky and distant depth.
- Cold lightning, slate-blue atmosphere and supernatural fire around the hooded figure.
- Avoid making the world look like a generic indoor dungeon.

**Focal element and motion**
- Hooded figure with burning crown/head silhouette.
- Lightning flashes, storm atmosphere and a restrained camera approach.

### 09 — SOUL CITY / The Green Room
**World key:** `club`  
**Identity:** A subterranean club pulses with emerald light, heat and dangerous energy.

**Environment**
- Underground nightclub with mirrored dance floor, DJ booth, speaker stacks and overhead lighting truss.
- Emerald green is dominant; contrasting accent lights should be used rhythmically.
- Distinct from INTOXICATION: this is the club space itself, not the Succubus throne room.

**Focal element and motion**
- DJ booth / dance floor / moving lights as focal elements.
- Rhythmic light sweeps, rotating rings and subtle floor reflections.

### 10 — NIGHT WAVES / The Last Drive
**World key:** `synth`  
**Identity:** An empty highway runs toward an enormous sun. A car waits at the edge of the light.

**Environment**
- Open neon highway and expansive synthwave horizon.
- Giant setting/rising sun, long road perspective, atmospheric gradient and restrained retro-futurist colour.
- Must feel like a journey through open space, not a city street.

**Focal element and motion**
- Distinctive car as the focal object.
- Slow forward-driving motion or camera travel toward the sun; keep the horizon stable and cinematic.

### 11 — INTOXICATION (single) / The Almost-Kiss
**World key:** `skulls`  
**Identity:** Two skulls face one another in a fractured world: one emerald, one crimson.

**Environment**
- Minimal surreal void with fractured surfaces and controlled green/red light.
- The two skulls should be the unmistakable focal point.
- Keep the composition intimate and tense rather than building another nightclub.

**Focal element and motion**
- Two skulls almost touching; subtle drift/approach can suggest attraction and danger.
- Explore moves closer to the moment between them.

### 12 — IMPERSONATION / The Other Face
**World key:** `mirror`  
**Identity:** A broken mirror waits in a room that has no visible exit.

**Environment**
- Mirror labyrinth / sealed chamber with reflective, fractured surfaces.
- Cold silver/grey lighting with muted violet shadow.
- Use reflection and perspective to create unease; avoid a generic haunted house.

**Focal element and motion**
- Large broken mirror and a reflection that feels subtly wrong.
- Explore can reveal the mirror/reflection relationship through camera movement and controlled visual distortion.

### 13 — THE FINAL MESSAGE / The Cut
**World key:** `road`  
**Identity:** A deserted roadside is split open as if reality itself has been sliced apart.

**Environment**
- Empty roadside / desolate landscape with a strong horizon and a visible tear through reality.
- Cold blue-grey palette, dark ground and sharp dimensional slashes.
- Distinct from NIGHT WAVES: no giant synthwave sun or celebratory neon.

**Focal element and motion**
- Road and dimensional cut as the central visual.
- A slow camera move toward the rupture; subtle environmental distortion.

### 14 — THE SEVENTH EYE / The Watcher
**World key:** `eye`  
**Identity:** A colossal red eye opens in the dark. It has already noticed you.

**Environment**
- Cosmic / near-black void with minimal supporting geometry.
- Giant eye illuminated in deep red, with controlled iris and pupil detail.
- Keep the eye legible and unsettling; avoid filling the void with unrelated objects.

**Focal element and motion**
- Eye opening/closing or subtle pupil tracking if technically practical.
- Explore pushes toward the eye, making the viewer feel observed.

### 15 — LOST GRAVE / The Departure
**World key:** `grave`  
**Identity:** In a graveyard of leaning stones, the demons are walking away.

**Environment**
- Haunted cemetery with leaning grave markers, dead trees, low fog and layered depth.
- Desaturated stone and blue-grey moonlight.
- The scene should feel abandoned and mournful rather than like a monster arena.

**Focal element and motion**
- Departing shadowy figures/demons moving away into the fog.
- Explore follows or approaches the path they leave behind.

### 16 — ERA / The Fall
**World key:** `abyss`  
**Identity:** The Abyss opens beneath you. Far above, a crucifix still shines.

**Environment**
- Deep vertical abyss / falling space, with a small but unmistakable illuminated crucifix high above.
- Almost-black depth, restrained warm-white light and subtle stone/void structure.
- Communicate vertical distance and falling, not simply a dark room.

**Focal element and motion**
- Cross remains a fixed point while the environment suggests descent.
- Explore may use camera movement to intensify the sense of falling while keeping navigation comfortable.

### 17 — RAY OF HOPE / The Light
**World key:** `hope`  
**Identity:** A single ray breaks through the darkness and reveals a waiting figure.

**Environment**
- Dawn landscape with rolling hills, waterline and warm horizon.
- Warm ivory/gold light emerging from a dark foreground.
- A restrained, quiet visual counterpoint to the heavier worlds.

**Focal element and motion**
- Waiting figure revealed by the beam of light.
- Slow dawn-like illumination and subtle floating particles.

### 18 — TOWER OF POWER / Above the City
**World key:** `tower`  
**Identity:** A cathedral rises into a violent sky. A lone figure stands above the storm.

**Environment**
- Futuristic skyline / monumental cathedral rooftop above the city.
- Cold blue-white storm lighting, tall architecture and visible city depth.
- Keep the silhouette of the tower and lone figure clear against the sky.

**Focal element and motion**
- Lone figure standing above the storm.
- Lightning, subtle atmospheric movement and a controlled camera reveal.

---

## Technical acceptance checklist

A world is not considered complete merely because it opens.

- [ ] Its environment has a distinctive silhouette and composition.
- [ ] Its palette, lighting and atmosphere match its brief.
- [ ] Its focal character/object is recognisable at the initial camera distance.
- [ ] Any required character is a proper model/rig, not placeholder primitive geometry.
- [ ] Idle and Explore animations are purposeful and do not visibly break.
- [ ] Enter, Explore, details panel, Back to World, Close and Escape work.
- [ ] Tracklist and Spotify data come from the existing release card; no invented track data.
- [ ] The local fallback works when external assets are blocked or fail.
- [ ] Desktop profile retains the full intended cinematic look.
- [ ] Mobile profile preserves the same visual identity and core animation while reducing GPU cost.
- [ ] No console errors, broken controls, or unintended page-scroll lock remain after exit.
- [ ] Automated browser checks pass at desktop and mobile viewports.
- [ ] Physical-device testing is recorded separately from automated viewport testing.
- [ ] Asset licence and attribution obligations are recorded before shipping.

## Delivery order

1. Finalise the shared world framework and separate desktop/mobile quality profiles.
2. Replace the INTOXICATION procedural Succubus with a suitable rigged character and validate the full throne reveal.
3. Upgrade the other worlds in priority order, one world at a time, using the acceptance checklist.
4. Re-run catalogue, Spotify, Download Vault, desktop, mobile, and failure-fallback checks before merging.

## Open items to confirm during implementation

- Exact original prompt wording for each world may differ from this consolidated production brief; this document records the current repository descriptions and agreed creative direction.
- Some focal characters (for example, the two LOST LOVERS figures, the LOST GRAVE demons, and the waiting RAY OF HOPE figure) need final model/animation choices.
- Any additional character, camera, or interaction detail not explicitly stated above must be checked against the original creative direction before it is treated as mandatory.

# ALT WORLD — Shared 2D Scene Framework
Version 1.0 · 2 December 2026

## Objective
Create one lightweight scene runtime for the 17 portal worlds while allowing each world to retain its own art direction, focal subject, lighting and interaction sequence. The shared controller is now used by the homepage preview, with a growing set of dedicated world adapters.

## Runtime boundaries
- Keep the existing portal navigation, release catalogue, Download Vault and Supabase flow unchanged.
- Mount a scene only inside its own world/preview container; do not take over the whole document.
- Keep scene presentation separate from portal controls, titles and accessibility text.
- Use 2D Canvas for procedural atmosphere and/or layered SVG/DOM for authored characters. Do not force every world into one rendering technique.
- Each world supplies configuration and lifecycle hooks; shared code owns sizing, timing, visibility, reduced motion and cleanup.

## Proposed scene contract
Each scene adapter should expose:
- `mount(container, options)`: create its own DOM/canvas/layers and return a controller.
- `resize(width, height, pixelRatio)`: update backing resolution and safe-area composition.
- `play()`: resume from the current stable state without creating duplicate loops.
- `pause()`: stop scheduling frames while preserving state.
- `explore()`: start the world-specific Explore transition; repeated activation must be safely ignored or deliberately replayed.
- `reset()`: return to the exact initial state.
- `destroy()`: remove listeners, observers, animation frames and generated nodes.

The controller should expose a small state model: `idle`, `playing`, `exploring`, `paused`, `destroyed`. Invalid transitions must be harmless.

## Shared lifecycle rules
1. Observe the scene container with ResizeObserver; use a window resize fallback where needed.
2. Pause animation while the document is hidden or the scene is outside the active world.
3. Resume without duplicate requestAnimationFrame loops.
4. Respect `prefers-reduced-motion`: render a meaningful static composition and avoid autoplay transitions.
5. Clamp device pixel ratio to a tested ceiling so high-density phones do not allocate excessive canvas memory.
6. Cancel pending animation frames and disconnect observers/listeners in `destroy()`.
7. Use elapsed-time deltas rather than assuming a fixed frame rate.
8. Avoid layout reads/writes on every animation frame; measure on mount/resize only.
9. Keep pointer/touch interactions optional; all meaningful actions must also be keyboard accessible through portal controls.
10. Never use rapid flashing or uncontrolled full-screen strobing.

## Layer order
Recommended visual stacking, back to front:
1. Base background / gradient.
2. Distant architecture, silhouettes or horizon.
3. Atmosphere: haze, dust, rain, embers, distant eyes.
4. Midground props and world symbols.
5. Main character or focal subject.
6. Foreground particles and restrained occlusion.
7. Portal UI controls and accessible text (outside the scene renderer).

The scene renderer must not draw over the portal's buttons, focus outlines or text.

## Responsive composition
- Use normalized scene coordinates (0–1) for authored placement.
- Define a central mobile-safe region for faces, symbols and essential action.
- Allow decorative environment elements to crop; never crop the primary subject or the meaning-bearing symbol.
- Prefer 16:9 composition on desktop with a deliberate portrait crop for phones.
- Test at 320, 360, 390, 768, 1024 and 1440 CSS pixels.
- Recompute canvas backing dimensions on container resize, not only on window resize.

## Performance budgets (initial targets)
These are engineering targets to validate, not measured current results:
- Aim for 60 fps on a recent mid-range phone; maintain graceful degradation on weaker devices.
- Keep the active scene to one animation loop.
- Avoid unbounded particle/object creation; use bounded pools or deterministic procedural placement.
- Keep canvas resolution within a device-pixel-ratio cap (initial proposal: 1.5 on mobile, 2 on desktop).
- Stop all frame scheduling when the scene is static, hidden, reduced-motion or destroyed.
- Prefer CSS/SVG transforms and opacity for simple layered motion; reserve canvas for dense procedural fields.

## World configuration shape
A world configuration should contain only presentation data:
- stable world id and accessible scene description;
- scene adapter name;
- palette and lighting tokens;
- focal subject / asset references;
- initial state and Explore transition identifier;
- responsive safe-area settings;
- reduced-motion static-state description.

Do not put secrets, signed URLs, Supabase credentials or vault logic in scene configuration.

## Interaction sequence rules
- Entering a world mounts it and presents the initial state.
- The initial state may contain a restrained idle loop, unless reduced motion is enabled.
- Explore triggers one clear primary beat; it must not reset unrelated concurrent timelines.
- Replay is explicit and resets only the intended beat.
- Reset returns all scene timelines to deterministic initial values.
- Leaving a world pauses or destroys it according to memory/performance needs.

## World-specific implementation order
1. ECHOLUMEN: prove multiple independent timelines (eye awakening and crimson tears), replay, reset, hidden-tab pause and resize.
2. INTOXICATION: prove layered character scene, green club lighting and safe portrait crop; keep the separate adult character non-explicit and horn-free.
3. Licht n SCHATTEN: prove blue-fire environmental layers around the unchanged protagonist.
4. Impersonation: prove mirrored duplicate layers and controlled fracture transition.
5. Remaining worlds: migrate only after the shared lifecycle and responsive contracts pass.

## QA gate before production integration
- [ ] Controller mount/play/pause/explore/reset/destroy contract implemented.
- [ ] No duplicate animation loops after repeated pause/resume.
- [ ] No listeners, observers or animation frames remain after destroy.
- [ ] Container resize works without page reload.
- [ ] Reduced-motion static state is meaningful and complete.
- [ ] Keyboard operation and visible focus remain in portal UI.
- [ ] All six target widths reviewed.
- [ ] Low-end device performance checked; targets recorded with actual measurements.
- [ ] Existing navigation, release catalogue and Download Vault regression-tested.
- [ ] Live-site deployment occurs only after explicit approval.

## Current implementation status

- The shared lifecycle controller is implemented in `scripts/scene-runtime.mjs`.
- The main homepage preview in `index.html` now delegates its animation lifecycle to the shared controller.
- ECHOLUMEN has a dedicated world adapter in `scripts/worlds/echolumen.mjs`, with separate eye-awakening and crimson-tear timelines.
- The ECHOLUMEN adapter layers the existing protagonist walk-cycle SVG study over the procedural eye field. This is still concept artwork, not final production character animation.
- INTOXICATION has a dedicated layered-SVG adapter and standalone concept study at `scripts/worlds/intoxication.mjs` and `artwork/intoxication-world-study.html`. It is integrated into the homepage as its own album world; production character art still requires approval.
- Dedicated homepage adapters are now integrated for Licht n SCHATTEN (blue-fire alley), Vocals Realms (crimson spiral), In Darkness (blackfire environment), Closed Dreams (still glitched husk), Lost Lovers (shadow approach) Fractured Memory (holy cross glitch) Night Waves (synthwave highway drive into a blazing sun), Moth To A Flame (the protagonist's burning gaze) the INTOXICATION single (crimson/emerald kissing-skull glitch) Impersonation (mirror desynchronization and fracture reveal) Final Message (one decisive dimensional slash), ERA (Abyss descent with silver crucifix illumination) Lost Grave (moonlit cemetery with retreating demons), Ray Of Hope (separate figure in radiant holy light) and Tower Of Power (cathedral sentinel beneath a monumental cross and storm lightning). Each is scoped to its catalogue selection, supports Explore/reset and pause/resume, and switches to a static protagonist asset or composition under reduced motion.
- INTOXICATION is integrated into the homepage as a separate layered-SVG adult character scene, using `scripts/worlds/intoxication.mjs`; the standalone concept study remains available at `artwork/intoxication-world-study.html`. Production character art still requires approval.
- All 17 homepage worlds now have dedicated scene adapters, including the separate adult fictional INTOXICATION album scene and the final three single worlds: Lost Grave, Ray Of Hope and Tower Of Power.
- Node lifecycle tests pass, including duplicate-loop prevention, hidden-tab pause/resume, resize fallback, reduced-motion changes, cleanup and Explore replay.
- Earlier Playwright browser smoke tests passed for all 17 world selections, the 30-track ECHOLUMEN listing, Download Vault presence, six viewport widths (320, 360, 390, 768, 1024 and 1440), protagonist safe-area/world-scoping, keyboard Enter/Explore controls and reduced-motion mode. The current browser smoke suite checks visibility and Explore behavior for all 16 dedicated special-scene adapters, validates accessible SVG artwork and external SVG asset responses, captures a preview for every world, and verifies reduced-motion behavior across all 16 special scenes. The INTOXICATION study also passes six-width overflow, pose reset and keyboard-focus checks.
- The work is on feature branch `feat/alt-world-protagonist-character-bible` in draft PR #11. It is not deployed to the live site. Live deployment remains gated on review and explicit approval.

## QA gate status

- [x] Controller play/pause/explore/reset/destroy lifecycle implemented.
- [x] Duplicate animation loops prevented by controller scheduling and covered by tests.
- [x] Observers, listeners and pending animation frames cleaned up on destroy.
- [x] Container resize and window-resize fallback covered by tests.
- [x] Reduced-motion static presentation and live preference changes covered by tests.
- [x] Keyboard Enter/Explore operation and visible focus reviewed for portal controls and the INTOXICATION study. (Other world-specific controls remain subject to their adapter migrations.)
- [x] All six target widths (320, 360, 390, 768, 1024 and 1440) reviewed in automated browser checks.
- [ ] Low-end device performance measured and recorded.
- [x] Existing navigation, all 17 release selections, track listing and Download Vault regression-tested in browser smoke tests.
- [x] Live-site deployment remains gated on explicit approval.

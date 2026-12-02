# ECHOLUMEN — Scene Adapter Implementation

Status: integrated on feature branch; not deployed to the live website.

## Files

- `scripts/scene-runtime.mjs`: shared lifecycle controller.
- `scripts/worlds/echolumen.mjs`: ECHOLUMEN-specific canvas scene adapter.
- `index.html`: homepage preview integration and world selection controls.
- `artwork/protagonist-walk-cycle.svg`: current protagonist walking-cycle concept artwork.
- `tests/scene-runtime.test.mjs`: controller lifecycle regression tests.
- `tests/browser-smoke.mjs`: desktop/mobile portal regression tests.

## Scene composition

The ECHOLUMEN scene uses a crimson-black radial environment and a deterministic field of 190 eye placements. Each eye has its own scale and opening delay to create depth without allocating an unbounded number of objects.

The hooded protagonist is layered above the canvas as an SVG image. This keeps the character artwork separate from the procedural eye field and allows the existing SVG animation and reduced-motion rules to run natively in the browser.

The character layer is only visible while ECHOLUMEN is selected. The browser smoke test checks that it is hidden for the other 16 releases.

## Independent timelines

1. Enter World starts the eye-awakening sequence.
2. Explore starts the crimson-tear sequence without resetting eye progress.
3. Resetting or selecting another world clears the ECHOLUMEN timelines.
4. Reduced-motion mode displays a complete static eye composition and does not autoplay the scene.
5. Hidden tabs pause the shared scheduler; returning to the page resumes without duplicate animation loops.

The eye field is a procedural visual illusion of a much larger abyss. It is not literally millions of separately rendered eye objects.

## Shared controller integration

The shared controller owns requestAnimationFrame scheduling, container measurement, device-pixel-ratio clamping, hidden-document pause/resume, reduced-motion changes and cleanup. The ECHOLUMEN adapter owns only its scene-specific art and timeline state.

The other 16 world previews still use the existing renderer dispatch. They will receive dedicated adapters in later implementation passes.

## Verification

Latest verified browser smoke run: [GitHub Actions run](https://github.com/DEL-kun-0802/el-records-website/actions/runs/46882939089)

The run passed:
- 17 release cards and selection states.
- ECHOLUMEN protagonist image load and world scoping.
- Enter World and Explore interactions.
- 30-track ECHOLUMEN listing.
- Download Vault presence and optional marketing consent default.
- Responsive checks at 320, 360, 390, 768, 1024 and 1440 CSS pixels, including no horizontal overflow and protagonist safe-area containment.
- Keyboard Enter/Explore controls and visible focus indicators.
- INTOXICATION isolated study pose reset, six-width overflow and keyboard focus.
- Reduced-motion mode.

The shared lifecycle unit suite also passed on the same tested revision.

## Known production gaps

- The protagonist SVG remains a vector motion study, not a final hand-drawn layered character rig.
- The 190-eye field is procedural; final art direction may require authored foreground and background eye layers.
- Six-width responsive review and low-end physical-device performance measurements remain outstanding.
- The other worlds have not yet been migrated to dedicated adapters.
- No changes from this feature branch are live until the pull request is reviewed, approved and deployed.

# ALT WORLD Portal Animation — QA and Release Gate

This checklist governs the transition from the current visual studies to production portal animation. It is intentionally strict: a scene is not complete merely because it looks correct in one desktop screenshot.

## 1. Character continuity

- [ ] The same approved face, skin tone, beard, hood silhouette and body proportions appear in every world using the protagonist.
- [ ] The silver crucifix is a physical pendant on a chain; it does not float, detach or change design between scenes.
- [ ] Coat length, oxblood lining, gloves, boots, belts and hardware remain consistent.
- [ ] Scene lighting may change the apparent color, but must not redesign the character.
- [ ] Any intentional alternate form is documented as a story-driven transformation, not an accidental asset mismatch.

## 2. Animation quality

- [ ] Walk cycle includes contact, down, passing and up poses for both sides.
- [ ] Feet remain planted during contact; no visible skating or sudden scale changes.
- [ ] Weight transfer reads through hips, shoulders and torso.
- [ ] Arms counter-swing naturally; hands do not clip through coat panels.
- [ ] Coat tails lag behind body movement and settle without jitter.
- [ ] Pendant motion is subtle, follows the chest and never clips through the torso.
- [ ] Idle loop has no visible pop at the loop seam.
- [ ] Scene transitions have a clear start, peak and resolved state.
- [ ] Explore action is repeatable and does not accidentally restart unrelated animation clocks.

## 3. Interaction and story beats

- [ ] World preview is understandable before entering.
- [ ] Enter World and Explore are distinct actions with distinct outcomes.
- [ ] Every interactive scene has a reset/replay path during development.
- [ ] Pointer, touch and keyboard input trigger equivalent story beats.
- [ ] Repeated taps/clicks cannot create duplicated animation loops or stacked event handlers.
- [ ] Scene exits and world changes clean up animation frames, observers and event listeners.
- [ ] The scene does not trap focus or block normal browser navigation.

## 4. Responsive checks

Test at minimum:
- [ ] Small mobile: 320 × 568 CSS px.
- [ ] Typical mobile: 390 × 844 CSS px.
- [ ] Large mobile: 430 × 932 CSS px.
- [ ] Tablet portrait: 768 × 1024 CSS px.
- [ ] Desktop: 1366 × 768 CSS px.
- [ ] Wide desktop: 1920 × 1080 CSS px.

For every size:
- [ ] Character remains inside the safe area and is not cropped unintentionally.
- [ ] Text and controls remain readable and tappable.
- [ ] No horizontal overflow or accidental page scroll.
- [ ] The focal point and important animation action remain visible.
- [ ] Portrait and landscape orientations both remain usable.

## 5. Accessibility and comfort

- [ ] `prefers-reduced-motion: reduce` presents a coherent static or low-motion state.
- [ ] Essential story information is not communicated by motion or color alone.
- [ ] Controls have accessible names, visible focus and logical keyboard order.
- [ ] Contrast remains sufficient over moving backgrounds.
- [ ] No rapid full-screen flashing or high-frequency strobing.
- [ ] Audio, if introduced later, is not forced to autoplay.

## 6. Performance and resilience

- [ ] Animation uses one controlled frame loop per active scene, not one loop per object.
- [ ] Frame loops stop when the scene is hidden, exited or settled.
- [ ] Resize and orientation changes redraw without accumulating stale canvases.
- [ ] Heavy visual effects scale down on lower-powered mobile devices.
- [ ] The scene remains usable when an optional image, font or model fails to load.
- [ ] No console errors, unhandled promise rejections or failed local asset requests.
- [ ] No production secrets, private keys or service-role credentials are present in client code.

## 7. Release evidence

The scenes are integrated on the feature branch but are not deployed to the live portal. Before production release, attach:
- [ ] Desktop recording showing entry, idle, Explore and exit.
- [ ] Mobile recording showing the same path.
- [ ] Reduced-motion verification.
- [ ] Keyboard-only interaction verification.
- [ ] Browser console/network check.
- [ ] Screenshot of the scene at the agreed reference viewport.
- [ ] Explicit approval of the final character artwork and scene composition.

## 8. ECHOLUMEN-specific acceptance

- [ ] The protagonist is visibly walking through the Abyss before the eye field completes its awakening.
- [ ] Eyes open progressively around the character, with depth and stagger rather than a single simultaneous pop.
- [ ] Explore adds crimson tears to the awakened eye field without resetting the eye reveal.
- [ ] Replay awakening restarts the eye reveal deterministically.
- [ ] Reset restores the initial scene and does not leave residual blood trails.
- [ ] The eye density creates the intended “millions of eyes” impression without requiring millions of DOM or canvas objects.
- [ ] Reduced-motion mode presents the completed composition without forced movement.

## Current status

The feature branch contains the complete 17-world 2D scene implementation and automated regression coverage. The browser smoke suite has passed all 17 world selections, mobile layout and interactions, reduced-motion checks across the 16 special adapters, accessible scene-image checks, external SVG asset checks, the INTOXICATION study interactions and a 4× CPU-throttled mobile pass. The Node suite has passed all 59 tests. These automated results do not replace final art-direction approval, keyboard-only review across every scene, or performance measurements on physical low-end devices. The live portal remains unchanged until review and explicit release approval.

# INTOXICATION — Cinematic World Interaction Brief

## Purpose
Record the visual and interaction direction for the INTOXICATION album world, from its concept study through feature-branch integration and production approval.

## Core scene
- A clearly adult, fictional Asian succubus sits in a dim, eerie green club environment.
- No horns. Her silhouette, styling and expression should feel confident, mysterious and deliberately composed.
- Wardrobe is daring high fashion: a fitted black-and-emerald corset gown, off-shoulder neckline, exposed shoulders and legs, and sheer mesh accents limited to outer shoulders and side panels. The bust, torso lining and intimate areas remain opaque and fully covered. Avoid nudity, exposed genitalia or sexual activity.
- The club is atmospheric rather than crowded: restrained green practical lights, soft haze, deep shadows, reflective floor accents and distant abstract silhouettes.
- Keep the character as the focal point; avoid clutter and avoid making the scene resemble a generic nightclub stock image.

## Interaction beats
1. **Initial state:** seated pose, relaxed confidence, subtle breathing and a slow lighting pulse.
2. **Hover/focus:** the environment responds with a restrained green light ripple; do not trigger major character movement.
3. **Explore the World:** transition to a second confident seated pose, then reveal her predatory nature: emerald eyes ignite, her smile sharpens, and supernatural shadow tendrils unfold behind the throne, emerald beams converge on the focal point, and luminous rings awaken beneath the throne. The room itself appears to answer her. The audience realizes the seductive invitation was a trap. Keep the beat atmospheric and non-explicit; no sexual-action animation.
4. **Return/reset:** restore the initial composition without a hard flash or layout jump.

## Character continuity
- Costume material treatment: use translucent black mesh only over outer shoulder and side-panel areas; retain opaque lining across the bust, torso and all intimate areas. Mesh is a fashion texture, not see-through nudity.
- This is a separate character design, not the ALT WORLD hooded protagonist.
- No horns, no forced resemblance to the protagonist, and no identity crossover.
- Keep adult facial proportions and a mature, self-possessed expression.
- Hair direction: long, straight, glossy black hair with a clean centre part and controlled face-framing strands. Facial styling may use broad editorial glamour cues—soft oval proportions, refined brows, almond-shaped eyes and polished makeup—without reproducing any real person’s identifiable likeness.
- Establish a character sheet before animating: front, three-quarter, profile, costume details and neutral seated pose.

## Camera and composition
- Compose for 16:9 desktop and crop safely to narrow mobile portrait view.
- Keep the face and essential silhouette inside the central safe area.
- Use a locked camera; any push-in should be subtle and must not crop the character on mobile.
- Preserve text and interaction controls in a separate UI layer with visible focus states.

## Motion and performance
- Prefer layered 2D artwork with small, deliberate loops: breathing, hair movement, fabric response, light flicker and haze drift.
- Avoid continuous full-body motion when the scene is idle.
- Pause animation when the document is hidden; resume without duplicating animation loops.
- Support prefers-reduced-motion with a composed static frame.
- Keep effects lightweight and responsive; do not use large video backgrounds as a prerequisite.

## Production acceptance gate
- [ ] Adult character design approved and clearly distinct from the hooded protagonist.
- [ ] No horns; sheer mesh stays limited to non-intimate panels and the costume remains opaque where required in every frame and crop.
- [ ] Initial and Explore poses are both reviewed at desktop and mobile sizes.
- [ ] No unintended cropping, visual clipping or overlap with controls.
- [ ] Keyboard focus and reduced-motion states work.
- [ ] Hidden-tab pause/resume does not create duplicate loops.
- [ ] Scene tested on small phone, standard phone, tablet and desktop widths.
- [ ] Final artwork and animation layers approved before production release.

## Current study status

An initial character-sheet vector study now accompanies the isolated scene study:
- `artwork/intoxication-succubus-character-sheet.svg` — front, three-quarter, profile and face/costume detail views. It is a proportion and styling guide, not final production illustration.

A first isolated vector scene study now exists:
- `scripts/worlds/intoxication.mjs` — layered SVG adapter using the shared scene lifecycle.
- `artwork/intoxication-world-study.html` — standalone interactive preview with Explore and Reset controls.

The concept depicts a clearly adult fictional woman with long, straight, glossy black hair and a clean centre part, no horns, and a fitted black-and-emerald corset gown. The shoulders and legs are exposed; translucent mesh is restricted to outer shoulder and side panels, while the bust, torso lining and intimate areas remain opaque. The Explore beat changes her seated pose and gaze, then adds glowing emerald eyes, a predatory smile and shadow tendrils to reveal the succubus as a supernatural threat. Green practical lighting, layered art-deco wall architecture, haze, a crowned emerald throne, animated floor reflections and restrained light motes are separate visual layers. The throne crown carries a slow glow, and the wall architecture brightens subtly during Explore. The Explore reveal adds converging emerald light beams and a luminous floor-ring motif, so the club environment visibly responds to her rather than remaining a static backdrop. A subtle throne-arm posture shift and waist-chain highlight reinforce the transition without sexual-action animation.

This is still a concept study, not approved production character artwork. The front, three-quarter, profile and costume-detail views now exist as a preliminary vector sheet, but they are not yet approved production artwork; facial likeness, anatomy, costume tailoring and mobile-safe crops still require review. The scene is integrated into the homepage on the feature branch as its own album world, separate from the INTOXICATION single; it is not deployed to the live portal. The automated browser suite verifies its reduced-motion state, six-width overflow, pose reset and keyboard focus. Production acceptance gates remain open until the final artwork and responsive crops are reviewed.

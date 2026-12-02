# EL Records — The Abyss Rises

The official EL Records portal concept: a responsive static website with a 17-world ALT WORLD catalogue, cinematic 2D scene adapters, release navigation and the existing vault/navigation flows.

## Run locally

Requires Node.js 20+ and Python 3.

```bash
python3 -m http.server 4173
```

Open http://localhost:4173.

## Project checks

```bash
npm run check
npm test
```

- `npm run check` syntax-checks the shared scene runtime and every world adapter.
- `npm test` runs the Node unit, lifecycle and art-direction regression tests, including the cross-world SVG ID uniqueness check.

## Browser QA

In a second terminal, with the local server running:

```bash
npm install --no-save playwright
npx playwright install chromium
npm run test:browser
```

The browser suite exercises the complete 17-world catalogue, Enter/Explore interactions, mobile layout, reduced-motion behavior, the INTOXICATION concept study and a 4× CPU-throttled mobile interaction pass. The GitHub Actions workflow additionally validates the generated Succubus GLB and uploads temporary visual QA previews.

## Scene architecture

- `scripts/scene-runtime.mjs` — shared lifecycle/controller utilities.
- `scripts/worlds/*.mjs` — the 17 dedicated world adapters.
- `tests/*.test.mjs` — scene, lifecycle and artwork regression tests.
- `docs/ALT_WORLD_SHARED_2D_SCENE_FRAMEWORK.md` — implementation notes, responsive rules and known production limits.
- `docs/ALT_WORLD_PROTAGONIST_CHARACTER_BIBLE.md` — protagonist continuity reference.

The scenes are lightweight 2D SVG/CSS/DOM implementations. They are not a substitute for final hand-drawn production animation, a fully rigged 3D character, or measured real-device frame-rate certification.

## Publish / release checklist

- Review the visual previews and approve final character/art direction.
- Test the live portal and existing Download Vault/Supabase flows in the target deployment environment.
- Confirm official album/streaming links, release metadata, social links and legal imprint details.
- Confirm distribution/download rights for every downloadable asset.
- Measure performance on representative physical Android and iOS devices.
- Merge the reviewed feature branch and deploy only after explicit release approval.

No bundler or compilation step is required.
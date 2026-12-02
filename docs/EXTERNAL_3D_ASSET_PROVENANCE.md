# External 3D Asset Provenance Register

This register records externally hosted 3D assets referenced by `worlds.js`. The source pages and licences below were checked on 2 December 2026. The listings identify these assets as CC0 1.0 Universal. This is a licence/source audit; it is not a visual inspection of every model in the running website.

## Current references found in worlds.js

| CDN asset | Listed asset / source page | Current use in worlds.js | Licence and technical notes |
|---|---|---|---|
| `23058/v1/model.glb` | [Cathedral Nave and Crypt — Vampire Crypt and Gothic Cathedral](https://3dassets.dev/assets/vampire-crypt-and-gothic-cathedral-cathe-1cf3c5bb-starter-scene) | Configured for the Emerald Throne world, but the current authored throne scene bypasses this external environment load | CC0 1.0 Universal. Static cathedral/crypt starter scene; no animation. |
| `23059/v1/model.glb` | [West Door Graveyard — Vampire Crypt and Gothic Cathedral](https://3dassets.dev/assets/vampire-crypt-and-gothic-cathedral-west-door-graveyard-3f6fdbc1) | Graveyard environment | CC0 1.0 Universal. Static graveyard layout; no animation. |
| `34142/v1/model.glb` | [Nightclub and DJ Booth](https://3dassets.dev/packs/nightclub-and-dj-booth) | Soul City environment | CC0 1.0 Universal. Starter scene from a 56-model nightclub/DJ pack. |
| `29075/v1/model.glb` | [Pixel Modern City Street](https://3dassets.dev/packs/pixel-modern-city-street) | Closed Dreams environment path | CC0 1.0 Universal. Starter scene from a 91-model pixel-art city-street pack. Confirm visual style is intentional for the Closed Dreams world. |
| `32487/v1/model.glb` | [City car — Car Park and Road Vehicle Fleet](https://3dassets.dev/assets/car-park-and-road-vehicle-fleet-city-car-033e3215) | Vehicle reference used by both The Final Message and Night Waves | CC0 1.0 Universal. This is a city-car model, not a complete road environment. It includes rigid animation clips for doors, bonnet, boot, steering and wheel roll. Reuse of the same vehicle is acceptable only if it suits both worlds; the surrounding authored environments must remain distinct. |
| `22970/v1/model.glb` | [Niche Statue — Vampire Crypt and Gothic Cathedral](https://3dassets.dev/assets/vampire-crypt-and-gothic-cathedral-niche-statue-2872cb80) | Shared hooded figure reference in Blue Flame, Red Flame, In Darkness, Moth to a Flame and Tower of Power | CC0 1.0 Universal. Static posed statue; explicitly has no rig or animation. It may serve as a decorative statue, but it is not a substitute for a living/animated character where the world concept calls for one. |

## Licence and production rules

- The referenced 3DAssets.dev listings state CC0 1.0 Universal, allowing commercial use, modification and redistribution without required attribution. Keep the source page and licence link recorded here for provenance.
- A shared asset is acceptable only when it genuinely fits each world. Reuse of code and technical rigs is encouraged; visual sameness between distinct releases is not.
- Static props and statues must not be described or presented as rigged, animated characters.
- Prefer storing approved, production-critical assets in the repository or a controlled asset bucket rather than relying entirely on third-party hotlinks. If hotlinks remain, provide a graceful local fallback.
- The generated Emerald Throne character has separate generator, recipe and licence documentation in `character-generation/README.md`. Its actual rendered appearance and throne alignment still require visual review before production.

## Audit scope

This is a source-code and licence-page audit, not a claim that every external model was downloaded, visually inspected or tested on a physical device. Re-audit this register whenever `worlds.js` adds, removes or changes external model references.

Licence: [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).

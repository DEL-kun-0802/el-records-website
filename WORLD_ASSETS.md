# EL Records — cinematic world assets

This document records the external 3D assets used by the release-world viewer, their sources, licensing notes, and remaining integration work.

## Environment and prop assets

The following 3DAssets.dev sources were identified as CC0 1.0 Universal on their source pages. CC0 permits use and modification without attribution; keeping this inventory is still useful for project provenance.

| World / role | Asset | Model |
|---|---|---|
| INTOXICATION, ERA, skulls, mirror, eye | Vampire Crypt and Gothic Cathedral | [GLB](https://cdn.3dassets.dev/assets/23058/v1/model.glb) |
| Licht n Schatten, In Darkness, Fractured Memory, Moth To A Flame, Ray Of Hope, Lost Lovers, Tower of Power | Cathedral Close | [GLB](https://cdn.3dassets.dev/assets/32798/v1/model.glb) |
| Lost Grave | West Door Graveyard | [GLB](https://cdn.3dassets.dev/assets/23059/v1/model.glb) |
| Soul City | Nightclub and DJ Booth | [GLB](https://cdn.3dassets.dev/assets/34142/v1/model.glb) |
| Closed Dreams | Pixel Modern City Street | [GLB](https://cdn.3dassets.dev/assets/29075/v1/model.glb) |
| Night Waves, Final Message | City car | [GLB](https://cdn.3dassets.dev/assets/32487/v1/model.glb) |
| Hooded figure prop | Niche Statue | [GLB](https://cdn.3dassets.dev/assets/22970/v1/model.glb) |

### Source pages

- [Vampire Crypt and Gothic Cathedral](https://3dassets.dev/packs/vampire-crypt-and-gothic-cathedral)
- [West Door Graveyard](https://3dassets.dev/assets/vampire-crypt-and-gothic-cathedral-west-door-graveyard-3f6fdbc1)
- [Nightclub and DJ Booth](https://3dassets.dev/packs/nightclub-and-dj-booth)
- [Cathedral Close](https://3dassets.dev/assets/fantasy-mmo-city-and-townsfolk-cathedral-close-13f1136b)
- [Pixel Modern City Street](https://3dassets.dev/packs/pixel-modern-city-street)
- [City car](https://3dassets.dev/assets/car-park-and-road-vehicle-fleet-city-car-033e3215)
- [Niche Statue](https://3dassets.dev/assets/vampire-crypt-and-gothic-cathedral-niche-statue-2872cb80)

## INTOXICATION character — approved, integration pending

- **Model:** [Alina Ip, realistic Asian woman (Animated)](https://sketchfab.com/3d-models/alina-ip-realistic-asian-woman-animated-600d4d4aa71c4181b2567a3605ce8c57)
- **Creator:** Jungle Jim
- **Licence:** Creative Commons Attribution 4.0 (CC BY 4.0), as identified on the model page.
- **Required credit:** “Alina Ip, realistic Asian woman (Animated)” by Jungle Jim, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The user approved this model and its attribution. The throne room is prepared, but the model file has **not** been downloaded or integrated. Do not replace it with a primitive human-shaped placeholder. Once an authorized model archive is obtained, optimize it and place the resulting GLB at `assets/worlds/alina-ip.glb`, then test its scale, rig, animation, materials, and seated pose. Add the creator credit to the live site's credits area only after integration.

Sketchfab's official download process requires an authenticated account and an authorized download. No direct model-file URL has been assumed or fabricated.

## Implementation

- Three.js 0.170.0 and GLTFLoader.
- An import map in `index.html` maps the add-on's bare `three` module dependency to the matching Three.js build.
- Environment models are loaded lazily when a visitor enters a release world.
- The 18 catalogue releases each have a release-world entry mapping.
- Existing cover art, catalogue search and filters, Spotify embeds/links, artist information, download vault, Turnstile check, and Supabase vault endpoint remain in place.
- The ECHOLUMEN announcement has been held back from the website until after its release, as requested.
- The live `main` branch has not been changed. All work remains on `cinematic-world-revamp`.

## QA status and limitations

- Inline page JavaScript and `worlds.js` pass static syntax checks.
- All 18 current catalogue cards are matched by the release-world entry mapping.
- The vault's existing `script.js` is unchanged.
- No browser-based rendering test has been completed. The external GLB URLs, CORS behavior, model scale/orientation, scene composition, and mobile GPU performance still need visual testing before merge.
- Several release worlds currently reuse a small number of environment models. Their lighting, props, camera paths, and scene-specific objects are differentiated in code, but they are not yet 18 individually authored, fully bespoke 3D environments.

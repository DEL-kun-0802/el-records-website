# EL Records — cinematic world assets

This document records the external 3D assets used by the release-world viewer, their sources, licensing notes, and remaining integration work.

## Environment and prop assets

The following 3DAssets.dev sources were identified as CC0 1.0 Universal on their source pages. CC0 permits use and modification without attribution; keeping this inventory is still useful for project provenance.

| World / role | Asset | Model |
|---|---|---|
| INTOXICATION | Vampire Crypt and Gothic Cathedral (only this release) | [GLB](https://cdn.3dassets.dev/assets/23058/v1/model.glb) |
| Lost Grave | West Door Graveyard | [GLB](https://cdn.3dassets.dev/assets/23059/v1/model.glb) |
| Soul City | Nightclub and DJ Booth | [GLB](https://cdn.3dassets.dev/assets/34142/v1/model.glb) |
| Closed Dreams | Pixel Modern City Street | [GLB](https://cdn.3dassets.dev/assets/29075/v1/model.glb) |
| Night Waves, Final Message | City car / road prop | [GLB](https://cdn.3dassets.dev/assets/32487/v1/model.glb) |

Other worlds use release-specific, procedural Three.js environments rather than reusing the Cathedral Close asset.

### Source pages

- [Vampire Crypt and Gothic Cathedral](https://3dassets.dev/packs/vampire-crypt-and-gothic-cathedral)
- [West Door Graveyard](https://3dassets.dev/assets/vampire-crypt-and-gothic-cathedral-west-door-graveyard-3f6fdbc1)
- [Nightclub and DJ Booth](https://3dassets.dev/packs/nightclub-and-dj-booth)
- [Cathedral Close](https://3dassets.dev/assets/fantasy-mmo-city-and-townsfolk-cathedral-close-13f1136b)
- [Pixel Modern City Street](https://3dassets.dev/packs/pixel-modern-city-street)
- [City car](https://3dassets.dev/assets/car-park-and-road-vehicle-fleet-city-car-033e3215)
- [Niche Statue](https://3dassets.dev/assets/vampire-crypt-and-gothic-cathedral-niche-statue-2872cb80)

## Original INTOXICATION throne character

- A custom procedural 3D character is now built directly in Three.js; no external character download is required.
- Design: adult woman with stylized elegant facial proportions, long dark hair, glowing emerald eyes, a black-and-jade gothic outfit, gold accents, and a confident seated pose with legs apart in a non-explicit presentation.
- Procedural animation: subtle breathing, a staged head turn toward the viewer, eye contact, a gradual restrained smile, hair sway, and periodic eye blinks. The camera frames the throne and makes a slow approach.
- This is a geometry-built stylized character, not a photorealistic sculpt or motion-capture rig. Browser rendering, proportions, lighting, and mobile performance still require visual QA.

## Unused alternative character asset (not integrated)

- **Model:** [1930s Shanghai Lady Animated 3D Model](https://aizity.com/assets/free-3d-model-download/1930s-shanghai-lady-animated-3d-model)
- **Original creator:** aribb (Sketchfab)
- **Original model:** “Shang Hai Style Lady in glasses”
- **Licence:** Creative Commons Attribution 4.0 (CC BY 4.0), as shown on the AiZity asset page.
- **Required credit:** “Shang Hai Style Lady in glasses” by aribb, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Available formats:** GLB, FBX, OBJ, Blender, USDZ. AiZity lists the embedded-texture GLB at about 46 MB.

The model is rigged and animated and is described as a seated woman in a thoughtful pose. This candidate was not downloaded or integrated. The custom procedural throne character described above is the active implementation. Keep this entry only as provenance for an explored alternative; no creator credit is required on the website unless the model is later adopted.

Source: [AiZity model listing](https://aizity.com/assets/free-3d-model-download/1930s-shanghai-lady-animated-3d-model). AiZity's terms state that the asset remains under the original creator's licence; do not redistribute the raw model as a standalone file.

## Implementation

- Three.js 0.170.0 and GLTFLoader.
- An import map in `index.html` maps the add-on's bare `three` module dependency to the matching Three.js build.
- Environment models are loaded lazily when a visitor enters a release world.
- Hybrid asset policy: imported environments are limited to INTOXICATION, Lost Grave, Soul City, Closed Dreams, Night Waves and Final Message where the source model fits the scene. The remaining worlds use separately authored Three.js environments (ice wilderness, theatre stage, burning forest, rose garden, memory archive, storm mountain, abyss, dawn landscape and modern skyline).
- Scene-specific story elements are attached independently of external model loading, so they remain visible whether the environment asset loads or the fallback scene is used.
- The INTOXICATION throne and SEVENTH EYE use slow cinematic camera push-ins; MOTH TO A FLAME has intermittent lightning illumination.
- INTOXICATION's entrance now includes a staged hand/beckoning gesture, emerald spotlights that brighten as the reveal unfolds, moving green floor mist, breathing, head turn, eye contact, a restrained smile, hair sway, and blinking.
- Additional story motion includes drifting/fracturing memory shards, rotating club and abyss rings, pulsing synth and dimensional-cut elements, a moving road vehicle, floating skulls, drifting lover's halo, a pulsing ray of hope, rotating tower arcs, and shadow figures walking away through Lost Grave.
- The 18 catalogue releases each have a release-world entry mapping.
- Existing cover art, catalogue search and filters, Spotify embeds/links, artist information, download vault, Turnstile check, and Supabase vault endpoint remain in place.
- The ECHOLUMEN announcement has been held back from the website until after its release, as requested.
- The live `main` branch has not been changed. All work remains on `cinematic-world-revamp`.

## QA status and limitations

- Executable inline page JavaScript and `worlds.js` pass static syntax checks; the import map is correctly treated as configuration data rather than executable JavaScript.
- All 18 current catalogue cards are matched by the release-world entry mapping.
- The vault's existing `script.js` is unchanged.
- Static syntax checks have been run after the latest world animation changes. No browser-based rendering test has been completed. The external GLB URLs, CORS behavior, model scale/orientation, scene composition, character proportions, and mobile GPU performance still need visual testing before merge.
- The repeated Cathedral Close fallback has been removed from the non-gothic release worlds. Several releases still share small props or scene-building helpers, but their principal environments now have different silhouettes, materials, layouts and spatial identities.
- The worlds remain a hybrid: selected CC0 GLB environments plus custom procedural scenes. Visual inspection on desktop and mobile is still required to tune imported model scale, framing, lighting and performance.

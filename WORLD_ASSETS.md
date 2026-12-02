# EL Records — cinematic world assets

The cinematic release viewer uses Three.js and loads individual GLB scenes only when a visitor enters a release. The current sources below are free assets published under CC0 1.0 Universal; the source pages confirm the licence and provide the model descriptions.

| World / role | Asset | GLB |
|---|---|---|
| INTOXICATION, ERA, skulls, mirror, eye | Vampire Crypt and Gothic Cathedral starter scene | https://cdn.3dassets.dev/assets/23058/v1/model.glb |\n| Licht n Schatten, In Darkness, Fractured Memory, Moth To A Flame, Ray Of Hope, Lost Lovers, Tower of Power | Cathedral Close | https://cdn.3dassets.dev/assets/32798/v1/model.glb |
| Lost Grave | West Door Graveyard | https://cdn.3dassets.dev/assets/23059/v1/model.glb |
| Soul City | Nightclub and DJ Booth starter scene | https://cdn.3dassets.dev/assets/34142/v1/model.glb |
| Tower of Power, Moth To A Flame, Ray Of Hope, Lost Lovers | Cathedral Close | https://cdn.3dassets.dev/assets/32798/v1/model.glb |
| Closed Dreams | Pixel Modern City Street starter scene | https://cdn.3dassets.dev/assets/29075/v1/model.glb |
| Night Waves, Final Message | City car model | https://cdn.3dassets.dev/assets/32487/v1/model.glb |
| Hooded figure prop | Niche Statue | https://cdn.3dassets.dev/assets/22970/v1/model.glb |\n| Vehicle prop | City car | https://cdn.3dassets.dev/assets/32487/v1/model.glb |

## Source pages and licences

- Vampire Crypt and Gothic Cathedral: https://3dassets.dev/packs/vampire-crypt-and-gothic-cathedral
- West Door Graveyard: https://3dassets.dev/assets/vampire-crypt-and-gothic-cathedral-west-door-graveyard-3f6fdbc1
- Nightclub and DJ Booth: https://3dassets.dev/packs/nightclub-and-dj-booth
- Cathedral Close: https://3dassets.dev/assets/fantasy-mmo-city-and-townsfolk-cathedral-close-13f1136b\n- City car: https://3dassets.dev/assets/car-park-and-road-vehicle-fleet-city-car-033e3215
- Pixel Modern City Street: https://3dassets.dev/packs/pixel-modern-city-street
- City car: https://3dassets.dev/assets/car-park-and-road-vehicle-fleet-city-car-033e3215
- Niche Statue: https://3dassets.dev/assets/vampire-crypt-and-gothic-cathedral-niche-statue-2872cb80

The listed 3DAssets.dev assets are CC0 1.0 Universal according to their source pages, so they may be used and modified commercially without attribution.

## Important outstanding character asset

The INTOXICATION throne-room environment is in place, but the required adult Asian succubus character is **not yet integrated**. Do not treat the throne or hooded statue as a substitute. The final character must be a suitable licensed adult Asian female 3D model that can be posed on the throne with an inviting, dangerous posture. The current branch intentionally does not fake this with primitive geometry.

## Implementation notes

- Three.js 0.170.0 with GLTFLoader.
- GLB models are loaded lazily on entering a release and cached for subsequent visits.
- Original cover art remains visible on the catalogue cards; abstract SVG scene overlays have been removed.
- The production site remains unchanged while this work is on the `cinematic-world-revamp` branch.
- JavaScript syntax checks pass, but browser rendering and mobile performance still require visual testing before merge.


## INTOXICATION character — approved for use, integration pending

- Model: **Alina Ip, realistic Asian woman (Animated)**
- Creator: **Jungle Jim**
- Source: https://sketchfab.com/3d-models/alina-ip-realistic-asian-woman-animated-600d4d4aa71c4181b2567a3605ce8c57
- Licence: **Creative Commons Attribution (CC BY 4.0)**, as displayed on the Sketchfab model page.
- Required credit: **“Alina Ip, realistic Asian woman (Animated)” by Jungle Jim, licensed under CC BY 4.0.**
- Licence text: https://creativecommons.org/licenses/by/4.0/

The user has approved using this model with creator credit. The Sketchfab page identifies it as a rigged and animated model. The downloadable GLB/FBX file has not yet been retrieved into this repository, so it is not loaded by the website yet. The emerald throne is built in the scene and reserved for the character. Once the model file is obtained, place the optimized GLB at `assets/worlds/alina-ip.glb`, then add it to the succubus scene and pose it tastefully on the throne. Keep the creator credit visible in this file and in the website's credits section.

# External 3D Asset Provenance Register

This register records externally hosted 3D assets currently referenced by the public-branch world implementation. It is intentionally conservative: a working URL is not proof of ownership, redistribution permission, commercial-use permission or attribution compliance.

## Current references found in worlds.js

| Asset URL | Current use | Provenance status | Required action before production |
|---|---|---|---|
| https://cdn.3dassets.dev/assets/23058/v1/model.glb | Emerald/club environment path for the Succubus world (currently bypassed by the authored throne-room scene) | Creator, source page and licence not recorded in repository | Identify original asset page, author, licence and attribution terms; otherwise replace with a documented asset |
| https://cdn.3dassets.dev/assets/23059/v1/model.glb | Graveyard environment | Creator, source page and licence not recorded in repository | Verify source and commercial/redistribution rights; record attribution or replace |
| https://cdn.3dassets.dev/assets/34142/v1/model.glb | Soul City environment | Creator, source page and licence not recorded in repository | Verify source and commercial/redistribution rights; record attribution or replace |
| https://cdn.3dassets.dev/assets/29075/v1/model.glb | Closed Dreams environment | Creator, source page and licence not recorded in repository | Verify source and commercial/redistribution rights; record attribution or replace |
| https://cdn.3dassets.dev/assets/32487/v1/model.glb | Road and Night Waves environment path | Creator, source page and licence not recorded in repository; same file is referenced by two different concepts | Verify licence and inspect actual contents. Build or source distinct environment assets for the road and synthwave worlds if the same model does not genuinely serve both concepts |
| https://cdn.3dassets.dev/assets/22970/v1/model.glb | Shared hooded figure in Blue Flame, Red Flame, In Darkness, Moth to a Flame and Tower of Power | Creator, source page and licence not recorded in repository; shared subject may not suit every narrative | Verify licence and inspect the model. Confirm each world needs this same figure; replace with distinct subject/pose/animation where the creative brief requires it |

## Release gate

- Do not treat these assets as cleared for commercial distribution until the source page and licence are verified.
- Record the asset title, author/creator, original source URL, licence name/version, required attribution, retrieval date and local file path.
- Confirm that the licence permits the intended commercial use, modification, hosting and redistribution as part of the website.
- Prefer storing approved assets in the repository or a controlled asset bucket rather than relying on undocumented third-party hotlinks.
- If the licence cannot be established, replace the asset with an original or clearly licensed alternative.
- A shared asset is acceptable only when it genuinely fits each world. Reuse of code and technical rigs is encouraged; visual sameness between distinct releases is not.
- The Emerald Throne generated character has its own separate source/parameter/licence documentation in character-generation/README.md and remains a review candidate until the exported file is inspected.

## Audit scope

This is a source-code reference audit, not a claim that the external URLs were downloaded, inspected, or licence-cleared. Re-audit this register whenever worlds.js adds, removes or changes external model references.

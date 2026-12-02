# EL Records Cinematic Portal — implementation notes

This is a protected first implementation on `feat/el-records-cinematic-portal`. The existing `index.html`, `worlds.js`, release catalogue, vault, existing assets and production documentation remain untouched.

## Experience
- Three-second dark-red/black portal entrance.
- Release selector starts a release-specific animated 2D canvas preview.
- Preview is deliberately blurred; **Enter World** removes the blur and reveals the sequence.
- Each release has its own visual motif and Explore interaction.
- Dedicated ECHOLUMEN section includes the complete 30-track order.
- ECHOLUMEN player and official music-video embeds are explicitly reserved for release-day URLs; nothing fake or prematurely playable is embedded.

## Worlds currently represented
ECHOLUMEN, INTOXICATION album, Licht n SCHATTEN Alt World, Vocals Realms EP, In Darkness EP, Closed Dreams EP, Lost Lovers EP, Fractured Memory EP, Night Waves EP, Moth To A Flame cover, INTOXICATION single, Impersonation, Final Message, ERA, Lost Grave, Ray Of Hope, Tower Of Power.

## Important production boundary
The first pass uses original procedural 2D canvas animation to make the interaction and scene identities functional without downloading or reusing unlicensed artwork. It is a visual prototype, not final hand-drawn animation or finished character art. Replace/augment each procedural scene with commissioned or user-supplied 2D animation assets as those become available. The adult succubus is depicted non-explicitly; no horns.

## Next QA
- Check desktop/mobile layout, canvas performance and reduced-motion behavior.
- Connect verified cover art, Spotify URLs, official video URLs and release-day activation settings.
- Verify the exact final copy and any omitted catalogue items before making this the public root experience.

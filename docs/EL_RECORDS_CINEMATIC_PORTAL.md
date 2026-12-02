# EL Records Cinematic Portal — implementation notes

This is a protected implementation on `feat/el-records-cinematic-portal`. The feature-branch `index.html` is now the new portal homepage. The former homepage is preserved verbatim as `legacy-homepage.html`; `worlds.js`, release catalogue, vault and existing assets remain untouched.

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
The current pass uses original procedural 2D canvas illustration and animation: layered environments, silhouettes, atmospheric lighting, particles, scene-specific motion and signature Explore effects. Only the active hero canvas animates continuously; catalogue previews are rendered once to reduce mobile workload. This is a substantial responsive visual prototype, not final hand-drawn character animation or finished film artwork. Replace/augment individual scenes with commissioned or user-supplied 2D animation assets as they become available. The adult succubus is depicted non-explicitly; no horns.

## Next QA
- Static JavaScript parse check passes. Reduced-motion preference now renders a still frame instead of running the animation loop; background tabs pause rendering and resume when visible.
- Explore is disabled until Enter World is selected, preserving the intended two-step interaction. Viewer copy is announced politely to assistive technology, and keyboard focus styles are visible.
- Check desktop/mobile layout, canvas performance and reduced-motion behavior in real browsers/devices.
- Connect verified cover art, Spotify URLs, official video URLs and release-day activation settings.
- Verify the exact final copy and any omitted catalogue items before making this the public root experience.


## Existing Download Vault preservation

The cinematic homepage retains the existing promotional MP3 Download Vault. Its email verification flow uses the established Cloudflare Turnstile challenge and Supabase `vault-access` function, with optional marketing consent unchecked by default. Verified download payloads are restricted to the existing Supabase project origin; temporary signed links are not hardcoded into the page.

The browser smoke suite now targets the portal's actual 17-world interaction model and also checks the ECHOLUMEN 30-track list, mobile overflow, reduced-motion preference, and presence of the Vault form and consent controls. The email verification transaction itself requires a real Turnstile token and is not submitted by CI.

# INTOXICATION — Succubus Character Production Pipeline

**Target:** Replace the current procedural/geometric Succubus placeholder in `worlds.js` with a real, rigged, recognisable adult character.

**Repository:** `DEL-kun-0802/el-records-website`  
**Priority:** Highest of the 18 worlds  
**Budget:** Free/open-source assets and tools first  
**Status:** Pipeline selected for evaluation; no character has yet been generated, exported, or integrated.

## Why Ara 3D Gen is the leading production route

Ara 3D Gen is an open-source, self-hostable character generator. Its published project documentation describes:

- MIT-licensed generator code and CC0 MakeHuman character assets.
- Adult human body customisation with 900+ morph targets and 219 detail sliders.
- Photo-based skin options, multiple detail levels (approximately 5k–120k triangles).
- Clothing pieces, accessories, shoes, hairstyles and hair colours.
- Automatic rigging with a 65-bone game rig (Mixamo-compatible names) or a 163-bone full skeleton.
- 48 animation clips and GLB export for Three.js.
- A command-line export workflow and reproducible character parameters.

Official project: https://github.com/TuriaArt/3d-gen-TU  
Online generator: https://ara3dgen.com/

The generator's published README states that facial animation is still on its roadmap. Therefore, do not assume it supplies finished facial expressions, blink animation or a bespoke beckoning gesture. Those may need to be added in Blender or in Three.js after export.

## Character design target

The Succubus should read as a designed cinematic character at the first camera view. She must not look like a mannequin, a primitive sculpture, or an untextured base mesh.

### Established scene and behaviour

- Adult female Succubus character.
- Seated on the existing gothic throne in the emerald underground nightclub.
- Emerald lighting and the existing initial pose remain.
- Explore triggers the established camera move, character reveal and beckoning gesture.
- The tracklist and Spotify panel continue to appear on Explore.
- Back to World closes the media panel without closing the world.
- Preserve the existing mobile and desktop experience and their separate quality profiles.

### Styling direction to build toward

These are art-direction targets for the first character pass, not claims about an already approved final sculpt:

- Cinematic, believable adult proportions and face.
- Long, dark hair with a controlled silhouette.
- Distinctive eyes that read clearly under emerald lighting.
- Dark gothic outfit with elegant silhouette and high boots.
- Restrained ornamental details and materials that respond well to the club lighting.
- Seductive, confident, composed presence; tasteful and non-explicit.
- No reliance on exaggerated anatomy or revealing clothing to communicate the character identity.

## Asset generation settings

Use Ara's browser app or CLI to produce a character with:

- Adult age preset.
- Female body and believable, natural proportions.
- Medium/high detail for the desktop master.
- A dark hairstyle with enough volume to read at the throne camera distance.
- A complete dark outfit and boots. If the generator's available garments cannot create the required gothic costume, export the rigged base and add a separate properly licensed outfit in Blender.
- Game rig with Mixamo-compatible bone names for a lighter web runtime, unless testing shows the full rig is necessary.
- A-pose export for reliable retargeting and pose setup.
- Export as GLB, with rig and any selected compatible clips.
- Save the character parameters, export settings and source licence alongside the asset.

Do not assume an idle clip is suitable for a seated throne pose. Test the available clips; if none fits, build a seated idle and hand gesture in Blender or with a compatible animation workflow.

## Required animation plan

1. **Seated idle:** relaxed, composed seated pose; subtle breathing and small posture shifts.
2. **Head / gaze:** restrained head movement and eye contact. Facial blinking may require custom implementation.
3. **Hair:** subtle secondary movement only if the hair representation supports it without excessive overdraw.
4. **Explore reveal:** blend from idle into a controlled beckoning gesture; no sudden limb snapping.
5. **Return:** settle back into idle cleanly; repeated Explore clicks must not stack animations or corrupt the pose.

A real arm/hand rig is required for the beckoning gesture. Do not fake it by rotating the entire character or scaling primitive shapes.

## Three.js integration requirements

- Load the GLB with the existing Three.js GLTFLoader path.
- Use an AnimationMixer and named AnimationActions where suitable.
- Keep a stable reference to the loaded character and mixer; stop and dispose actions when the world closes or the character is replaced.
- Apply scale, position and rotation based on measured model bounds and rig orientation, not guessed offsets alone.
- Preserve the current throne, emerald lights, fog and camera choreography.
- Keep a local authored fallback if the GLB fails to load. The fallback must not be described as the finished character.
- Avoid blocking world entry while the character downloads. Show the fallback immediately, then replace it only when the GLB is ready and the active world is still INTOXICATION.

## Desktop / mobile asset strategy

- One character identity and one animation design across both profiles.
- Desktop may use the higher-detail mesh and texture set where performance permits.
- Mobile should use a tested lower-detail export and smaller texture maps, or a validated compressed derivative of the same source character.
- Do not merely reduce the mobile character to a silhouette or remove its animation.
- Avoid unnecessary transparent hair layers, expensive real-time shadows and excessive material count.
- Record actual GLB file size, texture dimensions, triangle count, material count and load time.
- Test on a physical phone before calling mobile performance complete.

## Licensing and provenance

Before adding a generated model to the public repository:

- Confirm the current upstream repository and asset licences.
- Keep the MIT licence notice for the generator code where required.
- Record the CC0 status/provenance of the MakeHuman base assets used in the exported character.
- Include the generated `params.json`, export settings and a short provenance note in the project's asset documentation.
- Do not copy third-party outfits, hair or textures unless their licence permits commercial use and modification.

## Acceptance checklist

- [ ] Real adult character model replaces the geometric placeholder.
- [ ] Face, hair, outfit and boots are visibly recognisable at the initial camera distance.
- [ ] Character is seated correctly on the existing throne.
- [ ] Rig is intact; no broken skin weights or visible mesh deformation.
- [ ] Seated idle looks natural and loops cleanly.
- [ ] Explore beckoning gesture is readable and anatomically plausible.
- [ ] Return to idle works; repeated Explore interactions do not stack actions.
- [ ] Existing media panel, tracklist, Spotify embed and Back to World remain functional.
- [ ] Desktop high-quality profile is visually validated.
- [ ] Mobile profile retains the same character and animation and is tested on a physical device.
- [ ] GLB failure falls back gracefully.
- [ ] Asset provenance and licence are recorded.
- [ ] Browser console and memory/resource cleanup are checked.

## Known limitations / honesty notes

- The upstream generator documentation lists facial animation as a roadmap item; custom blinking and expressions may be required.
- No exported Succubus asset is included in this document.
- No character model has yet been integrated into the live website.
- The exact costume and final face design remain subject to visual review.

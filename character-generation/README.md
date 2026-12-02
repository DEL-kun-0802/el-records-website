# Emerald Throne character generation

This is the first rigged character asset for the INTOXICATION world.

- Generator: [Ara 3D Gen](https://github.com/olatunde85/3d-gen), pinned to `7c9659bab056642ccb79c5bdf5be09067ecb4803`.
- Generator code: MIT; MakeHuman character data: CC0, as documented by the generator.
- Export: GLB, medium detail, game rig, embedded materials, textures and animations.
- The build retains only the three clips used by the throne scene: `Idle`, `Wave`, and `Sit idle (chair)`.
- `scripts/optimize_character_glb.py` prunes unused animation/accessor data while preserving the skinned mesh, skin, materials, textures and selected animation tracks.
- The generated file is a review candidate. The workflow commits it to this feature branch and uploads an optimized artifact; it does not publish it to the live site.
- Runtime integration is handled separately in PR #6. The scene uses `Sit idle (chair)` for seated idle and `Wave` for the one-shot greeting, then returns to seated idle.

Run the GitHub Actions workflow **Generate Emerald Throne character** manually. On success, download the `el-records-emerald-throne-character-optimized` artifact. The workflow also commits `assets/characters/succubus.glb` to this feature branch.

The initial design recipe is intentionally restrained: adult woman, long near-black hair, green eyes, dark dress, heels, neutral expression. No ethnicity or skin-tone preference has been specified, so the generator's default skin blend remains in place for the first visual review. This can be adjusted before final integration.

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../worlds.js", import.meta.url), "utf8");

test("world sessions invalidate pending GLB callbacks", () => {
  assert.match(source, /worldSession\s*=\s*0/);
  assert.match(source, /function loadSceneAsset\(url,onLoad,onError\)\{\s*const session=worldSession;/);
  assert.match(source, /if\(session!==worldSession\)return;onLoad\(cloneSkeleton\(gltf\.scene\),gltf\.animations\s*\|\|\[\]\)/);
  assert.match(source, /if\(session===worldSession&&onError\)onError\(error\)/);
});

test("opening and closing a world invalidate callbacks from earlier visits", () => {
  assert.match(source, /function openWorld\(key,card\)\{(?:delete canvas\.dataset\.[A-Za-z]+;)*worldSession\+\+;/);
  assert.match(source, /function closeWorld\(\)\{worldSession\+\+;/);
});

test("GLB loader preserves rigged skeletons and animation clips", () => {
  assert.match(source, /SkeletonUtils\.js/);
  assert.match(source, /resolve\(gltf\)/);
  assert.match(source, /cloneSkeleton\(gltf\.scene\),gltf\.animations\s*\|\|\[\]/);
  assert.match(source, /new THREE\.AnimationMixer\(model\)/);
  assert.match(source, /entry\.mixer\.update\(delta\)/);
});

test("Explore switches a loaded character to its beckon animation", () => {
  assert.match(source, /function setCharacterAnimation\(name\)/);
  assert.match(source, /setCharacterAnimation\("beckon"\)/);
  assert.match(source, /idle:\/\^Sit idle\/i/);
  assert.match(source, /beckon:\/\^Wave\$\/i/);
});

test("INTOXICATION prefers the seated rigged character and maps its greeting clip", () => {
  assert.match(source, /assets\/characters\/succubus\.glb/);
  assert.match(source, /clips:\{idle:\/\^Sit idle\/i,beckon:\/\^Wave\$\/i\}/);
  assert.match(source, /activeCharacter\.parent\.remove\(activeCharacter\)/);
  assert.match(source, /next\.setLoop\(THREE\.LoopOnce,1\)/);
});

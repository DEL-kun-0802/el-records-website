import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../worlds.js", import.meta.url), "utf8");

test("world sessions invalidate pending GLB callbacks", () => {
  assert.match(source, /worldSession\s*=\s*0/);
  assert.match(source, /function loadSceneAsset\(url,onLoad,onError\)\{\s*const session=worldSession;/);
  assert.match(source, /if\(session!==worldSession\)return;onLoad\(model\.clone\(true\)\)/);
  assert.match(source, /if\(session===worldSession&&onError\)onError\(error\)/);
});

test("opening and closing a world invalidate callbacks from earlier visits", () => {
  assert.match(source, /function openWorld\(key,card\)\{worldSession\+\+;/);
  assert.match(source, /function closeWorld\(\)\{worldSession\+\+;/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("Blue Passage scene builds an alley around the established protagonist asset", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten.mjs", import.meta.url), "utf8");
  assert.match(source, /protagonist-walk-cycle\.svg/);
  assert.match(source, /class="distant-fire"/);
  assert.match(source, /class="[^"]*near-fire/);
  assert.match(source, /The established hooded protagonist/);
});

test("Blue Passage Explore intensifies environmental blue fire", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten.mjs", import.meta.url), "utf8");
  assert.match(source, /class="flame-front"/);
  assert.match(source, /\.blue-passage-stage\.is-exploring \.flame-front\{opacity:\.62\}/);
  assert.match(source, /\.blue-passage-stage\.is-exploring \.flame-edge\{stroke-width:9;opacity:\.95\}/);
  assert.match(source, /class="floor-glow"/);
});

test("Blue Passage scene supports mobile framing and reduced motion", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten.mjs", import.meta.url), "utf8");
  assert.match(source, /is-mobile/);
  assert.match(source, /\.blue-passage-stage\.is-reduced-motion \.blue-passage-art \*/);
  assert.match(source, /setReducedMotion\(value\)/);
});

test("Blue Passage adapter resets and destroys its isolated scene", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten.mjs", import.meta.url), "utf8");
  assert.match(source, /reset\(\) \{ if \(!destroyed\) stage\.classList\.remove\("is-exploring"\); \}/);
  assert.match(source, /destroy\(\) \{ if \(!destroyed\) \{ destroyed = true; stage\.remove\(\); \} \}/);
});

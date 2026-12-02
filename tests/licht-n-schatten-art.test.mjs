import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("Blue Passage uses a static protagonist asset when reduced motion is enabled", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten.mjs", import.meta.url), "utf8");
  assert.match(source, /protagonist-idle-study\.svg/);
  assert.match(source, /figure\.src = reducedMotion \? "\.\/artwork\/protagonist-idle-study\.svg"/);
  assert.match(source, /class="distant-fire"/);
  assert.match(source, /class="[^"]*near-fire/);
});

test("Blue Passage Explore intensifies environmental blue fire", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten.mjs", import.meta.url), "utf8");
  assert.match(source, /class="flame-front near-fire"/);
  assert.match(source, /\.blue-passage-stage\.is-exploring \.flame-front\{opacity:\.62\}/);
  assert.match(source, /\.blue-passage-stage\.is-exploring \.flame-edge\{stroke-width:9;opacity:\.95\}/);
  assert.match(source, /class="floor-glow"/);
});

test("Blue Passage scene supports mobile framing and reduced motion", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten.mjs", import.meta.url), "utf8");
  assert.match(source, /is-mobile/);
  assert.match(source, /is-reduced-motion/);
  assert.match(source, /setReducedMotion\(value\)/);
});

test("Blue Passage adapter resets and destroys its isolated scene", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten.mjs", import.meta.url), "utf8");
  assert.match(source, /reset\(\) \{ if \(!destroyed\) stage\.classList\.remove\("is-exploring"\); \}/);
  assert.match(source, /destroy\(\) \{ if \(!destroyed\) \{ destroyed = true; stage\.remove\(\); \} \}/);
});

test("Vocals Realms scene creates a crimson spiral around the unchanged protagonist", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten-vocal-realms.mjs", import.meta.url), "utf8");
  assert.match(source, /protagonist-walk-cycle\.svg/);
  assert.match(source, /class="spiral outer-spiral"/);
  assert.match(source, /class="spiral inner-spiral"/);
  assert.match(source, /class="fire-wall"/);
  assert.match(source, /Explore awakens the spiral/);
});

test("Vocals Realms Explore, mobile and reduced-motion states are implemented", async () => {
  const source = await readFile(new URL("../scripts/worlds/licht-n-schatten-vocal-realms.mjs", import.meta.url), "utf8");
  assert.match(source, /is-exploring \.inner-spiral/);
  assert.match(source, /is-mobile/);
  assert.match(source, /protagonist-idle-study\.svg/);
  assert.match(source, /setReducedMotion\(value\)/);
  assert.match(source, /destroy\(\)/);
});

test("In Darkness uses environmental blackfire and a reduced-motion-safe protagonist", async () => {
  const source = await readFile(new URL("../scripts/worlds/in-darkness.mjs", import.meta.url), "utf8");
  assert.match(source, /class="flame"/);
  assert.match(source, /class="flame-edge"/);
  assert.match(source, /is-exploring \.flame-edge/);
  assert.match(source, /protagonist-idle-study\.svg/);
  assert.match(source, /setVisible\(value\)/);
  assert.match(source, /destroy\(\)/);
});

test("Closed Dreams keeps the protagonist still and intensifies glitch cuts on Explore", async () => {
  const source = await readFile(new URL("../scripts/worlds/closed-dreams.mjs", import.meta.url), "utf8");
  assert.match(source, /protagonist-idle-study\.svg/);
  assert.match(source, /class="tear"/);
  assert.match(source, /is-exploring \.tear/);
  assert.match(source, /class="ghost"/);
  assert.match(source, /setReducedMotion\(value\)/);
  assert.match(source, /setVisible\(value\)/);
});

test("Lost Lovers approaches as a separate non-graphic shadow figure", async () => {
  const source = await readFile(new URL("../scripts/worlds/lost-lovers.mjs", import.meta.url), "utf8");
  assert.match(source, /class="shadow-figure"/);
  assert.match(source, /class="tendril"/);
  assert.match(source, /class="neck-aura"/);
  assert.match(source, /is-exploring \.shadow-figure/);
  assert.match(source, /No graphic injury is shown/);
  assert.match(source, /protagonist-idle-study\.svg/);
  assert.match(source, /setVisible\(value\)/);
});

test("Fractured Memory shines its holy cross on Explore", async () => {
  const source = await readFile(new URL("../scripts/worlds/fractured-memory.mjs", import.meta.url), "utf8");
  assert.match(source, /class="holy-cross"/);
  assert.match(source, /class="cross-glow"/);
  assert.match(source, /is-exploring \.holy-cross/);
  assert.match(source, /is-exploring \.cross-glow/);
  assert.match(source, /protagonist-idle-study\.svg/);
  assert.match(source, /setVisible\(value\)/);
});

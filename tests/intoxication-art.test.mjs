import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("INTOXICATION reveal uses normalized SVG path lengths", async () => {
  const source = await readFile(new URL("../scripts/worlds/intoxication.mjs", import.meta.url), "utf8");
  assert.match(source, /stroke-dasharray:1;stroke-dashoffset:1/);
  assert.match(source, /\.is-exploring \.predator-reveal path,.intoxication-stage\.is-exploring \.predator-reveal circle\{stroke-dashoffset:0\}/);
  const reveal = source.match(/<g class="predator-reveal"[\s\S]*?<\/g>/)?.[0] ?? "";
  assert.ok((reveal.match(/pathLength="1"/g) ?? []).length >= 5);
});

test("INTOXICATION reveal respects reduced motion", async () => {
  const source = await readFile(new URL("../scripts/worlds/intoxication.mjs", import.meta.url), "utf8");
  assert.match(source, /\.is-reduced-motion \.predator-reveal,[\s\S]*?transition:none!important/);
});

test("INTOXICATION costume mesh stays limited to non-intimate accents", async () => {
  const source = await readFile(new URL("../scripts/worlds/intoxication.mjs", import.meta.url), "utf8");
  assert.match(source, /into-mesh/);
  assert.match(source, /Tailored sheer-mesh accents: translucent only over non-intimate shoulder\/side areas/);
  assert.match(source, /corset lining remains opaque/);
});

test("INTOXICATION throne pose has a restrained Explore response", async () => {
  const source = await readFile(new URL("../scripts/worlds/intoxication.mjs", import.meta.url), "utf8");
  assert.match(source, /\.intoxication-art \.throne-arms\{transform-origin:600px 370px;transition:transform/);
  assert.match(source, /\.intoxication-stage\.is-exploring \.throne-arms\{transform:translateY\(-4px\) rotate\(-\.35deg\)\}/);
  assert.match(source, /class="waist-chain"/);
});

test("INTOXICATION chamber has layered architecture and animated floor reflections", async () => {
  const source = await readFile(new URL("../scripts/worlds/intoxication.mjs", import.meta.url), "utf8");
  assert.match(source, /class="architecture-glow"/);
  assert.match(source, /class="floor-reflection"/);
  assert.match(source, /@keyframes into-reflection/);
  assert.match(source, /class="throne-crown"/);
  assert.match(source, /\.intoxication-stage\.is-exploring \.architecture-glow/);
});


test("INTOXICATION character motion stays subtle and reduced-motion safe", async () => {
  const source = await readFile(new URL("../scripts/worlds/intoxication.mjs", import.meta.url), "utf8");
  assert.match(source, /class="hair-strands"/);
  assert.match(source, /@keyframes into-strands/);
  assert.match(source, /class="fabric-folds"/);
  assert.match(source, /@keyframes into-fabric/);
  assert.match(source, /\.intoxication-stage\.is-exploring \.gaze\{transform:rotate\(2deg\) translateY\(-2px\) scaleY\(\.97\)\}/);
  assert.match(source, /\.intoxication-stage\.is-reduced-motion \.intoxication-art \*\{[\s\S]*?animation:none!important;transition:none!important/);
});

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

import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
test("Ray Of Hope presents a separate female figure in a radiant holy-light field",async()=>{
 const s=await readFile(new URL("../scripts/worlds/ray-of-hope.mjs",import.meta.url),"utf8");
 for(const token of ['class="figure-light"','class="light-rays"','class="halo"','class="ground-bloom"','The Light Remains'])assert.ok(s.includes(token),token);
});
test("Ray Of Hope Explore expands the light without replacing the focal figure",async()=>{
 const s=await readFile(new URL("../scripts/worlds/ray-of-hope.mjs",import.meta.url),"utf8");
 assert.match(s,/is-exploring \.figure-light/);assert.match(s,/is-exploring \.ground-bloom/);assert.match(s,/is-exploring \.light-rays/);
});
test("Ray Of Hope supports pause, reset, reduced motion and cleanup",async()=>{
 const s=await readFile(new URL("../scripts/worlds/ray-of-hope.mjs",import.meta.url),"utf8");
 for(const token of ["is-paused","is-reduced-motion","setVisible(value)","reset()","destroy()"])assert.ok(s.includes(token),token);
});

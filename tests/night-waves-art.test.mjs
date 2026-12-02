import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
test("Night Waves builds a neon highway and blazing synthwave horizon",async()=>{
 const s=await readFile(new URL("../scripts/worlds/night-waves.mjs",import.meta.url),"utf8");
 for(const token of ['class="sun-core"','class="sun-halo"','class="road-lines"','class="speed-streaks"','class="car"','Drive into the sun'])assert.ok(s.includes(token),token);
});
test("Night Waves Explore accelerates the road and blooms the horizon",async()=>{
 const s=await readFile(new URL("../scripts/worlds/night-waves.mjs",import.meta.url),"utf8");
 assert.match(s,/is-exploring \.road-lines\{animation-duration:\.72s\}/);assert.match(s,/is-exploring \.speed-streaks\{opacity:\.72;animation-duration:\.48s\}/);assert.match(s,/is-exploring \.sun-core/);assert.match(s,/is-exploring \.sun-halo/);
});
test("Night Waves supports pause, reset, responsive and reduced-motion states",async()=>{
 const s=await readFile(new URL("../scripts/worlds/night-waves.mjs",import.meta.url),"utf8");
 for(const token of ["is-mobile","is-paused","is-reduced-motion","setReducedMotion(value)","setVisible(value)","destroy()"])assert.ok(s.includes(token),token);
});

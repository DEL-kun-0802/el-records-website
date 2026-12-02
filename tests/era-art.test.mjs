import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
test("ERA stages the hooded protagonist above the Abyss with a silver crucifix",async()=>{
 const s=await readFile(new URL("../scripts/worlds/era.mjs",import.meta.url),"utf8");
 for(const token of ['class="falling-figure"','class="crucifix-glow"','class="void-rings"','protagonist-walk-cycle.svg','The Falling Cross'])assert.ok(s.includes(token),token);
});
test("ERA Explore descends the figure while illuminating the crucifix",async()=>{
 const s=await readFile(new URL("../scripts/worlds/era.mjs",import.meta.url),"utf8");
 assert.match(s,/is-exploring \.falling-figure/);assert.match(s,/is-exploring \.crucifix-glow/);assert.match(s,/is-exploring \.abyss-streaks/);
});
test("ERA supports pause, reset, reduced motion and cleanup",async()=>{
 const s=await readFile(new URL("../scripts/worlds/era.mjs",import.meta.url),"utf8");
 for(const token of ["is-paused","is-reduced-motion","setVisible(value)","reset()","destroy()"])assert.ok(s.includes(token),token);
});

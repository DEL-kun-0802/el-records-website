import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
test("Lost Grave stages the AbyssWalker in a moonlit graveyard with distant demons",async()=>{
 const s=await readFile(new URL("../scripts/worlds/lost-grave.mjs",import.meta.url),"utf8");
 for(const token of ['class="walker"','class="demon demon-one"','class="demon demon-two"','class="demon demon-three"','class="mist"','protagonist-walk-cycle.svg','The Retreating Dead'])assert.ok(s.includes(token),token);
});
test("Lost Grave Explore makes the demons retreat and illuminates the crucifix",async()=>{
 const s=await readFile(new URL("../scripts/worlds/lost-grave.mjs",import.meta.url),"utf8");
 assert.match(s,/is-exploring \.demon/);assert.match(s,/is-exploring \.cross-light/);assert.match(s,/is-exploring \.mist/);
});
test("Lost Grave supports pause, reset, reduced motion, visibility and cleanup",async()=>{
 const s=await readFile(new URL("../scripts/worlds/lost-grave.mjs",import.meta.url),"utf8");
 for(const token of ["is-paused","is-reduced-motion","setVisible(value)","reset()","destroy()"])assert.ok(s.includes(token),token);
});

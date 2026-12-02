import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
test("Tower Of Power stages the protagonist on a cathedral beneath a monumental cross",async()=>{
 const s=await readFile(new URL("../scripts/worlds/tower-of-power.mjs",import.meta.url),"utf8");
 for(const token of ['class="cross-aura"','class="lightning"','class="cloak"','protagonist-walk-cycle.svg','The Cathedral Sentinel'])assert.ok(s.includes(token),token);
});
test("Tower Of Power Explore awakens silver lightning and the cathedral cross",async()=>{
 const s=await readFile(new URL("../scripts/worlds/tower-of-power.mjs",import.meta.url),"utf8");
 assert.match(s,/is-exploring \.lightning/);assert.match(s,/is-exploring \.cross-aura/);
});
test("Tower Of Power supports pause, reset, reduced motion and cleanup",async()=>{
 const s=await readFile(new URL("../scripts/worlds/tower-of-power.mjs",import.meta.url),"utf8");
 for(const token of ["is-paused","is-reduced-motion","setVisible(value)","reset()","destroy()"])assert.ok(s.includes(token),token);
});

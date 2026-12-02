import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
test("Moth To A Flame frames the unchanged protagonist with layered fire",async()=>{
 const s=await readFile(new URL("../scripts/worlds/moth-to-a-flame.mjs",import.meta.url),"utf8");
 for(const token of ['class="face-aura"','class="flame-ribbons"','class="embers"','protagonist-walk-cycle.svg','The Burning Gaze'])assert.ok(s.includes(token),token);
});
test("Moth To A Flame Explore ignites the face aura and flame ribbons",async()=>{
 const s=await readFile(new URL("../scripts/worlds/moth-to-a-flame.mjs",import.meta.url),"utf8");
 assert.match(s,/is-exploring \.face-aura/);assert.match(s,/is-exploring \.flame-ribbons/);assert.match(s,/protagonist-idle-study\.svg/);
});
test("Moth To A Flame supports responsive framing and scene lifecycle",async()=>{
 const s=await readFile(new URL("../scripts/worlds/moth-to-a-flame.mjs",import.meta.url),"utf8");
 for(const token of ["is-mobile","is-paused","is-reduced-motion","setVisible(value)","destroy()"])assert.ok(s.includes(token),token);
});

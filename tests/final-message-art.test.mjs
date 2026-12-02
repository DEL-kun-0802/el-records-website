import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
test("Final Message stages the protagonist on a dark hill",async()=>{
 const s=await readFile(new URL("../scripts/worlds/final-message.mjs",import.meta.url),"utf8");
 for(const token of ['class="slash-line"','class="slash-core"','class="rift"','protagonist-walk-cycle.svg','The Last Cut'])assert.ok(s.includes(token),token);
});
test("Final Message Explore draws one decisive dimensional slash",async()=>{
 const s=await readFile(new URL("../scripts/worlds/final-message.mjs",import.meta.url),"utf8");
 assert.match(s,/is-exploring \.slash-line/);assert.match(s,/is-exploring \.slash-core/);assert.match(s,/is-exploring \.rift/);
});
test("Final Message supports reset, reduced motion and cleanup",async()=>{
 const s=await readFile(new URL("../scripts/worlds/final-message.mjs",import.meta.url),"utf8");
 for(const token of ["is-paused","is-reduced-motion","setVisible(value)","reset()","destroy()"])assert.ok(s.includes(token),token);
});

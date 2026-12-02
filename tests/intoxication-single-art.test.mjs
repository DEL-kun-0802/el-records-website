import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
test("INTOXICATION single renders separate crimson and emerald skulls",async()=>{
 const s=await readFile(new URL("../scripts/worlds/intoxication-single.mjs",import.meta.url),"utf8");
 for(const token of ['class="red-skull"','class="green-skull"','class="glitch"','Kissland'])assert.ok(s.includes(token),token);
});
test("INTOXICATION single Explore intensifies both skulls and signal corruption",async()=>{
 const s=await readFile(new URL("../scripts/worlds/intoxication-single.mjs",import.meta.url),"utf8");
 assert.match(s,/is-exploring \.red-skull/);assert.match(s,/is-exploring \.green-skull/);assert.match(s,/is-exploring \.glitch/);
});
test("INTOXICATION single supports reduced motion and lifecycle cleanup",async()=>{
 const s=await readFile(new URL("../scripts/worlds/intoxication-single.mjs",import.meta.url),"utf8");
 for(const token of ["is-reduced-motion","is-paused","setVisible(value)","destroy()"])assert.ok(s.includes(token),token);
});

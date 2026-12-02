import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
test("Impersonation places the protagonist opposite a mirrored double",async()=>{
 const s=await readFile(new URL("../scripts/worlds/impersonation.mjs",import.meta.url),"utf8");
 for(const token of ['class="mirror-frame"','class="reflection"','class="real-figure"','class="cracks"','class="hostile-eyes"','protagonist-walk-cycle.svg'])assert.ok(s.includes(token),token);
});
test("Impersonation Explore desynchronizes and fractures the reflection",async()=>{
 const s=await readFile(new URL("../scripts/worlds/impersonation.mjs",import.meta.url),"utf8");
 assert.match(s,/is-exploring \.reflection\{/);assert.match(s,/is-exploring \.cracks/);assert.match(s,/is-exploring \.hostile-eyes/);
});
test("Impersonation supports pause, reset, responsive and reduced-motion states",async()=>{
 const s=await readFile(new URL("../scripts/worlds/impersonation.mjs",import.meta.url),"utf8");
 for(const token of ["is-mobile","is-paused","is-reduced-motion","setVisible(value)","destroy()"])assert.ok(s.includes(token),token);
});

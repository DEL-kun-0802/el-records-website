import test from "node:test";
import assert from "node:assert/strict";
import {readdir,readFile} from "node:fs/promises";
import {join} from "node:path";

test("all inline SVG IDs are unique across every world adapter",async()=>{
 const directory=new URL("../scripts/worlds/",import.meta.url);
 const files=(await readdir(directory)).filter(name=>name.endsWith(".mjs")).sort();
 const seen=new Map();
 const duplicates=[];
 for(const file of files){
  const source=await readFile(new URL(file,directory),"utf8");
  const ids=[...source.matchAll(/\\bid=["']([^"']+)["']/g)].map(match=>match[1]);
  for(const id of ids){
   if(seen.has(id))duplicates.push({id,first:seen.get(id),duplicate:file});
   else seen.set(id,file);
  }
 }
 assert.deepEqual(duplicates,[]);
 assert.ok(seen.size>=80,`Expected substantial inline SVG artwork coverage; found ${seen.size} IDs`);
});

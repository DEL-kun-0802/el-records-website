import test from "node:test";
import assert from "node:assert/strict";
import {readdir,readFile} from "node:fs/promises";

test("all inline SVG IDs are unique across every world adapter",async()=>{
 const directory=new URL("../scripts/worlds/",import.meta.url);
 const files=(await readdir(directory)).filter(name=>name.endsWith(".mjs")).sort();
 const seen=new Map();
 const duplicates=[];
 for(const file of files){
  const source=await readFile(new URL(file,directory),"utf8");
  let cursor=0;
  while((cursor=source.indexOf('id="',cursor))!==-1){
   const previous=source[cursor-1];
   const isAttributeStart=previous===" "||previous==="\n"||previous==="\t";
   const valueStart=cursor+4;
   const valueEnd=source.indexOf('"',valueStart);
   if(isAttributeStart&&valueEnd!==-1){
    const id=source.slice(valueStart,valueEnd);
    if(seen.has(id))duplicates.push({id,first:seen.get(id),duplicate:file});
    else seen.set(id,file);
   }
   cursor=valueStart;
  }
 }
 assert.deepEqual(duplicates,[]);
 assert.ok(seen.size>=80,`Expected substantial inline SVG artwork coverage; found ${seen.size} IDs`);
});

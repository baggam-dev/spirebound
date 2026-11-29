import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const base=process.env.BASE_URL||'https://168.107.21.43';
const previous=process.argv[2]||'c5bcb9c',release=process.argv[3]||'15e1818';
const files=execFileSync('git',['diff','--name-only',previous,release,'--','src','styles','assets','index.html'],{encoding:'utf8'}).trim().split(/\r?\n/);
let index=0;
await Promise.all(Array.from({length:4},async()=>{
 while(index<files.length){
  const name=files[index++],res=await fetch(base+'/'+name+'?verify='+release,{signal:AbortSignal.timeout(45000)});
  assert.equal(res.status,200,name);
  assert.deepEqual(Buffer.from(await res.arrayBuffer()),await readFile(name),name);
 }
}));
const response=await fetch(base+'/api/health',{signal:AbortSignal.timeout(30000)});
assert.equal(response.status,200);
const health=await response.json();assert.equal(health.ok,true);
const result={base,release,matched:files.length,files,health};
await mkdir('docs/qa-early-release/public',{recursive:true});
await writeFile('docs/qa-early-release/public/files.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({matched:files.length,health}));

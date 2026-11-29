import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
const base='https://168.107.21.43',release='9a02cc3';
const files=execFileSync('git',['diff','--name-only','a2ea745',release,'--','src','styles','assets','index.html'],{encoding:'utf8'}).trim().split(/\r?\n/);
for(const name of files){
 const res=await fetch(base+'/'+name+'?verify='+release,{signal:AbortSignal.timeout(30000)});
 assert.equal(res.status,200,name);
 assert.deepEqual(Buffer.from(await res.arrayBuffer()),await readFile(name),name);
}
const response=await fetch(base+'/api/health',{signal:AbortSignal.timeout(15000)});
assert.equal(response.status,200);
const health=await response.json();assert.equal(health.ok,true);
await mkdir('docs/qa-scout-run-068/public',{recursive:true});
await writeFile('docs/qa-scout-run-068/public/files.json',JSON.stringify({base,release,files,health},null,2)+'\n');
console.log(JSON.stringify({matched:files.length,health}));

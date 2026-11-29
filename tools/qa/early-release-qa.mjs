import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(pathToFileURL(join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs')).href);
const base=process.env.BASE_URL||'http://localhost:5173', out=process.argv[2]||'docs/qa-early-release/local';
await mkdir(out,{recursive:true});
const b=await chromium.launch({channel:'msedge'}),errors=[],results=[];
try{
 for(const [w,h] of [[1280,720],[844,390]]){
  const context=await b.newContext({viewport:{width:w,height:h},isMobile:w<1000,hasTouch:w<1000});
  const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(45000);
  await p.goto(base);await p.locator('#start').waitFor();
  const loaded=await p.evaluate(async()=>{
   const {newRun}=await import('/src/game/engine.js');
   const {encodeSave,SAVE_KEY}=await import('/src/persistence/storage.js');
   const s=newRun(42,{campaign:'expanded',bossLayoutVersion:1,openingCombat:true});
   Object.assign(s,{floor:1,room:4,tutorialComplete:true});
   Object.assign(s.player,{x:480,y:410,mainSkill:'frost',frost:1});
   localStorage.setItem(SAVE_KEY,encodeSave(s));
   return Promise.all(['early-slate-v1.png','early-room-props-v1.png'].map(async name=>{
    const im=new Image();im.src='/assets/images/'+name;await im.decode();return [im.naturalWidth,im.naturalHeight];
   }));
  });
  assert.deepEqual(loaded,[[130,128],[256,128]]);
  await p.reload();await p.locator('#continue').click();
  await p.waitForFunction(()=>!document.querySelector('#overlay').children.length);
  await p.screenshot({path:join(out,'combat-'+w+'.png')});
  assert.ok(await p.locator('#game').isVisible());
  results.push({width:w,resumed:true,decoded:loaded});
  await context.close();
 }
 assert.deepEqual(errors,[]);
 await writeFile(join(out,'results.json'),JSON.stringify({base,results,errors},null,2)+'\n');console.log(JSON.stringify(results));
}finally{await b.close();}

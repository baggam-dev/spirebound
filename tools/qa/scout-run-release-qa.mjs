import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(pathToFileURL(join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs')).href);
const base=process.env.BASE_URL||'http://localhost:5173',out=process.argv[2]||'docs/qa-scout-run-068/local';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({channel:'msedge'}),results=[],errors=[];
try{
 for(const [width,reduced] of [[1280,false],[844,false],[844,true]]){
  const context=await browser.newContext({viewport:{width,height:width===1280?720:390},isMobile:width===844,hasTouch:width===844});
  await context.addInitScript(reduced=>{
   if(reduced)localStorage.setItem('spirebound.settings.v1',JSON.stringify({muted:true,volume:0,reducedEffects:true}));
   window.scoutFrames=[];
   const draw=CanvasRenderingContext2D.prototype.drawImage;
   CanvasRenderingContext2D.prototype.drawImage=function(image,...args){
    const file=image.src?.split('/').at(-1);
    if(args.length===8&&['reference-hero-run-frames-v1.png','reference-hero-move-frames-v1.png'].includes(file)){
     window.scoutFrames.push({file,frame:args[0]/128+args[1]/104*4});if(window.scoutFrames.length>240)window.scoutFrames.shift();
    }
    return draw.call(this,image,...args);
   };
  },reduced);
  const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
  await p.goto(base);await p.locator('#start').waitFor();
  await p.evaluate(async()=>{
   const {newRun}=await import('/src/game/engine.js'),{encodeSave,SAVE_KEY}=await import('/src/persistence/storage.js');
   const s=newRun(42,{campaign:'expanded',bossLayoutVersion:1,openingCombat:true});
   s.floor=1;s.room=4;s.tutorialComplete=true;
   Object.assign(s.player,{x:310,y:365,mainSkill:'frost',frost:1});
   s.floors[1][4].obstacles=[];
   localStorage.setItem(SAVE_KEY,encodeSave(s));
  });
  await p.reload();await p.locator('#continue').click();
  await p.waitForFunction(()=>!document.querySelector('#overlay').children.length);
  await p.keyboard.down('d');
  try{
   await p.waitForFunction(()=>new Set(window.scoutFrames.filter(x=>x.file.includes('-run-')).map(x=>x.frame)).size>=2);
   await p.screenshot({path:join(out,'run-'+width+(reduced?'-reduced':'')+'.png')});
  }finally{await p.keyboard.up('d');}
  const frames=await p.evaluate(()=>window.scoutFrames);
  const ids=[...new Set(frames.filter(x=>x.file.includes('-run-')).map(x=>x.frame))].sort();
  if(reduced)assert.deepEqual(ids,[0,4]);else assert.ok(ids.some(n=>n!==0&&n!==4));
  const movingShot=frames.some(x=>x.file.includes('-move-')&&x.frame>=12);
  assert.ok(movingShot,'moving shot did not select the release row');
  results.push({width,reduced,frames:ids,movingShot});
  await context.close();
 }
 assert.deepEqual(errors,[]);
 await writeFile(join(out,'results.json'),JSON.stringify({base,results,errors},null,2)+'\n');
 console.log(JSON.stringify(results));
}finally{await browser.close();}

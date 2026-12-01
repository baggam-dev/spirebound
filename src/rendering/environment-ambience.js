import {drawConservatoryGround} from './conservatory-decor.js';
import {conservatoryRoomPlate,drawConservatoryPlateLights} from './conservatory-room-plates.js';
import {drawFloorDecals} from './floor-decals.js';
import {roomTorchAnchors} from './room-exterior.js';
import {isUpperHallFloor,upperHallLoaded,drawUpperHallProp} from './upper-hall-art.js';
import {isInfestedFloor,infestedHallLoaded,drawInfestedHallProp} from './infested-hall-art.js';
import {drawPrismHallLamp} from './prism-hall-art.js';
import {archiveLoaded,drawArchiveProp} from './archive-art.js';
import {guardHallLoaded,drawGuardProp} from './guard-hall-art.js';
import {objectPoint} from '../world/object-positions.js';
import {doorArrival} from '../world/doors.js';
import {fountainPoint} from '../world/fountain.js';
import {drawEnvironmentProp,environmentArtLoaded} from './environment-art.js';
const plans=new WeakMap();
const mix=n=>{n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return (n^(n>>>16))>>>0;};
const overlaps=(x,y,rx,ry,o)=>x+rx>o.x-8&&x-rx<o.x+o.w+8&&y+ry>o.y-8&&y-ry<o.y+o.h+8;
// Legacy placement diagnostics for older QA imports; active decals use floorDecalPlan.
export function environmentPlan(s,r){
 const key=[s.seed,s.floor,r.x,r.y,r.objectPosition?.x,r.objectPosition?.y,r.chestPosition?.x,r.chestPosition?.y,...(r.obstacles||[]).flatMap(o=>[o.x,o.y,o.w,o.h])].join(':');const cached=plans.get(r);if(cached?.key===key)return cached.plan;
 const seed=mix((s.seed||1)^Math.imul(s.floor+1,73471)^Math.imul((r.x||0)+17,99173)^Math.imul((r.y||0)+31,51787)),puddles=[],chips=[],doors=[0,1,2,3].map(d=>doorArrival(r,d)),facilities=[];
 if(['treasure','shrine','fountain','event','up','down','exit'].includes(r.type)||r.type==='boss')facilities.push(objectPoint(r));if(r.hasChest)facilities.push(objectPoint(r,true));if(typeof r.fountainReady==='boolean')facilities.push(fountainPoint(r));
 // Visual-only deterministic scatter: no game RNG and no serialized fields.
 if(s.floor===0)for(let i=0;i<40&&puddles.length<seed%4;i++){
  const h=mix(seed+i*193),x=90+h%780,y=125+(h>>>10)%300,rx=22+(h>>>19)%23,ry=7+(h>>>25)%9;
  if(Math.abs(x-480)<100&&Math.abs(y-270)<85||(r.obstacles||[]).some(o=>overlaps(x,y,rx,ry,o))||doors.some(d=>Math.hypot(x-d.x,y-d.y)<90)||facilities.some(q=>Math.hypot(x-q.x,y-q.y)<95)||puddles.some(q=>Math.hypot(x-q.x,y-q.y)<105))continue;
  puddles.push(Object.freeze({x,y,rx,ry,phase:h%628/100,shape:h%3}));
 }
 if(s.floor===0)for(let i=0;i<14;i++){const h=mix(seed+i*389),x=70+h%820,y=(i%2?390:95)+(h>>>16)%45;if(!(r.obstacles||[]).some(o=>overlaps(x,y,7,4,o))&&!doors.some(q=>Math.hypot(q.x-x,q.y-y)<70))chips.push(Object.freeze({x,y,phase:h%628/100}));}
 const plan=Object.freeze({puddles:Object.freeze(puddles),chips:Object.freeze(chips),seed});plans.set(r,{key,plan});return plan;
}
// Shared floor-decals replace the old floor-1 puddle/chip pass without stacking budgets.
export function drawEnvironmentFloorLife(c,s,r,reduced=false){if(conservatoryRoomPlate(s,r))return;drawFloorDecals(c,s,r);drawConservatoryGround(c,s,r);}
function drawConservatoryLantern(c,x,y){
 c.fillStyle='#191522';c.fillRect(x-7,y-22,14,22);
 c.fillStyle='#826343';c.fillRect(x-5,y-19,10,16);c.fillRect(x-6,y-20,12,2);
 c.fillStyle='#c6a26c';c.fillRect(x-4,y-18,1,13);c.fillRect(x+3,y-18,1,13);
 c.fillStyle='#362931';c.fillRect(x-3,y-16,6,12);
 c.fillStyle='#9a754a';c.fillRect(x-6,y-3,12,2);
}

export function drawEnvironmentTorches(c,s,r,reduced=false){
 if(drawConservatoryPlateLights(c,s,r,reduced))return;
 const candle=s.floor===2&&archiveLoaded(),t=reduced?0:s.elapsed;c.save();c.beginPath();c.rect(25,44,910,464);c.clip();
 for(const [i,p] of roomTorchAnchors(r).entries()){
  if(s.floor===3&&drawPrismHallLamp(c,p.x,p.y,t,reduced))continue;
  if(s.floor===0&&environmentArtLoaded())drawEnvironmentProp(c,15,p.x,p.y+17,16);
  else if(s.floor===1&&guardHallLoaded())drawGuardProp(c,11,p.x+3,p.y+1,16);
  else if(candle)drawArchiveProp(c,10,p.x,p.y+17,12);
  else if(s.floor===4)drawConservatoryLantern(c,p.x,p.y);
  else if(isInfestedFloor(s.floor)&&infestedHallLoaded())drawInfestedHallProp(c,10,p.x,p.y+17,16);
  else if(isUpperHallFloor(s.floor)&&upperHallLoaded(s.floor))drawUpperHallProp(c,s.floor,10,p.x,p.y+17,16);
  else{c.fillStyle='#111720';c.fillRect(p.x-10,p.y+12,20,5);c.fillStyle=s.floor>=8?'#4c414a':'#756b55';c.fillRect(p.x-6,p.y-3,12,15);c.fillStyle=s.floor>=8?'#9b7172':'#b49d6c';c.fillRect(p.x-5,p.y,10,3);}
  const fire=s.floor>=9?'#c58bb8':s.floor===8?'#e28564':'#ffbf65',pulse=reduced?1:.9+.08*Math.sin(t*8+i*1.7)+.04*Math.sin(t*17+i);
  c.save();c.translate(p.x,p.y-9);c.globalAlpha=(s.floor===4?.2:.12)*pulse;const light=c.createRadialGradient(0,0,2,0,0,candle?30:44);light.addColorStop(0,fire);light.addColorStop(1,fire+'00');c.fillStyle=light;c.fillRect(-44,-44,88,88);c.globalAlpha=1;
  c.fillStyle=fire;c.fillRect(candle?-2:-3,-(candle?4:6)*pulse,candle?4:6,(candle?7:10)*pulse);c.fillStyle='#fff1bd';c.fillRect(candle?0:-1,-3*pulse,candle?1:2,(candle?4:6)*pulse);
  if(!reduced)for(let j=0;j<(candle?2:4);j++){const age=((t*(.48+j*.09)+i*.21+j*.25)%1+1)%1;c.globalAlpha=Math.sin(age*Math.PI)*.65;c.fillStyle=j%2?'#e5a360':'#f1ce8c';c.fillRect(Math.round(Math.sin(age*5+i+j)*5+age*(j%2?5:-3)),Math.round(-9-age*27),j===0?2:1,2);}
  c.restore();
 }
 c.restore();
}
function fountain(c,p,available,t,reduced){
 drawEnvironmentProp(c,available?6:7,p.x,p.y+11,64);
 if(!available)return;c.save();c.translate(p.x,p.y);c.strokeStyle='#b5e8dc';c.globalAlpha=.55;c.lineWidth=1;c.beginPath();c.moveTo(0,-22);c.lineTo(0,-5);c.stroke();c.fillStyle='#d2f4e7';c.fillRect(-1,-20,1,13);if(!reduced){for(let i=0;i<2;i++){const age=(t*.7+i*.5)%1;c.globalAlpha=(1-age)*.45;c.beginPath();c.ellipse(0,-4,3+age*14,1+age*4,0,0,Math.PI*2);c.stroke();}}c.restore();
}
export function drawEnvironmentFacilities(c,s,r,reduced=false,royalReliquary=false){
 if(!environmentArtLoaded())return false;const q=objectPoint(r),t=reduced?0:s.elapsed;c.save();
 if(r.hasChest){const p=objectPoint(r,true);drawEnvironmentProp(c,r.chestUsed?5:4,p.x,p.y+7,52);}
 if(r.type==='treasure')drawEnvironmentProp(c,r.used?5:4,q.x,q.y+7,52);
 if(r.type==='shrine')drawEnvironmentProp(c,r.used?9:8,q.x,q.y+11,51);
 if(r.type==='fountain')fountain(c,q,!r.used,t,reduced);
 const relic=r.relicOffers?.length&&!r.relicClaimed;
 const bossFacility=!royalReliquary&&r.type==='boss'&&r.used&&(s.floor<s.floors.length-1||s.key&&s.campaign==='expanded'&&relic);
 if(['up','down','exit'].includes(r.type)||bossFacility)drawEnvironmentProp(c,relic?4:r.type==='exit'?14:r.type==='down'?13:12,q.x,q.y+12,r.type==='exit'?52:60);
 if(typeof r.fountainReady==='boolean')fountain(c,fountainPoint(r),r.fountainReady,t,reduced);
 if(!reduced&&r.type==='shrine'&&!r.used){c.fillStyle='#e8d1a2';for(let i=0;i<2;i++){const age=(t*.3+i*.5)%1;c.globalAlpha=Math.sin(age*Math.PI)*.3;c.fillRect(q.x-10+i*20+Math.sin(age*4)*3,q.y-17-age*17,1,2);}}
 c.restore();return true;
}

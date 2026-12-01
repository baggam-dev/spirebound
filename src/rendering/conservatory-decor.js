import {DeferredImage} from './asset-requests.js';
import {roomDoorArrival} from '../world/room-geometry.js';
import {objectPoint} from '../world/object-positions.js';
import {blocked} from '../world/terrain.js';
import {seededRandom} from '../game/random.js';

let sheet,pending,groundCache;
const plans=new WeakMap();

export function loadConservatoryDecor(){
 if(pending)return pending;
 if(typeof Image==='undefined')return Promise.resolve(false);
 pending=new Promise(resolve=>{
  const image=new DeferredImage();
  image.onload=()=>{
   if(image.naturalWidth!==384||image.naturalHeight!==256){resolve(false);return;}
   sheet=image;resolve(true);
  };
  image.onerror=()=>resolve(false);
  image.src=new URL('../../assets/images/conservatory-decor-v1.png',import.meta.url).href;
 });
 return pending;
}

function prop(c,index,x,y,width,height){
 c.drawImage(sheet,index%3*128,Math.floor(index/3)*128,128,128,
  Math.round(x-width/2),Math.round(y-height),width,height);
}

function plan(run,room){
 const cached=plans.get(room);
 if(cached?.seed===run.seed)return cached;
 const random=seededRandom((run.seed??0)^Math.imul(room.x+81,70853)^Math.imul(room.y+37,92113));
 const doors=[0,1,2,3].filter(d=>room.doorPositions?.[d]!==null).map(d=>roomDoorArrival(room,d));
 const facilities=[objectPoint(room)];
 if(room.hasChest)facilities.push(objectPoint(room,true));
 const safe=(x,y,radius)=>[...doors,...facilities].every(p=>Math.hypot(p.x-x,p.y-y)>radius);
 const floor=[],edge=[];
 for(let i=0;i<44;i++){
  const x=66+Math.round(random()*828),y=92+Math.round(random()*350);
  if(!safe(x,y,105)||blocked(x,y,24,room.obstacles))continue;
  const outer=x<225||x>735||y<155||y>401;
  if(outer&&edge.length<14)edge.push({x,y,s:14+Math.round(random()*19),index:random()<.5?4:random()<.55?2:3});
  if(floor.length<18)floor.push({x,y,s:15+Math.round(random()*30),crack:random()<.55});
 }
 const pillars=[104,263,697,856].filter(x=>safe(x,35,90));
 const vines=[152,345,626,804].filter(x=>safe(x,42,80));
 const sides=[18,942].flatMap(x=>[167,391].filter(y=>safe(x,y,92)).map(y=>({x,y})));
 const result={seed:run.seed,floor,edge,pillars,vines,sides};
 plans.set(room,result);return result;
}

function paintGround(c,decor){
 c.save();c.imageSmoothingEnabled=false;
 for(const {x,y,s,crack} of decor.floor){
  c.save();c.translate(x,y);c.scale(1,.48);
  const stain=c.createRadialGradient(0,0,s*.12,0,0,s);
  stain.addColorStop(0,'#252e2170');stain.addColorStop(.68,'#363d2640');stain.addColorStop(1,'#363d2600');
  c.fillStyle=stain;c.fillRect(-s,-s,s*2,s*2);c.restore();
  if(crack){c.globalAlpha=.92;prop(c,5,x,y+s/2,s*2.4,s*1.38);c.globalAlpha=1;}
 }
 for(const {x,y,s,index} of decor.edge)prop(c,index,x,y,s*1.16,s*.86);
 c.restore();
}

export function drawConservatoryGround(c,run,room){
 if(run.floor!==4||!sheet)return;
 const decor=plan(run,room);
 if(groundCache?.decor!==decor&&typeof OffscreenCanvas!=='undefined'){
  const surface=new OffscreenCanvas(960,540);
  const layer=surface.getContext('2d');
  if(layer){paintGround(layer,decor);groundCache={decor,surface};}
 }
 if(groundCache?.decor===decor)c.drawImage(groundCache.surface,0,0);
 else paintGround(c,decor);
}

export function drawConservatoryWallDetails(c,run,room){
 if(run.floor!==4||!sheet)return false;
 const decor=plan(run,room);
 c.save();c.imageSmoothingEnabled=false;
 for(const x of decor.vines)prop(c,1,x,60,68,61);
 for(const x of decor.pillars)prop(c,0,x,53,34,61);
 for(const {x,y} of decor.sides)prop(c,1,x,y,31,58);
 c.restore();return true;
}

import {blocked,moveBody,safeSpawn,segmentBlocked} from '../world/terrain.js';
import {runRandom} from '../game/random.js';
import {rollImmune} from './roll.js';
import {emitShot} from './patterns.js';

export const remnantPartAttacks={
 hand:{fistDash:.66,fingerFan:.74},
 foot:{footStamp:.94,footSweep:.78},
 eye:{eyeTriple:.86,eyeBlink:1.05},
 nose:{noseRicochet:.75},
 mouth:{mouthBite:.55,mouthAura:.69}
};
export const remnantRayOffsets=[-.23,0,.23];
export const fingerOffsets=[-.42,-.21,0,.21,.42];
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const range=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const direction=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
function point(a,aim,d){
 const dx=Math.cos(aim),dy=Math.sin(aim);
 const horizontal=dx>0?(875-a.x)/dx:dx<0?(85-a.x)/dx:Infinity;
 const vertical=dy>0?(440-a.y)/dy:dy<0?(100-a.y)/dy:Infinity;
 const travel=Math.max(0,Math.min(d,horizontal,vertical));
 return {x:a.x+dx*travel,y:a.y+dy*travel};
}
const safe=(p,r)=>!blocked(p.x,p.y,21,r.obstacles);

export function startRemnantPartAttack(e,p,r,turn){
 const options=Object.keys(remnantPartAttacks[e.part]);
 const kind=options[turn%options.length],duration=remnantPartAttacks[e.part][kind];
 let aim=direction(e,p),target={x:clamp(p.x,100,860),y:clamp(p.y,105,435)};
 if(kind==='fistDash'||kind==='mouthBite')target=point(e,aim,kind==='fistDash'?242:120);
 if(kind==='eyeBlink'){
  const spots=[{x:220,y:160},{x:740,y:160},{x:220,y:385},{x:740,y:385}];
  target=spots.filter(q=>range(q,p)>140&&safe(q,r)).sort((a,b)=>range(b,e)-range(a,e))[0]||{x:e.x,y:e.y};
  aim=direction(target,p);
 }
 return {owner:e.part,ownerId:e.id,kind,time:duration,duration,x:e.x,y:e.y,tx:target.x,ty:target.y,aim};
}

function shoot(e,aim,speed,bullets,source,offset=0,ricochet=false){
 const origin={...e,x:e.x-Math.sin(aim)*offset,y:e.y+Math.cos(aim)*offset};
 emitShot(origin,aim,speed,bullets);
 Object.assign(bullets.at(-1),{damage:9,source,demonShot:true,...(ricochet?{ricochet:true,bounces:1,life:4}:{})});
}

function dash(e,a,p,r,radius){
 const from={x:e.x,y:e.y},len=Math.hypot(a.tx-from.x,a.ty-from.y),steps=Math.max(1,Math.ceil(len/7));
 let hit=false;
 for(let i=1;i<=steps;i++){
  const dx=from.x+(a.tx-from.x)*i/steps-e.x,dy=from.y+(a.ty-from.y)*i/steps-e.y;
  const x=e.x,y=e.y;moveBody(e,dx,dy,r.obstacles,28);
  if(range(e,p)<radius&&!segmentBlocked(e,p,r.obstacles,2))hit=true;
  if(e.x===x&&e.y===y)break;
 }
 return hit;
}

export function resolveRemnantPartAttack(s,e,a,r,p,bullets,hurt){
 const d=r.remnantBattle,center={x:a.tx,y:a.ty},visible=q=>!segmentBlocked(q,p,r.obstacles,2);
 if(a.kind==='fistDash'&&dash(e,a,p,r,43))hurt(12,'잔해의 손 주먹 돌진',null,e);
 if(a.kind==='fingerFan')for(const [i,offset] of fingerOffsets.entries())shoot(e,a.aim+offset,290,bullets,'잔해의 손 손끝 탄환',(i-2)*5);
 if(a.kind==='footStamp'){
  if(range(center,p)<79&&visible(center))hurt(18,'잔해의 발 점프 찍기','bruteJump',e);
  if(safe(center,r))Object.assign(e,center);
  const footprints=r.obstacles.filter(o=>o.remnantFootprint);
  const spot={x:center.x-24,y:center.y-31,w:48,h:62,type:'rock',remnantFootprint:3.2};
  if(footprints.length<2&&!blocked(center.x,center.y,34,r.obstacles)){
   r.obstacles.push(spot);safeSpawn(p,r.obstacles,15);safeSpawn(e,r.obstacles,28);
  }
 }
 if(a.kind==='footSweep'&&range(e,p)<117&&visible(e))hurt(12,'잔해의 발 원형 쓸기',null,e);
 if(a.kind==='eyeTriple'||a.kind==='eyeBlink'){
  if(a.kind==='eyeBlink'&&safe(center,r))Object.assign(e,center);
  const angles=a.kind==='eyeTriple'?remnantRayOffsets:[0],origin=a.kind==='eyeBlink'?center:e;
  for(const offset of angles){
   const angle=a.aim+offset,dx=p.x-origin.x,dy=p.y-origin.y;
   if(Math.cos(angle)*dx+Math.sin(angle)*dy>0&&Math.abs(Math.sin(angle)*dx-Math.cos(angle)*dy)<17&&visible(origin)){
    hurt(12,'봉인 눈가면 광선',null,e);break;
   }
  }
 }
 if(a.kind==='noseRicochet')for(const side of [-1,1])shoot(e,a.aim+side*.15,320,bullets,'봉인 코가면 반사탄',side*10,true);
 if(a.kind==='mouthAura'&&range(e,p)<97&&visible(e))hurt(9,'봉인 입가면 원형 맥동',null,e);
 if(a.kind==='mouthBite'&&dash(e,a,p,r,38)&&!d.grab&&!rollImmune(s)&&!(s.invulnerable>0)){
  const held=point(e,a.aim,22);
  if(safe(held,r))Object.assign(p,held);
  delete s.roll;
  d.grab={ownerId:e.id,time:.7};p.actionStun=Math.max(p.actionStun||0,.72);
 }
}

export function tickRemnantPartEffects(s,r,p,living,dt,hurt){
 const d=r.remnantBattle;
 if(d.spit&&(d.spit.time-=dt)<=0)delete d.spit;
 for(let i=r.obstacles.length-1;i>=0;i--){
  const o=r.obstacles[i];if(!o.remnantFootprint)continue;
  o.remnantFootprint-=dt;if(o.remnantFootprint<=0)r.obstacles.splice(i,1);
 }
 if(d.noseTrail){
  d.noseTrail=d.noseTrail.filter(z=>(z.time-=dt)>0);
  if(d.noseTrail.some(z=>range(p,z)<26))hurt(9,'봉인 코가면 독 흔적');
 }
 const grab=d.grab;if(!grab)return;
 const owner=living.find(e=>e.id===grab.ownerId&&e.part==='mouth');
 grab.time=Math.max(0,grab.time-dt);
 if(owner&&grab.time>0){p.actionStun=Math.max(p.actionStun||0,grab.time);return;}
 delete d.grab;
 if(!owner)return;
 const phase=runRandom(s)*Math.PI*2;
 const candidates=Array.from({length:8},(_,i)=>point(owner,phase+i*Math.PI/4,178));
 const landing=candidates.find(q=>safe(q,r)&&range(owner,q)>100&&living.every(e=>range(e,q)>58)&&!d.noseTrail?.some(z=>range(q,z)<47));
 const before=p.hp;
 hurt(18,'봉인 입가면 씹기','bruteJump',owner);
 if(p.hp<before)owner.hp=Math.min(owner.max,owner.hp+Math.ceil(owner.max*.08));
 if(landing){Object.assign(p,landing);d.spit={x:owner.x,y:owner.y,tx:landing.x,ty:landing.y,time:.25};}
}

export function addRemnantNoseTrail(d,e,from){
 if(range(e,from)<.1)return;
 const zones=d.noseTrail??=[];
 if(zones.length&&range(e,zones.at(-1))<27)return;
 zones.push({x:e.x,y:e.y,time:2.4});
 if(zones.length>10)zones.shift();
}

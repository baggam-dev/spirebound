import {moveBody,steering,segmentBlocked,safeSpawn} from '../world/terrain.js';
import {movementSlowFactor,frostAttackRate} from './frost.js';
import {emitShot} from './patterns.js';
import {meleeIntersects} from './enemy-melee.js';
import {REMNANT_NAMES,remnantActorScale,remnantOwnerKey,remnantOwnsAttack} from '../world/remnant-hunt.js';
import {addRemnantNoseTrail,resolveRemnantPartAttack,startRemnantPartAttack,tickRemnantPartEffects} from './remnant-part-attacks.js';
import {updateWholeRemnant} from './remnant-core-attacks.js';

const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const aim=(e,p)=>Math.atan2(p.y-e.y,p.x-e.x);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function shoot(e,angle,bullets,speed=245){emitShot(e,angle,speed,bullets);Object.assign(bullets.at(-1),{damage:6,source:'봉인의 잔해 '+REMNANT_NAMES[e.part],demonShot:true});}
export function startRemnantAttack(e,p,turn){
 const kind=e.part==='core'?['cleave','stomp','rush','nova'][turn%4]:{hand:'fan',foot:turn%2?'rush':'stomp',eye:'ray',nose:'rush',mouth:'fan'}[e.part];
 return {owner:e.part,kind,time:kind==='rush'?1:kind==='ray'?1.1:.85,duration:kind==='rush'?1:kind==='ray'?1.1:.85,x:e.x,y:e.y,tx:clamp(p.x,100,860),ty:clamp(p.y,100,440),aim:aim(e,p)};
}
function resolve(e,a,r,p,bullets,hurt){
 const clear=from=>!segmentBlocked(from,p,r.obstacles,2);
 if(a.kind==='cleave'&&meleeIntersects(e,p,a.aim,160,1.05)&&clear(e))hurt(12,'봉인 완전체 휘두르기');
 if(a.kind==='stomp'&&distance({x:a.tx,y:a.ty},p)<90&&clear({x:a.tx,y:a.ty}))hurt(12,'봉인 잔해 내려찍기');
 if(a.kind==='rush'){
  const from={x:e.x,y:e.y},dx=a.tx-from.x,dy=a.ty-from.y,len=Math.hypot(dx,dy),steps=Math.max(1,Math.ceil(len/8));let hit=false;
  for(let i=1;i<=steps;i++){const next={x:from.x+dx*i/steps,y:from.y+dy*i/steps};if(segmentBlocked(e,next,r.obstacles,32))break;e.x=next.x;e.y=next.y;if(distance(e,p)<44&&clear(e))hit=true;}
  safeSpawn(e,r.obstacles,32*remnantActorScale(e));if(hit)hurt(9,'봉인 잔해 직선 돌진');
 }
 if(a.kind==='ray'){const dx=p.x-a.x,dy=p.y-a.y,along=Math.cos(a.aim)*dx+Math.sin(a.aim)*dy,side=Math.abs(Math.sin(a.aim)*dx-Math.cos(a.aim)*dy);if(along>0&&side<22&&clear(a))hurt(9,'봉인 잔해 눈 광선');}
 if(a.kind==='fan')for(const offset of e.part==='mouth'?[-.48,-.24,0,.24,.48]:[-.36,-.18,0,.18,.36])shoot(e,a.aim+offset,bullets);
 if(a.kind==='nova')for(let i=1;i<16;i++)shoot(e,a.aim+i*Math.PI/8,bullets,210);
}
export function updateRemnantHunt(s,r,p,dt,bullets,hurt,events){
 const d=r.remnantBattle;if(!d||!['hunt','whole','split'].includes(d.stage))return;
 d.flashes=d.flashes.map(a=>({...a,time:Math.max(0,a.time-dt)})).filter(a=>a.time>0);
 if(d.version===2&&d.stage==='whole'&&(d.coreChain||!d.attacks.length)){
  updateWholeRemnant(s,r,r.enemies.find(e=>e.part==='core'&&e.hp>0),p,dt,hurt,events);return;
 }
 const living=r.enemies.filter(e=>e.remnantHuntVersion===1&&e.hp>0);d.attacks=d.attacks.filter(a=>living.some(e=>remnantOwnsAttack(e,a)));
 if(d.splitReveal)return;
 if(d.version===2)tickRemnantPartEffects(s,r,p,living,dt,hurt);
 for(const e of living){
  if(d.version===2&&e.part!=='core')e.remnantPartArt=true;
  const active=d.attacks.some(a=>remnantOwnsAttack(e,a)),key=remnantOwnerKey(d,e);if(e.frozen>0)continue;
  d.partClocks[key]=Math.max(0,(d.partClocks[key]??(d.version===2?1+(e.id%2)*.34:1))-dt*frostAttackRate(e));
  const v2=d.version===2,near=e.part==='core'?140:v2&&e.part==='mouth'?70:180;
  if(!active&&!(d.grab?.ownerId===e.id)&&(['core','hand','foot','nose'].includes(e.part)||v2&&e.part==='mouth')&&(distance(e,p)>near||v2&&e.part==='nose')){
   const from={x:e.x,y:e.y},drift=v2&&e.part==='nose'&&distance(e,p)<near;
   const angle=drift?aim(e,p)+Math.PI*.55:steering(e,p,r.obstacles,32*remnantActorScale(e));
   const speed=(e.part==='core'?65:v2&&e.part==='mouth'?175:v2&&e.part==='nose'?95:55)*movementSlowFactor(e);
   moveBody(e,Math.cos(angle)*speed*dt,Math.sin(angle)*speed*dt,r.obstacles,32*remnantActorScale(e));
   if(v2&&e.part==='nose')addRemnantNoseTrail(d,e,from);
  }
 }
 for(const a of [...d.attacks]){
  const e=living.find(e=>remnantOwnsAttack(e,a));if(!e||e.frozen>0)continue;
  a.time=Math.max(0,a.time-dt*frostAttackRate(e));
  if(a.kind==='eyeBlink'&&a.time<=a.duration*.62){e.x=a.tx;e.y=a.ty;}
  if(a.time>0)continue;
  if(d.version===2&&e.part!=='core'){
   const grabbed=!!d.grab;
   resolveRemnantPartAttack(s,e,a,r,p,bullets,hurt);
   events?.push(!grabbed&&d.grab?'remnantChew':'remnantHit:'+a.kind);
  }
  else resolve(e,a,r,p,bullets,hurt);
  d.flashes.push({...a,time:.22});d.attacks=d.attacks.filter(other=>other!==a);
  d.partClocks[remnantOwnerKey(d,e)]=e.part==='core'?1.1:e.remnantSplitPart?1.8:d.version===2?1.25:1.8;
 }
 // Stagger mirrored attacks and cap overlap across the split fight.
 for(const e of living){
  if(e.frozen>0||d.grab||d.attacks.length>=2||d.attacks.some(a=>a.owner===e.part)||d.partClocks[remnantOwnerKey(d,e)]>0||(d.version===2&&e.part==='mouth'&&distance(e,p)>145))continue;
  let attack;
  if(d.version===2&&e.part!=='core'){
   const turns=d.partTurns??={},turn=turns[e.id]??e.id%2;
   attack=startRemnantPartAttack(e,p,r,turn);turns[e.id]=(turn+1)%2;d.turn++;
  }else attack=startRemnantAttack(e,p,d.turn++);
  if(d.version===2)attack.ownerId=e.id;
  d.attacks.push(attack);
  if(d.version===2&&e.part!=='core')events?.push('remnantReady:'+attack.kind);
 }
 d.flashes=d.flashes.slice(-5);
}

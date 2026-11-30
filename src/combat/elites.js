import {SKELETON} from './skeleton-profile.js';
import {clearEnemyShot,enemyShotLane} from './enemy-sightline.js';
import {drawSoftField} from '../rendering/ground-visuals.js';
import {drawGroundField} from '../rendering/ground-visuals.js';
import {frostAttackRate} from './frost.js';
import {openGuard,warningCount} from './tactics.js';
import {segmentBlocked} from '../world/terrain.js';
import {emitShot} from './patterns.js';
export const eliteNames={explosive:'폭발 정예',guardian:'수호 정예',volley:'포화 정예'};
const guardiansByTarget=new WeakMap();
const guardianActive=e=>e.elite==='guardian'&&e.hp>0&&!(e.spawnGrace>0||e.frozen>0||e.opening>0);
export function promoteElite(e,kind){if(e.elite||e.type==='boss')return;e.elite=kind;e.hp=e.max=Math.ceil(e.max*1.4);e.eliteCooldown=3;}
export function updateElites(room,dt,bullets,player){
 for(const e of room.enemies){e.protected=false;guardiansByTarget.delete(e);}
 for(const e of room.enemies){if(!e.elite||e.hp<=0||e.spawnGrace>0||e.frozen>0||e.opening>0)continue;e.eliteCooldown=(e.eliteCooldown||0)-dt*frostAttackRate(e);
  if(e.elite==='guardian')for(const n of room.enemies){
   if(n===e||n.hp<=0)continue;
   const distance=Math.hypot(n.x-e.x,n.y-e.y);
   if(distance>=140)continue;
   n.protected=true;
   const current=guardiansByTarget.get(n);
   if(!current||distance<current.distance)guardiansByTarget.set(n,{source:e,distance});
  }
  if(e.elite==='volley'){
   if(['skeletonWarrior','skeletonArcher'].includes(e.type)&&bullets.filter(b=>b.life>0&&b.skeletonShot&&b.skeletonOwner===e.summoner).length>=SKELETON.projectileCap-2)continue;
   if(e.eliteWarning>0&&!enemyShotLane(e,e.eliteAim,player,room.obstacles)){e.eliteWarning=0;e.eliteCooldown=.2;}
   if(e.skeletonAttack||e.highAttack||e.meleeAttack||e.darkAttack||e.attackPhase||e.phase||e.chaserWindup>0||e.chaserStrike>0||Number.isFinite(e.chargeAngle))continue;
   if(e.eliteWarning>0){e.eliteWarning-=dt;if(e.eliteWarning<=0){e.eliteWarning=0;if(enemyShotLane(e,e.eliteAim,player,room.obstacles))for(let i=-1;i<=1;i++)emitShot(e,e.eliteAim+i*.18,180,bullets);e.eliteCooldown=3;openGuard(e,1.25);}}
   else if(e.eliteCooldown<=0&&warningCount(room,e)<2&&clearEnemyShot(e,player,room.obstacles,650)){e.eliteWarning=.8;e.eliteAim=Math.atan2(player.y-e.y,player.x-e.x);}
  }
 }
}
export function eliteDeath(e,room){if(!e.elite)return false;if(e.elite==='explosive')(room.blasts??=[]).push({x:e.x,y:e.y,r:85,time:1,damage:e.trialChampion?9:18,...(['skeletonWarrior','skeletonArcher'].includes(e.type)?{skeletonOwner:e.summoner}:{})});return true;}
export function tickBlasts(room,dt,p,hurt,effects=[]){for(const b of room.blasts||[]){b.time-=dt;if(b.time<=0)effects.push({x:b.x,y:b.y,r:b.r,t:.6,color:'#f1a17c',groundBurst:true,hostileBurst:true});if(b.time<=0&&Math.hypot(p.x-b.x,p.y-b.y)<b.r+10&&!segmentBlocked(b,p,room.obstacles))hurt(b.damage);}room.blasts=(room.blasts||[]).filter(b=>b.time>0);}
function drawGuardianLinks(ctx,enemies){
 const links=new Map();
 for(const target of enemies){
  if(target.hp<=0||!target.protected)continue;
  const link=guardiansByTarget.get(target);
  if(!link||!guardianActive(link.source))continue;
  const group=links.get(link.source)||[];
  group.push({target,distance:link.distance});links.set(link.source,group);
 }
 ctx.save();ctx.strokeStyle='#9ecce58c';ctx.lineWidth=1;ctx.setLineDash([3,4]);
 for(const [source,group] of links){
  drawSoftField(ctx,source.x,source.y,30,'#92cce9',.5);
  for(const {target} of group.sort((a,b)=>a.distance-b.distance).slice(0,3)){
   ctx.beginPath();ctx.moveTo(source.x,source.y);ctx.lineTo(target.x,target.y);ctx.stroke();
  }
 }
 ctx.restore();
 return links;
}
export function drawElites(ctx,room,time=0,reduced=false){
 ctx.save();ctx.font='10px Galmuri, monospace';ctx.textAlign='center';
 const guardians=drawGuardianLinks(ctx,room.enemies);
 for(const e of room.enemies){
  if(e.elite&&e.id!==room.returnGuardianId&&!e.gateTitle&&!e.trialChampion){
   ctx.fillStyle=guardians.has(e)?'#c7eaff':'#efd593';
   ctx.fillText(eliteNames[e.elite],e.x,e.y-(e.type==='brute'?80:66));
  }
  if(e.protected){
   drawSoftField(ctx,e.x,e.y-3,32,'#8cc9ed',.32);
   ctx.fillStyle='#a6d5ebaa';
   ctx.fillRect(e.x-2,e.y-32,4,3);ctx.fillRect(e.x-5,e.y-29,10,2);
   ctx.fillRect(e.x-4,e.y-27,8,3);ctx.fillRect(e.x-2,e.y-24,4,2);
  }
  if(e.eliteWarning){
   ctx.strokeStyle=e.eliteWarning<.25?'#edaa7ebb':'#edaa7e80';ctx.lineWidth=.8;
   ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.cos(e.eliteAim)*180,e.y+Math.sin(e.eliteAim)*180);ctx.stroke();
  }
 }
 for(const b of room.blasts||[])drawGroundField(ctx,b,'blast',time,reduced);
 ctx.restore();
}

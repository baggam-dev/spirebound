import {moveBody,segmentBlocked,steering} from '../world/terrain.js';
import {frostAttackRate,movementSlowFactor} from './frost.js';
import {rollImmune} from './roll.js';

export const coreChains={
 fracture:['coreStomp','coreGaze'],
 inhale:['coreDraw','corePulse'],
 fists:['coreFistLeft','coreFistRight']
};
export const coreDurations={coreStomp:.92,coreGaze:.72,coreDraw:1.15,corePulse:.65,coreFistLeft:.72,coreFistRight:.62};
export const coreGazeAngles=[-.145,.145];
export const coreRecovery={fracture:.65,inhale:.8,fists:1.65};
const length=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const angleTo=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const difference=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));

function prepare(e,p,chain,step){
 const kind=coreChains[chain][step];
 const offset=kind==='coreFistLeft'?-.34:kind==='coreFistRight'?.34:kind==='coreStomp'?.66:kind==='coreGaze'?.145:0;
 const aim=angleTo(e,p)+offset;
 return {kind,x:e.x,y:e.y,aim:Math.atan2(Math.sin(aim),Math.cos(aim)),time:coreDurations[kind]};
}

function hitCoreAttack(e,p,r,a,hurt){
 const range=length(e,p),aim=angleTo(e,p),delta=Math.abs(difference(aim,a.aim));
 if(segmentBlocked(e,p,r.obstacles,2))return;
 if(a.kind==='coreStomp'&&range>75&&range<238&&delta>.31)hurt(18,'봉인의 잔해 지진 충격파','bruteJump',e);
 if(a.kind==='corePulse'&&range<143)hurt(18,'봉인의 잔해 턱 맥동','bruteJump',e);
 if(a.kind==='coreGaze'&&coreGazeAngles.some(offset=>{
  const d=difference(aim,a.aim+offset);return Math.cos(d)>0&&Math.abs(Math.sin(d))*range<20;
 }))hurt(18,'봉인의 잔해 쌍안 광선','laser',e);
 if(a.kind.startsWith('coreFist')&&range<176&&delta<.58)hurt(18,'봉인의 잔해 쌍권 내려치기','bruteJump',e);
}

export function updateWholeRemnant(s,r,e,p,dt,hurt,events){
 const battle=r.remnantBattle;
 if(battle.coreFlash&&(battle.coreFlash.time-=dt)<=0)delete battle.coreFlash;
 if(!e)return;
 e.remnantWhole=true;
 const elapsed=dt*frostAttackRate(e),state=battle.coreChain;
 if(state?.stage==='recover'){
  state.time=Math.max(0,state.time-dt);
  if(state.chain==='fists')e.opening=state.time;
  if(state.time===0){battle.lastCoreChain=state.chain;battle.partClocks[e.id]=.38;delete battle.coreChain;}
  return;
 }
 if(e.frozen>0)return;
 if(!state){
  const wait=Math.max(0,(battle.partClocks[e.id]??.9)-elapsed);
  battle.partClocks[e.id]=wait;
  if(length(e,p)>158){
   const aim=steering(e,p,r.obstacles,32),speed=86*movementSlowFactor(e);
   moveBody(e,Math.cos(aim)*speed*dt,Math.sin(aim)*speed*dt,r.obstacles,32);
  }
  if(wait>0)return;
  const preferred=length(e,p)>205?['fracture','fists','inhale']:battle.turn%2?['inhale','fists','fracture']:['fists','inhale','fracture'];
  const chain=preferred.find(kind=>kind!==battle.lastCoreChain);
  battle.coreChain={chain,step:0,stage:'windup',attack:prepare(e,p,chain,0)};
  events?.push('remnantReady:'+battle.coreChain.attack.kind);
  battle.turn++;return;
 }
 if(state.stage==='gap'){
  state.time=Math.max(0,state.time-elapsed);
  if(state.time===0){state.stage='windup';state.attack=prepare(e,p,state.chain,state.step);delete state.time;events?.push('remnantReady:'+state.attack.kind);}
  return;
 }
 const a=state.attack;
 if(a.kind==='coreDraw'&&a.time<=.62&&!rollImmune(s)&&!s.roll&&length(e,p)>62&&length(e,p)<216&&!segmentBlocked(e,p,r.obstacles,14)){
  const angle=angleTo(p,e);
  moveBody(p,Math.cos(angle)*78*dt,Math.sin(angle)*78*dt,r.obstacles,14);
 }
 a.time=Math.max(0,a.time-elapsed);
 if(a.time>0)return;
 hitCoreAttack(e,p,r,a,hurt);
 if(a.kind!=='coreDraw')events?.push('remnantHit:'+a.kind);
 battle.coreFlash={...a,time:.22};
 delete state.attack;
 if(state.step===0){state.step=1;state.stage='gap';state.time=state.chain==='inhale'?.38:.26;}
 else{
  state.stage='recover';state.time=coreRecovery[state.chain];
  if(state.chain==='fists'){e.opening=state.time;events?.push('remnantExpose');}
 }
}

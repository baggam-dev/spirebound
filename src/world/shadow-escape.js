import {seededRandom} from '../game/random.js';
import {encounter} from './encounters.js';
import {blocked,safeSpawn} from './terrain.js';
import {frontliner} from './formations.js';
import {attackInterval,directRelicFactor} from '../progression/relics.js';
import {basicShotPower} from '../combat/roll.js';
import {precisionMultiplier} from '../combat/precision.js';
import {criticalStats} from '../combat/critical.js';
export const SHADOW_ESCAPE_DURATION=52;
const legacyWaveTimes=Object.freeze([2,12,22,32,42]);
export const SHADOW_WAVE_TIMES=Object.freeze([2,12,22,29,36]);
export const shadowWaveTimes=state=>state.waveTiming===2?SHADOW_WAVE_TIMES:legacyWaveTimes;
export const SHADOW_BOSSES=['warden','prism','slime','commander','king'];
export const shadowBaseMax=(s,kind)=>({warden:1155,prism:2100,slime:1350,commander:8500,king:s.bossLayoutVersion===1?25600:18720})[kind];
export const SHADOW_POWER_LIMIT=260;
export function shadowPowerScale(player){
 const p={...player,focusTime:0},target={type:'boss',x:p.x,y:p.y,hp:100,max:100};
 const {chance,multiplier}=criticalStats(p,false);
 const count=p.evolutions?.precision==='sniper'?2:3;
 let precision=1;
 if(p.precision)precision=Array.from({length:count},(_,precisionHits)=>precisionMultiplier(p,{...target,precisionHits})).reduce((sum,n)=>sum+n,0)/count;
 const output=basicShotPower(p)*directRelicFactor(p,target)*precision*(1+chance*(multiplier-1))/attackInterval(p);
 return Number.isFinite(output)?Math.round(Math.min(SHADOW_POWER_LIMIT,Math.max(100,100*Math.sqrt(Math.max(0,output)/120)))):100;
}
export function shadowHealthMax(s,kind,version=2,powerScale=100){
 const early=['warden','prism','slime'].includes(kind);
 const bonus=(powerScale-100)*(early?1:.18)/100;
 return Math.ceil(shadowBaseMax(s,kind)*(version===2&&['warden','prism'].includes(kind)?.84:.7)*(1+bonus));
}
const points=[110,210,310,650,750,850].flatMap(x=>[110,210,310,410].map(y=>[x,y]));
const spawnRadius=e=>e.type==='boss'?(e.variant==='slime'?[38,28,20][e.stage||0]:32):e.type==='brute'?24:19;
function spawnPoint(s,r,offset,radius=32){
 const candidates=points.map((_,i)=>points[(i+offset)%points.length]).map(([x,y])=>({x,y})),primaryCount=candidates.length;
 // Eight portals cannot hold fifteen arrivals. Use additional floor positions
 // before accepting any overlap, while leaving the central escape lane clear.
 for(let y=100;y<=440;y+=34)for(let x=100;x<=860;x+=38)if(Math.abs(x-480)>85)candidates.push({x,y});
 const free=candidates.filter(p=>!blocked(p.x,p.y,radius,r.obstacles)),living=r.enemies.filter(e=>e.hp>0);
 const playerGap=p=>Math.hypot(p.x-s.player.x,p.y-s.player.y);
 const actorGap=p=>Math.min(1000,...living.map(e=>Math.hypot(p.x-e.x,p.y-e.y)));
 const clearance=p=>Math.min(1000,...living.map(e=>Math.hypot(p.x-e.x,p.y-e.y)-radius-spawnRadius(e)));
 free.sort((a,b)=>actorGap(b)-actorGap(a)||playerGap(b)-playerGap(a));
 const p=candidates.slice(0,primaryCount).filter(p=>!blocked(p.x,p.y,radius,r.obstacles)&&playerGap(p)>=160&&actorGap(p)>85).sort((a,b)=>actorGap(b)-actorGap(a)||playerGap(b)-playerGap(a))[0]
  ||free.find(p=>playerGap(p)>=160&&actorGap(p)>85)
  ||free.find(p=>playerGap(p)>=160&&clearance(p)>=8)
  ||free.find(p=>clearance(p)>=8)
  ||free.sort((a,b)=>Math.min(playerGap(b),actorGap(b))-Math.min(playerGap(a),actorGap(a)))[0]
  ||{x:480,y:270};
 safeSpawn(p,r.obstacles,radius);return p;
}
export function shadowBoss(s,kind,id,point,powerScale=100){
 const max=shadowHealthMax(s,kind,2,powerScale),e={id,type:'boss',...point,hp:max,max,cd:1.5,tier:kind==='warden'?1:kind==='prism'?3:kind==='slime'?5:kind==='commander'?8:9,balanceVersion:1,bossHealthVersion:1,bossPowerVersion:18,summoned:true,shadowBoss:1,shadowHealthVersion:2,shadowRootMax:max,spawnGrace:1.2};
 if(kind!=='warden')e.variant=kind;
 if(kind==='slime'){e.stage=0;e.shadowSplit=0;}
 if(kind==='commander'){e.bossPressureVersion=1;e.commander={phase:1,volleyClock:1.5,blinkClock:6,rainClock:6,snipeClock:5.5,strafeClock:3.5,strafeDirection:1,transition:0,blinkIndex:0,ricochetClock:3};}
 if(kind==='king'){e.bossPressureVersion=1;e.kingOverhaulVersion=1;e.resurrectionVersion=1;e.kingStage=3;}
 return e;
}
export function startShadowEscape(s,r){r.finalEscape={shadowVersion:1,waveTiming:2,powerScale:shadowPowerScale(s.player),elapsed:0,wave:0,ready:false};r.enemies=[];r.returnSealReleased=true;}
export function tickShadowEscape(s,r,dt){
 const state=r.finalEscape;if(!state||state.ready||!(dt>0)||!Number.isFinite(dt))return [];
 state.elapsed=Math.min(SHADOW_ESCAPE_DURATION,state.elapsed+dt);const events=[],times=shadowWaveTimes(state);
 while(state.wave<times.length&&state.elapsed>=times[state.wave]){
  const wave=state.wave,kind=SHADOW_BOSSES[wave],id=()=>{const n=Math.max(r.nextEnemyId||0,0,...r.enemies.map(e=>e.id+1));r.nextEnemyId=n+1;return n;};
  r.enemies.push(shadowBoss(s,kind,id(),spawnPoint(s,r,wave,kind==='slime'?38:32),state.powerScale));
  const random=seededRandom((s.seed??1)^Math.imul(wave+1,0x572381)),normal=encounter(7,random,r.obstacles,3).filter(e=>e.type!=='demonBat');
  const front=normal.find(e=>frontliner(e.type)),rear=normal.find(e=>!frontliner(e.type));
  const escort=front&&rear?[front,rear]:normal.slice(0,2);
  for(const e of escort)r.enemies.push({...e,id:id(),...spawnPoint(s,r,wave+2,spawnRadius(e)),summoned:true,shadowEscort:true,spawnGrace:1.2});
  state.wave++;events.push('finalWave');
 }
 if(state.elapsed>=SHADOW_ESCAPE_DURATION){state.ready=true;events.push('finalReady');}
 return events;
}

import {strengthenCantor} from './support-profile.js';
import {movementSlowFactor} from './frost.js';
export const ENEMY_COOLDOWN_FACTOR=.85;
export const CHARGE_DURATION=.54;
export const CHARGE_WARNING=.32;
export const MELEE_REACH=61;
export function strengthenEnemy(e){
 if(e.balanceVersion===1)return e;
 if(e.type!=='boss'){const ratio=e.max>0?e.hp/e.max:1;e.max=Math.ceil(e.max*1.25);e.hp=e.hp<=0?0:Math.ceil(e.max*ratio);}
 e.balanceVersion=1;return e;
}
export function migrateEnemies(s){for(const [tier,rooms] of s.floors.entries())for(const r of rooms)for(const e of r.enemies){strengthenEnemy(e);strengthenCantor(e);strengthenPursuer(e);if(tier>0)e.tier??=tier;if(s.key&&e.type!=='boss')e.escapeDepth??=s.floors.length-tier;if(e.type==='boss'&&!e.bossHealthVersion&&e.variant!=='slime'){const ratio=e.hp/e.max;e.max=Math.ceil(e.max*1.5);e.hp=e.hp<=0?0:Math.ceil(e.max*ratio);e.bossHealthVersion=1;}}for(const r of s.floors.flat())for(const e of r.enemies)if(e.type==='boss'&&!e.bossPowerVersion){const ratio=e.hp/e.max;e.max=Math.ceil(e.max*(e.variant==='slime'?1.5:1.4));e.hp=Math.ceil(e.max*ratio);e.bossPowerVersion=18;}for(const r of s.floors.flat())for(const e of r.enemies){strengthenGateKnight(e);strengthenKing(e);}return s;}

export function attackProfile(e){const depth=e.escapeDepth||0,tier=depth?5:(e.tier||0);return {speed:(1.12+tier*.035+depth*.035)*(e.trialChampion?1.15:1),count:(e.trialChampion?1:0)+Math.floor(tier/2)+(depth?1+Math.floor(depth/2):0),recovery:Math.max(.42,1-tier*.065-depth*.06)*(e.trialChampion?.6:1)};}

export const chargeProfile=e=>({duration:e.trialChampion?.65:CHARGE_DURATION,warning:e.trialChampion?.4:CHARGE_WARNING,speed:e.trialChampion?305:235,recovery:e.trialChampion?1:.1});
export const enemyMovementScale=e=>(e.trialChampion?1.15:1)*(1+(e.tier||0)*.035+(e.escapeDepth||0)*.07)*movementSlowFactor(e);
export const chargerRecovering=e=>e.type==='charger'&&!!e.trialChampion&&e.cd>=chargeProfile(e).duration+chargeProfile(e).warning;

export function strengthenGateKnight(e){
 if(!e.gateTitle||!['starKnight','astralSniper'].includes(e.type))return e;
 const scale=factor=>{const ratio=e.max>0?e.hp/e.max:1;e.max=Math.ceil(e.max*factor);e.hp=e.hp<=0?0:Math.ceil(e.max*ratio);};
 if(e.type==='starKnight'&&e.gateKnightBuff!==1){scale(1.1);e.gateKnightBuff=1;}
 if(e.gateDurabilityVersion!==1){scale(1.4);e.gateDurabilityVersion=1;}
 return e;
}

export function strengthenPursuer(e){
 if(e.type!=='pursuer'||e.pursuerBalanceVersion===1)return e;
 const ratio=e.max>0?Math.max(0,Math.min(1,e.hp/e.max)):1;
 e.max=Math.min(100000,Math.ceil(e.max*2));e.hp=e.hp<=0?0:Math.min(e.max,Math.ceil(e.max*ratio));
 if(e.attackPhase==='warning')e.attackTime=Math.min(.75,e.attackTime);
 e.pursuerBalanceVersion=1;return e;
}

export function strengthenKing(e){
 if(e.type!=='boss'||e.variant!=='king')return e;
 const scale=factor=>{const ratio=e.max>0?Math.max(0,Math.min(1,e.hp/e.max)):1;e.max=Math.min(100000,Math.ceil(e.max*factor));e.hp=e.hp<=0?0:Math.min(e.max,Math.ceil(e.max*ratio));};
 if(e.kingOverhaulVersion!==1){scale(1.6);e.kingOverhaulVersion=1;}
 if(e.shadowBoss!==1&&e.kingSkeletonVersion!==1){scale(.85);e.kingSkeletonVersion=1;delete e.guardPortal;delete e.guardClock;}
 return e;
}

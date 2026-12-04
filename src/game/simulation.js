import {updateSkeleton} from '../combat/skeleton-enemies.js';
import {precisionTarget} from '../combat/precision.js';
import {trackPrecisionAim} from '../rendering/precision-aim.js';
import {cleanupKingSkeletons} from '../combat/mordo-summons.js';
import {canEnterRemnantRoom,advanceRemnantHunt,tickRemnantAltar,tickRemnantSplitReveal,remnantAltar,remnantActorScale} from '../world/remnant-hunt.js';
import {roomGeometry,roomExitDirection,roomProjectileInside} from '../world/room-geometry.js';
import {constrainRoomActors} from '../world/room-footprints.js';
import {tickUtilityCast,consumeGaleProjectile} from '../combat/utility-expansion.js';
import {planSealEngines,resetSealEngine,tickSealEngine,silenceSealEngine} from '../world/seal-engines.js';
import {planSupportEncounters,activateSupportEncounter,recordSupportDefeat} from '../world/support-encounters.js';
import {tickSupportState,interruptSupportIfNeeded,resetSupportAttack,supportTypes} from '../combat/support-profile.js';
import {updateSupportCaster,updateSupportMinion,cleanupSupportMinions} from '../combat/support-casters.js';
import {planPursuerEncounters,activatePursuerEncounter,rewardPursuer} from '../world/pursuer-encounters.js';
import {updatePursuer,resetPursuerAttack,PURSUER} from '../combat/pursuer.js';
import {planSpecialEncounters,activateSpecialEncounter,rewardSpecialEncounter} from '../world/special-encounters.js';
import {tickCriticalSkills} from '../progression/critical-skills.js';
import {bindCriticalRun,applyBoundDamage,criticalInstance,drainDamageResults,clearDamageResults} from '../combat/critical.js';
import {updateEnemyMelee,weaponContactReplaced} from '../combat/enemy-melee.js';
import {prepareEnemyGroup,moveWaitingEnemy} from '../combat/enemy-group.js';
import {updateHighFloorEnemy,tickHighState,cancelHighAttack} from '../combat/high-floor-patterns.js';
import {beginWardenArrival,tickWardenArrival} from '../combat/warden-arrival.js';
import {startApproachedBoss} from '../world/boss-approach.js';
import {reactToRelicHit} from '../combat/relic-effects.js';
import {tickRoll,tickRollMines,rollImmune} from '../combat/roll.js';
import {syncUnlocks} from '../progression/skill-overhaul.js';
import {tickSpectralBlade,resetSpectralBlade} from '../combat/spectral-blade.js';
import {updateChaserAttack} from '../combat/chaser.js';
import {recoverPlayerPosition} from '../world/player-position.js';
import {doorCenter,doorArrival} from '../world/doors.js';
import {emitWeaponVolley,clearTurretEndings,turnStormArrow} from '../combat/weapon-projectiles.js';
import {trackRankingRoom,recordRankingDefeat} from '../ranking/ranking.js';
import {releaseReturnSeal} from '../world/return-seals.js';
import {enemyHitEffects,enemyDeathEffect} from '../rendering/enemy-feedback.js';
import {elementHitEffects} from '../rendering/element-hit-visuals.js';
import {arrowImpactEffect} from '../rendering/arrow-impact-visuals.js';
import {tickThunder} from '../combat/lightning.js';
import {observeGrowth,tickBossRecord,completeBossRecord,recordBossResource} from '../progression/growth-records.js';
import {deployRoom} from '../world/formations.js';
import {updateUpper,upperTypes,tickUpperState} from '../combat/upper-floors.js';
import {updateCommander,resetCommanderAttack,commanderPhase} from '../combat/commander.js';
import {clearDemonSpecials} from '../combat/demon-specials.js';
import {updateDemon,resetDemonAttack,advanceDemonPhase} from '../combat/demon.js';
import {tickRain} from '../combat/abilities.js';
import {tickPassives,passiveHit} from '../progression/passives.js';
import {frostAttackRate} from '../combat/frost.js';
import {bindDefenses,enemyDamageFactor} from '../combat/enemy-defense.js';
import {enterShrine,prepareIncantations,shrineLocked} from '../world/shrine.js';
import {tickPoisonNest,destroyPoisonNest} from '../world/poison-nest.js';
import {updateReturnEnemy,returnEnemyTypes} from '../combat/return-enemies.js';
import {updateInfernal,infernalTypes} from '../combat/infernal-enemies.js';
import {coordinateAttack,openGuard,warningCount} from '../combat/tactics.js';
import {steerArrow,frostShatter} from '../progression/skill-tree.js';
import {prepareChest,prepareTrialLoot} from '../progression/loot.js';
import {tickElements,resolveFireFields} from '../combat/elements.js';
import {dropEssences,collectEssences,essenceInfo} from '../progression/essences.js';
import {dropXp,collectXp} from '../progression/xp-drops.js';
import {bossXpReward,gateBossXpReward,enemyXpReward} from '../progression/enemy-rewards.js';
import {movementSpeed,relicStat,offerRelics,attackInterval} from '../progression/relics.js';
import {observeRoom,recordDefeat,recordHit,enemyName} from '../world/expedition.js';
import {updateElites,eliteDeath,tickBlasts} from '../combat/elites.js';
import {updatePoisonEnemy,updateHazards,splitSlime,slimeRadius,bossHealth} from '../combat/poison.js';
import {currentRoom,neighbor,bossDefeated,advanceClock,roomLocked} from './engine.js';
import {moveBody,segmentBlocked,steering,safeSpawn} from '../world/terrain.js';
import {updateBrute} from '../combat/brute.js';
import {updatePrism,updatePrismSummons} from '../combat/prism.js';
import {updatePattern} from '../combat/patterns.js';
import {updateRanged,advanceRicochet} from '../combat/ranged.js';
import {hitEnemy,tickEffects,xpRequired} from '../progression/progression.js';
import {takeDamage,killRecovery,monsterPotionReward} from '../combat/survival.js';
import {ENEMY_COOLDOWN_FACTOR,CHARGE_DURATION,CHARGE_WARNING,attackProfile,chargeProfile,chargerRecovering,enemyMovementScale} from '../combat/balance.js';
import {runRandom} from './random.js';
import {absorbGuardian,tickBloodContract} from '../combat/utility.js';
import {tickFinalEscape} from '../world/final-escape.js';

const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function collisionTime(a,b,c,radius){
 const dx=b.x-a.x,dy=b.y-a.y,ox=a.x-c.x,oy=a.y-c.y,A=dx*dx+dy*dy,C=ox*ox+oy*oy-radius*radius;
 if(C<=0)return 0;if(A===0)return Infinity;const B=2*(ox*dx+oy*dy),discriminant=B*B-4*A*C;if(discriminant<0)return Infinity;const t=(-B-Math.sqrt(discriminant))/(2*A);return t>=0&&t<=1?t:Infinity;
}
export function enemyRadius(e){return e.type==='ossuaryMinion'?15:e.type==='pursuer'?PURSUER.radius:e.variant==='slime'||e.type==='minislime'?slimeRadius(e):(e.type==='boss'?32:e.type==='brute'||e.type==='demonCaptain'?24:e.type==='demonBat'?10:19)*(e.scale??1)*remnantActorScale(e);}
export function enemyAirborne(e){return e.phase==='air'||e.phase==='splitJump'||e.attackPhase==='leap';}
export function ensureMetrics(s){const m=s.metrics??={};for(const [key,value] of Object.entries({damageTaken:0,damageDealt:0,shields:0,potionsUsed:0,ultimatesUsed:0,dodgesUsed:0,roomsVisited:1,floorTimes:Array(s.floors.length).fill(0)}))m[key]??=value;return m;}
export function enterRoom(s){clearDamageResults(s);beginWardenArrival(s,currentRoom(s),!currentRoom(s).seen);resetSpectralBlade(s);delete s.roll;s.bloodBossHealth={};
 recoverPlayerPosition(s.player,currentRoom(s).obstacles,currentRoom(s));trackRankingRoom(s);observeGrowth(s);const r=currentRoom(s);planSpecialEncounters(s);activateSpecialEncounter(s,r);planPursuerEncounters(s);activatePursuerEncounter(s,r);planSupportEncounters(s);activateSupportEncounter(s,r);planSealEngines(s);resetSealEngine(r);if(s.generationVersion>=25&&!r.gate)deployRoom(r,s.player,s.generationVersion);if(r.gate&&!r.used&&!s.key)r.gateBanner=3;enterShrine(s);prepareChest(s);observeRoom(s,r);r.seen=true;ensureMetrics(s).roomsVisited=s.floors.flat().filter(r=>r.seen).length;s.projectiles=[];delete s.utilityCast;r.arrowRain=null;r.rollMines=[];r.fairyBeam=null;r.turrets=[];clearTurretEndings(r);r.voidPull=null;r.passiveArcs=[];r.hazards=[];r.blasts=[];r.allyZone=null;r.fireZones=[];s.entryGrace=.6;
 s.player.actionStun=0;s.player.electricGrace=0;resetDemonAttack(r);if(r.remnantBattle){r.remnantBattle.attacks=[];r.remnantBattle.flashes=[];r.remnantBattle.partClocks={};}
 // Do not preserve an off-screen attack aimed at the previous visit's position.
 for(const e of r.enemies){resetPursuerAttack(e);resetSupportAttack(e);if(e.meleeAttack||e.meleeCooldown!==undefined){delete e.meleeAttack;e.meleeCooldown=Math.max(.5,e.meleeCooldown||0);}delete e.highAttack;delete e.highFlash;delete e.chargeHit;resetCommanderAttack(e);if(enemyAirborne(e)){e.x=e.landX??e.targetX??e.x;e.y=e.landY??e.targetY??e.y;safeSpawn(e,r.obstacles,enemyRadius(e));}if(e.type==='chaser'){e.chaserWindup=0;e.chaserStrike=0;e.chaserCooldown=0;delete e.chaserAim;}e.eliteWarning=0;e.eliteCooldown=Math.max(1,e.eliteCooldown||0);e.phase=null;e.attackPhase=null;e.prismPhase=null;delete e.darkAttack;delete e.darkFlash;delete e.counterReason;delete e.gravity;delete e.guardPortal;e.kingTransition=0;e.kneel=0;delete e.chargeAngle;e.cd=Math.max(.8,e.cd||0);e.jumpCooldown=Math.max(1,e.jumpCooldown||0);if(Math.hypot(e.x-s.player.x,e.y-s.player.y)<100){e.x=s.player.x<480?180:780;e.y=s.player.y<270?180:360;safeSpawn(e,r.obstacles,enemyRadius(e));}}
 constrainRoomActors(r,s.player,enemyRadius);
}
export function fireArrow(s,target){
 const p=s.player,side=s.volleySide??1;s.volleySide=-side;emitWeaponVolley(s.projectiles,p,p,target,side);
 s.attack=attackInterval(p);
}
export function stepRun(s,dt,input={x:0,y:0}){
 const events=[],effects=[];if(s.status!=='playing')return {events,effects,damageResults:drainDamageResults(s)};
 if(s.player.hp<=0){events.push('dead');return {events,effects,damageResults:drainDamageResults(s)};}
 constrainRoomActors(currentRoom(s),null,enemyRadius);
 recoverPlayerPosition(s.player,currentRoom(s).obstacles,currentRoom(s));
 if(currentRoom(s).shrineState==='choice'&&!currentRoom(s).used)return {events:['incantation'],effects};
 trackRankingRoom(s);const p=s.player,metrics=ensureMetrics(s);observeGrowth(s);tickBossRecord(s,currentRoom(s),dt);s.projectiles??=[];advanceClock(s,dt,false);metrics.floorTimes[s.floor]=(metrics.floorTimes[s.floor]||0)+dt;
 events.push(...tickFinalEscape(s,currentRoom(s),dt));
 s.thornCooldown=Math.max(0,(s.thornCooldown||0)-dt);s.entryGrace=Math.max(0,(s.entryGrace||0)-dt);let r=currentRoom(s);
 let hitOrigin=null;
 const hurt=(raw,source='알 수 없는 공격',kind=null,origin=hitOrigin)=>{if(r.remnantBattle?.grab||s.entryGrace>0||p.hp<=0||s.invulnerable>0||rollImmune(s)||raw<=0)return;if(absorbGuardian(s)){s.invulnerable=.65;effects.push({x:p.x,y:p.y-35,t:.8,color:'#b8d9f1',text:'수호!'});effects.push({utilityFx:'guardianBreak',x:p.x,y:p.y-12,angle:origin?Math.atan2(origin.y-p.y,origin.x-p.x):0,t:.32,duration:.32});metrics.shields++;return;}const before=p.hp,result=takeDamage(s,r.trialState==='active'?Math.min(raw,9):raw,kind);if(before>p.hp)effects.push({x:p.x,y:p.y-35,t:1,color:'#ff7188',text:'-'+(before-p.hp)+' ♥',hitSource:source,hitAngle:origin?Math.atan2(origin.y-p.y,origin.x-p.x):null});if(before>p.hp&&r.sealEngine)r.sealEngine.disarm=0;metrics.damageTaken+=before-p.hp;recordBossResource(s,'damageTaken',before-p.hp);const guarded=result==='defenseStance';recordHit(s,source,before-p.hp,result==='blocked'||guarded,origin);if(guarded){metrics.shields++;effects.push({defenseStance:true,x:p.x,y:p.y,angle:origin?Math.atan2(origin.y-p.y,origin.x-p.x):Math.atan2(p.lastMove?.y??0,p.lastMove?.x??1),t:.23,duration:.23});}else if(result==='blocked'){metrics.shields++;events.push('shield');}if(before>p.hp&&reactToRelicHit(s,r,effects))events.push('phoenixRevived');};
 if(Math.hypot(input.x,input.y)>.01)p.lastMove={x:input.x,y:input.y};
 const approachFrom={x:p.x,y:p.y},approachRoom=r;
 bindCriticalRun(s,r.enemies);const rolling=tickRoll(s,r,dt,effects);if(!rolling){const n=Math.max(1,Math.hypot(input.x,input.y)),frostSlow=p.frostSlow>0?.72:1;moveBody(p,input.x/n*movementSpeed(p)*frostSlow*dt*(p.actionStun>0?0:1),input.y/n*movementSpeed(p)*frostSlow*dt*(p.actionStun>0?0:1),r.obstacles);}p.frostSlow=Math.max(0,(p.frostSlow||0)-dt);

 const d=roomExitDirection(r,p);
 if(d>=0){const next=neighbor(s,d),aligned=Math.abs((d%2?p.y:p.x)-doorCenter(r,d))<(d%2?35:40);
  if(next>=0&&aligned&&!roomLocked(s,r)&&canEnterRemnantRoom(s,next)){s.room=next;r=currentRoom(s);Object.assign(p,doorArrival(r,(d+2)%4));enterRoom(s);events.push('room');}
  else{const b=roomGeometry(r).recovery;p.x=Math.max(b.minX,Math.min(b.maxX,p.x));p.y=Math.max(b.minY,Math.min(b.maxY,p.y));}
 }
 const approached=startApproachedBoss(s,r,r===approachRoom?approachFrom:p,p);
 if(approached)events.push('bossApproach:'+approached);
 // Also catches the tick that crosses the doorway into a sleeping warden's room.
 if(tickWardenArrival(r,dt))return {events,effects,damageResults:drainDamageResults(s)};
 if(r.shrineState==='choice'&&!r.used)return {events:[...events,'incantation'],effects};
 r.gateBanner=Math.max(0,(r.gateBanner||0)-dt);observeRoom(s,r);bindCriticalRun(s,r.enemies);bindDefenses(r.enemies);if(r.enemies.some(e=>e.type==='boss'))bossHealth(r);
 for(const item of collectEssences(s,r))effects.push({x:p.x,y:p.y-45,t:1.2,color:essenceInfo(item.id).color,text:essenceInfo(item.id).label,essencePickup:true,fromX:item.x,fromY:item.y});
 const collectedXp=collectXp(s,r,dt);if(collectedXp)effects.push({xpPickup:true,x:p.x,y:p.y-12,t:.16,xp:collectedXp});
 tickSealEngine(s,r,dt,input,effects);tickCriticalSkills(s,r,dt);const enemyHealthBefore=new Map(r.enemies.map(e=>[e,e.hp]));tickUtilityCast(s,r,dt,effects);
 tickRollMines(s,r,dt,effects);tickRain(s,dt);tickPassives(s,dt);effects.push(...tickThunder(s,dt));
 const elementBefore=r.enemies.reduce((n,e)=>n+Math.max(0,e.hp),0);effects.push(...tickElements(r,dt,p.poison||0));metrics.damageDealt+=elementBefore-r.enemies.reduce((n,e)=>n+Math.max(0,e.hp),0);
 tickBlasts(r,dt,p,raw=>hurt(raw,'정예 지연 폭발'),effects);
 if(s.entryGrace<=0)updateElites(r,dt,s.projectiles,p);
 if(r.allyZone){const z=r.allyZone,active=Math.min(dt,z.time);hitOrigin=null;
 for(const e of r.enemies)if(e.hp>0&&!enemyAirborne(e)&&distance(e,z)<z.r){const before=e.hp;applyBoundDamage(e,(z.damage??40)*active,{snapshot:criticalInstance(e,z,{amount:(z.damage??40)*active}).criticalSnapshot,source:'allyZone'});metrics.damageDealt+=before-Math.max(0,e.hp);}z.time-=dt;if(z.time<=0)r.allyZone=null;}
 updateHazards(r,dt,p,raw=>hurt(raw,raw>=12?'독성 군체 독':'꽃봉우리 독'));
 tickPoisonNest(r,dt,p,hurt);
 tickRemnantSplitReveal(r,dt);
 if(tickRemnantAltar(r,dt)){observeRoom(s,r);events.push('remnantAwaken');}
 if(s.entryGrace<=0)updateDemon(s,r,p,dt,s.projectiles,hurt,events);
 const targets=r.enemies.filter(e=>e.hp>0&&!enemyAirborne(e)&&!segmentBlocked(p,e,r.obstacles,3)).sort((a,b)=>distance(a,p)-distance(b,p));
 const target=precisionTarget(p,targets);
 trackPrecisionAim(s,r,target);
 tickSpectralBlade(s,r,dt,effects);cleanupKingSkeletons(r,s.projectiles);
 if(target&&target.hp>0&&s.attack<=0&&!rolling&&!(p.actionStun>0)){fireArrow(s,target);events.push('shot');}
 prepareEnemyGroup(r,p,dt);
 for(const e of r.enemies){
  hitOrigin=e;tickSupportState(e,dt);if(e.utilityFrostTime!==undefined)e.utilityFrostTime=Math.max(0,e.utilityFrostTime-dt);const hpBefore=Math.max(0,e.hp);tickEffects(e,dt);interruptSupportIfNeeded(e);tickHighState(e,dt);metrics.damageDealt+=hpBefore-Math.max(0,e.hp);
  // Arrival time elapses independently of the room's attack queue.
  e.spawnGrace=Math.max(0,(e.spawnGrace||0)-dt);
  if(e.spawnGrace>0||e.poisonNestSide!==undefined)continue;
  const upper=e.variant==='king'||upperTypes.includes(e.type);const transitioning=upper&&tickUpperState(e,p,r,s.entryGrace>0?0:dt,s.projectiles,()=>runRandom(s));if(e.hp<=0||e.frozen>0||transitioning||r.enemies.some(n=>n.variant==='king'&&n.kingTransition>0)){if(transitioning||r.enemies.some(n=>n.kingTransition>0))cancelHighAttack(e);continue;}
  if(e.cd>0)e.cd+=dt*(1-frostAttackRate(e));if(e.jumpCooldown>0)e.jumpCooldown+=dt*(1-frostAttackRate(e));
  if(e.variant==='prism'&&s.entryGrace<=0)updatePrismSummons(e,p,r,dt,()=>runRandom(s));
  if(e.opening>0&&!(e.variant==='commander'&&commanderPhase(e)>e.commander?.phase)){
   if(!(e.remnantWhole&&r.remnantBattle?.coreChain?.chain==='fists'&&r.remnantBattle.coreChain.stage==='recover'))e.opening=Math.max(0,e.opening-dt);
   continue;
  }
  if(!coordinateAttack(e,r)){if(s.entryGrace<=0)moveWaitingEnemy(e,p,r,dt);continue;}
  if(s.entryGrace>0)continue;
  if(e.variant==='demon')continue;
  if(updateSkeleton(e,p,r,dt,s.projectiles,(raw,source,kind,origin)=>hurt(raw,source,kind,origin),()=>runRandom(s)))continue;
  if(supportTypes.includes(e.type)){updateSupportCaster(e,p,r,dt,s.projectiles);continue;}
  if(e.type==='ossuaryMinion'){updateSupportMinion(e,p,r,dt,(raw,source,kind,origin)=>hurt(raw,source,kind,origin));continue;}
  if(e.type==='pursuer'){updatePursuer(e,p,r,dt,(raw,source,kind,origin)=>hurt(raw,source,kind,origin));continue;}
  if(updateHighFloorEnemy(e,p,r,dt,s.projectiles,raw=>hurt(raw,enemyName(e)+' 고유 공격',null,e)))continue;
  const melee=updateEnemyMelee(e,p,r.obstacles,dt*frostAttackRate(e));if(melee.handled){hurt(melee.damage,enemyName(e)+' 근접 타격',null,e);continue;}
  if(e.variant==='commander'){updateCommander(e,p,r,dt,s.projectiles,(raw,source)=>hurt(raw,source));continue;}
  if(infernalTypes.includes(e.type)){updateInfernal(e,p,r,dt,s.projectiles,(raw,source)=>hurt(raw,source));continue;}
  if(e.variant==='king'||upperTypes.includes(e.type)){updateUpper(e,p,r,dt,s.projectiles,raw=>hurt(raw,enemyName(e)+' 암흑 공격'));continue;}
  if(e.variant==='slime'||e.type==='flower'){updatePoisonEnemy(e,p,r,dt,s.projectiles);continue;}
  if(e.variant==='prism'){hurt(updatePrism(e,p,r.obstacles,dt,s.projectiles),'프리즘 광선','laser');continue;}
  if(['boss','archer','scatter'].includes(e.type)){hurt(updatePattern(e,p,r.obstacles,dt,s.projectiles,s.key),enemyName(e)+(e.pattern==='charge'?' 돌진':e.pattern==='cleave'?' 전방 베기':' 내려찍기'));continue;}
  if(e.type==='laser'||e.type==='ricochet'){hurt(updateRanged(e,p,r.obstacles,dt,s.projectiles,s.key),enemyName(e)+' 광선',e.type==='laser'?'laser':null);continue;}
  if(returnEnemyTypes.includes(e.type)){hurt(updateReturnEnemy(e,p,r.obstacles,dt,s.projectiles),enemyName(e)+' 돌진');continue;}
  if(e.type==='brute'){const jumping=e.phase==='air';hurt(updateBrute(e,p,r.obstacles,dt,s.key),jumping?'도약 거인 점프 착지':'도약 거인 근접 공격',jumping?'bruteJump':null);continue;}
  e.cd-=dt;const profile=attackProfile(e);let a=steering(e,p,r.obstacles,18),speed=e.type==='chaser'&&!s.key&&!r.tutorial?65:52;
  if(e.type==='charger'){const charge=chargeProfile(e);if(e.cd<charge.duration+charge.warning&&e.chargeAngle===undefined){e.chargeAngle=Math.atan2(p.y-e.y,p.x-e.x);e.chargeHit=false;}if(e.cd<charge.duration){a=e.chargeAngle??a;speed=charge.speed;}else speed=e.cd<charge.duration+charge.warning||chargerRecovering(e)?0:35;}
  speed*=enemyMovementScale(e);const beforeMove={x:e.x,y:e.y};moveBody(e,Math.cos(a)*speed*dt,Math.sin(a)*speed*dt,r.obstacles,18);if(e.type==='charger'&&e.chargeAngle!==undefined&&e.cd<chargeProfile(e).duration&&segmentBlocked(beforeMove,{x:beforeMove.x+Math.cos(a)*speed*dt,y:beforeMove.y+Math.sin(a)*speed*dt},r.obstacles,18)){openGuard(e,1.1);delete e.chargeAngle;e.cd=Math.max(1.5,chargeProfile(e).duration+chargeProfile(e).warning+chargeProfile(e).recovery);continue;}e.x=Math.max(40,Math.min(920,e.x));e.y=Math.max(60,Math.min(480,e.y));
  if(e.cd<=0){e.cd=Math.max(2.3*ENEMY_COOLDOWN_FACTOR*profile.recovery,e.type==='charger'?chargeProfile(e).duration+chargeProfile(e).warning+chargeProfile(e).recovery:0);delete e.chargeAngle;}
  if(e.type==='chaser')hurt(updateChaserAttack(e,p,r.obstacles,dt,warningCount(r,e)<2),enemyName(e)+' 단검 베기',null,e);
  else if(e.type==='charger'&&!e.chargeHit&&e.chargeAngle!==undefined&&e.cd<chargeProfile(e).duration&&distance(e,p)<32&&!segmentBlocked(e,p,r.obstacles,0)){hurt(18,enemyName(e)+' 돌진 충돌',null,e);e.chargeHit=true;}
 }
 hitOrigin=null;
 for(const e of r.enemies)if(!weaponContactReplaced(e)&&!(['charge','cleave'].includes(e.pattern)&&['dash','recover','warning'].includes(e.attackPhase))&&!chargerRecovering(e)&&e.hp>0&&!enemyAirborne(e)&&!(e.spawnGrace>0)&&!(e.counterReason&&e.opening>0)&&!r.enemies.some(n=>n.kingTransition>0)&&!e.darkAttack?.moving&&distance(e,p)<enemyRadius(e)+14&&!segmentBlocked(e,p,r.obstacles,0))hurt(9,enemyName(e)+' 접촉',null,e);
 // A lethal hit ends the simulation before drops or life-steal can heal the player.
 if(p.hp<=0){events.push('dead');return {events,effects,damageResults:drainDamageResults(s)};}
 for(const b of s.projectiles){
  if(b.life<=0)continue;
  if(b.skeletonShot&&!r.enemies.some(e=>e.variant==='king'&&e.id===b.skeletonOwner&&e.hp>0&&e.shadowBoss!==1)){b.life=0;continue;}
  if(b.ricochet){const bounces=b.bounces,hit=advanceRicochet(b,dt,r.obstacles,p);if(b.source==='봉인 코가면 반사탄'&&b.bounces<bounces){events.push('remnantRicochet');effects.push({groundBurst:true,hostileBurst:true,x:b.x,y:b.y,r:28,t:.24,duration:.24,color:'#7ed4ae'});}if(hit)hurt(9,b.source||'반사탄',null,{x:p.x-b.vx,y:p.y-b.vy});if(p.hp<=0)break;continue;}
  let travelDt=dt;if(b.delay>0){travelDt=Math.max(0,dt-b.delay);b.delay=Math.max(0,b.delay-dt);if(b.delay>0)continue;if(!b.enemy)events.push(b.turretShot?'crossbowRepeat':'repeatShot');if(b.turretShot){const w=b.weapon||p;effects.push({turretMuzzle:true,x:b.x,y:b.y,angle:Math.atan2(b.vy,b.vx),color:w.fire?'#efaa78':w.frost?'#a9deee':w.poison?'#b4d68b':w.chain?'#cdb6ed':'#e4cf9d',t:.09,duration:.09});}if(!b.turretShot){b.x=p.x;b.y=p.y;}}if(!b.enemy)steerArrow(b,r.enemies,r.obstacles,travelDt,segmentBlocked);
  if(b.demonCurve){const turn=b.demonCurve*travelDt,c=Math.cos(turn),sin=Math.sin(turn),vx=b.vx;b.vx=vx*c-b.vy*sin;b.vy=vx*sin+b.vy*c;}
  const next={x:b.x+b.vx*travelDt,y:b.y+b.vy*travelDt};b.life-=travelDt;
  if(b.enemy){const wind=collisionTime(b,next,p,26);if(wind!==Infinity){const point={x:b.x+(next.x-b.x)*wind,y:b.y+(next.y-b.y)*wind};if(!segmentBlocked(b,point,r.obstacles,3)&&consumeGaleProjectile(s,b,point,effects))continue;}const t=collisionTime(b,next,p,15);if(t!==Infinity&&!segmentBlocked(b,{x:b.x+(next.x-b.x)*t,y:b.y+(next.y-b.y)*t},r.obstacles,3)){const before=p.hp;hurt(b.damage??10,b.source||'적 탄환',null,{x:p.x-b.vx,y:p.y-b.vy});if(b.frostArrow&&p.hp<before)p.frostSlow=Math.max(p.frostSlow||0,1.35);b.life=0;}}
  else{
   bindCriticalRun(s,r.enemies);const candidates=r.enemies.filter(e=>e.hp>0&&!enemyAirborne(e)&&!b.hit.includes(e.id)).map(e=>({e,t:collisionTime(b,next,e,enemyRadius(e))})).filter(h=>h.t!==Infinity).sort((a,b)=>a.t-b.t);
   for(const {e,t} of candidates){if(e.hp<=0)continue;const impact={x:b.x+(next.x-b.x)*t,y:b.y+(next.y-b.y)*t};if(segmentBlocked(b,impact,r.obstacles,3))break;if(b.passive){passiveHit(s,b,e);b.hit.push(e.id);b.life=0;break;}const shotPlayer=b.weapon||p;const elementContacts=elementHitEffects(b.frostShard?{frost:shotPlayer.frost,evolutions:shotPlayer.evolutions}:shotPlayer,impact,{x:impact.x-b.vx,y:impact.y-b.vy},b.elemental!==false,!!b.frostShard);effects.push(...elementContacts);const targetHpBefore=e.hp;const before=r.enemies.reduce((sum,e)=>sum+Math.max(0,e.hp),0);const arrowHits=hitEnemy(b.frostShard?{...shotPlayer,fire:0,poison:0,chain:0,frost:shotPlayer.frost,frostShardAttack:true}:shotPlayer,e,r.enemies,r.obstacles,(b.damageScale??1)*(b.frostShard?(b.shardBoost??1):1),b.frostShard?true:b.elemental!==false,r,{x:b.x-b.vx*.001,y:b.y-b.vy*.001},{projectile:b,venomPrimary:!!b.primary,primary:!!b.primary&&b.elemental!==false,focused:!!b.focused&&b.elemental!==false});if(arrowHits.some(f=>f.precisionStyle==="execution"))s.attack*=.35;effects.push(...arrowHits);if(e.hp<targetHpBefore){const arrowImpact=arrowImpactEffect(b,impact,elementContacts);if(arrowImpact)effects.push(arrowImpact);}metrics.damageDealt+=before-r.enemies.reduce((sum,e)=>sum+Math.max(0,e.hp),0);if(shotPlayer.frost)e.frostWeapon=b.weapon;if(b.turretShot)metrics.ultimateDamage=(metrics.ultimateDamage||0)+before-r.enemies.reduce((sum,e)=>sum+Math.max(0,e.hp),0);b.elemental=false;b.hit.push(e.id);if(b.pierce--<=0){b.life=0;break;}if(s.generationVersion>=29&&turnStormArrow(b,shotPlayer,impact,r.enemies,(a,target)=>segmentBlocked(a,target,r.obstacles,3))){next.x=impact.x;next.y=impact.y;break;}}
  }
  if(segmentBlocked(b,next,r.obstacles,3))b.life=0;b.x=next.x;b.y=next.y;if(p.hp<=0)break;
 }
 effects.push(...enemyHitEffects(enemyHealthBefore,r.enemies));
 s.projectiles=s.projectiles.filter(b=>b.life>0&&roomProjectileInside(r,b));
 if(p.hp<=0){events.push('dead');return {events,effects,damageResults:drainDamageResults(s)};}
 r.nextEnemyId=Math.max(r.nextEnemyId||0,...r.enemies.map(e=>e.id+1));
 resolveFireFields(r);cleanupSupportMinions(r);cleanupKingSkeletons(r,s.projectiles);
 tickBloodContract(s,r,dt,effects);
 const defeated=r.enemies.filter(e=>e.hp<=0);r.enemies=r.enemies.filter(e=>e.hp>0);if(defeated.length&&!r.enemies.some(e=>!e.summoned))silenceSealEngine(s,r);
 const remnantEvent=advanceRemnantHunt(s,r,defeated);
 if(remnantEvent)events.push(remnantEvent);
 if(remnantEvent==='remnantFragment'){
  const origin=r.remnantBattle.version===2?remnantAltar:defeated[0];
  dropXp(s,r,origin,80,'elite');
  effects.push({x:p.x,y:p.y-45,t:1.5,color:'#ead6a3',text:'봉인조각 +1'});
 }
 if(r.demon&&advanceDemonPhase(r,s.projectiles))events.push('demonPhase');
 for(const e of defeated){
  if(destroyPoisonNest(r,e)){effects.push({x:e.x,y:e.y,r:38,t:.3,duration:.3,color:'#a5aa69',groundBurst:true});continue;}
  if(e.skeletonCleanup)continue;
  recordRankingDefeat(s,e);recordSupportDefeat(s,r,e);
  effects.push(enemyDeathEffect(e,!!s.key,enemyHealthBefore.get(e)));
  const shardStart=s.projectiles.length;frostShatter(e.frostWeapon||p,e,s.projectiles);if(e.frostWeapon)for(const shard of s.projectiles.slice(shardStart)){shard.weapon=e.frostWeapon;shard.turretShot=true;}if(!e.selfDestruct&&e.shadowBoss!==1&&!e.shadowEscort)recordDefeat(s,e);
  if(e.shadowBoss===1&&splitSlime(e,r,p,()=>runRandom(s)))continue;if(e.summoned){eliteDeath(e,r);continue;}
  if(rewardPursuer(s,r,e,effects))events.push('pursuerReward');
  const specialReward=rewardSpecialEncounter(s,r,e,effects);if(specialReward)events.push(specialReward);
  if(splitSlime(e,r,p,()=>runRandom(s)))continue;
  if(e.type!=='boss')dropEssences(s,r,e);
  if(e.chestBoss){s.kills++;continue;}
  if(eliteDeath(e,r)&&!r.elitePotionDropped){r.elitePotionDropped=true;r.potionDropped=true;if(monsterPotionReward(s,r,e,()=>runRandom(s))==='potion')events.push('eliteReward');}
  s.kills++;
  if(e.type!=='boss'&&killRecovery(s,r,false,()=>runRandom(s),e))events.push('potion');
  if(e.type!=='boss'&&!(r.gate&&e.gateTitle)&&dropXp(s,r,e,enemyXpReward(e),e.elite||e.trialChampion||e.gateTitle||e.type==='pursuer'?'elite':'normal')==='elite')events.push('xpElite');
 }
 if(r.gate&&!s.key&&defeated.length&&r.enemies.length===1){r.enemies[0].cd=Math.min(r.enemies[0].cd,.4);r.enemies[0].gateFury=true;}
 if(r.gate&&!r.used&&defeated.length&&!r.enemies.length){r.used=true;r.gateBanner=3;if(dropXp(s,r,defeated.find(e=>e.gateTitle)||defeated[0],Math.max(0,gateBossXpReward(s.floor)-(r.xpDroppedTotal||0)),'boss')==='boss')events.push('xpBoss');offerRelics(s,r);events.push('gateReward');}
 if(defeated.some(e=>e.type==='boss'&&!e.summoned&&(e.remnantHuntVersion!==1||r.remnantSeal&&r.remnantBattle?.stage==='done'))&&!r.enemies.some(e=>e.type==='boss')){const boss=defeated.find(e=>e.type==='boss');dropEssences(s,r,boss);if(boss.chestBoss){r.used=true;offerRelics(s,r);}}
 if(r.type==='boss'&&defeated.some(e=>e.type==='boss'&&!e.chestBoss)&&!r.enemies.some(e=>e.type==='boss')&&!r.used){
  r.enemies=r.enemies.filter(e=>!e.summoned);r.hazards=[];r.blasts=[];s.projectiles=[];if(r.demon?.pressureVersion===1){clearDemonSpecials(r);p.actionStun=0;p.electricGrace=0;}
  completeBossRecord(s);if(dropXp(s,r,defeated.find(e=>e.type==='boss'&&!e.chestBoss),bossXpReward(s.floor),'boss')==='boss')events.push('xpBoss');events.push(bossDefeated(s));
 }
 while(p.xp>=xpRequired(p.level)){p.xp-=xpRequired(p.level);p.level++;s.pendingLevels++;(s.levelQueue??=[]).push(p.level);}

 syncUnlocks(s);
 if(r.tutorial&&!s.key&&!r.enemies.length)s.tutorialComplete=true;
 if(r.chestBattle==='active'&&!r.enemies.some(e=>!e.summoned)){r.chestBattle='done';r.enemies=[];r.hazards=[];s.projectiles=[];}
 if(r.trialState==='active'&&!r.enemies.length){r.trialState='reward';prepareTrialLoot(s);events.push('trialReward');}
 if(!s.key&&shrineLocked(r)&&!r.enemies.length){prepareIncantations(s);events.push('incantation');}
 if(s.key&&releaseReturnSeal(r))events.push('returnUnlock');
 if(defeated.length&&!r.enemies.length)events.push('roomClear');
 if(s.pendingLevels)events.push('level');return {events,effects,damageResults:drainDamageResults(s)};
}

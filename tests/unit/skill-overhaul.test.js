import test from 'node:test';import assert from 'node:assert/strict';
import {newRun,currentRoom,advanceClock} from '../../src/game/engine.js';
import {stepRun,enterRoom} from '../../src/game/simulation.js';
import {castRoll,tickRoll,tickRollMines,rollProfile,rollImmune,rollAction} from '../../src/combat/roll.js';
import {syncUnlocks,utilityAvailable,migrateSkillOverhaul} from '../../src/progression/skill-overhaul.js';
import {levelChoices,applySkill,xpRequired,hitEnemy,skills,skillOfferWeight} from '../../src/progression/progression.js';
import {chooseUtility,castUtility,tickBloodContract} from '../../src/combat/utility.js';
import {encodeSave,parseSave} from '../../src/persistence/storage.js';
import {tickFairyKing} from '../../src/combat/fairy-king.js';
import {castUltimate,tickRain} from '../../src/combat/abilities.js';
import {grantRelic,offerRelics} from '../../src/progression/relics.js';
import {takeDamage} from '../../src/combat/survival.js';
const fight=()=>{const s=newRun(85);currentRoom(s).enemies=[];currentRoom(s).obstacles=[];s.attack=99;s.entryGrace=0;return s;};
const cleared=(s,n)=>{for(const f of s.floors.filter(f=>f.some(r=>r.type==='boss')).slice(0,n))f.find(r=>r.type==='boss').used=true;};

test('defense stance is a one-rank level skill and rolls only after existing shields',()=>{
 let s=fight();
 assert.ok(skills.some(k=>k.id==='defenseStance'&&k.name==='방어 자세'));
 assert.ok(applySkill(s.player,'defenseStance'));
 assert.equal(applySkill(s.player,'defenseStance'),false);
 s.randomState=1972;s.player.armor=2;
 assert.equal(takeDamage(s,20),'blocked');
 assert.equal(s.randomState,1972);
 assert.equal(s.defenseStanceCooldown,undefined);
 advanceClock(s,1,false);
 assert.equal(takeDamage(s,20),'defenseStance');
 assert.equal(s.player.hp,5);
 s=parseSave(encodeSave(s));
 assert.equal(s.defenseStanceCooldown,8);
 advanceClock(s,1,false);
 s.randomState=1972;
 assert.equal(takeDamage(s,20),'hurt');
 assert.equal(s.randomState,1972);
 advanceClock(s,7,false);
 assert.equal(s.defenseStanceCooldown,0);
 assert.equal(takeDamage(s,20),'defenseStance');
});

test('mines detonate at one second, keep their damage, and legacy remaining time caps once',()=>{
 const s=fight(),r=currentRoom(s);s.player.critChance=0;s.player.rollMastery=1;s.player.evolutions={rollMastery:'mines'};castRoll(s,{x:1,y:0});tickRoll(s,r,.01,[]);
 assert.equal(r.rollMines.length,1);assert.equal(r.rollMines[0].time,1);const mine=r.rollMines[0],damage=mine.damage;
 const enemy={id:0,type:'archer',x:mine.x,y:mine.y,hp:1000,max:1000,cd:99,balanceVersion:1};r.enemies=[enemy];
 tickRollMines(s,r,.99,[]);assert.equal(enemy.hp,1000);assert.equal(r.rollMines.length,1);
 tickRollMines(s,r,.011,[]);assert.equal(r.rollMines.length,0);assert.equal(enemy.hp,1000-damage);
 r.rollMines=[{...mine,time:2.8},{...mine,time:.25}];migrateSkillOverhaul(s);assert.deepEqual(r.rollMines.map(m=>m.time),[1,.25]);migrateSkillOverhaul(s);assert.deepEqual(r.rollMines.map(m=>m.time),[1,.25]);
});

test('only fairy acquisition weights decrease slightly while the king and owned blade retain their rules',()=>{
 const s=fight();for(const id of ['sunFairy','snowFairy','stormFairy'])assert.equal(skillOfferWeight(s.player,skills.find(k=>k.id===id)),.28);
 assert.equal(skillOfferWeight(s.player,skills.find(k=>k.id==='fairyKing')),.12);
 s.player.aura=1;assert.equal(skillOfferWeight(s.player,skills.find(k=>k.id==='aura')),1);
 Object.assign(s.player,{level:15,mainSkill:'fire',fire:1,sunFairy:1,snowFairy:1,stormFairy:1});s.pendingLevels=1;s.levelQueue=[15];assert.ok(levelChoices(s,()=>.5).some(k=>k.id==='fairyKing'));
});
test('roll travels continuously, freezes with pause, survives save, ends at140 and does not create post-roll immunity',()=>{let s=fight();assert.ok(castRoll(s,{x:1,y:0}));assert.equal(s.player.x,480);assert.equal(s.dodge,4);tickRoll(s,currentRoom(s),.14,[]);assert.equal(s.player.x,550);assert.ok(rollImmune(s));const paused=JSON.stringify(s.roll);advanceClock(s,1,true);assert.equal(JSON.stringify(s.roll),paused);s=parseSave(encodeSave(s));tickRoll(s,currentRoom(s),.14,[]);assert.equal(s.player.x,620);assert.equal(s.roll,undefined);assert.equal(s.invulnerable,0);assert.equal(castRoll(s,{x:1,y:0}),false);});
test('roll avoids a live projectile and checks walls for every movement segment',()=>{const s=fight(),r=currentRoom(s);r.obstacles=[{x:540,y:200,w:20,h:200,type:'rock'}];s.projectiles=[{x:490,y:300,vx:0,vy:0,life:1,hit:[],enemy:true}];castRoll(s,{x:1,y:0});for(let i=0;i<20;i++)stepRun(s,1/60);assert.equal(s.player.hp,5);assert.ok(s.player.x<=526);assert.equal(s.roll,undefined);});
test('roll branches deal once and place timed mines only in their own room',()=>{for(const kind of ['mines','slash','swift']){const s=fight(),r=currentRoom(s);s.player.rollMastery=1;s.player.evolutions={rollMastery:kind};r.enemies=[{id:0,type:'archer',x:540,y:300,hp:1000,max:1000,cd:99,balanceVersion:1}];castRoll(s,{x:1,y:0});for(let i=0;i<20;i++)tickRoll(s,r,1/60,[]);if(kind==='mines'){assert.equal(r.rollMines.length,3);assert.ok(r.rollMines[2].x>r.rollMines[1].x);enterRoom(s);assert.equal(r.rollMines.length,0);}if(kind==='slash')assert.equal(r.enemies[0].hp,936.25);if(kind==='swift')assert.equal(s.dodge,3.5);assert.doesNotThrow(()=>parseSave(encodeSave(s)));}});
test('roll action follows learned evolution immediately and after saved-run resume',()=>{
 let s=fight();assert.equal(rollAction(s.player).name,'구르기');assert.equal(rollAction(s.player).icon,'roll');
 for(const [kind,name] of [['slash','일섬'],['mines','잔영 지뢰'],['swift','질풍 회피']]){s.player.rollMastery=1;s.player.evolutions={rollMastery:kind};delete s.slashCharges;delete s.slashChargeRank;s=parseSave(encodeSave(s));assert.equal(rollAction(s.player).name,name);assert.equal(rollAction(s.player).icon,'rollMastery:'+kind);assert.equal(rollProfile(s.player).kind,kind);}
});
test('old immunity relic remains a short roll bonus and cooldown has a hard lower bound',()=>{const s=fight();grantRelic(s.player,'afterimage');assert.ok(rollProfile(s.player).invulnerability<=.3);s.player.hexes={blink:.01};assert.equal(rollProfile(s.player).cooldown,2.5);});
test('free unlocks require both the intended boss and level without consuming normal choices',()=>{const s=fight();s.player.level=20;s.pendingLevels=3;assert.equal(utilityAvailable(s),false);syncUnlocks(s);assert.equal(s.player.ultimate,0);cleared(s,1);assert.ok(utilityAvailable(s));syncUnlocks(s);assert.equal(s.player.ultimate,0);cleared(s,2);syncUnlocks(s);assert.equal(s.player.ultimate,1);assert.equal(s.pendingLevels,3);assert.equal(applySkill(s.player,'ultimate'),false);});
test('fairy king stays guaranteed through reroll, saved stale choices and declining the offer',()=>{let s=fight();Object.assign(s.player,{level:15,mainSkill:'fire',fire:1,sunFairy:1,snowFairy:1,stormFairy:1});s.pendingLevels=2;s.levelQueue=[14,15];for(const reroll of [false,true])assert.ok(levelChoices(s,()=>.5,reroll).some(k=>k.id==='fairyKing'));s.choices=['haste','power','pierce'];s=parseSave(encodeSave(s));assert.ok(levelChoices(s).some(k=>k.id==='fairyKing'));assert.ok(applySkill(s.player,'fairyKing'));s.choices=null;assert.ok(!levelChoices(s).some(k=>k.id==='fairyKing'));});
test('migration refunds capped levels once, preserves learned utilities, and removes duplicate fairy relics',()=>{const s=fight();delete s.skillOverhaulVersion;s.player.pierce=3;s.player.frost=4;s.player.utility='guardian';s.player.evolutions={pierce:'depth',haste:'tempo'};s.player.relics=['sunFairy','snowFairy'];s.player.level=9;s.pendingLevels=0;migrateSkillOverhaul(s);assert.equal(s.pendingLevels,2);assert.equal(s.player.pierce,2);assert.equal(s.player.frost,3);assert.equal(s.player.sunFairy,1);assert.deepEqual(s.player.relics,[]);assert.equal(s.player.utility,'guardian');migrateSkillOverhaul(s);assert.equal(s.pendingLevels,2);assert.doesNotThrow(()=>parseSave(encodeSave(s)));});
test('all legacy snapshots and saved repeat rewards remain loadable before and after one migration',()=>{const s=fight();delete s.skillOverhaulVersion;s.player.level=10;s.player.evolutions={pierce:'impact',haste:'stride'};currentRoom(s).chestReward={id:'support',skill:'repeat'};const a=parseSave(encodeSave(s));assert.equal(a.player.evolutions.pierce,undefined);assert.doesNotThrow(()=>parseSave(encodeSave(a)));});
test('blood pact shares a two-heart cap across kills and boss damage, excluding summons, and cannot revive',()=>{const s=fight(),r=currentRoom(s);cleared(s,1);s.player.level=5;s.player.hp=1;chooseUtility(s,'firstAid');r.enemies=[{id:0,type:'boss',hp:1000,max:1000}];castUtility(s);r.enemies[0].hp=900;tickBloodContract(s,r,.01,[]);assert.equal(s.player.hp,2);r.enemies.push(...Array.from({length:5},(_,id)=>({id:id+1,type:'archer',hp:0,max:1})));tickBloodContract(s,r,.01,[]);assert.equal(s.player.hp,3);r.enemies[0].hp=500;tickBloodContract(s,r,.01,[]);assert.equal(s.player.hp,3);s.player.hp=0;tickBloodContract(s,r,.01,[]);assert.equal(s.player.hp,0);});
test('awakening costs one heart without triggering shields or invulnerability and refuses the last heart',()=>{const s=fight();cleared(s,1);s.player.level=5;chooseUtility(s,'focus');assert.equal(castUtility(s),'focus');assert.equal(s.player.hp,4);assert.equal(s.invulnerable,0);assert.equal(s.player.focusTime,7);assert.doesNotThrow(()=>parseSave(encodeSave(s)));s.utilityCooldown=0;s.player.hp=1;assert.equal(castUtility(s),false);});
test('king laser has bounded damage, respects walls, and does not recursively emit arrows or elements',()=>{for(const wall of [false,true]){const s=fight(),r=currentRoom(s);s.player.fairyKing=1;s.fairyKingClock=0;r.enemies=[{id:0,type:'archer',x:580,y:280,hp:1000,max:1000}];if(wall)r.obstacles=[{x:525,y:230,w:20,h:100,type:'rock'}];for(let i=0;i<60;i++)tickFairyKing(s,r,1/60);assert.ok(wall?r.enemies[0].hp===1000:Math.abs(r.enemies[0].hp-(1000-17*1.15*6))<1e-7);assert.equal(s.projectiles.length,0);assert.doesNotThrow(()=>parseSave(encodeSave(s)));}});
test('bow mastery changes direct damage but not fire explosion and midgame xp is reduced',()=>{const hits=[];for(const power of [0,5]){const a={id:0,type:'archer',x:100,y:100,hp:1000,max:1000},b={id:1,type:'archer',x:110,y:100,hp:1000,max:1000};hitEnemy({x:0,y:100,damage:20,fire:1,power},a,[a,b]);hits.push([1000-a.hp,1000-b.hp]);}assert.ok(hits[1][0]>hits[0][0]);assert.equal(hits[1][1],hits[0][1]);assert.equal(xpRequired(4),162);assert.equal(xpRequired(10),304);});
test('rain applies six scaled pulses, has no off-region damage and survives midcast save',()=>{let s=fight(),r=currentRoom(s);s.player.ultimate=1;s.player.evolutions={ultimate:'burst'};r.enemies=[{id:0,type:'archer',x:580,y:300,hp:1000,max:1000,cd:99,balanceVersion:1},{id:1,type:'archer',x:900,y:400,hp:1000,max:1000,cd:99,balanceVersion:1}];castUltimate(s);tickRain(s,.6);s=parseSave(encodeSave(s));r=currentRoom(s);tickRain(s,1.2);assert.equal(r.enemies[0].hp,490);assert.equal(r.enemies[1].hp,1000);assert.equal(r.arrowRain,null);});
test('new fairy skills never appear in randomly offered relic pools',()=>{const s=fight();for(let i=0;i<20;i++){s.room=i%s.floors[0].length;const r=currentRoom(s);delete r.relicOffers;offerRelics(s,r);assert.ok(r.relicOffers.every(id=>!['sunFairy','snowFairy','stormFairy'].includes(id)));}});

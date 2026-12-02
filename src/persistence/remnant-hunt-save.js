import {REMNANT_PARTS,REMNANT_SPLIT_REVEAL_TIME,REMNANT_SUMMON_TIME,remnantEscortTypes,remnantOwnsAttack,remnantPartCount,remnantReachableRooms} from '../world/remnant-hunt.js';
import {remnantPartAttacks} from '../combat/remnant-part-attacks.js';
import {coreChains,coreDurations,coreRecovery} from '../combat/remnant-core-attacks.js';

function checkCoreAttack(a,check,number){
 check(a&&Object.hasOwn(coreDurations,a.kind)&&number(a.x,0,960)&&number(a.y,0,540)&&number(a.aim,-Math.PI,Math.PI));
}
export function validateRemnantHunt(s,check,number){
 const rooms=s.floors[7],marked=s.floors.flat().filter(r=>r.remnantSeal||r.remnantPart||r.remnantBattle||r.enemies.some(e=>e.remnantHuntVersion!==undefined));
 if(s.remnantHuntVersion===undefined){check(marked.length===0);return;}
 check(s.remnantHuntVersion===1&&s.bossLayoutVersion===1&&!!rooms);
 const boss=rooms.find(r=>r.type==='boss'),seal=boss?.remnantSeal;
 check([1,2].includes(seal?.version)&&Array.isArray(seal.rooms)&&seal.rooms.length===5&&new Set(seal.rooms).size===5);
 const paired=seal.version===2;
 const reachable=remnantReachableRooms(rooms);
 check(seal.rooms.every(i=>Number.isInteger(i)&&reachable.includes(i)));
 check(Array.isArray(seal.defeated)&&seal.defeated.length<=5&&new Set(seal.defeated).size===seal.defeated.length&&seal.defeated.every(p=>REMNANT_PARTS.includes(p)));
 check(marked.every(r=>rooms.includes(r)&&(r===boss||seal.rooms.includes(rooms.indexOf(r)))));
 for(const [i,index] of seal.rooms.entries()){
  const r=rooms[index],part=REMNANT_PARTS[i];check(r.remnantPart===part&&r.type==='normal'&&!!r.remnantBattle);
  const defeated=seal.defeated.includes(part),stage=r.remnantBattle.stage;
  check((paired?['sealed','summoning','hunt','done']:['hunt','done']).includes(stage)&&defeated===(stage==='done'));
  if(!s.key)check(defeated?r.used&&!r.enemies.length:!r.used&&(paired||r.enemies.length===1&&r.enemies[0].part===part));
 }
 if(!boss.demonPending){check(seal.defeated.length===5&&!!boss.remnantBattle&&['whole','split','done'].includes(boss.remnantBattle.stage));check(boss.used===(boss.remnantBattle.stage==='done'));}
 else check(!boss.used&&!boss.remnantBattle&&boss.enemies.length===0);
 if(s.key)check(boss.used&&seal.defeated.length===5);
 for(const r of marked){
  if(r.remnantSeal)check(r===boss);
  const d=r.remnantBattle;if(!d)continue;
  check(d.version===(paired?2:undefined)&&Number.isSafeInteger(d.turn)&&number(d.turn,0,1000000));
  const summoning=d.stage==='summoning',dormant=summoning||d.stage==='sealed';
  if(summoning)check(number(d.summonTime,0,REMNANT_SUMMON_TIME)&&d.summonTime>0);else check(d.summonTime===undefined);
  check(Array.isArray(d.attacks)&&d.attacks.length<=2&&Array.isArray(d.flashes)&&d.flashes.length<=5&&d.partClocks&&typeof d.partClocks==='object'&&!Array.isArray(d.partClocks));
  for(const [part,n] of Object.entries(d.partClocks))check((paired?/^[0-7]$/.test(part):[...REMNANT_PARTS,'core'].includes(part))&&number(n,0,3));
  const actors=r.enemies.filter(e=>e.remnantHuntVersion===1);
  const whole=paired&&d.stage==='whole';
  if(d.splitReveal!==undefined){const v=d.splitReveal;check(paired&&d.stage==='split'&&v&&number(v.x,0,960)&&number(v.y,0,540)&&number(v.time,0,REMNANT_SPLIT_REVEAL_TIME)&&v.time>0);}
  for(const e of actors)if(e.remnantWhole!==undefined)check(whole&&e.part==='core'&&e.remnantWhole===true);
  for(const e of actors)if(e.remnantPartArt!==undefined)check(paired&&['hunt','split'].includes(d.stage)&&e.part!=='core'&&e.remnantPartArt===true);
  for(const e of r.enemies)if(e.remnantSplitPart!==undefined)check(paired&&d.stage==='split'&&e.remnantHuntVersion===1&&e.remnantSplitPart===true);
  if(d.lastCoreChain!==undefined)check(whole&&Object.hasOwn(coreChains,d.lastCoreChain));
  if(d.coreFlash!==undefined){check(whole);checkCoreAttack(d.coreFlash,check,number);check(number(d.coreFlash.time,0,.22));}
  if(d.coreChain!==undefined){
   const c=d.coreChain;
   check(whole&&c&&Object.hasOwn(coreChains,c.chain)&&[0,1].includes(c.step)&&['windup','gap','recover'].includes(c.stage)&&d.attacks.length===0);
   if(c.stage==='windup'){
    checkCoreAttack(c.attack,check,number);
    check(c.attack.kind===coreChains[c.chain][c.step]&&number(c.attack.time,0,coreDurations[c.attack.kind])&&c.time===undefined);
   }else check(c.step===1&&!c.attack&&number(c.time,0,c.stage==='gap'?.38:coreRecovery[c.chain]));
  }
  const special=paired&&['hunt','split'].includes(d.stage);
  if(d.partTurns!==undefined)check(special&&d.partTurns&&typeof d.partTurns==='object'&&!Array.isArray(d.partTurns)&&Object.entries(d.partTurns).every(([key,value])=>/^[0-7]$/.test(key)&&[0,1].includes(value)));
  if(d.grab!==undefined)check(special&&d.grab&&actors.some(e=>e.id===d.grab.ownerId&&e.part==='mouth')&&number(d.grab.time,0,.7)&&d.grab.time>0);
  if(d.spit!==undefined)check(special&&d.spit&&number(d.spit.time,0,.25)&&['x','tx'].every(k=>number(d.spit[k],0,960))&&['y','ty'].every(k=>number(d.spit[k],0,540)));
  if(d.noseTrail!==undefined)check(special&&Array.isArray(d.noseTrail)&&d.noseTrail.length<=10&&d.noseTrail.every(z=>number(z.x,0,960)&&number(z.y,0,540)&&number(z.time,0,2.4)));
  const footprints=(r.obstacles||[]).filter(o=>o.remnantFootprint!==undefined);
  check(footprints.length<=2&&footprints.every(o=>special&&o.type==='rock'&&o.w===48&&o.h===62&&number(o.remnantFootprint,0,3.2)&&o.remnantFootprint>0));
  if(!paired)check(new Set(actors.map(e=>e.part)).size===actors.length);
  check(!r.demon);
  if(dormant)check(paired&&r!==boss&&!r.enemies.length&&!d.attacks.length&&!d.flashes.length&&!Object.keys(d.partClocks).length);
  if(d.stage!=='done'&&!(paired&&d.stage==='hunt'))check(actors.length===r.enemies.length);
  if(d.stage==='hunt'){
   check(r!==boss&&r.enemies.length>0);
   if(paired){
    const count=remnantPartCount(r.remnantPart),escorts=remnantEscortTypes[r.remnantPart];
    check(actors.every(e=>e.part===r.remnantPart&&e.id<count)&&actors.length<=count);
    check(r.enemies.filter(e=>e.remnantHuntVersion!==1).every(e=>e.type===escorts[e.id-count]));
   }else check(actors.length===1&&actors[0].part===r.remnantPart);
  }
  if(d.stage==='whole')check(actors.length===1&&actors[0].part==='core');
  if(d.stage==='split'){
   check(actors.length>=1&&actors.length<=(paired?8:5)&&actors.every(e=>REMNANT_PARTS.includes(e.part)));
   if(paired)for(const part of REMNANT_PARTS)check(actors.filter(e=>e.part===part).length<=remnantPartCount(part));
  }
  if(d.stage==='done')check(actors.length===0&&d.attacks.length===0&&d.flashes.length===0);
  for(const e of r.enemies)if(e.remnantHuntVersion!==undefined)check(e.remnantHuntVersion===1&&e.type==='boss'&&e.variant==='demon'&&e.remnantVersion===1&&[...REMNANT_PARTS,'core'].includes(e.part));
  check(new Set(d.attacks.map(a=>a.owner)).size===d.attacks.length);
  for(const a of [...d.attacks,...d.flashes]){
   const legacy={core:['cleave','stomp','rush','nova'],hand:['fan'],foot:['rush','stomp'],eye:['ray'],nose:['rush'],mouth:['fan']};
   check(Object.hasOwn(legacy,a.owner)&&number(a.time,0,1.1));
   if(paired&&a.owner!=='core')check(Object.hasOwn(remnantPartAttacks[a.owner],a.kind)&&a.duration===remnantPartAttacks[a.owner][a.kind]);
   else check(legacy[a.owner].includes(a.kind)&&a.duration===(a.kind==='rush'?1:a.kind==='ray'?1.1:.85));
   for(const key of ['x','tx'])check(number(a[key],0,960));for(const key of ['y','ty'])check(number(a[key],0,540));check(number(a.aim,-Math.PI,Math.PI));
   check(paired?Number.isInteger(a.ownerId)&&number(a.ownerId,0,7):a.ownerId===undefined);
   if(d.attacks.includes(a))check(actors.some(e=>remnantOwnsAttack(e,a))&&a.time<=a.duration);
  }
 }
}

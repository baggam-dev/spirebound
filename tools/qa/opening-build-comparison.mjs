import {newRun,currentRoom} from '../../src/game/engine.js';
import {enterRoom,stepRun} from '../../src/game/simulation.js';
import {castRoll} from '../../src/combat/roll.js';
import {castUltimate} from '../../src/combat/abilities.js';

const builds = {
  ranged: {pierce:2, split:2, haste:1},
  iaido: {rollMastery:3, aura:2},
  summon: {sunFairy:1, snowFairy:1, stormFairy:1, ultimate:1, haste:1}
};

export function createOpeningBuildComparison(build,seed=42) {
  if(!Object.hasOwn(builds,build))throw new RangeError('Unknown opening comparison build');
  const run=newRun(seed,{campaign:'expanded',bossLayoutVersion:1,openingCombat:true});
  delete run.ranking;
  run.practice={kind:'openingBuildComparison',build,seed};
  run.floor=1;
  run.room=run.floors[1].findIndex(room=>room.x===1&&room.y===1&&room.type==='normal');
  if(run.room<0)throw new Error('Opening mixed encounter room is missing');
  const room=currentRoom(run);
  if(!room.enemies.some(e=>e.type==='charger')||!room.enemies.some(e=>e.type==='archer')){
    throw new Error('Opening mixed encounter formation is missing');
  }
  Object.assign(run.player,{x:480,y:402,level:8,mainSkill:'frost',frost:3,potions:1,...builds[build]});
  run.player.evolutions={frost:'deep'};
  if(build==='iaido')run.player.evolutions.rollMastery='slash';
  if(build==='summon')run.player.evolutions.ultimate='turret';
  run.tutorialComplete=true;
  enterRoom(run);
  return run;
}

// Advance the same production simulation from a local reviewer-supplied input.
export function tickOpeningBuildComparison(run,{x=0,y=0,roll=false,ultimate=false}={}) {
  if(run?.practice?.kind!=='openingBuildComparison'||run.ranking)throw new Error('Offline comparison run required');
  if(roll)castRoll(run,{x,y});
  if(ultimate)castUltimate(run);
  return stepRun(run,1/60,{x,y});
}

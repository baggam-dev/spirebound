import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,currentRoom} from '../../src/game/engine.js';
import {encodeSave,parseSave} from '../../src/persistence/storage.js';
import {openChest,prepareChest} from '../../src/progression/loot.js';
import {route} from '../../src/world/routes.js';

const options={campaign:'expanded',openingCombat:true,bossLayoutVersion:1,poisonNest:true,crossbowGallery:true};

test('5–6F forks keep the map and both approaches, and a cleared elite chest pays once after reload',()=>{
 const legacy=newRun(85,options);
 const run=newRun(85,{...options,expeditionForks:true});
 for(const floor of [4,5]){
  const rooms=run.floors[floor],legacyRooms=legacy.floors[floor];
  const [entry,guard,,,,trial]=rooms;
  assert.deepEqual(rooms.map(({x,y,type})=>[x,y,type]),legacyRooms.map(({x,y,type})=>[x,y,type]));
  assert.equal(guard.relicFork,true);
  assert.equal(trial.trainingFork,true);
  assert.ok(floor===4?trial.poisonNest:trial.crossbowGallery);
  assert.equal(guard.enemies.length,floor===4?6:7);
  assert.equal(guard.enemies[0].type,floor===4?'brute':'starKnight');
  assert.equal(guard.enemies[0].elite,'guardian');
  if(floor===5){assert.ok(guard.enemies.every(enemy=>enemy.formation==='siege'));assert.equal(guard.enemies[1].elite,'volley');}
  for(const branch of [guard,trial])assert.equal(Math.abs(branch.x-entry.x)+Math.abs(branch.y-entry.y),1);
  const goal=rooms.findIndex(room=>room.type==='up'||room.type==='boss');
  for(const skip of [guard,trial])assert.ok(route(rooms,0,goal,room=>room===skip?Infinity:1).length);
 }
 run.floor=4;run.room=1;run.floors[4][1].seen=true;
 assert.equal(openChest(run),false);
 currentRoom(run).enemies=[];
 const offer=prepareChest(run);
 assert.equal(offer.id,'relic');
 const loaded=parseSave(encodeSave(run));
 assert.deepEqual(prepareChest(loaded),offer);
 assert.equal(openChest(loaded),true);
 assert.equal(openChest(parseSave(encodeSave(loaded))),false);
});

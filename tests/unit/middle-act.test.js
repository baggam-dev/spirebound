import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun} from '../../src/game/engine.js';
import {route} from '../../src/world/routes.js';
import {useFountain} from '../../src/world/fountain.js';
import {encodeSave,parseSave} from '../../src/persistence/storage.js';

test('middle-act sanctuary is optional and saves its exhausted spring',()=>{
 const options={campaign:'expanded',bossLayoutVersion:1};
 const previous=newRun(85,options),run=newRun(85,{...options,middleAct:true});
 for(const floor of [3,6]){
  const rooms=run.floors[floor],rest=rooms[5];
  const goal=rooms.findIndex(room=>floor===3?room.type==='boss':room.gate);
  const direct=route(rooms,0,goal,room=>room===rest?Infinity:1);
  assert.deepEqual(rooms.map(({x,y})=>[x,y]),previous.floors[floor].map(({x,y})=>[x,y]));
  assert.equal(rooms.filter(room=>room.type==='fountain').length,1);
  assert.equal(rest.middleSanctuary,true);
  assert.equal(rest.enemies.length,0);
  assert.ok(direct.length>1);
  assert.equal(rooms[direct[1]].middleAdvance,floor===3?'prism':'gate');
 }
 run.floor=3;run.room=5;run.player.hp=1;
 assert.equal(useFountain(run),true);
 const loaded=parseSave(encodeSave(run));
 assert.equal(loaded.player.hp,4);
 assert.equal(useFountain(loaded),false);
});

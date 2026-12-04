import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun} from '../../src/game/engine.js';
import {revealOpeningReliquary} from '../../src/world/opening-act.js';
import {claimRelic} from '../../src/progression/relics.js';
import {encodeSave,parseSave} from '../../src/persistence/storage.js';

test('the opening act preserves the early map and makes the cleared reliquary a single choice',()=>{
 const options={campaign:'expanded',openingCombat:true,bossLayoutVersion:1};
 const legacy=newRun(85,options),run=newRun(85,{...options,openingAct:true});
 const layout=s=>s.floors.slice(0,3).map(rooms=>rooms.map(({x,y,type})=>[x,y,type]));
 assert.deepEqual(layout(run),layout(legacy));
 assert.equal(legacy.openingActVersion,undefined);
 const patrol=run.floors[0][1].enemies;
 assert.ok(patrol.some(e=>e.type==='archer'));
 assert.equal(patrol.reduce((n,e)=>n+e.xpReward,0),41);
 assert.ok(run.floors[1].some(room=>room.openingWarden&&room.type==='boss'));
 assert.equal(run.floors[2][1].obstacles.filter(o=>o.type==='wall').length,2);
 run.room=run.floors[0].findIndex(room=>room.openingReliquary);
 const room=run.floors[0][run.room];
 assert.equal(revealOpeningReliquary(run,room),false);
 room.enemies=[];
 Object.assign(run.player,{mainSkill:'precision',precision:1});
 assert.equal(revealOpeningReliquary(run,room),true);
 const loaded=parseSave(encodeSave(run));
 assert.deepEqual(loaded.floors[0][run.room].relicOffers,['lens','openingWhetstone','boots']);
 assert.equal(claimRelic(loaded,'lens'),true);
 assert.equal(claimRelic(loaded,'boots'),false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun} from '../../src/game/engine.js';
import {hitEnemy} from '../../src/progression/progression.js';
import {emitWeaponVolley} from '../../src/combat/weapon-projectiles.js';
import {precisionTarget} from '../../src/combat/precision.js';

function contact(branch,distance,{hp=1000,type='chaser',primary=true,summoned=false}={}){
 const player=newRun(85).player;
 Object.assign(player,{precision:3,damage:40,evolutions:{precision:branch}});
 const origin={x:120,y:200};
 const enemy={id:1,type,x:120+distance,y:200,hp,max:1000,precisionHits:1,summoned};
 const shots=[];
 emitWeaponVolley(shots,player,origin,enemy);
 const effects=hitEnemy(player,enemy,[enemy],[],1,true,null,origin,{projectile:shots[0],primary});
 return {damage:hp-enemy.hp,effects};
}

test('an empowered sniper hit gets the long-range bonus at 260 units from launch',()=>{
 const close=contact('sniper',259),far=contact('sniper',260);
 assert.ok(far.damage>close.damage);
 assert.ok(!close.effects.some(f=>f.precisionStyle));
 assert.ok(far.effects.some(f=>f.precisionStyle==='sniper'));
});

test('only a primary finishing hit on a weakened regular enemy returns the execution effect',()=>{
 const executes=({effects})=>effects.some(f=>f.precisionStyle==='execution');
 assert.ok(executes(contact('execution',150,{hp:30})));
 assert.ok(!executes(contact('execution',150,{hp:350})));
 assert.ok(!executes(contact('execution',150,{hp:10,primary:false})));
 assert.ok(!executes(contact('execution',150,{hp:30,type:'boss'})));
 assert.ok(!executes(contact('execution',150,{hp:30,summoned:true})));
});

test('precision aim favors nearby finishers or long-range marks within bounded distance',()=>{
 const player={x:0,y:0,precision:3,evolutions:{precision:'execution'}};
 const enemy=(x,extra={})=>({x,y:0,type:'chaser',hp:100,max:100,...extra});
 const nearest=enemy(185),summon=enemy(195,{hp:10,summoned:true});
 const finisher=enemy(240,{hp:35}),farFinisher=enemy(251,{hp:10});
 assert.equal(precisionTarget(player,[nearest,summon,finisher]),finisher);
 assert.equal(precisionTarget(player,[nearest,summon,farFinisher]),nearest);

 player.evolutions.precision='sniper';
 const far=enemy(270),expired=enemy(280,{precisionHits:1,precisionTime:0});
 const marked=enemy(360,{precisionHits:1,precisionTime:2}),tooFar={...marked,x:361};
 assert.equal(precisionTarget(player,[far,expired,marked]),marked);
 assert.equal(precisionTarget(player,[nearest,marked]),nearest);
 assert.equal(precisionTarget(player,[far,expired,tooFar]),far);
});

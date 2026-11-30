import test from 'node:test';import assert from 'node:assert/strict';import {createPractice,practiceBosses,practiceCleared} from '../../src/game/boss-practice.js';import {skills} from '../../src/progression/progression.js';import {mainSkills} from '../../src/progression/skill-tree.js';import {pendingEvolution} from '../../src/progression/evolutions.js';import {currentRoom,neighbor,bossDefeated,newRun} from '../../src/game/engine.js';import {RunStore,SAVE_KEY} from '../../src/persistence/storage.js';import {stepRun,enterRoom} from '../../src/game/simulation.js';
test('all boss/main combinations generate valid level ten builds with requested budgets',()=>{for(const b of practiceBosses)for(const main of mainSkills){const s=createPractice(b.id,main,123),p=s.player;assert.equal(p.level,10);assert.equal(!!p.utility,b.floor>=3);assert.equal(p.ultimate,b.floor>=5?1:0);assert.equal(p[main],3);assert.equal(skills.filter(k=>k.id!=='ultimate').reduce((n,k)=>n+p[k.id],0),10);assert.ok(mainSkills.every(id=>id===main||!p[id]));assert.ok(p.relics.length>=3&&p.relics.length<=5);assert.equal(new Set(p.relics).size,p.relics.length);const n=Object.values(p.essenceCounts).reduce((a,b)=>a+b,0);assert.ok(n>=3&&n<=5);assert.equal(p.hp,p.max);assert.equal(pendingEvolution(p),undefined);assert.ok(currentRoom(s).enemies.length);for(let d=0;d<4;d++)assert.equal(neighbor(s,d),-1);enterRoom(s);assert.doesNotThrow(()=>stepRun(s,.01));}});
test('same practice seed recreates build and boss state',()=>{const a=createPractice('king','chain',98),b=createPractice('king','chain',98);assert.deepEqual(a.player,b.player);assert.deepEqual(currentRoom(a),currentRoom(b));});
test('practice store writes and completion leave normal save and history untouched',()=>{const map=new Map(),storage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)},store=new RunStore(storage);store.write(newRun(1));const before=[...map];const s=createPractice('king','fire',3);assert.ok(store.write(s).ok);assert.ok(store.complete(s,true).ok);assert.deepEqual([...map],before);assert.ok(map.has(SAVE_KEY));assert.equal(bossDefeated(s),'practiceWon');assert.equal(s.key,false);});
test('slime practice ends only after final split bodies die',()=>{const s=createPractice('slime','fire',4),r=currentRoom(s);s.attack=999;s.invulnerable=999;r.enemies[0].hp=0;stepRun(s,.01);assert.equal(practiceCleared(s),false);for(const e of r.enemies)e.hp=0;stepRun(s,.01);assert.equal(practiceCleared(s),false);for(const e of r.enemies)e.hp=0;stepRun(s,.01);assert.equal(practiceCleared(s),true);assert.equal(s.key,false);});

test('practice presets share gear at the same seed and keep their defining skills',()=>{
 const builds=['random','ranged','iaido','summon'].map(preset=>createPractice('slime','frost',42,undefined,preset));
 const [random,ranged,iaido,summon]=builds.map(build=>build.player);
 for(const build of builds){
  const p=build.player;
  assert.deepEqual(p.relics,random.relics);
  assert.deepEqual(p.essenceCounts,random.essenceCounts);
  assert.equal(skills.filter(k=>k.id!=='ultimate').reduce((n,k)=>n+p[k.id],0),10);
  assert.equal(pendingEvolution(p),undefined);
  assert.equal(build.ranking,undefined);
 }
 assert.equal(ranged.pierce,2);
 assert.equal(ranged.evolutions.split,'focus');
 assert.equal(iaido.rollMastery,3);
 assert.equal(iaido.evolutions.rollMastery,'slash');
 assert.equal(summon.fairyKing,1);
 assert.equal(summon.evolutions.ultimate,'turret');
 assert.equal(createPractice('warden','frost',42,undefined,'summon').player.ultimate,0);
 assert.deepEqual(createPractice('slime','frost',42,undefined,'iaido').player,iaido);
});

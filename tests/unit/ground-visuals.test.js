import test from 'node:test';
import assert from 'node:assert/strict';
import {tickBlasts} from '../../src/combat/elites.js';
import {drawGroundField,drawAuraField} from '../../src/rendering/ground-visuals.js';
test('elite blast emits one burst at the unchanged damage time',()=>{
 const room={blasts:[{x:100,y:100,r:85,time:1,damage:18}],obstacles:[]},effects=[],hits=[];
 tickBlasts(room,.9,{x:100,y:100},n=>hits.push(n),effects);assert.equal(effects.length,0);assert.equal(hits.length,0);
 tickBlasts(room,.11,{x:100,y:100},n=>hits.push(n),effects);assert.deepEqual(hits,[18]);assert.equal(effects.length,1);assert.equal(effects[0].r,85);
 assert.equal(effects[0].hostileBurst,true);
 tickBlasts(room,1,{x:100,y:100},n=>hits.push(n),effects);assert.equal(effects.length,1);
});
function fieldRecorder(){
 const radii=[],stops=[],arcs=[],bubbles=[],points=[];
 let clips=0;
 const c={
  globalAlpha:1,save(){},restore(){},setLineDash(){},getLineDash(){return [];},
  createRadialGradient(x,y,a,b,d,r){radii.push(r);return {addColorStop(at,color){stops.push([at,color]);}};},
  beginPath(){},arc(...args){arcs.push(args);},ellipse(...args){bubbles.push(args);},
  clip(){clips++;},fillRect(){},moveTo(x,y){points.push({x,y});},lineTo(x,y){points.push({x,y});},stroke(){}
 };
 return {c,radii,stops,arcs,bubbles,points,clips:()=>clips};
}
test('hostile pools and warning fields clip to the real radius and fade at the edge',()=>{
 const z=Object.freeze({x:100,y:100,r:85,time:.4});
 for(const kind of ['hostile','warning','blast']){
  const f=fieldRecorder();drawGroundField(f.c,z,kind,1);
  assert.equal(f.radii[0],85);
  assert.deepEqual(f.stops.at(-1),[1,'#00000000']);
  assert.ok(f.arcs.some(a=>a[2]===85&&a[4]===Math.PI*2));
  assert.ok(f.clips()>0);
  if(kind==='hostile')assert.ok(f.bubbles.length>0);
  else{
   assert.ok(f.points.length>=8);
   assert.ok(f.points.every(p=>Math.hypot(p.x-100,p.y-100)<=85));
  }
 }
});
test('fire and gas fade at the real radius while gas uses only broken rim accents',()=>{
 const z=Object.freeze({x:100,y:100,r:85,time:.4});
 for(const [kind,edge] of [['fire','#f7a45c00'],['gas','#00000000']]){
  const f=fieldRecorder();drawGroundField(f.c,z,kind,1);
  assert.equal(f.radii[0],85);
  assert.deepEqual(f.stops.at(-1),[1,edge]);
  if(kind==='gas'){
   assert.ok(f.bubbles.length>0);
   assert.equal(f.arcs.filter(a=>a[4]-a[3]===Math.PI*2).length,1);
  }
 }
 const aura=fieldRecorder();drawAuraField(aura.c,z,90,1,true);
 assert.deepEqual(aura.radii,[90,29]);
});

import {drawEnemyBeam,drawEnemyImpact} from './enemy-attack-vfx.js';
import {drawPoisonPool} from './poison-pool-art.js';
import {drawSoftField} from './ground-visuals.js';
import {fingerOffsets,remnantRayOffsets} from '../combat/remnant-part-attacks.js';
import {segmentBlocked} from '../world/terrain.js';

const TAU=Math.PI*2;
const colors={hand:'#d5a1ee',foot:'#e2b477',eye:'#e7a4f1',nose:'#7ed4ae',mouth:'#d387ab'};
const at=(x,y,aim,length)=>({x:x+Math.cos(aim)*length,y:y+Math.sin(aim)*length});

function rayEnd(from,aim,obstacles){
 let min=0,max=1100;
 for(let i=0;i<11;i++){
  const length=(min+max)/2,end=at(from.x,from.y,aim,length);
  if(end.x<25||end.x>935||end.y<45||end.y>500||segmentBlocked(from,end,obstacles,2))max=length;
  else min=length;
 }
 return at(from.x,from.y,aim,min);
}

function pulse(c,x,y,r,color,progress,flash,reduced){
 drawSoftField(c,x,y,r,color,flash?.8:.45);
 const rr=r*(reduced?.86:.35+.65*progress);
 c.save();
 c.globalAlpha*=flash?.85:.48;
 c.strokeStyle=color;c.lineWidth=flash?3:1.5;
 for(let i=0;i<7;i++){
  const a=i*TAU/7;c.beginPath();c.arc(x,y,rr,a,a+.42);c.stroke();
 }
 c.restore();
}

export function drawRemnantPartAttack(c,a,room,{flash=false,reduced=false}={}){
 const color=colors[a.owner],progress=flash?Math.max(0,1-a.time/.22):1-a.time/a.duration;
 const from={x:a.x,y:a.y},to={x:a.tx,y:a.ty};
 if(a.kind==='fistDash'||a.kind==='mouthBite'){
  drawEnemyBeam(c,from,to,{width:a.kind==='fistDash'?76:62,color,progress,reduced});
  if(flash)for(let i=1;i<=6;i++){
   const t=i/7;
   drawEnemyImpact(c,from.x+(to.x-from.x)*t,from.y+(to.y-from.y)*t,31,progress,{color,reduced,opacity:1-t*.55});
  }
 }
 if(a.kind==='fingerFan'||a.kind==='noseRicochet'){
  const angles=a.kind==='fingerFan'?fingerOffsets:[-.15,.15];
  angles.forEach((offset,i)=>{
   const aim=a.aim+offset,side=(i-(angles.length-1)/2)*(a.kind==='fingerFan'?5:20);
   const muzzle={x:from.x-Math.sin(aim)*side,y:from.y+Math.cos(aim)*side};
   const end=at(muzzle.x,muzzle.y,aim,a.kind==='fingerFan'?132:180);
   drawEnemyBeam(c,muzzle,end,{width:12,color,progress,reduced});
   const tip=at(muzzle.x,muzzle.y,aim,23);
   drawSoftField(c,tip.x,tip.y,10,color,flash?.95:.25+progress*.5);
  });
 }
 if(a.kind==='footStamp'){
  if(flash)drawEnemyImpact(c,to.x,to.y,79,progress,{color,reduced});
  else{
   c.fillStyle='#120e19aa';c.beginPath();c.ellipse(to.x,to.y,24+progress*7,13+progress*5,0,0,TAU);c.fill();
  }
  pulse(c,to.x,to.y,79,color,progress,flash,reduced);
 }
 if(a.kind==='footSweep'||a.kind==='mouthAura')pulse(c,from.x,from.y,a.kind==='footSweep'?117:97,color,progress,flash,reduced);
 if(a.kind==='eyeTriple'||a.kind==='eyeBlink'){
  const blink=a.kind==='eyeBlink',origin=blink?to:from;
  if(blink&&!flash){
   drawSoftField(c,from.x,from.y,35,color,.35*(1-progress));
   drawSoftField(c,to.x,to.y,38,color,.28+progress*.45);
   if(progress<.38)return;
  }
  for(const offset of blink?[0]:remnantRayOffsets){
   const aim=a.aim+offset;
   drawEnemyBeam(c,origin,rayEnd(origin,aim,room.obstacles),{active:flash,width:34,color,progress:blink&&!flash?(progress-.38)/.62:progress,reduced});
  }
 }
}

export function drawRemnantPartFields(c,room,time,reduced){
 const d=room.remnantBattle;
 if(d?.version!==2)return;
 c.save();
 for(const z of d.noseTrail||[])drawPoisonPool(c,{...z,r:26},time,reduced,true);
 for(const o of room.obstacles){
  if(!o.remnantFootprint)continue;
  const x=o.x,y=o.y,t=o.remnantFootprint;
  c.globalAlpha=Math.min(1,t/.55);
  c.fillStyle='#100e18';c.beginPath();
  c.moveTo(x+8,y+14);c.lineTo(x+2,y+5);c.lineTo(x+19,y);c.lineTo(x+39,y+2);
  c.lineTo(x+46,y+15);c.lineTo(x+39,y+25);c.lineTo(x+37,y+54);
  c.lineTo(x+28,y+62);c.lineTo(x+11,y+57);c.lineTo(x+8,y+37);c.lineTo(x+14,y+25);c.fill();
  c.strokeStyle='#976986';c.lineWidth=1.4;c.beginPath();
  c.moveTo(x+6,y+7);c.lineTo(x+18,y+19);c.lineTo(x+29,y+19);c.lineTo(x+42,y+10);
  c.moveTo(x+29,y+19);c.lineTo(x+22,y+33);c.lineTo(x+31,y+44);c.lineTo(x+25,y+59);c.stroke();
 }
 c.globalAlpha=1;
 if(d.grab){
  const owner=room.enemies.find(e=>e.id===d.grab.ownerId);
  if(owner)drawSoftField(c,owner.x,owner.y,53,colors.mouth,.85);
 }
 if(d.spit){
  const a=d.spit;
  drawEnemyBeam(c,a,{x:a.tx,y:a.ty},{width:24,color:colors.mouth,progress:1-a.time/.25,reduced});
  drawEnemyImpact(c,a.tx,a.ty,35,1-a.time/.25,{color:colors.mouth,reduced});
 }
 c.restore();
}

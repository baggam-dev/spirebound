import {drawEnemyBeam,drawEnemyImpact} from './enemy-attack-vfx.js';
import {drawPoisonPool} from './poison-pool-art.js';
import {drawSoftField} from './ground-visuals.js';
import {fingerOffsets,remnantRayOffsets} from '../combat/remnant-part-attacks.js';
import {segmentBlocked} from '../world/terrain.js';
import {strokeWarning} from './threat-contours.js';

const TAU=Math.PI*2;
const colors={hand:'#d5a1ee',foot:'#e2b477',eye:'#e7a4f1',nose:'#7ed4ae',mouth:'#d387ab'};
const at=(x,y,aim,length)=>({x:x+Math.cos(aim)*length,y:y+Math.sin(aim)*length});

export function rayEnd(from,aim,obstacles){
 let min=0,max=1100;
 for(let i=0;i<11;i++){
  const length=(min+max)/2,end=at(from.x,from.y,aim,length);
  if(end.x<25||end.x>935||end.y<45||end.y>500||segmentBlocked(from,end,obstacles,2))max=length;
  else min=length;
 }
 return at(from.x,from.y,aim,min);
}

function pulse(c,x,y,r,color,progress,flash,reduced){
 drawSoftField(c,x,y,r,color,flash?.8:.2);
 const rr=r*(reduced?.86:.35+.65*progress);
 c.save();
 c.globalAlpha*=flash?.85:.48;
 c.strokeStyle=color;c.lineWidth=flash?3:1.5;
 for(let i=0;i<7;i++){
  const a=i*TAU/7;c.beginPath();c.arc(x,y,rr,a,a+.42);if(flash)c.stroke();else strokeWarning(c);
 }
 c.restore();
}

function shards(c,x,y,r,color,progress,reduced){
 const spread=1-(1-progress)**2;
 c.save();c.translate(x,y);
 const alpha=c.globalAlpha*(1-progress);
 for(let i=0;i<(reduced?7:23);i++){
  const a=i*2.39996,reach=r*(.22+(i%7)*.09)*spread;
  const px=Math.round(Math.cos(a)*reach),py=Math.round(Math.sin(a)*reach),lift=reduced?0:Math.sin(progress*Math.PI)*(12+i%6*4);
  c.globalAlpha=alpha*.4;c.fillStyle='#100d17';c.fillRect(px-3,py,6,2);
  c.globalAlpha=alpha;c.fillStyle=i%3?color:'#f9dfb5';
  c.beginPath();c.moveTo(px-2,py-lift);c.lineTo(px+1+i%4,py-lift-4);
  c.lineTo(px+3,py-lift+2);c.lineTo(px,py-lift+3);c.fill();
 }
 c.restore();
}

function cutWake(c,from,to,color,progress,mouth,reduced){
 const length=Math.hypot(to.x-from.x,to.y-from.y);
 if(!length)return;
 c.save();c.translate(from.x,from.y);c.rotate(Math.atan2(to.y-from.y,to.x-from.x));
 c.globalAlpha*=1-progress;
 const g=c.createLinearGradient(0,0,length,0);
 g.addColorStop(0,color+'00');g.addColorStop(.42,color+'3d');g.addColorStop(1,color+'b0');
 c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(length*.75,-(mouth?19:26));
 c.lineTo(length,-4);c.lineTo(length,4);c.lineTo(length*.75,mouth?19:26);c.fill();
 c.fillStyle=mouth?'#f8c8d1':'#ead5ff';
 for(let i=0;i<(reduced?3:9);i++){
  const x=Math.round(length*(.2+i*.088)),y=Math.round((i%2?1:-1)*(4+i*1.5));
  c.fillRect(x,y,5+i%4*3,2);
 }
 c.restore();
}

function drawEyeRelease(c,from,end,color,progress,reduced){
 const length=Math.hypot(end.x-from.x,end.y-from.y);
 if(!length)return;
 const half=17,flare=(1-progress)*.45;
 c.save();c.translate(from.x,from.y);c.rotate(Math.atan2(end.y-from.y,end.x-from.x));
 c.globalAlpha*=1-progress*.72;
 c.beginPath();c.rect(0,-half,length,half*2);c.clip();
 const beam=c.createLinearGradient(0,-half,0,half);
 beam.addColorStop(0,color+'00');beam.addColorStop(.23,'#65328e88');beam.addColorStop(.43,'#bf62decc');
 beam.addColorStop(.5,'#fff6e7');beam.addColorStop(.57,'#bf62decc');beam.addColorStop(.77,'#65328e88');beam.addColorStop(1,color+'00');
 c.fillStyle=beam;c.fillRect(0,-half,length,half*2);
 c.fillStyle='#ffd5fe';c.globalAlpha*=flare;
 for(let x=19;x<length;x+=reduced?113:41){
  const y=(Math.floor(x/41)%2?1:-1)*(5+Math.floor(x/41)%5);
  c.fillRect(x,y,reduced?7:14,1);
 }
 c.restore();
}

export function drawRemnantPartAttack(c,a,room,{flash=false,reduced=false}={}){
 const color=colors[a.owner],progress=flash?Math.max(0,1-a.time/.22):1-a.time/a.duration;
 const from={x:a.x,y:a.y},to={x:a.tx,y:a.ty};
 if(a.kind==='fistDash'||a.kind==='mouthBite'){
  const mouth=a.kind==='mouthBite';
  if(flash){cutWake(c,from,to,color,progress,mouth,reduced);shards(c,to.x,to.y,mouth?38:62,color,progress,reduced);}
  else drawEnemyBeam(c,from,to,{width:mouth?62:76,color,progress,reduced});
 }
 if(a.kind==='fingerFan'||a.kind==='noseRicochet'){
  const angles=a.kind==='fingerFan'?fingerOffsets:[-.15,.15];
  angles.forEach((offset,i)=>{
   const aim=a.aim+offset,side=(i-(angles.length-1)/2)*(a.kind==='fingerFan'?5:20);
   const muzzle={x:from.x-Math.sin(aim)*side,y:from.y+Math.cos(aim)*side};
   const end=at(muzzle.x,muzzle.y,aim,a.kind==='fingerFan'?132:180);
   if(!flash)drawEnemyBeam(c,muzzle,end,{width:12,color,progress,reduced});
   const tip=at(muzzle.x,muzzle.y,aim,23);
   drawSoftField(c,tip.x,tip.y,10,color,flash?.95:.25+progress*.5);
   if(flash){
    const bolt=at(tip.x,tip.y,aim,progress*110);
    cutWake(c,tip,bolt,color,progress,false,true);
    shards(c,tip.x,tip.y,17,color,progress,true);
   }
  });
 }
 if(a.kind==='footStamp'){
  if(flash)shards(c,to.x,to.y,79,color,progress,reduced);
  else{
   c.fillStyle='#120e19aa';c.beginPath();c.ellipse(to.x,to.y,24+progress*7,13+progress*5,0,0,TAU);c.fill();
  }
  pulse(c,to.x,to.y,79,color,progress,flash,reduced);
 }
 if(a.kind==='footSweep'||a.kind==='mouthAura'){
  const radius=a.kind==='footSweep'?117:97;
  pulse(c,from.x,from.y,radius,color,progress,flash,reduced);
  if(flash)shards(c,from.x,from.y,radius,color,progress,reduced);
 }
 if(a.kind==='eyeTriple'||a.kind==='eyeBlink'){
  const blink=a.kind==='eyeBlink',origin=blink?to:from;
  if(blink&&!flash){
   drawSoftField(c,from.x,from.y,35,color,.35*(1-progress));
   drawSoftField(c,to.x,to.y,38,color,.28+progress*.45);
   if(progress<.38)return;
  }
  for(const offset of blink?[0]:remnantRayOffsets){
   const aim=a.aim+offset;
   const end=rayEnd(origin,aim,room.obstacles);
   if(flash)drawEyeRelease(c,origin,end,color,progress,reduced);
   else drawEnemyBeam(c,origin,end,{width:34,color,progress:blink?(progress-.38)/.62:progress,reduced});
  }
 }
}

export function drawRemnantPartFields(c,room,time,reduced){
 const d=room.remnantBattle;
 if(d?.version!==2)return;
 c.save();
 for(const z of d.noseTrail||[]){
  drawPoisonPool(c,{...z,r:26},time,reduced,true);
  if(!reduced){
   const phase=(time*1.1+z.x*.03)%1;
   drawSoftField(c,z.x+Math.round(phase*9),z.y-Math.round(phase*8),16,'#65ad82',Math.min(1,z.time)*(1-phase)*.38);
  }
 }
 for(const o of room.obstacles){
  if(!o.remnantFootprint)continue;
  const x=o.x,y=o.y,t=o.remnantFootprint;
  c.globalAlpha=Math.min(1,t/.55);
  const stone=c.createLinearGradient(x,y,x+48,y+62);
  stone.addColorStop(0,'#221827');stone.addColorStop(.45,'#0f0d17');stone.addColorStop(1,'#2f2128');
  c.fillStyle=stone;c.beginPath();
  c.moveTo(x+8,y+14);c.lineTo(x+2,y+5);c.lineTo(x+19,y);c.lineTo(x+39,y+2);
  c.lineTo(x+46,y+15);c.lineTo(x+39,y+25);c.lineTo(x+37,y+54);
  c.lineTo(x+28,y+62);c.lineTo(x+11,y+57);c.lineTo(x+8,y+37);c.lineTo(x+14,y+25);c.fill();
  c.strokeStyle='#976986';c.lineWidth=1.4;c.beginPath();
  c.moveTo(x+6,y+7);c.lineTo(x+18,y+19);c.lineTo(x+29,y+19);c.lineTo(x+42,y+10);
  c.moveTo(x+29,y+19);c.lineTo(x+22,y+33);c.lineTo(x+31,y+44);c.lineTo(x+25,y+59);c.stroke();
  c.fillStyle='#c599815f';
  c.fillRect(x+7,y+7,3,1);c.fillRect(x+16,y+16,4,2);c.fillRect(x+23,y+34,3,2);c.fillRect(x+30,y+45,2,3);
 }
 c.globalAlpha=1;
 if(d.grab){
  const owner=room.enemies.find(e=>e.id===d.grab.ownerId);
  if(owner){
   drawSoftField(c,owner.x,owner.y,53,colors.mouth,.85);
   const chew=reduced?0:Math.round(Math.abs(Math.sin(d.grab.time*24))*6);
   c.fillStyle='#f1c7b6';
   for(let i=-2;i<=2;i++){
    const x=owner.x+i*9,y=owner.y-8+Math.abs(i)*2+chew;
    c.fillRect(x-2,y,4,3);c.fillRect(x-1,y+3,2,2);
   }
  }
 }
 if(d.spit){
  const a=d.spit;
  cutWake(c,a,{x:a.tx,y:a.ty},colors.mouth,1-a.time/.25,true,reduced);
  drawEnemyImpact(c,a.tx,a.ty,35,1-a.time/.25,{color:colors.mouth,reduced});
 }
 c.restore();
}

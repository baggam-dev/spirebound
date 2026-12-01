import {DeferredImage} from './asset-requests.js';
import {drawPoisonPool} from './poison-pool-art.js';
import {poisonCofferPoint,poisonNestVisuals,poisonSealPoint} from '../world/poison-nest.js';

let atlas,pending;
export function loadPoisonNestRoomArt(){
 if(pending)return pending;
 if(typeof Image==='undefined')return Promise.resolve(false);
 pending=new Promise(resolve=>{
  const image=new DeferredImage();
  image.onload=()=>{
   if(image.naturalWidth!==512||image.naturalHeight!==128){resolve(false);return;}
   atlas=image;resolve(true);
  };
  image.onerror=()=>resolve(false);
  image.src=new URL('../../assets/images/poison-nest-props-v1.png',import.meta.url).href;
 });
 return pending;
}

function sprite(c,index,x,y,w,h){
 c.drawImage(atlas,index*128,0,128,128,Math.round(x-w/2),Math.round(y-h),w,h);
}
function halo(c,x,y,r,center,edge){
 const light=c.createRadialGradient(x,y,0,x,y,r);
 light.addColorStop(0,center);light.addColorStop(1,edge);
 c.fillStyle=light;c.fillRect(x-r,y-r,r*2,r*2);
}

function drawNestPool(c,x,y,r,t,reduced){
 c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip();
 c.globalAlpha*=.5;drawPoisonPool(c,{x,y,r,time:1},t,reduced,false);
 for(const [dx,dy,size] of [[-.35,.2,.55],[.34,-.19,.61],[.05,.4,.49]]){
  const drift=reduced?0:Math.sin(t+dx*12)*r*.04;
  halo(c,x+r*dx+drift,y+r*dy,r*size,'#657d3799','#657d3700');
 }
 c.restore();
}

export function drawPoisonNestRoom(c,run,room,reduced=false){
 if(!room.poisonNest||(run.key&&!room.trialState))return;
 c.save();c.imageSmoothingEnabled=false;
 const t=run.elapsed;
 for(const nest of poisonNestVisuals(room)){
  const {x,y,radius,warning,active,dead}=nest;
  if(radius>0)drawNestPool(c,x,y,radius,t,reduced);
  if(warning)halo(c,x,y,78,'#b8993560','#b8993500');
  c.save();
  const swell=warning&&!reduced?Math.sin(t*13)*4:0;
  if(dead){c.filter='grayscale(.7) brightness(.62)';c.globalAlpha=.62;}
  if(atlas)sprite(c,active?0:1,x,y+15,dead?60:95,dead?24:94+swell);
  else{c.fillStyle=active?'#838842':'#544838';c.fillRect(x-18,y-28,36,34);}
  c.restore();
 }
 const ready=room.trialState==='reward',spent=room.trialState==='done';
 const {x,y}=poisonCofferPoint;
 if(ready)halo(c,x,y-15,65,'#eeb97966','#eeb97900');
 if(atlas){
  c.save();if(spent)c.filter='brightness(.58)';
  if(ready||spent){
   c.drawImage(atlas,384,63,128,65,x-36,y-29,72,29);
   c.fillStyle=ready?'#f3b868':'#392a34';c.fillRect(x-25,y-32,50,6);
   c.drawImage(atlas,384,0,128,63,x-36,y-62,72,28);
  }else sprite(c,3,x,y,72,55);
  c.restore();
  if(!room.trialState)sprite(c,2,poisonSealPoint.x,poisonSealPoint.y+24,70,50);
 }else{
  c.fillStyle=ready?'#c59a61':'#6f523a';c.fillRect(x-19,y-24,38,24);
  if(!room.trialState){c.fillStyle='#8d7457';c.fillRect(poisonSealPoint.x-18,poisonSealPoint.y-9,36,18);}
 }
 c.restore();
}

export function drawPoisonNestEntrance(c,x,y,direction){
 const marks=[[40,28],[6,35],[40,6],[23,35]];
 const [dx,dy]=marks[direction];
 c.save();c.translate(x+dx,y+dy);c.rotate(Math.PI/4);
 c.fillStyle='#1d1b20';c.fillRect(-5,-5,10,10);
 c.strokeStyle='#bf9e69';c.lineWidth=1;c.strokeRect(-4,-4,8,8);
 c.fillStyle='#aab765';c.fillRect(-1,-1,3,3);c.restore();
}

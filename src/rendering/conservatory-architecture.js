import {DeferredImage} from './asset-requests.js';

let tiles=[],pending;
export const conservatoryReady=()=>tiles.length===4;

export function loadConservatoryArchitecture(){
 if(pending)return pending;
 if(typeof Image==='undefined')return Promise.resolve(false);
 pending=new Promise(resolve=>{
  const image=new DeferredImage();
  image.onload=()=>{
   if(image.naturalWidth!==512||image.naturalHeight!==512){resolve(false);return;}
   const w=256,h=256;
   tiles=Array.from({length:4},(_,i)=>({image,x:i%2*w,y:Math.floor(i/2)*h,w,h}));
   resolve(true);
  };
  image.onerror=()=>resolve(false);
  image.src=new URL('../../assets/images/conservatory-architecture-v1.png',import.meta.url).href;
 });
 return pending;
}

function blit(c,t,x,y,w,h,portion=1){
 c.drawImage(t.image,t.x,t.y,t.w*portion,t.h,x,y,w,h);
}

export function paintConservatoryFloor(c,seed){
 if(!conservatoryReady())return false;
 c.save();c.imageSmoothingEnabled=false;
 for(let y=0;y<540;y+=132)for(let x=(y/132)%2?-88:0;x<960;x+=176){
  const noise=(seed^Math.imul(x+123,2579)^Math.imul(y+81,65537))>>>0;
  blit(c,tiles[noise%7===0?1:0],x,y,176,132);
 }
 c.fillStyle='#17131920';c.fillRect(0,0,960,540);
 c.restore();return true;
}

export function paintConservatoryWalls(c,walls){
 if(!conservatoryReady())return false;
 c.save();c.imageSmoothingEnabled=false;
 for(const wall of walls){
  const vertical=wall.h>wall.w,span=vertical?wall.h:wall.w,depth=vertical?wall.w:wall.h;
  c.save();c.translate(wall.x+(vertical?wall.w:0),wall.y);
  if(vertical)c.rotate(Math.PI/2);
  for(let offset=0;offset<span;offset+=128){
   const width=Math.min(128,span-offset),rooted=(wall.x+wall.y+offset)%5<2;
   blit(c,tiles[rooted?3:2],offset,0,width,depth,width/128);
  }
  c.restore();
 }
 c.restore();return true;
}

// Called in the passage's own coordinate system for every door direction.
export function paintConservatoryDoor(c,w,h,locked,sealed,depth=0){
 if(!conservatoryReady())return false;
 c.fillStyle='#15121a';c.fillRect(0,0,w,h);
 c.save();c.beginPath();c.rect(0,0,w,7);c.rect(0,0,13,h);c.rect(w-13,0,13,h);
 c.rect(13,7,6,5);c.rect(w-19,7,6,5);c.rect(19,7,5,2);c.rect(w-24,7,5,2);c.clip();
 blit(c,tiles[2],0,0,w,h);c.restore();
 for(const x of [3,w-13]){
  c.fillStyle='#3c302a';c.fillRect(x,10,10,h-10);
  c.fillStyle='#6f5741';c.fillRect(x+1,10,8,3);c.fillRect(x,h-6,10,3);
  c.fillStyle='#aa885d';c.fillRect(x,9,10,1);c.fillRect(x,h-7,10,1);
 }
 c.fillStyle='#a2815b';c.fillRect(w/2-4,4,8,4);
 c.fillStyle='#74644d';c.fillRect(11,h-5,w-22,5);
 if(depth>0){
  c.save();
  const step=c.createLinearGradient(0,h,0,h+depth);
  step.addColorStop(0,'#45372d');step.addColorStop(.53,'#4d4034');step.addColorStop(1,'#4d403400');
  c.fillStyle=step;c.fillRect(12,h,w-24,depth);
  c.fillStyle='#d2aa723b';c.fillRect(13,h+4,w-26,1);c.fillRect(14,h+10,w-28,1);
  c.restore();
 }
 if(locked){
  c.fillStyle='#2f2325';c.fillRect(12,8,w-24,h-13);
  c.fillStyle='#5c4641';for(let x=16;x<w-11;x+=7)c.fillRect(x,9,2,h-15);
  c.fillStyle=sealed?'#c9a0e0':'#ba8b5d';c.fillRect(w/2-4,h/2-4,8,8);
 }else{
  c.fillStyle='#d9bb82';c.fillRect(12,h-4,w-24,1);
 }
 return true;
}

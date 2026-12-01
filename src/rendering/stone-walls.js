import {stoneFragments} from '../world/stone-shape.js';
import {environmentSurface} from './environment-material.js';
import {isUpperHallFloor,paintUpperHallWalls,upperHallVersion} from './upper-hall-art.js';
import {isInfestedFloor,paintInfestedHallWalls,infestedHallVersion} from './infested-hall-art.js';
import {paintPrismHallWalls,prismHallVersion} from './prism-hall-art.js';
import {paintArchiveWalls,archiveVersion} from './archive-art.js';
import {paintGuardHallWalls,guardHallVersion} from './guard-hall-art.js';
import {paintHallWalls,environmentArtVersion} from './environment-art.js';
import {paintPlateMasonry} from './plate-masonry.js';
import {roomDoorFrame} from '../world/room-geometry.js';
export function stoneWallEdges(walls){
 const edges=[];
 for(const wall of walls){
  const {x,y,w,h}=wall;
  for(const [side,axis,start,end] of [['top',y,x,x+w],['bottom',y+h,x,x+w],['left',x,y,y+h],['right',x+w,y,y+h]]){
   let spans=[[start,end]];
   for(const other of walls){
    if(other===wall)continue;
    const horizontal=side==='top'||side==='bottom';
    const covered=side==='top'?other.y<axis&&other.y+other.h>=axis:side==='bottom'?other.y<=axis&&other.y+other.h>axis:side==='left'?other.x<axis&&other.x+other.w>=axis:other.x<=axis&&other.x+other.w>axis;
    if(!covered)continue;
    const lo=horizontal?other.x:other.y,hi=lo+(horizontal?other.w:other.h);
    spans=spans.flatMap(([a,b])=>hi<=a||lo>=b?[[a,b]]:[[a,Math.min(b,lo)],[Math.max(a,hi),b]].filter(([c,d])=>d>c));
   }
   edges.push(...spans.map(([start,end])=>({side,axis,start,end})));
  }
 }
 return edges;
}

// Four 960x540 surfaces at most (~8 MiB RGBA); geometry changes invalidate entries.
const surfaces=new Map();
export const outerWalls=[{x:0,y:0,w:960,h:44,type:'wall'},{x:0,y:508,w:960,h:32,type:'wall'},{x:0,y:35,w:25,h:475,type:'wall'},{x:935,y:35,w:25,h:475,type:'wall'}];
function stamp(obstacles){return obstacles.filter(o=>o.type==='wall').map(o=>[o.x,o.y,o.w,o.h,!!o.demonHole,!!o.demonBolt].join(',')).join(';');}
function cellHash(x,y){let n=Math.imul(x/48+31,73856093)^Math.imul(y/40+17,19349663);n=Math.imul(n^(n>>>13),1274126177);return (n^(n>>>16))>>>0;}
// Muted stone families follow the floor backdrops; outer and inner walls share one surface.
const stone=[
 ['#605e56','#202631'],['#3c4742','#11191b'],
 ['#414650','#171b23'],['#404252','#171823'],
 ['#3a4940','#141e19'],['#3e4038','#1b1b15'],
 ['#3a434e','#151a24'],['#4b3d43','#1d171c'],
 ['#423636','#1a171b'],['#39313d','#14131c']
];
function paintBrokenFaces(ctx,obstacles,floor){
 const parts=obstacles.filter(o=>o.type==='wall').flatMap(stoneFragments);ctx.save();ctx.beginPath();for(const p of parts)ctx.rect(p.x,p.y,p.w,p.h);ctx.clip();
 // Short steps are newly exposed fracture faces; long, intact caps keep their original art.
 for(const e of stoneWallEdges(parts)){
  if(e.end-e.start>12)continue;const horizontal=e.side==='top'||e.side==='bottom',light=e.side==='top'||e.side==='left';
  ctx.fillStyle=light?stone[Math.max(0,Math.min(9,floor|0))][0]:'#111819';
  if(horizontal)ctx.fillRect(e.start,e.axis-(light?0:3),e.end-e.start,3);else ctx.fillRect(e.axis-(light?0:3),e.start,3,e.end-e.start);
 }
 ctx.restore();
}
function paintCornerRubble(ctx,obstacles,floor){
 ctx.save();ctx.fillStyle=stone[Math.max(0,Math.min(9,floor|0))][0];
 for(const o of obstacles){const parts=stoneFragments(o);if(parts.length<2)continue;
  for(const [x,y] of [[o.x+3,o.y+3],[o.x+o.w-5,o.y+3],[o.x+3,o.y+o.h-5],[o.x+o.w-5,o.y+o.h-5]]){
   if(parts.some(p=>x>=p.x-1&&x<=p.x+p.w+1&&y>=p.y-1&&y<=p.y+p.h+1))continue;
   ctx.fillRect(x,y,3,2);ctx.fillRect(x+1,y-1,1,1);
  }
 }
 ctx.restore();
}
export function paintStoneWalls(ctx,obstacles,floor=0){
 const walls=obstacles.filter(o=>o.type==='wall').flatMap(stoneFragments);if(!walls.length)return;
 const theme=Math.max(0,Math.min(9,floor|0)),basalt=theme>=8,deep=theme>=9;
 const [face,mortar]=stone[theme];
 ctx.save();ctx.beginPath();for(const o of walls)ctx.rect(o.x,o.y,o.w,o.h);ctx.clip();
 ctx.fillStyle=mortar;for(const o of walls)ctx.fillRect(o.x,o.y,o.w,o.h);
 if(theme===0&&paintHallWalls(ctx,walls,stoneWallEdges(walls))){ctx.restore();return;}
 if(theme===1&&paintGuardHallWalls(ctx,walls,stoneWallEdges(walls))){ctx.restore();return;}
 if(theme===2&&paintArchiveWalls(ctx,walls,stoneWallEdges(walls))){ctx.restore();return;}
 if(theme===3&&paintPrismHallWalls(ctx,walls,stoneWallEdges(walls))){ctx.restore();return;}
 if(isInfestedFloor(theme)&&paintInfestedHallWalls(ctx,walls,stoneWallEdges(walls),theme)){ctx.restore();return;}
 if(isUpperHallFloor(theme)&&paintUpperHallWalls(ctx,walls,stoneWallEdges(walls),theme)){ctx.restore();return;}
 // The same deterministic, world-aligned masonry covers both outer and inner walls.
 const cells=new Set();for(const o of walls)for(let y=Math.floor(o.y/40)*40;y<o.y+o.h;y+=40)for(let x=Math.floor(o.x/48)*48;x<o.x+o.w;x+=48){
  const key=y*960+x;if(cells.has(key))continue;cells.add(key);const h=cellHash(x,y);
  ctx.fillStyle=face;ctx.fillRect(x,y,46,38);
  ctx.fillStyle='#ffffff0b';ctx.fillRect(x+2,y+2,42,2);
  ctx.fillStyle='#101b1a26';ctx.fillRect(x+2,y+34,42,3);
  if(h%5===0){ctx.fillStyle='#202b2938';ctx.fillRect(x+9+(h%25),y+9,2,8);ctx.fillRect(x+11+(h%25),y+17,5,1);}
  if(h%9===0){ctx.fillStyle='#61705b38';ctx.fillRect(x+4+(h%30),y+4,7,2);}
  if(h%7===0){ctx.fillStyle='#b5b8a21c';ctx.fillRect(x+5+(h%31),y+26,4,1);}
  if(theme>=2&&theme<=7&&h%3===0){
   const a=x+6+h%25,b=y+9+(h>>>3)%17;
   if(theme===2){ctx.fillStyle='#b9aa8850';ctx.fillRect(a,b,12,1);ctx.fillRect(a+2,b+2,8,1);}
   if(theme===3){ctx.fillStyle='#9e92b14f';ctx.fillRect(a,b,2,7);ctx.fillRect(a+2,b+6,7,1);}
   if(theme===4){ctx.fillStyle='#6d8e635c';ctx.fillRect(a,b,7,2);ctx.fillRect(a+5,b-3,2,5);}
   if(theme===5){ctx.fillStyle='#ae9d6652';ctx.fillRect(a,b,9,1);ctx.fillRect(a+1,b+3,2,3);ctx.fillRect(a+7,b+3,2,3);}
   if(theme===6){ctx.fillStyle='#a3b5c158';ctx.fillRect(a,b,2,2);ctx.fillRect(a+7,b-4,1,5);ctx.fillRect(a+7,b,6,1);}
   if(theme===7){ctx.fillStyle='#ab84675c';ctx.fillRect(a,b,12,1);ctx.fillRect(a+5,b+1,2,6);}
  }
  if(basalt&&h%3===0){
   const a=x+9+h%18,b=y+5;
   for(const [dx,dy,w,h] of [[0,0,3,9],[3,7,4,3],[2,9,3,9],[3,16,5,3],[6,18,3,9],[-5,18,8,2]]){
    ctx.fillStyle=deep?'#803d5480':'#b348298c';ctx.fillRect(a+dx-1,b+dy,w+2,h);
    ctx.fillStyle=deep?'#e576668c':'#f898538c';ctx.fillRect(a+dx,b+dy,1,h);
   }
  }
  if(basalt&&h%4===0){ctx.fillStyle=deep?'#a6668848':'#b55e4b4d';const a=x+6+h%22;ctx.fillRect(a,y+21,13,1);ctx.fillRect(a+12,y+17,1,4);ctx.fillStyle='#e4a07722';ctx.fillRect(a+2,y+20,5,1);}
 }
 ctx.restore();
}
export function drawStoneWalls(ctx,obstacles,floor=0,plateBounds=null,texture=null,room=null){
 if(!obstacles.some(o=>o.type==='wall'))return;
 const art=plateBounds?[plateBounds.x,plateBounds.y,plateBounds.width,plateBounds.height].join(','):
  floor===0?environmentArtVersion():floor===1?guardHallVersion():floor===2?archiveVersion():floor===3?prismHallVersion():isInfestedFloor(floor)?infestedHallVersion():isUpperHallFloor(floor)?upperHallVersion(floor):0;
 const key=floor+':'+art+':'+(plateBounds?room?.doorPositions?.join(',')??'':'')+':'+stamp(obstacles);let entry=surfaces.get(obstacles);
 if(!entry||entry.key!==key||entry.texture!==texture){
  const canvas=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(960,540):typeof document!=='undefined'?document.createElement('canvas'):null;
  if(canvas){canvas.width=960;canvas.height=540;}
  const layer=canvas?.getContext('2d');
  if(plateBounds){
   const walls=obstacles.filter(o=>o.type==='wall').flatMap(stoneFragments);
   const doorFrames=room?.doorPositions?.flatMap((at,d)=>at===null?[]:[{...roomDoorFrame(room,d),w:d%2?29:80,h:d%2?70:61}]);
   paintPlateMasonry(layer||ctx,walls,stoneWallEdges(walls),floor,plateBounds,texture,doorFrames);
   if(!layer)return;
   entry={key,canvas};
  }else{
   if(!layer){paintStoneWalls(ctx,obstacles,floor);return;}
   paintStoneWalls(layer,obstacles,floor);paintBrokenFaces(layer,obstacles,floor);const walls=obstacles.filter(o=>o.type==='wall'),x=Math.max(0,Math.floor(Math.min(...walls.map(o=>o.x)))),y=Math.max(0,Math.floor(Math.min(...walls.map(o=>o.y)))),w=Math.min(960,Math.ceil(Math.max(...walls.map(o=>o.x+o.w))))-x,h=Math.min(540,Math.ceil(Math.max(...walls.map(o=>o.y+o.h))))-y;entry={key,canvas:environmentSurface(canvas),x,y,w,h};
  }
 }
 entry.texture=texture;
 surfaces.delete(obstacles);surfaces.set(obstacles,entry);
 while(surfaces.size>4)surfaces.delete(surfaces.keys().next().value);
 if(plateBounds){ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(entry.canvas,0,0);ctx.restore();return;}
 const {canvas,x,y,w,h}=entry;if(w>0&&h>0){paintCornerRubble(ctx,obstacles.filter(o=>o.type==='wall'),floor);ctx.save();ctx.beginPath();for(const o of obstacles.filter(o=>o.type==='wall'))for(const p of stoneFragments(o))ctx.rect(p.x,p.y,p.w,p.h);ctx.clip();ctx.imageSmoothingEnabled=false;ctx.drawImage(canvas,x,y,w,h,x,y,w,h);ctx.restore();}
}

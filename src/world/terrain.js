import {stoneFragments} from './stone-shape.js';
const obstacleFootprints=new WeakMap();
export function registerObstacleFootprint(obstacles,footprint){if(!obstacles)return;if(footprint)obstacleFootprints.set(obstacles,footprint);else obstacleFootprints.delete(obstacles);}
import {enemyNavigationTarget,enemySeparationStep} from './enemy-movement-goals.js';
import {environmentMaterial} from '../rendering/environment-material.js';
import {isUpperHallFloor,drawUpperHallObstacle} from '../rendering/upper-hall-art.js';
import {isInfestedFloor,drawInfestedHallObstacle} from '../rendering/infested-hall-art.js';
import {drawPrismHallObstacle} from '../rendering/prism-hall-art.js';
import {drawArchiveObstacle} from '../rendering/archive-art.js';
import {drawStoneWalls} from '../rendering/stone-walls.js';
import {drawPlateRock} from '../rendering/plate-masonry.js';
import {minimapRoomBox,minimapDoorFraction} from '../rendering/room-exterior.js';
import {expeditionForkMark} from '../rendering/expedition-fork.js';
const directions=[[0,-1],[1,0],[0,1],[-1,0]];
export function roomDoors(rooms,room){return directions.map(([x,y])=>rooms.some(n=>n.x===room.x+x&&n.y===room.y+y));}
// Four separated islands preserve a wide central cross and perimeter paths.
export function generateObstacles(floor,type,random=Math.random){
 if(type==='boss'||type==='exit'||type==='down'||random()>Math.min(.8,.4+floor*.15))return [];
 const slots=[[260,180],[650,180],[260,360],[650,360]];
 for(let i=slots.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]];}
 return slots.slice(0,1+Math.floor(random()*Math.min(4,2+floor))).map(([x,y])=>({x:x-35+random()*25,y:y-25+random()*15,w:60+Math.floor(random()*25),h:40+Math.floor(random()*20),type:['rock','bookshelf','table','bones'][Math.floor(random()*4)]}));
}
export function blocked(x,y,r,obstacles=[]){const f=obstacleFootprints.get(obstacles);if(f&&(x<f.x+r||x>f.x+f.width-r||y<f.y+r||y>f.y+f.height-r))return true;return obstacles.some(source=>x>source.x-r&&x<source.x+source.w+r&&y>source.y-r&&y<source.y+source.h+r&&stoneFragments(source).some(o=>x>o.x-r&&x<o.x+o.w+r&&y>o.y-r&&y<o.y+o.h+r));}
export function segmentBlocked(a,b,obstacles=[],radius=0){
 const f=obstacleFootprints.get(obstacles);if(f&&[a,b].some(p=>p.x<f.x+radius||p.x>f.x+f.width-radius||p.y<f.y+radius||p.y>f.y+f.height-radius))return true;
 const intersects=o=>{let lo=0,hi=1;for(const [start,delta,min,max] of [[a.x,b.x-a.x,o.x-radius,o.x+o.w+radius],[a.y,b.y-a.y,o.y-radius,o.y+o.h+radius]]){if(Math.abs(delta)<1e-9){if(start<min||start>max)return false;}else{const t1=(min-start)/delta,t2=(max-start)/delta;lo=Math.max(lo,Math.min(t1,t2));hi=Math.min(hi,Math.max(t1,t2));if(lo>hi)return false;}}return true;};
 return obstacles.some(source=>{if(!intersects(source))return false;const parts=stoneFragments(source);return parts.length===1||parts.some(intersects);});
}
export function moveBody(body,dx,dy,obstacles=[],radius=14,bounds=null){
 const original={dx,dy,x:body.x,y:body.y};
 ({dx,dy}=enemySeparationStep(body,dx,dy));
 const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/5));
 for(let i=0;i<steps;i++){const x=bounds?Math.max(bounds.minX,Math.min(bounds.maxX,body.x+dx/steps)):body.x+dx/steps;if(!blocked(x,body.y,radius,obstacles))body.x=x;const y=bounds?Math.max(bounds.minY,Math.min(bounds.maxY,body.y+dy/steps)):body.y+dy/steps;if(!blocked(body.x,y,radius,obstacles))body.y=y;}
 // At a narrow corner, prefer the original route over crowd separation that cannot move.
 if(body.x===original.x&&body.y===original.y&&Math.hypot(dx,dy)>0&&(dx!==original.dx||dy!==original.dy)){
  const scale=Math.min(1,5/(Math.hypot(original.dx,original.dy)||1)),x=bounds?Math.max(bounds.minX,Math.min(bounds.maxX,body.x+original.dx*scale)):body.x+original.dx*scale;
  if(!blocked(x,body.y,radius,obstacles))body.x=x;
  const y=bounds?Math.max(bounds.minY,Math.min(bounds.maxY,body.y+original.dy*scale)):body.y+original.dy*scale;if(!blocked(body.x,y,radius,obstacles))body.y=y;
 }
}
export function safeSpawn(body,obstacles=[],radius=18){
 if(!blocked(body.x,body.y,radius,obstacles))return;
 let best=null;for(let y=90;y<=450;y+=20)for(let x=100;x<=860;x+=20)if(!blocked(x,y,radius,obstacles)&&(!best||Math.hypot(x-body.x,y-body.y)<best.d))best={x,y,d:Math.hypot(x-body.x,y-body.y)};
 if(best){body.x=best.x;body.y=best.y;}
}
// Static corner visibility is shared by every enemy with the same collision radius.
const navigation=new WeakMap();
function cornerGraph(obstacles,radius){
 let data=navigation.get(obstacles);
 if(!data||data.snapshot.length!==obstacles.length*4||obstacles.some((o,i)=>o.x!==data.snapshot[i*4]||o.y!==data.snapshot[i*4+1]||o.w!==data.snapshot[i*4+2]||o.h!==data.snapshot[i*4+3])){
  data={snapshot:obstacles.flatMap(o=>[o.x,o.y,o.w,o.h]),radii:new Map()};navigation.set(obstacles,data);
 }
 let graph=data.radii.get(radius);if(graph)return graph;
 const pad=radius+3,nodes=[];
 for(const o of obstacles)for(const x of [o.x-pad,o.x+o.w+pad])for(const y of [o.y-pad,o.y+o.h+pad])if(x>35&&x<925&&y>50&&y<490&&!blocked(x,y,radius,obstacles))nodes.push({x,y});
 const visible=nodes.map((a,i)=>nodes.map((b,j)=>i!==j&&!segmentBlocked(a,b,obstacles,radius)));
 graph={nodes,visible};data.radii.set(radius,graph);if(data.radii.size>8)data.radii.delete(data.radii.keys().next().value);return graph;
}
// Small visibility graph: deterministic routing around obstacle corners.
export function navigationRoute(body,target,obstacles=[],radius=18){
 if(blocked(target.x,target.y,radius,obstacles)){target={x:target.x,y:target.y};safeSpawn(target,obstacles,radius+1);}
 if(!segmentBlocked(body,target,obstacles,radius))return {angle:Math.atan2(target.y-body.y,target.x-body.x),distance:Math.hypot(target.x-body.x,target.y-body.y)};
 const graph=cornerGraph(obstacles,radius),nodes=[body,target,...graph.nodes];
 const dist=nodes.map(()=>Infinity),prev=[],visited=new Set();dist[0]=0;
 while(visited.size<nodes.length){let at=-1;for(let i=0;i<nodes.length;i++)if(!visited.has(i)&&(at<0||dist[i]<dist[at]))at=i;if(at<0||!Number.isFinite(dist[at])||at===1)break;visited.add(at);for(let j=0;j<nodes.length;j++)if(!visited.has(j)&&(at>=2&&j>=2?graph.visible[at-2][j-2]:!segmentBlocked(nodes[at],nodes[j],obstacles,radius))){const d=dist[at]+Math.hypot(nodes[j].x-nodes[at].x,nodes[j].y-nodes[at].y);if(d<dist[j]){dist[j]=d;prev[j]=at;}}}
 let next=1;if(prev[next]===undefined)return {angle:Math.atan2(target.y-body.y,target.x-body.x),distance:Infinity};while(prev[next]!==0)next=prev[next];return {angle:Math.atan2(nodes[next].y-body.y,nodes[next].x-body.x),distance:dist[1]};
}
export function steering(body,target,obstacles=[],radius=18){return navigationRoute(body,enemyNavigationTarget(body,target),obstacles,radius).angle;}
function paintBasicObstacle(ctx,o,grounded=false){
 const {x,y,w,h}=o;
 if(grounded){
  ctx.save();ctx.translate(x,y);ctx.scale(w/72,h/48);
  if(o.type==='bones'){
   ctx.fillStyle='#b5a88e';
   for(const [bx,by,a,len] of [[10,16,-.6,23],[25,25,.7,27],[17,36,-.24,21],[43,30,-.55,20],[37,8,.58,19]]){
    ctx.save();ctx.translate(bx,by);ctx.rotate(a);ctx.fillRect(2,0,len-4,3);
    ctx.fillRect(0,-1,5,5);ctx.fillRect(len-5,-1,5,5);ctx.restore();
   }
   ctx.fillStyle='#d4c5a8';ctx.fillRect(49,12,17,15);ctx.fillRect(53,25,10,5);
   ctx.fillStyle='#453c37';ctx.fillRect(51,19,4,4);ctx.fillRect(60,19,4,4);
  }else{
   ctx.fillStyle='#30231f';ctx.fillRect(2,9,68,o.type==='table'?27:37);
   ctx.fillRect(5,34,8,12);ctx.fillRect(58,34,8,12);
   ctx.fillStyle='#674c37';ctx.fillRect(2,2,68,12);
   ctx.fillStyle='#a07850';ctx.fillRect(4,2,64,2);
   if(o.type==='bookshelf'){
    for(let row=0;row<2;row++){
     const sy=15+row*13;
     for(let i=0;i<8;i++){ctx.fillStyle=['#a27859','#6d827b','#997b64'][(i+row)%3];ctx.fillRect(7+i*7,sy+i%3,4,9-i%3);}
     ctx.fillStyle='#73523a';ctx.fillRect(4,sy+9,64,3);
    }
   }else{
    ctx.fillStyle='#836144';ctx.fillRect(3,4,66,27);
    ctx.fillStyle='#513827';for(const sy of [10,18,26])ctx.fillRect(4,sy,64,1);
    ctx.fillStyle='#b5a17d';ctx.fillRect(46,9,12,9);
    ctx.fillStyle='#2c261e';ctx.fillRect(16,12,6,9);
   }
   ctx.fillStyle='#9c7857';ctx.fillRect(5,34,61,1);
  }
  ctx.restore();return;
 }
 if(!grounded){ctx.fillStyle='#0007';ctx.fillRect(x-3,y+7,w+6,h);ctx.fillStyle='#17201e';ctx.fillRect(x-2,y-2,w+4,h+4);}
 if(o.type==='rock'){ctx.fillStyle='#647169';ctx.fillRect(x+8,y,w-16,h);ctx.fillRect(x,y+10,w,h-20);ctx.fillStyle='#8c9480';ctx.fillRect(x+12,y+5,w-30,7);ctx.fillStyle='#414e49';ctx.fillRect(x+20,y+22,5,h-27);}
 if(o.type==='bookshelf'){ctx.fillStyle='#685239';ctx.fillRect(x,y,w,h);for(let row=0;row<2;row++){ctx.fillStyle='#282b25';ctx.fillRect(x+5,y+6+row*23,w-10,18);for(let i=0;i<Math.floor((w-12)/10);i++){ctx.fillStyle=['#9b6e58','#708980','#aea071'][i%3];ctx.fillRect(x+8+i*10,y+8+row*23,6,14);}}}
 if(o.type==='table'){ctx.fillStyle='#43372a';ctx.fillRect(x+4,y+h-5,8,9);ctx.fillRect(x+w-12,y+h-5,8,9);ctx.fillStyle='#91734d';ctx.fillRect(x,y,w,h-4);ctx.fillStyle='#b09463';ctx.fillRect(x+4,y+4,w-8,4);ctx.fillStyle='#5f4a32';ctx.fillRect(x+4,y+h/2,w-8,2);ctx.fillStyle='#bcb99b';ctx.fillRect(x+w/2,y+12,14,10);}
 if(o.type==='bones'){if(!grounded){ctx.fillStyle='#4b5149';ctx.fillRect(x,y,w,h);}ctx.fillStyle='#c2b99a';ctx.fillRect(x+8,y+h/2-3,w-16,6);for(let i=0;i<4;i++){ctx.fillRect(x+12+i*12,y+9,5,h-18);}ctx.fillStyle='#e0d3ab';ctx.fillRect(x+w-22,y+12,19,22);ctx.fillStyle='#353e36';ctx.fillRect(x+w-18,y+17,4,6);ctx.fillRect(x+w-10,y+17,4,6);}
}
const basicSurfaces=new WeakMap();
function drawBasicObstacle(ctx,o,grounded=false){
 const key=[o.type,o.x,o.y,o.w,o.h,grounded].join(':');let entry=basicSurfaces.get(o);
 if(!entry||entry.key!==key){
  const w=Math.ceil(o.w+6),h=Math.ceil(o.h+10),canvas=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):typeof document!=='undefined'?document.createElement('canvas'):null;
  if(!canvas){paintBasicObstacle(ctx,o,grounded);return;}canvas.width=w;canvas.height=h;const g=canvas.getContext('2d');
  if(!g){paintBasicObstacle(ctx,o,grounded);return;}g.translate(3-o.x,2-o.y);paintBasicObstacle(g,o,grounded);entry={key,image:environmentMaterial(canvas,true),w,h};basicSurfaces.set(o,entry);
 }
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(entry.image,o.x-3,o.y-2,entry.w,entry.h);ctx.restore();
}
function drawPropContactShadow(ctx,o){
 const {x,y,w,h}=o,bottom=y+h;
 ctx.save();
 ctx.translate(x+w*.53,bottom-2);
 ctx.scale(1,.27);
 const radius=Math.max(12,w*.62);
 const shadow=ctx.createRadialGradient(0,0,radius*.17,0,0,radius);
 shadow.addColorStop(0,'#080910a0');
 shadow.addColorStop(.57,'#08091061');
 shadow.addColorStop(1,'#08091000');
 ctx.fillStyle=shadow;
 ctx.fillRect(-radius,-radius,radius*2,radius*2);
 ctx.restore();
}
export function drawObstacles(ctx,obstacles=[],floor=0,drawOverride=null,plateBounds=null,texture=null,room=null){
 drawStoneWalls(ctx,obstacles,floor,plateBounds,texture,room);
 for(const o of obstacles){
  if(o.type==='wall'||o.demonHole||o.demonBolt||o.remnantFootprint)continue;
  if(plateBounds&&texture&&o.type==='rock'&&o.w>=24&&o.h>=24){drawPlateRock(ctx,o,floor,texture);continue;}
  const grounded=!!plateBounds&&(o.type==='bookshelf'||o.type==='table'||o.type==='bones');
  if(grounded)drawPropContactShadow(ctx,o);
  if(drawOverride?.(ctx,o))continue;
  if(floor===2&&drawArchiveObstacle(ctx,o,grounded)||floor===3&&drawPrismHallObstacle(ctx,o,grounded)||isInfestedFloor(floor)&&drawInfestedHallObstacle(ctx,o,floor,grounded)||isUpperHallFloor(floor)&&drawUpperHallObstacle(ctx,o,floor,grounded))continue;
  drawBasicObstacle(ctx,o,grounded);
 }
}
function drawMinimapCandle(ctx,node,lit){
 const unit=Math.min(1.5,node.w/9,node.h/11);
 ctx.save();
 ctx.translate(Math.round(node.x+node.w/2),Math.round(node.y+node.h/2));
 ctx.scale(unit,unit);
 ctx.fillStyle=lit?'#80664a':'#57435f';ctx.fillRect(-3,3,6,1);
 ctx.fillStyle=lit?'#e4c99b':'#a88db5';ctx.fillRect(-2,-1,4,4);
 ctx.fillStyle=lit?'#ffb860':'#d1b8de';ctx.fillRect(-.5,-3,1,2);
 if(lit){
  ctx.fillStyle='#ffad54';ctx.fillRect(-1.5,-4,3,2);
  ctx.fillStyle='#fff0b3';ctx.fillRect(-.5,-5,1,3);
 }
 ctx.restore();
}
export function drawMinimap(ctx,rooms,current,path=[],doorsForRoom=r=>roomDoors(rooms,r),{translucent=false}={}){
 const visible=rooms.filter(r=>r.seen);if(!visible.length)return;
 const returning=rooms.some(r=>r.returnRisk);
 ctx.fillStyle=translucent?'#08120f1f':'#08120f80';ctx.fillRect(772,12,166,160);ctx.strokeStyle=translucent?'#91a18a38':'#91a18a66';ctx.lineWidth=1;ctx.strokeRect(772.5,12.5,166,160);
 ctx.textAlign='center';if(!translucent){ctx.font='10px Galmuri, monospace';ctx.fillStyle='#c1cdb9';ctx.fillText(rooms.some(r=>r.returnRisk)?'귀환 · 빨강 위험 / 초록 우회':'탐색 지도 · 문 위치',855,28);}
 const minX=Math.min(...visible.map(r=>r.x)),minY=Math.min(...visible.map(r=>r.y)),width=Math.max(...visible.map(r=>r.x))-minX+1,height=Math.max(...visible.map(r=>r.y))-minY+1,step=Math.min(28,142/width,125/height),size=step*.68;
 const ox=855-width*step/2,oy=translucent?22+(142-height*step)/2:38+(125-height*step)/2;
 for(const r of visible){const x=ox+(r.x-minX)*step+(step-size)/2,y=oy+(r.y-minY)*step+(step-size)/2;const node=minimapRoomBox(r,x,y,size);ctx.fillStyle=(r===current?'#cfbb83':r.returnRisk==='high'?'#a35d53':r.returnRisk==='low'?'#4c876b':'#536d60')+(translucent?(r===current?'80':'47'):'');ctx.fillRect(node.x,node.y,node.w,node.h);if(path.includes(rooms.indexOf(r))){ctx.strokeStyle=translucent?'#f4dc85bb':'#f4dc85';ctx.lineWidth=2;ctx.strokeRect(node.x-1,node.y-1,node.w+2,node.h+2);}
 doorsForRoom(r).forEach((open,i)=>{if(!open)return;ctx.fillStyle=translucent?'#e7dcafbb':'#e7dcaf';const [dx,dy]=directions[i],fraction=minimapDoorFraction(r,i),cx=node.x+(dx?(dx>0?node.w:0):node.w*fraction),cy=node.y+(dy?(dy>0?node.h:0):node.h*fraction);ctx.fillRect(cx-(dx?1.5:2.5),cy-(dy?1.5:2.5),dx?3:5,dy?3:5);});
 if(r.remnantPart)drawMinimapCandle(ctx,node,r.used);
 else{
  const symbol=r.remnantSeal?r.remnantSeal.defeated.length+'/5':r.poisonNest?(r.trialState==='done'?'·':'◈'):r.crossbowGallery?(r.trialState==='done'?'·':'✦'):r.hasChest?'~◆':({up:'↑',down:'↓',boss:'!',exit:'⌂',treasure:'◆',fountain:'~',shrine:'†',event:'?'})[r.type];
  if(symbol){ctx.fillStyle=r.type==='fountain'&&r.used?'#88948a':'#f3e9c8';ctx.font=`${Math.min(11,size-2)}px Galmuri, monospace`;ctx.fillText(symbol,x+size/2,y+size/2+3);}
 }
 if(r.remnantPart&&!r.used&&!r.returnRisk){
  ctx.strokeStyle='#c39bdfbb';ctx.lineWidth=1;
  ctx.strokeRect(node.x+.5,node.y+.5,node.w-1,node.h-1);
 }
 const mark=!returning&&expeditionForkMark(r);
 if(mark){
  ctx.fillStyle='#201925';ctx.fillRect(node.x+node.w/2-5,node.y+node.h/2-5,10,10);
  ctx.fillStyle=mark.color;ctx.font='10px Galmuri, monospace';
  ctx.fillText(mark.symbol,node.x+node.w/2,node.y+node.h/2+3);
 }
 if(!returning&&r.type==='down'&&r===current){
  for(const [dx,dy] of directions){
   const target=rooms.find(room=>room.x===r.x+dx&&room.y===r.y+dy);
   const hint=target&&!target.seen&&expeditionForkMark(target);
   if(!hint)continue;
   const cx=node.x+node.w/2+dx*(node.w/2+7),cy=node.y+node.h/2+dy*(node.h/2+7);
   ctx.fillStyle='#201925';ctx.fillRect(cx-5,cy-5,10,10);
   ctx.fillStyle=hint.color;ctx.font='10px Galmuri, monospace';ctx.fillText(hint.symbol,cx,cy+3);
  }
 }
 if(r===rooms[path[1]]){
  ctx.fillStyle='#211b15';ctx.fillRect(node.x-4,node.y-4,8,8);
  ctx.fillStyle='#ffe4a0';ctx.fillRect(node.x-2,node.y-2,4,4);
 }
 }
}

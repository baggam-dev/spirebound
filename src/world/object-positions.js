import {blocked,segmentBlocked} from './terrain.js';
import {routeShapes} from './room-shapes.js';
import {doorArrival} from './doors.js';
export const objectPoint=(room,extraChest=false)=>room[extraChest?'chestPosition':'objectPosition']||{x:extraChest?600:480,y:115};
export const royalReliquaryPoint={x:700,y:132};
export const royalReliquaryRoom=(run,room)=>run.campaign==='expanded'&&run.bossLayoutVersion===1&&run.floor===9&&room.type==='boss'&&!run.practice;
const keeperOffsets=[[115,18],[-115,18],[96,72],[-96,72],[0,118]];
export function utilityKeeperPoint(room){
 const stairs=objectPoint(room);
 for(const [dx,dy] of keeperOffsets){
  const spot={x:stairs.x+dx,y:stairs.y+dy};
  if(!blocked(spot.x,spot.y,28,room.obstacles)&&!segmentBlocked(stairs,spot,room.obstacles,16))return spot;
 }
 return stairs;
}
export function placeRoomObjects(room,random=Math.random){
 if(room.type==='boss'||room.gate||room.tutorial)return;
 const spots=[];
 for(let y=175;y<=365;y+=38)for(let x=240;x<=720;x+=60){
  // Route layouts have connected walkable space, but intentionally block straight sight lines.
  if(blocked(x,y,55,room.obstacles)||(!routeShapes.has(room.shape)&&segmentBlocked({x:480,y:270},{x,y},room.obstacles,22)))continue;
  if([0,1,2,3].map(d=>doorArrival(room,d)).some(p=>Math.hypot(x-p.x,y-p.y)<145))continue;
  spots.push({x,y});
 }
 const choose=other=>{const pool=spots.filter(p=>!other||Math.hypot(p.x-other.x,p.y-other.y)>=150);if(!pool.length)return undefined;return {...pool[Math.min(pool.length-1,Math.floor(random()*pool.length))]};};
 if(['treasure','fountain','shrine','event'].includes(room.type))room.objectPosition=choose();
 if(room.hasChest)room.chestPosition=choose(objectPoint(room));
}

import {seededRandom} from '../game/random.js';
import {roomDoorCenter} from './room-geometry.js';
import {route} from './routes.js';
import {SEAL_ENGINE} from './seal-engines.js';

export const crossbowLeverPoint=Object.freeze({x:480,y:395});
export const crossbowCofferPoint=Object.freeze({x:480,y:124});
// The primary lane follows the bronze floor inlay.
export const galleryLanes=Object.freeze([236,210,330]);

export function planCrossbowGallery(run,preferredRoom){
 const rooms=run.floors[5];
 if(!rooms)return;
 const stairs=rooms.findIndex(r=>r.type==='boss'||r.type==='up');
 const random=seededRandom((run.seed^0x61a8ee95)>>>0);
 const candidates=[];
 for(const r of rooms){
  if(r.type!=='normal'||r.used||r.gate||r.hasChest)continue;
  const bypass=route(rooms,0,stairs,n=>n===r?1000:1);
  if(!bypass?.length||bypass.some(i=>rooms[i]===r))continue;
  const directions=random()<.5?[1,-1]:[-1,1];
  const lanes=galleryLanes.flatMap(laneY=>directions.map(direction=>({laneY,direction})));
  const lane=lanes.find(({direction,laneY})=>{
   const side=direction===1?3:1;
   return r.doorPositions[side]===null||Math.abs(roomDoorCenter(r,side)-laneY)>=60;
  });
  if(lane)candidates.push({room:r,lane});
 }
 if(!candidates.length)return;
 const rolled=candidates[Math.floor(random()*candidates.length)];
 const {room,lane}=candidates.find(candidate=>candidate.room===preferredRoom)??rolled;
 const {direction,laneY}=lane;
 room.crossbowGallery={version:1,...lane};
 // Keep both pillars clear of the central interaction points and the door arrivals.
 room.obstacles=[
  {type:'wall',x:direction===1?356:552,y:laneY-26,w:52,h:52},
  {type:'wall',x:direction===1?618:290,y:laneY<=270?314:184,w:52,h:52},
 ];
 room.enemies=[];room.shape='standard';
}

export function activateCrossbowGallery(s,r){
 if(!r.crossbowGallery||s.status!=='playing'||s.key||r.trialState||r.enemies.length)return false;
 const {direction,laneY}=r.crossbowGallery;
 const positions=[['chaser',245,288,120,1.4],['chaser',720,288,120,1.7],
  ['archer',205,145,99,2.2],['archer',755,145,99,2.5]];
 r.enemies=positions.map(([type,x,y,hp,cd],id)=>({id,type,x,y,hp,max:hp,cd,tier:s.floor,balanceVersion:1}));
 r.sealEngine={version:1,x:direction===1?70:890,y:laneY,direction,disabled:false,rewarded:false,phase:'rest',time:SEAL_ENGINE.grace,disarm:0};
 r.trialState='active';s.projectiles=[];s.entryGrace=.6;
 return true;
}

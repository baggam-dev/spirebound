import {seededRandom} from '../game/random.js';
import {route} from './routes.js';

export const poisonSealPoint=Object.freeze({x:480,y:355});
export const poisonCofferPoint=Object.freeze({x:480,y:112});
const nestPoints=[{x:224,y:265},{x:736,y:265}];
const period=5.5,activeTime=2.55,fadeTime=.45;

export function planPoisonNest(run,preferredRoom){
 const rooms=run.floors[4];
 if(!rooms)return;
 const stairs=rooms.findIndex(r=>r.type==='up');
 const candidates=rooms.filter(r=>r.type==='normal'&&!r.used&&!r.gate&&!r.hasChest);
 const optional=candidates.filter(r=>route(rooms,0,stairs,n=>n===r?1000:1).every(i=>rooms[i]!==r));
 const pool=optional.length?optional:candidates;
 const random=seededRandom((run.seed^0x4b4feee9)>>>0);
 const rolled=pool[Math.floor(random()*pool.length)];
 const room=optional.includes(preferredRoom)?preferredRoom:rolled;
 if(!room)return;
 room.poisonNest={version:1,elapsed:0,first:Math.floor(random()*2),dead:[null,null]};
 room.obstacles=[];room.enemies=[];room.shape='standard';
}

export function activatePoisonNest(s,r){
 if(!r.poisonNest||s.status!=='playing'||s.key||r.trialState||r.enemies.length)return false;
 const make=(id,type,x,y,hp,cd)=>({id,type,x,y,hp,max:hp,cd,tier:s.floor,balanceVersion:1});
 r.enemies=[
  make(0,'chaser',330,200,102,1.4), make(1,'chaser',630,200,102,1.6),
  make(2,'archer',289,120,85,2.2), make(3,'archer',671,120,85,2.45),
  ...nestPoints.map(({x,y},side)=>({...make(100+side,'spikeNest',x,y,175,0),poisonNestSide:side}))
 ];
 r.trialState='active';s.projectiles=[];s.entryGrace=.6;
 return true;
}

export function poisonNestVisuals(room){
 const state=room.poisonNest;
 if(!state)return [];
 return nestPoints.map((point,side)=>{
  const from=state.first===side?1.5:4.6,offset=state.elapsed-from,phase=offset<0?offset:offset%period;
  const deadAt=state.dead[side],dead=deadAt!==null;
  const liveRadius=phase>=0&&phase<activeTime?112*Math.min(1,(activeTime-phase)/fadeTime):0;
  const since=dead?state.elapsed-deadAt:0;
  const radius=room.trialState==='active'?(dead?liveRadius*Math.max(0,1-since/fadeTime):liveRadius):0;
  const warning=room.trialState==='active'&&!dead&&(phase<0?phase>-.85:phase>period-.85);
  return {...point,side,radius,warning,dead,active:!dead&&radius>0};
 });
}

export function tickPoisonNest(room,dt,player,hurt){
 if(!room.poisonNest||room.trialState!=='active')return;
 room.poisonNest.elapsed+=dt;
 for(const pool of poisonNestVisuals(room))if(pool.radius>0&&Math.hypot(player.x-pool.x,player.y-pool.y)<pool.radius)
  hurt(1,'독 둥지 장판',null,pool);
}

export function destroyPoisonNest(room,enemy){
 if(!room.poisonNest||enemy.poisonNestSide===undefined)return false;
 room.poisonNest.dead[enemy.poisonNestSide]=room.poisonNest.elapsed;
 return true;
}

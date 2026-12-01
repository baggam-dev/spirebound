import {returnDoorsLocked,returnStairsLocked} from './return-seals.js';
import {remnantSeal,REMNANT_PARTS} from './remnant-hunt.js';

export function route(rooms,start,end,cost=()=>1,seenOnly=false){
 const dist=rooms.map(()=>Infinity),prev=[],visited=new Set();dist[start]=0;
 for(let n=0;n<rooms.length;n++){let at=-1;for(let i=0;i<rooms.length;i++)if(!visited.has(i)&&(at<0||dist[i]<dist[at]))at=i;if(at<0||!Number.isFinite(dist[at]))return [];if(at===end)break;visited.add(at);rooms.forEach((r,j)=>{if(seenOnly&&!r.seen||Math.abs(r.x-rooms[at].x)+Math.abs(r.y-rooms[at].y)!==1)return;const next=dist[at]+cost(r);if(next<dist[j]){dist[j]=next;prev[j]=at;}});}
 if(!Number.isFinite(dist[end]))return [];const path=[end];while(path[0]!==start){path.unshift(prev[path[0]]);if(path[0]===undefined)return [];}return path;
}
export function prepareReturn(rooms){
 const start=rooms.findIndex(r=>r.type==='boss'||r.type==='up'),short=route(rooms,start,0);
 rooms.forEach((r,i)=>{r.returnRisk=i===0||i===start?'normal':short.includes(i)?'high':'low';if(r.type==='fountain')r.returnRisk='low';});
}
function returnRoomThreat(room){
 const sealed=returnDoorsLocked(room)||returnStairsLocked(room);
 const engine=!!room.sealEngine&&!room.sealEngine.disabled&&(!room.crossbowGallery||room.trialState==='active');
 const high=room.returnRisk==='high'&&room.enemies.some(e=>e.hp>0);
 return {sealed,engine,high};
}

export function returnRouteSummary(rooms,path){
 const summary={moves:Math.max(0,path.length-1),sealed:0,engine:0,high:0};
 for(const index of path.slice(1)){
  const threat=returnRoomThreat(rooms[index]);
  summary.sealed+=Number(threat.sealed);
  summary.engine+=Number(threat.engine);
  summary.high+=Number(threat.high);
 }
 return summary;
}

export function returnRoutes(s){
 const rooms=s.floors[s.floor];
 const costs=new Map(rooms.map(room=>{
  const {sealed,engine,high}=returnRoomThreat(room);
  return [room,1+Number(sealed)*5+Number(engine)*2+Number(high)*3];
 }));
 return {
  short:route(rooms,s.room,0,()=>1,true),
  safe:route(rooms,s.room,0,room=>costs.get(room),true)
 };
}

export function remnantGuidePath(s){
 if(s.floor!==7||s.key||s.practice)return [];
 const seal=remnantSeal(s);if(!seal)return [];
 const rooms=s.floors[s.floor],current=rooms[s.room];
 const boss=rooms.findIndex(r=>r.remnantSeal);
 if(rooms[boss].used||current.remnantSeal||current.remnantPart&&!current.used)return [];
 if(seal.defeated.length===REMNANT_PARTS.length){
  // The quest may point to a newly opened boss door from the explored side.
  return route(rooms,s.room,boss,r=>r.seen||r.remnantSeal?1:Infinity);
 }
 let nearest=[];
 for(const index of seal.rooms){
  const room=rooms[index];
  if(!room.seen||room.used||seal.defeated.includes(room.remnantPart))continue;
  const path=route(rooms,s.room,index,r=>r.seen&&!r.remnantSeal?1:Infinity);
  if(path.length&&(!nearest.length||path.length<nearest.length))nearest=path;
 }
 return nearest;
}

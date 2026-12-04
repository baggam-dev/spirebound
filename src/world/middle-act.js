import {route} from './routes.js';
import {placeRoomObjects} from './object-positions.js';

export function planMiddleAct(run){
 run.middleActVersion=1;
 for(const floor of [3,6]){
  const rooms=run.floors[floor],rest=rooms[5],old=rooms.find(room=>room.type==='fountain');
  const goal=rooms.findIndex(room=>floor===3?room.type==='boss':room.gate);
  if(rest?.type!=='normal'||!old||goal<0)continue;
  const path=route(rooms,0,goal,room=>room===rest?Infinity:1);
  if(path.length<2)continue;
  old.type='normal';
  delete old.objectPosition;
  rest.type='fountain';
  rest.enemies=[];
  rest.obstacles=[];
  rest.shape='standard';
  rest.middleSanctuary=true;
  rooms[path[1]].middleAdvance=floor===3?'prism':'gate';
  placeRoomObjects(rest,()=>.5);
 }
}

import {promoteElite} from '../combat/elites.js';
import {seededRandom} from '../game/random.js';
import {placeRoomObjects} from './object-positions.js';

export function planRelicFork(run,floor,trial){
 const guard=run.floors[floor]?.[1];
 if(!(trial?.poisonNest||trial?.crossbowGallery)||guard?.type!=='normal'||!guard.enemies.length||guard.hasChest)return;
 const chestRoom={...guard,hasChest:true};
 placeRoomObjects(chestRoom,seededRandom((run.seed^Math.imul(floor+1,0x9e3779b9))>>>0));
 if(!chestRoom.chestPosition)return;
 promoteElite(guard.enemies[0],'guardian');
 guard.relicFork=true;
 guard.hasChest=true;
 guard.chestUsed=false;
 guard.chestPosition=chestRoom.chestPosition;
 trial.trainingFork=true;
}

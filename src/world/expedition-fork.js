import {promoteElite} from '../combat/elites.js';
import {seededRandom} from '../game/random.js';
import {placeRoomObjects} from './object-positions.js';
import {encounter} from './encounters.js';
import {formations} from './formations.js';

const relicGuardFormation={
 4:['brute','charger','archer','chaser','charger','archer'],
 5:formations.find(formation=>formation.id==='siege'),
};

export function planRelicFork(run,floor,trial){
 const guard=run.floors[floor]?.[1];
 if(!(trial?.poisonNest||trial?.crossbowGallery)||guard?.type!=='normal'||!guard.enemies.length||guard.hasChest)return;
 const chestRoom={...guard,hasChest:true};
 const random=seededRandom((run.seed^Math.imul(floor+1,0x9e3779b9))>>>0);
 placeRoomObjects(chestRoom,random);
 if(!chestRoom.chestPosition)return;
 guard.enemies=encounter(floor,random,guard.obstacles,0,false,relicGuardFormation[floor]).slice(0,floor===4?6:7);
 promoteElite(guard.enemies[0],'guardian');
 if(floor===5)promoteElite(guard.enemies[1],'volley');
 guard.relicFork=true;
 guard.hasChest=true;
 guard.chestUsed=false;
 guard.chestPosition=chestRoom.chestPosition;
 trial.trainingFork=true;
}

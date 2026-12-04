import {canGrantRelic} from '../progression/relics.js';
import {blocked,safeSpawn} from './terrain.js';

export function planOpeningAct(run){
 run.openingActVersion=1;
 const [crypt,guardHall,archive]=run.floors;
 const patrol=crypt[1].enemies;
 patrol[3].type='archer';
 patrol[3].cd=2.6;
 crypt.find(room=>room.type==='treasure').openingReliquary=true;
 guardHall.find(room=>room.type==='boss').openingWarden=true;

 // Paired cover leaves an open central lane and keeps the offset door mouths clear.
 const lane=archive[1];
 lane.shape='staggered';
 lane.obstacles=[{type:'wall',x:325,y:190,w:46,h:122},{type:'wall',x:589,y:228,w:46,h:122}];
 for(const enemy of lane.enemies)if(blocked(enemy.x,enemy.y,24,lane.obstacles))safeSpawn(enemy,lane.obstacles,24);
}

export function revealOpeningReliquary(run,room){
 if(run.key||!room.openingReliquary||room.used||room.enemies.length)return false;
 const main=run.player.mainSkill;
 const technique=main==='precision'?'lens':['fire','poison'].includes(main)?'ember':'windSeal';
 room.relicOffers=[technique,'openingWhetstone','boots'].filter(id=>canGrantRelic(run.player,id));
 room.relicClaimed=false;
 room.used=true;
 return true;
}

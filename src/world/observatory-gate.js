import {doorArrival,doorDirections} from './doors.js';
import {route} from './routes.js';
import {safeSpawn} from './terrain.js';

// Only new runs receive a formation facing the shortest approach to the gate.
export function arrangeObservatoryGate(run){
 const rooms=run.floors[6],gateIndex=rooms?.findIndex(r=>r.gate);
 if(!(gateIndex>0))return;
 const path=route(rooms,0,gateIndex);
 if(path.length<2)return;
 const gate=rooms[gateIndex],previous=rooms[path.at(-2)];
 const side=doorDirections.findIndex(([dx,dy])=>gate.x+dx===previous.x&&gate.y+dy===previous.y);
 if(side<0)return;
 const [dx,dy]=doorDirections[side],entry=doorArrival(gate,side);
 const kald=gate.enemies.find(e=>e.gateTitle&&e.type==='starKnight');
 const vera=gate.enemies.find(e=>e.gateTitle&&e.type==='astralSniper');
 if(!kald||!vera)return;

 // Leave the perimeter approach and the middle clear. Solid masonry catches both arrows and charges.
 gate.obstacles=[300,606].flatMap(x=>[197,320].map(y=>({type:'wall',x,y,w:54,h:48})));
 const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
 const flank=side%2?(entry.y<270?1:-1):(entry.x<480?1:-1);
 kald.x=dx?480+dx*220:clamp(entry.x,410,550);
 kald.y=dy?270+dy*94:clamp(entry.y,207,333);
 vera.x=dy?480+flank*164:480;
 vera.y=dx?270+flank*116:282;
 for(const e of [kald,vera])safeSpawn(e,gate.obstacles,22);
 kald.cd=.5;
 vera.cd=1.4;
}

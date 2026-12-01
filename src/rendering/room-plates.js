import {DeferredImage} from './asset-requests.js';
import {roomDoorFrame,roomGeometry} from '../world/room-geometry.js';

const floors={
 0:[
  {file:'forgotten-room-hall-v1.png',role:'hall',doors:15,lamps:[[176,27],[480,27],[785,27]]},
  {file:'forgotten-room-first-v1.png',role:'first',doors:15,lamps:[[69,29],[893,29]]},
 ],
 1:[{file:'warden-room-hall-v1.png',role:'hall',doors:15,northDoorHeight:61,lamps:[[150,42],[810,42]],light:'#ffb668'}],
 2:[{file:'archive-room-hall-v1.png',role:'hall',doors:15,northDoorHeight:61,lamps:[[150,42],[810,42]],light:'#f4bd7c'}],
 3:[{file:'prism-room-hall-v1.png',role:'hall',doors:15,northDoorHeight:61,lamps:[[150,42],[810,42]],light:'#96e5ed'}],
 4:[
  {file:'conservatory-room-root-v1.png',role:'hall',doors:15,lamps:[[190,28],[480,28],[770,28],[30,150],[928,150]]},
  {file:'conservatory-room-moss-v1.png',role:'hall',doors:15,lamps:[]},
  {file:'conservatory-room-passage-v1.png',role:'passage',doors:15,lamps:[[382,31],[578,31],[29,159],[931,159]]},
  {file:'conservatory-room-nest-v1.png',role:'event',doors:15,lamps:[[373,25],[587,25],[31,119],[929,119]]},
 ],
 5:[
  {file:'hive-room-hall-v1.png',role:'hall',doors:15,lamps:[[371,26],[589,26]]},
  {file:'hive-room-gallery-v1.png',role:'gallery',doors:15,lamps:[[73,31],[363,31],[598,31],[890,31]]},
 ],
 6:[
  {file:'observatory-room-hall-v1.png',role:'hall',doors:15,northDoorHeight:61,lamps:[[72,42],[340,42],[622,42],[888,42]],light:'#91e4ff'},
  {file:'observatory-room-gate-v1.png',role:'gate',doors:15,northDoorHeight:61,lamps:[[115,44],[268,44],[694,44],[844,44]],light:'#b1d9ff'},
 ],
 7:[
  {file:'remnant-room-hall-v1.png',role:'hall',doors:15,northDoorHeight:61,lamps:[[123,42],[837,42]],light:'#d1a8fa'},
  {file:'remnant-room-vault-v1.png',role:'vault',doors:15,northDoorHeight:61,lamps:[[53,39],[907,39]],light:'#d1a8fa'},
  {file:'remnant-room-core-v1.png',role:'core',doors:15,northDoorHeight:61,lamps:[[161,43],[799,43]],light:'#d1a8fa'},
 ],
 8:[
  {file:'commander-room-hall-v1.png',role:'hall',doors:15,northDoorHeight:61,lamps:[[161,45],[800,45]],light:'#a4d7ff'},
  {file:'commander-room-boss-v1.png',role:'boss',doors:15,northDoorHeight:61,lamps:[[166,43],[795,43]],light:'#b5dfff'},
 ],
 9:[
  {file:'eternal-room-sanctuary-v1.png',role:'hall',doors:15,northDoorHeight:61,lamps:[[150,42],[810,42]],light:'#ff947b'},
  {file:'eternal-room-throne-v1.png',role:'throne',doors:15,northDoorHeight:61,lamps:[[150,42],[810,42]],light:'#ff947b'},
 ],
};
export const roomPlateFiles=floor=>(floors[floor]||[]).map(({file})=>file);
const images=new Map(),pending=new Map();
export const roomPlateTexture=plate=>plate?images.get(plate.file):undefined;

export function loadRoomPlates(floor){
 if(pending.has(floor))return pending.get(floor);
 if(typeof Image==='undefined'||!floors[floor])return Promise.resolve(false);
 const work=Promise.all(floors[floor].map(plate=>new Promise(resolve=>{
  const image=new DeferredImage();
  image.onload=()=>{
   if(image.naturalWidth!==960||image.naturalHeight!==540){resolve(false);return;}
   images.set(plate.file,image);resolve(true);
  };
  image.onerror=()=>resolve(false);
  image.src=new URL('../../assets/images/'+plate.file,import.meta.url).href;
 }))).then(results=>results.some(Boolean));
 pending.set(floor,work);return work;
}

export function roomPlate(run,room){
 const plates=floors[run?.floor];
 if(!plates||!room||!images.size)return null;
 const mask=(room.doorPositions??[0,0,0,0]).reduce((m,at,d)=>at===null?m:m|1<<d,0);
 const matching=plates.filter(p=>images.has(p.file)&&(p.doors&mask)===mask);
 const role=run.floor===0?(room.tutorial?'first':'hall'):
  run.floor===9?(room.type==='boss'?'throne':'hall'):
  run.floor===8?(room.type==='boss'?'boss':'hall'):
  run.floor===7?(room.type==='boss'?'core':room.remnantPart?'vault':'hall'):
  run.floor===6?(room.gate?'gate':'hall'):
  run.floor===5?(room.crossbowGallery?'gallery':'hall'):
  room.poisonNest||room.type==='event'?'event':
  ['vertical','horizontal','compact','staggered','maze'].includes(room.shape)?'passage':'hall';
 const preferred=matching.filter(p=>p.role===role);
 const pool=preferred.length?preferred:matching.filter(p=>p.role==='hall');
 const key=((run.seed??0)^Math.imul(room.x+17,73856093)^Math.imul(room.y+19,19349663))>>>0;
 return pool[key%pool.length]??null;
}

export function drawRoomPlate(c,run,room){
 const plate=roomPlate(run,room);
 if(!plate)return false;
 const {x,y,width,height}=roomGeometry(room).footprint??roomGeometry(room).frame;
 c.save();c.imageSmoothingEnabled=false;c.drawImage(images.get(plate.file),x,y,width,height);c.restore();
 return true;
}

export function drawRoomPlateLights(c,run,room,reduced){
 const plate=roomPlate(run,room);
 if(!plate?.lamps.length)return false;
 if(reduced)return true;
 const frame=roomGeometry(room).footprint??roomGeometry(room).frame;
 c.save();
 for(const [i,[sx,sy]] of plate.lamps.entries()){
  const x=frame.x+sx*frame.width/960,y=frame.y+sy*frame.height/540;
  const covered=room.doorPositions?.some((at,d)=>{
   if(at===null)return false;
   const p=roomDoorFrame(room,d),w=d%2?29:80,h=d%2?70:d===0?(plate.northDoorHeight??35):35;
   return x>=p.x-5&&x<=p.x+w+5&&y>=p.y-5&&y<=p.y+h+5;
  });
  if(covered)continue;
  const pulse=.5+.28*Math.sin(run.elapsed*8+i*3)+.12*Math.sin(run.elapsed*17+i);
  const light=c.createRadialGradient(x,y,1,x,y,31);
  light.addColorStop(0,plate.light?plate.light+'70':'#ffd08770');light.addColorStop(1,plate.light?plate.light+'00':'#ffba5e00');
  c.globalAlpha=pulse*.52;c.fillStyle=light;c.fillRect(x-31,y-31,62,62);
 }
 c.restore();return true;
}

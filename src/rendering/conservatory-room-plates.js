import {DeferredImage} from './asset-requests.js';

const plates=[
 {id:'root',role:'hall',doors:15,lamps:[[190,28],[480,28],[770,28],[30,150],[928,150]]},
 {id:'moss',role:'hall',doors:15,lamps:[]},
 {id:'passage',role:'passage',doors:15,lamps:[[382,31],[578,31],[29,159],[931,159]]},
 {id:'nest',role:'event',doors:15,lamps:[[373,25],[587,25],[31,119],[929,119]]},
];
export const conservatoryPlateFiles=plates.map(({id})=>'conservatory-room-'+id+'-v1.png');
const images=new Map();
let pending;

export function loadConservatoryRoomPlates(){
 if(pending)return pending;
 if(typeof Image==='undefined')return Promise.resolve(false);
 pending=Promise.all(plates.map((plate,i)=>new Promise(resolve=>{
  const image=new DeferredImage();
  image.onload=()=>{
   if(image.naturalWidth!==960||image.naturalHeight!==540){resolve(false);return;}
   images.set(plate.id,image);resolve(true);
  };
  image.onerror=()=>resolve(false);
  image.src=new URL('../../assets/images/'+conservatoryPlateFiles[i],import.meta.url).href;
 }))).then(results=>results.some(Boolean));
 return pending;
}

export function conservatoryRoomPlate(run,room){
 if(run?.floor!==4||!room||room.footprint||!images.size)return null;
 const mask=(room.doorPositions??[0,0,0,0]).reduce((m,at,d)=>at===null?m:m|1<<d,0);
 const matching=plates.filter(p=>images.has(p.id)&&(p.doors&mask)===mask);
 const role=room.poisonNest||room.type==='event'?'event':
  ['vertical','horizontal','compact','staggered','maze'].includes(room.shape)?'passage':'hall';
 const preferred=matching.filter(p=>p.role===role);
 const pool=preferred.length?preferred:matching.filter(p=>p.role==='hall');
 const key=((run.seed??0)^Math.imul(room.x+17,73856093)^Math.imul(room.y+19,19349663))>>>0;
 return pool[key%pool.length]??null;
}

export function drawConservatoryRoomPlate(c,run,room){
 const plate=conservatoryRoomPlate(run,room);
 if(!plate)return false;
 c.save();c.imageSmoothingEnabled=false;c.drawImage(images.get(plate.id),0,0,960,540);c.restore();
 return true;
}

export function drawConservatoryPlateLights(c,run,room,reduced){
 const plate=conservatoryRoomPlate(run,room);
 if(!plate?.lamps.length)return false;
 if(reduced)return true;
 c.save();
 for(const [i,[x,y]] of plate.lamps.entries()){
  const covered=room.doorPositions?.some((at,d)=>at!==null&&
   (d===0&&y<64&&Math.abs(at-x)<45||d===1&&x>920&&Math.abs(at-y)<37||
    d===3&&x<40&&Math.abs(at-y)<37));
  if(covered)continue;
  const pulse=.5+.28*Math.sin(run.elapsed*8+i*3)+.12*Math.sin(run.elapsed*17+i);
  const light=c.createRadialGradient(x,y,1,x,y,31);
  light.addColorStop(0,'#ffd08770');light.addColorStop(1,'#ffba5e00');
  c.globalAlpha=pulse*.52;c.fillStyle=light;c.fillRect(x-31,y-31,62,62);
 }
 c.restore();return true;
}

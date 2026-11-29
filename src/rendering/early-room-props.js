import {roomDoorFrame,roomGeometry} from '../world/room-geometry.js';

const props=typeof Image==='undefined'?null:new Image();
if(props)props.src=new URL('../../assets/images/early-room-props-v1.png',import.meta.url).href;
export const earlyRoomPropsReady=run=>run.campaign==='expanded'&&!run.key&&run.floor<2
 &&props?.naturalWidth===256&&props.naturalHeight===128;

export function drawEarlyNorthWall(c,room,hasDoor,locked){
 const f=roomGeometry(room).footprint;
 const left=f?.x??0, top=f?.y??0, right=left+(f?.width??960);
 const door=hasDoor?roomDoorFrame(room,0):null;
 const spans=door?[[left,door.x],[door.x+80,right]]:[[left,right]];
 c.save();
 c.imageSmoothingEnabled=false;
 for(const [start,end] of spans){
  c.save();
  c.beginPath();c.rect(start,top,Math.max(0,end-start),44);c.clip();
  for(let x=start;x<end;x+=96)c.drawImage(props,0,0,128,72,x,top,96,44);
  c.restore();
 }
 if(door&&!locked)c.drawImage(props,128,0,80,76,door.x,door.y,80,46);
 c.restore();
}

// Match the obstacle's base to its collision box. Leave other props to their normal renderer.
export function drawEarlyPillar(c,o){
 if(o.type!=='rock')return false;
 const h=Math.min(o.h+18,76);
 c.save();
 c.imageSmoothingEnabled=false;
 c.fillStyle='#111924';
 c.fillRect(o.x,o.y,o.w,o.h);
 c.drawImage(props,208,0,46,96,o.x,o.y+o.h-h,o.w,h);
 c.restore();
 return true;
}

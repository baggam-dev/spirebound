// Presentation only: deterministic room details, no gameplay RNG or saved state.
import {drawReferenceMordoSlash} from './reference-frame-art.js';
import {roomDoorFrame,roomGeometry} from '../world/room-geometry.js';
import {seededRandom} from '../game/random.js';
export const MORDO_COLLAPSE_SECONDS=2.4;
export function collapseShake(token,reduced=false){
 if(reduced||token?.kind!=='return'||(!token.fresh||!token.mordo))return {x:0,y:0};
 const t=token.elapsed,q=Math.max(0,1-t/MORDO_COLLAPSE_SECONDS),strength=9*q*q;
 return {x:Math.sin(t*83)*strength,y:Math.sin(t*109+1)*strength*.7};
}
export function drawMordoCollapse(c,token,reduced=false){
 if(token?.kind!=='return'||(!token.fresh||!token.mordo)||token.elapsed>=MORDO_COLLAPSE_SECONDS)return;
 const t=token.elapsed,fade=Math.min(1,t/.2,(MORDO_COLLAPSE_SECONDS-t)/.35);
 c.save();c.beginPath();c.rect(0,0,960,540);c.clip();c.globalAlpha*=Math.max(0,fade);
 c.fillStyle='#110d1a';c.fillRect(0,0,960,25);c.fillRect(0,487,960,53);
 if(!reduced){for(let i=0;i<18;i++){const x=35+(i*137)%890,phase=(t*.7+i*.117)%1,y=-30+phase*530;c.fillStyle='#15121f88';c.fillRect(x+12,490,12,4);c.fillStyle=i%2?'#625866':'#93827d';c.fillRect(x,y,5+i%5,8+i%7);}}
 c.textAlign='center';c.font='bold 18px Galmuri, monospace';c.fillStyle='#ecd3ae';c.fillText('문을 봉해라… 누구도 나가지 못하게…',480,516);
 c.restore();
}
export function drawCollapseEnvironment(c,s,r,reduced=false){
 if(!s?.key||s.practice||s.bossLayoutVersion===1&&s.campaign!=='expanded')return;
 const seed=(s.floor+1)*71+(r.x||0)*37+(r.y||0)*101,t=s.elapsed||0;
 const {frame,footprint}=roomGeometry(r),bounds=footprint||frame;
 const doorZones=(r.doorPositions||[]).flatMap((at,d)=>at===null?[]:[{...roomDoorFrame(r,d),w:d%2?29:80,h:d%2?70:61}]);
 const byDoor=(x,y)=>doorZones.some(p=>x>=p.x-30&&x<=p.x+p.w+30&&y>=p.y-30&&y<=p.y+p.h+30);
 const seam=s.floor===3||s.floor===6||s.floor===8?'#8a688988':s.floor===7?'#a3709988':'#b95b3e88';
 c.save();c.beginPath();c.rect(bounds.x+25,bounds.y+45,bounds.width-50,bounds.height-85);c.clip();c.setLineDash([]);
 if(s.campaign==='expanded')drawReturnFractures(c,bounds,s.floor,seed,t,doorZones,reduced);
 // Sparse floor fissures stay away from the central path and door centres.
 for(let i=0;i<14;i++){
  const x=65+(seed+i*149)%825,y=85+(seed*3+i*89)%370;
  if(Math.abs(x-480)<90||Math.abs(y-270)<45||byDoor(x,y))continue;
  c.strokeStyle='#120f16';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+12,y+8);c.lineTo(x+7,y+20);c.lineTo(x+22,y+30);c.stroke();
  c.strokeStyle=seam;c.lineWidth=1;c.stroke();
 }
 for(let i=0;i<12;i++){
  const side=i%4,u=80+(seed+i*113)%(side<2?350:780),x=side===0?36:side===1?916:u,y=side<2?u:side===2?54:481;
  if(Math.abs(x-480)<65||Math.abs(y-270)<60||byDoor(x,y))continue;
  c.strokeStyle='#b75d4380';c.lineWidth=2;c.beginPath();c.moveTo(x-6,y-10);c.lineTo(x+3,y);c.lineTo(x-4,y+12);c.stroke();
  const flicker=reduced?0:Math.sin(t*5+i)*2;c.fillStyle='#ce692e99';c.fillRect(x,y-7-flicker,4,10+flicker);c.fillStyle='#efbd6388';c.fillRect(x+1,y-3,2,5);
 }
 if(!reduced){const phase=(t*.22+seed*.01)%1;if(phase<.3){const x=90+(seed*19)%780,y=60+phase*1400;c.fillStyle='#8b7c79';c.fillRect(x,y,4,7);}}
 c.restore();
}

function drawReturnFractures(c,bounds,floor,seed,time,doors,reduced){
 const random=seededRandom(seed>>>0);
 const {x,y,width,height}=bounds;
 const stone=floor>=7?'#aca0bd':floor>=4?'#b97c54':'#e8b075';
 const ember=floor>=7?'#7d5686':floor>=4?'#9b4939':'#b45730';
 const lit=floor<7;
 c.save();
 const alpha=c.globalAlpha;
 for(let i=0;i<6;i++){
  const side=i%2?1:-1;
  const start={x:x+width/2+side*(width/2-44),y:y+85+i%3*(height-168)/2};
  const points=[start];
  for(let j=1;j<=4;j++){
   points.push({x:start.x-side*j*(18+random()*12),y:start.y+(random()-.5)*30+(i%3-1)*j*5});
  }
  if(points.some(at=>doors.some(door=>Math.abs(at.x-door.x)<62&&Math.abs(at.y-door.y)<58)))continue;
  c.beginPath();for(const at of points)c.lineTo(Math.round(at.x),Math.round(at.y));
  c.lineWidth=5;c.strokeStyle='#131017';c.globalAlpha=alpha*.74;c.stroke();
  c.lineWidth=1.5;c.strokeStyle=ember;c.globalAlpha=alpha*(reduced?.46:.52+.12*Math.sin(time*3+i));c.stroke();
  const root=points[2],branch=points[3];
  c.beginPath();c.moveTo(root.x,root.y);c.lineTo(branch.x,branch.y+17);c.lineTo(branch.x-side*14,branch.y+25);
  c.strokeStyle=stone;c.globalAlpha=alpha*.38;c.lineWidth=1;c.stroke();
  if(lit&&!reduced){
   for(let j=0;j<4;j++){
    const phase=(time*.45+j*.27+i*.13)%1;
    c.globalAlpha=alpha*.54*(1-phase);c.fillStyle=j%2?stone:ember;
    c.fillRect(Math.round(root.x-side*(10+j*4)+Math.sin(phase*5+j)*9),Math.round(root.y-phase*48),2,2);
   }
  }
 }
 c.restore();
}

export function drawMordoAttackOrnaments(c,e,a,{flash=false,reduced=false}={}){
 if(e.variant!=='king'||e.hp<=0||!a)return;
 c.save();c.setLineDash([]);c.globalAlpha*=reduced?.35:flash?.75:.4;c.strokeStyle=flash?'#f4d79b':'#b779e8';c.lineWidth=flash?3:1;
 const mark=a.kind==='mark'||a.kind==='blink',x=mark?a.tx:a.x,y=mark?a.ty:a.y;
 if(mark){const radius=a.kind==='blink'?35:65;c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.stroke();for(let i=0;i<6;i++){const angle=i*Math.PI/3;c.beginPath();c.moveTo(x+Math.cos(angle)*(radius-8),y+Math.sin(angle)*(radius-8));c.lineTo(x+Math.cos(angle)*radius,y+Math.sin(angle)*radius);c.stroke();}}
 const slashArt=flash&&drawReferenceMordoSlash(c,e,a,{reduced});
 if(!reduced&&flash&&!slashArt){for(let i=0;i<12;i++){const angle=(a.aim||0)+i*Math.PI/6,reach=20+(1-a.time/.18)*50;c.fillStyle=i%3?'#b880e2':'#f4d79b';c.fillRect(x+Math.cos(angle)*reach,y+Math.sin(angle)*reach,2,4);}}
 if(a.kind==='slash'&&flash){c.beginPath();c.arc(x,y,Math.min(150,e.hp/e.max<=.65?165:145),a.aim-1.15,a.aim+1.15);c.stroke();}
 c.restore();
}

import {drawEnemyField,drawEnemyImpact} from './enemy-attack-vfx.js';
import {drawPoisonPool} from './poison-pool-art.js';
// Ally fields keep open centers; hostile fields share the real clipped boundary.
export function drawSoftField(c,x,y,r,color,opacity=.25){
 if(!(r>0))return;c.save();const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,color+'99');g.addColorStop(.55,color+'70');g.addColorStop(.82,color+'38');g.addColorStop(1,color+'00');
 c.globalAlpha*=opacity;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
}
export function drawGroundField(c,z,kind,time=0,reduced=false){
 if(kind==='hostile'||kind==='gas'){drawPoisonPool(c,z,time,reduced,kind==='gas');return;}
 if(kind==='warning'||kind==='blast'){drawEnemyField(c,z.x,z.y,z.r,{kind:'warning',time,reduced,progress:1-Math.min(1,z.time??1)});return;}
 if(kind!=='fire'||!(z.r>0))return;
 const color='#f7a45c';
 c.save();time=reduced?0:time;const baseAlpha=c.globalAlpha*Math.min(1,Math.max(0,z.time??1)/.35);c.globalAlpha=baseAlpha;
 const glow=c.createRadialGradient(z.x,z.y,0,z.x,z.y,z.r);glow.addColorStop(0,color+'00');glow.addColorStop(.5,color+'0b');glow.addColorStop(.78,color+'25');glow.addColorStop(1,color+'00');c.globalAlpha*=reduced?.3:.5;c.fillStyle=glow;c.fillRect(z.x-z.r,z.y-z.r,z.r*2,z.r*2);
 c.beginPath();c.arc(z.x,z.y,Math.max(0,z.r-2),0,Math.PI*2);c.clip();
 const count=reduced?3:7;
 for(let i=0;i<count;i++){
  const a=i*2.4,rad=z.r*(.55+.3*(i+.5)/count),x=Math.round(z.x+Math.cos(a)*rad),y=Math.round(z.y+Math.sin(a)*rad),phase=(time*1.6+i*.31)%1;
  c.globalAlpha=baseAlpha*(reduced?.14:.3)*(reduced?1:.35+.65*Math.sin(phase*Math.PI));
  const h=4+Math.round((1-phase)*9);
  c.fillStyle='#a84935';c.fillRect(x-3,y-h,6,h);c.fillStyle='#ed9556';c.fillRect(x-2,y-h-2,3,h+1);c.fillRect(x+1,y-h+3,2,h-2);
  if(!reduced&&phase<.6){c.fillStyle='#ffe3a1';c.fillRect(x-1,y-h+2,2,3);}
 }
 c.restore();
}
export function drawAuraField(c,p,r,time,shieldReady){
 c.save();drawSoftField(c,p.x,p.y,r,'#a6d7d0',.2);
 for(let i=0;i<7;i++){const a=i*2.4+time*.2,rad=r*Math.sqrt((i+.5)/7)*.7;c.fillStyle='#a6d7d055';c.fillRect(p.x+Math.cos(a)*rad,p.y+Math.sin(a)*rad,3,2);}
 if(shieldReady){drawSoftField(c,p.x,p.y,29,'#bde9ff',.45);c.fillStyle='#d7f2ff';c.fillRect(p.x-3,p.y-33,6,4);}
 c.restore();
}
export function drawBurst(c,f,reduced=false){
 if(!f.groundBurst)return false;const p=1-Math.max(0,Math.min(1,f.t/(f.duration||.6)));
 if(f.hostileBurst){drawEnemyImpact(c,f.x,f.y,f.r,p,{reduced,color:f.color});return true;}
 if(!(f.t>0))return true;
 c.save();c.beginPath();c.arc(f.x,f.y,Math.max(0,f.r),0,Math.PI*2);c.clip();c.globalAlpha*=(1-p)**1.5;const spread=1-(1-p)**2;
 for(let i=0;i<(reduced?4:10);i++){const a=i*2.4,rr=f.r*(.15+spread*.65),x=Math.round(f.x+Math.cos(a)*rr),y=Math.round(f.y+Math.sin(a)*rr*.8-Math.sin(p*Math.PI)*(reduced?0:6));c.fillStyle=i%2?f.color:'#d3c6a3';c.fillRect(x-1,y-1,reduced?2:3,2);}
 c.restore();return true;
}

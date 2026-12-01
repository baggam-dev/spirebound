import {crossbowCofferPoint,crossbowLeverPoint} from '../world/crossbow-gallery.js';

export function drawCrossbowGalleryEntrance(c,x,y,d){
 c.save();c.translate(x+(d%2?14:40),y+(d%2?35:18));c.rotate(d*Math.PI/2);
 c.fillStyle='#1b1313';c.fillRect(-13,-8,26,16);
 c.strokeStyle='#ba8256';c.strokeRect(-12.5,-7.5,25,15);
 c.fillStyle='#f1ba78';c.fillRect(-7,1,14,2);c.fillRect(-1,-5,2,10);
 c.fillRect(-9,-2,2,4);c.fillRect(7,-2,2,4);c.restore();
}

export function drawCrossbowGallery(c,s,r,reduced=false){
 if(!r.crossbowGallery)return;
 c.save();
 for(const {x,y,w,h} of r.obstacles){
  c.fillStyle='#321e1a';c.fillRect(x+4,y+h-16,w-8,11);
  c.fillStyle='#b78454';c.fillRect(x+4,y+h-16,w-8,2);c.fillStyle='#715038';c.fillRect(x+4,y+h-7,w-8,2);
  c.fillStyle='#d59a61';for(let n=12;n<w-6;n+=14)c.fillRect(x+n,y+h-12,2,2);
 }
 const point=crossbowLeverPoint;
 c.save();c.translate(point.x,point.y);
 c.fillStyle='#211719a0';c.fillRect(-23,-7,46,16);
 c.fillStyle='#69492e';c.fillRect(-19,-12,38,15);
 c.fillStyle='#a3744c';c.fillRect(-19,-12,38,3);c.fillStyle='#2c231f';c.fillRect(-12,-9,24,7);
 const ready=!s.key&&!r.trialState;
 const handleX=ready?-13:13;
 c.strokeStyle='#231719';c.lineWidth=8;c.beginPath();c.moveTo(0,-8);c.lineTo(handleX,-26);c.stroke();
 c.strokeStyle='#b98553';c.lineWidth=3;c.stroke();
 c.fillStyle=ready?'#f1aa6b':'#807971';c.fillRect(handleX-5,-31,10,7);
 c.restore();
 const {x,y}=crossbowCofferPoint,open=r.trialState==='reward'||r.trialState==='done';
 c.translate(x,y);
 if(r.trialState==='reward'){
  const glow=c.createRadialGradient(0,-14,2,0,-12,44);
  const pulse=reduced?1:.8+.2*Math.sin(s.elapsed*5);
  glow.addColorStop(0,'#ffd58c99');glow.addColorStop(1,'#ffb26400');
  c.save();c.globalAlpha=pulse;c.fillStyle=glow;c.fillRect(-44,-57,88,88);c.restore();
 }
 c.fillStyle='#251719';c.fillRect(-27,-14,54,19);
 c.fillStyle='#6e402d';c.fillRect(-23,-13,46,14);
 c.fillStyle='#bd8754';c.fillRect(-23,-13,46,2);c.fillRect(-19,-12,3,12);c.fillRect(16,-12,3,12);
 c.fillStyle=open?'#2e2121':'#815032';c.fillRect(-25,open?-27:-23,50,10);
 c.fillStyle='#c6955b';c.fillRect(-25,open?-27:-23,50,2);
 c.fillStyle=r.trialState==='reward'?'#ffde93':'#aa7b45';c.fillRect(-5,-14,10,7);
 c.restore();
}

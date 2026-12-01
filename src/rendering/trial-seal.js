// Drawn underneath danger outlines and enemy shots.
export function drawTrialSeal(c,t,{reduced=false}={}){
 if(!t)return;
 const p=Math.max(0,Math.min(1,t.elapsed/t.duration)),entry=t.kind==='entry';
 const fade=Math.min(1,p*7,Math.max(0,(1-p)*5)),radius=entry?28+45*(1-(1-p)**3):42+p*38;
 c.save();c.translate(t.x,t.y);c.scale(1,.46);
 const glow=c.createRadialGradient(0,0,0,0,0,radius+18);
 glow.addColorStop(0,entry?'#966cb736':'#edb86c55');glow.addColorStop(1,'#00000000');
 c.globalAlpha*=fade*(reduced?.65:.85);c.fillStyle=glow;
 c.fillRect(-radius-18,-radius-18,(radius+18)*2,(radius+18)*2);
 c.lineWidth=reduced?2:3;c.strokeStyle=entry?'#b397dc':'#f0cc8f';c.fillStyle=entry?'#d9bff9':'#f4d4a2';
 for(let i=0;i<4;i++){
  const a=i*Math.PI/2,spread=entry?0:p*14;
  c.save();c.translate(Math.cos(a)*spread,Math.sin(a)*spread);c.beginPath();c.arc(0,0,radius,a+.13,a+Math.PI/2-.16);c.stroke();
  if(!reduced){c.beginPath();c.moveTo(Math.cos(a)*radius,Math.sin(a)*radius);c.lineTo(Math.cos(a)*(radius+8),Math.sin(a)*(radius+8));c.stroke();}c.restore();
 }
 c.restore();c.save();c.translate(t.x,t.y);c.globalAlpha*=fade;
 if(entry){
  const width=Math.round(4+Math.min(1,p*4)*12);
  c.fillStyle='#4b2c57';c.fillRect(-width/2-1,-83,width+2,8);
  c.fillStyle='#f5dfad';c.fillRect(-width/2,-84,width,5);
  c.fillStyle='#ac765d';c.fillRect(-1,-84,2,6);
 }else for(let i=0,n=reduced?4:15;i<n;i++){
  const a=i*2.39996,r=24*(1-p)+Math.sin(p*Math.PI)*65;
  const x=Math.round(Math.cos(a)*r),y=Math.round(Math.sin(a)*r*.42-p*(46+i%5*7));
  c.fillStyle=i%3?'#efbb73':'#fff2cf';c.fillRect(x,y,2,i%3+2);
 }
 c.restore();
}

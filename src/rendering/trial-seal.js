// Drawn underneath danger outlines and enemy shots.
export function drawTrialSeal(c,t,{reduced=false}={}){
 if(!t)return;
 const p=Math.max(0,Math.min(1,t.elapsed/t.duration)),entry=t.kind==='entry';
 if(!entry){drawTrialClear(c,p,reduced);return;}
 const fade=Math.min(1,p*7,Math.max(0,(1-p)*5)),radius=28+45*(1-(1-p)**3);
 c.save();c.translate(t.x,t.y);c.scale(1,.46);
 const glow=c.createRadialGradient(0,0,0,0,0,radius+18);
 glow.addColorStop(0,'#966cb736');glow.addColorStop(1,'#00000000');
 c.globalAlpha*=fade*(reduced?.65:.85);c.fillStyle=glow;
 c.fillRect(-radius-18,-radius-18,(radius+18)*2,(radius+18)*2);
 c.lineWidth=reduced?2:3;c.strokeStyle='#b397dc';
 for(let i=0;i<4;i++){
  const a=i*Math.PI/2;
  c.beginPath();c.arc(0,0,radius,a+.13,a+Math.PI/2-.16);c.stroke();
  if(!reduced){c.beginPath();c.moveTo(Math.cos(a)*radius,Math.sin(a)*radius);c.lineTo(Math.cos(a)*(radius+8),Math.sin(a)*(radius+8));c.stroke();}
 }
 c.restore();c.save();c.translate(t.x,t.y);c.globalAlpha*=fade;
  const width=Math.round(4+Math.min(1,p*4)*12);
  c.fillStyle='#4b2c57';c.fillRect(-width/2-1,-83,width+2,8);
  c.fillStyle='#f5dfad';c.fillRect(-width/2,-84,width,5);
  c.fillStyle='#ac765d';c.fillRect(-1,-84,2,6);
 c.restore();
}

function drawTrialClear(c,p,reduced){
 const opacity=Math.min(1,p*10,(1-p)*7), expansion=1-(1-p)**3;
 const crestRadius=reduced?72:56+32*expansion;
 c.save();
 c.translate(c.canvas.width/2,c.canvas.height/2-34);
 c.globalAlpha*=opacity;
 const glow=c.createRadialGradient(0,0,10,0,0,245);
 glow.addColorStop(0,'#ce9ee35c');
 glow.addColorStop(.45,'#683a9652');
 glow.addColorStop(1,'#683a9600');
 c.fillStyle=glow;
 c.fillRect(-245,-245,490,490);
 if(!reduced){
  for(let i=0;i<2;i++){
   const progress=Math.max(0,(p-i*.12)/(1-i*.12));
   const spread=1-(1-progress)**3;
   c.save();
   c.globalAlpha*=.65*Math.sin(progress*Math.PI);
   c.strokeStyle=i?'#e8aeff':'#ffda9e';
   c.lineWidth=3-i;
   c.beginPath();
   c.ellipse(0,0,60+285*spread,34+125*spread,0,0,Math.PI*2);
   c.stroke();
   c.restore();
  }
  for(let i=0;i<30;i++){
   const angle=i*2.39996, distance=crestRadius+expansion*(16+i%7*14);
   const x=Math.round(Math.cos(angle)*distance),y=Math.round(Math.sin(angle)*distance*.76-p*(i%5)*15);
   c.fillStyle=i%3?'#f8d7a4':'#dfbaff';
   c.fillRect(x,y,i%4===0?3:2,i%4===0?6:2);
  }
 }
 c.strokeStyle='#edc3fc';
 c.lineWidth=2;
 for(let i=0;i<8;i++){
  const angle=i*Math.PI/4;
  c.beginPath();
  c.arc(0,0,crestRadius,angle+.1,angle+Math.PI/4-.1);
  c.stroke();
 }
 c.fillStyle='#2b193e';
 c.strokeStyle='#ffdea7';
 c.lineWidth=3;
 c.beginPath();
 c.moveTo(0,-52);c.lineTo(42,-19);c.lineTo(30,23);
 c.lineTo(0,52);c.lineTo(-30,23);c.lineTo(-42,-19);
 c.closePath();c.fill();c.stroke();
 c.strokeStyle='#fff0cd';
 c.lineWidth=6;
 c.beginPath();c.moveTo(-18,-1);c.lineTo(-6,12);c.lineTo(19,-16);c.stroke();
 c.restore();
}

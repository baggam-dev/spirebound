const TAU=Math.PI*2;
const radius=155;
const vertices=Array.from({length:6},(_,i)=>{
 const angle=i*TAU/6-Math.PI/2;
 return {x:Math.cos(angle)*radius,y:Math.sin(angle)*radius};
});
const strands=vertices.flatMap((from,edge)=>{
 const to=vertices[(edge+2)%6];
 return Array.from({length:18},(_,i)=>{
  const t=(i+.5)/18,phase=i*1.81+edge*2.37;
  const jitter=Math.sin(phase*1.41)*5;
  return {x:from.x+(to.x-from.x)*t+jitter,y:from.y+(to.y-from.y)*t-jitter*.65,phase};
 });
});
const rim=Array.from({length:36},(_,i)=>{
 const angle=i*TAU/36+Math.sin(i*2.4)*.045,r=168+Math.sin(i*2.7)*9;
 return {x:Math.cos(angle)*r,y:Math.sin(angle)*r,phase:i*2.31};
});

export function drawShadowSigil(c,time,{ready=false,reduced=false}={}){
 c.save();
 c.translate(480,275);
 const strength=ready?.29:1,clock=reduced||ready?0:time;
 c.globalAlpha*=strength;
 const opacity=c.globalAlpha;
 const haze=c.createRadialGradient(0,0,12,0,0,184);
 haze.addColorStop(0,'#0d071666');
 haze.addColorStop(.54,'#1a0c2466');
 haze.addColorStop(.84,'#220e2b48');
 haze.addColorStop(1,'#17081e00');
 c.fillStyle=haze;c.fillRect(-184,-184,368,368);

 // The star reads through overlapping pools of light with gaps between their cores.
 for(const p of strands){
  const wave=.5+.5*Math.sin(clock*2.4+p.phase);
  const x=Math.round(p.x+Math.sin(clock*1.7+p.phase)*2),y=Math.round(p.y);
  c.globalAlpha=opacity*(.08+wave*.11);
  c.fillStyle='#a050bd';
  c.beginPath();c.ellipse(x,y,12+wave*5,8+wave*3,p.phase,0,TAU);c.fill();
  c.globalAlpha=opacity*(.08+wave*.32);
  c.fillStyle=Math.sin(p.phase*1.9)>.49?'#b34559':'#a05fbf';
  c.fillRect(x-3-wave*2,y-1,5+wave*4,2+wave*2);
  if(wave>.73){
   c.fillStyle='#d29edb';
   c.fillRect(x,y-2,2,2);
  }
 }

 for(const [i,p] of rim.entries()){
  const wave=.5+.5*Math.sin(clock*(1.6+i%3*.3)+p.phase);
  const x=Math.round(p.x),y=Math.round(p.y),height=Math.round(4+wave*12);
  const drift=Math.round(Math.sin(clock*2+p.phase)*5);
  c.globalAlpha=opacity*(.14+wave*.24);
  c.fillStyle=i%5<2?'#b63151':'#7946af';
  c.beginPath();
  c.moveTo(x-9,y+2);c.quadraticCurveTo(x-4,y-7,x+drift,y-height);
  c.quadraticCurveTo(x+2,y-5,x+9,y+1);c.quadraticCurveTo(x+3,y+7,x-9,y+2);c.fill();
  c.globalAlpha=opacity*(.21+wave*.34);
  c.fillStyle=i%5<2?'#d47983':'#b68ada';
  c.fillRect(x-2,y-3,4,2);
  if(!reduced&&!ready&&i%3===0){
   const life=(time*.55+i*.137)%1;
   c.globalAlpha=opacity*(1-life)*.7;
   c.fillRect(x+Math.round(drift*life),y-height-Math.round(life*17),2,2);
  }
 }
 c.restore();
}

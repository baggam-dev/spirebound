export function applyDefenseStancePose(c,p,guard){
 if(!guard)return;
 const lift=Math.sin(Math.PI*Math.min(1,guard.t/guard.duration));
 c.translate(p.x,p.y);
 c.translate(-Math.cos(guard.angle)*4*lift,-2*lift);
 c.rotate(-Math.cos(guard.angle)*.14*lift);
 c.translate(-p.x,-p.y);
}

export function drawDefenseStance(c,p,guard,reduced=false){
 if(!guard)return;
 const remaining=Math.max(0,guard.t/guard.duration),progress=1-remaining;
 c.save();
 c.translate(Math.round(p.x),Math.round(p.y-14));
 c.rotate(guard.angle);
 c.translate(10+Math.sin(progress*Math.PI)*3,0);
 c.rotate(-.22*(1-progress));
 c.globalAlpha*=Math.min(1,remaining*4);
 c.fillStyle='#493c39';c.fillRect(-3,-14,6,29);
 c.fillStyle='#e8ce9a';c.fillRect(-2,-13,3,25);
 c.fillStyle='#fff4cf';c.fillRect(-1,-12,1,18);
 c.fillStyle='#ac8052';c.fillRect(-5,10,10,2);c.fillRect(-1,12,3,5);
 const spread=4+progress*18;
 for(let i=0;i<(reduced?3:8);i++){
  const angle=(i-3.5)*.58;
  c.fillStyle=i%2?'#ffe3a8':'#cf9e5d';
  c.fillRect(Math.round(3+Math.cos(angle)*spread),Math.round(Math.sin(angle)*spread),2,1+i%2);
 }
 c.restore();
}

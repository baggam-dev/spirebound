export function wardenShake(r,reduced=false){
 const remaining=r?.wardenArrival||0;if(reduced||remaining<=0)return {x:0,y:0};
 const age=1-remaining,strength=Math.sin(age*Math.PI)*1.5;
 return {x:Math.round(Math.sin(age*83)*strength),y:Math.round(Math.cos(age*67)*strength)};
}
export function drawWardenAwakening(c,r,reduced=false){
 const remaining=r.wardenArrival||0;if(remaining<=0)return;const age=1-remaining;
 c.save();c.beginPath();c.rect(26,45,908,455);c.clip();
 if(r.openingWarden){
  const boss=r.enemies.find(e=>e.type==='boss'&&e.hp>0);
  if(boss)drawOpeningWarden(c,boss,age,reduced);
 }
 for(let i=0;i<(reduced?8:20);i++){
  const delay=(i*37%60)/100,life=Math.max(0,age-delay);if(life<=0)continue;
  const x=150+i*137%650,y=48+life*life*(260+i%4*60);
  c.globalAlpha=Math.min(.55,life*2)*(1-age*.5);c.fillStyle=i%3?'#a09b8b':'#6b6962';c.fillRect(Math.round(x),Math.round(y),i%3?2:3,2+i%2);
 }
 c.restore();
}

function drawOpeningWarden(c,boss,age,reduced){
 const x=boss.x,y=boss.y,glow=Math.sin(age*Math.PI);
 c.save();
 const column=c.createLinearGradient(x,60,x,y+30);
 column.addColorStop(0,'#8c622c00');
 column.addColorStop(.7,'#d6994a63');
 column.addColorStop(1,'#e9b46a00');
 c.globalAlpha*=glow*(reduced?.5:1);
 c.fillStyle=column;
 for(const side of [-1,1]){
  const left=x+side*117-11;
  c.fillRect(left,60,22,y-30);
  c.fillStyle='#ddb17c71';c.fillRect(left+10,80,2,Math.max(0,y-90));
  c.fillStyle=column;
 }
 const radius=reduced?76:32+112*(1-(1-age)**3);
 c.strokeStyle='#d7aa71';c.lineWidth=reduced?1:2;
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3;
  c.beginPath();c.ellipse(x,y+9,radius,radius*.38,0,a+.1,a+.82);c.stroke();
 }
 c.restore();
}

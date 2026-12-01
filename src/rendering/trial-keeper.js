const palette={o:'#151419',s:'#321f3c',m:'#55385d',h:'#825984',g:'#a68957',p:'#deb480',w:'#fff0ba',f:'#8d644e'};
export const keeperPixels=[
 '..........oo............',
 '.........omho...........',
 '........omhhmo..........',
 '.......omhoohmo.........',
 '.......ohofgomo.........',
 '.......osoffomo.........',
 '......oommffmoo.........',
 '.....omhhmggmhmo........',
 '....ohhmsmggmmhmo.......',
 '....ohmssmmsmmsmo...w...',
 '....omsoossmommoo..pwp..',
 '....omsoomsoosmo...pgp..',
 '.....ofoggggofgo..ogggo.',
 '.....oogpppgoggoo.ogwgo.',
 '......ogpgpgo.s.ooopppo.',
 '......oggggoo.s....ogo..',
 '......omssmossmo...ooo..',
 '.....ohmssmomsmmo.......',
 '.....omssmmsmssmo.......',
 '....ohmssmmsmsmmmo......',
 '....omssmmsmsmssmo......',
 '...oomsmmmsmsmsmmoo.....',
 '...ogmmggssgsgmgmgo.....',
 '...oooofgoooooogfooo....',
 '.......ooo....ooo.......',
];

export function drawTrialKeeper(c,x,y,room,time,reduced){
 if(room.used&&!['active','reward'].includes(room.trialState))return;
 const ready=room.trialState==='reward',p=reduced?0:time;
 c.save();
 c.translate(Math.round(x),Math.round(y+13));
 c.fillStyle='#101017b0';c.beginPath();c.ellipse(0,0,26,7,0,0,Math.PI*2);c.fill();
 const glow=c.createRadialGradient(19,-28,0,19,-28,25);
 glow.addColorStop(0,ready?'#f9cd7b66':'#e9af6544');glow.addColorStop(1,'#e9af6500');
 c.fillStyle=glow;c.fillRect(-6,-53,50,50);
 keeperPixels.forEach((row,j)=>Array.from(row).forEach((pixel,i)=>{
  if(!palette[pixel])return;
  c.fillStyle=palette[pixel];c.fillRect(i*2-24,j*2-50,2,2);
 }));
 if(ready){
  for(let i=-1;i<=1;i++){
   const py=-62+Math.round(Math.sin(p*3+i)*3),px=i*14;
   c.fillStyle='#cca57655';c.fillRect(px-3,py-4,6,8);
   c.fillStyle='#f9df9f';c.fillRect(px-1,py-3,2,6);c.fillRect(px-3,py-1,6,2);
  }
 }
 c.restore();
}

export function drawBlessingDoor(c,x,y,vertical,time,reduced){
 c.save();
 c.translate(Math.round(x+(vertical?14:40)),Math.round(y+(vertical?35:17)));
 const timePhase=reduced?0:time;
 const glow=c.createRadialGradient(0,0,2,0,0,38);
 glow.addColorStop(0,'#fff4be4a');glow.addColorStop(1,'#dfae5000');
 c.fillStyle=glow;c.fillRect(-38,-38,76,76);
 c.strokeStyle='#b9965e';c.lineWidth=2;c.beginPath();
 if(vertical){c.moveTo(5,-28);c.lineTo(-2,-19);c.lineTo(-2,19);c.lineTo(5,28);}
 else{c.moveTo(-22,5);c.lineTo(-22,-4);c.lineTo(0,-15);c.lineTo(22,-4);c.lineTo(22,5);}
 c.stroke();
 for(const side of [-1,1]){
  const dx=vertical?0:side*29,dy=vertical?side*23:0;
  const tip=Math.sin(timePhase*10+side)>0?1:0;
  c.fillStyle='#51412c';c.fillRect(dx-5,dy+2,10,4);
  c.fillStyle='#e4d1a4';c.fillRect(dx-2,dy-5,4,8);
  c.fillStyle='#f3b45c';c.fillRect(dx-2,dy-10-tip,4,5+tip);
  c.fillStyle='#fff4cc';c.fillRect(dx-1,dy-9-tip,2,4+tip);
  const rise=reduced?5:(timePhase*11+(side+1)*7)%15;
  c.fillStyle='#ffe1a66d';c.fillRect(dx,Math.round(dy-13-rise),2,2);
 }
 c.restore();
}

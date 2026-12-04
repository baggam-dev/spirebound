export function expeditionForkMark(room,floor){
 if(room.middleSanctuary&&!room.used)return {symbol:'+',name:'순례자의 쉼터',reward:'최대 3하트 회복',color:'#9be4cf'};
 if(room.middleAdvance==='prism')return {symbol:'!',name:'프리즘 방면',reward:'상층 계단 경로',color:'#f0b384'};
 if(room.middleAdvance==='gate')return {symbol:'!',name:'수문장 방면',reward:'칼드·베라의 관문',color:'#f0b384'};
 if(room.relicFork&&!room.chestUsed)return {symbol:'◆',name:'정예 관문',reward:'유물 상자',color:'#f4c678',risk:floor===4?'중장병과 돌진병':floor===5?'방패병과 교차 사격':null};
 if(room.trainingFork&&room.trialState!=='done')return {symbol:'✦',name:room.poisonNest?'독 둥지':'석궁 회랑',reward:'기술·보급 택1',color:'#d7b8ff',risk:room.poisonNest?'퍼지는 독 장판':'기둥 뒤에서 회피'};
 return null;
}

export function drawExpeditionForkSign(c,mark,x,y,direction){
 const dx=direction===1?-1:direction===3?1:0;
 const dy=direction===0?1:direction===2?-1:0;
 c.save();
 c.translate(x+dx*74,y+dy*52);
 c.fillStyle='#17131af2';
 const halfHeight=mark.risk?26:20;
 c.fillRect(-53,-halfHeight,106,halfHeight*2);
 c.strokeStyle=mark.color;
 c.lineWidth=1;
 c.strokeRect(-52.5,-halfHeight+.5,105,halfHeight*2-1);
 c.fillStyle=mark.color;
 c.textAlign='center';
 c.font='bold 12px Galmuri, monospace';
 c.fillText(mark.symbol+' '+mark.name,0,mark.risk?-10:-3);
 c.font='11px Galmuri, monospace';
 c.fillText(mark.reward,0,mark.risk?17:12);
 if(mark.risk){c.fillStyle='#e7d4bb';c.fillText(mark.risk,0,4);}
 c.restore();
}

export function drawMiddleSanctuary(c,x,y,available,time,reduced=false){
 c.save();
 c.translate(x,y+7);
 c.scale(1,.54);
 const radius=95;
 const glow=c.createRadialGradient(0,0,10,0,0,radius);
 glow.addColorStop(0,available?'#6adccb60':'#50635d28');
 glow.addColorStop(1,'#30574b00');
 c.fillStyle=glow;
 c.fillRect(-radius,-radius,radius*2,radius*2);
 c.strokeStyle=available?'#8dceba8c':'#758f8261';
 c.lineWidth=2;
 for(let i=0;i<8;i++){
  const a=Math.PI*i/4;
  c.beginPath();c.arc(0,0,62,a+.07,a+.63);c.stroke();
  if(available&&!reduced){
   c.fillStyle='#b9f8e2';
   c.globalAlpha=.24+.2*Math.sin(time*2+i);
   c.fillRect(Math.round(Math.cos(a)*75),Math.round(Math.sin(a)*75),3,3);
   c.globalAlpha=1;
  }
 }
 c.restore();
}

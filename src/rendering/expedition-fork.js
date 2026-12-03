export function expeditionForkMark(room){
 if(room.relicFork&&!room.chestUsed)return {symbol:'◆',name:'정예 관문',reward:'유물 상자',color:'#f4c678'};
 if(room.trainingFork&&room.trialState!=='done')return {symbol:'✦',name:room.poisonNest?'독 둥지':'석궁 회랑',reward:'기술·보급 택1',color:'#d7b8ff'};
 return null;
}

export function drawExpeditionForkSign(c,mark,x,y,direction){
 const dx=direction===1?-1:direction===3?1:0;
 const dy=direction===0?1:direction===2?-1:0;
 c.save();
 c.translate(x+dx*74,y+dy*52);
 c.fillStyle='#17131af2';
 c.fillRect(-53,-20,106,40);
 c.strokeStyle=mark.color;
 c.lineWidth=1;
 c.strokeRect(-52.5,-19.5,105,39);
 c.fillStyle=mark.color;
 c.textAlign='center';
 c.font='bold 12px Galmuri, monospace';
 c.fillText(mark.symbol+' '+mark.name,0,-3);
 c.font='11px Galmuri, monospace';
 c.fillText(mark.reward,0,12);
 c.restore();
}

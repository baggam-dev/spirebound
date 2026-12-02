import {REMNANT_SPLIT_REVEAL_TIME} from '../world/remnant-hunt.js';
import {drawEnemyImpact} from './enemy-attack-vfx.js';
import {drawSoftField} from './ground-visuals.js';

const clamp=n=>Math.max(0,Math.min(1,n));
export const remnantSplitProgress=reveal=>clamp(1-reveal.time/REMNANT_SPLIT_REVEAL_TIME);

export function drawRemnantSplitReveal(c,room,reduced){
 const reveal=room.remnantBattle?.splitReveal;
 if(!reveal)return;
 const progress=remnantSplitProgress(reveal);
 const {x,y}=reveal;
 const alpha=c.globalAlpha;
 c.save();
 if(progress<.38){
  drawSoftField(c,x,y,112,'#a664b9',.64*(1-progress/.38));
  drawEnemyImpact(c,x,y,87,progress/.38,{reduced,color:'#d4a47e'});
 }
 const burst=clamp(progress/.62);
 if(burst<1){
  c.save();c.globalAlpha=alpha*(1-burst)*.75;c.strokeStyle='#eed2af';c.lineWidth=reduced?1:3;
  c.beginPath();c.ellipse(x,y,29+burst*172,12+burst*80,0,0,Math.PI*2);c.stroke();
  if(!reduced)for(let i=0;i<18;i++){
   const angle=i*Math.PI*2/18,distance=18+burst*(92+i%4*21);
   c.fillStyle=i%3?'#bd90e4':'#ffe0ac';
   c.fillRect(x+Math.cos(angle)*distance,y+Math.sin(angle)*distance*.65-18*Math.sin(burst*Math.PI),i%3+2,2);
  }
  c.restore();
 }
 for(const actor of room.enemies){
  if(actor.remnantHuntVersion!==1||actor.hp<=0)continue;
  const phase=clamp((progress-.14-actor.id%2*.045)/.62);
  const arrival=clamp((phase-.68)/.32);
  const shade=actor.id%2?'#ae73d4':'#dba96b';
  const opacity=.24+.48*arrival;
  drawSoftField(c,actor.x,actor.y,37,shade,opacity*(1-progress*.65));
  if(!reduced&&phase>0&&phase<1){
   for(let i=0;i<5;i++){
    const q=clamp(phase-i*.065),eased=q*q*(3-2*q);
    const px=x+(actor.x-x)*eased,py=y+(actor.y-y)*eased-Math.sin(Math.PI*q)*(35+i*3);
    const size=i===0?5:3;
    c.globalAlpha=alpha*(.85-i*.125);
    c.fillStyle=i===0?'#f3d7ad':shade;
    c.beginPath();c.moveTo(px,py-size);c.lineTo(px+size*.7,py);c.lineTo(px,py+size);c.lineTo(px-size*.7,py);c.fill();
   }
  }
  c.globalAlpha=alpha;
  if(arrival>0){
   drawEnemyImpact(c,actor.x,actor.y,35,arrival,{reduced,color:shade,opacity:.7});
  }
 }
 c.restore();
}

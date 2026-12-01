import {coreDurations,coreGazeAngles} from '../combat/remnant-core-attacks.js';
import {drawEnemyBeam,drawEnemyImpact,drawEnemySector} from './enemy-attack-vfx.js';
import {drawSoftField} from './ground-visuals.js';
import {rayEnd} from './remnant-part-effects.js';
import {strokeWarning} from './threat-contours.js';

const TAU=Math.PI*2;
const labels={coreStomp:'지진 충격파',coreGaze:'쌍안 광선',coreDraw:'흡기',corePulse:'턱 맥동',coreFistLeft:'왼손 내려치기',coreFistRight:'오른손 내려치기'};

function wave(c,a,progress,flash){
 const stomp=a.kind==='coreStomp',outer=stomp?238:143,inner=stomp?75:0;
 const from=a.aim+(stomp?.31:0),to=a.aim+TAU-(stomp?.31:0);
 c.beginPath();c.arc(a.x,a.y,outer,from,to);
 if(stomp)c.arc(a.x,a.y,inner,to,from,true);
 c.closePath();c.clip();
 const haze=c.createRadialGradient(a.x,a.y,inner,a.x,a.y,outer);
 haze.addColorStop(0,'#87519613');haze.addColorStop(.68,flash?'#a05ba455':'#9560a324');haze.addColorStop(1,'#f6a46f00');
 c.fillStyle=haze;c.fillRect(a.x-outer,a.y-outer,outer*2,outer*2);
 const reach=inner+(outer-inner)*(flash?.5+.5*progress:.2+.8*progress);
 c.strokeStyle=stomp?'#e8aa71':'#e192cd';c.lineWidth=flash?3:1.5;
 for(let i=0;i<13;i++){
  const start=from+i*(to-from)/13;
  c.beginPath();c.arc(a.x,a.y,reach,start,start+.15+(i%3)*.035);if(flash)c.stroke();else strokeWarning(c);
 }
}

function gust(c,a,progress,reduced){
 drawSoftField(c,a.x,a.y,216,'#65c4b2',.38);
 c.strokeStyle='#7cd7c7';c.lineWidth=1.3;
 for(let i=0;i<(reduced?5:11);i++){
  const angle=i*2.39996,reach=216-(reduced?.44:(progress*1.4+i*.23)%1)*150;
  c.beginPath();
  c.arc(a.x,a.y,reach,angle,angle+.26);c.stroke();
 }
}

export function drawRemnantCoreEffects(c,room,reduced){
 const battle=room.remnantBattle;
 if(battle?.version!==2||battle.stage!=='whole')return;
 for(const [a,flash] of [[battle.coreFlash,true],[battle.coreChain?.attack,false]]){
  if(!a)continue;
  const progress=flash?1-a.time/.22:1-a.time/coreDurations[a.kind];
  c.save();c.globalAlpha*=flash?(1-progress)*.82:.75;
  if(a.kind==='coreStomp'||a.kind==='corePulse'){
   wave(c,a,progress,flash);
   if(flash)drawEnemyImpact(c,a.x,a.y,90,progress,{color:'#e6b38d',reduced});
  }else if(a.kind==='coreDraw'){
   if(!flash)gust(c,a,progress,reduced);
  }else if(a.kind==='coreGaze'){
   for(const offset of coreGazeAngles){
    const aim=a.aim+offset;
    drawEnemyBeam(c,a,rayEnd(a,aim,room.obstacles),{active:flash,width:40,color:'#d986e4',progress,reduced});
   }
  }else drawEnemySector(c,a.x,a.y,176,a.aim,.58,{warning:!flash,fade:1-progress,progress,reduced,accent:'#daa075'});
  c.restore();
  if(!flash){
   c.save();c.font='bold 11px Galmuri, monospace';c.textAlign='center';c.fillStyle='#f2d3d9';
   c.fillText(labels[a.kind],a.x,a.y-95);c.restore();
  }
 }
}

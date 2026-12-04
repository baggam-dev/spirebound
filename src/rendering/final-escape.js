import {FINAL_ESCAPE_DURATION,finalEscapeDuration} from '../world/final-escape.js';
import {shadowWaveTimes} from '../world/shadow-escape.js';
import {objectPoint} from '../world/object-positions.js';
import {drawShadowSigil} from './shadow-sigil.js';
import {drawSoftField} from './ground-visuals.js';

const shadowNames=['수호자','프리즘','슬라임','벨카르','모르도'];
const openedAt=new WeakMap();

function drawOpenExit(c,room,time,reduced){
 const {x,y}=objectPoint(room);
 const t=reduced?0:time,pulse=1+.045*Math.sin(t*4);
 if(!openedAt.has(room))openedAt.set(room,time);
 const opening=reduced?1:Math.max(0,Math.min(1,(time-openedAt.get(room))/.48));
 c.save();c.translate(x,y);
 drawSoftField(c,0,28,100,'#8ce8df',.35);
 c.save();c.translate(0,-3);c.scale(pulse*(.48+.52*opening),pulse*(.8+.2*opening));
 const light=c.createRadialGradient(0,-5,3,0,-5,65);
 light.addColorStop(0,'#dcfff3');light.addColorStop(.25,'#88ded0');
 light.addColorStop(.57,'#365784');light.addColorStop(1,'#21162f');
 c.fillStyle=light;c.beginPath();c.ellipse(0,0,50,55,0,0,Math.PI*2);c.fill();
 for(let i=0;i<3;i++){
  c.strokeStyle=['#8069b3','#75c9c9','#ddf4db'][i];c.lineWidth=5-i;
  c.beginPath();c.ellipse(0,0,58-i*5,60-i*4,0,t*(i%2?-.9:1.1)+i, t*(i%2?-.9:1.1)+i+Math.PI*1.62);c.stroke();
 }
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6-t*.43;
  c.save();c.translate(Math.cos(a)*58,Math.sin(a)*60);c.rotate(a+Math.PI/2);
  c.fillStyle=i%3?'#b6e9e1':'#f8e5b9';
  c.fillRect(-3,-1,6,2);c.fillRect(-1,-4,2,i%3?5:8);c.restore();
 }
 if(!reduced){
  c.save();c.strokeStyle='#dcfff46b';c.lineWidth=1;c.setLineDash([2,4]);
  for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,-2,26+i*6,16+i*8,t*.8+i,0,Math.PI*1.54);c.stroke();}
  c.restore();
 }
 for(let i=0;i<20;i++){
  const a=i*Math.PI/10+t*.8,r=1+.06*Math.sin(i*7+t*2);
  c.fillStyle=i%4?'#9ce5df':'#fff0ca';
  c.fillRect(Math.round(Math.cos(a)*65*r),Math.round(Math.sin(a)*62*r),i%4?2:4,2);
 }
 c.restore();
 if(opening<1){
  c.save();c.globalAlpha=(1-opening)*.68;c.strokeStyle='#e0fff0';c.lineWidth=2;
  c.beginPath();c.ellipse(0,25,24+opening*78,10+opening*25,0,0,Math.PI*2);c.stroke();c.restore();
 }
 c.font='bold 14px Galmuri, monospace';c.textAlign='center';
 c.fillStyle='#101a22e0';c.fillRect(-54,64,108,23);
 c.fillStyle='#ecfff1';c.fillText('탈출 포털',0,80);
 c.restore();
}

function drawShadowArrival(c,e,reduced){
 const boss=!!e.shadowBoss,radius=boss?42:26,color=boss?'#d5a4ed':'#dfa96d';
 const life=Math.min(1,e.spawnGrace/1.2),progress=reduced?.35:1-life;
 drawSoftField(c,e.x,e.y,radius,color,reduced?.55:life);
 c.save();
 c.translate(e.x,e.y);
 c.globalAlpha*=reduced?.46:life*.68;
 c.fillStyle=color;
 for(let i=0;i<(boss?12:7);i++){
  const angle=i*2.39996,range=radius*(.5+(i%3)*.16)*(1-progress*.38);
  const x=Math.round(Math.cos(angle)*range),y=Math.round(Math.sin(angle)*range*.48);
  c.fillRect(x,y,i%3===0?3:2,2);
  if(!reduced&&i%3===0)c.fillRect(x,y-Math.round(4+progress*23),2,3);
 }
 c.restore();
}

export function drawFinalEscape(c,room,time=0,reduced=false){
 const state=room.finalEscape;if(!state)return;
 if(state.shadowVersion===1){
  c.save();c.beginPath();c.rect(25,45,910,455);c.clip();c.setLineDash([]);
  drawShadowSigil(c,time,{ready:state.ready,reduced});
  c.globalAlpha=1;
  if(state.ready){drawOpenExit(c,room,time,reduced);c.restore();return;}
  for(const e of room.enemies??[]){
   if(e.hp<=0||!(e.spawnGrace>0)||!(e.shadowBoss||e.shadowEscort))continue;
   drawShadowArrival(c,e,reduced);
  }
  const times=shadowWaveTimes(state),waveCount=times.length;
  const next=times[state.wave];
  const door=Math.max(0,Math.ceil(finalEscapeDuration(state)-state.elapsed));
  const waveLabel=next===undefined?'마지막 차수 · 5/5':shadowNames[state.wave]+' '+(state.wave+1)+'/5 · '+Math.max(0,Math.ceil(next-state.elapsed))+'초 후 출현';
  c.font='bold 12px Galmuri, monospace';c.textAlign='center';c.fillStyle='#e2c9ec';
  c.fillText(waveLabel+' · 개문 '+door+'초',480,170);
  const progress=state.elapsed/finalEscapeDuration(state);
  c.fillStyle='#201823';c.fillRect(426,179,108,4);
  c.fillStyle='#c3a1d5';c.fillRect(426,179,Math.round(108*progress),4);
  for(let i=0;i<waveCount;i++){
   c.fillStyle=i<state.wave?'#b594cd':i===state.wave?'#674c79':'#231b2c';
   c.fillRect(445+i*15,145,10,8);
   if(i===state.wave){c.strokeStyle='#dfbaef';c.lineWidth=1;c.strokeRect(445.5+i*15,145.5,9,7);}
  }
  c.restore();return;
 }
 const progress=state.elapsed/FINAL_ESCAPE_DURATION;
 c.save();
 c.fillStyle='#0b1518';c.fillRect(415,144,130,11);
 c.fillStyle=state.ready?'#d3e5b3':'#b76a6b';c.fillRect(418,147,124*progress,5);
 for(let index=0;index<3;index++){
  const open=state.ready||state.elapsed>=(index+1)*12;
  c.fillStyle=open?'#d5e8ba':'#653f4d';
  c.fillRect(458+index*15,102,10,18);
  if(open){c.fillStyle='#f3e4a8';c.fillRect(461+index*15,106,4,9);}
 }
 c.globalAlpha=state.ready?.5:.2+.15*Math.sin(time*5);
 c.fillStyle=state.ready?'#bde4c4':'#db7b7e';
 c.fillRect(448,84,64,5);c.fillRect(448,122,64,4);
 c.globalAlpha=1;c.textAlign='center';c.font='11px Galmuri, monospace';c.fillStyle=state.ready?'#d6e8c7':'#f2c4b4';
 c.fillText(state.ready?'봉인 파괴 · 출구 개방':`봉인 붕괴 ${Math.ceil(FINAL_ESCAPE_DURATION-state.elapsed)}초`,480,170);
 if(!state.ready&&state.pressureVersion===1){for(const p of state.pending){c.strokeStyle='#f4aa72';c.lineWidth=1.6;c.strokeRect(p.x-22,p.y-22,44,44);c.beginPath();c.arc(p.x,p.y,17,0,Math.PI*2);c.stroke();c.fillStyle='#efb78b';c.fillText('소환',p.x,p.y-29);}}
 c.restore();
}
